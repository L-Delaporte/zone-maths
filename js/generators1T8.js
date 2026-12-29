/**
 * Exercices générés du chapitre 1T8 « Géométrie et arts appliqués » (1re technologique, série STD2A) :
 * polygones réguliers, frises et pavages, raccordements, perspective cavalière, repérage dans l'espace,
 * sections planes du cube et du cylindre, ellipses.
 *
 * generate1T8(palier) est appelé par le repli générique de generateForChapter (js/generatorsCore.js).
 * L'aria-label de chaque figure la décrit exactement : il sert aux lecteurs d'écran et au recalcul
 * indépendant de scripts/tests/test_1T8.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const rnd = (a, b, not = []) => G.randInt(a, b, not);
  const pick = (list) => G.randChoice(list);
  const D = (v) => G.formatDecimal(v);
  const DT = (v) => G.formatDecimal(v, { text: true });
  const R = (v) => Math.round(v * 100) / 100;
  const dixieme = (v) => Math.round(v * 10) / 10;
  const rad = (t) => t * Math.PI / 180;
  const INK = 'var(--text-main, #0f172a)';
  const SOFT = 'var(--text-muted, #64748b)';
  const BLUE = 'var(--primary, #2563eb)';
  const RED = 'var(--fig-rouge, #dc2626)';
  const EX_RAC = '\n\n*Donner la valeur exacte, par exemple 11√5 ou 11sqrt(5).*';
  const EX_SOMME = '\n\n*Donner la valeur exacte, par exemple 11√5 + 7.*';
  const EX_PI = '\n\n*Donner la valeur exacte, par exemple 11π ou 11pi.*';

  // Racines carrées : √n = a√b, avec b sans facteur carré
  const racine = (n) => {
    let a = 1, b = n;
    for (let k = 2; k * k <= b; k++) while (b % (k * k) === 0) { b /= k * k; a *= k; }
    return [a, b];
  };
  const racTex = (n) => { const [a, b] = racine(n); return b === 1 ? String(a) : `${a === 1 ? '' : a}\\sqrt{${b}}`; };
  const racTxt = (n) => { const [a, b] = racine(n); return b === 1 ? String(a) : `${a === 1 ? '' : a}√${b}`; };

  // Briques SVG (aucun identifiant : ils se répéteraient d'une figure à l'autre)
  const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
  const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
  const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
  const pts = (list) => list.map(([x, y]) => `${R(x)},${R(y)}`).join(' ');
  const poly = (list, o = {}) => `<polygon points="${pts(list)}" fill="${o.fill || 'none'}" fill-opacity="${o.f || 0.22}" stroke="${o.c || INK}" stroke-width="${o.w === undefined ? 2 : o.w}" stroke-linejoin="round"/>`;
  const path = (d, o = {}) => `<path d="${d}" fill="${o.fill || 'none'}" fill-opacity="${o.f || 0.22}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
  const ligne = (list, o) => path(`M ${list.map(([x, y]) => `${R(x)} ${R(y)}`).join(' L ')}`, o);
  const cercle = (x, y, r, o = {}) => `<circle cx="${R(x)}" cy="${R(y)}" r="${R(r)}" fill="${o.fill || 'none'}" fill-opacity="${o.f || 0.22}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"/>`;
  const dot = (x, y, c = INK) => `<circle cx="${R(x)}" cy="${R(y)}" r="3.4" fill="${c}"/>`;
  /** Position à la distance r du centre, angle en degrés depuis le haut, dans le sens des aiguilles d'une montre */
  const polar = (cx, cy, r, t) => [cx + r * Math.sin(rad(t)), cy - r * Math.cos(rad(t))];

  const NOMS = { 3: 'triangle équilatéral', 4: 'carré', 5: 'pentagone régulier', 6: 'hexagone régulier', 8: 'octogone régulier', 9: 'ennéagone régulier', 10: 'décagone régulier', 12: 'dodécagone régulier', 15: 'polygone régulier à 15 côtés', 18: 'polygone régulier à 18 côtés', 20: 'polygone régulier à 20 côtés' };
  const unNom = (n) => `un ${NOMS[n]}`;

  /** Polygone régulier de centre O ; le côté [AB] est en bas, H est le milieu de [AB] */
  const figPoly = (n, o = {}) => {
    const cx = 115, cy = 106, K = 82, d = 180 / n;
    const P = Array.from({ length: n }, (_, k) => polar(cx, cy, K, 180 + d + k * 2 * d));
    const A = polar(cx, cy, K, 180 + d), B = polar(cx, cy, K, 180 - d), H = [cx, (A[1] + B[1]) / 2];
    const la = polar(cx, cy, K + 14, 180 + d), lb = polar(cx, cy, K + 14, 180 - d);
    const infos = [o.r && `OA = ${DT(o.r)} cm`, o.c && `AB = ${DT(o.c)} cm`].filter(Boolean).join(' et ');
    return svg(230, 226, `Polygone régulier à ${n} côtés, de centre O. A et B sont deux sommets consécutifs.${o.H ? ' H est le milieu de [AB].' : ''}${infos ? ` ${infos}.` : ''}`,
      cercle(cx, cy, K, { c: SOFT, w: 1 }) + poly(P, { c: BLUE, w: 2.4 }) + poly([[cx, cy], A, B], { fill: BLUE, c: INK, w: 1.8 })
      + (o.H ? L(cx, cy, H[0], H[1], { c: RED }) + ligne([[H[0] - 8, H[1]], [H[0] - 8, H[1] - 8], [H[0], H[1] - 8]], { c: RED, w: 1.3 }) + T(H[0], H[1] + 15, 'H') : '')
      + dot(cx, cy) + dot(A[0], A[1]) + dot(B[0], B[1]) + T(cx, cy - 9, 'O') + T(la[0] - 2, la[1] + 6, 'A') + T(lb[0] + 2, lb[1] + 6, 'B')
      + (infos ? T(cx, 219, infos.replace(' et ', ' ; '), { s: 13, c: RED }) : ''));
  };

  /** Solide dans le repère (A ; AB, AD, AE) : x vers la droite, y fuyante, z vers le haut */
  const S3 = { A: [0, 0, 0], B: [1, 0, 0], C: [1, 1, 0], D: [0, 1, 0], E: [0, 0, 1], F: [1, 0, 1], G: [1, 1, 1], H: [0, 1, 1] };
  const DEC = { A: [-12, 14], B: [6, 17], C: [14, 6], D: [-10, -6], E: [-13, 0], F: [-10, -8], G: [12, -4], H: [-6, -9] };
  const pos = ([x, y, z]) => [40 + 130 * x + 62 * y, 206 - 130 * z - 46 * y];
  const mix = (p, q, t) => p.map((v, i) => v + t * (q[i] - v));
  /** Côté de section : plein sur une face visible (avant, droite, dessus), en tirets sinon */
  const visible = (p, q) => (p[1] === 0 && q[1] === 0) || (p[0] === 1 && q[0] === 1) || (p[2] === 1 && q[2] === 1);
  const figCube = (label, o = {}) => {
    const e = (p, q, d) => { const [a, b] = pos(S3[p]), [c, f] = pos(S3[q]); return L(a, b, c, f, d ? { d: '5 4', c: SOFT, w: 1.6 } : {}); };
    const S = o.section || [];
    return svg(262, 234, label,
      (S.length ? `<polygon points="${pts(S.map(pos))}" fill="${BLUE}" fill-opacity="0.25" stroke="none"/>` : '')
      + ['AB', 'BC', 'AE', 'BF', 'CG', 'EF', 'FG', 'GH', 'HE'].map((s) => e(s[0], s[1])).join('') + ['AD', 'DC', 'DH'].map((s) => e(s[0], s[1], true)).join('')
      + S.map((p, i) => { const q = S[(i + 1) % S.length], a = pos(p), b = pos(q); return L(a[0], a[1], b[0], b[1], { c: BLUE, w: 2.8, d: visible(p, q) ? '' : '6 4' }); }).join('')
      + (o.seg ? L(...pos(o.seg[0]), ...pos(o.seg[1]), { c: RED, w: 2.4, d: visible(...o.seg) ? '' : '6 4' }) : '')
      + Object.keys(S3).map((k) => { const [x, y] = pos(S3[k]); return T(x + DEC[k][0], y + DEC[k][1], k); }).join('')
      + (o.points || []).map(([nom, p, dx, dy]) => { const [x, y] = pos(p); return dot(x, y, RED) + (nom ? T(x + dx, y + dy, nom, { c: RED }) : ''); }).join(''));
  };

  /** Cylindre de révolution à axe vertical : rayon 62, demi-axe vertical 17, hauteur 130 */
  const CYL = { cx: 155, bas: 172, haut: 42, rx: 62, ry: 17 };
  const cylPos = (t, z) => [CYL.cx + CYL.rx * Math.cos(rad(t)), CYL.bas - (CYL.bas - CYL.haut) * z - CYL.ry * Math.sin(rad(t))];
  const arc = (t1, t2, z) => Array.from({ length: 37 }, (_, i) => { const t = t1 + (t2 - t1) * i / 36; return cylPos(t, z(t)); });
  const figCyl = (label, corps, texte) => {
    const { cx, bas, haut, rx, ry } = CYL;
    return svg(310, 216, label,
      corps + `<ellipse cx="${cx}" cy="${haut}" rx="${rx}" ry="${ry}" fill="none" stroke="${INK}" stroke-width="2"/>`
      + ligne(arc(180, 360, () => 0)) + ligne(arc(0, 180, () => 0), { d: '5 4', c: SOFT, w: 1.6 })
      + L(cx - rx, haut, cx - rx, bas) + L(cx + rx, haut, cx + rx, bas) + T(cx, 210, texte, { s: 13, c: RED }));
  };
  /** Section rectangulaire : la corde du dessous et une génératrice située à l'arrière (angle entre 0° et 180°) sont en tirets */
  const sectionCyl = (t1, t2) => {
    const P = cylPos(t1, 1), Q = cylPos(t2, 1), P0 = cylPos(t1, 0), Q0 = cylPos(t2, 0), arriere = (t) => Math.sin(rad(t)) > 0;
    const bord = (a, b, cache) => L(...a, ...b, { c: BLUE, w: 2.4, d: cache ? '6 4' : '' });
    return `<polygon points="${pts([P, Q, Q0, P0])}" fill="${BLUE}" fill-opacity="0.22" stroke="none"/>` + bord(P, Q) + bord(P, P0, arriere(t1)) + bord(Q, Q0, arriere(t2)) + bord(P0, Q0, true);
  };
  /** Section oblique : ellipse passant à la hauteur z1 (à gauche) et z2 (à droite) */
  const figOblique = (label, texte) => {
    const z = (t) => 0.5 + 0.28 * Math.cos(rad(t)), g = cylPos(180, z(180)), d = cylPos(0, z(0));
    return figCyl(label, `<polygon points="${pts(arc(0, 360, z))}" fill="${BLUE}" fill-opacity="0.25" stroke="none"/>`
      + ligne(arc(180, 360, z), { c: BLUE, w: 2.6 }) + ligne(arc(0, 180, z), { c: BLUE, w: 2.6, d: '6 4' })
      + L(g[0], g[1], d[0], d[1], { c: RED, w: 1.8, d: '4 3' }) + dot(g[0], g[1]) + dot(d[0], d[1]) + T(g[0] - 13, g[1] + 5, 'P') + T(d[0] + 14, d[1] + 5, 'Q'), texte);
  };

  const quadrillage = (nx, ny, u, x0 = 10, y0 = 10) => {
    let s = '';
    for (let x = 0; x <= nx; x++) s += L(x0 + x * u, y0, x0 + x * u, y0 + ny * u, { c: SOFT, w: 0.5 });
    for (let y = 0; y <= ny; y++) s += L(x0, y0 + y * u, x0 + nx * u, y0 + y * u, { c: SOFT, w: 0.5 });
    return s;
  };

  const exo = (titre, competence, o) => Object.assign({ type: 'exact', title: titre, skill: competence }, o);

  // Motifs sans symétrie, sur quadrillage : [nom, sommets, largeur, hauteur]
  const MOTIFS = [
    ['en forme de L', [[0, 0], [2, 0], [2, 1], [1, 1], [1, 3], [0, 3]], 2, 3],
    ['triangulaire', [[0, 0], [3, 0], [0, 2]], 3, 2],
    ['en forme de drapeau', [[0, 0], [1, 0], [1, 1], [3, 1], [3, 3], [0, 3]], 3, 3],
    ['à quatre côtés', [[0, 0], [3, 0], [2, 2], [0, 1]], 3, 2]
  ];
  const figFrise = (label, copies, largeur, haut) => {
    const u = Math.min(18, 340 / largeur);
    return svg(R(20 + largeur * u), R(20 + (haut + 2) * u), label, quadrillage(largeur, haut + 2, u)
      + copies.map(({ p, c }) => poly(p.map(([x, y]) => [10 + x * u, 10 + (haut + 1 - y) * u]), { fill: c, c, w: 1.8, f: 0.35 })).join(''));
  };

  // ------------------------------------------------------------------ Palier 1
  const angleCentre = () => {
    const n = pick([3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36]), a = 360 / n;
    const enonce = n <= 12 && Math.random() < 0.6
      ? `${figPoly(n)}$A$ et $B$ sont deux sommets consécutifs d'${unNom(n)} de centre $O$. Quelle est la mesure de l'angle $\\widehat{AOB}$, en degrés ?`
      : `${pick([`Une rosace est formée de $${n}$ motifs identiques, régulièrement répartis`, `Un vitrail circulaire est formé de $${n}$ secteurs identiques, régulièrement répartis`, `Une assiette est décorée de $${n}$ fleurs identiques, régulièrement réparties`])} autour de son centre $O$. De quel angle, en degrés, faut-il tourner autour de $O$ pour passer d'un élément au suivant ?`;
    return exo('Angle au centre d\'un polygone régulier', 'Calculer un angle dans une figure régulière', {
      statement: enonce, answer: String(a),
      hint1: 'Un tour complet autour du centre mesure $360^\\circ$.', hint2: `Ce tour complet est partagé en $${n}$ angles égaux.`,
      solution: `Le tour complet est partagé en $${n}$ angles égaux : $\\dfrac{360}{${n}} = ${a}$.\n\nL'angle mesure $${a}^\\circ$.`
    });
  };

  const nombreCotes = () => {
    const n = pick([3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36, 40, 45]), a = 360 / n;
    return exo('Nombre de côtés à partir de l\'angle au centre', 'Relier angle au centre et nombre de côtés', {
      statement: pick([
        `Dans un polygone régulier de centre $O$, deux sommets consécutifs $A$ et $B$ vérifient $\\widehat{AOB} = ${a}^\\circ$. Combien ce polygone a-t-il de côtés ?`,
        `Une styliste construit une rosace en répétant un pétale par des rotations successives de $${a}^\\circ$ autour du même centre, jusqu'à revenir au point de départ. Combien de pétales la rosace compte-t-elle ?`
      ]), answer: String(n),
      hint1: 'Tous ces angles réunis forment un tour complet.', hint2: `Cherche combien de fois $${a}^\\circ$ est contenu dans $360^\\circ$.`,
      solution: `$\\dfrac{360}{${a}} = ${n}$ : il y en a $${n}$.`
    });
  };

  const perimetre = () => {
    const n = pick([3, 5, 6, 8, 9, 10, 12]), c = rnd(3, 48, [2 * n]) / 2, P = n * c, direct = Math.random() < 0.6;
    const objet = pick(['Le cadre d\'un miroir', 'Le bord d\'un plateau', 'Le contour d\'une boîte à bijoux', 'La bordure d\'un carreau de faïence']);
    return exo('Périmètre d\'un polygone régulier', 'Calculer un périmètre ou un côté', {
      statement: direct
        ? `${objet} a la forme d'un ${NOMS[n]} de côté $${D(c)}$ cm. Quel est son périmètre, en centimètres ?`
        : `${objet} a la forme d'un ${NOMS[n]} de périmètre $${D(P)}$ cm. Quelle est la longueur d'un côté, en centimètres ?`,
      answer: DT(direct ? P : c),
      hint1: 'Tous les côtés d\'un polygone régulier ont la même longueur.', hint2: `Compte les côtés : il y en a $${n}$.`,
      solution: direct ? `Il y a $${n}$ côtés de même longueur : $${n} \\times ${D(c)} = ${D(P)}$.\n\nLe périmètre est $${D(P)}$ cm.` : `Il y a $${n}$ côtés de même longueur : $${D(P)} \\div ${n} = ${D(c)}$.\n\nUn côté mesure $${D(c)}$ cm.`
    });
  };

  const friseSimple = () => {
    const [nom, M, w, h] = pick(MOTIFS), p = w + rnd(1, 4), c = pick([BLUE, RED]);
    const copies = [0, 1, 2, 3].map((k) => ({ p: M.map(([x, y]) => [x + 1 + k * p, y]), c }));
    return exo('Translation d\'une frise', 'Analyser une frise et la translation qui la produit', {
      statement: `Cette frise se prolonge indéfiniment à gauche et à droite.${figFrise(`Frise sur un quadrillage : un même motif ${nom}, toujours dans la même position, commence aux graduations ${[0, 1, 2, 3].map((k) => 1 + k * p).join(', ')}.`, copies, 3 * p + w + 2, h)}Quelle est la longueur, en carreaux, de la plus petite translation vers la droite qui superpose la frise à elle-même ?`,
      answer: String(p),
      hint1: 'Choisis un point du motif et cherche le même point sur le motif suivant.', hint2: 'Compte les carreaux entre ces deux points : la largeur du motif seul ne suffit pas, il faut aussi l\'espace vide.',
      solution: `D'un motif au suivant, chaque point avance de $${p}$ carreaux ($${w}$ pour le motif et $${p - w}$ pour l'espace vide).\n\nLa plus petite translation a pour longueur $${p}$ carreaux.`
    });
  };

  const figPave = (a, b, c) => {
    const u = 130 / Math.max(a, c, 0.62 * b), W = a * u, F = b * u * 0.5, Hh = c * u;
    const P = ([x, y, z]) => [34 + W * x + F * y, 24 + Hh + F * 0.72 - Hh * z - F * 0.72 * y];
    const e = (s, d) => { const [x1, y1] = P(S3[s[0]]), [x2, y2] = P(S3[s[1]]); return L(x1, y1, x2, y2, d ? { d: '5 4', c: SOFT, w: 1.6 } : {}); };
    return svg(R(W + F + 74), R(Hh + F * 0.72 + 72), `Pavé droit ABCDEFGH en perspective cavalière, de base ABCD, avec E au-dessus de A. AB = ${a}, AD = ${b} et AE = ${c}.`,
      ['AB', 'BC', 'AE', 'BF', 'CG', 'EF', 'FG', 'GH', 'HE'].map((s) => e(s)).join('') + ['AD', 'DC', 'DH'].map((s) => e(s, true)).join('')
      + Object.keys(S3).map((k) => { const [x, y] = P(S3[k]); return T(x + DEC[k][0], y + (k === 'F' ? 17 : DEC[k][1]), k); }).join('')
      + T((W + F + 74) / 2, Hh + F * 0.72 + 64, `AB = ${a} ; AD = ${b} ; AE = ${c}`, { s: 13, c: RED }));
  };
  const coordPave = () => {
    const a = rnd(3, 8), b = rnd(2, 7, [a]), c = rnd(2, 8, [a, b]), k = pick(['B', 'C', 'D', 'E', 'F', 'G', 'H', 'C', 'F', 'G', 'H', 'G']);
    const v = [a, b, c].map((l, i) => l * S3[k][i]);
    return exo('Coordonnées d\'un sommet d\'un pavé droit', 'Repérer un point dans l\'espace', {
      statement: `${figPave(a, b, c)}On choisit le repère orthonormal d'origine $A$ : l'axe des abscisses porte $[AB)$, l'axe des ordonnées porte $[AD)$ et l'axe des cotes porte $[AE)$.\n\nQuelles sont les coordonnées du point $${k}$ ?\n\n*Écrire les trois coordonnées entre parenthèses, séparées par des points-virgules.*`,
      answer: `(${v.join(';')})`,
      hint1: `Pars de $A$ et rejoins $${k}$ en suivant les arêtes : d'abord vers la droite, puis en profondeur, puis vers le haut.`, hint2: 'Un déplacement qui n\'a pas lieu donne une coordonnée nulle.',
      solution: `Pour aller de $A$ à $${k}$, on avance de $${v[0]}$ selon $[AB)$, de $${v[1]}$ selon $[AD)$ et de $${v[2]}$ selon $[AE)$ : $${k}(${v.join(' ; ')})$.`
    });
  };

  const fuyante = () => {
    const k = pick([0.4, 0.5, 0.6, 0.7, 0.8]), l = rnd(2, 24) / 2, d = Math.round(l * k * 100) / 100, direct = Math.random() < 0.6;
    const objet = pick(['Un cube en bois', 'Une boîte', 'Un socle de sculpture', 'Un meuble miniature']);
    return exo('Longueur d\'une fuyante', 'Utiliser le coefficient de réduction d\'une perspective cavalière', {
      statement: direct
        ? `${objet} est dessiné${objet.startsWith('Une') ? 'e' : ''} en perspective cavalière, à l'échelle $1$, avec un coefficient de réduction de $${D(k)}$ sur les fuyantes. Une arête perpendiculaire au plan du dessin mesure en réalité $${D(l)}$ cm. Quelle longueur, en centimètres, faut-il lui donner sur le dessin ?`
        : `${objet} est dessiné${objet.startsWith('Une') ? 'e' : ''} en perspective cavalière, à l'échelle $1$, avec un coefficient de réduction de $${D(k)}$ sur les fuyantes. Sur le dessin, une arête perpendiculaire au plan du dessin mesure $${D(d)}$ cm. Quelle est sa longueur réelle, en centimètres ?`,
      answer: DT(direct ? d : l),
      hint1: 'Le coefficient de réduction permet de passer de la longueur réelle à la longueur dessinée, sur les fuyantes seulement.', hint2: direct ? 'La fuyante dessinée est plus courte que l\'arête réelle : multiplie par le coefficient.' : 'La longueur réelle est plus grande que la longueur dessinée : divise par le coefficient.',
      solution: direct ? `Longueur dessinée : $${D(l)} \\times ${D(k)} = ${D(d)}$ cm.` : `Longueur réelle : $${D(d)} \\div ${D(k)} = ${D(l)}$ cm.\n\n*Vérification :* $${D(l)} \\times ${D(k)} = ${D(d)}$.`
    });
  };

  const rapport = () => {
    const q = pick([2, 3, 4, 5]), p = q === 2 ? 1 : pick([1, 2, 3, 4].filter((x) => x < q && G.gcd(x, q) === 1)), m = rnd(4, 18) / 10, s = pick(['AB', 'BC', 'AE', 'FG', 'CG', 'EH']);
    const L1 = Math.round(q * m * 100) / 100, v = Math.round(p * m * 100) / 100;
    const quoi = q === 2 ? `$M$ est le milieu de l'arête $[${s}]$` : `$M$ est le point de l'arête $[${s}]$ tel que $${s[0]}M = \\dfrac{${p}}{${q}}\\,${s}$`;
    return exo('Rapport de longueurs sur un dessin en perspective', 'Utiliser les rapports conservés par la perspective cavalière', {
      statement: `$ABCDEFGH$ est un cube. Dans l'espace, ${quoi}. Sur un dessin en perspective cavalière, le segment qui représente $[${s}]$ mesure $${D(L1)}$ cm. À quelle distance du point $${s[0]}$, en centimètres, faut-il placer $M$ sur ce segment ?`,
      answer: DT(v),
      hint1: 'Une projection parallèle conserve les milieux et les rapports de longueurs sur une même droite.', hint2: 'La longueur réelle de l\'arête n\'est pas utile : travaille avec la longueur du segment dessiné.',
      solution: `Le rapport est conservé sur le dessin : la distance cherchée vaut $\\dfrac{${p}}{${q}} \\times ${D(L1)} = ${D(v)}$ cm.`
    });
  };

  // Cube, face avant parallèle à la feuille, fuyantes à a°, coefficient compris entre 0,4 et 0,7 : [affirmation, vraie ?, explication, famille]
  const AFFIRMATIONS = (a) => [
    ['Le milieu d\'une arête est dessiné au milieu du segment.', true, 'Une projection parallèle conserve les milieux.', 'milieu'],
    ['Deux arêtes parallèles sont dessinées par deux segments parallèles.', true, 'Une projection parallèle conserve le parallélisme.', 'parallèle'],
    ['La face avant est dessinée par un carré.', true, 'Une figure parallèle à la feuille garde sa forme.', 'avant'],
    ['Deux droites qui ont un point commun dans l\'espace en ont un aussi sur le dessin.', true, 'L\'image du point commun est sur les deux droites dessinées : les contacts sont conservés.', 'commun'],
    ['Trois points alignés dans l\'espace restent alignés sur le dessin.', true, 'Une projection parallèle conserve l\'alignement.', 'aligné'],
    ['Un point situé au tiers d\'une arête est dessiné au tiers du segment.', true, 'Les rapports de longueurs sur une même droite sont conservés.', 'tiers'],
    ['Un cercle tangent à une arête est dessiné par une courbe tangente au segment.', true, 'Les contacts sont conservés, donc les tangences aussi.', 'tangent'],
    ['Le centre d\'une face est dessiné là où se coupent les diagonales dessinées.', true, 'Le centre est le milieu des deux diagonales, et les milieux sont conservés.', 'centre'],
    ['La face du dessus est dessinée par un parallélogramme.', true, 'Les côtés opposés du carré sont parallèles, et le parallélisme est conservé.', 'dessus'],
    ['Un cercle de la face avant est dessiné par un cercle.', true, 'Une figure parallèle à la feuille garde sa forme.', 'cercle'],
    ['Les quatre fuyantes sont dessinées avec la même longueur.', true, 'Elles sont parallèles et de même longueur : la même réduction s\'applique aux quatre.', 'longueur'],
    ['La face arrière est dessinée aussi grande que la face avant.', true, 'La face arrière est aussi parallèle à la feuille : en perspective cavalière, l\'éloignement ne réduit pas les dimensions.', 'arrière'],
    ['Un angle droit de la face avant est dessiné par un angle droit.', true, 'Une figure parallèle à la feuille garde sa forme, donc ses angles.', 'angle'],
    ['Une fuyante est dessinée plus courte qu\'une arête de la face avant.', true, 'Les deux arêtes ont la même longueur réelle, mais le coefficient de réduction, plus petit que $1$, raccourcit les fuyantes.', 'longueur'],
    ['Tous les angles droits du cube sont dessinés par des angles droits.', false, 'Sur les faces du dessus et de droite, les angles droits sont déformés.', 'angle'],
    ['Une fuyante est dessinée perpendiculairement aux arêtes de la face avant.', false, `Dans l'espace, elles sont perpendiculaires. Sur le dessin, la fuyante fait un angle de $${a}^\\circ$ avec l'horizontale.`, 'angle'],
    ['Toutes les arêtes sont dessinées avec la même longueur.', false, 'Les fuyantes sont réduites, les arêtes de la face avant ne le sont pas.', 'longueur'],
    ['Deux segments de même longueur dans l\'espace sont toujours dessinés avec la même longueur.', false, 'Une arête de la face avant et une fuyante ont la même longueur réelle, mais la fuyante est réduite sur le dessin.', 'longueur'],
    ['Un cercle de la face du dessus est dessiné par un cercle.', false, 'Sur une face fuyante, le cercle est représenté par une ellipse.', 'cercle'],
    ['Deux droites qui se coupent sur le dessin se coupent forcément dans l\'espace.', false, 'L\'une peut passer devant l\'autre sans la toucher : le croisement n\'existe alors que sur le dessin.', 'commun'],
    ['La face du dessus est dessinée par un carré.', false, 'C\'est un parallélogramme : ses côtés n\'ont pas la même longueur, et ses angles ne sont pas droits.', 'dessus'],
    ['Les diagonales de la face du dessus sont dessinées avec la même longueur.', false, 'Cette face est dessinée par un parallélogramme non rectangle : l\'une des diagonales est plus longue que l\'autre.', 'dessus'],
    ['Les diagonales de la face du dessus sont dessinées perpendiculaires.', false, 'Elles sont perpendiculaires dans l\'espace, mais une face fuyante ne conserve pas les angles.', 'dessus'],
    ['La face de droite est dessinée par un rectangle.', false, `Ses angles ne sont pas droits sur le dessin : les fuyantes sont inclinées à $${a}^\\circ$.`, 'droite'],
    ['La face arrière est dessinée plus petite que la face avant.', false, 'Les deux faces sont parallèles à la feuille : elles sont dessinées de la même taille, même si l\'une est plus loin.', 'arrière'],
    ['Deux points différents du cube sont toujours dessinés à deux endroits différents.', false, 'Un point peut en cacher un autre : les deux sont alors dessinés au même endroit.', 'cache'],
    ['Prolongées, les fuyantes se rejoignent en un même point.', false, 'Les fuyantes sont parallèles dans l\'espace, donc sur le dessin aussi. Le point de fuite appartient à une autre perspective.', 'parallèle'],
    ['Un triangle équilatéral tracé sur la face du dessus est dessiné par un triangle équilatéral.', false, 'Une face fuyante est déformée : les trois côtés ne sont pas réduits de la même façon.', 'triangle']
  ];
  const vraiFaux = () => {
    const vraie = Math.random() < 0.5, angle = pick([30, 45, 60]), k = pick([0.4, 0.5, 0.6, 0.7]), L = AFFIRMATIONS(angle), bon = pick(L.filter((x) => x[1] === vraie)), autres = [];
    for (const x of G.shuffle(L.filter((y) => y[1] !== vraie))) if (autres.length < 3 && [bon, ...autres].every((y) => y[3] !== x[3])) autres.push(x);
    const choix = G.shuffle([bon, ...autres]);
    return exo('Vrai ou faux : la perspective cavalière', 'Connaître ce que conserve une projection parallèle', {
      type: 'mcq',
      statement: `${pick(['Un pouf', 'Un luminaire', 'Une boîte', 'Une table basse', 'Un présentoir'])} a la forme d'un cube, que l'on dessine en perspective cavalière. La face avant est parallèle à la feuille, les fuyantes sont inclinées à $${angle}^\\circ$ et le coefficient de réduction est $${D(k)}$.\n\nUne seule de ces affirmations est **${vraie ? 'vraie' : 'fausse'}**. Laquelle ?`,
      options: choix.map((x) => x[0]), correctIndex: choix.indexOf(bon), answer: bon[0], explanations: choix.map((x) => (x === bon ? '' : x[2])),
      hint1: 'Dessine ce cube et compare le dessin avec le solide, une affirmation après l\'autre.', hint2: 'Les milieux, les contacts et le parallélisme sont conservés partout. Les longueurs et les angles ne le sont que sur les faces parallèles à la feuille.',
      solution: `« ${bon[0]} » : c'est l'affirmation ${vraie ? 'vraie' : 'fausse'}. ${bon[2]}\n\nLes trois autres sont ${vraie ? 'fausses' : 'vraies'} :\n${autres.map((x) => `• « ${x[0]} » ${x[2]}`).join('\n')}`
    });
  };

  const sectionAxe = () => {
    const r = rnd(2, 12), h = rnd(5, 30), diam = Math.random() < 0.4;
    const fig = figCyl(`Cylindre de révolution coupé par un plan qui contient son axe. ${diam ? `Diamètre : ${2 * r} cm` : `Rayon : ${r} cm`} ; hauteur : ${h} cm.`,
      sectionCyl(205, 25) + L(CYL.cx, CYL.haut, CYL.cx, CYL.bas, { c: SOFT, w: 1.3, d: '7 3 2 3' }),
      `${diam ? `diamètre ${2 * r} cm` : `rayon ${r} cm`} ; hauteur ${h} cm`);
    return exo('Section d\'un cylindre par un plan contenant l\'axe', 'Représenter une section plane d\'un cylindre en vraie grandeur', {
      statement: `Un cylindre de révolution a pour ${diam ? 'diamètre' : 'rayon'} $${diam ? 2 * r : r}$ cm et pour hauteur $${h}$ cm. On le coupe par un plan qui contient son axe.${fig}Quelle est l'aire de la section, en cm² ?`,
      answer: String(2 * r * h),
      hint1: 'La section est un rectangle : trouve ses deux dimensions.', hint2: 'Un côté est la hauteur du cylindre. L\'autre traverse toute la base en passant par son centre.',
      solution: `La section est un rectangle de dimensions $${h}$ cm (la hauteur) et $${2 * r}$ cm (le diamètre${diam ? '' : `, soit $2 \\times ${r}$`}).\n\nSon aire est $${2 * r} \\times ${h} = ${2 * r * h}$ cm².`
    });
  };

  // ------------------------------------------------------------------ Palier 2
  const cotePoly = () => {
    const n = pick([5, 8, 9, 10, 12]), r = rnd(3, 20), d = 180 / n, v = dixieme(2 * r * Math.sin(rad(d)));
    return exo('Côté d\'un polygone régulier', 'Calculer une longueur dans un polygone régulier', {
      statement: `${figPoly(n, { r, H: true })}On trace ${unNom(n)} inscrit dans un cercle de centre $O$ et de rayon $${r}$ cm. Calculer la longueur $AB$ d'un côté, en centimètres. *Arrondir au dixième.*`,
      answer: DT(v),
      hint1: `Le triangle $OHA$ est rectangle en $H$ et l'angle $\\widehat{AOH}$ est la moitié de l'angle au centre $\\widehat{AOB}$.`, hint2: `$\\widehat{AOH} = ${D(d)}^\\circ$ et $OA = ${r}$ : utilise le sinus pour trouver $AH$, puis double le résultat.`,
      solution: `$\\widehat{AOB} = \\dfrac{360}{${n}} = ${D(2 * d)}^\\circ$, donc $\\widehat{AOH} = ${D(d)}^\\circ$.\n\nDans le triangle $OHA$ rectangle en $H$ : $AH = OA \\times \\sin(${D(d)}^\\circ) = ${r} \\times \\sin(${D(d)}^\\circ)$.\n\n$AB = 2 \\times ${r} \\times \\sin(${D(d)}^\\circ) \\approx ${D(v)}$ cm.`
    });
  };

  const apotheme = () => {
    const n = pick([5, 8, 9, 10, 12]), d = 180 / n, avecRayon = Math.random() < 0.5, x = avecRayon ? rnd(3, 20) : rnd(2, 15);
    const v = dixieme(avecRayon ? x * Math.cos(rad(d)) : x / 2 / Math.tan(rad(d)));
    return exo('Apothème d\'un polygone régulier', 'Calculer la distance du centre à un côté', {
      statement: `${figPoly(n, avecRayon ? { r: x, H: true } : { c: x, H: true })}$O$ est le centre d'${unNom(n)} et $H$ est le milieu du côté $[AB]$. On sait que $${avecRayon ? 'OA' : 'AB'} = ${x}$ cm. Calculer $OH$, en centimètres. *Arrondir au dixième.*`,
      answer: DT(v),
      hint1: 'Travaille dans le triangle $OHA$, rectangle en $H$, avec la moitié de l\'angle au centre.', hint2: avecRayon ? `$\\widehat{AOH} = ${D(d)}^\\circ$ ; on connaît l'hypoténuse $OA$ et on cherche le côté adjacent : quel rapport choisir ?` : `$\\widehat{AOH} = ${D(d)}^\\circ$ ; on connaît le côté opposé $AH$, moitié de $AB$, et on cherche le côté adjacent : quel rapport choisir ?`,
      solution: `$\\widehat{AOB} = \\dfrac{360}{${n}} = ${D(2 * d)}^\\circ$, donc $\\widehat{AOH} = ${D(d)}^\\circ$.\n\n${avecRayon
        ? `$OH = OA \\times \\cos(${D(d)}^\\circ) = ${x} \\times \\cos(${D(d)}^\\circ) \\approx ${D(v)}$ cm.`
        : `$AH = ${x} \\div 2 = ${D(x / 2)}$ cm et $\\tan(${D(d)}^\\circ) = \\dfrac{AH}{OH}$, donc $OH = \\dfrac{${D(x / 2)}}{\\tan(${D(d)}^\\circ)} \\approx ${D(v)}$ cm.`}`
    });
  };

  const angleInterieur = () => {
    const n = pick([3, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36]), c = 360 / n, a = 180 - c, inverse = Math.random() < 0.4;
    if (inverse) return exo('Angle entre deux côtés d\'un polygone régulier', 'Calculer un angle dans un polygone régulier', {
      statement: `Dans un polygone régulier, deux côtés consécutifs forment un angle de $${a}^\\circ$ à l'intérieur du polygone. Combien ce polygone a-t-il de côtés ?`, answer: String(n),
      hint1: 'L\'angle entre deux côtés consécutifs et l\'angle au centre ont pour somme $180^\\circ$.', hint2: `Calcule l'angle au centre $180 - ${a}$, puis cherche combien de fois il est contenu dans un tour complet.`,
      solution: `Angle au centre : $180 - ${a} = ${c}$, soit $${c}^\\circ$.\n\nNombre de côtés : $\\dfrac{360}{${c}} = ${n}$.`
    });
    return exo('Angle entre deux côtés d\'un polygone régulier', 'Calculer un angle dans un polygone régulier', {
      statement: `${n <= 12 ? figPoly(n) : ''}Quel angle, en degrés, forment deux côtés consécutifs d'${n <= 20 ? unNom(n) : `un polygone régulier à $${n}$ côtés`} (angle mesuré à l'intérieur du polygone) ?`, answer: String(a),
      hint1: 'Partage le polygone en triangles isocèles de sommet le centre : l\'angle cherché est formé de deux angles à la base.', hint2: `L'angle au centre vaut $360 \\div ${n}$, et les deux angles à la base complètent cet angle à $180^\\circ$.`,
      solution: `Angle au centre : $\\dfrac{360}{${n}} = ${c}$, soit $${c}^\\circ$.\n\nDans un triangle isocèle de sommet le centre, les deux angles à la base ont pour somme $180 - ${c} = ${a}$. L'angle entre deux côtés consécutifs réunit deux angles à la base égaux : il mesure $${a}^\\circ$.`
    });
  };

  const TRANSFOS = ['Une translation', 'Une symétrie d\'axe vertical', 'Une symétrie d\'axe horizontal', 'Une symétrie centrale'];
  const transformation = () => {
    const [nom, M, w, h] = pick(MOTIFS), t = rnd(0, 3), e = rnd(1, 3);
    const image = [([x, y]) => [x + w + e, y], ([x, y]) => [2 * w + e - x, y], ([x, y]) => [x, 2 * h + e - y], ([x, y]) => [2 * w + e - x, 2 * h + e - y]][t];
    const M2 = M.map(image), nx = Math.max(...M2.map((p) => p[0]), w) + 2, ny = Math.max(...M2.map((p) => p[1]), h) + 2, u = 20;
    const place = (P) => P.map(([x, y]) => [10 + (x + 1) * u, 10 + (ny - 1 - y) * u]), centre = (P) => place([[P.reduce((s, p) => s + p[0], 0) / P.length, P.reduce((s, p) => s + p[1], 0) / P.length]])[0];
    const dit = (P) => P.map(([x, y]) => `(${x} ; ${y})`).join(', '), c1 = centre(M), c2 = centre(M2);
    const POURQUOI = [
      'Le motif garde exactement la même position : il a seulement glissé.',
      'Le motif est retourné comme dans un miroir vertical : la gauche et la droite sont échangées, le haut reste en haut.',
      'Le motif est retourné comme dans un miroir horizontal : le haut et le bas sont échangés, la gauche reste à gauche.',
      'Le motif a fait un demi-tour : le haut et le bas sont échangés, la gauche et la droite aussi.'
    ];
    return exo('Reconnaître la transformation d\'un motif', 'Analyser une figure construite par répétition d\'une transformation', {
      type: 'mcq',
      statement: `Un motif ${nom} est répété pour créer un décor.${svg(20 + nx * u, 20 + ny * u, `Deux motifs sur un quadrillage. Motif 1, de sommets ${dit(M)}. Motif 2, de sommets correspondants ${dit(M2)}.`,
        quadrillage(nx, ny, u) + poly(place(M), { fill: BLUE, c: BLUE, f: 0.35 }) + poly(place(M2), { fill: RED, c: RED, f: 0.35 }) + T(c1[0], c1[1] + 5, '1') + T(c2[0], c2[1] + 5, '2'))}Quelle transformation fait passer du motif 1 au motif 2 ?`,
      options: TRANSFOS.slice(), correctIndex: t, answer: TRANSFOS[t],
      hint1: 'Observe si la gauche et la droite sont échangées, puis si le haut et le bas sont échangés.', hint2: 'Un glissement n\'échange rien ; un miroir échange un seul des deux couples ; un demi-tour échange les deux.',
      solution: `${POURQUOI[t]}\n\nC'est ${TRANSFOS[t].charAt(0).toLowerCase()}${TRANSFOS[t].slice(1)}.`
    });
  };

  const friseAlternee = () => {
    const [nom, M, w, h] = pick(MOTIFS), s = pick([3, 4, 5, 6].filter((v) => v > w)), miroir = Math.random() < 0.5, c = pick([BLUE, RED]);
    const autre = (([x, y]) => (miroir ? [x, h - y] : [w - x, h - y])), trois = 2 * s + w < 14 && Math.random() < 0.4;
    // la pièce répétée : deux motifs (un de chaque sens) ou trois (deux dans un sens, puis un dans l'autre)
    const e = pick([1, 2, 3, 4].filter((v) => !trois || 2 * s + w + v <= 14)), dernier = w + e, debuts = trois ? [0, s, 2 * s] : [0, s], p = debuts[debuts.length - 1] + dernier;
    const places = [0, 1].flatMap((k) => debuts.map((x, i) => [1 + k * p + x, i === debuts.length - 1])).concat([[1 + 2 * p, false]]), ou = (t) => places.filter((m) => m[1] === t).map((m) => m[0]).join(', ');
    const copies = places.map(([x0, t]) => ({ p: M.map((q) => (t ? autre(q) : q)).map(([x, y]) => [x + x0, y]), c })), sens = miroir ? 'retourné par une symétrie d\'axe horizontal' : 'tourné d\'un demi-tour';
    return exo('Frise à motifs alternés', 'Rechercher un motif élémentaire et la translation d\'une frise', {
      statement: `Cette frise se prolonge indéfiniment à gauche et à droite, avec la même régularité.${figFrise(`Frise sur un quadrillage : un motif ${nom} commence aux graduations ${ou(false)} ; le même motif, ${sens}, commence aux graduations ${ou(true)}.`, copies, 2 * p + w + 2, h)}Quelle est la longueur, en carreaux, de la plus petite translation vers la droite qui superpose la frise à elle-même ?`,
      answer: String(p),
      hint1: 'Une translation ne retourne jamais une figure. Repère d\'abord les motifs qui sont dans la même position.', hint2: 'Cherche le groupe de motifs qui se répète, puis compte les carreaux entre le début d\'un groupe et le début du suivant.',
      solution: `${trois ? `Le groupe qui se répète compte trois motifs : deux dans la même position, puis un ${sens}.` : `Le groupe qui se répète compte deux motifs : un motif, puis le même ${sens}.`}\n\nDu début d'un groupe au début du suivant, on avance de $${debuts.slice(1).map(() => s).join(' + ')} + ${dernier} = ${p}$ carreaux.\n\nLa plus petite translation a pour longueur $${p}$ carreaux.`
    });
  };

  const QUADS = [[1, 2, 2], [2, 3, 6], [1, 4, 8], [4, 4, 7], [2, 6, 9], [6, 6, 7], [2, 4, 4], [3, 6, 6], [2, 10, 11], [3, 4, 12], [2, 5, 14], [4, 6, 12]];
  const distance = () => {
    const d = G.shuffle(pick(QUADS)).map((v) => v * pick([1, -1])), A = [0, 1, 2].map((i) => rnd(Math.max(0, -d[i]), Math.max(0, -d[i]) + 4)), B = A.map((v, i) => v + d[i]);
    const s2 = d.reduce((s, v) => s + v * v, 0), l = Math.round(Math.sqrt(s2)), [P, Q] = pick([['A', 'B'], ['M', 'N'], ['E', 'F']]);
    const objet = pick(['Une barre rectiligne relie', 'Un fil tendu relie', 'Un tube droit relie']);
    const t = (v) => (v < 0 ? `(${v})` : v);
    return exo('Distance entre deux points de l\'espace', 'Calculer une distance dans un repère orthonormal de l\'espace', {
      statement: `La structure d'une lampe est modélisée dans un repère orthonormal de l'espace, d'unité $1$ dm. ${objet} les points $${P}(${A.join(' ; ')})$ et $${Q}(${B.join(' ; ')})$. Calculer sa longueur, en décimètres.`,
      answer: String(l),
      hint1: 'Calcule d\'abord la différence des abscisses, celle des ordonnées et celle des cotes.', hint2: `Ajoute les carrés des trois différences : tu obtiens $${P}${Q}^2$.`,
      solution: `Les différences de coordonnées sont $${d[0]}$, $${d[1]}$ et $${d[2]}$.\n\n$${P}${Q}^2 = ${d.map((v) => `${t(v)}^2`).join(' + ')} = ${d.map((v) => v * v).join(' + ')} = ${s2}$, donc $${P}${Q} = \\sqrt{${s2}} = ${l}$ dm.`
    });
  };

  const pointDessin = () => {
    const [s, p, q] = pick([[2, 1, 1], [3, 1, 1], [3, 2, 1], [4, 1, 1], [4, 2, 1], [3, 1, 2]]), M = [rnd(0, 4), rnd(1, 4), rnd(0, 4)], X = s * M[0] + p * M[1], Y = s * M[2] + q * M[1];
    const u = 20, nx = 7, ny = 6, P = (x, y) => [10 + (x + 1) * u, 10 + (ny - 1 - y) * u];
    const axe = (x, y, k, nom, dx, dy) => { const [a, b] = P(0, 0), [c, d] = P(x, y), [e, f] = P(x * k, y * k); return L(a, b, e, f, { w: 1.4 }) + dot(c, d, RED) + T(c + dx, d + dy, nom, { c: RED }); };
    return exo('Placer un point sur un quadrillage en perspective', 'Utiliser la représentation en perspective cavalière d\'un quadrillage', {
      statement: `Le repère orthonormal $(O ; I, J, K)$ de l'espace est dessiné en perspective cavalière sur un quadrillage.${svg(20 + nx * u, 20 + ny * u, `Repère dessiné sur un quadrillage, positions comptées en carreaux depuis O. I(${s} ; 0), J(${p} ; ${q}) et K(0 ; ${s}).`,
        quadrillage(nx, ny, u) + axe(s, 0, 5 / s, 'I', 0, 16) + axe(p, q, 1.8, 'J', 11, 12) + axe(0, s, 4.6 / s, 'K', -10, 5) + dot(...P(0, 0)) + T(P(0, 0)[0] - 9, P(0, 0)[1] + 15, 'O'))}Pour aller de $O$ à $I$, on avance de $${s}$ carreaux vers la droite. Pour aller de $O$ à $J$, on avance de $${p}$ vers la droite et de $${q}$ vers le haut. Pour aller de $O$ à $K$, on monte de $${s}$ carreaux.\n\nLe point $M$ a pour coordonnées $(${M.join(' ; ')})$ dans l'espace. En partant de $O$, de combien de carreaux faut-il avancer vers la droite, puis monter, pour le placer sur le dessin ?\n\n*Répondre par un couple : (vers la droite ; vers le haut).*`,
      answer: `(${X};${Y})`,
      hint1: 'Avance selon chaque axe, une coordonnée après l\'autre : $x$ fois le trajet de $O$ à $I$, puis $y$ fois celui de $O$ à $J$, puis $z$ fois celui de $O$ à $K$.', hint2: 'La profondeur compte deux fois : elle décale le point vers la droite et vers le haut.',
      solution: `Vers la droite : $${M[0]} \\times ${s} + ${M[1]} \\times ${p} = ${X}$.\n\nVers le haut : $${M[1]} \\times ${q} + ${M[2]} \\times ${s} = ${Y}$.\n\nOn place $M$ à $${X}$ carreaux vers la droite et $${Y}$ vers le haut.`
    });
  };

  const TRIPLETS = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15], [8, 15, 17], [15, 8, 17], [12, 16, 20], [16, 12, 20], [7, 24, 25], [15, 20, 25], [20, 15, 25]];
  const sectionParallele = () => {
    const [d, m, r] = pick(TRIPLETS), h = rnd(6, 40), aire = Math.random() < 0.5, a = Math.acos(Math.min(0.85, Math.max(0.35, d / r))) * 180 / Math.PI, t1 = 300 - a, t2 = 300 + a;
    const c = [CYL.cx, CYL.haut], P = cylPos(t1, 1), Q = cylPos(t2, 1), I = [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
    const fig = figCyl(`Cylindre de révolution coupé par un plan parallèle à son axe. Rayon : ${r} cm ; hauteur : ${h} cm ; distance entre l'axe et le plan : ${d} cm.`,
      sectionCyl(t1, t2) + L(c[0], CYL.haut, c[0], CYL.bas, { c: SOFT, w: 1.3, d: '7 3 2 3' }) + L(c[0], c[1], I[0], I[1], { c: RED }) + dot(c[0], c[1]) + T(c[0] - 10, c[1] + 3, 'O'),
      `rayon ${r} cm ; hauteur ${h} cm ; distance ${d} cm`);
    return exo('Section d\'un cylindre par un plan parallèle à l\'axe', 'Déterminer une section plane d\'un cylindre', {
      statement: `Un cylindre de révolution a pour rayon $${r}$ cm et pour hauteur $${h}$ cm. On le coupe par un plan parallèle à son axe, situé à $${d}$ cm de l'axe. La section est un rectangle.${fig}${aire ? 'Quelle est l\'aire de ce rectangle, en cm² ?' : 'Un côté du rectangle est égal à la hauteur du cylindre. Quelle est la longueur de l\'autre côté, en centimètres ?'}`,
      answer: String(aire ? 2 * m * h : 2 * m),
      hint1: 'Regarde la base du cylindre vue de dessus : le plan y découpe une corde. Trace le rayon qui rejoint une extrémité de la corde.', hint2: `Tu obtiens un triangle rectangle d'hypoténuse $${r}$ dont un côté mesure $${d}$ : le théorème de Pythagore donne la moitié de la corde.`,
      solution: `Dans la base, la moitié de la corde, la distance $${d}$ et le rayon $${r}$ forment un triangle rectangle.\n\nMoitié de la corde : $\\sqrt{${r}^2 - ${d}^2} = \\sqrt{${r * r - d * d}} = ${m}$ cm. La corde mesure $2 \\times ${m} = ${2 * m}$ cm.${aire ? `\n\nAire de la section : $${2 * m} \\times ${h} = ${2 * m * h}$ cm².` : ''}`
    });
  };

  const DIAGONALES = ['ABGH', 'BCHE', 'ACGE', 'BDHF', 'CDEF'];
  const sectionDiagonale = () => {
    const a = rnd(2, 15), nom = pick(DIAGONALES), aire = Math.random() < 0.55, S = nom.split('').map((k) => S3[k]);
    return exo('Section du cube par deux arêtes opposées', 'Déterminer une section plane d\'un cube en vraie grandeur', {
      statement: `$ABCDEFGH$ est un cube d'arête $${a}$ cm. On le coupe par le plan qui contient les points $${nom.split('').join('$, $')}$.${figCube(`Cube ABCDEFGH d'arête ${a} cm. La section est le quadrilatère ${nom}.`, { section: S })}${aire ? 'Quelle est l\'aire de la section, en cm² ?' : 'Quel est le périmètre de la section, en centimètres ?'}${aire ? EX_RAC : EX_SOMME}`,
      answer: aire ? `${a * a}√2` : `${2 * a}+${2 * a}√2`,
      hint1: 'La section est un rectangle : deux de ses côtés sont des arêtes du cube, les deux autres sont des diagonales de faces.', hint2: `La diagonale d'une face est l'hypoténuse d'un triangle rectangle dont les deux autres côtés mesurent $${a}$ cm.`,
      solution: `Diagonale d'une face : $\\sqrt{${a}^2 + ${a}^2} = \\sqrt{${2 * a * a}} = ${a}\\sqrt{2}$ cm.\n\nLa section est un rectangle de côtés $${a}$ cm et $${a}\\sqrt{2}$ cm.\n\n${aire ? `Aire : $${a} \\times ${a}\\sqrt{2} = ${a * a}\\sqrt{2}$ cm².` : `Périmètre : $2 \\times ${a} + 2 \\times ${a}\\sqrt{2} = ${2 * a} + ${2 * a}\\sqrt{2}$ cm.`}`
    });
  };

  const compterMotifs = () => {
    const forme = pick(['rectangle', 'hexagone', 'parallelogramme']);
    let enonce, n, indice, sol;
    if (forme === 'rectangle') {
      const a = pick([5, 10, 15, 20]), b = pick([10, 20, 30]), p = rnd(3, 9), q = rnd(2, 8);
      n = 2 * p * q;
      enonce = `Un panneau rectangulaire de $${a * p}$ cm sur $${b * q}$ cm est entièrement pavé par des carreaux identiques. Chaque carreau est un triangle rectangle dont les côtés de l'angle droit mesurent $${a}$ cm et $${b}$ cm. Combien de carreaux faut-il ?`;
      indice = 'Deux triangles rectangles identiques, assemblés par leur hypoténuse, forment un rectangle.';
      sol = `Deux carreaux forment un rectangle de $${a}$ cm sur $${b}$ cm. On place $${a * p} \\div ${a} = ${p}$ rectangles dans un sens et $${b * q} \\div ${b} = ${q}$ dans l'autre.\n\nIl faut $2 \\times ${p} \\times ${q} = ${n}$ carreaux.`;
    } else if (forme === 'hexagone') {
      const c = pick([2, 3, 4, 5, 10]), k = rnd(2, 6);
      n = 6 * k * k;
      enonce = `Un plateau en forme d'hexagone régulier de côté $${c * k}$ cm est entièrement pavé par des triangles équilatéraux de côté $${c}$ cm. Combien de triangles faut-il ?`;
      indice = 'L\'hexagone régulier se partage en $6$ grands triangles équilatéraux de même côté que lui.';
      sol = `L'hexagone est formé de $6$ triangles équilatéraux de côté $${c * k}$ cm. Les longueurs sont $${k}$ fois plus grandes que celles d'un carreau, donc les aires sont $${k}^2 = ${k * k}$ fois plus grandes.\n\nIl faut $6 \\times ${k * k} = ${n}$ triangles.`;
    } else {
      const c = pick([2, 3, 4, 5]), p = rnd(3, 9), q = rnd(2, 7);
      n = 2 * p * q;
      enonce = `Un parallélogramme a des côtés de $${c * p}$ cm et $${c * q}$ cm qui forment un angle de $60^\\circ$. On le pave entièrement par des triangles équilatéraux de côté $${c}$ cm. Combien de triangles faut-il ?`;
      indice = 'Deux triangles équilatéraux accolés forment un losange dont un angle mesure $60^\\circ$.';
      sol = `Deux triangles forment un losange de côté $${c}$ cm. On place $${c * p} \\div ${c} = ${p}$ losanges dans un sens et $${c * q} \\div ${c} = ${q}$ dans l'autre.\n\nIl faut $2 \\times ${p} \\times ${q} = ${n}$ triangles.`;
    }
    return exo('Nombre de motifs d\'un pavage', 'Analyser un pavage à partir de son motif élémentaire', {
      statement: enonce, answer: String(n), hint1: indice, hint2: 'Cherche combien de fois la longueur du carreau est contenue dans chaque longueur de la surface à paver.', solution: sol
    });
  };

  // ------------------------------------------------------------------ Palier 3
  const airePoly = () => {
    const n = pick([3, 6, 8, 12]), x = n === 3 || n === 6 ? 2 * rnd(1, 9) : rnd(3, 12);
    const commun = `Partage le polygone en $${n}$ triangles identiques de sommet $O$, puis calcule l'aire d'un seul triangle.`;
    if (n === 3 || n === 6) {
      const k = n === 6 ? 6 * (x / 2) ** 2 : (x / 2) ** 2, h = x / 2;
      return exo('Aire exacte d\'un polygone régulier', 'Calculer l\'aire d\'un polygone régulier', {
        statement: `Un carreau de mosaïque est ${unNom(n)} de côté $${x}$ cm.${n === 6 ? figPoly(6, { c: x, H: true }) : figPoly(3, { c: x })}Calculer son aire exacte, en cm².${EX_RAC}`,
        answer: `${k === 1 ? '' : k}√3`,
        hint1: n === 6 ? 'Un hexagone régulier est formé de $6$ triangles équilatéraux.' : 'Trace une hauteur du triangle : elle passe par le milieu du côté opposé.',
        hint2: `Dans un triangle équilatéral de côté $${x}$, la hauteur se calcule avec le théorème de Pythagore : l'hypoténuse vaut $${x}$ et un côté vaut $${h}$.`,
        solution: `Hauteur d'un triangle équilatéral de côté $${x}$ cm : $\\sqrt{${x}^2 - ${h}^2} = \\sqrt{${x * x - h * h}} = ${h === 1 ? '' : h}\\sqrt{3}$ cm.\n\nAire de ce triangle : $\\dfrac{${x} \\times ${h === 1 ? '' : h}\\sqrt{3}}{2} = ${h * h === 1 ? '' : h * h}\\sqrt{3}$ cm².${n === 6 ? `\n\nL'hexagone est formé de $6$ triangles équilatéraux : son aire est $${k}\\sqrt{3}$ cm².` : ''}`
      });
    }
    const huit = n === 8;
    return exo('Aire exacte d\'un polygone régulier', 'Calculer l\'aire d\'un polygone régulier', {
      statement: `Un carreau de mosaïque est ${unNom(n)} inscrit dans un cercle de centre $O$ et de rayon $${x}$ cm.${figPoly(n, { r: x })}On rappelle que $\\sin(${huit ? 45 : 30}^\\circ) = ${huit ? '\\dfrac{\\sqrt{2}}{2}' : '\\dfrac{1}{2}'}$. Calculer l'aire exacte du carreau, en cm².${huit ? EX_RAC : ''}`,
      answer: huit ? `${2 * x * x}√2` : String(3 * x * x),
      hint1: commun, hint2: `Dans le triangle $OAB$, l'angle $\\widehat{AOB}$ mesure $${360 / n}^\\circ$ : la hauteur issue de $B$ vaut $OB \\times \\sin(\\widehat{AOB})$.`,
      solution: `$\\widehat{AOB} = \\dfrac{360}{${n}} = ${360 / n}^\\circ$. Dans le triangle $OAB$, la hauteur issue de $B$ vaut $${x} \\times \\sin(${360 / n}^\\circ) = ${huit ? `${x} \\times \\dfrac{\\sqrt{2}}{2}` : D(x / 2)}$ cm.\n\nAire du triangle $OAB$ : ${huit ? `$\\dfrac{1}{2} \\times ${x} \\times ${x} \\times \\dfrac{\\sqrt{2}}{2} = \\dfrac{${x * x}\\sqrt{2}}{4}$` : `$\\dfrac{${x} \\times ${D(x / 2)}}{2} = ${D(x * x / 4)}$`} cm².\n\nLe polygone est formé de $${n}$ triangles identiques : son aire est ${huit ? `$8 \\times \\dfrac{${x * x}\\sqrt{2}}{4} = ${2 * x * x}\\sqrt{2}$` : `$12 \\times ${D(x * x / 4)} = ${3 * x * x}$`} cm².`
    });
  };

  // [polygones placés, polygone qui complète le tour]
  const SOMMETS = [[[3, 8], 24], [[3, 9], 18], [[3, 10], 15], [[3, 12], 12], [[4, 5], 20], [[4, 6], 12], [[4, 8], 8], [[5, 5], 10], [[6, 6], 6], [[3, 3, 4], 12], [[3, 3, 6], 6], [[3, 4, 4], 6], [[3, 3, 12], 4],
    [[3, 3, 3, 3], 6], [[4, 12], 6], [[8, 8], 4], [[4, 4, 6], 3], [[3, 3, 3, 6], 3], [[5, 10], 5], [[12, 12], 3]];
  const PLURIEL = { 3: 'triangles équilatéraux', 4: 'carrés', 5: 'pentagones réguliers', 6: 'hexagones réguliers', 8: 'octogones réguliers', 12: 'dodécagones réguliers' };
  const EN_LETTRES = { 2: 'deux', 3: 'trois', 4: 'quatre' };
  const autourDunPoint = () => {
    const [poses, n] = pick(SOMMETS), c = 34, COUL = [BLUE, RED, SOFT];
    const angle = (k) => 180 - 360 / k, somme = poses.reduce((s, k) => s + angle(k), 0);
    let dir = -90 - somme / 2, tous = [[0, 0]];
    const formes = poses.map((k) => { // polygone de côté c, un sommet en (0 ; 0), parcouru dans le sens des angles croissants
      const P = [[0, 0]];
      let [x, y] = [0, 0], t = dir;
      for (let i = 1; i < k; i++) { x += c * Math.cos(rad(t)); y += c * Math.sin(rad(t)); P.push([x, y]); t += 360 / k; }
      dir += angle(k); tous = tous.concat(P);
      return P;
    });
    const x0 = Math.min(...tous.map((p) => p[0])) - 12, y0 = Math.min(...tous.map((p) => p[1])) - 12, w = Math.max(...tous.map((p) => p[0])) - x0 + 12, h = Math.max(...tous.map((p) => p[1]), 34) - y0 + 12;
    const compte = [...new Set(poses)].map((k) => [k, poses.filter((v) => v === k).length]);
    const liste = compte.map(([k, m]) => (m === 1 ? unNom(k) : `${EN_LETTRES[m]} ${PLURIEL[k]}`)).join(', ');
    const coul = (k) => COUL[compte.findIndex((e) => e[0] === k)];
    return exo('Polygones réguliers autour d\'un point', 'Calculer un angle pour assembler les pièces d\'un pavage', {
      statement: `Autour d'un point $P$, on assemble ${liste} et un dernier polygone régulier, sans trou ni superposition.${svg(R(w), R(h), `Polygones réguliers déjà placés autour du point P, nombres de côtés : ${poses.join(', ')}. Le dernier polygone manque.`,
        formes.map((P, i) => poly(P.map(([x, y]) => [x - x0, y - y0]), { fill: coul(poses[i]), c: INK, w: 1.8, f: 0.3 })).join('') + dot(-x0, -y0, RED) + T(-x0, -y0 + 18, 'P') + T(-x0, -y0 + 40, '?', { c: RED, s: 16 }))}Combien le dernier polygone a-t-il de côtés ?`,
      answer: String(n),
      hint1: 'Autour du point $P$, les angles des polygones ont pour somme $360^\\circ$.', hint2: 'Dans un polygone régulier à $n$ côtés, l\'angle entre deux côtés consécutifs vaut $180 - \\dfrac{360}{n}$ degrés.',
      solution: `Angles déjà placés : ${poses.map((k) => `$${angle(k)}^\\circ$`).join(', ')}. Leur somme est $${somme}^\\circ$.\n\nAngle du dernier polygone : $360 - ${somme} = ${360 - somme}$, soit $${360 - somme}^\\circ$.\n\nSon angle au centre vaut $180 - ${360 - somme} = ${somme - 180}$, soit $${somme - 180}^\\circ$, et $\\dfrac{360}{${somme - 180}} = ${n}$ : il a $${n}$ côtés.`
    });
  };

  const ARETES = { F: ['E', 'G', 'B'], E: ['F', 'H', 'A'], B: ['A', 'C', 'F'] };
  const POINT_DEC = { F: [[-2, -9], [11, 11], [13, 6]], E: [[2, -9], [-12, -3], [-12, 4]], B: [[0, 17], [14, 8], [-12, 4]] };
  const sectionTriangle = () => {
    const V = pick(Object.keys(ARETES)), a = 2 * rnd(3, 9), t = 2 * rnd(Math.ceil(a / 8), Math.floor(a * 0.325)), aire = Math.random() < 0.4, W = ARETES[V];
    const S = W.map((k) => mix(S3[V], S3[k], t / a)), N = ['M', 'N', 'P'], h = t / 2;
    return exo('Section triangulaire du cube', 'Construire une section plane d\'un cube et la représenter en vraie grandeur', {
      statement: `$ABCDEFGH$ est un cube d'arête $${a}$ cm. Les points $M$, $N$ et $P$ sont sur les arêtes $[${V}${W[0]}]$, $[${V}${W[1]}]$ et $[${V}${W[2]}]$, avec $${V}M = ${V}N = ${V}P = ${t}$ cm.${figCube(`Cube ABCDEFGH d'arête ${a} cm. M est sur [${V}${W[0]}], N est sur [${V}${W[1]}] et P est sur [${V}${W[2]}], avec ${V}M = ${V}N = ${V}P = ${t} cm. La section est le triangle MNP.`, { section: S, points: S.map((p, i) => [N[i], p, ...POINT_DEC[V][i]]) })}On coupe le cube par le plan $(MNP)$. ${aire ? 'Calculer l\'aire exacte de la section, en cm².' : 'Calculer le périmètre exact de la section, en centimètres.'}${EX_RAC}`,
      answer: aire ? `${t * t / 2}√3` : `${3 * t}√2`,
      hint1: `Le triangle $${V}MN$ est rectangle en $${V}$ : le théorème de Pythagore donne $MN$.`, hint2: aire ? 'Les trois côtés de la section sont égaux : c\'est un triangle équilatéral. Calcule ensuite sa hauteur.' : 'Compare les trois côtés de la section : ils se calculent de la même façon.',
      solution: `Dans le triangle $${V}MN$ rectangle en $${V}$ : $MN = \\sqrt{${t}^2 + ${t}^2} = ${t}\\sqrt{2}$ cm. De même, $NP = MP = ${t}\\sqrt{2}$ cm : la section est un triangle équilatéral.\n\n${aire
        ? `Sa hauteur vérifie $h^2 = (${t}\\sqrt{2})^2 - \\left(${h === 1 ? '' : h}\\sqrt{2}\\right)^2 = ${2 * t * t} - ${2 * h * h} = ${6 * h * h}$, donc $h = ${racTex(6 * h * h)}$ cm.\n\nAire : $\\dfrac{${t}\\sqrt{2} \\times ${racTex(6 * h * h)}}{2} = ${t * t / 2}\\sqrt{3}$ cm².`
        : `Périmètre : $3 \\times ${t}\\sqrt{2} = ${3 * t}\\sqrt{2}$ cm.`}`
    });
  };

  const AXES = [[6, 8, 10], [8, 6, 10], [8, 15, 17], [12, 5, 13], [12, 9, 15], [12, 16, 20], [16, 12, 20], [24, 7, 25], [24, 10, 26], [10, 24, 26], [20, 21, 29], [20, 15, 25], [30, 16, 34], [40, 9, 41]];
  const grandAxe = () => {
    const [d, e, g] = pick(AXES), z1 = rnd(3, 12), z2 = z1 + e;
    return exo('Grand axe d\'une section de cylindre', 'Déterminer l\'ellipse obtenue en coupant un cylindre', {
      statement: `Un cylindre de révolution de rayon $${d / 2}$ cm est coupé par un plan incliné, qui ne rencontre pas ses bases : la section est une ellipse. Son point le plus bas $P$ est à $${z1}$ cm de la base inférieure, son point le plus haut $Q$ est à $${z2}$ cm de cette base.${figOblique(`Cylindre de révolution de rayon ${d / 2} cm, coupé par un plan incliné. P, point le plus bas de la section, est à la hauteur ${z1} cm. Q, point le plus haut, est à la hauteur ${z2} cm.`, `P à ${z1} cm ; Q à ${z2} cm ; rayon ${d / 2} cm`)}Calculer la longueur $PQ$ du grand axe de l'ellipse, en centimètres.`,
      answer: String(g),
      hint1: 'Place-toi dans le plan vertical qui contient l\'axe du cylindre, $P$ et $Q$ : $[PQ]$ y est l\'hypoténuse d\'un triangle rectangle.', hint2: 'Les deux autres côtés du triangle sont le diamètre du cylindre et l\'écart de hauteur entre $P$ et $Q$.',
      solution: `Côté horizontal : le diamètre, $2 \\times ${d / 2} = ${d}$ cm. Côté vertical : $${z2} - ${z1} = ${e}$ cm.\n\n$PQ = \\sqrt{${d}^2 + ${e}^2} = \\sqrt{${g * g}} = ${g}$ cm.\n\n*Remarque :* le petit axe de l'ellipse est égal au diamètre du cylindre, $${d}$ cm.`
    });
  };

  const tangente = () => {
    const [r, m, d] = pick(TRIPLETS), sens = Math.random() < 0.6, cx = 82, cy = 92, K = 56, xm = 236, t = Math.acos(K / (xm - cx)), Tt = [cx + K * Math.cos(t), cy - K * Math.sin(t)];
    const ux = (xm - Tt[0]) / Math.hypot(xm - Tt[0], cy - Tt[1]), uy = (cy - Tt[1]) / Math.hypot(xm - Tt[0], cy - Tt[1]);
    const q = (a, b) => [Tt[0] + 9 * (a * ux - b * Math.cos(t)), Tt[1] + 9 * (a * uy + b * Math.sin(t))];
    const donnee = sens ? `OT = ${r} cm et OM = ${d} cm` : `OT = ${r} cm et MT = ${m} cm`;
    return exo('Raccorder un segment à un cercle', 'Utiliser la tangente à un cercle dans un raccordement', {
      statement: `Pour dessiner un logo, on raccorde sans angle un segment $[MT]$ à un cercle de centre $O$ : la droite $(MT)$ est tangente au cercle en $T$.${svg(270, 184, `Cercle de centre O et point M extérieur au cercle. La droite (MT) est tangente au cercle en T. ${donnee}.`,
        cercle(cx, cy, K, { c: BLUE, w: 2.4 }) + L(cx, cy, Tt[0], Tt[1]) + L(cx, cy, xm, cy) + L(xm, cy, Tt[0], Tt[1], { c: RED, w: 2.6 }) + ligne([q(1, 0), q(1, 1), q(0, 1)], { w: 1.3 })
        + dot(cx, cy) + dot(xm, cy) + dot(Tt[0], Tt[1]) + T(cx - 4, cy + 18, 'O') + T(xm + 6, cy + 18, 'M') + T(Tt[0] + 4, Tt[1] - 9, 'T') + T(135, 176, donnee.replace(' et ', ' ; '), { s: 13, c: RED }))}On sait que $OT = ${r}$ cm et $${sens ? `OM = ${d}` : `MT = ${m}`}$ cm. Calculer $${sens ? 'MT' : 'OM'}$, en centimètres.`,
      answer: String(sens ? m : d),
      hint1: 'La tangente à un cercle est perpendiculaire au rayon au point de contact.', hint2: `Le triangle $OTM$ est rectangle en $T$ : son hypoténuse est $[OM]$.`,
      solution: `$(MT)$ est tangente au cercle en $T$, donc $(OT) \\perp (MT)$ et le triangle $OTM$ est rectangle en $T$.\n\n${sens ? `$MT^2 = OM^2 - OT^2 = ${d}^2 - ${r}^2 = ${d * d} - ${r * r} = ${m * m}$, donc $MT = ${m}$ cm.` : `$OM^2 = OT^2 + MT^2 = ${r}^2 + ${m}^2 = ${r * r} + ${m * m} = ${d * d}$, donc $OM = ${d}$ cm.`}`
    });
  };

  const EDGES = ['AB', 'BC', 'CD', 'AD', 'EF', 'FG', 'GH', 'EH', 'AE', 'BF', 'CG', 'DH'];
  const MDEC = { AB: [0, 17], BC: [13, 8], CD: [0, 16], AD: [-10, -4], EF: [-13, -7], FG: [11, 11], GH: [0, -9], EH: [-11, -4], AE: [-12, 4], BF: [-12, 4], CG: [13, 4], DH: [-12, 4] };
  const distanceCube = () => {
    const a = 2 * rnd(1, 6), [e, f] = G.shuffle(EDGES).slice(0, 2), sommet = Math.random() < 0.5 ? pick('ABCDEFGH'.split('').filter((k) => !e.includes(k))) : null;
    const M = mix(S3[e[0]], S3[e[1]], 0.5), N = sommet ? S3[sommet] : mix(S3[f[0]], S3[f[1]], 0.5), v = N.map((x, i) => (x - M[i]) * a), s2 = v.reduce((s, x) => s + x * x, 0), nom = sommet || 'N';
    const co = (p) => `(${p.map((x) => x * a).join(' ; ')})`, [k, b] = racine(s2), t = (x) => (x < 0 ? `(${x})` : x);
    return exo('Distance entre deux points d\'un cube', 'Calculer une distance dans un cube à l\'aide de coordonnées', {
      statement: `$ABCDEFGH$ est un cube d'arête $${a}$ cm. $M$ est le milieu de $[${e}]$${sommet ? '' : ` et $N$ est le milieu de $[${f}]$`}.${figCube(`Cube ABCDEFGH d'arête ${a} cm. M est le milieu de [${e}]${sommet ? '' : ` et N est le milieu de [${f}]`}. Le segment [M${nom}] est tracé.`, { seg: [M, N], points: [['M', M, ...MDEC[e]]].concat(sommet ? [] : [['N', N, ...MDEC[f]]]) })}En utilisant le repère orthonormal d'origine $A$ dont les axes portent $[AB)$, $[AD)$ et $[AE)$ (unité : $1$ cm), calculer la longueur exacte $M${nom}$, en centimètres.${EX_RAC}`,
      answer: racTxt(s2),
      hint1: `Écris les coordonnées de $M$ et de $${nom}$ : une coordonnée vaut $0$, $${a / 2}$ ou $${a}$.`, hint2: `Calcule $M${nom}^2$ en ajoutant les carrés des trois différences de coordonnées, puis simplifie la racine carrée.`,
      solution: `$M${co(M)}$ et $${nom}${co(N)}$.\n\n$M${nom}^2 = ${v.map((x) => `${t(x)}^2`).join(' + ')} = ${s2}$, donc $M${nom} = \\sqrt{${s2}}${b !== 1 && k === 1 ? '' : ` = ${racTex(s2)}`}$ cm.`
    });
  };

  const friseArcs = () => {
    const n = pick([4, 6, 8, 10, 12]), d = rnd(2, 9), v = n * d / 2, u = 340 / Math.min(n, 8), m = Math.min(n, 8);
    const vague = Math.random() < 0.6;
    let chemin = `M 10 62`;
    for (let i = 0; i < m; i++) chemin += ` A ${R(u / 2)} ${R(u / 2)} 0 0 ${vague && i % 2 ? 0 : 1} ${R(10 + (i + 1) * u)} 62`;
    return exo('Longueur d\'une frise d\'arcs', 'Calculer la longueur d\'une ligne formée d\'arcs de cercle', {
      statement: `Une frise en fer forgé est formée de $${n}$ demi-cercles identiques de diamètre $${d}$ cm, placés bout à bout${vague ? ', alternativement au-dessus et au-dessous d\'une même droite' : ', tous du même côté d\'une droite'}.${svg(360, 116, `Suite de demi-cercles identiques placés bout à bout${vague ? ', alternativement au-dessus et au-dessous d\'une droite' : ', tous au-dessus d\'une droite'}. La figure en montre ${m}. Diamètre : ${d} cm.`, L(4, 62, 356, 62, { c: SOFT, w: 1, d: '4 4' }) + path(chemin, { c: BLUE, w: 3 }) + T(180, 111, `diamètre ${d} cm`, { s: 13, c: RED }))}${n > m ? `La figure ne montre que les $${m}$ premiers demi-cercles.\n\n` : ''}Quelle longueur de fer faut-il pour ces $${n}$ demi-cercles, en centimètres ?${EX_PI}`,
      answer: `${v}π`,
      hint1: 'Deux demi-cercles réunis ont la longueur d\'un cercle complet.', hint2: `Le périmètre d'un cercle de diamètre $${d}$ cm est $${d}\\pi$ cm.`,
      solution: `$${n}$ demi-cercles ont la même longueur que $${n / 2}$ cercles complets.\n\nLongueur : $${n / 2} \\times ${d}\\pi = ${v}\\pi$ cm, soit environ $${D(dixieme(v * Math.PI))}$ cm.`
    });
  };

  // ------------------------------------------------------------------ Palier 4
  const HEXA = ['AB', 'BC', 'CG', 'GH', 'EH', 'AE'];
  const sectionHexagone = () => {
    const a = 2 * rnd(1, 10), aire = Math.random() < 0.5, S = HEXA.map((e) => mix(S3[e[0]], S3[e[1]], 0.5)), N = ['I', 'J', 'K', 'L', 'M', 'N'];
    return exo('Section hexagonale du cube', 'Déterminer une section plane d\'un cube en vraie grandeur', {
      statement: `$ABCDEFGH$ est un cube d'arête $${a}$ cm. Les points $I$, $J$, $K$, $L$, $M$ et $N$ sont les milieux respectifs des arêtes $[AB]$, $[BC]$, $[CG]$, $[GH]$, $[EH]$ et $[AE]$.${figCube(`Cube ABCDEFGH d'arête ${a} cm. La section est l'hexagone IJKLMN, dont les sommets sont les milieux des arêtes [AB], [BC], [CG], [GH], [EH] et [AE].`, { section: S, points: S.map((p, i) => [N[i], p, ...MDEC[HEXA[i]]]) })}On admet que ces six points sont dans un même plan et que la section du cube par ce plan est un hexagone régulier. ${aire ? 'Calculer son aire exacte, en cm².' : 'Calculer son périmètre exact, en centimètres.'}${EX_RAC}`,
      answer: aire ? `${3 * a * a / 4 === 1 ? '' : 3 * a * a / 4}√3` : `${3 * a}√2`,
      hint1: `Calcule un côté dans la face du dessous : le triangle $BIJ$ est rectangle en $B$ et $BI = BJ = ${a / 2}$ cm.`, hint2: aire ? 'L\'hexagone régulier est formé de $6$ triangles équilatéraux. Si $c$ est le côté, l\'aire d\'un de ces triangles est $\\dfrac{\\sqrt{3}}{4}\\,c^2$.' : 'Les six côtés de l\'hexagone sont égaux : il suffit d\'en calculer un.',
      solution: `Dans le triangle $BIJ$ rectangle en $B$ : $IJ^2 = ${a / 2}^2 + ${a / 2}^2 = ${a * a / 2}$, donc $IJ = ${racTex(a * a / 2)}$ cm.\n\n${aire
        ? `L'hexagone est formé de $6$ triangles équilatéraux de côté $IJ$ : $6 \\times \\dfrac{\\sqrt{3}}{4} \\times IJ^2 = 6 \\times \\dfrac{\\sqrt{3}}{4} \\times ${a * a / 2} = ${3 * a * a / 4}\\sqrt{3}$.\n\nL'aire de la section est $${3 * a * a / 4}\\sqrt{3}$ cm².`
        : `Périmètre : $6 \\times ${racTex(a * a / 2)} = ${3 * a}\\sqrt{2}$ cm.`}`
    });
  };

  const TRAPEZES = [[4, 3, 5], [8, 6, 10], [12, 9, 15], [16, 12, 20], [20, 15, 25], [12, 5, 13], [24, 10, 26], [36, 15, 39], [15, 8, 17], [30, 16, 34], [24, 18, 30], [28, 21, 35], [32, 24, 40], [36, 27, 45], [24, 7, 25], [35, 12, 37], [40, 9, 41], [45, 28, 53], [45, 24, 51]];
  const sectionTrapeze = () => {
    // question inverse : jamais un cube où l - a, la soustraction naïve, donne FM
    const inverse = Math.random() < 0.45, [a, b, l] = pick(TRAPEZES.filter(([x, y, z]) => !inverse || z - x !== x - y)), t = a - b;
    const M = mix(S3.F, S3.E, t / a), N = mix(S3.F, S3.G, t / a);
    if (inverse) return exo('Section du cube en trapèze', 'Construire une section plane d\'un cube et la représenter en vraie grandeur', {
      statement: `$ABCDEFGH$ est un cube d'arête $${a}$ cm. $M$ est un point de $[EF]$ et $N$ un point de $[FG]$ tels que $FM = FN$.${figCube(`Cube ABCDEFGH d'arête ${a} cm. M est sur [EF], N est sur [FG], avec FM = FN. La section est le quadrilatère ACNM, avec AM = CN = ${l} cm.`, { section: [S3.A, S3.C, N, M], points: [['M', M, 0, -8], ['N', N, 11, 11]] })}La section du cube par le plan $(ACM)$ est le trapèze $ACNM$. On veut que ses côtés $[AM]$ et $[CN]$ mesurent $${l}$ cm.\n\nÀ quelle distance de $F$ faut-il placer le point $M$, en centimètres ?`,
      answer: String(t),
      hint1: 'Dans quel triangle rectangle d\'une face du cube le segment $[AM]$ est-il l\'hypoténuse ?', hint2: `Le triangle $AEM$ est rectangle en $E$, avec $AE = ${a}$ cm et $AM = ${l}$ cm. Calcule $EM$, puis utilise $EF = ${a}$ cm.`,
      solution: `Le triangle $AEM$ est rectangle en $E$ : $EM^2 = AM^2 - AE^2 = ${l}^2 - ${a}^2 = ${b * b}$, donc $EM = ${b}$ cm.\n\nLe point $M$ est sur $[EF]$ : $FM = EF - EM = ${a} - ${b} = ${t}$ cm.`
    });
    return exo('Section du cube en trapèze', 'Construire une section plane d\'un cube et la représenter en vraie grandeur', {
      statement: `$ABCDEFGH$ est un cube d'arête $${a}$ cm. $M$ est le point de $[EF]$ et $N$ le point de $[FG]$ tels que $FM = FN = ${t}$ cm.${figCube(`Cube ABCDEFGH d'arête ${a} cm. M est sur [EF], N est sur [FG], avec FM = FN = ${t} cm. La section est le quadrilatère ACNM.`, { section: [S3.A, S3.C, N, M], points: [['M', M, 0, -8], ['N', N, 11, 11]] })}On admet que la section du cube par le plan $(ACM)$ est le trapèze $ACNM$. Calculer son périmètre exact, en centimètres.${EX_SOMME}`,
      answer: `${2 * l}+${a + t}√2`,
      hint1: 'Calcule les quatre côtés un par un : chacun est l\'hypoténuse d\'un triangle rectangle dessiné dans une face du cube.', hint2: `$AC$ se calcule dans la face $ABCD$, $MN$ dans la face $EFGH$. Pour $AM$, utilise le triangle $AEM$ rectangle en $E$, avec $EM = ${a} - ${t}$.`,
      solution: `$AC = ${a}\\sqrt{2}$ cm (diagonale d'une face). Dans le triangle $FMN$ rectangle en $F$ : $MN = ${t === 1 ? '' : t}\\sqrt{2}$ cm.\n\n$EM = ${a} - ${t} = ${b}$ cm, donc $AM = \\sqrt{${a}^2 + ${b}^2} = \\sqrt{${l * l}} = ${l}$ cm. De même, $CN = ${l}$ cm.\n\nPérimètre : $${a}\\sqrt{2} + ${t === 1 ? '' : t}\\sqrt{2} + 2 \\times ${l} = ${2 * l} + ${a + t}\\sqrt{2}$ cm.`
    });
  };

  const pointsEllipse = () => {
    const dm = rnd(40, 98) / 10, grande = Math.random() < 0.5, v = dixieme(dm / 2 * Math.SQRT1_2), C = [140, 84], u = [74, 0], w = [42, -38];
    const P = (a, b) => [C[0] + a * u[0] + b * w[0], C[1] + a * u[1] + b * w[1]], S = [P(-1, -1), P(1, -1), P(1, 1), P(-1, 1)], k = Math.SQRT1_2, I = grande ? P(k, k) : P(-k, k), Z = grande ? S[2] : S[3];
    const diag = grande ? 'AC' : 'BD', som = grande ? 'C' : 'D';
    return exo('Points d\'une ellipse sur les diagonales', 'Construire l\'image en perspective d\'un cercle à partir d\'un carré circonscrit', {
      statement: `Un cercle de centre $O$ est tracé dans une face carrée $ABCD$ d'un cube. Il est tangent aux quatre côtés de cette face. En perspective cavalière, la face est dessinée par le parallélogramme ci-dessous et le cercle par une ellipse. Elle coupe le segment $[O${som}]$ en $I$.${svg(280, 168, `Parallélogramme ABCD de centre O, ellipse tangente à ses quatre côtés en leurs milieux, diagonales tracées. I est le point de l'ellipse situé sur [O${som}]. Sur le dessin, ${diag} = ${DT(dm)} cm.`,
        poly(S, { w: 2 }) + L(...S[0], ...S[2], { c: SOFT, w: 1.3 }) + L(...S[1], ...S[3], { c: SOFT, w: 1.3 }) + `<polygon points="${pts(Array.from({ length: 72 }, (_, i) => P(Math.cos(rad(5 * i)), Math.sin(rad(5 * i)))))}" fill="${BLUE}" fill-opacity="0.18" stroke="${BLUE}" stroke-width="2.4"/>`
        + L(C[0], C[1], Z[0], Z[1], { c: RED, w: 2.2 }) + dot(C[0], C[1]) + dot(I[0], I[1], RED) + T(C[0], C[1] + 18, 'O') + T(I[0] - (grande ? 5 : 9), I[1] + 18, 'I', { c: RED }) + T(S[0][0] - 10, S[0][1] + 8, 'A') + T(S[1][0] + 9, S[1][1] + 10, 'B') + T(S[2][0] + 10, S[2][1] - 1, 'C') + T(S[3][0] - 10, S[3][1] - 1, 'D') + T(140, 160, `sur le dessin, ${diag} = ${DT(dm)} cm`, { s: 13, c: RED }))}Sur le dessin, la diagonale $${diag}$ mesure $${D(dm)}$ cm. Calculer la distance $OI$ sur le dessin, en centimètres. *Arrondir au dixième.*`,
      answer: DT(v),
      hint1: `Raisonne d'abord dans le vrai carré : compare le rayon $OI$ du cercle et la demi-diagonale $O${som}$. Ce rapport est conservé sur le dessin.`, hint2: `Dans le vrai carré, si le rayon vaut $r$, la demi-diagonale vaut $r\\sqrt{2}$. Le rapport $\\dfrac{OI}{O${som}}$ vaut donc $\\dfrac{1}{\\sqrt{2}}$.`,
      solution: `Dans le vrai carré, de côté $2r$, la demi-diagonale vaut $O${som} = r\\sqrt{2}$ et $OI = r$ : $\\dfrac{OI}{O${som}} = \\dfrac{1}{\\sqrt{2}} \\approx 0{,}707$.\n\nLe point $I$ est sur la droite $(O${som})$ : ce rapport est conservé sur le dessin. Or, sur le dessin, la demi-diagonale mesure $${D(dm)} \\div 2 = ${D(dm / 2)}$ cm.\n\nLa distance cherchée est $${D(dm / 2)} \\times \\dfrac{1}{\\sqrt{2}} \\approx ${D(v)}$ cm.`
    });
  };

  const inclinaison = () => {
    let d, g, x;
    do { d = 2 * rnd(2, 12); g = d + rnd(1, 14); x = Math.acos(d / g) * 180 / Math.PI; } while (Math.abs(x % 1 - 0.5) < 0.02 || x > 70 || Math.round(x) === 45);
    const v = Math.round(x);
    return exo('Inclinaison d\'un plan de coupe', 'Relier l\'ellipse de section et l\'inclinaison du plan', {
      statement: `Un artisan coupe un tube cylindrique en biais. La section est une ellipse de petit axe $${d}$ cm et de grand axe $PQ = ${g}$ cm.${figOblique(`Cylindre de révolution coupé par un plan incliné. La section est une ellipse de petit axe ${d} cm et de grand axe PQ = ${g} cm.`, `petit axe ${d} cm ; PQ = ${g} cm`)}Quel angle le plan de coupe forme-t-il avec le plan de base du cylindre ? *Donner la mesure en degrés, arrondie à l'unité.*`,
      answer: String(v),
      hint1: 'Le petit axe de l\'ellipse est égal au diamètre du cylindre.', hint2: `Dans le plan vertical contenant $P$, $Q$ et l'axe, dessine le triangle rectangle d'hypoténuse $${g}$ cm et de côté horizontal $${d}$ cm.`,
      solution: `Le petit axe est égal au diamètre du cylindre : $${d}$ cm.\n\nDans le plan vertical qui contient l'axe, $P$ et $Q$, le triangle rectangle d'hypoténuse $[PQ]$ a pour côté horizontal le diamètre. L'angle cherché $\\alpha$ vérifie $\\cos(\\alpha) = \\dfrac{${d}}{${g}}$.\n\nLa calculatrice donne $\\alpha \\approx ${v}^\\circ$.`
    });
  };

  const figRosace = (r) => {
    const cx = 110, cy = 98, K = 80, V = Array.from({ length: 6 }, (_, k) => polar(cx, cy, K, 60 * k));
    return svg(220, 210, `Rosace à six pétales de centre O, inscrite dans un cercle de rayon ${r} cm. Chaque pétale est limité par deux arcs de cercle de rayon ${r} cm, d'angle 60 degrés.`,
      cercle(cx, cy, K, { c: SOFT, w: 1.4 }) + V.map(([x, y]) => path(`M ${cx} ${cy} A ${K} ${K} 0 0 1 ${R(x)} ${R(y)} A ${K} ${K} 0 0 1 ${cx} ${cy} Z`, { fill: BLUE, c: BLUE, w: 2, f: 0.3 })).join('')
      + dot(cx, cy) + T(cx, 204, `rayon ${r} cm`, { s: 13, c: RED }));
  };
  const rosace = () => {
    const r = 2 * rnd(1, 12), type = pick(['perimetre', 'petale', 'aire']);
    const carre = r * r;
    return exo('Rosace à six pétales', 'Calculer des longueurs et des aires dans une figure régulière', {
      statement: `Pour tracer cette rosace, on place six points régulièrement espacés sur un cercle de rayon $${r}$ cm, puis on trace, autour de chacun d'eux, l'arc de rayon $${r}$ cm situé dans le cercle.${figRosace(r)}Chaque pétale est limité par deux arcs de cercle de rayon $${r}$ cm et d'angle $60^\\circ$. ${{
        perimetre: `Calculer la longueur totale du contour des six pétales, en centimètres.${EX_PI}`,
        petale: `Calculer l'aire exacte des six pétales réunis, en cm².\n\n*On rappelle que l'aire d'un triangle équilatéral de côté $c$ est $\\dfrac{\\sqrt{3}}{4}\\,c^2$. Donner la valeur exacte, par exemple 11π − 7√5.*`,
        aire: `Calculer l'aire exacte de la partie du disque située hors des pétales, en cm².\n\n*On rappelle que l'aire d'un triangle équilatéral de côté $c$ est $\\dfrac{\\sqrt{3}}{4}\\,c^2$. Donner la valeur exacte, par exemple 11√5 − 7π.*`
      }[type]}`,
      answer: { perimetre: `${2 * 2 * r}π`, petale: `${2 * carre}π-${3 * carre}√3`, aire: `${3 * carre}√3-${carre}π` }[type],
      hint1: { perimetre: 'Un arc d\'angle $60^\\circ$ est un sixième de cercle. Compte ensuite les arcs de la rosace.', petale: 'Un demi-pétale est ce qui reste d\'un secteur de disque de $60^\\circ$ quand on retire un triangle équilatéral.', aire: 'Calcule d\'abord l\'aire d\'un demi-pétale : un secteur de disque de $60^\\circ$ moins un triangle équilatéral.' }[type],
      hint2: { perimetre: 'Six pétales de deux arcs chacun : regroupe les arcs par six pour former des cercles complets.', petale: `Il y a $12$ demi-pétales. L'aire d'un secteur de $60^\\circ$ est le sixième de celle du disque de rayon $${r}$ cm.`, aire: 'Il y a $12$ demi-pétales. Retire leur aire totale de l\'aire du disque.' }[type],
      solution: type === 'perimetre'
        ? `Il y a $6 \\times 2 = 12$ arcs, et chacun est un sixième de cercle de rayon $${r}$ cm : ensemble, ils ont la longueur de $2$ cercles complets.\n\nLongueur : $2 \\times 2\\pi \\times ${r} = ${4 * r}\\pi$ cm.`
        : `Secteur de $60^\\circ$ : $\\dfrac{\\pi \\times ${r}^2}{6} = \\dfrac{${carre}\\pi}{6}$ cm². Triangle équilatéral de côté $${r}$ cm : $\\dfrac{\\sqrt{3}}{4} \\times ${r}^2 = ${carre / 4 === 1 ? '' : carre / 4}\\sqrt{3}$ cm².\n\nLes $12$ demi-pétales ont pour aire $12 \\times \\left(\\dfrac{${carre}\\pi}{6} - ${carre / 4 === 1 ? '' : carre / 4}\\sqrt{3}\\right) = ${2 * carre}\\pi - ${3 * carre}\\sqrt{3}$ cm².${type === 'aire' ? `\n\nAire du disque : $${carre}\\pi$ cm². Partie située hors des pétales : $${carre}\\pi - \\left(${2 * carre}\\pi - ${3 * carre}\\sqrt{3}\\right) = ${3 * carre}\\sqrt{3} - ${carre}\\pi$ cm².` : ''}`
    });
  };

  const coinsArrondis = () => {
    const r = 2 * rnd(1, 5);
    if (Math.random() < 0.5) {
      const a = 2 * r + rnd(4, 30), b = 2 * r + rnd(2, 16, [a - 2 * r]), droit = 2 * (a + b) - 8 * r;
      return exo('Contour à coins arrondis', 'Calculer la longueur d\'un contour avec raccordements', {
        statement: `Un plateau est un rectangle de $${a}$ cm sur $${b}$ cm dont les quatre coins sont arrondis : chaque coin est remplacé par un quart de cercle de rayon $${r}$ cm, tangent aux deux côtés.${svg(280, 176, `Rectangle à coins arrondis de ${a} cm sur ${b} cm. Chaque coin est un quart de cercle de rayon ${r} cm.`,
          `<rect x="30" y="16" width="220" height="118" rx="30" ry="30" fill="${BLUE}" fill-opacity="0.18" stroke="${BLUE}" stroke-width="2.6"/>` + [[60, 46], [220, 46], [60, 104], [220, 104]].map(([x, y]) => dot(x, y)).join('') + L(60, 46, 60, 16, { c: SOFT, w: 1.4, d: '4 3' }) + L(60, 46, 30, 46, { c: SOFT, w: 1.4, d: '4 3' })
          + T(140, 166, `${a} cm sur ${b} cm ; rayon ${r} cm`, { s: 13, c: RED }))}Calculer la longueur exacte de son contour, en centimètres.\n\n*Donner la valeur exacte, par exemple 7 + 11π.*`,
        answer: `${droit}+${2 * r}π`,
        hint1: 'Sépare le contour en parties droites et en arcs : le quart de cercle touche chaque côté à une distance du coin égale au rayon.', hint2: `Chaque côté du rectangle perd $${r}$ cm à ses deux extrémités, et les quatre arcs réunis forment un cercle complet.`,
        solution: `Parties droites : $2 \\times (${a} - ${2 * r}) + 2 \\times (${b} - ${2 * r}) = ${droit}$ cm.\n\nLes quatre quarts de cercle forment un cercle de rayon $${r}$ cm : $2\\pi \\times ${r} = ${2 * r}\\pi$ cm.\n\nLongueur du contour : $${droit} + ${2 * r}\\pi$ cm, soit environ $${D(dixieme(droit + 2 * r * Math.PI))}$ cm.`
      });
    }
    const a = r + rnd(4, 30), b = r + rnd(3, 25), droit = a + b - 2 * r;
    return exo('Contour à coins arrondis', 'Calculer la longueur d\'un contour avec raccordements', {
      statement: `Un tube métallique suit deux segments perpendiculaires $[SA]$ et $[SB]$, avec $SA = ${a}$ cm et $SB = ${b}$ cm. Au lieu de former un angle en $S$, il est courbé selon un quart de cercle de rayon $${r}$ cm, tangent à $[SA]$ en $E$ et à $[SB]$ en $F$.${svg(280, 186, `Deux segments perpendiculaires [SA] et [SB], avec SA = ${a} cm et SB = ${b} cm. Un quart de cercle de rayon ${r} cm les raccorde : il est tangent à [SA] en E et à [SB] en F.`,
        L(40, 140, 110, 140, { c: SOFT, w: 1.4, d: '5 4' }) + L(40, 140, 40, 80, { c: SOFT, w: 1.4, d: '5 4' }) + path('M 40 20 L 40 80 A 60 60 0 0 0 100 140 L 240 140', { c: BLUE, w: 4 }) + dot(100, 80) + L(100, 80, 100, 140, { c: SOFT, w: 1.2 }) + L(100, 80, 40, 80, { c: SOFT, w: 1.2 }) + dot(40, 80) + dot(100, 140)
        + T(28, 154, 'S') + T(28, 85, 'E') + T(100, 158, 'F') + T(28, 25, 'A') + T(248, 156, 'B') + T(148, 179, `SA = ${a} cm ; SB = ${b} cm ; rayon ${r} cm`, { s: 13, c: RED }))}Calculer la longueur exacte du tube de $A$ à $B$, en centimètres.\n\n*Donner la valeur exacte, par exemple 7 + 11π.*`,
      answer: `${droit}+${r / 2 === 1 ? '' : r / 2}π`,
      hint1: 'Le tube comprend trois morceaux : le segment $[AE]$, le quart de cercle et le segment $[FB]$.', hint2: `Les rayons en $E$ et en $F$ sont perpendiculaires aux segments, donc $SE = SF = ${r}$ cm.`,
      solution: `Le centre de l'arc, $E$, $S$ et $F$ forment un carré de côté $${r}$ cm : $SE = SF = ${r}$ cm.\n\n$AE = ${a} - ${r} = ${a - r}$ cm et $FB = ${b} - ${r} = ${b - r}$ cm.\n\nQuart de cercle : $\\dfrac{2\\pi \\times ${r}}{4} = ${r / 2 === 1 ? '' : r / 2}\\pi$ cm.\n\nLongueur du tube : $${droit} + ${r / 2 === 1 ? '' : r / 2}\\pi$ cm, soit environ $${D(dixieme(droit + r / 2 * Math.PI))}$ cm.`
    });
  };

  const chutes = () => {
    const n = pick([4, 6, 8, 12]), r = 2 * rnd(2, 10), q = r * r;
    const P = { 4: [`${2 * q}`, `${2 * q}`], 6: [`${3 * q / 2}√3`, `${3 * q / 2}\\sqrt{3}`], 8: [`${2 * q}√2`, `${2 * q}\\sqrt{2}`], 12: [`${3 * q}`, `${3 * q}`] }[n];
    const detail = {
      4: `Le carré est formé de $4$ triangles rectangles isocèles dont les côtés de l'angle droit mesurent $${r}$ cm : $4 \\times \\dfrac{${r} \\times ${r}}{2} = ${2 * q}$ cm².`,
      6: `L'hexagone est formé de $6$ triangles équilatéraux de côté $${r}$ cm et de hauteur $${r / 2 === 1 ? '' : r / 2}\\sqrt{3}$ cm : $6 \\times \\dfrac{${r} \\times ${r / 2 === 1 ? '' : r / 2}\\sqrt{3}}{2} = ${3 * q / 2}\\sqrt{3}$ cm².`,
      8: `L'octogone est formé de $8$ triangles identiques à $OAB$, avec $\\widehat{AOB} = 45^\\circ$. En prenant $[OA]$ pour base, la hauteur issue de $B$ mesure $${r} \\times \\sin(45^\\circ) = ${r / 2 === 1 ? '' : r / 2}\\sqrt{2}$ cm.\n\nAire du polygone : $8 \\times \\dfrac{${r} \\times ${r / 2 === 1 ? '' : r / 2}\\sqrt{2}}{2} = ${2 * q}\\sqrt{2}$ cm².`,
      12: `Le dodécagone est formé de $12$ triangles identiques à $OAB$, avec $\\widehat{AOB} = 30^\\circ$. En prenant $[OA]$ pour base, la hauteur issue de $B$ mesure $${r} \\times \\sin(30^\\circ) = ${r / 2}$ cm.\n\nAire du polygone : $12 \\times \\dfrac{${r} \\times ${r / 2}}{2} = ${3 * q}$ cm².`
    }[n];
    return exo('Chutes d\'une découpe dans un disque', 'Calculer une aire par différence', {
      statement: `Dans un disque de métal de rayon $${r}$ cm, on découpe ${unNom(n)} dont les sommets sont sur le bord du disque.${figPoly(n, { r })}Calculer l'aire exacte du métal perdu, en cm².\n\n*Donner la valeur exacte, par exemple 11π − 7.*`,
      answer: `${q}π-${P[0]}`,
      hint1: 'L\'aire perdue est la différence entre l\'aire du disque et celle du polygone.', hint2: `Partage le polygone en $${n}$ triangles identiques de sommet $O$ : l'angle au centre $\\widehat{AOB}$ mesure $${360 / n}^\\circ$.`,
      solution: `Aire du disque : $\\pi \\times ${r}^2 = ${q}\\pi$ cm².\n\n${detail}\n\nAire perdue : $${q}\\pi - ${P[1]}$ cm², soit environ $${D(dixieme(q * Math.PI - { 4: 2, 6: 1.5 * Math.sqrt(3), 8: 2 * Math.SQRT2, 12: 3 }[n] * q))}$ cm².`
    });
  };

  const FAMILLES_1T8 = [
    [angleCentre, nombreCotes, perimetre, friseSimple, coordPave, fuyante, rapport, vraiFaux, sectionAxe],
    [cotePoly, apotheme, angleInterieur, transformation, friseAlternee, distance, pointDessin, sectionParallele, sectionDiagonale, compterMotifs],
    [airePoly, autourDunPoint, sectionTriangle, grandAxe, tangente, distanceCube, friseArcs],
    [sectionHexagone, sectionTrapeze, pointsEllipse, inclinaison, rosace, coinsArrondis, chutes]
  ];

  Object.assign(window.MathsGenerators, {
    generate1T8(tier) {
      const t = this.resolveTier(tier);
      return Object.assign({ chapterId: '1T8', tier: t }, pick(FAMILLES_1T8[t - 1])());
    }
  });
})();
