/**
 * Cours 1S3 : listes, suites, seuils et simulations en Python. Format : README, « Cours ». Contenu original.
 * Un exemple suivi : l'épargne de Zoé (50 €, puis 10 € de plus chaque mois).
 * Textes en String.raw : une seule barre oblique inverse dans les formules ; le signe ~ y remplace l'accent grave qui entoure le code.
 */
(function () {
  const r = (...a) => String.raw(...a).replace(/~/g, '`');
  const { C, fig, rect, ligne, point, T, L } = window.MathsGenerators.atelierFigures;

  // Une liste, ses indices et la place qui n'existe pas
  const CASES = fig('Cinq cases côte à côte contiennent 50, 60, 70, 80 et 90. Sous les cases, les indices 0, 1, 2, 3 et 4. Plus bas, les indices négatifs −5, −4, −3, −2 et −1. Une sixième case, en pointillés, est vide : son indice 5 est hors de la liste.',
    [50, 60, 70, 80, 90].map((v, i) => rect(54 * i, 0, 54, 40, { fond: C.bleu, f: 0.14, w: 1.6 }) + T(54 * i + 27, 26, v, { t: 17, g: 700 }) + T(54 * i + 27, 60, i, { t: 15, g: 700, c: C.bleu }) + T(54 * i + 27, 82, `−${5 - i}`, { t: 14, c: C.orange })).join('')
    + rect(274, 0, 50, 40, { d: '5 4', w: 1.5, c: C.rouge }) + T(299, 60, '5', { t: 15, g: 700, c: C.rouge }) + T(299, 82, 'dehors', { t: 13, c: C.rouge }));

  // Seuil : 80 mg, multiplié par 0,7 chaque heure ; premier terme sous 15 au rang 5
  const X = (n) => 34 + 38 * n, Y = (v) => 170 - 2 * v, U = (n) => 80 * 0.7 ** n;
  const SEUIL = fig('Nuage des termes de la suite, de n = 0 à n = 7. Une droite horizontale en pointillés marque le seuil 15. Les points de rang 0 à 4 sont au-dessus : 80 ; 56 ; 39,2 ; environ 27 et 19. Le point de rang 5, environ 13, est le premier sous la droite.',
    L(34, 0, 34, 170, { w: 1.5 }) + L(34, 170, 312, 170, { w: 1.5 }) + [15, 40, 60, 80].map((v) => L(30, Y(v), 38, Y(v), { w: 1.3 }) + T(26, Y(v) + 5, v, { t: 13, a: 'end', c: v === 15 ? C.rouge : C.encre })).join('')
    + L(34, Y(15), 312, Y(15), { c: C.rouge, w: 1.8, d: '6 4' }) + T(275, Y(15) - 8, 'seuil 15', { t: 13, c: C.rouge })
    + [...Array(8).keys()].map((n) => T(X(n), 188, n, { t: 13, g: n === 5 ? 700 : 400, c: n === 5 ? C.vert : C.encre }) + (n === 5 ? L(X(5), Y(U(5)), X(5), 170, { c: C.vert, w: 1.5, d: '3 3' }) : '') + point([X(n), Y(U(n))], n < 5 ? C.bleu : C.vert)).join('')
    + T(120, 40, 'la boucle continue', { t: 14, a: 'start', c: C.bleu }) + T(170, 207, 'rang n', { t: 13 }));

  // Monte-Carlo sous la parabole : 150 points, tirages fixés
  const P = []; let g = 2027; const alea = () => { g = (g * 16807) % 2147483647; return g / 2147483647; };
  for (let k = 0; k < 150; k++) { const x = alea(); P.push([x, alea()]); }
  const SOUS = P.filter(([x, y]) => y <= x * x).length, E = 190, m = ([x, y]) => [E * x, E - E * y];
  const MONTE = fig(`Carré de côté 1 et parabole y = x², du coin en bas à gauche au coin en haut à droite. On y a placé 150 points au hasard : ${SOUS} points pleins sont sous la parabole, les autres sont des ronds vides.`,
    rect(0, 0, E, E, { w: 1.6 }) + ligne([...Array(21).keys()].map((k) => m([k / 20, (k / 20) ** 2])), { c: C.rouge, w: 2.4 })
    + P.map((p) => { const [x, y] = m(p), d = p[1] <= p[0] ** 2; return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6" fill="${d ? C.bleu : 'none'}" stroke="${d ? C.bleu : C.gris}" stroke-width="1.2"/>`; }).join('')
    + T(-10, E + 16, '0', { t: 13 }) + T(E, E + 18, '1', { t: 13 }) + T(-10, 6, '1', { t: 13 }));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['1S3'] || {};
  window.MATHS_COURSES['1S3'] = {
    title: '1S3 : Algorithmique et programmation en Python : listes, suites, seuils et simulations',
    domain: 'Algorithmique et Programmation',
    intro: r`Zoé veut s'offrir un vélo à $500$ €. Elle met de côté $50$ € le premier mois, puis chaque mois $10$ € de plus que le mois précédent. Au bout de combien de mois pourra-t-elle l'acheter ?

**La question du chapitre :** comment ranger beaucoup de nombres dans une seule variable, et laisser l'ordinateur calculer, additionner, chercher un seuil ou imiter le hasard ?`,
    prerequis: [
      { id: '2S4', pour: 'variables, boucles for et while, fonctions' },
      { id: '1A5', pour: 'suite explicite, relation de récurrence' },
      { id: '2S3', pour: 'simuler une expérience, fréquence' },
      { id: '1S2', pour: 'espérance d\'un gain' }
    ],
    objectives: [
      'Construire une liste (en extension, par ajouts, en compréhension), la modifier, la parcourir.',
      'Calculer les termes d\'une suite, leur liste et leur somme.',
      'Programmer la recherche d\'un seuil et interpréter le résultat.',
      'Simuler une expérience aléatoire et interpréter la fréquence ou la moyenne obtenue.',
      'Traduire en Python un algorithme écrit avec le symbole $\\leftarrow$.'
    ],
    keyPoints: [
      {
        title: '1. Une liste : des valeurs et leurs indices',
        content: r`:::definition
Une **liste** est une suite ordonnée de valeurs, écrite entre crochets. La place d'une valeur s'appelle son **indice**. Le premier indice est $0$.
:::

Voici les cinq premiers versements de Zoé : ~V = [50, 60, 70, 80, 90]~.

` + CASES + r`

Les indices négatifs, de $-5$ à $-1$, se comptent depuis la fin.

| On écrit | On obtient |
|:---|:---|
| ~V[0]~ | $50$, le premier élément |
| ~V[2]~ | $70$, le **troisième** élément |
| ~V[-1]~ | $90$, le dernier élément |
| ~len(V)~ | $5$, le nombre d'éléments |
| ~sum(V)~ | $350$, la somme |
| ~max(V)~, ~min(V)~ | $90$ et $50$ |

:::attention La liste s'arrête à l'indice $4$
Une liste de $n$ éléments a pour indices $0$, $1$, …, $n - 1$. Ici, ~V[5]~ arrête le programme avec un message d'erreur : ~list index out of range~.
:::

:::question Une liste L a 12 éléments. Que donne L[12] ?
Une erreur. Le dernier élément est ~L[11]~, qu'on écrit aussi ~L[len(L) - 1]~ ou ~L[-1]~.
:::`
      },
      {
        title: '2. Modifier une liste',
        content: r`Chaque ligne du tableau repart de ~L = [9, 4, 9]~.

| Instruction | Effet, et valeur de ~L~ |
|:---|:---|
| ~L.append(7)~ | ajoute $7$ à la fin : ~[9, 4, 9, 7]~ |
| ~L[0] = 2~ | remplace ~L[0]~ : ~[2, 4, 9]~ |
| ~L.pop()~ | retire le dernier : ~[9, 4]~ |
| ~del L[1]~ | supprime ~L[1]~ : ~[9, 9]~ |
| ~L.remove(9)~ | supprime le premier $9$ : ~[4, 9]~ |

~L.pop()~ renvoie aussi la valeur retirée.

:::question Après del L[0], que devient l'élément d'indice 1 ?
Il prend l'indice $0$ : tous les éléments reculent d'une place.
:::`
      },
      {
        title: '3. Construire une liste',
        content: r`:::methode Trois façons de faire
• **En extension** : on écrit tous les éléments.
• **Par ajouts** : on part de la liste vide ~[]~ et on ajoute avec ~append~ dans une boucle.
• **En compréhension** : on décrit les éléments en une ligne.
:::

Ces deux programmes construisent la même liste :

~~~python
V = []
for k in range(5):
    V.append(50 + 10 * k)
~~~

~~~python
V = [50 + 10 * k for k in range(5)]
~~~

En maths, c'est l'ensemble des nombres $50 + 10k$, pour $k$ entier de $0$ à $4$.

:::propriete Les valeurs données par range
~range(n)~ donne $0$, $1$, …, $n - 1$. ~range(a, b)~ donne les entiers de $a$ à $b - 1$ : la borne de droite est **exclue**, et il y a $b - a$ valeurs.
:::

:::exemple Filtrer avec une condition
~~~python
M = [k for k in range(1, 30)
     if k % 8 == 0]
~~~
~k % 8~ est le reste de la division de $k$ par $8$. On garde les multiples de $8$ : ~[8, 16, 24]~. Et ~len(M)~ les compte : il y en a $3$.
:::

:::attention
~L[k] = x~ remplace un élément qui existe déjà. Dans une liste vide, c'est une erreur : il faut ~append~.
:::`
      },
      {
        title: '4. Parcourir une liste',
        content: r`:::idee
On parcourt par **élément** si seules les valeurs comptent, par **indice** s'il faut la position ou un voisin.
:::

On relève six températures.

~~~python
T = [12, 15, 14, 17, 19, 16]
chauds = 0
for t in T:
    if t >= 15:
        chauds = chauds + 1
~~~

~t~ prend les valeurs $12$, $15$, $14$… Le **compteur** ~chauds~ finit à $4$.

~~~python
hausses = 0
for i in range(len(T) - 1):
    if T[i + 1] > T[i]:
        hausses = hausses + 1
~~~

L'indice ~i~ va de $0$ à $4$. On compare chaque jour au suivant : il y a $3$ hausses.

:::question Pourquoi len(T) - 1, et non len(T) ?
Pour $i = 5$, le programme chercherait ~T[6]~, qui n'existe pas.
:::

:::exemple Les lettres d'un texte
Un texte se parcourt comme une liste, et ~count~ compte une valeur.
~~~python
def frequence(lettre, texte):
    n = texte.count(lettre)
    return n / len(texte)
~~~
~frequence("e", "elle rentre")~ renvoie la valeur décimale de $\dfrac{4}{11}$ : l'espace compte dans la longueur. Dans un long texte, en français ou en anglais, le « e » domine.
:::`
      },
      {
        title: '5. Les termes d\'une suite',
        content: r`:::methode Deux cas
• **Formule explicite** : une fonction donne directement $u_n$.
• **Récurrence** : une variable ~u~ contient $u_0$, puis la boucle passe d'un terme au suivant.
:::

:::exemple Avec $u_0 = 1$ et $u_{n+1} = 3u_n + 2$
~~~python
def termes(n):
    u = 1
    L = [u]
    for k in range(n):
        u = 3 * u + 2
        L.append(u)
    return L
~~~
On suit ~termes(3)~ dans un **tableau d'exécution** :

| ~k~ | ~u~ | ~L~ |
|:-:|:-:|:---|
| départ | $1$ | ~[1]~ |
| $0$ | $5$ | ~[1, 5]~ |
| $1$ | $17$ | ~[1, 5, 17]~ |
| $2$ | $53$ | ~[1, 5, 17, 53]~ |

La liste a $4$ termes, de $u_0$ à $u_3$.
:::

:::propriete
En partant de $u_0$, il faut $n$ tours pour obtenir $u_n$ : ~range(n)~.
:::

:::remarque Le langage naturel
« $u \leftarrow 3 \times u + 2$ » se lit « $u$ **prend la valeur** $3 \times u + 2$ ». En Python : ~u = 3 * u + 2~. Le signe ~==~, lui, **teste** une égalité.
« Pour $k$ allant de $1$ à $n$ » devient ~for k in range(1, n + 1):~, et « Tant que » devient ~while~.
:::

:::question Et si $u_{n+1} = u_n + n$ ?
On écrit ~u = u + k~ : ~k~ vaut $0$ au premier tour, puis $1$, $2$…
:::`
      },
      {
        title: '6. Additionner des termes',
        content: r`:::definition Accumulateur
Un **accumulateur** est une variable qui part de $0$ et à laquelle on ajoute un terme à chaque tour.
:::

:::exemple Les sept premiers versements de Zoé
~~~python
s = 0
u = 50
for k in range(7):
    s = s + u
    u = u + 10
print(s)
~~~
~s~ vaut $50$, puis $110$, $180$, $260$, $350$, $450$ et enfin $560$. Le programme affiche $u_0 + u_1 + \dots + u_6$.
:::

:::attention L'ordre des deux lignes compte
Si ~u = u + 10~ passe en premier, le versement de $50$ € n'est jamais ajouté : on obtient $60 + 70 + \dots + 120 = 630$.
:::

:::question De $u_0$ à $u_n$, combien de termes ?
$n + 1$, car on compte aussi $u_0$. On écrit donc ~range(n + 1)~.
:::

:::exemple Découper en fonctions
~~~python
def versement(k):
    return 50 + 10 * k

def total(n):
    s = 0
    for k in range(n):
        s = s + versement(k)
    return s
~~~
Pour une autre épargne, on ne change que ~versement~.
:::`
      },
      {
        title: '7. Chercher un seuil',
        content: r`:::idee
Le nombre de tours est inconnu : on utilise ~while~. La boucle continue **tant que** le but n'est pas atteint.
:::

Le corps élimine chaque heure $30\,\%$ d'un médicament. La dose de départ est $80$ mg. Quand passe-t-on à $15$ mg ou moins ?

~~~python
u = 80
n = 0
while u > 15:
    u = 0.7 * u
    n = n + 1
print(n)
~~~

` + SEUIL + r`

Au rang $4$, il reste environ $19$ mg : ~u > 15~ est vraie, on fait un tour de plus. Au rang $5$, environ $13$ mg : la boucle s'arrête. Le programme affiche $5$.

:::propriete Ce que donne la boucle
Après chaque tour, ~u~ contient $u_n$. À la sortie, ~n~ est le **premier** rang où la condition du ~while~ est fausse.
:::

:::attention Un seuil jamais atteint
Avec $u_{n+1} = 0{,}5u_n + 6$ et $u_0 = 4$, les termes $4$ ; $8$ ; $10$ ; $11$ ; $11{,}5$… restent sous $12$. La boucle ~while u < 13:~ ne s'arrête **jamais** : c'est une boucle infinie. On vérifie d'abord que le seuil sera franchi.
:::

:::question Pour Zoé, faut-il écrire while s < 500 ou while s >= 500 ?
~while s < 500:~, car elle continue tant que l'argent manque. Le total passe de $450$ € à $560$ € au septième mois : elle achète le vélo au bout de $7$ mois.
:::`
      },
      {
        title: '8. Trois calculs célèbres',
        content: r`:::exemple La factorielle
$n!$ (« factorielle $n$ ») est le produit $1 \times 2 \times \dots \times n$. On accumule un **produit**, en partant de $1$.
~~~python
def factorielle(n):
    p = 1
    for k in range(1, n + 1):
        p = p * k
    return p
~~~
~factorielle(6)~ renvoie $720$.
:::

:::exemple La suite de Fibonacci
Chaque terme est la somme des deux précédents.
~~~python
F = [1, 1]
for k in range(6):
    F.append(F[-1] + F[-2])
~~~
On obtient ~[1, 1, 2, 3, 5, 8, 13, 21]~.
:::

:::exemple La suite de Syracuse
Un terme pair est divisé par $2$ ; un terme impair est multiplié par $3$, puis augmenté de $1$.
~~~python
def syracuse(a):
    L = [a]
    while a != 1:
        if a % 2 == 0:
            a = a // 2
        else:
            a = 3 * a + 1
        L.append(a)
    return L
~~~
~syracuse(6)~ renvoie ~[6, 3, 10, 5, 16, 8, 4, 2, 1]~. ~//~ donne un quotient entier.
:::

:::question Cette boucle s'arrête-t-elle toujours ?
Personne n'a su le démontrer. C'est une **conjecture**.
:::`
      },
      {
        title: '9. Imiter le hasard',
        content: r`:::definition Deux fonctions du module random
• ~random()~ renvoie un nombre au hasard dans $[0 ; 1[$. La condition ~random() < p~ est vraie avec la probabilité $p$.
• ~randint(a, b)~ renvoie un entier au hasard entre $a$ et $b$, **bornes incluses**.
:::

:::exemple Obtenir au moins un 6 avec deux dés
~~~python
from random import randint

def essai():
    a = randint(1, 6)
    b = randint(1, 6)
    if a == 6 or b == 6:
        return 1
    return 0

def frequence(N):
    c = 0
    for i in range(N):
        c = c + essai()
    return c / N
~~~
$11$ couples sur $36$ conviennent. Pour $N$ grand, ~frequence(N)~ est proche de $\dfrac{11}{36} \approx 0{,}306$ : c'est la **loi des grands nombres** (2S3).
:::

De même, la **moyenne** d'un grand nombre de gains simulés est proche de l'**espérance** du gain.

:::question Deux exécutions donnent 0,31 puis 0,298. Y a-t-il une erreur ?
Non : la fréquence **fluctue** autour de la probabilité, d'autant moins que $N$ est grand.
:::

:::exemple Estimer une aire : la méthode de Monte-Carlo
On place des points au hasard dans un carré d'aire $1$. La proportion de points sous la courbe est proche de l'aire sous la courbe. Dans un rectangle, on multiplie cette proportion par son aire.

` + MONTE + r`

Sur $150$ points tirés avec ~x = random()~ et ~y = random()~, $${SOUS}$ vérifient ~y <= x ** 2~ : l'estimation est $\dfrac{${SOUS}}{150} \approx ${(SOUS / 150).toFixed(2).replace('.', '{,}')}$. L'aire exacte est $\dfrac{1}{3}$ (admis).
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Prévoir le contenu d\'une liste',
        example: r`Que contient ~L = [2 * k + 1 for k in range(3, 8)]~ ? Que vaut ~L[2]~ ?`,
        steps: [
          r`**Écrire les valeurs de k.** ~range(3, 8)~ donne $3$, $4$, $5$, $6$, $7$ : la borne $8$ est exclue.`,
          r`**Calculer les éléments.** On calcule $2k + 1$ pour chacune : ~L = [7, 9, 11, 13, 15]~.`,
          r`**Compter les indices à partir de 0.** ~L[2]~ est le **troisième** élément : $11$ (obtenu pour $k = 5$, et non $k = 2$).`,
          r`**Contrôler.** La liste a $8 - 3 = 5$ éléments, donc ~len(L)~ vaut $5$ et le dernier indice est $4$.`
        ]
      },
      {
        title: 'Méthode : Calculer une somme de termes',
        example: r`Écrire un programme qui calcule $S = 3 + 7 + 11 + \dots + 79$.`,
        steps: [
          r`**Reconnaître la suite.** On ajoute $4$ chaque fois : $u_k = 3 + 4k$.`,
          r`**Compter les termes.** $3 + 4k = 79$ donne $k = 19$ : il y a $20$ termes, de $k = 0$ à $k = 19$.`,
          r`**Écrire l'accumulateur.**
~~~python
s = 0
for k in range(20):
    s = s + 3 + 4 * k
print(s)
~~~`,
          r`**Contrôler.** Le programme affiche $820$, et $20 \times \dfrac{3 + 79}{2} = 820$.`
        ]
      },
      {
        title: 'Méthode : Programmer un algorithme de seuil',
        example: r`Une population de $2\,000$ individus diminue de $5\,\%$ par an. Au bout de combien d'années devient-elle inférieure ou égale à $1\,000$ ?`,
        steps: [
          r`**Écrire la suite.** $u_0 = 2\,000$ et $u_{n+1} = 0{,}95u_n$, car $1 - 0{,}05 = 0{,}95$.`,
          r`**Trouver la condition pour continuer.** C'est le contraire du but : on continue tant que $u_n > 1\,000$.`,
          r`**Écrire la boucle.** ~u~ part de $u_0$ et ~n~ de $0$.
~~~python
u = 2000
n = 0
while u > 1000:
    u = 0.95 * u
    n = n + 1
print(n)
~~~`,
          r`**Contrôler les deux rangs voisins.** $u_{13} \approx 1\,027$ est encore trop grand, et $u_{14} \approx 975$ convient. Le programme affiche $14$ : il faut $14$ ans.`
        ]
      },
      {
        title: 'Méthode : Approcher une solution par balayage',
        example: r`Encadrer $\sqrt{7}$ entre deux multiples consécutifs de $0{,}25$.`,
        steps: [
          r`**Choisir un pas.** On part de $x = 0$ et on avance de $0{,}25$ **tant que** $x^2 < 7$.`,
          r`**Écrire la boucle.**
~~~python
x = 0
while x * x < 7:
    x = x + 0.25
print(x - 0.25, x)
~~~`,
          r`**Repérer l'arrêt.** $2{,}5^2 = 6{,}25$ est inférieur à $7$, et $2{,}75^2 = 7{,}5625$ le dépasse : la boucle s'arrête à $x = 2{,}75$.`,
          r`**Conclure.** Le programme affiche ~2.5 2.75~, donc $2{,}5 < \sqrt{7} \leqslant 2{,}75$. Un pas plus petit serait plus précis.`
        ]
      },
      {
        title: 'Méthode : Interpréter une simulation',
        example: r`Un jeu : on tire ~x = random()~. Si $x < 0{,}1$, on gagne $12$ €. Sinon, si $x < 0{,}4$, on gagne $2$ €. Sinon, on perd $3$ €. De quelle valeur la moyenne de $100\,000$ gains est-elle proche ?`,
        steps: [
          r`**Traduire chaque cas en probabilité.** La longueur de l'intervalle donne la probabilité : $0{,}1$ pour $[0 ; 0{,}1[$, puis $0{,}4 - 0{,}1 = 0{,}3$, puis $1 - 0{,}4 = 0{,}6$.`,
          r`**Calculer l'espérance.** $12 \times 0{,}1 + 2 \times 0{,}3 - 3 \times 0{,}6 = 1{,}2 + 0{,}6 - 1{,}8 = 0$.`,
          r`**Conclure avec prudence.** La moyenne est proche de $0$, mais elle change à chaque exécution.`
        ]
      }
    ],
    traps: [
      r`Le premier élément est ~L[0]~, et non ~L[1]~.`,
      r`Après ~while~, on écrit la condition pour **continuer**. Pour trouver le premier $n$ tel que $u_n \geqslant A$, c'est ~while u < A:~.`,
      r`Un compteur qui part de $1$ au lieu de $0$, avec ~u~ égal à $u_0$, donne un rang de trop.`
    ],
    recap: [
      r`Indices d'une liste de $n$ éléments : de $0$ à $n - 1$. ~L[-1]~ est le dernier.`,
      r`~L.append(x)~ ajoute à la fin ; ~L[i] = x~ remplace ; ~del L[i]~ supprime.`,
      r`~[f(k) for k in range(a, b)]~ : $b - a$ éléments, de $k = a$ à $k = b - 1$.`,
      r`En partant de $u_0$, $n$ tours donnent $u_n$. **Somme** : ~s = s + u~, puis on change ~u~.`,
      r`**Seuil** : ~while~ et la condition pour continuer, contraire du but.`,
      r`~random() < p~ est vrai avec la probabilité $p$ ; ~randint(a, b)~ comprend $a$ et $b$.`,
      r`Sur beaucoup d'essais, la fréquence est proche de la probabilité, la moyenne proche de l'espérance.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
