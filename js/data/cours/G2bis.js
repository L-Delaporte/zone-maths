/**
 * Cours G2bis : choisir entre Pythagore, Thalès, leurs réciproques et la trigonométrie. Format : README, « Cours ». Contenu original.
 * Sur toutes les figures : en bleu ce qu'on connaît, en rouge ce qu'on cherche.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, polygone, rect, ligne, L, T, nom, cote, droit, angle, point, vers } = window.MathsGenerators.atelierFigures;
  const BLEU = { c: C.bleu, w: 3 }, ROUGE = { c: C.rouge, w: 3 };
  const trait = (A, B, o) => L(A[0], A[1], B[0], B[1], o);
  const entre = (A, B, t) => [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t];

  // Une vignette par outil : 165 px de large, titre en dessous
  const vignette = (i, j, titre, dessin) => { const P = (x, y) => [165 * i + x, 118 * j + y]; return dessin(P) + T(165 * i + 78, 118 * j + 94, titre, { t: 13, g: 700 }); };
  const rectangle = (P) => [P(28, 68), P(128, 68), P(28, 8)];
  const connus = (...points) => points.map((p) => point(p, C.bleu)).join('');
  const emboite = (P) => { const S = P(78, 0), U = P(14, 68), V = P(142, 68); return [S, U, V, entre(S, U, 0.5), entre(S, V, 0.5)]; };
  const OUTILS = fig('Six croquis ; en bleu ce qui est connu, en rouge ce qui est cherché. 1. Théorème de Pythagore : triangle rectangle, les deux côtés de l\'angle droit sont connus, l\'hypoténuse est cherchée. 2. Trigonométrie : triangle rectangle, un angle aigu et son côté adjacent sont connus, le côté opposé est cherché. 3. Thalès, triangles emboîtés : deux droites parallèles et trois longueurs connues, la quatrième est cherchée. 4. Thalès, papillon : deux droites parallèles et trois longueurs connues, la quatrième est cherchée. 5. Réciproque de Pythagore : les trois côtés sont connus, on cherche si l\'angle est droit. 6. Réciproque de Thalès : quatre longueurs connues sur deux sécantes, on cherche si deux droites sont parallèles.',
    vignette(0, 0, 'Théorème de Pythagore', (P) => { const [A, B, D] = rectangle(P); return trait(B, D, ROUGE) + trait(A, B, BLEU) + trait(A, D, BLEU) + droit(A, B, D, { c: C.bleu }) + cote(B, D, '?', A, { c: C.rouge, t: 16 }); })
    + vignette(1, 0, 'Trigonométrie', (P) => { const [A, B, D] = rectangle(P); return trait(B, D) + trait(A, D, ROUGE) + trait(A, B, BLEU) + droit(A, B, D, { c: C.bleu }) + angle(B, A, D, '', { c: C.bleu, r: 30 }) + cote(A, D, '?', B, { c: C.rouge, t: 16 }); })
    + vignette(0, 1, 'Thalès (emboîtés)', (P) => { const [S, U, V, M, N] = emboite(P); return trait(S, V) + trait(S, U, BLEU) + trait(U, V, BLEU) + trait(M, N, ROUGE) + connus(S, U, M) + T(...P(78, 57), '//', { c: C.bleu, g: 700 }) + T(...P(78, 29), '?', { c: C.rouge, t: 16 }); })
    + vignette(1, 1, 'Thalès (papillon)', (P) => { const S = P(78, 26), U = P(28, 68), V = P(128, 68), M = P(104, 4), N = P(52, 4); return trait(V, N) + trait(U, M, BLEU) + trait(M, N, BLEU) + trait(U, V, ROUGE) + connus(S, U, M) + T(...P(42, 41), '//', { c: C.bleu, g: 700 }) + T(...P(78, 62), '?', { c: C.rouge, t: 16 }); })
    + vignette(0, 2, 'Réciproque de Pythagore', (P) => { const A = P(58, 6), B = P(14, 68), D = P(142, 68); return trait(B, D, BLEU) + trait(A, B, BLEU) + trait(A, D, BLEU) + droit(A, B, D) + T(A[0] + 4, A[1] + 36, '?', { c: C.rouge, t: 16 }); })
    + vignette(1, 2, 'Réciproque de Thalès', (P) => { const [S, U, V, M, N] = emboite(P); return trait(S, U, BLEU) + trait(S, V, BLEU) + trait(U, V, ROUGE) + trait(M, N, ROUGE) + connus(S, U, V, M, N) + T(...P(78, 57), '// ?', { c: C.rouge, g: 700 }); }));

  // Arbre de choix : ce qu'on cherche, ce qu'on connaît, l'outil
  const boite = (x, y, w, lignes, o) => rect(x, y - 19, w, 38, { fond: o.c, f: 0.1, c: o.c, w: 1.4 }) + lignes.map((s, k) => T(x + w / 2, y + 5 + (k - (lignes.length - 1) / 2) * 15, s, { t: 12, c: o.c, g: o.g || 600 })).join('');
  const Y = (k) => 38 + 47 * k;
  const ARBRE = fig('Arbre de choix en trois colonnes : ce qu\'on cherche, ce qu\'on connaît, l\'outil. On cherche une longueur : avec des droites parallèles et trois longueurs, théorème de Thalès ; avec un angle droit et deux côtés, théorème de Pythagore ; avec un angle droit, un côté et un angle aigu, trigonométrie. On cherche un angle aigu, avec un angle droit et deux côtés : trigonométrie. On veut prouver un angle droit, avec les trois côtés : réciproque de Pythagore. On veut prouver que des droites sont parallèles, avec quatre longueurs : réciproque de Thalès.',
    T(47, 5, 'On cherche', { t: 13, g: 700, c: C.rouge }) + T(164, 5, 'On connaît', { t: 13, g: 700, c: C.bleu }) + T(280, 5, 'Outil', { t: 13, g: 700 })
    + [[1, 0], [1, 1], [1, 2], [3, 3], [4, 4], [5, 5]].map(([a, b]) => L(94, Y(a), 108, Y(b), { c: C.gris, w: 1.6 }) + L(220, Y(b), 230, Y(b), { c: C.gris, w: 1.6 })).join('')
    + [[1, ['une', 'longueur']], [3, ['un angle aigu']], [4, ['à prouver :', 'un angle droit']], [5, ['à prouver :', 'des parallèles']]].map(([k, s]) => boite(0, Y(k), 94, s, { c: C.rouge })).join('')
    + [['des parallèles', 'et trois longueurs'], ['un angle droit', 'et deux côtés'], ['un angle droit, un', 'côté, un angle aigu'], ['un angle droit', 'et deux côtés'], ['les trois côtés'], ['quatre longueurs']].map((s, k) => boite(108, Y(k), 112, s, { c: C.bleu })).join('')
    + [['Théorème', 'de Thalès'], ['Théorème', 'de Pythagore'], ['Trigonométrie'], ['Trigonométrie'], ['Réciproque', 'de Pythagore'], ['Réciproque', 'de Thalès']].map((s, k) => boite(230, Y(k), 100, s, { c: C.encre, g: 700 })).join(''));

  // Deux cerfs-volants, même ficelle : deux jeux de données, deux outils
  const volant = (x, b, h, plus) => { const P = [x, 100], H = [x + b, 100], K = [x + b, 100 - h]; return L(x - 12, 100, x + b + 12, 100, { c: C.gris }) + trait(P, K, BLEU) + trait(H, K, Object.assign({ d: '6 5' }, ROUGE)) + droit(H, P, K, { c: C.bleu }) + polygone([[K[0], K[1] - 14], [K[0] + 9, K[1]], [K[0], K[1] + 9], [K[0] - 9, K[1]]], { fond: C.orange, f: 0.6, c: C.orange, w: 1 }) + cote(P, K, '50 m', H, { c: C.bleu }) + cote(H, K, 'h ?', P, { c: C.rouge }) + plus(P, H, K); };
  const VOLANT = fig('Deux cerfs-volants, chacun au bout d\'une ficelle tendue de 50 m attachée au sol. La ficelle, le sol et la hauteur h, cherchée, forment un triangle rectangle. À gauche, on connaît aussi la distance au sol, 30 m. À droite, on connaît aussi l\'angle entre la ficelle et le sol, 50°.',
    volant(30, 69, 92, (P, H, K) => trait(P, H, BLEU) + cote(P, H, '30 m', K, { c: C.bleu })) + volant(205, 74, 88, (P, H, K) => angle(P, H, K, '50°', { c: C.bleu, r: 20 })));

  // Un mât et deux câbles : le côté commun sert de relais
  const u = 27, D = [0, 136], F = [6 * u, 136], A = [6 * u, 0], E = [11 * u, 136];
  const MAT = fig('Mât vertical [AB], B au sol. À gauche, le câble [AD] : BD = 6 m et l\'angle en D vaut 40°. À droite, le câble [AC] : BC = 5 m et AC est cherché. Les triangles ABD et ABC sont rectangles en B et ont le côté [AB] en commun. Étape 1 : triangle ABD. Étape 2 : triangle ABC.',
    trait(D, A) + trait(A, E, ROUGE) + trait(D, F, BLEU) + trait(F, E, BLEU) + trait(A, F, { c: C.vert, w: 4 }) + droit(F, A, E, { c: C.bleu }) + droit(F, A, D, { c: C.bleu })
    + angle(D, F, A, '40°', { c: C.bleu }) + cote(D, F, '6 m', A, { c: C.bleu }) + cote(F, E, '5 m', A, { c: C.bleu }) + cote(A, E, '?', D, { c: C.rouge, t: 16 })
    + T(110, 98, 'étape 1', { t: 13 }) + T(202, 98, 'étape 2', { t: 13 }) + T(D[0] - 10, D[1] + 5, 'D', { g: 700 }) + T(F[0], F[1] + 18, 'B', { g: 700 }) + T(A[0], A[1] - 8, 'A', { g: 700 }) + T(E[0] + 10, E[1] + 5, 'C', { g: 700 }));

  // Problème type brevet : ABC rectangle en A, (MN) // (BC)
  const a = [0, 132], b = [0, 0], c = [176, 132], m = [0, 66], n = [88, 132];
  const BREVET = fig('Triangle ABC rectangle en A. M est le milieu de [AB], N est sur [AC], (MN) est parallèle à (BC). AM = 3 cm, AB = 6 cm, AC = 8 cm. MN est cherché.',
    polygone([a, b, c], { fond: C.bleu, f: 0.08 }) + trait(m, n, ROUGE) + droit(a, b, c, { c: C.bleu }) + cote(m, n, '?', a, { c: C.rouge, t: 16 })
    + L(-34, 0, -34, 132, BLEU) + L(-40, 0, -28, 0, { c: C.bleu }) + L(-40, 132, -28, 132, { c: C.bleu }) + T(-42, 71, '6 cm', { a: 'end', c: C.bleu }) + T(8, 104, '3 cm', { a: 'start', c: C.bleu, h: 1 }) + T(118, 151, 'AC = 8 cm', { c: C.bleu })
    + nom(a, 'A', n) + nom(b, 'B', c) + nom(c, 'C', b) + T(-13, 71, 'M', { g: 700 }) + T(88, 122, 'N', { g: 700, h: 1 }) + T(120, 40, '(MN) // (BC)', { a: 'start', c: C.bleu, t: 13 }));

  // Ombres d'un piquet et d'un arbre
  const o = [0, 120], S = [264, 120], K = [264, 0], q = [44, 120], w = [44, 100];
  const OMBRES = fig('Ombres sur un sol horizontal, qui finissent au même point O. Le piquet [PQ] mesure 1,5 m et son ombre [OP] 2 m. L\'arbre [AB] est cherché et son ombre [OA] mesure 12 m. Le piquet et l\'arbre sont verticaux, donc parallèles. Le rayon de soleil passe par O, Q et B.',
    trait(o, K, { c: C.orange, w: 1.8 }) + trait(o, S, { c: C.gris }) + trait(q, w, BLEU) + trait(S, K, ROUGE) + droit(S, o, K, { c: C.bleu })
    + T(52, 113, '1,5 m', { a: 'start', c: C.bleu, h: 1 }) + T(22, 138, '2 m', { c: C.bleu }) + L(0, 150, 264, 150, { c: C.bleu, w: 1.6 }) + L(0, 145, 0, 155, { c: C.bleu, w: 1.6 }) + L(264, 145, 264, 155, { c: C.bleu, w: 1.6 }) + T(150, 168, '12 m', { c: C.bleu })
    + T(274, 65, '?', { a: 'start', c: C.rouge, t: 16 }) + T(-10, 125, 'O', { g: 700 }) + T(48, 138, 'P', { g: 700 }) + T(38, 92, 'Q', { g: 700 }) + T(278, 125, 'A', { g: 700 }) + T(278, 6, 'B', { g: 700 }));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['G2bis'] || {};
  window.MATHS_COURSES['G2bis'] = {
    title: 'G2 bis : Synthèse — Pythagore, Thalès ou trigonométrie ?',
    domain: 'Espace et Géométrie',
    intro: r`On construit le toit d'un abri. Quelle est la longueur d'un pan de toit ? Quel est l'angle de sa pente ? La poutre est-elle parallèle au sol ? Le mur est-il d'équerre ? Quatre questions, quatre outils.

**La question du chapitre :** comment reconnaître le bon outil **avant** de calculer, et que faire quand un seul outil ne suffit pas ?`,
    prerequis: [
      { id: 'G0', pour: 'calculer un côté d\'un triangle rectangle, prouver qu\'un triangle est rectangle ou non' },
      { id: 'G1', pour: 'écrire les quotients égaux, prouver que deux droites sont parallèles ou non' },
      { id: 'G2', pour: 'cosinus, sinus et tangente, et les touches de la calculatrice' }
    ],
    objectives: [
      'Repérer les indices décisifs d\'un énoncé ou d\'une figure.',
      'Choisir entre Pythagore, Thalès, leurs réciproques et la trigonométrie.',
      'Distinguer ce qui est donné de ce qui est à prouver.',
      'Enchaîner deux outils dans le bon ordre.',
      'Contrôler qu\'un résultat est possible.'
    ],
    keyPoints: [
      {
        title: '1. Cinq outils, et ce que chacun sait faire',
        content: r`:::idee
Chaque outil a ses données et sa question. Sur les figures : en **bleu**, ce qu'on connaît ; en **rouge**, ce qu'on cherche.
:::

` + OUTILS + r`

:::propriete À quoi sert chaque outil
• **Théorème de Pythagore** : calculer le troisième côté d'un triangle rectangle.
• **Trigonométrie** : calculer un côté ou un angle aigu d'un triangle rectangle.
• **Théorème de Thalès** : calculer une longueur, avec deux droites parallèles et deux sécantes.
• **Réciproque de Pythagore** : prouver qu'un triangle est rectangle.
• **Réciproque de Thalès** : prouver que deux droites sont parallèles.
:::`
      },
      {
        title: '2. Trois questions avant de calculer',
        content: r`:::methode
1. **Que cherche-t-on ?** Une longueur, un angle ou une preuve.
2. **Un angle droit est-il connu ?**
3. **Des droites parallèles sont-elles connues ?**
:::

On lit l'arbre de gauche à droite :

` + ARBRE + r`

:::exemple
Dans un triangle $ABC$, $M \in [AB]$, $N \in [AC]$ et $(MN) \parallel (BC)$. On connaît $AM$, $AB$ et $BC$. Calculer $MN$.

On cherche une longueur. Aucun angle droit n'est annoncé, mais des parallèles sont données : c'est le théorème de Thalès, avec $\dfrac{AM}{AB} = \dfrac{MN}{BC}$.
:::

:::question Quel outil pour chaque question de l'abri ?
• Longueur d'un pan : un angle droit et deux côtés connus. **Pythagore.**
• Pente : un angle. **Trigonométrie.**
• Poutre parallèle au sol ? À prouver. **Réciproque de Thalès.**
• Mur d'équerre ? À prouver. **Réciproque de Pythagore.**
:::`
      },
      {
        title: '3. Donné ou à prouver : théorème ou réciproque ?',
        content: r`:::idee
L'angle droit et les parallèles sont parfois une **donnée**, parfois la **question**. Une figure qui a l'air juste ne prouve rien.
:::

| Dans l'énoncé | Ce que c'est |
|:---|:---|
| codage, « rectangle en $A$ », carré, mur et sol, nord et est | angle droit donné |
| « $(MN) \parallel (BC)$ », rayons du soleil, poteaux verticaux, perpendiculaires à une même droite | parallèles données |
| « est-il rectangle ? », « d'équerre ? » | angle droit à prouver |
| « sont-elles parallèles ? » | parallèles à prouver |

:::propriete
• **Donné** : on calcule, avec un théorème ou la trigonométrie.
• **À prouver** : on calcule séparément, puis on compare. Résultats égaux : on conclut avec la **réciproque**. Résultats différents : avec la **contraposée** du théorème.
:::

:::exemple Un triangle qui a l'air rectangle
Ses côtés mesurent $6$ cm, $8$ cm et $9{,}9$ cm. D'une part, $9{,}9^2 = 98{,}01$. D'autre part, $6^2 + 8^2 = 100$. Ces nombres sont différents : le triangle n'est pas rectangle.

Avec $10$ cm au lieu de $9{,}9$ cm, on trouve deux fois $100$ : le triangle est rectangle.
:::

:::exemple Des droites qui ont l'air parallèles
$M \in [AB]$ et $N \in [AC]$. On calcule séparément :

$$\frac{AM}{AB} = \frac{3}{5} = 0{,}6 \qquad \frac{AN}{AC} = \frac{4{,}5}{7{,}5} = 0{,}6$$

Ces quotients sont égaux et les points sont alignés dans le même ordre : d'après la réciproque de Thalès, $(MN)$ et $(BC)$ sont parallèles.
:::`
      },
      {
        title: '4. Triangle rectangle : Pythagore ou trigonométrie ?',
        content: r`:::idee
On compte les côtés connus, puis on regarde si un angle aigu intervient.
:::

` + VOLANT + r`

:::exemple Une question, deux outils
À quelle hauteur $h$ vole chaque cerf-volant ?

• **À gauche, deux côtés connus : Pythagore.** $h^2 = 50^2 - 30^2 = 1\,600$, donc $h = 40$ m.
• **À droite, un côté et un angle aigu : trigonométrie.** $h$ est le côté opposé à l'angle, $50$ m l'hypoténuse : $\sin(50^\circ) = \dfrac{h}{50}$, donc $ {h = 50 \times \sin(50^\circ)} \approx 38{,}3$ m.
:::

:::question À gauche, on cherche l'angle entre la ficelle et le sol. Quel outil ?
La trigonométrie. Pour cet angle, $30$ m est le côté adjacent et $50$ m l'hypoténuse : son cosinus vaut $\dfrac{30}{50} = \dfrac{3}{5}$. L'angle mesure environ $53^\circ$.
:::`
      },
      {
        title: '5. Deux outils à la suite : partir de la question',
        content: r`:::methode
1. Quel outil donnerait la réponse ?
2. Quelle donnée lui manque ?
3. On calcule **d'abord** cette donnée, avec un autre outil.
:::

` + MAT + r`

:::exemple Un mât et deux câbles
On cherche $AC$. Dans $ABC$, rectangle en $B$, Pythagore convient, mais $AB$ manque. Ce côté, en vert, est aussi dans $ABD$.

• **Trigonométrie**, dans $ABD$ : $\tan(40^\circ) = \dfrac{AB}{6}$, donc $AB = 6 \times \tan(40^\circ)$.
• **Pythagore**, dans $ABC$ : $ {AC^2 = AB^2 + 5^2} \approx 50{,}35$, donc $AC \approx 7{,}1$ m.
:::

:::remarque
Souvent : Pythagore et Thalès, dans un sens ou dans l'autre ; trigonométrie, puis Pythagore ; une réciproque, puis le calcul qu'elle permet.
:::`
      },
      {
        title: '6. Le résultat est-il possible ?',
        content: r`:::propriete Trois contrôles rapides
• L'hypoténuse est le plus grand côté.
• Le cosinus et le sinus d'un angle aigu sont entre $0$ et $1$.
• Dans des triangles emboîtés, les côtés du petit sont plus courts que ceux du grand.
:::

:::question Hypoténuse $13$ cm, un côté $5$ cm. Un élève trouve $13{,}9$ cm pour le dernier côté. Est-ce possible ?
Non : il serait plus long que l'hypoténuse. L'élève a ajouté les carrés. Il faut les soustraire : $13^2 - 5^2 = 144$, donc ce côté mesure $12$ cm.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Choisir l\'outil en trois questions',
        example: r`$EFG$ est rectangle en $F$, $EF = 6$ cm et $EG = 10$ cm. Calculer l'angle $\widehat{FEG}$, arrondi au degré.`,
        steps: [
          r`**Dire ce qu'on cherche.** Un angle : Pythagore et Thalès ne donnent que des longueurs.`,
          r`**Chercher un angle droit, des parallèles.** L'angle en $F$ est droit : on peut utiliser la trigonométrie.`,
          r`**Nommer les côtés connus.** Pour l'angle en $E$, $[EF]$ est le côté adjacent et $[EG]$ l'hypoténuse : c'est le cosinus.`,
          r`**Calculer et contrôler.** $\cos(\widehat{FEG}) = \dfrac{6}{10} = \dfrac{3}{5}$, donc $\widehat{FEG} \approx 53^\circ$. C'est bien un angle aigu.`
        ]
      },
      {
        title: 'Méthode : Ordonner deux outils (type brevet)',
        example: r`Toutes les données sont sur la figure. Calculer $MN$.` + BREVET,
        steps: [
          r`**Trouver l'outil final.** $(MN) \parallel (BC)$ : d'après le théorème de Thalès, $\dfrac{AM}{AB} = \dfrac{MN}{BC}$.`,
          r`**Repérer ce qui manque.** $BC$ n'est pas connu. C'est l'hypoténuse de $ABC$.`,
          r`**Le calculer d'abord.** D'après le théorème de Pythagore, $BC^2 = 6^2 + 8^2 = 100$, donc $BC = 10$ cm.`,
          r`**Revenir à l'outil final.** $MN = \dfrac{3 \times 10}{6} = 5$ cm.`
        ]
      },
      {
        title: 'Méthode : Prouver l\'angle droit, puis s\'en servir',
        example: r`Dans le triangle $ABC$, $AB = 8$ cm, $AC = 15$ cm et $BC = 17$ cm. Calculer l'angle $\widehat{ABC}$, arrondi au degré.`,
        steps: [
          r`**Repérer ce qui manque.** Un angle : c'est la trigonométrie. Mais l'énoncé ne dit pas que $ABC$ est rectangle.`,
          r`**Calculer séparément.** D'une part, $17^2 = 289$. D'autre part, $8^2 + 15^2 = 289$.`,
          r`**Conclure.** $BC^2 = AB^2 + AC^2$ : d'après la réciproque du théorème de Pythagore, $ABC$ est rectangle en $A$.`,
          r`**S'en servir.** $\cos(\widehat{ABC}) = \dfrac{AB}{BC} = \dfrac{8}{17}$, donc $\widehat{ABC} \approx 62^\circ$.`
        ]
      },
      {
        title: 'Méthode : Passer d\'un texte à une figure codée',
        example: r`Un piquet de $1{,}5$ m a une ombre de $2$ m. L'ombre d'un arbre mesure $12$ m et finit au même point. Quelle est la hauteur de l'arbre ?`,
        steps: [
          r`**Dessiner à main levée.** Le sol, le piquet, l'arbre et le rayon de soleil qui passe par leurs sommets.` + OMBRES,
          r`**Coder ce qui est sûr.** Le piquet et l'arbre sont verticaux : ils sont parallèles.`,
          r`**Choisir l'outil.** Des parallèles, une longueur cherchée : c'est le théorème de Thalès.`,
          r`**Calculer.** $\dfrac{2}{12} = \dfrac{1{,}5}{AB}$, donc $AB = \dfrac{1{,}5 \times 12}{2} = 9$. L'arbre mesure $9$ m.`
        ]
      }
    ],
    traps: [
      r`Chercher un angle avec Pythagore : ce théorème ne relie que des longueurs. Pour un angle, c'est la trigonométrie.`,
      r`Utiliser Pythagore avec un seul côté connu : il en faut deux. Avec un côté et un angle aigu, c'est la trigonométrie.`,
      r`Écrire un cosinus sans angle droit : il doit être donné, ou prouvé. Dans un triangle isocèle, on trace la hauteur : elle coupe la base en son milieu.`,
      r`Écrire « d'après le théorème de Thalès, les droites sont parallèles » : pour prouver, c'est la réciproque.`,
      r`Arrondir trop tôt : on garde $6 \times \tan(40^\circ)$ dans le calcul, et on arrondit seulement à la fin.`
    ],
    recap: [
      r`Trois questions : que cherche-t-on ? un angle droit ? des parallèles ?`,
      r`Angle droit et deux côtés : **Pythagore** donne le troisième.`,
      r`Angle droit et angle aigu, connu ou cherché : **trigonométrie**.`,
      r`Droites parallèles et longueur cherchée : **Thalès**.`,
      r`Angle droit ou parallèles à prouver : **réciproque**, ou contraposée si les résultats sont différents.`,
      r`Donnée manquante : on la calcule d'abord, avec un autre outil.`,
      r`On contrôle : l'hypoténuse est toujours le plus grand côté.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
