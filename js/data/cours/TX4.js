/**
 * Cours TX4 : PGCD, théorèmes de Bézout et de Gauss, nombres premiers, chiffrement RSA. Format : README, « Cours ». Contenu original.
 * Textes en String.raw : une seule barre oblique inverse dans les formules ; le signe ~ y remplace l'accent grave qui entoure le code.
 */
(function () {
  const r = (...a) => String.raw(...a).replace(/~/g, '`');
  const { C, fig, rect, fleche, repere, T } = window.MathsGenerators.atelierFigures;

  // Points à coordonnées entières de la droite 2x + 3y = 7
  const POINTS = repere({
    x: [-5, 6], y: [-4, 6], courbes: [{ f: (x) => (7 - 2 * x) / 3, c: C.gris }],
    points: [[-4, 5, ''], [-1, 3, ''], [2, 1, ''], [5, -1, '']], vecteurs: [[[-1, 3], [2, 1], ''], [[2, 1], [5, -1], '']],
    dit: 'Droite d\'équation 2x + 3y = 7 dans un repère. Quatre points à coordonnées entières y sont marqués : (−4 ; 5), (−1 ; 3), (2 ; 1) et (5 ; −1). Une flèche va de (−1 ; 3) à (2 ; 1), une autre de (2 ; 1) à (5 ; −1) : chaque fois 3 vers la droite et 2 vers le bas.'
  });

  // Chiffrement RSA avec n = 33, e = 3, d = 7
  const bloc = (x, titre, l, c) => rect(x, 0, 112, 132, { fond: c, f: 0.1, c, w: 1.6 }) + T(x + 56, 22, titre, { t: 15, g: 700, c }) + l.map((s, i) => T(x + 56, 50 + 24 * i, s, { t: 14 })).join('');
  const RSA = fig('Schéma en deux cadres. À droite, le destinataire garde secret d = 7. Une flèche va du destinataire à l\'émetteur : la clé publique (33 ; 3). À gauche, l\'émetteur a le message m = 4 et calcule le reste de 4 puissance 3 divisé par 33, soit 31. Une flèche va de l\'émetteur au destinataire : le message chiffré c = 31. Le destinataire calcule le reste de 31 puissance 7 et retrouve 4.',
    bloc(0, 'Émetteur', ['message : 4', 'il calcule 4³', 'reste : 31'], C.bleu) + bloc(218, 'Destinataire', ['secret : d = 7', 'il calcule 31⁷', 'reste : 4'], C.vert)
    + fleche([212, 38], [118, 38], { c: C.vert, w: 2 }) + T(165, 28, '(33 ; 3)', { t: 14, c: C.vert }) + T(165, 56, 'clé publique', { t: 13 })
    + fleche([118, 98], [212, 98], { c: C.rouge, w: 2 }) + T(165, 88, '31', { t: 15, g: 700, c: C.rouge }) + T(165, 116, 'chiffré', { t: 13 }));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['TX4'] || {};
  window.MATHS_COURSES['TX4'] = {
    title: 'TX4 : Théorèmes de Bézout et de Gauss, nombres premiers et chiffrement RSA',
    domain: 'Mathématiques Expertes',
    intro: r`On remplit une cuve avec deux seaux, de $5$ L et de $8$ L, toujours pleins. On verse deux fois le grand, puis on retire trois fois le petit : il reste $16 - 15 = 1$ L. Avec des seaux de $6$ L et de $9$ L, on n'obtient jamais $1$ L.

**La question du chapitre :** quels nombres peut-on écrire sous la forme $au + bv$ avec $u$ et $v$ entiers ?`,
    prerequis: [
      { id: 'TX3', pour: 'divisibilité, division euclidienne, congruences, inverse modulo $n$' },
      { id: '4N2', pour: 'reconnaître un nombre premier, décomposer un petit entier' },
      { id: '1S3', pour: 'boucles, fonctions et listes en Python' }
    ],
    objectives: [
      'Calculer un PGCD et un couple de Bézout avec l\'algorithme d\'Euclide.',
      'Prouver que deux entiers sont premiers entre eux.',
      'Utiliser le théorème de Gauss en vérifiant sa condition.',
      'Résoudre dans $\\mathbb{Z}^2$ une équation $ax + by = c$.',
      'Tester si un entier est premier, le décomposer, compter ses diviseurs.',
      'Utiliser le petit théorème de Fermat.',
      'Chiffrer et déchiffrer avec RSA, sur de petits nombres.'
    ],
    keyPoints: [
      {
        title: '1. Calculer un PGCD : l\'algorithme d\'Euclide',
        content: r`:::definition PGCD
Le **PGCD** de deux entiers $a$ et $b$ non tous deux nuls est leur plus grand diviseur commun. S'il vaut $1$, $a$ et $b$ sont **premiers entre eux**.
:::

:::propriete
• Si $a = bq + r$, alors $\text{PGCD}(a ; b) = \text{PGCD}(b ; r)$.
• Les diviseurs communs à $a$ et $b$ sont exactement les diviseurs de leur PGCD.
:::

L'**algorithme d'Euclide** répète la division avec le diviseur et le reste. Le PGCD est le **dernier reste non nul**.

:::exemple PGCD de 156 et 66
$156 = 66 \times 2 + 24$
$66 = 24 \times 2 + 18$
$24 = 18 \times 1 + 6$
$18 = 6 \times 3 + 0$

Donc $\text{PGCD}(156 ; 66) = 6$. Les diviseurs communs positifs sont $1$, $2$, $3$ et $6$.
:::

~~~python
def pgcd(a, b):
    while b != 0:
        a, b = b, a % b
    return a
~~~

:::question Deux nombres premiers entre eux sont-ils toujours des nombres premiers ?
Non. $8$ et $15$ ne sont pas premiers, mais leur seul diviseur commun positif est $1$ : ils sont premiers **entre eux**.
:::`
      },
      {
        title: '2. Écrire le PGCD sous la forme au + bv',
        content: r`:::theoreme
Il existe des entiers relatifs $u$ et $v$ tels que
$$au + bv = \text{PGCD}(a ; b)$$
:::

L'algorithme d'Euclide **étendu** les calcule : chaque reste $r$ est écrit sous la forme $r = au + bv$.

:::exemple Tableau pour a = 43 et b = 12
| reste $r$ | quotient $q$ | $u$ | $v$ |
|---|---|---|---|
| $43$ | | $1$ | $0$ |
| $12$ | $3$ | $0$ | $1$ |
| $7$ | $1$ | $1$ | $-3$ |
| $5$ | $1$ | $-1$ | $4$ |
| $2$ | $2$ | $2$ | $-7$ |
| $1$ | | $-5$ | $18$ |

$q$ est le quotient du reste du dessus par celui de la ligne. Puis, dans **chaque** colonne :
**nouvelle ligne = ligne du dessus − $q$ × ligne actuelle**.

Pour la ligne du $7$ : $43 - 3 \times 12 = 7$, $1 - 3 \times 0 = 1$ et $0 - 3 \times 1 = -3$.

La dernière ligne se lit $43 \times (-5) + 12 \times 18 = 1$.
:::

:::demonstration Pourquoi u et v existent
1. L'ensemble $E$ des entiers **strictement positifs** de la forme $au + bv$ contient $a^2 + b^2$. Soit $d = au_0 + bv_0$ le plus petit.
2. On divise $a$ par $d$ : $a = dq + r$ avec $0 \le r < d$. Alors $r = a - dq$ est aussi de la forme $au + bv$.
3. Si $r > 0$, il est dans $E$ et plus petit que $d$ : impossible. Donc $r = 0$ et $d$ divise $a$. De même, $d$ divise $b$.
4. Tout diviseur commun à $a$ et $b$ divise $au_0 + bv_0 = d$. Donc $d$ est le plus grand : $d = \text{PGCD}(a ; b)$.
:::

~~~python
def bezout(a, b):
    u, v, s, t = 1, 0, 0, 1
    while b != 0:
        q = a // b
        a, b = b, a - q * b
        u, s = s, u - q * s
        v, t = t, v - q * t
    return a, u, v
~~~`
      },
      {
        title: '3. Le théorème de Bézout',
        content: r`:::theoreme Théorème de Bézout
$a$ et $b$ sont premiers entre eux **si et seulement s'il** existe des entiers $u$ et $v$ tels que $au + bv = 1$.
:::

:::demonstration
Si $\text{PGCD}(a ; b) = 1$, la partie 2 donne $u$ et $v$. Réciproquement, si $au + bv = 1$, tout diviseur commun positif de $a$ et $b$ divise $1$ : le PGCD vaut $1$.
:::

:::corollaire Inverse modulo n
$a$ a un inverse modulo $n$ si et seulement si $\text{PGCD}(a ; n) = 1$. En effet, $au \equiv 1 \pmod{n}$ signifie $au + nv = 1$ avec $v$ entier.
:::

:::exemple
Le tableau de la partie 2 donne $12 \times 18 = 1 + 43 \times 5$. Donc $18$ est un inverse de $12$ modulo $43$.
:::

:::question On sait que 5a − 3b = 4. Le PGCD de a et b vaut-il 4 ?
Pas forcément. Il **divise** $4$ : avec $a = b = 2$, il vaut $2$. Seule une combinaison égale à $1$ donne le PGCD.
:::`
      },
      {
        title: '4. Le théorème de Gauss',
        content: r`:::theoreme Théorème de Gauss
Si $a$ divise $bc$ **et** si $a$ et $b$ sont premiers entre eux, alors $a$ divise $c$.
:::

:::demonstration
1. D'après le théorème de Bézout, il existe des entiers $u$ et $v$ tels que $au + bv = 1$.
2. On multiplie par $c$ : $acu + bcv = c$.
3. $a$ divise $acu$. Il divise aussi $bcv$, car il divise $bc$.
4. Donc $a$ divise leur somme, c'est-à-dire $c$.
:::

:::contre-exemple Sans la condition
$10$ divise $4 \times 15 = 60$, mais ne divise ni $4$ ni $15$.
:::

:::exemple Quand 12 divise-t-il 18n ?
On divise d'abord par $\text{PGCD}(12 ; 18) = 6$ : la condition devient « $2$ divise $3n$ ». Comme $2$ et $3$ sont premiers entre eux, cela équivaut à « $2$ divise $n$ ».
:::

:::corollaire
• Si $a$ et $b$ divisent $n$ **et** sont premiers entre eux, alors $ab$ divise $n$.
• Si un nombre premier $p$ divise $ab$, alors $p$ divise $a$ ou $p$ divise $b$.
:::

Pour le premier point : $n = ak$ et $b$ divise $ak$. D'après Gauss, $b$ divise $k$, donc $ab$ divise $n$.

Un multiple de $8$ et de $15$ est donc divisible par $120$. Mais $30$ est divisible par $6$ et par $10$, pas par $60$.`
      },
      {
        title: '5. Résoudre ax + by = c dans les entiers',
        content: r`:::propriete Existence
L'équation $ax + by = c$ a des solutions entières si et seulement si $\text{PGCD}(a ; b)$ divise $c$.
:::

$6x + 9y = 20$ n'en a aucune : $6x + 9y$ est toujours un multiple de $3$. Si le PGCD $d$ divise $c$, on part de $au + bv = d$ et on multiplie par $c \div d$.

:::theoreme Toutes les solutions
Si $a$ et $b$ sont non nuls et premiers entre eux, et si $(x_0 ; y_0)$ est une solution, alors les solutions sont les couples $(x_0 + bk ; y_0 - ak)$, avec $k \in \mathbb{Z}$.
:::

:::exemple L'équation 2x + 3y = 7
$(2 ; 1)$ est une solution. Les solutions sont donc les couples $(2 + 3k ; 1 - 2k)$, $k \in \mathbb{Z}$.
:::

Ce sont les points à coordonnées entières de la droite d'équation $2x + 3y = 7$ :

` + POINTS + r`

D'un point au suivant, $2x$ gagne $6$ et $3y$ perd $6$.

On prouve avec Gauss qu'il n'y en a pas d'autres (voir la méthode).

Si le PGCD n'est pas $1$, on divise d'abord l'équation par lui.`
      },
      {
        title: '6. Les nombres premiers',
        content: r`:::definition
Un entier $p \ge 2$ est **premier** s'il a exactement deux diviseurs positifs : $1$ et $p$. Donc $1$ n'est pas premier.
:::

:::propriete Test
Si $n \ge 2$ n'est divisible par aucun nombre premier $p$ tel que $p^2 \le n$, alors $n$ est premier.
:::

En effet, si $n = ab$ avec $2 \le a \le b$, alors $a^2 \le n$. Pour $n = 113$, on teste $2$, $3$, $5$ et $7$, car $11^2 > 113$ : il est premier.

:::theoreme
Il existe une infinité de nombres premiers.
:::

:::demonstration
1. **Lemme** : tout entier $N \ge 2$ a un diviseur premier. En effet, soit $p$ son plus petit diviseur à partir de $2$. Un diviseur de $p$ strictement compris entre $1$ et $p$ diviserait aussi $N$ : impossible.
2. On suppose qu'il n'y a qu'un nombre fini de nombres premiers $p_1, \dots, p_k$. On pose $N = p_1 \times \dots \times p_k + 1$.
3. D'après le lemme, l'un des $p_i$ divise $N$. Il divise aussi le produit $p_1 \times \dots \times p_k$.
4. Il divise donc leur différence, $1$ : impossible, car $p_i \ge 2$.
:::

Le **crible d'Ératosthène** donne tous les nombres premiers jusqu'à $n$. On garde $2$ et on raye ses autres multiples. On recommence avec $3$, puis avec chaque nombre non rayé :

~~~python
def crible(n):
    premier = [True] * (n + 1)
    p = 2
    while p * p <= n:
        if premier[p]:
            m = p * p
            while m <= n:
                premier[m] = False
                m = m + p
        p = p + 1
    return [k for k in range(2, n + 1)
            if premier[k]]
~~~`
      },
      {
        title: '7. Décomposer en facteurs premiers',
        content: r`:::theoreme
Tout entier $n \ge 2$ s'écrit comme un produit de nombres premiers, d'une seule façon à l'ordre près (admis).
:::

:::exemple Tout lire sur 1400
On divise par $2$ tant que possible, puis par $3$… : $1400 = 2^3 \times 5^2 \times 7$.

• **Diviseurs** : ils s'écrivent $2^i \times 5^j \times 7^k$, avec $4$ choix pour $i$ ($0$ à $3$), $3$ pour $j$, $2$ pour $k$. Il y en a $4 \times 3 \times 2 = 24$.
• **Carré** : un entier est un carré quand tous ses exposants sont pairs. Ici, il manque un $2$ et un $7$ : $1400 \times 14 = 19\,600 = 140^2$.
• **Factorielle** : $10!$ contient $3^4$ : un $3$ dans $3$ et dans $6$, deux dans $9$.
• **PGCD** : on prend les facteurs communs, avec le **plus petit** exposant. Avec $60 = 2^2 \times 3 \times 5$ : $\text{PGCD}(1400 ; 60) = 2^2 \times 5 = 20$.
:::

~~~python
def decomposition(n):
    facteurs = []
    p = 2
    while n > 1:
        while n % p == 0:
            facteurs.append(p)
            n = n // p
        p = p + 1
    return facteurs
~~~

:::remarque Pour aller plus loin : le PPCM
Le **PPCM** est le plus petit multiple commun strictement positif. Il prend tous les facteurs, avec le **plus grand** exposant : $\text{PPCM}(40 ; 60) = 2^3 \times 3 \times 5 = 120$. Les multiples communs sont les multiples du PPCM.
:::`
      },
      {
        title: '8. Le petit théorème de Fermat',
        content: r`:::theoreme Petit théorème de Fermat
Si $p$ est **premier** et ne divise pas $a$, alors $a^{p-1} \equiv 1 \pmod{p}$.

Pour **tout** entier $a$, on a donc $a^p \equiv a \pmod{p}$.
:::

:::exemple Reste de la division de 3⁵⁰ par 17
$17$ est premier et ne divise pas $3$, donc $3^{16} \equiv 1 \pmod{17}$. Or $50 = 16 \times 3 + 2$, donc
$$3^{50} = (3^{16})^3 \times 3^2 \equiv 9 \pmod{17}$$
:::

:::demonstration Pour aller plus loin : une preuve
1. Les restes de $a, 2a, \dots, (p-1)a$ modulo $p$ sont non nuls et deux à deux distincts : si $p$ divise $ka$ ou $(k - k')a$, il divise $k$ ou $k - k'$ (Gauss), impossible entre $1$ et $p - 1$.
2. Ce sont donc $1, 2, \dots, p - 1$, dans le désordre. En multipliant tout : $(p-1)! \, a^{p-1} \equiv (p-1)! \pmod{p}$.
3. $p$ est premier avec $(p-1)!$ : d'après Gauss, $p$ divise $a^{p-1} - 1$.
:::`
      },
      {
        title: '9. Le chiffrement RSA',
        content: r`:::idee
Chacun peut chiffrer avec la clé **publique**. Seul le destinataire déchiffre, avec sa clé **privée**.
:::

:::methode Fabriquer les clés, puis s'en servir
1. Choisir deux nombres premiers distincts $p$ et $q$ : ils restent secrets. Calculer $n = pq$.
2. Choisir $e$ premier avec $(p - 1)(q - 1)$. La clé publique est $(n ; e)$.
3. La clé privée $d$ est un inverse positif de $e$ modulo $(p - 1)(q - 1)$.
4. Chiffrer un entier $m$ ($0 \le m < n$) : $c$ est le reste de $m^e$ divisé par $n$.
5. Déchiffrer : $m$ est le reste de $c^d$ divisé par $n$ (admis).
:::

:::exemple Avec p = 3 et q = 11
$n = 33$ et $(p - 1)(q - 1) = 20$. On prend $e = 3$. Alors $d = 7$, car $3 \times 7 = 21 = 20 + 1$.
• On chiffre $m = 4$ : $4^3 = 64 = 33 + 31$, donc $c = 31$.
• On déchiffre : $31 \equiv -2$ et $(-2)^7 = -128 = 33 \times (-4) + 4$. On retrouve $4$.
:::

` + RSA + r`

Pour trouver $d$, un espion doit en pratique factoriser $n$ : c'est **hors de portée** quand $p$ et $q$ ont des centaines de chiffres.`
      }
    ],
    methods: [
      {
        title: 'Méthode : Trouver une solution particulière avec l\'algorithme d\'Euclide',
        example: 'Trouver un couple d\'entiers $(u ; v)$ tel que $37u + 13v = 1$.',
        steps: [
          r`**Diviser.** $37 = 13 \times 2 + 11$, puis $13 = 11 \times 1 + 2$, puis $11 = 2 \times 5 + 1$. Le PGCD est $1$.`,
          r`**Remonter.** $1 = 11 - 5 \times 2$. On remplace $2$ par $13 - 11$ : $1 = 11 - 5 \times (13 - 11) = 6 \times 11 - 5 \times 13$.`,
          r`**Continuer.** $11 = 37 - 2 \times 13$, donc $1 = 6 \times 37 - 12 \times 13 - 5 \times 13 = 6 \times 37 - 17 \times 13$.`,
          r`**Contrôler.** $37 \times 6 + 13 \times (-17) = 222 - 221 = 1$. Le couple $(6 ; -17)$ convient. Pour $37x + 13y = c$, on multiplie $6$ et $-17$ par $c$.`
        ]
      },
      {
        title: 'Méthode : Résoudre une équation diophantienne $ax + by = c$',
        example: r`Un spectacle a rapporté $211$ €, avec des places à $8$ € et à $13$ €. Résoudre $(E) : 8x + 13y = 211$ dans $\mathbb{Z}^2$, puis trouver les ventes possibles.`,
        steps: [
          r`**Trouver une solution.** Par essais, ou avec Euclide : $8 \times 2 + 13 \times 15 = 211$. Donc $(2 ; 15)$ convient.`,
          r`**Soustraire.** Si $(x ; y)$ est solution, alors $8(x - 2) = 13(15 - y)$.`,
          r`**Appliquer Gauss.** $13$ divise $8(x - 2)$ et il est premier avec $8$, donc $13$ divise $x - 2$ : $x = 2 + 13k$. En reportant, $15 - y = 8k$, soit $y = 15 - 8k$.`,
          r`**Vérifier la réciproque.** $8(2 + 13k) + 13(15 - 8k) = 211$ pour tout $k \in \mathbb{Z}$. Les solutions sont les couples $(2 + 13k ; 15 - 8k)$.`,
          r`**Revenir au problème.** Il faut $x \ge 0$ et $y \ge 0$, donc $k = 0$ ou $k = 1$. Deux ventes sont possibles : $(2 ; 15)$ et $(15 ; 7)$.`
        ]
      },
      {
        title: 'Méthode : Démontrer que deux entiers sont premiers entre eux (Bézout)',
        example: 'Démontrer que, pour tout entier naturel $n$, $2n + 1$ et $3n + 2$ sont premiers entre eux.',
        steps: [
          r`**Éliminer $n$.** $2(3n + 2) - 3(2n + 1) = 6n + 4 - 6n - 3 = 1$.`,
          r`**Conclure avec Bézout.** Une combinaison des deux nombres vaut $1$ : ils sont premiers entre eux.`,
          r`**Si la combinaison ne vaut pas $1$.** Pour $n + 1$ et $2n + 9$ : $2n + 9 - 2(n + 1) = 7$. Le PGCD divise $7$ : il vaut $1$ ou $7$. Pour $n = 6$, il vaut $\text{PGCD}(7 ; 21) = 7$.`
        ]
      },
      {
        title: 'Méthode : Tester si un entier est premier',
        example: 'Les nombres $371$ et $373$ sont-ils premiers ?',
        steps: [
          r`**Chercher où s'arrêter.** $19^2 = 361$ et $23^2 = 529$ : on teste les nombres premiers $2, 3, 5, 7, 11, 13, 17, 19$.`,
          r`**Tester dans l'ordre.** $371$ n'est divisible ni par $2$, ni par $3$, ni par $5$, mais $371 = 7 \times 53$ : il n'est **pas premier**.`,
          r`**Aller jusqu'au bout.** $373$ n'est divisible ni par $2$, ni par $3$, ni par $5$. Divisé par $7, 11, 13, 17, 19$, il a pour restes $2, 10, 9, 16, 12$. Il est premier.`
        ]
      },
      {
        title: 'Méthode : Utiliser le petit théorème de Fermat',
        example: 'Démontrer que, pour tout entier $n$, $n^5$ et $n$ ont le même chiffre des unités, c\'est-à-dire que $10$ divise $n^5 - n$.',
        steps: [
          r`**Diviser par $5$.** $5$ est premier : d'après le petit théorème de Fermat, $n^5 \equiv n \pmod{5}$.`,
          r`**Diviser par $2$.** $n^5$ et $n$ ont la même parité, donc $n^5 - n$ est pair.`,
          r`**Conclure avec Gauss.** $2$ et $5$ divisent $n^5 - n$ et sont premiers entre eux, donc $10$ aussi.`
        ]
      }
    ],
    traps: [
      r`**Utiliser Gauss sans sa condition.** $10$ divise $4 \times 15$ sans diviser $4$ ni $15$.`,
      r`**S'arrêter à une solution de $ax + by = c$.** S'il y en a une, il y en a une infinité.`,
      r`**Appliquer Fermat à un nombre non premier.** $2^8 = 256 = 9 \times 28 + 4$ : le reste modulo $9$ est $4$, pas $1$.`
    ],
    recap: [
      r`**PGCD** : dernier reste non nul de l'algorithme d'Euclide.`,
      r`**Bézout** : $a$ et $b$ sont premiers entre eux si et seulement si $au + bv = 1$, avec $u$ et $v$ entiers.`,
      r`**Gauss** : si $a$ divise $bc$ et si $a$ est premier avec $b$, alors $a$ divise $c$.`,
      r`$ax + by = c$ a des solutions entières si et seulement si $\text{PGCD}(a ; b)$ divise $c$.`,
      r`**Fermat** : si $p$ est premier et ne divise pas $a$, alors $a^{p-1} \equiv 1 \pmod{p}$.`,
      r`**RSA** : $c \equiv m^e$ et $m \equiv c^d \pmod{n}$, avec $n = pq$ et $ed \equiv 1 \pmod{(p-1)(q-1)}$.`
    ],
    flashcards: avant.flashcards
  };
})();
