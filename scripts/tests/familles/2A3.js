'use strict';
/** 2A3 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (essais numériques, comptage). */
const V = (s) => { // valeur d'une écriture LaTeX simple
  const t = s.replace(/\\dfrac\{(-?\d+)\}\{(-?\d+)\}/g, '($1/$2)').replace(/\{,\}/g, '.').replace(/\\,/g, '').replace(/[{}$\s]/g, '');
  const m = t.match(/^(-?)\(?(-?[\d.]+)(?:\/(-?[\d.]+))?\)?$/);
  if (!m) throw new Error(`nombre non lu : ${s}`);
  return (m[1] ? -1 : 1) * m[2] / (m[3] || 1);
};
const f = { 'valeur absolue': Math.abs, 'carré': (x) => x * x, inverse: (x) => 1 / x, 'racine carrée': Math.sqrt, cube: (x) => x * x * x };
const quelle = (t) => (/sqrt/.test(t) ? f['racine carrée'] : /\|x\|/.test(t) ? Math.abs : /frac/.test(t) ? f.inverse : /x\^3/.test(t) ? f.cube : /x\^2/.test(t) ? f['carré'] : (x) => x);
const pres = (a, b) => Math.abs(a - b) < 1e-9;
const ecrit = (v) => { for (let d = 1; d < 200; d++) if (pres(v * d, Math.round(v * d))) return d === 1 ? String(Math.round(v)) : `${Math.round(v * d)}/${d}`; throw new Error(`valeur ${v}`); };
const test = (op, u, v) => (/geq/.test(op) ? u >= v : /leq/.test(op) ? u <= v : op === '>' ? u > v : u < v);

module.exports = {
  'Une courbe passe par ce point': (q, o) => { const m = o.grab(q.statement, /coordonnées \$\((.*?) ; (.*?)\)\$/); return q.options.map((t) => pres(quelle(t)(V(m[1])), V(m[2]))); },
  'Plus grande ou plus petite image': (q, o) => {
    const X = [...o.grab(q.statement, /nombres : (.*?)\.\n/)[1].matchAll(/\$([^$]*)\$/g)].map((m) => V(m[1])), g = f[o.grab(q.statement, /par la fonction (.*?) \?/)[1]], s = /plus \*\*grande/.test(q.statement) ? 1 : -1;
    return X.reduce((a, b) => (s * g(b) > s * g(a) ? b : a));
  },
  // calcul de chaque écriture, morceau par morceau
  "Signe d'une image, sans la calculer": (q, o) => o.multi(q, (t) => {
    const s = t.replace(/[$\s]/g, ''), n = +s.match(/\d+/)[0], dehors = /^-/.test(s) ? -1 : 1;
    const v = /sqrt\{\(-/.test(s) ? Math.sqrt((-n) * (-n)) : /sqrt/.test(s) ? dehors * Math.sqrt(n) : /\|/.test(s) ? dehors * Math.abs(-n) : /frac/.test(s) ? 1 / -n : /^\(-\d+\)\^3/.test(s) ? (-n) ** 3 : /^\(-\d+\)\^2/.test(s) ? (-n) * (-n) : dehors * n * n;
    return v < 0;
  }),
  'Lire la courbe de la racine carrée ou du cube': (q, o) => {
    const P = [...o.grab(q.statement, /aria-label="([^"]*)"/)[1].replace(/−/g, '-').matchAll(/\((-?\d+) ; (-?\d+)\)/g)].map((m) => [+m[1], +m[2]]), m = o.grab(q.statement, /[Ll]'(image|antécédent) de \$(-?\d+)\$/), i = m[1] === 'image' ? 0 : 1;
    if (/entiers consécutifs/.test(q.statement)) { const S = P.sort((a, b) => a[i] - b[i]), k = S.findIndex((p, j) => p[i] < +m[2] && S[j + 1] && S[j + 1][i] > +m[2]); return S[k + 1][1 - i] - S[k][1 - i] === 1 ? S[k][1 - i] : null; }
    return P.find((p) => p[i] === +m[2])[1 - i];
  },
  // changements de signe de f(x) − k sur une grille fine, points communs exacts compris
  'Compter les solutions sans résoudre': (q, o) => {
    const but = { aucune: 0, 'exactement une': 1, 'exactement deux': 2 }[o.grab(q.statement, /ont \*\*(aucune|exactement une|exactement deux)\*\* solution/)[1]];
    return o.multi(q, (t) => {
      const [g, d] = t.replace(/\$/g, '').split(' = '), h = quelle(g), k = +d, z = [];
      if (/sqrt/.test(g)) return (k >= 0 && pres(h(k * k), k) ? 1 : 0) === but;
      if (/frac/.test(g)) return (k !== 0 && pres(h(1 / k), k) ? 1 : 0) === but;
      for (let x = -40.0005; x < 40; x += 0.001) { const u = h(x) - k, v = h(x + 0.001) - k; if (u * v < 0) z.push(x); }
      if (!z.length && pres(h(0), k)) z.push(0);
      return z.length === but;
    });
  },
  "La racine carrée d'un carré": (q, o) => { const x = +o.grab(q.statement, /x = (-?\d+)/)[1], m = o.grab(q.statement, /x\^2\} ([+-]) (\d+)x/); return Math.max(x, -x) + (m[1] === '-' ? -m[2] : +m[2]) * x; },
  'Plus petite et plus grande valeur sur un intervalle': (q, o) => {
    const [, a, b] = o.grab(q.statement, /intervalle \$\[(-?\d+) ; (-?\d+)\]/).map(Number), h = quelle(o.grab(q.statement, /valeur \$M\$ de \$(.*?)\$ \?/)[1]), Y = [];
    for (let i = 0; i <= (b - a) * 100; i++) Y.push(h(Math.round(a * 100 + i) / 100));
    return `(${ecrit(Math.min(...Y))};${ecrit(Math.max(...Y))})`;
  },
  'Effet du carré ou du cube sur une grandeur': (q, o) => {
    const s = q.statement;
    if (/boule/.test(s)) { const [, d, g] = o.grab(s, /boule de \$(\d+)\$ cm de diamètre a une masse de \$(\d+)\$/).map(Number), D = +o.grab(s, /et de \$(\d+)\$ cm/)[1]; return g / d ** 3 * D ** 3; }
    const m = o.grab(s, /À \$(\d+)\$ km\/h, elle est de \$(.*?)\$ m/), c = V(m[2]) / m[1] ** 2, w = s.match(/à \$(\d+)\$ km\/h \?/);
    return w ? Math.round(c * w[1] ** 2 * 1e6) / 1e6 : Math.round(Math.sqrt(V(o.grab(s, /freine sur \$(.*?)\$/)[1]) / c) * 1e6) / 1e6;
  },
  'Démontrer une propriété des fonctions de référence': (q, o) => o.ordre(q, [/^Soit/, /^On (factorise|réduit)/, /^Dans ce/, /^Le (produit|quotient)/, /^On en déduit/]),
  'Ranger un nombre et ses images': (q, o) => {
    const z = o.grab(q.statement, /vérifie \$(.*?)\$/)[1], X = { '0 < a < 1': [0.05, 0.3, 0.9], 'a > 1': [1.1, 3, 40], '-1 < a < 0': [-0.05, -0.4, -0.9], 'a < -1': [-1.1, -2, -30] }[z];
    const val = (t, a) => (/sqrt/.test(t) ? Math.sqrt(a) : /\|/.test(t) ? Math.abs(a) : /frac/.test(t) ? 1 / a : /\^2/.test(t) ? a * a : /\^3/.test(t) ? a * a * a : a);
    return q.options.map((t) => X.every((a) => { const l = t.replace(/\$/g, '').split(' < ').map((u) => val(u, a)); return l[0] < l[1] && l[1] < l[2]; }));
  },
  // les bornes et l'appartenance sont retrouvées par balayage des 1/n et des entiers
  'Inéquation : cube, racine carrée ou inverse': (q, o) => {
    const m = o.grab(q.statement, /inéquation \$(.*?) (\\geqslant|\\leqslant|<|>) (-?\d+)\$/), h = quelle(m[1]), k = +m[3], ok = (x) => !(x === 0 && /frac/.test(m[1])) && !(x < 0 && /sqrt/.test(m[1])) && test(m[2], h(x), k);
    const B = [-1 / Math.abs(k), 0, 1 / Math.abs(k), k * k, Math.round(Math.cbrt(k))].filter((v, i, l) => l.indexOf(v) === i).sort((a, b) => a - b), out = [];
    let cur = null;
    const N = B.flatMap((b, i) => [{ p: b }, { u: b, v: i + 1 < B.length ? B[i + 1] : Infinity }]); N.unshift({ u: -Infinity, v: B[0] });
    N.forEach((c) => {
      const x = 'p' in c ? c.p : c.u === -Infinity ? c.v - 1e4 : c.v === Infinity ? c.u + 1e4 : (c.u + c.v) / 2, y = 'p' in c && !/frac/.test(m[1]) ? ok(x) : 'p' in c ? x !== 0 && (pres(h(x), k) ? /eq/.test(m[2]) : ok(x)) : ok(x);
      if (y) { if (!cur) out.push(cur = 'p' in c ? { a: c.p, g: '[' } : { a: c.u, g: ']' }); [cur.b, cur.d] = 'p' in c ? [c.p, ']'] : [c.v, '[']; } else cur = null;
    });
    const e = (v) => (v === Infinity ? '+∞' : v === -Infinity ? '-∞' : ecrit(v));
    return out.map((i) => `${i.g}${e(i.a)};${e(i.b)}${i.d}`).join('∪');
  },
  'Compter les entiers solutions': (q, o) => { const [, a, p, b] = o.grab(q.statement, /\$(-?\d+) < n\^(\d) < (\d+)\$/).map(Number); let c = 0; for (let n = -300; n <= 300; n++) if (n ** p > a && n ** p < b) c++; return c; },
  'Nombre mystère': (q, o) => {
    const [, a, b] = o.grab(q.statement, /entre \$(\d+)\$ et \$(\d+)\$/).map(Number), s = /ne suis pas égal à ma valeur absolue/.test(q.statement) ? -1 : 1, m = o.grab(q.statement, /inverse est plus (grand|petit) que \$(.*?)\$/), S = [];
    for (let n = -50; n <= 50; n++) if (n && n * n > a && n * n < b && n * s > 0 && (m[1] === 'grand' ? 1 / n > V(m[2]) : 1 / n < V(m[2]))) S.push(n);
    if (S.length !== 1) throw new Error(`${S.length} solutions`);
    return S[0];
  },
  'Choisir un paramètre pour fixer le nombre de solutions': (q, o) => {
    const m = o.grab(q.statement, /équation \$(.*?) = (\d+)m ([+-]) (\d+)\$/), rac = /sqrt/.test(m[1]), n = (t) => { const k = m[2] * t + (m[3] === '-' ? -m[4] : +m[4]); return k < 0 ? 0 : k === 0 || rac ? 1 : 2; };
    const but = /exactement une/.test(q.statement) ? 1 : /deux solutions/.test(q.statement) ? 2 : /aucune/.test(q.statement) ? 0 : 1, l = []; for (let t = -60; t <= 60; t++) if (n(t) === but) l.push(t);
    return /plus grande/.test(q.statement) ? Math.max(...l) : Math.min(...l);
  },
  'Une droite horizontale coupe la courbe': (q, o) => {
    const h = quelle(o.grab(q.statement, /courbe d'équation \$y = (.*?)\$/)[1]), t = q.statement.replace(/<svg[\s\S]*?<\/svg>/, ''), L = t.match(/AB = (\d+)/), K = t.match(/que \$k = (\d+)/);
    for (let x = 1; x < 100; x++) if (L ? x - -x === +L[1] : h(x) === +K[1]) return /aire/.test(t) ? Math.abs(x * h(x) + x * h(x)) / 2 : L ? h(x) : x - -x;
    throw new Error('pas de point');
  },
  "Points à coordonnées entières au-dessus d'une courbe": (q, o) => { const h = quelle(o.grab(q.statement, /courbe d'équation \$y = (.*?)\$/)[1]), k = +o.grab(q.statement, /droite d'équation \$y = (\d+)\$/)[1], st = /strictement/.test(q.statement); let c = 0; for (let x = -30; x <= 30; x++) for (let y = -5; y <= 40; y++) if (y >= h(x) && (st ? y < k : y <= k)) c++; return c; },
  // chaque affirmation est essayée sur une grille de réels
  'Toujours vrai, ou contre-exemple ?': (q, o) => {
    const X = []; for (let i = -48; i <= 48; i++) X.push(i / 4); X.push(-0.1, 0.1);
    const op = (u, s, v) => (s === '<' ? u < v - 1e-12 : s === '>' ? u > v + 1e-12 : s === '=' ? pres(u, v) : /geq/.test(s) ? u >= v - 1e-12 : u <= v + 1e-12);
    const terme = (t, e) => { const m = t.match(/^(-?)(\d+|[abx])$/); if (m) return (m[1] ? -1 : 1) * (/\d/.test(m[2]) ? +m[2] : e[m[2]]); const l = t.replace(/\\[a-z]+/g, '').match(/[abx]/)[0], w = e[l]; return /sqrt\{x\^2/.test(t) ? Math.sqrt(w * w) : /\|/.test(t) ? Math.abs(w) : /frac/.test(t) ? 1 / w : /\^2/.test(t) ? w * w : /\^3/.test(t) ? w ** 3 : w; };
    const vrai = (c, e) => { const p = c.trim().split(/ (<|>|=|\\geqslant|\\leqslant) /); for (let i = 0; i + 2 < p.length; i += 2) if (!op(terme(p[i], e), p[i + 1], terme(p[i + 2], e))) return false; return true; };
    return o.multi(q, (t) => {
      const M = [...t.matchAll(/\$([^$]*)\$/g)].map((m) => m[1]), ccl = M[M.length - 1], cond = /^Si/.test(t) ? M[0] : / [<>=\\]/.test(M[0]) ? M[0] : null, nul = /frac/.test(ccl);
      return X.every((a) => (/b/.test(t.replace(/tout|réel/g, '').replace(/[^$]*\$([^$]*)\$/g, '$1 ')) ? X : [0]).every((b) => { const e = { a, b, x: a }; return (nul && (!a || !b)) || (cond && !vrai(cond, e)) || vrai(ccl, e); }));
    });
  }
};
