/**
 * Cours TS4 : listes, seuils, dichotomie et méthode de Monte-Carlo en Python. Format : README, « Cours ». Contenu original.
 * Textes en String.raw : une seule barre oblique inverse dans les formules ; le signe ~ y remplace l'accent grave qui entoure le code.
 */
(function () {
  const r = (...a) => String.raw(...a).replace(/~/g, '`');
  const { C, fig, rect, cercle, ligne, point, T, L } = window.MathsGenerators.atelierFigures;

  // Supprimer pendant le parcours : [4, 6, 3, 8], le 6 n'est jamais examiné
  const PARCOURS = fig('Trois lignes de cases. Tour 1, indice 0 : la liste est 4, 6, 3, 8 et la case examinée est 4, supprimée. Tour 2, indice 1 : la liste est 6, 3, 8 et la case examinée est 3, gardée. Tour 3, indice 2 : la liste est 6, 3, 8 et la case examinée est 8, supprimée. Le 6 n\'a jamais été examiné.',
    [[[4, 6, 3, 8], 0, '4 supprimé'], [[6, 3, 8], 1, '3 gardé'], [[6, 3, 8], 2, '8 supprimé']].map(([l, i, s], k) => T(0, 58 * k + 24, `Tour ${k + 1}`, { t: 14, a: 'start', g: 700 })
      + l.map((v, j) => rect(58 + 42 * j, 58 * k, 42, 36, { w: j === i ? 3 : 1.2, c: j === i ? C.rouge : C.gris, fond: v === 6 ? C.orange : C.bleu, f: v === 6 ? 0.28 : 0.1 }) + T(79 + 42 * j, 58 * k + 24, v, { t: 16, g: 700 })).join('')
      + T(238, 58 * k + 24, s, { t: 14, a: 'start', c: C.rouge })).join(''));

  // Dichotomie de x³ + 2x − 7 sur [1 ; 2]
  const f = (x) => x ** 3 + 2 * x - 7, X = (x) => 20 + 300 * (x - 1), Y = (v) => 85 - 14 * v, A = 1.5689;
  const barre = (k, a, b, s) => L(X(a), 178 + 32 * k, X(b), 178 + 32 * k, { c: C.bleu, w: 6 }) + (k ? T(X(a) - 10, 183 + 32 * k, s, { t: 14, a: 'end' }) : T(X(1), 168, s, { t: 14, a: 'start' }));
  const DICHO = fig('Courbe de la fonction f sur l\'intervalle de 1 à 2. Elle monte, de −4 à 5, et coupe l\'axe des abscisses en alpha, un peu après 1,5. Sous la courbe, quatre segments qui contiennent alpha : de 1 à 2 au départ, de 1,5 à 2 après l\'étape 1, de 1,5 à 1,75 après l\'étape 2, de 1,5 à 1,625 après l\'étape 3.',
    L(8, 85, 334, 85, { w: 1.5 }) + ligne([...Array(31).keys()].map((k) => [X(1 + k / 30), Y(f(1 + k / 30))]), { c: C.rouge, w: 2.6 })
    + [1, 1.5, 1.75, 2].map((x) => L(X(x), 81, X(x), 89, { w: 1.5 }) + T(X(x), 104, String(x).replace('.', ','), { t: 13, h: 1 })).join('')
    + L(X(A), 85, X(A), 282, { c: C.vert, w: 1.6, d: '5 4' }) + point([X(A), 85], C.vert) + T(X(A) - 9, 76, 'α', { t: 17, g: 700, c: C.vert }) + T(X(1.86), 30, 'f', { t: 17, g: 700, c: C.rouge })
    + barre(0, 1, 2, 'départ') + barre(1, 1.5, 2, 'étape 1') + barre(2, 1.5, 1.75, 'étape 2') + barre(3, 1.5, 1.625, 'étape 3'));

  // Monte-Carlo : 100 points, tirages fixés, aucun trop près de l'arc
  const P = []; let g = 11; const alea = () => { g = (g * 16807) % 2147483647; return g / 2147483647; };
  while (P.length < 100) { const p = [alea(), alea()]; if (Math.abs(Math.hypot(...p) - 1) > 0.025 && p.every((v) => v > 0.02 && v < 0.98) && P.every((q) => Math.hypot(p[0] - q[0], p[1] - q[1]) > 0.04)) P.push(p); }
  const DEDANS = P.filter((p) => Math.hypot(...p) < 1).length, E = 210, m = ([x, y]) => [E * x, E - E * y];
  const POINTS = fig(`Carré de côté 1 et quart de cercle de rayon 1, centré au coin en bas à gauche. On y a placé 100 points au hasard : ${DEDANS} points pleins sont dans le quart de disque, ${100 - DEDANS} ronds vides sont en dehors.`,
    rect(0, 0, E, E, { w: 1.6 }) + ligne([...Array(31).keys()].map((k) => m([Math.cos(k * Math.PI / 60), Math.sin(k * Math.PI / 60)])), { c: C.rouge, w: 2.4 })
    + P.map((p) => { const [x, y] = m(p), d = Math.hypot(...p) < 1; return cercle(x, y, 3, { c: d ? C.bleu : C.orange, w: 1.4, ...(d ? { fond: C.bleu, f: 1 } : {}) }); }).join('')
    + T(-10, E + 16, '0', { t: 13 }) + T(E, E + 18, '1', { t: 13 }) + T(-10, 6, '1', { t: 13 }));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['TS4'] || {};
  window.MATHS_COURSES['TS4'] = {
    title: 'TS4 : Algorithmique et programmation en Python : listes, seuils, dichotomie et méthode de Monte-Carlo',
    domain: 'Algorithmique et Programmation',
    intro: r`L'équation $x^3 + 2x = 7$ a une seule solution réelle, mais aucune formule du lycée ne la donne. Un court programme en trouve pourtant dix décimales.

**La question du chapitre :** comment faire chercher un nombre par l'ordinateur (un rang, une solution, une aire), et avec quelle précision ?`,
    prerequis: [
      { id: '1S3', pour: 'listes, boucles, fonctions Python' },
      { id: 'TA3', pour: 'théorème des valeurs intermédiaires' },
      { id: 'TA5', pour: 'résoudre $2^n \\ge A$ avec le logarithme' },
      { id: 'TA7', pour: 'intégrale et aire sous une courbe' },
      { id: 'TS2', pour: 'loi des grands nombres' }
    ],
    objectives: [
      'Construire, modifier et parcourir une liste.',
      'Utiliser l\'affectation simultanée pour une suite.',
      'Écrire une boucle de seuil qui s\'arrête.',
      'Encadrer une solution par dichotomie et prévoir le nombre d\'étapes.',
      'Estimer une aire, une intégrale ou $\\pi$ avec des points tirés au hasard.',
      'Lire un programme de simulation.'
    ],
    keyPoints: [
      {
        title: '1. Construire et modifier une liste',
        content: r`:::definition
Une **liste** est une suite ordonnée de valeurs. La place d'une valeur est son **indice**, compté à partir de $0$. Le dernier élément est ~L[-1]~.
:::

Chaque ligne repart de ~L = [8, 5, 2]~.

| Instruction | Effet |
|---|---|
| ~L.append(6)~ | ajoute : ~[8, 5, 2, 6]~ |
| ~L[1] = 7~ | remplace : ~[8, 7, 2]~ |
| ~del L[0]~ | retire l'**indice** $0$ : ~[5, 2]~ |
| ~L.remove(2)~ | retire le premier $2$ : ~[8, 5]~ |

~len(L)~, ~sum(L)~, ~max(L)~ et ~min(L)~ valent ici $3$, $15$, $8$ et $2$. La moyenne est ~sum(L) / len(L)~.

:::exemple Trois façons de construire la même liste
• En extension : ~[1, 4, 7, 10]~.
• Par ajouts, dans une boucle ~for k in range(4):~ : ~L.append(3 * k + 1)~.
• En compréhension : ~[3 * k + 1 for k in range(4)]~.
:::

On filtre avec ~if~ : ~[k for k in range(1, 30) if k % 8 == 5]~ donne ~[5, 13, 21, 29]~, car ~k % 8~ est le reste de la division de $k$ par $8$.

~range(4, 11)~ parcourt les entiers de $4$ à $10$ : la borne de droite est **exclue**. Il y en a $11 - 4 = 7$.`
      },
      {
        title: '2. Parcourir une liste sans la modifier',
        content: r`On parcourt les **éléments** (~for x in L:~) ou les **indices** (~for i in range(len(L)):~).

:::exemple Chercher une valeur
~~~python
def position(L, v):
    for i in range(len(L)):
        if L[i] == v:
            return i
    return -1
~~~
~return~ arrête la fonction aussitôt : on obtient le **premier** indice où se trouve $v$, ou $-1$ s'il est absent.
:::

:::attention Ne pas supprimer pendant le parcours
Pour retirer les nombres pairs de ~L = [4, 6, 3, 8]~, on essaie :
~~~python
for x in L:
    if x % 2 == 0:
        L.remove(x)
~~~
Résultat : ~[6, 3]~. Le $6$ est resté !
:::

` + PARCOURS + r`

Sans le $4$, le $6$ passe à l'indice $0$. Le tour suivant regarde l'indice $1$ : le $6$ est sauté. **La bonne méthode** crée une nouvelle liste : ~[x for x in L if x % 2 != 0]~.

:::propriete Deux boucles imbriquées
Si ~for i in range(n):~ contient ~for j in range(i + 1, n):~, on rencontre une fois chaque paire d'indices. Il y a $\dbinom{n}{2} = \dfrac{n(n - 1)}{2}$ tours (TS3).
:::`
      },
      {
        title: '3. Affectation simultanée et suites',
        content: r`:::propriete
Dans ~a, b = b, a + b~, Python calcule **d'abord** tout le membre de droite avec les anciennes valeurs.
:::

Si chaque terme dépend des deux précédents, on garde deux termes voisins : ~a~ contient $u_n$ et ~b~ contient $u_{n+1}$.

:::exemple
$u_0 = 1$, $u_1 = 3$ et $u_{n+2} = u_{n+1} + 2u_n$.
~~~python
a, b = 1, 3
for k in range(4):
    a, b = b, b + 2 * a
print(a)
~~~
Couples successifs : $(1 ; 3)$, $(3 ; 5)$, $(5 ; 11)$, $(11 ; 21)$, $(21 ; 43)$. Après $4$ tours, ~a~ vaut $u_4 = 21$.
:::

:::question Et si l'on écrit a = b, puis b = b + 2 * a ?
La seconde ligne utilise le **nouveau** ~a~, égal à ~b~ : on calcule ~3 * b~, une autre suite.
:::`
      },
      {
        title: '4. Chercher un seuil : la condition du while',
        content: r`:::idee
La boucle continue **tant que le but n'est pas atteint** : on écrit le contraire de ce qu'on cherche.
:::

| On cherche le premier $n$ tel que | Boucle |
|---|---|
| $u_n \ge A$ (« au moins ») | ~while u < A:~ |
| $u_n > A$ (« dépasse ») | ~while u <= A:~ |
| $u_n < A$ (« passe sous ») | ~while u >= A:~ |
| $\lvert u_n - \ell \rvert \le e$ (proche de $\ell$) | ~while abs(u - l) > e:~ |

:::exemple
Une chaîne a $800$ abonnés. Chaque mois, ce nombre augmente de $5\,\%$, puis de $60$. Quand atteint-il $2\,000$ ?
~~~python
u = 800
n = 0
while u < 2000:
    u = 1.05 * u + 60
    n = n + 1
print(n)
~~~
Affichage : $10$, car $u_9 \approx 1\,903$ et $u_{10} \approx 2\,058$.
:::

:::attention La boucle s'arrête-t-elle ?
Oui si $(u_n)$ tend vers $+\infty$. Mais si $(u_n)$ croît vers $5$, ~while u < 6:~ tourne sans fin.
:::

Pour un seuil sur une **somme**, on ajoute ~s = s + u~ dans la boucle. Avec deux quantités, ~while b < a:~ s'arrête quand ~b~ a rattrapé ~a~.`
      },
      {
        title: '5. Encadrer une solution par dichotomie',
        content: r`:::idee
On coupe l'intervalle en deux, on garde la moitié qui contient la solution, on recommence.
:::

:::propriete
Si $f$ est **continue** et **strictement monotone** sur $[a ; b]$, avec $f(a)$ et $f(b)$ de signes contraires, l'équation $f(x) = 0$ a une unique solution $\alpha$ dans $[a ; b]$ (TA3). Soit $m$ le milieu :
• si $f(a) \times f(m) \le 0$, $f$ change de signe sur $[a ; m]$ : on y garde $\alpha$, et $m$ remplace $b$ ;
• sinon, $\alpha$ est dans $[m ; b]$, et $m$ remplace $a$.
:::

:::exemple
$f(x) = x^3 + 2x - 7$ sur $[1 ; 2]$ : $f(1) = -4$ et $f(2) = 5$.
• $f(1{,}5) \approx -0{,}6$ est négatif, comme $f(1)$ : on garde $[1{,}5 ; 2]$.
• $f(1{,}75) \approx 1{,}9$ est positif : on garde $[1{,}5 ; 1{,}75]$.
:::

` + DICHO + r`

Tous les segments contiennent $\alpha$. Programme : voir la première méthode.`
      },
      {
        title: '6. Combien d\'étapes de dichotomie ?',
        content: r`:::propriete
Chaque étape divise l'amplitude par $2$. Après $n$ étapes, elle vaut $\dfrac{b - a}{2^n}$ : c'est une suite géométrique. La précision $e$ est atteinte dès que
$$2^n \ge \frac{b - a}{e}$$
:::

Si $b - a = 3$ et $e = 0{,}05$, il faut $2^n \ge 60$ : $6$ étapes, car $2^5 = 32$ et $2^6 = 64$. Dix étapes divisent l'amplitude par $1\,024$ : on gagne trois décimales.

:::remarque La même idée sans fonction
On cherche une case parmi $N$. La question « est-ce après le milieu ? » élimine la moitié des cases : $n$ questions suffisent dès que $2^n \ge N$.
:::`
      },
      {
        title: '7. Estimer une aire par la méthode de Monte-Carlo',
        content: r`:::propriete
On tire $n$ points au hasard, uniformément dans un rectangle $R$ ; $c$ d'entre eux tombent dans un domaine $D$. Pour $n$ grand (loi des grands nombres, TS2) :
$$\text{aire}(D) \approx \text{aire}(R) \times \frac{c}{n}$$
:::

:::exemple Estimer $\pi$
~random()~ donne un nombre au hasard dans $[0 ; 1[$. La condition $x^2 + y^2 \le 1$ décrit un quart de disque de rayon $1$, d'aire $\dfrac{\pi}{4}$.
~~~python
from random import random

c = 0
for i in range(100):
    x = random()
    y = random()
    if x ** 2 + y ** 2 <= 1:
        c = c + 1
print(4 * c / 100)
~~~
:::

` + POINTS + r`

Ici, $` + DEDANS + r`$ points sur $100$ sont dedans : on estime $\pi$ par $4 \times ` + (DEDANS / 100).toString().replace('.', '{,}') + r` = ` + (4 * DEDANS / 100).toString().replace('.', '{,}') + r`$.

:::propriete Une précision lente
L'écart habituel est de l'ordre de $\dfrac{1}{\sqrt{n}}$. Avec $100$ fois plus de points, il n'est divisé que par $\sqrt{100} = 10$.
:::

:::question Deux exécutions donnent deux résultats. Le programme est-il faux ?
Non : les points changent. Le résultat **fluctue** autour de la valeur cherchée.
:::`
      },
      {
        title: '8. Simuler une expérience aléatoire',
        content: r`:::propriete
~random() < p~ est vrai avec la probabilité $p$, longueur de $[0 ; p[$ ; ~u <= random() < v~ est vrai avec la probabilité $v - u$, et ~randint(1, 20) <= 7~ avec la probabilité $\dfrac{7}{20}$.
:::

:::exemple
~~~python
def gain():
    r = random()
    if r < 0.1:
        return 20
    if r < 0.4:
        return 5
    return 0
~~~
Le second test ne sert que si $r \ge 0{,}1$ : on gagne $5$ € avec la probabilité $0{,}4 - 0{,}1 = 0{,}3$. L'espérance est $20 \times 0{,}1 + 5 \times 0{,}3 = 3{,}5$.
:::

La **moyenne** d'un grand nombre d'appels fluctue autour de l'**espérance**. Le jeu est équitable si la partie coûte cette somme.

**Compter les succès** de $n$ tests ~random() < p~ indépendants simule une loi $\mathcal{B}(n ; p)$, d'espérance $np$ (TS1). Exemple : à chaque rangée d'une planche de Galton, la bille va à droite avec la probabilité $0{,}5$.`
      },
      {
        title: '9. Pour aller plus loin : autres méthodes',
        content: r`Pour résoudre $f(x) = 0$, deux méthodes plus rapides que la dichotomie, mais qui peuvent échouer.

**Newton** : on suit la tangente. $x_{n+1} = x_n - \dfrac{f(x_n)}{f'(x_n)}$

**Sécante** : la droite passant par les points de la courbe d'abscisses $x_{n-1}$ et $x_n$ coupe l'axe en $x_{n+1}$.
$$x_{n+1} = x_n - f(x_n) \times \frac{x_n - x_{n-1}}{f(x_n) - f(x_{n-1})}$$
**Euler** (1A4) approche la fonction telle que $y' = y$ et $y(0) = 1$ : on part de ~y = 1~ et on répète ~y = y + h * y~, avec un petit pas $h$.`
      }
    ],
    methods: [
      {
        title: 'Méthode : Encadrer une solution par dichotomie',
        example: 'Encadrer à $0{,}01$ près la solution de $x^3 + 2x - 7 = 0$ dans $[1 ; 2]$.',
        steps: [
          r`**Vérifier les hypothèses.** $f(x) = x^3 + 2x - 7$ est continue et strictement croissante, car $f'(x) = 3x^2 + 2 > 0$. De plus $f(1) = -4 < 0$ et $f(2) = 5 > 0$ : la solution $\alpha$ existe et est unique.`,
          r`**Écrire le programme.**
~~~python
def f(x):
    return x ** 3 + 2 * x - 7

a = 1
b = 2
while b - a > 0.01:
    m = (a + b) / 2
    if f(a) * f(m) <= 0:
        b = m
    else:
        a = m
print(a, b)
~~~`,
          r`**Lire le résultat.** Le programme affiche ~1.5625 1.5703125~ après $7$ étapes.`,
          r`**Conclure.** $1{,}562 < \alpha < 1{,}571$ : à $0{,}01$ près, $\alpha \approx 1{,}57$.`
        ]
      },
      {
        title: 'Méthode : Prévoir le nombre d\'étapes d\'une dichotomie',
        example: 'Combien d\'étapes faut-il pour passer d\'une amplitude $3$ à une amplitude d\'au plus $10^{-4}$ ?',
        steps: [
          r`**Écrire l'amplitude après $n$ étapes.** C'est $\dfrac{3}{2^n}$, et non $\dfrac{3}{2n}$.`,
          r`**Résoudre l'inéquation.** $\dfrac{3}{2^n} \le 10^{-4}$ équivaut à $2^n \ge 30\,000$, soit $n \ge \dfrac{\ln(30\,000)}{\ln(2)} \approx 14{,}9$.`,
          r`**Contrôler.** $2^{14} = 16\,384 < 30\,000$ et $2^{15} = 32\,768 \ge 30\,000$ : il faut $15$ étapes.`
        ]
      },
      {
        title: 'Méthode : Estimer une intégrale par la méthode de Monte-Carlo',
        example: 'Écrire un programme qui estime $I = \\displaystyle\\int_0^3 \\frac{1}{1 + x}\\,\\mathrm{d}x$, et prévoir le résultat.',
        steps: [
          r`**Choisir un rectangle.** Sur $[0 ; 3]$, $0 \le \dfrac{1}{1 + x} \le 1$ : un rectangle de largeur $3$ et de hauteur $1$ convient. Son aire est $3$.`,
          r`**Écrire le programme.** Au départ, ~c = 0~. On répète $n$ fois :
~~~python
x = 3 * random()
y = random()
if y <= 1 / (1 + x):
    c = c + 1
~~~`,
          r`**Multiplier par l'aire du rectangle.** L'estimation est ~3 * c / n~.`,
          r`**Contrôler avec une primitive.** Sur $[0 ; 3]$, une primitive est $\ln(1 + x)$ : $I = \ln(4) \approx 1{,}386$.`,
          r`**Conclure.** Pour $n$ grand, l'estimation fluctue autour de $\ln(4)$.`
        ]
      },
      {
        title: 'Méthode : Approcher une limite avec un programme',
        example: 'La suite définie par $u_0 = 20$ et $u_{n+1} = 0{,}6u_n + 2$ converge vers $5$. Trouver le premier rang $n$ tel que $|u_n - 5| \\le 0{,}01$.',
        steps: [
          r`**Écrire le contraire du but.**
~~~python
u = 20
n = 0
while abs(u - 5) > 0.01:
    u = 0.6 * u + 2
    n = n + 1
print(n)
~~~`,
          r`**Prévoir le résultat.** $u_n - 5$ est géométrique de raison $0{,}6$, de premier terme $15$. L'écart est $15 \times 0{,}6^n$.`,
          r`**Encadrer et conclure.** $15 \times 0{,}6^{14} \approx 0{,}012$, trop grand ; $15 \times 0{,}6^{15} \approx 0{,}007$, assez petit. Le programme affiche $15$.`
        ]
      },
      {
        title: 'Méthode : Contrôler ou corriger un programme',
        example: 'Ce programme doit afficher la plus grande température de la liste. Il affiche ~0~. Où est l\'erreur ?'.replace(/~/g, '`'),
        steps: [
          r`**Lire le programme.**
~~~python
T = [-7, -2, -5]
m = 0
for t in T:
    if t > m:
        m = t
print(m)
~~~`,
          r`**Suivre les variables tour par tour.** ~m~ vaut $0$. Aucune température ne dépasse $0$ : ~m~ ne change jamais.`,
          r`**Corriger, puis refaire l'essai.** La valeur de départ est en cause. Avec ~m = T[0]~, ~m~ vaut $-7$, puis $-2$ : c'est le maximum.`
        ]
      }
    ],
    traps: [
      r`Écrire le but dans le ~while~. Avec ~while u >= 100:~, la boucle ne démarre pas si $u_0 < 100$ : on écrit ~u < 100~.`,
      r`Oublier les hypothèses de la dichotomie. Sans changement de signe ou sans continuité, elle ne prouve rien. Sans monotonie, il peut y avoir d'autres solutions.`,
      r`Tester une égalité de nombres à virgule : ~0.1 + 0.2 == 0.3~ vaut ~False~, car les calculs sont arrondis.`
    ],
    recap: [
      r`Les indices commencent à $0$ ; ~range(a, b)~ s'arrête à $b - 1$.`,
      r`Condition du ~while~ : le contraire du but cherché.`,
      r`Dichotomie : on garde la moitié où $f$ change de signe. Amplitude après $n$ étapes : $\dfrac{b - a}{2^n}$.`,
      r`Monte-Carlo : aire du domaine $\approx$ aire du rectangle $\times \dfrac{c}{n}$.`,
      r`~random() < p~ est vrai avec la probabilité $p$.`
    ],
    flashcards: avant.flashcards
  };
})();
