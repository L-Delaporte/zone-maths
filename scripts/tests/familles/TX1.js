'use strict';
/** TX1 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (essais, vérification dans l'équation, simulation). */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const mul = ([a, b], [c, d]) => [a * c - b * d, a * d + b * c];
const add = ([a, b], [c, d]) => [a + c, b + d];
const egal = (z, w) => Math.abs(z[0] - w[0]) < 1e-9 && Math.abs(z[1] - w[1]) < 1e-9;
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
/** Évalue une expression complexe LaTeX : + - *, parenthèses, i, puissances, \overline n'apparaît pas ici ; vars = { z: [a, b] } */
const calc = (texte, vars = {}) => {
  const t = texte.replace(/\$|\s|\\,/g, '').replace(/\\times/g, '*').replace(/\\overline\{z\}/g, 'c'); let p = 0;
  const atome = () => {
    let v;
    if (t[p] === '(') { p++; v = somme(); p++; } else if (t[p] === 'i') { p++; v = [0, 1]; } else if (/[a-z]/.test(t[p])) v = vars[t[p++]]; else { const m = t.slice(p).match(/^\d+/); if (!m) throw new Error('illisible : ' + texte); p += m[0].length; v = [+m[0], 0]; }
    if (t[p] === '^') { p++; const m = t.slice(p).match(/^(?:\{(\d+)\}|(\d))/); p += m[0].length; let w = [1, 0]; for (let k = 0; k < +(m[1] || m[2]); k++) w = mul(w, v); v = w; }
    return v;
  };
  const terme = () => { let v = atome(); while (p < t.length && /[*(a-z\d]/.test(t[p])) { if (t[p] === '*') p++; v = mul(v, atome()); } return v; };
  const somme = () => { let s = t[p] === '-' ? (p++, -1) : t[p] === '+' ? (p++, 1) : 1, v = mul([s, 0], terme()); while (t[p] === '+' || t[p] === '-') { s = t[p++] === '-' ? -1 : 1; v = add(v, mul([s, 0], terme())); } return v; };
  const v = somme(); if (p < t.length) throw new Error('reste : ' + t.slice(p)); return v;
};
const cp = ([a, b]) => `(${a};${b})`;
/** Seul couple d'entiers entre -M et M qui convient */
const seul = (M, ok) => { const l = []; for (let a = -M; a <= M; a++) for (let b = -M; b <= M; b++) if (ok([a, b])) l.push([a, b]); if (l.length !== 1) throw new Error(`${l.length} solutions`); return l[0]; };
const vals = (t) => [...t.matchAll(/\$([^$]*)\$/g)].map((m) => m[1]);

module.exports = {
  'Lire une affixe dans le plan complexe': (q, o) => {
    const n = o.grab(q.statement, /affixe du point \$([A-Z])\$/)[1], m = label(q).match(new RegExp(`${n}\\s?\\((-?\\d+) ; (-?\\d+)\\)`));
    return cp([+m[1], +m[2]]);
  },
  'Reconnaître un réel ou un imaginaire pur': (q, o) => { const pur = /imaginaires purs \?/.test(q.statement); return o.multi(q, (t) => { const z = calc(t); return pur ? z[0] === 0 : z[1] === 0; }); },
  'Simplifier une puissance de i': (q, o) => { const z = calc(o.grab(q.statement, /\$([^$]*)\$/)[1]); return q.options.map((t) => egal(calc(t), z)); },
  'Résoudre z² = k dans ℂ': (q, o) => {
    const K = +o.grab(q.statement, /z\^2 = (-?\d+)/)[1], v = (t) => { const s = t.startsWith('-') ? -1 : 1, r = t.match(/sqrt\{(\d+)\}/), n = t.match(/^-?(\d+)/), x = s * (r ? Math.sqrt(r[1]) : +n[1]); return /i/.test(t) ? [0, x] : [x, 0]; };
    return q.options.map((t) => { const l = vals(t).map(v); return l.length === 2 && egal(add(l[0], l[1]), [0, 0]) && l.every((z) => egal(mul(z, z), [K, 0])); });
  },
  'Équation du premier degré dans ℂ': (q, o) => { const [, g, d] = o.grab(q.statement, /l'équation \$([^=$]*) = ([^$]*)\$/), D = calc(d); return cp(seul(5, (z) => egal(calc(g, { z }), D))); },
  'Distance entre deux points du plan complexe': (q, o) => {
    const [a, b] = [/z_A = ([^$]*)\$/, /z_B = ([^$]*)\$/].map((r) => calc(o.grab(q.statement, r)[1])), D = Math.hypot(a[0] - b[0], a[1] - b[1]);
    for (let r = 1; r < 200; r++) { const k = Math.round(D / Math.sqrt(r)); if (k > 0 && Math.abs(k * Math.sqrt(r) - D) < 1e-9) return r === 1 ? String(k) : `${k === 1 ? '' : k}√${r}`; }
    throw new Error('distance');
  },
  'Affirmations sur un nombre complexe': (q, o) => {
    const z = calc(o.grab(q.statement, /Soit \$z = ([^$]*)\$/)[1]), c = [z[0], -z[1]];
    return o.multi(q, (t) => {
      if (/symétriques/.test(t)) return /abscisses/.test(t) ? c[0] === z[0] && c[1] === -z[1] : c[0] === -z[0];
      const [g, d] = t.replace(/\$/g, '').split('='), D = calc(d);
      return /Im/.test(g) ? egal(D, [z[1], 0]) : egal(calc(g, { z, c }), D);
    });
  },
  // on cherche z et w qui vérifient la donnée, puis on calcule l'expression demandée
  'Conjuguer sans refaire le calcul': (q, o) => {
    const s = q.statement, cj = ([a, b]) => [a, -b], r = ([a, b]) => cp([Math.round(a * 1e6) / 1e6 + 0, Math.round(b * 1e6) / 1e6 + 0]);
    if (/polynôme/.test(s)) { // P(z) = uz + v, u et v réels, qui prend la valeur donnée
      const [, x, W, y] = o.grab(s, /P\(([^)]*)\) = ([^$]*)\$\. Calculer \$P\(([^)]*)\)/), X = calc(x), w = calc(W), Y = calc(y), u = w[1] / X[1], v = w[0] - u * X[0];
      return r([u * Y[0] + v, u * Y[1]]);
    }
    const W = calc(o.grab(s, /vérifi(?:e|ent) \$[^=]* = ([^$]*)\$/)[1]);
    if (/z\^2 =/.test(s)) { const m = Math.hypot(...W), a = Math.sqrt((m + W[0]) / 2), z = [a, W[1] / (2 * a)], t = mul([0, 1], cj(z)); return r(mul(t, t)); }
    const z = [1, 2], inv = [1 / 5, -2 / 5], f = mul(W, inv);
    if (/\$zw =/.test(s)) return r(mul([0, 1], mul(cj(z), cj(f))));
    const w = cj(f), a = mul(z, cj(w)), b = mul(cj(z), w); return r(/w\} - /.test(s) ? [a[0] - b[0], a[1] - b[1]] : add(a, b));
  },
  'Quatrième sommet d\'un parallélogramme': (q, o) => { // les diagonales ont le même milieu
    const [A, B, E] = ['A', 'B', 'C'].map((n) => calc(o.grab(q.statement, new RegExp(`z_${n} = ([^$]*)\\$`))[1]));
    return cp(seul(8, (d) => egal(add(A, E), add(B, d))));
  },
  'Paramètre et solutions non réelles': (q, o) => { // signe du discriminant pour chaque m, au demi près
    const e = o.grab(q.statement, /l'équation \$([^=$]*) = 0\$/)[1], ok = [];
    for (let m = -300; m <= 300; m += 0.5) { const f = (z) => calc(e, { z: [z, 0], m: [m, 0] })[0], c = f(0), b = (f(1) - f(-1)) / 2, a = (f(1) + f(-1)) / 2 - c; if (b * b - 4 * a * c < 0) ok.push(m); }
    const A = ok[0] - 0.5, B = ok[ok.length - 1] + 0.5;
    return B > 300 ? `]${A};+∞[` : `]${A};${B}[`;
  },
  'Démonstration sur les complexes à reconstituer': (q, o) => o.ordre(q, /trois réels/.test(q.statement)
    ? [/^On sait/, /^On prend le conjugué/, /terme à terme/, /étant réels/, /^Cette dernière/]
    : /module \$1\$/.test(q.statement) ? [/^On sait/, /^Or/, /n'est pas nul/, /diviser par/]
      : /\$w\$ un nombre/.test(q.statement) ? [/^Par définition/, /^On prend/, /^Le conjugué d'un produit/, /^Le second facteur/]
        : [/^Comme/, /^On regroupe/, /^Dans cette somme/, /^On met/]),
  'Polynôme réel dont on connaît deux racines': (q, o) => { // produit des trois facteurs, en complexes
    const [, k, r, z, t] = o.grab(q.statement, /de \$z\^3\$ est \$(\d+)\$\. .* sont \$([^$]*)\$ et \$([^$]*)\$\. Calculer \$P\((-?\d+)\)/), R = calc(z), T = [+t, 0], d = (u) => [T[0] - u[0], T[1] - u[1]];
    const v = mul([+k, 0], mul(d([+r, 0]), mul(d(R), d([R[0], -R[1]])))); if (v[1]) throw new Error('non réel'); return v[0];
  },
  'Point équidistant sur un axe': (q, o) => { // la différence des carrés des distances est affine : on la lit en 0 et en 1
    const [, a, b] = o.grab(q.statement, /\$\$\|([^|]*)\| = \|([^|]*)\|\$\$/), axe = /imaginaire pur/.test(q.statement), f = (t) => { const z = axe ? [0, t] : [t, 0], n = (e) => { const w = calc(e, { z }); return w[0] ** 2 + w[1] ** 2; }; return n(a) - n(b); };
    let n = f(0), d = f(0) - f(1); if (d < 0) { n = -n; d = -d; } const g = pgcd(n, d); return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`;
  },
  'Un programme qui tourne très longtemps': (q, o) => {
    const [, a, b, s, c, t, d] = o.grab(q.statement, /x, y = (-?\d+), (-?\d+)\n[\s\S]*?x, y = -y ([+-]) (\d+), x ([+-]) (\d+)/), n = +o.grab(q.statement, /suite\((\d+)\)/)[1];
    let x = +a, y = +b; for (let k = 0; k < n; k++) [x, y] = [-y + +(s + c), x + +(t + d)]; return cp([x, y]);
  }
};
