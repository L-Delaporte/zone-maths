/**
 * Cours G2 : cosinus, sinus et tangente dans le triangle rectangle. Format : README, « Cours ». Contenu original.
 * Sur toutes les figures : en bleu le côté adjacent, en rouge le côté opposé, en violet l'angle choisi.
 * La relation cos² + sin² = 1 reste sous la rubrique « Pour aller plus loin » : un indice du palier 4 y renvoie.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, polygone, rect, L, T, fleche, droit, angle } = window.MathsGenerators.atelierFigures;
  const ADJ = { c: C.bleu, w: 3.4 }, OPP = { c: C.rouge, w: 3.4 }, HYP = { w: 2.8 }, COIN = { c: C.gris };
  const trait = (A, B, o) => L(A[0], A[1], B[0], B[1], o);

  // Le même triangle, vu depuis chacun de ses deux angles aigus
  const vue = (x, deB) => {
    const B = [x, 80], A = [x + 80, 80], S = [x + 80, 0], bas = deB ? ['adjacent', ADJ] : ['opposé', OPP], cote = deB ? ['opposé', OPP] : ['adjacent', ADJ];
    return polygone([B, A, S], { fond: C.gris, f: 0.08, w: 0 }) + droit(A, B, S, COIN) + angle(deB ? B : S, A, deB ? S : B, '', { c: C.violet, r: 26 })
      + trait(B, S, HYP) + trait(B, A, bas[1]) + trait(A, S, cote[1])
      + T(x + 59, 6, 'hypoténuse', { a: 'end', t: 13 }) + T(x + 40, 97, bas[0], { c: bas[1].c, g: 700, t: 13 }) + T(x + 87, 45, cote[0], { a: 'start', c: cote[1].c, g: 700, t: 13 })
      + T(x - 10, 84, 'B', { g: 700 }) + T(x + 90, 95, 'A', { g: 700 }) + T(x + 80, -9, 'C', { g: 700 }) + T(x + 40, 122, `Vu de l'angle ${deB ? 'B' : 'C'}`, { c: C.violet, g: 700 });
  };
  const DEUX_VUES = fig('Le même triangle ABC, rectangle en A, dessiné deux fois. L\'hypoténuse est [BC] dans les deux cas. Vu de l\'angle B : le côté adjacent est [AB] et le côté opposé est [AC]. Vu de l\'angle C : le côté adjacent est [AC] et le côté opposé est [AB].',
    vue(0, true) + vue(162, false));

  // Deux triangles rectangles de même angle : le second est un agrandissement du premier
  const semblable = (x, k, n, l) => {
    const B = [x, 100], A = [x + 46 * k, 100], S = [x + 46 * k, 100 - 48.3 * k];
    return polygone([B, A, S], { fond: C.gris, f: 0.08, w: 0 }) + droit(A, B, S, COIN) + angle(B, A, S, '', { c: C.violet, r: 20 }) + trait(B, S, HYP) + trait(B, A, ADJ) + trait(A, S, OPP)
      + T(x + 23 * k, 118, l[0], { c: C.bleu, g: 700 }) + T(A[0] + 7, 105 - 24 * k, l[1], { a: 'start', c: C.rouge, g: 700 }) + T(x + 23 * k - 8, 100 - 24 * k - 4, l[2], { a: 'end', g: 700 })
      + T(x - 9, 105, n[0], { g: 700 }) + T(A[0] + 9, 115, n[1], { g: 700 }) + T(S[0], S[1] - 7, n[2], { g: 700 });
  };
  const JUMEAUX = fig('Deux triangles rectangles qui ont le même angle aigu. Le petit, ABC, est rectangle en A : AB = 20, AC = 21, BC = 29. Le grand, FEG, est rectangle en E : FE = 40, EG = 42, FG = 58. L\'angle F est égal à l\'angle B.',
    semblable(0, 1, 'BAC', ['20', '21', '29']) + semblable(152, 2, 'FEG', ['40', '42', '58']));

  // Le phare, à l'échelle : 36 m de haut, bateau à 185 m, donc 11° sous l'horizontale
  const P = [0, 112], S = [0, 60], B = [268, 112];
  const PHARE = fig('Un phare vertical [PS] ; S est à 36 m au-dessus de la mer. Un bateau est au point B, sur la mer. Le triangle SPB est rectangle en P. L\'angle entre l\'horizontale qui passe par S et la droite (SB) mesure 11°. L\'angle en B entre (BP) et (BS) mesure aussi 11°. La distance PB, notée d, est cherchée.',
    polygone([[-9, 112], [9, 112], [6, 66], [-6, 66]], { fond: C.gris, f: 0.25, c: C.gris, w: 1.4 }) + rect(-6, 53, 12, 13, { fond: C.orange, f: 0.5, c: C.gris, w: 1.4 }) + polygone([[-9, 53], [9, 53], [0, 44]], { fond: C.gris, f: 0.6, c: C.gris, w: 1.4 })
    + L(0, 60, 284, 60, { c: C.gris, d: '6 5', w: 1.6 }) + T(284, 52, 'horizontale', { a: 'end', t: 13, c: C.gris }) + trait(S, B, HYP) + trait(P, B, ADJ) + trait(P, S, OPP) + droit(P, B, S, COIN)
    + angle(S, [268, 60], B, '11°', { c: C.violet, r: 88 }) + angle(B, P, S, '11°', { c: C.violet, r: 88 })
    + polygone([[254, 104], [284, 104], [278, 113], [260, 113]], { fond: C.orange, f: 0.9, c: C.orange, w: 1 }) + trait([269, 104], [269, 88], { c: C.gris }) + polygone([[271, 88], [271, 101], [282, 101]], { fond: C.gris, f: 0.4, c: C.gris, w: 1 })
    + T(-14, 90, '36 m', { a: 'end', c: C.rouge, g: 700 }) + T(134, 132, 'd ?', { c: C.bleu, g: 700, t: 15 }) + T(0, 130, 'P', { g: 700 }) + T(-16, 62, 'S', { g: 700 }) + T(268, 130, 'B', { g: 700 }));

  // Les deux sens de la calculatrice
  const boite = (x, haut, bas, c) => rect(x, 0, 88, 56, { fond: c, f: 0.1, c, w: 1.6 }) + T(x + 44, 21, haut, { t: 13, c }) + T(x + 44, 44, bas, { t: 18, g: 700, c });
  const TOUCHES = fig('Deux cases : à gauche, angle 60° ; à droite, quotient 0,5. La touche cos va de l\'angle au quotient. La touche cos⁻¹ va du quotient à l\'angle.',
    boite(0, 'angle', '60°', C.violet) + boite(212, 'quotient', '0,5', C.encre) + fleche([96, 17], [204, 17]) + T(150, 8, 'touche cos', { g: 700 }) + fleche([204, 39], [96, 39]) + T(150, 60, 'touche cos⁻¹', { g: 700 }));

  // Une pente de 15 %, à l'échelle
  const D = [0, 62], H = [268, 62], M = [268, 21.8];
  const PENTE = fig('Une route monte de A à C. Le triangle ABC est rectangle en B : AB = 100 m à l\'horizontale, BC = 15 m à la verticale. L\'angle en A est cherché. Un panneau annonce 15 %.',
    polygone([D, H, M], { fond: C.gris, f: 0.12, w: 0 }) + trait(D, M, { w: 5, c: C.gris }) + droit(H, D, M, COIN) + trait(D, H, ADJ) + trait(H, M, OPP) + angle(D, H, M, '?', { c: C.violet, r: 104 })
    + L(60, 50, 60, 12, { c: C.gris }) + polygone([[60, -36], [87, 11], [33, 11]], { fond: C.fond, f: 1, c: C.rouge, w: 3 }) + T(60, 5, '15 %', { t: 13, g: 700 })
    + T(134, 81, '100 m', { c: C.bleu, g: 700 }) + T(276, 47, '15 m', { a: 'start', c: C.rouge, g: 700 }) + T(-9, 67, 'A', { g: 700 }) + T(278, 77, 'B', { g: 700 }) + T(268, 14, 'C', { g: 700 }));

  // Trois hypoténuses de même longueur : le sinus et le cosinus en images
  const bras = (x, a) => {
    const l = 90, c = l * Math.cos(a * Math.PI / 180), s = l * Math.sin(a * Math.PI / 180), O = [x - c / 2, 100], Q = [x + c / 2, 100], E = [x + c / 2, 100 - s];
    return polygone([O, Q, E], { fond: C.gris, f: 0.08, w: 0 }) + droit(Q, O, E, COIN) + angle(O, Q, E, '', { c: C.violet, r: 20 }) + trait(O, E, HYP) + trait(O, Q, ADJ) + trait(Q, E, OPP)
      + T(x, -2, `${a}°`, { c: C.violet, g: 700, t: 16 }) + T(x, 120, `cos ${a === 45 ? '≈ 0,71' : a === 20 ? '≈ 0,94' : '≈ 0,34'}`, { c: C.bleu, t: 13, g: 700 }) + T(x, 138, `sin ${a === 45 ? '≈ 0,71' : a === 20 ? '≈ 0,34' : '≈ 0,94'}`, { c: C.rouge, t: 13, g: 700 });
  };
  const BRAS = fig('Trois triangles rectangles qui ont une hypoténuse de même longueur. Angle de 20° : cosinus environ 0,94 et sinus environ 0,34. Angle de 45° : cosinus et sinus environ 0,71. Angle de 70° : cosinus environ 0,34 et sinus environ 0,94. Quand l\'angle augmente, le côté adjacent raccourcit et le côté opposé s\'allonge.',
    bras(46, 20) + bras(162, 45) + bras(262, 70));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['G2'] || {};
  window.MATHS_COURSES['G2'] = {
    title: 'G2 : Trigonométrie dans le triangle rectangle',
    domain: 'Espace et Géométrie',
    intro: r`Du haut d'un phare, on aperçoit un bateau. À quelle distance est-il ? On connaît la hauteur du phare, et on peut mesurer un angle. Cela suffit : dans un triangle rectangle, un angle aigu fixe les rapports entre les côtés.

En 4e, le **cosinus** a relié un angle à deux côtés. Le **sinus** et la **tangente** font de même avec d'autres côtés.

**La question du chapitre :** comment passer d'un angle à une longueur, et de deux longueurs à un angle ?`,
    prerequis: [
      { id: 'G0', pour: 'reconnaître l\'hypoténuse, utiliser le théorème' },
      { id: '4G2', pour: 'le cosinus d\'un angle aigu' },
      { id: 'G1', pour: 'agrandir ou réduire un triangle' },
      { id: '4P1', pour: 'calculer une quatrième proportionnelle' }
    ],
    objectives: [
      'Nommer l\'hypoténuse, le côté adjacent et le côté opposé à un angle aigu.',
      'Écrire le cosinus, le sinus et la tangente d\'un angle aigu.',
      'Choisir le quotient qui relie ce qu\'on connaît à ce qu\'on cherche.',
      'Calculer une longueur, puis un angle.',
      'Contrôler un résultat : mode degré, valeur possible.'
    ],
    keyPoints: [
      {
        title: '1. Les côtés se nomment à partir d\'un angle',
        content: r`:::idee
Un triangle rectangle a deux angles aigus. On en choisit un : il donne leur nom aux côtés.
:::

` + DEUX_VUES + r`

:::definition Les trois côtés
Pour un angle aigu choisi dans un triangle rectangle :

• l'**hypoténuse** est en face de l'angle droit : c'est le plus long côté ;
• le **côté opposé** est en face de l'angle choisi ;
• le **côté adjacent** va de l'angle choisi à l'angle droit.
:::

:::exemple
Vu de l'angle $\widehat{B}$ : côté adjacent $[AB]$, côté opposé $[AC]$. Vu de l'angle $\widehat{C}$, c'est l'inverse. L'hypoténuse, elle, reste $[BC]$.
:::

:::question L'hypoténuse touche aussi l'angle choisi. Est-ce le côté adjacent ?
Non. L'angle touche deux côtés : l'hypoténuse, qui a déjà son nom, et le côté adjacent. On repère donc l'hypoténuse **en premier**, en face de l'angle droit.
:::`
      },
      {
        title: '2. Cosinus, sinus, tangente : trois quotients fixés par l\'angle',
        content: r`:::idee
Deux triangles rectangles qui ont un même angle aigu ont la même forme : l'un est un agrandissement de l'autre. D'après le théorème de Thalès, le quotient de deux côtés y est le même : il ne dépend que de l'angle.
:::

` + JUMEAUX + r`

:::definition Les trois quotients
Pour un angle aigu d'un triangle rectangle :

• **sinus** $= \dfrac{\text{opposé}}{\text{hypoténuse}}$ ;
• **cosinus** $= \dfrac{\text{adjacent}}{\text{hypoténuse}}$ ;
• **tangente** $= \dfrac{\text{opposé}}{\text{adjacent}}$.

Pour les retenir, leurs initiales : **SOH – CAH – TOA**.
:::

:::exemple
Petit triangle : $\cos(\widehat{B}) = \dfrac{20}{29}$ ; $\sin(\widehat{B}) = \dfrac{21}{29}$ ; $\tan(\widehat{B}) = \dfrac{21}{20}$.

Grand triangle : $\cos(\widehat{F}) = \dfrac{40}{58} = \dfrac{20}{29}$. Même angle, même cosinus.
:::

On garde ces fractions : on n'arrondit que les longueurs et les angles.

:::question Dans le petit triangle, que vaut $\sin(\widehat{C})$ ?
$\dfrac{20}{29}$, comme $\cos(\widehat{B})$ : le côté adjacent à $\widehat{B}$ est opposé à $\widehat{C}$. Le cosinus d'un angle aigu est donc le sinus de l'autre.
:::`
      },
      {
        title: '3. Calculer une longueur : choisir le quotient, puis isoler l\'inconnue',
        content: r`:::methode
Nommer le côté connu et le côté cherché, puis prendre le quotient qui les contient tous les deux.
:::

| Côtés en jeu | Quotient |
| --- | --- |
| adjacent et hypoténuse | **cosinus** |
| opposé et hypoténuse | **sinus** |
| opposé et adjacent | **tangente** |

:::exemple L'inconnue est en haut : on multiplie
Le câble d'une tyrolienne mesure $90$ m et fait un angle de $14^\circ$ avec l'horizontale. De quelle hauteur $h$ descend-on ?

On connaît l'hypoténuse (le câble), on cherche le côté opposé (la hauteur) : **sinus**.

$\sin(14^\circ) = \dfrac{h}{90}$, donc $ {h = 90 \times \sin(14^\circ)} \approx 21{,}8$ m.
:::

` + PHARE + r`

:::exemple L'inconnue est en bas : on divise
Du haut du phare, on voit le bateau à $11^\circ$ sous l'horizontale. L'angle en $B$ mesure aussi $11^\circ$ (angles alternes-internes).

On connaît le côté opposé, on cherche le côté adjacent : **tangente**.

$\tan(11^\circ) = \dfrac{36}{d}$, donc $d \times \tan(11^\circ) = 36$.

On divise : $d = \dfrac{36}{\tan(11^\circ)} \approx 185$ m.
:::

:::question Un élève a calculé $36 \times \tan(11^\circ) \approx 7$. Comment voir que c'est faux ?
À $7$ m d'un phare de $36$ m, le bateau serait presque à ses pieds. L'inconnue est **en bas** du quotient : il faut diviser.
:::`
      },
      {
        title: '4. Calculer un angle : les touches inverses',
        content: r`:::idee
La touche $\cos$ part d'un angle et donne un quotient. La touche $\cos^{-1}$ fait le chemin inverse.
:::

` + TOUCHES + r`

:::propriete Retrouver l'angle
On connaît le cosinus, le sinus ou la tangente d'un angle aigu : la touche $\cos^{-1}$, $\sin^{-1}$ ou $\tan^{-1}$ (Arccos, Arcsin, Arctan) le retrouve.
:::

` + PENTE + r`

:::exemple Une pente de 15 %
On monte de $15$ m quand on avance de $100$ m à l'horizontale. On connaît le côté opposé et le côté adjacent : **tangente**.

$\tan(\widehat{A}) = \dfrac{15}{100}$, et la touche $\tan^{-1}$ donne $\widehat{A} \approx 8{,}5^\circ$.

Une pente de $15\,\%$ n'est donc pas un angle de $15^\circ$.
:::

:::question Pour cette pente, un élève tape $\tan(0{,}15)$ et lit $0{,}0026$. Qu'a-t-il calculé ?
La tangente d'un angle de $0{,}15^\circ$. Or $0{,}15$ est la tangente, pas l'angle : il faut la touche $\tan^{-1}$.
:::`
      },
      {
        title: '5. Contrôler : mode degré, résultat possible',
        content: r`:::methode Avant de calculer
Taper $\sin(30)$ : on doit lire $0{,}5$. Sinon, la calculatrice est en radians ($-0{,}988$) ou en grades ($0{,}454$) : la remettre en mode **degré** (D ou DEG).
:::

` + BRAS + r`

Les trois hypoténuses ont la même longueur. Quand l'angle augmente, le côté opposé s'allonge et le côté adjacent raccourcit : le sinus augmente, le cosinus diminue.

:::propriete Les valeurs possibles
• $0 < \cos < 1$ et $0 < \sin < 1$, car l'hypoténuse est le plus long côté.
• Une tangente peut dépasser $1$ : c'est le cas quand l'angle dépasse $45^\circ$.
:::

:::question Un élève écrit $ {\cos(\widehat{B}) = \dfrac{29}{20}}$. Quelle est l'erreur ?
Il trouve $1{,}45$, or un cosinus ne dépasse jamais $1$. L'hypoténuse va au dénominateur.
:::

:::remarque Pour aller plus loin
Pour tout angle aigu $x$, $\tan(x) = \dfrac{\sin(x)}{\cos(x)}$ et $\cos^2(x) + \sin^2(x) = 1$. ($\cos^2(x)$ est le carré de $\cos(x)$.)

Exemple : si $\cos(x) = \dfrac{20}{29}$, alors $\sin^2(x) = 1 - \dfrac{400}{841} = \dfrac{441}{841}$, donc $\sin(x) = \dfrac{21}{29}$.
:::

:::demonstration Pourquoi cette somme vaut toujours 1
Dans un triangle $ABC$ rectangle en $A$, avec $x = \widehat{ABC}$ :

$$\cos^2(x) + \sin^2(x) = \frac{AB^2 + AC^2}{BC^2}$$

D'après le théorème de Pythagore, $AB^2 + AC^2 = BC^2$ : ce quotient vaut donc $1$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Modèle de rédaction (brevet) : Calculer une longueur avec la trigonométrie',
        example: r`Le triangle $EFG$ est rectangle en $E$, avec $FG = 9$ cm et $\widehat{EFG} = 52^\circ$. Calculer $EF$, arrondie au dixième.`,
        steps: [
          r`**Citer le triangle rectangle.** « Le triangle $EFG$ est rectangle en $E$. »`,
          r`**Nommer les deux côtés en jeu.** Pour l'angle $\widehat{EFG}$, $[EF]$ est le côté adjacent et $[FG]$ l'hypoténuse : on utilise le cosinus.`,
          r`**Écrire le quotient, puis remplacer.** $\cos(\widehat{EFG}) = \dfrac{EF}{FG}$, soit $\cos(52^\circ) = \dfrac{EF}{9}$.`,
          r`**Isoler la longueur.** $EF = 9 \times \cos(52^\circ) \approx 5{,}5$ cm.`,
          r`**Contrôler.** $5{,}5 < 9$ : le côté est plus court que l'hypoténuse.`
        ]
      },
      {
        title: 'Méthode : Modèle de rédaction (brevet) : Calculer un angle au degré près',
        example: r`Le triangle $KLM$ est rectangle en $K$, avec $KL = 6$ cm et $KM = 11$ cm. Calculer $\widehat{KLM}$, arrondi au degré.`,
        steps: [
          r`**Citer le triangle rectangle.** « Le triangle $KLM$ est rectangle en $K$. »`,
          r`**Nommer les deux côtés connus.** Pour l'angle $\widehat{KLM}$, $[KM]$ est le côté opposé et $[KL]$ le côté adjacent : on utilise la tangente.`,
          r`**Écrire le quotient.** $\tan(\widehat{KLM}) = \dfrac{KM}{KL} = \dfrac{11}{6}$. On garde la fraction.`,
          r`**Utiliser la touche inverse.** Avec $\tan^{-1}$, la calculatrice affiche $61{,}38\ldots$ Donc $\widehat{KLM} \approx 61^\circ$.`,
          r`**Contrôler.** Le côté opposé est plus long que le côté adjacent : l'angle dépasse bien $45^\circ$.`
        ]
      },
      {
        title: 'Méthode : Modèle de rédaction (brevet) : Résoudre un problème concret',
        example: r`Une antenne verticale mesure $24$ m. Un câble tendu relie son sommet au sol, où il fait un angle de $62^\circ$ avec l'horizontale. Quelle est la longueur du câble, arrondie au dixième ?`,
        steps: [
          r`**Faire un schéma.** $P$ est le pied de l'antenne, $S$ son sommet, $A$ l'attache au sol. Le triangle $APS$ est rectangle en $P$.`,
          r`**Choisir le quotient.** On connaît $PS = 24$ m, opposé à $\widehat{PAS} = 62^\circ$, et on cherche l'hypoténuse : $\sin(62^\circ) = \dfrac{24}{AS}$.`,
          r`**Calculer.** $AS \times \sin(62^\circ) = 24$, donc $ {AS = \dfrac{24}{\sin(62^\circ)}} \approx 27{,}2$ m.`,
          r`**Répondre et contrôler.** Le câble mesure environ $27{,}2$ m : plus que l'antenne.`
        ]
      }
    ],
    traps: [
      r`**Prendre l'hypoténuse pour le côté adjacent.** Elle touche l'angle, elle aussi : on la repère en premier.`,
      r`**Oublier la touche inverse.** Si $\cos(x) = 0{,}3$, c'est la touche $\cos^{-1}$ qui donne $x$, environ $72{,}5^\circ$.`,
      r`**Calculer en radians.** Tout devient faux : $\sin(30)$ doit donner $0{,}5$.`,
      r`**Arrondir trop tôt.** Avec $0{,}2$ à la place de $\sin(14^\circ)$, $90 \times \sin(14^\circ)$ donnerait $18$ au lieu de $21{,}8$.`,
      r`**Oublier la condition.** Ces formules demandent un triangle rectangle et un angle **aigu**.`
    ],
    recap: [
      r`Hypoténuse : en face de l'angle droit. Côté opposé : en face de l'angle choisi. Côté adjacent : de l'angle choisi à l'angle droit.`,
      r`SOH – CAH – TOA : $ {\sin = \dfrac{\text{opposé}}{\text{hypoténuse}}}$ ; $ {\cos = \dfrac{\text{adjacent}}{\text{hypoténuse}}}$ ; $ {\tan = \dfrac{\text{opposé}}{\text{adjacent}}}$.`,
      r`On nomme le côté connu et le côté cherché, puis on prend le quotient qui les contient.`,
      r`Inconnue au numérateur : on multiplie. Inconnue au dénominateur : on divise.`,
      r`Pour trouver un angle : le quotient, puis la touche $\cos^{-1}$, $\sin^{-1}$ ou $\tan^{-1}$.`,
      r`Contrôle : $\sin(30)$ affiche $0{,}5$ ; un cosinus et un sinus sont entre $0$ et $1$.`
    ],
    flashcards: avant.flashcards
  };
})();
