/**
 * Cours veto-06 : équations différentielles. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const py = (s) => '\n\n~~~python\n'.replace(/~/g, String.fromCharCode(96)) + s + '\n' + String.fromCharCode(96).repeat(3) + '\n\n';
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['veto-06'] = {
    title: 'VB-06 : Équations différentielles',
    domain: 'Analyse',
    intro: r`Une bactérie se divise, un médicament s'élimine, une tumeur grossit de moins en moins vite. On ne connaît pas directement la quantité $y(t)$, mais on sait comment elle **varie** : on a une relation entre $y'$ et $y$.

**La question du chapitre :** comment retrouver une fonction quand on ne connaît que sa vitesse de variation ?

Tu apprendras d'abord à résoudre les équations linéaires, puis à étudier trois modèles de populations, enfin à calculer une solution approchée avec un programme.`,
    prerequis: [{ id: 'veto-05', pour: 'calculer des primitives' }, { id: 'veto-02', pour: 'résoudre l\'équation caractéristique, même avec un discriminant négatif' }],
    objectives: [
      r`Résoudre une équation linéaire du premier ordre $y' + a(x)y = f(x)$ avec une condition initiale.`,
      'Résoudre une équation linéaire du second ordre à coefficients constants sans second membre.',
      r`Trouver une solution particulière d'une équation d'ordre 2 dont le second membre $f(t)$ varie, quand sa forme est donnée.`,
      'Utiliser le principe de superposition.',
      'Suivre l\'étude guidée d\'une équation autonome : équilibres, variations, stabilité.',
      'Utiliser les modèles de Malthus, de Verhulst et de Gompertz.',
      'Appliquer et programmer la méthode d\'Euler.'
    ],
    keyPoints: [
      {
        title: '1. Premier ordre : d\'abord l\'équation sans second membre',
        content: r`Dans ce chapitre, l'inconnue est une **fonction**. Résoudre une équation différentielle, c'est trouver toutes les fonctions dérivables qui la vérifient sur un intervalle.

Soit $a$ et $f$ continues sur un intervalle $I$. On étudie
$$(E) : y' + a(x)y = f(x)$$
L'équation **homogène** associée est $(H) : y' + a(x)y = 0$.

:::theoreme Équation homogène
Soit $A$ une primitive de $a$ sur $I$. Les solutions de $(H)$ sont les fonctions $x \mapsto \lambda e^{-A(x)}$, avec $\lambda$ réel.
:::

:::demonstration
1. On pose $z(x) = y(x)e^{A(x)}$. Alors $z' = (y' + ay)e^A$.
2. Comme $e^A$ ne s'annule jamais, $y$ est solution de $(H)$ si et seulement si $z' = 0$.
3. Sur un intervalle, $z' = 0$ signifie que $z$ est constante, égale à un réel $\lambda$. Donc $y = \lambda e^{-A}$.
:::

:::exemple Une élimination
$C'(t) + 0{,}2C(t) = 0$ a pour solutions $C(t) = \lambda e^{-0{,}2t}$. Si $C(0) = 5$, alors $C(t) = 5e^{-0{,}2t}$.
:::

:::exemple Coefficient variable
$y' + 2xy = 0$ : une primitive de $2x$ est $x^2$, donc $y = \lambda e^{-x^2}$.
:::

:::attention Le signe
$y' + ay = 0$ donne $e^{-ax}$, alors que $y' = ay$ donne $e^{ax}$. Mets toujours l'équation sous la forme $y' + ay = \dots$ avant d'appliquer la formule.
:::`
      },
      {
        title: '2. Premier ordre : ajouter une solution particulière',
        content: r`:::theoreme Structure des solutions
Si $y_p$ est une solution de $(E)$, les solutions de $(E)$ sont les fonctions $y_p + \lambda e^{-A}$, avec $\lambda$ réel.

Pour $x_0 \in I$ et $y_0$ réel, il existe une **unique** solution telle que $y(x_0) = y_0$.
:::

:::idee
La différence de deux solutions de $(E)$ est une solution de $(H)$ : le second membre disparaît. Une seule solution particulière suffit donc pour les avoir toutes.
:::

**Cas constant.** Si $a \neq 0$ et $b$ sont des constantes, $y' + ay = b$ a la solution constante $\dfrac{b}{a}$. Les solutions sont $x \mapsto \dfrac{b}{a} + \lambda e^{-ax}$.

:::exemple Une perfusion
$C'(t) + 0{,}5C(t) = 2$ : la constante $4$ est solution, donc $C(t) = 4 + \lambda e^{-0{,}5t}$. Toutes les solutions se rapprochent de $4$ mg/L.
:::

**Cas général.** Si aucune solution particulière ne se voit, on fait varier la constante.

:::methode Variation de la constante
On cherche $y_p(x) = \lambda(x)e^{-A(x)}$, où $\lambda$ est maintenant une fonction. En reportant dans $(E)$, les termes en $\lambda$ se simplifient et il reste $\lambda'(x) = f(x)e^{A(x)}$. On prend une primitive.
:::

:::exemple
$y' + y = xe^{-x}$. On pose $y_p = \lambda(x)e^{-x}$ : $\lambda'(x)e^{-x} = xe^{-x}$, donc $\lambda'(x) = x$ et $\lambda(x) = \dfrac{x^2}{2}$. Les solutions sont $y = \left(\dfrac{x^2}{2} + \mu\right)e^{-x}$, avec $\mu$ réel.
:::

:::theoreme Principe de superposition
Si $y_1$ est solution avec le second membre $f_1$ et $y_2$ avec $f_2$, alors $y_1 + y_2$ est solution avec le second membre $f_1 + f_2$.
:::

Un second membre compliqué se traite donc morceau par morceau. Ce principe reste vrai au second ordre.

:::question Quand utilise-t-on la condition initiale ?
À la fin, sur la solution **complète**. L'utiliser sur la seule solution homogène donne une constante fausse.
:::`
      },
      {
        title: '3. Second ordre : l\'équation homogène',
        content: r`On étudie $ay'' + by' + cy = 0$, avec $a$, $b$, $c$ réels et $a \neq 0$. En cherchant des solutions de la forme $e^{rt}$, on obtient l'**équation caractéristique** $ar^2 + br + c = 0$.

:::theoreme
Soit $\Delta$ le discriminant de l'équation caractéristique.

| Cas | Solutions de l'équation homogène |
| --- | --- |
| $\Delta > 0$, racines $r_1 \neq r_2$ | $\lambda e^{r_1t} + \mu e^{r_2t}$ |
| $\Delta = 0$, racine double $r$ | $(\lambda + \mu t)e^{rt}$ |
| $\Delta < 0$, racines $\alpha \pm i\beta$ | $e^{\alpha t}\left(\lambda\cos(\beta t) + \mu\sin(\beta t)\right)$ |

Pour $t_0$, $y_0$ et $y_1$ réels, il existe une unique solution telle que $y(t_0) = y_0$ et $y'(t_0) = y_1$.
:::

Il faut maintenant **deux** conditions initiales : la position et la vitesse.

:::exemple Trois cas
• $y'' - 3y' + 2y = 0$ : racines $1$ et $2$, donc $\lambda e^t + \mu e^{2t}$.
• $y'' - 2y' + y = 0$ : racine double $1$, donc $(\lambda + \mu t)e^t$.
• $y'' + 2y' + 5y = 0$ : racines $-1 \pm 2i$, donc $e^{-t}(\lambda\cos 2t + \mu\sin 2t)$. Les oscillations s'amortissent.
:::

:::exemple L'oscillateur harmonique
$y'' + \omega^2y = 0$ avec $\omega > 0$ : racines $\pm i\omega$, donc $y = \lambda\cos(\omega t) + \mu\sin(\omega t)$. On peut aussi écrire $y = R\cos(\omega t - \varphi)$ : c'est la transformation du chapitre VB-02.
:::

:::attention
La partie **réelle** $\alpha$ va dans l'exponentielle, la partie **imaginaire** $\beta$ dans le cosinus et le sinus.
:::`
      },
      {
        title: '4. Second ordre avec un second membre qui varie',
        content: r`On étudie $ay'' + by' + cy = f(t)$. Comme au premier ordre : toutes les solutions sont la somme d'**une** solution particulière et des solutions homogènes.

Si $f$ est une constante $d$ et si $c \neq 0$, la constante $\dfrac{d}{c}$ convient. Sinon, l'énoncé donne la **forme** à chercher. Voici les formes habituelles.

| Second membre | Forme à essayer | Si elle est déjà solution homogène |
| --- | --- | --- |
| $e^{kt}$ | $Ae^{kt}$ | $Ate^{kt}$, puis $At^2e^{kt}$ |
| $\cos(\omega t)$ ou $\sin(\omega t)$ | $A\cos(\omega t) + B\sin(\omega t)$ | $At\cos(\omega t) + Bt\sin(\omega t)$ |

:::methode
On dérive deux fois la forme proposée, on reporte dans l'équation, puis on identifie les coefficients. On vérifie toujours en remplaçant.
:::

:::exemple Second membre exponentiel
$y'' - 3y' + 2y = e^{3t}$. Avec $y_p = Ae^{3t}$ : $(9A - 9A + 2A)e^{3t} = e^{3t}$, donc $A = \dfrac{1}{2}$. Les solutions sont $\dfrac{1}{2}e^{3t} + \lambda e^t + \mu e^{2t}$.
:::

:::exemple Quand la première forme échoue
$y'' - 3y' + 2y = e^t$. Essayer $Ae^t$ donne $0 = e^t$ : impossible, car $e^t$ est solution homogène.

On essaie $y_p = Ate^t$. Alors $y_p' = A(t+1)e^t$ et $y_p'' = A(t+2)e^t$. En reportant : $A\left[(t+2) - 3(t+1) + 2t\right] = -A = 1$, donc $y_p = -te^t$.
:::

**Un oscillateur que l'on force.** Prenons $y'' + 4y = 3\cos t$. Avec $y_p = A\cos t$, on obtient $-A + 4A = 3$, donc $y_p = \cos t$ : l'oscillation reste bornée.

:::exemple La résonance
$y'' + y = \cos t$ : on force l'oscillateur à sa propre fréquence, et $\cos t$ est déjà solution homogène. On essaie $y_p = Bt\sin t$ :
$$y_p'' = 2B\cos t - Bt\sin t$$
Donc $y_p'' + y_p = 2B\cos t$, et $B = \dfrac{1}{2}$. La solution $\dfrac{t}{2}\sin t$ a une amplitude qui grandit sans limite : c'est la **résonance**.
:::

:::question Comment résoudre y″ − 3y′ + 2y = 4 + e³ᵗ sans tout refaire ?
Par superposition. La constante $2$ correspond au second membre $4$, et $\dfrac{1}{2}e^{3t}$ à $e^{3t}$. Une solution particulière est donc $2 + \dfrac{1}{2}e^{3t}$.
:::`
      },
      {
        title: r`5. Équations autonomes $y' = F(y)$ : le modèle de Malthus`,
        content: r`Dans une équation autonome, la vitesse ne dépend que de l'état $y$, pas de la date. Le programme demande de les étudier **sur des exemples guidés** : aucune théorie générale n'est à connaître. La trame est toujours la même.

:::methode Trame d'étude
1. **Équilibres.** Si $F(y^*) = 0$, la fonction constante égale à $y^*$ est solution.
2. **Variations.** Une solution croît là où $F(y) > 0$, décroît là où $F(y) < 0$.
3. **Stabilité.** Un équilibre est stable si les solutions voisines s'en rapprochent, instable si elles s'en éloignent.
:::

L'énoncé indique ce qu'on admet, par exemple qu'une solution partie entre deux équilibres y reste.

:::definition Modèle de Malthus
Le taux de croissance par individu est une constante $r$ : $N'(t) = rN(t)$. Donc $N(t) = N_0e^{rt}$.
:::

:::propriete Temps caractéristiques
Si $r > 0$, l'effectif double tous les $\dfrac{\ln 2}{r}$. Si $r < 0$, il est divisé par deux tous les $\dfrac{\ln 2}{|r|}$ : c'est la demi-vie.
:::

:::exemple Des bactéries
Une population double toutes les $20$ minutes. Alors $r = \dfrac{\ln 2}{20} \approx 0{,}035$ par minute. En $3$ heures, il y a $9$ doublements : elle est multipliée par $2^9 = 512$.
:::

Le seul équilibre est $0$. Les solutions s'en éloignent si $r > 0$ et s'en rapprochent si $r < 0$.

:::attention Les limites du modèle
Une croissance exponentielle ne dure pas : la nourriture et la place finissent par manquer. Ce modèle n'est réaliste que sur une période courte.
:::`
      },
      {
        title: '6. Une population limitée : le modèle logistique de Verhulst',
        content: r`:::definition
Avec un taux de croissance $r > 0$ et une **capacité d'accueil** $K > 0$ :
$$N'(t) = rN(t)\left(1 - \frac{N(t)}{K}\right)$$
:::

:::idee
Quand $N$ est petit devant $K$, la parenthèse vaut presque $1$ : on retrouve Malthus. Quand $N$ approche de $K$, elle tend vers $0$ : la croissance s'arrête.
:::

<svg class="geo-svg-figure" viewBox="0 0 440 256" width="440" height="256" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Solutions de l'équation logistique en fonction du temps. Les courbes qui partent entre 0 et K montent vers la droite horizontale K ; celle qui part au-dessus de K descend vers K. La droite d'ordonnée 0 est l'autre équilibre." xmlns="http://www.w3.org/2000/svg"><defs><marker id="v06-g" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><line x1="34" y1="222" x2="404" y2="222" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#v06-g)"/><line x1="34" y1="222" x2="34" y2="12" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#v06-g)"/><text x="402" y="240" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--text-muted, #64748b)" text-anchor="middle">t</text><line x1="34" y1="86.5" x2="397.8" y2="86.5" stroke="var(--fig-vert, #047857)" stroke-width="2" stroke-dasharray="5 4"/><line x1="34" y1="222" x2="391.7" y2="222" stroke="var(--fig-rouge, #dc2626)" stroke-width="2" stroke-dasharray="5 4"/><polyline points="34,215.2 38.5,214.7 42.9,214.2 47.4,213.7 51.9,213.1 56.4,212.5 60.8,211.8 65.3,211.1 69.8,210.4 74.2,209.6 78.7,208.7 83.2,207.8 87.7,206.9 92.1,205.9 96.6,204.8 101.1,203.7 105.5,202.5 110,201.3 114.5,200 118.9,198.6 123.4,197.2 127.9,195.7 132.4,194.1 136.8,192.5 141.3,190.7 145.8,189 150.2,187.1 154.7,185.2 159.2,183.2 163.7,181.2 168.1,179.1 172.6,177 177.1,174.7 181.5,172.5 186,170.2 190.5,167.9 195,165.5 199.4,163.1 203.9,160.7 208.4,158.2 212.8,155.8 217.3,153.3 221.8,150.9 226.2,148.4 230.7,146 235.2,143.6 239.7,141.2 244.1,138.8 248.6,136.5 253.1,134.3 257.5,132.1 262,129.9 266.5,127.8 271,125.7 275.4,123.7 279.9,121.8 284.4,120 288.8,118.2 293.3,116.4 297.8,114.8 302.3,113.2 306.7,111.7 311.2,110.2 315.7,108.8 320.1,107.5 324.6,106.3 329.1,105.1 333.5,103.9 338,102.9 342.5,101.9 347,100.9 351.4,100 355.9,99.1 360.4,98.3 364.8,97.6 369.3,96.9 373.8,96.2 378.3,95.6 382.7,95 387.2,94.4 391.7,93.9" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="34,194.9 38.5,193.3 42.9,191.6 47.4,189.9 51.9,188.1 56.4,186.2 60.8,184.3 65.3,182.2 69.8,180.2 74.2,178.1 78.7,175.9 83.2,173.6 87.7,171.4 92.1,169 96.6,166.7 101.1,164.3 105.5,161.9 110,159.5 114.5,157 118.9,154.6 123.4,152.1 127.9,149.7 132.4,147.2 136.8,144.8 141.3,142.4 145.8,140 150.2,137.7 154.7,135.4 159.2,133.2 163.7,131 168.1,128.8 172.6,126.8 177.1,124.7 181.5,122.8 186,120.9 190.5,119.1 195,117.3 199.4,115.6 203.9,114 208.4,112.4 212.8,111 217.3,109.5 221.8,108.2 226.2,106.9 230.7,105.7 235.2,104.5 239.7,103.4 244.1,102.4 248.6,101.4 253.1,100.4 257.5,99.6 262,98.7 266.5,98 271,97.2 275.4,96.5 279.9,95.9 284.4,95.3 288.8,94.7 293.3,94.1 297.8,93.6 302.3,93.2 306.7,92.7 311.2,92.3 315.7,91.9 320.1,91.6 324.6,91.2 329.1,90.9 333.5,90.6 338,90.3 342.5,90.1 347,89.8 351.4,89.6 355.9,89.4 360.4,89.2 364.8,89 369.3,88.8 373.8,88.7 378.3,88.5 382.7,88.4 387.2,88.3 391.7,88.1" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="34,154.3 38.5,151.8 42.9,149.4 47.4,146.9 51.9,144.5 56.4,142.1 60.8,139.8 65.3,137.4 69.8,135.1 74.2,132.9 78.7,130.7 83.2,128.6 87.7,126.5 92.1,124.5 96.6,122.6 101.1,120.7 105.5,118.9 110,117.1 114.5,115.4 118.9,113.8 123.4,112.3 127.9,110.8 132.4,109.4 136.8,108 141.3,106.7 145.8,105.5 150.2,104.4 154.7,103.3 159.2,102.2 163.7,101.3 168.1,100.3 172.6,99.5 177.1,98.6 181.5,97.9 186,97.1 190.5,96.4 195,95.8 199.4,95.2 203.9,94.6 208.4,94.1 212.8,93.6 217.3,93.1 221.8,92.7 226.2,92.3 230.7,91.9 235.2,91.5 239.7,91.2 244.1,90.9 248.6,90.6 253.1,90.3 257.5,90 262,89.8 266.5,89.6 271,89.4 275.4,89.2 279.9,89 284.4,88.8 288.8,88.7 293.3,88.5 297.8,88.4 302.3,88.2 306.7,88.1 311.2,88 315.7,87.9 320.1,87.8 324.6,87.7 329.1,87.6 333.5,87.6 338,87.5 342.5,87.4 347,87.4 351.4,87.3 355.9,87.2 360.4,87.2 364.8,87.1 369.3,87.1 373.8,87.1 378.3,87 382.7,87 387.2,87 391.7,86.9" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="34,25.5 38.5,31.5 42.9,36.8 47.4,41.4 51.9,45.5 56.4,49.2 60.8,52.5 65.3,55.4 69.8,58 74.2,60.4 78.7,62.5 83.2,64.5 87.7,66.3 92.1,67.9 96.6,69.3 101.1,70.7 105.5,71.9 110,73 114.5,74.1 118.9,75 123.4,75.9 127.9,76.7 132.4,77.4 136.8,78.1 141.3,78.7 145.8,79.3 150.2,79.8 154.7,80.3 159.2,80.8 163.7,81.2 168.1,81.6 172.6,81.9 177.1,82.3 181.5,82.6 186,82.8 190.5,83.1 195,83.4 199.4,83.6 203.9,83.8 208.4,84 212.8,84.2 217.3,84.3 221.8,84.5 226.2,84.6 230.7,84.8 235.2,84.9 239.7,85 244.1,85.1 248.6,85.2 253.1,85.3 257.5,85.4 262,85.5 266.5,85.5 271,85.6 275.4,85.7 279.9,85.7 284.4,85.8 288.8,85.8 293.3,85.9 297.8,85.9 302.3,86 306.7,86 311.2,86 315.7,86.1 320.1,86.1 324.6,86.1 329.1,86.2 333.5,86.2 338,86.2 342.5,86.2 347,86.3 351.4,86.3 355.9,86.3 360.4,86.3 364.8,86.3 369.3,86.3 373.8,86.3 378.3,86.4 382.7,86.4 387.2,86.4 391.7,86.4" fill="none" stroke="var(--fig-violet, #7c3aed)" stroke-width="2.2" stroke-linejoin="round"/><text x="20" y="91.5" font-family="system-ui, sans-serif" font-size="16" font-weight="600" fill="var(--fig-vert, #047857)" text-anchor="middle">K</text><text x="20" y="227" font-family="system-ui, sans-serif" font-size="16" font-weight="600" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">0</text><text x="323.8" y="72.5" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--fig-vert, #047857)" text-anchor="middle">équilibre stable</text><text x="132.7" y="242" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">équilibre instable</text></svg>

Les équilibres sont $0$ et $K$. Le second membre est positif entre $0$ et $K$, négatif au-dessus de $K$.

:::theoreme Solution explicite
Pour $N_0 > 0$ :
$$N(t) = \frac{K}{1 + \left(\frac{K}{N_0} - 1\right)e^{-rt}}$$
:::

:::demonstration guidée, en admettant que N ne s'annule pas
1. On pose $z = \dfrac{1}{N}$. Alors $z' = -\dfrac{N'}{N^2} = -\dfrac{r}{N} + \dfrac{r}{K} = -rz + \dfrac{r}{K}$.
2. C'est une équation linéaire : $z(t) = \dfrac{1}{K} + \lambda e^{-rt}$, avec $\lambda = \dfrac{1}{N_0} - \dfrac{1}{K}$.
3. On revient à $N = \dfrac{1}{z}$ et on multiplie en haut et en bas par $K$.
:::

Dans tous les cas, $N(t) \to K$. Donc $K$ est **stable** et $0$ est **instable**.

:::exemple Des poissons dans un étang
$K = 1\,000$, $N_0 = 100$, $r = 0{,}5$ par an : $N(t) = \dfrac{1\,000}{1 + 9e^{-0{,}5t}}$. L'effectif atteint $500$ quand $9e^{-0{,}5t} = 1$, soit $t = 2\ln 9 \approx 4{,}4$ ans.
:::

:::exemple Ajouter un prélèvement constant
On pêche $16$ unités par an dans une population qui vérifie $N' = N\left(1 - \dfrac{N}{100}\right) - 16$. Les équilibres vérifient $N^2 - 100N + 1\,600 = 0$ : ce sont $20$ et $80$.

Le second membre est positif entre $20$ et $80$, négatif en dehors. Donc $80$ est stable et $20$ instable : sous $20$, la population décline jusqu'à disparaître.
:::

:::question Pour quel effectif la croissance logistique est-elle la plus rapide ?
$N\left(1 - \dfrac{N}{K}\right)$ est maximal pour $N = \dfrac{K}{2}$. La vitesse vaut alors $\dfrac{rK}{4}$.
:::`
      },
      {
        title: '7. La croissance d\'un organe ou d\'une tumeur : le modèle de Gompertz',
        content: r`:::definition
Avec $r > 0$, $K > 0$ et $N > 0$ :
$$N'(t) = rN(t)\ln\left(\frac{K}{N(t)}\right)$$
:::

Sur $]0 ; +\infty[$, le seul équilibre est $K$, car $\ln\dfrac{K}{N} = 0$ équivaut à $N = K$. Le second membre est positif si $N < K$, négatif si $N > K$.

:::theoreme Solution explicite
Pour $N_0 > 0$ :
$$N(t) = K\exp\left(\ln\left(\frac{N_0}{K}\right)e^{-rt}\right)$$
:::

:::demonstration guidée
1. On pose $z = \ln\dfrac{N}{K}$. Alors $z' = \dfrac{N'}{N} = r\ln\dfrac{K}{N} = -rz$.
2. Donc $z(t) = z(0)e^{-rt}$, avec $z(0) = \ln\dfrac{N_0}{K}$.
3. On revient à $N = Ke^z$.
:::

Comme $z(t) \to 0$, on a $N(t) \to K$ pour tout $N_0 > 0$ : l'équilibre $K$ est stable.

| | Verhulst | Gompertz |
| --- | --- | --- |
| Équilibres | $0$ et $K$ | $K$ |
| Fonction auxiliaire | $z = \dfrac{1}{N}$ | $z = \ln\dfrac{N}{K}$ |
| Équation de $z$ | $z' = -rz + \dfrac{r}{K}$ | $z' = -rz$ |
| Vitesse maximale en | $\dfrac{K}{2}$ | $\dfrac{K}{e}$ |

:::exemple La vitesse maximale
Pour Gompertz, on étudie $g(N) = rN\ln\dfrac{K}{N}$. Sa dérivée est $r\left(\ln\dfrac{K}{N} - 1\right)$ : elle s'annule en $N = \dfrac{K}{e} \approx 0{,}37K$. La vitesse maximale vaut $\dfrac{rK}{e}$. Le ralentissement commence plus tôt que dans le modèle logistique.
:::

:::question Une solution partie de N₀ < K atteint-elle K un jour ?
Non : $z(t) = z(0)e^{-rt}$ n'est jamais nul. La solution s'approche de $K$ aussi près qu'on veut, sans l'atteindre.
:::`
      },
      {
        title: '8. Calculer une solution approchée : la méthode d\'Euler',
        content: r`Beaucoup d'équations ne se résolvent pas avec une formule. On avance alors par petits pas, en suivant la tangente.

:::methode Euler
Pour $y' = F(y)$, $y(t_0) = y_0$ et un pas $h > 0$ :
$$y_{n+1} = y_n + hF(y_n) \qquad t_n = t_0 + nh$$
$y_n$ est une valeur approchée de $y(t_n)$. L'énoncé rappelle cette relation.
:::

:::idee
Entre $t$ et $t + h$, on fait comme si la vitesse restait celle du départ. On a remplacé $y'(t)$ par $\dfrac{y(t+h) - y(t)}{h}$.
:::

<svg class="geo-svg-figure" viewBox="0 0 410 240" width="410" height="240" style="width:100%; max-width:410px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Méthode d'Euler pour y prime égale y avec un pas de un demi : la ligne brisée part du point (0 ; 1), passe par 1,5 puis 2,25, 3,375 et 5,06, et reste au-dessous de la courbe exacte de l'exponentielle." xmlns="http://www.w3.org/2000/svg"><defs><marker id="v06b-g" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><line x1="34" y1="212" x2="374" y2="212" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#v06b-g)"/><line x1="34" y1="212" x2="34" y2="12" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#v06b-g)"/><text x="372" y="230" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--text-muted, #64748b)" text-anchor="middle">t</text><polyline points="34,187 37.9,186.4 41.8,185.7 45.8,185 49.7,184.3 53.6,183.6 57.5,182.9 61.5,182.1 65.4,181.4 69.3,180.6 73.2,179.8 77.1,179 81.1,178.1 85,177.2 88.9,176.3 92.8,175.4 96.7,174.5 100.7,173.5 104.6,172.5 108.5,171.5 112.4,170.5 116.4,169.4 120.3,168.3 124.2,167.2 128.1,166 132,164.9 136,163.6 139.9,162.4 143.8,161.1 147.7,159.8 151.6,158.5 155.6,157.1 159.5,155.7 163.4,154.2 167.3,152.8 171.3,151.2 175.2,149.7 179.1,148.1 183,146.4 186.9,144.7 190.9,143 194.8,141.2 198.7,139.4 202.6,137.6 206.5,135.6 210.5,133.7 214.4,131.7 218.3,129.6 222.2,127.5 226.2,125.3 230.1,123.1 234,120.8 237.9,118.5 241.8,116.1 245.8,113.6 249.7,111.1 253.6,108.5 257.5,105.8 261.5,103.1 265.4,100.3 269.3,97.4 273.2,94.5 277.1,91.4 281.1,88.3 285,85.2 288.9,81.9 292.8,78.6 296.7,75.1 300.7,71.6 304.6,68 308.5,64.3 312.4,60.5 316.4,56.6 320.3,52.6 324.2,48.5 328.1,44.3 332,40 336,35.6 339.9,31.1 343.8,26.4 347.7,21.6" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4" stroke-linejoin="round"/><polyline points="34,187 111.3,174.5 188.5,155.8 265.8,127.6 343.1,85.4" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2" stroke-linejoin="round"/><circle cx="34" cy="187" r="4" fill="var(--fig-rouge, #dc2626)"/><circle cx="111.3" cy="174.5" r="4" fill="var(--fig-rouge, #dc2626)"/><circle cx="188.5" cy="155.8" r="4" fill="var(--fig-rouge, #dc2626)"/><circle cx="265.8" cy="127.6" r="4" fill="var(--fig-rouge, #dc2626)"/><circle cx="343.1" cy="85.4" r="4" fill="var(--fig-rouge, #dc2626)"/><line x1="111.3" y1="208" x2="111.3" y2="216" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><text x="111.3" y="231" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="middle">0,5</text><line x1="188.5" y1="208" x2="188.5" y2="216" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><text x="188.5" y="231" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="middle">1</text><line x1="265.8" y1="208" x2="265.8" y2="216" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><text x="265.8" y="231" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="middle">1,5</text><line x1="343.1" y1="208" x2="343.1" y2="216" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><text x="341.1" y="231" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="middle">2</text><text x="238" y="64.5" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">solution exacte</text><text x="324.5" y="147" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">Euler</text><text x="22" y="192" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--text-main, #0f172a)" text-anchor="middle">1</text></svg>

:::exemple
Pour $y' = y$, $y(0) = 1$ et $h = 0{,}5$ : $y_{n+1} = 1{,}5y_n$. On obtient $1{,}5$ puis $2{,}25$ en $t = 1$. La vraie valeur est $e \approx 2{,}72$. Avec $h = 0{,}1$, on trouve $1{,}1^{10} \approx 2{,}59$ : un pas plus petit améliore le résultat.
:::

Le programme garde toutes les valeurs dans deux listes, pour tracer la courbe :` + py(`def euler(F, t0, y0, h, n):
    t, y = t0, y0
    T, Y = [t], [y]
    for k in range(n):
        y = y + h * F(y)
        t = t + h
        T.append(t)
        Y.append(y)
    return T, Y`) + r`:::attention Un pas trop grand peut tout fausser
Pour $y' = -3y$, $y(0) = 1$ et $h = 1$, Euler donne $y_{n+1} = -2y_n$ : les valeurs $1, -2, 4, -8, \dots$ explosent, alors que la vraie solution $e^{-3t}$ tend vers $0$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : résoudre une équation du premier ordre à coefficient variable',
        example: r`Résoudre sur $\mathbb{R}$ : $y' + 2xy = 2x$, avec $y(0) = 0$.`,
        steps: [
          r`**Homogène.** Une primitive de $2x$ est $x^2$ : les solutions homogènes sont $\lambda e^{-x^2}$.`,
          r`**Solution particulière.** La constante $1$ convient, car $0 + 2x \times 1 = 2x$. Donc $y(x) = 1 + \lambda e^{-x^2}$.`,
          r`**Condition initiale.** $y(0) = 1 + \lambda = 0$ donne $\lambda = -1$, d'où $y(x) = 1 - e^{-x^2}$.`,
          r`**Contrôle.** $y' = 2xe^{-x^2}$, et $y' + 2xy = 2xe^{-x^2} + 2x - 2xe^{-x^2} = 2x$.`
        ]
      },
      {
        title: 'Méthode : résoudre une équation du second ordre avec conditions initiales',
        example: r`Résoudre $y'' - 3y' + 2y = 4$ avec $y(0) = 0$ et $y'(0) = 1$.`,
        steps: [
          r`**Homogène.** $r^2 - 3r + 2 = 0$ a pour racines $1$ et $2$ : $\lambda e^t + \mu e^{2t}$.`,
          r`**Solution particulière.** La constante $\frac{4}{2} = 2$, donc $y(t) = \lambda e^t + \mu e^{2t} + 2$.`,
          r`**Conditions initiales.** $\lambda + \mu + 2 = 0$ et $\lambda + 2\mu = 1$, d'où $\mu = 3$ et $\lambda = -5$.`,
          r`**Conclure et contrôler.** $y(t) = -5e^t + 3e^{2t} + 2$ : $y(0) = 0$ et $y'(0) = -5 + 6 = 1$.`
        ]
      },
      {
        title: 'Méthode : traiter un second membre sinusoïdal',
        example: r`Résoudre $y'' + 2y' + 2y = 5\cos t$, en cherchant une solution $A\cos t + B\sin t$.`,
        steps: [
          r`**Dériver la forme donnée.** $y_p' = -A\sin t + B\cos t$ et $y_p'' = -A\cos t - B\sin t$.`,
          r`**Reporter et regrouper.** On obtient $(A + 2B)\cos t + (B - 2A)\sin t = 5\cos t$.`,
          r`**Identifier.** $A + 2B = 5$ et $B = 2A$, donc $A = 1$ et $B = 2$ : $y_p = \cos t + 2\sin t$.`,
          r`**Ajouter l'homogène.** $r^2 + 2r + 2 = 0$ a pour racines $-1 \pm i$ : $y = \cos t + 2\sin t + e^{-t}(\lambda\cos t + \mu\sin t)$.`,
          r`**Interpréter.** Le terme en $e^{-t}$ s'éteint. À long terme, il reste une oscillation d'amplitude $\sqrt{1^2 + 2^2} = \sqrt 5$.`
        ]
      },
      {
        title: 'Méthode : mener une étude guidée d\'équation autonome',
        example: r`Étudier les solutions de $y' = y(2 - y)$ telles que $0 < y(0) < 2$. On admet que $y$ ne s'annule pas et on pose $z = \dfrac{1}{y}$.`,
        steps: [
          r`**Équilibres et signe.** $F(y) = y(2 - y)$ s'annule en $0$ et $2$. Elle est positive entre les deux, négative au-dessus de $2$.`,
          r`**Fonction auxiliaire.** $z' = -\frac{y'}{y^2} = -\frac{2 - y}{y} = -2z + 1$, donc $z(t) = \frac{1}{2} + \lambda e^{-2t}$ avec $\lambda = \frac{1}{y(0)} - \frac{1}{2} > 0$.`,
          r`**Revenir à $y$.** $z$ décroît vers $\frac{1}{2}$ en restant au-dessus. Donc $y = \frac{1}{z}$ croît vers $2$ en restant au-dessous.`,
          r`**Conclure.** Ces solutions s'éloignent de $0$, qui est instable, et se rapprochent de $2$. Comme $F < 0$ au-dessus de $2$, cet équilibre est stable.`
        ]
      },
      {
        title: 'Méthode : modéliser une perfusion',
        example: r`Une substance est perfusée à débit constant. Sa concentration vérifie $C'(t) = -0{,}5C(t) + 2$ (mg/L, heures) et $C(0) = 0$. Déterminer $C(t)$ et la concentration d'équilibre.`,
        steps: [
          r`**Mettre en forme.** $C' + 0{,}5C = 2$ a pour solutions $C(t) = \frac{2}{0{,}5} + \lambda e^{-0{,}5t} = 4 + \lambda e^{-0{,}5t}$.`,
          r`**Condition initiale.** $4 + \lambda = 0$, donc $C(t) = 4\left(1 - e^{-0{,}5t}\right)$.`,
          r`**Interpréter.** $C(t) \to 4$ : la concentration se stabilise à $4$ mg/L.`
        ]
      },
      {
        title: 'Méthode : traiter le modèle de Gompertz question par question',
        example: r`Un effectif vérifie $N' = (\ln 2)\,N\ln\left(\dfrac{1\,000}{N}\right)$, avec $N(0) = 1\,000\,e^{-4}$. En posant $z = \ln\left(\dfrac{N}{1\,000}\right)$, calculer $N(3)$ et la limite de $N$.`,
        steps: [
          r`**Équation de $z$.** $z' = \frac{N'}{N} = (\ln 2)\ln\frac{1\,000}{N} = -(\ln 2)z$.`,
          r`**Résoudre.** $z(0) = -4$, donc $z(t) = -4e^{-t\ln 2} = -4 \times 2^{-t}$.`,
          r`**Revenir à $N$.** $z(3) = -\frac{1}{2}$, donc $N(3) = 1\,000\,e^{-1/2} \approx 606{,}5$.`,
          r`**Limite.** $z(t) \to 0$, donc $N(t) \to 1\,000$.`
        ]
      },
      {
        title: 'Méthode : appliquer la méthode d\'Euler à la main',
        example: r`Pour $y' = y\left(1 - \dfrac{y}{10}\right)$, $y(0) = 2$ et $h = 0{,}5$, calculer $y_1$ et $y_2$.`,
        steps: [
          r`**Premier pas.** $F(2) = 2 \times 0{,}8 = 1{,}6$, donc $y_1 = 2 + 0{,}5 \times 1{,}6 = 2{,}8$.`,
          r`**Deuxième pas.** $F(2{,}8) = 2{,}8 \times 0{,}72 = 2{,}016$, donc $y_2 = 2{,}8 + 0{,}5 \times 2{,}016 = 3{,}808$.`,
          r`**Contrôle.** Les valeurs augmentent et restent sous l'équilibre $10$ : c'est cohérent avec le modèle.`
        ]
      }
    ],
    traps: [
      r`Signe : $y' + ay = 0$ donne $e^{-ax}$, alors que $y' = ay$ donne $e^{ax}$.`,
      r`La condition initiale s'applique à la solution complète, jamais à la seule solution homogène.`,
      r`Second ordre, $\Delta < 0$ : la partie réelle va dans l'exponentielle, la partie imaginaire dans $\cos$ et $\sin$.`,
      r`Si le second membre est déjà une solution homogène, la forme simple échoue : on multiplie par $t$.`,
      r`Avec un second membre $\cos t$, garde en général **les deux** termes $A\cos t + B\sin t$.`,
      r`Dans les modèles de Verhulst et de Gompertz, une solution non constante n'atteint jamais $K$ en un temps fini.`,
      r`Dans la méthode d'Euler, $F$ se recalcule en $y_n$ à chaque pas, pas en $y_0$.`
    ],
    recap: [
      r`Premier ordre : $\lambda e^{-A(x)}$, plus une solution particulière, plus la condition initiale.`,
      r`Solution particulière : constante, ou forme donnée, ou variation de la constante.`,
      r`Second ordre : équation caractéristique, trois cas selon $\Delta$.`,
      r`Superposition : on traite chaque morceau du second membre séparément.`,
      r`Résonance : le second membre est solution homogène, on multiplie la forme par $t$.`,
      r`Malthus : $N_0e^{rt}$. Verhulst : poser $\dfrac{1}{N}$. Gompertz : poser $\ln\dfrac{N}{K}$.`,
      r`Équilibre : $F(y^*) = 0$. Le signe de $F$ autour donne la stabilité.`,
      r`Euler : $y_{n+1} = y_n + hF(y_n)$.`
    ],
    flashcards: [
      { q: r`Solutions de $y' + ay = 0$ ($a$ constante) ?`, a: r`$x \mapsto \lambda e^{-ax}$, avec $\lambda$ réel.` },
      { q: r`Variation de la constante : que vaut $\lambda'(x)$ pour $y' + a(x)y = f(x)$ ?`, a: r`$\lambda'(x) = f(x)e^{A(x)}$, où $A$ est une primitive de $a$.` },
      { q: r`Solutions de $y'' + 4y = 0$ ?`, a: r`$t \mapsto \lambda\cos(2t) + \mu\sin(2t)$.` },
      { q: r`Solutions de $y'' - 2y' + y = 0$ ?`, a: r`$t \mapsto (\lambda + \mu t)e^t$ (racine double $1$).` },
      { q: r`Que dit le principe de superposition ?`, a: r`La somme de solutions pour $f_1$ et $f_2$ est solution pour $f_1 + f_2$.` },
      { q: r`Forme à essayer pour $y'' + y = \cos t$ ?`, a: r`$t(A\cos t + B\sin t)$, car $\cos t$ est déjà solution homogène. On trouve $\dfrac{t}{2}\sin t$.` },
      { q: r`Équilibres du modèle logistique et leur stabilité ?`, a: r`$0$ instable et $K$ stable.` },
      { q: r`Temps de doublement dans le modèle $N' = rN$ ($r > 0$) ?`, a: r`$\dfrac{\ln 2}{r}$.` },
      { q: r`Modèle de Gompertz $N' = rN\ln\frac{K}{N}$ : quelle fonction poser, et que vérifie-t-elle ?`, a: r`$z = \ln\frac{N}{K}$, qui vérifie $z' = -rz$.` },
      { q: r`Relation de la méthode d'Euler pour $y' = F(y)$ et le pas $h$ ?`, a: r`$y_{n+1} = y_n + hF(y_n)$.` }
    ]
  };
})();
