/**
 * Org2 (3e, Statistiques) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/Org2.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, cherche, prenoms, nb, txt, rep, tableau, exo, qcm, multi } = G.atelier;
  const { C, T, L, rect, cercle, fig } = G.atelierFigures;

  const fois = (n, f) => Array.from({ length: n }, f);
  const somme = (l) => l.reduce((s, v) => s + v, 0);
  /** Combien de fois chaque valeur apparaît */
  const compte = (l) => l.reduce((E, v) => { E[v] = (E[v] || 0) + 1; return E; }, {});
  const range = (l) => l.slice().sort((a, b) => a - b);
  /** Série écrite valeur par valeur, d'après un tableau d'effectifs */
  const serie = (V, E) => V.flatMap((v, i) => Array(E[i]).fill(v));
  /** Moyenne des deux valeurs du milieu d'une liste laissée dans son ordre ; ce sont les mêmes si leur nombre est impair */
  const milieu = (l) => (l[Math.floor((l.length - 1) / 2)] + l[Math.floor(l.length / 2)]) / 2;
  const mediane = (l) => milieu(range(l));
  const moyenne = (l) => somme(l) / l.length;

  /** Diagrammes en points sur un même axe, un point par valeur : series = [[nom, valeurs], …], nom vide s'il n'y en a qu'une */
  const points = (series, min, max, axe) => {
    const w = Math.min(30, 300 / (max - min)), X = (v) => (v - min) * w, r = Math.min(5.5, w / 2 - 1.5), dit = []; let y = 0, s = '';
    for (const [nom, l] of series) {
      const E = compte(l), haut = Math.max(...Object.values(E)); y += haut * (2 * r + 1) + (nom ? 26 : 0);
      for (const v in E) for (let k = 0; k < E[v]; k++) s += cercle(X(v), y - r - 3 - k * (2 * r + 1), r, { fond: C.bleu, f: 1, w: 0 });
      s += L(X(min) - 6, y, X(max) + 6, y, { w: nom ? 1.2 : 2, c: nom ? C.gris : C.encre }) + (nom ? T(X(min) - 6, y - haut * (2 * r + 1) - 10, nom, { a: 'start', g: 700 }) : '');
      dit.push(`${nom ? `${nom} : ` : ''}${Object.keys(E).map((v) => `${E[v]} à ${txt(+v)}`).join(', ')}`);
    }
    const pas = w < 18 ? 2 : 1; let fond = '';
    for (let v = min; v <= max; v++) { const h = (v - min) % pas === 0; fond += (series.length > 1 && h ? L(X(v), 8, X(v), y, { c: C.gris, w: 0.4, d: '3 3' }) : '') + L(X(v), y, X(v), y + (h ? 6 : 4), { w: 1.6 }) + (h ? T(X(v), y + 20, txt(v), { t: 13 }) : ''); }
    return fig(`Diagramme en points, axe de ${txt(min)} à ${txt(max)}, ${axe}. ${series.length > 1 ? '' : 'Nombre de points : '}${dit.join('. ')}.`, fond + s + T(X(max) + 6, y + 38, axe, { a: 'end', t: 12, c: C.gris }));
  };

  /** Diagramme en barres ; l'axe vertical part de min */
  const colonnes = (noms, E, axeX, axeY, min = 0, pas = 1) => {
    const n = noms.length, haut = Math.ceil((Math.max(...E) - min) / pas) * pas, u = 150 / haut, w = Math.min(n < 3 ? 80 : 52, 280 / n); let s = '';
    for (let y = 0; y <= haut; y += pas) s += L(0, -y * u, w * n, -y * u, { c: C.gris, w: 0.5 }) + T(-7, 4 - y * u, txt(min + y), { t: 12, a: 'end' });
    E.forEach((v, i) => { s += rect(w * (i + 0.18), (min - v) * u, w * 0.64, (v - min) * u, { fond: C.bleu, f: 0.55, c: C.bleu, w: 1.4 }) + T(w * (i + 0.5), 18, noms[i], { t: 13 }); });
    return fig(`Diagramme en barres. Axe vertical de ${txt(min)} à ${txt(min + haut)}, ${axeY}.${axeX ? ` Axe horizontal, ${axeX}.` : ''} ${noms.map((k, i) => `${k} : ${txt(E[i])}`).join(' ; ')}.`,
      s + L(0, 0, w * n, 0) + T(-18, -haut * u - 13, axeY, { a: 'start', t: 12, c: C.gris }) + (axeX ? T(w * n, 37, axeX, { a: 'end', t: 12, c: C.gris }) : ''));
  };
  /** Le même diagramme, avec un carré numéroté par individu ; les carrés de rangs m sont en rouge */
  const rangs = (V, E, m, axeX) => {
    const w = Math.min(46, 264 / V.length), l = serie(V, E); let k = 0, s = '';
    V.forEach((v, i) => {
      for (let j = 1; j <= E[i]; j++) { const x = m.includes(++k); s += rect(w * i, -20 * j, w - 8, 18, { fond: x ? C.rouge : C.bleu, f: x ? 1 : 0.18, c: x ? C.rouge : C.bleu, w: 1.3 }) + T(w * i + w / 2 - 4, 13.5 - 20 * j, k, { t: 12, c: x ? C.fond : C.encre }); }
      s += T(w * i + w / 2 - 4, 17, txt(v), { t: 13 });
    });
    return fig(`Le même diagramme, avec un carré numéroté par individu, colonne après colonne. En rouge : ${m.map((x) => `le carré ${x}, dans la colonne ${txt(l[x - 1])}`).join(' et ')}.`, s + L(-5, 1, w * V.length - 3, 1) + T(w * V.length - 8, 35, axeX, { a: 'end', t: 12, c: C.gris }));
  };
  /** Feuille de tableur : la première case de chaque ligne est un titre */
  const feuille = (lignes) => {
    const X = (j) => (j ? 90 + (j - 1) * 40 : 24), n = lignes[0].length, gris = { fond: C.gris, f: 0.25, c: C.gris, w: 1 }, dit = []; let s = '';
    for (let j = 0; j < n; j++) s += rect(X(j), 0, X(j + 1) - X(j), 21, gris) + T((X(j) + X(j + 1)) / 2, 15, 'ABCDEFG'[j], { t: 13 });
    lignes.forEach((l, i) => {
      const y = 21 + 25 * i; s += rect(0, y, 24, 25, gris) + T(12, y + 17, i + 1, { t: 13 });
      l.forEach((v, j) => { s += rect(X(j), y, X(j + 1) - X(j), 25, { c: C.gris, w: 1 }) + (j ? T((X(j) + X(j + 1)) / 2, y + 17, v, { t: 13 }) : T(29, y + 17, v, { a: 'start', t: 13, g: 700 })); dit.push(`${'ABCDEFG'[j]}${i + 1} = ${v}`); });
    });
    return fig(`Feuille de tableur : ${dit.join(' ; ')}.`, s);
  };

  // --------------------------------------------------------------- palier 1
  /** Ce que dit chaque indicateur, et ce qu'on répond à l'élève qui le choisit à tort */
  const INDICATEURS = {
    'la moyenne': ['On partage un total en parts égales : c\'est **la moyenne**. On additionne toutes les valeurs, puis on divise par leur nombre.', 'La moyenne donne ce que chacun aurait après un partage équitable. Partage-t-on un total, dans cette situation ?'],
    'la médiane': ['On coupe la série rangée en deux moitiés : c\'est **la médiane**. On range les valeurs, puis on cherche celle du milieu.', 'La médiane coupe la série rangée en deux moitiés. Cherche-t-on à former deux moitiés, dans cette situation ?'],
    'l\'étendue': ['On compare la plus grande et la plus petite valeur : c\'est **l\'étendue**. On calcule leur différence.', 'L\'étendue est l\'écart entre la plus grande et la plus petite valeur. A-t-on besoin de ces deux valeurs, dans cette situation ?'],
    'une fréquence': ['On cherche une part du total : c\'est **une fréquence**. On divise un effectif par l\'effectif total.', 'Une fréquence dit quelle part du total a donné une certaine réponse. Cherche-t-on une part du total, dans cette situation ?']
  };
  const SITUATIONS = {
    'la moyenne': [
      () => `$${rnd(6, 14)}$ serveurs mettent tous leurs pourboires en commun, puis les partagent à parts égales. On veut savoir combien chacun reçoit.`,
      () => 'Une famille a payé $12$ factures d\'eau, toutes différentes. L\'an prochain, elle veut payer la même somme tous les mois, pour le même total. On cherche cette somme.',
      () => { const [a] = prenoms(1), n = rnd(5, 9); return `${a.nom} a fait un voyage à vélo en $${n}$ étapes, de longueurs différentes. ${a.il === 'il' ? 'Il' : 'Elle'} veut refaire le même trajet en $${n}$ étapes égales. On cherche la longueur d'une étape.`; }
    ],
    'la médiane': [
      () => `$${2 * rnd(8, 16)}$ nageuses ont terminé les séries. La moitié la plus rapide sera qualifiée. On cherche le temps qui sépare les deux moitiés.`,
      () => 'Un club de judo veut former deux groupes de même effectif : les plus légers et les plus lourds. On cherche la masse qui sert de limite.',
      () => `Un journal veut écrire : « Un ${pick(['vélo', 'téléphone', 'ordinateur'])} d'occasion sur deux coûte moins cher que ce prix. » On cherche ce prix.`
    ],
    'l\'étendue': [
      () => 'On a relevé la température d\'un désert toutes les heures, pendant une journée. On veut savoir de combien de degrés elle a changé, du moment le plus froid au moment le plus chaud.',
      () => `Le même casque est vendu dans $${rnd(6, 15)}$ magasins, à des prix différents. On veut savoir combien on peut économiser, au maximum, en choisissant bien le magasin.`,
      () => { const [a] = prenoms(1); return `${a.nom} a chronométré $${rnd(8, 15)}$ tours de piste. ${a.il === 'il' ? 'Il' : 'Elle'} veut savoir si ses temps sont proches les uns des autres ou très dispersés.`; }
    ],
    'une fréquence': [
      () => `On a demandé leur boisson préférée à $${10 * rnd(8, 30)}$ clients d'un café. On veut savoir quelle part d'entre eux a répondu « thé ».`,
      () => { const [a, b] = prenoms(2), n = rnd(20, 30), m = rnd(35, 50); return `${a.nom} a réussi $${rnd(12, n - 4)}$ tirs sur $${n}$, et ${b.nom} $${rnd(20, m - 10)}$ tirs sur $${m}$. On veut savoir qui réussit la plus grande part de ses tirs.`; },
      () => `Pendant $${10 * rnd(4, 12)}$ jours, on a noté chaque matin s'il pleuvait ou non. On veut savoir quelle proportion de ces matins a été pluvieuse.`
    ]
  };
  const indicateur = () => {
    const bon = pick(Object.keys(INDICATEURS));
    return qcm({
      title: 'Choisir l\'indicateur qui répond à la question', skill: 'Choisir un indicateur', statement: `${pick(SITUATIONS[bon])()}\n\n**Quel indicateur faut-il calculer ?**`,
      bon, faux: Object.keys(INDICATEURS).filter((k) => k !== bon).map((k) => [k, INDICATEURS[k][1]]),
      hint1: 'Que cherche-t-on : un partage égal, un milieu, un écart ou une part du total ?', hint2: 'Moyenne : partage égal d\'un total. Médiane : milieu de la série rangée. Étendue : écart entre les deux extrêmes. Fréquence : part du total.',
      solution: INDICATEURS[bon][0]
    });
  };

  const NUAGES = [
    { texte: 'Chaque point est un membre d\'une chorale. L\'axe donne son âge.', axe: 'âge (en années)', u: 'ans', de: [8, 13] },
    { texte: 'Chaque point est une portée de chiots. L\'axe donne le nombre de chiots.', axe: 'nombre de chiots', u: 'chiots', de: [1, 3] },
    { texte: 'Chaque point est un bébé né cette semaine. L\'axe donne sa taille.', axe: 'taille (en cm)', u: 'cm', de: [45, 47] },
    { texte: 'Chaque point est une matinée d\'avril. L\'axe donne la température à 8 h.', axe: 'température (en °C)', u: '°C', de: [3, 7] },
    { texte: 'Chaque point est un plant de haricot. L\'axe donne sa hauteur.', axe: 'hauteur (en cm)', u: 'cm', de: [14, 22] }
  ];
  const etendue = () => {
    const S = pick(NUAGES), R = rnd(4, 9), ecart = (l) => { const E = Object.values(compte(l)); return Math.max(...E) - Math.min(...E); };
    const [a, b, l, g, d] = cherche(() => {
      const u = rnd(...S.de), v = u + R; return [u, v, [u, v, ...fois(rnd(8, 13), () => rnd(u, v))], u - rnd(1, 2), v + rnd(1, 2)];
    }, ([u, v, m, x, y]) => x >= 0 && Math.max(...Object.values(compte(m))) < 5 && ecart(m) > 0 && Object.keys(compte(m)).length !== R && new Set([R, y - x, u, v, R + 1, ecart(m)]).size === 6);
    return exo({
      title: 'Étendue lue sur un diagramme en points', skill: 'Lire un diagramme',
      statement: `${S.texte}${points([['', l]], g, d, S.axe)}**Quelle est l'étendue de cette série ?**`, answer: rep(R),
      hint1: 'L\'étendue compare la plus grande valeur et la plus petite. Où lit-on les valeurs : dans la hauteur des piles, ou sous l\'axe ?', hint2: `Le point le plus à droite est au-dessus de $${b}$. Au-dessus de quel nombre est le point le plus à gauche ?`,
      solution: `Les valeurs se lisent sous l'axe. La plus petite est $${a}$, la plus grande est $${b}$ :\n\n$$${b} - ${a} = ${R}$$\n\nL'étendue est de $${R}$ ${S.u}.`,
      fautes: [
        { a: d - g, m: 'C\'est l\'écart entre les deux bouts de l\'axe. Cherche plutôt le premier et le dernier nombre qui ont un point au-dessus d\'eux.' },
        { a: ecart(l), m: 'As-tu comparé la hauteur des piles ? Elle donne des effectifs. L\'étendue se calcule avec les valeurs, écrites sous l\'axe.' },
        { a: [a, b], m: 'C\'est une des deux valeurs à utiliser. L\'étendue est un **écart** : celui qui sépare la plus grande et la plus petite.' },
        { a: R + 1, m: 'As-tu compté les nombres un par un, le premier compris ? L\'étendue est un **écart** : fais une soustraction.' }
      ]
    });
  };

  /** Trois colonnes : valeurs, effectifs. Ou trois mesures sans effectif : la moyenne est alors simple */
  const COLONNES = [
    ['Nombre d\'enfants', 'Nombre de familles', () => [0, 1, 2, 3, 4]], ['Durée (en min)', 'Nombre d\'appels', () => [2, 3, 5, 8, 10]], ['Note', 'Nombre d\'élèves', () => [8, 9, 11, 13, 15, 16]],
    ['Masse (en g)', 'Nombre d\'œufs', () => [55, 58, 60, 62, 65]], ['Prix (en €)', 'Nombre de billets', () => [6, 8, 9, 12, 15]]
  ];
  const MESURES = [
    [['lundi', 'mardi', 'jeudi'], 'Temps de marche (en min)', () => rnd(12, 45), 'le temps de marche moyen'], [['avril', 'mai', 'juin'], 'Jours de pluie', () => rnd(4, 15), 'le nombre moyen de jours de pluie par mois'],
    [['1er tour', '2e tour', '3e tour'], 'Score', () => rnd(21, 48), 'le score moyen par tour'], [['samedi', 'dimanche', 'lundi'], 'Entrées vendues', () => rnd(35, 90), 'le nombre moyen d\'entrées par jour']
  ];
  const quelCalcul = () => {
    const titre = 'Quel calcul donne la moyenne ?', f = (h, b) => `$\\dfrac{${h}}{${b}}$`, plus = (l) => l.join(' + ');
    if (rnd(1, 3) === 1) {
      const [noms, quoi, tire1, but] = pick(MESURES), V = cherche(() => [tire1(), tire1(), tire1()], (l) => new Set(l).size === 3 && l.every((v) => 3 * v !== somme(l))), t = V.slice().sort((a, b) => a - b);
      return qcm({
        title: titre, skill: 'Reconnaître une moyenne simple ou pondérée', statement: `${tableau([['', ...noms], [quoi, ...V.map((v) => `$${v}$`)]])}**Quel calcul donne ${but} ?**`, bon: f(plus(V), 3),
        faux: melange([
          [f(plus(V.map((v, i) => `${i + 1} \\times ${v}`)), 6), 'Pourquoi multiplier par $1$, $2$ et $3$ ? Ces nombres sont des numéros de colonne, et non des effectifs.'],
          [f(plus(V), somme(V)), 'On a divisé la somme par elle-même : le résultat est $1$. Entre combien de mesures faut-il partager ce total ?'],
          [f(`${t[0]} + ${t[2]}`, 2), 'Ce calcul n\'utilise que la plus petite et la plus grande valeur. Une moyenne tient compte de toutes les valeurs.']
        ]),
        hint1: 'La seconde ligne donne-t-elle des effectifs, ou les mesures elles-mêmes ?', hint2: `Chaque colonne contient une seule mesure. Leur total est $${plus(V)} = ${somme(V)}$.`,
        solution: `Chaque colonne contient **une seule** mesure : il n'y a pas d'effectif. On additionne les trois mesures, puis on divise par $3$ :\n\n$$\\frac{${plus(V)}}{3}$$`
      });
    }
    const [quoi, qui, valeurs] = pick(COLONNES), [V, E] = cherche(() => [melange(valeurs()).slice(0, 3).sort((a, b) => a - b), [rnd(2, 9), rnd(2, 9), rnd(2, 9)]], ([v, e]) => new Set(e).size === 3 && !v.some((x) => e.includes(x)) && somme(e) % 5 === 0 && [somme(v) / 3, somme(e) / 3].every((m) => Math.abs(m - somme(v.map((x, i) => x * e[i])) / somme(e)) > 0.15)), N = somme(E);
    const P = V.map((v, i) => `${v} \\times ${E[i]}`);
    return qcm({
      title: titre, skill: 'Reconnaître une moyenne simple ou pondérée', statement: `${tableau([[quoi, ...V.map((v) => `$${v}$`)], [qui, ...E.map((e) => `$${e}$`)]])}**Quel calcul donne la moyenne de cette série ?**`, bon: f(plus(P), N),
      faux: [[f(plus(P), 3), 'Diviser par $3$, c\'est diviser par le nombre de colonnes. Combien de valeurs y a-t-il en tout dans cette série ?'], ...melange([
        [f(plus(V), 3), 'Ce calcul compte chaque valeur une seule fois. À quoi sert la seconde ligne du tableau ?'],
        [f(plus(E), 3), 'Ce calcul donne la moyenne des effectifs. Relis la première ligne : c\'est là que sont les valeurs de la série.'],
        [f(plus(V), N), 'Ce calcul ne compte chaque valeur qu\'une fois, mais il partage entre toutes. Combien de fois la première valeur apparaît-elle ?']
      ])],
      hint1: `Combien de fois la valeur $${V[0]}$ apparaît-elle dans la série ?`, hint2: `La valeur $${V[0]}$ apparaît $${E[0]}$ fois : elle compte pour $${P[0]}$. L'effectif total est $${plus(E)} = ${N}$.`,
      solution: `Chaque valeur compte autant de fois que son effectif : on multiplie, puis on additionne. On divise ensuite par l'effectif total, $${plus(E)} = ${N}$ :\n\n$$\\frac{${plus(P)}}{${N}}$$`
    });
  };

  // --------------------------------------------------------------- palier 2
  const BARRES = [
    { texte: 'Dans une réserve d\'oiseaux, on a compté les œufs de chaque nid.', x: 'nombre d\'œufs', y: 'nombre de nids', un: 'nid', u: ['œuf', 'œufs'], de: [1, 3] },
    { texte: 'On a demandé à des skieurs combien de fois ils sont tombés ce matin.', x: 'nombre de chutes', y: 'nombre de skieurs', un: 'skieur', u: ['chute', 'chutes'], de: [0, 0] },
    { texte: 'Voici l\'âge des enfants inscrits à un stage de voile.', x: 'âge (en années)', y: 'nombre d\'enfants', un: 'enfant', u: ['an', 'ans'], de: [8, 12] },
    { texte: 'Des élèves ont compté leurs essais avant de réussir un tour de magie.', x: 'nombre d\'essais', y: 'nombre d\'élèves', un: 'élève', u: ['essai', 'essais'], de: [2, 5] }
  ];
  const medianeBarres = () => {
    const S = pick(BARRES), pair = rnd(0, 1), entre = rnd(0, 2), n = pair && entre ? 6 : rnd(5, 6);
    const [V, E, l] = cherche(() => { const d = rnd(...S.de), v = fois(n, (_, i) => d + i), e = v.map(() => rnd(1, 6)); return [v, e, serie(v, e)]; }, ([v, e, m]) => {
      const N = m.length, haut = Math.max(...e), M = mediane(m);
      return N % 2 === 1 - pair && N > 10 && N < 20 && haut > 3 && e.filter((x) => x === haut).length === 1 && e.every((x, i) => !i || i === n - 1 || x >= Math.min(e[i - 1], e[i + 1])) && (!pair || (M % 1 !== 0) === entre > 0)
        && new Set([M, (v[0] + v[n - 1]) / 2, v[e.indexOf(haut)], N / 2 + N % 2 / 2, moyenne(m)]).size === 5 && !(M % 1 && [N / 2, moyenne(m)].some((x) => Math.abs(x - M) === 0.5)) && ![milieu(e), mediane(e)].includes(M);
    });
    const N = l.length, k = Math.ceil(N / 2), M = mediane(l), a = l[k - 1], b = l[k], e = (i) => `$${i}^\\text{e}$`, total = `$${E.join(' + ')} = ${N}$`, haute = V[E.indexOf(Math.max(...E))]; let c = 0;
    return exo({
      title: 'Médiane lue sur un diagramme en barres', skill: 'Trouver une médiane sur un diagramme', statement: `${S.texte}${colonnes(V, E, S.x, S.y)}**Quelle est la médiane de cette série ?**`, answer: rep(M),
      hint1: `Combien y a-t-il ${/^[eé]/.test(S.un) ? 'd\'' : 'de '}${S.un}s en tout ? On les imagine rangés, de la colonne de gauche à celle de droite : où est le milieu ?`,
      hint2: `Il y a ${total} ${S.un}s. ${pair ? `Ce nombre est pair : au milieu, il y a le ${e(k)} et le ${e(k + 1)}.` : `Ce nombre est impair : le milieu est le ${e(k)}.`} On les compte à partir de la gauche.`,
      solution: `Il y a ${total} ${S.un}s. On les compte colonne après colonne : $${E.map((x) => (c += x)).join('$ ; $')}$.${rangs(V, E, pair ? [k, k + 1] : [k], S.x)}${pair ? `$${N}$ est pair : au milieu, il y a deux valeurs. La ${e(k)} est $${a}$, la ${e(k + 1)} est $${b}$ :\n\n$$\\frac{${a} + ${b}}{2} = ${nb(M)}$$\n\n` : `$${N}$ est impair : la valeur du milieu est la ${e(k)}. Elle est dans la colonne $${a}$.\n\n`}La médiane est $${nb(M)}$ ${S.u[M < 2 ? 0 : 1]}.`,
      fautes: [
        ...(M % 1 ? [a, b] : []).map((v) => ({ a: rep(v), m: 'L\'effectif total est pair : il y a **deux** valeurs au milieu. Une seule des deux ne suffit pas.' })),
        { a: (V[0] + V[n - 1]) / 2, m: `C'est le milieu de l'axe. Mais les barres n'ont pas toutes la même hauteur : c'est le milieu des ${S.un}s qu'il faut chercher.` },
        ...(M % 1 && [a, b].includes(haute) ? [] : [{ a: rep(haute), m: 'C\'est la valeur de la barre la plus haute, donc la plus fréquente. Cherche plutôt celle du milieu.' }]),
        { a: k, m: 'As-tu donné un **rang**, la place de la valeur du milieu ? Il reste à lire cette valeur, écrite sous l\'axe.' },
        { a: rep(Math.round(100 * moyenne(l)) / 100), m: 'Tu as calculé une **moyenne**. La médiane est la valeur du milieu, quand la série est rangée.' }
      ]
    });
  };

  const FEUILLES = [['Jour', ['lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'], 'Ventes'], ['Mois', ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin'], 'Sorties'], ['Partie', [1, 2, 3, 4, 5, 6], 'Points'], ['Étape', [1, 2, 3, 4, 5, 6], 'Km']];
  const affichage = () => {
    const [a, noms, b] = pick(FEUILLES), n = rnd(5, 6), plage = `B2:${'FG'[n - 5]}2`, quoi = pick(['MOYENNE', 'SOMME', 'MEDIANE', 'MAX']);
    const l = cherche(() => fois(n, () => rnd(12, 48)), (v) => { const t = range(v); return new Set(v).size === n && (2 * moyenne(v)) % 1 === 0 && new Set([moyenne(v), mediane(v), milieu(v), (t[0] + t[n - 1]) / 2, t[n - 1] - t[0], Math.abs(v[n - 1] - v[0]), t[n - 1]]).size === 7 && ![moyenne(v), milieu(v)].some((x) => x === t[2] || x === t[3]); });
    const t = range(l), R = t[n - 1] - t[0], m = moyenne(l), M = mediane(l), calcul = `On additionne les $${n}$ nombres de la plage : le total est $${somme(l)}$. On le divise par $${n}$ :\n\n$$\\frac{${somme(l)}}{${n}} = ${nb(m)}$$`;
    const [formule, juste, indice, corrige] = {
      MOYENNE: [`=MOYENNE(${plage})`, m, 'MOYENNE additionne les nombres de la plage, puis divise ce total. Par combien ?', `La formule calcule la **moyenne**. ${calcul}`],
      SOMME: [`=SOMME(${plage})/${n}`, m, 'SOMME additionne les nombres de la plage. Que fait-on ensuite de ce total ?', `La formule additionne, puis divise par le nombre de valeurs : c'est la **moyenne**. ${calcul}`],
      MEDIANE: [`=MEDIANE(${plage})`, M, 'MEDIANE cherche le milieu de la série. Dans quel ordre faut-il mettre les nombres ?', `La formule donne la **médiane**. On range les valeurs : $${t.join('$ ; $')}$.\n\n${n === 5 ? `Celle du milieu est la $3^\\text{e}$ : $${M}$.` : `Il y en a deux au milieu :\n\n$$\\frac{${t[2]} + ${t[3]}}{2} = ${nb(M)}$$`}`],
      MAX: [`=MAX(${plage})-MIN(${plage})`, R, 'MAX donne la plus grande valeur de la plage, et MIN la plus petite. Que fait-on de ces deux nombres ?', `La formule calcule l'**étendue** : la plus grande valeur moins la plus petite.\n\n$$${t[n - 1]} - ${t[0]} = ${R}$$`]
    }[quoi];
    return exo({
      title: 'Tableur : le nombre affiché par une formule', skill: 'Lire une feuille de tableur', statement: `${feuille([[a, ...noms.slice(0, n)], [b, ...l]])}Dans la cellule B3, on saisit \`${formule}\`.\n\n**Quel nombre s'affiche ?**`, answer: rep(juste),
      hint1: `La plage ${plage} contient les $${n}$ nombres de la ligne 2. Quel indicateur cette formule calcule-t-elle ?`, hint2: indice, solution: `${corrige}\n\nLa cellule B3 affiche $${nb(juste)}$.`,
      fautes: ({
        MEDIANE: [[milieu(l), 'Tu as pris le milieu de la feuille. Pour une médiane, on range d\'abord les nombres dans l\'ordre croissant.'], ...(n === 6 ? [t[2], t[3]].map((v) => [v, 'Le nombre de valeurs est pair : il y en a **deux** au milieu. Tu n\'en as gardé qu\'une.']).concat([[rep(t[2] + t[3] / 2), SANS]]) : []), [rep(m), 'C\'est la moyenne. La fonction MEDIANE cherche la valeur du milieu de la série rangée.']],
        MAX: [[Math.abs(l[n - 1] - l[0]), 'Tu as utilisé la première et la dernière cellule. MAX et MIN cherchent la plus grande et la plus petite valeur, où qu\'elles soient.'], [t[n - 1], 'C\'est ce que donne MAX tout seul. Relis la fin de la formule.'], [t[n - 1] + t[0], 'Relis le signe écrit entre MAX et MIN dans la formule.']]
      }[quoi] || [[somme(l), 'C\'est la somme des nombres de la ligne 2. Il reste une opération à faire.'], [rep(M), 'C\'est la médiane. Cette formule utilise toutes les valeurs : elle commence par les additionner.'], [rep((t[0] + t[n - 1]) / 2), 'Tu n\'as utilisé que la plus petite et la plus grande valeur. La formule utilise toutes les cellules de la plage.'], [rond(somme(l) - l[n - 1] + l[n - 1] / n), SANS]]).map(([x, y]) => ({ a: x, m: y }))
    });
  };

  const TABLES = [
    ['Nombre d\'étoiles', 'Nombre d\'avis', [1, 2, 3, 4, 5], 'des avis'], ['Âge', 'Nombre d\'adhérents', [11, 12, 13, 14, 15], 'des adhérents'],
    ['Prix (en €)', 'Nombre de places', [5, 6, 7, 8, 9], 'des places'], ['Nombre d\'arrêts', 'Nombre de matchs', [6, 7, 8, 9, 10], 'des matchs']
  ];
  const controler = () => {
    const [quoi, qui, V, eux] = pick(TABLES), haut = rnd(0, 1), N = pick([20, 30, 40, 50]), dixieme = (x) => Math.round(10 * x) / 10;
    const E = cherche(() => { const e = [rnd(1, 3), rnd(1, 4), rnd(2, 4)], n = N - somme(e), k = rnd(5, n - 5); e.push(k, n - k); return haut ? e : e.reverse(); }, (e) => { const x = moyenne(serie(V, e)); return Math.abs(dixieme(x) - x) < 1e-9 && dixieme(x) % 1 && Math.abs(x - V[2]) > 0.6; });
    const m = dixieme(moyenne(serie(V, E))), ecrit = (x) => `$${nb(dixieme(x))}$`, [a, b] = haut ? [V[3], V[4]] : [V[0], V[1]];
    return qcm({
      title: 'Contrôler une moyenne sans la calculer', skill: 'Contrôler un résultat', bon: ecrit(m),
      statement: `${tableau([[quoi, ...V.map((v) => `$${v}$`)], [qui, ...E.map((e) => `$${e}$`)]])}**Une seule de ces valeurs peut être la moyenne de cette série. Laquelle ?**\n\n*On peut répondre sans faire le calcul.*`,
      faux: [
        [ecrit(V[4] + rnd(2, 9) / 10), 'Cette valeur dépasse la plus grande valeur du tableau. Une moyenne ne peut pas être au-dessus de toutes les valeurs de la série.'],
        [ecrit(V[0] - rnd(2, 9) / 10), 'Cette valeur est sous la plus petite valeur du tableau. Une moyenne ne peut pas être au-dessous de toutes les valeurs de la série.'],
        [ecrit(V[0] + V[4] - m), 'La moyenne est attirée par les valeurs les plus nombreuses. Regarde dans quelles colonnes sont les grands effectifs.']
      ],
      hint1: 'Une moyenne peut-elle dépasser la plus grande valeur, ou être sous la plus petite ?', hint2: `La moyenne est entre $${V[0]}$ et $${V[4]}$. De quel côté sont les plus grands effectifs ?`,
      solution: `Une moyenne est toujours entre la plus petite valeur, $${V[0]}$, et la plus grande, $${V[4]}$. On élimine ainsi deux réponses.\n\nLa plupart ${eux} sont dans les colonnes $${a}$ et $${b}$ : la moyenne est de ce côté du tableau. C'est donc ${ecrit(m)}.\n\nPar le calcul : le total est $${somme(serie(V, E))}$, et $\\dfrac{${somme(serie(V, E))}}{${N}} = ${nb(m)}$.`
    });
  };

  // --------------------------------------------------------------- palier 3
  /** Neuf valeurs pour chacun, de même moyenne. moitie : ce que la médiane permet de dire ; record : à qui est la plus grande valeur */
  const DUELS = [
    { texte: (a, b) => `${a} et ${b} tirent à l'arc. Chaque point est une volée ; l'axe donne son score.`, axe: 'score', m: [19, 22], moitie: (p, s) => `Au moins la moitié des volées ${p.de} ont un score de $${s}$ ou plus.`, record: (p) => `C'est ${p.nom} qui a réussi la meilleure volée.` },
    { texte: (a, b) => `Chaque point est un tournesol planté par ${a} ou par ${b}. L'axe donne sa hauteur.`, axe: 'hauteur (en cm)', m: [45, 80], moitie: (p, s) => `Au moins la moitié des tournesols ${p.de} mesurent $${s}$ cm ou plus.`, record: (p) => `C'est ${p.nom} qui a planté le tournesol le plus haut.` },
    { texte: (a, b) => `${a} et ${b} lisent le soir. Chaque point est une soirée ; l'axe donne la durée de lecture.`, axe: 'durée (en min)', m: [20, 45], moitie: (p, s) => `Au moins un soir sur deux, ${p.nom} a lu $${s}$ min ou plus.`, record: (p) => `C'est ${p.nom} qui a lu le plus longtemps en une soirée.` }
  ];
  const comparer = () => {
    const S = pick(DUELS), P = prenoms(2), m = rnd(...S.m), large = rnd(0, 1);
    /** Neuf valeurs de moyenne m, à une distance e au plus */
    const neuf = (e) => { const l = fois(8, () => m + rnd(-e, e)); return range([...l, 9 * m - somme(l)]); };
    const D = cherche(() => (large ? [neuf(3), neuf(7)] : [neuf(7), neuf(3)]), ([a, b]) => [a, b].every((l, i) => m - l[0] <= (i === large ? 7 : 3) && l[8] - m <= (i === large ? 7 : 3) && Math.max(...Object.values(compte(l))) < 5) && Math.abs(a[4] - b[4]) > 1 && Math.abs(a[8] - a[0] - b[8] + b[0]) > 3 && a[8] !== b[8]);
    const M = D.map((l) => l[4]), R = D.map((l) => l[8] - l[0]);
    const tirer = () => {
      const [i, j, k, h] = [rnd(0, 1), rnd(0, 1), rnd(0, 1), rnd(0, 1)], s = M[k] + rnd(0, 1), n = D[k].filter((v) => v >= s).length;
      return [
        { t: `La médiane ${P[i].de} est plus grande que celle ${P[1 - i].de}.`, v: M[i] > M[1 - i], p: `Sur neuf valeurs, la médiane est la cinquième : $${M[i]}$ pour ${P[i].nom}, $${M[1 - i]}$ pour ${P[1 - i].nom}.` },
        { t: `L'étendue est plus petite pour ${P[j].nom} que pour ${P[1 - j].nom}.`, v: R[j] < R[1 - j], p: `${P[j].nom} : $${D[j][8]} - ${D[j][0]} = ${R[j]}$. ${P[1 - j].nom} : $${D[1 - j][8]} - ${D[1 - j][0]} = ${R[1 - j]}$.` },
        { t: S.moitie(P[k], s), v: 2 * n > 8, p: `On en compte $${n}$ sur $9$. La médiane ${P[k].de} est $${M[k]}$.` },
        { t: S.record(P[h]), v: D[h][8] > D[1 - h][8], p: `La plus grande valeur est $${D[h][8]}$ pour ${P[h].nom}, $${D[1 - h][8]}$ pour ${P[1 - h].nom}.` },
        pick([
          { t: 'Les moyennes sont égales, donc les deux séries sont aussi dispersées l\'une que l\'autre.', v: false, p: `La moyenne ne dit rien de la dispersion : les étendues sont $${R[0]}$ et $${R[1]}$.` },
          { t: 'Les moyennes sont égales, donc les médianes le sont aussi.', v: false, p: `Ce sont deux indicateurs différents : les médianes sont $${M[0]}$ et $${M[1]}$.` },
          { t: `Si on réunit les deux séries, la moyenne est encore $${m}$.`, v: true, p: `La somme de chaque série est $9 \\times ${m} = ${9 * m}$. Pour les dix-huit valeurs : $\\dfrac{${9 * m} + ${9 * m}}{18} = ${m}$.` },
          { t: 'La somme des neuf valeurs est la même dans les deux séries.', v: true, p: `La moyenne est la même et il y a neuf valeurs à chaque fois : la somme est $9 \\times ${m} = ${9 * m}$.` }
        ])
      ];
    };
    return multi({
      titre: 'Comparer deux séries sur un diagramme en points', competence: 'Comparer deux séries', propositions: cherche(tirer, (l) => l.some((x) => x.v) && l.some((x) => !x.v)),
      sujet: `${S.texte(P[0].nom, P[1].nom)}${points(P.map((p, i) => [p.nom, D[i]]), m - 8, m + 8, S.axe)}Les deux séries ont la même moyenne : $${m}$.`,
      indice: 'Il y a neuf points sur chaque ligne. La médiane est la valeur du cinquième, compté à partir de la gauche.', indice2: `Médiane ${P[0].de} : $${M[0]}$. Étendue ${P[0].de} : $${D[0][8]} - ${D[0][0]} = ${R[0]}$. Il reste à faire de même pour ${P[1].nom}.`
    });
  };

  /** Dernier champ : 1 si les grandes valeurs sont les plus nombreuses */
  const TITRES = [
    ['On a compté les vélos de chaque famille d\'un immeuble.', 'Vélos', 'Nombre de familles', 'Une famille sur deux a plus de vélos que la moyenne !', 'de familles qui ont plus de vélos que la moyenne', 'familles', 0],
    ['On a compté les animaux de chaque foyer d\'une rue.', 'Animaux', 'Nombre de foyers', 'Un foyer sur deux a plus d\'animaux que la moyenne !', 'de foyers qui ont plus d\'animaux que la moyenne', 'foyers', 0],
    ['Un club offre cinq séances d\'essai. On a compté celles que chaque inscrit a suivies.', 'Séances', 'Nombre d\'inscrits', 'Un inscrit sur deux est venu plus souvent que la moyenne !', 'd\'inscrits qui ont suivi plus de séances que la moyenne', 'inscrits', 1],
    ['Des visiteurs ont joué à un quiz de cinq questions. On a noté leur score.', 'Score', 'Nombre de joueurs', 'Un joueur sur deux a fait mieux que la moyenne !', 'de joueurs qui ont fait mieux que la moyenne', 'joueurs', 1]
  ];
  const journal = () => {
    const [debut, quoi, qui, titre, but, eux, grand] = pick(TITRES), N = pick([20, 25, 50]), V = [0, 1, 2, 3, 4, 5], plusDe = (E, m) => 100 * somme(E.filter((e, i) => V[i] > m)) / N;
    const [E, m, p] = cherche(() => {
      // six parts de N, de la plus grande à la plus petite, rangées autour d'un seul sommet
      const c = range([0, N, ...V.slice(1).map(() => rnd(1, N - 1))]), d = V.map((i) => c[i + 1] - c[i]).sort((a, b) => b - a), e = pick([[0, 1, 2, 3, 4, 5], [1, 0, 2, 3, 4, 5], [3, 1, 0, 2, 4, 5]]).map((i) => d[i]);
      if (grand) e.reverse();
      const x = moyenne(serie(V, e)); return [e, x, plusDe(e, x)];
    }, ([e, x, y]) => Math.min(...e) > 0 && x % 1 && Math.abs(y - 50) >= 10 && y >= 20 && new Set([y, 100 - y, y * N / 100, plusDe(e, 2.5), 50, x]).size === 6);
    const n = p * N / 100, k = Math.ceil(m), sup = E.slice(k), T = somme(serie(V, E));
    return exo({
      title: 'Juger un titre de journal', skill: 'Critiquer une affirmation', answer: rep(p),
      statement: `${debut}${tableau([[quoi, ...V.map((v) => `$${v}$`)], [qui, ...E.map((e) => `$${e}$`)]])}Le journal local en tire ce titre : « ${titre} »\n\n**En réalité, quel est le pourcentage ${but} ?**`,
      hint1: 'Le titre parle de la moyenne. Il faut donc la calculer, avec les effectifs, avant de compter.', hint2: `Il y a $${N}$ ${eux}. La somme des produits est $${T}$ : la moyenne est $\\dfrac{${T}}{${N}} = ${nb(m)}$. Quelles colonnes sont au-dessus ?`,
      solution: `**Moyenne.** On multiplie chaque valeur par son effectif : ${V.map((v, i) => `$${v} \\times ${E[i]} = ${v * E[i]}$`).join(' ; ')}. La somme des produits est $${T}$, pour $${N}$ ${eux} : $\\dfrac{${T}}{${N}} = ${nb(m)}$.\n\n**Au-dessus de la moyenne.** Ce sont les colonnes à partir de $${k}$ : $${sup.length > 1 ? `${sup.join(' + ')} = ${n}` : n}$ ${eux}.\n\n**Pourcentage.** $\\dfrac{${n}}{${N}} = ${nb(p / 100)} = ${nb(p)}\\,\\%$.\n\nLe titre est faux : ce n'est pas $50\\,\\%$, mais $${nb(p)}\\,\\%$. C'est la **médiane**, et non la moyenne, qui est au milieu de la série rangée.`,
      fautes: [
        { a: 100 - p, m: 'C\'est le pourcentage de ceux qui sont **sous** la moyenne. La question porte sur les autres.' },
        { a: rep(p / 100), m: 'C\'est une fréquence écrite sous forme décimale. La question demande un pourcentage.' },
        { a: n, m: 'C\'est un effectif. Quelle part de l\'effectif total représente-t-il, en pourcentage ?' },
        { a: 50, m: 'C\'est ce qu\'affirme le journal. Calcule la moyenne, puis compte ceux qui la dépassent.' },
        { a: plusDe(E, 2.5), m: 'C\'est ce qu\'on trouve avec le milieu de la première ligne. La moyenne dépend aussi des effectifs : calcule-la.' },
        { a: rep(m), m: 'Tu as trouvé la moyenne. Il reste à compter ceux qui la dépassent, puis à écrire cette part en pourcentage.' }
      ]
    });
  };

  const CELLULES = [['Enfants', 'Familles', [0, 1, 2, 3, 4]], ['Points', 'Lancers', [1, 2, 5, 10, 20]], ['Prix', 'Billets', [6, 8, 10, 12, 15]], ['Âge', 'Inscrits', [11, 12, 13, 14, 15]], ['Durée', 'Appels', [2, 4, 5, 8, 10]]];
  const formules = () => {
    const [quoi, qui, V] = pick(CELLULES), inverse = rnd(0, 1), frequence = rnd(1, 5) < 3, j = rnd(1, 3), c = 'BCDEF'[j], x = 1 + inverse, y = 2 - inverse, l = (i) => `B${i}:F${i}`;
    const E = cherche(() => V.map(() => rnd(2, 12)), (e) => { const m = moyenne(serie(V, e)), f = e[j] / somme(e); return new Set(e).size === 5 && [moyenne(V), somme(V.map((v, i) => v * e[i])) / somme(V)].every((z) => Math.abs(z - m) > 0.2) && Math.abs(V[j] / somme(V) - f) > 0.02 && e[j] !== V[j]; });
    const lignes = inverse ? [[qui, ...E], [quoi, ...V]] : [[quoi, ...V], [qui, ...E]], f = (s) => `\`${s}\``, produits = V.map((v, i) => v * E[i]);
    if (!frequence) lignes.push(['Produit', ...produits]);
    const [bon, faux] = frequence ? [`=${c}${y}/SOMME(${l(y)})`, [
      [`=${c}${x}/SOMME(${l(x)})`, `La ligne ${x} contient les valeurs de la série. Une fréquence se calcule avec des effectifs.`],
      [`=${c}${y}/5`, 'Diviser par 5, c\'est diviser par le nombre de colonnes. De quel total cherche-t-on une part ?'],
      [`=SOMME(${l(y)})/${c}${y}`, 'Cette formule donne un nombre plus grand que 1. Une fréquence est toujours comprise entre 0 et 1.'],
      [`=MOYENNE(${l(y)})`, 'Cette formule donne la moyenne des effectifs. Elle ne dit rien de la valeur demandée.']
    ]] : [`=SOMME(${l(3)})/SOMME(${l(y)})`, [
      [`=MOYENNE(${l(x)})`, 'Cette formule compte chaque valeur une seule fois. À quoi servent les effectifs ?'],
      [`=MOYENNE(${l(3)})`, 'MOYENNE divise par le nombre de cellules de la plage, ici 5. Y a-t-il seulement 5 valeurs dans la série ?'],
      [`=SOMME(${l(3)})/SOMME(${l(x)})`, `Cette formule divise par la somme des nombres de la ligne ${x}. Cette ligne contient-elle des valeurs ou des effectifs ?`],
      [`=SOMME(${l(x)})/SOMME(${l(y)})`, `Cette formule additionne la ligne ${x} sans tenir compte des effectifs. À quoi sert la ligne 3 ?`]
    ]];
    return qcm({
      title: 'Tableur : choisir la bonne formule', skill: 'Écrire une formule de tableur', bon: f(bon), faux: melange(faux).map(([a, b]) => [f(a), b]),
      statement: `${feuille(lignes)}${frequence ? '' : 'La ligne 3 contient les produits des deux premières lignes.\n\n'}**Quelle formule donne ${frequence ? `la fréquence de la valeur $${V[j]}$` : 'la moyenne de cette série'} ?**`,
      hint1: 'Quelle ligne contient les valeurs de la série ? Quelle ligne dit combien de fois chacune apparaît ?',
      hint2: frequence ? `La valeur $${V[j]}$ apparaît $${E[j]}$ fois. L'effectif total est la somme des nombres de la ligne ${y}.` : 'On additionne les produits, puis on divise par l\'effectif total. Dans quelle ligne sont les effectifs ?',
      solution: `Les effectifs sont dans la ligne ${y}. ${frequence ? `La valeur $${V[j]}$ a pour effectif $${E[j]}$, dans la cellule ${c}${y}. On divise` : `Le total des produits, ${f(`SOMME(${l(3)})`)}, vaut $${somme(produits)}$. On le divise`} par l'effectif total, ${f(`SOMME(${l(y)})`)}, qui vaut $${somme(E)}$.\n\nLa bonne formule est ${f(bon)}.`
    });
  };

  // --------------------------------------------------------------- palier 4
  const AFFICHES = [[['mars', 'avril'], 'd\'abonnés', 'abonnés de la chaîne'], [['2024', '2025'], 'de visiteurs', 'visiteurs par jour'], [['juin', 'juillet'], 'de vélos loués', 'vélos loués dans le mois']];
  const trompeur = () => {
    const [x, quoi, axe] = pick(AFFICHES), monte = rnd(0, 2) > 0, r = rnd(2, 4), hauteur = monte ? 100 * (r - 1) : 100 - 100 / r;
    // les barres ont pour hauteurs 1 et r graduations : l'axe commence à min
    const [A, p] = cherche(() => [50 * rnd(4, 20), pick([4, 5, 6, 8, 9, 10, 12, 15])], ([a, t]) => { const d = a * t / 100, e = d / (r - 1); return d % 1 === 0 && [2, 4, 5, 6, 8, 10, 15, 20, 25, 30, 40, 50].includes(e) && d !== t && d !== hauteur; });
    const d = A * p / 100, e = d / (r - 1), B = monte ? A + d : A - d, min = Math.min(A, B) - e;
    return exo({
      title: 'Graphique trompeur : la vraie évolution', skill: 'Critiquer un graphique', answer: rep(p),
      statement: `Un journal publie ce graphique, avec ce titre : « ${['Deux', 'Trois', 'Quatre'][r - 2]} fois ${monte ? 'plus' : 'moins'} ${quoi} ! »${colonnes(x, [A, B], '', axe, min, e)}**En réalité, de quel pourcentage le nombre ${quoi} a-t-il ${monte ? 'augmenté' : 'baissé'} ?**`,
      hint1: 'À quel nombre l\'axe vertical commence-t-il ? La hauteur d\'une barre ne donne donc pas sa valeur : il faut lire l\'axe.', hint2: `On lit $${nb(A)}$ en ${x[0]} et $${nb(B)}$ en ${x[1]}. Quelle part de la valeur de départ l'écart représente-t-il ?`,
      solution: `L'axe commence à $${nb(min)}$, et non à $0$ : la hauteur des barres trompe. On lit donc les valeurs sur l'axe.\n\n• En ${x[0]} : $${nb(A)}$. En ${x[1]} : $${nb(B)}$.\n• Écart : $${nb(Math.max(A, B))} - ${nb(Math.min(A, B))} = ${nb(d)}$.\n• Part de la valeur de départ : $\\dfrac{${nb(d)}}{${nb(A)}} = ${nb(p / 100)} = ${p}\\,\\%$.\n\nLa ${monte ? 'hausse' : 'baisse'} est de $${p}\\,\\%$ seulement : le titre est faux.`,
      fautes: [
        { a: rep(Math.round(10 * hauteur) / 10), m: 'Tu as comparé la hauteur des barres, comme le journal. Mais l\'axe vertical ne commence pas à $0$ : lis les valeurs.' },
        { a: d, m: 'C\'est l\'écart entre les deux valeurs, et non un pourcentage. Compare-le à la valeur de départ.' },
        { a: rep(Math.round(1000 * d / B) / 10), m: 'Tu as divisé l\'écart par la valeur d\'arrivée. Une évolution se compare à la valeur **de départ**.' },
        { a: rep(Math.round(1000 * B / A) / 10), m: 'Tu as comparé la valeur d\'arrivée à celle de départ, qui représente $100\\,\\%$. Il reste à trouver l\'écart avec $100\\,\\%$.' }
      ]
    });
  };

  const GROUPES = [
    { texte: (a, b, x, p) => `Dans une école de musique, l'âge moyen des guitaristes est de $${a}$ ans, celui des pianistes de $${b}$ ans. ${p.nom} a $${x}$ ans et passe de la guitare au piano.`, noms: ['des guitaristes', 'des pianistes'], de: [10, 16], pas: 1 },
    { texte: (a, b, x, p) => `La taille moyenne est de $${a}$ cm dans l'équipe rouge et de $${b}$ cm dans l'équipe bleue. ${p.nom} mesure $${x}$ cm et passe de l'équipe rouge à l'équipe bleue.`, noms: ['de l\'équipe rouge', 'de l\'équipe bleue'], de: [158, 176], pas: 1 },
    { texte: (a, b, x, p) => `La masse moyenne des melons est de $${nb(a)}$ g dans la première caisse et de $${nb(b)}$ g dans la seconde. ${p.nom} prend un melon de $${nb(x)}$ g dans la première caisse et le met dans la seconde.`, noms: ['de la première caisse', 'de la seconde caisse'], de: [80, 110], pas: 10 }
  ];
  const changement = () => {
    const S = pick(GROUPES), v = () => S.pas * rnd(...S.de);
    // effets : la première moyenne monte, la seconde monte ; il faut que x soit sous la première, au-dessus de la seconde
    const EFFETS = [[1, 1, 'Les deux moyennes augmentent.', 'au-dessous de la première moyenne et au-dessus de la seconde'], [0, 0, 'Les deux moyennes baissent.', 'au-dessus de la première moyenne et au-dessous de la seconde'],
      [1, 0, `La moyenne ${S.noms[0]} augmente, celle ${S.noms[1]} baisse.`, 'au-dessous des deux moyennes'], [0, 1, `La moyenne ${S.noms[0]} baisse, celle ${S.noms[1]} augmente.`, 'au-dessus des deux moyennes']];
    const but = pick(EFFETS), [a, b, x] = cherche(() => [v(), v(), v()], ([i, j, k]) => Math.abs(i - j) > S.pas && k !== i && k !== j && k < i === !!but[0] && k > j === !!but[1]);
    const bilan = (i, sens, s) => `**La moyenne ${S.noms[i]} ${sens ? 'augmente' : 'baisse'}.** ${s}`;
    return qcm({
      title: 'Changer de groupe : que deviennent les moyennes ?', skill: 'Raisonner sur une moyenne', statement: `${S.texte(a, b, x, prenoms(1)[0])}\n\n**Que deviennent les deux moyennes ?**`, bon: but[2],
      faux: melange(EFFETS.filter((e) => e !== but)).map((e) => [e[2], `Pour cela, il faudrait que la valeur déplacée soit ${e[3]}. Est-ce le cas ?`]),
      hint1: 'On ne connaît pas les effectifs, et ce n\'est pas gênant. Que devient une moyenne quand on ajoute une valeur plus grande qu\'elle ? Et quand on en retire une ?', hint2: `On compare $${nb(x)}$ à $${nb(a)}$, puis à $${nb(b)}$.`,
      solution: `${bilan(0, but[0], `On retire une valeur plus ${x < a ? 'petite' : 'grande'} que la moyenne : $${nb(x)} ${x < a ? '<' : '>'} ${nb(a)}$. Sans elle, le partage équitable donne ${x < a ? 'plus' : 'moins'} à chacun.`)}\n\n${bilan(1, but[1], `On ajoute une valeur plus ${x < b ? 'petite' : 'grande'} que la moyenne : $${nb(x)} ${x < b ? '<' : '>'} ${nb(b)}$. Avec elle, le partage équitable donne ${x < b ? 'moins' : 'plus'} à chacun.`)}${but[0] === but[1] ? `\n\nLes deux moyennes ${but[0] ? 'augmentent' : 'baissent'} donc, et pourtant aucune valeur n'a changé : seuls les groupes ont changé.` : ''}`
    });
  };

  /** Ce qu'on range ; la valeur ajoutée ; unité ; plus petite valeur ; écart entre deux valeurs voisines, au plus */
  const RANGEES = [
    [(n) => `les prix, en euros, d'un même jeu dans $${n}$ magasins`, 'On ajoute un magasin, dont on ne connaît pas le prix.', '€', [24, 30], 6], [(n) => `les âges, en années, des $${n}$ inscrits à un stage`, 'Une personne de plus s\'inscrit. On ne connaît pas son âge.', 'ans', [9, 14], 6],
    [(n) => `les durées, en minutes, de $${n}$ films`, 'On ajoute un film, dont on ne connaît pas la durée.', 'min', [72, 88], 12], [(n) => `les masses, en kilogrammes, de $${n}$ colis`, 'On ajoute un colis, dont on ne connaît pas la masse.', 'kg', [2, 6], 5]
  ];
  const limite = () => {
    const [quoi, ajout, u, de, ecart] = pick(RANGEES), n = rnd(6, 9), max = rnd(0, 1) === 1, N = n + 1, k = Math.ceil(N / 2), mot = max ? 'grande' : 'petite', e = (i) => `$${i}^\\text{e}$`;
    const [l, a, b] = cherche(() => { let x = rnd(...de); const t = fois(n, () => (x += rnd(2, ecart))), s = max ? [...t, Infinity] : [-Infinity, ...t]; return [t, s[k - 1], s[N % 2 ? k - 1 : k]]; }, ([t, i, j]) => ![(i + j) / 2, mediane(t)].includes((t[0] + t[n - 1]) / 2)), M = (a + b) / 2;
    return exo({
      title: 'Jusqu\'où peut aller la médiane ?', skill: 'Raisonner sur une médiane', answer: rep(M),
      statement: `Voici, dans l'ordre croissant, ${quoi(n)} :\n\n$${l.join('$ ; $')}$\n\n${ajout}\n\n**Quelle est la plus ${mot} valeur possible de la nouvelle médiane ?**`,
      hint1: `Où se place la nouvelle valeur si elle est très ${mot} ? Et si elle est encore plus ${mot} ?`, hint2: `On place la nouvelle valeur ${max ? 'à la fin' : 'au début'} de la liste. Il y a maintenant $${N}$ valeurs : ${N % 2 ? `celle du milieu est la ${e(k)}.` : `au milieu, il y a la ${e(k)} et la ${e(k + 1)}.`}`,
      solution: `La médiane est la plus ${mot} possible quand la nouvelle valeur se place ${max ? 'à la fin' : 'au début'} de la liste :\n\n$${(max ? [...l, '?'] : ['?', ...l]).join('$ ; $')}$\n\nMême ${max ? 'énorme' : 'minuscule'}, elle n'y prend qu'une place. Il y a maintenant $${N}$ valeurs. ${N % 2 ? `La médiane est la ${e(k)}.` : `La médiane est la moyenne de la ${e(k)} et de la ${e(k + 1)} :\n\n$$\\frac{${a} + ${b}}{2} = ${nb(M)}$$`}\n\nLa plus ${mot} médiane possible est $${nb(M)}$ ${u}.`,
      fautes: [
        { a: rep(mediane(l)), m: 'C\'est la médiane **avant** l\'ajout. Avec une valeur de plus, les rangs du milieu changent.' },
        { a: max ? l[n - 1] : l[0], m: `C'est la plus ${mot} valeur de la liste. La médiane, elle, reste au milieu de la série rangée.` },
        ...(N % 2 ? [] : [{ a: max ? b : a, m: 'Avec un effectif total pair, la médiane est la moyenne des **deux** valeurs du milieu.' }, { a: rep(a + b / 2), m: SANS }]),
        { a: rep((l[0] + l[n - 1]) / 2), m: 'Tu as pris le milieu entre la plus petite et la plus grande valeur. La médiane dépend des rangs, et non des extrêmes.' }
      ]
    });
  };

  // --------------------------------------------------------------- erreurs reconnues dans les anciens exercices
  /** Série écrite dans l'énoncé : « 12~;~8~;~15 », « 12, 8, 15, 9 » ou « $12$ ; $8$ ; $15$ ; $9$ » */
  const lue = (t) => (t.includes('~;~') ? t.split('~;~').map((s, i) => Number(s.match(i ? /-?\d+/ : /-?\d+(?=\D*$)/)[0])) : t.match(/\d+(?:\$?(?:,| ;) \$?\d+){3,}/)[0].split(/\D+/).map(Number));
  /** Lignes d'un tableau écrit en LaTeX, sans leur titre */
  const cases = (t) => [...t.matchAll(/\\text\{[^}]*\} & (.+?) \\\\/g)].map((m) => m[1].split(' & '));
  /** Effectifs (hauteur des rectangles) et nombres écrits sous l'axe, dans un ancien diagramme : ses graduations donnent l'échelle */
  const axes = (t) => {
    const g = [...t.matchAll(/y="([\d.]+)" text-anchor="end"[^>]*>(\d+)</g)], u = (g[0][1] - g[1][1]) / g[1][2];
    return [[...t.matchAll(/<rect [^>]*height="([\d.]+)"/g)].map((m) => Math.round(m[1] / u)), [...t.matchAll(/y="17[46]" text-anchor="middle"[^>]*>(\d+)</g)].map((m) => Number(m[1]))];
  };
  const nombre = (s) => Number(s.replace('{,}', '.').replace(',', '.'));
  const rond = (x) => [10, 100].map((k) => rep(Math.round(x * k) / k));
  /** Dernière classe [a ; b[ citée ; effectif total annoncé ; borne citée à la fin de la question */
  const classe = (t) => [...t.matchAll(/\[(\d+) ; (\d+)\[/g)].pop().slice(1).map(Number);
  const total = (t) => Number(t.match(/répartition de (\d+)/)[1]);
  const borne = (t) => Number(t.match(/ à (\d+) \S+ \?/)[1]);

  const DEUX = 'Le nombre de valeurs est pair : il y en a **deux** au milieu, et une seule ne suffit pas.';
  const RANG = 'As-tu donné un **rang**, la place de la valeur du milieu ? Cherche la valeur qui occupe cette place dans la série rangée.';
  const SANS = 'C\'est ce qu\'affiche la calculatrice quand la somme n\'est pas entre parenthèses : elle ne divise que le dernier nombre.';
  const REPETE = 'As-tu compté une seule fois une valeur répétée ? Chaque valeur compte autant de fois qu\'elle apparaît.';
  /** Valeurs différentes, s'il y en a de répétées */
  const uniques = (l, f) => { const u = [...new Set(l)]; return u.length < l.length ? [[f(u), REPETE]] : []; };
  const parMoyenne = (t) => { const s = lue(t), l = range(s), n = l.length; return [
    [somme(l), 'C\'est la somme des valeurs. Une moyenne est un partage équitable : il reste à diviser cette somme.'],
    ...uniques(l, (u) => rond(moyenne(u))),
    [(l[0] + l[n - 1]) / 2, 'C\'est le milieu entre la plus petite et la plus grande valeur. Une moyenne tient compte de toutes les valeurs.'],
    [mediane(l), 'C\'est la valeur du milieu de la série rangée : la **médiane**. Pour une moyenne, on additionne, puis on divise.'],
    [rond(somme(l) - s[n - 1] + s[n - 1] / n), SANS],
    [[...rond(somme(l) / (n - 1)), ...rond(somme(l) / (n + 1))], 'La somme est bonne, mais tu ne l\'as pas divisée par le bon nombre. Combien y a-t-il de valeurs ?']
  ]; };
  const parMediane = (t) => { const l = lue(t), r = range(l), n = l.length, a = r[n / 2 - 1], b = r[n / 2]; return [
    ...(milieu(l) === mediane(l) ? [] : [[milieu(l), 'C\'est le milieu de la liste telle qu\'elle est écrite. Range d\'abord les valeurs dans l\'ordre croissant.']]),
    ...(n % 2 || a === b ? [] : [[[a, b], DEUX]]),
    [rond(moyenne(l)), 'C\'est la **moyenne** de la série. La médiane est la valeur du milieu de la série rangée.'],
    [(r[0] + r[n - 1]) / 2, 'C\'est le milieu entre la plus petite et la plus grande valeur. La médiane dépend de toute la série rangée.'],
    ...uniques(l, mediane),
    [[n / 2, (n + 1) / 2], RANG],
    ...(n % 2 ? [] : [[a + b / 2, SANS]])
  ]; };
  const parEtendue = (t) => { const l = lue(t), r = range(l), n = l.length; return [
    [Math.abs(l[n - 1] - l[0]), 'C\'est l\'écart entre la première et la dernière valeur de la liste. Cherche la plus grande et la plus petite, où qu\'elles soient.'],
    [[r[n - 1], r[0]], 'C\'est une valeur de la série. L\'étendue est un **écart** : celui qui sépare la plus grande et la plus petite valeur.'],
    [r[0] + r[n - 1], 'C\'est la somme de la plus grande et de la plus petite valeur. Un écart se calcule avec une soustraction.'],
    [[...rond(moyenne(l)), mediane(l)], 'La moyenne et la médiane donnent une valeur centrale. L\'étendue est l\'écart entre la plus grande et la plus petite valeur.']
  ]; };
  const parTableau = (t) => { const [V, E] = cases(t).map((r) => r.map(Number)), l = serie(V, E), N = l.length, a = l[N / 2 - 1], b = l[N / 2]; return [
    ...(N % 2 || a === b ? [] : [[[a, b], DEUX]]),
    [mediane(V), 'C\'est le milieu de la première ligne. Chaque valeur compte autant de fois que son effectif.'],
    [V.filter((v, i) => E[i] === Math.max(...E)), 'Cette valeur a le plus grand effectif. La médiane est la valeur du milieu, quand toutes les valeurs sont rangées.'],
    [[N / 2, (N + 1) / 2], RANG],
    [[mediane(E), milieu(E)], 'As-tu cherché le milieu des effectifs ? Les valeurs de la série sont dans la première ligne du tableau.'],
    [rond(moyenne(l)), 'C\'est la **moyenne** de la série. La médiane est la valeur du milieu, quand toutes les valeurs sont rangées.']
  ]; };
  /** mot : ce qui dit combien de fois compte chaque valeur */
  const parPoids = (V, E, mot) => { const p = somme(V.map((v, i) => v * E[i])); return [
    [rond(moyenne(V)), `C'est la moyenne simple des valeurs. Chaque valeur compte autant de fois que son ${mot}.`],
    [rond(p + V[V.length - 1] * E[E.length - 1] * (1 / somme(E) - 1)), SANS],
    [p, `C'est la somme des produits. Il reste à la diviser par la somme des ${mot}s.`],
    [rond(p / V.length), `C'est la somme des produits divisée par ${V.length}. Il faut la diviser par la somme des ${mot}s.`],
    [rond(moyenne(E)), `C'est la moyenne des ${mot}s. Ils disent combien de fois compte chaque valeur.`]
  ]; };
  const parFrequence = (e, N, E = []) => [
    [e, 'C\'est un effectif. Une fréquence le compare à l\'effectif total : divise, puis écris le résultat en pourcentage.'],
    [rep(e / N), 'C\'est la fréquence sous forme décimale. La question demande un pourcentage.'],
    [E.filter((x) => x !== e).map((x) => 100 * x / N), 'C\'est la fréquence d\'une autre valeur ou d\'une autre classe. Relis la question.'],
    [rond(100 * e / (N - e)), 'C\'est la comparaison de cet effectif avec tous les autres réunis. Une fréquence se calcule avec l\'effectif **total**.'],
    [100 - 100 * e / N, 'C\'est la part de toutes les autres réponses réunies. Relis la question.']
  ];
  const parTotal = (E, mot) => [
    [E.length, `C'est le nombre de ${mot}s. Il faut additionner leurs hauteurs, lues sur l'axe vertical.`],
    [Math.max(...E), 'C\'est la plus grande hauteur. Il faut additionner toutes les hauteurs.'],
    [E.map((e) => somme(E) - e), `Il manque une hauteur dans ta somme. Vérifie que tu as compté chaque ${mot}.`]
  ];
  /** Effectifs des classes placées avant ou après la borne b ; f : effectif lui-même, ou pourcentage */
  const parCote = (t, b, apres, f = (x) => x) => { const [E, B] = axes(t), j = B.indexOf(b), l = apres ? E.slice(j) : E.slice(0, j).reverse(), S = somme(l); return [
    [f(somme(E) - S), 'C\'est ce que donne l\'autre côté de la graduation. Relis la question : plus grand, ou plus petit ?'],
    [f(l[0]), 'C\'est ce que donne un seul rectangle. Toutes les classes situées du bon côté de la graduation comptent.'],
    [[f(S - l[0]), f(S + (apres ? E[j - 1] : E[j]))], 'Vérifie où commence ta somme : tu as pris un rectangle de trop, ou tu en as oublié un.']
  ]; };
  /** Valeurs de la classe [a ; b[, avec une erreur sur une borne ; f : effectif lui-même, ou hauteur */
  const parBornes = (t, f = (x) => x) => { const l = lue(t), [a, b] = classe(t), n = (c) => f(l.filter(c).length); return [
    [n((v) => v >= a && v <= b), `As-tu compté $${b}$ ? Le crochet est tourné vers l'extérieur : cette valeur va dans la classe suivante.`],
    [n((v) => v > a && v < b), `As-tu oublié $${a}$ ? Le crochet est tourné vers l'intérieur : cette valeur est dans la classe.`]
  ]; };
  /** Affirmations : ce qu'on propose d'essayer à l'élève qui s'est trompé */
  const ESSAIS = [
    [/toutes les notes d'une série, la moyenne/, 'Essaie avec les notes $10$ et $14$, puis ajoute les points à chacune. Compare les deux moyennes.'],
    [/toutes les notes d'une série, l'étendue/, 'Essaie avec les notes $10$ et $14$, puis ajoute les points à chacune. L\'écart entre les deux a-t-il changé ?'],
    [/valeur encore plus grande, la médiane/, 'Essaie avec $3$ ; $5$ ; $8$, puis remplace $8$ par $100$. Quelle valeur est au milieu ?'],
    [/toujours l'une des valeurs/, 'Essaie avec la série $1$ ; $2$. Sa moyenne est-elle dans la liste ?'],
    [/inférieures ou égales à sa médiane/, 'Essaie avec $3$ ; $5$ ; $8$ ; $9$ ; $9$. Combien de valeurs ne dépassent pas la médiane ?'],
    [/multiplie toutes les valeurs.*la moyenne/, 'Essaie avec les notes $4$ et $6$, puis multiplie chacune. Compare les deux moyennes.'],
    [/forcément la même médiane/, 'Essaie avec $1$ ; $2$ ; $9$, puis avec $3$ ; $4$ ; $5$. Compare les moyennes, puis les médianes.'],
    [/toutes les notes d'une série, la médiane/, 'Essaie avec $8$ ; $10$ ; $15$, puis ajoute les points à chaque note. Quelle note est au milieu ?'],
    [/multiplie toutes les valeurs.*l'étendue/, 'Essaie avec les notes $4$ et $6$, puis multiplie chacune. Compare les deux étendues.'],
    [/toujours comprise entre/, 'Essaie avec $2$ ; $3$ ; $10$. Un partage équitable peut-il donner plus de $10$ à chacun, ou moins de $2$ ?'],
    [/moitié des valeurs sont au-dessus/, 'Essaie avec $1$ ; $2$ ; $9$. Combien de valeurs dépassent la moyenne ?']
  ];

  const ERREURS = {
    'Calcul de la moyenne simple': parMoyenne, 'Moyenne simple': parMoyenne, 'Étendue d\'une série statistique': parEtendue, 'Étendue d\'une série': parEtendue,
    'Médiane d\'une série non rangée (effectif impair)': parMediane, 'Médiane d\'une série non rangée (effectif pair)': parMediane, 'Détermination de la médiane (effectif impair)': parMediane, 'Détermination de la médiane (effectif pair)': parMediane,
    'Médiane d\'une série impaire': parMediane, 'Corriger l\'erreur : médiane d\'une série paire': parMediane,
    'Trouver l\'erreur : médiane d\'une série paire': (t, q) => [1, 2, 3, 4, 5, 6].map((n) => [n, n > t.match(/\*\*Ligne/g).length ? 'Ce travail n\'a pas autant de lignes. Relis les numéros écrits en gras.' : n < q.answer ? 'Cette ligne est juste. Refais son calcul pour t\'en assurer, puis lis la suite.' : 'Cette ligne découle d\'une ligne déjà fausse. On cherche la **première** ligne fausse.']),
    'Médiane d\'une série donnée par un tableau (effectif impair)': parTableau, 'Médiane d\'une série donnée par un tableau (effectif pair)': parTableau,
    'Moyenne pondérée par les effectifs': (t) => parPoids(...cases(t).map((r) => r.map(Number)), 'effectif'),
    'Moyenne pondérée avec coefficients': (t) => parPoids(...[/Note \$(\d+)/g, /coefficient \$(\d+)/g].map((re) => [...t.matchAll(re)].map((m) => Number(m[1]))), 'coefficient'),
    'Moyenne pondérée (Brevet)': () => parPoids([8, 12, 16], [10, 15, 5], 'effectif'),
    'Calculer une fréquence en pourcentage': (t) => { const [V, e] = cases(t), E = e.map(Number); return parFrequence(E[V.findIndex((v) => v.replace(/\\text\{|\}/g, '') === t.match(/la valeur « (.+?) »/)[1])], somme(E), E); },
    'Histogramme : fréquence d\'une classe': (t) => { const [E, B] = axes(t); return parFrequence(E[B.indexOf(classe(t)[0])], somme(E), E); },
    'Lire un diagramme en barres : effectif total': (t) => { const [E, V] = axes(t); return [...parTotal(E, 'barre'), [somme(V), 'C\'est la somme des notes. Le nombre d\'élèves se lit sur l\'axe vertical, à la hauteur de chaque barre.']]; },
    'Lire un histogramme : effectif total': (t) => parTotal(axes(t)[0], 'rectangle'),
    'Lire un diagramme en barres : valeur la plus fréquente': (t) => { const [E, V] = axes(t); return [
      [Math.max(...E), 'C\'est la hauteur de la plus grande barre : un nombre d\'élèves. La note est écrite sous cette barre.'],
      [V[V.length - 1], 'C\'est la plus grande note. On cherche celle que le plus grand nombre d\'élèves a obtenue.']
    ]; },
    'Lire un histogramme : amplitude des classes': (t) => { const [E, B] = axes(t); return [
      [B[B.length - 1] - B[0], 'C\'est l\'écart entre les deux bouts de l\'axe. L\'amplitude se calcule sur une seule classe.'],
      [[...E, E.length], 'C\'est la hauteur d\'un rectangle, ou le nombre de rectangles. L\'amplitude est la largeur d\'une classe : elle se lit sur l\'axe horizontal.']
    ]; },
    'Lire un histogramme : effectif d\'une classe': (t) => { const [E, B] = axes(t), [a, b] = classe(t); return [
      [E.filter((e) => e !== E[B.indexOf(a)]), 'C\'est la hauteur d\'un autre rectangle. Cherche celui qui est posé entre les deux bornes de la classe demandée.'],
      [[a, b, b - a], 'Ce nombre vient de l\'axe horizontal, où on lit les bornes des classes. L\'effectif est la hauteur du rectangle.']
    ]; },
    'Histogramme : regrouper des classes': (t) => parCote(t, borne(t), /supérieur/.test(t)), 'Lire un histogramme': (t) => parCote(t, 40, false),
    'Histogramme : pourcentage sur plusieurs classes': (t) => { const N = total(t), [E, B] = axes(t), b = borne(t); return [...parFrequence(somme(E.slice(B.indexOf(b))), N).slice(0, 2), ...parCote(t, b, true, (x) => 100 * x / N)]; },
    'Histogramme : retrouver un rectangle effacé': (t) => { const [E] = axes(t); return [
      [somme(E), 'C\'est l\'effectif des classes visibles. Que faut-il leur ajouter pour retrouver l\'effectif total ?'],
      [total(t), 'C\'est l\'effectif de toutes les classes réunies. Combien en vois-tu sur les autres rectangles ?'],
      [E, 'C\'est la hauteur d\'un rectangle visible. L\'effectif de la classe effacée se calcule avec l\'effectif total.']
    ]; },
    'Construire un histogramme : compter dans une classe': (t) => parBornes(t),
    'Préparer un histogramme : compter par classe': (t) => [
      [8, 'C\'est l\'effectif de la classe. Il reste à calculer la hauteur : chaque pomme compte pour $0{,}5$ cm.'],
      [16, 'Tu as divisé par $0{,}5$. Chaque pomme ajoute $0{,}5$ cm à la hauteur : il faut multiplier.'], ...parBornes(t, (x) => x / 2)
    ],
    'Construire un histogramme : hauteur d\'un rectangle': (t) => { const [noms, e] = cases(t), E = e.map(Number), x = E[noms.indexOf(`[${classe(t).join(' ; ')}[`)], k = Number(t.match(/on représente (\d+)/)[1]); return [
      [x, 'C\'est l\'effectif de la classe. Un centimètre représente plusieurs individus : combien de centimètres faut-il ?'],
      [x * k, `Tu as multiplié par $${k}$. Un centimètre suffit déjà pour $${k}$ individus : la hauteur est plus petite que l'effectif.`],
      [E.filter((v) => v !== x).map((v) => v / k), 'C\'est la hauteur d\'un autre rectangle. Relis la classe demandée.']
    ]; },
    'Construire un histogramme : respecter la proportionnalité': (t) => { const [, a, h] = t.match(/classe de (\d+) .*? hauteur de ([\d,]+) cm/), c = Number(t.match(/classe de (\d+) \S+ \?/)[1]); return [
      [nombre(h) + c - a, `Tu as ${c > a ? 'ajouté' : 'retiré'} le même nombre à l'effectif et à la hauteur. Les hauteurs sont **proportionnelles** aux effectifs : cherche la hauteur pour un effectif de $1$.`],
      [rond(a * nombre(h) / c), 'As-tu échangé les deux effectifs ? Un effectif plus grand donne une hauteur plus grande.']
    ]; },
    'Interpréter une série : comparaison à la moyenne': (t) => { const l = lue(t), m = moyenne(l), n = l.filter((v) => v > m).length; return [
      [n, 'C\'est un nombre de jours. La question demande un pourcentage.'],
      [100 - 10 * n, 'C\'est la part des jours où la température est restée sous la moyenne. Relis la question.'],
      [rep(m), 'C\'est la moyenne. Il reste à compter les jours où la température la dépasse.'],
      [50, 'La moyenne ne coupe pas toujours une série en deux moitiés. Calcule-la, puis compte les jours où la température la dépasse.']
    ]; },
    'Moyenne : retrouver une note manquante': (t) => { const [n, m, p] = t.match(/Après (\d+) contrôles.*?\$(\d+)\$[^$]*\$(\d+)\$/).slice(1).map(Number); return [
      [p, 'C\'est la nouvelle moyenne, et non la dernière note. Compare les totaux de points avant et après ce contrôle.'],
      [2 * p - m, `Tu as fait comme s'il n'y avait eu qu'un contrôle avant. La première moyenne compte pour $${n}$ notes.`],
      [[(n + 1) * p, n * m], 'C\'est un total de points. Compare le total avant et le total après le dernier contrôle.'],
      [Math.abs(p - m), 'C\'est l\'écart entre les deux moyennes. Une note de plus change le total des points, puis la moyenne.']
    ]; },
    'Défi : effectif manquant': (t, q) => { const [v, e] = cases(t), V = v.map(Number), j = e.indexOf('x'), E = e.map((s) => (s === 'x' ? 0 : Number(s))), m = nombre(t.match(/par logement est \$([^$]+)\$/)[1]), N = somme(E); return [
      [rond((m * N - somme(V.map((s, i) => s * E[i]))) / V[j]), 'Tu as oublié que les $x$ logements changent aussi l\'effectif total : il faut compter $x$ en haut et en bas du quotient.'],
      [N, 'C\'est l\'effectif total sans les $x$ logements. Écris la moyenne avec $x$, au numérateur et au dénominateur.'],
      [N + Number(q.answer), 'C\'est l\'effectif total. On demande seulement l\'effectif caché par $x$.'],
      [V[j], 'C\'est le nombre de pièces de cette colonne. Ici, $x$ est un nombre de logements.']
    ]; },
    'Défi : moyenne de deux groupes réunis': (t) => [[rond(moyenne([...t.matchAll(/moyenne de \$([^$]+)\$/g)].map((m) => nombre(m[1])))), 'C\'est la moyenne des deux moyennes. Les classes n\'ont pas le même effectif : reviens au total des points de chacune.']],
    'Défi : vrai ou faux en statistiques': (t, q) => ESSAIS.filter(([re]) => re.test(t)).map(([, m]) => [q.answer === 'vrai' ? ['faux', 'fausse'] : ['vrai', 'vraie'], m]),
    'Défi Seconde : Rétro-calcul statistique (Équation de moyenne cible)': (t) => { const P = [...t.matchAll(/\$(\d+)\/20\$ \(coeff \$(\d+)\$\)/g)].map((m) => [Number(m[1]), Number(m[2])]), c = Number(t.match(/final de coefficient \$(\d+)\$/)[1]), m = nombre(t.match(/exactement \$([^/$]+)\//)[1]); return [
      [rond(m), 'C\'est la moyenne visée. L\'examen doit compenser les notes déjà obtenues : écris une équation.'],
      [rond(m * (somme(P.map((x) => x[1])) + c) - somme(P.map((x) => x[0] * x[1]))), `C'est le nombre de points à gagner. L'examen compte coefficient $${c}$ : quelle note donne ce nombre de points ?`],
      [rond(4 * m - somme(P.map((x) => x[0]))), 'Tu as compté une seule fois chaque note. Multiplie d\'abord chaque note par son coefficient.']
    ]; },
    'Défi : Retrouver une valeur, puis la médiane': () => [
      [7, 'C\'est la valeur de $x$. Range maintenant les six valeurs, puis cherche la médiane.'],
      [9, 'C\'est la médiane des cinq valeurs connues. Avec $x$, il y a six valeurs, donc **deux** valeurs au milieu.'],
      [10, 'C\'est la moyenne, donnée dans l\'énoncé. On demande la médiane.'],
      [11, 'C\'est le milieu de la liste telle qu\'elle est écrite. Range d\'abord les six valeurs dans l\'ordre croissant.'],
      [60, 'C\'est la somme des six valeurs. Elle sert à trouver $x$.']
    ]
  };

  Object.assign(G, {
    fautes_Org2(q) {
      // deux erreurs qui donnent le même nombre : le premier message seulement ; tous décrivent ce nombre, ils restent donc vrais
      const f = ERREURS[q.title], ecrit = (x) => String(x).replace('.', ','), vus = new Set([ecrit(q.answer)]);
      return (f ? f(q.statement, q) : []).map(([a, m]) => ({ a: [].concat(a).map(ecrit).filter((x) => !vus.has(x) && vus.add(x)), m })).filter((e) => e.a.length);
    },
    familles_Org2() { return { 1: [indicateur, etendue, quelCalcul], 2: [medianeBarres, affichage, controler], 3: [comparer, journal, formules], 4: [trompeur, changement, limite] }; }
  });
})();
