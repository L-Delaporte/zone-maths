/**
 * Sujets complets du CRPE (window.MATHS_SUJETS) : trois au format bac+3 (2 h, 10 points), deux au format bac+5 (3 h, 20 points).
 * Contenu original. Format et contrôles : README, scripts/tests/test_sujets.js ; recalcul : scripts/tests/sujets_verify_crpe.js.
 * Les identifiants font l'adresse des pages : ne jamais les renommer. Une formule de tableur s'écrit par f(), à cause des « $ ».
 */
(function () {
  const r = String.raw;
  const TICK = String.fromCharCode(96);
  /** Formule de tableur en police de code ; le dollar passe par une entité, sinon il ouvrirait une formule KaTeX. */
  const f = (s) => TICK + s.replace(/\$/g, '&#36;') + TICK;
  const scratch = (s) => '\n\n' + TICK.repeat(3) + 'scratch\n' + s.trim() + '\n' + TICK.repeat(3) + '\n\n';

  // ---- Figures : coordonnées calculées à partir des mesures de l'énoncé ----
  const INK = 'var(--text-main, #0f172a)', MUT = 'var(--text-muted, #64748b)';
  const BLEU = 'var(--fig-bleu, #2563eb)', ROUGE = 'var(--fig-rouge, #dc2626)', VERT = 'var(--fig-vert, #047857)', ORANGE = 'var(--fig-orange, #b45309)';
  const n = (x) => String(Math.round(x * 100) / 100);
  const fig = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>\n\n`;
  const seg = (a, b, c = INK, w = 1.8, dash = '') => `<line x1="${n(a[0])}" y1="${n(a[1])}" x2="${n(b[0])}" y2="${n(b[1])}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  const poly = (pts, c = INK, fill = 'none', op = 0.15) => `<polygon points="${pts.map((p) => p.map(n).join(',')).join(' ')}" fill="${fill}" fill-opacity="${op}" stroke="${c}" stroke-width="1.8"/>`;
  const txt = (x, y, s, c = INK, anchor = 'middle', bold = false) => `<text x="${n(x)}" y="${n(y)}" text-anchor="${anchor}" fill="${c}"${bold ? ' font-weight="700"' : ''}>${s}</text>`;
  const ital = (s) => `<tspan font-family="Georgia, serif" font-style="italic" font-size="17">${s}</tspan>`;
  const pt = (p, c = INK) => `<circle cx="${n(p[0])}" cy="${n(p[1])}" r="2.6" fill="${c}"/>`;
  /** Cote horizontale de x1 à x2, à la hauteur y, texte au-dessus. */
  const cote = (x1, x2, y, s) => seg([x1, y], [x2, y], MUT, 1.2) + seg([x1, y - 4], [x1, y + 4], MUT, 1.2) + seg([x2, y - 4], [x2, y + 4], MUT, 1.2) + txt((x1 + x2) / 2, y - 5, s);
  /** Codage d'un angle droit en o, vers a et b. */
  const droit = (o, a, b, t = 10) => {
    const u = [a, b].map((p) => { const d = Math.hypot(p[0] - o[0], p[1] - o[1]); return [(p[0] - o[0]) / d * t, (p[1] - o[1]) / d * t]; });
    return `<path d="M${n(o[0] + u[0][0])},${n(o[1] + u[0][1])} L${n(o[0] + u[0][0] + u[1][0])},${n(o[1] + u[0][1] + u[1][1])} L${n(o[0] + u[1][0])},${n(o[1] + u[1][1])}" fill="none" stroke="${MUT}" stroke-width="1.4"/>`;
  };
  /** Trait de construction au compas : arc de centre c passant par p, qui dépasse p de « demi » degrés de chaque côté. */
  const arc = (c, p, demi) => {
    const R = Math.hypot(p[0] - c[0], p[1] - c[1]), a = Math.atan2(p[1] - c[1], p[0] - c[0]);
    const q = (d) => `${n(c[0] + R * Math.cos(a + d * Math.PI / 180))},${n(c[1] + R * Math.sin(a + d * Math.PI / 180))}`;
    return `<path d="M${q(-demi)} A${n(R)},${n(R)} 0 0 1 ${q(demi)}" fill="none" stroke="${MUT}" stroke-width="1.4"/>`;
  };

  const FIG_MOTIF = (() => {
    const c = 40; let b = '';
    [[12, 1], [72, 2], [172, 3]].forEach(([x, k]) => {
      b += seg([x, 15], [x + k * c, 15], BLEU, 3) + seg([x, 15 + c], [x + k * c, 15 + c], BLEU, 3);
      for (let i = 0; i <= k; i++) b += seg([x + i * c, 15], [x + i * c, 15 + c], BLEU, 3);
      for (let i = 0; i < k; i++) b += seg([x + i * c, 15 + c], [x + (i + 1) * c, 15], ORANGE, 3);
      for (let i = 0; i <= k; i++) b += pt([x + i * c, 15]) + pt([x + i * c, 15 + c]);
      b += txt(x + k * c / 2, 78, `Étape ${k}`);
    });
    return fig(304, 90, 'Trois étapes du motif. Étape 1 : un carré de quatre bâtonnets et une diagonale. Étape 2 : deux carrés côte à côte, avec un côté commun, et une diagonale dans chacun. Étape 3 : trois carrés côte à côte, avec une diagonale dans chacun.', b);
  })();

  const FIG_RAMPE = (() => {
    const A = [28, 110], B = [276, 110], C = [276, 36], D = [28 + 248 * 0.75, 110], E = [D[0], 110 - 74 * 0.75];
    return fig(340, 176, 'Triangle ABC rectangle en B. La rampe est le segment [AC]. Le côté [AB], horizontal, est la base ; le côté [BC], vertical, mesure 0,30 m. D est sur [AB], à 4,80 m de A ; E est sur [AC], et [DE] est vertical. Figure non à l’échelle.',
      poly([A, B, C], INK, BLEU) + seg(D, E, ROUGE, 2.2) + droit(B, A, C) + droit(D, A, E)
      + txt(16, 114, 'A') + txt(288, 124, 'B') + txt(288, 36, 'C') + txt(D[0] + 10, 126, 'D') + txt(E[0] - 8, E[1] - 6, 'E')
      + txt(284, 78, '0,30 m', INK, 'start') + cote(28, D[0], 138, '4,80 m') + cote(28, 276, 166, 'AB'));
  })();

  const FIG_TRAPEZE = (() => {
    const k = 50, P = (x, y) => [30 + k * x, 128 - k * y];
    const A = P(0, 0), B = P(4, 0), C = P(3, 2), D = P(1, 2), H = P(1, 0);
    return fig(260, 164, 'Trapèze isocèle ABCD de bases AB = 4 cm et CD = 2 cm. La hauteur [DH] mesure 2 cm ; son pied H est sur [AB], avec AH = 1 cm et HB = 3 cm. Les diagonales [AC] et [BD] ont la même longueur, mais ce n’est pas un rectangle.',
      poly([A, B, C, D], INK, BLEU) + seg(A, C, ROUGE, 1.6, '5 4') + seg(B, D, ROUGE, 1.6, '5 4') + seg(D, H, VERT) + droit(H, B, D)
      + txt(18, 134, 'A') + txt(242, 134, 'B') + txt(C[0] + 12, C[1] + 2, 'C') + txt(D[0] - 12, D[1] + 2, 'D') + txt(H[0] - 9, 124, 'H') + txt(130, 20, '2 cm') + txt(H[0] + 7, 112, '2 cm', INK, 'start')
      + cote(A[0], H[0], 156, '1 cm') + cote(H[0], B[0], 156, '3 cm'));
  })();

  const FIG_ESCALIER = (() => {
    let x = 34, y = 168, b = ''; const s0 = [x, y];
    for (const l of [20, 30, 40, 50]) {
      b += seg([x, y], [x + l, y], BLEU, 2.6) + txt(x + l / 2, y + 15, String(l)); x += l;
      b += seg([x, y], [x, y - l], BLEU, 2.6); y -= l;
    }
    return fig(220, 206, 'Escalier de quatre marches qui monte vers la droite. Les marches ont pour largeur et pour hauteur 20, 30, 40 puis 50 pas. Un segment en pointillés joint le départ, en bas à gauche, à l’arrivée, en haut à droite.',
      b + seg(s0, [x, y], ROUGE, 1.6, '5 4') + pt(s0) + pt([x, y]) + txt(s0[0] - 4, s0[1] + 34, 'départ', INK, 'start') + txt(x, y - 10, 'arrivée'));
  })();

  const FIG_TARIFS = (() => {
    const X = (x) => 40 + 0.7 * x, Y = (y) => 240 - 2 * y; let b = '';
    for (let x = 0; x <= 400; x += 50) b += seg([X(x), Y(0)], [X(x), Y(110)], MUT, x ? 0.5 : 1.4) + (x % 100 ? '' : txt(X(x), 256, String(x)));
    for (let y = 0; y <= 110; y += 10) b += seg([X(0), Y(y)], [X(400), Y(y)], MUT, y ? 0.5 : 1.4) + (y % 20 ? '' : txt(34, Y(y) + 5, String(y), INK, 'end'));
    b += seg([X(0), Y(8)], [X(400), Y(108)], BLEU, 2.4) + seg([X(0), Y(20)], [X(400), Y(96)], ROUGE, 2.4, '7 5');
    b += txt(X(400) + 5, Y(108) + 5, 'A', BLEU, 'start', true) + txt(X(400) + 5, Y(96) + 5, 'B', ROUGE, 'start', true);
    return fig(342, 280, 'Graphique : coût mensuel en euros selon la consommation en kilowattheures, de 0 à 400. La droite A, en trait plein, part de 8 euros ; la droite B, en pointillés, part de 20 euros. Elles se coupent entre 150 et 250 kilowattheures, puis la droite B passe sous la droite A.',
      b + txt(40, 13, 'Coût (€)', INK, 'start') + txt(320, 275, 'Consommation (kWh)', INK, 'end'));
  })();

  const FIG_TRIANGLE = (() => {
    const k = 36, y = 180, B = [30, y], C = [30 + 7.5 * k, y], H = [30 + 4.8 * k, y], A = [H[0], y - 3.6 * k], M = [30 + 3.75 * k, y], D = [2 * M[0] - A[0], 2 * M[1] - A[1]];
    return fig(330, 336, 'Triangle ABC rectangle en A, avec AB = 6 cm, AC = 4,5 cm et BC = 7,5 cm. Deux arcs de cercle, de centres B et C, se coupent en A. M est le milieu de [BC]. D est le symétrique de A par rapport à M : un arc de centre M passe par D. ABDC est un rectangle. H est le pied de la hauteur issue de A.',
      arc(B, A, 9) + arc(C, A, 10) + arc(M, D, 7) + poly([A, B, D, C], INK, BLEU, 0.1) + seg(B, C) + seg(A, D, ROUGE, 1.6, '6 4') + seg(A, H, VERT, 1.8) + droit(A, B, C) + droit(H, A, C)
      + pt(M) + pt(H) + txt(A[0] + 4, A[1] - 12, 'A') + txt(18, y + 5, 'B') + txt(312, y + 5, 'C') + txt(D[0], D[1] + 20, 'D') + txt(M[0] + 6, y + 18, 'M') + txt(H[0] + 6, y + 18, 'H')
      + txt(108, y - 76, '6 cm', INK, 'end') + txt(258, y - 76, '4,5 cm', INK, 'start'));
  })();

  const FIG_RIVIERE = (() => {
    const k = 8, B = [34, 168], A = [34, 168 - 18 * k], O = [34 + 24 * k, 168], D = [34 + 30 * k, 168], E = [D[0], 168 + 4.5 * k];
    return fig(336, 228, 'Vue de dessus. La rivière est une bande horizontale. A est un arbre sur la rive opposée, B est en face de lui sur la rive où se trouvent les élèves. Les points B, O et D sont alignés le long de la rive, avec BO = 24 m et OD = 6 m. Le segment [DE] est perpendiculaire à la rive, avec DE = 4,5 m. Les points A, O et E sont alignés.',
      `<rect x="4" y="24" width="328" height="144" fill="${BLEU}" fill-opacity="0.12"/>` + seg([4, 24], [332, 24], BLEU, 1.4) + seg([4, 168], [332, 168], MUT, 1.2)
      + poly([A, B, O], INK) + poly([O, D, E], INK) + droit(B, A, O) + droit(D, O, E) + pt(A) + pt(O)
      + txt(34, 16, 'A') + txt(22, 185, 'B') + txt(O[0] - 4, 186, 'O') + txt(D[0] + 4, 160, 'D') + txt(D[0] + 2, E[1] + 17, 'E')
      + txt(130, 186, '24 m') + txt(247, 160, '6 m') + txt(D[0] + 6, 191, '4,5 m', INK, 'start') + txt(240, 60, 'rivière', BLEU));
  })();

  const FIG_TOIT = (() => {
    const k = 27, A = [36, 128], B = [36 + 9.6 * k, 128], C = [36 + 4.8 * k, 128 - 3.6 * k], H = [C[0], 128], m = 3.2 * k;
    return fig(330, 256, 'Pignon de l’école : un rectangle surmonté d’un triangle ABC isocèle en C. La base [AB] mesure 9,60 m. La hauteur [CH] mesure 3,60 m, et H est le milieu de [AB].',
      poly([A, B, [B[0], 128 + m], [A[0], 128 + m]], INK, MUT, 0.08) + poly([A, B, C], INK, BLEU) + seg(C, H, INK, 1.6, '5 4') + droit(H, B, C)
      + txt(22, 133, 'A') + txt(B[0] + 14, 133, 'B') + txt(C[0], C[1] - 8, 'C') + txt(H[0], 146, 'H') + txt(H[0] - 6, 96, '3,60 m', INK, 'end')
      + cote(A[0], B[0], 246, '9,60 m'));
  })();

  const FIG_PLI = fig(270, 206, 'Feuille rectangulaire de longueur L et de largeur l, pliée en deux selon la ligne en pointillés qui joint les milieux des deux longueurs. Chaque moitié a pour côtés l et L sur 2.',
    poly([[40, 28], [238, 28], [238, 168], [40, 168]], INK, BLEU, 0.1) + seg([139, 28], [139, 168], ROUGE, 1.8, '6 5')
    + txt(139, 18, ital('L')) + txt(28, 102, ital('l')) + txt(89.5, 188, ital('L') + ' / 2') + txt(188.5, 188, ital('L') + ' / 2'));

  const FIG_CARRES = (() => {
    let b = '';
    for (let c = 100; c >= 10; c -= 15) b += poly([[24, 24], [24 + 2 * c, 24], [24 + 2 * c, 24 + 2 * c], [24, 24 + 2 * c]], BLEU);
    return fig(248, 236, 'Sept carrés emboîtés qui ont le même coin en haut à gauche, le point de départ du lutin. Leurs côtés mesurent 10, 25, 40, 55, 70, 85 et 100 pas.', b + pt([24, 24], ROUGE) + txt(20, 16, 'départ', ROUGE, 'start'));
  })();

  const FIG_CUVE = (() => {
    const x0 = 50, x1 = 170, y0 = 32, y1 = y0 + 135, s = [110, y1 + 45], my = (y) => seg([186, y], [194, y], MUT, 1.2);
    return fig(270, 224, 'Cuve formée d’un cylindre de diamètre 80 cm et de hauteur 90 cm, prolongé vers le bas par un cône de même base et de hauteur 30 cm.',
      `<path d="M${x0},${y0} L${x0},${y1} L${s[0]},${s[1]} L${x1},${y1} L${x1},${y0}" fill="${BLEU}" fill-opacity="0.12" stroke="${INK}" stroke-width="1.8"/><ellipse cx="110" cy="${y0}" rx="60" ry="13" fill="${BLEU}" fill-opacity="0.2" stroke="${INK}" stroke-width="1.8"/><path d="M${x0},${y1} A60,13 0 0 0 ${x1},${y1}" fill="none" stroke="${INK}" stroke-width="1.4"/><path d="M${x0},${y1} A60,13 0 0 1 ${x1},${y1}" fill="none" stroke="${INK}" stroke-width="1.2" stroke-dasharray="4 4"/>`
      + seg([x0, y0], [x1, y0], ROUGE, 1.4) + txt(110, 14, '80 cm') + seg([190, y0], [190, s[1]], MUT, 1.2) + my(y0) + my(y1) + my(s[1])
      + txt(200, 104, '90 cm', INK, 'start') + txt(200, 194, '30 cm', INK, 'start'));
  })();

  const FIG_LOSANGE_COMPAS = (() => {
    const k = 24, x = 124, y = 106, A = [x - 4 * k, y], C = [x + 4 * k, y], B = [x, y - 3 * k], D = [x, y + 3 * k];
    return fig(248, 212, 'Construction du losange ABCD : le segment [AC] de 8 cm, puis quatre arcs de cercle de rayon 5 cm, deux de centre A et deux de centre C. Ils se coupent en B et en D, de part et d’autre de [AC].',
      arc(A, B, 8) + arc(A, D, 8) + arc(C, B, 8) + arc(C, D, 8) + seg(A, C) + seg(A, B) + seg(B, C) + seg(C, D) + seg(D, A)
      + txt(14, y + 5, 'A') + txt(x, 14, 'B') + txt(234, y + 5, 'C') + txt(x, 207, 'D') + txt(x, y + 17, '8 cm') + txt(66, 65, '5 cm', INK, 'end') + txt(182, 65, '5 cm', INK, 'start'));
  })();

  const FIG_LOSANGE = (() => {
    const k = 32, O = [164, 136], A = [O[0] - 4 * k, 136], C = [O[0] + 4 * k, 136], B = [164, 136 - 3 * k], D = [164, 136 + 3 * k], I = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
    return fig(330, 262, 'Losange ABCD de côté 5 cm, de diagonales AC = 8 cm et BD = 6 cm qui se coupent en O à angle droit. I est le milieu de [AB]. Le cercle de diamètre [AB] passe par O. Le segment [OI] est parallèle à [BC].',
      poly([A, B, C, D], INK, BLEU, 0.1) + seg(A, C, INK, 1.4) + seg(B, D, INK, 1.4) + `<circle cx="${n(I[0])}" cy="${n(I[1])}" r="${n(2.5 * k)}" fill="none" stroke="${VERT}" stroke-width="1.5" stroke-dasharray="5 4"/>`
      + seg(O, I, ROUGE, 2.2) + droit(O, C, D) + pt(I) + pt(O)
      + txt(22, 141, 'A') + txt(B[0] + 10, B[1] - 8, 'B') + txt(306, 141, 'C') + txt(164, 251, 'D') + txt(188, 131, 'O') + txt(I[0] - 9, I[1] - 6, 'I') + txt(236, 78, '5 cm', INK, 'start'));
  })();

  /** Espace insécable dans un nombre et devant son unité (texte hors formule), et entre une formule et « € », sauf dans les figures et les scripts. */
  const UNITE = '(?:€|kWh|km|kg|cm|mm|m|g|L|h|min|W|cL|pas|ans)(?![0-9A-Za-zÀ-ÿ])';
  const lier = (s) => s.split(/(<svg[\s\S]*?<\/svg>|```[\s\S]*?```)/).map((t, i) => (i % 2 ? t : t.replace(new RegExp('(\\d) (?=\\d{3}(?!\\d)|' + UNITE + ')', 'g'), '$1\u00a0').replace(/\$ (?=€)/g, '$$\u00a0'))).join('');

  const VF = 'Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse, en justifiant la réponse. Une réponse non justifiée ne rapporte aucun point.';

  window.MATHS_SUJETS = window.MATHS_SUJETS || [];

  // =========================================================================
  // BAC+3, SUJET 1
  // =========================================================================
  window.MATHS_SUJETS.push({
    id: 'crpe-bac3-1',
    level: 'crpe',
    concours: 'CRPE, concours externe bac+3', epreuve: 'Partie mathématiques de la première épreuve écrite',
    titre: 'Sujet 1 : paniers de légumes, motif évolutif, rampe d’accès, Scratch',
    duree: '2 h', points: 10, calculatrice: true,
    titreTag: 'CRPE bac+3 : sujet corrigé de maths, rampe et motif',
    description: 'Sujet original de maths pour le CRPE bac+3 : pourcentages, motif évolutif, Pythagore, Thalès, vrai ou faux et Scratch. Corrigé et barème détaillé.',
    intro: r`Cinq exercices indépendants pour s'entraîner à l'écrit du concours externe bac+3, sur le programme de cycle 4. Ils font travailler la résolution de problèmes, la généralisation d'un motif, la géométrie du triangle et la lecture d'un script.`,
    chapitres: ['crpe-01', 'crpe-02', 'crpe-04', 'crpe-05', 'crpe-06', 'crpe-08', 'crpe-09', 'crpe-10', 'crpe-11'],
    parties: [
      {
        titre: 'Exercice 1 : la vente de paniers', points: 2.5, duree: '25 min', chapitres: ['crpe-02', 'crpe-04', 'crpe-05'],
        enonce: r`Pour financer une sortie, la coopérative d'une école vend des paniers de légumes : le petit panier à $8$ €, le grand panier à $13$ €.

**1.** Samedi matin, la coopérative a vendu $42$ paniers pour un total de $421$ €. Combien a-t-elle vendu de petits paniers et de grands paniers ?

**2.** Un grand panier contient $4{,}5$ kg de légumes : des carottes, des pommes de terre et des poireaux, dont les masses sont dans le ratio $3 : 5 : 2$. Calculer la masse de chaque légume.

**3.** Le mois suivant, le prix du grand panier augmente de $8\,\%$. Un parent dit : « Il suffira de faire une remise de $8\,\%$ pour revenir à $13$ €. » A-t-il raison ? Justifier.

**4.** Les deux cinquièmes de la recette de $421$ € servent à payer l'autocar de la sortie. Le quart de ce qui reste sert à acheter des livres.

**a)** Quelle fraction de la recette reste-t-il après ces deux dépenses ?

**b)** Quel est le montant correspondant ?`,
        corrige: r`**1.** On note $x$ le nombre de grands paniers vendus. La coopérative a vendu $42 - x$ petits paniers. La recette, en euros, est
$$\begin{aligned} 13x + 8(42 - x) &= 13x + 336 - 8x \\ &= 5x + 336. \end{aligned}$$
On résout $5x + 336 = 421$, soit $5x = 85$, donc $x = 17$. Et $42 - 17 = 25$.

La coopérative a vendu **25 petits paniers et 17 grands paniers**.

Vérification : $25 \times 8 + 17 \times 13 = 200 + 221 = 421$.

:::methode Autre méthode, sans équation
Si les $42$ paniers étaient petits, la recette serait $42 \times 8 = 336$ €. Il manque $421 - 336 = 85$ €. Remplacer un petit panier par un grand augmente la recette de $13 - 8 = 5$ €. Il faut donc $85 \div 5 = 17$ remplacements : $17$ grands paniers et $25$ petits. Cette procédure est accessible à la fin de l'école élémentaire.
:::

**2.** Le ratio $3 : 5 : 2$ partage la masse en $3 + 5 + 2 = 10$ parts égales. Une part pèse $4{,}5 \div 10 = 0{,}45$ kg.

• Carottes : $3 \times 0{,}45 = 1{,}35$ kg.
• Pommes de terre : $5 \times 0{,}45 = 2{,}25$ kg.
• Poireaux : $2 \times 0{,}45 = 0{,}9$ kg.

Vérification : $1{,}35 + 2{,}25 + 0{,}9 = 4{,}5$ kg.

**3.** Le parent a **tort**. Augmenter un prix de $8\,\%$ revient à le multiplier par $1{,}08$ ; le diminuer de $8\,\%$ revient à le multiplier par $0{,}92$. Après les deux évolutions, le prix, en euros, est
$$13 \times 1{,}08 \times 0{,}92 = 12{,}9168 \approx 12{,}92.$$
Ce n'est pas $13$ €. La remise s'applique à $14{,}04$ €, un prix plus élevé que celui de départ : elle dépasse donc l'augmentation.

**4. a)** Après le paiement de l'autocar, il reste $1 - \dfrac{2}{5} = \dfrac{3}{5}$ de la recette. On en dépense le quart, on en garde donc les trois quarts :
$$\frac{3}{4} \times \frac{3}{5} = \frac{9}{20}.$$
Il reste **neuf vingtièmes** de la recette.

**b)** $\dfrac{9}{20} \times 421 = 189{,}45$. Il reste **189,45 €**.

Vérification étape par étape : l'autocar coûte $168{,}40$ €, il reste $252{,}60$ € ; les livres coûtent $63{,}15$ €, il reste bien $189{,}45$ €.`,
        bareme: ['Question 1 : 1 point, dont 0,5 pour la démarche expliquée', 'Question 2 : 0,5 point', 'Question 3 : 0,5 point', 'Question 4 : 0,5 point'],
        conseils: r`Définir l'inconnue avec précision, puis répondre par une phrase. À la question 4, l'erreur fréquente est de prendre le quart de la recette entière au lieu du quart du reste.`
      },
      {
        titre: 'Exercice 2 : des carrés en bâtonnets', points: 2, duree: '20 min', chapitres: ['crpe-04', 'crpe-06'],
        enonce: r`Avec des bâtonnets, on construit un motif évolutif. Les diagonales sont faites de bâtonnets un peu plus longs que les autres. Voici les trois premières étapes.
${FIG_MOTIF}
**1.** Expliquer comment on passe d'une étape à la suivante. En déduire le nombre total de bâtonnets, diagonales comprises, aux étapes $4$ et $5$.

**2.** On prépare la feuille de calcul suivante. Les numéros d'étape sont déjà écrits dans la colonne A.

| | A | B |
|:---:|:---:|:---:|
| **1** | Étape | Nombre de bâtonnets |
| **2** | $1$ | $5$ |
| **3** | $2$ | |
| **4** | $3$ | |

Donner une formule à saisir dans la cellule B3, puis à étirer vers le bas.

**3.** Exprimer, en fonction de $n$, le nombre de bâtonnets de l'étape $n$. Justifier.

**4.** On dispose de $150$ bâtonnets en tout, avec assez de longs et assez de courts. Quel est le numéro de la plus grande étape que l'on peut construire ? Combien de bâtonnets reste-t-il ?

**5.** Une élève affirme : « À l'étape $20$, il y a deux fois plus de bâtonnets qu'à l'étape $10$. » A-t-elle raison ? Justifier.`,
        corrige: r`**1.** Pour passer d'une étape à la suivante, on ajoute un carré à droite. Un de ses côtés existe déjà : il faut trois côtés et une diagonale, soit $4$ bâtonnets de plus.

Les étapes $1$, $2$ et $3$ comptent $5$, $9$ et $13$ bâtonnets. L'étape $4$ en compte $13 + 4 = 17$ et l'étape $5$ en compte $17 + 4 = 21$.

**2.** On peut saisir ${f('=B2+4')}. En l'étirant vers le bas, on ajoute $4$ à la valeur de la ligne précédente.

Une autre formule convient, d'après la question 3 : ${f('=4*A3+1')}.

**3.** L'étape $1$ compte $5$ bâtonnets. Pour arriver à l'étape $n$, on ajoute $4$ bâtonnets $n - 1$ fois. Le nombre de bâtonnets est donc
$$5 + 4(n - 1) = 5 + 4n - 4 = 4n + 1.$$
Contrôle : pour $n = 3$, on trouve $4 \times 3 + 1 = 13$.

:::remarque Autre façon de compter
On pose d'abord le bâtonnet vertical de gauche. Chacun des $n$ carrés demande ensuite $4$ bâtonnets : deux côtés horizontaux, une diagonale et le côté vertical de droite. On retrouve $1 + 4n$.
:::

**4.** On cherche le plus grand entier $n$ tel que $4n + 1 \leq 150$, c'est-à-dire $4n \leq 149$, soit $n \leq 37{,}25$. La plus grande étape possible est **l'étape 37**. Elle utilise $4 \times 37 + 1 = 149$ bâtonnets : il en reste **un**.

:::methode Autre méthode, sans inéquation
On pose le premier bâtonnet vertical : il en reste $149$. Chaque carré en demande $4$. Or $149 = 4 \times 37 + 1$ : on construit $37$ carrés et il reste un bâtonnet.
:::

**5.** Elle a **tort**. L'étape $10$ compte $4 \times 10 + 1 = 41$ bâtonnets et l'étape $20$ en compte $4 \times 20 + 1 = 81$. Or $2 \times 41 = 82$. Le nombre de bâtonnets n'est pas proportionnel au numéro de l'étape : la fonction $n \mapsto 4n + 1$ est affine, mais pas linéaire.`,
        bareme: ['Question 1 : 0,5 point', 'Questions 2 et 3 : 0,5 point, dont la moitié pour la justification', 'Question 4 : 0,5 point', 'Question 5 : 0,5 point'],
        conseils: r`Une formule trouvée sur trois exemples reste une conjecture : la justification doit partir de la construction du motif. Penser au signe « = » au début de la formule de tableur.`
      },
      {
        titre: 'Exercice 3 : la rampe d’accès de la bibliothèque', points: 2.5, duree: '35 min', chapitres: ['crpe-05', 'crpe-08', 'crpe-09'],
        enonce: r`Pour rendre la bibliothèque de l'école accessible, la commune construit une rampe en béton. Sa coupe est le triangle $ABC$, rectangle en $B$, dessiné ci-dessous sans respecter l'échelle.
${FIG_RAMPE}
La hauteur à franchir est $BC = 0{,}30$ m. La **pente** est le quotient $\dfrac{BC}{AB}$, où $BC$ et $AB$ sont exprimées dans la même unité. Le cahier des charges impose une pente inférieure ou égale à $5\,\%$.

**1.** Montrer que la longueur $AB$ doit être d'au moins $6$ m.

Dans la suite, la commune choisit $AB = 6{,}40$ m.

**2.** Calculer la longueur $AC$ de la rampe, arrondie au centimètre, puis la mesure de l'angle $\widehat{BAC}$, arrondie au dixième de degré.

**3.** On veut fixer une barre verticale $[DE]$ dans la rampe : $D$ est un point de $[AB]$ tel que $AD = 4{,}80$ m, et $E$ est un point de $[AC]$. Calculer la hauteur $DE$, en centimètres.

**4.** La rampe est un prisme droit de base $ABC$ et de largeur $1{,}40$ m. Un mètre cube de béton pèse $2\,400$ kg. Calculer le volume de béton nécessaire, puis sa masse en tonnes, arrondie au dixième.

**5.** On dessine la coupe de la rampe à l'échelle $\dfrac{1}{50}$. Quelles sont, en centimètres, les longueurs des côtés $[AB]$ et $[BC]$ sur le dessin ?`,
        corrige: r`**1.** La pente doit vérifier $\dfrac{0{,}30}{AB} \leq 0{,}05$. Comme $AB$ est strictement positive, cela équivaut à $0{,}30 \leq 0{,}05 \times AB$, soit $AB \geq \dfrac{0{,}30}{0{,}05} = 6$.

La longueur $AB$ doit donc être d'au moins **6 m**.

**2.** Le triangle $ABC$ est rectangle en $B$. D'après le théorème de Pythagore,
$$AC^2 = AB^2 + BC^2 = 6{,}40^2 + 0{,}30^2$$
$$AC^2 = 40{,}96 + 0{,}09 = 41{,}05.$$
Donc $AC = \sqrt{41{,}05} \approx 6{,}41$ m.

Dans ce même triangle, on connaît le côté opposé et le côté adjacent à l'angle $\widehat{BAC}$ :
$$\tan \widehat{BAC} = \frac{BC}{AB} = \frac{0{,}30}{6{,}40} = 0{,}046875.$$
La calculatrice donne $\widehat{BAC} \approx 2{,}7°$.

**3.** Les droites $(DE)$ et $(BC)$ sont toutes deux verticales, donc parallèles. Les points $A$, $D$, $B$ sont alignés, ainsi que $A$, $E$, $C$. D'après le théorème de Thalès,
$$\frac{AD}{AB} = \frac{DE}{BC}, \quad \text{soit} \quad \frac{4{,}80}{6{,}40} = \frac{DE}{0{,}30}.$$
Donc $DE = 0{,}30 \times 0{,}75 = 0{,}225$ m, soit **22,5 cm**.

:::remarque Avec la pente
La pente est la même sur toute la rampe : $0{,}046875$. À $4{,}80$ m du point $A$, la hauteur est $4{,}80 \times 0{,}046875 = 0{,}225$ m.
:::

**4.** L'aire du triangle $ABC$ est $\dfrac{6{,}40 \times 0{,}30}{2} = 0{,}96$ m². Le volume du prisme est
$$0{,}96 \times 1{,}40 = 1{,}344 \text{ m}^3.$$
La masse est $1{,}344 \times 2\,400 = 3\,225{,}6$ kg, soit environ **3,2 tonnes**.

**5.** À l'échelle $\dfrac{1}{50}$, les longueurs sont divisées par $50$.

• $AB$ : $640 \text{ cm} \div 50 = 12{,}8$ cm.
• $BC$ : $30 \text{ cm} \div 50 = 0{,}6$ cm.`,
        bareme: ['Question 1 : 0,5 point', 'Question 2 : 0,5 point', 'Question 3 : 0,5 point, dont la moitié pour le parallélisme et le théorème cité', 'Question 4 : 0,5 point', 'Question 5 : 0,5 point'],
        conseils: r`Citer le théorème et vérifier ses hypothèses avant de calculer : triangle rectangle pour Pythagore, droites parallèles et points alignés pour Thalès. Garder la valeur exacte jusqu'au dernier calcul.`
      },
      {
        titre: 'Exercice 4 : vrai ou faux', points: 2, duree: '20 min', chapitres: ['crpe-01', 'crpe-02', 'crpe-05', 'crpe-10'],
        enonce: r`${VF}

**1.** « La somme de deux multiples de $6$ est toujours un multiple de $12$. »

**2.** « Le nombre $\dfrac{7}{40}$ est un nombre décimal. »

**3.** « Si l'on augmente de $10\,\%$ la longueur du côté d'un carré, son aire augmente de $21\,\%$. »

**4.** « Un quadrilatère dont les diagonales ont la même longueur est un rectangle. »`,
        corrige: r`**1. Faux.** Un contre-exemple suffit : $6$ et $12$ sont des multiples de $6$, mais leur somme $18$ n'est pas un multiple de $12$, car $12 \times 1 = 12$ et $12 \times 2 = 24$.

Ce qui est vrai : la somme de deux multiples de $6$ est toujours un multiple de $6$. En effet, si $a$ et $b$ sont des entiers, $6a + 6b = 6(a + b)$ et $a + b$ est un entier.

**2. Vrai.** On peut écrire cette fraction avec un dénominateur qui est une puissance de $10$ :
$$\frac{7}{40} = \frac{7 \times 25}{40 \times 25} = \frac{175}{1\,000} = 0{,}175.$$

**3. Vrai.** On note $c$ la longueur du côté. Le nouveau côté mesure $1{,}1c$, et la nouvelle aire est
$$(1{,}1c)^2 = 1{,}21c^2.$$
L'aire est multipliée par $1{,}21$, c'est-à-dire augmentée de $21\,\%$.

**4. Faux.** Le trapèze isocèle $ABCD$ ci-dessous est un contre-exemple. Ses bases mesurent $4$ cm et $2$ cm, sa hauteur $2$ cm. On note $H$ le pied de la hauteur issue de $D$. La grande base mesure $2$ cm de plus que la petite. Le trapèze est isocèle : ces $2$ cm se partagent en $1$ cm de chaque côté, donc $AH = 1$ cm et $HB = 3$ cm.

Le triangle $DHB$ est rectangle en $H$. D'après le théorème de Pythagore, $BD = \sqrt{3^2 + 2^2} = \sqrt{13}$ cm. De même, $AC = \sqrt{13}$ cm : les diagonales ont la même longueur. Pourtant, $ABCD$ n'est pas un rectangle, car ses côtés parallèles n'ont pas la même longueur.
${FIG_TRAPEZE}
Pour conclure à un rectangle, il faudrait que les diagonales aient la même longueur **et** le même milieu.`,
        bareme: ['Chaque affirmation : 0,5 point, seulement si la justification est correcte'],
        conseils: r`Un contre-exemple suffit pour montrer qu'une affirmation générale est fausse. Un exemple ne suffit jamais pour montrer qu'elle est vraie : il faut une propriété ou un calcul littéral.`
      },
      {
        titre: 'Exercice 5 : un escalier avec Scratch', points: 1, duree: '15 min', chapitres: ['crpe-09', 'crpe-11'],
        enonce: r`Une enseignante propose le script suivant. L'instruction « s'orienter à 90 » tourne le lutin vers la droite de l'écran.
${scratch(`
quand drapeau cliqué
effacer tout
stylo en position d'écriture
s'orienter à (90)
mettre longueur à (20)
répéter 4 fois
    avancer de (longueur) pas
    tourner à gauche de 90 degrés
    avancer de (longueur) pas
    tourner à droite de 90 degrés
    ajouter (10) à longueur
`)}
**1.** Représenter la figure tracée par le lutin, en prenant $1$ cm pour $20$ pas.

**2. a)** Quelle est la longueur totale du tracé, en pas ?

**b)** Quelle est la distance en ligne droite entre le point de départ et le point d'arrivée, arrondie au pas ?`,
        corrige: r`**1.** La variable longueur vaut successivement $20$, $30$, $40$ et $50$. À chaque passage dans la boucle, le lutin avance vers la droite, puis monte de la même longueur. Il trace un escalier de quatre marches de plus en plus grandes. Sur la feuille, les marches mesurent $1$ cm, $1{,}5$ cm, $2$ cm et $2{,}5$ cm. Les nombres de la figure sont en pas.
${FIG_ESCALIER}
**2. a)** Chaque longueur est parcourue deux fois, une fois à l'horizontale et une fois à la verticale :
$$2 \times (20 + 30 + 40 + 50) = 280.$$
La longueur totale du tracé est de **280 pas**.

**b)** Entre le départ et l'arrivée, le lutin s'est déplacé de $140$ pas vers la droite et de $140$ pas vers le haut. La distance cherchée est l'hypoténuse d'un triangle rectangle dont les deux autres côtés mesurent $140$ pas. D'après le théorème de Pythagore,
$$d = \sqrt{140^2 + 140^2} = \sqrt{39\,200} \approx 198.$$
La distance est d'environ **198 pas**.`,
        bareme: ['Question 1 : 0,5 point', 'Question 2 : 0,5 point'],
        conseils: r`Dresser un tableau des valeurs de la variable, un passage par ligne. Ici, « ajouter 10 » se fait à la fin du passage : la première marche mesure donc 20 pas, et non 30.`
      }
    ]
  });

  // =========================================================================
  // BAC+3, SUJET 2
  // =========================================================================
  window.MATHS_SUJETS.push({
    id: 'crpe-bac3-2',
    level: 'crpe',
    concours: 'CRPE, concours externe bac+3', epreuve: 'Partie mathématiques de la première épreuve écrite',
    titre: 'Sujet 2 : contrats d’électricité, jeu de jetons, construction, recette de pain',
    duree: '2 h', points: 10, calculatrice: true,
    titreTag: 'CRPE bac+3 : sujet corrigé de maths, fonctions, hasard',
    description: 'Sujet original de maths pour le CRPE bac+3 : fonctions affines, probabilités, construction, vrai ou faux et proportionnalité. Corrigé et barème.',
    intro: r`Cinq exercices indépendants au format du concours externe bac+3, sur le programme de cycle 4. Ils font travailler la lecture graphique, les expériences à deux épreuves, la construction à la règle et au compas et la proportionnalité.`,
    chapitres: ['crpe-01', 'crpe-02', 'crpe-05', 'crpe-06', 'crpe-07', 'crpe-08', 'crpe-09', 'crpe-10', 'crpe-11'],
    parties: [
      {
        titre: 'Exercice 1 : choisir un contrat d’électricité', points: 2.5, duree: '30 min', chapitres: ['crpe-05', 'crpe-06'],
        enonce: r`Une famille compare deux contrats d'électricité. L'énergie consommée se mesure en kilowattheures (kWh).

• **Contrat A** : un abonnement de $8$ € par mois, puis $0{,}25$ € par kWh.
• **Contrat B** : un abonnement de $20$ € par mois, puis $0{,}19$ € par kWh.

On note $x$ la consommation d'un mois, en kWh, $f(x)$ le coût mensuel avec le contrat A et $g(x)$ le coût mensuel avec le contrat B, en euros. Le graphique représente les fonctions $f$ et $g$.
${FIG_TARIFS}
**1.** Calculer le coût d'un mois où la famille consomme $150$ kWh, avec chaque contrat.

**2.** Exprimer $f(x)$ et $g(x)$ en fonction de $x$. Quelle est la nature de ces deux fonctions ? Le coût est-il proportionnel à la consommation ?

**3.** Par lecture graphique, donner la consommation correspondant à une facture de $70$ € avec le contrat A. Vérifier par un calcul.

**4.** Déterminer par le calcul à partir de quelle consommation le contrat B est le moins cher.

**5.** En hiver, la famille utilise un radiateur de $1\,500$ W pendant $4$ heures chaque jour. Le reste de sa consommation est de $130$ kWh par mois. On rappelle que l'énergie, en kWh, est le produit de la puissance, en kW, par la durée, en heures.

**a)** Calculer l'énergie consommée par le radiateur en un mois de $30$ jours.

**b)** Quel contrat est le plus intéressant pour ce mois d'hiver ? Quelle est l'économie ?`,
        corrige: r`**1.** Contrat A : $8 + 0{,}25 \times 150 = 8 + 37{,}50 = 45{,}50$ €.

Contrat B : $20 + 0{,}19 \times 150 = 20 + 28{,}50 = 48{,}50$ €.

**2.** Pour $x$ kWh, on ajoute l'abonnement au prix de l'énergie :
$$f(x) = 0{,}25x + 8$$
$$g(x) = 0{,}19x + 20.$$
Ces deux fonctions sont **affines**. Aucune n'est linéaire, car $f(0) = 8$ et $g(0) = 20$ ne sont pas nuls : le coût n'est donc **pas proportionnel** à la consommation. Sur le graphique, les droites ne passent pas par l'origine.

**3.** On part de $70$ sur l'axe des ordonnées, on rejoint la droite A, puis on descend jusqu'à l'axe des abscisses. On lit environ $250$ kWh.

Par le calcul : $0{,}25x + 8 = 70$ donne $0{,}25x = 62$, donc $x = 62 \div 0{,}25 = 248$. La valeur exacte est **248 kWh**, ce qui est cohérent avec la lecture.

**4.** Le contrat B est moins cher lorsque $g(x) < f(x)$ :
$$0{,}19x + 20 < 0{,}25x + 8$$
$$12 < 0{,}06x$$
$$x > \frac{12}{0{,}06} = 200.$$
Le contrat B est le moins cher **au-delà de 200 kWh** par mois. Pour $200$ kWh exactement, les deux contrats coûtent $58$ €.

:::methode Autre méthode, sans inéquation
L'abonnement B coûte $12$ € de plus. Chaque kWh coûte $0{,}06$ € de moins. Il faut $12 \div 0{,}06 = 200$ kWh pour compenser la différence d'abonnement.
:::

**5. a)** La puissance du radiateur est $1\,500$ W, soit $1{,}5$ kW. En un mois, il fonctionne $30 \times 4 = 120$ h. L'énergie consommée est $1{,}5 \times 120 = 180$, soit **180 kWh**.

**b)** La consommation du mois est $130 + 180 = 310$ kWh. Elle dépasse $200$ kWh : le **contrat B** est le plus intéressant.

On calcule $f(310) = 0{,}25 \times 310 + 8 = 85{,}50$ et $g(310) = 0{,}19 \times 310 + 20 = 78{,}90$. L'économie est de $85{,}50 - 78{,}90 = 6{,}60$, soit **6,60 €**.`,
        bareme: ['Question 1 : 0,5 point', 'Question 2 : 0,5 point', 'Question 3 : 0,5 point', 'Question 4 : 0,5 point', 'Question 5 : 0,5 point'],
        conseils: r`Une lecture graphique donne une valeur approchée : écrire « environ ». À la question 5, l'erreur attendue est d'oublier de convertir les watts en kilowatts.`
      },
      {
        titre: 'Exercice 2 : le jeu de jetons de la kermesse', points: 2, duree: '20 min', chapitres: ['crpe-07'],
        enonce: r`À la kermesse, un sac opaque contient $3$ jetons rouges et $2$ jetons bleus, indiscernables au toucher. Le joueur tire un jeton au hasard, note sa couleur, le remet dans le sac, puis tire un second jeton. Il gagne un lot s'il a obtenu deux jetons bleus.

Les probabilités seront données sous forme de fractions irréductibles.

**1.** Montrer que la probabilité de gagner un lot est $\dfrac{4}{25}$.

**2.** Est-il plus probable d'obtenir deux jetons de la même couleur ou deux jetons de couleurs différentes ? Justifier.

**3.** Une partie coûte $1$ € au joueur. Un lot coûte $5$ € à l'école. Combien de lots l'école peut-elle s'attendre à donner pour $300$ parties ? Quel bénéfice peut-elle alors espérer ?

**4.** Le jour de la kermesse, $57$ des $300$ parties ont été gagnantes. Calculer la fréquence des parties gagnantes. Un parent en déduit que le sac ne contenait pas $3$ jetons rouges et $2$ jetons bleus. Que peut-on lui répondre ?`,
        corrige: r`**1.** On numérote les jetons pour les distinguer : R1, R2, R3, B1, B2. Le premier jeton est remis dans le sac : chaque tirage a $5$ issues équiprobables. L'expérience complète a donc $5 \times 5 = 25$ issues équiprobables.

Il y a $2 \times 2 = 4$ issues avec deux jetons bleus : (B1, B1), (B1, B2), (B2, B1) et (B2, B2). La probabilité de gagner est bien $\dfrac{4}{25}$.

:::remarque Avec un arbre
À chaque tirage, la probabilité d'obtenir un jeton bleu est $\dfrac{2}{5}$. En multipliant le long du chemin « bleu, bleu », on trouve $\dfrac{2}{5} \times \dfrac{2}{5} = \dfrac{4}{25}$.
:::

**2.** Il y a $3 \times 3 = 9$ issues avec deux jetons rouges et $4$ avec deux jetons bleus. La probabilité d'obtenir deux jetons de la même couleur est
$$\frac{9 + 4}{25} = \frac{13}{25}.$$
« Obtenir deux couleurs différentes » est l'événement contraire : sa probabilité est $1 - \dfrac{13}{25} = \dfrac{12}{25}$.

Comme $\dfrac{13}{25} > \dfrac{12}{25}$, il est **plus probable d'obtenir deux jetons de la même couleur**.

**3.** Sur un grand nombre de parties, la fréquence des parties gagnantes est en général proche de la probabilité. Pour $300$ parties, on peut s'attendre à environ
$$300 \times \frac{4}{25} = 48 \text{ lots.}$$
La recette est $300 \times 1 = 300$ € et les lots coûtent $48 \times 5 = 240$ €. L'école peut espérer un bénéfice d'environ **60 €**.

**4.** La fréquence des parties gagnantes est $\dfrac{57}{300} = 0{,}19$, soit $19\,\%$.

La probabilité est $\dfrac{4}{25} = 0{,}16$, soit $16\,\%$.

Cet écart de trois points ne **prouve pas** que le contenu du sac était différent. La fréquence observée varie d'une série de parties à l'autre : c'est la fluctuation d'échantillonnage. Elle se rapproche en général de la probabilité quand le nombre de parties augmente, mais elle lui est rarement égale. Il est donc prudent de prévoir plus de $48$ lots.`,
        bareme: ['Question 1 : 0,5 point, avec l’argument d’équiprobabilité', 'Question 2 : 0,5 point', 'Question 3 : 0,5 point', 'Question 4 : 0,5 point'],
        conseils: r`Compter seulement trois issues (deux rouges, deux bleus, une couleur de chaque) conduit à des probabilités fausses, car elles ne sont pas équiprobables. Numéroter les jetons lève la difficulté.`
      },
      {
        titre: 'Exercice 3 : une construction et ses propriétés', points: 2, duree: '30 min', chapitres: ['crpe-08', 'crpe-09', 'crpe-10'],
        enonce: r`**1.** Construire à la règle et au compas un triangle $ABC$ tel que $AB = 6$ cm, $AC = 4{,}5$ cm et $BC = 7{,}5$ cm. Laisser les traits de construction. Démontrer que ce triangle est rectangle en $A$.

**2.** On note $M$ le milieu de $[BC]$ et $D$ le symétrique de $A$ par rapport à $M$. Placer ces points. Démontrer que $ABDC$ est un rectangle.

**3.** En déduire la longueur $AM$.

**4.** La hauteur issue de $A$ coupe $[BC]$ en $H$.

**a)** Calculer l'aire du triangle $ABC$ et en déduire que $AH = 3{,}6$ cm.

**b)** Un élève pense que le triangle $ABM$ a une aire plus grande que celle du triangle $ACM$, « parce que $[AB]$ est plus long que $[AC]$ ». A-t-il raison ? Justifier.`,
        corrige: r`**1.** On trace le segment $[BC]$ de $7{,}5$ cm. On trace un arc de cercle de centre $B$ et de rayon $6$ cm, puis un arc de cercle de centre $C$ et de rayon $4{,}5$ cm. Le point $A$ est une intersection des deux arcs.

Le plus grand côté est $[BC]$. On compare :

• $BC^2 = 7{,}5^2 = 56{,}25$ ;
• $AB^2 + AC^2 = 6^2 + 4{,}5^2 = 36 + 20{,}25 = 56{,}25$.

Donc $BC^2 = AB^2 + AC^2$. D'après la réciproque du théorème de Pythagore, le triangle $ABC$ est **rectangle en** $A$.
${FIG_TRIANGLE}
**2.** On place $M$ sur $[BC]$ à $3{,}75$ cm de $B$. On prolonge $[AM]$ au-delà de $M$ et on y reporte la longueur $AM$ au compas : on obtient $D$.

$M$ est le milieu de $[BC]$ par définition, et le milieu de $[AD]$ car $D$ est le symétrique de $A$ par rapport à $M$. Les diagonales $[AD]$ et $[BC]$ du quadrilatère $ABDC$ ont le même milieu : $ABDC$ est un parallélogramme. De plus, l'angle $\widehat{BAC}$ est droit. Un parallélogramme qui a un angle droit est un rectangle : $ABDC$ est un **rectangle**.

**3.** Les diagonales d'un rectangle ont la même longueur, donc $AD = BC = 7{,}5$ cm. Comme $M$ est le milieu de $[AD]$,
$$AM = \frac{7{,}5}{2} = 3{,}75 \text{ cm}.$$
On retrouve une propriété connue : dans un triangle rectangle, le milieu de l'hypoténuse est à égale distance des trois sommets.

**4. a)** Avec les côtés de l'angle droit, l'aire du triangle $ABC$ est
$$\frac{AB \times AC}{2} = \frac{6 \times 4{,}5}{2} = 13{,}5 \text{ cm}^2.$$
Avec la base $[BC]$ et la hauteur $[AH]$, cette même aire est $\dfrac{7{,}5 \times AH}{2}$. On en déduit $7{,}5 \times AH = 27$, donc
$$AH = \frac{27}{7{,}5} = 3{,}6 \text{ cm}.$$

**b)** L'élève a **tort**. On prend $[BM]$ et $[CM]$ comme bases : elles ont la même longueur, $3{,}75$ cm. La hauteur correspondante est $AH = 3{,}6$ cm dans les deux triangles. Les deux aires sont donc égales :
$$\frac{3{,}75 \times 3{,}6}{2} = 6{,}75 \text{ cm}^2.$$
Une médiane partage un triangle en deux triangles de même aire, même si leurs périmètres sont différents.`,
        bareme: ['Question 1 : 0,5 point, dont la moitié pour la construction', 'Question 2 : 0,5 point', 'Question 3 : 0,5 point', 'Question 4 : 0,5 point'],
        conseils: r`À la question 1, calculer séparément les deux membres avant de conclure : écrire l'égalité dès le départ, c'est supposer ce que l'on veut démontrer. Respecter aussi l'ordre des lettres : le rectangle est $ABDC$, et non $ABCD$.`
      },
      {
        titre: 'Exercice 4 : vrai ou faux', points: 2, duree: '20 min', chapitres: ['crpe-01', 'crpe-02', 'crpe-05', 'crpe-11'],
        enonce: r`${VF}

**1.** « Il y a $23\,450$ centaines dans le nombre $2\,345\,067$. »

**2.** « Il n'existe aucune fraction strictement comprise entre $\dfrac{3}{7}$ et $\dfrac{4}{7}$. »

**3.** « Une automobiliste fait un trajet à $60$ km/h de moyenne. Elle revient par la même route à $40$ km/h de moyenne. Sa vitesse moyenne sur l'aller-retour est de $50$ km/h. »

**4.** « Le script ci-dessous fait dire $64$ au lutin. »
${scratch(`
quand drapeau cliqué
mettre n à (1)
répéter 6 fois
    mettre n à (2 * n)
dire (n)
`)}`,
        corrige: r`**1. Vrai.** On cherche combien de paquets de cent contient ce nombre :
$$2\,345\,067 = 23\,450 \times 100 + 67.$$
Le nombre de centaines est $23\,450$. Il ne faut pas le confondre avec le **chiffre** des centaines, qui est $0$.

**2. Faux.** On écrit les deux fractions avec le dénominateur $14$ : $\dfrac{3}{7} = \dfrac{6}{14}$ et $\dfrac{4}{7} = \dfrac{8}{14}$. Or
$$\frac{6}{14} < \frac{7}{14} < \frac{8}{14}.$$
La fraction $\dfrac{7}{14}$, égale à $\dfrac{1}{2}$, est donc strictement comprise entre les deux. Entre deux fractions différentes, on peut toujours en trouver une autre.

**3. Faux.** On note $d$ la longueur du trajet, en kilomètres. L'aller dure $\dfrac{d}{60}$ heure et le retour $\dfrac{d}{40}$ heure. La durée totale, en heures, est
$$\frac{d}{60} + \frac{d}{40} = \frac{2d}{120} + \frac{3d}{120} = \frac{5d}{120} = \frac{d}{24}.$$
La distance totale est $2d$. La vitesse moyenne est $2d \div \dfrac{d}{24} = 2 \times 24 = 48$ km/h.

Un exemple suffit aussi pour montrer que l'affirmation est fausse. Pour $120$ km, l'aller dure $2$ h et le retour $3$ h, soit $240$ km en $5$ h, et $240 \div 5 = 48$ km/h. L'automobiliste roule plus longtemps à $40$ km/h : cette vitesse compte davantage.

**4. Vrai.** La variable n vaut $1$ au départ. À chaque passage dans la boucle, elle est multipliée par $2$. Elle vaut successivement $2$, $4$, $8$, $16$, $32$ et $64$. Après six passages, le lutin dit $2^6$, c'est-à-dire $64$.`,
        bareme: ['Chaque affirmation : 0,5 point, seulement si la justification est correcte'],
        conseils: r`Nombre de centaines et chiffre des centaines sont deux notions à distinguer nettement, à l'écrit comme en classe. On ne calcule jamais une vitesse moyenne en faisant sans réfléchir la moyenne des vitesses.`
      },
      {
        titre: 'Exercice 5 : le pain de la classe', points: 1.5, duree: '15 min', chapitres: ['crpe-05', 'crpe-08'],
        enonce: r`Une classe prépare du pain avec un boulanger. Pour $1$ kg de farine, il utilise $650$ g d'eau, $20$ g de sel et $8$ g de levure. La classe dispose de $2{,}5$ kg de farine.

**1.** Quelle masse totale de pâte obtient-on avec $2{,}5$ kg de farine ?

**2.** La pâte est partagée en pâtons de $350$ g. Combien de pâtons entiers peut-on former ? À la cuisson, un pâton perd $18\,\%$ de sa masse. Combien pèse un pain cuit ?

**3.** Le boulanger appelle « taux d'hydratation » le quotient de la masse d'eau par la masse de farine, exprimé en pourcentage. Quel est le taux de cette recette ? Quelle masse d'eau faut-il ajouter à la pâte de la question 1 pour atteindre $70\,\%$ ? Peut-on alors former un pâton de plus ?`,
        corrige: r`**1.** Pour $1$ kg de farine, la masse de pâte est $1\,000 + 650 + 20 + 8 = 1\,678$ g. La masse de pâte est proportionnelle à la masse de farine. Pour $2{,}5$ kg, on obtient
$$2{,}5 \times 1\,678 = 4\,195 \text{ g}, \quad \text{soit } 4{,}195 \text{ kg}.$$

**2.** On effectue la division euclidienne de $4\,195$ par $350$ : $4\,195 = 11 \times 350 + 345$. On peut former **11 pâtons**, et il reste $345$ g de pâte.

Perdre $18\,\%$ de sa masse, c'est en garder $82\,\%$. Or $0{,}82 \times 350 = 287$ : un pain cuit pèse **287 g**.

**3.** Pour $1$ kg de farine, il y a $650$ g d'eau : $\dfrac{650}{1\,000} = 0{,}65$. Le taux d'hydratation est de **65 %**.

Avec $2{,}5$ kg de farine, la recette utilise $0{,}65 \times 2\,500 = 1\,625$ g d'eau. Pour atteindre $70\,\%$, il en faut $0{,}70 \times 2\,500 = 1\,750$ g. Comme $1\,750 - 1\,625 = 125$, il faut ajouter **125 g d'eau**.

La masse de pâte devient $4\,195 + 125 = 4\,320$ g. Or $12 \times 350 = 4\,200$, et $4\,200 \leq 4\,320$ : **oui**, on peut former un douzième pâton.`,
        bareme: ['Question 1 : 0,5 point', 'Question 2 : 0,5 point', 'Question 3 : 0,5 point'],
        conseils: r`Le quotient $4\,195 \div 350$ vaut environ $11{,}99$ : l'arrondir à $12$ est une erreur. On cherche un nombre de pâtons entiers, donc on prend le quotient de la division euclidienne.`
      }
    ]
  });

  // =========================================================================
  // BAC+3, SUJET 3
  // =========================================================================
  const CALENDRIER = (() => {
    const l = [];
    for (let d = 1; d <= 31; d += 7) l.push('| ' + [0, 1, 2, 3, 4, 5, 6].map((i) => (d + i <= 31 ? `$${d + i}$` : ' ')).join(' | ') + ' |');
    return '| L | M | M | J | V | S | D |\n|' + ':---:|'.repeat(7) + '\n' + l.join('\n');
  })();
  window.MATHS_SUJETS.push({
    id: 'crpe-bac3-3',
    level: 'crpe',
    concours: 'CRPE, concours externe bac+3', epreuve: 'Partie mathématiques de la première épreuve écrite',
    titre: 'Sujet 3 : QCM, citerne d’eau, plants de haricots, calendrier, rivière',
    duree: '2 h', points: 10, calculatrice: true,
    titreTag: 'CRPE bac+3 : sujet corrigé de maths, volumes et preuve',
    description: 'Sujet original de maths pour le CRPE bac+3 : QCM, volumes et débits, statistiques au tableur, preuve par le calcul littéral, Thalès. Corrigé et barème.',
    intro: r`Cinq exercices indépendants au format du concours externe bac+3, sur le programme de cycle 4. Ils font travailler les grandeurs et mesures, les statistiques avec un tableur, la preuve d'une conjecture et les homothéties.`,
    chapitres: ['crpe-01', 'crpe-03', 'crpe-04', 'crpe-05', 'crpe-06', 'crpe-07', 'crpe-08', 'crpe-09', 'crpe-10'],
    parties: [
      {
        titre: 'Exercice 1 : questionnaire à choix multiples', points: 2, duree: '15 min', chapitres: ['crpe-03', 'crpe-06', 'crpe-08'],
        enonce: r`Pour chaque question, une seule des quatre réponses est exacte. Indiquer sur la copie le numéro de la question et la lettre choisie. Aucune justification n'est demandée.

**1.** Le nombre $-3^2 + 2 \times (-4)^2$ est égal à :

• réponse A : $41$ ;
• réponse B : $23$ ;
• réponse C : $55$ ;
• réponse D : $-41$.

**2.** Une durée de $2{,}4$ h est égale à :

• réponse A : $2$ h $40$ min ;
• réponse B : $2$ h $04$ min ;
• réponse C : $2$ h $24$ min ;
• réponse D : $2$ h $14$ min.

**3.** Dans la feuille de calcul ci-dessous, on saisit la formule ${f('=A1+2*$B$1')} dans la cellule C1, puis on l'étire vers le bas jusqu'en C2.

| | A | B | C |
|:---:|:---:|:---:|:---:|
| **1** | $5$ | $8$ | |
| **2** | $3$ | $4$ | |

Le nombre affiché dans la cellule C2 est :

• réponse A : $19$ ;
• réponse B : $11$ ;
• réponse C : $21$ ;
• réponse D : $13$.

**4.** Un cylindre a un volume de $54$ cm³. Un cône a le même disque de base et la même hauteur. Le volume du cône est :

• réponse A : $27$ cm³ ;
• réponse B : $162$ cm³ ;
• réponse C : $36$ cm³ ;
• réponse D : $18$ cm³.`,
        corrige: r`Les explications ne sont pas demandées sur la copie : elles sont là pour comprendre.

**1. Réponse B.** Les puissances sont prioritaires. $-3^2$ est l'opposé de $3^2$, soit $-9$ ; $(-4)^2 = 16$. Donc $-9 + 2 \times 16 = -9 + 32 = 23$.

La réponse $41$ vient de la confusion entre $-3^2$ et $(-3)^2$.

**2. Réponse C.** $0{,}4$ h, c'est $0{,}4 \times 60 = 24$ min. Donc $2{,}4$ h, c'est $2$ h $24$ min.

La réponse « $2$ h $40$ min » lit la partie décimale comme un nombre de minutes.

**3. Réponse A.** En étirant la formule d'une ligne vers le bas, A1 devient A2, mais la référence écrite avec des signes dollar ne change pas. La cellule C2 contient ${f('=A2+2*$B$1')}, soit $3 + 2 \times 8 = 19$.

**4. Réponse D.** Le volume d'un cône est le tiers de celui du cylindre de même base et de même hauteur : $54 \div 3 = 18$ cm³.`,
        bareme: ['Chaque question : 0,5 point, sans justification'],
        conseils: r`Un QCM se traite vite, mais avec un calcul au brouillon : les réponses fausses correspondent à des erreurs courantes. Répondre à toutes les questions si l'énoncé n'annonce aucun retrait de points.`
      },
      {
        titre: 'Exercice 2 : arroser le potager avec l’eau de pluie', points: 2.5, duree: '30 min', chapitres: ['crpe-05', 'crpe-08'],
        enonce: r`Une école installe une citerne pour récupérer l'eau de pluie. L'intérieur de la citerne est un cylindre vertical de diamètre $1{,}20$ m et de hauteur $1{,}50$ m. On rappelle que $1$ m³ $= 1\,000$ L.

**1.** Montrer que la citerne peut contenir environ $1\,696$ L.

**2.** L'eau est recueillie sur un toit. La surface au sol couverte par ce toit a une aire de $45$ m². Il tombe $12$ mm de pluie en une nuit, et $90\,\%$ de l'eau tombée sur le toit arrive dans la citerne.

**a)** Montrer que la citerne reçoit $486$ L d'eau.

**b)** La citerne était presque vide. De quelle hauteur le niveau de l'eau monte-t-il ? Arrondir au centimètre.

**3.** La citerne est maintenant pleine. On ouvre un robinet dont le débit, supposé constant, est de $8$ L par minute. Au bout de combien de temps la citerne est-elle vide ? Répondre en heures et minutes, à la minute près.

**4.** Le potager est un rectangle de $6{,}5$ m sur $4$ m. En été, il faut $4$ L d'eau par mètre carré et par jour. Pendant combien de jours entiers une citerne pleine suffit-elle, s'il ne pleut pas ?

**5.** Une élève propose une citerne dont toutes les dimensions sont multipliées par $1{,}5$, « pour avoir une fois et demie plus d'eau ». A-t-elle raison ? Quel serait le volume, en mètres cubes, arrondi au dixième ?`,
        corrige: r`**1.** Le rayon de la citerne est $1{,}20 \div 2 = 0{,}60$ m. Son volume est
$$\pi \times 0{,}60^2 \times 1{,}50 = 0{,}54\pi \approx 1{,}696 \text{ m}^3.$$
Comme $1$ m³ $= 1\,000$ L, la citerne contient environ **1 696 L**.

**2. a)** On convertit : $12$ mm $= 0{,}012$ m. Le volume de pluie tombé sur le toit est $45 \times 0{,}012 = 0{,}54$ m³, soit $540$ L. La citerne en reçoit $90\,\%$ : $0{,}9 \times 540 = 486$, soit **486 L**.

**b)** $486$ L $= 0{,}486$ m³. L'aire du disque de base est $\pi \times 0{,}60^2 = 0{,}36\pi$ m². On note $h$ la hauteur d'eau ajoutée, en mètres : $0{,}36\pi \times h = 0{,}486$, donc
$$h = \frac{0{,}486}{0{,}36\pi} \approx 0{,}43.$$
Le niveau monte d'environ **43 cm**.

**3.** La durée de vidange est $1\,696 \div 8 = 212$ min. Or $212 = 3 \times 60 + 32$. La citerne est vide au bout d'environ **3 h 32 min**.

**4.** L'aire du potager est $6{,}5 \times 4 = 26$ m². Il faut chaque jour $26 \times 4 = 104$ L d'eau. Or $1\,696 \div 104 \approx 16{,}3$. Une citerne pleine suffit pour **16 jours entiers**.

**5.** Elle a **tort**. Si toutes les longueurs sont multipliées par $1{,}5$, les volumes sont multipliés par $1{,}5^3 = 3{,}375$. La nouvelle citerne contiendrait plus de trois fois plus d'eau :
$$3{,}375 \times 1{,}696 \approx 5{,}7 \text{ m}^3.$$
Pour obtenir une fois et demie le volume, il suffit de multiplier la hauteur seule par $1{,}5$, sans changer le diamètre.`,
        bareme: ['Question 1 : 0,5 point', 'Question 2 : 0,5 point', 'Question 3 : 0,5 point', 'Question 4 : 0,5 point', 'Question 5 : 0,5 point'],
        conseils: r`Trois pièges : prendre le diamètre pour le rayon, mélanger millimètres et mètres, lire $3{,}53$ h comme $3$ h $53$ min. Un résultat utile à retenir : $1$ mm de pluie correspond à $1$ L par mètre carré.`
      },
      {
        titre: 'Exercice 3 : la croissance des haricots', points: 2, duree: '25 min', chapitres: ['crpe-07'],
        enonce: r`Une classe a fait pousser $30$ plants de haricot près d'une fenêtre. Au bout de deux semaines, les élèves les mesurent et préparent la feuille de calcul suivante.

| | A | B | C | D | E | F | G |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| **1** | Taille (cm) | $8$ | $9$ | $10$ | $11$ | $12$ | $13$ |
| **2** | Effectif | $2$ | $3$ | $6$ | $8$ | $7$ | $4$ |
| **3** | Produit | | | | | | |

**1.** On veut calculer la taille moyenne des plants. Quelle formule peut-on saisir dans la cellule B3, puis étirer vers la droite ? Quelle formule, utilisant les lignes $2$ et $3$, donne ensuite la moyenne ?

**2.** Calculer la taille moyenne des $30$ plants.

**3.** Déterminer la médiane et l'étendue de cette série. Interpréter la médiane par une phrase.

**4.** Une autre classe a obtenu $24$ plants dans une pièce plus froide. Leur taille moyenne est de $8{,}5$ cm. Calculer la taille moyenne des $54$ plants, arrondie au dixième. Pourquoi n'est-ce pas la moyenne des deux moyennes ?`,
        corrige: r`**1.** Dans B3, on saisit ${f('=B1*B2')}, qui devient ${f('=C1*C2')} dans C3, et ainsi de suite jusqu'en G3. La moyenne s'obtient ensuite par la formule ${f('=SOMME(B3:G3)/SOMME(B2:G2)')}.

**2.** On calcule la moyenne pondérée par les effectifs. La somme des tailles, en centimètres, est
$$\begin{aligned} &2 \times 8 + 3 \times 9 + 6 \times 10 \\ &+ 8 \times 11 + 7 \times 12 + 4 \times 13 = 327. \end{aligned}$$
L'effectif total est $30$. La moyenne est $\dfrac{327}{30} = 10{,}9$. Les plants mesurent en moyenne **10,9 cm**.

**3.** L'effectif total $30$ est pair : la médiane est la demi-somme de la quinzième et de la seizième valeur, rangées dans l'ordre croissant. On cumule les effectifs : $2$, puis $5$, puis $11$, puis $19$. De la douzième à la dix-neuvième, toutes les valeurs sont égales à $11$. La médiane est donc **11 cm**.

Interprétation : au moins la moitié des plants mesurent $11$ cm ou moins, et au moins la moitié mesurent $11$ cm ou plus.

L'étendue est $13 - 8 = 5$, soit **5 cm**.

**4.** La somme des tailles des $24$ autres plants est $24 \times 8{,}5 = 204$ cm. La somme des tailles des $54$ plants est $327 + 204 = 531$ cm. La moyenne est $\dfrac{531}{54} \approx 9{,}83$, soit environ **9,8 cm**.

La moyenne des deux moyennes serait $(10{,}9 + 8{,}5) \div 2 = 9{,}7$ cm. Elle donne la même importance aux deux groupes, alors que leurs effectifs sont différents. Le premier groupe est plus nombreux : il doit compter davantage, ce qui rapproche la moyenne de $10{,}9$ cm.`,
        bareme: ['Question 1 : 0,5 point', 'Question 2 : 0,5 point', 'Question 3 : 0,5 point', 'Question 4 : 0,5 point'],
        conseils: r`Les erreurs fréquentes : diviser par le nombre de tailles différentes ($6$) au lieu de l'effectif total, et chercher la médiane au milieu du tableau sans tenir compte des effectifs.`
      },
      {
        titre: 'Exercice 4 : des carrés dans un calendrier', points: 2, duree: '25 min', chapitres: ['crpe-01', 'crpe-04'],
        enonce: r`Voici le calendrier d'un mois de $31$ jours qui commence un lundi.

${CALENDRIER}

On choisit un carré de quatre nombres voisins, par exemple $9$, $10$, $16$ et $17$. On multiplie entre eux les deux nombres de chaque diagonale, puis on calcule la différence : $10 \times 16 - 9 \times 17$.

**1.** Calculer cette différence. Faire le même calcul avec un autre carré du calendrier. Quelle conjecture peut-on formuler ?

**2.** On note $n$ le plus petit nombre du carré. Exprimer les trois autres nombres en fonction de $n$, puis démontrer la conjecture.

**3.** La somme des quatre nombres d'un carré est $84$. Quels sont ces nombres ?

**4.** Existe-t-il un carré dont la somme des quatre nombres est $70$ ? Justifier.`,
        corrige: r`**1.** $10 \times 16 - 9 \times 17 = 160 - 153 = 7$.

Avec le carré $4$, $5$, $11$ et $12$ : $5 \times 11 - 4 \times 12 = 55 - 48 = 7$.

On conjecture que la différence est **toujours égale à 7**.

**2.** Le nombre à droite de $n$ est $n + 1$. Le nombre en dessous de $n$ est celui de la semaine suivante, $n + 7$. Le quatrième nombre est $n + 8$.

Les deux diagonales donnent les produits $(n + 1)(n + 7)$ et $n(n + 8)$. On développe :
$$\begin{aligned} (n + 1)(n + 7) &= n^2 + 7n + n + 7 \\ &= n^2 + 8n + 7 \end{aligned}$$
$$n(n + 8) = n^2 + 8n$$
La différence est $(n^2 + 8n + 7) - (n^2 + 8n) = 7$. Elle ne dépend pas de $n$ : la conjecture est **démontrée** pour tous les carrés du calendrier.

**3.** La somme des quatre nombres est
$$\begin{aligned} &n + (n + 1) + (n + 7) + (n + 8) \\ &= 4n + 16. \end{aligned}$$
On résout $4n + 16 = 84$ : $4n = 68$, donc $n = 17$. Les quatre nombres sont **17, 18, 24 et 25**. Ils forment bien un carré du calendrier, et $17 + 18 + 24 + 25 = 84$.

:::methode Autre méthode, sans équation
Chaque diagonale du carré a la même somme : $n + (n + 8) = (n + 1) + (n + 7)$. Cette somme est donc $84 \div 2 = 42$. On cherche deux nombres de somme $42$ et d'écart $8$ : ce sont $17$ et $25$. Les deux autres sont $18$ et $24$.
:::

**4.** On devrait avoir $4n + 16 = 70$, soit $4n = 54$ et $n = 13{,}5$. Ce n'est pas un nombre entier : il n'existe **aucun carré** dont la somme est $70$.

Autre argument : $4n + 16 = 4(n + 4)$, donc la somme est toujours un multiple de $4$. Or $70$ n'est pas un multiple de $4$.`,
        bareme: ['Question 1 : 0,5 point', 'Question 2 : 0,5 point', 'Question 3 : 0,5 point', 'Question 4 : 0,5 point'],
        conseils: r`Des exemples, même nombreux, ne démontrent pas la conjecture : c'est le calcul littéral qui la prouve. À la question 3, vérifier que le carré trouvé existe bien dans le calendrier.`
      },
      {
        titre: 'Exercice 5 : mesurer la largeur d’une rivière', points: 1.5, duree: '20 min', chapitres: ['crpe-09', 'crpe-10'],
        enonce: r`Lors d'une classe de découverte, des élèves veulent estimer la largeur $AB$ d'une rivière sans la traverser. Le point $A$ est un arbre de la rive opposée. Les élèves plantent des piquets en $B$, $O$, $D$ et $E$, comme sur la vue de dessus ci-dessous. Les points $B$, $O$ et $D$ sont alignés, ainsi que les points $A$, $O$ et $E$. Les angles $\widehat{ABO}$ et $\widehat{ODE}$ sont droits.
${FIG_RIVIERE}
**1.** Démontrer que les droites $(AB)$ et $(DE)$ sont parallèles.

**2.** Calculer la largeur $AB$ de la rivière.

**3.** Le triangle $OBA$ est l'image du triangle $ODE$ par une homothétie de centre $O$.

**a)** Donner le rapport de cette homothétie.

**b)** Par quel nombre faut-il multiplier l'aire du triangle $ODE$ pour obtenir celle du triangle $OBA$ ? Vérifier en calculant les deux aires.`,
        corrige: r`**1.** Les points $B$, $O$ et $D$ sont alignés. La droite $(AB)$ est perpendiculaire à la droite $(BD)$, car l'angle $\widehat{ABO}$ est droit. La droite $(DE)$ est aussi perpendiculaire à la droite $(BD)$, car l'angle $\widehat{ODE}$ est droit. Deux droites perpendiculaires à une même droite sont parallèles : $(AB)$ et $(DE)$ sont **parallèles**.

**2.** Les droites $(BD)$ et $(AE)$ se coupent en $O$, et les droites $(AB)$ et $(DE)$ sont parallèles. D'après le théorème de Thalès,
$$\frac{OB}{OD} = \frac{OA}{OE} = \frac{AB}{DE}, \quad \text{donc} \quad \frac{24}{6} = \frac{AB}{4{,}5}.$$
On obtient $AB = 4 \times 4{,}5 = 18$. La rivière mesure **18 m** de large.

**3. a)** Le point $B$ est l'image de $D$. Or $OB = 4 \times OD$, et les points $B$ et $D$ sont de part et d'autre de $O$. Le rapport de l'homothétie est donc négatif : il vaut **−4**.

**b)** Dans une homothétie de rapport $k$, les aires sont multipliées par $k^2$. Ici, l'aire est multipliée par $(-4)^2$, c'est-à-dire par **16**.

Vérification :

• aire de $ODE$ : $\dfrac{6 \times 4{,}5}{2} = 13{,}5$ m² ;
• aire de $OBA$ : $\dfrac{24 \times 18}{2} = 216$ m².

On a bien $13{,}5 \times 16 = 216$.`,
        bareme: ['Question 1 : 0,5 point', 'Question 2 : 0,5 point', 'Question 3 : 0,5 point'],
        conseils: r`Rédiger la question 1 même si le parallélisme « se voit » : c'est l'hypothèse qui autorise le théorème de Thalès. À la question 3, le signe du rapport compte.`
      }
    ]
  });

  // =========================================================================
  // BAC+5, SUJET 1
  // =========================================================================
  window.MATHS_SUJETS.push({
    id: 'crpe-bac5-1',
    level: 'crpe',
    concours: 'CRPE, concours externe bac+5', epreuve: 'Épreuve écrite disciplinaire de mathématiques',
    titre: 'Sujet 1 : panneaux solaires, format A4, jeu de cartes, Scratch',
    duree: '3 h', points: 20, calculatrice: true,
    titreTag: 'CRPE bac+5 : sujet corrigé de maths, toit solaire et A4',
    description: 'Sujet original de maths pour le CRPE bac+5 : problème sur un toit solaire, vrai ou faux, format A4 et racine de 2, probabilités, Scratch. Corrigé détaillé.',
    intro: r`Un problème en trois parties et quatre exercices indépendants, au format de l'épreuve de trois heures du concours externe bac+5. Le sujet porte sur le programme de cycle 4 et sur la partie « Nombres et calculs, algèbre » de seconde.`,
    chapitres: ['crpe-01', 'crpe-02', 'crpe-03', 'crpe-04', 'crpe-05', 'crpe-06', 'crpe-07', 'crpe-08', 'crpe-09', 'crpe-11'],
    parties: [
      {
        titre: 'Exercice 1 : des panneaux solaires sur le toit de l’école', points: 7, duree: '60 min', chapitres: ['crpe-04', 'crpe-05', 'crpe-06', 'crpe-08', 'crpe-09'],
        enonce: r`Une commune veut installer des panneaux solaires sur le toit d'une école. **Les trois parties sont indépendantes.**

### Partie A : la pose des panneaux

Le pignon de l'école est représenté ci-dessous. Le triangle $ABC$ est isocèle en $C$, et $H$ est le milieu de $[AB]$. On donne $AB = 9{,}60$ m et $CH = 3{,}60$ m.
${FIG_TOIT}
**1. a)** Montrer que $AC = 6$ m.

**b)** Calculer l'angle $\widehat{HAC}$ que fait le toit avec l'horizontale, arrondi au degré.

Le bâtiment a une longueur de $14$ m. Le pan de toit exposé au sud est donc un rectangle de $6$ m, dans le sens de la pente, sur $14$ m. Un panneau est un rectangle de $1{,}75$ m sur $1{,}10$ m. On laisse une bande libre de $0{,}40$ m le long de chacun des quatre bords du pan de toit. Les panneaux sont posés côte à côte, sans espace, tous dans le même sens.

**2. a)** Montrer que l'on peut poser au plus $24$ panneaux si leur grand côté est dans le sens de la pente.

**b)** Peut-on en poser davantage en les tournant d'un quart de tour ? Quel pourcentage de l'aire du pan de toit est alors couvert par les panneaux ? Arrondir à l'unité.

### Partie B : la production d'énergie

Un bureau d'études estime la production de l'installation. La mairie prépare la feuille de calcul suivante avec la consommation de l'école.

| | A | B | C | D |
|:---:|:---:|:---:|:---:|:---:|
| **1** | Trimestre | Production (kWh) | Consommation (kWh) | Production / consommation |
| **2** | Janvier à mars | $2\,050$ | $5\,600$ | |
| **3** | Avril à juin | $4\,480$ | $3\,900$ | |
| **4** | Juillet à septembre | $4\,320$ | $2\,100$ | |
| **5** | Octobre à décembre | $1\,640$ | $5\,900$ | |
| **6** | Année | | | |

**1.** Quelle formule peut-on saisir dans la cellule B6 pour obtenir la production de l'année ? Quelle formule peut-on saisir dans la cellule D2, puis étirer vers le bas, pour obtenir le quotient de la production par la consommation ? Les cellules de la colonne D sont au format « pourcentage ».

**2.** Calculer la production de l'année, puis le pourcentage de la consommation annuelle qu'elle représente, arrondi au dixième.

**3.** Un adjoint calcule la moyenne des quatre pourcentages des cellules D2 à D5. Obtient-il le résultat de la question 2 ? Expliquer.

### Partie C : le coût de l'installation

L'installation coûte $23\,500$ €. Une subvention en prend en charge $30\,\%$. Ensuite, elle fait économiser $1\,880$ € d'électricité par an, mais son entretien coûte $180$ € par an.

**1.** Montrer que la commune doit payer $16\,450$ € au départ.

**2.** On note $B(n)$ le bilan financier, en euros, au bout de $n$ années : ce que l'installation a fait économiser, moins tout ce que la commune a payé. Justifier que $B(n) = 1\,700n - 16\,450$.

**3.** Au bout de combien d'années entières le bilan devient-il positif ?

**4.** Une société propose une autre solution : elle paie l'installation, garde l'électricité produite et verse à la commune $700$ € par an, sans aucune dépense pour la commune. Au bout de combien d'années entières l'achat devient-il plus avantageux que cette offre ?`,
        corrige: r`**Partie A**

**1. a)** Le triangle $ABC$ est isocèle en $C$ et $H$ est le milieu de $[AB]$ : la médiane $(CH)$ est aussi une hauteur, donc le triangle $AHC$ est rectangle en $H$. On a $AH = 9{,}60 \div 2 = 4{,}80$ m. D'après le théorème de Pythagore,
$$AC^2 = AH^2 + CH^2 = 4{,}8^2 + 3{,}6^2$$
$$AC^2 = 23{,}04 + 12{,}96 = 36.$$
Une longueur est positive, donc $AC = \sqrt{36} = 6$ m.

**b)** Dans le triangle $AHC$ rectangle en $H$,
$$\tan \widehat{HAC} = \frac{CH}{AH} = \frac{3{,}6}{4{,}8} = 0{,}75.$$
La calculatrice donne $\widehat{HAC} \approx 37°$.

**2. a)** On retire deux fois $0{,}40$ m à chaque dimension. La zone utilisable mesure $6 - 0{,}80 = 5{,}20$ m dans le sens de la pente, et $14 - 0{,}80 = 13{,}20$ m en longueur.

• Dans le sens de la pente : $5{,}20 \div 1{,}75 \approx 2{,}97$, donc $2$ rangées.
• Dans la longueur : $13{,}20 \div 1{,}10 = 12$, donc $12$ panneaux par rangée.

Comme $2 \times 12 = 24$, on peut poser au plus **24 panneaux**.

**b)** Le petit côté est maintenant dans le sens de la pente.

• Dans le sens de la pente : $5{,}20 \div 1{,}10 \approx 4{,}7$, donc $4$ rangées.
• Dans la longueur : $13{,}20 \div 1{,}75 \approx 7{,}5$, donc $7$ panneaux par rangée.

Comme $4 \times 7 = 28$, on peut poser **28 panneaux** : cette disposition est meilleure.

L'aire des panneaux est $28 \times 1{,}75 \times 1{,}10 = 53{,}9$ m². L'aire du pan de toit est $6 \times 14 = 84$ m². Or $\dfrac{53{,}9}{84} \approx 0{,}64$ : les panneaux couvrent environ **64 %** du pan de toit.

:::attention Diviser les aires ne suffit pas
La zone utilisable a une aire de $5{,}20 \times 13{,}20 = 68{,}64$ m², celle d'un panneau est $1{,}925$ m², et $68{,}64 \div 1{,}925 \approx 35{,}7$. On ne peut pourtant pas poser $35$ panneaux : on ne découpe pas un panneau pour remplir les bords.
:::

**Partie B**

**1.** Dans B6 : ${f('=SOMME(B2:B5)')}, ou ${f('=B2+B3+B4+B5')}. Dans D2 : ${f('=B2/C2')}, qui devient ${f('=B3/C3')} à la ligne suivante.

**2.** La production de l'année est $2\,050 + 4\,480 + 4\,320 + 1\,640 = 12\,490$, soit **12 490 kWh**. La consommation de l'année est $5\,600 + 3\,900 + 2\,100 + 5\,900 = 17\,500$ kWh. Le quotient est
$$\frac{12\,490}{17\,500} \approx 0{,}714.$$
La production représente environ **71,4 %** de la consommation annuelle.

**3.** Les quatre pourcentages sont environ $36{,}6\,\%$, $114{,}9\,\%$, $205{,}7\,\%$ et $27{,}8\,\%$. Leur moyenne est environ $96{,}2\,\%$ : **non**, l'adjoint n'obtient pas le même résultat.

Cette moyenne donne la même importance aux quatre trimestres. Or les consommations sont très différentes. Le pourcentage de l'été, très élevé, porte sur une petite consommation ; ceux de l'hiver, faibles, portent sur de grandes consommations. Il faudrait pondérer chaque pourcentage par la consommation du trimestre.

**Partie C**

**1.** La subvention couvre $30\,\%$ du coût : la commune en paie $70\,\%$. Or $0{,}70 \times 23\,500 = 16\,450$ : elle paie **16 450 €** au départ.

**2.** Chaque année, la commune économise $1\,880$ € et dépense $180$ € : elle gagne $1\,880 - 180 = 1\,700$ €. Au bout de $n$ années, elle a gagné $1\,700n$ €. On retire la dépense de départ :
$$B(n) = 1\,700n - 16\,450.$$

**3.** On résout $1\,700n - 16\,450 > 0$, soit $n > \dfrac{16\,450}{1\,700}$. Or $\dfrac{16\,450}{1\,700} \approx 9{,}7$. Le bilan devient positif **au bout de 10 ans**.

Contrôle : $B(9) = -1\,150$ et $B(10) = 550$.

**4.** Au bout de $n$ années, l'offre de la société rapporte $700n$ €. L'achat est plus avantageux lorsque
$$1\,700n - 16\,450 > 700n$$
$$1\,000n > 16\,450$$
$$n > 16{,}45.$$
L'achat devient plus avantageux **au bout de 17 ans**.

Contrôle : au bout de $17$ ans, l'achat rapporte $B(17) = 12\,450$ € et l'offre $700 \times 17 = 11\,900$ €.`,
        bareme: ['Partie A, question 1 : 1 point', 'Partie A, question 2 : 1,5 point, dont 0,5 pour le pourcentage', 'Partie B, question 1 : 0,5 point', 'Partie B, question 2 : 1 point', 'Partie B, question 3 : 0,5 point', 'Partie C, question 1 : 0,5 point', 'Partie C, question 2 : 0,5 point', 'Partie C, question 3 : 0,5 point', 'Partie C, question 4 : 1 point'],
        conseils: r`Dans un problème long, le contexte guide l'arrondi : ici, on arrondit un nombre de panneaux par défaut, et un nombre d'années par excès. Terminer chaque question par une phrase avec l'unité.`
      },
      {
        titre: 'Exercice 2 : vrai ou faux', points: 4, duree: '30 min', chapitres: ['crpe-01', 'crpe-03', 'crpe-04'],
        enonce: r`${VF}

**1.** « Pour tout nombre réel $x$, on a $(2x - 3)^2 - (x + 1)^2 = (x - 4)(3x - 2)$. »

**2.** « L'ensemble des nombres réels $x$ tels que $|x - 5| \leq 2$ est un intervalle qui contient exactement quatre nombres entiers. »

**3.** « Si un nombre entier est divisible par $6$ et par $15$, alors il est divisible par $90$. »

**4.** « $\sqrt{50} - \sqrt{18} + \sqrt{8} = 4\sqrt{2}$. »`,
        corrige: r`**1. Vrai.** L'expression est une différence de deux carrés, de la forme $a^2 - b^2 = (a - b)(a + b)$, avec $a = 2x - 3$ et $b = x + 1$ :
$$\begin{aligned} a - b &= 2x - 3 - x - 1 = x - 4 \\ a + b &= 2x - 3 + x + 1 = 3x - 2 \end{aligned}$$
Donc $(2x - 3)^2 - (x + 1)^2 = (x - 4)(3x - 2)$ pour tout nombre réel $x$.

On peut aussi développer les deux membres : on trouve $3x^2 - 14x + 8$ des deux côtés.

**2. Faux.** Le nombre $|x - 5|$ est la distance entre $x$ et $5$ sur la droite graduée. Les nombres situés à une distance de $5$ inférieure ou égale à $2$ sont ceux de l'intervalle $[3 ; 7]$. Cet intervalle contient **cinq** entiers : $3$, $4$, $5$, $6$ et $7$.

**3. Faux.** Le nombre $30$ est un contre-exemple : $30 = 6 \times 5$ et $30 = 15 \times 2$, mais $30$ n'est pas divisible par $90$.

Les nombres $6$ et $15$ ont un diviseur commun autre que $1$, le nombre $3$ : être divisible par les deux n'oblige pas à être divisible par leur produit. Leur plus petit multiple commun strictement positif est $30$.

**4. Vrai.** On fait apparaître un carré parfait sous chaque racine :
$$\sqrt{50} = \sqrt{25 \times 2} = 5\sqrt{2}$$
$$\sqrt{18} = \sqrt{9 \times 2} = 3\sqrt{2}$$
$$\sqrt{8} = \sqrt{4 \times 2} = 2\sqrt{2}$$
Donc $\sqrt{50} - \sqrt{18} + \sqrt{8} = (5 - 3 + 2)\sqrt{2} = 4\sqrt{2}$.`,
        bareme: ['Chaque affirmation : 1 point, dont 0,5 au plus si la justification est incomplète', 'Une réponse « vrai » ou « faux » sans justification : 0 point'],
        conseils: r`Vérifier l'égalité de la question 1 pour deux ou trois valeurs de $x$ ne la démontre pas pour tout réel. À la question 4, des valeurs approchées à la calculatrice ne prouvent pas une égalité.`
      },
      {
        titre: 'Exercice 3 : pourquoi une feuille A4 mesure-t-elle 21 cm sur 29,7 cm ?', points: 4.5, duree: '40 min', chapitres: ['crpe-02', 'crpe-03', 'crpe-05', 'crpe-08'],
        enonce: r`Les formats de papier A0, A1, A2, A3, A4 et A5 ont été choisis pour qu'une feuille pliée en deux garde la même forme. On note $L$ la longueur et $l$ la largeur d'une feuille. On la plie en joignant les milieux des deux longueurs.
${FIG_PLI}
On veut que le quotient de la longueur par la largeur soit le même pour la feuille et pour sa moitié. On admet que $l > \dfrac{L}{2}$.

**1. a)** Quelles sont la longueur et la largeur de la moitié de feuille ?

**b)** Démontrer que la condition est vérifiée si et seulement si $\dfrac{L}{l} = \sqrt{2}$.

**2.** L'aire d'une feuille A0 est de $1$ m². En pliant une feuille A0 en deux, on obtient le format A1 ; en pliant une feuille A1 en deux, on obtient le format A2, et ainsi de suite. Calculer l'aire d'une feuille A4 en mètres carrés, sous forme de fraction, puis en centimètres carrés.

**3.** Dans le commerce, une feuille A4 mesure $21$ cm sur $29{,}7$ cm.

**a)** Calculer son aire et comparer avec le résultat de la question 2.

**b)** Montrer que le quotient de sa longueur par sa largeur est égal à $\dfrac{99}{70}$. Sans utiliser de valeur approchée, montrer que $\dfrac{99}{70}$ n'est pas égal à $\sqrt{2}$.

**c)** Plus généralement, on veut démontrer qu'aucune fraction n'est égale à $\sqrt{2}$. On suppose qu'il existe une fraction irréductible $\dfrac{p}{q}$ égale à $\sqrt{2}$, où $p$ et $q$ sont des entiers strictement positifs. Montrer que $p$ est pair, puis que $q$ est pair, et conclure. On pourra utiliser sans démonstration la propriété suivante : si le carré d'un entier est pair, alors cet entier est pair.

**4.** Une photocopieuse agrandit un document du format A4 au format A3. Une élève y a dessiné un trait de $12$ cm. Quelle est sa longueur sur la copie, arrondie au millimètre ? Quel pourcentage, arrondi à l'unité, faut-il régler sur l'appareil ? ($100\,\%$ correspond à une copie à la même taille.)

**5.** Un papier courant pèse $80$ grammes par mètre carré. Avec l'aire trouvée à la question 2, calculer la masse d'une ramette de $500$ feuilles A4.`,
        corrige: r`**1. a)** En pliant la feuille, on divise la longueur par deux. La moitié de feuille a pour côtés $l$ et $\dfrac{L}{2}$. Comme $l > \dfrac{L}{2}$, sa longueur est $l$ et sa largeur est $\dfrac{L}{2}$.

**b)** Pour la moitié de feuille, le quotient de la longueur par la largeur est
$$l \div \frac{L}{2} = l \times \frac{2}{L} = \frac{2l}{L}.$$
La condition s'écrit donc $\dfrac{L}{l} = \dfrac{2l}{L}$. Toutes ces longueurs sont strictement positives. En multipliant les deux membres par $\dfrac{L}{l}$, on obtient la condition équivalente
$$\left(\frac{L}{l}\right)^2 = 2.$$
Le quotient $\dfrac{L}{l}$ est positif : la condition équivaut à $\dfrac{L}{l} = \sqrt{2}$.

**2.** À chaque pliage, l'aire est divisée par $2$. On passe de A0 à A4 en quatre pliages : l'aire est divisée par $2^4 = 16$. L'aire d'une feuille A4 est donc $\dfrac{1}{16}$ m².

Comme $1$ m² $= 10\,000$ cm² et $10\,000 \div 16 = 625$, cette aire est de **625 cm²**.

**3. a)** L'aire de la feuille du commerce est $21 \times 29{,}7 = 623{,}7$ cm². C'est $1{,}3$ cm² de moins que l'aire théorique, soit un écart d'environ $0{,}2\,\%$. Les dimensions du commerce sont des valeurs arrondies, ce qui explique ce petit écart.

**b)** On simplifie :
$$\frac{29{,}7}{21} = \frac{297}{210} = \frac{3 \times 99}{3 \times 70} = \frac{99}{70}.$$
On compare les carrés :
$$\left(\frac{99}{70}\right)^2 = \frac{9\,801}{4\,900} \qquad \text{et} \qquad 2 = \frac{9\,800}{4\,900}.$$
Ces deux nombres sont différents. Le carré de $\dfrac{99}{70}$ n'est pas $2$, donc $\dfrac{99}{70} \neq \sqrt{2}$. L'approximation est pourtant excellente.

**c)** On suppose que $\sqrt{2} = \dfrac{p}{q}$, avec $\dfrac{p}{q}$ irréductible. En élevant au carré, $2 = \dfrac{p^2}{q^2}$, donc $p^2 = 2q^2$.

• Le nombre $p^2$ est pair, donc $p$ **est pair**. On peut écrire $p = 2k$, avec $k$ entier.
• On remplace : $(2k)^2 = 2q^2$, soit $4k^2 = 2q^2$, donc $q^2 = 2k^2$. Le nombre $q^2$ est pair, donc $q$ **est pair**.

Les nombres $p$ et $q$ sont tous les deux divisibles par $2$. C'est impossible, car la fraction $\dfrac{p}{q}$ est irréductible. L'hypothèse de départ est donc fausse : aucune fraction irréductible n'est égale à $\sqrt{2}$. Or toute fraction peut se simplifier en une fraction irréductible : **aucune fraction n'est égale à** $\sqrt{2}$. On dit que $\sqrt{2}$ est irrationnel.

**4.** L'aire d'une feuille A3 est le double de celle d'une feuille A4. Dans cet agrandissement, les longueurs sont multipliées par un nombre positif $k$ et les aires par $k^2$. On a donc $k^2 = 2$, soit $k = \sqrt{2}$.

Sur la copie, le trait mesure $12\sqrt{2} \approx 16{,}97$ cm, soit environ **17,0 cm**. Comme $\sqrt{2} \approx 1{,}41$, il faut régler l'appareil sur **141 %**.

**5.** L'aire totale de $500$ feuilles A4 est $\dfrac{500}{16} = 31{,}25$ m². La masse est $31{,}25 \times 80 = 2\,500$ g, soit **2,5 kg**.`,
        bareme: ['Question 1 : 1 point', 'Question 2 : 0,5 point', 'Question 3, a) et b) : 1 point', 'Question 3, c) : 1 point', 'Question 4 : 0,5 point', 'Question 5 : 0,5 point'],
        conseils: r`À la question 1. b), l'expression « si et seulement si » demande de raisonner par équivalences, en signalant que les longueurs sont positives. À la question 4, l'erreur fréquente est de régler $200\,\%$ : c'est l'aire qui double, pas les longueurs.`
      },
      {
        titre: 'Exercice 4 : deux cartes pour un même nombre', points: 2.5, duree: '25 min', chapitres: ['crpe-02', 'crpe-07'],
        enonce: r`Une enseignante de CM2 a fabriqué un jeu avec deux paquets de cartes. Un élève tire au hasard une carte dans chaque paquet.

• **Paquet 1**, quatre fractions : $\dfrac{1}{2}$ ; $\dfrac{1}{4}$ ; $\dfrac{3}{4}$ ; $\dfrac{2}{5}$.
• **Paquet 2**, cinq nombres décimaux : $0{,}5$ ; $0{,}25$ ; $0{,}4$ ; $0{,}75$ ; $1{,}2$.

**1.** Combien cette expérience aléatoire a-t-elle d'issues ? Sont-elles équiprobables ?

**2.** L'élève marque un point si les deux cartes représentent le même nombre. Calculer la probabilité de cet événement.

**3.** À l'aide d'un tableau à double entrée, calculer la probabilité que la somme des deux nombres soit strictement supérieure à $1$.

**4.** Au cours de la semaine, les élèves ont joué $150$ parties. Ils ont obtenu deux cartes de même valeur $36$ fois. Calculer la fréquence de cet événement et la comparer à la probabilité de la question 2.`,
        corrige: r`**1.** Il y a $4$ cartes dans le premier paquet et $5$ dans le second : l'expérience a $4 \times 5 = 20$, soit **20 issues**. Les cartes sont tirées au hasard dans chaque paquet, donc ces issues sont **équiprobables**.

**2.** On écrit les fractions sous forme décimale : $\dfrac{1}{2} = 0{,}5$ ; $\dfrac{1}{4} = 0{,}25$ ; $\dfrac{3}{4} = 0{,}75$ ; $\dfrac{2}{5} = 0{,}4$. Chaque fraction a une seule carte de même valeur dans le second paquet. Il y a donc $4$ issues favorables. La probabilité est
$$\frac{4}{20} = \frac{1}{5}.$$

**3.** On calcule les $20$ sommes. Celles qui dépassent $1$ sont en gras.

| Somme | $0{,}5$ | $0{,}25$ | $0{,}4$ | $0{,}75$ | $1{,}2$ |
|:---:|:---:|:---:|:---:|:---:|:---:|
| $\frac{1}{2}$ | $1$ | $0{,}75$ | $0{,}9$ | **1,25** | **1,7** |
| $\frac{1}{4}$ | $0{,}75$ | $0{,}5$ | $0{,}65$ | $1$ | **1,45** |
| $\frac{3}{4}$ | **1,25** | $1$ | **1,15** | **1,5** | **1,95** |
| $\frac{2}{5}$ | $0{,}9$ | $0{,}65$ | $0{,}8$ | **1,15** | **1,6** |

Il y a $2 + 1 + 4 + 2 = 9$ sommes strictement supérieures à $1$. La probabilité est $\dfrac{9}{20}$.

**4.** La fréquence observée est $\dfrac{36}{150} = 0{,}24$, soit $24\,\%$. La probabilité est $\dfrac{1}{5} = 0{,}2$, soit $20\,\%$. On pouvait s'attendre à environ $150 \times 0{,}2 = 30$ parties gagnantes : l'écart est de $6$ parties. Un tel écart n'a rien d'étonnant : la fréquence fluctue d'une série de parties à l'autre. Si l'on jouait beaucoup plus de parties, elle se rapprocherait en général de $0{,}2$.`,
        bareme: ['Question 1 : 0,5 point', 'Question 2 : 0,5 point', 'Question 3 : 1 point, dont 0,5 pour le tableau', 'Question 4 : 0,5 point'],
        conseils: r`« Strictement supérieure à $1$ » exclut les trois sommes égales à $1$ : souligner ce mot en lisant l'énoncé. Répondre à la question 4 par une comparaison chiffrée, pas seulement par « c'est le hasard ».`
      },
      {
        titre: 'Exercice 5 : des carrés emboîtés avec Scratch', points: 2, duree: '20 min', chapitres: ['crpe-11'],
        enonce: r`Voici un script écrit avec Scratch. L'instruction « s'orienter à 90 » tourne le lutin vers la droite de l'écran.
${scratch(`
quand drapeau cliqué
effacer tout
stylo en position d'écriture
s'orienter à (90)
mettre côté à (10)
répéter jusqu'à ce que (côté > 100)
    répéter 4 fois
        avancer de (côté) pas
        tourner à droite de 90 degrés
    ajouter (15) à côté
`)}
**1.** Que trace la boucle « répéter 4 fois » ? Dans quelle position et dans quelle direction le lutin se trouve-t-il à la fin de cette boucle ? Justifier.

**2.** Combien de figures le lutin trace-t-il en tout ? Quel est le côté de la plus grande ?

**3.** Calculer la longueur totale du tracé, en pas.

**4.** On veut maintenant tracer des triangles équilatéraux au lieu de carrés, avec les mêmes longueurs de côté. Quelles modifications faut-il apporter au script ? Justifier.`,
        corrige: r`**1.** La boucle trace un **carré** : quatre côtés de même longueur, avec un angle droit à chaque sommet. Le lutin revient à son point de départ. Il a tourné de $4 \times 90° = 360°$, soit un tour complet : il regarde de nouveau vers la droite.

**2.** La variable côté vaut successivement $10$, $25$, $40$, $55$, $70$, $85$ et $100$. Pour $100$, la condition « côté > 100 » est fausse : le lutin trace encore un carré. La variable passe ensuite à $115$, la condition est vraie et la boucle s'arrête. Le lutin trace donc **7 carrés**, et le plus grand a pour côté **100 pas**. Tous partent du même point.
${FIG_CARRES}
**3.** Le périmètre d'un carré est le quadruple de son côté. La longueur totale est
$$\begin{aligned} &4 \times (10 + 25 + 40 + 55 + 70 + 85 + 100) \\ &= 4 \times 385 = 1\,540. \end{aligned}$$
Le tracé mesure **1 540 pas**.

**4.** Il faut deux modifications.

• Remplacer « répéter 4 fois » par « **répéter 3 fois** », car un triangle a trois côtés.
• Remplacer « tourner à droite de 90 degrés » par « **tourner à droite de 120 degrés** ». Les angles d'un triangle équilatéral mesurent $60°$, mais le lutin doit tourner de l'angle extérieur : $180° - 60° = 120°$.

On vérifie que $3 \times 120° = 360°$ : le lutin fait encore un tour complet.`,
        bareme: ['Question 1 : 0,5 point', 'Question 2 : 0,5 point', 'Question 3 : 0,5 point', 'Question 4 : 0,5 point'],
        conseils: r`Deux erreurs attendues : arrêter la boucle avant le carré de côté $100$, et faire tourner le lutin de $60°$ pour un triangle équilatéral.`
      }
    ]
  });

  // =========================================================================
  // BAC+5, SUJET 2
  // =========================================================================
  window.MATHS_SUJETS.push({
    id: 'crpe-bac5-2',
    level: 'crpe',
    concours: 'CRPE, concours externe bac+5', epreuve: 'Épreuve écrite disciplinaire de mathématiques',
    titre: 'Sujet 2 : atelier de jus de pommes, losange, programmes de calcul, simulation',
    duree: '3 h', points: 20, calculatrice: true,
    titreTag: 'CRPE bac+5 : sujet corrigé de maths, problème et tableur',
    description: 'Sujet original de maths pour le CRPE bac+5 : atelier de jus de pommes, losange, vrai ou faux, inéquation, simulation au tableur. Corrigé et barème.',
    intro: r`Un problème en trois parties et quatre exercices indépendants, au format de l'épreuve de trois heures du concours externe bac+5. Il croise volumes, arithmétique, fonctions, géométrie démontrée, algèbre de seconde et simulation au tableur.`,
    chapitres: ['crpe-01', 'crpe-02', 'crpe-03', 'crpe-04', 'crpe-05', 'crpe-06', 'crpe-07', 'crpe-08', 'crpe-09', 'crpe-10'],
    parties: [
      {
        titre: 'Exercice 1 : l’atelier de jus de pommes', points: 7, duree: '65 min', chapitres: ['crpe-01', 'crpe-05', 'crpe-06', 'crpe-08'],
        enonce: r`Une école organise un atelier de fabrication de jus de pommes avec un verger voisin. **Les trois parties sont indépendantes.**

### Partie A : du verger à la bouteille

• **Document 1** : l'école a récolté $840$ kg de pommes. Au tri, on écarte $5\,\%$ de cette masse.
• **Document 2** : avec $100$ kg de pommes triées, le pressoir donne $65$ L de jus.
• **Document 3** : la cuve qui reçoit le jus est formée d'un cylindre de diamètre $80$ cm et de hauteur $90$ cm, prolongé par un cône de hauteur $30$ cm.
${FIG_CUVE}
On rappelle que le volume d'un cône est le tiers du produit de l'aire de sa base par sa hauteur.

**1.** Calculer la masse de pommes triées.

**2.** Montrer que l'on obtient $518{,}7$ L de jus.

**3.** Calculer le volume exact de la cuve, en cm³, puis sa valeur arrondie au dixième de litre. La cuve peut-elle contenir tout le jus ?

**4.** Combien de bouteilles de $75$ cL peut-on remplir entièrement avec $518{,}7$ L de jus ?

### Partie B : la préparation des lots

Pour la fête de l'école, on dispose finalement de $360$ bouteilles de jus de pomme et de $252$ bouteilles de jus de pomme et poire. On veut composer des lots tous identiques, en utilisant toutes les bouteilles.

**1.** Décomposer $360$ et $252$ en produits de facteurs premiers.

**2.** Quel est le plus grand nombre de lots possible ? Quelle est alors la composition d'un lot ?

**3.** L'école veut entre $15$ et $40$ bouteilles par lot. Déterminer toutes les possibilités.

### Partie C : la vente

La location du matériel coûte $330$ €. Les bouteilles vides, les bouchons et les étiquettes reviennent à $1{,}15$ € par bouteille vendue. Chaque bouteille est vendue $2{,}90$ €. On note $b(x)$ le bénéfice, en euros, pour $x$ bouteilles vendues.

**1.** Montrer que $b(x) = 1{,}75x - 330$.

**2.** Combien de bouteilles faut-il vendre, au minimum, pour ne pas perdre d'argent ?

**3.** L'école a $612$ bouteilles. Calculer le bénéfice si elles sont toutes vendues.

**4.** Un parent propose de baisser le prix de vente de $10\,\%$. Combien de bouteilles faudrait-il vendre, au minimum, pour obtenir au moins le même bénéfice qu'à la question 3 ? Que peut-on en conclure ?`,
        corrige: r`**Partie A**

**1.** On écarte $5\,\%$ des pommes, on en garde $95\,\%$. Or $0{,}95 \times 840 = 798$ : il reste **798 kg** de pommes triées.

**2.** Le volume de jus est proportionnel à la masse de pommes. Un kilogramme donne $65 \div 100 = 0{,}65$ L de jus. Comme $798 \times 0{,}65 = 518{,}7$, on obtient **518,7 L** de jus.

**3.** Le rayon du cylindre et du cône est $80 \div 2 = 40$ cm.

• Volume du cylindre : $\pi \times 40^2 \times 90 = 144\,000\pi$ cm³.
• Volume du cône : $\dfrac{1}{3} \times \pi \times 40^2 \times 30 = 16\,000\pi$ cm³.

Le volume de la cuve, en cm³, est
$$\begin{aligned} 144\,000\pi + 16\,000\pi &= 160\,000\pi \\ &\approx 502\,655. \end{aligned}$$
Or $1$ L $= 1$ dm³ $= 1\,000$ cm³ : le volume est d'environ **502,7 L**. Comme $502{,}7 < 518{,}7$, la cuve **ne peut pas** contenir tout le jus. Il manque environ $16$ L.

**4.** On convertit $75$ cL en $0{,}75$ L, puis $518{,}7 \div 0{,}75 = 691{,}6$. On peut remplir entièrement **691 bouteilles**.

**Partie B**

**1.** $360 = 2^3 \times 3^2 \times 5$ et $252 = 2^2 \times 3^2 \times 7$.

**2.** Les lots sont identiques et toutes les bouteilles sont utilisées : le nombre de lots doit diviser à la fois $360$ et $252$. On cherche donc le plus grand diviseur commun de ces deux nombres. On prend les facteurs premiers communs, avec le plus petit exposant : $2^2 \times 3^2 = 36$.

On peut composer au plus **36 lots**. Comme $360 \div 36 = 10$ et $252 \div 36 = 7$, chaque lot contient **10 bouteilles de jus de pomme et 7 de jus de pomme et poire**.

**3.** Le nombre de lots est un diviseur commun de $360$ et $252$, donc un diviseur de $36$ : $1$, $2$, $3$, $4$, $6$, $9$, $12$, $18$ ou $36$. Il y a $360 + 252 = 612$ bouteilles.

• Avec $36$ lots : $612 \div 36 = 17$ bouteilles par lot, cela convient.
• Avec $18$ lots : $612 \div 18 = 34$ bouteilles par lot, cela convient.
• Avec $12$ lots : $612 \div 12 = 51$ bouteilles par lot, c'est trop. Avec moins de lots, il y en aurait encore plus dans chacun.

Il y a donc **deux possibilités** : $36$ lots de $10$ et $7$ bouteilles, ou $18$ lots de $20$ et $14$ bouteilles.

**Partie C**

**1.** Chaque bouteille vendue rapporte $2{,}90 - 1{,}15 = 1{,}75$ €. Pour $x$ bouteilles, on gagne $1{,}75x$ €, puis on retire les $330$ € de location : $b(x) = 1{,}75x - 330$.

**2.** On résout $b(x) \geq 0$, soit $1{,}75x \geq 330$, donc $x \geq \dfrac{330}{1{,}75}$. Or $\dfrac{330}{1{,}75} \approx 188{,}6$. Le nombre $x$ est entier : il faut vendre **au moins 189 bouteilles**.

**3.** $b(612) = 1{,}75 \times 612 - 330 = 1\,071 - 330 = 741$. Le bénéfice serait de **741 €**.

**4.** Le nouveau prix de vente est $0{,}90 \times 2{,}90 = 2{,}61$ €. Chaque bouteille ne rapporte plus que $2{,}61 - 1{,}15 = 1{,}46$ €. On cherche $x$ tel que
$$1{,}46x - 330 \geq 741$$
$$1{,}46x \geq 1\,071.$$
Or $\dfrac{1\,071}{1{,}46} \approx 733{,}6$. Il faudrait vendre **au moins 734 bouteilles**. L'école n'en a que $612$ : avec cette baisse, elle ne peut pas atteindre $741$ € de bénéfice.

Une baisse de $10\,\%$ du prix fait passer le gain par bouteille de $1{,}75$ € à $1{,}46$ €, soit une baisse d'environ $17\,\%$.`,
        bareme: ['Partie A, question 1 : 0,5 point', 'Partie A, question 2 : 0,5 point', 'Partie A, question 3 : 1 point', 'Partie A, question 4 : 0,5 point', 'Partie B, question 1 : 0,5 point', 'Partie B, question 2 : 1 point', 'Partie B, question 3 : 0,5 point', 'Partie C, question 1 : 0,5 point', 'Partie C, question 2 : 0,5 point', 'Partie C, question 3 : 0,5 point', 'Partie C, question 4 : 1 point'],
        conseils: r`Donner d'abord la valeur exacte du volume, avec $\pi$, puis la valeur arrondie. En arithmétique, justifier pourquoi le nombre de lots est un diviseur commun avant de le calculer.`
      },
      {
        titre: 'Exercice 2 : construire et étudier un losange', points: 4, duree: '35 min', chapitres: ['crpe-08', 'crpe-09', 'crpe-10'],
        enonce: r`$ABCD$ est un losange de côté $5$ cm dont la diagonale $[AC]$ mesure $8$ cm. On note $O$ le point d'intersection de ses diagonales.

**1.** Construire ce losange à la règle et au compas, en laissant les traits de construction. Rédiger un programme de construction, puis justifier que la figure obtenue est un losange.

**2.** Démontrer que $BD = 6$ cm.

**3.** Calculer l'aire du losange. En déduire la distance entre les droites parallèles $(AB)$ et $(CD)$.

**4.** Calculer la mesure de l'angle $\widehat{BAD}$, arrondie au dixième de degré.

**5.** On note $I$ le milieu du segment $[AB]$.

**a)** Démontrer que le cercle de diamètre $[AB]$ passe par $O$. En déduire la longueur $OI$.

**b)** Démontrer que les droites $(OI)$ et $(BC)$ sont parallèles.`,
        corrige: r`**1.** Programme de construction :

• Tracer un segment $[AC]$ de $8$ cm.
• Tracer deux arcs de cercle de centre $A$ et de rayon $5$ cm, un de chaque côté de $[AC]$.
• Avec le même rayon, tracer deux arcs de cercle de centre $C$, un de chaque côté de $[AC]$.
• Nommer $B$ et $D$ les deux points d'intersection des arcs. Tracer les segments $[AB]$, $[BC]$, $[CD]$ et $[DA]$.
${FIG_LOSANGE_COMPAS}
Justification : par construction, $AB = AD = 5$ cm et $CB = CD = 5$ cm. Les quatre côtés ont la même longueur, donc $ABCD$ est un losange.

La figure ci-dessous contient les éléments des questions suivantes.
${FIG_LOSANGE}
**2.** Les diagonales d'un losange se coupent en leur milieu et sont perpendiculaires. Donc $AO = 8 \div 2 = 4$ cm, et le triangle $AOB$ est rectangle en $O$. D'après le théorème de Pythagore, $AB^2 = AO^2 + OB^2$, donc
$$OB^2 = 5^2 - 4^2 = 25 - 16 = 9.$$
Ainsi $OB = 3$ cm. Comme $O$ est le milieu de $[BD]$, on a $BD = 2 \times 3 = 6$ cm.

**3.** Les diagonales partagent le losange en quatre triangles rectangles, dont les côtés de l'angle droit mesurent $4$ cm et $3$ cm. L'aire du losange est
$$4 \times \frac{4 \times 3}{2} = 24 \text{ cm}^2.$$
On retrouve le demi-produit des diagonales : $\dfrac{8 \times 6}{2} = 24$.

Le losange est aussi un parallélogramme. Si $h$ est la distance entre $(AB)$ et $(CD)$, son aire est $AB \times h = 5h$. Donc $5h = 24$ et $h = 4{,}8$. La distance entre les deux droites est de **4,8 cm**.

**4.** Dans le triangle $AOB$ rectangle en $O$, $\cos \widehat{OAB} = \dfrac{AO}{AB} = \dfrac{4}{5}$. La calculatrice donne $\widehat{OAB} \approx 36{,}87°$. La diagonale $(AC)$ du losange est la bissectrice de l'angle $\widehat{BAD}$, donc
$$\widehat{BAD} = 2 \times \widehat{OAB} \approx 73{,}7°.$$

**5. a)** Le triangle $AOB$ est rectangle en $O$. Or un triangle rectangle est inscrit dans le cercle qui a pour diamètre son hypoténuse. Le cercle de diamètre $[AB]$ passe donc par $O$.

Le centre de ce cercle est $I$, le milieu de $[AB]$, et $[OI]$ est un rayon. Donc $OI = \dfrac{AB}{2} = 2{,}5$ cm.

:::remarque Pour démontrer la propriété utilisée
On note $E$ le symétrique de $O$ par rapport à $I$. Les diagonales $[AB]$ et $[OE]$ du quadrilatère $AOBE$ ont le même milieu $I$ : c'est un parallélogramme. Il a un angle droit en $O$ : c'est un rectangle. Ses diagonales ont la même longueur, donc $IO = IA = IB$ : le point $O$ est sur le cercle de diamètre $[AB]$.
:::

**b)** Dans le triangle $ABC$, $I$ est le milieu de $[AB]$ et $O$ est le milieu de $[AC]$. Donc $\dfrac{AI}{AB} = \dfrac{AO}{AC} = \dfrac{1}{2}$, et les points $A$, $I$, $B$ d'une part, $A$, $O$, $C$ d'autre part, sont alignés dans le même ordre. D'après la réciproque du théorème de Thalès, les droites $(OI)$ et $(BC)$ sont **parallèles**.

C'est aussi le théorème de la droite des milieux. On retrouve au passage $OI = \dfrac{BC}{2} = 2{,}5$ cm.`,
        bareme: ['Question 1 : 1 point, dont 0,5 pour la justification', 'Question 2 : 1 point', 'Question 3 : 0,5 point', 'Question 4 : 0,5 point', 'Question 5 : 1 point, 0,5 pour chaque partie'],
        conseils: r`Un programme de construction doit pouvoir être suivi sans voir la figure : verbes à l'infinitif, objets nommés, mesures indiquées. Dans une démonstration, ne pas utiliser une longueur mesurée sur le dessin.`
      },
      {
        titre: 'Exercice 3 : vrai ou faux', points: 4, duree: '25 min', chapitres: ['crpe-02', 'crpe-03', 'crpe-04', 'crpe-05'],
        enonce: r`${VF}

**1.** « Le nombre $\dfrac{21}{280}$ est un nombre décimal. »

**2.** « Un prix augmente de $25\,\%$, puis baisse de $20\,\%$. Il retrouve sa valeur de départ. »

**3.** « Pour tout nombre réel $x$, on a $x^2 \geq x$. »

**4.** « Le produit de deux nombres irrationnels est toujours un nombre irrationnel. »`,
        corrige: r`**1. Vrai.** On simplifie la fraction : $\dfrac{21}{280} = \dfrac{7 \times 3}{7 \times 40} = \dfrac{3}{40}$. Puis
$$\frac{3}{40} = \frac{3 \times 25}{40 \times 25} = \frac{75}{1\,000} = 0{,}075.$$
Une fraction irréductible est un nombre décimal lorsque son dénominateur n'a pas d'autre facteur premier que $2$ et $5$. Ici, $40 = 2^3 \times 5$. Le facteur $7$ de $280$ pouvait faire croire le contraire : il fallait simplifier d'abord.

**2. Vrai.** Augmenter de $25\,\%$, c'est multiplier par $1{,}25$ ; baisser de $20\,\%$, c'est multiplier par $0{,}80$. Or $1{,}25 \times 0{,}80 = 1$. Le prix final est égal au prix de départ, quel que soit ce prix.

Exemple : $40$ € deviennent $50$ €, puis $50 - 10 = 40$ €.

**3. Faux.** Pour $x = 0{,}5$, on a $x^2 = 0{,}25$, et $0{,}25 < 0{,}5$.

Plus précisément, $x^2 - x = x(x - 1)$. Ce produit est strictement négatif lorsque $x$ est strictement compris entre $0$ et $1$, c'est-à-dire sur l'intervalle $]0 ; 1[$.

**4. Faux.** Le nombre $\sqrt{2}$ est irrationnel. Pourtant, $\sqrt{2} \times \sqrt{2} = 2$, qui est un nombre entier, donc rationnel.

On peut aussi prendre deux nombres différents : $\sqrt{2} \times \sqrt{8} = \sqrt{16} = 4$, où $\sqrt{8} = 2\sqrt{2}$ est lui aussi irrationnel.`,
        bareme: ['Chaque affirmation : 1 point, dont 0,5 au plus si la justification est incomplète', 'Une réponse « vrai » ou « faux » sans justification : 0 point'],
        conseils: r`Tester un entier ne suffit pas pour la question 3 : les nombres compris entre $0$ et $1$, les négatifs et les fractions font partie des essais à faire au brouillon.`
      },
      {
        titre: 'Exercice 4 : deux programmes de calcul', points: 2.5, duree: '25 min', chapitres: ['crpe-04', 'crpe-06'],
        enonce: r`Voici deux programmes de calcul.

| Programme A | Programme B |
|:---|:---|
| Choisir un nombre. | Choisir un nombre. |
| Lui ajouter $3$. | Le multiplier par $3$. |
| Multiplier le résultat par le nombre de départ. | Ajouter $6$ au résultat. |
| Soustraire $10$. | |

**1.** Quel résultat obtient-on avec chaque programme quand on choisit $-4$ ?

On note $x$ le nombre choisi, $A(x)$ le résultat du programme A et $B(x)$ celui du programme B.

**2. a)** Montrer que, pour tout nombre réel $x$, on a $A(x) = (x - 2)(x + 5)$.

**b)** Quels nombres faut-il choisir pour que le programme A donne $0$ ?

**3.** Déterminer tous les nombres pour lesquels les deux programmes donnent le même résultat.

**4.** Déterminer l'ensemble des nombres pour lesquels le résultat du programme A est strictement supérieur à celui du programme B. Donner la réponse sous forme d'intervalles.`,
        corrige: r`**1.** Programme A : $-4 + 3 = -1$ ; $-1 \times (-4) = 4$ ; $4 - 10 = -6$. On obtient $-6$.

Programme B : $-4 \times 3 = -12$ ; $-12 + 6 = -6$. On obtient aussi $-6$.

**2. a)** Le programme A donne $A(x) = (x + 3) \times x - 10 = x^2 + 3x - 10$.

On développe l'expression proposée :
$$\begin{aligned} (x - 2)(x + 5) &= x^2 + 5x - 2x - 10 \\ &= x^2 + 3x - 10. \end{aligned}$$
Les deux expressions sont égales pour tout nombre réel $x$.

**b)** On résout $(x - 2)(x + 5) = 0$. Un produit est nul si et seulement si l'un de ses facteurs est nul : $x - 2 = 0$ ou $x + 5 = 0$. Il faut choisir **2 ou −5**.

**3.** Le programme B donne $B(x) = 3x + 6$. On résout $A(x) = B(x)$ :
$$x^2 + 3x - 10 = 3x + 6$$
$$x^2 = 16.$$
Les solutions sont $4$ et $-4$. Les deux programmes donnent le même résultat pour **4 et −4**.

Contrôle : pour $4$, le programme A donne $7 \times 4 - 10 = 18$ et le programme B donne $12 + 6 = 18$.

**4.** De la même façon, $A(x) > B(x)$ équivaut à $x^2 > 16$, soit $x^2 - 16 > 0$, c'est-à-dire $(x - 4)(x + 4) > 0$. On étudie le signe de ce produit.

| Nombre $x$ | $x < -4$ | $-4 < x < 4$ | $x > 4$ |
|:---:|:---:|:---:|:---:|
| signe de $x - 4$ | $-$ | $-$ | $+$ |
| signe de $x + 4$ | $-$ | $+$ | $+$ |
| signe du produit | $+$ | $-$ | $+$ |

Pour $4$ et $-4$, le produit est nul : ces nombres ne conviennent pas. L'ensemble cherché est
$$]{-\infty} ; -4[ \; \cup \; ]4 ; +\infty[.$$
Autre méthode, sans tableau : les nombres $x^2$ et $16$ sont positifs, donc $x^2 > 16$ équivaut à $\sqrt{x^2} > \sqrt{16}$, soit $|x| > 4$. Les solutions sont les nombres situés à une distance de $0$ strictement supérieure à $4$.`,
        bareme: ['Question 1 : 0,5 point', 'Question 2 : 1 point, 0,5 pour chaque partie', 'Question 3 : 0,5 point', 'Question 4 : 0,5 point'],
        conseils: r`Deux oublis coûtent des points : la solution négative de $x^2 = 16$, et l'intervalle $]{-\infty} ; -4[$ de l'inéquation. La question 1 donne d'ailleurs un indice pour la question 3.`
      },
      {
        titre: 'Exercice 5 : simuler un jeu de pièces', points: 2.5, duree: '25 min', chapitres: ['crpe-07'],
        enonce: r`Pour un stand de jeux, des élèves étudient l'expérience suivante : on lance trois fois de suite une pièce équilibrée et on compte le nombre de « pile ». Le joueur gagne s'il obtient **exactement deux** « pile ».

Ils simulent $1\,000$ parties avec un tableur. Chaque ligne correspond à une partie. Le nombre $1$ représente « pile » et le nombre $0$ représente « face ».

| | A | B | C | D | E |
|:---:|:---:|:---:|:---:|:---:|:---:|
| **1** | Partie | Lancer 1 | Lancer 2 | Lancer 3 | Total |
| **2** | $1$ | $1$ | $0$ | $1$ | |
| **3** | $2$ | $0$ | $0$ | $1$ | |

Les parties sont écrites dans les lignes $2$ à $1\,001$. Dans les colonnes B, C et D, la formule ${f('=ALEA.ENTRE.BORNES(0;1)')} donne au hasard $0$ ou $1$.

**1.** La colonne E doit contenir le nombre de « pile » de chaque partie. Quelle formule peut-on saisir dans la cellule E2, puis étirer vers le bas ? Quel total donne-t-elle pour la partie $1$, avec les valeurs affichées ci-dessus ?

**2.** Écrire toutes les issues de l'expérience réelle, par exemple PFP. Calculer la probabilité de gagner, puis celle d'obtenir au moins une fois « pile ».

Voici les résultats de la simulation.

| Total de « pile » | $0$ | $1$ | $2$ | $3$ |
|:---|:---:|:---:|:---:|:---:|
| Parties | $118$ | $384$ | $371$ | $127$ |

**3.** Calculer la fréquence des parties gagnées. Est-elle cohérente avec la probabilité trouvée à la question 2 ?

**4.** Calculer le nombre moyen de « pile » par partie dans cette simulation. Un élève s'étonne : « On ne peut pas obtenir une fois et demie pile. » Que lui répondre ?`,
        corrige: r`**1.** On peut saisir ${f('=B2+C2+D2')} ou ${f('=SOMME(B2:D2)')}. Chaque « pile » compte pour $1$ et chaque « face » pour $0$ : la somme est le nombre de « pile ». Pour la partie $1$, la formule donne $1 + 0 + 1 = 2$ : cette partie est gagnée.

:::remarque Sur un vrai tableur
Les nombres donnés par ${f('ALEA.ENTRE.BORNES')} sont tirés de nouveau à chaque saisie dans la feuille. Dès que l'on valide la formule de la cellule E2, les colonnes B, C et D peuvent donc afficher d'autres valeurs que celles de l'énoncé.
:::

**2.** Chaque lancer a deux issues équiprobables. Il y a $2 \times 2 \times 2 = 8$ issues équiprobables : PPP, PPF, PFP, FPP, PFF, FPF, FFP et FFF.

• Trois issues donnent exactement deux « pile » : PPF, PFP et FPP. La probabilité de gagner est $\dfrac{3}{8} = 0{,}375$.
• « Obtenir au moins une fois pile » est le contraire de « n'obtenir que des faces ». Sa probabilité est $1 - \dfrac{1}{8} = \dfrac{7}{8}$.

**3.** La fréquence des parties gagnées est $\dfrac{371}{1\,000} = 0{,}371$, soit $37{,}1\,\%$. La probabilité est $37{,}5\,\%$ : l'écart n'est que de $0{,}4$ point. C'est **cohérent** : sur un grand nombre de parties, la fréquence observée est en général proche de la probabilité.

**4.** Le nombre total de « pile » est
$$\begin{aligned} &0 \times 118 + 1 \times 384 + 2 \times 371 + 3 \times 127 \\ &= 1\,507. \end{aligned}$$
La moyenne est $\dfrac{1\,507}{1\,000} = 1{,}507$, soit environ $1{,}5$ « pile » par partie.

L'élève a raison sur un point : aucune partie ne donne $1{,}5$ « pile ». Mais une moyenne n'est pas forcément une valeur de la série. Elle indique le nombre total de « pile » réparti également entre toutes les parties : environ $3$ « pile » pour deux parties. Ce résultat est attendu, car une pièce équilibrée donne « pile » à peu près une fois sur deux, et $3 \times \dfrac{1}{2} = 1{,}5$.`,
        bareme: ['Question 1 : 0,5 point', 'Question 2 : 1 point, 0,5 pour chaque probabilité', 'Question 3 : 0,5 point', 'Question 4 : 0,5 point'],
        conseils: r`Écrire les issues dans un ordre méthodique, ou avec un arbre, pour n'en oublier aucune. Attention : les quatre nombres de « pile » possibles ($0$, $1$, $2$ et $3$) ne sont pas équiprobables.`
      }
    ]
  });

  window.MATHS_SUJETS.filter((s) => s.level === 'crpe').forEach((s) => s.parties.forEach((p) => {
    for (const k of ['enonce', 'corrige', 'conseils']) p[k] = lier(p[k]);
  }));
})();
