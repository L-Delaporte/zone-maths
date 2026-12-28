'use strict';
/** TG2 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (essais, points du plan, minimum cherché pas à pas). */
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const frac = (x) => { for (let d = 1; d < 200; d++) { const n = Math.round(x * d); if (Math.abs(x * d - n) < 1e-7) return d / pgcd(n, d) === 1 ? String(n / pgcd(n, d) || 0) : `${n / pgcd(n, d)}/${d / pgcd(n, d)}`; } throw new Error(`pas une fraction simple : ${x}`); };
const trio = (v) => `(${v.map((x) => frac(Math.abs(x) < 1e-9 ? 0 : x)).join(';')})`;
const propre = (s) => s.replace(/<[^>]*>/g, ' ');
/** Terme d'une expression : valeur de « 3x - 2y + 5 », « 4 - 2t », avec les valeurs données */
const evalue = (e, val) => e.replace(/−/g, '-').replace(/\s/g, '').match(/[+-]?[^+-]+/g).reduce((s, x) => {
  const m = x.match(/^([+-]?)(\d*)([a-z]?)$/);
  if (!m) throw new Error(`terme non lu : ${x}`);
  return s + (m[1] === '-' ? -1 : 1) * (m[2] === '' ? 1 : +m[2]) * (m[3] === '' ? 1 : val[m[3]]);
}, 0);
/** Plans d'un texte : fonctions (x, y, z) -> premier membre */
const plans = (s) => [...propre(s).matchAll(/([-+\d xyz]*[xyz][-+\d xyz]*) = 0/g)].map((m) => ([x, y, z]) => evalue(m[1], { x, y, z }));
const systemes = (s) => [...s.matchAll(/\\begin\{cases\}([\s\S]*?)\\end\{cases\}/g)].map((m) => { const l = m[1].split('\\\\').map((e) => e.split('=')[1]); return (t) => l.map((e) => evalue(e, { t, s: t })); });
const xyz = (s, n) => s.match(new RegExp(`${n}\\(([^()]*?)\\)`))[1].split(';').map((x) => Number(x.trim()));
const moins = (a, b) => a.map((x, i) => x - b[i]), dist = (a, b) => Math.hypot(...moins(a, b));
const O = [0, 0, 0], E = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
const dot = (a, b) => (dist(a, O) ** 2 + dist(b, O) ** 2 - dist(a, b) ** 2) / 2; // par les longueurs
const rang = (M) => { const A = M.map((l) => [...l]); let r = 0; for (let c = 0; c < 3; c++) { const p = A.findIndex((l, i) => i >= r && Math.abs(l[c]) > 1e-9); if (p < 0) continue; [A[r], A[p]] = [A[p], A[r]]; for (let i = r + 1; i < A.length; i++) { const k = A[i][c] / A[r][c]; A[i] = A[i].map((x, j) => x - k * A[r][j]); } r++; } return r; };
const seul = (L) => { if (L.length !== 1) throw new Error(`${L.length} solutions`); return L[0]; };
/** Trois points non alignés d'un plan, trouvés par essais */
const dansPlan = (p) => { const L = []; for (let x = -9; x <= 9; x++) for (let y = -9; y <= 9; y++) for (let z = -9; z <= 9; z++) if (Math.abs(p([x, y, z])) < 1e-9 && (L.length < 2 || L.length < 3 && rang([moins(L[1], L[0]), moins([x, y, z], L[0])]) === 2)) L.push([x, y, z]); return L; };
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1];
const choix = (q, re) => q.options.map((t) => re.test(t));
/** Projeté orthogonal : on descend la distance dans le plan, par trois points du plan */
const projete = (p, M) => {
  const g = E.map((e) => p(e) - p(O)), f = (k) => p(M.map((x, i) => x + k * g[i])); // f est affine en k : deux valeurs donnent son zéro
  const k = -f(0) / (f(1) - f(0)); return M.map((x, i) => x + k * g[i]);
};

module.exports = {
  'Droites orthogonales dans un cube': (q) => {
    const K = label(q).match(/Cube ([A-Z]{8})/)[1], P = {}; K.split('').forEach((k, i) => { P[k] = [[0, 0], [1, 0], [1, 1], [0, 1]][i % 4].concat(i > 3 ? 1 : 0); });
    const w = (a, b) => moins(P[b], P[a]), [, a, b] = label(q).match(/droite \(([A-Z])([A-Z])\) est tracée/);
    return q.options.map((t) => { const [, c, d] = t.match(/\(([A-Z])([A-Z])\)/); return Math.abs(dot(w(a, b), w(c, d))) < 1e-9; });
  },
  // un vecteur du plan mène d'un point du plan à un autre ; un vecteur normal est orthogonal à deux directions du plan
  'Vecteur normal ou vecteur du plan ?': (q) => {
    const [p] = plans(q.statement), w = xyz(q.statement, 'w\\}'), g = E.map((e) => p(e) - p(O));
    return choix(q, Math.abs(p(w) - p(O)) < 1e-9 ? /dirige une droite/ : rang([w, g]) === 1 ? /est normal/ : /Ni l/);
  },
  'Produit scalaire et angle de deux vecteurs': (q) => {
    const s = q.statement, N = [...s.matchAll(/\\\| = (\d+)(\\sqrt\{3\})?/g)].map((m) => m[1] * (m[2] ? Math.sqrt(3) : 1)), z = s.match(/mesure \$(\d+)\^/);
    const p = (a) => N[0] * N[1] * Math.cos(a * Math.PI / 180);
    if (z) return frac(p(+z[1]));
    const v = Number(s.match(/vec\{v\} = (-?\d+)\$/)[1]); let a = 0; while (Math.abs(p(a) - v) > 1e-6) { a++; if (a > 180) throw new Error('angle non entier'); } return a;
  },
  'Un plan et les axes du repère': (q) => {
    const [p] = plans(q.statement), libres = [0, 1, 2].filter((i) => p(E[i]) === p(O)), ax = (i) => `\\(O${'xyz'[i]}\\)`;
    return libres.length === 1 ? choix(q, new RegExp(`plan parallèle à l'axe .*${ax(libres[0])}`)) : choix(q, new RegExp(`plan orthogonal à l'axe .*${ax([0, 1, 2].find((i) => !libres.includes(i)))}`));
  },
  'Deux équations d\'un même plan': (q) => {
    const [p] = plans(q.statement), g = E.map((e) => p(e) - p(O)), n2 = g.reduce((s, x) => s + x * x, 0), A = g.map((x) => -p(O) * x / n2), D = [[g[1], -g[0], 0], [0, g[2], -g[1]]], pts = [A, ...D.map((d) => A.map((x, i) => x + d[i]))];
    return q.options.map((t) => { const [r] = plans(t); return pts.every((X) => Math.abs(r(X)) < 1e-9); });
  },
  'Vecteur normal à un plan défini par trois points': (q) => {
    const [A, B, D] = ['A', 'B', 'C'].map((k) => xyz(q.statement, k));
    return q.options.map((t) => { const n = t.match(/\(([^()]*)\)/)[1].split(';').map(Number), M = A.map((x, i) => x + n[i]); return [B, D].every((X) => Math.abs(dist(M, X) ** 2 - dist(M, A) ** 2 - dist(A, X) ** 2) < 1e-6); });
  },
  'Quel test répond à la question ?': (q) => {
    const s = q.statement, dirs = systemes(s).map((f) => moins(f(1), f(0))), nor = plans(s.replace(/\\begin\{cases\}[\s\S]*?\\end\{cases\}/g, '')).map((p) => E.map((e) => p(e) - p(O))), W = [...dirs, ...nor];
    const nul = dirs.length === 1 ? /\*\*parallèle/.test(s) : /\*\*(perpendiculaires|orthogonales)/.test(s);
    return q.options.map((t) => { const v = [...t.matchAll(/\(([^()]*)\)/g)].map((m) => m[1].split(';').map(Number)); return /nul/.test(t) === nul && v.length === 2 && v.every((x, i) => String(x) === String(W[i].map((y) => y || 0))); });
  },
  'Orthogonalité : démêler le vrai du faux': (q, o) => o.multi(q, [[/peuvent n'avoir aucun/, true], [/ont toujours un point commun/, false], [/^Deux droites orthogonales à une même droite/, false], [/^Deux plans orthogonaux/, true], [/^Deux droites orthogonales à un même plan/, true], [/à un même troisième/, false], [/deux droites sécantes/, true], [/deux droites parallèles/, false], [/à une droite d'un plan/, false], [/une infinité de vecteurs/, true], [/= 0\$, alors/, false], [/sont colinéaires, alors/, true], [/aucun autre point/, true], [/^Tout plan passant par le milieu/, false], [/^Tout point/, true]]),
  'Angle entre deux câbles': (q) => { const s = propre(q.statement), [S, A, B] = ['S', 'A', 'B'].map((k) => xyz(s, k)), [a, b, c] = [dist(S, A), dist(S, B), dist(A, B)]; return Math.round(Math.acos((a * a + b * b - c * c) / (2 * a * b)) * 180 / Math.PI); },
  'Démonstration du cours à reconstituer': (q, o) => {
    const s = q.statement;
    if (/le plus proche de \$M\$/.test(s)) return o.ordre(q, [/^Soit \$N\$/, /^Or /, /^Grâce à ce produit/, /^Dans cette somme/, /^On prend les racines/]);
    if (/son équation est/.test(s)) return o.ordre(q, [/^Soit \$M\(/, /si et seulement si ce vecteur/, /^Avec les coordonnées/, /^On développe/, /^On regroupe/]);
    if (/deux droites sécantes/.test(s)) return o.ordre(q, [/^Soit \$\\vec\{w\}/, /^On remplace/, /^Dans cette somme/, /^Donc/, /^Cette droite était/]);
    return o.ordre(q, [/^Deux longueurs/, /^On factorise/, /^Le premier facteur/, /^En remplaçant ces/, /^Cette dernière/]);
  },
  'Compléter un vecteur normal': (q) => {
    const s = q.statement, u = xyz(s, 'u\\}'), v = xyz(s, 'v\\}'), c = Number(s.match(/a ; b ; (-?\d+)\)/)[1]), L = [];
    for (let a = -20; a <= 20; a++) for (let b = -20; b <= 20; b++) if ([u, v].every((w) => a * w[0] + b * w[1] + c * w[2] === 0)) L.push([a, b]);
    return `(${seul(L).join(';')})`;
  },
  // on regarde la distance seconde par seconde
  'Un drone au plus près d\'une antenne': (q) => {
    const [f] = systemes(q.statement), M = xyz(q.statement, 'M'), D = (t) => dist(f(t), M); let t = 0; while (D(t + 1) < D(t)) t++;
    if (D(t + 0.001) < D(t) || D(t - 0.001) < D(t)) throw new Error('minimum hors des secondes entières');
    for (let i = 0; i <= 2 * t; i++) if (f(i)[2] < 8) throw new Error('drone trop bas');
    return t;
  },
  'Volume d\'un tétraèdre': (q) => {
    const s = q.statement, [A, B, D, S] = ['A', 'B', 'C', 'S'].map((k) => xyz(s, k)), [p] = plans(s), [u, v, w] = [B, D, S].map((X) => moins(X, A));
    if ([A, B, D].some((X) => p(X) !== 0) || Math.abs(dot(u, v)) > 1e-9) throw new Error('données incohérentes');
    return frac(Math.abs(u[0] * (v[1] * w[2] - v[2] * w[1]) - u[1] * (v[0] * w[2] - v[2] * w[0]) + u[2] * (v[0] * w[1] - v[1] * w[0])) / 6);
  },
  // le symétrique est à la même distance de trois points du plan, et de l'autre côté
  'Le reflet d\'une lampe': (q) => {
    const s = propre(q.statement), [p] = plans(s), M = xyz(s, 'M'), H = projete(p, M), R = H.map((x, i) => 2 * x - M[i]);
    dansPlan(p).forEach((X) => { if (Math.abs(dist(X, M) - dist(X, R)) > 1e-9) throw new Error('pas à égale distance'); });
    if (Math.abs(p(R) + p(M)) > 1e-9) throw new Error('même côté'); return trio(R);
  },
  'À égale distance de deux balises': (q) => { const s = q.statement, [f] = systemes(s), A = xyz(s, 'A'), B = xyz(s, 'B'), L = []; for (let t = -30; t <= 30; t++) if (Math.abs(dist(f(t), A) - dist(f(t), B)) < 1e-9) L.push(t); return trio(f(seul(L))); },
  'Régler un paramètre': (q) => {
    const s = q.statement, ab = (s.match(/\(m ([+-]) (\d+)\)y/) || s.match(/m ([+-]) (\d+) ;/)), a = (ab[1] === '-' ? -1 : 1) * ab[2], coef = (x) => (/^\s*[+-]\s*$/.test(x) ? Number(`${x.trim()}1`) : Number(x.replace(/\s/g, '')));
    const u = s.match(/u\}\(1 ; m ; (-?\d+)\)/), b = u ? +u[1] : coef(s.match(/x \+ my ([+-] \d*)z/)[1]), v = s.match(/ ; (-?\d+)\)\$\. Pour/), e = !/\)y/.test(s) ? +v[1] : coef(s.match(/\)y ([+-] \d*)z/)[1]), L = [];
    for (let m = -30; m <= 30; m++) if (m + m * (m + a) + b * e === 0) L.push(m);
    if (L.length !== 2) throw new Error('il faut deux valeurs'); return Math.max(...L);
  },
  // le programme est exécuté à la main sur un point, puis comparé à chaque objet géométrique
  'Que renvoie ce programme ?': (q) => {
    const s = q.statement, n = s.match(/n = \[([^\]]*)\]/)[1].split(',').map(Number), M = [2, 7, -3], ecart = /M\[i\] - n\[i\]/.test(s); let S = Number(s.match(/ s = (-?\d+)\n/)[1]), c = 0;
    for (let i = 0; i < 3; i++) { S = ecart ? S + (M[i] - n[i]) ** 2 : S + n[i] * M[i]; c += n[i] ** 2; }
    const [p] = plans(s.split('```')[0]), H = projete(p, M), k = /k = -2 \*/.test(s) ? -2 * S / c : -S / c, f = /\+ 2 \* k/.test(s) ? 2 : 1;
    const r = /return \[/.test(s) ? M.map((x, i) => x + f * k * n[i]) : /== 0/.test(s) ? 'test' : /return sqrt/.test(s) ? Math.sqrt(S) : /abs\(k\)/.test(s) ? Math.abs(k) * Math.sqrt(c) : Math.abs(S) / Math.sqrt(c);
    const pres = (a, b) => Math.abs(a - b) < 1e-9;
    if (r === 'test') return choix(q, /booléen/);
    if (Array.isArray(r)) return choix(q, dist(r, H) < 1e-9 ? /projeté/ : dist(r, H.map((x, i) => 2 * x - M[i])) < 1e-9 ? /symétrique/ : /aucun/);
    return choix(q, pres(r, dist(M, H)) ? /distance du point/ : pres(r, dist(M, n)) ? /distance de .*au point/ : /aucun/);
  }
};
