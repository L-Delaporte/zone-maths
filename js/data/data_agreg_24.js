/**
 * Agrégation externe, chapitre 24 : épreuve de modélisation, option B (calcul scientifique).
 * Cours, développements rédigés, exercices et textes de modélisation (métadonnées : js/data/chapters_agreg.js).
 * Textes en String.raw : les commandes LaTeX s'écrivent avec une seule barre oblique inverse.
 * Les programmes Python cités ont été exécutés ; les valeurs affichées dans le texte en proviennent.
 * Contenu original.
 */
(function () {
  const r = String.raw;
  const id = 'agreg-24';
  const PY = (...lines) => '\n\n```python\n' + lines.join('\n') + '\n```\n\n';

  const COURSE = {
    title: 'AG-24 : Modélisation, option B : calcul scientifique',
    domain: 'Modélisation',
    scope: 'externe',
    intro: r`Une barre refroidit, une corde se déforme, un signal est bruité : l'option B demande de passer du phénomène à l'équation, puis de l'équation au programme, sans perdre de vue la question posée.

**Une idée domine le chapitre :** un schéma numérique converge s'il est *consistant* (il ressemble à l'équation) et *stable* (il n'amplifie pas les erreurs). Les trois développements sont rédigés comme à l'oral : question, modèle, démonstration, programme, critique.`,
    prerequis: [
      { id: 'agreg-22', pour: r`systèmes linéaires, méthode de Newton, schéma d'Euler` },
      { id: 'agreg-16', pour: r`équations différentielles` },
      { id: 'agreg-15', pour: r`extrema libres et liés` },
      { id: 'agreg-13', pour: r`espaces de Hilbert, théorème de Riesz` },
      { id: 'agreg-19', pour: r`séries et transformation de Fourier` }
    ],
    objectives: [
      r`Conduire une étude complète : question concrète, modèle, preuve, programme, critique et retour au problème.`,
      r`Comparer le coût et les limites des méthodes directes et itératives.`,
      r`Construire un schéma aux différences finies et étudier sa consistance, sa stabilité et sa convergence.`,
      r`Résoudre les équations de transport, de la chaleur et des ondes en dimension un.`,
      r`Utiliser le théorème de Lax-Milgram, le théorème des extrema liés et la transformée de Fourier rapide.`
    ],
    keyPoints: [
      {
        title: `1. L'épreuve et la démarche`,
        content: r`L'épreuve comporte quatre heures de préparation, avec un ordinateur, sur un texte choisi parmi deux. L'interrogation dure une heure : un exposé de 35 minutes au plus, puis un échange. L'exposé part du **texte**, pas d'un chapitre de cours.

:::methode Un traitement complet, en cinq temps
**1. Question.** Que cherche-t-on à prévoir ou à décider ? Quelles sont les grandeurs et leurs unités ?
**2. Modèle.** Quelles lois utilise-t-on ? Quelles simplifications fait-on ? Quel est le rôle de chaque paramètre ?
**3. Mathématiques.** On démontre un petit nombre de résultats choisis, avec des hypothèses vérifiées dans la situation étudiée.
**4. Illustration.** Un programme court, dont chaque sortie est commentée. On compare à une solution exacte ou à une propriété démontrée, et on fait varier un paramètre.
**5. Critique.** Que néglige-t-on ? Dans quel domaine le modèle est-il crédible ? Que répond-on finalement à la question posée ?
:::

:::attention
Une simulation ne remplace pas une preuve, et une preuve ne remplace pas l'interprétation. Une figure doit avoir des axes nommés et un message.
:::`
      },
      {
        title: '2. Systèmes linéaires : coûts et choix',
        content: r`On compte les opérations sur les flottants, pour une matrice $n \times n$ ; seul le terme dominant est indiqué.

| Méthode | Matrice | Coût |
|:---|:---|:---|
| Pivot de Gauss, LU | pleine | $\frac{2}{3}n^3$ |
| Cholesky | symétrique définie positive | $\frac{1}{3}n^3$ |
| Résolution avec $L$ et $U$ connues | pleine | $2n^2$ |
| LU sans échange | tridiagonale | $8n$ |
| LU sans échange | bande de demi-largeur $p \ll n$ | $2np^2$ |
| Une itération (Jacobi, Gauss-Seidel, gradient) | $s$ coefficients non nuls | de l'ordre de $2s$ |

:::exemple Ordres de grandeur
Pour $n = 10^4$, une factorisation LU pleine demande environ $6{,}7 \times 10^{11}$ opérations ; un système tridiagonal de même taille, $8 \times 10^4$. Reconnaître la structure de la matrice change tout.
:::

:::methode Choisir
• Plusieurs systèmes avec la même matrice : on factorise **une seule fois**. C'est le cas d'un schéma implicite à pas constant.
• Grande matrice creuse : la factorisation remplit les zéros à l'intérieur de la bande ; une méthode itérative conserve la structure.
:::

:::attention Conditionnement
L'erreur relative sur la solution est contrôlée par $\operatorname{cond}(A)$ fois l'erreur relative sur les données. Pour le laplacien discret en dimension un, $\operatorname{cond}_2$ croît comme $\frac{4}{\pi^2 h^2}$ : raffiner le maillage dégrade le conditionnement et ralentit Jacobi et le gradient.
:::`
      },
      {
        title: '3. Équations non linéaires et systèmes',
        content: r`:::theoreme Deux méthodes
• **Picard** : $x_{k+1} = g(x_k)$, avec $g$ contractante sur un fermé stable non vide d'un espace complet. Convergence linéaire, garantie dans toute la zone stable.
• **Newton** : on résout $dF(x_k)(h_k) = -F(x_k)$, puis $x_{k+1} = x_k + h_k$. Si $F$ est $\mathcal{C}^2$ et si $dF(a)$ est inversible au zéro $a$, la convergence est quadratique, mais seulement pour $x_0$ assez proche de $a$.
:::

Une étape de Newton coûte un système linéaire, plus l'évaluation de la jacobienne. Une bonne stratégie consiste à approcher le zéro par une méthode sûre, puis à terminer par Newton.

:::methode Mettre l'ordre en évidence
Tracer $\ln e_{k+1}$ en fonction de $\ln e_k$, où $e_k$ est l'erreur. Pour une méthode d'ordre $p$, les points s'alignent sur une droite de pente $p$.
:::

:::exemple Un pas de schéma implicite
Pour $y' = f(t, y)$, le schéma d'Euler implicite demande à chaque pas de résoudre $z = y_n + hf(t_{n+1}, z)$. Si $f$ est $L$-lipschitzienne en $y$ et $hL < 1$, l'application $z \mapsto y_n + hf(t_{n+1}, z)$ est contractante : l'équation a une unique solution, donnée par Picard.
:::`
      },
      {
        title: '4. Équations différentielles : théorie et schémas',
        content: r`:::theoreme Théorème de Cauchy-Lipschitz
Soit $I$ un intervalle ouvert, $\Omega$ un ouvert de $\mathbb{R}^m$ et $f : I \times \Omega \to \mathbb{R}^m$ continue et localement lipschitzienne par rapport à la seconde variable (par exemple $\mathcal{C}^1$).
• Pour tout $(t_0, y^0) \in I \times \Omega$, il existe une unique solution maximale de $y' = f(t, y)$, $y(t_0) = y^0$.
• Si elle cesse d'exister avant la borne supérieure de $I$, elle sort de tout compact de $\Omega$.
:::

:::exemple Positivité d'un effectif
Pour $y' = y(1 - y)$ et $y(0) \in ]0 ; 1[$, les solutions constantes $0$ et $1$ servent de **barrières** : deux solutions distinctes ne se rencontrent pas. Donc $0 < y(t) < 1$ pour tout $t$, et la solution est définie sur $\mathbb{R}$.
:::

| Schéma, pas $h$ | Formule | Ordre |
|:---|:---|:---|
| Euler explicite | $y_{n+1} = y_n + hf(t_n, y_n)$ | $1$ |
| Euler implicite | $y_{n+1} = y_n + hf(t_{n+1}, y_{n+1})$ | $1$ |
| Crank-Nicolson | $y_{n+1} = y_n + \frac{h}{2}\big(f(t_n, y_n) + f(t_{n+1}, y_{n+1})\big)$ | $2$ |
| Runge-Kutta classique | quatre évaluations de $f$ par pas | $4$ |

:::definition Problème raide
Pour $y' = My$ avec $M$ diagonalisable de valeurs propres réelles strictement négatives, le schéma explicite impose $h < \frac{2}{\max|\lambda|}$ pour que toutes les solutions tendent vers $0$. Cette contrainte subsiste même quand la composante rapide a disparu depuis longtemps : le problème est dit **raide**.
:::

Les schémas implicites n'ont pas cette contrainte. La routine $\texttt{scipy.integrate.solve\_ivp}$ adapte son pas ; sa méthode par défaut est explicite, d'ordre $5$. Pour un problème raide, on choisit une méthode implicite.

:::question Les valeurs propres de $M$ sont $-1$ et $-1000$. Combien de pas d'Euler explicite faut-il au moins pour aller de $t = 0$ à $t = 10$ ?
Il faut $h < \frac{2}{1000}$, donc plus de $5000$ pas, alors que la solution ne varie bientôt plus que comme $e^{-t}$.
:::`
      },
      {
        title: '5. Problèmes elliptiques et théorème de Lax-Milgram',
        content: r`:::theoreme Théorème de Lax-Milgram
Soit $H$ un espace de Hilbert réel, $\ell$ une forme linéaire continue et $a$ une forme bilinéaire sur $H$ telle que :
• $a$ est **continue** : $|a(u, v)| \leq C\|u\|\,\|v\|$ ;
• $a$ est **coercive** : $a(u, u) \geq \alpha\|u\|^2$ avec $\alpha > 0$.

Il existe un unique $u \in H$ tel que $a(u, v) = \ell(v)$ pour tout $v \in H$, et $\|u\| \leq \frac{\|\ell\|}{\alpha}$. Si $a$ est symétrique, $u$ est l'unique minimum de $J(v) = \frac{1}{2}a(v, v) - \ell(v)$.
:::

:::demonstration
1. **Traduction.** À $u$ fixé, $v \mapsto a(u, v)$ est linéaire et continue. D'après le théorème de Riesz, il existe un unique $Au \in H$ tel que $a(u, v) = \langle Au, v\rangle$ pour tout $v$, et un unique $f \in H$ tel que $\ell(v) = \langle f, v\rangle$. L'application $A$ est linéaire, avec $\|Au\| \leq C\|u\|$. L'équation s'écrit $Au = f$.
2. **Point fixe.** Pour $\rho > 0$, $Au = f$ équivaut à $T(u) = u$, où $T(u) = u - \rho(Au - f)$.
3. **Contraction.** Pour $w = u_1 - u_2$,
$$\|T(u_1) - T(u_2)\|^2 = \|w\|^2 - 2\rho\,a(w, w) + \rho^2\|Aw\|^2 \leq (1 - 2\rho\alpha + \rho^2C^2)\|w\|^2.$$
Pour $0 < \rho < \frac{2\alpha}{C^2}$, le facteur est strictement inférieur à $1$. L'espace $H$ étant complet, $T$ a un unique point fixe.
4. **Majoration.** $\alpha\|u\|^2 \leq a(u, u) = \ell(u) \leq \|\ell\|\,\|u\|$.
5. **Cas symétrique.** $J(u + v) = J(u) + a(u, v) - \ell(v) + \frac12a(v, v) \geq J(u) + \frac\alpha2\|v\|^2$ : $u$ est l'unique minimum.
:::

:::exemple Un problème aux limites
Soit $c \in L^\infty(0, 1)$ avec $c \geq 0$, et $f \in L^2(0, 1)$. On cherche $u$ tel que $-u'' + cu = f$ et $u(0) = u(1) = 0$. Sur $H = H^1_0(0, 1)$, on pose
$$a(u, v) = \int_0^1 (u'v' + cuv), \qquad \ell(v) = \int_0^1 fv.$$
La coercivité vient de l'**inégalité de Poincaré** $\|v\|_{L^2} \leq \frac{1}{\pi}\|v'\|_{L^2}$. On obtient une unique solution faible. Elle appartient à $H^2(0, 1)$, et elle est de classe $\mathcal{C}^2$ si $c$ et $f$ sont continues.
:::

:::contre-exemple Sans coercivité, l'existence peut échouer
$-u'' - \pi^2u = 1$ avec $u(0) = u(1) = 0$ n'a pas de solution. En multipliant par $\sin(\pi x)$ et en intégrant deux fois par parties, le membre de gauche donne $0$, et le membre de droite $\frac2\pi$.
:::

:::attention Problème aux limites, pas problème de Cauchy
Les conditions sont imposées aux **deux** extrémités : on ne peut pas avancer pas à pas depuis $x = 0$, il faut résoudre un système.
:::`
      },
      {
        title: '6. Différences finies et laplacien discret',
        content: r`Sur $[0 ; 1]$, on pose $h = \frac{1}{J+1}$ et $x_j = jh$.

:::propriete Différence seconde
Pour $u$ de classe $\mathcal{C}^4$,
$$\frac{-u(x_{j-1}) + 2u(x_j) - u(x_{j+1})}{h^2} = -u''(x_j) + O(h^2).$$
:::

On obtient en additionnant les formules de Taylor en $x_j + h$ et $x_j - h$ : les termes impairs se compensent.

| Conditions aux limites | Matrice $h^2A$ | Valeurs propres |
|:---|:---|:---|
| Dirichlet, $J$ inconnues | tridiagonale $(-1, 2, -1)$ | $4\sin^2\frac{k\pi}{2(J+1)}$, $1 \leq k \leq J$ |
| Neumann (flux nul), $J$ cellules | idem, avec $1$ aux deux coins de la diagonale | $4\sin^2\frac{k\pi}{2J}$, $0 \leq k \leq J - 1$ |
| Périodiques, $J$ points | circulante, avec $-1$ dans les coins opposés | $4\sin^2\frac{k\pi}{J}$, $0 \leq k \leq J - 1$ |

:::exemple
Pour Dirichlet avec $J = 2$, la matrice $\begin{pmatrix} 2 & -1 \\ -1 & 2 \end{pmatrix}$ a pour valeurs propres $1$ et $3$, c'est-à-dire $4\sin^2\frac\pi6$ et $4\sin^2\frac\pi3$.
:::

:::contre-exemple Des matrices non inversibles
La matrice de Dirichlet est symétrique **définie positive**. Les deux autres ont pour noyau les vecteurs constants : le système $AU = F$ n'a de solution que si $\sum_j F_j = 0$. C'est un bilan : sans fuite, la source totale doit être nulle.
:::

:::theoreme Consistance et stabilité entraînent convergence
Ici, la stabilité signifie que $\|A^{-1}\|_\infty$ est majorée indépendamment de $h$. Si l'erreur de consistance est un $O(h^2)$, l'erreur sur la solution l'est aussi (deuxième développement).
:::`
      },
      {
        title: r`7. Équation de la chaleur en dimension un`,
        content: r`On étudie $\partial_tu = \nu\,\partial_{xx}u$ sur $]0 ; 1[$, avec $u(t, 0) = u(t, 1) = 0$ et $u(0, \cdot) = u_0 \in L^2$.

:::theoreme Solution par séparation des variables
$$u(t, x) = \sum_{k \geq 1} b_k e^{-\nu k^2\pi^2t}\sin(k\pi x), \qquad b_k = 2\int_0^1 u_0(x)\sin(k\pi x)\,dx.$$
:::

<svg class="geo-svg-figure" viewBox="0 0 385 215" width="385" height="215" style="width:100%; max-width:385px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Solution exacte de l'équation de la chaleur pour une donnée initiale en triangle, aux instants 0, 0,01, 0,03 et 0,1 : l'angle disparaît aussitôt, puis le profil s'aplatit." xmlns="http://www.w3.org/2000/svg"><line x1="35" y1="190" x2="365" y2="190" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><line x1="45" y1="200" x2="45" y2="10" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><path d="M45,190 L47.5,187.2 L50,184.3 L52.5,181.5 L55,178.7 L57.5,175.8 L60,173 L62.5,170.2 L65,167.3 L67.5,164.5 L70,161.7 L72.5,158.8 L75,156 L77.5,153.2 L80,150.3 L82.5,147.5 L85,144.7 L87.5,141.8 L90,139 L92.5,136.2 L95,133.3 L97.5,130.5 L100,127.7 L102.5,124.8 L105,122 L107.5,119.2 L110,116.3 L112.5,113.5 L115,110.7 L117.5,107.8 L120,105 L122.5,102.2 L125,99.3 L127.5,96.5 L130,93.7 L132.5,90.8 L135,88 L137.5,85.2 L140,82.3 L142.5,79.5 L145,76.7 L147.5,73.8 L150,71 L152.5,68.2 L155,65.3 L157.5,62.5 L160,59.7 L162.5,56.8 L165,54 L167.5,51.2 L170,48.3 L172.5,45.5 L175,42.7 L177.5,39.8 L180,37 L182.5,34.2 L185,31.3 L187.5,28.5 L190,25.7 L192.5,22.8 L195,20 L197.5,22.8 L200,25.7 L202.5,28.5 L205,31.3 L207.5,34.2 L210,37 L212.5,39.8 L215,42.7 L217.5,45.5 L220,48.3 L222.5,51.2 L225,54 L227.5,56.8 L230,59.7 L232.5,62.5 L235,65.3 L237.5,68.2 L240,71 L242.5,73.8 L245,76.7 L247.5,79.5 L250,82.3 L252.5,85.2 L255,88 L257.5,90.8 L260,93.7 L262.5,96.5 L265,99.3 L267.5,102.2 L270,105 L272.5,107.8 L275,110.7 L277.5,113.5 L280,116.3 L282.5,119.2 L285,122 L287.5,124.8 L290,127.7 L292.5,130.5 L295,133.3 L297.5,136.2 L300,139 L302.5,141.8 L305,144.7 L307.5,147.5 L310,150.3 L312.5,153.2 L315,156 L317.5,158.8 L320,161.7 L322.5,164.5 L325,167.3 L327.5,170.2 L330,173 L332.5,175.8 L335,178.7 L337.5,181.5 L340,184.3 L342.5,187.2 L345,190" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="2.2" stroke-linejoin="round"/><text x="195" y="13" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="middle">t = 0</text><path d="M45,190 L47.5,187.2 L50,184.3 L52.5,181.5 L55,178.7 L57.5,175.8 L60,173 L62.5,170.2 L65,167.4 L67.5,164.5 L70,161.7 L72.5,158.9 L75,156.1 L77.5,153.2 L80,150.4 L82.5,147.6 L85,144.8 L87.5,142 L90,139.2 L92.5,136.4 L95,133.6 L97.5,130.9 L100,128.1 L102.5,125.3 L105,122.6 L107.5,119.9 L110,117.1 L112.5,114.4 L115,111.8 L117.5,109.1 L120,106.5 L122.5,103.9 L125,101.3 L127.5,98.8 L130,96.3 L132.5,93.8 L135,91.4 L137.5,89.1 L140,86.7 L142.5,84.5 L145,82.3 L147.5,80.2 L150,78.1 L152.5,76.2 L155,74.3 L157.5,72.4 L160,70.7 L162.5,69.1 L165,67.6 L167.5,66.2 L170,64.8 L172.5,63.6 L175,62.6 L177.5,61.6 L180,60.7 L182.5,60 L185,59.4 L187.5,59 L190,58.6 L192.5,58.4 L195,58.4 L197.5,58.4 L200,58.6 L202.5,59 L205,59.4 L207.5,60 L210,60.7 L212.5,61.6 L215,62.6 L217.5,63.6 L220,64.8 L222.5,66.2 L225,67.6 L227.5,69.1 L230,70.7 L232.5,72.4 L235,74.3 L237.5,76.2 L240,78.1 L242.5,80.2 L245,82.3 L247.5,84.5 L250,86.7 L252.5,89.1 L255,91.4 L257.5,93.8 L260,96.3 L262.5,98.8 L265,101.3 L267.5,103.9 L270,106.5 L272.5,109.1 L275,111.8 L277.5,114.4 L280,117.1 L282.5,119.9 L285,122.6 L287.5,125.3 L290,128.1 L292.5,130.9 L295,133.6 L297.5,136.4 L300,139.2 L302.5,142 L305,144.8 L307.5,147.6 L310,150.4 L312.5,153.2 L315,156.1 L317.5,158.9 L320,161.7 L322.5,164.5 L325,167.4 L327.5,170.2 L330,173 L332.5,175.8 L335,178.7 L337.5,181.5 L340,184.3 L342.5,187.2 L345,190" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2" stroke-linejoin="round"/><text x="195" y="73.4" font-family="system-ui, sans-serif" font-size="13" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">t = 0,01</text><path d="M45,190 L47.5,187.4 L50,184.8 L52.5,182.2 L55,179.6 L57.5,177 L60,174.4 L62.5,171.9 L65,169.3 L67.5,166.8 L70,164.2 L72.5,161.7 L75,159.2 L77.5,156.7 L80,154.2 L82.5,151.8 L85,149.3 L87.5,146.9 L90,144.5 L92.5,142.2 L95,139.8 L97.5,137.5 L100,135.2 L102.5,133 L105,130.8 L107.5,128.6 L110,126.5 L112.5,124.4 L115,122.3 L117.5,120.3 L120,118.3 L122.5,116.4 L125,114.5 L127.5,112.6 L130,110.8 L132.5,109.1 L135,107.4 L137.5,105.8 L140,104.2 L142.5,102.7 L145,101.3 L147.5,99.9 L150,98.5 L152.5,97.3 L155,96 L157.5,94.9 L160,93.8 L162.5,92.8 L165,91.9 L167.5,91 L170,90.3 L172.5,89.5 L175,88.9 L177.5,88.3 L180,87.8 L182.5,87.4 L185,87.1 L187.5,86.8 L190,86.6 L192.5,86.5 L195,86.4 L197.5,86.5 L200,86.6 L202.5,86.8 L205,87.1 L207.5,87.4 L210,87.8 L212.5,88.3 L215,88.9 L217.5,89.5 L220,90.3 L222.5,91 L225,91.9 L227.5,92.8 L230,93.8 L232.5,94.9 L235,96 L237.5,97.3 L240,98.5 L242.5,99.9 L245,101.3 L247.5,102.7 L250,104.2 L252.5,105.8 L255,107.4 L257.5,109.1 L260,110.8 L262.5,112.6 L265,114.5 L267.5,116.4 L270,118.3 L272.5,120.3 L275,122.3 L277.5,124.4 L280,126.5 L282.5,128.6 L285,130.8 L287.5,133 L290,135.2 L292.5,137.5 L295,139.8 L297.5,142.2 L300,144.5 L302.5,146.9 L305,149.3 L307.5,151.8 L310,154.2 L312.5,156.7 L315,159.2 L317.5,161.7 L320,164.2 L322.5,166.8 L325,169.3 L327.5,171.9 L330,174.4 L332.5,177 L335,179.6 L337.5,182.2 L340,184.8 L342.5,187.4 L345,190" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="2.2" stroke-linejoin="round"/><text x="195" y="101.4" font-family="system-ui, sans-serif" font-size="13" fill="var(--fig-vert, #047857)" text-anchor="middle">t = 0,03</text><path d="M45,190 L47.5,188.7 L50,187.3 L52.5,186 L55,184.6 L57.5,183.3 L60,182 L62.5,180.6 L65,179.3 L67.5,178 L70,176.7 L72.5,175.4 L75,174.1 L77.5,172.9 L80,171.6 L82.5,170.3 L85,169.1 L87.5,167.9 L90,166.7 L92.5,165.5 L95,164.3 L97.5,163.2 L100,162 L102.5,160.9 L105,159.8 L107.5,158.7 L110,157.7 L112.5,156.6 L115,155.6 L117.5,154.6 L120,153.7 L122.5,152.7 L125,151.8 L127.5,150.9 L130,150.1 L132.5,149.3 L135,148.5 L137.5,147.7 L140,146.9 L142.5,146.2 L145,145.5 L147.5,144.9 L150,144.2 L152.5,143.6 L155,143.1 L157.5,142.6 L160,142.1 L162.5,141.6 L165,141.2 L167.5,140.8 L170,140.4 L172.5,140.1 L175,139.8 L177.5,139.5 L180,139.3 L182.5,139.1 L185,138.9 L187.5,138.8 L190,138.7 L192.5,138.7 L195,138.6 L197.5,138.7 L200,138.7 L202.5,138.8 L205,138.9 L207.5,139.1 L210,139.3 L212.5,139.5 L215,139.8 L217.5,140.1 L220,140.4 L222.5,140.8 L225,141.2 L227.5,141.6 L230,142.1 L232.5,142.6 L235,143.1 L237.5,143.6 L240,144.2 L242.5,144.9 L245,145.5 L247.5,146.2 L250,146.9 L252.5,147.7 L255,148.5 L257.5,149.3 L260,150.1 L262.5,150.9 L265,151.8 L267.5,152.7 L270,153.7 L272.5,154.6 L275,155.6 L277.5,156.6 L280,157.7 L282.5,158.7 L285,159.8 L287.5,160.9 L290,162 L292.5,163.2 L295,164.3 L297.5,165.5 L300,166.7 L302.5,167.9 L305,169.1 L307.5,170.3 L310,171.6 L312.5,172.9 L315,174.1 L317.5,175.4 L320,176.7 L322.5,178 L325,179.3 L327.5,180.6 L330,182 L332.5,183.3 L335,184.6 L337.5,186 L340,187.3 L342.5,188.7 L345,190" fill="none" stroke="var(--fig-orange, #b45309)" stroke-width="2.2" stroke-linejoin="round"/><text x="195" y="153.6" font-family="system-ui, sans-serif" font-size="13" fill="var(--fig-orange, #b45309)" text-anchor="middle">t = 0,1</text><text x="39" y="208" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">0</text><text x="345" y="208" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">1</text><text x="18" y="25" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">0,5</text></svg>

:::propriete Aspects qualitatifs
• **Régularisation** immédiate : $u$ est $\mathcal{C}^\infty$ pour $t > 0$.
• **Décroissance** exponentielle : $\|u(t)\|_{L^2} \leq e^{-\nu\pi^2t}\|u_0\|_{L^2}$.
• Principe du maximum, propagation à vitesse infinie, irréversibilité.
:::

:::exemple Sur $\mathbb{R}$ tout entier
Pour $u_0 \in L^1(\mathbb{R})$, la transformée de Fourier donne $u(t, \cdot) = G_t * u_0$ avec $G_t(x) = \frac{1}{\sqrt{4\pi\nu t}}e^{-x^2/(4\nu t)}$.
:::

:::methode Stabilité par le facteur d'amplification
On pose $r = \frac{\nu\Delta t}{h^2}$. On applique un pas du schéma à une onde $e^{ij\xi}$ : elle est multipliée par un nombre $g(\xi)$. Le schéma est stable en norme $L^2$ si $|g(\xi)| \leq 1$ pour tout $\xi$. On note $s = \sin^2\frac{\xi}{2}$.
:::

| Schéma | $g(\xi)$ | Stabilité $L^2$ | Erreur de consistance |
|:---|:---|:---|:---|
| Explicite | $1 - 4rs$ | $r \leq \frac{1}{2}$ | $O(\Delta t + h^2)$ |
| Implicite | $\frac{1}{1 + 4rs}$ | toujours | $O(\Delta t + h^2)$ |
| Crank-Nicolson | $\frac{1 - 2rs}{1 + 2rs}$ | toujours | $O(\Delta t^2 + h^2)$ |

:::question On double la finesse du maillage avec le schéma explicite, en restant à la limite de stabilité. Par combien le travail est-il multiplié ?
$h$ est divisé par $2$, donc $\Delta t \leq \frac{h^2}{2\nu}$ est divisé par $4$. Il y a deux fois plus de points et quatre fois plus de pas : le travail est multiplié par $8$.
:::`
      },
      {
        title: '8. Transport et ondes',
        content: r`:::theoreme Équation de transport
Pour $u_0$ de classe $\mathcal{C}^1$, la solution de $\partial_tu + c\,\partial_xu = 0$ sur $\mathbb{R}$ est constante le long des **caractéristiques** $x = x_0 + ct$ : $u(t, x) = u_0(x - ct)$.
:::

Pour une vitesse $c(x)$ de classe $\mathcal{C}^1$ et bornée, les caractéristiques sont les solutions de $X' = c(X)$.

**Schémas pour $c > 0$**, avec $\sigma = \frac{c\Delta t}{\Delta x}$ (nombre de Courant).

:::exemple Décentré amont
$u_j^{n+1} = (1 - \sigma)u_j^n + \sigma u_{j-1}^n$ est d'ordre $1$, stable si et seulement si $\sigma \leq 1$, et exact si $\sigma = 1$ (première méthode).
:::

:::contre-exemple Centré explicite
$g(\xi) = 1 - i\sigma\sin\xi$, de module supérieur à $1$ dès que $\sin\xi \neq 0$ : ce schéma est instable pour tout rapport $\sigma > 0$ fixé, bien qu'il soit consistant.
:::

:::propriete Condition CFL
L'information numérique doit pouvoir voyager au moins aussi vite que l'information exacte. C'est une condition **nécessaire** de convergence pour un schéma explicite, pas une condition suffisante.
:::

<svg class="geo-svg-figure" viewBox="0 0 405 210" width="405" height="210" style="width:100%; max-width:405px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Schéma décentré amont : la valeur au point x_j, à l'instant suivant, utilise les points x_j et x_(j−1). La caractéristique qui y arrive part entre ces deux points si σ = 0,6, et à gauche de x_(j−1) si σ = 1,5." xmlns="http://www.w3.org/2000/svg"><line x1="20" y1="156" x2="20" y2="47" stroke="var(--text-muted, #64748b)" stroke-width="0.8"/><line x1="82" y1="156" x2="82" y2="47" stroke="var(--text-muted, #64748b)" stroke-width="0.8"/><line x1="144" y1="156" x2="144" y2="47" stroke="var(--text-muted, #64748b)" stroke-width="0.8"/><line x1="6" y1="150" x2="160" y2="150" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><line x1="6" y1="55" x2="160" y2="55" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><line x1="144" y1="55" x2="106.8" y2="150" stroke="var(--fig-vert, #047857)" stroke-width="2.4"/><circle cx="144" cy="55" r="5" fill="var(--text-main, #0f172a)"/><circle cx="144" cy="150" r="5" fill="var(--fig-bleu, #2563eb)"/><circle cx="82" cy="150" r="5" fill="var(--fig-bleu, #2563eb)"/><circle cx="106.8" cy="150" r="5" fill="var(--fig-vert, #047857)"/><text x="144" y="174" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">x<tspan dy="4" font-size="10">j</tspan></text><text x="82" y="174" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">x<tspan dy="4" font-size="10">j−1</tspan></text><text x="86" y="198" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-vert, #047857)" text-anchor="middle">σ = 0,6 : condition vérifiée</text><line x1="220" y1="156" x2="220" y2="47" stroke="var(--text-muted, #64748b)" stroke-width="0.8"/><line x1="282" y1="156" x2="282" y2="47" stroke="var(--text-muted, #64748b)" stroke-width="0.8"/><line x1="344" y1="156" x2="344" y2="47" stroke="var(--text-muted, #64748b)" stroke-width="0.8"/><line x1="206" y1="150" x2="360" y2="150" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><line x1="206" y1="55" x2="360" y2="55" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><line x1="344" y1="55" x2="251" y2="150" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4"/><circle cx="344" cy="55" r="5" fill="var(--text-main, #0f172a)"/><circle cx="344" cy="150" r="5" fill="var(--fig-bleu, #2563eb)"/><circle cx="282" cy="150" r="5" fill="var(--fig-bleu, #2563eb)"/><circle cx="251" cy="150" r="5" fill="var(--fig-rouge, #dc2626)"/><text x="344" y="174" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">x<tspan dy="4" font-size="10">j</tspan></text><text x="282" y="174" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">x<tspan dy="4" font-size="10">j−1</tspan></text><text x="286" y="198" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">σ = 1,5 : hors d'atteinte</text><text x="364" y="59" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)">tₙ₊₁</text><text x="364" y="155" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)">tₙ</text></svg>

:::theoreme Équation des ondes, formule de d'Alembert
Pour $\partial_{tt}u = c^2\partial_{xx}u$ sur $\mathbb{R}$, $u(0, \cdot) = \varphi \in \mathcal{C}^2$ et $\partial_tu(0, \cdot) = \psi \in \mathcal{C}^1$ :
$$u(t, x) = \frac{\varphi(x - ct) + \varphi(x + ct)}{2} + \frac{1}{2c}\int_{x - ct}^{x + ct}\psi.$$
:::

:::demonstration
1. On pose $\xi = x - ct$, $\eta = x + ct$ et $u(t, x) = v(\xi, \eta)$. L'équation devient $\partial_\xi\partial_\eta v = 0$.
2. Donc $v(\xi, \eta) = F(\xi) + G(\eta)$ : une onde vers la droite, une onde vers la gauche.
3. Les conditions initiales donnent $F + G = \varphi$ et $c(G' - F') = \psi$. On intègre la seconde, puis on résout le système.
:::

À la différence de la chaleur, la vitesse est finie et la solution n'est pas régularisée. Sur un segment aux extrémités fixées, l'énergie $\frac{1}{2}\int \big((\partial_tu)^2 + c^2(\partial_xu)^2\big)$ est conservée.`
      },
      {
        title: '9. Optimisation sans et avec contraintes',
        content: r`:::theoreme Existence, unicité, caractérisation
• **Existence** : $J$ continue et coercive (tendant vers $+\infty$ à l'infini) sur un fermé non vide de $\mathbb{R}^n$.
• **Unicité** : $J$ strictement convexe sur un convexe.
• **Caractérisation** : pour $J$ convexe et différentiable sur $\mathbb{R}^n$, $x^*$ est un minimum global si et seulement si $\nabla J(x^*) = 0$.
:::

:::theoreme Extrema liés
Soit $J, g_1, \dots, g_p$ de classe $\mathcal{C}^1$ sur un ouvert de $\mathbb{R}^n$. Si $x^*$ est un extremum local de $J$ sur $\{g_1 = \cdots = g_p = 0\}$ et si les $\nabla g_i(x^*)$ sont **linéairement indépendants**, il existe $\lambda \in \mathbb{R}^p$ tel que $\nabla J(x^*) = \sum_i \lambda_i\nabla g_i(x^*)$.
:::

Pour $J$ convexe et des contraintes affines, cette condition est aussi suffisante, et caractérise un minimum global. Le multiplicateur mesure la sensibilité du coût optimal au second membre de la contrainte.

:::contre-exemple L'indépendance des gradients est nécessaire
Minimiser $J(x, y) = x$ sous la contrainte $x^3 - y^2 = 0$ : le minimum est atteint en $(0, 0)$, car $x^3 = y^2 \geq 0$. Mais le gradient de la contrainte y est nul, alors que $\nabla J = (1, 0)$ : aucun multiplicateur ne convient.
:::

:::methode Gradient à pas constant ou optimal
Pour $J(x) = \frac{1}{2}\langle Ax, x\rangle - \langle b, x\rangle$ avec $A$ symétrique définie positive, le gradient est $g_k = Ax_k - b$. Le **pas optimal** minimise $J$ le long de la demi-droite de descente : $t_k = \frac{\|g_k\|^2}{\langle Ag_k, g_k\rangle}$. Deux gradients successifs sont alors orthogonaux.

Dans les deux cas, le facteur de convergence est au plus $\frac{\kappa - 1}{\kappa + 1}$ (en norme euclidienne pour le meilleur pas constant, en norme $\|\cdot\|_A$ pour le pas optimal).
:::` + PY(
          'import numpy as np',
          '',
          'A = np.array([[1, .5, 0], [.5, 3, 0], [0, 0, 10]])   # conditionnement 11,3',
          'b = np.array([1., 2., 3.])',
          'x = np.zeros(3)',
          'g = A @ x - b',
          'for k in range(200):',
          '    if np.linalg.norm(g) < 1e-8:',
          '        break',
          '    t = (g @ g) / (g @ (A @ g))          # pas optimal',
          '    x = x - t * g',
          '    g = A @ x - b',
          'print(k, np.linalg.norm(x - np.linalg.solve(A, b)))   # 99 itérations, erreur 8e-9') + r`Avec le meilleur pas constant, il faut ici $111$ itérations. Le pas optimal évite surtout d'avoir à connaître les valeurs propres de $A$.

:::methode Newton sous contraintes
On applique la méthode de **Newton** au système $\nabla J(x) - \sum \lambda_i\nabla g_i(x) = 0$, $g(x) = 0$, d'inconnue $(x, \lambda)$. Quitte à changer le signe des dernières lignes, la matrice du système linéaire à résoudre est symétrique, mais elle n'est pas définie positive.
:::

**Exemple.** On minimise $\sum_i\big(\frac{\alpha_i}{2}x_i^2 + \frac{x_i^3}{300}\big)$ sous la contrainte $x_1 + x_2 + x_3 = 110$, avec $\alpha = (1 ; 2 ; 3)$ (troisième méthode, avec des coûts non quadratiques).` + PY(
          'import numpy as np',
          '',
          'alpha, D = np.array([1., 2., 3.]), 110.',
          'x, lam = np.full(3, D / 3), 0.',
          'for k in range(5):',
          '    F = np.append(alpha * x + x**2 / 100 - lam, x.sum() - D)',
          '    print(k, np.linalg.norm(F))          # 159 ; 2,9 ; 3,5e-3 ; 3,1e-9 ; 2e-14',
          '    M = np.zeros((4, 4))',
          '    M[:3, :3] = np.diag(alpha + x / 50)  # matrice hessienne du coût',
          '    M[:3, 3], M[3, :3] = -1, 1',
          '    h = np.linalg.solve(M, -F)',
          '    x, lam = x + h[:3], lam + h[3]',
          'print(x, lam)                            # [51.93 33.75 24.32] 78.89') + r`Le résidu montre la convergence quadratique : le nombre de zéros double à chaque étape. À l'optimum, les trois coûts marginaux sont égaux à $\lambda \approx 78{,}9$.`
      },
      {
        title: '10. Séries de Fourier et transformée rapide',
        content: r`:::propriete Régularité et coefficients
Pour $f$ $2\pi$-périodique, $c_n(f) = \frac{1}{2\pi}\int_0^{2\pi}f(t)e^{-int}\,dt$. Si $f$ est $\mathcal{C}^k$, $c_n(f) = o(|n|^{-k})$. Un saut donne une décroissance en $\frac{1}{|n|}$, et la somme partielle oscille près du saut (phénomène de Gibbs).
:::

:::definition Transformée de Fourier discrète
Pour $x \in \mathbb{C}^N$, $\widehat x_k = \displaystyle\sum_{j=0}^{N-1}x_je^{-2i\pi jk/N}$. À un facteur $\frac{1}{N}$ près, c'est l'approximation de $c_k(f)$ par la méthode des trapèzes.
:::

:::contre-exemple Repliement
La transformée discrète ne distingue pas les fréquences $k$ et $k + N$. Avec $N = 8$ mesures, les signaux $\cos(2\pi t)$ et $\cos(18\pi t)$, de fréquences $1$ et $9$, prennent les mêmes valeurs aux instants $\frac j8$. Il faut échantillonner à plus de deux fois la plus haute fréquence présente.
:::

:::theoreme Transformée rapide
Pour $N = 2^p$, on sépare les indices pairs et impairs : une transformée de taille $N$ se ramène à deux transformées de taille $\frac{N}{2}$ et $\frac{N}{2}$ multiplications. Le coût passe de $N^2$ à $\frac{N}{2}\log_2N$ multiplications complexes.
:::

:::demonstration
1. Notons $\omega = e^{-2i\pi/N}$. En séparant $j = 2m$ et $j = 2m + 1$,
$$\widehat x_k = \sum_{m=0}^{N/2-1}x_{2m}e^{-2i\pi mk/(N/2)} + \omega^k\sum_{m=0}^{N/2-1}x_{2m+1}e^{-2i\pi mk/(N/2)} = P_k + \omega^kI_k.$$
2. $P$ et $I$ sont les transformées de taille $\frac N2$ des termes de rangs pairs et impairs. Elles sont périodiques de période $\frac N2$, et $\omega^{k + N/2} = -\omega^k$.
3. Donc $\widehat x_k = P_k + \omega^kI_k$ et $\widehat x_{k + N/2} = P_k - \omega^kI_k$ pour $0 \leq k < \frac N2$ : il suffit de $\frac N2$ produits $\omega^kI_k$.
4. Le nombre $M(N)$ de multiplications vérifie $M(N) = 2M\big(\frac N2\big) + \frac N2$ et $M(1) = 0$, d'où $M(2^p) = p\,2^{p-1}$ par récurrence.
:::

Pour $N = 2^{20}$, le gain est d'un facteur supérieur à $100\,000$.

**Exemple.** Retrouver deux fréquences dans un signal bruité :` + PY(
          'import numpy as np',
          '',
          't = np.arange(1024) / 1024              # une seconde, 1024 mesures',
          's = np.sin(2*np.pi*50*t) + 0.5 * np.sin(2*np.pi*120*t)',
          's = s + 0.8 * np.random.default_rng(0).standard_normal(1024)',
          'module = np.abs(np.fft.rfft(s)) / 512    # amplitude de chaque fréquence entière',
          "print(np.argsort(module)[-2:])           # les deux fréquences dominantes : 120 et 50") + r`Malgré un bruit aussi fort que le signal, les deux fréquences ressortent nettement.`
      }
    ],
    methods: [
      {
        title: r`Méthode : Étudier un schéma : consistance, stabilité, convergence`,
        example: r`Le schéma décentré amont $u_j^{n+1} = u_j^n - \sigma(u_j^n - u_{j-1}^n)$ pour $\partial_tu + c\,\partial_xu = 0$, avec $c > 0$, $u_0 \in \mathcal{C}^2$ et $1$-périodique, et $\sigma = \frac{c\Delta t}{\Delta x} \leq 1$.`,
        steps: [
          r`**1. Solution exacte.** $u(t, x) = u_0(x - ct)$. Ses dérivées secondes sont bornées : $|\partial_{tt}u| \leq c^2M$ et $|\partial_{xx}u| \leq M$, avec $M = \sup|u_0''|$.`,
          r`**2. Consistance.** On injecte la solution exacte dans le schéma. La formule de Taylor donne $\frac{u(t_{n+1}, x_j) - u(t_n, x_j)}{\Delta t} = \partial_tu + \rho_1$ avec $|\rho_1| \leq \frac{c^2M}{2}\Delta t$, et $c\,\frac{u(t_n, x_j) - u(t_n, x_{j-1})}{\Delta x} = c\,\partial_xu + \rho_2$ avec $|\rho_2| \leq \frac{cM}{2}\Delta x$. La somme des dérivées est nulle : l'erreur de consistance est $R_j^n = \rho_1 + \rho_2$, et $|R_j^n| \leq \frac{cM}{2}(c\Delta t + \Delta x) \leq cM\Delta x$.`,
          r`**3. Stabilité.** $u_j^{n+1} = (1 - \sigma)u_j^n + \sigma u_{j-1}^n$ est une combinaison **convexe** pour $0 \leq \sigma \leq 1$, donc $\max_j|u_j^{n+1}| \leq \max_j|u_j^n|$.`,
          r`**4. Convergence.** L'erreur $e_j^n = u(t_n, x_j) - u_j^n$ vérifie $e_j^{n+1} = (1 - \sigma)e_j^n + \sigma e_{j-1}^n + \Delta t\,R_j^n$ et $e_j^0 = 0$. Donc $\max_j|e_j^{n+1}| \leq \max_j|e_j^n| + cM\Delta t\Delta x$, puis $\max_j|e_j^n| \leq cMT\Delta x$ pour $n\Delta t \leq T$ : ordre $1$.`,
          r`**5. Ce qui se passe si $\sigma > 1$.** Pour $u_j^0 = (-1)^j$ (nombre pair de points), $u_j^n = (1 - 2\sigma)^n(-1)^j$, et $|1 - 2\sigma| > 1$ : une perturbation de ce type, même due aux arrondis, est amplifiée exponentiellement.`
        ]
      },
      {
        title: r`Méthode : Traiter un problème aux limites, du modèle au système linéaire`,
        example: r`Une corde tendue entre deux points de même hauteur supporte une charge uniforme : $-u'' = 1$ sur $]0 ; 1[$, $u(0) = u(1) = 0$, en unités réduites.`,
        steps: [
          r`**1. Problème bien posé.** La forme $a(u, v) = \int_0^1u'v'$ est bilinéaire, continue et coercive sur $H^1_0(0, 1)$ (inégalité de Poincaré), et $\ell(v) = \int_0^1v$ est continue. Lax-Milgram donne une unique solution. Elle est ici explicite : $u(x) = \frac{x(1 - x)}{2}$.`,
          r`**2. Discrétisation avec $J = 3$**, donc $h = \frac{1}{4}$. Le système est $\begin{pmatrix} 2 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 2 \end{pmatrix}\begin{pmatrix} U_1 \\ U_2 \\ U_3 \end{pmatrix} = \frac{1}{16}\begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}$.`,
          r`**3. Résolution.** Par symétrie, $U_1 = U_3$. La deuxième ligne donne $2U_2 - 2U_1 = \frac{1}{16}$ et la première $2U_1 - U_2 = \frac{1}{16}$, donc $U_1 = \frac{3}{32}$ et $U_2 = \frac{1}{8}$.`,
          r`**4. Comparaison.** $u\big(\frac{1}{4}\big) = \frac{3}{32}$ et $u\big(\frac{1}{2}\big) = \frac{1}{8}$ : le schéma est **exact** aux points de la grille. C'est normal, car l'erreur de consistance fait intervenir $u^{(4)}$, nulle ici. Un tel test vérifie un programme, mais ne permet pas de mesurer l'ordre.`,
          r`**5. Retour au modèle.** La flèche maximale est au milieu et proportionnelle à la charge. L'équation suppose des pentes petites ; pour une corde très lâche, il faut remplacer $u''$ par $\frac{u''}{\sqrt{1 + u'^2}}$ et le problème devient non linéaire.`
        ]
      },
      {
        title: r`Méthode : Optimiser sous une contrainte et interpréter le multiplicateur`,
        example: r`Trois centrales de production doivent fournir ensemble $D = 110$ unités. La centrale $i$ produit $x_i$ pour un coût $\frac{\alpha_i}{2}x_i^2$, avec $\alpha = (1 ; 2 ; 3)$. Comment répartir la production ?`,
        steps: [
          r`**1. Modèle.** On minimise $J(x) = \frac{1}{2}(x_1^2 + 2x_2^2 + 3x_3^2)$ sous la contrainte $x_1 + x_2 + x_3 = D$. $J$ est continue, coercive et strictement convexe, et l'ensemble des contraintes est un sous-espace affine : le minimum existe et il est unique.`,
          r`**2. Extrema liés.** Le gradient de la contrainte est $(1 ; 1 ; 1) \neq 0$. Il existe $\lambda$ tel que $x_1 = \lambda$, $2x_2 = \lambda$ et $3x_3 = \lambda$.`,
          r`**3. Résolution.** $\lambda\big(1 + \frac{1}{2} + \frac{1}{3}\big) = \frac{11}{6}\lambda = 110$, donc $\lambda = 60$ et $x = (60 ; 30 ; 20)$. Le coût est $J = \frac{1}{2}(3600 + 1800 + 1200) = 3300$.`,
          r`**4. Interprétation.** À l'optimum, les trois coûts **marginaux** sont égaux à $\lambda$. Le coût minimal est $J^*(D) = \frac{3}{11}D^2$, de dérivée $\frac{6}{11}D = \lambda$ : produire une unité de plus coûte environ $60$.`,
          r`**5. Version numérique.** Le système $\nabla J(x) = \lambda(1 ; 1 ; 1)$, $\sum x_i = D$ est linéaire : la méthode de Newton donne la solution en une étape, quel que soit le point de départ. Avec des coûts non quadratiques, il faudrait plusieurs étapes.`,
          r`**6. Critique.** On a ignoré les capacités maximales et l'obligation $x_i \geq 0$. Si la première centrale est limitée à $50$, on la fixe à $50$ et on répartit les $60$ unités restantes entre les deux autres : $x_2 = 36$ et $x_3 = 24$, pour un coût de $3410$.`
        ]
      }
    ],
    developments: [
      {
        title: r`Quel pas de temps pour simuler le refroidissement d'une barre ?`,
        lessons: agregLecons([153, 162, 221], []),
        statement: r`**Question.** Une barre de longueur $1$, isolée latéralement, a ses deux extrémités dans la glace. On veut simuler son refroidissement. Peut-on choisir librement le pas de temps ?
**Modèle.** $\partial_tu = \nu\,\partial_{xx}u$ sur $]0 ; 1[$, $u(t, 0) = u(t, 1) = 0$. Avec $h = \frac{1}{J+1}$, $J \geq 1$, on remplace $\partial_{xx}u$ par une différence seconde. Les températures $U(t) \in \mathbb{R}^J$ aux points $jh$ vérifient le système différentiel linéaire
$$U' = -\frac{\nu}{h^2}KU, \qquad K = \begin{pmatrix} 2 & -1 & & \\ -1 & 2 & \ddots & \\ & \ddots & \ddots & -1 \\ & & -1 & 2 \end{pmatrix}.$$
On pose $r = \frac{\nu\Delta t}{h^2}$.
• **(a)** Les valeurs propres de $K$ sont les $\lambda_k = 4\sin^2\frac{k\pi}{2(J+1)}$, $1 \leq k \leq J$, simples, et $K$ est définie positive.
• **(b)** Pour toute solution du système, $\|U(t)\|_2 \leq e^{-\nu\lambda_1t/h^2}\|U(0)\|_2$, et $\frac{\lambda_1}{h^2} \to \pi^2$ quand $h \to 0$.
• **(c)** Schéma d'Euler explicite $U^{n+1} = (I - rK)U^n$ : $U^n \to 0$ pour toute donnée initiale si et seulement si $r < \frac{2}{\lambda_J}$. C'est vrai pour tout $J$ dès que $r \leq \frac{1}{2}$ ; si $r > \frac{1}{2}$, c'est faux pour $J$ assez grand.
• **(d)** Schéma d'Euler implicite $(I + rK)U^{n+1} = U^n$ : $U^n \to 0$ pour toute donnée initiale et **tout** $r > 0$.`,
        proof: r`:::idee
On diagonalise la matrice $K$ avec des vecteurs formés de sinus. Dans cette base, chaque composante évolue seule : elle est multipliée à chaque pas par un nombre explicite. Toute la question de la stabilité se ramène à comparer ces nombres à $1$ en valeur absolue.
:::

**Étape 1 : valeurs propres de $K$ (point a).** Soit $k \in \{1, \dots, J\}$, $\theta = \frac{k\pi}{J+1}$ et $V_k = (\sin j\theta)_{1 \leq j \leq J}$. Ce vecteur n'est pas nul car $\sin\theta \neq 0$. Pour tout $j$,
$$2\sin(j\theta) - \sin((j-1)\theta) - \sin((j+1)\theta) = 2(1 - \cos\theta)\sin(j\theta) = 4\sin^2\frac{\theta}{2}\,\sin(j\theta).$$
Pour $j = 1$, le terme $\sin 0 = 0$ est absent de la matrice ; pour $j = J$, le terme $\sin((J+1)\theta) = \sin(k\pi) = 0$ aussi. Donc $KV_k = \lambda_kV_k$. Les nombres $\frac{k\pi}{2(J+1)}$ sont dans $]0 ; \frac{\pi}{2}[$, où $\sin^2$ est strictement croissante : les $\lambda_k$ sont $J$ réels distincts et strictement positifs. Ce sont donc toutes les valeurs propres, elles sont simples, et $K$, symétrique, est définie positive.

**Étape 2 : décroissance du modèle discret en espace (point b).** La matrice $K$ est symétrique : il existe une base orthonormée $(E_1, \dots, E_J)$ avec $KE_k = \lambda_kE_k$. Si $U(0) = \sum_k a_kE_k$, l'unique solution est $U(t) = \sum_k a_ke^{-\nu\lambda_kt/h^2}E_k$. D'après l'égalité de Pythagore et $\lambda_k \geq \lambda_1$,
$$\|U(t)\|_2^2 = \sum_k a_k^2e^{-2\nu\lambda_kt/h^2} \leq e^{-2\nu\lambda_1t/h^2}\|U(0)\|_2^2.$$
De plus, $\frac{\lambda_1}{h^2} = \frac{4}{h^2}\sin^2\frac{\pi h}{2} \to \pi^2$. On retrouve le taux de décroissance $e^{-\nu\pi^2t}$ de l'équation de la chaleur : le modèle discret a le bon comportement.

**Étape 3 : schéma explicite (point c).** Dans la même base, $U^n = \sum_k a_k(1 - r\lambda_k)^nE_k$. Cette suite tend vers $0$ pour tous les $a_k$ si et seulement si $|1 - r\lambda_k| < 1$ pour tout $k$, c'est-à-dire $0 < r\lambda_k < 2$. Comme $r > 0$ et $\lambda_J$ est la plus grande valeur propre, la condition est $r < \frac{2}{\lambda_J}$.
Or $\lambda_J = 4\sin^2\frac{J\pi}{2(J+1)} < 4$, donc $\frac{2}{\lambda_J} > \frac{1}{2}$ : la condition est satisfaite si $r \leq \frac{1}{2}$. Mais $\lambda_J \to 4$ quand $J \to +\infty$. Si $r > \frac{1}{2}$, alors $r\lambda_J > 2$ pour $J$ assez grand, et la composante sur $E_J$ est multipliée à chaque pas par $1 - r\lambda_J < -1$ : elle explose en changeant de signe.

**Étape 4 : schéma implicite (point d).** $I + rK$ a pour valeurs propres $1 + r\lambda_k > 1$ : elle est inversible, et $U^n = \sum_k a_k(1 + r\lambda_k)^{-n}E_k \to 0$. $\blacksquare$

**Illustration.** On part d'un profil en triangle, avec $\nu = 1$ et $J = 49$, et on compare à la série de Fourier au temps $T = 0{,}1$.` + PY(
          'import numpy as np',
          'from scipy.linalg import solve_banded',
          '',
          'J, T = 49, 0.1                          # nu = 1, longueur 1',
          'h = 1 / (J + 1)',
          'x = h * np.arange(1, J + 1)',
          'U0 = np.minimum(x, 1 - x)               # profil initial en triangle',
          'exact = sum(4 * (-1)**m / ((2*m + 1) * np.pi)**2',
          '            * np.exp(-((2*m + 1) * np.pi)**2 * T) * np.sin((2*m + 1) * np.pi * x)',
          '            for m in range(50))',
          '',
          'def explicite(N):',
          '    r, U = T / N / h**2, U0.copy()',
          '    for _ in range(N):',
          '        V = np.concatenate(([0], U, [0]))          # extrémités à 0 degré',
          '        U = U + r * (V[2:] - 2 * U + V[:-2])',
          '    return r, np.max(np.abs(U - exact))',
          '',
          'def implicite(N):',
          '    r, U = T / N / h**2, U0.copy()',
          '    bandes = np.array([[-r] * J, [1 + 2*r] * J, [-r] * J])',
          '    for _ in range(N):',
          '        U = solve_banded((1, 1), bandes, U)        # coût proportionnel à J',
          '    return r, np.max(np.abs(U - exact))',
          '',
          'for N in (500, 480):',
          "    print('explicite, r = %.3f, erreur %.1e' % explicite(N))",
          'for N in (500, 50, 10):',
          "    print('implicite, r = %.3f, erreur %.1e' % implicite(N))") + r`

| Schéma | Nombre de pas | $r$ | Erreur maximale |
| :--- | :---: | :---: | :---: |
| Explicite | $500$ | $0{,}500$ | $2{,}0 \times 10^{-4}$ |
| Explicite | $480$ | $0{,}521$ | $7{,}8 \times 10^{12}$ |
| Implicite | $500$ | $0{,}500$ | $2{,}5 \times 10^{-4}$ |
| Implicite | $50$ | $5$ | $1{,}6 \times 10^{-3}$ |
| Implicite | $10$ | $25$ | $7{,}2 \times 10^{-3}$ |

Dépasser le seuil de $4\,\%$ suffit à tout détruire : ce n'est pas une perte de précision, c'est une instabilité.

**Retour à la question.** Avec le schéma explicite, non : il faut $\Delta t \leq \frac{h^2}{2\nu}$. Diviser $h$ par $2$ multiplie par $4$ le nombre de pas et par $8$ le travail. Le schéma implicite laisse libre le pas de temps, que l'on choisit pour la **précision** seule ; chaque pas demande un système tridiagonal, de coût proportionnel à $J$.
**Limites du modèle.** Des extrémités exactement à $0$ degré supposent un contact parfait avec la glace ; un échange proportionnel à l'écart de température serait plus réaliste. La diffusivité $\nu$ dépend en réalité de la température, et le système devient alors non linéaire.`,
        tips: [
          r`En quinze minutes, démontrer (a) et (c), énoncer (b) et (d), puis commenter le tableau.`,
          r`Ne pas confondre « $U^n \to 0$ à $h$ fixé » et la convergence du schéma quand $h \to 0$. Pour la convergence, on utilise que $\|I - rK\|_2 \leq 1$ si $r \leq \frac{1}{2}$, avec une borne indépendante de $J$.`,
          r`Savoir répondre à « et avec des extrémités isolées ? » : matrice de Neumann, noyau formé des vecteurs constants, la température moyenne se conserve.`
        ]
      },
      {
        title: r`Quelle est la forme d'une corde tendue sur un sol élastique ? Convergence des différences finies`,
        lessons: agregLecons([162, 218, 221], []),
        statement: r`**Question.** Une corde tendue entre deux points repose sur un sol élastique et porte une charge. On calcule sa forme avec un maillage : quelle confiance accorder au résultat ?
**Modèle.** Pour de petites pentes, l'équilibre s'écrit, en unités réduites,
$$-u''(x) + c(x)u(x) = f(x) \text{ sur } ]0 ; 1[, \qquad u(0) = u(1) = 0,$$
où $f$ est la charge et $c \geq 0$ la raideur du sol, continues sur $[0 ; 1]$. On suppose que la solution $u$ est de classe $\mathcal{C}^4$ (c'est le cas si $c$ et $f$ sont $\mathcal{C}^2$).
**Schéma.** Avec $h = \frac{1}{J+1}$, $x_i = ih$, $c_i = c(x_i)$ et $U_0 = U_{J+1} = 0$, on cherche $U \in \mathbb{R}^J$ tel que
$$(A_hU)_i = \frac{-U_{i-1} + 2U_i - U_{i+1}}{h^2} + c_iU_i = f(x_i), \qquad 1 \leq i \leq J.$$
• **(a) Principe du maximum discret.** Si $(A_hU)_i \geq 0$ pour tout $i$, alors $U_i \geq 0$ pour tout $i$.
• **(b) Stabilité.** $A_h$ est inversible et $\|A_h^{-1}\|_\infty \leq \frac{1}{8}$, pour tout $h$.
• **(c) Convergence d'ordre 2.** $\displaystyle\max_i|u(x_i) - U_i| \leq \frac{h^2}{96}\max_{[0 ; 1]}|u^{(4)}|$.`,
        proof: r`:::idee
Une solution discrète ne peut pas avoir de minimum strictement négatif à l'intérieur : c'est la version discrète du principe du maximum. Il donne une borne de $A_h^{-1}$ indépendante de $h$, c'est-à-dire la stabilité. La formule de Taylor donne la consistance. Les deux ensemble donnent la convergence.
:::

**Étape 1 : principe du maximum discret (point a).** Supposons $A_hU \geq 0$ et, par l'absurde, $\min_i U_i = m < 0$. Soit $i \in \{1, \dots, J\}$ le **plus petit** indice tel que $U_i = m$. Alors $U_{i-1} > m$ (par minimalité de $i$ si $i \geq 2$, et parce que $U_0 = 0 > m$ si $i = 1$) et $U_{i+1} \geq m$ (y compris si $i = J$, car $U_{J+1} = 0$). Donc
$$(A_hU)_i = \frac{(U_i - U_{i-1}) + (U_i - U_{i+1})}{h^2} + c_iU_i < 0,$$
puisque la première parenthèse est strictement négative, la deuxième négative ou nulle, et $c_iU_i \leq 0$. C'est une contradiction.

**Étape 2 : stabilité (point b).** Si $A_hU = 0$, on applique (a) à $U$ et à $-U$ : $U = 0$. La matrice carrée $A_h$ est donc inversible.
Soit $W_i = \frac{x_i(1 - x_i)}{2}$. Une différence seconde est exacte pour un polynôme de degré $2$, et $W$ s'annule en $x_0$ et $x_{J+1}$, donc $(A_hW)_i = 1 + c_iW_i \geq 1$. Soit $F \in \mathbb{R}^J$ avec $\|F\|_\infty \leq 1$ et $U = A_h^{-1}F$. Alors
$$A_h(W \pm U) = A_hW \pm F \geq 0.$$
D'après (a), $W \pm U \geq 0$, c'est-à-dire $|U_i| \leq W_i \leq \frac{1}{8}$. Donc $\|A_h^{-1}\|_\infty \leq \frac{1}{8}$.

**Étape 3 : consistance et convergence (point c).** Soit $\varepsilon_i = (A_h\Pi u)_i - f(x_i)$, où $\Pi u = (u(x_1), \dots, u(x_J))$ ; comme $u(0) = u(1) = 0$, la formule du schéma s'applique à $\Pi u$ jusqu'aux bords. En utilisant l'équation au point $x_i$,
$$\varepsilon_i = \frac{-u(x_i - h) + 2u(x_i) - u(x_i + h)}{h^2} + u''(x_i).$$
La formule de Taylor-Lagrange à l'ordre $4$ donne $u(x_i \pm h) = u(x_i) \pm hu'(x_i) + \frac{h^2}{2}u''(x_i) \pm \frac{h^3}{6}u^{(3)}(x_i) + \frac{h^4}{24}u^{(4)}(\xi_i^\pm)$. En additionnant, les termes impairs se compensent, et
$$|\varepsilon_i| = \frac{h^2}{24}\big|u^{(4)}(\xi_i^+) + u^{(4)}(\xi_i^-)\big| \leq \frac{h^2}{12}\max|u^{(4)}|.$$
Enfin $A_h(\Pi u - U) = \varepsilon$, donc $\|\Pi u - U\|_\infty \leq \|A_h^{-1}\|_\infty\|\varepsilon\|_\infty \leq \frac{1}{8} \times \frac{h^2}{12}\max|u^{(4)}|$. $\blacksquare$

**Illustration.** Pour mesurer une erreur, on choisit la solution d'avance et on en déduit la charge.` + PY(
          'import numpy as np',
          'from scipy.linalg import solve_banded',
          '',
          'def erreur(J):',
          '    h = 1 / (J + 1)',
          '    x = h * np.arange(1, J + 1)',
          '    c = 50 * x                                      # raideur du sol, croissante',
          '    u = np.sin(np.pi * x) + x * (1 - x)             # solution choisie d\'avance',
          '    f = np.pi**2 * np.sin(np.pi * x) + 2 + c * u    # charge correspondante',
          '    bandes = np.array([[-1.] * J, 2 + h**2 * c, [-1.] * J])',
          '    U = solve_banded((1, 1), bandes, h**2 * f)      # système tridiagonal',
          '    return h, np.max(np.abs(U - u))',
          '',
          'for J in (9, 19, 39, 79):',
          '    h, e = erreur(J)',
          "    print(J, '%.2e' % e, 'e / h^2 = %.3f' % (e / h**2))") + r`

| $J$ | Erreur maximale | Erreur divisée par $h^2$ |
| :---: | :---: | :---: |
| $9$ | $2{,}47 \times 10^{-3}$ | $0{,}247$ |
| $19$ | $6{,}18 \times 10^{-4}$ | $0{,}247$ |
| $39$ | $1{,}55 \times 10^{-4}$ | $0{,}247$ |
| $79$ | $3{,}87 \times 10^{-5}$ | $0{,}248$ |

Diviser $h$ par $2$ divise l'erreur par $4$ : l'ordre $2$ est confirmé. Ici $u^{(4)} = \pi^4\sin(\pi x)$, et la borne théorique est $\frac{\pi^4}{96}h^2 \approx 1{,}01\,h^2$ : elle est respectée, environ quatre fois trop prudente, car elle ne tient pas compte de l'appui du sol.

**Retour à la question.** Avec $80$ intervalles, l'erreur de **calcul** est de l'ordre de $10^{-5}$ de la longueur. L'erreur de **modèle** est probablement bien plus grande : raideur mal connue, pentes supposées petites. Raffiner davantage serait inutile. En outre, le modèle permet $u < 0$ quand la charge est dirigée vers le haut : la corde y tirerait sur le sol. Un vrai sol ne fait que pousser, et il faudrait alors une contrainte d'inégalité.`,
        tips: [
          r`Dire où sert l'hypothèse $c \geq 0$ : dans (a). Pour $c = -\pi^2$, le problème continu lui-même est mal posé.`,
          r`Le système tridiagonal se résout en environ $8J$ opérations, contre $\frac{2}{3}J^3$ pour une matrice pleine.`,
          r`Relier les trois mots : l'étape 3 montre explicitement « consistance et stabilité entraînent convergence ».`
        ]
      },
      {
        title: r`Comment débruiter un signal ? Méthode du gradient et conditionnement`,
        lessons: agregLecons([162, 219, 226], []),
        statement: r`**Question.** Un capteur fournit $N$ mesures bruitées $y \in \mathbb{R}^N$ d'une grandeur qui varie lentement, $N \geq 2$. Comment retrouver la grandeur, et combien de calculs faut-il ?
**Modèle.** On cherche un compromis entre fidélité et régularité : on minimise sur $\mathbb{R}^N$
$$J(x) = \frac{1}{2}\sum_{i=1}^N(x_i - y_i)^2 + \frac{\mu}{2}\sum_{i=1}^{N-1}(x_{i+1} - x_i)^2, \qquad \mu > 0.$$
• **(a)** $J$ a un unique minimum $x^*$, solution de $Ax = y$ avec $A = I_N + \mu D^{\mathsf T}D$, où $D$ est la matrice des différences $(Dx)_i = x_{i+1} - x_i$. Les valeurs propres de $A$ sont dans $[1, 1 + 4\mu]$.
• **(b)** Soit $A$ une matrice symétrique dont les valeurs propres sont dans $[m ; M]$, avec $0 < m \leq M$, et $x^*$ la solution de $Ax^* = y$. La méthode du gradient $x_{k+1} = x_k - t(Ax_k - y)$ avec $t = \frac{2}{m + M}$ vérifie
$$\|x_k - x^*\|_2 \leq \left(\frac{M - m}{M + m}\right)^k\|x_0 - x^*\|_2.$$
• **(c)** Pour le débruitage, le pas $t = \frac{1}{1 + 2\mu}$ donne un facteur $\frac{2\mu}{1 + 2\mu}$ qui **ne dépend pas de $N$**.`,
        proof: r`:::idee
Minimiser $J$ revient à résoudre un système linéaire dont on encadre les valeurs propres. La méthode du gradient multiplie l'erreur par la matrice $I - tA$ : on choisit $t$ pour que toutes ses valeurs propres soient aussi petites que possible en valeur absolue.
:::

**Étape 1 : existence du minimum et valeurs propres (point a).** On a $J(x) = \frac{1}{2}\|x - y\|^2 + \frac{\mu}{2}\|Dx\|^2$. Pour $x, v \in \mathbb{R}^N$,
$$J(x + v) = J(x) + \langle x - y + \mu D^{\mathsf T}Dx, v\rangle + \frac{1}{2}\|v\|^2 + \frac{\mu}{2}\|Dv\|^2.$$
Donc $\nabla J(x) = Ax - y$. La matrice $A$ est symétrique et $\langle Av, v\rangle = \|v\|^2 + \mu\|Dv\|^2 \geq \|v\|^2$ : elle est définie positive, donc inversible. Soit $x^* = A^{-1}y$. L'égalité ci-dessus, prise en $x = x^*$, donne $J(x^* + v) = J(x^*) + \frac{1}{2}\langle Av, v\rangle > J(x^*)$ pour $v \neq 0$ : $x^*$ est l'unique minimum.
De plus, $(a - b)^2 \leq 2a^2 + 2b^2$, donc $\|Dv\|^2 \leq 2\sum_{i=1}^{N-1}(v_{i+1}^2 + v_i^2) \leq 4\|v\|^2$. Ainsi $\|v\|^2 \leq \langle Av, v\rangle \leq (1 + 4\mu)\|v\|^2$. En prenant pour $v$ un vecteur propre, on voit que les valeurs propres de $A$ sont dans $[1, 1 + 4\mu]$.

**Étape 2 : vitesse de la méthode du gradient (point b).** Comme $Ax^* = y$, on a $x_{k+1} - x^* = (I - tA)(x_k - x^*)$. La matrice $I - tA$ est symétrique, donc $\|I - tA\|_2$ est le maximum des $|1 - t\lambda|$ pour $\lambda$ valeur propre de $A$. La fonction $\lambda \mapsto |1 - t\lambda|$ est convexe : sur $[m ; M]$, elle est majorée par ses valeurs aux bornes. Pour $t = \frac{2}{m+M}$,
$$1 - tm = \frac{M - m}{M + m}, \qquad 1 - tM = -\frac{M - m}{M + m}.$$
Donc $\|I - tA\|_2 \leq \frac{M - m}{M + m} < 1$, et on conclut par récurrence.

**Étape 3 : retour au débruitage (point c).** On applique (b) avec $m = 1$ et $M = 1 + 4\mu$ : $t = \frac{2}{2 + 4\mu} = \frac{1}{1 + 2\mu}$, et le facteur vaut $\frac{4\mu}{2 + 4\mu} = \frac{2\mu}{1 + 2\mu}$. $\blacksquare$

**Une vérification qualitative.** La somme des coordonnées de $D^{\mathsf T}Dx$ est $\langle D^{\mathsf T}Dx, \mathbf{1}\rangle = \langle Dx, D\mathbf{1}\rangle = 0$, où $\mathbf{1} = (1, \dots, 1)$. Donc $\sum x_i^* = \sum y_i$ : le filtre conserve la moyenne des mesures.

**Illustration.** Le signal de départ est connu, ce qui permet de mesurer l'écart quadratique moyen avant et après traitement.` + PY(
          'import numpy as np',
          '',
          'rng = np.random.default_rng(1)',
          'N, mu = 400, 20.',
          't = np.arange(N) / N',
          'propre = np.sin(2 * np.pi * t) + 0.5 * np.cos(6 * np.pi * t)',
          'y = propre + 0.3 * rng.standard_normal(N)           # mesures bruitées',
          '',
          'def gradient(x):',
          '    d = np.diff(x)                                  # d = Dx, sans former de matrice',
          '    return x - y + mu * (np.concatenate(([0], d)) - np.concatenate((d, [0])))',
          '',
          'def ecart(x):',
          '    return np.sqrt(np.mean((x - propre)**2))',
          '',
          'x, k, pas = np.zeros(N), 0, 1 / (1 + 2 * mu)',
          'while np.linalg.norm(gradient(x)) > 1e-6 * np.linalg.norm(y):',
          '    x, k = x - pas * gradient(x), k + 1',
          "print(k, 'itérations ; écart : %.3f avant, %.3f après' % (ecart(y), ecart(x)))") + r`L'écart passe de $0{,}274$ à $0{,}056$ en $553$ itérations. Avec dix fois plus de points, il faut $557$ itérations : le point (c) est confirmé. L'effet du paramètre $\mu$ est le suivant.

| $\mu$ | $2$ | $20$ | $200$ | $2000$ |
| :--- | :---: | :---: | :---: | :---: |
| Écart final | $0{,}098$ | $0{,}056$ | $0{,}123$ | $0{,}358$ |
| Itérations | $62$ | $553$ | $5339$ | $48\,061$ |

**Retour à la question.** Un $\mu$ trop petit laisse du bruit, un $\mu$ trop grand efface le signal. En pratique, le signal exact est inconnu : on choisit $\mu$ pour que l'écart résiduel $\|x^* - y\|$ corresponde au niveau de bruit annoncé par le fabricant du capteur.
**Critique de la méthode.** Le nombre d'itérations croît comme $\mu$, donc comme le conditionnement. En dimension un, la matrice $A$ est tridiagonale : une résolution directe coûte environ $8N$ opérations et l'emporte largement. Le gradient devient intéressant pour une image, où la matrice n'est plus tridiagonale. Enfin, le terme $(x_{i+1} - x_i)^2$ pénalise fortement les sauts : ce modèle ne convient pas à un signal discontinu.`,
        tips: [
          r`Annoncer dès le début que la méthode directe est préférable ici : le jury appréciera ce recul.`,
          r`Le programme ne forme jamais $A$ : chaque itération coûte un nombre d'opérations proportionnel à $N$.`,
          r`Prolongement possible : le gradient à pas optimal, ou l'interprétation de $x^*$ par la transformée de Fourier (filtre passe-bas) avec des conditions périodiques.`
        ]
      }
    ],
    trueFalse: [
      { q: r`Un schéma consistant avec une équation aux dérivées partielles converge quand $\Delta t$ et $\Delta x$ tendent vers $0$.`, v: false, a: r`Il faut aussi la **stabilité**. Le schéma explicite pour la chaleur, avec $r = \frac{\nu\Delta t}{\Delta x^2}$ fixé égal à $1$, est consistant, mais il multiplie par $1 - 4r = -3$ à chaque pas l'oscillation $(-1)^j$. Les erreurs explosent quand on raffine.` },
      { q: r`Pour $y' = -\lambda y$ avec $\lambda > 0$, le schéma d'Euler implicite donne une suite qui tend vers $0$ pour tout pas $h > 0$.`, v: true, a: r`$y_{n+1} = y_n - \lambda hy_{n+1}$ donne $y_n = (1 + \lambda h)^{-n}y_0$, et $0 < \frac{1}{1 + \lambda h} < 1$. Cela ne signifie pas que le résultat est précis : l'ordre reste $1$.` },
      { q: r`Pour $\partial_tu + c\,\partial_xu = 0$, le schéma explicite centré est stable en norme $L^2$ dès que $\left|\frac{c\Delta t}{\Delta x}\right| \leq 1$.`, v: false, a: r`Son facteur d'amplification est $g(\xi) = 1 - i\sigma\sin\xi$, de module $\sqrt{1 + \sigma^2\sin^2\xi} > 1$ pour $\sin\xi \neq 0$. Si $\sigma \neq 0$ est fixé, le schéma est instable, bien que la condition CFL soit respectée : cette condition est nécessaire, pas suffisante.` },
      { q: r`L'inverse de la matrice tridiagonale du laplacien discret (conditions de Dirichlet) est une matrice tridiagonale.`, v: false, a: r`Pour $J = 3$, l'inverse de $\begin{pmatrix} 2 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 2 \end{pmatrix}$ est $\frac{1}{4}\begin{pmatrix} 3 & 2 & 1 \\ 2 & 4 & 2 \\ 1 & 2 & 3 \end{pmatrix}$, sans aucun zéro. C'est physique : une charge en un point déforme toute la corde. C'est aussi une raison de ne jamais calculer cet inverse.` },
      { q: r`Pour $c > 0$ et $c\Delta t = \Delta x$, le schéma décentré amont donne la solution exacte de l'équation de transport aux points de la grille.`, v: true, a: r`Le schéma devient $u_j^{n+1} = u_{j-1}^n$, donc $u_j^n = u_{j-n}^0 = u_0(x_j - n\Delta x) = u_0(x_j - ct_n)$. C'est la solution exacte.` },
      { q: r`Pour l'équation de la chaleur sur $[0 ; 1]$ avec conditions de Dirichlet et $u_0 \in L^2(0, 1)$, la solution est de classe $\mathcal{C}^\infty$ sur $]0 ; +\infty[ \times [0 ; 1]$.`, v: true, a: r`Les coefficients $b_k$ de $u_0$ sont bornés. Pour $t \geq t_0 > 0$, les termes dérivés $m$ fois en $x$ et $p$ fois en $t$ sont majorés par $C\,k^{m + 2p}e^{-\nu k^2\pi^2t_0}$, terme général d'une série convergente. On dérive donc terme à terme autant de fois que l'on veut.` },
      { q: r`Soit $a$ une forme bilinéaire continue et symétrique sur un espace de Hilbert $H$, avec $a(u, u) > 0$ pour tout $u \neq 0$. Alors, pour toute forme linéaire continue $\ell$, il existe $u$ tel que $a(u, v) = \ell(v)$ pour tout $v$.`, v: false, a: r`Sur $\ell^2(\mathbb{N}^*)$, soit $a(u, v) = \sum_n \frac{u_nv_n}{n}$ et $\ell(v) = \sum_n \frac{v_n}{n}$, continue car $\big(\frac{1}{n}\big) \in \ell^2$. En prenant pour $v$ les vecteurs de la base canonique, on obtient $u_n = 1$ pour tout $n$, et cette suite n'est pas dans $\ell^2$. Il faut la **coercivité** ; en dimension finie, elle résulte de l'hypothèse par compacité.` }
    ],
    traps: [
      r`Confondre l'inconnue discrète $y_n$ et la valeur $y(t_n)$ de la solution exacte : toute l'analyse d'erreur repose sur cette distinction.`,
      r`Citer consistance, stabilité et convergence sans préciser la norme ni ce qui est fixé quand $\Delta t$ et $\Delta x$ tendent vers $0$.`,
      r`Traiter un problème aux limites comme un problème de Cauchy, en avançant depuis une seule extrémité.`,
      r`Montrer une courbe ou une liste de nombres sans commentaire : il faut dire ce qui est tracé, ce que l'on attendait et ce que l'on constate.`,
      r`Appliquer le théorème des extrema liés sans vérifier l'indépendance des gradients des contraintes, ni justifier l'existence d'un minimum.`
    ],
    juryQuestions: [
      { q: r`Comment vérifier expérimentalement l'ordre d'un schéma ?`, a: r`On choisit un cas où la solution exacte est connue, au besoin en fabriquant le second membre à partir d'une solution choisie. On calcule l'erreur $e(h)$ pour $h, \frac{h}{2}, \frac{h}{4}, \dots$ L'ordre est proche de $\log_2\frac{e(h)}{e(h/2)}$. On peut aussi tracer $\ln e$ en fonction de $\ln h$ et lire la pente. Pour $h$ très petit, les erreurs d'arrondi finissent par dominer.` },
      { q: r`Pourquoi le schéma implicite est-il souvent préféré pour l'équation de la chaleur, et le schéma explicite pour le transport ?`, a: r`Pour la chaleur, le schéma explicite impose $\Delta t \leq \frac{h^2}{2\nu}$, bien plus sévère que ce que demande la précision. Pour le transport, la condition $c\Delta t \leq \Delta x$ correspond à un pas de temps qui serait de toute façon nécessaire pour suivre le phénomène : le schéma explicite, qui ne demande aucun système à résoudre, est alors économique.` },
      { q: r`Que devient l'énergie d'une solution de l'équation de la chaleur avec conditions de Neumann homogènes ?`, a: r`La moyenne $\int_0^1u(t, x)\,dx$ est constante, car sa dérivée vaut $\nu[\partial_xu]_0^1 = 0$. En revanche $\int_0^1u^2$ décroît : sa dérivée est $-2\nu\int_0^1(\partial_xu)^2$. La solution tend vers sa moyenne : la barre isolée s'uniformise sans se refroidir.` },
      { q: r`Votre système linéaire a un million d'inconnues. Quelle méthode choisissez-vous ?`, a: r`Tout dépend de la structure. Tridiagonal : factorisation directe, coût proportionnel à $n$. Matrice pleine : $\frac{2}{3}n^3 \approx 7 \times 10^{17}$ opérations, soit de l'ordre d'une semaine à $10^{12}$ opérations par seconde, et la mémoire ($8 \times 10^{12}$ octets) est déjà un obstacle. Matrice creuse issue d'une équation aux dérivées partielles en dimension $2$ ou $3$ : méthode itérative, dont le coût par étape est proportionnel au nombre de coefficients non nuls.` },
      { q: r`D'où vient la condition CFL ?`, a: r`Pour le schéma amont, $u_j^n$ ne dépend que des valeurs initiales entre $x_{j-n}$ et $x_j$. La solution exacte vaut $u_0(x_j - ct_n)$. Si $c\Delta t > \Delta x$, le point $x_j - ct_n$ est à gauche de $x_{j-n}$ : on peut modifier $u_0$ autour de ce point sans changer le résultat numérique, alors que la solution exacte change. Le schéma ne peut donc pas converger.` },
      { q: r`Comment interpréter une valeur propre nulle de la matrice de Neumann ?`, a: r`Les fonctions constantes sont solutions du problème sans source. Le système $AU = F$ n'a donc de solution que si $F$ est orthogonal aux constantes, et la solution est définie à une constante près. Physiquement, une barre isolée n'a d'état stationnaire que si les apports et les pertes se compensent, et le niveau de température dépend de l'état initial.` }
    ],
    recap: [
      r`Question, modèle, preuve, programme commenté, critique, retour à la question.`,
      r`Coûts : LU $\frac23n^3$, Cholesky $\frac13n^3$, système tridiagonal $8n$.`,
      r`Lax-Milgram : forme bilinéaire continue et **coercive** sur un espace de Hilbert $\Rightarrow$ solution unique, $\|u\| \leq \frac{\|\ell\|}{\alpha}$.`,
      r`$-u''(x_j) = \frac{-u(x_{j-1}) + 2u(x_j) - u(x_{j+1})}{h^2} + O(h^2)$ pour $u$ de classe $\mathcal{C}^4$.`,
      r`Consistance et stabilité $\Rightarrow$ convergence. Préciser la norme et ce qui est fixé.`,
      r`Chaleur, schéma explicite : stable si $\Delta t \leq \frac{h^2}{2\nu}$ ; implicite et Crank-Nicolson : toujours stables en norme $L^2$.`,
      r`Transport : $u(t, x) = u_0(x - ct)$ ; schéma décentré amont stable si et seulement si $\sigma = \frac{c\Delta t}{\Delta x} \leq 1$.`,
      r`Extrema liés : gradients des contraintes indépendants, $\nabla J(x^*) = \sum\lambda_i\nabla g_i(x^*)$.`,
      r`Transformée de Fourier rapide : $\frac N2\log_2N$ multiplications au lieu de $N^2$.`
    ],
    flashcards: [
      { q: r`Coût d'une factorisation LU, d'une factorisation de Cholesky, d'un système tridiagonal ?`, a: r`Environ $\frac{2}{3}n^3$, $\frac{1}{3}n^3$ et $8n$ opérations.` },
      { q: r`Valeurs propres du laplacien discret $(-1, 2, -1)$ de taille $J$ ?`, a: r`$4\sin^2\dfrac{k\pi}{2(J+1)}$ pour $1 \leq k \leq J$, avec pour vecteurs propres $\big(\sin\frac{jk\pi}{J+1}\big)_j$.` },
      { q: r`Condition de stabilité du schéma explicite pour la chaleur ?`, a: r`$\dfrac{\nu\Delta t}{\Delta x^2} \leq \dfrac{1}{2}$. Le schéma implicite est stable sans condition.` },
      { q: r`Énoncé du théorème de Lax-Milgram ?`, a: r`Dans un espace de Hilbert réel, si $a$ est bilinéaire, continue et coercive, et $\ell$ linéaire continue, il existe un unique $u$ tel que $a(u, \cdot) = \ell$.` },
      { q: r`Solution de $\partial_tu + c\,\partial_xu = 0$, $u(0, \cdot) = u_0$ ?`, a: r`$u(t, x) = u_0(x - ct)$ : l'information se déplace le long des caractéristiques $x - ct = $ constante.` },
      { q: r`Formule de d'Alembert ?`, a: r`$u(t, x) = \dfrac{\varphi(x - ct) + \varphi(x + ct)}{2} + \dfrac{1}{2c}\displaystyle\int_{x-ct}^{x+ct}\psi$, où $\varphi$ est la position initiale et $\psi$ la vitesse initiale.` },
      { q: r`Hypothèse à vérifier dans le théorème des extrema liés ?`, a: r`Les gradients des contraintes sont linéairement indépendants au point considéré.` },
      { q: r`Coût de la transformée de Fourier rapide de taille $N = 2^p$ ?`, a: r`$\frac{N}{2}\log_2N$ multiplications complexes, au lieu de $N^2$.` },
      { q: r`Inégalité de Poincaré sur $H^1_0(0, L)$ ?`, a: r`$\|u\|_{L^2} \leq \dfrac{L}{\pi}\|u'\|_{L^2}$. Elle donne la coercivité de $\int u'v'$.` }
    ]
  };

  // ----- Exercices rédigés : X = réponse à saisir, Q = choix parmi quatre -----
  const X = (n, tier, title, skill, statement, answer, hint1, hint2, solution, extra) => Object.assign({
    id: `${id}-${n}`, chapterId: id, tier, title, statement, type: 'exact', answer, placeholder: 'Votre réponse', hint1, hint2, solution, skill
  }, extra || {});
  const Q = (n, tier, title, skill, statement, options, correctIndex, hint1, hint2, solution) => ({
    id: `${id}-${n}`, chapterId: id, tier, title, statement, type: 'mcq', options, correctIndex, answer: options[correctIndex], hint1, hint2, solution, skill
  });

  const EXERCISES = [
    X(1, 1, 'Doubler la taille d\'un système', 'Estimer le coût d\'une méthode',
      r`On factorise une grande matrice pleine de taille $n$ par la méthode LU. Par quel nombre le temps de calcul est-il à peu près multiplié quand on double $n$ ?`, '8',
      r`Quel est l'exposant de $n$ dans le coût de la factorisation ?`,
      r`Le coût est environ $\frac{2}{3}n^3$ : remplacez $n$ par $2n$.`,
      r`$\frac{2}{3}(2n)^3 = 8 \times \frac{2}{3}n^3$ : le temps est multiplié par **8**. Pour une matrice tridiagonale, il serait seulement multiplié par $2$.`),
    X(2, 1, 'Un seul point intérieur', 'Discrétiser un problème aux limites',
      r`On discrétise $-u'' = 1$ sur $]0 ; 1[$, $u(0) = u(1) = 0$, par différences finies centrées avec un seul point intérieur $x_1 = \frac{1}{2}$. Quelle valeur $U_1$ obtient-on ?`, '1/8',
      r`Le pas vaut $h = \frac{1}{2}$, et les valeurs aux bords sont connues.`,
      r`L'équation discrète est $\dfrac{-U_0 + 2U_1 - U_2}{h^2} = 1$ avec $U_0 = U_2 = 0$.`,
      r`$\frac{2U_1}{1/4} = 1$, donc $U_1 = \frac{1}{8}$ (**1/8**). C'est la valeur exacte de $u(x) = \frac{x(1-x)}{2}$ en $\frac{1}{2}$, car la dérivée quatrième de $u$ est nulle.`),
    Q(3, 1, 'Problème de Cauchy ou problème aux limites', 'Identifier la nature d\'un problème',
      r`Pour lequel de ces problèmes un schéma d'Euler explicite, calculant les valeurs de proche en proche à partir des données, s'applique-t-il directement ?`,
      [r`$y'' = -\sin y$, $y(0) = 1$, $y'(0) = 0$`, r`$-u'' + u = 1$, $u(0) = u(1) = 0$`, r`$-u'' = f$, $u'(0) = 0$, $u(1) = 0$`, r`$u'' = u^3$, $u(0) = 0$, $u(1) = 1$`], 0,
      r`Où les conditions sont-elles imposées ?`,
      r`On peut avancer pas à pas si toutes les conditions portent sur le même point.`,
      r`Pour $y'' = -\sin y$, position et vitesse sont données en $0$ : c'est un problème de Cauchy, que l'on écrit $Y' = F(Y)$ avec $Y = (y, y')$. Pour les équations en $u$, une condition est imposée à chaque extrémité : ce sont des problèmes aux limites, où les inconnues sont couplées et se calculent toutes ensemble.`),
    X(4, 2, 'Pas maximal pour une équation raide', 'Étudier la stabilité d\'un schéma',
      r`On applique le schéma d'Euler explicite de pas $h$ à $y' = -50y$, $y(0) = 1$. La suite obtenue tend vers $0$ si et seulement si $0 < h < h_0$. Donnez $h_0$.`, '1/25',
      r`Exprimez $y_{n+1}$ en fonction de $y_n$.`,
      r`$y_{n+1} = (1 - 50h)y_n$ : il faut $|1 - 50h| < 1$.`,
      r`$y_n = (1 - 50h)^n$ tend vers $0$ si et seulement si $-1 < 1 - 50h < 1$, c'est-à-dire $0 < h < \frac{2}{50} = \frac{1}{25}$ (**1/25**). Pour $\frac{1}{50} < h < \frac{1}{25}$, la suite tend vers $0$ mais oscille en changeant de signe, ce que la solution exacte ne fait pas.`),
    X(5, 2, 'Transport à vitesse variable', 'Utiliser les caractéristiques',
      r`Soit $u$ la solution de $\partial_tu + x\,\partial_xu = 0$ sur $\mathbb{R}$ avec $u(0, x) = x^2$. Calculez $u(\ln 2, 4)$.`, '4',
      r`Le long d'une courbe $t \mapsto X(t)$ bien choisie, $u(t, X(t))$ est constante.`,
      r`Les caractéristiques vérifient $X' = X$, donc $X(t) = X(0)e^t$.`,
      r`Si $X' = X$, alors $\frac{d}{dt}u(t, X(t)) = \partial_tu + X\partial_xu = 0$. La caractéristique qui passe par $4$ au temps $\ln 2$ part de $4e^{-\ln 2} = 2$. Donc $u(\ln 2, 4) = u(0, 2) = 2^2 =$ **4**.`),
    Q(6, 2, 'Matrice d\'une barre isolée', 'Discrétiser des conditions aux limites',
      r`Une barre est découpée en $3$ cellules de largeur $h$, sans échange de chaleur avec l'extérieur. Les flux entre cellules voisines sont proportionnels aux différences de température. Quelle est la matrice $K$ telle que $U' = -\frac{\nu}{h^2}KU$ ?`,
      [r`$\begin{pmatrix} 1 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & -1 & -1 \\ -1 & 2 & -1 \\ -1 & -1 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & -1 & 0 \\ -1 & 1 & -1 \\ 0 & -1 & 1 \end{pmatrix}$`], 0,
      r`La quantité totale de chaleur doit être conservée.`,
      r`La première cellule n'a qu'une voisine : sa variation est proportionnelle à $U_2 - U_1$.`,
      r`$U_1' = \frac{\nu}{h^2}(U_2 - U_1)$, $U_2' = \frac{\nu}{h^2}(U_1 - 2U_2 + U_3)$ et $U_3' = \frac{\nu}{h^2}(U_2 - U_3)$. La matrice a des coefficients $1$ aux deux coins de la diagonale. Ses colonnes ont une somme nulle : $U_1 + U_2 + U_3$ est constante. La matrice de diagonale $(2, 2, 2)$ avec des $0$ dans les coins opposés correspond à des extrémités maintenues à $0$ ; celle qui a des $-1$ dans ces coins, à un anneau.`),
    X(7, 3, 'Minimum sous contrainte affine', 'Utiliser les multiplicateurs de Lagrange',
      r`Calculez le minimum de $x^2 + 2y^2 + 3z^2$ sur le plan d'équation $x + y + z = 11$.`, '66',
      r`La fonction est strictement convexe et coercive : cherchez l'unique point critique lié.`,
      r`Il existe $\lambda$ tel que $2x = 4y = 6z = \lambda$.`,
      r`$x = \frac{\lambda}{2}$, $y = \frac{\lambda}{4}$, $z = \frac{\lambda}{6}$, donc $\lambda\big(\frac{1}{2} + \frac{1}{4} + \frac{1}{6}\big) = \frac{11}{12}\lambda = 11$ et $\lambda = 12$. Le point est $(6 ; 3 ; 2)$ et la valeur $36 + 18 + 12 =$ **66**. Contrôle : par l'inégalité de Cauchy-Schwarz, $11^2 \leq \big(1 + \frac{1}{2} + \frac{1}{3}\big)(x^2 + 2y^2 + 3z^2)$, ce qui redonne $121 \times \frac{6}{11} = 66$.`),
    X(8, 3, 'Coût d\'une transformée de Fourier rapide', 'Estimer le coût d\'une méthode',
      r`Combien de multiplications complexes l'algorithme de transformée de Fourier rapide usuel (découpage en indices pairs et impairs, $\frac{N}{2}$ multiplications pour recombiner à chaque niveau) effectue-t-il pour $N = 1024$ points ?`, '5120',
      r`Écrivez la relation de récurrence vérifiée par le nombre $M(N)$ de multiplications.`,
      r`$M(N) = 2M\big(\frac{N}{2}\big) + \frac{N}{2}$ et $M(1) = 0$.`,
      r`Il y a $\log_2N = 10$ niveaux, et chaque niveau coûte $\frac{N}{2} = 512$ multiplications. Le total est $512 \times 10 =$ **5120**, contre plus d'un million ($N^2 = 1\,048\,576$) pour le calcul direct.`),
    X(9, 3, 'Facteur d\'amplification d\'un schéma implicite', 'Étudier la stabilité d\'un schéma',
      r`Pour l'équation de la chaleur, le schéma implicite s'écrit $u_j^{n+1} - r(u_{j+1}^{n+1} - 2u_j^{n+1} + u_{j-1}^{n+1}) = u_j^n$. On prend $r = \frac{1}{2}$ et $u_j^0 = (-1)^j$ pour $j \in \mathbb{Z}$. La solution bornée est $u_j^n = g^n(-1)^j$. Que vaut $g$ ?`, '1/3',
      r`Reportez $u_j^{n+1} = g\,u_j^n$ dans le schéma.`,
      r`Pour $u_j = (-1)^j$, $u_{j+1} - 2u_j + u_{j-1} = -4u_j$.`,
      r`Le schéma donne $g(1 + 4r) = 1$, donc $g = \frac{1}{1 + 4r} = \frac{1}{3}$ (**1/3**). L'oscillation la plus rapide de la grille est fortement amortie. Avec le schéma explicite et le même $r$, le facteur serait $1 - 4r = -1$.`),
    X(10, 4, 'Constante de Poincaré', 'Utiliser une formulation variationnelle',
      r`Quelle est la plus petite constante $C$ telle que $\displaystyle\int_0^{3\pi}u^2 \leq C\int_0^{3\pi}u'^2$ pour toute fonction $u$ de classe $\mathcal{C}^1$ sur $[0, 3\pi]$ nulle en $0$ et en $3\pi$ ?`, '9',
      r`Prolongez $u$ en une fonction impaire et périodique, puis utilisez l'égalité de Parseval.`,
      r`Sur $[0 ; L]$, on développe $u$ en série de $\sin\frac{k\pi x}{L}$ ; dériver multiplie le coefficient d'indice $k$ par $\frac{k\pi}{L}$.`,
      r`Avec $L = 3\pi$, $u = \sum_{k \geq 1}b_k\sin\frac{k\pi x}{L}$. L'égalité de Parseval donne $\int_0^Lu^2 = \frac{L}{2}\sum b_k^2$ et $\int_0^Lu'^2 = \frac{L}{2}\sum\big(\frac{k\pi}{L}\big)^2b_k^2 \geq \big(\frac{\pi}{L}\big)^2\int_0^Lu^2$. La meilleure constante est $\big(\frac{L}{\pi}\big)^2 =$ **9**, atteinte pour $u(x) = \sin\frac{x}{3}$.`),
    Q(11, 4, 'Diffusion numérique', 'Interpréter un schéma',
      r`On applique le schéma décentré amont à $\partial_tu + c\,\partial_xu = 0$ avec $c > 0$ et $\sigma = \frac{c\Delta t}{\Delta x} < 1$. De quelle équation le schéma est-il une approximation à l'ordre $2$, ce qui explique l'étalement des fronts observé ?`,
      [r`$\partial_tu + c\,\partial_xu = \frac{c\Delta x}{2}(1 - \sigma)\,\partial_{xx}u$`, r`$\partial_tu + c\,\partial_xu = -\frac{c\Delta x}{2}(1 - \sigma)\,\partial_{xx}u$`, r`$\partial_tu + c(1 - \sigma)\,\partial_xu = 0$`, r`$\partial_tu + c\,\partial_xu = \frac{c\Delta x}{2}(1 + \sigma)\,\partial_{xx}u$`], 0,
      r`Faites un développement de Taylor du schéma à l'ordre $2$, en gardant les termes en $\partial_{tt}u$ et $\partial_{xx}u$.`,
      r`Pour une solution, $\partial_{tt}u = c^2\partial_{xx}u$ au premier ordre.`,
      r`Le schéma s'écrit $\partial_tu + \frac{\Delta t}{2}\partial_{tt}u + c\,\partial_xu - \frac{c\Delta x}{2}\partial_{xx}u + \cdots = 0$. En remplaçant $\partial_{tt}u$ par $c^2\partial_{xx}u$, on obtient $\partial_tu + c\,\partial_xu = \big(\frac{c\Delta x}{2} - \frac{c^2\Delta t}{2}\big)\partial_{xx}u = \frac{c\Delta x}{2}(1 - \sigma)\partial_{xx}u$. Le coefficient de diffusion est positif si $\sigma < 1$, nul si $\sigma = 1$ (schéma exact), et négatif si $\sigma > 1$, ce qui correspond à l'instabilité.`),
    X(12, 4, 'Limite de Crank-Nicolson pour un grand pas', 'Étudier la stabilité d\'un schéma',
      r`Pour l'équation de la chaleur et l'oscillation $u_j = (-1)^j$, le schéma de Crank-Nicolson $u^{n+1}_j - u^n_j = \frac{r}{2}\big(\delta u^{n+1}_j + \delta u^n_j\big)$, où $\delta u_j = u_{j+1} - 2u_j + u_{j-1}$, multiplie $u$ par $g(r)$ à chaque pas. Quelle est la limite de $g(r)$ quand $r \to +\infty$ ?`, '-1',
      r`Pour cette oscillation, $\delta u_j = -4u_j$.`,
      r`$g - 1 = \frac{r}{2}(-4g - 4)$.`,
      r`$g(1 + 2r) = 1 - 2r$, donc $g(r) = \frac{1 - 2r}{1 + 2r} \to$ **-1**. Le schéma est stable pour tout $r$, puisque $|g| < 1$, mais un grand pas de temps laisse subsister des oscillations très peu amorties, sans réalité physique. Le schéma implicite, dont le facteur $\frac{1}{1 + 4r}$ tend vers $0$, n'a pas ce défaut.`)
  ];

  // ----- Textes de modélisation (courts et originaux), avec questions et corrigé -----
  const DS = [
    {
      id: 'agreg-24-ds-01', title: 'Texte : un médicament entre le sang et les tissus', difficulty: 2, points: 6,
      statement: r`**Le texte.** Un médicament est injecté en une fois dans le sang. Il passe du sang vers les tissus, revient en partie dans le sang, et il est éliminé par les reins à partir du sang. On note $q_1(t)$ et $q_2(t)$ les quantités présentes dans le sang et dans les tissus, $t$ étant exprimé en jours. On admet que chaque échange est proportionnel à la quantité présente dans le compartiment de départ :
$$q_1' = -(a + e)q_1 + bq_2, \qquad q_2' = aq_1 - bq_2, \qquad q_1(0) = Q > 0, \quad q_2(0) = 0,$$
avec $a, b, e > 0$. On note $M$ la matrice de ce système. L'effet recherché se produit dans les tissus ; un excès dans le sang est toxique. On veut une simulation fiable, sans quantités négatives.

1. Interpréter les trois constantes. Montrer que la quantité totale $q_1 + q_2$ décroît tant que $q_1 \geq 0$. À quoi correspond $\int_0^Te\,q_1$ ?
2. Justifier l'existence et l'unicité d'une solution sur $\mathbb{R}$, et montrer que $q_1(t) \geq 0$ et $q_2(t) \geq 0$ pour tout $t \geq 0$. On pourra ajouter à $M$ un multiple de l'identité.
3. Montrer que $M$ a deux valeurs propres réelles distinctes strictement négatives. Conséquence pour le patient ?
4. On prend $a = 3$, $b = 2$, $e = 4$ et $Q = 7$. Calculer $q_1$ et $q_2$, puis l'instant où $q_2$ est maximale.
5. Avec ces valeurs, on applique le schéma d'Euler explicite de pas $h$. Pour quels $h$ les quantités calculées tendent-elles vers $0$ pour toute donnée initiale ? Pour quels $h$ restent-elles positives pour toute donnée initiale positive ?
6. Montrer que le schéma d'Euler implicite n'a aucune de ces deux contraintes.
7. Commenter une simulation avec $h = 0{,}3$ et discuter les limites du modèle.`,
      solution: r`**1.** $a$ et $b$ sont les taux de passage du sang vers les tissus et des tissus vers le sang, $e$ le taux d'élimination, tous en jour$^{-1}$. En additionnant, $(q_1 + q_2)' = -eq_1 \leq 0$. En intégrant, $\int_0^Teq_1 = Q - q_1(T) - q_2(T)$ : c'est la quantité éliminée par les reins entre $0$ et $T$.

**2.** Le système est linéaire à coefficients constants : il a une unique solution, définie sur $\mathbb{R}$, $q(t) = \exp(tM)q(0)$. Soit $\gamma = a + b + e$. La matrice $M + \gamma I = \begin{pmatrix} b & b \\ a & a + e \end{pmatrix}$ a tous ses coefficients positifs, donc $\exp(t(M + \gamma I)) = \sum_n \frac{t^n}{n!}(M + \gamma I)^n$ aussi pour $t \geq 0$. Comme $\gamma I$ commute avec $M$, $\exp(tM) = e^{-\gamma t}\exp(t(M + \gamma I))$ est à coefficients positifs. Appliquée à $(Q, 0)$, elle donne $q_1(t) \geq 0$ et $q_2(t) \geq 0$.

**3.** $\operatorname{tr} M = -(a + b + e)$ et $\det M = (a + e)b - ab = eb > 0$. Le discriminant du polynôme caractéristique est
$$(a + b + e)^2 - 4be = (a + e - b)^2 + 4ab > 0.$$
Les valeurs propres sont donc réelles et distinctes. Leur produit est strictement positif et leur somme strictement négative : elles sont toutes deux strictement négatives. Le médicament finit par être éliminé, à une vitesse exponentielle fixée à long terme par la valeur propre la plus proche de $0$.

**4.** $M = \begin{pmatrix} -7 & 2 \\ 3 & -2 \end{pmatrix}$, $\chi_M = X^2 + 9X + 8 = (X + 1)(X + 8)$. Vecteurs propres : $(1 ; 3)$ pour $-1$ et $(2 ; -1)$ pour $-8$. On décompose $(7 ; 0) = (1 ; 3) + 3(2 ; -1)$, d'où
$$q_1(t) = e^{-t} + 6e^{-8t}, \qquad q_2(t) = 3e^{-t} - 3e^{-8t}.$$
$q_2'(t) = -3e^{-t} + 24e^{-8t}$ s'annule quand $e^{7t} = 8$, soit $t^* = \frac{\ln 8}{7} \approx 0{,}30$ jour, environ $7$ heures ; $q_2' > 0$ avant et $q_2' < 0$ après : c'est le maximum.

**5.** Le schéma est $q^{n+1} = (I + hM)q^n$. La matrice $I + hM$ est diagonalisable, de valeurs propres $1 - h$ et $1 - 8h$. Les suites tendent toutes vers $0$ si et seulement si $|1 - h| < 1$ et $|1 - 8h| < 1$, c'est-à-dire $0 < h < \frac{1}{4}$.
Elles restent positives pour toute donnée initiale positive si et seulement si $I + hM = \begin{pmatrix} 1 - 7h & 2h \\ 3h & 1 - 2h \end{pmatrix}$ est à coefficients positifs (prendre les vecteurs de la base canonique), c'est-à-dire $h \leq \frac{1}{7}$. La positivité est plus exigeante que la stabilité.

**6.** Le schéma implicite est $(I - hM)q^{n+1} = q^n$. On a $\det(I - hM) = (1 + h)(1 + 8h) > 0$ et
$$(I - hM)^{-1} = \frac{1}{(1 + h)(1 + 8h)}\begin{pmatrix} 1 + 2h & 2h \\ 3h & 1 + 7h \end{pmatrix}.$$
Ses coefficients sont positifs et ses valeurs propres $\frac{1}{1 + h}$, $\frac{1}{1 + 8h}$ sont dans $]0 ; 1[$ : positivité et convergence vers $0$ pour tout $h > 0$.

**7.** Programme et résultats au temps $T = 3$ :` + PY(
        'import numpy as np',
        '',
        'M = np.array([[-7., 2], [3, -2]])',
        'I = np.eye(2)',
        '',
        'def simule(h, implicite, T=3.):',
        '    B = np.linalg.inv(I - h * M) if implicite else I + h * M   # taille 2 : inverse sans danger',
        '    q, plus_bas = np.array([7., 0]), 0.',
        '    for _ in range(round(T / h)):',
        '        q = B @ q',
        '        plus_bas = min(plus_bas, q.min())',
        '    return np.round(q, 3), round(plus_bas, 2)',
        '',
        'for h in (0.3, 0.2, 0.1):',
        "    print(h, 'explicite', simule(h, False), 'implicite', simule(h, True))",
        "print('exact', np.exp(-3), 3 * np.exp(-3))") + r`

| $h$ | Explicite : $q(3)$ | Plus basse valeur | Implicite : $q(3)$ |
| :---: | :---: | :---: | :---: |
| $0{,}3$ | $(173{,}6 ; -86{,}7)$ | $-123{,}93$ | $(0{,}073 ; 0{,}218)$ |
| $0{,}2$ | $(0{,}032 ; 0{,}107)$ | $-2{,}8$ | $(0{,}065 ; 0{,}195)$ |
| $0{,}1$ | $(0{,}042 ; 0{,}127)$ | $0$ | $(0{,}057 ; 0{,}172)$ |

La valeur exacte est $(0{,}050 ; 0{,}149)$ environ. Pour $h = 0{,}3 > \frac{1}{4}$, le schéma explicite explose. Pour $h = 0{,}2$, il est stable, mais il affiche $-2{,}8$ unités dans le sang au premier pas : c'est absurde. Pour $h = 0{,}1 < \frac{1}{7}$, tout est cohérent. Le schéma implicite reste raisonnable partout, mais il n'est que d'ordre $1$.
*Limites du modèle.* L'élimination peut saturer à forte dose : le terme $eq_1$ serait remplacé par $\frac{eq_1}{1 + q_1/K}$ et le système deviendrait non linéaire. Les constantes varient d'un patient à l'autre : on les estime par moindres carrés à partir de prises de sang. Enfin, un traitement réel comporte des prises répétées ; par linéarité, on additionne alors des solutions décalées dans le temps.`
    },
    {
      id: 'agreg-24-ds-02', title: 'Texte : une pollution descend la rivière', difficulty: 3, points: 8,
      statement: r`**Le texte.** Un produit est déversé accidentellement dans une rivière qui coule à la vitesse constante $c > 0$. Il se dégrade au taux $k \geq 0$. Sa concentration $u(t, x)$ au temps $t$ et à l'abscisse $x$ est modélisée par
$$\partial_tu + c\,\partial_xu = -ku, \qquad u(0, x) = u_0(x), \qquad t \geq 0,\ x \in \mathbb{R}.$$
Une station de pompage située en aval doit savoir **quand** fermer ses vannes et **pendant combien de temps**. On calcule $u$ avec le schéma
$$\frac{u_j^{n+1} - u_j^n}{\Delta t} + c\,\frac{u_j^n - u_{j-1}^n}{\Delta x} = -ku_j^n, \qquad u_j^0 = u_0(j\Delta x), \quad j \in \mathbb{Z},$$
et on pose $\sigma = \frac{c\Delta t}{\Delta x}$. Sur un premier essai, la tache calculée arrive à l'heure, mais elle semble plus longue et moins concentrée que prévu.

1. On suppose $u_0$ de classe $\mathcal{C}^1$. Montrer que le problème a une unique solution de classe $\mathcal{C}^1$ et la calculer.
2. On prend $c = 2$ km/h, $k = 0{,}05$ h$^{-1}$ ; la tache initiale occupe $8 \leq x \leq 12$ (en km) et la station est à l'abscisse $30$. Répondre à la question posée, d'après la solution exacte. Quelle fraction de la concentration maximale initiale arrive à la station quand le centre de la tache l'atteint ?
3. Montrer que, si $\sigma + k\Delta t \leq 1$, le schéma conserve la positivité et $\sup_j|u_j^{n+1}| \leq (1 - k\Delta t)\sup_j|u_j^n|$.
4. On suppose $u_0$ de classe $\mathcal{C}^2$, bornée ainsi que ses dérivées d'ordre $1$ et $2$, et $T > 0$. Sous la condition de la question 3, montrer que l'erreur maximale pour $n\Delta t \leq T$ est majorée par $C(\Delta t + \Delta x)$, où $C$ ne dépend que de $T$, $c$, $k$ et $u_0$.
5. On suppose $k = 0$, $0 < \sigma \leq 1$, $u_0 \geq 0$, non nulle sur la grille et à support borné. Soit $m_n = \sum_ju_j^n$, $G_n = \frac{1}{m_n}\sum_jj\Delta x\,u_j^n$ et $V_n = \frac{1}{m_n}\sum_j(j\Delta x - G_n)^2u_j^n$. Montrer que $m_n$ est constante, que $G_n = G_0 + cn\Delta t$ et que $V_n = V_0 + n\sigma(1 - \sigma)\Delta x^2$. On pourra introduire une variable aléatoire de loi $\big(\frac{u_j^n}{m_n}\big)_j$. Expliquer l'observation du texte.
6. Que conseiller à la station si elle utilise ce programme ? Que manque-t-il au modèle ?`,
      solution: r`**1.** *Unicité.* Soit $u$ une solution et $x_0 \in \mathbb{R}$. La fonction $\varphi(t) = u(t, x_0 + ct)$ vérifie $\varphi'(t) = (\partial_tu + c\,\partial_xu)(t, x_0 + ct) = -k\varphi(t)$, donc $\varphi(t) = e^{-kt}u_0(x_0)$. Avec $x_0 = x - ct$, $u(t, x) = e^{-kt}u_0(x - ct)$. *Existence.* Cette fonction est $\mathcal{C}^1$ et on vérifie directement l'équation.

**2.** La tache se déplace sans se déformer. Son avant, en $12$, atteint la station après $\frac{30 - 12}{2} = 9$ h, son arrière, en $8$, après $\frac{30 - 8}{2} = 11$ h : il faut fermer pendant $2$ h, de $9$ h à $11$ h après l'accident. Le centre arrive après $10$ h ; la concentration y est multipliée par $e^{-0{,}05 \times 10} = e^{-0{,}5} \approx 0{,}61$.

**3.** Le schéma s'écrit $u_j^{n+1} = (1 - \sigma - k\Delta t)u_j^n + \sigma u_{j-1}^n$. Sous la condition donnée, les deux coefficients sont positifs, de somme $1 - k\Delta t$. Donc la positivité est conservée, et $|u_j^{n+1}| \leq (1 - k\Delta t)\sup_i|u_i^n|$.

**4.** La solution exacte $u(t, x) = e^{-kt}u_0(x - ct)$ a des dérivées secondes bornées par une constante $K$ qui ne dépend que de $c$, $k$ et $u_0$. La formule de Taylor donne
$$\frac{u(t_{n+1}, x_j) - u(t_n, x_j)}{\Delta t} + c\,\frac{u(t_n, x_j) - u(t_n, x_{j-1})}{\Delta x} + ku(t_n, x_j) = R_j^n, \qquad |R_j^n| \leq \frac{K}{2}(\Delta t + c\Delta x),$$
puisque $\partial_tu + c\,\partial_xu + ku = 0$. L'erreur $e_j^n = u(t_n, x_j) - u_j^n$ vérifie $e_j^{n+1} = (1 - \sigma - k\Delta t)e_j^n + \sigma e_{j-1}^n + \Delta t\,R_j^n$ et $e_j^0 = 0$. D'après la question 3, $\sup_j|e_j^{n+1}| \leq \sup_j|e_j^n| + \Delta t\,\frac{K}{2}(\Delta t + c\Delta x)$. En additionnant $n$ inégalités avec $n\Delta t \leq T$, $\sup_j|e_j^n| \leq \frac{KT}{2}(\Delta t + c\Delta x)$.

**5.** Pour $k = 0$, $u_j^{n+1} = (1 - \sigma)u_j^n + \sigma u_{j-1}^n$. En additionnant sur $j$ (sommes finies), $m_{n+1} = m_n$. Soit $m$ cette valeur, strictement positive. Soit $X_0$ une variable aléatoire de loi $P(X_0 = j\Delta x) = \frac{u_j^0}{m}$ et $B_1, B_2, \dots$ des variables de Bernoulli de paramètre $\sigma$, indépendantes entre elles et de $X_0$. Posons $X_{n+1} = X_n + B_{n+1}\Delta x$. Par la formule des probabilités totales, $P(X_{n+1} = j\Delta x) = (1 - \sigma)P(X_n = j\Delta x) + \sigma P(X_n = (j-1)\Delta x)$ : par récurrence, $\big(\frac{u_j^n}{m}\big)_j$ est la loi de $X_n$. Donc
$$G_n = E(X_n) = E(X_0) + n\sigma\Delta x = G_0 + cn\Delta t, \qquad V_n = \operatorname{Var}(X_n) = V_0 + n\sigma(1 - \sigma)\Delta x^2,$$
par indépendance. Le centre avance exactement à la vitesse $c$ : la tache arrive à l'heure. Mais sa variance augmente de $n\sigma(1 - \sigma)\Delta x^2 = cT(1 - \sigma)\Delta x$, avec $T = n\Delta t$, alors qu'elle devrait rester constante. La masse étant conservée, la tache s'étale et son maximum baisse. Cette **diffusion numérique** est un défaut du schéma, pas un phénomène physique. Elle disparaît pour $\sigma = 1$.

**6.** Programme, avec une tache initiale régulière de hauteur $1$ :` + PY(
        'import numpy as np',
        '',
        'c, k, L, T = 2., 0.05, 60., 10.          # km/h, 1/h, km, h',
        '',
        'def u0(x):                               # tache entre 8 et 12 km, hauteur 1',
        '    return np.where(np.abs(x - 10) < 2, np.cos(np.pi * (x - 10) / 4)**2, 0)',
        '',
        'def decentre(J, sigma):',
        '    dx = L / J',
        '    N = int(np.ceil(c * T / (sigma * dx)))',
        '    dt = T / N',
        '    s = c * dt / dx                      # nombre de Courant réellement utilisé',
        '    x = dx * np.arange(J + 1)',
        '    u = u0(x)',
        '    for _ in range(N):',
        '        u[1:] = (1 - s - k * dt) * u[1:] + s * u[:-1]',
        '        u[0] = 0                         # rien n\'arrive de l\'amont',
        '    return u.max(), np.abs(u - np.exp(-k * T) * u0(x - c * T)).max()',
        '',
        'for J in (300, 600, 1200, 2400):',
        "    print(J, 'maximum %.3f, erreur %.3f' % decentre(J, 0.8))") + r`

| Nombre de mailles | Maximum calculé | Erreur maximale |
| :---: | :---: | :---: |
| $300$ | $0{,}415$ | $0{,}193$ |
| $600$ | $0{,}488$ | $0{,}119$ |
| $1200$ | $0{,}540$ | $0{,}067$ |
| $2400$ | $0{,}571$ | $0{,}036$ |

Le maximum exact est $0{,}607$. L'erreur finit par être divisée par un peu moins de $2$ quand on double le nombre de mailles : ordre $1$, et convergence lente.
*Conseil.* Le programme sous-estime le pic, ce qui est dangereux pour un seuil de potabilité, et surestime la durée du passage, ce qui est prudent. Il faut un maillage fin, ou $\sigma$ proche de $1$, ou un schéma d'ordre $2$. Ici, la formule exacte suffit.
*Critique du modèle.* Une vraie rivière disperse réellement le produit : il faudrait ajouter $D\,\partial_{xx}u$ avec un coefficient mesuré, à ne pas confondre avec la diffusion numérique. La vitesse dépend aussi du lieu et du débit ; les caractéristiques deviennent alors les solutions de $X' = c(t, X)$.`
    },
    {
      id: 'agreg-24-ds-03', title: 'Texte : accorder une corde virtuelle', difficulty: 4, points: 10,
      statement: r`**Le texte.** On veut synthétiser le son d'une corde de guitare en résolvant numériquement l'équation des ondes. La corde a pour longueur $\ell$, ses extrémités sont fixes, et son déplacement transversal $u(t, x)$ vérifie
$$\partial_{tt}u = c^2\,\partial_{xx}u, \qquad u(t, 0) = u(t, \ell) = 0,$$
où $c > 0$ dépend de la tension et de la masse de la corde. On divise la corde en $J \geq 2$ intervalles de longueur $h = \frac{\ell}{J}$, on choisit $\Delta t > 0$, et on pose $\sigma = \frac{c\Delta t}{h}$. Le schéma est, pour $1 \leq j \leq J - 1$ et $n \geq 1$,
$$u_j^{n+1} - 2u_j^n + u_j^{n-1} = \sigma^2(u_{j+1}^n - 2u_j^n + u_{j-1}^n), \qquad u_0^n = u_J^n = 0.$$
Un musicien écoute le résultat et le juge **légèrement faux** pour certains réglages de $J$ et de $\Delta t$. L'oreille perçoit un écart de hauteur en *cents* : l'écart entre deux fréquences $f$ et $g$ est $1200\log_2\frac{g}{f}$. Un écart de moins de $5$ cents est peu audible.

1. Soit $u$ une solution de classe $\mathcal{C}^2$ sur $\mathbb{R}_+ \times [0, \ell]$. Montrer que $E(t) = \frac{1}{2}\int_0^\ell\big((\partial_tu)^2 + c^2(\partial_xu)^2\big)dx$ est constante. En déduire qu'il existe au plus une solution pour une position et une vitesse initiales données.
2. Déterminer les solutions non nulles de la forme $\cos(\omega t)\sin(\kappa x)$, avec $\omega, \kappa > 0$. Quelles sont les fréquences $f_k$ de la corde ? Calculer $c$ pour $\ell = 0{,}65$ m et $f_1 = 110$ Hz.
3. Soit $k \in \{1, \dots, J-1\}$ et $\theta_k = \frac{k\pi}{2J}$. Montrer que $u_j^n = a_n\sin\frac{jk\pi}{J}$ est solution du schéma si et seulement si $a_{n+1} - 2(1 - 2\sigma^2\sin^2\theta_k)a_n + a_{n-1} = 0$ pour tout $n \geq 1$.
4. Montrer que, si $\sigma \leq 1$, toute solution du schéma est bornée quand $n \to +\infty$. Montrer que, si $\sigma > 1$, il existe des solutions non bornées dès que $J$ est assez grand.
5. On suppose $\sigma \leq 1$. Montrer que $a_n = \cos(n\varphi_k)$ convient, où $\varphi_k \in\, ]0 ; \pi[$ est défini par $\sin\frac{\varphi_k}{2} = \sigma\sin\theta_k$. La fréquence calculée est donc $g_k = \frac{\varphi_k}{2\pi\Delta t}$. Montrer que $g_k \leq f_k$, avec égalité si et seulement si $\sigma = 1$, et que, à $\sigma$ et $k$ fixés, $\dfrac{g_k}{f_k} = 1 - \dfrac{1 - \sigma^2}{6}\theta_k^2 + O\big(\frac{1}{J^4}\big)$.
6. Expliquer la remarque du musicien. Pour $\sigma = \frac{1}{2}$, estimer l'écart en cents sur la note fondamentale pour $J = 10$, puis les valeurs de $J$ pour lesquelles il est inférieur à $1$ cent. Que dire des harmoniques ?
7. Quel réglage conseiller ? Quels défauts du modèle un musicien remarquerait-il encore ?`,
      solution: r`**1.** $u$ est $\mathcal{C}^2$ : on dérive sous le signe intégral sur le segment $[0, \ell]$ :
$$E'(t) = \int_0^\ell\big(\partial_tu\,\partial_{tt}u + c^2\,\partial_xu\,\partial_{xt}u\big)dx = c^2\int_0^\ell\big(\partial_tu\,\partial_{xx}u + \partial_xu\,\partial_{xt}u\big)dx = c^2\big[\partial_tu\,\partial_xu\big]_0^\ell = 0,$$
car $u(t, 0) = u(t, \ell) = 0$ pour tout $t$ entraîne $\partial_tu = 0$ aux extrémités.
Si deux solutions ont les mêmes données initiales, leur différence $w$ est solution avec $E(0) = 0$, donc $E(t) = 0$ pour tout $t$. L'intégrande est continue et positive : $\partial_tw = 0$ partout, et $w(t, x) = w(0, x) = 0$.

**2.** En reportant dans l'équation, $\omega = c\kappa$. La condition en $0$ est satisfaite. Celle en $\ell$ s'écrit $\sin(\kappa\ell) = 0$ (prendre $t = 0$), donc $\kappa = \frac{k\pi}{\ell}$, $k \in \mathbb{N}^*$. La fréquence est $f_k = \frac{\omega}{2\pi} = \frac{kc}{2\ell}$. Pour $f_1 = 110$ Hz, $c = 2 \times 0{,}65 \times 110 = 143$ m/s.

**3.** Posons $s_j = \sin\frac{jk\pi}{J} = \sin(2j\theta_k)$. On a $s_0 = s_J = 0$ et
$$s_{j+1} - 2s_j + s_{j-1} = 2(\cos 2\theta_k - 1)s_j = -4\sin^2\theta_k\,s_j.$$
Le schéma devient $(a_{n+1} - 2a_n + a_{n-1})s_j = -4\sigma^2\sin^2\theta_k\,a_ns_j$ pour tout $j$. Comme $s_1 \neq 0$, c'est équivalent à la relation annoncée.

**4.** Les vecteurs $(\sin\frac{jk\pi}{J})_{1 \leq j \leq J-1}$, pour $1 \leq k \leq J-1$, sont des vecteurs propres d'une même matrice symétrique de taille $J - 1$, associés aux valeurs propres distinctes $-4\sin^2\theta_k$ : ils forment une base de $\mathbb{R}^{J-1}$. Toute solution du schéma est donc une somme de $J - 1$ solutions du type précédent.
L'équation caractéristique est $X^2 - 2\beta X + 1 = 0$, avec $\beta = 1 - 2s^2$ et $s = \sigma\sin\theta_k > 0$.
*Si $\sigma \leq 1$* : comme $0 < \theta_k < \frac{\pi}{2}$, on a $0 < s < 1$, donc $-1 < \beta < 1$. Les racines sont complexes conjuguées, distinctes et de produit $1$, donc de module $1$. Chaque suite $(a_n)$ est bornée, et la somme aussi.
*Si $\sigma > 1$* : on prend $k = J - 1$. Alors $\theta_k = \frac{\pi}{2} - \frac{\pi}{2J} \to \frac{\pi}{2}$, donc $s \to \sigma > 1$. Pour $J$ assez grand, $s > 1$ et $\beta < -1$ : les racines sont réelles, distinctes et de produit $1$, donc l'une a un module strictement supérieur à $1$. La suite géométrique associée n'est pas bornée.

**5.** $\cos((n+1)\varphi) + \cos((n-1)\varphi) = 2\cos\varphi\cos(n\varphi)$, donc $a_n = \cos(n\varphi_k)$ convient si $\cos\varphi_k = 1 - 2\sin^2\frac{\varphi_k}{2} = 1 - 2\sigma^2\sin^2\theta_k$ : c'est la définition de $\varphi_k$, qui existe et est unique dans $]0 ; \pi[$ car $0 < \sigma\sin\theta_k < 1$.
Par ailleurs, $2\pi f_k\Delta t = \frac{k\pi c\Delta t}{\ell} = \frac{k\pi\sigma}{J} = 2\sigma\theta_k$. Donc
$$\frac{g_k}{f_k} = \frac{\varphi_k}{2\sigma\theta_k} = \frac{\arcsin(\sigma\sin\theta_k)}{\sigma\theta_k}.$$
La fonction $\sin$ est strictement concave sur $[0, \frac{\pi}{2}]$ et nulle en $0$, donc $\sin(\sigma\theta) \geq \sigma\sin\theta$ pour $\sigma \in\, ]0 ; 1]$ et $\theta \in\, ]0 ; \frac{\pi}{2}[$, avec égalité si et seulement si $\sigma = 1$. En appliquant $\arcsin$, strictement croissante, $g_k \leq f_k$, avec le même cas d'égalité.
Quand $\theta \to 0$, $\sigma\sin\theta = \sigma\theta - \frac{\sigma\theta^3}{6} + O(\theta^5)$ et $\arcsin y = y + \frac{y^3}{6} + O(y^5)$, donc $\arcsin(\sigma\sin\theta) = \sigma\theta\Big(1 - \frac{\theta^2}{6} + \frac{\sigma^2\theta^2}{6} + O(\theta^4)\Big)$, d'où le résultat, puisque $\theta_k = \frac{k\pi}{2J}$.

**6.** Pour $\sigma < 1$, toutes les fréquences calculées sont trop basses : la corde virtuelle sonne faux. L'écart en cents est environ $-\frac{1200}{\ln 2} \times \frac{1 - \sigma^2}{6}\theta_k^2$. Pour $\sigma = \frac{1}{2}$ et $k = 1$, cela donne $-\frac{534}{J^2}$ environ : $-5{,}3$ cents pour $J = 10$, à la limite de l'audible. L'écart est inférieur à $1$ cent dès que $J \geq 24$ ($23^2 = 529$ et $24^2 = 576$).
Pour l'harmonique $k$, l'écart est à peu près multiplié par $k^2$ : avec $J = 24$, le dixième harmonique est faux d'environ $100$ cents, un demi-ton. Les harmoniques ne sont plus des multiples entiers de la fondamentale, ce qui altère le **timbre** plus encore que la hauteur.

**7.** Mesure de la fréquence à partir des passages par zéro du milieu de la corde :` + PY(
        'import numpy as np',
        '',
        'L, f1 = 0.65, 110.                      # longueur (m), fréquence visée (Hz)',
        'c = 2 * L * f1                          # 143 m/s',
        '',
        'def frequence(J, sigma, duree=1.0):',
        '    dt = sigma * L / J / c',
        '    u = np.sin(np.pi * np.arange(J + 1) / J)     # premier mode, vitesse nulle',
        '    v = u.copy()                                 # premier pas, à l\'ordre 2',
        '    v[1:-1] += sigma**2 / 2 * (u[2:] - 2*u[1:-1] + u[:-2])',
        '    zeros, t, m = [], dt, J // 2',
        '    for n in range(int(duree / dt)):',
        '        w = np.zeros(J + 1)',
        '        w[1:-1] = 2*v[1:-1] - u[1:-1] + sigma**2 * (v[2:] - 2*v[1:-1] + v[:-2])',
        '        if v[m] > 0 >= w[m]:                     # passage par zéro en descendant',
        '            zeros.append(t + dt * v[m] / (v[m] - w[m]))',
        '        u, v, t = v, w, t + dt',
        '    return (len(zeros) - 1) / (zeros[-1] - zeros[0])',
        '',
        'for J, s in ((10, 1.0), (10, 0.5), (20, 0.5), (40, 0.5)):',
        '    f = frequence(J, s)',
        "    print(J, s, '%.3f Hz, %.2f cents' % (f, 1200 * np.log2(f / f1)))") + r`

| $J$ | $\sigma$ | Fréquence mesurée | Écart en cents |
| :---: | :---: | :---: | :---: |
| $10$ | $1$ | $110{,}000$ Hz | $0$ |
| $10$ | $0{,}5$ | $109{,}660$ Hz | $-5{,}36$ |
| $20$ | $0{,}5$ | $109{,}915$ Hz | $-1{,}34$ |
| $40$ | $0{,}5$ | $109{,}979$ Hz | $-0{,}33$ |

L'écart est divisé par $4$ quand $J$ double : le schéma est d'ordre $2$, et la formule de la question 5 est confirmée. **Conseil** : choisir $\sigma = 1$, c'est-à-dire $\Delta t = \frac{h}{c}$. Toutes les fréquences sont alors exactes, même avec peu de points. Réduire $\Delta t$ sans réduire $h$ dégrade le résultat, ce qui est contraire à l'intuition. Mais $\sigma = 1$ est la limite de stabilité : si la tension augmente (la vitesse $c$ aussi), le calcul explose. De plus, une vraie carte son impose $\Delta t$, et $\frac{\ell}{c\Delta t}$ n'est pas forcément entier.
*Défauts du modèle.* La note ne s'éteint jamais, puisque l'énergie est conservée : il faut un terme d'amortissement, plus fort pour les sons aigus. La raideur réelle de la corde, un terme en $\partial_{xxxx}u$, rend les harmoniques un peu trop hauts. Enfin, on n'entend pas la corde elle-même, mais la caisse qu'elle met en vibration.`
    }
  ];

  (window.MATHS_COURSES = window.MATHS_COURSES || {})[id] = COURSE;
  // ----- Explication de chaque choix faux, dans l'ordre des options (la première est la bonne) -----
  const POURQUOI = {
    3: [
      r`Une condition porte sur $u(0)$, l'autre sur $u(1)$ : connaît-on $u'(0)$ pour commencer le calcul ?`,
      r`On connaît $u'(0)$, mais l'autre condition porte sur $u(1)$ : connaît-on $u(0)$ pour commencer le calcul ?`,
      r`On connaît $u(0)$, mais pas $u'(0)$ : l'autre condition est donnée en $1$. Peut-on avancer de proche en proche ?`
    ],
    6: [
      r`Cette matrice correspond à des extrémités maintenues à $0$. Pour une barre isolée, la somme des températures reste constante : que doit valoir la somme de chaque colonne ?`,
      r`Cette matrice relie aussi les cellules $1$ et $3$ : c'est celle d'un anneau. Sont-elles voisines dans une barre ?`,
      r`La cellule du milieu échange avec deux voisines : que doit valoir son coefficient diagonal ?`
    ],
    11: [
      r`Un coefficient de diffusion négatif raidirait les fronts et rendrait l'équation instable : est-ce compatible avec l'étalement observé ?`,
      r`Cette équation transporte la solution sans la déformer : seule la vitesse change. Quel terme peut étaler un front ?`,
      r`Pour $\sigma = 1$, le schéma transporte exactement les valeurs, donc la diffusion numérique doit s'annuler. Vérifiez le signe de la contribution de $\partial_{tt}u$.`
    ]
  };
  EXERCISES.forEach((e) => {
    const m = POURQUOI[+e.id.slice(id.length + 1)];
    if (m) e.explanations = ['', ...m];
  });

  (window.MATHS_EXERCISES = window.MATHS_EXERCISES || {})[id] = EXERCISES;
  (window.MATHS_DS_BANK = window.MATHS_DS_BANK || {})[id] = DS;
})();
