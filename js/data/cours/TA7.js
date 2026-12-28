/**
 * Cours TA7 : calcul intégral. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, repere, polygone, rect, L, T } = window.MathsGenerators.atelierFigures;
  const suite = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n);
  /** Domaine entre les courbes de f et de g, pour x de a à b */
  const zone = ({ X, Y }, f, g, a, b, c, op = 0.22) => polygone([...suite(a, b, 40).map((x) => [X(x), Y(f(x))]), ...suite(a, b, 40).reverse().map((x) => [X(x), Y(g(x))])], { fond: c, f: op, w: 0 });
  const nul = () => 0;

  // Aire sous une courbe positive, entre deux droites verticales
  const f1 = (x) => 0.25 * (x - 3) ** 2 + 1.5;
  const AIRE = repere({ x: [0, 6], y: [0, 4], l: 280, courbes: [{ f: f1, nom: 'f', a: 6, de: 0.1 }],
    plus: (o) => zone(o, f1, nul, 1, 5, C.bleu) + L(o.X(1), o.Y(0), o.X(1), o.Y(f1(1)), { c: C.orange, w: 2.4 }) + L(o.X(5), o.Y(0), o.X(5), o.Y(f1(5)), { c: C.orange, w: 2.4 })
      + T(o.X(3), o.Y(0.65), 'aire', { c: C.bleu, g: 700 }) + T(o.X(1), o.Y(2.95), 'x = a', { c: C.orange, g: 700, h: 1 }) + T(o.X(4.8), o.Y(2.95), 'x = b', { c: C.orange, g: 700, h: 1 }),
    dit: "Courbe d'une fonction f positive. Le domaine colorié est limité par la courbe en haut, l'axe des abscisses en bas, la droite d'équation x = a à gauche et la droite d'équation x = b à droite." });

  // La bande ajoutée quand x augmente de h
  const f2 = (x) => 0.13 * x * x + 0.9;
  const BANDE = repere({ x: [0, 6], y: [0, 5], l: 280, pasX: 10, pasY: 10, courbes: [{ f: f2, nom: 'f', a: 5.5 }],
    plus: (o) => zone(o, f2, nul, 0.8, 3.6, C.bleu) + zone(o, f2, nul, 3.6, 4.5, C.orange, 0.4)
      + T(o.X(2.2), o.Y(0.6), 'F(x)', { c: C.bleu, g: 700 }) + T(o.X(0.8), o.Y(0) + 17, 'a', { h: 1 }) + T(o.X(3.5), o.Y(0) + 17, 'x', { h: 1 }) + T(o.X(4.7), o.Y(0) + 17, 'x + h', { h: 1 }),
    dit: "Courbe d'une fonction f positive et croissante. Un premier domaine, sous la courbe entre a et x, a pour aire F(x). À sa droite, une bande étroite, sous la courbe entre x et x + h, a pour aire F(x + h) − F(x)." });

  // Fonction qui change de signe : x² - 4x + 3 sur [0 ; 2]
  const f3 = (x) => x * x - 4 * x + 3;
  const SIGNES = repere({ x: [-0.5, 3.5], y: [-1.5, 3.5], l: 260, pasX: 1, pasY: 1, courbes: [{ f: f3, nom: 'f', de: -0.1 }],
    plus: (o) => zone(o, f3, nul, 0, 1, C.bleu, 0.3) + zone(o, f3, nul, 1, 2, C.rouge, 0.3) + L(o.X(2), o.Y(0), o.X(2), o.Y(-1), { c: C.rouge, w: 2 })
      + T(o.X(0.3), o.Y(0.75), '+', { g: 700, t: 20 }) + T(o.X(1.7), o.Y(-0.52), '−', { g: 700, t: 20 }),
    dit: "Parabole d'équation y = x² − 4x + 3. Entre 0 et 1, elle est au-dessus de l'axe des abscisses : le domaine est marqué du signe +. Entre 1 et 2, elle est en dessous : le domaine est marqué du signe −." });

  // Valeur moyenne : x²/3 + 1 sur [0 ; 3], rectangle de hauteur 2
  const f4 = (x) => x * x / 3 + 1;
  const MOYENNE = repere({ x: [0, 4], y: [0, 5], l: 260, pasX: 1, pasY: 1, courbes: [{ f: f4, nom: 'f', a: 3.4 }],
    plus: (o) => zone(o, f4, nul, 0, 3, C.bleu) + rect(o.X(0), o.Y(2), o.X(3) - o.X(0), o.Y(0) - o.Y(2), { fond: 'none', c: C.orange, w: 2.6, d: '7 4' }) + T(o.X(3) + 8, o.Y(2) + 5, 'μ = 2', { c: C.orange, g: 700, a: 'start', h: 1 }),
    dit: "Courbe de f(x) = x²/3 + 1 et domaine sous la courbe entre 0 et 3. Un rectangle en pointillés, de base [0 ; 3] et de hauteur 2, a la même aire que ce domaine : il dépasse la courbe à gauche, et la courbe le dépasse à droite." });

  // Aire entre 4x - x² et x² - 2x
  const f5 = (x) => 4 * x - x * x, g5 = (x) => x * x - 2 * x;
  const ENTRE = repere({ x: [-1, 5], y: [-2, 5], l: 270, pasX: 1, pasY: 1, courbes: [{ f: f5, nom: 'f', de: -0.4, a: 4.4 }, { f: g5, nom: 'g', c: C.orange, de: -0.8, a: 3.4 }],
    plus: (o) => zone(o, f5, g5, 0, 3, C.vert, 0.25) + L(o.X(1), o.Y(-1), o.X(1), o.Y(3), { c: C.vert, w: 2.4, d: '5 4' }) + T(o.X(1) + 7, o.Y(1.4), 'écart', { c: C.vert, g: 700, a: 'start', h: 1 }),
    dit: "Deux paraboles, qui se coupent aux abscisses 0 et 3 : celle de f(x) = 4x − x², tournée vers le bas, et celle de g(x) = x² − 2x, tournée vers le haut. Le domaine colorié est entre les deux courbes, pour x de 0 à 3. Un trait vertical en pointillés, d'une courbe à l'autre, montre l'écart f(x) − g(x)." });

  // Rectangles à gauche et à droite pour exp(-x²), n = 5
  const f6 = (x) => Math.exp(-x * x);
  const RECTANGLES = repere({ x: [0, 1.2], y: [0, 1.2], l: 270, pasX: 0.2, pasY: 0.2, courbes: [{ f: f6 }],
    plus: (o) => suite(0, 0.8, 4).map((x) => { const y = (v) => o.Y(f6(v)), w = o.X(0.2) - o.X(0); return rect(o.X(x), y(x + 0.2), w, o.Y(0) - y(x + 0.2), { fond: C.vert, f: 0.3, c: C.vert, w: 1.4 }) + rect(o.X(x), y(x), w, y(x + 0.2) - y(x), { fond: C.orange, f: 0.15, c: C.orange, w: 1.4, d: '4 3' }); }).join(''),
    dit: "Courbe décroissante de la fonction x donne exponentielle de −x², entre 0 et 1. Cinq rectangles de largeur 0,2 sont placés sous la courbe. Au-dessus de chacun, un petit rectangle en pointillés le complète jusqu'à la valeur de la fonction à gauche : il dépasse la courbe." });

  const PY_RECT = '\n\n```python\n' + [
    'from math import exp',
    'def rectangles(f, a, b, n):',
    '    h = (b - a) / n',
    '    s = 0',
    '    for k in range(n):',
    '        s = s + f(a + k*h) * h',
    '    return s',
    '',
    'def f(x):',
    '    return exp(-x**2)',
    '',
    'print(rectangles(f, 0, 1, 10))'
  ].join('\n') + '\n```\n\n';

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['TA7'] || {};
  window.MATHS_COURSES['TA7'] = {
    title: 'TA7 : Calcul intégral et intégration par parties',
    domain: 'Analyse et Fonctions',
    intro: r`Des panneaux solaires produisent peu le matin et beaucoup à midi. On connaît leur puissance à chaque instant. Quelle énergie fournissent-ils dans la journée ?

Si la puissance était constante, on la multiplierait par la durée : c'est l'aire d'un rectangle. Ici, elle varie : l'énergie est l'aire **sous une courbe**.

**La question du chapitre :** comment calculer une telle aire, et que mesure-t-elle ?`,
    prerequis: [
      { id: 'TA6', pour: 'trouver une primitive, reconnaître une forme composée' },
      { id: 'TA5', pour: 'calculer avec le logarithme' },
      { id: 'TA9', pour: 'primitives de sinus et de cosinus' },
      { id: 'TA2', pour: 'théorème des gendarmes, pour les suites d\'intégrales' }
    ],
    objectives: [
      'Interpréter une intégrale comme une aire, avec son signe.',
      'Calculer une intégrale avec une primitive.',
      'Utiliser linéarité, relation de Chasles et comparaison.',
      'Calculer et interpréter une valeur moyenne.',
      'Calculer l\'aire entre deux courbes.',
      'Intégrer par parties.',
      'Étudier une suite d\'intégrales.',
      'Approcher une intégrale avec Python.',
      'Démontrer le lien entre aire et primitive, et l\'intégration par parties.'
    ],
    keyPoints: [
      {
        title: '1. L\'intégrale d\'une fonction positive : une aire',
        content: r`:::definition
Soit $f$ une fonction **continue et positive** sur $[a ; b]$. L'**intégrale** de $a$ à $b$ de $f$, notée $\int_a^b f(x)\,dx$, est l'aire du domaine compris entre la courbe, l'axe des abscisses et les droites d'équations $x = a$ et $x = b$.
Elle s'exprime en **unités d'aire** (u.a.) : $1$ u.a. est l'aire du rectangle formé par une unité de chaque axe.
:::

` + AIRE + r`

• La lettre $x$ est **muette** : $\int_a^b f(x)\,dx = \int_a^b f(t)\,dt$. C'est un nombre.
• Un domaine sans largeur a une aire nulle : $\int_a^a f(x)\,dx = 0$.

:::exemple Avec une aire connue
Sous la droite $y = \dfrac{x}{2} + 1$, entre $0$ et $6$, le domaine est un trapèze de côtés parallèles $1$ et $4$ :
$$\int_0^6 \left(\frac{x}{2} + 1\right)dx = \frac{1 + 4}{2} \times 6 = 15$$
:::

Sous une ligne brisée ou une fonction en escalier, on découpe en rectangles, triangles et trapèzes.

:::question Une unité mesure $2$ cm en abscisse et $3$ cm en ordonnée. Que vaut $1$ u.a. ?
$2 \times 3 = 6$ cm². Une aire de $15$ u.a. mesure alors $90$ cm².
:::`
      },
      {
        title: '2. De l\'aire à la primitive',
        content: r`:::idee
Quand $x$ avance un peu, l'aire gagne une bande étroite, de hauteur proche de $f(x)$. L'aire augmente donc à la **vitesse** $f(x)$.
:::

` + BANDE + r`

:::theoreme
Soit $f$ une fonction continue et positive sur $[a ; b]$. La fonction $F : x \mapsto \int_a^x f(t)\,dt$ est la primitive de $f$ sur $[a ; b]$ qui s'annule en $a$ : $F' = f$ et $F(a) = 0$.
:::

:::corollaire Calculer une aire
Si $G$ est **une** primitive de $f$ sur $[a ; b]$ :
$$\int_a^b f(x)\,dx = \big[G(x)\big]_a^b = G(b) - G(a)$$
En effet, $G = F + C$ avec $C$ constante, donc $G(b) - G(a) = F(b) - F(a) = F(b)$.
:::

| Intégrale | Une primitive | Résultat |
|:-:|:-:|:-:|
| $\int_1^{10} \frac{2}{x}\,dx$ | $2\ln(x)$ | $2\ln(10)$ |
| $\int_0^{\ln(12)} e^x\,dx$ | $e^x$ | $12 - 1 = 11$ |
| $\int_0^1 e^{5x}\,dx$ | $\frac{1}{5}e^{5x}$ | $\frac{e^5 - 1}{5}$ |
| $\int_0^{\pi/4} \cos(x)\,dx$ | $\sin(x)$ | $\frac{\sqrt{2}}{2}$ |

:::demonstration Si $f$ est **croissante** (cas général admis)
1. Soit $h > 0$. L'aire de la bande entre $x$ et $x + h$ est $F(x + h) - F(x)$.
2. $f$ est croissante : cette bande, de largeur $h$, contient le rectangle de hauteur $f(x)$ et tient dans celui de hauteur $f(x + h)$. Donc $hf(x) \le F(x + h) - F(x) \le hf(x + h)$.
3. On divise par $h > 0$ :
$$f(x) \le \frac{F(x + h) - F(x)}{h} \le f(x + h)$$
4. Pour $h < 0$, la bande est à gauche de $x$ : les inégalités changent de sens.
5. $f$ est continue : $f(x + h)$ tend vers $f(x)$ quand $h$ tend vers $0$. D'après le théorème des gendarmes, le quotient aussi : $F'(x) = f(x)$.
:::

:::remarque Toute fonction $f$ continue sur un intervalle a des primitives
On l'admet. Idée, sur $[a ; b]$ : $f$ a un minimum $m$, et $f - m \ge 0$ a une primitive $H$. Alors $x \mapsto H(x) + mx$ convient pour $f$.
:::`
      },
      {
        title: '3. Quand la fonction n\'est pas toujours positive',
        content: r`:::definition
Soit $f$ continue sur un intervalle $I$, $F$ une primitive de $f$ sur $I$, $a$ et $b$ dans $I$ :
$$\int_a^b f(x)\,dx = F(b) - F(a)$$
Ce nombre ne dépend pas de la primitive choisie, et $x \mapsto \int_a^x f(t)\,dt$ est celle qui s'annule en $a$. Échanger les bornes change le signe : $\int_b^a f = -\int_a^b f$.
:::

Une intégrale peut donc être négative. Une aire, jamais.

:::propriete Avec $a \le b$
• Si $f \ge 0$ sur $[a ; b]$, l'aire entre la courbe et l'axe est $\int_a^b f(x)\,dx$.
• Si $f \le 0$ sur $[a ; b]$, cette aire est $-\int_a^b f(x)\,dx$.
• Si $f$ change de signe, l'intégrale est la somme des aires au-dessus de l'axe, **moins** celle des aires en dessous.
:::

` + SIGNES + r`

:::exemple
Pour $f(x) = x^2 - 4x + 3$, on prend $F(x) = \dfrac{x^3}{3} - 2x^2 + 3x$.
• De $0$ à $1$ : $F(1) - F(0) = \dfrac{4}{3}$. C'est l'aire.
• De $1$ à $2$ : $F(2) - F(1) = \dfrac{2}{3} - \dfrac{4}{3} = -\dfrac{2}{3}$. L'aire est $\dfrac{2}{3}$.

De $0$ à $2$, l'intégrale vaut $\dfrac{2}{3}$, mais l'aire coloriée vaut $\dfrac{4}{3} + \dfrac{2}{3} = 2$.
:::

:::question Une intégrale nulle signifie-t-elle que $f$ est nulle ?
Non : les aires au-dessus et en dessous de l'axe peuvent se compenser, comme pour $\int_{-1}^{1} x^3\,dx$.
:::`
      },
      {
        title: '4. Calculer et comparer sans primitive',
        content: r`:::propriete
Soient $f$ et $g$ continues sur un intervalle $I$ ; $a$, $b$, $c$ dans $I$ ; $k$ réel.
• **Relation de Chasles** : $\int_a^c f + \int_c^b f = \int_a^b f$.
• **Linéarité** : $\int_a^b (f + kg) = \int_a^b f + k\int_a^b g$.
• **Positivité**, si $a \le b$ : quand $f \ge 0$ sur $[a ; b]$, $\int_a^b f \ge 0$.
• **Croissance**, si $a \le b$ : quand $f \le g$ sur $[a ; b]$, $\int_a^b f \le \int_a^b g$.
:::

:::exemple Chasles et linéarité
Si $\int_1^4 f = 10$ et $\int_4^9 f = -3$, alors $\int_1^9 f = 10 - 3 = 7$.
Et $\int_1^9 (2f + 1) = 2 \times 7 + 8 = 22$, car $\int_1^9 1\,dx$ est l'aire d'un rectangle de côtés $8$ et $1$.
:::

:::methode Encadrer une intégrale
Si $m \le f(x) \le M$ pour tout $x$ de $[a ; b]$, alors
$$m(b - a) \le \int_a^b f(x)\,dx \le M(b - a)$$
Exemple : sur $[0 ; 2]$, $x \mapsto \dfrac{1}{1 + x^3}$ décroît de $1$ à $\dfrac{1}{9}$. Son intégrale est entre $\dfrac{2}{9}$ et $2$.
:::

:::question L'intégrale d'un produit est-elle le produit des intégrales ?
Non : $\int_0^1 x \times x\,dx = \dfrac{1}{3}$, mais $\int_0^1 x\,dx = \dfrac{1}{2}$, et $\dfrac{1}{2} \times \dfrac{1}{2} = \dfrac{1}{4}$.
:::`
      },
      {
        title: '5. La valeur moyenne d\'une fonction',
        content: r`:::definition
La **valeur moyenne** de $f$, continue sur $[a ; b]$ avec $a < b$, est le nombre
$$\mu = \frac{1}{b - a}\int_a^b f(x)\,dx$$
:::

Donc $\mu(b - a) = \int_a^b f(x)\,dx$. Si $f$ est positive, $\mu$ est la hauteur du rectangle de base $[a ; b]$ qui a la **même aire** que le domaine sous la courbe.

` + MOYENNE + r`

:::exemple
Ici, $f(x) = \dfrac{x^2}{3} + 1$ :
$$\mu = \frac{1}{3}\left[\frac{x^3}{9} + x\right]_0^3 = \frac{1}{3} \times (3 + 3) = 2$$
:::

:::propriete Dans une situation concrète
L'intégrale a pour unité le **produit** des unités des deux axes. Une vitesse en km/h, intégrée sur une durée en h, donne une distance en km. La valeur moyenne a la même unité que $f$ : ici, le km/h.
:::

:::question La valeur moyenne est-elle la moyenne de $f(a)$ et $f(b)$ ?
Oui pour une fonction affine, non en général. Ici, $\dfrac{1 + 4}{2} = 2{,}5$, et non $2$.
:::`
      },
      {
        title: '6. L\'aire entre deux courbes',
        content: r`:::propriete
Si $f \ge g$ sur $[a ; b]$, l'aire du domaine compris entre les deux courbes et les droites d'équations $x = a$ et $x = b$ est, en u.a. :
$$\int_a^b \big(f(x) - g(x)\big)\,dx$$
:::

L'écart entre les courbes est « celle du haut moins celle du bas ». Même si une courbe passe sous l'axe, la formule reste vraie.

` + ENTRE + r`

:::exemple
$f(x) = 4x - x^2$ et $g(x) = x^2 - 2x$. On a $f(x) - g(x) = 6x - 2x^2 = 2x(3 - x) \ge 0$ sur $[0 ; 3]$. L'aire est :
$$\left[3x^2 - \frac{2x^3}{3}\right]_0^3 = 27 - 18 = 9 \text{ u.a.}$$
:::

Si les courbes se croisent entre $a$ et $b$, on découpe à chaque intersection.`
      },
      {
        title: '7. L\'intégration par parties',
        content: r`:::idee
On ne voit pas de primitive de $x\cos(x)$. On échange l'intégrale contre une autre, plus simple.
:::

:::theoreme
Soient $u$ et $v$ dérivables sur $[a ; b]$, de dérivées continues :
$$\int_a^b u'v = \big[uv\big]_a^b - \int_a^b uv'$$
:::

:::demonstration
1. $uv$ est dérivable et $(uv)' = u'v + uv'$, qui est continue.
2. Donc $\int_a^b (u'v + uv') = \big[uv\big]_a^b$, et par linéarité $\int_a^b u'v + \int_a^b uv' = \big[uv\big]_a^b$.
3. On isole la première intégrale.
:::

:::methode Choisir $v$, la fonction à dériver
• S'il y a un **logarithme** : $v$ est le logarithme. Pour $\ln(x)$ seul, on écrit $1 \times \ln(x)$, avec $u'(x) = 1$.
• **Polynôme** fois exponentielle, sinus ou cosinus : $v$ est le polynôme, car dériver baisse son degré. Au degré $2$, on intègre deux fois par parties.
:::

:::exemple
Pour $I = \int_0^{\pi} x\cos(x)\,dx$, on pose $v(x) = x$ et $u'(x) = \cos(x)$. Alors $v'(x) = 1$ et $u(x) = \sin(x)$.
$$\begin{aligned} I &= \big[x\sin(x)\big]_0^{\pi} - \int_0^{\pi} \sin(x)\,dx \\ &= 0 - \big[-\cos(x)\big]_0^{\pi} \\ &= -(1 + 1) = -2 \end{aligned}$$
:::

:::question Faut-il intégrer $xe^{x^2}$ par parties ?
Non : une primitive est $\dfrac{1}{2}e^{x^2}$, car $(x^2)' = 2x$. On cherche d'abord une forme composée.
:::`
      },
      {
        title: '8. Approcher une intégrale par des rectangles',
        content: r`:::idee
On ne sait pas écrire une primitive de $e^{-x^2}$. On découpe $[a ; b]$ en $n$ bandes de largeur $h = \dfrac{b - a}{n}$, remplacées par des rectangles.
:::

` + RECTANGLES + r`

Ici, $f$ est **décroissante**. Avec sa valeur à droite de chaque bande, les rectangles restent sous la courbe ; avec sa valeur à gauche, ils la dépassent. D'où un encadrement : $0{,}68 < \int_0^1 e^{-x^2}\,dx < 0{,}81$. Pour une fonction croissante, c'est le contraire.

La somme des $f(x_i) \times h$ devient $\int f(x)\,dx$ : le signe $\int$ est un S allongé, comme « somme ».
` + PY_RECT + r`Ce programme prend les valeurs à gauche. Il affiche environ $0{,}778$ ; l'intégrale est proche de $0{,}747$. Avec plus de bandes, on s'en approche.

:::remarque Des méthodes plus précises
• **Milieux** : la hauteur est la valeur de $f$ au milieu de la bande.
• **Trapèzes** : on joint deux points voisins de la courbe par un segment.
• **Monte-Carlo** : voir le chapitre TS4.
:::

:::exemple L'algorithme de Brouncker
$\ln(2) = \int_1^2 \dfrac{1}{x}\,dx$. On remplit ce domaine de rectangles de plus en plus fins, d'aires $\dfrac{1}{1 \times 2}$, $\dfrac{1}{3 \times 4}$, $\dfrac{1}{5 \times 6}$, etc. La somme $B_n$ des $n$ premières vérifie
$$B_n \le \ln(2) \le B_n + \frac{1}{2n}$$
Elle tend donc vers $\ln(2)$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer une intégrale avec une primitive',
        example: r`Calculer $I = \int_{-1}^{2} (4x^3 + 6x^2)\,dx$ et $J = \int_0^1 x^2(x^3 + 1)^4\,dx$.`,
        steps: [
          r`**Chercher une primitive, et la contrôler en dérivant.** Pour $I$ : $F(x) = x^4 + 2x^3$.`,
          r`**Calculer $F(b) - F(a)$, avec des parenthèses.** $F(2) = 32$ et $F(-1) = 1 - 2 = -1$. Donc $I = 32 - (-1) = 33$. Pour retrouver une borne, on résout l'équation $F(b) - F(a) = I$.`,
          r`**Reconnaître une forme composée.** Pour $J$, $u(x) = x^3 + 1$ et $u'(x) = 3x^2$. La fonction est $\dfrac{1}{3}u'u^4$, de primitive $\dfrac{1}{3} \times \dfrac{u^5}{5}$.`,
          r`**Conclure.** $J = \left[\dfrac{(x^3 + 1)^5}{15}\right]_0^1 = \dfrac{2^5 - 1}{15} = \dfrac{31}{15}$.`
        ]
      },
      {
        title: 'Méthode : Calculer l\'aire entre deux courbes',
        example: r`Calculer l'aire comprise entre les courbes de $f(x) = x^3$ et $g(x) = 4x$ sur $[0 ; 3]$.`,
        steps: [
          r`**Étudier la position des courbes.** $g(x) - f(x) = x(4 - x^2)$ : positif sur $[0 ; 2]$, négatif sur $[2 ; 3]$. Les courbes se croisent en $2$.`,
          r`**Découper à l'intersection.** De $0$ à $2$ : $\int_0^2 (4x - x^3)\,dx = \left[2x^2 - \dfrac{x^4}{4}\right]_0^2 = 4$.`,
          r`**Changer l'ordre ensuite.** De $2$ à $3$, $f$ est au-dessus : $\left[\dfrac{x^4}{4} - 2x^2\right]_2^3 = \dfrac{9}{4} - (-4) = \dfrac{25}{4}$.`,
          r`**Additionner.** L'aire est $4 + \dfrac{25}{4} = \dfrac{41}{4}$ u.a.`
        ]
      },
      {
        title: 'Méthode : Calculer et interpréter une valeur moyenne',
        example: r`La vitesse d'un mobile est $v(t) = 6t - t^2$ (en m/s) pour $t \in [0 ; 6]$ (en s). Calculer sa vitesse moyenne sur $[0 ; 6]$.`,
        steps: [
          r`**Écrire la formule.** $\mu = \dfrac{1}{6 - 0}\int_0^6 v(t)\,dt$.`,
          r`**Calculer l'intégrale.** $\left[3t^2 - \dfrac{t^3}{3}\right]_0^6 = 108 - 72 = 36$. C'est la distance parcourue : $36$ m.`,
          r`**Diviser par la longueur de l'intervalle.** $\mu = \dfrac{36}{6} = 6$.`,
          r`**Interpréter.** La vitesse moyenne est $6$ m/s : à vitesse constante, on parcourrait aussi $36$ m en $6$ s.`
        ]
      },
      {
        title: 'Méthode : Calculer une intégrale avec l\'intégration par parties',
        example: r`Calculer $I = \int_1^e x^2\ln(x)\,dx$.`,
        steps: [
          r`**Choisir $v$ et $u'$.** Il y a un logarithme : $v(x) = \ln(x)$ et $u'(x) = x^2$.`,
          r`**Dériver $v$, chercher $u$.** $v'(x) = \dfrac{1}{x}$ et $u(x) = \dfrac{x^3}{3}$.`,
          r`**Écrire la formule, avec le signe moins.** $I = \left[\dfrac{x^3}{3}\ln(x)\right]_1^e - \int_1^e \dfrac{x^3}{3} \times \dfrac{1}{x}\,dx$.`,
          r`**Simplifier, puis calculer.** La nouvelle intégrale est $\int_1^e \dfrac{x^2}{3}\,dx = \left[\dfrac{x^3}{9}\right]_1^e = \dfrac{e^3 - 1}{9}$.`,
          r`**Conclure et contrôler.** $I = \dfrac{e^3}{3} - \dfrac{e^3 - 1}{9} = \dfrac{2e^3 + 1}{9} \approx 4{,}6$. C'est positif, comme $x^2\ln(x)$ sur $[1 ; e]$.`
        ]
      },
      {
        title: 'Méthode : Étudier une suite d\'intégrales',
        example: r`Pour $n \in \mathbb{N}$, on pose $I_n = \int_0^1 \dfrac{x^n}{x^2 + 7}\,dx$. Relier $I_{n+2}$ et $I_n$, puis étudier les variations et la limite de $(I_n)$.`,
        steps: [
          r`**Regrouper par linéarité.** $I_{n+2} + 7I_n = \int_0^1 \dfrac{x^n(x^2 + 7)}{x^2 + 7}\,dx = \int_0^1 x^n\,dx = \dfrac{1}{n + 1}$. Avec $e^x$ ou $\ln(x)$, on intègre plutôt par parties.`,
          r`**Comparer deux termes.** Sur $[0 ; 1]$, $x^{n+1} \le x^n$. On divise par $x^2 + 7 > 0$, puis on intègre : $I_{n+1} \le I_n$. $(I_n)$ est décroissante.`,
          r`**Encadrer la fonction, puis intégrer.** Sur $[0 ; 1]$, $x^2 + 7 \ge 7$, donc $0 \le \dfrac{x^n}{x^2 + 7} \le \dfrac{x^n}{7}$. Ainsi, $0 \le I_n \le \dfrac{1}{7(n + 1)}$.`,
          r`**Conclure.** $\dfrac{1}{7(n + 1)}$ tend vers $0$. D'après le théorème des gendarmes, $(I_n)$ tend vers $0$.`
        ]
      }
    ],
    traps: [
      r`**Confondre intégrale et aire.** Sous l'axe, l'intégrale est négative. Pour une aire, on découpe là où $f$ s'annule.`,
      r`**Oublier de chercher une primitive.** $\int_a^b f(x)\,dx$ n'est pas $f(b) - f(a)$, mais $F(b) - F(a)$.`,
      r`**Perdre le signe moins de l'intégration par parties.** Si la nouvelle intégrale est négative, on écrit des parenthèses.`,
      r`**Oublier de diviser par $b - a$** dans une valeur moyenne. L'intégrale seule est une aire, pas une hauteur.`
    ],
    recap: [
      r`Si $f \ge 0$, $\int_a^b f(x)\,dx$ est l'aire sous la courbe, en u.a.`,
      r`$\int_a^b f(x)\,dx = F(b) - F(a)$, où $F$ est une primitive de $f$.`,
      r`Sous l'axe, l'aire compte négativement dans l'intégrale.`,
      r`Valeur moyenne : $\mu = \dfrac{1}{b - a}\int_a^b f(x)\,dx$.`,
      r`Aire entre deux courbes : intégrale de « celle du haut moins celle du bas ».`,
      r`$\int_a^b u'v = \big[uv\big]_a^b - \int_a^b uv'$.`
    ],
    flashcards: avant.flashcards
  };
})();
