'use strict';
/**
 * Recalcul indépendant des familles de js/complementsSanteB.js (appelé par test_complements_sup.js).
 * Clé « chapitre | titre ». Chaque fonction relit l'énoncé et retrouve la réponse par une autre voie ; outils communs : sup_tools.js.
 */
const { grab, multi, ordre, simpson, pgcd } = require('./sup_tools');

/** Tous les nombres d'un texte, dans l'ordre (LaTeX compris ; figure et italique de consigne retirées) */
const nums = (s) => (String(s).replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/(\d)\\,(?=\d{3})/g, '$1').replace(/\{,\}/g, '.').replace(/(\d),(\d)/g, '$1.$2').match(/(?<![\d\w}])-?\d+(?:\.\d+)?/g) || []).map(Number);
/** Arrondi usuel */
const arr = (x, d = 0) => Math.sign(x) * Math.round(Math.abs(x) * 10 ** d + 1e-7) / 10 ** d;
/** La valeur écrite v est-elle l'arrondi (au nombre de décimales affiché, au moins un chiffre) de x ? */
const vaut = (v, x) => { const d = (String(v).split('.')[1] || '').length; return Math.abs(v - arr(x, d)) < 1e-9 * Math.max(1, Math.abs(x)); };
/** Dernier nombre d'un texte */
const dernier = (t) => { const l = nums(t); return l[l.length - 1]; };
/** Texte des lignes numérotées d'un « Trouver l'erreur » */
const lignes = (q) => [...q.statement.matchAll(/\*\*Ligne \d\*\* : ([^\n]+)/g)].map((m) => m[1]);
/** Rang de la première ligne dont le dernier nombre n'est pas la valeur attendue : exacte, ou [valeur, nombre de décimales] */
const fausse = (q, attendu) => { const l = lignes(q); if (l.length !== attendu.length) throw new Error('nombre de lignes'); const k = l.findIndex((t, i) => !proche(dernier(t), Array.isArray(attendu[i]) ? arr(...attendu[i]) : attendu[i], 1e-6)); if (k < 0) throw new Error('aucune erreur'); return k + 1; };
/** Description d'une figure */
const label = (q) => grab(q.statement, /aria-label="([^"]*)"/)[1];
const sci = (x) => { const [m, e] = x.toExponential(6).split('e'); return `${+m}*10^${+e}`; };
/** Nombres écrits « a × 10^n » d'un texte */
const scis = (t) => [...String(t).replace(/\{,\}/g, '.').matchAll(/(\d+(?:\.\d+)?) \\times 10\^\{(-?\d+)\}/g)].map((m) => +m[1] * 10 ** +m[2]);
const proche = (a, b, e = 1e-9) => Math.abs(a - b) <= e * Math.max(Math.abs(a), Math.abs(b), 1e-300);

/** Loi binomiale construite répétition par répétition (sans coefficient binomial) */
const loi = (n, p) => { let l = [1]; for (let i = 0; i < n; i++) { const m = Array(l.length + 1).fill(0); l.forEach((x, k) => { m[k] += x * (1 - p); m[k + 1] += x * p; }); l = m; } return l; };

// Unités : valeur dans l'unité de base de leur grandeur
const BASE = { kg: 1e3, g: 1, mg: 1e-3, 'µg': 1e-6, ng: 1e-9, pg: 1e-12, L: 1, dL: 0.1, mL: 1e-3, 'µL': 1e-6, 'cm³': 1e-3, 'dm³': 1, 'mm³': 1e-6, 'm³': 1e3, m: 1, cm: 1e-2, mm: 1e-3, 'µm': 1e-6, nm: 1e-9, GBq: 1e9, MBq: 1e6, kBq: 1e3, Bq: 1, mol: 1, mmol: 1e-3, 'µmol': 1e-6, nmol: 1e-9, h: 60, min: 1 };
const unite = (u) => { const [a, b] = u.split('/'); if (!BASE[a] || (b && !BASE[b])) throw new Error('unité ' + u); return BASE[a] / (b ? BASE[b] : 1); };

/** Série dépliée d'un tableau « valeurs / effectifs » (deux lignes, un titre par ligne) */
const deplie = (t) => { const l = t.split('\n').filter((x) => /^\|/.test(x)), v = nums(l[0]), e = nums(l[2]), out = []; v.forEach((x, i) => { for (let k = 0; k < e[i]; k++) out.push(x); }); return out.sort((a, b) => a - b); };
/** Plus petite valeur telle qu'une part au moins p de la série lui soit inférieure ou égale */
const quant = (l, p) => l.find((x) => l.filter((y) => y <= x).length >= p * l.length - 1e-9);
/** Nombre de quarts couverts par l'intervalle demandé sur un diagramme en boîte */
const partsBoite = (q) => { const b = nums(label(q)), t = q.statement.split('**')[1], v = nums(t.replace(/^.*valeur/, '')); return /comprise/.test(t) ? b.indexOf(v[1]) - b.indexOf(v[0]) : /inférieure/.test(t) ? b.indexOf(v[0]) : 4 - b.indexOf(v[0]); };

/** Aire exacte sous une ligne brisée (formule des lacets, fermée sur l'axe) */
const aireBrisee = (p) => { const l = [[p[0][0], 0], ...p, [p[p.length - 1][0], 0]]; let a = 0; for (let i = 0; i < l.length; i++) { const [x, y] = l[i], [u, v] = l[(i + 1) % l.length]; a += x * v - u * y; } return Math.abs(a) / 2; };
/** Points (temps ; concentration) d'un tableau à deux lignes */
const pts = (q) => { const l = q.statement.split('\n').filter((x) => /^\|/.test(x)), t = nums(l[0]), c = nums(l[2]); return t.map((x, i) => [x, c[i]]); };

/** Loi de Poisson : développement de l'exponentielle, sans passer par la formule fermée */
const pois = (l, k) => { let s = 0, u = 1; for (let i = 0; i < 80; i++) { s += u; u *= l / (i + 1); } let x = 1; for (let i = 1; i <= k; i++) x *= l / i; return x / s; };
/** Tableau d'une loi : probabilités, la valeur q étant complétée */
const pl = (q) => { const l = q.statement.split('\n').filter((x) => /^\|/.test(x))[2].split('|').slice(2, -1).map((x) => (/q/.test(x) ? NaN : nums(x)[0])), s = l.reduce((a, b) => a + (b || 0), 0); return l.map((x) => (Number.isNaN(x) ? 1 - s : x)); };
/** Loi normale centrée réduite : aire entre a et b par la méthode de Simpson, et quantile par dichotomie */
const gauss = (a, b, n = 1200) => simpson((z) => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI), a, b, n);
const QU = {}, quantile = (p) => { if (QU[p]) return QU[p]; let a = -5, b = 5; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (gauss(-9, m, 400) < p) a = m; else b = m; } return (QU[p] = (a + b) / 2); };
/** Bornes du premier intervalle [a ; b] écrit dans un texte */
const crochet = (t) => grab(String(t).replace(/\\,/g, '').replace(/\{,\}/g, '.'), /\[(-?[\d.]+) ; (-?[\d.]+)\]/).slice(1, 3).map(Number);
/** Survie lue sur la description d'une courbe en escalier */
const survie = (q) => { const m = [...label(q).matchAll(/([\d,]+) à partir de (\d+) mois/g)].map((x) => [+x[2], +x[1].replace(',', '.')]); return (t) => m.reduce((s, x) => (x[0] <= t ? x[1] : s), 1); };
/** Kaplan-Meier sur une liste [durée, événement] : chaque patient censuré redistribue son poids aux patients suivis plus longtemps */
const km = (l, T) => { const p = l.map(([t, e]) => ({ t, e, w: 1 / l.length })).sort((a, b) => a.t - b.t || b.e - a.e); let S = 1; p.forEach((x, i) => { if (x.t > T) return; if (x.e) S -= x.w; else { const r = p.length - i - 1; for (let j = i + 1; j < p.length; j++) p[j].w += x.w / r; } }); return S; };
/** Exposants (M ; L ; T) d'une dimension écrite en LaTeX */
const dim = (t) => ['M', 'L', 'T'].map((c) => { const m = new RegExp(c + '(?:\\^\\{(-?\\d+)\\})?').exec(t); return m ? +(m[1] || 1) : 0; });
/** Aire de c e^(-kt) de 0 à l'infini, par la méthode de Simpson */
const aireExp = (c, k) => simpson((t) => c * Math.exp(-k * t), 0, 40 / k, 4000);
/** Solution de y' = f(y) au temps t (Runge-Kutta) */
const euler = (f, y, t, n = 2000) => { const h = t / n; for (let i = 0; i < n; i++) { const a = f(y), b = f(y + h * a / 2), c = f(y + h * b / 2), d = f(y + h * c); y += h * (a + 2 * b + 2 * c + d) / 6; } return y; };
/** Moyennes, covariance, corrélation et droite de y en x, d'après les données */
const stat = (x, y) => { const n = x.length, m = (z) => z.reduce((a, b) => a + b, 0) / n, u = m(x), v = m(y), c = m(x.map((z, i) => z * y[i])) - u * v, p = m(x.map((z) => z * z)) - u * u, w = m(y.map((z) => z * z)) - v * v; return { c, r: c / Math.sqrt(p * w), a: c / p, b: v - c / p * u }; };
/** Quatre patients fictifs ayant les moyennes, écarts types et covariance donnés */
const faux2 = (mx, my, sx, sy, c) => { const r = c / (sx * sy), h = Math.sqrt(1 - r * r), u = [1, 1, -1, -1], w = [1, -1, 1, -1]; return [u.map((z) => mx + sx * z), u.map((z, i) => my + sy * (r * z + h * w[i]))]; };
/** Les deux lignes d'un tableau */
const tab = (q) => { const l = q.statement.split('\n').filter((t) => /^\|/.test(t) && !/^\| --- /.test(t) && !/^\|\s*---/.test(t)); return [l[0], l[1]].map((t) => t.split('|').slice(2, -1).map((z) => +z.replace(/[$ ]/g, '').replace('{,}', '.'))); };
/** Points d'un nuage décrit sous la figure */
const nuageDe = (q) => { const p = [...label(q).split(', et sa droite')[0].matchAll(/\((\d+) ; ([\d,]+)\)/g)].map((m) => [+m[1], +m[2].replace(',', '.')]); return [p.map((z) => z[0]), p.map((z) => z[1])]; };
module.exports = {
  // ------------------------------------------------------------------ pass-01
  'pass-01 | Appareil décalé': (q) => { const [d, m, s] = nums(q.statement), f = (x) => String(x).replace('.', ','), y = [m - s, m + s].map((x) => x + (/de trop/.test(q.statement) ? -d : d)); return `(${f(arr((y[0] + y[1]) / 2, 2))} ; ${f(arr((y[1] - y[0]) / 2, 2))})`; }, // série témoin de deux valeurs
  'pass-01 | Écart interquartile lu sur une boîte': (q) => { const b = nums(label(q)); return b[3] - b[1]; },
  'pass-01 | Total à partir d\'une moyenne': (q) => { const [n, m] = nums(q.statement); let t = 0; for (let i = 0; i < n; i++) t += m; return arr(t, 4); },
  'pass-01 | Deux diagrammes en boîte : juger une comparaison': (q) => {
    const [A, B] = [...label(q).matchAll(/Série [AB] : ([^.]+)/g)].map((m) => nums(m[1])), n = nums(q.statement)[0];
    return multi(q, (t) => {
      const v = nums(t);
      if (/niveau de la médiane/.test(t)) return A[2] > B[2];
      if (/moitié centrale/.test(t)) return A[3] - A[1] > B[3] - B[1];
      if (/étendue/.test(t)) return v[0] === B[4] - B[0];
      if (/^Environ/.test(t)) return v[0] === n * (4 - A.indexOf(v[1])) / 4;
      if (/la moyenne du groupe B/.test(t) || /segment plus long/.test(t)) return false;
      throw new Error(t);
    });
  },
  'pass-01 | Estimer la variance d\'une population': (q) => { const v = nums(q.statement), n = v[0], V = v[2]; return arr(V + V / (n - 1), 2); },
  'pass-01 | Type de variable et résumé : juger des affirmations': (q) => multi(q, [[/groupe sanguin/, true], [/stade d'un cancer/, true], [/durée de séjour très étalée/, true], [/nombre d'hospitalisations/, true], [/créatininémie/, true], [/^Coder/, false], [/score de douleur/, false], [/étalée à droite/, false], [/variable au carré/, false], [/code postal/, false]]),
  'pass-01 | Changement d\'unité : juger des affirmations': (q) => {
    const m = +grab(q.statement.replace(/\{,\}/g, '.'), /moyenne \$([\d.]+)\$/)[1], s = +grab(q.statement.replace(/\{,\}/g, '.'), /écart type \$([\d.]+)\$/)[1], e = grab(q.statement.replace(/\{,\}/g, '.'), /y = ([\d.]+)x(?: \+ (\d+))?\$/), f = (x) => e[1] * x + +(e[2] || 0), y1 = f(m - s), y2 = f(m + s), M = (y1 + y2) / 2, S = (y2 - y1) / 2;
    return multi(q, (t) => {
      const v = nums(t)[0];
      if (/^La moyenne devient/.test(t)) return proche(v, M, 1e-7);
      if (/^L'écart type devient/.test(t)) return proche(v, S, 1e-6);
      if (/^La variance devient/.test(t)) return proche(v, S * S, 1e-6);
      if (/coefficient de variation/.test(t)) return proche(S / M, s / m, 1e-7);
      if (/^La médiane/.test(t) || /^Une valeur/.test(t)) return f(2) > f(1);
      if (/étendue/.test(t)) return proche(y2 - y1, 2 * s);
      throw new Error(t);
    });
  },
  'pass-01 | Trouver l\'erreur : formule de König-Huygens': (q) => { const x = nums(q.statement.split('\n')[0]), m = x.reduce((a, b) => a + b, 0) / 5, V = x.reduce((a, b) => a + (b - m) ** 2, 0) / 5; return fausse(q, [m, V + m * m, V, [Math.sqrt(V), 2]]); },
  'pass-01 | Corriger l\'erreur : formule de König-Huygens': (q) => { const x = nums(q.statement.split('\n')[0]), m = x.reduce((a, b) => a + b, 0) / 5; return arr(Math.sqrt(x.reduce((a, b) => a + (b - m) ** 2, 0) / 5), 2); },
  'pass-01 | Laquelle varie le plus, en proportion ?': (q) => { const [a, s, b, u] = nums(q.statement); return arr(100 * Math.max(s / a, u / b), 1); },
  'pass-01 | Démontrer la formule de König-Huygens': (q) => ordre(q, [/On développe/, /On additionne/, /On reconnaît/, /On réduit/]),
  'pass-01 | Réunir deux groupes : juger des affirmations': (q) => {
    const [n1, m1, v1, n2, m2, v2] = nums(q.statement), serie = (n, m, v) => Array.from({ length: n }, (_, i) => m + (i % 2 ? 1 : -1) * Math.sqrt(v)), st = (l) => { const e = l.reduce((a, b) => a + b, 0) / l.length; return { m: e, V: l.reduce((a, b) => a + (b - e) ** 2, 0) / l.length }; }, T = st([...serie(n1, m1, v1), ...serie(n2, m2, v2)]);
    return multi(q, (t) => {
      const v = nums(t);
      if (/^La moyenne de l'ensemble est \$/.test(t)) return proche(v[0], T.m, 1e-7);
      if (/intra-groupe/.test(t)) return proche(v[0], (n1 * v1 + n2 * v2) / (n1 + n2), 1e-7);
      if (/^La variance de l'ensemble est \$/.test(t)) return proche(v[0], T.V, 1e-6);
      if (/plus proche/.test(t)) return Math.abs(T.m - v[0]) < Math.abs(T.m - v[1]);
      if (/avaient la même moyenne/.test(t)) return proche(st([...serie(n1, m1, v1), ...serie(n2, m1, v2)]).V, (n1 * v1 + n2 * v2) / (n1 + n2), 1e-7);
      if (/L'écart type de l'ensemble/.test(t) || /toujours comprise/.test(t)) return false;
      throw new Error(t);
    });
  },
  'pass-01 | Retirer un patient de la série': (q) => { const [n, m, V, x] = nums(q.statement), k = n - 1, m2 = m - (x - m) / k; return arr((n * V - n / k * (x - m) ** 2) / k, 2); }, // formule de mise à jour
  'pass-01 | Retrouver la variance d\'un groupe': (q) => { const [n1, m1, v1, n2, m2, m, V] = nums(q.statement), N = n1 + n2; return arr((N * V - n1 * v1 - n1 * (m1 - m) ** 2 - n2 * (m2 - m) ** 2) / n2, 4); },
  // ------------------------------------------------------------------ pass-02
  'pass-02 | Nombre de résultats possibles': (q) => { const [k, m] = nums(q.statement); let l = ['']; for (let i = 0; i < k; i++) l = l.flatMap((x) => Array.from({ length: m }, (_, j) => x + j)); return new Set(l).size; }, // liste complète
  'pass-02 | Lire la barre du conditionnement': (q) => {
    const [, a, b, c, d] = nums(q.statement), m = grab(q.statement, /Calcule \$P\((.+?) \\mid (.+?)\)\$/), E = grab(q.statement, /\n\$(\w)\$ : « elle est dans la ligne/)[1];
    const f = (e) => (i, j) => { const n = /bar/.test(e), l = e.includes(E) ? i === 0 : j === 0; return n ? !l : l; }, T = [[a, b], [c, d]], s = (g) => T.reduce((x, l, i) => x + l.reduce((y, v, j) => y + (g(i, j) ? v : 0), 0), 0);
    return s((i, j) => f(m[1])(i, j) && f(m[2])(i, j)) / s(f(m[2]));
  },
  'pass-02 | Ni l\'un ni l\'autre': (q) => { const [a, b, i] = nums(q.statement); return 100 - i - (a - i) - (b - i); },
  'pass-02 | Les deux à la fois': (q) => { const [a, b, n] = nums(q.statement); let i = 0; while ((a - i) + (b - i) + i + n !== 100) i++; return i; },
  'pass-02 | Tableau croisé : juger des probabilités': (q) => {
    const l = q.statement.split('\n').filter((x) => /^\|/.test(x)), [a, b] = nums(l[2]), [c, d] = nums(l[3]), N = a + b + c + d;
    return multi(q, (t) => {
      const v = nums(t)[0];
      if (/M \\mid F\)/.test(t)) return v === arr(a / (a + b), 2);
      if (/F \\mid M\)/.test(t)) return v === arr(a / (a + c), 2);
      if (/cup/.test(t)) return v === arr(1 - d / N, 2);
      if (/indépendants/.test(t)) return a * d === b * c;
      if (/plus fréquente/.test(t)) return a * d > b * c;
      if (/incompatibles/.test(t)) return a === 0;
      throw new Error(t);
    });
  },
  'pass-02 | Risque moyen sur trois services': (q) => { const v = nums(q.statement); let n = 0; for (let i = 0; i < 3; i++) n += 10000 * v[i] / 100 * v[i + 3] / 100; return arr(n / 100, 4); },
  'pass-02 | Composer un groupe avec une contrainte': (q) => { const [k, a, b, i] = nums(q.statement); let c = 0; for (let m = 0; m < 2 ** (a + b); m++) { let n = 0, x = 0; for (let j = 0; j < a + b; j++) if (m >> j & 1) { n++; if (j < a) x++; } if (n === k && x === i) c++; } return c; },
  'pass-02 | Vaccin et maladie : juger des probabilités': (q) => {
    const [p, a, b] = nums(q.statement).map((x) => x / 100), N = 1e6, vm = N * p * a, nm = N * (1 - p) * b;
    return multi(q, (t) => {
      const v = nums(t)[0];
      if (/V \\cap M/.test(t)) return proche(v * N, vm, 1e-7);
      if (/^\$P\(M\) =/.test(t)) return proche(v * N, vm + nm, 1e-7);
      if (/^\$P\(V \\mid M\) \\approx/.test(t)) return v === arr(vm / (vm + nm), 2);
      if (/divisé par/.test(t)) return proche(a * v, b, 1e-7);
      if (/même probabilité/.test(t)) return false;
      if (/ne prouverait pas/.test(t)) return true;
      throw new Error(t);
    });
  },
  'pass-02 | Démontrer la formule de Bayes': (q) => ordre(q, [/Par définition/, /La même définition/, /on découpe/, /comme des produits/, /On remplace/]),
  'pass-02 | Rédiger une inversion de conditionnement': (q) => ordre(q, [/On traduit/, /chaque chemin/, /On les additionne/, /On divise/, /On compare/]),
  'pass-02 | Trouver l\'erreur : inverser un conditionnement': (q) => { const [N, p, a, b] = nums(q.statement), x = N * p * a / 1e4, y = N * (100 - p) * b / 1e4; return fausse(q, [x, y, x + y, [x / (x + y), 2]]); },
  'pass-02 | Corriger l\'erreur : inverser un conditionnement': (q) => { const [, p, a, b] = nums(q.statement); return arr(p * a / (p * a + (100 - p) * b), 2); },
  'pass-02 | Conseil génétique : frère d\'un malade': (q) => { const n = nums(q.statement)[0]; let num = 0, den = 0; for (const g of [2, 1, 1, 0]) if (g < 2) for (let c = 0; c < n; c++) for (const x of [0, 1]) for (const y of [0, 1]) { den++; if (g === 1 && c === 0 && x && y) num++; } const d = pgcd(num, den); return `${num / d}/${den / d}`; }, // énumération des cas équiprobables
  'pass-02 | Conseil génétique : aucun enfant malade': (q) => { const k = nums(q.statement)[0]; let n = 0; for (let i = 0; i < 4 ** k; i++) if (!i.toString(4).padStart(k, '0').includes('3')) n++; const d = pgcd(n, 4 ** k); return `${n / d}/${4 ** k / d}`; },
  'pass-02 | Transmission récessive : juger des probabilités': (q) => {
    const k = nums(q.statement)[0]; let m = 0; for (let i = 0; i < 4 ** k; i++) if (i.toString(4).padStart(k, '0').includes('3')) m++;
    return multi(q, (t) => {
      if (/au moins un/.test(t)) return dernier(t) === arr(m / 4 ** k, 2);
      if (/est porteur sain avec/.test(t)) return /\{2\}\{3\}/.test(t);
      if (/premier enfant est malade/.test(t)) return false;
      if (/à naître/.test(t) || /un seul des deux/.test(t)) return true;
      if (/était malade et l'autre/.test(t)) return false;
      throw new Error(t);
    });
  },
  'pass-02 | Fréquence des porteurs sains': (q) => { const n = nums(q.statement)[0], z = 1 / n; let q0 = 0, h = 1; while (h > 1e-13) { while ((q0 + h) ** 2 <= z) q0 += h; h /= 10; } return arr(100 * (1 - q0 * q0 - (1 - q0) ** 2), 1); },
  'pass-02 | Une information qui rassure': (q) => { const m = grab(q.statement, /dfrac\{(\d)\}\{(\d)\}\$ d'être/), k = /Son fils/.test(q.statement) ? 1 : +grab(q.statement, /Ses \$(\d)\$ fils/)[1], a = +m[1], b = m[2] - m[1]; let num = a, den = a + b * 2 ** k; const d = pgcd(num, den); return `${num / d}/${den / d}`; },
  // ------------------------------------------------------------------ pass-03
  'pass-03 | Compléter le tableau d\'un test': (q) => { const [N, M, T, v] = nums(q.statement), t = q.statement.split('**')[1]; return /vrais négatifs/.test(t) ? N - M - T + v : /faux négatifs/.test(t) ? M - v : T - v; },
  'pass-03 | Lire un point de la courbe ROC': (q) => { const n = grab(q.statement, /au point (\w)\.\*\*/)[1], m = grab(label(q), new RegExp(`${n} \\(([\\d,]+) ; ([\\d,]+)\\)`)), f = (s) => +s.replace(',', '.'), w = (x) => String(arr(x, 4)).replace('.', ','); return `(${w(f(m[2]))} ; ${w(1 - f(m[1]))})`; },
  'pass-03 | De la probabilité à la cote': (q) => { const p = nums(q.statement)[0], N = 1e4; return N * p / (N - N * p); },
  'pass-03 | De la cote à la probabilité': (q) => { const c = nums(q.statement)[0]; let a = 0, b = 1; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (m / (1 - m) < c) a = m; else b = m; } return arr(a, 9); },
  'pass-03 | Tableau d\'un test : juger des affirmations': (q) => {
    const l = q.statement.split('\n').filter((x) => /^\| Test/.test(x)), [a, b] = nums(l[0].replace(/\$[+-]\$/, '')), [c, d] = nums(l[1].replace(/\$[+-]\$/, '')), pc = (x, y) => arr(100 * x / y);
    return multi(q, (t) => {
      const v = nums(t)[0];
      if (/sensibilité/.test(t)) return v === pc(a, a + c);
      if (/spécificité/.test(t)) return v === pc(d, b + d);
      if (/patient positif/.test(t)) return v === pc(a, a + b);
      if (/patient négatif/.test(t)) return v === pc(d, c + d);
      if (/prévalence dans cet/.test(t)) return v === pc(a + c, a + b + c + d);
      if (/plus rare/.test(t)) return a / (a + 5 * b) < a / (a + b);
      throw new Error(t);
    });
  },
  'pass-03 | Appliquer un seuil à deux séries': (q) => { const l = q.statement.split('\n').filter((x) => /^•/.test(x)).map(nums), s = +grab(q.statement, /égale à \$(\d+)\$/)[1], f = (x) => String(x).replace('.', ','); return `(${f(l[0].reduce((n, x) => n + (x >= s), 0) / l[0].length)} ; ${f(1 - l[1].reduce((n, x) => n + (x >= s), 0) / l[1].length)})`; },
  'pass-03 | Seuil optimal selon Youden': (q) => { const [S, , Se, Sp] = q.statement.split('\n').filter((x) => /^\|/.test(x)).map(nums); return S.map((s, i) => [Se[i] - (100 - Sp[i]), s]).sort((a, b) => b[0] - a[0])[0][1]; },
  'pass-03 | Un même test, deux populations : juger des affirmations': (q) => {
    const [Se, Sp, p1, p2] = nums(q.statement).map((x) => x / 100), N = 1e4, pop = (p) => { const m = N * p, s = N - m; return { vp: m * Se, fn: m * (1 - Se), fp: s * (1 - Sp), vn: s * Sp }; }, A = pop(p1), B = pop(p2), V = (x) => x.vp / (x.vp + x.fp), W = (x) => x.vn / (x.vn + x.fn);
    return multi(q, (t) => {
      const v = nums(t);
      if (/^En dépistage, la valeur/.test(t)) return v[0] === arr(100 * V(A));
      if (/^Dans le service/.test(t)) return v[0] === arr(100 * V(B));
      if (/faux positifs/.test(t)) return v[1] === arr(A.fp);
      if (/baisser la sensibilité/.test(t)) return A.vp / (A.vp + A.fn) < B.vp / (B.vp + B.fn) - 1e-9;
      if (/négative est plus élevée/.test(t)) return W(A) > W(B);
      if (/la plupart/.test(t)) return A.fp > A.vp;
      if (/rapport de vraisemblance/.test(t)) return false;
      throw new Error(t);
    });
  },
  'pass-03 | Trouver l\'erreur : valeur prédictive positive': (q) => { const [Se, Sp, , p] = nums(q.statement), m = 100 * p, a = m * Se / 100, b = (1e4 - m) * (100 - Sp) / 100; return fausse(q, [m, a, b, a + b, [a / (a + b), 2]]); },
  'pass-03 | Corriger l\'erreur : valeur prédictive positive': (q) => { const [Se, Sp, , p] = nums(q.statement); return arr(p * Se / (p * Se + (100 - p) * (100 - Sp)), 2); },
  'pass-03 | Aire sous la courbe ROC par les paires': (q) => { // aire sous la ligne brisée, seuil après seuil
    const [M, W] = q.statement.split('\n').filter((x) => /^•/.test(x)).map(nums), p = [[0, 0]]; for (let s = 60; s >= 0; s--) p.push([W.filter((x) => x >= s).length / W.length, M.filter((x) => x >= s).length / M.length]);
    let a = 0; for (let i = 1; i < p.length; i++) a += (p[i][0] - p[i - 1][0]) * (p[i][1] + p[i - 1][1]) / 2; return arr(a, 2);
  },
  'pass-03 | Quel test confirme le mieux ?': (q) => { const l = q.statement.split('\n').filter((x) => /^\| \$S/.test(x)).map(nums); return Math.max(...l[0].map((a, i) => arr(1000 * a / (1000 - 1000 * l[1][i]), 1))); },
  'pass-03 | Démontrer la mise à jour de la cote': (q) => ordre(q, [/^Après le résultat/, /même dénominateur/, /sur l'arbre/, /On sépare/, /On reconnaît/]),
  'pass-03 | Courbe ROC : juger des affirmations': (q) => {
    const p = {}; for (const m of label(q).matchAll(/([ABC]) \(([\d,]+) ; ([\d,]+)\)/g)) p[m[1]] = [+m[2].replace(',', '.'), +m[3].replace(',', '.')];
    return multi(q, (t) => {
      const n = (/point ([ABC])/.exec(t) || [])[1], v = dernier(t);
      if (/^Le seuil du point C/.test(t)) return p.C[0] > p.A[0];
      if (/^En passant/.test(t)) return p.C[1] > p.A[1] && p.C[0] < p.A[0];
      if (/vraisemblance/.test(t)) return v === arr(p[n][1] / p[n][0], 1);
      if (/Youden/.test(t)) return 'ABC'.split('').every((k) => p[k][1] - p[k][0] <= p[n][1] - p[n][0] + 1e-9);
      if (/manque/.test(t)) return v === arr(100 - 100 * p[n][1], 6);
      if (/diagonale/.test(t)) return true;
      if (/bien classés/.test(t)) return false;
      throw new Error(t);
    });
  },
  'pass-03 | Prévalence nécessaire': (q) => { const [Se, Sp, V] = nums(q.statement).map((x) => x / 100); let a = 0, b = 1; for (let i = 0; i < 60; i++) { const p = (a + b) / 2; if (Se * p / (Se * p + (1 - Sp) * (1 - p)) < V) a = p; else b = p; } return arr(100 * a, 1); },
  'pass-03 | Deux résultats à la suite': (q) => { const [p, a, b] = nums(q.statement.replace(/RV\^\{[+-]\}/g, '')), x = p * a * b, y = 1 - p; return arr(x / (x + y), 2); },
  'pass-03 | Choisir un seuil selon la gravité des erreurs': (q) => { const [N, M, c] = nums(q.statement), l = q.statement.split('\n').filter((x) => /^\| \$S/.test(x)).map(nums); return Math.min(...l[0].map((a, i) => c * (M - M * a / 100) + (N - M) - (N - M) * l[1][i] / 100)); },
  // ------------------------------------------------------------------ pass-04 (loi de Poisson : limite de lois binomiales, par récurrence)
  'pass-04 | Paramètre pour une autre durée': (q) => { const [l, d] = nums(q.statement); return arr(l / (/minutes/.test(q.statement) ? 60 : 24) * d, 4); },
  'pass-04 | Écart type d\'une loi binomiale': (q) => { const n = nums(q.statement)[0], p = /dfrac\{1\}\{3\}/.test(q.statement) ? 1 / 3 : nums(q.statement)[1], l = loi(n, p), m = l.reduce((s, x, k) => s + k * x, 0); return arr(Math.sqrt(l.reduce((s, x, k) => s + (k - m) ** 2 * x, 0)), 5); },
  'pass-04 | Variance d\'une combinaison': (q) => { // pile ou face : X = ±√V(X), Y = ±√V(Y)
    const [x, y] = nums(q.statement).map(Math.sqrt), m = grab(q.statement, /V\((\d?)X ([+-]) (\d?)Y\)/), a = +(m[1] || 1), b = +(m[3] || 1) * (m[2] === '-' ? -1 : 1), v = []; for (const s of [-1, 1]) for (const t of [-1, 1]) v.push(a * s * x + b * t * y); return arr(v.reduce((s, z) => s + z * z, 0) / 4, 6);
  },
  'pass-04 | Loi donnée par un tableau : espérance': (q) => { const p = pl(q); return arr(p.reduce((s, x, k) => s + p.slice(k + 1).reduce((a, b) => a + b, 0), 0), 6); }, // somme des P(X > k)
  'pass-04 | Loi donnée par un tableau : variance': (q) => { const p = pl(q); let s = 0; p.forEach((x, i) => p.forEach((y, j) => { s += x * y * (i - j) ** 2 / 2; })); return arr(s, 6); }, // demi-moyenne des carrés des écarts
  'pass-04 | Loi binomiale : juger des affirmations': (q) => {
    const [P0, n] = nums(q.statement), l = loi(n, P0 / 100), m = l.reduce((s, x, k) => s + k * x, 0), V = l.reduce((s, x, k) => s + (k - m) ** 2 * x, 0);
    return multi(q, (t) => {
      const v = dernier(t);
      if (/P\(X = (\d)\)/.test(t)) return v === arr(l[+/P\(X = (\d)\)/.exec(t)[1]], 2);
      if (/au moins un/.test(t)) return v === arr(l.slice(1).reduce((a, b) => a + b, 0), 2);
      if (/E\(X\)/.test(t)) return proche(v, m, 1e-7);
      if (/V\(X\)/.test(t)) return proche(v, V, 1e-7);
      if (/même famille/.test(t)) return false;
      throw new Error(t);
    });
  },
  'pass-04 | Lire une loi sur un diagramme en bâtons': (q) => {
    const p = [...label(q).matchAll(/P\(X = (\d)\) = ([\d,]+)/g)].map((m) => +m[2].replace(',', '.')), c = grab(q.statement, /Calcule \$P\((.+)\)\$/)[1], f = (o, a, b) => (/leq/.test(o) ? a <= b : /geq/.test(o) ? a >= b : o === '<' ? a < b : a > b), m = c.match(/^(?:(\d) (\\leq|<) )?X (\\leq|\\geq|<|>) (\d)$/);
    return arr(p.reduce((s, x, k) => s + ((!m[1] || f(m[2], +m[1], k)) && f(m[3], k, +m[4]) ? x : 0), 0), 2);
  },
  'pass-04 | Au moins un événement, sur une autre durée': (q) => { const [l, d] = nums(q.statement), N = 1e7; return arr(1 - Math.pow(1 - l / N, N * d), 2); },
  'pass-04 | Loi de Poisson : juger des affirmations': (q) => {
    const l = nums(q.statement)[0], f = (k, z = l) => pois(z, k); let m = 0, V = 0; for (let k = 0; k < 60; k++) m += k * f(k); for (let k = 0; k < 60; k++) V += (k - m) ** 2 * f(k);
    return multi(q, (t) => {
      const v = dernier(t);
      if (/X = 0/.test(t)) return v === arr(f(0), 3);
      if (/leq 1/.test(t)) return v === arr(f(0) + f(1), 2);
      if (/écart type/.test(t)) return v === arr(Math.sqrt(V), 2);
      if (/de paramètre/.test(t)) return v === 2 * l;
      if (/est le carré/.test(t)) return proche(f(0, 2 * l), f(0) ** 2, 1e-6);
      if (/heure suivante/.test(t)) return false;
      if (/dépasser/.test(t)) return !(f(25) > 0);
      throw new Error(t);
    });
  },
  'pass-04 | Choisir une loi : juger des modélisations': (q) => multi(q, [[/garçons/, true], [/centre antipoison/, true], [/désintégrations/, true], [/patients guéris/, true], [/mutations/, true], [/membres d'une famille/, false], [/dossiers tirés sans remise/, false], [/premier résultat positif/, false], [/effet indésirable parmi/, false], [/nuit comprise/, false], [/Concentration de fer/, false]]),
  'pass-04 | Trouver l\'erreur : écart type d\'une somme': (q) => { const [x, y] = nums(q.statement); return fausse(q, [x * x, y * y, x * x + y * y, Math.hypot(x, y)]); },
  'pass-04 | Corriger l\'erreur : écart type d\'une somme': (q) => arr(Math.hypot(...nums(q.statement).slice(0, 2)), 4),
  'pass-04 | D\'une probabilité de Poisson à la suivante': (q) => { const v = nums(q.statement); return arr(pois(v[0], v[1] + 1), 3); },
  'pass-04 | Approcher une loi : juger des affirmations': (q) => {
    const [p, n] = nums(q.statement), l = n * p, f = (k) => pois(l, k), B = loi(n, p), V = B.reduce((s, x, k) => s + (k - l) ** 2 * x, 0);
    return multi(q, (t) => {
      const v = dernier(t);
      if (/loi exacte/.test(t)) return true;
      if (/peut être approchée/.test(t)) return proche(v, l, 1e-7);
      if (/P\(X = 0\)/.test(t)) return v === arr(f(0), 3);
      if (/au moins deux/.test(t)) return v === arr(1 - f(0) - f(1), 2);
      if (/un patient sur deux/.test(t)) return false;
      if (/variance exacte/.test(t)) return V < v && V > 0.9 * v;
      if (/jamais/.test(t)) return false;
      throw new Error(t);
    });
  },
  'pass-04 | Du nombre de jours sans admission à la moyenne': (q) => { const p = nums(q.statement)[0] / 100; let a = 0, b = 20; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (Math.exp(-m) > p) a = m; else b = m; } return arr(a, 2); },
  'pass-04 | Un seul événement, sans connaître la moyenne': (q) => { const p = nums(q.statement)[0] / 100; let a = 0, b = 20; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (Math.exp(-m) > p) a = m; else b = m; } return arr(pois(a, 1), 2); },
  'pass-04 | Origine commune de plusieurs appels': (q) => { const [a, b, n] = nums(q.statement); return pois(a, n) * pois(b, 0) / pois(a + b, n); }, // probabilité conditionnelle directe
  'pass-04 | Origine d\'un appel parmi plusieurs': (q) => { const [a, b, n] = nums(q.statement); return pois(a, 1) * pois(b, n - 1) / pois(a + b, n); },
  'pass-04 | Démontrer l\'espérance d\'une loi de Poisson': (q) => ordre(q, [/^Par définition/, /on simplifie/, /On met un facteur/, /somme restante/]),
  'pass-04 | Démontrer la variance d\'une loi binomiale': (q) => ordre(q, [/^On écrit/, /Pour une seule épreuve/, /On en déduit/, /Les épreuves sont/]),
  // ------------------------------------------------------------------ pass-05 (loi normale : intégration numérique de la densité)
  'pass-05 | Lire les paramètres d\'une loi normale': (q) => { const [, m, V] = grab(q.statement, /N\}\(([\d\\,]+) ; ([\d\\,]+)\)/).map((x) => +x.replace(/\\,/g, '')); let s = 0; while (s * s < V) s++; return `(${m} ; ${s})`; },
  'pass-05 | Lire la moyenne et l\'écart type sur la cloche': (q) => { const m = grab(label(q), /inflexion aux abscisses (\d+) et (\d+)/); return `(${(+m[1] + +m[2]) / 2} ; ${(m[2] - m[1]) / 2})`; },
  'pass-05 | Moyenne d\'une loi uniforme': (q) => { const [a, b] = nums(q.statement); return simpson((x) => x / (b - a), a, b, 20); },
  'pass-05 | Probabilité pour une loi uniforme': (q) => { const [a, b, c, d] = nums(q.statement); return arr(simpson(() => 1 / (b - a), c, d, 20), 9); },
  'pass-05 | Utiliser la symétrie de la loi normale': (q) => {
    const t = grab(q.statement, /Déduis-en \$P\((.*)\)\$/)[1].replace(/\{,\}/g, '.'), v = nums(t.replace(/Z/g, ' ')), b = v[v.length - 1], f = (x, y) => simpson((z) => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI), x, y, 800);
    return arr(v.length === 2 ? f(v[0], b) : />/.test(t) ? f(b, 9) : f(-9, b), 3);
  },
  'pass-05 | Délai de loi exponentielle': (q) => { const [m, t] = nums(q.statement), v = simpson((x) => Math.exp(-x / m) / m, 0, t, 400); return arr(/supérieur/.test(q.statement) ? 1 - v : v, 2); },
  'pass-05 | Loi normale : juger des affirmations': (q) => {
    const [m, s] = nums(q.statement), F = (a, b) => gauss((a - m) / s, (b - m) / s);
    return multi(q, (t) => {
      const v = nums(t.replace(/\$X/, ' '));
      if (/^Sur/.test(t)) return Math.abs(v[1] / v[0] - F(v[2], v[3])) < 0.01;
      if (/probabilité de dépasser/.test(t)) return Math.abs(v[1] - F(v[0], m + 9 * s)) < 0.01;
      if (/97,5|97\{,\}5/.test(t)) return Math.abs(F(m - 9 * s, v[1]) - 0.975) < 1e-3;
      if (/exactement égale/.test(t)) return F(m, m) === 0.5;
      if (/médiane/.test(t)) return proche(F(m - 9 * s, m), 0.5, 1e-6);
      if (/P\(X </.test(t)) { const w = nums(t); return proche(F(m - 9 * s, w[0]), F(w[1], m + 9 * s), 1e-5); }
      if (/plus haute/.test(t)) return v[0] < s;
      throw new Error(t);
    });
  },
  'pass-05 | Aire coloriée sous la cloche': (q) => { const [m, s] = nums(q.statement), l = grab(label(q), /comprise entre (.+) et (.+)\.$/), a = /bord/.test(l[1]) ? -9 : (l[1] - m) / s, b = /bord/.test(l[2]) ? 9 : (l[2] - m) / s, d = { '0,1': 0.34, '1,2': 0.135, '2,9': 0.025 }; let t = 0; for (const [k, v] of Object.entries(d)) { const [x, y] = k.split(',').map(Number); if (a <= x && b >= y) t += v; if (a <= -y && b >= -x) t += v; } return arr(t, 4); }, // somme de six tranches
  'pass-05 | Des valeurs de référence aux paramètres': (q) => { const m = grab(q.statement.replace(/\\,/g, '').replace(/\{,\}/g, '.'), /\[([\d.]+) ; ([\d.]+)\]/); const s = (m[2] - m[1]) / 3.92; return `(${arr((+m[1] + +m[2]) / 2, 4)} ; ${arr(s, 4)})`; },
  'pass-05 | Loi exponentielle : juger des affirmations': (q) => {
    const m = nums(q.statement)[0], S = (t) => 1 - simpson((x) => Math.exp(-x / m) / m, 0, t, 600);
    return multi(q, (t) => {
      const v = nums(t);
      if (/paramètre/.test(t)) return proche(v[0] * m, 1, 1e-4);
      if (/^\$P\(X >/.test(t)) return v[1] === arr(S(v[0]), 2);
      if (/médiane/.test(t)) return Math.abs(S(v[0]) - 0.5) < 0.05 / m;
      if (/moitié des durées/.test(t)) return S(m) >= 0.5;
      if (/encore détectable/.test(t)) return proche(S(3 + m) / S(3), S(m), 1e-5);
      if (/= 0\$/.test(t)) return true;
      if (/négatives/.test(t)) return false;
      throw new Error(t);
    });
  },
  'pass-05 | Faux signaux d\'un bilan complet': (q) => { const n = nums(q.statement)[0]; return arr(1 - loi(n, 0.05)[0], 2); },
  'pass-05 | Trouver l\'erreur : centrer et réduire': (q) => { const p = q.statement.replace(/\{,\}/g, '.'), [, m, V] = grab(p, /N\}\((\d+) ; (\d+)\)/).map(Number), x = +grab(p, /P\(X > ([\d.]+)\)/)[1], s = Math.sqrt(V); return fausse(q, [s, (x - m) / s, [gauss((x - m) / s, 9), 3]]); },
  'pass-05 | Corriger l\'erreur : centrer et réduire': (q) => { const p = q.statement.replace(/\{,\}/g, '.'), [, m, V] = grab(p, /N\}\((\d+) ; (\d+)\)/).map(Number), x = +grab(p, /P\(X > ([\d.]+)\)/)[1]; return arr(gauss((x - m) / Math.sqrt(V), 9), 3); },
  'pass-05 | Une densité à compléter': (q) => { const n = +(grab(q.statement, /c\\,x(?:\^\{(\d)\})?\$/)[1] || 1), a = +grab(q.statement, /\[0 ; (\d+)\]/)[1], b = +grab(q.statement, /leq (\d+)\)/)[1], I = (t) => simpson((x) => x ** n, 0, t, 10); return I(b) / I(a); },
  'pass-05 | Un dosage, deux populations : juger des affirmations': (q) => {
    const [s, m0, m1, x] = nums(q.statement), Sp = (c) => gauss(-9, (c - m0) / s), Se = (c) => gauss((c - m1) / s, 9);
    return multi(q, (t) => {
      const v = nums(t)[0];
      if (/spécificité est d'environ/.test(t)) return Math.abs(v - 100 * Sp(x)) < 0.06;
      if (/sensibilité est d'environ/.test(t)) return Math.abs(v - 100 * Se(x)) < 0.06;
      if (/spécificité augmenterait/.test(t)) return Sp(v) > Sp(x);
      if (/sensibilité augmenterait/.test(t)) return Se(v) > Se(x);
      if (/faux négatifs/.test(t)) return Math.abs(v - 100 + 100 * Se(x)) < 0.06;
      if (/écart type/.test(t)) return true;
      if (/mi-chemin/.test(t)) return proche(Se(v), Sp(v), 1e-6);
      throw new Error(t);
    });
  },
  'pass-05 | Deux percentiles, deux paramètres': (q) => { const v = nums(q.statement), i = v.length, [p, a, r, b] = v, z = quantile(p / 100), y = quantile(r / 100), s = (b - a) / (y - z), ar = (x, k) => Math.round(x / k) * k; return `(${ar(a - z * s, s > 100 ? 10 : 1)} ; ${ar(s, s > 100 ? 10 : 1)})`; },
  'pass-05 | Sensibilité à spécificité imposée': (q) => { const [s, m0, m1, c] = nums(q.statement); return arr(gauss((m0 + s * quantile(c / 100) - m1) / s, 9), 2); },
  'pass-05 | Comparer deux patients pris au hasard': (q) => { const [a, s, b, u] = nums(q.statement); return arr(simpson((x) => Math.exp(-(((x - b) / u) ** 2) / 2) / (u * Math.sqrt(2 * Math.PI)) * gauss(-9, (x - a) / s, 120), b - 8 * u, b + 8 * u, 200), 2); }, // conditionnement par la valeur de B
  'pass-05 | Démontrer l\'absence de vieillissement': (q) => ordre(q, [/définition/, /Dépasser/, /On remplace/, /On simplifie/]),
  'pass-05 | Démontrer la formule du percentile': (q) => ordre(q, [/On traduit/, /On centre/, /On compare/, /On isole/]),
  // ------------------------------------------------------------------ pass-06
  'pass-06 | Estimation et marge d\'erreur': (q) => { const [a, b] = crochet(q.statement), f = (x) => String(arr(x, 4)).replace('.', ','); return `(${f(a + (b - a) / 2)} ; ${f((b - a) / 2)})`; },
  'pass-06 | Effectif pour une précision donnée': (q) => { const [n, w, x] = nums(q.statement).filter((y) => y !== 95); let N = n; while (w * Math.sqrt(n / N) > x + 1e-9) N++; return N; },
  'pass-06 | Largeur d\'un intervalle avec plus de sujets': (q) => { const [n, w, N] = nums(q.statement).filter((y) => y !== 95); return arr(w * Math.sqrt(n / N), 6); },
  'pass-06 | Erreur standard cachée dans un intervalle': (q) => { const [a, b] = crochet(q.statement); return arr((b - (a + b) / 2) / quantile(0.975), 3); },
  'pass-06 | Interpréter un intervalle : juger des affirmations': (q) => {
    const [a, b] = crochet(q.statement);
    return multi(q, (t) => {
      if (/répétait/.test(t) || /davantage de patients/.test(t) || /mal choisi/.test(t)) return true;
      if (/personnes de la population/.test(t) || /plus étroit\./.test(t) || /nouvelle étude/.test(t)) return false;
      if (/moyenne observée/.test(t)) return proche(nums(t)[0], (a + b) / 2, 1e-6);
      if (/On peut rejeter/.test(t)) { const v = nums(t)[1]; return v < a || v > b; }
      throw new Error(t);
    });
  },
  'pass-06 | Intervalle de confiance en pourcentages': (q) => { // écart type d'une série de 0 et de 1
    const [n, k] = nums(q.statement), m = k / n, V = (k * (1 - m) ** 2 + (n - k) * m ** 2) / n, h = quantile(0.975) * Math.sqrt(V / n), f = (x) => String(arr(100 * x, 1)).replace('.', ','); return `[${f(m - h)} ; ${f(m + h)}]`;
  },
  'pass-06 | Comparer cinq intervalles à une référence': (q) => { const l = label(q), r = +grab(l, /verticale en (\d+)/)[1]; return [...l.matchAll(/de (\d+) à (\d+)/g)].filter((m) => (m[1] - r) * (m[2] - r) > 0).length; },
  'pass-06 | Repérer l\'étude la plus précise': (q) => { const l = [...label(q).matchAll(/de (\d+) à (\d+)/g)].map((m) => m[2] - m[1]); return l.reduce((k, x, i) => (x < l[k] ? i : k), 0) + 1; },
  'pass-06 | Moyenne d\'un échantillon : juger des affirmations': (q) => {
    const [n, m, s] = nums(q.statement), e = Math.sqrt(s * s / n), z = quantile(0.975);
    return multi(q, (t) => {
      const v = nums(t);
      if (/^L'erreur standard/.test(t)) return proche(v[0], e, 1e-6);
      if (/intervalle de confiance à/.test(t)) { const [a, b] = crochet(t); return a === arr(m - z * e, 1) && b === arr(m + z * e, 1); }
      if (/loi normale, environ/.test(t)) return Math.abs(gauss((v[1] - m) / s, (v[2] - m) / s) - 0.95) < 0.005;
      if (/divisé par deux/.test(t)) return false;
      if (/l'erreur standard serait/.test(t)) return proche(v[1], Math.sqrt(s * s / v[0]), 1e-6);
      if (/seulement si/.test(t)) return false;
      throw new Error(t);
    });
  },
  'pass-06 | Trouver l\'erreur : borne d\'un intervalle de confiance': (q) => { const [n, m, s] = nums(q.statement), e = s / Math.sqrt(n); return fausse(q, [Math.sqrt(n), e, [1.96 * e, 3], [m + arr(1.96 * e, 3), 1]]); },
  'pass-06 | Corriger l\'erreur : borne d\'un intervalle de confiance': (q) => { const [n, m, s] = nums(q.statement); return arr(m + arr(1.96 * Math.sqrt(s * s / n), 3), 1); },
  'pass-06 | Effectif caché d\'une publication': (q) => { const s = nums(q.statement)[1], [a, b] = crochet(q.statement); let n = 1; while (2 * 1.96 * s / Math.sqrt(n) > b - a + 1e-6) n++; return n; },
  'pass-06 | Démontrer l\'écart type de la moyenne': (q) => ordre(q, [/^On écrit/, /Les variables sont/, /On remplace/, /racine carrée/]),
  'pass-06 | Construire l\'intervalle de confiance': (q) => ordre(q, [/théorème central/, /On a donc/, /On multiplie/, /On isole/]),
  'pass-06 | Préparer une enquête : juger des affirmations': (q) => {
    const v0 = nums(q.statement), f = v0[0] / 100, d = v0[2] / 100, N = (p, z = 1.96) => { let n = 1; while (z * Math.sqrt(p * (1 - p) / n) > d + 1e-12) n++; return n; }, n = N(f);
    return multi(q, (t) => {
      const v = nums(t);
      if (/^Le nombre minimal de sujets/.test(t)) return v[0] === n;
      if (/Sans aucune idée/.test(t)) return v[0] === N(0.5);
      if (/deux fois plus petite/.test(t)) return true;
      if (/Pour une confiance/.test(t)) return N(f, 2.58) < n;
      if (/inexploitables/.test(t)) { let c = n; while (c * (100 - v[0]) < 100 * n) c++; return v[1] === c; }
      if (/volontaires/.test(t)) return false;
      throw new Error(t);
    });
  },
  'pass-06 | Intervalle de confiance d\'une différence': (q) => { const l = q.statement.split('\n').filter((x) => /^\| (Méd|Pla)/.test(x)).map(nums), d = l[1][1] - l[0][1], e = Math.sqrt(l.reduce((s, x) => s + x[2] * x[2] / x[0], 0)), f = (x) => String(arr(x, 1)).replace('.', ','); return `[${f(d - quantile(0.975) * e)} ; ${f(d + quantile(0.975) * e)}]`; },
  'pass-06 | Petit échantillon : une borne avec Student': (q) => { const [n, m, s] = nums(q.statement), l = q.statement.split('\n').filter((x) => /^\|/.test(x)).map(nums), t = l[2][l[0].indexOf(n - 1)]; return arr(m + (/borne inf/.test(q.statement) ? -1 : 1) * t * Math.sqrt(s * s / n), 1); },
  'pass-06 | Plusieurs intervalles à la fois': (q) => { const n = nums(q.statement)[0]; return arr(loi(n, 0.05)[0], 2); },
  'pass-06 | Intervalles qui manquent leur cible': (q) => { const [N, c] = nums(q.statement); return arr(loi(N, 1 - c / 100).reduce((s, x, k) => s + k * x, 0), 4); },
  // ------------------------------------------------------------------ pass-07
  'pass-07 | Études qui manquent un effet réel': (q) => { const [N, p] = nums(q.statement); return arr(loi(N, 1 - p / 100).reduce((s, x, k) => s + k * x, 0), 4); },
  'pass-07 | Différences trouvées par hasard': (q) => { const [N, a] = nums(q.statement); return arr(loi(N, a / 100).reduce((s, x, k) => s + k * x, 0), 4); },
  'pass-07 | Degrés de liberté d\'un tableau': (q) => { const [l, c] = nums(q.statement); return l * c - 1 - (l - 1) - (c - 1); }, // cases, moins le total, moins les marges estimées
  'pass-07 | Case attendue sous l\'indépendance': (q) => { const [N, a, b, c] = nums(q.statement); let E = 0; while (Math.abs(E / a - (c - E) / b) > 1e-6) E = arr(E + 0.1, 1); return E; }, // mêmes proportions dans les deux groupes
  'pass-07 | Que dit une valeur p ? Juger des affirmations': (q) => {
    const p = nums(q.statement)[0];
    return multi(q, (t) => {
      if (/On rejette l'hypothèse nulle/.test(t)) return p <= 0.05;
      if (/au moins aussi grand/.test(t) || /ne contient pas/.test(t)) return true;
      if (/^Au risque/.test(t)) return p > nums(t)[0] / 100;
      if (/chances que/.test(t) || /important/.test(t) || /à coup sûr/.test(t) || /aurait prouvé/.test(t)) return false;
      throw new Error(t);
    });
  },
  'pass-07 | Contribution d\'une case au khi-deux': (q) => { const [O, E] = nums(q.statement); return arr(O * O / E - 2 * O + E, 2); },
  'pass-07 | Lire la puissance sur deux cloches': (q) => 100 - dernier(label(q)),
  'pass-07 | Lire le risque bêta sur deux cloches': (q) => dernier(label(q)),
  'pass-07 | Quel test choisir ? Juger des propositions': (q) => multi(q, [[/pourcentage de guérisons/, true], [/deux groupes indépendants de/, true], [/avant et après un effort/, true], [/moyenne nationale/, true], [/groupe sanguin/, true], [/avant et après un traitement/, false], [/très dissymétrique/, false], [/effectif théorique vaut/, false], [/durées moyennes de séjour/, false], [/tableau de pourcentages/, false]]),
  'pass-07 | Tester une moyenne : juger des affirmations': (q) => {
    const l = nums(q.statement.replace(/\\mu_0/, '')), [m0, n, m, s] = l, e = Math.sqrt(s * s / n), z = (m - m0) / e, p = 2 * gauss(Math.min(Math.abs(z), 8.9), 9);
    return multi(q, (t) => {
      const v = nums(t);
      if (/^L'erreur standard/.test(t)) return proche(v[0], e, 1e-6);
      if (/statistique de test/.test(t)) return v[0] === arr(z, 2);
      if (/^On rejette/.test(t)) return p < v[v.length - 1] / 100;
      if (/intervalle de confiance/.test(t)) return Math.abs(m - m0) < quantile(0.975) * e;
      if (/quatre fois/.test(t)) return true;
      if (/moyenne de l'échantillon vaut/.test(t)) return false;
      throw new Error(t);
    });
  },
  'pass-07 | Comparer deux proportions': (q) => { // racine du khi-deux du tableau 2 × 2
    const [a, n, b, m] = nums(q.statement), c = n - a, d = m - b, N = n + m; return arr(Math.sign(a / n - b / m) * Math.sqrt(N * (a * d - b * c) ** 2 / (n * m * (a + b) * (c + d))), 2);
  },
  'pass-07 | Avant et après, chez les mêmes patients': (q) => { const l = q.statement.split('\n').filter((x) => /^\| (Av|Ap)/.test(x)).map(nums), d = l[0].map((x, i) => x - l[1][i]), n = d.length, S = d.reduce((a, b) => a + b, 0), S2 = d.reduce((a, b) => a + b * b, 0); return arr(S / Math.sqrt((n * S2 - S * S) / (n - 1)), 2); },
  'pass-07 | Trouver l\'erreur : comparaison de deux moyennes': (q) => { const [, m, s, w, u] = nums(q.statement), n = 100; return fausse(q, [s * s / n, u * u / n, Math.hypot(s, u) / 10, [(m - w) / (Math.hypot(s, u) / 10), 2]]); },
  'pass-07 | Corriger l\'erreur : comparaison de deux moyennes': (q) => { const [, m, s, w, u] = nums(q.statement); return arr((m - w) * 10 / Math.hypot(s, u), 2); },
  'pass-07 | Conduire un test dans le bon ordre': (q) => ordre(q, [/On formule/, /On recueille/, /En supposant/, /On la compare/, /On interprète/]),
  'pass-07 | Rédiger un test du khi-deux': (q) => ordre(q, [/On pose/, /on calcule les effectifs/, /On vérifie/, /On additionne/, /On compare/]),
  'pass-07 | Risques et puissance : juger des affirmations': (q) => multi(q, [[/ne pas la détecter/, (t) => nums(t)[1] === 100 - nums(q.statement)[1]], [/aucun effet, l'essai/, true], [/baisse est de \$8\$/, true], [/baisse est de \$2\$/, false], [/Passer à/, false], [/davantage de patients/, true], [/alpha \+/, false], [/chances d'être efficace/, false], [/plus précise/, true]].map(([r, v]) => [r, typeof v === 'function' ? v(q.solution.split('\n').find((x) => r.test(x)) || (q.statement.split('\n').find((x) => r.test(x)) || '$5$ $0$')) : v])),
  'pass-07 | Calculer la puissance d\'un test': (q) => { const v = nums(q.statement.replace(/H_0|H_1/g, '')), s = v[0], n = v[1], d = nums(q.statement.split('**')[1])[0], e = s / Math.sqrt(n); return arr(simpson((x) => Math.exp(-(((x - d) / e) ** 2) / 2) / (e * Math.sqrt(2 * Math.PI)), 1.645 * e, d + 9 * e, 1200), 2); }, // loi de la moyenne elle-même
  'pass-07 | Nombre de patients pour une puissance donnée': (q) => { const v = nums(q.statement), s = v[2], d = v[3], z = v[1] === 80 ? 0.84 : 1.28; let n = 1; while (d / (s / Math.sqrt(n)) < 1.96 + z) n++; return n; },
  'pass-07 | Corriger un seuil pour plusieurs tests': (q) => { const [k, a] = nums(q.statement); let s = 0; while (arr(k * (s + 0.005), 4) <= a) s = arr(s + 0.005, 3); return s; },
  'pass-07 | Risque global de plusieurs tests': (q) => { const [k, a] = nums(q.statement); return arr(loi(k, a / 100).slice(1).reduce((x, y) => x + y, 0), 2); },
  'pass-07 | Khi-deux complet sur quatre cases': (q) => { const [[a, b], [c, d]] = q.statement.split('\n').filter((x) => /^\| Méd/.test(x)).map(nums), N = a + b + c + d; return arr(N * (a * d - b * c) ** 2 / ((a + b) * (c + d) * (a + c) * (b + d)), 2); },
  // ------------------------------------------------------------------ pass-08
  'pass-08 | Taux d\'incidence en personnes-années': (q) => { const v = nums(q.statement); let t = 0; for (let i = 0; i < 6; i += 2) for (let k = 0; k < v[i]; k++) t += v[i + 1]; return arr(v[6] / (t / 1000), 4); },
  'pass-08 | Événements évités': (q) => { const [a, b, N] = nums(q.statement.replace('en un an', '')); return N * a / 100 - N * b / 100; },
  'pass-08 | Lire une probabilité de survie': (q) => { const t = nums(q.statement.split('**')[1])[0], s = survie(q)(t); return /d'avoir rechuté/.test(q.statement) ? arr(1 - s, 4) : s; },
  'pass-08 | Médiane de survie sur une courbe': (q) => { const S = survie(q); let t = 0; while (S(t) > 0.5) t++; return t; },
  'pass-08 | Lire une cohorte : juger des affirmations': (q) => {
    const [n1, n0, a, c] = nums(q.statement), r = a / n1, s = c / n0;
    return multi(q, (t) => {
      const v = nums(t)[0];
      if (/^Le risque sur dix ans/.test(t)) return proche(v, 100 * r, 1e-6);
      if (/^Le risque relatif/.test(t)) return v === arr(a * n0 / (c * n1), 2);
      if (/différence/.test(t)) return proche(v, 100 * r - 100 * s, 1e-6);
      if (/odds ratio/.test(t)) return v === arr(r / (1 - r) / (s / (1 - s)), 2);
      if (/permet de calculer/.test(t)) return true;
      if (/prouve/.test(t)) return false;
      throw new Error(t);
    });
  },
  'pass-08 | Une étape de la méthode de Kaplan-Meier': (q) => { const v = nums(q.statement.replace(/\d+e mois/, '')), [S, k, c, d] = v; return arr(S * (k - c - d) / (k - c), 6); },
  'pass-08 | Schémas d\'étude et biais : juger des affirmations': (q) => multi(q, [[/^Partir de/, true], [/tirage au sort équilibre/, true], [/intention de traiter/, true], [/se souviennent mieux/, true], [/^L'âge peut/, true], [/estimer directement/, false], [/supprime un biais/, false], [/transversale/, false], [/n'ont pas été mesurés/, false], [/toujours le choix/, false]]),
  'pass-08 | Survie à partir d\'un tableau de suivi': (q) => { const n = nums(q.statement)[0], [m, e, c] = q.statement.split('\n').filter((x) => /^\| [MÉC]/.test(x)).map(nums), l = []; m.forEach((t, i) => { for (let k = 0; k < e[i]; k++) l.push([t, 1]); for (let k = 0; k < c[i]; k++) l.push([t, 0]); }); while (l.length < n) l.push([999, 0]); return arr(km(l, m[2]), 2); }, // reconstitution patient par patient
  'pass-08 | Trouver l\'erreur : risque relatif d\'une cohorte': (q) => { const [n, a, m, c] = nums(q.statement); return fausse(q, [a / n, c / m, [a * m / (n * c), 2]]); },
  'pass-08 | Corriger l\'erreur : risque relatif d\'une cohorte': (q) => { const [n, a, m, c] = nums(q.statement); return arr(a * m / (n * c), 2); },
  'pass-08 | Un lien créé par l\'âge': (q) => { const [x, y] = q.statement.split('\n').filter((l) => /ans/.test(l) && /^\|/.test(l)).map((l) => nums(l).slice(-4)), f = (e, a, n, c) => a * n / (e * c), w = (z) => String(arr(z, 1)).replace('.', ','); return `(${w(f(x[0] + y[0], x[1] + y[1], x[2] + y[2], x[3] + y[3]))} ; ${w(f(...x))})`; },
  'pass-08 | Lire les résultats d\'un essai : juger des affirmations': (q) => {
    const [n, r0, r1] = nums(q.statement), [a, b] = crochet(q.statement);
    return multi(q, (t) => {
      const v = nums(t);
      if (/^La différence est/.test(t)) return a * b > 0;
      if (/il faut traiter/.test(t)) { let k = 1; while (k * (r0 - r1) < 100) k++; return v[0] === k; }
      if (/^Le risque relatif/.test(t)) return v[0] === arr(r1 / r0, 2);
      if (/et non \$0\$/.test(t) || /quatre fois/.test(t)) return true;
      if (/évite un accident chez/.test(t) || /garantit/.test(t)) return false;
      throw new Error(t);
    });
  },
  'pass-08 | Nombre de patients par groupe': (q) => { const v = nums(q.statement), p = v[0] / 100, r = v[1] / 100; let n = 1; while ((p - r) / Math.sqrt((p * (1 - p) + r * (1 - r)) / n) < 1.96 + 0.84) n++; return n; },
  'pass-08 | Survie à partir de la liste des patients': (q) => { const l = q.statement.split('\n').find((x) => / ; /.test(x)).split(' ; ').map((x) => [nums(x.replace(/\^\{\+\}/, ''))[0], /\+/.test(x) ? 0 : 1]); return arr(km(l, nums(q.statement.split('**')[3])[0]), 2); },
  'pass-08 | De l\'odds ratio au risque relatif': (q) => { const [o, p] = nums(q.statement), r = p / 100; let a = 0, b = 1; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (m * (1 - r) / ((1 - m) * r) < o) a = m; else b = m; } return arr(a / r, 2); }, // risque cherché par dichotomie
  // ------------------------------------------------------------------ pass-09
  'pass-09 | De l\'incertitude relative à l\'encadrement': (q) => { const [p, v] = nums(q.statement), f = (x) => String(arr(x, 4)).replace('.', ','); return `[${f(v * (100 - p) / 100)} ; ${f(v * (100 + p) / 100)}]`; },
  'pass-09 | Dimension d\'un produit ou d\'un quotient': (q) => { const l = grab(q.statement, /Dimensions : .*?\$(.+?)\$ ; .*?\$(.+?)\$/), s = /quotient/.test(q.statement) ? -1 : 1, a = dim(l[1]), b = dim(l[2]); return `(${a.map((x, i) => x + s * b[i]).join(' ; ')})`; },
  'pass-09 | Approcher une valeur par la tangente': (q) => {
    const f = /sqrt/.test(q.statement) ? Math.sqrt : /ln/.test(q.statement) ? Math.log : /x\^\{3\}/.test(q.statement) ? (x) => x ** 3 : (x) => 1 / x, t = q.statement.replace(/\{,\}/g, '.'), a = +grab(t, /abscisse \$(\d+)\$/)[1], b = +grab(t, /approchée de \$f\(([\d.]+)\)/)[1], e = 1e-4 * a;
    return arr(f(a) + (b - a) * (f(a + e) - f(a - e)) / (2 * e), 5); // nombre dérivé numérique
  },
  'pass-09 | Effet d\'une petite variation': (q) => { const t = q.statement, n = /inversement/.test(t) ? -4 : /puissance \$4/.test(t) ? 4 : /cube/.test(t) ? 3 : /carré de/.test(t) ? 2 : 0.5, d = nums(t.slice(t.indexOf('. ')))[0] * (/augmente/.test(t) ? 1 : -1), e = 1e-5; return arr(((1 + e * d) ** n - 1) / e, 1); },
  'pass-09 | Homogénéité d\'une formule : juger des affirmations': (q) => multi(q, [[/pi R\^\{3\}/, true], [/est une durée/, true], [/C_0e/, true], [/pi R\^\{2\}v/, true], [/clairance/, true], [/4\\pi R\$/, false], [/additionner/, false], [/forcément juste/, false], [/ln\(V\)/, false], [/accélération/, false]]),
  'pass-09 | Dérivée partielle de l\'indice de masse corporelle': (q) => { const m = nums(q.statement.split('**')[1]).slice(-2), f = (h) => m[0] / (h * h), e = 1e-4; return arr((f(m[1] + e) - f(m[1] - e)) / (2 * e), 1); },
  'pass-09 | Dérivée partielle d\'une concentration': (q) => { const [D, V] = nums(q.statement.split('**')[1]).slice(-2), e = 1e-4; return arr(/partial D\}/.test(q.statement) ? ((D + e) / V - (D - e) / V) / (2 * e) : (D / (V + e) - D / (V - e)) / (2 * e), 6); },
  'pass-09 | Incertitude-type d\'une somme ou d\'une différence': (q) => { const [a, b] = nums(q.statement); let s = 0; for (const x of [-a, a]) for (const y of [-b, b]) s += (x - y) ** 2 / 4; return arr(Math.sqrt(s), 4); },
  'pass-09 | Incertitude maximale ou incertitude-type ?': (q) => { const [a, b] = nums(q.statement), f = (x) => String(arr(x, 4)).replace('.', ','); let s = 0, m = 0; for (const x of [-a, a]) for (const y of [-b, b]) { s += (x + y) ** 2 / 4; m = Math.max(m, x + y); } return `(${f(Math.sqrt(s))} ; ${f(m)})`; },
  'pass-09 | Dimension d\'une constante physique': (q) => { // changement d'unités : on multiplie les unités de base par 2 et l'on regarde de combien change la constante
    const t = q.statement, D = { F: [1, 1, -2], P: [1, -1, -2], Q: [0, 3, -1], R: [0, 1, 0], v: [0, 1, -1], x: [0, 1, 0], t: [0, 0, 1], h: [0, 1, 0], r: [1, -3, 0], S: [0, 2, 0], E: [1, 2, -2], l: [0, 1, 0] };
    const F = [[/6\\pi\\eta/, 'F-R-v'], [/mathcal\{R\}\\,Q/, 'P-Q'], [/mathcal\{D\}t/, 'x+x-t'], [/gamma/, 'P+R'], [/F = kx/, 'F-x'], [/rho gh/, 'P-r-h'], [/mathcal\{K\}S/, 'Q-S-P'], [/mathcal\{T\}\\ell/, 'F-l'], [/mathcal\{P\}S/, '-S-t'], [/mathcal\{C\}P/, 'E-P-P']].find(([r]) => r.test(t))[1], s = [0, 0, 0];
    for (const m of F.matchAll(/([+-]?)(\w)/g)) D[m[2]].forEach((e, i) => { s[i] += (m[1] === '-' ? -1 : 1) * e; }); return `(${s.join(' ; ')})`;
  },
  'pass-09 | Propager une incertitude : juger des affirmations': (q) => { // pire des cas, avec des écarts mille fois plus petits
    const [x, p, y, r] = nums(q.statement), e = 1e-4, rel = (f) => { let m = 0; for (const a of [-1, 1]) for (const b of [-1, 1]) m = Math.max(m, Math.abs(f(x * (1 + a * p * e), y * (1 + b * r * e)) / f(x, y) - 1)); return m / e; };
    return multi(q, (t) => {
      const v = dernier(t);
      if (/absolue sur \$x\$/.test(t)) return proche(v, x * p / 100, 1e-6);
      if (/x - y/.test(t)) return proche(v, rel((a, b) => a - b) * Math.abs(x - y) / 100, 1e-6);
      if (/\$xy\$/.test(t)) return proche(v, rel((a, b) => a * b), 0.003);
      if (/dfrac\{x\}\{y\}/.test(t)) return proche(v, rel((a, b) => a / b), 0.003);
      if (/x\^\{3\}/.test(t)) return proche(v, rel((a) => a ** 3), 0.003);
      if (/sqrt/.test(t)) return proche(v, rel((a, b) => Math.sqrt(b)), 0.003);
      throw new Error(t);
    });
  },
  'pass-09 | Trouver l\'erreur : incertitude sur une concentration': (q) => { const [D, d, V, v] = nums(q.statement), a = 100 * d / D, b = 100 * v / V; return fausse(q, [D / V, a, b, a + b, D / V * (a + b) / 100]); },
  'pass-09 | Corriger l\'erreur : incertitude sur une concentration': (q) => { const [D, d, V, v] = nums(q.statement); return arr(d / V + D * v / (V * V), 4); }, // différentielle totale
  'pass-09 | Trouver une loi par ses dimensions': (q) => { // recherche exhaustive des exposants demi-entiers
    const t = q.statement.split('sous la forme')[0], g = [...t.matchAll(/\(en \$(.+?)\$\)/g)].map((m) => dim(m[1])), c = g.length === 3 ? g : [/vitesse \$v\$/.test(t) ? [0, 1, -1] : null, ...g], [z, x, y] = c;
    for (let a = -4; a <= 4; a += 0.5) for (let b = -4; b <= 4; b += 0.5) if (z.every((e, i) => e === a * x[i] + b * y[i])) return `(${String(a).replace('.', ',')} ; ${String(b).replace('.', ',')})`;
    throw new Error('exposants');
  },
  'pass-09 | Précision nécessaire sur une mesure': (q) => { const t = q.statement, n = +grab(t, /à \$[Rv]\^\{(\d)\}\$/)[1], v = nums(t.replace(/\$[Rv]\^\{\d\}\$/, '')), e = 1e-7, x = (1 + e * v[0]) ** (1 / n) - 1; return /précision relative/.test(t) ? arr(x / e, 2) : arr(v[1] * x / e / 100, 4); },
  'pass-09 | Bilan d\'incertitude : juger des affirmations': (q) => {
    const f = grab(q.statement, /f = (.+?)\$, où/)[1], [p, r, s] = nums(q.statement.slice(q.statement.indexOf('mesurés'))), w = nums(q.statement.slice(q.statement.indexOf('On trouve')))[0], e = 1e-5;
    const g = /x\^\{2\}y/.test(f) ? (x, y, z) => x * x * y / z : /sqrt/.test(f) ? (x, y, z) => x * y * y / Math.sqrt(z) : /x\^\{4\}/.test(f) ? (x, y, z) => x ** 4 * y / z : (x, y, z) => x * y / (z * z), rel = (a, b, c) => (Math.max(...[-1, 1].flatMap((i) => [-1, 1].flatMap((j) => [-1, 1].map((k) => g(1 + i * a * e, 1 + j * b * e, 1 + k * c * e))))) - 1) / e, T = rel(p, r, s), l = { x: rel(p, 0, 0), y: rel(0, r, 0), z: rel(0, 0, s) };
    return multi(q, (t) => {
      const v = dernier(t);
      if (/^L'incertitude relative sur/.test(t)) return proche(v, T, 2e-3);
      if (/^L'incertitude absolue/.test(t)) return proche(v, w * T / 100, 2e-3);
      if (/plus grande part/.test(t)) { const k = grab(t, /mesure de \$(\w)\$/)[1]; return Object.values(l).every((y) => y <= l[k]); }
      if (/au dénominateur/.test(t)) return T < rel(p, r, 0);
      if (/deux fois plus/.test(t)) return proche(rel(p / 2, r / 2, s / 2), T / 2, 1e-3);
      if (/réglage/.test(t)) return false;
      throw new Error(t);
    });
  },
  'pass-09 | Une petite différence de grandes valeurs': (q) => { const v = nums(q.statement), [a, d, b, e] = v; return arr(100 * ((a + d - (b - e)) / (a - b) - 1), 1); },
  'pass-09 | Combien de mesures répéter ?': (q) => { const [s, c] = nums(q.statement); let n = 1; while (s / Math.sqrt(n) > c + 1e-9) n++; return n; },
  'pass-09 | Baisse de pH et concentration': (q) => { const [a, b] = nums(q.statement); return arr(Math.exp(-b * Math.LN10) / Math.exp(-a * Math.LN10), 1); },
  // ------------------------------------------------------------------ pass-10 (aires et concentrations recalculées par intégration ou par simulation)
  'pass-10 | Volume de distribution': (q) => { const [D, C] = nums(q.statement); return arr(D / C, 4); },
  'pass-10 | Concentration juste après l\'injection': (q) => { const [D, V] = nums(q.statement); return arr(D / V, 4); },
  'pass-10 | Dose pour une concentration visée': (q) => { const [V, C] = nums(q.statement); let D = 0; for (let i = 0; i < V; i++) D += C; return arr(D, 4); },
  'pass-10 | Clairance à partir de k et V': (q) => { const [k, V] = nums(q.statement.replace(/h\$\^\{-1\}\$/g, '')), D = 100; return arr(D / (aireExp(D / V, k)), 3); }, // dose divisée par l'aire sous la courbe
  'pass-10 | Constante d\'élimination à partir de la clairance': (q) => { const [Cl, V] = nums(q.statement); let a = 0, b = 2; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (m * V < Cl) a = m; else b = m; } return arr(a, 6); },
  'pass-10 | Biodisponibilité à dose égale': (q) => { const [a, b] = nums(q.statement); return arr(b / a * 100, 4); },
  'pass-10 | Une injection intraveineuse : juger des affirmations': (q) => {
    const [D, V, T] = nums(q.statement), c = D / V, C = (t) => c * 2 ** (-t / T); let k = 0, h = 1; while (h > 1e-9) { while (Math.exp(-(k + h) * T) >= 0.5) k += h; h /= 10; } const A = aireExp(c, k);
    return multi(q, (t) => {
      const v = nums(t.replace(/h\$\^\{-1\}\$/, ''));
      if (/initiale/.test(t)) return proche(v[0], c, 1e-6);
      if (/^Après/.test(t)) return proche(v[1], C(v[0]), 1e-4);
      if (/constante/.test(t)) return v[0] === arr(k, 3);
      if (/clairance/.test(t)) return v[0] === arr(D / A, 1);
      if (/est d'environ .* mg·h/.test(t)) return v[0] === arr(A);
      if (/demi-vie double/.test(t)) return false;
      if (/courbe double/.test(t)) return true;
      throw new Error(t);
    });
  },
  'pass-10 | Clairance à partir de l\'aire sous la courbe': (q) => { const v = nums(q.statement); return arr(v[0] / v[v.length - 1], 4); },
  'pass-10 | Exposition et insuffisance rénale': (q) => { const [D, A, f] = nums(q.statement), Cl = D / A / f; return arr(A * Cl, 4); },
  'pass-10 | Demi-vie lue sur une courbe d\'élimination': (q) => { const p = [...label(q).matchAll(/\(([\d,]+) ; ([\d,]+)\)/g)].map((m) => [m[1], m[2]].map((x) => +x.replace(',', '.'))); const T = (p[2][0] - p[0][0]) * Math.log(2) / Math.log(p[0][1] / p[2][1]); return `(${String(p[0][1]).replace('.', ',')} ; ${arr(T, 4)})`; },
  'pass-10 | Dose retrouvée sur une courbe': (q) => { const V = nums(q.statement)[0], c = +grab(label(q), /\(0 ; ([\d,]+)\)/)[1].replace(',', '.'); return arr(V * c, 4); },
  'pass-10 | Une perfusion continue : juger des affirmations': (q) => {
    const R = nums(q.statement)[0], m = grab(label(q), /vaut ([\d,]+) mg\/L à (\d+) h .* plateau ([\d,]+) mg/), S = +m[3].replace(',', '.'), T = +m[2], V = R / S * T / Math.log(2), C = (t, r = R) => euler((x) => r / V - Math.log(2) / T * x, 0, t);
    return multi(q, (t) => {
      const v = nums(t);
      if (/demi-vie du médicament/.test(t)) return proche(C(v[0]), S / 2, 1e-5);
      if (/clairance/.test(t)) return proche(v[0] * S, R, 1e-6);
      if (/^Avec un débit de/.test(t)) return proche(v[1], C(40 * T, v[0]), 1e-4);
      if (/deux fois plus vite/.test(t)) return false;
      if (/quantité éliminée/.test(t)) return true;
      if (/% du plateau/.test(t)) return proche(v[1], 100 * C(v[0]) / S, 1e-5);
      if (/devient nulle/.test(t)) return false;
      throw new Error(t);
    });
  },
  'pass-10 | Maximum et minimum à l\'équilibre': (q) => { const [D, tau, V, T] = nums(q.statement); let c = 0, a = 0; for (let i = 0; i < 200; i++) { a = c * 2 ** (-tau / T); c = a + D / V; } const f = (x) => String(arr(x, 4)).replace('.', ','); return `(${f(c)} ; ${f(a)})`; }, // deux cents injections simulées
  'pass-10 | Concentration moyenne à l\'équilibre': (q) => { const [D, t, F, Cl] = nums(q.statement), V = 10, k = Cl / V; let c = 0; for (let i = 0; i < 400; i++) c = c * Math.exp(-k * t) + F / 100 * D / V; return arr(simpson((x) => c * Math.exp(-k * x), 0, t, 400) / t, 3); }, // moyenne sur un intervalle
  'pass-10 | Dose pour une concentration moyenne visée': (q) => { const [c, t, F, Cl] = nums(q.statement); return arr(c * t * Cl * 100 / F, 3); },
  'pass-10 | Trouver l\'erreur : clairance à partir de deux dosages': (q) => { const [a, b, d, V] = nums(q.statement), l = arr(Math.log(a / b), 3), k = arr(l / d, 3); return fausse(q, [a / b, l, k, [k * V, 1]]); },
  'pass-10 | Corriger l\'erreur : clairance à partir de deux dosages': (q) => { const [a, b, d, V] = nums(q.statement); return arr(arr(arr(Math.log(a / b), 3) / d, 3) * V, 1); },
  'pass-10 | Démontrer la formule du plateau': (q) => ordre(q, [/On reconnaît/, /Ses solutions/, /condition initiale/, /On remplace/]),
  'pass-10 | Démontrer le maximum à l\'équilibre': (q) => ordre(q, [/Entre deux injections/, /injection suivante ajoute/, /ce nouveau maximum/, /On regroupe/, /On divise/]),
  'pass-10 | Prises répétées : juger des affirmations': (q) => {
    const V = nums(q.statement)[0], [, tau, mx, mn] = grab(label(q), /toutes les (\d+) h, elle remonte à ([\d,]+) mg\/L puis redescend à ([\d,]+)/).map((x) => +String(x).replace(',', '.')), k = Math.log(mx / mn) / tau;
    return multi(q, (t) => {
      const v = nums(t);
      if (/toutes les/.test(t)) return v[0] === tau;
      if (/demi-vie/.test(t) && /est de/.test(t)) return proche(mx * Math.exp(-k * v[0]), mx / 2, 1e-6);
      if (/^Chaque dose/.test(t)) return proche(v[0], (mx - mn) * V, 1e-6);
      if (/saute/.test(t)) return proche(v[0], mx * Math.exp(-2 * k * tau), 1e-6);
      if (/deux fois plus souvent/.test(t)) return true;
      if (/atteint plus vite/.test(t)) return false;
      if (/moyenne/.test(t)) return proche(dernier(t), simpson((x) => mx * Math.exp(-k * x), 0, tau, 200) / tau, 1e-3);
      throw new Error(t);
    });
  },
  'pass-10 | Intervalle maximal entre deux injections': (q) => { const [M, m, T] = nums(q.statement); let t = 0; while (M * 2 ** (-(t + 1e-4) / T) >= m) t += 1e-4; return arr(t, 1); },
  'pass-10 | Demi-vie effective d\'un traceur': (q) => { const [a, b] = nums(q.statement); let x = 0, y = Math.max(a, b); for (let i = 0; i < 60; i++) { const t = (x + y) / 2; if (2 ** (-t / a) * 2 ** (-t / b) > 0.5) x = t; else y = t; } return arr(x, 5); },
  'pass-10 | Clairance après une prise orale': (q) => { const [D, F, A] = nums(q.statement); return arr(D * F / 100 / A, 4); },
  'pass-10 | De l\'exposition à la demi-vie': (q) => { const [D, F, A, V] = nums(q.statement), k = D * F / 100 / A / V; let t = 0; while (Math.exp(-k * (t + 1e-3)) > 0.5) t += 1e-3; return arr(t, 1); },
  // ------------------------------------------------------------------ pass-11 (les données sont reconstituées, puis tout est recalculé)
  'pass-11 | Valeur perdue et point moyen': (q) => { const v = nums(q.statement), n = v[0], x = v.slice(1, n), m = v[n]; return arr(m + x.reduce((s, z) => s + (m - z), 0), 4); }, // les écarts à la moyenne se compensent
  'pass-11 | Retrouver r à partir de la droite': (q) => { const a = nums(q.statement)[0], p = nums(q.statement.slice(q.statement.indexOf('Elle')))[0]; let r = 0; while ((r + 0.001) ** 2 <= p / 100 + 1e-9) r = arr(r + 0.001, 3); return a > 0 ? r : -r; },
  'pass-11 | Résidu d\'une observation': (q) => { const [a, b, x, y] = nums(q.statement.replace(/x - (\d)/, 'x + -$1')); return arr(y - (a * x + b), 4); },
  'pass-11 | Covariance à partir des écarts': (q) => { const [x, y] = tab(q); return arr(stat(x.map((z) => z + 100), y.map((z) => z + 50)).c, 4); },
  'pass-11 | Résultats résumés : juger des affirmations': (q) => {
    const [n, mx, my, sx, sy, c] = nums(q.statement), X = faux2(mx, my, sx, sy, c), S = stat(X[0], X[1]);
    return multi(q, (t) => {
      const v = dernier(t);
      if (/corrélation est/.test(t)) return proche(v, S.r, 1e-6);
      if (/pente/.test(t)) return proche(v, S.a, 1e-6);
      if (/explique/.test(t)) return proche(v, 100 * S.r ** 2, 1e-5);
      if (/prédit/.test(t)) return proche(v, S.a * nums(t)[0] + S.b, 1e-6);
      if (/au moins un des patients/.test(t)) return false;
      if (/a forcément/.test(t)) return false;
      if (/en mois/.test(t)) return proche(stat(X[0].map((z) => 12 * z), X[1]).r, S.r, 1e-9);
      throw new Error(t);
    });
  },
  'pass-11 | Du coefficient de corrélation à la pente': (q) => { const [r, sx, sy] = nums(q.statement); return arr(stat(...faux2(0, 0, sx, sy, r * sx * sy)).a, 5); },
  'pass-11 | De la pente au coefficient de corrélation': (q) => { const [a, sx, sy] = nums(q.statement); return arr(stat(...faux2(0, 0, sx, sy, a * sx * sx)).r, 5); },
  'pass-11 | Équation de la droite à partir de r': (q) => { const [r, mx, my, sx, sy] = nums(q.statement), S = stat(...faux2(mx, my, sx, sy, r * sx * sy)), f = (x) => String(arr(x, 4)).replace('.', ','); return `(${f(S.a)} ; ${f(S.b)})`; },
  'pass-11 | Équation lue sur un nuage': (q) => { const [x, y] = nuageDe(q), S = stat(x, y), f = (z) => String(arr(z, 4)).replace('.', ','); return `(${f(S.a)} ; ${f(S.b)})`; }, // moindres carrés sur les points de la figure
  'pass-11 | Lire un nuage : juger des affirmations': (q) => {
    const [x, y] = nuageDe(q), S = stat(x, y);
    return multi(q, (t) => {
      if (/est (positif|négatif)\.$/.test(t) && /corrélation/.test(t)) return (S.r > 0) === /positif/.test(t);
      if (/comme la pente/.test(t)) return proche(nums(t)[0], S.r, 1e-3);
      if (/point moyen/.test(t)) return proche(dernier(t), y.reduce((s, z) => s + z, 0) / y.length, 1e-6);
      if (/d'abscisse/.test(t)) { const i = x.indexOf(nums(t)[0]); return (y[i] > S.a * x[i] + S.b) === /au-dessus/.test(t); }
      if (/exactement égal/.test(t)) return Math.abs(S.r) > 0.99999;
      if (/avec confiance/.test(t)) return dernier(t) <= Math.max(...x);
      if (/somme des six/.test(t)) return Math.abs(y.reduce((s, z, i) => s + z - S.a * x[i] - S.b, 0)) < 1e-9;
      throw new Error(t);
    });
  },
  'pass-11 | Transformer les données : juger des affirmations': (q) => {
    const [r, a] = nums(q.statement), [x, y] = faux2(3, 7, 1, a / r, a), S = (f, g) => stat(x.map(f), y.map(g)), I = (z) => z;
    return multi(q, (t) => {
      const v = dernier(t), k = nums(t)[0];
      if (/multiplie/.test(t)) { const s = S((z) => k * z, I); return proche(v, /pente/.test(t) ? s.a : s.r, 1e-6); }
      if (/ajoute/.test(t)) return proche(v, S(I, (z) => z + 5).a, 1e-6);
      if (/nouvelle pente/.test(t)) return proche(stat(y, x).a, 1 / a, 1e-6);
      if (/échange/.test(t)) return proche(v, stat(y, x).r, 1e-6);
      if (/opposé/.test(t)) return proche(v, S(I, (z) => -z).r, 1e-6);
      throw new Error(t);
    });
  },
  'pass-11 | Convertir la pente d\'une droite': (q) => { // deux points de la droite, convertis séparément
    const t = q.statement, a = nums(t.slice(t.indexOf('vaut')))[0], u = grab(t, /pente en (.+?)\./)[1], [f, g] = { 'mmHg par milligramme': [(y) => y, (x) => x * 1000], 'mmHg par décennie': [(y) => y, (x) => x / 10], 'grammes par jour': [(y) => y * 1000, (x) => x * 7], 'centimètres par mois': [(y) => y * 100, (x) => x * 12], 'L/h par an': [(y) => y * 60 / 1000, (x) => x] }[u], w = (f(a * 9 + 2) - f(a * 4 + 2)) / (g(9) - g(4));
    return arr(w, /Arrondir/.test(t) ? 1 : 5);
  },
  'pass-11 | Trouver l\'erreur : droite de régression': (q) => { const [mx, my, xy, s] = nums(q.statement), c = xy - mx * my, a = c / (s * s); return fausse(q, [mx * my, c, a, my - a * mx]); },
  'pass-11 | Corriger l\'erreur : droite de régression': (q) => { const [mx, my, xy, s] = nums(q.statement), S = stat(...faux2(mx, my, s, 1000, xy - mx * my)); return arr(S.b, 3); },
  'pass-11 | Démontrer que la somme des résidus est nulle': (q) => ordre(q, [/On additionne/, /On remplace les sommes/, /la parenthèse/, /^Donc/]),
  'pass-11 | Démontrer le lien entre la pente et r': (q) => ordre(q, [/Par définition/, /On isole/, /On remplace/, /On simplifie/]),
  'pass-11 | Corrélation et conclusion : juger des affirmations': (q) => { const [, r, p] = nums(q.statement); return multi(q, (t) => { if (/on rejette/.test(t)) return p < 0.05; if (/explique environ/.test(t)) return proche(nums(t)[0], 100 * r * r, 1e-6); if (/peut expliquer/.test(t)) return true; if (/cause à effet|très fort|chances|suffirait/.test(t)) return false; throw new Error(t); }); },
  'pass-11 | Coefficient de corrélation d\'un petit tableau': (q) => arr(stat(...tab(q)).r, 2),
  'pass-11 | Plus petite corrélation significative': (q) => { const n = grab(q.statement, /n = (\d+)/)[1], t = +grab(q.statement.replace(/\{,\}/g, '.'), /geq ([\d.]+)/)[1]; let a = 0, b = 1; for (let i = 0; i < 60; i++) { const r = (a + b) / 2; if (r * Math.sqrt(n - 2) / Math.sqrt(1 - r * r) < t) a = r; else b = r; } return arr(a, 2); },
  'pass-11 | Effet d\'une valeur aberrante': (q) => { const [x, y] = tab(q), f = (z) => String(arr(z, 4)).replace('.', ','); return `(${f(stat(x, y).a)} ; ${f(stat(x.slice(0, 4), y.slice(0, 4)).a)})`; },
  'pass-11 | Deux droites de régression': (q) => { const [a, c] = nums(q.statement), sy = Math.sqrt(a / c); return arr(a * 1 / sy, 5); }, // avec s_x = 1 : cov = a et s_y² = a / a'
};
