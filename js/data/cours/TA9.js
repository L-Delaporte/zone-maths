/**
 * Cours TA9 : fonctions sinus et cosinus. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, T, L, ligne, polygone, cercle, point, fleche, angle, droit, fig } = window.MathsGenerators.atelierFigures;
  const PI = Math.PI, fin = { c: C.gris, w: 1.3 }, tirets = (c) => ({ c, w: 1.6, d: '5 4' });
  /** Point du cercle de centre [x, y] et de rayon R, associé au réel t */
  const pt = (x, y, R, t) => [x + R * Math.cos(t), y - R * Math.sin(t)];
  const arc = (x, y, R, a, b, o) => ligne([...Array(41).keys()].map((k) => pt(x, y, R, a + (b - a) * k / 40)), o);
  const axes = (x, y, R, d = 14) => fleche([x - R - d, y], [x + R + d, y], fin) + fleche([x, y + R + d], [x, y - R - d], fin);
  /** Courbe de f entre a et b ; X et Y placent les coordonnées */
  const trace = (f, a, b, X, Y, o) => ligne([...Array(97).keys()].map((k) => { const x = a + (b - a) * k / 96; return [X(x), Y(f(x))]; }), o);

  // Le cercle et la courbe de sinus, à la même hauteur
  const REGARD = (() => {
    const x = 58, y = 90, R = 50, t = 0.85, M = pt(x, y, R, t), X = (u) => 142 + 26.2 * u, Y = (v) => y - R * v, N = [X(t), Y(Math.sin(t))];
    return fig('À gauche, le cercle trigonométrique avec le point M associé au réel x. À droite, la courbe de la fonction sinus entre 0 et 2π. Une ligne horizontale en pointillés relie M au point de la courbe d\'abscisse x : les deux points sont à la même hauteur, sin(x).',
      axes(x, y, R) + cercle(x, y, R, { w: 1.6 }) + arc(x, y, R, 0, t, { c: C.orange, w: 4 }) + L(x, y, ...M, fin)
      + fleche([X(0) - 8, y], [X(2 * PI) + 14, y], fin) + fleche([X(0), y + R + 14], [X(0), y - R - 14], fin) + trace(Math.sin, 0, 2 * PI, X, Y, { c: C.bleu, w: 2.4 })
      + L(X(0), y, X(t), y, { c: C.orange, w: 4 }) + L(...M, ...N, tirets(C.rouge)) + L(M[0], y, ...M, { c: C.rouge, w: 2.4 }) + L(N[0], y, ...N, { c: C.rouge, w: 2.4 })
      + point(M) + point(N) + T(M[0] + 4, M[1] - 10, 'M', { g: 700 }) + T(...pt(x, y + 5, R + 11, t / 2), 'x', { c: C.orange }) + T(N[0], y + 17, 'x', { c: C.orange })
      + [[PI / 2, 'π/2'], [PI, 'π'], [2 * PI, '2π']].map(([u, s]) => L(X(u), y - 4, X(u), y + 4, fin) + T(X(u) + (s === 'π' ? 9 : s === 'π/2' ? 8 : 0), y + (s === 'π' || s === '2π' ? -9 : 17), s, { t: 13 })).join('') + T(X(4.75), Y(-1) + 18, 'sinus', { c: C.bleu }));
  })();

  // Sinus et cosinus sur deux périodes
  const COURBES = (() => {
    const X = (u) => 166 + 24.2 * u, Y = (v) => 72 - 42 * v, a = 2 * PI;
    return fig('Courbes des fonctions sinus et cosinus entre −2π et 2π. En trait plein, la courbe de sinus : elle passe par l\'origine, monte jusqu\'à 1 en π/2, repasse par 0 en π et vaut −1 en 3π/2. En pointillés, la courbe de cosinus : elle vaut 1 en 0, s\'annule en π/2 et vaut −1 en π. Les deux courbes ont la même forme, décalée de π/2.',
      [-2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2].map((k) => L(X(k * PI), Y(-1.15), X(k * PI), Y(1.15), { c: C.gris, w: 0.6 })).join('') + [1, -1].map((v) => L(X(-a), Y(v), X(a), Y(v), { c: C.gris, w: 0.6 })).join('')
      + fleche([X(-a) - 4, Y(0)], [X(a) + 14, Y(0)], fin) + fleche([X(0), Y(-1.3)], [X(0), Y(1.45)], fin)
      + trace(Math.cos, -a, a, X, Y, { c: C.rouge, w: 2.4, d: '7 4' }) + trace(Math.sin, -a, a, X, Y, { c: C.bleu, w: 2.4 })
      + [[-2, '−2π'], [-1, '−π'], [1, 'π'], [2, '2π']].map(([k, s]) => T(X(k * PI), Y(-1.15) + 16, s, { t: 13 })).join('') + T(X(0), Y(-1.3) + 14, '0', { t: 13 }) + T(X(0) + 9, Y(1) - 6, '1', { t: 13 }) + T(X(0) + 13, Y(-1) + 5, '−1', { t: 13, h: 1 })
      + L(62, 150, 90, 150, { c: C.bleu, w: 2.4 }) + T(98, 155, 'sinus', { c: C.bleu, a: 'start' }) + L(186, 150, 214, 150, { c: C.rouge, w: 2.4, d: '7 4' }) + T(222, 155, 'cosinus', { c: C.rouge, a: 'start' }));
  })();

  // y = m + A cos(at + b) : ce qui se lit sur la courbe
  const MODELE = (() => {
    const X = (u) => 60 + 38 * u, Y = (v) => 82 - 40 * v, f = (u) => Math.cos(u - 0.6);
    return fig('Courbe qui ondule régulièrement entre une hauteur minimale m − A et une hauteur maximale m + A. La hauteur moyenne m est en pointillés, à mi-chemin. Une flèche de longueur T joint deux sommets voisins de la courbe.',
      fleche([X(0), Y(-1.7)], [X(6.9), Y(-1.7)], fin) + fleche([X(0), Y(-1.7) + 6], [X(0), Y(1.75)], fin) + [1, -1].map((v) => L(X(0), Y(v), X(6.9), Y(v), { c: C.gris, w: 1, d: '2 4' })).join('') + L(X(0), Y(0), X(6.9), Y(0), tirets(C.vert)) + trace(f, 0, 6.75, X, Y, { c: C.bleu, w: 2.6 })
      + T(X(0) - 7, Y(1) + 5, 'm + A', { a: 'end' }) + T(X(0) - 7, Y(0) + 5, 'm', { a: 'end', c: C.vert }) + T(X(0) - 7, Y(-1) + 5, 'm − A', { a: 'end' })
      + fleche([X(0.6) + 20, Y(1.35)], [X(0.6), Y(1.35)], { c: C.orange, w: 1.8 }) + fleche([X(0.6) + 20, Y(1.35)], [X(0.6 + 2 * PI), Y(1.35)], { c: C.orange, w: 1.8 }) + T(X(0.6 + PI), Y(1.35) - 7, 'une période T', { c: C.orange })
      + fleche([X(0.6 + PI), Y(0)], [X(0.6 + PI), Y(-1)], { c: C.rouge, w: 1.8 }) + T(X(0.6 + PI) + 13, Y(-0.4), 'A', { c: C.rouge }));
  })();

  // cos x = 1/2 et sin x = 1/2 : deux points à chaque fois
  const DEUX = (() => {
    const y = 92, R = 56, un = (x, P, l, c, noms) => axes(x, y, R) + cercle(x, y, R, { w: 1.6 }) + L(...l, tirets(c)) + P.map((t, i) => { const M = pt(x, y, R, t), N = pt(x, y, R + 19, t); return L(x, y, ...M, { c: C.gris, w: 1 }) + point(M, c) + T(N[0] + (c === C.rouge ? 17 : i ? 4 : -4), N[1] + (c === C.rouge ? 5 : -5), noms[i], { c }); }).join('');
    return fig('Deux cercles trigonométriques. À gauche, la droite verticale d\'abscisse 1/2 coupe le cercle en deux points, associés à π/3 et à −π/3 : ils sont symétriques par rapport à l\'axe des abscisses. À droite, la droite horizontale de hauteur 1/2 coupe le cercle en deux points, associés à π/6 et à 5π/6 : ils sont symétriques par rapport à l\'axe des ordonnées.',
      un(74, [PI / 3, -PI / 3], [74 + R / 2, y - R - 12, 74 + R / 2, y + R + 12], C.rouge, ['π/3', '−π/3']) + un(248, [PI / 6, 5 * PI / 6], [248 - R - 12, y - R / 2, 248 + R + 12, y - R / 2], C.bleu, ['π/6', '5π/6'])
      + T(74, y + R + 34, 'cos(x) = 1/2', { c: C.rouge }) + T(248, y + R + 34, 'sin(x) = 1/2', { c: C.bleu }));
  })();

  // cos x <= 1/2 : un arc, puis deux intervalles
  const ARC = (() => {
    const x = 105, y = 92, R = 66, A = pt(x, y, R, PI / 3), B = pt(x, y, R, -PI / 3);
    return fig('Cercle trigonométrique avec la droite verticale d\'abscisse 1/2 en pointillés. L\'arc situé à gauche de cette droite est tracé en gras. Il va du point associé à π/3 au point associé à −π/3 en passant par le point associé à π, tout à gauche.',
      axes(x, y, R) + cercle(x, y, R, { c: C.gris, w: 1.4 }) + arc(x, y, R, PI / 3, 5 * PI / 3, { c: C.vert, w: 5 }) + L(x + R / 2, y - R - 12, x + R / 2, y + R + 12, tirets(C.rouge)) + point(A, C.vert) + point(B, C.vert) + point([x - R, y])
      + T(A[0] + 19, A[1] - 2, 'π/3') + T(B[0] + 23, B[1] + 12, '−π/3') + T(x - R - 9, y - 9, 'π') + T(x + R / 2 + 15, y + 16, '1/2', { c: C.rouge, h: 1 }));
  })();

  // Rectangle dans un demi-disque de rayon 10
  const DEMI = (() => {
    const x = 150, y = 135, R = 115, t = 0.62, M = pt(x, y, R, t), N = pt(x, y, R, PI - t);
    return fig('Demi-disque de centre O et de rayon 10 cm, posé sur son diamètre. Un rectangle a un côté sur le diamètre et ses deux autres sommets sur le demi-cercle. Le rayon qui va de O au sommet M, en haut à droite, fait un angle θ avec le diamètre.',
      arc(x, y, R, 0, PI, { w: 1.8 }) + L(x - R, y, x + R, y, { w: 1.8 }) + polygone([[N[0], y], [M[0], y], M, N], { fond: C.bleu, f: 0.16, c: C.bleu, w: 2 }) + L(x, y, ...M, { c: C.rouge, w: 2 }) + angle([x, y], [x + R, y], M, 'θ') + droit([M[0], y], M, [x, y], { c: C.gris })
      + point([x, y]) + point(M) + T(x, y + 18, 'O', { g: 700 }) + T(M[0] + 13, M[1] - 3, 'M', { g: 700 }) + T(x + 32, y - 40, '10', { c: C.rouge }));
  })();

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['TA9'] || {};
  window.MATHS_COURSES['TA9'] = {
    title: 'TA9 : Fonctions sinus et cosinus',
    domain: 'Analyse et Fonctions',
    intro: r`La mer monte, redescend, et tout recommence environ douze heures plus tard. L'air vibre $440$ fois par seconde quand un diapason sonne.

**La question du chapitre :** quelles fonctions décrivent un phénomène qui se répète, et comment savoir quand il atteint une valeur, ou quand il varie le plus vite ?`,
    prerequis: [
      { id: '1G1', pour: 'cercle trigonométrique, valeurs remarquables de cosinus et de sinus' },
      { id: '1A3', pour: 'dérivée, signe et tableau de variations' },
      { id: 'TA8', pour: 'dériver une fonction composée' }
    ],
    objectives: [
      'Utiliser la parité et la période pour réduire l\'intervalle d\'étude.',
      'Relier une expression $m + A\\cos(ax + b)$ à sa courbe : maximum, minimum, période.',
      'Connaître les dérivées, les variations et les courbes de $\\sin$ et de $\\cos$.',
      'Résoudre sur un intervalle une équation $\\cos(x) = a$ ou $\\sin(x) = a$, puis une inéquation.',
      'Étudier une fonction construite avec $\\sin$ ou $\\cos$, trouver un optimum.'
    ],
    keyPoints: [
      {
        title: '1. Du cercle trigonométrique aux courbes',
        content: r`:::idee
Un point $M$ tourne sur le cercle trigonométrique. On note sa hauteur : elle dessine une vague.
:::

:::definition Fonctions cosinus et sinus
À tout réel $x$, on associe un point $M$ du cercle trigonométrique : on part du point $(1 ; 0)$ et on parcourt une longueur $|x|$, dans le sens direct si $x > 0$, dans l'autre sens si $x < 0$. $\cos(x)$ est l'**abscisse** de $M$, $\sin(x)$ est son **ordonnée**.
:::

` + REGARD + r`

L'arc $x$ se reporte sur l'axe horizontal ; la hauteur de $M$ est celle du point de la courbe.

:::propriete
Pour tout réel $x$ :
• $-1 \le \cos(x) \le 1$ et $-1 \le \sin(x) \le 1$ ;
• $\cos^2(x) + \sin^2(x) = 1$.
:::

:::exemple Encadrer pour trouver un maximum
Soit $f(x) = 7 - 2\cos(x)$. Comme $-1 \le \cos(x) \le 1$, on a $-2 \le -2\cos(x) \le 2$, donc $5 \le f(x) \le 9$. Le maximum, $9$, est atteint quand $\cos(x) = -1$, par exemple en $\pi$.
:::`
      },
      {
        title: '2. Parité et période',
        content: r`:::definition
Soit $f$ une fonction définie sur $\mathbb{R}$.
• $f$ est **paire** si $f(-x) = f(x)$ pour tout $x$ : sa courbe est symétrique par rapport à l'axe des ordonnées.
• $f$ est **impaire** si $f(-x) = -f(x)$ pour tout $x$ : sa courbe est symétrique par rapport à l'origine.
• $f$ est **périodique de période $T$** ($T > 0$) si $f(x + T) = f(x)$ pour tout $x$ : le motif se répète.
:::

:::propriete
La fonction $\cos$ est paire, la fonction $\sin$ est impaire. Toutes deux ont pour période $2\pi$.
:::

` + COURBES + r`

Les deux vagues sont identiques, décalées de $\dfrac{\pi}{2}$ : $\cos(x) = \sin\left(x + \dfrac{\pi}{2}\right)$.

:::methode Réduire l'intervalle d'étude
La période limite l'étude à $[-\pi ; \pi]$, puis la parité la limite à $[0 ; \pi]$.
:::

:::propriete Période de $\cos(ax + b)$ et de $\sin(ax + b)$
Si $a > 0$, leur plus petite période est $\dfrac{2\pi}{a}$.
:::

:::demonstration Pourquoi $\dfrac{2\pi}{a}$ est une période
1. On remplace $x$ par $x + \dfrac{2\pi}{a}$ dans $ax + b$. On obtient $ax + 2\pi + b$.
2. Or $\cos$ a pour période $2\pi$ : $\cos(ax + b + 2\pi) = \cos(ax + b)$. C'est la plus petite (admis).
:::

Ainsi, $\cos(2x)$ a pour période $\pi$ : deux vagues pendant que $\cos(x)$ en fait une.`
      },
      {
        title: '3. Lire un phénomène périodique',
        content: r`Beaucoup de phénomènes suivent $f(t) = m + A\cos(at + b)$, avec $A > 0$ et $a > 0$.

` + MODELE + r`

Le nombre $A$ s'appelle l'**amplitude**. On lit sur la courbe :

$$\begin{gathered} m = \frac{\text{max} + \text{min}}{2} \qquad A = \frac{\text{max} - \text{min}}{2} \\ T = \frac{2\pi}{a} \quad \text{donc} \quad a = \frac{2\pi}{T} \end{gathered}$$

:::exemple
Un manège monte et descend entre $1$ m et $2$ m, avec une période de $8$ s. Alors $m = 1{,}5$, $A = 0{,}5$ et $a = \dfrac{2\pi}{8} = \dfrac{\pi}{4}$. S'il part du plus haut, $f(t) = 1{,}5 + 0{,}5\cos\left(\dfrac{\pi}{4}t\right)$.
:::`
      },
      {
        title: '4. Dériver sinus et cosinus',
        content: r`:::idee
Au sommet de la vague de $\sin$, la tangente est horizontale. C'est justement là que $\cos$ s'annule.
:::

:::theoreme
Les fonctions $\sin$ et $\cos$ sont dérivables sur $\mathbb{R}$ :
$$\sin'(x) = \cos(x) \qquad \cos'(x) = -\sin(x)$$
:::

| Fonction | Dérivée |
|---|---|
| $\sin(ax + b)$ | $a\cos(ax + b)$ |
| $\cos(ax + b)$ | $-a\sin(ax + b)$ |
| $\sin(u)$ | $u'\cos(u)$ |
| $\cos(u)$ | $-u'\sin(u)$ |

:::exemple
• $f(x) = \cos(5x - 1)$ : $f'(x) = -5\sin(5x - 1)$.
• $g(x) = x^2\sin(x)$ est un produit : $g'(x) = 2x\sin(x) + x^2\cos(x)$.
:::

:::demonstration Obtenir $\cos'$ à partir de $\sin'$ (admis)
1. Pour tout $x$, $\cos(x) = \sin\left(x + \dfrac{\pi}{2}\right)$.
2. On dérive cette composée : $\cos'(x) = 1 \times \cos\left(x + \dfrac{\pi}{2}\right)$.
3. Or $\cos\left(x + \dfrac{\pi}{2}\right) = -\sin(x)$ (angles associés).
:::

:::question La dérivée de $\cos(2x)$ est-elle $-\sin(2x)$ ?
Non : c'est $-2\sin(2x)$. La vague est deux fois plus serrée, donc ses pentes sont deux fois plus fortes.
:::`
      },
      {
        title: '5. Variations sur une période',
        content: r`Sur $[0 ; \pi]$, on a $\sin(x) \ge 0$, donc $\cos'(x) \le 0$.

| $x$ | $0$ | | $\pi$ |
|---|---|---|---|
| $\cos'(x)$ | $0$ | $-$ | $0$ |
| $\cos(x)$ | $1$ | ↘ | $-1$ |

Et $\sin'(x) = \cos(x)$ change de signe en $\dfrac{\pi}{2}$.

| $x$ | $0$ | | $\frac{\pi}{2}$ | | $\pi$ |
|---|---|---|---|---|---|
| $\sin'(x)$ | | $+$ | $0$ | $-$ | |
| $\sin(x)$ | $0$ | ↗ | $1$ | ↘ | $0$ |

Sur $[-\pi ; 0]$, on complète par symétrie : $\cos$ y est croissante ; $\sin$ décroît de $0$ à $-1$, puis croît de $-1$ à $0$.

:::exemple Tangente à la courbe de $\sin$ en $0$
$\sin(0) = 0$ et $\sin'(0) = \cos(0) = 1$ : la tangente a pour équation $y = x$.
:::

:::question Où la vague de $\sin$ monte-t-elle le plus vite ?
Là où sa dérivée vaut $1$, en $0$ par exemple : quand elle traverse son niveau moyen, pas près du sommet.
:::`
      },
      {
        title: '6. Résoudre cos(x) = a et sin(x) = a',
        content: r`:::idee
Une droite qui traverse le cercle le coupe en **deux** points. L'équation a donc en général deux solutions par tour.
:::

` + DEUX + r`

:::propriete
Soit $a$ un réel de $[-1 ; 1]$ (sinon, il n'y a aucune solution).
• Si $\cos(\alpha) = a$, les solutions de $\cos(x) = a$ sont $\alpha + 2k\pi$ et $-\alpha + 2k\pi$, avec $k \in \mathbb{Z}$.
• Si $\sin(\alpha) = a$, les solutions de $\sin(x) = a$ sont $\alpha + 2k\pi$ et $\pi - \alpha + 2k\pi$, avec $k \in \mathbb{Z}$.
:::

Pour $a = 1$ ou $a = -1$, les deux points sont confondus : une seule solution par tour.

Sur la **courbe**, les solutions sont les abscisses des points de hauteur $a$.

:::exemple Avec $\cos(ax)$
Résoudre $\cos(2x) = 0$ sur $[0 ; 2\pi[$. On pose $X = 2x$ : $X$ parcourt $[0 ; 4\pi[$, donc **deux** tours. Alors $X = \dfrac{\pi}{2}$, $\dfrac{3\pi}{2}$, $\dfrac{5\pi}{2}$ ou $\dfrac{7\pi}{2}$. En divisant par $2$ :
$$S = \left\{\frac{\pi}{4} ; \frac{3\pi}{4} ; \frac{5\pi}{4} ; \frac{7\pi}{4}\right\}$$
:::

:::question La calculatrice donne une seule solution de $\cos(x) = 0{,}3$ : est-ce la seule ?
Non. Elle affiche $x \approx 1{,}27$. L'opposé a le même cosinus ; sur $[0 ; 2\pi[$, il devient $2\pi - x \approx 5{,}02$.
:::`
      },
      {
        title: '7. Résoudre une inéquation',
        content: r`:::exemple Résoudre $\cos(x) \le \dfrac{1}{2}$ sur $[-\pi ; \pi]$
On cherche sur le cercle les points d'abscisse au plus $\dfrac{1}{2}$.
:::

` + ARC + r`

L'arc en gras convient. De $-\pi$ à $\pi$, on le parcourt en deux morceaux :
$$S = \left[-\pi ; -\frac{\pi}{3}\right] \cup \left[\frac{\pi}{3} ; \pi\right]$$`
      },
      {
        title: '8. Trouver un optimum',
        content: r`Quel est le plus grand rectangle qu'on peut découper dans un demi-disque de rayon $10$ cm ?

` + DEMI + r`

:::exemple
La hauteur vaut $10\sin(\theta)$ et la largeur $2 \times 10\cos(\theta)$. Pour $\theta \in \left[0 ; \dfrac{\pi}{2}\right]$, l'aire est $\mathcal{A}(\theta) = 200\sin(\theta)\cos(\theta)$. On dérive ce produit :
$$\begin{aligned} \mathcal{A}'(\theta) &= 200\left(\cos^2(\theta) - \sin^2(\theta)\right) \\ &= 200\left(2\cos^2(\theta) - 1\right) \end{aligned}$$
Comme $\cos(\theta) \ge 0$, $\mathcal{A}'(\theta) \ge 0$ équivaut à $\cos(\theta) \ge \dfrac{\sqrt{2}}{2}$, soit $\theta \le \dfrac{\pi}{4}$.

| $\theta$ | $0$ | | $\frac{\pi}{4}$ | | $\frac{\pi}{2}$ |
|---|---|---|---|---|---|
| $\mathcal{A}'(\theta)$ | | $+$ | $0$ | $-$ | |
| $\mathcal{A}(\theta)$ | $0$ | ↗ | $100$ | ↘ | $0$ |

L'aire maximale est $100$ cm², pour $\theta = \dfrac{\pi}{4}$.
:::`
      },
      {
        title: '9. Compter des solutions avec Python',
        content: r`Si $\cos(x) - a$ change de signe entre deux valeurs très proches, il y a une solution de $\cos(x) = a$ entre elles. On compte ces changements sur $[0 ; 2\pi[$.

` + '```python' + r`
from math import cos, pi

def nb_changements(a, n=10000):
    c = 0
    pas = 2 * pi / n
    for k in range(n):
        u = cos(k*pas) - a
        v = cos(k*pas + pas) - a
        if u * v < 0:
            c += 1
    return c
` + '```' + r`

L'appel nb_changements(0.3) renvoie $2$. Mais nb_changements(1) renvoie $0$ : en $0$, la courbe touche la hauteur $1$ sans la traverser.`
      },
      {
        title: '10. Pour aller plus loin : une limite de référence',
        content: r`Non exigible.

:::propriete
$$\lim_{x \to 0} \frac{\sin(x)}{x} = 1$$
:::

:::demonstration
1. Pour $x \neq 0$, $\dfrac{\sin(x)}{x} = \dfrac{\sin(x) - \sin(0)}{x - 0}$ : c'est un taux de variation de $\sin$ en $0$.
2. $\sin$ est dérivable en $0$ : ce taux tend vers $\sin'(0) = \cos(0) = 1$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Résoudre une équation trigonométrique sur un intervalle',
        example: r`Résoudre $2\sin(x) + \sqrt{3} = 0$ sur $[-\pi ; \pi]$.`,
        steps: [
          r`**Isoler le sinus.** $\sin(x) = -\dfrac{\sqrt{3}}{2}$.`,
          r`**Trouver une première solution.** $\sin\left(-\dfrac{\pi}{3}\right) = -\dfrac{\sqrt{3}}{2}$ : on prend $\alpha = -\dfrac{\pi}{3}$.`,
          r`**Écrire toutes les solutions.** $-\dfrac{\pi}{3} + 2k\pi$ et $\pi + \dfrac{\pi}{3} + 2k\pi = \dfrac{4\pi}{3} + 2k\pi$.`,
          r`**Garder celles de l'intervalle.** $\dfrac{4\pi}{3}$ est trop grand ; on retire un tour : $\dfrac{4\pi}{3} - 2\pi = -\dfrac{2\pi}{3}$.`,
          r`**Conclure.** $S = \left\{-\dfrac{2\pi}{3} ; -\dfrac{\pi}{3}\right\}$.`
        ]
      },
      {
        title: 'Méthode : Résoudre une inéquation trigonométrique',
        example: r`Résoudre $2\sin(x) < \sqrt{3}$ sur $[0 ; 2\pi]$.`,
        steps: [
          r`**Résoudre l'équation.** $\sin(x) = \dfrac{\sqrt{3}}{2}$ pour $x = \dfrac{\pi}{3}$ et $x = \dfrac{2\pi}{3}$.`,
          r`**Repérer l'arc.** Ordonnée strictement inférieure à $\dfrac{\sqrt{3}}{2}$ : c'est l'arc du bas, qui contient le point associé à $0$.`,
          r`**Traduire en intervalles.** De $0$ à $2\pi$, on part dans cet arc, on en sort à $\dfrac{\pi}{3}$, on y rentre à $\dfrac{2\pi}{3}$.`,
          r`**Conclure, avec les bornes.** $S = \left[0 ; \dfrac{\pi}{3}\right[ \cup \left]\dfrac{2\pi}{3} ; 2\pi\right]$. L'inégalité est stricte : $\dfrac{\pi}{3}$ et $\dfrac{2\pi}{3}$ sont exclus.`
        ]
      },
      {
        title: 'Méthode : Étudier une fonction trigonométrique',
        example: r`Étudier $f(x) = \cos^2(x) - \cos(x)$ sur $\mathbb{R}$.`,
        steps: [
          r`**Réduire l'intervalle.** $f$ est paire et de période $2\pi$ : on l'étudie sur $[0 ; \pi]$.`,
          r`**Dériver et factoriser.** $f'(x) = -2\sin(x)\cos(x) + \sin(x) = \sin(x)\left(1 - 2\cos(x)\right)$.`,
          r`**Étudier le signe.** Sur $[0 ; \pi]$, $\sin(x) \ge 0$, et $1 - 2\cos(x) \ge 0$ équivaut à $\cos(x) \le \dfrac{1}{2}$, soit $x \ge \dfrac{\pi}{3}$.`,
          r`**Dresser le tableau.**

| $x$ | $0$ | | $\frac{\pi}{3}$ | | $\pi$ |
|---|---|---|---|---|---|
| $f'(x)$ | $0$ | $-$ | $0$ | $+$ | $0$ |
| $f(x)$ | $0$ | ↘ | $-\frac{1}{4}$ | ↗ | $2$ |`,
          r`**Conclure sur $\mathbb{R}$.** Le minimum de $f$ est $-\dfrac{1}{4}$, son maximum est $2$.`
        ]
      },
      {
        title: 'Méthode : Savoir quand un phénomène périodique atteint une valeur',
        example: r`La hauteur d'un manège, en mètres, est $f(t) = 1{,}5 + 0{,}5\cos\left(\dfrac{\pi}{4}t\right)$, avec $t$ en secondes. Quand est-il à $1{,}25$ m pendant les $8$ premières secondes ?`,
        steps: [
          r`**Isoler le cosinus.** $0{,}5\cos\left(\dfrac{\pi}{4}t\right) = -0{,}25$, donc $\cos\left(\dfrac{\pi}{4}t\right) = -\dfrac{1}{2}$.`,
          r`**Résoudre sur un tour.** On pose $X = \dfrac{\pi}{4}t$. Sur $[0 ; 2\pi]$, $X = \dfrac{2\pi}{3}$ ou $X = \dfrac{4\pi}{3}$.`,
          r`**Revenir au temps.** $t = \dfrac{4}{\pi} \times X$ : $t = \dfrac{8}{3}$ ou $t = \dfrac{16}{3}$.`,
          r`**Conclure.** Il y est après $2{,}7$ s environ en descendant, puis $5{,}3$ s en remontant.`
        ]
      },
      {
        title: 'Méthode : Calculer une limite avec $\\frac{\\sin(x)}{x}$ (pour aller plus loin)',
        example: r`Déterminer $\lim\limits_{x \to 0} \dfrac{\sin(8x)}{9x}$.`,
        steps: [
          r`**Faire apparaître la limite de référence.** Pour $x \neq 0$, $\dfrac{\sin(8x)}{9x} = \dfrac{8}{9} \times \dfrac{\sin(8x)}{8x}$.`,
          r`**Changer de variable.** $X = 8x$ tend vers $0$, donc $\dfrac{\sin(X)}{X}$ tend vers $1$.`,
          r`**Conclure.** La limite est $\dfrac{8}{9}$.`
        ]
      }
    ],
    traps: [
      r`$(\cos(3x))' = -3\sin(3x)$ : ni le signe moins ni le facteur $3$ ne s'oublient.`,
      r`$\cos(x) = \dfrac{1}{2}$ n'a pas pour seule solution $\dfrac{\pi}{3}$ : il y a aussi $-\dfrac{\pi}{3}$, et les autres tours.`,
      r`Pour $\sin(x) = a$, la deuxième solution est $\pi - \alpha$, et non $-\alpha$ : $\sin(-\alpha) = -\sin(\alpha)$.`,
      r`$2\pi$ n'est pas solution de $\cos(x) = 1$ sur $[0 ; 2\pi[$ : cette borne est exclue.`,
      r`$\sin(2x)$ n'est pas $2\sin(x)$ : pour $x = \dfrac{\pi}{2}$, $\sin(\pi) = 0$ mais $2\sin\left(\dfrac{\pi}{2}\right) = 2$.`,
      r`Tout ce chapitre suppose $x$ en **radians** : on règle la calculatrice.`
    ],
    recap: [
      r`$\cos$ est paire, $\sin$ est impaire ; toutes deux ont pour période $2\pi$ et restent entre $-1$ et $1$.`,
      r`$\cos(ax + b)$ et $\sin(ax + b)$ ont pour période $\dfrac{2\pi}{a}$ (avec $a > 0$).`,
      r`$(\sin(ax + b))' = a\cos(ax + b)$ et $(\cos(ax + b))' = -a\sin(ax + b)$.`,
      r`Sur $[0 ; \pi]$, $\cos$ décroît de $1$ à $-1$ ; $\sin$ croît de $0$ à $1$, puis décroît de $1$ à $0$.`,
      r`$\cos(x) = \cos(\alpha)$ : $x = \alpha + 2k\pi$ ou $x = -\alpha + 2k\pi$.`,
      r`$\sin(x) = \sin(\alpha)$ : $x = \alpha + 2k\pi$ ou $x = \pi - \alpha + 2k\pi$.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
