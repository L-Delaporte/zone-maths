/**
 * Cours TA1 : le raisonnement par récurrence. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, polygone, ligne, cercle, point, fleche, rect, T, L, repere } = window.MathsGenerators.atelierFigures;

  // Points sur un cercle, joints deux à deux : 16 régions avec 5 points, 31 avec 6 points
  const cordes = (x, angles, texte) => {
    const P = angles.map((a) => [x + 72 * Math.cos(a * Math.PI / 180), 80 - 72 * Math.sin(a * Math.PI / 180)]);
    let s = cercle(x, 80, 72, { fond: C.bleu, f: 0.1, c: C.encre, w: 1.8 });
    P.forEach((A, i) => P.slice(i + 1).forEach((B) => { s += L(...A, ...B, { c: C.bleu, w: 1.5 }); }));
    return s + P.map((A) => point(A, C.rouge)).join('') + T(x, 178, texte, { t: 14 });
  };
  const CERCLES = fig('Deux cercles. Sur le premier, 5 points sont joints deux à deux par des cordes : le disque est découpé en 16 régions. Sur le second, 6 points sont joints deux à deux, sans que trois cordes se coupent en un même point : le disque est découpé en 31 régions.',
    cordes(78, [90, 165, 232, 310, 20], '5 points : 16 régions') + cordes(250, [95, 150, 200, 280, 330, 40], '6 points : 31 régions'));

  // Dominos : un domino qui tombe sur le suivant
  const domino = (x, a, c) => {
    const t = a * Math.PI / 180, R = ([u, v]) => [x + 12 + (u - 12) * Math.cos(t) - v * Math.sin(t), 100 + (u - 12) * Math.sin(t) + v * Math.cos(t)];
    return polygone([[0, 0], [12, 0], [12, -70], [0, -70]].map(R), { fond: c, f: 0.35, c, w: 1.8 });
  };
  const DOMINOS = fig('Une file de dominos debout, numérotés 0, 1, 2, 3, puis, plus loin, k et k + 1. Le domino 0 bascule vers le domino 1 : c\'est l\'initialisation. Une flèche va du domino k au domino k + 1 : c\'est l\'hérédité.',
    L(0, 101, 330, 101, { c: C.encre, w: 1.6 }) + domino(20, 24, C.rouge) + [70, 112, 154].map((x) => domino(x, 0, C.bleu)).join('') + [238, 288].map((x) => domino(x, 0, C.bleu)).join('')
    + [[26, '0'], [76, '1'], [118, '2'], [160, '3'], [244, 'k'], [294, 'k + 1']].map(([x, s]) => T(x, 119, s, { t: 14 })).join('') + T(202, 72, '…', { t: 20 })
    + ligne([[245, 22], [256, 11], [284, 11]], { c: C.vert, w: 2 }) + fleche([284, 11], [294, 24], { c: C.vert, w: 2 }) + T(270, 3, 'hérédité', { c: C.vert, t: 14 }) + T(38, 14, 'initialisation', { c: C.rouge, t: 14 }));

  // Somme 1 + 2 + … + n en escalier
  const U = 30;
  const ESCALIER = fig('Escalier de carreaux formé de cinq colonnes. Les quatre premières, en bleu, comptent 1, 2, 3 et 4 carreaux. La cinquième, en orange, compte 5 carreaux.',
    [1, 2, 3, 4, 5].map((n, j) => [...Array(n).keys()].map((i) => rect(j * U, (4 - i) * U, U, U, { fond: n < 5 ? C.bleu : C.orange, f: 0.35, c: n < 5 ? C.bleu : C.orange, w: 1.4 })).join('') + T(j * U + U / 2, 5 * U + 17, n, { t: 14 })).join('')
    + T(-8, 2.4 * U, 'S₄ = 10', { a: 'end', t: 14, c: C.bleu }) + T(5 * U + 8, 2.4 * U, 'on ajoute 5', { a: 'start', t: 14, c: C.orange }));

  const BERNOULLI = repere({
    x: [0, 5], y: [0, 8], pasX: 1, pasY: 1, courbes: [{ f: (x) => 1 + 0.5 * x, c: C.orange, de: 0, a: 5 }],
    plus: ({ X, Y }) => [0, 1, 2, 3, 4, 5].map((n) => L(X(n), Y(1 + 0.5 * n), X(n), Y(1.5 ** n), { c: C.gris, w: 1.5, d: '4 4' }) + point([X(n), Y(1.5 ** n)], C.bleu)).join('') + T(X(3.85), Y(5.9), '1,5ⁿ', { c: C.bleu, a: 'end', h: 1 }) + T(X(4.4), Y(2.35), '1 + 0,5n', { c: C.orange, h: 1 }),
    dit: 'Repère avec n en abscisse, de 0 à 5. Les points d\'ordonnée 1,5 puissance n : 1 ; 1,5 ; 2,25 ; 3,375 ; 5,06 ; 7,59. La droite d\'ordonnée 1 + 0,5n, en orange, passe par les deux premiers points. Les points suivants sont au-dessus de la droite, de plus en plus loin.'
  });

  const PYTHON = '\n\n```python\n' + ['u = 12', 'for n in range(5):', '    print(n, u)', '    u = 2 * u - 7'].join('\n') + '\n```\n\n';

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['TA1'] || {};
  window.MATHS_COURSES['TA1'] = {
    title: 'TA1 : Le raisonnement par récurrence',
    domain: 'Analyse et Raisonnement',
    intro: r`On place des points sur un cercle et on les joint deux à deux. Avec $1$, $2$, $3$, $4$, puis $5$ points, le disque est découpé en $1$, $2$, $4$, $8$, puis $16$ régions. Avec $6$ points, on parie sur $32$ régions… et on en trouve au plus $31$.

Vérifier les premiers cas ne suffit donc pas, et on ne peut pas vérifier tous les entiers.

**La question du chapitre :** comment démontrer, en quelques lignes, une propriété vraie pour une infinité d'entiers ?`,
    prerequis: [
      { id: '2N1', pour: 'multiples, implication, contre-exemple, raisonnement par l\'absurde' },
      { id: '1A5', pour: 'calculer les termes d\'une suite, étudier son sens de variation' },
      { id: '1A6', pour: 'suites géométriques, somme $1 + 2 + \\dots + n$' },
      { id: '1A3', pour: 'trouver le sens de variation d\'une fonction avec sa dérivée' }
    ],
    objectives: [
      'Rédiger une récurrence : initialisation, hérédité, conclusion.',
      'Démontrer une formule de somme ou une formule explicite.',
      'Démontrer une inégalité, dont celle de Bernoulli.',
      'Démontrer une divisibilité.',
      'Encadrer une suite $u_{n+1} = f(u_n)$ et trouver son sens de variation.',
      'Écrire une négation, une réciproque, une contraposée.',
      'Choisir un raisonnement : récurrence, contraposée, absurde, disjonction des cas.'
    ],
    keyPoints: [
      {
        title: '1. Conjecturer n\'est pas démontrer',
        content: r`:::definition
Une **conjecture** est une propriété que des exemples suggèrent, mais qui n'est pas démontrée.
:::

` + CERCLES + r`

Le nombre de régions ne double pas toujours. Le cas de $6$ points est un **contre-exemple** : un seul suffit.

Un programme aide à conjecturer. Soit $u_0 = 12$ et $u_{n+1} = 2u_n - 7$ :` + PYTHON + r`Il affiche $12$, $17$, $27$, $47$ et $87$. On retire $7$ : $5$, $10$, $20$, $40$, $80$. On conjecture $u_n = 5 \times 2^n + 7$, mais cinq rangs testés ne démontrent rien.`
      },
      {
        title: '2. Écrire la propriété P(n)',
        content: r`:::definition
$P(n)$ désigne une **phrase** qui dépend d'un entier $n$. À chaque rang $n$, elle est vraie ou fausse.
:::

Pour écrire $P(k+1)$, on remplace **chaque** $n$ par $(k+1)$, avec les parenthèses.

:::exemple
Si $P(n)$ est « $u_n = n^2 - 3n$ », alors :
• $P(0)$ est « $u_0 = 0$ » ;
• $P(k+1)$ est « $u_{k+1} = (k+1)^2 - 3(k+1)$ ».
:::

:::question Peut-on écrire $P(n) = n^2 - 3n$ ?
Non : un nombre n'est ni vrai ni faux. On écrit $P(n)$ : « $u_n = n^2 - 3n$ ».
:::`
      },
      {
        title: '3. Le principe de récurrence',
        content: r`:::idee
Dans une file de dominos, tous tombent si le premier tombe **et** si chaque domino qui tombe fait tomber le suivant.
:::

` + DOMINOS + r`

:::theoreme Principe de récurrence (admis)
Soit $n_0$ un entier naturel. On suppose que :
• **initialisation** : $P(n_0)$ est vraie ;
• **hérédité** : pour tout entier $k \ge n_0$, si $P(k)$ est vraie, alors $P(k+1)$ l'est aussi.
Alors $P(n)$ est vraie pour tout entier $n \ge n_0$.
:::

Pour démontrer l'hérédité, on prend **un** entier $k \ge n_0$ quelconque et on suppose $P(k)$ vraie : c'est l'**hypothèse de récurrence** (HR). On en déduit $P(k+1)$.

:::contre-exemple Sans initialisation
« $n > n + 1$ » est héréditaire : si $k > k + 1$, on ajoute $1$ et on obtient $k + 1 > k + 2$. Pourtant, elle est toujours fausse.
:::

:::contre-exemple Sans hérédité
« $n \le 3$ » est vraie du rang $0$ au rang $3$, puis fausse : $P(3)$ n'entraîne pas $P(4)$.
:::

:::question Suppose-t-on ce que l'on veut démontrer ?
Non. On veut démontrer $P(n)$ pour **tous** les entiers. On ne la suppose qu'à **un** rang $k$.
:::`
      },
      {
        title: '4. Une première récurrence : 1 + 2 + … + n',
        content: r`On veut démontrer que, pour tout entier $n \ge 1$, la somme $S_n = 1 + 2 + \dots + n$ vaut $\dfrac{n(n+1)}{2}$.

` + ESCALIER + r`

Passer au rang suivant, c'est ajouter **une** colonne : $S_{k+1} = S_k + (k+1)$.

:::exemple Rédaction complète
**Propriété.** Pour $n \ge 1$, $P(n)$ : « $S_n = \dfrac{n(n+1)}{2}$ ».

**Initialisation.** $S_1 = 1$ et $\dfrac{1 \times 2}{2} = 1$ : $P(1)$ est vraie.

**Hérédité.** Soit $k \ge 1$ un entier tel que $S_k = \dfrac{k(k+1)}{2}$ (HR). Alors :
$$\begin{aligned} S_{k+1} &= S_k + (k+1) \\ &= \frac{k(k+1)}{2} + \frac{2(k+1)}{2} \\ &= \frac{(k+1)(k+2)}{2} \end{aligned}$$
Donc $P(k+1)$ est vraie.

**Conclusion.** Par récurrence, $P(n)$ est vraie pour tout entier $n \ge 1$.
:::

:::remarque Notation
$\sum_{k=1}^{n} (3k-1)$ se lit « somme, pour $k$ allant de $1$ à $n$, des $3k - 1$ ». Elle vaut $3\sum_{k=1}^{n} k - n$.
:::`
      },
      {
        title: '5. L\'inégalité de Bernoulli',
        content: r`:::theoreme Inégalité de Bernoulli
Pour tout réel $a > 0$ et tout entier naturel $n$ :
$$(1 + a)^n \ge 1 + na$$
:::

` + BERNOULLI + r`

Ici $a = 0{,}5$ : les points passent au-dessus de la droite et s'en éloignent.

:::demonstration Démonstration du programme
1. **Initialisation.** $(1+a)^0 = 1$ et $1 + 0 \times a = 1$ : vrai au rang $0$.
2. **Hérédité.** Soit $k \in \mathbb{N}$ tel que $(1+a)^k \ge 1 + ka$ (HR).
3. Comme $1 + a > 0$, on multiplie par $1 + a$ sans changer le sens : $(1+a)^{k+1} \ge (1+ka)(1+a)$.
4. On développe : $(1+ka)(1+a) = 1 + (k+1)a + ka^2$.
5. Or $ka^2 \ge 0$, donc $(1+a)^{k+1} \ge 1 + (k+1)a$ : vrai au rang $k+1$.
6. **Conclusion.** L'inégalité est vraie pour tout entier naturel $n$.
:::

:::corollaire
Si $q > 1$, alors $\lim\limits_{n \to +\infty} q^n = +\infty$. En effet, $q = 1 + a$ avec $a > 0$, donc $q^n \ge 1 + na$, qui tend vers $+\infty$ (voir TA2).
:::`
      },
      {
        title: '6. Étudier une suite définie par $u_{n+1} = f(u_n)$',
        content: r`:::idee
Comme $f(u_k) = u_{k+1}$, appliquer $f$ à une inégalité la fait passer au rang suivant.
:::

:::propriete
Si $f$ est **croissante** sur un intervalle qui contient $u_k$ et $u_{k+1}$, l'ordre est conservé :
$$u_k \le u_{k+1} \implies u_{k+1} \le u_{k+2}$$
:::

De même avec $\ge$. Si tous les termes sont dans cet intervalle, l'initialisation décide : si $u_0 \le u_1$, la suite est croissante ; si $u_0 \ge u_1$, elle est décroissante.

:::exemple Une borne héréditaire, une autre non
Soit $u_{n+1} = \dfrac{1}{4}u_n + 6$.
• « $u_n \le 8$ » est héréditaire : si $u_k \le 8$, alors $u_{k+1} \le 2 + 6 = 8$.
• « $u_n \le 4$ » ne l'est pas : si $u_k = 4$, alors $u_{k+1} = 7$.
:::

:::question Et si $f$ est décroissante ?
Elle **inverse** l'ordre : $2 \le u_k \le 5$ donne $f(5) \le u_{k+1} \le f(2)$. On peut encore encadrer, mais la suite n'est en général pas monotone.
:::

:::remarque Pour aller plus loin
Si $u_{n+2}$ dépend de $u_{n+1}$ **et** de $u_n$, $P(n)$ porte sur les deux termes $u_n$ **et** $u_{n+1}$. On initialise avec $u_0$ et $u_1$.
:::`
      },
      {
        title: '7. « Pour tout », « il existe » et leurs négations',
        content: r`:::definition
• « **Pour tout** $x$ de $I$, $P(x)$ » : chaque élément de $I$ convient.
• « **Il existe** $x$ dans $I$ tel que $P(x)$ » : au moins un élément de $I$ convient.
:::

On les note aussi $\forall$ et $\exists$ (symboles non exigibles). « Pour tout » est parfois sous-entendu : « si $n \ge 1$, alors $2^n \ge 2$ ».

| Phrase | Négation |
|---|---|
| Pour tout $x$, $P(x)$ | Il existe $x$ tel que $P(x)$ est fausse |
| Il existe $x$ tel que $P(x)$ | Pour tout $x$, $P(x)$ est fausse |
| $A$ et $B$ | non $A$ ou non $B$ |
| $A$ ou $B$ | non $A$ et non $B$ |
| $x \le 4$ | $x > 4$ |

:::exemple Deux quantificateurs
On échange « pour tout » et « il existe », sans changer l'ordre des lettres, puis on nie la fin.
• Suite majorée : « il existe un réel $M$ tel que, pour tout $n$, $u_n \le M$ ».
• Suite non majorée : « pour tout réel $M$, il existe $n$ tel que $u_n > M$ ».
:::

:::question L'ordre des quantificateurs compte-t-il ?
Oui. « Pour tout réel $x$, il existe un réel $y$ tel que $y > x$ » est vraie : prendre $y = x + 1$. « Il existe un réel $y$ tel que, pour tout réel $x$, $y > x$ » est fausse : aucun réel ne dépasse tous les autres.
:::`
      },
      {
        title: '8. Choisir un autre raisonnement',
        content: r`:::definition
Dans « si $A$, alors $B$ », $A$ est une condition **suffisante** pour $B$, et $B$ une condition **nécessaire** pour $A$.
• Sa **réciproque** est « si $B$, alors $A$ ». Elle peut être fausse.
• Sa **contraposée** est « si non $B$, alors non $A$ ». Elle est **équivalente** à l'implication.
• $A \iff B$ : l'implication et sa réciproque sont vraies.
:::

| On veut démontrer… | On peut penser à… |
|---|---|
| une propriété pour tout entier $n \ge n_0$ | une **récurrence** |
| « si $A$, alors $B$ », avec « non $B$ » plus simple | la **contraposée** |
| une impossibilité | l'**absurde** : supposer le contraire, trouver une contradiction |
| une propriété, selon la parité ou le signe | une **disjonction des cas** |
| qu'un « pour tout » est faux | un **contre-exemple** |

:::exemple Contraposée
Si $3n + 1$ est impair, alors $n$ est pair. En effet, si $n$ est impair, $n = 2k + 1$, donc $3n + 1 = 6k + 4 = 2(3k + 2)$ est pair.
:::

:::exemple Absurde
Soit $x$ un rationnel. Si $y = x + \sqrt{2}$ était rationnel, $\sqrt{2} = y - x$ le serait aussi. C'est faux, donc $y$ est irrationnel.
:::

:::exemple Disjonction des cas
$n(n + 3)$ est toujours pair. Si $n$ est pair, $n$ est un facteur pair. Sinon, $n + 3$ en est un.
:::

:::attention Enchaîner des équivalences
Chaque $\iff$ se lit dans les deux sens. $x = 3$ entraîne $x^2 = 9$, mais la réciproque est fausse : $x$ peut valoir $-3$. Après une simple implication, on vérifie les solutions trouvées.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Rédiger une récurrence pour une somme',
        example: r`Pour $n \ge 1$, on pose $S_n = 2 + 5 + 8 + \dots + (3n - 1)$. Démontrer que $S_n = \dfrac{n(3n+1)}{2}$.`,
        steps: [
          r`**Énoncer la propriété.** Pour $n \ge 1$, $P(n)$ : « $S_n = \dfrac{n(3n+1)}{2}$ ».`,
          r`**Initialiser.** $S_1 = 2$ et $\dfrac{1 \times 4}{2} = 2$ : $P(1)$ est vraie.`,
          r`**Écrire le terme ajouté.** Soit $k \ge 1$ tel que $P(k)$ est vraie. Le terme suivant est $3(k+1) - 1 = 3k + 2$, donc $S_{k+1} = S_k + 3k + 2$.`,
          r`**Utiliser l'hypothèse.** $S_{k+1} = \dfrac{k(3k+1)}{2} + 3k + 2 = \dfrac{3k^2 + 7k + 4}{2}$.`,
          r`**Comparer avec le but.** Au rang $k + 1$, la formule donne $\dfrac{(k+1)(3k+4)}{2} = \dfrac{3k^2 + 7k + 4}{2}$. $P(k+1)$ est vraie.`,
          r`**Conclure.** La formule est vraie pour tout $n \ge 1$.`
        ]
      },
      {
        title: 'Méthode : Démontrer une inégalité par récurrence',
        example: r`À partir de quel rang a-t-on $4^n \ge 12n$ ? Le démontrer.`,
        steps: [
          r`**Chercher le premier rang.** Vrai au rang $0$, mais $4^1 < 12$ et $4^2 = 16 < 24$. Puis $4^3 = 64 \ge 36$. On prend $n_0 = 3$ : l'initialisation est faite.`,
          r`**Écrire le but.** Soit $k \ge 3$ tel que $4^k \ge 12k$ (HR). On veut $4^{k+1} \ge 12k + 12$.`,
          r`**Multiplier l'hypothèse.** $4 > 0$, donc $4^{k+1} \ge 48k$.`,
          r`**Comparer au but.** $48k = 12k + 36k$ et $36k \ge 12$, car $k \ge 3$. Donc $4^{k+1} \ge 12k + 12$.`,
          r`**Conclure.** $4^n \ge 12n$ pour tout entier $n \ge 3$.`
        ]
      },
      {
        title: 'Méthode : Encadrer et étudier les variations d\'une suite récurrente',
        example: r`Soit $u_0 = 0$ et $u_{n+1} = \sqrt{3u_n + 4}$. Démontrer que, pour tout $n$, $0 \le u_n \le u_{n+1} \le 4$.`,
        steps: [
          r`**Étudier la fonction.** $f(x) = \sqrt{3x + 4}$ est croissante sur $[0 ; +\infty[$, car $3x + 4$ y est positif et croissant.`,
          r`**Initialiser.** $u_0 = 0$ et $u_1 = 2$ : on a bien $0 \le u_0 \le u_1 \le 4$.`,
          r`**Appliquer la fonction.** Soit $k$ tel que $0 \le u_k \le u_{k+1} \le 4$ (HR). Comme $f$ est croissante, $f(0) \le f(u_k) \le f(u_{k+1}) \le f(4)$.`,
          r`**Retrouver les bornes.** $f(0) = 2$ et $f(4) = \sqrt{16} = 4$, donc $2 \le u_{k+1} \le u_{k+2} \le 4$. Comme $0 \le 2$, la propriété est vraie au rang $k + 1$.`,
          r`**Conclure.** La suite est croissante et majorée par $4$. Donc elle converge (voir TA2).`
        ]
      },
      {
        title: 'Méthode : Démontrer une divisibilité par récurrence',
        example: r`Démontrer que, pour tout $n \in \mathbb{N}$, $3^{2n} - 1$ est divisible par $8$.`,
        steps: [
          r`**Traduire.** $P(n)$ : « il existe un entier $m$ tel que $3^{2n} - 1 = 8m$ ».`,
          r`**Initialiser.** $3^0 - 1 = 0 = 8 \times 0$ : $P(0)$ est vraie.`,
          r`**Isoler la puissance.** Soit $k$ tel que $3^{2k} - 1 = 8m$, avec $m$ entier (HR). Alors $3^{2k} = 8m + 1$.`,
          r`**Remplacer.** $2(k+1) = 2k + 2$, donc $3^{2(k+1)} = 9 \times 3^{2k} = 9(8m + 1) = 72m + 9$.`,
          r`**Mettre en facteur.** $3^{2(k+1)} - 1 = 72m + 8 = 8(9m + 1)$, et $9m + 1$ est un entier : $P(k+1)$ est vraie.`,
          r`**Conclure.** $8$ divise $3^{2n} - 1$ pour tout $n$.`,
          r`**Exploiter.** $3^{2n} = 8m + 1$ a pour reste $1$ dans la division par $8$. Donc $3^{21} = 3 \times 3^{20}$ a pour reste $3$.`
        ]
      },
      {
        title: 'Méthode : Conjecturer une formule explicite, puis la démontrer',
        example: r`Soit $u_0 = 12$ et $u_{n+1} = 2u_n - 7$. Exprimer $u_n$ en fonction de $n$.`,
        steps: [
          r`**Calculer les premiers termes.** $12$ ; $17$ ; $27$ ; $47$. Les écarts sont $5$, $10$, $20$.`,
          r`**Reconnaître une forme.** Écarts multipliés par $2$ : $u_n = \alpha \times 2^n + \gamma$. Si les écarts augmentaient toujours du même nombre $r$, on chercherait $\dfrac{r}{2}n^2 + \beta n + \gamma$. Avec des fractions, on observe les dénominateurs.`,
          r`**Trouver les nombres.** $\alpha + \gamma = 12$ et $2\alpha + \gamma = 17$, donc $\alpha = 5$ et $\gamma = 7$. On conjecture $u_n = 5 \times 2^n + 7$.`,
          r`**Initialiser.** $5 \times 2^0 + 7 = 12 = u_0$.`,
          r`**Démontrer l'hérédité.** Si $u_k = 5 \times 2^k + 7$, alors $u_{k+1} = 2(5 \times 2^k + 7) - 7 = 5 \times 2^{k+1} + 7$.`,
          r`**Conclure.** $u_n = 5 \times 2^n + 7$ pour tout $n \in \mathbb{N}$.`
        ]
      }
    ],
    traps: [
      r`« Supposons que, pour tout $k$, $P(k)$ est vraie » : on suppose tout ce que l'on veut démontrer. Écrire « soit $k$ un entier tel que… ».`,
      r`Oublier l'initialisation : une propriété toujours fausse peut être héréditaire.`,
      r`Initialiser au mauvais rang : si l'énoncé dit « pour tout $n \ge 2$ », on commence à $n = 2$.`,
      r`Partir de $P(k+1)$ pour arriver à une égalité vraie : on utilise ce qu'il faut démontrer. Partir de l'hypothèse de récurrence.`,
      r`Oublier les parenthèses au rang suivant : $3(k+1) - 1 = 3k + 2$, et non $3k + 1 - 1$.`,
      r`Multiplier une inégalité par un nombre négatif sans changer son sens.`,
      r`Croire que le contraire de « tous » est « aucun » : c'est « au moins un ne… pas ».`
    ],
    recap: [
      r`**Initialisation** : $P(n_0)$ est vraie, au premier rang de l'énoncé.`,
      r`**Hérédité** : soit **un** entier $k \ge n_0$ tel que $P(k)$ est vraie ; on démontre $P(k+1)$.`,
      r`**Conclusion** : $P(n)$ est vraie pour tout entier $n \ge n_0$.`,
      r`Somme : $S_{k+1} = S_k$ + le terme suivant.`,
      r`**Bernoulli** : pour $a > 0$ et $n \in \mathbb{N}$, $(1+a)^n \ge 1 + na$.`,
      r`Si $u_{n+1} = f(u_n)$ avec $f$ croissante, l'ordre de $u_0$ et $u_1$ donne le sens de variation.`,
      r`« Si $A$, alors $B$ » équivaut à sa contraposée « si non $B$, alors non $A$ », pas à sa réciproque.`
    ],
    flashcards: avant.flashcards
  };
})();
