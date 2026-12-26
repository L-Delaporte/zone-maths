/**
 * 2N5 (2nde, Proportions, pourcentages et évolutions) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/2N5.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, nb, txt, frac, rep, exo, qcm, multi, tableau, programme } = G.atelier;
  const { C, fig, rect, fleche, T, L, barres } = G.atelierFigures;
  const R = (x, k = 6) => +x.toFixed(k); // efface les restes du calcul en virgule flottante
  const entier = (x) => Number.isInteger(R(x));
  const P = (x) => `$${nb(x)}\\,\\%$`;
  /** Remplace les # d'une phrase, dans l'ordre */
  const mets = (t, ...v) => t.replace(/#/g, () => v.shift());

  /** Le schéma du cours : schema([['départ', '40 €'], '× 1,25', ['arrivée', '50 €']], '× 0,56'). Deux ou trois cases ; tout : flèche directe, dessous. */
  const schema = (e, tout) => {
    const B = e.filter(Array.isArray), n = B.length, l = n > 2 ? 66 : 90, X = (i) => i * (290 - l) / (n - 1), V = { c: C.vert };
    return fig(`Schéma, de gauche à droite : ${e.map((x) => (Array.isArray(x) ? `case ${x[0]} : ${x[1]}` : `flèche ${x}`)).join(', ')}${tout ? `. Une flèche directe, de la première case à la dernière : ${tout}` : ''}.`,
      B.map(([nom, v], i) => T(X(i) + l / 2, -9, nom, { c: C.gris }) + rect(X(i), 0, l, 48, { fond: C.bleu, f: 0.1, c: C.gris, w: 1.5 }) + T(X(i) + l / 2, 30, v, { t: 16, g: 700 })).join('')
      + e.filter((x) => !Array.isArray(x)).map((f, i) => fleche([X(i) + l + 4, 34], [X(i + 1) - 3, 34], { c: C.bleu, w: 2.4 }) + T((X(i) + l + X(i + 1)) / 2, 22, f, { t: n > 2 ? 13 : 15, g: 700, c: C.bleu })).join('')
      + (tout ? L(l / 2, 52, l / 2, 70, V) + L(l / 2, 70, 290 - l / 2, 70, V) + fleche([290 - l / 2, 70], [290 - l / 2, 50], V) + T(145, 89, tout, { t: 15, g: 700, c: C.vert }) : ''));
  };

  // ------------------------------------------------------------------ erreurs fréquentes
  /** Taux signés d'un énoncé, dans l'ordre : « augmente de $5\,\%$ » donne 5, « une remise de $5\,\%$ » donne -5 */
  const taux = (s) => [...s.matchAll(/(augment|hausse|dimin|baiss|remise)[^$.]*\$([\d{},]+)\\,\\%\$/g)].map((m) => (/^(aug|hau)/.test(m[1]) ? 1 : -1) * Number(m[2].replace('{,}', '.')));
  /** Écritures d'une valeur fausse : exacte, sinon arrondie (à l'unité si elle est assez grande). Une valeur juste, ou déjà expliquée, est retirée. */
  const ecrits = (v, vus) => (!Number.isFinite(v) ? [] : R(v, 2) === R(v) ? [R(v)] : [4, 2, 1, Math.abs(v) < 9 ? 1 : 0].map((n) => R(v, n))).filter((x) => !vus.includes(x) && vus.push(x));
  /** fautes d'un nouvel exercice : dits(bonne réponse, [valeur fausse ou liste, message], …) */
  const dits = (bon, ...l) => { const vus = [R(bon)]; return l.map(([v, m]) => ({ a: [].concat(v).flatMap((x) => ecrits(x, vus)).map((x) => rep(x)), m })).filter((e) => e.a.length); };
  /** La même liste pour un exercice déjà en place, à réponse écrite ou à choix (« Une baisse de 12 % », « +12 % ») */
  const erreurs = (q, o, l) => {
    const lu = (t) => (/^Aucune/.test(t) ? 0 : (/^Une baisse/.test(t) ? -1 : 1) * o.nombres(t)[0]), vus = [R(lu(q.options ? q.options[q.correctIndex] : q.answer))];
    return l.map(([v, m]) => { const e = [].concat(v).flatMap((x) => ecrits(x, vus)); return { a: [...(q.options || []).filter((t) => e.includes(R(lu(t)))), ...e.map((x) => o.decimal(x))], m }; }).filter((x) => x.a.length);
  };
  const SENS = 'Le nombre est le bon, mais pas le sens. Compare le coefficient multiplicateur à $1$ : la grandeur a-t-elle augmenté ou diminué ?';
  const CENT = "C'est ce que vaut l'arrivée, en pourcentage du départ. Le taux d'évolution est l'écart avec $100\\,\\%$.";
  const SOMME = "Tu as additionné les taux. Le deuxième se calcule sur une valeur déjà modifiée : ce sont les coefficients multiplicateurs que l'on multiplie.";
  const PRODUIT = "Tu as multiplié les taux. Ce sont les coefficients multiplicateurs, calculés à partir de $1$, que l'on multiplie.";
  const COEFS = 'Tu as additionné les deux coefficients. Pour enchaîner deux évolutions, on les multiplie.';
  const AUTRES = "C'est la proportion de tous les autres. Relis la question : de qui parle-t-on ?";
  const ECART = "C'est le coefficient cherché, écrit en pourcentage. Le taux est son écart avec $100\\,\\%$.";
  const ESSAI = "Essaie en partant de $100$ : applique l'évolution de l'énoncé, puis celle que tu proposes. Retombes-tu sur $100$ ?";
  const VIRGULE = 'Le quotient est bien posé, mais la virgule est mal placée : pour passer à un pourcentage, on multiplie par $100$.';
  const RANGS = 'Les chiffres sont les bons, mais pas leur rang. Dans un coefficient, un centième correspond à un pour cent.';
  const CENTIEMES = '« Pour cent » veut dire « sur cent » : on divise le pourcentage par $100$, et non par ';

  // ------------------------------------------------------------------ situations (# : une valeur)
  const PASSAGES = [ // grandeur, unité, valeurs de départ, peut-elle baisser ?
    ["Le prix d'une place de concert", ' €', [20, 30, 40, 50, 60], 1], ["Le nombre d'adhérents d'un club", '', [40, 60, 80, 120, 200], 1], ["Le nombre d'habitants d'un village", '', [400, 500, 800, 1200, 2000], 1],
    ["La durée d'un trajet", ' min', [20, 30, 40, 50, 60], 1], ["La hauteur d'un jeune arbre", ' cm', [80, 100, 120, 140, 200], 0], ["La consommation d'eau quotidienne d'une famille", ' L', [200, 240, 300, 360, 400], 1], ["La masse d'un chiot", ' kg', [2, 4, 5, 6, 8], 0]
  ];
  const TOUTS = [ // énoncé, conclusion, unité, touts possibles
    ["Dans un club de judo, # adhérents participent à un tournoi, soit # des adhérents. **Combien d'adhérents le club compte-t-il ?**", 'Le club compte # adhérents.', '', [40, 60, 80, 120, 140, 160]],
    ["# places d'un théâtre sont déjà vendues, soit # des places. **Combien de places le théâtre compte-t-il ?**", 'Le théâtre compte # places.', '', [180, 200, 240, 300, 400, 500]],
    ["Un cycliste a déjà parcouru # km, soit # de son étape. **Quelle est la longueur de l'étape, en km ?**", "L'étape mesure # km.", ' km', [60, 80, 120, 140, 160, 180]],
    ['Emma a déjà lu # pages, soit # de son roman. **Combien de pages le roman compte-t-il ?**', 'Le roman compte # pages.', '', [180, 200, 220, 240, 280, 320]],
    ["Des amis ont déjà réuni # €, soit # du prix d'un voyage. **Quel est le prix du voyage, en euros ?**", 'Le voyage coûte # €.', ' €', [600, 800, 900, 1200, 1500]]
  ];
  const SUR = [ // énoncé, de quoi, fin de la conclusion, proportions plausibles
    ['Dans un lycée, # élèves sur # viennent à vélo.', 'des élèves', 'viennent à vélo', 0.1, 0.4], ['Une équipe de handball a gagné # matchs sur #.', 'des matchs', 'ont été gagnés', 0.3, 0.8], ["Dans une gare, # trains sur # sont arrivés à l'heure.", 'des trains', "sont arrivés à l'heure", 0.7, 0.95],
    ["À l'entraînement, Nour réussit # tirs sur #.", 'des tirs', 'sont réussis', 0.3, 0.9], ['Dans un semis, # graines sur # ont germé.', 'des graines', 'ont germé', 0.6, 0.95], ['Dans un parking, # places sur # sont occupées.', 'des places', 'sont occupées', 0.2, 0.95]
  ];
  const PARTS = [ // proportions : phrase, pourcentages plausibles, justification
    ['# des élèves du lycée sont demi-pensionnaires.', [55, 60, 65, 70], 'On prend une partie des élèves du lycée.'], ['Cette confiture contient # de fruits.', [45, 50, 55, 60], 'Les fruits sont une partie de la confiture.'],
    ['# des inscrits ont voté.', [48, 52, 63, 71], 'Les votants sont une partie des inscrits.'], ['Le loyer représente # du budget de la famille.', [25, 28, 32, 35], 'Le loyer est une partie du budget.'],
    ['# des locataires ont vu leur loyer augmenter.', [15, 20, 40, 45], 'On compte une partie des locataires. Leur loyer a augmenté, mais on ne dit pas de combien.'], ['# des voyageurs ont une carte de réduction.', [30, 35, 45], "On compte une partie des voyageurs. Le montant de la réduction n'est pas donné."]
  ];
  const CHANGE = [ // évolutions
    ['Le prix des tomates a baissé de # en un mois.', [6, 8, 12, 15], 'On compare le prix à celui du mois précédent.'], ['Ce manteau est vendu avec une remise de #.', [15, 20, 30, 40], "On compare le prix après la remise au prix d'avant."],
    ['Le musée a reçu # de visiteurs en plus cet été.', [5, 8, 12], "On compare le nombre de visiteurs à celui de l'été précédent."], ['En dix ans, la population du village a diminué de #.', [6, 9, 14], "On compare la population à celle d'il y a dix ans."],
    ['Les ventes de vélos ont progressé de # en un an.', [7, 10, 18], "On compare les ventes à celles de l'année précédente."], ['Après les travaux, la facture de chauffage est réduite de #.', [20, 25, 30], "On compare la facture à celle d'avant les travaux."]
  ];
  const CALCULS = [ // valeurs de départ, taux, énoncé où l'on connaît l'arrivée, énoncé où l'on connaît le départ, conclusion
    [[60, 80, 120, 150, 240], [-10, -20, -25, -30, -40], ['Après une remise de #, un manteau coûte # €. On cherche son prix **avant** la remise.', "Un manteau bénéficie d'une remise de #. Il coûtait # €. On cherche son nouveau prix."], 'Le prix du manteau passe de # € à # €.'],
    [[500, 600, 650, 800], [2, 4, 6, 8], ['Après une hausse de #, un loyer est de # €. On cherche le loyer **avant** la hausse.', 'Un loyer augmente de #. Il était de # €. On cherche le nouveau loyer.'], 'Le loyer passe de # € à # €.'],
    [[400, 800, 1200, 2500], [-4, -5, -10, -15, -20], ["La population d'un village a baissé de # : il compte # habitants. On cherche combien il en comptait **avant**.", "La population d'un village baisse de #. Il comptait # habitants. On cherche combien il en compte maintenant."], 'Le village passe de # à # habitants.'],
    [[200, 300, 400, 500, 800], [5, 10, 15, 20, 25, 30], ["Le nombre d'abonnés d'une médiathèque a augmenté de # : elle en compte #. On cherche combien elle en comptait **avant**.", "Le nombre d'abonnés d'une médiathèque augmente de #. Elle en comptait #. On cherche combien elle en compte maintenant."], 'La médiathèque passe de # à # abonnés.']
  ];
  const POINTS = [ // grandeur exprimée en %, plus petite et plus grande valeur
    ['la part des élèves qui viennent au lycée à vélo', 5, 25], ["le taux de chômage d'une région", 5, 13], ['le taux de réussite à un examen', 60, 95],
    ["le taux de remplissage d'un cinéma", 40, 85], ["l'abstention aux élections municipales", 25, 55], ['la part des déchets recyclés par une ville', 20, 50]
  ];
  const SERIES = [["Nombre d'adhérents", "le nombre d'adhérents d'un club d'escalade"], ['Nombre de ruches', "le nombre de ruches d'une apicultrice"], ['Production, en kg', "la production de miel d'une ferme"], ["Nombre d'élèves", "le nombre d'élèves inscrits à l'atelier théâtre"]];
  /** Cinq années : la plus forte hausse en pourcentage n'est jamais la plus forte en nombre ; une fois sur deux, elle ne part pas de la plus petite barre */
  const SUITES = '30 60 80 120 100|30 50 60 90 110|20 50 60 100 120|20 30 60 70 110|20 30 60 100 80|20 30 70 50 100|20 30 50 60 90|40 30 60 100 110|20 30 40 70 110|40 20 30 60 100|50 30 40 70 110|60 20 30 70 120|50 90 30 60 80|60 100 90 30 60|70 110 80 40 70|80 120 100 40 70'.split('|').map((s) => s.split(' ').map(Number));
  const BOUCLES = [ // fonction, variable, phrase, départs, coefficients d'un tour, commentaires
    ['hauteur', 'h', 'Une balle rebondit. Cette fonction donne la hauteur atteinte, en cm, après `n` rebonds.', [100, 125, 150, 200, 250], [[0.8], [0.6], [0.7]]],
    ['abonnes', 'a', "Cette fonction donne le nombre d'abonnés d'une chaîne de vidéos au bout de `n` mois.", [500, 800, 1000, 2000], [[1.1], [1.2], [1.3], [1.5]]],
    ['poissons', 'p', "Cette fonction donne le nombre de poissons d'un étang au bout de `n` années.", [200, 400, 500, 1000], [[1.5, 0.8], [1.6, 0.75], [1.5, 0.6], [1.4, 0.75], [1.3, 0.9]], ['naissances', 'pêche']],
    ['velos', 'v', "Cette fonction donne le nombre de vélos d'un loueur au bout de `n` années.", [200, 400, 500, 1000], [[0.8, 1.5], [0.9, 1.2], [0.75, 1.6]], ['usure', 'achats']]
  ];
  const PARMI = [ // cases du schéma, énoncé, conclusion, proportions possibles
    [['arbres', 'feuillus', 'chênes'], 'Dans une forêt, les feuillus représentent # des arbres. Les chênes, qui sont des feuillus, représentent # de **tous** les arbres.\n\n**Quel pourcentage des feuillus les chênes représentent-ils ?**', 'Les chênes représentent # des feuillus.', [60, 70, 75, 80], [25, 30, 35, 40, 45, 60]],
    [['documents', 'livres', 'romans'], 'Dans une médiathèque, # des documents sont des livres. Les romans représentent # de **tous** les documents.\n\n**Quel pourcentage des livres les romans représentent-ils ?**', 'Les romans représentent # des livres.', [60, 70, 75, 80], [25, 30, 35, 40, 45, 55]],
    [['élèves', 'internes', 'en seconde'], 'Dans un lycée, # des élèves sont internes. Les internes de seconde représentent # de **tous** les élèves.\n\n**Quel pourcentage des internes sont en seconde ?**', '# des internes sont en seconde.', [20, 25, 30, 40], [30, 35, 40, 45]],
    [['hectares', 'cultivés', 'en blé'], 'Dans une ferme, # de la surface est cultivée. Le blé occupe # de la surface **totale**.\n\n**Quel pourcentage de la surface cultivée le blé occupe-t-il ?**', 'Le blé occupe # de la surface cultivée.', [60, 70, 75, 80], [20, 25, 30, 35, 40, 45]],
    [['voyageurs', 'abonnés', 'étudiants'], 'Dans un train, # des voyageurs sont abonnés. Les étudiants abonnés représentent # de **tous** les voyageurs.\n\n**Quel pourcentage des abonnés sont étudiants ?**', '# des abonnés sont étudiants.', [40, 50, 60, 70], [15, 20, 25, 30, 35, 45]]
  ];
  const PAQUETS = [ // produit, unité, combien dans un kilogramme ou un litre, prix au …, nouvelles contenances
    ['Un paquet de biscuits', 'g', 1000, 'kilogramme', [200, 250, 300]], ['Un paquet de céréales', 'g', 1000, 'kilogramme', [300, 400, 500]], ['Une tablette de chocolat', 'g', 1000, 'kilogramme', [80, 150, 200]],
    ['Un pot de glace', 'mL', 1000, 'litre', [400, 500, 750]], ['Une bouteille de sirop', 'cL', 100, 'litre', [50, 60, 75]], ['Un sachet de riz', 'g', 1000, 'kilogramme', [500, 800, 1000]]
  ];
  const SECHAGE = [ // produit frais, produit sec, pourcentage d'eau avant, après (somme différente de 100)
    ['raisins frais', 'raisins secs', 79, 16], ['abricots frais', 'abricots secs', 85, 25], ['pommes fraîches', 'pommes séchées', 86, 30], ['tomates fraîches', 'tomates séchées', 94, 25],
    ['mangues fraîches', 'mangues séchées', 83, 15], ['bananes fraîches', 'bananes séchées', 76, 20], ['prunes fraîches', 'pruneaux', 82, 28], ['figues fraîches', 'figues sèches', 82, 25]
  ];
  const DEUX = [ // grandeur, départs, taux annuels
    ["le nombre d'adhérents d'un club d'aviron", [50, 100, 200], [10, 20, 30, 40]], ["le nombre d'abonnés d'une nouvelle médiathèque", [400, 800, 1200], [5, 10, 15, 20, 25, 30]], ["le nombre d'habitants d'un quartier neuf", [400, 800, 1600], [10, 15, 20, 25, 30, 40]],
    ["la consommation d'eau d'une usine, en m³,", [2000, 4000, 8000], [-5, -10, -15, -20, -25, -30]], ["le nombre de lecteurs d'un journal", [2000, 4000, 8000], [-5, -10, -15, -20]], ["le nombre d'oiseaux comptés dans une réserve", [400, 800, 1200], [-5, -10, -15, -20, -25, -30]]
  ];
  const ACHATS = [['un pull', 'une chemise'], ['une veste', 'un pull'], ['un jean', 'un tee-shirt'], ['une lampe', 'un cadre'], ['un casque de vélo', 'un antivol'], ['des baskets', 'un short']];

  Object.assign(G, {
    fautes_2N5(q, o) {
      const s = q.statement, [a, b] = o.nombres(s), [t, u] = taux(s), k = 1 + t / 100, m = 1 + u / 100, E = (...l) => erreurs(q, o, l);
      switch (q.title) {
        case 'Coefficient multiplicateur': case "Coefficient multiplicateur d'une baisse": return E(
          [Math.abs(t) / 100, "C'est le taux seul, en nombre décimal. On part de $1$, qui représente tout le départ, puis on ajoute le taux pour une hausse, ou on le retire pour une baisse."],
          [1 - t / 100, t > 0 ? 'Tu as retiré le taux. Pour une hausse, on garde tout le départ et on ajoute le taux : le coefficient dépasse $1$.' : 'Avec un coefficient plus grand que $1$, la grandeur augmenterait. Pour une baisse, on retire le taux de $1$.'],
          [Math.abs(t), "C'est le taux, en pourcentage. Écris-le d'abord en nombre décimal, puis ajoute-le à $1$ pour une hausse, ou retire-le de $1$ pour une baisse."],
          [1 + t / 10, `${CENTIEMES}$10$.`], [1 + t / 1000, `${CENTIEMES}$1\\,000$.`]);
        case 'Taux à partir du coefficient': return E(
          [100 - 100 * a, 'Le nombre est le bon, mais pas le sens. Un coefficient plus grand que $1$ donne une hausse, un coefficient plus petit que $1$ donne une baisse.'], [100 * a, CENT],
          [-100 * a, a < 1 ? "C'est ce qui **reste** de la grandeur, pas ce qu'elle a perdu. Le taux est l'écart entre le coefficient et $1$." : 'Un coefficient plus grand que $1$ correspond à une hausse, et le taux est ce qui dépasse $1$.'],
          [a > 1 ? 100 * a - 200 : NaN, 'Un coefficient plus grand que $1$ correspond à une hausse, et le taux est ce qui dépasse $1$.'], [[1000 * a - 1000, 10 * a - 10], RANGS]);
        case "Effectif à partir d'une proportion": return E(
          [a - a * b / 100, "C'est l'effectif de tous les autres. Relis la question : de qui parle-t-on ?"],
          [a / b, "Tu as divisé l'effectif total par le pourcentage. Pour prendre une partie d'un tout, on multiplie le tout par la proportion."],
          [a + a * b / 100, 'Tu as ajouté la partie au total. On cherche seulement la partie, qui est plus petite que le tout.'], [a * b / 1000, `${CENTIEMES}$1\\,000$.`]);
        case "Calcul d'une proportion": return E(
          [100 - 100 * b / a, AUTRES], [a / b, "Tu as divisé le tout par la partie. Une proportion se calcule dans l'autre sens : partie ÷ tout."],
          [b / 10, "Ton calcul ne tient pas compte de l'effectif total. Une proportion est le quotient partie ÷ tout."],
          [10 * b / a, VIRGULE]);
        case 'Comparer deux méthodes': return E([k + m - 1, SOMME], [k + m, COEFS], [Math.abs(t * u) / 10000, PRODUIT],
          [a * k * m, "C'est le prix final, en euros. La case attend le coefficient par lequel le prix de départ a été multiplié."]);
        case "Taux d'évolution": return E(
          [100 - 100 * b / a, SENS], [100 - 100 * a / b, "Tu as divisé la variation par la valeur d'arrivée. Le taux d'évolution se calcule sur la valeur de **départ**."],
          [b - a, "C'est la variation absolue, dans l'unité de la grandeur. Pour obtenir le taux, compare-la à la valeur de départ."], [100 * b / a, CENT], [10 * b / a - 10, VIRGULE]);
        case 'Valeur après évolution': return E(
          [a + t, `Tu as ${t > 0 ? 'ajouté' : 'retiré'} $${nb(Math.abs(t))}$ unités. Le pourcentage n'est pas une quantité : il se prend sur la valeur de départ.`],
          [a * Math.abs(t) / 100, `C'est la variation seule. Il reste à ${t > 0 ? "l'ajouter à" : 'la retirer de'} la valeur de départ.`],
          [a * (100 - t) / 100, `Tu as calculé une ${t > 0 ? 'baisse' : 'hausse'}. Relis le sens de l'évolution dans l'énoncé.`], [a * (1 + t / 10), `${CENTIEMES}$10$.`]);
        case 'Valeur avant évolution': { const v = o.nombres(s.split('vaut')[1])[0]; return E(
          [v * (100 - t) / 100, "Tu as appliqué l'évolution contraire. Mais le pourcentage se prenait sur la valeur de départ, pas sur celle d'arrivée : on divise par le coefficient."],
          [v * k, "Tu as appliqué l'évolution une deuxième fois. La valeur donnée est celle d'arrivée : on cherche celle de départ."],
          [[v - t, v + t], "Tu as traité le pourcentage comme une quantité. Écris le coefficient multiplicateur, puis divise la valeur d'arrivée par ce coefficient."]); }
        case "Trouver l'erreur : évolutions successives": return [
          { a: '1', m: `Cette ligne est juste : augmenter de ${P(t)}, c'est bien multiplier par $1 + \\dfrac{${nb(t)}}{100}$.` },
          { a: '2', m: `Cette ligne est juste : baisser de ${P(-u)}, c'est bien multiplier par $1 - \\dfrac{${nb(-u)}}{100}$.` }];
        case "Corriger l'erreur : évolutions successives": return E([k + m, COEFS], [Math.abs(t * u) / 10000, PRODUIT],
          [k + m - 1, "C'est le résultat du travail à corriger. La baisse se calcule sur le prix déjà augmenté : multiplie les deux coefficients."]);
        case 'Évolutions successives': return E(
          [t + u, SOMME], [100 - 100 * k * m, SENS], [t * u / 100, PRODUIT], [Math.abs(t * u) / 100, PRODUIT],
          [t + u - t * u / 100, "Une erreur de signe s'est glissée en développant. Calcule directement le produit des deux coefficients, puis retire $1$."], [100 * k * m, CENT], [[t, u], "C'est l'évolution d'une seule année. On demande l'évolution sur les deux années : multiplie les deux coefficients."]);
        case 'Proportion de proportion': return E(
          [a + b, 'Tu as additionné. La deuxième proportion se prend dans le premier groupe, pas dans la population entière : on multiplie.'],
          [Math.abs(a - b), "C'est la différence des deux proportions. Prendre une proportion **d'une** proportion, c'est multiplier."],
          [(a + b) / 2, 'Tu as pris la moyenne. Le groupe cherché est une partie du premier groupe : sa proportion est plus petite que les deux autres.'], [100 - a * b / 100, AUTRES]);
        case 'Valeur initiale après deux évolutions': { const v = o.nombres(s.split('vaut alors')[1])[0]; return E(
          [v * k * m, Math.abs(k + m - 2) < 1e-9 ? 'Tu as multiplié la valeur finale. Pour remonter à la valeur de départ, on la divise par chacun des deux coefficients.' : 'Tu as appliqué les évolutions à la valeur finale. On cherche la valeur de départ : on divise par les coefficients.'],
          [v / (k + m - 1), 'Tu as additionné les deux taux avant de diviser. Le coefficient global est le **produit** des deux coefficients.'],
          [[v / m, v / k], "Tu n'as remonté qu'une seule évolution. Il y en a eu deux : il reste à diviser par l'autre coefficient."],
          [v * (2 - k) * (2 - m), 'Tu as appliqué les évolutions contraires. Pour remonter au départ, on divise par chaque coefficient.']); }
        case 'Évolution réciproque': return E(
          [-t, "Tu as gardé le même pourcentage en changeant de sens. Mais il s'appliquerait à une autre valeur : pour revenir au départ, on prend l'inverse du coefficient."],
          [[100 + t, 100 - t], ESSAI], [100 - 100 / k, `Le nombre est le bon, mais pas le sens. La grandeur a ${t > 0 ? 'augmenté' : 'diminué'} : pour la ramener au départ, dans quel sens doit-elle varier ?`], [100 / k, ECART],
          [100 * t / (t - 100), "Tu as utilisé le coefficient de l'évolution contraire. Calcule celui de l'évolution donnée, puis prends son inverse."], [200 / k - 200, ESSAI]);
        case 'Évolutions identiques répétées': { const n = Number((s.match(/pendant \$(\d+)\$/) || [])[1]), F = "Compte combien de fois le coefficient multiplicateur s'applique : il y a une année "; return E(
          [n * t, "Tu as multiplié le taux par le nombre d'années. Chaque évolution s'applique à une valeur déjà modifiée : c'est le coefficient que l'on répète, en puissance."],
          [100 * k ** (n - 1) - 100, `${F}oubliée.`], [100 * k ** (n + 1) - 100, `${F}de trop.`], [100 - 100 * k ** n, SENS], [100 * k ** n, CENT]); }
        case "Second taux d'évolution": { const S = "Tu as calculé avec les taux. Ce sont les coefficients qui se multiplient : le premier, multiplié par celui que l'on cherche, donne le coefficient global."; return E(
          [u - t, S], [t - u, S], [t + u, S], [100 - 100 * m / k, "Le nombre est le bon, mais pas le sens. Compare à $1$ le coefficient de la deuxième année : est-ce une hausse ou une baisse ?"], [100 * m / k, ECART],
          [100 * k * m - 100, 'Tu as multiplié les deux coefficients. Le coefficient global est déjà un produit : pour retrouver un facteur, on divise.']); }
        default: return [];
      }
    },

    familles_2N5() {
      return {
        1: [
          () => {
            const [g, v, D, bas] = pick(PASSAGES), [a, k] = cherche(() => [pick(D), pick([1.1, 1.2, 1.25, 1.3, 1.4, 1.5, ...(bas ? [0.9, 0.8, 0.75, 0.7, 0.6, 0.5] : [1.75, 2.5])])], ([x, y]) => entier(x * y)), b = R(a * k);
            return exo({
              title: 'Coefficient lu sur un schéma', skill: 'Calculer un coefficient multiplicateur',
              statement: `${g} passe de $${nb(a)}$${v} à $${nb(b)}$${v}.${schema([['départ', txt(a) + v], '× ?', ['arrivée', txt(b) + v]])}**Quel nombre remplace le point d'interrogation ?**`,
              answer: rep(k), hint1: "La flèche dit « multiplier ». Par combien multiplie-t-on le départ pour obtenir l'arrivée ?", hint2: `Le coefficient est le quotient arrivée ÷ départ : calcule $${nb(b)} \\div ${nb(a)}$.`,
              solution: `Le coefficient multiplicateur est le quotient arrivée ÷ départ :\n\n$$\\dfrac{${nb(b)}}{${nb(a)}} = ${nb(k)}$$\n\nIl est plus ${k > 1 ? 'grand' : 'petit'} que $1$ : c'est une ${k > 1 ? 'hausse' : 'baisse'}, de ${P(R(Math.abs(k - 1) * 100))}. On vérifie : $${nb(a)} \\times ${nb(k)} = ${nb(b)}$.`,
              fautes: dits(k,
                [a / b, "Tu as divisé le départ par l'arrivée. Avec ce nombre, on irait de l'arrivée vers le départ : la flèche va dans l'autre sens."],
                [[b - a, a - b], "C'est la variation : elle s'ajoute au départ, ou elle s'en retire. La flèche porte le signe « × » : cherche par combien on **multiplie**."],
                [[k - 1, 1 - k, 100 * k - 100, 100 - 100 * k], "C'est le taux d'évolution. Multiplier le départ par ce nombre ne donnerait pas la valeur d'arrivée : essaie."])
            });
          },
          () => {
            const [s, c, v, D] = pick(TOUTS), [N, p] = cherche(() => [pick(D), pick([20, 25, 30, 40, 60, 70, 75, 80])], ([x, y]) => entier(x * y / 100) && x * y !== 1e4 && y * (x + 100) !== 100 * x), n = N * p / 100, w = 3 * p, trait = { c: C.gris, w: 1.4 };
            return exo({
              title: 'Retrouver le tout', skill: "Calculer un tout à partir d'une partie et de sa proportion",
              statement: mets(s, `$${nb(n)}$`, P(p)) + fig(`Une bande entière, notée ?${v}. Une partie de la bande, ${p} %, est coloriée : ${txt(n)}${v}.`,
                rect(0, 0, 300, 38, { fond: C.gris, f: 0.08, c: C.gris, w: 1.5 }) + rect(0, 0, w, 38, { fond: C.bleu, f: 0.25, c: C.bleu }) + T(w / 2, 24, txt(n) + v, { t: 15, g: 700 }) + T(w / 2, 56, `${p} %`, { c: C.bleu, g: 700 })
                + L(0, -10, 300, -10, trait) + L(0, -15, 0, -5, trait) + L(300, -15, 300, -5, trait) + T(150, -17, `?${v}`, { t: 15, g: 700 })),
              answer: rep(N), hint1: `$${nb(n)}$, c'est la partie coloriée. On cherche la bande entière, qui est plus longue.`, hint2: `Proportion × tout = partie. Donc le tout est le quotient $${nb(n)} \\div ${nb(p / 100)}$.`,
              solution: `$${nb(n)}$ est la partie, et sa proportion est $${nb(p / 100)}$. Le tout est le quotient partie ÷ proportion :\n\n$$\\dfrac{${nb(n)}}{${nb(p / 100)}} = ${nb(N)}$$\n\n${mets(c, `$${nb(N)}$`)} On vérifie : $${nb(p / 100)} \\times ${nb(N)} = ${nb(n)}$.`,
              fautes: dits(N,
                [n * p / 100, `Tu as pris ${P(p)} de la partie. Le tout est plus grand que la partie : ici, on **divise** par la proportion.`],
                [n * (100 + p) / 100, `Tu as augmenté la partie de ${P(p)}. Or ces ${P(p)} se prennent sur le tout, que l'on ne connaît pas encore.`],
                [N - n, "C'est la partie qui n'est pas coloriée. On cherche la bande entière."],
                [n + p, "Tu as additionné la partie et le pourcentage. Un pourcentage n'est pas une quantité : il dit quelle fraction du tout on a prise."])
            });
          },
          () => {
            const [s, des, fin, min, max] = pick(SUR), [n, d] = cherche(() => { const x = pick([5, 8, 20, 25, 40, 50]); return [rnd(2, x - 1), x]; }, ([x, y]) => 2 * x !== y && x / y >= min && x / y <= max), p = R(100 * n / d);
            return exo({
              title: 'Une fraction en pourcentage', skill: "Passer d'une fraction à un pourcentage",
              statement: `${mets(s, `$${n}$`, `$${d}$`)}\n\n**Quel pourcentage ${des} est-ce ?** Répondre en %.`,
              answer: rep(p), hint1: `« Pour cent » veut dire « sur $100$ ». Ici, on compte sur $${d}$ : ramène à $100$.`, hint2: `Calcule la proportion en nombre décimal, $${n} \\div ${d}$, puis multiplie-la par $100$.`,
              solution: `La proportion est le quotient partie ÷ tout :\n\n$$\\dfrac{${n}}{${d}} = ${nb(R(n / d))} = ${nb(p)}\\,\\%$$\n\n${P(p)} ${des} ${fin}.`,
              fautes: dits(p,
                [100 * d / n, 'Tu as divisé le tout par la partie. Une partie ne peut pas dépasser $100\\,\\%$ du tout : on divise la partie par le tout.'],
                [n, `« $${n}$ sur $${d}$ » n'est pas « $${n}$ sur $100$ ». Combien cela ferait-il sur $100$ ?`],
                [100 - p, "C'est le pourcentage du reste. Relis la question : quelle partie compte-t-on ?"])
            });
          }
        ],
        2: [
          () => {
            const n = rnd(2, 3), ev = rnd(0, 1), noms = ['proportion', 'évolution'];
            const q = multi({
              titre: 'Proportion ou évolution ?', competence: 'Distinguer une proportion et une évolution', sujet: 'Chacune de ces cinq phrases contient un pourcentage.', question: `Dans quelles phrases le pourcentage exprime-t-il une ${noms[ev]} ?`,
              propositions: [...tire(PARTS, 5 - n).map((x) => [x, 0]), ...tire(CHANGE, n).map((x) => [x, 1])].map(([[t, v, p], e]) => ({ t: `« ${mets(t, P(pick(v)))} »`, v: e === ev, p })),
              indice: 'Pour chaque phrase, cherche ce que le pourcentage compare : une partie et son tout, ou une valeur avant et après un changement ?', indice2: 'Une évolution compare deux moments, avant et après. Une proportion compare une partie à son tout, même si la phrase parle d\'une hausse ou d\'une réduction.'
            });
            q.solution = q.solution.replace(/Juste\.\*\*/g, `Une ${noms[ev]}.**`).replace(/Faux\.\*\*/g, `Une ${noms[1 - ev]}.**`);
            // phrases pièges : une proportion, dite avec un mot d'évolution. Message sans « ce » ni « de », que js/fautes.js prendrait pour les réponses CE et DE
            q.fautes = [...q.statement.matchAll(/\*\*([A-E])\.\*\* «[^»]*(?:augmenter|réduction)\. »/g)].map(([, x]) => ({ a: new RegExp(ev ? `^(?!auc).*${x}(?!t)` : `^[^${x}]*$`, 'i'), m: `Relis la phrase ${x} : elle parle d'une hausse ou d'une réduction, mais qui compte-t-on, et parmi qui ?` }));
            return q;
          },
          () => {
            const [V, X, s, c] = pick(CALCULS), [d, t] = cherche(() => [pick(V), pick(X)], ([x, y]) => entier(x * y / 100)), p = Math.abs(t), h = R(p / 100), k = R(1 + t / 100), z = R(1 - t / 100), a = R(d * k), avant = rnd(1, 3) > 1, v = avant ? a : d, un = `Le coefficient multiplicateur est $1 ${t < 0 ? '-' : '+'} ${nb(h)} = ${nb(k)}$.`;
            const ch = (op, x) => `$${nb(v)} \\${op} ${nb(x)}$`, contraire = `$${nb(z)}$ est le coefficient d'une ${t < 0 ? 'hausse' : 'baisse'} de ${P(p)}. Relis le sens de l'évolution.`, bon = ch(avant ? 'div' : 'times', k);
            return qcm({
              title: 'Choisir le calcul', skill: 'Savoir quand multiplier et quand diviser par le coefficient',
              statement: `${mets(s[avant ? 0 : 1], P(p), `$${nb(v)}$`)}\n\n**Quel calcul donne le résultat ?**`, bon,
              faux: avant ? [
                [ch('times', z), `Appliquer l'évolution contraire ne ramène pas au départ : ces ${P(p)} se prendraient sur $${nb(v)}$, et non sur la valeur de départ.`],
                ...melange([[ch('times', k), `Ce calcul applique l'évolution une deuxième fois. Or $${nb(v)}$ est déjà la valeur d'arrivée : on cherche celle de départ.`], [ch('div', z), `Il faut bien diviser, mais ${contraire}`],
                  [ch('times', h), `$${nb(h)}$ est le taux seul. Le coefficient multiplicateur se calcule à partir de $1$.`]])
              ] : [
                [ch('times', z), `Il faut bien multiplier, mais ${contraire}`], [ch('div', k), "Diviser par le coefficient fait remonter au départ. Ici, on connaît le départ et l'on cherche l'arrivée."],
                [ch('times', h), 'Ce calcul donne la variation seule, pas la nouvelle valeur. Le coefficient multiplicateur se calcule à partir de $1$.']
              ],
              hint1: 'Fais le schéma : départ, coefficient, arrivée. Quelle case connaît-on ?', hint2: `${un} Vers l'arrivée, on multiplie. Vers le départ, on divise.`,
              solution: `${un}${schema([['départ', avant ? '?' : txt(d)], `× ${txt(k)}`, ['arrivée', avant ? txt(a) : '?']])}On cherche ${avant ? 'le départ : on remonte la flèche, donc on **divise**' : "l'arrivée : on suit la flèche, donc on **multiplie**"}.\n\n${bon.slice(0, -1)} = ${nb(avant ? d : a)}$. ${mets(c, `$${nb(d)}$`, `$${nb(a)}$`)}`
            });
          },
          () => {
            const [g, min, max] = pick(POINTS), [a, b] = cherche(() => [rnd(min, max), rnd(min, max)], ([x, y]) => Math.abs(y - x) > 1 && Math.abs(y - x) < x / 2 && entier(1000 * y / x)), e = Math.abs(b - a), sens = b > a ? 'hausse' : 'baisse', r = R(100 * e / a);
            return exo({
              title: 'Points ou pourcentage ?', skill: "Distinguer une variation en points et un taux d'évolution",
              statement: `En six ans, ${g} passe de ${P(a)} à ${P(b)}. Un journal titre : « Une ${sens} de ${P(e)} ».\n\n**Quelle est la vraie ${sens}, en % ?**`,
              answer: rep(r), hint1: "Le journal a calculé une différence. À quelle valeur faut-il la comparer pour obtenir un taux d'évolution ?", hint2: `L'écart est $${e}$ et le départ est $${a}$ : calcule $${e} \\div ${a}$, puis écris le résultat en pourcentage.`,
              solution: `L'écart est de $${Math.max(a, b)} - ${Math.min(a, b)} = ${e}$ **points** de pourcentage. Le taux d'évolution compare cet écart à la valeur de départ :\n\n$$\\dfrac{${e}}{${a}} = ${nb(R(r / 100))}$$\n\nC'est une ${sens} de ${P(r)}. Le journal devait écrire « $${e}$ points », ou « ${P(r)} ».`,
              fautes: dits(r,
                [e, "C'est l'écart annoncé par le journal : il se compte en **points** de pourcentage. Compare-le à la valeur de départ."],
                [100 * e / b, "Tu as divisé l'écart par la valeur d'arrivée. Un taux d'évolution se calcule sur la valeur de **départ**."], [100 * b / a, CENT])
            });
          }
        ],
        3: [
          () => {
            const [axe, quoi] = pick(SERIES), an = rnd(2018, 2021), V = pick(SUITES), h = V.slice(1).map((x, i) => x - V[i]), rang = (l) => l.indexOf(Math.max(...l)), m = rang(h), i = rang(h.map((x, k) => x / V[k])), de = (k) => `e ${an + k} à ${an + k + 1}`;
            return qcm({
              title: 'La plus forte hausse en pourcentage', skill: "Comparer des taux d'évolution lus sur un diagramme",
              statement: `Le diagramme donne ${quoi}, de ${an} à ${an + 4}.${barres({ noms: V.map((x, k) => an + k), valeurs: V, pas: 20, axe })}**Quand la hausse, en pourcentage, a-t-elle été la plus forte ?**`,
              bon: `D${de(i)}`, faux: [m, ...[0, 1, 2, 3].filter((k) => k !== i && k !== m)].map((k) => [`D${de(k)}`, k === m
                ? `C'est la plus forte hausse en nombre : $+${h[k]}$. Mais elle part de $${V[k]}$. En pourcentage, on compare chaque hausse à sa valeur de départ.`
                : `Ici, on passe de $${V[k]}$ à $${V[k + 1]}$. ${h[k] < 0 ? "C'est une baisse, et l'on cherche une hausse." : 'Calcule le quotient arrivée ÷ départ, puis compare-le à ceux des autres années.'}`]),
              hint1: 'Gagner $20$ ne compte pas autant quand on part de $20$ ou de $100$. À quoi faut-il comparer chaque hausse ?', hint2: 'Pour chaque année, calcule le quotient arrivée ÷ départ. Le plus grand coefficient donne la plus forte hausse en pourcentage.',
              solution: `On calcule le coefficient multiplicateur de chaque année.${tableau([['Années', 'Coefficient'], ...h.map((x, k) => [`${an + k} à ${an + k + 1}`, `$\\dfrac{${V[k + 1]}}{${V[k]}} ${G.eqOrApprox(V[k + 1], V[k])}$`])])}Le plus grand coefficient est celui d${de(i)} : la hausse est ${entier(100 * h[i] / V[i]) ? 'de' : "d'environ"} ${P(R(100 * h[i] / V[i], 0))}. D${de(m)}, la variation absolue est plus forte, $+${h[m]}$, mais on part d'une valeur plus grande.`
            });
          },
          () => {
            const [f, v, quoi, D, choix, notes] = pick(BOUCLES), prod = (l) => R(l.reduce((c, e) => c * e, 1)), [d, K, n] = cherche(() => [pick(D), pick(choix), rnd(2, 3)], ([x, l, y]) => { let z = x; for (let i = 0; i < y; i++) for (const c of l) z *= c; return z === R(z, f === 'hauteur' ? 1 : 0); }); // la machine renvoie exactement ce nombre
            const k = prod(K), r = R(d * k ** n), etapes = [...Array(n + 1).keys()].map((i) => R(d * k ** i)), produit = K.map((x) => nb(x)).join(' \\times ');
            return exo({
              title: "Lire une boucle Python d'évolutions", skill: 'Suivre une boucle qui répète une évolution',
              statement: `${quoi}${programme([`def ${f}(${v}, n):`, '    for k in range(n):', ...K.map((x, i) => `        ${v} = ${v} * ${x}${notes ? `  # ${notes[i]}` : ''}`), `    return ${v}`], 'python')}**Quel nombre l'appel \`${f}(${d}, ${n})\` renvoie-t-il ?** Ne pas arrondir.`,
              answer: rep(r), hint1: `Suis la variable \`${v}\`. Combien de fois la boucle tourne-t-elle, et que se passe-t-il à chaque tour ?`, hint2: `Après le premier tour, \`${v}\` vaut $${nb(d)} \\times ${produit} = ${nb(etapes[1])}$. Continue à partir de cette valeur.`,
              solution: `La boucle fait $${n}$ tours. À chaque tour, la variable \`${v}\` est multipliée par $${produit}${K.length > 1 ? ` = ${nb(k)}` : ''}$.${tableau([['Tour', `\`${v}\``], ...etapes.map((x, i) => [i ? `$${i}$` : 'départ', `$${nb(x)}$`])])}L'appel renvoie $${nb(r)}$, c'est-à-dire $${nb(d)} \\times ${nb(k)}^${n}$.`,
              fautes: dits(r,
                [etapes.slice(1, n), `C'est la valeur avant la fin de la boucle : \`range(${n})\` répète les instructions en retrait $${n}$ fois.`], [d * k ** (n + 1), `Il y a un tour de trop : avec \`range(${n})\`, la boucle fait $${n}$ tours.`],
                [d * (1 + n * K.reduce((c, e) => c + e - 1, 0)), 'Tu as additionné les taux. À chaque tour, la variable est **multipliée**, et le tour suivant repart de cette nouvelle valeur.'],
                [d * k * n, `Tu as multiplié par le nombre de tours. La multiplication par $${nb(k)}$ se répète : c'est une puissance, pas un produit par $${n}$.`],
                [K[1] ? [d * K[0] ** n, d * K[0] ** n * K[1]] : [], 'Les deux multiplications sont en retrait dans la boucle : elles sont faites toutes les deux, à chaque tour.'])
            });
          },
          () => {
            const [[u, v, w], s, c, A, X] = pick(PARMI), [p, x] = cherche(() => [pick(A), pick(X)], ([a, b]) => entier(a * b / 10)), y = R(p * x / 100), cent = entier(y) ? 100 : 1000;
            return exo({
              title: 'Retrouver la proportion qui manque', skill: "Utiliser une proportion de proportion à l'envers",
              statement: `${mets(s, P(p), P(y))} Répondre en %.`,
              answer: rep(x), hint1: "Les deux pourcentages de l'énoncé se prennent sur le même tout. Sur quel groupe porte la question ?", hint2: `Imagine $${nb(cent)}$ ${u} : $${nb(p * cent / 100)}$ ${v}, dont $${nb(R(y * cent / 100))}$ ${w}.`,
              solution: `Le dernier groupe est inclus dans le deuxième. Le schéma est le même que pour deux évolutions :${schema([[u, '100 %'], `× ${txt(p / 100)}`, [v, `${txt(p)} %`], '× ?', [w, `${txt(y)} %`]])}La proportion cherchée est donc le quotient :\n\n$$\\dfrac{${nb(R(y / 100))}}{${nb(p / 100)}} = ${nb(x / 100)}$$\n\n${mets(c, P(x))}`,
              fautes: dits(x,
                [p * y / 100, `Tu as multiplié les deux pourcentages. Mais ${P(y)} est déjà le produit des deux proportions : pour retrouver un facteur, on divise.`],
                [y, 'Ce pourcentage se prend sur le tout. Relis la question : elle porte sur une partie seulement.'],
                [p - y, 'Tu as soustrait les deux pourcentages. Pour savoir quelle part un groupe représente dans un autre, on divise.'],
                [100 * p / y, "Tu as divisé dans l'autre sens. Une partie ne peut pas dépasser $100\\,\\%$ du groupe qui la contient."])
            });
          }
        ],
        4: [
          () => {
            const [g, u, dm, un, l] = pick(PAQUETS), [a, b] = cherche(() => { const y = pick(l); return [R(y * pick([1.05, 1.1, 1.12, 1.15, 1.2, 1.25])), y]; }, ([x]) => x % (dm > 100 ? 5 : 1) === 0 && x !== 625), r = R(100 * a / b - 100), euros = (x) => (entier(x) ? nb(x) : x.toFixed(2).replace('.', '{,}'));
            const x = cherche(() => R(pick([2, 4, 5, 10, 20]) * a / dm), (v) => v >= 1.5 && v <= 6 && entier(20 * v)); // au départ, un nombre entier d'euros le kilogramme
            return exo({
              title: 'Même prix, paquet plus petit', skill: "Calculer l'évolution d'un quotient",
              statement: `${g} contenait $${nb(a)}$ ${u}. Le fabricant n'en met plus que $${nb(b)}$ ${u}, sans changer le prix.\n\n**De quel pourcentage le prix au ${un} a-t-il augmenté ?**`,
              answer: rep(r), hint1: `Le résultat ne dépend pas du prix. Choisis-en un, par exemple $${euros(x)}$ €, et calcule les deux prix au ${un}.`, hint2: `Le prix au ${un} est un quotient. Le prix ne change pas, mais la quantité est multipliée par $${frac(b, a)}$ : que devient le quotient ?`,
              solution: `Le prix au ${un} est le quotient prix ÷ quantité. Le prix ne change pas ; la quantité est multipliée par $${frac(b, a)}$. Le quotient est donc multiplié par l'inverse :\n\n$$${frac(a, b)} = ${nb(R(a / b))}$$\n\nLe prix au ${un} a augmenté de ${P(r)}. Cette hausse discrète s'appelle la « réduflation ».\n\nOn vérifie avec un prix de $${euros(x)}$ € : le prix au ${un} passe de $${euros(R(x * dm / a))}$ € à $${euros(R(x * dm / b))}$ €.`,
              fautes: dits(r,
                [100 - 100 * b / a, `C'est la baisse de la quantité. Le prix au ${un} est un quotient : quand la quantité est multipliée par un nombre, il est **divisé** par ce nombre.`],
                [0, `Le prix du produit n'a pas changé, mais on en a moins pour ce prix : le ${un}, lui, coûte plus cher.`],
                [100 * a / b, CENT], [a - b, `C'est la quantité perdue. On demande de combien, en pourcentage, le prix au ${un} a augmenté.`])
            });
          },
          () => {
            const [f, sec, x, y] = pick(SECHAGE), de = (/^a/.test(sec) ? "d'" : 'de ') + sec, z = 100 - x, r = (m) => R(m * z / (100 - y)), m = cherche(() => pick([5, 10, 12, 15, 20, 25, 30, 40, 50]), (v) => entier(10 * r(v)) && r(v) !== 1), s = R(m * z / 100), w = 3 * z, e = w * y / (100 - y);
            return exo({
              title: 'Sécher des fruits', skill: 'Trouver ce qui ne change pas dans une transformation',
              statement: `Des ${f} contiennent ${P(x)} d'eau. On en fait sécher $${m}$ kg. Après le séchage, l'eau ne représente plus que ${P(y)} de la masse.\n\n**Quelle masse ${de} obtient-on, en kg ?**`,
              answer: rep(r(m)), hint1: "Le séchage retire de l'eau, et seulement de l'eau. Quelle masse reste la même, avant et après ?", hint2: `La matière sèche pèse $${nb(z / 100)} \\times ${m} = ${nb(s)}$ kg. Quelle proportion de la masse finale représente-t-elle ?`,
              solution: `Le séchage ne retire que de l'eau : la masse de **matière sèche** ne change pas.${fig(`Deux bandes. En haut, avant le séchage : une partie de matière sèche et une longue partie d'eau, ${m} kg en tout. En bas, après : la même partie de matière sèche et une petite partie d'eau, ? kg en tout.`,
                [[0, 300 - w, `avant : ${m} kg`], [66, e, 'après : ? kg']].map(([h, eau, t]) => T(0, h - 8, t, { a: 'start', g: 700 }) + rect(0, h, w, 28, { fond: C.orange, f: 0.35, c: C.orange }) + rect(w, h, eau, 28, { fond: C.bleu, f: 0.2, c: C.bleu })).join('')
                + T(w / 2 + 150, 19, 'eau', { c: C.bleu }) + T(w + e + 8, 85, 'eau', { a: 'start', c: C.bleu }) + T(0, 114, 'matière sèche : la même masse', { a: 'start', c: C.orange }))}Avant, l'eau représente ${P(x)} de la masse, donc la matière sèche ${P(z)} : $${nb(z / 100)} \\times ${m} = ${nb(s)}$ kg.\n\nAprès, l'eau représente ${P(y)} de la masse, donc ces $${nb(s)}$ kg en sont ${P(100 - y)}. On cherche le tout :\n\n$$\\dfrac{${nb(s)}}{${nb((100 - y) / 100)}} = ${nb(r(m))}$$\n\nOn obtient $${nb(r(m))}$ kg ${de}.`,
              fautes: dits(r(m),
                [m * (z + y) / 100, "Tu as soustrait les deux pourcentages d'eau. Mais ils ne se prennent pas sur la même masse : l'un avant le séchage, l'autre après."],
                [s, `C'est la masse de matière sèche. Les ${sec} contiennent encore un peu d'eau : quelle proportion de leur masse la matière sèche représente-t-elle ?`],
                [s * (100 + y) / 100, `Tu as ajouté ${P(y)} de la matière sèche. Or ces ${P(y)} se prennent sur la masse finale, celle que l'on cherche.`],
                [m * y / 100, `Tu as pris ${P(y)} de la masse de départ. Ce pourcentage concerne la masse finale, et il s'agit de l'eau.`])
            });
          },
          () => {
            const [g, D, X] = pick(DEUX), [a, t] = cherche(() => [pick(D), pick(X)], ([d, x]) => entier(d * (100 + x) ** 2 / 10000)), p = Math.abs(t), k = R(1 + t / 100), z = R(k * k), b = R(a * z), mot = t < 0 ? 'baisse' : 'hausse', e = Math.abs(z - 1);
            return exo({
              title: 'Deux évolutions identiques à retrouver', skill: 'Retrouver un taux répété deux fois',
              statement: `En deux ans, ${g} passe de $${nb(a)}$ à $${nb(b)}$. La ${mot}, en pourcentage, a été la même chacune des deux années.\n\n**De quel pourcentage est cette ${mot} annuelle ?**`,
              answer: rep(p), hint1: "Appelle $CM$ le coefficient d'une année. Par quel nombre le départ est-il multiplié au bout de deux ans ?", hint2: `Le coefficient des deux années est $${nb(b)} \\div ${nb(a)} = ${nb(z)}$. Il est égal à $CM \\times CM$.`,
              solution: `Soit $CM$ le coefficient d'une année. En deux ans, on multiplie deux fois par $CM$ :\n\n$$CM^2 = \\dfrac{${nb(b)}}{${nb(a)}} = ${nb(z)}$$\n\nUn coefficient multiplicateur est positif, donc $CM = \\sqrt{${nb(z)}} = ${nb(k)}$.${schema([['départ', txt(a)], `× ${txt(k)}`, ['1 an', txt(R(a * k))], `× ${txt(k)}`, ['2 ans', txt(b)]], `× ${txt(z)}`)}C'est une ${mot} de ${P(p)} par an.`,
              fautes: dits(p,
                [e * 50, `Tu as partagé l'évolution totale en deux. Mais la deuxième ${mot} s'applique à une valeur déjà modifiée : cherche un nombre qui, multiplié par lui-même, donne le coefficient global.`],
                [e * 100, "C'est l'évolution sur les deux années. On cherche celle d'une seule année, faite deux fois de suite."],
                [[z * 50, Math.abs(z * 50 - 100)], "Tu as divisé le coefficient global par $2$. Appliquer deux fois un coefficient, c'est l'élever au carré."], [100 * k, ECART])
            });
          },
          () => {
            const g = pick(['un potager', 'une affiche', 'une serre', 'un parking', 'une pelouse', 'une terrasse']), [x, y] = cherche(() => [pick([10, 20, 25, 30, 40, 50]), pick([-40, -30, -25, -20, -15, -10, 10, 20])], ([c, d]) => { const e = Math.abs(c + d + c * d / 100); return e >= 2 && e !== Math.abs(c + d) && Math.abs(Math.abs(c * d) - 100 * e) > 1e-6; });
            const k = R(1 + x / 100), m = R(1 + y / 100), z = R(k * m), t = R(100 * z - 100), va = (v) => (v > 0 ? 'augmente' : 'diminue'), s = (v) => `${v > 0 ? '+' : '\u2212'} ${Math.abs(v)} %`;
            return exo({
              title: "L'aire d'un rectangle modifié", skill: 'Appliquer deux coefficients à un produit',
              statement: `On redessine ${g} rectangulaire. Sa longueur augmente de ${P(x)} et sa largeur ${va(y)} de ${P(Math.abs(y))}. Le nouveau contour est en pointillés.${fig(`Un rectangle en trait plein et le rectangle redessiné, en pointillés, avec un coin commun. Longueur : ${s(x)}. Largeur : ${s(y)}.`,
                rect(0, 0, 150, 90, { fond: C.bleu, f: 0.12, c: C.bleu }) + rect(0, 0, 150 * k, 90 * m, { c: C.rouge, d: '6 4' }) + T(75 * (1 + k), -9, s(x), { c: C.rouge }) + T(-8, 45 * (1 + m) + 5, s(y), { a: 'end', c: C.rouge }))}**Son aire ${va(t)}. De quel pourcentage ?**`,
              answer: rep(Math.abs(t)), hint1: "L'aire est un produit, longueur × largeur. Que devient-elle quand chaque facteur est multiplié par un nombre ?", hint2: `La longueur est multipliée par $${nb(k)}$ et la largeur par $${nb(m)}$. Essaie avec un rectangle de $10$ m sur $10$ m.`,
              solution: `La longueur est multipliée par $${nb(k)}$ et la largeur par $${nb(m)}$. Leur produit, l'aire, est donc multiplié par :\n\n$$${nb(k)} \\times ${nb(m)} = ${nb(z)}$$\n\n$${nb(z)} - 1 = ${nb(R(z - 1))}$ : l'aire ${va(t)} de ${P(Math.abs(t))}. C'est la même règle que pour deux évolutions successives.`,
              fautes: dits(Math.abs(t),
                [Math.abs(x + y), "Tu as ajouté les deux pourcentages, avec leur signe. L'aire est un produit : ce sont les coefficients multiplicateurs que l'on multiplie."],
                [Math.abs(x * y) / 100, PRODUIT], [100 * z, "C'est l'aire finale, en pourcentage de l'aire de départ. On demande l'écart avec $100\\,\\%$."])
            });
          },
          () => {
            const [g, h] = pick(ACHATS), [a, b, p] = cherche(() => [rnd(7, 22) * 5, rnd(2, 8) * 5, pick([20, 25, 30, 40, 50, 60])], ([x, y, z]) => x >= y + 10 && x + y !== 100 && entier(y * z / 100) && entier(10 * y * z / (x + y))), e = b * p / 100, S = a + b, r = R(100 * e / S);
            return exo({
              title: 'Une remise sur un seul article', skill: 'Calculer un taux global à partir des prix',
              statement: `Un magasin affiche : « $-${p}\\,\\%$ sur l'article le moins cher ». On achète ${g} à $${a}$ € et ${h} à $${b}$ €.\n\n**De quel pourcentage est la remise sur l'ensemble de l'achat ?**`,
              answer: rep(r), hint1: "La remise ne porte que sur un article. Combien d'euros économise-t-on ? Sur quel prix total ?", hint2: `On économise $${nb(p / 100)} \\times ${b} = ${e}$ €. Sans remise, on paierait $${a} + ${b} = ${S}$ €.`,
              solution: `La remise porte sur l'article à $${b}$ € : $${nb(p / 100)} \\times ${b} = ${e}$ €.\n\nSans remise, on paierait $${a} + ${b} = ${S}$ €. On compare l'économie à ce prix total :\n\n$$\\dfrac{${e}}{${S}} = ${nb(R(e / S))}$$\n\nLa remise sur l'ensemble est de ${P(r)}, loin des ${P(p)} affichés.`,
              fautes: dits(r,
                [p / 2, "C'est la moitié de la remise affichée. Ce serait juste avec deux articles au même prix : compare plutôt les euros économisés au prix total."],
                [p, "Cette remise ne porte que sur l'article le moins cher. Compare les euros économisés au prix des deux articles."],
                [e, "C'est la remise en euros. Pour un pourcentage, compare-la au prix des deux articles, avant la remise."],
                [100 * e / (S - e), 'Tu as divisé par le prix payé. Une remise se calcule sur le prix de départ, avant la remise.'],
                [100 * e / a, "Tu as comparé l'économie au prix d'un seul article. La question porte sur l'ensemble de l'achat."])
            });
          }
        ]
      };
    }
  });
})();
