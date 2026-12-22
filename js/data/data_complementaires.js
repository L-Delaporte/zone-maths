/**
 * Terminale, option mathématiques complémentaires (programme de 2019) : cours, exercices rédigés, fiches et banque de DS.
 *   TC1 : lois uniforme discrète, géométrique, à densité, uniforme sur [a ; b], exponentielle
 *   TC2 : statistiques à deux variables, courbe de Lorenz et indice de Gini
 * Textes en String.raw : les commandes LaTeX s'écrivent avec une seule barre oblique inverse.
 * Figures calculées ici, sans identifiant SVG ; l'aria-label décrit exactement ce qui est tracé.
 * Contenu original.
 */
(function () {
  const r = String.raw;
  /** Bloc de code Python (l'accent grave ne peut pas figurer dans un String.raw) */
  const py = (...lines) => ['', '', '```python', ...lines, '```', ''].join('\n');

  // --- Figures -----------------------------------------------------------------------------------------------------
  const INK = 'var(--text-main, #0f172a)';
  const SOFT = 'var(--text-muted, #64748b)';
  const BLUE = 'var(--primary, #2563eb)';
  const RED = 'var(--danger, #dc2626)';
  const R = (v) => Math.round(v * 100) / 100;
  const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
  const txt = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 12.5}" font-weight="${o.w || 600}" fill="${o.c || INK}">${s}</text>`;
  const seg = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 1.6}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
  const dot = (x, y, c = INK, k = 3.6) => `<circle cx="${R(x)}" cy="${R(y)}" r="${k}" fill="${c}"/>`;
  const line = (P, o = {}) => `<path d="M ${P.map(([x, y]) => `${R(x)} ${R(y)}`).join(' L ')}${o.z ? ' Z' : ''}" fill="${o.f || 'none'}" fill-opacity="${o.o || 0.22}" stroke="${o.c || 'none'}" stroke-width="${o.w || 2.4}" stroke-linejoin="round"/>`;
  /** Graduations entières de a à b */
  const grad = (a, b, pas = 1) => Array.from({ length: Math.floor((b - a) / pas) + 1 }, (_, i) => [a + i * pas, String(a + i * pas)]);
  /** Repère : axes gradués ; tx et ty sont des listes de graduations [valeur, texte] */
  const repere = ({ w = 360, h = 220, xmin = 0, xmax, ymin = 0, ymax, tx = [], ty = [], nx = 'x', ny = 'y', grid = false }) => {
    const X = (x) => 46 + (x - xmin) / (xmax - xmin) * (w - 70), Y = (y) => h - 30 - (y - ymin) / (ymax - ymin) * (h - 54);
    let b = '';
    tx.forEach(([v, s]) => { b += (grid ? seg(X(v), Y(ymin), X(v), Y(ymax), { c: SOFT, w: 0.4 }) : '') + seg(X(v), Y(ymin), X(v), Y(ymin) + 5) + txt(X(v), Y(ymin) + 18, s); });
    ty.forEach(([v, s]) => { b += (grid ? seg(X(xmin), Y(v), X(xmax), Y(v), { c: SOFT, w: 0.4 }) : '') + seg(X(xmin) - 5, Y(v), X(xmin), Y(v)) + txt(X(xmin) - 8, Y(v) + 4, s, { a: 'end' }); });
    b += seg(X(xmin), Y(ymin), X(xmax) + 10, Y(ymin)) + seg(X(xmin), Y(ymin), X(xmin), Y(ymax) - 8);
    b += txt(X(xmax) + 8, Y(ymin) - 7, nx, { a: 'end', c: SOFT }) + txt(X(xmin) + 6, Y(ymax) - 4, ny, { a: 'start', c: SOFT });
    return { X, Y, b, w, h };
  };
  /** Courbe d'une densité f, tracée de x0 à x1, avec l'aire coloriée de aire[0] à aire[1] */
  const densite = (label, { f, x0, x1, aire, plus = () => '', ...o }) => {
    const p = repere(o), N = 60;
    const pts = (a, b) => Array.from({ length: N + 1 }, (_, i) => a + (b - a) * i / N).map((x) => [p.X(x), p.Y(f(x))]);
    let b = '';
    if (aire) b += line([[p.X(aire[0]), p.Y(0)], ...pts(aire[0], aire[1]), [p.X(aire[1]), p.Y(0)]], { f: BLUE, z: true })
      + aire.map((v) => seg(p.X(v), p.Y(0), p.X(v), p.Y(f(v)), { c: BLUE, d: '4 3' })).join('');
    b += p.b + line(pts(x0, x1), { c: BLUE }) + plus(p);
    return svg(p.w, p.h, label, b);
  };
  /** Nuage de points P ; facultatifs : droite [a, b] tracée de x = de à x = a, écarts verticaux, point moyen G */
  const nuage = (label, { P, droite, ecarts, G, de, a, ...o }) => {
    const p = repere({ grid: true, ...o });
    let b = p.b;
    if (droite) {
      const [m, q] = droite, y = (x) => m * x + q;
      b += seg(p.X(de), p.Y(y(de)), p.X(a), p.Y(y(a)), { c: BLUE, w: 2.4 });
      if (ecarts) b += P.map(([u, v]) => seg(p.X(u), p.Y(v), p.X(u), p.Y(y(u)), { c: RED, w: 2.2, d: '4 3' })).join('');
    }
    b += P.map(([u, v]) => dot(p.X(u), p.Y(v))).join('');
    if (G) b += dot(p.X(G[0]), p.Y(G[1]), RED, 4.6) + txt(p.X(G[0]) - 8, p.Y(G[1]) - 8, 'G', { c: RED, w: 700, a: 'end' });
    return svg(p.w, p.h, label, b);
  };
  const POURCENT = Array.from({ length: 11 }, (_, i) => [i / 10, `${10 * i} %`]);
  /** Courbe de Lorenz : fonction f, ou points P reliés ; première bissectrice en pointillés ; aire entre les deux si demandée */
  const lorenz = (label, { f, P, aire }) => {
    const p = repere({ w: 330, h: 300, xmax: 1, ymax: 1, tx: POURCENT.map(([v, s], i) => [v, i % 2 ? '' : s]), ty: POURCENT.slice(1), nx: 'population', ny: 'richesse', grid: true });
    const Q = (P || Array.from({ length: 51 }, (_, i) => [i / 50, f(i / 50)])).map(([x, y]) => [p.X(x), p.Y(y)]);
    return svg(p.w, p.h, label, (aire ? line(Q, { f: BLUE, z: true }) : '') + p.b + seg(p.X(0), p.Y(0), p.X(1), p.Y(1), { c: SOFT, d: '6 4', w: 1.8 }) + line(Q, { c: BLUE }) + (P ? Q.map(([x, y]) => dot(x, y, BLUE)).join('') : ''));
  };

  // =================================================================================================================
  // TC1 : cours
  // =================================================================================================================
  const FIG_GEO = (() => {
    const p = repere({ xmax: 10.6, ymax: 0.33, h: 200, tx: grad(1, 10), ty: [[0.1, '0,1'], [0.2, '0,2'], [0.3, '0,3']], nx: 'k', ny: 'P(X = k)' });
    return svg(p.w, p.h, 'Diagramme en bâtons de la loi géométrique de paramètre 0,3, pour k de 1 à 10. Le premier bâton a pour hauteur 0,3 ; la hauteur de chaque bâton est égale à 0,7 fois celle du précédent.', p.b + Array.from({ length: 10 }, (_, i) => seg(p.X(i + 1), p.Y(0), p.X(i + 1), p.Y(0.3 * Math.pow(0.7, i)), { c: BLUE, w: 6 })).join(''));
  })();
  const FIG_EXPO = densite('Courbe de la densité de la loi exponentielle de paramètre 0,5, de x = 0 à x = 8. Elle part du point (0 ; 0,5) et décroît vers l\'axe des abscisses. L\'aire sous la courbe entre x = 1 et x = 3 est coloriée.', {
    f: (x) => 0.5 * Math.exp(-0.5 * x), x0: 0, x1: 8, aire: [1, 3], xmax: 8, ymax: 0.55, tx: grad(0, 8), ty: [[0.25, '0,25'], [0.5, '0,5']],
    plus: (p) => seg(p.X(2.3), p.Y(0.09), p.X(3.4), p.Y(0.24), { c: SOFT, w: 1.2 }) + txt(p.X(3.5), p.Y(0.25), 'P(1 ≤ X ≤ 3)', { w: 700, a: 'start' })
  });
  const FIG_UNIF = densite('Densité de la loi uniforme sur [2 ; 7] : segment horizontal à la hauteur 0,2 entre x = 2 et x = 7. L\'aire du rectangle situé entre x = 3 et x = 6 est coloriée.', {
    f: () => 0.2, x0: 2, x1: 7, aire: [3, 6], xmax: 8, ymax: 0.28, h: 180, tx: grad(0, 8), ty: [[0.2, '0,2']],
    plus: (p) => txt(p.X(4.5), p.Y(0.09), 'P(3 ≤ X ≤ 6)', { w: 700 })
  });

  const COURS_TC1 = {
    title: 'TC1 : Lois à densité, loi uniforme, loi exponentielle et loi géométrique (maths complémentaires)',
    domain: 'Probabilités et Statistiques',
    objectives: [
      r`Utiliser la loi uniforme sur $\{1 ; 2 ; \dots ; n\}$ et son espérance $\frac{n + 1}{2}$.`,
      r`Reconnaître une loi géométrique, calculer $P(X = k)$ et $P(X > k)$, utiliser son espérance $\frac{1}{p}$.`,
      r`Déterminer si une fonction est une densité de probabilité et voir une probabilité comme une **aire**.`,
      r`Calculer l'espérance et la variance d'une loi à densité à l'aide d'une intégrale.`,
      r`Utiliser la loi uniforme sur $[a ; b]$ : densité, fonction de répartition, espérance et variance.`,
      r`Utiliser la loi exponentielle de paramètre $\lambda$ : densité, fonction de répartition, espérance $\frac{1}{\lambda}$.`,
      r`Reconnaître et utiliser l'**absence de mémoire**, dans le cas discret (loi géométrique) et continu (loi exponentielle).`,
      'Simuler ces lois en Python à partir de la fonction random.'
    ],
    keyPoints: [
      {
        title: r`1. Loi uniforme sur $\{1 ; 2 ; \dots ; n\}$`,
        content: r`La variable aléatoire $X$ suit la **loi uniforme sur $\{1 ; 2 ; \dots ; n\}$** quand les $n$ valeurs sont équiprobables : pour tout entier $k$ de $1$ à $n$,
$$P(X = k) = \frac{1}{n}.$$
• **Espérance** : $E(X) = \dfrac{n + 1}{2}$.
• **Démonstration.** $E(X) = \dfrac{1}{n}(1 + 2 + \dots + n) = \dfrac{1}{n} \times \dfrac{n(n + 1)}{2} = \dfrac{n + 1}{2}$.
• **Exemple** : pour un dé équilibré à $6$ faces, $n = 6$ et $E(X) = \dfrac{7}{2} = 3{,}5$. L'espérance n'est pas forcément une valeur que $X$ peut prendre.`
      },
      {
        title: '2. Loi géométrique : le rang du premier succès',
        content: r`On répète, de façon **identique et indépendante**, une épreuve de Bernoulli de paramètre $p$, avec $0 < p < 1$. On note $X$ le **rang du premier succès**. On dit que $X$ suit la **loi géométrique de paramètre $p$**.
• $X$ prend pour valeurs tous les entiers $1$, $2$, $3$, … sans limite. Pour tout entier $k \ge 1$,
$$P(X = k) = (1 - p)^{k - 1} \times p.$$
En effet, $X = k$ signifie : $k - 1$ échecs, puis un succès.
• **Dépasser le rang $k$** : $P(X > k) = (1 - p)^k$. En effet, $X > k$ signifie que les $k$ premiers essais sont des échecs. On en déduit $P(X \le k) = 1 - (1 - p)^k$.
• **Espérance** (admise) : $E(X) = \dfrac{1}{p}$.` + FIG_GEO + r`La figure représente la loi géométrique de paramètre $p = 0{,}3$. Chaque bâton s'obtient en multipliant le précédent par $1 - p$ : les probabilités forment une **suite géométrique**, d'où le nom de la loi. Leur somme vaut $1$, car $(1 - p)^k$ tend vers $0$ quand $k$ tend vers $+\infty$.
• **Exemple** : on lance un dé équilibré jusqu'au premier six. Ici $p = \frac{1}{6}$ : $P(X = 3) = \left(\frac{5}{6}\right)^2 \times \frac{1}{6} = \frac{25}{216}$ et il faut en moyenne $E(X) = 6$ lancers.`
      },
      {
        title: '3. Loi géométrique et absence de mémoire',
        content: r`**Propriété.** Si $X$ suit une loi géométrique, alors pour tous entiers naturels $m$ et $n$,
$$P_{X > m}(X > m + n) = P(X > n).$$
Après $m$ échecs, tout se passe comme si l'on recommençait à zéro : les essais passés ne changent rien aux chances futures.
• **Démonstration.** L'événement $X > m + n$ est inclus dans $X > m$, donc
$$P_{X > m}(X > m + n) = \frac{P(X > m + n)}{P(X > m)} = \frac{(1 - p)^{m + n}}{(1 - p)^m} = (1 - p)^n = P(X > n).$$
• **Réciproque (propriété caractéristique).** Soit $X$ une variable aléatoire à valeurs dans $\{1 ; 2 ; 3 ; \dots\}$, sans mémoire, avec $0 < P(X = 1) < 1$. Posons $q = P(X > 1)$. Pour $m = k$ et $n = 1$, la propriété donne $P(X > k + 1) = q \times P(X > k)$. La suite des $P(X > k)$ est donc géométrique de raison $q$ et de premier terme $P(X > 0) = 1$ : $P(X > k) = q^k$. Alors $P(X = k) = P(X > k - 1) - P(X > k) = q^{k - 1}(1 - q)$ : $X$ suit la loi géométrique de paramètre $1 - q$.`
      },
      {
        title: '4. Loi à densité : une probabilité est une aire',
        content: r`Une durée ou une longueur peut prendre toutes les valeurs d'un intervalle $I$. On ne peut plus donner la probabilité de chaque valeur : on décrit la loi par une fonction.
• **Densité.** Une fonction $f$ est une **densité de probabilité** sur l'intervalle $I$ si elle est **continue** et **positive** sur $I$, et si l'**aire totale** sous sa courbe vaut $1$. Sur $I = [a ; b]$, cette dernière condition s'écrit $\displaystyle\int_a^b f(x)\,dx = 1$.
• **Probabilité.** Pour $c$ et $d$ dans $I$ avec $c \le d$ : $P(c \le X \le d) = \displaystyle\int_c^d f(x)\,dx$.` + FIG_EXPO + r`La figure représente la densité $f(x) = 0{,}5e^{-0{,}5x}$ sur $[0 ; +\infty[$ : c'est la loi exponentielle de paramètre $\lambda = 0{,}5$, étudiée au point 7.
• **Une valeur isolée a une probabilité nulle** : $P(X = c) = \displaystyle\int_c^c f(x)\,dx = 0$. On peut donc remplacer $\le$ par $<$ sans changer la probabilité.
• **Fonction de répartition** : $F(x) = P(X \le x)$. Elle est croissante, à valeurs dans $[0 ; 1]$, et $P(c \le X \le d) = F(d) - F(c)$. À l'intérieur de $I$, $F$ est dérivable et $F'(x) = f(x)$.
• **Intervalle $[0 ; +\infty[$** : l'aire totale est la limite de $\displaystyle\int_0^t f(x)\,dx$ quand $t$ tend vers $+\infty$.`
      },
      {
        title: '5. Espérance et variance d\'une loi à densité',
        content: r`Si $X$ a pour densité $f$ sur $[a ; b]$ :
$$E(X) = \int_a^b x\,f(x)\,dx \qquad\text{et}\qquad V(X) = \int_a^b \big(x - E(X)\big)^2 f(x)\,dx.$$
• Ces formules ressemblent au cas discret : la somme devient une intégrale, et $P(X = x_i)$ devient $f(x)\,dx$.
• **Pour calculer** : en développant le carré, on obtient $V(X) = \displaystyle\int_a^b x^2 f(x)\,dx - \big(E(X)\big)^2$. L'**écart type** est $\sigma(X) = \sqrt{V(X)}$.
• **Intervalle $[0 ; +\infty[$** : l'espérance est la limite de $\displaystyle\int_0^t x\,f(x)\,dx$ quand $t$ tend vers $+\infty$, si cette limite existe.
• **Exemple** : $f(x) = 2x$ sur $[0 ; 1]$. $E(X) = \displaystyle\int_0^1 2x^2\,dx = \frac{2}{3}$, puis $V(X) = \displaystyle\int_0^1 2x^3\,dx - \left(\frac{2}{3}\right)^2 = \frac{1}{2} - \frac{4}{9} = \frac{1}{18}$.`
      },
      {
        title: r`6. Loi uniforme sur $[a ; b]$`,
        content: r`Choisir un nombre au hasard dans $[a ; b]$, avec $a < b$, sans favoriser aucune zone, c'est utiliser la **loi uniforme sur $[a ; b]$**. Sa densité est constante :
$$f(x) = \frac{1}{b - a} \quad\text{pour } x \in [a ; b].$$` + FIG_UNIF + r`• **Probabilité** : pour $a \le c \le d \le b$, $P(c \le X \le d) = \dfrac{d - c}{b - a}$ (longueur favorable sur longueur totale).
• **Fonction de répartition** : $F(x) = \dfrac{x - a}{b - a}$ pour $x \in [a ; b]$. Sur $[0 ; 1]$ : $f(x) = 1$ et $F(x) = x$.
• **Espérance** : $E(X) = \dfrac{a + b}{2}$, le milieu de l'intervalle. **Variance** : $V(X) = \dfrac{(b - a)^2}{12}$.
• **Démonstration de l'espérance.** $E(X) = \displaystyle\int_a^b \frac{x}{b - a}\,dx = \frac{1}{b - a} \times \frac{b^2 - a^2}{2} = \frac{a + b}{2}$.
• **Exemple** (figure) : sur $[2 ; 7]$, $f(x) = \frac{1}{5}$, $P(3 \le X \le 6) = \frac{3}{5}$, $E(X) = 4{,}5$ et $V(X) = \frac{25}{12}$.`
      },
      {
        title: '7. Loi exponentielle',
        content: r`Soit $\lambda$ un réel strictement positif. La **loi exponentielle de paramètre $\lambda$** a pour densité $f(x) = \lambda e^{-\lambda x}$ sur $[0 ; +\infty[$.
• **C'est bien une densité** : $f$ est continue et positive, et $\displaystyle\int_0^t \lambda e^{-\lambda x}\,dx = \Big[-e^{-\lambda x}\Big]_0^t = 1 - e^{-\lambda t}$, qui tend vers $1$ quand $t$ tend vers $+\infty$.
• **Fonction de répartition** : pour $t \ge 0$, $P(X \le t) = 1 - e^{-\lambda t}$, donc $P(X > t) = e^{-\lambda t}$.
• **Entre deux valeurs** : pour $0 \le c \le d$, $P(c \le X \le d) = e^{-\lambda c} - e^{-\lambda d}$.
• **Espérance** : $E(X) = \dfrac{1}{\lambda}$. Le paramètre $\lambda$ est donc l'inverse de la durée moyenne.
• **Démonstration de l'espérance.** La fonction $G(x) = -\left(x + \frac{1}{\lambda}\right)e^{-\lambda x}$ a pour dérivée $G'(x) = -e^{-\lambda x} + \lambda\left(x + \frac{1}{\lambda}\right)e^{-\lambda x} = \lambda x e^{-\lambda x}$. Donc $\displaystyle\int_0^t \lambda x e^{-\lambda x}\,dx = \frac{1}{\lambda} - \left(t + \frac{1}{\lambda}\right)e^{-\lambda t}$. On admet que $t e^{-\lambda t}$ tend vers $0$ quand $t$ tend vers $+\infty$ : la limite est $\frac{1}{\lambda}$.`
      },
      {
        title: '8. Loi exponentielle et absence de mémoire',
        content: r`**Propriété.** Si $T$ suit une loi exponentielle, alors pour tous réels positifs $s$ et $t$,
$$P_{T > s}(T > s + t) = P(T > t).$$
• **Démonstration.** $\dfrac{P(T > s + t)}{P(T > s)} = \dfrac{e^{-\lambda(s + t)}}{e^{-\lambda s}} = e^{-\lambda t}$.
• **Interprétation** : si un appareil suit ce modèle et fonctionne encore au bout de $s$ heures, sa durée de vie **restante** a la même loi que celle d'un appareil neuf. Il ne s'use pas.
• **Quand l'utiliser ?** Désintégration d'un atome radioactif, durée entre deux appels, durée de vie d'un composant électronique. Pour un moteur ou un être vivant qui vieillit, ce modèle convient mal.
• **Demi-vie (médiane)** : la durée $t$ telle que $P(T \le t) = \frac{1}{2}$ vérifie $e^{-\lambda t} = \frac{1}{2}$, soit $t = \dfrac{\ln 2}{\lambda}$. Elle est plus petite que l'espérance, car $\ln 2 \approx 0{,}69 < 1$.`
      },
      {
        title: '9. Du continu au discret, et simulations en Python',
        content: r`**Discrétiser.** Si $T$ suit la loi exponentielle de paramètre $\lambda$ et si l'on arrondit $T$ à l'entier **supérieur**, on obtient une variable $N$ de loi **géométrique** de paramètre $p = 1 - e^{-\lambda}$. En effet, $P(N > k) = P(T > k) = e^{-\lambda k} = \left(e^{-\lambda}\right)^k$.
**Simuler.** L'appel random() renvoie un nombre que l'on modélise par la loi uniforme sur $[0 ; 1]$ (la valeur $1$ n'est jamais atteinte).` + py(
          'from random import random',
          'from math import log',
          '',
          'def de(n):                  # loi uniforme sur {1, ..., n}',
          '    return int(n * random()) + 1',
          '',
          'def geometrique(p):         # rang du premier succès',
          '    k = 1',
          '    while random() >= p:    # échec, de probabilité 1 - p',
          '        k = k + 1',
          '    return k',
          '',
          'def exponentielle(a):       # loi exponentielle de paramètre a',
          '    return -log(1 - random()) / a') + r`
**Pourquoi la dernière fonction convient-elle ?** Si $U$ suit la loi uniforme sur $[0 ; 1]$ et $T = -\frac{1}{\lambda}\ln(1 - U)$, alors $T \le t$ équivaut à $1 - U \ge e^{-\lambda t}$, donc à $U \le 1 - e^{-\lambda t}$. Ainsi $P(T \le t) = 1 - e^{-\lambda t}$ : c'est la loi exponentielle.`
      },
      {
        title: '10. Pour aller plus loin (non exigible)',
        content: r`Ces trois variances complètent le tableau, mais elles ne sont pas au programme :
• loi uniforme sur $\{1 ; \dots ; n\}$ : $V(X) = \dfrac{n^2 - 1}{12}$ ;
• loi géométrique de paramètre $p$ : $V(X) = \dfrac{1 - p}{p^2}$ ;
• loi exponentielle de paramètre $\lambda$ : $V(X) = \dfrac{1}{\lambda^2}$, donc l'écart type est égal à l'espérance.

**Le paradoxe de l'inspection** se comprend avec la loi uniforme : quand les bus passent à intervalles irréguliers, un voyageur qui arrive au hasard tombe plus souvent dans un **long** intervalle que dans un court. Son attente moyenne dépasse donc la moitié de l'intervalle moyen.`
      }
    ],
    methods: [
      {
        title: 'Méthode : Reconnaître et utiliser une loi géométrique',
        example: r`Un joueur réussit chaque tir avec la probabilité $0{,}2$, indépendamment des autres. Soit $X$ le nombre de tirs jusqu'au premier tir réussi. Calculer $P(X = 4)$, $P(X > 5)$ et le nombre moyen de tirs.`,
        steps: [
          r`**Étape 1 (Loi)** : on répète une épreuve de Bernoulli de paramètre $p = 0{,}2$, de façon identique et indépendante, et $X$ est le rang du premier succès. $X$ suit donc la loi géométrique de paramètre $0{,}2$.`,
          r`**Étape 2 (Rang exact)** : trois échecs puis un succès : $P(X = 4) = 0{,}8^3 \times 0{,}2 = 0{,}1024$.`,
          r`**Étape 3 (Rang dépassé)** : les cinq premiers tirs sont manqués : $P(X > 5) = 0{,}8^5 = 0{,}32768 \approx 0{,}328$.`,
          r`**Étape 4 (Espérance)** : $E(X) = \frac{1}{0{,}2} = 5$. En moyenne, il faut $5$ tirs pour obtenir le premier tir réussi.`
        ]
      },
      {
        title: 'Méthode : Montrer qu\'une fonction est une densité',
        example: r`Soit $f(x) = \frac{3}{4}(1 - x^2)$ sur $[-1 ; 1]$. Montrer que $f$ est une densité, puis calculer $P\left(0 \le X \le \frac{1}{2}\right)$ pour une variable aléatoire $X$ de densité $f$.`,
        steps: [
          r`**Étape 1 (Continuité)** : $f$ est une fonction polynôme, donc elle est continue sur $[-1 ; 1]$.`,
          r`**Étape 2 (Signe)** : pour $x \in [-1 ; 1]$, $x^2 \le 1$, donc $1 - x^2 \ge 0$ et $f(x) \ge 0$.`,
          r`**Étape 3 (Aire totale)** : une primitive de $f$ est $H(x) = \frac{3}{4}\left(x - \frac{x^3}{3}\right)$. $\displaystyle\int_{-1}^{1} f(x)\,dx = H(1) - H(-1) = \frac{1}{2} - \left(-\frac{1}{2}\right) = 1$. Donc $f$ est une densité.`,
          r`**Étape 4 (Probabilité)** : $P\left(0 \le X \le \frac{1}{2}\right) = H\left(\frac{1}{2}\right) - H(0) = \frac{3}{4}\left(\frac{1}{2} - \frac{1}{24}\right) = \frac{3}{4} \times \frac{11}{24} = \frac{11}{32}$.`
        ]
      },
      {
        title: 'Méthode : Calculer l\'espérance et la variance d\'une loi à densité',
        example: r`Une variable $X$ a pour densité $f(x) = \frac{x}{18}$ sur $[0 ; 6]$. Calculer $E(X)$ et $V(X)$.`,
        steps: [
          r`**Étape 1 (Espérance)** : $E(X) = \displaystyle\int_0^6 x \times \frac{x}{18}\,dx = \left[\frac{x^3}{54}\right]_0^6 = \frac{216}{54} = 4$.`,
          r`**Étape 2 (Intégrale de $x^2 f(x)$)** : $\displaystyle\int_0^6 \frac{x^3}{18}\,dx = \left[\frac{x^4}{72}\right]_0^6 = \frac{1\,296}{72} = 18$.`,
          r`**Étape 3 (Variance)** : $V(X) = 18 - 4^2 = 2$, donc $\sigma(X) = \sqrt{2} \approx 1{,}41$.`,
          r`**Contrôle** : la densité augmente avec $x$, il est donc normal que l'espérance dépasse le milieu $3$ de l'intervalle.`
        ]
      },
      {
        title: 'Méthode : Calculer avec une loi exponentielle',
        example: r`La durée de vie $T$ d'un composant, en années, suit une loi exponentielle d'espérance $8$. Calculer la probabilité qu'il dure entre $2$ et $10$ ans, puis la probabilité qu'il dure encore au moins $6$ ans sachant qu'il fonctionne depuis $4$ ans.`,
        steps: [
          r`**Étape 1 (Paramètre)** : $E(T) = \frac{1}{\lambda} = 8$, donc $\lambda = \frac{1}{8} = 0{,}125$.`,
          r`**Étape 2 (Entre deux valeurs)** : $P(2 \le T \le 10) = e^{-0{,}125 \times 2} - e^{-0{,}125 \times 10} = e^{-0{,}25} - e^{-1{,}25} \approx 0{,}492$.`,
          r`**Étape 3 (Absence de mémoire)** : $P_{T \ge 4}(T \ge 10) = P(T \ge 6) = e^{-0{,}75} \approx 0{,}472$. Les $4$ années déjà passées n'interviennent pas.`
        ]
      },
      {
        title: r`Méthode : Trouver $\lambda$ ou une durée à partir d'une probabilité`,
        example: r`La durée $T$ entre deux appels, en minutes, suit une loi exponentielle de paramètre $\lambda$ et $P(T \le 3) = 0{,}4$. Déterminer $\lambda$, puis la durée $t$ telle que $P(T > t) = 0{,}1$.`,
        steps: [
          r`**Étape 1 (Équation)** : $1 - e^{-3\lambda} = 0{,}4$, donc $e^{-3\lambda} = 0{,}6$.`,
          r`**Étape 2 (Logarithme)** : $-3\lambda = \ln(0{,}6)$, donc $\lambda = -\frac{\ln(0{,}6)}{3} \approx 0{,}170$.`,
          r`**Étape 3 (Durée)** : $e^{-\lambda t} = 0{,}1$ donne $t = -\frac{\ln(0{,}1)}{\lambda} = \frac{3\ln(0{,}1)}{\ln(0{,}6)} \approx 13{,}5$ minutes.`,
          r`**Contrôle** : $\lambda$ doit être positif. Comme $\ln(0{,}6) < 0$, le signe « moins » est bien nécessaire.`
        ]
      },
      {
        title: 'Méthode : Trouver le nombre minimal d\'essais',
        example: r`Un robot tente d'attraper une pièce. Chaque essai réussit avec la probabilité $0{,}05$, indépendamment des autres. Combien d'essais faut-il prévoir pour que le premier succès arrive à temps avec une probabilité d'au moins $0{,}9$ ?`,
        steps: [
          r`**Étape 1 (Traduction)** : le rang $X$ du premier succès suit la loi géométrique de paramètre $0{,}05$. On cherche le plus petit entier $n$ tel que $P(X \le n) \ge 0{,}9$.`,
          r`**Étape 2 (Inéquation)** : $1 - 0{,}95^n \ge 0{,}9 \iff 0{,}95^n \le 0{,}1 \iff n\ln(0{,}95) \le \ln(0{,}1)$.`,
          r`**Étape 3 (Résolution)** : $\ln(0{,}95) < 0$, donc le sens change : $n \ge \frac{\ln(0{,}1)}{\ln(0{,}95)} \approx 44{,}9$.`,
          r`**Conclusion** : il faut prévoir au moins $45$ essais. Contrôle : $0{,}95^{44} \approx 0{,}105 > 0{,}1$ et $0{,}95^{45} \approx 0{,}099 \le 0{,}1$.`
        ]
      }
    ],
    traps: [
      r`⚠️ **Densité et probabilité** : $f(x)$ n'est pas une probabilité et peut dépasser $1$. Sur $[0 ; 0{,}5]$, la loi uniforme a pour densité $2$. Seule l'**aire** est une probabilité.`,
      r`⚠️ **$P(X > k)$ et $P(X \ge k)$** : elles sont égales pour une loi à densité, mais **différentes** pour une loi géométrique : $P(X > k) = (1 - p)^k$ et $P(X \ge k) = (1 - p)^{k - 1}$.`,
      r`⚠️ **L'exposant de la loi géométrique** : pour un premier succès au rang $k$, il y a $k - 1$ échecs, et non $k$.`,
      r`⚠️ **Le paramètre $\lambda$ n'est pas la durée moyenne** : une durée de vie moyenne de $5$ ans correspond à $\lambda = \frac{1}{5} = 0{,}2$ par an. Garde la même unité de temps partout.`,
      r`⚠️ **Espérance et médiane** : pour une loi exponentielle, $P(T > E(T)) = e^{-1} \approx 0{,}37$. Moins de la moitié des appareils atteignent la durée de vie moyenne.`,
      r`⚠️ **« Ça va bien finir par tomber »** : après $10$ échecs, la probabilité de réussir l'essai suivant est toujours $p$. C'est exactement l'absence de mémoire.`,
      r`⚠️ **Une densité doit être positive** : une fonction dont l'intégrale vaut $1$, mais qui prend des valeurs négatives, n'est pas une densité.`
    ],
    flashcards: [
      { q: r`Loi uniforme sur $\{1 ; 2 ; \dots ; n\}$ : que valent $P(X = k)$ et $E(X)$ ?`, a: r`$P(X = k) = \dfrac{1}{n}$ et $E(X) = \dfrac{n + 1}{2}$.` },
      { q: 'Que compte une variable aléatoire de loi géométrique ?', a: r`Le **rang du premier succès** quand on répète une épreuve de Bernoulli de façon identique et indépendante.` },
      { q: r`$X$ suit la loi géométrique de paramètre $p$. Que vaut $P(X = k)$ ?`, a: r`$(1 - p)^{k - 1} \times p$ : $k - 1$ échecs, puis un succès.` },
      { q: r`$X$ suit la loi géométrique de paramètre $p$. Que vaut $P(X > k)$ ?`, a: r`$(1 - p)^k$ : les $k$ premiers essais sont des échecs.` },
      { q: r`Quelle est l'espérance d'une loi géométrique de paramètre $p$ ?`, a: r`$E(X) = \dfrac{1}{p}$. Avec $p = 0{,}1$, il faut en moyenne $10$ essais.` },
      { q: 'Quelles conditions doit remplir une densité sur un intervalle ?', a: r`Être **continue**, **positive**, et avoir une aire totale sous la courbe égale à $1$.` },
      { q: r`$X$ a pour densité $f$. Comment calcule-t-on $P(c \le X \le d)$ ?`, a: r`Par une aire : $\displaystyle\int_c^d f(x)\,dx$.` },
      { q: r`Pour une loi à densité, que vaut $P(X = c)$ ?`, a: r`$0$. C'est pourquoi $P(X \le c) = P(X < c)$.` },
      { q: r`$X$ a pour densité $f$ sur $[a ; b]$. Comment calcule-t-on $E(X)$ ?`, a: r`$E(X) = \displaystyle\int_a^b x\,f(x)\,dx$.` },
      { q: r`Loi uniforme sur $[a ; b]$ : densité, espérance, variance ?`, a: r`$f(x) = \dfrac{1}{b - a}$, $E(X) = \dfrac{a + b}{2}$, $V(X) = \dfrac{(b - a)^2}{12}$.` },
      { q: r`Loi exponentielle de paramètre $\lambda$ : quelle est la densité ?`, a: r`$f(x) = \lambda e^{-\lambda x}$ sur $[0 ; +\infty[$.` },
      { q: r`$T$ suit la loi exponentielle de paramètre $\lambda$. Que valent $P(T \le t)$ et $P(T > t)$ pour $t \ge 0$ ?`, a: r`$P(T \le t) = 1 - e^{-\lambda t}$ et $P(T > t) = e^{-\lambda t}$.` },
      { q: r`La durée moyenne donnée par une loi exponentielle est $20$ minutes. Quel est son paramètre ?`, a: r`$\lambda = \dfrac{1}{20} = 0{,}05$ par minute.` },
      { q: 'Que signifie « loi sans mémoire » ?', a: r`$P_{T > s}(T > s + t) = P(T > t)$ : avoir déjà attendu $s$ ne change pas la loi de l'attente qui reste.` },
      { q: r`Quelle est la médiane (demi-vie) d'une loi exponentielle de paramètre $\lambda$ ?`, a: r`$\dfrac{\ln 2}{\lambda}$, solution de $e^{-\lambda t} = \dfrac{1}{2}$.` },
      { q: 'Quelles sont les deux lois sans mémoire du programme ?', a: r`La loi **géométrique** (temps compté en nombre d'essais) et la loi **exponentielle** (temps continu).` }
    ]
  };

  // =================================================================================================================
  // TC1 : exercices rédigés
  // =================================================================================================================
  const EXOS_TC1 = [
    {
      id: 'TC1-1', tier: 1, title: 'Un billet de tombola', skill: 'Utiliser une loi uniforme discrète',
      statement: r`Une tombola vend $60$ billets numérotés de $1$ à $60$. Un seul billet est tiré au sort et tous ont la même chance de sortir. Quelle est la probabilité que le numéro tiré soit un multiple de $8$ ?` + '\n\n*Écrire une fraction irréductible.*',
      answer: '7/60', placeholder: 'Une fraction',
      hint1: r`Écris la liste des multiples de $8$ compris entre $1$ et $60$, puis compte-les.`,
      hint2: r`Chaque numéro a la probabilité $\frac{1}{60}$ : multiplie par le nombre de numéros favorables.`,
      solution: r`Le numéro tiré suit la loi uniforme sur $\{1 ; 2 ; \dots ; 60\}$.

Les multiples de $8$ sont $8$, $16$, $24$, $32$, $40$, $48$ et $56$ : il y en a $7$.

La probabilité cherchée est donc $\frac{7}{60}$.`
    },
    {
      id: 'TC1-2', tier: 1, title: 'En attendant le tramway', skill: 'Calculer une probabilité avec une loi uniforme sur un intervalle',
      statement: r`Un tramway passe toutes les $12$ minutes. Camille arrive à la station sans connaître les horaires : son temps d'attente $T$, en minutes, suit la loi uniforme sur $[0 ; 12]$. Quelle est la probabilité qu'elle attende plus de $9$ minutes ?`,
      answer: '1/4', placeholder: 'Une fraction ou un nombre décimal',
      hint1: r`Pour une loi uniforme sur un intervalle, une probabilité est un quotient de longueurs.`,
      hint2: r`Les attentes favorables forment l'intervalle $[9 ; 12]$. Compare sa longueur à celle de $[0 ; 12]$.`,
      solution: r`$T$ suit la loi uniforme sur $[0 ; 12]$, de densité $\frac{1}{12}$.

$P(T > 9) = \frac{12 - 9}{12 - 0} = \frac{3}{12} = \frac{1}{4}$.

Camille a une chance sur quatre d'attendre plus de $9$ minutes.`
    },
    {
      id: 'TC1-3', tier: 1, title: 'La carte rare', skill: 'Utiliser l\'espérance d\'une loi géométrique',
      statement: r`Chaque paquet d'un jeu de cartes contient une carte rare avec la probabilité $0{,}08$, indépendamment des autres paquets. Combien de paquets faut-il ouvrir **en moyenne** pour obtenir une première carte rare ?`,
      answer: '12,5', placeholder: 'Un nombre décimal',
      hint1: r`Le nombre de paquets ouverts est le rang d'un premier succès. Quelle loi reconnais-tu ?`,
      hint2: r`L'espérance d'une loi géométrique est l'inverse de la probabilité de succès.`,
      solution: r`Soit $X$ le nombre de paquets ouverts jusqu'à la première carte rare. On répète une épreuve de Bernoulli de paramètre $0{,}08$, de façon identique et indépendante : $X$ suit la loi géométrique de paramètre $0{,}08$.

$E(X) = \frac{1}{0{,}08} = 12{,}5$.

Sur un grand nombre de collectionneurs, il faut ouvrir en moyenne $12{,}5$ paquets. Ce n'est pas un nombre entier, et c'est normal pour une moyenne.`
    },
    {
      id: 'TC1-4', tier: 2, title: 'Le premier contrôle', skill: 'Calculer une probabilité avec une loi géométrique',
      statement: r`À chaque trajet en train, la probabilité qu'un voyageur soit contrôlé est $0{,}15$. Les trajets sont indépendants. Quelle est la probabilité que son premier contrôle ait lieu exactement au quatrième trajet ?` + '\n\n*Arrondir au millième.*',
      answer: '0,092', placeholder: 'Un nombre décimal',
      hint1: r`Que doit-il se passer lors de chacun des trois premiers trajets ?`,
      hint2: r`Multiplie les probabilités : trois fois $1 - 0{,}15$, puis une fois $0{,}15$.`,
      solution: r`Le rang $X$ du premier contrôle suit la loi géométrique de paramètre $0{,}15$.

$P(X = 4) = (1 - 0{,}15)^3 \times 0{,}15 = 0{,}85^3 \times 0{,}15 \approx 0{,}092$.`
    },
    {
      id: 'TC1-5', tier: 2, title: 'Trouver la constante d\'une densité', skill: 'Déterminer si une fonction est une densité',
      statement: r`Soit $k$ un réel et $f$ la fonction définie sur $[0 ; 4]$ par $f(x) = kx(4 - x)$. Pour quelle valeur de $k$ la fonction $f$ est-elle une densité de probabilité ?` + '\n\n*Écrire une fraction irréductible.*',
      answer: '3/32', placeholder: 'Une fraction',
      hint1: r`L'aire totale sous la courbe d'une densité est connue. Écris l'équation correspondante.`,
      hint2: r`Développe $x(4 - x) = 4x - x^2$ : une primitive est $2x^2 - \frac{x^3}{3}$.`,
      solution: r`Il faut que l'intégrale de $f$ sur $[0 ; 4]$ soit égale à $1$.

$\displaystyle\int_0^4 (4x - x^2)\,dx = \left[2x^2 - \frac{x^3}{3}\right]_0^4 = 32 - \frac{64}{3} = \frac{32}{3}$.

On obtient $k \times \frac{32}{3} = 1$, donc $k = \frac{3}{32}$.

**Vérification** : cette fonction est continue, et positive sur $[0 ; 4]$, car $x \ge 0$ et $4 - x \ge 0$. C'est bien une densité.`
    },
    {
      id: 'TC1-6', tier: 2, title: 'Une ampoule encore allumée', skill: 'Calculer une probabilité avec une loi exponentielle',
      statement: r`La durée de vie $T$ d'une ampoule, en heures, suit la loi exponentielle de paramètre $\lambda = 0{,}0002$. Quelle est la probabilité que cette ampoule fonctionne plus de $3\,000$ heures ?` + '\n\n*Arrondir au millième.*',
      answer: '0,549', placeholder: 'Un nombre décimal',
      hint1: r`La probabilité de dépasser une durée $t$ s'écrit directement avec une exponentielle.`,
      hint2: r`$P(T > t) = e^{-\lambda t}$ : calcule d'abord le produit $\lambda t$.`,
      solution: r`$P(T > 3\,000) = e^{-0{,}0002 \times 3\,000} = e^{-0{,}6} \approx 0{,}549$.

Un peu plus de la moitié de ces ampoules dépassent $3\,000$ heures.`
    },
    {
      id: 'TC1-7', tier: 3, title: 'Un standard bien silencieux', skill: 'Utiliser l\'absence de mémoire',
      statement: r`La durée $T$ entre deux appels reçus par un standard, en minutes, suit une loi exponentielle d'espérance $4$. Aucun appel n'est arrivé depuis $6$ minutes. Quelle est la probabilité d'attendre encore au moins $5$ minutes ?` + '\n\n*Arrondir au millième.*',
      answer: '0,287', placeholder: 'Un nombre décimal',
      hint1: r`On connaît déjà une information sur $T$ : écris la probabilité conditionnelle, puis pense à la propriété particulière de cette loi.`,
      hint2: r`Les $6$ minutes déjà passées n'ont aucune influence. Et si $E(T) = 4$, alors $\lambda = \frac{1}{4}$.`,
      solution: r`$E(T) = \frac{1}{\lambda} = 4$, donc $\lambda = 0{,}25$.

On cherche $P_{T \ge 6}(T \ge 11)$. La loi exponentielle est sans mémoire, donc $P_{T \ge 6}(T \ge 11) = P(T \ge 5) = e^{-0{,}25 \times 5} = e^{-1{,}25} \approx 0{,}287$.`
    },
    {
      id: 'TC1-8', tier: 3, title: 'Durée moyenne d\'un entretien', skill: 'Calculer l\'espérance d\'une loi à densité',
      statement: r`La durée $X$ d'un entretien, en heures, est comprise entre $0$ et $2$. Sa densité sur $[0 ; 2]$ est $f(x) = \frac{3}{8}x^2$. Calculer $E(X)$, en heures.`,
      answer: '3/2', placeholder: 'Une fraction ou un nombre décimal',
      hint1: r`L'espérance d'une loi à densité est une intégrale : on multiplie $f(x)$ par $x$ avant d'intégrer.`,
      hint2: r`$x \times f(x) = \frac{3}{8}x^3$. Une primitive de $x^3$ est $\frac{x^4}{4}$.`,
      solution: r`$E(X) = \displaystyle\int_0^2 x \times \frac{3}{8}x^2\,dx = \frac{3}{8}\int_0^2 x^3\,dx = \frac{3}{8}\left[\frac{x^4}{4}\right]_0^2 = \frac{3}{8} \times 4 = \frac{3}{2}$.

Un entretien dure en moyenne $1$ h $30$ min. La densité est plus grande près de $2$ : la moyenne dépasse le milieu de l'intervalle.`
    },
    {
      id: 'TC1-9', tier: 3, title: 'La moitié en panne au bout de cinq ans', skill: 'Déterminer le paramètre d\'une loi exponentielle',
      statement: r`La durée de vie $T$ d'un appareil, en années, suit une loi exponentielle de paramètre $\lambda$. La moitié de ces appareils tombent en panne avant $5$ ans. Déterminer $\lambda$.` + '\n\n*Arrondir au millième.*',
      answer: '0,139', placeholder: 'Un nombre décimal',
      hint1: r`Traduis la phrase « la moitié tombent en panne avant $5$ ans » par une équation d'inconnue $\lambda$.`,
      hint2: r`L'équation $1 - e^{-5\lambda} = 0{,}5$ se résout avec le logarithme népérien.`,
      solution: r`L'information se traduit par $P(T \le 5) = 0{,}5$, soit $1 - e^{-5\lambda} = 0{,}5$.

Donc $e^{-5\lambda} = 0{,}5$, puis $-5\lambda = \ln(0{,}5) = -\ln 2$.

$\lambda = \frac{\ln 2}{5} \approx 0{,}139$.

La durée de vie moyenne est $\frac{1}{\lambda} \approx 7{,}2$ ans : elle dépasse la médiane, qui vaut $5$ ans.`
    },
    {
      id: 'TC1-10', tier: 4, title: 'Presque sûr d\'obtenir un six', skill: 'Déterminer un nombre minimal d\'essais',
      statement: r`On lance plusieurs fois un dé équilibré à six faces. Quel est le plus petit nombre de lancers à prévoir pour obtenir au moins un six avec une probabilité supérieure ou égale à $0{,}99$ ?`,
      answer: '26', placeholder: 'Un nombre entier',
      hint1: r`Pense à l'événement contraire : n'obtenir aucun six pendant les $n$ lancers.`,
      hint2: r`Résous $\left(\frac{5}{6}\right)^n \le 0{,}01$ avec le logarithme, sans oublier que $\ln\frac{5}{6}$ est négatif.`,
      solution: r`Le rang $X$ du premier six suit la loi géométrique de paramètre $\frac{1}{6}$. On veut $P(X \le n) \ge 0{,}99$.

$1 - \left(\frac{5}{6}\right)^n \ge 0{,}99 \iff \left(\frac{5}{6}\right)^n \le 0{,}01 \iff n \ge \frac{\ln(0{,}01)}{\ln(5/6)}$, car $\ln(5/6) < 0$.

$\frac{\ln(0{,}01)}{\ln(5/6)} \approx 25{,}3$ : il faut prévoir au moins $26$ lancers.`
    },
    {
      id: 'TC1-11', tier: 4, title: 'Que calcule ce programme ?', skill: 'Reconnaître une loi simulée en Python',
      statement: 'On exécute ce programme Python :' + py(
        'from random import random',
        '',
        'def essai():',
        '    n = 1',
        '    while random() > 0.2:',
        '        n = n + 1',
        '    return n',
        '',
        'total = 0',
        'for i in range(100000):',
        '    total = total + essai()',
        'print(total / 100000)') + '\nDe quel **nombre entier** la valeur affichée est-elle très probablement proche ?',
      answer: '5', placeholder: 'Un nombre entier',
      hint1: 'À chaque tour de la boucle « while », quelle est la probabilité de s\'arrêter ?',
      hint2: 'La fonction renvoie le rang d\'un premier succès, et le programme affiche une moyenne : pense à l\'espérance.',
      solution: r`L'appel random() est modélisé par la loi uniforme sur $[0 ; 1]$. La boucle continue avec la probabilité $0{,}8$ et s'arrête avec la probabilité $0{,}2$.

La fonction essai() renvoie donc le rang du premier succès : c'est une loi géométrique de paramètre $0{,}2$, d'espérance $\frac{1}{0{,}2} = 5$.

Le programme affiche la moyenne de $100\,000$ simulations. D'après la loi des grands nombres, elle est très probablement proche de $5$.`
    },
    {
      id: 'TC1-12', tier: 4, title: 'Fixer une durée de garantie', skill: 'Résoudre une inéquation avec une loi exponentielle',
      statement: r`La durée de vie $T$ d'un robot de cuisine, en mois, suit une loi exponentielle d'espérance $96$. Le fabricant accepte qu'un robot tombe en panne pendant la garantie avec une probabilité d'**au plus** $0{,}15$. Quelle durée maximale de garantie, en nombre **entier** de mois, peut-il proposer ?`,
      answer: '15', placeholder: 'Un nombre entier de mois',
      hint1: r`Note $t$ la durée de la garantie et traduis la condition par une inéquation portant sur $P(T \le t)$.`,
      hint2: r`$1 - e^{-t/96} \le 0{,}15$ équivaut à $e^{-t/96} \ge 0{,}85$. Applique ensuite la fonction $\ln$.`,
      solution: r`$E(T) = \frac{1}{\lambda} = 96$, donc $P(T \le t) = 1 - e^{-t/96}$.

On veut $1 - e^{-t/96} \le 0{,}15$, soit $e^{-t/96} \ge 0{,}85$, puis $-\frac{t}{96} \ge \ln(0{,}85)$, donc $t \le -96\ln(0{,}85) \approx 15{,}6$.

La garantie peut durer $15$ mois au maximum. Contrôle : $P(T \le 15) \approx 0{,}145$ et $P(T \le 16) \approx 0{,}154$.`
    }
  ];

  // =================================================================================================================
  // TC1 : fiches
  // =================================================================================================================
  const FICHES_TC1 = [
    {
      id: 'TC1-fiche_discret', title: 'Fiche d\'entraînement : lois uniforme et géométrique', filename: 'Fiche_TC1_Lois_discretes.md',
      statement: r`## Fiche TC1 : lois uniforme et géométrique

### Exercice 1 : un dé à douze faces (6 points)
On lance un dé équilibré dont les faces sont numérotées de $1$ à $12$. On note $X$ le numéro obtenu.
1. Quelle est la loi de $X$ ?
2. Calculer $P(X \ge 9)$, puis la probabilité que $X$ soit un nombre premier.
3. Calculer $E(X)$ et interpréter ce résultat.

### Exercice 2 : un vieux moteur (8 points)
À chaque essai, un vieux moteur démarre avec la probabilité $0{,}4$. Les essais sont supposés indépendants. On note $X$ le nombre d'essais jusqu'au premier démarrage.
1. Justifier que $X$ suit une loi géométrique et préciser son paramètre.
2. Calculer $P(X = 4)$ et $P(X \le 3)$.
3. Calculer $E(X)$ et interpréter.
4. Les deux premiers essais ont échoué. Quelle est la probabilité que trois essais de plus ne suffisent pas ?
5. Combien d'essais faut-il prévoir pour que le moteur démarre avec une probabilité d'au moins $0{,}999$ ?

### Exercice 3 : une simulation (6 points)
Cette fonction Python doit simuler le nombre d'essais du moteur de l'exercice 2.` + py('from random import random', '', 'def demarrage():', '    essais = 1', '    while random() >= ...:', '        essais = ...', '    return essais') + r`
1. Compléter les deux lignes.
2. Écrire une fonction moyenne(n) qui renvoie la moyenne de $n$ simulations.
3. De quelle valeur le résultat de moyenne(100000) sera-t-il très probablement proche ? Pourquoi ?`,
      solution: r`### Correction Exercice 1
1. Les $12$ faces sont équiprobables : $X$ suit la loi uniforme sur $\{1 ; 2 ; \dots ; 12\}$.
2. Les issues favorables à $X \ge 9$ sont $9$, $10$, $11$ et $12$ : $P(X \ge 9) = \frac{4}{12} = \frac{1}{3}$. Les nombres premiers sont $2$, $3$, $5$, $7$ et $11$ : la probabilité est $\frac{5}{12}$.
3. $E(X) = \frac{12 + 1}{2} = 6{,}5$. Sur un grand nombre de lancers, la moyenne des numéros est proche de $6{,}5$.

### Correction Exercice 2
1. On répète, de façon identique et indépendante, une épreuve de Bernoulli de succès « le moteur démarre », de probabilité $0{,}4$. $X$ est le rang du premier succès : $X$ suit la loi géométrique de paramètre $0{,}4$.
2. $P(X = 4) = 0{,}6^3 \times 0{,}4 = 0{,}0864$ et $P(X \le 3) = 1 - 0{,}6^3 = 0{,}784$.
3. $E(X) = \frac{1}{0{,}4} = 2{,}5$. En moyenne, il faut $2{,}5$ essais pour démarrer.
4. La loi géométrique est sans mémoire : $P_{X > 2}(X > 5) = P(X > 3) = 0{,}6^3 = 0{,}216$.
5. On veut $1 - 0{,}6^n \ge 0{,}999$, soit $0{,}6^n \le 0{,}001$, donc $n \ge \frac{\ln(0{,}001)}{\ln(0{,}6)} \approx 13{,}5$. Il faut prévoir au moins $14$ essais.

### Correction Exercice 3
1. La boucle doit continuer en cas d'échec, donc avec la probabilité $0{,}6$ : on compare random() à 0.4. À chaque échec, on compte un essai de plus. Voici le programme complet, avec la fonction de la question 2.` + py('from random import random', '', 'def demarrage():', '    essais = 1', '    while random() >= 0.4:', '        essais = essais + 1', '    return essais', '', 'def moyenne(n):', '    total = 0', '    for i in range(n):', '        total = total + demarrage()', '    return total / n') + r`
2. La fonction moyenne additionne les résultats de $n$ simulations, puis divise par $n$.
3. La valeur sera très probablement proche de $E(X) = 2{,}5$ : d'après la loi des grands nombres, la moyenne d'un grand nombre de simulations indépendantes est proche de l'espérance.`
    },
    {
      id: 'TC1-fiche_densite', title: 'Fiche d\'entraînement : lois à densité', filename: 'Fiche_TC1_Lois_a_densite.md',
      statement: r`## Fiche TC1 : lois à densité

### Exercice 1 : loi uniforme (6 points)
Une variable aléatoire $X$ suit la loi uniforme sur $[2 ; 10]$.
1. Donner sa densité et représenter sa courbe.
2. Calculer $P(X \le 5)$, puis $P_{X \ge 5}(X \le 8)$.
3. Calculer $E(X)$ et $V(X)$.

### Exercice 2 : une densité qui fait intervenir le logarithme (7 points)
Soit $f$ la fonction définie sur $[1 ; e]$ par $f(x) = \frac{1}{x}$.
1. Montrer que $f$ est une densité de probabilité.
2. Soit $X$ une variable aléatoire de densité $f$. Déterminer sa fonction de répartition $F$ sur $[1 ; e]$.
3. Calculer $P(X \le 2)$.
4. Calculer $E(X)$.
5. Déterminer le réel $m$ tel que $P(X \le m) = \frac{1}{2}$ et le comparer à $E(X)$.

### Exercice 3 : des vélos sur une piste cyclable (7 points)
La durée $T$ entre deux passages de vélos, en minutes, suit la loi exponentielle de paramètre $0{,}5$. Les probabilités seront arrondies au millième.
1. Quelle est la durée moyenne entre deux passages ?
2. Calculer $P(T \le 1)$ et $P(T \ge 3)$.
3. Aucun vélo n'est passé depuis $2$ minutes. Quelle est la probabilité d'attendre encore au moins $3$ minutes ?
4. Déterminer la durée $t$ telle que $P(T \ge t) = 0{,}05$. Arrondir au centième.`,
      solution: r`### Correction Exercice 1
1. $f(x) = \frac{1}{10 - 2} = \frac{1}{8}$ sur $[2 ; 10]$. Sa courbe est un segment horizontal à la hauteur $0{,}125$.
2. $P(X \le 5) = \frac{5 - 2}{8} = \frac{3}{8}$. Ensuite $P_{X \ge 5}(X \le 8) = \frac{P(5 \le X \le 8)}{P(X \ge 5)} = \frac{3/8}{5/8} = \frac{3}{5}$.
3. $E(X) = \frac{2 + 10}{2} = 6$ et $V(X) = \frac{(10 - 2)^2}{12} = \frac{64}{12} = \frac{16}{3}$.

### Correction Exercice 2
1. $f$ est continue et positive sur $[1 ; e]$, et $\displaystyle\int_1^e \frac{1}{x}\,dx = \ln e - \ln 1 = 1$. C'est une densité.
2. Pour $x \in [1 ; e]$, $F(x) = \displaystyle\int_1^x \frac{1}{t}\,dt = \ln x$.
3. $P(X \le 2) = \ln 2 \approx 0{,}693$.
4. $E(X) = \displaystyle\int_1^e x \times \frac{1}{x}\,dx = \int_1^e 1\,dx = e - 1 \approx 1{,}718$.
5. $\ln m = \frac{1}{2}$ donne $m = e^{1/2} = \sqrt{e} \approx 1{,}649$. La médiane est un peu plus petite que l'espérance.

### Correction Exercice 3
1. $E(T) = \frac{1}{0{,}5} = 2$ : la durée moyenne est $2$ minutes.
2. $P(T \le 1) = 1 - e^{-0{,}5} \approx 0{,}393$ et $P(T \ge 3) = e^{-1{,}5} \approx 0{,}223$.
3. La loi exponentielle est sans mémoire : $P_{T \ge 2}(T \ge 5) = P(T \ge 3) = e^{-1{,}5} \approx 0{,}223$.
4. $e^{-0{,}5t} = 0{,}05$ donne $t = -\frac{\ln(0{,}05)}{0{,}5} = 2\ln 20 \approx 5{,}99$ : il y a $5\,\%$ de chances d'attendre environ $6$ minutes ou plus.`
    }
  ];

  // =================================================================================================================
  // TC1 : banque de DS
  // =================================================================================================================
  const FIG_TRIANGLE = densite('Densité f(x) = x/8 sur [0 ; 4] : segment qui joint les points (0 ; 0) et (4 ; 0,5). Aucune aire n\'est coloriée.', {
    f: (x) => x / 8, x0: 0, x1: 4, xmax: 4.6, ymax: 0.58, h: 190, tx: grad(0, 4), ty: [[0.25, '0,25'], [0.5, '0,5']],
    plus: (p) => seg(p.X(4), p.Y(0), p.X(4), p.Y(0.5), { c: SOFT, d: '4 3' })
  });
  const FIG_PARABOLE = densite('Courbe de la densité f(x) = 0,75x(2 − x) sur [0 ; 2] : parabole qui part du point (0 ; 0), atteint son maximum 0,75 pour x = 1 et revient au point (2 ; 0). L\'aire sous la courbe entre x = 1,5 et x = 2 est coloriée.', {
    f: (x) => 0.75 * x * (2 - x), x0: 0, x1: 2, aire: [1.5, 2], xmax: 2.2, ymax: 0.85, h: 200, tx: [[0, '0'], [0.5, '0,5'], [1, '1'], [1.5, '1,5'], [2, '2']], ty: [[0.25, '0,25'], [0.5, '0,5'], [0.75, '0,75']]
  });

  const DS_TC1 = [
    {
      id: 'TC1-ds-01', title: 'Le numéro de la soirée', difficulty: 1, points: 4,
      statement: r`À l'entrée d'une fête, chaque personne reçoit un ticket. Les tickets sont numérotés de $1$ à $80$. À minuit, un numéro $X$ est tiré au hasard, chaque numéro ayant la même probabilité de sortir.

1. Quelle est la loi de $X$ ? Que vaut $P(X = 17)$ ?

2. Calculer $P(X \le 25)$ et donner le résultat sous forme de fraction irréductible.

3. Calculer la probabilité que le numéro tiré soit un multiple de $9$.

4. Calculer $E(X)$. Est-ce une valeur que $X$ peut prendre ? Interpréter ce nombre.`,
      solution: r`**1.** Les $80$ numéros sont équiprobables : $X$ suit la loi uniforme sur $\{1 ; 2 ; \dots ; 80\}$ et $P(X = 17) = \frac{1}{80}$.

**2.** Il y a $25$ numéros favorables : $P(X \le 25) = \frac{25}{80} = \frac{5}{16}$.

**3.** Les multiples de $9$ compris entre $1$ et $80$ sont $9$, $18$, $27$, $36$, $45$, $54$, $63$ et $72$ : il y en a $8$. La probabilité est $\frac{8}{80} = \frac{1}{10}$.

**4.** $E(X) = \frac{80 + 1}{2} = 40{,}5$. Ce n'est pas un numéro de ticket : $X$ ne peut pas prendre cette valeur. Si l'on répétait ce tirage un grand nombre de fois, la moyenne des numéros tirés serait proche de $40{,}5$.`
    },
    {
      id: 'TC1-ds-02', title: 'La navette de l\'aéroport', difficulty: 1, points: 4,
      statement: r`Une navette part toutes les $15$ minutes. Un voyageur arrive à l'arrêt sans connaître les horaires. On modélise son temps d'attente $T$, en minutes, par la loi uniforme sur $[0 ; 15]$.

1. Donner la densité de $T$ et tracer sa courbe.

2. Calculer la probabilité que le voyageur attende au plus $6$ minutes.

3. Calculer $P(5 \le T \le 12)$. À quelle aire du graphique correspond cette probabilité ?

4. Calculer $E(T)$ et interpréter. Calculer aussi $V(T)$, puis l'écart type arrondi au centième.`,
      solution: r`**1.** $f(x) = \frac{1}{15}$ pour $x \in [0 ; 15]$. La courbe est un segment horizontal à la hauteur $\frac{1}{15}$.

**2.** $P(T \le 6) = \frac{6 - 0}{15} = \frac{2}{5}$.

**3.** $P(5 \le T \le 12) = \frac{12 - 5}{15} = \frac{7}{15}$. C'est l'aire du rectangle situé sous la courbe, entre les droites d'équations $x = 5$ et $x = 12$ : base $7$, hauteur $\frac{1}{15}$.

**4.** $E(T) = \frac{0 + 15}{2} = 7{,}5$ : sur un grand nombre de voyages, l'attente moyenne est de $7$ minutes et $30$ secondes.

$V(T) = \frac{(15 - 0)^2}{12} = \frac{225}{12} = 18{,}75$, donc $\sigma(T) = \sqrt{18{,}75} \approx 4{,}33$ minutes.`
    },
    {
      id: 'TC1-ds-03', title: 'La première adhésion de la journée', difficulty: 1, points: 4,
      statement: r`Une association propose une carte d'adhésion aux passants. Chaque passant accepte avec la probabilité $0{,}25$, indépendamment des autres. On note $X$ le nombre de passants abordés jusqu'à la première adhésion.

1. Justifier que $X$ suit une loi géométrique et préciser son paramètre.

2. Calculer $P(X = 3)$. Donner la valeur exacte.

3. Calculer la probabilité qu'aucun des $5$ premiers passants n'adhère. Arrondir au millième.

4. Combien de passants faut-il aborder en moyenne pour obtenir une première adhésion ?`,
      solution: r`**1.** On répète, de façon identique et indépendante, une épreuve de Bernoulli de succès « le passant adhère », de probabilité $0{,}25$. $X$ est le rang du premier succès : $X$ suit la loi géométrique de paramètre $0{,}25$.

**2.** $P(X = 3) = 0{,}75^2 \times 0{,}25 = \frac{9}{16} \times \frac{1}{4} = \frac{9}{64}$.

**3.** Aucun des $5$ premiers passants n'adhère : c'est l'événement $X > 5$. $P(X > 5) = 0{,}75^5 \approx 0{,}237$.

**4.** $E(X) = \frac{1}{0{,}25} = 4$ : il faut aborder $4$ passants en moyenne.`
    },
    {
      id: 'TC1-ds-04', title: 'Une densité en triangle', difficulty: 2, points: 5,
      statement: r`Soit $f$ la fonction définie sur $[0 ; 4]$ par $f(x) = \frac{x}{8}$. Sa courbe est tracée ci-dessous.` + FIG_TRIANGLE + r`1. Montrer que $f$ est une densité de probabilité sur $[0 ; 4]$.

On considère une variable aléatoire $X$ de densité $f$.

2. Calculer $P(X \le 2)$ de deux façons : avec l'aire d'un triangle, puis avec une intégrale.

3. Déterminer la fonction de répartition $F$ de $X$ sur $[0 ; 4]$.

4. Calculer $E(X)$.

5. Calculer $V(X)$.`,
      solution: r`**1.** $f$ est une fonction affine, donc continue, et $f(x) \ge 0$ pour $x \in [0 ; 4]$. De plus $\displaystyle\int_0^4 \frac{x}{8}\,dx = \left[\frac{x^2}{16}\right]_0^4 = \frac{16}{16} = 1$. Donc $f$ est une densité.

**2.** *Avec un triangle* : la base mesure $2$ et la hauteur $f(2) = \frac{1}{4}$. L'aire est $\frac{1}{2} \times 2 \times \frac{1}{4} = \frac{1}{4}$.

*Avec une intégrale* : $P(X \le 2) = \displaystyle\int_0^2 \frac{x}{8}\,dx = \left[\frac{x^2}{16}\right]_0^2 = \frac{4}{16} = \frac{1}{4}$.

**3.** Pour $x \in [0 ; 4]$, $F(x) = P(X \le x) = \displaystyle\int_0^x \frac{t}{8}\,dt = \frac{x^2}{16}$.

**4.** $E(X) = \displaystyle\int_0^4 x \times \frac{x}{8}\,dx = \left[\frac{x^3}{24}\right]_0^4 = \frac{64}{24} = \frac{8}{3}$.

**5.** $\displaystyle\int_0^4 x^2 \times \frac{x}{8}\,dx = \left[\frac{x^4}{32}\right]_0^4 = \frac{256}{32} = 8$, donc $V(X) = 8 - \left(\frac{8}{3}\right)^2 = 8 - \frac{64}{9} = \frac{8}{9}$.`
    },
    {
      id: 'TC1-ds-05', title: 'Durée de vie d\'un capteur', difficulty: 2, points: 5,
      statement: r`La durée de vie $T$ d'un capteur, en années, suit une loi exponentielle. Sa durée de vie moyenne est de $5$ ans. Les probabilités seront arrondies au millième.

1. Déterminer le paramètre $\lambda$ de cette loi.

2. Calculer la probabilité que le capteur tombe en panne avant $2$ ans.

3. Calculer $P(3 \le T \le 6)$.

4. Un capteur fonctionne depuis $4$ ans. Quelle est la probabilité qu'il fonctionne encore dans $2$ ans ?

5. Quelle est la durée $t$ telle qu'un capteur ait une chance sur deux de tomber en panne avant $t$ années ? Arrondir au centième.

6. Un élève affirme : « La durée de vie moyenne est $5$ ans, donc la moitié des capteurs dépassent $5$ ans. » A-t-il raison ?`,
      solution: r`**1.** $E(T) = \frac{1}{\lambda} = 5$, donc $\lambda = \frac{1}{5} = 0{,}2$.

**2.** $P(T \le 2) = 1 - e^{-0{,}2 \times 2} = 1 - e^{-0{,}4} \approx 0{,}330$.

**3.** $P(3 \le T \le 6) = e^{-0{,}6} - e^{-1{,}2} \approx 0{,}248$.

**4.** La loi exponentielle est sans mémoire : $P_{T \ge 4}(T \ge 6) = P(T \ge 2) = e^{-0{,}4} \approx 0{,}670$.

**5.** On résout $e^{-0{,}2t} = 0{,}5$ : $t = \frac{\ln 2}{0{,}2} = 5\ln 2 \approx 3{,}47$ ans.

**6.** Non. $P(T \ge 5) = e^{-1} \approx 0{,}368$ : environ $37\,\%$ seulement des capteurs dépassent $5$ ans. La moyenne est tirée vers le haut par quelques capteurs qui durent très longtemps.`
    },
    {
      id: 'TC1-ds-06', title: 'Fabriquer du hasard avec Python', difficulty: 2, points: 5,
      statement: r`En Python, l'appel random() renvoie un nombre $U$ que l'on modélise par la loi uniforme sur $[0 ; 1]$ (la valeur $1$ n'est jamais atteinte). L'instruction int(x) renvoie la partie entière d'un réel positif x.` + py('from random import random', 'from math import log', '', 'def f1():', '    return int(6 * random()) + 1', '', 'def f2():', '    if random() < 0.3:', '        return 1', '    else:', '        return 0', '', 'def f3():', '    return -log(1 - random()) / 2') + r`
1. Soit $D$ le nombre renvoyé par f1(). Montrer que $D = 3$ équivaut à $\frac{1}{3} \le U < \frac{1}{2}$, puis calculer $P(D = 3)$.

2. Quelle expérience aléatoire la fonction f1 simule-t-elle ?

3. Quelle est la loi du nombre renvoyé par f2() ? Donner son espérance.

4. Soit $T$ le nombre renvoyé par f3(). Pour $t \ge 0$, montrer que $T \le t$ équivaut à $U \le 1 - e^{-2t}$. (La fonction log de Python est le logarithme népérien.)

5. En déduire la loi de $T$ et son espérance.`,
      solution: r`**1.** $D = 3$ signifie que la partie entière de $6U$ vaut $2$, soit $2 \le 6U < 3$, donc $\frac{1}{3} \le U < \frac{1}{2}$. Comme $U$ suit la loi uniforme sur $[0 ; 1]$, $P(D = 3) = \frac{1}{2} - \frac{1}{3} = \frac{1}{6}$.

**2.** De la même façon, chaque entier de $1$ à $6$ est obtenu avec la probabilité $\frac{1}{6}$ : f1 simule le lancer d'un dé équilibré à six faces.

**3.** f2() renvoie $1$ avec la probabilité $P(U < 0{,}3) = 0{,}3$, et $0$ sinon : c'est la loi de Bernoulli de paramètre $0{,}3$, d'espérance $0{,}3$.

**4.** $T = -\frac{\ln(1 - U)}{2}$. Pour $t \ge 0$ :
$T \le t \iff \ln(1 - U) \ge -2t \iff 1 - U \ge e^{-2t} \iff U \le 1 - e^{-2t}$, car la fonction exponentielle est strictement croissante.

**5.** Le nombre $1 - e^{-2t}$ appartient à $[0 ; 1]$, donc $P(T \le t) = P(U \le 1 - e^{-2t}) = 1 - e^{-2t}$. On reconnaît la fonction de répartition de la loi exponentielle de paramètre $2$ : son espérance est $\frac{1}{2}$.`
    },
    {
      id: 'TC1-ds-07', title: 'Un parc de trottinettes', difficulty: 3, points: 6,
      statement: r`Une société loue des trottinettes électriques. La durée de fonctionnement $T$ sans panne d'une trottinette, en jours, suit une loi exponentielle de paramètre $\lambda$. Une étude donne $P(T > 100) = 0{,}7$.

1. Montrer que $\lambda = -\frac{\ln(0{,}7)}{100}$ et en donner une valeur arrondie à $10^{-5}$.

2. Quelle est la durée moyenne de fonctionnement sans panne, arrondie au jour ?

3. Une trottinette fonctionne depuis $100$ jours. Quelle est la probabilité qu'elle fonctionne encore dans $100$ jours ? Justifier.

4. En déduire, sans calculatrice, la probabilité qu'une trottinette neuve fonctionne plus de $200$ jours.

5. La société met en service $10$ trottinettes neuves, dont les pannes sont indépendantes. On note $Y$ le nombre de trottinettes qui fonctionnent sans panne pendant plus de $100$ jours.
a) Quelle est la loi de $Y$ ?
b) Calculer $P(Y = 10)$ et $P(Y \ge 8)$, arrondies au millième.`,
      solution: r`**1.** On a $P(T > 100) = e^{-100\lambda} = 0{,}7$, donc $-100\lambda = \ln(0{,}7)$ et $\lambda = -\frac{\ln(0{,}7)}{100} \approx 0{,}00357$.

**2.** $E(T) = \frac{1}{\lambda} = -\frac{100}{\ln(0{,}7)} \approx 280$ jours.

**3.** La loi exponentielle est sans mémoire : $P_{T > 100}(T > 200) = P(T > 100) = 0{,}7$.

**4.** $P(T > 200) = P(T > 100) \times P_{T > 100}(T > 200) = 0{,}7 \times 0{,}7 = 0{,}49$.

**5. a)** On répète $10$ fois, de façon indépendante, une épreuve de Bernoulli de succès « la trottinette fonctionne sans panne pendant plus de $100$ jours », de probabilité $0{,}7$. $Y$ compte les succès : $Y$ suit la loi binomiale $\mathcal{B}(10 ; 0{,}7)$.

**b)** $P(Y = 10) = 0{,}7^{10} \approx 0{,}028$ et, à la calculatrice, $P(Y \ge 8) = 1 - P(Y \le 7) \approx 0{,}383$.`
    },
    {
      id: 'TC1-ds-08', title: 'Sans mémoire, donc géométrique', difficulty: 3, points: 6,
      statement: r`On étudie une variable aléatoire $X$ à valeurs dans $\{1 ; 2 ; 3 ; \dots\}$. On suppose que $X$ est **sans mémoire** : pour tous entiers naturels $m$ et $n$,
$$P(X > m + n) = P(X > m) \times P(X > n).$$
On note $u_k = P(X > k)$ pour tout entier naturel $k$, et $q = u_1$. On suppose $0 < q < 1$.

1. Que vaut $u_0$ ? Justifier.

2. Montrer que, pour tout entier naturel $k$, $u_{k + 1} = q \times u_k$.

3. En déduire l'expression de $u_k$ en fonction de $q$ et de $k$.

4. Justifier que $P(X = k) = u_{k - 1} - u_k$ pour tout entier $k \ge 1$, puis reconnaître la loi de $X$.

5. **Application.** On numérote les semaines à venir : la semaine qui vient porte le numéro $1$. On note $X$ le numéro de la semaine où se produit le prochain incident sur une ligne de production. On suppose que $X$ est sans mémoire et que $P(X > 3) = 0{,}216$. Déterminer $q$, puis la loi de $X$ et son espérance.`,
      solution: r`**1.** $X$ prend des valeurs supérieures ou égales à $1$, donc l'événement $X > 0$ est certain : $u_0 = 1$.

**2.** On applique la propriété avec $m = k$ et $n = 1$ : $u_{k + 1} = P(X > k + 1) = P(X > k) \times P(X > 1) = q \times u_k$.

**3.** La suite $(u_k)$ est géométrique de raison $q$ et de premier terme $u_0 = 1$ : pour tout entier naturel $k$, $u_k = q^k$.

**4.** Pour $k \ge 1$, l'événement $X > k - 1$ est la réunion des événements incompatibles $X = k$ et $X > k$. Donc $u_{k - 1} = P(X = k) + u_k$, soit $P(X = k) = u_{k - 1} - u_k$.

On obtient $P(X = k) = q^{k - 1} - q^k = q^{k - 1}(1 - q)$ : $X$ suit la loi géométrique de paramètre $p = 1 - q$.

**5.** $q^3 = 0{,}216 = 0{,}6^3$, et la fonction cube est strictement croissante, donc $q = 0{,}6$. $X$ suit la loi géométrique de paramètre $0{,}4$ et $E(X) = \frac{1}{0{,}4} = 2{,}5$ : en moyenne, le numéro de la semaine du prochain incident est $2{,}5$.`
    },
    {
      id: 'TC1-ds-09', title: 'La durée d\'une séance d\'escalade', difficulty: 3, points: 6,
      statement: r`La durée $X$ d'une séance d'escalade, en heures, est modélisée par une variable aléatoire à valeurs dans $[0 ; 2]$, de densité $f(x) = \frac{3}{4}x(2 - x)$. La courbe de $f$ est tracée ci-dessous.` + FIG_PARABOLE + r`1. Montrer que $f$ est bien une densité de probabilité sur $[0 ; 2]$.

2. Montrer que la fonction de répartition de $X$ est donnée sur $[0 ; 2]$ par $F(x) = \frac{3x^2 - x^3}{4}$.

3. Calculer $P(X \le 1)$. Comment pouvait-on prévoir ce résultat sur le graphique ?

4. Calculer la probabilité qu'une séance dure plus de $1$ h $30$ min (aire coloriée). Donner la valeur exacte.

5. Calculer $E(X)$, puis $V(X)$. En déduire l'écart type, en minutes, arrondi à l'unité.`,
      solution: r`**1.** $f$ est une fonction polynôme, donc continue. Sur $[0 ; 2]$, $x \ge 0$ et $2 - x \ge 0$, donc $f(x) \ge 0$. Enfin $\displaystyle\int_0^2 \frac{3}{4}(2x - x^2)\,dx = \frac{3}{4}\left[x^2 - \frac{x^3}{3}\right]_0^2 = \frac{3}{4}\left(4 - \frac{8}{3}\right) = \frac{3}{4} \times \frac{4}{3} = 1$.

**2.** Pour $x \in [0 ; 2]$, $F(x) = \displaystyle\int_0^x f(t)\,dt = \frac{3}{4}\left(x^2 - \frac{x^3}{3}\right) = \frac{3x^2 - x^3}{4}$.

**3.** $P(X \le 1) = F(1) = \frac{3 - 1}{4} = \frac{1}{2}$. La courbe est symétrique par rapport à la droite d'équation $x = 1$ : les aires à gauche et à droite de cette droite sont égales.

**4.** $P(X > 1{,}5) = 1 - F(1{,}5) = 1 - \frac{3 \times 2{,}25 - 3{,}375}{4} = 1 - \frac{3{,}375}{4} = 1 - \frac{27}{32} = \frac{5}{32}$.

**5.** $E(X) = \displaystyle\int_0^2 \frac{3}{4}(2x^2 - x^3)\,dx = \frac{3}{4}\left[\frac{2x^3}{3} - \frac{x^4}{4}\right]_0^2 = \frac{3}{4}\left(\frac{16}{3} - 4\right) = 1$ heure.

$\displaystyle\int_0^2 \frac{3}{4}(2x^3 - x^4)\,dx = \frac{3}{4}\left[\frac{x^4}{2} - \frac{x^5}{5}\right]_0^2 = \frac{3}{4}\left(8 - \frac{32}{5}\right) = \frac{6}{5}$, donc $V(X) = \frac{6}{5} - 1^2 = \frac{1}{5}$.

$\sigma(X) = \sqrt{0{,}2} \approx 0{,}447$ heure, soit environ $27$ minutes.`
    },
    {
      id: 'TC1-ds-10', title: 'Pourquoi le bus se fait-il toujours attendre ?', difficulty: 4, points: 8,
      statement: r`Sur une ligne, les bus passent en alternance avec un intervalle de $5$ minutes, puis un intervalle de $15$ minutes, puis $5$ minutes, et ainsi de suite. L'intervalle moyen entre deux bus est donc de $10$ minutes. Une voyageuse, Inès, arrive à l'arrêt au hasard.

**Partie A : le modèle**

On choisit l'origine des temps au passage d'un bus : les bus suivants passent aux instants $5$ et $20$. L'instant d'arrivée $U$ d'Inès, en minutes, suit la loi uniforme sur $[0 ; 20]$.

1. Quelle est la probabilité qu'Inès arrive pendant l'intervalle long, entre les instants $5$ et $20$ ?

2. On note $g(u)$ le temps d'attente d'Inès si elle arrive à l'instant $u$. Exprimer $g(u)$ pour $u \in [0 ; 5]$, puis pour $u \in\, ]5 ; 20]$.

3. Calculer la probabilité qu'Inès attende plus de $5$ minutes.

**Partie B : l'attente moyenne**

4. L'attente moyenne est la valeur moyenne de $g$ sur $[0 ; 20]$, soit $\frac{1}{20}\left(\displaystyle\int_0^5 (5 - u)\,du + \int_5^{20} (20 - u)\,du\right)$. Justifier cette écriture, puis calculer l'attente moyenne.

5. Quelle serait l'attente moyenne si les bus passaient régulièrement toutes les $10$ minutes ? Comparer.

**Partie C : le cas général**

6. Les intervalles alternent maintenant entre $a$ et $b$ minutes, avec $a > 0$ et $b > 0$. On admet que l'attente moyenne est $M = \frac{a^2 + b^2}{2(a + b)}$. Montrer que $M - \frac{a + b}{4} = \frac{(a - b)^2}{4(a + b)}$ et conclure.`,
      solution: r`**1.** $P(5 \le U \le 20) = \frac{20 - 5}{20} = \frac{3}{4}$. Un intervalle sur deux est long, mais Inès tombe trois fois sur quatre dans un intervalle long.

**2.** Si $u \in [0 ; 5]$, elle prend le bus de l'instant $5$ : $g(u) = 5 - u$. Si $u \in\, ]5 ; 20]$, elle prend celui de l'instant $20$ : $g(u) = 20 - u$.

**3.** Sur $[0 ; 5]$, l'attente ne dépasse pas $5$ minutes. Sur $]5 ; 20]$, $20 - u > 5$ équivaut à $u < 15$. L'événement est donc réalisé quand $5 < U < 15$ : la probabilité est $\frac{10}{20} = \frac{1}{2}$.

**4.** La densité de $U$ est $\frac{1}{20}$ sur $[0 ; 20]$, et on remplace $g(u)$ par son expression sur chacun des deux intervalles (question 2).

$\displaystyle\int_0^5 (5 - u)\,du = \frac{5^2}{2} = 12{,}5$ et $\displaystyle\int_5^{20} (20 - u)\,du = \frac{15^2}{2} = 112{,}5$ (aires de triangles rectangles isocèles). L'attente moyenne est $\frac{12{,}5 + 112{,}5}{20} = \frac{125}{20} = 6{,}25$ minutes.

**5.** Avec des passages réguliers, l'attente suivrait la loi uniforme sur $[0 ; 10]$, d'espérance $5$ minutes. L'irrégularité des passages allonge l'attente moyenne de $1{,}25$ minute, alors que le nombre de bus est le même.

**6.** $M - \frac{a + b}{4} = \frac{2(a^2 + b^2) - (a + b)^2}{4(a + b)} = \frac{a^2 - 2ab + b^2}{4(a + b)} = \frac{(a - b)^2}{4(a + b)} \ge 0$.

L'intervalle moyen est $\frac{a + b}{2}$ : avec des passages réguliers, l'attente moyenne serait $\frac{a + b}{4}$. L'attente moyenne est donc toujours au moins égale à celle d'une ligne régulière, avec égalité seulement si $a = b$. C'est le **paradoxe de l'inspection**.`
    },
    {
      id: 'TC1-ds-11', title: 'Toute minute commencée est due', difficulty: 4, points: 8,
      statement: r`Un service téléphonique facture $0{,}10$ euro par minute : **toute minute commencée est due**. La durée $T$ d'un appel, en minutes, suit la loi exponentielle de paramètre $\lambda = 0{,}4$. On note $N$ le nombre de minutes facturées : $N = 1$ si $0 < T \le 1$, $N = 2$ si $1 < T \le 2$, et ainsi de suite.

1. Quelle est la durée moyenne d'un appel ?

2. Calculer la probabilité qu'un appel soit facturé une seule minute. Arrondir au millième.

3. Soit $k$ un entier, $k \ge 1$. Exprimer $P(N = k)$ avec une probabilité portant sur $T$, puis montrer que $P(N = k) = \left(e^{-0{,}4}\right)^{k - 1}\left(1 - e^{-0{,}4}\right)$.

4. En déduire que $N$ suit une loi géométrique dont on précisera le paramètre.

5. Calculer $E(N)$, arrondi au centième, et comparer à $E(T)$. En déduire le prix moyen d'un appel, arrondi au centime.

6. Calculer $P(N > 5)$, arrondi au millième.

7. Un appel dure depuis plus de $3$ minutes. Quelle est la probabilité qu'il soit facturé plus de $5$ minutes ? Arrondir au millième.`,
      solution: r`**1.** $E(T) = \frac{1}{0{,}4} = 2{,}5$ minutes.

**2.** $P(N = 1) = P(0 < T \le 1) = 1 - e^{-0{,}4} \approx 0{,}330$.

**3.** $N = k$ équivaut à $k - 1 < T \le k$. Donc $P(N = k) = e^{-0{,}4(k - 1)} - e^{-0{,}4k} = e^{-0{,}4(k - 1)}\left(1 - e^{-0{,}4}\right) = \left(e^{-0{,}4}\right)^{k - 1}\left(1 - e^{-0{,}4}\right)$.

**4.** On pose $p = 1 - e^{-0{,}4}$. Alors $1 - p = e^{-0{,}4}$ et $P(N = k) = (1 - p)^{k - 1}p$ : $N$ suit la loi géométrique de paramètre $p = 1 - e^{-0{,}4}$.

**5.** $E(N) = \frac{1}{1 - e^{-0{,}4}} \approx 3{,}03$ minutes. C'est environ $0{,}53$ minute de plus que la durée moyenne réelle, à cause de l'arrondi à la minute supérieure. Le prix moyen est $0{,}10 \times E(N) \approx 0{,}30$ euro.

**6.** $P(N > 5) = P(T > 5) = e^{-0{,}4 \times 5} = e^{-2} \approx 0{,}135$.

**7.** On cherche $P_{T > 3}(T > 5)$. La loi exponentielle est sans mémoire : cette probabilité vaut $P(T > 2) = e^{-0{,}8} \approx 0{,}449$.`
    },
    {
      id: 'TC1-ds-12', title: 'La vie d\'un atome radioactif', difficulty: 4, points: 8,
      statement: r`L'iode 131 est utilisé en médecine. La durée de vie $T$ d'un atome d'iode 131, en jours, suit une loi exponentielle de paramètre $\lambda$. Sa **demi-vie** est d'environ $8$ jours : on prendra $P(T > 8) = \frac{1}{2}$.

**Partie A : le paramètre**

1. Montrer que $\lambda = \frac{\ln 2}{8}$ et que, pour tout $t \ge 0$, $P(T > t) = \left(\frac{1}{2}\right)^{t/8}$.

2. Quelle est la probabilité qu'un atome soit encore présent au bout de $24$ jours ? Donner la valeur exacte.

3. Un échantillon contient un très grand nombre d'atomes. Au bout de combien de jours reste-t-il $1\,\%$ des atomes ? Arrondir au dixième.

**Partie B : la durée de vie moyenne**

4. Soit $G$ la fonction définie sur $[0 ; +\infty[$ par $G(x) = -\left(x + \frac{1}{\lambda}\right)e^{-\lambda x}$. Montrer que $G$ est une primitive de la fonction $x \mapsto \lambda x e^{-\lambda x}$.

5. En déduire $\displaystyle\int_0^t \lambda x e^{-\lambda x}\,dx$ en fonction de $t$ et de $\lambda$.

6. On admet que $t e^{-\lambda t}$ tend vers $0$ quand $t$ tend vers $+\infty$. Retrouver la valeur de $E(T)$, puis en donner une valeur arrondie au dixième de jour.

7. Quelle est la probabilité qu'un atome dépasse sa durée de vie moyenne ? Ce résultat dépend-il de $\lambda$ ?`,
      solution: r`**1.** $P(T > 8) = e^{-8\lambda} = \frac{1}{2}$, donc $-8\lambda = -\ln 2$ et $\lambda = \frac{\ln 2}{8}$. Alors $P(T > t) = e^{-\frac{t}{8}\ln 2} = \left(e^{-\ln 2}\right)^{t/8} = \left(\frac{1}{2}\right)^{t/8}$.

**2.** $P(T > 24) = \left(\frac{1}{2}\right)^3 = \frac{1}{8}$.

**3.** La proportion d'atomes restants est très proche de $P(T > t)$. On résout $e^{-\lambda t} = 0{,}01$ : $t = \frac{\ln 100}{\lambda} = \frac{8\ln 100}{\ln 2} \approx 53{,}2$ jours.

**4.** $G'(x) = -1 \times e^{-\lambda x} - \left(x + \frac{1}{\lambda}\right) \times \left(-\lambda e^{-\lambda x}\right) = -e^{-\lambda x} + \lambda x e^{-\lambda x} + e^{-\lambda x} = \lambda x e^{-\lambda x}$. Donc $G$ est bien une primitive de $x \mapsto \lambda x e^{-\lambda x}$.

**5.** $\displaystyle\int_0^t \lambda x e^{-\lambda x}\,dx = G(t) - G(0) = \frac{1}{\lambda} - \left(t + \frac{1}{\lambda}\right)e^{-\lambda t}$.

**6.** Quand $t$ tend vers $+\infty$, $te^{-\lambda t}$ et $e^{-\lambda t}$ tendent vers $0$. L'intégrale tend vers $\frac{1}{\lambda}$ : $E(T) = \frac{1}{\lambda} = \frac{8}{\ln 2} \approx 11{,}5$ jours.

**7.** $P\left(T > \frac{1}{\lambda}\right) = e^{-\lambda \times \frac{1}{\lambda}} = e^{-1} \approx 0{,}368$. Ce résultat ne dépend pas de $\lambda$ : pour toute loi exponentielle, environ $37\,\%$ des durées dépassent la moyenne.`
    },
    {
      id: 'TC1-ds-13', title: 'Le car du matin', difficulty: 1, points: 4,
      statement: r`La durée $X$ du trajet en car entre un village et un lycée, en minutes, suit la loi uniforme sur $[35 ; 55]$ (données fictives).

1. Donner la densité de $X$, puis montrer que sa fonction de répartition est donnée par $F(x) = \frac{x - 35}{20}$ pour $x \in [35 ; 55]$.

2. À l'aide de $F$, calculer la probabilité que le trajet dure au plus $40$ minutes, puis la probabilité qu'il dure plus de $50$ minutes.

3. Un élève veut arriver à l'heure avec une probabilité de $0{,}9$. Déterminer la durée $c$ telle que $P(X \le c) = 0{,}9$. À quelle heure le car doit-il partir pour que l'élève arrive avant $8$ h avec cette probabilité ?

4. Calculer $E(X)$ et $V(X)$, puis l'écart type arrondi au dixième.`,
      solution: r`**1.** $f(x) = \frac{1}{55 - 35} = \frac{1}{20}$ pour $x \in [35 ; 55]$. Alors $F(x) = P(X \le x) = \displaystyle\int_{35}^x \frac{1}{20}\,dt = \frac{x - 35}{20}$.

**2.** $P(X \le 40) = F(40) = \frac{40 - 35}{20} = \frac{1}{4}$. Ensuite $P(X > 50) = 1 - F(50) = 1 - \frac{15}{20} = \frac{1}{4}$.

**3.** $F(c) = 0{,}9 \iff \frac{c - 35}{20} = 0{,}9 \iff c = 35 + 18 = 53$. Le trajet dure au plus $53$ minutes avec la probabilité $0{,}9$. Le car doit donc partir $53$ minutes avant $8$ h, soit à $7$ h $07$.

**4.** $E(X) = \frac{35 + 55}{2} = 45$ minutes et $V(X) = \frac{(55 - 35)^2}{12} = \frac{400}{12} = \frac{100}{3}$. L'écart type est $\sigma(X) = \sqrt{\frac{100}{3}} \approx 5{,}8$ minutes.`
    },
    {
      id: 'TC1-ds-14', title: 'De la fonction de répartition à la densité', difficulty: 2, points: 5,
      statement: r`La durée $X$ de recharge d'une tablette, en heures, prend ses valeurs dans $[0 ; 3]$. Sa fonction de répartition est donnée, pour $x \in [0 ; 3]$, par $F(x) = \frac{6x - x^2}{9}$ (modèle fictif).

1. Calculer $F(0)$ et $F(3)$. Ces valeurs étaient-elles prévisibles ?

2. Calculer $P(X \le 1)$, puis $P(1 \le X \le 2)$.

3. Déterminer la densité $f$ de $X$ sur $[0 ; 3]$ et vérifier qu'elle est positive sur cet intervalle.

4. Calculer l'espérance $E(X)$.

5. La médiane de $X$ est le réel $m$ de $[0 ; 3]$ tel que $F(m) = \frac{1}{2}$. Déterminer sa valeur exacte, puis une valeur arrondie au centième. La comparer à $E(X)$.`,
      solution: r`**1.** $F(0) = 0$ et $F(3) = \frac{18 - 9}{9} = 1$. C'était prévisible : $X$ prend toutes ses valeurs entre $0$ et $3$, donc $P(X \le 0) = 0$ et $P(X \le 3) = 1$.

**2.** $P(X \le 1) = F(1) = \frac{6 - 1}{9} = \frac{5}{9}$. Comme $F(2) = \frac{12 - 4}{9} = \frac{8}{9}$, on a $P(1 \le X \le 2) = F(2) - F(1) = \frac{8}{9} - \frac{5}{9} = \frac{1}{3}$.

**3.** La densité est la dérivée de la fonction de répartition : $f(x) = F'(x) = \frac{6 - 2x}{9}$. Pour $x \in [0 ; 3]$, $2x \le 6$, donc $f(x) \ge 0$.

**4.** $E(X) = \displaystyle\int_0^3 x\,f(x)\,dx = \int_0^3 \frac{6x - 2x^2}{9}\,dx = \left[\frac{x^2}{3} - \frac{2x^3}{27}\right]_0^3 = 3 - 2 = 1$ heure.

**5.** $F(m) = \frac{1}{2} \iff 6m - m^2 = 4{,}5 \iff m^2 - 6m + 4{,}5 = 0$. Le discriminant est $36 - 18 = 18$, donc les solutions sont $\frac{6 - \sqrt{18}}{2}$ et $\frac{6 + \sqrt{18}}{2}$. La seconde est plus grande que $3$ : on garde $m = \frac{6 - 3\sqrt{2}}{2} \approx 0{,}88$ heure.

La médiane est plus petite que l'espérance : la moitié des recharges durent moins de $0{,}88$ heure environ, mais quelques recharges plus longues augmentent la moyenne.`
    },
    {
      id: 'TC1-ds-15', title: 'Deux fournisseurs de batteries', difficulty: 3, points: 6,
      statement: r`Un atelier achète $60\,\%$ de ses batteries au fournisseur A et $40\,\%$ au fournisseur B (données fictives). La durée de vie d'une batterie, en années, suit une loi exponentielle d'espérance $10$ si elle vient de A, et une loi exponentielle d'espérance $5$ si elle vient de B.

On choisit une batterie au hasard dans le stock. On note $A$ et $B$ les événements « la batterie vient du fournisseur A » et « la batterie vient du fournisseur B », et $T$ la durée de vie de la batterie. Les valeurs approchées seront arrondies au millième.

1. Donner le paramètre de chacune des deux lois exponentielles.

2. Calculer $P_A(T > 5)$ et $P_B(T > 5)$.

3. À l'aide d'un arbre, montrer que $P(T > 5) = 0{,}6e^{-0{,}5} + 0{,}4e^{-1}$ et en donner une valeur approchée.

4. La batterie fonctionne encore au bout de $5$ ans. Quelle est la probabilité qu'elle vienne du fournisseur A ? Comparer à $0{,}6$ et expliquer.

5. Calculer $P(T > 10)$, puis $P_{T > 5}(T > 10)$. La durée de vie $T$ est-elle sans mémoire ?`,
      solution: r`**1.** Le paramètre est l'inverse de l'espérance : $\frac{1}{10} = 0{,}1$ pour A et $\frac{1}{5} = 0{,}2$ pour B.

**2.** $P_A(T > 5) = e^{-0{,}1 \times 5} = e^{-0{,}5} \approx 0{,}607$ et $P_B(T > 5) = e^{-0{,}2 \times 5} = e^{-1} \approx 0{,}368$.

**3.** $A$ et $B$ forment une partition de l'univers. D'après la formule des probabilités totales, $P(T > 5) = P(A) \times P_A(T > 5) + P(B) \times P_B(T > 5) = 0{,}6e^{-0{,}5} + 0{,}4e^{-1} \approx 0{,}511$.

**4.** $P_{T > 5}(A) = \frac{P(A) \times P_A(T > 5)}{P(T > 5)} = \frac{0{,}6e^{-0{,}5}}{0{,}6e^{-0{,}5} + 0{,}4e^{-1}} \approx 0{,}712$. Cette probabilité dépasse $0{,}6$ : les batteries de A durent plus longtemps en moyenne, donc une batterie qui a déjà tenu $5$ ans vient plus souvent de A.

**5.** De la même façon, $P(T > 10) = 0{,}6e^{-1} + 0{,}4e^{-2} \approx 0{,}275$. L'événement $T > 10$ est inclus dans $T > 5$, donc $P_{T > 5}(T > 10) = \frac{P(T > 10)}{P(T > 5)} = \frac{0{,}6e^{-1} + 0{,}4e^{-2}}{0{,}6e^{-0{,}5} + 0{,}4e^{-1}} \approx 0{,}538$.

Si $T$ était sans mémoire, on trouverait $P(T > 5) \approx 0{,}511$. Les deux valeurs sont différentes : $T$ n'est **pas** sans mémoire, donc $T$ ne suit pas une loi exponentielle. Pourtant, chacune des deux lois de départ est sans mémoire. Ici, avoir tenu $5$ ans donne une information sur l'origine de la batterie.`
    },
    {
      id: 'TC1-ds-16', title: 'Compléter la collection', difficulty: 4, points: 8,
      statement: r`Chaque boîte d'un jeu contient une figurine. Il y a $4$ modèles différents. Le modèle contenu dans une boîte est choisi au hasard : les $4$ modèles sont équiprobables et les boîtes sont indépendantes. On ouvre des boîtes jusqu'à posséder les $4$ modèles.

**Partie A : le dernier modèle**

1. Noé possède déjà $3$ modèles. On note $X$ le nombre de boîtes qu'il doit encore ouvrir pour obtenir le quatrième. Justifier que $X$ suit une loi géométrique et préciser son paramètre et son espérance.

2. Calculer $P(X > 8)$, arrondie au millième.

3. Combien de boîtes doit-il prévoir pour terminer sa collection avec une probabilité d'au moins $0{,}95$ ?

**Partie B : la collection entière**

Lou n'a encore aucune figurine. La première boîte lui apporte toujours un nouveau modèle. On note $X_1$ le nombre de boîtes ouvertes ensuite pour obtenir un 2e modèle, puis $X_2$ le nombre de boîtes supplémentaires pour un 3e modèle, et $X_3$ pour le dernier. On admet que $X_1$, $X_2$ et $X_3$ sont indépendantes. Le nombre total de boîtes ouvertes est $N = 1 + X_1 + X_2 + X_3$.

4. Montrer que $X_1$ suit la loi géométrique de paramètre $\frac{3}{4}$. Donner les lois de $X_2$ et de $X_3$.

5. Calculer $P(N = 4)$.

6. On admet que l'espérance d'une somme est égale à la somme des espérances. Calculer $E(N)$.

**Partie C : une simulation**

7. Compléter les deux lignes de cette fonction, qui simule une collection de n modèles et renvoie le nombre de boîtes ouvertes.` + py('from random import randint', '', 'def collection(n):', '    possedes = []', '    boites = 0', '    while len(possedes) < ...:', '        modele = randint(1, n)', '        boites = boites + 1', '        if modele not in possedes:', '            ...', '    return boites') + r`
8. On calcule la moyenne de $100\,000$ appels de collection(6). De quel nombre sera-t-elle très probablement proche ?`,
      solution: r`**1.** Chaque boîte contient le modèle manquant avec la probabilité $\frac{1}{4}$. On répète cette épreuve de Bernoulli de façon identique et indépendante, et $X$ est le rang du premier succès : $X$ suit la loi géométrique de paramètre $\frac{1}{4}$. Son espérance est $E(X) = 4$.

**2.** $X > 8$ signifie que les $8$ boîtes suivantes ne contiennent pas le modèle manquant : $P(X > 8) = 0{,}75^8 \approx 0{,}100$.

**3.** On veut $P(X \le n) = 1 - 0{,}75^n \ge 0{,}95$, soit $0{,}75^n \le 0{,}05$. Comme $\ln(0{,}75) < 0$, on obtient $n \ge \frac{\ln(0{,}05)}{\ln(0{,}75)}$, avec $\frac{\ln(0{,}05)}{\ln(0{,}75)} \approx 10{,}4$. Il doit prévoir au moins $11$ boîtes.

**4.** Avec un seul modèle en main, une boîte apporte un nouveau modèle avec la probabilité $\frac{3}{4}$. $X_1$ est le rang du premier succès : $X_1$ suit la loi géométrique de paramètre $\frac{3}{4}$. De même, avec deux modèles, il en manque deux : $X_2$ suit la loi géométrique de paramètre $\frac{2}{4} = \frac{1}{2}$. Avec trois modèles, il en manque un : $X_3$ suit la loi géométrique de paramètre $\frac{1}{4}$.

**5.** $N = 4$ signifie $X_1 = 1$, $X_2 = 1$ et $X_3 = 1$. Par indépendance, $P(N = 4) = \frac{3}{4} \times \frac{1}{2} \times \frac{1}{4} = \frac{3}{32}$.

**6.** $E(X_1) = \frac{4}{3}$, $E(X_2) = 2$ et $E(X_3) = 4$, donc $E(N) = 1 + \frac{4}{3} + 2 + 4 = \frac{25}{3} \approx 8{,}3$ boîtes. Le dernier modèle demande à lui seul $4$ boîtes en moyenne, presque la moitié du total.

**7.** La boucle continue tant que l'on n'a pas les n modèles, et on ajoute à la liste chaque nouveau modèle.` + py('from random import randint', '', 'def collection(n):', '    possedes = []', '    boites = 0', '    while len(possedes) < n:', '        modele = randint(1, n)', '        boites = boites + 1', '        if modele not in possedes:', '            possedes.append(modele)', '    return boites') + r`
**8.** D'après la loi des grands nombres, la moyenne sera très probablement proche de l'espérance. Avec $6$ modèles, les probabilités d'obtenir un nouveau modèle sont successivement $1$, $\frac{5}{6}$, $\frac{4}{6}$, $\frac{3}{6}$, $\frac{2}{6}$ et $\frac{1}{6}$. L'espérance est donc $1 + \frac{6}{5} + \frac{6}{4} + \frac{6}{3} + \frac{6}{2} + 6 = 14{,}7$ boîtes.`
    }
  ];

  // =================================================================================================================
  // TC2 : cours
  // =================================================================================================================
  const FIG_MOINDRES = nuage('Nuage de cinq points (1 ; 3), (2 ; 7), (3 ; 5), (4 ; 11), (5 ; 9). La droite d\'équation y = 1,6x + 2,2 est tracée. Des pointillés verticaux relient chaque point à la droite. Le point moyen G(3 ; 7) est sur la droite.', {
    P: [[1, 3], [2, 7], [3, 5], [4, 11], [5, 9]], droite: [1.6, 2.2], ecarts: true, G: [3, 7], de: 0.4, a: 5.6, w: 340, h: 270, xmax: 6, ymax: 12, tx: grad(0, 6), ty: grad(1, 12)
  });
  const FIG_LORENZ = lorenz('Courbe de Lorenz de la fonction L(x) = x², de (0 ; 0) à (100 % ; 100 %). La première bissectrice est tracée en pointillés, au-dessus de la courbe. L\'aire comprise entre les deux est coloriée.', { f: (x) => x * x, aire: true });

  const COURS_TC2 = {
    title: 'TC2 : Statistiques à deux variables et inégalités de répartition (maths complémentaires)',
    domain: 'Probabilités et Statistiques',
    objectives: [
      r`Représenter un nuage de points et calculer les coordonnées du **point moyen**.`,
      r`Déterminer la droite des moindres carrés, à la calculatrice ou par le calcul, et expliquer le sens de « moindres carrés ».`,
      r`Calculer et interpréter un coefficient de corrélation, sans confondre **corrélation et causalité**.`,
      r`Se ramener à un ajustement affine par un **changement de variable**.`,
      r`Utiliser un ajustement pour interpoler ou extrapoler, avec un regard critique.`,
      r`Lire, construire et modéliser une **courbe de Lorenz**.`,
      r`Calculer un **indice de Gini** à l'aide d'une intégrale et comparer des répartitions.`
    ],
    keyPoints: [
      {
        title: '1. Nuage de points et point moyen',
        content: r`Une **série statistique à deux variables** associe à chaque individu deux nombres $x_i$ et $y_i$ (par exemple l'âge et le prix d'une voiture). On la représente par le **nuage** des $n$ points $M_i(x_i ; y_i)$.
• Le **point moyen** est $G(\bar{x} ; \bar{y})$, où $\bar{x} = \frac{x_1 + \dots + x_n}{n}$ et $\bar{y} = \frac{y_1 + \dots + y_n}{n}$.
• **On regarde d'abord la forme du nuage.** Les points sont-ils presque alignés ? Suivent-ils une courbe ? Sont-ils dispersés sans ordre ?
• **Exemple** : pour les points $(1 ; 3)$, $(2 ; 7)$, $(3 ; 5)$, $(4 ; 11)$ et $(5 ; 9)$, $\bar{x} = \frac{15}{5} = 3$ et $\bar{y} = \frac{35}{5} = 7$, donc $G(3 ; 7)$.`
      },
      {
        title: '2. Ajustement affine : que veut dire « moindres carrés » ?',
        content: r`Quand le nuage est allongé, on cherche une droite $y = ax + b$ qui passe **au plus près** des points. Pour l'abscisse $x_i$, la droite prévoit $ax_i + b$ alors que l'on a observé $y_i$. L'écart **vertical** est $y_i - (ax_i + b)$.
La **droite des moindres carrés** (ou droite de régression de $y$ en $x$) est celle qui rend la plus petite possible la somme des carrés de ces écarts :
$$S(a ; b) = \sum_{i=1}^{n}\big(y_i - (ax_i + b)\big)^2.$$` + FIG_MOINDRES + r`• **Pourquoi des carrés ?** Des écarts positifs et négatifs se compenseraient dans une simple somme. Avec les carrés, tout écart compte, et les grands écarts comptent davantage.
• La droite des moindres carrés **passe toujours par le point moyen $G$**.
• **Exemple** (figure) : la droite est $y = 1{,}6x + 2{,}2$. Elle prévoit $3{,}8$, $5{,}4$, $7$, $8{,}6$ et $10{,}2$, donc $S = (-0{,}8)^2 + 1{,}6^2 + (-2)^2 + 2{,}4^2 + (-1{,}2)^2 = 14{,}4$. Toute autre droite donne une somme plus grande.`
      },
      {
        title: '3. Calculer la droite des moindres carrés',
        content: r`On note $V(x) = \frac{1}{n}\sum (x_i - \bar{x})^2$ la variance des $x_i$ et $\mathrm{cov}(x ; y) = \frac{1}{n}\sum (x_i - \bar{x})(y_i - \bar{y})$ la **covariance** des deux séries. Si les $x_i$ ne sont pas tous égaux :
$$a = \frac{\mathrm{cov}(x ; y)}{V(x)} \qquad\text{et}\qquad b = \bar{y} - a\bar{x}.$$
• Pour un calcul rapide : $\mathrm{cov}(x ; y) = \overline{xy} - \bar{x}\,\bar{y}$, où $\overline{xy}$ est la moyenne des produits $x_iy_i$.
• **Interprétation de $a$** : quand $x$ augmente de $1$, l'ajustement prévoit que $y$ varie de $a$.
• **À la calculatrice** : on saisit les deux listes dans le menu statistiques, puis on choisit la régression linéaire $y = ax + b$. On lit $a$, $b$ et $r$.
• **Exemple** : avec les cinq points ci-dessus, $V(x) = 2$ et $\mathrm{cov}(x ; y) = \frac{(-2)(-4) + 0 + 0 + 1 \times 4 + 2 \times 2}{5} = 3{,}2$. Donc $a = \frac{3{,}2}{2} = 1{,}6$ et $b = 7 - 1{,}6 \times 3 = 2{,}2$.`
      },
      {
        title: '4. Démonstration : la droite des moindres carrés',
        content: r`On pose $X_i = x_i - \bar{x}$, $Y_i = y_i - \bar{y}$ et $c = \bar{y} - a\bar{x} - b$. Alors $y_i - ax_i - b = (Y_i - aX_i) + c$.
• **On développe.** Les sommes $\sum X_i$ et $\sum Y_i$ sont nulles, donc le terme $2c\sum (Y_i - aX_i)$ disparaît :
$$S(a ; b) = \sum_{i=1}^{n}(Y_i - aX_i)^2 + nc^2.$$
• **Choix de $b$.** Le terme $nc^2$ est positif ou nul. Il est minimal quand $c = 0$, c'est-à-dire $b = \bar{y} - a\bar{x}$ : la droite passe par $G$.
• **Choix de $a$.** Il reste $\sum (Y_i - aX_i)^2 = n\big(a^2\,V(x) - 2a\,\mathrm{cov}(x ; y) + V(y)\big)$. C'est un **trinôme** du second degré en $a$, de coefficient dominant positif. Il est minimal pour
$$a = \frac{2\,\mathrm{cov}(x ; y)}{2\,V(x)} = \frac{\mathrm{cov}(x ; y)}{V(x)}.$$
Le minimum de la somme des carrés est donc atteint pour une seule droite, celle du point 3.`
      },
      {
        title: '5. Coefficient de corrélation',
        content: r`On suppose que les $x_i$ ne sont pas tous égaux, et que les $y_i$ ne sont pas tous égaux non plus. Le **coefficient de corrélation linéaire** mesure à quel point les points sont proches d'une droite :
$$r = \frac{\mathrm{cov}(x ; y)}{\sigma(x)\,\sigma(y)}, \qquad\text{où } \sigma(x) = \sqrt{V(x)} \text{ et } \sigma(y) = \sqrt{V(y)}.$$
• $r$ n'a pas d'unité et $-1 \le r \le 1$.
• $r$ a le **même signe** que la pente $a$ : positif si $y$ a tendance à augmenter avec $x$, négatif s'il a tendance à diminuer.
• Plus $r$ est proche de $1$ ou de $-1$, plus les points sont proches d'une droite. Si $r = 1$ ou $r = -1$, ils sont exactement alignés.
• Si $r$ est proche de $0$, un ajustement **affine** n'est pas adapté. Les points peuvent pourtant suivre une courbe.
• **Exemple** : avec les cinq points du cours, $V(y) = 8$ et $r = \frac{3{,}2}{\sqrt{2 \times 8}} = \frac{3{,}2}{4} = 0{,}8$ : les points montent, mais ils restent dispersés autour de la droite.`
      },
      {
        title: '6. Se ramener à un ajustement affine par un changement de variable',
        content: r`Quand le nuage suit une courbe, on transforme une variable pour obtenir des points presque alignés, puis on revient à la variable de départ.
| Modèle cherché | Changement de variable | Relation affine |
| :---: | :---: | :---: |
| $y = k e^{ax}$ avec $k > 0$ | $z = \ln y$ | $z = ax + \ln k$ |
| $y = ax^2 + b$ | $t = x^2$ | $y = at + b$ |
| $y = a\ln x + b$ | $t = \ln x$ | $y = at + b$ |
| $y = \dfrac{1}{ax + b}$ | $z = \dfrac{1}{y}$ | $z = ax + b$ |

• **Évolution exponentielle** : si $z = \ln y$ et si l'ajustement donne $z = ax + b$, alors $y = e^{ax + b} = e^b \times e^{ax}$.
• Avec un modèle exponentiel, $y$ est multiplié par $e^a$ chaque fois que $x$ augmente de $1$. C'est l'outil adapté à une population de bactéries, à une désintégration radioactive ou à la puissance des processeurs.
• **Pour choisir entre deux modèles**, on compare les nuages transformés et leurs coefficients de corrélation, mais aussi le sens du modèle dans la situation.`
      },
      {
        title: '7. Interpoler, extrapoler',
        content: r`Un ajustement permet d'estimer $y$ pour une valeur de $x$ qui n'a pas été observée.
• **Interpolation** : la valeur de $x$ est **entre** les valeurs observées. L'estimation est en général raisonnable si l'ajustement est bon.
• **Extrapolation** : la valeur de $x$ est **en dehors** des valeurs observées. C'est plus risqué : rien ne garantit que la tendance se poursuit.
• **Regard critique** : plus on s'éloigne des données, moins l'estimation est fiable. Un modèle affine peut annoncer un prix négatif ou un record du monde impossible. C'est une question importante pour le climat, la démographie ou l'économie.`
      },
      {
        title: '8. Corrélation n\'est pas causalité',
        content: r`Un coefficient $r$ proche de $1$ dit que deux grandeurs **varient ensemble**. Il ne dit pas que l'une est la **cause** de l'autre. Trois explications sont possibles :
• l'une agit réellement sur l'autre (la tension et l'intensité dans un circuit) ;
• une **troisième variable** agit sur les deux : chez les écoliers, la pointure et la vitesse de lecture augmentent ensemble, car toutes deux augmentent avec l'**âge** ;
• c'est une **coïncidence** : en comparant beaucoup de séries entre elles, on finit par en trouver qui se ressemblent.
Pour établir une causalité, il faut d'autres arguments : une expérience contrôlée, un mécanisme connu, des études répétées.`
      },
      {
        title: '9. Répartition des richesses et courbe de Lorenz',
        content: r`On range une population de la personne la moins riche à la plus riche.
• **Rapport interdécile** : $\frac{D_9}{D_1}$, où $D_1$ et $D_9$ sont le premier et le neuvième décile. Au moins $10\,\%$ de la population a un niveau de vie inférieur ou égal à $D_1$, et au moins $90\,\%$ un niveau de vie inférieur ou égal à $D_9$. Un rapport de $4$ signifie que le seuil $D_9$ est $4$ fois le seuil $D_1$.
• **Courbe de Lorenz** : pour $x \in [0 ; 1]$, $L(x)$ est la part de la richesse totale possédée par la proportion $x$ la **moins riche** de la population. Si $L(0{,}5) = 0{,}2$, la moitié la moins riche possède $20\,\%$ du total.
• **En pratique**, on connaît quelques points (quintiles, déciles) et on les relie par une **ligne polygonale**. On peut aussi modéliser la courbe par une fonction.` + FIG_LORENZ + r`**Propriétés d'une fonction de Lorenz** : $L$ est continue, **croissante** et **convexe** sur $[0 ; 1]$, avec $L(0) = 0$ et $L(1) = 1$.
• **Position** : la courbe est **sous la première bissectrice**. En effet, la bissectrice est la sécante qui joint les points $(0 ; 0)$ et $(1 ; 1)$ de la courbe. Or, entre deux de ses points, la courbe d'une fonction convexe est en dessous de la sécante qui les joint. Donc $L(x) \le x$.
• **Égalité parfaite** : si tous possèdent autant, $L(x) = x$. Plus la courbe s'éloigne de la bissectrice, plus la répartition est inégale.`
      },
      {
        title: '10. Indice de Gini',
        content: r`L'**indice de Gini** $G$ est le **double de l'aire** comprise entre la première bissectrice et la courbe de Lorenz :
$$G = 2\int_0^1 \big(x - L(x)\big)\,dx = 1 - 2\int_0^1 L(x)\,dx.$$
• **Pourquoi le double ?** L'aire située sous la bissectrice vaut $\frac{1}{2}$ : avec le facteur $2$, l'indice est compris entre $0$ et $1$.
• $G = 0$ : égalité parfaite. Plus $G$ est proche de $1$, plus la répartition est inégale.
• **Exemple** (figure) : si $L(x) = x^2$, $G = 1 - 2 \times \frac{1}{3} = \frac{1}{3}$.
• **Avec une ligne polygonale** : on calcule l'aire sous la courbe avec des **trapèzes**. Le trapèze entre $x_1$ et $x_2$ a pour aire $(x_2 - x_1) \times \frac{L(x_1) + L(x_2)}{2}$.
• **Limite de l'indice** : deux répartitions différentes peuvent avoir le même indice de Gini. On regarde donc aussi la courbe.`
      },
      {
        title: '11. En Python',
        content: r`La première fonction renvoie les coefficients de la droite des moindres carrés, la seconde l'indice de Gini d'une ligne polygonale.` + py(
          'def moindres_carres(x, y):',
          '    n = len(x)',
          '    mx = sum(x) / n',
          '    my = sum(y) / n',
          '    cov = sum((x[i] - mx) * (y[i] - my) for i in range(n)) / n',
          '    var = sum((x[i] - mx)**2 for i in range(n)) / n',
          '    a = cov / var',
          '    return a, my - a * mx',
          '',
          'def gini(x, L):             # points (x[i] ; L[i]), de (0 ; 0) à (1 ; 1)',
          '    aire = 0',
          '    for i in range(len(x) - 1):',
          '        aire = aire + (x[i + 1] - x[i]) * (L[i] + L[i + 1]) / 2',
          '    return 1 - 2 * aire') + r`
Par exemple, moindres_carres([1, 2, 3, 4, 5], [3, 7, 5, 11, 9]) renvoie les nombres $1{,}6$ et $2{,}2$, à une très petite erreur de calcul près.`
      },
      {
        title: r`12. Pour aller plus loin : pourquoi $-1 \le r \le 1$ ?`,
        content: r`On suppose, comme au point 5, que les $x_i$ ne sont pas tous égaux et que les $y_i$ ne le sont pas non plus. En remplaçant $a$ par $\frac{\mathrm{cov}(x ; y)}{V(x)}$ dans le trinôme de la démonstration, on trouve la plus petite somme des carrés :
$$S_{\min} = n\left(V(y) - \frac{\mathrm{cov}(x ; y)^2}{V(x)}\right) = n\,V(y)\,(1 - r^2).$$
Une somme de carrés est positive ou nulle, donc $1 - r^2 \ge 0$ : on a bien $-1 \le r \le 1$. De plus, $S_{\min} = 0$ équivaut à $r^2 = 1$ : les points sont alors tous sur la droite.
**Vérification** sur l'exemple du cours : $5 \times \left(8 - \frac{3{,}2^2}{2}\right) = 5 \times 2{,}88 = 14{,}4$. C'est bien la somme trouvée au point 2.`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer la droite des moindres carrés à la main',
        example: r`On donne les points $(1 ; 9)$, $(2 ; 8)$, $(3 ; 5)$ et $(4 ; 2)$. Déterminer l'équation de la droite des moindres carrés de $y$ en $x$.`,
        steps: [
          r`**Étape 1 (Point moyen)** : $\bar{x} = \frac{10}{4} = 2{,}5$ et $\bar{y} = \frac{24}{4} = 6$, donc $G(2{,}5 ; 6)$.`,
          r`**Étape 2 (Écarts)** : les $x_i - \bar{x}$ valent $-1{,}5$, $-0{,}5$, $0{,}5$ et $1{,}5$ ; les $y_i - \bar{y}$ valent $3$, $2$, $-1$ et $-4$.`,
          r`**Étape 3 (Variance et covariance)** : $V(x) = \frac{2{,}25 + 0{,}25 + 0{,}25 + 2{,}25}{4} = 1{,}25$ et $\mathrm{cov}(x ; y) = \frac{-4{,}5 - 1 - 0{,}5 - 6}{4} = -3$.`,
          r`**Étape 4 (Coefficients)** : $a = \frac{-3}{1{,}25} = -2{,}4$ et $b = 6 - (-2{,}4) \times 2{,}5 = 12$.`,
          r`**Conclusion** : la droite a pour équation $y = -2{,}4x + 12$. Contrôle : elle passe par $G$, car $-2{,}4 \times 2{,}5 + 12 = 6$.`
        ]
      },
      {
        title: 'Méthode : Utiliser la calculatrice et faire une estimation',
        example: r`On relève la masse $y$ (en g) d'un plant selon son âge $x$ (en jours) : $(2 ; 5{,}1)$, $(4 ; 8{,}8)$, $(6 ; 13{,}2)$, $(8 ; 16{,}9)$. Estimer la masse à $5$ jours, puis à $30$ jours.`,
        steps: [
          r`**Étape 1 (Saisie)** : on entre les $x_i$ dans une liste, les $y_i$ dans une autre, puis on demande la régression linéaire.`,
          r`**Étape 2 (Lecture)** : on obtient $a \approx 1{,}99$, $b \approx 1{,}05$ et $r \approx 0{,}999$. Les points sont presque alignés : l'ajustement affine est justifié.`,
          r`**Étape 3 (Interpolation)** : pour $x = 5$, $y \approx 1{,}99 \times 5 + 1{,}05 = 11{,}0$. On estime la masse à $11$ g. Comme $5$ est entre $2$ et $8$, cette estimation est raisonnable.`,
          r`**Étape 4 (Extrapolation)** : pour $x = 30$, on trouve environ $60{,}8$ g. L'âge de $30$ jours est très loin des données : rien ne dit que la croissance garde ce rythme.`
        ]
      },
      {
        title: r`Méthode : Ajuster avec un changement de variable $z = \ln y$`,
        example: r`Une grandeur $y$ semble croître de façon exponentielle avec $x$. En posant $z = \ln y$, la calculatrice donne la droite $z = 0{,}2x + 3$. Exprimer $y$ en fonction de $x$, estimer $y$ pour $x = 6$, puis trouver $x$ pour que $y$ atteigne $200$.`,
        steps: [
          r`**Étape 1 (Retour à $y$)** : $\ln y = 0{,}2x + 3$, donc $y = e^{0{,}2x + 3} = e^3 \times e^{0{,}2x}$, avec $e^3 \approx 20{,}1$.`,
          r`**Étape 2 (Estimation)** : pour $x = 6$, $y = e^{0{,}2 \times 6 + 3} = e^{4{,}2} \approx 66{,}7$.`,
          r`**Étape 3 (Seuil)** : $e^{0{,}2x + 3} = 200 \iff 0{,}2x + 3 = \ln 200 \iff x = \frac{\ln 200 - 3}{0{,}2} \approx 11{,}5$.`,
          r`**À retenir** : on calcule d'abord $z$, puis on applique l'exponentielle. Une valeur de $z$ n'est pas une valeur de $y$.`
        ]
      },
      {
        title: 'Méthode : Étudier une fonction de Lorenz et calculer l\'indice de Gini',
        example: r`La répartition des revenus d'un pays est modélisée par $L(x) = 0{,}4x + 0{,}6x^3$ sur $[0 ; 1]$. Vérifier que $L$ convient, calculer l'indice de Gini, puis la part des $10\,\%$ les plus riches.`,
        steps: [
          r`**Étape 1 (Bornes)** : $L(0) = 0$ et $L(1) = 0{,}4 + 0{,}6 = 1$.`,
          r`**Étape 2 (Variations et convexité)** : $L'(x) = 0{,}4 + 1{,}8x^2 > 0$, donc $L$ est croissante. $L''(x) = 3{,}6x \ge 0$ sur $[0 ; 1]$, donc $L$ est convexe.`,
          r`**Étape 3 (Indice de Gini)** : $\displaystyle\int_0^1 L(x)\,dx = \left[0{,}2x^2 + 0{,}15x^4\right]_0^1 = 0{,}35$, donc $G = 1 - 2 \times 0{,}35 = 0{,}3$.`,
          r`**Étape 4 (Les plus riches)** : les $90\,\%$ les moins riches possèdent $L(0{,}9) = 0{,}36 + 0{,}4374 = 0{,}7974$. Les $10\,\%$ les plus riches possèdent donc $1 - 0{,}7974 \approx 20{,}3\,\%$ des revenus.`
        ]
      },
      {
        title: 'Méthode : Calculer un indice de Gini à partir de données',
        example: r`Dans une ville, les $25\,\%$, $50\,\%$ et $75\,\%$ des ménages les moins riches reçoivent respectivement $10\,\%$, $28\,\%$ et $54\,\%$ des revenus. Calculer l'indice de Gini de la ligne polygonale.`,
        steps: [
          r`**Étape 1 (Points)** : $(0 ; 0)$, $(0{,}25 ; 0{,}1)$, $(0{,}5 ; 0{,}28)$, $(0{,}75 ; 0{,}54)$ et $(1 ; 1)$.`,
          r`**Étape 2 (Trapèzes)** : chaque trapèze a pour largeur $0{,}25$. L'aire sous la ligne est $0{,}25 \times \left(\frac{0 + 0{,}1}{2} + \frac{0{,}1 + 0{,}28}{2} + \frac{0{,}28 + 0{,}54}{2} + \frac{0{,}54 + 1}{2}\right) = 0{,}25 \times 1{,}42 = 0{,}355$.`,
          r`**Étape 3 (Indice)** : $G = 1 - 2 \times 0{,}355 = 0{,}29$.`,
          r`**Contrôle** : la vraie courbe est convexe, donc un peu en dessous de la ligne polygonale. L'indice réel est donc un peu supérieur à $0{,}29$.`
        ]
      }
    ],
    traps: [
      r`⚠️ **Corrélation et causalité** : même avec $r = 0{,}99$, on ne peut pas écrire « $x$ fait augmenter $y$ ». On écrit : « $x$ et $y$ varient ensemble ».`,
      r`⚠️ **Écarts verticaux** : les moindres carrés utilisent les écarts en ordonnée, pas la distance des points à la droite.`,
      r`⚠️ **$r$ et $a$ sont deux nombres différents** : $a$ est la pente et dépend des unités ; $r$ mesure l'alignement et n'a pas d'unité. Une pente de $0{,}01$ peut aller avec $r = 1$.`,
      r`⚠️ **Oublier de revenir à $y$** : après $z = \ln y$, la droite donne $z$. Il reste à calculer $y = e^z$.`,
      r`⚠️ **Extrapoler trop loin** : une droite qui convient sur $10$ ans peut donner des valeurs absurdes au bout de $50$ ans.`,
      r`⚠️ **Lire une courbe de Lorenz à l'envers** : $L(0{,}9)$ est la part des $90\,\%$ les **moins** riches. La part des $10\,\%$ les plus riches est $1 - L(0{,}9)$.`,
      r`⚠️ **Oublier le facteur $2$** dans l'indice de Gini : l'aire entre la bissectrice et la courbe vaut $\frac{G}{2}$.`,
      r`⚠️ **Trop arrondir** : garde les valeurs de la calculatrice pour les calculs et n'arrondis qu'à la fin.`
    ],
    flashcards: [
      { q: 'Quelles sont les coordonnées du point moyen d\'un nuage ?', a: r`$G(\bar{x} ; \bar{y})$ : la moyenne des abscisses et la moyenne des ordonnées.` },
      { q: 'Que minimise la droite des moindres carrés de $y$ en $x$ ?', a: r`La somme des carrés des écarts **verticaux** : $\displaystyle\sum_{i=1}^n \big(y_i - (ax_i + b)\big)^2$.` },
      { q: 'Quel point appartient toujours à la droite des moindres carrés ?', a: r`Le point moyen $G(\bar{x} ; \bar{y})$, car $b = \bar{y} - a\bar{x}$.` },
      { q: 'Quelle est la pente de la droite des moindres carrés de $y$ en $x$ ?', a: r`$a = \dfrac{\mathrm{cov}(x ; y)}{V(x)}$.` },
      { q: r`Comment calcule-t-on le coefficient de corrélation $r$ ?`, a: r`$r = \dfrac{\mathrm{cov}(x ; y)}{\sigma(x)\,\sigma(y)}$. Il est toujours compris entre $-1$ et $1$.` },
      { q: r`Que signifie $r = -0{,}98$ ?`, a: r`Les points sont proches d'une droite **décroissante** : quand $x$ augmente, $y$ a tendance à diminuer.` },
      { q: r`$r$ est proche de $0$. Peut-on dire qu'il n'y a aucun lien entre $x$ et $y$ ?`, a: r`Non : il n'y a pas de lien **affine**, mais les points peuvent suivre une courbe, par exemple une parabole.` },
      { q: 'Quelle est la différence entre interpoler et extrapoler ?', a: r`**Interpoler** : estimer entre les valeurs observées. **Extrapoler** : estimer en dehors, ce qui est plus risqué.` },
      { q: r`On pose $z = \ln y$ et on obtient $z = ax + b$. Que vaut $y$ ?`, a: r`$y = e^{ax + b} = e^b \times e^{ax}$ : un modèle exponentiel.` },
      { q: 'Deux grandeurs sont fortement corrélées. L\'une est-elle la cause de l\'autre ?', a: r`On ne peut pas le conclure : une troisième variable peut agir sur les deux, ou ce peut être une coïncidence.` },
      { q: r`Courbe de Lorenz : que signifie $L(0{,}4) = 0{,}15$ ?`, a: r`Les $40\,\%$ les **moins riches** possèdent $15\,\%$ de la richesse totale.` },
      { q: 'Quelles propriétés possède une fonction de Lorenz $L$ ?', a: r`Continue, croissante et convexe sur $[0 ; 1]$, avec $L(0) = 0$ et $L(1) = 1$. Sa courbe est sous la première bissectrice.` },
      { q: 'Comment calcule-t-on l\'indice de Gini avec une intégrale ?', a: r`$G = 1 - 2\displaystyle\int_0^1 L(x)\,dx$ : le double de l'aire entre la bissectrice et la courbe de Lorenz.` },
      { q: r`Que signifie un indice de Gini égal à $0$ ?`, a: r`Égalité parfaite : chacun possède la même part, et $L(x) = x$.` },
      { q: r`Qu'est-ce que le rapport interdécile ?`, a: r`$\dfrac{D_9}{D_1}$ : le neuvième décile divisé par le premier. Il mesure l'écart entre les plus aisés et les plus modestes.` }
    ]
  };

  // =================================================================================================================
  // TC2 : exercices rédigés
  // =================================================================================================================
  const FIG_LORENZ_EXO = lorenz('Courbe de Lorenz : ligne polygonale qui relie les points (0 ; 0), (20 % ; 5 %), (40 % ; 15 %), (60 % ; 30 %), (80 % ; 50 %) et (100 % ; 100 %). La première bissectrice est en pointillés.', { P: [[0, 0], [0.2, 0.05], [0.4, 0.15], [0.6, 0.3], [0.8, 0.5], [1, 1]] });

  const EXOS_TC2 = [
    {
      id: 'TC2-1', tier: 1, title: 'Révisions et résultats', skill: 'Calculer les coordonnées d\'un point moyen',
      statement: r`Cinq élèves indiquent le nombre $x$ d'heures de révision et le nombre $y$ de points obtenus à un test sur $40$.

| $x_i$ | $2$ | $4$ | $6$ | $8$ | $10$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $y_i$ | $15$ | $19$ | $22$ | $28$ | $31$ |

Donner les coordonnées du point moyen $G$ du nuage.` + '\n\n*Écrire la réponse sous la forme (a ; b).*',
      answer: '(6;23)', placeholder: '(a ; b)',
      hint1: 'Le point moyen a pour coordonnées deux moyennes. Lesquelles ?',
      hint2: 'Additionne les cinq valeurs de chaque ligne, puis divise chaque total par le nombre d\'élèves.',
      solution: r`$\bar{x} = \frac{2 + 4 + 6 + 8 + 10}{5} = \frac{30}{5} = 6$ et $\bar{y} = \frac{15 + 19 + 22 + 28 + 31}{5} = \frac{115}{5} = 23$.

Le point moyen est $G(6 ; 23)$.`
    },
    {
      id: 'TC2-2', tier: 1, title: 'Vitesse à vélo et vent de face', skill: 'Faire une estimation avec un ajustement affine',
      statement: r`Un cycliste relève sa vitesse moyenne $y$, en km/h, selon la vitesse $x$ du vent de face, en km/h, pour $x$ compris entre $0$ et $25$. La droite d'ajustement a pour équation $y = -0{,}4x + 28$. Quelle vitesse moyenne peut-on estimer pour un vent de face de $15$ km/h ?`,
      answer: '22', placeholder: 'Un nombre',
      hint1: r`Dans l'équation de la droite, repère quelle lettre représente le vent.`,
      hint2: r`Remplace $x$ par $15$, en faisant attention au signe « moins » de la pente.`,
      solution: r`On remplace $x$ par $15$ : $y = -0{,}4 \times 15 + 28 = -6 + 28 = 22$.

On estime sa vitesse moyenne à $22$ km/h. Comme $15$ est compris entre $0$ et $25$, il s'agit d'une interpolation.`
    },
    {
      id: 'TC2-3', tier: 1, title: 'La part des plus riches', skill: 'Lire une courbe de Lorenz',
      statement: r`Voici la courbe de Lorenz de la répartition des patrimoines dans un pays.` + FIG_LORENZ_EXO + r`Quel pourcentage du patrimoine total les $40\,\%$ les **plus riches** possèdent-ils ?` + '\n\n*Écrire seulement le nombre.*',
      answer: '70', acceptedAnswers: ['70 %'], placeholder: 'Un nombre',
      hint1: r`La courbe donne la part des moins riches. Si l'on met de côté les $40\,\%$ les plus riches, quelle proportion de la population reste-t-il ?`,
      hint2: r`Lis sur la courbe la part possédée par les $60\,\%$ les moins riches, puis retire-la de $100\,\%$.`,
      solution: r`La courbe passe par le point $(60\,\% ; 30\,\%)$ : les $60\,\%$ les moins riches possèdent $30\,\%$ du patrimoine.

Les $40\,\%$ les plus riches possèdent donc $100 - 30 = 70$, soit $70\,\%$ du patrimoine total.`
    },
    {
      id: 'TC2-4', tier: 2, title: 'De la covariance à la droite', skill: 'Déterminer une droite des moindres carrés à partir de résumés statistiques',
      statement: r`Pour une série à deux variables, on a calculé $\bar{x} = 10$, $\bar{y} = 35$, $V(x) = 8$ et $\mathrm{cov}(x ; y) = -12$. Déterminer l'équation de la droite des moindres carrés de $y$ en $x$.` + '\n\n*Écrire la réponse sous la forme y = ax + b.*',
      answer: 'y=-1,5x+50', answerType: 'equationDroite', placeholder: 'y = …',
      hint1: r`La pente est un quotient de deux des quatre nombres donnés.`,
      hint2: r`Après la pente $a$, utilise le point moyen : $b = \bar{y} - a\bar{x}$.`,
      solution: r`$a = \frac{\mathrm{cov}(x ; y)}{V(x)} = \frac{-12}{8} = -1{,}5$.

$b = \bar{y} - a\bar{x} = 35 - (-1{,}5) \times 10 = 35 + 15 = 50$.

La droite des moindres carrés a pour équation $y = -1{,}5x + 50$.`
    },
    {
      id: 'TC2-5', tier: 2, title: 'Un nuage bien aligné ?', skill: 'Calculer un coefficient de corrélation',
      statement: r`Pour une série à deux variables, on donne $\mathrm{cov}(x ; y) = 18$, $\sigma(x) = 4$ et $\sigma(y) = 5$. Calculer le coefficient de corrélation $r$.`,
      answer: '0,9', placeholder: 'Un nombre',
      hint1: r`On divise la covariance par les deux écarts types.`,
      hint2: r`Le résultat doit être compris entre $-1$ et $1$ : c'est un bon contrôle.`,
      solution: r`$r = \frac{\mathrm{cov}(x ; y)}{\sigma(x) \times \sigma(y)} = \frac{18}{4 \times 5} = \frac{18}{20} = 0{,}9$.

Le coefficient est positif et assez proche de $1$ : le nuage est allongé autour d'une droite croissante.`
    },
    {
      id: 'TC2-6', tier: 2, title: 'Les salaires d\'une entreprise', skill: 'Calculer un rapport interdécile',
      statement: r`Voici les salaires mensuels, en euros, des $20$ employés d'une entreprise, rangés dans l'ordre croissant :

$1\,450$ ; $1\,480$ ; $1\,500$ ; $1\,520$ ; $1\,550$ ; $1\,600$ ; $1\,640$ ; $1\,700$ ; $1\,750$ ; $1\,800$ ; $1\,850$ ; $1\,920$ ; $2\,000$ ; $2\,100$ ; $2\,250$ ; $2\,400$ ; $2\,600$ ; $2\,960$ ; $3\,400$ ; $5\,200$.

Le décile $D_1$ est la plus petite valeur telle qu'au moins $10\,\%$ des salaires lui soient inférieurs ou égaux ; $D_9$ se définit de même avec $90\,\%$. Calculer le rapport interdécile $\frac{D_9}{D_1}$.`,
      answer: '2', placeholder: 'Un nombre',
      hint1: r`Commence par trouver le rang de chaque décile dans la liste : $10\,\%$ et $90\,\%$ de $20$ employés.`,
      hint2: r`$D_1$ est la 2e valeur de la liste et $D_9$ la 18e.`,
      solution: r`$10\,\%$ de $20$ donne $2$ : $D_1$ est la 2e valeur, soit $1\,480$ euros.

$90\,\%$ de $20$ donne $18$ : $D_9$ est la 18e valeur, soit $2\,960$ euros.

$\frac{D_9}{D_1} = \frac{2\,960}{1\,480} = 2$. Au moins $90\,\%$ des salariés gagnent $2\,960$ euros ou moins, et au moins $10\,\%$ gagnent $1\,480$ euros ou moins : le premier seuil est le double du second.`
    },
    {
      id: 'TC2-7', tier: 3, title: 'La croissance d\'un bambou', skill: 'Déterminer une droite des moindres carrés par le calcul',
      statement: r`On mesure la hauteur $y$ d'un bambou, en cm, pendant cinq jours.

| Jour $x_i$ | $1$ | $2$ | $3$ | $4$ | $5$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| Hauteur $y_i$ | $12$ | $15$ | $17$ | $22$ | $24$ |

Déterminer l'équation de la droite des moindres carrés de $y$ en $x$.` + '\n\n*Écrire la réponse sous la forme y = ax + b.*',
      answer: 'y=3,1x+8,7', answerType: 'equationDroite', placeholder: 'y = …',
      hint1: r`Commence par le point moyen, puis écris les écarts de chaque valeur à sa moyenne.`,
      hint2: r`Ici $\bar{x} = 3$ : les écarts en $x$ valent $-2$, $-1$, $0$, $1$ et $2$. Calcule ensuite la variance et la covariance.`,
      solution: r`$\bar{x} = 3$ et $\bar{y} = \frac{90}{5} = 18$.

Les écarts $x_i - \bar{x}$ sont $-2$, $-1$, $0$, $1$, $2$ et les écarts $y_i - \bar{y}$ sont $-6$, $-3$, $-1$, $4$, $6$.

$V(x) = \frac{4 + 1 + 0 + 1 + 4}{5} = 2$ et $\mathrm{cov}(x ; y) = \frac{12 + 3 + 0 + 4 + 12}{5} = \frac{31}{5} = 6{,}2$.

$a = \frac{6{,}2}{2} = 3{,}1$ et $b = 18 - 3{,}1 \times 3 = 8{,}7$.

La droite a pour équation $y = 3{,}1x + 8{,}7$ : ce bambou grandit d'environ $3{,}1$ cm par jour.`
    },
    {
      id: 'TC2-8', tier: 3, title: 'Une culture de bactéries', skill: 'Utiliser un ajustement obtenu par changement de variable',
      statement: r`On compte le nombre $y$ de bactéries d'une culture, en milliers, au bout de $t$ heures. En posant $z = \ln y$, la calculatrice donne la droite des moindres carrés $z = 0{,}25t + 4{,}6$. Quel nombre de milliers de bactéries ce modèle prévoit-il au bout de $8$ heures ?` + '\n\n*Arrondir à l\'unité.*',
      answer: '735', placeholder: 'Un nombre entier',
      hint1: r`La droite donne la valeur de $z$. Quelle opération permet de retrouver $y$ à partir de $\ln y$ ?`,
      hint2: r`Calcule $z$ pour $t = 8$, puis applique la fonction exponentielle.`,
      solution: r`Pour $t = 8$ : $z = 0{,}25 \times 8 + 4{,}6 = 6{,}6$.

Comme $z = \ln y$, on a $y = e^{6{,}6} \approx 735$.

Le modèle prévoit environ $735$ milliers de bactéries.`
    },
    {
      id: 'TC2-9', tier: 3, title: 'Indice de Gini d\'un modèle', skill: 'Calculer un indice de Gini avec une intégrale',
      statement: r`La répartition des revenus dans une région est modélisée par la fonction de Lorenz $L(x) = 0{,}3x + 0{,}7x^3$ sur $[0 ; 1]$. Calculer l'indice de Gini de cette région.` + '\n\n*Donner la valeur exacte, en écriture décimale.*',
      answer: '0,35', placeholder: 'Un nombre décimal',
      hint1: r`L'indice de Gini est le double d'une aire. Quelle intégrale faut-il calculer ?`,
      hint2: r`$G = 1 - 2\displaystyle\int_0^1 L(x)\,dx$. Une primitive de $x^3$ est $\frac{x^4}{4}$.`,
      solution: r`$\displaystyle\int_0^1 (0{,}3x + 0{,}7x^3)\,dx = \left[0{,}15x^2 + 0{,}175x^4\right]_0^1 = 0{,}325$.

$G = 1 - 2 \times 0{,}325 = 0{,}35$.`
    },
    {
      id: 'TC2-10', tier: 4, title: 'Retrouver la loi d\'Ohm', skill: 'Minimiser une somme de carrés avec un trinôme',
      statement: r`On mesure l'intensité $x$ (en ampères) et la tension $y$ (en volts) aux bornes d'une résistance.

| $x_i$ | $0{,}1$ | $0{,}2$ | $0{,}3$ | $0{,}4$ |
| :---: | :---: | :---: | :---: | :---: |
| $y_i$ | $4{,}8$ | $9{,}1$ | $14{,}5$ | $18{,}8$ |

La loi d'Ohm s'écrit $y = Rx$. On cherche donc une droite **passant par l'origine**. Déterminer la valeur de $R$, en ohms, qui rend minimale la somme $S(R) = \displaystyle\sum_{i=1}^4 (y_i - Rx_i)^2$.` + '\n\n*Arrondir au dixième.*',
      answer: '47,2', placeholder: 'Un nombre décimal',
      hint1: r`Développe la somme : c'est un trinôme du second degré dont la variable est $R$.`,
      hint2: r`Le minimum est atteint pour $R = \dfrac{\sum x_iy_i}{\sum x_i^2}$. Calcule ces deux sommes.`,
      solution: r`$S(R) = R^2\sum x_i^2 - 2R\sum x_iy_i + \sum y_i^2$ : ce trinôme en $R$ est minimal pour $R = \frac{\sum x_iy_i}{\sum x_i^2}$.

$\sum x_iy_i = 0{,}48 + 1{,}82 + 4{,}35 + 7{,}52 = 14{,}17$ et $\sum x_i^2 = 0{,}01 + 0{,}04 + 0{,}09 + 0{,}16 = 0{,}3$.

$R = \frac{14{,}17}{0{,}3} \approx 47{,}2$ ohms.`
    },
    {
      id: 'TC2-11', tier: 4, title: 'Un indice de Gini par quintiles', skill: 'Calculer un indice de Gini avec des trapèzes',
      statement: r`Dans un pays, les $20\,\%$, $40\,\%$, $60\,\%$ et $80\,\%$ des ménages les moins riches reçoivent respectivement $6\,\%$, $18\,\%$, $36\,\%$ et $60\,\%$ des revenus. On relie les points correspondants, de $(0 ; 0)$ à $(1 ; 1)$, par une ligne polygonale. Calculer l'indice de Gini de cette ligne.` + '\n\n*Donner la valeur exacte, en écriture décimale.*',
      answer: '0,32', placeholder: 'Un nombre décimal',
      hint1: r`L'aire sous la ligne polygonale se découpe en cinq morceaux de même largeur. Quelle est leur forme ?`,
      hint2: r`Un trapèze de largeur $0{,}2$ et de hauteurs $u$ et $v$ a pour aire $0{,}2 \times \frac{u + v}{2}$. Et $G = 1 - 2 \times \text{aire}$.`,
      solution: r`L'aire sous la ligne est la somme des aires de cinq trapèzes de largeur $0{,}2$ :

$0{,}2 \times \left(\frac{0 + 0{,}06}{2} + \frac{0{,}06 + 0{,}18}{2} + \frac{0{,}18 + 0{,}36}{2} + \frac{0{,}36 + 0{,}6}{2} + \frac{0{,}6 + 1}{2}\right) = 0{,}2 \times 1{,}7 = 0{,}34$.

$G = 1 - 2 \times 0{,}34 = 0{,}32$.`
    },
    {
      id: 'TC2-12', tier: 4, title: 'Le succès d\'une application', skill: 'Déterminer un seuil avec un ajustement exponentiel',
      statement: r`Une application compte $y$ milliers d'abonnés, $t$ années après 2020. Le nuage des points $(t ; \ln y)$ est presque aligné, et la droite des moindres carrés de $z = \ln y$ en $t$ est $z = 0{,}12t + 5{,}5$. Si cette tendance se poursuit, pour quelle valeur **entière** de $t$ le modèle dépassera-t-il pour la première fois $1\,000$ milliers d'abonnés ?`,
      answer: '12', placeholder: 'Un nombre entier',
      hint1: r`Traduis « dépasser $1\,000$ milliers » par une inéquation portant sur $z = \ln y$.`,
      hint2: r`Il faut résoudre $0{,}12t + 5{,}5 > \ln(1\,000)$, puis choisir le premier entier qui convient.`,
      solution: r`$y > 1\,000 \iff \ln y > \ln(1\,000) \iff 0{,}12t + 5{,}5 > \ln(1\,000)$.

Donc $t > \frac{\ln(1\,000) - 5{,}5}{0{,}12} \approx 11{,}7$. Le premier entier qui convient est $t = 12$, ce qui correspond à l'année 2032.

C'est une extrapolation : si le marché se sature, la croissance ralentira et ce seuil sera atteint plus tard.`
    }
  ];

  // =================================================================================================================
  // TC2 : fiches
  // =================================================================================================================
  const FICHES_TC2 = [
    {
      id: 'TC2-fiche_ajustement', title: 'Fiche d\'entraînement : ajustements et corrélation', filename: 'Fiche_TC2_Ajustements.md',
      statement: r`## Fiche TC2 : ajustements et corrélation

### Exercice 1 : chauffer une maison (8 points)
On relève la consommation journalière de chauffage $y$, en kWh, selon la température extérieure moyenne $x$, en °C.

| $x_i$ | $0$ | $3$ | $6$ | $9$ | $12$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $y_i$ | $61$ | $54$ | $44$ | $36$ | $25$ |

1. Représenter le nuage de points. Un ajustement affine semble-t-il adapté ?
2. Calculer les coordonnées du point moyen $G$.
3. Calculer $V(x)$ et $\mathrm{cov}(x ; y)$, puis l'équation de la droite des moindres carrés de $y$ en $x$.
4. Calculer la somme des carrés des écarts entre les valeurs observées et les valeurs prévues par la droite.
5. Estimer la consommation pour une température de $5$ °C, puis pour $25$ °C. Commenter.

### Exercice 2 : un bilan statistique (6 points)
Pour $50$ appartements d'un même quartier, on a relevé la surface $x$ (en dizaines de m²) et le loyer $y$ (en centaines d'euros). On donne : $\bar{x} = 6$, $\bar{y} = 8$, $\sigma(x) = 2$, $\sigma(y) = 2{,}5$ et $\mathrm{cov}(x ; y) = 4$.
1. Calculer le coefficient de corrélation et interpréter son signe et sa valeur.
2. Déterminer l'équation de la droite des moindres carrés de $y$ en $x$.
3. Interpréter la pente de cette droite avec une phrase.
4. Estimer le loyer d'un appartement de $75$ m².

### Exercice 3 : une cuve qui se vide (6 points)
Une cuve se vide par un trou situé au fond. On note $y$ la hauteur d'eau, en cm, au bout de $t$ minutes. Le nuage $(t ; y)$ est courbé, mais en posant $z = \sqrt{y}$ on obtient des points presque alignés, ajustés par la droite $z = -0{,}3t + 8$.
1. Exprimer $y$ en fonction de $t$.
2. Quelle hauteur d'eau le modèle donne-t-il au début, puis au bout de $10$ minutes ?
3. Au bout de combien de temps la cuve est-elle vide ? Arrondir à la minute.
4. Peut-on utiliser cette formule pour $t = 40$ ?`,
      solution: r`### Correction Exercice 1
1. Les points sont presque alignés, sur une droite décroissante : un ajustement affine est adapté.
2. $\bar{x} = \frac{30}{5} = 6$ et $\bar{y} = \frac{220}{5} = 44$, donc $G(6 ; 44)$.
3. Les écarts $x_i - \bar{x}$ sont $-6$, $-3$, $0$, $3$, $6$ et les écarts $y_i - \bar{y}$ sont $17$, $10$, $0$, $-8$, $-19$. $V(x) = \frac{36 + 9 + 0 + 9 + 36}{5} = 18$ et $\mathrm{cov}(x ; y) = \frac{-102 - 30 + 0 - 24 - 114}{5} = -54$. Donc $a = \frac{-54}{18} = -3$ et $b = 44 + 3 \times 6 = 62$ : la droite est $y = -3x + 62$.
4. La droite prévoit $62$, $53$, $44$, $35$ et $26$. Les écarts sont $-1$, $1$, $0$, $1$ et $-1$ : la somme des carrés vaut $4$.
5. À $5$ °C : $y = -15 + 62 = 47$ kWh. C'est une interpolation, l'estimation est raisonnable. À $25$ °C : $y = -75 + 62 = -13$ kWh, ce qui est impossible. Cette température est loin des données, et à partir d'une certaine température on ne chauffe plus : le modèle ne convient plus.

### Correction Exercice 2
1. $r = \frac{4}{2 \times 2{,}5} = 0{,}8$. Il est positif : le loyer a tendance à augmenter avec la surface. Il est assez proche de $1$, mais les points restent dispersés : la surface n'explique pas tout (étage, état, vue…).
2. $a = \frac{\mathrm{cov}(x ; y)}{V(x)} = \frac{4}{2^2} = 1$ et $b = 8 - 1 \times 6 = 2$ : la droite est $y = x + 2$.
3. Quand la surface augmente d'une unité, soit $10$ m², le loyer prévu augmente d'une unité, soit $100$ euros.
4. $75$ m² correspondent à $x = 7{,}5$ : $y = 9{,}5$, soit un loyer estimé à $950$ euros.

### Correction Exercice 3
1. $\sqrt{y} = -0{,}3t + 8$, donc $y = (8 - 0{,}3t)^2$, tant que $8 - 0{,}3t \ge 0$.
2. Pour $t = 0$, $y = 8^2 = 64$ cm. Pour $t = 10$, $y = (8 - 3)^2 = 25$ cm.
3. $y = 0$ quand $0{,}3t = 8$, soit $t = \frac{8}{0{,}3} \approx 27$ minutes.
4. Non. Pour $t = 40$, $8 - 0{,}3t = -4$ est négatif : ce ne peut pas être une racine carrée. La cuve est déjà vide, et la formule $y = (8 - 0{,}3t)^2$ donnerait $16$ cm, ce qui n'a pas de sens ici.`
    },
    {
      id: 'TC2-fiche_inegalites', title: 'Fiche d\'entraînement : courbe de Lorenz et indice de Gini', filename: 'Fiche_TC2_Lorenz_Gini.md',
      statement: r`## Fiche TC2 : courbe de Lorenz et indice de Gini

### Exercice 1 : les salaires d'une petite entreprise (7 points)
Les salaires mensuels des $10$ employés, en euros, sont : $1\,500$ ; $1\,500$ ; $1\,600$ ; $1\,700$ ; $1\,800$ ; $1\,900$ ; $2\,100$ ; $2\,400$ ; $2\,900$ ; $4\,600$.
1. Calculer la médiane et la moyenne. Pourquoi la moyenne est-elle plus grande ?
2. Le premier décile est ici la 1re valeur de la liste et le neuvième décile la 9e. Calculer le rapport interdécile, arrondi au dixième.
3. Recopier et compléter ce tableau avec la part de la masse salariale totale, arrondie à $0{,}1\,\%$.

| Employés les moins payés | $20\,\%$ | $50\,\%$ | $80\,\%$ | $90\,\%$ |
| :---: | :---: | :---: | :---: | :---: |
| Part des salaires versés | | | | |

4. Tracer la ligne polygonale de Lorenz et la première bissectrice.

### Exercice 2 : un modèle de répartition (7 points)
La répartition des patrimoines d'un pays est modélisée sur $[0 ; 1]$ par $L(x) = \frac{1}{4}x + \frac{3}{4}x^3$.
1. Vérifier que $L(0) = 0$, $L(1) = 1$, que $L$ est croissante et que $L$ est convexe sur $[0 ; 1]$.
2. Justifier que la courbe de $L$ est en dessous de la première bissectrice.
3. Calculer $L(0{,}5)$ et interpréter.
4. Quelle part du patrimoine les $20\,\%$ les plus riches possèdent-ils ?
5. Calculer l'indice de Gini.

### Exercice 3 : l'évolution d'un indice (6 points)
On a relevé l'indice de Gini d'un pays, en pourcentage, $t$ années après 2000.

| $t$ | $0$ | $5$ | $10$ | $15$ | $20$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| Indice $y$ | $28{,}0$ | $28{,}9$ | $29{,}4$ | $30{,}3$ | $30{,}9$ |

1. Déterminer l'équation de la droite des moindres carrés de $y$ en $t$.
2. Interpréter la pente de cette droite.
3. Quelle valeur ce modèle prévoit-il pour 2030 ? Quelle critique peut-on faire ?`,
      solution: r`### Correction Exercice 1
1. Il y a $10$ valeurs : la médiane est la moyenne de la 5e et de la 6e, soit $\frac{1\,800 + 1\,900}{2} = 1\,850$ euros. La somme des salaires est $22\,000$ euros, donc la moyenne est $2\,200$ euros. Quelques salaires élevés tirent la moyenne vers le haut, alors qu'ils n'ont pas d'effet sur la médiane.
2. $D_1 = 1\,500$ et $D_9 = 2\,900$, donc $\frac{D_9}{D_1} = \frac{2\,900}{1\,500} \approx 1{,}9$.
3. Les salaires cumulés valent $3\,000$, $8\,100$, $14\,500$ et $17\,400$ euros sur $22\,000$ :

| Employés les moins payés | $20\,\%$ | $50\,\%$ | $80\,\%$ | $90\,\%$ |
| :---: | :---: | :---: | :---: | :---: |
| Part des salaires versés | $13{,}6\,\%$ | $36{,}8\,\%$ | $65{,}9\,\%$ | $79{,}1\,\%$ |

4. On relie les points $(0 ; 0)$, $(0{,}2 ; 0{,}136)$, $(0{,}5 ; 0{,}368)$, $(0{,}8 ; 0{,}659)$, $(0{,}9 ; 0{,}791)$ et $(1 ; 1)$. La ligne est en dessous de la bissectrice.

### Correction Exercice 2
1. $L(0) = 0$ et $L(1) = \frac{1}{4} + \frac{3}{4} = 1$. $L'(x) = \frac{1}{4} + \frac{9}{4}x^2 > 0$ : $L$ est croissante. $L''(x) = \frac{9}{2}x \ge 0$ sur $[0 ; 1]$ : $L$ est convexe.
2. La bissectrice est la sécante qui joint les points $(0 ; 0)$ et $(1 ; 1)$ de la courbe. Entre deux de ses points, la courbe d'une fonction convexe est en dessous de la sécante qui les joint, donc $L(x) \le x$ sur $[0 ; 1]$.
3. $L(0{,}5) = \frac{1}{8} + \frac{3}{32} = \frac{7}{32} \approx 0{,}219$ : la moitié la moins riche possède environ $21{,}9\,\%$ du patrimoine.
4. $L(0{,}8) = 0{,}2 + 0{,}75 \times 0{,}512 = 0{,}584$. Les $20\,\%$ les plus riches possèdent $1 - 0{,}584 = 0{,}416$, soit $41{,}6\,\%$ du patrimoine.
5. $\displaystyle\int_0^1 L(x)\,dx = \frac{1}{8} + \frac{3}{16} = \frac{5}{16}$, donc $G = 1 - 2 \times \frac{5}{16} = \frac{3}{8} = 0{,}375$.

### Correction Exercice 3
1. $\bar{t} = 10$ et $\bar{y} = \frac{147{,}5}{5} = 29{,}5$. $V(t) = \frac{100 + 25 + 0 + 25 + 100}{5} = 50$ et $\mathrm{cov}(t ; y) = \frac{15 + 3 + 0 + 4 + 14}{5} = 7{,}2$. Donc $a = \frac{7{,}2}{50} = 0{,}144$ et $b = 29{,}5 - 1{,}44 = 28{,}06$ : la droite est $y = 0{,}144t + 28{,}06$.
2. D'après ce modèle, l'indice augmente en moyenne de $0{,}144$ point par an : les inégalités progressent lentement.
3. Pour $t = 30$, $y = 4{,}32 + 28{,}06 = 32{,}38$, soit environ $32{,}4\,\%$. C'est une extrapolation à dix ans de la dernière donnée : une réforme ou une crise peut changer la tendance.`
    }
  ];

  // =================================================================================================================
  // TC2 : banque de DS
  // =================================================================================================================
  const FIG_ENTRAINEMENT = nuage('Nuage de six points (1 ; 3), (2 ; 3,8), (3 ; 4,9), (4 ; 5,6), (5 ; 6,7), (6 ; 7,2). Aucune droite n\'est tracée.', {
    P: [[1, 3], [2, 3.8], [3, 4.9], [4, 5.6], [5, 6.7], [6, 7.2]], w: 340, h: 230, xmax: 7, ymax: 8, tx: grad(0, 7), ty: grad(1, 8), nx: 'semaine', ny: 'km'
  });
  const FIG_LORENZ_DS = lorenz('Courbe de Lorenz du pays A : ligne polygonale qui relie les points (0 ; 0), (20 % ; 10 %), (40 % ; 20 %), (60 % ; 40 %), (80 % ; 60 %) et (100 % ; 100 %). La première bissectrice est en pointillés.', { P: [[0, 0], [0.2, 0.1], [0.4, 0.2], [0.6, 0.4], [0.8, 0.6], [1, 1]] });
  const FIG_LEVURES = nuage('Nuage de six points : temps en heures en abscisse, nombre de levures en milliers en ordonnée : (0 ; 50), (1 ; 68), (2 ; 90), (3 ; 122), (4 ; 165), (5 ; 222). Les points suivent une courbe de plus en plus raide.', {
    P: [[0, 50], [1, 68], [2, 90], [3, 122], [4, 165], [5, 222]], w: 340, h: 230, xmax: 6, ymax: 250, tx: grad(0, 6), ty: grad(50, 250, 50), nx: 't'
  });

  const DS_TC2 = [
    {
      id: 'TC2-ds-01', title: 'Un programme de course à pied', difficulty: 1, points: 4,
      statement: r`Léa suit un programme de course à pied. Chaque semaine, elle note la distance qu'elle parcourt en $30$ minutes. Le nuage de points est donné ci-dessous.

| Semaine $x_i$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Distance $y_i$ (km) | $3$ | $3{,}8$ | $4{,}9$ | $5{,}6$ | $6{,}7$ | $7{,}2$ |` + FIG_ENTRAINEMENT + r`1. Pourquoi un ajustement affine semble-t-il adapté ?

2. Calculer les coordonnées du point moyen $G$.

3. À la calculatrice, déterminer l'équation de la droite des moindres carrés de $y$ en $x$. Arrondir les coefficients au centième.

4. Avec cette équation, quelle distance peut-on prévoir pour la semaine $7$ ?

5. Et pour la semaine $52$ ? Que penser de ce résultat ?`,
      solution: r`**1.** Les points sont presque alignés : une droite peut passer près de tous les points.

**2.** $\bar{x} = \frac{21}{6} = 3{,}5$ et $\bar{y} = \frac{31{,}2}{6} = 5{,}2$, donc $G(3{,}5 ; 5{,}2)$.

**3.** La calculatrice donne $a \approx 0{,}87$ et $b \approx 2{,}16$ : la droite a pour équation $y = 0{,}87x + 2{,}16$ (coefficients arrondis).

**4.** Pour $x = 7$ : $y = 0{,}87 \times 7 + 2{,}16 = 8{,}25$. On prévoit $8{,}25$ km, si la progression continue au même rythme.

**5.** Pour $x = 52$ : $y = 0{,}87 \times 52 + 2{,}16 = 47{,}4$ km en $30$ minutes, soit près de $95$ km/h. C'est absurde : on extrapole beaucoup trop loin des données, et les progrès ralentissent forcément.`
    },
    {
      id: 'TC2-ds-02', title: 'Qui possède quoi ?', difficulty: 1, points: 4,
      statement: r`La courbe de Lorenz ci-dessous décrit la répartition des richesses dans un pays A.` + FIG_LORENZ_DS + r`1. Quelle part de la richesse les $40\,\%$ les moins riches possèdent-ils ?

2. Quelle part de la richesse les $20\,\%$ les plus riches possèdent-ils ?

3. Que représente la droite en pointillés ? Comment serait la courbe de Lorenz d'un pays où tout le monde possède la même richesse ?

4. Voici les données d'un pays B.

| Population la moins riche | $20\,\%$ | $40\,\%$ | $60\,\%$ | $80\,\%$ |
| :---: | :---: | :---: | :---: | :---: |
| Part de la richesse | $5\,\%$ | $15\,\%$ | $30\,\%$ | $50\,\%$ |

Dans lequel des deux pays la répartition est-elle la plus inégale ? Justifier.`,
      solution: r`**1.** La courbe passe par le point $(40\,\% ; 20\,\%)$ : les $40\,\%$ les moins riches possèdent $20\,\%$ de la richesse.

**2.** Les $80\,\%$ les moins riches possèdent $60\,\%$ de la richesse, donc les $20\,\%$ les plus riches en possèdent $100 - 60 = 40$, soit $40\,\%$.

**3.** C'est la première bissectrice, d'équation $y = x$. Elle représente l'égalité parfaite : si tout le monde possède autant, une proportion $x$ de la population possède la proportion $x$ de la richesse. La courbe de Lorenz est alors confondue avec la bissectrice.

**4.** Pour chaque proportion de la population, la part possédée est plus petite dans le pays B : $5 < 10$, $15 < 20$, $30 < 40$ et $50 < 60$. La courbe du pays B est en dessous de celle du pays A, donc plus loin de la bissectrice : la répartition est plus inégale dans le pays B.`
    },
    {
      id: 'TC2-ds-03', title: 'Le prix d\'une voiture d\'occasion', difficulty: 1, points: 4,
      statement: r`On relève le prix moyen $y$, en milliers d'euros, d'un modèle de voiture selon son âge $x$, en années.

| Âge $x_i$ | $1$ | $2$ | $3$ | $4$ | $5$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| Prix $y_i$ | $18{,}5$ | $16{,}2$ | $14{,}1$ | $12{,}4$ | $9{,}8$ |

1. Calculer les coordonnées du point moyen du nuage.

2. À la calculatrice, déterminer l'équation de la droite des moindres carrés de $y$ en $x$, ainsi que le coefficient de corrélation $r$ arrondi au millième.

3. Interpréter le signe et la valeur de $r$, puis la pente de la droite.

4. Quel prix peut-on prévoir pour une voiture de $7$ ans ? S'agit-il d'une interpolation ou d'une extrapolation ?

5. À partir de quel âge ce modèle donne-t-il un prix négatif ? Conclure.`,
      solution: r`**1.** $\bar{x} = 3$ et $\bar{y} = \frac{71}{5} = 14{,}2$ : $G(3 ; 14{,}2)$.

**2.** On obtient $y = -2{,}12x + 20{,}56$ et $r \approx -0{,}998$.

**3.** $r$ est négatif : le prix diminue quand l'âge augmente. $r$ est très proche de $-1$ : les points sont presque alignés, l'ajustement affine est justifié. La pente indique que la voiture perd environ $2{,}12$ milliers d'euros, soit $2\,120$ euros, par an.

**4.** $y = -2{,}12 \times 7 + 20{,}56 = 5{,}72$ : on prévoit $5\,720$ euros. L'âge de $7$ ans est en dehors des valeurs observées (de $1$ à $5$ ans) : c'est une extrapolation.

**5.** $-2{,}12x + 20{,}56 < 0 \iff x > \frac{20{,}56}{2{,}12} \approx 9{,}7$. Au-delà d'environ $9{,}7$ ans, le modèle donne un prix négatif, ce qui est impossible. En réalité, la baisse ralentit pour les voitures anciennes : le modèle affine ne convient que pour les premières années.`
    },
    {
      id: 'TC2-ds-04', title: 'La température en montagne', difficulty: 2, points: 5,
      statement: r`Un ballon-sonde mesure la température de l'air $y$, en °C, à l'altitude $x$, en km.

| $x_i$ | $0$ | $1$ | $2$ | $3$ | $4$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $y_i$ | $19$ | $13$ | $6$ | $1$ | $-5$ |

Dans cet exercice, les calculs sont à faire **sans** utiliser le menu statistiques de la calculatrice.

1. Calculer $\bar{x}$ et $\bar{y}$.

2. Recopier et compléter le tableau avec les écarts $x_i - \bar{x}$ et $y_i - \bar{y}$. En déduire $V(x)$ et $\mathrm{cov}(x ; y)$.

3. Déterminer l'équation de la droite des moindres carrés de $y$ en $x$.

4. On donne $V(y) = 72{,}16$. Calculer le coefficient de corrélation, arrondi au millième. Commenter.

5. Estimer la température à $2\,500$ m d'altitude, puis l'altitude à laquelle il fait $0$ °C (arrondir à la dizaine de mètres).`,
      solution: r`**1.** $\bar{x} = \frac{10}{5} = 2$ et $\bar{y} = \frac{19 + 13 + 6 + 1 - 5}{5} = \frac{34}{5} = 6{,}8$.

**2.**

| $x_i - \bar{x}$ | $-2$ | $-1$ | $0$ | $1$ | $2$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $y_i - \bar{y}$ | $12{,}2$ | $6{,}2$ | $-0{,}8$ | $-5{,}8$ | $-11{,}8$ |

$V(x) = \frac{4 + 1 + 0 + 1 + 4}{5} = 2$ et $\mathrm{cov}(x ; y) = \frac{-24{,}4 - 6{,}2 + 0 - 5{,}8 - 23{,}6}{5} = \frac{-60}{5} = -12$.

**3.** $a = \frac{-12}{2} = -6$ et $b = 6{,}8 - (-6) \times 2 = 18{,}8$ : la droite a pour équation $y = -6x + 18{,}8$. La température baisse d'environ $6$ °C par kilomètre.

**4.** $r = \frac{-12}{\sqrt{2} \times \sqrt{72{,}16}} \approx -0{,}999$. Ce nombre est très proche de $-1$ : les points sont presque alignés, sur une droite décroissante.

**5.** Pour $x = 2{,}5$ : $y = -15 + 18{,}8 = 3{,}8$ °C. Ensuite, $-6x + 18{,}8 = 0$ donne $x = \frac{18{,}8}{6} \approx 3{,}13$ km : il fait $0$ °C vers $3\,130$ m.`
    },
    {
      id: 'TC2-ds-05', title: 'Quelle est la meilleure droite ?', difficulty: 2, points: 5,
      statement: r`On étudie le nuage formé des quatre points $(1 ; 3)$, $(2 ; 4)$, $(3 ; 8)$ et $(4 ; 9)$. Pour une droite d'équation $y = ax + b$, on note $S$ la somme des carrés des écarts :
$$S = \sum_{i=1}^{4}\big(y_i - (ax_i + b)\big)^2.$$

1. Alex propose la droite $D_1$ d'équation $y = 2x + 1$. Calculer la somme $S_1$ correspondante.

2. Bilal propose la droite $D_2$ d'équation $y = 2{,}5x$. Calculer $S_2$. Laquelle de ces deux droites est la mieux ajustée au nuage, au sens des moindres carrés ?

3. Déterminer l'équation de la droite des moindres carrés $D$ de $y$ en $x$. On détaillera les calculs.

4. Calculer la somme $S$ associée à $D$ et la comparer à $S_1$ et $S_2$. Était-ce prévisible ?

5. La droite $D_1$ passe-t-elle par le point moyen du nuage ? La droite $D_2$ ?`,
      solution: r`**1.** $D_1$ prévoit $3$, $5$, $7$ et $9$. Les écarts sont $0$, $-1$, $1$ et $0$, donc $S_1 = 0 + 1 + 1 + 0 = 2$.

**2.** $D_2$ prévoit $2{,}5$, $5$, $7{,}5$ et $10$. Les écarts sont $0{,}5$, $-1$, $0{,}5$ et $-1$, donc $S_2 = 0{,}25 + 1 + 0{,}25 + 1 = 2{,}5$. Comme $S_1 < S_2$, la droite $D_1$ est la mieux ajustée des deux.

**3.** $\bar{x} = 2{,}5$ et $\bar{y} = 6$. Les écarts en $x$ sont $-1{,}5$, $-0{,}5$, $0{,}5$, $1{,}5$ ; les écarts en $y$ sont $-3$, $-2$, $2$, $3$.

$V(x) = \frac{2{,}25 + 0{,}25 + 0{,}25 + 2{,}25}{4} = 1{,}25$ et $\mathrm{cov}(x ; y) = \frac{4{,}5 + 1 + 1 + 4{,}5}{4} = 2{,}75$.

$a = \frac{2{,}75}{1{,}25} = 2{,}2$ et $b = 6 - 2{,}2 \times 2{,}5 = 0{,}5$ : $D$ a pour équation $y = 2{,}2x + 0{,}5$.

**4.** $D$ prévoit $2{,}7$, $4{,}9$, $7{,}1$ et $9{,}3$. Les écarts sont $0{,}3$, $-0{,}9$, $0{,}9$ et $-0{,}3$, donc $S = 0{,}09 + 0{,}81 + 0{,}81 + 0{,}09 = 1{,}8$. On a $S < S_1 < S_2$ : c'était prévisible, car $D$ est la droite qui rend cette somme minimale.

**5.** Le point moyen est $G(2{,}5 ; 6)$. $2 \times 2{,}5 + 1 = 6$ : $D_1$ passe par $G$. $2{,}5 \times 2{,}5 = 6{,}25 \ne 6$ : $D_2$ ne passe pas par $G$. Passer par le point moyen ne suffit donc pas pour être la droite des moindres carrés.`
    },
    {
      id: 'TC2-ds-06', title: 'Comparer deux régions', difficulty: 2, points: 5,
      statement: r`La répartition des revenus d'une région A est modélisée par la fonction $L$ définie sur $[0 ; 1]$ par $L(x) = 0{,}4x + 0{,}6x^2$.

1. Vérifier que $L(0) = 0$ et $L(1) = 1$, puis que $L$ est croissante et convexe sur $[0 ; 1]$.

2. Calculer $L(0{,}5)$ et interpréter ce résultat.

3. Quelle part des revenus les $10\,\%$ les plus riches reçoivent-ils ?

4. Calculer l'indice de Gini de la région A.

5. Dans une région B, la répartition est modélisée par $M(x) = x^2$. Montrer que $L(x) - M(x) = 0{,}4x(1 - x)$. Que peut-on en déduire pour les deux courbes ? Dans quelle région les revenus sont-ils les plus inégalement répartis ? Vérifier avec l'indice de Gini.`,
      solution: r`**1.** $L(0) = 0$ et $L(1) = 0{,}4 + 0{,}6 = 1$. $L'(x) = 0{,}4 + 1{,}2x > 0$ sur $[0 ; 1]$ : $L$ est croissante. $L''(x) = 1{,}2 > 0$ : $L$ est convexe.

**2.** $L(0{,}5) = 0{,}2 + 0{,}15 = 0{,}35$ : la moitié la moins riche de la population reçoit $35\,\%$ des revenus.

**3.** $L(0{,}9) = 0{,}36 + 0{,}486 = 0{,}846$, donc les $10\,\%$ les plus riches reçoivent $1 - 0{,}846 = 0{,}154$, soit $15{,}4\,\%$ des revenus.

**4.** $\displaystyle\int_0^1 L(x)\,dx = \left[0{,}2x^2 + 0{,}2x^3\right]_0^1 = 0{,}4$, donc $G = 1 - 2 \times 0{,}4 = 0{,}2$.

**5.** $L(x) - M(x) = 0{,}4x + 0{,}6x^2 - x^2 = 0{,}4x - 0{,}4x^2 = 0{,}4x(1 - x)$. Sur $[0 ; 1]$, ce produit est positif ou nul : la courbe de $M$ est en dessous de celle de $L$, donc plus loin de la bissectrice. Les revenus sont plus inégalement répartis dans la région B.

Vérification : $\displaystyle\int_0^1 x^2\,dx = \frac{1}{3}$, donc l'indice de Gini de la région B est $1 - \frac{2}{3} = \frac{1}{3} \approx 0{,}33$, supérieur à $0{,}2$.`
    },
    {
      id: 'TC2-ds-07', title: 'Une culture de levures', difficulty: 3, points: 6,
      statement: r`Un laboratoire suit le nombre $y$ de levures, en milliers, dans une culture au bout de $t$ heures.

| $t_i$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $y_i$ | $50$ | $68$ | $90$ | $122$ | $165$ | $222$ |` + FIG_LEVURES + r`1. Un ajustement affine de $y$ en $t$ semble-t-il bien choisi ? Justifier à l'aide du nuage.

2. On pose $z = \ln y$. Dresser le tableau des valeurs de $z_i$, arrondies au millième.

3. À la calculatrice, déterminer l'équation de la droite des moindres carrés de $z$ en $t$ (coefficients arrondis au millième), ainsi que le coefficient de corrélation, arrondi à $10^{-4}$.

4. On prend $z = 0{,}298t + 3{,}913$. En déduire une expression de $y$ de la forme $y = k e^{0{,}298t}$, avec $k$ arrondi à l'unité.

5. Avec l'équation de la question 4, estimer le nombre de levures au bout de $7$ heures, en milliers, arrondi à l'unité.

6. Selon ce modèle, en combien de temps le nombre de levures double-t-il ? Arrondir au dixième d'heure.

7. Ce modèle peut-il rester valable pendant plusieurs jours ?`,
      solution: r`**1.** Les points ne sont pas alignés : l'augmentation est de plus en plus forte (de $18$ milliers entre $t = 0$ et $t = 1$ à $57$ milliers entre $t = 4$ et $t = 5$). Le nuage a l'allure d'une courbe exponentielle.

**2.**

| $t_i$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $z_i$ | $3{,}912$ | $4{,}220$ | $4{,}500$ | $4{,}804$ | $5{,}106$ | $5{,}403$ |

**3.** On obtient $z = 0{,}298t + 3{,}913$, avec $r \approx 0{,}9999$ : les points $(t_i ; z_i)$ sont presque parfaitement alignés.

**4.** $\ln y = 0{,}298t + 3{,}913$, donc $y = e^{3{,}913} \times e^{0{,}298t}$. Comme $e^{3{,}913} \approx 50$, on a $y = 50e^{0{,}298t}$ environ.

**5.** Pour $t = 7$ : $z = 0{,}298 \times 7 + 3{,}913 = 5{,}999$, donc $y = e^{5{,}999} \approx 403$ milliers de levures.

**6.** Le nombre double quand $e^{0{,}298t} = 2$, soit $t = \frac{\ln 2}{0{,}298} \approx 2{,}3$ heures.

**7.** Non : la nourriture et la place finissent par manquer, et la croissance ralentit. Le modèle exponentiel ne convient qu'au début ; extrapoler sur plusieurs jours donnerait des nombres démesurés.`
    },
    {
      id: 'TC2-ds-08', title: 'Grands pieds, bons lecteurs ?', difficulty: 3, points: 6,
      statement: r`Dans une école élémentaire, on relève la pointure $x$ et le nombre $y$ de mots lus en une minute par cinq élèves, un par niveau de classe, du CP au CM2.

| $x_i$ | $30$ | $32$ | $34$ | $36$ | $38$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $y_i$ | $62$ | $75$ | $96$ | $108$ | $129$ |

1. À la calculatrice, déterminer la droite des moindres carrés de $y$ en $x$ et le coefficient de corrélation, arrondi au millième.

2. Un journal titre : « Avoir de grands pieds aide à bien lire ! » Quelle erreur de raisonnement commet-il ?

3. Proposer une troisième variable qui explique cette corrélation.

4. On mesure ensuite la pointure et la vitesse de lecture de $25$ élèves d'une **même** classe de CM1. On trouve $\mathrm{cov}(x ; y) = 1{,}2$, $\sigma(x) = 1{,}5$ et $\sigma(y) = 16$. Calculer le coefficient de corrélation. En quoi ce résultat confirme-t-il la réponse à la question 3 ?

5. Un adulte chausse du $44$. Quelle vitesse de lecture la droite de la question 1 lui attribue-t-elle, arrondie à l'unité ? Peut-on se fier à cette valeur ?

6. Quel type d'étude faudrait-il mener pour savoir si une nouvelle méthode de lecture est **la cause** d'une amélioration ?`,
      solution: r`**1.** On obtient $y = 8{,}35x - 189{,}9$ et $r \approx 0{,}996$ : la corrélation est très forte.

**2.** Il confond corrélation et causalité. Les deux grandeurs augmentent ensemble, mais cela ne prouve pas que l'une provoque l'autre.

**3.** L'âge (ou le niveau de classe) : en grandissant, un enfant a de plus grands pieds et, en même temps, il apprend à lire plus vite.

**4.** $r = \frac{1{,}2}{1{,}5 \times 16} = \frac{1{,}2}{24} = 0{,}05$. Quand les élèves ont à peu près le même âge, la corrélation disparaît presque : c'est donc bien l'âge qui expliquait le lien observé dans l'école.

**5.** $y = 8{,}35 \times 44 - 189{,}9 = 177{,}5$, soit $178$ mots par minute environ. On ne peut pas s'y fier : c'est une extrapolation (les pointures observées vont de $30$ à $38$) et la relation n'a pas de sens pour des adultes, dont la pointure n'évolue plus.

**6.** Il faudrait une expérience contrôlée : répartir au hasard les élèves en deux groupes comparables, utiliser la nouvelle méthode dans un seul groupe, puis comparer les progrès. Le tirage au sort évite qu'une troisième variable, comme l'âge, explique la différence.`
    },
    {
      id: 'TC2-ds-09', title: 'Les inégalités ont-elles augmenté ?', difficulty: 3, points: 6,
      statement: r`Pour un pays, on connaît la part cumulée des revenus reçue par les ménages les moins riches, à deux dates.

| Ménages les moins riches | $20\,\%$ | $40\,\%$ | $60\,\%$ | $80\,\%$ | $100\,\%$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| Part des revenus en 2000 | $8\,\%$ | $21\,\%$ | $39\,\%$ | $62\,\%$ | $100\,\%$ |
| Part des revenus en 2020 | $7\,\%$ | $19\,\%$ | $36\,\%$ | $58\,\%$ | $100\,\%$ |

On modélise chaque courbe de Lorenz par la ligne polygonale qui relie le point $(0 ; 0)$ et les cinq points du tableau.

1. Tracer les deux lignes polygonales et la première bissectrice dans un même repère. Que peut-on conjecturer ?

2. Calculer l'aire sous la ligne polygonale de l'année 2000, à l'aide de trapèzes.

3. En déduire l'indice de Gini en 2000.

4. Calculer de même l'indice de Gini en 2020. Conclure.

5. La vraie courbe de Lorenz est convexe. Expliquer pourquoi l'indice calculé avec la ligne polygonale est inférieur ou égal à l'indice réel.

6. Cette fonction Python doit renvoyer l'indice de Gini à partir de la liste L des parts cumulées, du début à la fin, par exemple [0, 0.08, 0.21, 0.39, 0.62, 1]. Ces parts sont données pour des tranches de population de même taille. Compléter les deux lignes.` + py('def gini(L):', '    n = len(L) - 1', '    aire = 0', '    for i in range(n):', '        aire = aire + ...', '    return ...'),
      solution: r`**1.** La ligne de 2020 est en dessous de celle de 2000, donc plus loin de la bissectrice : on conjecture que les inégalités ont augmenté.

**2.** Cinq trapèzes de largeur $0{,}2$ :
$0{,}2 \times \left(\frac{0 + 0{,}08}{2} + \frac{0{,}08 + 0{,}21}{2} + \frac{0{,}21 + 0{,}39}{2} + \frac{0{,}39 + 0{,}62}{2} + \frac{0{,}62 + 1}{2}\right) = 0{,}2 \times 1{,}8 = 0{,}36$.

**3.** $G_{2000} = 1 - 2 \times 0{,}36 = 0{,}28$.

**4.** L'aire vaut $0{,}2 \times \left(\frac{0 + 0{,}07}{2} + \frac{0{,}07 + 0{,}19}{2} + \frac{0{,}19 + 0{,}36}{2} + \frac{0{,}36 + 0{,}58}{2} + \frac{0{,}58 + 1}{2}\right) = 0{,}2 \times 1{,}7 = 0{,}34$, donc $G_{2020} = 1 - 2 \times 0{,}34 = 0{,}32$.

L'indice est passé de $0{,}28$ à $0{,}32$ : les inégalités de revenus ont augmenté.

**5.** Entre deux de ses points, la courbe d'une fonction convexe est en dessous de la sécante qui les joint. Chaque segment de la ligne polygonale joint deux points de la vraie courbe : la courbe est donc en dessous de la ligne, et l'aire sous la courbe est inférieure ou égale à celle calculée avec les trapèzes. Comme $G = 1 - 2 \times \text{aire}$, l'indice réel est supérieur ou égal à l'indice calculé.

**6.** Chaque trapèze a pour largeur $\frac{1}{n}$ :` + py('def gini(L):', '    n = len(L) - 1', '    aire = 0', '    for i in range(n):', '        aire = aire + (L[i] + L[i + 1]) / (2 * n)', '    return 1 - 2 * aire')
    },
    {
      id: 'TC2-ds-10', title: 'Démontrer la formule des moindres carrés', difficulty: 4, points: 8,
      statement: r`On considère un nuage de $n$ points $M_i(x_i ; y_i)$, où les $x_i$ ne sont pas tous égaux. On cherche les réels $a$ et $b$ qui rendent minimale la somme $S(a ; b) = \displaystyle\sum_{i=1}^{n}\big(y_i - (ax_i + b)\big)^2$. On pose $X_i = x_i - \bar{x}$ et $Y_i = y_i - \bar{y}$.

**Partie A : le cas général**

1. Montrer que $\displaystyle\sum_{i=1}^n X_i = 0$. On admet qu'on a de même $\displaystyle\sum_{i=1}^n Y_i = 0$.

2. On pose $c = \bar{y} - a\bar{x} - b$. Vérifier que $y_i - (ax_i + b) = (Y_i - aX_i) + c$.

3. En développant le carré, montrer que $S(a ; b) = \displaystyle\sum_{i=1}^n (Y_i - aX_i)^2 + nc^2$.

4. En déduire que, pour $a$ fixé, $S(a ; b)$ est minimale quand $b = \bar{y} - a\bar{x}$. Que peut-on en dire pour la droite ?

5. On prend cette valeur de $b$. Montrer que $S(a ; b) = n\big(a^2\,V(x) - 2a\,\mathrm{cov}(x ; y) + V(y)\big)$, puis déterminer la valeur de $a$ qui la rend minimale.

**Partie B : une application**

6. Pour une série de $10$ points, on a trouvé $\bar{x} = 4$, $\bar{y} = 11$, $V(x) = 5$, $V(y) = 21$ et $\mathrm{cov}(x ; y) = 10$. Déterminer l'équation de la droite des moindres carrés de $y$ en $x$, puis la valeur minimale de la somme des carrés.`,
      solution: r`**1.** $\displaystyle\sum_{i=1}^n X_i = \sum_{i=1}^n x_i - n\bar{x} = n\bar{x} - n\bar{x} = 0$, car $\bar{x} = \frac{1}{n}\sum x_i$.

**2.** $(Y_i - aX_i) + c = y_i - \bar{y} - ax_i + a\bar{x} + \bar{y} - a\bar{x} - b = y_i - ax_i - b$.

**3.** $\big((Y_i - aX_i) + c\big)^2 = (Y_i - aX_i)^2 + 2c(Y_i - aX_i) + c^2$. En additionnant pour $i$ de $1$ à $n$, le terme du milieu donne $2c\left(\sum Y_i - a\sum X_i\right) = 0$ d'après la question 1, et le dernier donne $nc^2$. On obtient bien $S(a ; b) = \displaystyle\sum_{i=1}^n (Y_i - aX_i)^2 + nc^2$.

**4.** Pour $a$ fixé, seul $nc^2$ dépend de $b$. Il est positif ou nul, et nul quand $c = 0$, c'est-à-dire $b = \bar{y} - a\bar{x}$. Alors $\bar{y} = a\bar{x} + b$ : la droite passe par le point moyen $G$.

**5.** $\displaystyle\sum_{i=1}^n (Y_i - aX_i)^2 = a^2\sum X_i^2 - 2a\sum X_iY_i + \sum Y_i^2 = n\big(a^2\,V(x) - 2a\,\mathrm{cov}(x ; y) + V(y)\big)$.

C'est un trinôme du second degré en $a$. Son coefficient dominant $nV(x)$ est strictement positif, car les $x_i$ ne sont pas tous égaux. Il est donc minimal pour $a = \frac{2\,\mathrm{cov}(x ; y)}{2\,V(x)} = \frac{\mathrm{cov}(x ; y)}{V(x)}$.

**6.** $a = \frac{10}{5} = 2$ et $b = 11 - 2 \times 4 = 3$ : la droite a pour équation $y = 2x + 3$.

La somme minimale est $S = 10 \times (2^2 \times 5 - 2 \times 2 \times 10 + 21) = 10 \times (20 - 40 + 21) = 10$.`
    },
    {
      id: 'TC2-ds-11', title: 'La distance de freinage', difficulty: 4, points: 8,
      statement: r`Sur une piste d'essai sèche, on mesure la distance de freinage $y$, en mètres, d'une voiture roulant à la vitesse $x$, en km/h.

| $x_i$ | $30$ | $50$ | $70$ | $90$ | $110$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $y_i$ | $8$ | $18$ | $36$ | $62$ | $90$ |

**Partie A : un premier modèle**

1. À la calculatrice, déterminer la droite des moindres carrés de $y$ en $x$ et le coefficient de corrélation $r_1$, arrondi au millième.

2. Quelle distance de freinage ce modèle donne-t-il à $20$ km/h ? Commenter.

**Partie B : un changement de variable**

3. Les lois de la physique suggèrent que la distance de freinage dépend du **carré** de la vitesse. On pose $t = x^2$. Dresser le tableau des valeurs de $t_i$.

4. Déterminer la droite des moindres carrés de $y$ en $t$ (coefficient $a$ arrondi à $10^{-4}$ et $b$ au centième) et le coefficient de corrélation $r_2$, arrondi à $10^{-4}$.

5. En déduire un modèle de la forme $y = ax^2 + b$. Quel modèle semble le meilleur ? Donner deux arguments.

**Partie C : prévisions**

6. Avec chacun des deux modèles (coefficients arrondis des questions précédentes), estimer la distance de freinage à $130$ km/h, arrondie au mètre. Pourquoi l'écart est-il important pour la sécurité ?

7. Avec le modèle $y = 0{,}0074x^2 + 0{,}39$, à quelle vitesse la distance de freinage est-elle de $50$ m ? Arrondir à l'unité.`,
      solution: r`**1.** On obtient $y = 1{,}04x - 30$ et $r_1 \approx 0{,}984$.

**2.** À $20$ km/h : $y = 1{,}04 \times 20 - 30 = -9{,}2$ m. Une distance négative est impossible : malgré un coefficient de corrélation élevé, ce modèle ne convient pas aux faibles vitesses.

**3.**

| $t_i$ | $900$ | $2\,500$ | $4\,900$ | $8\,100$ | $12\,100$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $y_i$ | $8$ | $18$ | $36$ | $62$ | $90$ |

**4.** On obtient $y = 0{,}0074t + 0{,}39$ et $r_2 \approx 0{,}9995$.

**5.** En remplaçant $t$ par $x^2$ : $y = 0{,}0074x^2 + 0{,}39$. Ce second modèle semble meilleur : son coefficient de corrélation est plus proche de $1$, il ne donne pas de distance négative et il s'accorde avec les lois de la physique.

**6.** *Modèle affine* : $1{,}04 \times 130 - 30 = 105{,}2$, soit $105$ m. *Second modèle* : $0{,}0074 \times 130^2 + 0{,}39 = 125{,}45$, soit $125$ m. Le premier modèle sous-estime la distance d'environ $20$ m : un conducteur qui s'y fierait garderait une distance de sécurité trop courte. (Il s'agit dans les deux cas d'une extrapolation.)

**7.** $0{,}0074x^2 + 0{,}39 = 50 \iff x^2 = \frac{49{,}61}{0{,}0074}$, donc $x = \sqrt{\frac{49{,}61}{0{,}0074}} \approx 82$ km/h, car $x$ est positif.`
    },
    {
      id: 'TC2-ds-12', title: 'Des fonctions pour mesurer les inégalités', difficulty: 4, points: 8,
      statement: r`Une fonction $L$ peut modéliser une courbe de Lorenz si elle est continue, croissante et convexe sur $[0 ; 1]$, avec $L(0) = 0$ et $L(1) = 1$. On rappelle que l'indice de Gini est $G = 1 - 2\displaystyle\int_0^1 L(x)\,dx$.

**Partie A : une famille de modèles**

Pour tout entier $n \ge 1$, on pose $L_n(x) = x^n$.

1. Vérifier que $L_n$ peut modéliser une courbe de Lorenz. Quelle situation la fonction $L_1$ décrit-elle ?

2. Montrer que l'indice de Gini associé à $L_n$ est $G_n = \frac{n - 1}{n + 1}$.

3. Déterminer la limite de $G_n$ quand $n$ tend vers $+\infty$. Interpréter.

4. L'indice de Gini d'un pays est $0{,}6$. Quelle fonction $L_n$ faut-il choisir ? Quelle part de la richesse les $20\,\%$ les plus riches possèdent-ils selon ce modèle ? Arrondir à $1\,\%$.

**Partie B : un modèle exponentiel**

On pose $E(x) = \frac{e^x - 1}{e - 1}$ sur $[0 ; 1]$.

5. Vérifier que $E$ peut modéliser une courbe de Lorenz.

6. Montrer que l'indice de Gini associé est $\frac{3 - e}{e - 1}$ et en donner une valeur arrondie au centième.

7. On pose $h(x) = x - E(x)$. Étudier les variations de $h$ sur $[0 ; 1]$ et montrer que l'écart entre la bissectrice et la courbe est maximal pour $x = \ln(e - 1)$. Donner une valeur approchée de ce réel au centième.`,
      solution: r`**1.** $L_n$ est une fonction puissance, donc continue. $L_n(0) = 0$ et $L_n(1) = 1$. $L_1$ est affine, croissante et convexe. Pour $n \ge 2$, $L_n'(x) = nx^{n - 1} \ge 0$ et $L_n''(x) = n(n - 1)x^{n - 2} \ge 0$ sur $[0 ; 1]$ : $L_n$ est croissante et convexe. La fonction $L_1(x) = x$ décrit l'égalité parfaite.

**2.** $\displaystyle\int_0^1 x^n\,dx = \left[\frac{x^{n + 1}}{n + 1}\right]_0^1 = \frac{1}{n + 1}$, donc $G_n = 1 - \frac{2}{n + 1} = \frac{n + 1 - 2}{n + 1} = \frac{n - 1}{n + 1}$.

**3.** $\frac{2}{n + 1}$ tend vers $0$, donc $G_n = 1 - \frac{2}{n + 1}$ tend vers $1$. Plus $n$ est grand, plus la répartition est inégale : à la limite, presque toute la richesse appartient à une part minuscule de la population.

**4.** $\frac{n - 1}{n + 1} = 0{,}6 \iff n - 1 = 0{,}6n + 0{,}6 \iff 0{,}4n = 1{,}6 \iff n = 4$. On choisit $L_4(x) = x^4$. Les $80\,\%$ les moins riches possèdent $0{,}8^4 = 0{,}4096$ de la richesse, donc les $20\,\%$ les plus riches possèdent $1 - 0{,}4096 = 0{,}5904$, soit environ $59\,\%$.

**5.** $E$ est continue, $E(0) = \frac{1 - 1}{e - 1} = 0$ et $E(1) = \frac{e - 1}{e - 1} = 1$. $E'(x) = E''(x) = \frac{e^x}{e - 1} > 0$, car $e > 1$ : $E$ est croissante et convexe.

**6.** $\displaystyle\int_0^1 \frac{e^x - 1}{e - 1}\,dx = \frac{1}{e - 1}\Big[e^x - x\Big]_0^1 = \frac{(e - 1) - 1}{e - 1} = \frac{e - 2}{e - 1}$. Donc $G = 1 - \frac{2(e - 2)}{e - 1} = \frac{e - 1 - 2e + 4}{e - 1} = \frac{3 - e}{e - 1} \approx 0{,}16$.

**7.** $h'(x) = 1 - \frac{e^x}{e - 1}$. $h'(x) \ge 0 \iff e^x \le e - 1 \iff x \le \ln(e - 1)$. Donc $h$ est croissante sur $[0 ; \ln(e - 1)]$, puis décroissante sur $[\ln(e - 1) ; 1]$. Elle est maximale pour $x = \ln(e - 1) \approx 0{,}54$.`
    },
    {
      id: 'TC2-ds-13', title: 'Les niveaux de vie de deux villages', difficulty: 1, points: 4,
      statement: r`Voici les niveaux de vie annuels, en milliers d'euros, des $20$ ménages d'un village C, dans l'ordre croissant (données fictives) :

$11$ ; $12$ ; $14$ ; $15$ ; $16$ ; $17$ ; $18$ ; $19$ ; $20$ ; $21$ ; $22$ ; $23$ ; $24$ ; $26$ ; $27$ ; $29$ ; $31$ ; $36$ ; $42$ ; $57$.

Le décile $D_1$ est la plus petite valeur telle qu'au moins $10\,\%$ des valeurs lui soient inférieures ou égales ; $D_9$ se définit de même avec $90\,\%$.

1. Calculer la moyenne et la médiane. Laquelle est la plus grande ? Expliquer pourquoi.

2. Déterminer $D_1$ et $D_9$, puis calculer le rapport interdécile $\frac{D_9}{D_1}$. Interpréter ce résultat par une phrase.

3. Quelle part du total les $10$ ménages les moins aisés possèdent-ils ? Et les $2$ ménages les plus aisés ? Arrondir à $0{,}1\,\%$.

4. Dans un village D, $D_1 = 10$ et $D_9 = 42$. Dans quel village l'écart entre les plus aisés et les plus modestes est-il le plus grand ?`,
      solution: r`**1.** La somme des $20$ valeurs est $480$, donc la moyenne est $\frac{480}{20} = 24$, soit $24\,000$ euros. La médiane est la moyenne de la 10e et de la 11e valeur : $\frac{21 + 22}{2} = 21{,}5$, soit $21\,500$ euros. La moyenne est plus grande : quelques niveaux de vie élevés ($42$ et $57$) la tirent vers le haut, sans effet sur la médiane.

**2.** $10\,\%$ de $20$ donne $2$ : $D_1$ est la 2e valeur, soit $12$. $90\,\%$ de $20$ donne $18$ : $D_9$ est la 18e valeur, soit $36$. Le rapport interdécile est $\frac{36}{12} = 3$ : au moins $90\,\%$ des ménages ont un niveau de vie de $36\,000$ euros ou moins, et au moins $10\,\%$ ont un niveau de vie de $12\,000$ euros ou moins. Le premier seuil est trois fois le second.

**3.** Les $10$ premières valeurs ont pour somme $163$ : la part est $\frac{163}{480} \approx 0{,}340$, soit $34{,}0\,\%$ du total pour la moitié la moins aisée. Les $2$ dernières ont pour somme $42 + 57 = 99$ : la part est $\frac{99}{480} \approx 0{,}206$, soit $20{,}6\,\%$ du total pour les $10\,\%$ les plus aisés.

**4.** Dans le village D, le rapport interdécile est $\frac{42}{10} = 4{,}2$. Il est plus grand que $3$ : l'écart entre les plus aisés et les plus modestes est plus grand dans le village D.`
    },
    {
      id: 'TC2-ds-14', title: 'La croissance d\'un arbre', difficulty: 2, points: 5,
      statement: r`On relève la hauteur $y$, en mètres, d'un arbre selon son âge $x$, en années (données fictives).

| $x_i$ | $1$ | $2$ | $4$ | $8$ | $16$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $y_i$ | $3{,}1$ | $5{,}2$ | $6{,}9$ | $9{,}1$ | $10{,}7$ |

1. De combien l'arbre a-t-il grandi en moyenne par an entre $1$ et $2$ ans ? Entre $8$ et $16$ ans ? Un ajustement affine de $y$ en $x$ semble-t-il adapté ?

2. On pose $t = \ln x$. Dresser le tableau des valeurs de $t_i$, arrondies au millième.

3. À la calculatrice, déterminer la droite des moindres carrés de $y$ en $t$ (coefficients arrondis au centième) et le coefficient de corrélation arrondi au millième.

4. On retient le modèle $y = 2{,}76\ln x + 3{,}18$. Estimer la hauteur de l'arbre à $10$ ans, arrondie au dixième. Est-ce une interpolation ?

5. Selon ce modèle, à quel âge l'arbre mesurerait-il $15$ m ? Arrondir à l'unité et commenter.

6. Montrer que, dans ce modèle, la hauteur augmente toujours de la même longueur quand l'âge double.`,
      solution: r`**1.** Entre $1$ et $2$ ans : $5{,}2 - 3{,}1 = 2{,}1$ m par an. Entre $8$ et $16$ ans : $\frac{10{,}7 - 9{,}1}{8} = 0{,}2$ m par an. La croissance ralentit nettement : le nuage est courbé et un ajustement affine n'est pas adapté.

**2.**

| $t_i$ | $0$ | $0{,}693$ | $1{,}386$ | $2{,}079$ | $2{,}773$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $y_i$ | $3{,}1$ | $5{,}2$ | $6{,}9$ | $9{,}1$ | $10{,}7$ |

**3.** On obtient $y = 2{,}76t + 3{,}18$ et $r \approx 0{,}999$ : les points $(t_i ; y_i)$ sont presque alignés.

**4.** $y = 2{,}76\ln(10) + 3{,}18 \approx 9{,}5$ m. L'âge de $10$ ans est entre $1$ et $16$ ans : c'est une interpolation, plutôt fiable.

**5.** $2{,}76\ln x + 3{,}18 = 15 \iff \ln x = \frac{11{,}82}{2{,}76}$, donc $x = e^{11{,}82/2{,}76} \approx 72$ ans. C'est une extrapolation très éloignée des données : rien ne garantit que l'arbre suive encore ce modèle, ni même qu'il soit toujours vivant.

**6.** $2{,}76\ln(2x) + 3{,}18 = 2{,}76(\ln 2 + \ln x) + 3{,}18 = (2{,}76\ln x + 3{,}18) + 2{,}76\ln 2$. Quand l'âge double, la hauteur augmente donc toujours de $2{,}76\ln 2 \approx 1{,}91$ m.`
    },
    {
      id: 'TC2-ds-15', title: 'Choisir entre deux modèles', difficulty: 3, points: 6,
      statement: r`Au cours d'une réaction chimique, on mesure la concentration $y$ d'un réactif, en mmol/L, au bout de $t$ minutes (données fictives).

| $t_i$ | $0$ | $5$ | $10$ | $15$ | $20$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $y_i$ | $50$ | $28$ | $20{,}4$ | $15{,}2$ | $12{,}6$ |

Deux élèves proposent chacune un changement de variable : Aya pose $z = \ln y$, Chloé pose $w = \frac{1}{y}$.

1. Dresser le tableau des valeurs de $z_i$ (arrondies au millième) et de $w_i$ (arrondies à $10^{-4}$).

2. À la calculatrice, déterminer le coefficient de corrélation, arrondi au millième, de la série $(t_i ; z_i)$, puis de la série $(t_i ; w_i)$. Quel changement de variable faut-il retenir ?

3. Déterminer la droite des moindres carrés de $w$ en $t$ (coefficients arrondis au millième).

4. En déduire que l'on peut modéliser la concentration par $y = \frac{1}{0{,}003t + 0{,}02}$.

5. Avec ce modèle, estimer la concentration au bout de $30$ minutes, arrondie au dixième.

6. Au bout de combien de temps la concentration est-elle égale à $5$ mmol/L ?

7. Étudier la limite de $\frac{1}{0{,}003t + 0{,}02}$ quand $t$ tend vers $+\infty$. Ce comportement est-il cohérent avec la situation ?`,
      solution: r`**1.**

| $t_i$ | $0$ | $5$ | $10$ | $15$ | $20$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $z_i$ | $3{,}912$ | $3{,}332$ | $3{,}016$ | $2{,}721$ | $2{,}534$ |
| $w_i$ | $0{,}0200$ | $0{,}0357$ | $0{,}0490$ | $0{,}0658$ | $0{,}0794$ |

**2.** Pour $(t_i ; z_i)$, $r \approx -0{,}978$. Pour $(t_i ; w_i)$, $r \approx 0{,}999$. On compare la distance de ces nombres à $-1$ ou à $1$ : les points $(t_i ; w_i)$ sont mieux alignés. On retient le changement de variable de Chloé.

**3.** On obtient $w = 0{,}003t + 0{,}020$, avec les coefficients arrondis au millième.

**4.** $w = \frac{1}{y}$, donc $y = \frac{1}{w} = \frac{1}{0{,}003t + 0{,}02}$.

**5.** Pour $t = 30$ : $y = \frac{1}{0{,}003 \times 30 + 0{,}02} = \frac{1}{0{,}11} \approx 9{,}1$ mmol/L. C'est une extrapolation, car les mesures s'arrêtent à $20$ minutes.

**6.** $\frac{1}{0{,}003t + 0{,}02} = 5 \iff 0{,}003t + 0{,}02 = 0{,}2 \iff t = \frac{0{,}18}{0{,}003} = 60$. La concentration est égale à $5$ mmol/L au bout de $60$ minutes, selon ce modèle.

**7.** Quand $t$ tend vers $+\infty$, $0{,}003t + 0{,}02$ tend vers $+\infty$, donc son inverse tend vers $0$. C'est cohérent : le réactif est consommé peu à peu, et sa concentration reste positive en se rapprochant de $0$.`
    },
    {
      id: 'TC2-ds-16', title: 'L\'effet d\'une redistribution', difficulty: 4, points: 8,
      statement: r`Dans un pays imaginaire, la répartition des revenus est modélisée par la fonction de Lorenz $L(x) = x^3$ sur $[0 ; 1]$.

**Partie A : avant la redistribution**

1. Calculer l'indice de Gini $G$ de ce pays et la part des revenus que reçoivent les $10\,\%$ les plus riches.

2. On pose $d(x) = x - L(x)$. Étudier les variations de $d$ sur $[0 ; 1]$ et déterminer la valeur de $x$ pour laquelle l'écart entre la bissectrice et la courbe de Lorenz est maximal. Calculer cet écart maximal (valeur exacte, puis arrondie au millième).

**Partie B : la redistribution**

L'État prélève une même proportion $p$ de chaque revenu, avec $0 < p < 1$, puis partage la somme obtenue en parts égales entre tous les habitants. On admet que cela ne change pas l'ordre des revenus.

3. Expliquer pourquoi, après la redistribution, la part des revenus reçue par la proportion $x$ la moins riche est $M(x) = (1 - p)L(x) + px$.

4. Montrer que $M$ vérifie les conditions d'une fonction de Lorenz : $M(0) = 0$, $M(1) = 1$, $M$ est croissante et convexe sur $[0 ; 1]$.

5. Montrer que le nouvel indice de Gini est $G' = (1 - p)G$.

6. Quelle proportion $p$ faut-il choisir pour que l'indice de Gini soit égal à $0{,}3$ ? Quelle est alors la part des $10\,\%$ les plus riches ? Arrondir à $0{,}1\,\%$.

7. Montrer que $M(x) - L(x) = p\,d(x)$. À quelle proportion $x$ de la population la moins riche la redistribution apporte-t-elle, au total, le plus ? Interpréter.`,
      solution: r`**1.** $\displaystyle\int_0^1 x^3\,dx = \frac{1}{4}$, donc $G = 1 - 2 \times \frac{1}{4} = \frac{1}{2}$. Les $90\,\%$ les moins riches reçoivent $L(0{,}9) = 0{,}9^3 = 0{,}729$, donc les $10\,\%$ les plus riches reçoivent $1 - 0{,}729 = 0{,}271$, soit $27{,}1\,\%$ des revenus.

**2.** $d(x) = x - x^3$ et $d'(x) = 1 - 3x^2$. Sur $[0 ; 1]$, $d'(x) \ge 0 \iff x^2 \le \frac{1}{3} \iff x \le \frac{1}{\sqrt{3}}$. Donc $d$ est croissante sur $\left[0 ; \frac{1}{\sqrt{3}}\right]$, puis décroissante sur $\left[\frac{1}{\sqrt{3}} ; 1\right]$. L'écart est maximal pour $x = \frac{1}{\sqrt{3}} \approx 0{,}577$.

Il vaut $d\left(\frac{1}{\sqrt{3}}\right) = \frac{1}{\sqrt{3}}\left(1 - \frac{1}{3}\right) = \frac{2}{3\sqrt{3}} \approx 0{,}385$.

**3.** Après le prélèvement, il reste à chacun la proportion $1 - p$ de son revenu : la proportion $x$ la moins riche garde la part $(1 - p)L(x)$ du total. La somme partagée représente la part $p$ du total et elle est répartie également : la proportion $x$ de la population en reçoit la part $px$. En additionnant, $M(x) = (1 - p)L(x) + px$. Le total des revenus ne change pas.

**4.** $M(0) = 0$ et $M(1) = (1 - p) + p = 1$. Pour $x \in [0 ; 1]$, $M'(x) = 3(1 - p)x^2 + p > 0$, donc $M$ est croissante. $M''(x) = 6(1 - p)x \ge 0$, car $1 - p > 0$ : $M$ est convexe.

**5.** $x - M(x) = x - (1 - p)L(x) - px = (1 - p)x - (1 - p)L(x) = (1 - p)\big(x - L(x)\big)$. Par linéarité de l'intégrale, $G' = 2\displaystyle\int_0^1 \big(x - M(x)\big)\,dx = (1 - p) \times 2\int_0^1 \big(x - L(x)\big)\,dx = (1 - p)G$.

**6.** On résout $(1 - p) \times 0{,}5 = 0{,}3$ : $1 - p = 0{,}6$, donc $p = 0{,}4$. Alors $M(0{,}9) = 0{,}6 \times 0{,}729 + 0{,}4 \times 0{,}9 = 0{,}7974$. Les $10\,\%$ les plus riches reçoivent $1 - 0{,}7974 = 0{,}2026$, soit environ $20{,}3\,\%$ des revenus, au lieu de $27{,}1\,\%$.

**7.** $M(x) - L(x) = (1 - p)L(x) + px - L(x) = p\big(x - L(x)\big) = p\,d(x)$. Comme $p > 0$, ce gain est maximal quand $d(x)$ est maximal, donc pour $x = \frac{1}{\sqrt{3}} \approx 0{,}577$.

**Interprétation** : la redistribution augmente le revenu des $57{,}7\,\%$ les moins riches environ. Au-delà, les habitants ont un revenu supérieur à la moyenne : ils versent plus qu'ils ne reçoivent, et le gain total diminue.`
    }
  ];

  // =================================================================================================================
  // Enregistrement
  // =================================================================================================================
  const exos = (id, list) => list.map((e) => Object.assign({ chapterId: id, type: 'exact' }, e));
  window.MATHS_COURSES = Object.assign(window.MATHS_COURSES || {}, { TC1: COURS_TC1, TC2: COURS_TC2 });
  window.MATHS_EXERCISES = Object.assign(window.MATHS_EXERCISES || {}, { TC1: exos('TC1', EXOS_TC1), TC2: exos('TC2', EXOS_TC2) });
  window.MATHS_WORKSHEETS = Object.assign(window.MATHS_WORKSHEETS || {}, { TC1: FICHES_TC1, TC2: FICHES_TC2 });
  window.MATHS_DS_BANK = Object.assign(window.MATHS_DS_BANK || {}, { TC1: DS_TC1, TC2: DS_TC2 });
})();
