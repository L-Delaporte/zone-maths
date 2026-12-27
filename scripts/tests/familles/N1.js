'use strict';
/** N1 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur. */
const FR = /(-?)\s*\\dfrac\{(\d+)\}\{(\d+)\}/g;
/** Fractions lues dans un texte, avec le signe qui les précède : [[n, d], …] */
const frs = (s) => [...s.matchAll(FR)].map((m) => [(m[1] ? -1 : 1) * m[2], +m[3]]);
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
/** La division n ÷ d s'arrête-t-elle ? On la pose, reste après reste. */
const arrete = (n, d) => { let r = Math.abs(n) % d; for (let i = 0; i <= d && r; i++) r = r * 10 % d; return r === 0; };

/** Plus petite famille d'un nombre écrit en LaTeX : 0 irrationnel, 1 rationnel, 2 décimal, 3 entier relatif, 4 entier naturel */
const FAMILLE = ['tous les nombres', 'rationnels', 'décimaux', 'entiers relatifs', 'entiers naturels'];
const famille = (t) => {
  const moins = /^\$?-/.test(t), entier = moins ? 3 : 4, r = t.match(/\\sqrt\{(\d+)\}/), [f] = frs(t);
  if (/\\pi/.test(t)) return 0;
  if (r) { let k = 0; while (k * k < +r[1]) k++; return k * k === +r[1] ? entier : 0; }
  if (/\\ldots/.test(t)) return 1;
  if (f) return f[0] % f[1] === 0 ? entier : arrete(...f) ? 2 : 1;
  return /\{,\}/.test(t) ? 2 : entier;
};

module.exports = {
  'Un nombre pour la zone coloriée': (q) => { const z = FAMILLE.indexOf(label(q).match(/zone coloriée est dans le rectangle « ([^»]*) »/)[1]); return q.options.map((t) => famille(t) === z); },
  'Décimal, ou pas ?': (q, o) => o.multi(q, (t) => famille(t) > 1),
  'Prévoir un résultat sans poser le calcul': (q) => Math.round(frs(q.statement).reduce((s, [n, d]) => s + n / d, 0)),
  // chaque égalité se contrôle sur des entiers : b × c = a, c × c = a
  'Égal, ou seulement proche ?': (q, o) => o.multi(q, (t) => {
    const [g, d] = t.replace(/\$/g, '').split(' = '), [f] = frs(g), r = g.match(/\\sqrt\{([\d{},]+)\}/), lit = (x) => { const [e, c = ''] = x.replace(/[{}]/g, '').replace('\\ldots', '').split(','); return [+(e + c), c.length]; };
    if (/\\pi/.test(g)) return false;
    const [x, k] = lit(d);
    if (r) { const [y, j] = lit(r[1]); return x * x * 10 ** j === y * 10 ** (2 * k); }
    return /\\ldots/.test(d) ? !arrete(...f) && Math.floor(f[0] * 10 ** k / f[1]) === x : x * f[1] === f[0] * 10 ** k;
  }),
  // le sens de chaque question se lit dans ses mots
  'À quelle question répond ce calcul ?': (q) => {
    const op = q.statement.match(/le calcul \$.*?(\+|-|\\times|\\div)/)[1];
    return q.options.map((t) => (/Combien (de (morceaux|gâteaux|séances|pots)|d'étapes)/.test(t) ? '\\div' : /reste-t-il/.test(t) ? '-' : /\bles \$/.test(t) ? '\\times' : '+') === op);
  },
  // on verse, un récipient après l'autre
  'Remplir des récipients': (q) => {
    const [[n, m], [c, d]] = frs(q.statement); let reste = n * d, plein = c * m, k = 0;
    while (reste >= plein) { reste -= plein; k++; }
    return /entièrement/.test(q.statement) ? k : /ne rien laisser/.test(q.statement) ? k + 1 : reste / plein;
  },
  // on compte les parts sur la description de la bande
  'Une fraction du reste, sur un schéma': (q) => {
    const [, n, a, b, c] = label(q).match(/en (\d+) parts égales : (\d+) bleues, puis (\d+) orange, puis (\d+) non/).map(Number);
    return q.options.map((t) => { const [[x, y], [z, w]] = frs(t); return n === a + b + c && x * n === a * y && z * (b + c) === b * w; });
  },
  // les trois points sont alignés dans un repère (numéro de graduation, abscisse)
  'Une graduation à retrouver': (q) => {
    const lit = (x) => { const [n, d = 1] = x.split('/').map(Number); return n / d; }, s = label(q);
    const [i, x] = s.match(/M est sur la graduation numéro (\d+), son abscisse est (-?[\d/]+)/).slice(1), [j, y] = s.match(/N est sur la graduation numéro (\d+), son abscisse est (-?[\d/]+)/).slice(1), k = s.match(/P est sur la graduation numéro (\d+)/)[1];
    return lit(x) + (k - i) * (lit(y) - lit(x)) / (j - i);
  },
  // on essaie n = 1, 2, 3… et on pose la division
  'Rendre un quotient décimal': (q) => { const m = q.statement.match(/\\dfrac\{(?:(\d+) \\times )?n\}\{(\d+)\}/); let n = 1; while (!arrete((m[1] || 1) * n, +m[2])) n++; return n; },
  // essais sur des nombres a + b√2, avec a et b rationnels : un contre-exemple suffit
  'Toujours vrai ?': (q, o) => o.multi(q, (t) => {
    if (/racine carrée/.test(t)) return ![0, 1, 2, 3, 4, 9].some((n) => famille(`$\\sqrt{${n}}$`) > 2);
    const red = ([n, d]) => { let [a, b] = [Math.abs(n), Math.abs(d)]; while (b) [a, b] = [b, a % b]; return [n * d < 0 ? -Math.abs(n / a) : Math.abs(n / a), Math.abs(d / a)]; };
    const plus = (x, y) => red([x[0] * y[1] + y[0] * x[1], x[1] * y[1]]), fois = (x, y) => red([x[0] * y[0], x[1] * y[1]]), op = (x) => [-x[0], x[1]];
    const somme = (x, y) => [plus(x[0], y[0]), plus(x[1], y[1])], produit = (x, y) => [plus(fois(x[0], y[0]), fois([2, 1], fois(x[1], y[1]))), plus(fois(x[0], y[1]), fois(x[1], y[0]))];
    const inverse = ([a, b]) => { const D = plus(fois(a, a), op(fois([2, 1], fois(b, b)))), I = [D[1] * Math.sign(D[0]), Math.abs(D[0])]; return [fois(a, I), fois(op(b), I)]; };
    const est = { entier: ([a, b]) => !b[0] && a[1] === 1, décimal: ([a, b]) => !b[0] && arrete(...a), rationnel: ([, b]) => !b[0], irrationnel: ([, b]) => b[0] !== 0 };
    const R = [[0, 1], [1, 1], [-1, 1], [3, 1], [7, 1], [1, 2], [-5, 4], [1, 3], [-2, 3], [7, 6]], tous = R.flatMap((a) => [[0, 1], [1, 1], [-1, 1], [1, 2]].map((b) => [a, b]));
    const depart = /irrationnel(s)? (non nuls? )?est/.test(t) ? 'irrationnel' : /rationnel(s)? (non nuls? )?est/.test(t) ? 'rationnel' : /entiers/.test(t) ? 'entier' : 'décimal', fin = t.match(/est un (?:nombre )?(entier|décimal|rationnel|irrationnel)/)[1];
    const S = tous.filter(est[depart]), nonNul = S.filter(([a, b]) => a[0] || b[0]), par = (n, d) => (x) => produit(x, [[n, d], [0, 1]]);
    const un = [[/^Le double/, par(2, 1)], [/^La moitié/, par(1, 2)], [/^Le tiers/, par(1, 3)], [/^Le carré/, (x) => produit(x, x)], [/^L'inverse/, inverse]].find(([re]) => re.test(t));
    if (un) return (/inverse/.test(t) ? nonNul : S).every((x) => est[fin](un[1](x)));
    const deux = /^La somme/.test(t) ? somme : /^Le produit/.test(t) ? produit : (x, y) => produit(x, inverse(y));
    return S.every((x) => (/quotient/.test(t) ? nonNul : S).every((y) => est[fin](deux(x, y))));
  }),
  // on fait avancer le travail, minute par minute
  'Défi : à deux, combien de temps ?': (q, o) => {
    const [, x, y] = o.grab(q.statement, /\$(\d+)\$ min.*?\$(\d+)\$ min/s).map(Number), ensemble = /^Ensemble/.test(q.statement), parMinute = ensemble ? 1 / x - 1 / y : 1 / x + 1 / y;
    let fait = 0, t = 0; while (fait < 1 - 1e-9) { fait += parMinute; t++; }
    return t;
  },
  // on pose la division jusqu'au rang demandé
  'Défi : une décimale très loin après la virgule': (q, o) => { const [[n, d]] = frs(q.statement), R = +o.grab(q.statement, /est le (\d+)e chiffre/)[1]; let r = n % d, c = 0; for (let i = 0; i < R; i++) { r *= 10; c = Math.floor(r / d); r %= d; } return c; },
  // les 24 placements des quatre cartes
  'Défi : quatre cartes, deux fractions': (q, o) => {
    const [, a, b, c, d] = o.grab(q.statement, /cartes \$(\d)\$, \$(\d)\$, \$(\d)\$ et \$(\d)\$/).map(Number), X = [a, b, c, d], s = /square\} - /.test(q.statement) ? -1 : 1, V = [];
    for (const x of X) for (const y of X) for (const z of X) for (const t of X) if (new Set([x, y, z, t]).size === 4) V.push(x / y + s * z / t);
    return /plus petit/.test(q.statement) ? Math.min(...V) : Math.max(...V);
  },
  // on suit la partie coloriée, étape par étape
  'Défi : colorier toujours la même part du reste': (q, o) => {
    const [[c, d]] = frs(q.statement), seuil = /dépasse-t-elle/.test(q.statement) ? frs(q.statement).pop() : null, n = seuil ? 99 : +o.grab(q.statement, /après \$(\d+)\$ étapes/)[1];
    let peint = 0, i = 0; while (i < n && !(seuil && peint * seuil[1] > seuil[0])) { peint += (1 - peint) * c / d; i++; }
    return seuil ? i : /n'est pas/.test(q.statement) ? 1 - peint : peint;
  }
};
