'use strict';
/**
 * Recalcul indépendant des familles de js/complementsSante.js (appelé par test_complements_sup.js).
 * Clé « chapitre | titre ». Chaque fonction relit l'énoncé et retrouve la réponse par une autre voie ; outils communs : sup_tools.js.
 */
const { grab, multi, ordre, simpson } = require('./sup_tools');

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

module.exports = {
  // ------------------------------------------------------------------ sante-01
  'sante-01 | Préfixe et puissance de 10': (q) => { const m = grab(q.statement, /\$1\$ (\S+) \$= 10\^\{?n\}?\$ (\S+?)\.\n/); return Math.log10(unite(m[1]) / unite(m[2])); },
  'sante-01 | Ordre de grandeur': (q) => {
    const m = grab(q.statement, /\$([\d{},]+)\$ (\S+?)\.\n[\s\S]*10\^\{?n\}?\$ (\S+?)\. /), v = nums(m[1])[0] * unite(m[2]) / unite(m[3]);
    let best = null; for (let n = -20; n <= 5; n++) if (best === null || Math.abs(v - 10 ** n) < Math.abs(v - 10 ** best)) best = n; // distance directe
    return best;
  },
  'sante-01 | Convertir une unité composée': (q) => { const m = grab(q.statement, /\$([\d{},\\]+)\$ (\S+\/\S+?)\.\n\n\*\*Quelle est cette valeur en (\S+) \?/); return arr(nums(m[1])[0] * unite(m[2]) / unite(m[3]), 6); },
  'sante-01 | Ranger des concentrations': (q) => [...q.statement.matchAll(/\*\*([A-D])\.\*\* \$([^$]+)\$ (\S+)/g)].map((m) => [m[1], nums(m[2])[0] * unite(m[3])]).sort((a, b) => a[1] - b[1]).map((x) => x[0]).join(''),
  'sante-01 | Conversions : juger des égalités': (q) => multi(q, (t) => { const m = grab(t, /^\$([^$]+)\$ (\S+) \$= ([^$]+)\$ (\S+)$/); return proche(nums(m[1])[0] * unite(m[2]), nums(m[3])[0] * unite(m[4])); }),
  'sante-01 | Trouver l\'erreur : conversion en chaîne': (q) => { const [m, V] = nums(q.statement); return fausse(q, [m * 1e3, m * 1e6, m * 1e6 / V]); },
  'sante-01 | Corriger l\'erreur : conversion en chaîne': (q) => { const [m, V] = nums(q.statement); return m * unite('g') / (V * unite('mL')) / unite('µg/mL'); },
  'sante-01 | Compter les globules d\'une goutte': (q) => { const [c] = scis(q.statement), V = +grab(q.statement, /prélève \$(\d+)\$ µL/)[1]; return sci(c / unite('mm³') * V * unite('µL')); },
  'sante-01 | Repérer un surdosage': (q) => { const [p, m] = nums(q.statement); return Math.round(m * unite('mg') / (p * unite('µg'))); },
  'sante-01 | Numération sanguine : juger des calculs': (q) => {
    const [h, l, p] = scis(q.statement), S = +grab(q.statement, /estimé à \$(\d)\$ L/)[1], mm3 = (u) => 1e6 * u; // mm³ dans u litres
    return multi(q, (t) => {
      const v = scis(t)[0];
      if (/plaquettes par litre/.test(t)) return proche(v, p * mm3(1), 1e-6);
      if (/en tout/.test(t)) return proche(v, h * mm3(S), 1e-6);
      if (/tube/.test(t)) return proche(v, l * mm3(0.01), 1e-6);
      if (/pour un globule blanc/.test(t)) return dernier(t) === arr(h / l);
      if (/pour une plaquette/.test(t)) return vaut(dernier(t), h / p);
      if (/plus de plaquettes/.test(t)) return p > h;
      throw new Error(t);
    });
  },
  'sante-01 | Compter des molécules': (q) => { const c = +grab(q.statement, /\$(\d+)\$ nmol/)[1], V = +grab(q.statement, /\$(\d+)\$ µL/)[1]; return sci(c * unite('nmol') * V * unite('µL') * 6e23); },
  'sante-01 | Masse d\'ADN extraite': (q) => { const m = grab(q.statement, /l'ADN de \$(?:(\d) \\times )?10\^\{(\d)\}\$/); return arr(+(m[1] || 1) * 10 ** +m[2] * 6.6 * unite('pg') / unite('µg'), 6); },
  'sante-01 | Volume d\'une cellule': (q) => { const a = nums(q.statement)[0] * 1e-5; return arr(a ** 3 / 1e-12, 6); }, // arête en dm, volume en L
  'sante-01 | Nombre de cellules dans un tissu': (q) => { const b = nums(q.statement)[0]; let n = 0; for (let x = 0; x + b <= 1000; x += b) n++; return n * n * n; },
  // ------------------------------------------------------------------ sante-02
  'sante-02 | Solution en pourcentage : mg par mL': (q) => arr(nums(q.statement)[0] * unite('g') / (100 * unite('mL')) / unite('mg/mL'), 6),
  'sante-02 | Régler une pompe en mL/h': (q) => { const [V, t] = nums(q.statement), h = /minutes, à/.test(q.statement) ? t / 60 : t; return arr(V / h, Number.isInteger(arr(V / h, 1)) ? 0 : 1); },
  'sante-02 | Durée d\'une perfusion': (q) => { let [V, D] = nums(q.statement), t = 0; while (V > 1e-9) { V -= D / 4; t += 0.25; } return t; }, // simulation quart d'heure par quart d'heure
  'sante-02 | Nombre d\'ampoules à ouvrir': (q) => { const [d, c] = nums(q.statement); let n = 0, m = 0; while (m < d - 1e-9) { m += c; n++; } return n; },
  'sante-02 | Durée à partir du nombre de gouttes': (q) => { const [V, , g, d] = nums(q.statement); let reste = V * g, t = 0; while (reste > 0) { reste -= d; t++; } return t; },
  'sante-02 | Respecter la dose maximale': (q) => { const [p, n, M, m] = nums(q.statement); return p * m > M ? M / n : p * m / n; },
  'sante-02 | Seringue en unités internationales': (q) => { const [V, Q, p, m] = nums(q.statement); return arr(V * p * m / Q, 1); },
  'sante-02 | Reconstituer une poudre': (q) => { const [m, , Vf, d] = nums(q.statement); return arr(d / m * Vf, 4); },
  'sante-02 | Trouver l\'erreur : dose d\'un sirop': (q) => { const [p, n, m, c, v] = nums(q.statement); return fausse(q, [p * m, p * m / n, c / v, p * m / n * v / c]); },
  'sante-02 | Corriger l\'erreur : dose d\'un sirop': (q) => { const [p, n, m, c, v] = nums(q.statement); let ml = 0; while (ml * c / v < p * m / n - 1e-6) ml += 0.1; return arr(ml, 2); },
  'sante-02 | Changer le débit en cours de perfusion': (q) => { let [V, D1, t1, D2] = nums(q.statement), t = 0; while (V > 1e-9) { V -= (t < t1 ? D1 : D2) / 2; t += 0.5; } return t; },
  'sante-02 | Retrouver la dose reçue en µg/kg/min': (q) => { const [Q, V, D, m] = nums(q.statement); return arr(Q * 1e3 * (D / V) / m / 60, 4); },
  'sante-02 | Dilution en deux étapes': (q) => { const C0 = +grab(q.statement, /à \$(\d+)\$ mg\/mL/)[1], F = +grab(q.statement, /complète à \$(\d+)\$ mL/)[1], [, V2, c] = grab(q.statement, /veut \$(\d+)\$ mL de solution à \$(\d+)\$ µg/); return arr(V2 * c / 1000 / C0 * F, 4); },
  'sante-02 | Dose cumulée maximale': (q) => { const [M, d, x] = nums(q.statement); let n = 0; while (x + (n + 1) * d <= M) n++; return n; },
  'sante-02 | Fiche de soins d\'un enfant : juger des calculs': (q) => {
    const [p, n, m, c, F] = nums(q.statement);
    return multi(q, (t) => {
      const y = nums(t);
      if (/reçoit/.test(t)) return y[0] === p * m;
      if (/Une prise contient/.test(t)) return proche(y[0] * n, p * m);
      if (/volume d'une prise/.test(t)) return proche(y[0] * c * n, p * m);
      if (/sirop par jour/.test(t)) return proche(y[0] * c, p * m);
      if (/jours complets/.test(t)) return y[0] * p * m <= F * c && (y[0] + 1) * p * m > F * c;
      if (/même prescription/.test(t)) return y[1] === p * y[0];
      throw new Error(t);
    });
  },
  'sante-02 | Seringue électrique : juger des calculs': (q) => {
    const [Q, V, D, m] = nums(q.statement);
    return multi(q, (t) => {
      const y = nums(t)[0];
      if (/concentration de/.test(t)) return proche(y * V, Q);
      if (/mg par heure/.test(t)) return proche(y / D * V, Q);
      if (/reçoit.*µg\/kg\/min/.test(t)) return proche(y * m * 60 / 1000 / D * V, Q, 1e-6);
      if (/vide/.test(t)) return vaut(y, V / D);
      if (/^Doubler/.test(t)) return true;
      if (/deux fois plus lourd/.test(t)) return false;
      throw new Error(t);
    });
  },
  // ------------------------------------------------------------------ sante-03
  'sante-03 | Retrouver l\'effectif total': (q) => { const [n, p] = nums(q.statement); let N = 1; while (Math.abs(N * p / 100 - n) > 1e-6) N++; return N; },
  'sante-03 | Points de pourcentage et évolution relative': (q) => { const [a, b] = nums(q.statement); return arr((b / a - 1) * 100, 4); },
  'sante-03 | Retrouver une valeur avec un indice': (q) => { const [V, , , , I] = nums(q.statement); return arr(V + V * (I - 100) / 100, 4); },
  'sante-03 | Taux d\'évolution lu sur un diagramme': (q) => { const v = {}; for (const m of label(q).matchAll(/(20\d\d) : (\d+)/g)) v[m[1]] = +m[2]; const m = grab(q.statement, /entre (20\d\d) et (20\d\d)/); return arr((v[m[2]] / v[m[1]] - 1) * 100, 4); },
  'sante-03 | Activité d\'un service : juger des évolutions': (q) => {
    const [a, b, c] = nums(q.statement), taux = (t) => (/retour/.test(t) ? 0 : (/hausse/.test(t) ? 1 : -1) * nums(t)[0]);
    return multi(q, (t) => {
      if (/première et la deuxième année, il/.test(t)) return proche(a * (1 + taux(t) / 100), b);
      if (/deuxième et la troisième année, il/.test(t)) return proche(b * (1 + taux(t) / 100), c);
      if (/première et la troisième année, il/.test(t)) return proche(a * (1 + taux(t) / 100), c);
      if (/^En base/.test(t)) return proche(dernier(t) / 100 * a, c);
      if (/multiplié/.test(t)) return proche(dernier(t) * a, b);
      if (/somme des deux taux/.test(t)) return proche((b - a) / a + (c - b) / b, (c - a) / a);
      throw new Error(t);
    });
  },
  'sante-03 | Réunir deux populations': (q) => { const [n, m, p, k] = nums(q.statement); let d = 0; for (let i = 1; i <= n; i++) d += p / 100; for (let i = 1; i <= m; i++) d += k / 100; return arr(100 * d / (n + m), 1); },
  'sante-03 | Trouver l\'erreur : évolutions successives': (q) => { const [a, b] = nums(q.statement), g = 100 * (1 + a / 100) * (1 - b / 100); return fausse(q, [1 + a / 100, 1 - b / 100, g / 100, g - 100]); },
  'sante-03 | Corriger l\'erreur : évolutions successives': (q) => { const [a, b] = nums(q.statement), x = 1000 + 10 * a; return arr((x - x * b / 100 - 1000) / 10, 4); },
  'sante-03 | Changer d\'année de base': (q) => { const v = nums(q.statement); return arr(100 * v[4] / v[2], 4); },
  'sante-03 | Changer de population de référence': (q) => { const [f, p, k] = nums(q.statement), N = 100000; return arr((N * f / 100) * (p / 100) / (N * k / 100) * 100, 4); },
  'sante-03 | Taux moyen sur plusieurs années': (q) => { const [V, W, n] = nums(q.statement); let lo = -0.9, hi = 3; for (let i = 0; i < 100; i++) { const t = (lo + hi) / 2; let x = V; for (let k = 0; k < n; k++) x *= 1 + t; if (x < W) lo = t; else hi = t; } return arr(lo * 100, 1); }, // dichotomie
  'sante-03 | Nombre d\'années pour atteindre un seuil': (q) => { let [V, t, S] = nums(q.statement), n = 0; const h = /augmente/.test(q.statement); while (h ? V <= S : V >= S) { V *= 1 + (h ? t : -t) / 100; n++; } return n; },
  'sante-03 | Compenser deux hausses': (q) => { const [a, b] = nums(q.statement), p = 100 * (1 + a / 100) * (1 + b / 100); return arr((p - 100) / p * 100, 1); },
  // ------------------------------------------------------------------ sante-04
  'sante-04 | Du taux de variation à la formule': (q) => { const v = nums(q.statement); return `(${v[2]} ; ${String(v[0]).replace('.', ',')})`; },
  'sante-04 | Facteur entre deux instants': (q) => { const v = nums(q.statement), k = v[1], a = v[2], b = v[3]; return arr(Math.log(Math.exp(k * b) / Math.exp(k * a)), 6); },
  'sante-04 | Lire un instant sur une courbe d\'élimination': (q) => { const y = dernier(q.statement); const p = [...label(q).matchAll(/C\((\d+)\) = ([\d,]+)/g)].map((m) => [+m[1], +m[2].replace(',', '.')]); return p.find((x) => proche(x[1], y))[0]; },
  'sante-04 | Modèle d\'élimination : juger des affirmations': (q) => {
    const [C0, k] = nums(q.statement), f = (t) => C0 * Math.exp(k * t);
    return multi(q, (t) => {
      const v = nums(t);
      if (/^\$C\(/.test(t)) return vaut(v[1], f(v[0]));
      if (/baisse d'environ/.test(t)) return v[0] === arr((1 - f(5) / f(4)) * 100);
      if (/vitesse/.test(t)) return proche(v[v.length - 1], (f(1e-6) - f(-1e-6)) / 2e-6, 1e-6);
      if (/même nombre/.test(t) || /négative/.test(t)) return false;
      if (/Pour tout/.test(t)) return proche((f(2 + 1e-6) - f(2 - 1e-6)) / 2e-6, dernier(t) * f(2), 1e-6);
      if (/divisée par/.test(t)) return proche(f(v[0]) * Math.E, C0, 1e-6);
      throw new Error(t);
    });
  },
  'sante-04 | Prolonger un modèle sans calculer $k$': (q) => { const v = nums(q.statement), [A, , a, d, t] = v.slice(v.indexOf(0) > 0 ? 0 : 0).filter((x, i) => !(i === 0 && x < 0)); const k = Math.log(A / a) / d; return arr(A * Math.exp(-k * t), 2); },
  'sante-04 | Trouver l\'erreur : seconde injection': (q) => { const [C0, , k, t] = nums(q.statement), e = arr(Math.exp(k * t), 3); return fausse(q, [k * t, [Math.exp(k * t), 3], arr(C0 * e, 3), arr(C0 * e + C0, 3)]); },
  'sante-04 | Corriger l\'erreur : seconde injection': (q) => { const [C0, , k, t] = nums(q.statement); return arr(C0 * (1 + arr(Math.exp(k * t), 3)), 3); },
  'sante-04 | Démontrer la formule du modèle exponentiel': (q) => ordre(q, [/On pose/, /dérive ce produit/, /se compensent/, /est constante/, /obtient la formule/]),
  'sante-04 | Rédiger la recherche d\'un seuil': (q) => ordre(q, [/traduit la question/, /qui est positif/, /strictement croissante/, /qui est négatif/, /On calcule/]),
  'sante-04 | Remonter à la concentration initiale': (q) => { const [k, t, m] = nums(q.statement); let c = m; const N = 200000; for (let i = 0; i < N; i++) c *= 1 - k * t / N; return arr(c, 1); }, // on remonte le temps pas à pas
  'sante-04 | Prévoir le plateau d\'une perfusion': (q) => { const [, k, t, m] = nums(q.statement); return arr(m / (1 - Math.exp(k * t)), 1); },
  'sante-04 | Dose d\'entretien': (q) => { const v = nums(q.statement), A = v[0], k = v[2], t = v[3]; return arr(simpson((x) => -k * A * Math.exp(k * x), 0, t)); }, // intégrale de la vitesse d'élimination
  'sante-04 | Juste avant la troisième injection': (q) => { const [t, A, k] = nums(q.statement); let c = A; c = c * Math.exp(k * t) + A; return arr(c * Math.exp(k * t), 1); },
  // ------------------------------------------------------------------ sante-05
  'sante-05 | Quantité restante après plusieurs demi-vies': (q) => { let [T, D, t] = nums(q.statement); while (t > 0) { D /= 2; t -= T; } return D; },
  'sante-05 | Demi-vie sans calculatrice': (q) => { const [t, a, b] = nums(q.statement); return arr(t * Math.log(2) / Math.log(a / b), 4); },
  'sante-05 | Comparer deux pH': (q) => { const [a, b] = nums(q.statement); return Math.round(10 ** -a / 10 ** -b); },
  'sante-05 | Demi-vie lue sur une courbe': (q) => { const p = grab(label(q), /C\(0\) = (\d+), C\(([\d,]+)\) = ([\d,]+)/), T = +p[2].replace(',', '.'), k = Math.log(p[1] / +p[3].replace(',', '.')) / T, e = dernier(q.statement); return arr(Math.log(1 / (1 - e / 100)) / k, 4); },
  'sante-05 | Demi-vie : juger des affirmations': (q) => {
    const [T, C0] = nums(q.statement), C = (t, d = 1) => d * C0 * Math.exp(-Math.LN2 / T * t);
    return multi(q, (t) => {
      const v = nums(t);
      if (/^Au bout.*mg\/L/.test(t)) return proche(v[1], C(v[0]), 1e-6);
      if (/constante d'élimination est/.test(t)) return vaut(v[0], Math.LN2 / T);
      if (/a éliminé/.test(t)) return proche(v[1], 100 * (1 - C(v[0]) / C0), 1e-6);
      if (/demi-vie est doublée/.test(t)) return false;
      if (/plus tard/.test(t)) return proche(C(5 + v[0], 2), C(5), 1e-6);
      if (/plus courte/.test(t)) return Math.LN2 / 2 > Math.LN2 / 3;
      if (/même nombre/.test(t)) return proche(C(v[0]) - C(v[1]), C(0) - C(v[0]));
      throw new Error(t);
    });
  },
  'sante-05 | pH après une dilution': (q) => { const [p, f] = nums(q.statement); return arr(-Math.log10(10 ** -p / f), 1); },
  'sante-05 | Durée d\'action à partir de la demi-vie': (q) => { const [T, A, S] = nums(q.statement); let a = 0, b = 200; for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if (A * 0.5 ** (m / T) > S) a = m; else b = m; } return arr(a, 1); },
  'sante-05 | Trouver l\'erreur : temps pour atteindre un seuil': (q) => { const [A, k, S] = nums(q.statement), l = arr(Math.log(S / A), 3); return fausse(q, [S / A, l, [l / k, 1]]); },
  'sante-05 | Corriger l\'erreur : temps pour atteindre un seuil': (q) => { const [A, k, S] = nums(q.statement); return arr(arr(Math.log(S / A), 3) / k, 1); },
  'sante-05 | Démontrer la formule de la demi-vie': (q) => ordre(q, [/Par définition/, /On remplace/, /On divise par \$C_0/, /On prend le log/, /On utilise/]),
  'sante-05 | Démontrer la formule du temps de doublement': (q) => ordre(q, [/Par définition/, /On remplace/, /On divise par \$N_0/, /On prend le log/, /D = \\dfrac/]),
  'sante-05 | Augmenter la dose pour agir plus longtemps': (q) => { const [T, t, f] = nums(q.statement), seuil = 0.5 ** (t / T); let x = t; while (f * 0.5 ** (x / T) > seuil) x += 0.0005; return arr(x, 1); },
  'sante-05 | Intervalle entre deux prises': (q) => { const v = nums(q.statement), b = v[0], a = v[1], k = v[3]; let t = 0; while (a * Math.exp(k * t) > b) t += 0.0005; return arr(t, 1); },
  'sante-05 | Temps de génération d\'une bactérie': (q) => { const [h, a, b] = nums(q.statement); let n = 0, x = a; while (x < b) { x *= 2; n++; } return h * 60 / n; },
  // ------------------------------------------------------------------ sante-06
  'sante-06 | Vitesse lue sur une tangente': (q) => { const m = grab(label(q).replace(/(\d),(\d)/g, '$1.$2'), /\((\S+) ; (\S+)\) et \((\S+) ; (\S+)\)/).slice(1).map(Number); return arr((m[3] - m[1]) / (m[2] - m[0]), 6); },
  'sante-06 | Vitesse d\'élimination à partir de la concentration': (q) => { const v = nums(q.statement), k = v[0], c = v[v.length - 2], h = 1e-6; return arr((c * Math.exp(k * h) - c * Math.exp(-k * h)) / (2 * h), 4); }, // dérivée numérique
  'sante-06 | Prévoir une valeur proche': (q) => { const [a, y, , d, b] = nums(q.statement); const p = y - d * a; return arr(d * b + p, 4); },
  'sante-06 | Estimer une vitesse avec deux mesures': (q) => { const [a, y, b, z] = nums(q.statement); return arr((z - y) / (b - a), 3); },
  'sante-06 | Concentration après une prise : juger la courbe': (q) => {
    const m = grab(q.statement.replace(/\{,\}/g, '.'), /C\(t\) = ([\d.]+)t - ([\d.]*)t\^\{2\}/), p = +m[1], a = +(m[2] || 1), f = (t) => p * t - a * t * t, d = (t) => (f(t + 1e-4) - f(t - 1e-4)) / 2e-4;
    const b = p / a; let best = 0; for (let t = 0; t <= b; t += 0.005) if (f(t) > f(best)) best = t;
    return multi(q, (t) => {
      const v = nums(t);
      if (/^Pour tout/.test(t)) { const e = grab(t.replace(/\{,\}/g, '.'), /C'\(t\) = ([\d.]+)(t?) - ([\d.]*)t\$/); return [0.3, 1.7].every((x) => Math.abs(+e[1] * (e[2] ? x : 1) - +(e[3] || 1) * x - d(x)) < 1e-5); }
      if (/est maximale au bout/.test(t)) return Math.abs(v[0] - best) < 0.01;
      if (/concentration maximale/.test(t)) return Math.abs(v[0] - f(best)) < 0.01;
      if (/Juste après/.test(t)) return Math.abs(v[0] - d(0)) < 1e-5;
      if (/en train d'augmenter/.test(t)) return d(v[0]) > 0;
      if (/est nulle/.test(t)) return Math.abs(f(v[0])) < 1e-9;
      if (/Au moment du pic/.test(t)) return false;
      throw new Error(t);
    });
  },
  'sante-06 | Concentration maximale après une prise': (q) => { const m = grab(q.statement.replace(/\{,\}/g, '.'), /C\(t\) = (\d+)t\\,e\^\{-([\d.]*)t\}/), A = +m[1], k = +(m[2] || 1); let b = 0; for (let t = 0; t < 12; t += 0.0005) b = Math.max(b, A * t * Math.exp(-k * t)); return arr(b, 1); },
  'sante-06 | Trouver l\'erreur : vitesse à un instant donné': (q) => { const v = nums(q.statement), A = v[0], k = v[1], t = v[2], e = arr(Math.exp(k * t), 3); return fausse(q, [A * t, A, e, k * e, [A * e * (1 + k * t), 4]]); },
  'sante-06 | Corriger l\'erreur : vitesse à un instant donné': (q) => { const v = nums(q.statement), A = v[0], k = v[1], t = v[2]; return arr(A * (1 + k * t) * arr(Math.exp(k * t), 3), 4); },
  'sante-06 | Moment où une épidémie ralentit': (q) => { const b = +grab(q.statement, /\+ (\d+)t/)[1], N = (t) => -(t ** 3) + b * t * t; let best = 0, r = 0; for (let t = 1; t < 2 * b / 3; t++) { const x = N(t + 0.5) - N(t - 0.5); if (x > r) { r = x; best = t; } } return best; },
  'sante-06 | Rythme maximal d\'une épidémie': (q) => { const b = +grab(q.statement, /\+ (\d+)t/)[1], N = (t) => -(t ** 3) + b * t * t; let r = 0; for (let t = 1; t < 2 * b / 3; t++) r = Math.max(r, (N(t + 1e-3) - N(t - 1e-3)) / 2e-3); return arr(r, 2); },
  'sante-06 | Établir le pic d\'une concentration': (q) => ordre(q, [/est un produit/, /On applique/, /On factorise/, /Ce facteur/, /Le maximum est/]),
  'sante-06 | Retrouver un modèle à partir du pic': (q) => { const [m, t] = nums(q.statement); let lo = 0, hi = 1000; for (let i = 0; i < 80; i++) { const A = (lo + hi) / 2; if (A * t * Math.exp(-1) < m) lo = A; else hi = A; } return arr(lo, 1); },
  'sante-06 | Dose d\'effet maximal': (q) => { const a = +grab(q.statement, /entre \$0\$ et \$(\d+)\$/)[1]; let b = 0; for (let x = 0; x <= a; x++) if (x * x * (a - x) > b * b * (a - b)) b = x; return b; },
  // ------------------------------------------------------------------ sante-07
  'sante-07 | Écrire une relation de récurrence': (q) => { const [p, b] = nums(q.statement), f = (x) => x - x * p / 100 + b; return `(${String(arr(f(1) - f(0), 6)).replace('.', ',')} ; ${f(0)})`; },
  'sante-07 | Dose à un jour donné d\'un protocole': (q) => { const [A, d, c, , j] = nums(q.statement); let x = A; for (let i = 2; i <= j; i++) if ((i - 1) % d === 0) x -= c; return x; },
  'sante-07 | Compter des jours sans se tromper': (q) => { const [a, b] = nums(q.statement); let n = 0; for (let i = a; i <= b; i++) n++; return n; },
  'sante-07 | Compter les prises d\'un traitement': (q) => { const [h, , d] = nums(q.statement); let n = 0; for (let t = 0; t <= d; t += h) n++; return n; },
  'sante-07 | Dose totale d\'un protocole décroissant': (q) => { const [A, c, n] = nums(q.statement); let S = 0, x = A; for (let i = 0; i < n; i++) { S += x; x -= c; } return S; },
  'sante-07 | Plateau lu sur un graphique': (q) => { const [p] = nums(q.statement), l = +grab(label(q), /d'ordonnée (\d+)/)[1]; let D = 0; for (let i = 1; i <= 4000; i++) { let u = 0; for (let k = 0; k < 80; k++) u = u * (1 - p / 100) + i; if (Math.abs(u - l) < 1e-3) D = i; } return D; },
  'sante-07 | Doses répétées : juger des affirmations': (q) => {
    const [D, , e] = nums(q.statement), a = 1 - e / 100, u = [0, D]; for (let i = 2; i < 300; i++) u.push(u[i - 1] * a + D);
    return multi(q, (t) => {
      const v = nums(t);
      const m = t.match(/^\$u_(\d) = /); if (m) return proche(v[0], u[+m[1]], 1e-7);
      if (/^Pour tout/.test(t)) { const s = t.replace(/\{,\}/g, '.'), x = s.match(/= ([\d.]+)\\,u_n \+ (\d+)/), y = s.match(/= ([\d.]+)\(u_n \+ (\d+)\)/); return x ? proche(x[1] * u[2] + +x[2], u[3], 1e-7) : proche(y[1] * (u[2] + +y[2]), u[3], 1e-7); }
      if (/long terme/.test(t)) return proche(v[0], u[299], 1e-6);
      if (/le plateau double/.test(t)) return true;
      if (/deux fois plus vite/.test(t)) return false;
      if (/arithmétique/.test(t)) return proche(u[3] - u[2], u[2] - u[1]);
      throw new Error(t);
    });
  },
  'sante-07 | Séance où un objectif est dépassé': (q) => { const [a, , b, S] = nums(q.statement); let n = 1, x = a; while (x <= S) { x += b; n++; } return n; },
  'sante-07 | Démontrer qu\'une suite auxiliaire est géométrique': (q) => ordre(q, [/définition au rang/, /On remplace/, /On regroupe/, /On factorise/, /On reconnaît/]),
  'sante-07 | Trouver l\'erreur : somme des cas d\'une épidémie': (q) => { const [a, r, n] = nums(q.statement); let S = 0; for (let i = 0; i < n; i++) S += r ** i; return fausse(q, [n, r ** n, S, a * S]); },
  'sante-07 | Corriger l\'erreur : somme des cas d\'une épidémie': (q) => { const [a, r, n] = nums(q.statement); let S = 0, x = a; for (let i = 0; i < n; i++) { S += x; x *= r; } return S; },
  'sante-07 | Calculer un terme éloigné': (q) => { const u0 = +grab(q.statement, /u_0 = (\d+)/)[1], [, a, b] = grab(q.statement.replace(/\{,\}/g, '.'), /= ([\d.]+)\\,u_n \+ ([\d.]+)/), n = +grab(q.statement, /Calcule \$u_\{(\d+)\}/)[1]; let u = u0; for (let i = 0; i < n; i++) u = a * u + +b; return arr(u); },
  'sante-07 | Nombre de prises pour approcher le plateau': (q) => { const v = nums(q.statement), a = v[0] / 100, p = v[v.length - 1] / 100, l = 1 / (1 - a); let u = 1, n = 1; while (u <= p * l) { u = a * u + 1; n++; } return n; },
  'sante-07 | Choisir la dose pour un plateau visé': (q) => { const [e, l] = nums(q.statement), a = 1 - e / 100; for (let D = 1; D < 5000; D++) { let u = 0; for (let i = 0; i < 200; i++) u = a * u + D; if (Math.abs((/juste avant/.test(q.statement) ? u - D : u) - l) < 1e-6) return D; } return null; },
  'sante-07 | Retrouver la part éliminée': (q) => { const [D, l] = nums(q.statement); for (let p = 1; p < 100; p++) if (Math.abs((1 - p / 100) * l + D - l) < 1e-9) return p; return null; },
  'sante-07 | Dose de charge': (q) => { const [D, e] = nums(q.statement); let u = 0; for (let i = 0; i < 400; i++) u = u * (1 - e / 100) + D; return arr(u, 4); },
  // ------------------------------------------------------------------ sante-08
  'sante-08 | Lire un arbre et calculer une intersection': (q) => {
    const t = label(q).replace(/(\d),(\d)/g, '$1.$2'), x = nums(t), m = grab(q.statement, /P\\left\((.+?) \\cap (.+?)\\right\)/), i = /overline/.test(m[1]) ? 1 : 0, j = /overline/.test(m[2]) ? 1 : 0;
    return arr(10000 * x[i] * x[2 + 2 * i + j]) / 10000;
  },
  'sante-08 | Effectif attendu': (q) => { const [N, p, s] = nums(q.statement); return arr(N * p * s / 10000, 4); },
  'sante-08 | Nombre de tests positifs attendu': (q) => { const [N, p, s, f] = nums(q.statement); return arr(N * (p * s + (100 - p) * f) / 10000, 4); },
  'sante-08 | Choisir le bon total dans un tableau': (q) => {
    const [, a, b, c, d] = nums(q.statement), t = q.statement.split('**')[1];
    if (/^Parmi les (fumeurs|patients traités)/.test(t)) return a / (a + b);
    if (/^Parmi/.test(t)) return a / (a + c);
    if (/ne fume pas, quelle|reçu le placebo, quelle/.test(t)) return d / (c + d);
    return c / (a + c);
  },
  'sante-08 | Dépistage : juger des affirmations': (q) => {
    const [N, p, se, sp] = nums(q.statement), f = (pr) => { const M = N * pr / 100; return { VP: M * se / 100, FN: M * (1 - se / 100), VN: (N - M) * sp / 100, FP: (N - M) * (1 - sp / 100) }; }, e = f(p);
    return multi(q, (t) => {
      const v = nums(t)[0];
      if (/vrais positifs/.test(t)) return proche(v, e.VP);
      if (/faux positifs/.test(t)) return proche(v, e.FP, 1e-7);
      if (/faux négatifs/.test(t)) return proche(v, e.FN, 1e-7);
      if (/risque d'être malade\.$/.test(t) && /environ/.test(t)) return v === arr(100 * e.VP / (e.VP + e.FP));
      if (/tests négatifs/.test(t)) return e.FN / (e.FN + e.VN) < v / 100;
      if (/aurait plus de risque/.test(t)) { const g = f(p + 5); return g.VP / (g.VP + g.FP) > e.VP / (e.VP + e.FP); }
      if (/sensibilité du test augmenterait/.test(t)) return false;
      throw new Error(t);
    });
  },
  'sante-08 | Se fier à un test positif': (q) => { const [, , a, b] = nums(q.statement); return arr(1 / (1 + b / a), 2); },
  'sante-08 | Se fier à un test négatif': (q) => { const [N, M, a, b] = nums(q.statement), neg = N - a - b; return arr(1 - (M - a) / neg, 3); },
  'sante-08 | Effectif attendu si deux événements sont indépendants': (q) => { const [N, a, b] = nums(q.statement); return a * b / N; },
  'sante-08 | Écart à l\'indépendance': (q) => { const [N, a, b, x] = nums(q.statement); return arr((x * N - a * b) / (a * N), 6); },
  'sante-08 | Trouver l\'erreur : risque après un test positif': (q) => { const [p, s, c] = nums(q.statement).map((x) => x / 100), a = p * s, b = (1 - p) * (1 - c); return fausse(q, [a, b, a + b, [a / (a + b), 2]]); },
  'sante-08 | Corriger l\'erreur : risque après un test positif': (q) => { const [p, s, c] = nums(q.statement), N = 1e6, m = N * p / 100, a = m * s / 100, b = (N - m) * (100 - c) / 100; return arr(a / (a + b), 2); },
  'sante-08 | Rédiger un calcul de valeur prédictive': (q) => ordre(q, [/On note/, /On multiplie/, /On additionne/, /On divise/, /On conclut/]),
  'sante-08 | Exactement un des deux événements': (q) => { const [a, b] = nums(q.statement); return arr((a + b - a * b) - a * b, 6); },
  'sante-08 | Retrouver la fréquence d\'une maladie': (q) => { const [s, f, t] = nums(q.statement); for (let p = 0; p <= 1000; p++) if (Math.abs(s * p / 1000 + f * (1 - p / 1000) - t) < 1e-7) return p / 10; return null; },
  'sante-08 | Spécificité nécessaire': (q) => { const [p, s, v] = nums(q.statement); let lo = 0, hi = 1; for (let i = 0; i < 80; i++) { const c = (lo + hi) / 2, a = p / 100 * s / 100, b = (1 - p / 100) * (1 - c); if (a / (a + b) < v) lo = c; else hi = c; } return arr(100 * lo, 1); },
  'sante-08 | Confirmer par un second test': (q) => { const [p, s, f] = nums(q.statement).map((x) => x / 100); let c = p / (1 - p); c *= s / f; c *= s / f; return arr(c / (1 + c), 2); }, // cotes successives
  // ------------------------------------------------------------------ sante-09
  'sante-09 | Nombre de chemins d\'un arbre': (q) => { const v = nums(q.statement), n = v[0], k = v[v.length - 1]; let c = 0; for (let i = 0; i < 2 ** n; i++) if ([...i.toString(2)].filter((x) => x === '1').length === k) c++; return c; },
  'sante-09 | Traduire « au moins », « moins de »': (q) => { const n = nums(q.statement)[0], [, m, k] = grab(q.statement, /« Il y a (.+?) \$(\d+)\$/), ok = []; for (let x = 0; x <= n; x++) if ({ 'au moins': x >= k, 'plus de': x > k, 'moins de': x < k, 'au plus': x <= k }[m]) ok.push(x); return `(${ok[0]} ; ${ok[ok.length - 1]})`; },
  'sante-09 | Probabilité d\'un seul chemin': (q) => { const p = nums(q.statement)[1], t = grab(q.statement, /résultats (.*?) \?/)[1]; return arr(t.split(', ').reduce((x, y) => x * (/overline/.test(y) ? 1 - p : p), 1), 8); },
  'sante-09 | Probabilité lue sur un diagramme en bâtons': (q) => { const f = [...label(q).matchAll(/P\(X = (\d+)\) = ([\d,]+)/g)].map((m) => +m[2].replace(',', '.')), k = +grab(q.statement, /au (?:moins|plus) \$(\d+)\$/)[1], h = /au moins \$/.test(q.statement); return arr(f.reduce((x, y, i) => x + ((h ? i >= k : i <= k) ? y : 0), 0), 4); },
  'sante-09 | Coût moyen avec une loi binomiale': (q) => { const [n, p, a, b] = nums(q.statement), l = loi(n, p); return arr(l.reduce((x, y, k) => x + y * (a * k + b), 0), 4); }, // définition de l'espérance
  'sante-09 | Probabilité d\'un intervalle avec les cumulées': (q) => { const l = q.statement.split('\n').filter((x) => /^\|/.test(x)), k = nums(l[0]), F = nums(l[2].replace(/\$P.*?\$/, '')), m = grab(q.statement, /Calcule \$P\((\d+) \\leq X \\leq (\d+)\)/); return arr(F[k.indexOf(+m[2])] - F[k.indexOf(m[1] - 1)], 4); },
  'sante-09 | Probabilité d\'un intervalle à la calculatrice': (q) => { const v = nums(q.statement), m = grab(q.statement, /Calcule \$P\((\d+) \\leq X \\leq (\d+)\)/); return arr(loi(v[0], v[1]).reduce((x, y, k) => x + (k >= m[1] && k <= m[2] ? y : 0), 0), 3); },
  'sante-09 | Loi binomiale : juger des calculs': (q) => {
    const m = grab(q.statement.replace(/\{,\}/g, '.'), /mathcal\{B\}\((\d+) ; ([\d.]+)\)/), n = +m[1], p = +m[2], l = loi(n, p), E = l.reduce((x, y, k) => x + k * y, 0), V = l.reduce((x, y, k) => x + (k - E) ** 2 * y, 0);
    return multi(q, (t) => {
      const v = nums(t);
      if (/P\(X = /.test(t)) return v[1] === arr(l[v[0]], 3);
      if (/geq 1\) \\approx/.test(t)) return v[1] === arr(1 - l[0], 3);
      if (/^\$E/.test(t)) return proche(v[0], E, 1e-7);
      if (/variance/.test(t)) return proche(v[0], V, 1e-7);
      if (/échecs/.test(t)) return v[0] === n && proche(v[1], 1 - p, 1e-7);
      if (/toujours/.test(t)) return false;
      if (/= 1 - P/.test(t)) return proche(l.slice(0, v[0] + 1).reduce((a, b) => a + b, 0), 1 - l.slice(v[0]).reduce((a, b) => a + b, 0));
      throw new Error(t);
    });
  },
  'sante-09 | Loi binomiale ou non : juger des situations': (q) => multi(q, [[/lance \$10\$ fois/, true], [/dans tout le pays/, true], [/naissance donne une fille/, true], [/parents porteurs sains/, true], [/questions à trois choix/, true], [/se transmet entre eux/, false], [/jusqu'au premier/, false], [/on en choisit \$4\$/, false], [/température moyenne/, false], [/appels reçus/, false], [/dépend de l'âge/, false]]),
  'sante-09 | Trouver l\'erreur : loi binomiale': (q) => { const [n, p] = nums(q.statement), c = n * (n - 1) / 2; return fausse(q, [c, [p * p, 4], [(1 - p) ** (n - 2), 4], [c * arr(p * p, 4) * arr((1 - p) ** (n - 2), 4), 3]]); },
  'sante-09 | Corriger l\'erreur : loi binomiale': (q) => { const [n, p] = nums(q.statement); return arr(loi(n, p)[2], 3); },
  'sante-09 | Plage habituelle d\'une loi binomiale': (q) => { const [n, p] = nums(q.statement), l = loi(n, p), E = l.reduce((x, y, k) => x + k * y, 0), sg = Math.sqrt(l.reduce((x, y, k) => x + (k - E) ** 2 * y, 0)); return arr(E + (/inférieure/.test(q.statement) ? -2 : 2) * sg, 4); },
  'sante-09 | Retrouver la probabilité d\'un succès': (q) => { const v = nums(q.statement), n = v[0], z = v[1]; for (let p = 0; p <= 100; p++) if (Math.abs(loi(n, p / 100)[0] - z) < 1e-7) return p / 100; return null; },
  'sante-09 | Surréserver des consultations': (q) => { const [c, p, n] = nums(q.statement); return arr(loi(n, p).slice(c + 1).reduce((a, b) => a + b, 0), 3); },
  'sante-09 | Nombre de succès le plus probable': (q) => { const [n, p] = nums(q.statement), l = loi(n, p); return l.indexOf(Math.max(...l)); },
  // ------------------------------------------------------------------ sante-10
  'sante-10 | Part des patients lue sur une boîte': (q) => 25 * partsBoite(q),
  'sante-10 | Effectif estimé à partir d\'une boîte': (q) => +grab(q.statement, /de \$(\d+)\$ patients/)[1] / 4 * partsBoite(q),
  'sante-10 | Moyenne d\'un tableau d\'effectifs': (q) => { const l = deplie(q.statement); return arr(l.reduce((a, b) => a + b, 0) / l.length, 4); },
  'sante-10 | Rang d\'un quartile': (q) => { const N = nums(q.statement)[0], p = /premier/.test(q.statement) ? 25 : 75; let r = 1; while (100 * r < p * N) r++; return r; },
  'sante-10 | Deux boîtes : juger une comparaison': (q) => {
    const [A, B] = [...label(q).matchAll(/Série [AB] : ([^.]+)/g)].map((m) => nums(m[1]));
    return multi(q, (t) => {
      const v = nums(t);
      if (/^La médiane/.test(t)) return A[2] > B[2];
      if (/interquartile/.test(t)) return A[3] - A[1] > B[3] - B[1];
      if (/étendue/.test(t)) return v[0] === B[4] - B[0];
      if (/environ/.test(t)) return v[0] === 25 * A.indexOf(v[1]);
      if (/Au moins la moitié/.test(t)) return v[0] >= B[2];
      if (/la moyenne du groupe A/.test(t) || /plus de patients/.test(t)) return false;
      throw new Error(t);
    });
  },
  'sante-10 | Quartile d\'un tableau d\'effectifs': (q) => { const l = deplie(q.statement); return quant(l, /premier/.test(q.statement.split('**')[1]) ? 0.25 : 0.75); },
  'sante-10 | Écart interquartile d\'un tableau d\'effectifs': (q) => { const l = deplie(q.statement); return quant(l, 0.75) - quant(l, 0.25); },
  'sante-10 | Moyenne lue sur un diagramme': (q) => { const l = []; for (const m of label(q).matchAll(/(\d+) épisodes? : (\d+)/g)) for (let i = 0; i < +m[2]; i++) l.push(+m[1]); return arr(l.reduce((a, b) => a + b, 0) / l.length, 4); },
  'sante-10 | Corriger une erreur de saisie': (q) => { const [n, m, a, b] = nums(q.statement); return arr(m - (a - b) / n, 4); },
  'sante-10 | Trouver l\'erreur : moyenne pondérée': (q) => { const l = deplie(q.statement), S = l.reduce((a, b) => a + b, 0); return fausse(q, [S, l.length, [S / l.length, 2]]); },
  'sante-10 | Corriger l\'erreur : moyenne pondérée': (q) => { const l = deplie(q.statement); return arr(l.reduce((a, b) => a + b, 0) / l.length, 2); },
  'sante-10 | Médiane d\'une série groupée en classes': (q) => {
    const l = q.statement.split('\n').filter((x) => /^\|/.test(x)), b = nums(l[0]), e = nums(l[2]), N = e.reduce((a, c) => a + c, 0), avant = (x) => e.reduce((a, c, i) => a + c * Math.min(1, Math.max(0, (x - b[2 * i]) / (b[2 * i + 1] - b[2 * i]))), 0);
    let lo = b[0], hi = b[7]; for (let i = 0; i < 80; i++) { const x = (lo + hi) / 2; if (avant(x) < N / 2) lo = x; else hi = x; } return arr(lo, 1);
  },
  'sante-10 | Retrouver un effectif effacé': (q) => { const l = q.statement.split('\n').filter((x) => /^\|/.test(x)), v = nums(l[0]), c = l[2].split('|').slice(2, 6).map((x) => x.replace(/[\s$]/g, '')), m = nums(q.statement.split('La moyenne est de')[1])[0]; for (let x = 1; x < 200; x++) { const e = c.map((y) => (y === 'x' ? x : +y)); if (Math.abs(e.reduce((a, y, i) => a + y * (v[i] - m), 0)) < 1e-6) return x; } return null; },
  'sante-10 | Retrouver l\'effectif d\'un groupe': (q) => { const [n, a, b, m] = nums(q.statement); for (let k = 1; k < 2000; k++) if (Math.abs((n * a + k * b) / (n + k) - m) < 1e-9) return k; return null; },
  'sante-10 | Moyenne et écart type : juger des transformations': (q) => {
    const [n, m, sg, a, b] = nums(q.statement), x = Array.from({ length: 2 * n }, (_, i) => m + (i % 2 ? sg : -sg)), st = (l) => { const e = l.reduce((u, w) => u + w, 0) / l.length, V = l.reduce((u, w) => u + (w - e) ** 2, 0) / l.length; return { e, V, s: Math.sqrt(V) }; }, y = st(x.map((t) => a * t + b)); // série témoin de même moyenne et de même écart type
    return multi(q, (t) => {
      const v = nums(t);
      if (/^La moyenne/.test(t)) return proche(v[0], y.e, 1e-7);
      if (/^L'écart type/.test(t)) return proche(v[0], y.s, 1e-6);
      if (/^La variance/.test(t)) return proche(v[0], y.V, 1e-6);
      if (/^La médiane/.test(t)) return v[0] === a && v[1] === b;
      if (/écart type des \$x_i\$ augmente/.test(t)) return st(x.concat(v[0])).s > st(x).s;
      if (/leur moyenne ne change pas/.test(t)) return proche(st(x.concat(v[0])).e, m);
      if (/interquartile/.test(t)) return a === 1;
      throw new Error(t);
    });
  },
  // ------------------------------------------------------------------ sante-11
  'sante-11 | Aire d\'un seul trapèze': (q) => { const [t, a, u, b] = nums(q.statement); return arr(simpson((x) => a + (b - a) * (x - t) / (u - t), t, u), 6); },
  'sante-11 | Aire totale d\'une élimination exponentielle': (q) => { const v = nums(q.statement); return arr(simpson((t) => v[0] * Math.exp(v[1] * t), 0, 40 / -v[1], 20000), 3); },
  'sante-11 | Biodisponibilité à dose égale': (q) => { const [i, o] = nums(q.statement); return arr(100 * o / i, 6); },
  'sante-11 | Aire sous une ligne brisée': (q) => { const p = [...label(q).matchAll(/\((\d+) ; (\d+)\)/g)].map((m) => [+m[1], +m[2]]); return arr(aireBrisee(p), 6); },
  'sante-11 | Clairance après une injection': (q) => { const [D, A] = nums(q.statement); return arr(D / A, 6); },
  'sante-11 | Aire sous la courbe : juger des affirmations': (q) => {
    const [D, C0, k] = nums(q.statement), auc = (c, r, b = 60 / -r) => simpson((t) => c * Math.exp(r * t), 0, b, 20000), A = auc(C0, k);
    return multi(q, (t) => {
      const v = nums(t);
      if (/^L'aire totale/.test(t)) return proche(v[0], A, 1e-5);
      if (/^La clairance/.test(t)) return proche(v[0], D / A, 1e-5);
      if (/l'aire totale double/.test(t)) return proche(auc(2 * C0, k), 2 * A);
      if (/la clairance double/.test(t)) return proche(2 * D / auc(2 * C0, k), 2 * D / A);
      if (/moitié de l'aire/.test(t)) return proche(auc(C0, k, Math.LN2 / -k), A / 2, 1e-5);
      if (/infinie/.test(t)) return false;
      if (/plus rapide/.test(t)) return auc(C0, 2 * k) < A;
      throw new Error(t);
    });
  },
  'sante-11 | Trouver l\'erreur : méthode des trapèzes': (q) => { const p = pts(q); const a = [0, 1, 2].map((i) => aireBrisee(p.slice(i, i + 2))); return fausse(q, [...a, a[0] + a[1] + a[2]]); },
  'sante-11 | Corriger l\'erreur : méthode des trapèzes': (q) => arr(aireBrisee(pts(q)), 6),
  'sante-11 | Aire sous la courbe jusqu\'à un instant': (q) => { const v = nums(q.statement); return arr(simpson((t) => v[0] * Math.exp(v[1] * t), 0, v[3]), 1); },
  'sante-11 | Passer de la voie intraveineuse à la voie orale': (q) => { const [D, F] = nums(q.statement); let x = 0; while (x * F / 100 < D - 1e-9) x++; return x; },
  'sante-11 | Démontrer la valeur de l\'aire totale': (q) => ordre(q, [/On cherche une primitive/, /est donc \$F\(T\)/, /cette aire vaut/, /On fait tendre/, /L'aire tend/]),
  'sante-11 | Adapter une dose à la clairance': (q) => { const [c, D, d] = nums(q.statement); return arr(D / c * d, 4); },
  'sante-11 | Aire totale à partir de mesures': (q) => { const p = pts(q), k = nums(q.statement.split('avec $k')[1])[0], c = p[3][1]; return arr(aireBrisee(p) + simpson((t) => c * Math.exp(-k * t), 0, 60 / k, 20000), 3); },
  'sante-11 | Retrouver la demi-vie avec l\'aire': (q) => { const [C0, A] = nums(q.statement); let lo = 1e-3, hi = 10; for (let i = 0; i < 100; i++) { const k = (lo + hi) / 2; if (C0 / k > A) lo = k; else hi = k; } let t = 0; while (Math.exp(-lo * t) > 0.5) t += 0.0005; return arr(t, 1); },
  'sante-11 | Aire d\'un modèle d\'absorption': (q) => { const m = grab(q.statement.replace(/\{,\}/g, '.'), /= (\d+)\\left\(e\^\{-([\d.]+)t\} - e\^\{-([\d.]*)t\}/), A = +m[1], a = +m[2], b = +(m[3] || 1); return arr(simpson((t) => A * (Math.exp(-a * t) - Math.exp(-b * t)), 0, 40 / a, 40000), 3); },
};
