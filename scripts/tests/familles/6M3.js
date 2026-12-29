'use strict';
/** 6M3 : chaque réponse est retrouvée d'après le seul énoncé affiché (figures lues dans leur description), en construisant les cubes un par un. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1];
const texte = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/\\,/g, '');
const lire = (t) => t.split(';').map((l) => l.split(',').map(Number));
const piles = (s, re) => lire(s.match(re)[1]);
const suite = (n) => [...Array(n).keys()];
/** Liste des cubes [i, j, k] d'un assemblage donné par ses hauteurs, ou d'un pavé */
const liste = (h) => { const l = []; h.forEach((li, i) => li.forEach((n, j) => { for (let k = 0; k < n; k++) l.push([i, j, k]); })); return l; };
const pave = (a, b, c) => liste(suite(a).map(() => Array(b).fill(c)));
/** Valeur d'un calcul fait de +, - et \times */
const vaut = (t) => t.replace(/[$\s]/g, '').replace(/-/g, '+-').split('+').filter(Boolean).reduce((s, x) => s + x.split('\\times').reduce((p, y) => p * +y, 1), 0);

module.exports = {
  'Les cubes posés sur la table': (q) => liste(piles(label(q), /avant droit : ([\d, ;]+)/)).filter((c) => c[2] === 0).length,
  'Un calcul pour la partie orange': (q) => {
    const s = label(q), [a, b, c] = s.match(/\d+/g).map(Number), ou = s.split('En orange')[1];
    const dedans = /entier/.test(ou) ? () => true : /dessus/.test(ou) ? (x) => x[2] === c - 1 : /droite/.test(ou) ? (x) => x[0] === a - 1 : (x) => x[1] === b - 1;
    const n = pave(a, b, c).filter(dedans).length;
    return q.options.map((t) => vaut(t) === n);
  },
  // volume calculé d'après des dimensions courantes, en cm : le bon choix est le plus proche, à un facteur 3 près
  'Un volume plausible': (q, o) => {
    const boule = (d) => Math.PI * d ** 3 / 6, T = { gomme: 4 * 2 * 1.2, 'ping-pong': boule(4), 'œuf': 58, citron: boule(5.7), tennis: boule(6.6), orange: boule(7.8), dictionnaire: 24 * 16 * 5, football: boule(22), chaussures: 33 * 21 * 13, cartable: 40 * 32 * 15, valise: 53 * 36 * 21, 'micro-ondes': 50 * 36 * 29, kiwi: boule(5.2), 'téléphone': 15 * 7 * 0.8, pomme: boule(7.3), canette: Math.PI * 3.3 ** 2 * 11.5, roman: 18 * 11 * 2, trousse: 21 * 8 * 5, melon: boule(14), handball: boule(18), 'pastèque': boule(25), seau: Math.PI * 13 ** 2 * 22, 'déménagement': 55 * 35 * 33 };
    const v = T[Object.keys(T).find((k) => texte(q).includes(k))], X = q.options.map((t) => o.num(t.replace(/cm³/, '')));
    const e = X.map((x) => Math.abs(Math.log(x / v))), m = Math.min(...e);
    if (m > Math.log(3)) throw new Error('aucun choix plausible');
    return e.map((x) => x === m);
  },
  // cubes de la boîte qui ne sont sur aucune des trois arêtes garnies
  'La boîte à finir de remplir': (q) => { const [a, b, c] = label(q).match(/: (\d+) cubes dans la longueur, (\d+) dans la largeur et (\d+)/).slice(1).map(Number); return pave(a, b, c).filter((x) => x.filter((y) => y === 0).length < 2).length; },
  'Le plan des piles': (q) => {
    const h = [...label(q).matchAll(/Rangée \d+ : ([\d, ]+)/g)].map((m) => m[1].split(',').map(Number)), e = /deuxième/.test(texte(q)) ? 1 : /troisième/.test(texte(q)) ? 2 : -1;
    return liste(h).filter((c) => e < 0 || c[2] === e).length;
  },
  'Des solides de même volume': (q, o) => {
    const V = +o.grab(q.statement, /a \$(\d+)\$ cubes de/)[1];
    return o.multi(q, (t) => {
      const n = [...t.matchAll(/\$(\d+)\$/g)].map((m) => +m[1]);
      const c = /grand cube/.test(t) ? pave(n[0], n[0], n[0]).length : /une autre couche/.test(t) ? pave(n[0], n[1], 1).length + n[2] : n.length === 2 ? pave(n[1], 1, n[0]).length : pave(...n).length;
      return c === V;
    });
  },
  'Les cubes que l\'on ne voit pas': (q) => { const [a, b, c] = label(q).match(/\d+/g).map(Number); return pave(a, b, c).filter(([i, j, k]) => i < a - 1 && j < b - 1 && k < c - 1).length; },
  'Un solide, plusieurs calculs': (q) => {
    const [l, g, c, m, d] = label(q).match(/\d+/g).map(Number), n = liste(suite(g + m).map((i) => Array(l).fill(i < g ? c : d))).length;
    return q.options.map((t) => vaut(t) === n);
  },
  'Une couche pas finie': (q, o) => {
    const [, N] = o.grab(texte(q), /empile \$(\d+)\$/), [, b, a] = o.grab(texte(q), /a \$(\d+)\$ rangées de \$(\d+)\$/); let r = +N; while (r >= a * b) r -= a * b;
    if (!r) throw new Error('dernière couche complète');
    return /terminer/.test(texte(q)) ? a * b - r : r;
  },
  'Tous les pavés possibles': (q, o) => {
    const n = +o.grab(texte(q), /a \$(\d+)\$ cubes/)[1], vus = new Set();
    for (let a = 1; a <= n; a++) for (let b = 1; b <= n; b++) for (let c = 1; a * b * c <= n; c++) if (a * b * c === n) vus.add([a, b, c].sort((x, y) => x - y).join());
    return vus.size;
  },
  // différences successives : les trois premières étapes, comptées cube par cube, donnent la suite
  'Un motif de cubes qui grandit': (q, o) => {
    const h = [1, 2, 3].map((k) => liste(piles(label(q), new RegExp(`à l'étape ${k} : ([\\d, ;]+)`))).length), dit = [...label(q).matchAll(/Étape \d : (\d+) cube/g)].map((m) => +m[1]);
    if (h.join() !== dit.join()) throw new Error('description incohérente');
    const d2 = h[2] - 2 * h[1] + h[0], T = [h[0]]; let pas = h[1] - h[0]; while (T.length < 60) { T.push(T[T.length - 1] + pas); pas += d2; }
    return /À quelle étape/.test(texte(q)) ? T.indexOf(+o.grab(texte(q), /exactement \$(\d+)\$/)[1]) + 1 : T[+o.grab(texte(q), /à l'étape \$(\d+)\$/)[1] - 1];
  },
  // on pose les cubes un par un tant que le bord ne dépasse pas
  'Une boîte mal remplie': (q, o) => {
    const [, L, l, H] = o.grab(texte(q), /mesure \$(\d+)\$ cm de long, \$(\d+)\$ cm de large et \$(\d+)\$/).map(Number), s = +o.grab(texte(q), /de \$(\d+)\$ cm d'arête/)[1]; let n = 0;
    for (let x = s; x <= L; x += s) for (let y = s; y <= l; y += s) for (let z = s; z <= H; z += s) n++;
    return n;
  }
};
