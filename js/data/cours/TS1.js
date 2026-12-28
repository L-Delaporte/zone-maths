/**
 * Cours TS1 : épreuves indépendantes, schéma de Bernoulli, loi binomiale. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, rect, T, L } = window.MathsGenerators.atelierFigures;

  /** Nom d'une issue ; « !S » : échec, S surmonté d'une barre */
  const issue = (x, y, s, o) => T(x, y, 'S', o) + (s[0] === '!' ? L(x - 5, y - 13, x + 5, y - 13, { w: 1.6, c: o.c }) : '');

  // Arbre d'un schéma de Bernoulli à trois épreuves, p = 0,3
  const Y = [(i) => 54 + 124 * i, (i) => 23 + 62 * i, (i) => 8 + 31 * i];
  const NOM = (i) => (i % 2 ? '!S' : 'S'), P = (i) => (i % 2 ? '0,7' : '0,3');
  const ARBRE = fig('Arbre de trois épreuves. À chaque épreuve, la branche S porte 0,3 et la branche S barre porte 0,7. Les huit chemins ont, de haut en bas : 3, 2, 2, 1, 2, 1, 1 et 0 succès. Un chemin a 3 succès, trois chemins ont 2 succès, trois chemins ont 1 succès, un chemin n\'en a aucun.',
    [0, 1].map((i) => L(0, 116, 56, Y[0](i), { w: 1.5 }) + issue(69, Y[0](i) + 5, NOM(i), { t: 15, g: 700 }) + T(18, i ? 160 : 78, P(i), { t: 13, c: C.gris })).join('')
    + [0, 1, 2, 3].map((i) => L(82, Y[0](i >> 1), 138, Y[1](i), { w: 1.5 }) + issue(151, Y[1](i) + 5, NOM(i), { t: 15, g: 700 }) + T(106, (Y[0](i >> 1) + Y[1](i)) / 2 + (i % 2 ? 18 : -8), P(i), { t: 13, c: C.gris })).join('')
    + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
      const s = [i >> 2, i >> 1, i].filter((k) => k % 2 === 0).length, deux = s === 2;
      return L(164, Y[1](i >> 1), 212, Y[2](i), { w: 1.5 }) + issue(225, Y[2](i) + 5, NOM(i), { t: 15, g: 700 }) + T(246, Y[2](i) + 5, `${s} succès`, { t: 14, a: 'start', g: deux ? 700 : 400, c: deux ? C.bleu : C.encre });
    }).join(''));

  // Loi binomiale B(10 ; 0,35)
  const choix = (n, k) => { let c = 1; for (let i = 1; i <= k; i++) c = c * (n - i + 1) / i; return c; };
  const LOI = Array.from({ length: 11 }, (_, k) => choix(10, k) * 0.35 ** k * 0.65 ** (10 - k));
  const batons = (dit, couleur, plus = '') => fig(dit,
    [0, 0.1, 0.2].map((y) => L(0, -y * 520, 297, -y * 520, { c: C.gris, w: y ? 0.5 : 1.8 }) + T(-6, -y * 520 + 5, String(y).replace('.', ','), { t: 13, a: 'end' })).join('')
    + LOI.map((v, k) => (v < 0.001 ? '' : rect(27 * k + 9.5, -v * 520, 8, v * 520, { fond: couleur(k), f: 1, c: couleur(k), w: 0.5 })) + T(27 * k + 13.5, 18, k, { t: 14 })).join('') + plus);
  const FORME = batons('Diagramme en bâtons de la loi binomiale de paramètres 10 et 0,35. Valeurs k de 0 à 10. Hauteurs : 0,013 ; 0,072 ; 0,176 ; 0,252 ; 0,238 ; 0,154 ; 0,069 ; 0,021 ; 0,004, puis presque 0. Les bâtons montent de 0 à 3, puis descendent. Une ligne en pointillés marque l\'espérance 3,5.',
    () => C.bleu, L(108, 0, 108, -146, { c: C.rouge, w: 2, d: '5 4' }) + T(114, -140, 'E(X) = 3,5', { t: 14, g: 700, c: C.rouge, a: 'start' }));
  const CUMUL = batons('Le même diagramme en bâtons, partagé en deux. Les bâtons de 0 à 3 ont pour total environ 0,514 : c\'est la probabilité que X soit inférieur ou égal à 3. Les bâtons de 4 à 10 ont pour total environ 0,486 : c\'est la probabilité que X soit supérieur ou égal à 4.',
    (k) => (k < 4 ? C.bleu : C.orange), L(108, 24, 108, -146, { c: C.gris, w: 1.5, d: '5 4' }) + T(50, -146, 'X ≤ 3 : 0,514', { t: 14, g: 700, c: C.bleu }) + T(172, -146, 'X ≥ 4 : 0,486', { t: 14, g: 700, c: C.orange }));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['TS1'] || {};
  window.MATHS_COURSES['TS1'] = {
    title: 'TS1 : Épreuves répétées, schéma de Bernoulli et loi binomiale',
    domain: 'Probabilités et Statistiques',
    intro: r`Une salle de spectacle a $100$ places. En moyenne, sur dix personnes qui ont réservé, une ne vient pas. La salle accepte donc $106$ réservations. Risque-t-elle souvent de refuser du monde ?

**La question du chapitre :** quand on répète $n$ fois la même épreuve, quelle est la probabilité d'obtenir $k$ succès ?`,
    prerequis: [
      { id: '1S1', pour: 'arbre pondéré, événements indépendants, événement contraire' },
      { id: '1S2', pour: 'loi, espérance et écart type d\'une variable aléatoire' },
      { id: 'TA5', pour: 'résoudre une inéquation où l\'inconnue est en exposant' }
    ],
    objectives: [
      'Calculer la probabilité d\'une issue dans une succession d\'épreuves indépendantes.',
      'Reconnaître un schéma de Bernoulli et justifier une loi binomiale.',
      'Calculer et utiliser les coefficients binomiaux.',
      'Démontrer et utiliser l\'expression de $P(X = k)$.',
      'Calculer et interpréter l\'espérance, la variance et l\'écart type.',
      'Traduire « au moins », « au plus », puis lire la bonne valeur sur la calculatrice.',
      'Résoudre un problème de seuil, d\'intervalle ou d\'optimisation.'
    ],
    keyPoints: [
      {
        title: '1. Enchaîner des épreuves indépendantes',
        content: r`:::definition
Des épreuves sont **indépendantes** quand le résultat de l'une ne change pas les probabilités des autres. Une issue de la succession est une liste $(x_1 ; x_2 ; \dots ; x_n)$ : c'est un élément d'un produit cartésien, ou un chemin d'un arbre.
:::

:::propriete Règle du produit
La probabilité de l'issue $(x_1 ; \dots ; x_n)$ est le **produit** des probabilités de $x_1$, …, $x_n$.
:::

:::exemple Deux épreuves différentes
On lance une pièce équilibrée, puis un dé équilibré :
$$P\big((\text{Pile} ; 6)\big) = \frac{1}{2} \times \frac{1}{6} = \frac{1}{12}$$
Pour un événement formé de plusieurs chemins, on **additionne** leurs probabilités.
:::

:::attention L'indépendance ne se devine pas
Elle vient de l'énoncé, ou d'un tirage **avec remise**. Sinon, à partir du deuxième niveau, les branches portent des probabilités **conditionnelles** (chapitre 1S1). On multiplie encore, puis on additionne les chemins (probabilités totales).
:::`
      },
      {
        title: '2. Du succès au schéma de Bernoulli',
        content: r`:::definition
• Une **épreuve de Bernoulli** de paramètre $p$ a deux issues : le succès $S$, de probabilité $p$, et l'échec $\overline{S}$, de probabilité $1 - p$.
• Un **schéma de Bernoulli** de paramètres $n$ et $p$ est la répétition de $n$ épreuves de Bernoulli **identiques et indépendantes**.
:::

Avec $1$ pour un succès et $0$ pour un échec, l'univers est $\{0 ; 1\}^n$. La variable qui vaut $1$ ou $0$ suit la **loi de Bernoulli** de paramètre $p$.

:::exemple Que choisir comme succès ?
On lance un dé $8$ fois et on compte les $6$. Le succès est « obtenir $6$ », l'échec « ne pas obtenir $6$ » : $n = 8$ et $p = \dfrac{1}{6}$. Pour compter les autres résultats, on échange les rôles : $n = 8$ et $p' = 1 - p = \dfrac{5}{6}$.
:::

:::question On tire $3$ cartes d'un jeu, sans les remettre. Est-ce un schéma de Bernoulli ?
Non : après chaque tirage, le jeu a changé. Les épreuves ne sont pas indépendantes. Si l'on prélève peu d'objets dans une très grande production, le changement est négligeable : on **assimile** le prélèvement à un tirage avec remise.
:::`
      },
      {
        title: '3. Compter les chemins : les coefficients binomiaux',
        content: r`Voici l'arbre d'un schéma avec $n = 3$ et $p = 0{,}3$.

` + ARBRE + r`

Trois chemins mènent à **exactement $2$ succès**.

:::definition
Le coefficient binomial $\binom{n}{k}$, lu « $k$ parmi $n$ », est le nombre de chemins qui ont exactement $k$ succès dans un schéma de $n$ épreuves. C'est aussi le nombre de parties à $k$ éléments d'un ensemble à $n$ éléments.
:::

:::propriete
Avec $n! = 1 \times 2 \times \dots \times n$ et $0! = 1$ :
$$\binom{n}{k} = \frac{n!}{k!\,(n-k)!}$$
• $\binom{n}{0} = \binom{n}{n} = 1$ et $\binom{n}{1} = n$.
• Symétrie : $\binom{n}{k} = \binom{n}{n-k}$.
• Relation de Pascal, si $k < n$ : $\binom{n}{k} + \binom{n}{k+1} = \binom{n+1}{k+1}$.
:::

:::exemple Le triangle de Pascal
Chaque nombre est la somme de celui du dessus et de son voisin de gauche.

| $n$ | $k=0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| $2$ | $1$ | $2$ | $1$ | | |
| $3$ | $1$ | $3$ | $3$ | $1$ | |
| $4$ | $1$ | $4$ | $6$ | $4$ | $1$ |

$\binom{4}{2} = 3 + 3 = 6$. Par le calcul : $\dfrac{4 \times 3}{2 \times 1} = 6$.
:::`
      },
      {
        title: '4. La loi binomiale',
        content: r`:::theoreme
Soit $X$ le **nombre de succès** d'un schéma de Bernoulli de paramètres $n$ et $p$. On dit que $X$ suit la **loi binomiale** $\mathcal{B}(n ; p)$, ce qu'on note $X \sim \mathcal{B}(n ; p)$. Pour tout entier $k$ de $0$ à $n$ :
$$P(X = k) = \binom{n}{k}\, p^k (1-p)^{n-k}$$
:::

En mots : (nombre de chemins) × (probabilité d'un chemin).

:::exemple
Sur l'arbre précédent, avec $n = 3$ et $p = 0{,}3$ :
$$P(X = 2) = 3 \times 0{,}3^2 \times 0{,}7 = 0{,}189$$
Cas limites : $P(X = 3) = 0{,}3^3$ et $P(X = 0) = 0{,}7^3$, car un seul chemin convient.
:::

:::demonstration
1. Une issue avec $k$ succès contient $k$ fois $S$ et $n - k$ fois $\overline{S}$.
2. Par indépendance, sa probabilité est le produit $p^k(1-p)^{n-k}$. C'est la même pour toutes ces issues.
3. Une telle issue est déterminée par les $k$ rangs des succès parmi $n$ : il y en a $\binom{n}{k}$ (chapitre TS3).
4. Ces issues sont deux à deux incompatibles : on additionne $\binom{n}{k}$ fois la même probabilité.
:::

:::question Pourquoi $0{,}3^2 \times 0{,}7$ ne suffit-il pas pour $P(X = 2)$ ?
C'est la probabilité d'**un seul** chemin, par exemple $S\,S\,\overline{S}$. Il y en a trois.
:::`
      },
      {
        title: '5. Espérance, variance, écart type',
        content: r`Un message publicitaire est ouvert avec la probabilité $0{,}35$. On l'envoie à $10$ personnes, qui agissent indépendamment. Le nombre $X$ d'ouvertures suit $\mathcal{B}(10 ; 0{,}35)$.

` + FORME + r`

Les bâtons les plus hauts sont proches de l'espérance.

:::propriete
Si $X$ suit $\mathcal{B}(n ; p)$ :
$$\begin{gathered} E(X) = np \qquad V(X) = np(1-p) \\ \sigma(X) = \sqrt{np(1-p)} \end{gathered}$$
:::

:::exemple
Ici, $E(X) = 10 \times 0{,}35 = 3{,}5$ et $V(X) = 3{,}5 \times 0{,}65 = 2{,}275$, donc $\sigma(X) \approx 1{,}51$.
:::

:::remarque D'où viennent ces formules ?
$X = X_1 + \dots + X_n$, où $X_i$ vaut $1$ si l'épreuve $i$ est un succès, $0$ sinon. Chaque $X_i$ a pour espérance $p$ et pour variance $p(1-p)$. On additionne (chapitre TS2).
:::

:::question $X$ peut-il valoir $3{,}5$ ?
Non, $X$ est un entier. Sur un grand nombre d'envois à $10$ personnes, on compte **en moyenne** $3{,}5$ ouvertures par envoi.
:::`
      },
      {
        title: '6. Au moins, au plus : quelle valeur lire ?',
        content: r`La calculatrice a deux fonctions pour la loi binomiale :
• « binomFdp » ou « Bpd » donne $P(X = k)$ ;
• « binomFRép » ou « Bcd » donne la probabilité **cumulée** $P(X \le k)$, c'est-à-dire $P(X = 0) + \dots + P(X = k)$.

Tout s'écrit donc avec des $P(X \le \dots)$.

| Énoncé | Événement | Calcul |
|---|---|---|
| au plus $4$ | $X \le 4$ | $P(X \le 4)$ |
| moins de $4$ | $X < 4$ | $P(X \le 3)$ |
| au moins $4$ | $X \ge 4$ | $1 - P(X \le 3)$ |
| plus de $4$ | $X > 4$ | $1 - P(X \le 4)$ |
| de $4$ à $7$ | $4 \le X \le 7$ | $P(X \le 7) - P(X \le 3)$ |

` + CUMUL + r`

La calculatrice donne $P(X \le 3) \approx 0{,}514$, donc $P(X \ge 4) \approx 1 - 0{,}514 = 0{,}486$.

:::question Pourquoi $1 - P(X \le 4)$ est-il faux pour « au moins $4$ » ?
Ce calcul retire aussi le bâton $4$, qui convient.
:::`
      },
      {
        title: '7. Obtenir au moins un succès',
        content: r`:::propriete
Le contraire de « au moins un succès » est « aucun succès » :
$$P(X \ge 1) = 1 - P(X = 0) = 1 - (1-p)^n$$
:::

:::exemple
Un jeu fait gagner une fois sur $20$. On joue $20$ fois, de façon indépendante : $P(X \ge 1) = 1 - 0{,}95^{20} \approx 0{,}64$.
:::

:::question Une chance sur $20$, vingt essais : est-on sûr de gagner ?
Non. On gagne **en moyenne** une fois, mais dans environ $36\,\%$ des cas, on ne gagne jamais.
:::`
      },
      {
        title: '8. Chercher un seuil, un intervalle, un maximum',
        content: r`:::idee
La fonction $k \mapsto P(X \le k)$ est croissante. On fait défiler ses valeurs et on repère le **premier** entier qui franchit le seuil.
:::

:::exemple La salle de spectacle
Le nombre $X$ de personnes présentes suit $\mathcal{B}(106 ; 0{,}9)$, si elles viennent indépendamment. La calculatrice donne $P(X \le 100) \approx 0{,}960$. Donc $P(X > 100) \approx 0{,}040$ : la salle refuse du monde environ $4$ soirs sur $100$.
:::

:::exemple Pour quelle valeur de $p$ a-t-on le plus de chances d'obtenir exactement un succès en $4$ épreuves ?
On étudie $f(p) = 4p(1-p)^3$ sur $[0 ; 1]$ :
$$\begin{aligned} f'(p) &= 4(1-p)^3 - 12p(1-p)^2 \\ &= 4(1-p)^2(1 - 4p) \end{aligned}$$
$f'$ est positive avant $\dfrac{1}{4}$, négative après : le maximum est atteint pour $p = \dfrac{1}{4}$.
:::`
      },
      {
        title: '9. Simuler et programmer en Python',
        content: r`~~~python
from math import comb
from random import random
~~~

comb(n, k) renvoie $\binom{n}{k}$.

~~~python
def binom(n, p, k):
    q = 1 - p
    c = comb(n, k)
    return c * p**k * q**(n - k)

def cumul(n, p, k):
    s = 0
    for i in range(k + 1):
        s = s + binom(n, p, i)
    return s
~~~

**Surréservation.** On cherche le plus petit entier $k$ tel que $P(X > k) \le a$.

~~~python
def seuil(n, p, a):
    k = 0
    while 1 - cumul(n, p, k) > a:
        k = k + 1
    return k
~~~

seuil(106, 0.9, 0.05) renvoie $100$, le nombre de places de la salle.

**Planche de Galton.** Une bille tombe sur $n$ rangées de clous. À chaque clou, elle part à droite avec la probabilité $\dfrac{1}{2}$. Son nombre de passages à droite suit $\mathcal{B}\left(n ; \frac{1}{2}\right)$.

~~~python
def galton(n, billes):
    cases = [0] * (n + 1)
    for b in range(billes):
        d = 0
        for i in range(n):
            if random() < 0.5:
                d = d + 1
        cases[d] = cases[d] + 1
    return cases
~~~

Avec beaucoup de billes, la **fréquence** de la case $k$, cases[k] / billes, est proche de $P(X = k)$ (loi des grands nombres, chapitre TS2).`.replace(/~~~/g, String.fromCharCode(96).repeat(3))
      }
    ],
    methods: [
      {
        title: 'Méthode : Justifier une loi binomiale, puis calculer $P(X = k)$',
        example: r`Une archère touche le centre de la cible avec la probabilité $0{,}35$. Elle tire $8$ flèches, de façon indépendante. Quelle est la probabilité qu'elle touche le centre exactement $3$ fois ?`,
        steps: [
          r`**Décrire l'épreuve.** Un tir a deux issues. Succès : « toucher le centre », avec $p = 0{,}35$.`,
          r`**Citer la répétition.** On répète cette épreuve $n = 8$ fois, de façon identique et indépendante.`,
          r`**Conclure sur la loi.** $X$ compte les succès, donc $X$ suit $\mathcal{B}(8 ; 0{,}35)$.`,
          r`**Calculer.** $P(X = 3) = \binom{8}{3} \times 0{,}35^3 \times 0{,}65^5$, avec $\binom{8}{3} = 56$. On trouve $P(X = 3) \approx 0{,}279$.`,
          r`**Contrôler.** Les exposants $3$ et $5$ ont pour somme $n = 8$.`
        ]
      },
      {
        title: 'Méthode : Calculer $P(X \\ge 1)$ et $P(a \\le X \\le b)$',
        example: r`$X$ suit $\mathcal{B}(30 ; 0{,}15)$. Calculer $P(X \ge 1)$ et $P(3 \le X \le 6)$.`,
        steps: [
          r`**Passer au contraire pour « au moins un ».** $P(X \ge 1) = 1 - 0{,}85^{30} \approx 0{,}992$.`,
          r`**Écrire l'encadrement avec deux cumuls.** $P(3 \le X \le 6) = P(X \le 6) - P(X \le 2)$ : on retire $0$, $1$ et $2$, mais on garde $3$.`,
          r`**Lire la calculatrice.** $P(X \le 6) \approx 0{,}8474$ et $P(X \le 2) \approx 0{,}1514$.`,
          r`**Conclure.** $P(3 \le X \le 6) \approx 0{,}696$.`
        ]
      },
      {
        title: 'Méthode : Déterminer un nombre d\'épreuves',
        example: r`À chaque essai, indépendant des autres, on réussit avec la probabilité $0{,}08$. Combien d'essais faut-il au minimum pour que $P(X \ge 1) \ge 0{,}9$ ?`,
        steps: [
          r`**Écrire l'inéquation.** $1 - 0{,}92^n \ge 0{,}9$ équivaut à $0{,}92^n \le 0{,}1$.`,
          r`**Appliquer $\ln$.** $n\ln(0{,}92) \le \ln(0{,}1)$. Or $\ln(0{,}92) < 0$ : on divise en **changeant le sens**.
$$n \ge \frac{\ln(0{,}1)}{\ln(0{,}92)} \approx 27{,}6$$`,
          r`**Conclure par un entier.** Il faut au moins $28$ essais.`,
          r`**Contrôler.** $0{,}92^{27} \approx 0{,}105$ et $0{,}92^{28} \approx 0{,}097$. Pour un nombre **maximal** d'essais, on obtient $n \le \dots$ et on prend l'entier juste **en dessous**.`
        ]
      },
      {
        title: 'Méthode : Déterminer un seuil ou un intervalle $[a ; b]$',
        example: r`$X$ suit $\mathcal{B}(30 ; 0{,}25)$. Trouver le plus petit $b$ tel que $P(X \le b) \ge 0{,}95$, puis un intervalle de probabilité au moins $0{,}95$, en laissant au plus $0{,}025$ de chaque côté.`,
        steps: [
          r`**Faire défiler $P(X \le k)$.** On note les valeurs autour des seuils.

| $k$ | $2$ | $3$ | $11$ | $12$ |
|---|---|---|---|---|
| $P(X \le k)$ | $0{,}011$ | $0{,}037$ | $0{,}949$ | $0{,}978$ |`,
          r`**Lire le seuil.** $P(X \le 11) < 0{,}95 \le P(X \le 12)$, donc $b = 12$.`,
          r`**Chercher les bornes de l'intervalle.** $a$ est le premier entier tel que $P(X \le a) > 0{,}025$ : $a = 3$. $b$ est le premier tel que $P(X \le b) \ge 0{,}975$ : $b = 12$.`,
          r`**Justifier et contrôler.** $P(X < 3)$ et $P(X > 12)$ ne dépassent pas $0{,}025$. On vérifie : $P(3 \le X \le 12) = P(X \le 12) - P(X \le 2) \approx 0{,}968$.`
        ]
      },
      {
        title: 'Méthode : Retrouver $n$ et $p$',
        example: r`$X$ suit $\mathcal{B}(n ; p)$, avec $E(X) = 18$ et $V(X) = 13{,}5$. Déterminer $n$ et $p$.`,
        steps: [
          r`**Diviser $V(X)$ par $E(X)$.** $\dfrac{np(1-p)}{np} = 1 - p$, donc $1 - p = \dfrac{13{,}5}{18} = 0{,}75$ et $p = 0{,}25$.`,
          r`**Utiliser $np = 18$.** $n = \dfrac{18}{0{,}25} = 72$.`,
          r`**Contrôler.** $72 \times 0{,}25 \times 0{,}75 = 13{,}5$. Si l'on connaît $n$ et $P(X = 0)$, on résout $(1-p)^n = P(X = 0)$ : $1 - p$ est une racine $n$-ième.`
        ]
      }
    ],
    traps: [
      r`Pas de loi binomiale sans épreuves **identiques et indépendantes** : un tirage sans remise dans une petite urne n'en donne pas.`,
      r`« Au moins un » ($X \ge 1$) n'est pas « exactement un » ($X = 1$).`,
      r`$P(X < 5) = P(X \le 4)$, et non $P(X \le 5)$ : $X$ ne prend que des valeurs entières.`,
      r`$\binom{n}{k}$ n'est ni $\dfrac{n}{k}$, ni $n \times k$ : $\binom{4}{2} = 6$.`
    ],
    recap: [
      r`Épreuves indépendantes : on **multiplie** le long d'un chemin, on **additionne** les chemins.`,
      r`Justifier $\mathcal{B}(n ; p)$ : deux issues, $n$ répétitions **identiques et indépendantes**, $X$ compte les succès.`,
      r`$P(X = k) = \binom{n}{k}\, p^k (1-p)^{n-k}$`,
      r`$E(X) = np$, $V(X) = np(1-p)$, $\sigma(X) = \sqrt{np(1-p)}$`,
      r`$P(X \ge 1) = 1 - (1-p)^n$`,
      r`$P(X \ge k) = 1 - P(X \le k - 1)$`,
      r`$P(a \le X \le b) = P(X \le b) - P(X \le a - 1)$`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
