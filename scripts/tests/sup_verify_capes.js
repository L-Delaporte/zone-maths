'use strict';
/**
 * Recalcul indépendant des familles de js/complementsCapes.js (appelé par test_complements_sup.js).
 * Clé « chapitre | titre ». Chaque fonction relit l'énoncé et retrouve la réponse par une autre voie ; outils : sup_tools.js.
 */
const { grab, num, matrices, produit, pgcd, rang, det, ordre, multi, propositions, simpson } = require('./sup_tools');
const { outils: { val } } = require('./sup_verify_veto');

const N = String.raw`(-?(?:\d|\{,\}|\\,)+|-?\\frac\{\d+\}\{\d+\})`;
/** Nombres captés par une expression ; « # » y remplace un nombre écrit en LaTeX */
const lire = (s, re) => grab(s, new RegExp(re.source.replace(/#/g, N), re.flags)).slice(1).map((x) => (x === undefined ? undefined : num(x)));
const tuple = (l) => `(${l.map((x) => (typeof x === 'number' ? frac(x) : x)).join(';')})`;
const proche = (a, b, e = 1e-7) => Math.abs(a - b) <= e * Math.max(1, Math.abs(a), Math.abs(b));
const frac = (x) => { for (let d = 1; d <= 20000; d++) { const n = Math.round(x * d); if (Math.abs(n / d - x) < 1e-10 * Math.max(1, Math.abs(x))) return d === 1 ? String(n + 0) : `${n}/${d}`; } throw new Error('fraction non trouvée : ' + x); };
const seul = (l) => { if (l.length !== 1) throw new Error('solutions trouvées : ' + JSON.stringify(l).slice(0, 80)); return l[0]; };
const essais = (f, a = -60, b = 60) => { const out = []; for (let i = a; i <= b; i++) if (f(i)) out.push(i); return out; };
/** Coefficients de « 2x - y + 3 » ; la clé cst donne le terme constant */
const coefs = (s, lettres) => {
  const out = lettres.map(() => 0); let cst = 0;
  (s.replace(/\\,|\s/g, '').replace(/\{,\}/g, '.').match(/[+-]?[^+-]+/g) || []).forEach((t) => {
    const m = t.match(/^([+-]?)([\d.]*)(.*)$/), k = (m[1] === '-' ? -1 : 1) * (m[2] === '' ? 1 : +m[2]);
    if (!m[3]) { cst += k; return; }
    const i = lettres.indexOf(m[3]);
    if (i < 0) throw new Error(`terme non lu : ${t} dans ${s}`);
    out[i] += k;
  });
  out.cst = cst; return out;
};
/** Étapes d'une solution à critiquer */
const etapes = (q) => { const l = [...q.statement.matchAll(/\*\*Étape \d\.\*\* ([\s\S]*?)(?=\n\n\*\*Étape|\n\nCette solution)/g)].map((m) => m[1]); if (l.length < 3) throw new Error('étapes non lues'); return l; };
/** Rang de la seule étape reconnue par une expression : c'est là que le raisonnement est faux */
const fausse = (q, re) => { const l = etapes(q).map((t, i) => [t, i + 1]).filter(([t]) => re.test(t)); if (l.length !== 1) throw new Error(`étape reconnue ${l.length} fois`); return l[0][1]; };
/** QCM : [expression de l'énoncé, expression de la bonne option] ; renvoie l'indice de l'option */
const choix = (q, table) => {
  const t = table.filter(([re]) => re.test(q.statement));
  if (t.length !== 1) throw new Error(`énoncé reconnu ${t.length} fois`);
  const hit = q.options.map((o, i) => [o, i]).filter(([o]) => t[0][1].test(o));
  if (hit.length !== 1) throw new Error(`option reconnue ${hit.length} fois`);
  return hit[0][1];
};
/** Banque d'affirmations : expressions des vraies, puis des fausses */
const vf = (vraies, fausses) => (q) => multi(q, vraies.map((x) => [x, true]).concat(fausses.map((x) => [x, false])));
const resoudre2 = ([[a, b], [c, d]], [e, f]) => { const D = a * d - b * c; if (Math.abs(D) < 1e-12) throw new Error('système singulier'); return [(e * d - b * f) / D, (a * f - e * c) / D]; };
const cnk = (n, k) => { let x = 1; for (let i = 1; i <= k; i++) x = x * (n - k + i) / i; return Math.round(x); };

/** Dérivées numériques */
const der = (f, t, h = 1e-5) => (f(t + h) - f(t - h)) / (2 * h);
const der2 = (f, t, h = 1e-4) => (f(t + h) - 2 * f(t) + f(t - h)) / (h * h);
/** Coefficient de l'exposant dans « e^{-3t} » */
const kexp = (s) => coefs(s, ['t'])[0];
const V01 = {
  'capes-01 | Coefficient retrouvé à partir d\'une solution': (q) => {
    const m = grab(q.statement, /e\^\{(-?\d*)t\^(\d)\}/), k = m[1] === '' ? 1 : m[1] === '-' ? -1 : +m[1], n = +m[2], f = (t) => Math.exp(k * t ** n), t = 0.7;
    return Math.round(-der(f, t) / (t ** (n - 1) * f(t)));
  },
  'capes-01 | Refroidissement d\'un café': (q) => {
    const [T0, a, tau, b, t] = lire(q.statement, /\\theta - #\)[\s\S]*?elle est de \$#\$ °C ; après \$#\$ minutes, de \$#\$ °C[\s\S]*?après \$#\$ minutes/), k = Math.log((a - T0) / (b - T0)) / tau;
    let y = a; const n = 20000; for (let i = 0; i < n; i++) { const h = t / n, y1 = y - k * (y - T0) * h / 2; y -= k * (y1 - T0) * h; } // point milieu
    return Math.round(y * 1000) / 1000;
  },
  'capes-01 | Équation retrouvée à partir de ses solutions': (q) => {
    const ex = [...grab(q.statement, /sont les fonctions \$([^$]*)\$/)[1].matchAll(/e\^\{([^}]*)\}/g)].map((m) => kexp(m[1])), f = (t) => Math.exp(ex[0] * t), g = ex.length === 2 ? (t) => Math.exp(ex[1] * t) : (t) => t * Math.exp(ex[0] * t);
    return tuple(resoudre2([[der(f, 0.3), f(0.3)], [der(g, 0.3), g(0.3)]], [-der2(f, 0.3), -der2(g, 0.3)]).map((x) => Math.round(x) + 0));
  },
  'capes-01 | Variation de la constante': (q) => {
    const m = grab(q.statement, /y' ([+-]) (\d*)y = \(?([^)e]*)\)?e/), a = (m[1] === '-' ? -1 : 1) * (m[2] || 1), c = coefs(m[3], ['t']);
    // on teste les candidats entiers en deux points
    const ok = []; for (let A = -8; A <= 8; A++) for (let B = -8; B <= 8; B++) { const y = (t) => (A * t * t + B * t) * Math.exp(-a * t); if ([0.4, 1.1].every((t) => proche(der(y, t) + a * y(t), (c[0] * t + c.cst) * Math.exp(-a * t), 1e-5))) ok.push([A, B]); }
    return tuple(seul(ok));
  },
  'capes-01 | Solution particulière affine': (q) => {
    const m = grab(q.statement, /y' ([+-]) (\d*)y = ([^$]*)\$/), a = (m[1] === '-' ? -1 : 1) * (m[2] || 1), c = coefs(m[3], ['t']), ok = [];
    for (let u = -8; u <= 8; u++) for (let v = -9; v <= 9; v++) if ([0, 1, 5].every((t) => u + a * (u * t + v) === c[0] * t + c.cst)) ok.push([u, v]);
    return tuple(seul(ok));
  },
  'capes-01 | Équation lue sur la courbe d\'une solution': (q) => {
    const [y0, y1, l] = lire(q.statement, /A\(0 ; #\)[\s\S]*?B\(1 ; #\)[\s\S]*?y = #,/);
    return tuple(resoudre2([[-y0, 1], [-l, 1]], [y1 - y0, 0])); // y'(0) = b - a y(0) et 0 = b - a l
  },
  'capes-01 | Dimension de l\'espace des solutions après raccordement': (q) => { // ln|y| = primitive de q/p : comportement de y/(t - s) de chaque côté du zéro s de p
    const m = grab(q.statement, /vérifiant \$(.+?)y' = (.*?)y\$ pour/), un = (x) => (x === '' ? '1' : x === '-' ? '-1' : x), p = (t) => val(un(m[1]), { t }), c = (t) => val(un(m[2]), { t });
    const zeros = essais((t) => p(t) === 0, -9, 9); if (!zeros.length) { for (let t = -60; t <= 60; t += 0.25) if (Math.abs(p(t)) < 0.5) throw new Error('zéro non entier'); return 1; }
    const s = seul(zeros), etat = (signe) => { // I(e) = intégrale de q/p de s ± 0,05 à s ± e, dans la variable w = ln|t - s|
      const pente = (a, b) => simpson((w) => { const h = signe * Math.exp(w); return c(s + h) / p(s + h) * h; }, Math.log(a), Math.log(b), 400) - Math.log(b / a);
      const x = pente(0.001, 0.0001); return Math.abs(x) < 0.02 ? 'pente' : x < 0 ? 'libre' : 'nulle';
    }, l = [etat(1), etat(-1)];
    if (l.includes('pente') && l[0] !== l[1]) throw new Error('cas mixte');
    return l[0] === 'pente' ? 1 : l.filter((x) => x === 'libre').length;
  },
  'capes-01 | Critiquer une solution : équation du premier ordre': (q) => {
    const m = grab(q.statement, /Résoudre \$y' ([+-]) (\d*)y = (-?\d+)\$ avec \$y\(0\) = (-?\d+)\$/), a = (m[1] === '-' ? -1 : 1) * (m[2] || 1), b = +m[3], y0 = +m[4], e = etapes(q);
    if (kexp(grab(e[0], /Ce\^\{([^}]*)\}/)[1]) !== -a) return 1;
    const l = num(grab(e[1], /égale à \$(-?\d+)\$/)[1]);
    if (a * l !== b) return 2;
    return l + num(grab(e[2], /donne \$C = (-?\d+)\$/)[1]) === y0 ? 0 : 3;
  },
  'capes-01 | Rectifier une solution : équation du premier ordre': (q) => {
    const m = grab(q.statement, /Résoudre \$y' ([+-]) (\d*)y = (-?\d+)\$ avec \$y\(0\) = (-?\d+)\$/), a = (m[1] === '-' ? -1 : 1) * (m[2] || 1), b = +m[3], y0 = +m[4];
    return tuple([b / a, y0 - b / a]);
  },
  'capes-01 | Critiquer une solution : équation à variables séparables': (q) => {
    const V = (s, v) => val(s.replace(/t(?=y)/g, 't '), v), rhs = grab(q.statement, /maximales de \$y' = (.+?)\$/)[1], e = etapes(q), T = [0.3, 0.8, 1.3];
    if (V(rhs, { t: 0.7, y: 0 }) !== 0) throw new Error('la fonction nulle n\'est pas solution');
    if (!/fonction nulle est solution/.test(e[0])) { if (/fonction nulle/.test(e[3])) throw new Error('fonction nulle retrouvée'); return 1; }
    const div = grab(e[0], /\\frac\{y'\}\{y\^2\} = (.+?)\$/)[1]; if (!T.every((t) => proche(V(div, { t }), V(rhs, { t, y: 1.7 }) / 1.7 ** 2))) return 1;
    const [, g, d] = grab(e[1], /tel que \$(.+?) = (.+?)\$/), L = (y) => V(g, { y }), D = (t, K) => V(d, { t, K });
    if (!T.every((t) => [0.6, 1.9].every((y) => proche(der(L, y) * V(rhs, { t, y }), der((x) => D(x, 2), t), 1e-5)))) return 2; // les deux membres ont la même dérivée le long d'une solution
    const y3 = grab(e[2], /\$y = (.+?)\$/)[1]; if (!T.every((t) => { const y = V(y3, { t, K: 20 }); return proche(L(y), D(t, 20)); })) return 3;
    const K = -D(0, 0); if (Math.abs(D(0, K)) > 1e-12) throw new Error('dénominateur'); return /toutes définies/.test(e[3]) ? 4 : 0;
  },
  'capes-01 | Hypothèse manquante': (q) => choix(q, [[/partie \$D\$/, /est un intervalle/], [/y' = g\(y\)/, /dérivée est continue/], [/\\lambda te\^\{mt\}/, /racine simple/], [/omega_0\^2x = 0/, /^\$\\lambda > 0\$$/]]),
  'capes-01 | Équations différentielles : juger des affirmations': vf([/^La différence/, /\\frac\{y_1/, /une seule solution/, /y'' \+ 4y/, /ne s'annule jamais/], [/^Si \$b\$ n'est pas/, /y' = y\^2/, /ty' = 2y/, /y\(\\pi\)/, /\\cos t/, /e\^\{A \+ B\}/]),
  'capes-01 | Ordonner une preuve : solutions de l\'équation homogène': (q) => ordre(q, [/^On pose \$z/, /^On calcule la/, /^Dans cette dérivée/, /^Une fonction de dérivée nulle/, /^On remplace \$z/]),
  'capes-01 | Ordonner une preuve : structure de l\'ensemble des solutions': (q) => ordre(q, [/^Soit \$y\$/, /^On soustrait/, /^Donc \$h/, /^Pour l'autre sens/, /^Par linéarité/]),
  'capes-01 | Ordonner une preuve : solutions d\'un système linéaire': (q) => ordre(q, [/^On pose/, /^On dérive/, /^On remplace/, /^Donc \$Z/, /^On multiplie/]),
  'capes-01 | Amortissement critique': (q) => {
    const m = grab(q.statement, /vérifie \$(\d*)x'' \+ cx' \+ (\d+)x/), M = +(m[1] || 1), k = +m[2];
    let c = 0.5; while (c * c - 4 * M * k < 0) c += 0.5; return c; // premier c sans oscillation
  },
  'capes-01 | Système différentiel avec conditions initiales': (q) => {
    const m = grab(q.statement, /x' = (.*?) \\\\ y' = (.*?) \\end\{cases\}[\s\S]*?x\(0\) = (-?\d+)[\s\S]*?y\(0\) = (-?\d+)/), A = [m[1], m[2]].map((s) => coefs(s, ['x', 'y'])), ex = [...grab(q.statement, /x\(t\) = ([^$]*)\$/)[1].matchAll(/e\^\{([^}]*)\}/g)].map((x) => kexp(x[1]));
    // valeur de x en t = 0,2 par Runge-Kutta, puis résolution avec x(0)
    let X = [+m[3], +m[4]]; const F = (v) => A.map((l) => l[0] * v[0] + l[1] * v[1]), n = 400, h = 0.2 / n, add = (u, v, c) => u.map((x, i) => x + c * v[i]);
    for (let i = 0; i < n; i++) { const a = F(X), b = F(add(X, a, h / 2)), c = F(add(X, b, h / 2)), d = F(add(X, c, h)); X = X.map((x, j) => x + h * (a[j] + 2 * b[j] + 2 * c[j] + d[j]) / 6); }
    return tuple(resoudre2([[1, 1], ex.map((k) => Math.exp(0.2 * k))], [+m[3], X[0]]).map((x) => { if (Math.abs(x - Math.round(x)) > 1e-5) throw new Error('non entier'); return Math.round(x) + 0; }));
  },
  'capes-01 | Second membre exponentiel et racine caractéristique': (q) => {
    const m = grab(q.statement, /équation \$([^$]*) = (-?\d*)e\^\{([^}]*)\}\$/), c = coefs(m[1], ["y''", "y'", 'y']), k = m[2] === '' ? 1 : m[2] === '-' ? -1 : +m[2], e = kexp(m[3]), ok = [];
    for (let n = 0; n <= 2; n++) for (let la = -8; la <= 8; la++) { const y = (t) => la * t ** n * Math.exp(e * t); if ([0.5, 0.9].every((t) => Math.abs(der2(y, t) + c[1] * der(y, t) + c[2] * y(t) - k * Math.exp(e * t)) < 1e-3 * Math.max(1, Math.exp(e * t)))) ok.push([la, n]); }
    return tuple(seul(ok));
  }
};

const colonne = (M) => M.map((l) => l[0]);
/** Une matrice 2×2 écrite en LaTeX, exactement */
const M2 = (a, b, c, d) => new RegExp(String.raw`^\$\\begin\{pmatrix\} ${a} & ${b} \\\\ ${c} & ${d} \\end\{pmatrix\}\$`);
/** Une matrice 2×2 réelle est-elle diagonalisable sur R ? */
const diagble = ([[a, b], [c, d]]) => { const D = (a - d) ** 2 + 4 * b * c; return D > 0 || (D === 0 && b === 0 && c === 0); };
const V02 = {
  'capes-02 | Valeur propre visible sur les lignes': (q) => {
    const [A] = matrices(q.statement);
    return seul(essais((l) => det(A.map((r, i) => r.map((x, j) => (i === j ? x - l : x)))) === 0 && A.every((r) => r[0] + r[1] + r[2] === l), -20, 20));
  },
  'capes-02 | Image d\'une combinaison de vecteurs propres': (q) => {
    // on reconstruit A à partir de ses vecteurs propres
    const [U, V] = matrices(q.statement).map(colonne), k = (s) => (s === '' ? 1 : s === '-' ? -1 : +s), m = grab(q.statement, /AU = (-?\d*)U\$ et \$AV = (-?\d*)V\$/), c = coefs(grab(q.statement, /Calculer \$A\(([^)]*)\)/)[1], ['U', 'V']), a = k(m[1]), b = k(m[2]);
    const A = [0, 1].map((i) => resoudre2([U, V], [a * U[i], b * V[i]])), W = [0, 1].map((i) => c[0] * U[i] + c[1] * V[i]);
    return tuple(A.map((l) => Math.round((l[0] * W[0] + l[1] * W[1]) * 1e6) / 1e6 + 0));
  },
  'capes-02 | Troisième valeur propre': (q) => {
    const [A] = matrices(q.statement), [l, m] = lire(q.statement, /\\lambda = #\$ et \$\\mu = #\$/), chi = (x) => det(A.map((r, i) => r.map((y, j) => (i === j ? x - y : -y))));
    return seul(essais((v) => [11, 12, 17].every((x) => chi(x) === (x - l) * (x - m) * (x - v)), -30, 30));
  },
  'capes-02 | Inverse tiré d\'un polynôme annulateur': (q) => {
    const c = coefs(grab(q.statement, /vérifie \$([^$]*) = 0\$/)[1], ['A^2', 'A', 'I']);
    // on teste sur la matrice compagnon : A = [[0,-c2],[1,-c1]]
    const A = [[0, -c[2]], [1, -c[1]]], D = c[2], inv = [[-c[1] / D, c[2] / D], [-1 / D, 0]];
    return tuple([inv[1][0] / A[1][0], inv[0][0]]);
  },
  'capes-02 | Dimensions des sous-espaces propres d\'une symétrie': (q) => {
    const m = grab(q.statement, /mathcal\{M\}_\{(\d+)\}[\s\S]*?\^2 = (\d*)I\$ et \$\\mathrm\{tr\}\([AS]\) = (-?\d+)\$/), n = +m[1], k = Math.sqrt(+(m[2] || 1));
    const p = seul(essais((x) => k * x - k * (n - x) === +m[3], 0, n)); return tuple([p, n - p]);
  },
  'capes-02 | Critiquer une solution : diagonalisabilité': (q) => {
    const [A] = matrices(q.statement), e = etapes(q), M = (l) => A.map((r, i) => r.map((x, j) => (i === j ? x - l : x))), chi = [...e[0].matchAll(/\(X ([+-]) (\d+)\)/g)].map((m) => (m[1] === '-' ? 1 : -1) * m[2]);
    if (chi[0] !== A[0][0] || chi[1] !== A[2][2]) return 1;
    if (/on sait déjà/.test(e[1])) return 2; // moins de trois valeurs propres n'interdit rien
    const d = 3 - rang(M(A[0][0])), dit = num(grab(e[2], /\) = (\d)\$/)[1]);
    if (dit !== d || /Comme/.test(e[2])) return 3;
    const vrai = d === 2;
    return /n'est pas diagonalisable/.test(e[3]) === !vrai && !/scindé|double/.test(e[3]) ? 0 : 4;
  },
  'capes-02 | Puissance d\'une matrice appliquée à un vecteur': (q) => { const [A, X] = matrices(q.statement), n = +grab(q.statement, /Calculer \$A\^(\d)X/)[1]; let Y = X; for (let i = 0; i < n; i++) Y = produit(A, Y); return tuple(colonne(Y)); },
  'capes-02 | Deux suites couplées': (q) => {
    const m = grab(q.statement, /u_0 = (-?\d+)\$, \$v_0 = (-?\d+)[\s\S]*?u_\{n\+1\} = (.*?) \\\\ v_\{n\+1\} = (.*?) \\end/), A = [m[3], m[4]].map((s) => coefs(s, ['u_n', 'v_n'])), f = grab(q.statement, /u_n = \\alpha \\times \(?(-?\d+)\)?\^n \+ \\beta \\times \(?(-?\d+)\)?\^n/);
    let x = +m[1], y = +m[2]; const u = [x]; for (let i = 0; i < 6; i++) { [x, y] = [A[0][0] * x + A[0][1] * y, A[1][0] * x + A[1][1] * y]; u.push(x); }
    const s = resoudre2([[f[1] ** 3, f[2] ** 3], [f[1] ** 6, f[2] ** 6]], [u[3], u[6]]).map((v) => Math.round(v) + 0);
    if (!u.every((v, n) => s[0] * f[1] ** n + s[1] * f[2] ** n === v)) throw new Error('forme admise fausse');
    return tuple(s);
  },
  'capes-02 | Matrice retrouvée à partir de ses éléments propres': (q) => {
    const [U, V] = [...q.statement.matchAll(/= (\\begin\{pmatrix\} (?:-?\d+) \\\\ (?:-?\d+) \\end\{pmatrix\})/g)].map((m) => colonne(matrices(m[1])[0])), [a, b] = lire(q.statement, /valeur propre \$#\$, et[\s\S]*?valeur propre \$#\$/);
    return tuple([0, 1].flatMap((i) => resoudre2([U, V], [a * U[i], b * V[i]]).map((x) => Math.round(x) + 0)));
  },
  'capes-02 | Dimension du commutant': (q) => {
    const f = grab(q.statement, /polynôme caractéristique \$([^$]*)\$/)[1], d = [];
    [...f.matchAll(/(?:\(X [+-] \d+\)|X)(?:\^(\d))?/g)].forEach((m, i) => { for (let k = 0; k < +(m[1] || 1); k++) d.push(i); });
    let s = 0; for (const x of d) for (const y of d) if (x === y) s++; return s; // coefficients m_ij libres : ceux dont les deux valeurs propres sont égales
  },
  'capes-02 | Hypothèse manquante': (q) => choix(q, [[/est scindé sur/, /racines de \$\\chi_A\$ sont simples/], [/complexes de/, /symétrique/], [/deux endomorphismes/, /commutent/], [/annule l'endomorphisme/, /scindé à racines simples/]]),
  'capes-02 | Choisir un contre-exemple': (q) => {
    const S = q.statement, det2 = (A) => det(A), tr = (A) => A[0][0] + A[1][1];
    const t = [[/même polynôme/, ([A, B]) => tr(A) === tr(B) && det2(A) === det2(B) && diagble(A) !== diagble(B)], [/diagonalisable est inversible/, ([A]) => diagble(A) && det2(A) === 0], [/inversible est diagonalisable/, ([A]) => det2(A) !== 0 && !diagble(A)], [/valeur propre réelle/, ([A]) => tr(A) ** 2 - 4 * det2(A) < 0], [/somme de deux/, ([A, B]) => diagble(A) && diagble(B) && !diagble(A.map((l, i) => l.map((x, j) => x + B[i][j])))]].filter(([re]) => re.test(S));
    if (t.length !== 1) throw new Error('affirmation non lue');
    return q.options.map((o) => t[0][1](matrices(o)));
  },
  'capes-02 | Réduction : juger des affirmations': vf([/\(BA\)/, /A\^\{\\top\}/, /^Si \$A\^2 = A\$/, /^Si \$0\$/, /^Si \$AB = BA/, /symétrique/], [/\\,\\mathrm\{tr\}/, /valeurs propres distinctes/, /lambda \+ \\mu/, /A\^2 = 0/, /triangulaire/, /^Si \$AB = 0/]),
  'capes-02 | Ordonner une preuve : deux sous-espaces propres': (q) => ordre(q, [/^Soit \$x/, /^On écrit/, /^On compare/, /^Comme/, /^Le seul/]),
  'capes-02 | Ordonner une preuve : sous-espace propre stable': (q) => ordre(q, [/^Soit \$x/, /^On calcule/, /^On remplace/, /^Par linéarité/, /^Cette dernière/]),
  'capes-02 | Ordonner une preuve : vecteurs propres d\'une matrice symétrique': (q) => ordre(q, [/^On part/, /^D'une part/, /^D'autre part/, /^On égale/, /^Comme/]),
  'capes-02 | Ordonner une preuve : multiplicité et dimension': (q) => ordre(q, [/^On choisit/, /^On complète/, /^Dans la base/, /^On calcule/, /^Donc/])
};

/** Fonction de t écrite en LaTeX avec des cos, sin, cos^2, sin^2 et une constante */
const foncTrigo = (s) => {
  const T = [...s.replace(/\s/g, '').matchAll(/([+-]?)(\d*)(?:\\(cos|sin)(\^2)?\((\d*)t\)|(?=[+-]|$))/g)].filter((m) => m[0]);
  if (T.map((m) => m[0]).join('') !== s.replace(/\s/g, '')) throw new Error('fonction non lue : ' + s);
  const L = T.map((m) => ({ k: (m[1] === '-' ? -1 : 1) * (m[2] || 1), f: m[3], p: m[4] ? 2 : 1, n: +(m[5] || 1) }));
  return (t) => L.reduce((x, { k, f, p, n }) => x + (f ? k * Math[f](n * t) ** p : k), 0);
};
const PI = Math.PI, moyenne = (f) => { const N = 720; let s = 0; for (let i = 0; i < N; i++) s += f(-PI + 2 * PI * (i + 0.5) / N); return s / N; };
const rd = (x, k = 1e6) => { const v = Math.round(x * k) / k; return v + 0; };
const V03 = {
  'capes-03 | Du coefficient réel au coefficient complexe': (q) => { const m = grab(q.statement, /f\(t\) = ([^$]*)\$ et[\s\S]*?nombre \$c_\{(\d+)\}/), f = foncTrigo(m[1]), n = +m[2]; return tuple([rd(moyenne((t) => f(t) * Math.cos(n * t))), rd(-moyenne((t) => f(t) * Math.sin(n * t)))]); },
  'capes-03 | Coefficients obtenus par linéarisation': (q) => { const m = grab(q.statement, /Soit \$f\(t\) = ([^$]*)\$, avec[\s\S]*?a_0 ; a_\{(\d+)\}/), f = foncTrigo(m[1]); return tuple([rd(2 * moyenne(f)), rd(2 * moyenne((t) => f(t) * Math.cos(+m[2] * t)))]); },
  'capes-03 | Coefficient lu sur un graphique': (q) => { const h = [...grab(q.statement, /aria-label="([^"]*)"/)[1].matchAll(/valeur (-?\d+)/g)].map((m) => +m[1]); if (h.length !== 4) throw new Error('paliers'); return rd(2 * moyenne((t) => h[Math.floor((t < 0 ? t + 2 * PI : t) / (PI / 2)) % 4])); },
  'capes-03 | Coefficients d\'une fonction transformée': (q) => {
    const m = grab(q.statement, /a_\{(\d+)\}\(f\) = (-?\d+)\$ et \$b_\{\d+\}\(f\) = (-?\d+)\$/), n = +m[1], f = (t) => +m[2] * Math.cos(n * t) + m[3] * Math.sin(n * t), g = /f'\(t\)/.test(q.statement) ? (t) => (f(t + 1e-4) - f(t - 1e-4)) / 2e-4 : (t) => f(t + PI);
    return tuple([rd(2 * moyenne((t) => g(t) * Math.cos(n * t)), 100), rd(2 * moyenne((t) => g(t) * Math.sin(n * t)), 100)]);
  },
  'capes-03 | Partie paire, partie impaire': (q) => {
    const m = grab(q.statement, /a_\{(\d+)\}\(f\) = (-?\d+)\$ et \$b_\{\d+\}\(f\) = (-?\d+)\$/), n = +m[1], f = (t) => +m[2] * Math.cos(n * t) + m[3] * Math.sin(n * t), e = grab(q.statement, /g\(t\) = (\d*)f\(t\) ([+-]) (\d*)f\(-t\)/), g = (t) => (e[1] || 1) * f(t) + (e[2] === '-' ? -1 : 1) * (e[3] || 1) * f(-t);
    return tuple([rd(2 * moyenne((t) => g(t) * Math.cos(n * t))), rd(2 * moyenne((t) => g(t) * Math.sin(n * t)))]);
  },
  'capes-03 | Critiquer une solution : calcul d\'une somme par Parseval': (q) => {
    const e = etapes(q);
    if (/\$b_n = 0\$/.test(e[0])) return 1; // b_1 de t vaut 2, pas 0
    if (/continue sur/.test(e[1])) return 2; // saut en pi
    return /= \\sum/.test(e[2]) ? 3 : 0; // la moyenne de sin² vaut 1/2
  },
  'capes-03 | Meilleure approximation en moyenne quadratique': (q) => {
    const m = grab(q.statement, /Soit \$f\(t\) = ([^$]*)\$\.[\s\S]*?au plus \$(\d)\$/), f = foncTrigo(m[1]), N = +m[2], c0 = moyenne(f), cs = Array.from({ length: N }, (_, i) => [2 * moyenne((t) => f(t) * Math.cos((i + 1) * t)), 2 * moyenne((t) => f(t) * Math.sin((i + 1) * t))]);
    return rd(moyenne((t) => (f(t) - c0 - cs.reduce((s, [a, b], i) => s + a * Math.cos((i + 1) * t) + b * Math.sin((i + 1) * t), 0)) ** 2));
  },
  'capes-03 | Réponse périodique d\'un oscillateur': (q) => {
    const m = grab(q.statement, /([ab])_\{(\d)\}\(f\) = (-?\d+)\$[\s\S]*?y'' \+ (\d+)y = f/), n = +m[2], g = (t) => Math[m[1] === 'a' ? 'cos' : 'sin'](n * t), t = 0.21, h = 1e-3;
    const L = (g(t + h) - 2 * g(t) + g(t - h)) / (h * h) + m[4] * g(t); // image de l'harmonique seule
    return frac(m[3] / Math.round(L / g(t)));
  },
  'capes-03 | Nombre d\'harmoniques à garder': (q) => {
    const m = grab(q.statement, /f\(t\) = ([^$]*)\$\.[\s\S]*?au moins \$(\d+)/), f = foncTrigo(m[1]), E = moyenne((t) => f(t) ** 2); let s = 0, N = 0;
    while (s < m[2] / 100 * E - 1e-9) { N++; s += (2 * moyenne((t) => f(t) * Math.sin(N * t))) ** 2 / 2; } return N;
  },
  'capes-03 | Hypothèse manquante': (q) => choix(q, [[/f\(t\^\+\)/, /dérivable par morceaux/], [/\*\*normalement\*\*/, /continue sur/], [/mêmes coefficients/, /sont continues\.$/], [/c_n\(f'\)/, /f'\$ est continue/]]),
  'capes-03 | Séries de Fourier : juger des affirmations': vf([/\\to 0/, /Parseval/, /est paire/, /tous ses coefficients/, /overline/], [/en tout réel/, /Changer la valeur/, /est impaire/, /^Si \$\\sum/, /valeur moyenne/, /normalement/]),
  'capes-03 | Ordonner une preuve : orthonormalité des exponentielles': (q) => ordre(q, [/^Soit \$n/, /^Premier cas/, /^Second cas/, /^Cette primitive/, /^Les deux cas/]),
  'capes-03 | Ordonner une preuve : inégalité de Bessel': (q) => ordre(q, [/^Pour \$\|n/, /^Donc \$f - S/, /^Cette orthogonalité/, /^Le dernier terme/, /^Enfin/]),
  'capes-03 | Ordonner une preuve : mêmes coefficients, même fonction': (q) => ordre(q, [/^On pose/, /^Les coefficients/, /^On applique/, /^La fonction/, /^Par périodicité/])
};

/** Tableau LaTeX (array) : lignes de nombres, première cellule comprise ; la ligne d'en-tête garde ses nombres */
const tableau = (s) => grab(s, /\\begin\{array\}\{[^}]*\}([\s\S]*?)\\end\{array\}/)[1].replace('\\hline', '').split('\\\\').map((l) => l.split('&').slice(1).map(num));
/** Tirages ordonnés de deux boules sans remise : liste des couples (0 ou 1), tous équiprobables */
const deuxTirages = (N, K) => { const L = []; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) if (i !== j) L.push([+(i < K), +(j < K)]); return L; };
const moy = (L, f) => L.reduce((s, x) => s + f(x), 0) / L.length;
const V04 = {
  'capes-04 | Variance d\'une combinaison de deux variables': (q) => {
    const [vx, vy, c] = lire(q.statement, /V\(X\) = #\$, \$V\(Y\) = #\$ et \$\\mathrm\{Cov\}\(X, Y\) = #\$/), k = coefs(grab(q.statement, /Calculer \$V\(([^)]*)\)/)[1], ['X', 'Y']);
    // réalisation : X = s U, Y = (c/s) U + t W avec U, W centrées réduites non corrélées
    const s = Math.sqrt(vx), t = Math.sqrt(vy - c * c / vx); return Math.round(((k[0] * s + k[1] * c / s) ** 2 + (k[1] * t) ** 2) * 1e6) / 1e6;
  },
  'capes-04 | Espérance d\'une fonction de X': (q) => {
    const [xs, ps] = tableau(q.statement), g = grab(q.statement, /Calculer \$E\((.*)\)\$/)[1], f = { 'X^2': (x) => x * x, '(X - 1)^2': (x) => (x - 1) * (x - 1), '|X|': (x) => (x < 0 ? -x : x), 'X^3': (x) => x * x * x }[g], loi = new Map();
    xs.forEach((x, i) => loi.set(f(x), (loi.get(f(x)) || 0) + ps[i])); // loi de g(X)
    return [...loi].reduce((s, [v, p]) => s + v * p, 0);
  },
  'capes-04 | Loi conjointe de deux variables indépendantes': (q) => {
    const [a, b, i, j] = lire(q.statement, /P\(X = 0\) = #\$ et \$P\(Y = 0\) = #\$[\s\S]*?P\(X = #  *\\text\{ et \} Y = #\)/);
    // dénombrement sur 100 cas équiprobables
    let n = 0; for (let u = 0; u < 10; u++) for (let v = 0; v < 10; v++) if (+(u >= Math.round(10 * a)) === i && +(v >= Math.round(10 * b)) === j) n++; return n / 100;
  },
  'capes-04 | Covariance calculée avec une loi conjointe': (q) => {
    const T = tableau(q.statement), ys = T[0], L = []; T.slice(1).forEach((l, x) => l.forEach((p, j) => { for (let k = 0; k < Math.round(20 * p); k++) L.push([x, ys[j]]); }));
    if (L.length !== 20) throw new Error('loi'); const mx = moy(L, (v) => v[0]), my = moy(L, (v) => v[1]); return moy(L, (v) => (v[0] - mx) * (v[1] - my));
  },
  'capes-04 | Prévoir une erreur d\'élève : variance de aX + b': (q) => {
    const c = [...q.statement.matchAll(/V\(X\) = (\d+)\$, donc \$V\((\d+)X \+ (\d+)\) = (\d+)\$/g)].map((m) => m.slice(1).map(Number)), m = grab(q.statement, /pour \$V\((\d+)X \+ (\d+)\)\$, avec \$V\(X\) = (\d+)/).slice(1).map(Number);
    const R = [(v, a, b) => a * v + b, (v, a, b) => a * a * v + b, (v, a) => a * v].filter((f) => c.every(([v, a, b, s]) => f(v, a, b) === s)); return seul(R)(m[2], m[0], m[1]);
  },
  'capes-04 | Covariance de deux tirages sans remise': (q) => { const [N, K] = lire(q.statement, /contient \$#\$ boules, dont \$#\$/), L = deuxTirages(N, K); return frac(moy(L, (v) => v[0] * v[1]) - moy(L, (v) => v[0]) * moy(L, (v) => v[1])); },
  'capes-04 | Critiquer une solution : nombre de succès sans remise': (q) => {
    const [N, K] = lire(q.statement, /contient \$#\$ boules, dont \$#\$/), L = deuxTirages(N, K), e = etapes(q), meme = proche(moy(L, (v) => v[0]), moy(L, (v) => v[1]));
    if (/ne suit pas la même loi/.test(e[0]) === meme) return 1;
    const ind = proche(moy(L, (v) => v[0] * v[1]), moy(L, (v) => v[0]) * moy(L, (v) => v[1]));
    if (/sont indépendantes/.test(e[1]) && !ind) return 2;
    return /V\(X_1\) \+ V\(X_2\)\$/.test(e[2]) && !ind ? 3 : 0;
  },
  'capes-04 | Rectifier une solution : nombre de succès sans remise': (q) => { const [N, K] = lire(q.statement, /contient \$#\$ boules, dont \$#\$/), L = deuxTirages(N, K).map(([a, b]) => a + b), m = moy(L, (s) => s); return frac(moy(L, (s) => (s - m) ** 2)); },
  'capes-04 | Rendre deux variables non corrélées': (q) => {
    const [vx, vy, c] = lire(q.statement, /V\(X\) = #\$, \$V\(Y\) = #\$ et \$\\mathrm\{Cov\}\(X, Y\) = #\$/), v = (a) => vx + 2 * a * c + a * a * vy;
    // la valeur cherchée rend V(X + aY) minimale : sommet de la parabole
    const a = (v(-1) - v(1)) / (2 * (v(1) + v(-1) - 2 * v(0))); return tuple([a, v(a)]);
  },
  'capes-04 | Nombre moyen de cases vides': (q) => {
    const [n, k] = lire(q.statement, /répartit \$#\$ .*? dans \$#\$/); let s = 0; const T = k ** n;
    for (let i = 0; i < T; i++) { const u = new Set(); for (let j = 0, x = i; j < n; j++, x = Math.floor(x / k)) u.add(x % k); s += k - u.size; } return frac(s / T);
  },
  'capes-04 | Hypothèse manquante': (q) => choix(q, [[/V\(X \+ Y\)/, /Cov/], [/E\(XY\) = /, /indépendantes/], [/P\(X \\ge a\)/, /valeurs positives/], [/suivent la même loi de Bernoulli/, /mutuellement/]]),
  'capes-04 | Choisir un contre-exemple': (q) => choix(q, [[/covariance de X et Y est nulle/, /-1 ; 0 ; 1\\\}\$ et \$Y = X\^2/], [/même loi, elles sont égales/, /1 - X/], [/carré de l'espérance/, /-1\$ ou \$1/], [/nombre fini de valeurs/, /géométrique/]]),
  'capes-04 | Variables aléatoires : juger des affirmations': vf([/même si/, /V\(X - Y\)/, /Cov\}\(X, X\)/, /alors \$\\mathrm\{Cov\}/, /\\le \\sigma/, /V\(X\) = 0/], [/pour toutes variables/, /V\(-X\)/, /^Si \$\\mathrm\{Cov\}/, /sigma\(X \+ Y\)/, /\\frac\{1\}\{X\}/, /loi du couple/]),
  'capes-04 | Ordonner une preuve : inégalité de Markov': (q) => ordre(q, [/^On écrit/, /^Tous les termes/, /^Dans la somme restante/, /^La dernière somme/, /^On divise/]),
  'capes-04 | Ordonner une preuve : variance d\'une somme': (q) => ordre(q, [/^On pose/, /^Par linéarité/, /^On développe/, /^On prend/, /^On reconnaît/]),
  'capes-04 | Ordonner une preuve : inégalité de Bienaymé-Tchebychev': (q) => ordre(q, [/^On pose/, /^On applique/, /^Dans cette inégalité/, /^Il reste/, /^Les deux événements/]),
  'capes-04 | Ordonner une preuve : loi faible des grands nombres': (q) => ordre(q, [/^Par linéarité/, /^On calcule aussi/, /^On connaît maintenant/, /^Elle donne/, /^Le réel/])
};

const sc = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0);
const vect = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
const triplet = (s) => s.split(';').map(num);
/** Projeté de x sur Vect(u, v) : on résout les deux équations d'orthogonalité de x - au - bv */
const projete = (x, u, v) => { const [a, b] = resoudre2([[sc(u, u), sc(u, v)], [sc(u, v), sc(v, v)]], [sc(x, u), sc(x, v)]); return x.map((_, i) => a * u[i] + b * v[i]).map((t) => Math.round(t * 1e6) / 1e6 + 0); };
const donneesProj = (q) => { const m = grab(q.statement, /\$u = \(([^)]*)\)\$ et \$v = \(([^)]*)\)\$[\s\S]*?\$x = \(([^)]*)\)\$/); return m.slice(1, 4).map(triplet); };
/** Forme bilinéaire symétrique sur R² écrite avec x_1y_1, (x_1y_2 + x_2y_1), x_2y_2 : [a, b, c] */
const forme = (s) => { const m = grab(s.replace(/\s/g, ''), /=(\d*)x_1y_1([+-])(\d*)\(x_1y_2\+x_2y_1\)\+(\d*|m)x_2y_2/); return [+(m[1] || 1), (m[2] === '-' ? -1 : 1) * (m[3] || 1), m[4] === 'm' ? null : +(m[4] || 1)]; };
const V05 = {
  'capes-05 | Produit scalaire retrouvé avec des normes': (q) => {
    if (/polarisation|x - y\\\|\^2 = /.test(q.statement)) { const [p, m] = lire(q.statement, /\\\|x \+ y\\\|\^2 = #\$ et \$\\\|x - y\\\|\^2 = #/); return seul(essais((s) => p - 2 * s === m + 2 * s, -60, 60)); }
    const [a, b, p] = lire(q.statement, /\\\|x\\\| = #\$, \$\\\|y\\\| = #\$ et \$\\\|x \+ y\\\|\^2 = #/), co = (p - a * a - b * b) / (2 * a * b), y = [b * co, b * Math.sqrt(1 - co * co)]; return Math.round(((a - y[0]) ** 2 + y[1] ** 2) * 1e6) / 1e6; // réalisation dans le plan
  },
  'capes-05 | Coordonnées dans une base orthonormée': (q) => {
    const m = grab(q.statement, /e_1 = \\frac\{1\}\{(\d+)\}\(([^)]*)\)\$ et \$e_2 = \\frac\{1\}\{\d+\}\(([^)]*)\)[\s\S]*?x = \(([^)]*)\)/), n = +m[1], [a, b, x] = m.slice(2, 5).map(triplet);
    return tuple(resoudre2([[a[0] / n, b[0] / n], [a[1] / n, b[1] / n]], x).map((t) => Math.round(t * 1e6) / 1e6 + 0));
  },
  'capes-05 | Orthogonalité pour un autre produit scalaire': (q) => { const [a, b, c] = forme(q.statement), m = grab(q.statement, /u = \(([^)]*)\)\$ et \$v = \(t ; (-?\d+)\)/), u = triplet(m[1]), y = +m[2]; return seul(essais((t) => a * u[0] * t + b * (u[0] * y + u[1] * t) + c * u[1] * y === 0, -80, 80)); },
  'capes-05 | Projeté d\'un vecteur sur un plan': (q) => { const m = grab(q.statement, /équation \$([^$]*) = 0\$, et \$u = \(([^)]*)\)/), n = [...coefs(m[1], ['x', 'y', 'z'])], x = triplet(m[2]), a = vect(n, Math.abs(n[0]) > 0 ? [0, 1, 0] : [1, 0, 0]), b = vect(n, a); return tuple(projete(x, a, b)); },
  'capes-05 | Symétrique d\'un vecteur par rapport à un plan': (q) => { const m = grab(q.statement, /équation \$([^$]*) = 0\$, et \$u = \(([^)]*)\)/), n = [...coefs(m[1], ['x', 'y', 'z'])], x = triplet(m[2]), a = vect(n, Math.abs(n[0]) > 0 ? [0, 1, 0] : [1, 0, 0]), b = vect(n, a), p = projete(x, a, b); return tuple(p.map((t, i) => 2 * t - x[i] + 0)); },
  'capes-05 | Compléter une matrice de rotation': (q) => {
    const m = grab(q.statement, /R = \\frac\{1\}\{(\d+)\}\\begin\{pmatrix\} (.*?) \\end/), N = +m[1], C = m[2].split('\\\\').map((l) => l.split('&').slice(0, 2).map(num)), ok = [];
    for (let x = -N; x <= N; x++) for (let y = -N; y <= N; y++) for (let z = -N; z <= N; z++) if (x * x + y * y + z * z === N * N && [0, 1].every((j) => C[0][j] * x + C[1][j] * y + C[2][j] * z === 0) && det(C.map((l, i) => [...l, [x, y, z][i]])) === N ** 3) ok.push([x, y, z]);
    return tuple(seul(ok));
  },
  'capes-05 | Angle d\'une rotation de l\'espace': (q) => {
    const N = +grab(q.statement, /R = \\frac\{1\}\{(\d+)\}/)[1], M = matrices(q.statement)[0].map((l) => l.map((x) => x / N)), I = (l) => l.map((r, i) => r.map((x, j) => x - (i === j))), D = I(M);
    // axe : produit vectoriel de deux lignes de R - I ; puis angle d'un vecteur orthogonal avec son image
    const ax = [[0, 1], [0, 2], [1, 2]].map(([i, j]) => vect(D[i], D[j])).sort((u, v) => sc(v, v) - sc(u, u))[0], u = vect(ax, Math.abs(ax[0]) > 1e-9 ? [0, 1, 0] : [1, 0, 0]);
    return frac(sc(u, produit(M, u.map((x) => [x])).map((x) => x[0])) / sc(u, u));
  },
  'capes-05 | Condition pour avoir un produit scalaire': (q) => { const [a, b] = forme(q.statement); let m = -5; const pos = () => { for (let k = 0; k < 40000; k++) { const t = Math.PI * k / 40000, x = Math.cos(t), y = Math.sin(t); if (a * x * x + 2 * b * x * y + m * y * y <= 1e-9) return false; } return true; }; for (;; m++) { if (a * m - b * b <= 0) continue; if (!pos()) throw new Error('forme non positive'); return m; } },
  'capes-05 | Composée de deux réflexions': (q) => {
    const m = grab(q.statement, /d'équation \$([^$]*) = 0\$ et \$Q\$ le plan d'équation \$([^$]*) = 0\$/), S = (n) => [0, 1, 2].map((i) => [0, 1, 2].map((j) => (i === j) - 2 * n[i] * n[j] / sc(n, n))), R = produit(S([...coefs(m[2], ['x', 'y', 'z'])]), S([...coefs(m[1], ['x', 'y', 'z'])]));
    return frac((R[0][0] + R[1][1] + R[2][2] - 1) / 2);
  },
  'capes-05 | Centre d\'une rotation du plan': (q) => { const m = grab(q.statement, /x' = ([^$]*)\$ et \$y' = ([^$]*)\$/), a = coefs(m[1], ['x', 'y']), b = coefs(m[2], ['x', 'y']), ok = []; for (let x = -12; x <= 12; x++) for (let y = -12; y <= 12; y++) if (a[0] * x + a[1] * y + a.cst === x && b[0] * x + b[1] * y + b.cst === y) ok.push([x, y]); return tuple(seul(ok)); },
  'capes-05 | Critiquer une solution : projection orthogonale': (q) => {
    const [u, v, x] = donneesProj(q), e = etapes(q), k = coefs('v' + grab(e[0], /w = v ([^$]*)\$/)[1], ['v', 'u'])[1], w = v.map((t, i) => t + k * u[i]), dit = triplet(grab(e[1], /w = \(([^)]*)\)/)[1]);
    if (sc(u, w) !== 0) return 1;
    if (w.some((t, i) => t !== dit[i]) || (/orthonormée/.test(e[1]) && (sc(u, u) !== 1 || sc(w, w) !== 1))) return 2;
    return /\\rangle\}\{\\\|v/.test(e[2]) && sc(u, v) !== 0 ? 3 : 0;
  },
  'capes-05 | Rectifier une solution : projection orthogonale': (q) => { const [u, v, x] = donneesProj(q); return tuple(projete(x, u, v)); },
  'capes-05 | Hypothèse manquante': (q) => choix(q, [[/famille orthogonale/, /n'est nul/], [/oplus/, /\$F\$ est de dimension finie/], [/A\^\{\\top\}A = I/, /\\det A = 1\$/], [/forme bilinéaire/, /seulement si/]]),
  'capes-05 | Espaces euclidiens : juger des affirmations': vf([/^Si \$\\\|x \+ y/, /colinéaires/, /\\dim F/, /^Si \$\\\|x\\\| = /, /\*\*tout\*\*/, /conserve les normes/], [/\\\|y\\\|\$ pour tous vecteurs \$x\$ et \$y\$\.(?<=\\,\\\|y\\\|\$ pour tous vecteurs \$x\$ et \$y\$\.)/, /^\$\\\|x \+ y\\\| = /, /\*\*un\*\*/, /déterminant/, /isométrie/, /famille orthogonale/]),
  'capes-05 | Ordonner une preuve : inégalité de Cauchy-Schwarz': (q) => ordre(q, [/^Pour tout réel/, /^On développe/, /^Comme/, /^Son discriminant/, /^On divise/]),
  'capes-05 | Ordonner une preuve : une famille orthogonale est libre': (q) => ordre(q, [/^Soit/, /^On fixe/, /^La famille/, /^Comme/, /^L'indice/]),
  'capes-05 | Ordonner une preuve : le projeté orthogonal est le point le plus proche': (q) => ordre(q, [/^Soit/, /^Dans cette somme/, /^Ces deux vecteurs/, /^Le dernier carré/, /^On passe/])
};

const V06 = {
  'capes-06 | Intégrale lue sur un graphique': (q) => {
    const P = [...grab(q.statement, /joint les points ([^"]*)\./)[1].matchAll(/\((-?\d+) ; (-?\d+)\)/g)].map((m) => [+m[1], +m[2]]); if (P.length !== 6) throw new Error('points');
    let s = 0; for (let k = 0; k < 5000; k++) { const x = (k + 0.5) / 1000, i = Math.floor(x); s += (P[i][1] + (x - i) * (P[i + 1][1] - P[i][1])) / 1000; } return Math.round(s * 1e6) / 1e6;
  },
  'capes-06 | Valeur moyenne d\'une fonction': (q) => { const m = grab(q.statement, /f\(t\) = ([^$]*)\$\.[\s\S]*?\[0 ; (\d+)\]/), c = coefs(m[1], ['t^2', 't']); return Math.round(simpson((t) => c[0] * t * t + c[1] * t + c.cst, 0, +m[2]) / m[2] * 1e6) / 1e6; },
  'capes-06 | Intégrale avec changement de variable': (q) => { const m = grab(q.statement, /\\int_0\^\{\\,(\d)\} (\d*)t\\,(?:\(t\^2 \+ (\d)\)|\\left\(t\^2\\right\))\^(\d)/); return Math.round(simpson((t) => (m[2] || 1) * t * (t * t + +(m[3] || 0)) ** m[4], 0, +m[1], 20000) * 120) / 120; },
  'capes-06 | Intégration par parties avec une exponentielle': (q) => {
    const m = grab(q.statement, /\\int_0\^\{\\,1\} \(?([^)e]*?)\)?e\^\{t\}/), c = coefs(m[1], ['t']), I = simpson((t) => (c[0] * t + c.cst) * Math.exp(t), 0, 1), ok = [];
    for (let x = -15; x <= 15; x++) for (let y = -15; y <= 15; y++) if (Math.abs(x * Math.E + y - I) < 1e-9) ok.push([x, y]); return tuple(seul(ok));
  },
  'capes-06 | Dériver une intégrale par rapport à ses bornes': (q) => {
    const m = grab(q.statement, /\\int_\{(\d)x\}\^\{x\^2\} \\frac\{1\}\{1 \+ t(\^2)?\}[\s\S]*?F'\((\d)\)/), f = (t) => 1 / (1 + (m[2] ? t * t : t)), F = (x) => simpson(f, m[1] * x, x * x, 4000), x = +m[3], h = 1e-3, d = (8 * (F(x + h) - F(x - h)) - (F(x + 2 * h) - F(x - 2 * h))) / (12 * h);
    return d;
  },
  'capes-06 | Prévoir une erreur d\'élève : intégrale d\'un produit': (q) => {
    const e = (s) => (s === undefined ? 1 : +s), L = [...q.statement.matchAll(/\\int_0\^\{\\,1\} t(?:\^(\d))? \\times t(?:\^(\d))?\\,\\mathrm\{d\}t(?: = \\frac\{1\}\{(\d+)\})?/g)].map((m) => [e(m[1]), e(m[2]), m[3]]);
    const R = [(a, b) => (a + 1) * (b + 1), (a, b) => a + b + 1, (a, b) => a * b + 1, (a, b) => a + b + 2].filter((f) => L.slice(0, 2).every(([a, b, r]) => f(a, b) === +r)); return `1/${seul(R)(L[2][0], L[2][1])}`;
  },
  'capes-06 | Critiquer une solution : intégrale qui traverse une singularité': (q) => {
    const m = grab(q.statement, /\\int_\{(-?\d+)\}\^\{\\,(-?\d+)\} \\frac\{\d+\}\{(?:t|\(t ([+-]) (\d+)\))\^2\}/), c = m[4] ? (m[3] === '-' ? 1 : -1) * m[4] : 0; if (!(c > +m[1] && c < +m[2])) throw new Error('pas de singularité'); return fausse(q, /^Donc \$I = F/);
  },
  'capes-06 | Critiquer une solution : intégrale sur un intervalle non borné': (q) => { const e = etapes(q); return /tend vers \$0\$ en \$\+\\infty\$, donc/.test(e[0]) ? 1 : /linéarité/.test(e[1]) ? 2 : /tend vers \$\+\\infty\$/.test(e[2]) ? 3 : 0; },
  'capes-06 | Rectifier une solution : intégrale sur un intervalle non borné': (q) => {
    const m = grab(q.statement, /\\frac\{(\d+)\}\{t \+ (\d+)\} - \\frac\{\d+\}\{t \+ (\d+)\}/), [a, p, r] = m.slice(1).map(Number), f = (u) => { const t = u / (1 - u); return u >= 1 ? a * (r - p) : a * (r - p) / ((t + p) * (t + r)) / (1 - u) ** 2; }; // t = u/(1-u)
    return Math.exp(simpson(f, 0, 1, 4000) / a);
  },
  'capes-06 | Limite d\'une suite d\'intégrales': (q) => {
    const m = grab(q.statement, /t\^n\\,\\frac\{([^}]*)\}\{([^}]*)\}/), a = coefs(m[1], ['t']), b = coefs(m[2], ['t']), I = (n) => simpson((s) => { const t = 1 - s ** 2; return n * t ** n * (a[0] * t + a.cst) / (b[0] * t + b.cst) * 2 * s; }, 0, 1, 40000);
    const u = I(1000), v = I(2000), w = I(4000), x = (8 * w - 6 * v + u) / 3; // extrapolation en 1/n
    return x;
  },
  'capes-06 | Convergence selon un paramètre': (q) => {
    const m = grab(q.statement, /\{t\^\{(\d*)\\alpha\}\(1 \+ t(?:\^\{(\d+)\})?\)\}/), s = +(m[1] || 1), b = +(m[2] || 1), f = (al) => (t) => 1 / (t ** (s * al) * (1 + t ** b));
    // l'intégrale converge si les tranches [10^k ; 10^(k+1)] décroissent des deux côtés
    const conv = (al) => { const tr = (k) => f(al)(10 ** k) * 10 ** k; return tr(-13) < tr(-12) * (1 - 1e-9) && tr(13) < tr(12) * (1 - 1e-9); }, L = essais((i) => conv(i / 60), -900, 200);
    return `]${frac(Math.round(L[0] - 1) / 60)} ; ${frac(Math.round(L[L.length - 1] + 1) / 60)}[`;
  },
  'capes-06 | Majorer le reste d\'une série par une intégrale': (q) => {
    const m = grab(q.statement, /\\frac\{(\d+)\}\{n\^(\d)\}[\s\S]*?égal à \$\\frac\{1\}\{([\d\\,]+)\}/), M = +m[1], p = +m[2], T = num(m[3]), maj = (N) => simpson((u) => M * u ** (p - 2) / N ** (p - 1), 0, 1, 10); // t = N/u
    let N = 1; while (maj(N) > 1 / T + 1e-12) N++; return N;
  },
  'capes-06 | Hypothèse manquante': (q) => choix(q, [[/= 0\$\.\n/, /^\$f\$ est continue\.$/], [/f \\le g/, /^\$f\$ est positive/], [/On pose \$F/, /continue/], [/même nature/, /décroissante/]]),
  'capes-06 | Choisir un contre-exemple': (q) => choix(q, [[/f tend vers 0/, /^\$f\(t\) = \\frac\{1\}\{1 \+ t\}\$$/], [/est nulle, alors/, /= t\$ sur \$\[-1/], [/d'un produit/, /g\(t\) = t\$ sur \$\[0 ; 1\]\$$(?<=^\$f\(t\) = g\(t\) = t\$ sur \$\[0 ; 1\]\$)/], [/au sens de Riemann/, /= -1\$ sinon$(?<=rationnel, .*)/]]),
  'capes-06 | Intégration : juger des affirmations': vf([/\\left\|/, /a une primitive/, /\\sqrt/, /\|f\(t\)\|\\,\\mathrm\{d\}t\$ converge/, /Il existe/, /impaire/], [/\\ge 0\$, alors/, /\{t\}\$ converge/, /\\to 0\$ en/, /t\^2\}/, /g\(t\)/, /croissante/]),
  'capes-06 | Ordonner une preuve : théorème fondamental de l\'analyse': (q) => ordre(q, [/^Soit \$\\varepsilon/, /^Soit \$h/, /^On retranche/, /^Entre/, /^Le taux/]),
  'capes-06 | Ordonner une preuve : fonction continue, positive, d\'intégrale nulle': (q) => ordre(q, [/^On raisonne/, /^Par continuité/, /^On intègre/, /^Comme \$f/, /^C'est contraire/]),
  'capes-06 | Ordonner une preuve : comparaison entre une série et une intégrale': (q) => ordre(q, [/^Soit \$n/, /^On intègre/, /^On ajoute/, /^Comme \$f/, /^Les sommes/])
};

/** Permutation de {1…9} donnée par un produit de cycles, appliqués de droite à gauche */
const cyclesDe = (s) => [...s.matchAll(/\((\d(?:\\ \d)*)\)/g)].map((m) => m[1].split('\\ ').map(Number));
const perm = (C) => (x) => C.reduceRight((y, c) => { const i = c.indexOf(y); return i < 0 ? y : c[(i + 1) % c.length]; }, x);
const NEUF = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const ordrePerm = (f) => { let k = 1, l = NEUF.map(f); while (l.some((x, i) => x !== i + 1)) { l = l.map(f); k++; } return k; };
const sgn = (f) => { let n = 0; for (const a of NEUF) for (const b of NEUF) if (a < b && f(a) > f(b)) n++; return n % 2 ? -1 : 1; };
/** Ordre de k dans (Z/nZ, +) par additions successives */
const ordAdd = (k, n) => { let s = k % n, o = 1; while (s) { s = (s + k) % n; o++; } return o; };
const V07 = {
  'capes-07 | Ordre d\'une puissance': (q) => { const [k, m] = lire(q.statement, /d'ordre \$#\$\.[\s\S]*?x\^\{#\}/); return ordAdd(m, k); },
  'capes-07 | Grande puissance d\'un cycle': (q) => { const C = cyclesDe(grab(q.statement, /sigma = ([^$]*)\$/)[1]), m = grab(q.statement, /sigma\^\{(\d+)\}\((\d)\)/), f = perm(C); let x = +m[2]; for (let i = 0; i < +m[1]; i++) x = f(x); return x; },
  'capes-07 | Décomposer en transpositions': (q) => {
    const C = cyclesDe(grab(q.statement, /sigma = ([^$]*)\$/)[1]), T = C.flatMap((c) => c.slice(1).map((x, i) => [c[i], x])), f = perm(C), g = perm(T);
    if (NEUF.some((x) => f(x) !== g(x)) || new Set(C.flat()).size !== C.flat().length) throw new Error('décomposition'); return T.length;
  },
  'capes-07 | Résoudre une équation dans un groupe': (q) => { const n = +grab(q.statement, /mathbb\{Z\}\/(\d+)/)[1], m = grab(q.statement, /vérifie \$\\overline\{(\d+)\} \\times \\overline\{x\} = \\overline\{(\d+)\}/); return seul(essais((x) => pgcd(x, n) === 1 && (m[1] * x - m[2]) % n === 0, 1, n - 1)); },
  'capes-07 | Nombre d\'éléments d\'ordre donné': (q) => { const [n, d] = lire(q.statement, /mathbb\{Z\}\/#\\mathbb[\s\S]*?d'ordre \$#\$/); return essais((k) => ordAdd(k, n) === d, 0, n - 1).length; },
  'capes-07 | Critiquer une solution : ordre et signature d\'un produit de cycles': (q) => {
    const C = cyclesDe(grab(q.statement, /soit \$\\sigma = ([^$]*)\$/)[1]), f = perm(C), e = etapes(q);
    if (/\(-1\)\^p\$/.test(e[1])) return 2; // faux pour une transposition : (-1)^2 = 1
    if (num(grab(e[1], /= (-?1)\$/)[1]) !== sgn(f)) return 2;
    const d = grab(e[3], /(?:est|=) \$?(\d+)\$/)[1]; return +d === ordrePerm(f) ? 0 : 3;
  },
  'capes-07 | Rectifier une solution : ordre et signature d\'un produit de cycles': (q) => ordrePerm(perm(cyclesDe(grab(q.statement, /soit \$\\sigma = ([^$]*)\$/)[1]))),
  'capes-07 | Nombre de morphismes entre groupes cycliques': (q) => { const [n, m] = lire(q.statement, /mathbb\{Z\}\/#\\mathbb\{Z\}, \+\)\$ dans \$\(\\mathbb\{Z\}\/#/); return essais((a) => { for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) if ((a * x + a * y - a * ((x + y) % n)) % m) return false; return true; }, 0, m - 1).length; },
  'capes-07 | Nombre de sous-groupes d\'un groupe cyclique': (q) => { const n = +grab(q.statement, /d'ordre \$(\d+)\$/)[1], S = new Set(); for (let k = 0; k < n; k++) { const H = new Set(); let s = 0; do { H.add(s); s = (s + k) % n; } while (s); S.add([...H].sort((a, b) => a - b).join()); } return S.size; },
  'capes-07 | Ordre retrouvé à partir de deux puissances': (q) => { const m = grab(q.statement, /x\^\{(\d+)\}\$ est d'ordre \$(\d+)\$ et que \$x\^\{(\d+)\}\$ est d'ordre \$(\d+)/).slice(1).map(Number); return seul(essais((n) => ordAdd(m[0], n) === m[1] && ordAdd(m[2], n) === m[3], 1, 300)); },
  'capes-07 | Compter des colliers à rotation près': (q) => {
    const [p, k] = lire(q.statement, /formé de \$#\$ perles[\s\S]*?parmi \$#\$/), S = new Set();
    for (let i = 0; i < k ** p; i++) { const s = i.toString(k).padStart(p, '0'); let min = s; for (let j = 1; j < p; j++) { const t = s.slice(j) + s.slice(0, j); if (t < min) min = t; } S.add(min); } return S.size;
  },
  'capes-07 | Hypothèse manquante': (q) => choix(q, [[/\(xy\)\^n/, /commutent/], [/stable par la loi/, /est finie/], [/d'ordres \$m\$/, /premiers entre eux/], [/Pour tout diviseur/, /cyclique/]]),
  'capes-07 | Choisir un contre-exemple': (q) => choix(q, [[/quatre éléments/, /2\\mathbb\{Z\} \\times/], [/sous-groupes stricts/, /S\}_3/], [/ordre 2 ou 1/, /^\$\(1\\ 2\)\$ et \$\(2\\ 3\)/], [/réunion/, /^\$2\\mathbb\{Z\}\$ et \$3/]]),
  'capes-07 | Groupes : juger des affirmations': vf([/x\^n = e/, /premier/, /^\$x\$ et \$x/, /^\$\(xy\)\^\{-1\}/, /intersection/, /^\$xy\$ et \$yx/], [/^Si \$d\$/, /au plus/, /\(xy\)\^2/, /ppcm/, /longueur \$4/, /xy \\in H/]),
  'capes-07 | Ordonner une preuve : noyau et injectivité': (q) => ordre(q, [/^Soit/, /^On multiplie/, /^Comme/, /^Cela signifie/, /^Donc/]),
  'capes-07 | Ordonner une preuve : théorème de Lagrange': (q) => ordre(q, [/^On définit/, /^La classe/, /^L'application/, /^Les classes/, /^Cette dernière/]),
  'capes-07 | Ordonner une preuve : sous-groupes de Z': (q) => ordre(q, [/^\$H\$ contient/, /^Tous les multiples/, /^Pour l'inclusion/, /^Alors/, /^Or/]),
  'capes-07 | Ordonner une preuve : signature d\'une transposition': (q) => ordre(q, [/^On choisit/, /^On vérifie/, /^On applique/, /^Dans/, /^Il reste/])
};

module.exports = Object.assign({}, V01, V02, V03, V04, V05, V06, V07);
