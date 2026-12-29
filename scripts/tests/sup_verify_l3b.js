'use strict';
/**
 * Recalcul indépendant des familles de js/complementsL3b.js (appelé par test_complements_sup.js).
 * Clé « chapitre | titre ». Chaque fonction relit l'énoncé et retrouve la réponse par une autre voie : évaluation numérique des formules affichées,
 * exécution des programmes affichés, énumération, simulation ; outils : sup_tools.js.
 */
const { matrices, grab, num, ordre, multi, propositions, det, simpson } = require('./sup_tools');

// ---------------------------------------------------------------- lecture d'un énoncé
/** Formule LaTeX → fonction de ses variables : f('\\dfrac{2x}{n + 1}')({ x: 3, n: 1 }) vaut 3 */
const formule = (src) => {
  const s = src.replace(/\\(?:left|right|displaystyle|limits|,|;|!)/g, '').replace(/\{,\}/g, '.').replace(/\\dfrac|\\tfrac/g, '\\frac').replace(/\\(?:times|cdot)/g, '*').replace(/\\alpha/g, 'α').replace(/\s+/g, '');
  let i = 0, abs = 0;
  const bad = () => { throw new Error(`formule non lue : ${src} (${s.slice(i, i + 12)})`); };
  const eat = (c) => { if (s.startsWith(c, i)) { i += c.length; return true; } return false; };
  const need = (c) => { if (!eat(c)) bad(); };
  let expr;
  const arg = () => { if (eat('{')) { const e = expr(); need('}'); return e; } return atom(true); };
  const FN = { '\\ln': Math.log, '\\sin': Math.sin, '\\cos': Math.cos, '\\exp': Math.exp, '\\arctan': Math.atan };
  const base = (un) => {
    if (eat('(')) { const o = abs; abs = 0; const e = expr(); abs = o; need(')'); return e; }
    if (eat('|')) { abs++; const e = expr(); abs--; need('|'); return (v) => Math.abs(e(v)); }
    if (eat('{')) { const e = expr(); need('}'); return e; }
    if (eat('\\frac')) { const a = arg(), b = arg(); return (v) => a(v) / b(v); }
    if (eat('\\sqrt')) { const a = arg(); return (v) => Math.sqrt(a(v)); }
    if (eat('\\pi')) return () => Math.PI;
    for (const k of Object.keys(FN)) if (eat(k)) { const a = factor(); return (v) => FN[k](a(v)); }
    const m = s.slice(i).match(un ? /^\d/ : /^\d+(?:\.\d+)?/);
    if (m) { i += m[0].length; return () => +m[0]; }
    const l = s.slice(i).match(/^[a-zA-Zα](?:_(?:\d|\{[^}]*\}))?/);
    if (!l) bad();
    i += l[0].length; const n = l[0].replace(/[_{}]/g, '');
    return (v) => { if (n in v) return v[n]; if (n === 'e') return Math.E; throw new Error('variable inconnue ' + n); };
  };
  const atom = (un) => base(un);
  function factor() {
    const b = base(false);
    if (eat('^')) { const k = arg(); return (v) => Math.pow(b(v), k(v)); }
    return b;
  }
  const term = () => {
    let a = factor();
    while (i < s.length && !/[+\-)},=\]]/.test(s[i]) && !(s[i] === '|' && abs)) {
      if (eat('*')) { const b = factor(), p = a; a = (v) => p(v) * b(v); } else if (eat('/')) { const b = factor(), p = a; a = (v) => p(v) / b(v); } else { const b = factor(), p = a; a = (v) => p(v) * b(v); }
    }
    return a;
  };
  expr = () => {
    const neg = eat('-'); let a = term(); if (neg) { const p = a; a = (v) => -p(v); }
    for (;;) {
      if (eat('+')) { const b = term(), p = a; a = (v) => p(v) + b(v); } else if (eat('-')) { const b = term(), p = a; a = (v) => p(v) - b(v); } else return a;
    }
  };
  const f = expr(); if (i < s.length) bad();
  return f;
};
const val = (s, v = {}) => formule(String(s).replace(/\$/g, ''))(v);
const tuple = (l) => `(${l.join(';')})`;
/** Fraction irréductible égale à un flottant */
const frac = (x, max = 20000, e = 1e-9) => { for (let d = 1; d <= max; d++) { const n = Math.round(x * d); if (Math.abs(n / d - x) < e / Math.max(1, d / 50)) return d === 1 ? String(n + 0) : `${n}/${d}`; } throw new Error('fraction non trouvée : ' + x); };
const fracs = (l, m, e) => tuple(l.map((x) => frac(x, m, e)));
const proche = (a, b, e = 1e-7) => Math.abs(a - b) <= e * Math.max(1, Math.abs(a), Math.abs(b));
const seul = (l) => { if (l.length !== 1) throw new Error('solutions trouvées : ' + l); return l[0]; };
/** Somme d'une série à convergence géométrique */
const somme = (f, a, n = 400) => { let s = 0; for (let k = a; k < a + n; k++) { const t = f(k); s += t; if (k > a + 40 && Math.abs(t) < 1e-17) break; } return s; };
const coords = (s) => [...s.matchAll(/\((-?[\d.,]+), (-?[\d.,]+)\)/g)].map((m) => [+m[1], +m[2]]);
/** QCM : indice de la seule option reconnue */
const option = (q, re) => { const h = q.options.map((o, i) => [o, i]).filter(([o]) => re.test(o)); if (h.length !== 1) throw new Error(`option ${re} reconnue ${h.length} fois`); return h[0][1]; };
/** Banque d'énoncés : [[expression de l'énoncé, résultat], …] */
const selon = (s, table) => { const t = table.filter(([re]) => re.test(s)); if (t.length !== 1) throw new Error(`énoncé reconnu ${t.length} fois : ${s.slice(0, 100)}`); return t[0][1]; };
const pgcdE = (a, b) => (b ? pgcdE(b, a % b) : Math.abs(a));
/** Plus petit entier vérifiant une condition */
const premier = (f, a = 0, b = 1e6) => { for (let n = a; n <= b; n++) if (f(n)) return n; throw new Error('aucun entier'); };
/** Résolution d'un système carré */
const resoudre = (A, b) => {
  const M = A.map((l, i) => [...l, b[i]]), n = M.length;
  for (let c = 0; c < n; c++) {
    let p = c; for (let i = c; i < n; i++) if (Math.abs(M[i][c]) > Math.abs(M[p][c])) p = i;
    if (Math.abs(M[p][c]) < 1e-10) return null;
    [M[c], M[p]] = [M[p], M[c]];
    for (let i = 0; i < n; i++) if (i !== c) { const f = M[i][c] / M[c][c]; M[i] = M[i].map((x, j) => x - f * M[c][j]); }
  }
  return M.map((l, i) => l[n] / l[i]);
};

// ---------------------------------------------------------------- L3-SDF
const fnDe = (s) => formule(grab(s, /f_n\(x\) = ([^$]*?)\.?\$/)[1]);
/** Maximum numérique sur [0 ; +∞[ d'une fonction positive, en échelle logarithmique */
const supLog = (f) => { let m = -Infinity; for (let t = -40; t <= 12; t += 0.002) m = Math.max(m, f(Math.exp(t))); return m; };
const SDF = {
  'L3-SDF | Limite simple selon la position de x': (q) => { const f = fnDe(q.statement.replace(/\$\$\s*/g, '$')); return fracs([0.5, 1, 2].map((x) => f({ x, n: 80 }))); },
  'L3-SDF | Tester l\'uniformité sur une suite de points': (q) => { const f = fnDe(q.statement), x = formule(grab(q.statement, /points \$x_n = ([^$]*)\$/)[1]); return frac(f({ n: 1000, x: x({ n: 1000 }) })); },
  'L3-SDF | Domaine de convergence simple d\'une série': (q) => {
    const u = formule(grab(q.statement, /\\sum_\{n \\ge 1\} ([^$]*)\$/)[1]);
    const riemann = /\\dfrac\{1\}\{n\^/.test(q.statement);
    // raison u(2)/u(1) en valeur absolue, ou exposant de Riemann : fonction affine par morceaux de x
    const conv = (x) => (riemann ? -Math.log(u({ n: 2, x })) / Math.log(2) > 1 + 1e-9 : Math.abs(u({ n: 3, x }) / u({ n: 2, x })) < 1 - 1e-9 || u({ n: 2, x }) === 0);
    const bords = []; let prec = conv(-40.0001);
    for (let j = -40 * 60; j <= 40 * 60; j++) { const c = conv(j / 60 + 1e-6); if (c !== prec) { bords.push(frac(j / 60, 60)); prec = c; } }
    if (bords.length === 2) return `]${bords[0]};${bords[1]}[`;
    if (bords.length === 1 && prec) return `]${bords[0]};+∞[`;
    throw new Error('bornes : ' + bords);
  },
  'L3-SDF | Majorer un reste alterné indépendamment de x': (q) => {
    const d = formule(grab(q.statement, /\\dfrac\{\(-1\)\^n\}\{([^}]*)\}/)[1]), M = num(grab(q.statement, /\\le \\dfrac\{1\}\{([^}]*)\}\$ pour/)[1]);
    return premier((n) => [0, 0.01, 1, 5, 100].every((x) => 1 / d({ n: n + 1, x }) <= 1 / M + 1e-15), 1);
  },
  'L3-SDF | Écart uniforme lu sur une figure': (q) => {
    const m = grab(q.statement, /joint les points (.*?)\. La courbe de g.*?joint les points (.*?)\./), A = coords(m[1]), B = coords(m[2]);
    const at = (P, x) => { const i = Math.min(P.length - 2, Math.floor(x)); return P[i][1] + (x - i) * (P[i + 1][1] - P[i][1]); };
    let best = [-1, -1]; for (let j = 0; j <= 600; j++) { const e = Math.abs(at(A, j / 100) - at(B, j / 100)); if (e > best[1] + 1e-9) best = [j / 100, e]; }
    return tuple([best[0], Math.round(best[1])]);
  },
  'L3-SDF | Limite d\'une somme de série en l\'infini': (q) => { const u = formule(grab(q.statement, /\\sum_\{n \\ge 1\} ([^$]*)\$/)[1]); return frac(somme((n) => u({ n, x: 1e11 }), 1), 200, 1e-7); },
  'L3-SDF | Exposant critique pour la convergence uniforme': (q) => {
    const f = fnDe(q.statement), g = (n) => Math.log(supLog((x) => f({ x, n, α: 0 })));
    return `]-∞;${frac(-(g(100) - g(10)) / Math.log(10), 2, 1e-3)}[`;
  },
  'L3-SDF | Choisir l\'argument qui règle la question': (q) => {
    const src = grab(q.statement, /f_n\(x\) = ([^$]*)\$ pour \$x \\in ([^$]*)\$/), f = formule(src[1]), k0 = src[2].replace(/\\left|\\right/g, '');
    const R = /mathbb/.test(k0), m = R ? null : k0.match(/\[([^;]*) ; ([^\]\[]*)([\]\[])/), a = R ? -1000 : val(m[1]), inf = R || /infty/.test(m[2]), b = inf ? 1000 : val(m[2]), ferme = !inf && m[3] === ']';
    const N = 40000000, F = (n, x) => f({ n, x });
    const pts = []; for (let j = 0; j <= 4000; j++) pts.push(a + (b - a) * j / 4000 * 0.99999); if (ferme) pts.push(b); if (R) pts.push(0);
    const lim = pts.map((x) => F(N, x));
    if (pts.some((x) => ![N + 1, 2 * N, 3 * N + 1].every((n) => Math.abs(F(n, x) - F(N, x)) < 1e-3 * (1 + Math.abs(x))))) return option(q, /ne converge pas simplement/);
    // écart uniforme au rang 300, avec des points resserrés près des bornes et des points de l'ordre de n
    const L = (x) => F(N, x);
    const ecart = (n) => {
      const extra = []; for (let j = 1; j < 400; j++) extra.push(a + j / (20 * n), inf ? j : b - j / (20 * n)); if (R) extra.push(-n, n, 10 * n);
      return Math.max(...pts.concat(extra).filter((x) => x >= a && (inf || x < b || (ferme && x <= b))).map((x) => Math.abs(F(n, x) - L(x))));
    };
    const ec = ecart(300), ec2 = ecart(100);
    if (ec < 0.12 || ec < ec2 / 2.5) return option(q, /convergence est uniforme : /);
    // discontinuité de la limite : saut entre un point et un point très voisin
    const saut = [a, ferme ? b : null].some((x) => x !== null && !R && [1e-4].some((h) => { const y = x === a ? a + h : b - h; return Math.abs(L(x) - L(y)) > 0.2; }));
    return option(q, saut ? /discontinue/ : /points \$x_n\$ bien choisis/);
  },
  'L3-SDF | Modes de convergence : juger des affirmations': (q) => multi(q, [
    [/converge normalement sur \$I\$, alors \$\\sum u_n\$ converge uniformément/, true], [/chaque \$f_n\$ est bornée/, true], [/alors \$\\\|u_n\\\|_\\infty \\to 0\$/, true], [/sur tout segment de \$I\$, alors \$f\$ est continue/, true], [/sont croissantes/, true], [/peut ne pas être dérivable/, true],
    [/converge uniformément sur \$I\$, alors \$\\sum u_n\$ converge normalement/, false], [/simplement vers une fonction continue/, false], [/sur tout segment de \$I\$, alors elle/, false], [/les \$f_n\$ sont continues et si \$\\int_0/, false], [/\(f_n'\)\$ converge simplement/, false], [/\\frac\{x\}\{n\^2\}/, false]
  ]),
  // Première ligne fausse, établie à la main pour chaque étude (contre-exemple : x_n = 1/n ; divergence de Σ 1/n ; limite discontinue ; sup infini)
  'L3-SDF | Trouver l\'erreur : convergence uniforme et échange de limites': (q) => selon(q.statement, [[/dfrac\{nx\}\{1 \+ \dn\^2x\^2\}/, 3], [/veut dériver/, 3], [/x\^n\(1 - x\)/, 4], [/n\^2x\\,e\^\{-nx\}/, 2]]),
  'L3-SDF | Ordonner une preuve : une limite uniforme de fonctions continues est continue': (q) => ordre(q, [/^Soit \$\\varepsilon/, /^Cette fonction/, /^Pour un tel/, /^Chacun/]),
  'L3-SDF | Ordonner une preuve : la convergence normale entraîne la convergence uniforme': (q) => ordre(q, [/^Pour tout \$x \\in A/, /^Par comparaison/, /^Son reste/, /^Le second membre/, /^Ce dernier/]),
  'L3-SDF | Ordonner une preuve : dériver une limite de fonctions': (q) => ordre(q, [/^Comme \$f_n\$ est/, /^Dans cette égalité/, /^Comme de plus/, /^Dans cette formule/, /^On dérive/]),
  'L3-SDF | Deux seuils : norme uniforme et intégrale': (q) => {
    const f = fnDe(q.statement), S = (n) => Math.log(supLog((x) => f({ x, n, α: 0 })));
    const I = (n) => { let s = 0; for (let t = -40; t < 10; t += 0.01) { const x = Math.exp(t); s += f({ x, n, α: 0 }) * x * 0.01; } return Math.log(s); };
    return tuple([S, I].map((g) => Math.round(-(g(30) - g(3)) / Math.log(10))));
  },
  'L3-SDF | Somme obtenue par dérivation terme à terme': (q) => { const u = formule(grab(q.statement, /En déduire \$\\displaystyle\\sum_\{n \\ge 1\} ([^$]*)\$/)[1]); return frac(somme((n) => u({ n }), 1), 300, 1e-8); },
  'L3-SDF | Retrouver la borne par intégration terme à terme': (q) => {
    const u = formule(grab(q.statement, /\\sum_\{n \\ge 0\} (.*?) = \\ln/)[1]), y = val(grab(q.statement, /= (\\ln[^$]*?)\.\$\$/)[1]);
    let a = 0, b = 1; // la somme est croissante en a
    const S = (x) => { let s = 0; for (let n = 0; n < 4000; n++) { const t = u({ n, a: x }); s += t; if (Math.abs(t) < 1e-15) break; } return s; };
    for (let k = 0; k < 50; k++) { const m = (a + b) / 2; if (S(m) < y) a = m; else b = m; }
    return frac(a, 40, 1e-6);
  }
};

// ---------------------------------------------------------------- L3-SER
/** Partie réelle et partie imaginaire de « 3 - 4i », « -2i », « 5 » */
const complexe = (s) => { let a = 0, b = 0; (s.replace(/\s/g, '').match(/[+-]?[^+-]+/g) || []).forEach((t) => { if (t.endsWith('i')) { const c = t.slice(0, -1); b += c === '' || c === '+' ? 1 : c === '-' ? -1 : +c; } else a += +t; }); return [a, b]; };
const serieDe = (s, re) => formule(grab(s, re)[1]);
/** Coefficients de Taylor en 0 d'une fonction analytique, par la formule de Cauchy sur un petit cercle : f est évaluée en complexes */
const taylor = (F, n, rho) => { const N = 256; let s = 0; for (let k = 0; k < N; k++) { const t = 2 * Math.PI * k / N, [x, y] = F([rho * Math.cos(t), rho * Math.sin(t)]); s += x * Math.cos(n * t) + y * Math.sin(n * t); } return s / N / rho ** n; };
const C = { mul: (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]], div: (a, b) => { const m = b[0] ** 2 + b[1] ** 2; return [(a[0] * b[0] + a[1] * b[1]) / m, (a[1] * b[0] - a[0] * b[1]) / m]; }, exp: (a) => [Math.exp(a[0]) * Math.cos(a[1]), Math.exp(a[0]) * Math.sin(a[1])] };
C.pow = (a, n) => (n ? C.mul(a, C.pow(a, n - 1)) : [1, 0]);
const coefX = (s) => { const f = formule(s); return [f({ x: 0 }), f({ x: 1 }) - f({ x: 0 })]; };
const SER = {
  'L3-SER | Encadrer un rayon de convergence': (q) => { const m = grab(q.statement, /converge en \$z = ([^$]*)\$ et diverge en \$z = ([^$]*)\$/); return tuple([m[1], m[2]].map((z) => Math.hypot(...complexe(z)))); },
  'L3-SER | Dérivée n-ième en 0 lue sur une série': (q) => {
    const s = grab(q.statement, /f\(x\) = ([^$]*)\$/)[1], n = +grab(q.statement, /f\^\{\((\d)\)\}\(0\)/)[1]; let F;
    let m = s.match(/^\\dfrac\{(\d*)x(?:\^\{(\d)\})?\}\{([^}]*)\}\.?$/);
    if (m) { const [u, v] = coefX(m[3]); F = (z) => C.div(C.mul([+(m[1] || 1), 0], C.pow(z, +(m[2] || 1))), [u + v * z[0], v * z[1]]); } else {
      m = grab(s, /^(\d*)x(?:\^\{(\d)\})?\\,e\^\{([^}]*)\}/); const k = coefX(m[3])[1];
      F = (z) => C.mul(C.mul([+(m[1] || 1), 0], C.pow(z, +(m[2] || 1))), C.exp([k * z[0], k * z[1]]));
    }
    let f = 1; for (let i = 2; i <= n; i++) f *= i;
    return Math.round(taylor(F, n, 0.15) * f);
  },
  'L3-SER | Produit de Cauchy : coefficient de degré 2': (q) => {
    const m = grab(q.statement, /\\dfrac\{e\^\{([^}]*)\}\}\{([^}]*)\}/), a = coefX(m[1])[1], [u, v] = coefX(m[2]);
    return frac(taylor((z) => C.div(C.exp([a * z[0], a * z[1]]), [u + v * z[0], v * z[1]]), 2, 0.15), 4, 1e-6);
  },
  'L3-SER | Rayon d\'une série à factorielles': (q) => {
    const m = grab(q.statement, /\\sum_\{n \\ge 0\} (.*?)\\,z\^n/)[1], lf = (n) => { let s = 0; for (let i = 2; i <= n; i++) s += Math.log(i); return s; };
    const ks = m.match(/^\\dfrac\{1\}\{(\d)\^n\}/), k = ks ? -Math.log(+ks[1]) : Math.log(+grab(m, /^(\d)\^n/)[1]);
    const L = selon(m, [[/\(n!\)\^2\}\{\(2n\)!/, (n) => 2 * lf(n) - lf(2 * n)], [/n!\\,\(2n\)!\}\{\(3n\)!/, (n) => lf(n) + lf(2 * n) - lf(3 * n)], [/\(n!\)\^3\}\{\(3n\)!/, (n) => 3 * lf(n) - lf(3 * n)], [/\(4n\)!\}\{\(\(2n\)!\)\^2/, (n) => lf(4 * n) - 2 * lf(2 * n)]]);
    // Hadamard : (ln a_{2n} - ln a_n)/n, avec extrapolation des termes en ln(n)/n
    const g = (n) => (L(n + 1) - L(n)), lim = 2 * g(20000) - g(10000);
    return frac(Math.exp(-(lim + k)), 200, 1e-5);
  },
  'L3-SER | Rayon lu dans le plan complexe': (q) => {
    const p = coords(grab(q.statement, /Croix rouges aux points (.*?)\. Point/)[1]), c = coords(grab(q.statement, /au point \((.*?)\)\./)[0])[0];
    if (p.some(([a, b]) => !p.some(([x, y]) => x === a && y === -b))) throw new Error('pôles non conjugués');
    return premier((n) => p.some(([a, b]) => (a - c[0]) ** 2 + (b - c[1]) ** 2 <= n), 0, 200);
  },
  'L3-SER | Convergence en un point du bord': (q) => {
    const z = +grab(q.statement, /au point \$z = (-?\d+)\$/)[1];
    return multi(q, (t) => {
      const u = formule(grab(t, /\\sum_\{n \\ge 1\} ([^$]*)\$/)[1].replace(/\\,\d\^n/, '').replace(/\{\d\^n\}/, '{1}')), k = +grab(t, /(\d)\^n\}/)[1]; if (Math.abs(z) !== k) throw new Error('point hors du bord');
      let s = 0; const N = 200000; for (let n = N; n < 2 * N; n++) s += u({ n, z: z / k });
      return Math.abs(s) < 0.05 && Math.abs(u({ n: N, z: z / k })) < 0.05;
    });
  },
  'L3-SER | Équation différentielle d\'ordre 2 : relation de récurrence': (q) => {
    const m = grab(q.statement, /y'' = (-?\d*)xy' ([+-]) (\d*)y\$ telle que \$y\(0\) = (-?\d+)\$ et \$y'\(0\) = (-?\d+)\$/), un = (s) => (s === '' ? 1 : s === '-' ? -1 : +s);
    const a = un(m[1]), b = (m[2] === '-' ? -1 : 1) * un(m[3]), n = +grab(q.statement, /Calculer \$c_\{(\d)\}/)[1];
    // approximations successives : y ← A + Bx + ∬(a x y' + b y)
    let y = [+m[4], +m[5]];
    for (let t = 0; t < 8; t++) { const z = [+m[4], +m[5]]; y.forEach((c, i) => { z[i + 2] = (z[i + 2] || 0) + (a * i * c + b * c) / ((i + 2) * (i + 1)); }); y = z.slice(0, 10); }
    return frac(y[n], 400);
  },
  'L3-SER | Développer autour d\'un autre point': (q) => {
    const f = serieDe(q.statement, /f\(x\) = ([^$]*)\$/), x0 = +grab(q.statement, /x_0 = (-?\d+)/)[1];
    // pôle : 1/f est affine ; dérivée seconde par différences finies centrées
    const g = (x) => 1 / f({ x: x + 0.001234 }), p = -g(0) / (g(1) - g(0)) + 0.001234, h = 1e-3, d2 = (f({ x: x0 + h }) - 2 * f({ x: x0 }) + f({ x: x0 - h })) / h / h / 2;
    return tuple([frac(Math.abs(p - x0), 5, 1e-6), frac(d2, 64, 2e-4)]);
  },
  'L3-SER | Conditions de Cauchy-Riemann : partie imaginaire': (q) => {
    const P = formule(grab(q.statement, /P\(x, y\) = ([^$]*)\$/)[1]), h = 1e-4;
    // Q(x, y) = ∫ (-P_y dx + P_x dy) de 0 à (x, y) ; on lit m = Q(1, 0) et n = Q(1, 1) - (terme en y)
    const Px = (x, y) => (P({ x: x + h, y }) - P({ x: x - h, y })) / 2 / h, Py = (x, y) => (P({ x, y: y + h }) - P({ x, y: y - h })) / 2 / h;
    const Q = (X, Y) => simpson((t) => -Py(t, 0), 0, X, 20) + simpson((t) => Px(X, t), 0, Y, 20);
    return tuple([Math.round(Q(1, 0)), Math.round(Q(1, 1) - Q(0, 1) - Q(1, 0))].map((x) => x + 0));
  },
  'L3-SER | Rayon et bord : juger des affirmations': (q) => multi(q, [
    [/n\^2a_n/, true], [/a_n 2\^n/, true], [/\\le 5/, true], [/R_a < R_b/, true], [/1 \+ x\^2/, true], [/f\^\{\(n\)\}\(0\)/, true],
    [/au moins un point du cercle/, false], [/a_n 3\^n/, false], [/^Toute fonction/, false], [/limite finie/, false], [/z\^\{2n\}/, false], [/R_a = R_b/, false]
  ]),
  'L3-SER | Ordonner une preuve : lemme d\'Abel': (q) => ordre(q, [/^Par hypothèse/, /^Avec ce nombre/, /^Ce majorant/, /^Comme/, /^Le terme général/]),
  'L3-SER | Ordonner une preuve : principe des zéros isolés en 0': (q) => ordre(q, [/^Les coefficients/, /^Tous les termes/, /^Cette fonction/, /^Par continuité/, /^Pour \$0/]),
  'L3-SER | Ordonner une preuve : la série dérivée a le même rayon': (q) => ordre(q, [/^Soit/, /^Comme/, /^Avec cette/, /^Or ce/, /^Par comparaison/]),
  'L3-SER | Somme à coefficients polynomiaux': (q) => { const u = serieDe(q.statement, /\\sum_\{n \\ge 0\} ([^$]*?)\$\./); return frac(somme((n) => u({ n }), 0), 1000, 1e-8); },
  'L3-SER | Série génératrice d\'une suite récurrente': (q) => {
    const m = grab(q.statement, /u_0 = (-?\d+)\$, \$u_1 = (-?\d+)\$ et \$u_\{n\+2\} = ([^$]*)\$/), k = +grab(q.statement, /\\dfrac\{u_n\}\{(\d+)\^n\}/)[1], g = formule(m[3].replace(/u_\{n\+1\}/g, 'v').replace(/u_n/g, 'w'));
    const R = 1 / val(grab(q.statement, /le rayon est \$([^$]*)\$/)[1]);
    let a = +m[1], b = +m[2], s = 0, p = 1; const t = [];
    for (let n = 0; n < 600; n++) { s += a / p; p *= k; t.push(Math.abs(a)); [a, b] = [b, g({ v: b, w: a })]; if (p > 1e280) break; }
    const N = Math.min(t.length - 1, 60); if (Math.abs(t[N] / t[N - 1] - R) > 1e-3) throw new Error('rayon annoncé faux');
    return frac(s, 3000, 1e-9);
  },
  'L3-SER | Somme alternée avec le théorème radial d\'Abel': (q) => {
    const u = serieDe(q.statement, /\\sum_\{n \\ge 0\} ([^$]*?)\$\./); let S = []; let s = 0;
    for (let n = 0; n < 4000; n++) { s += u({ n }); if (n >= 3980) S.push(s); }
    while (S.length > 1) S = S.slice(1).map((x, i) => (x + S[i]) / 2); // moyennes successives (transformation d'Euler)
    const out = []; for (let a = -40; a <= 40; a++) { const b = S[0] - a * Math.LN2; if (Math.abs(b - Math.round(b)) < 1e-9 && Math.abs(b) < 40) out.push([a, Math.round(b) + 0]); }
    return tuple(seul(out));
  }
};

// ---------------------------------------------------------------- L3-FOU
/** Segments « du point (i, a) inclus au point (i+1, b) exclu » d'un signal périodique : renvoie f(x) hors des entiers */
const signalLu = (s) => {
  const p = +grab(s, /de période (\d)/)[1], c = [...s.matchAll(/segment du point \((\d), (\d)\) inclus au point \((\d), (\d)\) exclu/g)].map((m) => m.slice(1).map(Number));
  if (c.length !== p) throw new Error('période mal décrite');
  return (x) => { const y = ((x % p) + p) % p, g = c.find((l) => l[0] <= y && y < l[2]); return g[1] + (g[3] - g[1]) * (y - g[0]); };
};
/** Coefficients de Fourier sur ]-π ; π[, par Simpson sur des morceaux qui évitent les sauts en 0 et en ±π */
const fourier = (f, trig, n, N = 4000) => { const e = 1e-12, g = (t) => f(t) * trig(n * t); return (simpson(g, -Math.PI + e, -e, N) + simpson(g, e, Math.PI - e, N)) / Math.PI; };
const FOU = {
  'L3-FOU | Passer des coefficients complexes aux coefficients réels': (q) => {
    const m = grab(q.statement, /c_\{(\d)\}\(f\) = ([^$]*)\$/), [x, y] = complexe(m[2]), n = +m[1];
    // f(t) = c e^{int} + conjugué, projeté sur cos et sin
    const f = (t) => 2 * (x * Math.cos(n * t) - y * Math.sin(n * t));
    return tuple([Math.cos, Math.sin].map((g) => Math.round(fourier(f, g, n, 400)) + 0));
  },
  'L3-FOU | Passer des coefficients réels aux coefficients complexes': (q) => {
    const f = formule(grab(q.statement, /f\(t\) = ([^$]*)\$/)[1].replace(/\((\d)t\)/g, '(($1)*t)')), n = +grab(q.statement, /c_\{(\d)\}\(f\)/)[1], g = (t) => f({ t });
    return tuple([fourier(g, Math.cos, n, 400) / 2, -fourier(g, Math.sin, n, 400) / 2].map((x) => Math.round(x) + 0));
  },
  'L3-FOU | Coefficient constant lu sur un graphique': (q) => { const f = signalLu(q.statement), p = +grab(q.statement, /T = (\d)/)[1]; let s = 0; for (let i = 0; i < p * 100; i++) s += f(i / 100 + 0.005) / 100; return frac(s / p, 10, 1e-7); },
  'L3-FOU | Coefficients nuls par parité': (q) => {
    const pair = /coefficients \$b_n\$/.test(q.statement);
    return multi(q, (t) => { const f = formule(grab(t, /f\(t\) = ([^$]*)\$/)[1]); return [0.3, 1.1, 2, 2.9].every((x) => proche(f({ t: x }), (pair ? 1 : -1) * f({ t: -x }))); });
  },
  'L3-FOU | Somme d\'une série de Fourier lue sur un graphique': (q) => {
    const f = signalLu(q.statement), m = grab(q.statement, /\(S\((-?\d+)\) ; S\((\d+)\)\)/), h = 1e-7;
    return tuple([m[1], m[2]].map((x) => frac((f(+x - h) + f(+x + h)) / 2, 2, 1e-5)));
  },
  'L3-FOU | Un coefficient d\'une fonction en escalier': (q) => {
    const s = q.statement, m = grab(s, /Elle vaut \$(-?\d+)\$ sur \$([^$]*)\$ et \$(-?\d+)\$ sur/), c = grab(s, /coefficient \$([ab])_\{(\d)\}/), demi = /frac/.test(m[2]);
    const f = (t) => (demi ? Math.abs(t) < Math.PI / 2 : t > 0) ? +m[1] : +m[3], g = (t) => f(t) * (c[1] === 'a' ? Math.cos : Math.sin)(+c[2] * t), e = 1e-12, P = Math.PI;
    let I = 0; for (let j = -2; j < 2; j++) I += simpson(g, j * P / 2 + e, (j + 1) * P / 2 - e, 800);
    return frac(I, 7, 1e-6);
  },
  'L3-FOU | Distance à un espace de polynômes trigonométriques': (q) => {
    const f = formule(grab(q.statement, /f\(t\) = ([^$]*?)\.?\$\$/)[1].replace(/\((\d)t\)/g, '(($1)*t)')), N = +grab(q.statement, /au plus \$(\d)\$/)[1], g = (t) => f({ t });
    // moyenne de f² moins les composantes de fréquence ≤ N, par sommes sur 64 points
    const moy = (h) => { let s = 0; for (let i = 0; i < 64; i++) s += h(2 * Math.PI * i / 64); return s / 64; };
    let d = moy((t) => g(t) ** 2) - moy(g) ** 2;
    for (let n = 1; n <= N; n++) d -= 2 * moy((t) => g(t) * Math.cos(n * t)) ** 2 + 2 * moy((t) => g(t) * Math.sin(n * t)) ** 2;
    return frac(d, 2, 1e-7);
  },
  'L3-FOU | Choisir entre Dirichlet, Parseval et les autres outils': (q) => {
    const s = q.statement;
    if (/On veut calculer/.test(s)) {
      // on compare le terme demandé u(n) aux carrés des coefficients, puis aux coefficients (au signe près)
      const u = formule(grab(s, /On veut calculer \$\\displaystyle\\sum_\{[np] \\ge \d\} ([^$]*)\$/)[1]), impairs = /sum_\{p/.test(s), src = grab(s, /avec \$([ab])_n = ([^$]*)\$/)[2], c = formule(src);
      const n = [3, 5, 9], U = n.map((k) => u(impairs ? { p: (k - 1) / 2 } : { n: k })), C1 = n.map((k) => c({ n: k }));
      const prop = (g) => { const r = U.map((x, i) => Math.abs(x / g(C1[i]))); return proche(r[0], r[1]) && proche(r[1], r[2]); };
      const carre = prop((x) => x * x) && U.every((x) => x > 0), simple = prop((x) => x);
      if (carre === simple) throw new Error('outil ambigu');
      return option(q, carre ? /Parseval/ : /Dirichlet/);
    }
    return option(q, /\\to 0/.test(s) ? /Riemann-Lebesgue/ : selon(s, [[/a_3 = 2/, /injectivité/], [/pi\$-périodique\.\n/, /injectivité/]]));
  },
  'L3-FOU | Régularité et décroissance des coefficients': (q) => {
    const f = formule(grab(q.statement, /g\(t\) = ([^$]*)\$/)[1]), g = (t) => f({ t });
    const A = (n) => Math.max(...[n, n + 1].map((k) => Math.hypot(fourier(g, Math.cos, k), fourier(g, Math.sin, k))));
    return Math.round(Math.log(A(11) / A(33)) / Math.log(33.5 / 11.5));
  },
  'L3-FOU | Fourier et modes de convergence : juger des affirmations': (q) => multi(q, [
    [/converge normalement vers/, true], [/sans autre hypothèse/, true], [/Parseval/, true], [/n\^2c_n\(f\)/, true], [/alors \$f\$ est nulle/, true], [/en un seul point/, true],
    [/vers \$f\(t\)\$ en tout point/, false], [/uniformément/, false], [/\\sqrt\{n\}/, false], [/^Si \$f\$ est continue, sa série/, false], [/c_n\(f'\) = n/, false], [/\\sum \\big\(a_n\^2/, false]
  ]),
  'L3-FOU | Ordonner une preuve : inégalité de Bessel': (q) => ordre(q, [/^Les \$e_n\$/, /^Par différence/, /^Ainsi/, /^Cette orthogonalité/, /^Les sommes partielles/]),
  'L3-FOU | Ordonner une preuve : lemme de Riemann-Lebesgue': (q) => ordre(q, [/^Soit/, /^Pour cette fonction/, /^Chacun de ces termes/, /^Pour de tels/, /^Chacun de ces deux/]),
  'L3-FOU | Ordonner une preuve : convergence normale de la série de Fourier': (q) => ordre(q, [/^Comme \$f\$/, /^On isole/, /^On majore/, /^Les deux termes/, /^Comme \$\|c_n/, /^Cette fonction/]),
  'L3-FOU | Solution périodique d\'une équation différentielle': (q) => {
    const s = q.statement, m = grab(s, /y'' ([+-]) (\d+)y = f/), k = (m[1] === '-' ? -1 : 1) * +m[2], n = +grab(s, /\\beta_\{(\d)\}/)[1], cr = /impaire égale à/.test(s);
    const a = cr ? +grab(s, /égale à \$(\d)\$/)[1] : +(grab(s, /f\(t\) = (\d*)t\$/)[1] || 1), f = (t) => (cr ? Math.sign(t) * a : a * t);
    return frac(fourier(f, Math.sin, n) * (cr ? Math.PI : 1) / (k - n * n), 400, 1e-7);
  },
  'L3-FOU | Égalité de Parseval pour une impulsion': (q) => {
    const m = grab(q.statement, /\|t\| \\le \\frac\{(\d*)\\pi\}\{(\d+)\}/), a = +(m[1] || 1) / +m[2]; if (!new RegExp(`sin\\^2\\\\left\\(\\\\frac\\{${m[1]}n\\\\pi\\}\\{${m[2]}\\}`).test(q.statement)) throw new Error('somme');
    // série à termes sin² périodiques : somme directe, reste estimé par la moyenne 1/2 des sin²
    let s = 0; const N = 24 * +m[2] * 500; for (let n = N; n >= 1; n--) s += Math.sin(n * a * Math.PI) ** 2 / n / n;
    return frac((s + 0.5 / (N + 0.5)) / Math.PI ** 2, 2 * m[2] ** 2, 1e-8);
  },
  'L3-FOU | Minimiser une moyenne quadratique': (q) => {
    const m = grab(q.statement, /\\left\((\d*)t - (.*?)\\right\)\^2 dt/), a = +(m[1] || 1), N = m[2].split('\\sin').length - 1, P = Math.PI;
    // équations normales résolues numériquement
    const I = (g) => simpson(g, -P, P, 2000) / 2 / P, f = (t) => a * t, id = Array.from({ length: N }, (_, i) => i + 1);
    const x = resoudre(id.map((i) => id.map((j) => I((t) => Math.sin(i * t) * Math.sin(j * t)))), id.map((i) => I((t) => f(t) * Math.sin(i * t))));
    const M = I((t) => (f(t) - id.reduce((s, i) => s + x[i - 1] * Math.sin(i * t), 0)) ** 2), u = a * a / 3; // le terme en π² vient de la moyenne de (at)²
    return tuple([frac(u, 3), frac(u * P * P - M, 36, 1e-6)]);
  }
};

// ---------------------------------------------------------------- L3-GPR
const triplet = (s) => s.split(':').map((x) => x.trim());
/** Racine d'une fonction affine de m */
const racineAffine = (f) => { const a = f(0), b = f(1); if (Math.abs(b - a) < 1e-12) throw new Error('aucune ou toutes'); return -a / (b - a); };
/** Intersection des droites (A, B) et (C, D) */
const inter = (A, B, C, D) => { const s = resoudre([[B[0] - A[0], C[0] - D[0]], [B[1] - A[1], C[1] - D[1]]], [C[0] - A[0], C[1] - A[1]]); return [A[0] + s[0] * (B[0] - A[0]), A[1] + s[0] * (B[1] - A[1])]; };
const inverse = (M, k) => { const d = M[0] ** 2 + M[1] ** 2; return [k * M[0] / d, k * M[1] / d]; };
const cev = (men) => (q) => {
  const [a, b] = ['PB', 'QC'].map((n) => val(grab(q.statement, new RegExp(`\\\\overrightarrow\\{${n}\\} = (.*?)\\\\,\\\\overrightarrow`))[1]));
  const A = [0.3, 0.1], B = [2.7, 0.4], C = [1.1, 2.2], bar = (X, Y, k) => X.map((x, i) => (x - k * Y[i]) / (1 - k)); // XM... : P = (B - aC)/(1 - a)
  const P = bar(B, C, a), Q = bar(C, A, b);
  let R; if (men) R = inter(A, B, P, Q); else { let G; try { G = inter(A, P, B, Q); } catch (e) { G = [C[0] + P[0] - A[0], C[1] + P[1] - A[1]]; } R = inter(A, B, C, G); } // (AP) et (BQ) parallèles : (CR) aussi
  const g = (A[0] - R[0]) / (B[0] - R[0]); return frac(g, 60, 1e-6);
};
const GPR = {
  'L3-GPR | Point à l\'infini d\'une droite': (q) => {
    const m = grab(q.statement, /A\((-?\d+), (-?\d+)\)\$ et \$B\((-?\d+), (-?\d+)\)/).slice(1).map(Number), t = +grab(q.statement, /\[0 : (\d) : m\]/)[1];
    return frac(racineAffine((x) => det([[1, 1, 0], [m[0], m[2], t], [m[1], m[3], x]])), 6);
  },
  'L3-GPR | Théorème de Ménélaüs : rapport manquant': cev(true),
  'L3-GPR | Théorème de Ceva : rapport manquant': cev(false),
  'L3-GPR | Distance entre deux images par inversion': (q) => {
    const [a, b, c] = grab(q.statement, /OM = (\d+)\$, \$ON = (\d+)\$ et \$MN = (\d+)/).slice(1).map(Number), k = +grab(q.statement, /de puissance \$(\d+)/)[1];
    const x = (a * a + b * b - c * c) / 2 / a, M = inverse([a, 0], k), N = inverse([x, Math.sqrt(b * b - x * x)], k);
    return frac(Math.hypot(M[0] - N[0], M[1] - N[1]), 90, 1e-7);
  },
  'L3-GPR | Nature d\'une conique par ses points à l\'infini': (q) => {
    const f = formule(grab(q.statement, /\$\$(.*?) = 0\.\$\$/)[1].replace(/x_\{?(\d)\}?/g, (m, i) => 'xyz'[i])), g = (t) => f({ x: 0, y: Math.cos(t), z: Math.sin(t) });
    // changements de signe et contact sur un demi-tour
    let ch = 0, mn = Infinity; const N = 20000; for (let i = 0; i < N; i++) { const a = g(0.1234 + Math.PI * i / N), b = g(0.1234 + Math.PI * (i + 1) / N); if (a * b < 0) ch++; mn = Math.min(mn, Math.abs(a)); }
    return option(q, ch === 2 ? /hyperbole/ : ch === 0 && mn < 1e-5 ? /parabole/ : /ellipse/);
  },
  'L3-GPR | Image d\'un cercle passant par le centre d\'inversion': (q) => {
    const c = coords(grab(q.statement, /de centre (\([^)]*\)) qui/)[1])[0], k = +grab(q.statement, /de puissance \$(\d+)/)[1], R = Math.hypot(...c);
    const im = [0.7, 2.1].map((t) => inverse([c[0] + R * Math.cos(t), c[1] + R * Math.sin(t)], k));
    return tuple([inter(...im, [0, 0], [1, 0])[0], inter(...im, [0, 0], [0, 1])[1]].map((x) => frac(x, 6, 1e-6)));
  },
  'L3-GPR | Aligner trois points projectifs': (q) => {
    const P = [...q.statement.matchAll(/[ABC] = \[([^\]]*)\]/g)].map((m) => triplet(m[1])); if (P.length !== 3) throw new Error('points');
    return Math.round(racineAffine((m) => det(P.map((p) => p.map((x) => (x === 'm' ? m : +x))))));
  },
  'L3-GPR | Homographie donnée par trois images': (q) => {
    const h = [...q.statement.matchAll(/h\((-?\d+)\) = (-?\d+|\\infty)/g)].map((m) => [+m[1], m[2] === '\\infty' ? 1e13 : +m[2]]), t = +grab(q.statement, /Calculer \$h\((-?\d+)\)/)[1];
    // même birapport avant et après
    const [a, b, c] = h.map((x) => x[0]), [A, B, C0] = h.map((x) => x[1]), k = ((c - a) * (t - b)) / ((c - b) * (t - a));
    // ((C - A)(y - B)) = k (C - B)(y - A)
    const u = (C0 - A) / 1e13, v = k * (C0 - B) / 1e13; return frac((u * B - v * A) / (u - v), 10, 1e-7);
  },
  'L3-GPR | Paramètre pour obtenir une parabole': (q) => {
    const f = formule(grab(q.statement, /\$\$(.*?) = 0\.\$\$/)[1]), T = 1e6;
    // le minimum de la partie quadratique sur les directions s'annule : on lit la forme sur trois directions
    const quad = (x, y, m) => (f({ x: T * x, y: T * y, m }) + f({ x: -T * x, y: -T * y, m }) - 2 * f({ x: 0, y: 0, m })) / 2 / T / T;
    const A = (m) => { const a = quad(1, 0, m), c = quad(0, 1, m), b = quad(1, 1, m) - a - c; return b * b - 4 * a * c; };
    return frac(racineAffine(A), 24, 1e-6);
  },
  'L3-GPR | Image d\'un cercle qui évite le centre d\'inversion': (q) => {
    const m = grab(q.statement, /Omega\((-?\d+), (-?\d+)\)\$ et de rayon \$(\d)\$/).slice(1).map(Number), k = +grab(q.statement, /de puissance \$(\d+)/)[1];
    const P = [0.4, 2.3, 4.4].map((t) => inverse([m[0] + m[2] * Math.cos(t), m[1] + m[2] * Math.sin(t)], k));
    // centre du cercle passant par trois points images
    const c = resoudre([1, 2].map((i) => [2 * (P[i][0] - P[0][0]), 2 * (P[i][1] - P[0][1])]), [1, 2].map((i) => P[i][0] ** 2 + P[i][1] ** 2 - P[0][0] ** 2 - P[0][1] ** 2));
    return tuple([c[0], c[1], Math.hypot(P[0][0] - c[0], P[0][1] - c[1])].map((x) => frac(x, 24, 1e-6)));
  },
  'L3-GPR | Plan projectif et inversion : juger des affirmations': (q) => multi(q, [
    [/^Deux droites distinctes/, true], [/trois points distincts est l'identité/, true], [/projection centrale/, true], [/même point/, true], [/privé de \$O\$, en une droite/, true], [/tangente à la droite à l'infini/, true],
    [/conserve les milieux/, false], [/0 : 0 : 0/, false], [/toute droite en une droite/, false], [/centre du cercle image/, false], [/^Étant donné quatre/, false], [/deux homothéties/, false]
  ]),
  'L3-GPR | Ordonner une preuve : une homographie conserve le birapport': (q) => ordre(q, [/^Pour deux indices/, /^On remplace/, /^Dans le quotient/, /^Les facteurs/, /^Après ces/]),
  'L3-GPR | Ordonner une preuve : image d\'une droite par une inversion': (q) => ordre(q, [/^Soit \$H\$/, /^Soit \$M\$/, /^Cette égalité/, /^Les angles/, /^Le point \$M'/]),
  'L3-GPR | Ordonner une preuve : trois points fixes imposent l\'identité': (q) => ordre(q, [/^Si \$x\$/, /^Le polynôme/, /^Un tel/, /^On remplace/]),
  'L3-GPR | Ordonner une preuve : point fixe unique d\'une application affine': (q) => ordre(q, [/^On fixe/, /^D'après/, /^L'application/, /^Cette application/, /^Par bijectivité/]),
  'L3-GPR | Projection centrale : points de fuite': (q) => {
    const S = grab(q.statement, /S\((-?\d+), (\d+)\)/).slice(1).map(Number), d = formule(grab(q.statement, /y = ([^$]*)\$ :/)[1]);
    // image de (x, 0) : intersection de (SM) et de D ; 1/abscisse s'annule en u, et abscisse → v à l'infini
    const im = (x) => inter(S, [x, 0], [0, d({ x: 0 })], [1, d({ x: 1 })])[0], v = im(1e9);
    // im est une homographie : im(x) = v + c/(x - u), donc 1/(im - v) est affine
    const g = (x) => 1 / (im(x) - v), x0 = 0.3141, x1 = 5.777, u = x0 - g(x0) * (x1 - x0) / (g(x1) - g(x0));
    return tuple([frac(u, 4, 1e-5), frac(v, 4, 1e-5)]);
  },
  'L3-GPR | Suite homographique : limite et vitesse': (q) => {
    const h = formule(grab(q.statement, /h\(x\) = ([^$]*)\$/)[1]), u0 = +grab(q.statement, /u_0 = (-?\d+)/)[1];
    let u = u0; for (let i = 0; i < 400; i++) u = h({ x: u }); const l = Math.round(u);
    if (Math.abs(l - u) > 1e-9) throw new Error('limite');
    return tuple([l, frac((h({ x: l + 1e-5 }) - h({ x: l - 1e-5 })) / 2e-5, 5, 1e-6)]); // k = h'(α)
  },
  'L3-GPR | Point de concours et poids': (q) => {
    const [p, s] = ['BP', 'CQ'].map((n) => val(grab(q.statement, new RegExp(`\\\\overrightarrow\\{${n}\\} = (.*?)\\\\,`))[1])), A = [0, 0], B = [1, 0.2], C = [0.3, 1], at = (X, Y, k) => X.map((x, i) => x + k * (Y[i] - x));
    const G = inter(A, at(B, C, p), B, at(C, A, s)); return frac(inter(C, G, A, B)[0], 60, 1e-7);
  }
};

// ---------------------------------------------------------------- L3-NUM
/** Interprète des petits programmes Python affichés : traduction ligne à ligne en JavaScript, renvoie ce qui est affiché ou la fonction définie */
const python = (src) => {
  const L = src.replace(/#.*$/gm, '').split('\n').filter((l) => l.trim()), pile = [0]; let js = '';
  const expr = (e) => e.replace(/\blen\((\w+)\)/g, '$1.length').replace(/\[0\] \* (\w+)/g, 'Array($1).fill(0)');
  let nom = null; const vars = new Set();
  L.forEach((l) => {
    const ind = l.match(/^ */)[0].length, t = l.trim(); let m;
    while (ind < pile[pile.length - 1]) { js += '}'; pile.pop(); }
    if (/:$/.test(t)) pile.push(ind + 4);
    if ((m = t.match(/^def (\w+)\((.*)\):$/))) { nom = m[1]; js += `function ${m[1]}(${m[2]}){`; } else if ((m = t.match(/^for (\w+) in range\((?:([^,]*), )?(.*)\):$/))) js += `for(let ${m[1]}=${expr(m[2] || '0')};${m[1]}<${expr(m[3])};${m[1]}++){`;
    else if ((m = t.match(/^for (\w+) in (\w+):$/))) js += `for(const ${m[1]} of ${m[2]}){`; else if ((m = t.match(/^(while|if) (.*):$/))) js += `${m[1]}(${expr(m[2])}){`; else if (t === 'else:') js += 'else{';
    else if ((m = t.match(/^return (.*)$/))) js += `return ${expr(m[1])};`; else if ((m = t.match(/^print\((.*)\)$/))) js += `out.push(${expr(m[1])});`;
    else if ((m = t.match(/^(\w+(?:, \w+)+) = (.*)$/))) { m[1].split(', ').forEach((v) => vars.add(v)); js += `[${m[1]}]=[${expr(m[2])}];`; } else if ((m = t.match(/^(\w+)(\[.*?\])* = (.*)$/))) { if (!nom && !m[2]) vars.add(m[1]); js += (nom && !m[2] && !new RegExp(`function \\w+\\([^)]*\\b${m[1]}\\b`).test(js) ? 'var ' : '') + expr(t) + ';'; } else throw new Error('ligne Python non lue : ' + t);
  });
  while (pile.length > 1) { js += '}'; pile.pop(); }
  return new Function(`const out=[];let ${['_', ...vars].join(',')};${js}${nom ? `return ${nom};` : 'return out;'}`)();
};
const programme = (s) => grab(s, /```python\n([\s\S]*?)\n```/)[1];
/** Programmes justes, ligne à ligne, et essai qui distingue un programme faux */
const JUSTES = {
  trapezes: ['def trapezes(f, a, b, n):|    h = (b - a) / n|    s = (f(a) + f(b)) / 2|    for k in range(1, n):|        s = s + f(a + k * h)|    return h * s', (f) => f((x) => 3 * x + 1, 1, 4, 5), 25.5],
  jacobi: ['def jacobi(A, b, x):|    n = len(b)|    y = [0] * n|    for i in range(n):|        s = 0|        for j in range(n):|            if j != i:|                s = s + A[i][j] * x[j]|        y[i] = (b[i] - s) / A[i][i]|    return y', (f) => { const y = f([[4, 1, 2], [3, 8, 1], [-1, 2, 5]], [12, 21, 7], [1, 2, 3]); return y[0] + 10 * y[1] + 100 * y[2]; }, 1 + 10 * 15 / 8 + 100 * 4 / 5],
  dichotomie: ['def dichotomie(f, a, b, eps):|    while b - a > eps:|        c = (a + b) / 2|        if f(a) * f(c) <= 0:|            b = c|        else:|            a = c|    return (a + b) / 2', (f) => { let n = 0; const y = f((x) => { if (++n > 5000) throw new Error('boucle'); return x * x - 2; }, 0.5, 3, 1e-9); return y; }, Math.SQRT2],
  euler: ['def euler(F, t, y, h, n):|    for k in range(n):|        y = y + h * F(t, y)|        t = t + h|    return y', (f) => f((t, y) => t + y, 1, 2, 0.5, 2), 2 + 1.5 + 0.5 * (1.5 + 3.5)],
  horner: ['def horner(p, x):|    s = p[0]|    for k in range(1, len(p)):|        s = s * x + p[k]|    return s', (f) => f([2, -3, 4, 5], 3), 54 - 27 + 12 + 5]
};
const matriceDe = (s) => { const M = matrices(s)[0]; return M; };
const NUM = {
  'L3-NUM | Conditionnement et erreur sur la solution': (q) => {
    const vp = grab(q.statement, /valeurs propres (.*?)\. Le second/)[1].match(/-?\d+(?:\{,\}\d+)?/g).map((x) => Math.abs(num(x))), e = num(grab(q.statement, /au plus \$([\d{},]+)\\/)[1]);
    // pire cas : b porté par la plus grande valeur propre, δb par la plus petite
    let pire = 0; vp.forEach((a) => vp.forEach((b) => { pire = Math.max(pire, (e / b) / (1 / a)); })); return Math.round(pire * 1e6) / 1e6;
  },
  'L3-NUM | Rendre une matrice à diagonale strictement dominante': (q) => {
    const M = grab(q.statement, /begin\{pmatrix\}(.*?)\\end/)[1].split('\\\\').map((l) => l.split('&').map((x) => formule(x.trim())));
    return premier((m) => M.every((l, i) => 2 * Math.abs(l[i]({ m })) > l.reduce((s, f) => s + Math.abs(f({ m })), 0)), 0, 100);
  },
  'L3-NUM | Quotient de Rayleigh': (q) => { const [A, x] = matrices(q.statement); let n = 0, d = 0; A.forEach((l, i) => l.forEach((a, j) => { n += a * x[i][0] * x[j][0]; })); x.forEach(([a]) => { d += a * a; }); return frac(n / d, 40); },
  'L3-NUM | Deux étapes de la puissance itérée': (q) => { const [A, x] = matrices(q.statement), A2 = A.map((l) => [0, 1].map((j) => l[0] * A[0][j] + l[1] * A[1][j])); return frac((A2[0][0] * x[0][0] + A2[0][1] * x[1][0]) / (A[0][0] * x[0][0] + A[0][1] * x[1][0]), 40); },
  'L3-NUM | Une étape de relaxation': (q) => {
    const s = q.statement, m = grab(s, /begin\{cases\} (.*?) = (-?\d+) \\\\ (.*?) = (-?\d+) \\end/), f = formule(m[1]), g = formule(m[3]), w = num(grab(s, /omega = ([\d{},]+)/)[1]), x0 = grab(s, /\(x_0, y_0\) = \((-?\d+), (-?\d+)\)/).slice(1).map(Number);
    const c = (h, v) => h({ x: 0, y: 0, ...v }), A = [[c(f, { x: 1 }), c(f, { y: 1 })], [c(g, { x: 1 }), c(g, { y: 1 })]], b = [+m[2], +m[4]];
    // forme matricielle : (D/ω - E) x₁ = ((1/ω - 1) D + F) x₀ + b
    const r = resoudre([[A[0][0] / w, 0], [A[1][0], A[1][1] / w]], [(1 / w - 1) * A[0][0] * x0[0] - A[0][1] * x0[1] + b[0], (1 / w - 1) * A[1][1] * x0[1] + b[1]]);
    return tuple(r.map((x) => Math.round(x * 1e6) / 1e6 + 0));
  },
  'L3-NUM | Prévoir l\'affichage d\'un programme': (q) => python(programme(q.statement))[0],
  'L3-NUM | Une étape de Newton lue sur une figure': (q) => { const P = coords(grab(q.statement, /passe par le point (.*?)\. Droite/)[1])[0], Q = coords(grab(q.statement, /passe aussi par le point (.*?)\."/)[1])[0]; return frac(inter(P, Q, [0, 0], [1, 0])[0], 6, 1e-8); },
  'L3-NUM | Trouver la ligne à corriger dans un programme': (q) => {
    const l = programme(q.statement).split('\n'), nom = grab(l[0], /def (\w+)/)[1], [juste, essai, attendu] = JUSTES[nom], J = juste.split('|');
    const bon = (x) => { try { return proche(essai(python(x.join('\n'))), attendu, 1e-6); } catch (e) { return false; } };
    if (!bon(J) || bon(l)) throw new Error('essai non concluant : ' + nom);
    return seul(l.map((_, i) => i).filter((i) => bon(l.map((x, k) => (k === i ? J[k] : x))))) + 1;
  },
  'L3-NUM | Ordre d\'une méthode lu sur ses erreurs': (q) => {
    const l = q.statement.split('\n').filter((x) => x.startsWith('|')), v = (x) => [...x.matchAll(/\$([^$]*)\$/g)].map((m) => val(m[1])), N = v(l[0].replace('$N$', '')), e = v(l[2]);
    const p = Math.log(e[0] / e[2]) / Math.log(N[2] / N[0]); if (Math.abs(p - Math.round(p)) > 0.12) throw new Error('ordre ambigu : ' + p); return Math.round(p);
  },
  'L3-NUM | Convergence de Jacobi selon un paramètre': (q) => {
    const M = grab(q.statement, /begin\{pmatrix\}(.*?)\\end/)[1].split('\\\\').map((l) => l.split('&').map((x) => formule(x.trim())));
    // itération de Jacobi sur l'erreur : elle décroît ou non
    const conv = (t) => { const [a, b, c, d] = [M[0][0], M[0][1], M[1][0], M[1][1]].map((f) => f({ t })); let x = [1, 1]; for (let i = 0; i < 2; i++) x = [-b * x[1] / a, -c * x[0] / d]; return Math.abs(x[0]) < 1 && Math.abs(x[1]) < 1; };
    let lo = 0, hi = 1000; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (conv(m) && conv(-m)) lo = m; else hi = m; }
    return `]-${frac(lo, 8, 1e-8)};${frac(lo, 8, 1e-8)}[`;
  },
  'L3-NUM | Meilleur pas pour le gradient à pas fixe': (q) => {
    const A = matriceDe(q.statement), rho = (a) => { const M = [[1 - a * A[0][0], -a * A[0][1]], [-a * A[1][0], 1 - a * A[1][1]]], t = M[0][0] + M[1][1], D = det(M), d = Math.sqrt(Math.max(0, t * t - 4 * D)); return Math.max(Math.abs(t + d), Math.abs(t - d)) / 2; };
    let lo = 0, hi = 3; for (let i = 0; i < 200; i++) { const a = lo + (hi - lo) / 3, b = hi - (hi - lo) / 3; if (rho(a) < rho(b)) hi = b; else lo = a; } // recherche ternaire
    return tuple([frac(lo, 20, 1e-8), frac(rho(lo), 20, 1e-8)]);
  },
  'L3-NUM | Méthodes numériques : juger des affirmations': (q) => multi(q, [
    [/diagonale strictement dominante/, true], [/Multiplier/, true], [/orthogonale/, true], [/Simpson/, true], [/même si \$\\\|B/, true], [/élevée au carré/, true],
    [/déterminant très petit/, false], [/quel que soit le point de départ/, false], [/équidistants/, false], [/résidu/, false], [/Gauss-Seidel converge aussi/, false], [/Diviser le pas/, false]
  ]),
  'L3-NUM | Ordonner une preuve : rôle du conditionnement': (q) => ordre(q, [/^On soustrait/, /^On inverse/, /^Il reste/, /^Cette minoration/, /^On multiplie/]),
  'L3-NUM | Ordonner une preuve : Jacobi et diagonale dominante': (q) => ordre(q, [/^Les \$a_/, /^Pour la ligne/, /^On prend/, /^Le rayon/, /^Un rayon/]),
  'L3-NUM | Ordonner une preuve : erreur d\'interpolation': (q) => ordre(q, [/^On pose/, /^Ainsi/, /^On applique/, /^Or/, /^On reporte/]),
  'L3-NUM | Trouver les poids d\'une formule de quadrature': (q) => {
    const s = q.statement, h = +grab(s, /\\int_0\^\{\\,(\d)\}/)[1], x = [...s.matchAll(/f\\left\((.*?)\\right\)/g)].map((m) => val(m[1]));
    // intégrale des polynômes de Lagrange par Simpson (exact au degré 2)
    return fracs(x.map((xi, i) => simpson((t) => x.reduce((p, xj, j) => (j === i ? p : p * (t - xj) / (xi - xj)), 1), 0, h, 2)), 30, 1e-9);
  },
  'L3-NUM | Stabilité de la méthode d\'Euler explicite': (q) => {
    const A = matriceDe(q.statement), T = +grab(q.statement, /\[0 ; (\d+)\]/)[1];
    const rho = (N) => { const h = T / N, M = A.map((l, i) => l.map((a, j) => (i === j ? 1 : 0) + h * a)), t = M[0][0] + M[1][1], D = det(M), d = t * t - 4 * D; return d < 0 ? Math.sqrt(D) : Math.max(Math.abs(t + Math.sqrt(d)), Math.abs(t - Math.sqrt(d))) / 2; };
    return premier((N) => rho(N) < 1 - 1e-9, 1, 2000);
  },
  'L3-NUM | Nombre de tours d\'une boucle while': (q) => python(programme(q.statement))[0]
};

// ---------------------------------------------------------------- L3-PROG
/** Programme linéaire affiché : { z(x, y, m), cs: [[a, b, d]] } avec toutes les contraintes écrites a x + b y ≤ d */
const plLu = (s, par = {}) => {
  const m = grab(s, /\\max\\ Z = (.*?) \\quad \\text\{sous\} \\quad \\begin\{cases\} (.*?) \\\\ x \\ge 0/), z = formule(m[1]);
  const cs = m[2].split(' \\\\ ').map((l) => { const [, g, op, d] = grab(l, /^(.*?) \\(le|ge) (.*)$/), f = formule(g), k = op === 'le' ? 1 : -1; return [k * f({ x: 1, y: 0 }), k * f({ x: 0, y: 1 }), k * val(d, par)]; });
  return { z, cs: cs.concat([[-1, 0, 0], [0, -1, 0]]) };
};
/** Sommets admissibles d'un domaine plan, par intersection des droites deux à deux */
const sommetsDe = (cs) => {
  const V = [];
  cs.forEach((p, i) => cs.slice(i + 1).forEach((q) => { const s = resoudre([[p[0], p[1]], [q[0], q[1]]], [p[2], q[2]]); if (s && cs.every((c) => c[0] * s[0] + c[1] * s[1] <= c[2] + 1e-9 * Math.max(1, Math.abs(c[2]))) && !V.some((v) => Math.hypot(v[0] - s[0], v[1] - s[1]) < 1e-9)) V.push(s); }));
  return V;
};
const optimum = (cs, z) => { const V = sommetsDe(cs); if (!V.length) return null; const Z = V.map(z), M = Math.max(...Z); return { M, V: V.filter((_, i) => proche(Z[i], M, 1e-9)) }; };
const PROG = {
  'L3-PROG | Majorer le nombre de sommets': (q) => {
    const [n, m] = grab(q.statement, /a \$(\d)\$ variables positives et \$(\d)\$ contraintes/).slice(1).map(Number);
    let c = 0; for (let s = 0; s < 1 << (n + m); s++) { let k = 0; for (let t = s; t; t &= t - 1) k++; if (k === m) c++; } return c;
  },
  'L3-PROG | Test des rapports': (q) => {
    const l = grab(q.statement, /begin\{cases\} (.*?) \\end/)[1].split(' \\\\ ').map((t) => formule(t.split(' = ')[1].replace('x_{1}', 'x')));
    let x = 0; const pas = 1 / 60; while (x < 100 && l.every((f) => f({ x: x + pas }) >= -1e-9)) x += pas; return frac(x, 6, 1e-6); // les coefficients divisent 60
  },
  'L3-PROG | Lire la solution duale à la fin du simplexe': (q) => { const f = formule(grab(q.statement, /\$\$Z = (.*?)\.\$\$/)[1].replace(/s_(\d)/g, (m, i) => 'xyz'[i - 1])), o = { x: 0, y: 0, z: 0 }; return fracs(['x', 'y', 'z'].map((v) => f(o) - f({ ...o, [v]: 1 })), 5); },
  'L3-PROG | Optimum lu sur le polygone des contraintes': (q) => {
    const V = coords(grab(q.statement, /de sommets (.*?)\."/)[1]), z = formule(grab(q.statement, /fonction \$Z = ([^$]*)\$/)[1]);
    // balayage de tous les points entiers du polygone
    const dans = (x, y) => V.every((p, i) => { const s = V[(i + 1) % V.length]; return (s[0] - p[0]) * (y - p[1]) - (s[1] - p[1]) * (x - p[0]) >= 0; });
    let l = []; for (let x = 0; x <= 8; x++) for (let y = 0; y <= 8; y++) if (dans(x, y)) l.push([x, y]); const M = Math.max(...l.map(([x, y]) => z({ x, y })));
    return tuple(seul(l.filter(([x, y]) => z({ x, y }) === M).map(tuple)).slice(1, -1).split(';'));
  },
  'L3-PROG | Effectuer un pivot complet': (q) => {
    const s = q.statement, z = formule(grab(s, /maximise \$Z = ([^$]*)\$/)[1].replace('x_{1}', 'x').replace('x_2', 'y')), [f, g] = grab(s, /begin\{cases\} s_1 = (.*?) \\\\ s_2 = (.*?) \\end/).slice(1).map((t) => formule(t.replace('x_{1}', 'x').replace('x_2', 'y')));
    const zero = (h, y, v) => { const a = h({ x: 0, y }) - v, b = h({ x: 1, y }) - v; return a / (a - b); }; // x tel que h(x, y) = v
    const h = zero(f, 0, 0) < zero(g, 0, 0) ? f : g, Z = (y, v) => z({ x: zero(h, y, v), y });
    return fracs([Z(0, 0), Z(1, 0) - Z(0, 0), Z(0, 1) - Z(0, 0)], 6);
  },
  'L3-PROG | Points admissibles du dual': (q) => {
    const { z, cs } = plLu(q.statement), [p, r] = cs;
    // y est admissible si y₁(ligne 1) + y₂(ligne 2) majore Z en tout point du quart de plan, avec y ≥ 0
    return multi(q, (t) => { const y = grab(t, /= \((-?\d+), (-?\d+)\)/).slice(1).map(Number); return y.every((u) => u >= 0) && [[1, 0], [0, 1], [3, 5]].every(([a, b]) => y[0] * (p[0] * a + p[1] * b) + y[1] * (r[0] * a + r[1] * b) >= z({ x: a, y: b })); });
  },
  'L3-PROG | Paramètre donnant une infinité d\'optimums': (q) => {
    const { z, cs } = plLu(q.statement), i = /porté par la seconde/.test(q.statement) ? 1 : 0, V = sommetsDe(cs).filter((v) => proche(cs[i][0] * v[0] + cs[i][1] * v[1], cs[i][2])); if (V.length !== 2) throw new Error('côté');
    const m = racineAffine((m) => z({ x: V[0][0], y: V[0][1], m }) - z({ x: V[1][0], y: V[1][1], m }));
    if (optimum(cs, ([x, y]) => z({ x, y, m })).V.length !== 2) throw new Error('le côté n\'est pas optimal'); return frac(m, 6, 1e-8);
  },
  'L3-PROG | Diagnostiquer un programme linéaire': (q) => {
    const { z, cs } = plLu(q.statement), f = ([x, y]) => z({ x, y }), [A, B] = [1000, 2000].map((M) => optimum(cs.concat([[1, 0, M], [0, 1, M]]), f));
    return option(q, !A ? /Aucun point/ : !proche(A.M, B.M) ? /pas majorée/ : A.V.length > 1 ? /infinité/ : /une seule/);
  },
  'L3-PROG | Prix marginaux de deux ressources': (q) => {
    const { z, cs } = plLu(q.statement), f = ([x, y]) => z({ x, y }), o = optimum(cs, f), S = grab(q.statement, /\(x, y\) = \((\d+), (\d+)\)/).slice(1).map(Number); if (!proche(f(S), o.M) || o.V.length > 1) throw new Error('optimum annoncé faux');
    return fracs([0, 1].map((i) => (optimum(cs.map((c, k) => (k === i ? [c[0], c[1], c[2] + 1e-4] : c)), f).M - o.M) / 1e-4), 24, 1e-5);
  },
  'L3-PROG | Simplexe et dualité : juger des affirmations': (q) => multi(q, [
    [/alors un sommet est optimal/, true], [/même valeur/, true], [/n'est pas majoré, alors/, true], [/est convexe/, true], [/variable duale est nulle/, true], [/Bland/, true],
    [/domaine de \$\(P\)\$ n'est pas borné/, false], [/toujours unique/, false], [/n'est pas minoré/, false], [/est un sommet du domaine/, false], [/Augmenter le second membre/, false], [/À chaque pivot/, false]
  ]),
  'L3-PROG | Ordonner une preuve : dualité faible': (q) => ordre(q, [/^Comme \$y\$/, /^On transpose/, /^On utilise/, /^On enchaîne/]),
  'L3-PROG | Ordonner une preuve : critère d\'arrêt du simplexe': (q) => ordre(q, [/^Soit \$x\$/, /^Pour ce point/, /^En remplaçant/, /^Ce majorant/, /^Aucun point/]),
  'L3-PROG | Ordonner une preuve : KKT suffit dans le cas convexe': (q) => ordre(q, [/^On pose/, /^Le gradient/, /^Pour tout \$x\$/, /^Dans cette/, /^Il reste/]),
  'L3-PROG | Analyse de sensibilité sur l\'objectif': (q) => {
    const { z, cs } = plLu(q.statement), S = grab(q.statement, /S\((\d+), (\d+)\)/).slice(1).map(Number), ok = (m) => proche(z({ x: S[0], y: S[1], m }), optimum(cs, ([x, y]) => z({ x, y, m })).M, 1e-12);
    let g = null; for (let m = 0.01; m < 60; m *= 1.03) if (ok(m)) { g = m; break; } if (g === null) throw new Error('jamais optimal');
    const bord = (a, b) => { for (let i = 0; i < 70; i++) { const m = (a + b) / 2; if (ok(m)) a = m; else b = m; } return frac(a, 6, 1e-7); };
    return `[${bord(g, 0)};${bord(g, 100)}]`;
  },
  'L3-PROG | Minimiser une distance avec les conditions KKT': (q) => {
    const s = q.statement, f = formule(grab(s, /f\(x, y\) = ([^$]*)\$/)[1]), g = formule(grab(s, /où \} g\(x, y\) = (.*?)\.\$\$/)[1]);
    // on paramètre la droite g = 0 et on minimise f (polynôme du second degré en t)
    const g0 = g({ x: 0, y: 0 }), a = g({ x: 1, y: 0 }) - g0, b = g({ x: 0, y: 1 }) - g0, O = [0, -g0 / b], at = (t) => [O[0] + t, O[1] - a / b * t], F = (t) => f({ x: at(t)[0], y: at(t)[1] });
    const A = (F(1) + F(-1) - 2 * F(0)) / 2, B = (F(1) - F(-1)) / 2, [x, y] = at(-B / 2 / A), h = 1e-4;
    const mu = -(f({ x: x + h, y }) - f({ x: x - h, y })) / 2 / h / a; if (mu <= 0) throw new Error('contrainte inactive');
    return fracs([x, y, mu], 40, 1e-6);
  },
  'L3-PROG | Jusqu\'où augmenter une ressource': (q) => {
    const Z = (b) => { const { z, cs } = plLu(q.statement.replace(/b_1/g, 'b'), { b }); const o = optimum(cs, ([x, y]) => z({ x, y })); return { M: o.M, sat: o.V.length === 1 && [0, 1].every((i) => proche(cs[i][0] * o.V[0][0] + cs[i][1] * o.V[0][1], cs[i][2], 1e-9)) }; };
    const b0 = +grab(q.statement, /Pour \$b_1 = (\d+)\$/)[1]; let a = b0, b = 1000; if (!Z(a).sat || Z(b).sat) throw new Error('départ');
    for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (Z(m).sat) a = m; else b = m; }
    return tuple([Math.round(a), Math.round(Z(Math.round(a)).M)]);
  }
};

// ---------------------------------------------------------------- L3-MES
/** Intégrale sur ]0 ; +∞[ en échelle logarithmique */
const integ0inf = (f, a = -30, b = 14, N = 40000) => simpson((t) => { const x = Math.exp(t); return f(x) * x; }, a, b, N);
const ensembles = (s) => [...s.matchAll(/([ABC]) = \\\{([\d ,]*)\\\}/g)].map((m) => m[2].split(',').map((x) => +x));
const MES = {
  'L3-MES | Mesure d\'une réunion dénombrable d\'intervalles': (q) => {
    const m = grab(q.statement, /n \\ge (\d)\$, on pose \$I_n = \\left\[n\\, ;\\, n \+ (.*?)\\right\[\$/), l = formule(m[2]), pts = []; let s = 0;
    for (let n = +m[1]; n < 700; n++) { const L = l({ n }); if (L > 1 + 1e-12) throw new Error('intervalles non disjoints'); s += L; } return frac(s, 200, 1e-9);
  },
  'L3-MES | Mesure d\'une limite monotone d\'ensembles': (q) => {
    const m = [...grab(q.statement, /A_n = (.*?)\.\$\$/)[1].matchAll(/\\left[\]\[](.*?)\\, ;\\, (.*?)\\right[\]\[]/g)].map((x) => [formule(x[1]), formule(x[2])]), cup = /big(cup|cap)_\{/.exec(q.statement)[1] === 'cup';
    // on compte les points d'une grille fine qui sont dans tous les A_n (ou dans l'un d'eux)
    const N = [3, 4, 5, 10, 100, 1e4, 1e6], B = N.map((n) => m.map(([a, b]) => [a({ n }), b({ n })])); let c = 0; const pas = 0.01;
    for (let x = -10.005; x < 30; x += pas) { const d = B.map((I) => I.some(([a, b]) => a <= x && x <= b)); if (cup ? d.some(Boolean) : d.every(Boolean)) c++; } return Math.round(c * pas);
  },
  'L3-MES | Compter les éléments d\'une tribu engendrée': (q) => {
    const n = +grab(q.statement, /\\dots , (\d)\\\}/)[1], plein = (1 << n) - 1, T = new Set([0, ...ensembles(q.statement).map((A) => A.reduce((s, x) => s | 1 << (x - 1), 0))]);
    // fermeture par complémentaire et réunion
    for (let t = -1; t !== T.size;) { t = T.size; const l = [...T]; l.forEach((a) => { T.add(plein & ~a); l.forEach((b) => T.add(a | b)); }); } return T.size;
  },
  'L3-MES | Intégrer une fonction modifiée sur un ensemble négligeable': (q) => { const f = formule(grab(q.statement, /\\\\ (.*?) & \\text\{sinon\}/)[1]), a = +grab(q.statement, /Sur \$\[0 ; (\d)\]/)[1]; return frac(simpson((x) => f({ x }), 0, a, 400), 12, 1e-8); },
  'L3-MES | Exposants d\'intégrabilité': (q) => {
    const s = q.statement, f = formule(grab(s, /f\(x\) = ([^$]*)\$ sur/)[1]), D = grab(s, /sur \$([^$]*)\$\./)[1], z = /\]0/.test(D), inf = /infty/.test(D);
    // pente logarithmique de f aux deux bouts
    const pente = (x, y) => -Math.log(f({ x: y }) / f({ x })) / Math.log(y / x), hi = z ? frac(1 / pente(1e-75, 1e-76), 7, 3e-3) : '+∞', lo = inf ? frac(1 / pente(1e75, 1e76), 7, 3e-3) : '0'; return `]${lo};${hi}[`;
  },
  'L3-MES | Trouver une fonction dominante': (q) => {
    const m = grab(q.statement, /f_n\(x\) = ([^$]*)\$ sur \$([^$]*)\$/), f = formule(m[1]), inf = /infty/.test(m[2]), N = [1, 2, 3, 5, 10, 50, 1000, 100000], X = []; for (let t = -12; t <= (inf ? 5 : 0); t += 0.01) X.push(Math.exp(t)); if (!inf) X.push(1);
    const ok = q.options.map((o) => {
      const src = grab(o, /g\(x\) = ([^$]*)\$/)[1], g = formule(src), dep = /n/.test(src.replace(/\\[a-z]+/g, '')); if (dep) return false;
      const reste = integ0inf((x) => g({ x }), -60, -30, 600) + (inf ? integ0inf((x) => g({ x }), 10, 20, 2000) : 0); if (reste > 1e-3 || Number.isNaN(reste)) return false;
      return N.every((n) => X.every((x) => Math.abs(f({ x, n })) <= g({ x }) + 1e-9)); });
    return seul(ok.map((v, i) => (v ? i : -1)).filter((i) => i >= 0));
  },
  'L3-MES | Échanger une série et une intégrale': (q) => {
    const f = formule(grab(q.statement, /\\int_0\^\{\\,1\} (.*?)\\,dx/)[1]), I = (n) => simpson((s) => f({ x: 1 - s ** 3, n }) * 3 * s * s, 0, 1, 600), S = {}; // x = 1 - s³ resserre les points près de 1
    // I(n) est une fraction rationnelle en n : somme de Richardson
    let s = 0; for (let n = 0; n < 256; n++) { s += I(n); S[n + 1] = s; }
    let r = [8, 16, 32, 64, 128, 256].map((N) => S[N]), k = 1; while (r.length > 1) { r = r.slice(1).map((x, i) => (2 ** k * x - r[i]) / (2 ** k - 1)); k++; }
    return frac(r[0], 225, 1e-6);
  },
  'L3-MES | Mesure d\'un ensemble de niveau': (q) => {
    const P = coords(grab(q.statement, /joint les points (.*?)\. Droite/)[1]), c = +grab(q.statement, /y = (\d)\./)[1], f = (x) => { const i = Math.min(5, Math.floor(x)); return P[i][1] + (x - i) * (P[i + 1][1] - P[i][1]); };
    if (+grab(q.statement, /f > (\d)/)[1] !== c) throw new Error('niveau'); let n = 0; const N = 360 * 6; for (let i = 0; i < N; i++) if (f((i + 0.5) * 6 / N) > c) n++; return frac(n * 6 / N, 60, 1e-9);
  },
  'L3-MES | Choisir le théorème qui s\'applique': (q) => option(q, selon(q.statement, [
    [/\\min\\left/, /monotone/], [/n\\sin\(x\/n\)/, /dominée/], [/\*\*positive\*\* sur \$\\mathbb\{R\}\^2/, /Tonelli/], [/iint \|f\|/, /Fubini/], [/On veut montrer que \$\\displaystyle\\int f \\le/, /Fatou/], [/On veut montrer que \$f = 0\$/, /Fatou/],
    [/int_\{-n\}\^n f/, /monotone/], [/\*\*intégrable\*\*/, /dominée/], [/F\$ est continue/, /dominée/], [/lambda\(\\\{f > t/, /Tonelli/]])),
  'L3-MES | Changer l\'ordre d\'intégration': (q) => {
    const m = grab(q.statement, /\\int_0\^\{\\,(\d+)\} \\left\(\\int_\{x(?:\/(\d))?\}\^\{\\,(\d)\} (.*?)\\,dy\\right\)/), g = formule(m[4]), k = +(m[2] || 1), b = +m[3];
    return frac(simpson((x) => simpson((y) => g({ y }), x / k, b, 400), 0, +m[1], 400), 900, 1e-7);
  },
  'L3-MES | Bosse qui se concentre : convergence dans Lᵖ': (q) => {
    const m = grab(q.statement, /f_n\(x\) = (.*?)\\,\\mathbf\{1\}_\{\]0 ; (n\^\{-\d+\})\[\}/), h = formule(m[1]), l = formule(m[2]), N = (n, p) => p * Math.log(h({ n })) + Math.log(l({ n }));
    // exposant critique : la norme cesse de décroître entre n = 10¹⁰ et n = 10²⁰
    let a = 0.01, b = 100; for (let i = 0; i < 80; i++) { const p = (a + b) / 2; if (N(1e20, p) < N(1e10, p)) a = p; else b = p; } return `[1;${frac(a, 5, 1e-7)}[`;
  },
  'L3-MES | Trouver l\'erreur : hypothèses des théorèmes d\'intégration': (q) => selon(q.statement, [[/limite de \$I_n = \\displaystyle\\int_0/, 2], [/\[n ; \+\\infty\[/, 3], [/tous les rationnels\.\n/, 4], [/x\^2 - y\^2/, 3], [/1 \+ \|x\|/, 3],
    [/1 \+ n\^2x\^2/, 1], [/\\sin\(\d+x\)/, 1], [/\\sqrt\{x\}/, 1], [/e\^\{-tx\}/, 2], [/n \+ 1 ; n \+ 2/, 2], [/\\mathbf\{1\}_\{\\mathbb\{Q\}\}/, 4], [/f_n\(x\) = \d+x\^n/, 4]]),
  'L3-MES | Mesure et intégrale : juger des affirmations': (q) => multi(q, [
    [/partie dénombrable/, true], [/\\int f\\,d\\lambda = 0/, true], [/finie presque partout/, true], [/L\^2\(\[0/, true], [/\\sum \\int/, true], [/croissante vers/, true],
    [/ouvert dense/, false], [/L\^2\(\\mathbb/, false], [/^Si \$f_n \\ge 0\$/, false], [/continue et intégrable/, false], [/^Si \$\\int \|f_n/, false], [/partie négligeable/, false]
  ]),
  'L3-MES | Ordonner une preuve : lemme de Fatou': (q) => ordre(q, [/^On pose/, /^La limite/, /^Le théorème/, /^Pour majorer/, /^On enchaîne/]),
  'L3-MES | Ordonner une preuve : convergence dominée à partir du lemme de Fatou': (q) => ordre(q, [/^En passant/, /^Par inégalité/, /^On applique/, /^Comme/, /^Donc/]),
  'L3-MES | Ordonner une preuve : un ensemble dénombrable est négligeable': (q) => ordre(q, [/^Soit/, /^La réunion/, /^Par sous/, /^Ainsi/]),
  'L3-MES | Ordonner une preuve : une fonction positive d\'intégrale nulle': (q) => ordre(q, [/^Pour \$n/, /^Comme/, /^La réunion/, /^Or cette/, /^Donc/]),
  'L3-MES | Changer de variable avant de dominer': (q) => {
    const g = formule(grab(q.statement, /g\(x\) = ([^$]*)\$/)[1]), m = grab(q.statement, /I_n = (.*?)\\int_0\^\{\+\\infty\} (.*?)\\,g\(x\)/), c = formule(m[1]), h = formule(m[2]);
    // la masse est dans [0 ; 60/n] ; extrapolation en 1/n
    const I = (n) => c({ n }) * simpson((x) => h({ x, n }) * g({ x }), 0, 60 / n, 6000); return frac(2 * I(2e7) - I(1e7), 5000, 1e-7);
  },
  'L3-MES | Écrire l\'intégrande comme une intégrale': (q) => { const m = grab(q.statement, /\\int_0\^\{\+\\infty\} (.*?)\\,dx\$/)[1], f = formule(m); return frac(Math.exp(integ0inf((x) => f({ x }), -16, 5, 20000) + f({ x: 1e-5 }) * Math.exp(-16)), 750, 1e-7); },
  'L3-MES | Intégrale double en coordonnées polaires': (q) => {
    const f = formule(grab(q.statement, /\\iint_D (.*?)\\,dx/)[1]), D = grab(q.statement, /D = ([^$]*)\$/)[1], part = /x \\ge 0/.test(D) ? 4 : /y \\ge 0/.test(D) ? 2 : 1;
    if (!proche(f({ x: 3, y: 4 }), f({ x: 5, y: 0 }))) throw new Error('fonction non radiale');
    // intégration par les ensembles de niveau : {f > t} est un disque, dont on cherche le rayon par dichotomie
    const M = f({ x: 0, y: 0 }), r2 = (t) => { let a = 0, b = 1e30; for (let i = 0; i < 160; i++) { const m = i < 90 ? Math.sqrt((a + 1e-9) * b) : (a + b) / 2; if (f({ x: Math.sqrt(m), y: 0 }) > t) a = m; else b = m; } return a; };
    return frac(simpson((w) => r2(M * Math.exp(-w)) * M * Math.exp(-w), 0, 70, 1600) / part, 3000, 1e-6);
  }
};

// ---------------------------------------------------------------- L3-PRC
/** « 5 000 », « 12,5 » → nombre */
const nb = (s) => +String(s).replace(/\\,|\s/g, '').replace('{,}', '.').replace(',', '.');
const derivee = (F, y, h = 1e-4) => (8 * (F(y + h) - F(y - h)) - (F(y + 2 * h) - F(y - 2 * h))) / (12 * h);
/** Maximum d'une fonction à un seul sommet */
const sommet = (g, a, b) => { const R = (Math.sqrt(5) - 1) / 2; let c = b - R * (b - a), d = a + R * (b - a); for (let i = 0; i < 200; i++) { if (g(c) > g(d)) b = d; else a = c; c = b - R * (b - a); d = a + R * (b - a); } return (a + b) / 2; };
/** Fonction de répartition de N(0, 1) par intégration */
const Phi = (x) => 0.5 + simpson((t) => Math.exp(-t * t / 2), 0, x, 400) / Math.sqrt(2 * Math.PI);
const PRC = {
  'L3-PRC | Maximum ou minimum de variables uniformes': (q) => {
    const m = grab(q.statement, /X_\{(\d)\}\$ sont des .*? sur \$\[0 ; (\d+)\]/), n = +m[1], a = +m[2], e = grab(q.statement, /mathbb\{P\}\((M|m) (>|\\le) (\d+)\)/), t = +e[3], op = grab(q.statement, /= \\(max|min)\(/)[1];
    // cases de largeur 1 : dénombrement de toutes les positions possibles
    let ok = 0; const T = a ** n; for (let k = 0; k < T; k++) { const c = []; for (let i = 0, x = k; i < n; i++, x = Math.floor(x / a)) c.push(x % a + 0.5); const v = Math[op](...c); if (e[2] === '>' ? v > t : v <= t) ok++; } return frac(ok / T, 10000, 1e-10);
  },
  'L3-PRC | Lire une probabilité avec la fonction de répartition': (q) => {
    const s = q.statement, b = s.match(/\\\\ (.*?) & \\text\{si \} (-?\d+) \\le x \\le (-?\d+) \\\\/), c = b || grab(s, /\\\\ (.*?) & \\text\{si \} x \\ge (\d+) \\end/), f = formule(c[1]), F = (x) => (x < +c[2] ? 0 : b && x > +c[3] ? 1 : f({ x })), p = grab(s, /mathbb\{P\}\((.*?)\)\$/)[1], sup = p.match(/^X > (\d+)$/), d = p.match(/^(-?\d+) .* X .*? (-?\d+)$/);
    // densité par dérivation, puis intégration
    const dens = (x) => derivee((y) => f({ x: y }), x, 1e-3), A = (u, v) => { const x = Math.max(u, +c[2]), y = b ? Math.min(v, +c[3]) : v; return simpson(dens, x, y, 2000); };
    const v = sup ? 1 - A(-1e9, +sup[1]) : A(+d[1], +d[2]); if (!proche(v, sup ? 1 - F(+sup[1]) : F(+d[2]) - F(+d[1]), 1e-6)) throw new Error('densité'); return frac(v, 1e5, 1e-6);
  },
  'L3-PRC | Borne de Bienaymé-Tchebychev': (q) => {
    const s = q.statement, v = +grab(s, /variance \$(\d+)\$/)[1], n = +(s.match(/X_\{(\d+)\}\$ sont/) || [0, 1])[1], m = +grab(s, /espérance \$(\d+)\$/)[1], i = s.match(/P\}\((-?\d+) < .*? < (-?\d+)\)/), d = i ? (+i[2] - +i[1]) / 2 : +grab(s, /\\ge (\d+)\)/)[1];
    if (i && +i[1] + d !== m) throw new Error('centre'); if (/minorant/.test(s) !== !!i) throw new Error('sens');
    // la borne est atteinte par la loi à trois valeurs m − d, m, m + d de même variance : on la retrouve en cherchant sa masse extrême
    let a = 0, b = 1; for (let k = 0; k < 60; k++) { const p = (a + b) / 2; if (p * d * d < v / n) a = p; else b = p; } return frac(i ? 1 - a : a, 4000, 1e-9);
  },
  'L3-PRC | Lire une probabilité sur une courbe': (q) => {
    const P = coords(grab(q.statement, /joint les points (.*?)\. La partie/)[1]), v = grab(q.statement, /entre x = (\d) et x = (\d)/), e = grab(q.statement, /P\}\((\d) \\le X \\le (\d)\)/); if (v[1] !== e[1] || v[2] !== e[2]) throw new Error('figure et question');
    const g = (x) => { const i = Math.min(5, Math.floor(x)); return P[i][1] + (x - i) * (P[i + 1][1] - P[i][1]); }, A = (a, b) => { let s = 0; const N = 200 * (b - a); for (let i = 0; i < N; i++) s += g(a + (i + 0.5) / 200) / 200; return s; }; return frac(A(+e[1], +e[2]) / A(0, 6), 60, 1e-8);
  },
  'L3-PRC | Densité d\'une variable transformée': (q) => {
    const s = q.statement, u = s.match(/uniforme sur \$(?:\\left)?[\[\]](-?\d+) ; (\d+)(?:\\right)?\]/), e = s.match(/mathcal\{E\}\((\d)\)/), d = s.match(/densité \$f\(x\) = (.*?)\$ sur \$\[0 ; (\d)\]/), Y = grab(s, /Y = (.*?)\$/)[1].replace(/X/g, 'x'), g = formule(Y), y0 = +grab(s, /f_Y\((\d+)\)/)[1];
    const [f, a, b] = u ? [() => 1 / (u[2] - u[1]), +u[1], +u[2]] : e ? [(x) => +e[1] * Math.exp(-e[1] * x), 0, 40] : [(x) => formule(d[1])({ x }), 0, +d[2]];
    // antécédents de y₀, par changement de signe et dichotomie, puis Σ f(x)/|g'(x)|
    const N = 9973, h = (x) => g({ x }) - y0; let t = 0;
    for (let i = 0; i < N; i++) { let x = a + (b - a) * (i + 1e-7) / N, y = a + (b - a) * (i + 1) / N, p = h(x), r = h(y); if (p * r > 0) continue; for (let k = 0; k < 70; k++) { const m = (x + y) / 2; if (h(m) * p > 0) x = m; else y = m; } t += f(x) / Math.abs(derivee((z) => g({ x: z }), x, 1e-4)); } return frac(t, 5000, 1e-7);
  },
  'L3-PRC | Moments lus sur une fonction caractéristique': (q) => {
    // t = −is transforme φ en E[e^{sX}], réelle ; on dérive son logarithme en 0
    const M = formule(grab(q.statement, /\\right\] = (.*?)\.\$\$/)[1].replace(/it/g, 's').replace(/t\^2/g, '(-1*s^2)')), K = (s) => Math.log(M({ s })), h = 2e-3, m = derivee(K, 0, h), v = (-K(2 * h) + 16 * K(h) - 30 * K(0) + 16 * K(-h) - K(-2 * h)) / (12 * h * h); return tuple([frac(m, 6, 1e-4), frac(v, 26, 1e-3)]);
  },
  'L3-PRC | Corriger le biais d\'un estimateur': (q) => {
    const s = q.statement, n = +grab(s, /X_\{(\d+)\}\$ sont/)[1], d = s.match(/densité \$f\(x\) = (.*?)\$ sur/), f = d ? formule(d[1].replace(/\\theta/g, 'T')) : () => 1, dens = (x) => f({ x, T: 1 }), F = (x) => simpson(dens, 0, x, 60);
    if (!proche(F(1), 1)) throw new Error('densité'); const E = (G) => simpson(G, 0, 1, 1200);
    const m = /\\min/.test(s) ? E((x) => (1 - F(x)) ** n) : /\\max/.test(s) ? E((x) => 1 - F(x) ** n) : E((x) => x * dens(x)); return frac(1 / m, 60, 1e-6);
  },
  'L3-PRC | Couple de densité donnée sur un triangle': (q) => {
    const f = formule(grab(q.statement, /cases\} (.*?) & \\text\{si \} 0 < y < x < 1/)[1]), e = grab(q.statement, /\*\*Calculer \$(.*?)\$\./)[1], k = +(e.match(/\{(\d)\}\\right/) || [0, 1])[1], I = (g, a = 1, b = 1) => simpson((x) => simpson((y) => g(x, y) * f({ x, y }), 0, x * b, 40), 0, a, 200);
    if (!proche(I(() => 1), 1, 1e-6)) throw new Error('masse totale'); return frac(/E\}\[X/.test(e) ? I((x) => x) : /E\}\[Y/.test(e) ? I((x, y) => y) : /\(X \\le/.test(e) ? I(() => 1, 1 / k) : I(() => 1, 1, 1 / k), 20000, 1e-8);
  },
  'L3-PRC | Région de rejet d\'un test unilatéral': (q) => {
    const s = q.statement, n = +grab(s, /mesure \$(\d+)\$/)[1], sg = +grab(s, /sigma = (\d+)/)[1], m = +grab(s, /H_0 : \\mu = (\d+)/)[1], h = grab(s, /H_1 : \\mu ([<>]) (\d+)/), a = nb(grab(s, /niveau \$(\d+)/)[1]) / 100, z = nb(grab(s, /Phi\((.*?)\)/)[1]); if (+h[2] !== m) throw new Error('H1');
    if (Math.abs(1 - Phi(z) - a) > 2e-4) throw new Error('quantile'); if (/ge\} c|\\ge c/.test(s) !== (h[1] === '>')) throw new Error('sens');
    // valeur c telle que la statistique centrée réduite vaut ± z
    let lo = m - 100, hi = m + 100; const cible = h[1] === '>' ? z : -z; for (let i = 0; i < 80; i++) { const c = (lo + hi) / 2; if ((c - m) / (sg / Math.sqrt(n)) < cible) lo = c; else hi = c; } return Math.round(lo * 1e6) / 1e6;
  },
  'L3-PRC | Réduire le risque en acceptant un biais': (q) => {
    const s = q.statement, n = +grab(s, /X_\{(\d+)\}\$ sont/)[1], m = +grab(s, /mu = (\d+)/)[1], sg = +grab(s, /sigma = (\d+)/)[1];
    // risque calculé sur une loi concrète : X = μ ± σ, moyenne de n tirages (loi binomiale)
    const b = [1]; for (let k = 1; k <= n; k++) b[k] = b[k - 1] * (n - k + 1) / k; const R = (c) => b.reduce((t, w, k) => t + w / 2 ** n * (c * (m + sg * (2 * k - n) / n) - m) ** 2, 0), e = s.match(/T = (.*?)\\,\\overline/);
    if (e) return frac(R(val(e[1])), 400, 1e-9); const y = [R(0), R(1), R(2)], A = (y[0] - 2 * y[1] + y[2]) / 2, B = y[1] - y[0] - A; return frac(-B / (2 * A), 2000, 1e-9);
  },
  'L3-PRC | Trouver l\'erreur : raisonner avec des variables aléatoires': (q) => selon(q.statement, [[/densité de \$Y = X\^2\$/, 2], [/construit un intervalle/, 4], [/et \$Y = \d*X\^2\$/, 3], [/teste \$H_0/, 4], [/T = \\dfrac\{1\}/, 3], [/loi approchée de \$S/, 3]]),
  'L3-PRC | Probabilités et statistique : juger des affirmations': (q) => multi(q, [
    [/strictement croissante/, true], [/en probabilité, alors \$X_n/, true], [/vecteur gaussien/, true], [/estimateur biaisé peut/, true], [/par \$4\$/, true], [/alors \$T_n \\to/, true],
    [/densité ne prend/, false], [/suivent des lois normales/, false], [/alors \$X_n - X/, false], [/valeur d'un test/, false], [/alors \$T\^2/, false], [/à densité a une/, false]
  ]),
  'L3-PRC | Ordonner une preuve : inégalité de Bienaymé-Tchebychev': (q) => ordre(q, [/^On pose/, /^On compare/, /^En prenant/, /^Or/]),
  'L3-PRC | Ordonner une preuve : loi faible des grands nombres': (q) => ordre(q, [/^Par linéarité/, /^On divise/, /^Soit/, /^À \$/]),
  'L3-PRC | Ordonner une preuve : théorème central limite': (q) => ordre(q, [/^On centre/, /^Soit/, /^Comme/, /^On remplace/, /^Cette limite/]),
  'L3-PRC | Ordonner une preuve : un risque qui tend vers zéro donne un estimateur convergent': (q) => ordre(q, [/^On note/, /^On élève/, /^Le terme/, /^Soit/, /^Le membre/]),
  'L3-PRC | Ordonner une preuve : variance empirique sans biais': (q) => ordre(q, [/^On pose/, /^On développe/, /^On prend/, /^Par différence/, /^En divisant/]),
  'L3-PRC | Maximum de vraisemblance : de la densité à l\'estimation': (q) => {
    const s = q.statement, m = grab(s, /f_\\theta\(x\) = (.*?) \\quad \\text\{(?:si|pour) \} (.*?)[,$]/), f = formule(m[1].replace(/\\theta/g, 'T')), dom = m[2], l = s.match(/relevé \$(\d+)\$ observations, avec .*? = (-?\d+)\$/), x = l ? Array(+l[1]).fill(Math.exp(l[2] / l[1])) : grab(s, /relevé \$(.*?)\$/)[1].split(/\\ ;\\ /).map(Number);
    const ok = (v, T) => (/le x \\le \\theta/.test(dom) ? v <= T : /ge \\theta/.test(dom) ? v >= T : dom === '0 < x < 1' ? v < 1 : dom === 'x > 1' ? v > 1 : true);
    const LL = (T) => x.reduce((t, v) => t + (ok(v, T) ? Math.log(f({ x: v, T })) : -1e6 * (1 + Math.abs(v - T))), 0); return frac(sommet(LL, 0.01, 200), 80, 2e-5);
  },
  'L3-PRC | Taille d\'échantillon pour une précision donnée': (q) => {
    const s = q.statement, h = nb(grab(s, /au plus \$(.*?)\$/)[1]), niv = +grab(s, /niveau \$(\d+)/)[1], p = /proportion/.test(s), z = nb(grab(s, /\\pm (\d\{,\}\d+)/)[1]), sg = p ? 0 : +grab(s, /sigma = (\d+)/)[1];
    if (Math.abs(2 * Phi(z) - 1 - niv / 100) > 1.5e-3) throw new Error('quantile');
    return premier((n) => { if (!p) return z * sg / Math.sqrt(n) <= h; for (let x = 0; x <= 1; x += 0.05) if (z * Math.sqrt(x * (1 - x) / n) > h) return false; return true; }, 1);
  },
  'L3-PRC | Théorème central limite à l\'envers : trouver l\'effectif': (q) => {
    const s = q.statement, m = +grab(s, /espérance \$(\d+)\$/)[1], sg = +grab(s, /écart-type \$(\d+)\$/)[1], C = nb(grab(s, /(?:transporter|dispose de|dépasser) \$([\d\\, ]+)\$/)[1]); let n = 1; while (Phi((C - (n + 1) * m) / (sg * Math.sqrt(n + 1))) >= 0.95) n++; return n;
  }
};

module.exports = Object.assign({}, SDF, SER, FOU, GPR, NUM, PROG, MES, PRC);
