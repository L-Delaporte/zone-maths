'use strict';
/** 1A6 : chaque réponse est retrouvée d'après le seul énoncé affiché, terme par terme, par une autre voie que le générateur. */
const lire = (t) => Number(String(t).replace(/\{,\}/g, '.').replace(/\\,/g, '').replace(/[{}\s]/g, '').replace('−', '-'));
const tous = (t) => (String(t).match(/-?\d+(?:\\,\d{3})*(?:\{,\}\d+)?/g) || []).map(lire);
const proche = (a, b) => Math.abs(a - b) < 1e-6 * Math.max(1, Math.abs(b));
/** Valeur d'un choix « u_n = … » au rang n : A + dn, A × q^n, A × q n, A + d^n ou A^n */
const formule = (t, n) => {
  const s = t.replace(/\$/g, '').split('=')[1].replace(/\\,/g, '').replace(/\{,\}/g, '.').replace(/\\times/g, '*').replace(/[\s()]/g, '');
  const m = s.match(/^(\d+)(?:([*+-])(-?[\d.]+))?(\^?)n$/);
  const A = +m[1];
  if (m[3] === undefined) return A ** n;
  const y = m[4] ? (+m[3]) ** n : +m[3] * n;
  return m[2] === '*' ? A * y : m[2] === '+' ? A + y : A - y;
};

module.exports = {
  // 100 unités au départ : ce qu'il en reste après une période
  "Raison d'une évolution en pourcentage": (q, o) => { const t = lire(o.grab(q.statement, /de \$([^$]*?)\\,\\%\$ par/)[1]); return Math.round((100 + (/diminue/.test(q.statement) ? -t : t)) * 1e6) / 1e8; },
  // simulation pas à pas, puis comparaison avec chaque formule
  'Quelle formule pour cette situation ?': (q) => {
    const s = q.statement, [A, d] = tous(s.split('On note')[0]);
    const pas = /\\%/.test(s) ? (/perd|diminue/.test(s) ? (u) => u - u * d / 100 : (u) => u + u * d / 100) : /multiplié/.test(s) ? (u) => u * d : /utilise|raccourcit/.test(s) ? (u) => u - d : (u) => u + d;
    return q.options.map((t) => { let u = A; for (let n = 0; n < 6; n++) { if (!proche(formule(t, n), u)) return false; u = pas(u); } return true; });
  },
  "Compter les termes d'une somme": (q, o) => {
    const s = q.statement, [a, b] = /somme \$S/.test(s) ? [+o.grab(s, /S = u_\{(\d+)/)[1], +o.grab(s, /dots \+ u_\{(\d+)/)[1]] : tous(s);
    let c = 0; for (let i = a; i <= b; i++) c++; return c;
  },
  'Raison lue dans un tableau de valeurs': (q) => {
    const v = tous(q.statement.split('$u_n$')[1].split('Quelle')[0]);
    if (proche(v[1] - v[0], v[2] - v[1]) && proche(v[2] - v[1], v[3] - v[2])) return v[1] - v[0];
    for (const d of [1, 2, 3, 5, 10]) for (let n = -30; n <= 30; n++) if (n && [0, 1, 2].every((i) => proche(v[i] * n, v[i + 1] * d))) return n / d;
    return null;
  },
  // on construit les étapes une à une avec les nombres comptés sur la description de la figure
  "Motif d'allumettes": (q, o) => {
    const [, a, b, c] = o.grab(q.statement, /aria-label="[^"]*?(\d+), (\d+) et (\d+) allumettes/).map(Number);
    if (c - b !== b - a) return null;
    const N = +o.grab(q.statement, /l'étape \$(\d+)\$/)[1]; let u = a; for (let k = 1; k < N; k++) u += b - a; return u;
  },
  // termes calculés de rang 0 à 7
  'Quelles suites sont croissantes ou décroissantes ?': (q, o) => {
    const cr = /sont croissantes/.test(q.statement);
    return o.multi(q, (t) => {
      const s = t.replace(/\{,\}/g, '.').replace(/\\left|\\right/g, ''), v = [];
      const rec = s.match(/u_0 = (-?\d+)\$.*u_\{n\+1\} = (?:u_n ([+-]) (\d+)|([\d.]+)u_n)/);
      if (rec) { let u = +rec[1]; for (let n = 0; n < 8; n++) { v.push(u); u = rec[4] ? u * rec[4] : u + (rec[2] === '-' ? -1 : 1) * rec[3]; } } else {
        const g = s.match(/u_n = (-?\d+) \\times (?:\((-?[\d.]+)\)|([\d.]+))\^n/), a = s.match(/u_n = (-?\d+) ([+-]) (\d*)n/);
        for (let n = 0; n < 8; n++) v.push(g ? g[1] * (+(g[2] || g[3])) ** n : +a[1] + (a[2] === '-' ? -1 : 1) * (a[3] || 1) * n);
      }
      return v.every((x, i) => !i || (cr ? x > v[i - 1] : x < v[i - 1]));
    });
  },
  // on avance de terme en terme jusqu'à la valeur donnée
  "Rang d'un terme donné": (q, o) => {
    const s = q.statement, [, p, u] = o.grab(s, /premier terme \$u_(\d) = (-?\d+)\$/).map(Number), r = lire(o.grab(s, /raison \$([^$]*)\$/)[1]), but = lire(o.grab(s, /terme est égal à \$([^$]*)\$/)[1]);
    let n = p, x = u; while (x !== but && n < 200) { x = /arithm/.test(s) ? x + r : x * r; n++; } return n;
  },
  "Total d'une quantité qui augmente régulièrement": (q, o) => {
    const s = q.statement, [A, d] = tous(s), n = +o.grab(s, /en \$(\d+)\$ (?:mois|semaines|jours) \?/)[1]; let t = 0, x = A; for (let k = 0; k < n; k++) { t += x; x += d; } return t;
  },
  "À partir de quand le seuil est-il franchi ?": (q, o) => {
    const s = q.statement, N = tous(s), A = N[0], t = N[1] / 100, S = lire(o.grab(s, /(?:moins de|plus de) \$([^$]*?)\$/)[1]), bas = /moins de/.test(s);
    let u = A, n = 0; while (bas ? u >= S : u <= S) { u = bas ? u - u * t : u + u * t; n++; } return n;
  },
  // le programme affiché est relu ligne par ligne
  'Résultat renvoyé par un programme': (q, o) => {
    const c = q.statement.split('```')[1], u0 = +o.grab(c, / u = (\d+)/)[1], op = o.grab(c, /u = u ([*+]) (\d+)/), f = (u) => (op[1] === '*' ? u * op[2] : u + +op[2]), x = +o.grab(q.statement, /mystere\((\d+)\)[^\n]*$|mystere\((\d+)\)`/).slice(1).find(Boolean);
    let u = u0;
    if (/while/.test(c)) { let n = 0; while (u < x) { u = f(u); n++; } return n; }
    let s = 0; for (let k = 0; k < x; k++) { s += u; u = f(u); } return s;
  },
  // dix ou douze loyers additionnés un par un, pour chaque bail
  'Deux baux : le total le moins cher': (q, o) => {
    const s = q.statement, A = lire(o.grab(s, /est de \$([^$]*)\$ €/)[1]), d = lire(o.grab(s, /augmente de \$([^$]*)\$ € chaque/)[1]), t = lire(o.grab(s, /augmente de \$([^$]*?)\\,\\%\$/)[1]), n = +o.grab(s, /total sur \$(\d+)\$ ans/)[1];
    let a = A, b = A, X = 0, Y = 0; for (let k = 0; k < n; k++) { X += a; Y += b; a += d; b *= 1 + t / 100; } return Math.round(Math.min(X, Y));
  },
  'Combien de rangées ?': (q, o) => {
    const s = q.statement, tot = +o.grab(s, /avec \$(\d+)\$/)[1], a = +o.grab(s, /en haut en compte \$(\d+)\$/)[1];
    let r = 0, x = a, c = 0; while (c < tot) { c += x; x++; r++; } return c !== tot ? null : /rangée du bas/.test(s) ? x - 1 : r;
  },
  // essai de tous les taux, au demi-point près
  'Taux constant caché derrière deux ans': (q, o) => {
    const s = q.statement, [, a, b] = o.grab(s, /passe de \$([^$]*)\$ à \$([^$]*)\$/).map(lire);
    for (let t = 0.5; t < 100; t += 0.5) { const c = b > a ? 1 + t / 100 : 1 - t / 100; if (proche(a * c * c, b)) return t; } return null;
  },
  // chaque affirmation est essayée sur plusieurs suites
  'Vrai ou faux sur les deux familles de suites': (q, o) => {
    const ari = [[2, 3], [5, -2], [-4, 1], [1, 7]].map(([a, r]) => [...Array(12).keys()].map((n) => a + r * n)), geo = [[2, 3], [5, 0.5], [-4, 2], [3, -2]].map(([a, r]) => [...Array(12).keys()].map((n) => a * r ** n));
    const isA = (v) => v.every((x, i) => i < 2 || proche(x - v[i - 1], v[i - 1] - v[i - 2])), isG = (v) => v.every((x, i) => i < 2 || proche(x / v[i - 1], v[i - 1] / v[i - 2])), dA = (v) => v[1] - v[0], dG = (v) => v[1] / v[0];
    return o.multi(q, (t) => {
      const k = tous(t).filter((x) => x > 0);
      if (/à la fois/.test(t)) { const deux = isA([4, 4, 4]) && isG([4, 4, 4]); return /Aucune/.test(t) ? !deux : deux; }
      if (/trois premiers/.test(t)) return /n'est pas arithmétique/.test(t) ? !isA(k.slice(0, 3)) : isG([...k.slice(0, 3), 1000]); // quatrième terme au choix
      if (/toujours croissante/.test(t)) return [-3, -1, 2, 5].every((a) => a * k[0] > a);
      if (/premier terme négatif/.test(t)) return [-3, -1, -0.5].every((a) => a * k[0] < a && a * k[0] ** 2 < a * k[0]);
      if (/^Si on multiplie/.test(t)) { const F = /arithmétique/.test(t.split(',')[0]) ? ari : geo; return F.every((v) => { const w = v.map((x) => x * k[0]); if (!(F === ari ? isA(w) : isG(w))) return false; const D = F === ari ? dA : dG; return /ne change pas/.test(t) ? proche(D(w), D(v)) : proche(D(w), D(v) * k[0]); }); }
      if (/^Si on ajoute/.test(t)) { const F = /arithmétique/.test(t.split(',')[0]) ? ari : geo; return F.every((v) => { const w = v.map((x) => x + k[0]); return F === ari ? isA(w) && proche(dA(w), dA(v) + (/ne change pas/.test(t) ? 0 : k[0])) : isG(w); }); }
      const e = t.match(/u_\{(\d+)\} ([+]|\\times) u_\{(\d+)\} = u_\{(\d+)\}(?: [+\\times]+ u_\{(\d+)\})?/);
      if (e) { const F = /arithmétique/.test(t) ? ari : geo; return F.every((v) => { const f = (x, y) => (e[2] === '+' ? x + y : x * y); return proche(f(v[e[1]], v[e[3]]), e[5] ? f(v[e[4]], v[e[5]]) : v[e[4]]); }); }
      if (/hausses/.test(t)) { let x = 100; for (let i = 0; i < k[0]; i++) x += x * k[1] / 100; return /plus de/.test(t) ? x - 100 > k[2] : /moins de/.test(t) ? x - 100 < k[2] : proche(x - 100, k[2]); }
      if (/baisses/.test(t)) { let x = 100; for (let i = 0; i < k[0]; i++) x -= x * k[1] / 100; return /plus de/.test(t) ? 100 - x > k[2] : /moins de/.test(t) ? 100 - x < k[2] : proche(100 - x, k[2]); }
      return null;
    });
  }
};
