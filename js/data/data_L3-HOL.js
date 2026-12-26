/**
 * L3-HOL, fonctions holomorphes : exercices rédigés, fiche de travaux dirigés et devoirs. Cours : js/data/cours/L3-HOL.js. Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 * Le correcteur ne lit pas les nombres complexes : une réponse complexe se saisit par le couple (partie réelle ; partie imaginaire).
 */
(function () {
  const r = String.raw;
  window.MATHS_EXERCISES = window.MATHS_EXERCISES || {};
  window.MATHS_WORKSHEETS = window.MATHS_WORKSHEETS || {};
  window.MATHS_DS_BANK = window.MATHS_DS_BANK || {};

  window.MATHS_EXERCISES['L3-HOL'] = [
    // ------------------------------------------------------------------ palier 1
    {
      id: 'L3-HOL-1', tier: 1, type: 'exact',
      title: 'Nombre dérivé d\'un polynôme complexe', skill: 'Dériver une fonction holomorphe',
      statement: r`Soit $f(z) = z^3 + (2 - i)z$. **Calculer $f'(1 + i)$.**

*Écrire le couple (partie réelle ; partie imaginaire).*`,
      answer: '(2;5)', placeholder: '(… ; …)',
      hint1: r`Les règles de dérivation sont les mêmes que pour une variable réelle.`,
      hint2: r`$f'(z) = 3z^2 + 2 - i$. Développe ensuite $(1 + i)^2$.`,
      solution: r`$f$ est un polynôme en $z$, donc une fonction entière, et $f'(z) = 3z^2 + 2 - i$.

Or $(1 + i)^2 = 1 + 2i - 1 = 2i$. Donc $f'(1 + i) = 6i + 2 - i = 2 + 5i$.

La réponse est le couple $(2 ; 5)$.`
    },
    {
      id: 'L3-HOL-2', tier: 1, type: 'exact',
      title: 'Détermination principale du logarithme', skill: 'Calculer un logarithme complexe',
      statement: r`Soit $z = -2\sqrt{3} + 2i$. On écrit $\operatorname{Log}(z) = \ln r + i\theta$. **Déterminer $r$ et $\theta$.**

*Écrire le couple $(r ; \theta)$, avec $\theta$ en valeur exacte.*`,
      answer: '(4;5π/6)', placeholder: '(r ; θ)',
      hint1: r`$r$ est le module de $z$ et $\theta$ son argument dans $]-\pi ; \pi[$.`,
      hint2: r`Une fois le module calculé, cherche $\theta$ tel que $\cos\theta = -\frac{\sqrt{3}}{2}$ et $\sin\theta = \frac{1}{2}$.`,
      solution: r`**Module.** $r = \sqrt{(2\sqrt{3})^2 + 2^2} = \sqrt{12 + 4} = 4$.

**Argument.** $\cos\theta = -\dfrac{2\sqrt{3}}{4} = -\dfrac{\sqrt{3}}{2}$ et $\sin\theta = \dfrac{2}{4} = \dfrac{1}{2}$, donc $\theta = \dfrac{5\pi}{6}$, qui est bien dans $]-\pi ; \pi[$.

Ainsi $\operatorname{Log}(z) = \ln 4 + \dfrac{5i\pi}{6}$.`
    },
    {
      id: 'L3-HOL-3', tier: 1, type: 'exact',
      title: 'Intégrale curviligne avec une primitive', skill: 'Intégrer le long d\'un chemin avec une primitive',
      statement: r`Soit $\gamma$ un chemin qui va de $i$ à $2$. **Calculer $\displaystyle\int_\gamma (2z + 1)\,dz$.**

*Écrire le couple (partie réelle ; partie imaginaire).*`,
      answer: '(7;-1)', placeholder: '(… ; …)',
      hint1: r`Le chemin n'est pas précisé : le résultat n'en dépend pas. Pourquoi ?`,
      hint2: r`$F(z) = z^2 + z$ est une primitive sur $\mathbb{C}$ : calcule $F(2) - F(i)$.`,
      solution: r`$F(z) = z^2 + z$ est entière et $F'(z) = 2z + 1$. L'intégrale ne dépend donc que des extrémités :
$$\int_\gamma (2z + 1)\,dz = F(2) - F(i).$$

$F(2) = 4 + 2 = 6$ et $F(i) = -1 + i$. L'intégrale vaut $6 - (-1 + i) = 7 - i$.`
    },
    {
      id: 'L3-HOL-4', tier: 1, type: 'exact',
      title: 'Indice d\'un cercle parcouru deux fois', skill: 'Déterminer un indice',
      statement: r`Soit $\gamma(t) = 2 + 3e^{2it}$ pour $t \in [0 ; 2\pi]$. **Donner $\operatorname{Ind}_\gamma(0)$ et $\operatorname{Ind}_\gamma(6)$.**

*Écrire le couple, dans cet ordre.*`,
      answer: '(2;0)', placeholder: '(… ; …)',
      hint1: r`Quels sont le centre et le rayon du cercle ? Combien de tours fait $\gamma$ ?`,
      hint2: r`Compare la distance de chaque point au centre $2$ avec le rayon $3$.`,
      solution: r`$\gamma$ parcourt le cercle de centre $2$ et de rayon $3$. Quand $t$ va de $0$ à $2\pi$, l'angle $2t$ va de $0$ à $4\pi$ : le cercle est parcouru **deux fois**, dans le sens direct.

• $|0 - 2| = 2 < 3$ : $0$ est à l'intérieur, et $\operatorname{Ind}_\gamma(0) = 2$.
• $|6 - 2| = 4 > 3$ : $6$ est à l'extérieur, et $\operatorname{Ind}_\gamma(6) = 0$.`
    },
    // ------------------------------------------------------------------ palier 2
    {
      id: 'L3-HOL-5', tier: 2, type: 'exact',
      title: 'Dérivable sur une droite seulement', skill: 'Appliquer les conditions de Cauchy-Riemann',
      statement: r`Soit $f(x + iy) = (x^2 + y) + i(y^2 - x)$, avec $x$ et $y$ réels. On admet que $f$ est différentiable en tout point.

1. Montrer que $f$ est dérivable au sens complexe exactement aux points d'une droite.
2. **Calculer $f'(3 + 3i)$.**

*Écrire le couple (partie réelle ; partie imaginaire) de $f'(3 + 3i)$.*`,
      answer: '(6;-1)', placeholder: '(… ; …)',
      hint1: r`Calcule les quatre dérivées partielles de $P = x^2 + y$ et de $Q = y^2 - x$.`,
      hint2: r`Quand les conditions sont vérifiées, $f' = \frac{\partial P}{\partial x} + i\frac{\partial Q}{\partial x}$.`,
      solution: r`**1.** Avec $P = x^2 + y$ et $Q = y^2 - x$ :
$$\begin{aligned} \frac{\partial P}{\partial x} &= 2x, & \frac{\partial Q}{\partial y} &= 2y, \\ \frac{\partial P}{\partial y} &= 1, & \frac{\partial Q}{\partial x} &= -1. \end{aligned}$$
La condition $\frac{\partial P}{\partial y} = -\frac{\partial Q}{\partial x}$ est toujours vraie. L'autre s'écrit $2x = 2y$. Donc $f$ est dérivable exactement aux points de la droite $y = x$.

**2.** $3 + 3i$ est sur cette droite, et $f'(3 + 3i) = 2 \times 3 + i \times (-1) = 6 - i$.

**À noter.** Cette droite ne contient aucun disque : $f$ n'est holomorphe sur aucun ouvert.`
    },
    {
      id: 'L3-HOL-6', tier: 2, type: 'exact',
      title: 'Formule de Cauchy avec un point à l\'extérieur', skill: 'Utiliser la formule de Cauchy',
      statement: r`On note $C(0, 3)$ le cercle de centre $0$ et de rayon $3$, parcouru une fois dans le sens direct. On écrit
$$\int_{C(0, 3)} \frac{z^2 + z}{(z - 1)(z - 4)}\,dz = 2i\pi k.$$
**Calculer $k$.**

*Entier, décimal exact ou fraction irréductible.*`,
      answer: '-2/3', placeholder: 'Ex. : 5/4',
      hint1: r`Lequel des points $1$ et $4$ est à l'intérieur du cercle ?`,
      hint2: r`Pose $f(z) = \frac{z^2 + z}{z - 4}$, holomorphe sur $D(0, 4)$, et reconnais $\frac{f(z)}{z - 1}$.`,
      solution: r`$1$ est dans le disque de rayon $3$, mais pas $4$. On pose $f(z) = \dfrac{z^2 + z}{z - 4}$ : cette fonction est holomorphe sur $D(0, 4)$, qui contient $\overline{D}(0, 3)$.

La formule de Cauchy en $1$ donne $\displaystyle\int_{C(0, 3)} \frac{f(z)}{z - 1}\,dz = 2i\pi f(1)$, avec $f(1) = \dfrac{1 + 1}{1 - 4} = -\dfrac{2}{3}$.

Donc $k = -\dfrac{2}{3}$.`
    },
    {
      id: 'L3-HOL-7', tier: 2, type: 'exact',
      title: 'Formule de Cauchy pour une dérivée', skill: 'Utiliser la formule de Cauchy pour les dérivées',
      statement: r`On écrit $\displaystyle\int_{C(0, 1)} \frac{\sin(2z)}{z^4}\,dz = 2i\pi k$. **Calculer $k$.**

*Entier, décimal exact ou fraction irréductible.*`,
      answer: '-4/3', placeholder: 'Ex. : 5/4',
      hint1: r`Quel est l'ordre de dérivation associé à $z^4 = (z - 0)^{n+1}$ ?`,
      hint2: r`$k = \frac{f^{(3)}(0)}{3!}$ : c'est aussi le coefficient de $z^3$ dans le développement de $\sin(2z)$.`,
      solution: r`Avec $f(z) = \sin(2z)$ et $n + 1 = 4$, la formule donne $k = \dfrac{f^{(3)}(0)}{3!}$, c'est-à-dire le coefficient de $z^3$ dans le développement de $f$ en $0$.

Or $\sin(2z) = 2z - \dfrac{(2z)^3}{6} + \cdots = 2z - \dfrac{4}{3}z^3 + \cdots$. Donc $k = -\dfrac{4}{3}$.`
    },
    {
      id: 'L3-HOL-8', tier: 2, type: 'exact',
      title: 'Maximum du module sur un disque', skill: 'Utiliser le principe du maximum',
      statement: r`Soit $f(z) = z^2 - 3z$. **Quel est le maximum de $|f|$ sur le disque fermé $\overline{D}(0, 2)$ ?**`,
      answer: '10', placeholder: 'Un nombre',
      hint1: r`D'après le principe du maximum, il suffit d'étudier $|f|$ sur le cercle de rayon $2$.`,
      hint2: r`Sur ce cercle, $|f(z)| = |z| \times |z - 3| = 2|z - 3|$. Quel point du cercle est le plus éloigné de $3$ ?`,
      solution: r`$f$ est holomorphe et l'ouvert $D(0, 2)$ est connexe et borné : le maximum de $|f|$ est atteint sur le cercle $|z| = 2$.

Sur ce cercle, $|f(z)| = |z|\,|z - 3| = 2|z - 3|$. L'inégalité triangulaire donne $|z - 3| \le 2 + 3 = 5$, avec égalité pour $z = -2$.

Le maximum vaut $2 \times 5 = 10$. Contrôle : $f(-2) = 4 + 6 = 10$.`
    },
    // ------------------------------------------------------------------ palier 3
    {
      id: 'L3-HOL-9', tier: 3, type: 'exact',
      title: 'Deux coefficients de Laurent dans une couronne', skill: 'Développer en série de Laurent',
      statement: r`Soit $f(z) = \dfrac{z}{(z - 1)(z - 3)}$ et $\sum\limits_{n \in \mathbb{Z}} a_nz^n$ son développement de Laurent sur la couronne $1 < |z| < 3$. **Calculer $a_{-2}$ et $a_1$.**

*Écrire le couple $(a_{-2} ; a_1)$.*`,
      answer: '(-1/2;-1/6)', placeholder: '(a₋₂ ; a₁)',
      hint1: r`Commence par décomposer $f$ en éléments simples.`,
      hint2: r`$f(z) = -\frac{1}{2} \times \frac{1}{z - 1} + \frac{3}{2} \times \frac{1}{z - 3}$. Le premier terme se développe en puissances de $\frac{1}{z}$, le second en puissances de $\frac{z}{3}$.`,
      solution: r`**Éléments simples.** $f(z) = \dfrac{\alpha}{z - 1} + \dfrac{\beta}{z - 3}$ avec $\alpha = \dfrac{1}{1 - 3} = -\dfrac{1}{2}$ et $\beta = \dfrac{3}{3 - 1} = \dfrac{3}{2}$.

**Puissances négatives.** Comme $|z| > 1$ : $\dfrac{1}{z - 1} = \displaystyle\sum_{n \ge 1} \frac{1}{z^n}$. Donc $a_{-2} = -\dfrac{1}{2}$.

**Puissances positives.** Comme $|z| < 3$ : $\dfrac{1}{z - 3} = -\dfrac{1}{3}\displaystyle\sum_{n \ge 0} \frac{z^n}{3^n}$. Donc $a_1 = \dfrac{3}{2} \times \left(-\dfrac{1}{9}\right) = -\dfrac{1}{6}$.`
    },
    {
      id: 'L3-HOL-10', tier: 3, type: 'mcq',
      title: 'Choisir le bon argument', skill: 'Vérifier les hypothèses d\'un théorème',
      statement: r`On sait que $\displaystyle\int_{C(0, 1)} \frac{dz}{z^2} = 0$. **Quel argument le démontre correctement ?**`,
      options: [
        r`$\frac{1}{z^2}$ a une primitive sur $\mathbb{C}^*$, et $C(0, 1)$ est un lacet de $\mathbb{C}^*$.`,
        r`$\frac{1}{z^2}$ est holomorphe sur $\mathbb{C}^*$ : on applique le théorème de Cauchy.`,
        r`$\frac{1}{z^2}$ est bornée sur le cercle, donc son intégrale est nulle.`,
        r`$0$ est une singularité effaçable de $\frac{1}{z^2}$.`
      ],
      correctIndex: 0, answer: r`$\frac{1}{z^2}$ a une primitive sur $\mathbb{C}^*$, et $C(0, 1)$ est un lacet de $\mathbb{C}^*$.`,
      hint1: r`Les mêmes arguments s'appliquent-ils à $\frac{1}{z}$, dont l'intégrale n'est pas nulle ?`,
      hint2: r`Le théorème de Cauchy demande un ouvert étoilé. $\mathbb{C}^*$ l'est-il ?`,
      explanations: [
        r`La fonction $-\frac{1}{z}$ est une primitive sur $\mathbb{C}^*$.`,
        r`$\mathbb{C}^*$ n'est pas étoilé. Le même argument donnerait $0$ pour $\frac{1}{z}$, ce qui est faux.`,
        r`Être bornée sur le cercle donne une majoration, pas la nullité : $\frac{1}{z}$ est aussi bornée sur le cercle.`,
        r`$\left|\frac{1}{z^2}\right| \to +\infty$ en $0$ : c'est un pôle double.`
      ],
      solution: r`$-\dfrac{1}{z}$ est holomorphe sur $\mathbb{C}^*$ et a pour dérivée $\dfrac{1}{z^2}$. L'intégrale d'une fonction qui a une primitive est nulle sur tout lacet.

Le théorème de Cauchy ne s'applique pas, car $\mathbb{C}^*$ n'est pas étoilé. On peut aussi conclure avec les résidus : celui de $\dfrac{1}{z^2}$ en $0$ est nul, car son développement n'a pas de terme en $\dfrac{1}{z}$.`
    },
    {
      id: 'L3-HOL-11', tier: 3, type: 'exact',
      title: 'Intégrale d\'une fraction rationnelle', skill: 'Calculer une intégrale réelle avec les résidus',
      statement: r`**Calculer $I = \displaystyle\int_{-\infty}^{+\infty} \frac{x^2}{(x^2 + 1)(x^2 + 9)}\,dx$.**

*Donner la valeur exacte.*`,
      answer: 'π/4', placeholder: 'Ex. : 2π/3',
      hint1: r`Vérifie d'abord la condition sur les degrés, puis cherche les pôles du demi-plan supérieur.`,
      hint2: r`Les résidus en $i$ et $3i$ sont $\frac{i^2}{2i(i^2 + 9)}$ et $\frac{(3i)^2}{((3i)^2 + 1) \times 6i}$.`,
      solution: r`Il n'y a pas de pôle réel, et $4 \ge 2 + 2$ : le théorème s'applique. Dans le demi-plan supérieur, les pôles sont $i$ et $3i$, simples.

• En $i$ : $\dfrac{-1}{2i \times 8} = -\dfrac{1}{16i}$.
• En $3i$ : $\dfrac{-9}{-8 \times 6i} = \dfrac{3}{16i}$.

$I = 2i\pi\left(-\dfrac{1}{16i} + \dfrac{3}{16i}\right) = 2\pi \times \dfrac{2}{16} = \dfrac{\pi}{4}$.`
    },
    {
      id: 'L3-HOL-12', tier: 3, type: 'exact',
      title: 'Intégrale d\'une fonction de cosinus', skill: 'Ramener une intégrale au cercle unité',
      statement: r`**Calculer $I = \displaystyle\int_0^{2\pi} \frac{d\theta}{13 + 5\cos\theta}$.**

*Donner la valeur exacte.*`,
      answer: 'π/6', placeholder: 'Ex. : 2π/3',
      hint1: r`Pose $z = e^{i\theta}$ pour obtenir une intégrale sur le cercle unité.`,
      hint2: r`Tu dois trouver $I = \int_{C(0, 1)} \frac{2\,dz}{i(5z^2 + 26z + 5)}$. Les racines du trinôme sont $-5$ et $-\frac{1}{5}$.`,
      solution: r`Avec $z = e^{i\theta}$, $\cos\theta = \dfrac{1}{2}\left(z + \dfrac{1}{z}\right)$ et $d\theta = \dfrac{dz}{iz}$ :
$$I = \int_{C(0, 1)} \frac{2\,dz}{i(5z^2 + 26z + 5)}.$$

Le discriminant est $26^2 - 4 \times 25 = 576 = 24^2$ : les racines sont $-5$ et $-\dfrac{1}{5}$. Seule $-\dfrac{1}{5}$ est dans le disque unité.

Le résidu y vaut $\dfrac{2}{i\left(10 \times \left(-\frac{1}{5}\right) + 26\right)} = \dfrac{2}{24i} = \dfrac{1}{12i}$. Donc $I = \dfrac{2i\pi}{12i} = \dfrac{\pi}{6}$.`
    },
    {
      id: 'L3-HOL-13', tier: 3, type: 'exact',
      title: 'Reconnaître une fonction par ses valeurs en 1/n', skill: 'Utiliser le prolongement analytique',
      statement: r`Soit $f$ une fonction holomorphe sur $D(0, 3)$ telle que $f\left(\dfrac{1}{n}\right) = \dfrac{2n + 1}{3n - 1}$ pour tout entier $n \ge 1$. **Calculer $f(i)$.**

*Écrire le couple (partie réelle ; partie imaginaire).*`,
      answer: '(1/2;1/2)', placeholder: '(… ; …)',
      hint1: r`Écris $\frac{2n + 1}{3n - 1}$ en fonction de $\frac{1}{n}$.`,
      hint2: r`On divise en haut et en bas par $n$ : $f(z) = \frac{2 + z}{3 - z}$ pour $z = \frac{1}{n}$. Pourquoi est-ce vrai partout ?`,
      solution: r`En divisant par $n$ : $f\left(\dfrac{1}{n}\right) = \dfrac{2 + \frac{1}{n}}{3 - \frac{1}{n}}$. Les fonctions $f$ et $g(z) = \dfrac{2 + z}{3 - z}$ sont holomorphes sur $D(0, 3)$, qui est connexe. Elles sont égales aux points $\dfrac{1}{n}$, qui s'accumulent en $0 \in D(0, 3)$.

D'après le principe du prolongement analytique, $f = g$ sur $D(0, 3)$. Donc
$$f(i) = \frac{2 + i}{3 - i} = \frac{(2 + i)(3 + i)}{10} = \frac{1}{2} + \frac{i}{2}.$$`
    },
    // ------------------------------------------------------------------ palier 4
    {
      id: 'L3-HOL-14', tier: 4, type: 'exact',
      title: 'Cosinus et lemme de Jordan', skill: 'Calculer une intégrale avec cos(λx)',
      statement: r`Soit $I = \displaystyle\int_{-\infty}^{+\infty} \frac{\cos(\pi x)}{x^2 - 2x + 5}\,dx$. On écrit $I = k\pi e^{-2\pi}$. **Calculer $k$.**

*Entier, décimal exact ou fraction irréductible.*`,
      answer: '-1/2', placeholder: 'Ex. : 3/4',
      hint1: r`Remplace $\cos(\pi x)$ par une exponentielle complexe, puis cherche les pôles.`,
      hint2: r`Le pôle utile est $1 + 2i$, et $e^{i\pi(1 + 2i)} = e^{i\pi}e^{-2\pi}$.`,
      solution: r`$I$ est la partie réelle de $\displaystyle\int_{-\infty}^{+\infty} g(x)\,dx$, avec $g(z) = \dfrac{e^{i\pi z}}{z^2 - 2z + 5}$.

**Pôles.** $z^2 - 2z + 5 = (z - 1)^2 + 4$ s'annule en $1 \pm 2i$. Seul $a = 1 + 2i$ est dans le demi-plan supérieur.

**Résidu.** $\operatorname{Res}(g, a) = \dfrac{e^{i\pi(1 + 2i)}}{2a - 2} = \dfrac{e^{i\pi}e^{-2\pi}}{4i} = -\dfrac{e^{-2\pi}}{4i}$.

**Arc.** $\dfrac{1}{z^2 - 2z + 5} \to 0$ à l'infini et $\pi > 0$ : par le lemme de Jordan, l'intégrale sur le demi-cercle tend vers $0$.

**Conclusion.** $\displaystyle\int_{-\infty}^{+\infty} g(x)\,dx = 2i\pi \times \left(-\frac{e^{-2\pi}}{4i}\right) = -\frac{\pi}{2}e^{-2\pi}$, qui est réel. Donc $k = -\dfrac{1}{2}$.`
    },
    {
      id: 'L3-HOL-15', tier: 4, type: 'exact',
      title: 'Un secteur angulaire comme contour', skill: 'Choisir un contour',
      statement: r`**Calculer $I = \displaystyle\int_0^{+\infty} \frac{dx}{1 + x^6}$** en intégrant $f(z) = \dfrac{1}{1 + z^6}$ sur le bord du secteur de sommet $0$, d'angle $\dfrac{\pi}{3}$ et de rayon $R$.

*Donner la valeur exacte.*`,
      answer: 'π/3', placeholder: 'Ex. : 3π/5',
      hint1: r`Sur le bord oblique, $z = e^{i\pi/3}x$. Que vaut $z^6$ ?`,
      hint2: r`Le contour donne $(1 - e^{i\pi/3})I = 2i\pi\operatorname{Res}(f, a)$ avec $a = e^{i\pi/6}$, et $\operatorname{Res}(f, a) = -\frac{a}{6}$.`,
      solution: r`**Pôle.** Les racines de $z^6 = -1$ ont pour arguments $\dfrac{\pi}{6} + \dfrac{k\pi}{3}$. Une seule est dans le secteur : $a = e^{i\pi/6}$. Comme $a^6 = -1$, $\operatorname{Res}(f, a) = \dfrac{1}{6a^5} = \dfrac{a}{6a^6} = -\dfrac{a}{6}$.

**Bords.** Sur l'axe réel, on obtient $\displaystyle\int_0^R \frac{dx}{1 + x^6}$. Sur le bord oblique, $z = e^{i\pi/3}x$ et $z^6 = x^6$, parcouru de $R$ à $0$ : on obtient $-e^{i\pi/3}\displaystyle\int_0^R \frac{dx}{1 + x^6}$.

**Arc.** Sa longueur est $\dfrac{\pi R}{3}$, et $|1 + z^6| \ge R^6 - 1$ pour $R > 1$. L'intégrale y est donc majorée par $\dfrac{\pi R}{3(R^6 - 1)}$, qui tend vers $0$.

**Conclusion.** À la limite, $(1 - e^{i\pi/3})I = -\dfrac{2i\pi}{6}e^{i\pi/6}$. On factorise par l'angle moitié : $1 - e^{i\pi/3} = -2i\sin\left(\dfrac{\pi}{6}\right)e^{i\pi/6} = -ie^{i\pi/6}$. Donc
$$I = \frac{2i\pi}{6i} = \frac{\pi}{3}.$$`
    },
    {
      id: 'L3-HOL-16', tier: 4, type: 'exact',
      title: 'Une croissance contrôlée impose un polynôme', skill: 'Utiliser les inégalités de Cauchy',
      statement: r`Soit $f$ une fonction entière telle que $|f(z)| \le 3 + |z|^{3/2}$ pour tout $z \in \mathbb{C}$. On sait de plus que $f(0) = 2$ et $f(1) = 2 + i$. **Calculer $f(1 + i)$.**

*Écrire le couple (partie réelle ; partie imaginaire).*`,
      answer: '(1;1)', placeholder: '(… ; …)',
      hint1: r`Majore le coefficient $a_n$ du développement de $f$ en $0$ avec les inégalités de Cauchy sur le cercle de rayon $r$.`,
      hint2: r`$|a_n| \le \frac{3 + r^{3/2}}{r^n}$. Pour quels $n$ ce majorant tend-il vers $0$ quand $r \to +\infty$ ?`,
      solution: r`On écrit $f(z) = \displaystyle\sum_{n \ge 0} a_nz^n$ pour tout $z \in \mathbb{C}$. Les inégalités de Cauchy sur le cercle de rayon $r$ donnent
$$|a_n| \le \frac{3 + r^{3/2}}{r^n}.$$

Pour $n \ge 2$, le membre de droite tend vers $0$ quand $r \to +\infty$ : $a_n = 0$. Donc $f(z) = a_0 + a_1z$.

$f(0) = 2$ donne $a_0 = 2$, puis $f(1) = 2 + i$ donne $a_1 = i$. Ainsi $f(z) = 2 + iz$, et
$$f(1 + i) = 2 + i(1 + i) = 2 + i - 1 = 1 + i.$$

**Contrôle.** Cette fonction vérifie bien l'hypothèse : $|2 + iz| \le 2 + |z| \le 3 + |z|^{3/2}$, car $|z| \le 1$ ou $|z| \le |z|^{3/2}$.`
    },
    {
      id: 'L3-HOL-17', tier: 4, type: 'exact',
      title: 'Un paramètre pour qu\'une primitive existe', skill: 'Relier résidu et primitive',
      statement: r`Soit $a \in \mathbb{C}$ et $f(z) = \dfrac{(z + a)e^z}{(z - 1)^2}$, holomorphe sur $\Omega = \mathbb{C} \setminus \{1\}$. **Pour quelle valeur de $a$ la fonction $f$ a-t-elle une primitive sur $\Omega$ ?**`,
      answer: '-2', placeholder: 'Un nombre',
      hint1: r`Si $f$ a une primitive, que vaut son intégrale sur un cercle de centre $1$ ?`,
      hint2: r`Il faut que le résidu en $1$ soit nul. C'est un pôle double : dérive $(z + a)e^z$.`,
      solution: r`**Condition nécessaire.** Si $f$ a une primitive sur $\Omega$, son intégrale sur $C(1, 1)$ est nulle, donc $\operatorname{Res}(f, 1) = 0$. On pose $g(z) = (z + a)e^z$ : le résidu est $g'(1)$. Or $g'(z) = (z + a + 1)e^z$, donc $\operatorname{Res}(f, 1) = (a + 2)e$. Il faut $a = -2$.

**Condition suffisante.** Pour $a = -2$, la dérivée de $\dfrac{e^z}{z - 1}$ est $\dfrac{(z - 1)e^z - e^z}{(z - 1)^2} = \dfrac{(z - 2)e^z}{(z - 1)^2} = f(z)$. On a trouvé une primitive.`
    }
  ];

  window.MATHS_WORKSHEETS['L3-HOL'] = [
    {
      id: 'L3-HOL-fiche_td',
      title: 'Feuille de TD L3 : Des conditions de Cauchy-Riemann aux résidus',
      filename: 'TD_L3_Fonctions_holomorphes.md',
      statement: r`## Travaux Dirigés L3 : Fonctions holomorphes

$C(a, r)$ désigne le cercle de centre $a$ et de rayon $r$, parcouru une fois dans le sens direct.

### Exercice 1 : Partie réelle donnée (4 points)
1. Montrer que $P(x, y) = x^3 - 3xy^2 + 2y$ est la partie réelle d'une fonction entière, et déterminer toutes ces fonctions.
2. Montrer que $P(x, y) = x^2 + y^2$ n'est la partie réelle d'aucune fonction holomorphe sur un ouvert non vide.

### Exercice 2 : Un même cercle, plusieurs méthodes (5 points)
Calculer les intégrales suivantes. Préciser à chaque fois le théorème utilisé.
1. $\displaystyle\int_{C(0, 1)} \frac{e^z}{z - 3}\,dz$
2. $\displaystyle\int_{C(0, 2)} \frac{z^2}{z - i}\,dz$
3. $\displaystyle\int_{C(0, 2)} \frac{e^{3z}}{(z - 1)^3}\,dz$
4. $\displaystyle\int_{C(0, 1)} \overline{z}\,dz$

### Exercice 3 : Singularités (5 points)
Déterminer la nature de la singularité $0$ et le résidu en $0$ des fonctions suivantes.
1. $f(z) = \dfrac{\sin z - z}{z^3}$
2. $g(z) = \dfrac{1}{z^2(1 - z)}$
3. $h(z) = z\,e^{-1/z}$

### Exercice 4 : Une intégrale réelle (6 points)
Soit $f(z) = \dfrac{z^2}{(z^2 + 4)^2}$.
1. Justifier la convergence de $I = \displaystyle\int_{-\infty}^{+\infty} \frac{x^2}{(x^2 + 4)^2}\,dx$.
2. Calculer le résidu de $f$ en $2i$.
3. En déduire $I$, en justifiant le passage à la limite sur le demi-cercle.`,
      solution: r`### Correction de l'exercice 1
**1.** On cherche $Q$ avec $\dfrac{\partial Q}{\partial y} = \dfrac{\partial P}{\partial x} = 3x^2 - 3y^2$ et $\dfrac{\partial Q}{\partial x} = -\dfrac{\partial P}{\partial y} = 6xy - 2$.

La première égalité donne $Q = 3x^2y - y^3 + \varphi(x)$. La seconde donne $6xy + \varphi'(x) = 6xy - 2$, donc $\varphi(x) = -2x + c$ avec $c \in \mathbb{R}$.

$P + iQ = (x^3 - 3xy^2) + i(3x^2y - y^3) + 2y - 2ix + ic$. On reconnaît $z^3$, et $-2iz = 2y - 2ix$. Les solutions sont $f(z) = z^3 - 2iz + ic$, avec $c \in \mathbb{R}$. Ce sont des polynômes en $z$ : elles sont entières.

**2.** Il faudrait $\dfrac{\partial Q}{\partial y} = 2x$ et $\dfrac{\partial Q}{\partial x} = -2y$. Une fonction holomorphe est indéfiniment dérivable, donc $Q$ serait de classe $\mathcal{C}^2$, et ses dérivées croisées seraient égales (théorème de Schwarz). Or $\dfrac{\partial}{\partial x}(2x) = 2$ et $\dfrac{\partial}{\partial y}(-2y) = -2$. C'est impossible.

### Correction de l'exercice 2
**1.** $\dfrac{e^z}{z - 3}$ est holomorphe sur le disque $D(0, 3)$, qui est étoilé et contient le cercle. D'après le théorème de Cauchy, l'intégrale est nulle.

**2.** $i$ est dans $D(0, 2)$. La formule de Cauchy avec $f(z) = z^2$ donne $2i\pi f(i) = -2i\pi$.

**3.** $1$ est dans $D(0, 2)$ et l'exposant est $3 = n + 1$, donc $n = 2$. Avec $f(z) = e^{3z}$, $f''(1) = 9e^3$. L'intégrale vaut $2i\pi \times \dfrac{9e^3}{2!} = 9i\pi e^3$.

**4.** $\overline{z}$ n'est pas holomorphe : aucun des théorèmes précédents ne s'applique directement. On paramètre : $z = e^{it}$, $\overline{z} = e^{-it}$ et $dz = ie^{it}\,dt$. L'intégrale vaut $\displaystyle\int_0^{2\pi} i\,dt = 2i\pi$. On peut aussi remarquer que $\overline{z} = \dfrac{1}{z}$ sur le cercle unité.

### Correction de l'exercice 3
**1.** $\sin z - z = -\dfrac{z^3}{6} + \dfrac{z^5}{120} - \cdots$, donc $f(z) = -\dfrac{1}{6} + \dfrac{z^2}{120} - \cdots$. La singularité est effaçable et le résidu est nul.

**2.** $\dfrac{1}{1 - z}$ est holomorphe en $0$ et y vaut $1 \neq 0$ : $0$ est un pôle d'ordre $2$. De plus $g(z) = \dfrac{1}{z^2}(1 + z + z^2 + \cdots)$, donc $\operatorname{Res}(g, 0) = 1$.

**3.** $h(z) = z\displaystyle\sum_{n \ge 0} \frac{(-1)^n}{n!\,z^n} = z - 1 + \frac{1}{2z} - \frac{1}{6z^2} + \cdots$. Il y a une infinité de puissances négatives : la singularité est essentielle. Le résidu est $\dfrac{1}{2}$.

### Correction de l'exercice 4
**1.** La fonction est continue sur $\mathbb{R}$ et équivalente à $\dfrac{1}{x^2}$ en $\pm\infty$ : l'intégrale converge.

**2.** $z^2 + 4 = (z - 2i)(z + 2i)$, donc $2i$ est un pôle double. On pose $g(z) = (z - 2i)^2f(z) = \dfrac{z^2}{(z + 2i)^2}$. Alors
$$g'(z) = \frac{2z(z + 2i) - 2z^2}{(z + 2i)^3} = \frac{4iz}{(z + 2i)^3}.$$
$g'(2i) = \dfrac{4i \times 2i}{(4i)^3} = \dfrac{-8}{-64i} = \dfrac{1}{8i}$. C'est le résidu cherché.

**3.** Soit $R > 2$. On intègre $f$ sur le segment $[-R, R]$ puis sur le demi-cercle supérieur $C_R$. Le seul pôle à l'intérieur est $2i$ :
$$\int_{-R}^R f(x)\,dx + \int_{C_R} f(z)\,dz = \frac{2i\pi}{8i} = \frac{\pi}{4}.$$
Sur $C_R$, $|z^2 + 4| \ge R^2 - 4$, donc $\left|\displaystyle\int_{C_R} f\right| \le \pi R \times \frac{R^2}{(R^2 - 4)^2}$, qui tend vers $0$. En faisant tendre $R$ vers $+\infty$ : $I = \dfrac{\pi}{4}$.`
    }
  ];

  window.MATHS_DS_BANK['L3-HOL'] = [
    {
      id: 'L3-HOL-ds-01', title: 'Trois fonctions face aux conditions de Cauchy-Riemann', difficulty: 1, points: 5,
      statement: r`On écrit $z = x + iy$ avec $x$ et $y$ réels.

1. Énoncer les conditions de Cauchy-Riemann pour $f = P + iQ$, avec toutes les hypothèses nécessaires.
2. Soit $f(z) = (x^2 - y^2 - 2xy) + i(x^2 - y^2 + 2xy)$. Montrer que $f$ est entière, et l'exprimer en fonction de $z$ seulement.
3. Soit $g(z) = e^{-y}(\cos x + i\sin x)$. Mêmes questions.
4. Soit $h(z) = z|z|^2$. En quels points $h$ est-elle dérivable au sens complexe ? Est-elle holomorphe sur un ouvert non vide ?`,
      solution: r`**1.** $f$ est dérivable au sens complexe en $z_0$ si et seulement si $P$ et $Q$ sont **différentiables** en ce point et si $\frac{\partial P}{\partial x} = \frac{\partial Q}{\partial y}$ et $\frac{\partial P}{\partial y} = -\frac{\partial Q}{\partial x}$ en ce point.

**2.** $P$ et $Q$ sont des polynômes en $x$ et $y$, donc différentiables. On calcule :

• $\frac{\partial P}{\partial x} = 2x - 2y$ et $\frac{\partial Q}{\partial y} = -2y + 2x$ : ces deux dérivées sont égales ;
• $\frac{\partial P}{\partial y} = -2y - 2x$ et $\frac{\partial Q}{\partial x} = 2x + 2y$ : elles sont opposées.

$f$ est donc entière. Avec $z^2 = x^2 - y^2 + 2ixy$ et $iz^2 = -2xy + i(x^2 - y^2)$, on reconnaît $f(z) = (1 + i)z^2$.

**3.** $P = e^{-y}\cos x$ et $Q = e^{-y}\sin x$ sont de classe $\mathcal{C}^1$, donc différentiables.

• $\frac{\partial P}{\partial x} = -e^{-y}\sin x = \frac{\partial Q}{\partial y}$ ;
• $\frac{\partial P}{\partial y} = -e^{-y}\cos x = -\frac{\partial Q}{\partial x}$.

$g$ est entière. De plus $g(z) = e^{-y}e^{ix} = e^{i(x + iy)} = e^{iz}$.

**4.** $P = x(x^2 + y^2) = x^3 + xy^2$ et $Q = y(x^2 + y^2) = x^2y + y^3$ sont différentiables. Les dérivées partielles sont
$$\begin{aligned} \frac{\partial P}{\partial x} &= 3x^2 + y^2, & \frac{\partial Q}{\partial y} &= x^2 + 3y^2, \\ \frac{\partial P}{\partial y} &= 2xy, & \frac{\partial Q}{\partial x} &= 2xy. \end{aligned}$$
La première condition s'écrit $3x^2 + y^2 = x^2 + 3y^2$, c'est-à-dire $x^2 = y^2$. La seconde s'écrit $2xy = -2xy$, c'est-à-dire $xy = 0$. Ensemble, elles donnent $x = y = 0$.

$h$ est donc dérivable seulement en $0$, avec $h'(0) = 0$. Un ouvert non vide contient toujours d'autres points que $0$ : $h$ n'est holomorphe sur aucun ouvert non vide.`
    },
    {
      id: 'L3-HOL-ds-02', title: 'Équations avec exponentielle et cosinus, domaine d\'un logarithme', difficulty: 1, points: 6,
      statement: r`$\operatorname{Log}$ désigne la détermination principale du logarithme.

1. Résoudre dans $\mathbb{C}$ l'équation $e^z = 1 - i\sqrt{3}$.
2. Calculer $\operatorname{Log}(1 - i\sqrt{3})$, puis $\operatorname{Log}\left((1 - i\sqrt{3})^4\right)$. Comparer ce dernier nombre à $4\operatorname{Log}(1 - i\sqrt{3})$.
3. Résoudre dans $\mathbb{C}$ l'équation $\cos z = 2$.
4. Déterminer le plus grand ouvert sur lequel la formule $z \mapsto \operatorname{Log}(1 + z^2)$ définit une fonction holomorphe, et calculer sa dérivée.`,
      solution: r`**1.** $1 - i\sqrt{3} = 2e^{-i\pi/3}$. En écrivant $z = x + iy$, l'équation devient $e^xe^{iy} = 2e^{-i\pi/3}$. On identifie les modules et les arguments : $x = \ln 2$ et $y = -\frac{\pi}{3} + 2k\pi$. Les solutions sont $z = \ln 2 - \frac{i\pi}{3} + 2ik\pi$, avec $k \in \mathbb{Z}$.

**2.** $-\frac{\pi}{3} \in {]-\pi ; \pi[}$, donc $\operatorname{Log}(1 - i\sqrt{3}) = \ln 2 - \frac{i\pi}{3}$.

$(1 - i\sqrt{3})^4 = 16e^{-4i\pi/3} = 16e^{2i\pi/3}$, car il faut un argument dans $]-\pi ; \pi[$. Donc $\operatorname{Log}\left((1 - i\sqrt{3})^4\right) = 4\ln 2 + \frac{2i\pi}{3}$.

Or $4\operatorname{Log}(1 - i\sqrt{3}) = 4\ln 2 - \frac{4i\pi}{3}$. Les deux nombres diffèrent de $2i\pi$ : la formule $\operatorname{Log}(z^n) = n\operatorname{Log}(z)$ n'est pas toujours vraie.

**3.** On pose $w = e^{iz}$, non nul. Alors $\cos z = \frac{1}{2}\left(w + \frac{1}{w}\right)$, et l'équation équivaut à $w^2 - 4w + 1 = 0$. Les racines sont $w = 2 + \sqrt{3}$ et $w = 2 - \sqrt{3} = \frac{1}{2 + \sqrt{3}}$.

Ces deux nombres sont strictement positifs, de logarithmes $\ln(2 + \sqrt{3})$ et $-\ln(2 + \sqrt{3})$. Donc $iz = \pm\ln(2 + \sqrt{3}) + 2ik\pi$. En multipliant par $-i$ :
$$z = 2k\pi \pm i\ln(2 + \sqrt{3}), \quad k \in \mathbb{Z}.$$
Il n'y a aucune solution réelle, ce qui est rassurant.

**4.** La fonction $z \mapsto 1 + z^2$ est entière, et $\operatorname{Log}$ est holomorphe sur $\mathbb{C} \setminus \mathbb{R}_-$. La composée est définie et holomorphe là où $1 + z^2 \notin \mathbb{R}_-$.

Or $1 + z^2 \in \mathbb{R}_-$ équivaut à $z^2 \in {]-\infty ; -1]}$, c'est-à-dire $z = iy$ avec $y$ réel et $|y| \ge 1$. L'ouvert cherché est donc
$$\Omega = \mathbb{C} \setminus \{iy \mid y \in \mathbb{R},\ |y| \ge 1\}.$$
Sur $\Omega$, la dérivée d'une composée donne $\dfrac{2z}{1 + z^2}$.`
    },
    {
      id: 'L3-HOL-ds-03', title: 'Intégrer la conjugaison : une formule d\'aire', difficulty: 2, points: 6,
      statement: r`1. Calculer $\displaystyle\int_\gamma \overline{z}\,dz$ quand $\gamma$ est le cercle de centre $a \in \mathbb{C}$ et de rayon $r$, parcouru une fois dans le sens direct. Comparer avec l'aire du disque.
2. Soit $\gamma$ le bord du triangle de sommets $0$, $1$ et $i$, parcouru dans cet ordre. Paramétrer les trois côtés et calculer $\displaystyle\int_\gamma \overline{z}\,dz$. Comparer avec l'aire du triangle.
3. Déduire de la question 1 que $z \mapsto \overline{z}$ n'a de primitive sur aucun disque ouvert de $\mathbb{C}$.
4. Sans calculer l'intégrale, montrer que $\left|\displaystyle\int_{C(0, 2)} \frac{dz}{z^2 + 1}\right| \le \frac{4\pi}{3}$. Calculer ensuite sa valeur exacte.`,
      solution: r`**1.** On paramètre : $z = a + re^{it}$, $\overline{z} = \overline{a} + re^{-it}$ et $dz = ire^{it}\,dt$, avec $t \in [0 ; 2\pi]$. Donc
$$\begin{aligned} \int_\gamma \overline{z}\,dz &= ir\,\overline{a}\int_0^{2\pi} e^{it}\,dt + ir^2\int_0^{2\pi} dt \\ &= 0 + 2i\pi r^2. \end{aligned}$$
C'est $2i$ fois l'aire $\pi r^2$ du disque.

**2.** On traite chaque côté, avec $t \in [0 ; 1]$.

• De $0$ à $1$ : $z = t$, $dz = dt$, et $\int_0^1 t\,dt = \frac{1}{2}$.
• De $1$ à $i$ : $z = 1 - t + it$, $\overline{z} = 1 - t - it$ et $dz = (-1 + i)\,dt$. Or $\int_0^1 (1 - t - it)\,dt = \frac{1}{2} - \frac{i}{2}$. L'intégrale vaut $\frac{(1 - i)(-1 + i)}{2} = \frac{-(1 - i)^2}{2} = \frac{2i}{2} = i$.
• De $i$ à $0$ : $z = i(1 - t)$, $\overline{z} = -i(1 - t)$ et $dz = -i\,dt$. Le produit est $-(1 - t)\,dt$, et l'intégrale vaut $-\frac{1}{2}$.

La somme vaut $\frac{1}{2} + i - \frac{1}{2} = i$. Le triangle a pour aire $\frac{1}{2}$ : on trouve encore $2i$ fois l'aire.

**3.** Si $z \mapsto \overline{z}$ avait une primitive sur un disque ouvert $D(a, \rho)$, son intégrale sur tout lacet de ce disque serait nulle. Or sur le cercle $C\left(a, \frac{\rho}{2}\right)$, elle vaut $\frac{i\pi\rho^2}{2} \neq 0$. C'est impossible.

**4.** Sur le cercle $|z| = 2$, l'inégalité triangulaire donne $|z^2 + 1| \ge |z|^2 - 1 = 3$. La fonction est donc majorée en module par $\frac{1}{3}$. Le cercle a pour longueur $4\pi$ : l'intégrale est de module au plus $\frac{4\pi}{3}$.

**Valeur exacte.** $\dfrac{1}{z^2 + 1} = \dfrac{1}{2i}\left(\dfrac{1}{z - i} - \dfrac{1}{z + i}\right)$. Les points $i$ et $-i$ sont tous deux dans le disque, donc d'indice $1$. L'intégrale vaut $\dfrac{1}{2i}(2i\pi - 2i\pi) = 0$. La majoration est vraie, mais loin d'être optimale.`
    },
    {
      id: 'L3-HOL-ds-04', title: 'Formules de Cauchy et intégrales de Wallis', difficulty: 2, points: 6,
      statement: r`$C(0, r)$ désigne le cercle de centre $0$ et de rayon $r$, parcouru une fois dans le sens direct.

1. Calculer $\displaystyle\int_{C(0, 1)} \frac{e^z}{z - 2}\,dz$.
2. Calculer $\displaystyle\int_{C(0, 1)} \frac{e^z\sin z}{z^3}\,dz$.
3. Calculer $\displaystyle\int_{C(0, 3)} \frac{e^{\pi z/2}}{z^2 + 1}\,dz$. On pourra décomposer $\frac{1}{z^2 + 1}$ en éléments simples.
4. Soit $n \in \mathbb{N}$. Développer $\dfrac{1}{z}\left(z + \dfrac{1}{z}\right)^{2n}$ et en déduire son intégrale sur $C(0, 1)$. Démontrer que
$$\int_0^{2\pi} \cos^{2n}\theta\,d\theta = \frac{2\pi}{4^n}\binom{2n}{n}.$$`,
      solution: r`**1.** $\frac{e^z}{z - 2}$ est holomorphe sur $D(0, 2)$, ouvert étoilé qui contient le cercle. D'après le théorème de Cauchy, l'intégrale est nulle.

**2.** La formule de Cauchy pour les dérivées, avec $f(z) = e^z\sin z$ et $n + 1 = 3$, donne $2i\pi\frac{f''(0)}{2!}$ : c'est $2i\pi$ fois le coefficient de $z^2$ dans le développement de $f$ en $0$.

Or $e^z\sin z = \left(1 + z + \frac{z^2}{2} + \cdots\right)\left(z - \frac{z^3}{6} + \cdots\right) = z + z^2 + \cdots$. Le coefficient de $z^2$ est $1$, donc l'intégrale vaut $2i\pi$.

**3.** $\dfrac{1}{z^2 + 1} = \dfrac{1}{2i}\left(\dfrac{1}{z - i} - \dfrac{1}{z + i}\right)$. Les points $i$ et $-i$ sont dans le disque de rayon $3$. La formule de Cauchy, appliquée à $f(z) = e^{\pi z/2}$ en chacun de ces points, donne
$$\begin{aligned} \frac{1}{2i}\left(2i\pi f(i) - 2i\pi f(-i)\right) &= \pi\left(e^{i\pi/2} - e^{-i\pi/2}\right) \\ &= \pi(i + i) = 2i\pi. \end{aligned}$$

**4.** La formule du binôme donne
$$\begin{aligned} \frac{1}{z}\left(z + \frac{1}{z}\right)^{2n} &= \sum_{k=0}^{2n} \binom{2n}{k}z^{k - (2n - k) - 1} \\ &= \sum_{k=0}^{2n} \binom{2n}{k}z^{2k - 2n - 1}. \end{aligned}$$
Sur $C(0, 1)$, seule la puissance $z^{-1}$ a une intégrale non nulle, égale à $2i\pi$. Elle correspond à $2k - 2n - 1 = -1$, soit $k = n$. L'intégrale vaut donc $2i\pi\binom{2n}{n}$.

On paramètre maintenant par $z = e^{i\theta}$ : $z + \frac{1}{z} = 2\cos\theta$ et $\frac{dz}{z} = i\,d\theta$. La même intégrale vaut $i\displaystyle\int_0^{2\pi} (2\cos\theta)^{2n}\,d\theta = i\,4^n\int_0^{2\pi} \cos^{2n}\theta\,d\theta$.

En égalant les deux expressions et en divisant par $i\,4^n$, on obtient la formule. **Contrôle.** Pour $n = 1$ : $\frac{2\pi}{4} \times 2 = \pi$, et $\displaystyle\int_0^{2\pi} \cos^2\theta\,d\theta = \pi$.`
    },
    {
      id: 'L3-HOL-ds-05', title: 'Quatre variantes du théorème de Liouville', difficulty: 2, points: 6,
      statement: r`Toutes les fonctions considérées sont entières.

1. Énoncer le théorème de Liouville et le démontrer à partir des inégalités de Cauchy.
2. Soit $f$ entière telle que $|f(z)| \ge 1$ pour tout $z \in \mathbb{C}$. Montrer que $f$ est constante.
3. Soit $f$ entière telle que $\operatorname{Re}(f(z)) \le 5$ pour tout $z \in \mathbb{C}$. Montrer que $f$ est constante. On pourra étudier $e^{f}$.
4. Soit $f$ entière telle que $f(z + 1) = f(z)$ et $f(z + i) = f(z)$ pour tout $z \in \mathbb{C}$. Montrer que $f$ est constante.`,
      solution: r`**1.** Une fonction entière et bornée sur $\mathbb{C}$ est constante.

Soit $M$ un majorant de $|f|$. On écrit $f(z) = \sum_{n \ge 0} a_nz^n$ sur $\mathbb{C}$. Pour tout $r > 0$, les inégalités de Cauchy sur le cercle de rayon $r$ donnent $|a_n| \le \frac{M}{r^n}$. Si $n \ge 1$, on fait tendre $r$ vers $+\infty$ : $a_n = 0$. Donc $f(z) = a_0$ pour tout $z$.

**2.** Comme $|f(z)| \ge 1$, $f$ ne s'annule pas. La fonction $g = \frac{1}{f}$ est donc entière, et $|g(z)| \le 1$. D'après le théorème de Liouville, $g$ est constante. Cette constante n'est pas nulle, donc $f = \frac{1}{g}$ est constante.

**3.** La fonction $h = e^f$ est entière, comme composée de fonctions entières. De plus, $|h(z)| = e^{\operatorname{Re}(f(z))} \le e^5$. Elle est bornée, donc constante.

On dérive : $h' = f'e^f = 0$. L'exponentielle ne s'annule pas, donc $f' = 0$ sur $\mathbb{C}$, qui est connexe. Ainsi $f$ est constante.

**4.** Soit $K = \{x + iy \mid 0 \le x \le 1,\ 0 \le y \le 1\}$ le carré unité fermé. Il est compact et $f$ est continue : il existe $M$ tel que $|f| \le M$ sur $K$.

Soit $z = x + iy \in \mathbb{C}$. On note $p$ et $q$ les parties entières de $x$ et de $y$. Alors $z_0 = z - p - iq$ appartient à $K$. En utilisant plusieurs fois les deux relations, $f(z) = f(z_0)$. Donc $|f(z)| \le M$.

$f$ est entière et bornée : elle est constante.`
    },
    {
      id: 'L3-HOL-ds-06', title: 'Un résidu, quatre techniques', difficulty: 2, points: 7,
      statement: r`1. Soit $f(z) = \dfrac{z + 3}{z(z - 1)^2}$. Calculer les résidus de $f$ en $0$ et en $1$.
2. Soit $g(z) = \tan z$. Calculer le résidu de $g$ en $\dfrac{\pi}{2}$.
3. Soit $h(z) = z^2\sin\dfrac{1}{z}$. Préciser la nature de la singularité $0$, et calculer le résidu.
4. Soit $k(z) = \dfrac{1}{z(e^z - 1)}$. Déterminer toutes ses singularités, leur nature et leur résidu.
5. En déduire $\displaystyle\int_{C(0, 7)} \frac{dz}{z(e^z - 1)}$.`,
      solution: r`**1.** $0$ est un pôle simple : $\operatorname{Res}(f, 0) = \lim\limits_{z \to 0} zf(z) = \frac{3}{(-1)^2} = 3$.

$1$ est un pôle double. On pose $u(z) = (z - 1)^2f(z) = \frac{z + 3}{z} = 1 + \frac{3}{z}$. Alors $\operatorname{Res}(f, 1) = u'(1) = -3$.

**2.** $\tan z = \frac{\sin z}{\cos z}$. En $\frac{\pi}{2}$, $\cos$ s'annule et sa dérivée $-\sin$ vaut $-1 \neq 0$ : le pôle est simple. Le résidu est $\frac{\sin(\pi/2)}{-\sin(\pi/2)} = -1$.

**3.** $h(z) = z^2\left(\dfrac{1}{z} - \dfrac{1}{6z^3} + \dfrac{1}{120z^5} - \cdots\right) = z - \dfrac{1}{6z} + \dfrac{1}{120z^3} - \cdots$. Il y a une infinité de puissances négatives : la singularité est essentielle. Le résidu est $-\frac{1}{6}$.

**4.** Le dénominateur s'annule si $z = 0$ ou $e^z = 1$, c'est-à-dire aux points $z_n = 2in\pi$ avec $n \in \mathbb{Z}$.

• **En $z_n$ avec $n \neq 0$.** Soit $v(z) = z(e^z - 1)$. Alors $v'(z) = e^z - 1 + ze^z$ et $v'(z_n) = z_n \neq 0$. Le pôle est simple, de résidu $\frac{1}{z_n} = \frac{1}{2in\pi}$.

• **En $0$.** $z(e^z - 1) = z^2\left(1 + \frac{z}{2} + \cdots\right)$ : le pôle est double. De plus
$$\begin{aligned} k(z) &= \frac{1}{z^2} \times \frac{1}{1 + \frac{z}{2} + \cdots} = \frac{1}{z^2}\left(1 - \frac{z}{2} + \cdots\right) \\ &= \frac{1}{z^2} - \frac{1}{2z} + \cdots \end{aligned}$$
Le résidu est $-\frac{1}{2}$.

**5.** $2\pi \approx 6{,}28 < 7 < 4\pi$ : les pôles dans le disque sont $0$, $2i\pi$ et $-2i\pi$, tous d'indice $1$. La somme des résidus est $-\frac{1}{2} + \frac{1}{2i\pi} - \frac{1}{2i\pi} = -\frac{1}{2}$. D'après le théorème des résidus, appliqué par exemple sur le disque ouvert $D(0, 8)$, l'intégrale vaut $2i\pi \times \left(-\frac{1}{2}\right) = -i\pi$.`
    },
    {
      id: 'L3-HOL-ds-07', title: 'Zéros isolés : existe-t-il une fonction holomorphe telle que… ?', difficulty: 3, points: 7,
      statement: r`$D$ désigne le disque ouvert $D(0, 1)$ et $\Omega$ un ouvert connexe contenant $0$. Dans les questions 1 à 3, $n$ parcourt les entiers $n \ge 2$.

1. Déterminer toutes les fonctions $f$ holomorphes sur $D$ telles que $f\left(\frac{1}{n}\right) = f\left(-\frac{1}{n}\right) = \frac{1}{n^2}$ pour tout $n$.
2. Existe-t-il $f$ holomorphe sur $D$ telle que $f\left(\frac{1}{n}\right) = f\left(-\frac{1}{n}\right) = \frac{1}{n^3}$ pour tout $n$ ?
3. Déterminer les fonctions $f$ holomorphes sur $D$ telles que $f\left(\frac{1}{n}\right) = \frac{1}{n + 1}$ pour tout $n$. Existe-t-il une fonction **entière** qui convienne ?
4. Soit $f$ et $g$ holomorphes sur $\Omega$, telles que $fg = 0$. Montrer que $f = 0$ ou $g = 0$.
5. Soit $f$ holomorphe sur $\Omega$ telle que $\left|f\left(\frac{1}{n}\right)\right| \le e^{-n}$ pour tout $n$ assez grand. Montrer que $f = 0$.`,
      solution: r`**1.** $f$ et $z \mapsto z^2$ sont holomorphes sur $D$, connexe, et égales aux points $\frac{1}{n}$. Ces points s'accumulent en $0 \in D$. D'après le prolongement analytique, $f(z) = z^2$ sur $D$. Réciproquement, cette fonction convient, car $\left(-\frac{1}{n}\right)^2 = \frac{1}{n^2}$. C'est la seule.

**2.** Non. Les valeurs en $\frac{1}{n}$ imposent, comme à la question 1, $f(z) = z^3$ sur $D$. Mais alors $f\left(-\frac{1}{n}\right) = -\frac{1}{n^3} \neq \frac{1}{n^3}$. C'est contradictoire.

**3.** $\dfrac{1}{n + 1} = \dfrac{\frac{1}{n}}{1 + \frac{1}{n}}$. La fonction $g(z) = \dfrac{z}{1 + z}$ est holomorphe sur $D$, car $-1 \notin D$. Elle est égale à $f$ aux points $\frac{1}{n}$, donc $f = g$ : c'est la seule solution sur $D$.

Si une fonction entière $F$ convenait, elle serait égale à $g$ sur $\mathbb{C} \setminus \{-1\}$, qui est un ouvert connexe contenant $0$. Or $|g(z)| \to +\infty$ quand $z \to -1$, alors que $F$ est continue en $-1$. C'est impossible : aucune fonction entière ne convient.

**4.** On suppose $f \neq 0$. Il existe $a \in \Omega$ tel que $f(a) \neq 0$. Par continuité, $f$ ne s'annule pas sur un disque $D(a, r) \subset \Omega$. Donc $g$ est nulle sur ce disque, dont tous les points sont des points d'accumulation. Comme $\Omega$ est connexe, $g = 0$ sur $\Omega$.

**5.** On suppose par l'absurde que $f$ n'est pas identiquement nulle. Par continuité, $f(0) = \lim f\left(\frac{1}{n}\right) = 0$ : $0$ est un zéro de $f$. Soit $m \ge 1$ son ordre. On écrit $f(z) = z^mg(z)$ près de $0$, avec $g$ continue et $g(0) \neq 0$.

Alors $\left|g\left(\frac{1}{n}\right)\right| = n^m\left|f\left(\frac{1}{n}\right)\right| \le n^me^{-n}$, qui tend vers $0$ par croissances comparées. Par continuité, $g(0) = 0$ : contradiction. Donc $f = 0$.`
    },
    {
      id: 'L3-HOL-ds-08', title: 'Principe du maximum et lemme de Schwarz', difficulty: 3, points: 7,
      statement: r`$D$ désigne le disque ouvert $D(0, 1)$ et $\overline{D}$ le disque fermé.

1. Déterminer $\max\limits_{z \in \overline{D}}|z^2 - 2z|$ et un point où il est atteint.
2. Soit $f$ continue sur $\overline{D}$, holomorphe sur $D$, et qui **ne s'annule pas** sur $\overline{D}$. Montrer que le minimum de $|f|$ sur $\overline{D}$ est atteint sur le cercle. Que se passe-t-il si $f$ peut s'annuler ?
3. **Lemme de Schwarz.** Soit $f : D \to D$ holomorphe telle que $f(0) = 0$.
a) Montrer que $g(z) = \frac{f(z)}{z}$ se prolonge en une fonction holomorphe sur $D$. Que vaut $g(0)$ ?
b) Soit $0 < r < 1$. Montrer que $|g(z)| \le \frac{1}{r}$ si $|z| \le r$. En déduire que $|f(z)| \le |z|$ sur $D$ et que $|f'(0)| \le 1$.
c) On suppose qu'il existe $a \in D$, $a \neq 0$, tel que $|f(a)| = |a|$. Montrer que $f(z) = \lambda z$ avec $|\lambda| = 1$.
4. Une fonction holomorphe $f : D \to D$ vérifie $f(0) = 0$ et $f\left(\frac{1}{2}\right) = \frac{1}{2}$. Déterminer $f$.`,
      solution: r`**1.** $D$ est connexe et borné, et la fonction est un polynôme : le maximum est atteint sur le cercle unité. Pour $|z| = 1$, $|z^2 - 2z| = |z|\,|z - 2| = |z - 2| \le 1 + 2 = 3$, avec égalité pour $z = -1$. Le maximum vaut $3$, atteint en $-1$.

**2.** $\frac{1}{f}$ est continue sur $\overline{D}$ et holomorphe sur $D$. D'après le principe du maximum, $\left|\frac{1}{f}\right|$ atteint son maximum sur le cercle. En ce point, $|f|$ atteint son minimum.

Si $f$ s'annule en un point de $D$, le minimum de $|f|$ est $0$ et il est atteint à l'intérieur. C'est le cas de $f(z) = z$, dont le module vaut $1$ sur tout le cercle.

**3. a)** $f(0) = 0$, donc $f(z) = a_1z + a_2z^2 + \cdots$ sur $D$. La série $a_1 + a_2z + \cdots$ converge aussi sur $D$ : elle prolonge $g$ en une fonction holomorphe, et $g(0) = a_1 = f'(0)$.

**b)** On applique le principe du maximum à $g$ sur $\overline{D}(0, r)$. Sur le cercle $|z| = r$, $|g(z)| = \frac{|f(z)|}{r} \le \frac{1}{r}$, car $f$ est à valeurs dans $D$. Donc $|g(z)| \le \frac{1}{r}$ pour tout $z$ tel que $|z| \le r$.

On fixe $z \in D$. L'inégalité est vraie pour tout $r \in {]|z| ; 1[}$. On fait tendre $r$ vers $1$ : $|g(z)| \le 1$. Donc $|f(z)| \le |z|$, et $|f'(0)| = |g(0)| \le 1$.

**c)** Dans ce cas, $|g(a)| = 1$. Or $|g| \le 1$ sur $D$ : $|g|$ a un maximum en un point de l'ouvert connexe $D$. Donc $g$ est une constante $\lambda$, avec $|\lambda| = |g(a)| = 1$. Ainsi $f(z) = \lambda z$.

**4.** On est dans le cas de la question c), avec $a = \frac{1}{2}$. Donc $f(z) = \lambda z$, et $\frac{\lambda}{2} = \frac{1}{2}$ donne $\lambda = 1$. La seule solution est $f(z) = z$, qui convient.`
    },
    {
      id: 'L3-HOL-ds-09', title: 'Fractions rationnelles : pôles simples et pôles multiples', difficulty: 3, points: 8,
      statement: r`1. Rappeler l'énoncé qui donne $\displaystyle\int_{-\infty}^{+\infty} f(x)\,dx$ pour une fraction rationnelle $f$, avec ses hypothèses. Démontrer que l'intégrale sur le demi-cercle tend vers $0$.
2. Calculer $\displaystyle\int_{-\infty}^{+\infty} \frac{x^2}{1 + x^4}\,dx$.
3. Calculer $\displaystyle\int_{-\infty}^{+\infty} \frac{dx}{(x^2 + 2x + 5)^2}$.
4. Soit $n \in \mathbb{N}$. Montrer que $\displaystyle\int_{-\infty}^{+\infty} \frac{dx}{(1 + x^2)^{n+1}} = \frac{\pi}{4^n}\binom{2n}{n}$. Contrôler le résultat pour $n = 0$ et $n = 1$.`,
      solution: r`**1.** Soit $f = \frac{A}{B}$ une fraction rationnelle sans pôle réel, avec $\deg B \ge \deg A + 2$. Alors $\displaystyle\int_{-\infty}^{+\infty} f(x)\,dx = 2i\pi\sum\operatorname{Res}(f, a)$, où $a$ parcourt les pôles tels que $\operatorname{Im}(a) > 0$.

**Le demi-cercle.** La fonction $z^2f(z)$ a une limite finie quand $|z| \to +\infty$, d'après la condition sur les degrés. Il existe donc $K$ tel que $|f(z)| \le \frac{K}{|z|^2}$ pour $|z|$ assez grand. Sur le demi-cercle $C_R$, de longueur $\pi R$ : $\left|\displaystyle\int_{C_R} f\right| \le \pi R \times \frac{K}{R^2} = \frac{\pi K}{R} \to 0$.

**2.** $4 \ge 2 + 2$ et il n'y a pas de pôle réel. Les pôles du demi-plan supérieur sont $a_1 = e^{i\pi/4}$ et $a_2 = e^{3i\pi/4}$. Ils sont simples, de résidu $\dfrac{a^2}{4a^3} = \dfrac{1}{4a}$.

$\dfrac{1}{a_1} + \dfrac{1}{a_2} = e^{-i\pi/4} + e^{-3i\pi/4} = -i\sqrt{2}$. L'intégrale vaut $2i\pi \times \dfrac{-i\sqrt{2}}{4} = \dfrac{\pi\sqrt{2}}{2}$.

**3.** $x^2 + 2x + 5 = (x + 1)^2 + 4$ : les racines sont $-1 \pm 2i$. On garde $a = -1 + 2i$, qui est un pôle **double**. On pose $g(z) = \dfrac{1}{(z - \overline{a})^2}$. Le résidu est
$$g'(a) = \frac{-2}{(a - \overline{a})^3} = \frac{-2}{(4i)^3} = \frac{-2}{-64i} = \frac{1}{32i}.$$
L'intégrale vaut $\dfrac{2i\pi}{32i} = \dfrac{\pi}{16}$.

**4.** $\dfrac{1}{(1 + z^2)^{n+1}} = \dfrac{1}{(z - i)^{n+1}(z + i)^{n+1}}$. Le seul pôle utile est $i$, d'ordre $n + 1$. On pose $g(z) = (z + i)^{-(n+1)}$, et le résidu est $\dfrac{g^{(n)}(i)}{n!}$.

En dérivant $n$ fois : $g^{(n)}(z) = (-1)^n(n + 1)(n + 2)\cdots(2n)\,(z + i)^{-(2n+1)}$. Or $(n + 1)\cdots(2n) = \dfrac{(2n)!}{n!}$, donc le résidu vaut
$$\begin{aligned} \frac{(-1)^n}{(2i)^{2n+1}} \times \frac{(2n)!}{(n!)^2} &= \frac{(-1)^n}{(-4)^n \times 2i}\binom{2n}{n} \\ &= \frac{1}{4^n \times 2i}\binom{2n}{n}. \end{aligned}$$
En multipliant par $2i\pi$, on obtient la formule. L'hypothèse sur les degrés est vérifiée, car $2n + 2 \ge 2$.

**Contrôles.** Pour $n = 0$ : $\pi$, ce que donne aussi $\arctan$. Pour $n = 1$ : $\dfrac{2\pi}{4} = \dfrac{\pi}{2}$.`
    },
    {
      id: 'L3-HOL-ds-10', title: 'Lemme de Jordan : trois intégrales avec sinus et cosinus', difficulty: 3, points: 8,
      statement: r`Pour $R > 0$, $C_R$ désigne le demi-cercle supérieur de centre $0$ et de rayon $R$.

1. Énoncer le lemme de Jordan. Pourquoi ne peut-on pas remplacer $e^{iz}$ par $\cos z$ ?
2. Pour $\lambda \in \mathbb{R}$, on pose $F(\lambda) = \displaystyle\int_{-\infty}^{+\infty} \frac{e^{i\lambda x}}{x^2 + 1}\,dx$. Calculer $F(\lambda)$ pour $\lambda \ge 0$, puis en déduire que $F(\lambda) = \pi e^{-|\lambda|}$ pour tout $\lambda$ réel.
3. Calculer $\displaystyle\int_{-\infty}^{+\infty} \frac{\cos x}{(x^2 + 1)^2}\,dx$.
4. On veut calculer $J = \displaystyle\int_{-\infty}^{+\infty} \frac{\sin x}{x(x^2 + 1)}\,dx$.
a) Justifier la convergence de $J$.
b) Soit $f(z) = \dfrac{e^{iz}}{z(z^2 + 1)}$. Décrire un contour qui évite le pôle $0$, puis montrer que $J = \pi\left(1 - \dfrac{1}{e}\right)$.`,
      solution: r`**1.** Soit $\lambda > 0$ et $f$ continue sur le demi-plan supérieur fermé, sauf peut-être en un nombre fini de points. Si le maximum de $|f|$ sur $C_R$ tend vers $0$ quand $R \to +\infty$, alors $\displaystyle\int_{C_R} f(z)e^{i\lambda z}\,dz \to 0$.

La preuve utilise $|e^{i\lambda z}| = e^{-\lambda\operatorname{Im}(z)} \le 1$ dans le demi-plan supérieur. Mais $\cos z = \frac{e^{iz} + e^{-iz}}{2}$ contient $e^{-iz}$, de module $e^{\operatorname{Im}(z)}$ : cette fonction n'est pas bornée sur les demi-cercles.

**2.** Soit $\lambda \ge 0$ et $g(z) = \dfrac{e^{i\lambda z}}{z^2 + 1}$. Le seul pôle du demi-plan supérieur est $i$, de résidu $\dfrac{e^{-\lambda}}{2i}$. Sur $C_R$, avec $R > 1$, $|e^{i\lambda z}| \le 1$ et $|z^2 + 1| \ge R^2 - 1$, donc $|g(z)| \le \dfrac{1}{R^2 - 1}$. L'intégrale sur le demi-cercle est majorée par $\dfrac{\pi R}{R^2 - 1}$, qui tend vers $0$. Ainsi $F(\lambda) = 2i\pi \times \dfrac{e^{-\lambda}}{2i} = \pi e^{-\lambda}$.

Si $\lambda < 0$, le changement de variable $x \mapsto -x$ donne $F(\lambda) = F(-\lambda) = \pi e^{\lambda}$. Dans tous les cas, $F(\lambda) = \pi e^{-|\lambda|}$.

**3.** Soit $g(z) = \dfrac{e^{iz}}{(z^2 + 1)^2}$. En $i$, le pôle est double. On pose $u(z) = \dfrac{e^{iz}}{(z + i)^2}$, et
$$u'(z) = e^{iz}\left(\frac{i}{(z + i)^2} - \frac{2}{(z + i)^3}\right).$$
En $i$ : $(2i)^2 = -4$ et $(2i)^3 = -8i$, donc $u'(i) = e^{-1}\left(-\dfrac{i}{4} + \dfrac{1}{4i}\right) = e^{-1}\left(-\dfrac{i}{4} - \dfrac{i}{4}\right) = -\dfrac{i}{2e}$.

Sur $C_R$, $|g| \le \frac{1}{(R^2 - 1)^2}$ : l'intégrale y est majorée par $\frac{\pi R}{(R^2 - 1)^2}$, qui tend vers $0$. L'intégrale de $g$ sur $\mathbb{R}$ vaut $2i\pi \times \left(-\dfrac{i}{2e}\right) = \dfrac{\pi}{e}$. Sa partie réelle est l'intégrale cherchée : $\dfrac{\pi}{e}$.

**4. a)** En $0$, $\dfrac{\sin x}{x} \to 1$ : la fonction se prolonge par continuité. À l'infini, elle est majorée en valeur absolue par $\dfrac{1}{|x|^3}$. L'intégrale converge absolument.

**b)** Contour : le segment de $-R$ à $-\varepsilon$, le demi-cercle supérieur de rayon $\varepsilon$ parcouru dans le sens **indirect**, le segment de $\varepsilon$ à $R$, puis $C_R$. Pour $\varepsilon < 1 < R$, le seul pôle à l'intérieur est $i$.

• Résidu en $i$ : $\dfrac{e^{-1}}{i \times 2i} = -\dfrac{1}{2e}$. L'intégrale sur le contour vaut donc $-\dfrac{i\pi}{e}$.
• Sur $C_R$ : $|f(z)| \le \dfrac{1}{R(R^2 - 1)}$, donc la contribution, majorée par $\dfrac{\pi}{R^2 - 1}$, tend vers $0$.
• En $0$, $f$ a un pôle simple de résidu $\dfrac{1}{1} = 1$. Le petit demi-cercle, parcouru dans le sens indirect, contribue pour $-i\pi$ à la limite.

À la limite, $\displaystyle\lim_{\varepsilon \to 0}\int_{|x| > \varepsilon} f(x)\,dx - i\pi = -\frac{i\pi}{e}$. Cette limite vaut donc $i\pi\left(1 - \dfrac{1}{e}\right)$. Sa partie imaginaire est $J = \pi\left(1 - \dfrac{1}{e}\right)$.`
    },
    {
      id: 'L3-HOL-ds-11', title: 'Les intégrales de Fresnel', difficulty: 4, points: 8,
      statement: r`On admet que $\displaystyle\int_0^{+\infty} e^{-t^2}\,dt = \frac{\sqrt{\pi}}{2}$. On veut calculer $\displaystyle\int_0^{+\infty} \cos(x^2)\,dx$ et $\displaystyle\int_0^{+\infty} \sin(x^2)\,dx$.

Pour $R > 0$, soit $\gamma_R$ le lacet formé du segment de $0$ à $R$, de l'arc $A_R$ : $\theta \mapsto Re^{i\theta}$ avec $0 \le \theta \le \frac{\pi}{4}$, puis du segment de $Re^{i\pi/4}$ à $0$. On pose $f(z) = e^{iz^2}$.

1. Montrer que les deux intégrales cherchées convergent. On pourra intégrer par parties $\dfrac{1}{2x} \times 2x\,e^{ix^2}$ sur $[1 ; X]$.
2. Que vaut $\displaystyle\int_{\gamma_R} f(z)\,dz$ ? Justifier.
3. Exprimer l'intégrale de $f$ sur le segment oblique, parcouru de $Re^{i\pi/4}$ à $0$, à l'aide de $\displaystyle\int_0^R e^{-t^2}\,dt$.
4. Montrer que $\left|\displaystyle\int_{A_R} f(z)\,dz\right| \le R\displaystyle\int_0^{\pi/4} e^{-R^2\sin(2\theta)}\,d\theta \le \frac{\pi}{4R}$. On pourra utiliser $\sin u \ge \frac{2u}{\pi}$ sur $\left[0 ; \frac{\pi}{2}\right]$.
5. Conclure.`,
      solution: r`**1.** Sur $[0 ; 1]$, il n'y a rien à vérifier. Sur $[1 ; X]$, une primitive de $2x\,e^{ix^2}$ est $-ie^{ix^2}$, donc
$$\int_1^X e^{ix^2}\,dx = \left[\frac{-ie^{ix^2}}{2x}\right]_1^X - i\int_1^X \frac{e^{ix^2}}{2x^2}\,dx.$$
Quand $X \to +\infty$, le crochet a une limite finie, et la dernière intégrale converge absolument, car $\left|\frac{e^{ix^2}}{2x^2}\right| = \frac{1}{2x^2}$. Donc $\displaystyle\int_0^{+\infty} e^{ix^2}\,dx$ converge. Ses parties réelle et imaginaire sont les deux intégrales cherchées.

**2.** $f$ est entière et $\mathbb{C}$ est étoilé. D'après le théorème de Cauchy, l'intégrale sur le lacet $\gamma_R$ est nulle.

**3.** Sur le segment oblique, $z = e^{i\pi/4}t$ avec $t$ allant de $R$ à $0$. Alors $z^2 = it^2$, donc $e^{iz^2} = e^{-t^2}$, et $dz = e^{i\pi/4}\,dt$. L'intégrale vaut $-e^{i\pi/4}\displaystyle\int_0^R e^{-t^2}\,dt$.

**4.** Sur l'arc, $z^2 = R^2e^{2i\theta}$, donc $|e^{iz^2}| = e^{-R^2\sin(2\theta)}$, et $|dz| = R\,d\theta$. C'est la première inégalité.

Pour $\theta \in \left[0 ; \frac{\pi}{4}\right]$, $2\theta \in \left[0 ; \frac{\pi}{2}\right]$, donc $\sin(2\theta) \ge \frac{4\theta}{\pi}$. Ainsi
$$\begin{aligned} R\int_0^{\pi/4} e^{-R^2\sin(2\theta)}\,d\theta &\le R\int_0^{+\infty} e^{-4R^2\theta/\pi}\,d\theta \\ &= R \times \frac{\pi}{4R^2} = \frac{\pi}{4R}. \end{aligned}$$

**5.** La question 2 donne $\displaystyle\int_0^R e^{ix^2}\,dx + \int_{A_R} f(z)\,dz - e^{i\pi/4}\int_0^R e^{-t^2}\,dt = 0$. On fait tendre $R$ vers $+\infty$ :
$$\int_0^{+\infty} e^{ix^2}\,dx = e^{i\pi/4} \times \frac{\sqrt{\pi}}{2} = \frac{\sqrt{2}}{2}(1 + i) \times \frac{\sqrt{\pi}}{2}.$$
On identifie les parties réelles et imaginaires :
$$\int_0^{+\infty} \cos(x^2)\,dx = \int_0^{+\infty} \sin(x^2)\,dx = \frac{\sqrt{2\pi}}{4}.$$
Valeur approchée : $0{,}63$. **À retenir :** le contour a été choisi pour transformer $e^{ix^2}$, qui oscille, en $e^{-t^2}$, qui décroît très vite.`
    },
    {
      id: 'L3-HOL-ds-12', title: 'Compter des racines avec une intégrale', difficulty: 4, points: 9,
      statement: r`Soit $f$ une fonction holomorphe sur $D(0, \rho)$, non identiquement nulle, et $0 < r < \rho$. On suppose que $f$ ne s'annule pas sur le cercle $C = C(0, r)$, parcouru une fois dans le sens direct. On pose
$$N(f) = \frac{1}{2i\pi}\int_C \frac{f'(z)}{f(z)}\,dz.$$

1. Soit $a \in D(0, r)$ un zéro de $f$ d'ordre $m$. Montrer que $a$ est un pôle simple de $\dfrac{f'}{f}$, de résidu $m$.
2. Montrer que $f$ n'a qu'un nombre fini de zéros dans $D(0, r)$. En déduire que $N(f)$ est le nombre de zéros de $f$ dans ce disque, comptés avec leur ordre.
3. Soit $g$ holomorphe sur $D(0, \rho)$ telle que $|g(z) - f(z)| < |f(z)|$ pour tout $z \in C$. Pour $t \in [0 ; 1]$, on pose $h_t = f + t(g - f)$.
a) Montrer que $h_t$ ne s'annule pas sur $C$.
b) On admet que $t \mapsto N(h_t)$ est continue sur $[0 ; 1]$ (intégrale à paramètre sur un segment). En déduire que $f$ et $g$ ont le même nombre de zéros dans $D(0, r)$, comptés avec leur ordre.
4. Soit $P(z) = z^4 - 6z + 2$. Combien $P$ a-t-il de racines dans $D(0, 1)$ ? dans $D(0, 2)$ ? dans la couronne $1 < |z| < 2$ ?`,
      solution: r`**1.** Près de $a$, $f(z) = (z - a)^mk(z)$ avec $k$ holomorphe et $k(a) \neq 0$. On dérive : $f'(z) = m(z - a)^{m-1}k(z) + (z - a)^mk'(z)$. Donc
$$\frac{f'(z)}{f(z)} = \frac{m}{z - a} + \frac{k'(z)}{k(z)}.$$
Comme $k$ ne s'annule pas près de $a$, le second terme est holomorphe en $a$. Le point $a$ est donc un pôle simple de résidu $m$.

**2.** S'il y avait une infinité de zéros dans $D(0, r)$, on pourrait en extraire une suite de zéros distincts qui converge vers un point du compact $\overline{D}(0, r)$, contenu dans $D(0, \rho)$. Ce point serait un zéro non isolé de $f$. Comme $D(0, \rho)$ est connexe, $f$ serait identiquement nulle, ce qui est exclu.

**Élargir un peu le disque.** Pour appliquer le théorème des résidus, il faut un ouvert étoilé qui contient le cercle $C$. On fixe $s \in {]r ; \rho[}$. Le même argument sur le compact $\overline{D}(0, s)$ montre que $f$ y a un nombre fini de zéros, dont aucun n'est sur $C$. On choisit $r' \in {]r ; s[}$ strictement inférieur au module de chacun de ces zéros situés hors de $\overline{D}(0, r)$. Dans $D(0, r')$, les seuls zéros de $f$ sont donc ceux de $D(0, r)$.

Sur le disque $D(0, r')$, étoilé, $\frac{f'}{f}$ est holomorphe sauf aux zéros $a_1, \dots, a_p$ de $f$, d'ordres $m_1, \dots, m_p$. Le théorème des résidus donne $N(f) = m_1 + \dots + m_p$, car chaque indice vaut $1$.

**3. a)** Soit $z \in C$ et $t \in [0 ; 1]$. Alors
$$\begin{aligned} |h_t(z)| &\ge |f(z)| - t|g(z) - f(z)| \\ &\ge |f(z)| - |g(z) - f(z)| > 0. \end{aligned}$$

**b)** D'après a), $N(h_t)$ est bien défini, et $h_t$ n'est pas identiquement nulle. D'après la question 2, $N(h_t)$ est un entier. Une fonction continue sur $[0 ; 1]$ à valeurs entières est constante. Donc $N(h_0) = N(h_1)$. Or $h_0 = f$ et $h_1 = g$ : c'est le résultat (théorème de Rouché).

**4. Dans $D(0, 1)$.** On compare $P$ à $f(z) = -6z$ sur le cercle $|z| = 1$ : $|P(z) - f(z)| = |z^4 + 2| \le 3 < 6 = |f(z)|$. Or $f$ a un seul zéro dans $D(0, 1)$, simple. Donc $P$ y a exactement **une** racine.

**Dans $D(0, 2)$.** On compare $P$ à $f(z) = z^4$ sur le cercle $|z| = 2$ : $|P(z) - f(z)| = |-6z + 2| \le 14 < 16 = |f(z)|$. Or $z^4$ a un zéro d'ordre $4$ en $0$. Donc $P$ a **quatre** racines dans $D(0, 2)$, comptées avec leur ordre.

**Dans la couronne.** L'inégalité de la question 3 a) montre que $P$ ne s'annule pas sur le cercle $|z| = 1$. Il reste $4 - 1 = 3$ racines telles que $1 < |z| < 2$, comptées avec leur ordre.`
    }
  ];
})();
