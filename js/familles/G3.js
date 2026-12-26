/**
 * G3 (3e, Homothéties et effets d'échelle) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Sur les figures, comme dans le cours : en bleu la figure de départ, en rouge son image.
 * Recalcul indépendant : scripts/tests/familles/G3.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, cherche, prenom, nb, txt, pl, exo, qcm, programme, tableau } = G.atelier;
  const { C, fig, polygone, rect, cercle, L, T, point, fleche } = G.atelierFigures;

  // ------------------------------------------------------------------ messages
  /** Une valeur fausse, comme l'élève peut l'écrire : décimale, ou fraction et arrondis */
  const ecrits = (v) => {
    const f = (x, n) => String(+x.toFixed(n)).replace('.', ','), exact = [5, 8].find((n) => Math.abs(v * 10 ** n - Math.round(v * 10 ** n)) < 1e-6);
    if (exact) return [f(v, exact)];
    let d = 2;
    while (d < 200 && Math.abs(v * d - Math.round(v * d)) > 1e-7) d++;
    return [...(d < 200 ? [`${Math.round(v * d)}/${d}`] : []), ...[3, 2, 1].map((n) => f(v, n)).filter((x) => x !== '0')];
  };
  /** Erreurs prévues : [valeur, message] ; la bonne réponse et les valeurs déjà prévues sont retirées */
  const prevues = (juste, l) => {
    const vues = [juste];
    return l.flatMap(([v, m]) => (Number.isFinite(v) && !vues.some((x) => Math.abs(x - v) < 1e-9) ? (vues.push(v), [{ a: ecrits(v), m }]) : []));
  };
  /** Même chose avec des coordonnées ; rien si une des deux est juste (la règle commune le dit déjà) */
  const couples = (juste, l) => {
    const vus = [];
    return l.flatMap(([P, m]) => { const a = `(${P.map((v) => ecrits(v)[0]).join(';')})`; return P.some((v, i) => !Number.isFinite(v) || Math.abs(v - juste[i]) < 1e-9) || vus.includes(a) ? [] : (vus.push(a), [{ a, m }]); });
  };
  const CARRE = '$k^2$ veut dire $k \\times k$, et non $2 \\times k$. Reprends le calcul du carré.', CUBE = '$k^3$ veut dire $k \\times k \\times k$, et non $3 \\times k$. Reprends le calcul du cube.';
  const aire = (k, A) => prevues(k * k * A, [
    [A, 'C\'est l\'aire de départ. La figure change de taille, donc son aire change aussi : par quel nombre est-elle multipliée ?'],
    [Math.abs(k) * A, 'C\'est la règle des longueurs. Une aire se compte en carreaux, et chaque carreau est agrandi ou réduit dans ses **deux** dimensions.'],
    [2 * Math.abs(k) * A, CARRE],
    [-k * k * A, 'Une aire n\'est jamais négative, et le carré d\'un nombre négatif est positif.'],
    [-Math.abs(k) * A, 'Une aire n\'est jamais négative. De plus, elle n\'est pas multipliée par $k$ : quelle puissance de $k$ faut-il ?'],
    [Math.abs(k) ** 3 * A, 'C\'est la règle des volumes. Une aire n\'a que deux dimensions : quelle puissance de $k$ faut-il ?'],
    [k * k, 'C\'est le nombre par lequel l\'aire est multipliée. Il reste à l\'appliquer à l\'aire de départ.'],
    [A / k / k, 'Tu as divisé l\'aire de départ. Pour passer de la figure à son image, on multiplie.']
  ]);
  const volume = (k, V) => prevues(Math.abs(k) ** 3 * V, [
    [Math.abs(k) * V, 'C\'est la règle des longueurs. Un solide est agrandi ou réduit dans ses **trois** dimensions.'],
    [k * k * V, 'C\'est la règle des aires. Un volume a trois dimensions : quelle puissance de $k$ faut-il ?'],
    [3 * Math.abs(k) * V, CUBE],
    [-(Math.abs(k) ** 3) * V, 'Un volume n\'est jamais négatif. On calcule avec $|k|$, le rapport sans son signe.'],
    [V / Math.abs(k) ** 3, 'Tu as divisé le volume de départ. Pour passer du solide à son image, on multiplie.']
  ]);
  const ENVERS = 'Le quotient est à l\'envers : on divise la longueur de l\'**image** par celle de départ.', ECART = 'Tu as calculé un écart entre deux longueurs. Un rapport s\'obtient par une division.';
  /** Rapport d'après OA = d et OA' = i ; s : son signe */
  const rapport = (d, i, s) => prevues(s * i / d, [
    [-s * i / d, s > 0 ? 'Le nombre est bon, pas le signe : $A$ et $A\'$ sont du même côté de $O$.' : 'Le nombre est bon, pas le signe : $O$ est entre $A$ et $A\'$.'],
    [s * d / i, ENVERS], [-s * d / i, `${ENVERS} Pense aussi au signe : de quel côté de $O$ est l'image ?`], [i - d, ECART], [d - i, ECART]
  ]);

  // ------------------------------------------------------------------ figures sur quadrillage (comme dans le cours)
  const DEPART = { fond: C.bleu, c: C.bleu, w: 2.2 }, IMAGE = { fond: C.rouge, c: C.rouge, w: 2.2 }, AIDE = { c: C.gris, w: 1.4, d: '4 4' }, FIN = { c: C.gris, w: 0.5 }, GRAS = { g: 700, h: 1 };
  const trait = (P, Q, o) => L(P[0], P[1], Q[0], Q[1], o);
  const suite = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  /** Quadrillage de u pixels par carreau, et la fonction qui y place un point (ordonnées vers le haut) */
  const quadrillage = (x0, x1, y0, y1, u) => [
    suite(x1 - x0 + 1, (i) => L(i * u, 0, i * u, (y1 - y0) * u, FIN)) + suite(y1 - y0 + 1, (i) => L(0, i * u, (x1 - x0) * u, i * u, FIN)),
    ([x, y]) => [(x - x0) * u, (y1 - y) * u]
  ];
  /** Image d'une liste de points par l'homothétie de centre I et de rapport k */
  const fois = (S, k, I = [0, 0]) => S.map(([x, y]) => [I[0] + k * (x - I[0]), I[1] + k * (y - I[1])]);
  const moyenne = (S) => [0, 1].map((i) => S.reduce((s, P) => s + P[i], 0) / S.length);
  const sommets = (S) => S.map(([x, y]) => `(${txt(x)} ; ${txt(y)})`).join(', ');
  /** Déplacement en carreaux : « 2 carreaux vers la droite et 1 vers le haut » */
  const trajet = ([x, y]) => [x && `$${nb(Math.abs(x))}$ ${pl(Math.abs(x), 'carreau', 'carreaux')} vers la ${x > 0 ? 'droite' : 'gauche'}`, y && `$${nb(Math.abs(y))}$ ${x ? '' : `${pl(Math.abs(y), 'carreau', 'carreaux')} `}vers le ${y > 0 ? 'haut' : 'bas'}`].filter(Boolean).join(' et ');

  /** Petites figures du palier 1 : ni elles ni leurs images de rapport 2, -1 et -2 ne se touchent */
  const FORMES = [[[2, 1], [4, 1], [3, 2], [2, 2]], [[2, 1], [4, 1], [2, 2]], [[1, 1], [3, 1], [1, 2]], [[2, 1], [4, 1], [3, 2]], [[3, 1], [4, 1], [3, 2], [2, 2]]];
  const TRANSFOS = ['Une homothétie de rapport positif', 'Une homothétie de rapport négatif', 'Une translation', 'Une symétrie axiale'];
  const bornes = (F, i) => [Math.min(...F.map((P) => P[i])), Math.max(...F.map((P) => P[i]))];
  const distance = (P, A, B) => { const [u, v] = [B[0] - A[0], B[1] - A[1]], t = Math.max(0, Math.min(1, ((P[0] - A[0]) * u + (P[1] - A[1]) * v) / (u * u + v * v || 1))); return Math.hypot(P[0] - A[0] - t * u, P[1] - A[1] - t * v); };
  const cotes = (F) => F.map((P, i) => [P, F[(i + 1) % F.length]]);
  /** Noms des points, chacun là où il touche le moins de traits. l : [[point, nom, couleur], …] ; traits : [[A, B], …], en pixels */
  const etiquettes = (l, traits) => {
    const pris = l.map(([X]) => X);
    return l.map(([X, s, c]) => {
      const note = (Q) => Math.min(14, ...traits.map(([A, B]) => distance(Q, A, B)), ...pris.map((R) => (R === X ? 14 : Math.hypot(Q[0] - R[0], Q[1] - R[1]) - 5))), [Q] = Array.from({ length: 48 }, (_, i) => [14 + 5 * (i > 23), i * Math.PI / 12]).map(([d, t]) => [[X[0] + d * Math.cos(t), X[1] + d * Math.sin(t)], d]).map(([P, d]) => [P, note(P) - d / 3]).sort((A, B) => B[1] - A[1])[0];
      pris.push(Q);
      return T(Q[0], Q[1] + 5, s, { c, g: 700, h: 1 });
    }).join('');
  };
  /** Un triangle, son image et ce qui les relie : centre, vecteur ou axe. type : rang dans TRANSFOS ; k : rapport */
  const transforme = (type, k) => cherche(() => {
    const [s, t, e, m] = [pick([1, -1]), pick([1, -1]), pick([0, 1]), pick([0, 1])], p = pick([[[0, 0], [3, 0], [0, 2]], [[0, 0], [3, 0], [1, 2]], [[0, 0], [2, 0], [3, 2]]]).map(([x, y]) => (e ? [s * y, t * x] : [s * x, t * y])), [x0, x1] = bornes(p, 0), w = x1 - x0;
    const pose = (x, y) => p.map((P) => [P[0] - x0 + x, P[1] + y]);
    if (type < 2) { // le petit triangle est à d carreaux du centre c, le grand deux fois plus loin
      const d = type ? (w > 2 ? 1 : rnd(1, 2)) : w + rnd(1, 2), c = [type ? rnd(2 * d + 2 * w, 14 - d - w) : rnd(0, 3), rnd(0, 8)], F = pose(c[0] + d, c[1] + rnd(-3, 3)), tout = [F, fois(F, type ? -2 : 2, c), [c]].map((X) => X.map(([x, y]) => [m ? 14 - x : x, y]));
      return Math.abs(k) > 1 ? tout : [tout[1], tout[0], tout[2]];
    }
    const F = pose(rnd(0, 14 - w), rnd(0, 8)), z = m ? 4 : rnd(4, 10), v = [rnd(-10, 10), rnd(-4, 4)];
    return type === 2 ? [F, F.map(([x, y]) => [x + v[0], y + v[1]]), v] : [F, F.map((P) => P.map((q, i) => (i === m ? 2 * z - q : q))), [m, z]];
  }, ([F, H]) => [...F, ...H].every(([x, y]) => x >= 0 && x <= 14 && y >= 0 && y <= 8) && [0, 1].some((i) => Math.max(bornes(F, i)[0] - bornes(H, i)[1], bornes(H, i)[0] - bornes(F, i)[1]) >= 1));
  /** Triangle MNP (bleu) et son image M'N'P' (rouge) sur un quadrillage de 14 carreaux sur 8 */
  const triangles = (S, I, u, dit, plus = () => '', traits = []) => {
    const [fond, P] = quadrillage(0, 14, 0, 8, u), [a, b] = [S.map(P), I.map(P)];
    return fig(dit, fond + polygone(a, DEPART) + polygone(b, IMAGE) + plus(P) + etiquettes([...a.map((X, i) => [X, 'MNP'[i], C.bleu]), ...b.map((X, i) => [X, 'MNP'[i] + '\'', C.rouge])], [...cotes(a), ...cotes(b), ...traits.map((t) => t.map(P))]));
  };

  Object.assign(G, {
    fautes_G3(q, o) {
      const [a, b, c, d, e] = o.nombres(String(q.statement).replace(/<svg[\s\S]*?<\/svg>|<[^>]*>|\\text\{[^}]*\}(\^\d)?/g, ' '));
      switch (q.title) {
        case 'Agrandissement, réduction ou symétrie ?': {
          const t = Math.abs(a), par = `les longueurs sont multipliées par $${nb(t)}$${a < 0 ? ', le rapport sans son signe' : ''}`, meme = 'Avec ce rapport, chaque distance au centre est multipliée par $1$ : la figure garde sa taille.';
          return [
            { a: 'Un agrandissement', m: t === 1 ? meme : `Ici, ${par}. Deviennent-elles plus grandes ?` },
            { a: 'Une réduction', m: t === 1 ? meme : `${a < 0 ? 'Un rapport négatif ne réduit pas forcément la figure. ' : ''}Ici, ${par}. Deviennent-elles plus petites ?` },
            { a: 'Une symétrie centrale de centre $O$', m: `Une symétrie centrale garde la taille de la figure. Ici, ${par}.` },
            { a: 'Une figure identique (superposée à la figure de départ)', m: `La figure ne reste en place que si le rapport vaut $1$. ${t === 1 ? 'Ici, chaque point passe de l\'autre côté de $O$.' : `Ici, ${par}.`}` }
          ].filter((x) => x.a !== q.options[q.correctIndex]);
        }
        case 'Longueur de l\'image d\'un segment': case 'Effet de l\'homothétie sur les longueurs':
          return prevues(Math.abs(a) * b, [
            [-Math.abs(a) * b, 'Une longueur n\'est jamais négative. Le signe du rapport dit seulement de quel côté du centre se trouve l\'image.'],
            [b / Math.abs(a), 'Tu as divisé par le rapport. Pour passer du segment de départ à son image, on multiplie.'],
            [a + b, 'Tu as ajouté le rapport. Une homothétie **multiplie** toutes les longueurs par un même nombre.'],
            [Math.abs(a) + b, 'Tu as ajouté le rapport. Une homothétie **multiplie** toutes les longueurs par un même nombre.'],
            [a * a * b, 'C\'est la règle des aires. Une longueur n\'est multipliée qu\'une seule fois.']
          ]);
        case 'Effet d\'une homothétie sur une aire': case 'Effet de l\'homothétie sur les aires': return aire(b, a);
        case 'Effet d\'une homothétie sur un volume': return volume(b, a);
        case 'Effet sur les volumes (Brevet)': return [...volume(2, 15), { a: ecrits(15 / 8), m: 'C\'est la bouteille réelle qu\'on cherche : elle est plus grande que la miniature. On multiplie donc.' }, { a: ecrits(7.5), m: 'La bouteille réelle est plus grande que la miniature. De plus, une contenance ne suit pas la règle des longueurs.' }].filter((x, i, l) => l.findIndex((y) => y.a[0] === x.a[0]) === i);
        case 'Lire le rapport d\'une homothétie': case 'Rapport d\'une homothétie (signe et valeur)': return rapport(a, b, /de part et d'autre/.test(q.statement) ? -1 : 1);
        case 'Homothétie et Thalès : rapport (signe et valeur)': case 'Homothétie et configuration de Thalès': return rapport(a, b, /\$O\$ appartient aux segments/.test(q.statement) ? -1 : 1);
        case 'Homothétie sur une droite graduée':
          return prevues(a + c * (b - a), [
            [c * b, 'Tu as multiplié l\'abscisse de $A$ par le rapport. Cela ne marche que si le centre est à l\'origine : ici, pars de $O$.'],
            [c * (b - a), 'C\'est le déplacement de $O$ à $A\'$. Pour trouver l\'abscisse de $A\'$, repars de celle de $O$.'],
            [a - c * (b - a), 'La distance au centre est bonne, mais pas le côté. Regarde le signe du rapport.'],
            [b + c * (b - a), 'Tu es reparti de $A$. Le déplacement se compte à partir du centre $O$.'],
            [a + c * b, 'On ne multiplie pas l\'abscisse de $A$, mais le déplacement de $O$ à $A$.']
          ]);
        case 'Rapport négatif : distance au centre':
          return prevues(-a * b, [
            [a * b, 'Une distance n\'est jamais négative. Le signe du rapport dit seulement que $M\'$ est de l\'autre côté de $O$.'],
            [b - a * b, 'C\'est la distance $MM\'$. On demande la distance de $O$ à $M\'$.'],
            [-b / a, 'Tu as divisé par le rapport. Pour passer de $OM$ à $OM\'$, on multiplie.'],
            [a * a * b, 'C\'est la règle des aires. Une distance n\'est multipliée qu\'une seule fois.'],
            [b - a, 'Tu as ajouté le rapport sans son signe. Une homothétie **multiplie** les distances au centre.'], [b + a, 'Tu as ajouté le rapport. Une homothétie **multiplie** les distances au centre.']
          ]);
        case 'Coordonnées de l\'image par une homothétie de centre O':
          return couples([a * c, b * c], [
            [[-a * c, -b * c], 'Sans leur signe, les deux nombres sont bons. Reprends la règle des signes dans les deux produits.'],
            [[a + c, b + c], 'Tu as ajouté le rapport. Quand le centre est l\'origine, on **multiplie** chaque coordonnée par le rapport.'],
            [[a / c, b / c], 'Tu as divisé les coordonnées. Pour passer du point à son image, on multiplie par le rapport.'],
            [[a, b], 'Ce sont les coordonnées de $A$. Seul le centre ne bouge pas.']
          ]);
        case 'Problème type brevet : image par une homothétie (repère)':
          return couples([c + e * (a - c), d + e * (b - d)], [
            [[a * e, b * e], 'Tu as multiplié les coordonnées de $A$. Cela ne marche que si le centre est l\'origine : ici, pars de $\\Omega$.'],
            [[e * (a - c), e * (b - d)], 'C\'est le déplacement de $\\Omega$ à $A\'$. Il reste à l\'ajouter aux coordonnées de $\\Omega$.'],
            [[a + e * (a - c), b + e * (b - d)], 'Tu es reparti de $A$. Le déplacement se compte à partir du centre $\\Omega$.'],
            [[c - e * (a - c), d - e * (b - d)], 'La distance au centre est bonne, mais pas le côté. Regarde le signe du rapport.']
          ]);
        case 'Retrouver le rapport d\'une homothétie': {
          const s = /de l'autre côté/.test(q.statement) ? -1 : 1, r = b / a, k = s * Math.sqrt(r), carre = 'C\'est le quotient des deux aires, donc $k^2$. Cherche le nombre qui a ce carré.';
          return prevues(Math.round(k * 1e6) / 1e6, [
            [r, carre], [-r, carre],
            [Math.round(-k * 1e6) / 1e6, s > 0 ? 'Le nombre est bon, pas le signe : l\'image est du même côté de $O$ que la figure.' : 'Le nombre est bon, pas le signe : l\'image est de l\'autre côté de $O$.'],
            [r / 2, 'Tu as divisé par $2$. Il faut trouver le nombre dont le **carré** est égal au quotient des aires.'], [-r / 2, 'Tu as divisé par $2$. Il faut trouver le nombre dont le **carré** est égal au quotient des aires.'],
            [Math.round(1e6 / k) / 1e6, 'Le quotient est à l\'envers : on divise l\'aire de l\'**image** par l\'aire de départ.'],
            [b - a, 'Tu as calculé l\'écart entre les deux aires. Un rapport s\'obtient par une division.']
          ]);
        }
        case 'Retrouver le rapport à partir d\'une figure': {
          const s = /\$O\$ étant situé entre/.test(q.statement) ? -1 : 1, i = s > 0 ? a + b : b - a, m = '$AA\'$ n\'est pas une distance au centre. Repère $OA\'$ sur la figure et calcule d\'abord cette longueur.', ordre = 'Regarde l\'ordre des trois points sur la figure : $OA\'$ est-elle la somme ou la différence de $OA$ et de $AA\'$ ?';
          return prevues(s * i / a, [
            [b / a, m], [-b / a, m], [-s * i / a, s > 0 ? 'Le nombre est bon, pas le signe : $A$ et $A\'$ sont du même côté de $O$.' : 'Le nombre est bon, pas le signe : $O$ est entre $A$ et $A\'$.'],
            [s * a / i, ENVERS], [-s * a / i, ENVERS],
            [(s > 0 ? b - a : a + b) / a, ordre], [-(s > 0 ? b - a : a + b) / a, ordre]
          ]);
        }
        case 'Retrouver l\'aire de départ':
          return prevues(b / a / a, [
            [b * a * a, 'Tu as appliqué l\'homothétie une fois de plus. L\'aire donnée est déjà celle de l\'image : on revient en arrière.'],
            [b / Math.abs(a), 'Tu as divisé par $|k|$, comme pour une longueur. L\'aire a été multipliée par $k^2$.'],
            [b * Math.abs(a), 'L\'aire donnée est celle de l\'image, et l\'aire de départ a été multipliée par $k^2$. Comment revenir en arrière ?'],
            [b / 2 / Math.abs(a), CARRE], [-b / a / a, 'Une aire n\'est jamais négative, et le carré d\'un nombre négatif est positif.']
          ]);
        case 'Homothétie et Thalès : longueur de l\'image':
          return prevues(c * b / a, [
            [c * a / b, 'Le quotient est à l\'envers : on multiplie $AB$ par $\\dfrac{OA\'}{OA}$, l\'image sur le départ.'],
            [c + b - a, 'Tu as ajouté le même écart. Dans une homothétie, toutes les longueurs sont **multipliées** par un même nombre.'],
            [-c * b / a, 'Une longueur n\'est jamais négative. Le signe du rapport dit seulement de quel côté est l\'image.'],
            [b / a, 'C\'est le nombre par lequel les longueurs sont multipliées. Il reste à l\'appliquer à $AB$.'],
            [c * b, 'Tu as multiplié $AB$ par $OA\'$. Il faut multiplier par le rapport, qui compare $OA\'$ à $OA$.']
          ]);
        case 'Défi : deux homothéties successives': {
          const p = Math.abs(b * c);
          return prevues(a * p * p, [
            [a * p, 'Tu as multiplié l\'aire par les rapports. Une aire est multipliée par le **carré** de chaque rapport.'],
            [a * b * b, 'C\'est l\'aire après la première homothétie. Il reste à appliquer la seconde.'],
            [a * (b + c) ** 2, 'Tu as additionné les rapports. Deux homothéties à la suite, cela fait deux **multiplications**.'],
            [a * c * c, 'Tu as oublié la première homothétie : on l\'applique d\'abord, puis la seconde à la figure obtenue.'],
            [-a * p, 'Une aire n\'est jamais négative. De plus, elle est multipliée par le carré de chaque rapport.'],
            [-a * p * p, 'Une aire n\'est jamais négative, et le carré d\'un nombre négatif est positif.'], [2 * a * p, CARRE]
          ]);
        }
        case 'Problème type brevet : plan à l\'échelle et aire': {
          const cm = 'Cette conversion marche pour une longueur, pas pour une aire. Dans un carré de $1$ m de côté, combien de carrés de $1$ cm de côté peut-on ranger ?';
          return prevues(a * 1e4 / c / c, [
            [a * 1e4 / c, 'Tu as divisé l\'aire une seule fois par le dénominateur de l\'échelle. Or les **deux** dimensions sont réduites.'],
            [a / c / c, 'C\'est l\'aire du plan en m². Il reste à la convertir en cm².'], [a * 100 / c / c, cm], [a * 100 / c, cm],
            [a * 1e4 * c * c, 'Le plan est plus petit que l\'appartement : on divise, on ne multiplie pas.'], [a / c, 'Les deux dimensions sont réduites, et la réponse est attendue en cm² : deux choses à reprendre.']
          ]);
        }
        case 'Problème type brevet : volume d\'un tronc de pyramide': case 'Problème type brevet : volume d\'un tronc de cône':
          return prevues(a * (1 - b ** 3), [
            [a * b ** 3, 'C\'est le volume de la petite partie, en haut. On demande ce qui reste quand on l\'enlève.'],
            [a * (1 - b), 'Tu as réduit le volume comme une longueur. Les trois dimensions sont réduites : il faut utiliser $k^3$.'],
            [a * (1 - b * b), 'Tu as utilisé $k^2$ : c\'est la règle des aires. Un volume suit une autre règle.'],
            [a * b, 'Tu as réduit le volume comme une longueur. De plus, on demande la partie qui reste en bas.'], [a * b * b, 'Tu as utilisé $k^2$, la règle des aires. De plus, on demande la partie qui reste en bas.']
          ]);
        case 'Problème type brevet : maquette et volume réel': {
          const V = c * b ** 3, conv = 'Le volume réel en cm³ est bon, pas la conversion : $1$ m³ $= 100 \\times 100 \\times 100$ cm³.', dim = 'La réalité agrandit les **trois** dimensions de la maquette. Combien de fois faut-il multiplier par le dénominateur de l\'échelle ?';
          return prevues(V / 1e6, [[V, 'C\'est le volume réel en cm³. Il reste à le convertir en m³.'], [c * b / 1e6, dim], [c * b * b / 1e6, dim], [c * b, dim], [c * b * b, dim], [V / 1e4, conv], [V / 1e3, conv], [V / 100, conv]]);
        }
        case 'Défi : Retrouver un rapport négatif':
          return prevues(-2.5, [
            [2.5, 'Le nombre est bon, mais l\'énoncé précise que le rapport est négatif.'],
            [6.25, 'C\'est le quotient des deux aires, donc $k^2$. Cherche le nombre négatif qui a ce carré.'], [-6.25, 'C\'est le quotient des deux aires, donc $k^2$, avec un signe en trop. Cherche le nombre négatif qui a ce carré.'],
            [-25, 'Tu as comparé une aire et un rayon. Trouve d\'abord le rayon de l\'image, ou l\'aire du disque de départ.'], [25, 'Tu as comparé une aire et un rayon. Trouve d\'abord le rayon de l\'image, ou l\'aire du disque de départ.'],
            [-0.4, ENVERS], [10, 'C\'est le rayon du disque image. Il reste à le comparer au rayon de départ.'], [-10, 'Tu as trouvé le rayon du disque image. Il reste à le comparer au rayon de départ.']
          ]);
        case 'Corriger l\'erreur : homothétie et aire': {
          const k = +String(q.statement).match(/rapport \$(\d+)\$/)[1], J = Number(String(q.answer).replace(',', '.')), S = J / k / k;
          return prevues(J, [
            [o.nombres(String(q.statement).split('Ce travail')[0]).pop(), 'C\'est le résultat de l\'énoncé, et il est faux. Cherche d\'abord quelle ligne contient l\'erreur, puis refais les calculs.'],
            [k * S, 'C\'est la règle des longueurs. Une aire est agrandie dans ses deux dimensions.'], [2 * k * S, CARRE], [k ** 3 * S, 'C\'est la règle des volumes. Une aire n\'a que deux dimensions.'], [S, 'C\'est l\'aire de départ. On demande celle de l\'image.']
          ]);
        }
        case 'Trouver l\'erreur : homothétie et aire':
          return [{ a: /\d/, m: 'Vérifie cette ligne à part : son calcul est-il faux, ou reprend-elle seulement un résultat faux trouvé plus haut ?' }];
        default: return [];
      }
    },

    familles_G3() {
      return {
        1: [
          () => { // reconnaître l'image parmi quatre figures numérotées
            const [sx, sy, grande] = [pick([1, -1]), pick([1, -1]), pick([0, 0, 1])], S = pick(FORMES).map(([x, y]) => [sx * x, sy * y]), base = grande ? 2 : 1, k = pick(grande ? [0.5, -0.5, -1] : [2, -2, -1]);
            const bleue = fois(S, base), i = pick([0, 1]), v = bleue.map((P) => P[i]), glisse = -Math.min(...v) - Math.max(...v);
            const rouges = melange([...[1, 2, -1, -2].filter((m) => m !== base).map((m) => [m / base, fois(S, m)]), [0, bleue.map(([x, y]) => (i ? [x, y + glisse] : [x + glisse, y]))]]), n = rouges.findIndex(([m]) => m === k) + 1;
            const [fond, P] = quadrillage(-8, 8, -4, 4, 20), O = P([0, 0]), X = bleue[0], Y = [k * X[0], k * X[1]], t = Math.abs(k);
            const large = (X, F) => Math.min(...cotes(F).map(([A, B]) => distance(X, A, B))), numero = (F, s) => { const c = P(F.flatMap((A) => F.map((B) => moyenne([...F, A, B]))).sort((X, Z) => large(Z, F) - large(X, F))[0]); return T(c[0], c[1] + 4.3, s, { c: C.rouge, g: 700, t: 12 }); };
            const figure = fig(`Quadrillage, avec le point O au centre. Les positions sont comptées en carreaux à partir de O. Figure bleue, sommets : ${sommets(bleue)}. ${rouges.map(([, F], j) => `Figure rouge ${j + 1}, sommets : ${sommets(F)}`).join('. ')}.`,
              fond + polygone(bleue.map(P), DEPART) + rouges.map(([, F]) => polygone(F.map(P), IMAGE)).join('') + rouges.map(([, F], j) => numero(F, j + 1)).join('') + point(O) + T(O[0] - 10, O[1] - 6, 'O', GRAS));
            const cote = (m) => Math.sign(m) === Math.sign(k), taille = (m) => Math.abs(m) === t;
            return exo({
              title: 'Quelle figure est l\'image ?', skill: 'Reconnaître l\'image d\'une figure par une homothétie',
              statement: `On applique à la figure bleue l'homothétie de centre $O$ et de rapport $${nb(k)}$. Quelle figure rouge est son image ?${figure}*Écrire seulement son numéro.*`, answer: String(n),
              hint1: 'Regarde d\'abord le signe du rapport : l\'image est-elle du même côté de $O$ que la figure bleue ?',
              hint2: `De $O$ à un sommet de la figure bleue, on compte ${trajet(X)}. Multiplie ce déplacement par $${nb(k)}$.`,
              solution: `De $O$ à un sommet de la figure bleue, on compte ${trajet(X)}.\n\nOn multiplie ce déplacement par $${nb(k)}$ : ${trajet(Y)}. C'est un sommet de la figure $${n}$.\n\nOn vérifie : ${k > 0 ? 'le rapport est positif, l\'image est du même côté de $O$' : 'le rapport est négatif, l\'image est de l\'autre côté de $O$'}, et ses côtés sont ${t === 1 ? 'aussi longs' : t > 1 ? 'deux fois plus longs' : 'deux fois plus courts'}. L'image est la figure **${n}**.`,
              fautes: [...rouges.map(([m], j) => ({ a: String(j + 1), m: !m ? 'On a seulement fait glisser la figure bleue. Trace la droite qui passe par $O$ et par un sommet bleu : l\'image de ce sommet est dessus.'
                : taille(m) ? 'La taille est bonne, mais pas le côté. Que dit le signe du rapport ?' : cote(m) ? 'Cette figure est du bon côté de $O$, mais elle n\'a pas la bonne taille. Compare un côté bleu et le côté rouge correspondant.'
                  : 'Ni le côté ni la taille ne conviennent. Regarde d\'abord le signe du rapport, puis compare $|k|$ à $1$.' })).filter((x) => x.a !== String(n)), { a: /./, m: 'Les figures rouges sont numérotées de $1$ à $4$. Écris seulement l\'un de ces numéros.' }]
            });
          },
          () => { // homothétie, translation ou symétrie axiale, à l'œil
            const j = rnd(0, 3), k = (j === 1 ? -1 : 1) * pick([2, 0.5]), [S, I, Z] = transforme(j, k);
            const dit = `Quadrillage de 14 carreaux sur 8, positions comptées depuis le coin en bas à gauche. Triangle bleu : M${sommets([S[0]])}, N${sommets([S[1]])}, P${sommets([S[2]])}. Triangle rouge : M'${sommets([I[0]])}, N'${sommets([I[1]])}, P'${sommets([I[2]])}.`;
            const droites = j < 3 ? S.map((X, i) => (j < 2 ? [k > 0 ? Z[0] : X, k === 0.5 ? X : I[i]] : [X, I[i]])) : [], aide = (P) => (j < 2 ? droites.map((d) => trait(...d.map(P), AIDE)).join('') + point(P(Z[0])) : j === 2 ? S.map((X, i) => fleche(P(X), P(I[i]), { c: C.gris, w: 1.6 })).join('')
              : trait(P(Z[0] ? [0, Z[1]] : [Z[1], 0]), P(Z[0] ? [14, Z[1]] : [Z[1], 8]), { c: C.vert, w: 2.4 })), t = Math.abs(k) > 1 ? 'deux fois plus longs' : 'deux fois plus courts';
            const M = [
              [j === 1 ? 'Avec un rapport positif, la figure ne tourne pas. Ici, va-t-on de $M$ à $N$ dans le même sens que de $M\'$ à $N\'$ ?' : j === 2 ? 'Les deux triangles ont la même taille. Quel serait le rapport ? Avec ce rapport positif, la figure resterait à sa place.' : 'Avec un rapport positif, chaque côté garde son sens. Compare de $M$ à $N$ et de $M\'$ à $N\'$, puis de $M$ à $P$ et de $M\'$ à $P\'$.'],
              [j === 0 ? 'Avec un rapport négatif, la figure fait un demi-tour. Ici, va-t-on de $M$ à $N$ dans le même sens que de $M\'$ à $N\'$ ?' : j === 2 ? 'Avec un rapport négatif, la figure fait un demi-tour. Ici, chaque côté a gardé son sens.' : 'Dans un demi-tour, tous les côtés changent de sens. Compare de $M$ à $N$ et de $M\'$ à $N\'$, puis de $M$ à $P$ et de $M\'$ à $P\'$.'],
              [j < 2 ? 'Une translation garde la taille de la figure. Compte les carreaux : les côtés ont-ils la même longueur ?' : 'Une translation garde le sens de chaque côté. Compare de $M$ à $N$ et de $M\'$ à $N\'$, puis de $M$ à $P$ et de $M\'$ à $P\'$.'],
              [j < 2 ? 'Une symétrie axiale garde la taille de la figure. Compte les carreaux : les côtés ont-ils la même longueur ?' : 'Une symétrie axiale retourne la figure, comme un miroir. Ici, chaque côté a gardé son sens.']
            ];
            return qcm({
              title: 'Homothétie, translation ou symétrie ?', skill: 'Reconnaître une transformation',
              statement: `Le triangle rouge $M'N'P'$ est l'image du triangle bleu $MNP$ par une transformation.${triangles(S, I, 20, dit)}Laquelle ?`,
              bon: TRANSFOS[j], faux: melange([0, 1, 2, 3].filter((i) => i !== j)).map((i) => [TRANSFOS[i], M[i][0]]),
              hint1: 'Compare d\'abord les tailles : les côtés correspondants ont-ils la même longueur ?', hint2: 'Regarde ensuite le sens : la figure a-t-elle gardé son sens, fait un demi-tour, ou été retournée comme dans un miroir ?',
              solution: `${j < 2 ? `Les côtés du triangle rouge sont ${t} : la taille a changé, donc c'est une homothétie.\n\nLes droites $(MM')$, $(NN')$ et $(PP')$ se coupent en un même point, le centre. ${j ? 'Il est entre chaque point et son image, et la figure a fait un demi-tour : le rapport est négatif' : 'Chaque point et son image sont du même côté du centre : le rapport est positif'} (ici, $${nb(k)}$).`
                : j === 2 ? 'Les deux triangles ont la même taille, et chaque côté a gardé son sens.\n\nTous les points font le même trajet : c\'est une translation.' : 'Les deux triangles ont la même taille, mais le triangle rouge est retourné, comme dans un miroir.\n\nC\'est une symétrie axiale. L\'axe est tracé en vert.'}${triangles(S, I, 18, `Même figure, avec ${j < 2 ? 'les droites qui joignent chaque point à son image et leur point commun, le centre' : j === 2 ? 'trois flèches parallèles et de même longueur, de chaque point à son image' : `un axe vert ${Z[0] ? 'horizontal' : 'vertical'}, à égale distance de chaque point et de son image`}.`, aide, droites)}`
            });
          },
          () => { // choisir k, k² ou k³ d'après la grandeur
            const dim = pick([1, 1, 2, 2, 3, 3, 0]), t = pick(dim === 3 ? [2, 3, 5, 10, 0.1] : dim === 2 ? [3, 5, 6, 10, 0.5, 0.1, 1.5] : [2, 3, 4, 5, 10, 1.5, 0.5, 0.2]), k = pick([1, 1, -1]) * t;
            const [objet, de, quoi] = pick([
              [['à un quadrilatère', 'de ce quadrilatère', 'la mesure d\'un **angle**'], ['à un triangle', 'de ce triangle', 'la mesure d\'un **angle**'], ['à un cône', 'de ce cône', 'la mesure de l\'**angle** au sommet']],
              [['à un triangle', 'de ce triangle', 'le **périmètre**'], ['à un disque', 'de ce disque', 'le **rayon**'], ['à un cône', 'de ce cône', 'la **hauteur**'], ['à un rectangle', 'de ce rectangle', 'la longueur d\'une **diagonale**'], ['à un cube', 'de ce cube', 'la longueur d\'une **arête**']],
              [['à un triangle', 'de ce triangle', 'l\'**aire**'], ['à un disque', 'de ce disque', 'l\'**aire**'], ['à un cube', 'de ce cube', 'l\'**aire d\'une face**'], ['à un cylindre', 'de ce cylindre', 'l\'**aire de la base**']],
              [['à une boule', 'de cette boule', 'le **volume**'], ['à une pyramide', 'de cette pyramide', 'le **volume**'], ['à une bouteille', 'de cette bouteille', 'la **contenance**'], ['à un cylindre', 'de ce cylindre', 'le **volume**']]
            ][dim]), f = t ** dim, dec = (x) => +x.toFixed(6), calcul = Array(dim).fill(nb(t)).join(' \\times ');
            const E = [
              [[t, 'Un angle n\'est pas une longueur. Une homothétie ne déforme pas la figure : que deviennent les angles ?'], [-t, 'Un angle n\'est pas une longueur. Une homothétie ne déforme pas la figure : que deviennent les angles ?'], [t * t, 'Une homothétie ne déforme pas la figure : que deviennent les angles ?']],
              [[-t, 'Une longueur n\'est jamais négative : on la multiplie par $|k|$, le rapport sans son signe.'], [t * t, 'Ce nombre convient pour une aire. Ici, la grandeur est une longueur.'], [t ** 3, 'Ce nombre convient pour un volume. Ici, la grandeur est une longueur.']],
              [[t, 'Ce nombre convient pour une longueur. Une aire a deux dimensions, multipliées toutes les deux.'], [2 * t, CARRE], [-t, 'Une aire n\'est jamais négative. De plus, elle ne suit pas la règle des longueurs.'], [-f, 'Le carré d\'un nombre négatif est positif, et une aire aussi.'], [t ** 3, 'Ce nombre convient pour un volume. Une aire n\'a que deux dimensions.']],
              [[t, 'Ce nombre convient pour une longueur. Un volume a trois dimensions, multipliées toutes les trois.'], [t * t, 'Ce nombre convient pour une aire. Un volume a trois dimensions.'], [3 * t, CUBE], [-f, 'Un volume n\'est jamais négatif : on calcule avec $|k|$, le rapport sans son signe.'], [-t, 'Un volume n\'est jamais négatif. De plus, il ne suit pas la règle des longueurs.']]
            ][dim];
            return exo({
              title: 'Par quel nombre multiplier ?', skill: 'Prévoir l\'effet d\'une homothétie sur une grandeur',
              statement: `On applique ${objet} une homothétie de rapport $${nb(k)}$. Par quel nombre ${quoi} ${de} est-${/^la/.test(quoi) || /^l'\*\*aire/.test(quoi) ? 'elle' : 'il'} multipli${/^la/.test(quoi) || /^l'\*\*aire/.test(quoi) ? 'ée' : 'é'} ?\n\n*Écrire $1$ si cette grandeur ne change pas.*`, answer: txt(dec(f)).replace('−', '-'),
              hint1: 'De quelle sorte de grandeur s\'agit-il : une longueur, une aire, un volume ou un angle ?',
              hint2: dim === 0 ? 'Une homothétie garde la forme de la figure : elle n\'ouvre pas et ne ferme pas les angles.' : dim === 1 ? `C'est une longueur : elle est multipliée par $|k|$, le rapport sans son signe. Ici, $k = ${nb(k)}$.` : `C'est ${dim === 2 ? 'une aire : on multiplie par $k^2$' : 'un volume : on multiplie par $|k|^3$'}. Calcule $${calcul}$.`,
              solution: dim === 0 ? 'Une homothétie ne déforme pas les figures : les angles gardent leur mesure.\n\nLa mesure est donc multipliée par $1$ : elle ne change pas.'
                : dim === 1 ? `C'est une longueur. Elle est multipliée par $|k|$, le rapport sans son signe.\n\n${k < 0 ? `Ici, $|${`{${nb(k)}}`}| = ${nb(t)}$ : elle` : 'Elle'} est multipliée par $${nb(t)}$.`
                  : `C'est ${dim === 2 ? 'une aire : elle est multipliée' : 'un volume : il est multiplié'} par $${dim === 2 ? 'k^2' : '|k|^3'}$.\n\n$${calcul} = ${nb(dec(f))}$ : on multiplie par $${nb(dec(f))}$.`,
              fautes: prevues(f, [...(dim ? [[1, 'Écrire $1$, c\'est dire que cette grandeur ne change pas. Or la figure est agrandie ou réduite.']] : []), ...E])
            });
          },
          () => { // proportionnalité des dimensions d'une photo
            const plus = pick([1, 1, 0]), k = pick(plus ? [2, 3, 1.5, 2.5] : [0.5, 0.2]), objet = pick(plus ? ['Une photo', 'Un dessin', 'Un logo', 'Une étiquette'] : ['Une affiche', 'Un tableau', 'Un panneau', 'Une carte murale']), l = plus ? 2 * rnd(2, 6) : 10 * rnd(4, 8), h = l + (plus ? 2 : 10) * rnd(1, 4);
            const u = (x, y) => `$${nb(x)}$ cm sur $${nb(y)}$ cm`, [A, H] = [k * l, k * h], e = A - l, fem = /^Une/.test(objet), signe = e > 0 ? `ajouté $${nb(e)}$ cm à` : `retiré $${nb(-e)}$ cm à`;
            return qcm({
              title: 'Agrandir une photo sans la déformer', skill: 'Reconnaître un agrandissement ou une réduction',
              statement: `${objet} mesure ${u(l, h)}. On veut ${fem ? 'la' : 'le'} **${plus ? 'agrandir' : 'réduire'}** sans ${fem ? 'la' : 'le'} déformer.\n\nQuel format convient ?`.replace('la** agrandir', 'l\'agrandir').replace(/On veut l[ae] \*\*agrandir/, 'On veut l\'**agrandir'),
              bon: u(A, H), faux: melange([[u(A, h + e), `On a ${signe} chaque côté. Divise chaque nouveau côté par l'ancien : trouves-tu deux fois le même nombre ?`],
                [pick([u(A, h), u(l, H)]), `Un seul des deux côtés a changé : tout serait ${plus ? 'étiré' : 'écrasé'} dans un seul sens.`],
                [u(A, plus ? (k + 0.5) * h : k * h / 2), 'Les deux côtés ne sont pas multipliés par le même nombre. Calcule les deux quotients « nouveau ÷ ancien ».']]),
              hint1: 'Agrandir ou réduire, c\'est multiplier toutes les longueurs par le même nombre.', hint2: `Pour chaque format, divise le premier nombre par $${l}$ et le second par $${h}$. Compare les deux quotients.`,
              solution: `On compare les quotients « nouveau côté ÷ ancien côté ».\n\n$${nb(A)} \\div ${l} = ${nb(k)}$ et $${nb(H)} \\div ${h} = ${nb(k)}$ : les deux côtés sont multipliés par le même nombre.\n\nLe format ${u(A, H)} convient. Dans les autres formats, les deux quotients sont différents : l'image serait déformée.`
            });
          },
          () => { // aire d'un agrandissement comptée en carreaux
            const n = rnd(3, 6), k = pick([3, 4, 5].filter((x) => x !== n)), cases = cherche(() => {
              const l = [[0, 0]];
              while (l.length < n) { const [x, y] = pick(l), [i, j] = pick([[1, 0], [-1, 0], [0, 1], [0, -1]]); if (!l.some(([p, q]) => p === x + i && q === y + j)) l.push([x + i, y + j]); }
              const [x0, y0] = [0, 1].map((i) => Math.min(...l.map((P) => P[i]))); return l.map(([x, y]) => [x - x0, y - y0]);
            }, (l) => { const [w, h] = [0, 1].map((i) => Math.max(...l.map((P) => P[i])) + 1); return w <= 4 && h <= 3 && w * h > n; });
            const [w, h] = [0, 1].map((i) => Math.max(...cases.map((P) => P[i])) + 1), u = 24, v = Math.min(12, Math.floor(268 / w / k));
            const depart = suite((w + 2) * (h + 2), (i) => rect((i % (w + 2)) * u, Math.floor(i / (w + 2)) * u, u, u, { c: C.gris, w: 0.6 })) + cases.map(([x, y]) => rect((x + 1) * u, (y + 1) * u, u, u, DEPART)).join('');
            const image = cases.map(([x, y]) => suite(k * k, (i) => rect((x * k + i % k) * v, (y * k + Math.floor(i / k)) * v, v, v, { fond: C.rouge, f: 0.14, c: C.rouge, w: 0.6 })) + rect(x * k * v, y * k * v, k * v, k * v, { c: C.rouge, w: 2.2 })).join('');
            return exo({
              title: 'Des carreaux à compter', skill: 'Relier rapport d\'agrandissement et aire',
              statement: `On agrandit la figure bleue avec un rapport $${k}$.${fig(`Quadrillage. Une figure bleue est formée de ${n} carreaux entiers.`, depart)}Combien de carreaux du quadrillage la figure agrandie recouvre-t-elle ?`, answer: String(n * k * k),
              hint1: 'Imagine d\'abord l\'agrandissement d\'un seul carreau : quelles sont ses nouvelles dimensions ?', hint2: `Un carreau devient un carré de $${k}$ carreaux sur $${k}$. La figure bleue a $${n}$ carreaux.`,
              solution: `La figure bleue a $${n}$ carreaux. Chaque carreau devient un carré de $${k}$ carreaux sur $${k}$, soit $${k * k}$ carreaux.${fig(`La figure agrandie : ${n} grands carrés de ${k} petits carreaux sur ${k}.`, image)}$${n} \\times ${k * k} = ${n * k * k}$ : la figure agrandie recouvre $${n * k * k}$ carreaux.\n\nL'aire est multipliée par $${k}^2 = ${k * k}$, et non par $${k}$.`,
              fautes: prevues(n * k * k, [
                [n * k, `Tu as multiplié par $${k}$, comme pour une longueur. Dessine l'agrandissement d'un seul carreau : combien de carreaux recouvre-t-il ?`],
                [2 * n * k, `Dans un carré de $${k}$ sur $${k}$, on ne compte pas $2 \\times ${k}$ carreaux. Dessine-le.`],
                [k * k, 'C\'est ce que devient un seul carreau. La figure bleue en a plusieurs.'], [n + k * k, 'Chaque carreau de la figure est agrandi. On ne les ajoute pas : combien de grands carrés y a-t-il ?'], [n * k * k + n, 'Tu as compté aussi la figure de départ. On demande seulement la figure agrandie.']
              ])
            });
          }
        ],
        2: [
          () => { // agrandir une figure tracée avec Scratch (les longueurs, pas les angles), ou dire ce que donne une modification
            const [a, b] = pick([[40, 60], [30, 50], [50, 80], [20, 50], [40, 70], [60, 80]]), [t, k] = pick([[60, 2], [60, 3], [50, 2], [50, 3], [70, 3], [40, 2], [90, 2], [90, 4], [120, 2], [110, 3]]), bc = b * Math.cos(t * Math.PI / 180), bs = b * Math.sin(t * Math.PI / 180), w = a + Math.abs(bc);
            const forme = (x, m, o) => polygone([[x, 0], [x + a * m, 0], [x + (a + bc) * m, -bs * m], [x + bc * m, -bs * m]], o);
            const dessin = (h) => { const m = Math.min(250 / ((h + 1) * w + 20), 200 / Math.max(1, h) / bs), g = Math.max(0, -bc) * m; return fig(`Deux figures de même forme : en bleu celle du programme, en rouge son ${h > 1 ? 'agrandissement' : 'image réduite'}, de rapport ${txt(h)}.`, forme(g, m, DEPART) + forme((w + 20) * m + h * g, h * m, IMAGE)); };
            const commun = { title: 'Agrandir un dessin avec Scratch', skill: 'Agrandir une figure tracée par un programme', hint1: 'Dans un agrandissement, qu\'est-ce qui change ? Qu\'est-ce qui reste pareil ?' }, depart = `Ce programme trace ${t === 90 ? 'un rectangle' : 'un parallélogramme'}.${programme(['stylo en position d\'écriture', 'répéter 2 fois', `    avancer de ${a} pas`, `    tourner à gauche de ${t} degrés`, `    avancer de ${b} pas`, `    tourner à gauche de ${180 - t} degrés`], 'scratch')}`;
            if (pick([0, 1])) {
              const i = rnd(0, 3), [A, B] = [[k * a, k * b], [a / 2, b / 2], [a, b], pick([[k * a, b], [a, k * b], [2 * a, a + b]])][i], choix = ['Le même dessin, agrandi', 'Le même dessin, réduit', 'Exactement le même dessin', 'Un dessin déformé'];
              const quotient = (x, y) => { const v = x / y, e = Math.abs(v * 1000 - Math.round(v * 1000)) < 1e-6; return `$${x} \\div ${y} ${e ? '=' : '\\approx'} ${nb(e ? v : Math.round(v * 100) / 100)}$`; };
              const m = ['Compare les pas avant et après : les côtés deviennent-ils plus longs ou plus courts ?', 'Les angles sont les mêmes. Divise chaque nouveau côté par l\'ancien : que remarques-tu ?', 'Les pas et les angles n\'ont pas changé. Suis le lutin : où est-il après deux répétitions, et que trace-t-il ensuite ?', 'Divise chaque nouveau côté par l\'ancien : trouves-tu deux fois le même nombre ?'];
              return qcm({
                ...commun, statement: `${depart}${prenom().nom} remplace ${i === 2 ? `« répéter $2$ fois » par « répéter $${2 * k}$ fois »` : [[a, A], [b, B]].filter(([x, y]) => x !== y).map(([x, y]) => `$${x}$ pas par $${y}$ pas`).join(' et ')}, sans rien changer d'autre. Qu'obtient-on ?`,
                hint1: 'Qu\'est-ce qui a changé dans le programme : les longueurs, les angles ou le nombre de répétitions ?',
                bon: choix[i], faux: choix.map((c, j) => [c, m[i > 1 ? i : +(j > 2)]]).filter(([c]) => c !== choix[i]),
                hint2: i === 2 ? 'Dessine le trajet du lutin pendant les deux premières répétitions. Où est-il ensuite ?' : `Les côtés mesuraient $${a}$ et $${b}$ pas. Ils mesurent maintenant $${A}$ et $${B}$ pas. Divise chaque nouveau côté par l'ancien.`,
                solution: i === 2 ? 'Après deux répétitions, le lutin est revenu au point de départ, tourné comme au début.\n\nEnsuite, il repasse sur les mêmes traits : on obtient exactement le même dessin.'
                  : `${quotient(A, a)} et ${quotient(B, b)}.\n\n` + (i > 2 ? 'Les deux côtés ne sont pas multipliés par le même nombre : le dessin est déformé.' : `Les deux côtés sont multipliés par le même nombre, et les angles n'ont pas changé. On obtient le même dessin, ${i ? 'réduit' : 'agrandi'}.${dessin(A / a)}`)
              });
            }
            return qcm({
              ...commun, statement: `${depart}On veut le même dessin, agrandi avec un rapport $${k}$. Que faut-il modifier ?`,
              bon: `Multiplier par $${k}$ les deux longueurs, et rien d'autre`,
              faux: melange([[`Multiplier par $${k}$ les longueurs et les angles`, 'Que deviennent les angles d\'une figure quand on l\'agrandit ? Pense à un carré : agrandi, il a encore quatre angles droits.'],
                [`Répéter $${2 * k}$ fois au lieu de $2$`, 'Après deux répétitions, le lutin est revenu au départ. S\'il continue, il repasse sur les mêmes traits.'],
                [`Ajouter $${(k - 1) * a}$ pas à chaque longueur`, `On ajoute autant à un côté de $${a}$ pas et à un côté de $${b}$ pas : calcule les deux nouveaux côtés. Sont-ils multipliés par le même nombre ?`],
                [`Multiplier par $${k}$ la première longueur seulement`, 'Un seul des deux côtés grandirait : le dessin serait étiré dans un seul sens.']]),
              hint2: `Les côtés mesurent $${a}$ et $${b}$ pas. Combien doivent-ils mesurer après l'agrandissement ?`,
              solution: `Un agrandissement de rapport $${k}$ multiplie toutes les longueurs par $${k}$. Les angles, eux, ne changent pas.${dessin(k)}On écrit donc « avancer de $${k * a}$ pas » et « avancer de $${k * b}$ pas ». On garde les angles et le nombre de répétitions.`
            });
          },
          () => { // longueur, aire ou volume : géants et lutins
            const geant = pick([1, 1, 0]), n = geant ? pick([3, 4, 5, 6, 10]) : pick([5, 10]), k = geant ? n : 1 / n, qui = geant ? 'géant' : 'lutin';
            const [dim, v, u, fait, demande, sorte] = pick([
              [1, pick([80, 90, 95]), 'cm', (x) => `La ceinture d'un être humain mesure ${x}.`, `Combien mesure celle du ${qui}`, 'Une ceinture se mesure par sa **longueur**'],
              [1, pick([60, 65, 70]), 'cm', (x) => `Un être humain fait des pas de ${x}.`, `Quelle est la longueur des pas du ${qui}`, 'Un pas est une **longueur**'],
              ...(geant ? [[2, pick([2, 3]), 'm²', (x) => `Il faut ${x} de tissu pour la cape d'un être humain.`, 'Combien en faut-il pour la cape du géant', 'Du tissu se mesure par son **aire**']] : []),
              [2, pick([150, 200, 250]), 'cm²', (x) => `L'empreinte du pied d'un être humain a une aire de ${x}.`, `Quelle est l'aire de l'empreinte du ${qui}`, 'Une empreinte est une surface : on parle d\'une **aire**'],
              geant ? [3, pick([0.4, 0.5]), 'L', (x) => `Le bol d'un être humain contient ${x} de soupe.`, 'Combien contient celui du géant', 'Une contenance est un **volume**'] : [3, pick([250, 500, 750]), 'mL', (x) => `Le bol d'un être humain contient ${x} de soupe.`, 'Combien contient celui du lutin', 'Une contenance est un **volume**'],
              geant ? [3, pick([120, 150]), 'L', (x) => `Un être humain prend un bain avec ${x} d'eau.`, 'Combien d\'eau faut-il au géant', 'L\'eau du bain se mesure par son **volume**'] : [3, pick([60, 75]), 'kg', (x) => `Un être humain pèse ${x}.`, 'Combien pèse le lutin', 'La masse suit le **volume**, puisque le corps est fait de la même matière']
            ]), J = +(v * k ** dim).toFixed(6), P = (d) => v * k ** d, sens = `Le ${qui} est plus ${geant ? 'grand' : 'petit'} qu'un être humain. Ton résultat devrait donc être plus ${geant ? 'grand' : 'petit'} que $${nb(v)}$.`;
            const regle = ['', 'C\'est la règle des longueurs.', 'C\'est la règle des aires.', 'C\'est la règle des volumes.'], ici = ['', 'Ici, on parle d\'une longueur : combien de fois faut-il multiplier ?', 'Ici, on parle d\'une aire : combien de dimensions changent ?', `Ici, ${u === 'kg' ? 'la masse suit le volume' : 'on parle d\'un volume'} : combien de dimensions changent ?`][dim], f = nb(+(n ** dim));
            return exo({
              title: 'Chez les géants et les lutins', skill: 'Choisir l\'effet d\'un agrandissement sur une grandeur',
              statement: `Dans un conte, un ${qui} est ${geant ? 'l\'agrandissement' : 'la réduction'} d'un être humain, de rapport $${geant ? n : `\\dfrac{1}{${n}}`}$. Tous ses objets sont ${geant ? 'agrandis' : 'réduits'} avec le même rapport.\n\n${fait(`$${nb(v)}$ ${u}`)} ${demande}, en ${u} ?`, answer: txt(J),
              hint1: 'De quelle grandeur parle-t-on : une longueur, une aire ou un volume ?', hint2: `${sorte}. Le rapport est $${geant ? n : `\\dfrac{1}{${n}}`}$ : combien de fois faut-il ${geant ? 'multiplier' : 'diviser'} par $${n}$ ?`,
              solution: `${sorte}.\n\n${dim === 1 ? `Elle est ${geant ? 'multipliée' : 'divisée'} une seule fois par $${n}$.` : `Dans une homothétie, ${dim === 2 ? 'les aires sont' : 'les volumes sont'} multipli${dim === 2 ? 'ées' : 'és'} par le ${dim === 2 ? 'carré' : 'cube'} du rapport. On ${geant ? 'multiplie' : 'divise'} donc par $${n}^${dim} = ${f}$.`}\n\n$${nb(v)} ${geant ? '\\times' : '\\div'} ${f} = ${nb(J)}$ : la réponse est $${nb(J)}$ ${u}.`,
              fautes: prevues(J, [...[1, 2, 3].filter((d) => d !== dim).map((d) => [P(d), `${regle[d]} ${ici}`]), ...(geant && dim > 1 ? [[dim * n * v, dim === 2 ? `$${n}^2$ veut dire $${n} \\times ${n}$, et non $2 \\times ${n}$.` : `$${n}^3$ veut dire $${n} \\times ${n} \\times ${n}$, et non $3 \\times ${n}$.`]] : []), ...[1, 2, 3].map((d) => [P(-d), sens]), [v + n, 'Agrandir ou réduire, c\'est multiplier ou diviser : on n\'ajoute pas le rapport.']])
            });
          },
          () => { // rapport lu avec les déplacements depuis le centre (pour le rapport 2, A n'est jamais à 2 carreaux de O : l'écart serait aussi 2)
            const t = pick([2, 3, 0.5, 1.5]), k = pick([1, -1]) * t, [sx, sy] = [pick([1, -1]), pick([1, -1])];
            const S0 = t === 3 ? pick([[[1, 1], [3, 1], [1, 2]], [[2, 1], [3, 1], [2, 2]], [[1, 1], [3, 1], [2, 2], [1, 2]]]) : t === 1.5 ? pick([[[4, 2], [6, 2], [4, 4]], [[4, 2], [4, 4], [2, 4]]]) : t === 0.5 ? fois(pick(FORMES), 2) : (([X, ...l]) => [...l, X])(pick(FORMES)), S = S0.map(([x, y]) => [sx * x, sy * y]), I = fois(S, k), A = S[0], B = I[0];
            const [fond, P] = quadrillage(-9, 9, -6, 6, 17), O = P([0, 0]), a = S.map(P), b = I.map(P);
            return exo({
              title: 'Le rapport lu sur un quadrillage', skill: 'Trouver le rapport d\'une homothétie, signe compris',
              statement: `La figure rouge est l'image de la figure bleue par une homothétie de centre $O$. Le point $A'$ est l'image de $A$.${fig(`Quadrillage. En comptant les carreaux à partir de O : la figure bleue a pour sommets ${sommets(S)} ; le premier est A. La figure rouge a pour sommets ${sommets(I)} ; le premier est A'.`, fond + polygone(a, DEPART) + polygone(b, IMAGE) + point(O) + point(a[0], C.bleu) + point(b[0], C.rouge) + etiquettes([[O, 'O', C.encre], [a[0], 'A', C.bleu], [b[0], 'A\'', C.rouge]], [...cotes(a), ...cotes(b)]))}Quel est le rapport de cette homothétie ?`, answer: txt(k).replace('−', '-'),
              hint1: 'Deux questions à se poser : l\'image est-elle du même côté de $O$ ? Est-elle plus grande ou plus petite ?', hint2: `De $O$ à $A$, on compte ${trajet(A)}. Fais le même compte de $O$ à $A'$, puis compare.`,
              solution: `De $O$ à $A$ : ${trajet(A)}.\n\nDe $O$ à $A'$ : ${trajet(B)}.\n\n${k > 0 ? '$A$ et $A\'$ sont du même côté de $O$ : le rapport est positif' : 'Les sens sont contraires, $A\'$ est de l\'autre côté de $O$ : le rapport est négatif'}. Pour les longueurs, $${nb(Math.abs(B[0]))} \\div ${nb(Math.abs(A[0]))} = ${nb(t)}$.\n\nLe rapport est $${nb(k)}$.`,
              fautes: prevues(k, [
                [1, 'Avec le rapport $1$, la figure resterait à sa place.'], [-k, k > 0 ? 'Le nombre est bon, pas le signe : les deux figures sont du même côté de $O$.' : 'Le nombre est bon, pas le signe : la figure rouge est de l\'autre côté de $O$.'],
                [1 / k, 'Tu as comparé dans le mauvais sens. On part de la figure **bleue** : la rouge est-elle plus grande ou plus petite ?'], [-1 / k, 'Le signe et le sens de la comparaison sont à revoir. On part de la figure **bleue** pour arriver à la rouge.'],
                [t * t, 'C\'est par ce nombre que l\'aire est multipliée. Le rapport compare des longueurs.'], [Math.abs(Math.abs(B[0]) - Math.abs(A[0])), 'Tu as calculé un écart en carreaux. Le rapport dit par quel nombre on a **multiplié**.']
              ])
            });
          }
        ],
        3: [
          () => { // centre : là où se coupent les droites qui joignent un point à son image
            const k = pick([2, -2, 0.5, -0.5]), [S, I, [c]] = cherche(() => transforme(k > 0 ? 0 : 1, k).map((F) => F.map(([x, y]) => [x - 7, y - 4])), (l) => l.flat(2).every(Boolean)), droites = S.map((X, i) => (k > 0 ? [c, k > 1 ? I[i] : X] : [X, I[i]]));
            const noms = (F, ap) => F.map((X, i) => `${'ABC'[i]}${ap} ${sommets([X])}`).join(', '), milieu = (i) => [0, 1].map((j) => (S[i][j] + I[i][j]) / 2), ecart = (X) => [X[0] - c[0], X[1] - c[1]];
            const dessin = (u, dit, D) => { // repère gradué de 2 en 2, sans les nombres que la figure recouvre
              const [fond, P] = quadrillage(-7, 7, -4, 4, u), [a, b] = [S.map(P), I.map(P)], O = P([0, 0]), N = [-6, -4, -2, 2, 4, 6], traits = [...cotes(a), ...cotes(b), ...D.map((d) => d.map(P))], chiffres = [...N.map((x) => [P([x, 0])[0], O[1] + 11, x]), ...N.slice(1, 5).map((y) => [O[0] - 11, P([0, y])[1], y])].filter(([x, y]) => traits.every(([A, B]) => distance([x, y], A, B) > 9) && (!D.length || [...a, ...b].every((X) => Math.hypot(X[0] - x, X[1] - y) > 24)));
              return fig(dit, fond + fleche(P([-7, 0]), P([7.6, 0]), { w: 1.6 }) + fleche(P([0, -4]), P([0, 4.6]), { w: 1.6 }) + chiffres.map(([x, y, n]) => T(x, y + 4.5, txt(n), { t: 12, h: 1, c: C.gris })).join('') + polygone(a, DEPART) + polygone(b, IMAGE) + D.map((d) => trait(...d.map(P), AIDE)).join('') + (D.length ? point(P(c)) : '')
                + etiquettes([...a.map((X, i) => [X, 'ABC'[i], C.bleu]), ...b.map((X, i) => [X, 'ABC'[i] + '\'', C.rouge])], [...traits, ...[[[-7, 0], [7, 0]], [[0, -4], [0, 4]]].map((d) => d.map(P)), ...chiffres.map(([x, y]) => [[x - 9, y], [x + 9, y]])]));
            }, m = 'Le centre est le milieu de $[AA\']$ seulement si les deux figures ont la même taille. Ce n\'est pas le cas ici.';
            return exo({
              title: 'Retrouver le centre de l\'homothétie', skill: 'Construire le centre d\'une homothétie',
              statement: `Le triangle rouge $A'B'C'$ est l'image du triangle bleu $ABC$ par une homothétie.${dessin(20, `Repère, avec un quadrillage d'une unité. Triangle bleu : ${noms(S, '')}. Triangle rouge : ${noms(I, '\'')}.`, [])}Quelles sont les coordonnées du centre de cette homothétie ?\n\n*Écrire la réponse sous la forme $(x ; y)$.*`, answer: `(${c.join(';')})`,
              hint1: 'Un point, son image et le centre sont toujours alignés. Quelles droites peut-on tracer ?', hint2: `Trace à la règle la droite qui passe par $A${sommets([S[0]])}$ et $A'${sommets([I[0]])}$, puis la droite $(BB')$.`.replace(/−/g, '-'),
              solution: `Un point, son image et le centre sont alignés : le centre est sur $(AA')$, sur $(BB')$ et sur $(CC')$.${dessin(17, 'Même figure, avec les droites (AA\'), (BB\') et (CC\') en pointillés et leur point commun.', droites)}Ces droites se coupent au point de coordonnées $(${c.join(' ; ')})$ : c'est le centre.\n\nOn vérifie avec $A$. Du centre à $A$ : ${trajet(ecart(S[0]))}. Du centre à $A'$ : ${trajet(ecart(I[0]))}. On a bien multiplié par $${nb(k)}$.`,
              fautes: couples(c, [[milieu(0), m], [milieu(1), m.replace('AA', 'BB')], [milieu(2), m.replace('AA', 'CC')], [[0, 0], 'Rien ne dit que le centre est l\'origine du repère. Quelles droites doivent passer par le centre ?'], [S[0], 'C\'est le point $A$. Le centre est le seul point qui ne bouge pas, et $A$ a changé de place.'], [I[0], 'C\'est le point $A\'$. Le centre est aligné avec $A$ et $A\'$, mais aussi avec $B$ et $B\'$.']])
            });
          },
          () => { // aire réelle d'une surface lue sur une carte
            const [F, w, h, n] = pick([[[[0, 0], [3, 0], [4, 1], [4, 2], [1, 2], [0, 1]], 4, 2, 7], [[[0, 0], [4, 0], [4, 1], [3, 2], [1, 2], [0, 1]], 4, 2, 7], [[[1, 0], [3, 0], [3, 2], [2, 3], [0, 3], [0, 1]], 3, 3, 8], [[[0, 0], [2, 0], [3, 1], [3, 2], [1, 2], [0, 1]], 3, 2, 5], [[[0, 0], [3, 0], [4, 1], [4, 3], [1, 3], [0, 2]], 4, 3, 11], [[[1, 0], [4, 0], [5, 1], [5, 2], [0, 2], [0, 1]], 5, 2, 9]]), s = pick([300, 400, 500, 600]), c = s / 100, u = 30, m = pick([0, 1]);
            const quoi = pick([['La forêt', 'de la forêt'], ['Le parc', 'du parc'], ['La réserve naturelle', 'de la réserve']]), foret = polygone(F.map(([x, y]) => [((m ? w - x : x) + 1) * u, (y + 1) * u]), { fond: C.vert, f: 0.4, c: C.vert, w: 2.2 });
            return exo({
              title: 'Une aire lue sur une carte', skill: 'Passer d\'une aire sur la carte à une aire réelle',
              statement: `${quoi[0]} est en vert sur cette carte. Le côté d'un carreau représente $${s}$ m.${fig(`Carte quadrillée. La partie verte recouvre ${n - 1} carreaux entiers et 2 demi-carreaux.`, suite((w + 2) * (h + 2), (i) => rect((i % (w + 2)) * u, Math.floor(i / (w + 2)) * u, u, u, { c: C.gris, w: 0.6 })) + foret)}Quelle est l'aire réelle ${quoi[1]}, en hectares ?\n\n*Rappel : $1$ ha $= 10\\,000$ m².*`, answer: String(n * c * c),
              hint1: 'Compte les carreaux verts, sans oublier les demi-carreaux. Puis cherche l\'aire réelle d\'un seul carreau.', hint2: `Un carreau représente un carré de $${s}$ m de côté. Calcule son aire en m², puis en hectares.`,
              solution: `On compte $${n - 1}$ carreaux entiers et $2$ demi-carreaux, soit $${n}$ carreaux.\n\nUn carreau représente un carré de $${s}$ m de côté : $${s} \\times ${s} = ${nb(s * s)}$ m², soit $${c * c}$ ha.\n\n$${n} \\times ${c * c} = ${n * c * c}$ : l'aire réelle est $${n * c * c}$ ha.`,
              fautes: prevues(n * c * c, [
                [n * c, `Le côté d'un carreau représente $${s}$ m, mais son aire n'est pas de $${c}$ ha. Dessine ce carré et calcule son aire en m².`], [n * s, 'Tu as multiplié le nombre de carreaux par une longueur. Il faut l\'**aire** réelle d\'un carreau.'],
                [n * s * s, 'C\'est l\'aire en m². Il reste à la convertir en hectares.'], [(n + 1) * c * c, 'Un demi-carreau ne compte que pour une moitié. Recompte les carreaux verts.'], [(n - 1) * c * c, 'Il manque les demi-carreaux : à deux, combien font-ils ?'],
                [n * s * s / 1e3, 'L\'aire en m² est bonne, pas la conversion : on divise par $10\\,000$.'], [n * s * s / 100, 'L\'aire en m² est bonne, pas la conversion : on divise par $10\\,000$.'], [n, 'C\'est le nombre de carreaux verts. Quelle est l\'aire réelle d\'un carreau ?'], [c * c, 'C\'est l\'aire réelle d\'un seul carreau. Combien y en a-t-il en vert ?']
              ])
            });
          },
          () => { // rapports successifs : retour à la taille de départ, ou réglage unique
            const p = prenom(), retour = pick([1, 0]), [a, b] = pick(retour ? [[80, 125], [50, 200], [40, 250], [125, 80], [160, 62.5], [64, 156.25], [25, 400]] : [[150, 70], [80, 75], [120, 50], [140, 50], [125, 120], [150, 80], [75, 60], [120, 75], [60, 50], [90, 80]]), J = retour ? b : a * b / 100, [x, y] = [a / 100, b / 100];
            const ajoute = 'Les deux pourcentages ne portent pas sur la même longueur : on ne peut pas les ajouter ni les retirer. Essaie avec un côté de $10$ cm.';
            return exo({
              title: 'Régler un photocopieur', skill: 'Enchaîner deux agrandissements ou réductions',
              statement: `Avec le réglage $${a}$ %, un photocopieur multiplie toutes les longueurs par $${nb(x)}$.\n\n${p.nom} photocopie un dessin avec ce réglage, puis photocopie la copie${retour ? '. Quel second réglage, en %, faut-il choisir pour retrouver la taille du dessin de départ' : ` avec le réglage $${b}$ %. Quel réglage unique, en %, donnerait directement le même résultat`} ?`, answer: txt(J),
              hint1: 'Essaie avec un côté de $10$ cm : combien mesure-t-il après la première copie ?', hint2: `Un côté de $10$ cm mesure alors $${nb(x * 10)}$ cm. ${retour ? 'Par combien faut-il le multiplier pour retrouver $10$ cm ?' : `La seconde copie multiplie encore les longueurs, par $${nb(y)}$.`}`,
              solution: retour ? `La première copie multiplie les longueurs par $${nb(x)}$. Pour retrouver la taille de départ, on **divise** par $${nb(x)}$.\n\n$1 \\div ${nb(x)} = ${nb(y)}$ : la seconde copie doit multiplier les longueurs par $${nb(y)}$. C'est le réglage $${nb(b)}$ %.\n\nOn vérifie avec un côté de $10$ cm : $10 \\times ${nb(x)} = ${nb(x * 10)}$, puis $${nb(x * 10)} \\times ${nb(y)} = 10$.`
                : `La première copie multiplie les longueurs par $${nb(x)}$, la seconde par $${nb(y)}$.\n\nAu total, elles sont multipliées par $${nb(x)} \\times ${nb(y)} = ${nb(J / 100)}$. C'est le réglage $${nb(J)}$ %.\n\nOn vérifie avec un côté de $10$ cm : il mesure $${nb(x * 10)}$ cm, puis $${nb(J / 10)}$ cm.`,
              fautes: prevues(J, retour ? [[200 - a, ajoute], [Math.abs(100 - a), ajoute], [y, 'C\'est le nombre par lequel on multiplie. Il reste à l\'écrire en pourcentage.'], [a, 'Avec le même réglage, la taille continue de changer dans le même sens.'], [100, 'Le réglage $100$ % garde la taille de la copie. Or la copie n\'a pas la taille de départ.']]
                : [[a + b - 100, ajoute], [a + b, ajoute], [(a + b) / 2, ajoute], [J / 100, 'C\'est le nombre par lequel on multiplie au total. Il reste à l\'écrire en pourcentage.'], [b, 'C\'est l\'effet de la seconde copie seulement. La première a déjà changé la taille.'], [a, 'C\'est l\'effet de la première copie seulement. La seconde change encore la taille.']])
            });
          },
          () => { // masse : trouver le rapport, puis son cube ; la réponse n'est ni ce rapport ni une hauteur
            const n = pick([4, 5, 8, 10]), m = { 4: rnd(5, 12), 5: rnd(2, 7, [5]), 8: pick([0.5, 1.5, 2]), 10: rnd(3, 9) / 10 }[n], H = pick((n === 8 ? [1.6, 2, 2.4] : [1.6, 1.8, 2, 2.2, 2.4]).filter((x) => x !== m)), h = +(100 * H / n).toFixed(6), M = m * n ** 3;
            return exo({
              title: 'La copie réduite d\'une statue', skill: 'Trouver un rapport, puis l\'appliquer à une masse',
              statement: `Une statue en bronze est haute de $${nb(H)}$ m et pèse $${M}$ kg. On en fabrique une copie réduite, de même forme et dans le même bronze, haute de $${nb(h)}$ cm.\n\nCombien pèse la copie, en kg ?`, answer: txt(m),
              hint1: 'Compare d\'abord les deux hauteurs, avec la même unité. Puis demande-toi quelle grandeur la masse suit.', hint2: `La hauteur passe de $${nb(100 * H)}$ cm à $${nb(h)}$ cm : elle est divisée par $${n}$. La masse, elle, suit le volume.`,
              solution: `Les hauteurs : $${nb(H)}$ m $= ${nb(100 * H)}$ cm et $${nb(100 * H)} \\div ${nb(h)} = ${n}$. La copie est une réduction de rapport $\\dfrac{1}{${n}}$.\n\nLe bronze est le même : la masse suit le volume. Elle est divisée par $${n}^3 = ${nb(n ** 3)}$.\n\n$${nb(M)} \\div ${nb(n ** 3)} = ${nb(m)}$ : la copie pèse $${nb(m)}$ kg.`,
              fautes: prevues(m, [
                [M / n, `La copie est $${n}$ fois moins haute, mais aussi $${n}$ fois moins large et $${n}$ fois moins épaisse. Que devient son volume ?`], [M / n / n, 'Tu as utilisé la règle des aires. La masse suit le volume : combien de dimensions sont réduites ?'],
                [M / 3 / n, `$${n}^3$ veut dire $${n} \\times ${n} \\times ${n}$, et non $3 \\times ${n}$.`], [n, 'C\'est le nombre par lequel la hauteur est divisée. On demande la masse de la copie.'], [M * n ** 3, 'La copie est plus petite que la statue : elle doit peser moins lourd.'], [M - n, 'Réduire, c\'est diviser toutes les longueurs par un même nombre : on ne retire rien.']
              ])
            });
          }
        ],
        4: [
          () => { // couronne : (k² - 1) fois l'aire du disque
            const [k, u, m, n] = pick([[1.2, 25, 1, 6], [1.25, 16, 2, 8], [1.4, 25, 1, 5], [1.5, 4, 5, 25], [2, 1, 12, 60], [3, 1, 4, 15]]), S = u * rnd(m, n), f = (x) => +x.toFixed(6), A = f((k * k - 1) * S), q = f(k * k), r = 66 / k;
            return exo({
              title: 'L\'allée autour du bassin', skill: 'Mettre en équation un agrandissement d\'aire',
              statement: `Un bassin en forme de disque est entouré d'une allée. Le grand disque, bassin **et** allée, est un agrandissement du bassin de rapport $${nb(k)}$.${fig(`Deux disques de même centre. Le petit, bleu, est le bassin. La partie orange entre les deux cercles est l'allée, d'aire ${txt(A)} m².`, cercle(66, 66, 66, { fond: C.orange, f: 0.35, c: C.orange, w: 2 }) + cercle(66, 66, r, { fond: C.fond, f: 1, c: C.bleu, w: 2 }) + cercle(66, 66, r, { fond: C.bleu, f: 0.2, c: C.bleu, w: 2 }) + T(66, 71, r < 30 ? '?' : 'bassin', { c: C.bleu, g: 700, t: 13 }) + trait([66 + (66 + r) * 0.41, 66 - (66 + r) * 0.29], [150, 24], { w: 1.4 }) + T(154, 28, 'allée', { a: 'start', c: C.orange, g: 700 }))}L'allée a une aire de $${nb(A)}$ m². Quelle est l'aire du bassin, en m² ?`, answer: String(S),
              hint1: 'Note $S$ l\'aire du bassin. Comment s\'écrit l\'aire du grand disque avec $S$ ? Et celle de l\'allée ?', hint2: `L'aire du grand disque est $${nb(k)}^2 \\times S$, soit $${nb(q)}\\,S$. L'allée est ce qui reste quand on enlève le bassin.`,
              solution: `On note $S$ l'aire du bassin, en m². L'aire du grand disque est $${nb(k)}^2 \\times S$, soit $${nb(q)}\\,S$.\n\nL'aire de l'allée est la différence : $${nb(q)}\\,S - S = ${nb(f(q - 1))}\\,S$.\n\nDonc $${nb(f(q - 1))}\\,S = ${nb(A)}$, puis $S = ${nb(A)} \\div ${nb(f(q - 1))} = ${S}$. Le bassin a une aire de $${S}$ m².\n\nOn vérifie : $${nb(q)} \\times ${S} = ${nb(f(q * S))}$ et $${nb(f(q * S))} - ${S} = ${nb(A)}$.`,
              fautes: prevues(S, [
                [A, 'C\'est l\'aire de l\'allée. Celle du bassin est différente : par quel nombre faut-il multiplier l\'aire du bassin pour obtenir celle du grand disque ?'],
                [A / k / k, 'C\'est l\'aire du **grand disque** qui vaut $k^2$ fois celle du bassin, et non l\'aire de l\'allée.'], [A / (k - 1), 'Tu as agrandi l\'aire comme une longueur. Quelle est l\'aire du grand disque, si celle du bassin est $S$ ?'],
                [A / k, 'Deux choses à revoir : une aire est multipliée par $k^2$, et l\'allée n\'est qu\'une partie du grand disque.'], [S * k * k, 'C\'est l\'aire du grand disque, bassin et allée. On demande celle du bassin seul.'], [A * (k * k - 1), 'Le bassin et l\'allée sont liés par une multiplication : pour revenir au bassin, on divise.'], [A * k * k, 'L\'allée n\'est pas la figure de départ. Commence par noter $S$ l\'aire du bassin.']
              ])
            });
          },
          () => { // nombre de clics : les longueurs sont multipliées par k, les aires par k²
            const n = rnd(3, 6), [k, S, B] = cherche(() => [pick([[1.25, 1.5, 2], [1.2, 1.25, 1.5], [1.2, 1.25, 1.5], [1.2, 1.25]][n - 3]), pick([5, 6, 8, 10, 12]), 10 * rnd(2, 45)], ([k, S, B]) => { const x = B / S / k ** (2 * n - 2); return x > 1.05 && x < 0.95 * k * k && Math.ceil(B / S / k / k) !== n && Math.ceil(B / S) !== n && S !== n; }), q = +(k * k).toFixed(4), aire = (i) => S * k ** (2 * i), v = (x) => (Math.abs(x * 100 - Math.round(x * 100)) < 1e-6 ? `$${nb(+x.toFixed(2))}$` : `$\\approx ${nb(+x.toFixed(1))}$`), faux = Math.floor(Math.log(B / S) / Math.log(k)) + 1;
            return exo({
              title: 'Combien de clics sur le zoom ?', skill: 'Répéter un agrandissement et suivre une aire',
              statement: `À chaque clic sur « + », un logiciel multiplie par $${nb(k)}$ les **longueurs** d'une image. Au départ, l'image occupe $${S}$ cm² sur l'écran.\n\nCombien de clics faut-il, au minimum, pour qu'elle occupe plus de $${B}$ cm² ?`, answer: String(n),
              hint1: 'Les longueurs sont multipliées à chaque clic. Et l\'aire, par combien est-elle multipliée ?', hint2: `À chaque clic, l'aire est multipliée par $${nb(k)}^2 = ${nb(q)}$. Après un clic, elle est de ${v(aire(1)).replace('$\\approx ', 'environ $')} cm².`,
              solution: `À chaque clic, les longueurs sont multipliées par $${nb(k)}$, donc l'aire est multipliée par $${nb(k)}^2 = ${nb(q)}$.${tableau([['Clics', 'Aire en cm²'], ...Array.from({ length: n + 1 }, (_, i) => [`$${i}$`, v(aire(i))])])}L'aire dépasse $${B}$ cm² pour la première fois après $${n}$ clics.`,
              fautes: prevues(n, [
                [faux, `À chaque clic, ce sont les **longueurs** qui sont multipliées par $${nb(k)}$. Par combien l'aire est-elle multipliée ?`], [n - 1, `Calcule l'aire après ce nombre de clics : dépasse-t-elle déjà $${B}$ cm² ?`], [n + 1, 'L\'image est assez grande, mais est-ce le plus petit nombre de clics qui convient ?'],
                [Math.ceil(B / S / q), 'Tu as divisé les aires, comme si un seul calcul suffisait. À chaque clic, l\'aire **obtenue** est encore multipliée.'], [Math.ceil(B / S), 'C\'est environ le nombre par lequel l\'aire doit être multipliée. Combien de clics faut-il pour y arriver ?']
              ])
            });
          },
          () => { // papillon dans un trapèze : aire cherchée, ou longueur cherchée (réponse jamais égale à une donnée, ni à une somme ou un produit de données)
            const [a, b, i, j, l] = pick([[6, 9, 4, 9, [2, 4]], [8, 12, 4, 9, [2, 5, 6]], [10, 15, 4, 9, [4, 6, 7]], [4, 10, 4, 25, [1, 2]], [6, 15, 4, 25, [2, 3]], [4, 12, 1, 9, [3, 5, 6, 7, 8]], [5, 15, 1, 9, [4, 6, 8, 9]], [12, 15, 16, 25, [1, 2]], [15, 18, 25, 36, [1, 2]], [15, 21, 25, 49, [1, 2]], [15, 12, 25, 16, [1, 2]], [15, 9, 25, 9, [2, 3]], [10, 4, 25, 4, [2]], [10, 6, 25, 9, [2]]]), m = pick(l), [S, U] = [m * i, m * j], aire = pick([1, 1, 0]), k = b / a, k2 = +(k * k).toFixed(4);
            const h = 2 * S / a, e = Math.min(230 / Math.max(a, b), 150 / (h * (1 + b / a))), O = [0, 0], A = [-0.42 * a * e, -h * e], B = [0.58 * a * e, -h * e], X = [A, B].map(([x, y]) => [-x * b / a, -y * b / a]);
            const figure = fig('Trapèze ABCD, avec la base [AB] en haut et la base [CD] en bas. Les diagonales [AC] et [BD] se coupent en O. Le triangle OAB est bleu, le triangle OCD est rouge.', trait(A, X[1], { c: C.gris, w: 1.6 }) + trait(B, X[0], { c: C.gris, w: 1.6 }) + polygone([O, A, B], DEPART) + polygone([O, ...X], IMAGE) + point(O)
              + etiquettes([[A, 'A', C.bleu], [B, 'B', C.bleu], [X[0], 'C', C.rouge], [X[1], 'D', C.rouge], [O, 'O', C.encre]], [[A, B], [A, X[0]], [B, X[1]], [A, X[1]], [B, X[0]], X]));
            return exo({
              title: 'Deux triangles dans un trapèze', skill: 'Utiliser une homothétie de rapport négatif',
              statement: `$ABCD$ est un trapèze : $(AB)$ et $(CD)$ sont parallèles. Ses diagonales se coupent en $O$.${figure}On donne $AB = ${a}$ cm${aire ? `, $CD = ${b}$ cm, et l'aire du triangle $OAB$ : $${S}$ cm². Quelle est l'aire du triangle $OCD$, en cm² ?` : `. Le triangle $OAB$ a une aire de $${S}$ cm², et le triangle $OCD$ une aire de $${U}$ cm². Quelle est la longueur $CD$, en cm ?`}`, answer: String(aire ? U : b),
              hint1: '$(AB)$ et $(CD)$ sont parallèles : quelle transformation de centre $O$ fait passer du triangle $OAB$ au triangle $OCD$ ?',
              hint2: aire ? `Sans son signe, le rapport est $\\dfrac{CD}{AB} = \\dfrac{${b}}{${a}}$. Quelle règle suit une aire ?` : `Le quotient des aires est $\\dfrac{${U}}{${S}}$. C'est le **carré** du rapport.`,
              solution: `$(AB)$ et $(CD)$ sont parallèles, et les diagonales se coupent en $O$ : c'est un papillon. Une homothétie de centre $O$ et de rapport négatif transforme $OAB$ en $OCD$.\n\n${aire ? `Sans son signe, son rapport est $\\dfrac{CD}{AB} = \\dfrac{${b}}{${a}} = ${nb(k)}$.\n\nLes aires sont multipliées par $${nb(k)}^2 = ${nb(k2)}$, et $${S} \\times ${nb(k2)} = ${U}$. Le triangle $OCD$ a une aire de $${U}$ cm².`
                : `Les aires sont multipliées par le carré du rapport : $k^2 = \\dfrac{${U}}{${S}} = ${nb(k2)}$. Comme $${nb(k)}^2 = ${nb(k2)}$, le rapport sans son signe est $${nb(k)}$.\n\nLes longueurs sont multipliées par $${nb(k)}$ : $CD = ${a} \\times ${nb(k)} = ${b}$ cm.`}`,
              fautes: aire ? prevues(U, [[S * b / a, 'C\'est la règle des longueurs. Une aire est multipliée par le **carré** du rapport.'], [2 * S * b / a, CARRE], [S * a * a / b / b, 'Le rapport est à l\'envers : on part du triangle $OAB$ pour arriver à $OCD$.'], [S * a / b, 'Le rapport est à l\'envers, et une aire ne suit pas la règle des longueurs.'], [S + b - a, 'Les longueurs ne sont pas augmentées du même nombre de centimètres : elles sont multipliées.'], [b * b, 'Ce serait l\'aire d\'un carré de côté $[CD]$. Compare plutôt les deux triangles.']])
                : prevues(b, [[a * U / S, 'Tu as utilisé le quotient des aires comme un rapport de longueurs. Or c\'est le **carré** du rapport.'], [a * U / S / 2, 'Tu as divisé par $2$. Il faut trouver le nombre dont le **carré** est le quotient des aires.'], [a * a / b, 'Le rapport est à l\'envers : on part du triangle $OAB$ pour arriver à $OCD$.'], [b / a, 'C\'est le rapport sans son signe. Il reste à l\'appliquer à $AB$.'], [U / S, 'C\'est le quotient des aires, donc le carré du rapport. Il reste deux étapes.']])
            });
          }
        ]
      };
    }
  });
})();
