'use strict';
/** 6N2 : chaque réponse est retrouvée d'après le seul énoncé affiché (texte, tableau et dessin), par une autre voie que le générateur. */
const proche = (x, y, e = 1e-6) => Math.abs(x - y) < e;
const seul = (l, quoi) => { if (l.length !== 1) throw new Error(`${l.length} ${quoi}`); return l[0]; };
const fr = (x) => String(Math.round(x * 10000) / 10000).replace('.', ',');
/** Les nombres d'un texte sans figure, entre dollars */
const texte = (s) => s.replace(/<svg[\s\S]*?<\/svg>/g, ' ');
const nombres = (s) => [...texte(s).matchAll(/\$(\d+(?:\{,\}\d+)?)\$/g)].map((m) => Number(m[1].replace('{,}', '.')));
/** Dessin : nombres écrits sous l'axe, avec leur abscisse en pixels, et le point */
const dessin = (q) => {
  const svg = q.statement.match(/<svg[\s\S]*?<\/svg>/)[0];
  const ecrits = [...svg.matchAll(/<text x="([-\d.]+)" y="[-\d.]+"[^>]*>([\d,]+)<\/text>/g)].map((m) => [+m[1], Number(m[2].replace(',', '.'))]);
  const [, px] = seul([...svg.matchAll(/<circle cx="([-\d.]+)"/g)], 'points dessinés'), [[x0, v0], [x1, v1]] = [ecrits[0], ecrits[ecrits.length - 1]];
  return { ecrits, valeur: v0 + (Number(px) - x0) * (v1 - v0) / (x1 - x0) };
};
/** Classement lu dans le tableau : comparaison chiffre à chiffre, sans calcul */
const classement = (q) => {
  const [noms, vals] = texte(q.statement).split('\n').filter((l) => /^\|/.test(l) && !/---/.test(l)).map((l) => l.split('|').slice(1, -1).map((c) => c.trim()));
  const chiffres = (c) => { const [, e, x] = c.match(/^\$(\d+)(?:\{,\}(\d+))?\$/); return e.padStart(3, '0') + (x || '').padEnd(3, '0'); };
  const l = noms.map((n, i) => [chiffres(vals[i]), n]).sort((a, b) => (a[0] < b[0] ? -1 : 1));
  if (new Set(l.map((x) => x[0])).size !== l.length) throw new Error('égalité dans le tableau');
  return (/course/.test(q.statement) ? l : l.reverse()).map((x) => x[1]);
};
/** Arrondi : le multiple du rang le plus proche, celui du haut au milieu ; x est un texte LaTeX */
const RANG = { 'à l\'unité': 0, 'au dixième': 1, 'au centième': 2 };
const arrondi = (x, k) => { const n = Math.round(x * 10000), u = 10 ** (4 - k); let m = 0; while (Math.abs(n - m - u) <= Math.abs(n - m)) m += u; return m / 10000; };

module.exports = {
  'Lire une abscisse avec d\'autres graduations': (q) => fr(dessin(q).valeur.toFixed(1)),
  'Qui gagne l\'épreuve ?': (q) => classement(q)[0],
  'Plus grand qu\'un nombre donné': (q, o) => { const s = nombres(q.statement)[0]; return o.multi(q, (t) => nombres(t)[0] - s > 1e-9); },
  'Arrondir à l\'aide d\'une figure': (q) => { const k = /l'unité/.test(q.statement) ? 0 : 1, v = dessin(q).valeur; return fr(arrondi(Number(v.toFixed(k + 1)), k)); },
  'Une place dans un classement': (q) => { const l = classement(q); return /deuxième place/.test(q.statement) ? l[1] : l[3]; },
  'Compter ceux qui respectent la règle': (q) => {
    const s = q.statement, m = s.match(/\*\*(au moins|plus de|moins de)\*\* \$([\d{},]+)\$/), L = Number(m[2].replace('{,}', '.')), l = s.split(' : ')[1].split('\n')[0].split(' ; ').map((t) => nombres(t)[0]);
    if (l.length !== 6) throw new Error('six nombres attendus');
    return l.filter((v) => (m[1] === 'au moins' ? v >= L : m[1] === 'plus de' ? v > L : v < L)).length;
  },
  'Trouver la graduation, puis l\'abscisse': (q) => fr(dessin(q).valeur.toFixed(2)),
  'Arrondir l\'affichage d\'une calculatrice': (q) => {
    const [, a, b] = q.statement.match(/\$(\d+) \\div (\d+)\$/), k = /au dixième/.test(q.statement) ? 1 : 2, vu = Number(q.statement.match(/\$\$([\d{},]+)\$\$/)[1].replace('{,}', '.'));
    if (!proche(vu, a / b, 2e-8)) throw new Error('affichage faux');
    let m = 0; while (Math.abs(a / b - (m + 1) / 10 ** k) < Math.abs(a / b - m / 10 ** k)) m++;
    return fr(m / 10 ** k);
  },
  'Des arrondis à contrôler': (q, o) => o.multi(q, (t) => { const [x, y] = nombres(t); return proche(arrondi(x, RANG[t.match(/arrondi (.*?) de /)[1]]), y); }),
  'Une mesure cachée par un arrondi': (q) => { // on essaie toutes les mesures
    const A = nombres(q.statement)[0], k = RANG[q.statement.match(/\*\*(à l'unité|au dixième|au centième)\*\*/)[1]], u = 10 ** (k + 1), l = [];
    for (let n = Math.round(A * u) - 20; n < A * u + 20; n++) if (proche(arrondi(n / u, k), A)) l.push(n / u);
    return fr(/plus grande?/.test(q.statement) ? Math.max(...l) : Math.min(...l));
  },
  'Portrait d\'un nombre': (q) => {
    const s = q.statement, e = nombres(s)[0], lit = (re) => { const m = s.match(re); return m && Number(m[1].replace('{,}', '.')); };
    const U = lit(/l'unité est \$(\d+)\$/), S = lit(/mes chiffres est \$(\d+)\$/), petit = lit(/plus petit que \$([\d{},]+)\$/), grand = lit(/plus grand que \$([\d{},]+)\$/), l = [];
    for (let n = e * 100 + 1; n < e * 100 + 100; n++) {
      const x = n / 100, d = arrondi(x, 1);
      if (n % 10 && arrondi(x, 0) === U && [...String(n)].reduce((t, c) => t + +c, 0) === S && (/plus grand que moi/.test(s) ? d > x : d < x)
        && (petit === null || x < petit) && (grand === null || x > grand) && (!/centièmes est plus grand/.test(s) || n % 10 > Math.floor(n / 10) % 10) && (!/dixièmes est plus grand/.test(s) || n % 10 < Math.floor(n / 10) % 10) && (!/impair/.test(s) || n % 2) && (!/est pair/.test(s) || n % 2 === 0)) l.push(x);
    }
    return fr(seul(l, 'nombres possibles'));
  },
  'Des étiquettes pour s\'approcher d\'un nombre': (q) => { // tous les nombres à trois chiffres, avec la virgule à deux places
    const N = nombres(q.statement), c = N.slice(0, 3).sort().join(), t = N[3], l = [];
    for (let n = 100; n < 1000; n++) if ([...String(n)].map(Number).sort().join() === c) l.push(n / 10, n / 100);
    const m = Math.min(...l.map((x) => Math.abs(x - t)));
    return fr(seul(l.filter((x) => proche(Math.abs(x - t), m)), 'nombres les plus proches'));
  },
  'Le jeu du nombre caché': (q) => {
    const R = [...q.statement.matchAll(/« \$([\d{},]+)\$ \? » « Mon nombre est plus (grand|petit)/g)].map((m) => [Math.round(Number(m[1].replace('{,}', '.')) * 100), m[2]]);
    if (R.length !== 4) throw new Error('quatre réponses attendues');
    let c = 0; for (let n = 1; n < 5000; n++) if (R.every(([v, t]) => (t === 'grand' ? n > v : n < v))) c++;
    return c;
  }
};
