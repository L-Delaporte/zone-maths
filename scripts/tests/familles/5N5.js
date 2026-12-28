'use strict';
/** 5N5 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (essais de nombres, comptage). */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const texte = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ');
/** Valeur d'une expression LaTeX pour x donné : petit lecteur récursif, sans eval */
const valeur = (e, x) => {
  const s = e.replace(/\{,\}/g, '.').replace(/\\times/g, '*').replace(/\\div/g, '/').replace(/[\s$]/g, ''); let i = 0;
  const atome = () => {
    let v;
    if (s[i] === '(') { i++; v = somme(); i++; } else if (/[xn]/.test(s[i])) { i++; v = x; } else { const m = s.slice(i).match(/^\d+(\.\d+)?/); i += m[0].length; v = +m[0]; }
    if (s[i] === '^') { const m = s.slice(i + 1).match(/^\d+/); i += 1 + m[0].length; let p = 1; for (let k = 0; k < +m[0]; k++) p *= v; v = p; }
    return v;
  };
  const produit = () => { let v = atome(); while (i < s.length && /[*/(xn\d]/.test(s[i])) { if (s[i] === '*') { i++; v *= atome(); } else if (s[i] === '/') { i++; v /= atome(); } else v *= atome(); } return v; };
  const somme = () => { let v = produit(); while (s[i] === '+' || s[i] === '-') { const p = s[i++] === '+' ? 1 : -1; v += p * produit(); } return v; };
  const v = somme(); if (i !== s.length) throw new Error('expression mal lue : ' + e); return v;
};
const pareil = (a, b) => Math.abs(a - b) < 1e-9;
/** f affine connue par ses valeurs : écriture « ax+b » retrouvée avec f(0) et f(1), contrôlée en 7 */
const affine = (f, l = 'x') => {
  const net = (v) => Math.round(v * 1e6) / 1e6, b = net(f(0)), a = net(f(1) - f(0)), t = (v) => String(v).replace('.', ',');
  if (!pareil(f(7), 7 * a + b)) throw new Error('pas affine');
  return `${a === 1 ? '' : t(a)}${l}${b ? (b > 0 ? '+' : '-') + t(Math.abs(b)) : ''}`;
};
/** Plus petit nombre positif, à la moitié près, qui rend l'égalité vraie */
const essais = (juste) => { for (let k = 0; k < 4000; k++) if (juste(k / 2)) return k / 2; throw new Error('aucune solution'); };
const egal = (t, x) => { const [g, d] = t.replace(/\$/g, '').split(' = '); return pareil(valeur(g, x), valeur(d, x)); };

module.exports = {
  'Longueur d\'une bande en morceaux': (q) => { const p = label(q).split('droite : ')[1].replace('.', '').split(', '); return affine((x) => p.reduce((s, t) => s + (t === 'x' ? x : +t), 0)); },
  'Balance en équilibre': (q) => {
    const [g, d] = label(q).split('Plateau de droite'), kg = (t) => [...t.matchAll(/(\d+) kg/g)].reduce((s, m) => s + +m[1], 0), b = g.match(/(\d+) boîtes/), n = b ? +b[1] : 1;
    return essais((x) => pareil(n * x + kg(g), kg(d)));
  },
  'Le signe égal : vrai ou faux ?': (q, o) => o.multi(q, (t) => egal(t, 0)),
  'Développer à l\'aide d\'une aire': (q) => {
    const t = label(q); let m = t.match(/largeur (\d+) et de longueur totale x.*?longueur (\d+), en/);
    if (m) return affine((x) => +m[1] * (x - m[2]));
    m = t.match(/largeur (\d+), partagé en deux rectangles de longueurs (\w+) et (\w+)/);
    return affine((x) => m[1] * (valeur(m[2], x) + valeur(m[3], x)));
  },
  'Écritures égales à une expression': (q, o) => { const c = o.grab(q.statement, /égales à \$([^$]+)\$/)[1]; return o.multi(q, (t) => [0, 1, 2, 3.5, 10].every((x) => pareil(valeur(t, x), valeur(c, x)))); },
  'Réduire avec des nombres décimaux': (q, o) => { const e = o.grab(q.statement, /\$\$A = ([^$]+)\$\$/)[1]; return affine((x) => valeur(e, x)); },
  'Expression cachée dans un tableau': (q) => {
    const [X, Y] = texte(q).split('\n').filter((l) => /^\| (\$x\$|résultat)/.test(l)).map((l) => [...l.matchAll(/\$(\d+)\$/g)].map((m) => +m[1]));
    return q.options.map((t) => X.every((x, i) => pareil(valeur(t, x), Y[i])));
  },
  'Périmètre d\'une figure avec une lettre': (q) => {
    const t = label(q); let m = t.match(/haut : x\. .*?marche : (\d+)\. .*?gauche : (\d+)\. .*?droite : (\d+)\./);
    if (m) { const [b, h, g] = m.slice(1).map(Number); return affine((x) => { const S = [[0, 0], [x + b, 0], [x + b, g], [x, g], [x, h], [0, h]]; return S.reduce((s, A, i) => { const B = S[(i + 1) % 6]; return s + Math.hypot(A[0] - B[0], A[1] - B[1]); }, 0); }); }
    m = t.match(/égaux mesure (\w+)\. La base mesure (\d+)/); if (m) return affine((x) => valeur(m[1], x) + valeur(m[1], x) + +m[2]);
    m = t.match(/Longueur : (.+)\.$/); return affine((x) => valeur(m[1], x) + x + valeur(m[1], x) + x);
  },
  // on invente une valeur de x qui suit l'histoire, puis on cherche l'équation qu'elle vérifie
  'Choisir l\'équation d\'un problème': (q) => {
    const s = texte(q), N = [...s.matchAll(/\$(\d+)\$/g)].map((m) => +m[1]), c = Math.max(...N), a = Math.min(...N);
    const x = /de plus que|grandi/.test(s) ? c - a : /de moins que|descendent/.test(s) ? c + a : /fois plus|coûtent/.test(s) ? c / a : c * a;
    return q.options.map((o) => { const m = o.match(/dfrac\{x\}\{(\d+)\}/); return m ? x / m[1] === c : egal(o, x); });
  },
  'Du script à l\'expression': (q) => {
    const l = [...q.statement.matchAll(/mettre r à \((\S+) ([*+-]) (\S+)\)/g)];
    if (l.length !== 3) throw new Error('script non lu');
    return affine((x) => { let r = 0; const v = (t) => (t === 'r' ? r : t === 'réponse' ? x : +t); l.forEach(([, g, o, d]) => { r = o === '*' ? v(g) * v(d) : o === '+' ? v(g) + v(d) : v(g) - v(d); }); return r; });
  },
  'Défi : la brique du sommet': (q) => { const b = label(q).match(/droite : (.*?)\. Au-dessus/)[1].split(', '); return affine((x) => { let r = b.map((t) => (t === 'x' ? x : +t)); while (r.length > 1) r = r.slice(1).map((v, i) => v + r[i]); return r[0]; }); },
  'Défi : compléter un tour de magie': (q, o) => {
    const l = q.statement.split('\n').filter((t) => /^- /.test(t)).slice(1), m = o.grab(q.statement, /toujours\*\* égal (?:à \$(\d+)\$ fois|au nombre choisi)/), k = +(m[1] || 1);
    const joue = (x, c) => l.reduce((r, t) => { const n = /caché/.test(t) ? c : +t.match(/\$(\d+)\$/)[1]; return /jouter/.test(t) ? r + n : /ultiplier/.test(t) ? r * n : /iviser/.test(t) ? r / n : r - n; }, x);
    for (let c = 0; c < 500; c++) if ([1, 4, 10].every((x) => pareil(joue(x, c), k * x))) return c;
    throw new Error('aucun nombre');
  },
  'Toujours, parfois ou jamais vraie ?': (q, o) => {
    const e = o.grab(q.statement, /\$\$([^$]+)\$\$/)[1], X = [...Array(81).keys()].map((i) => (i - 20) / 2), n = X.filter((x) => egal(e, x)).length;
    return q.options.map((t) => (/tous/.test(t) ? n === X.length : /certains/.test(t) ? n > 0 && n < X.length : n === 0));
  },
  'Défi : un motif qui grandit de plus en plus vite': (q, o) => {
    const N = +o.grab(texte(q), /l'étape \$(\d+)\$/)[1], t = label(q), u = [1, 2, 3].map((n) => { const m = t.match(new RegExp(`Étape ${n} : (\\d+) lignes? de (\\d+) carrés?(?: bleus?, et (\\d+))?`)); return m[1] * m[2] + +(m[3] || 0); });
    let v = u[2], d = u[2] - u[1]; const dd = u[2] - 2 * u[1] + u[0]; for (let n = 4; n <= N; n++) { d += dd; v += d; } return v;
  }
};
