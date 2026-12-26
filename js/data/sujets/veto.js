/**
 * Sujets complets du concours agro-véto, voie BCPST. Format et contrôles : README, scripts/tests/test_sujets.js.
 * Recalcul indépendant de tous les résultats : scripts/tests/sujets_verify_veto.js.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const bloc = (langue, s) => '\n\n~~~'.replace(/~/g, String.fromCharCode(96)) + langue + '\n' + s + '\n' + String.fromCharCode(96).repeat(3) + '\n\n';
  const py = (s) => bloc('python', s);
  // Programmes à compléter : une seule source, « [[réponse]] ». L'énoncé montre des pointillés, le corrigé le programme complet.
  const aCompleter = (s) => py(s.replace(/\[\[.*?\]\]/g, '......'));
  const complet = (s) => py(s.replace(/\[\[(.*?)\]\]/g, '$1'));

  // ------------------------------------------------------------------ figures (coordonnées calculées)
  const GRIS = 'var(--text-muted, #64748b)', NOIR = 'var(--text-main, #0f172a)', BLEU = 'var(--fig-bleu, #2563eb)', ROUGE = 'var(--fig-rouge, #dc2626)', VERT = 'var(--fig-vert, #047857)', VIOLET = 'var(--fig-violet, #7c3aed)';
  const n1 = (x) => Math.round(x * 10) / 10;
  const svg = (w, h, label, corps) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${corps}</svg>\n\n`;
  const trait = (x1, y1, x2, y2, c = GRIS, e = 1.4, plus = '') => `<line x1="${n1(x1)}" y1="${n1(y1)}" x2="${n1(x2)}" y2="${n1(y2)}" stroke="${c}" stroke-width="${e}"${plus}/>`;
  const mot = (x, y, s, c = GRIS, t = 13, a = 'middle') => `<text x="${n1(x)}" y="${n1(y)}" font-family="system-ui, sans-serif" font-size="${t}" fill="${c}" text-anchor="${a}">${s}</text>`;
  const ligne = (pts, c, plus = '') => `<polyline points="${pts.map(([x, y]) => `${n1(x)},${n1(y)}`).join(' ')}" fill="none" stroke="${c}" stroke-width="2.2" stroke-linejoin="round"${plus}/>`;
  const fleche = (x1, y1, x2, y2, c = GRIS, e = 1.4) => {
    const d = Math.hypot(x2 - x1, y2 - y1), u = (x2 - x1) / d, v = (y2 - y1) / d, bx = x2 - 9 * u, by = y2 - 9 * v;
    return trait(x1, y1, bx, by, c, e) + `<polygon points="${n1(x2)},${n1(y2)} ${n1(bx - 4.5 * v)},${n1(by + 4.5 * u)} ${n1(bx + 4.5 * v)},${n1(by - 4.5 * u)}" fill="${c}"/>`;
  };
  const courbe = (f, a, b, X, Y, n = 80) => Array.from({ length: n + 1 }, (_, k) => a + (b - a) * k / n).map((t) => [X(t), Y(f(t))]);

  /** Courbe de x/(e^x - 1), sa tangente en 0 et ses asymptotes. */
  const figureBernoulli = () => {
    const X = (x) => 200 + 34 * x, Y = (y) => 196 - 34 * y;
    const f = (x) => (Math.abs(x) < 1e-9 ? 1 : x / (Math.exp(x) - 1));
    return svg(400, 225, 'Courbe de la fonction f : elle décroît sur tout l’ensemble des réels, suit la droite y égale moins x vers moins l’infini, passe par le point (0 ; 1) au-dessus de sa tangente de pente moins un demi, et tend vers 0 en plus l’infini.',
      fleche(20, 196, 392, 196) + fleche(200, 220, 200, 8) + mot(388, 214, 'x') + mot(212, 18, 'y') + mot(190, 210, '0') + mot(209, 157, '1') + mot(X(1), 212, '1') + trait(X(1), 193, X(1), 199)
      + ligne([[X(-5.2), Y(5.2)], [X(0), Y(0)]], VERT, ' stroke-dasharray="6 4"') + ligne([[X(-3), Y(2.5)], [X(2), Y(0)]], ROUGE, ' stroke-dasharray="3 3"') + ligne(courbe(f, -5.3, 5.4, X, Y), BLEU)
      + mot(X(-4.75), Y(3.5), 'y = −x', VERT, 13, 'end') + mot(X(0.9), Y(1.2), 'courbe de f', BLEU, 13, 'start') + mot(X(-3.25), Y(2.2), 'T', ROUGE, 14));
  };

  /** Modèle SIR intégré par la méthode de Runge-Kutta : proportions de sains et de malades. */
  const figureEpidemie = () => {
    const X = (t) => 44 + 3.3 * t, Y = (y) => 200 - 178 * y, S = [], I = [];
    let s = 0.999, i = 0.001; const h = 0.25, F = (a, b) => [-0.5 * a * b, 0.5 * a * b - 0.25 * b];
    for (let k = 0; k <= 400; k++) {
      if (k % 4 === 0) { S.push([X(k * h), Y(s)]); I.push([X(k * h), Y(i)]); }
      const a = F(s, i), b = F(s + h / 2 * a[0], i + h / 2 * a[1]), c = F(s + h / 2 * b[0], i + h / 2 * b[1]), d = F(s + h * c[0], i + h * c[1]);
      s += h / 6 * (a[0] + 2 * b[0] + 2 * c[0] + d[0]); i += h / 6 * (a[1] + 2 * b[1] + 2 * c[1] + d[1]);
    }
    let g = '';
    for (let t = 0; t <= 100; t += 10) g += trait(X(t), 22, X(t), 200, GRIS, 0.4) + (t % 20 === 0 ? mot(X(t), 217, t) : '');
    for (let y = 1; y <= 10; y++) g += trait(44, Y(y / 10), 374, Y(y / 10), GRIS, 0.4) + (y % 2 === 0 ? mot(38, Y(y / 10) + 4, y === 10 ? '1' : `0,${y}`, GRIS, 13, 'end') : '');
    return svg(410, 240, 'Deux courbes en fonction du temps en jours, de 0 à 100. La proportion d’animaux sains part de presque 1, décroît et se stabilise vers 0,2. La proportion de malades part de presque 0, monte jusqu’à environ 0,15 vers le jour 27, puis revient à 0 vers le jour 70.',
      g + fleche(44, 200, 392, 200) + fleche(44, 200, 44, 8) + mot(200, 235, 'temps (jours)') + ligne(S, BLEU) + ligne(I, ROUGE) + mot(X(21), Y(0.9), 'sains', BLEU, 14, 'start') + mot(X(46), Y(0.075), 'malades', ROUGE, 14, 'start'));
  };

  /** Graphe des trois états d'un animal. */
  const figureEtats = () => {
    const rond = (x, y, l, c) => `<circle cx="${x}" cy="${y}" r="22" fill="none" stroke="${c}" stroke-width="2.2"/>` + mot(x, y + 6, l, NOIR, 17);
    return svg(400, 215, 'Graphe à trois états. De S vers M : 0,1. De M vers R : 0,6. De R vers S : 0,2. Un animal peut aussi garder son état : 0,9 pour S, 0,4 pour M et 0,8 pour R.',
      rond(90, 50, 'S', BLEU) + rond(310, 50, 'M', ROUGE) + rond(200, 165, 'R', VERT)
      + fleche(114, 50, 286, 50, GRIS, 1.8) + fleche(293, 68, 219, 148, GRIS, 1.8) + fleche(181, 148, 107, 68, GRIS, 1.8)
      + mot(200, 42, '0,1', NOIR, 14) + mot(272, 118, '0,6', NOIR, 14) + mot(128, 118, '0,2', NOIR, 14)
      + mot(60, 90, 'reste : 0,9') + mot(345, 90, 'reste : 0,4') + mot(200, 206, 'reste : 0,8'));
  };

  /** Quatre simulations de la dérive : m = 40 copies, 20 au départ, 100 générations (générateur congruentiel, graine fixe). */
  const trajectoires = () => {
    let g = 2898; const alea = () => (g = g * 16807 % 2147483647) / 2147483647;
    const T = [];
    for (let j = 0; j < 4; j++) { let x = 20; const L = [x]; for (let k = 0; k < 100; k++) { let s = 0; for (let c = 0; c < 40; c++) if (alea() < x / 40) s++; x = s; L.push(x); } T.push(L); }
    return T;
  };
  const figureDerive = () => {
    const X = (t) => 44 + 3.3 * t, Y = (y) => 200 - 4.4 * y;
    let g = '';
    for (let t = 0; t <= 100; t += 20) g += trait(X(t), 24, X(t), 200, GRIS, 0.4) + mot(X(t), 217, t);
    for (let y = 0; y <= 40; y += 10) g += trait(44, Y(y), 374, Y(y), GRIS, 0.4) + mot(38, Y(y) + 4, y, GRIS, 13, 'end');
    const C = [BLEU, ROUGE, VERT, VIOLET], D = ['', ' stroke-dasharray="7 3"', ' stroke-dasharray="2 3"', ' stroke-dasharray="9 3 2 3"'];
    return svg(410, 240, 'Quatre lignes irrégulières partant de 20 copies à la génération 0. L’une atteint 40 copies un peu avant la génération 40 et y reste. Une autre tombe à 0 un peu après la génération 60 et y reste. À la génération 100, les deux dernières sont à 11 et à 29 copies.',
      g + fleche(44, 200, 392, 200) + fleche(44, 200, 44, 8) + mot(200, 235, 'génération') + trajectoires().map((L, j) => ligne(L.map((x, t) => [X(t), Y(x)]), C[j], D[j]).replace('stroke-width="2.2"', 'stroke-width="1.7"')).join(''));
  };

  // ------------------------------------------------------------------ programmes
  const P_EULER = `def euler(beta, gamma, i0, h, n):
    s = 1 - i0
    i = i0
    S = [s]
    I = [i]
    for k in range(n):
        ds = -beta * s * i
        di = [[beta * s * i - gamma * i]]
        s = [[s + h * ds]]
        i = [[i + h * di]]
        S.append(s)
        I.append(i)
    return S, I`;
  const P_PIC = `def pic(I, h):
    rang = 0
    for k in range(len(I)):
        if I[k] > I[rang]:
            rang = k
    return rang * h, I[rang]`;
  const P_SUIVANT = `def suivant(etat):
    u = random()
    if etat == "S":
        if u < 0.1:
            return "M"
    elif etat == "M":
        if [[u < 0.6]]:
            return [["R"]]
    else:
        if [[u < 0.2]]:
            return [["S"]]
    return [[etat]]`;
  const P_MYSTERE1 = `def mystere(n):
    etat = "S"
    c = 0
    for k in range(n):
        etat = suivant(etat)
        if etat == "M":
            c = c + 1
    return c / n`;
  const P_TESTS = `def nb_tests(g, k, p):
    total = 0
    for j in range(g):
        malades = 0
        for a in range(k):
            if random() < p:
                malades = malades + 1
        if [[malades == 0]]:
            total = [[total + 1]]
        else:
            total = [[total + k + 1]]
    return total`;
  const P_GENERATIONS = `def generations(q0, mu, eps):
    q = q0
    n = 0
    while abs(q - sqrt(mu)) > eps:
        q = (q + mu) / (1 + q)
        n = n + 1
    return n`;
  const P_DERIVE = `def derive(m, x0, n):
    x = x0
    L = [x]
    for g in range(n):
        s = 0
        for c in range(m):
            if random() < [[x / m]]:
                s = [[s + 1]]
        x = [[s]]
        L.append(x)
    return L`;
  const P_MYSTERE2 = `def mystere(m, x0, N):
    c = 0
    for k in range(N):
        x = x0
        while x != 0 and x != m:
            x = derive(m, x, 1)[1]
        if x == m:
            c = c + 1
    return c / N`;

  const CONCOURS = 'Concours agro-véto, voie BCPST';
  const MCR = 'Méthodes de calcul et raisonnement';
  const MMI = 'Modélisation mathématique et informatique';

  window.MATHS_SUJETS = window.MATHS_SUJETS || [];

  // =========================================================================================================== calcul 1
  window.MATHS_SUJETS.push({
    id: 'veto-calcul-1',
    level: 'veto', concours: CONCOURS, epreuve: MCR,
    titre: 'Sujet 1 : fonction et série, matrices, maximum de lois exponentielles',
    duree: '2 h', points: 20, calculatrice: false,
    titreTag: 'Agro-véto BCPST : sujet corrigé, calcul et raisonnement 1',
    description: 'Sujet de maths corrigé pour le concours agro-véto BCPST, 2 h sans calculatrice : intégrale et série, matrices, maximum de lois exponentielles.',
    intro: r`Un sujet au format de l'épreuve « Méthodes de calcul et raisonnement » : trois parties indépendantes, une par grand domaine du programme. Il fait travailler la justification des convergences, les développements limités et la rédaction en algèbre linéaire.`,
    chapitres: ['veto-03', 'veto-04', 'veto-05', 'veto-08', 'veto-09', 'veto-10', 'veto-12'],
    parties: [
      {
        titre: 'Partie I : une fonction, une intégrale, une série', points: 7, duree: '45 min', chapitres: ['veto-04', 'veto-05', 'veto-03'],
        enonce: r`*Les trois parties du sujet sont indépendantes. Un résultat donné par l'énoncé peut être admis pour traiter la suite, à condition de l'indiquer.*

On considère la fonction $f$ définie sur $\mathbb{R}$ par
$$\begin{gathered} f(0) = 1 \\[6pt] \text{et}\ f(x) = \frac{x}{e^x - 1} \ \text{ si } x \neq 0. \end{gathered}$$

**1. a)** Justifier que $f$ est bien définie sur $\mathbb{R}$, et qu'elle est continue en $0$.

**b)** Démontrer que $f(x) = 1 - \dfrac{x}{2} + \dfrac{x^2}{12} + o(x^2)$ quand $x \to 0$.

**c)** En déduire que $f$ est dérivable en $0$. Donner une équation de la tangente $T$ à la courbe de $f$ au point d'abscisse $0$, puis la position de la courbe par rapport à $T$ au voisinage de ce point.

**2. a)** Démontrer que, pour tout réel $x$, $f(-x) = f(x) + x$.

**b)** Déterminer la limite de $f$ en $+\infty$. En déduire celle de $f(x) + x$ quand $x \to -\infty$, et interpréter graphiquement.

**3.** Étudier le signe de $u(x) = (1 - x)e^x - 1$ sur $\mathbb{R}$. En déduire que $f$ est strictement décroissante sur $\mathbb{R}$, et que $0 < f(x) \le 1$ pour tout $x \ge 0$.

**4.** Démontrer que l'intégrale $K = \displaystyle\int_0^{+\infty} f(x)\,dx$ converge.

**5. a)** Pour $k \in \mathbb{N}^*$, justifier la convergence de $\displaystyle\int_0^{+\infty} xe^{-kx}\,dx$ et démontrer qu'elle vaut $\dfrac{1}{k^2}$.

**b)** Démontrer que, pour tout $x > 0$ et tout $n \in \mathbb{N}^*$,
$$\sum_{k=1}^{n} e^{-kx} = \frac{1 - e^{-nx}}{e^x - 1}.$$

**c)** En déduire que, pour tout $n \in \mathbb{N}^*$,
$$0 \le K - \sum_{k=1}^{n}\frac{1}{k^2} \le \frac{1}{n}.$$

**d)** Conclure : exprimer $K$ comme la somme d'une série.`,
        corrige: r`**1. a)** Pour $x \neq 0$, $e^x \neq 1$ : le dénominateur ne s'annule pas, et $f(0)$ est donné. Donc $f$ est définie sur $\mathbb{R}$.

On sait que $e^x - 1 \sim x$ en $0$. Donc $f(x) \to 1 = f(0)$ quand $x \to 0$ : $f$ est continue en $0$.

**b)** Au voisinage de $0$, $e^x - 1 = x + \dfrac{x^2}{2} + \dfrac{x^3}{6} + o(x^3)$. On divise par $x \neq 0$ :
$$\begin{gathered} f(x) = \frac{1}{1 + h} \\[6pt] \text{avec } \ h = \frac{x}{2} + \frac{x^2}{6} + o(x^2). \end{gathered}$$
Comme $h \to 0$ et $h^2 = \dfrac{x^2}{4} + o(x^2)$, on obtient avec $\dfrac{1}{1+h} = 1 - h + h^2 + o(h^2)$ :
$$\begin{aligned} f(x) &= 1 - \frac{x}{2} - \frac{x^2}{6} + \frac{x^2}{4} + o(x^2) \\[6pt] &= 1 - \frac{x}{2} + \frac{x^2}{12} + o(x^2). \end{aligned}$$

**c)** De b), on tire $\dfrac{f(x) - f(0)}{x} = -\dfrac12 + \dfrac{x}{12} + o(x) \to -\dfrac12$. Donc $f$ est dérivable en $0$, avec $f'(0) = -\dfrac12$, et $T$ a pour équation $y = 1 - \dfrac{x}{2}$.

De plus $f(x) - \left(1 - \dfrac x2\right) \sim \dfrac{x^2}{12}$, qui est positif : la courbe est **au-dessus** de $T$ au voisinage de $0$.

**2. a)** Pour $x = 0$, l'égalité s'écrit $1 = 1$. Pour $x \neq 0$, on multiplie numérateur et dénominateur par $e^x$ :
$$\begin{aligned} f(-x) &= \frac{-x}{e^{-x} - 1} \\[6pt] &= \frac{xe^x}{e^x - 1} \\[6pt] &= \frac{x(e^x - 1) + x}{e^x - 1} \\[6pt] &= x + f(x). \end{aligned}$$

**b)** Par croissances comparées, $f(x) \sim xe^{-x} \to 0$ quand $x \to +\infty$.

Quand $x \to -\infty$, on pose $t = -x \to +\infty$. D'après a), $f(x) + x = f(-t) - t = f(t) \to 0$. La droite d'équation $y = -x$ est donc **asymptote** à la courbe en $-\infty$. L'axe des abscisses est asymptote en $+\infty$.

**3.** $u$ est dérivable sur $\mathbb{R}$ et $u'(x) = -e^x + (1-x)e^x = -xe^x$. Donc $u$ croît sur $]-\infty ; 0]$, décroît sur $[0 ; +\infty[$, et son maximum est $u(0) = 0$. Les variations étant strictes, $u(x) < 0$ pour tout $x \neq 0$.

Pour $x \neq 0$, $f$ est dérivable comme quotient et
$$\begin{aligned} f'(x) &= \frac{e^x - 1 - xe^x}{(e^x - 1)^2} \\[6pt] &= \frac{u(x)}{(e^x - 1)^2} < 0. \end{aligned}$$
Donc $f$ est strictement décroissante sur $]-\infty ; 0[$ et sur $]0 ; +\infty[$. Comme elle est continue en $0$, elle est strictement décroissante sur $\mathbb{R}$.

Pour $x \ge 0$, on a donc $f(x) \le f(0) = 1$. Et $f(x) > 0$, car $x > 0$ entraîne $e^x - 1 > 0$, et $f(0) = 1$.
` + figureBernoulli() + r`**4.** $f$ est continue sur $[0 ; +\infty[$ : le seul problème est en $+\infty$. Elle est positive sur cet intervalle.

Pour $x \ge \ln 2$, on a $\dfrac{e^x}{2} \ge 1$, donc $e^x - 1 \ge \dfrac{e^x}{2}$ et
$$0 \le f(x) \le 2xe^{-x}.$$
Or $x^2 \times 2xe^{-x} \to 0$ par croissances comparées, donc $2xe^{-x} \le \dfrac{1}{x^2}$ pour $x$ assez grand. L'intégrale $\int_1^{+\infty}\dfrac{dx}{x^2}$ converge. Par comparaison de fonctions positives, $K$ converge.

**5. a)** Soit $A > 0$. Les fonctions $x \mapsto x$ et $x \mapsto -\dfrac{e^{-kx}}{k}$ sont de classe $\mathcal{C}^1$ sur $[0 ; A]$. On intègre par parties :
$$\begin{aligned} \int_0^A xe^{-kx}\,dx &= \left[-\frac{xe^{-kx}}{k}\right]_0^A \\[2pt] &\quad + \frac1k\int_0^A e^{-kx}\,dx \\[6pt] &= -\frac{Ae^{-kA}}{k} + \frac{1 - e^{-kA}}{k^2}. \end{aligned}$$
Quand $A \to +\infty$, $Ae^{-kA} \to 0$ par croissances comparées, car $k > 0$. L'intégrale converge donc et vaut $\dfrac{1}{k^2}$.

**b)** C'est une somme géométrique de raison $e^{-x}$, différente de $1$ puisque $x > 0$ :
$$\sum_{k=1}^{n} e^{-kx} = e^{-x}\,\frac{1 - e^{-nx}}{1 - e^{-x}} = \frac{1 - e^{-nx}}{e^x - 1},$$
en multipliant numérateur et dénominateur par $e^x$.

**c)** On multiplie l'égalité de b) par $x > 0$ : $f(x) = \displaystyle\sum_{k=1}^{n} xe^{-kx} + f(x)e^{-nx}$. Elle reste vraie en $0$ : les deux membres valent $1$.

Les intégrales de $f$ et de chaque $xe^{-kx}$ convergent (questions 4 et 5. a)). Donc celle de $f(x)e^{-nx}$ converge aussi, par différence, et par linéarité
$$K - \sum_{k=1}^{n}\frac{1}{k^2} = \int_0^{+\infty} f(x)e^{-nx}\,dx.$$
D'après la question 3, $0 \le f(x)e^{-nx} \le e^{-nx}$ sur $[0 ; +\infty[$. Par croissance de l'intégrale,
$$\begin{aligned} 0 &\le \int_0^{+\infty} f(x)e^{-nx}\,dx \\[6pt] &\le \int_0^{+\infty} e^{-nx}\,dx = \frac1n. \end{aligned}$$

**d)** Quand $n \to +\infty$, $\dfrac1n \to 0$. Par encadrement, les sommes partielles tendent vers $K$ :
$$K = \int_0^{+\infty}\frac{x}{e^x - 1}\,dx = \sum_{k=1}^{+\infty}\frac{1}{k^2}.$$

:::remarque
On retrouve au passage que la série de terme général $\dfrac{1}{k^2}$ converge. Sa somme est connue et vaut $\dfrac{\pi^2}{6}$ : c'est donc la valeur de $K$.
:::`,
        bareme: [
          'Question 1 : 2 points, dont 0,5 pour la continuité, 1 pour le développement limité et 0,5 pour la tangente et la position',
          'Question 2 : 1 point, dont 0,5 pour l’asymptote',
          'Question 3 : 1 point, dont 0,5 pour le signe de u',
          'Question 4 : 1 point ; la continuité et la positivité de f doivent être citées',
          'Question 5 : 2 points, soit 0,5 par sous-question'
        ],
        conseils: r`• Une fonction qui tend vers $0$ n'a pas forcément une intégrale convergente. À la question 4, il faut une comparaison avec une fonction de référence.

• Pour le développement limité, partez de l'ordre $3$ pour $e^x$ : la division par $x$ fait perdre un ordre.

• À la question 5. c), justifiez l'existence de chaque intégrale **avant** d'utiliser la linéarité.`
      },
      {
        titre: 'Partie II : un ensemble de matrices', points: 6.5, duree: '35 min', chapitres: ['veto-08', 'veto-09', 'veto-10'],
        enonce: r`On note $I$ la matrice identité de $\mathcal{M}_3(\mathbb{R})$ et on pose
$$\begin{gathered} J = \begin{pmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{pmatrix} \\[6pt] A = I + J = \begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix}. \end{gathered}$$
On note $E = \{aI + bJ \ ; \ (a, b) \in \mathbb{R}^2\}$.

**6. a)** Démontrer que $E$ est un sous-espace vectoriel de $\mathcal{M}_3(\mathbb{R})$. En donner une base et la dimension.

**b)** Calculer $J^2$. En déduire que, si $M$ et $N$ appartiennent à $E$, alors $MN$ appartient à $E$ et $MN = NM$.

**7. a)** Déterminer le rang de $J$, puis une base de son noyau.

**b)** Calculer $J\begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}$. En déduire les valeurs propres de $J$, puis celles de $A$, et une base de chaque sous-espace propre de $A$.

**c)** Justifier de deux façons que $A$ est diagonalisable. Donner une matrice $P$ inversible et une matrice $D$ diagonale telles que $A = PDP^{-1}$.

**8.** On note $\varphi$ l'application qui à $M \in E$ associe $\varphi(M) = AM$.

**a)** Démontrer que $\varphi$ est un endomorphisme de $E$, et écrire sa matrice $B$ dans la base $(I, J)$.

**b)** Déterminer les valeurs propres de $\varphi$. Vérifier que $3I - J$ et $J$ sont des vecteurs propres de $\varphi$.

**c)** Justifier que $\varphi$ est bijectif. En déduire que $A$ est inversible et que $A^{-1}$ appartient à $E$, puis calculer $A^{-1}$.

**9.** En écrivant $I = \dfrac13(3I - J) + \dfrac13J$, démontrer que, pour tout $n \in \mathbb{N}$,
$$A^n = I + \frac{4^n - 1}{3}J.$$

**10.** Déterminer toutes les matrices $M$ de $E$ telles que $M^2 = A$.`,
        corrige: r`**6. a)** $E$ est inclus dans $\mathcal{M}_3(\mathbb{R})$. C'est l'ensemble des combinaisons linéaires de $I$ et de $J$ : $E = \text{Vect}(I, J)$. C'est donc un sous-espace vectoriel de $\mathcal{M}_3(\mathbb{R})$, et $(I, J)$ en est une famille génératrice.

Elle est libre : si $aI + bJ = 0$, le coefficient de la ligne $1$ et de la colonne $2$ donne $b = 0$, puis $a = 0$. Donc $(I, J)$ est une base de $E$ et $\dim E = 2$.

**b)** Chaque coefficient de $J^2$ vaut $1 + 1 + 1 = 3$ : $J^2 = 3J$. Soit $M = aI + bJ$ et $N = cI + dJ$. Alors
$$\begin{aligned} MN &= acI + (ad + bc)J + bdJ^2 \\[6pt] &= acI + (ad + bc + 3bd)J. \end{aligned}$$
Donc $MN \in E$. L'expression ne change pas quand on échange $(a, b)$ et $(c, d)$ : $MN = NM$.

**7. a)** Les trois colonnes de $J$ sont égales et non nulles : $\text{rg}(J) = 1$. D'après le théorème du rang, $\dim \text{Ker}(J) = 3 - 1 = 2$.

$\text{Ker}(J)$ est l'ensemble des $(x, y, z)$ tels que $x + y + z = 0$. Les vecteurs $(1, -1, 0)$ et $(0, 1, -1)$ y appartiennent et ne sont pas colinéaires : ils en forment une base.

**b)** $J(1, 1, 1) = (3, 3, 3) = 3(1, 1, 1)$. Donc $3$ est valeur propre de $J$, et $0$ aussi, avec un sous-espace propre de dimension $2$. La somme des dimensions des sous-espaces propres ne dépasse pas $3$ : il n'y a pas d'autre valeur propre, et le sous-espace propre associé à $3$ est de dimension $1$.

Pour une colonne $X$, $AX = \lambda X \iff JX = (\lambda - 1)X$. Les valeurs propres de $A$ sont donc $1$ et $4$, avec les mêmes sous-espaces propres :

• pour $1$, une base est formée de $(1, -1, 0)$ et $(0, 1, -1)$ ;
• pour $4$, une base est formée de $(1, 1, 1)$.

**c)** Première façon : $A$ est symétrique à coefficients réels, donc diagonalisable d'après le théorème spectral. Seconde façon : la somme des dimensions des sous-espaces propres est $2 + 1 = 3$, l'ordre de $A$. On range en colonnes dans $P$ les vecteurs propres de b), et sur la diagonale de $D$ les valeurs propres, dans le même ordre :
$$\begin{gathered} P = \begin{pmatrix} 1 & 1 & 0 \\ 1 & -1 & 1 \\ 1 & 0 & -1 \end{pmatrix} \\[6pt] D = \begin{pmatrix} 4 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}. \end{gathered}$$

**8. a)** $A = I + J$ appartient à $E$. Si $M \in E$, alors $AM \in E$ d'après 6. b). Pour $M, N$ dans $E$ et $\lambda$ réel, $A(\lambda M + N) = \lambda AM + AN$ : $\varphi$ est linéaire. C'est donc un endomorphisme de $E$.

$\varphi(I) = A = I + J$ et $\varphi(J) = J + J^2 = 4J$. Les colonnes de $B$ sont les coordonnées de ces images :
$$B = \begin{pmatrix} 1 & 0 \\ 1 & 4 \end{pmatrix}.$$

**b)** $B$ est triangulaire : ses valeurs propres sont ses coefficients diagonaux, $1$ et $4$.

$\varphi(3I - J) = 3I + 3J - 4J = 3I - J$ : c'est un vecteur propre associé à $1$. $\varphi(J) = 4J$ : $J$ est un vecteur propre associé à $4$. Ces deux matrices ne sont pas nulles.

**c)** $0$ n'est pas valeur propre de $\varphi$, donc $\varphi$ est injectif. Comme $E$ est de dimension finie, $\varphi$ est bijectif. La matrice $I$ appartient à $E$ : il existe une unique $M \in E$ telle que $AM = I$. D'après 6. b), on a aussi $MA = AM = I$. Donc $A$ est inversible et $A^{-1} = M \in E$.

On cherche $M = aI + bJ$ : $\varphi(M) = aI + (a + 4b)J = I$ équivaut à $a = 1$ et $b = -\dfrac14$. Ainsi
$$\begin{aligned} A^{-1} &= I - \frac14J \\[6pt] &= \frac14\begin{pmatrix} 3 & -1 & -1 \\ -1 & 3 & -1 \\ -1 & -1 & 3 \end{pmatrix}. \end{aligned}$$

**9.** $A^n = A^nI$ est l'image de $I$ par $\varphi$ appliquée $n$ fois. Sur un vecteur propre, chaque application multiplie par la valeur propre (récurrence immédiate). Avec la décomposition donnée et la linéarité,
$$\begin{aligned} A^n &= \frac13 \times 1^n(3I - J) + \frac13 \times 4^nJ \\[6pt] &= I + \frac{4^n - 1}{3}J. \end{aligned}$$
Contrôle : $n = 0$ donne $I$ et $n = 1$ donne $I + J = A$.

**10.** Soit $M = aI + bJ$. D'après 6. b), $M^2 = a^2I + (2ab + 3b^2)J$. Comme $(I, J)$ est libre,
$$\begin{aligned} &M^2 = A \\[6pt] &\iff a^2 = 1 \ \text{ et } \ 3b^2 + 2ab = 1. \end{aligned}$$
• Si $a = 1$ : $3b^2 + 2b - 1 = (3b - 1)(b + 1) = 0$, donc $b = \dfrac13$ ou $b = -1$.
• Si $a = -1$ : $3b^2 - 2b - 1 = (3b + 1)(b - 1) = 0$, donc $b = -\dfrac13$ ou $b = 1$.

Il y a exactement quatre solutions : $I + \dfrac13J$, $I - J$, et leurs opposées $-I - \dfrac13J$ et $-I + J$.`,
        bareme: [
          'Question 6 : 1,5 point, dont 1 pour le sous-espace, la liberté et la dimension',
          'Question 7 : 2 points, dont 0,5 pour le noyau de J, 1 pour les éléments propres et 0,5 pour les deux justifications',
          'Question 8 : 1,5 point, soit 0,5 par sous-question',
          'Question 9 : 0,5 point',
          'Question 10 : 1 point ; les quatre solutions sont attendues'
        ],
        conseils: r`• « Base et dimension » : donnez les deux, et n'oubliez pas de justifier que la famille est libre.

• Pour un endomorphisme, il y a **deux** points à vérifier : la linéarité, et le fait que $\varphi(M)$ reste dans $E$.

• La bijectivité à la question 8. c) utilise la dimension finie : écrivez-le.

• À la question 10, raisonner par équivalences permet de ne pas oublier de solution.`
      },
      {
        titre: 'Partie III : la plus grande de n durées', points: 6.5, duree: '35 min', chapitres: ['veto-12', 'veto-05', 'veto-03'],
        enonce: r`Soit $(X_n)_{n \ge 1}$ une suite de variables aléatoires indépendantes, toutes de loi exponentielle de paramètre $1$. Pour $n \ge 1$, on pose $M_n = \max(X_1, \dots, X_n)$.

On peut penser à $n$ graines semées le même jour : $X_i$ est le temps de germination de la graine $i$, dans une unité bien choisie, et $M_n$ celui de la plus lente.

**11.** Déterminer la fonction de répartition $F_n$ de $M_n$. En déduire que $M_n$ est une variable à densité, et en donner une densité $f_n$.

**12.** On pose $H_n = \displaystyle\sum_{k=1}^{n}\frac1k$. Soit $A > 0$.

**a)** Démontrer que $\displaystyle\int_0^A xf_n(x)\,dx = -A\bigl(1 - F_n(A)\bigr) + \int_0^A \bigl(1 - F_n(x)\bigr)\,dx$.

**b)** À l'aide du changement de variable $u = 1 - e^{-x}$, démontrer que
$$\int_0^A \bigl(1 - F_n(x)\bigr)\,dx = \sum_{k=1}^{n}\frac{(1 - e^{-A})^k}{k}.$$

**c)** Justifier que $0 \le 1 - F_n(A) \le ne^{-A}$. En déduire que $M_n$ admet une espérance et que $E(M_n) = H_n$.

**13. a)** Démontrer que, pour tout $k \in \mathbb{N}^*$, $\dfrac{1}{k+1} \le \ln(k+1) - \ln(k) \le \dfrac1k$.

**b)** En déduire que $\ln(n+1) \le H_n \le 1 + \ln(n)$, puis un équivalent de $E(M_n)$ quand $n \to +\infty$.

**14.** On pose $Y_n = M_n - \ln(n)$. Soit $x$ un réel fixé.

**a)** Démontrer que, pour $n$ assez grand, $P(Y_n \le x) = \left(1 - \dfrac{e^{-x}}{n}\right)^n$.

**b)** En déduire que $P(Y_n \le x) \to G(x)$ quand $n \to +\infty$, où $G(x) = \exp\left(-e^{-x}\right)$.

**c)** Vérifier que $G$ est la fonction de répartition d'une variable à densité. Que vient-on de démontrer sur la suite $(Y_n)$ ?

**d)** On sème $1\,000$ graines. Donner une valeur approchée de la probabilité que toutes aient germé au temps $1 + \ln(1\,000) \approx 7{,}9$. On donne $e^{-1} \approx 0{,}37$ et $e^{-0{,}37} \approx 0{,}69$.`,
        corrige: r`**11.** Pour $x < 0$, $F_n(x) = 0$, car les $X_i$ sont positives (presque sûrement). Pour $x \ge 0$, $(M_n \le x) = (X_1 \le x) \cap \dots \cap (X_n \le x)$. Par indépendance,
$$\begin{aligned} F_n(x) &= P(X_1 \le x) \cdots P(X_n \le x) \\[6pt] &= (1 - e^{-x})^n. \end{aligned}$$
$F_n$ est continue sur $\mathbb{R}$ (en $0$, $F_n(0) = 0$ car $n \ge 1$) et de classe $\mathcal{C}^1$ sauf peut-être en $0$. Donc $M_n$ est à densité. En dérivant :
$$\begin{gathered} f_n(x) = ne^{-x}(1 - e^{-x})^{n-1} \ \text{ si } x \ge 0, \\[6pt] f_n(x) = 0 \ \text{ si } x < 0. \end{gathered}$$

**12. a)** Sur $[0 ; A]$, $F_n$ est de classe $\mathcal{C}^1$, de dérivée $f_n$. On intègre par parties avec les fonctions $x \mapsto x$ et $x \mapsto F_n(x) - 1$, primitive de $f_n$, toutes deux de classe $\mathcal{C}^1$ :
$$\begin{aligned} \int_0^A xf_n(x)\,dx &= \Bigl[x\bigl(F_n(x) - 1\bigr)\Bigr]_0^A \\[2pt] &\quad - \int_0^A \bigl(F_n(x) - 1\bigr)\,dx. \end{aligned}$$
C'est l'égalité demandée.

**b)** La fonction $x \mapsto 1 - e^{-x}$ est de classe $\mathcal{C}^1$ sur $[0 ; A]$. On a $F_n(x) = u^n$ et $du = e^{-x}\,dx = (1 - u)\,dx$. La variable $u$ va de $0$ à $1 - e^{-A} < 1$. Donc
$$\begin{aligned} &\int_0^A \bigl(1 - F_n(x)\bigr)\,dx \\ &\quad = \int_0^{1 - e^{-A}} \frac{1 - u^n}{1 - u}\,du. \end{aligned}$$
Pour $u \neq 1$, $\dfrac{1 - u^n}{1 - u} = \displaystyle\sum_{k=0}^{n-1}u^k$. On intègre cette somme finie :
$$\begin{aligned} \int_0^{1 - e^{-A}} \sum_{k=0}^{n-1}u^k\,du &= \sum_{k=0}^{n-1}\frac{(1 - e^{-A})^{k+1}}{k+1} \\[6pt] &= \sum_{k=1}^{n}\frac{(1 - e^{-A})^k}{k}. \end{aligned}$$

**c)** $1 - F_n(A) = P(M_n > A)$ est une probabilité, donc positive. L'événement $(M_n > A)$ est la réunion des $(X_i > A)$ : l'un au moins des $X_i$ dépasse $A$. Donc
$$\begin{aligned} P(M_n > A) &\le \sum_{i=1}^{n}P(X_i > A) \\[6pt] &= ne^{-A}. \end{aligned}$$
Par conséquent $0 \le A\bigl(1 - F_n(A)\bigr) \le nAe^{-A} \to 0$ quand $A \to +\infty$. D'autre part, $(1 - e^{-A})^k \to 1$ pour chaque $k$, et la somme de b) est finie : elle tend vers $H_n$.

La fonction $x \mapsto xf_n(x)$ est positive sur $[0 ; +\infty[$ et nulle avant $0$. D'après a), son intégrale sur $[0 ; A]$ tend vers $H_n$. Elle converge donc absolument : $M_n$ admet une espérance et $E(M_n) = H_n$.

**13. a)** $\ln(k+1) - \ln(k) = \displaystyle\int_k^{k+1}\frac{dt}{t}$. Pour $t \in [k ; k+1]$, $\dfrac{1}{k+1} \le \dfrac1t \le \dfrac1k$. On intègre sur un intervalle de longueur $1$ : on obtient l'encadrement.

**b)** On somme $\ln(k+1) - \ln(k) \le \dfrac1k$ pour $k$ de $1$ à $n$. La somme de gauche est télescopique : $\ln(n+1) \le H_n$.

On somme $\dfrac{1}{k+1} \le \ln(k+1) - \ln(k)$ pour $k$ de $1$ à $n - 1$ (si $n \ge 2$) : $H_n - 1 \le \ln(n)$. C'est encore vrai pour $n = 1$.

Pour $n \ge 2$, on divise par $\ln(n) > 0$ :
$$\frac{\ln(n+1)}{\ln(n)} \le \frac{H_n}{\ln(n)} \le 1 + \frac{1}{\ln(n)}.$$
Or $\dfrac{\ln(n+1)}{\ln(n)} = 1 + \dfrac{\ln(1 + 1/n)}{\ln(n)} \to 1$. Par encadrement, $E(M_n) = H_n \sim \ln(n)$.

**14. a)** $P(Y_n \le x) = P(M_n \le x + \ln n) = F_n(x + \ln n)$. Comme $x + \ln n \to +\infty$, on a $x + \ln n \ge 0$ pour $n$ assez grand, et alors
$$\begin{aligned} F_n(x + \ln n) &= \left(1 - e^{-x - \ln n}\right)^n \\[6pt] &= \left(1 - \frac{e^{-x}}{n}\right)^n. \end{aligned}$$

**b)** Pour $n$ assez grand, $\dfrac{e^{-x}}{n} < 1$ et $P(Y_n \le x) = \exp\left(n\ln\left(1 - \dfrac{e^{-x}}{n}\right)\right)$. Comme $\ln(1 + h) \sim h$ en $0$ et $-\dfrac{e^{-x}}{n} \to 0$,
$$\begin{aligned} n\ln\left(1 - \frac{e^{-x}}{n}\right) &\sim n \times \left(-\frac{e^{-x}}{n}\right) \\[6pt] &= -e^{-x}. \end{aligned}$$
L'exposant tend donc vers $-e^{-x}$. La fonction exponentielle est continue : $P(Y_n \le x) \to \exp(-e^{-x}) = G(x)$.

**c)** $G$ est de classe $\mathcal{C}^1$ sur $\mathbb{R}$, et $G'(x) = e^{-x}\exp(-e^{-x}) > 0$ : $G$ est croissante. Quand $x \to -\infty$, $e^{-x} \to +\infty$ et $G(x) \to 0$. Quand $x \to +\infty$, $e^{-x} \to 0$ et $G(x) \to 1$. Donc $G$ est la fonction de répartition d'une variable $Y$ de densité $G'$.

On a démontré que $(Y_n)$ **converge en loi** vers $Y$.

**d)** On cherche $P(M_{1000} \le 1 + \ln 1000) = P(Y_{1000} \le 1)$. Comme $n = 1\,000$ est grand, cette probabilité est proche de $G(1) = \exp(-e^{-1}) \approx e^{-0{,}37} \approx 0{,}69$. Il y a environ sept chances sur dix que toutes les graines aient germé.`,
        bareme: [
          'Question 11 : 1 point, dont 0,5 pour la densité',
          'Question 12 : 2,5 points, dont 0,5 pour a), 1 pour b) et 1 pour c)',
          'Question 13 : 1 point, dont 0,5 pour l’équivalent',
          'Question 14 : 2 points, soit 0,5 par sous-question'
        ],
        conseils: r`• Citez l'indépendance au moment précis où vous multipliez les probabilités.

• On ne compose pas un équivalent par l'exponentielle. À la question 14. b), on montre que l'exposant a une **limite**, puis on utilise la continuité.

• L'inégalité $P(M_n > A) \le ne^{-A}$ vient de la probabilité d'une réunion : elle ne demande pas l'indépendance.`
      }
    ]
  });

  // =========================================================================================================== calcul 2
  window.MATHS_SUJETS.push({
    id: 'veto-calcul-2',
    level: 'veto', concours: CONCOURS, epreuve: MCR,
    titre: 'Sujet 2 : équation différentielle, matrice à paramètre, lois géométriques',
    duree: '2 h', points: 20, calculatrice: false,
    titreTag: 'Agro-véto BCPST : sujet corrigé, calcul et raisonnement 2',
    description: 'Sujet corrigé de maths, concours agro-véto BCPST, 2 h sans calculatrice : équation différentielle, matrice à paramètre et lois géométriques.',
    intro: r`Un second sujet au format de l'épreuve « Méthodes de calcul et raisonnement », avec trois parties indépendantes. Il fait travailler les équations différentielles, la diagonalisation selon un paramètre et les couples de variables discrètes.`,
    chapitres: ['veto-03', 'veto-04', 'veto-05', 'veto-06', 'veto-08', 'veto-09', 'veto-11', 'veto-12'],
    parties: [
      {
        titre: 'Partie I : une équation différentielle et une loi à densité', points: 7.5, duree: '45 min', chapitres: ['veto-06', 'veto-04', 'veto-05', 'veto-12'],
        enonce: r`*Les trois parties du sujet sont indépendantes. Un résultat donné par l'énoncé peut être admis pour traiter la suite, à condition de l'indiquer.*

On considère sur $\mathbb{R}$ l'équation différentielle
$$(E) : \quad (1 + x^2)y' + 2xy = \frac{1}{1 + x^2}.$$

**1. a)** Résoudre sur $\mathbb{R}$ l'équation homogène associée à $(E)$.

**b)** Résoudre $(E)$ sur $\mathbb{R}$.

**c)** Vérifier que l'unique solution $f$ de $(E)$ telle que $f(0) = 0$ est définie par $f(x) = \dfrac{\arctan(x)}{1 + x^2}$.

**2. a)** Étudier la parité de $f$.

**b)** Donner le développement limité de $\dfrac{1}{1 + x^2}$ à l'ordre $2$ en $0$. En déduire que $\arctan(x) = x - \dfrac{x^3}{3} + o(x^3)$, puis le développement limité de $f$ à l'ordre $3$ en $0$.

**c)** Donner une équation de la tangente à la courbe de $f$ à l'origine, et la position de la courbe par rapport à cette tangente au voisinage de l'origine.

**d)** Donner un équivalent de $f(x)$ quand $x \to +\infty$.

**3. a)** Démontrer que, pour tout réel $x$, $f'(x) = \dfrac{1 - 2x\arctan(x)}{(1 + x^2)^2}$.

**b)** Démontrer que l'équation $2x\arctan(x) = 1$ a une unique solution $\alpha$ dans $[0 ; +\infty[$, et que $\dfrac{1}{\sqrt3} < \alpha < 1$.

**c)** Dresser le tableau des variations de $f$ sur $[0 ; +\infty[$, et démontrer que $f(\alpha) = \dfrac{1}{2\alpha(1 + \alpha^2)}$.

**4. a)** Démontrer que $\displaystyle\int_0^{+\infty} f(x)\,dx$ converge et vaut $\dfrac{\pi^2}{8}$.

**b)** On pose $g(x) = \dfrac{8}{\pi^2}f(x)$ si $x \ge 0$, et $g(x) = 0$ si $x < 0$. Justifier que $g$ est une densité de probabilité. Soit $X$ une variable aléatoire de densité $g$ : déterminer sa fonction de répartition $F$.

**c)** Déterminer la médiane de $X$, c'est-à-dire le réel $m$ tel que $F(m) = \dfrac12$. On l'exprimera avec la fonction tangente.

**d)** La variable $X$ admet-elle une espérance ?`,
        corrige: r`**1. a)** Comme $1 + x^2 \neq 0$, l'équation homogène s'écrit $y' + \dfrac{2x}{1 + x^2}y = 0$. Une primitive de $\dfrac{2x}{1 + x^2}$ sur $\mathbb{R}$ est $\ln(1 + x^2)$. Les solutions sont donc les fonctions
$$\begin{gathered} x \mapsto Ce^{-\ln(1 + x^2)} = \frac{C}{1 + x^2}, \\[6pt] C \in \mathbb{R}. \end{gathered}$$

**b)** On cherche une solution particulière $y(x) = \dfrac{C(x)}{1 + x^2}$, avec $C$ dérivable (variation de la constante). On remarque que le premier membre de $(E)$ est la dérivée de $(1 + x^2)y$. L'équation devient
$$\begin{aligned} C'(x) &= \frac{1}{1 + x^2}, \\[6pt] \text{par exemple } \ C(x) &= \arctan(x). \end{aligned}$$
Les solutions de $(E)$ sur $\mathbb{R}$ sont donc les fonctions $x \mapsto \dfrac{\arctan(x) + C}{1 + x^2}$, où $C \in \mathbb{R}$.

**c)** Pour une telle fonction, $y(0) = \arctan(0) + C = C$. La condition $f(0) = 0$ équivaut à $C = 0$ : $f(x) = \dfrac{\arctan(x)}{1 + x^2}$.

**2. a)** $\mathbb{R}$ est symétrique par rapport à $0$, $\arctan$ est impaire et $x \mapsto 1 + x^2$ est paire : $f$ est **impaire**.

**b)** Avec $\dfrac{1}{1 + u} = 1 - u + o(u)$ et $u = x^2 \to 0$ : $\dfrac{1}{1 + x^2} = 1 - x^2 + o(x^2)$.

C'est le développement limité de la dérivée de $\arctan$. On primitive terme à terme, avec $\arctan(0) = 0$ :
$$\arctan(x) = x - \frac{x^3}{3} + o(x^3).$$
On multiplie. Comme $\arctan(x) \sim x$, le développement de $\dfrac{1}{1 + x^2}$ à l'ordre $2$ suffit :
$$\begin{aligned} f(x) &= \left(x - \frac{x^3}{3}\right)(1 - x^2) + o(x^3) \\[6pt] &= x - \frac43x^3 + o(x^3). \end{aligned}$$

**c)** La tangente à l'origine a pour équation $y = x$. De plus $f(x) - x \sim -\dfrac43x^3$. Au voisinage de l'origine, la courbe est donc **au-dessous** de la tangente si $x > 0$ et **au-dessus** si $x < 0$.

**d)** En $+\infty$, $\arctan(x) \to \dfrac{\pi}{2} \neq 0$ et $1 + x^2 \sim x^2$. Donc $f(x) \sim \dfrac{\pi}{2x^2}$.

**3. a)** $f$ est dérivable sur $\mathbb{R}$ comme quotient de fonctions dérivables, et
$$\begin{aligned} f'(x) &= \frac{\frac{1}{1 + x^2}(1 + x^2) - 2x\arctan(x)}{(1 + x^2)^2} \\[6pt] &= \frac{1 - 2x\arctan(x)}{(1 + x^2)^2}. \end{aligned}$$

**b)** Soit $h(x) = 2x\arctan(x)$ sur $[0 ; +\infty[$. Elle est dérivable et $h'(x) = 2\arctan(x) + \dfrac{2x}{1 + x^2} > 0$ pour $x > 0$. Donc $h$ est continue et strictement croissante sur $[0 ; +\infty[$, avec $h(0) = 0$. De plus $h(x) \to +\infty$ quand $x \to +\infty$, car $\arctan(x) \to \dfrac{\pi}{2} > 0$. D'après le théorème de la bijection, $h(x) = 1$ a une unique solution $\alpha$.

On situe $\alpha$ avec deux valeurs connues :
$$\begin{gathered} h\left(\frac{1}{\sqrt3}\right) = \frac{2}{\sqrt3} \times \frac{\pi}{6} = \frac{\pi}{3\sqrt3} < 1 \\[6pt] h(1) = 2 \times \frac{\pi}{4} = \frac{\pi}{2} > 1. \end{gathered}$$
En effet $3\sqrt3 > 3 \times 1{,}7 = 5{,}1 > \pi$. Comme $h$ est strictement croissante, $\dfrac{1}{\sqrt3} < \alpha < 1$.

**c)** $f'(x)$ a le signe de $1 - h(x)$ : positif sur $[0 ; \alpha[$, nul en $\alpha$, négatif ensuite. D'après 2. d), $f(x) \to 0$ quand $x \to +\infty$.

| $x$ | $0$ | | $\alpha$ | | $+\infty$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $f'(x)$ | | $+$ | $0$ | $-$ | |
| $f(x)$ | $0$ | ↗ | $f(\alpha)$ | ↘ | $0$ |

Par définition de $\alpha$, $\alpha > 0$ et $\arctan(\alpha) = \dfrac{1}{2\alpha}$. Donc $f(\alpha) = \dfrac{1}{2\alpha(1 + \alpha^2)}$.

**4. a)** $f$ est continue sur $[0 ; +\infty[$. Elle est de la forme $u'u$ avec $u = \arctan$. Pour $A > 0$,
$$\begin{aligned} \int_0^A f(x)\,dx &= \left[\frac{\arctan^2(x)}{2}\right]_0^A \\[6pt] &= \frac{\arctan^2(A)}{2} \\[6pt] &\to \frac12\left(\frac{\pi}{2}\right)^2 \\[6pt] &= \frac{\pi^2}{8} \quad \text{quand } A \to +\infty. \end{aligned}$$
L'intégrale converge et vaut $\dfrac{\pi^2}{8}$.

**b)** $g$ est positive sur $\mathbb{R}$, car $\arctan(x) \ge 0$ pour $x \ge 0$. Elle est continue sur $\mathbb{R}$, car $f(0) = 0$. Son intégrale vaut $\dfrac{8}{\pi^2} \times \dfrac{\pi^2}{8} = 1$. C'est une densité de probabilité.

Pour $x < 0$, $F(x) = 0$. Pour $x \ge 0$, le calcul de a) donne
$$\begin{aligned} F(x) &= \frac{8}{\pi^2} \times \frac{\arctan^2(x)}{2} \\[6pt] &= \frac{4}{\pi^2}\arctan^2(x). \end{aligned}$$

**c)** On cherche $m > 0$ tel que $\arctan^2(m) = \dfrac{\pi^2}{8}$. Comme $\arctan(m) > 0$, cela équivaut à $\arctan(m) = \dfrac{\pi}{2\sqrt2}$. Or $0 < \dfrac{\pi}{2\sqrt2} < \dfrac{\pi}{2}$, donc
$$m = \tan\left(\frac{\pi}{2\sqrt2}\right) \approx 2{,}0.$$

**d)** $X$ admet une espérance si et seulement si $\int_0^{+\infty} xg(x)\,dx$ converge. Or, d'après 2. d),
$$\begin{aligned} xg(x) &\sim x \times \frac{8}{\pi^2} \times \frac{\pi}{2x^2} \\[6pt] &= \frac{4}{\pi x} \quad \text{quand } x \to +\infty. \end{aligned}$$
Ces fonctions sont positives, et $\int_1^{+\infty}\dfrac{dx}{x}$ diverge. Par équivalence, l'intégrale diverge : $X$ **n'admet pas** d'espérance.`,
        bareme: [
          'Question 1 : 1,5 point, soit 0,5 par sous-question',
          'Question 2 : 2 points, dont 1 pour b), 0,5 pour c) et 0,5 pour a) et d) réunis',
          'Question 3 : 2 points, dont 1 pour b)',
          'Question 4 : 2 points, soit 0,5 par sous-question'
        ],
        conseils: r`• Reconnaître $(1 + x^2)y' + 2xy = \bigl((1 + x^2)y\bigr)'$ donne la réponse en deux lignes. Écrivez cette égalité pour la justifier.

• Pour l'équation $2x\arctan(x) = 1$, citez la continuité, la stricte monotonie et les limites. Une seule de ces hypothèses ne suffit pas.

• Une variable peut avoir une médiane sans avoir d'espérance.`
      },
      {
        titre: 'Partie II : une matrice qui dépend d’un paramètre', points: 6, duree: '35 min', chapitres: ['veto-08', 'veto-09', 'veto-03'],
        enonce: r`Pour tout réel $a$, on pose
$$T_a = \begin{pmatrix} 2 & a & 1 \\ 0 & 2 & 1 \\ 0 & 0 & 1 \end{pmatrix}.$$
On note $I$ la matrice identité d'ordre $3$.

**5. a)** Justifier que $T_a$ est inversible pour tout réel $a$. Calculer l'inverse de $T_0$.

**b)** Donner les valeurs propres de $T_a$.

**6. a)** Déterminer, selon la valeur de $a$, le rang de $T_a - 2I$ et la dimension du sous-espace propre associé à la valeur propre $2$.

**b)** Déterminer une base du sous-espace propre associé à la valeur propre $1$.

**c)** Pour quelles valeurs de $a$ la matrice $T_a$ est-elle diagonalisable ?

**7.** Dans cette question, $a = 0$. Donner une matrice $P$ inversible et une matrice $D$ diagonale telles que $T_0 = PDP^{-1}$. Calculer $P^{-1}$, puis $T_0^n$ pour tout $n \in \mathbb{N}$.

**8.** Dans cette question, $a = 1$. On considère trois suites réelles $(x_n)$, $(y_n)$ et $(z_n)$ telles que, pour tout $n \in \mathbb{N}$,
$$\begin{cases} x_{n+1} = 2x_n + y_n + z_n \\ y_{n+1} = 2y_n + z_n \\ z_{n+1} = z_n \end{cases}$$

**a)** Exprimer $z_n$, puis $y_n$, en fonction de $n$, $y_0$ et $z_0$.

**b)** On pose $w_n = \dfrac{x_n}{2^n}$. Démontrer que $(w_n)$ est une suite arithmétique, dont on précisera la raison. En déduire $x_n$ en fonction de $n$, $x_0$, $y_0$ et $z_0$.

**c)** En déduire la matrice $T_1^n$ pour tout $n \in \mathbb{N}$.`,
        corrige: r`**5. a)** $T_a$ est triangulaire et ses coefficients diagonaux $2$, $2$ et $1$ ne sont pas nuls : elle est inversible.

Pour $a = 0$, on résout $T_0X = Y$ avec $X = (x, y, z)$ et $Y = (s, t, u)$ : $z = u$, puis $y = \dfrac{t - u}{2}$ et $x = \dfrac{s - u}{2}$. Donc
$$T_0^{-1} = \begin{pmatrix} \frac12 & 0 & -\frac12 \\ 0 & \frac12 & -\frac12 \\ 0 & 0 & 1 \end{pmatrix}.$$

**b)** Une matrice triangulaire a pour valeurs propres ses coefficients diagonaux : $1$ et $2$.

**6. a)** $T_a - 2I = \begin{pmatrix} 0 & a & 1 \\ 0 & 0 & 1 \\ 0 & 0 & -1 \end{pmatrix}$.

• Si $a \neq 0$, les deuxième et troisième colonnes ne sont pas colinéaires : le rang est $2$ et le sous-espace propre est de dimension $3 - 2 = 1$.
• Si $a = 0$, seule la troisième colonne n'est pas nulle : le rang est $1$ et le sous-espace propre est de dimension $3 - 1 = 2$.

**b)** On résout $(T_a - I)X = 0$ :
$$\begin{gathered} \begin{cases} x + ay + z = 0 \\ y + z = 0 \end{cases} \\[6pt] \iff \begin{cases} y = -z \\ x = (a - 1)z. \end{cases} \end{gathered}$$
Une base du sous-espace propre associé à $1$ est formée du vecteur $(a - 1, -1, 1)$. Sa dimension est $1$.

**c)** $T_a$ est diagonalisable si et seulement si la somme des dimensions de ses sous-espaces propres est $3$. Cette somme est $1 + 1 = 2$ si $a \neq 0$, et $2 + 1 = 3$ si $a = 0$. Donc $T_a$ est diagonalisable **si et seulement si** $a = 0$.

**7.** Pour $a = 0$, le sous-espace propre associé à $2$ a pour équation $z = 0$ : une base est $\bigl((1, 0, 0), (0, 1, 0)\bigr)$. Pour la valeur propre $1$, on prend $(-1, -1, 1)$. Donc
$$\begin{gathered} P = \begin{pmatrix} 1 & 0 & -1 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{pmatrix} \\[6pt] D = \begin{pmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 1 \end{pmatrix}. \end{gathered}$$
Le système $PX = Y$ donne $z = u$, $y = t + u$ et $x = s + u$, d'où
$$P^{-1} = \begin{pmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix}.$$
Par récurrence immédiate, $T_0^n = PD^nP^{-1}$. On effectue les produits :
$$\begin{aligned} T_0^n &= \begin{pmatrix} 2^n & 0 & -1 \\ 0 & 2^n & -1 \\ 0 & 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix} \\[6pt] &= \begin{pmatrix} 2^n & 0 & 2^n - 1 \\ 0 & 2^n & 2^n - 1 \\ 0 & 0 & 1 \end{pmatrix}. \end{aligned}$$
Contrôle : $n = 0$ donne $I$, et $n = 1$ donne $T_0$.

**8. a)** $(z_n)$ est constante : $z_n = z_0$. Donc $y_{n+1} = 2y_n + z_0$ : la suite est arithmético-géométrique. Le réel $\ell$ tel que $\ell = 2\ell + z_0$ est $\ell = -z_0$. La suite $(y_n + z_0)$ est géométrique de raison $2$ :
$$y_n = 2^n(y_0 + z_0) - z_0.$$

**b)** On remplace : $x_{n+1} = 2x_n + y_n + z_n = 2x_n + 2^n(y_0 + z_0)$. En divisant par $2^{n+1}$,
$$w_{n+1} = w_n + \frac{y_0 + z_0}{2}.$$
$(w_n)$ est arithmétique de raison $\dfrac{y_0 + z_0}{2}$ et de premier terme $w_0 = x_0$. Donc
$$x_n = 2^nw_n = 2^nx_0 + n2^{n-1}(y_0 + z_0).$$

**c)** Soit $X_n$ la colonne de coordonnées $x_n$, $y_n$, $z_n$. Alors $X_{n+1} = T_1X_n$, donc $X_n = T_1^nX_0$ quel que soit $X_0$. On lit les coefficients de $x_0$, $y_0$ et $z_0$ dans les expressions précédentes :
$$T_1^n = \begin{pmatrix} 2^n & n2^{n-1} & n2^{n-1} \\ 0 & 2^n & 2^n - 1 \\ 0 & 0 & 1 \end{pmatrix}.$$
Contrôle : $n = 1$ donne bien $T_1$. On voit qu'on peut calculer les puissances d'une matrice **non** diagonalisable.`,
        bareme: [
          'Question 5 : 1,5 point, dont 1 pour l’inverse',
          'Question 6 : 2 points, dont 1 pour a) et 0,5 pour l’équivalence de c)',
          'Question 7 : 1 point',
          'Question 8 : 1,5 point, soit 0,5 par sous-question'
        ],
        conseils: r`• « Si et seulement si » : traitez les deux cas, $a = 0$ et $a \neq 0$. Un seul sens ne suffit pas.

• Contrôlez toujours une formule de $T^n$ avec $n = 0$ et $n = 1$ : c'est rapide et cela détecte beaucoup d'erreurs.

• Le théorème spectral ne s'applique pas ici : $T_a$ n'est pas symétrique.`
      },
      {
        titre: 'Partie III : deux lois géométriques', points: 6.5, duree: '35 min', chapitres: ['veto-11', 'veto-03'],
        enonce: r`Soit $p \in {]0 ; 1[}$ et $q = 1 - p$. Deux biologistes cherchent, chacun de son côté, à observer un oiseau rare. Chaque jour, chacun l'observe avec la probabilité $p$, indépendamment de l'autre et des autres jours.

On note $X$ et $Y$ les numéros des jours où ils réussissent pour la première fois. Les variables $X$ et $Y$ sont donc indépendantes, de loi géométrique de paramètre $p$. On pose
$$\begin{gathered} I = \min(X, Y) \\[6pt] S = \max(X, Y) \\[6pt] D = S - I = |X - Y|. \end{gathered}$$

**9. a)** Calculer $P(X > k)$ pour tout $k \in \mathbb{N}$.

**b)** En déduire $P(I > k)$, puis démontrer que $I$ suit une loi géométrique de paramètre $1 - q^2$.

**c)** Donner $E(I)$ et $V(I)$ en fonction de $q$.

**10.** Que vaut $I + S$ ? En déduire que $E(S) = \dfrac{1 + 2q}{1 - q^2}$.

**11. a)** Soit $i \in \mathbb{N}^*$. Démontrer que
$$\begin{gathered} P(I = i, D = 0) = p^2q^{2(i-1)} \\[6pt] \text{et, si } d \in \mathbb{N}^*, \\[2pt] P(I = i, D = d) = 2p^2q^{2(i-1) + d}. \end{gathered}$$

**b)** En déduire la loi de $D$. Vérifier que la somme des probabilités obtenues vaut $1$.

**c)** Démontrer que $I$ et $D$ sont indépendantes.

**12.** Calculer $\text{Cov}(I, S)$. Les variables $I$ et $S$ sont-elles indépendantes ?

**13.** Soit $n$ un entier, $n \ge 2$. Calculer $P(X + Y = n)$, puis déterminer la loi de $X$ sachant $(X + Y = n)$. Interpréter.`,
        corrige: r`**9. a)** $(X > k)$ signifie que les $k$ premiers jours sont des échecs. Ces jours sont indépendants, donc $P(X > k) = q^k$. C'est vrai aussi pour $k = 0$.

**b)** $(I > k) = (X > k) \cap (Y > k)$. Par indépendance de $X$ et $Y$, $P(I > k) = q^k \times q^k = (q^2)^k$.

$I$ est à valeurs dans $\mathbb{N}^*$ et, pour $k \ge 1$, $(I > k - 1)$ est la réunion des événements incompatibles $(I = k)$ et $(I > k)$. Donc
$$\begin{aligned} P(I = k) &= (q^2)^{k-1} - (q^2)^k \\[6pt] &= (q^2)^{k-1}(1 - q^2). \end{aligned}$$
C'est la loi géométrique de paramètre $1 - q^2$.

**c)** Une loi géométrique de paramètre $r$ a pour espérance $\dfrac1r$ et pour variance $\dfrac{1 - r}{r^2}$. Avec $r = 1 - q^2$ :
$$E(I) = \frac{1}{1 - q^2} \qquad V(I) = \frac{q^2}{(1 - q^2)^2}.$$

**10.** Le minimum et le maximum de deux nombres ont la même somme que ces deux nombres : $I + S = X + Y$. Par linéarité, $E(S) = E(X) + E(Y) - E(I) = \dfrac2p - \dfrac{1}{1 - q^2}$. Or $1 - q^2 = (1 - q)(1 + q) = p(1 + q)$, donc $\dfrac2p = \dfrac{2(1 + q)}{1 - q^2}$ et
$$E(S) = \frac{2(1 + q) - 1}{1 - q^2} = \frac{1 + 2q}{1 - q^2}.$$

**11. a)** $(I = i, D = 0) = (X = i) \cap (Y = i)$. Par indépendance, sa probabilité est $(pq^{i-1})^2 = p^2q^{2(i-1)}$.

Si $d \ge 1$, $(I = i, D = d)$ est la réunion des événements **incompatibles** $(X = i, Y = i + d)$ et $(X = i + d, Y = i)$. Chacun a pour probabilité $pq^{i-1} \times pq^{i+d-1} = p^2q^{2(i-1)+d}$. La somme est $2p^2q^{2(i-1)+d}$.

**b)** Les événements $(I = i)$, $i \in \mathbb{N}^*$, forment un système complet. D'après la formule des probabilités totales, et avec la série géométrique de raison $q^2 \in {]0 ; 1[}$,
$$\begin{aligned} P(D = 0) &= \sum_{i=1}^{+\infty}p^2q^{2(i-1)} \\[6pt] &= \frac{p^2}{1 - q^2} \\[6pt] &= \frac{p}{1 + q} \end{aligned}$$
et, pour $d \ge 1$, $P(D = d) = \dfrac{2p^2q^d}{1 - q^2} = \dfrac{2pq^d}{1 + q}$.

Vérification : $\displaystyle\sum_{d=1}^{+\infty}\frac{2pq^d}{1 + q} = \frac{2p}{1 + q} \times \frac{q}{1 - q} = \frac{2q}{1 + q}$. En ajoutant $P(D = 0)$, on trouve $\dfrac{p + 2q}{1 + q} = \dfrac{1 + q}{1 + q} = 1$, car $p + q = 1$.

**c)** Soit $i \in \mathbb{N}^*$. On utilise $1 - q^2 = p(1 + q)$.

• Pour $d = 0$ : $P(I = i)P(D = 0) = q^{2(i-1)}p(1 + q) \times \dfrac{p}{1 + q} = p^2q^{2(i-1)}$.
• Pour $d \ge 1$ : $P(I = i)P(D = d) = q^{2(i-1)}p(1 + q) \times \dfrac{2pq^d}{1 + q} = 2p^2q^{2(i-1)+d}$.

Dans tous les cas, $P(I = i, D = d) = P(I = i)P(D = d)$ : $I$ et $D$ sont **indépendantes**.

**12.** $S = I + D$. Ces variables ont une variance, car $0 \le I \le S \le X + Y$ et $0 \le D \le X + Y$, où $X$ et $Y$ en ont une. Par linéarité de la covariance à droite, $\text{Cov}(I, S) = V(I) + \text{Cov}(I, D)$. Comme $I$ et $D$ sont indépendantes, $\text{Cov}(I, D) = 0$, donc
$$\text{Cov}(I, S) = V(I) = \frac{q^2}{(1 - q^2)^2}.$$
Cette covariance n'est pas nulle : $I$ et $S$ ne sont pas indépendantes. C'était prévisible, puisque $S \ge I$.

**13.** $(X + Y = n)$ est la réunion des événements incompatibles $(X = k, Y = n - k)$, pour $k$ de $1$ à $n - 1$. Chacun a pour probabilité $pq^{k-1} \times pq^{n-k-1} = p^2q^{n-2}$, qui ne dépend pas de $k$. Donc
$$P(X + Y = n) = (n - 1)p^2q^{n-2}.$$
Cette probabilité n'est pas nulle. Pour $k \in \{1, \dots, n - 1\}$,
$$\begin{aligned} P_{(X + Y = n)}(X = k) &= \frac{p^2q^{n-2}}{(n - 1)p^2q^{n-2}} \\[6pt] &= \frac{1}{n - 1}. \end{aligned}$$
Sachant $(X + Y = n)$, $X$ suit la loi **uniforme** sur $\{1, \dots, n - 1\}$. Connaître la somme des deux jours ne donne aucune indication sur la façon dont elle se partage, et la valeur de $p$ n'intervient plus.`,
        bareme: [
          'Question 9 : 1,5 point, soit 0,5 par sous-question',
          'Question 10 : 1 point, dont 0,5 pour la relation entre I, S, X et Y',
          'Question 11 : 2 points, dont 1 pour b)',
          'Question 12 : 1 point, dont 0,5 pour la conclusion',
          'Question 13 : 1 point, dont 0,5 pour la loi conditionnelle et son interprétation'
        ],
        conseils: r`• Ne confondez pas **incompatibles** (on additionne) et **indépendants** (on multiplie). La question 11. a) utilise les deux.

• Pour trouver la loi d'un minimum, passez par $P(I > k)$ : c'est bien plus simple que de calculer directement $P(I = k)$.

• Une loi se donne avec l'ensemble des valeurs prises, puis leurs probabilités.`
      }
    ]
  });

  // =========================================================================================================== modélisation 1
  window.MATHS_SUJETS.push({
    id: 'veto-modelisation-1',
    level: 'veto', concours: CONCOURS, epreuve: MMI,
    titre: 'Sujet 3 : une maladie contagieuse dans un élevage',
    duree: '3 h', points: 20, calculatrice: false,
    titreTag: 'Agro-véto BCPST : sujet corrigé de modélisation, épidémie',
    description: 'Sujet corrigé de modélisation et informatique, agro-véto BCPST, 3 h : épidémie dans un élevage, matrice de transition, dépistage, Python.',
    intro: r`Un problème au format de l'épreuve « Modélisation mathématique et informatique » : trois modèles d'une même maladie, l'un pour le troupeau, l'autre pour un animal, le dernier pour le dépistage. On y fait de l'analyse, de l'algèbre linéaire, des probabilités et du Python.`,
    chapitres: ['veto-06', 'veto-07', 'veto-04', 'veto-08', 'veto-09', 'veto-11', 'veto-12'],
    parties: [
      {
        titre: 'Partie A : l’épidémie à l’échelle du troupeau', points: 7.5, duree: '1 h 05', chapitres: ['veto-06', 'veto-07', 'veto-04'],
        enonce: r`*On étudie une maladie contagieuse, non mortelle, dans un grand élevage. Les parties A, B et C sont indépendantes. Toutes les données numériques sont fictives.*

*On peut admettre le résultat d'une question pour traiter la suite, à condition de l'indiquer. Quelques commandes Python sont rappelées à la fin du sujet. Les importations nécessaires sont supposées faites.*

À l'instant $t$ (en jours), on note $s(t)$, $i(t)$ et $r(t)$ les proportions d'animaux **sains** (jamais atteints), **malades** (et contagieux) et **rétablis**. Les rétablis sont immunisés. On adopte le modèle suivant, où $\beta$ et $\gamma$ sont deux constantes strictement positives :
$$\begin{cases} s'(t) = -\beta\,s(t)\,i(t) \\ i'(t) = \beta\,s(t)\,i(t) - \gamma\,i(t) \\ r'(t) = \gamma\,i(t) \end{cases}$$
On admet que, pour des conditions initiales $s(0) = s_0 > 0$, $i(0) = i_0 > 0$ et $r(0) = r_0 \ge 0$ de somme $1$, ce système a une unique solution sur $[0 ; +\infty[$, et que $s$ et $i$ y sont strictement positives.

On pose $R_0 = \dfrac{\beta}{\gamma}$, à ne pas confondre avec $r_0 = r(0)$.

**1. a)** Vérifier que $s + i + r$ est constante. Pourquoi est-ce conforme à la situation ?

**b)** Expliquer pourquoi la vitesse d'apparition de nouveaux malades est prise proportionnelle au produit $s(t)i(t)$.

**2. a)** Démontrer que $s$ est décroissante et qu'elle a une limite en $+\infty$.

**b)** Vérifier que $i'(t) = \gamma\,i(t)\bigl(R_0s(t) - 1\bigr)$. En déduire que, si $R_0s_0 \le 1$, le nombre de malades ne fait que diminuer.

**c)** Avant l'arrivée du premier malade, on vaccine une proportion $v$ du troupeau. Le vaccin est totalement efficace : les animaux vaccinés sont immunisés, et on les compte avec les rétablis. On a alors $s_0 \approx 1 - v$. Quelle proportion minimale faut-il vacciner pour éviter une épidémie, c'est-à-dire pour que le nombre de malades n'augmente jamais ? Application : $R_0 = 4$.

**3.** On considère la fonction de deux variables $V(x, y) = x + y - \dfrac{1}{R_0}\ln(x)$, pour $x > 0$ et $y \in \mathbb{R}$.

**a)** Calculer les dérivées partielles de $V$ en un point $(x, y)$.

**b)** En déduire que la fonction $t \mapsto V\bigl(s(t), i(t)\bigr)$ est constante sur $[0 ; +\infty[$.

**c)** On suppose $R_0 > 1$. Au début, un très petit nombre d'animaux est malade et aucun n'est immunisé : on néglige $i_0$ et on prend $s_0 = 1$ dans le calcul de $V$. On admet que $i$ atteint son maximum $i_{\max}$ en un instant $t^* > 0$. Déterminer $s(t^*)$, puis démontrer que
$$i_{\max} = 1 - \frac{1 + \ln(R_0)}{R_0}.$$

**4.** Pour $x \ge 1$, on pose $\varphi(x) = 1 - \dfrac{1 + \ln(x)}{x}$.

**a)** Étudier les variations de $\varphi$ sur $[1 ; +\infty[$ et sa limite en $+\infty$. Interpréter.

**b)** Démontrer que $\varphi(1 + h) \sim \dfrac{h^2}{2}$ quand $h \to 0$ par valeurs positives.

**c)** Calculer une valeur approchée de $i_{\max}$ pour $R_0 = 2$, avec $\ln 2 \approx 0{,}69$, puis pour $R_0 = 1{,}1$ à l'aide de b). Quel est l'intérêt d'une mesure sanitaire qui fait baisser $R_0$ sans le ramener au-dessous de $1$ ?

**5.** On veut calculer des valeurs approchées de $s$ et de $i$. On rappelle que la méthode d'Euler de pas $h$ remplace $s(t + h)$ par $s(t) + hs'(t)$, et de même pour $i$.

**a)** Compléter la fonction suivante. Elle renvoie les listes des valeurs approchées de $s$ et de $i$ aux instants $0, h, 2h, \dots, nh$. On suppose $r_0 = 0$.
` + aCompleter(P_EULER) + r`**b)** Pourquoi calcule-t-on « ds » et « di » avant de modifier « s » et « i » ?

**c)** Écrire une fonction « pic(I, h) » qui prend en argument la liste $I$ des valeurs approchées de $i$ et le pas $h$, et qui renvoie l'instant et la valeur du plus grand élément de $I$. On n'utilisera pas la fonction « max ».

**d)** La figure ci-dessous est obtenue pour $\beta = 0{,}5$ et $\gamma = 0{,}25$, avec $i_0 = 0{,}001$ et un pas $h$ très petit. Lire la date et la hauteur du pic. Le résultat est-il compatible avec la question 4 ?
` + figureEpidemie(),
        corrige: r`**1. a)** On additionne les trois équations : $(s + i + r)' = 0$ sur l'intervalle $[0 ; +\infty[$. Donc $s + i + r$ est constante, égale à $s_0 + i_0 + r_0 = 1$. C'est conforme : chaque animal est dans une catégorie et une seule, et il n'y a dans le modèle ni naissance, ni mort, ni arrivée, ni départ.

**b)** Une contamination demande un contact entre un animal sain et un animal malade. Si les animaux se mélangent bien, le nombre de tels contacts est proportionnel au nombre de sains et au nombre de malades, donc à leur produit. La constante $\beta$ tient compte de la fréquence des contacts et du risque de contamination à chaque contact.

**2. a)** $\beta$, $s(t)$ et $i(t)$ sont strictement positifs, donc $s'(t) < 0$ : $s$ est strictement décroissante. Elle est minorée par $0$. D'après le théorème de la limite monotone, elle a une limite finie en $+\infty$.

**b)** On factorise : $i'(t) = \gamma i(t)\left(\dfrac{\beta}{\gamma}s(t) - 1\right) = \gamma i(t)\bigl(R_0s(t) - 1\bigr)$.

Si $R_0s_0 \le 1$, alors pour $t > 0$, $s(t) < s_0$ donne $R_0s(t) - 1 < R_0s_0 - 1 \le 0$. Comme $\gamma i(t) > 0$, on a $i'(t) < 0$ : $i$ est décroissante, il n'y a pas d'épidémie.

**c)** D'après b), il suffit que $R_0(1 - v) \le 1$, c'est-à-dire
$$v \ge 1 - \frac{1}{R_0}.$$
Si au contraire $R_0(1 - v) > 1$, alors $i'(0) > 0$ et le nombre de malades augmente au début : la condition est nécessaire. Pour $R_0 = 4$, il faut vacciner au moins $75\,\%$ du troupeau. Vacciner tous les animaux n'est pas nécessaire.

**3. a)** $\dfrac{\partial V}{\partial x}(x, y) = 1 - \dfrac{1}{R_0x}$ et $\dfrac{\partial V}{\partial y}(x, y) = 1$.

**b)** Les fonctions $s$ et $i$ sont dérivables et $V$ est de classe $\mathcal{C}^1$. D'après la formule de dérivation d'une fonction composée, la dérivée de $t \mapsto V(s(t), i(t))$ est
$$\begin{aligned} &\left(1 - \frac{1}{R_0s}\right)s' + i' \\[6pt] &\quad = \left(1 - \frac{\gamma}{\beta s}\right)(-\beta si) + \beta si - \gamma i. \end{aligned}$$
On développe : $-\beta si + \gamma i + \beta si - \gamma i = 0$. La fonction est donc constante sur l'intervalle $[0 ; +\infty[$.

**c)** En $t^* > 0$, $i$ a un maximum à l'intérieur de l'intervalle : $i'(t^*) = 0$. Comme $\gamma i(t^*) \neq 0$, la question 2. b) donne $s(t^*) = \dfrac{1}{R_0}$.

Au début, $V \approx V(1, 0) = 1$. En $t^*$, avec $\ln\left(\dfrac{1}{R_0}\right) = -\ln(R_0)$,
$$V(s(t^*), i(t^*)) = \frac{1}{R_0} + i_{\max} + \frac{\ln R_0}{R_0}.$$
Ces deux valeurs sont égales d'après b). Donc $i_{\max} = 1 - \dfrac{1 + \ln(R_0)}{R_0}$.

**4. a)** $\varphi$ est dérivable et
$$\begin{aligned} \varphi'(x) &= -\frac{\frac1x \times x - (1 + \ln x)}{x^2} \\[6pt] &= \frac{\ln(x)}{x^2} \ge 0, \end{aligned}$$
avec égalité seulement en $1$. Donc $\varphi$ est strictement croissante sur $[1 ; +\infty[$, de $\varphi(1) = 0$ à sa limite $1$, car $\dfrac{\ln x}{x} \to 0$ par croissances comparées. Plus la maladie est contagieuse, plus le pic est haut. Si elle l'est énormément, presque tout le troupeau est malade en même temps.

**b)** On écrit $\varphi(1 + h) = \dfrac{h - \ln(1 + h)}{1 + h}$. Or $\ln(1 + h) = h - \dfrac{h^2}{2} + o(h^2)$, donc le numérateur est équivalent à $\dfrac{h^2}{2}$. Le dénominateur tend vers $1$. Donc $\varphi(1 + h) \sim \dfrac{h^2}{2}$.

**c)** Pour $R_0 = 2$ : $i_{\max} = 1 - \dfrac{1 + \ln 2}{2} = \dfrac{1 - \ln 2}{2} \approx \dfrac{0{,}31}{2} \approx 0{,}155$. Environ $15\,\%$ du troupeau est malade en même temps.

Pour $R_0 = 1{,}1$, on prend $h = 0{,}1$ : $i_{\max} \approx \dfrac{0{,}01}{2} = 0{,}005$, soit $0{,}5\,\%$.

Baisser $R_0$ de $2$ à $1{,}1$ ne supprime pas l'épidémie, mais divise le pic par trente environ. La charge de soins un jour donné devient supportable : c'est utile même si $R_0$ reste supérieur à $1$.

**5. a)** On traduit les équations du modèle, puis la formule d'Euler :
` + complet(P_EULER) + r`**b)** Les deux dérivées doivent être calculées avec les valeurs de $s$ et de $i$ **au même instant**. Si l'on modifiait « s » d'abord, « di » utiliserait la nouvelle valeur de « s » avec l'ancienne valeur de « i ».

**c)** On garde le rang du plus grand élément rencontré. L'élément de rang $k$ correspond à l'instant $kh$ :
` + py(P_PIC) + r`**d)** On lit un pic vers le jour $27$, à une hauteur d'environ $0{,}15$. Ici $R_0 = \dfrac{0{,}5}{0{,}25} = 2$ : la question 4. c) prévoyait $0{,}155$ environ. Le résultat est compatible, aux erreurs de lecture près. On vérifie aussi que la courbe des sains passe par $s = \dfrac{1}{R_0} = 0{,}5$ à la date du pic, comme prévu en 3. c).`,
        bareme: [
          'Question 1 : 1 point, soit 0,5 par sous-question',
          'Question 2 : 1,5 point, soit 0,5 par sous-question',
          'Question 3 : 2 points, dont 0,5 pour a), 0,5 pour b) et 1 pour c)',
          'Question 4 : 1,5 point, soit 0,5 par sous-question',
          'Question 5 : 1,5 point, dont 0,5 pour a), 0,5 pour b) et d), 0,5 pour c)'
        ],
        conseils: r`• Les questions d'interprétation attendent une phrase sur les **animaux**, pas une traduction de la formule.

• Une fonction décroissante n'a de limite finie que si elle est minorée : citez le minorant.

• On lit parfois « $\ln(1+h) \sim h$, donc le numérateur est équivalent à $0$ ». Rien n'est équivalent à $0$ ici : il faut aller à l'ordre $2$.`
      },
      {
        titre: 'Partie B : l’histoire d’un animal, semaine après semaine', points: 7, duree: '1 h', chapitres: ['veto-08', 'veto-09', 'veto-11'],
        enonce: r`L'immunité est maintenant supposée temporaire, et l'on suit un seul animal. Chaque semaine, il est dans l'un des trois états $S$ (sain), $M$ (malade) ou $R$ (rétabli et immunisé). Le passage d'une semaine à la suivante suit le graphe ci-dessous. Il ne dépend que de l'état présent, pas du passé.
` + figureEtats() + r`Pour $n \in \mathbb{N}$, on note $s_n$, $m_n$ et $r_n$ les probabilités que l'animal soit dans les états $S$, $M$ et $R$ la semaine $n$, et $U_n = \begin{pmatrix} s_n \\ m_n \\ r_n \end{pmatrix}$. La semaine $0$, l'animal est sain : $U_0 = \begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix}$.

**6. a)** À l'aide de la formule des probabilités totales, démontrer que $U_{n+1} = AU_n$ avec
$$A = \begin{pmatrix} 0{,}9 & 0 & 0{,}2 \\ 0{,}1 & 0{,}4 & 0 \\ 0 & 0{,}6 & 0{,}8 \end{pmatrix}.$$

**b)** Calculer $U_1$ et $U_2$.

**7.** On pose $V_1 = \begin{pmatrix} 6 \\ 1 \\ 3 \end{pmatrix}$, $V_2 = \begin{pmatrix} 2 \\ 1 \\ -3 \end{pmatrix}$ et $V_3 = \begin{pmatrix} 1 \\ 1 \\ -2 \end{pmatrix}$.

**a)** Vérifier que $V_1$, $V_2$ et $V_3$ sont des vecteurs propres de $A$, et donner les valeurs propres associées. La matrice $A$ est-elle diagonalisable ?

**b)** Vérifier que $U_0 = \dfrac{1}{10}V_1 + \dfrac12V_2 - \dfrac35V_3$. En déduire que, pour tout $n \in \mathbb{N}$,
$$m_n = 0{,}1 + 0{,}5 \times 0{,}6^n - 0{,}6 \times 0{,}5^n,$$
et donner des expressions analogues de $s_n$ et $r_n$.

**c)** Déterminer la limite de $U_n$ quand $n \to +\infty$. Interpréter pour un grand troupeau.

**d)** Démontrer que cette limite serait la même quel que soit l'état de l'animal la semaine $0$.

**8.** Démontrer que $m_{n+1} \ge m_n$ si et seulement si $\left(\dfrac65\right)^n \le \dfrac32$. En déduire la semaine où l'animal a le plus de risque d'être malade, et la valeur de ce risque.

**9.** L'animal vient de tomber malade. On note $D$ le nombre de semaines qu'il passe dans l'état $M$ avant de guérir.

**a)** Donner la loi de $D$, son espérance et la probabilité que la maladie dure plus de $3$ semaines.

**b)** Cette loi est-elle réaliste pour la durée d'une maladie ? Donner un argument.

**10. a)** Compléter la fonction suivante. Elle prend en argument l'état d'un animal, une chaîne de caractères "S", "M" ou "R", et simule son état la semaine suivante.
` + aCompleter(P_SUIVANT) + r`**b)** Que simule et que renvoie la fonction « mystere » ci-dessous ? Quelle valeur attend-on pour un grand entier n ?
` + py(P_MYSTERE1),
        corrige: r`**6. a)** Les événements « l'animal est dans l'état $S$ », « $M$ » et « $R$ » la semaine $n$ forment un système complet d'événements. La formule des probabilités totales donne, avec les probabilités du graphe :
$$\begin{cases} s_{n+1} = 0{,}9s_n + 0 \times m_n + 0{,}2r_n \\ m_{n+1} = 0{,}1s_n + 0{,}4m_n + 0 \times r_n \\ r_{n+1} = 0 \times s_n + 0{,}6m_n + 0{,}8r_n \end{cases}$$
C'est l'égalité $U_{n+1} = AU_n$. Chaque colonne de $A$ a pour somme $1$.

**b)** $U_1 = AU_0 = \begin{pmatrix} 0{,}9 \\ 0{,}1 \\ 0 \end{pmatrix}$ et $U_2 = AU_1 = \begin{pmatrix} 0{,}81 \\ 0{,}13 \\ 0{,}06 \end{pmatrix}$. La somme vaut $1$ dans les deux cas.

**7. a)** On calcule :
$$\begin{gathered} AV_1 = \begin{pmatrix} 5{,}4 + 0{,}6 \\ 0{,}6 + 0{,}4 \\ 0{,}6 + 2{,}4 \end{pmatrix} = V_1 \\[6pt] AV_2 = \begin{pmatrix} 1{,}8 - 0{,}6 \\ 0{,}2 + 0{,}4 \\ 0{,}6 - 2{,}4 \end{pmatrix} = 0{,}6V_2 \end{gathered}$$
$$AV_3 = \begin{pmatrix} 0{,}9 - 0{,}4 \\ 0{,}1 + 0{,}4 \\ 0{,}6 - 1{,}6 \end{pmatrix} = 0{,}5V_3$$
Ces vecteurs ne sont pas nuls : ils sont propres, pour les valeurs propres $1$, $0{,}6$ et $0{,}5$. La matrice $A$, d'ordre $3$, a trois valeurs propres distinctes : elle est diagonalisable.

**b)** On vérifie coordonnée par coordonnée : $0{,}6 + 1 - 0{,}6 = 1$, puis $0{,}1 + 0{,}5 - 0{,}6 = 0$, puis $0{,}3 - 1{,}5 + 1{,}2 = 0$.

Par récurrence, $U_n = A^nU_0$. Comme $A^nV_1 = V_1$, $A^nV_2 = 0{,}6^nV_2$ et $A^nV_3 = 0{,}5^nV_3$,
$$U_n = \frac{1}{10}V_1 + \frac{0{,}6^n}{2}V_2 - \frac{3 \times 0{,}5^n}{5}V_3.$$
On lit les trois coordonnées :
$$\begin{aligned} s_n &= 0{,}6 + 0{,}6^n - 0{,}6 \times 0{,}5^n \\ m_n &= 0{,}1 + 0{,}5 \times 0{,}6^n - 0{,}6 \times 0{,}5^n \\ r_n &= 0{,}3 - 1{,}5 \times 0{,}6^n + 1{,}2 \times 0{,}5^n \end{aligned}$$
Contrôle : pour $n = 2$, $m_2 = 0{,}1 + 0{,}18 - 0{,}15 = 0{,}13$, comme en 6. b).

**c)** $0{,}6$ et $0{,}5$ sont dans $]-1 ; 1[$, donc $0{,}6^n \to 0$ et $0{,}5^n \to 0$. Ainsi $U_n \to \begin{pmatrix} 0{,}6 \\ 0{,}1 \\ 0{,}3 \end{pmatrix}$.

Dans un grand troupeau dont les animaux suivent tous ce modèle, on compte à long terme environ $60\,\%$ de sains, $10\,\%$ de malades et $30\,\%$ d'immunisés. La maladie ne disparaît pas : elle est installée. Chaque animal, lui, continue à changer d'état.

**d)** $V_1$, $V_2$, $V_3$ sont associés à des valeurs propres distinctes : ils forment une base de $\mathcal{M}_{3, 1}(\mathbb{R})$. Quel que soit $U_0$, il existe donc des réels $a$, $b$, $c$ tels que $U_0 = aV_1 + bV_2 + cV_3$, et $U_n = aV_1 + b \times 0{,}6^nV_2 + c \times 0{,}5^nV_3 \to aV_1$.

La somme des coordonnées de $U_0$ vaut $1$. Celle de $V_1$ vaut $10$, celles de $V_2$ et de $V_3$ valent $0$. Donc $10a = 1$ et $a = \dfrac{1}{10}$ : la limite ne dépend pas de $U_0$.

**8.** On calcule la différence, avec $0{,}6^{n+1} - 0{,}6^n = -0{,}4 \times 0{,}6^n$ et $0{,}5^{n+1} - 0{,}5^n = -0{,}5 \times 0{,}5^n$ :
$$\begin{aligned} m_{n+1} - m_n &= -0{,}5 \times 0{,}4 \times 0{,}6^n \\ &\quad + 0{,}6 \times 0{,}5 \times 0{,}5^n \\ &= -0{,}2 \times 0{,}6^n \\ &\quad + 0{,}3 \times 0{,}5^n. \end{aligned}$$
En divisant par $0{,}2 \times 0{,}5^n > 0$, on obtient
$$\begin{aligned} &m_{n+1} \ge m_n \\[6pt] &\iff \left(\frac{0{,}6}{0{,}5}\right)^n \le \frac{0{,}3}{0{,}2} \\[6pt] &\iff \left(\frac65\right)^n \le \frac32. \end{aligned}$$
La suite $\left(\dfrac65\right)^n$ est croissante, avec $\left(\dfrac65\right)^2 = 1{,}44 \le 1{,}5$ et $\left(\dfrac65\right)^3 = 1{,}728 > 1{,}5$. Donc $(m_n)$ augmente jusqu'à $n = 3$, puis diminue. Le risque est maximal la semaine $3$ :
$$\begin{aligned} m_3 &= 0{,}1 + 0{,}5 \times 0{,}216 \\ &\quad - 0{,}6 \times 0{,}125 \\ &= 0{,}1 + 0{,}108 - 0{,}075 \\ &= 0{,}133. \end{aligned}$$

**9. a)** Chaque semaine, l'animal malade guérit avec la probabilité $0{,}6$, indépendamment du passé. $D$ est le rang de la première guérison : $D$ suit la loi géométrique de paramètre $0{,}6$. Donc $E(D) = \dfrac{1}{0{,}6} = \dfrac53$ de semaine, soit environ $12$ jours.

$P(D > 3)$ est la probabilité de trois échecs : $0{,}4^3 = 0{,}064$.

**b)** Une loi géométrique est sans mémoire : un animal malade depuis trois semaines aurait autant de chances de guérir la semaine suivante qu'un animal qui vient de tomber malade. De plus, la durée la plus probable serait toujours d'une semaine. En réalité, la guérison dépend du temps écoulé, avec une durée typique propre à la maladie. Le modèle est commode mais grossier.

**10. a)** On compare un nombre tiré au hasard dans $[0 ; 1[$ à la probabilité de changer d'état. S'il n'y a pas de changement, on renvoie l'état de départ :
` + complet(P_SUIVANT) + r`**b)** La fonction simule l'histoire d'un animal, sain au départ, pendant $n$ semaines. La variable c compte les semaines où il est malade. La fonction renvoie donc la **proportion des $n$ semaines** passées dans l'état $M$.

Pour $n$ grand, on attend une valeur proche de $0{,}1$. En effet, soit $X_k$ la variable qui vaut $1$ si l'animal est malade la semaine $k$, et $0$ sinon : $E(X_k) = m_k$. La fonction renvoie $\dfrac1n(X_1 + \dots + X_n)$. Par linéarité, l'espérance de ce résultat est
$$\begin{aligned} \frac1n\sum_{k=1}^{n}m_k &= 0{,}1 + \frac{0{,}5}{n}\sum_{k=1}^{n}0{,}6^k \\ &\quad - \frac{0{,}6}{n}\sum_{k=1}^{n}0{,}5^k. \end{aligned}$$
Les deux sommes géométriques sont bornées, donc cette espérance tend vers $0{,}1$. On admet que, pour $n$ grand, le résultat s'écarte peu de son espérance. Les $X_k$ ne sont pas indépendantes : la loi faible des grands nombres ne suffit pas pour le démontrer.`,
        bareme: [
          'Question 6 : 1,5 point, dont 1 pour a), système complet cité',
          'Question 7 : 2,5 points, dont 0,5 pour a), 1 pour b), 0,5 pour c) et 0,5 pour d)',
          'Question 8 : 1 point, dont 0,5 pour l’équivalence',
          'Question 9 : 1 point, soit 0,5 par sous-question',
          'Question 10 : 1 point, soit 0,5 par sous-question'
        ],
        conseils: r`• Pour vérifier qu'un vecteur est propre, un simple produit suffit. Ne cherchez pas les valeurs propres par un système.

• Expliquer un programme, c'est dire ce qu'il **simule** et ce qu'il **renvoie**, pas le relire ligne par ligne.

• La comparaison « random() < 0.6 » donne vrai ou faux : vrai avec la probabilité $0{,}6$. Elle ne renvoie pas ce nombre.`
      },
      {
        titre: 'Partie C : dépister la maladie', points: 5.5, duree: '45 min', chapitres: ['veto-11', 'veto-12'],
        enonce: r`La maladie est installée : dans tout l'élevage, chaque animal est malade avec la probabilité $0{,}1$. On suppose que les états des animaux sont indépendants. Dans cette partie, un animal est dit sain s'il n'est pas malade.

**11.** On dispose d'un test rapide. Il est positif avec la probabilité $0{,}9$ si l'animal est malade, et avec la probabilité $0{,}05$ si l'animal ne l'est pas.

**a)** Calculer la probabilité qu'un animal pris au hasard ait un test positif, puis la probabilité qu'il soit malade sachant que son test est positif. Commenter.

**b)** On refait le test sur les animaux positifs. On suppose que, pour un animal dont l'état est connu, les résultats des deux tests sont indépendants. Démontrer que la probabilité d'être malade sachant que les deux tests sont positifs est $\dfrac{36}{37}$.

**12.** Une analyse de laboratoire, plus chère, donne toujours le bon résultat. On peut aussi analyser un mélange de prélèvements : le résultat est positif dès que l'un des animaux est malade, et négatif sinon. Pour faire moins d'analyses, on forme des groupes de $k$ animaux, avec $k \ge 2$, et on analyse le **mélange** de leurs prélèvements. Si le mélange est négatif, les $k$ animaux sont sains et l'on s'arrête. S'il est positif, on refait une analyse pour chacun des $k$ animaux. On note $Z$ le nombre d'analyses faites pour un groupe.

**a)** Donner la loi de $Z$. En déduire que le nombre moyen d'analyses **par animal** est
$$\tau(k) = 1 + \frac1k - 0{,}9^k.$$

**b)** On donne $0{,}9^2 = 0{,}81$, $0{,}9^3 = 0{,}729$, $0{,}9^4 \approx 0{,}656$ et $0{,}9^5 \approx 0{,}590$. Quelle taille de groupe choisir entre $2$ et $5$ ? Quelle économie fait-on alors, par rapport à une analyse pour chaque animal ?

**c)** On examine $400$ animaux en $100$ groupes de $4$. On note $N$ le nombre total d'analyses. On donne $E(N) \approx 238$ et $\sigma(N) \approx 19$. En justifiant l'approximation utilisée, estimer $P(N > 270)$. On donne $\Phi(1{,}7) \approx 0{,}955$, où $\Phi$ est la fonction de répartition de la loi normale centrée réduite.

**13.** Compléter la fonction suivante. Elle simule l'examen de g groupes de k animaux, chacun étant malade avec la probabilité p, et renvoie le nombre total d'analyses.
` + aCompleter(P_TESTS) + r`**14.** Dans un élevage voisin, on examine $400$ animaux pris au hasard : $52$ sont malades. On veut savoir si la proportion $p$ de malades y est aussi de $0{,}1$. On suppose d'abord que les états de ces animaux sont indépendants, chacun étant malade avec la probabilité $p$. On teste $H_0 : p = 0{,}1$ contre $H_1 : p \neq 0{,}1$.

**a)** On note $F$ la proportion de malades dans un échantillon de $400$ animaux. Sous $H_0$, donner l'espérance et l'écart-type de $F$, puis une loi normale approchant celle de $F$.

**b)** Conclure au seuil de $5\,\%$, puis au seuil de $1\,\%$. On rappelle que, si $T$ suit la loi normale centrée réduite, $P(|T| > 1{,}96) \approx 0{,}05$ et $P(|T| > 2{,}58) \approx 0{,}01$.

**c)** L'hypothèse d'indépendance est-elle raisonnable pour une maladie contagieuse ? En quoi cela affaiblit-il la conclusion ?

**Annexe : commandes Python**

• « random() » renvoie un nombre réel au hasard dans $[0 ; 1[$, selon la loi uniforme.
• « L.append(x) » ajoute x à la fin de la liste L, et « len(L) » donne son nombre d'éléments.
• « range(n) » parcourt les entiers de $0$ à $n - 1$.`,
        corrige: r`**11. a)** Soit $M$ l'événement « l'animal est malade » et $T$ « le test est positif ». Avec le système complet $(M, \overline M)$,
$$\begin{aligned} P(T) &= 0{,}1 \times 0{,}9 + 0{,}9 \times 0{,}05 \\[6pt] &= 0{,}09 + 0{,}045 \\[6pt] &= 0{,}135. \end{aligned}$$
D'après la formule de Bayes, $P_T(M) = \dfrac{0{,}09}{0{,}135} = \dfrac23$.

Un animal positif sur trois n'est pas malade. Le test est pourtant bon, mais les animaux sains sont neuf fois plus nombreux que les malades : même rares, leurs faux positifs pèsent lourd.

**b)** Soit $T_1$ et $T_2$ les événements « le premier test est positif » et « le second test est positif ». Par indépendance **sachant l'état de l'animal**,
$$\begin{aligned} P(M \cap T_1 \cap T_2) &= 0{,}1 \times 0{,}9^2 \\ &= 0{,}081, \\[6pt] P(\overline M \cap T_1 \cap T_2) &= 0{,}9 \times 0{,}05^2 \\ &= 0{,}00225. \end{aligned}$$
La probabilité cherchée est donc
$$\begin{aligned} \frac{0{,}081}{0{,}081 + 0{,}00225} &= \frac{8\,100}{8\,325} \\[6pt] &= \frac{36}{37} \\[6pt] &\approx 0{,}97. \end{aligned}$$

**12. a)** Le mélange est négatif si les $k$ animaux sont sains. Par indépendance, cela a pour probabilité $0{,}9^k$. Donc $Z$ prend les valeurs $1$ et $k + 1$, avec
$$\begin{gathered} P(Z = 1) = 0{,}9^k \\[6pt] P(Z = k + 1) = 1 - 0{,}9^k. \end{gathered}$$
On calcule $E(Z) = 0{,}9^k + (k + 1)(1 - 0{,}9^k) = k + 1 - k \times 0{,}9^k$. En divisant par $k$, on obtient $\tau(k) = 1 + \dfrac1k - 0{,}9^k$.

**b)** On calcule :

| $k$ | $2$ | $3$ | $4$ | $5$ |
| :---: | :---: | :---: | :---: | :---: |
| $\tau(k)$ | $0{,}69$ | $0{,}604$ | $0{,}594$ | $0{,}610$ |

Il faut choisir $k = 4$. On fait en moyenne $0{,}594$ analyse par animal : une économie d'environ $41\,\%$.

**c)** $N$ est la somme de $100$ variables de même loi que $Z$, qui a une variance non nulle. Elles sont indépendantes, car deux groupes n'ont aucun animal en commun. D'après le théorème central limite, $\dfrac{N - E(N)}{\sigma(N)}$ suit à peu près la loi normale centrée réduite. Donc
$$\begin{aligned} P(N > 270) &\approx 1 - \Phi\left(\frac{270 - 238}{19}\right) \\[6pt] &\approx 1 - \Phi(1{,}7) \\[6pt] &\approx 0{,}045. \end{aligned}$$
Il y a moins de $5\,\%$ de risque de dépasser $270$ analyses.

:::remarque D’où viennent les valeurs données
$E(N) = 400\,\tau(4) \approx 238$. De plus $Z = 1 + 4B$, où $B$ suit la loi de Bernoulli de paramètre $1 - 0{,}9^4 \approx 0{,}344$. Donc $V(N) = 100 \times 16 \times 0{,}344 \times 0{,}656 \approx 361 = 19^2$.
:::

**13.** On compte les malades du groupe. Il faut une analyse si le groupe est sain, et $k + 1$ sinon :
` + complet(P_TESTS) + r`**14. a)** Sous $H_0$, $400F$ compte les malades parmi $400$ animaux, chacun étant malade avec la probabilité $0{,}1$, indépendamment des autres. Cette variable suit donc la loi binomiale de paramètres $400$ et $0{,}1$. On en déduit $E(F) = 0{,}1$ et
$$\sigma(F) = \sqrt{\frac{0{,}1 \times 0{,}9}{400}} = \frac{0{,}3}{20} = 0{,}015.$$
D'après le théorème de Moivre-Laplace, la loi de $F$ est proche de la loi normale $\mathcal{N}(0{,}1 ; 0{,}015^2)$, d'espérance $0{,}1$ et d'écart-type $0{,}015$ : l'échantillon est grand, avec $400 \times 0{,}1 = 40$ et $400 \times 0{,}9 = 360$.

**b)** D'après a), sous $H_0$, la variable $T = \dfrac{F - 0{,}1}{0{,}015}$ suit à peu près la loi normale centrée réduite. La proportion observée est $\dfrac{52}{400} = 0{,}13$, donc $T$ prend la valeur
$$t = \frac{0{,}13 - 0{,}1}{0{,}015} = 2.$$
• $2 > 1{,}96$ : au seuil de $5\,\%$, on **rejette** $H_0$. La proportion de malades semble différente de $0{,}1$.
• $2 < 2{,}58$ : au seuil de $1\,\%$, on **ne rejette pas** $H_0$. Cela ne prouve pas que $p = 0{,}1$.

**c)** Non : un animal malade contamine ses voisins, donc les malades sont groupés. Connaître l'état d'un animal renseigne sur celui de ses voisins.

La proportion observée varie alors plus d'un échantillon à l'autre que ne le dit la loi binomiale. L'écart-type réel est plus grand que $0{,}015$, et $t$ est surestimé. Comme $t$ dépasse à peine $1{,}96$, on ne peut pas conclure avec assurance à une différence entre les deux élevages.

:::remarque Une décision fragile
Même avec des animaux indépendants, la décision à $5\,\%$ tient à peu de chose. Sous $H_0$, la loi normale donne $P(|T| \ge 2) \approx 0{,}046$. Un calcul exact avec la loi binomiale, fait par ordinateur, donne $0{,}055$ : c'est plus que $0{,}05$.
:::`,
        bareme: [
          'Question 11 : 1,5 point, dont 1 pour a) avec le commentaire',
          'Question 12 : 2 points, dont 1 pour a), 0,5 pour b) et 0,5 pour c)',
          'Question 13 : 1 point',
          'Question 14 : 1 point, dont 0,5 pour la loi approchée et les deux décisions, et 0,5 pour la critique'
        ],
        conseils: r`• « Malade **et** positif » et « malade **sachant** positif » sont deux probabilités différentes : notez les événements avant de calculer.

• Pour utiliser le théorème central limite, citez les trois hypothèses : variables indépendantes, de même loi, avec une variance non nulle.

• Une conclusion de test se dit avec son seuil. « On ne rejette pas $H_0$ » ne signifie pas « $H_0$ est vraie ».`
      }
    ]
  });

  // =========================================================================================================== modélisation 2
  window.MATHS_SUJETS.push({
    id: 'veto-modelisation-2',
    level: 'veto', concours: CONCOURS, epreuve: MMI,
    titre: 'Sujet 4 : comment évolue la fréquence d’un allèle',
    duree: '3 h', points: 20, calculatrice: false,
    titreTag: 'Agro-véto BCPST : sujet corrigé de modélisation, génétique',
    description: 'Sujet corrigé de modélisation et informatique, agro-véto BCPST, 3 h : sélection, mutation, dérive génétique, régression, Python et SQL.',
    intro: r`Un problème de génétique des populations au format de l'épreuve « Modélisation mathématique et informatique ». Suites, probabilités, matrices, estimation et régression y expliquent pourquoi un allèle se répand, se maintient ou disparaît.`,
    chapitres: ['veto-03', 'veto-04', 'veto-07', 'veto-08', 'veto-09', 'veto-10', 'veto-11', 'veto-12', 'veto-13'],
    parties: [
      {
        titre: 'Partie A : pourquoi une maladie récessive ne disparaît pas', points: 6.5, duree: '55 min', chapitres: ['veto-03', 'veto-11', 'veto-04'],
        enonce: r`*Un gène existe sous plusieurs formes, appelées allèles. Ce problème étudie l'évolution de la fréquence d'un allèle sous l'effet de la sélection et des mutations (partie A), puis du hasard (partie B). La partie C utilise les mutations pour dater la séparation de deux espèces. Les trois parties sont indépendantes. Toutes les données numériques sont fictives.*

*On peut admettre le résultat d'une question pour traiter la suite, à condition de l'indiquer. Quelques commandes sont rappelées à la fin du sujet. Les importations nécessaires sont supposées faites.*

Dans une très grande population, un gène a deux allèles, $A$ et $a$. Chaque individu en porte deux : il en reçoit un de chaque parent. On suppose que les couples se forment au hasard, si bien que ces deux allèles sont indépendants. L'allèle $a$ est récessif et responsable d'une maladie : les individus $aa$ sont atteints et meurent avant de se reproduire. Les individus $AA$ et $Aa$ se reproduisent normalement.

On note $q_n$ la fréquence de l'allèle $a$ parmi les gamètes qui donnent la génération $n$. On suppose $0 < q_0 < 1$.

**1. a)** Justifier que, à la naissance, les proportions d'individus $AA$, $Aa$ et $aa$ de la génération $n$ sont $(1 - q_n)^2$, $2q_n(1 - q_n)$ et $q_n^2$.

**b)** On ne garde que les individus qui se reproduisent. En calculant la fréquence de $a$ parmi leurs allèles, démontrer que
$$q_{n+1} = \frac{q_n}{1 + q_n}.$$

**2. a)** On admet que $q_n > 0$ pour tout $n$. Démontrer que la suite de terme général $\dfrac{1}{q_n}$ est arithmétique. En déduire que $q_n = \dfrac{q_0}{1 + nq_0}$, puis la limite de $(q_n)$.

**b)** Combien de générations faut-il pour que la fréquence de $a$ soit divisée par $2$ ? Application : $q_0 = 0{,}02$, avec des générations de $4$ ans. Pourquoi l'élimination de l'allèle est-elle si lente ?

**c)** Déterminer la nature des séries de termes généraux $q_n$ et $q_n^2$.

**3.** On tient compte des mutations. À chaque génération, après la sélection, chaque allèle $A$ se transforme en $a$ avec la probabilité $\mu$, où $0 < \mu < 1$. On néglige les mutations de $a$ vers $A$.

**a)** Démontrer que, désormais, $q_{n+1} = \dfrac{q_n + \mu}{1 + q_n}$.

**b)** Démontrer que, pour tout $n$,
$$q_{n+1} - \sqrt\mu = \frac{1 - \sqrt\mu}{1 + q_n}\bigl(q_n - \sqrt\mu\bigr).$$

**c)** En déduire que $|q_n - \sqrt\mu| \le (1 - \sqrt\mu)^n\,|q_0 - \sqrt\mu|$, puis que $(q_n)$ converge vers $\sqrt\mu$.

**d)** On prend $\mu = 10^{-6}$. À l'équilibre, quelle proportion des naissances est atteinte ? Quelle proportion est porteuse saine, c'est-à-dire $Aa$ ? Combien compte-t-on environ de porteurs sains pour un individu atteint ? Commenter.

**4.** On garde la suite $(q_n)$ de la question 3. Écrire une fonction Python « generations(q0, mu, eps) » qui renvoie le plus petit entier $n$ tel que $|q_n - \sqrt\mu| \le$ eps. Pourquoi est-on sûr que la boucle s'arrête, si eps est strictement positif ?`,
        corrige: r`**1. a)** Un individu de la génération $n$ reçoit deux allèles, indépendamment, chacun étant $a$ avec la probabilité $q_n$ et $A$ avec la probabilité $1 - q_n$. Il est donc $AA$ avec la probabilité $(1 - q_n)^2$ et $aa$ avec la probabilité $q_n^2$. Il est $Aa$ dans deux cas incompatibles, selon le parent qui donne $a$ : probabilité $2q_n(1 - q_n)$. La population est très grande, donc les proportions sont proches de ces probabilités.

**b)** Les individus qui se reproduisent forment une proportion $1 - q_n^2$ des naissances. Les $AA$ n'ont pas d'allèle $a$, et la moitié des allèles des $Aa$ sont des $a$. Donc
$$\begin{aligned} q_{n+1} &= \frac{\frac12 \times 2q_n(1 - q_n)}{1 - q_n^2} \\[6pt] &= \frac{q_n(1 - q_n)}{(1 - q_n)(1 + q_n)} \\[6pt] &= \frac{q_n}{1 + q_n}. \end{aligned}$$
La simplification est possible car $q_n \neq 1$ : $q_0 < 1$, et ensuite $\dfrac{q_n}{1 + q_n} < 1$.

**2. a)** $\dfrac{1}{q_{n+1}} = \dfrac{1 + q_n}{q_n} = \dfrac{1}{q_n} + 1$ : la suite est arithmétique de raison $1$. Donc
$$\begin{gathered} \frac{1}{q_n} = \frac{1}{q_0} + n = \frac{1 + nq_0}{q_0} \\[6pt] \text{et}\ q_n = \frac{q_0}{1 + nq_0}. \end{gathered}$$
Comme $q_0 > 0$, $1 + nq_0 \to +\infty$ et $q_n \to 0$.

**b)** $q_n = \dfrac{q_0}{2} \iff 1 + nq_0 = 2 \iff n = \dfrac{1}{q_0}$. Il faut environ $\dfrac{1}{q_0}$ générations. Pour $q_0 = 0{,}02$ : $50$ générations, soit $200$ ans. La fréquence suivante, $0{,}01$, demanderait ensuite $100$ générations pour être divisée par $2$.

Quand $a$ est rare, presque tous les allèles $a$ sont portés par des individus $Aa$, qui sont en bonne santé. La sélection n'agit que sur les $aa$, en proportion $q_n^2$, très petite.

**c)** $q_n \sim \dfrac1n$ quand $n \to +\infty$, et ces termes sont positifs. La série harmonique diverge : la série de terme général $q_n$ **diverge**. De même $q_n^2 \sim \dfrac{1}{n^2}$, terme général positif d'une série convergente : la série de terme général $q_n^2$ **converge**.

**3. a)** Après la sélection, la fréquence de $a$ est $\dfrac{q_n}{1 + q_n}$, d'après 1. b), et celle de $A$ est $\dfrac{1}{1 + q_n}$. Une proportion $\mu$ des allèles $A$ devient $a$ :
$$\begin{aligned} q_{n+1} &= \frac{q_n}{1 + q_n} + \mu \times \frac{1}{1 + q_n} \\[6pt] &= \frac{q_n + \mu}{1 + q_n}. \end{aligned}$$

**b)** On met au même dénominateur, avec $\mu = \sqrt\mu \times \sqrt\mu$ :
$$\begin{aligned} &q_{n+1} - \sqrt\mu = \frac{q_n + \mu - \sqrt\mu - \sqrt\mu\,q_n}{1 + q_n} \\[6pt] &\quad = \frac{q_n(1 - \sqrt\mu) - \sqrt\mu(1 - \sqrt\mu)}{1 + q_n}. \end{aligned}$$
On factorise par $1 - \sqrt\mu$ : c'est l'égalité demandée.

**c)** Par une récurrence immédiate, $q_n > 0$ pour tout $n$, car $q_0 > 0$ et $\mu > 0$. De plus $0 < 1 - \sqrt\mu < 1$, donc $0 < \dfrac{1 - \sqrt\mu}{1 + q_n} \le 1 - \sqrt\mu$. D'après b),
$$|q_{n+1} - \sqrt\mu| \le (1 - \sqrt\mu)\,|q_n - \sqrt\mu|.$$
On démontre l'inégalité demandée par récurrence. Elle est vraie pour $n = 0$. Si elle est vraie au rang $n$, alors
$$\begin{aligned} &|q_{n+1} - \sqrt\mu| \\[4pt] &\quad \le (1 - \sqrt\mu)(1 - \sqrt\mu)^n\,|q_0 - \sqrt\mu| \\[4pt] &\quad = (1 - \sqrt\mu)^{n+1}\,|q_0 - \sqrt\mu|. \end{aligned}$$
Comme $0 < 1 - \sqrt\mu < 1$, le majorant tend vers $0$. Par encadrement, $q_n \to \sqrt\mu$.

**d)** À l'équilibre, $q = \sqrt\mu = 10^{-3}$. La proportion d'atteints à la naissance est $q^2 = \mu = 10^{-6}$ : un sur un million. La proportion de porteurs sains est $2q(1 - q) \approx 2 \times 10^{-3}$ : un sur cinq cents.

On compte donc environ $2\,000$ porteurs sains pour un individu atteint. L'allèle est invisible chez les porteurs, et la mutation compense exactement les pertes dues à la sélection : la maladie devient très rare, mais ne disparaît pas.

**4.** On calcule les termes un à un, tant que l'écart est trop grand :
` + py(P_GENERATIONS) + r`Si eps est strictement positif, il existe un rang à partir duquel $|q_n - \sqrt\mu| \le$ eps, puisque $(q_n)$ converge vers $\sqrt\mu$. La condition de la boucle devient donc fausse, et la boucle s'arrête.

Ce raisonnement vaut pour un calcul exact. L'ordinateur, lui, arrondit : si eps est minuscule, par exemple $10^{-18}$, la boucle peut ne jamais s'arrêter.`,
        bareme: [
          'Question 1 : 1 point, soit 0,5 par sous-question',
          'Question 2 : 2 points, dont 1 pour a), 0,5 pour b) et 0,5 pour c)',
          'Question 3 : 2,5 points, dont 0,5 pour a), 0,5 pour b), 1 pour c) et 0,5 pour d)',
          'Question 4 : 1 point, dont 0,5 pour l’arrêt de la boucle'
        ],
        conseils: r`• À la question 1. b), on divise par la proportion d'individus **restants**. C'est l'oubli à éviter.

• Une série dont le terme général tend vers $0$ ne converge pas forcément : la question 2. c) en donne un exemple.

• Pour une boucle « tant que », la condition écrite est celle qui fait **continuer**.`
      },
      {
        titre: 'Partie B : l’effet du hasard dans une petite population', points: 7.5, duree: '1 h 05', chapitres: ['veto-11', 'veto-08', 'veto-09', 'veto-10'],
        enonce: r`On étudie maintenant un gène dont les deux allèles, notés $B$ et $b$, ne donnent aucun avantage. À chaque génération, la population compte exactement $m$ copies du gène, avec $m \ge 2$.

Pour former la génération $n + 1$, chacune des $m$ nouvelles copies est la reproduction d'une copie de la génération $n$, choisie au hasard. Ces $m$ choix sont indépendants, et une même copie peut être choisie plusieurs fois.

On note $X_n$ le nombre de copies de l'allèle $B$ à la génération $n$, et $x_0$ sa valeur, connue, à la génération $0$. On pose $F_n = \dfrac{X_n}{m}$.

**5. a)** Soit $k \in \{0, 1, \dots, m\}$ tel que $P(X_n = k) > 0$. Justifier que la loi de $X_{n+1}$ sachant $(X_n = k)$ est la loi binomiale $\mathcal{B}\left(m, \dfrac{k}{m}\right)$. Que se passe-t-il si $k = 0$ ou si $k = m$ ?

**b)** À l'aide de la formule des probabilités totales, démontrer que $E(X_{n+1}) = E(X_n)$. En déduire $E(X_n)$ et interpréter.

**c)** Soit $Y$ une variable de loi $\mathcal{B}(m, f)$, avec $f \in [0 ; 1]$. Démontrer que
$$E\left(\frac Ym - \frac{Y^2}{m^2}\right) = \left(1 - \frac1m\right)f(1 - f).$$

**d)** On pose $H_n = 2E\bigl(F_n(1 - F_n)\bigr)$. On admet qu'on déduit de c) l'égalité $H_{n+1} = \left(1 - \dfrac1m\right)H_n$. Que mesure $H_n$ ? On pourra penser à deux copies tirées au hasard, avec remise, dans la génération $n$. Exprimer $H_n$ en fonction de $n$ et de $H_0$. En utilisant l'approximation $\ln\left(1 - \dfrac1m\right) \approx -\dfrac1m$, estimer le nombre de générations nécessaires pour que $H_n$ soit divisé par $2$ lorsque $m = 100$, avec $\ln 2 \approx 0{,}69$.

**6.** Dans cette question, $m = 3$ et $x_0 = 1$. On pose $a_n = P(X_n = 1)$ et $b_n = P(X_n = 2)$.

**a)** Démontrer que $\begin{pmatrix} a_{n+1} \\ b_{n+1} \end{pmatrix} = Q\begin{pmatrix} a_n \\ b_n \end{pmatrix}$ avec $Q = \dfrac19\begin{pmatrix} 4 & 2 \\ 2 & 4 \end{pmatrix}$.

**b)** Justifier sans calcul que $Q$ est diagonalisable, puis déterminer ses valeurs propres et une base de vecteurs propres.

**c)** En déduire que, pour tout $n \in \mathbb{N}$,
$$\begin{gathered} a_n = \frac12\left(\left(\frac23\right)^n + \left(\frac29\right)^n\right) \\[6pt] b_n = \frac12\left(\left(\frac23\right)^n - \left(\frac29\right)^n\right). \end{gathered}$$

**d)** On note $T$ le numéro de la première génération où l'un des deux allèles a disparu. Démontrer que $P(T > n) = \left(\dfrac23\right)^n$. Reconnaître la loi de $T$ et donner $E(T)$.

**e)** On pose $c_n = P(X_n = 3)$. À l'aide de 5. b), déterminer la limite de $(c_n)$. Interpréter.

**7. a)** Compléter la fonction suivante. Elle simule n générations à partir de x0 copies de $B$, et renvoie la liste des nombres de copies de $B$ aux générations $0, 1, \dots, n$.
` + aCompleter(P_DERIVE) + r`**b)** Expliquer ce que fait la fonction « mystere » ci-dessous et ce qu'elle estime. Quelle valeur attend-on environ pour l'appel « mystere(3, 1, 10000) » ?
` + py(P_MYSTERE2) + r`**c)** La figure montre quatre simulations avec $m = 40$ et $x_0 = 20$ ; le nombre de copies de $B$ est en ordonnée. Décrire ce que devient l'allèle $B$ dans chaque cas. Que verrait-on sur la même durée avec $m = 4\,000$ et $x_0 = 2\,000$ ? Justifier avec 5. d).
` + figureDerive(),
        corrige: r`**5. a)** Sachant $(X_n = k)$, la génération $n$ compte $k$ copies de $B$ sur $m$. Chacune des $m$ nouvelles copies est donc un $B$ avec la probabilité $\dfrac km$, et les choix sont indépendants. $X_{n+1}$ compte les succès dans $m$ épreuves de Bernoulli indépendantes de même paramètre $\dfrac km$ : sa loi est $\mathcal{B}\left(m, \dfrac km\right)$.

Si $k = 0$, le paramètre est $0$ : l'allèle $B$ a disparu, définitivement. Si $k = m$, le paramètre est $1$ : c'est $b$ qui a disparu, et $B$ est **fixé**.

**b)** Les événements $(X_n = k)$, pour $k$ de $0$ à $m$, forment un système complet. Pour tout $j$, $P(X_{n+1} = j) = \displaystyle\sum_k P(X_n = k)P_{(X_n = k)}(X_{n+1} = j)$, où la somme porte sur les $k$ de probabilité non nulle. On multiplie par $j$, on additionne, et on échange les deux sommes finies :
$$\begin{aligned} &E(X_{n+1}) \\ &= \sum_k P(X_n = k)\ \times \\ &\qquad \sum_{j=0}^{m} jP_{(X_n = k)}(X_{n+1} = j). \end{aligned}$$
La somme intérieure est l'espérance de la loi $\mathcal{B}\left(m, \dfrac km\right)$, soit $m \times \dfrac km = k$. Donc
$$\begin{aligned} E(X_{n+1}) &= \sum_k kP(X_n = k) \\[6pt] &= E(X_n). \end{aligned}$$
La suite est constante : $E(X_n) = E(X_0) = x_0$. En moyenne, le hasard ne favorise aucun allèle. Cela ne dit pas que $X_n$ reste proche de $x_0$.

**c)** $E(Y) = mf$ et $V(Y) = mf(1 - f)$. D'après la formule de König-Huygens, $E(Y^2) = V(Y) + E(Y)^2 = mf(1 - f) + m^2f^2$. Par linéarité,
$$\begin{aligned} &E\left(\frac Ym - \frac{Y^2}{m^2}\right) \\[6pt] &= f - \frac{f(1 - f)}{m} - f^2 \\[6pt] &= f(1 - f) - \frac{f(1 - f)}{m} \\[6pt] &= \left(1 - \frac1m\right)f(1 - f). \end{aligned}$$

**d)** Si la fréquence de $B$ est $f$, deux copies tirées au hasard avec remise sont différentes avec la probabilité $2f(1 - f)$. $H_n$ est la valeur moyenne de cette probabilité : elle mesure la **diversité génétique** à la génération $n$.

La suite $(H_n)$ est géométrique : $H_n = \left(1 - \dfrac1m\right)^nH_0$. On résout $\left(1 - \dfrac1m\right)^n = \dfrac12$ :
$$n = \frac{-\ln 2}{\ln\left(1 - \frac1m\right)} \approx m\ln 2.$$
Pour $m = 100$, il faut environ $69$ générations.

**6. a)** Les événements $(X_n = k)$, pour $k$ de $0$ à $3$, forment un système complet. Depuis $0$ ou $3$, $X_{n+1}$ ne peut valoir ni $1$ ni $2$. Il reste
$$\begin{gathered} a_{n+1} = P(Y_1 = 1)a_n + P(Y_2 = 1)b_n \\[6pt] b_{n+1} = P(Y_1 = 2)a_n + P(Y_2 = 2)b_n, \end{gathered}$$
où $Y_1$ suit $\mathcal{B}\left(3, \dfrac13\right)$ et $Y_2$ suit $\mathcal{B}\left(3, \dfrac23\right)$. On calcule
$$\begin{gathered} P(Y_1 = 1) = 3 \times \frac13 \times \frac49 = \frac49 \\[6pt] P(Y_1 = 2) = 3 \times \frac19 \times \frac23 = \frac29. \end{gathered}$$
Par symétrie entre les deux allèles, $P(Y_2 = 2) = \dfrac49$ et $P(Y_2 = 1) = \dfrac29$. C'est le résultat annoncé.

**b)** $Q$ est symétrique à coefficients réels, donc diagonalisable. On vérifie
$$\begin{gathered} Q\begin{pmatrix} 1 \\ 1 \end{pmatrix} = \frac19\begin{pmatrix} 6 \\ 6 \end{pmatrix} = \frac23\begin{pmatrix} 1 \\ 1 \end{pmatrix} \\[6pt] Q\begin{pmatrix} 1 \\ -1 \end{pmatrix} = \frac19\begin{pmatrix} 2 \\ -2 \end{pmatrix} = \frac29\begin{pmatrix} 1 \\ -1 \end{pmatrix}. \end{gathered}$$
Les valeurs propres sont $\dfrac23$ et $\dfrac29$. Une matrice d'ordre $2$ n'en a pas d'autre. Ces deux vecteurs, associés à des valeurs propres distinctes, forment une base de vecteurs propres.

**c)** $x_0 = 1$ donne $a_0 = 1$ et $b_0 = 0$. On décompose
$$\begin{pmatrix} 1 \\ 0 \end{pmatrix} = \frac12\begin{pmatrix} 1 \\ 1 \end{pmatrix} + \frac12\begin{pmatrix} 1 \\ -1 \end{pmatrix}.$$
En multipliant $n$ fois par $Q$,
$$\begin{aligned} \begin{pmatrix} a_n \\ b_n \end{pmatrix} &= \frac12\left(\frac23\right)^n\begin{pmatrix} 1 \\ 1 \end{pmatrix} \\[4pt] &\quad + \frac12\left(\frac29\right)^n\begin{pmatrix} 1 \\ -1 \end{pmatrix}, \end{aligned}$$
ce qui donne les deux expressions demandées.

**d)** Un allèle disparu ne revient pas. Donc $(T > n)$ est réalisé si et seulement si les deux allèles sont présents à la génération $n$ :
$$\begin{aligned} P(T > n) &= P(X_n = 1) + P(X_n = 2) \\[6pt] &= a_n + b_n \\[6pt] &= \left(\frac23\right)^n. \end{aligned}$$
$T$ est à valeurs dans $\mathbb{N}^*$ et, pour $n \ge 1$, $P(T = n) = \left(\dfrac23\right)^{n-1} - \left(\dfrac23\right)^n = \dfrac13\left(\dfrac23\right)^{n-1}$. C'est la loi **géométrique de paramètre $\dfrac13$**. (L'un des allèles finit donc par disparaître, presque sûrement.) Alors $E(T) = 3$ générations.

**e)** D'après 5. b), $E(X_n) = 1$, c'est-à-dire $a_n + 2b_n + 3c_n = 1$. Or $a_n \to 0$ et $b_n \to 0$. Donc $c_n \to \dfrac13$.

L'allèle $B$ finit par se fixer avec la probabilité $\dfrac13$ : c'est sa fréquence de départ. Un allèle sans aucun avantage peut donc envahir une petite population, par le seul hasard.

**7. a)** Chaque nouvelle copie est un $B$ avec la probabilité $\dfrac xm$. On compte les succès, puis on met à jour x :
` + complet(P_DERIVE) + r`**b)** Pour chacune des N répétitions, la fonction part de x0 copies et simule les générations une à une jusqu'à la disparition d'un allèle. Le compteur c est le nombre de fois où $B$ s'est fixé. La fonction renvoie la fréquence de cet événement : d'après la loi des grands nombres, c'est une valeur approchée de la **probabilité de fixation** de $B$.

Pour l'appel « mystere(3, 1, 10000) », on attend environ $\dfrac13 \approx 0{,}33$, d'après 6. e).

**c)** Dans une simulation, $B$ atteint $40$ copies un peu avant la génération $40$ : il est fixé, et la courbe reste horizontale ensuite. Dans une autre, il tombe à $0$ un peu après la génération $60$ : il a disparu. Dans les deux dernières, les deux allèles sont encore présents après $100$ générations, avec une dizaine de copies de $B$ pour l'une et une trentaine pour l'autre. Les quatre populations étaient pourtant identiques au départ.

Avec $m = 4\,000$, la diversité $H_n$ est multipliée par $\left(1 - \dfrac{1}{4\,000}\right)^{100} \approx 1 - \dfrac{100}{4\,000} = 0{,}975$ en $100$ générations : elle ne change presque pas. Plus précisément, $E(F_n) = \dfrac12$ et $E\bigl(F_n(1 - F_n)\bigr) \approx 0{,}975 \times \dfrac14$. Or $F_n^2 = F_n - F_n(1 - F_n)$. Donc
$$\begin{aligned} V(F_n) &= E(F_n^2) - E(F_n)^2 \\[6pt] &= E(F_n) - E\bigl(F_n(1 - F_n)\bigr) - E(F_n)^2 \\[6pt] &\approx \frac12 - \frac{0{,}975}{4} - \frac14 \\[6pt] &= \frac{0{,}025}{4} \approx 0{,}006. \end{aligned}$$
L'écart-type de $F_n$ est d'environ $0{,}08$ après $100$ générations. Les courbes s'écarteraient lentement de $2\,000$, de quelques centaines de copies en général, et aucun allèle ne serait près de disparaître. La dérive est un phénomène de **petite** population.`,
        bareme: [
          'Question 5 : 2,5 points, dont 0,5 pour a), 1 pour b), 0,5 pour c) et 0,5 pour d)',
          'Question 6 : 3 points, dont 0,5 pour a), 0,5 pour b), 0,5 pour c), 1 pour d) et 0,5 pour e)',
          'Question 7 : 2 points, dont 1 pour a), 0,5 pour b) et 0,5 pour c)'
        ],
        conseils: r`• Pour justifier une loi binomiale, il faut trois éléments : un nombre fixé d'épreuves, leur indépendance et une même probabilité de succès.

• Une espérance constante ne veut pas dire que la variable varie peu. Ici, $X_n$ finit toujours à $0$ ou à $m$.

• Une fonction Python qui répète une simulation et compte des succès **estime** une probabilité. Elle ne la calcule pas.`
      },
      {
        titre: 'Partie C : dater une séparation avec les mutations', points: 6, duree: '50 min', chapitres: ['veto-12', 'veto-13', 'veto-07'],
        enonce: r`Quand deux espèces se séparent, chacune accumule des mutations de son côté. Sur chaque lignée, on s'intéresse à un gène : on modélise la durée avant sa première mutation, puis les durées entre deux mutations successives, par des variables aléatoires de même loi exponentielle de paramètre $\lambda > 0$. Ces durées sont en millions d'années (Ma), et toutes ces variables sont indépendantes.

**8.** Soit $T_1$ et $T_2$ deux variables indépendantes de loi $\mathcal{E}(\lambda)$.

**a)** Deux espèces viennent de se séparer. On note $T_1$ et $T_2$ les durées avant la première mutation sur chaque lignée, et $W = \min(T_1, T_2)$. Déterminer la loi de $W$. En déduire la probabilité que les deux espèces aient encore la même version du gène au bout de $t$ millions d'années.

**b)** Sur une seule lignée, on note $Z = T_1 + T_2$ la durée avant la **deuxième** mutation. On rappelle que, si $T_1$ et $T_2$ sont indépendantes et de densités $f_1$ et $f_2$, une densité de $T_1 + T_2$ est
$$z \mapsto \int_{-\infty}^{+\infty} f_1(u)f_2(z - u)\,du.$$
Déterminer une densité de $Z$. En déduire que $P(Z > t) = (1 + \lambda t)e^{-\lambda t}$ pour tout $t \ge 0$.

**9.** On pose $\theta = \dfrac1\lambda$. On observe $n$ durées indépendantes $T_1, \dots, T_n$ de loi $\mathcal{E}(\lambda)$, et on estime $\theta$ par $\overline T_n = \dfrac1n\displaystyle\sum_{i=1}^{n}T_i$.

**a)** Calculer $E(\overline T_n)$ et $V(\overline T_n)$ en fonction de $\theta$ et de $n$.

**b)** À l'aide de l'inégalité de Bienaymé-Tchebychev, déterminer un entier $n$ qui garantit que $P\left(|\overline T_n - \theta| \ge \dfrac{\theta}{10}\right) \le 0{,}05$.

**c)** Reprendre la question en approchant la loi de $\overline T_n$ par une loi normale. On rappelle que $P(|N| \ge 1{,}96) \approx 0{,}05$ si $N$ suit la loi normale centrée réduite, et on donne $19{,}6^2 = 384{,}16$. Commenter l'écart entre les deux réponses.

**10.** Pour cinq couples d'espèces dont on connaît la date de séparation grâce à des fossiles, on a mesuré le pourcentage $y$ de différences entre leurs gènes. L'ancienneté $x$ de la séparation est donnée en **dizaines** de millions d'années.

| $x_i$ | $1$ | $2$ | $3$ | $4$ | $5$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $y_i$ | $2$ | $3$ | $5$ | $6$ | $9$ |

Pour $(a, b) \in \mathbb{R}^2$, on pose $S(a, b) = \displaystyle\sum_{i=1}^{5}(y_i - ax_i - b)^2$.

**a)** Calculer les dérivées partielles de $S$. Démontrer que $(a, b)$ est un point critique de $S$ si et seulement si
$$\begin{cases} 55a + 15b = 92 \\ 15a + 5b = 25 \end{cases}$$

**b)** Résoudre ce système. On admet que $S$ est minimale en ce point. Que représente la droite d'équation $y = ax + b$ ?

**c)** Le coefficient de corrélation linéaire de la série vérifie $r^2 \approx 0{,}96$. Que peut-on en dire ? Pourquoi pouvait-on s'attendre à une valeur de $b$ proche de $0$ ?

**d)** Deux espèces, sans fossile connu, présentent $8{,}4\,\%$ de différences. Estimer la date de leur séparation. Pourrait-on raisonner de même pour deux espèces qui présentent $40\,\%$ de différences ?

**11.** Les mesures sont rangées dans une table « comparaisons » d'une base de données. Chaque ligne décrit un couple d'espèces comparé pour un gène :

| id | espece1 | espece2 | gene | differences |
| --- | --- | --- | --- | --- |
| 1 | cheval | ane | G1 | 1.2 |
| 2 | cheval | zebre | G1 | 1.4 |
| 3 | cheval | ane | G2 | 0.8 |

**a)** Écrire une requête SQL qui renvoie les couples d'espèces dont les différences pour le gène "G1" dépassent $5$ (en $\%$).

**b)** Écrire une requête SQL qui renvoie, pour chaque gène, la moyenne des différences.

**Annexe : commandes rappelées**

• En Python, « random() » renvoie un nombre réel au hasard dans $[0 ; 1[$, « sqrt(x) » la racine carrée de x et « abs(x) » sa valeur absolue.
• « L.append(x) » ajoute x à la fin de la liste L.
• En SQL, « AVG(colonne) » calcule une moyenne, et « GROUP BY colonne » regroupe les lignes qui ont la même valeur dans cette colonne.`,
        corrige: r`**8. a)** $W$ est positive. Pour $t \ge 0$, $(W > t) = (T_1 > t) \cap (T_2 > t)$. Par indépendance,
$$P(W > t) = e^{-\lambda t} \times e^{-\lambda t} = e^{-2\lambda t}.$$
La fonction de répartition de $W$ est donc $1 - e^{-2\lambda t}$ pour $t \ge 0$ et $0$ sinon : $W$ suit la loi **exponentielle de paramètre $2\lambda$**.

Dans ce modèle, les deux espèces ont la même version du gène au bout de $t$ millions d'années si aucune lignée n'a muté : la probabilité est $P(W > t) = e^{-2\lambda t}$. On néglige le cas où la même mutation apparaîtrait des deux côtés.

**b)** Le produit $f_1(u)f_2(z - u)$ n'est non nul que si $u \ge 0$ et $z - u \ge 0$. Pour $z < 0$, c'est impossible : la densité est nulle. Pour $z \ge 0$, $u$ va de $0$ à $z$ :
$$\begin{aligned} f_Z(z) &= \int_0^z \lambda e^{-\lambda u} \times \lambda e^{-\lambda(z - u)}\,du \\[6pt] &= \int_0^z \lambda^2e^{-\lambda z}\,du \\[6pt] &= \lambda^2ze^{-\lambda z}. \end{aligned}$$
Soit $t \ge 0$ et $B > t$. On intègre par parties, avec des fonctions de classe $\mathcal{C}^1$ sur $[t ; B]$ :
$$\begin{aligned} \int_t^B \lambda^2ze^{-\lambda z}\,dz &= \Bigl[-\lambda ze^{-\lambda z}\Bigr]_t^B \\ &\quad + \int_t^B \lambda e^{-\lambda z}\,dz. \end{aligned}$$
Cela vaut $-\lambda Be^{-\lambda B} + \lambda te^{-\lambda t} + e^{-\lambda t} - e^{-\lambda B}$. Quand $B \to +\infty$, les termes en $B$ tendent vers $0$ par croissances comparées. Donc $P(Z > t) = (1 + \lambda t)e^{-\lambda t}$.

**9. a)** Pour une loi $\mathcal{E}(\lambda)$, l'espérance est $\dfrac1\lambda = \theta$ et la variance $\dfrac{1}{\lambda^2} = \theta^2$. Par linéarité, $E(\overline T_n) = \theta$. Les variables sont **indépendantes**, donc
$$V(\overline T_n) = \frac{1}{n^2} \times n\theta^2 = \frac{\theta^2}{n}.$$

**b)** $\overline T_n$ a une variance. L'inégalité de Bienaymé-Tchebychev donne, avec $\varepsilon = \dfrac{\theta}{10} > 0$ :
$$\begin{aligned} P\left(|\overline T_n - \theta| \ge \frac{\theta}{10}\right) &\le \frac{\theta^2/n}{\theta^2/100} \\[6pt] &= \frac{100}{n}. \end{aligned}$$
Il suffit que $\dfrac{100}{n} \le 0{,}05$, c'est-à-dire $n \ge 2\,000$.

**c)** Les $T_i$ sont indépendantes, de même loi, de variance $\theta^2 > 0$. D'après le théorème central limite, $N = \dfrac{\overline T_n - \theta}{\theta/\sqrt n}$ suit à peu près la loi normale centrée réduite pour $n$ grand. Or
$$|\overline T_n - \theta| \ge \frac{\theta}{10} \iff |N| \ge \frac{\sqrt n}{10}.$$
Il faut donc $\dfrac{\sqrt n}{10} \ge 1{,}96$, soit $n \ge 19{,}6^2 = 384{,}16$ : $n = 385$ mesures suffisent.

Le second résultat est cinq fois plus petit. L'inégalité de Bienaymé-Tchebychev est vraie pour toutes les lois : elle est sûre, mais très prudente. L'approximation normale utilise davantage d'information, mais ce n'est qu'une approximation.

**10. a)** On dérive par rapport à une variable, l'autre étant fixée :
$$\begin{gathered} \frac{\partial S}{\partial a}(a, b) = -2\sum_{i=1}^{5}x_i(y_i - ax_i - b) \\[6pt] \frac{\partial S}{\partial b}(a, b) = -2\sum_{i=1}^{5}(y_i - ax_i - b). \end{gathered}$$
$(a, b)$ est un point critique si et seulement si elles sont nulles toutes les deux, c'est-à-dire
$$\begin{cases} a\sum x_i^2 + b\sum x_i = \sum x_iy_i \\ a\sum x_i + 5b = \sum y_i \end{cases}$$
Or $\sum x_i = 15$, $\sum x_i^2 = 1 + 4 + 9 + 16 + 25 = 55$, $\sum y_i = 25$ et $\sum x_iy_i = 2 + 6 + 15 + 24 + 45 = 92$. C'est le système annoncé.

**b)** La seconde équation donne $b = 5 - 3a$. On remplace : $55a + 75 - 45a = 92$, donc $10a = 17$. Ainsi $a = 1{,}7$ et $b = -0{,}1$.

La droite d'équation $y = 1{,}7x - 0{,}1$ est la **droite de régression** de $y$ en $x$, ou droite des moindres carrés : elle rend minimale la somme des carrés des écarts verticaux entre les points et la droite.

**c)** $r^2$ est proche de $1$ : les points sont presque alignés, et l'ajustement affine est bon sur l'intervalle étudié. Cinq couples, c'est toutefois peu.

Au moment de la séparation, $x = 0$ et les deux espèces ont les mêmes gènes : il n'y a pas de différence. On attend donc $y \approx 0$ pour $x = 0$, c'est-à-dire $b \approx 0$. La valeur trouvée, $-0{,}1$, est cohérente avec le modèle.

**d)** On résout $1{,}7x - 0{,}1 = 8{,}4$ : $x = \dfrac{8{,}5}{1{,}7} = 5$. La séparation daterait d'environ $50$ millions d'années.

Pour $40\,\%$ de différences, on trouverait près de $240$ millions d'années, très loin de l'intervalle des mesures, qui s'arrête à $50$. C'est une **extrapolation**, donc un résultat peu fiable. Il y a même une raison d'en douter : à la longue, une nouvelle mutation touche une position déjà modifiée et ne crée plus de différence. Le pourcentage de différences augmente donc de moins en moins vite, et la droite sous-estime l'ancienneté.

**11. a)** On sélectionne les lignes avec WHERE, et les colonnes avec SELECT :
` + bloc('sql', `SELECT espece1, espece2
FROM comparaisons
WHERE gene = 'G1'
  AND differences > 5;`) + r`**b)** On regroupe les lignes par gène, puis on calcule la moyenne de chaque groupe :
` + bloc('sql', `SELECT gene, AVG(differences)
FROM comparaisons
GROUP BY gene;`),
        bareme: [
          'Question 8 : 1,5 point, dont 0,5 pour a) et 1 pour b)',
          'Question 9 : 1,5 point, soit 0,5 par sous-question',
          'Question 10 : 2 points, soit 0,5 par sous-question',
          'Question 11 : 1 point, soit 0,5 par requête'
        ],
        conseils: r`• Pour la densité d'une somme, tout se joue dans les bornes. Écrivez d'abord pour quels $u$ les deux densités sont non nulles.

• « Minimum de deux exponentielles » : passez par $P(W > t)$, et concluez en nommant la loi et son paramètre.

• Les sujets de 2024, 2025 et 2026 ne comportaient pas de requête SQL : la question 11 est un entraînement de complément, à traiter en dernier.`
      }
    ]
  });
})();
