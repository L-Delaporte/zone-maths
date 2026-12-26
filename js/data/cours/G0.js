/**
 * Cours G0 : théorème de Pythagore, réciproque et contraposée, au niveau de la 3e. Format : README, « Cours ». Contenu original.
 * Sur les figures : en bleu ce qu'on connaît, en rouge ce qu'on cherche.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, polygone, rect, ellipse, L, T, nom, cote, droit, code } = window.MathsGenerators.atelierFigures;
  const BLEU = { c: C.bleu, w: 3 }, ROUGE = { c: C.rouge, w: 3 };
  const trait = (A, B, o) => L(A[0], A[1], B[0], B[1], o);

  // Triangle de côtés 2 et 3 carreaux : O(0 ; 0), A(3 ; 0), B(0 ; 2). Carré penché sur [AB] : A, (5 ; 3), (2 ; 5), B
  const u = 27, P = (x, y) => [u * x, -u * y];
  const zone = (pts, c, f = 0.2, w = 2.4) => polygone(pts.map((p) => P(...p)), { fond: c, f, c, w });
  const carreaux = (x0, y0, x1, y1) => { let s = ''; for (let x = x0; x <= x1; x++) s += trait(P(x, y0), P(x, y1), { c: C.gris, w: 0.7 }); for (let y = y0; y <= y1; y++) s += trait(P(x0, y), P(x1, y), { c: C.gris, w: 0.7 }); return s; };
  const mot = (x, y, s, c, t = 19) => T(P(x, y)[0], P(x, y)[1] + t / 3, s, { c, t, g: 700, h: 1 });
  const PENCHE = zone([[3, 0], [5, 3], [2, 5], [0, 2]], C.orange);
  const CARRES = fig('Un triangle rectangle : les côtés de son angle droit mesurent 2 et 3 carreaux. Un carré est construit sur chaque côté : un carré bleu de 4 carreaux, un carré vert de 9 carreaux et un carré orange, penché, sur l\'hypoténuse.',
    zone([[0, 0], [0, 2], [-2, 2], [-2, 0]], C.bleu) + zone([[0, 0], [3, 0], [3, -3], [0, -3]], C.vert) + PENCHE + carreaux(-2, 0, 0, 2) + carreaux(0, -3, 3, 0)
    + zone([[0, 0], [3, 0], [0, 2]], C.violet, 0.3) + droit(P(0, 0), P(3, 0), P(0, 2)) + mot(-1, 1, '4', C.bleu) + mot(1.5, -1.5, '9', C.vert) + mot(2.5, 2.5, '4 + 9', C.orange));
  const DECOUPE = fig('Le carré orange est placé dans un grand carré de 5 carreaux de côté. Autour de lui, il reste quatre triangles rectangles égaux, chacun d\'aire 3 carreaux. L\'aire du carré orange est 25 − 4 × 3.',
    carreaux(0, 0, 5, 5) + [[[0, 0], [3, 0], [0, 2]], [[5, 0], [5, 3], [3, 0]], [[5, 5], [2, 5], [5, 3]], [[0, 5], [0, 2], [2, 5]]].map((t) => zone(t, C.violet, 0.3)).join('') + PENCHE
    + [[0.95, 0.7], [4.3, 0.95], [4.05, 4.3], [0.7, 4.05]].map(([x, y]) => mot(x, y, '3', C.violet, 16)).join('') + mot(2.5, 2.5, '25 − 4 × 3', C.orange, 16));

  // Deux cas : l'hypoténuse cherchée, un côté de l'angle droit cherché
  const DEUX = fig('Deux triangles rectangles. À gauche, les côtés de l\'angle droit mesurent 24 cm et 45 cm, et l\'hypoténuse x est cherchée. À droite, l\'hypoténuse mesure 39 cm, un côté de l\'angle droit mesure 36 cm, et l\'autre côté, y, est cherché.',
    (() => { const S = [40, 100], U = [40, 48], V = [138, 100]; return trait(S, U, BLEU) + trait(S, V, BLEU) + trait(U, V, ROUGE) + droit(S, U, V, { c: C.bleu }) + cote(S, U, '24 cm', V, { c: C.bleu }) + cote(S, V, '45 cm', U, { c: C.bleu }) + cote(U, V, 'x', S, { c: C.rouge, t: 17 }) + T(89, 148, 'On ajoute', { g: 700 }); })()
    + (() => { const S = [296, 100], U = [296, 45], V = [164, 100]; return trait(S, V, BLEU) + trait(U, V, BLEU) + trait(S, U, ROUGE) + droit(S, U, V, { c: C.bleu }) + cote(S, V, '36 cm', U, { c: C.bleu }) + cote(U, V, '39 cm', S, { c: C.bleu }) + cote(S, U, 'y', V, { c: C.rouge, t: 17 }) + T(230, 148, 'On soustrait', { g: 700 }); })());

  // Deux triangles rectangles de part et d'autre de [AH]
  const CHAINE = (() => {
    const B = [0, 116], H = [80, 116], D = [240, 116], A = [80, 0], M = [100, 78];
    return fig('Triangle ABC. H est sur [BC] et [AH] est perpendiculaire à [BC]. AB = 7 cm, BH = 4 cm, HC = 8 cm. On cherche AC.',
      trait(A, H, { d: '6 5' }) + trait(B, D, BLEU) + trait(A, B, BLEU) + trait(A, D, ROUGE) + droit(H, A, D, { c: C.bleu }) + cote(A, B, '7 cm', M, { c: C.bleu }) + cote(B, H, '4 cm', M, { c: C.bleu }) + cote(H, D, '8 cm', M, { c: C.bleu }) + cote(A, D, '?', M, { c: C.rouge, t: 17 })
      + nom(A, 'A', M) + nom(B, 'B', M) + nom(D, 'C', M) + T(80, 137, 'H', { g: 700, h: 1 }));
  })();

  // Deux triangles rectangles qui ont [MP] en commun
  const SUITE = (() => {
    const N = [0, 100], M = [0, 0], Q0 = [83, 100], w = 66 / Math.hypot(83, 100), Q = [Q0[0] + 100 * w, Q0[1] - 83 * w], centre = [70, 62];
    return fig('Deux triangles rectangles qui ont le côté [MP] en commun. MNP est rectangle en N : MN = 6 cm et NP = 5 cm. MPQ est rectangle en P : PQ = 4 cm. On cherche MQ.',
      trait(M, Q0, { d: '6 5' }) + trait(M, N, BLEU) + trait(N, Q0, BLEU) + trait(Q0, Q, BLEU) + trait(M, Q, ROUGE) + droit(N, M, Q0, { c: C.bleu }) + droit(Q0, M, Q, { c: C.bleu }) + cote(M, N, '6 cm', centre, { c: C.bleu }) + cote(N, Q0, '5 cm', centre, { c: C.bleu }) + cote(Q0, Q, '4 cm', centre, { c: C.bleu }) + cote(M, Q, '?', centre, { c: C.rouge, t: 17 })
      + nom(M, 'M', centre) + nom(N, 'N', centre) + nom(Q0, 'P', centre) + nom(Q, 'Q', centre));
  })();

  // Quel énoncé citer : ce qu'on sait, ce qu'on obtient, ce qu'on cite
  const CITER = (() => {
    const X = [[0, 118, C.bleu], [121, 98, C.rouge], [222, 99, C.encre]], Y = (k) => 24 + 50 * k;
    const boite = (i, k, lignes) => rect(X[i][0], Y(k), X[i][1], 42, { fond: X[i][2], f: 0.1, c: X[i][2], w: 1.4 }) + lignes.map((s, j) => T(X[i][0] + X[i][1] / 2, Y(k) + 26 + (j - (lignes.length - 1) / 2) * 16, s, { t: 11.6, c: X[i][2], g: i === 2 ? 700 : 600 })).join('');
    const lignes = [[['un angle droit,', 'deux longueurs'], ['la troisième', 'longueur'], ['le théorème']], [['trois longueurs,', 'résultats égaux'], ['le triangle', 'est rectangle'], ['la réciproque']], [['trois longueurs,', 'résultats différents'], ['le triangle n\'est', 'pas rectangle'], ['la contraposée']]];
    return fig('Tableau : ce qu\'on sait, ce qu\'on obtient, ce qu\'on cite. Un angle droit et deux longueurs donnent la troisième longueur : le théorème. Trois longueurs et deux résultats égaux : le triangle est rectangle, la réciproque. Trois longueurs et deux résultats différents : le triangle n\'est pas rectangle, la contraposée.',
      ['On sait', 'On obtient', 'On cite'].map((s, i) => T(X[i][0] + X[i][1] / 2, 12, s, { g: 700, c: X[i][2] })).join('') + lignes.map((l, k) => l.map((t, i) => boite(i, k, t)).join('')).join(''));
  })();

  // Six vignettes : le triangle rectangle à voir est colorié
  const vignette = (i, j, titre, dessin) => { const Q = (x, y) => [170 * i + x, 122 * j + y]; return dessin(Q) + T(170 * i + 82, 122 * j + 104, titre, { t: 13, g: 700 }); };
  const vu = (S, U, V) => polygone([S, U, V], { fond: C.bleu, f: 0.22, c: C.bleu, w: 2.4 }) + droit(S, U, V), gris = { c: C.gris, w: 2 }, cache = { c: C.gris, w: 1.6, d: '5 4' };
  const CACHES = fig('Six figures où un triangle rectangle est colorié. Rectangle : deux côtés et une diagonale. Triangle isocèle : la hauteur, la moitié de la base et un des côtés égaux. Losange : deux demi-diagonales et un côté. Échelle : le mur, le sol et l\'échelle. Pavé droit : la diagonale de la base, une arête verticale et la grande diagonale. Cône : la hauteur, un rayon et une génératrice.',
    vignette(0, 0, 'Rectangle', (Q) => polygone([Q(20, 10), Q(144, 10), Q(144, 80), Q(20, 80)], gris) + vu(Q(144, 80), Q(144, 10), Q(20, 80)))
    + vignette(1, 0, 'Triangle isocèle', (Q) => polygone([Q(82, 4), Q(24, 80), Q(140, 80)], gris) + vu(Q(82, 80), Q(82, 4), Q(24, 80)) + code(Q(24, 80), Q(82, 80), 1) + code(Q(82, 80), Q(140, 80), 1) + code(Q(82, 4), Q(24, 80), 2) + code(Q(82, 4), Q(140, 80), 2))
    + vignette(0, 1, 'Losange', (Q) => polygone([Q(82, 4), Q(146, 44), Q(82, 84), Q(18, 44)], gris) + trait(Q(18, 44), Q(146, 44), gris) + trait(Q(82, 4), Q(82, 84), gris) + vu(Q(82, 44), Q(82, 4), Q(146, 44)))
    + vignette(1, 1, 'Mur et sol', (Q) => trait(Q(14, 82), Q(148, 82), { c: C.gris, w: 4 }) + trait(Q(118, 0), Q(118, 82), { c: C.gris, w: 4 }) + vu(Q(118, 82), Q(118, 10), Q(64, 82)))
    + vignette(0, 2, 'Pavé droit', (Q) => polygone([Q(18, 32), Q(108, 32), Q(108, 82), Q(18, 82)], gris) + polygone([Q(18, 32), Q(52, 8), Q(142, 8), Q(108, 32)], gris) + polygone([Q(108, 32), Q(142, 8), Q(142, 58), Q(108, 82)], gris) + trait(Q(52, 8), Q(52, 58), cache) + trait(Q(52, 58), Q(18, 82), cache) + trait(Q(52, 58), Q(142, 58), cache) + vu(Q(142, 58), Q(142, 8), Q(18, 82)))
    + vignette(1, 2, 'Cône', (Q) => ellipse(...Q(82, 72), 54, 11, gris) + trait(Q(28, 72), Q(82, 2), gris) + vu(Q(82, 72), Q(82, 2), Q(136, 72))));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['G0'] || {};
  window.MATHS_COURSES['G0'] = {
    title: 'G0 : Rappels Théorème de Pythagore et Propriétés',
    domain: 'Espace et Géométrie',
    intro: r`Sur un chantier, un mètre ruban rend deux services. Il aide à trouver une longueur qu'on ne peut pas mesurer. Il aide aussi à vérifier un grand angle droit, sans équerre.

**La question du chapitre :** comment passer d'un angle droit à une longueur, puis de trois longueurs à un angle droit ?`,
    prerequis: [
      { id: '4G1', pour: 'le théorème de Pythagore et sa réciproque dans un seul triangle' },
      { id: '4N4', pour: 'les carrés parfaits et l\'encadrement d\'une racine carrée' }
    ],
    objectives: [
      'Repérer l\'hypoténuse, puis choisir entre ajouter et soustraire les carrés.',
      'Donner une longueur en valeur exacte, puis arrondie.',
      'Enchaîner deux triangles rectangles sans arrondir trop tôt.',
      'Démontrer qu\'un triangle est rectangle, ou qu\'il ne l\'est pas.'
    ],
    keyPoints: [
      {
        title: '1. Le théorème de Pythagore',
        content: r`Dans un triangle rectangle, deux côtés donnent le troisième.

:::definition Hypoténuse
Dans un triangle rectangle, l'**hypoténuse** est le côté en face de l'angle droit. C'est le plus grand côté.
:::

:::theoreme Théorème de Pythagore
**Si** un triangle $ABC$ est rectangle en $A$, **alors** $BC^2 = AB^2 + AC^2$.
:::

Le carré de l'hypoténuse est égal à la somme des carrés des deux autres côtés. Cela se lit avec des aires.
` + CARRES + r`
Les côtés de l'angle droit mesurent $2$ et $3$ carreaux. Le carré orange a donc une aire de $4 + 9 = 13$ carreaux.

**Pourquoi ?** On entoure le carré orange d'un grand carré de côté $5$.
` + DECOUPE + r`
Il reste quatre triangles égaux. Chacun est la moitié d'un rectangle de $2$ sur $3$ : son aire est $3$. Le carré orange a donc une aire de $25 - 12 = 13$ carreaux.

:::demonstration Avec n'importe quel triangle rectangle
On refait la figure avec des côtés $a$ et $b$, et une hypoténuse $c$. À chaque coin du carré orange, deux angles aigus et un angle droit font $180^\circ$ : le tour est un carré, de côté $a + b$. L'aire des quatre triangles est $4 \times \dfrac{ab}{2} = 2ab$.

Donc $c^2 = (a + b)^2 - 2ab$. On développe (chapitre N2) : $ {c^2 = a^2 + 2ab + b^2 - 2ab}$, soit $ {c^2 = a^2 + b^2}$.
:::`
      },
      {
        title: '2. Ajouter ou soustraire',
        content: r`On repère l'hypoténuse. Est-ce elle que l'on cherche ?
` + DEUX + r`
:::exemple Les deux cas de la figure
À gauche, on cherche l'hypoténuse : $ {x^2 = 24^2 + 45^2 = 2\,601}$. Une longueur est positive, donc $x = \sqrt{2\,601} = 51$ cm.

À droite, on la connaît : $39^2 = 36^2 + y^2$. Donc $ {y^2 = 1\,521 - 1\,296 = 225}$ et $y = 15$ cm.
:::

:::question Un côté de l'angle droit est plus long que l'hypoténuse. D'où vient l'erreur ?
On a sans doute ajouté les carrés au lieu de les soustraire. L'hypoténuse est le plus grand côté : on le vérifie à la fin.
:::`
      },
      {
        title: '3. Valeur exacte, valeur arrondie',
        content: r`Souvent, le carré trouvé n'est pas un carré parfait.

:::exemple Une hypoténuse de carré 45
Les côtés de l'angle droit mesurent $3$ cm et $6$ cm. L'hypoténuse $h$ vérifie $h^2 = 9 + 36 = 45$.

• **Valeur exacte :** $h = \sqrt{45}$ cm.
• **Encadrement :** $36 < 45 < 49$, donc $6 < h < 7$.
• **Valeur arrondie :** la calculatrice affiche $6{,}708\ldots$, donc $h \approx 6{,}7$ cm au dixième près.
:::

On écrit $=$ avec la valeur exacte et $\approx$ avec une valeur arrondie. L'énoncé dit laquelle donner.

:::question Peut-on dire : $h^2 = 45$, donc $h = 45 : 2$ ?
Non. On cherche le nombre positif dont le carré est $45$. Or $22{,}5 \times 22{,}5$ dépasse $500$ : la racine carrée n'est pas la moitié.
:::`
      },
      {
        title: '4. Enchaîner deux triangles',
        content: r`Parfois, il manque une longueur pour appliquer le théorème. On la cherche dans un autre triangle rectangle.
` + CHAINE + r`
:::exemple Du triangle $ABH$ au triangle $AHC$
On cherche $AC$, mais $AH$ manque. Or $[AH]$ est un côté des deux triangles rectangles.

Dans $ABH$, rectangle en $H$ : $AH^2 = 7^2 - 4^2 = 33$.

Dans $AHC$, rectangle en $H$ : $ {AC^2 = AH^2 + HC^2}$, soit $33 + 64 = 97$. Donc $AC = \sqrt{97} \approx 9{,}85$ cm.
:::

Le calcul utilise $AH^2$ : on garde $33$, sans prendre sa racine carrée.

:::question Que se passe-t-il si on arrondit $AH$ à $5{,}7$ ?
On obtient $AC^2 = 5{,}7^2 + 64 = 96{,}49$, puis $AC \approx 9{,}82$ : le résultat est faux au centième. On arrondit une seule fois, à la fin.
:::`
      },
      {
        title: '5. Un triangle est-il rectangle ?',
        content: r`Cette fois, on connaît trois longueurs et aucun angle.

:::propriete Réciproque du théorème de Pythagore
**Si** $BC^2 = AB^2 + AC^2$, **alors** le triangle $ABC$ est rectangle en $A$.
:::

:::propriete Contraposée du théorème de Pythagore
$[BC]$ est le plus grand côté. **Si** $BC^2 \neq AB^2 + AC^2$, **alors** le triangle $ABC$ n'est pas rectangle.
:::

:::exemple Deux triangles
**Côtés de $2{,}1$ cm, $2{,}8$ cm et $3{,}5$ cm.** D'une part, $3{,}5^2 = 12{,}25$. D'autre part, $ {2{,}1^2 + 2{,}8^2 = 4{,}41 + 7{,}84 = 12{,}25}$. Les résultats sont égaux : d'après la réciproque, le triangle est rectangle.

**Côtés de $6$ cm, $9$ cm et $11$ cm.** D'une part, $11^2 = 121$. D'autre part, $6^2 + 9^2 = 117$. Les résultats sont différents : d'après la contraposée, il n'est pas rectangle, même s'il en a l'air.
:::

On calcule **séparément**. Écrire l'égalité dès le début, ce serait utiliser ce qu'on veut démontrer.
` + CITER + r``
      },
      {
        title: '6. Trouver le triangle rectangle',
        content: r`Dans un problème, le triangle rectangle est rarement tracé. On cherche un angle droit.
` + CACHES + r`
• **Rectangle :** deux côtés et une diagonale.
• **Triangle isocèle :** la hauteur coupe la base en son milieu.
• **Losange :** les diagonales sont perpendiculaires et se coupent en leur milieu.
• **Mur et sol :** un mur vertical est perpendiculaire à un sol horizontal.
• **Pavé droit :** une arête verticale est perpendiculaire à la diagonale de la base.
• **Cône :** la hauteur est perpendiculaire au rayon.

:::exemple Hauteur d'un triangle équilatéral
Le côté mesure $10$ cm, donc la moitié de la base mesure $5$ cm. La hauteur $h$ vérifie $h^2 = 10^2 - 5^2 = 75$. Donc $h = \sqrt{75} \approx 8{,}7$ cm.
:::

:::remarque Des triangles rectangles à connaître
Leurs côtés mesurent $3$, $4$, $5$ ou $5$, $12$, $13$. En multipliant les trois longueurs par un même nombre, le triangle reste rectangle : $6$, $8$, $10$ par exemple.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer une longueur',
        example: r`$KLM$ est rectangle en $K$, avec $LM = 5{,}3$ cm et $KL = 2{,}8$ cm. Calculer $KM$.`,
        steps: [
          r`**Repérer l'hypoténuse.** Elle est en face de l'angle droit $K$ : c'est $[LM]$.`,
          r`**Citer le théorème.** Le triangle $KLM$ est rectangle en $K$. D'après le théorème de Pythagore, $LM^2 = KL^2 + KM^2$.`,
          r`**Isoler le carré cherché.** $5{,}3^2 = 2{,}8^2 + KM^2$, donc $ {KM^2 = 28{,}09 - 7{,}84 = 20{,}25}$.`,
          r`**Prendre la racine carrée.** $KM$ est une longueur, donc $KM = \sqrt{20{,}25} = 4{,}5$ cm.`,
          r`**Contrôler.** $4{,}5 < 5{,}3$ : l'hypoténuse reste le plus grand côté.`
        ]
      },
      {
        title: 'Méthode : Enchaîner deux triangles rectangles',
        example: r`$MNP$ est rectangle en $N$ et $MPQ$ en $P$. On a $MN = 6$ cm, $NP = 5$ cm et $PQ = 4$ cm. Calculer $MQ$ au dixième près.` + SUITE,
        steps: [
          r`**Partir de la question.** $[MQ]$ est l'hypoténuse de $MPQ$ : $MQ^2 = MP^2 + PQ^2$. Il manque $MP$.`,
          r`**Chercher l'autre triangle.** $[MP]$ est aussi l'hypoténuse de $MNP$ : $MP^2 = 6^2 + 5^2 = 61$.`,
          r`**Garder le carré.** $MQ^2 = 61 + 4^2 = 77$.`,
          r`**Arrondir à la fin.** $MQ = \sqrt{77} \approx 8{,}8$ cm.`
        ]
      },
      {
        title: 'Méthode : Démontrer qu\'un triangle est rectangle, ou non',
        example: r`$RS = 6{,}5$ cm, $ST = 7{,}2$ cm et $RT = 9{,}7$ cm. Le triangle $RST$ est-il rectangle ?`,
        steps: [
          r`**Trouver le plus grand côté.** C'est $[RT]$ : lui seul peut être l'hypoténuse.`,
          r`**Calculer séparément.** D'une part, $RT^2 = 9{,}7^2 = 94{,}09$. D'autre part, $RS^2 + ST^2 = 6{,}5^2 + 7{,}2^2$, ce qui donne aussi $94{,}09$.`,
          r`**Comparer, puis conclure.** $RT^2 = RS^2 + ST^2$. D'après la réciproque du théorème de Pythagore, $RST$ est rectangle en $S$, le sommet en face de $[RT]$.`,
          r`**Conclure dans l'autre cas.** Avec deux résultats différents, on écrirait : $RT^2 \neq RS^2 + ST^2$. D'après la contraposée du théorème de Pythagore, $RST$ n'est pas rectangle.`
        ]
      },
      {
        title: 'Méthode : Résoudre un problème avec un schéma',
        example: r`Un câble relie le haut de deux mâts verticaux, de $9$ m et $5$ m, distants de $7$ m sur un sol horizontal. Quelle est sa longueur ?`,
        steps: [
          r`**Chercher un angle droit.** On trace l'horizontale qui part du haut du petit mât. Elle est perpendiculaire au grand mât.`,
          r`**Trouver deux longueurs.** Les côtés de l'angle droit mesurent $7$ m et $9 - 5 = 4$ m. Le câble est l'hypoténuse.`,
          r`**Appliquer le théorème.** La longueur $c$ du câble vérifie $c^2 = 7^2 + 4^2 = 65$.`,
          r`**Répondre à la question.** Le câble mesure $\sqrt{65}$ m, soit environ $8{,}1$ m.`
        ]
      }
    ],
    traps: [
      r`**Ajouter les longueurs.** Ce sont leurs carrés qui s'ajoutent.`,
      r`**Oublier la racine carrée.** $h^2 = 45$ donne $h = \sqrt{45}$, et non $h = 45$.`,
      r`**Ajouter les carrés pour un côté de l'angle droit.** On part du carré de l'hypoténuse, et on soustrait.`,
      r`**Citer la réciproque pour un triangle qui n'est pas rectangle.** Résultats différents : c'est la contraposée.`,
      r`**Prendre toute la base d'un triangle isocèle.** La hauteur la coupe en deux : on utilise la moitié.`
    ],
    recap: [
      r`$ABC$ rectangle en $A$ : $BC^2 = AB^2 + AC^2$. L'hypoténuse est en face de l'angle droit.`,
      r`Hypoténuse cherchée : on ajoute. Côté de l'angle droit cherché : on soustrait.`,
      r`$h^2 = 45$ : valeur exacte $h = \sqrt{45}$, valeur arrondie $h \approx 6{,}7$. On arrondit à la fin.`,
      r`Trois longueurs : on compare le plus grand carré et la somme des deux autres.`,
      r`Résultats égaux : réciproque. Résultats différents : contraposée.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
