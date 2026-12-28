/**
 * Cours 6N1 : nombres entiers et décimaux, écritures et valeur des chiffres. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, rect, L, T, point } = window.MathsGenerators.atelierFigures;
  const suite = (n) => [...Array(n).keys()];

  // 3,12 : trois carrés pleins, puis une colonne et deux petites cases d'un quatrième carré partagé en cent
  const COTE = 74, PAS = 82, u = COTE / 10, X3 = 3 * PAS;
  const CARRES = fig('Quatre carrés de même taille. Les trois premiers sont entièrement coloriés : 3 unités. Le quatrième est partagé en 100 petites cases, 10 lignes de 10 cases. Une colonne entière est coloriée en bleu : 1 dixième. Dans la colonne suivante, 2 cases sont coloriées en orange : 2 centièmes.',
    suite(3).map((k) => rect(k * PAS, 0, COTE, COTE, { fond: C.vert, f: 0.35, w: 1.5 }) + T(k * PAS + COTE / 2, COTE / 2 + 6, '1', { t: 17 })).join('')
    + rect(X3, 0, u, COTE, { fond: C.bleu, f: 0.75, w: 0 }) + rect(X3 + u, 0, u, 2 * u, { fond: C.orange, f: 0.85, w: 0 })
    + suite(9).map((k) => L(X3 + (k + 1) * u, 0, X3 + (k + 1) * u, COTE, { c: C.gris, w: 0.7 }) + L(X3, (k + 1) * u, X3 + COTE, (k + 1) * u, { c: C.gris, w: 0.7 })).join('')
    + rect(X3, 0, COTE, COTE, { w: 1.5 })
    + T(PAS + COTE / 2, COTE + 22, '3 unités', { c: C.vert, t: 14 }) + T(X3 + COTE / 2, COTE + 22, '1 dixième', { c: C.bleu, t: 14 }) + T(X3 + COTE / 2, COTE + 42, '2 centièmes', { c: C.orange, t: 14 }));

  // Zoom : de 3 à 4 en dixièmes, puis de 3,1 à 3,2 en centièmes
  const a = 10, b = 310, x1 = (v) => a + (v - 3) * 290, x2 = (v) => a + (v - 3.1) * 2900, y1 = 40, y2 = 130;
  const ZOOM = fig('Deux demi-droites graduées. En haut, de 3 à 4 : dix parts égales, une par dixième. En bas, un agrandissement de la partie comprise entre 3,1 et 3,2 : dix parts égales, une par centième. Le point A est à la deuxième graduation après 3,1 : son abscisse est 3,12.',
    rect(x1(3.1), y1 - 9, 29, 18, { fond: C.orange, f: 0.35, w: 0 })
    + L(x1(3.1), y1 + 10, x2(3.1), y2 - 12, { c: C.orange, d: '5 4', w: 1.4 }) + L(x1(3.2), y1 + 10, x2(3.2), y2 - 12, { c: C.orange, d: '5 4', w: 1.4 })
    + L(a, y1, b, y1) + L(a, y2, b, y2)
    + suite(11).map((k) => L(x1(3 + k / 10), y1 - (k % 10 ? 6 : 9), x1(3 + k / 10), y1 + (k % 10 ? 6 : 9), { w: k % 10 ? 1.4 : 2.2 }) + L(x2(3.1 + k / 100), y2 - (k % 10 ? 6 : 9), x2(3.1 + k / 100), y2 + (k % 10 ? 6 : 9), { w: k % 10 ? 1.4 : 2.2 })).join('')
    + [[3, '3'], [3.1, '3,1'], [3.2, '3,2'], [3.5, '3,5'], [4, '4']].map(([v, s]) => T(x1(v), y1 - 16, s, { t: 14 })).join('')
    + [[3.1, '3,1'], [3.15, '3,15'], [3.2, '3,2']].map(([v, s]) => T(x2(v), y2 + 27, s, { t: 14 })).join('')
    + point([x2(3.12), y2], C.bleu) + T(x2(3.12), y2 - 14, 'A', { c: C.bleu, t: 16, g: 700 }) + T(x2(3.12), y2 + 27, '3,12', { c: C.bleu, t: 14 }));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['6N1'] || {};
  window.MATHS_COURSES['6N1'] = {
    title: '6N1 : Nombres entiers et décimaux : écritures et valeur des chiffres',
    domain: 'Nombres et Calculs',
    intro: r`Au saut en longueur, Lina atteint $3{,}12$ m. Un ami lit : « trois mètres et douze **dixièmes** ». Lina n'est pas d'accord.

**La question du chapitre :** que vaut chaque chiffre d'un nombre, et de combien de façons peut-on écrire ce nombre ?`,
    prerequis: [
      { pour: 'lire et écrire les nombres entiers jusqu\'aux millions' },
      { pour: 'savoir que $\\dfrac{3}{10}$, c\'est $3$ parts d\'une unité partagée en $10$ parts égales' }
    ],
    objectives: [
      'Donner la valeur d\'un chiffre selon son rang, des milliards aux millièmes.',
      'Distinguer le chiffre des dizaines et le nombre de dizaines.',
      'Lire et écrire de grands nombres, en chiffres et en lettres.',
      'Passer d\'une fraction décimale à l\'écriture à virgule, et inversement.',
      'Écrire un nombre mixte, un pourcentage.'
    ],
    keyPoints: [
      {
        title: '1. Que vaut chaque chiffre ?',
        content: r`On écrit tous les nombres avec dix **chiffres** : $0$, $1$, $2$… jusqu'à $9$. Le **rang** d'un chiffre, c'est sa place dans le nombre.

Voici $5\,284{,}36$ dans un tableau de numération :

| Rang | Chiffre | Sa valeur |
|---|---|---|
| milliers | $5$ | $5\,000$ |
| centaines | $2$ | $200$ |
| dizaines | $8$ | $80$ |
| **unités** | $4$ | $4$ |
| dixièmes | $3$ | $0{,}3$ |
| centièmes | $6$ | $0{,}06$ |

Le rang suivant est celui des **millièmes**.

:::propriete
Chaque rang vaut **10 fois** le rang juste plus petit : $1$ dizaine $= 10$ unités, $1$ unité $= 10$ dixièmes, $1$ dixième $= 10$ centièmes.
:::

:::attention Deux mots qui se ressemblent
Une **dizaine**, c'est $10$ unités. Un **dixième**, c'est une part de l'unité partagée en $10$ parts égales. La virgule est placée juste après le chiffre des unités.
:::

:::question Combien y a-t-il de dizaines dans $5\,284{,}36$ : $8$ ou $528$ ?
Le **chiffre** des dizaines est $8$. Mais les milliers et les centaines contiennent aussi des dizaines. En tout, le **nombre** de dizaines est $528$, et il reste $4{,}36$.
:::`
      },
      {
        title: '2. Lire et écrire les grands nombres',
        content: r`On groupe les chiffres **par trois** à partir des unités. Chaque groupe s'appelle une **classe**.

| milliards | millions | milliers | unités |
|---|---|---|---|
| $1$ | $060$ | $203$ | $008$ |

:::exemple
$1\,060\,203\,008$ se lit : « un milliard soixante millions deux-cent-trois-mille-huit ».
:::

Seule la classe la plus à gauche peut avoir un ou deux chiffres. Les autres en ont **trois** : on complète avec des zéros.

Un million, c'est $1\,000$ milliers. Un milliard, c'est $1\,000$ millions.

:::remarque En lettres
On met des traits d'union. L'ancienne écriture, avec moins de traits, reste admise. « Mille » ne prend jamais de s. « Cent » et « vingt » en prennent un s'ils sont multipliés et s'ils terminent le nombre : trois-cents, trois-cent-deux, quatre-vingts, quatre-vingt-un.
:::`
      },
      {
        title: '3. Dixièmes et centièmes : que veut dire $3{,}12$ ?',
        content: r`Un grand carré représente $1$ unité.

` + CARRES + r`

• Une colonne, c'est $1$ **dixième** du carré.
• Une petite case, c'est $1$ **centième** du carré.
• Une colonne contient $10$ cases : $1$ dixième $= 10$ centièmes.

:::exemple Le saut de Lina
Dans le quatrième carré, il y a $1$ dixième et $2$ centièmes, donc $12$ centièmes.
$$3{,}12 = 3 + \frac{1}{10} + \frac{2}{100} = 3 + \frac{12}{100}$$
On lit « trois unités et douze **centièmes** ».
:::

:::question Et « trois unités et douze dixièmes », combien cela fait-il ?
$10$ dixièmes font déjà une unité. Il y a donc $4$ unités et $2$ dixièmes : $4{,}2$.
:::`
      },
      {
        title: '4. Fraction décimale ou virgule : le même nombre',
        content: r`:::definition
Une **fraction décimale** a pour dénominateur $1$, $10$, $100$, $1\,000$… Un **nombre décimal** est un nombre qui peut s'écrire avec une fraction décimale.
:::

$$\begin{gathered} \frac{1}{10} = 0{,}1 \qquad \frac{1}{100} = 0{,}01 \\ \frac{1}{1\,000} = 0{,}001 \end{gathered}$$

Un entier est aussi un nombre décimal : $4 = \dfrac{40}{10}$.

:::propriete Le dernier chiffre donne le dénominateur
Dernier chiffre au rang des dixièmes : dénominateur $10$. Au rang des centièmes : $100$. Au rang des millièmes : $1\,000$.
:::

:::exemple
• $2{,}6 = \dfrac{26}{10}$ : $26$ dixièmes.
• $\dfrac{4\,107}{1\,000}$, c'est $4\,107$ millièmes. Le $7$ va au rang des millièmes : $4{,}107$.
• $\dfrac{8}{100} = 0{,}08$ : le zéro montre qu'il n'y a pas de dixième.
• Un dixième de million, c'est $100\,000$. Donc $3{,}4$ millions $= 3\,400\,000$. De même, $3{,}4$ dizaines $= 34$ unités.
:::

Dans $4{,}107$, la **partie entière** est $4$ et la **partie décimale** est $0{,}107$.

:::question Peut-on enlever les zéros de $5{,}030$ ?
Celui de la fin, oui : $30$ millièmes $= 3$ centièmes, donc $5{,}030 = 5{,}03$. Pas l'autre : il garde le $3$ au rang des centièmes. $5{,}03$ n'est pas égal à $5{,}3$.
:::`
      },
      {
        title: '5. Placer $3{,}12$ sur une demi-droite graduée',
        content: r`On partage l'unité en $10$ : ce sont les dixièmes. Puis on partage un dixième en $10$ : ce sont les centièmes.

` + ZOOM + r`

:::exemple
On avance de $2$ petites graduations après $3{,}1$, soit $2$ centièmes. L'**abscisse** de $A$, le nombre qui le repère, est $3{,}12$.
:::

Au début de l'agrandissement, $3{,}1$ peut s'écrire $3{,}10$. Et entre $3{,}12$ et $3{,}13$, on trouverait les millièmes.`
      },
      {
        title: '6. Nombres mixtes',
        content: r`:::definition
Un **nombre mixte** est la somme d'un entier et d'une fraction plus petite que $1$.
:::

:::exemple
• $\dfrac{38}{10}$ : dans $38$ dixièmes, il y a $3$ unités et $8$ dixièmes. Donc $\dfrac{38}{10} = 3 + \dfrac{8}{10} = 3{,}8$.
• $2 + \dfrac{1}{4}$ : une unité, c'est $\dfrac{4}{4}$. Donc $2 + \dfrac{1}{4} = \dfrac{8}{4} + \dfrac{1}{4} = \dfrac{9}{4}$.
:::`
      },
      {
        title: '7. Pourcentages',
        content: r`:::definition
« $t\,\%$ » se lit « $t$ pour cent ». C'est la fraction $\dfrac{t}{100}$.
:::

:::exemple Un même nombre, plusieurs écritures
• $45\,\% = \dfrac{45}{100} = 0{,}45$
• $\dfrac{3}{5} = \dfrac{60}{100} = 60\,\% = 0{,}6$ : on a multiplié en haut et en bas par $20$.
• $100\,\% = 1$, le tout. $50\,\%$, c'est la moitié.
:::

:::question Un élève écrit $0{,}4 = 4\,\%$. Que s'est-il passé ?
Il a lu $4$ centièmes. Or $0{,}4$, c'est $4$ dixièmes, donc $40$ centièmes : $0{,}4 = 40\,\%$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Trouver la valeur d\'un chiffre ou le nombre d\'unités d\'un rang',
        example: r`Dans $6\,471{,}95$, que vaut le chiffre $4$ ? Combien y a-t-il de centaines en tout ?`,
        steps: [
          r`**Partir de la virgule.** Vers la gauche : $1$ unité, $7$ dizaines, $4$ centaines, $6$ milliers. Vers la droite : $9$ dixièmes, $5$ centièmes.`,
          r`**Donner la valeur du chiffre.** Le $4$ est au rang des centaines : il vaut $4 \times 100 = 400$.`,
          r`**Compter en tout.** On lit tous les chiffres jusqu'au rang des centaines : $64$. Il y a $64$ centaines.`,
          r`**Contrôler.** $64 \times 100 = 6\,400$, et il reste $71{,}95$.`
        ]
      },
      {
        title: 'Méthode : Écrire un grand nombre en chiffres',
        example: r`Écrire « sept milliards quarante millions cinq-cent-six ».`,
        steps: [
          r`**Couper en classes.** $7$ milliards, $40$ millions, $0$ millier, $506$ unités.`,
          r`**Compléter chaque classe à trois chiffres.** $7$ | $040$ | $000$ | $506$.`,
          r`**Conclure.** On écrit $7\,040\,000\,506$.`
        ]
      },
      {
        title: 'Méthode : Passer d\'une fraction décimale à l\'écriture à virgule',
        example: r`Écrire $\dfrac{4\,083}{100}$ et $\dfrac{52}{1\,000}$ avec une virgule.`,
        steps: [
          r`**Lire la fraction.** $4\,083$ **centièmes** et $52$ **millièmes**.`,
          r`**Placer le dernier chiffre.** Le $3$ va au rang des centièmes, le $2$ au rang des millièmes.`,
          r`**Écrire les autres chiffres vers la gauche.** On met un zéro dans chaque rang vide : $40{,}83$ et $0{,}052$.`,
          r`**Contrôler.** Diviser par $100$ décale chaque chiffre de deux rangs vers la droite : le $4$ des milliers passe aux dizaines.`
        ]
      },
      {
        title: 'Méthode : Rassembler des unités, des dixièmes, des centièmes',
        example: r`Écrire $2 + \dfrac{17}{10} + \dfrac{4}{100}$ avec une virgule.`,
        steps: [
          r`**Échanger quand un rang dépasse 9.** $17$ dixièmes $= 1$ unité et $7$ dixièmes.`,
          r`**Compter chaque rang.** $3$ unités, $7$ dixièmes, $4$ centièmes.`,
          r`**Écrire le nombre.** $3{,}74$.`
        ]
      },
      {
        title: 'Méthode : Écrire une fraction sous forme de nombre mixte',
        example: r`Écrire $\dfrac{19}{4}$ sous forme de nombre mixte.`,
        steps: [
          r`**Chercher les unités entières.** Une unité, c'est $\dfrac{4}{4}$. Or $19 = 4 \times 4 + 3$.`,
          r`**Conclure.** Il y a $4$ unités et il reste $3$ quarts : $\dfrac{19}{4} = 4 + \dfrac{3}{4}$.`
        ]
      },
      {
        title: 'Méthode : Comparer des écritures différentes',
        example: r`Quel est le plus grand : $\dfrac{3}{4}$, $72\,\%$ ou $0{,}8$ ?`,
        steps: [
          r`**Tout écrire en centièmes.** $\dfrac{3}{4} = \dfrac{75}{100}$ ; $72\,\% = \dfrac{72}{100}$ ; $0{,}8 = \dfrac{80}{100}$.`,
          r`**Comparer et conclure.** $80$ centièmes, c'est le plus : le plus grand est $0{,}8$.`
        ]
      }
    ],
    traps: [
      r`$2{,}15$ se lit « deux unités et quinze **centièmes** », et non « quinze dixièmes ».`,
      r`$\dfrac{6}{100}$ n'est pas $0{,}6$ : six centièmes, c'est $0{,}06$.`,
      r`$1{,}9$ n'est pas $\dfrac{1}{9}$. La virgule n'est pas un trait de fraction : $1{,}9 = \dfrac{19}{10}$.`,
      r`Un zéro au milieu compte : deux millions trente s'écrit $2\,000\,030$.`
    ],
    recap: [
      r`Chaque rang vaut **10 fois** le suivant : unités, **dixièmes**, **centièmes**, **millièmes**.`,
      r`$\dfrac{1}{10} = 0{,}1$ ; $\dfrac{1}{100} = 0{,}01$ ; $\dfrac{1}{1\,000} = 0{,}001$.`,
      r`$1 = \dfrac{10}{10} = \dfrac{100}{100}$ et $\dfrac{1}{10} = \dfrac{10}{100}$.`,
      r`Le **chiffre** des dizaines se lit à son rang. Le **nombre** de dizaines les compte toutes.`,
      r`Un zéro à la fin de la partie décimale ne change rien : $5{,}30 = 5{,}3$.`,
      r`$t\,\% = \dfrac{t}{100}$`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
