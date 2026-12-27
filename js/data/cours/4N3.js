/**
 * Cours 4N3 : puissances d'un nombre et puissances de 10. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, rect, polygone, L, T, fleche, point } = window.MathsGenerators.atelierFigures;
  const suite = (n) => [...Array(n).keys()];
  const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  const p10 = (n) => '10' + String(n).replace(/./g, (c) => SUP[c]);

  // 4, 4 au carré, 4 au cube
  const U = 17, D = 8;
  const CUBE = fig('Trois dessins. Une ligne de 4 petits carrés : 4. Un grand carré de 4 lignes de 4 petits carrés : 4 au carré, soit 16. Un grand cube formé de 4 couches de 4 lignes de 4 petits cubes : 4 au cube, soit 64.',
    suite(4).map((i) => rect(i * U, 85, U, U, { fond: C.bleu, w: 1.3 })).join('') + T(2 * U, 126, '4¹ = 4')
    + suite(16).map((i) => rect(100 + (i % 4) * U, 34 + Math.floor(i / 4) * U, U, U, { fond: C.bleu, w: 1.3 })).join('') + T(100 + 2 * U, 126, '4² = 16')
    + suite(16).map((i) => rect(204 + (i % 4) * U, 34 + Math.floor(i / 4) * U, U, U, { fond: C.bleu, w: 1.3 })).join('')
    + suite(16).map((i) => { const a = i % 4, b = Math.floor(i / 4), P = (u, v) => [204 + u * U + v * D, 34 - v * D]; return polygone([P(a, b), P(a + 1, b), P(a + 1, b + 1), P(a, b + 1)], { fond: C.bleu, f: 0.08, w: 1.3 }); }).join('')
    + suite(16).map((i) => { const a = i % 4, b = Math.floor(i / 4), P = (u, v) => [272 + v * D, 34 + u * U - v * D]; return polygone([P(a, b), P(a + 1, b), P(a + 1, b + 1), P(a, b + 1)], { fond: C.bleu, f: 0.35, w: 1.3 }); }).join('')
    + T(204 + 2 * U + 8, 126, '4³ = 64'));

  // De 1 000 à 0,001 : on divise par 10 à chaque pas
  const DESCENTE = fig('Une ligne de sept nombres, de gauche à droite : 1 000, 100, 10, 1, 0,1, 0,01 et 0,001. Une flèche « ÷ 10 » va de chaque nombre au suivant. Sous ces nombres, les puissances de 10 correspondantes : les exposants vont de 3 à −3 et diminuent de 1 à chaque pas.',
    ['1 000', '100', '10', '1', '0,1', '0,01', '0,001'].map((s, i) => {
      const x = 24 + i * 48, c = i < 3 ? C.bleu : i > 3 ? C.orange : C.encre;
      return T(x, 60, s) + T(x, 88, p10(3 - i), { c, t: 17, g: 700 }) + (i < 6 ? T(x + 24, 18, '÷ 10', { t: 12, c: C.gris }) + fleche([x + 8, 30], [x + 40, 30], { w: 1.5, c: C.gris }) : '');
    }).join(''));

  // Échelle des tailles, un cran tous les 10^3
  const Y = (e) => 20 + (21 - e) * 12.5;
  const TAILLES = [[-10, 'atome'], [-7, 'virus'], [-4, 'épaisseur d\'un cheveu'], [-2.3, 'fourmi'], [0.2, 'être humain'], [2.5, 'tour Eiffel'], [3.7, 'mont Blanc (altitude)'], [7.1, 'diamètre de la Terre'], [8.6, 'distance Terre-Lune'], [11.2, 'distance Terre-Soleil'], [16.6, 'étoile la plus proche (distance)'], [21, 'diamètre de notre galaxie']];
  const ECHELLE = fig('Axe vertical gradué en mètres, de 10 puissance −10 en bas à 10 puissance 21 en haut. Une graduation multiplie la longueur par 1 000. De bas en haut : un atome vers 10 puissance −10, un virus vers 10 puissance −7, l\'épaisseur d\'un cheveu vers 10 puissance −4, une fourmi vers 5 millimètres, un être humain vers 1 mètre, la tour Eiffel vers 300 mètres, le mont Blanc vers 5 000 mètres, le diamètre de la Terre vers 10 puissance 7, la distance Terre-Lune vers 4 fois 10 puissance 8, la distance Terre-Soleil vers 10 puissance 11, l\'étoile la plus proche vers 4 fois 10 puissance 16 et le diamètre de notre galaxie vers 10 puissance 21.',
    fleche([64, Y(-10.8)], [64, Y(22.4)]) + T(64, Y(22.4) - 8, 'en mètres', { t: 13, c: C.gris })
    + suite(11).map((i) => 21 - 3 * i).map((e) => L(58, Y(e), 70, Y(e)) + T(50, Y(e) + 5, p10(e), { a: 'end', t: 15 })).join('')
    + TAILLES.map(([e, s]) => point([64, Y(e)], e < 0 ? C.orange : C.bleu) + T(80, Y(e) + 5, s, { a: 'start', c: e < 0 ? C.orange : C.bleu })).join(''));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['4N3'] || {};
  window.MATHS_COURSES['4N3'] = {
    title: '4N3 : Puissances d\'un nombre et puissances de 10',
    domain: 'Nombres et Calculs',
    intro: r`On plie une feuille de papier en deux, encore et encore. À chaque pliage, l'épaisseur double. Combien de pliages faudrait-il pour dépasser la distance de la Terre à la Lune ? Réponse dans la partie 8.

**La question du chapitre :** comment écrire, comparer et calculer des nombres immenses ou minuscules ?`,
    prerequis: [
      { id: '4N1', pour: 'calculer avec des nombres relatifs' },
      { id: '4N2', pour: 'simplifier une fraction, connaître l\'inverse d\'un nombre' }
    ],
    objectives: [
      'Calculer une puissance d\'un nombre positif ou négatif.',
      'Simplifier un produit de puissances en comptant les facteurs.',
      'Calculer avec des puissances de 10, d\'exposant positif ou négatif.',
      'Écrire et comparer des nombres en notation scientifique.',
      'Utiliser les préfixes et les ordres de grandeur.'
    ],
    keyPoints: [
      {
        title: '1. Qu\'est-ce qu\'une puissance ?',
        content: r`:::definition
Soit $a$ un nombre et $n$ un entier supérieur ou égal à $2$. $a^n$ est le produit de $n$ facteurs égaux à $a$ :
$$a^n = \underbrace{a \times a \times \dots \times a}_{n \text{ facteurs}}$$
On lit « $a$ puissance $n$ ». $a$ est la **base**, $n$ est l'**exposant**. Avec un seul facteur, $a^1 = a$.
:::

` + CUBE + r`

$4^2$ se lit « $4$ au carré » et $4^3$ se lit « $4$ au cube » : on compte des petits carrés, puis des petits cubes.

:::exemple
$5^3 = 5 \times 5 \times 5 = 25 \times 5 = 125$ ; $1^9 = 1$ ; $0^4 = 0$.
:::

:::question $5^3$ est-il égal à $5 \times 3$ ?
Non : $5 \times 3 = 5 + 5 + 5 = 15$ est une somme, $5^3 = 125$ est un produit.
:::`
      },
      {
        title: '2. Sur quoi porte l\'exposant ?',
        content: r`:::propriete Priorité
L'exposant porte seulement sur le nombre ou la parenthèse qu'il touche. On calcule les puissances en premier.
:::

:::exemple
• $2 \times 5^3 = 2 \times 125 = 250$
• $(-2)^4 = (-2) \times (-2) \times (-2) \times (-2) = 16$
• $-2^4 = -(2 \times 2 \times 2 \times 2) = -16$
:::

:::propriete Puissance d'un nombre négatif
Elle est positive si l'exposant est **pair**, négative s'il est **impair** : c'est la règle des signes d'un produit.
:::`
      },
      {
        title: '3. Multiplier, diviser : on compte les facteurs',
        content: r`:::exemple Un produit, un quotient
$$7^2 \times 7^3 = \underbrace{7 \times 7}_{2} \times \underbrace{7 \times 7 \times 7}_{3} = 7^5$$
$$\frac{3^6}{3^2} = \frac{3 \times 3 \times 3 \times 3 \times 3 \times 3}{3 \times 3} = 3^4$$
:::

:::exemple Même exposant, nombres différents
On forme des paires :
$$\begin{aligned} 2^3 \times 5^3 &= (2 \times 5) \times (2 \times 5) \times (2 \times 5) \\ &= 10^3 \end{aligned}$$
:::

:::exemple Un exposant inconnu
Si $6^n \times 6^4 = 6^9$, alors $n + 4 = 9$, donc $n = 5$.
:::

:::attention Une somme n'est pas un produit
$10^2 + 10^3 = 100 + 1\,000 = 1\,100$, et non $10^5$.
:::`
      },
      {
        title: '4. Les puissances de 10',
        content: r`:::idee
Que vaut $10^{-3}$ ? On part de $10^3$ et on divise par $10$ à chaque pas : l'exposant diminue de $1$.
:::

` + DESCENTE + r`

Les nombres deviennent de plus en plus petits, mais ils restent **positifs**.

:::definition
Soit $n$ un entier supérieur ou égal à $1$.
• $10^n$ s'écrit avec un $1$ suivi de $n$ zéros.
• $10^{-n}$ est l'inverse de $10^n$ : $10^{-n} = \dfrac{1}{10^n}$. Le chiffre $1$ est au rang $n$ après la virgule.
:::

:::exemple
$10^5 = 100\,000$ et $10^{-4} = \dfrac{1}{10\,000} = 0{,}0001$.
:::

:::propriete Exposant zéro
Pour tout nombre $a$ différent de $0$, on convient que $a^0 = 1$.
:::

De même, $2^1 = 2$, puis $2^0 = 1$ : on divise par $2$.

:::question $10^{-2}$ est-il un nombre négatif ?
Non, c'est $0{,}01$. Le signe « $-$ » de l'exposant annonce un inverse.
:::`
      },
      {
        title: '5. Calculer avec des puissances de 10',
        content: r`:::propriete Règles à connaître
Pour tous les entiers relatifs $m$ et $n$ :
• $10^m \times 10^n = 10^{m+n}$
• $\dfrac{10^m}{10^n} = 10^{m-n}$
• $(10^m)^n = 10^{m \times n}$
:::

Pour les retrouver, on compte : $(10^2)^3 = 10^2 \times 10^2 \times 10^2$ a $2 \times 3$ facteurs $10$.

:::exemple
• $10^6 \times 10^{-4} = 10^{6 + (-4)} = 10^2$ : on multiplie six fois par $10$, puis on divise quatre fois par $10$.
• $\dfrac{10^2}{10^{-5}} = 10^{2 - (-5)} = 10^7$
• $(10^{-3})^2 = 10^{-3 \times 2} = 10^{-6}$
:::

:::remarque Pour aller plus loin (non exigible en 4e)
Pour $a$ non nul, $m$ et $n$ entiers relatifs :
• $a^{-n} = \dfrac{1}{a^n}$ ; $a^m \times a^n = a^{m+n}$ ;
• $\dfrac{a^m}{a^n} = a^{m-n}$ ; $(a^m)^n = a^{m \times n}$.
:::`
      },
      {
        title: '6. Multiplier un nombre par une puissance de 10',
        content: r`:::propriete
Avec $n$ entier supérieur ou égal à $1$ :
• multiplier par $10^n$ décale la virgule de $n$ rangs vers la **droite** ;
• multiplier par $10^{-n}$, c'est **diviser** par $10^n$ : la virgule se décale de $n$ rangs vers la **gauche**.
:::

:::exemple
• $6{,}38 \times 10^4 = 63\,800$ : on complète avec deux zéros.
• $52 \times 10^{-3} = 0{,}052$
• $5 \times 10^3 + 8 \times 10^1 + 6 \times 10^{-2} = 5\,000 + 80 + 0{,}06 = 5\,080{,}06$
:::`
      },
      {
        title: '7. La notation scientifique',
        content: r`:::definition
La **notation scientifique** (ou écriture scientifique) d'un nombre positif est son écriture $a \times 10^n$, où $n$ est un entier relatif et $a$ un nombre décimal avec $1 \leqslant a < 10$.
:::

Il y a donc un seul chiffre avant la virgule, et ce n'est pas $0$. Pour un nombre négatif, on met « $-$ » devant.

:::exemple Trois écritures de 0,0047
| Écriture | Scientifique ? |
|---|---|
| $4{,}7 \times 10^{-3}$ | oui |
| $47 \times 10^{-4}$ | non, $47 > 10$ |
| $0{,}47 \times 10^{-2}$ | non, $0{,}47 < 1$ |
:::

:::methode Comparer deux nombres positifs
On les écrit en notation scientifique et on compare d'abord les **exposants**. S'ils sont égaux, on compare les nombres placés devant.
• $9{,}1 \times 10^4 < 1{,}2 \times 10^6$, car $4 < 6$.
• $3{,}5 \times 10^{-8} < 6 \times 10^{-8}$, car $3{,}5 < 6$.
:::

:::exemple Estimer un résultat
$78\,400 \times 0{,}0048$ est proche de $8 \times 10^4 \times 5 \times 10^{-3} = 40 \times 10^1 = 400$. Le résultat exact est $376{,}32$.
:::

:::remarque Sur une calculatrice
2,6E-5 veut dire $2{,}6 \times 10^{-5}$ : la lettre E annonce l'exposant.
:::`
      },
      {
        title: '8. Préfixes et ordres de grandeur',
        content: r`| Préfixe | Symbole | Vaut | En lettres |
|---|---|---|---|
| téra | T | $10^{12}$ | mille milliards |
| giga | G | $10^{9}$ | un milliard |
| méga | M | $10^{6}$ | un million |
| kilo | k | $10^{3}$ | mille |
| milli | m | $10^{-3}$ | un millième |
| micro | µ | $10^{-6}$ | un millionième |
| nano | n | $10^{-9}$ | un milliardième |

La puissance de $10$ la plus proche d'une grandeur est son **ordre de grandeur**.

` + ECHELLE + r`

À chaque graduation, la longueur est multipliée par $1\,000$.

:::exemple La feuille pliée
Une feuille a une épaisseur d'environ $0{,}1$ mm, soit $10^{-4}$ m. Après $42$ pliages, cette épaisseur, en mètres, est multipliée par $2^{42} \approx 4{,}4 \times 10^{12}$ :
$$10^{-4} \times 4{,}4 \times 10^{12} = 4{,}4 \times 10^8$$
Cela fait $440\,000$ km. La Lune est à $384\,000$ km : $41$ pliages ne suffisent pas, $42$ suffisent.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Écrire un nombre en notation scientifique',
        example: r`Écrire $A = 7\,250\,000$, $B = 0{,}00096$ et $C = 640 \times 10^{-7}$ en notation scientifique.`,
        steps: [
          r`**Placer la virgule après le premier chiffre non nul.** $7{,}25$ pour $A$ et $9{,}6$ pour $B$.`,
          r`**Compter les rangs.** De $7{,}25$ à $A$, on multiplie six fois par $10$ : $A = 7{,}25 \times 10^6$. De $9{,}6$ à $B$, on divise quatre fois : $B = 9{,}6 \times 10^{-4}$.`,
          r`**Regrouper s'il y a déjà une puissance de 10.** $C = 6{,}4 \times 10^2 \times 10^{-7} = 6{,}4 \times 10^{-5}$.`,
          r`**Contrôler l'exposant.** Il est négatif quand le nombre est plus petit que $1$.`
        ]
      },
      {
        title: 'Méthode : Calculer avec des puissances de 10 et donner l\'écriture scientifique',
        example: r`Calculer $D = \dfrac{9 \times 10^5 \times 4 \times 10^{-8}}{3 \times (10^2)^2}$.`,
        steps: [
          r`**Calculer avec les nombres.** $\dfrac{9 \times 4}{3} = 12$.`,
          r`**Calculer avec les puissances de 10.** En haut, $10^{5 + (-8)} = 10^{-3}$. En bas, $10^{2 \times 2} = 10^4$. Le quotient est $10^{-3 - 4} = 10^{-7}$.`,
          r`**Passer à l'écriture scientifique.** $12 = 1{,}2 \times 10^1$, donc $D = 1{,}2 \times 10^{1 + (-7)} = 1{,}2 \times 10^{-6}$.`
        ]
      },
      {
        title: 'Méthode : Utiliser les préfixes et comparer des ordres de grandeur',
        example: r`Un virus mesure $120$ nm et une bactérie $3$ µm. Combien de fois la bactérie est-elle plus longue ?`,
        steps: [
          r`**Convertir en mètres.** Nano : $10^{-9}$. Micro : $10^{-6}$. Le virus mesure $120 \times 10^{-9} = 1{,}2 \times 10^{-7}$ m et la bactérie $3 \times 10^{-6}$ m.`,
          r`**Diviser.** $\dfrac{3 \times 10^{-6}}{1{,}2 \times 10^{-7}} = \dfrac{3}{1{,}2} \times 10^{-6 - (-7)} = 2{,}5 \times 10^1$.`,
          r`**Conclure.** La bactérie est $25$ fois plus longue que le virus.`
        ]
      }
    ],
    traps: [
      r`$10^{-3}$ n'est pas négatif : $10^{-3} = \dfrac{1}{1\,000} = 0{,}001$.`,
      r`$10^3 \times 10^2$ n'est pas $10^6$. On compte $3 + 2$ facteurs : c'est $10^5$.`,
      r`$34 \times 10^5$ n'est pas une notation scientifique, car $34 > 10$. On écrit $3{,}4 \times 10^6$.`
    ],
    recap: [
      r`$a^n$ est le produit de $n$ facteurs égaux à $a$. On les compte pour calculer un produit.`,
      r`$10^{-n} = \dfrac{1}{10^n}$ est **positif**. $10^0 = 1$.`,
      r`$10^m \times 10^n = 10^{m+n}$ ; $\dfrac{10^m}{10^n} = 10^{m-n}$ ; $(10^m)^n = 10^{m \times n}$.`,
      r`**Notation scientifique** : $a \times 10^n$, avec $1 \leqslant a < 10$.`,
      r`**Préfixes** : kilo $10^3$, méga $10^6$, giga $10^9$ ; milli, micro, nano : exposants opposés.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
