'use strict';
/** TA7 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (intégrales numériques, essais, exécution pas à pas). */

/** Expression LaTeX affichée -> fonction de sa lettre : lire('2x^2 + 1')(3) donne 19 */
const lire = (tex) => {
  const s = tex.replace(/\\left|\\right|\\displaystyle|\\,|\\!|\$|\s/g, '').replace(/\{,\}/g, '.').replace(/−/g, '-'); let i = 0;
  const voit = (t) => s.startsWith(t, i) && ((i += t.length), true);
  const groupe = () => { if (voit('{')) { const f = somme(); if (!voit('}')) throw new Error('accolade : ' + s); return f; } const c = s[i++]; return /\d/.test(c) ? () => +c : (x) => x; };
  const somme = () => { let f = terme(); for (;;) { const g = f; if (voit('+')) { const h = terme(); f = (x) => g(x) + h(x); } else if (voit('-')) { const h = terme(); f = (x) => g(x) - h(x); } else return f; } };
  const terme = () => {
    if (voit('-')) { const f = terme(); return (x) => -f(x); }
    let f = facteur();
    while (i < s.length && !/[+\-)}\]=;]/.test(s[i])) { const div = voit('/'); voit('\\times'); const g = f, h = facteur(); f = div ? (x) => g(x) / h(x) : (x) => g(x) * h(x); }
    return f;
  };
  const facteur = () => { let f = atome(); while (voit('^')) { const g = f, h = groupe(); f = (x) => g(x) ** h(x); } return f; };
  const atome = () => {
    const n = s.slice(i).match(/^\d+(?:\.\d+)?/);
    if (n) { i += n[0].length; return () => +n[0]; }
    if (voit('(')) { const f = somme(); if (!voit(')')) throw new Error('parenthèse : ' + s); return f; }
    if (voit('\\dfrac') || voit('\\frac')) { const a = groupe(), b = groupe(); return (x) => a(x) / b(x); }
    if (voit('\\sqrt')) { const a = groupe(); return (x) => Math.sqrt(a(x)); }
    if (voit('\\pi')) return () => Math.PI;
    for (const [k, g] of [['\\ln', Math.log], ['\\sin', Math.sin], ['\\cos', Math.cos]]) if (voit(k)) { const a = atome(); return (x) => g(a(x)); }
    if (s[i] === 'e' && s[i + 1] === '^') { i++; return () => Math.E; }
    if (/[a-z]/.test(s[i] || '')) { i++; return (x) => x; }
    throw new Error(`non lu : ${s.slice(i)} dans ${s}`);
  };
  const f = somme(); if (i < s.length) throw new Error(`reste ${s.slice(i)}`); return f;
};
/** Bornes toujours entre accolades : \int_0^1 devient \int_{0}^{1} */
const nu = (t) => t.replace(/[{}]/g, '');
const net = (t) => String(t).replace(/\{\{1\}\}/g, '1').replace(/(\\int|\\right\])_(\{[^}]*\}|\S)\^(\{[^}]*\}|\S)/g, (tout, m, a, b) => m + '_{' + nu(a) + '}^{' + nu(b) + '}');
const nette = (q) => ({ ...q, statement: net(q.statement), ...(q.options ? { options: q.options.map(net) } : {}) });
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const INT = /\\int_\{([^}]*)\}\^\{([^}]*)\} ([\s\S]*?)\\,d[xt]/;
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
/** Valeur décimale -> fraction de dénominateur donné, simplifiée */
const enFraction = (v, d) => { const n = Math.round(v * d); if (Math.abs(n / d - v) > 1e-6) throw new Error(`pas un multiple de 1/${d} : ${v}`); const g = pgcd(n, d); return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`; };
/** Aire entre deux fonctions : intégrale de |f - g|, beaucoup de petites bandes */
const aire = (o, h, a, b) => { let t = 0; for (let i = 0; i < b - a; i++) for (let j = 0; j < 1; j++) t += Math.abs(o.simpson(h, a + i, a + i + 1, 200)); return t; };
/** Deux équations à deux inconnues entières : v = alpha e + beta */
const enE = (v) => { for (let a = -60; a <= 60; a++) { const b = v - a * Math.E; if (Math.abs(b - Math.round(b)) < 1e-7) return `(${a};${Math.round(b)})`; } throw new Error('forme a e + b'); };

const recalcul = {
  // la courbe est au-dessus ou en dessous : on compare le signe et les bornes de chaque choix à la description
  "Quelle intégrale donne l'aire coloriée ?": (q) => {
    const t = label(q), [a, b] = t.match(/pour x de (-?\d+) à (-?\d+)/).slice(1).map(Number), s = /au-dessus/.test(t) ? 1 : -1;
    return q.options.map((c) => { const m = c.match(INT); return +m[1] === a && +m[2] === b && (/^\$-/.test(c) ? -1 : 1) === s; });
  },
  // on compte les carreaux du rectangle
  "Du rectangle de même aire à l'intégrale": (q) => { const [a, b, h] = label(q).match(/base l'intervalle \[(-?\d+) ; (-?\d+)\] et pour hauteur (\d+)/).slice(1).map(Number); let n = 0; for (let x = a; x < b; x++) for (let y = 0; y < h; y++) n++; return n; },
  // l'unité et les instants annoncés par chaque choix
  'Que mesure cette intégrale ?': (q) => {
    const [, d, a, b] = q.statement.match(/représente le nombre \$(\\dfrac\{1\}\{\d+\})?\\displaystyle\\int_\{(\d+)\}\^\{(\d+)\}/);
    return q.options.map((c) => c.includes(`entre $t = ${a}$ et $t = ${b}$`) && !/variation/.test(c) && /moyen/.test(c) === !!d);
  },
  // taux d'accroissement de l'intégrale calculée numériquement
  'Dériver une fonction définie par une intégrale': (q, o) => { const m = q.statement.match(/\\int_\{(\d+)\}\^\{x\} ([\s\S]*?)\\,dt\$/), f = lire(m[2]), k = +o.grab(q.statement, /F'\((\d+)\)/)[1]; return Math.round(o.simpson(f, k - 1e-3, k + 1e-3, 20) / 2e-3 * 1e3) / 1e3; },

  "Appliquer la formule d'intégration par parties": (q, o) => {
    const val = (a, b, f) => o.simpson(lire(f), lire(a)(0), lire(b)(0)), m = q.statement.match(INT), J = val(m[1], m[2], m[3]);
    return q.options.map((c) => {
      const [, uv, a, b, s, k, reste] = c.match(/^\$\\left\[([\s\S]*)\\right\]_\{([^}]*)\}\^\{([^}]*)\} ([+-]) ([\s\S]*?)(\\displaystyle\\int[\s\S]*)\$$/), F = lire(uv), n = reste.match(INT);
      return Math.abs(F(lire(b)(0)) - F(lire(a)(0)) + (s === '-' ? -1 : 1) * lire(k)(0) * val(n[1], n[2], n[3]) - J) < 1e-6 * Math.max(1, Math.abs(J));
    });
  },
  // une forme composée : la fonction divisée par la dérivée de u donne une expression connue de u
  "Reconnaître l'intégrale à calculer par parties": (q) => q.options.map((c) => {
    const f = lire(c.match(INT)[3]), D = (u) => (x) => (u(x + 1e-5) - u(x - 1e-5)) / 2e-5, X = [1.1, 1.4, 1.7, 2.3];
    const formes = [[Math.log, (u) => u], [Math.sin, (u) => u]];
    for (let k = 2; k <= 5; k++) formes.push([(x) => k * x * x, Math.exp]);
    for (let c0 = 1; c0 <= 9; c0++) { formes.push([(x) => x * x + c0, (u) => 1 / u], [(x) => Math.exp(x) + c0, (u) => 1 / u]); for (let n = 2; n <= 5; n++) formes.push([(x) => x * x + c0, (u) => u ** n]); }
    return !formes.some(([u, g]) => { const r = X.map((x) => f(x) / D(u)(x) / g(u(x))); return r.every((v) => Math.abs(v / r[0] - 1) < 1e-6); });
  }),
  // plus petite et plus grande hauteur de chaque bande
  'Encadrer une intégrale avec des rectangles': (q) => { const y = [...label(q).matchAll(/\((-?\d+) ; (\d+)\)/g)].map((m) => +m[2]); let a = 0, b = 0; for (let i = 1; i < y.length; i++) { a += Math.min(y[i], y[i - 1]); b += Math.max(y[i], y[i - 1]); } return `(${a};${b})`; },
  // chaque affirmation est mise à l'épreuve sur plusieurs couples de fonctions
  'Intégrale, aire, moyenne : juger des affirmations': (q, o) => {
    const tous = [[() => 1, () => 1], [(x) => x, (x) => x * x + 7], [(x) => -x * x - 1, (x) => x - 20], [(x) => Math.sin(3 * x) + 3, (x) => 9 - x], [(x) => x * x * x - 2, (x) => -x], [(x) => 40 + x, (x) => 41 + x * x]];
    return o.multi(q, (t) => {
      const [a, b] = (t.match(/\[(-?\d+) ; (-?\d+)\]/) || t.match(/\\int_\{(-?\d+)\}\^\{(-?\d+)\}/)).slice(1).map(Number), lo = Math.min(a, b), hi = Math.max(a, b), J = (f, u = lo, v = hi) => o.simpson(f, u, v, 400);
      const pts = Array.from({ length: 101 }, (_, i) => lo + (hi - lo) * i / 100), partout = (f, r) => pts.every((x) => r(f(x))), eq = (u, v) => Math.abs(u - v) < 1e-4 * Math.max(1, Math.abs(u));
      const zero = (x) => Math.sin(2 * Math.PI * (x - lo) / (hi - lo)), pos = (x) => (x - lo) * 2 / (hi - lo) - 0.5; // intégrale nulle ; intégrale positive avec une partie négative
      return [...tous, [zero, zero], [pos, pos]].every(([f, g]) => {
        let m;
        if (/négative ou nulle/.test(t)) return !partout(f, (y) => y <= 0) || J(f) <= 1e-9;
        if ((m = t.match(/\((f|g)\(x\) \+ (\d+)\).*\+ (\d+)\$\.$/))) { const h = m[1] === 'f' ? f : g; return eq(J((x) => h(x) + +m[2]), J(h) + +m[3]); }
        if (/= -\\int/.test(t)) return eq(J(f, a, b), -J(f, b, a));
        if (/f\(x\)g\(x\)/.test(t)) return eq(J((x) => f(x) * g(x)), J(f) * J(g));
        if ((m = t.match(/ (\d+)f\(x\)\\,dx = (\d+)\\int/))) return eq(J((x) => m[1] * f(x)), m[2] * J(f));
        if (/Si \$f \\leqslant g/.test(t)) return !pts.every((x) => f(x) <= g(x)) || J(f) <= J(g) + 1e-9;
        if ((m = t.match(/Si \$f \\geqslant (\d+)\$/))) return !partout(f, (y) => y >= +m[1]) || J(f) / (hi - lo) >= +m[1] - 1e-9;
        if (/est positive, alors/.test(t)) return J(f) < 0 || partout(f, (y) => y >= 0);
        if (/dfrac\{g/.test(t)) return eq(J(g) / (hi - lo), (g(lo) + g(hi)) / 2);
        if (/vaut \$0\$/.test(t)) return Math.abs(J(g)) > 1e-6 || partout(g, (y) => Math.abs(y) < 1e-9);
        if (/^L'aire/.test(t)) return eq(J(f), pts.slice(1).reduce((s, x, i) => s + Math.abs(J(f, pts[i], x)), 0));
        throw new Error('affirmation non lue : ' + t);
      });
    });
  },

  'Aire quand la fonction change de signe': (q, o) => { const f = lire(o.grab(q.statement, /f\(x\) = (.*?)\$/)[1]), [, a, b] = o.grab(q.statement, /\$x = (-?\d+)\$ et \$x = (-?\d+)\$/).map(Number); return Math.round(aire(o, f, a, b) * 1e6) / 1e6; },
  // on avance la borne du haut pas à pas, jusqu'à la valeur annoncée
  "Retrouver une borne à partir de l'intégrale": (q, o) => {
    const reel = /pompe/.test(q.statement), f = lire(reel ? o.grab(q.statement, /d\(t\) = (.*?)\$/)[1] : o.grab(q.statement, /\\int_\{-?\d+\}\^\{b\} (.*?)\\,dx/)[1]), a = reel ? 0 : +o.grab(q.statement, /\\int_\{(-?\d+)\}/)[1], V = +(reel ? o.grab(q.statement, /versé \$(\d+)\$ litres/) : o.grab(q.statement, /\\,dx = (\d+)\$/))[1];
    for (let b = a + 1; b < 60; b++) if (Math.abs(o.simpson(f, a, b, 20) - V) < 1e-6) { if (reel && b > 15) throw new Error('hors du modèle'); return b; } throw new Error('borne');
  },
  // exécution du programme
  "Prévoir ce qu'affiche un programme de rectangles": (q, o) => {
    const [, e] = o.grab(q.statement, /return (.*)/), [, a, b, n] = o.grab(q.statement, /a, b, n = ([\d.]+), ([\d.]+), (\d+)/).map(Number), [, d] = o.grab(q.statement, /f\(a \+ (.*?)\*h\) \* h/), h = (b - a) / n, f = lire(e.replace('**2', '^2')); let s = 0;
    for (let k = 0; k < n; k++) s += f(a + (d === 'k' ? k : k + +d.match(/\+ ([\d.]+)/)[1]) * h) * h; return s;
  },
  'Courbe de Lorenz et indice de Gini': (q, o) => { const L = lire(o.grab(q.statement, /Ici, \$L\(x\) = (.*?)\$/)[1]); return enFraction(2 * o.simpson((x) => x - L(x), 0, 1), 60 * 10); },

  'Intégrer deux fois par parties': (q, o) => enE(o.simpson(lire(q.statement.match(INT)[3]), 0, 1, 4000)),
  // valeur de c qui égalise les deux aires, par dichotomie
  'Partager une aire en deux': (q, o) => {
    const [, e, a, b] = o.grab(q.statement, /f\(x\) = (.*?)\$ sur \$\[(\d+) ; (\d+)\]/), f = lire(e), T = o.simpson(f, +a, +b); let u = +a, v = +b;
    for (let i = 0; i < 45; i++) { const c = (u + v) / 2; if (o.simpson(f, +a, c) < T / 2) u = c; else v = c; } return Math.round(u * 1e4) / 1e4;
  },
  'Aire entre deux courbes qui se croisent': (q, o) => { const g = lire(o.grab(q.statement, /g\(x\) = (.*?)\$/)[1]), [, a, b] = o.grab(q.statement, /\$x = (-?\d+)\$ et \$x = (-?\d+)\$/).map(Number); return enFraction(aire(o, (x) => g(x) - x * x, a, b), 6); },
  'Démonstration du chapitre à reconstituer': (q, o) => o.ordre(q, /F' = f/.test(q.statement) ? [/^L'aire sous la courbe/, /deux rectangles/, /On divise/, /Quand \$h\$ tend/, /gendarmes/] : /intégration par parties/.test(q.statement) ? [/est dérivable, et/, /est donc une primitive/, /linéarité/, /retranche/] : [/\\geqslant/, /On multiplie/, /On intègre/, /La dernière intégrale/, /gendarmes/])
};

for (const t of Object.keys(recalcul)) module.exports[t] = (q, o) => recalcul[t](nette(q), o);
