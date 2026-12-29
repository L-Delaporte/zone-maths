/**
 * Cours 5G7 : aires et conversions d'unités d'aire. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 * Dans les figures : surfaces en bleu, morceau déplacé, ajouté ou retiré en orange, hauteurs en rouge.
 */
(function () {
  const r = String.raw;
  const { C, fig, rect, polygone, cercle, L, T, cote, droit, point, fleche } = window.MathsGenerators.atelierFigures;
  const BLEU = { fond: C.bleu, f: 0.2, w: 2 }, ORANGE = { fond: C.orange, f: 0.35, w: 2 }, HAUT = { c: C.rouge, w: 2.2 }, TIRETS = { c: C.orange, w: 1.6, d: '5 4' };
  const trait = (A, B, o) => L(A[0], A[1], B[0], B[1], o);
  const range = (n) => [...Array(n).keys()];
  const quad = (x, y, l, h, u) => range(l - 1).map((k) => L(x + (k + 1) * u, y, x + (k + 1) * u, y + h * u, { c: C.gris, w: 1 })).join('') + range(h - 1).map((k) => L(x, y + (k + 1) * u, x + l * u, y + (k + 1) * u, { c: C.gris, w: 1 })).join('');

  // Même aire, périmètres différents
  const DEUX = fig('Deux rectangles dessinés sur des carreaux de 1 cm de côté. Le premier a 4 carreaux de long et 3 de large. Le second a 6 carreaux de long et 2 de large. Chacun contient 12 carreaux.',
    rect(0, 0, 88, 66, BLEU) + quad(0, 0, 4, 3, 22) + cote([0, 0], [88, 0], '4 cm', [44, 40]) + T(96, 38, '3 cm', { a: 'start' })
    + rect(158, 0, 132, 44, BLEU) + quad(158, 0, 6, 2, 22) + cote([158, 0], [290, 0], '6 cm', [224, 40]) + T(298, 27, '2 cm', { a: 'start' }));

  // Un mètre carré rempli de décimètres carrés
  const CENT = fig('Un grand carré de 1 m de côté, partagé en 10 lignes de 10 petits carrés de 1 dm de côté. La ligne du haut, coloriée en bleu, contient 10 petits carrés. Un petit carré est colorié en orange : son aire est 1 dm².',
    rect(0, 0, 200, 20, { fond: C.bleu, f: 0.3, w: 0 }) + rect(60, 100, 20, 20, { fond: C.orange, f: 0.7, w: 0 }) + quad(0, 0, 10, 10, 20) + rect(0, 0, 200, 200, { w: 2.4 })
    + T(100, -10, '1 m = 10 dm') + T(208, 16, '1 ligne : 10 dm²', { a: 'start', t: 13, c: C.bleu }) + L(82, 110, 204, 110, { c: C.orange, w: 1.6 }) + T(208, 115, '1 dm²', { a: 'start', c: C.orange }) + T(208, 196, '10 lignes', { a: 'start', t: 13 }));

  // Du parallélogramme au rectangle (base 7 cm, hauteur 4 cm, côté oblique 5 cm ; 18 pixels pour 1 cm)
  const DECOUPE = (() => {
    const u = 18, A = [0, 4 * u], B = [7 * u, 4 * u], D = [10 * u, 0], E = [3 * u, 0], H = [3 * u, 4 * u], y = 118, bas = (P) => [P[0], P[1] + y], K = [10 * u, 4 * u];
    return fig('En haut, un parallélogramme de base 7 cm, avec un côté oblique de 5 cm. Sa hauteur, en rouge, mesure 4 cm ; elle détache un triangle orange à gauche. En bas, ce triangle est recollé à droite : on obtient un rectangle de 7 cm sur 4 cm.',
      polygone([H, B, D, E], BLEU) + polygone([A, H, E], ORANGE) + trait(E, H, HAUT) + droit(H, B, E, { c: C.rouge }) + T(3 * u + 8, 2 * u + 5, '4 cm', { a: 'start', c: C.rouge }) + cote(A, E, '5 cm', B) + cote(A, B, '7 cm', D)
      + polygone([H, B, D, E].map(bas), BLEU) + polygone([B, K, D].map(bas), ORANGE) + trait(bas(E), bas(H), HAUT) + T(3 * u - 8, y + 2 * u + 5, '4 cm', { a: 'end', c: C.rouge }) + cote(bas(H), bas(K), '7 cm', bas(E)));
  })();

  // Deux triangles identiques forment un parallélogramme (base 8 cm, hauteur 4,5 cm ; 19 pixels pour 1 cm)
  const MOITIE = (() => {
    const u = 19, B = [0, 4.5 * u], D = [8 * u, 4.5 * u], A = [3 * u, 0], F = [11 * u, 0], H = [3 * u, 4.5 * u];
    return fig('Un triangle bleu de base 8 cm et de hauteur 4,5 cm. Une copie de ce triangle, en pointillés, est placée tête en bas contre son côté droit. Les deux triangles forment un parallélogramme de base 8 cm et de hauteur 4,5 cm.',
      polygone([A, F, D], { fond: C.orange, f: 0.12, c: C.orange, w: 1.6, d: '5 4' }) + polygone([A, B, D], BLEU) + trait(A, H, HAUT) + droit(H, D, A, { c: C.rouge }) + T(H[0] + 7, 3.55 * u, '4,5 cm', { a: 'start', c: C.rouge }) + cote(B, D, '8 cm', A));
  })();

  // Hauteur extérieure au triangle
  const DEHORS = fig('Un triangle dont l\'angle en bas à gauche est obtus. Sa base, horizontale, est à droite. La hauteur, en rouge, tombe à gauche de la base, sur son prolongement en pointillés.',
    L(0, 80, 60, 80, { c: C.gris, w: 1.6, d: '5 4' }) + polygone([[60, 80], [180, 80], [0, 0]], BLEU) + L(0, 0, 0, 80, HAUT) + droit([0, 80], [60, 80], [0, 0], { c: C.rouge }) + T(120, 99, 'base') + T(-8, 45, 'hauteur', { a: 'end', c: C.rouge }));

  // Le disque découpé en secteurs, puis rangé
  const SECTEURS = (() => {
    const n = 16, R = 48, a = 2 * Math.PI / n, arc = (O, t0) => [O, ...range(7).map((k) => [O[0] + R * Math.cos(t0 + a * k / 6), O[1] + R * Math.sin(t0 + a * k / 6)])];
    const pas = 2 * R * Math.sin(a / 2), h = R * Math.cos(a / 2), x0 = 130, y0 = 26, coul = (k) => ({ fond: k ? C.orange : C.bleu, f: 0.3, w: 1.2 });
    const disque = range(n).map((k) => polygone(arc([R, 50], a * k), coul(k % 2))).join('');
    const rang = range(n).map((k) => { const x = x0 + (k + 1) * pas / 2; return k % 2 ? polygone(arc([x, y0 + h], -Math.PI / 2 - a / 2), coul(1)) : polygone(arc([x, y0], Math.PI / 2 - a / 2), coul(0)); }).join('');
    return fig('À gauche, un disque de rayon R découpé en 16 parts égales. À droite, les 16 parts sont rangées tête-bêche : elles forment presque un parallélogramme. Sa hauteur est environ R. Sa base est environ la moitié du tour du disque.',
      disque + rang + L(R, 50, 2 * R, 50, HAUT) + T(R, 118, 'rayon R', { c: C.rouge }) + fleche([103, 50], [123, 50], { w: 1.8 }) + T(x0 + 4.4 * pas, 100, 'demi-tour : π × R') + T(x0 + 9 * pas + 2, 55, 'R', { a: 'start', c: C.rouge }));
  })();

  // Ajouter ou retirer
  const COMPOSEES = (() => {
    const u = 14.5, b = 172;
    return fig('Deux figures composées. À gauche, un rectangle bleu de 7 m sur 4 m, prolongé à droite par un triangle rectangle orange dont les côtés de l\'angle droit mesurent 3 m et 4 m. À droite, un rectangle bleu de 7 m sur 5 m dont on a retiré un rectangle de 3 m sur 2 m.',
      rect(0, u, 7 * u, 4 * u, BLEU) + polygone([[7 * u, u], [10 * u, 5 * u], [7 * u, 5 * u]], ORANGE) + droit([7 * u, 5 * u], [10 * u, 5 * u], [7 * u, u]) + T(3.5 * u, 5 * u + 18, '7 m') + T(8.6 * u, 5 * u + 18, '3 m', { c: C.orange }) + T(7, 3 * u + 5, '4 m', { a: 'start' })
      + polygone([[b, 0], [b + 7 * u, 0], [b + 7 * u, 5 * u], [b, 5 * u]], BLEU) + rect(b + 2 * u, 1.5 * u, 3 * u, 2 * u, { fond: C.fond, f: 1, c: C.orange, w: 2, d: '5 4' }) + T(b + 3.5 * u, 5 * u + 18, '7 m') + T(b + 7 * u + 7, 2.5 * u + 5, '5 m', { a: 'start' }) + T(b + 3.5 * u, 1.5 * u - 5, '3 m', { t: 13, c: C.orange }) + T(b + 5 * u + 4, 2.5 * u + 5, '2 m', { a: 'start', t: 13, c: C.orange })
      + T(5 * u, 5 * u + 42, 'on ajoute', { t: 13 }) + T(b + 3.5 * u, 5 * u + 42, 'on retire', { t: 13 }));
  })();

  // Un parallélogramme avec trois longueurs (11, 6 et 7 cm)
  const TROIS = (() => {
    const u = 16, d = Math.sqrt(13), A = [0, 6 * u], B = [11 * u, 6 * u], D = [(11 + d) * u, 0], E = [d * u, 0], H = [d * u, 6 * u];
    return fig('Parallélogramme de base 11 cm. Son côté oblique mesure 7 cm. Sa hauteur, en rouge, perpendiculaire à la base, mesure 6 cm.',
      polygone([A, B, D, E], BLEU) + trait(E, H, HAUT) + droit(H, B, E, { c: C.rouge }) + T(H[0] + 8, 3 * u + 5, '6 cm', { a: 'start', c: C.rouge }) + cote(A, B, '11 cm', D) + cote(B, D, '7 cm', A));
  })();

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['5G7'] || {};
  window.MATHS_COURSES['5G7'] = {
    title: '5G7 : Aires et conversions d\'unités d\'aire',
    domain: 'Espace et Géométrie',
    intro: r`Deux jardins sont à vendre : l'un mesure $2\,500$ m², l'autre $0{,}3$ hectare. Lequel est le plus grand ?

**La question du chapitre :** comment calculer une aire, et comment comparer deux aires données dans des unités différentes ?`,
    prerequis: [
      { id: '6M2', pour: 'aire du carré et du rectangle' },
      { id: '6M1', pour: 'longueur d\'un cercle et nombre π' },
      { id: '5N4', pour: 'carré d\'un nombre' },
      { id: '5G4', pour: 'hauteurs d\'un triangle' },
      { id: '5G5', pour: 'base et hauteur d\'un parallélogramme' }
    ],
    objectives: [
      'Distinguer l\'aire et le périmètre, et choisir une unité d\'aire adaptée.',
      'Convertir des aires du mm² au km², en ares et en hectares.',
      'Calculer l\'aire d\'un rectangle, d\'un parallélogramme et d\'un triangle.',
      'Calculer l\'aire d\'un disque, puis celle d\'une figure composée.',
      'Résoudre des problèmes de terrain, de peinture ou de carrelage.'
    ],
    keyPoints: [
      {
        title: '1. Aire ou périmètre ?',
        content: r`:::idee
Pour poser du carrelage, on cherche une **aire**. Pour poser une clôture, on cherche un **périmètre**.
:::

:::definition
• L'**aire** d'une figure mesure la place qu'elle occupe, en cm², en m²…
• Le **périmètre** mesure la longueur de son tour, en cm, en m…
:::

$1$ cm² est l'aire d'un carré de $1$ cm de côté. On compte ces carrés :

` + DEUX + r`

:::exemple
• **Même aire** : $12$ carreaux, donc $12$ cm².
• **Périmètres différents** : $4 + 3 + 4 + 3 = 14$ cm et $6 + 2 + 6 + 2 = 16$ cm.
:::

:::question Deux rectangles de même périmètre ont-ils la même aire ?
Pas toujours. Un rectangle de $4$ cm sur $3$ cm et un rectangle de $6$ cm sur $1$ cm ont le même périmètre, $14$ cm. Leurs aires sont $12$ cm² et $6$ cm².
:::`
      },
      {
        title: '2. D\'une unité d\'aire à la suivante : 100, et non 10',
        content: r`:::idee
Combien faut-il de carrés de $1$ dm de côté pour remplir un carré de $1$ m de côté ?
:::

` + CENT + r`

$1$ m $= 10$ dm : il y a $10$ lignes de $10$ petits carrés, donc $10 \times 10 = 100$ petits carrés.

:::propriete
Chaque unité d'aire vaut **100 fois** l'unité juste plus petite :
$$\begin{aligned} 1\text{ m}^2 &= 100\text{ dm}^2 \\ 1\text{ dm}^2 &= 100\text{ cm}^2 \\ 1\text{ cm}^2 &= 100\text{ mm}^2 \end{aligned}$$
:::

:::question A-t-on $1$ m² $= 100$ cm² ?
Non. Un carré de $1$ m de côté mesure $100$ cm sur $100$ cm. Il contient donc $100 \times 100 = 10\,000$ carrés de $1$ cm de côté : $1$ m² $= 10\,000$ cm².
:::`
      },
      {
        title: '3. Convertir une aire',
        content: r`:::methode Compter les rangs
On compte les rangs entre les deux unités : km², hm², dam², m², dm², cm², mm².
• Vers une unité **plus petite**, il en faut plus : on **multiplie** par $100$ à chaque rang.
• Vers une unité **plus grande**, il en faut moins : on **divise** par $100$ à chaque rang.
:::

:::exemple
• $2{,}7$ m² en cm² : deux rangs. $2{,}7 \times 100 \times 100 = 27\,000$, donc $2{,}7$ m² $= 27\,000$ cm².
• $340$ cm² en dm² : un rang. $340 \div 100 = 3{,}4$, donc $340$ cm² $= 3{,}4$ dm².
:::

Voici les mêmes conversions dans un **tableau**. Chaque unité y reçoit **deux chiffres**, car $100$ a deux zéros.

| km² | hm² | dam² | m² | dm² | cm² | mm² |
|---|---|---|---|---|---|---|
| | | | $2$ | $70$ | $00$ | |
| | | | | $3$ | $40$ | |

:::question Tom écrit « $600$ cm² $= 60$ dm² ». Comment voir son erreur ?
Il a divisé par $10$, comme pour des longueurs. Or $1$ dm² contient $100$ cm². Dans $600$ cm², il y a donc $6$ fois $100$ cm² : c'est $6$ dm².
:::`
      },
      {
        title: '4. L\'are, l\'hectare et le choix d\'une unité',
        content: r`:::definition
Pour les terrains, on utilise aussi l'**are** (a) et l'**hectare** (ha).
:::

| Unité | Carré de côté | Aire en m² |
|---|---|---|
| $1$ a $= 1$ dam² | $10$ m | $100$ |
| $1$ ha $= 1$ hm² | $100$ m | $10\,000$ |
| $1$ km² | $1\,000$ m | $1\,000\,000$ |

D'une ligne à la suivante, on multiplie encore par $100$ : $1$ ha $= 100$ a et $1$ km² $= 100$ ha.

:::exemple Les deux jardins du début
$0{,}3$ ha $= 0{,}3 \times 10\,000$ m² $= 3\,000$ m² : c'est plus que $2\,500$ m². Le second jardin est le plus grand.
:::

Des repères pour choisir une unité ou juger un résultat :

| Surface | Aire, environ |
|---|---|
| ongle du petit doigt | $1$ cm² |
| feuille A4 | $6$ dm² |
| salle de classe | $60$ m² |
| terrain de football | $0{,}7$ ha |
| la Corse | $8\,700$ km² |

:::question Un hectare, est-ce un carré de $1$ km de côté ?
Non, c'est un carré de $100$ m de côté. Un carré de $1$ km de côté contient $10 \times 10 = 100$ hectares.
:::`
      },
      {
        title: '5. L\'aire d\'un rectangle, d\'un parallélogramme',
        content: r`:::propriete Rectangle et carré
Avec des longueurs dans la **même unité** :
• rectangle : $\mathcal{A} = \text{longueur} \times \text{largeur}$ ;
• carré de côté $c$ : $\mathcal{A} = c \times c$.
:::

On transforme un parallélogramme en rectangle.

` + DECOUPE + r`

On coupe le triangle orange et on le recolle de l'autre côté : l'aire ne change pas. Le rectangle a la même base et la même hauteur que le parallélogramme.

:::propriete Parallélogramme
$$\mathcal{A} = \text{base} \times \text{hauteur}$$
La hauteur est **perpendiculaire** à la base choisie.
:::

:::exemple
Ici, $\mathcal{A} = 7 \times 4 = 28$ cm². Le côté oblique de $5$ cm ne sert pas.
:::

:::question Peut-on prendre le côté de $5$ cm comme base ?
Oui, mais avec **sa** hauteur, perpendiculaire à ce côté. L'aire reste $28$ cm², donc cette hauteur mesure $28 \div 5 = 5{,}6$ cm.
:::`
      },
      {
        title: '6. L\'aire d\'un triangle',
        content: r`Deux triangles identiques forment un parallélogramme de même base et de même hauteur.

` + MOITIE + r`

Le triangle en occupe donc la **moitié**.

:::propriete Triangle
$$\mathcal{A} = \frac{\text{base} \times \text{hauteur}}{2}$$
:::

:::exemple
• Le triangle bleu : $\mathcal{A} = \dfrac{8 \times 4{,}5}{2} = 18$ cm².
• Dans un triangle **rectangle**, les côtés de l'angle droit servent de base et de hauteur. Avec $6$ cm et $7$ cm : $\mathcal{A} = \dfrac{6 \times 7}{2} = 21$ cm².
:::

Si la hauteur tombe **en dehors** du triangle, la formule reste la même.

` + DEHORS + r`

:::question On fait glisser le sommet du haut, parallèlement à la base. L'aire change-t-elle ?
Non. La base et la hauteur restent les mêmes, donc l'aire aussi. Seule la forme du triangle change.
:::`
      },
      {
        title: '7. L\'aire d\'un disque',
        content: r`:::propriete
L'aire d'un disque de **rayon** $R$ est :
$$\mathcal{A} = \pi \times R^2 = \pi \times R \times R$$
:::

:::exemple Rayon $7$ cm
• **Valeur exacte**, avec $\pi$ : $\mathcal{A} = \pi \times 7^2 = 49\pi$ cm².
• **Valeur arrondie** au dixième : la calculatrice affiche $153{,}938\ldots$, donc $\mathcal{A} \approx 153{,}9$ cm².
• Un demi-disque de même rayon : la moitié, $24{,}5\pi$ cm².
:::

D'où vient cette formule ? On découpe le disque en parts égales, puis on les range tête-bêche.

` + SECTEURS + r`

:::demonstration Pourquoi obtient-on $\pi \times R \times R$ ?
Plus les parts sont fines, plus on s'approche d'un parallélogramme :
• sa hauteur est $R$ ;
• sa base est un demi-tour du disque : $2 \times \pi \times R \div 2 = \pi \times R$.
Son aire est donc $\pi \times R \times R$.
:::

:::attention Deux formules à ne pas confondre
• **Longueur** du cercle, en cm : $2 \times \pi \times R$.
• **Aire** du disque, en cm² : $\pi \times R^2$.
:::

:::question Comment vérifier un résultat sans calculatrice ?
On remplace $\pi$ par $3$. Pour un rayon de $7$ cm : $3 \times 49 = 147$. Le résultat $153{,}9$ est donc plausible.
:::`
      },
      {
        title: '8. L\'aire d\'une figure composée',
        content: r`:::methode Trois idées
• **Découper** en morceaux connus, puis additionner les aires.
• **Compléter** la figure, puis soustraire l'aire en trop.
• **Déplacer** un morceau, comme pour le parallélogramme.
:::

` + COMPOSEES + r`

:::exemple
• À gauche, on ajoute un triangle : $7 \times 4 + \dfrac{3 \times 4}{2} = 28 + 6 = 34$ m².
• À droite, on retire un rectangle : $7 \times 5 - 3 \times 2 = 35 - 6 = 29$ m².
:::

:::question On retire un petit rectangle dans un **coin** d'une feuille. L'aire et le périmètre diminuent-ils ?
L'aire diminue. Le périmètre ne change pas : les deux bords enlevés sont remplacés par deux bords de mêmes longueurs.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Choisir une unité d\'aire',
        example: r`Quelle unité choisir pour l'aire d'un cahier ? Et pour celle d'une commune ?`,
        steps: [
          r`**Imaginer un carré de chaque unité.** $1$ cm² : un ongle. $1$ m² : une petite table. $1$ ha : un peu plus d'un terrain de football. $1$ km² : un quartier.`,
          r`**Comparer avec la surface.** Un cahier contient quelques centaines d'ongles, une commune quelques dizaines de quartiers.`,
          r`**Choisir.** Le nombre ne doit être ni trop grand, ni trop petit : le cm² pour le cahier, le km² pour la commune.`
        ]
      },
      {
        title: 'Méthode : Convertir une aire avec le tableau',
        example: r`Convertir $0{,}6$ m² en cm², puis $72\,000$ m² en hectares.`,
        steps: [
          r`**Écrire le nombre dans le tableau.** Le chiffre des unités va à droite, dans la colonne de l'unité de départ. Deux chiffres par colonne.

| hm² (ha) | dam² (a) | m² | dm² | cm² |
|---|---|---|---|---|
| | | $0$ | $60$ | $00$ |
| $7$ | $20$ | $00$ | | |`,
          r`**Lire dans la nouvelle unité.** $0{,}6$ m² $= 6\,000$ cm² et $72\,000$ m² $= 7{,}2$ ha.`,
          r`**Contrôler avec un calcul.** Deux rangs, donc un facteur $10\,000$ : $0{,}6 \times 10\,000 = 6\,000$ et $72\,000 \div 10\,000 = 7{,}2$.`,
        ]
      },
      {
        title: 'Méthode : Comparer des aires données dans des unités différentes',
        example: r`Quel est le plus grand terrain : $0{,}45$ ha, $4\,200$ m² ou $39$ a ?`,
        steps: [
          r`**Choisir une seule unité.** Ici, le m².`,
          r`**Tout convertir.** $0{,}45$ ha $= 0{,}45 \times 10\,000$ m² $= 4\,500$ m². Et $39$ a $= 39 \times 100$ m² $= 3\,900$ m².`,
          r`**Comparer.** $3\,900 < 4\,200 < 4\,500$ : le plus grand terrain est celui de $0{,}45$ ha.`
        ]
      },
      {
        title: 'Méthode : Calculer l\'aire d\'un parallélogramme ou d\'un triangle',
        example: r`Calculer l'aire de ce parallélogramme.

` + TROIS,
        steps: [
          r`**Chercher l'angle droit.** Il relie la base et la hauteur : $11$ cm et $6$ cm.`,
          r`**Écarter le côté oblique.** Les $7$ cm ne servent pas.`,
          r`**Appliquer la formule.** $\mathcal{A} = 11 \times 6 = 66$ cm².`,
          r`**Pour un triangle, diviser par 2.** Avec la même base et la même hauteur : $66 \div 2 = 33$ cm².`
        ]
      },
      {
        title: 'Méthode : Calculer une aire quand les unités sont différentes',
        example: r`Un triangle a une base de $1{,}5$ m et une hauteur de $60$ cm. Calculer son aire en cm², puis en m².`,
        steps: [
          r`**Mettre les longueurs dans la même unité.** $1{,}5$ m $= 150$ cm.`,
          r`**Appliquer la formule.** $\mathcal{A} = \dfrac{150 \times 60}{2} = \dfrac{9\,000}{2} = 4\,500$ cm².`,
          r`**Convertir l'aire.** Deux rangs du cm² au m² : $4\,500 \div 10\,000 = 0{,}45$ m².`,
        ]
      },
      {
        title: 'Méthode : Calculer l\'aire d\'un disque à partir du diamètre',
        example: r`Calculer l'aire d'un disque de diamètre $16$ cm : valeur exacte, puis valeur arrondie au dixième.`,
        steps: [
          r`**Trouver le rayon.** $R = 16 \div 2 = 8$ cm.`,
          r`**Appliquer la formule.** $\mathcal{A} = \pi \times 8^2 = 64\pi$ cm² (valeur exacte).`,
          r`**Arrondir à la fin.** La calculatrice affiche $201{,}061\ldots$ : l'aire est environ $201{,}1$ cm².`,
        ]
      },
      {
        title: 'Méthode : Retrouver une longueur à partir d\'une aire',
        example: r`Un triangle a une aire de $20$ cm² et une base de $8$ cm. Combien mesure la hauteur relative à cette base ?`,
        steps: [
          r`**Revenir au parallélogramme.** Son aire est le double : $2 \times 20 = 40$ cm².`,
          r`**Écrire l'égalité à trou.** $8 \times \text{hauteur} = 40$.`,
          r`**Diviser.** $40 \div 8 = 5$ : la hauteur mesure $5$ cm.`,
          r`**Contrôler.** $\dfrac{8 \times 5}{2} = 20$ cm². Pour un rectangle ou un parallélogramme, on ne double pas l'aire.`
        ]
      },
      {
        title: 'Méthode : Calculer l\'aire d\'une figure composée',
        example: r`Un tapis est formé d'un rectangle de $3$ m sur $2$ m et, sur un des côtés de $2$ m, d'un demi-disque de diamètre $2$ m. Calculer son aire, arrondie au dixième.`,
        steps: [
          r`**Découper.** Un rectangle et un demi-disque.`,
          r`**Calculer l'aire du rectangle.** $3 \times 2 = 6$ m².`,
          r`**Calculer l'aire du demi-disque.** Son rayon est $1$ m : $\dfrac{\pi \times 1^2}{2} = 0{,}5\pi$ m².`,
          r`**Additionner, puis arrondir.** $6 + 0{,}5\pi \approx 7{,}57$, soit environ $7{,}6$ m².`
        ]
      },
      {
        title: 'Méthode : Résoudre un problème de peinture',
        example: r`Un mur de $5{,}5$ m sur $2{,}4$ m a une porte de $2$ m sur $0{,}8$ m. On passe deux couches. Un pot couvre $8$ m². Combien de pots faut-il ?`,
        steps: [
          r`**Calculer les aires.** Mur : $5{,}5 \times 2{,}4 = 13{,}2$ m². Porte : $2 \times 0{,}8 = 1{,}6$ m².`,
          r`**Enlever ce qu'on ne peint pas.** $13{,}2 - 1{,}6 = 11{,}6$ m². Avec deux couches : $2 \times 11{,}6 = 23{,}2$ m².`,
          r`**Diviser par l'aire couverte par un pot.** $23{,}2 \div 8 = 2{,}9$.`,
          r`**Conclure par un nombre entier.** Deux pots ne suffisent pas : il faut $3$ pots.`
        ]
      },
      {
        title: 'Méthode : Compter les carreaux d\'un sol',
        example: r`On carrelle un sol de $3$ m sur $2$ m avec des carreaux carrés de $25$ cm de côté. Combien de carreaux faut-il ?`,
        steps: [
          r`**Mettre les longueurs dans la même unité.** $3$ m $= 300$ cm et $2$ m $= 200$ cm.`,
          r`**Compter par ligne.** $300 \div 25 = 12$ carreaux.`,
          r`**Compter les lignes.** $200 \div 25 = 8$ lignes.`,
          r`**Multiplier.** $12 \times 8 = 96$ carreaux.`,
        ]
      },
      {
        title: 'Méthode : Résoudre un problème avec des ares ou des hectares',
        example: r`On sème $150$ kg de blé par hectare. Le champ est un rectangle de $240$ m sur $50$ m. Quelle masse de blé faut-il ?`,
        steps: [
          r`**Calculer l'aire en m².** $240 \times 50 = 12\,000$ m².`,
          r`**Convertir en hectares, comme la dose.** $12\,000 \div 10\,000 = 1{,}2$ ha.`,
          r`**Utiliser la dose.** $1{,}2 \times 150 = 180$ kg de blé.`
        ]
      }
    ],
    traps: [
      r`$1$ m² ne vaut pas $100$ cm², mais $10\,000$ cm² : il y a **deux** rangs, donc $100 \times 100$.`,
      r`Dans un parallélogramme penché, on ne multiplie pas les deux côtés : on multiplie la base par la **hauteur**.`,
      r`Pour un triangle, on divise base $\times$ hauteur par $2$. Pour un parallélogramme, on ne divise pas.`,
      r`$R^2$ n'est pas $R \times 2$ : $5^2 = 25$, et non $10$.`,
    ],
    recap: [
      r`L'**aire** mesure une surface (cm²) ; le **périmètre** mesure un tour (cm).`,
      r`D'une unité d'aire à la suivante : $\times 100$ ou $\div 100$. Ainsi $1$ m² $= 100$ dm² $= 10\,000$ cm².`,
      r`$1$ a $= 100$ m² ; $1$ ha $= 10\,000$ m².`,
      r`**Parallélogramme** : base $\times$ hauteur.`,
      r`**Triangle** : la moitié de base $\times$ hauteur.`,
      r`**Disque** : $\pi \times R^2$, avec le rayon.`,
      r`Même unité avant de calculer ; arrondi seulement à la fin.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
