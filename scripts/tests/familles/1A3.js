'use strict';
/** 1A3 : chaque réponse est retrouvée d'après le seul énoncé affiché (ou la description de la figure), par une autre voie que le générateur. */
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const irr = (n, d) => { const g = pgcd(n, d) * (d < 0 ? -1 : 1); return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`; };
const labels = (q) => [...q.statement.matchAll(/aria-label="([^"]*)"/g)].map((m) => m[1].replace(/−/g, '-'));
const points = (s) => [...s.matchAll(/\((-?[\d.]+) ; (-?[\d.]+)\)/g)].map((m) => [+m[1], +m[2]]);
const pente = (f, x, h = 1e-4) => (f(x + h) - f(x - h)) / (2 * h);
/** Valeur d'un polynôme écrit en LaTeX */
const valeur = (s, x) => [...s.replace(/\s/g, '').replace(/\{,\}/g, '.').matchAll(/([+-]?)([\d.]*)([a-z]?)(?:\^(\d))?/g)].reduce((t, m) => (m[2] || m[3] ? t + (m[1] === '-' ? -1 : 1) * (m[2] === '' ? 1 : +m[2]) * (m[3] ? x ** (m[4] || 1) : 1) : t), 0);
/** Lignes du premier tableau de l'énoncé, cases sans dollars */
const lignes = (q) => q.statement.split('\n').filter((l) => /^\|/.test(l) && !/^\|[\s:|-]+\|$/.test(l)).map((l) => l.split('|').slice(1, -1).map((c) => c.replace(/\$/g, '').trim()));
/** Les bonnes valeurs d'un tableau de variations : [[x, f(x)], …] */
const tableau = (q) => { const [X, V] = lignes(q); return X.map((x, i) => [x, V[i]]).slice(1).filter(([x]) => x !== '').map(([x, v]) => [+x, +v]); };
/** Plus petite valeur de f sur ]0 ; M], par balayage puis resserrement */
const creux = (f, M) => { let a = M / 1000, b = M; for (let k = 0; k < 4; k++) { const p = (b - a) / 200; let m = a; for (let x = a; x <= b; x += p) if (f(x) < f(m)) m = x; a = Math.max(M / 1e5, m - p); b = Math.min(M, m + p); } return (a + b) / 2; };

module.exports = {
  // courbe reconstruite de proche en proche : +1 quand f monte, -1 quand elle descend
  "Extremum d'après le signe de la dérivée": (q) => {
    const [X, S] = lignes(q), Z = [], h = [0]; S.slice(1).forEach((c) => { if (c === '+' || c === '-') h.push(h[h.length - 1] + (c === '+' ? 1 : -1)); });
    X.slice(1).forEach((x) => { if (/^-?\d+$/.test(x)) Z.push(+x); });
    const veut = /sans/.test(q.statement) ? 0 : /maximum/.test(q.statement) ? 1 : -1, bon = Z.filter((_, i) => { const u = h[i + 1] - h[i], v = h[i + 1] - h[i + 2]; return u === v ? u === veut : veut === 0; });
    if (bon.length !== 1) throw new Error('ambigu');
    return String(bon[0]);
  },
  // chaque formule est essayée avec les dérivées approchées de u et de v : une seule est vraie et convient
  'Choisir la formule de dérivation': (q, o) => {
    const e = o.grab(q.statement, /f\(x\) = (.*?)\$\. On/)[1], js = (s) => { const t = s.replace(/\\left|\\right/g, ''); return (x) => (t === '\\sqrt{x}' ? Math.sqrt(x) : t === '\\dfrac{1}{x}' ? 1 / x : valeur(t, x)); };
    let u, v, forme, m;
    if ((m = e.match(/^\(([^)]*)\)\\sqrt\{x\}$/))) [u, v, forme] = [js(m[1]), Math.sqrt, 'uv'];
    else if ((m = e.match(/^\\dfrac\{1\}\{([^x].*|x.+)\}$/)) && !/\} [+-] /.test(e)) [u, v, forme] = [() => 1, js(m[1]), '1/v'];
    else if ((m = e.match(/^\\dfrac\{(.*x.*)\}\{([^{}]*)\}$/))) [u, v, forme] = [js(m[1]), js(m[2]), 'u/v'];
    else { m = e.match(/^(\\sqrt\{x\}|\\dfrac\{1\}\{x\}|x\^\d) ([+-]) (.*)$/); const w = js(m[3]); [u, v, forme] = [js(m[1]), (x) => (m[2] === '-' ? -1 : 1) * w(x), 'u+v']; }
    const f = { uv: (x) => u(x) * v(x), '1/v': (x) => 1 / v(x), 'u/v': (x) => u(x) / v(x), 'u+v': (x) => u(x) + v(x) }[forme];
    return q.options.map((t) => {
      const [g, d] = t.replace(/\$|\\left|\\right/g, '').replace(/\\dfrac\{([^{}]*)\}\{([^{}]*(?:\{[^{}]*\})?[^{}]*)\}/g, '[$1]/[$2]').split(' = ');
      const lhs = /\+/.test(g) ? 'u+v' : /\[u\]/.test(g) ? 'u/v' : /\[1\]/.test(g) ? '1/v' : 'uv';
      if (lhs !== forme) return false;
      return [1.3, 2.7].every((x) => {
        const A = u(x), B = v(x), a = pente(u, x), b = pente(v, x), somme = (s) => { let r = 0; for (const k of s.replace(/ /g, '').matchAll(/([+-]?)((?:u'|v'|v\^2|u|v|1)+)/g)) r += (k[1] === '-' ? -1 : 1) * (k[2].match(/u'|v'|v\^2|u|v|1/g).reduce((p, c) => p * { "u'": a, "v'": b, 'v^2': B * B, u: A, v: B, 1: 1 }[c], 1)); return r; };
        const n = d.match(/^(-?)\[(.*)\]\/\[(.*)\]$/), R = n ? (n[1] ? -1 : 1) * somme(n[2]) / somme(n[3]) : somme(d);
        return Math.abs(R - pente(f, x)) < 1e-4 * (1 + Math.abs(R));
      });
    });
  },
  // le point symétrique est placé, puis lu
  'Image par parité lue sur une courbe': (q, o) => {
    const P = points(labels(q)[0]), x = +o.grab(q.statement, /vaut \$f\((-?\d+)\)\$/)[1], S = P.map(([a, y]) => (/\*\*paire/.test(q.statement) ? [-a, y] : [-a, 0 - y]));
    return String(S.find(([a]) => a === x)[1]);
  },
  // f est remplacée par une ligne brisée : on lit sa hauteur et sa pente
  "Signe de $f$ ou signe de $f'$": (q) => {
    const P = tableau(q), g = (x) => { const i = P.findIndex(([a], k) => k < P.length - 1 && x > a && x < P[k + 1][0]), [[a, y], [b, z]] = [P[i], P[i + 1]]; if (y * z <= 0) return [NaN, (z - y) / (b - a)]; return [y + (z - y) * (x - a) / (b - a), (z - y) / (b - a)]; };
    const s = /\*\*positif/.test(q.statement) ? 1 : -1;
    return q.options.map((t) => { const m = t.match(/f('?)\((-?\d+)\)/), r = g(+m[2])[m[1] ? 1 : 0]; if (Number.isNaN(r)) throw new Error('signe inconnu'); return Math.sign(r) === s; });
  },

  // u et v sont remplacées par des fonctions affines qui ont ces valeurs ; pente approchée
  'Produit, quotient ou inverse sans expression': (q) => {
    const [H, V] = lignes(q), n = (c) => { const i = H.findIndex((h) => h.replace(/\(.*/, '') === c); return i < 0 ? 1 : +V[i]; }, a = +H[0].match(/\((-?\d+)\)/)[1], u = (h) => n('u') + n("u'") * h, v = (h) => n('v') + n("v'") * h;
    const f = /times v/.test(q.statement) ? (h) => u(h) * v(h) : /dfrac\{u/.test(q.statement) ? (h) => u(h) / v(h) : (h) => 1 / v(h), d = pente(f, 0, 1e-5), w = n('v') ** 2, den = /times v/.test(q.statement) ? 1 : w;
    if (!q.statement.includes(`f'(${a})`)) throw new Error('abscisse');
    if (Math.abs(d * den - Math.round(d * den)) > 1e-3) throw new Error('valeur');
    return irr(Math.round(d * den), den);
  },
  // le polynôme N est retrouvé par trois valeurs de f'(x) × v(x)²
  "Numérateur de la dérivée d'un quotient": (q, o) => {
    const [, u, v] = o.grab(q.statement, /\\frac\{([^{}]*)\}\{([^{}]*)\}\$\$/), f = (x) => valeur(u, x) / valeur(v, x), N = (x) => pente(f, x, 1e-3) * valeur(v, x) ** 2, X = [20, 21, 22], Y = X.map(N);
    const a = (Y[2] - 2 * Y[1] + Y[0]) / 2, b = Y[1] - Y[0] - a * 41, c = Y[0] - 400 * a - 20 * b;
    const r = [a, b, c].map(Math.round); if ([a, b].some((z, i) => Math.abs(z - r[i]) > 0.2) || Math.abs(Y[0] - (400 * r[0] + 20 * r[1] + r[2])) > 0.4) throw new Error('numérateur');
    return o.poly ? o.poly(r) : r.map((k, i) => (k ? `${k < 0 ? '-' : '+'}${Math.abs(k) === 1 && i < 2 ? '' : Math.abs(k)}${['x^2', 'x', ''][i]}` : '')).join('').replace(/^\+/, '');
  },
  // toutes les images, des deux côtés
  "Extremum sur tout l'intervalle grâce à la parité": (q) => {
    const s = /\*\*paire/.test(q.statement) ? 1 : -1, V = tableau(q).map((p) => p[1]), T = V.concat(V.map((v) => s * v));
    return String((/Quel est le maximum/.test(q.statement) ? Math.max(...T) : Math.min(...T)) + 0);
  },

  // signe de chaque parabole comparé au sens de la courbe, à gauche, au milieu, à droite
  'Reconnaître la courbe de la dérivée': (q, o) => {
    const [A, B] = labels(q), monte = /Elle monte/.test(A), z = [...A.matchAll(/abscisse (-?\d+)/g)].map((m) => +m[1]);
    const ok = [...B.matchAll(/par \((-?\d+) ; 0\) et \((-?\d+) ; 0\), (en dessous|au-dessus)/g)].map((m) => +m[1] === z[0] && +m[2] === z[1] && (m[3] === 'en dessous') === monte);
    if (ok.length !== 3 || ok.filter(Boolean).length > 1) throw new Error('courbes');
    return q.options.map((t) => { const m = t.match(/c_(\d)/); return m ? ok[m[1] - 1] : !ok.includes(true); });
  },
  // chaque ligne est contrôlée par des valeurs approchées
  "Trouver l'erreur : étude de variations": (q, o) => {
    const e = o.grab(q.statement, /fonction \$f\(x\) = ([^$]*)\$/)[1], f = (x) => valeur(e, x), l = [...q.statement.matchAll(/\*\*Ligne \d\*\* : (.*)\./g)].map((m) => m[1]), X = [-6.5, -2.5, -0.5, 0.5, 1.5, 6.5, 9];
    const fac = (t) => (x) => { const m = t.match(/^(-?\d+)\(x ([+-] \d+)\)\(x ([+-] \d+)\)$/), n = (s) => +s.replace(' ', ''); return m[1] * (x + n(m[2])) * (x + n(m[3])); }, proche = (g) => X.every((x) => Math.abs(g(x) - pente(f, x)) < 1e-3);
    const [, a, b] = l[2].match(/entre \$(-?\d+)\$ et \$(-?\d+)\$/).map(Number), mil = pente(f, (a + b) / 2) > 0, [, y, x] = l[4].match(/est \$(-?\d+)\$, atteint en \$(-?\d+)\$/).map(Number);
    const J = [proche((t) => valeur(l[0].match(/= ([^$]*)/)[1], t)), proche(fac(l[1].match(/= ([^$]*)/)[1])), /est positive entre/.test(l[2]) === mil && Math.abs(pente(f, a)) < 1e-5 && Math.abs(pente(f, b)) < 1e-5, / croissante/.test(l[3]) === mil && l[3].includes(`[${a} ; ${b}]`), Math.abs(f(x) - y) < 1e-9 && f(x - 0.01) < y && f(x + 0.01) < y];
    if (J.filter((j) => !j).length !== 1) throw new Error(`lignes : ${J}`);
    return String(J.indexOf(false) + 1);
  },
  // balayage de l'intervalle, par pas de 1/20
  'Plus grande ou plus petite valeur sur un intervalle fermé': (q, o) => {
    const [, e, m, u, v] = o.grab(q.statement, /f\(x\) = ([^$]*)\$\. Quel est le (\S+) de \$f\$ sur l'intervalle \$\[(-?\d+) ; (-?\d+)\]/), V = []; for (let k = u * 20; k <= v * 20; k++) V.push(Math.round(valeur(e, k / 20) * 1e6) / 1e6);
    return String(m === 'maximum' ? Math.max(...V) : Math.min(...V));
  },
  // intersection cherchée par dichotomie sur la tangente
  'Un pas de la méthode de Newton': (q, o) => {
    const [, e, x0] = o.grab(q.statement, /f\(x\) = ([^$]*)\$ et on part de \$x_0 = (\d+)\$/), f = (x) => valeur(e, x), a = +x0, m = pente(f, a), T = (x) => f(a) + m * (x - a); let g = -50, d = 50; while (d - g > 1e-10) { const c = (g + d) / 2; if (T(c) < 0) g = c; else d = c; }
    const D = Math.round(m); if (Math.abs(g * D - Math.round(g * D)) > 1e-3) throw new Error('x1');
    return irr(Math.round(g * D), D);
  },

  // volumes calculés pour toutes les découpes, au dixième de millimètre
  'Boîte dans une feuille rectangulaire': (q, o) => {
    const [, A, B] = o.grab(q.statement, /de \$(\d+)\$ cm sur \$(\d+)\$ cm/).map(Number); let V = 0; for (let k = 1; k < B * 50; k++) V = Math.max(V, k / 100 * (A - k / 50) * (B - k / 50));
    return String(Math.round(V * 1000) / 1000);
  },
  // coût moyen de 1, 2, 3… 100 objets
  'Coût moyen le plus bas': (q, o) => {
    const e = o.grab(q.statement, /C\(q\) = (.*?)\$\$/)[1]; let k = 1; for (let n = 1; n <= 100; n++) if (valeur(e, n) / n < valeur(e, k) / k - 1e-9) k = n;
    return String(Math.round((/en euros \?/.test(q.statement) ? valeur(e, k) / k : k) * 1e6) / 1e6).replace('.', ',');
  },
  // longueur totale cherchée par balayage de x
  'Enclos partagé : la clôture la plus courte': (q, o) => {
    const S = +o.grab(q.statement, /de \$(\d+)\$ m²/)[1], k = +labels(q)[0].match(/Ces (\d) traits/)[1], f = (x) => k * x + 2 * S / x, r = f(creux(f, 100));
    return String(Math.round(r * 1000) / 1000);
  },
  // tous les couples d'entiers sont essayés, avec une pente approchée
  "Retrouver une fonction d'après son extremum": (q, o) => {
    const [, t, y] = o.grab(q.statement, /local en \$(-?\d+)\$, égal à \$(-?\d+)\$/).map(Number), inv = /dfrac\{b\}/.test(q.statement), R = [];
    for (let a = -30; a <= 30; a++) for (let b = -200; b <= 200; b++) { const f = inv ? (x) => a * x + b / x : (x) => x ** 3 + a * x * x + b; if (Math.abs(f(t) - y) < 1e-9 && Math.abs(pente(f, t)) < 1e-5) R.push(`(${a};${b})`); }
    if (R.length !== 1) throw new Error(`${R.length} couples`);
    return R[0];
  }
};
