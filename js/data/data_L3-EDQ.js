/**
 * L3-EDQ : équations différentielles, étude qualitative et stabilité. Exercices rédigés, fiche de TD et devoirs. Contenu original.
 * Le cours est dans js/data/cours/L3-EDQ.js, les exercices générés dans js/complementsL3d.js.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_EXERCISES = window.MATHS_EXERCISES || {};
  window.MATHS_WORKSHEETS = window.MATHS_WORKSHEETS || {};
  window.MATHS_DS_BANK = window.MATHS_DS_BANK || {};

  window.MATHS_EXERCISES['L3-EDQ'] = [
    // ------------------------------------------------------------------ palier 1
    {
      id: 'L3-EDQ-1', tier: 1, type: 'exact', title: 'Résoudre en s\'appuyant sur la solution nulle',
      skill: 'Utiliser l\'unicité avant de diviser',
      statement: r`Soit $x$ la solution maximale de $x' = -2t\,x^2$ telle que $x(0) = 1$.

**Calculer $x(3)$.**`,
      answer: '1/10', acceptedAnswers: ['0,1'], placeholder: 'Une fraction',
      hint1: r`La fonction nulle est solution. Que peut-on en déduire pour $x$ ? A-t-on le droit de diviser par $x^2$ ?`,
      hint2: r`Calcule la dérivée de $\frac{1}{x}$.`,
      solution: r`**Unicité.** Le second membre est de classe $\mathcal{C}^1$ et la fonction nulle est solution. Comme $x(0) = 1$, $x$ ne s'annule jamais : on peut diviser par $x^2$.

**Calcul.** $\left(\frac{1}{x}\right)' = -\frac{x'}{x^2} = 2t$, donc $\frac{1}{x(t)} = 1 + t^2$ et $x(t) = \frac{1}{1 + t^2}$.

Cette fonction est définie sur $\mathbb{R}$ : c'est bien la solution maximale. Donc $x(3) = \frac{1}{10}$.`
    },
    {
      id: 'L3-EDQ-2', tier: 1, type: 'exact', title: 'Repérer le seul équilibre stable',
      skill: 'Étudier la stabilité des équilibres d\'une équation autonome',
      statement: r`On considère l'équation $x' = (x - 1)(x - 3)(x + 2)$. Un seul de ses équilibres est stable.

**Lequel ?**`,
      answer: '1', placeholder: 'Un entier',
      hint1: r`Les équilibres sont les zéros du second membre. Étudie le signe de $f(x)$ de part et d'autre de chacun.`,
      hint2: r`Un équilibre est stable si $f$ passe du signe $+$ au signe $-$ quand $x$ augmente.`,
      solution: r`Les équilibres sont $-2$, $1$ et $3$. Le signe de $f(x) = (x - 1)(x - 3)(x + 2)$ donne le sens de variation des solutions :

| Zone | Signe de $f$ | Solution |
|:---:|:---:|:---:|
| $x < -2$ | $-$ | décroît |
| $-2 < x < 1$ | $+$ | croît |
| $1 < x < 3$ | $-$ | décroît |
| $x > 3$ | $+$ | croît |

Les flèches pointent vers $1$ des deux côtés : $1$ est stable. Elles s'éloignent de $-2$ et de $3$.

**Contrôle.** $f'(1) = (1 - 3)(1 + 2) = -6 < 0$, $f'(-2) = (-3) \times (-5) = 15 > 0$ et $f'(3) = 2 \times 5 = 10 > 0$.`
    },
    {
      id: 'L3-EDQ-3', tier: 1, type: 'mcq', title: 'Nature de l\'origine d\'un système linéaire',
      skill: 'Classer un système linéaire plan par la trace et le déterminant',
      statement: r`Quelle est la nature de l'origine pour le système $x' = 2x - 5y$, $y' = x - 2y$ ?`,
      options: ['Un centre', 'Un col', 'Un foyer stable', 'Un nœud stable'], correctIndex: 0, answer: 'Un centre',
      hint1: r`Écris la matrice du système, puis calcule sa trace $\tau$ et son déterminant $\delta$.`,
      hint2: r`Compare $\delta$ à $0$, puis $\tau^2$ à $4\delta$.`,
      solution: r`$A = \begin{pmatrix} 2 & -5 \\ 1 & -2 \end{pmatrix}$ : $\tau = 0$ et $\delta = -4 + 5 = 1 > 0$. Les valeurs propres sont $\pm i$ : l'origine est un centre, les orbites sont des ellipses.`,
      explanations: [
        r`$\tau = 0$ et $\delta > 0$ : les valeurs propres sont imaginaires pures.`,
        r`Il faudrait $\delta < 0$. Attention au signe : $\delta = 2 \times (-2) - (-5) \times 1 = 1$.`,
        r`Il faudrait $\tau < 0$. Ici la trace est nulle : rien n'attire vers l'origine.`,
        r`Il faudrait deux valeurs propres réelles strictement négatives.`
      ]
    },
    {
      id: 'L3-EDQ-4', tier: 1, type: 'exact', title: 'Deux itérées de Picard',
      skill: 'Utiliser l\'équation intégrale',
      statement: r`Pour le problème $x' = t + x$, $x(0) = 1$, on part de la fonction constante $\varphi_0 = 1$ et on pose
$$\varphi_{n+1}(t) = 1 + \int_0^t \big(s + \varphi_n(s)\big)\,ds.$$

**Calculer $\varphi_2(1)$.**`,
      answer: '19/6', placeholder: 'Une fraction irréductible',
      hint1: r`Calcule d'abord $\varphi_1(t)$ en entier, comme fonction de $t$.`,
      hint2: r`$\varphi_1(t) = 1 + t + \frac{t^2}{2}$. Remplace ensuite $\varphi_1(s)$ dans l'intégrale.`,
      solution: r`$\varphi_1(t) = 1 + \int_0^t (s + 1)\,ds = 1 + t + \frac{t^2}{2}$.

$\varphi_2(t) = 1 + \int_0^t \left(1 + 2s + \frac{s^2}{2}\right)ds = 1 + t + t^2 + \frac{t^3}{6}$.

Donc $\varphi_2(1) = 3 + \frac{1}{6} = \frac{19}{6} \approx 3{,}17$.

**Contrôle.** La solution exacte est $x(t) = 2e^t - 1 - t$, et $x(1) = 2e - 2 \approx 3{,}44$ : les itérées s'en approchent.`
    },
    // ------------------------------------------------------------------ palier 2
    {
      id: 'L3-EDQ-5', tier: 2, type: 'exact', title: 'Une explosion au temps d\'un logarithme',
      skill: 'Déterminer l\'intervalle de définition d\'une solution maximale',
      statement: r`Soit $x$ la solution maximale de $x' = x^2 + x$ telle que $x(0) = 1$. Son intervalle de définition est $]-\infty ; T[$.

**Déterminer la valeur exacte de $T$.**`,
      answer: 'ln(2)', acceptedAnswers: ['ln 2', 'ln2'], placeholder: 'Ex. : ln(5)',
      hint1: r`Pourquoi $x$ reste-t-elle strictement positive ? Tu peux alors séparer les variables.`,
      hint2: r`$\frac{1}{x^2 + x} = \frac{1}{x} - \frac{1}{x + 1}$.`,
      solution: r`La fonction nulle est solution, donc $x > 0$ par unicité. On sépare :
$$\frac{x'}{x} - \frac{x'}{x + 1} = 1.$$
On intègre entre $0$ et $t$, avec $x(0) = 1$ :
$$\ln\frac{x(t)}{x(t) + 1} = t + \ln\frac{1}{2}.$$

Ainsi $\frac{x}{x + 1} = \frac{e^t}{2}$, puis $x(t) = \dfrac{e^t}{2 - e^t}$.

Le dénominateur est strictement positif si et seulement si $t < \ln 2$, et $x(t) \to +\infty$ en $\ln 2$. Donc $T = \ln(2)$.`
    },
    {
      id: 'L3-EDQ-6', tier: 2, type: 'exact', title: 'Propagation d\'une erreur de mesure',
      skill: 'Appliquer le lemme de Gronwall',
      statement: r`Soit $x$ et $y$ les solutions de $x' = t + \sin x$ telles que $x(0) = 1$ et $y(0) = 1{,}01$.

La dépendance par rapport au point de départ fournit une majoration de $|x(3) - y(3)|$. **Donner ce majorant, arrondi au centième.**`,
      answer: '0,2', acceptedAnswers: ['0,20'], placeholder: 'Ex. : 0,35',
      hint1: r`Trouve une constante de Lipschitz de $x \mapsto t + \sin x$.`,
      hint2: r`$|\sin x - \sin y| \le |x - y|$, donc $k = 1$. L'écart initial est multiplié par $e^{kt}$ au plus.`,
      solution: r`$|\sin x - \sin y| \le |x - y|$ : le second membre est $1$-lipschitzien en $x$.

Donc $|x(t) - y(t)| \le 0{,}01\,e^{t}$ pour $t \ge 0$, et
$$|x(3) - y(3)| \le 0{,}01\,e^3 \approx 0{,}20.$$

C'est une majoration dans le pire des cas : l'écart réel est plus petit, car $\cos x$ n'est pas toujours égal à $1$ le long de la solution.`
    },
    {
      id: 'L3-EDQ-7', tier: 2, type: 'exact', title: 'Linéariser autour d\'un équilibre',
      skill: 'Calculer une matrice jacobienne et conclure',
      statement: r`On considère le système $x' = y$, $y' = -x + x^3 - y$. Le point $(1 ; 0)$ est un équilibre.

**Donner le couple $(\tau ; \delta)$ formé de la trace et du déterminant de la matrice jacobienne en ce point.**`,
      answer: '(-1;-2)', placeholder: '(trace ; déterminant)',
      hint1: r`La jacobienne contient les dérivées partielles : première ligne pour $x'$, deuxième ligne pour $y'$.`,
      hint2: r`$\frac{\partial}{\partial x}(-x + x^3 - y) = -1 + 3x^2$. Remplace ensuite $x$ par $1$.`,
      solution: r`$J(x, y) = \begin{pmatrix} 0 & 1 \\ -1 + 3x^2 & -1 \end{pmatrix}$, donc $J(1, 0) = \begin{pmatrix} 0 & 1 \\ 2 & -1 \end{pmatrix}$.

$\tau = -1$ et $\delta = 0 \times (-1) - 1 \times 2 = -2$.

Comme $\delta < 0$, les valeurs propres ($1$ et $-2$) sont de signes contraires. L'une est strictement positive : l'équilibre $(1 ; 0)$ est instable, bien que la trace soit négative.`
    },
    {
      id: 'L3-EDQ-8', tier: 2, type: 'exact', title: 'La vitesse qui fait faire un tour au pendule',
      skill: 'Utiliser une intégrale première',
      statement: r`Un pendule vérifie $x'' = -4\sin x$, où $x$ est l'angle avec la verticale basse. On le lance depuis la position basse ($x(0) = 0$) avec la vitesse $x'(0) = v > 0$.

**Quelle valeur $v$ doit-elle dépasser pour que le pendule fasse des tours complets ?**`,
      answer: '4', placeholder: 'Un entier',
      hint1: r`Cherche une quantité constante : multiplie l'équation par $x'$.`,
      hint2: r`$H = \frac{x'^2}{2} - 4\cos x$. Pour dépasser la position haute, il faut arriver en $x = \pi$ avec une vitesse non nulle.`,
      solution: r`$H = \frac{x'^2}{2} - 4\cos x$ est constante. Au départ, $H = \frac{v^2}{2} - 4$.

Donc $\frac{x'^2}{2} = \frac{v^2}{2} - 4 + 4\cos x \ge \frac{v^2}{2} - 8$.

• Si $v > 4$, le membre de droite est strictement positif : $x'$ ne s'annule jamais et $x$ augmente indéfiniment.

• Si $v < 4$, l'égalité $\frac{x'^2}{2} = \frac{v^2}{2} - 4 + 4\cos x$ interdit à $x$ d'atteindre $\pi$ : le pendule oscille.

• Si $v = 4$, il s'approche de la position haute sans jamais l'atteindre.

La valeur à dépasser est $4$.`
    },
    // ------------------------------------------------------------------ palier 3
    {
      id: 'L3-EDQ-9', tier: 3, type: 'exact', answerType: 'intervalle', title: 'Stabiliser un système par un paramètre',
      skill: 'Traduire la stabilité asymptotique par la trace et le déterminant',
      statement: r`Pour $m \in \mathbb{R}$, on considère $X' = AX$ avec $A = \begin{pmatrix} m & 2 \\ -1 & -3 \end{pmatrix}$.

**Pour quelles valeurs de $m$ toutes les solutions tendent-elles vers $0$ en $+\infty$ ?**

*Écrire un intervalle, par exemple ]-1 ; 3/2[ ou ]-∞ ; 5[.*`,
      answer: ']-∞;2/3[', placeholder: ']a ; b[',
      hint1: r`Quelles sont les deux conditions sur la trace et sur le déterminant ?`,
      hint2: r`Il faut $\tau < 0$ **et** $\delta > 0$. Attention au sens de l'inégalité en divisant par un nombre négatif.`,
      solution: r`$\tau = m - 3$ et $\delta = -3m + 2$.

• $\tau < 0$ équivaut à $m < 3$.

• $\delta > 0$ équivaut à $m < \frac{2}{3}$.

Les deux conditions doivent être vraies ensemble : $m \in \left]-\infty ; \frac{2}{3}\right[$.

Entre $\frac{2}{3}$ et $3$, la trace est négative mais le déterminant est négatif aussi : l'origine est un col.`
    },
    {
      id: 'L3-EDQ-10', tier: 3, type: 'mcq', title: 'Choisir l\'argument qui prouve qu\'une solution est globale',
      skill: 'Justifier la durée de vie d\'une solution',
      statement: r`Soit $x$ la solution maximale de $x' = -x^5 + \cos t$ telle que $x(0) = 0$. Quel argument prouve qu'elle est définie sur $[0 ; +\infty[$ ?`,
      options: [
        r`Les constantes $2$ et $-2$ sont des barrières pour l'avenir : la solution reste dans $[-2 ; 2]$`,
        r`Le second membre est de classe $\mathcal{C}^\infty$ sur $\mathbb{R}^2$`,
        r`Le second membre est lipschitzien en $x$ sur $\mathbb{R}$`,
        r`La croissance du second membre est au plus affine en $x$`
      ],
      correctIndex: 0,
      answer: r`Les constantes $2$ et $-2$ sont des barrières pour l'avenir : la solution reste dans $[-2 ; 2]$`,
      hint1: r`Élimine d'abord les arguments faux : que se passe-t-il pour $x^5$ quand $x$ est grand ?`,
      hint2: r`Quel est le signe de $x'$ quand $x = 2$ ? Et quand $x = -2$ ?`,
      solution: r`Pour $v = 2$ : $f(t, 2) = -32 + \cos t < 0 = v'$, donc $v$ est une barrière supérieure. Pour $v = -2$ : $f(t, -2) = 32 + \cos t > 0 = v'$, donc $v$ est une barrière inférieure.

Comme $-2 \le x(0) \le 2$, la solution reste dans le compact $[-2 ; 2]$ pour $t \ge 0$. Elle est donc définie sur $[0 ; +\infty[$.`,
      explanations: [
        r`Une solution coincée entre deux fonctions continues ne peut pas exploser.`,
        r`Vrai, mais insuffisant : le second membre de $x' = x^2$ est aussi de classe $\mathcal{C}^\infty$, et ses solutions explosent.`,
        r`Faux : la dérivée $-5x^4$ n'est pas bornée sur $\mathbb{R}$. Il est seulement **localement** lipschitzien.`,
        r`Faux : $|x|^5$ n'est pas majoré par une fonction affine de $|x|$.`
      ]
    },
    {
      id: 'L3-EDQ-11', tier: 3, type: 'exact', title: 'Régler une fonction de Liapounov',
      skill: 'Construire une fonction de Liapounov',
      statement: r`Pour le système $x' = y - x^3$, $y' = -3x - y^3$, on cherche une fonction de Liapounov de la forme $V(x, y) = x^2 + my^2$.

**Pour quelle valeur de $m$ le terme en $xy$ disparaît-il de $\dot{V}$ ?**`,
      answer: '1/3', placeholder: 'Une fraction',
      hint1: r`$\dot{V} = 2x\,x' + 2my\,y'$. Remplace $x'$ et $y'$ par leurs expressions.`,
      hint2: r`Rassemble les termes en $xy$ : l'un vient de $2x \times y$, l'autre de $2my \times (-3x)$.`,
      solution: r`$\dot{V} = 2x(y - x^3) + 2my(-3x - y^3) = (2 - 6m)\,xy - 2x^4 - 2my^4$.

Le terme en $xy$ disparaît pour $m = \frac{1}{3}$. Alors $\dot{V} = -2x^4 - \frac{2}{3}y^4 < 0$ hors de $(0 ; 0)$.

Comme $V = x^2 + \frac{y^2}{3}$ est strictement positive hors de l'origine, l'équilibre est asymptotiquement stable. La linéarisation ne permettait pas de le dire : la jacobienne $\begin{pmatrix} 0 & 1 \\ -3 & 0 \end{pmatrix}$ a pour valeurs propres $\pm i\sqrt{3}$.`
    },
    {
      id: 'L3-EDQ-12', tier: 3, type: 'exact', title: 'Le plus grand quota de pêche supportable',
      skill: 'Discuter les équilibres selon un paramètre',
      statement: r`Une population de poissons, en tonnes, vérifie $x' = 0{,}6\,x\left(1 - \dfrac{x}{50}\right) - h$, où $t$ est en années et $h \ge 0$ est la quantité pêchée par an.

**Quelle est la plus grande valeur de $h$ pour laquelle il existe un équilibre ?**`,
      answer: '7,5', acceptedAnswers: ['15/2'], placeholder: 'En tonnes par an',
      hint1: r`Un équilibre est une solution de $0{,}6x\left(1 - \frac{x}{50}\right) = h$. Que représente le membre de gauche ?`,
      hint2: r`C'est un trinôme du second degré : où atteint-il son maximum ?`,
      solution: r`Soit $g(x) = 0{,}6x\left(1 - \frac{x}{50}\right)$. Il existe un équilibre si et seulement si $h$ est une valeur prise par $g$.

$g$ est un trinôme qui s'annule en $0$ et $50$ : son maximum est atteint en $x = 25$ et vaut $0{,}6 \times 25 \times \frac{1}{2} = 7{,}5$.

Pour $h > 7{,}5$, on a $x' \le 7{,}5 - h < 0$ tant que $x \ge 0$ : la population disparaît en un temps fini. Le quota maximal est $7{,}5$ tonnes par an.`
    },
    // ------------------------------------------------------------------ palier 4
    {
      id: 'L3-EDQ-13', tier: 4, type: 'exact', title: 'Encadrer l\'instant d\'explosion',
      skill: 'Comparer à des équations connues',
      statement: r`Soit $x$ la solution maximale de $x' = (1 + e^{-t})\,x^2$ telle que $x(0) = 2$, et $T$ sa borne supérieure de définition.

Pour $t \ge 0$, on remplace $1 + e^{-t}$ par sa borne inférieure, puis par sa borne supérieure. **Quel encadrement $a \le T \le b$ obtient-on ? Donner le couple $(a ; b)$.**`,
      answer: '(1/4;1/2)', placeholder: '(a ; b)',
      hint1: r`Pour $t \ge 0$, $1 < 1 + e^{-t} \le 2$. Laquelle des deux équations $v' = v^2$ et $v' = 2v^2$ explose le plus tôt ?`,
      hint2: r`La solution de $v' = kv^2$, $v(0) = 2$ explose à l'instant $\frac{1}{2k}$.`,
      solution: r`Pour $t \ge 0$, $1 < 1 + e^{-t} \le 2$, donc $x^2 \le x' \le 2x^2$.

• $v' = v^2$, $v(0) = 2$ : $v(t) = \frac{2}{1 - 2t}$ minore $x$, donc $T \le \frac{1}{2}$.

• $u' = 2u^2$, $u(0) = 2$ : $u(t) = \frac{2}{1 - 4t}$ majore $x$. Elle est finie avant $\frac{1}{4}$, donc $T \ge \frac{1}{4}$.

L'encadrement est $(a ; b) = \left(\frac{1}{4} ; \frac{1}{2}\right)$.

**Contrôle.** Ici, on peut calculer : $\frac{1}{x(t)} = \frac{1}{2} - t - 1 + e^{-t}$ s'annule pour $T + 1 - e^{-T} = \frac{1}{2}$, soit $T \approx 0{,}27$.`
    },
    {
      id: 'L3-EDQ-14', tier: 4, type: 'exact', title: 'L\'effet paradoxal de la pêche',
      skill: 'Utiliser les moyennes d\'un système proies et prédateurs',
      statement: r`Des sardines ($x$) et des requins ($y$), en milliers, vérifient $x' = x(1{,}2 - 0{,}4y)$ et $y' = y(-0{,}9 + 0{,}3x)$.

On pêche les deux espèces avec le même effort : on ajoute $-0{,}3x$ à la première équation et $-0{,}3y$ à la seconde. Le système reste de type Lotka-Volterra.

**Donner le couple (moyenne des sardines ; moyenne des requins) sur une période, avec la pêche.**`,
      answer: '(4;9/4)', acceptedAnswers: ['(4;2,25)'], placeholder: '(sardines ; requins)',
      hint1: r`Regroupe les termes : quels sont les nouveaux coefficients $a$ et $c$ de $x' = x(a - by)$, $y' = y(-c + dx)$ ?`,
      hint2: r`Sur une période, la moyenne de $x$ est $\frac{c}{d}$ et celle de $y$ est $\frac{a}{b}$.`,
      solution: r`Avec la pêche : $x' = x(0{,}9 - 0{,}4y)$ et $y' = y(-1{,}2 + 0{,}3x)$. Donc $a = 0{,}9$, $b = 0{,}4$, $c = 1{,}2$ et $d = 0{,}3$.

• Moyenne des sardines : $\frac{c}{d} = \frac{1{,}2}{0{,}3} = 4$.

• Moyenne des requins : $\frac{a}{b} = \frac{0{,}9}{0{,}4} = 2{,}25$.

Sans pêche, ces moyennes étaient $\frac{0{,}9}{0{,}3} = 3$ et $\frac{1{,}2}{0{,}4} = 3$. Une pêche modérée **augmente** donc le nombre moyen de proies et diminue celui des prédateurs.`
    },
    {
      id: 'L3-EDQ-15', tier: 4, type: 'exact', title: 'Vitesse au passage par l\'équilibre',
      skill: 'Utiliser la conservation de l\'énergie',
      statement: r`Un ressort raide vérifie $x'' = -x - x^3$. On le lâche sans vitesse en $x(0) = 2$.

**Quelle est la valeur exacte de sa vitesse $|x'|$ quand il passe par $x = 0$ ?**`,
      answer: '2√3', acceptedAnswers: ['√12'], placeholder: 'Ex. : 5√2',
      hint1: r`On ne sait pas écrire $x(t)$ simplement. Quelle quantité reste constante ?`,
      hint2: r`$H = \frac{x'^2}{2} + \frac{x^2}{2} + \frac{x^4}{4}$. Écris sa valeur au départ, puis au passage par $0$.`,
      solution: r`On multiplie par $x'$ : $x'x'' + xx' + x^3x' = 0$. Donc $H = \frac{x'^2}{2} + \frac{x^2}{2} + \frac{x^4}{4}$ est constante.

• Au départ : $H = 0 + \frac{4}{2} + \frac{16}{4} = 6$.

• En $x = 0$ : $H = \frac{x'^2}{2}$.

Donc $x'^2 = 12$ et $|x'| = 2\sqrt{3} \approx 3{,}46$.

La ligne de niveau $H = 6$ est une courbe fermée qui ne contient aucun équilibre : le mouvement est périodique.`
    },
    {
      id: 'L3-EDQ-16', tier: 4, type: 'exact', title: 'Retrouver un système à partir de son portrait',
      skill: 'Passer des droites propres à la matrice',
      statement: r`Le portrait de phase de $X' = AX$ est un nœud stable. On sait que :

• $\begin{pmatrix} 1 \\ 1 \end{pmatrix}$ est vecteur propre pour la valeur propre $-1$ ;

• $\begin{pmatrix} 1 \\ -2 \end{pmatrix}$ est vecteur propre pour la valeur propre $-4$.

On note $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$. **Donner le quadruplet $(a ; b ; c ; d)$.**`,
      answer: '(-2;1;2;-3)', placeholder: '(a ; b ; c ; d)',
      hint1: r`Traduis chaque information par une égalité $AV = \lambda V$ : tu obtiens quatre équations.`,
      hint2: r`Pour la première ligne : $a + b = -1$ et $a - 2b = -4$.`,
      solution: r`$A\begin{pmatrix} 1 \\ 1 \end{pmatrix} = \begin{pmatrix} -1 \\ -1 \end{pmatrix}$ et $A\begin{pmatrix} 1 \\ -2 \end{pmatrix} = \begin{pmatrix} -4 \\ 8 \end{pmatrix}$.

• Première ligne : $a + b = -1$ et $a - 2b = -4$, donc $b = 1$ et $a = -2$.

• Deuxième ligne : $c + d = -1$ et $c - 2d = 8$, donc $d = -3$ et $c = 2$.

$A = \begin{pmatrix} -2 & 1 \\ 2 & -3 \end{pmatrix}$.

**Contrôle.** $\tau = -5 = -1 - 4$ et $\delta = 6 - 2 = 4 = (-1) \times (-4)$. Les orbites arrivent à l'origine tangentes à la droite $y = x$, celle de la valeur propre la plus lente.`
    }
  ];

  window.MATHS_WORKSHEETS['L3-EDQ'] = [
    {
      id: 'L3-EDQ-fiche_td', filename: 'TD_L3_Equations_Differentielles_Qualitatif.md',
      title: 'Feuille de TD L3 : Équations différentielles, étude qualitative et stabilité',
      statement: r`## Travaux Dirigés L3 : Équations différentielles, étude qualitative et stabilité

### Exercice 1 : Le seau percé (5 points)
Un seau percé se vide selon la loi $h' = -2\sqrt{|h|}$, où $h(t)$ est la hauteur d'eau.
1. Résoudre l'équation tant que $h > 0$, avec $h(0) = h_0 > 0$. À quel instant $t_v$ le seau est-il vide ?
2. Vérifier que la fonction égale à $(\sqrt{h_0} - t)^2$ pour $t \le \sqrt{h_0}$, puis à $0$, est solution sur $\mathbb{R}$.
3. On trouve le seau vide à l'instant $t = 10$. Montrer qu'une infinité de solutions vérifient $h(10) = 0$. Peut-on dire quand le seau s'est vidé ?
4. Quelle hypothèse du théorème de Cauchy-Lipschitz est en défaut ?

### Exercice 2 : Une espèce menacée (5 points)
Une population (en centaines) vérifie $x' = x(x - 1)(4 - x)$, avec $x(0) \ge 0$.
1. Déterminer les équilibres, leur stabilité, et tracer la ligne de phase.
2. Donner la limite de $x$ en $+\infty$ selon $x(0)$.
3. Montrer que toutes les solutions issues de $x(0) \ge 0$ sont définies sur $[0 ; +\infty[$.
4. On suppose $0 < x(0) \le \frac{1}{2}$. Montrer que $x(t) \le x(0)\,e^{-7t/4}$ pour $t \ge 0$.

### Exercice 3 : Une bille dans un double puits (5 points)
On pose $V(x, y) = \frac{(x^2 - 1)^2}{4} + \frac{y^2}{2}$ et on étudie le système $x' = -\frac{\partial V}{\partial x}$, $y' = -\frac{\partial V}{\partial y}$.
1. Écrire le système et déterminer ses équilibres.
2. Donner la nature de chaque équilibre à l'aide de la linéarisation.
3. Montrer que $V$ décroît le long de chaque solution, strictement si la solution n'est pas constante. En déduire que les solutions sont définies sur $[0 ; +\infty[$ et qu'aucune solution non constante n'est périodique.
4. Déterminer la limite de $(x(t), y(t))$ en $+\infty$ selon le signe de $x(0)$.

### Exercice 4 : Une frontière circulaire (5 points)
On considère $x' = -y + x(x^2 + y^2 - 1)$ et $y' = x + y(x^2 + y^2 - 1)$.
1. Déterminer la nature de l'équilibre $(0 ; 0)$ par linéarisation.
2. On pose $\rho = x^2 + y^2$. Montrer que $\rho' = 2\rho(\rho - 1)$.
3. Discuter le comportement des solutions selon que $\rho(0) < 1$, $\rho(0) = 1$ ou $\rho(0) > 1$.
4. Résoudre l'équation vérifiée par $\rho$. Si $\rho(0) = \rho_0 > 1$, à quel instant la solution explose-t-elle ?`,
      solution: r`### Correction Exercice 1
1. Tant que $h > 0$ : $\left(\sqrt{h}\right)' = \frac{h'}{2\sqrt{h}} = -1$, donc $\sqrt{h(t)} = \sqrt{h_0} - t$ et $h(t) = (\sqrt{h_0} - t)^2$. Le seau est vide à l'instant $t_v = \sqrt{h_0}$.
2. Pour $t < \sqrt{h_0}$, la dérivée vaut $-2(\sqrt{h_0} - t) = -2\sqrt{h(t)}$. Pour $t > \sqrt{h_0}$, les deux membres sont nuls. En $t = \sqrt{h_0}$, les dérivées à gauche et à droite sont nulles : la fonction est dérivable et l'équation est vérifiée.
3. Pour tout $s \le 10$, la fonction égale à $(s - t)^2$ pour $t \le s$, puis à $0$, est solution (question 2, décalée dans le temps) et s'annule en $10$. Il y a donc une infinité de solutions : l'état présent ne permet pas de retrouver le passé. On ne peut pas dire quand le seau s'est vidé.
4. $h \mapsto -2\sqrt{|h|}$ est continue, mais n'est lipschitzienne sur aucun voisinage de $0$ : $\frac{2\sqrt{h}}{h} = \frac{2}{\sqrt{h}}$ n'est pas bornée quand $h \to 0^+$.

### Correction Exercice 2
1. $f(x) = x(x - 1)(4 - x) = -x^3 + 5x^2 - 4x$ s'annule en $0$, $1$ et $4$. $f'(x) = -3x^2 + 10x - 4$ : $f'(0) = -4 < 0$ (stable), $f'(1) = 3 > 0$ (instable), $f'(4) = -12 < 0$ (stable). Sur la ligne de phase, les flèches pointent vers $0$ sur $]0 ; 1[$, vers $4$ sur $]1 ; 4[$ et sur $]4 ; +\infty[$.
2. $x(t) \to 0$ si $0 \le x(0) < 1$ ; $x(t) = 1$ si $x(0) = 1$ ; $x(t) \to 4$ si $x(0) > 1$. En effet, une solution bornée et non constante est monotone et tend vers un équilibre.
3. Les solutions constantes $0$, $1$ et $4$ sont des barrières. Si $0 \le x(0) \le 4$, la solution reste dans $[0 ; 4]$. Si $x(0) > 4$, elle est décroissante et reste supérieure à $4$ : elle est à valeurs dans $[4 ; x(0)]$. Dans tous les cas, elle reste dans un compact pour $t \ge 0$, donc elle est définie sur $[0 ; +\infty[$.
4. $x$ est décroissante et positive, donc $0 < x(t) \le \frac{1}{2}$ pour $t \ge 0$. Alors $(1 - x)(4 - x) \ge \frac{1}{2} \times \frac{7}{2} = \frac{7}{4}$, donc $x' = -x(1 - x)(4 - x) \le -\frac{7}{4}x$. La fonction $x(t)\,e^{7t/4}$ est décroissante, d'où $x(t) \le x(0)\,e^{-7t/4}$.

### Correction Exercice 3
1. $\frac{\partial V}{\partial x} = x(x^2 - 1)$ et $\frac{\partial V}{\partial y} = y$. Le système est $x' = x - x^3$, $y' = -y$. Équilibres : $(0 ; 0)$, $(1 ; 0)$ et $(-1 ; 0)$.
2. $J(x, y) = \begin{pmatrix} 1 - 3x^2 & 0 \\ 0 & -1 \end{pmatrix}$. En $(0 ; 0)$ : valeurs propres $1$ et $-1$, le linéarisé est un col, l'équilibre est instable. En $(\pm 1 ; 0)$ : valeurs propres $-2$ et $-1$, le linéarisé est un nœud stable, l'équilibre est asymptotiquement stable.
3. Le long d'une solution, $\frac{d}{dt}V = \frac{\partial V}{\partial x}x' + \frac{\partial V}{\partial y}y' = -(x'^2 + y'^2) \le 0$. Si la solution n'est pas constante, elle ne passe par aucun équilibre (unicité), donc $(x', y') \neq (0, 0)$ à tout instant et la décroissance est stricte.
Pour $t \ge 0$, $V(x(t), y(t)) \le V(x(0), y(0))$. Comme $V$ tend vers $+\infty$ à l'infini, la solution reste dans un compact : elle est définie sur $[0 ; +\infty[$. Si elle était $T$-périodique et non constante, $V$ reprendrait la même valeur à l'instant $T$, ce qui contredit la décroissance stricte.
4. $y(t) = y(0)\,e^{-t} \to 0$. L'équation $x' = x - x^3$ est autonome, d'équilibres $-1$, $0$, $1$. Si $x(0) > 0$, $x(t) \to 1$ et la limite est $(1 ; 0)$ ; si $x(0) < 0$, la limite est $(-1 ; 0)$ ; si $x(0) = 0$, $x$ est nulle et la limite est $(0 ; 0)$.

### Correction Exercice 4
1. Les termes de degré $1$ donnent la jacobienne $\begin{pmatrix} -1 & -1 \\ 1 & -1 \end{pmatrix}$ : $\tau = -2$, $\delta = 2$ et $\tau^2 = 4 < 8$. Le linéarisé est un foyer stable, l'équilibre est asymptotiquement stable.
2. $\rho' = 2xx' + 2yy' = -2xy + 2x^2(\rho - 1) + 2xy + 2y^2(\rho - 1) = 2\rho(\rho - 1)$.
3. L'équation $\rho' = 2\rho(\rho - 1)$ a pour équilibres $0$ et $1$.
- Si $0 < \rho(0) < 1$, $\rho$ décroît et tend vers $0$ : la solution tend vers l'origine.
- Si $\rho(0) = 1$, $\rho$ reste égal à $1$. Alors $x' = -y$ et $y' = x$ : la solution décrit le cercle de rayon $1$, avec la période $2\pi$.
- Si $\rho(0) > 1$, $\rho$ est croissante et ne peut pas converger, car il n'y a pas d'équilibre au-dessus de $1$ : elle n'est pas bornée.
4. On pose $u = \frac{1}{\rho}$ pour $\rho_0 > 0$ : $u' = -\frac{\rho'}{\rho^2} = -2(1 - u) = 2u - 2$. Donc $u(t) = 1 + \left(\frac{1}{\rho_0} - 1\right)e^{2t}$ et
$$\rho(t) = \frac{\rho_0}{\rho_0 - (\rho_0 - 1)e^{2t}}.$$
Si $\rho_0 > 1$, le dénominateur s'annule à l'instant $T = \frac{1}{2}\ln\frac{\rho_0}{\rho_0 - 1}$ : la solution explose en temps fini. Le cercle est la frontière entre les solutions attirées par l'origine et celles qui s'échappent.`
    }
  ];

  window.MATHS_DS_BANK['L3-EDQ'] = [
    {
      id: 'L3-EDQ-ds-01', title: 'Approcher une solution par les itérées de Picard', difficulty: 1, points: 5,
      statement: r`On considère le problème de Cauchy $(P)$ : $x' = 2t(1 + x)$, $x(0) = 0$.

1. Justifier que $(P)$ a une unique solution maximale.
2. Écrire l'équation intégrale équivalente à $(P)$.
3. On pose $\varphi_0 = 0$ et, pour $n \in \mathbb{N}$, $\varphi_{n+1}(t) = \displaystyle\int_0^t 2s\big(1 + \varphi_n(s)\big)\,ds$. Calculer $\varphi_1$, $\varphi_2$ et $\varphi_3$.
4. Démontrer par récurrence que $\varphi_n(t) = \displaystyle\sum_{k=1}^n \frac{t^{2k}}{k!}$ pour tout $n \ge 1$. Quelle est la limite de $\varphi_n(t)$ quand $n \to +\infty$ ?
5. Vérifier que cette limite est la solution de $(P)$. Sur quel intervalle est-elle définie ? Pouvait-on le prévoir ?`,
      solution: r`**1.** La fonction $f(t, x) = 2t(1 + x)$ est de classe $\mathcal{C}^1$ sur $\mathbb{R}^2$ : le théorème de Cauchy-Lipschitz donne une unique solution maximale.

**2.** $x$ est solution sur un intervalle $J$ contenant $0$ si et seulement si $x$ est continue sur $J$ et $x(t) = \displaystyle\int_0^t 2s\big(1 + x(s)\big)\,ds$ pour tout $t \in J$.

**3.** $\varphi_1(t) = \displaystyle\int_0^t 2s\,ds = t^2$.

$\varphi_2(t) = \displaystyle\int_0^t (2s + 2s^3)\,ds = t^2 + \frac{t^4}{2}$.

$\varphi_3(t) = \displaystyle\int_0^t (2s + 2s^3 + s^5)\,ds = t^2 + \frac{t^4}{2} + \frac{t^6}{6}$.

**4.** La formule est vraie pour $n = 1$. Si elle est vraie au rang $n$, alors
$$\varphi_{n+1}(t) = t^2 + \sum_{k=1}^n \frac{2}{k!}\int_0^t s^{2k+1}\,ds = t^2 + \sum_{k=1}^n \frac{t^{2k+2}}{(k+1)\,k!}.$$
Comme $(k+1)\,k! = (k+1)!$, on obtient $\varphi_{n+1}(t) = \displaystyle\sum_{k=1}^{n+1} \frac{t^{2k}}{k!}$. La formule est donc vraie pour tout $n \ge 1$.

On reconnaît la série exponentielle, sans son terme d'indice $0$ : $\varphi_n(t) \to e^{t^2} - 1$.

**5.** Soit $x(t) = e^{t^2} - 1$. Alors $x(0) = 0$ et $x'(t) = 2t\,e^{t^2} = 2t\big(1 + x(t)\big)$. C'est la solution de $(P)$, définie sur $\mathbb{R}$. On pouvait le prévoir : l'équation est linéaire, à coefficients continus sur $\mathbb{R}$, donc ses solutions maximales sont définies sur $\mathbb{R}$.`
    },
    {
      id: 'L3-EDQ-ds-02', title: 'Une population avec un seuil de survie', difficulty: 1, points: 5,
      statement: r`Une population, en milliers d'individus, vérifie $x' = f(x)$ avec $f(x) = x(x - 2)(5 - x)$.

1. Déterminer les équilibres et dresser le tableau de signes de $f$ sur $[0 ; +\infty[$. Tracer la ligne de phase.
2. Calculer $f'(x)$ et retrouver la stabilité de chaque équilibre.
3. Donner, en justifiant, la limite en $+\infty$ de la solution telle que : a) $x(0) = 1$ ; b) $x(0) = 3$ ; c) $x(0) = 8$.
4. Montrer que la solution telle que $x(0) = 3$ est définie sur $\mathbb{R}$. Quelle est sa limite en $-\infty$ ?
5. Un accident ramène brusquement une population stable de $5\,000$ individus à $1\,900$. Que se passe-t-il ensuite ? Et si on réintroduit aussitôt $200$ individus ?`,
      solution: r`**1.** $f(x) = 0$ pour $x = 0$, $x = 2$ et $x = 5$. Sur $]0 ; 2[$, $f < 0$ ; sur $]2 ; 5[$, $f > 0$ ; sur $]5 ; +\infty[$, $f < 0$. Sur la ligne de phase, les flèches vont vers $0$ sur $]0 ; 2[$ et vers $5$ sur $]2 ; 5[$ et $]5 ; +\infty[$.

**2.** $f(x) = -x^3 + 7x^2 - 10x$, donc $f'(x) = -3x^2 + 14x - 10$. $f'(0) = -10 < 0$ : $0$ est stable. $f'(2) = -12 + 28 - 10 = 6 > 0$ : $2$ est instable. $f'(5) = -75 + 70 - 10 = -15 < 0$ : $5$ est stable.

**3.** $f$ est de classe $\mathcal{C}^1$ : par unicité, une solution non constante ne prend jamais la valeur d'un équilibre. Elle est monotone et, si elle est bornée, elle tend vers un équilibre.

a) $0 < x < 2$ et $x$ est décroissante : elle tend vers l'équilibre $0$.

b) $2 < x < 5$ et $x$ est croissante : elle tend vers $5$.

c) $x > 5$ et $x$ est décroissante, minorée par $5$ : elle tend vers $5$.

**4.** Cette solution reste dans $]2 ; 5[$, donc dans le compact $[2 ; 5]$. Elle est définie sur $\mathbb{R}$, car une solution maximale qui cesse d'exister à un instant fini sort de tout compact. En $-\infty$, elle a une limite, car elle est monotone et bornée. Le raisonnement fait en $+\infty$ s'applique : cette limite est un équilibre, compris entre $2$ et $3$. C'est donc $2$.

**5.** Avec $x = 1{,}9 < 2$, la population est passée sous le seuil : elle décroît vers $0$ et s'éteint. Si on ajoute aussitôt $200$ individus, elle repasse à $2{,}1 > 2$ : elle croît et tend de nouveau vers $5\,000$. Il faut agir vite, avant qu'elle n'ait trop diminué.`
    },
    {
      id: 'L3-EDQ-ds-03', title: 'Encadrer un temps d\'explosion', difficulty: 2, points: 6,
      statement: r`Soit $x$ la solution maximale de $x' = t + x^2$, $x(0) = 0$, définie sur $]T_- ; T_+[$.

1. Justifier l'existence et l'unicité de $x$. Montrer que $x(t) \ge \dfrac{t^2}{2}$ pour $t \in [0 ; T_+[$.
2. Montrer que $x(t) \le \tan t$ pour $t \in [0 ; 1] \cap [0 ; T_+[$. En déduire que $T_+ > 1$.
3. Montrer que, pour $t \in [1 ; T_+[$, la dérivée de $\arctan x(t)$ est supérieure ou égale à $1$.
4. En déduire que $T_+ \le 1 + \dfrac{\pi}{2}$, puis, avec la question 1, que $T_+ \le 1 + \dfrac{\pi}{2} - \arctan\dfrac{1}{2}$.
5. Quelle est la limite de $x(t)$ quand $t \to T_+$ ?`,
      solution: r`**1.** $f(t, x) = t + x^2$ est de classe $\mathcal{C}^1$ sur $\mathbb{R}^2$ : le théorème de Cauchy-Lipschitz s'applique. Pour $t \ge 0$, $x'(t) = t + x(t)^2 \ge t$. On intègre entre $0$ et $t$ : $x(t) \ge \frac{t^2}{2}$.

**2.** Soit $u(t) = \tan t$ sur $[0 ; 1]$. $u(0) = 0 = x(0)$ et $u' = 1 + u^2 \ge t + u^2 = f(t, u)$ pour $t \le 1$. Par comparaison, $x(t) \le \tan t$ sur $[0 ; 1] \cap [0 ; T_+[$.
Si on avait $T_+ \le 1$, alors $0 \le x(t) \le \tan 1$ sur $[0 ; T_+[$ : la solution resterait dans un compact, ce qui est impossible quand $T_+$ est fini. Donc $T_+ > 1$.

**3.** Pour $t \ge 1$, $x' = t + x^2 \ge 1 + x^2$. Donc $\big(\arctan x\big)' = \dfrac{x'}{1 + x^2} \ge 1$.

**4.** On intègre entre $1$ et $t$ : $\arctan x(t) \ge \arctan x(1) + t - 1$. Or $\arctan x(t) < \frac{\pi}{2}$, donc $t < 1 + \frac{\pi}{2} - \arctan x(1)$ pour tout $t \in [1 ; T_+[$. Ainsi $T_+ \le 1 + \frac{\pi}{2} - \arctan x(1)$.
Comme $x(1) \ge 0$, on a $T_+ \le 1 + \frac{\pi}{2}$. La question 1 donne mieux : $x(1) \ge \frac{1}{2}$, donc $T_+ \le 1 + \frac{\pi}{2} - \arctan\frac{1}{2} \approx 2{,}11$. (Un calcul numérique donne $T_+ \approx 1{,}99$.)

**5.** $T_+$ est fini, donc $|x(t)| \to +\infty$ quand $t \to T_+$. Comme $x \ge 0$ sur $[0 ; T_+[$, $x(t) \to +\infty$.`
    },
    {
      id: 'L3-EDQ-ds-04', title: 'Remplacer le pendule par un ressort : quelle erreur ?', difficulty: 3, points: 7,
      statement: r`Soit $\alpha \in {]0 ; 1]}$. On compare le pendule $x'' = -\sin x$ et l'oscillateur $y'' = -y$, avec les mêmes conditions initiales : $x(0) = y(0) = \alpha$ et $x'(0) = y'(0) = 0$.

1. Montrer que $\frac{x'^2}{2} - \cos x$ est constante. Montrer que $x$ est définie sur $\mathbb{R}$ et que $|x(t)| \le \alpha$ pour tout $t$.
2. Démontrer que $|s - \sin s| \le \dfrac{|s|^3}{6}$ pour tout $s \in \mathbb{R}$.
3. On pose $u = x - y$ et $g(t) = x(t) - \sin x(t)$. Montrer que $u'' + u = g(t)$ et que $|g(t)| \le \frac{\alpha^3}{6}$.
4. **Avec Gronwall.** On pose $N = |u| + |u'|$ et on fixe $T > 0$. Montrer que, pour $t \in [0 ; T]$, $N(t) \le \dfrac{\alpha^3T}{6} + \displaystyle\int_0^t N(s)\,ds$. En déduire une majoration de $|u(t)|$ sur $[0 ; T]$.
5. **Avec une formule exacte.** Vérifier que $u(t) = \displaystyle\int_0^t \sin(t - s)\,g(s)\,ds$ et en déduire que $|u(t)| \le \dfrac{\alpha^3t}{6}$ pour $t \ge 0$.
6. Comparer les deux majorations pour $\alpha = 0{,}1$ et $t = T = 5$. Pourquoi la première est-elle moins bonne ?`,
      solution: r`**1.** La dérivée de $E = \frac{x'^2}{2} - \cos x$ est $x'x'' + x'\sin x = 0$ : $E$ est constante, égale à $-\cos\alpha$.
Le système $x' = v$, $v' = -\sin x$ vérifie $|v| + |\sin x| \le |v| + |x|$ : la croissance est au plus affine, donc $x$ est définie sur $\mathbb{R}$.
De plus, $\cos x(t) = \cos\alpha + \frac{x'(t)^2}{2} \ge \cos\alpha$. Si $|x|$ dépassait $\alpha$, elle prendrait par continuité une valeur $\beta \in {]\alpha ; \pi[}$, où $\cos\beta < \cos\alpha$ : c'est impossible. Donc $|x(t)| \le \alpha$.

**2.** Par imparité, on suppose $s \ge 0$. On sait que $0 \le 1 - \cos\sigma \le \frac{\sigma^2}{2}$. On intègre entre $0$ et $s$ : $0 \le s - \sin s \le \frac{s^3}{6}$.

**3.** $u'' + u = -\sin x + y + x - y = x - \sin x = g(t)$. D'après les questions 1 et 2, $|g(t)| \le \frac{|x(t)|^3}{6} \le \frac{\alpha^3}{6}$.

**4.** $u(0) = u'(0) = 0$, donc $u(t) = \int_0^t u'(s)\,ds$ et $u'(t) = \int_0^t \big(g(s) - u(s)\big)\,ds$. En additionnant les majorations, pour $t \in [0 ; T]$ :
$$\begin{aligned}N(t) &\le \int_0^t \big(|u'(s)| + |u(s)|\big)\,ds \\ &\quad + \int_0^t |g(s)|\,ds \\ &\le \int_0^t N(s)\,ds + \frac{\alpha^3T}{6}.\end{aligned}$$
Le lemme de Gronwall donne $N(t) \le \frac{\alpha^3T}{6}\,e^{t}$, donc $|u(t)| \le \frac{\alpha^3T}{6}\,e^T$ sur $[0 ; T]$.

**5.** Soit $w(t) = \int_0^t \sin(t - s)g(s)\,ds = \sin t\int_0^t \cos s\,g(s)\,ds - \cos t\int_0^t \sin s\,g(s)\,ds$.
On dérive : $w'(t) = \cos t\int_0^t \cos s\,g(s)\,ds + \sin t\int_0^t \sin s\,g(s)\,ds$, car les termes $\sin t\cos t\,g(t)$ se compensent. Puis $w''(t) = -w(t) + (\cos^2t + \sin^2t)\,g(t) = -w(t) + g(t)$. De plus $w(0) = w'(0) = 0$. Par unicité, $w = u$.
Comme $|\sin| \le 1$, $|u(t)| \le \int_0^t |g(s)|\,ds \le \frac{\alpha^3t}{6}$.

**6.** Pour $\alpha = 0{,}1$ et $t = T = 5$ : $\frac{\alpha^3T}{6} = \frac{0{,}005}{6} \approx 0{,}0008$. La seconde majoration donne $0{,}0008$. La première donne $0{,}0008 \times e^5 \approx 0{,}12$, plus grand que l'amplitude $0{,}1$ : elle n'apprend rien.
Le lemme de Gronwall ne tient compte que de la taille des termes. Il suppose que les erreurs s'ajoutent toujours, alors que le système $u'' + u = g$ oscille : elles se compensent en partie.`
    },
    {
      id: 'L3-EDQ-ds-05', title: 'Portraits de phase d\'un oscillateur selon le frottement', difficulty: 2, points: 6,
      statement: r`Pour $m \in \mathbb{R}$, on étudie $x'' - mx' + x = 0$ en posant $y = x'$.

1. Écrire le système sous la forme $X' = A_mX$. Calculer la trace et le déterminant de $A_m$.
2. Déterminer la nature de l'origine selon les valeurs de $m$. Pour quelles valeurs de $m$ toutes les solutions tendent-elles vers $0$ en $+\infty$ ?
3. Quel est le sens de rotation des orbites quand l'origine est un foyer ou un centre ?
4. On prend $m = -2$. Calculer $e^{tA_{-2}}$, puis la solution telle que $x(0) = 1$ et $x'(0) = 0$.
5. On prend $m = -\frac{5}{2}$. Déterminer les droites propres. À quelle droite les orbites sont-elles, en général, tangentes à l'origine ?
6. Pour $m < 0$, on pose $V(x, y) = x^2 + y^2$. Calculer $\dot{V} = \frac{\partial V}{\partial x}x' + \frac{\partial V}{\partial y}y'$. Que peut-on en conclure, et que ne peut-on pas en conclure ?`,
      solution: r`**1.** $x' = y$ et $y' = -x + my$, donc $A_m = \begin{pmatrix} 0 & 1 \\ -1 & m \end{pmatrix}$, $\tau = m$ et $\delta = 1$.

**2.** $\delta = 1 > 0$ : ce n'est jamais un col. On compare $\tau^2 = m^2$ à $4\delta = 4$.
- $|m| \ge 2$ : nœud, stable si $m \le -2$, instable si $m \ge 2$.
- $0 < |m| < 2$ : foyer, stable si $m < 0$, instable si $m > 0$.
- $m = 0$ : centre.

Toutes les solutions tendent vers $0$ si et seulement si $\tau < 0$ et $\delta > 0$, c'est-à-dire $m < 0$.

**3.** Au point $(1 ; 0)$, la vitesse est $(0 ; -1)$, dirigée vers le bas : on tourne dans le sens horaire.

**4.** $A = \begin{pmatrix} 0 & 1 \\ -1 & -2 \end{pmatrix}$ a pour polynôme caractéristique $(\lambda + 1)^2$. On pose $N = A + I_2 = \begin{pmatrix} 1 & 1 \\ -1 & -1 \end{pmatrix}$, et $N^2 = 0$. Comme $-I_2$ et $N$ commutent,
$$\begin{aligned}e^{tA} &= e^{-t}(I_2 + tN) \\ &= e^{-t}\begin{pmatrix} 1 + t & t \\ -t & 1 - t \end{pmatrix}.\end{aligned}$$
Avec $X(0) = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$, on lit $x(t) = (1 + t)e^{-t}$. Contrôle : $x'(t) = -te^{-t}$, c'est bien la seconde coordonnée.

**5.** $\lambda^2 + \frac{5}{2}\lambda + 1 = \left(\lambda + \frac{1}{2}\right)(\lambda + 2)$ : valeurs propres $-\frac{1}{2}$ et $-2$. Un vecteur propre vérifie $y = \lambda x$. Les droites propres sont donc $y = -\frac{x}{2}$ (pour $-\frac{1}{2}$) et $y = -2x$ (pour $-2$).
Toute solution s'écrit $C_1e^{-t/2}\begin{pmatrix} 1 \\ -\frac{1}{2} \end{pmatrix} + C_2e^{-2t}\begin{pmatrix} 1 \\ -2 \end{pmatrix}$. Si $C_1 \neq 0$, le premier terme domine quand $t \to +\infty$ : l'orbite arrive tangente à la droite $y = -\frac{x}{2}$. Seules les solutions portées par $y = -2x$ font exception.

**6.** $\dot{V} = 2xy + 2y(-x + my) = 2my^2 \le 0$. $V$ est nulle en $(0 ; 0)$ et strictement positive ailleurs : l'origine est stable.
On ne peut pas conclure à la stabilité asymptotique avec ce théorème, car $\dot{V}$ s'annule sur tout l'axe $y = 0$, et pas seulement à l'origine. La question 2 montre pourtant que l'origine est asymptotiquement stable : le théorème donne une condition suffisante, pas nécessaire.`
    },
    {
      id: 'L3-EDQ-ds-06', title: 'Deux espèces qui coexistent', difficulty: 3, points: 8,
      statement: r`Deux espèces en compétition vérifient $x' = x(4 - 2x - y)$ et $y' = y(5 - x - 2y)$. On note $Q$ le quart de plan $x > 0$, $y > 0$.

1. Montrer que chaque axe est une réunion d'orbites. En déduire qu'une solution partie de $Q$ reste dans $Q$.
2. Montrer que $x$ est bornée sur $[0 ; T_+[$ (étudier le signe de $x'$ quand $x \ge 2$). Faire de même pour $y$. Que vaut $T_+$ ?
3. Déterminer les quatre équilibres qui vérifient $x \ge 0$ et $y \ge 0$.
4. Étudier la stabilité de chacun par linéarisation.
5. Sur $Q$, on pose $V(x, y) = (x - 1 - \ln x) + \left(y - 2 - 2\ln\dfrac{y}{2}\right)$.
a) Montrer que $V$ est strictement positive sur $Q$, sauf en $(1 ; 2)$ où elle est nulle.
b) Soit $\dot{V}$ la dérivée de $V$ le long des solutions. Montrer que $\dot{V} = -2X^2 - 2XY - 2Y^2$, avec $X = x - 1$ et $Y = y - 2$.
c) En déduire que toute solution issue de $Q$ tend vers $(1 ; 2)$. On admettra que, pour tout $h$, l'ensemble des points de $Q$ où $V \le h$ est compact.`,
      solution: r`**1.** Si $x(0) = 0$, soit $y$ la solution maximale de $y' = y(5 - 2y)$ de même valeur initiale. Le couple formé de la fonction nulle et de $y$ est solution du système. Par unicité, c'est la solution maximale : elle reste sur l'axe $x = 0$. De même pour l'axe $y = 0$. Une solution partie de $Q$ ne peut donc pas rencontrer un axe : elle coïnciderait avec une solution contenue dans cet axe. Par continuité, elle reste dans $Q$.

**2.** Dans $Q$, si $x \ge 2$, alors $4 - 2x - y \le -y < 0$, donc $x' < 0$. Ainsi $x(t) \le \max(x(0), 2)$ pour $t \in [0 ; T_+[$. De même, si $y \ge \frac{5}{2}$, $y' < 0$, donc $y(t) \le \max\left(y(0), \frac{5}{2}\right)$. La solution est bornée, donc $T_+ = +\infty$.

**3.** Si $x = 0$ : $y = 0$ ou $y = \frac{5}{2}$. Si $y = 0$ : $x = 0$ ou $x = 2$. Sinon $2x + y = 4$ et $x + 2y = 5$, d'où $x = 1$ et $y = 2$. Les équilibres sont $(0 ; 0)$, $(2 ; 0)$, $\left(0 ; \frac{5}{2}\right)$ et $(1 ; 2)$.

**4.** $J(x, y) = \begin{pmatrix} 4 - 4x - y & -x \\ -y & 5 - x - 4y \end{pmatrix}$.
- En $(0 ; 0)$ : valeurs propres $4$ et $5$, instable.
- En $(2 ; 0)$ : $\begin{pmatrix} -4 & -2 \\ 0 & 3 \end{pmatrix}$, valeurs propres $-4$ et $3$, instable.
- En $\left(0 ; \frac{5}{2}\right)$ : $\begin{pmatrix} \frac{3}{2} & 0 \\ -\frac{5}{2} & -5 \end{pmatrix}$, valeurs propres $\frac{3}{2}$ et $-5$, instable.
- En $(1 ; 2)$ : $\begin{pmatrix} -2 & -1 \\ -2 & -4 \end{pmatrix}$, $\tau = -6 < 0$ et $\delta = 8 - 2 = 6 > 0$ : asymptotiquement stable.

**5.** a) La fonction $s \mapsto s - 1 - \ln s$ a pour dérivée $1 - \frac{1}{s}$ : elle a un minimum strict, égal à $0$, en $s = 1$. Le premier terme de $V$ est cette fonction en $x$, le second est $2\left(\frac{y}{2} - 1 - \ln\frac{y}{2}\right)$. Leur somme est positive, et nulle si et seulement si $x = 1$ et $y = 2$.

b) $\dot{V} = \left(1 - \frac{1}{x}\right)x' + \left(1 - \frac{2}{y}\right)y' = (x - 1)(4 - 2x - y) + (y - 2)(5 - x - 2y)$. Or $4 - 2x - y = -2X - Y$ et $5 - x - 2y = -X - 2Y$. Donc $\dot{V} = X(-2X - Y) + Y(-X - 2Y) = -2X^2 - 2XY - 2Y^2$.

c) $-2X^2 - 2XY - 2Y^2 = -(X^2 + Y^2) - (X + Y)^2 < 0$ si $(X, Y) \neq (0, 0)$.
Soit $h = V(x(0), y(0))$. La solution reste dans le compact $K$ des points de $Q$ où $V \le h$. La fonction $t \mapsto V(x(t), y(t))$ décroît et reste positive : elle a une limite $L \ge 0$.
Si $L > 0$, la solution reste dans l'ensemble des points où $L \le V \le h$, compact et privé de $(1 ; 2)$. La fonction $\dot{V}$, continue et strictement négative sur ce compact, y est majorée par un nombre $-\mu < 0$. Alors $V(x(t), y(t)) \le h - \mu t \to -\infty$ : contradiction. Donc $L = 0$.
Enfin, soit $B$ une boule ouverte centrée en $(1 ; 2)$. Si $K \setminus B$ n'est pas vide, $V$ a un minimum strictement positif sur ce compact. Comme $V(x(t), y(t)) \to 0$, la solution est dans $B$ pour $t$ assez grand. Elle tend donc vers $(1 ; 2)$ : les deux espèces coexistent, quels que soient les effectifs de départ.`
    },
    {
      id: 'L3-EDQ-ds-07', title: 'Le pendule amorti', difficulty: 3, points: 7,
      statement: r`Soit $k > 0$. On étudie $x'' + kx' + \sin x = 0$, où $x$ est l'angle avec la verticale basse. On pose $y = x'$ et $E(x, y) = \dfrac{y^2}{2} + 1 - \cos x$.

1. Écrire le système d'ordre $1$. Montrer que toutes les solutions sont définies sur $\mathbb{R}$.
2. Déterminer les équilibres. Étudier leur stabilité par linéarisation, et préciser la nature du linéarisé en $(0 ; 0)$ selon $k$.
3. Calculer la dérivée de $E$ le long des solutions. Interpréter.
4. On suppose $|x(0)| < \pi$ et $E(x(0), y(0)) < 2$. Montrer que $|x(t)| < \pi$ pour tout $t \ge 0$. Interpréter pour le pendule.
5. Soit $(x, y)$ une solution non constante. Montrer que $y$ n'est nulle sur aucun intervalle non réduit à un point, puis que $E$ est strictement décroissante le long de la solution. En déduire que cette solution n'est pas périodique.`,
      solution: r`**1.** $x' = y$, $y' = -\sin x - ky$. Le second membre est de classe $\mathcal{C}^\infty$ sur $\mathbb{R}^2$. Avec la norme $\|(x, y)\| = |x| + |y|$, on a $\|f(x, y)\| \le |y| + |x| + k|y| \le (1 + k)\,\|(x, y)\|$, car $|\sin x| \le |x|$. La croissance est au plus affine : toutes les solutions maximales sont définies sur $\mathbb{R}$.

**2.** $y = 0$ et $\sin x = 0$ : les équilibres sont les points $(n\pi ; 0)$, $n \in \mathbb{Z}$. $J(x, y) = \begin{pmatrix} 0 & 1 \\ -\cos x & -k \end{pmatrix}$.
- Si $n$ est impair (position haute) : $\delta = -1 < 0$, instable.
- Si $n$ est pair (position basse) : $\tau = -k < 0$ et $\delta = 1 > 0$, asymptotiquement stable. On compare $k^2$ à $4$ : foyer si $0 < k < 2$, nœud si $k \ge 2$.

**3.** $\dot{E} = \sin x \times y + y(-\sin x - ky) = -ky^2 \le 0$. L'énergie mécanique diminue à cause du frottement, dès que le pendule bouge.

**4.** Pour $t \ge 0$, $E(x(t), y(t)) \le E(x(0), y(0)) < 2$, donc $1 - \cos x(t) < 2$, soit $\cos x(t) > -1$. La fonction $x$ ne prend donc jamais les valeurs $\pi$ et $-\pi$. Par continuité, comme $|x(0)| < \pi$, on a $|x(t)| < \pi$ pour $t \ge 0$. Le pendule n'a pas assez d'énergie pour passer par la position haute : il ne fait aucun tour.

**5.** Supposons $y = 0$ sur un intervalle non réduit à un point. Alors $y' = 0$ sur cet intervalle, donc $\sin x = 0$ : la solution passe par un équilibre. Par unicité, elle est constante, ce qui est exclu.
Donc $\dot{E} = -ky^2$ est négative et n'est nulle sur aucun intervalle non réduit à un point : $E$ est strictement décroissante le long de la solution.
Si la solution était périodique de période $T > 0$, on aurait $E(x(T), y(T)) = E(x(0), y(0))$ : c'est contraire à la décroissance stricte.`
    },
    {
      id: 'L3-EDQ-ds-08', title: 'Pêcher un quota ou limiter l\'effort ?', difficulty: 2, points: 6,
      statement: r`Sans pêche, une population de poissons vérifie $x' = x(1 - x)$ (en unités bien choisies). On compare deux réglementations.

**Quota.** On pêche une quantité fixe $h > 0$ par unité de temps, tant qu'il reste des poissons : $x' = x(1 - x) - h$.
1. On suppose $0 < h < \frac{1}{4}$. Déterminer les deux équilibres $x_1 < x_2$ et leur stabilité.
2. On suppose $h = \frac{1}{4}$. Montrer qu'il y a un seul équilibre. Que deviennent les solutions selon que $x(0) > \frac{1}{2}$ ou $x(0) < \frac{1}{2}$ ? Que vaut la dérivée du second membre à l'équilibre ?
3. On suppose $h > \frac{1}{4}$. Montrer que $x' \le -\left(h - \frac{1}{4}\right)$. En déduire que la population s'éteint au plus tard à l'instant $\dfrac{x(0)}{h - \frac{1}{4}}$.

**Effort.** On pêche une proportion fixe de la population : $x' = x(1 - x) - ex$, avec $0 < e < 1$.
4. Déterminer l'équilibre strictement positif et sa stabilité. Quelle quantité pêche-t-on alors par unité de temps ? Pour quel effort $e$ est-elle maximale, et combien vaut-elle ?
5. Les deux réglementations permettent la même pêche maximale. Laquelle est la moins risquée ? Justifier.`,
      solution: r`**1.** $x(1 - x) - h = 0$ équivaut à $x^2 - x + h = 0$, de discriminant $1 - 4h > 0$. Donc $x_1 = \dfrac{1 - \sqrt{1 - 4h}}{2}$ et $x_2 = \dfrac{1 + \sqrt{1 - 4h}}{2}$.
La dérivée du second membre est $1 - 2x$. Elle vaut $\sqrt{1 - 4h} > 0$ en $x_1$ (instable) et $-\sqrt{1 - 4h} < 0$ en $x_2$ (stable).

**2.** Pour $h = \frac{1}{4}$, $x(1 - x) - \frac{1}{4} = -\left(x - \frac{1}{2}\right)^2$ : le seul équilibre est $\frac{1}{2}$, et $x' < 0$ partout ailleurs.
- Si $x(0) > \frac{1}{2}$, la solution décroît, minorée par $\frac{1}{2}$ : elle tend vers $\frac{1}{2}$.
- Si $x(0) < \frac{1}{2}$, elle décroît, donc $x(t) \le x(0) < \frac{1}{2}$ et $x' = -\left(x - \frac{1}{2}\right)^2 \le -\left(x(0) - \frac{1}{2}\right)^2$. La vitesse reste inférieure à un nombre strictement négatif : la population atteint $0$ en temps fini.

La dérivée du second membre en $\frac{1}{2}$ est $1 - 2 \times \frac{1}{2} = 0$ : elle ne permet pas de conclure. L'étude du signe montre que l'équilibre est instable.

**3.** $x(1 - x) - h = -\left(x - \frac{1}{2}\right)^2 + \frac{1}{4} - h \le -\left(h - \frac{1}{4}\right) < 0$. On intègre : $x(t) \le x(0) - \left(h - \frac{1}{4}\right)t$. Le membre de droite s'annule à l'instant $\dfrac{x(0)}{h - \frac{1}{4}}$ : la population a disparu au plus tard à cet instant.

**4.** $x' = x(1 - e - x)$ : l'équilibre strictement positif est $x^* = 1 - e$. La dérivée du second membre, $1 - e - 2x$, vaut $-(1 - e) < 0$ en $x^*$ : il est stable. Toute population de départ strictement positive tend vers $x^*$ (équation logistique).
La quantité pêchée est $e\,x^* = e(1 - e)$. Elle est maximale pour $e = \frac{1}{2}$ et vaut $\frac{1}{4}$.

**5.** Avec le quota maximal $h = \frac{1}{4}$, l'équilibre $\frac{1}{2}$ est instable : à partir de cet équilibre, la moindre baisse de la population mène à l'extinction. Avec l'effort $e = \frac{1}{2}$, l'équilibre $\frac{1}{2}$ est stable : après une baisse, la quantité pêchée diminue aussi et la population se reconstitue. Limiter l'effort est donc la réglementation la moins risquée.`
    },
    {
      id: 'L3-EDQ-ds-09', title: 'Pourquoi la méthode d\'Euler converge', difficulty: 3, points: 8,
      statement: r`Soit $f : \mathbb{R} \to \mathbb{R}$ de classe $\mathcal{C}^1$. On suppose qu'il existe $k > 0$ et $M > 0$ tels que $|f'| \le k$ et $|f| \le M$ sur $\mathbb{R}$. Soit $x$ la solution de $x' = f(x)$, $x(0) = x_0$.

Pour $T > 0$ et $n \ge 1$, on pose $h = \frac{T}{n}$ et $t_j = jh$. La méthode d'Euler calcule $x_{j+1} = x_j + h\,f(x_j)$ pour $0 \le j < n$. On note $e_j = |x(t_j) - x_j|$.

1. Montrer que $x$ est définie sur $\mathbb{R}$, de classe $\mathcal{C}^2$, et que $|x''| \le kM$.
2. Montrer que $\left|x(t_{j+1}) - x(t_j) - h\,f(x(t_j))\right| \le \dfrac{kMh^2}{2}$.
3. En déduire que $e_{j+1} \le (1 + kh)\,e_j + \dfrac{kMh^2}{2}$.
4. Montrer par récurrence que $e_j \le \dfrac{Mh}{2}\big((1 + kh)^j - 1\big)$, puis que $e_j \le \dfrac{Mh}{2}\left(e^{kT} - 1\right)$ pour $0 \le j \le n$. Conclure.
5. **Application.** On veut calculer $x(1)$ pour $x' = \cos x$, $x(0) = 0$. Combien de pas suffisent pour garantir une erreur inférieure ou égale à $10^{-3}$ ?
6. **L'ordre $1$ est le bon.** Pour $x' = x$, $x(0) = 1$ et $T = 1$, montrer que la valeur calculée est $\left(1 + \frac{1}{n}\right)^n$ et que l'erreur est équivalente à $\dfrac{e}{2n}$. (On ne demande pas de vérifier l'hypothèse $|f| \le M$, qui n'est pas satisfaite ici.)`,
      solution: r`**1.** $f$ est bornée : la croissance est au plus affine, donc $x$ est définie sur $\mathbb{R}$. $x' = f(x)$ est la composée de deux fonctions de classe $\mathcal{C}^1$, donc $x$ est de classe $\mathcal{C}^2$ et $x'' = f'(x)\,x' = f'(x)f(x)$. Ainsi $|x''| \le kM$.

**2.** On applique l'inégalité de Taylor-Lagrange à $x$ sur $[t_j ; t_{j+1}]$, en remarquant que $x'(t_j) = f(x(t_j))$ :
$$|x(t_{j+1}) - x(t_j) - h\,x'(t_j)| \le \frac{h^2}{2}\sup|x''| \le \frac{kMh^2}{2}.$$

**3.** On écrit
$$\begin{aligned}& x(t_{j+1}) - x_{j+1} \\ &= \big[x(t_{j+1}) - x(t_j) - h\,f(x(t_j))\big] \\ &\quad + \big[x(t_j) - x_j\big] \\ &\quad + h\big[f(x(t_j)) - f(x_j)\big].\end{aligned}$$
Comme $|f'| \le k$, $f$ est $k$-lipschitzienne : le dernier terme est majoré par $kh\,e_j$. Donc $e_{j+1} \le \frac{kMh^2}{2} + e_j + kh\,e_j$.

**4.** Pour $j = 0$, $e_0 = 0$ : l'inégalité est vraie. Si elle est vraie au rang $j$, alors
$$\begin{aligned}e_{j+1} &\le (1 + kh)\,\frac{Mh}{2}\big((1 + kh)^j - 1\big) \\ &\quad + \frac{Mh}{2} \times kh \\ &= \frac{Mh}{2}\big((1 + kh)^{j+1} - 1\big),\end{aligned}$$
car $-(1 + kh) + kh = -1$. C'est l'inégalité au rang $j + 1$.
Comme $1 + kh \le e^{kh}$, $(1 + kh)^j \le e^{kjh} \le e^{kT}$ pour $j \le n$. D'où $e_j \le \frac{Mh}{2}\left(e^{kT} - 1\right)$.
Le majorant ne dépend pas de $j$ et tend vers $0$ avec $h$ : l'erreur maximale est en $O(h)$, la méthode converge et elle est d'ordre $1$ au moins.

**5.** $f = \cos$ vérifie les hypothèses avec $k = 1$ et $M = 1$. Avec $T = 1$ et $h = \frac{1}{n}$, il suffit que $\frac{e - 1}{2n} \le 10^{-3}$, c'est-à-dire $n \ge 500(e - 1) \approx 859{,}1$. Il suffit donc de $860$ pas. (C'est une garantie : l'erreur réelle est nettement plus petite.)

**6.** Pour $f(x) = x$, $x_{j+1} = (1 + h)x_j$, donc $x_n = \left(1 + \frac{1}{n}\right)^n$. Or
$$\left(1 + \tfrac{1}{n}\right)^n = \exp\left(n\ln\left(1 + \tfrac{1}{n}\right)\right) = \exp\left(1 - \tfrac{1}{2n} + o\left(\tfrac{1}{n}\right)\right) = e\left(1 - \tfrac{1}{2n} + o\left(\tfrac{1}{n}\right)\right).$$
L'erreur $e - x_n$ est donc équivalente à $\frac{e}{2n}$. Elle est exactement de l'ordre de $h$ : on ne peut pas espérer mieux que l'ordre $1$.`
    },
    {
      id: 'L3-EDQ-ds-10', title: 'Proies et prédateurs quand la nourriture est limitée', difficulty: 4, points: 10,
      statement: r`Des proies $x$ et des prédateurs $y$ vérifient $x' = x(2 - x - y)$ et $y' = y(x - 1)$. On admet qu'une solution partie du quart de plan ouvert $Q$ ($x > 0$, $y > 0$) y reste.

1. Déterminer les équilibres qui vérifient $x \ge 0$ et $y \ge 0$, et étudier leur stabilité par linéarisation.
2. Sur $Q$, on pose $V(x, y) = (x - 1 - \ln x) + (y - 1 - \ln y)$. Montrer que sa dérivée le long des solutions est $\dot{V} = -(x - 1)^2$.
3. On admet que, pour tout $h$, l'ensemble des points de $Q$ où $V \le h$ est compact. Montrer que toute solution issue de $Q$ est définie et bornée sur $[0 ; +\infty[$.
4. Montrer que la seule solution périodique dans $Q$ est l'équilibre $(1 ; 1)$. Comparer au modèle $x' = x(a - by)$, $y' = y(-c + dx)$.
5. **Un lemme.** Soit $g : [0 ; +\infty[ \to \mathbb{R}$ de classe $\mathcal{C}^2$, ayant une limite finie en $+\infty$, avec $|g''| \le C$ où $C > 0$. Montrer que $g'(t) \to 0$. *(Pour $\eta > 0$, comparer $g(t + \eta) - g(t)$ et $\eta\,g'(t)$.)*
6. Soit $(x, y)$ une solution issue de $Q$.
a) Montrer que $t \mapsto V(x(t), y(t))$ a une limite finie, puis que $x(t) \to 1$.
b) Montrer que $x'(t) \to 0$ et en déduire que $y(t) \to 1$.
c) Conclure.`,
      solution: r`**1.** $x(2 - x - y) = 0$ et $y(x - 1) = 0$. Si $y = 0$ : $x = 0$ ou $x = 2$. Si $y \neq 0$ : $x = 1$ et $y = 1$. Les équilibres sont $(0 ; 0)$, $(2 ; 0)$ et $(1 ; 1)$.
$J(x, y) = \begin{pmatrix} 2 - 2x - y & -x \\ y & x - 1 \end{pmatrix}$.
- $(0 ; 0)$ : valeurs propres $2$ et $-1$, instable.
- $(2 ; 0)$ : $\begin{pmatrix} -2 & -2 \\ 0 & 1 \end{pmatrix}$, valeurs propres $-2$ et $1$, instable.
- $(1 ; 1)$ : $\begin{pmatrix} -1 & -1 \\ 1 & 0 \end{pmatrix}$, $\tau = -1 < 0$ et $\delta = 1 > 0$, asymptotiquement stable. Comme $\tau^2 = 1 < 4$, le linéarisé est un foyer.

**2.** $\dot{V} = \left(1 - \frac{1}{x}\right)x' + \left(1 - \frac{1}{y}\right)y' = (x - 1)(2 - x - y) + (y - 1)(x - 1) = (x - 1)(1 - x) = -(x - 1)^2$.

**3.** Soit $h = V(x(0), y(0))$. Comme $V$ décroît le long de la solution, celle-ci reste, pour $t \in [0 ; T_+[$, dans l'ensemble des points de $Q$ où $V \le h$, qui est un compact de $Q$. Donc $T_+ = +\infty$ et la solution est bornée.

**4.** Si la solution est périodique, $t \mapsto V(x(t), y(t))$ est périodique et décroissante, donc constante. Alors $\dot{V} = 0$, donc $x(t) = 1$ pour tout $t$. Ainsi $x' = 0$, d'où $2 - 1 - y = 0$ et $y(t) = 1$ : c'est l'équilibre.
Dans le modèle de Lotka-Volterra, toutes les solutions sont périodiques. Le terme $-x^2$, qui traduit la nourriture limitée des proies, supprime ces oscillations perpétuelles.

**5.** Soit $\eta > 0$. D'après l'inégalité de Taylor-Lagrange, $|g(t + \eta) - g(t) - \eta\,g'(t)| \le \frac{C\eta^2}{2}$. Donc
$$|g'(t)| \le \frac{|g(t + \eta) - g(t)|}{\eta} + \frac{C\eta}{2}.$$
Soit $\varepsilon > 0$. On choisit $\eta = \frac{\varepsilon}{C}$ : le second terme vaut $\frac{\varepsilon}{2}$. Pour ce $\eta$ fixé, $g(t + \eta) - g(t) \to 0$, car $g$ a une limite finie : le premier terme est inférieur à $\frac{\varepsilon}{2}$ pour $t$ assez grand. Donc $|g'(t)| \le \varepsilon$ pour $t$ assez grand.

**6.** a) $g(t) = V(x(t), y(t))$ est décroissante et positive (chaque terme $s - 1 - \ln s$ est positif) : elle a une limite finie. $g'(t) = -(x(t) - 1)^2$ et $g''(t) = -2(x(t) - 1)\,x'(t)$ est bornée, car $x$ et $y$ sont bornées, donc $x' = x(2 - x - y)$ aussi. Le lemme donne $g'(t) \to 0$, c'est-à-dire $x(t) \to 1$.

b) On applique le lemme à $g = x$ : $x$ a une limite finie, et $x'' = x'(2 - x - y) + x(-x' - y')$ est bornée, car $x$, $y$, $x'$ et $y'$ le sont. Donc $x'(t) \to 0$. Or $x' = x(2 - x - y)$ et $x(t) \to 1$ : on obtient $2 - x(t) - y(t) \to 0$, donc $y(t) \to 1$.

c) Toute solution issue de $Q$ tend vers $(1 ; 1)$. La linéarisation ne le disait que pour les solutions parties près de l'équilibre.`
    },
    {
      id: 'L3-EDQ-ds-11', title: 'Un piège pour les solutions de x\' = x² - t', difficulty: 4, points: 9,
      statement: r`On étudie l'équation $x' = x^2 - t$. On note $]T_- ; T_+[$ l'intervalle de définition d'une solution maximale.

1. Soit $x$ une solution telle que $-\sqrt{t_1} \le x(t_1) \le \sqrt{t_1}$ à un instant $t_1 > 0$. Montrer que $-\sqrt{t} \le x(t) \le \sqrt{t}$ pour tout $t \in [t_1 ; T_+[$, puis que $T_+ = +\infty$.
2. Dans cette question et la suivante, $x$ est la solution telle que $x(0) = 0$. Montrer que $-\dfrac{t^2}{2} \le x(t) \le 0$ pour $t \in [0 ; T_+[$. En déduire que $T_+ = +\infty$ et que $-\sqrt{t} \le x(t) \le 0$ pour $t \ge 1$.
3. Soit $\lambda \in {]0 ; 1[}$.
a) Montrer qu'il est impossible que $x(t) > -\lambda\sqrt{t}$ pour tout $t$ assez grand.
b) Montrer que $v(t) = -\lambda\sqrt{t}$ est une barrière supérieure à partir d'un certain instant.
c) En déduire que $x(t) \sim -\sqrt{t}$ quand $t \to +\infty$.
4. On prend maintenant $x(0) = 1$. En comparant $x$ à $w(t) = \dfrac{1}{1 - \frac{t}{2}}$ sur $[0 ; 2[$, montrer que $T_+ \le 2$.
5. Soit $A$ l'ensemble des réels $a$ tels que la solution issue de $x(0) = a$ soit définie sur $[0 ; +\infty[$. Montrer que $A$ est un intervalle non borné à gauche, et qu'il est majoré.`,
      solution: r`On note $f(t, x) = x^2 - t$, de classe $\mathcal{C}^1$ sur $\mathbb{R}^2$.

**1.** $v(t) = \sqrt{t}$ vérifie $v'(t) = \frac{1}{2\sqrt{t}} \ge 0 = f(t, v(t))$ et $v(t_1) \ge x(t_1)$ : par comparaison, $x \le \sqrt{t}$ sur $[t_1 ; T_+[$. De même, $v(t) = -\sqrt{t}$ vérifie $v'(t) \le 0 = f(t, v(t))$ et $v(t_1) \le x(t_1)$ : $x \ge -\sqrt{t}$.
Si $T_+$ était fini, $x$ resterait dans le compact $[-\sqrt{T_+} ; \sqrt{T_+}]$ : c'est impossible. Donc $T_+ = +\infty$.

**2.** La fonction nulle vérifie $0 \ge -t = f(t, 0)$ pour $t \ge 0$ : c'est une barrière supérieure, donc $x \le 0$. Par ailleurs $x' = x^2 - t \ge -t$, donc $x(t) \ge -\frac{t^2}{2}$.
Ainsi $x$ est coincée entre deux fonctions continues, donc $T_+ = +\infty$. À l'instant $t_1 = 1$, $-1 \le -\frac{1}{2} \le x(1) \le 0$ : la question 1 s'applique, et $-\sqrt{t} \le x(t) \le 0$ pour $t \ge 1$.

**3.** a) Supposons $-\lambda\sqrt{t} < x(t) \le 0$ pour $t \ge t_2 \ge 1$. Alors $x(t)^2 \le \lambda^2t$, donc $x'(t) \le -(1 - \lambda^2)t$. En intégrant, $x(t) \le x(t_2) - \frac{1 - \lambda^2}{2}(t^2 - t_2^2)$. Cette quantité devient inférieure à $-\sqrt{t}$ pour $t$ grand : c'est contraire à la question 2.

b) $v'(t) = -\dfrac{\lambda}{2\sqrt{t}}$ et $f(t, v(t)) = -(1 - \lambda^2)t$. On a $v'(t) \ge f(t, v(t))$ si et seulement si $\dfrac{\lambda}{2\sqrt{t}} \le (1 - \lambda^2)t$, c'est-à-dire $t^{3/2} \ge \dfrac{\lambda}{2(1 - \lambda^2)}$. C'est vrai pour $t \ge t_\lambda$, où $t_\lambda$ est assez grand.

c) D'après a), il existe $t_3 \ge \max(1, t_\lambda)$ tel que $x(t_3) \le -\lambda\sqrt{t_3}$. D'après b), $x(t) \le -\lambda\sqrt{t}$ pour tout $t \ge t_3$. Avec la question 2, $\lambda \le \dfrac{x(t)}{-\sqrt{t}} \le 1$ pour $t \ge t_3$. C'est vrai pour tout $\lambda \in {]0 ; 1[}$ : le quotient tend vers $1$, donc $x(t) \sim -\sqrt{t}$.

**4.** $w(0) = 1$ et $w' = \frac{1}{2}w^2$. On veut $w' \le w^2 - t$, c'est-à-dire $w^2 \ge 2t$, ou encore $2t\left(1 - \frac{t}{2}\right)^2 \le 1$ sur $[0 ; 2[$.
La dérivée de $p(t) = 2t\left(1 - \frac{t}{2}\right)^2$ est $2\left(1 - \frac{t}{2}\right)\left(1 - \frac{3t}{2}\right)$. Le maximum de $p$ sur $[0 ; 2]$ est $p\left(\frac{2}{3}\right) = \frac{4}{3} \times \frac{4}{9} = \frac{16}{27} < 1$. L'inégalité est donc vraie.
Par comparaison, $x \ge w$ tant que les deux existent. Comme $w(t) \to +\infty$ quand $t \to 2$, on a $T_+ \le 2$ : la solution explose.

**5.** Soit $a \in A$ et $b < a$. Notons $x_a$ et $x_b$ les solutions. Deux courbes intégrales ne se coupent pas, donc $x_b(t) < x_a(t)$ tant qu'elles existent. De plus $x_b' \ge -t$, donc $x_b(t) \ge b - \frac{t^2}{2}$. La solution $x_b$ est coincée entre deux fonctions continues sur $[0 ; +\infty[$ : elle est définie sur $[0 ; +\infty[$, et $b \in A$.
Ainsi, si $a \in A$, tous les réels inférieurs à $a$ sont dans $A$. $A$ n'est pas vide ($0 \in A$, question 2) : c'est un intervalle non borné à gauche. Comme $1 \notin A$ (question 4), $A$ est majoré par $1$. (Un calcul numérique situe la borne supérieure de $A$ près de $0{,}729$.)`
    },
    {
      id: 'L3-EDQ-ds-12', title: 'Une unique solution périodique, qui attire toutes les autres', difficulty: 4, points: 9,
      statement: r`On étudie l'équation $x' = -x^3 + \cos t$. Pour $a \in \mathbb{R}$, on note $x_a$ la solution maximale telle que $x_a(0) = a$.

1. Soit $M \ge 2$. Montrer que si $|a| \le M$, alors $|x_a(t)| \le M$ pour tout $t \in [0 ; T_+[$. En déduire que toutes les solutions sont définies au moins sur $[0 ; +\infty[$.
2. Pour $a \in [-2 ; 2]$, on pose $P(a) = x_a(2\pi)$. Montrer que $P$ est une application de $[-2 ; 2]$ dans lui-même, et qu'elle est continue. *(Utiliser que le second membre est $12$-lipschitzien en $x$ sur $[-2 ; 2]$.)*
3. En déduire qu'il existe $a \in [-2 ; 2]$ tel que $P(a) = a$. Montrer que la solution $x_a$ correspondante se prolonge en une solution $2\pi$-périodique sur $\mathbb{R}$.
4. Soit $x$ et $y$ deux solutions, et $u = (x - y)^2$. Montrer que $u' = -2u\,(x^2 + xy + y^2)$ et que $x^2 + xy + y^2 \ge \dfrac{u}{4}$.
5. En déduire que la solution $2\pi$-périodique est unique.
6. Montrer que, pour $t \ge 0$, $u(t) \le \dfrac{u(0)}{1 + \frac{t}{2}\,u(0)}$. Que peut-on en conclure pour toutes les solutions de l'équation ?`,
      solution: r`On note $f(t, x) = -x^3 + \cos t$, de classe $\mathcal{C}^1$ sur $\mathbb{R}^2$.

**1.** $f(t, M) = -M^3 + \cos t \le -8 + 1 < 0$ : la constante $M$ est une barrière supérieure. $f(t, -M) = M^3 + \cos t \ge 8 - 1 > 0$ : la constante $-M$ est une barrière inférieure. Donc $|x_a(t)| \le M$ pour $t \in [0 ; T_+[$. La solution reste dans un compact : $T_+ = +\infty$. Pour $a$ quelconque, on prend $M = \max(2, |a|)$.

**2.** La question 1 avec $M = 2$ donne $P(a) \in [-2 ; 2]$. Sur $[-2 ; 2]$, $\left|\frac{\partial f}{\partial x}\right| = 3x^2 \le 12$ : $f$ est $12$-lipschitzienne en $x$. Pour $a, b \in [-2 ; 2]$, les solutions $x_a$ et $x_b$ restent dans $[-2 ; 2]$, et le lemme de Gronwall donne $|x_a(t) - x_b(t)| \le |a - b|\,e^{12t}$. Donc $|P(a) - P(b)| \le e^{24\pi}|a - b|$ : $P$ est lipschitzienne, donc continue.

**3.** La fonction $a \mapsto P(a) - a$ est continue sur $[-2 ; 2]$. Elle est positive ou nulle en $-2$ et négative ou nulle en $2$, car $P$ est à valeurs dans $[-2 ; 2]$. D'après le théorème des valeurs intermédiaires, elle s'annule en un point $a$.
Soit $y(t) = x_a(t + 2\pi)$. Comme $\cos$ est $2\pi$-périodique, $y' = -y^3 + \cos t$, et $y(0) = P(a) = a$. Par unicité, $x_a(t + 2\pi) = x_a(t)$ pour $t \ge 0$. La fonction $2\pi$-périodique sur $\mathbb{R}$ qui coïncide avec $x_a$ sur $[0 ; +\infty[$ est donc bien définie, et c'est une solution sur $\mathbb{R}$, car l'équation est inchangée quand on remplace $t$ par $t + 2\pi$.

**4.** $u' = 2(x - y)(x' - y') = 2(x - y)(-x^3 + y^3) = -2(x - y)^2(x^2 + xy + y^2)$.
De plus $x^2 + xy + y^2 = \frac{3}{4}(x + y)^2 + \frac{1}{4}(x - y)^2 \ge \frac{u}{4}$.

**5.** Soit $x$ et $y$ deux solutions $2\pi$-périodiques. $u$ est périodique et décroissante ($u' \le 0$), donc constante, et $u' = 0$. Or $u' \le -2u \times \frac{u}{4} = -\frac{u^2}{2}$, donc $u^2 \le 0$ et $u = 0$ : $x = y$.

**6.** Si $u(0) = 0$, alors $x = y$ et l'inégalité est vraie. Sinon, par unicité, $u$ ne s'annule jamais, et $\left(\frac{1}{u}\right)' = -\frac{u'}{u^2} \ge \frac{1}{2}$. On intègre : $\frac{1}{u(t)} \ge \frac{1}{u(0)} + \frac{t}{2}$, d'où
$$u(t) \le \frac{1}{\frac{1}{u(0)} + \frac{t}{2}} = \frac{u(0)}{1 + \frac{t}{2}\,u(0)}.$$
Le majorant tend vers $0$. En prenant pour $y$ la solution périodique, on obtient $x(t) - y(t) \to 0$ : toutes les solutions finissent par ressembler à l'unique solution périodique, quel que soit leur point de départ. (Un calcul numérique donne $y(0) \approx 0{,}412$ pour cette solution.)`
    }
  ];
})();
