/**
 * 3T1 (3e, Tableur) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/3T1.js, qui relit chaque feuille dans la description de la figure et exécute les formules.
 * Une réponse attendue ne commence jamais par « = » : le correcteur retire ce signe de ce que tape l'élève.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenom, prenoms, nb, txt, poly, liste, exo, qcm, ordre, multi } = G.atelier;
  const { C, T, L, rect, fig } = G.atelierFigures;
  const LET = 'ABCDEFGH', H = 26, MARGE = { fond: C.gris, f: 0.22, c: C.gris, w: 1 }, GRILLE = { c: C.gris, w: 1 };
  /** Formule en police de code */
  const k = (s) => `\`${s}\``;
  const suite = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  /** « B3 » donne [1, 2] */
  const pos = (c) => [LET.indexOf(c[0]), c.slice(1) - 1];
  const maj = (s) => s[0].toUpperCase() + s.slice(1);
  /** Formule recopiée de dl lignes vers le bas et de dc colonnes vers la droite ; seule : rang de la seule référence déplacée */
  const decale = (f, dl, dc, seule) => { let i = -1; return f.replace(/(\$?)([A-H])(\$?)(\d+)/g, (m, a, c, b, n) => (i++, seule !== undefined && seule !== i ? m : a + (a ? c : LET[LET.indexOf(c) + dc] || '?') + b + (b ? n : Number(n) + dl))); };
  /** Formule écrite comme un calcul, en LaTeX : chaque référence est remplacée par son nombre */
  const tex = (f, F) => f.replace(/^=/, '').replace(/,/g, '{,}').replace(/\//g, ' \\div ').replace(/\*/g, ' \\times ').replace(/[+-]/g, ' $& ').replace(/\$?([A-H])\$?(\d+)/g, (m, c, n) => nb(F[c + n]));
  /** Dans une figure, « $E$ » serait lu comme une formule de maths : chaque dollar est isolé */
  const brut = (s) => String(s).replace(/</g, '&lt;').replace(/\$/g, () => '<tspan>$</tspan>');

  /**
   * Feuille de calcul dessinée. w : largeurs des colonnes (321 en tout au plus) ; lignes : cases (nombre à droite, texte à gauche, '' vide).
   * o.sel : [cellule choisie, contenu écrit dans la barre de formule] ; o.plage : cellules coloriées, « B2:C4 » ; o.titres : rang de la ligne des titres, en gras.
   */
  const feuille = (w, lignes, o = {}) => {
    const X = (j) => 24 + w.slice(0, j).reduce((s, x) => s + x, 0), Y = (i) => 21 + H * i, large = X(w.length);
    const [sc, sl] = o.sel ? pos(o.sel[0]) : [], [p, q] = o.plage ? o.plage.split(':').map(pos) : [];
    const marge = (oui) => (oui ? { ...MARGE, fond: C.bleu, f: 0.3 } : MARGE), vide = lignes.every((l) => !l.length);
    let s = rect(0, 0, 24, 21, MARGE), dit = vide ? `Feuille de calcul vide, ${w.length} colonnes et ${lignes.length} lignes.` : 'Feuille de calcul.';
    w.forEach((l, j) => { s += rect(X(j), 0, l, 21, marge(j === sc)) + T(X(j) + l / 2, 15, LET[j], { t: 13 }); });
    lignes.forEach((cases, i) => {
      s += rect(0, Y(i), 24, H, marge(i === sl)) + T(12, Y(i) + 18, i + 1, { t: 13 });
      w.forEach((l, j) => {
        const v = cases[j] === undefined ? '' : cases[j], dans = p && j >= p[0] && j <= q[0] && i >= p[1] && i <= q[1];
        s += rect(X(j), Y(i), l, H, dans ? { ...GRILLE, fond: C.bleu, f: 0.28 } : GRILLE);
        if (v !== '') s += typeof v === 'number' ? T(X(j) + l - 6, Y(i) + 18, txt(v), { a: 'end', t: 14 }) : T(X(j) + 5, Y(i) + 18, brut(v), { a: 'start', t: 13, g: i === (o.titres || 0) ? 700 : 500 });
      });
      if (!vide) dit += ` Ligne ${i + 1} : ${w.map((_, j) => (cases[j] === undefined || cases[j] === '' ? 'vide' : typeof cases[j] === 'number' ? txt(cases[j]) : cases[j])).join(', ')}.`;
    });
    if (p) { s += rect(X(p[0]), Y(p[1]), X(q[0] + 1) - X(p[0]), H * (q[1] - p[1] + 1), { c: C.bleu, w: 2.6 }); dit += ` Les cellules coloriées vont de la colonne ${LET[p[0]]} à la colonne ${LET[q[0]]}, et de la ligne ${p[1] + 1} à la ligne ${q[1] + 1}.`; }
    if (o.sel) {
      const x = X(sc), y = Y(sl);
      s += rect(0, -34, 42, 26, GRILLE) + T(21, -16, o.sel[0], { t: 14, c: C.bleu }) + rect(48, -34, large - 48, 26, GRILLE) + T(56, -16, brut(o.sel[1]), { a: 'start', t: 14, c: C.bleu })
        + rect(x, y, w[sc], H, { c: C.bleu, w: 2.6 }) + rect(x + w[sc] - 4, y + H - 4, 7, 7, { fond: C.bleu, f: 1, c: C.fond, w: 1 });
      dit += ` La cellule ${o.sel[0]} est choisie. Barre de formule : ${o.sel[1]}`;
    }
    return fig(dit, s);
  };

  // ------------------------------------------------------------------ données
  /** jour : le matin est plus froid que le soir, et midi est le moment le plus chaud. Tableaux à double entrée : a présentation, r titres des lignes, c titres des colonnes, q ce que contient une case, v valeurs possibles */
  const RELEVES = [
    { a: 'Voici les menus servis à la cantine.', r: ['Viande', 'Poisson', 'Végétarien'], c: ['6e', '5e', '4e', '3e'], q: (r, c) => `le nombre de menus « ${r} » servis aux élèves de ${c}`, v: [14, 96] },
    { a: 'Voici les températures relevées un jour d\'hiver, en degrés Celsius.', r: ['Brest', 'Lille', 'Metz', 'Nice'], c: ['Matin', 'Midi', 'Soir'], q: (r, c) => `la température du ${c.toLowerCase()} à ${r}`, v: [-5, 12], jour: [0, 8, 4] },
    { a: 'Voici les prêts d\'une médiathèque.', r: ['BD', 'Romans', 'Films', 'Revues'], c: ['Mars', 'Avril', 'Mai'], q: (r, c) => `le nombre de prêts « ${r} » en ${c.toLowerCase()}`, v: [21, 99] },
    { a: 'Voici les places vendues par un cinéma.', r: ['Adulte', 'Étudiant', 'Enfant'], c: ['Vendredi', 'Samedi', 'Dimanche'], q: (r, c) => `le nombre de places « ${r} » vendues le ${c.toLowerCase()}`, v: [35, 160] }
  ];
  /** Deux données et un calcul : t titres des colonnes, s signe du tableur, d tirage des deux données */
  const CALCULS = [
    { t: ['Filles', 'Garçons', 'Total'], s: '+', d: () => [rnd(8, 17), rnd(8, 17)] },
    { t: ['Longueur', 'Largeur', 'Aire'], s: '*', d: () => [rnd(6, 12), rnd(2, 5)] },
    { t: ['Prix (€)', 'Quantité', 'Total (€)'], s: '*', d: () => [rnd(3, 15), rnd(2, 9)] },
    { t: ['Avant (€)', 'Après (€)', 'Baisse (€)'], s: '-', d: () => [rnd(60, 90), rnd(32, 55)] }
  ];
  const calc = (s, a, b) => (s === '+' ? a + b : s === '-' ? a - b : a * b);
  const signe = { '+': '+', '-': '-', '*': '\\times' };
  /** Séries à résumer : n premières colonnes, u valeurs possibles, q questions et fonction qui y répond */
  const SERIES = [
    { a: 'Voici les temps de six nageurs sur 50\u00a0m, en secondes.', t: ['Couloir', 'Temps (s)'], n: suite(1, 6), u: [27, 44], q: [['le temps du vainqueur', 'MIN'], ['le temps du dernier nageur', 'MAX'], ['le temps moyen des nageurs', 'MOYENNE']] },
    { a: 'Voici le nombre d\'entrées d\'un musée, jour par jour.', t: ['Jour', 'Entrées'], n: ['Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'], u: [120, 480], q: [['le nombre d\'entrées de toute la semaine', 'SOMME'], ['le nombre moyen d\'entrées par jour', 'MOYENNE'], ['le nombre d\'entrées du jour le plus chargé', 'MAX'], ['le nombre d\'entrées du jour le plus calme', 'MIN']] },
    { a: 'Voici les temps d\'une course à vélo, en minutes. La case d\'un coureur qui a abandonné est vide.', t: ['Dossard', 'Temps (min)'], n: suite(11, 16), u: [48, 75], trous: true, q: [['le nombre de coureurs arrivés', 'NB'], ['le temps du premier', 'MIN']] },
    { a: 'Voici la hauteur de pluie tombée en six mois, en millimètres.', t: ['Mois', 'Pluie (mm)'], n: ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin'], u: [18, 97], q: [['la hauteur de pluie tombée en tout', 'SOMME'], ['la hauteur de pluie du mois le plus arrosé', 'MAX'], ['la hauteur de pluie moyenne par mois', 'MOYENNE']] }
  ];
  const FONCTIONS = {
    SOMME: 'Cette fonction additionne tous les nombres de la plage. La question porte-t-elle sur un total ?',
    MOYENNE: 'Cette fonction calcule une moyenne : la valeur que chacun aurait si tout était partagé également. Est-ce ce qu\'on demande ?',
    MAX: 'Cette fonction donne le plus grand nombre de la plage. Dans cette situation, à quoi correspond-il ?',
    MIN: 'Cette fonction donne le plus petit nombre de la plage. Dans cette situation, à quoi correspond-il ?',
    NB: 'Cette fonction compte les cases qui contiennent un nombre, sans regarder si ce nombre est grand ou petit.'
  };
  /** Formules à traduire : t titres des colonnes, d tirage des données, l [formule, ce qu'elle calcule, pourquoi] */
  const LECTURES = [
    { t: ['Longueur (m)', 'Largeur (m)'], de: 'd\'un terrain rectangulaire', d: () => [rnd(12, 30), rnd(5, 11)], l: [['=A2*B2', 'l\'aire du terrain, en m²', 'On multiplie la longueur par la largeur.'], ['=2*(A2+B2)', 'le périmètre du terrain, en m', 'On ajoute la longueur et la largeur, puis on multiplie par $2$ : c\'est le tour du terrain.'], ['=A2-B2', 'l\'écart entre la longueur et la largeur, en m', 'On soustrait la largeur de la longueur.'], ['=2*A2+B2', 'la somme de deux longueurs et d\'une seule largeur, en m', 'La multiplication est prioritaire : la longueur est comptée deux fois, la largeur une seule.']] },
    { t: ['Distance (km)', 'Durée (h)'], de: 'd\'un trajet', d: () => [30 * rnd(3, 9), rnd(2, 5)], l: [['=A2/B2', 'la vitesse moyenne, en km/h', 'On divise la distance par la durée.'], ['=B2*60', 'la durée du trajet, en minutes', 'Une heure fait $60$ minutes.'], ['=A2*1000', 'la distance, en mètres', 'Un kilomètre fait $1\\,000$ mètres.'], ['=B2*60/A2', 'le nombre de minutes pour parcourir 1\u00a0km', 'On convertit la durée en minutes, puis on la partage entre les kilomètres.']] },
    { t: ['Filles', 'Garçons'], de: 'd\'une classe', d: () => [rnd(14, 18), rnd(8, 13)], l: [['=A2+B2', 'le nombre d\'élèves de la classe', 'On réunit les filles et les garçons.'], ['=A2/(A2+B2)', 'la fréquence des filles dans la classe', 'On divise le nombre de filles par l\'effectif de toute la classe.'], ['=B2/(A2+B2)', 'la fréquence des garçons dans la classe', 'On divise le nombre de garçons par l\'effectif de toute la classe.'], ['=A2-B2', 'le nombre de filles en plus par rapport aux garçons', 'On soustrait les deux effectifs.']] },
    { t: ['Prix (€)', 'Quantité'], de: 'd\'un achat', d: () => [rnd(12, 30), rnd(3, 9)], l: [['=A2*B2', 'le prix total à payer', 'On multiplie le prix d\'un objet par le nombre d\'objets.'], ['=A2*B2-5', 'le prix total, après un seul bon de réduction de 5\u00a0€', 'La multiplication est prioritaire : on enlève $5$ € une seule fois, à la fin.'], ['=(A2-5)*B2', 'le prix total, si chaque objet coûte 5\u00a0€ de moins', 'La parenthèse passe en premier : on enlève $5$ € au prix de chaque objet.'], ['=A2*0,9', 'le prix d\'un seul objet, après une baisse de 10\u00a0%', 'Après une baisse de $10\\,\\%$, il reste $90\\,\\%$ du prix, soit $0{,}9$ fois le prix.']] },
    { t: ['Note 1', 'Note 2'], de: 'd\'un élève', d: () => [rnd(6, 11), rnd(12, 18)], l: [['=(A2+B2)/2', 'la moyenne des deux notes', 'On ajoute les deux notes, puis on divise leur somme par $2$.'], ['=(A2+2*B2)/3', 'la moyenne, si la note 2 a pour coefficient 2', 'La note 2 est comptée deux fois, et on divise par $1 + 2 = 3$.'], ['=B2-A2', 'le nombre de points gagnés de la note 1 à la note 2', 'On soustrait la première note de la deuxième.'], ['=A2+B2', 'le total des deux notes', 'On additionne les deux notes.']] }
  ];
  /** Recopies vers le bas (bas: 1) ou vers la droite : t titres, c cellule de départ, f formule, d données d'une ligne ou d'une colonne, q somme cumulée */
  const COPIES = [
    { bas: 1, t: ['Prix (€)', 'Quantité', 'Total (€)'], c: 'C2', f: 'A2*B2', d: () => [rnd(2, 15), rnd(2, 9)] },
    { bas: 1, t: ['Départ (km)', 'Arrivée (km)', 'Trajet (km)'], c: 'C2', f: 'B2-A2', d: (i) => { const a = 100 * i + rnd(110, 140); return [a, a + rnd(15, 60)]; } },
    { bas: 1, t: ['Matin', 'Midi', 'Soir', 'Total'], c: 'D2', f: 'SOMME(A2:C2)', d: () => [rnd(5, 30), rnd(5, 30), rnd(5, 30)] },
    { bas: 1, t: ['Jour', 'Km', 'Cumul'], c: 'C3', f: 'C2+B3', d: (i) => [i + 1, rnd(3, 14)], q: 1 },
    { t: ['Mois', 'Recettes', 'Dépenses', 'Solde'], c: 'B4', f: 'B2-B3', d: (i) => [i + 1, rnd(60, 95), rnd(20, 55)] },
    { t: ['Séance', 'Places', 'Prix (€)', 'Recette'], c: 'B4', f: 'B2*B3', d: (i) => [i + 1, rnd(20, 60), rnd(4, 9)] },
    { t: ['Jour', 'Km', 'Cumul'], c: 'C3', f: 'B3+C2', d: (i) => [i + 1, rnd(3, 14)], q: 1 }
  ];
  const somme = (l) => l.reduce((a, b) => a + b, 0);
  /** Valeur d'une formule sans parenthèses, ou d'une somme sur une ligne, dans la feuille F (lignes de cases) ; une case vide compte pour 0 */
  const valeur = (f, F) => {
    const lit = (c) => { const [a, y] = pos(c); return (F[y] || [])[a] || 0; };
    if (/SOMME/.test(f)) { const [[a, y], [b]] = f.match(/[A-H]\d+/g).map(pos); return somme(F[y].slice(a, b + 1)); }
    return somme(f.replace(/[=$]/g, '').match(/[-+*/]?[A-H]\d+/g).reduce((l, m) => { const v = lit(m.slice(-2)), s = m[0]; l.push(s === '*' ? l.pop() * v : s === '/' ? l.pop() / v : s === '-' ? -v : v); return l; }, []));
  };
  /** Une seule remarque par réponse fausse : la première l'emporte, et la bonne réponse n'en a jamais */
  const uniques = (rep, l) => { const vus = new Set([String(rep), 'NaN']); return l.map(({ a, m }) => ({ a: [].concat(a).map((x) => String(typeof x === 'number' ? Math.round(1000 * x) / 1000 : x)).filter((x) => !vus.has(x) && vus.add(x)), m })).filter((f) => f.a.length); };
  /**
   * Où placer les dollars ? Une cellule à fixer, puis aucune, puis deux. a présentation, haut lignes placées au-dessus du tableau [titre, min, max], t titres,
   * n noms des lignes (prénoms par défaut), v valeurs possibles des colonnes de données, total : somme de la colonne B sous le tableau,
   * r références lues sur la première ligne, fixe celles qu'il faut fixer, dit ce qu'elles contiennent, g écriture de la formule, q ce qu'on calcule
   */
  const FIXES = [[
    { a: 'Un club loue des vélos à l\'heure.', haut: [['Une heure (€)', 4, 9]], t: ['Client', 'Heures', 'Prix (€)'], v: [[2, 8]], r: ['B4', 'B1'], fixe: [0, 1], dit: ['le nombre d\'heures du client', 'le prix d\'une heure'], g: (x, y) => `${x}*${y}`, q: 'le prix payé par chaque client' },
    { a: 'Voici les voix obtenues par quatre candidats.', haut: [], t: ['Candidat', 'Voix', 'Fréquence'], v: [[12, 60]], total: 1, r: ['B2', 'B6'], fixe: [0, 1], dit: ['les voix du candidat', 'le total des voix'], g: (x, y) => `${x}/${y}`, q: 'la fréquence de chaque candidat' },
    { a: 'Un cycliste roule toujours à la même vitesse.', haut: [['Vitesse (km/h)', 14, 22]], t: ['Étape', 'Durée (h)', 'Km'], n: ['Lundi', 'Mardi', 'Jeudi', 'Samedi'], v: [[2, 7]], r: ['B4', 'B1'], fixe: [0, 1], dit: ['la durée de l\'étape', 'la vitesse'], g: (x, y) => `${x}*${y}`, q: 'la longueur de chaque étape' }
  ], [
    { a: 'Un collège commande du matériel de sport.', haut: [], t: ['Article', 'Prix (€)', 'Quantité', 'Total (€)'], n: ['Ballon', 'Corde', 'Maillot', 'Filet'], v: [[3, 20], [5, 30]], r: ['B2', 'C2'], fixe: [0, 0], dit: ['le prix de l\'article', 'la quantité de l\'article'], g: (x, y) => `${x}*${y}`, q: 'le montant à payer pour chaque article' },
    { a: 'Une boulangerie compte ses ventes du jour.', haut: [], t: ['Produit', 'Préparés', 'Vendus', 'Restants'], n: ['Pain', 'Brioche', 'Chausson', 'Tarte'], v: [[70, 99], [20, 65]], r: ['B2', 'C2'], fixe: [0, 0], dit: ['le nombre de pièces préparées', 'le nombre de pièces vendues'], g: (x, y) => `${x}-${y}`, q: 'le nombre de pièces restantes pour chaque produit' }
  ], [
    { a: 'Une salle d\'escalade fait payer une inscription, puis chaque séance.', haut: [['Inscription (€)', 10, 30], ['Séance (€)', 4, 9]], t: ['Client', 'Séances', 'Prix (€)'], v: [[3, 15]], r: ['B1', 'B4', 'B2'], fixe: [1, 0, 1], dit: ['le prix de l\'inscription', 'le nombre de séances du client', 'le prix d\'une séance'], g: (x, y, z) => `${x}+${y}*${z}`, q: 'le prix payé par chaque client' },
    { a: 'Un taxi fait payer une somme fixe, puis chaque kilomètre.', haut: [['Somme fixe (€)', 3, 8], ['Un km (€)', 2, 4]], t: ['Course', 'Km', 'Prix (€)'], n: ['Gare', 'Hôpital', 'Musée', 'Stade'], v: [[3, 18]], r: ['B1', 'B4', 'B2'], fixe: [1, 0, 1], dit: ['la somme fixe', 'le nombre de kilomètres de la course', 'le prix d\'un kilomètre'], g: (x, y, z) => `${x}+${y}*${z}`, q: 'le prix de chaque course' }
  ]];
  /** Nombres dont on cherche les diviseurs, rangés selon la quantité de diviseurs */
  const DIVISEURS = [[44, 45, 50, 52, 63, 68, 75, 76, 92, 98, 99], [40, 42, 54, 56, 66, 70, 78, 88, 102, 104, 105, 110, 114], [48, 80, 112], [72, 84, 90, 96, 108], [36, 64, 81, 100, 120]];
  /** Ventes : la recette dépend du prix ; d clients perdus par euro de plus */
  const VENTES = [
    { a: 'Un théâtre prévoit le nombre de places vendues selon leur prix.', t: 'Places', d: [10, 20] },
    { a: 'Un loueur prévoit le nombre de vélos loués selon le prix de la journée.', t: 'Vélos', d: [2, 3, 4] },
    { a: 'Un club prévoit le nombre de calendriers vendus selon leur prix.', t: 'Calendriers', d: [5, 6, 8] }
  ];
  /** Conjectures à démontrer : f formule de la feuille, v résultat, dit ce qu'on remarque, e étapes après « On appelle n… » */
  const multiple = (m, x) => `Or $${x}$ est un nombre entier : le résultat est donc un multiple de $${m}$.`;
  const PREUVES = [
    () => { const a = rnd(2, 7), m = a % 2 ? a : 2 * a, x = a % 2 ? `2n + ${a}` : `n + ${a / 2}`; return { f: `=(A2+${a})^2-A2^2`, v: (n) => 2 * a * n + a * a, dit: `des multiples de $${m}$`, e: [`La feuille calcule $(n + ${a})^2 - n^2$.`, `On développe : $n^2 + ${2 * a}n + ${a * a} - n^2$.`, `On réduit : $${2 * a}n + ${a * a}$.`, `On factorise : $${m} \\times (${x})$.`, multiple(m, x)] }; },
    () => { const c = pick([3, 5]), m = (c - 1) / 2, l = suite(1, c - 1); return { f: `=A2${l.map((i) => `+(A2+${i})`).join('')}`, v: (n) => c * (n + m), dit: `des multiples de $${c}$`, e: [`La feuille calcule $n${l.map((i) => ` + (n + ${i})`).join('')}$.`, `On enlève les parenthèses et on regroupe : $${c}n${l.map((i) => ` + ${i}`).join('')}$.`, `On réduit : $${c}n + ${c * m}$.`, `On factorise : $${c} \\times (n + ${m})$.`, multiple(c, `n + ${m}`)] }; },
    () => { const a = rnd(1, 5), b = rnd(a + 1, 7); return { f: `=(A2+${a})*(A2+${b})-A2*(A2+${a + b})`, v: () => a * b, dit: `égaux à $${a * b}$`, e: [`La feuille calcule $(n + ${a})(n + ${b}) - n(n + ${a + b})$.`, `On développe : $n^2 + ${b}n + ${a === 1 ? '' : a}n + ${a * b} - n^2 - ${a + b}n$.`, `On réduit : il reste $${a * b}$.`, `Il n'y a plus de $n$ : le résultat vaut $${a * b}$ pour tous les nombres entiers.`] }; }
  ];
  /** Effectifs à représenter */
  const GROUPES = [['Sport', 'leur sport préféré', ['Foot', 'Judo', 'Danse', 'Basket']], ['Langue', 'la langue qu\'ils aimeraient apprendre', ['Grec', 'Italien', 'Arabe', 'Chinois']], ['Animal', 'leur animal préféré', ['Chat', 'Chien', 'Lapin', 'Cheval']], ['Trajet', 'comment ils viennent au collège', ['À pied', 'Bus', 'Vélo', 'Voiture']]];
  /** Petit diagramme en barres, pour les choix d'un QCM */
  const barres = (noms, v) => {
    const u = 66 / Math.max(...v); let s = '';
    v.forEach((n, i) => { s += rect(42 * i + 6, -n * u, 30, n * u, { fond: C.bleu, f: 0.5, c: C.bleu, w: 1.4 }) + T(42 * i + 21, -n * u - 5, n, { t: 13 }) + T(42 * i + 21, 16, noms[i], { t: 12 }); });
    return fig(`Diagramme en barres. ${noms.map((n, i) => `${n} : ${v[i]}`).join(' ; ')}.`, s + L(0, 0, 42 * v.length, 0)).trim();
  };

  // ------------------------------------------------------------------ erreurs fréquentes dans les exercices plus anciens du chapitre
  /** Cases d'une feuille écrite en LaTeX dans l'énoncé : { A2: 5, B2: '=3*A2+4', C2: '' } */
  const cases = (s) => {
    const F = {};
    for (const [, n, l] of s.matchAll(/\\textbf\{(\d+)\} & (.*?) \\\\ \\hline/g)) l.split(' & ').forEach((c, j) => { const t = c.trim(), m = t.match(/^\\text(?:tt)?\{(.*)\}$/); F[LET[j] + n] = m ? m[1].replace(/\\\$/g, '$') : t === '' ? '' : Number(t.replace('{,}', '.').replace(/\\,/g, '')); });
    return F;
  };
  const PRIORITE = 'La multiplication passe avant l\'addition et la soustraction, dans une feuille de calcul comme sur le papier.', DEPART = 'C\'est la valeur de la cellule où la formule a été saisie. Écris la formule de la cellule demandée : que lit-elle ?', FIXE = 'Tu as décalé la référence écrite avec des dollars. Que devient-elle pendant une recopie ?', CARRE = 'Le produit de deux nombres négatifs est positif : vérifie le signe du carré.', BORNES = 'Les deux-points veulent dire « jusqu\'à » : la plage contient aussi les cellules situées entre ces deux-là.';

  Object.assign(G, {
    fautes_3T1(q, o) {
      const s = String(q.statement || ''), F = cases(s), f = String(Object.values(F).find((v) => /^=/.test(v)) || (s.match(/`(=[^`]+)`/) || [])[1] || ''), r = (s.match(/cellule [A-I](\d) \?/) || [])[1], u = (l) => uniques(q.answer, l), col = (c, a, b) => suite(a, b).map((i) => F[c + i]);
      // formule « =3*A2-4 » : coefficient a, nombre ajouté e
      const m = f.match(/^=(-?\d+)\*(?:[A-H]\d\*)?[A-H]\d([+-]\d+)$/) || ['', 1, (f.match(/[+-]\d+$/) || [0])[0]], a = Number(m[1]), e = Number(m[2]);
      switch (q.title) {
        case 'Tableur : calculer la valeur d\'une formule': { const x = F.A2; return u([{ a: a * (x + e), m: PRIORITE }, { a: a + x + e, m: 'L\'étoile est le signe de la multiplication. Tu as peut-être additionné.' }, { a: a * x, m: 'C\'est le résultat de la multiplication. La formule ne s\'arrête pas là.' }, { a: e - a * x, m: 'Vérifie le signe du produit : A2 contient-elle un nombre positif ou négatif ?' }]); }
        case 'Tableur : choisir la formule à saisir': return [
          { a: /^`[^=]/, m: 'Il manque le signe « = » au début : le tableur afficherait ce texte sans rien calculer.' }, { a: /^`=\(\d/, m: 'Avec cette formule, les frais sont comptés pour chaque place. Combien de fois le client les paie-t-il ?' }, { a: /^`=\d+\*\(A2\+\d/, m: 'Ici, les frais sont ajoutés au nombre de places, puis multipliés par le prix d\'une place. Les frais sont-ils un nombre de places ?' },
          { a: /^`=\d+\+A2\*/, m: 'Ici, ce sont les frais qui sont multipliés par le nombre de places. Quel prix dépend du nombre de places ?' }, { a: /^`=(2\*A2\+B2|A2\+B2\*2)`/, m: 'La multiplication est prioritaire : ici, un seul des deux côtés est doublé. Comment doubler toute la somme ?' },
          { a: '`=A2*B2`', m: 'Ce produit donne l\'aire du rectangle. Ici, on cherche la longueur de son tour.' }, { a: /^`=A2.*C2\/3`/, m: 'La division est prioritaire : ici, seule la troisième note est divisée par $3$. Comment diviser toute la somme ?' },
          { a: /\)\*3`/, m: 'Ici, la somme est multipliée par $3$. La moyenne de notes sur $20$ peut-elle être aussi grande ?' }, { a: '`=A2+B2+C2`', m: 'C\'est le total des trois notes. Il manque une étape pour obtenir leur moyenne.' }];
        case 'Tableur : priorités et nombres relatifs dans une formule': {
          const [x, y, c] = [F.A2, F.B2, F.C2], carre = /A2\*A2/.test(f), g = /-B2/.test(f) ? -1 : 1, d = carre ? x * x : x, par = /\(/.test(f);
          const signes = y > 0 ? 'Relis le signe placé devant B2 dans la formule : faut-il ajouter ou soustraire ?' : par ? 'Vérifie les signes dans la parenthèse : ajouter un nombre négatif revient à soustraire son opposé.'
            : g < 0 ? 'Vérifie les signes : soustraire un nombre négatif revient à ajouter son opposé.' : 'Vérifie le signe du produit : B2 contient un nombre négatif, et C2 un nombre positif.';
          return u(par ? [{ a: x + y * c, m: 'Les parenthèses changent l\'ordre des calculs : ce qu\'elles contiennent se calcule en premier.' }, { a: (x - y) * c, m: signes }]
            : [{ a: (d + g * y) * c, m: PRIORITE }, { a: d - g * y * c, m: signes }, ...(carre ? [{ a: 2 * x + g * y * c, m: 'Le produit A2*A2 est le carré du nombre de A2, et non son double.' }, { a: x < 0 ? g * y * c - d : [], m: CARRE }] : [])]);
        }
        case 'Corriger l\'erreur : formule de tableur': return u([{ a: o.nombres(s.match(/Ligne 3\*\* : (.*)/)[1]).pop(), m: 'C\'est le nombre écrit à la dernière ligne du travail. Il vient de l\'erreur : refais le calcul depuis le début.' }]);
        case 'Trouver l\'erreur : formule de tableur': return u([1, 2, 3].map((i) => ({ a: i, m: i > q.answer ? 'Cette ligne reprend une erreur faite plus haut. On demande la première ligne fausse.' : 'Cette ligne est juste : refais son calcul pour en être sûr, puis passe à la suivante.' })));
        case 'Tableur : la fonction SI': {
          const [, op, S, g, R] = f.match(/^=SI\(B2(>=|<|>)(\d+);B2([-+*])([\d,]+);B2\)/), X = F[`B${r}`], v = Number(R.replace(',', '.')), alt = Math.round(10 * calc(g, X, v)) / 10;
          return u([{ a: [X, alt], m: X === Number(S) ? `Ici, le montant est exactement égal au seuil : relis bien le signe ${k(op)} de la condition.` : 'C\'est ce qu\'on obtiendrait dans l\'autre cas. Pour cette ligne, la condition est-elle vraie ou fausse ?' }, { a: Math.abs(alt - X), m: 'C\'est le montant de la remise ou des frais. On demande le prix à payer.' }]);
        }
        case 'Tableur : recopier une formule vers la droite': {
          const L = s.match(/cellule ([C-G])2 \?/)[1], i = LET.indexOf(L), v = (c) => a * F[`${c}1`] + e, g = (c) => k(f.replace('B1', c));
          if (q.options) return [{ a: g('B1'), m: 'C\'est la formule de B2. Pendant la recopie, sa référence change à chaque colonne.' }, { a: g(`${L}2`), m: 'Vers la droite, le numéro de ligne ne change pas. Ici, la cellule se lirait elle-même.' }, { a: /\*B[2-7]/, m: 'Vers la droite, c\'est la lettre de la colonne qui change, pas le numéro de la ligne.' }, { a: g(`${LET[i - 1]}1`), m: 'Il y a un décalage d\'une colonne. Compte de nouveau, en partant de B2.' }];
          return u([{ a: v('B'), m: DEPART }, { a: a * (F[`${L}1`] + e), m: PRIORITE }, { a: [v(LET[i - 1]), a * (F[`${L}1`] + 1) + e], m: 'Il y a un décalage d\'une colonne. Compte de nouveau, en partant de B2.' }]);
        }
        case 'Tableur : recopier une formule vers le bas': { const x = F[`A${r}`]; return u([{ a: a * F.A2 * F.A2 + e, m: DEPART }, { a: 2 * a * x + e, m: 'Le produit A2*A2 est un carré, et non un double. C\'est pareil sur les autres lignes.' }, { a: x < 0 ? e - a * x * x : [], m: CARRE }, { a: a * a * x * x + e, m: 'Seul le nombre de la colonne A est multiplié par lui-même. Calcule d\'abord son carré.' }]); }
        case 'Tableur et fonction : calculer une image': { const x = Number(s.match(/nombre \$(-?\d+)\$ dans la cellule I1/)[1]); return u([{ a: a * (x + e), m: PRIORITE }, { a: a * (F.H1 + 1) + e, m: 'Tu as continué la ligne $1$ de un en un. Relis l\'énoncé : quel nombre a-t-on saisi dans I1 ?' }, { a: x, m: 'C\'est le nombre saisi dans I1. On demande ce que la formule affiche dans I2.' }, { a: e - a * x, m: 'Vérifie le signe du produit : le nombre placé devant l\'étoile est-il positif ou négatif ?' }]); }
        case 'Tableur et fonction : lire un antécédent': { const y = Number(s.match(/antécédent de \$(-?\d+)\$/)[1]), c = suite(1, 7).map((i) => LET[i]).find((l) => F[`${l}2`] === y); return u([{ a: y, m: 'C\'est l\'image, déjà donnée par l\'énoncé. On cherche le nombre de la ligne $1$ placé dans la même colonne.' }, { a: a * y + e, m: 'Tu as calculé l\'image de ce nombre. Ici, c\'est lui l\'image : cherche-le dans la ligne $2$.' }, { a: [c, `${c}1`, `${c}2`], m: 'Tu as trouvé la bonne colonne. Donne maintenant le nombre qui se lit sur la ligne $1$.' }]); }
        case 'Tableur : fonction MOYENNE': case 'Tableur : fonction SOMME': {
          const V = col('B', 2, 6), S = somme(V);
          return u(/MOY/.test(q.title) ? [{ a: S, m: 'C\'est la somme des nombres. Pour une moyenne, il reste une étape.' }, { a: [6, 4].flatMap((n) => [S / n, (S / n).toFixed(2), (S / n).toFixed(1)]), m: 'Compte de nouveau les cellules de B2 à B6 : par combien faut-il diviser ?' }, { a: (V[0] + V[4]) / 2, m: BORNES }]
            : [{ a: V[0] + V[4], m: BORNES }, { a: S / 5, m: 'C\'est la moyenne. La fonction SOMME additionne, sans diviser.' }, { a: V.map((x) => S - x), m: 'Il manque un nombre. La plage va de B2 à B6 : ces deux cellules comptent aussi.' }]);
        }
        case 'Tableur : formule qui utilise la cellule du dessus': { const v = (g) => suite(1, 7).reduce((l) => [...l, g(l[l.length - 1])], [F.A1]), l = v((x) => a * x + e), p = v((x) => a * (x + e)); return u([{ a: [l[r], l[r - 2]], m: 'Il y a un décalage d\'une ligne. Numérote tes résultats : A1, A2, A3…' }, { a: p[r - 1], m: PRIORITE }, { a: l[1], m: 'C\'est la valeur de A2. Recommence avec ce nombre pour trouver A3, puis descends ligne après ligne.' }]); }
        case 'Tableur : recopie d\'une formule sans référence absolue': return u([{ a: F[`A${r}`] * F.D1, m: 'Tu as gardé le nombre de D1. Sans dollar, cette référence change aussi pendant la recopie.' }, { a: F[`A${r}`] * (Number(F[`D${r}`]) || 0), m: `De B2 à B${r}, de combien de lignes descend-on ? La référence D1 descend d'autant.` }, { a: F.A2 * F.D1, m: DEPART }]);
        case 'Tableur : référence absolue et pourcentage': { const x = F[`A${r}`], p = F.D1; return u([{ a: x * p / 100, m: 'C\'est le montant de la remise. On demande le prix après la remise.' }, { a: x - p, m: 'Tu as retiré un nombre d\'euros. Or le nombre de D1 est un pourcentage.' }, { a: x, m: 'C\'est le prix de départ, sans remise. Dans quelle cellule la référence écrite avec des dollars lit-elle le taux ?' }, { a: x + x * p / 100, m: 'Le prix a augmenté : relis le signe placé après A2 dans la formule.' }]); }
        case 'Tableur : référence absolue et recopie vers le bas': return u([{ a: 0, m: FIXE }, { a: F.A2 * F.D1, m: DEPART }]);
        case 'Tableur et statistiques : calculer une fréquence': { const n = somme(col('B', 2, 6)), x = F[`B${r}`]; return u([{ a: x, m: 'C\'est l\'effectif. La formule le divise par une autre cellule : laquelle ?' }, { a: 100 * x / n, m: 'C\'est la fréquence en pourcentage. On demande la valeur décimale affichée.' }, { a: F[`A${r}`] / n, m: 'Tu as utilisé la colonne A, qui donne le nombre de livres. Quelle colonne la formule lit-elle ?' }, { a: x / 5, m: 'On divise par le nombre total d\'élèves, et non par le nombre de lignes du tableau.' }]); }
        case 'Tableur et statistiques : moyenne pondérée': { const X = col('A', 2, 6), E = col('B', 2, 6), S = somme(X.map((x, i) => x * E[i])); return u([{ a: somme(X) / 5, m: 'C\'est la moyenne des nombres de la colonne A. Elle ne tient pas compte des effectifs.' }, { a: S, m: 'C\'est le nombre affiché dans C7. Relis la formule de B8 : il reste une opération.' }, { a: S / 5, m: 'Relis la formule de B8 : on divise par l\'effectif total, et non par le nombre de lignes.' }]); }
        case 'Défi type brevet : tableur et comparaison d\'offres': { const [, A, p] = F.B2.match(/=(\d+)\+(\d+)/).map(Number), P = Number(F.C2.match(/\d+/)[0]), x = A / (P - p); return u([{ a: q.answer - 1, m: 'Pour ce nombre de mois, l\'offre 2 n\'est pas encore plus chère. Calcule les deux prix pour le vérifier.' }, { a: x % 1 ? [x.toFixed(2), x.toFixed(1)] : [], m: 'C\'est la solution de l\'équation. Or on cherche un nombre entier de mois.' }, { a: [Math.floor(A / P), Math.ceil(A / P)], m: 'L\'offre 1 a aussi un prix par mois : il compte dans la comparaison.' }]); }
        case 'Défi type brevet : tableur et moyenne pondérée': { const N = col('B', 2, 4), c = col('C', 2, 5), M = Number(s.match(/affiche exactement ([\d,]+)/)[1].replace(',', '.')); return u([{ a: Math.round(M * somme(c) - somme(N.map((x, i) => x * c[i]))), m: 'C\'est le nombre de points qui manquent en tout. Combien de fois la note du contrôle 4 compte-t-elle ?' }, { a: Math.round(100 * (4 * M - somme(N))) / 100, m: 'Tu as fait comme si chaque contrôle comptait une seule fois. Regarde les coefficients de la colonne C.' }, { a: M, m: 'C\'est la moyenne voulue. Les autres notes ne sont pas toutes égales à ce nombre : elles comptent aussi.' }]); }
        case 'Tableur : fonction SI et tarif par tranches': case 'Tableur : retrouver la donnée saisie à partir du résultat': {
          const [n, p, , , , t] = f.replace(/A2/g, '').match(/\d+/g).map(Number), h = F.A2;
          if (/retrouver/.test(q.title)) { const P = Number(s.match(/B2 affiche (\d+)/)[1]); return u([{ a: (P - n * p) / t, m: `Ce sont seulement les heures payées $${t}$ €. Les premières heures comptent aussi.` }, { a: P / p, m: `Tu as compté toutes les heures à $${p}$ €. À partir d'une certaine durée, le prix de l'heure change.` }, { a: P / t, m: `Tu as compté toutes les heures à $${t}$ €. Les premières heures sont plus chères.` }]); }
          return u([{ a: p * h, m: `Tu as compté toutes les heures à $${p}$ €. Relis la condition de la formule.` }, { a: t * h, m: `Tu as compté toutes les heures à $${t}$ €. Les premières heures sont plus chères.` }, { a: h > n ? n * p + h * t : [], m: 'Les premières heures sont comptées deux fois. Relis la parenthèse de la formule.' }, { a: [n * p + (h - n) * t, n * p + h * t], m: 'Tu as utilisé la dernière partie de la formule. La condition est-elle vraie ou fausse ici ?' }]);
        }
        case 'Type brevet : tableur et seuil de rentabilité d\'un forfait': case 'Type brevet : tableur et choix du tarif le plus avantageux': {
          const p = Number(F.B2.match(/\d+/)[0]), [A, P] = F.C2.match(/\d+/g).map(Number), C3 = Number(F.D2.slice(1)), n = Number((s.match(/Pour (\d+) entrées/) || [])[1]), bon = q.options && q.options[q.correctIndex];
          if (q.options) return [['A', p * n], ['B', A + P * n], ['C', C3]].filter(([l]) => !bon.includes(`tarif ${l}`)).map(([l, x]) => ({ a: `Le tarif ${l}`, m: `Pour $${n}$ entrées, ce tarif coûte $${x}$ €. Calcule aussi le prix des deux autres.` }));
          return u([{ a: [Math.floor(C3 / p) + 1, Math.floor((C3 - A) / P) + 1], m: 'À partir de ce nombre d\'entrées, le tarif C bat un seul des deux autres. Il doit battre les deux.' }, { a: q.answer - 1, m: 'Pour ce nombre d\'entrées, l\'un des deux autres tarifs est encore au moins aussi avantageux. Calcule les trois prix.' }]);
        }
        case 'Règle d\'or du Tableur': return [{ a: /CALC/, m: 'Un tableur connaît des mots comme SOMME ou MOYENNE. Mais ils ne suffisent pas : un signe doit les précéder.' }, { a: /parenthèse/, m: 'Une parenthèse peut servir à l\'intérieur d\'une formule. Elle ne dit pas au tableur qu\'il doit calculer.' }];
        case 'Valeur affichée par une formule': return [{ a: '97', m: 'La puissance passe avant la multiplication : seul le nombre de A2 est au carré.' }, { a: '17', m: 'La fin de la formule contient un carré. Le carré d\'un nombre n\'est pas son double.' }];
        case 'Une remise avec la fonction SI': return [{ a: '270', m: 'Relis la condition : un achat de $50$ € a-t-il droit à la remise ?' }, { a: '290', m: 'Tu as additionné les montants sans aucune remise. B6 additionne les nombres de la colonne B.' }, { a: '261', m: 'Tu as appliqué la remise à tous les achats. La condition est-elle vraie pour chacun ?' }];
        case 'Défi : Comparer deux abonnements': return [{ a: '9', m: 'C\'est le premier nombre d\'entrées pour lequel le tarif B est le moins cher. On demande combien de cellules affichent « B ».' }, { a: ['6', '8'], m: 'Vérifie les prix au début de la série de « B », puis compte aussi la première et la dernière cellule.' }];
        default: return [];
      }
    },

    familles_3T1() {
      return {
        1: [
          () => { // se repérer : référence d'une cellule, ou contenu
            const f = pick(RELEVES), n = f.c.length, brut0 = tire(suite(...f.v), f.r.length * n), tri = brut0.slice().sort((a, b) => a - b), ville = melange([0, 1, 2, 3]), v = f.jour ? tri.map((_, z) => tri[f.jour[z % 3] + ville[(z - z % 3) / 3]]) : brut0, i = rnd(0, f.r.length - 1), j = rnd(0, n - 1), ref = `${LET[j + 1]}${i + 2}`, val = v[i * n + j], sens = rnd(1, 3) < 3;
            const dessin = feuille([80, ...f.c.map(() => (n > 3 ? 56 : 74))], [['', ...f.c], ...f.r.map((r, a) => [r, ...v.slice(a * n, a * n + n)])]);
            const refs = f.r.flatMap((_, a) => f.c.map((__, b) => `${LET[b + 1]}${a + 2}`)).filter((x) => x !== ref);
            return exo({
              title: 'Tableur : se repérer dans une feuille', skill: 'Lire et écrire la référence d\'une cellule',
              statement: `${f.a}${dessin}${sens ? `Quelle est la référence de la cellule qui contient ${f.q(f.r[i], f.c[j])} ?` : `Quel nombre contient la cellule ${ref} ?`}`,
              answer: sens ? ref : String(val), acceptedAnswers: sens ? [`cellule ${ref}`, `la cellule ${ref}`, `case ${ref}`] : undefined,
              hint1: 'Une référence se compose de deux choses : la lettre de la colonne, puis le numéro de la ligne.', hint2: sens ? `« ${f.r[i]} » est sur la ligne $${i + 2}$. Cherche maintenant la colonne « ${f.c[j]} ».` : `${ref} est dans la colonne ${LET[j + 1]}. Descends dans cette colonne jusqu'à la ligne $${i + 2}$.`,
              solution: sens ? `« ${f.c[j]} » est dans la colonne ${LET[j + 1]} et « ${f.r[i]} » est sur la ligne $${i + 2}$.\n\nLa référence est **${ref}** : la lettre d'abord, le numéro ensuite.` : `On descend dans la colonne ${LET[j + 1]} jusqu'à la ligne $${i + 2}$ : on lit $${txt(val)}$.\n\nLa cellule ${ref} contient $${txt(val)}$ : c'est ${f.q(f.r[i], f.c[j])}.`,
              fautes: sens ? [{ a: `${i + 2}${LET[j + 1]}`, m: 'L\'ordre compte : on écrit d\'abord la lettre de la colonne, puis le numéro de la ligne.' }, { a: String(val), m: 'C\'est le contenu de la cellule. On demande sa référence : une lettre et un numéro, lus dans les marges.' },
                { a: refs, m: `Ce n'est pas la bonne cellule. Suis la ligne « ${f.r[i]} », puis lis la lettre tout en haut et le numéro tout à gauche.` }]
                : [{ a: v.filter((x) => x !== val).map(String), m: `Ce nombre est dans une autre cellule. Pars de la lettre ${LET[j + 1]}, en haut, puis descends jusqu'à la ligne $${i + 2}$.` }]
            });
          },
          () => { // plage : l'écrire, ou compter ses cellules
            const dessine = rnd(0, 1) === 1, [c1, c2, l1, l2] = cherche(() => [rnd(0, 3), rnd(0, 4), rnd(2, 5), rnd(3, dessine ? 7 : 14)], ([a, b, c, d]) => a <= b && c <= d && (b - a + 1) * (d - c + 1) > 3 && (dessine || b === a || (d - c > 2 && b - a > 1)));
            const nc = c2 - c1 + 1, nl = l2 - l1 + 1, [a, b] = [LET[c1], LET[c2]], ref = `${a}${l1}:${b}${l2}`, base = { title: 'Tableur : une plage de cellules', skill: 'Écrire et dénombrer une plage de cellules' };
            if (dessine) return exo({
              ...base, statement: `Une plage est coloriée dans cette feuille.${feuille([52, 52, 52, 52, 52], Array(7).fill([]), { plage: ref })}Comment écrit-on cette plage dans une formule ?`, answer: ref, acceptedAnswers: [`${b}${l2}:${a}${l1}`, `${a}${l2}:${b}${l1}`, `${b}${l1}:${a}${l2}`],
              hint1: 'On écrit deux cellules : celle du coin en haut à gauche, puis celle du coin en bas à droite. Quel signe les sépare ?', hint2: `La cellule en haut à gauche est ${a}${l1}. Cherche celle du coin opposé.`,
              solution: `Le coin en haut à gauche est ${a}${l1}, le coin en bas à droite est ${b}${l2}. On les sépare par deux-points, qui veut dire « jusqu'à ».\n\nLa plage est ${k(ref)}.`,
              fautes: [{ a: `${a}${l1};${b}${l2}`, m: 'Avec un point-virgule, on désigne seulement ces deux cellules, et pas celles qui sont entre elles. Un autre signe veut dire « jusqu\'à ».' }, { a: [`${a}${l1}-${b}${l2}`, `${a}${l1}${b}${l2}`, `${a}${l1} à ${b}${l2}`, `${a}${l1}/${b}${l2}`, `${a}${l1},${b}${l2}`], m: 'Les deux cellules sont bien choisies. Relis dans le cours le signe qui les sépare : il veut dire « jusqu\'à ».' }]
            });
            return exo({
              ...base, statement: `Combien de cellules contient la plage ${k(ref)} ?`, answer: String(nc * nl), acceptedAnswers: [`${nc * nl} cellules`],
              hint1: nc > 1 ? 'Une plage est un rectangle : compte ses colonnes, puis ses lignes.' : 'Cette plage tient dans une seule colonne : compte les lignes, de la première à la dernière.', hint2: `De la ligne $${l1}$ à la ligne $${l2}$, compte aussi la première **et** la dernière.`,
              solution: `${nc > 1 ? `De ${a} à ${b}, il y a $${nc}$ colonnes. ` : ''}De la ligne $${l1}$ à la ligne $${l2}$, il y a $${l2} - ${l1} + 1 = ${nl}$ lignes, car la première et la dernière comptent.\n\nLa plage contient $${nc > 1 ? `${nc} \\times ${nl} = ` : ''}${nc * nl}$ cellules.`,
              fautes: uniques(nc * nl, [{ a: nc > 1 ? [nc * (nl - 1), (nc - 1) * (nl - 1), (nc - 1) * nl] : nl - 1, m: nc > 1 ? 'Compte de nouveau les lignes, puis les colonnes. La première et la dernière en font partie : une soustraction ne suffit pas.' : `Tu as peut-être calculé $${l2} - ${l1}$. La ligne $${l1}$ et la ligne $${l2}$ font toutes les deux partie de la plage.` }, { a: 2, m: 'Les deux-points veulent dire « jusqu\'à » : la plage contient aussi toutes les cellules situées entre ces deux-là.' }, { a: nc > 1 ? nc + nl : [], m: 'Tu as additionné le nombre de colonnes et le nombre de lignes. Pour compter les cases d\'un rectangle, on multiplie.' }])
            });
          },
          () => { // avec ou sans le signe égal
            const f = pick(CALCULS), [a, b] = f.d(), txtF = `A2${f.s}B2`, eg = rnd(1, 5) < 4, v = calc(f.s, a, b), tape = eg ? `=${txtF}` : txtF;
            const S = ['+', '-', '*'].filter((s) => s !== f.s).map((s) => calc(s, a, b)).filter((x) => x !== v);
            const faux = eg ? [[k(tape), 'La formule se lit dans la barre de formule. Dans le tableau, la cellule montre autre chose.'], [k(txtF), 'Regarde le premier signe de la barre de formule : il demande au tableur de calculer.'], [k(`${a}${f.s}${b}`), 'Le tableur va jusqu\'au bout du calcul : une cellule n\'affiche jamais une étape intermédiaire.'], [`$${pick(S)}$`, 'Ce nombre vient d\'une autre opération. Relis le signe placé entre A2 et B2.']]
              : [[`$${v}$`, 'C\'est ce que donnerait le calcul. Mais qu\'est-ce qui demande au tableur de calculer ? Regarde le premier signe tapé.'], [k(`${a}${f.s}${b}`), 'Le tableur remplace les références par des nombres seulement dans une formule. Ce qui est tapé ici en est-il une ?'], ['$0$', 'Rien ne vaut $0$ ici. Regarde le premier signe tapé : le tableur voit-il un nombre, une formule ou un texte ?'], [k(`=${txtF}`), 'Dans la barre de formule, il n\'y a pas de signe « = ». La cellule peut-elle montrer un signe que l\'on n\'a pas tapé ?']];
            return qcm({
              title: 'Tableur : avec ou sans le signe égal', skill: 'Distinguer une formule d\'un texte',
              statement: `La barre de formule montre exactement ce qu'on a tapé dans la cellule C2.${feuille([86, 86, 100], [f.t, [a, b, '?']], { sel: ['C2', tape] })}Qu'affiche la cellule C2 à la place du point d'interrogation ?`,
              bon: eg ? `$${v}$` : k(txtF), faux: melange(faux),
              hint1: 'Regarde le tout premier signe dans la barre de formule.', hint2: eg ? 'Le premier signe est « = » : c\'est une formule, le tableur la calcule.' : 'Il n\'y a pas de signe « = » : pour le tableur, ce n\'est pas une formule.',
              solution: eg ? `Le contenu commence par le signe « = » : c'est une formule. Le tableur calcule $${a} ${signe[f.s]} ${b} = ${v}$ et affiche $${v}$.\n\nLa formule, elle, reste visible dans la barre de formule.` : `Le signe « = » a été oublié : pour le tableur, c'est un simple texte. Il ne calcule rien et affiche ${k(txtF)}.\n\nPour obtenir $${v}$, il faut taper ${k(`=${txtF}`)}.`
            });
          },
          () => { // une donnée change : formule, nombre tapé, ou cellule qui n'est pas lue
            const f = pick(CALCULS), cas = pick(['formule', 'formule', 'formule', 'tapé', 'ailleurs']), col = rnd(0, 1);
            const [L2, L3, neuf] = cherche(() => [f.d(), f.d(), f.d()[col]], ([x, y, n]) => { const z = x.slice(); z[col] = n; const u = [calc(f.s, ...x), calc(f.s, ...y), calc(f.s, ...z)]; return new Set(u).size === 3 && n !== x[col] && n !== y[col] && x[0] !== y[0] && x[1] !== y[1]; });
            const v2 = calc(f.s, ...L2), z = L2.slice(); z[col] = neuf; const vz = calc(f.s, ...z), ligne = cas === 'ailleurs' ? 3 : 2, cell = `${LET[col]}${ligne}`, vieux = (ligne === 2 ? L2 : L3)[col], F = `=A2${f.s}B2`;
            return exo({
              title: 'Tableur : une donnée change', skill: 'Prévoir quand un résultat se met à jour',
              statement: `Voici une feuille de calcul.${feuille([86, 86, 100], [f.t, [...L2, v2], [...L3, calc(f.s, ...L3)]], { sel: ['C2', cas === 'tapé' ? String(v2) : F] })}Dans la cellule ${cell}, on remplace $${vieux}$ par $${neuf}$. Quel nombre la cellule C2 affiche-t-elle alors ?`,
              answer: String(cas === 'formule' ? vz : v2),
              hint1: 'Que contient vraiment C2 : une formule, ou un nombre tapé au clavier ? La barre de formule le dit.', hint2: cas === 'formule' ? 'C2 contient une formule qui lit la cellule modifiée : refais le calcul avec le nouveau nombre.' : cas === 'tapé' ? 'Il n\'y a pas de signe « = » dans la barre de formule : C2 ne fait aucun calcul.' : `La formule de C2 lit seulement A2 et B2. A-t-on modifié l'une de ces deux cellules ?`,
              solution: cas === 'formule' ? `C2 contient la formule ${k(F)} : elle se recalcule dès que ${cell} change.\n\n$${z[0]} ${signe[f.s]} ${z[1]} = ${vz}$ : la cellule C2 affiche $${vz}$.` : cas === 'tapé' ? `C2 contient le nombre $${v2}$, tapé au clavier, sans signe « = ». Ce n'est pas une formule : rien ne se met à jour.\n\nLa cellule C2 affiche toujours $${v2}$, et ce résultat est devenu faux.` : `C2 contient la formule ${k(F)}, qui lit seulement A2 et B2. On a modifié ${cell} : c'est C3 qui change, pas C2.\n\nLa cellule C2 affiche toujours $${v2}$.`,
              fautes: cas === 'formule' ? [{ a: String(v2), m: 'Tu as gardé l\'ancien résultat. C2 contient une formule qui lit la cellule modifiée : que fait alors le tableur ?' }, { a: String(neuf), m: 'C\'est le nombre que l\'on vient de taper. La question porte sur la cellule C2.' }]
                : cas === 'tapé' ? [{ a: String(vz), m: 'C\'est ce que donnerait une formule. Mais regarde la barre de formule : que contient vraiment la cellule C2 ?' }, { a: String(neuf), m: 'C\'est le nombre que l\'on vient de taper. La question porte sur la cellule C2.' }]
                  : [{ a: String(vz), m: 'Tu as utilisé le nouveau nombre sur la ligne $2$. Vérifie dans quelle ligne on l\'a tapé.' }, { a: String(calc(f.s, ...(col ? [L3[0], neuf] : [neuf, L3[1]]))), m: 'C\'est ce qu\'affiche maintenant C3. La question porte sur la cellule C2.' }]
            });
          },
          () => { // choisir la fonction
            const f = pick(SERIES), [q, F] = pick(f.q), u = tire(suite(...f.u), 6), trou = f.trous ? tire(suite(0, 5), rnd(1, 2)) : [], S = u.filter((_, i) => !trou.includes(i));
            return qcm({
              title: 'Tableur : choisir la bonne fonction', skill: 'Choisir entre SOMME, MOYENNE, MAX, MIN et NB',
              statement: `${f.a}${feuille([92, 104], [f.t, ...f.n.map((n, i) => [n, trou.includes(i) ? '' : u[i]])])}Quelle formule affiche **${q}** ?`,
              bon: k(`=${F}(B2:B7)`), faux: melange(Object.keys(FONCTIONS).filter((x) => x !== F)).map((x) => [k(`=${x}(B2:B7)`), FONCTIONS[x]]),
              hint1: 'Imagine qu\'il n\'y a pas de tableur : que ferais-tu avec les nombres de la colonne B pour répondre ?', hint2: F === 'MOYENNE' ? 'On additionnerait les six nombres, puis on diviserait leur somme par $6$.' : `Ici, on doit trouver $${nb({ SOMME: S.reduce((x, y) => x + y), MAX: Math.max(...S), MIN: Math.min(...S), NB: S.length }[F])}$. Comment obtient-on ce nombre avec la colonne B ?`,
              solution: `On cherche ${q}. ${{ SOMME: 'C\'est un total : on additionne les six nombres.', MOYENNE: 'On additionne les six nombres, puis on divise par $6$ : la fonction fait tout en une fois.', MAX: 'C\'est le plus grand nombre de la plage.', MIN: 'C\'est le plus petit nombre de la plage.', NB: 'On compte les cases qui contiennent un nombre. Les cases vides ne sont pas comptées.' }[F]}\n\nLa formule est ${k(`=${F}(B2:B7)`)}.`
            });
          },
          () => { // traduire une formule en français
            const f = pick(LECTURES), l = melange(f.l), [F, dit, car] = l[0], [a, b] = f.d();
            return qcm({
              title: 'Tableur : que calcule cette formule ?', skill: 'Interpréter une formule dans une situation',
              statement: `Voici les données ${f.de}. On a tapé une formule dans C2.${feuille([104, 96, 90], [[...f.t, '?'], [a, b, '…']], { sel: ['C2', F] })}Que calcule la cellule C2 ?`,
              bon: maj(dit), faux: l.slice(1).map(([g, d]) => [maj(d), `Cela se calcule avec ${k(g)}. Compare cette formule avec celle de C2, morceau par morceau.`]),
              hint1: 'Remplace chaque cellule par le titre de sa colonne, puis lis la formule à voix haute.', hint2: `Avec les nombres de la feuille, C2 calcule $${tex(F, { A2: a, B2: b })}$. Que représente ce calcul ?`,
              solution: `${['A2', 'B2'].filter((c) => F.includes(c)).map((c) => `${c} est dans la colonne « ${f.t[c === 'A2' ? 0 : 1]} »`).join(', et ')}. ${car}\n\nLa cellule C2 calcule donc ${dit}.`
            });
          }
        ],
        2: [
          () => { // formule obtenue par recopie, ou formule de départ
            const m = pick(COPIES), [x, y] = pos(m.c), n = m.bas ? rnd(2, 6 - y) : rnd(2, 5 - x), inverse = rnd(1, 3) === 1, L = m.bas ? [m.t, ...suite(0, 5).map((i) => [...m.d(i), ''])] : [...m.t.map((t, r) => [t, ...suite(0, 4).map(() => '')])];
            if (!m.bas) suite(0, 4).forEach((i) => m.d(i).forEach((v, r) => { L[r][i + 1] = v; }));
            if (m.q) L[m.bas ? 1 : 2][m.bas ? 2 : 1] = L[1][1];
            const en = (i) => (m.bas ? [x, y + i] : [x + i, y]), nom = ([a, b]) => LET[a] + (b + 1), va = (i) => decale(m.f, m.bas ? i : 0, m.bas ? 0 : i);
            suite(0, n).forEach((i) => { const [a, b] = en(i); L[b][a] = valeur(va(i), L); });
            suite(inverse ? 0 : 1, inverse ? 0 : n).forEach((i) => { const [a, b] = en(i); L[b][a] = i % n ? '' : '?'; });
            const [de, vers] = inverse ? [en(n), en(0)].map(nom) : [en(0), en(n)].map(nom), [F, J] = inverse ? [va(n), m.f] : [m.f, va(n)], s = inverse ? -n : n, sens = m.bas ? 'vers le bas' : 'vers la droite', unite = m.bas ? 'lignes' : 'colonnes', va2 = m.bas ? (inverse ? 'remonte' : 'descend') : inverse ? 'recule' : 'avance';
            const autre = (f) => (/[*+]/.test(f) ? f.split(/[*+]/).reverse().join(f.match(/[*+]/)[0]) : f), bouge = (f, d, r) => decale(f, m.bas ? d : 0, m.bas ? 0 : d, r), ok = (l) => l.filter((f) => !/\?|[A-H](-|0)/.test(f));
            return exo({
              title: 'Tableur : la formule après une recopie', skill: 'Prévoir l\'effet d\'une recopie',
              statement: `${inverse ? `On a saisi une formule dans ${vers}, puis on l'a recopiée ${sens}. La barre montre ce que contient maintenant la cellule ${de}.` : `La barre montre la formule saisie dans ${de}. On la recopie ${sens}.`}${feuille(m.bas ? (m.t.length > 3 ? [64, 64, 64, 72] : [92, 94, 94]) : [70, 46, 46, 46, 46, 46], L, { sel: [de, `=${F}`] })}${inverse ? `Quelle formule avait-on saisie dans la cellule ${vers} ?` : `Quelle formule contient alors la cellule ${vers} ?`}`,
              answer: J, acceptedAnswers: [autre(J)],
              hint1: `${m.bas ? 'On reste dans la même colonne, mais on change de ligne' : 'On reste sur la même ligne, mais on change de colonne'}. Dans une référence, qu'est-ce qui change : la lettre ou le numéro ?`, hint2: `De ${de} à ${vers}, on ${va2} de $${n}$ ${unite}. Chaque référence de la formule se déplace de la même façon.`,
              solution: `De ${de} à ${vers}, on ${va2} de $${n}$ ${unite}. ${m.bas ? `Chaque numéro ${inverse ? 'diminue' : 'augmente'} de $${n}$, et les lettres ne changent pas.` : `Chaque lettre ${inverse ? 'recule' : 'avance'} de $${n}$ rangs, et les numéros ne changent pas.`}\n\nLa cellule ${vers} contient ${k(`=${J}`)}.`,
              fautes: [{ a: [F, autre(F)], m: `C'est la formule de la cellule ${de}. Pendant une recopie, le tableur déplace chaque référence.` },
                { a: ok([m.bas ? decale(F, 0, s) : decale(F, s, 0)]), m: m.bas ? 'Tu as changé les lettres. Ici, la recopie se fait dans une même colonne : est-ce bien la lettre qui change ?' : 'Tu as changé les numéros. Ici, la recopie se fait sur une même ligne : est-ce bien le numéro qui change ?' },
                { a: [bouge(F, s, 0), bouge(F, s, 1)], m: 'Une seule des deux références a changé. Dans une recopie, elles se déplacent toutes de la même façon.' },
                { a: ok([bouge(J, 1), bouge(J, -1)]), m: `Compte de nouveau : de ${de} à ${vers}, de combien de ${unite} se déplace-t-on ?` }].concat(/\*/.test(J) ? [{ a: J.replace('*', 'x'), m: 'Le tableur ne comprend pas la lettre x : dans une formule, on multiplie avec une étoile.' }] : [])
            });
          },
          () => { // retrouver la formule : toutes conviennent sur la première ligne
            const [xs, l] = cherche(() => {
              const x = rnd(2, 6), m = rnd(3, 6), a = rnd(2, m - 1), c = rnd(m + 1, m + 3), e = m * x - x * x;
              return [[x, x + rnd(1, 2), x + rnd(3, 4), x + rnd(5, 7)], melange([[`=A2+${(m - 1) * x}`, (t) => t + (m - 1) * x], [`=${m}*A2`, (t) => m * t], [`=${a}*A2+${(m - a) * x}`, (t) => a * t + (m - a) * x], [`=${c}*A2-${(c - m) * x}`, (t) => c * t - (c - m) * x], [`=A2^2${e ? (e > 0 ? '+' : '-') + Math.abs(e) : ''}`, (t) => t * t + e]])];
            }, ([u, f]) => new Set(f.map((g) => g[1](u[1]))).size === 5);
            const [F, f] = l[0], y = xs.map(f), F3 = F.replace('A2', 'A3');
            return qcm({
              title: 'Tableur : retrouver la formule d\'après les résultats', skill: 'Tester une formule sur plusieurs lignes',
              statement: `On a saisi une formule dans B2, puis on l'a recopiée jusqu'en B5. Voici ce qu'affiche la feuille.${feuille([90, 100], [['Nombre', 'Résultat'], ...xs.map((x, i) => [x, y[i]])])}Quelle est cette formule ?`,
              bon: k(F), faux: l.slice(1).map(([t, g]) => [k(t), `Elle donne le bon nombre dans B2. Mais, recopiée dans B3, elle afficherait $${g(xs[1])}$ : compare avec la feuille.`]),
              hint1: 'Une formule peut donner le bon nombre sur une ligne par hasard. Essaie-la aussi sur une autre ligne.', hint2: `Sur la ligne $3$, la formule lit A3, qui contient $${xs[1]}$. Elle doit donner $${y[1]}$.`,
              solution: `Sur la ligne $2$, les quatre formules donnent $${y[0]}$ : cette ligne ne suffit pas pour choisir.\n\nSur la ligne $3$, une seule donne $${y[1]}$ : ${k(F3)}, car $${tex(F3, { A3: xs[1] })} = ${y[1]}$. Elle convient aussi sur les lignes $4$ et $5$.\n\nLa formule saisie est ${k(F)}.`
            });
          },
          () => { // de la plage au diagramme
            const [titre, dit, noms] = pick(GROUPES), v = cherche(() => tire(suite(6, 32), 4), (t) => t.every((a, i) => t.every((b, j) => i === j || Math.abs(a - b) > 2))), N = [...noms, 'Total'], V = [...v, v.reduce((a, b) => a + b)], p = prenom();
            const l = melange([[2, 5], [2, 6], [2, 4], [3, 5], [3, 6]]), [a, b] = l[0], ref = ([i, j]) => k(`A${i}:B${j}`), dessin = ([i, j]) => barres(N.slice(i - 2, j - 1), V.slice(i - 2, j - 1));
            return qcm({
              title: 'Tableur : de la plage au diagramme', skill: 'Prévoir le diagramme obtenu à partir d\'une plage',
              statement: `On a demandé à des élèves ${dit}.${feuille([84, 84], [[titre, 'Élèves'], ...N.map((n, i) => [n, V[i]])])}${p.nom} choisit la plage ${ref(l[0])}, puis demande un diagramme en barres au tableur. Quel diagramme obtient-${p.il} ?`,
              bon: dessin(l[0]), faux: l.slice(1).map((x) => [dessin(x), `Ce diagramme vient de la plage ${ref(x)}. Repère la première et la dernière ligne de la plage demandée.`]),
              hint1: 'Suis la plage dans la feuille : à quelle ligne commence-t-elle, et à quelle ligne s\'arrête-t-elle ?', hint2: `La plage va de la ligne $${a}$, « ${N[a - 2]} », à la ligne $${b}$, « ${N[b - 2]} ».`,
              solution: `La plage ${ref(l[0])} va de la ligne $${a}$ à la ligne $${b}$. Le diagramme a une barre par ligne : ${N.slice(a - 2, b - 1).map((n, i) => `${n} ($${V[a - 2 + i]}$)`).join(', ')}.${b === 6 ? '\n\nLa barre du total écrase les autres : pour comparer, il vaut mieux s\'arrêter avant cette ligne.' : ''}`
            });
          }
        ],
        3: [
          () => { // placer les dollars : une seule écriture convient sur toutes les lignes
            const f = pick(FIXES[pick([0, 0, 1, 2])]), y = f.haut.length ? 3 : 1, x = f.t.length - 1, F = (p) => `=${f.g(...f.r.map((c, i) => (p[i] ? `$${c[0]}$${c[1]}` : c)))}`, bon = F(f.fixe), n = f.r.length;
            const autres = suite(0, 2 ** n - 1).map((i) => suite(0, n - 1).map((j) => (i >> j) & 1)).filter((p) => F(p) !== bon);
            const L = cherche(() => {
              const col = f.v.map((v) => tire(suite(...v), 4)), noms = f.n || prenoms(4).map((p) => p.nom), D = noms.map((m, i) => [m, ...col.map((c) => c[i]), '']);
              const S = [...(y > 1 ? [f.haut[0], f.haut[1] || []].map(([m, a, b]) => (m ? [m, rnd(a, b)] : [])) : []), f.t, ...D];
              return f.total ? [...S, ['Total', somme(col[0])]] : S;
            }, (S) => autres.every((p) => suite(1, 3).some((i) => !(Math.abs(valeur(decale(F(p), i, 0), S) - valeur(decale(bon, i, 0), S)) < 1e-9))));
            const cible = LET[x] + (y + 1), j = f.fixe.indexOf(0), plusBas = (c) => decale(c, 1, 0);
            L[y][x] = '?';
            return qcm({
              title: 'Tableur : placer les dollars', skill: 'Choisir les références à fixer avant une recopie',
              statement: `${f.a}${feuille(x > 2 ? [78, 70, 74, 78] : [106, 76, 84], L, { titres: y - 1 })}On saisit une formule dans ${cible}, puis on la recopie vers le bas jusqu'à ${LET[x]}${y + 4}. Quelle formule donne ${f.q}, sur **toutes** les lignes ?`,
              bon: k(bon), faux: [...autres.filter((p) => !somme(p)), ...melange(autres.filter(somme))].map((p) => {
                const i = p.findIndex((v, u) => v !== f.fixe[u]), c = f.r[i];
                return [k(F(p)), `${p.every(Boolean) ? 'Recopiée plus bas, cette formule ne change pas du tout.' : `Une ligne plus bas, cette formule devient ${k(plusBas(F(p)))}.`} ${p[i] ? `Elle lit toujours ${c} : est-ce encore la bonne ligne ?` : `Elle lit alors ${plusBas(c)} : que contient cette cellule ?`}`];
              }),
              hint1: 'Pour chaque référence, demande-toi : quand on descend d\'une ligne, doit-elle changer ou rester la même ?', hint2: `${f.r[j]} contient ${f.dit[j]}. Sur la ligne suivante, il faudra lire ${plusBas(f.r[j])} : cette référence doit changer. Et ${n > 2 ? 'les deux autres' : 'l\'autre'} ?`,
              solution: `${f.r.map((c, i) => `${c} contient ${f.dit[i]}. ${f.fixe[i] ? `C'est la même cellule pour toutes les lignes : on la fixe en écrivant ${k(`$${c[0]}$${c[1]}`)}.` : 'Cette donnée change à chaque ligne : on ne met pas de dollar.'}`).join('\n\n')}\n\nLa formule à saisir est ${k(bon)}. Une ligne plus bas, elle devient ${k(plusBas(bon))}.`
            });
          },
          () => { // diviseurs : chaque quotient entier en donne deux
            const N = pick(pick(DIVISEURS)), m = Math.floor(Math.sqrt(N)), D = suite(1, m).filter((d) => N % d === 0), carre = m * m === N, n = 2 * D.length - (carre ? 1 : 0), p = prenom(), d = D[rnd(1, D.length - (carre ? 2 : 1))], paires = D.filter((x) => x * x !== N);
            return exo({
              title: 'Tableur : chercher tous les diviseurs', skill: 'Trouver tous les diviseurs d\'un nombre avec un tableur',
              statement: `${p.nom} cherche tous les diviseurs de $${N}$. ${maj(p.il)} a saisi une formule dans B2, puis l'a recopiée vers le bas. La feuille affiche au plus deux chiffres après la virgule.${feuille([92, 100], [['Nombre', 'Quotient'], ...suite(1, m).map((x) => [x, Math.round(100 * N / x) / 100])], { sel: ['B2', `=${N}/A2`] })}${maj(p.il)} s'arrête là : tous les diviseurs sont déjà dans la feuille. Combien le nombre $${N}$ a-t-il de diviseurs en tout ?`,
              answer: String(n), acceptedAnswers: [`${n} diviseurs`],
              hint1: 'Un nombre de la colonne A est un diviseur quand son quotient est entier. Et le quotient, est-ce aussi un diviseur ?', hint2: `Sur la ligne $${d + 1}$, on lit $${N} \\div ${d} = ${N / d}$, donc $${N} = ${d} \\times ${N / d}$ : cette ligne donne deux diviseurs, $${d}$ et $${N / d}$.`,
              solution: `On garde les lignes où le quotient est entier. Chacune donne deux diviseurs :\n\n${paires.map((x) => `$${x} \\text{ et } ${N / x}$`).join(' ; ')}.\n\n${carre ? `La ligne de $${m}$ n'en donne qu'un, car $${N} = ${m} \\times ${m}$.\n\n` : ''}En tout : $2 \\times ${paires.length}${carre ? ' + 1' : ''} = ${n}$ diviseurs.\n\nInutile de continuer : après $${m}$, un quotient entier serait plus petit que $${m + 1}$, donc déjà présent dans la colonne A.`,
              fautes: uniques(n, [{ a: D.length, m: 'Tu as compté les diviseurs de la colonne A. Quand un quotient est entier, il est lui aussi un diviseur.' }, ...(carre ? [{ a: n + 1, m: 'Un diviseur est compté deux fois : regarde bien la dernière ligne de la feuille.' }] : []),
                { a: n - 2, m: `As-tu pensé à la première ligne ? Le nombre $1$ et le nombre $${N}$ sont aussi des diviseurs de $${N}$.` }, { a: [m, 2 * m], m: 'Certains quotients ont une virgule : ces lignes ne donnent pas de diviseur.' }])
            });
          },
          () => { // propagation d'un changement
            const part = rnd(0, 1), noms = pick([['Crêpes', 'Gaufres', 'Jus'], ['Livres', 'Jeux', 'Affiches'], ['Roses', 'Tulipes', 'Lys']]), i = rnd(0, 2), col = rnd(1, 3) > 1 ? 'C' : 'B';
            const calcul = (V) => { const D = V.map(([a, b]) => a * b), S = somme(D); return { D, S, E: D.map((x) => (part ? Math.round(100 * x / S) / 100 : x / 10)) }; };
            const [V, neuf] = cherche(() => [noms.map(() => [rnd(2, 9), rnd(11, 48)]), col === 'C' ? rnd(11, 60) : rnd(2, 12)], ([v, x]) => {
              const w = v.map((l) => l.slice()); w[i][col === 'C' ? 1 : 0] = x; const a = calcul(v), b = calcul(w), diff = a.E.map((e, j) => e !== b.E[j]);
              return new Set(v.flat()).size === 6 && v[i][col === 'C' ? 1 : 0] !== x && (part ? diff.every(Boolean) : diff[i]);
            });
            const { D, S, E } = calcul(V), l = i + 2, j = pick([0, 1, 2].filter((x) => x !== i)), o = j + 2, nom = (x) => noms[x].toLowerCase(), autreE = pick([0, 1, 2].filter((x) => x !== i)), e = autreE + 2, quoi = part ? 'La part' : 'Le don';
            const P = [
              { t: `La recette « ${noms[i]} », en D${l}`, v: true, p: `D${l} lit B${l} et C${l}, et on vient de changer ${col}${l}.` }, { t: `La recette « ${noms[j]} », en D${o}`, v: false, p: `D${o} lit seulement B${o} et C${o}, qui n'ont pas changé.` },
              { t: 'La recette totale, en D5', v: true, p: `D5 additionne D2, D3 et D4, et D${l} a changé.` }, { t: `${quoi} « ${noms[i]} », en E${l}`, v: true, p: part ? `E${l} lit D${l} et D5, qui ont changé toutes les deux.` : `E${l} lit D${l}, qui a changé.` },
              { t: `${col === 'C' ? 'Le prix' : 'Le nombre d\'objets vendus'} « ${noms[i]} », en ${col === 'C' ? 'B' : 'C'}${l}`, v: false, p: `${col === 'C' ? 'B' : 'C'}${l} contient un nombre tapé au clavier : il ne change pas tout seul.` }];
            return multi({
              titre: 'Tableur : les cellules qui changent', competence: 'Suivre un changement de formule en formule',
              sujet: `Voici les ventes d'un stand, en euros. D2 contient ${k('=B2*C2')}, D5 contient ${k('=SOMME(D2:D4)')} et E2 contient ${k(part ? '=D2/$D$5' : '=D2*0,1')}. Les formules de D2 et de E2 ont été recopiées jusqu'à la ligne $4$.${part ? ' Les parts sont arrondies au centième.' : ''}${feuille([68, 50, 62, 66, 58], [['Produit', 'Prix', 'Vendus', 'Recette', part ? 'Part' : 'Don'], ...noms.map((n, x) => [n, ...V[x], D[x], E[x]]), ['Total', '', '', S]])}Dans la cellule ${col}${l}, on remplace $${V[i][col === 'C' ? 1 : 0]}$ par $${neuf}$.`,
              question: 'Quels nombres changent alors dans la feuille ?',
              propositions: [{ t: `${quoi} « ${noms[autreE]} », en E${e}`, v: !!part, p: part ? `E${e} lit D${e} et D5. D${e} n'a pas changé, mais le total D5 a changé.` : `E${e} lit seulement D${e}, qui n'a pas changé.` }, ...melange(P).slice(0, 4)],
              indice: `Avance de proche en proche : quelle formule lit ${col}${l} ? Puis quelles formules lisent cette cellule-là ?`, indice2: `${col}${l} est lue par D${l}, et D${l} est lue par D5. Regarde maintenant quelles cellules lisent les formules de la colonne E.`
            });
          }
        ],
        4: [
          () => { // équation cachée dans une pyramide de sommes
            const m = pick([2, 3, 3]), u = m > 2 ? rnd(1, 2) : 1, l1 = suite(0, m).map(() => rnd(2, 15)), x = rnd(3, 18), monte = (l) => l.slice(1).map((c, i) => [c[0] + l[i][0], c[1] + l[i][1]]);
            const R = [l1.map((v, i) => (i === u ? [1, 0] : [0, v]))]; while (R.length <= m) R.push(monte(R[R.length - 1]));
            const [, K] = R[m][0], fin = m * x + K, c = `${LET[u]}1`, der = `A${m + 1}`;
            return exo({
              title: 'Défi : une pyramide de nombres', skill: 'Traduire une feuille de calcul par une équation',
              statement: `Dans A2, on a saisi la formule ${k('=A1+B1')}. On l'a ensuite recopiée dans toutes les cellules marquées par des points, et dans ${der}.${feuille(suite(0, m).map(() => 62), [l1.map((v, i) => (i === u ? '?' : v)), ...suite(1, m).map((r) => (r === m ? [fin] : suite(0, m - r).map(() => '…')))], { sel: ['A2', '=A1+B1'] })}La cellule ${der} affiche $${fin}$. Quel nombre a-t-on tapé dans ${c} ?`,
              answer: String(x),
              hint1: `Appelle $x$ le nombre de ${c}. Écris ce que calcule chaque cellule, ligne après ligne.`, hint2: `Sur la ligne $2$, on trouve ${liste(R[1].map((t) => `$${poly(t)}$`))}. Fais de même pour la ligne $3$.`,
              solution: `On appelle $x$ le nombre de ${c}. Chaque cellule additionne la cellule du dessus et sa voisine de droite.\n\n${suite(1, m).map((r) => `Ligne $${r + 1}$ : ${R[r].map((t) => `$${poly(t)}$`).join(' ; ')}.`).join('\n\n')}\n\nOn résout $${m}x + ${K} = ${fin}$, donc $${m}x = ${m * x}$ et $x = ${x}$.\n\nOn a tapé $${x}$ dans ${c}.`,
              fautes: uniques(x, [{ a: m * x, m: `C'est presque fini. Combien de fois le nombre cherché est-il compté dans ${der} ?` }, { a: fin - somme(l1.filter((_, i) => i !== u)), m: `Tu as compté chaque nombre une seule fois. Écris le calcul de chaque ligne : certains nombres reviennent plusieurs fois dans ${der}.` }])
            });
          },
          () => { // recette maximale : resserrer le pas
            const f = pick(VENTES), s = rnd(4, 5), best = pick(s > 4 ? [12, 14, 16, 17, 18, 19] : [9, 11, 13, 15]), d = pick(f.d), m = 2 * best, B = (p) => d * (m - p), R = (p) => p * B(p), P = suite(1, 6).map((i) => i * s).filter((p) => p < m - 1), pres = Math.round(best / s) * s, ligne = (p) => [p, B(p), R(p)], t = ['Prix (€)', f.t, 'Recette (€)'];
            return exo({
              title: 'Défi : le prix qui rapporte le plus', skill: 'Resserrer le pas pour trouver un maximum',
              statement: `${f.a}\n\nIl saisit ${k(`=${d * m}-${d}*A2`)} dans B2 et ${k('=A2*B2')} dans C2, puis recopie ces formules vers le bas.${feuille([76, 92, 96], [t, ...P.map(ligne)])}Le prix doit être un nombre entier d'euros. Quel prix, en euros, donne la plus grande recette possible ?`,
              answer: String(best), acceptedAnswers: [`${best} €`, `${best} euros`],
              hint1: `Dans la feuille, les prix vont de $${s}$ en $${s}$. Le meilleur prix n'y est peut-être pas.`, hint2: `La plus grande recette affichée est pour $${pres}$ €. Calcule la recette pour les prix entiers situés entre $${pres - s}$ € et $${pres + s}$ €.`,
              solution: `Dans la feuille, la recette augmente jusqu'à $${pres}$ €, puis diminue. Le meilleur prix est donc entre $${pres - s}$ € et $${pres + s}$ €.\n\nOn refait la feuille avec un pas de $1$ entre ces deux prix. Voici les lignes les plus utiles :${feuille([70, 90, 90], [t, ...suite(best - 2, best + 2).map(ligne)])}La recette la plus grande est $${nb(R(best))}$ €, pour un prix de $${best}$ €.`,
              fautes: uniques(best, [{ a: pres, m: `C'est le meilleur prix **parmi ceux de la feuille**. Mais les prix vont de $${s}$ en $${s}$ : essaie aussi les prix situés entre deux lignes.` }, { a: [best - 1, best + 1], m: 'Tu es tout près. Calcule aussi la recette pour le prix juste avant et pour le prix juste après.' }, { a: [R(best), R(pres)], m: 'C\'est une recette. La question porte sur le prix à choisir.' }, { a: s, m: 'C\'est le prix qui attire le plus de monde. Mais regarde la colonne C : la recette y est-elle la plus grande ?' }])
            });
          },
          () => { // chemins : la même formule recopiée dans les deux sens
            const [nc, nl] = pick([[4, 4], [5, 3], [5, 4]]), nom = ([x, y]) => LET[x] + (y + 1), dedans = suite(1, nl - 1).flatMap((y) => suite(1, nc - 1).map((x) => [x, y])).slice(0, -1);
            const grille = (F) => { const g = []; suite(0, nl - 1).forEach((y) => { g[y] = []; suite(0, nc - 1).forEach((x) => { g[y][x] = !x || !y ? 1 : F.some((c) => c[0] === x && c[1] === y) ? 0 : g[y][x - 1] + g[y - 1][x]; }); }); return g; };
            const fermes = cherche(() => tire(dedans, rnd(1, 2)).sort((a, b) => a[1] - b[1] || a[0] - b[0]), (F) => grille(F)[nl - 1][nc - 1] > 5), g = grille(fermes), rep = g[nl - 1][nc - 1], fin = nom([nc - 1, nl - 1]), p = prenom(), deux = fermes.length > 1, w = suite(1, nc).map(() => 50);
            const vide = g.map((l, y) => l.map((v, x) => (!x || !y || !v ? v : x === nc - 1 && y === nl - 1 ? '?' : '')));
            return exo({
              title: 'Défi : compter des chemins avec un tableur', skill: 'Recopier une formule dans les deux sens',
              statement: `Chaque cellule de cette feuille est un carrefour. ${p.nom} part de A1 et avance seulement vers la droite ou vers le bas. On veut compter les chemins qui mènent à chaque carrefour.${feuille(w, vide)}Dans B2, on saisit ${k('=A2+B1')}, puis on recopie cette formule dans tout le tableau, sauf dans ${liste(fermes.map(nom))} : ${deux ? 'ces carrefours sont fermés' : 'ce carrefour est fermé'}, on y a tapé $0$. Quel nombre affiche la cellule ${fin} ?`,
              answer: String(rep), acceptedAnswers: [`${rep} chemins`],
              hint1: 'Remplis la feuille ligne par ligne. Chaque cellule additionne celle de gauche et celle du dessus.', hint2: `La ligne $2$ affiche ${liste(g[1].map((v) => `$${v}$`))}. Continue avec la ligne $3$.`,
              solution: `Pour arriver à un carrefour, on vient de la gauche ou du dessus : on additionne ces deux nombres de chemins. C'est ce que fait la formule, partout où elle est recopiée.${feuille(w, g)}La cellule ${fin} affiche $${rep}$ : il y a $${rep}$ chemins de A1 à ${fin}.`,
              fautes: uniques(rep, [{ a: grille([])[nl - 1][nc - 1], m: `Tu as compté des chemins qui passent par un carrefour fermé. Dans ${liste(fermes.map(nom))}, garde le nombre $0$.` }, ...(deux ? [{ a: fermes.map((c) => grille([c])[nl - 1][nc - 1]), m: `Un seul des deux carrefours fermés a été pris en compte. Garde $0$ dans ${liste(fermes.map(nom))}.` }] : [])])
            });
          },
          () => { // de la conjecture à la démonstration
            const { f, v, dit, e } = pick(PREUVES)(), p = prenom(), N = cherche(() => [rnd(1, 4), rnd(5, 9), rnd(10, 19), rnd(20, 60)], () => true);
            return ordre({
              titre: 'Défi : de la conjecture à la preuve', competence: 'Démontrer une propriété observée dans une feuille de calcul',
              sujet: `${p.nom} tape des nombres entiers dans la colonne A. ${maj(p.il)} saisit une formule dans B2, puis la recopie vers le bas.${feuille([80, 214], [['Nombre', 'Résultat'], ...N.map((n) => [n, v(n)])], { sel: ['B2', f] })}Tous les résultats semblent être ${dit}. Mais quatre lignes ne prouvent rien pour les autres nombres. Voici une démonstration, dans le désordre.`,
              etapes: ['On appelle $n$ le nombre entier tapé dans la colonne A.', ...e],
              retenir: 'Le tableur aide à deviner une propriété. Pour la démontrer, on remplace le nombre par une lettre et on calcule.', indice: 'Une démonstration vraie pour tous les nombres entiers commence par donner un nom au nombre de départ.'
            });
          }
        ]
      };
    }
  });
})();
