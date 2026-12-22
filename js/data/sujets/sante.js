/**
 * Épreuves blanches des études de santé : prépa santé (niveau terminale) et première année (PASS, L.AS).
 * Format et contrôles : README, scripts/tests/test_sujets.js. Recalcul indépendant : scripts/tests/sujets_verify_sante.js.
 * Les questions à propositions multiples sont le format réel de ces épreuves. Une seule source par question (qcm) : l'énoncé,
 * la liste des propositions justes et les justifications en sont tirés, ils ne peuvent pas se contredire.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;

  // ------------------------------------------------------------------ questions
  const LETTRES = ['A', 'B', 'C', 'D', 'E'];
  const V = true, F = false;
  /** props : cinq [vraie ou fausse, proposition, justification]. */
  const qcm = (n, question, props) => {
    const justes = LETTRES.filter((_, i) => props[i][0]).join(', ');
    return {
      e: `**${n}.** ${question}\n\n${props.map((p, i) => `**${LETTRES[i]}.** ${p[1]}`).join('\n\n')}`,
      c: `**${n}.** ${justes.length > 1 ? 'Propositions justes' : 'Une seule proposition juste'} : **${justes}**.\n\n${props.map((p, i) => `**${LETTRES[i]}. ${p[0] ? 'Juste' : 'Fausse'}.** ${p[2]}`).join('\n\n')}`,
      b: `Question ${n} : 1 point si ${justes.length > 1 ? `les seules cases cochées sont ${justes.replace(/, (?=.$)/, ' et ')}` : `la seule case cochée est ${justes}`}`
    };
  };
  const redige = (n, e, c, ...b) => ({ e, c, b: `Question ${n} : ${b.join('')}` });
  const DISCORDANCES = 'Règle des discordances pour les questions à propositions multiples (indicative : chaque faculté a la sienne) : aucune discordance, 1 point ; une, 0,5 point ; deux, 0,2 point ; trois ou plus, 0 point. Une discordance est une proposition juste non cochée, ou une proposition fausse cochée';
  /** « 5 % » ne se coupe pas en fin de ligne : le signe passe dans la formule. */
  const unites = (t) => t.replace(/\$ %/g, '\\ \\%$$');
  /** Assemble une partie : documents et questions, dans l'ordre. Un texte seul est un document ou une consigne. */
  const partie = (titre, points, duree, chapitres, contenu, conseils) => ({
    titre, points, duree, chapitres, conseils: unites(conseils),
    enonce: unites(contenu.map((x) => (typeof x === 'string' ? x : x.e)).join('\n\n')),
    corrige: unites(contenu.filter((x) => typeof x !== 'string').map((x) => x.c).join('\n\n')),
    bareme: contenu.filter((x) => typeof x !== 'string').map((x) => x.b).concat([DISCORDANCES])
  });
  const CONSIGNE = '*Pour chaque question à propositions A à E, une ou plusieurs propositions sont justes.*';

  // ------------------------------------------------------------------ figures (coordonnées calculées)
  const GRIS = 'var(--text-muted, #64748b)', NOIR = 'var(--text-main, #0f172a)', BLEU = 'var(--fig-bleu, #2563eb)', ROUGE = 'var(--fig-rouge, #dc2626)', VERT = 'var(--fig-vert, #047857)';
  const n1 = (x) => Math.round(x * 10) / 10;
  const vir = (x) => String(x).replace('.', ',');
  const svg = (w, h, label, corps) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w + 60}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${corps}</svg>\n\n`;
  const trait = (x1, y1, x2, y2, c = GRIS, e = 1.4, plus = '') => `<line x1="${n1(x1)}" y1="${n1(y1)}" x2="${n1(x2)}" y2="${n1(y2)}" stroke="${c}" stroke-width="${e}"${plus}/>`;
  const mot = (x, y, s, c = GRIS, t = 13, a = 'middle') => `<text x="${n1(x)}" y="${n1(y)}" font-family="system-ui, sans-serif" font-size="${t}" fill="${c}" text-anchor="${a}">${s}</text>`;
  const ligne = (pts, c, plus = '') => `<polyline points="${pts.map(([x, y]) => `${n1(x)},${n1(y)}`).join(' ')}" fill="none" stroke="${c}" stroke-width="2.2" stroke-linejoin="round"${plus}/>`;
  const rond = (x, y, c, e = 3) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${e}" fill="${c}"/>`;
  const courbe = (f, a, b, X, Y, n = 80) => Array.from({ length: n + 1 }, (_, k) => a + (b - a) * k / n).map((t) => [X(t), Y(f(t))]);
  const axes = (x0, y0, x1, y1) => trait(x0, y0, x1, y0, GRIS, 1.6) + trait(x0, y0, x0, y1, GRIS, 1.6);
  const TIRETS = ' stroke-dasharray="5 4"';

  /** C(t) = 10 t exp(-t/2), quadrillage de 1 h et 1 mg/L. */
  const figureOrale = () => {
    const X = (t) => 40 + 30 * t, Y = (y) => 200 - 22 * y;
    let g = '';
    for (let t = 1; t <= 10; t++) g += trait(X(t), Y(8), X(t), Y(0), GRIS, 0.4);
    for (let t = 0; t <= 10; t++) g += mot(X(t), 217, t);
    for (let y = 1; y <= 8; y++) g += trait(X(0), Y(y), X(10), Y(y), GRIS, 0.4) + mot(33, Y(y) + 4.5, y, GRIS, 13, 'end');
    return svg(360, 242, 'Courbe de la concentration en milligrammes par litre en fonction du temps, de 0 à 10 heures. Elle part de 0, monte jusqu’à un maximum entre 7 et 8 pour t égal à 2 heures, puis redescend lentement vers 0.',
      g + axes(X(0), Y(0), X(10), Y(8.3)) + ligne(courbe((t) => 10 * t * Math.exp(-t / 2), 0, 10, X, Y, 100), BLEU) + mot(X(5), 236, 'temps (h)') + mot(48, 16, 'C(t) en mg/L', BLEU, 13, 'start'));
  };

  /** Deux diagrammes en boîte. */
  const figureBoites = () => {
    const X = (v) => 30 + 6 * (v - 55);
    let g = '';
    for (let v = 60; v <= 100; v += 2) g += trait(X(v), 20, X(v), 148, GRIS, v % 10 ? 0.3 : 0.8) + (v % 10 ? '' : mot(X(v), 166, v));
    const boite = (y, [a, q, m, s, b], c, nom) => trait(X(a), y, X(q), y, c, 2) + trait(X(s), y, X(b), y, c, 2) + trait(X(a), y - 8, X(a), y + 8, c, 2) + trait(X(b), y - 8, X(b), y + 8, c, 2)
      + `<rect x="${X(q)}" y="${y - 16}" width="${X(s) - X(q)}" height="32" fill="none" stroke="${c}" stroke-width="2.2"/>` + trait(X(m), y - 16, X(m), y + 16, c, 3) + mot(20, y + 5, nom, c, 16);
    return svg(330, 190, 'Deux diagrammes en boîte. Groupe A : minimum 60, premier quartile 70, médiane 76, troisième quartile 84, maximum 100. Groupe B : minimum 62, premier quartile 72, médiane 80, troisième quartile 88, maximum 96.',
      g + boite(50, [60, 70, 76, 84, 100], BLEU, 'A') + boite(115, [62, 72, 80, 88, 96], ROUGE, 'B') + mot(170, 185, 'battements par minute'));
  };

  /** 40 points ramenés exactement à x : 50, 10 ; y : 130, 15 ; r = 0,6. Droite des moindres carrés non tracée. */
  const NUAGE = (() => {
    let g = 7; const h = () => { g = (g * 16807) % 2147483647; return g / 2147483647; };
    const n = 40, moy = (t) => t.reduce((a, b) => a + b, 0) / n;
    const reduire = (t) => { const m = moy(t), s = Math.sqrt(moy(t.map((x) => (x - m) ** 2))); return t.map((x) => (x - m) / s); };
    const u = reduire(Array.from({ length: n }, () => h() + h() - 1)), w = Array.from({ length: n }, () => h() + h() - 1);
    const b = moy(u.map((x, i) => x * w[i])), v = reduire(w.map((x, i) => x - moy(w) - b * u[i]));
    return u.map((x, i) => [50 + 10 * x, 130 + 15 * (0.6 * x + 0.8 * v[i])]);
  })();
  const figureNuage = () => {
    const X = (x) => 48 + 5.6 * (x - 25), Y = (y) => 200 - 2 * (y - 90);
    let g = '';
    for (let x = 30; x <= 70; x += 10) g += trait(X(x), Y(180), X(x), 200, GRIS, 0.4) + mot(X(x), 217, x);
    for (let y = 100; y <= 180; y += 20) g += trait(48, Y(y), X(76), Y(y), GRIS, 0.4) + mot(42, Y(y) + 4.5, y, GRIS, 13, 'end');
    return svg(350, 240, 'Nuage de 40 points : âge de 30 à 70 ans en abscisse, pression systolique de 100 à 165 millimètres de mercure environ en ordonnée. Les points montent en moyenne avec l’âge, avec une dispersion importante.',
      g + axes(48, 200, X(76), 14) + NUAGE.map(([x, y]) => rond(X(x), Y(y), BLEU)).join('') + mot(190, 235, 'âge (années)') + mot(54, 16, 'pression (mmHg)', GRIS, 13, 'start'));
  };

  /** Courbe de Kaplan-Meier : décès à 2, 6, 6, 12, 18 ; censures à 4, 9, 15, 24, 24. */
  const figureSurvie = () => {
    const X = (t) => 44 + 11.6 * t, Y = (s) => 184 - 160 * s;
    let g = '';
    for (let s = 0; s <= 5; s++) g += trait(44, Y(s / 5), X(25), Y(s / 5), GRIS, 0.4) + mot(38, Y(s / 5) + 4.5, vir(s / 5), GRIS, 13, 'end');
    const P = [[0, 1], [2, 1], [2, 0.9], [6, 0.9], [6, 0.675], [12, 0.675], [12, 0.54], [18, 0.54], [18, 0.36], [24, 0.36]].map(([t, s]) => [X(t), Y(s)]);
    const cens = [[4, 0.9], [9, 0.675], [15, 0.54], [24, 0.36]].map(([t, s]) => trait(X(t), Y(s) - 7, X(t), Y(s) + 7, ROUGE, 2)).join('');
    const exposes = [[0, 10], [6, 8], [12, 5], [18, 3], [24, 2]].map(([t, n]) => trait(X(t), 184, X(t), 189) + mot(X(t), 203, t) + mot(X(t), 260, n, NOIR)).join('');
    return svg(350, 268, 'Courbe de survie en escalier. Elle part de 1 et descend à 2, 6, 12 et 18 mois ; elle finit entre 0,3 et 0,4 à 24 mois. De petits traits marquent les censures à 4, 9, 15 et 24 mois. Nombre de patients à risque : 10 au départ, 8 à 6 mois, 5 à 12 mois, 3 à 18 mois, 2 à 24 mois.',
      g + axes(44, 184, X(25), 14) + ligne(P, BLEU) + cens + exposes + mot(200, 222, 'temps (mois)') + mot(44, 241, 'patients à risque', GRIS, 13, 'start') + mot(50, 16, 'survie', BLEU, 13, 'start') + mot(X(24.8), 16, '| : censure', ROUGE, 13, 'end'));
  };

  /** Concentration après injection, échelle semi-logarithmique : 10 mg/L au départ, demi-vie 4 h. */
  const figureSemiLog = () => {
    const X = (t) => 46 + 17.6 * t, Y = (c) => 196 - 114 * Math.log10(c / 0.5);
    let g = '';
    for (const c of [0.5, 0.6, 0.7, 0.8, 0.9, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 20]) g += trait(46, Y(c), X(16.4), Y(c), GRIS, [0.5, 1, 2, 5, 10, 20].includes(c) ? 0.8 : 0.3) + ([0.5, 1, 2, 5, 10, 20].includes(c) ? mot(40, Y(c) + 4.5, vir(c), GRIS, 13, 'end') : '');
    for (let t = 0; t <= 16; t += 2) g += trait(X(t), Y(20), X(t), 196, GRIS, 0.4) + (t % 4 ? '' : mot(X(t), 212, t));
    return svg(350, 236, 'Concentration en fonction du temps, échelle logarithmique en ordonnée, de 0,5 à 20 milligrammes par litre. Les points mesurés sont alignés sur une droite décroissante : 10 au temps 0, 5 à 4 heures, 2,5 à 8 heures.',
      g + axes(46, 196, X(16.4), 8) + ligne([[X(0), Y(10)], [X(16), Y(0.625)]], BLEU) + [0, 2, 4, 6, 8, 10, 12, 14, 16].map((t) => rond(X(t), Y(10 * 2 ** (-t / 4)), BLEU, 3.5)).join('') + mot(190, 230, 'temps (h)') + mot(X(8.4), Y(11.8), 'concentration (mg/L)', BLEU, 13, 'start'));
  };

  /** Courbe ROC à quatre seuils. */
  const figureRoc = () => {
    const X = (x) => 48 + 240 * x, Y = (y) => 256 - 240 * y;
    let g = '';
    for (let k = 1; k <= 5; k++) g += trait(X(k / 5), Y(1), X(k / 5), Y(0), GRIS, 0.4) + trait(X(0), Y(k / 5), X(1), Y(k / 5), GRIS, 0.4) + mot(X(k / 5), 273, vir(k / 5)) + mot(42, Y(k / 5) + 4.5, vir(k / 5), GRIS, 13, 'end');
    const P = [[0, 0], [0.01, 0.3], [0.05, 0.6], [0.2, 0.85], [0.5, 0.95], [1, 1]];
    return svg(330, 300, 'Courbe ROC formée de segments. Points des seuils : seuil 40, abscisse 0,01 et ordonnée 0,30 ; seuil 30, 0,05 et 0,60 ; seuil 20, 0,20 et 0,85 ; seuil 10, 0,50 et 0,95. La diagonale est tracée en pointillés.',
      g + axes(48, 256, X(1), Y(1)) + mot(44, 273, '0') + trait(X(0), Y(0), X(1), Y(1), GRIS, 1.4, TIRETS) + ligne(P.map(([x, y]) => [X(x), Y(y)]), BLEU) + P.slice(1, 5).map(([x, y]) => rond(X(x), Y(y), ROUGE, 4)).join('')
      + mot(X(0.01) + 10, Y(0.28), 'seuil 40', ROUGE, 13, 'start') + mot(X(0.05) + 10, Y(0.57), 'seuil 30', ROUGE, 13, 'start') + mot(X(0.2) + 8, Y(0.79), 'seuil 20', ROUGE, 13, 'start') + mot(X(0.5), Y(0.88), 'seuil 10', ROUGE, 13, 'start') + mot(168, 292, 'abscisse x') + mot(X(0.97), Y(0.06), 'ordonnée y : sensibilité', GRIS, 13, 'end'));
  };

  /** Deux densités normales : sains N(50 ; 5), malades N(65 ; 5), seuil 58. */
  const figureDeuxLois = () => {
    const X = (x) => 20 + 6.2 * (x - 32), Y = (y) => 170 - 1700 * y, d = (m) => (x) => Math.exp(-((x - m) ** 2) / 50) / (5 * Math.sqrt(2 * Math.PI));
    let g = '';
    for (let x = 35; x <= 80; x += 5) g += trait(X(x), 170, X(x), 175) + (x % 10 ? '' : mot(X(x), 190, x));
    return svg(340, 214, 'Deux courbes en cloche de même forme. Celle des sujets sains est centrée en 50, celle des malades en 65. Une droite verticale en pointillés marque le seuil 58 ; elles se chevauchent autour de cette valeur.',
      g + trait(14, 170, 330, 170, GRIS, 1.6) + ligne(courbe(d(50), 33, 67, X, Y), VERT) + ligne(courbe(d(65), 48, 81, X, Y), ROUGE) + trait(X(58), 24, X(58), 170, NOIR, 1.8, TIRETS) + mot(X(58), 17, 'seuil 58', NOIR) + mot(X(46.5), 46, 'sains', VERT, 14, 'end') + mot(X(69), 46, 'malades', ROUGE, 14, 'start') + mot(175, 208, 'marqueur (U/L)'));
  };

  /** Intervalles de confiance de quatre hazard ratios, échelle logarithmique. */
  const figureForet = () => {
    const X = (h) => 190 + 125 * Math.log(h) / Math.log(2) , L = [[1, 0.8, 0.65, 0.98], [2, 0.9, 0.7, 1.15], [3, 1.1, 0.85, 1.42], [4, 0.6, 0.35, 1.03]];
    let g = '';
    for (const h of [0.4, 0.5, 0.7, 1, 1.5, 2]) g += trait(X(h), 178, X(h), 184) + mot(X(h), 199, vir(h));
    return svg(350, 224, 'Quatre essais représentés par leur hazard ratio et son intervalle de confiance à 95 %. Essai 1 : 0,80, de 0,65 à 0,98. Essai 2 : 0,90, de 0,70 à 1,15. Essai 3 : 1,10, de 0,85 à 1,42. Essai 4 : 0,60, de 0,35 à 1,03. Un trait vertical marque la valeur 1.',
      trait(10, 178, 330, 178, GRIS, 1.6) + trait(X(1), 8, X(1), 178, GRIS, 1.4, TIRETS) + g + L.map(([n, h, a, b], i) => { const y = 34 + 42 * i, c = BLEU; return trait(X(a), y, X(b), y, c, 2.2) + trait(X(a), y - 6, X(a), y + 6, c, 2.2) + trait(X(b), y - 6, X(b), y + 6, c, 2.2) + `<rect x="${n1(X(h) - 4.5)}" y="${y - 4.5}" width="9" height="9" fill="${c}"/>` + mot(325, y + 5, `essai ${n}`, NOIR, 13, 'end'); }).join('') + mot(190, 219, 'hazard ratio (échelle logarithmique)'));
  };

  /** Injections répétées : 4 mg/L toutes les 8 h, élimination exp(-0,1 t). */
  const figureDosesRepetees = () => {
    const X = (t) => 40 + 4.6 * t, Y = (c) => 190 - 21 * c, P = [];
    let c = 0;
    for (let k = 0; k < 8; k++) { P.push([X(8 * k), Y(c)]); c += 4; for (let j = 0; j <= 8; j++) P.push([X(8 * k + j), Y(c * Math.exp(-0.1 * j))]); c *= Math.exp(-0.8); }
    let g = '';
    for (let y = 1; y <= 8; y++) g += trait(40, Y(y), X(64), Y(y), GRIS, 0.4) + (y % 2 ? '' : mot(34, Y(y) + 4.5, y, GRIS, 13, 'end'));
    for (let t = 0; t <= 64; t += 8) g += trait(X(t), 190, X(t), 195) + mot(X(t), 209, t);
    return svg(350, 236, 'Concentration en milligrammes par litre pendant 64 heures. Toutes les 8 heures, une injection fait monter la courbe de 4, puis elle décroît. Les maximums successifs augmentent de moins en moins et se stabilisent un peu au-dessus de 7, les minimums un peu au-dessus de 3.',
      g + axes(40, 190, X(64), 14) + ligne(P, BLEU) + mot(190, 230, 'temps (h)') + mot(46, 16, 'concentration (mg/L)', BLEU, 13, 'start'));
  };

  window.MATHS_SUJETS = window.MATHS_SUJETS || [];

  // =================================================================== prépa santé, sujet 1
  window.MATHS_SUJETS.push({
    id: 'sante-blanche-1',
    level: 'sante',
    concours: 'Prépa santé, niveau terminale', epreuve: 'Épreuve blanche de mathématiques',
    titre: 'Sujet 1 : dilutions, concentration maximale et dépistage',
    duree: '1 h 30', points: 20, calculatrice: false,
    titreTag: 'Prépa santé : épreuve blanche de maths corrigée, sujet 1',
    description: 'Épreuve blanche de maths pour la prépa santé, niveau terminale : doses et dilutions, exponentielle, logarithme, dépistage, loi binomiale. Corrigé.',
    intro: r`Sept questions rédigées et six questions à propositions multiples, pour préparer en terminale l'entrée dans les études de santé. Ces épreuves n'ont pas de programme national : questions, durée et barème changent d'une université à l'autre. Ici, tout se calcule à la main.`,
    chapitres: ['sante-01', 'sante-02', 'sante-03', 'sante-04', 'sante-05', 'sante-06', 'sante-08', 'sante-09', 'sante-11'],
    parties: [
      partie('Partie 1 : doses, dilutions et unités', 5, '20 min', ['sante-01', 'sante-02', 'sante-03'], [
        `Les situations et les données de ce sujet sont fictives : ce ne sont pas des consignes de soin. Les quatre questions sont indépendantes.\n\n${CONSIGNE}`,
        redige(1, r`**1.** On prescrit une molécule fictive X à un patient de $60$ kg : $15$ mg par kg et par prise, $4$ prises par jour. La solution injectable contient $10$ mg de X par mL.

**a)** Calculer la masse de X par prise, en mg, puis la masse par jour, en g.

**b)** Calculer le volume de solution à perfuser à chaque prise.

**c)** La perfusion dure $30$ min, avec un perfuseur qui délivre $20$ gouttes par mL. Calculer le débit en mL/h, puis en gouttes par minute.`,
        r`**1. a)** Par prise : $15 \times 60 = 900$ mg. Par jour : $4 \times 900 = 3\,600$ mg, soit $3{,}6$ g.

**b)** Volume $= \dfrac{\text{masse}}{\text{concentration}} = \dfrac{900}{10} = 90$ mL.

**c)** $90$ mL passent en une demi-heure : le débit est $\dfrac{90}{0{,}5} = 180$ mL/h.

$90$ mL représentent $90 \times 20 = 1\,800$ gouttes, en $30$ min : $\dfrac{1\,800}{30} = 60$ gouttes par minute, soit une goutte par seconde.`,
        '1,5 point, dont 0,5 par sous-question (résultat et unité)'),
        redige(2, r`**2.** Une solution mère contient $50$ g/L d'un soluté.

**a)** On veut préparer $200$ mL d'une solution fille à $2$ g/L. Donner le facteur de dilution, le volume de solution mère à prélever, puis décrire la préparation en une phrase.

**b)** On dilue ensuite $10$ fois la solution fille. Donner la nouvelle concentration en g/L, puis en µg/mL.

**c)** Exprimer la concentration de la solution mère en pourcentage masse/volume (nombre de grammes pour $100$ mL).`,
        r`**2. a)** Facteur de dilution : $\dfrac{50}{2} = 25$. Volume à prélever : $\dfrac{200}{25} = 8$ mL.

On verse $8$ mL de solution mère dans une fiole jaugée de $200$ mL, puis on complète avec le solvant jusqu'au trait et on mélange.

*Contrôle :* $8$ mL à $50$ g/L contiennent $0{,}4$ g ; $200$ mL à $2$ g/L aussi.

**b)** $\dfrac{2}{10} = 0{,}2$ g/L. Or $1$ g/L $= 1$ mg/mL $= 1\,000$ µg/mL, donc la concentration est $200$ µg/mL.

**c)** $50$ g dans $1\,000$ mL, donc $5$ g dans $100$ mL : la solution mère est à $5$ %.`,
        '1,5 point, dont 0,5 par sous-question'),
        qcm(3, r`Un échantillon de sang contient $4{,}5 \times 10^{6}$ globules rouges par mm³. Un globule rouge a un diamètre de $7$ µm et un volume de $90$ µm³.`, [
          [V, r`Un volume de $1$ mm³ est égal à $1$ µL.`, r`$1$ L $= 1$ dm³ $= 10^{6}$ mm³, donc $1$ mm³ $= 10^{-6}$ L $= 1$ µL.`],
          [V, r`Ce sang contient $4{,}5 \times 10^{12}$ globules rouges par litre.`, r`Un litre contient $10^{6}$ mm³ : $4{,}5 \times 10^{6} \times 10^{6} = 4{,}5 \times 10^{12}$.`],
          [F, r`Un tube de $5$ mL en contient $2{,}25 \times 10^{9}$.`, r`$5$ mL $= 5 \times 10^{3}$ mm³, donc $4{,}5 \times 10^{6} \times 5 \times 10^{3} = 2{,}25 \times 10^{10}$ globules rouges. La proposition oublie un facteur $10$.`],
          [V, r`Alignés côte à côte, les globules rouges d'un seul mm³ formeraient une file de $31{,}5$ m.`, r`$4{,}5 \times 10^{6} \times 7 \times 10^{-6} = 31{,}5$ m.`],
          [F, r`Les globules rouges occupent $4{,}05$ % du volume de ce sang.`, r`Dans $1$ mm³ $= 10^{9}$ µm³, ils occupent $4{,}5 \times 10^{6} \times 90 = 4{,}05 \times 10^{8}$ µm³, soit une proportion de $0{,}405$, c'est-à-dire $40{,}5$ %.`]]),
        qcm(4, r`La concentration d'un produit dans le sang baisse de $20$ % entre $8$ h et $9$ h, puis de $30$ % entre $9$ h et $10$ h.`, [
          [F, r`Entre $8$ h et $10$ h, elle a baissé de $50$ %.`, r`Les pourcentages ne s'ajoutent pas : ils ne portent pas sur la même valeur de départ. On multiplie les coefficients : $0{,}8 \times 0{,}7 = 0{,}56$.`],
          [V, r`Entre $8$ h et $10$ h, elle a baissé de $44$ %.`, r`Coefficient global $0{,}8 \times 0{,}7 = 0{,}56$, et $1 - 0{,}56 = 0{,}44$.`],
          [V, r`Pour revenir de la valeur de $9$ h à celle de $8$ h, il faudrait une hausse de $25$ %.`, r`On divise par $0{,}8$, donc on multiplie par $\dfrac{1}{0{,}8} = 1{,}25$.`],
          [V, r`Une baisse de $30$ % suivie d'une baisse de $20$ % donnerait la même valeur finale.`, r`$0{,}7 \times 0{,}8 = 0{,}8 \times 0{,}7$ : l'ordre ne change pas le produit.`],
          [V, r`Si la concentration à $10$ h est $28$ mg/L, elle était de $50$ mg/L à $8$ h.`, r`$\dfrac{28}{0{,}56} = 50$, et on vérifie : $50 \times 0{,}56 = 28$.`]])
      ], r`• Écrire l'unité à chaque ligne : la plupart des erreurs de dose sont des erreurs d'unité.
• Contrôler l'ordre de grandeur : un volume à perfuser de $9$ mL ou de $900$ mL devrait surprendre ici.
• En a) de la question 2, on complète **à** $200$ mL ; on n'ajoute pas $200$ mL.`),

      partie('Partie 2 : une concentration au cours du temps', 8, '40 min', ['sante-04', 'sante-05', 'sante-06', 'sante-11'], [
        r`On donne $e^{-1} \approx 0{,}37$, $e^{-4} \approx 0{,}018$, $\ln 2 \approx 0{,}69$ et $\log 2 \approx 0{,}30$.

Après la prise par voie orale d'une molécule fictive Y, sa concentration dans le sang, en mg/L, est modélisée par la fonction $C$ définie sur $[0 ; +\infty[$ par
$$C(t) = 10\,t\,e^{-0{,}5t},$$
où $t$ est le temps écoulé en heures.` + figureOrale() + r`Les questions 5, 6 et 7 portent sur cette fonction ; les questions 8 et 9 en sont indépendantes.`,
        redige(5, r`**5. a)** Montrer que, pour tout $t \geq 0$, $C'(t) = 5(2 - t)\,e^{-0{,}5t}$.

**b)** On rappelle que $\lim\limits_{x \to +\infty} x\,e^{-x} = 0$. En déduire la limite de $C$ en $+\infty$, puis dresser le tableau de variations de $C$.

**c)** Au bout de combien de temps la concentration est-elle maximale ? Donner la valeur exacte de ce maximum, puis une valeur approchée au dixième.`,
        r`**5. a)** $C$ est un produit de fonctions dérivables. Avec $u(t) = 10t$ et $v(t) = e^{-0{,}5t}$, on a $u'(t) = 10$ et $v'(t) = -0{,}5\,e^{-0{,}5t}$. Donc
$$\begin{aligned} C'(t) &= 10\,e^{-0{,}5t} - 5t\,e^{-0{,}5t} \\ &= 5(2 - t)\,e^{-0{,}5t}. \end{aligned}$$

**b)** On pose $x = 0{,}5t$ : $C(t) = 20\,x\,e^{-x}$, et $x$ tend vers $+\infty$ avec $t$. Donc $\lim\limits_{t \to +\infty} C(t) = 0$.

Comme $5\,e^{-0{,}5t} > 0$, $C'(t)$ est du signe de $2 - t$.

| $t$ | $0$ | de $0$ à $2$ | $2$ | après $2$ | $+\infty$ |
|---|---|---|---|---|---|
| $C'(t)$ | | $+$ | $0$ | $-$ | |
| $C(t)$ | $0$ | croît | $20\,e^{-1}$ | décroît | tend vers $0$ |

**c)** La concentration est maximale au bout de $2$ h, et $C(2) = 20\,e^{-1} \approx 20 \times 0{,}37 = 7{,}4$ mg/L.`,
        '2,5 points, dont 1 pour a), 1 pour b), 0,5 pour c)'),
        redige(6, r`**6.** Le produit est actif lorsque sa concentration est supérieure ou égale à $5$ mg/L.

**a)** On rappelle qu'une fonction $f$ continue et strictement décroissante sur $[a ; +\infty[$ prend une seule fois chaque valeur strictement comprise entre sa limite en $+\infty$ et $f(a)$. Démontrer que l'équation $C(t) = 5$ a une unique solution dans l'intervalle $[2 ; +\infty[$. Dans la suite, on admet qu'elle en a aussi une seule dans $[0 ; 2]$.

**b)** Lire sur le graphique une valeur approchée des deux solutions. En déduire la durée d'action, à une demi-heure près.`,
        r`**6. a)** Sur $[2 ; +\infty[$, la fonction $C$ est continue et strictement décroissante. De plus $C(2) \approx 7{,}4 > 5$ et $\lim\limits_{t \to +\infty} C(t) = 0 < 5$. D'après la propriété rappelée (c'est un corollaire du théorème des valeurs intermédiaires), l'équation $C(t) = 5$ a une unique solution dans cet intervalle.

**b)** La droite d'ordonnée $5$ coupe la courbe aux abscisses $0{,}7$ et $4{,}3$ environ. Comme $C$ croît puis décroît, la concentration dépasse $5$ mg/L entre ces deux instants. Le produit agit pendant environ $4{,}3 - 0{,}7 = 3{,}6$ h, soit $3$ h $30$ min à une demi-heure près.`,
        '1,5 point, dont 1 pour a) (continuité, stricte monotonie, valeurs) et 0,5 pour b)'),
        redige(7, r`**7. a)** Vérifier que la fonction $G$ définie par $G(t) = -20(t + 2)\,e^{-0{,}5t}$ est une primitive de $C$ sur $[0 ; +\infty[$.

**b)** Calculer $\displaystyle\int_0^8 C(t)\,dt$ : valeur exacte, puis valeur approchée à l'unité.

**c)** Que représente ce nombre sur le graphique ? Préciser son unité.`,
        r`**7. a)** On dérive le produit :
$$\begin{aligned} G'(t) &= -20\,e^{-0{,}5t} + 10(t + 2)\,e^{-0{,}5t} \\ &= 10\,t\,e^{-0{,}5t} = C(t). \end{aligned}$$
Donc $G$ est une primitive de $C$.

**b)** $\displaystyle\int_0^8 C(t)\,dt = G(8) - G(0) = -200\,e^{-4} + 40 = 40 - 200\,e^{-4}$.

Valeur approchée : $40 - 200 \times 0{,}018 = 36{,}4$, soit $36$ à l'unité.

**c)** C'est l'aire comprise entre la courbe et l'axe des abscisses, de $t = 0$ à $t = 8$ h. On multiplie des mg/L par des heures : l'unité est le mg·h/L. En pharmacocinétique, on l'appelle « aire sous la courbe » (AUC).`,
        '2 points, dont 0,5 pour a), 1 pour b), 0,5 pour c)'),
        qcm(8, r`Après une injection intraveineuse, la concentration d'une autre molécule vaut $C(t) = 16\,e^{-kt}$, en mg/L, avec $t$ en heures. Sa demi-vie est de $3$ h.`, [
          [V, r`La constante $k$ vaut environ $0{,}23$ h$^{-1}$.`, r`$k = \dfrac{\ln 2}{3} \approx \dfrac{0{,}69}{3} = 0{,}23$ h$^{-1}$.`],
          [F, r`Au bout de $9$ h, la concentration est de $16 \div 3 \approx 5{,}3$ mg/L.`, r`$9$ h représentent $3$ demi-vies : on divise trois fois de suite par $2$, donc par $8$. Il reste $\dfrac{16}{8} = 2$ mg/L.`],
          [F, r`Au bout de $6$ h, la molécule est totalement éliminée.`, r`Après deux demi-vies, il reste le quart : $\dfrac{16}{4} = 4$ mg/L. Une exponentielle ne s'annule jamais.`],
          [V, r`Pour tout $t \geq 0$, $C(t) = 16 \times 2^{-t/3}$.`, r`$e^{-kt} = e^{-\frac{t}{3}\ln 2} = 2^{-t/3}$.`],
          [F, r`À l'instant $t = 0$, la concentration diminue à la vitesse de $16$ mg/L par heure.`, r`$C'(0) = -16k \approx -3{,}7$ : elle diminue de $3{,}7$ mg/L par heure à cet instant. $16$ est la concentration initiale, pas la vitesse.`]]),
        qcm(9, r`Pour les solutions acides étudiées ici, $\text{pH} = -\log c$, où $c$ est la concentration en ions H₃O⁺, en mol/L. On étudie une solution S de pH $4$.`, [
          [F, r`Diluée $10$ fois, la solution S a un pH de $3$.`, r`La concentration est divisée par $10$ : $c = 10^{-5}$ mol/L et le pH **augmente** à $5$. Une solution diluée est moins acide.`],
          [F, r`Une solution deux fois plus concentrée que S en ions H₃O⁺ a un pH de $8$.`, r`$\text{pH} = -\log(2 \times 10^{-4}) = 4 - \log 2 \approx 3{,}7$. Doubler la concentration ne double pas le pH, elle le fait baisser de $0{,}3$.`],
          [V, r`Dans la solution S, $c = 10^{-4}$ mol/L.`, r`$-\log c = 4$ équivaut à $c = 10^{-4}$.`],
          [F, r`Une solution de pH $2$ est deux fois plus concentrée que S en ions H₃O⁺.`, r`$\dfrac{10^{-2}}{10^{-4}} = 100$ : elle est cent fois plus concentrée.`],
          [F, r`En mélangeant deux volumes égaux, l'un de S et l'autre d'une solution de pH $2$, on obtient une solution de pH $3$.`, r`On fait la moyenne des concentrations, pas celle des pH : $c = \dfrac{10^{-4} + 10^{-2}}{2} = 5{,}05 \times 10^{-3}$ mol/L, donc le pH vaut environ $2{,}3$.`]])
      ], r`• Question 5 : factoriser l'exponentielle avant d'étudier le signe ; écrire « du signe de $2 - t$ car $e^{-0{,}5t} > 0$ ».
• Question 6 : les trois arguments (continuité, stricte monotonie, valeurs encadrant $5$) sont attendus.
• Demi-vie : compter le nombre de demi-vies écoulées évite la plupart des calculs.`),

      partie('Partie 3 : dépistage et loi binomiale', 7, '30 min', ['sante-08', 'sante-09'], [
        r`Une maladie touche $2$ % d'une population. Un test de dépistage fictif est positif chez $90$ % des malades et négatif chez $95$ % des personnes non malades.

On choisit une personne au hasard. On note $M$ : « elle est malade » et $T$ : « son test est positif ». Les questions 10 et 11 utilisent ces données.`,
        redige(10, r`**10. a)** Représenter la situation par un arbre pondéré, ou donner toutes les probabilités qui y figurent.

**b)** Calculer $P(T)$.

**c)** Le test d'une personne est positif. Calculer la probabilité qu'elle soit malade, sous forme de fraction irréductible, puis au centième. Commenter.`,
        r`**10. a)** Premier niveau : $P(M) = 0{,}02$ et $P(\overline{M}) = 0{,}98$.

Second niveau, à partir de $M$ : $P_M(T) = 0{,}9$ et $P_M(\overline{T}) = 0{,}1$.

Second niveau, à partir de $\overline{M}$ : $P_{\overline{M}}(\overline{T}) = 0{,}95$ et $P_{\overline{M}}(T) = 0{,}05$.

**b)** D'après la formule des probabilités totales :
$$\begin{aligned} P(T) &= 0{,}02 \times 0{,}9 + 0{,}98 \times 0{,}05 \\ &= 0{,}018 + 0{,}049 = 0{,}067. \end{aligned}$$

**c)** $P_T(M) = \dfrac{P(M \cap T)}{P(T)} = \dfrac{0{,}018}{0{,}067} = \dfrac{18}{67} \approx 0{,}27$.

Environ une personne au test positif sur quatre seulement est malade. La maladie est rare : même avec un taux d'erreur de $5$ %, les personnes non malades, très nombreuses, fournissent plus de tests positifs que les malades. Un test positif demande donc un examen de confirmation.`,
        '2,5 points, dont 0,5 pour a), 1 pour b), 1 pour c) avec le commentaire'),
        qcm(11, r`On garde la même maladie et le même test.`, [
          [F, r`Dans une population où $20$ % des personnes sont malades, $P_T(M)$ resterait la même.`, r`Elle dépend de la fréquence de la maladie : $\dfrac{0{,}2 \times 0{,}9}{0{,}2 \times 0{,}9 + 0{,}8 \times 0{,}05} = \dfrac{0{,}18}{0{,}22} \approx 0{,}82$. Seules les qualités du test ne changent pas.`],
          [V, r`Sur $10\,000$ personnes testées, on attend en moyenne $490$ tests positifs chez des personnes non malades.`, r`$10\,000 \times 0{,}98 \times 0{,}05 = 490$.`],
          [F, r`Parmi les personnes dont le test est positif, $90$ % sont malades.`, r`C'est la confusion entre $P_M(T) = 0{,}9$ et $P_T(M) \approx 0{,}27$.`],
          [F, r`Parmi les personnes dont le test est négatif, $10$ % sont malades.`, r`$10$ % est la proportion de tests négatifs parmi les malades. Parmi les tests négatifs, il y a $\dfrac{0{,}002}{0{,}933} \approx 0{,}2$ % de malades.`],
          [V, r`Une personne dont le test est négatif a plus de $99$ % de chances de ne pas être malade.`, r`$P(\overline{T}) = 1 - 0{,}067 = 0{,}933$, donc $P_{\overline{T}}(\overline{M}) = \dfrac{0{,}98 \times 0{,}95}{0{,}933} = \dfrac{0{,}931}{0{,}933} \approx 0{,}998$.`]]),
        redige(12, r`**12.** Un traitement fictif provoque un effet indésirable chez $10$ % des patients. On traite $10$ patients ; on suppose leurs réactions indépendantes. Soit $X$ le nombre de patients qui ont cet effet.

On donne $0{,}9^{9} \approx 0{,}39$, $\;0{,}9^{10} \approx 0{,}35$, $\;\ln 0{,}01 \approx -4{,}61$ et $\ln 0{,}9 \approx -0{,}105$.

**a)** Justifier que $X$ suit une loi binomiale et donner ses paramètres. Combien de patients touchés attend-on en moyenne ?

**b)** Calculer $P(X \geq 1)$, puis $P(X \leq 1)$, au centième.

**c)** Combien de patients au minimum faudrait-il traiter pour observer au moins une fois cet effet avec une probabilité supérieure ou égale à $0{,}99$ ?`,
        r`**12. a)** On répète $10$ fois, de façon indépendante, la même épreuve à deux issues : le patient a l'effet (probabilité $0{,}1$) ou non. $X$ compte les succès, donc $X$ suit la loi binomiale $\mathcal{B}(10 ; 0{,}1)$. On attend en moyenne $E(X) = 10 \times 0{,}1 = 1$ patient.

**b)** $P(X \geq 1) = 1 - P(X = 0) = 1 - 0{,}9^{10} \approx 1 - 0{,}35 = 0{,}65$.

$P(X = 1) = 10 \times 0{,}1 \times 0{,}9^{9} \approx 0{,}39$, donc $P(X \leq 1) \approx 0{,}35 + 0{,}39 = 0{,}74$.

**c)** Avec $n$ patients, on cherche $1 - 0{,}9^{n} \geq 0{,}99$, c'est-à-dire $0{,}9^{n} \leq 0{,}01$, soit $n \ln 0{,}9 \leq \ln 0{,}01$.

Comme $\ln 0{,}9 < 0$, l'inégalité change de sens en divisant : $n \geq \dfrac{\ln 0{,}01}{\ln 0{,}9} \approx \dfrac{4{,}61}{0{,}105} \approx 43{,}9$.

Il faut traiter au moins $44$ patients.`,
        '2,5 points, dont 0,5 pour a), 1 pour b), 1 pour c)'),
        qcm(13, r`Une variable aléatoire $X$ suit la loi binomiale $\mathcal{B}(100 ; 0{,}2)$.`, [
          [V, r`L'espérance de $X$ est $20$.`, r`$E(X) = np = 100 \times 0{,}2 = 20$.`],
          [F, r`L'écart type de $X$ est $16$.`, r`$16$ est la variance : $np(1-p) = 100 \times 0{,}2 \times 0{,}8$. L'écart type est $\sqrt{16} = 4$.`],
          [V, r`$P(X = 0) = 0{,}8^{100}$.`, r`Aucun succès signifie $100$ échecs indépendants, chacun de probabilité $0{,}8$.`],
          [F, r`$P(X \geq 1) = 1 - 0{,}2^{100}$.`, r`Le contraire de « au moins un succès » est « aucun succès », de probabilité $0{,}8^{100}$. Donc $P(X \geq 1) = 1 - 0{,}8^{100}$. Le nombre $0{,}2^{100}$ est $P(X = 100)$.`],
          [V, r`À $n = 100$ fixé, c'est pour $p = 0{,}5$ que la variance d'une loi binomiale est la plus grande.`, r`$100\,p(1-p)$ est un trinôme en $p$, de racines $0$ et $1$, tourné vers le bas : son maximum est au milieu, en $p = 0{,}5$.`]])
      ], r`• Avant tout calcul, écrire qui est « sachant quoi » : « parmi les malades » et « parmi les tests positifs » ne désignent pas la même population.
• Loi binomiale : citer la répétition, l'indépendance et les deux issues.
• Diviser par $\ln 0{,}9$, négatif, renverse l'inégalité : c'est l'erreur la plus fréquente de la question 12.`)
    ]
  });

  // =================================================================== prépa santé, sujet 2
  window.MATHS_SUJETS.push({
    id: 'sante-blanche-2',
    level: 'sante',
    concours: 'Prépa santé, niveau terminale', epreuve: 'Épreuve blanche de mathématiques',
    titre: 'Sujet 2 : doses répétées, dérivée, intégrale et statistiques',
    duree: '1 h 30', points: 20, calculatrice: true,
    titreTag: 'Prépa santé : épreuve blanche de maths corrigée, sujet 2',
    description: 'Deuxième épreuve blanche de maths de prépa santé, avec calculatrice : reconstitution, prises répétées, intégrale, loi binomiale, statistiques.',
    intro: r`Six questions rédigées et six questions à propositions multiples, de niveau terminale : pourcentages, suites, exponentielle, intégrale, probabilités et statistiques. Le format de ces épreuves change d'une université à l'autre ; ici, une calculatrice scientifique est utile, mais chaque résultat se justifie.`,
    chapitres: ['sante-02', 'sante-03', 'sante-04', 'sante-05', 'sante-06', 'sante-07', 'sante-08', 'sante-09', 'sante-10', 'sante-11'],
    parties: [
      partie('Partie 1 : préparer une perfusion', 4, '15 min', ['sante-02', 'sante-03'], [
        `Les situations et les données de ce sujet sont fictives : ce ne sont pas des consignes de soin. Les trois questions sont indépendantes.\n\n${CONSIGNE}`,
        redige(1, r`**1.** Un flacon contient $2$ g d'une molécule fictive Z en poudre. On ajoute du solvant pour obtenir $20$ mL de solution. Un enfant de $18$ kg doit recevoir $50$ mg de Z par kg et par jour, en $3$ prises égales.

**a)** Calculer la concentration de la solution, en mg/mL.

**b)** Calculer la masse de Z par prise, puis le volume de solution à prélever.

**c)** Ce volume est placé dans une poche, complétée à $60$ mL, puis perfusé en $40$ min. Calculer le débit, en mL/h.

**d)** On ne doit jamais dépasser $1$ g par prise. À partir de quelle masse corporelle cette limite est-elle atteinte ?`,
        r`**1. a)** $2$ g $= 2\,000$ mg dans $20$ mL : $\dfrac{2\,000}{20} = 100$ mg/mL.

**b)** Par jour : $50 \times 18 = 900$ mg. Par prise : $\dfrac{900}{3} = 300$ mg. Volume : $\dfrac{300}{100} = 3$ mL.

**c)** $60$ mL en $40$ min, donc $\dfrac{60}{40} \times 60 = 90$ mL/h.

**d)** Pour une masse $m$ en kg, une prise contient $\dfrac{50m}{3}$ mg. On cherche $\dfrac{50m}{3} = 1\,000$, donc $m = \dfrac{3\,000}{50} = 60$ kg. La limite est atteinte à $60$ kg ; au-delà, la dose n'augmente plus.`,
        '2 points, dont 0,5 par sous-question (résultat et unité)'),
        qcm(2, r`Une poche de $500$ mL contient une solution de glucose à $5$ % (masse/volume : $5$ g pour $100$ mL). La masse molaire du glucose est $180$ g/mol.`, [
          [F, r`Pour la perfuser en $4$ h avec un perfuseur à $20$ gouttes par mL, il faut régler $125$ gouttes par minute.`, r`$125$ est le débit en mL/h. En gouttes : $\dfrac{500 \times 20}{4 \times 60} \approx 42$ gouttes par minute.`],
          [V, r`La poche contient $25$ g de glucose.`, r`$5$ g pour $100$ mL, donc $5 \times 5 = 25$ g pour $500$ mL.`],
          [V, r`La concentration molaire est d'environ $0{,}28$ mol/L.`, r`La concentration massique est $50$ g/L, donc $\dfrac{50}{180} \approx 0{,}28$ mol/L.`],
          [F, r`Pour préparer $100$ mL de solution à $2$ %, il faut en prélever $20$ mL.`, r`Il faut $2$ g de glucose, contenus dans $\dfrac{2}{5} \times 100 = 40$ mL. Avec $20$ mL, on obtiendrait une solution à $1$ %.`],
          [V, r`En complétant $10$ mL de cette solution à $100$ mL avec de l'eau, on obtient une solution à $0{,}5$ %.`, r`C'est une dilution au dixième : $\dfrac{5}{10} = 0{,}5$ %.`]]),
        qcm(3, r`Dans une région fictive, le nombre annuel de cas d'une maladie est passé de $400$ en 2020 à $600$ en 2025.`, [
          [F, r`Le taux d'évolution annuel moyen est de $10$ %.`, r`On ne divise pas $50$ % par $5$. Le coefficient annuel moyen est $1{,}5^{1/5} \approx 1{,}084$, soit environ $8{,}4$ % par an.`],
          [V, r`Le nombre de cas a augmenté de $50$ %.`, r`$\dfrac{600 - 400}{400} = 0{,}5$.`],
          [F, r`Une baisse de $50$ % ramènerait le nombre de cas à $400$.`, r`$600 \times 0{,}5 = 300$. Pour revenir à $400$, il faut une baisse d'un tiers, environ $33$ %.`],
          [V, r`Avec la même hausse en pourcentage de 2025 à 2030, on compterait $900$ cas en 2030.`, r`$600 \times 1{,}5 = 900$. L'augmentation est de $300$ cas, et non de $200$.`],
          [F, r`En base $100$ en 2020, l'indice de 2025 est $200$.`, r`$\dfrac{600}{400} \times 100 = 150$. $200$ est la hausse en nombre de cas.`]])
      ], r`• Question 1 : garder les mg et les mL jusqu'au bout, et ne convertir le temps qu'à la fin.
• Question 3 : pour un taux moyen, on prend une racine du coefficient global ; on ne divise pas le pourcentage par le nombre d'années.`),

      partie('Partie 2 : prises répétées, croissance et élimination', 5.5, '25 min', ['sante-04', 'sante-05', 'sante-07'], [
        redige(4, r`**4.** Un patient prend une dose d'une molécule fictive chaque matin. On note $u_n$ la quantité présente dans l'organisme, en mg, juste après la prise du jour $n$. Au jour $0$, $u_0 = 40$. En $24$ h, l'organisme élimine $40$ % de la quantité présente, puis la prise suivante ajoute $40$ mg.

**a)** Justifier que $u_{n+1} = 0{,}6\,u_n + 40$ pour tout entier $n$, puis calculer $u_1$ et $u_2$.

**b)** On pose $v_n = u_n - 100$. Montrer que la suite $(v_n)$ est géométrique, puis en déduire que $u_n = 100 - 60 \times 0{,}6^{n}$.

**c)** Calculer la limite de $(u_n)$ et l'interpréter.

**d)** À partir de quel jour la quantité juste après la prise dépasse-t-elle $95$ mg ?`,
        r`**4. a)** Éliminer $40$ %, c'est garder $60$ % : il reste $0{,}6\,u_n$ juste avant la prise suivante, qui ajoute $40$ mg. Donc $u_{n+1} = 0{,}6\,u_n + 40$.

$u_1 = 0{,}6 \times 40 + 40 = 64$ et $u_2 = 0{,}6 \times 64 + 40 = 78{,}4$.

**b)** $v_{n+1} = u_{n+1} - 100 = 0{,}6\,u_n - 60 = 0{,}6(u_n - 100) = 0{,}6\,v_n$.

La suite $(v_n)$ est géométrique de raison $0{,}6$ et de premier terme $v_0 = 40 - 100 = -60$. Donc $v_n = -60 \times 0{,}6^{n}$ et $u_n = 100 - 60 \times 0{,}6^{n}$.

**c)** Comme $0 < 0{,}6 < 1$, $0{,}6^{n}$ tend vers $0$ et $(u_n)$ tend vers $100$. À long terme, la quantité juste après chaque prise se stabilise à $100$ mg : l'organisme élimine alors $40$ mg par jour, exactement ce qu'apporte la prise.

**d)** $100 - 60 \times 0{,}6^{n} > 95$ équivaut à $0{,}6^{n} < \dfrac{5}{60} = \dfrac{1}{12}$, puis à $n \ln 0{,}6 < -\ln 12$.

Comme $\ln 0{,}6 < 0$ : $n > \dfrac{-\ln 12}{\ln 0{,}6} \approx 4{,}86$. C'est vrai à partir du jour $5$.

*Contrôle :* $u_4 \approx 92{,}2$ et $u_5 \approx 95{,}3$.`,
        '3,5 points, dont 1 pour a), 1 pour b), 0,5 pour c), 1 pour d)'),
        qcm(5, r`Une culture contient $500$ bactéries à l'instant $t = 0$. Leur nombre double toutes les $30$ min, et on le modélise par $N(t) = 500\,e^{kt}$, avec $t$ en heures.`, [
          [V, r`La constante $k$ est égale à $2 \ln 2$.`, r`On veut $e^{0{,}5k} = 2$, donc $0{,}5k = \ln 2$ et $k = 2\ln 2 \approx 1{,}39$ h$^{-1}$.`],
          [V, r`Au bout de $3$ h, il y a $32\,000$ bactéries.`, r`$3$ h, c'est $6$ doublements : $500 \times 2^{6} = 500 \times 64 = 32\,000$.`],
          [F, r`Au bout de $2$ h, il y a $2\,000$ bactéries.`, r`$2$ h, c'est $4$ doublements, donc $500 \times 16 = 8\,000$. Multiplier par $4$ correspond à $1$ h.`],
          [V, r`À chaque instant, la vitesse de croissance $N'(t)$ est proportionnelle à $N(t)$.`, r`$N'(t) = k \times 500\,e^{kt} = k\,N(t)$.`],
          [V, r`Le nombre de bactéries atteint un million au bout de $5{,}5$ h environ.`, r`$500 \times 4^{t} = 10^{6}$ équivaut à $4^{t} = 2\,000$, donc $t = \dfrac{\ln 2\,000}{\ln 4} \approx 5{,}48$ h.`]]),
        qcm(6, r`On mesure la concentration $C$ d'une molécule fictive, en mg/L, après une injection. Les logarithmes des mesures sont donnés ci-dessous.

| $t$ (h) | $0$ | $2$ | $4$ | $6$ |
|---|---|---|---|---|
| $\ln C$ | $3{,}0$ | $2{,}6$ | $2{,}2$ | $1{,}8$ |

On suppose que la tendance observée se poursuit.`, [
          [F, r`La concentration initiale est de $3$ mg/L.`, r`$\ln C(0) = 3$, donc $C(0) = e^{3} \approx 20{,}1$ mg/L.`],
          [F, r`La concentration diminue de $0{,}2$ mg/L à chaque heure.`, r`C'est $\ln C$ qui diminue de $0{,}2$ par heure. La concentration est multipliée chaque heure par $e^{-0{,}2} \approx 0{,}82$ : elle perd environ $18$ %.`],
          [V, r`La demi-vie est d'environ $3{,}5$ h.`, r`$\ln C = 3 - 0{,}2t$, donc $C(t) = e^{3}\,e^{-0{,}2t}$ et la demi-vie est $\dfrac{\ln 2}{0{,}2} \approx 3{,}47$ h.`],
          [V, r`Au bout de $10$ h, la concentration sera d'environ $2{,}7$ mg/L.`, r`$\ln C(10) = 3 - 2 = 1$, donc $C(10) = e \approx 2{,}7$ mg/L.`],
          [F, r`Au bout de $6$ h, la concentration est de $1{,}8$ mg/L.`, r`$1{,}8$ est la valeur de $\ln C$. La concentration est $e^{1{,}8} \approx 6{,}0$ mg/L.`]])
      ], r`• Question 4 : pour $(v_n)$, partir de $v_{n+1}$, remplacer $u_{n+1}$, puis factoriser par $0{,}6$.
• Question 6 : quand on donne $\ln C$, une droite décroissante traduit une élimination exponentielle ; sa pente est $-k$.`),

      partie('Partie 3 : absorption et élimination', 5, '25 min', ['sante-05', 'sante-06', 'sante-11'], [
        r`Après une prise par voie orale, la concentration d'une molécule fictive W dans le sang, en mg/L, est
$$C(t) = 12\left(e^{-0{,}2t} - e^{-t}\right),$$
où $t \geq 0$ est le temps en heures.`,
        redige(7, r`**7. a)** Calculer $C'(t)$.

**b)** Montrer que $C'(t) \geq 0$ équivaut à $e^{-0{,}8t} \geq 0{,}2$. En déduire que la concentration est maximale à l'instant $t_m = \dfrac{\ln 5}{0{,}8}$.

**c)** Donner une valeur approchée de $t_m$ en heures et minutes, puis de $C(t_m)$ au dixième.

**d)** Calculer $C'(0)$. Que représente ce nombre ?`,
        r`**7. a)** $C'(t) = 12\left(-0{,}2\,e^{-0{,}2t} + e^{-t}\right) = 12\left(e^{-t} - 0{,}2\,e^{-0{,}2t}\right)$.

**b)** $C'(t) \geq 0$ équivaut à $e^{-t} \geq 0{,}2\,e^{-0{,}2t}$. On divise par $e^{-0{,}2t}$, qui est strictement positif : $e^{-0{,}8t} \geq 0{,}2$.

La fonction $\ln$ est strictement croissante : $-0{,}8t \geq \ln 0{,}2 = -\ln 5$, c'est-à-dire $t \leq \dfrac{\ln 5}{0{,}8}$.

Donc $C$ croît sur $[0 ; t_m]$, puis décroît : elle est maximale en $t_m = \dfrac{\ln 5}{0{,}8}$.

**c)** $t_m \approx 2{,}01$ h, soit environ $2$ h $1$ min, et $C(t_m) \approx 6{,}4$ mg/L.

**d)** $C'(0) = 12(1 - 0{,}2) = 9{,}6$. Juste après la prise, la concentration augmente à la vitesse de $9{,}6$ mg/L par heure. C'est aussi la pente de la tangente à la courbe à l'origine.`,
        '3 points, dont 0,5 pour a), 1 pour b), 0,5 pour c), 1 pour d)'),
        redige(8, r`**8. a)** Déterminer une primitive de $C$ sur $[0 ; +\infty[$.

**b)** Calculer l'aire sous la courbe de $0$ à $24$ h, au dixième. En déduire la concentration moyenne pendant ces $24$ h, au centième.

**c)** Pour $T > 0$, on note $A(T) = \displaystyle\int_0^T C(t)\,dt$. Déterminer $\lim\limits_{T \to +\infty} A(T)$.`,
        r`**8. a)** Une primitive de $e^{-0{,}2t}$ est $-5\,e^{-0{,}2t}$ et une primitive de $e^{-t}$ est $-e^{-t}$. La fonction $H$ définie par
$$\begin{aligned} H(t) &= 12\left(-5\,e^{-0{,}2t} + e^{-t}\right) \\ &= -60\,e^{-0{,}2t} + 12\,e^{-t} \end{aligned}$$
est donc une primitive de $C$.

**b)** $\displaystyle\int_0^{24} C(t)\,dt = H(24) - H(0) = -60\,e^{-4{,}8} + 12\,e^{-24} + 48 \approx 47{,}5$ mg·h/L.

La concentration moyenne est la valeur moyenne de $C$ : $\dfrac{47{,}5}{24} \approx 1{,}98$ mg/L.

**c)** $A(T) = 48 - 60\,e^{-0{,}2T} + 12\,e^{-T}$. Les deux exponentielles tendent vers $0$, donc la limite est $48$ mg·h/L. À $24$ h, presque toute l'aire est déjà atteinte.`,
        '2 points, dont 0,5 pour a), 1 pour b), 0,5 pour c)')
      ], r`• Question 7 b) : dire que l'on divise par un nombre strictement positif, puis que $\ln$ est croissante.
• Question 8 : contrôler une primitive en la dérivant, cela prend dix secondes.
• Une valeur moyenne d'environ $2$ mg/L est cohérente avec un maximum de $6{,}4$ mg/L.`),

      partie('Partie 4 : probabilités et statistiques', 5.5, '25 min', ['sante-08', 'sante-09', 'sante-10'], [
        redige(9, r`**9.** Dans une population fictive, $30$ % des personnes sont exposées à un facteur de risque. Au cours de l'année, une maladie apparaît chez $20$ % des personnes exposées et chez $5$ % des autres. On choisit une personne au hasard ; on note $E$ : « elle est exposée » et $M$ : « elle tombe malade ».

**a)** Calculer $P(M)$, puis la probabilité qu'une personne tombée malade soit exposée, au centième.

**b)** Les événements $E$ et $M$ sont-ils indépendants ? Justifier.`,
        r`**9. a)** Probabilités totales : $P(M) = 0{,}3 \times 0{,}2 + 0{,}7 \times 0{,}05 = 0{,}06 + 0{,}035 = 0{,}095$.

Puis $P_M(E) = \dfrac{P(E \cap M)}{P(M)} = \dfrac{0{,}06}{0{,}095} \approx 0{,}63$.

**b)** $P_E(M) = 0{,}2$ alors que $P(M) = 0{,}095$. Ces deux nombres sont différents : les événements ne sont pas indépendants.`,
        '1,5 point, dont 1 pour a) et 0,5 pour b)'),
        redige(10, r`**10.** Un vaccin fictif est efficace chez une personne avec la probabilité $0{,}85$. On vaccine $8$ personnes, dont les réponses sont supposées indépendantes. Soit $X$ le nombre de personnes protégées.

**a)** Donner la loi de $X$, son espérance et son écart type (au centième).

**b)** Calculer au centième la probabilité que tous soient protégés, puis la probabilité qu'au moins $7$ le soient.`,
        r`**10. a)** On répète $8$ fois, de façon indépendante, une épreuve de succès « la personne est protégée », de probabilité $0{,}85$. $X$ compte les succès : $X$ suit la loi $\mathcal{B}(8 ; 0{,}85)$.

$E(X) = 8 \times 0{,}85 = 6{,}8$ et $\sigma(X) = \sqrt{8 \times 0{,}85 \times 0{,}15} = \sqrt{1{,}02} \approx 1{,}01$.

**b)** $P(X = 8) = 0{,}85^{8} \approx 0{,}27$.

$P(X = 7) = 8 \times 0{,}85^{7} \times 0{,}15 \approx 0{,}385$, donc $P(X \geq 7) \approx 0{,}272 + 0{,}385 \approx 0{,}66$.`,
        '2 points, dont 1 pour a) et 1 pour b)'),
        qcm(11, r`Les diagrammes en boîte ci-dessous résument la fréquence cardiaque au repos de deux groupes de patients fictifs (minimum, quartiles, maximum).` + figureBoites(), [
          [V, r`L'étendue est plus grande dans le groupe A que dans le groupe B.`, r`$100 - 60 = 40$ contre $96 - 62 = 34$.`],
          [F, r`Les deux groupes ont le même écart interquartile.`, r`Groupe A : $84 - 70 = 14$. Groupe B : $88 - 72 = 16$.`],
          [F, r`On lit sur le diagramme que la moyenne du groupe A est $76$.`, r`$76$ est la **médiane**. Un diagramme en boîte ne donne pas la moyenne.`],
          [V, r`Au moins la moitié des patients du groupe B ont une fréquence supérieure ou égale à $80$.`, r`C'est la définition de la médiane, égale à $80$ dans le groupe B.`],
          [V, r`Au moins trois quarts des patients du groupe A ont une fréquence inférieure ou égale à $84$.`, r`$84$ est le troisième quartile du groupe A.`]]),
        qcm(12, r`On a mesuré cinq fois un taux, en mg/L : $4$ ; $6$ ; $6$ ; $8$ ; $11$. La variance est ici la moyenne des carrés des écarts à la moyenne (on divise par l'effectif).`, [
          [F, r`La moyenne vaut $6$.`, r`$\dfrac{4 + 6 + 6 + 8 + 11}{5} = \dfrac{35}{5} = 7$. C'est la médiane qui vaut $6$.`],
          [F, r`La médiane vaut $7$.`, r`Dans la série rangée, la valeur centrale (la troisième) est $6$. $7$ est la moyenne.`],
          [V, r`La variance vaut $5{,}6$.`, r`Écarts à la moyenne : $-3$, $-1$, $-1$, $1$, $4$. Somme des carrés : $9 + 1 + 1 + 1 + 16 = 28$, et $\dfrac{28}{5} = 5{,}6$.`],
          [F, r`Si l'on multiplie toutes les valeurs par $10$, la variance est multipliée par $10$.`, r`Les écarts sont multipliés par $10$, leurs carrés par $100$ : la variance est multipliée par $100$. C'est l'écart type qui est multiplié par $10$.`],
          [F, r`Si l'on ajoute $2$ à toutes les valeurs, l'écart type augmente de $2$.`, r`La moyenne augmente de $2$, les écarts à la moyenne ne changent pas : l'écart type reste le même.`]])
      ], r`• Question 9 : pour l'indépendance, comparer deux nombres calculés ; « il y a un lien logique » n'est pas une preuve.
• Question 10 : arrondir seulement à la fin.
• Propositions sur la moyenne et la médiane : relire le mot exact avant de cocher.`)
    ]
  });

  // =================================================================== PASS et L.AS, sujet 1
  window.MATHS_SUJETS.push({
    id: 'pass-blanche-1',
    level: 'pass',
    concours: 'PASS et L.AS, première année', epreuve: 'Épreuve blanche de maths et biostatistique',
    titre: 'Sujet 1 : 20 QCM de biostatistique et de pharmacocinétique',
    duree: '1 h', points: 20, calculatrice: true,
    titreTag: 'PASS et L.AS : 20 QCM de biostatistique corrigés, sujet 1',
    description: 'Épreuve blanche de biostatistique PASS et L.AS : 20 QCM à cinq propositions, tableaux, courbe de survie, extrait d’article fictif, corrigé détaillé.',
    intro: r`Vingt questions à cinq propositions, dont une ou plusieurs sont justes, qui parcourent la biostatistique et les outils mathématiques de première année. Le nombre de questions, la durée, le barème et le modèle de calculatrice admis changent d'une université à l'autre. Une calculatrice de type collège suffit ici : les logarithmes et les exponentielles utiles sont donnés.`,
    chapitres: ['pass-01', 'pass-02', 'pass-03', 'pass-04', 'pass-05', 'pass-06', 'pass-07', 'pass-08', 'pass-09', 'pass-10', 'pass-11', 'pass-12'],
    parties: [
      partie('Partie 1 : statistique descriptive et corrélation', 4, '12 min', ['pass-01', 'pass-11'], [
        r`**Consigne pour tout le sujet.** Une ou plusieurs propositions sont justes. Toutes les données, les études et les molécules sont fictives.

**Valeurs utiles.** $\ln 2 \approx 0{,}693$ ; $e^{-2} \approx 0{,}135$ ; $e^{-3} \approx 0{,}050$ ; $\log 2 \approx 0{,}30$.

Loi normale centrée réduite : $\Phi(1) \approx 0{,}841$ ; $\Phi(1{,}96) \approx 0{,}975$ ; $\Phi(2{,}58) \approx 0{,}995$. Khi-deux à $1$ degré de liberté : seuil $3{,}84$ au risque $5$ %.

**Document 1.** Durée de séjour de $40$ patients d'un service.

| Durée (jours) | $2$ | $3$ | $4$ | $5$ | $6$ | $9$ |
|---|---|---|---|---|---|---|
| Effectif | $4$ | $8$ | $12$ | $8$ | $4$ | $4$ |

Le premier quartile $Q_1$ (le troisième quartile $Q_3$) est la plus petite valeur telle qu'au moins $25$ % ($75$ %) des patients ont une durée inférieure ou égale.`,
        qcm(1, r`D'après le document 1 :`, [
          [F, r`La médiane est $4{,}5$ jours.`, r`Les effectifs cumulés sont $4$, $12$, $24$… : les $20$ᵉ et $21$ᵉ valeurs sont égales à $4$, donc la médiane est $4$ jours.`],
          [V, r`La moyenne est $4{,}5$ jours.`, r`Le total est $2 \times 4 + 3 \times 8 + 4 \times 12$ $+\; 5 \times 8 + 6 \times 4 + 9 \times 4 = 180$ jours, et $\dfrac{180}{40} = 4{,}5$.`],
          [F, r`Le mode est $12$ jours.`, r`$12$ est l'effectif le plus grand. Le mode est la valeur correspondante : $4$ jours.`],
          [V, r`L'écart interquartile est $2$ jours.`, r`$25$ % de $40$ font $10$ : la $10$ᵉ valeur est $Q_1 = 3$. $75$ % font $30$ : la $30$ᵉ valeur est $Q_3 = 5$. Donc $Q_3 - Q_1 = 2$.`],
          [F, r`$30$ % des patients sont restés au moins $5$ jours.`, r`$8 + 4 + 4 = 16$ patients sur $40$, soit $40$ %. $30$ % est la proportion de ceux qui sont restés exactement $4$ jours.`]]),
        qcm(2, r`Toujours d'après le document 1, avec la variance $\sigma^{2}$ obtenue en divisant par $40$ :`, [
          [F, r`Si l'on exprime les durées en heures, la variance est multipliée par $24$.`, r`L'écart type est multiplié par $24$, donc la variance par $24^{2} = 576$.`],
          [V, r`La moyenne des carrés des durées est $23{,}7$.`, r`La somme des carrés est $4 \times 4 + 9 \times 8 + 16 \times 12$ $+\; 25 \times 8 + 36 \times 4 + 81 \times 4 = 948$, et $\dfrac{948}{40} = 23{,}7$.`],
          [V, r`La variance vaut $3{,}45$ jours².`, r`Formule de König-Huygens : $23{,}7 - 4{,}5^{2} = 23{,}7 - 20{,}25 = 3{,}45$.`],
          [V, r`L'écart type vaut environ $1{,}86$ jour.`, r`$\sqrt{3{,}45} \approx 1{,}857$.`],
          [V, r`Le coefficient de variation est d'environ $41$ %.`, r`$\dfrac{\sigma}{\bar{x}} \approx \dfrac{1{,}857}{4{,}5} \approx 0{,}413$. Il n'a pas d'unité.`]]),
        r`**Document 2.** Âge $x$ (années) et pression artérielle systolique $y$ (mmHg) de $40$ adultes. Moyennes : $\bar{x} = 50$ et $\bar{y} = 130$. Écarts types : $s_x = 10$ et $s_y = 15$. Covariance : $\text{cov}(x, y) = 90$. Le test de la corrélation donne $p < 0{,}001$.` + figureNuage(),
        qcm(3, r`On ajuste $y$ en fonction de $x$ par la droite des moindres carrés $y = ax + b$.`, [
          [V, r`Le coefficient de corrélation linéaire est $r = 0{,}6$.`, r`$r = \dfrac{90}{10 \times 15} = 0{,}6$.`],
          [F, r`La pente est $a = 0{,}6$ mmHg par an.`, r`$a = \dfrac{\text{cov}(x, y)}{s_x^{2}} = \dfrac{90}{100} = 0{,}9$ mmHg par an. $0{,}6$ est le coefficient de corrélation.`],
          [V, r`La droite passe par le point de coordonnées $(50 ; 130)$.`, r`La droite des moindres carrés passe toujours par le point moyen $(\bar{x} ; \bar{y})$.`],
          [V, r`Pour une personne de $60$ ans, la droite prévoit $139$ mmHg.`, r`$b = 130 - 0{,}9 \times 50 = 85$, puis $0{,}9 \times 60 + 85 = 139$.`],
          [F, r`L'âge explique $60$ % de la variance de la pression dans ce modèle.`, r`La part expliquée est $r^{2} = 0{,}36$, soit $36$ %.`]]),
        qcm(4, r`À propos de la corrélation étudiée dans le document 2 :`, [
          [F, r`Puisque $p < 0{,}001$, on a démontré que le vieillissement est la cause de l'augmentation de la pression.`, r`Un test significatif indique une liaison, pas une cause. D'autres variables liées à l'âge peuvent l'expliquer.`],
          [F, r`Un coefficient $r = 0$ aurait prouvé que les deux variables sont indépendantes.`, r`$r = 0$ signifie seulement l'absence de liaison **linéaire** : une liaison en U peut donner $r = 0$.`],
          [F, r`La droite permet de prévoir avec confiance la pression d'un enfant de $5$ ans.`, r`Les âges observés vont d'environ $30$ à $70$ ans. À $5$ ans, on extrapole loin des données : rien ne garantit que la liaison reste linéaire.`],
          [V, r`Si l'on exprime l'âge en mois, $r$ ne change pas.`, r`La covariance et $s_x$ sont tous deux multipliés par $12$ : le quotient est inchangé.`],
          [F, r`Un coefficient $r = -0{,}6$ aurait traduit une liaison linéaire plus faible.`, r`L'intensité se lit sur $|r|$. La liaison serait aussi forte, mais décroissante.`]])
      ], r`• Dans un tableau d'effectifs, ne pas confondre la ligne des valeurs et celle des effectifs.
• Trois nombres à distinguer : $r$ (sans unité), $a$ (avec unité) et $r^{2}$ (part de variance).`),

      partie('Partie 2 : tests diagnostiques et lois de probabilité', 4, '12 min', ['pass-02', 'pass-03', 'pass-04', 'pass-05'], [
        r`**Document 3.** On mesure un marqueur sanguin chez $1\,000$ consultants pris au hasard. Le test est positif quand le marqueur dépasse un seuil. Un examen de référence dit qui est malade.

| | Malades | Non malades | Total |
|---|---|---|---|
| Test positif | $160$ | $80$ | $240$ |
| Test négatif | $40$ | $720$ | $760$ |
| Total | $200$ | $800$ | $1\,000$ |`,
        qcm(5, r`D'après le document 3 :`, [
          [F, r`La spécificité est $72$ %.`, r`La spécificité se calcule parmi les non-malades : $\dfrac{720}{800} = 90$ %. $72$ % rapporte les vrais négatifs à l'ensemble des consultants.`],
          [V, r`La sensibilité est $80$ %.`, r`Parmi les malades : $\dfrac{160}{200} = 0{,}8$.`],
          [F, r`La valeur prédictive négative est $90$ %.`, r`Parmi les tests négatifs : $\dfrac{720}{760} \approx 94{,}7$ %. $90$ % est la spécificité.`],
          [V, r`La valeur prédictive positive est d'environ $66{,}7$ %.`, r`Parmi les tests positifs : $\dfrac{160}{240} = \dfrac{2}{3}$. Ce calcul direct est permis, car les consultants ont été pris au hasard.`],
          [V, r`Le rapport de vraisemblance positif est $8$.`, r`$RV^{+} = \dfrac{Se}{1 - Sp} = \dfrac{0{,}8}{0{,}1} = 8$.`]]),
        qcm(6, r`On utilise ce test pour dépister une population générale où la prévalence est de $1$ %. On suppose que la sensibilité et la spécificité restent celles du document 3.`, [
          [F, r`La valeur prédictive positive reste d'environ $66{,}7$ %.`, r`Elle dépend de la prévalence, qui passe ici de $20$ % à $1$ % : elle tombe à environ $7{,}5$ %.`],
          [F, r`La valeur prédictive négative diminue par rapport au document 3.`, r`Quand la maladie est plus rare, un test négatif est encore plus rassurant : la valeur prédictive négative passe de $94{,}7$ % à $99{,}8$ %.`],
          [V, r`La valeur prédictive positive est d'environ $7{,}5$ %.`, r`$\dfrac{0{,}01 \times 0{,}8}{0{,}01 \times 0{,}8 + 0{,}99 \times 0{,}1} = \dfrac{0{,}008}{0{,}107} \approx 0{,}075$.`],
          [F, r`En relevant le seuil du marqueur, on augmenterait la sensibilité.`, r`Avec un seuil plus haut, moins de sujets sont positifs, malades compris : la sensibilité ne peut que diminuer, et la spécificité augmenter.`],
          [V, r`La valeur prédictive négative dépasse $99$ %.`, r`$\dfrac{0{,}99 \times 0{,}9}{0{,}99 \times 0{,}9 + 0{,}01 \times 0{,}2} = \dfrac{0{,}891}{0{,}893} \approx 0{,}998$.`]]),
        qcm(7, r`Un effet indésirable grave survient chez un patient sur $1\,000$, de façon indépendante d'un patient à l'autre. Soit $X$ le nombre de cas parmi $3\,000$ patients traités.`, [
          [V, r`$X$ suit la loi binomiale $\mathcal{B}(3\,000 ; 0{,}001)$.`, r`$3\,000$ épreuves indépendantes, à deux issues, de même probabilité de succès $0{,}001$.`],
          [V, r`La loi de $X$ est bien approchée par une loi de Poisson de paramètre $3$.`, r`$n$ est grand, $p$ est petit, et $np = 3\,000 \times 0{,}001 = 3$.`],
          [V, r`La probabilité de n'observer aucun cas est d'environ $5$ %.`, r`Avec la loi de Poisson : $P(X = 0) = e^{-3} \approx 0{,}050$.`],
          [F, r`La variance de cette loi de Poisson est $9$.`, r`Pour une loi de Poisson, la variance est égale à l'espérance : $3$.`],
          [F, r`La probabilité d'observer au moins un cas est d'environ $5$ %.`, r`$1 - e^{-3} \approx 0{,}95$. Avec $3\,000$ patients, on a $95$ % de chances de voir au moins un cas.`]]),
        qcm(8, r`Chez les sujets sains, un dosage $X$ suit la loi normale de moyenne $100$ et d'écart type $10$ (unités arbitraires).`, [
          [V, r`Environ $95$ % des sujets sains ont un dosage compris entre $80{,}4$ et $119{,}6$.`, r`$100 \pm 1{,}96 \times 10$ donne l'intervalle $[80{,}4 ; 119{,}6]$, de probabilité $2 \times 0{,}975 - 1 = 0{,}95$.`],
          [F, r`Environ $95$ % des sujets sains ont un dosage compris entre $90$ et $110$.`, r`C'est la moyenne plus ou moins **un** écart type : $2 \times 0{,}841 - 1 \approx 68$ %.`],
          [F, r`$P(X = 100) = 0{,}5$.`, r`Pour une variable continue, la probabilité d'une valeur isolée est nulle. C'est $P(X \leq 100)$ qui vaut $0{,}5$.`],
          [V, r`Environ $16$ % des sujets sains ont un dosage supérieur à $110$.`, r`$P(X > 110) = P(Z > 1) = 1 - \Phi(1) \approx 0{,}159$.`],
          [F, r`La moyenne des dosages de $25$ sujets sains a pour écart type $0{,}4$.`, r`On divise par la racine de l'effectif : $\dfrac{10}{\sqrt{25}} = 2$. $0{,}4$ vient d'une division par $25$.`]])
      ], r`• Écrire le dénominateur de chaque indicateur avant de calculer : malades, non-malades, tests positifs ou tests négatifs.
• Une prévalence faible fait chuter la valeur prédictive positive, même avec un bon test.
• « Au moins un » se calcule par l'événement contraire.`),

      partie('Partie 3 : lire un essai comparatif', 4, '12 min', ['pass-06', 'pass-07', 'pass-08', 'pass-12'], [
        r`**Document 4.** Extrait du résumé d'un article fictif.

*Méthodes.* $400$ patients ont été répartis par tirage au sort en deux groupes de $200$ (traitement étudié ou placebo), en double aveugle. Le critère principal était l'amélioration des symptômes à trois mois. L'analyse a été faite en intention de traiter, avec un test bilatéral au risque $5$ %.

*Résultats.* À trois mois, $120$ patients du groupe traité et $100$ patients du groupe témoin étaient améliorés ($p = 0{,}04$).`,
        qcm(9, r`On s'intéresse d'abord à la proportion de patients améliorés dans le groupe traité.`, [
          [V, r`Son erreur standard est d'environ $0{,}035$.`, r`$\sqrt{\dfrac{0{,}6 \times 0{,}4}{200}} \approx 0{,}0346$.`],
          [V, r`Son intervalle de confiance à $95$ % est environ $[53{,}2\ \% ; 66{,}8\ \%]$.`, r`$0{,}6 \pm 1{,}96 \times 0{,}0346 = 0{,}6 \pm 0{,}068$.`],
          [F, r`Son intervalle de confiance à $99$ % serait plus étroit.`, r`Pour être plus sûr de contenir la vraie valeur, l'intervalle doit être plus large : on remplace $1{,}96$ par $2{,}58$.`],
          [F, r`Cet intervalle à $95$ % signifie que $95$ % des patients traités ont entre $53{,}2$ % et $66{,}8$ % de chances d'être améliorés.`, r`L'intervalle concerne la proportion inconnue dans la population, pas les patients. Avec cette méthode, $95$ % des intervalles construits contiennent la vraie proportion.`],
          [V, r`Avec $800$ patients traités et la même proportion observée, l'intervalle serait deux fois moins large.`, r`L'erreur standard est divisée par $\sqrt{4} = 2$ quand l'effectif est multiplié par $4$.`]]),
        qcm(10, r`On compare les deux groupes à l'aide de la proportion commune d'améliorés, $\hat{p} = 0{,}55$.`, [
          [V, r`L'hypothèse nulle est l'égalité des proportions d'améliorés dans les deux populations dont proviennent les groupes.`, r`Un test porte sur les populations. Dans les échantillons, les proportions observées ($60$ % et $50$ %) sont évidemment différentes.`],
          [F, r`Au risque $1$ %, on rejette aussi l'hypothèse nulle.`, r`La statistique, environ $2{,}01$, est inférieure à $2{,}58$ ; et $p = 0{,}04 > 0{,}01$.`],
          [V, r`La statistique de l'écart réduit vaut environ $2{,}01$.`, r`$\dfrac{0{,}6 - 0{,}5}{\sqrt{0{,}55 \times 0{,}45 \times \left(\frac{1}{200} + \frac{1}{200}\right)}} \approx \dfrac{0{,}1}{0{,}0497} \approx 2{,}01$.`],
          [V, r`Au risque $5$ %, on rejette l'hypothèse nulle.`, r`$2{,}01 > 1{,}96$, ce que confirme $p = 0{,}04 < 0{,}05$.`],
          [V, r`Un test du khi-deux sans correction, à $1$ degré de liberté, donnerait environ $4{,}04$ et la même conclusion.`, r`Pour un tableau à deux lignes et deux colonnes, le khi-deux est le carré de l'écart réduit : $2{,}01^{2} \approx 4{,}04 > 3{,}84$.`]]),
        qcm(11, r`Comment interpréter ce résultat ?`, [
          [F, r`Il y a $4$ % de chances que l'hypothèse nulle soit vraie.`, r`La valeur $p$ est calculée **en supposant** l'hypothèse nulle vraie : elle ne donne pas sa probabilité.`],
          [F, r`La puissance de ce test est $95$ %, puisque $\alpha = 5$ %.`, r`La puissance est $1 - \beta$, et non $1 - \alpha$. Elle dépend de l'effectif et de l'écart réel.`],
          [V, r`Si le traitement et le placebo avaient la même efficacité, un écart au moins aussi grand que celui observé, dans un sens ou dans l'autre, aurait une probabilité d'environ $4$ %.`, r`C'est la définition de la valeur $p$, pour un test bilatéral.`],
          [F, r`Puisque la différence est significative, elle est importante pour les patients.`, r`La significativité dit que l'écart s'explique mal par le hasard. Son importance clinique se juge sur sa taille et son intervalle de confiance.`],
          [F, r`Un résultat non significatif aurait démontré que le traitement et le placebo sont équivalents.`, r`Ne pas rejeter l'hypothèse nulle n'est pas la démontrer : l'essai peut manquer de puissance.`]]),
        qcm(12, r`On mesure maintenant la taille de l'effet, toujours d'après le document 4.`, [
          [F, r`L'odds ratio d'amélioration est $1{,}2$.`, r`$\dfrac{120 \times 100}{80 \times 100} = 1{,}5$. C'est le rapport des proportions, $\dfrac{0{,}6}{0{,}5}$, qui vaut $1{,}2$.`],
          [V, r`La différence absolue des proportions d'améliorés est de $10$ points de pourcentage.`, r`$60\ \% - 50\ \% = 10$ points.`],
          [V, r`Il faut traiter en moyenne $10$ patients pour obtenir une amélioration de plus à trois mois.`, r`Nombre de sujets à traiter : $\dfrac{1}{0{,}6 - 0{,}5} = 10$.`],
          [F, r`L'odds ratio est ici très proche du rapport des proportions, car l'amélioration est un événement rare.`, r`Elle concerne la moitié des patients : elle n'est pas rare, et $1{,}5$ est nettement différent de $1{,}2$.`],
          [V, r`Le risque relatif de **ne pas** être amélioré, traités par rapport aux témoins, est $0{,}8$.`, r`$\dfrac{80 / 200}{100 / 200} = \dfrac{0{,}4}{0{,}5} = 0{,}8$.`]])
      ], r`• Dans l'interprétation d'un intervalle ou d'une valeur $p$, chaque mot compte : chercher le sujet de la phrase (la vraie proportion, les patients, l'hypothèse nulle).
• Un résultat « significatif » appelle deux autres questions : l'effet est-il grand ? l'essai est-il bien conduit ?`),

      partie('Partie 4 : survie et épidémiologie', 4, '12 min', ['pass-08', 'pass-12'], [
        r`**Document 5.** Suivi de $10$ patients après un diagnostic, en mois. Le signe $+$ indique une donnée censurée (patient vivant aux dernières nouvelles) ; sans ce signe, le patient est décédé au temps indiqué.

$2$ ; $4^{+}$ ; $6$ ; $6$ ; $9^{+}$ ; $12$ ; $15^{+}$ ; $18$ ; $24^{+}$ ; $24^{+}$

La courbe est obtenue par la méthode de Kaplan-Meier.` + figureSurvie(),
        qcm(13, r`On note $S(t)$ la survie estimée à $t$ mois.`, [
          [F, r`$S(6) = 0{,}70$, car $3$ patients sur $10$ sont décédés à $6$ mois.`, r`Un patient a été censuré à $4$ mois : à $6$ mois, il ne reste que $8$ patients à risque. $S(6) = \dfrac{9}{10} \times \dfrac{6}{8} = 0{,}675$.`],
          [F, r`La censure à $9$ mois fait descendre la courbe.`, r`La courbe ne descend qu'aux décès. Une censure réduit seulement le nombre de patients à risque ensuite.`],
          [V, r`$S(12) = 0{,}54$.`, r`À $12$ mois, il y a $1$ décès parmi $5$ patients à risque : $0{,}675 \times \dfrac{4}{5} = 0{,}54$.`],
          [V, r`La médiane de survie est $18$ mois.`, r`$S(18) = 0{,}54 \times \dfrac{2}{3} = 0{,}36$ : $18$ mois est le premier temps où $S(t) \leq 0{,}5$.`],
          [F, r`$S(24) = 0$, car il n'y a plus de patients suivis après $24$ mois.`, r`Les deux derniers patients sont censurés, donc vivants à $24$ mois : la courbe s'arrête à $S(24) = 0{,}36$.`]]),
        qcm(14, r`Un grand essai fictif compare la survie sous deux traitements. Le hazard ratio de décès, nouveau traitement par rapport au traitement de référence, vaut $0{,}70$, avec un intervalle de confiance à $95$ % de $[0{,}52 ; 0{,}94]$.`, [
          [F, r`$30$ % des patients sont guéris grâce au nouveau traitement.`, r`Le hazard ratio compare des risques instantanés. Il ne dit pas quelle proportion de patients est guérie.`],
          [F, r`La médiane de survie est forcément multipliée par $0{,}70$ sous le nouveau traitement.`, r`Le risque de décès est **plus faible** : la survie est meilleure. Et le hazard ratio seul ne donne pas les médianes.`],
          [V, r`À tout moment du suivi, le risque instantané de décès des patients encore en vie est réduit d'environ $30$ %, si les risques sont proportionnels.`, r`$1 - 0{,}70 = 0{,}30$. C'est le sens du hazard ratio dans le modèle à risques proportionnels.`],
          [V, r`Au risque $5$ %, la différence est significative.`, r`L'intervalle de confiance à $95$ % ne contient pas $1$.`],
          [V, r`L'analyse suppose que la censure n'est pas liée au risque de décès.`, r`Si les patients les plus graves quittaient l'étude, la survie serait surestimée. La censure doit être non informative.`]]),
        r`**Document 6.** Une cohorte de $3\,000$ personnes indemnes au départ est suivie pendant cinq ans.

| | Malades | Non malades | Total |
|---|---|---|---|
| Exposés | $30$ | $970$ | $1\,000$ |
| Non exposés | $20$ | $1\,980$ | $2\,000$ |

L'intervalle de confiance à $95$ % du risque relatif est $[1{,}7 ; 5{,}3]$.`,
        qcm(15, r`D'après le document 6 :`, [
          [V, r`Le risque relatif est $3$.`, r`$\dfrac{30 / 1\,000}{20 / 2\,000} = \dfrac{0{,}03}{0{,}01} = 3$.`],
          [V, r`L'incidence cumulée sur cinq ans, dans toute la cohorte, est d'environ $1{,}7$ %.`, r`$\dfrac{50}{3\,000} \approx 0{,}0167$.`],
          [F, r`L'association n'est pas significative au risque $5$ %, car l'intervalle ne contient pas $1$.`, r`C'est l'inverse : $1$ correspond à l'absence d'effet. Comme l'intervalle ne le contient pas, l'association est significative.`],
          [V, r`L'odds ratio, environ $3{,}06$, est proche du risque relatif parce que la maladie est rare.`, r`$\dfrac{30 \times 1\,980}{970 \times 20} \approx 3{,}06$. Le risque est au plus de $3$ % dans les deux groupes.`],
          [F, r`On aurait pu calculer directement ce risque relatif dans une étude cas-témoins.`, r`Dans une étude cas-témoins, on choisit le nombre de malades et de témoins : les risques ne sont pas calculables. On utilise l'odds ratio.`]]),
        qcm(16, r`À propos des essais cliniques randomisés :`, [
          [V, r`Le tirage au sort tend à équilibrer entre les groupes les facteurs de confusion connus et inconnus.`, r`C'est son rôle. L'équilibre est obtenu en moyenne ; dans un petit essai, un déséquilibre par hasard reste possible.`],
          [F, r`Une analyse en intention de traiter exclut les patients qui ont arrêté leur traitement.`, r`Elle garde **tous** les patients, dans le groupe attribué par le tirage au sort. Les exclure romprait la comparabilité des groupes.`],
          [V, r`Le double aveugle limite les biais dans la mesure du critère de jugement.`, r`Ni le patient ni l'évaluateur ne connaissent le traitement reçu : leurs attentes n'influencent pas différemment les deux groupes.`],
          [F, r`On peut choisir le critère principal après avoir vu les résultats, à condition de l'indiquer.`, r`Il doit être fixé avant l'essai. Choisir ensuite le critère le plus favorable augmente le risque de conclure à tort.`],
          [V, r`À puissance et risque $\alpha$ fixés, plus la différence à mettre en évidence est petite, plus il faut de patients.`, r`Un petit écart se distingue moins facilement du hasard. Diviser l'écart par $2$ demande environ $4$ fois plus de patients.`]])
      ], r`• Kaplan-Meier : refaire à chaque décès le compte des patients encore à risque, en retirant les censures antérieures.
• Pour un rapport (risque relatif, odds ratio, hazard ratio), la valeur « sans effet » est $1$ ; pour une différence, c'est $0$.`),

      partie('Partie 5 : outils mathématiques et pharmacocinétique', 4, '12 min', ['pass-09', 'pass-10'], [
        qcm(17, r`Le débit $Q$ d'un liquide de viscosité $\eta$ dans un tube de rayon $r$ et de longueur $L$, sous une différence de pression $\Delta P$, est $Q = \dfrac{\pi\,\Delta P\,r^{4}}{8\,\eta\,L}$.`, [
          [F, r`Si le rayon est divisé par $2$, le débit est divisé par $8$.`, r`Il est divisé par $2^{4} = 16$.`],
          [V, r`Si le rayon augmente de $1$ %, le débit augmente d'environ $4$ %.`, r`Au premier ordre, $\dfrac{dQ}{Q} = 4\,\dfrac{dr}{r}$. Valeur exacte : $1{,}01^{4} \approx 1{,}0406$.`],
          [V, r`$\dfrac{\partial Q}{\partial L} = -\dfrac{Q}{L}$.`, r`$Q$ est de la forme $\dfrac{K}{L}$, de dérivée $-\dfrac{K}{L^{2}} = -\dfrac{Q}{L}$.`],
          [F, r`Si $\Delta P$ est connu à $2$ % près et $r$ à $1$ % près (les autres grandeurs étant exactes), l'incertitude relative maximale sur $Q$ est $3$ %.`, r`L'exposant de $r$ compte : $2\ \% + 4 \times 1\ \% = 6$ %.`],
          [F, r`Si la longueur double, le débit double.`, r`$L$ est au dénominateur : le débit est divisé par $2$.`]]),
        qcm(18, r`Unités, dimensions et approximations. On note M, L et T les dimensions de la masse, de la longueur et du temps.`, [
          [V, r`Une pression a pour dimension $\text{M}\,\text{L}^{-1}\,\text{T}^{-2}$.`, r`C'est une force divisée par une surface : $\dfrac{\text{M}\,\text{L}\,\text{T}^{-2}}{\text{L}^{2}} = \text{M}\,\text{L}^{-1}\,\text{T}^{-2}$.`],
          [V, r`La viscosité $\eta$, exprimée en Pa·s, a pour dimension $\text{M}\,\text{L}^{-1}\,\text{T}^{-1}$.`, r`On multiplie la dimension d'une pression par un temps.`],
          [V, r`Dans $C(t) = C_0\,e^{-kt}$ avec $t$ en heures, $k$ s'exprime en h$^{-1}$.`, r`L'argument d'une exponentielle n'a pas de dimension : $kt$ est un nombre, donc $k$ est l'inverse d'un temps.`],
          [V, r`Quand le pH passe de $7{,}4$ à $7{,}1$, la concentration en ions H₃O⁺ est environ doublée.`, r`Elle est multipliée par $10^{7{,}4 - 7{,}1} = 10^{0{,}3} \approx 2$, car $\log 2 \approx 0{,}30$.`],
          [V, r`$\ln(1{,}02) \approx 0{,}02$.`, r`Pour $x$ proche de $0$, $\ln(1 + x) \approx x$. Valeur plus précise : $0{,}0198$.`]]),
        qcm(19, r`Une molécule est perfusée à débit constant $R_0 = 80$ mg/h chez un patient qui n'en avait pas reçu. Son volume de distribution est $V = 20$ L et sa clairance $Cl = 4$ L/h. La concentration vérifie donc $C'(t) = \dfrac{R_0}{V} - \dfrac{Cl}{V}\,C(t)$ et $C(0) = 0$.`, [
          [F, r`À débit et clairance inchangés, le plateau serait deux fois plus haut si $V$ doublait.`, r`Au plateau, $C' = 0$, donc $C_{ss} = \dfrac{R_0}{Cl}$ : il ne dépend pas de $V$. Un volume plus grand allonge seulement le délai pour l'atteindre.`],
          [V, r`La concentration tend vers un plateau de $20$ mg/L.`, r`$C_{ss} = \dfrac{80}{4} = 20$ mg/L.`],
          [F, r`Doubler le débit permettrait d'atteindre deux fois plus vite la moitié du plateau correspondant.`, r`Le plateau double, mais le délai pour en atteindre la moitié est toujours une demi-vie : il ne dépend que de $k = \dfrac{Cl}{V}$.`],
          [F, r`La moitié du plateau est atteinte au bout de $5$ h.`, r`$k = \dfrac{4}{20} = 0{,}2$ h$^{-1}$, donc la demi-vie est $\dfrac{0{,}693}{0{,}2} \approx 3{,}5$ h. À $5$ h $= \dfrac{1}{k}$, on est déjà à $63$ % du plateau.`],
          [V, r`À l'instant initial, la concentration augmente à la vitesse de $4$ mg/L par heure.`, r`$C'(0) = \dfrac{80}{20} - 0 = 4$ mg/L par heure.`]]),
        r`**Document 7.** Un patient reçoit $400$ mg d'une molécule en une injection intraveineuse. Le graphique donne sa concentration ; l'axe des ordonnées est logarithmique. Un autre jour, la même dose par voie orale donne une aire sous la courbe de $34{,}6$ mg·h/L.` + figureSemiLog(),
        qcm(20, r`D'après le document 7, avec un modèle à un compartiment :`, [
          [V, r`Le volume de distribution est $40$ L.`, r`On lit $C_0 = 10$ mg/L, donc $V = \dfrac{400}{10} = 40$ L.`],
          [V, r`La clairance est d'environ $6{,}9$ L/h.`, r`On lit une demi-vie de $4$ h (de $10$ à $5$ mg/L). $k = \dfrac{0{,}693}{4} \approx 0{,}173$ h$^{-1}$, puis $Cl = kV \approx 0{,}173 \times 40 \approx 6{,}9$ L/h.`],
          [V, r`Au bout de $12$ h, la concentration est de $1{,}25$ mg/L.`, r`$12$ h font trois demi-vies : $\dfrac{10}{2^{3}} = 1{,}25$.`],
          [F, r`La biodisponibilité par voie orale est d'environ $1{,}67$.`, r`L'aire après injection est $\dfrac{C_0}{k} \approx 57{,}7$ mg·h/L, donc $F = \dfrac{34{,}6}{57{,}7} \approx 0{,}6$. Une biodisponibilité ne dépasse pas $1$.`],
          [V, r`L'alignement des points sur ce graphique traduit une décroissance exponentielle.`, r`$\ln C = \ln C_0 - kt$ : le logarithme de la concentration est une fonction affine du temps.`]])
      ], r`• Sur un axe logarithmique, les graduations ne sont pas régulières : entre $1$ et $10$, la ligne du milieu n'est pas $5$.
• Avant un calcul, compter les demi-vies.
• Un résultat impossible (biodisponibilité supérieure à $1$, probabilité négative) est une proposition fausse à écarter aussitôt.`)
    ]
  });

  // =================================================================== PASS et L.AS, sujet 2
  window.MATHS_SUJETS.push({
    id: 'pass-blanche-2',
    level: 'pass',
    concours: 'PASS et L.AS, première année', epreuve: 'Épreuve blanche de maths et biostatistique',
    titre: 'Sujet 2 : 20 QCM, courbe ROC, tests et prises répétées',
    duree: '1 h', points: 20, calculatrice: true,
    titreTag: 'PASS et L.AS : 20 QCM de biostatistique corrigés, sujet 2',
    description: 'Deuxième épreuve blanche de biostatistique PASS et L.AS : 20 QCM sur la courbe ROC, les tests, l’épidémiologie et la pharmacocinétique, corrigés.',
    intro: r`Une deuxième épreuve de vingt questions à cinq propositions, dont une ou plusieurs sont justes, un peu plus exigeante que la première. Le nombre de questions, la durée, le barème et le modèle de calculatrice admis changent d'une université à l'autre. Une calculatrice de type collège suffit : les valeurs des fonctions $\ln$, exponentielle et $\Phi$ sont fournies.`,
    chapitres: ['pass-01', 'pass-02', 'pass-03', 'pass-04', 'pass-05', 'pass-06', 'pass-07', 'pass-08', 'pass-09', 'pass-10', 'pass-11', 'pass-12'],
    parties: [
      partie('Partie 1 : évaluer un marqueur diagnostique', 4, '12 min', ['pass-02', 'pass-03'], [
        r`**Consigne pour tout le sujet.** Une ou plusieurs propositions sont justes. Toutes les données, les études et les molécules sont fictives.

**Valeurs utiles.** $\ln 2 \approx 0{,}693$ ; $e^{-1} \approx 0{,}368$ ; $\Phi(1{,}4) \approx 0{,}919$ ; $\Phi(1{,}6) \approx 0{,}945$ ; $\Phi(1{,}96) \approx 0{,}975$ ; $\Phi(2{,}58) \approx 0{,}995$. Test bilatéral : seuil $1{,}96$ au risque $5$ % et $2{,}58$ au risque $1$ %. Khi-deux au risque $5$ % : seuil $3{,}84$ à $1$ degré de liberté, $5{,}99$ à $2$.

**Document 1.** On a recruté $100$ malades et $100$ témoins non malades, puis dosé un marqueur sanguin. Le test est positif quand le marqueur est supérieur ou égal au seuil.

| Seuil | $10$ | $20$ | $30$ | $40$ |
|---|---|---|---|---|
| Sensibilité | $0{,}95$ | $0{,}85$ | $0{,}60$ | $0{,}30$ |
| Spécificité | $0{,}50$ | $0{,}80$ | $0{,}95$ | $0{,}99$ |

Les points de la courbe ROC sont reliés par des segments.` + figureRoc(),
        qcm(1, r`D'après le tableau du document 1 :`, [
          [F, r`Quand on relève le seuil, la sensibilité augmente.`, r`Elle passe de $0{,}95$ à $0{,}30$. Avec un seuil plus élevé, moins de malades sont positifs ; c'est la spécificité qui augmente.`],
          [V, r`L'indice de Youden est maximal pour le seuil $20$, où il vaut $0{,}65$.`, r`$J = Se + Sp - 1$ vaut $0{,}45$, $0{,}65$, $0{,}55$ et $0{,}29$ pour les quatre seuils.`],
          [F, r`Au seuil $20$, on déduit du tableau que la valeur prédictive positive est d'environ $81$ %, quelle que soit la population testée.`, r`$\dfrac{85}{85 + 20} \approx 81$ % vaut pour l'échantillon, où l'on a choisi $50$ % de malades. Dans une population, il faut la prévalence.`],
          [V, r`Au seuil $30$, le rapport de vraisemblance positif est $12$.`, r`$RV^{+} = \dfrac{Se}{1 - Sp} = \dfrac{0{,}60}{0{,}05} = 12$.`],
          [F, r`Au seuil $10$, la moitié des malades ont un test négatif.`, r`Seulement $5$ % des malades : $1 - 0{,}95$. C'est chez les témoins que la moitié des tests sont négatifs.`]]),
        qcm(2, r`À propos de la courbe ROC du document 1 :`, [
          [V, r`L'abscisse d'un point est $1 - Sp$, la proportion de faux positifs parmi les non-malades.`, r`On place $x = 1 - Sp$ et $y = Se$. Par exemple, le seuil $30$ donne $(0{,}05 ; 0{,}60)$.`],
          [V, r`L'aire sous cette courbe est d'environ $0{,}89$.`, r`Par la méthode des trapèzes, entre les abscisses $0$ ; $0{,}01$ ; $0{,}05$ ; $0{,}20$ ; $0{,}50$ ; $1$ : $0{,}0015 + 0{,}018 + 0{,}10875 + 0{,}27 + 0{,}4875 \approx 0{,}886$.`],
          [V, r`Pour ne laisser passer que très peu de malades, on choisit le seuil $10$ parmi les quatre.`, r`C'est lui qui a la plus grande sensibilité : $5$ % de faux négatifs parmi les malades. Le prix à payer est une spécificité de $0{,}50$.`],
          [V, r`Un test parfait aurait un point ROC de coordonnées $(0 ; 1)$.`, r`$1 - Sp = 0$ et $Se = 1$ : ni faux positif ni faux négatif.`],
          [F, r`Le point du seuil $20$ a pour coordonnées $(0{,}80 ; 0{,}85)$.`, r`L'abscisse est $1 - 0{,}80 = 0{,}20$ : le point est $(0{,}20 ; 0{,}85)$.`]]),
        qcm(3, r`Avant le test, un médecin estime à $20$ % la probabilité que son patient soit malade. Il utilise le test du document 1 avec le seuil $30$.`, [
          [V, r`Si le test est positif, la probabilité de maladie passe à $75$ %.`, r`Cote avant : $\dfrac{0{,}2}{0{,}8} = 0{,}25$. Cote après : $0{,}25 \times 12 = 3$, donc une probabilité de $\dfrac{3}{4}$.`],
          [V, r`Si le test est négatif, la probabilité de maladie passe à environ $9{,}5$ %.`, r`$RV^{-} = \dfrac{0{,}40}{0{,}95} \approx 0{,}421$. Cote après : $0{,}25 \times 0{,}421 \approx 0{,}105$, donc $\dfrac{0{,}105}{1{,}105} \approx 0{,}095$.`],
          [F, r`La cote de la maladie avant le test est $0{,}20$.`, r`$0{,}20$ est la probabilité. La cote est $\dfrac{p}{1 - p} = 0{,}25$.`],
          [F, r`Le rapport de vraisemblance positif se calcule à partir de la prévalence.`, r`Il ne fait intervenir que la sensibilité et la spécificité : $\dfrac{Se}{1 - Sp}$.`],
          [V, r`Si un second test, de mêmes qualités et indépendant du premier chez les malades comme chez les non-malades, est lui aussi positif, la probabilité dépasse $95$ %.`, r`Les rapports de vraisemblance se multiplient : cote $0{,}25 \times 12 \times 12 = 36$, donc une probabilité de $\dfrac{36}{37} \approx 97$ %.`]]),
        qcm(4, r`Un service suit $10$ patients : $6$ femmes et $4$ hommes. On en tire $3$ au sort, sans remise.`, [
          [F, r`Il y a $720$ groupes de $3$ patients possibles.`, r`L'ordre ne compte pas dans un groupe : $\dbinom{10}{3} = \dfrac{10 \times 9 \times 8}{6} = 120$.`],
          [V, r`La probabilité de ne tirer aucun homme est $\dfrac{1}{6}$.`, r`$\dfrac{\binom{6}{3}}{\binom{10}{3}} = \dfrac{20}{120}$.`],
          [V, r`La probabilité de tirer au moins un homme est $\dfrac{5}{6}$.`, r`C'est l'événement contraire de « aucun homme » : $1 - \dfrac{1}{6}$.`],
          [V, r`Si l'on confie trois rôles différents à trois des dix patients, il y a $720$ attributions possibles.`, r`On choisit qui tient chaque rôle, donc l'ordre compte : $10 \times 9 \times 8 = 720$ arrangements.`],
          [F, r`La probabilité de tirer exactement deux femmes est $\dfrac{1}{3}$.`, r`$\dfrac{\binom{6}{2} \times \binom{4}{1}}{\binom{10}{3}} = \dfrac{15 \times 4}{120} = \dfrac{1}{2}$.`]])
      ], r`• Dans une étude où l'on choisit le nombre de malades, on ne lit pas de valeur prédictive.
• Cote et probabilité se confondent souvent : passer par la cote pour multiplier, puis revenir à la probabilité.`),

      partie('Partie 2 : lois discrètes et lois continues', 4, '12 min', ['pass-03', 'pass-04', 'pass-05', 'pass-06'], [
        qcm(5, r`Dans une population, $20$ % des personnes portent une mutation. Soit $X$ le nombre de porteurs parmi $100$ personnes choisies au hasard et de façon indépendante.`, [
          [F, r`Puisque $n$ est grand, la loi de Poisson de paramètre $20$ convient mieux ici que la loi normale.`, r`Il faudrait aussi $p$ petit. Avec $p = 0{,}2$, la variance est $16$, alors que celle de la loi de Poisson serait $20$.`],
          [V, r`Les conditions $np \geq 5$ et $n(1 - p) \geq 5$ de l'approximation par une loi normale sont remplies.`, r`$np = 20$ et $n(1 - p) = 80$.`],
          [F, r`$P(X = 20) = 0{,}5$, puisque $20$ est l'espérance.`, r`$20$ est la valeur la plus probable, mais $P(X = 20) \approx 0{,}10$ seulement : la probabilité se partage entre de nombreuses valeurs.`],
          [V, r`D'après l'approximation par une loi normale, $X$ s'écarte de $20$ de moins de deux écarts types avec une probabilité d'environ $95$ %.`, r`$P(-2 < Z < 2) \approx 0{,}954$ : dans la grande majorité des échantillons, on trouve entre $12$ et $28$ porteurs. Le calcul exact avec la loi binomiale donne $P(12 < X < 28) \approx 0{,}94$.`],
          [V, r`L'écart type de $X$ est $4$.`, r`$\sqrt{100 \times 0{,}2 \times 0{,}8} = \sqrt{16} = 4$.`]]),
        qcm(6, r`Le temps $T$, en heures, pendant lequel un capteur fonctionne avant une panne suit la loi exponentielle de paramètre $\lambda = 0{,}1$ h$^{-1}$.`, [
          [F, r`Le temps moyen de fonctionnement est $0{,}1$ h.`, r`$E(T) = \dfrac{1}{\lambda} = 10$ h.`],
          [F, r`$P(T > 10) = 0{,}5$, puisque $10$ h est le temps moyen.`, r`$P(T > 10) = e^{-0{,}1 \times 10} = e^{-1} \approx 0{,}37$. La loi n'est pas symétrique : moyenne et médiane diffèrent.`],
          [V, r`La moitié des capteurs tombent en panne avant $6{,}9$ h environ.`, r`Médiane : $e^{-0{,}1\,m} = 0{,}5$ donne $m = \dfrac{\ln 2}{0{,}1} \approx 6{,}93$ h.`],
          [F, r`L'écart type de $T$ est $100$ h.`, r`$100$ h² est la variance, $\dfrac{1}{\lambda^{2}}$. L'écart type est $\dfrac{1}{\lambda} = 10$ h.`],
          [V, r`Un capteur qui fonctionne déjà depuis $5$ h a la même probabilité qu'un capteur neuf de fonctionner encore au moins $10$ h.`, r`$P(T > 15 \mid T > 5) = \dfrac{e^{-1{,}5}}{e^{-0{,}5}} = e^{-1} = P(T > 10)$ : la loi exponentielle est « sans mémoire ».`]]),
        qcm(7, r`$X$ et $Y$ sont deux variables aléatoires indépendantes, d'écarts types respectifs $3$ et $4$.`, [
          [F, r`L'écart type de $X + Y$ est $7$.`, r`Ce sont les variances qui s'ajoutent : $9 + 16 = 25$, donc l'écart type est $5$.`],
          [F, r`La variance de $X - Y$ est $-7$.`, r`$V(X - Y) = V(X) + V(Y) = 25$. Une variance n'est jamais négative.`],
          [F, r`La variance de $2X + 3$ est $21$.`, r`$V(2X + 3) = 2^{2} \times V(X) = 4 \times 9 = 36$. La constante $3$ ne change pas la dispersion.`],
          [F, r`La covariance de $X$ et $Y$ est $12$.`, r`Deux variables indépendantes ont une covariance nulle.`],
          [V, r`La moyenne de $36$ mesures indépendantes de $X$ a pour écart type $0{,}5$.`, r`$\dfrac{3}{\sqrt{36}} = 0{,}5$.`]]),
        r`**Document 2.** Un second marqueur suit une loi normale : moyenne $50$ U/L et écart type $5$ chez les sujets sains, moyenne $65$ U/L et écart type $5$ chez les malades. Le test est positif au-dessus de $58$ U/L.` + figureDeuxLois(),
        qcm(8, r`D'après le document 2 :`, [
          [V, r`La spécificité est d'environ $94{,}5$ %.`, r`Chez les sains : $P(X < 58) = \Phi\left(\dfrac{58 - 50}{5}\right) = \Phi(1{,}6) \approx 0{,}945$.`],
          [V, r`La sensibilité est d'environ $92$ %.`, r`Chez les malades : $P(X > 58) = P\left(Z > \dfrac{58 - 65}{5}\right) = P(Z > -1{,}4) = \Phi(1{,}4) \approx 0{,}919$.`],
          [V, r`Avec un seuil de $57{,}5$ U/L, la sensibilité et la spécificité seraient égales.`, r`$57{,}5$ est le milieu de $50$ et $65$ : les deux courbes, de même écart type, sont symétriques par rapport à cette valeur. On trouve $\Phi(1{,}5)$ dans les deux cas.`],
          [F, r`Avec un seuil de $62$ U/L, la sensibilité augmenterait.`, r`Moins de malades dépasseraient le seuil : $P(Z > -0{,}6) \approx 0{,}73$. C'est la spécificité qui augmenterait.`],
          [F, r`Environ $5{,}5$ % des malades ont un test négatif.`, r`$5{,}5$ % est la proportion de faux positifs chez les sains. Chez les malades, les faux négatifs représentent $1 - 0{,}919 \approx 8{,}1$ %.`]])
      ], r`• Pour une somme ou une différence de variables indépendantes, travailler avec les variances, puis prendre la racine à la fin.
• Sur les deux courbes, hachurer mentalement les faux positifs (sains à droite du seuil) et les faux négatifs (malades à gauche).`),

      partie('Partie 3 : choisir, calculer et interpréter un test', 4, '12 min', ['pass-06', 'pass-07', 'pass-12'], [
        r`**Document 3.** Résultats d'un essai randomisé fictif : pression artérielle systolique après six semaines.

| Groupe | Effectif | Moyenne (mmHg) | Écart type (mmHg) |
|---|---|---|---|
| Traité | $100$ | $128$ | $15$ |
| Témoin | $100$ | $134$ | $15$ |`,
        qcm(9, r`On compare les deux moyennes du document 3 par un test bilatéral.`, [
          [V, r`L'erreur standard de la différence des moyennes est d'environ $2{,}1$ mmHg.`, r`$\sqrt{\dfrac{15^{2}}{100} + \dfrac{15^{2}}{100}} = \sqrt{4{,}5} \approx 2{,}12$ mmHg.`],
          [F, r`L'erreur standard de la moyenne du groupe traité est $15$ mmHg.`, r`$15$ mmHg est l'écart type des patients. L'erreur standard de leur moyenne est $\dfrac{15}{\sqrt{100}} = 1{,}5$ mmHg.`],
          [V, r`Au risque $1$ %, on rejette l'égalité des moyennes.`, r`$\dfrac{|128 - 134|}{2{,}12} \approx 2{,}83 > 2{,}58$.`],
          [V, r`L'intervalle de confiance à $95$ % de la différence « traité moins témoin » est environ $[-10{,}2 ; -1{,}8]$ mmHg.`, r`$-6 \pm 1{,}96 \times 2{,}12$, soit $-6 \pm 4{,}16$. Il ne contient pas $0$, ce qui s'accorde avec le test.`],
          [F, r`Avec $25$ patients par groupe, les mêmes moyennes et les mêmes écarts types, on rejetterait encore l'égalité au risque $5$ %.`, r`L'erreur standard double ($4{,}24$) et la statistique tombe à $1{,}41$, sous le seuil. Un même écart peut être significatif ou non selon l'effectif.`]]),
        qcm(10, r`À propos du choix et des conditions d'un test :`, [
          [V, r`Quand on mesure les mêmes patients avant et après un traitement, on teste la moyenne des différences individuelles.`, r`Les deux séries sont appariées. Un test pour groupes indépendants ignorerait ce lien et perdrait souvent de la puissance.`],
          [F, r`Le test du khi-deux sert à comparer deux moyennes.`, r`Il compare des **effectifs** (proportions, répartitions). Pour deux moyennes : test $z$ ou test de Student.`],
          [F, r`Pour un test du khi-deux, la condition usuelle est que tous les effectifs **observés** soient supérieurs ou égaux à $5$.`, r`La condition porte sur les effectifs **attendus** (théoriques), calculés sous l'hypothèse nulle.`],
          [F, r`Un tableau à $3$ lignes et $4$ colonnes donne $12$ degrés de liberté.`, r`$(3 - 1) \times (4 - 1) = 6$.`],
          [V, r`Pour un test $z$ unilatéral au risque $5$ %, le seuil est $1{,}645$ et non $1{,}96$.`, r`Tout le risque est placé d'un seul côté : $P(Z > 1{,}645) \approx 0{,}05$. Le sens du test doit être choisi avant de voir les données.`]]),
        r`**Document 4.** Trois doses d'une molécule fictive sont comparées sur $300$ patients.

| | Dose 1 | Dose 2 | Dose 3 | Total |
|---|---|---|---|---|
| Réponse | $20$ | $30$ | $40$ | $90$ |
| Pas de réponse | $80$ | $70$ | $60$ | $210$ |
| Total | $100$ | $100$ | $100$ | $300$ |`,
        qcm(11, r`On effectue un test du khi-deux d'indépendance sur le document 4.`, [
          [V, r`Sous l'hypothèse nulle, on attend $30$ réponses dans chaque groupe.`, r`$\dfrac{90 \times 100}{300} = 30$.`],
          [V, r`Le nombre de degrés de liberté est $2$.`, r`$(2 - 1) \times (3 - 1) = 2$.`],
          [F, r`La statistique du test vaut environ $6{,}67$.`, r`$6{,}67$ est la contribution de la seule ligne « Réponse » : $\dfrac{100 + 0 + 100}{30}$. Il faut ajouter la ligne « Pas de réponse » : $\dfrac{100 + 0 + 100}{70} \approx 2{,}86$. Total : $9{,}52$.`],
          [V, r`Au risque $5$ %, on conclut que le taux de réponse dépend de la dose.`, r`$9{,}52 > 5{,}99$.`],
          [F, r`Le test montre que les trois doses diffèrent deux à deux.`, r`Il montre que les trois taux ne sont pas tous égaux. Pour savoir lesquels diffèrent, il faut des comparaisons deux à deux, avec une correction du risque.`]]),
        qcm(12, r`Risques d'erreur et puissance :`, [
          [F, r`Si l'on fait $20$ tests indépendants au risque $5$ % alors que toutes les hypothèses nulles sont vraies, la probabilité d'au moins un résultat significatif est encore $5$ %.`, r`Elle vaut $1 - 0{,}95^{20} \approx 0{,}64$ : on a presque deux chances sur trois de conclure à tort au moins une fois.`],
          [F, r`Un résultat non significatif prouve que les deux groupes sont identiques.`, r`Il indique seulement que les données ne permettent pas de les distinguer. L'effectif peut être trop faible.`],
          [V, r`Avec la correction de Bonferroni, chacun de $20$ tests est réalisé au risque $0{,}25$ % pour un risque global d'au plus $5$ %.`, r`$\dfrac{0{,}05}{20} = 0{,}0025$, soit $0{,}25$ %.`],
          [V, r`Toutes choses égales par ailleurs, la puissance augmente avec l'effectif.`, r`L'erreur standard diminue quand l'effectif augmente : un même écart réel est plus souvent détecté.`],
          [F, r`À effectif égal, passer de $\alpha = 5$ % à $\alpha = 1$ % diminue aussi le risque $\beta$.`, r`On rejette plus difficilement l'hypothèse nulle : on manque plus souvent une vraie différence. Le risque $\beta$ augmente.`]])
      ], r`• Écart type : dispersion des patients. Erreur standard : précision de la moyenne. Vérifier lequel est donné.
• Khi-deux : toutes les cases comptent, y compris celles de la ligne « non ».`),

      partie('Partie 4 : épidémiologie et essais cliniques', 4, '12 min', ['pass-08', 'pass-12'], [
        r`**Document 5.** Étude cas-témoins fictive : on interroge $200$ malades et $200$ témoins sur une exposition passée.

| | Cas | Témoins |
|---|---|---|
| Exposés | $120$ | $80$ |
| Non exposés | $80$ | $120$ |

Intervalle de confiance à $95$ % de l'odds ratio : $[1{,}5 ; 3{,}4]$.`,
        qcm(13, r`D'après le document 5 :`, [
          [F, r`Le risque relatif est $1{,}5$, car $\dfrac{120}{80} = 1{,}5$.`, r`On a choisi le nombre de cas et de témoins : le risque relatif n'est pas calculable. Et $1{,}5$ est ici la cote de l'exposition chez les cas.`],
          [F, r`La maladie touche la moitié de la population, puisqu'il y a autant de cas que de témoins.`, r`Cette proportion a été fixée par les auteurs de l'étude : elle ne renseigne pas sur la fréquence de la maladie.`],
          [V, r`L'odds ratio est $2{,}25$.`, r`$\dfrac{120 \times 120}{80 \times 80} = \dfrac{14\,400}{6\,400} = 2{,}25$.`],
          [F, r`L'association n'est pas significative, car l'intervalle de confiance ne contient pas $0$.`, r`Pour un odds ratio, la valeur sans effet est $1$. L'intervalle ne contient pas $1$ : l'association est significative au risque $5$ %.`],
          [V, r`Les malades peuvent chercher davantage que les témoins une exposition dans leurs souvenirs, ce qui fausserait l'odds ratio.`, r`C'est le biais de mémoire, fréquent dans les études cas-témoins ; il tend ici à surestimer l'association.`]]),
        qcm(14, r`Au $1$ᵉʳ janvier, $200$ des $10\,000$ habitants d'une ville ont une maladie chronique. Pendant l'année, $98$ autres habitants la contractent. La population est supposée stable.`, [
          [F, r`La prévalence mesure le risque, pour une personne indemne, de contracter la maladie dans l'année.`, r`C'est la définition de l'incidence cumulée. La prévalence est la proportion de malades à un instant donné.`],
          [F, r`La prévalence au $1$ᵉʳ janvier est $2{,}98$ %.`, r`$2{,}98$ % compte aussi les $98$ nouveaux cas de l'année. Au $1$ᵉʳ janvier : $\dfrac{200}{10\,000} = 2$ %.`],
          [V, r`L'incidence cumulée sur l'année est $1$ %.`, r`On divise par les personnes indemnes au départ : $\dfrac{98}{9\,800} = 0{,}01$.`],
          [V, r`Un traitement qui prolonge la vie des malades sans les guérir ferait augmenter la prévalence.`, r`Les malades restent plus longtemps dans la population, à nombre de nouveaux cas égal. La prévalence augmente avec la durée de la maladie.`],
          [V, r`Une campagne qui évite de nouveaux cas ferait baisser l'incidence plus vite que la prévalence.`, r`L'incidence baisse dès que des cas sont évités. La maladie est chronique : la prévalence ne baisse que peu à peu, à mesure que les anciens cas disparaissent.`]]),
        r`**Document 6.** Quatre essais fictifs ont comparé un même traitement à un placebo. Pour chacun, la figure donne le hazard ratio de décès (carré) et son intervalle de confiance à $95$ %.

| Essai | Hazard ratio | Intervalle à $95$ % |
|---|---|---|
| 1 | $0{,}80$ | $[0{,}65 ; 0{,}98]$ |
| 2 | $0{,}90$ | $[0{,}70 ; 1{,}15]$ |
| 3 | $1{,}10$ | $[0{,}85 ; 1{,}42]$ |
| 4 | $0{,}60$ | $[0{,}35 ; 1{,}03]$ |` + figureForet(),
        qcm(15, r`D'après le document 6 :`, [
          [V, r`Au risque $5$ %, seul l'essai 1 met en évidence une réduction du risque de décès.`, r`C'est le seul dont l'intervalle est entièrement inférieur à $1$.`],
          [V, r`L'essai 4 est celui dont l'estimation est la moins précise.`, r`Son intervalle est le plus large : le rapport des bornes vaut $\dfrac{1{,}03}{0{,}35} \approx 2{,}9$, contre moins de $1{,}7$ pour les autres. L'essai a sans doute compté peu de décès.`],
          [F, r`L'essai 4 est le plus convaincant en faveur du traitement, puisque son hazard ratio est le plus bas.`, r`Son intervalle contient $1$ : les données restent compatibles avec l'absence d'effet. Une estimation basse mais imprécise ne suffit pas.`],
          [F, r`L'essai 2 démontre que le traitement n'a pas d'effet.`, r`Son intervalle va d'une réduction de $30$ % à une augmentation de $15$ % : l'essai ne permet pas de conclure.`],
          [V, r`Les résultats de l'essai 3 sont compatibles avec une réduction de $15$ % du risque comme avec une augmentation de $42$ %.`, r`Les bornes $0{,}85$ et $1{,}42$ correspondent à $-15$ % et à $+42$ %.`]]),
        qcm(16, r`Dans un essai de deux ans, un accident vasculaire survient chez $8$ % des patients du groupe témoin et $6$ % des patients traités.`, [
          [F, r`La réduction relative du risque est $2$ %.`, r`$2$ points est la réduction **absolue**. La réduction relative est $\dfrac{0{,}08 - 0{,}06}{0{,}08} = 25$ %.`],
          [V, r`Il faut traiter en moyenne $50$ patients pendant deux ans pour éviter un accident.`, r`$\dfrac{1}{0{,}08 - 0{,}06} = 50$. La durée fait partie du résultat.`],
          [V, r`Dans une population où le risque sans traitement est $4$ %, avec la même réduction relative, il faudrait en traiter $100$.`, r`La réduction absolue devient $0{,}25 \times 0{,}04 = 0{,}01$, et $\dfrac{1}{0{,}01} = 100$. Le bénéfice absolu dépend du risque de départ.`],
          [F, r`Il suffit de traiter $4$ patients pour éviter un accident, car $\dfrac{1}{0{,}25} = 4$.`, r`Le nombre de sujets à traiter est l'inverse de la réduction **absolue** du risque, pas de la réduction relative.`],
          [V, r`Le risque relatif est $0{,}75$.`, r`$\dfrac{0{,}06}{0{,}08} = 0{,}75$.`]])
      ], r`• Repérer d'abord le type d'étude : il décide des indicateurs calculables.
• « Réduction de $25$ % » et « réduction de $2$ points » décrivent ici le même essai : toujours demander « absolue ou relative ? ».`),

      partie('Partie 5 : outils mathématiques, pharmacocinétique et régression', 4, '12 min', ['pass-01', 'pass-09', 'pass-10', 'pass-11'], [
        qcm(17, r`Un marqueur radioactif a une période de $6$ h. Un flacon a une activité de $800$ MBq à l'instant $t = 0$. On rappelle que l'activité, en becquerels, est $A = \lambda N$, avec $\lambda$ en s$^{-1}$ et $N$ le nombre de noyaux.`, [
          [V, r`Au bout de $24$ h, l'activité est $50$ MBq.`, r`$24$ h font quatre périodes : $\dfrac{800}{2^{4}} = 50$ MBq.`],
          [F, r`Au bout de $12$ h, l'activité est nulle.`, r`Après deux périodes, il reste le quart : $200$ MBq.`],
          [V, r`La constante radioactive est d'environ $0{,}116$ h$^{-1}$.`, r`$\lambda = \dfrac{\ln 2}{6} \approx \dfrac{0{,}693}{6} \approx 0{,}1155$ h$^{-1}$.`],
          [V, r`Il faut environ $40$ h pour que l'activité tombe à $1$ % de sa valeur initiale.`, r`$2^{7} = 128 > 100 > 2^{6} = 64$ : il faut entre $6$ et $7$ périodes, soit entre $36$ et $42$ h. Calcul exact : $6 \times \dfrac{\ln 100}{\ln 2} \approx 39{,}9$ h.`],
          [V, r`Le flacon contient au départ environ $2{,}5 \times 10^{13}$ noyaux radioactifs.`, r`$\lambda = \dfrac{0{,}693}{6 \times 3\,600} \approx 3{,}21 \times 10^{-5}$ s$^{-1}$, puis $N = \dfrac{8 \times 10^{8}}{3{,}21 \times 10^{-5}} \approx 2{,}5 \times 10^{13}$.`]]),
        qcm(18, r`L'indice de masse corporelle est $I = \dfrac{m}{t^{2}}$. On mesure $m = 70 \pm 1$ kg et $t = 1{,}75 \pm 0{,}01$ m.`, [
          [V, r`$I \approx 22{,}9$ kg/m².`, r`$\dfrac{70}{1{,}75^{2}} = \dfrac{70}{3{,}0625} \approx 22{,}86$.`],
          [F, r`L'incertitude relative maximale sur $I$ est d'environ $2{,}0$ %.`, r`L'exposant $2$ a été oublié : $\dfrac{1}{70} + 2 \times \dfrac{0{,}01}{1{,}75} \approx 1{,}43\ \% + 1{,}14\ \% \approx 2{,}6$ %.`],
          [F, r`Si la balance indique toujours $1$ kg de trop, répéter la pesée et faire la moyenne corrige cette erreur.`, r`C'est une erreur **systématique** : elle se retrouve dans la moyenne. Répéter ne réduit que les erreurs aléatoires.`],
          [V, r`En composant les erreurs relatives par la racine de la somme des carrés, on trouve environ $1{,}8$ %, moins que l'incertitude maximale.`, r`$\sqrt{1{,}43^{2} + 1{,}14^{2}} \approx 1{,}83$ %. On suppose alors les erreurs indépendantes : elles se compensent en partie.`],
          [F, r`$\dfrac{\partial I}{\partial t} = -\dfrac{m}{t^{2}}$.`, r`$I = m\,t^{-2}$, donc $\dfrac{\partial I}{\partial t} = -2m\,t^{-3} = -\dfrac{2m}{t^{3}}$.`]]),
        r`**Document 7.** On injecte à un patient $100$ mg d'une molécule toutes les $8$ h. Son volume de distribution est $25$ L et sa clairance $2{,}5$ L/h.` + figureDosesRepetees() + r`À l'équilibre, la concentration moyenne est $C_{\text{moy}} = \dfrac{D}{Cl \times \tau}$, où $D$ est la dose et $\tau$ l'intervalle entre deux injections.`,
        qcm(19, r`D'après le document 7 :`, [
          [F, r`Doubler chaque dose permettrait d'atteindre l'équilibre deux fois plus vite.`, r`Les concentrations seraient doublées, mais le délai ne dépend que de la demi-vie : environ cinq demi-vies.`],
          [V, r`La demi-vie est d'environ $6{,}9$ h.`, r`$k = \dfrac{Cl}{V} = \dfrac{2{,}5}{25} = 0{,}1$ h$^{-1}$, et $\dfrac{0{,}693}{0{,}1} = 6{,}93$ h.`],
          [V, r`À l'équilibre, la concentration moyenne est $5$ mg/L.`, r`$\dfrac{100}{2{,}5 \times 8} = 5$ mg/L.`],
          [V, r`Injecter $200$ mg toutes les $16$ h donnerait la même concentration moyenne, avec des variations plus grandes.`, r`$\dfrac{200}{2{,}5 \times 16} = 5$ mg/L. Mais chaque injection ferait monter la concentration de $\dfrac{200}{25} = 8$ mg/L au lieu de $4$.`],
          [F, r`L'équilibre est pratiquement atteint dès la deuxième injection.`, r`Il faut environ cinq demi-vies, soit $35$ h : on le voit sur la courbe, dont les maximums montent encore jusqu'à la cinquième injection.`]]),
        qcm(20, r`On étudie la réponse $y$ à une dose $x$ (unités arbitraires) :

| $x$ | $1$ | $2$ | $3$ | $4$ | $5$ |
|---|---|---|---|---|---|
| $y$ | $2$ | $3$ | $5$ | $4$ | $6$ |

Les moyennes sont $\bar{x} = 3$ et $\bar{y} = 4$. Variances et covariance se calculent en divisant par $5$.`, [
          [F, r`Le coefficient de corrélation linéaire est $r = 0{,}81$.`, r`$\text{cov}(x, y) = \dfrac{4 + 1 + 0 + 0 + 4}{5} = 1{,}8$ et les deux variances valent $2$, donc $r = \dfrac{1{,}8}{\sqrt{2 \times 2}} = 0{,}9$. $0{,}81$ est $r^{2}$.`],
          [F, r`La droite des moindres carrés de $y$ en $x$ est $y = 1{,}3x + 0{,}9$.`, r`Pente et ordonnée à l'origine sont échangées : $a = \dfrac{1{,}8}{2} = 0{,}9$ et $b = 4 - 0{,}9 \times 3 = 1{,}3$, donc $y = 0{,}9x + 1{,}3$.`],
          [F, r`Le point $(3 ; 5)$ est sur cette droite, car $3$ est la moyenne des $x$.`, r`La droite passe par le point **moyen** $(3 ; 4)$, pas par le point mesuré d'abscisse $3$.`],
          [V, r`Pour $x = 4$, la droite prévoit $y = 4{,}9$.`, r`$0{,}9 \times 4 + 1{,}3 = 4{,}9$. La valeur observée est $4$ : l'écart $-0{,}9$ est le résidu.`],
          [F, r`Le coefficient de variation de $y$ est d'environ $50$ %.`, r`$\dfrac{\sqrt{2}}{4} \approx 35$ %. Pour trouver $50$ %, il faut avoir divisé la variance, et non l'écart type, par la moyenne.`]])
      ], r`• Question 17 : encadrer par des puissances de $2$ évite tout logarithme.
• Question 20 : dresser un petit tableau des écarts à la moyenne, il sert pour les variances et la covariance.
• Garder deux minutes à la fin pour vérifier le report des réponses sur la grille.`)
    ]
  });
})();
