/**
 * Cours TS2 : sommes de variables aléatoires, Bienaymé-Tchebychev, loi des grands nombres. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, rect, ligne, T, L } = window.MathsGenerators.atelierFigures;

  // Loi exacte de la moyenne de n dés, même échelle pour les trois tailles
  const des = (n) => { let l = [1]; for (let i = 0; i < n; i++) { const m = Array(l.length + 6).fill(0); l.forEach((x, k) => { for (let j = 1; j <= 6; j++) m[k + j] += x / 6; }); l = m; } return l; };
  const X = (m) => (m - 1) * 56;
  const loiMoyenne = (n, bas) => des(n).map((p, s) => {
    const m = s / n, h = p * n * 40, dedans = Math.abs(m - 3.5) < 0.5 - 1e-9, w = 56 / n;
    return h < 0.3 ? '' : rect(X(m) - w / 2, bas - h, w, h, { fond: dedans ? C.bleu : C.orange, f: dedans ? 0.55 : 0.8, c: dedans ? C.bleu : C.orange, w: 0.3 });
  }).join('') + L(-6, bas, 286, bas, { w: 1.5 });
  const MOYENNES = fig('Trois diagrammes, l\'un sous l\'autre : la loi de la moyenne de n dés, pour n égal à 4, 16 et 64, sur le même axe de 1 à 6. Ils sont centrés sur 3,5. Deux lignes en pointillés marquent 3 et 4. La moyenne est strictement entre 3 et 4 avec la probabilité 0,33 pour 4 dés, 0,73 pour 16 dés et 0,98 pour 64 dés.',
    loiMoyenne(4, 40) + loiMoyenne(16, 100) + loiMoyenne(64, 196)
    + [3, 4].map((m) => L(X(m), 4, X(m), 204, { c: C.gris, w: 1.5, d: '5 4' })).join('')
    + [[4, 30, '0,33'], [16, 86, '0,73'], [64, 160, '0,98']].map(([n, y, p]) => T(-4, y - 12, `n = ${n}`, { t: 14, g: 700, a: 'start' }) + T(286, y - 12, p, { t: 14, g: 700, c: C.bleu, a: 'end' })).join('')
    + [1, 2, 3, 4, 5, 6].map((m) => T(X(m), 220, m, { t: 14 })).join(''));

  // Loi B(20 ; 0,5) : écarts d'au moins 5
  const choix = (n, k) => { let c = 1; for (let i = 1; i <= k; i++) c = c * (n - i + 1) / i; return c; };
  const ECARTS = fig('Diagramme en bâtons de la loi du nombre de Pile en 20 lancers. Il est centré sur 10. Deux lignes en pointillés marquent 5 et 15. Les bâtons jusqu\'à 5 et à partir de 15 sont repérés : ils sont très courts et ont pour total environ 0,041.',
    Array.from({ length: 21 }, (_, k) => { const p = choix(20, k) / 2 ** 20, c = Math.abs(k - 10) >= 5 ? C.orange : C.bleu; return p < 0.001 ? '' : rect(14 * k - 4, -p * 600, 8, p * 600, { fond: c, f: 1, c, w: 0.5 }); }).join('')
    + L(-6, 0, 286, 0, { w: 1.5 }) + [5, 15].map((k) => L(14 * k, 5, 14 * k, -84, { c: C.gris, w: 1.5, d: '5 4' })).join('')
    + [0, 5, 10, 15, 20].map((k) => T(14 * k, 20, k, { t: 14 })).join('') + T(34, -58, 'X ≤ 5', { t: 14, g: 700, c: C.orange }) + T(246, -58, 'X ≥ 15', { t: 14, g: 700, c: C.orange }));

  // Trois suites de tirages (toujours les mêmes) : fréquence de succès, p = 0,3
  const N = 600, trajet = (graine) => { let g = graine, s = 0; const P = []; for (let n = 1; n <= N; n++) { g = (g * 16807) % 2147483647; if (g / 2147483647 < 0.3) s++; if (n >= 8 && (n < 60 ? n % 4 === 0 : n % 10 === 0)) P.push([n * 0.46, 150 - 220 * s / n]); } return P; };
  const FREQUENCES = fig('Trois simulations. En abscisse, le nombre n de tours de roue, de 0 à 600. En ordonnée, la fréquence des tours gagnants. Les trois courbes varient beaucoup au début, puis restent proches de 0,3. Deux lignes en pointillés marquent 0,25 et 0,35.',
    [0, 0.3, 0.6].map((f) => L(0, 150 - 220 * f, 280, 150 - 220 * f, { c: f === 0.3 ? C.encre : C.gris, w: f === 0.3 ? 1.6 : 0.6 }) + T(-6, 155 - 220 * f, String(f).replace('.', ','), { t: 14, a: 'end' })).join('')
    + [0.25, 0.35].map((f) => L(0, 150 - 220 * f, 280, 150 - 220 * f, { c: C.gris, w: 1.5, d: '5 4' })).join('')
    + [[11, C.bleu], [2024, C.orange], [77, C.violet]].map(([g, c]) => ligne(trajet(g), { c, w: 1.8 })).join('')
    + [0, 200, 400, 600].map((n) => T(n * 0.46, 170, n, { t: 14 })).join(''));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['TS2'] || {};
  window.MATHS_COURSES['TS2'] = {
    title: 'TS2 : Sommes de variables aléatoires et loi des grands nombres',
    domain: 'Probabilités et Statistiques',
    intro: r`Un institut interroge $1\,000$ personnes pour prévoir le vote de millions d'électeurs. Pourquoi pas $100$ ? Pourquoi pas $10\,000$ ?

**La question du chapitre :** combien d'essais prévoir pour que la moyenne observée soit proche de l'espérance, avec un risque choisi à l'avance ?`,
    prerequis: [
      { id: '1S2', pour: 'espérance, variance et écart type d\'une variable aléatoire' },
      { id: 'TS1', pour: 'épreuves indépendantes et loi binomiale' },
      { id: 'TA2', pour: 'limite d\'une suite et théorème des gendarmes' }
    ],
    objectives: [
      'Écrire une variable comme somme de variables plus simples.',
      'Calculer l\'espérance et l\'écart type d\'une somme ou d\'une moyenne.',
      'Démontrer l\'espérance et la variance de la loi binomiale.',
      'Majorer la probabilité d\'un écart par Bienaymé-Tchebychev.',
      'Prévoir une taille d\'échantillon.',
      'Énoncer et interpréter la loi des grands nombres.',
      'Simuler des échantillons et une marche aléatoire en Python.'
    ],
    keyPoints: [
      {
        title: '1. L\'espérance d\'une somme',
        content: r`:::idee
On découpe une variable en variables plus simples, puis on additionne.
:::

:::propriete Linéarité de l'espérance
Pour toutes variables $X$ et $Y$ définies sur le même univers, et tous réels $a$ et $b$ :
$$\begin{gathered} E(X + Y) = E(X) + E(Y) \\ E(aX + b) = aE(X) + b \end{gathered}$$
:::

:::exemple Deux roues
Un ticket coûte $5$ €. La première roue rapporte $X$ €, la seconde $Y$ €, avec $E(X) = 4$ et $E(Y) = 1{,}5$. Le gain est $G = X + Y - 5$, donc $E(G) = 4 + 1{,}5 - 5 = 0{,}5$ €.
:::

:::remarque Pourquoi ?
L'espérance est une moyenne pondérée sur toutes les issues. Pour chacune, on ajoute la valeur de $X$ et celle de $Y$ : on peut séparer les deux totaux.
:::

:::question Faut-il que $X$ et $Y$ soient indépendantes ?
Non. On lance $3$ pièces ; $X$ compte les « pile », $Y$ les « face ». Ces variables sont liées, et pourtant $E(X) + E(Y) = 1{,}5 + 1{,}5 = 3$ : c'est bien $E(X + Y)$, car $X + Y$ vaut toujours $3$.
:::`
      },
      {
        title: '2. La variance d\'une somme',
        content: r`Multiplier $X$ par $a$ multiplie les écarts à la moyenne par $a$, donc leurs carrés par $a^2$. Ajouter $b$ ne change pas les écarts.

:::propriete
$$V(aX + b) = a^2\,V(X) \qquad \sigma(aX + b) = |a|\,\sigma(X)$$
Si $X$ et $Y$ sont **indépendantes** (résultat admis) :
$$V(X + Y) = V(X) + V(Y)$$
:::

Deux variables sont indépendantes si $P(X = x \text{ et } Y = y) = P(X = x) \times P(Y = y)$ pour toutes les valeurs $x$ et $y$. C'est le cas quand elles viennent d'épreuves indépendantes différentes : deux lancers successifs, par exemple.

:::exemple Les écarts types ne s'additionnent pas
$X$ et $Y$ sont indépendantes, avec $\sigma(X) = 5$ et $\sigma(Y) = 12$.
• $V(X + Y) = 5^2 + 12^2 = 169$, donc $\sigma(X + Y) = 13$, et non $17$.
• $V(X - Y) = V(X) + (-1)^2\,V(Y) = 169$ aussi : une différence varie autant qu'une somme.
:::

:::contre-exemple Sans indépendance
Avec les $3$ pièces de la partie 1, $X + Y$ vaut toujours $3$, donc $V(X + Y) = 0$. Or $V(X) + V(Y) = 0{,}75 + 0{,}75 = 1{,}5$.
:::

:::question Doubler un gain ou jouer deux fois : est-ce pareil ?
En moyenne, oui. Pour la dispersion, non : $V(2X) = 4V(X)$, mais $V(X_1 + X_2) = 2V(X)$ pour deux parties indépendantes. Une perte peut alors être compensée par un gain.
:::`
      },
      {
        title: '3. L\'espérance et la variance de la loi binomiale',
        content: r`:::theoreme
Si $X$ suit $\mathcal{B}(n ; p)$, alors $E(X) = np$ et $V(X) = np(1 - p)$, donc $\sigma(X) = \sqrt{np(1 - p)}$.
:::

:::demonstration
1. On écrit $X = X_1 + \dots + X_n$, où $X_i$ vaut $1$ si l'épreuve $i$ est un succès, $0$ sinon.
2. $E(X_i) = 1 \times p + 0 \times (1 - p) = p$.
3. Comme $X_i^2 = X_i$, $V(X_i) = E(X_i^2) - E(X_i)^2 = p - p^2 = p(1 - p)$.
4. **Espérance.** Par linéarité, on additionne $n$ fois $p$ : $E(X) = np$.
5. **Variance.** Les épreuves sont indépendantes, donc les $X_i$ aussi. On additionne $n$ fois $p(1 - p)$ : $V(X) = np(1 - p)$.
:::

:::exemple Compter sans connaître la loi
On lance un dé $25$ fois. Combien de fois, en moyenne, a-t-on deux « 6 » de suite ? Pour chacune des $24$ paires de lancers voisins, on pose $X_i = 1$ si elle convient, $0$ sinon : $E(X_i) = \dfrac{1}{36}$. Par linéarité, on trouve $\dfrac{24}{36} = \dfrac{2}{3}$, même si les $X_i$ ne sont pas indépendantes.
:::`
      },
      {
        title: '4. La somme et la moyenne d\'un échantillon',
        content: r`:::definition
Un **échantillon** de taille $n$ d'une loi est une liste $(X_1 ; \dots ; X_n)$ de variables **indépendantes** qui suivent cette loi. On note $S_n = X_1 + \dots + X_n$ sa somme et $M_n = \dfrac{S_n}{n}$ sa moyenne (dite empirique).
:::

La loi a pour espérance $\mu$, pour variance $V$ et pour écart type $\sigma$.

| | espérance | variance | écart type |
|---|---|---|---|
| une valeur $X_i$ | $\mu$ | $V$ | $\sigma$ |
| la somme $S_n$ | $n\mu$ | $nV$ | $\sigma\sqrt{n}$ |
| la moyenne $M_n$ | $\mu$ | $\dfrac{V}{n}$ | $\dfrac{\sigma}{\sqrt{n}}$ |

Pour $M_n$, on divise $S_n$ par $n$, donc sa variance par $n^2$ : $\dfrac{nV}{n^2} = \dfrac{V}{n}$.

:::exemple La moyenne de $n$ dés
Voici la loi de $M_n$ pour $4$, $16$ et $64$ dés. À droite, on lit $P(3 < M_n < 4)$.

` + MOYENNES + r`

Le centre reste $3{,}5$. Quand $n$ est multiplié par $4$, l'écart type est divisé par $\sqrt{4} = 2$ : les moyennes se resserrent.
:::

Avec $1$ pour un succès et $0$ pour un échec, $M_n$ est la **fréquence** des succès : $E(M_n) = p$ et $V(M_n) = \dfrac{p(1 - p)}{n}$.`
      },
      {
        title: '5. L\'inégalité de Bienaymé-Tchebychev',
        content: r`Même sans connaître la loi de $X$, on peut dire que les grands écarts à $\mu$ sont rares.

:::theoreme Inégalité de Bienaymé-Tchebychev
$X$ a pour espérance $\mu$ et pour variance $V$. Pour tout réel $\delta > 0$ :
$$P(|X - \mu| \ge \delta) \le \frac{V}{\delta^2}$$
Par l'événement contraire :
$$P(|X - \mu| < \delta) \ge 1 - \frac{V}{\delta^2}$$
:::

$|X - \mu|$ est la **distance** entre $X$ et $\mu$. $|X - \mu| \ge \delta$ signifie $X \le \mu - \delta$ ou $X \ge \mu + \delta$.

:::exemple $20$ lancers d'une pièce équilibrée
Pour le nombre $X$ de « pile », $\mu = 10$ et $V = 20 \times 0{,}5^2 = 5$. Avec $\delta = 5$ :
$$P(|X - 10| \ge 5) \le \frac{5}{5^2} = 0{,}2$$

` + ECARTS + r`

Les deux bouts du diagramme ont pour total environ $0{,}041$, loin de $0{,}2$.
:::

:::demonstration
1. $X$ prend les valeurs $x_i$ avec les probabilités $p_i$. $V$ est la somme des $p_i(x_i - \mu)^2$, tous positifs ou nuls.
2. On ne garde que les termes où $|x_i - \mu| \ge \delta$ : leur somme est inférieure ou égale à $V$.
3. Dans chacun, $(x_i - \mu)^2 \ge \delta^2$. Leur somme est donc supérieure ou égale à $\delta^2\,P(|X - \mu| \ge \delta)$.
4. Ainsi $\delta^2\,P(|X - \mu| \ge \delta) \le V$. On divise par $\delta^2 > 0$.
:::

**L'écart type sert d'unité.** Avec $\delta = k\sigma$, le majorant est $\dfrac{1}{k^2}$. Un écart d'au moins $2\sigma$ a une probabilité d'au plus $\dfrac{1}{4}$.

:::question Peut-on dire que la probabilité vaut environ $\dfrac{V}{\delta^2}$ ?
Non : c'est un **plafond**, souvent bien trop haut. S'il dépasse $1$, il n'apprend rien.
:::`
      },
      {
        title: '6. La loi des grands nombres',
        content: r`On applique l'inégalité à $M_n$, d'espérance $\mu$ et de variance $\dfrac{V}{n}$.

:::theoreme Inégalité de concentration
Pour la moyenne $M_n$ d'un échantillon de taille $n$, et pour tout $\delta > 0$ :
$$P(|M_n - \mu| \ge \delta) \le \frac{V}{n\delta^2}$$
:::

:::theoreme Loi (faible) des grands nombres
Pour tout $\delta > 0$ fixé :
$$\lim_{n \to +\infty} P(|M_n - \mu| \ge \delta) = 0$$
:::

:::demonstration
1. Une probabilité est positive, donc $0 \le P(|M_n - \mu| \ge \delta) \le \dfrac{V}{n\delta^2}$.
2. $V$ et $\delta$ sont fixés, donc $\dfrac{V}{n\delta^2}$ tend vers $0$ quand $n$ tend vers $+\infty$.
3. Le théorème des gendarmes donne la limite.
:::

:::exemple Une roue gagnante avec la probabilité $0{,}3$
On simule trois séries de $600$ tours et on suit la fréquence des gains.

` + FREQUENCES + r`

Quand $n$ grandit, sortir de la bande en pointillés devient rare.
:::

On peut donc **estimer une probabilité par une fréquence**, sur un grand nombre d'essais.

:::question La roue vient de perdre $10$ fois. Va-t-elle gagner plus souvent pour se rattraper ?
Non : les tours sont indépendants. Le retard n'est pas compensé, mais il pèse de moins en moins, car on le divise par $n$.
:::`
      },
      {
        title: '7. Combien d\'essais prévoir ?',
        content: r`On choisit la **précision** $\delta$ et le **risque** $\alpha$. On veut $P(|M_n - \mu| \ge \delta) \le \alpha$.

:::propriete
Il **suffit** que $\dfrac{V}{n\delta^2} \le \alpha$, c'est-à-dire $n \ge \dfrac{V}{\alpha\,\delta^2}$.
:::

:::exemple
Un capteur a pour écart type $0{,}6$ °C. On veut une moyenne à moins de $0{,}3$ °C de la vraie température, avec un risque d'au plus $5\,\%$ :
$$n \ge \frac{0{,}6^2}{0{,}05 \times 0{,}3^2} = \frac{0{,}36}{0{,}0045} = 80$$
$80$ mesures suffisent. Pour une précision deux fois meilleure, $\delta^2$ est divisé par $4$ : on en prévoit $4$ fois plus.
:::

Sonder $10\,000$ personnes au lieu de $1\,000$ ne divise l'écart type que par $\sqrt{10} \approx 3{,}2$.

:::question $80$ est-il le plus petit nombre de mesures possible ?
On ne le sait pas : la condition est **suffisante**, pas nécessaire.
:::`
      },
      {
        title: '8. Simuler et programmer en Python',
        content: r`~~~python
from math import comb, sqrt
from random import randint, random
~~~

**Des échantillons.** On simule $N$ moyennes de $n$ dés : écart type autour de $3{,}5$, puis proportion des moyennes à une distance de $3{,}5$ d'au plus $d$.

~~~python
def moyenne(n):
    s = 0
    for i in range(n):
        s = s + randint(1, 6)
    return s / n

def ecart_type(N, n):
    t = 0
    for j in range(N):
        t = t + (moyenne(n) - 3.5)**2
    return sqrt(t / N)

def proportion(N, n, d):
    c = 0
    for j in range(N):
        if abs(moyenne(n) - 3.5) <= d:
            c = c + 1
    return c / N
~~~

Pour $n = 100$ et $N$ grand, l'écart type est proche de $s = \dfrac{\sigma}{\sqrt{n}} \approx 0{,}17$.

| $d$ | $s$ | $2s$ | $3s$ |
|---|---|---|---|
| proportion | $\approx 0{,}69$ | $\approx 0{,}96$ | $\approx 0{,}998$ |
| garanti par l'inégalité | $0$ | $0{,}75$ | $\approx 0{,}89$ |

**Une marche aléatoire.** Un pion part de $0$. À chaque étape, il avance de $1$ (probabilité $p$) ou recule de $1$.

~~~python
def marche(n, p):
    x = 0
    for i in range(n):
        if random() < p:
            x = x + 1
        else:
            x = x - 1
    return x
~~~

Si $S$ est le nombre de pas en avant, $S$ suit $\mathcal{B}(n ; p)$ et la position finale est $X = S - (n - S) = 2S - n$. Donc $E(X) = 2np - n$ et $V(X) = 4V(S) = 4np(1 - p)$. Avec $60$ pas et $p = 0{,}8$ : $E(X) = 96 - 60 = 36$.

**Un calcul exact** de $P(|S_n - np| > \sqrt{n})$, si $S_n$ suit $\mathcal{B}(n ; p)$.

~~~python
def proba_ecart(n, p):
    q = 1 - p
    t = 0
    for k in range(n + 1):
        if abs(k - n * p) > sqrt(n):
            a = p**k * q**(n - k)
            t = t + comb(n, k) * a
    return t
~~~

Avec $\delta = \sqrt{n}$, l'inégalité donne le majorant $\dfrac{np(1 - p)}{n} = p(1 - p)$. Pour $p = 0{,}2$, c'est $0{,}16$ ; or proba_ecart(225, 0.2) renvoie environ $0{,}01$.`.replace(/~~~/g, String.fromCharCode(96).repeat(3))
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer l\'espérance et la variance d\'une somme',
        example: r`Le gain $X$ d'une partie vaut $-2$, $1$ ou $6$ € avec les probabilités $0{,}5$, $0{,}3$ et $0{,}2$. On joue $40$ parties indépendantes. Étudier le gain total $S$.`,
        steps: [
          r`**Étudier une partie.** $E(X) = -1 + 0{,}3 + 1{,}2 = 0{,}5$. Puis $E(X^2) = 4 \times 0{,}5 + 1 \times 0{,}3 + 36 \times 0{,}2 = 9{,}5$, donc $V(X) = 9{,}5 - 0{,}5^2 = 9{,}25$.`,
          r`**Additionner.** $S = X_1 + \dots + X_{40}$, avec des variables indépendantes de même loi. Donc $E(S) = 40 \times 0{,}5 = 20$ et $V(S) = 40 \times 9{,}25 = 370$.`,
          r`**Conclure.** On gagne $20$ € en moyenne, et $\sigma(S) = \sqrt{370} \approx 19{,}2$ €.`
        ]
      },
      {
        title: 'Méthode : Passer d\'une valeur à une somme ou à une moyenne',
        example: r`Une pomme pèse en moyenne $160$ g, avec un écart type de $15$ g. Les masses sont indépendantes. Étudier la masse totale $S$ de $36$ pommes et leur masse moyenne $M$. Combien de pommes faut-il pour que $\sigma(M) = 1{,}5$ g ?`,
        steps: [
          r`**Traiter les espérances.** $E(S) = 36 \times 160 = 5\,760$ g et $E(M) = 160$ g.`,
          r`**Traiter la somme.** $V(S) = 36 \times 15^2$, donc $\sigma(S) = 15 \times \sqrt{36} = 90$ g.`,
          r`**Traiter la moyenne.** $\sigma(M) = \dfrac{\sigma(S)}{36} = \dfrac{15}{\sqrt{36}} = 2{,}5$ g.`,
          r`**Retrouver $n$.** $\dfrac{15}{\sqrt{n}} = 1{,}5$ donne $\sqrt{n} = 10$, donc $n = 100$ pommes.`
        ]
      },
      {
        title: 'Méthode : Majorer un écart, minorer un intervalle avec Bienaymé-Tchebychev',
        example: r`$X$ suit $\mathcal{B}(150 ; 0{,}4)$. Majorer $P(|X - 60| \ge 15)$, puis minorer $P(45 < X < 75)$. Trouver $\delta$ pour que l'inégalité garantisse $P(|X - 60| < \delta) \ge 0{,}91$.`,
        steps: [
          r`**Calculer $\mu$ et $V$.** $E(X) = 150 \times 0{,}4 = 60$ et $V(X) = 60 \times 0{,}6 = 36$. Si l'énoncé donne $\sigma$, on prend $V = \sigma^2$.`,
          r`**Majorer l'écart.** Avec $\delta = 15$ : $P(|X - 60| \ge 15) \le \dfrac{36}{15^2} = 0{,}16$.`,
          r`**Passer au contraire.** $45 < X < 75$ équivaut à $|X - 60| < 15$, donc $P(45 < X < 75) \ge 1 - 0{,}16 = 0{,}84$.`,
          r`**Choisir $\delta$.** Il suffit que $\dfrac{36}{\delta^2} \le 0{,}09$, donc $\delta^2 \ge 400$ : $\delta = 20$ convient.`
        ]
      },
      {
        title: 'Méthode : Déterminer une taille d\'échantillon avec l\'inégalité de concentration',
        example: r`Une proportion $p$ est inconnue. Combien de personnes interroger pour que la fréquence observée $M_n$ s'écarte de $p$ d'au moins $0{,}04$ avec une probabilité d'au plus $5\,\%$ ?`,
        steps: [
          r`**Trouver la variance.** $V = p(1 - p)$ dépend de $p$, inconnu. Mais $p(1 - p) \le \dfrac{1}{4}$, car le maximum est atteint en $p = \dfrac{1}{2}$ : on prend $V = \dfrac{1}{4}$.`,
          r`**Écrire la majoration.** $P(|M_n - p| \ge 0{,}04) \le \dfrac{0{,}25}{n \times 0{,}04^2} = \dfrac{156{,}25}{n}$.`,
          r`**Résoudre.** Il suffit que $\dfrac{156{,}25}{n} \le 0{,}05$, soit $n \ge \dfrac{156{,}25}{0{,}05} = 3\,125$.`,
          r`**Conclure.** $3\,125$ personnes suffisent. Un quotient non entier s'arrondit **au-dessus**.`
        ]
      },
      {
        title: 'Méthode : Majorer un risque d\'un seul côté',
        example: r`La charge $S$ d'un ascenseur a pour espérance $720$ kg et pour écart type $36$ kg. L'alarme sonne à partir de $900$ kg. Majorer la probabilité qu'elle sonne.`,
        steps: [
          r`**Mesurer l'écart.** $900 - 720 = 180$. Si $S \ge 900$, alors $S - 720 \ge 180$, donc $|S - 720| \ge 180$.`,
          r`**Comparer.** Le premier événement est inclus dans le second : $P(S \ge 900) \le P(|S - 720| \ge 180)$.`,
          r`**Appliquer Bienaymé-Tchebychev.** $P(|S - 720| \ge 180) \le \dfrac{36^2}{180^2} = \left(\dfrac{1}{5}\right)^2 = 0{,}04$.`,
          r`**Conclure.** Le risque est d'au plus $0{,}04$. On ne divise pas par $2$ : la loi n'est pas forcément symétrique.`
        ]
      }
    ],
    traps: [
      r`Écrire $V(X + Y) = V(X) + V(Y)$ sans citer l'**indépendance**.`,
      r`Écrire $V(X - Y) = V(X) - V(Y)$ : pour $X$ et $Y$ indépendantes, les variances s'**additionnent**.`,
      r`Additionner les écarts types. On additionne les variances, puis on prend la racine carrée.`,
      r`Confondre $n$ et $\sqrt{n}$ : $\sigma(M_n) = \dfrac{\sigma}{\sqrt{n}}$, mais $V(M_n) = \dfrac{V}{n}$.`,
      r`Mettre $\sigma$ au lieu de $V$ dans l'inégalité, ou oublier le carré de $\delta$.`
    ],
    recap: [
      r`$E(aX + b) = aE(X) + b$ et $E(X + Y) = E(X) + E(Y)$, toujours.`,
      r`$V(aX + b) = a^2\,V(X)$ ; si $X$ et $Y$ sont **indépendantes**, $V(X + Y) = V(X) + V(Y)$.`,
      r`Somme : $E(S_n) = n\mu$, $V(S_n) = nV$, $\sigma(S_n) = \sigma\sqrt{n}$.`,
      r`Moyenne : $E(M_n) = \mu$, $V(M_n) = \dfrac{V}{n}$, $\sigma(M_n) = \dfrac{\sigma}{\sqrt{n}}$.`,
      r`Bienaymé-Tchebychev : $P(|X - \mu| \ge \delta) \le \dfrac{V}{\delta^2}$`,
      r`Concentration : $P(|M_n - \mu| \ge \delta) \le \dfrac{V}{n\delta^2}$`,
      r`Loi des grands nombres : pour $\delta > 0$ fixé, $P(|M_n - \mu| \ge \delta)$ tend vers $0$.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
