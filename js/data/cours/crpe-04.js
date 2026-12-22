/**
 * Cours crpe-04 : Calcul littéral, équations et mise en équation de problèmes. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['crpe-04'] = {
    title: r`PE-04 : Calcul littéral, équations et mise en équation de problèmes`,
    domain: r`Nombres et calculs`,
    intro: r`« Choisissez un nombre, ajoutez $3$, doublez, retirez le double du nombre de départ. » Vous trouvez $6$. Votre voisin aussi, avec un autre nombre. Est-ce un hasard ?

**La question du chapitre :** comment être sûr que cela marche avec **tous** les nombres, alors qu'on ne peut pas tous les essayer ? On remplace le nombre par une lettre et on calcule avec elle. La même idée permet de trouver un nombre inconnu : c'est une équation.`,
    prerequis: [
      { id: 'crpe-03', pour: r`calcul avec des nombres relatifs, règle des signes, priorités` },
      { id: 'crpe-02', pour: r`calcul avec des fractions` }
    ],
    objectives: [
      r`Traduire une situation par une expression littérale, notamment une suite de motifs.`,
      r`Développer, réduire et factoriser, avec les identités remarquables.`,
      r`Résoudre une équation du premier degré, une équation produit nul et une inéquation.`,
      r`Mettre un problème en équation et rédiger la conclusion.`,
      r`Prouver une conjecture par le calcul littéral.`,
      r`Raisonner par analyse-synthèse sur une équation.`,
      r`Voie bac+5 : isoler une variable, comparer deux expressions, étudier le signe d'un produit ou d'un quotient.`
    ],
    keyPoints: [
      {
        title: r`1. Pourquoi une lettre ?`,
        content: r`Un cahier coûte $2$ €. Pour $5$ cahiers, on paie $2 \times 5$ €. Pour $x$ cahiers, on paie $2 \times x$ €. La lettre $x$ tient la place d'un nombre qu'on n'a pas encore choisi.

:::definition Expression littérale
Une **expression littérale** est un calcul qui contient une ou plusieurs lettres. Chaque lettre désigne un **nombre**.
:::

**Écritures à connaître** : le signe $\times$ disparaît devant une lettre ou une parenthèse.

| On écrit | Cela veut dire |
|:---|:---|
| $3x$ | $3 \times x$ |
| $x^2$ | $x \times x$ |
| $-x$ | $(-1) \times x$, l'opposé de $x$ |
| $5(x + 2)$ | $5 \times (x + 2)$ |

:::exemple Remplacer la lettre par un nombre
Pour $x = -3$, l'expression $2x^2 + 5x$ vaut
$$2 \times (-3)^2 + 5 \times (-3) = 2 \times 9 - 15 = 3.$$
On met des parenthèses autour d'un nombre négatif.
:::

:::propriete Réduire
**Réduire**, c'est regrouper les termes de même nature : les $x$ avec les $x$, les $x^2$ avec les $x^2$, les nombres avec les nombres.
:::

:::exemple
$3x + 5 + 4x - 2 = 7x + 3$. En effet, $3$ fois un nombre plus $4$ fois ce même nombre, cela fait $7$ fois ce nombre.
:::

:::question Peut-on réduire $2x + 3$ ?
Non. « $2$ fois un nombre, plus $3$ » n'est pas « $5$ fois ce nombre ». Essayons avec $x = 10$ : $2 \times 10 + 3 = 23$, alors que $5 \times 10 = 50$.
:::`
      },
      {
        title: r`2. Décrire une suite de motifs`,
        content: r`On construit une rangée de carrés avec des allumettes. À chaque étape, on ajoute un carré.

<svg class="geo-svg-figure" viewBox="0 0 320 122" width="320" height="122" style="width:100%; max-width:320px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Trois étapes d’une rangée de carrés en allumettes : un carré avec 4 allumettes, deux carrés avec 7, trois carrés avec 10. Une allumette de départ en rouge, puis trois allumettes bleues par carré." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><line x1="16" y1="10" x2="16" y2="44" stroke="var(--fig-rouge, #dc2626)" stroke-width="4"/><polyline points="19,10 50,10 50,44 19,44" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="4" stroke-linejoin="round"/><line x1="88" y1="10" x2="88" y2="44" stroke="var(--fig-rouge, #dc2626)" stroke-width="4"/><polyline points="91,10 122,10 122,44 91,44" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="4" stroke-linejoin="round"/><polyline points="125,10 156,10 156,44 125,44" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="4" stroke-linejoin="round"/><line x1="196" y1="10" x2="196" y2="44" stroke="var(--fig-rouge, #dc2626)" stroke-width="4"/><polyline points="199,10 230,10 230,44 199,44" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="4" stroke-linejoin="round"/><polyline points="233,10 264,10 264,44 233,44" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="4" stroke-linejoin="round"/><polyline points="267,10 298,10 298,44 267,44" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="4" stroke-linejoin="round"/><text x="33" y="68" fill="var(--text-main, #0f172a)" text-anchor="middle">étape 1</text><text x="122" y="68" fill="var(--text-main, #0f172a)" text-anchor="middle">étape 2</text><text x="247" y="68" fill="var(--text-main, #0f172a)" text-anchor="middle">étape 3</text><text x="33" y="88" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">4</text><text x="122" y="88" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">7</text><text x="247" y="88" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">10</text><text x="160" y="112" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">1 allumette rouge + 3 par carré</text></g></svg>

Combien d'allumettes faut-il à l'étape $n$ ? On cherche ce qui **ne change pas** d'une étape à l'autre.

| Étape | $1$ | $2$ | $3$ | $4$ |
|:---|:---:|:---:|:---:|:---:|
| Allumettes | $4$ | $7$ | $10$ | $13$ |

:::exemple Trouver l'expression en $n$
On voit une première allumette, à gauche. Ensuite, chaque carré ajoute $3$ allumettes. À l'étape $n$, il y a $n$ carrés, donc
$$1 + 3 \times n = 3n + 1 \text{ allumettes.}$$
Contrôle : pour $n = 4$, $3 \times 4 + 1 = 13$.
:::

:::idee Expliquer, pas seulement constater
Dire « on ajoute $3$ à chaque fois » permet de passer d'une étape à la suivante. L'expression $3n + 1$ est plus forte : elle donne directement l'étape $100$, soit $301$ allumettes.
:::

:::question À quelle étape utilise-t-on exactement $100$ allumettes ?
On cherche $n$ tel que $3n + 1 = 100$, donc $3n = 99$ et $n = 33$. C'est l'étape $33$. Avec $101$ allumettes, on trouverait $3n = 100$, qui n'a pas de solution entière : aucune étape ne convient.
:::`
      },
      {
        title: r`3. Développer : distribuer une multiplication`,
        content: r`Un rectangle de largeur $k$ est coupé en deux morceaux de longueurs $a$ et $b$. Son aire peut se calculer de deux façons.

<svg class="geo-svg-figure" viewBox="0 0 310 132" width="310" height="132" style="width:100%; max-width:310px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Un rectangle de largeur k coupé en deux rectangles de longueurs a et b. Leurs aires sont ka et kb ; l’aire totale est k fois (a + b)." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><rect x="40" y="26" width="150" height="70" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.2" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><rect x="190" y="26" width="90" height="70" fill="var(--fig-orange, #b45309)" fill-opacity="0.25" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="115" y="66" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="17" font-weight="700">ka</text><text x="235" y="66" fill="var(--fig-orange, #b45309)" text-anchor="middle" font-size="17" font-weight="700">kb</text><text x="115" y="18" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="15" font-weight="700">a</text><text x="235" y="18" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="15" font-weight="700">b</text><text x="24" y="66" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="15" font-weight="700">k</text><text x="160" y="120" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">aire totale : k(a + b)</text></g></svg>

:::propriete Distributivité
$$k(a + b) = ka + kb \qquad k(a - b) = ka - kb$$
**Développer**, c'est transformer un produit en somme : on lit l'égalité de gauche à droite.
:::

:::exemple
• $5(x + 3) = 5x + 15$.
• $-2(x - 4) = -2x + 8$, car $-2 \times (-4) = 8$.
• $-(x - 4) = -x + 4$ : le signe moins change le signe de **chaque** terme.
:::

:::propriete Double distributivité
$$(a + b)(c + d) = ac + ad + bc + bd.$$
Chaque terme de la première parenthèse multiplie chaque terme de la seconde.
:::

:::exemple
$$\begin{aligned} (x + 3)(2x - 5) &= 2x^2 - 5x + 6x - 15 \\ &= 2x^2 + x - 15 \end{aligned}$$
Contrôle avec $x = 1$ : $4 \times (-3) = -12$ et $2 + 1 - 15 = -12$.
:::`
      },
      {
        title: r`4. Identités remarquables et factorisation`,
        content: r`Certains produits reviennent si souvent qu'on retient leur résultat.

<svg class="geo-svg-figure" viewBox="0 0 330 196" width="330" height="196" style="width:100%; max-width:330px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Un carré de côté a + b découpé en un carré d’aire a², un carré d’aire b² et deux rectangles d’aire ab." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><rect x="40" y="26" width="105" height="105" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.22" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><rect x="145" y="26" width="50" height="105" fill="var(--fig-orange, #b45309)" fill-opacity="0.25" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><rect x="40" y="131" width="105" height="50" fill="var(--fig-orange, #b45309)" fill-opacity="0.25" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><rect x="145" y="131" width="50" height="50" fill="var(--fig-vert, #047857)" fill-opacity="0.25" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><text x="92.5" y="83.5" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="18" font-weight="700">a²</text><text x="170" y="83.5" fill="var(--fig-orange, #b45309)" text-anchor="middle" font-size="17" font-weight="700">ab</text><text x="92.5" y="161" fill="var(--fig-orange, #b45309)" text-anchor="middle" font-size="17" font-weight="700">ab</text><text x="170" y="161" fill="var(--fig-vert, #047857)" text-anchor="middle" font-size="17" font-weight="700">b²</text><text x="92.5" y="18" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="15" font-weight="700">a</text><text x="170" y="18" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="15" font-weight="700">b</text><text x="24" y="83.5" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="15" font-weight="700">a</text><text x="24" y="161" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="15" font-weight="700">b</text><text x="265" y="80" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">aire a²</text><text x="265" y="104" fill="var(--fig-orange, #b45309)" text-anchor="middle" font-weight="700">2 fois ab</text><text x="265" y="128" fill="var(--fig-vert, #047857)" text-anchor="middle" font-weight="700">aire b²</text></g></svg>

:::propriete Identités remarquables
$$\begin{aligned} (a + b)^2 &= a^2 + 2ab + b^2 \\ (a - b)^2 &= a^2 - 2ab + b^2 \\ (a + b)(a - b) &= a^2 - b^2 \end{aligned}$$
:::

:::demonstration
On développe avec la double distributivité.
1. $(a + b)(a + b) = a^2 + ab + ba + b^2 = a^2 + 2ab + b^2$.
2. On remplace $b$ par $-b$ dans la première : $(a - b)^2 = a^2 - 2ab + b^2$.
3. $(a + b)(a - b) = a^2 - ab + ba - b^2 = a^2 - b^2$ : les deux termes du milieu s'annulent.
:::

:::attention Le double produit
$(a + b)^2$ n'est pas $a^2 + b^2$. Sur la figure, on oublierait les deux rectangles. Avec des nombres : $(3 + 4)^2 = 49$, mais $3^2 + 4^2 = 25$.
:::

:::definition Factoriser
**Factoriser**, c'est transformer une somme en produit. C'est l'opération inverse de développer.
:::

**Deux façons de factoriser :**

| Ce qu'on repère | Exemple |
|:---|:---|
| Un facteur commun | $6x^2 + 9x = 3x \times 2x + 3x \times 3 = 3x(2x + 3)$ |
| Une identité remarquable | $4x^2 - 25 = (2x)^2 - 5^2 = (2x - 5)(2x + 5)$ |

:::question Factoriser $x^2 + 6x + 9$.
$x^2$ et $9 = 3^2$ sont des carrés, et $6x = 2 \times x \times 3$ est le double produit. Donc $x^2 + 6x + 9 = (x + 3)^2$.
:::`
      },
      {
        title: r`5. Résoudre une équation`,
        content: r`Une équation est une égalité où un nombre est inconnu. **Résoudre**, c'est trouver toutes les valeurs qui rendent l'égalité vraie. Ces valeurs sont les **solutions**.

<svg class="geo-svg-figure" viewBox="0 0 340 160" width="340" height="160" style="width:100%; max-width:340px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Une balance en équilibre : à gauche deux objets de masse x et une masse 3, à droite une masse 11. On retire 3 de chaque côté : 2x = 8, donc x = 4." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round"><line x1="60" y1="86" x2="280" y2="86" stroke="var(--text-main, #0f172a)" stroke-width="3"/><polygon points="170,88 154,122 186,122" fill="var(--text-muted, #64748b)" fill-opacity="0.3" stroke="var(--text-main, #0f172a)" stroke-width="1.6" stroke-linejoin="round"/><line x1="130" y1="122" x2="210" y2="122" stroke="var(--text-main, #0f172a)" stroke-width="3"/><line x1="28" y1="72" x2="132" y2="72" stroke="var(--text-main, #0f172a)" stroke-width="2.4"/><line x1="80" y1="72" x2="80" y2="86" stroke="var(--text-main, #0f172a)" stroke-width="2.4"/><line x1="208" y1="72" x2="312" y2="72" stroke="var(--text-main, #0f172a)" stroke-width="2.4"/><line x1="260" y1="72" x2="260" y2="86" stroke="var(--text-main, #0f172a)" stroke-width="2.4"/><rect x="34" y="46" width="24" height="24" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.25" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.4"/><text x="46" y="63" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">x</text><rect x="62" y="46" width="24" height="24" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.25" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.4"/><text x="74" y="63" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">x</text><rect x="92" y="46" width="34" height="24" fill="var(--fig-orange, #b45309)" fill-opacity="0.25" stroke="var(--fig-orange, #b45309)" stroke-width="1.4"/><text x="109" y="63" fill="var(--fig-orange, #b45309)" text-anchor="middle" font-weight="700">3</text><rect x="240" y="46" width="42" height="24" fill="var(--fig-orange, #b45309)" fill-opacity="0.25" stroke="var(--fig-orange, #b45309)" stroke-width="1.4"/><text x="261" y="63" fill="var(--fig-orange, #b45309)" text-anchor="middle" font-weight="700">11</text><text x="170" y="150" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">2x + 3 = 11, donc 2x = 8 et x = 4</text></g></svg>

:::idee La balance
Une équation est comme une balance en équilibre. On garde l'équilibre si l'on fait **la même chose des deux côtés**.
:::

:::propriete Ce qu'on a le droit de faire
On ne change pas les solutions d'une équation :
• en ajoutant ou en soustrayant un même nombre aux deux membres ;
• en multipliant ou en divisant les deux membres par un même nombre **non nul**.
:::

:::exemple Résoudre $5x - 7 = 2x + 8$
$$\begin{aligned} 5x - 7 &= 2x + 8 \\ 3x - 7 &= 8 && \text{on retire } 2x \\ 3x &= 15 && \text{on ajoute } 7 \\ x &= 5 && \text{on divise par } 3 \end{aligned}$$
Contrôle : $5 \times 5 - 7 = 18$ et $2 \times 5 + 8 = 18$. La solution est $5$.
:::

:::propriete Produit nul
Un produit est nul si et seulement si l'un au moins de ses facteurs est nul :
$$A \times B = 0 \iff A = 0 \ \text{ ou } \ B = 0.$$
:::

:::exemple Résoudre $(x - 2)(3x + 6) = 0$
$x - 2 = 0$ donne $x = 2$. $3x + 6 = 0$ donne $x = -2$. Il y a deux solutions : $2$ et $-2$.
:::

:::question Pour résoudre $x^2 = 5x$, un élève divise par $x$ et trouve $x = 5$. Que manque-t-il ?
La solution $0$ : on n'a pas le droit de diviser par $x$ si $x$ peut être nul. On écrit plutôt $x^2 - 5x = 0$, donc $x(x - 5) = 0$. Les solutions sont $0$ et $5$.
:::`
      },
      {
        title: r`6. Résoudre une inéquation`,
        content: r`Une inéquation contient un signe $<$, $>$, $\leq$ ou $\geq$. Elle a en général une infinité de solutions.

:::propriete Une seule règle change
On suit les mêmes règles que pour une équation, avec une exception : si l'on multiplie ou divise par un nombre **négatif**, on **change le sens** de l'inégalité.
:::

:::idee Pourquoi le sens change-t-il ?
$2 < 5$. Prenons les opposés : $-2$ et $-5$. Cette fois, c'est $-5$ le plus petit : $-2 > -5$. Multiplier par $-1$ retourne la droite graduée autour de zéro, donc l'ordre s'inverse.
:::

:::exemple Résoudre $-2x > 6$
On divise par $-2$, qui est négatif : $x < -3$.

Contrôle : $-4$ est inférieur à $-3$, et $-2 \times (-4) = 8 > 6$.
:::

:::question Résoudre $3x + 5 \leq 11$.
$3x \leq 6$, puis $x \leq 2$. On a divisé par $3$, qui est positif : le sens ne change pas. Tous les nombres inférieurs ou égaux à $2$ sont solutions.
:::`
      },
      {
        title: r`7. Mettre un problème en équation`,
        content: r`Le plus difficile n'est pas de résoudre : c'est de traduire le texte. On procède toujours en quatre temps.

:::methode Les quatre temps
1. **Choisir l'inconnue** et l'écrire en toutes lettres : « Soit $x$ le prix d'un cahier, en euros. »
2. **Traduire** chaque phrase de l'énoncé, puis écrire l'équation.
3. **Résoudre.**
4. **Vérifier et conclure** : la solution convient-elle au problème ? On répond par une phrase.
:::

| Dans le texte | Avec $x$ |
|:---|:---|
| $5$ de plus que $x$ | $x + 5$ |
| le triple de $x$ | $3x$ |
| le tiers de $x$ | $\frac{x}{3}$ |
| un nombre et le suivant | $x$ et $x + 1$ |

:::exemple
« Un cahier et un stylo coûtent $7$ €. Le cahier coûte $3$ € de plus que le stylo. » Soit $x$ le prix du stylo, en euros. Le cahier coûte $x + 3$. Donc $x + (x + 3) = 7$, soit $2x = 4$ et $x = 2$. Le stylo coûte $2$ € et le cahier $5$ €.
:::

:::attention Une solution de l'équation n'est pas toujours une réponse au problème
Si l'on cherche un nombre d'élèves et qu'on trouve $12{,}5$, le problème n'a pas de solution, ou bien l'équation est mal écrite.
:::`
      },
      {
        title: r`8. Voie bac+5 : formules, comparaisons et signes`,
        content: r`Cette partie vient du programme de seconde.

:::definition Isoler une variable
Isoler une variable, c'est l'exprimer en fonction des autres, avec les règles des équations.
:::

:::exemple Isoler $\ell$ dans $P = 2(L + \ell)$
On divise par $2$ : $\dfrac{P}{2} = L + \ell$. On retire $L$ : $\ell = \dfrac{P}{2} - L$.
:::

:::propriete Comparer deux expressions
• Par la **différence** : $A \geq B$ équivaut à $A - B \geq 0$.
• Par le **rapport** : si $A > 0$ et $B > 0$, $A \geq B$ équivaut à $\dfrac{A}{B} \geq 1$.
:::

:::exemple Un exemple de chaque
• Pour tout $a$ : $(a^2 + 1) - 2a = (a - 1)^2 \geq 0$, donc $a^2 + 1 \geq 2a$.
• $\dfrac{3^{20}}{2^{30}} = \dfrac{(3^2)^{10}}{(2^3)^{10}} = \left(\dfrac{9}{8}\right)^{10} > 1$, donc $3^{20} > 2^{30}$.
:::

**Signe d'un produit.** On cherche où chaque facteur s'annule, puis on applique la règle des signes dans un tableau.

:::exemple Signe de $(x - 1)(x + 2)$
Les facteurs s'annulent en $1$ et en $-2$.

| $x$ | $x < -2$ | $-2 < x < 1$ | $x > 1$ |
|:---|:---:|:---:|:---:|
| $x + 2$ | $-$ | $+$ | $+$ |
| $x - 1$ | $-$ | $-$ | $+$ |
| Produit | $+$ | $-$ | $+$ |

Donc $(x - 1)(x + 2) < 0$ équivaut à $x \in {]-2 ; 1[}$.
:::

:::propriete Quotient
$\dfrac{A}{B}$ n'existe que si $B \neq 0$. La valeur qui annule le dénominateur est une **valeur interdite**.

• Le signe de $\dfrac{A}{B}$ est celui de $A \times B$, là où le quotient existe.
• $\dfrac{A}{B} = 0$ équivaut à : $A = 0$ et $B \neq 0$.
:::`
      },
      {
        title: r`9. Au concours : erreurs d'élèves fréquentes`,
        content: r`| Ce qu'écrit l'élève | D'où vient l'erreur | Une aide possible |
|:---|:---|:---|
| $(a + b)^2 = a^2 + b^2$ | Il oublie le double produit. | Tester avec $a = 3$ et $b = 4$, ou dessiner le carré. |
| $2x + 3 = 5x$ | Il réunit des termes de nature différente. | Remplacer $x$ par $10$ des deux côtés. |
| $3x = 12$ donc $x = 12 - 3$ | Il « fait passer » le $3$ sans voir la multiplication. | Demander : « $3$ fois quel nombre donne $12$ ? » |
| « $3p$ veut dire trois pommes. » | Il voit la lettre comme une étiquette, pas comme un nombre. | Faire préciser : « $p$ est le **prix** d'une pomme. » |

:::exemple Rédiger une analyse
« L'élève écrit $2x + 3 = 5x$. Il additionne $2$ et $3$ sans tenir compte de la lettre. Pour $x = 10$, le membre de gauche vaut $23$ et celui de droite $50$ : l'égalité est fausse. »
:::`
      }
    ],
    methods: [
      {
        title: r`Méthode : Prouver la conjecture d'un programme de calcul`,
        example: r`Programme : choisir un nombre, ajouter $3$, multiplier par $2$, soustraire le double du nombre de départ. Que remarque-t-on ?`,
        steps: [
          r`**Essayer.** Avec $5$ : $(5 + 3) \times 2 - 10 = 6$. Avec $-1$ : $(-1 + 3) \times 2 + 2 = 6$. On conjecture que le résultat est toujours $6$.`,
          r`**Remplacer par une lettre.** Avec $x$ au départ, on obtient $2(x + 3) - 2x$.`,
          r`**Calculer.** $2(x + 3) - 2x = 2x + 6 - 2x = 6$.`,
          r`**Conclure.** Le résultat vaut $6$, quel que soit le nombre choisi. Les essais donnaient l'idée ; le calcul avec $x$ la prouve.`
        ]
      },
      {
        title: r`Méthode : Trouver l'expression d'une suite de motifs`,
        example: r`Un motif compte $5$ carreaux à l'étape $1$, $9$ à l'étape $2$, $13$ à l'étape $3$, et on ajoute toujours autant de carreaux. Combien à l'étape $n$ ? À l'étape $50$ ?`,
        steps: [
          r`**Repérer l'ajout.** On ajoute $4$ carreaux à chaque étape. L'expression commence par $4n$.`,
          r`**Ajuster avec l'étape 1.** $4 \times 1 = 4$, mais il y a $5$ carreaux : il faut ajouter $1$. On obtient $4n + 1$.`,
          r`**Contrôler sur une autre étape.** Pour $n = 3$ : $4 \times 3 + 1 = 13$.`,
          r`**Conclure.** Il y a $4n + 1$ carreaux à l'étape $n$, donc $4 \times 50 + 1 = 201$ à l'étape $50$. Sur une copie, justifier l'expression en décrivant le dessin.`
        ]
      },
      {
        title: r`Méthode : Mettre un problème en équation`,
        example: r`Un père a $41$ ans, son fils $9$ ans. Dans combien d'années l'âge du père sera-t-il le triple de celui du fils ?`,
        steps: [
          r`**Choisir l'inconnue.** Soit $x$ le nombre d'années cherché.`,
          r`**Traduire.** Dans $x$ années, le père aura $41 + x$ ans et le fils $9 + x$ ans. On veut $41 + x = 3(9 + x)$.`,
          r`**Résoudre.** $41 + x = 27 + 3x$, donc $14 = 2x$ et $x = 7$.`,
          r`**Vérifier et conclure.** Dans $7$ ans, ils auront $48$ et $16$ ans, et $48 = 3 \times 16$. Réponse : dans $7$ ans.`
        ]
      },
      {
        title: r`Méthode : Factoriser une expression`,
        example: r`Factoriser $A = (x + 2)(x - 3) + 5(x + 2)$ et $B = 9x^2 - 16$.`,
        steps: [
          r`**Chercher un facteur commun.** Dans $A$, les deux termes contiennent $(x + 2)$.`,
          r`**Le mettre devant.** $A = (x + 2)[(x - 3) + 5] = (x + 2)(x + 2) = (x + 2)^2$.`,
          r`**Sinon, chercher une identité.** $B = (3x)^2 - 4^2 = (3x - 4)(3x + 4)$.`,
          r`**Contrôler.** Avec $x = 0$ : $A = 2 \times (-3) + 5 \times 2 = 4$ et $(0 + 2)^2 = 4$. De même, $B = -16$ et $(-4) \times 4 = -16$.`
        ]
      },
      {
        title: r`Méthode : Raisonner par analyse-synthèse sur une équation`,
        example: r`Résoudre $\dfrac{x^2 - 4}{x - 2} = 0$.`,
        steps: [
          r`**Analyse.** On suppose que $x$ est solution. Alors $x^2 - 4 = 0$, donc $(x - 2)(x + 2) = 0$, donc $x = 2$ ou $x = -2$. Ce sont les deux seuls **candidats**.`,
          r`**Synthèse.** On teste chaque candidat. Pour $x = 2$, le dénominateur est nul : le quotient n'existe pas. Pour $x = -2$ : $\dfrac{4 - 4}{-4} = 0$, donc $-2$ convient.`,
          r`**Conclure.** L'unique solution est $-2$. L'analyse dit quels nombres peuvent convenir ; la synthèse dit lesquels conviennent vraiment.`
        ]
      },
      {
        title: r`Méthode : Résoudre une équation avec un quotient (voie bac+5)`,
        example: r`Résoudre $\dfrac{2x + 1}{x - 3} = 5$.`,
        steps: [
          r`**Valeur interdite.** Le dénominateur s'annule pour $x = 3$ : on suppose $x \neq 3$.`,
          r`**Multiplier par le dénominateur.** $2x + 1 = 5(x - 3) = 5x - 15$.`,
          r`**Résoudre.** $16 = 3x$, donc $x = \dfrac{16}{3}$.`,
          r`**Conclure.** $\dfrac{16}{3} \neq 3$ : la solution est $\dfrac{16}{3}$.`
        ]
      }
    ],
    traps: [
      r`$-(x - 4) = -x + 4$ : le signe moins devant une parenthèse change le signe de tous les termes.`,
      r`$(a + b)^2$ n'est pas égal à $a^2 + b^2$ en général : il manque $2ab$.`,
      r`Diviser les deux membres par une expression qui peut être nulle fait perdre des solutions. Il vaut mieux factoriser.`,
      r`Dans une inéquation, diviser par un nombre négatif change le sens de l'inégalité.`,
      r`Quelques essais ne prouvent pas une propriété : il faut un calcul avec une lettre.`,
      r`Écrire « $x = 7$ » ne suffit pas à répondre à un problème : il faut une phrase, avec l'unité.`
    ],
    recap: [
      r`$k(a + b) = ka + kb$ et $(a + b)(c + d) = ac + ad + bc + bd$.`,
      r`$(a + b)^2 = a^2 + 2ab + b^2$ et $(a - b)^2 = a^2 - 2ab + b^2$.`,
      r`$(a + b)(a - b) = a^2 - b^2$.`,
      r`Développer : produit vers somme. Factoriser : somme vers produit.`,
      r`Équation : on fait la même opération sur les deux membres.`,
      r`Un produit est nul si et seulement si l'un de ses facteurs est nul.`,
      r`Inéquation : multiplier ou diviser par un négatif change le sens.`,
      r`Problème : inconnue, équation, résolution, vérification et phrase.`
    ],
    flashcards: [
      { q: r`Développer $(x - 5)^2$.`, a: r`$x^2 - 10x + 25$.` },
      { q: r`Factoriser $4x^2 - 25$.`, a: r`$(2x - 5)(2x + 5)$.` },
      { q: r`Résoudre $-3x \leq 12$.`, a: r`$x \geq -4$ : on divise par un nombre négatif, donc le sens change.` },
      { q: r`Quelles sont les solutions de $(x - 2)(3x + 6) = 0$ ?`, a: r`$2$ et $-2$.` },
      { q: r`Un motif compte $3$ jetons à l'étape $1$, puis $2$ de plus à chaque étape. Combien à l'étape $n$ ?`, a: r`$2n + 1$.` },
      { q: r`Comment montrer que $2x + 3 = 5x$ n'est pas vrai pour tout $x$ ?`, a: r`En testant une valeur : pour $x = 10$, on obtient $23$ et $50$.` },
      { q: r`Que signifie « factoriser » ?`, a: r`Transformer une somme en produit.` }
    ]
  };
})();
