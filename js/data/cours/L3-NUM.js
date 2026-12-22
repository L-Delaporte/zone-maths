/**
 * Cours L3-NUM : analyse numérique. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const py = (s) => '\n\n~~~python\n'.replace(/~/g, String.fromCharCode(96)) + s + '\n' + String.fromCharCode(96).repeat(3) + '\n\n';
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L3-NUM'] = {
    title: 'Analyse numérique matricielle : Conditionnement, factorisation LU/Cholesky et gradient',
    domain: 'Analyse Numérique',
    intro: r`Un ordinateur ne calcule qu'avec un nombre fini de chiffres, et en un temps limité. Une formule exacte peut donc être inutilisable : les formules de Cramer, pour $50$ équations, demanderaient plus de $10^{60}$ opérations si l'on développe les déterminants.

**L'analyse numérique** cherche des méthodes qui donnent une **bonne approximation**, **rapidement**, avec une **erreur que l'on sait majorer**. On l'applique ici aux systèmes linéaires, puis aux valeurs propres, à l'interpolation, aux intégrales et aux équations.`,
    prerequis: [
      { id: 'L2-RED1', pour: 'valeurs propres et diagonalisation' },
      { id: 'L2-PRE', pour: 'matrices symétriques, orthogonales et définies positives' },
      { id: 'L3-ANN', pour: 'normes subordonnées d\'une matrice' },
      { id: 'L1-TAY', pour: 'formule de Taylor et théorème de Rolle' },
      { id: 'L2-EDO', pour: 'équations différentielles (dernière partie)' }
    ],
    objectives: [
      r`Calculer un conditionnement et majorer la propagation d'une erreur.`,
      r`Calculer une factorisation LU ou de Cholesky et l'utiliser pour résoudre un système.`,
      r`Étudier la convergence des méthodes de Jacobi, de Gauss-Seidel et de relaxation par le rayon spectral.`,
      r`Résoudre un système symétrique défini positif par la méthode du gradient.`,
      r`Approcher une valeur propre dominante et calculer des valeurs singulières.`,
      r`Construire un polynôme d'interpolation et démontrer la formule de l'erreur.`,
      r`Utiliser les formules des trapèzes et de Simpson avec leur erreur.`,
      r`Utiliser la méthode de Newton et les schémas d'Euler et de Runge-Kutta.`
    ],
    keyPoints: [
      {
        title: r`1. Le conditionnement : une petite erreur peut-elle devenir grande ?`,
        content: r`:::exemple Deux systèmes presque identiques
$$\begin{cases} x + y = 2 \\ x + 1{,}01\,y = 2{,}01 \end{cases}$$
$$\begin{cases} x + y = 2 \\ x + 1{,}01\,y = 2{,}02 \end{cases}$$
La solution du premier est $(1, 1)$. Celle du second est $(0, 2)$. On a changé une donnée de $0{,}5$ %, et la solution a changé de $100$ % !
:::

:::idee
Ce n'est pas la méthode de calcul qui est en cause : c'est le système lui-même qui est sensible. Le **conditionnement** mesure cette sensibilité.
:::

:::definition Conditionnement
Soit $A \in \text{GL}_n(\mathbb{R})$ et $\|\cdot\|$ une norme subordonnée. Le conditionnement de $A$ est
$$\kappa(A) = \|A\| \times \|A^{-1}\| \ge 1.$$
On le note aussi $\text{cond}(A)$.
:::

L'inégalité vient de $1 = \|I\| = \|AA^{-1}\| \le \|A\| \times \|A^{-1}\|$.

:::theoreme Propagation d'une erreur sur $b$
Soit $b \neq 0$. Si $Ax = b$ et $A(x + \delta x) = b + \delta b$, alors
$$\frac{\|\delta x\|}{\|x\|} \le \kappa(A)\,\frac{\|\delta b\|}{\|b\|}.$$
:::

:::demonstration
1. Par différence, $A\,\delta x = \delta b$, donc $\delta x = A^{-1}\delta b$ et $\|\delta x\| \le \|A^{-1}\| \times \|\delta b\|$.
2. De plus, $\|b\| = \|Ax\| \le \|A\| \times \|x\|$, donc $\dfrac{1}{\|x\|} \le \dfrac{\|A\|}{\|b\|}$.
3. On multiplie ces deux inégalités entre nombres positifs.
:::

:::exemple Retour au système de départ
On utilise la norme $\|\cdot\|_\infty$ : pour une matrice, c'est la plus grande somme des valeurs absolues d'une ligne.
$$\begin{gathered} A = \begin{pmatrix} 1 & 1 \\ 1 & 1{,}01 \end{pmatrix}, \\ A^{-1} = \begin{pmatrix} 101 & -100 \\ -100 & 100 \end{pmatrix}. \end{gathered}$$
Donc $\kappa_\infty(A) = 2{,}01 \times 201 \approx 404$. Une erreur relative peut être multipliée par $404$ au pire.
:::

:::propriete Norme 2, matrice symétrique définie positive
Si $A$ est symétrique définie positive, $\kappa_2(A) = \dfrac{\lambda_{\max}}{\lambda_{\min}}$, quotient de ses valeurs propres extrêmes.
:::

:::contre-exemple Le déterminant ne dit rien
$A = 0{,}1 \times I_{10}$ a un déterminant minuscule, $10^{-10}$. Pourtant $\kappa(A) = 0{,}1 \times 10 = 1$ : le conditionnement est parfait.
:::

:::question Si $\kappa(A) = 1\,000$ et si $b$ est connu avec $6$ chiffres significatifs, combien de chiffres de $x$ sont fiables au pire ?
L'erreur relative peut être multipliée par $10^3$ : on peut perdre environ $3$ chiffres. Il en reste donc environ $3$.
:::`
      },
      {
        title: r`2. Les méthodes directes : LU, Cholesky et QR`,
        content: r`:::idee
Un système **triangulaire** se résout tout de suite, ligne après ligne. On écrit donc $A$ comme un produit de matrices triangulaires (ou orthogonales), faciles à inverser.
:::

:::theoreme Factorisation LU
Soit $A$ inversible. Il existe une écriture $A = LU$, avec $L$ triangulaire inférieure à diagonale formée de $1$ et $U$ triangulaire supérieure, si et seulement si tous les **mineurs principaux dominants** de $A$ sont non nuls. Cette écriture est alors unique.
:::

Le mineur principal dominant d'ordre $k$ est le déterminant $\Delta_k$ du bloc formé des $k$ premières lignes et des $k$ premières colonnes.

:::exemple
On élimine avec $L_2 \leftarrow L_2 - 3L_1$. Le coefficient $3$ se range dans $L$ :
$$\begin{pmatrix} 2 & 1 \\ 6 & 5 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 3 & 1 \end{pmatrix}\begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}.$$
Résoudre $Ax = b$ revient à résoudre $Ly = b$ (de haut en bas), puis $Ux = y$ (de bas en haut).
:::

:::demonstration de l'unicité, et de la condition nécessaire
1. **Unicité.** Si $L_1U_1 = L_2U_2$, alors $L_2^{-1}L_1 = U_2U_1^{-1}$. Le membre de gauche est triangulaire inférieur à diagonale de $1$, celui de droite est triangulaire supérieur. Cette matrice est donc $I$ : $L_1 = L_2$ et $U_1 = U_2$.
2. **Mineurs non nuls.** Si $A = LU$, le bloc d'ordre $k$ de $A$ est le produit des blocs d'ordre $k$ de $L$ et de $U$. Donc $\Delta_k = u_{11} \times \dots \times u_{kk}$. Ce produit est non nul, car $U$ est inversible.

Réciproquement, si les $\Delta_k$ sont non nuls, l'élimination de Gauss ne rencontre jamais de pivot nul : elle fournit $L$ et $U$.
:::

:::contre-exemple Il faut parfois échanger des lignes
$\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ est inversible, mais $\Delta_1 = 0$ : elle n'a pas de factorisation LU. Pour toute matrice inversible, on peut toujours écrire $PA = LU$, où $P$ est une matrice de permutation.
:::

:::theoreme Factorisation de Cholesky
Si $A$ est **symétrique définie positive**, il existe une unique matrice $L$ triangulaire inférieure, à diagonale **strictement positive**, telle que $A = L\,L^\top$. Réciproquement, une telle écriture entraîne que $A$ est symétrique définie positive.
:::

La preuve de l'existence est l'objet du devoir « Existence et unicité de la factorisation de Cholesky ». Ici, $L^\top$ désigne la transposée de $L$, notée aussi $\,{}^tL$.

:::theoreme Factorisation QR
Toute matrice inversible s'écrit $A = QR$, avec $Q$ orthogonale et $R$ triangulaire supérieure. On l'obtient par le procédé de Gram-Schmidt, ou par des réflexions (Householder), numériquement plus stables.
:::

| Méthode | Pour quelles matrices ? | Coût, pour $n$ grand |
|:---|:---|:---|
| LU avec échanges | inversibles | environ $\frac{2}{3}n^3$ opérations |
| Cholesky | symétriques définies positives | environ $\frac{1}{3}n^3$ |
| QR (Householder) | toutes ; moindres carrés | environ $\frac{4}{3}n^3$ |

:::question On doit résoudre $Ax = b$ pour $100$ seconds membres $b$ différents. Faut-il refaire l'élimination à chaque fois ?
Non. On calcule $L$ et $U$ une seule fois. Ensuite, chaque second membre ne demande que deux systèmes triangulaires, soit environ $2n^2$ opérations.
:::`
      },
      {
        title: r`3. Les méthodes itératives : Jacobi et Gauss-Seidel`,
        content: r`:::idee
Pour une très grande matrice, surtout si elle contient beaucoup de zéros, on préfère partir d'une valeur approchée et l'**améliorer** étape par étape.
:::

On écrit $A = D - E - F$, où $D$ est la diagonale de $A$, $-E$ sa partie strictement inférieure et $-F$ sa partie strictement supérieure. On suppose les $a_{ii}$ non nuls.

:::definition Jacobi et Gauss-Seidel
Dans l'équation numéro $i$, on isole $x_i$.
• **Jacobi** : on utilise partout les anciennes valeurs.
$$x_i^{(k+1)} = \frac{1}{a_{ii}}\Big(b_i - \sum_{j \neq i} a_{ij}x_j^{(k)}\Big)$$
• **Gauss-Seidel** : on utilise les nouvelles valeurs dès qu'elles sont connues.
$$\begin{aligned} x_i^{(k+1)} = \frac{1}{a_{ii}}\Big(b_i &- \sum_{j < i} a_{ij}x_j^{(k+1)} \\ &- \sum_{j > i} a_{ij}x_j^{(k)}\Big) \end{aligned}$$
:::

:::exemple
Pour $4x + y = 6$ et $x + 3y = 7$, la solution est $(1, 2)$. On part de $(0, 0)$.

| Étape | Jacobi | Gauss-Seidel |
|:---|:---|:---|
| 1 | $(1{,}5 ; 2{,}333)$ | $(1{,}5 ; 1{,}833)$ |
| 2 | $(0{,}917 ; 1{,}833)$ | $(1{,}042 ; 1{,}986)$ |
| 3 | $(1{,}042 ; 2{,}028)$ | $(1{,}003 ; 1{,}999)$ |
:::

**Écriture matricielle.** Les deux méthodes ont la forme $x^{(k+1)} = Bx^{(k)} + c$.

• Jacobi : $B = J = D^{-1}(E + F)$.
• Gauss-Seidel : $B = G = (D - E)^{-1}F$.

La solution $x$ vérifie $x = Bx + c$. L'erreur $e_k = x^{(k)} - x$ vérifie donc $e_{k+1} = Be_k$, d'où $e_k = B^ke_0$.

:::definition Rayon spectral
$\rho(B)$ est le plus grand module des valeurs propres **complexes** de $B$.
:::

:::theoreme Critère de convergence
La méthode $x^{(k+1)} = Bx^{(k)} + c$ converge pour tout vecteur de départ si et seulement si $\rho(B) < 1$. À long terme, l'erreur est multipliée par environ $\rho(B)$ à chaque étape.
:::

:::demonstration
1. **Si $\rho(B) < 1$**, il existe une norme subordonnée telle que $\|B\| < 1$ (admis). Alors $\|e_k\| \le \|B\|^k\|e_0\| \to 0$.
2. **Si $\rho(B) \ge 1$**, soit $v \neq 0$ tel que $Bv = \lambda v$ avec $|\lambda| \ge 1$. Alors $B^kv = \lambda^kv$ ne tend pas vers $0$.
3. Si $v$ est complexe, $B^kv = B^k\,\text{Re}(v) + i\,B^k\,\text{Im}(v)$ : l'un des deux vecteurs réels $\text{Re}(v)$, $\text{Im}(v)$ donne une erreur de départ qui ne tend pas vers $0$.
:::

:::propriete Deux conditions suffisantes
• Si $A$ est à **diagonale strictement dominante**, c'est-à-dire $|a_{ii}| > \sum_{j \neq i} |a_{ij}|$ pour tout $i$, alors Jacobi et Gauss-Seidel convergent.
• Si $A$ est **symétrique définie positive**, alors Gauss-Seidel converge.
:::

Pour Jacobi, la première est immédiate : $\|J\|_\infty = \max\limits_i \sum\limits_{j \neq i} \frac{|a_{ij}|}{|a_{ii}|} < 1$.

:::contre-exemple
Pour $A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$, $J = \begin{pmatrix} 0 & -2 \\ -2 & 0 \end{pmatrix}$ a pour rayon spectral $2$. Jacobi diverge. Une matrice inversible ne suffit donc pas.
:::

:::question Pour $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$ avec $a, d \neq 0$, quel est le lien entre $\rho(J)$ et $\rho(G)$ ?
$J = \begin{pmatrix} 0 & -\frac{b}{a} \\ -\frac{c}{d} & 0 \end{pmatrix}$ a des valeurs propres de carré $\frac{bc}{ad}$. $G$ a pour valeurs propres $0$ et $\frac{bc}{ad}$. Donc $\rho(G) = \rho(J)^2$ : quand elles convergent, Gauss-Seidel va deux fois plus vite.
:::`
      },
      {
        title: r`4. La relaxation : accélérer Gauss-Seidel`,
        content: r`:::idee
Gauss-Seidel va dans la bonne direction, mais souvent pas assez loin. On **prolonge** chaque correction en la multipliant par un nombre $\omega$ un peu plus grand que $1$. Le gain peut être spectaculaire.
:::

:::definition Méthode de relaxation
Soit $\omega \neq 0$ un nombre fixé, le **paramètre de relaxation**. À chaque étape, pour chaque $i$, on calcule la valeur $\tilde{x}_i$ que donnerait Gauss-Seidel, puis
$$x_i^{(k+1)} = (1 - \omega)\,x_i^{(k)} + \omega\,\tilde{x}_i.$$
En anglais, la méthode s'appelle SOR (*successive over-relaxation*).
:::

• Pour $\omega = 1$, on retrouve Gauss-Seidel.
• Pour $\omega > 1$, on parle de **sur-relaxation** ; pour $\omega < 1$, de sous-relaxation.

**Écriture matricielle.** La méthode s'écrit
$$\begin{gathered} \left(\frac{1}{\omega}D - E\right)x^{(k+1)} \\ {} = \left(\Big(\frac{1}{\omega} - 1\Big)D + F\right)x^{(k)} + b. \end{gathered}$$
On note $\mathcal{L}_\omega$ la matrice d'itération correspondante.

:::theoreme Quels $\omega$ peut-on choisir ?
• **Condition nécessaire** : si la méthode converge pour tout départ, alors $0 < \omega < 2$.
• **Condition suffisante** (admise) : si $A$ est symétrique définie positive et $0 < \omega < 2$, la méthode converge.
:::

:::demonstration de la condition nécessaire
1. $\frac{1}{\omega}D - E$ est triangulaire, de déterminant $\frac{1}{\omega^n}\det D$. De même, $\left(\frac{1}{\omega} - 1\right)D + F$ a pour déterminant $\left(\frac{1 - \omega}{\omega}\right)^n\det D$.
2. Donc $\det\mathcal{L}_\omega = (1 - \omega)^n$.
3. Le déterminant est le produit des $n$ valeurs propres, donc $|1 - \omega|^n \le \rho(\mathcal{L}_\omega)^n$ et $\rho(\mathcal{L}_\omega) \ge |1 - \omega|$.
4. Si la méthode converge, $\rho(\mathcal{L}_\omega) < 1$, donc $|1 - \omega| < 1$, c'est-à-dire $0 < \omega < 2$.
:::

:::theoreme Meilleur paramètre, pour une matrice tridiagonale (admis)
Si $A$ est tridiagonale et symétrique définie positive, alors $\rho(G) = \rho(J)^2$, et le meilleur paramètre est
$$\omega^{\ast} = \frac{2}{1 + \sqrt{1 - \rho(J)^2}}.$$
On a alors $\rho(\mathcal{L}_{\omega^{\ast}}) = \omega^{\ast} - 1$.
:::

:::exemple
Pour $A = \begin{pmatrix} 2 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 2 \end{pmatrix}$, on trouve $\rho(J) = \frac{\sqrt{2}}{2}$ et $\rho(G) = \frac{1}{2}$ (voir les méthodes). Donc $\omega^{\ast} = 4 - 2\sqrt{2} \approx 1{,}17$ et $\rho(\mathcal{L}_{\omega^{\ast}}) \approx 0{,}17$.
:::

<svg class="geo-svg-figure" viewBox="0 0 420 250" width="420" height="250" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Rayon spectral de la méthode de relaxation en fonction de oméga, pour la matrice 3 fois 3 de l'exemple. Il vaut 1 pour oméga égal à 0, un demi pour oméga égal à 1, puis descend très vite jusqu'à 0,17 pour oméga égal à 1,17, et remonte en ligne droite jusqu'à 1 pour oméga égal à 2." xmlns="http://www.w3.org/2000/svg"><line x1="45" y1="204" x2="402" y2="204" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><line x1="45" y1="10" x2="45" y2="204" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><line x1="45" y1="23" x2="385" y2="23" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.4" stroke-dasharray="5 4"/><path d="M45 23 L46.7 23.6 L48.3 24.1 L50 24.6 L51.6 25.1 L53.3 25.7 L55 26.2 L56.6 26.8 L58.3 27.3 L59.9 27.9 L61.6 28.4 L63.3 29 L64.9 29.5 L66.6 30.1 L68.2 30.7 L69.9 31.2 L71.6 31.8 L73.2 32.4 L74.9 33 L76.5 33.6 L78.2 34.2 L79.9 34.8 L81.5 35.4 L83.2 36 L84.8 36.6 L86.5 37.2 L88.2 37.9 L89.8 38.5 L91.5 39.1 L93.1 39.8 L94.8 40.4 L96.5 41.1 L98.1 41.7 L99.8 42.4 L101.4 43.1 L103.1 43.7 L104.8 44.4 L106.4 45.1 L108.1 45.8 L109.7 46.5 L111.4 47.2 L113 47.9 L114.7 48.6 L116.4 49.4 L118 50.1 L119.7 50.8 L121.3 51.6 L123 52.3 L124.7 53.1 L126.3 53.9 L128 54.6 L129.6 55.4 L131.3 56.2 L133 57 L134.6 57.8 L136.3 58.6 L137.9 59.5 L139.6 60.3 L141.3 61.1 L142.9 62 L144.6 62.8 L146.2 63.7 L147.9 64.6 L149.6 65.5 L151.2 66.4 L152.9 67.3 L154.5 68.2 L156.2 69.2 L157.9 70.1 L159.5 71.1 L161.2 72 L162.8 73 L164.5 74 L166.2 75 L167.8 76 L169.5 77.1 L171.1 78.1 L172.8 79.2 L174.5 80.3 L176.1 81.4 L177.8 82.5 L179.4 83.6 L181.1 84.8 L182.8 85.9 L184.4 87.1 L186.1 88.3 L187.7 89.5 L189.4 90.8 L191.1 92 L192.7 93.3 L194.4 94.6 L196 96 L197.7 97.3 L199.4 98.7 L201 100.2 L202.7 101.6 L204.3 103.1 L206 104.6 L207.7 106.2 L209.3 107.7 L211 109.4 L212.6 111.1 L214.3 112.8 L216 114.5 L217.6 116.4 L219.3 118.3 L220.9 120.2 L222.6 122.2 L224.3 124.3 L225.9 126.5 L227.6 128.8 L229.2 131.2 L230.9 133.7 L232.5 136.4 L234.2 139.3 L235.9 142.4 L237.5 145.8 L239.2 149.6 L240.8 154.1 L242.5 159.9 L244.2 173 L244.2 173 L251.2 165.5 L258.3 158 L265.3 150.5 L272.3 143 L279.4 135.5 L286.4 128 L293.5 120.5 L300.5 113 L307.5 105.5 L314.6 98 L321.6 90.5 L328.7 83 L335.7 75.5 L342.8 68 L349.8 60.5 L356.8 53 L363.9 45.5 L370.9 38 L378 30.5 L385 23" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6" stroke-linejoin="round"/><line x1="215" y1="204" x2="215" y2="113.5" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="3 4"/><line x1="45" y1="113.5" x2="215" y2="113.5" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="3 4"/><line x1="244.2" y1="204" x2="244.2" y2="173" stroke="var(--fig-vert, #047857)" stroke-width="1.4" stroke-dasharray="3 4"/><circle cx="215" cy="113.5" r="5" fill="var(--fig-orange, #b45309)" stroke="var(--fig-orange, #b45309)" stroke-width="1.5"/><circle cx="244.2" cy="173" r="5" fill="var(--fig-vert, #047857)" stroke="var(--fig-vert, #047857)" stroke-width="1.5"/><text x="38" y="28" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-rouge, #dc2626)" text-anchor="end">1</text><text x="38" y="118.5" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="end">0,5</text><text x="38" y="209" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="end">0</text><text x="211" y="223" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-orange, #b45309)" text-anchor="middle" font-weight="700">1</text><text x="248.2" y="223" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-vert, #047857)" text-anchor="middle" font-weight="700">1,17</text><text x="385" y="223" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">2</text><text x="300" y="238" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)">valeur de ω</text><text x="205" y="79.5" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-orange, #b45309)" text-anchor="start" font-weight="700">Gauss-Seidel</text><text x="258.2" y="182.3" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-vert, #047857)" font-weight="700">meilleur ω</text><text x="60" y="158.5" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-bleu, #2563eb)" font-weight="700">rayon spectral</text></svg>

La même matrice existe en taille $n$ : des $2$ sur la diagonale, des $-1$ juste au-dessus et juste au-dessous. Voici le nombre approximatif d'étapes pour diviser l'erreur par $10^6$.

| Méthode | $n = 3$ | $n = 50$ |
|:---|:---|:---|
| Jacobi | $40$ | $7\,280$ |
| Gauss-Seidel | $20$ | $3\,640$ |
| Relaxation avec $\omega^{\ast}$ | $8$ | $112$ |
` + py(`def relaxation(A, b, omega, eps=1e-6):
    n = len(b)
    x = [0.0] * n
    etapes = 0
    ecart = 1
    while ecart > eps:
        ecart = 0
        for i in range(n):
            s = sum(A[i][j] * x[j]
                    for j in range(n) if j != i)
            gs = (b[i] - s) / A[i][i]
            y = (1 - omega) * x[i] + omega * gs
            ecart = max(ecart, abs(y - x[i]))
            x[i] = y
        etapes = etapes + 1
    return x, etapes

A = [[2, -1, 0], [-1, 2, -1], [0, -1, 2]]
b = [1, 0, 1]
print(relaxation(A, b, 1))      # 21 étapes
print(relaxation(A, b, 1.17))   # 12 étapes`) + r`
La solution exacte est $(1, 1, 1)$. Dans ce programme, la valeur calculée remplace aussitôt l'ancienne dans la liste $x$ : c'est bien le principe de Gauss-Seidel.

:::attention
La boucle ne se termine que si la méthode converge. Un petit écart entre deux étapes ne garantit pas non plus une petite erreur : si $\rho(B)$ est proche de $1$, la suite avance lentement tout en étant loin de la limite.
:::

:::question Que se passe-t-il si l'on choisit $\omega = 2{,}5$ ?
$\rho(\mathcal{L}_\omega) \ge |1 - 2{,}5| = 1{,}5 > 1$ : la méthode ne converge pas, quelle que soit la matrice.
:::`
      },
      {
        title: r`5. La méthode du gradient : descendre vers la solution`,
        content: r`Dans cette partie, $A$ est **symétrique définie positive**.

:::propriete Résoudre, c'est minimiser
On pose $J(x) = \dfrac{1}{2}\langle Ax, x \rangle - \langle b, x \rangle$. Alors $\nabla J(x) = Ax - b$, et $J$ a un unique minimum, atteint à la solution $x^{\ast}$ de $Ax = b$.
:::

:::demonstration
On développe, en utilisant la symétrie de $A$ :
$$\begin{aligned} J(x + h) ={} & J(x) + \langle Ax - b, h \rangle \\ &+ \frac{1}{2}\langle Ah, h \rangle. \end{aligned}$$
1. Le terme linéaire en $h$ donne le gradient : $\nabla J(x) = Ax - b$.
2. Pour $x = x^{\ast}$, ce terme est nul : $J(x^{\ast} + h) - J(x^{\ast}) = \frac{1}{2}\langle Ah, h \rangle > 0$ si $h \neq 0$. C'est l'unique minimum.
:::

:::idee
Le gradient indique la direction de la plus forte **montée**. On avance donc dans la direction opposée, $r = b - Ax$, appelée **résidu**.
:::

:::definition Méthode du gradient
On pose $r_k = b - Ax_k$ et $x_{k+1} = x_k + \alpha_k r_k$.
• **Pas fixe** : $\alpha_k = \alpha$ ne change pas.
• **Pas optimal** : $\alpha_k = \dfrac{\|r_k\|^2}{\langle Ar_k, r_k \rangle}$ rend $J(x_{k+1})$ minimal dans la direction $r_k$.
:::

:::theoreme Convergence à pas fixe
La méthode converge pour tout $x_0$ si et seulement si $0 < \alpha < \dfrac{2}{\lambda_{\max}}$. Le meilleur pas fixe est
$$\alpha^{\ast} = \frac{2}{\lambda_{\min} + \lambda_{\max}}.$$
L'erreur est alors multipliée à chaque étape par au plus $\dfrac{\kappa - 1}{\kappa + 1}$, avec $\kappa = \kappa_2(A)$.
:::

:::demonstration
1. L'erreur vérifie $e_{k+1} = (I - \alpha A)e_k$. La matrice $I - \alpha A$ est symétrique, de valeurs propres $1 - \alpha\lambda_i$.
2. Il y a convergence si et seulement si $|1 - \alpha\lambda_i| < 1$ pour tout $i$, c'est-à-dire $0 < \alpha\lambda_i < 2$. La condition la plus forte est donnée par $\lambda_{\max}$.
3. Le rayon spectral est $\max(|1 - \alpha\lambda_{\min}|, |1 - \alpha\lambda_{\max}|)$. Il est minimal quand ces deux nombres sont égaux, soit $1 - \alpha\lambda_{\min} = \alpha\lambda_{\max} - 1$, donc $\alpha = \alpha^{\ast}$.
4. Il vaut alors $1 - \alpha^{\ast}\lambda_{\min} = \dfrac{\lambda_{\max} - \lambda_{\min}}{\lambda_{\max} + \lambda_{\min}} = \dfrac{\kappa - 1}{\kappa + 1}$.
:::

:::exemple
Pour des valeurs propres $1$ et $10$ : $\alpha^{\ast} = \frac{2}{11}$ et le facteur vaut $\frac{9}{11} \approx 0{,}82$. Pour $\kappa = 1\,000$, il vaut environ $0{,}998$ : la méthode devient très lente.
:::

**Pourquoi un mauvais conditionnement ralentit-il ?** Les lignes de niveau de $J$ sont des ellipses très allongées, et les étapes font un zigzag. À pas optimal, deux résidus successifs sont orthogonaux.

<svg class="geo-svg-figure" viewBox="0 0 420 205" width="420" height="205" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Lignes de niveau de J : des ellipses allongées, de centre la solution. Les étapes du gradient à pas optimal forment un zigzag. Chaque segment part perpendiculairement à la ligne de niveau, et deux segments successifs sont perpendiculaires." xmlns="http://www.w3.org/2000/svg"><path d="M391.6 106 L391 99.7 L389.2 93.5 L386.2 87.4 L382.1 81.3 L376.7 75.4 L370.3 69.8 L362.8 64.3 L354.3 59.1 L344.8 54.2 L334.4 49.5 L323.1 45.3 L311.1 41.4 L298.4 37.9 L285 34.9 L271 32.2 L256.7 30.1 L241.9 28.4 L226.9 27.2 L211.6 26.4 L196.3 26.2 L181 26.4 L165.7 27.2 L150.7 28.4 L135.9 30.1 L121.6 32.2 L107.6 34.9 L94.3 37.9 L81.5 41.4 L69.5 45.3 L58.2 49.5 L47.8 54.2 L38.3 59.1 L29.8 64.3 L22.3 69.8 L15.9 75.4 L10.6 81.3 L6.4 87.4 L3.4 93.5 L1.6 99.7 L1 106 L1.6 112.2 L3.4 118.5 L6.4 124.6 L10.6 130.6 L15.9 136.5 L22.3 142.2 L29.8 147.7 L38.3 152.9 L47.8 157.8 L58.2 162.4 L69.5 166.7 L81.5 170.6 L94.3 174 L107.6 177.1 L121.6 179.7 L135.9 181.9 L150.7 183.6 L165.7 184.8 L181 185.6 L196.3 185.8 L211.6 185.6 L226.9 184.8 L241.9 183.6 L256.7 181.9 L271 179.7 L285 177.1 L298.4 174 L311.1 170.6 L323.1 166.7 L334.4 162.4 L344.8 157.8 L354.3 152.9 L362.8 147.7 L370.3 142.2 L376.7 136.5 L382.1 130.6 L386.2 124.6 L389.2 118.5 L391 112.2 L391.6 106 Z" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-linejoin="round"/><path d="M335.8 106 L335.4 101.5 L334.1 97.1 L332 92.7 L329 88.4 L325.2 84.2 L320.6 80.1 L315.3 76.2 L309.2 72.5 L302.4 69 L294.9 65.7 L286.9 62.6 L278.3 59.9 L269.2 57.4 L259.6 55.2 L249.7 53.3 L239.4 51.8 L228.9 50.6 L218.1 49.7 L207.2 49.2 L196.3 49 L185.4 49.2 L174.5 49.7 L163.7 50.6 L153.2 51.8 L142.9 53.3 L133 55.2 L123.4 57.4 L114.3 59.9 L105.7 62.6 L97.7 65.7 L90.2 69 L83.4 72.5 L77.4 76.2 L72 80.1 L67.4 84.2 L63.6 88.4 L60.6 92.7 L58.5 97.1 L57.2 101.5 L56.8 106 L57.2 110.5 L58.5 114.9 L60.6 119.3 L63.6 123.6 L67.4 127.8 L72 131.9 L77.4 135.8 L83.4 139.5 L90.2 143 L97.7 146.3 L105.7 149.3 L114.3 152.1 L123.4 154.6 L133 156.8 L142.9 158.7 L153.2 160.2 L163.7 161.4 L174.5 162.3 L185.4 162.8 L196.3 163 L207.2 162.8 L218.1 162.3 L228.9 161.4 L239.4 160.2 L249.7 158.7 L259.6 156.8 L269.2 154.6 L278.3 152.1 L286.9 149.3 L294.9 146.3 L302.4 143 L309.2 139.5 L315.3 135.8 L320.6 131.9 L325.2 127.8 L329 123.6 L332 119.3 L334.1 114.9 L335.4 110.5 L335.8 106 Z" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-linejoin="round"/><path d="M295.9 106 L295.6 102.8 L294.7 99.6 L293.2 96.5 L291.1 93.4 L288.4 90.4 L285.1 87.5 L281.3 84.7 L276.9 82 L272.1 79.5 L266.8 77.2 L261 75 L254.9 73 L248.4 71.3 L241.5 69.7 L234.4 68.4 L227.1 67.3 L219.6 66.4 L211.9 65.8 L204.1 65.4 L196.3 65.3 L188.5 65.4 L180.7 65.8 L173 66.4 L165.5 67.3 L158.2 68.4 L151.1 69.7 L144.2 71.3 L137.7 73 L131.6 75 L125.8 77.2 L120.5 79.5 L115.7 82 L111.3 84.7 L107.5 87.5 L104.2 90.4 L101.5 93.4 L99.4 96.5 L97.9 99.6 L97 102.8 L96.7 106 L97 109.2 L97.9 112.4 L99.4 115.5 L101.5 118.6 L104.2 121.6 L107.5 124.5 L111.3 127.3 L115.7 129.9 L120.5 132.4 L125.8 134.8 L131.6 136.9 L137.7 138.9 L144.2 140.7 L151.1 142.3 L158.2 143.6 L165.5 144.7 L173 145.6 L180.7 146.2 L188.5 146.6 L196.3 146.7 L204.1 146.6 L211.9 146.2 L219.6 145.6 L227.1 144.7 L234.4 143.6 L241.5 142.3 L248.4 140.7 L254.9 138.9 L261 136.9 L266.8 134.8 L272.1 132.4 L276.9 129.9 L281.3 127.3 L285.1 124.5 L288.4 121.6 L291.1 118.6 L293.2 115.5 L294.7 112.4 L295.6 109.2 L295.9 106 Z" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-linejoin="round"/><path d="M377.1 75.8 L325.5 127.5 L288.6 90.6 L262.2 117 L243.4 98.1 L229.9 111.6 L220.3 102 L213.5 108.8" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2" stroke-linejoin="round"/><circle cx="377.1" cy="75.8" r="3.6" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><circle cx="325.5" cy="127.5" r="3.6" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><circle cx="288.6" cy="90.6" r="3.6" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><circle cx="262.2" cy="117" r="3.6" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><circle cx="243.4" cy="98.1" r="3.6" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><circle cx="196.3" cy="106" r="4.5" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5"/><text x="383.1" y="69.8" font-family="system-ui, sans-serif" font-size="15" fill="var(--fig-bleu, #2563eb)" font-weight="700">x</text><text x="392.1" y="73.8" font-family="system-ui, sans-serif" font-size="13" fill="var(--fig-bleu, #2563eb)" font-weight="700">0</text><text x="191.3" y="128" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-rouge, #dc2626)" text-anchor="end" font-weight="700">solution</text></svg>

:::remarque Gradient conjugué
On remplace les résidus par des directions $d_k$ telles que $\langle Ad_i, d_j \rangle = 0$ pour $i \neq j$. En calcul exact, la solution est atteinte en **au plus $n$ étapes**. C'est la méthode de référence pour les grandes matrices symétriques définies positives.
:::

:::question Pour $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$, quels pas fixes conviennent ? Quel est le meilleur ?
Les valeurs propres sont $1$ et $3$. Il faut $0 < \alpha < \frac{2}{3}$. Le meilleur pas est $\frac{2}{1 + 3} = \frac{1}{2}$, avec un facteur $\frac{3 - 1}{3 + 1} = \frac{1}{2}$.
:::`
      },
      {
        title: r`6. Valeurs propres et valeurs singulières`,
        content: r`:::idee
Quand on applique $A$ un grand nombre de fois à un vecteur, la composante associée à la plus grande valeur propre finit par écraser les autres.
:::

:::theoreme Puissance itérée
Soit $A$ diagonalisable sur $\mathbb{R}$, de valeurs propres $|\lambda_1| > |\lambda_2| \ge \dots \ge |\lambda_n|$. Soit $x_0$ un vecteur dont la composante sur $v_1$, vecteur propre associé à $\lambda_1$, est non nulle. On pose
$$x_{k+1} = \frac{Ax_k}{\|Ax_k\|}.$$
Alors la direction de $x_k$ tend vers celle de $v_1$, avec une erreur en $\left|\dfrac{\lambda_2}{\lambda_1}\right|^k$. De plus, le **quotient de Rayleigh** $\dfrac{\langle Ax_k, x_k \rangle}{\langle x_k, x_k \rangle}$ tend vers $\lambda_1$.
:::

:::demonstration
On écrit $x_0 = \sum c_iv_i$ avec $c_1 \neq 0$. Alors $x_k$ est colinéaire à
$$A^kx_0 = \lambda_1^k\left(c_1v_1 + \sum_{i \ge 2} c_i\left(\frac{\lambda_i}{\lambda_1}\right)^kv_i\right).$$
Comme $\left|\frac{\lambda_i}{\lambda_1}\right| < 1$ pour $i \ge 2$, la somme tend vers $0$ : il ne reste que la direction de $v_1$.
:::

:::exemple
$A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$ et $x_0 = (1, 0)$. Sans normaliser, on obtient $(2, 1)$, $(5, 4)$, $(14, 13)$. La direction tend vers $(1, 1)$. Pour $(5, 4)$, le quotient de Rayleigh vaut $\frac{14 \times 5 + 13 \times 4}{5^2 + 4^2} = \frac{122}{41} \approx 2{,}98$, déjà proche de $\lambda_1 = 3$.
:::

Si $A$ est symétrique, le quotient de Rayleigh converge deux fois plus vite, en $\left|\frac{\lambda_2}{\lambda_1}\right|^{2k}$.

Une matrice rectangulaire n'a pas de valeurs propres. Il existe pourtant une décomposition valable pour **toutes** les matrices.

:::theoreme Décomposition en valeurs singulières (SVD)
Toute matrice $A \in \mathcal{M}_{m,n}(\mathbb{R})$ de rang $p$ s'écrit $A = U\Sigma V^\top$, où $U$ et $V$ sont orthogonales et $\Sigma$ est « diagonale », de coefficients
$$\sigma_1 \ge \sigma_2 \ge \dots \ge \sigma_p > 0,$$
suivis de zéros. Les $\sigma_i$ sont les **valeurs singulières** non nulles de $A$ : les racines carrées des valeurs propres non nulles de la matrice symétrique positive $A^\top A$.
:::

:::propriete Conséquences
• $\|A\|_2 = \sigma_1$. Si $A$ est carrée et inversible, $\kappa_2(A) = \dfrac{\sigma_1}{\sigma_n}$.
• **Eckart-Young** (admis) : $A_k = \sum\limits_{i \le k} \sigma_i\,u_iv_i^\top$ est une meilleure approximation de $A$ parmi les matrices de rang au plus $k$, et $\|A - A_k\|_2 = \sigma_{k+1}$. C'est le principe de la compression d'images.
:::

:::exemple
Pour $A = \begin{pmatrix} 3 & 0 \\ 4 & 5 \end{pmatrix}$, $A^\top A = \begin{pmatrix} 25 & 20 \\ 20 & 25 \end{pmatrix}$ a pour valeurs propres $45$ et $5$. Donc $\sigma_1 = 3\sqrt{5}$, $\sigma_2 = \sqrt{5}$ et $\kappa_2(A) = 3$. Contrôle : $\sigma_1\sigma_2 = 15 = |\det A|$.
:::

:::contre-exemple Valeurs propres et valeurs singulières diffèrent
$\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ a pour seule valeur propre $1$, mais ses valeurs singulières sont $\dfrac{\sqrt{5} + 1}{2}$ et $\dfrac{\sqrt{5} - 1}{2}$.
:::

:::question Peut-on lire le rang de $A$ sur ses valeurs singulières ?
Oui : le rang est le nombre de valeurs singulières non nulles, car $U$ et $V$ sont inversibles et $\Sigma$ a ce rang.
:::`
      },
      {
        title: r`7. L'interpolation : passer par des points`,
        content: r`:::theoreme Polynôme d'interpolation de Lagrange
Soit $x_0, \dots, x_n$ des nombres **distincts** et $y_0, \dots, y_n$ des valeurs. Il existe un **unique** polynôme $P$ de degré au plus $n$ tel que $P(x_i) = y_i$ pour tout $i$. C'est
$$P = \sum_{i=0}^n y_iL_i, \qquad L_i(x) = \prod_{j \neq i} \frac{x - x_j}{x_i - x_j}.$$
:::

:::demonstration
1. **Existence.** $L_i(x_i) = 1$ et $L_i(x_j) = 0$ pour $j \neq i$. Donc la somme convient.
2. **Unicité.** La différence de deux solutions est de degré au plus $n$ et s'annule en $n + 1$ points : elle est nulle.
:::

:::propriete Forme de Newton
On peut écrire
$$\begin{aligned} P(x) ={} & d_0 + d_1(x - x_0) \\ &+ d_2(x - x_0)(x - x_1) + \dots \\ &+ d_n(x - x_0)\cdots(x - x_{n-1}). \end{aligned}$$
Le coefficient $d_k$ se note $f[x_0, \dots, x_k]$ : c'est une **différence divisée**. On les calcule de proche en proche, avec $f[x_i] = y_i$. Le nombre $f[x_i, \dots, x_{i+k}]$ est le quotient de
$$f[x_{i+1}, \dots, x_{i+k}] - f[x_i, \dots, x_{i+k-1}]$$
par $x_{i+k} - x_i$.

Avantage : ajouter un point ne demande qu'un terme de plus.
:::

:::exemple
Points $(0, 1)$, $(1, 2)$, $(2, 5)$. $f[0, 1] = 1$, $f[1, 2] = 3$ et $f[0, 1, 2] = \frac{3 - 1}{2} = 1$. Donc $P(x) = 1 + x + x(x - 1) = x^2 + 1$.
:::

:::theoreme Erreur d'interpolation
Soit $f \in \mathcal{C}^{n+1}([a ; b])$ et $P$ son polynôme d'interpolation en des points distincts $x_0, \dots, x_n$ de $[a ; b]$. Pour tout $x \in [a ; b]$, il existe $\xi_x \in [a ; b]$ tel que
$$f(x) - P(x) = \frac{f^{(n+1)}(\xi_x)}{(n+1)!}\,\pi(x),$$
où $\pi(x) = (x - x_0)\cdots(x - x_n)$. Plus précisément, $\xi_x$ est dans le plus petit intervalle contenant $x$ et tous les $x_i$.
:::

:::demonstration
1. Si $x$ est l'un des $x_i$, les deux membres sont nuls. On suppose désormais $\pi(x) \neq 0$.
2. On pose $K = \dfrac{f(x) - P(x)}{\pi(x)}$ et, pour $t \in [a ; b]$, $\varphi(t) = f(t) - P(t) - K\pi(t)$.
3. $\varphi$ s'annule en chaque $x_i$, et aussi en $x$ par choix de $K$ : cela fait $n + 2$ points distincts.
4. **Théorème de Rolle.** Entre deux zéros de $\varphi$, il y a un zéro de $\varphi'$. Donc $\varphi'$ a au moins $n + 1$ zéros, $\varphi''$ au moins $n$, et ainsi de suite. Finalement, $\varphi^{(n+1)}$ s'annule en un point $\xi_x$.
5. $P^{(n+1)} = 0$ car $P$ est de degré au plus $n$, et $\pi^{(n+1)} = (n+1)!$. Donc $0 = f^{(n+1)}(\xi_x) - K(n+1)!$, ce qui donne $K$.
:::

**Plus de points, est-ce toujours mieux ?** Non. La figure montre $f(x) = \dfrac{1}{1 + 25x^2}$ et deux polynômes de degré $10$.

<svg class="geo-svg-figure" viewBox="0 0 420 282" width="420" height="282" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="La fonction 1 sur 1 plus 25 x au carré entre moins 1 et 1, et deux polynômes d'interpolation de degré 10. Avec des points régulièrement espacés, le polynôme oscille et dépasse 1,9 près des bords. Avec les points de Tchebychev, il reste proche de la fonction." xmlns="http://www.w3.org/2000/svg"><line x1="25" y1="186.3" x2="398" y2="186.3" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><line x1="210" y1="10" x2="210" y2="225" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><path d="M30 183 L31.2 141.7 L32.4 107.8 L33.6 80.5 L34.8 59.1 L36 42.8 L37.2 31.1 L38.4 23.4 L39.6 19.1 L40.8 17.8 L42 19.1 L43.2 22.4 L44.4 27.6 L45.6 34.1 L46.8 41.9 L48 50.5 L49.2 59.8 L50.4 69.6 L51.6 79.6 L52.8 89.8 L54 99.9 L55.2 109.9 L56.4 119.7 L57.6 129.1 L58.8 138.1 L60 146.7 L61.2 154.7 L62.4 162.2 L63.6 169.1 L64.8 175.5 L66 181.2 L67.2 186.4 L68.4 191 L69.6 195 L70.8 198.4 L72 201.3 L73.2 203.6 L74.4 205.5 L75.6 206.8 L76.8 207.8 L78 208.3 L79.2 208.4 L80.4 208.2 L81.6 207.7 L82.8 206.8 L84 205.8 L85.2 204.4 L86.4 203 L87.6 201.3 L88.8 199.5 L90 197.6 L91.2 195.6 L92.4 193.6 L93.6 191.5 L94.8 189.4 L96 187.3 L97.2 185.3 L98.4 183.3 L99.6 181.4 L100.8 179.5 L102 177.7 L103.2 176 L104.4 174.4 L105.6 172.9 L106.8 171.6 L108 170.3 L109.2 169.2 L110.4 168.2 L111.6 167.3 L112.8 166.6 L114 166 L115.2 165.4 L116.4 165 L117.6 164.8 L118.8 164.6 L120 164.5 L121.2 164.5 L122.4 164.6 L123.6 164.7 L124.8 164.9 L126 165.2 L127.2 165.5 L128.4 165.9 L129.6 166.3 L130.8 166.7 L132 167.1 L133.2 167.6 L134.4 168 L135.6 168.4 L136.8 168.8 L138 169.1 L139.2 169.4 L140.4 169.7 L141.6 169.9 L142.8 170 L144 170.1 L145.2 170.1 L146.4 170 L147.6 169.8 L148.8 169.6 L150 169.2 L151.2 168.8 L152.4 168.2 L153.6 167.6 L154.8 166.9 L156 166.1 L157.2 165.1 L158.4 164.1 L159.6 163 L160.8 161.8 L162 160.5 L163.2 159.1 L164.4 157.6 L165.6 156 L166.8 154.4 L168 152.7 L169.2 150.9 L170.4 149.1 L171.6 147.2 L172.8 145.3 L174 143.3 L175.2 141.3 L176.4 139.3 L177.6 137.2 L178.8 135.1 L180 133.1 L181.2 131 L182.4 128.9 L183.6 126.9 L184.8 124.9 L186 122.9 L187.2 121 L188.4 119.1 L189.6 117.2 L190.8 115.5 L192 113.8 L193.2 112.1 L194.4 110.6 L195.6 109.2 L196.8 107.8 L198 106.5 L199.2 105.4 L200.4 104.3 L201.6 103.4 L202.8 102.6 L204 101.9 L205.2 101.3 L206.4 100.9 L207.6 100.6 L208.8 100.4 L210 100.3 L211.2 100.4 L212.4 100.6 L213.6 100.9 L214.8 101.3 L216 101.9 L217.2 102.6 L218.4 103.4 L219.6 104.3 L220.8 105.4 L222 106.5 L223.2 107.8 L224.4 109.2 L225.6 110.6 L226.8 112.1 L228 113.8 L229.2 115.5 L230.4 117.2 L231.6 119.1 L232.8 121 L234 122.9 L235.2 124.9 L236.4 126.9 L237.6 128.9 L238.8 131 L240 133.1 L241.2 135.1 L242.4 137.2 L243.6 139.3 L244.8 141.3 L246 143.3 L247.2 145.3 L248.4 147.2 L249.6 149.1 L250.8 150.9 L252 152.7 L253.2 154.4 L254.4 156 L255.6 157.6 L256.8 159.1 L258 160.5 L259.2 161.8 L260.4 163 L261.6 164.1 L262.8 165.1 L264 166.1 L265.2 166.9 L266.4 167.6 L267.6 168.2 L268.8 168.8 L270 169.2 L271.2 169.6 L272.4 169.8 L273.6 170 L274.8 170.1 L276 170.1 L277.2 170 L278.4 169.9 L279.6 169.7 L280.8 169.4 L282 169.1 L283.2 168.8 L284.4 168.4 L285.6 168 L286.8 167.6 L288 167.1 L289.2 166.7 L290.4 166.3 L291.6 165.9 L292.8 165.5 L294 165.2 L295.2 164.9 L296.4 164.7 L297.6 164.6 L298.8 164.5 L300 164.5 L301.2 164.6 L302.4 164.8 L303.6 165 L304.8 165.4 L306 166 L307.2 166.6 L308.4 167.3 L309.6 168.2 L310.8 169.2 L312 170.3 L313.2 171.6 L314.4 172.9 L315.6 174.4 L316.8 176 L318 177.7 L319.2 179.5 L320.4 181.4 L321.6 183.3 L322.8 185.3 L324 187.3 L325.2 189.4 L326.4 191.5 L327.6 193.6 L328.8 195.6 L330 197.6 L331.2 199.5 L332.4 201.3 L333.6 203 L334.8 204.4 L336 205.8 L337.2 206.8 L338.4 207.7 L339.6 208.2 L340.8 208.4 L342 208.3 L343.2 207.8 L344.4 206.8 L345.6 205.5 L346.8 203.6 L348 201.3 L349.2 198.4 L350.4 195 L351.6 191 L352.8 186.4 L354 181.2 L355.2 175.5 L356.4 169.1 L357.6 162.2 L358.8 154.7 L360 146.7 L361.2 138.1 L362.4 129.1 L363.6 119.7 L364.8 109.9 L366 99.9 L367.2 89.8 L368.4 79.6 L369.6 69.6 L370.8 59.8 L372 50.5 L373.2 41.9 L374.4 34.1 L375.6 27.6 L376.8 22.4 L378 19.1 L379.2 17.8 L380.4 19.1 L381.6 23.4 L382.8 31.1 L384 42.8 L385.2 59.1 L386.4 80.5 L387.6 107.8 L388.8 141.7 L390 183" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2" stroke-dasharray="6 4" stroke-linejoin="round"/><path d="M30 186.8 L31.5 183.5 L33 181.3 L34.5 179.8 L36 179.1 L37.5 178.8 L39 178.9 L40.5 179.4 L42 180 L43.5 180.8 L45 181.6 L46.5 182.5 L48 183.3 L49.5 184 L51 184.7 L52.5 185.2 L54 185.6 L55.5 185.9 L57 186.1 L58.5 186.1 L60 186 L61.5 185.8 L63 185.4 L64.5 185 L66 184.5 L67.5 183.9 L69 183.2 L70.5 182.5 L72 181.7 L73.5 180.9 L75 180.1 L76.5 179.3 L78 178.6 L79.5 177.8 L81 177.1 L82.5 176.4 L84 175.8 L85.5 175.2 L87 174.7 L88.5 174.3 L90 173.9 L91.5 173.6 L93 173.4 L94.5 173.2 L96 173.1 L97.5 173.1 L99 173.2 L100.5 173.3 L102 173.5 L103.5 173.7 L105 174 L106.5 174.3 L108 174.7 L109.5 175.1 L111 175.5 L112.5 175.9 L114 176.3 L115.5 176.7 L117 177.1 L118.5 177.5 L120 177.8 L121.5 178.1 L123 178.4 L124.5 178.6 L126 178.7 L127.5 178.8 L129 178.7 L130.5 178.7 L132 178.5 L133.5 178.2 L135 177.8 L136.5 177.4 L138 176.8 L139.5 176.1 L141 175.3 L142.5 174.5 L144 173.5 L145.5 172.3 L147 171.1 L148.5 169.8 L150 168.4 L151.5 166.9 L153 165.2 L154.5 163.5 L156 161.7 L157.5 159.8 L159 157.9 L160.5 155.8 L162 153.7 L163.5 151.6 L165 149.4 L166.5 147.1 L168 144.8 L169.5 142.5 L171 140.2 L172.5 137.8 L174 135.5 L175.5 133.1 L177 130.8 L178.5 128.5 L180 126.3 L181.5 124.1 L183 121.9 L184.5 119.8 L186 117.8 L187.5 115.8 L189 114 L190.5 112.2 L192 110.5 L193.5 108.9 L195 107.5 L196.5 106.2 L198 105 L199.5 103.9 L201 102.9 L202.5 102.1 L204 101.5 L205.5 101 L207 100.6 L208.5 100.4 L210 100.3 L211.5 100.4 L213 100.6 L214.5 101 L216 101.5 L217.5 102.1 L219 102.9 L220.5 103.9 L222 105 L223.5 106.2 L225 107.5 L226.5 108.9 L228 110.5 L229.5 112.2 L231 114 L232.5 115.8 L234 117.8 L235.5 119.8 L237 121.9 L238.5 124.1 L240 126.3 L241.5 128.5 L243 130.8 L244.5 133.1 L246 135.5 L247.5 137.8 L249 140.2 L250.5 142.5 L252 144.8 L253.5 147.1 L255 149.4 L256.5 151.6 L258 153.7 L259.5 155.8 L261 157.9 L262.5 159.8 L264 161.7 L265.5 163.5 L267 165.2 L268.5 166.9 L270 168.4 L271.5 169.8 L273 171.1 L274.5 172.3 L276 173.5 L277.5 174.5 L279 175.3 L280.5 176.1 L282 176.8 L283.5 177.4 L285 177.8 L286.5 178.2 L288 178.5 L289.5 178.7 L291 178.7 L292.5 178.8 L294 178.7 L295.5 178.6 L297 178.4 L298.5 178.1 L300 177.8 L301.5 177.5 L303 177.1 L304.5 176.7 L306 176.3 L307.5 175.9 L309 175.5 L310.5 175.1 L312 174.7 L313.5 174.3 L315 174 L316.5 173.7 L318 173.5 L319.5 173.3 L321 173.2 L322.5 173.1 L324 173.1 L325.5 173.2 L327 173.4 L328.5 173.6 L330 173.9 L331.5 174.3 L333 174.7 L334.5 175.2 L336 175.8 L337.5 176.4 L339 177.1 L340.5 177.8 L342 178.6 L343.5 179.3 L345 180.1 L346.5 180.9 L348 181.7 L349.5 182.5 L351 183.2 L352.5 183.9 L354 184.5 L355.5 185 L357 185.4 L358.5 185.8 L360 186 L361.5 186.1 L363 186.1 L364.5 185.9 L366 185.6 L367.5 185.2 L369 184.7 L370.5 184 L372 183.3 L373.5 182.5 L375 181.6 L376.5 180.8 L378 180 L379.5 179.4 L381 178.9 L382.5 178.8 L384 179.1 L385.5 179.8 L387 181.3 L388.5 183.5 L390 186.8" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="2" stroke-linejoin="round"/><path d="M30 183 L32.2 182.9 L34.5 182.8 L36.8 182.7 L39 182.7 L41.3 182.6 L43.5 182.5 L45.8 182.4 L48 182.3 L50.3 182.1 L52.5 182 L54.7 181.9 L57 181.8 L59.3 181.7 L61.5 181.5 L63.8 181.4 L66 181.2 L68.3 181.1 L70.5 180.9 L72.8 180.8 L75 180.6 L77.3 180.4 L79.5 180.2 L81.8 180 L84 179.8 L86.3 179.6 L88.5 179.4 L90.8 179.1 L93 178.9 L95.3 178.6 L97.5 178.3 L99.7 178 L102 177.7 L104.3 177.4 L106.5 177 L108.8 176.6 L111 176.3 L113.3 175.8 L115.5 175.4 L117.8 174.9 L120 174.4 L122.2 173.9 L124.5 173.3 L126.8 172.8 L129 172.1 L131.3 171.4 L133.5 170.7 L135.8 169.9 L138 169.1 L140.3 168.2 L142.5 167.3 L144.8 166.2 L147 165.1 L149.3 163.9 L151.5 162.7 L153.8 161.3 L156 159.8 L158.3 158.3 L160.5 156.5 L162.8 154.7 L165 152.7 L167.3 150.6 L169.5 148.3 L171.8 145.9 L174 143.3 L176.3 140.5 L178.5 137.6 L180.8 134.5 L183 131.3 L185.3 127.9 L187.5 124.5 L189.8 121 L192 117.5 L194.3 114.1 L196.5 110.9 L198.8 108 L201 105.4 L203.3 103.2 L205.5 101.6 L207.8 100.6 L210 100.3 L212.3 100.6 L214.5 101.6 L216.8 103.2 L219 105.4 L221.3 108 L223.5 110.9 L225.7 114.1 L228 117.5 L230.3 121 L232.5 124.5 L234.8 127.9 L237 131.3 L239.3 134.5 L241.5 137.6 L243.8 140.5 L246 143.3 L248.2 145.9 L250.5 148.3 L252.8 150.6 L255 152.7 L257.3 154.7 L259.5 156.5 L261.8 158.3 L264 159.8 L266.3 161.3 L268.5 162.7 L270.8 163.9 L273 165.1 L275.3 166.2 L277.5 167.3 L279.8 168.2 L282 169.1 L284.3 169.9 L286.5 170.7 L288.8 171.4 L291 172.1 L293.3 172.8 L295.5 173.3 L297.8 173.9 L300 174.4 L302.3 174.9 L304.5 175.4 L306.8 175.8 L309 176.3 L311.3 176.6 L313.5 177 L315.8 177.4 L318 177.7 L320.3 178 L322.5 178.3 L324.8 178.6 L327 178.9 L329.3 179.1 L331.5 179.4 L333.8 179.6 L336 179.8 L338.3 180 L340.5 180.2 L342.8 180.4 L345 180.6 L347.3 180.8 L349.5 180.9 L351.8 181.1 L354 181.2 L356.3 181.4 L358.5 181.5 L360.8 181.7 L363 181.8 L365.3 181.9 L367.5 182 L369.8 182.1 L372 182.3 L374.3 182.4 L376.5 182.5 L378.8 182.6 L381 182.7 L383.3 182.7 L385.5 182.8 L387.8 182.9 L390 183" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="2.6" stroke-linejoin="round"/><circle cx="30" cy="183" r="3.2" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5"/><circle cx="66" cy="181.2" r="3.2" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5"/><circle cx="102" cy="177.7" r="3.2" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5"/><circle cx="138" cy="169.1" r="3.2" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5"/><circle cx="174" cy="143.3" r="3.2" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5"/><circle cx="210" cy="100.3" r="3.2" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5"/><circle cx="246" cy="143.3" r="3.2" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5"/><circle cx="282" cy="169.1" r="3.2" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5"/><circle cx="318" cy="177.7" r="3.2" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5"/><circle cx="354" cy="181.2" r="3.2" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5"/><circle cx="390" cy="183" r="3.2" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5"/><text x="216" y="94.3" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">1</text><text x="393" y="204.3" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">1</text><text x="28" y="204.3" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">−1</text><line x1="30" y1="245" x2="56" y2="245" stroke="var(--text-main, #0f172a)" stroke-width="2.6"/><text x="62" y="250" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">fonction</text><line x1="150" y1="245" x2="176" y2="245" stroke="var(--fig-rouge, #dc2626)" stroke-width="2" stroke-dasharray="6 4"/><text x="182" y="250" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-rouge, #dc2626)">points régulièrement espacés</text><line x1="150" y1="268" x2="176" y2="268" stroke="var(--fig-vert, #047857)" stroke-width="2"/><text x="182" y="273" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-vert, #047857)">points de Tchebychev</text></svg>

:::contre-exemple Phénomène de Runge
Avec des points régulièrement espacés, l'erreur maximale sur $[-1 ; 1]$ dépasse $1{,}9$ pour le degré $10$, et elle tend vers $+\infty$ avec le degré.
:::

:::remarque Points de Tchebychev
Les points $x_k = \cos\left(\dfrac{(2k+1)\pi}{2n+2}\right)$, pour $0 \le k \le n$, rendent minimal le maximum de $|\pi|$ sur $[-1 ; 1]$ : il vaut alors $2^{-n}$. Ils sont plus serrés près des bords.
:::

:::question On interpole un polynôme $f$ de degré $3$ en $4$ points distincts. Quelle est l'erreur ?
Elle est nulle. $f$ est lui-même un polynôme de degré au plus $3$ qui convient, donc $P = f$ par unicité. On le voit aussi avec la formule : $f^{(4)} = 0$.
:::`
      },
      {
        title: r`8. Calculer une intégrale : trapèzes, Simpson, Gauss`,
        content: r`:::idee
On remplace $f$ par un polynôme d'interpolation, facile à intégrer. Avec deux points, on obtient un trapèze. Avec trois points, une parabole.
:::

:::definition Degré d'exactitude
Une formule $\int_a^b f \approx \sum w_if(x_i)$ est de degré d'exactitude $m$ si elle est exacte pour tous les polynômes de degré au plus $m$, mais pas pour $x^{m+1}$.
:::

:::theoreme Trapèzes et Simpson
On note $h = b - a$ et $c = \frac{a + b}{2}$ le milieu.
• **Trapèzes** (degré $1$) : $\displaystyle\int_a^b f \approx \frac{h}{2}\big(f(a) + f(b)\big)$. Si $f \in \mathcal{C}^2$, l'erreur est $-\dfrac{h^3}{12}f''(\xi)$, avec $\xi \in [a ; b]$.
• **Simpson** (degré $3$) : $\displaystyle\int_a^b f \approx \frac{h}{6}\big(f(a) + 4f(c) + f(b)\big)$. Si $f \in \mathcal{C}^4$, l'erreur est $-\dfrac{h^5}{2880}f^{(4)}(\xi)$.

L'erreur est ici : intégrale exacte moins valeur approchée.
:::

:::demonstration de l'erreur des trapèzes
1. Soit $P$ le polynôme de degré $1$ qui interpole $f$ en $a$ et $b$. La valeur approchée est $\int_a^b P$.
2. D'après la partie 7, $f(x) - P(x) = \frac{1}{2}f''(\xi_x)(x - a)(x - b)$. Soit $m$ et $M$ le minimum et le maximum de $f''$ sur $[a ; b]$.
3. $(x - a)(x - b) \le 0$ et $\int_a^b (x - a)(x - b)\,dx = -\frac{h^3}{6}$. En encadrant $f''(\xi_x)$ entre $m$ et $M$, puis en intégrant :
$$-\frac{h^3}{12}M \le \int_a^b (f - P) \le -\frac{h^3}{12}m.$$
4. L'erreur s'écrit donc $-\frac{h^3}{12}\mu$ avec $\mu \in [m ; M]$. Par le théorème des valeurs intermédiaires, $\mu = f''(\xi)$ pour un certain $\xi$.
:::

:::exemple
$\displaystyle\int_0^1 e^x\,dx = e - 1 \approx 1{,}71828$.
• Trapèzes : $\frac{1 + e}{2} \approx 1{,}85914$.
• Simpson : $\frac{1 + 4e^{0{,}5} + e}{6} \approx 1{,}71886$, bien plus précis avec un seul calcul de plus.
:::

:::propriete Méthodes composites
On découpe $[a ; b]$ en $N$ intervalles de longueur $H = \frac{b - a}{N}$ et on applique la formule sur chacun. L'erreur est, en valeur absolue, au plus :
• $\dfrac{(b - a)H^2}{12}\max|f''|$ pour les trapèzes ;
• $\dfrac{(b - a)H^4}{2880}\max|f^{(4)}|$ pour Simpson.

Si l'on double $N$, l'erreur est environ divisée par $4$ pour les trapèzes et par $16$ pour Simpson.
:::

:::propriete Formules de Gauss
Avec $n + 1$ points bien choisis (les racines du polynôme de Legendre de degré $n + 1$), on atteint le degré d'exactitude maximal : $2n + 1$. Avec deux points :
$$\int_{-1}^1 f \approx f\left(-\frac{1}{\sqrt{3}}\right) + f\left(\frac{1}{\sqrt{3}}\right).$$
Cette formule est exacte jusqu'au degré $3$.
:::

:::question Combien de trapèzes suffisent pour calculer $\int_0^1 e^x\,dx$ à $10^{-4}$ près ?
Ici $\max|f''| = e$. Il suffit que $\frac{e}{12N^2} \le 10^{-4}$, donc $N^2 \ge \frac{e \times 10^4}{12} \approx 2265{,}2$. On prend $N = 48$.
:::`
      },
      {
        title: r`9. Équations et équations différentielles : Newton, Euler, Runge-Kutta`,
        content: r`:::idee
Pour résoudre $f(x) = 0$, on remplace la courbe par sa **tangente** au point actuel. Le point où cette tangente coupe l'axe des abscisses devient la nouvelle approximation.
:::

:::theoreme Méthode de Newton
On pose $x_{k+1} = x_k - \dfrac{f(x_k)}{f'(x_k)}$. Soit $f$ de classe $\mathcal{C}^2$ et $\ell$ une racine **simple**, c'est-à-dire $f(\ell) = 0$ et $f'(\ell) \neq 0$. Si $x_0$ est assez proche de $\ell$, la suite converge vers $\ell$, et il existe $C$ tel que
$$|x_{k+1} - \ell| \le C\,|x_k - \ell|^2.$$
On dit que la convergence est **quadratique**.
:::

:::demonstration
1. Près de $\ell$, $f'$ ne s'annule pas. La formule de Taylor entre $x_k$ et $\ell$ donne $0 = f(\ell) = f(x_k) + (\ell - x_k)f'(x_k) + \frac{(\ell - x_k)^2}{2}f''(\xi)$.
2. On divise par $f'(x_k)$ et on réarrange : $x_{k+1} - \ell = \dfrac{f''(\xi)}{2f'(x_k)}(x_k - \ell)^2$.
3. Sur un petit intervalle fermé centré en $\ell$, ce quotient est borné par une constante $C$. Si de plus $C\,|x_0 - \ell| \le \frac{1}{2}$, l'écart est au moins divisé par $2$ à chaque étape : la suite reste dans l'intervalle et converge.
:::

:::exemple Calculer $\sqrt{2}$
Avec $f(x) = x^2 - 2$, on trouve $x_{k+1} = \frac{1}{2}\left(x_k + \frac{2}{x_k}\right)$. En partant de $1$ : $1{,}5$, puis $1{,}4167$, puis $1{,}414216$. L'erreur passe de $9 \times 10^{-2}$ à $2 \times 10^{-3}$, puis $2 \times 10^{-6}$ : le nombre de chiffres exacts double à peu près à chaque étape.
:::

:::contre-exemple Racine multiple
Pour $f(x) = x^2$, on obtient $x_{k+1} = \frac{x_k}{2}$ : la convergence est seulement linéaire.
:::

**Équations différentielles.** On veut approcher la solution de $y' = f(t, y)$, $y(t_0) = y_0$, où $f$ est lipschitzienne en $y$. On avance avec un pas $h$ : $t_{n+1} = t_n + h$.

:::definition Deux schémas
• **Euler explicite** : on suit la tangente. $y_{n+1} = y_n + h\,f(t_n, y_n)$. Il est d'ordre $1$ : l'erreur sur un intervalle fixé est en $O(h)$.
• **Runge-Kutta classique (RK4)** : on combine quatre pentes. Il est d'ordre $4$ : l'erreur est en $O(h^4)$, si $f$ est assez régulière.
:::
` + py(`def rk4(f, t, y, h, n):
    for _ in range(n):
        k1 = f(t, y)
        k2 = f(t + h/2, y + h/2 * k1)
        k3 = f(t + h/2, y + h/2 * k2)
        k4 = f(t + h, y + h * k3)
        y = y + h/6 * (k1 + 2*k2 + 2*k3 + k4)
        t = t + h
    return y

print(rk4(lambda t, y: y, 0, 1, 0.1, 10))  # 2.7182797...`) + r`
<svg class="geo-svg-figure" viewBox="0 0 420 275" width="420" height="275" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Solution exponentielle de y prime égale y entre 0 et 2, et deux approximations avec un pas de 0,5. Les points de la méthode d'Euler restent nettement en dessous de la courbe. Ceux de la méthode de Runge-Kutta d'ordre 4 sont sur la courbe." xmlns="http://www.w3.org/2000/svg"><line x1="35" y1="217" x2="398" y2="217" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><line x1="40" y1="8" x2="40" y2="222" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><path d="M40 190 L44 189.3 L48 188.6 L52.1 187.9 L56.1 187.2 L60.1 186.4 L64.1 185.7 L68.2 184.9 L72.2 184.1 L76.2 183.2 L80.2 182.4 L84.3 181.5 L88.3 180.6 L92.3 179.7 L96.3 178.7 L100.4 177.8 L104.4 176.8 L108.4 175.7 L112.4 174.7 L116.5 173.6 L120.5 172.5 L124.5 171.4 L128.5 170.2 L132.6 169.1 L136.6 167.9 L140.6 166.6 L144.6 165.3 L148.7 164 L152.7 162.7 L156.7 161.3 L160.7 159.9 L164.8 158.5 L168.8 157 L172.8 155.4 L176.8 153.9 L180.9 152.3 L184.9 150.7 L188.9 149 L192.9 147.3 L197 145.5 L201 143.7 L205 141.8 L209 139.9 L213 138 L217.1 136 L221.1 133.9 L225.1 131.8 L229.1 129.7 L233.2 127.4 L237.2 125.2 L241.2 122.9 L245.2 120.5 L249.3 118 L253.3 115.5 L257.3 113 L261.3 110.3 L265.4 107.6 L269.4 104.8 L273.4 102 L277.4 99.1 L281.5 96.1 L285.5 93.1 L289.5 89.9 L293.5 86.7 L297.6 83.4 L301.6 80 L305.6 76.5 L309.6 73 L313.7 69.3 L317.7 65.6 L321.7 61.8 L325.7 57.8 L329.8 53.8 L333.8 49.7 L337.8 45.5 L341.8 41.1 L345.9 36.7 L349.9 32.1 L353.9 27.4 L357.9 22.6 L362 17.7" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="2.4" stroke-linejoin="round"/><path d="M40 190 L120.5 176.5 L201 156.3 L281.5 126 L362 80.4" fill="none" stroke="var(--fig-orange, #b45309)" stroke-width="2" stroke-dasharray="6 4" stroke-linejoin="round"/><circle cx="120.5" cy="176.5" r="4" fill="var(--fig-orange, #b45309)" stroke="var(--fig-orange, #b45309)" stroke-width="1.5"/><circle cx="201" cy="156.3" r="4" fill="var(--fig-orange, #b45309)" stroke="var(--fig-orange, #b45309)" stroke-width="1.5"/><circle cx="281.5" cy="126" r="4" fill="var(--fig-orange, #b45309)" stroke="var(--fig-orange, #b45309)" stroke-width="1.5"/><circle cx="362" cy="80.4" r="4" fill="var(--fig-orange, #b45309)" stroke="var(--fig-orange, #b45309)" stroke-width="1.5"/><circle cx="40" cy="190" r="4.5" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><circle cx="120.5" cy="172.5" r="4.5" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><circle cx="201" cy="143.7" r="4.5" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><circle cx="281.5" cy="96.2" r="4.5" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><circle cx="362" cy="17.8" r="4.5" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><line x1="120.5" y1="213" x2="120.5" y2="221" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="120.5" y="236" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">0,5</text><line x1="201" y1="213" x2="201" y2="221" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="201" y="236" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">1</text><line x1="281.5" y1="213" x2="281.5" y2="221" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="281.5" y="236" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">1,5</text><line x1="362" y1="213" x2="362" y2="221" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="362" y="236" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">2</text><text x="33" y="195" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="end">1</text><line x1="45" y1="258" x2="71" y2="258" stroke="var(--text-main, #0f172a)" stroke-width="2.4"/><text x="77" y="263" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">solution</text><circle cx="170" cy="258" r="4.5" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><text x="180" y="263" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-bleu, #2563eb)">RK4</text><line x1="245" y1="258" x2="271" y2="258" stroke="var(--fig-orange, #b45309)" stroke-width="2" stroke-dasharray="6 4"/><circle cx="258" cy="258" r="4" fill="var(--fig-orange, #b45309)" stroke="var(--fig-orange, #b45309)" stroke-width="1.5"/><text x="277" y="263" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-orange, #b45309)">Euler</text></svg>

:::exemple
Pour $y' = y$, $y(0) = 1$, la valeur exacte en $1$ est $e \approx 2{,}71828$. Avec $h = 0{,}1$ : Euler donne $1{,}1^{10} \approx 2{,}594$ et RK4 donne $2{,}718280$.
:::

:::attention Problèmes raides
Pour $y' = -50y$, la solution tend vers $0$. Euler explicite donne $y_{n+1} = (1 - 50h)y_n$. Si $h = 0{,}05$, le facteur vaut $-1{,}5$ : le résultat explose. Il faut $h < 0{,}04$. Le schéma d'Euler **implicite**, $y_{n+1} = y_n + h\,f(t_{n+1}, y_{n+1})$, n'a pas ce défaut.
:::

:::question Avec Euler, on divise le pas par $10$. Que devient l'erreur ? Et avec RK4 ?
Avec Euler (ordre $1$), l'erreur est environ divisée par $10$. Avec RK4 (ordre $4$), elle est environ divisée par $10^4$, tant que les erreurs d'arrondi restent négligeables.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Choisir une méthode de résolution selon la matrice',
        example: r`Quelle méthode choisir pour $Ax = b$ dans chacun de ces cas ? (a) $A$ de taille $30$, quelconque et inversible. (b) $A$ de taille $30$, symétrique définie positive. (c) $A$ symétrique définie positive de taille $10^6$, avec cinq coefficients non nuls par ligne.`,
        steps: [
          r`**Regarder la taille et le nombre de zéros.** Petite matrice pleine : méthode directe. Très grande matrice creuse : méthode itérative, car une factorisation remplirait les zéros et coûterait trop cher en mémoire.`,
          r`**Regarder la symétrie.** Si $A$ est symétrique, tester si elle est définie positive (critère de Sylvester, valeurs propres ou succès de Cholesky).`,
          r`**Cas (a).** Factorisation LU **avec échanges de lignes** : environ $\frac{2}{3} \times 30^3 = 18\,000$ opérations.`,
          r`**Cas (b).** Cholesky : deux fois moins de calculs, et stable sans échange.`,
          r`**Cas (c).** Gradient conjugué, ou relaxation. Chaque étape ne coûte que quelques millions d'opérations.`,
          r`**Contrôler.** Vérifier une condition de convergence pour une méthode itérative. Estimer $\kappa(A)$ : s'il est grand, aucune méthode ne donnera une solution très précise.`
        ]
      },
      {
        title: r`Méthode : Résoudre un système par la factorisation de Cholesky`,
        example: r`Résoudre $Ax = b$ avec $A = \begin{pmatrix} 4 & 2 \\ 2 & 10 \end{pmatrix}$ et $b = \begin{pmatrix} 6 \\ 18 \end{pmatrix}$.`,
        steps: [
          r`**Vérifier l'hypothèse.** $A$ est symétrique, $\Delta_1 = 4 > 0$ et $\Delta_2 = \det A = 36 > 0$ : elle est définie positive (critère de Sylvester).`,
          r`**Calculer $L$ colonne par colonne.** $\ell_{11} = \sqrt{4} = 2$, $\ell_{21} = \dfrac{2}{\ell_{11}} = 1$ et $\ell_{22} = \sqrt{10 - \ell_{21}^2} = 3$. Donc $L = \begin{pmatrix} 2 & 0 \\ 1 & 3 \end{pmatrix}$.`,
          r`**Résoudre $Ly = b$ de haut en bas.** $2y_1 = 6$, puis $y_1 + 3y_2 = 18$ : $y = (3, 5)$.`,
          r`**Résoudre $L^\top x = y$ de bas en haut.** $3x_2 = 5$, puis $2x_1 + x_2 = 3$ : $x = \left(\dfrac{2}{3}, \dfrac{5}{3}\right)$.`,
          r`**Contrôle.** $4 \times \dfrac{2}{3} + 2 \times \dfrac{5}{3} = 6$ et $2 \times \dfrac{2}{3} + 10 \times \dfrac{5}{3} = 18$.`
        ]
      },
      {
        title: 'Méthode : Étudier la convergence de Jacobi et de Gauss-Seidel',
        example: r`Étudier ces deux méthodes pour $A = \begin{pmatrix} 2 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 2 \end{pmatrix}$.`,
        steps: [
          r`**Chercher une condition suffisante.** $A$ est symétrique, avec $\Delta_1 = 2$, $\Delta_2 = 3$, $\Delta_3 = 4$ : elle est définie positive, donc Gauss-Seidel converge. La diagonale n'est pas **strictement** dominante ($2 = 1 + 1$ à la ligne 2) : pour Jacobi, il faut calculer.`,
          r`**Jacobi.** $J = \dfrac{1}{2}\begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}$, de valeurs propres $0$ et $\pm\dfrac{\sqrt{2}}{2}$. Donc $\rho(J) \approx 0{,}707 < 1$ : Jacobi converge.`,
          r`**Gauss-Seidel.** Pour éviter de calculer $(D - E)^{-1}$, on résout $\det(\lambda(D - E) - F) = 0$. On trouve $8\lambda^3 - 4\lambda^2 = 4\lambda^2(2\lambda - 1) = 0$, donc $\rho(G) = \dfrac{1}{2}$.`,
          r`**Comparer.** $\rho(G) = \rho(J)^2$ : une étape de Gauss-Seidel vaut environ deux étapes de Jacobi.`,
          r`**Conclusion.** Pour gagner un chiffre exact, il faut environ $\dfrac{\ln 10}{-\ln\rho}$ étapes : $6{,}6$ pour Jacobi et $3{,}3$ pour Gauss-Seidel. La relaxation avec $\omega^{\ast} \approx 1{,}17$ fait mieux : $1{,}3$.`
        ]
      },
      {
        title: 'Méthode : Construire un polynôme d\'interpolation et majorer l\'erreur',
        example: r`Interpoler $\sin$ aux points $0$, $h$, $2h$ avec $h = \dfrac{\pi}{4}$, puis majorer l'erreur sur $\left[0 ; \dfrac{\pi}{2}\right]$.`,
        steps: [
          r`**Calculer les différences divisées.** $f[0] = 0$, $f[0, h] = \dfrac{\sqrt{2}}{2h}$, $f[h, 2h] = \dfrac{2 - \sqrt{2}}{2h}$ et $f[0, h, 2h] = \dfrac{1 - \sqrt{2}}{2h^2}$.`,
          r`**Écrire la forme de Newton.** $P(x) = \dfrac{\sqrt{2}}{2h}x + \dfrac{1 - \sqrt{2}}{2h^2}x(x - h)$. Contrôle : $P(2h) = \sqrt{2} + (1 - \sqrt{2}) = 1 = \sin\dfrac{\pi}{2}$.`,
          r`**Majorer la dérivée.** $|\sin'''| \le 1$.`,
          r`**Majorer $|x(x - h)(x - 2h)|$.** Son maximum sur $[0 ; 2h]$ est $\dfrac{2h^3}{3\sqrt{3}}$, atteint en $x = h \pm \dfrac{h}{\sqrt{3}}$.`,
          r`**Conclusion.** $|\sin x - P(x)| \le \dfrac{1}{6} \times \dfrac{2h^3}{3\sqrt{3}} = \dfrac{h^3}{9\sqrt{3}} \approx 0{,}031$. Contrôle en $\dfrac{\pi}{8}$ : $P \approx 0{,}4053$ et $\sin\dfrac{\pi}{8} \approx 0{,}3827$, soit un écart de $0{,}023$.`
        ]
      }
    ],
    traps: [
      r`Cholesky exige une matrice symétrique **définie positive**. Pour $\begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$, l'algorithme échoue : $\ell_{22}^2 = 1 - 4 < 0$.`,
      r`Jacobi et Gauss-Seidel ne convergent pas pour toute matrice inversible. Il faut vérifier $\rho(B) < 1$ ou une condition suffisante.`,
      r`Dans la relaxation, $0 < \omega < 2$ est nécessaire. Ce n'est suffisant que sous une hypothèse sur $A$, par exemple symétrique définie positive.`,
      r`Un petit déterminant ne signifie pas un mauvais conditionnement : pour $A = 0{,}1 \times I_{10}$, $\det A = 10^{-10}$ mais $\kappa(A) = 1$.`,
      r`Valeurs singulières et valeurs propres diffèrent en général.`,
      r`Augmenter le nombre de points régulièrement espacés n'améliore pas toujours l'interpolation (phénomène de Runge).`,
      r`Pour une racine multiple, Newton ne converge que linéairement. Si $x_0$ est loin de la racine, la méthode peut aussi diverger.`
    ],
    recap: [
      r`$\kappa(A) = \|A\| \times \|A^{-1}\| \ge 1$ majore le facteur d'amplification des erreurs relatives.`,
      r`$A = LU$ si et seulement si les mineurs principaux dominants sont non nuls ($A$ inversible). $A = LL^\top$ pour $A$ symétrique définie positive.`,
      r`$x^{(k+1)} = Bx^{(k)} + c$ converge pour tout départ si et seulement si $\rho(B) < 1$.`,
      r`Relaxation : $x_i \leftarrow (1 - \omega)x_i + \omega\tilde{x}_i$, avec $0 < \omega < 2$. $\omega = 1$ donne Gauss-Seidel.`,
      r`Gradient à pas fixe : convergence si et seulement si $0 < \alpha < \frac{2}{\lambda_{\max}}$ ; meilleur pas $\frac{2}{\lambda_{\min} + \lambda_{\max}}$.`,
      r`Valeurs singulières : racines carrées des valeurs propres de $A^\top A$. $\|A\|_2 = \sigma_1$.`,
      r`Erreur d'interpolation : $\frac{f^{(n+1)}(\xi_x)}{(n+1)!}(x - x_0)\cdots(x - x_n)$.`,
      r`Trapèzes composites : erreur en $H^2$. Simpson : en $H^4$. Euler : en $h$. RK4 : en $h^4$.`,
      r`Newton : $x_{k+1} = x_k - \frac{f(x_k)}{f'(x_k)}$, convergence quadratique près d'une racine simple.`
    ],
    flashcards: [
      { q: r`Quel est l'ordre de convergence de la méthode de Newton pour une racine simple ?`, a: r`Ordre $2$ (convergence quadratique locale), si $f$ est de classe $\mathcal{C}^2$ et $f'(\ell) \neq 0$.` },
      { q: r`Quelle est la condition de convergence du gradient à pas fixe, pour $A$ symétrique définie positive ?`, a: r`$0 < \alpha < \frac{2}{\lambda_{\max}}$. Le meilleur pas fixe est $\alpha^{\ast} = \frac{2}{\lambda_{\min} + \lambda_{\max}}$.` },
      { q: r`Comment définit-on la méthode de relaxation de paramètre $\omega$ ?`, a: r`$x_i^{(k+1)} = (1 - \omega)x_i^{(k)} + \omega\tilde{x}_i$, où $\tilde{x}_i$ est la valeur donnée par Gauss-Seidel.` },
      { q: r`Pourquoi faut-il $0 < \omega < 2$ dans la relaxation ?`, a: r`$\det\mathcal{L}_\omega = (1 - \omega)^n$, donc $\rho(\mathcal{L}_\omega) \ge |1 - \omega|$, qui doit être strictement inférieur à $1$.` },
      { q: r`Que calcule la méthode de la puissance itérée ?`, a: r`La valeur propre de plus grand module, si elle est strictement dominante, et un vecteur propre associé. L'erreur est en $\left|\frac{\lambda_2}{\lambda_1}\right|^k$.` },
      { q: r`Quel est le lien entre les valeurs singulières et la norme 2 ?`, a: r`$\|A\|_2 = \sigma_1$, la plus grande. Pour $A$ inversible, $\kappa_2(A) = \frac{\sigma_1}{\sigma_n}$.` },
      { q: r`Quel est le degré d'exactitude de la méthode de Simpson ?`, a: r`$3$ : elle est exacte pour tout polynôme de degré au plus $3$.` },
      { q: r`Donner la formule de l'erreur d'interpolation de Lagrange.`, a: r`$f(x) - P(x) = \frac{f^{(n+1)}(\xi_x)}{(n+1)!}\prod_{i=0}^n (x - x_i)$. On la démontre avec le théorème de Rolle appliqué à $\varphi = f - P - K\pi$, qui a $n + 2$ zéros.` },
      { q: r`Quel est le critère de convergence d'une méthode itérative linéaire ?`, a: r`$x_{k+1} = Bx_k + c$ converge pour tout $x_0$ si et seulement si $\rho(B) < 1$.` },
      { q: r`Quand la factorisation de Cholesky existe-t-elle ?`, a: r`Si et seulement si $A$ est symétrique définie positive. Elle est unique si l'on impose une diagonale strictement positive.` }
    ]
  };
})();
