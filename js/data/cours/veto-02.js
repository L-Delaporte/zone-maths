/**
 * Cours veto-02 : trigonométrie, nombres complexes et polynômes. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['veto-02'] = {
    title: 'VB-02 : Trigonométrie, nombres complexes et polynômes',
    domain: 'Outils',
    intro: r`Une température qui oscille sur vingt-quatre heures, un rythme cardiaque, une population qui varie avec les saisons : ces phénomènes périodiques s'écrivent avec des cosinus et des sinus.

**La question du chapitre :** comment simplifier ces oscillations, et pourquoi inventer un nombre $i$ dont le carré vaut $-1$ ?

Les nombres complexes sont un outil de calcul. Ils te serviront à résoudre les récurrences d'ordre 2, les équations différentielles d'ordre 2 et à trouver des valeurs propres.`,
    prerequis: [{ id: 'veto-01', pour: 'raisonner par équivalences et utiliser la formule du binôme' }, { pour: 'le cercle trigonométrique et les valeurs remarquables de cos et sin' }],
    objectives: [
      r`Utiliser les formules d'addition et de duplication, et résoudre des équations trigonométriques.`,
      r`Transformer $a\cos x + b\sin x$ en une seule oscillation.`,
      'Calculer avec la forme algébrique, le conjugué et le module d\'un nombre complexe.',
      'Passer à la forme exponentielle pour calculer des puissances ou linéariser.',
      r`Résoudre dans $\mathbb{C}$ une équation du second degré à coefficients réels et l'équation $z^2 = a$.`,
      'Factoriser un polynôme à partir de ses racines et reconnaître une racine multiple.'
    ],
    keyPoints: [
      {
        title: '1. Les formules de trigonométrie à connaître',
        content: r`Le point du cercle de rayon $1$ repéré par l'angle $x$ a pour coordonnées $(\cos x ; \sin x)$. Quand $\cos x \neq 0$, on pose $\tan x = \dfrac{\sin x}{\cos x}$.

:::propriete Formules du programme
Pour tous réels $a$ et $b$ :
$$\cos^2 a + \sin^2 a = 1$$
$$\cos(a+b) = \cos a \cos b - \sin a \sin b$$
$$\sin(a+b) = \sin a \cos b + \cos a \sin b$$
$$\cos(2a) = 2\cos^2 a - 1 = 1 - 2\sin^2 a$$
$$\sin(2a) = 2\sin a\cos a$$
Si $\cos a \neq 0$ : $1 + \tan^2 a = \dfrac{1}{\cos^2 a}$.
:::

Les formules de $a - b$ s'obtiennent en remplaçant $b$ par $-b$, car $\cos(-b) = \cos b$ et $\sin(-b) = -\sin b$. Les autres se retrouvent sur le cercle : $\cos(\pi - a) = -\cos a$, $\cos\left(\dfrac{\pi}{2} - a\right) = \sin a$.

:::exemple Une valeur exacte
$$\begin{aligned}
\cos\frac{\pi}{12} &= \cos\left(\frac{\pi}{3} - \frac{\pi}{4}\right) \\
&= \frac{1}{2}\times\frac{\sqrt 2}{2} + \frac{\sqrt 3}{2}\times\frac{\sqrt 2}{2} \\
&= \frac{\sqrt 2 + \sqrt 6}{4} \approx 0{,}966
\end{aligned}$$
:::

:::remarque
L'expression $\dfrac{1 + \cos(2a)}{2}$ de $\cos^2 a$ vient de la formule de duplication. Elle sert à calculer des intégrales.
:::`
      },
      {
        title: '2. Résoudre une équation trigonométrique',
        content: r`On note $x \equiv a \ [2\pi]$ quand $x = a + 2k\pi$ avec $k$ entier relatif.

:::propriete Équations de base
• $\cos x = \cos a \iff x \equiv a \ [2\pi]$ ou $x \equiv -a \ [2\pi]$ ;
• $\sin x = \sin a \iff x \equiv a \ [2\pi]$ ou $x \equiv \pi - a \ [2\pi]$ ;
• $\tan x = \tan a \iff x \equiv a \ [\pi]$.
:::

:::idee
Deux points du cercle ont la même abscisse quand ils sont symétriques par rapport à l'axe horizontal : $a$ et $-a$. Ils ont la même ordonnée quand ils sont symétriques par rapport à l'axe vertical : $a$ et $\pi - a$.
:::

:::exemple
$\sin x = \dfrac{1}{2} = \sin\dfrac{\pi}{6}$ équivaut à $x \equiv \dfrac{\pi}{6} \ [2\pi]$ ou $x \equiv \dfrac{5\pi}{6} \ [2\pi]$.
:::

Quand la valeur n'est pas remarquable, on donne un nom à une solution.

:::definition Notations arccos, arcsin et arctan
• Pour $y \in [-1 ; 1]$, $\arccos y$ est l'unique réel de $[0 ; \pi]$ dont le cosinus vaut $y$.
• Pour $y \in [-1 ; 1]$, $\arcsin y$ est l'unique réel de $\left[-\dfrac{\pi}{2} ; \dfrac{\pi}{2}\right]$ dont le sinus vaut $y$.
• Pour $y \in \mathbb{R}$, $\arctan y$ est l'unique réel de $\left]-\dfrac{\pi}{2} ; \dfrac{\pi}{2}\right[$ dont la tangente vaut $y$.
:::

Ainsi $\cos x = 0{,}3$ équivaut à $x \equiv \pm\arccos(0{,}3) \ [2\pi]$. L'arctangente sera étudiée comme **fonction** au chapitre VB-04.

:::question Combien l'équation cos x = 0,3 a-t-elle de solutions dans l'intervalle de 0 à 2π ?
Deux : $\arccos(0{,}3) \approx 1{,}27$ et $2\pi - \arccos(0{,}3) \approx 5{,}02$.
:::`
      },
      {
        title: r`3. Réduire $a\cos x + b\sin x$ à une seule oscillation`,
        content: r`:::theoreme
Soit $(a, b) \neq (0, 0)$ et $r = \sqrt{a^2 + b^2}$. Il existe un réel $\varphi$ tel que $\cos\varphi = \dfrac{a}{r}$ et $\sin\varphi = \dfrac{b}{r}$. Alors, pour tout réel $x$ :
$$a\cos x + b\sin x = r\cos(x - \varphi)$$
:::

:::demonstration
1. On factorise par $r$ : $a\cos x + b\sin x = r\left(\dfrac{a}{r}\cos x + \dfrac{b}{r}\sin x\right)$.
2. Comme $\left(\dfrac{a}{r}\right)^2 + \left(\dfrac{b}{r}\right)^2 = 1$, le point $\left(\dfrac{a}{r} ; \dfrac{b}{r}\right)$ est sur le cercle trigonométrique. Il correspond à un angle $\varphi$.
3. La parenthèse vaut $\cos\varphi\cos x + \sin\varphi\sin x = \cos(x - \varphi)$.
:::

:::exemple Température corporelle d'un chameau
Sur une journée, on modélise l'écart à la température moyenne, en degrés, par $\cos x + \sqrt 3\sin x$, où $x$ est l'angle de l'horloge biologique.

Ici $r = \sqrt{1 + 3} = 2$, puis $\cos\varphi = \dfrac{1}{2}$ et $\sin\varphi = \dfrac{\sqrt 3}{2}$, donc $\varphi = \dfrac{\pi}{3}$ :
$$\cos x + \sqrt 3 \sin x = 2\cos\left(x - \frac{\pi}{3}\right)$$
L'écart ne dépasse donc jamais $2$ degrés. Il est maximal pour $x = \dfrac{\pi}{3}$.
:::

:::question Quel est le maximum de 3cos x + 4sin x ?
$\sqrt{9 + 16} = 5$. Ce n'est pas $3 + 4 = 7$ : le cosinus et le sinus ne valent jamais $1$ en même temps.
:::`
      },
      {
        title: '4. Calculer avec les nombres complexes : forme algébrique',
        content: r`:::definition
Un nombre complexe s'écrit de façon unique $z = a + ib$, avec $a$ et $b$ réels et $i^2 = -1$. On note $a = \text{Re}(z)$ sa partie réelle et $b = \text{Im}(z)$ sa partie imaginaire.

Son **conjugué** est $\overline{z} = a - ib$. Son **module** est $|z| = \sqrt{a^2 + b^2}$.
:::

Dans le plan, $z$ est l'affixe du point de coordonnées $(a ; b)$. Le module est la distance à l'origine. Le conjugué est le symétrique par rapport à l'axe réel.

<svg class="geo-svg-figure" viewBox="0 0 370 250" width="370" height="250" style="width:100%; max-width:370px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Plan complexe. Le point z d'abscisse a et d'ordonnée b, à distance r de l'origine ; l'angle entre l'axe des réels et la demi-droite vers z est thêta. Le conjugué de z est son symétrique par rapport à l'axe des réels." xmlns="http://www.w3.org/2000/svg"><defs><marker id="v02-g" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><line x1="20" y1="124" x2="320" y2="124" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#v02-g)"/><line x1="150" y1="234" x2="150" y2="14" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#v02-g)"/><line x1="150" y1="124" x2="250" y2="49" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4"/><line x1="150" y1="124" x2="250" y2="199" stroke="var(--text-muted, #64748b)" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="250" y1="49" x2="250" y2="199" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="5 4"/><line x1="150" y1="49" x2="250" y2="49" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="5 4"/><polyline points="190,124 190,122.7 189.9,121.4 189.8,120.1 189.7,118.9 189.5,117.6 189.3,116.3 189,115.1 188.7,113.8 188.3,112.6 187.9,111.4 187.5,110.1 187.1,108.9 186.6,107.8 186,106.6 185.4,105.4 184.8,104.3 184.2,103.2 183.5,102.1 182.8,101 182,100" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2" stroke-linejoin="round"/><circle cx="250" cy="49" r="4.5" fill="var(--fig-bleu, #2563eb)"/><circle cx="250" cy="199" r="4.5" fill="var(--text-muted, #64748b)"/><text x="260" y="43" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--fig-bleu, #2563eb)" text-anchor="start">z = a + ib</text><text x="260" y="211" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--text-muted, #64748b)" text-anchor="start">conjugué de z</text><text x="192" y="76.5" font-family="system-ui, sans-serif" font-size="16" font-weight="600" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">r</text><text x="201" y="112" font-family="system-ui, sans-serif" font-size="16" font-weight="600" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">θ</text><text x="262" y="117" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--text-main, #0f172a)" text-anchor="middle">a</text><text x="138" y="54" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--text-main, #0f172a)" text-anchor="middle">b</text></svg>

:::propriete Règles de calcul
• $z\,\overline z = |z|^2$ ;
• $\overline{z + z'} = \overline z + \overline{z'}$ et $\overline{zz'} = \overline z\;\overline{z'}$ ;
• $|zz'| = |z|\,|z'|$ ;
• inégalité triangulaire : $|z + z'| \le |z| + |z'|$ ;
• $z$ est réel si et seulement si $\overline z = z$, imaginaire pur si et seulement si $\overline z = -z$.
:::

:::methode Diviser
On multiplie en haut et en bas par le conjugué du dénominateur : si $z \neq 0$, $\dfrac{1}{z} = \dfrac{\overline z}{|z|^2}$.
:::

:::exemple
$$\frac{5}{2 + i} = \frac{5(2 - i)}{2^2 + 1^2} = 2 - i$$
Contrôle : $(2 + i)(2 - i) = 4 + 1 = 5$.
:::

:::contre-exemple Le module d'une somme
Avec $z = 1$ et $z' = i$ : $|z + z'| = |1 + i| = \sqrt 2$, alors que $|z| + |z'| = 2$. Le module se comporte bien avec les produits, pas avec les sommes.
:::`
      },
      {
        title: '5. La forme exponentielle : multiplier, c\'est tourner',
        content: r`:::definition
Pour $\theta$ réel, on pose $e^{i\theta} = \cos\theta + i\sin\theta$.

Tout complexe $z \neq 0$ s'écrit $z = re^{i\theta}$ avec $r = |z| > 0$. Le réel $\theta$ est un **argument** de $z$ : il est défini à $2\pi$ près.
:::

:::propriete
Pour $\theta$ et $\theta'$ réels, et $n$ entier relatif :
$$|e^{i\theta}| = 1 \qquad \overline{e^{i\theta}} = e^{-i\theta} \qquad e^{i\theta}e^{i\theta'} = e^{i(\theta + \theta')}$$
$$(e^{i\theta})^n = e^{in\theta} \quad \text{(formule de Moivre)}$$
:::

Pour multiplier deux complexes, on multiplie donc les modules et on additionne les arguments.

:::demonstration de la règle du produit
1. On développe $(\cos\theta + i\sin\theta)(\cos\theta' + i\sin\theta')$.
2. La partie réelle est $\cos\theta\cos\theta' - \sin\theta\sin\theta' = \cos(\theta + \theta')$.
3. La partie imaginaire est $\sin\theta\cos\theta' + \cos\theta\sin\theta' = \sin(\theta + \theta')$.
:::

:::exemple
$1 + i = \sqrt 2\, e^{i\pi/4}$, donc $(1 + i)^8 = (\sqrt 2)^8 e^{2i\pi} = 16$.
:::

:::attention L'argument et l'arctangente
Si $a > 0$, $\arctan\dfrac{b}{a}$ est un argument de $a + ib$. C'est faux si $a < 0$. Pour $z = -1 - i$, on a $\dfrac{b}{a} = 1$, mais un argument est $-\dfrac{3\pi}{4}$ et non $\dfrac{\pi}{4}$. Place toujours le point.
:::

:::propriete Formules d'Euler
$$\cos\theta = \frac{e^{i\theta} + e^{-i\theta}}{2} \qquad \sin\theta = \frac{e^{i\theta} - e^{-i\theta}}{2i}$$
:::

Elles servent à **linéariser** : remplacer une puissance de $\cos$ ou de $\sin$ par une somme sans puissance. Au concours, l'énoncé indique de les utiliser.

:::exemple Linéariser le cube du cosinus
$$\begin{aligned}
\cos^3\theta &= \frac{1}{8}\left(e^{i\theta} + e^{-i\theta}\right)^3 \\
&= \frac{1}{8}\left(e^{3i\theta} + 3e^{i\theta} + 3e^{-i\theta} + e^{-3i\theta}\right) \\
&= \frac{1}{4}\cos(3\theta) + \frac{3}{4}\cos\theta
\end{aligned}$$
Contrôle en $\theta = 0$ : $\dfrac{1}{4} + \dfrac{3}{4} = 1$.
:::`
      },
      {
        title: '6. Résoudre une équation du second degré',
        content: r`Dans $\mathbb{C}$, un discriminant négatif n'arrête plus le calcul.

:::theoreme Coefficients réels
Soit $az^2 + bz + c = 0$ avec $a$, $b$, $c$ **réels**, $a \neq 0$, et $\Delta = b^2 - 4ac$.

| Discriminant | Solutions |
| --- | --- |
| $\Delta > 0$ | deux réelles : $\dfrac{-b \pm \sqrt\Delta}{2a}$ |
| $\Delta = 0$ | une double : $-\dfrac{b}{2a}$ |
| $\Delta < 0$ | deux conjuguées : $\dfrac{-b \pm i\sqrt{-\Delta}}{2a}$ |

Dans tous les cas, la somme des solutions vaut $-\dfrac{b}{a}$ et leur produit $\dfrac{c}{a}$.
:::

:::exemple
Pour $z^2 + 2z + 5 = 0$ : $\Delta = -16$, donc $z = \dfrac{-2 \pm 4i}{2} = -1 \pm 2i$.
:::

**L'équation $z^2 = a$ avec $a$ complexe.** Si $a \neq 0$, elle a exactement deux solutions, opposées l'une de l'autre.

• Si $a = re^{i\theta}$ est sous forme exponentielle, ce sont $\pm\sqrt r\, e^{i\theta/2}$.
• Sinon, on cherche $z = x + iy$ : on égale les parties réelles, les parties imaginaires, et les modules.

:::exemple Résoudre z² = 3 + 4i
On pose $z = x + iy$. Comme $z^2 = x^2 - y^2 + 2ixy$ et $|z^2| = |3 + 4i| = 5$ :
1. $x^2 - y^2 = 3$ et $x^2 + y^2 = 5$, donc $x^2 = 4$ et $y^2 = 1$.
2. $2xy = 4 > 0$ : $x$ et $y$ ont le même signe.
3. Les solutions sont $2 + i$ et $-2 - i$. Contrôle : $(2 + i)^2 = 4 - 1 + 4i = 3 + 4i$.
:::

:::remarque Hors programme
Les équations du second degré à coefficients non réels et les racines $n$-ièmes pour $n \ge 3$ ne sont pas des attendus.
:::

:::question Pourquoi ne pas écrire la racine carrée de −4 avec le symbole √ ?
Le symbole $\sqrt{\ }$ est réservé aux réels positifs. L'équation $z^2 = -4$ a deux solutions, $2i$ et $-2i$ : aucune n'est « la » racine.
:::`
      },
      {
        title: '7. Polynômes : degré, racines, factorisation',
        content: r`$\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$. $\mathbb{K}[X]$ est l'ensemble des polynômes à coefficients dans $\mathbb{K}$, et $\mathbb{K}_n[X]$ celui des polynômes de degré au plus $n$. Deux polynômes sont égaux si et seulement s'ils ont les mêmes coefficients.

:::propriete Degré
Le polynôme nul est, par convention, de degré $-\infty$.
$$\deg(PQ) = \deg P + \deg Q$$
$$\deg(P + Q) \le \max(\deg P, \deg Q)$$
:::

:::contre-exemple Le degré d'une somme peut chuter
$(X^2 + X) + (1 - X^2) = X + 1$ : deux polynômes de degré $2$ ont une somme de degré $1$.
:::

:::theoreme Racine et factorisation
$\alpha \in \mathbb{K}$ est racine de $P$ (c'est-à-dire $P(\alpha) = 0$) si et seulement s'il existe $Q \in \mathbb{K}[X]$ tel que $P = (X - \alpha)Q$.

Conséquence : un polynôme non nul de degré $n$ a au plus $n$ racines distinctes.
:::

:::corollaire
Un polynôme de degré au plus $n$ qui a au moins $n + 1$ racines est le polynôme nul.
:::

:::methode Trouver Q sans division
On écrit $Q$ avec des coefficients inconnus, on développe $(X - \alpha)Q$ et on identifie.
:::

:::exemple
$P = X^3 - 3X + 2$ vérifie $P(1) = 0$. On cherche $P = (X - 1)(X^2 + bX + c)$. En développant : $b - 1 = 0$, $c - b = -3$ et $-c = 2$. Donc $b = 1$, $c = -2$ :
$$P = (X - 1)(X^2 + X - 2)$$
:::`
      },
      {
        title: '8. Racines multiples et théorème de d\'Alembert-Gauss',
        content: r`:::definition Multiplicité
$\alpha$ est racine d'**ordre** $m \ge 1$ de $P$ s'il existe un polynôme $Q$ tel que $P = (X - \alpha)^m Q$ et $Q(\alpha) \neq 0$. Elle est simple si $m = 1$, double si $m = 2$, multiple si $m \ge 2$.
:::

:::propriete Reconnaître une racine multiple avec la dérivée
Une racine $\alpha$ de $P$ est multiple si et seulement si $P'(\alpha) = 0$.
:::

:::demonstration
1. Comme $\alpha$ est racine, $P = (X - \alpha)Q$. On dérive : $P' = Q + (X - \alpha)Q'$, donc $P'(\alpha) = Q(\alpha)$.
2. Si $P'(\alpha) = 0$, alors $Q(\alpha) = 0$ et $Q$ se factorise par $X - \alpha$ : $P$ contient $(X - \alpha)^2$.
3. Si $P'(\alpha) \neq 0$, alors $Q(\alpha) \neq 0$ : la racine est simple.
:::

:::exemple
Pour $P = X^3 - 3X + 2$ : $P(1) = 0$ et $P'(1) = 3 - 3 = 0$, donc $1$ est racine multiple. On trouve $P = (X - 1)^2(X + 2)$. Et $P'(-2) = 9 \neq 0$ : $-2$ est simple.
:::

:::theoreme de d'Alembert-Gauss (admis)
Tout polynôme non constant de $\mathbb{C}[X]$ a au moins une racine dans $\mathbb{C}$.

Donc tout $P$ de degré $n \ge 1$ s'écrit $P = \lambda(X - \alpha_1)^{m_1}\cdots(X - \alpha_p)^{m_p}$, où $\lambda$ est le coefficient dominant, les $\alpha_k$ sont les racines distinctes et $m_1 + \dots + m_p = n$.
:::

:::propriete Polynôme à coefficients réels
Si $z$ est racine de $P$ à coefficients réels, alors $\overline z$ aussi, avec la même multiplicité.

Les racines non réelles vont donc par paires. Un polynôme réel de degré impair a au moins une racine réelle.
:::

:::exemple
$X^3 - X^2 + X - 1 = (X - 1)(X^2 + 1) = (X - 1)(X - i)(X + i)$.
:::

:::question Un polynôme réel de degré 3 peut-il avoir exactement une racine non réelle ?
Non. Si $z$ est racine, $\overline z$ l'est aussi. Il a donc zéro ou deux racines non réelles.
:::`
      }
    ],
    methods: [
      {
        title: r`Méthode : résoudre $a\cos x + b\sin x = c$`,
        example: r`Résoudre dans $\mathbb{R}$ l'équation $\cos x + \sqrt 3\sin x = 1$.`,
        steps: [
          r`**Calculer $r$.** $r = \sqrt{1^2 + (\sqrt 3)^2} = 2$.`,
          r`**Trouver l'angle.** $\cos\varphi = \frac{1}{2}$ et $\sin\varphi = \frac{\sqrt 3}{2}$, donc $\varphi = \frac{\pi}{3}$ : le membre de gauche vaut $2\cos\left(x - \frac{\pi}{3}\right)$.`,
          r`**Résoudre.** $\cos\left(x - \frac{\pi}{3}\right) = \frac{1}{2} = \cos\frac{\pi}{3}$ équivaut à $x - \frac{\pi}{3} \equiv \pm\frac{\pi}{3} \ [2\pi]$, soit $x \equiv \frac{2\pi}{3} \ [2\pi]$ ou $x \equiv 0 \ [2\pi]$.`,
          r`**Contrôler.** En $0$ : $1 + 0 = 1$. En $\frac{2\pi}{3}$ : $-\frac{1}{2} + \frac{3}{2} = 1$.`
        ]
      },
      {
        title: 'Méthode : mettre un complexe sous forme exponentielle et calculer une puissance',
        example: r`Écrire $z = 1 + i\sqrt 3$ sous forme exponentielle, puis calculer $z^6$.`,
        steps: [
          r`**Module.** $|z| = \sqrt{1 + 3} = 2$.`,
          r`**Argument.** On factorise : $z = 2\left(\frac{1}{2} + i\frac{\sqrt 3}{2}\right)$. On cherche $\theta$ tel que $\cos\theta = \frac{1}{2}$ et $\sin\theta = \frac{\sqrt 3}{2}$ : $\theta = \frac{\pi}{3}$, donc $z = 2e^{i\pi/3}$.`,
          r`**Puissance.** $z^6 = 2^6 e^{6i\pi/3} = 64e^{2i\pi} = 64$.`,
          r`**Contrôle.** $z^2 = -2 + 2i\sqrt 3$ et $z^3 = z^2 \times z = -8$, donc $z^6 = 64$.`
        ]
      },
      {
        title: r`Méthode : résoudre une équation du second degré dans $\mathbb{C}$`,
        example: r`Résoudre $z^2 + 2z + 5 = 0$ dans $\mathbb{C}$.`,
        steps: [
          r`**Discriminant.** $\Delta = 4 - 20 = -16 < 0$ et $\sqrt{-\Delta} = 4$.`,
          r`**Solutions.** $z = \dfrac{-2 \pm 4i}{2}$, soit $z_1 = -1 + 2i$ et $z_2 = -1 - 2i$.`,
          r`**Contrôle par la somme et le produit.** $z_1 + z_2 = -2 = -\frac{b}{a}$ et $z_1z_2 = 1 + 4 = 5 = \frac{c}{a}$.`
        ]
      },
      {
        title: 'Méthode : factoriser un polynôme à partir d\'une racine évidente',
        example: r`Factoriser $P = X^3 - 3X + 2$ dans $\mathbb{C}[X]$ et préciser l'ordre de chaque racine.`,
        steps: [
          r`**Chercher une racine évidente** parmi $0$, $\pm 1$, $\pm 2$. $P(1) = 1 - 3 + 2 = 0$.`,
          r`**Identifier le quotient.** $P = (X - 1)(X^2 + X - 2)$.`,
          r`**Factoriser le facteur de degré 2.** Ses racines sont $1$ et $-2$, d'où $P = (X - 1)^2(X + 2)$.`,
          r`**Lire les ordres.** $1$ est double, car $X + 2$ vaut $3 \neq 0$ en $1$. $-2$ est simple.`,
          r`**Contrôler.** La somme des ordres vaut $2 + 1 = 3 = \deg P$, et $P(0) = (-1)^2 \times 2 = 2$.`
        ]
      }
    ],
    traps: [
      r`$\arccos y$ n'est qu'une des solutions de $\cos x = y$ : il y a aussi $-\arccos y$, et toutes les valeurs à $2\pi$ près.`,
      r`$\arccos$ prend ses valeurs dans $[0 ; \pi]$, alors que $\arcsin$ prend les siennes dans $\left[-\frac{\pi}{2} ; \frac{\pi}{2}\right]$.`,
      r`Un argument n'est défini qu'à $2\pi$ près, et $\arctan\frac{b}{a}$ n'est un argument de $a + ib$ que si $a > 0$.`,
      r`En général $|z + z'| \neq |z| + |z'|$ : le module est multiplicatif, pas additif.`,
      r`Le degré d'une somme peut chuter : on n'écrit que $\deg(P + Q) \le \max(\deg P, \deg Q)$.`,
      r`Oublier la multiplicité donne une factorisation fausse : $(X - 1)^2(X + 2)$ et $(X - 1)(X + 2)$ ne sont pas égaux.`,
      r`La racine conjuguée n'est garantie que si les coefficients sont **réels** : $X - i$ a pour seule racine $i$.`
    ],
    recap: [
      r`$\cos(2a) = 2\cos^2 a - 1$, $\sin(2a) = 2\sin a\cos a$, $1 + \tan^2 a = \dfrac{1}{\cos^2 a}$.`,
      r`$a\cos x + b\sin x = \sqrt{a^2 + b^2}\cos(x - \varphi)$.`,
      r`$z\overline z = |z|^2$ : on divise en multipliant par le conjugué.`,
      r`Forme exponentielle : les modules se multiplient, les arguments s'ajoutent.`,
      r`$\Delta < 0$ avec des coefficients réels : deux solutions conjuguées $\dfrac{-b \pm i\sqrt{-\Delta}}{2a}$.`,
      r`$P(\alpha) = 0$ équivaut à « $X - \alpha$ est en facteur » ; la racine est multiple si et seulement si $P'(\alpha) = 0$.`,
      r`Dans $\mathbb{C}[X]$, un polynôme de degré $n$ a $n$ racines comptées avec leur multiplicité.`
    ],
    flashcards: [
      { q: r`Formule de $\cos(2a)$ en fonction de $\cos a$ ?`, a: r`$\cos(2a) = 2\cos^2 a - 1$.` },
      { q: r`Que vaut $1 + \tan^2 a$ ?`, a: r`$\dfrac{1}{\cos^2 a}$, quand $\cos a \neq 0$.` },
      { q: r`Écrire $a\cos x + b\sin x$ sous la forme $r\cos(x - \varphi)$ ?`, a: r`$r = \sqrt{a^2 + b^2}$, $\cos\varphi = \dfrac{a}{r}$ et $\sin\varphi = \dfrac{b}{r}$.` },
      { q: r`Dans quels intervalles $\arccos$, $\arcsin$ et $\arctan$ prennent-ils leurs valeurs ?`, a: r`$[0 ; \pi]$, $\left[-\dfrac{\pi}{2} ; \dfrac{\pi}{2}\right]$ et $\left]-\dfrac{\pi}{2} ; \dfrac{\pi}{2}\right[$.` },
      { q: r`Forme exponentielle de $i$ ?`, a: r`$i = e^{i\pi/2}$.` },
      { q: r`Inverse de $z = a + ib \neq 0$ ?`, a: r`$\dfrac{1}{z} = \dfrac{a - ib}{a^2 + b^2}$.` },
      { q: r`Solutions de $az^2 + bz + c = 0$ quand $\Delta < 0$ (coefficients réels) ?`, a: r`$\dfrac{-b \pm i\sqrt{-\Delta}}{2a}$, deux complexes conjugués.` },
      { q: r`Solutions de $z^2 = re^{i\theta}$, avec $r > 0$ ?`, a: r`$\sqrt r\,e^{i\theta/2}$ et $-\sqrt r\,e^{i\theta/2}$.` },
      { q: r`Quand dit-on que $\alpha$ est racine double de $P$ ?`, a: r`S'il existe $Q$ tel que $P = (X - \alpha)^2Q$ et $Q(\alpha) \neq 0$.` },
      { q: r`Comment voir qu'une racine $\alpha$ de $P$ est multiple sans factoriser ?`, a: r`On calcule $P'(\alpha)$ : la racine est multiple si et seulement si $P'(\alpha) = 0$.` },
      { q: r`Que dit le théorème de d'Alembert-Gauss ?`, a: r`Tout polynôme non constant de $\mathbb{C}[X]$ a au moins une racine dans $\mathbb{C}$ (théorème admis).` }
    ]
  };
})();
