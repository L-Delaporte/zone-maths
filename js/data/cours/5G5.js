/**
 * Cours 5G5 : parallélogrammes et quadrilatères particuliers. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 * Dans les figures : côtés opposés de la même couleur (bleu, orange), codages en rouge, traits de construction en pointillés.
 */
(function () {
  const r = String.raw;
  const { C, fig, polygone, ligne, rect, ellipse, L, T, point, nom, cote, code, angle, droit, fleche, vers, milieu } = window.MathsGenerators.atelierFigures;
  const trait = (A, B, o) => L(A[0], A[1], B[0], B[1], o);
  const BLEU = { c: C.bleu, w: 2.6 }, ORANGE = { c: C.orange, w: 2.6 }, AIDE = { c: C.gris, w: 1.4, d: '5 4' };
  const FOND = { fond: C.bleu, f: 0.1, c: C.encre, w: 2 };
  const plus = (P, x, y) => P.map((p) => [p[0] + x, p[1] + y]);
  /** Côtés opposés de la même couleur */
  const cotes = ([A, B, D, E]) => trait(A, B, BLEU) + trait(D, E, BLEU) + trait(B, D, ORANGE) + trait(E, A, ORANGE);
  const noms = (P, t, G = milieu(...P)) => P.map((p, i) => nom(p, t[i], G)).join('');

  // La définition : deux couples de droites parallèles
  const DEFINITION = (() => {
    const P = [[46, 104], [176, 104], [226, 24], [96, 24]], [A, B, D, E] = P, bout = (X, Y, o) => trait(vers(X, Y, -30), vers(Y, X, -30), Object.assign({}, o, { w: 1.4, d: '5 4' }));
    return fig('Un parallélogramme ABCD. Les côtés [AB] et [DC], en bleu, sont portés par deux droites parallèles. Les côtés [AD] et [BC], en orange, sont portés par deux autres droites parallèles.',
      polygone(P, { fond: C.bleu, f: 0.1, w: 0 }) + bout(A, B, BLEU) + bout(D, E, BLEU) + bout(B, D, ORANGE) + bout(E, A, ORANGE) + cotes(P)
      + T(58, 124, 'A') + T(184, 124, 'B') + T(212, 14, 'C') + T(84, 16, 'D'));
  })();

  // Tout ce qu'on sait d'un parallélogramme
  const PROPRIETES = (() => {
    const P = [[0, 78], [94, 78], [132, 4], [38, 4]], Q = plus(P, 160, 0), [A, B, D, E] = P, O = milieu(...Q), v = { c: C.violet, r: 17 }, w = { c: C.vert, r: 13 };
    return fig('Le même parallélogramme ABCD, deux fois. À gauche, AB et DC portent un trait, AD et BC en portent deux. Les angles en A et en C ont la même couleur, les angles en B et en D aussi. À droite, les diagonales se coupent en O : OA et OC portent le même codage, OB et OD aussi.',
      polygone(P, { fond: C.bleu, f: 0.1, w: 0 }) + cotes(P) + code(A, B, 1) + code(D, E, 1) + code(B, D, 2) + code(E, A, 2)
      + angle(A, B, E, '', v) + angle(D, B, E, '', v) + angle(B, A, D, '', w) + angle(E, A, D, '', w) + noms(P, 'ABCD')
      + polygone(Q, FOND) + trait(Q[0], Q[2], { w: 1.6 }) + trait(Q[1], Q[3], { w: 1.6 }) + code(Q[0], O, 1) + code(O, Q[2], 1) + code(Q[1], O, 2) + code(O, Q[3], 2) + point(O) + T(O[0], O[1] - 12, 'O', { g: 700, h: 1 }) + noms(Q, 'ABCD')
      + T(66, 116, 'côtés et angles', { t: 13 }) + T(226, 116, 'diagonales', { t: 13 }));
  })();

  // Quatre façons de prouver
  const PREUVES = (() => {
    const base = [[0, 66], [92, 66], [126, 4], [34, 4]], g = (x, y, titre, dessin) => { const P = plus(base, x, y); return polygone(P, FOND) + dessin(P) + T(x + 63, y + 86, titre[0], { t: 12.5 }) + (titre[1] ? T(x + 63, y + 102, titre[1], { t: 12.5 }) : ''); };
    const deux = (P) => code(P[0], P[1], 1) + code(P[2], P[3], 1), autres = (P) => code(P[1], P[2], 2) + code(P[3], P[0], 2);
    return fig('Quatre parallélogrammes. 1 : les côtés opposés sont de la même couleur, ils sont parallèles. 2 : les diagonales se coupent en leur milieu, codé. 3 : les côtés opposés portent le même codage de longueur. 4 : deux côtés opposés sont en bleu, donc parallèles, et portent le même codage.',
      g(0, 0, ['1. côtés opposés', 'parallèles'], cotes)
      + g(172, 0, ['2. diagonales de', 'même milieu'], (P) => { const O = milieu(...P); return trait(P[0], P[2], { w: 1.6 }) + trait(P[1], P[3], { w: 1.6 }) + code(P[0], O, 1) + code(O, P[2], 1) + code(P[1], O, 2) + code(O, P[3], 2) + point(O); })
      + g(0, 128, ['3. côtés opposés', 'de même longueur'], (P) => deux(P) + autres(P))
      + g(172, 128, ['4. deux côtés opposés', 'parallèles et égaux'], (P) => trait(P[0], P[1], BLEU) + trait(P[2], P[3], BLEU) + deux(P)));
  })();

  // Le classement : un carré est à la fois un rectangle et un losange
  const CLASSEMENT = fig('Un grand cadre : les parallélogrammes. Dedans, deux ovales qui se croisent : les rectangles, en bleu, et les losanges, en orange. Les carrés sont dans la partie commune aux deux ovales. Un parallélogramme ordinaire est dessiné hors des ovales.',
    rect(0, 0, 326, 206, { c: C.encre, w: 2 }) + T(92, 24, 'Parallélogrammes') + polygone([[232, 30], [282, 30], [298, 10], [248, 10]], { fond: C.gris, w: 1.6 })
    + ellipse(114, 120, 102, 74, { fond: C.bleu, c: C.bleu }) + ellipse(212, 120, 102, 74, { fond: C.orange, c: C.orange })
    + T(62, 98, 'Rectangles', { c: C.bleu, t: 13 }) + rect(36, 118, 52, 26, { fond: C.bleu, c: C.bleu, f: 0.3, w: 1.8 })
    + T(266, 98, 'Losanges', { c: C.orange, t: 13 }) + polygone([[264, 112], [282, 134], [264, 156], [246, 134]], { fond: C.orange, c: C.orange, f: 0.3, w: 1.8 })
    + T(163, 98, 'Carrés', { t: 13 }) + rect(148, 116, 30, 30, { fond: C.vert, f: 0.35, w: 1.8 }));

  // Les diagonales des trois quadrilatères particuliers
  const DIAGONALES = (() => {
    const f = (P, titre, x, n, perp) => { const O = milieu(...P); return polygone(P, FOND) + trait(P[0], P[2], { w: 1.6 }) + trait(P[1], P[3], { w: 1.6 }) + P.map((p, i) => code(p, O, i % 2 ? n : 1)).join('') + (perp ? droit(O, P[1], P[2]) : '') + T(x, 104, titre, { t: 13 }); };
    return fig('Trois quadrilatères et leurs diagonales, qui se coupent en leur milieu. Rectangle : les quatre moitiés portent le même codage. Losange : les moitiés sont égales deux à deux, et un angle droit est marqué au centre. Carré : les quatre moitiés portent le même codage, et un angle droit est marqué au centre.',
      f([[0, 72], [94, 72], [94, 12], [0, 12]], 'rectangle', 47, 1) + f([[112, 42], [160, 80], [208, 42], [160, 4]], 'losange', 160, 2, true) + f([[226, 82], [306, 82], [306, 2], [226, 2]], 'carré', 266, 1, true));
  })();

  // Diagonales perpendiculaires, mais pas de même milieu
  const CERF = (() => {
    const A = [0, 40], B = [52, 0], D = [160, 40], E = [52, 80], O = [52, 40];
    return fig('Un cerf-volant : ses diagonales sont perpendiculaires. L\'une coupe l\'autre en son milieu, mais leur point commun est bien plus près de la pointe gauche que de la pointe droite.',
      polygone([A, B, D, E], FOND) + trait(A, D, { w: 1.6 }) + trait(B, E, { w: 1.6 }) + code(B, O, 1) + code(O, E, 1) + droit(O, B, D));
  })();

  // Découper un triangle et le recoller de l'autre côté
  const AIRE = (() => {
    const A = [0, 84], B = [130, 84], D = [170, 14], E = [40, 14], H = [40, 84], K = [170, 84];
    return fig('Un parallélogramme de base b. La hauteur h est tracée depuis le sommet en haut à gauche : elle est perpendiculaire à la base. Le triangle de gauche, en orange, est découpé, puis recollé à droite, en pointillés. On obtient un rectangle de côtés b et h.',
      polygone([H, B, D, E], { fond: C.bleu, w: 2 }) + polygone([A, H, E], { fond: C.orange, f: 0.35, w: 2 }) + polygone([B, K, D], { fond: C.orange, f: 0.2, c: C.orange, w: 1.6, d: '5 4' }) + trait(H, E, { c: C.rouge, w: 2 }) + droit(H, B, E)
      + T(54, 54, 'h', { c: C.rouge, t: 16 }) + T(105, 8, 'b', { t: 16 }) + fleche([22, 100], [150, 100], { c: C.orange, w: 1.6 }));
  })();

  // Rectangle et parallélogramme accolés
  const COMPOSEE = fig('Figure formée d\'un rectangle de 8 cm sur 3 cm et, au-dessus, d\'un parallélogramme de base 8 cm et de hauteur 2 cm, tracée en pointillés.',
    rect(0, 48, 160, 60, { fond: C.bleu }) + polygone([[0, 48], [160, 48], [196, 8], [36, 8]], { fond: C.orange }) + L(36, 8, 36, 48, { c: C.rouge, w: 1.8, d: '4 3' }) + droit([36, 48], [60, 48], [36, 8])
    + T(80, 126, '8 cm') + T(184, 83, '3 cm') + T(62, 33, '2 cm', { c: C.rouge }));

  const arc = (S, P, d = 11) => { const a = Math.atan2(P[1] - S[1], P[0] - S[0]), R = Math.hypot(P[0] - S[0], P[1] - S[1]); return ligne([-2, -1, 0, 1, 2].map((k) => [S[0] + R * Math.cos(a + k * d / 2 / R), S[1] + R * Math.sin(a + k * d / 2 / R)]), { c: C.vert, w: 2 }); };
  const PAR_COTES = (() => {
    const A = [0, 100], B = [168, 100], E = [56, 100 - 97], D = [224, 3];
    return fig('Construction du parallélogramme ABCD. AB = 6 cm, AD = 4 cm, angle de 60° en A. Deux petits arcs verts se coupent en C : l\'un a pour centre B, l\'autre a pour centre D.',
      trait(A, B) + trait(A, E) + trait(B, D, AIDE) + trait(E, D, AIDE) + arc(B, D, 22) + arc(E, D, 22) + angle(A, B, E, '60°') + cote(A, B, '6 cm', D) + cote(A, E, '4 cm', D) + noms([A, B, D, E], 'ABCD'));
  })();
  const PAR_DIAGONALES = (() => {
    const O = [136, 80], t = 70 * Math.PI / 180, E = [0, 80], G = [272, 80], F = [O[0] - 85 * Math.cos(t), O[1] - 85 * Math.sin(t)], H = [O[0] + 85 * Math.cos(t), O[1] + 85 * Math.sin(t)];
    return fig('Parallélogramme EFGH et ses diagonales. O est le milieu de [EG] et de [FH]. L\'angle EOF mesure 70°. OE = 4 cm et OF = 2,5 cm.',
      polygone([E, F, G, H], { fond: C.bleu, f: 0.08, c: C.gris, w: 1.4, d: '5 4' }) + trait(E, G) + trait(F, H) + code(E, O, 1) + code(O, G, 1) + code(F, O, 2) + code(O, H, 2) + angle(O, E, F, '70°') + point(O) + T(60, 99, '4 cm', { t: 13 }) + T(150, 46, '2,5 cm', { t: 13 }) + T(152, 98, 'O', { g: 700, h: 1 }) + noms([E, F, G, H], 'EFGH', O));
  })();

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['5G5'] || {};
  window.MATHS_COURSES['5G5'] = {
    title: '5G5 : Parallélogrammes et quadrilatères particuliers',
    domain: 'Espace et Géométrie',
    intro: r`Une boîte à couture s'ouvre en accordéon. Ses tiroirs s'écartent, mais restent bien à plat. Le secret : des tiges articulées en parallélogramme.

**La question du chapitre :** que sait-on d'un parallélogramme sans rien mesurer ? Et comment être sûr qu'un quadrilatère en est un ?`,
    prerequis: [
      { id: '5G2', pour: 'demi-tour, centre de symétrie' },
      { id: '5G3', pour: 'droites parallèles, angles supplémentaires' },
      { id: '5G4', pour: 'construire un triangle, tracer une hauteur' }
    ],
    objectives: [
      'Connaître et utiliser les propriétés du parallélogramme.',
      'Prouver qu\'un quadrilatère est un parallélogramme.',
      'Reconnaître un rectangle, un losange ou un carré, et utiliser leurs propriétés.',
      'Construire un parallélogramme.',
      'Calculer l\'aire d\'un parallélogramme ou d\'une figure composée, dans la bonne unité.'
    ],
    keyPoints: [
      {
        title: '1. Qu\'est-ce qu\'un parallélogramme ?',
        content: r`:::definition
Un **parallélogramme** est un quadrilatère dont les côtés opposés sont **parallèles**.
:::

` + DEFINITION + r`

On nomme un quadrilatère en faisant le tour : $A$, $B$, $C$, $D$.

:::exemple Dans le parallélogramme $ABCD$
• $[AB]$ et $[DC]$ sont deux côtés **opposés** : ils se font face.
• $[AB]$ et $[BC]$ sont deux côtés **consécutifs** : ils se suivent.
• $[AC]$ et $[BD]$ sont les **diagonales**.
:::

:::remarque
Un **trapèze** est un quadrilatère qui a deux côtés opposés parallèles. Pour les deux autres, on ne sait rien.
:::`
      },
      {
        title: '2. « Je sais que c\'est un parallélogramme, donc… »',
        content: r`On connaît la nature du quadrilatère. On en **déduit** des longueurs et des angles.

:::propriete Propriétés du parallélogramme
Si un quadrilatère est un parallélogramme, **alors** :
• ses côtés opposés ont la **même longueur** ;
• ses diagonales se coupent en leur **milieu** : c'est son **centre de symétrie** ;
• ses angles opposés ont la **même mesure** ;
• ses angles consécutifs sont supplémentaires : leur somme est $180^\circ$.
:::

` + PROPRIETES + r`

:::exemple
$ABCD$ est un parallélogramme de centre $O$, avec $AB = 11$ cm, $AC = 15$ cm et $\widehat{DAB} = 48^\circ$.
• $DC = AB = 11$ cm.
• $OA = 15 \div 2 = 7{,}5$ cm.
• $\widehat{BCD} = 48^\circ$ et $\widehat{ABC} = 180^\circ - 48^\circ = 132^\circ$.
:::

:::demonstration Pourquoi ? On fait un demi-tour
1. On note $O$ le milieu de $[AC]$. Un demi-tour autour de $O$ échange $A$ et $C$.
2. L'image d'une droite est une droite parallèle. L'image de $(AB)$ passe par $C$ : c'est $(CD)$. De même, l'image de $(BC)$ est $(DA)$.
3. $B$ est sur $(AB)$ et sur $(BC)$. Son image est sur $(CD)$ et sur $(DA)$ : c'est $D$. Donc $O$ est aussi le milieu de $[BD]$.
4. Un demi-tour conserve les longueurs et les angles. Les côtés opposés sont donc égaux, les angles opposés aussi.
5. Une diagonale forme deux triangles : la somme des quatre angles est $2 \times 180^\circ$. Deux angles consécutifs en font la moitié, $180^\circ$.
:::

:::question Les deux diagonales ont-elles la même longueur ?
Pas toujours. Chacune est coupée en deux parties égales, c'est tout.
:::`
      },
      {
        title: '3. « Je veux prouver que c\'est un parallélogramme »',
        content: r`Ici, on ne connaît pas la nature du quadrilatère. On veut la **prouver**.

:::propriete Reconnaître un parallélogramme
**Si** un quadrilatère non croisé vérifie l'une de ces quatre conditions, **alors** c'est un parallélogramme.
:::

` + PREUVES + r`

*Non croisé* : ses côtés ne se coupent pas entre eux.

:::methode Quelle phrase choisir ?
• Je le **sais** : « **Si** c'est un parallélogramme, alors ses diagonales se coupent en leur milieu. »
• Je **veux le prouver** : « Si ses diagonales se coupent en leur milieu, **alors** c'est un parallélogramme. »

La phrase commence toujours par ce que l'on sait déjà.
:::

:::demonstration Pourquoi les diagonales suffisent-elles ?
Un demi-tour autour du milieu commun échange $A$ et $C$, ainsi que $B$ et $D$. L'image de $(AB)$ est $(CD)$ : elles sont parallèles. De même pour $(BC)$ et $(DA)$.
Les conditions 3 et 4 sont admises.
:::

:::question Deux côtés parallèles, les deux autres de même longueur : est-ce suffisant ?
Non. Un trapèze symétrique convient aussi. Dans la condition 4, ce sont **les mêmes** côtés qui sont parallèles et de même longueur.
:::`
      },
      {
        title: '4. Rectangle, losange, carré',
        content: r`:::definition
• Un **rectangle** est un quadrilatère qui a quatre angles droits.
• Un **losange** est un quadrilatère qui a quatre côtés de même longueur.
• Un **carré** est à la fois un rectangle et un losange.
:::

Tous les trois sont des parallélogrammes : ils en ont toutes les propriétés.

` + CLASSEMENT + r`

:::question Un carré est-il un rectangle ?
Oui : il a quatre angles droits. Mais un rectangle n'est pas toujours un carré.
:::`
      },
      {
        title: '5. Leurs diagonales',
        content: DIAGONALES + r`

:::propriete
Les diagonales ont toujours le même milieu. De plus :

| Diagonales | de même longueur | à angle droit |
| --- | --- | --- |
| rectangle | **oui** | pas toujours |
| losange | pas toujours | **oui** |
| carré | **oui** | **oui** |
:::

:::exemple Des angles dans un losange
$ABCD$ est un losange et $\widehat{DAB} = 50^\circ$. Comme $AB = AD$, le triangle $ABD$ est isocèle en $A$ :
$$\widehat{ABD} = (180^\circ - 50^\circ) \div 2 = 65^\circ$$
Les diagonales se coupent en $O$ à angle droit. Dans le triangle $AOB$, il reste $180^\circ - 90^\circ - 65^\circ = 25^\circ$ pour $\widehat{OAB}$.
:::`
      },
      {
        title: '6. Quelle est la nature la plus précise ?',
        content: r`Le parallélogramme est prouvé. On cherche une information **de plus**.

:::propriete
| Parallélogramme avec… | C'est un… |
| --- | --- |
| **un** angle droit | rectangle |
| des diagonales de même longueur | rectangle |
| deux côtés **consécutifs** de même longueur | losange |
| des diagonales perpendiculaires | losange |

S'il est à la fois rectangle et losange, c'est un **carré**.
:::

:::exemple
$EFGH$ est un parallélogramme et $EF = FG = 4$ cm. Or $[EF]$ et $[FG]$ sont consécutifs. C'est donc un losange.
Si on sait seulement que $EF = GH$, on n'apprend rien : c'est vrai dans tout parallélogramme.
:::

:::attention Des diagonales perpendiculaires ne suffisent pas
Dans ce cerf-volant, elles n'ont pas le même milieu. Ce n'est pas un losange.
:::

` + CERF
      },
      {
        title: '7. L\'aire d\'un parallélogramme',
        content: r`On découpe un triangle d'un côté, on le recolle de l'autre : on obtient un rectangle de même aire.

` + AIRE + r`

:::propriete
$$\mathcal{A} = b \times h$$
$b$ est la longueur d'un côté, la **base**. $h$ est la **hauteur** relative à ce côté : la distance entre lui et le côté opposé, mesurée **perpendiculairement**.
:::

:::exemple
• Base $7{,}5$ cm, hauteur $4$ cm : $\mathcal{A} = 7{,}5 \times 4 = 30$ cm².
• Aire $27$ cm², base $6$ cm : $6 \times h = 27$, donc $h = 27 \div 6 = 4{,}5$ cm.
:::

:::question Pourquoi ne pas multiplier deux côtés ?
Si on penche davantage le parallélogramme, ses côtés ne changent pas, mais son aire diminue.
:::`
      },
      {
        title: '8. Figures composées et unités d\'aire',
        content: r`:::methode Aire d'une figure composée
On la **découpe** en figures connues et on additionne les aires. On peut aussi **soustraire** l'aire d'une partie retirée.
:::

` + COMPOSEE + r`

:::exemple
Un rectangle et un parallélogramme : $\mathcal{A} = 8 \times 3 + 8 \times 2 = 24 + 16 = 40$ cm².
:::

:::propriete Unités d'aire
Un carré de $1$ cm de côté contient $10 \times 10 = 100$ carrés de $1$ mm de côté. D'une unité d'aire à la suivante, on multiplie ou on divise par $100$ :
$$\begin{gathered} 1\text{ cm}^2 = 100\text{ mm}^2 \\ 1\text{ m}^2 = 100\text{ dm}^2 = 10\,000\text{ cm}^2 \end{gathered}$$
:::

:::exemple
• $3{,}2$ m² $= 320$ dm² $= 32\,000$ cm².
• $1\,700$ cm² $= 17$ dm² $= 0{,}17$ m².
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Prouver qu\'un quadrilatère est un parallélogramme',
        example: r`Deux cercles ont le même centre $O$. $[AC]$ est un diamètre du premier, $[BD]$ un diamètre du second. Prouver que $ABCD$ est un parallélogramme.`,
        steps: [
          r`**Chercher l'information utile.** Le centre d'un cercle est le milieu de ses diamètres : on va parler des diagonales.`,
          r`**Écrire ce que l'on sait.** « On sait que $[AC]$ et $[BD]$ ont le même milieu $O$. »`,
          r`**Citer la propriété.** « Or, si les diagonales d'un quadrilatère se coupent en leur milieu, alors c'est un parallélogramme. »`,
          r`**Conclure.** « Donc $ABCD$ est un parallélogramme. »`
        ]
      },
      {
        title: 'Méthode : Calculer des longueurs et des angles dans un parallélogramme',
        example: r`$ABCD$ est un parallélogramme de centre $O$, avec $AB = 8$ cm, $BC = 5$ cm, $AC = 7$ cm et $\widehat{ABC} = 60^\circ$. Calculer $OA$, le périmètre et l'angle $\widehat{BCD}$.`,
        steps: [
          r`**Faire un schéma à main levée.** On y écrit les données.`,
          r`**Utiliser le milieu des diagonales.** $OA = 7 \div 2 = 3{,}5$ cm.`,
          r`**Utiliser les côtés opposés.** $CD = 8$ cm et $AD = 5$ cm. Périmètre : $2 \times (8 + 5) = 26$ cm.`,
          r`**Placer l'angle.** $B$ et $C$ se suivent : $\widehat{BCD} = 180^\circ - 60^\circ = 120^\circ$.`,
          r`**Contrôler.** Les quatre angles : $60 + 120 + 60 + 120 = 360$.`
        ]
      },
      {
        title: 'Méthode : Trouver la nature la plus précise d\'un quadrilatère',
        example: r`Les diagonales de $RSTU$ se coupent en leur milieu. Elles mesurent toutes les deux $7$ cm et ne sont pas perpendiculaires. Quelle est sa nature ?`,
        steps: [
          r`**Prouver que c'est un parallélogramme.** Ses diagonales ont le même milieu : c'en est un.`,
          r`**Chercher ce qui en fait un rectangle.** Ici, les diagonales ont la même longueur : c'est un rectangle.`,
          r`**Chercher ce qui en fait un losange.** Les diagonales ne sont pas perpendiculaires : ce n'est pas un losange.`,
          r`**Conclure.** $RSTU$ est un rectangle, mais pas un carré.`
        ]
      },
      {
        title: 'Méthode : Construire un parallélogramme à partir de ses côtés',
        example: r`Construire un parallélogramme $ABCD$ avec $AB = 6$ cm, $AD = 4$ cm et $\widehat{DAB} = 60^\circ$.` + PAR_COTES,
        steps: [
          r`**Tracer deux côtés.** On trace $[AB]$, puis l'angle de $60^\circ$ au rapporteur. On place $D$ à $4$ cm de $A$.`,
          r`**Reporter les longueurs au compas.** Un arc de centre $B$, de rayon $4$ cm. Un arc de centre $D$, de rayon $6$ cm.`,
          r`**Placer $C$.** Les arcs se coupent en face de $A$.`,
          r`**Justifier.** Les côtés opposés ont la même longueur : $ABCD$ est un parallélogramme. On peut aussi tracer, à l'équerre, la parallèle à $(AB)$ par $D$ et la parallèle à $(AD)$ par $B$.`
        ]
      },
      {
        title: 'Méthode : Construire un parallélogramme à partir de ses diagonales',
        example: r`Construire un parallélogramme $EFGH$ de centre $O$ avec $EG = 8$ cm, $FH = 5$ cm et $\widehat{EOF} = 70^\circ$.` + PAR_DIAGONALES,
        steps: [
          r`**Partager les diagonales.** $OE = OG = 4$ cm et $OF = OH = 2{,}5$ cm.`,
          r`**Tracer la première.** On trace $[EG]$ et on place son milieu $O$.`,
          r`**Tracer la seconde.** Elle passe par $O$ et fait un angle de $70^\circ$ avec $[OE]$. On place $F$ et $H$ de part et d'autre de $O$.`,
          r`**Relier et justifier.** Les diagonales ont le même milieu : $EFGH$ est un parallélogramme.`,
          r`**Adapter.** Diagonales de même longueur : un rectangle. Perpendiculaires : un losange. Les deux : un carré.`
        ]
      },
      {
        title: 'Méthode : Calculer une aire en changeant d\'unité',
        example: r`Un panneau mural est un parallélogramme de base $1{,}5$ m et de hauteur $80$ cm. Calculer son aire en m². Combien de carreaux de $20$ cm de côté faut-il pour le couvrir, si on réutilise les morceaux coupés ?`,
        steps: [
          r`**Écrire les longueurs dans la même unité.** $1{,}5$ m $= 150$ cm.`,
          r`**Calculer l'aire.** $\mathcal{A} = 150 \times 80 = 12\,000$ cm².`,
          r`**Convertir.** De cm² à m², il y a deux rangs : on divise par $100 \times 100 = 10\,000$. L'aire est $1{,}2$ m².`,
          r`**Diviser par l'aire d'un carreau.** $20 \times 20 = 400$ cm², et $12\,000 \div 400 = 30$ : il faut $30$ carreaux.`
        ]
      }
    ],
    traps: [
      r`Confondre côté et diagonale. Dans $ABCD$, les diagonales sont $[AC]$ et $[BD]$ : on saute un sommet.`,
      r`Dire « carré, donc pas rectangle ». Avec quatre angles droits, c'est aussi un rectangle.`,
      r`Se fier à l'œil : seuls le codage et les données comptent.`
    ],
    recap: [
      r`**Parallélogramme** : côtés opposés parallèles et de même longueur, diagonales de même milieu, angles opposés égaux.`,
      r`Deux angles **consécutifs** ont pour somme $180^\circ$.`,
      r`Pour **prouver** que c'en est un : côtés opposés parallèles, ou de même longueur, ou diagonales de même milieu.`,
      r`**Rectangle** : diagonales de même longueur. **Losange** : diagonales perpendiculaires. **Carré** : les deux.`,
      r`Aire : $\mathcal{A} = b \times h$, avec $h$ **perpendiculaire** à la base.`,
      r`Unités d'aire : on multiplie ou on divise par $100$ à chaque rang.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
