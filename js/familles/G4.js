/**
 * G4 (3e, Sphère, boule et repérage terrestre) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Latitudes Nord et longitudes Est positives dans les calculs. Un méridien va d'un pôle à l'autre, comme dans le cours.
 * Recalcul indépendant : scripts/tests/familles/G4.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenom, nb, txt, pl, exo, qcm, multi, tableau } = G.atelier;
  const { C, fig, polygone, ligne, cercle, rect, fleche, angle, L, T, point, droit } = G.atelierFigures;

  // ------------------------------------------------------------------ messages
  /** Une valeur fausse, comme l'élève peut l'écrire : exacte, ou arrondie */
  const ecrits = (v) => {
    const f = (x, n) => String(+x.toFixed(n)).replace('.', ','), exact = [3, 6].find((n) => Math.abs(v * 10 ** n - Math.round(v * 10 ** n)) < 1e-6);
    return exact ? [f(v, exact)] : [...(Math.abs(3 * v - Math.round(3 * v)) < 1e-7 ? [`${Math.round(3 * v)}/3`] : []), ...[3, 2, 1, 0].map((n) => f(v, n))];
  };
  /** Erreurs prévues : [valeur, message]. La première qui donne une écriture garde cette écriture ; jamais la bonne réponse */
  const prevues = (juste, l) => {
    const vues = [juste, 0], valeur = (x) => x.replace(',', '.').split('/').reduce((n, d) => n / d);
    return l.flatMap(([v, m]) => {
      const a = Number.isFinite(v) ? ecrits(v).filter((x) => !vues.some((z) => Math.abs(z - valeur(x)) < 1e-6)) : [];
      vues.push(...a.map(valeur));
      return a.length ? [{ a: [...new Set(a)], m }] : [];
    });
  };

  // ------------------------------------------------------------------ coordonnées et figures
  const la = (p) => `${txt(Math.abs(p))}°\u00a0${p < 0 ? 'S' : 'N'}`, lo = (l) => `${txt(Math.abs(l))}°\u00a0${l < 0 ? 'O' : 'E'}`, lieu = ([p, l]) => `(${la(p)} ;\u00a0${lo(l)})`;
  const cos = (a) => Math.cos(a * Math.PI / 180), sin = (a) => Math.sin(a * Math.PI / 180);
  const suite = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
  const trait = (P, Q, o) => L(P[0], P[1], Q[0], Q[1], o), GRAS = { g: 700, h: 1 };
  /** Globe de rayon R, vu en face de la latitude p0 et de la longitude l0 : place un point [x, y, visible], trace la partie visible d'une ligne */
  const globe = (R, p0, l0) => {
    const P = (p, l) => [R * cos(p) * sin(l - l0), -R * (cos(p0) * sin(p) - sin(p0) * cos(p) * cos(l - l0)), sin(p0) * sin(p) + cos(p0) * cos(p) * cos(l - l0) > -1e-9];
    const trace = (f, o) => ligne(suite(90, f).map((x) => P(...x)).filter((x) => x[2]), o);
    return { P, parallele: (p, o) => trace((t) => [p, l0 - 180 + 360 * t], o), meridien: (l, o) => trace((t) => [-90 + 180 * t, l], o) };
  };

  // ------------------------------------------------------------------ palier 1 : ce qu'on mesure sur une boule
  /** Volume, aire de la sphère, grand cercle, disque : le calcul, puis ce qu'il donne */
  const CALCULS = [
    [(R) => `$\\dfrac{4}{3} \\times \\pi \\times ${nb(R)}^3$`, 'Ce calcul donne un **volume**, en cm³ : ce qu\'il faut pour remplir la boule. Est-ce la question ?', 'le volume d\'une boule', 'cm³', (R) => 4 / 3 * Math.PI * R ** 3],
    [(R) => `$4 \\times \\pi \\times ${nb(R)}^2$`, 'Ce calcul donne l\'aire de **toute la sphère**, en cm² : ce qu\'il faut pour la recouvrir. Est-ce la question ?', 'l\'aire d\'une sphère', 'cm²', (R) => 4 * Math.PI * R * R],
    [(R) => `$2 \\times \\pi \\times ${nb(R)}$`, 'Ce calcul donne une **longueur**, en cm : celle d\'un grand cercle. Est-ce la question ?', 'la longueur d\'un grand cercle', 'cm', (R) => 2 * Math.PI * R],
    [(R) => `$\\pi \\times ${nb(R)}^2$`, 'Ce calcul donne l\'aire d\'un seul **disque**, en cm². Est-ce la question ?', 'l\'aire d\'un disque', 'cm²', (R) => Math.PI * R * R]
  ];
  /** [calcul attendu, rayon minimal, rayon maximal, question] ; jamais 3 cm : l'aire et le volume seraient égaux */
  const SUJETS = [
    [0, 9, 14, (b) => `Quel volume d'air contient un ballon ${b} ?`], [0, 3, 6, (b) => `Quel volume de cire faut-il pour mouler une bougie en forme de boule ${b} ?`], [0, 2, 5, (b) => `Quel volume de glace y a-t-il dans une boule de glace ${b} ?`],
    [1, 5, 15, (b) => `Quelle surface faut-il peindre pour recouvrir entièrement une boule en bois ${b} ?`], [1, 9, 14, (b) => `Quelle surface de cuir recouvre exactement un ballon ${b} ?`], [1, 3, 5, (b) => `Quelle est l'aire de la peau d'une orange bien ronde ${b} ?`],
    [2, 9, 14, (b) => `Quelle est la longueur d'un ruban qui fait le tour d'un ballon ${b}, le long d'un grand cercle ?`], [2, 12, 18, (b) => `Quelle est la longueur de l'équateur sur un globe terrestre ${b} ?`],
    [3, 9, 15, (b) => `On coupe une pastèque ronde ${b} en deux moitiés égales. Quelle est l'aire de la tranche ?`], [3, 4, 12, (b) => `On scie une boule en bois ${b} en deux demi-boules. Quelle est l'aire de la face plane d'une demi-boule ?`]
  ];

  // ------------------------------------------------------------------ paliers 2 et 4 : villes et longitudes, au degré près
  const VILLES = [['Kinshasa', 15], ['Saint-Pétersbourg', 30], ['Mogadiscio', 45], ['Mechhed', 60], ['Bichkek', 75], ['Dacca', 90], ['Phnom Penh', 105], ['Hangzhou', 120], ['Kobé', 135], ['Las Palmas', -15], ['Narsarsuaq', -45], ['Manaus', -60], ['Philadelphie', -75], ['La Nouvelle-Orléans', -90], ['Denver', -105], ['Reno', -120], ['Papeete', -150]];
  const de = (v) => (/^([AEIOUÉ]|Hel)/.test(v) ? 'd\'' : 'de ') + v, De = (v) => de(v).replace(/^d/, 'D');
  /** Villes de deux méridiens opposés : nom, latitude Nord, longitude Est, puis nom et latitude de l'autre */
  const OPPOSEES = [['Hanoï', 21, 106, 'New York', 41], ['Dacca', 24, 90, 'La Nouvelle-Orléans', 30], ['Phnom Penh', 12, 105, 'Philadelphie', 40], ['Bichkek', 43, 75, 'Denver', 40], ['Singapour', 1, 104, 'Ottawa', 45], ['Irkoutsk', 52, 104, 'Ottawa', 45], ['Kunming', 25, 103, 'Washington', 39], ['Vientiane', 18, 103, 'Washington', 39],
    ['Tachkent', 41, 69, 'Tucson', 32], ['Islamabad', 34, 73, 'Albuquerque', 35], ['Krasnoïarsk', 56, 93, 'Nashville', 36], ['Lhassa', 30, 91, 'Madison', 43], ['Helsinki', 60, 25, 'Hilo', 20], ['Varsovie', 52, 21, 'Lihue', 22], ['Lucknow', 27, 81, 'Mexico', 19], ['Novossibirsk', 55, 83, 'Dallas', 33]];

  Object.assign(G, {
    fautes_G4(q, o) {
      if (q.fautes && /méridien|écart de latitude d'après/.test(q.title)) return []; // messages écrits par le générateur
      const s = String(q.statement).replace(/<svg[\s\S]*?<\/svg>|<[^>]+>/g, ' '), J = Number(String(q.answer).replace(',', '.')), [a, b, c] = o.nombres(s), P = Math.PI, dia = /diamètre de/.test(s), R = dia ? a / 2 : a, cent = (x) => Math.round(x / 100) * 100;
      const choix = (f) => q.options.filter((x) => x !== q.answer).map((x) => ({ a: x, m: f(x) }));
      const CARRE = '$R^2$ veut dire $R \\times R$, et non $2 \\times R$. Reprends le calcul du carré.', CUBE = '$R^3$ veut dire $R \\times R \\times R$, et non $3 \\times R$. Reprends le calcul du cube.', DIA = 'Vérifie le rayon : l\'énoncé donne le **diamètre**.', PI = 'As-tu oublié de multiplier par $\\pi$ ? On demande une valeur arrondie, pas le nombre placé devant $\\pi$.';
      /** Erreurs sur l'aire et sur le volume ; k : ce qui multiplie le résultat (π, conversion, masse volumique) */
      const aire = (k = 1) => [[16 * R * R * k, dia ? `${DIA} Et dans $4\\pi R^2$, seul le rayon est au carré.` : 'Dans $4\\pi R^2$, seul le rayon est au carré. Calcule d\'abord $R^2$, puis multiplie par $4$.'], [R * R * k, 'C\'est l\'aire d\'un seul disque de rayon $R$. Combien en faut-il pour recouvrir la sphère ?'], [8 * R * k, CARRE], [4 * R ** 3 / 3 * k, 'As-tu utilisé la formule du volume ? On demande une aire.']];
      const volume = (k = 1) => [...(dia ? [[32 * R ** 3 / 3 * k, DIA]] : [[R ** 3 / 6 * k, 'L\'énoncé donne le rayon : il ne faut pas le diviser par $2$.']]), [R ** 3 * k, 'As-tu oublié de multiplier par $\\dfrac{4}{3}$ ?'], [4 * R * k, CUBE], [4 * R * R * k, 'As-tu utilisé la formule de l\'aire ? On demande un volume, et il contient $R^3$.'], [4 * R ** 3 * k, 'As-tu oublié de diviser par $3$ ? La formule contient la fraction $\\dfrac{4}{3}$.'], [4 * R * R / 3 * k, 'Dans la formule du volume, le rayon est au **cube**.'], [0.75 * R ** 3 * k, 'La fraction est à l\'envers : relis la formule du volume.']];
      const section = [[J * J, 'C\'est le **carré** de la longueur cherchée. Il reste une étape.'], [Math.hypot(a, b), 'L\'hypoténuse est $[OM]$, un rayon de la sphère : c\'est le plus grand côté. Faut-il ajouter ou soustraire les carrés ?'], [a * a + b * b, 'L\'hypoténuse est $[OM]$, un rayon de la sphère. Faut-il ajouter ou soustraire les carrés ?'], [a - b, 'As-tu soustrait deux longueurs qui ne sont pas sur la même droite ? Le triangle $OHM$ est rectangle.'], [a + b, 'As-tu ajouté deux longueurs qui ne sont pas sur la même droite ? Le triangle $OHM$ est rectangle.']];
      switch (q.title) {
        // choix faux des QCM
        case 'Sphère ou boule ? Cercle ou disque ?': {
          const plat = (x) => /cercle|disque/.test(x), plein = (x) => /boule|disque/.test(x);
          return choix((x) => (plat(x) === plat(q.answer) ? 'Regarde l\'intérieur : la forme cherchée est-elle pleine, ou seulement un bord ?' : plein(x) === plein(q.answer) ? 'La forme cherchée est-elle plate ? Tous ses points sont-ils dans un même plan ?' : 'Pose-toi deux questions : la forme cherchée est-elle plate ? Son intérieur est-il compris ?'));
        }
        case 'Lire la latitude et la longitude': {
          const [p, l] = q.answer.match(/\d+/g);
          return choix((x) => { const n = x.match(/\d+/g); return n[0] === l && n[1] === p ? 'As-tu échangé les deux nombres ? La latitude s\'écrit en premier : elle se lit de bas en haut, à partir de l\'équateur.' : x.match(/[NS]/)[0] !== q.answer.match(/[NS]/)[0] ? 'Vérifie la latitude : le point $M$ est-il au-dessus ou au-dessous de l\'équateur ?' : 'Vérifie la longitude : le point $M$ est-il à droite ou à gauche du méridien de Greenwich ?'; });
        }
        case 'Défi : le point diamétralement opposé': {
          const n = q.answer.match(/[NS]/)[0], e = q.answer.match(/[EO]/)[0], l = s.match(/; (\d+)° [EO]/)[1];
          return choix((x) => (x.match(/[NS]/)[0] !== n ? 'Vérifie la latitude : quand on traverse la Terre par son centre, de quel côté de l\'équateur ressort-on ?' : x.match(/[EO]/)[0] === e ? 'Changer Est en Ouest ne suffit pas : les deux méridiens doivent être opposés. Quel angle y a-t-il d\'un méridien au méridien opposé ?' : `Ce point est sur le même méridien que $P$, à ${l}° de Greenwich. Quand on traverse la Terre par son centre, arrive-t-on sur le méridien opposé ?`));
        }
        // aires et volumes
        case 'Aire d\'une sphère (valeur exacte)': return prevues(J, [...aire(), [4 * P * R * R, 'On demande seulement le nombre $n$ placé devant $\\pi$. Ne multiplie pas par $\\pi$.']]);
        case 'Aire d\'une sphère (valeur arrondie)': return prevues(J, [...aire(P), [4 * R * R, PI]]);
        case 'Volume d\'une boule (valeur exacte)': case 'Volume d\'une boule (valeur exacte fractionnaire)': case 'Volume d\'une boule': return prevues(4 * R ** 3 / 3, [...volume(), [4 / 3 * P * R ** 3, 'On demande seulement le nombre placé devant $\\pi$. Ne multiplie pas par $\\pi$.']]);
        case 'Volume d\'une boule (valeur arrondie)': return prevues(J, [...volume(P), [4 * R ** 3 / 3, PI]]);
        case 'Volume d\'une boule en litres': return prevues(J, [[4 / 3 * P * R ** 3, 'C\'est le volume en cm³. Il reste à le convertir en litres.'], ...volume(P / 1000), [4 / 3 * P * R ** 3 / 100, 'Vérifie la conversion : un litre contient $1\\,000$ cm³.'], [4 / 3 * P * R ** 3 / 10, 'Vérifie la conversion : un litre contient $1\\,000$ cm³.'], [4 * R ** 3 / 3000, 'As-tu oublié $\\pi$ dans le volume de la boule ?']]);
        case 'Effet du rayon sur l\'aire ou le volume': {
          const k = b / a, A = /son aire/.test(s);
          return prevues(J, [[k, 'C\'est le nombre par lequel le **rayon** est multiplié. Et pour une aire, ou pour un volume ?'], [A ? k ** 3 : k * k, A ? 'C\'est l\'effet sur le volume. Une aire n\'a que deux dimensions.' : 'C\'est l\'effet sur l\'aire. Un volume a trois dimensions.'], [1 / J, 'Le quotient est à l\'envers : on divise le **nouveau** rayon par l\'ancien.'], [1 / k, 'Le quotient est à l\'envers : on divise le **nouveau** rayon par l\'ancien.'], [(A ? 2 : 3) * k, A ? '$k^2$ veut dire $k \\times k$, et non $2 \\times k$.' : '$k^3$ veut dire $k \\times k \\times k$, et non $3 \\times k$.'], [b - a, 'C\'est l\'écart entre les deux rayons. On cherche par combien le rayon est **multiplié**.']]);
        }
        // sections : Pythagore dans le triangle OHM
        case 'Section d\'une sphère : rayon du cercle': case 'Section d\'une sphère : distance du plan au centre': case 'Section d\'une sphère par un plan (Brevet)': return prevues(J, section);
        case 'Section d\'une boule : aire du disque': return prevues(J, [[Math.sqrt(J), 'C\'est le **rayon** du disque. Il reste à calculer son aire.'], [a * a + b * b, section[2][1]], [a * a, 'C\'est l\'aire d\'un grand disque, qui passe par $O$. Le plan passe-t-il par $O$ ?'], [(a - b) ** 2, 'As-tu soustrait les longueurs avant de les mettre au carré ? Écris l\'égalité de Pythagore.'], [2 * Math.sqrt(J), 'As-tu calculé la longueur du cercle ? On demande l\'aire du disque.'], [4 * J, 'C\'est la formule de l\'aire d\'une sphère. La section est un disque.']]);
        // masses
        case 'Masse volumique : calculer une masse': return prevues(J, [[a / b, 'As-tu divisé ? La masse volumique est la masse de **chaque** cm³. Combien y a-t-il de cm³ ?'], [b / a, 'As-tu divisé ? La masse volumique est la masse de **chaque** cm³. Combien y a-t-il de cm³ ?'], [a + b, 'On ne peut pas ajouter des cm³ et des g/cm³. La masse volumique est la masse de **chaque** cm³.']]);
        case 'Masse volumique : retrouver un volume': return prevues(J, [[a * b, 'As-tu multiplié ? Le résultat paraît trop grand : chaque cm³ a déjà une masse connue. Combien en faut-il ?'], [b / a, 'Le quotient est à l\'envers : combien de fois la masse d\'un cm³ est-elle contenue dans la masse totale ?'], [a - b, 'On ne peut pas soustraire des g/cm³ à des grammes. Combien de cm³ faut-il pour atteindre cette masse ?']]);
        case 'Masse d\'une boule': return prevues(J, [[4 / 3 * P * a ** 3, 'C\'est le volume de la boule, en cm³. Il reste à calculer sa masse.'], [Math.round(4 / 3 * P * a ** 3) * b, 'As-tu arrondi le volume avant de le multiplier ? Garde toutes ses décimales jusqu\'à la fin.'], ...volume(P * b), [4 / 3 * P * a ** 3 / b, 'As-tu divisé par la masse volumique ? C\'est la masse de **chaque** cm³.'], [4 / 3 * a ** 3 * b, 'As-tu oublié $\\pi$ dans le volume de la boule ?']]);
        case 'Défi : masses de deux boules du même matériau': return prevues(J, [[a * b, 'C\'est le **rayon** qui est multiplié par ce nombre. La masse suit le volume : que devient-il ?'], [a * b * b, 'C\'est l\'effet sur une aire. La masse suit le volume, qui a trois dimensions.'], [3 * a * b, 'Un cube n\'est pas une multiplication par $3$. Reprends le calcul du cube.']]);
        // repérage
        case 'Repérage terrestre : écart de latitude': return prevues(J, [[/° S/.test(s) ? Math.abs(a - c) : a + c, 'Les deux villes sont-elles du même côté de l\'équateur ? Fais un croquis pour savoir s\'il faut ajouter ou soustraire.'], [b, 'C\'est la longitude des deux villes. La latitude est le premier nombre du couple.'], [a, 'C\'est la latitude d\'une seule des deux villes. On demande l\'écart entre les deux.'], [c, 'C\'est la latitude d\'une seule des deux villes. On demande l\'écart entre les deux.']]);
        case 'Problème type brevet : distance le long d\'un méridien': return prevues(J, [[a * b / 180, 'As-tu compté $180$ degrés pour un tour complet ? Relis à quel angle correspondent les $40\\,000$ km.'], [a / 360, 'C\'est la distance pour un seul degré. Et pour l\'écart de latitude donné ?'], [a / b, 'As-tu divisé par l\'angle ? Plus l\'angle est grand, plus la distance est grande.'], [111 * b, 'As-tu pris une valeur arrondie pour un degré ? Calcule avec la fraction de tour, sans arrondir.'], [a * b, 'Le résultat dépasse le tour de la Terre. Quelle fraction du tour l\'angle représente-t-il ?']]);
        case 'Problème type brevet : écart de latitude d\'après une distance': return prevues(J, [[b * 180 / a, 'As-tu compté $180$ degrés pour un tour complet ? Relis à quel angle correspondent les $40\\,000$ km.'], [b / 111, 'As-tu pris une valeur arrondie pour un degré ? Calcule avec la fraction de tour, sans arrondir.'], [a / b, 'C\'est le nombre de fois que la distance tient dans un tour. Il reste à trouver l\'angle.'], [b / a, 'C\'est la fraction du tour. Il reste à trouver l\'angle qui lui correspond.'], [J < 90 ? 90 - J : NaN, 'L\'écart de latitude est l\'angle entre les deux villes, vu du centre de la Terre.']]);
        case 'Défi : longueur d\'un parallèle terrestre': {
          const r = a * Math.cos(b * P / 180), deux = (x, m) => [[cent(x), m], [x, m]];
          return prevues(J, [[2 * P * r, 'Le calcul est bon. Il reste à arrondir à la centaine.'], ...deux(2 * P * a, 'C\'est la longueur de l\'équateur. Le parallèle a un rayon plus petit que celui de la Terre.'), ...deux(r, 'C\'est le **rayon** du parallèle. Il reste à calculer la longueur du cercle.'), ...deux(P * r, 'La longueur d\'un cercle de rayon $r$ est $2\\pi r$ : as-tu oublié le $2$ ?'), ...deux(2 * P * a * Math.sin(b * P / 180), 'As-tu pris le sinus au lieu du cosinus ? L\'énoncé donne la formule du rayon.')]);
        }
        case 'Défi Seconde : Coordonnées géographiques': return prevues(J, [[2 * P * a * 70 / 360, 'Les deux villes sont du même côté de l\'équateur. Faut-il ajouter ou soustraire les latitudes ?'], [P * a * 30 / 360, 'La longueur d\'un cercle de rayon $R$ est $2\\pi R$ : as-tu oublié le $2$ ?'], [2 * P * a, 'C\'est la longueur du méridien complet. Quelle fraction du tour sépare les deux villes ?'], [30, 'C\'est l\'angle entre les deux villes. Quelle longueur d\'arc lui correspond ?'], [2 * P * a * 50 / 360, 'C\'est la distance d\'une seule ville à l\'équateur. On demande la distance entre les deux villes.'], [2 * P * a * 20 / 360, 'C\'est la distance d\'une seule ville à l\'équateur. On demande la distance entre les deux villes.']]);
        // problèmes
        case 'Problème type brevet : volume d\'un solide composé': return prevues(J, [[a * a * b + 4 * a ** 3 / 3, 'As-tu compté une boule entière ? Le silo est surmonté d\'une **demi**-boule.'], [a * a * b, 'C\'est le volume du cylindre seul. Il reste à ajouter celui de la demi-boule.'], [2 * a ** 3 / 3, 'C\'est le volume de la demi-boule seule. Il reste à ajouter celui du cylindre.'], [a * a * b + 2 * a * a, 'As-tu pris une aire pour la demi-boule ? On demande un volume, et il contient $R^3$.'], [a * a * b + 2 * a, `Pour la demi-boule : ${CUBE}`], [J * P, 'On demande seulement le nombre $n$ placé devant $\\pi$. Ne multiplie pas par $\\pi$.']]);
        case 'Problème type brevet : balles dans un tube': {
          const r = b / 2, T = P * r * r * a * b, B = 4 / 3 * P * r ** 3;
          return prevues(J, [[T, 'C\'est le volume du tube entier. Il reste à enlever celui des balles.'], [a * B, 'C\'est le volume des balles. On demande celui de l\'air qui reste dans le tube.'], [T - B, 'As-tu enlevé une seule balle ? Le tube en contient plusieurs.'], [J / P, 'As-tu oublié $\\pi$ dans les deux volumes ?'], [P * r * r * b - B, 'As-tu compté la hauteur d\'une seule balle ? Le tube est plus haut que cela.'], [8 * J, 'Vérifie le rayon : l\'énoncé donne le diamètre des balles.']]);
        }
        case 'Problème type brevet : peindre un dôme': {
          const S = 2 * P * a * a;
          return prevues(J, [[Math.floor(S / b), 'Avec ce nombre de pots, il manquerait un peu de peinture. Dans quel sens faut-il arrondir ici ?'], [Math.ceil(2 * S / b), 'As-tu peint une sphère entière ? Le toit est une **demi**-sphère.'], [2 * S / b, 'As-tu peint une sphère entière ? Le toit est une **demi**-sphère.'], [S / b, 'On achète un nombre entier de pots. Dans quel sens faut-il arrondir ici ?'], [S, 'C\'est l\'aire à peindre, en m². Il reste à trouver le nombre de pots.'], [Math.ceil(S / 2 / b), 'As-tu pris l\'aire d\'un disque ? Celle d\'une demi-sphère de même rayon est plus grande.']]);
        }
        // pavé droit
        case 'Coordonnées d\'un sommet d\'un pavé droit': return [{ a: '(5;4;0)', m: 'L\'ordre des coordonnées est : abscisse, ordonnée, altitude. Où se lit l\'altitude ?' }, { a: '(4;0;5)', m: 'La première coordonnée se lit le long de $(AB)$, la dernière le long de $(AE)$. As-tu inversé ?' }, { a: '(0;5;4)', m: 'La première coordonnée se lit le long de $(AB)$. Avance-t-on le long de $(AD)$ pour aller en $F$ ?' }, { a: '(5;8;4)', m: 'Ce sont les coordonnées du sommet $G$. Pour aller en $F$, avance-t-on le long de $(AD)$ ?' }, { a: '(5;0;0)', m: 'Ce sont les coordonnées de $B$. Le point $F$ est au-dessus : quelle est son altitude ?' }];
        case 'Milieu d\'une arête d\'un pavé droit': return [{ a: '(8;6;10)', m: 'Ce sont les coordonnées de $G$. À quelle hauteur est le milieu de $[CG]$ ?' }, { a: '(8;6;0)', m: 'Ce sont les coordonnées de $C$. À quelle hauteur est le milieu de $[CG]$ ?' }, { a: '(4;3;5)', m: 'C\'est le centre du pavé, milieu de $[AG]$. Ici, on demande le milieu de l\'arête $[CG]$.' }, { a: '(6;8;5)', m: 'L\'abscisse se lit le long de $(AB)$, l\'ordonnée le long de $(AD)$. As-tu échangé les deux ?' }];
        // travaux d'élèves
        case 'Corriger l\'erreur : volume d\'une boule': {
          const r = Math.cbrt(3 * J / 4);
          return prevues(J, [[o.nombres(s.split('Ce travail')[0].replace(/cm\S*/g, '')).pop(), 'C\'est le résultat de l\'énoncé, et il est faux. Cherche d\'abord quelle ligne contient l\'erreur, puis refais les calculs.'], [32 * r ** 3 / 3, 'Vérifie le rayon utilisé : l\'énoncé donne le diamètre de la boule.'], [4 * r, CUBE], [r ** 3, 'C\'est le cube du rayon. Il reste à multiplier par $\\dfrac{4}{3}$.'], [4 * r * r, 'As-tu utilisé la formule de l\'aire ? On demande un volume, et il contient $R^3$.'], [J * P, 'On demande seulement le nombre $k$ placé devant $\\pi$. Ne multiplie pas par $\\pi$.']]);
        }
        case 'Trouver l\'erreur : volume d\'une boule': return [{ a: /\d/, m: 'Vérifie cette ligne à part : son calcul est-il faux, ou reprend-elle seulement un résultat faux trouvé plus haut ?' }];
        default: return [];
      }
    },

    familles_G4() {
      return {
        1: [
          () => { // comparer des distances au centre avec le rayon
            const quoi = rnd(0, 2), dia = rnd(0, 2) > 0, but = pick([[2, 3, 4, 4], [1, 2, 3], [1, 2, 3, 4]][quoi]), R = rnd(5, 17) / 2, D = 2 * R, noms = pick(['EFGKM', 'KMNPT', 'FKMPT', 'EGNPT']).split('');
            const compte = (d, f) => d.filter(f).length, bon = (d, r) => compte(d, quoi ? (quoi === 1 ? (x) => x === r : (x) => x > r) : (x) => x <= r);
            const d = cherche(() => {
              const s = rnd(quoi < 2 ? 1 : 0, quoi === 1 ? 3 : 2), i = rnd(0, 4 - s), tirage = (a, b, n) => tire(Array.from({ length: Math.max(0, b - a + 1) }, (_, k) => (a + k) / 2), n);
              return melange([...Array(s).fill(R), ...tirage(1, D - 1, i), ...tirage(D + 1, 2 * D + 2, 5 - s - i)]);
            }, (d) => d.length === 5 && bon(d, R) === but && d.some((x) => x > R && x <= D) && (quoi !== 2 || d.includes(R) || rnd(0, 3) === 0) && (!dia || bon(d, R) !== bon(d, D)));
            const mot = ['dans la boule', 'sur la sphère', 'à l\'extérieur de la boule'][quoi], place = (x) => (x === R ? 'sur la sphère' : x < R ? 'à l\'intérieur' : 'à l\'extérieur'), n = bon(d, R);
            return exo({
              title: 'Dans la boule, sur la sphère ou dehors ?', skill: 'Comparer une distance au centre avec le rayon',
              statement: `Une boule de centre $O$ a un ${dia ? '**diamètre**' : '**rayon**'} de $${nb(dia ? D : R)}$ cm. On a mesuré la distance de cinq points au centre $O$.${tableau([['Point', ...noms.map((x) => `$${x}$`)], ['Distance (cm)', ...d.map((x) => `$${nb(x)}$`)]])}Combien de ces points sont **${mot}** ?`, answer: String(n),
              hint1: `Quel est le rayon de la boule ? Compare ensuite chaque distance à ce rayon.${quoi ? '' : ' La boule contient-elle sa surface ?'}`,
              hint2: `Le rayon mesure $${nb(R)}$ cm. ${quoi === 1 ? 'Un point est sur la sphère si sa distance à $O$ est égale au rayon.' : quoi ? 'Un point est à l\'extérieur si sa distance à $O$ est plus grande que le rayon.' : 'Un point est dans la boule si sa distance à $O$ est inférieure ou égale au rayon.'}`,
              solution: `${dia ? `Le rayon de la boule est $${nb(D)} \\div 2 = ${nb(R)}$ cm.` : `Le rayon de la boule est $${nb(R)}$ cm.`} On compare chaque distance à ce rayon.${tableau([['Point', 'Distance à $O$', 'Position'], ...noms.map((x, i) => [`$${x}$`, `$${nb(d[i])}$ cm`, place(d[i])])])}${['La boule contient la sphère et tout l\'intérieur.', 'La sphère est la surface : la distance doit être égale au rayon.', 'Un point de la sphère appartient encore à la boule : il n\'est pas à l\'extérieur.'][quoi]}\n\nIl y a donc **${n}** ${pl(n, 'point')} ${mot}.`,
              fautes: prevues(n, [
                ...(dia ? [[bon(d, D), 'Vérifie le nombre auquel tu compares les distances. L\'énoncé donne-t-il le rayon ou le diamètre ?']] : []),
                ...(quoi === 0 ? [[compte(d, (x) => x < R), 'As-tu pensé aux points dont la distance est exactement égale au rayon ? La boule contient-elle sa surface ?'], [compte(d, (x) => x === R), 'As-tu compté seulement les points de la sphère ? La boule contient aussi l\'intérieur.']]
                  : quoi === 1 ? [[compte(d, (x) => x <= R), 'As-tu compté les points de la boule ? La sphère n\'est que la surface : quelle doit être la distance à $O$ ?'], [compte(d, (x) => x < R), 'As-tu compté les points intérieurs ? La sphère n\'est que la surface : quelle doit être la distance à $O$ ?']]
                    : [[compte(d, (x) => x >= R), 'As-tu compté un point dont la distance est égale au rayon ? Il est sur la sphère, donc encore dans la boule.'], [compte(d, (x) => x <= R), 'As-tu compté les points de la boule ? On demande ceux qui n\'y sont pas.']])
              ])
            });
          },
          () => { // aire, volume, longueur ou disque
            const [k, a, b, f] = pick(SUJETS), R = rnd(2 * a, 2 * b, [6]) / 2, dia = rnd(0, 2) > 0, autres = melange([0, 1, 2, 3].filter((j) => j !== k)), [calcul, , quoi, u, v] = CALCULS[k];
            const x = v(R), D = `Regarde bien : l'énoncé donne-t-il le rayon ou le diamètre ? Et quel nombre faut-il dans la formule ?`;
            return qcm({
              title: 'Quel calcul pour quelle question ?', skill: 'Distinguer l\'aire d\'une sphère et le volume d\'une boule',
              statement: `${f(`de ${dia ? 'diamètre' : 'rayon'} $${nb(dia ? 2 * R : R)}$ cm`)}\n\nQuel calcul répond à cette question ?\n\n*Rappel : l'aire d'une sphère de rayon $R$ est $4 \\times \\pi \\times R^2$.*`,
              bon: calcul(R), faux: [...(dia ? [[calcul(2 * R), D]] : []), ...autres.map((j) => [CALCULS[j][0](R), CALCULS[j][1]])],
              hint1: 'Cherche-t-on une longueur, une aire ou un volume ? Demande-toi dans quelle unité serait la réponse.', hint2: `On cherche ${quoi}, en ${u}. ${dia ? `Le rayon est la moitié de $${nb(2 * R)}$ cm.` : `Le rayon est $${nb(R)}$ cm.`}`,
              solution: `On cherche ${quoi}. La réponse est donc en ${u}.\n\n${dia ? `Le rayon est $${nb(2 * R)} \\div 2 = ${nb(R)}$ cm.` : `Le rayon est $${nb(R)}$ cm.`}${G.atelierSolides.boule({ r: `${txt(R)} cm` })}Le calcul est ${calcul(R)}. On trouve environ $${nb(Math.round(x))}$ ${u}.`
            });
          },
          () => { // les quatre positions d'un plan et d'une sphère
            const cas = pick([0, 1, 1, 2, 3, 3]), dia = rnd(0, 3) > 0, R = rnd(6, 20) / 2, d = [0, () => rnd(2, 2 * R - 1) / 2, R, () => (dia ? rnd(2 * R + 1, 4 * R - 1) / 2 : R + rnd(1, 8) / 2)][cas], h = typeof d === 'function' ? d() : d;
            const CHOIX = ['Un grand cercle, de même rayon que la sphère', 'Un cercle plus petit qu\'un grand cercle', 'Un seul point', 'Rien : le plan ne touche pas la sphère'];
            const M = [
              'Un grand cercle a pour centre $O$. Le plan passe-t-il par $O$ ?',
              cas ? 'Compare la distance du plan au centre avec le **rayon** de la sphère, pas avec son diamètre.' : 'Le plan passe par $O$ : à quelle distance de $O$ sont les points du cercle obtenu ?',
              'Le plan ne touche la sphère qu\'en un seul point si sa distance au centre est exactement égale au rayon. Est-ce le cas ?',
              'Le plan ne rencontre pas la sphère si sa distance au centre est plus grande que le rayon. Est-ce le cas ?'
            ];
            const u = 56 / Math.max(R, h), r = R * u, y = -h * u, w = Math.sqrt(Math.max(0, r * r - y * y));
            const figure = fig(`Sphère de centre O vue de profil : un cercle de rayon ${txt(R)} cm. Le plan est une ligne horizontale${h ? `, à ${txt(h)} cm au-dessus de O` : ' qui passe par O'}.`,
              cercle(0, 0, r, { fond: C.bleu, f: 0.1 }) + L(-92, y, 92, y, { c: C.gris }) + (w ? L(-w, y, w, y, { c: C.rouge, w: 3.4 }) : '') + (h ? L(0, 0, 0, y, { c: C.bleu }) + T(cas === 1 && h * u < 26 ? 36 : 8, y / 2 + 5, `${txt(h)} cm`, Object.assign({ a: 'start', c: C.bleu }, GRAS)) : '') + point([0, 0]) + T(-10, 15, 'O', GRAS) + (cas === 2 ? point([0, y], C.rouge) : '') + T(96, y + 5, 'plan', { a: 'start', t: 13 }));
            return qcm({
              title: 'Le plan coupe-t-il la sphère ?', skill: 'Reconnaître la section d\'une sphère par un plan',
              statement: `Une sphère de centre $O$ a un ${dia ? 'diamètre' : 'rayon'} de $${nb(dia ? 2 * R : R)}$ cm. Un plan passe ${h ? `à $${nb(h)}$ cm de $O$` : 'par $O$'}.\n\nQuelle est la section de la sphère par ce plan ?`,
              bon: CHOIX[cas], faux: [0, 1, 2, 3].filter((j) => j !== cas).map((j) => [CHOIX[j], M[j]]),
              hint1: 'Compare la distance entre le plan et le centre $O$ avec le rayon de la sphère.', hint2: `Le rayon mesure $${nb(R)}$ cm. ${h ? `Le plan est à $${nb(h)}$ cm de $O$ : est-ce plus, moins ou autant ?` : 'Le plan passe par $O$ : la distance est nulle.'}`,
              solution: `${dia ? `Le rayon de la sphère est $${nb(2 * R)} \\div 2 = ${nb(R)}$ cm.` : `Le rayon de la sphère est $${nb(R)}$ cm.`} ${cas === 2 ? 'Le plan est exactement à cette distance du centre.' : h ? `Le plan est à $${nb(h)}$ cm du centre, et $${nb(h)} ${cas === 1 ? '<' : '>'} ${nb(R)}$.` : 'Le plan passe par le centre.'}${figure}${['La section est un **grand cercle**, de même rayon que la sphère.', 'Le plan coupe la sphère : la section est un **cercle plus petit** qu\'un grand cercle.', 'Le plan est tangent à la sphère : il la touche en **un seul point**.', 'Tous les points du plan sont trop loin du centre : la section est **vide**.'][cas]}`
            });
          },
          () => { // des coordonnées au point, sur un globe quadrillé
            const pas = pick([20, 20, 30]), [i, j] = cherche(() => [rnd(1, 60 / pas), rnd(1, 60 / pas)], ([i, j]) => i !== j), [s, e] = [pick([1, -1]), pick([1, -1])], l0 = pick([-8, 0, 8]);
            const bon = [s * i, e * j], faux = [[s * j, e * i], ...melange([[-s * i, e * j], [s * i, -e * j], [s * j, -e * i], [-s * i, -e * j]]).slice(0, 2)], lettres = tire(['F', 'G', 'K', 'M', 'P', 'R', 'T', 'V'], 4), points = [bon, ...faux];
            const { P, parallele, meridien } = globe(112, 10, l0), F = { c: C.gris, w: 0.9 }, X = { w: 2.6 }, bouts = [P(-75, 0), P(0, l0 - 90)], lignes = Array.from({ length: Math.ceil(90 / pas) - 1 }, (_, k) => (k + 1) * pas);
            const rang = (n, u, v) => `${Math.abs(n)} ${pl(n, 'ligne')} ${n > 0 ? u : v}`, ou = ([p, l]) => `${rang(p, 'au-dessus de l\'équateur', 'au-dessous de l\'équateur')} et ${rang(l, 'à droite du méridien de Greenwich', 'à gauche du méridien de Greenwich')}`;
            const ordre = points.map((_, k) => k).sort((a, b) => (lettres[a] < lettres[b] ? -1 : 1));
            const figure = fig(`Globe vu de face, lignes tracées tous les ${pas} degrés. ${ordre.map((k) => `Point ${lettres[k]} : ${ou(points[k])}`).join('. ')}.`,
              cercle(0, 0, 112, { fond: C.bleu, f: 0.05 }) + lignes.map((p) => parallele(p, F) + parallele(-p, F)).join('') + lignes.map((l) => meridien(l, F) + meridien(-l, F)).join('') + parallele(0, X) + meridien(0, X)
              + points.map(([p, l], k) => { const Q = P(p * pas, l * pas); return point(Q, C.rouge) + T(Q[0] + 11, Q[1] - 6, lettres[k], Object.assign({ c: C.rouge }, GRAS)); }).join('') + T(bouts[1][0] - 5, bouts[1][1] + 5, 'équateur', { a: 'end', t: 13 }) + T(bouts[0][0], 130, 'Greenwich', { t: 13 }));
            const N = ([p, l]) => `${p > 0 ? 'au Nord' : 'au Sud'} et ${l > 0 ? 'à l\'Est' : 'à l\'Ouest'}`, cible = lieu([bon[0] * pas, bon[1] * pas]);
            const dit = ([p, l]) => (Math.abs(p) === j ? 'As-tu échangé la latitude et la longitude ? La première coordonnée se compte à partir de l\'équateur.' : p !== bon[0] && l !== bon[1] ? 'Les deux nombres conviennent, pas les directions. Que veulent dire les lettres N, S, E et O ?'
              : p !== bon[0] ? 'Vérifie la latitude : de quel côté de l\'équateur faut-il aller ?' : 'Vérifie la longitude : de quel côté du méridien de Greenwich faut-il aller ?');
            return qcm({
              title: 'Retrouver un point sur le globe', skill: 'Repérer un point avec sa latitude et sa longitude',
              statement: `Sur ce globe, les parallèles et les méridiens sont tracés tous les $${pas}$ degrés. L'équateur et le méridien de Greenwich sont en trait épais.${figure}Quel point a pour coordonnées ${cible} ?`,
              bon: `Le point $${lettres[0]}$`, faux: faux.map((f, k) => [`Le point $${lettres[k + 1]}$`, dit(f)]),
              hint1: 'La première coordonnée est la latitude : elle se compte à partir de l\'équateur. La seconde est la longitude.', hint2: `Pour la latitude, $${i * pas} \\div ${pas} = ${i}$ : on compte $${i}$ ${pl(i, 'ligne')} à partir de l'équateur. Fais de même pour la longitude.`,
              solution: `Le point cherché est ${N(bon)}.\n\n• Latitude ${la(bon[0] * pas)} : on part de l'équateur et on compte $${i * pas} \\div ${pas} = ${i}$ ${pl(i, 'ligne')} vers le ${s > 0 ? 'haut' : 'bas'}.\n• Longitude ${lo(bon[1] * pas)} : on part du méridien de Greenwich et on compte $${j * pas} \\div ${pas} = ${j}$ ${pl(j, 'ligne')} vers la ${e > 0 ? 'droite' : 'gauche'}.\n\nOn arrive au point **$${lettres[0]}$**.`
            });
          }
        ],
        2: [
          () => { // ordre de grandeur : la boule et sa boîte cubique
            const [quoi, a, b] = pick([['une boule de Noël', 7, 12], ['un globe terrestre', 20, 40], ['un ballon de handball', 16, 19], ['une boule de bowling', 21, 22], ['une grosse orange', 8, 10], ['un melon bien rond', 12, 18]]), c = rnd(a, b), R = c / 2, cube = c ** 3, V = Math.PI * cube / 6;
            const choix = (x) => `Environ $${nb(Math.round(x))}$ cm³`, boite = `$${nb(cube)}$ cm³`;
            return qcm({
              title: 'Un seul volume est possible', skill: 'Contrôler l\'ordre de grandeur d\'un volume',
              statement: `Une boîte cubique de $${c}$ cm de côté contient ${quoi}, qui touche ses six faces.\n\nUn seul de ces volumes peut être celui de la boule. Lequel ?`,
              bon: choix(V), faux: melange([
                [choix(8 * V), `C'est plus que le volume de la boîte entière, ${boite}. As-tu calculé avec le rayon ?`],
                [choix(cube), 'C\'est le volume de la boîte entière. Or la boule laisse du vide dans les huit coins.'],
                [choix(Math.PI * c * c), `La boîte a un volume de ${boite} : ta réponse n'en atteint pas la moitié. As-tu utilisé la formule d'une aire ?`],
                [choix(0.75 * V), `La boîte a un volume de ${boite} : ta réponse n'en atteint pas la moitié. As-tu oublié un nombre dans la formule ?`]
              ]),
              hint1: 'Calcule d\'abord le volume de la boîte. La boule peut-elle être plus grande que sa boîte ?', hint2: `Le volume de la boîte est $${c}^3 = ${nb(cube)}$ cm³. Le rayon de la boule est $${c} \\div 2 = ${nb(R)}$ cm : utilise la formule du volume d'une boule.`,
              solution: `Le volume de la boîte est $${c}^3 = ${nb(cube)}$ cm³. La boule est plus petite que sa boîte.\n\nLe rayon de la boule est $${c} \\div 2 = ${nb(R)}$ cm.${fig(`Boîte vue de face : un carré de ${c} cm de côté. Un cercle de rayon ${txt(R)} cm touche ses quatre côtés.`, rect(-60, -60, 120, 120) + cercle(0, 0, 60, { fond: C.bleu, f: 0.12 }) + L(0, 0, 60, 0, { c: C.rouge }) + T(31, -7, `${txt(R)} cm`, { c: C.rouge, h: 1 }) + point([0, 0]) + T(0, 78, `${c} cm`))}Son volume est donc :\n\n$$\\frac{4}{3} \\times \\pi \\times ${nb(R)}^3 \\approx ${nb(Math.round(V))}$$\n\nLa boule a un volume d'environ **$${nb(Math.round(V))}$ cm³**. Elle occupe un peu plus de la moitié de la boîte, et c'est toujours le cas.`
            });
          },
          () => { // 15 degrés de longitude pour une heure
            const [[A, a], [B, b], t] = cherche(() => [pick(VILLES), pick(VILLES), rnd(1, 22)], ([[, a], [, b], t]) => { const d = (b - a) / 15; return Math.abs(d) > 1 && Math.abs(d) < 12 && t + d > 0 && t + d < 24 && t !== -2 * d; });
            const d = (b - a) / 15, n = t + d, s = Math.sign(d), m = a * b > 0, [g, h] = [Math.max(Math.abs(a), Math.abs(b)), Math.min(Math.abs(a), Math.abs(b))], e = Math.abs(b - a), autre = (m ? g + h : g - h) / 15, heures = (x) => (x > 0 && x < 24 ? x : NaN);
            const ECART = 'As-tu bien calculé l\'écart ? Regarde de quel côté du méridien de Greenwich se trouve chacune des deux villes.';
            return exo({
              title: 'L\'heure au Soleil', skill: 'Relier un écart de longitude et un écart d\'heure',
              statement: `À ${A} (longitude ${lo(a)}), il est $${t}$ h à l'heure du Soleil. Quelle heure est-il au même instant, à l'heure du Soleil, à ${B} (longitude ${lo(b)}) ?\n\n*La Terre fait un tour en $24$ heures. Écrire seulement le nombre d'heures.*`, answer: String(n),
              hint1: 'De combien de degrés la Terre tourne-t-elle en une heure ? Cherche ensuite l\'écart entre les deux longitudes.', hint2: `La Terre tourne de $360 \\div 24 = 15$ degrés en une heure. L'écart de longitude est $${g} ${m ? '-' : '+'} ${h} = ${e}$ degrés. ${B} est-elle plus à l'Est ou plus à l'Ouest ?`,
              solution: `**Écart de longitude.** Les deux villes sont ${m ? 'du même côté' : 'de part et d\'autre'} du méridien de Greenwich : on ${m ? 'soustrait' : 'ajoute'}, $${g} ${m ? '-' : '+'} ${h} = ${e}$ degrés.\n\n**Écart d'heure.** En une heure, la Terre tourne de $360 \\div 24 = 15$ degrés. Et $${e} \\div 15 = ${Math.abs(d)}$ : l'écart est de $${Math.abs(d)}$ heures.\n\n**Sens.** ${B} est plus à l'${s > 0 ? 'Est' : 'Ouest'} : il y est plus ${s > 0 ? 'tard' : 'tôt'}. $${t} ${s > 0 ? '+' : '-'} ${Math.abs(d)} = ${n}$ : il y est **${n} h**.`,
              fautes: prevues(n, [
                [heures(t - d), 'Vérifie le sens : le Soleil se lève d\'abord à l\'Est. Laquelle des deux villes est le plus à l\'Est ?'],
                [heures(t + s * autre), ECART], [heures(t - s * autre), 'Vérifie l\'écart : de quel côté de Greenwich est chaque ville ? Vérifie aussi le sens : où est-il le plus tard ?'],
                [Math.abs(d), 'C\'est un écart, en heures. On demande l\'heure qu\'il est.'], [t, 'Les deux villes n\'ont pas la même longitude : l\'heure au Soleil ne peut pas y être la même.']
              ])
            });
          },
          () => { // deux déplacements, au moins une ligne d'origine traversée
            const [p, l, dp, dl] = cherche(() => [rnd(-9, 9, [0]), rnd(-12, 12, [0]), rnd(-11, 11, [0]), rnd(-13, 13, [0])].map((x) => 5 * x), ([p, l, u, v]) => Math.min(...[u, v, p, p + u, 2 * l, 2 * (l + v)].map(Math.abs)) > 10 && (p * (p + u) < 0 || l * (l + v) < 0) && Math.abs(p + u) < 65 && Math.abs(l + v) < 85 && Math.abs(p - u) < 90);
            const P = p + dp, Q = l + dl, NS = dp > 0 ? 'le Nord' : 'le Sud', EO = dl > 0 ? 'l\'Est' : 'l\'Ouest';
            const etape = (x, dx, ligne, de, ecrit, v) => { const y = x + dx, [u, w] = [Math.abs(x), Math.abs(dx)]; return x * y < 0 ? `on part de ${ecrit(x)} vers ${v}. Après $${u}$ degrés, on atteint ${ligne}. Il reste $${w} - ${u} = ${w - u}$ degrés : **${ecrit(y)}**.` : x * dx > 0 ? `on part de ${ecrit(x)} vers ${v}, en s'éloignant ${de} : $${u} + ${w} = ${u + w}$, donc **${ecrit(y)}**.` : `on part de ${ecrit(x)} vers ${v}, en se rapprochant ${de} : $${u} - ${w} = ${u - w}$, donc **${ecrit(y)}**.`; };
            const LAT = 'Vérifie la latitude : l\'avion traverse-t-il l\'équateur ? De quel côté est-il à la fin ?', LON = 'Vérifie la longitude : l\'avion traverse-t-il le méridien de Greenwich ? De quel côté est-il à la fin ?';
            const k = 1.35, X = (x) => k * x, Y = (y) => -k * y, [x0, x1] = [Math.min(l, Q, 0) - 14, Math.max(l, Q, 0) + 14], [y0, y1] = [Math.min(p, P, 0) - 12, Math.max(p, P, 0) + 16], D = [X(l), Y(p)], E = [X(l), Y(P)], A = [X(Q), Y(P)], bout = Q * dl > 0;
            const figure = fig(`Trajet de l'avion : du départ ${lieu([p, l])} à l'arrivée ${lieu([P, Q])}, d'abord vers ${NS}, puis vers ${EO}.`,
              L(X(x0), 0, X(x1), 0, { w: 1.6 }) + L(0, Y(y0), 0, Y(y1), { w: 1.6 }) + fleche(D, E, { c: C.bleu, w: 2.6 }) + fleche(E, A, { c: C.rouge, w: 2.6 }) + point(D) + point(A)
              + T(X(x1) + 5, 5, 'équateur', { a: 'start', t: 13 }) + T(0, Y(y1) - 7, 'Greenwich', { t: 13 }) + T(D[0] + 9 * Math.sign(l), D[1] + 5, 'départ', Object.assign({ t: 13, a: l > 0 ? 'start' : 'end' }, GRAS)) + T(A[0] + (bout ? 9 * Math.sign(Q) : 0), A[1] + (bout ? 5 : dp > 0 ? -10 : 19), 'arrivée', Object.assign({ t: 13, a: Q > 0 ? 'start' : 'end' }, GRAS)));
            return qcm({
              title: 'Se déplacer sur le globe', skill: 'Calculer de nouvelles coordonnées après un déplacement',
              statement: `Un avion part du point ${lieu([p, l])}. Il vole d'abord droit vers ${NS} : sa latitude change de $${Math.abs(dp)}$ degrés. Il vole ensuite droit vers ${EO} : sa longitude change de $${Math.abs(dl)}$ degrés.\n\nQuelles sont les coordonnées du point d'arrivée ?`,
              bon: lieu([P, Q]), faux: melange([[lieu([-P, Q]), LAT], [lieu([P, -Q]), LON], [lieu([p - dp, Q]), `Vérifie la latitude : en allant vers ${NS}, l'avion se rapproche-t-il d'abord de l'équateur ?`], [lieu([P, l - dl]), `Vérifie la longitude : en allant vers ${EO}, l'avion se rapproche-t-il d'abord du méridien de Greenwich ?`], [lieu([-P, -Q]), 'Vérifie les deux lettres : suis le trajet degré par degré à partir du départ. Quelles lignes traverse-t-il ?']]),
              hint1: 'Traite séparément la latitude et la longitude. L\'avion traverse-t-il l\'équateur ? Et le méridien de Greenwich ?', hint2: `Au départ, la latitude est ${la(p)}. En allant vers ${NS}, l'avion ${p * dp > 0 ? 's\'éloigne' : 'se rapproche'} de l'équateur : ${p * P < 0 ? `il l'atteint après $${Math.abs(p)}$ degrés, puis il continue` : `il ${p * dp > 0 ? 'faut ajouter' : 'faut soustraire'} $${Math.abs(dp)}$ degrés`}.`,
              solution: `On suit le trajet coordonnée par coordonnée.\n\n• Latitude : ${etape(p, dp, 'l\'équateur', 'de l\'équateur', la, NS)}\n• Longitude : ${etape(l, dl, 'le méridien de Greenwich', 'du méridien de Greenwich', lo, EO)}${figure}L'avion arrive au point **${lieu([P, Q])}**.`
            });
          }
        ],
        3: [
          () => { // le volume total ne change pas : on trouve le rayon par essais
            const mode = pick([0, 0, 1, 2]), cube = (x) => Math.round(x ** 3 * 1000) / 1000, somme = (l) => l.reduce((s, x) => s + x, 0);
            const [enonce, R, lignes, erreurs, dit] = mode === 0 ? (() => {
              const l = melange(pick([[3, 4, 5], [1, 6, 8], [6, 8, 10], [2, 12, 16], [9, 12, 15], [7, 14, 17]])), R = Math.round(Math.cbrt(somme(l.map(cube)))), u = R > 9 ? 'mm' : 'cm';
              return [`On fait fondre trois ${u === 'mm' ? 'billes d\'étain' : pick(['boules de cire', 'boules de chocolat', 'boules de savon'])}, de rayons $${l[0]}$ ${u}, $${l[1]}$ ${u} et $${l[2]}$ ${u}, pour couler une seule boule. Rien n'est perdu.\n\nQuel est le rayon, en ${u}, de la nouvelle boule ?`, R,
                `Chaque volume contient le même nombre $\\dfrac{4}{3} \\times \\pi$. On ajoute donc les cubes des rayons :\n\n$$\\begin{aligned} R^3 &= ${l.map((x) => `${x}^3`).join(' + ')} \\\\ &= ${l.map((x) => nb(cube(x))).join(' + ')} = ${nb(cube(R))} \\end{aligned}$$`,
                [[somme(l), 'As-tu ajouté les rayons ? Ce sont les **volumes** qui s\'ajoutent. Trois boules côte à côte seraient bien plus longues qu\'une seule boule fondue.'], [Math.round(Math.sqrt(somme(l.map((x) => x * x))) * 100) / 100, 'As-tu ajouté les carrés des rayons ? Un volume contient $R^3$, pas $R^2$.'], [somme(l) / 3, 'La nouvelle boule contient toute la matière des trois autres : son rayon dépasse celui de la plus grosse.']],
                `Écris l'égalité des volumes, puis divise tout par $\\dfrac{4}{3} \\times \\pi$ : $R^3 = ${l.map((x) => `${x}^3`).join(' + ')}$. Cherche ensuite $R$ par essais.`, u];
            })() : mode === 1 ? (() => {
              const k = pick([2, 3, 4]), n = k ** 3, r = pick(k > 2 ? [1, 1.5, 2, 3] : [1.5, 2, 2.5, 3, 4]), R = k * r;
              return [`On fait fondre $${n}$ ${pick(['boules de cire identiques', 'boules de chocolat identiques', 'boules de savon identiques'])}, de rayon $${nb(r)}$ cm, pour couler une seule boule. Rien n'est perdu.\n\nQuel est le rayon, en cm, de cette boule ?`, R,
                `Chaque volume contient le même nombre $\\dfrac{4}{3} \\times \\pi$. Donc :\n\n$$R^3 = ${n} \\times ${nb(r)}^3 = ${nb(cube(R))}$$`,
                [[n * r, `As-tu multiplié le rayon par $${n}$ ? C'est le **volume** qui est $${n}$ fois plus grand. Que devient un volume quand on double le rayon ?`], [Math.round(Math.sqrt(n) * r * 100) / 100, 'Un volume contient $R^3$, pas $R^2$. Par quel nombre faut-il multiplier le rayon ?'], [k, 'C\'est le nombre par lequel le rayon est multiplié. Il reste à calculer le rayon.']],
                `Le volume de la grosse boule est $${n}$ fois celui d'une boule de départ, donc $R^3 = ${n} \\times ${nb(r)}^3$. Cherche $R$ par essais.`, 'cm'];
            })() : (() => {
              const [a, h, R] = pick([[2, 9, 3], [1.5, 16, 3], [1, 36, 3], [4, 18, 6], [8, 4.5, 6], [3, 32, 6], [1, 4.5, 1.5], [3, 13.5, 4.5], [6, 27, 9]]);
              return [`On fait fondre une bougie en forme de cylindre, de rayon $${nb(a)}$ cm et de hauteur $${nb(h)}$ cm, pour couler une boule. Rien n'est perdu.\n\nQuel est le rayon, en cm, de cette boule ?`, R,
                `Le volume du cylindre est $\\pi \\times ${nb(a)}^2 \\times ${nb(h)} = ${nb(a * a * h)}\\pi$ cm³. C'est aussi celui de la boule :\n\n$$\\begin{aligned} \\frac{4}{3} \\times \\pi \\times R^3 &= ${nb(a * a * h)}\\pi \\\\ R^3 &= ${nb(a * a * h)} \\times \\frac{3}{4} = ${nb(cube(R))} \\end{aligned}$$`,
                [[a, 'C\'est le rayon du cylindre. Compare plutôt les deux volumes.'], [h, 'C\'est la hauteur du cylindre. Compare plutôt les deux volumes.'], [h / 2, 'Une boule aussi haute que le cylindre n\'a pas forcément le même volume. Écris l\'égalité des deux volumes.'], [Math.round(Math.cbrt(a * a * h) * 100) / 100, 'As-tu tenu compte du nombre $\\dfrac{4}{3}$ dans le volume de la boule ?']],
                `Le volume du cylindre est $\\pi \\times ${nb(a)}^2 \\times ${nb(h)} = ${nb(a * a * h)}\\pi$ cm³. Écris qu'il est égal à $\\dfrac{4}{3} \\times \\pi \\times R^3$, puis cherche $R$ par essais.`, 'cm'];
            })();
            const bas = Number.isInteger(R) ? R - 1 : Math.floor(R);
            return exo({
              title: 'Refondre en une seule boule', skill: 'Retrouver un rayon d\'après un volume', statement: enonce, answer: String(R).replace('.', ','),
              hint1: 'Quand on fait fondre un solide, sa forme change. Quelle grandeur ne change pas ?', hint2: dit,
              solution: `Le volume total ne change pas. On note $R$ le rayon de la nouvelle boule.\n\n${lignes}\n\nOn cherche $R$ par essais : ${bas > 0 ? `$${nb(bas)}^3 = ${nb(cube(bas))}$, c'est trop petit, et ` : ''}$${nb(R)}^3 = ${nb(cube(R))}$.\n\nLe rayon de la nouvelle boule est **$${nb(R)}$ ${mode ? 'cm' : R > 9 ? 'mm' : 'cm'}**.`,
              fautes: prevues(R, [...erreurs, [cube(R), 'C\'est $R^3$, pas $R$. Cherche par essais le nombre dont le cube vaut ce résultat.'], [Math.round(cube(R) / 3 * 100) / 100, '$R^3$ veut dire $R \\times R \\times R$, et non $3 \\times R$. Cherche $R$ par essais.']])
            });
          },
          () => { // aquarium vu en coupe : Pythagore, puis ajouter ou soustraire le rayon
            const [d, r, R] = cherche(() => { const [a, b, c] = pick([[8, 15, 17], [12, 16, 20], [15, 20, 25], [7, 24, 25], [10, 10.5, 14.5], [6, 17.5, 18.5], [7.5, 10, 12.5], [4.5, 20, 20.5]]); return pick([[a, b, c], [b, a, c]]); }, ([d, , R]) => R - d > 1.9), haut = rnd(0, 1), h = haut ? R + d : R - d, fond = rnd(0, 1), QUOI = haut ? 'plus' : 'moins';
            const u = 70 / R, y = haut ? -d * u : d * u, w = r * u, arc = suite(36, (t) => { const m = Math.asin(y / 70), s = m + (Math.PI - 2 * m) * t; return [70 * Math.cos(s), 70 * Math.sin(s)]; });
            const eau = polygone(arc, { fond: C.bleu, f: 0.25, w: 0 }) + ligne(suite(60, (t) => { const s = 0.17 - Math.PI / 2 + (2 * Math.PI - 0.34) * t; return [70 * Math.cos(s), 70 * Math.sin(s)]; })) + L(-w, y, w, y, { c: C.bleu, w: 2.4 }) + point([0, 0]) + T(-11, haut ? 16 : -6, 'O', GRAS);
            const coupe = (dit, plus) => fig(`Aquarium en forme de sphère de centre O, vu en coupe. L'eau le remplit à ${QUOI} de la moitié.${dit}`, eau + plus);
            const aide = coupe(` H est le centre de la surface de l'eau, M un point de son bord : OH = ${txt(d)} cm, HM = ${txt(r)} cm et OM = ${txt(R)} cm.`,
              L(0, 0, 0, y, { c: C.rouge }) + L(0, 0, w, y, { c: C.rouge }) + droit([0, y], [0, 0], [w, y]) + point([0, y]) + point([w, y]) + T(-11, y + (haut ? 16 : -6), 'H', GRAS) + T(w + 13, y + 5, 'M', GRAS));
            const tri = `$OHM$ est rectangle en $H$, donc d'après le théorème de Pythagore :\n\n`;
            return exo({
              title: 'La surface de l\'eau dans l\'aquarium', skill: 'Utiliser la section d\'une sphère dans un problème',
              statement: `Un aquarium a la forme d'une sphère de rayon $${nb(R)}$ cm, ouverte en haut. ${fond ? `La surface de l'eau est un disque de rayon $${nb(r)}$ cm. L'aquarium est rempli à **${QUOI}** de la moitié.` : `On y verse de l'eau. À l'endroit le plus profond, la hauteur d'eau est de $${nb(h)}$ cm.`}${coupe('', '')}${fond ? 'Quelle est la hauteur d\'eau, en cm, à l\'endroit le plus profond ?' : 'La surface de l\'eau est un disque. Quel est son rayon, en cm ?'}`,
              answer: String(fond ? h : r).replace('.', ','),
              hint1: 'Note $H$ le centre de la surface de l\'eau et $M$ un point de son bord. Que sait-on du triangle $OHM$ ?',
              hint2: fond ? `$OM = ${nb(R)}$ cm et $HM = ${nb(r)}$ cm : calcule $OH$ avec le théorème de Pythagore. Le fond est à $${nb(R)}$ cm sous $O$ : faut-il ajouter $OH$ ou le soustraire ?` : `Le fond est à $${nb(R)}$ cm sous $O$. L'écart entre $${nb(h)}$ et $${nb(R)}$ donne $OH$. Utilise ensuite le théorème de Pythagore.`,
              solution: `Soit $H$ le centre de la surface de l'eau et $M$ un point de son bord.${aide}${fond
                ? `${tri}$$\\begin{aligned} OH^2 &= ${nb(R)}^2 - ${nb(r)}^2 = ${nb(d * d)} \\\\ OH &= ${nb(d)} \\end{aligned}$$\n\nL'aquarium est rempli à ${QUOI} de la moitié : $H$ est ${haut ? 'au-dessus' : 'au-dessous'} de $O$. La hauteur d'eau est $${nb(R)} ${haut ? '+' : '-'} ${nb(d)} = ${nb(h)}$, donc **$${nb(h)}$ cm**.`
                : `Le fond est à $${nb(R)}$ cm sous $O$, donc $OH = ${haut ? `${nb(h)} - ${nb(R)}` : `${nb(R)} - ${nb(h)}`} = ${nb(d)}$ cm.\n\n${tri}$$\\begin{aligned} HM^2 &= ${nb(R)}^2 - ${nb(d)}^2 = ${nb(r * r)} \\\\ HM &= ${nb(r)} \\end{aligned}$$\n\nLe rayon de la surface de l'eau est **$${nb(r)}$ cm**.`}`,
              fautes: fond ? prevues(h, [
                [d, 'C\'est la distance entre le centre $O$ et la surface de l\'eau. La hauteur d\'eau se mesure depuis le fond.'], [haut ? R - d : R + d, 'Relis l\'énoncé : la surface de l\'eau est-elle au-dessus ou au-dessous du centre $O$ ?'],
                [d * d, 'C\'est $OH^2$. Il reste à trouver $OH$, puis la hauteur d\'eau.'], [R + r, 'As-tu ajouté deux longueurs qui ne sont pas sur la même droite ? Trace le triangle $OHM$.'], [Math.abs(R - r), 'As-tu soustrait deux longueurs qui ne sont pas sur la même droite ? Trace le triangle $OHM$.'], [Math.round(Math.hypot(R, r) * 100) / 100, 'L\'hypoténuse est $[OM]$, un rayon de la sphère : c\'est le plus grand côté du triangle.']
              ]) : prevues(r, [
                [r * r, 'C\'est $HM^2$, le carré du rayon cherché. Il reste une étape.'], [d, 'C\'est la distance entre le centre $O$ et la surface de l\'eau. Il reste à calculer le rayon du disque.'], [h, 'C\'est la hauteur d\'eau, donnée par l\'énoncé. On demande le rayon de la surface de l\'eau.'], ...(h < R ? [[Math.round(Math.sqrt(R * R - h * h) * 100) / 100, 'La hauteur d\'eau se mesure depuis le fond. Dans le triangle $OHM$, il faut la distance $OH$, depuis le centre.']] : []),
                [2 * r, 'C\'est le diamètre du disque. On demande son rayon.'], [Math.round(Math.hypot(R, d) * 100) / 100, 'L\'hypoténuse est $[OM]$, un rayon de la sphère : c\'est le plus grand côté du triangle.'], [Math.abs(R - d), 'As-tu soustrait deux longueurs qui ne sont pas sur la même droite ? Trace le triangle $OHM$.']
              ])
            });
          },
          () => { // ce qui reste constant sur un parallèle, sur un méridien
            const n = rnd(1, 4), p0 = rnd(3, 15), p = 5 * p0, l = 5 * rnd(3, 33, [p0]), a = 5 * rnd(2, 8), b = 5 * rnd(2, 8, [a / 5]), oppose = rnd(0, 1), somme = rnd(0, 1), DEUX = (x) => `Deux villes de même longitude, l'une à ${la(a)} et l'autre à ${la(-b)}, sont séparées de $${x}$ degrés le long de leur méridien.`, POURQUOI = `Elles sont de part et d'autre de l'équateur : on ajoute, $${a} + ${b} = ${a + b}$.`, M = lieu([p, l]);
            const V = [
              [`Tous les points de latitude ${la(p)} sont à la même distance du pôle Nord.`, `Ils sont sur un même parallèle. Sur chaque méridien, il reste $90 - ${p} = ${90 - p}$ degrés jusqu'au pôle.`],
              ['Le long d\'un méridien, un degré de latitude représente environ $111$ km.', 'Un grand cercle mesure environ $40\\,000$ km pour $360$ degrés, et $40\\,000 \\div 360 \\approx 111$.'],
              [`Il est midi au Soleil au même instant pour tous les points de longitude ${lo(l)}.`, 'L\'heure au Soleil ne dépend que de la longitude. Ces points sont sur un même méridien.'],
              ...(somme ? [[DEUX(a + b), POURQUOI]] : []),
              ...(oppose ? [[`Le point diamétralement opposé à ${M} est ${lieu([-p, l - 180])}.`, `La latitude change d'hémisphère. Pour la longitude, les deux méridiens sont opposés : $180 - ${l} = ${180 - l}$.`]] : [])
            ];
            const F = [
              pick([['Tous les parallèles ont la même longueur.', 'Les parallèles raccourcissent de l\'équateur vers les pôles. Ce sont les méridiens qui ont tous la même longueur.'], [`Dix degrés de longitude représentent la même distance à l'équateur et à la latitude ${la(p)}.`, 'Les méridiens se rapprochent quand on va vers les pôles : la distance est plus petite loin de l\'équateur.']]), // même idée : une seule des deux
              [`Tous les points de longitude ${lo(l)} sont à la même distance de l'équateur.`, 'Ils sont sur un même méridien, qui va d\'un pôle à l\'autre : leurs latitudes sont différentes.'],
              [`Au point ${M}, la longitude est de $${p}$ degrés.`, `Le premier nombre est la latitude. La longitude est de $${l}$ degrés.`], [`Un lieu de la Terre peut avoir une latitude de $${90 + a}$ degrés.`, 'La latitude vaut $0$ à l\'équateur et ne dépasse jamais $90$ degrés, sa valeur aux pôles.'],
              [`Le plus court chemin entre deux villes de latitude ${la(p)} suit toujours leur parallèle.`, 'Le plus court chemin suit un grand cercle. Or ce parallèle n\'est pas un grand cercle.'],
              ...(somme ? [] : [[DEUX(Math.abs(a - b)), POURQUOI]]), ...(oppose ? [] : [[`Le point diamétralement opposé à ${M} est ${lieu([-p, -l])}.`, `La latitude est juste, pas la longitude : les deux méridiens doivent être opposés, et $180 - ${l} = ${180 - l}$.`]])
            ];
            return multi({
              titre: 'Méridiens et parallèles, vrai ou faux', competence: 'Raisonner sur la latitude et la longitude',
              sujet: 'On assimile la Terre à une sphère, dont un grand cercle mesure environ $40\\,000$ km.',
              propositions: tire(V, n).map(([t, q]) => ({ t, v: true, p: q })).concat(tire(F, 5 - n).map(([t, q]) => ({ t, v: false, p: q }))),
              indice: 'Fais un croquis d\'un globe. Qu\'ont en commun les points d\'un même parallèle ? Et ceux d\'un même méridien ?', indice2: 'Sur un parallèle, la latitude est fixe. Sur un méridien, c\'est la longitude. Vérifie chaque proposition sur un exemple simple, près d\'un pôle.'
            });
          }
        ],
        4: [
          () => { // montre à l'heure de Greenwich : 4 minutes par degré, et le bon côté
            const { nom } = prenom(), l = cherche(() => pick([() => -rnd(16, 74), () => -rnd(16, 74), () => rnd(52, 94), () => rnd(150, 174), () => -rnd(125, 165)])(), (x) => x % 15), m = 720 - 4 * l, E = Math.abs(m - 720), [h, mn] = [Math.floor(E / 60), E % 60], O = l < 0, heure = (t) => `$${Math.floor(t / 60)}$ h${t % 60 ? ` $${String(t % 60).padStart(2, '0')}$` : ''}`;
            const deux = (x, s) => [[x, s], [-x, s]];
            return exo({
              title: 'Trouver sa longitude en mer', skill: 'Calculer une longitude d\'après l\'heure au Soleil',
              statement: `En plein océan, ${nom} note l'instant où le Soleil est au plus haut : à l'heure du Soleil, il est midi sur son bateau. Au même instant, sa montre, restée à l'heure du Soleil de Greenwich, indique ${heure(m)}.\n\nQuelle est la longitude du bateau, en degrés ?\n\n*Comme sur un GPS, on écrit une longitude Ouest avec le signe moins : $-20$ pour 20° O, $20$ pour 20° E.*`,
              answer: String(l),
              hint1: 'La Terre fait un tour en $24$ heures. En combien de minutes tourne-t-elle d\'un degré ? Et où le Soleil passe-t-il en premier : à l\'Est ou à l\'Ouest ?', hint2: `Une heure correspond à $15$ degrés, donc un degré à $60 \\div 15 = 4$ minutes. L'écart avec midi est de ${heure(E)}, soit $${E}$ minutes.`,
              solution: `**Écart d'heure.** Entre midi et ${heure(m)}, il y a ${heure(E)}, soit ${h ? `$${h} \\times 60${mn ? ` + ${mn}` : ''} = ${E}$` : `$${E}$`} minutes.\n\n**Écart de longitude.** La Terre tourne de $360 \\div 24 = 15$ degrés en une heure, donc d'un degré en $60 \\div 15 = 4$ minutes. Et $${E} \\div 4 = ${E / 4}$ : l'écart est de $${E / 4}$ degrés.\n\n**Côté.** Il est ${O ? 'déjà plus tard' : 'encore plus tôt'} à Greenwich que sur le bateau. Le bateau est donc à l'**${O ? 'Ouest' : 'Est'}** de Greenwich.\n\nSa longitude est ${lo(l)}, ce qui s'écrit **$${l}$**.`,
              fautes: prevues(l, [
                [-l, 'Vérifie le signe : le Soleil passe d\'abord à l\'Est. Midi arrive-t-il sur le bateau avant ou après Greenwich ?'],
                ...deux(Math.round((h + mn / 100) * 1500) / 100, `Une heure a $60$ minutes : ${heure(E)} ne s'écrit pas $${nb(h + mn / 100)}$ h. Convertis plutôt l'écart en minutes.`),
                ...deux(15 * h, `As-tu tenu compte des $${mn}$ minutes ? À combien de minutes correspond un degré ?`), ...deux(15 * h + mn, `Les $${mn}$ minutes ne sont pas des degrés. À combien de minutes correspond un degré ?`),
                ...deux(E, 'C\'est l\'écart en minutes. Il reste à le convertir en degrés.'), ...deux(m / 4, 'C\'est l\'écart avec **midi** qui compte, et non l\'heure indiquée par la montre.')
              ])
            });
          },
          () => { // deux villes sur des méridiens opposés
            const km = (x) => Math.round(x * 40000 / 360 / 100) * 100, [A, B, x] = cherche(() => { const [n, a, l, m, b] = pick(OPPOSEES), P = [[n, a, l], [m, b, l - 180]], [U, V] = pick([P, [P[1], P[0]]]); return [U, V, 180 - a - b]; }, ([, , x]) => { const r = x * 40000 / 360 % 100; return Math.abs(r - 50) > 12; }), [u, v] = [90 - A[1], 90 - B[1]], S = A[1] + B[1];
            const R = 74, bord = (t) => [R * cos(t), -R * sin(t)], secteur = (a, b, c) => polygone([[0, 0], ...suite(12, (t) => bord(a + (b - a) * t).map((z) => 0.55 * z))], { fond: c, f: 0.25, c, w: 1.2 }), Q = [bord(180 - A[1]), bord(B[1])], angleAu = (t, s, c) => T(0.78 * R * cos(t), -0.78 * R * sin(t) + 5, s, Object.assign({ c, t: 13 }, GRAS));
            const figure = fig(`Terre vue en coupe, le long des deux méridiens opposés, avec l'équateur horizontal et le pôle Nord en haut. À gauche ${A[0]}, à ${u}° du pôle ; à droite ${B[0]}, à ${v}° du pôle.`,
              cercle(0, 0, R, { fond: C.bleu, f: 0.05 }) + L(-R, 0, R, 0, { w: 1.4 }) + L(0, 0, 0, -R, { c: C.gris, w: 1.4, d: '4 4' }) + secteur(180 - A[1], 90, C.bleu) + secteur(90, B[1], C.rouge) + trait([0, 0], Q[0], { w: 1.4 }) + trait([0, 0], Q[1], { w: 1.4 }) + ligne(suite(24, (t) => bord(180 - A[1] + (B[1] - 180 + A[1]) * t)), { c: C.vert, w: 4 }) + point(Q[0]) + point(Q[1]) + point(bord(90)) + point([0, 0])
              + angleAu(90 + u / 2, `${u}°`, C.bleu) + angleAu(90 - v / 2, `${v}°`, C.rouge) + T(0, -R - 10, 'pôle Nord', { t: 13 }) + T(0, 17, 'O', GRAS) + T(Q[0][0] - 8, Q[0][1] + 1, 'départ', { a: 'end', t: 13, g: 700 }) + T(Q[1][0] + 8, Q[1][1] + 1, 'arrivée', { a: 'start', t: 13, g: 700 }));
            const loin = (y, s) => [[km(y), s], [Math.round(y * 40000 / 360), s]];
            return exo({
              title: 'Passer par le pôle', skill: 'Calculer une distance sur un grand cercle',
              statement: `Un avion relie ${A[0]} ${lieu([A[1], A[2]])} à ${B[0]} ${lieu([B[1], B[2]])} par le plus court chemin.\n\nQuelle distance parcourt-il, en km ?\n\n*Un grand cercle de la Terre mesure environ $40\\,000$ km. Arrondir à la centaine.*`, answer: String(km(x)),
              hint1: 'Compare les deux longitudes : que peut-on dire des deux méridiens ? Fais un croquis de la Terre en coupe.', hint2: `$${Math.abs(A[2])} + ${Math.abs(B[2])} = 180$ : les deux méridiens forment un grand cercle, qui passe par le pôle Nord. ${De(A[0])} au pôle, il y a $90 - ${A[1]} = ${u}$ degrés.`,
              solution: `**Le chemin.** $${Math.abs(A[2])} + ${Math.abs(B[2])} = 180$ : les deux villes sont sur des méridiens opposés, qui forment un grand cercle. Le plus court chemin passe par le pôle Nord.${figure}**L'angle.** ${De(A[0])} au pôle : $90 - ${A[1]} = ${u}$ degrés. Du pôle à ${B[0]} : $90 - ${B[1]} = ${v}$ degrés. En tout : $${u} + ${v} = ${x}$ degrés.\n\n**La distance.**\n\n$$\\frac{${x}}{360} \\times 40\\,000 \\approx ${nb(Math.round(x * 40000 / 360))}$$\n\nL'avion parcourt environ **$${nb(km(x))}$ km**.`,
              fautes: prevues(km(x), [
                [Math.round(x * 40000 / 360), 'Le calcul est bon. Il reste à arrondir à la centaine.'],
                ...loin(S, 'Les latitudes se comptent à partir de l\'équateur. Ici, l\'avion passe par le pôle : quel angle y a-t-il entre une ville et le pôle ?'), ...loin(Math.abs(A[1] - B[1]), 'As-tu soustrait les latitudes ? Ces deux villes ne sont pas sur le même méridien : regarde leurs longitudes.'),
                ...loin(360 - x, 'C\'est le plus long chemin, celui qui passe par le pôle Sud.'), ...loin(180, 'C\'est la moitié d\'un grand cercle, d\'un pôle à l\'autre. Les deux villes sont plus proches que cela.'),
                ...loin(u, 'As-tu compté seulement le trajet entre une ville et le pôle ? Il y a deux trajets à ajouter.'), ...loin(v, 'As-tu compté seulement le trajet entre une ville et le pôle ? Il y a deux trajets à ajouter.'), [x, 'C\'est un angle, en degrés. Quelle distance représente-t-il sur un grand cercle ?']
              ])
            });
          },
          () => { // un cube de rapport : une peau mince pèse lourd
            const [[quoi, peau, D, e], k] = cherche(() => {
              const [q, s, a, b, l] = pick([['Une orange bien ronde', 'son écorce', 7, 9, [0.4, 0.5, 0.6]], ['Un pamplemousse bien rond', 'son écorce', 10, 13, [0.8, 1]], ['Un melon bien rond', 'son écorce', 13, 17, [1, 1.5]], ['Une pastèque bien ronde', 'son écorce', 24, 34, [1.5, 2]], ['Une boule de mimolette', 'sa croûte', 18, 20, [0.5, 1]]]), d = rnd(a, b), e = pick(l);
              return [[q, s, d, e], 1 - 2 * e / d];
            }, ([, k]) => Math.abs((100 * (1 - k ** 3)) % 1 - 0.5) > 0.12);
            const R = D / 2, r = R - e, n = Math.round(100 * (1 - k ** 3)), la1 = peau.replace(/^(son|sa) /, (s) => (s === 'son ' ? 'l\'' : 'la ')), pc = (x) => Math.round(100 * x), [V, W] = [4 / 3 * Math.PI * R ** 3, 4 / 3 * Math.PI * r ** 3].map((x) => (x < 1000 ? Math.round(x * 10) / 10 : Math.round(x)));
            return exo({
              title: 'La part de la peau', skill: 'Comparer les volumes de deux boules de même centre',
              statement: `${quoi} a un diamètre de $${D}$ cm. ${peau[0].toUpperCase()}${peau.slice(1)} a une épaisseur de $${nb(e)}$ cm.\n\nQuel pourcentage du volume total ${la1} représente-t-elle ?\n\n*Arrondir à l'unité.*`, answer: String(n), placeholder: 'Ex. : 25',
              hint1: `Quel est le rayon total ? Quand on enlève ${la1}, il reste une boule plus petite : quel est son rayon ?`, hint2: `Le rayon total est $${nb(R)}$ cm. Sans ${la1}, il reste une boule de rayon $${nb(R)} - ${nb(e)} = ${nb(r)}$ cm. Compare les deux volumes.`,
              solution: `**Les deux boules.** Le rayon total est $${D} \\div 2 = ${nb(R)}$ cm. Sans ${la1}, il reste une boule de rayon $${nb(R)} - ${nb(e)} = ${nb(r)}$ cm.${fig(`Coupe par le centre : un cercle de rayon ${txt(R)} cm et, à l'intérieur, un cercle de même centre et de rayon ${txt(r)} cm.`, cercle(0, 0, 66, { fond: C.orange, f: 0.35 }) + cercle(0, 0, 66 * k, { fond: C.fond, f: 1, w: 1.5 }) + L(0, 0, 66, 0, { c: C.rouge }) + T(74, 5, `${txt(R)} cm`, { a: 'start', c: C.rouge }) + L(0, 0, 0, 66 * k, { c: C.bleu }) + T(7, 36, `${txt(r)} cm`, { a: 'start', c: C.bleu, h: 1 }) + point([0, 0]))}**Les volumes.** Volume total : $\\dfrac{4}{3} \\times \\pi \\times ${nb(R)}^3 \\approx ${nb(V)}$ cm³. Volume intérieur : $\\dfrac{4}{3} \\times \\pi \\times ${nb(r)}^3 \\approx ${nb(W)}$ cm³.\n\n**La part de ${la1}.**\n\n$$\\frac{${nb(V)} - ${nb(W)}}{${nb(V)}} \\approx ${nb(Math.round(1000 * (1 - k ** 3)) / 1000)}$$\n\n${la1[0].toUpperCase()}${la1.slice(1)} représente environ **$${n}$ %** du volume, alors que son épaisseur n'est que $${pc(e / R)}$ % du rayon.`,
              fautes: prevues(n, [
                [pc(k ** 3), 'C\'est la part de l\'intérieur. On demande celle de la partie enlevée.'], [pc(1 - k), 'C\'est la part de l\'épaisseur dans le **rayon**. Compare plutôt les deux volumes.'], [pc(1 - k * k), 'As-tu comparé des aires ? Un volume contient $R^3$, pas $R^2$.'],
                [pc(1 - ((D - e) / D) ** 3), 'As-tu enlevé l\'épaisseur au diamètre une seule fois ? Il y en a des deux côtés.'], [pc(1 - (Math.max(0, R - 2 * e) / R) ** 3), 'As-tu enlevé deux fois l\'épaisseur au rayon ? Sur un rayon, on ne la rencontre qu\'une fois.'], [100 * (e / R) ** 3, 'Une peau n\'est pas une petite boule : c\'est ce qui reste entre deux boules de même centre.']
              ])
            });
          },
          () => { // l'idée d'Ératosthène, sur différents astres
            const [astre, tour, angles] = pick([['Mars', 21300, [6, 12, 18, 24, 30, 36]], ['la Lune', 10920, [6, 9, 15, 18, 24]], ['Mercure', 15330, [12, 24, 36]], ['la Terre', 40000, [4.5, 7.2, 9, 18]]]), a = pick(angles), d = tour * a / 360, f = 360 / a;
            const t = 42, R = 100, M = 27, rayon = (r, z) => [r * sin(z), -r * cos(z)], B = rayon(R, t), K = rayon(R + M, t), sol = [K[0], -Math.sqrt(R * R - K[0] * K[0])], OR = { c: C.orange, w: 1.8 }, GR = { c: C.gris, w: 1.4, d: '4 4' };
            const mot = (r, s, o) => { const Q = rayon(r, t / 2); return T(Q[0], Q[1] + 5, s, Object.assign({}, GRAS, o)); };
            const dessin = (centre) => ligne(suite(30, (z) => rayon(R, 116 * z - 58))) + ligne(suite(12, (z) => rayon(R, t * z)), { c: C.vert, w: 4 }) + fleche([0, -R - 58], [0, -R - M], OR) + fleche([K[0], -R - 58], sol, OR) + L(0, -R, 0, -R - M, { w: 4 }) + trait(B, K, { w: 4 })
              + angle(K, B, sol, '', { r: 20 }) + T(K[0] + 23, K[1] + 16, `${txt(a)}°`, Object.assign({ c: C.rouge }, GRAS)) + T(K[0] + 8, -R - 52, 'rayons du Soleil', { a: 'start', t: 13, c: C.orange })
              + (centre ? L(0, 0, 0, -R, GR) + trait([0, 0], B, GR) + angle([0, 0], [0, -R], B, '', { r: 28 }) + mot(50, `${txt(a)}°`, { c: C.rouge }) + point([0, 0]) + T(0, 18, 'O', GRAS) : '') + mot(R - 17, `${txt(d)} km`, { c: C.vert, t: 13 });
            const dit = `Astre vu en coupe. Deux mâts verticaux sont distants de ${txt(d)} km. Le premier est dans la direction des rayons du Soleil. Le second fait un angle de ${txt(a)}° avec les rayons, qui sont tous parallèles.`;
            return exo({
              title: 'Mesurer le tour d\'un astre', skill: 'Relier un angle au centre et la longueur d\'un arc',
              statement: `On dresse deux mâts bien verticaux sur un même méridien de ${astre}, à $${nb(d)}$ km l'un de l'autre. Au même instant, le premier mât n'a pas d'ombre, et le second fait un angle de $${nb(a)}$ degrés avec les rayons du Soleil. Tous ces rayons sont parallèles.${fig(dit, dessin(false))}*La figure n'est pas à l'échelle : l'angle y est agrandi.*\n\nQuelle est la longueur d'un grand cercle de ${astre}, en km ?`, answer: String(tour),
              hint1: 'Prolonge les deux mâts jusqu\'au centre $O$. Que vaut l\'angle au centre ? Pense aux droites parallèles.', hint2: `L'angle au centre et l'angle marqué sont alternes-internes, donc égaux. L'arc de $${nb(d)}$ km correspond à $${nb(a)}$ degrés. Et le tour complet ?`,
              solution: `**L'angle au centre.** Les mâts prolongés se coupent au centre $O$. Les rayons du Soleil sont parallèles : l'angle en $O$ et l'angle marqué sont alternes-internes, donc égaux. Il mesure $${nb(a)}$ degrés.${fig(`${dit} Les mâts prolongés se coupent au centre O, sous un angle de ${txt(a)}°.`, dessin(true))}**La proportionnalité.** L'arc de $${nb(d)}$ km correspond à $${nb(a)}$ degrés. Dans un tour complet, il y a $360 \\div ${nb(a)} = ${nb(f)}$ arcs comme celui-ci.\n\n$$${nb(f)} \\times ${nb(d)} = ${nb(tour)}$$\n\nUn grand cercle de ${astre} mesure **$${nb(tour)}$ km**.${astre === 'la Terre' ? ' Ératosthène a trouvé une valeur proche, il y a plus de $2\\,200$ ans.' : ''}`,
              fautes: prevues(tour, [
                [tour / 2, 'As-tu compté $180$ degrés pour un tour complet ? C\'est un demi-tour.'], [d * a, 'Multiplier la distance par l\'angle ne donne pas une longueur de tour. Combien d\'arcs comme celui-ci faut-il pour faire un tour ?'], [d * 360, 'Ce serait vrai si l\'arc représentait un seul degré. Quel angle représente-t-il ?'],
                [f, 'C\'est le nombre d\'arcs qu\'il faut pour faire un tour. Il reste à calculer la longueur du tour.'], [d / a, 'C\'est la longueur d\'un arc de $1$ degré. Il reste à calculer celle du tour complet.'], [tour / 4, 'As-tu compté $90$ degrés pour un tour complet ? C\'est un quart de tour.']
              ])
            });
          }
        ]
      };
    }
  });
})();
