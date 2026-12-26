'use strict';
/** 6N6 : chaque réponse est retrouvée d'après le seul énoncé affiché (texte et dessin), par une autre voie que le générateur. */
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const irr = (n, d) => { const g = pgcd(n, d); return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`; };
const frs = (s) => [...s.matchAll(/\\dfrac\{(\d+)\}\{(\d+)\}/g)].map((m) => [+m[1], +m[2]]);
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1];
/** Rectangles réellement tracés : position, aire, colorié ou non */
const rects = (q) => [...q.statement.matchAll(/<rect x="([-\d.]+)" y="([-\d.]+)" width="([\d.]+)" height="([\d.]+)" fill="([^"]+)"/g)]
  .map((m) => ({ x: +m[1], y: +m[2], aire: m[3] * m[4], on: m[5] !== 'none' }));
const total = (l) => l.reduce((s, r) => s + r.aire, 0);
const proche = (x, y, e = 0.01) => Math.abs(x - y) < e;
const seul = (l, quoi) => { if (l.length !== 1) throw new Error(`${l.length} ${quoi}`); return l[0]; };
/** Valeur de « 5 \div 4 », « 1{,}25 », « \dfrac{10}{8} » ou « 1 + \dfrac{1}{4} » */
const val = (s) => s.replace(/\\dfrac\{(\d+)\}\{(\d+)\}/g, '$1/$2').replace(/\\div/g, '/').replace(/\{,\}/g, '.').replace(/[\s$]/g, '').split('+')
  .reduce((t, x) => { const [n, d = 1] = x.split('/').map(Number); if (!(n / d > 0)) throw new Error(`terme non lu : ${x}`); return t + n / d; }, 0);

/** Un nombre mixte accepté, ou signalé par « La valeur est juste », vaut bien la réponse r ; il est prévu dès que r dépasse 1, sous trois écritures */
const mixte = (q, r) => {
  const dits = q.fautes.filter((f) => /valeur est juste/.test(f.m)).flatMap((f) => [].concat(f.a)), l = [...(q.acceptedAnswers || []), ...dits.filter((a) => typeof a === 'string')], colles = dits.filter((a) => typeof a !== 'string'), un = val(r) > 1 ? 1 : 0;
  if (l.length !== un || l.some((a) => !/^\d+ \+ \d+\/\d+$/.test(a) || !proche(val(a), val(r), 1e-9))) throw new Error(`nombre mixte ${l.join()} pour ${r}`);
  if (colles.length !== un || (un && ![' ', ' et '].every((s) => colles[0].test(l[0].replace(' + ', s))) || (un && [`${l[0].replace(' + ', '')}`, r].some((s) => colles[0].test(s))))) throw new Error(`« 1 3/4 » mal reconnu pour ${r}`);
  return r;
};

module.exports = {
  'Une figure bien partagée': (q) => { // part de l'aire coloriée, mesurée sur chacun des quatre rectangles
    const [k, n] = frs(q.statement)[0], R = rects(q);
    const bons = [0, 1, 2, 3].filter((i) => { const P = R.filter((r) => (r.x >= 160) === (i % 2 === 1) && (r.y >= 90) === (i > 1)); return proche(total(P.filter((r) => r.on)) / total(P), k / n); });
    return `Le rectangle ${1 + seul(bons, 'rectangles conviennent')}`;
  },
  'Plus d\'une unité coloriée': (q) => { // aire coloriée, avec une bande pour unité ; la description doit dire la même chose
    const R = rects(q), y = [...new Set(R.map((r) => r.y))], b = R.filter((r) => r.y === y[0]).length, a = R.filter((r) => r.on).length;
    const [m, p, reste] = label(q).match(/^(\d) bandes de même longueur, chacune partagée en (\d+) parts égales\. Toutes sont entièrement coloriées, sauf la dernière : (\d+) parts? coloriées?\.$/).slice(1).map(Number);
    if (m !== y.length || p !== b || (m - 1) * b + reste !== a) throw new Error('la description ne correspond pas au dessin');
    if (!proche(total(R.filter((r) => r.on)) / (total(R) / y.length), a / b, 0.02)) throw new Error('parts inégales');
    return mixte(q, irr(a, b));
  },
  'La part de chacun': (q, o) => { const m = o.grab(q.statement, /\$(\d+)\$ [^$]+ se partagent équitablement \$(\d+)\$ /); return mixte(q, irr(+m[2], +m[1])); },

  'Partager avec un guide-âne': (q, o) => { // sur le dessin : on avance d'une ligne pour chaque part
    const Y = [...q.statement.matchAll(/<line x1="0" y1="([\d.]+)" x2="270" y2="\1"/g)].map((m) => +m[1]), P = [...q.statement.matchAll(/<circle cx="[\d.]+" cy="([\d.]+)"/g)].map((m) => +m[1]);
    if (Y.length !== 10) throw new Error('dix lignes attendues');
    const m = o.grab(q.statement, /en \$(\d)\$ parts égales\. On a posé \$A\$ sur la ligne \$(\d)\$/); let l = Y.indexOf(P[0]);
    if (P.length !== 1 || l + 1 !== +m[2]) throw new Error('A n\'est pas sur sa ligne');
    for (let part = 0; part < +m[1]; part++) l++;
    if (l > 9) throw new Error('B sort du cahier');
    const K = [...q.solution.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)"/g)].map((c) => [+c[1], +c[2]]).sort((a, b) => a[1] - b[1]); // le corrigé montre des parts égales, de A à B
    if (K.length !== +m[1] + 1 || K[0][1] !== P[0] || K[K.length - 1][1] !== Y[l] || K.some(([x, y], i) => i && (x - K[i - 1][0] !== 24 || y - K[i - 1][1] !== 17))) throw new Error('figure du corrigé fausse');
    return l + 1;
  },
  'Des écritures du même nombre': (q, o) => o.multi(q, (t) => { const [g, d] = t.split('=').map(val); return proche(g, d, 1e-9); }),
  'Deux gourmands à départager': (q) => { // on coupe les deux objets en autant de petits morceaux, puis on les compte
    const [x, y] = [...q.statement.matchAll(/(\S+) mange \$\\dfrac\{(\d+)\}\{(\d+)\}\$/g)].map((m) => ({ nom: m[1], n: +m[2], d: +m[3] }));
    const X = x.n * y.d, Y = y.n * x.d;
    if (X === Y || x.n >= x.d || y.n >= y.d) throw new Error('données à revoir');
    const gagnant = (X > Y) === /en mange le plus/.test(q.statement) ? x : y;
    return seul(q.options.filter((t) => t.startsWith(`${gagnant.nom} : `)), 'choix possibles');
  },

  'Une demi-droite où le 1 est caché': (q) => { // sur le dessin : rang de A et du nombre écrit parmi les graduations
    const s = q.statement, X = [...s.matchAll(/<line x1="([\d.]+)" y1="-5" x2="\1" y2="5"/g)].map((m) => +m[1]), rang = (x) => seul(X.map((t, i) => [t, i]).filter(([t]) => proche(t, x, 1)), 'graduations sous ce point')[1];
    const ecrits = [...s.matchAll(/<text x="([\d.]+)" y="24"[^>]*>(\d+)<\/text>/g)].map((m) => [rang(+m[1]), +m[2]]), A = rang(+s.match(/<circle cx="([\d.]+)"/)[1]);
    if (ecrits.length !== 2 || ecrits[0].join() !== '0,0' || ecrits[1][1] === 1) throw new Error('on attend 0 et un seul autre nombre, différent de 1');
    const [n, N] = ecrits[1], dit = label(q).match(/Le nombre (\d+) est écrit sous la (\d+)e graduation après 0\. Le point A est sur la (\d+)e /).slice(1).map(Number);
    if (dit.join() !== [N, n, A].join()) throw new Error('la description ne correspond pas au dessin');
    return mixte(q, irr(A * N, n));
  },
  'Que faire du reste ?': (q, o) => { // on remplit un lot après l'autre
    const s = q.statement, partage = /à parts égales|de même longueur/.test(s), nombres = [...s.matchAll(/\$(\d+)\$/g)].map((m) => +m[1]), [n, d] = nombres;
    if (nombres.length !== 2) throw new Error('deux nombres attendus');
    if (partage) return mixte(q, irr(n, d));
    if (q.acceptedAnswers.length) throw new Error('seul le nombre entier est juste');
    o.grab(s, /complets|complètes|au minimum/);
    let lots = 0, k = n;
    if (/au minimum/.test(s)) while (k > 0) { k -= d; lots++; } else while (k >= d) { k -= d; lots++; }
    return lots;
  },
  'Le mot caché': (q) => { // valeurs approchées, rangées par l'ordinateur
    const [lettres, , nombres] = q.statement.split('\n').filter((l) => l.startsWith('|')).map((l) => l.split('|').slice(1, -1).map((c) => c.trim()));
    const V = lettres.map((l, i) => [val(nombres[i]), l]).sort((a, b) => a[0] - b[0]);
    if (V.length !== 5 || V.some((v, i) => i && proche(v[0], V[i - 1][0], 1e-6))) throw new Error('cinq nombres différents attendus');
    return V.map((v) => v[1]).join('');
  },

  'Défi : un carré aux pièces inégales': (q) => { // aires mesurées sur le dessin, en seizièmes du carré
    const R = rects(q), T = total(R), seiziemes = (r) => r.aire * 16 / T;
    if (R.length !== 5 || R.some((r) => ![1, 2, 4, 8].includes(seiziemes(r)))) throw new Error('chaque pièce doit venir de partages en deux');
    const dit = [...label(q).matchAll(/(\d+) sur (\d+)(, colorié)?/g)].map((m) => [m[1] * m[2], Boolean(m[3])].join());
    if (dit.join(' ') !== R.map((r) => [seiziemes(r), r.on].join()).join(' ')) throw new Error('la description ne correspond pas au dessin');
    return irr(R.filter((r) => r.on).reduce((s, r) => s + seiziemes(r), 0), 16);
  },
  'Défi : la puce et les nombres entiers': (q) => { // on fait sauter la puce
    const [n, d] = seul(frs(q.statement.replace(/<svg[\s\S]*<\/svg>/, '')), 'fractions dans l\'énoncé');
    let sauts = 1; while (sauts * n % d) sauts++;
    return sauts;
  },
  'Défi : des cartes pour approcher 1': (q) => { // toutes les fractions possibles
    const N = [...q.statement.matchAll(/<text [^>]*font-size="24"[^>]*>(\d+)<\/text>/g)].map((m) => +m[1]);
    if (N.length !== 4 || new Set(N).size !== 4 || label(q) !== `Quatre cartes, avec les nombres ${N.join(', ')}.`) throw new Error('quatre cartes différentes attendues');
    const F = N.flatMap((n) => N.map((d) => [n, d])).filter(([n, d]) => n < d).sort((x, y) => y[0] / y[1] - x[0] / x[1]);
    if (proche(F[0][0] / F[0][1], F[1][0] / F[1][1], 1e-9)) throw new Error('deux paires de cartes donnent la plus grande fraction');
    return irr(...F[0]);
  }
};
