/**
 * Cours L3-SER : séries entières. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L3-SER'] = {
    title: 'Séries entières, rayon de convergence et fonctions analytiques',
    domain: 'Analyse Complexe',
    intro: r`Un polynôme est facile à calculer, à dériver et à intégrer. **Une série entière est un « polynôme de degré infini »** : une somme $a_0 + a_1 z + a_2 z^2 + \dots$ Elle permet d'écrire l'exponentielle, le sinus ou le logarithme avec les quatre opérations.

**La question centrale :** pour quels $z$ cette somme infinie a-t-elle un sens ? La réponse est très simple : à l'intérieur d'un disque. Dans ce disque, on peut calculer presque comme avec un polynôme. Tout se complique seulement sur le bord.`,
    prerequis: [
      { id: 'L3-SDF', pour: 'convergence normale et dérivation terme à terme' },
      { id: 'L2-SER', pour: 'séries numériques, règle de d\'Alembert et séries alternées' },
      { id: 'L1-TAY', pour: 'formules de Taylor' }
    ],
    objectives: [
      r`Énoncer et démontrer le lemme d'Abel, puis définir le rayon de convergence.`,
      r`Calculer un rayon de convergence par comparaison, avec la règle de d'Alembert ou la formule de Hadamard.`,
      r`Dériver et intégrer une série entière terme à terme à l'intérieur du disque.`,
      r`Connaître les développements usuels et en déduire d'autres.`,
      r`Résoudre une équation différentielle avec une série entière.`,
      r`Étudier le bord du disque et appliquer le théorème radial d'Abel.`,
      r`Définir une fonction analytique et énoncer le principe des zéros isolés.`
    ],
    keyPoints: [
      {
        title: r`1. Pourquoi un disque ? Le lemme d'Abel`,
        content: r`:::definition Série entière
Soit $(a_n)$ une suite de nombres complexes. La **série entière** de coefficients $a_n$ est la série de fonctions $\displaystyle\sum_{n \ge 0} a_n z^n$, où $z \in \mathbb{C}$.
:::

:::idee
Si les termes $a_n z_0^n$ restent bornés en un point $z_0$, alors en un point $z$ **plus proche de $0$** on gagne un facteur $\left|\frac{z}{z_0}\right|^n$, qui décroît comme une suite géométrique. La série y converge donc très bien.
:::

:::lemme Lemme d'Abel
Soit $z_0 \neq 0$ tel que la suite $(a_n z_0^n)$ soit **bornée**. Alors, pour tout $\rho$ tel que $0 \le \rho < |z_0|$, la série $\sum a_n z^n$ converge **normalement** sur le disque fermé $\overline{D}(0, \rho)$.

En particulier, elle converge absolument pour tout $z$ tel que $|z| < |z_0|$.
:::

:::demonstration
1. Par hypothèse, il existe $M$ tel que $|a_n z_0^n| \le M$ pour tout $n$.
2. On pose $q = \dfrac{\rho}{|z_0|} < 1$. Pour $|z| \le \rho$ :
$$|a_n z^n| = |a_n z_0^n| \left|\frac{z}{z_0}\right|^n \le M q^n.$$
3. Le majorant $Mq^n$ ne dépend pas de $z$, et c'est le terme général d'une série géométrique convergente.
4. La série converge donc normalement sur $\overline{D}(0, \rho)$.
:::

:::definition Rayon de convergence
Le rayon est la borne supérieure, dans $[0 ; +\infty]$ :
$$R = \sup\{\rho \ge 0 \mid (a_n \rho^n) \text{ bornée}\}.$$
Le disque ouvert $D(0, R)$ s'appelle le **disque ouvert de convergence**.
:::

:::theoreme Les trois zones du plan
• Si $|z| < R$, la série converge **absolument**. Elle converge normalement sur tout disque fermé $\overline{D}(0, \rho)$ avec $\rho < R$.
• Si $|z| > R$, la série **diverge grossièrement** : la suite $(a_n z^n)$ n'est même pas bornée.
• Si $|z| = R$, **tout peut arriver**.
:::

<svg class="geo-svg-figure" viewBox="0 0 420 262" width="420" height="262" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Plan complexe et disque de convergence de centre 0 et de rayon R. À l'intérieur du disque, la série converge absolument. À l'extérieur, elle diverge grossièrement. Sur le cercle, tous les comportements sont possibles." xmlns="http://www.w3.org/2000/svg"><defs><marker id="ser-m" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-main, #0f172a)"/></marker><marker id="ser-o" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-orange, #b45309)"/></marker></defs><circle cx="150" cy="130" r="88" fill="var(--fig-vert, #047857)" fill-opacity="0.14" stroke="var(--fig-vert, #047857)" stroke-width="0"/><line x1="20" y1="130" x2="402" y2="130" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><line x1="150" y1="15" x2="150" y2="250" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><circle cx="150" cy="130" r="88" fill="none" stroke="var(--fig-orange, #b45309)" stroke-width="2.6"/><line x1="150" y1="130" x2="82.7" y2="186.7" stroke="var(--text-main, #0f172a)" stroke-width="1.6" marker-end="url(#ser-m)"/><text x="100" y="162" font-family="system-ui, sans-serif" font-size="15" fill="var(--text-main, #0f172a)" text-anchor="end" font-weight="700">R</text><circle cx="150" cy="130" r="3.5" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><text x="156" y="147" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">0</text><text x="157" y="112" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-vert, #047857)" font-weight="700">converge</text><text x="258" y="40" font-family="system-ui, sans-serif" font-size="13" fill="var(--fig-orange, #b45309)" font-weight="700">sur le cercle : à étudier</text><line x1="256" y1="42" x2="219.2" y2="69" stroke="var(--fig-orange, #b45309)" stroke-width="1.4" marker-end="url(#ser-o)"/><text x="262" y="200" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-rouge, #dc2626)" font-weight="700">diverge</text><text x="262" y="219" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-rouge, #dc2626)" font-weight="700">grossièrement</text></svg>

:::demonstration
1. **Si $|z| < R$.** Par définition de la borne supérieure, il existe $\rho > |z|$ tel que $(a_n\rho^n)$ soit bornée. Le lemme d'Abel, appliqué à $z_0 = \rho$, donne la convergence absolue en $z$.
2. **Sur $\overline{D}(0, \rho)$ avec $\rho < R$.** On choisit de même $\rho'$ tel que $\rho < \rho' \le R$ et $(a_n\rho'^n)$ soit bornée. Le lemme d'Abel donne la convergence normale.
3. **Si $|z| > R$.** Par définition de $R$, la suite $(a_n |z|^n)$ n'est pas bornée. Donc $a_n z^n$ ne tend pas vers $0$ : la série diverge grossièrement.
:::

:::exemple La série géométrique
Pour $\sum z^n$, la suite $(\rho^n)$ est bornée si et seulement si $\rho \le 1$. Donc $R = 1$. Pour $|z| < 1$, la somme vaut $\dfrac{1}{1 - z}$.
:::

:::question Une série entière converge en $z = 3$ et diverge en $z = -5$. Que peut-on dire de son rayon ?
Elle converge en $3$, donc $R \ge 3$. Elle diverge en $-5$, donc $R \le 5$. Ainsi $3 \le R \le 5$ : elle converge en $z = 2i$ et diverge en $z = 6$. En $z = 4$, on ne peut pas conclure.
:::`
      },
      {
        title: r`2. Calculer un rayon de convergence`,
        content: r`:::theoreme Règle de d'Alembert
On suppose $a_n \neq 0$ à partir d'un certain rang et $\left|\dfrac{a_{n+1}}{a_n}\right| \to \ell \in [0 ; +\infty]$. Alors
$$R = \frac{1}{\ell},$$
avec les conventions $\frac{1}{0} = +\infty$ et $\frac{1}{+\infty} = 0$.
:::

:::demonstration
1. Soit $z \neq 0$. On pose $u_n = |a_n z^n|$. Alors $\dfrac{u_{n+1}}{u_n} \to \ell\,|z|$.
2. Si $\ell\,|z| < 1$, la règle de d'Alembert pour les séries numériques donne la convergence de $\sum u_n$. Donc $|z| \le R$.
3. Si $\ell\,|z| > 1$, elle donne $u_n \to +\infty$. Donc $|z| \ge R$.
4. La seule valeur possible est $R = \frac{1}{\ell}$.
:::

:::exemple Trois rayons très différents
• $\sum \dfrac{z^n}{n!}$ : $\dfrac{n!}{(n+1)!} = \dfrac{1}{n+1} \to 0$, donc $R = +\infty$.
• $\sum n!\,z^n$ : $\dfrac{(n+1)!}{n!} = n + 1 \to +\infty$, donc $R = 0$.
• $\sum \dfrac{n}{3^n}z^n$ : le rapport $\dfrac{n+1}{3n}$ tend vers $\dfrac{1}{3}$, donc $R = 3$.
:::

Quand le rapport n'a pas de limite, on dispose d'une formule toujours valable. Elle utilise la **limite supérieure** d'une suite, c'est-à-dire la plus grande de ses valeurs d'adhérence.

:::theoreme Formule de Hadamard
$$\frac{1}{R} = \limsup_{n \to +\infty} |a_n|^{1/n},$$
avec les mêmes conventions.
:::

:::exemple
Soit $a_n = 2 + (-1)^n$ : les coefficients valent $3, 1, 3, 1, \dots$ Le rapport $\frac{a_{n+1}}{a_n}$ n'a pas de limite. Mais $1 \le a_n \le 3$, donc $a_n^{1/n} \to 1$ et $R = 1$.
:::

:::propriete Comparaison
• Si $|a_n| \le |b_n|$ à partir d'un certain rang, ou si $a_n = O(b_n)$, alors $R_a \ge R_b$.
• Si $a_n \sim b_n$, alors $R_a = R_b$.
• Multiplier $a_n$ par un polynôme non nul en $n$ ne change pas le rayon.
:::

| Forme de la série | Outil conseillé |
|:---|:---|
| factorielles, produits, puissances | règle de d'Alembert |
| une puissance $n$-ième globale | formule de Hadamard |
| coefficient compliqué mais encadré | comparaison ou équivalent |
| beaucoup de coefficients nuls, comme $\sum a_n z^{2n}$ | poser $u = z^2$ |

:::question Quel est le rayon de $\sum_{n \ge 1} \frac{\cos n}{n^2} z^n$ ?
Comme $\left|\frac{\cos n}{n^2}\right| \le \frac{1}{n^2}$, on a $R \ge 1$. De plus, il existe une infinité d'indices tels que $|\cos n| \ge \frac{1}{2}$, car les intervalles où $|\cos x| < \frac{1}{2}$ ont pour longueur $\frac{\pi}{3} < 2$ : ils contiennent au plus deux entiers. Pour $\rho > 1$ et ces indices, $\frac{|\cos n|}{n^2}\rho^n \ge \frac{\rho^n}{2n^2}$, qui n'est pas borné. Donc $R = 1$.
:::`
      },
      {
        title: r`3. À l'intérieur du disque : dériver et intégrer comme un polynôme`,
        content: r`On note $f(z) = \sum\limits_{n \ge 0} a_n z^n$, avec un rayon $R > 0$.

:::propriete Même rayon
Les séries $\sum n a_n z^{n-1}$ (série **dérivée**) et $\sum \dfrac{a_n}{n+1}z^{n+1}$ (série **primitive**) ont le même rayon que $\sum a_n z^n$.
:::

:::demonstration
On traite la série dérivée, de rayon $R'$.
1. Pour $n \ge 1$, $|a_n| \le n|a_n|$, donc $R' \le R$.
2. Soit $0 < s < R$. On choisit $\rho \in ]s ; R[$. La suite $(a_n\rho^n)$ est bornée par un nombre $M$.
3. Alors $n|a_n|s^{n-1} \le \dfrac{M}{s}\,n\left(\dfrac{s}{\rho}\right)^n$, qui tend vers $0$. Donc $s \le R'$.
4. C'est vrai pour tout $s < R$, donc $R' \ge R$. Finalement $R' = R$.

La série primitive a pour dérivée $\sum a_n z^n$ : elle a donc le même rayon, par ce qui précède.
:::

:::theoreme Régularité de la somme
• $f$ est **continue** sur le disque ouvert $D(0, R)$.
• En variable réelle, $f$ est de classe $\mathcal{C}^\infty$ sur $]-R ; R[$ et se dérive **terme à terme** :
$$f'(x) = \sum_{n \ge 1} n a_n x^{n-1}.$$
• Pour tout $x \in ]-R ; R[$ :
$$\int_0^x f(t)\,dt = \sum_{n \ge 0} \frac{a_n}{n+1}x^{n+1}.$$
:::

:::demonstration
1. **Continuité.** La série converge normalement sur chaque disque $\overline{D}(0, \rho)$ avec $\rho < R$, et ses termes sont continus. Donc $f$ est continue sur chacun de ces disques, et leur réunion est $D(0, R)$.
2. **Dérivation.** La série des dérivées a le même rayon $R$. Elle converge donc normalement sur tout segment $[-\rho ; \rho]$ avec $\rho < R$. Le théorème de dérivation terme à terme s'applique : $f$ est $\mathcal{C}^1$.
3. On recommence avec $f'$, qui est aussi la somme d'une série entière de rayon $R$. Par récurrence, $f$ est $\mathcal{C}^\infty$.
4. **Intégration.** On intègre terme à terme sur $[0 ; x]$, grâce à la convergence normale.
:::

:::corollaire Les coefficients sont déterminés par la somme
Pour tout $n$ : $\quad a_n = \dfrac{f^{(n)}(0)}{n!}$.

Si deux séries entières de rayons non nuls ont la même somme sur un intervalle $]-r ; r[$ avec $r > 0$, leurs coefficients sont donc égaux : on peut **identifier les coefficients**.
:::

En effet, après $n$ dérivations, le terme constant est $n!\,a_n$, et tous les autres termes s'annulent en $0$.

:::exemple Calculer une somme en dérivant
On sait que $\sum\limits_{n \ge 0} x^n = \dfrac{1}{1 - x}$ sur $]-1 ; 1[$. En dérivant terme à terme :
$$\sum_{n \ge 1} n x^{n-1} = \frac{1}{(1 - x)^2}.$$
Pour $x = \frac{1}{2}$ : $1 + \frac{2}{2} + \frac{3}{4} + \frac{4}{8} + \dots = 4$.
:::

:::question Combien vaut $\sum_{n \ge 1} \frac{n}{2^n}$ ?
On multiplie la formule précédente par $x$ : $\sum n x^n = \frac{x}{(1-x)^2}$. Pour $x = \frac{1}{2}$, on trouve $\frac{1/2}{1/4} = 2$.
:::`
      },
      {
        title: r`4. Additionner et multiplier des séries entières`,
        content: r`:::theoreme Somme et produit
Soit $\sum a_n z^n$ et $\sum b_n z^n$ de rayons $R_a$ et $R_b$. On pose $\rho = \min(R_a, R_b)$. Pour $|z| < \rho$ :
$$\sum a_n z^n + \sum b_n z^n = \sum (a_n + b_n)z^n,$$
$$\left(\sum a_n z^n\right)\left(\sum b_n z^n\right) = \sum c_n z^n,$$
où $c_n = \sum\limits_{k=0}^n a_k b_{n-k}$.

Les rayons des deux séries obtenues sont **au moins** égaux à $\rho$.
:::

La formule du produit est la même que pour les polynômes : on regroupe les termes de même degré. La suite $(c_n)$ s'appelle le **produit de Cauchy**. Les regroupements sont permis grâce à la convergence absolue.

:::propriete Rayon d'une somme
Si $R_a \neq R_b$, le rayon de la série somme est **exactement** $\min(R_a, R_b)$.
:::

:::exemple
On multiplie $\sum x^n$ et $\sum (-1)^n x^n$, de rayon $1$. Le coefficient $c_n = \sum\limits_{k=0}^n (-1)^{n-k}$ vaut $1$ si $n$ est pair et $0$ si $n$ est impair. Donc
$$\begin{aligned} \frac{1}{1 - x} \times \frac{1}{1 + x} &= 1 + x^2 + x^4 + \dots \\ &= \frac{1}{1 - x^2}. \end{aligned}$$
:::

:::contre-exemple Le rayon peut augmenter
$\sum z^n$ et $\sum (-z^n)$ ont pour rayon $1$. Leur somme est la série nulle, de rayon $+\infty$.

Pour le produit : $1 - z$ est un polynôme, de rayon $+\infty$, et $\sum z^n$ a pour rayon $1$. Leur produit vaut $1$, de rayon $+\infty$.
:::

:::question Quel est le coefficient de $x^n$ dans $\left(\sum_{k \ge 0} x^k\right)^2$ ?
$c_n = \sum_{k=0}^n 1 \times 1 = n + 1$. On retrouve $\frac{1}{(1-x)^2} = \sum (n+1)x^n$, déjà obtenu en dérivant.
:::`
      },
      {
        title: r`5. Développer une fonction en série entière`,
        content: r`:::definition Fonction développable en $0$
$f$ est **développable en série entière en $0$** s'il existe $r > 0$ et une suite $(a_n)$ telle que $f(x) = \sum\limits_{n \ge 0} a_n x^n$ pour tout $x \in ]-r ; r[$.
:::

D'après la partie 3, il n'y a qu'un seul candidat : la **série de Taylor** $\sum \frac{f^{(n)}(0)}{n!}x^n$.

**Développements usuels** (variable réelle) :

| Fonction | Développement | Valable pour |
|:---|:---|:---|
| $e^x$ | $\sum\limits_{n \ge 0} \frac{x^n}{n!}$ | $x \in \mathbb{R}$ |
| $\cos x$ | $\sum\limits_{n \ge 0} \frac{(-1)^n x^{2n}}{(2n)!}$ | $x \in \mathbb{R}$ |
| $\sin x$ | $\sum\limits_{n \ge 0} \frac{(-1)^n x^{2n+1}}{(2n+1)!}$ | $x \in \mathbb{R}$ |
| $\frac{1}{1 - x}$ | $\sum\limits_{n \ge 0} x^n$ | $\lvert x \rvert < 1$ |
| $\ln(1 + x)$ | $\sum\limits_{n \ge 1} \frac{(-1)^{n-1} x^n}{n}$ | $\lvert x \rvert < 1$ |
| $\arctan x$ | $\sum\limits_{n \ge 0} \frac{(-1)^n x^{2n+1}}{2n+1}$ | $\lvert x \rvert < 1$ |
| $(1 + x)^\alpha$ | $1 + \sum\limits_{n \ge 1} \frac{\alpha(\alpha - 1)\cdots(\alpha - n + 1)}{n!}x^n$ | $\lvert x \rvert < 1$ |

Le rayon du dernier vaut $1$ si $\alpha \notin \mathbb{N}$. Si $\alpha \in \mathbb{N}$, c'est la formule du binôme : la somme est finie.

:::exemple Obtenir un développement à partir d'un autre
On remplace $x$ par $-t^2$ dans la série géométrique : $\dfrac{1}{1 + t^2} = \sum (-1)^n t^{2n}$ pour $|t| < 1$. On intègre de $0$ à $x$ :
$$\arctan x = \sum_{n \ge 0} \frac{(-1)^n x^{2n+1}}{2n+1}, \quad |x| < 1.$$
:::

:::contre-exemple $\mathcal{C}^\infty$ ne suffit pas
Soit $f(x) = e^{-1/x^2}$ si $x \neq 0$ et $f(0) = 0$. On montre que $f$ est $\mathcal{C}^\infty$ sur $\mathbb{R}$ et que $f^{(n)}(0) = 0$ pour tout $n$.

Sa série de Taylor en $0$ est donc nulle. Mais $f(x) > 0$ pour $x \neq 0$ : $f$ n'est pas développable en série entière en $0$.
:::

:::methode Prouver qu'une fonction est développable
• Soit on **combine** les développements usuels (somme, produit, dérivation, intégration, changement de variable).
• Soit on montre que le **reste de Taylor** tend vers $0$. Exemple pour $e^x$ : ce reste est majoré par $\frac{|x|^{n+1}}{(n+1)!}e^{|x|}$, qui tend vers $0$.
• Soit on montre que $f$ et la somme de la série vérifient la **même équation différentielle**, avec la même condition initiale.
:::

:::question Quel est le développement en $0$ de $x\,e^{-x}$ ?
On remplace $x$ par $-x$ dans celui de l'exponentielle, puis on multiplie par $x$ : $x\,e^{-x} = \sum_{n \ge 0} \frac{(-1)^n x^{n+1}}{n!}$, pour tout $x \in \mathbb{R}$.
:::`
      },
      {
        title: r`6. Sur le bord : le théorème radial d'Abel`,
        content: r`:::exemple Trois comportements sur le cercle $|z| = 1$
Ces trois séries ont pour rayon $1$.

| Série | Sur le cercle $\lvert z \rvert = 1$ |
|:---|:---|
| $\sum z^n$ | diverge en tout point |
| $\sum \frac{z^n}{n}$ | diverge en $1$, converge partout ailleurs |
| $\sum \frac{z^n}{n^2}$ | converge absolument en tout point |
:::

:::idee
Quand la série converge aussi **au bord**, en $x = R$, on aimerait que la valeur au bord prolonge la fonction par continuité. C'est ce que dit le théorème suivant. Il sert à calculer des sommes de séries numériques.
:::

:::theoreme Théorème radial d'Abel
Soit $\sum a_n x^n$ une série entière de rayon $R \in ]0 ; +\infty[$. Si la série $\sum a_n R^n$ **converge**, alors
$$\lim_{x \to R^-} \sum_{n \ge 0} a_n x^n = \sum_{n \ge 0} a_n R^n.$$
:::

:::demonstration
On se ramène à $R = 1$ en remplaçant $a_n$ par $a_n R^n$. On note $S = \sum a_n$, $f(x) = \sum a_n x^n$ et $\rho_n = \sum\limits_{k > n} a_k$ le reste, avec $\rho_{-1} = S$. Donc $\rho_n \to 0$.
1. **Transformation d'Abel.** On a $a_n = \rho_{n-1} - \rho_n$. Pour $0 \le x < 1$, en regroupant les termes qui contiennent le même $\rho_n$ :
$$\begin{aligned} \sum_{n=0}^{N} a_n x^n ={} & S - \rho_N x^N \\ &- (1 - x)\sum_{n=0}^{N-1} \rho_n x^n. \end{aligned}$$
2. Quand $N \to +\infty$ : $\quad f(x) - S = -(1 - x)\sum\limits_{n \ge 0} \rho_n x^n$.
3. Soit $\varepsilon > 0$ et $n_0$ tel que $|\rho_n| \le \varepsilon$ pour $n \ge n_0$. On coupe la somme en $n_0$. Comme $(1 - x)\sum\limits_{n \ge n_0} x^n \le 1$ :
$$|f(x) - S| \le (1 - x)\sum_{n < n_0} |\rho_n| + \varepsilon.$$
4. La somme finie est fixée, donc le premier terme tend vers $0$ quand $x \to 1^-$. Pour $x$ assez proche de $1$, $|f(x) - S| \le 2\varepsilon$.
:::

La figure montre $\ln(1 + x)$ et deux sommes partielles de sa série. Entre $-1$ et $1$, l'accord est bon, y compris **en** $x = 1$. Après $1$, les sommes partielles partent à l'infini.

<svg class="geo-svg-figure" viewBox="0 0 420 270" width="420" height="270" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe de ln(1 + x) et courbes des sommes partielles de degrés 5 et 10 de sa série entière. Entre moins 1 et 1, elles sont proches de ln(1 + x). Au-delà de x = 1, la première part vers le haut et la seconde vers le bas." xmlns="http://www.w3.org/2000/svg"><path d="M30 10 L291.8 10 L291.8 220 L30 220 Z" fill="var(--fig-vert, #047857)" fill-opacity="0.1" stroke="none" stroke-width="0"/><line x1="30" y1="108.6" x2="398" y2="108.6" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><line x1="160.9" y1="10" x2="160.9" y2="220" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><line x1="291.8" y1="10" x2="291.8" y2="220" stroke="var(--text-muted, #64748b)" stroke-width="1.4" stroke-dasharray="4 4"/><path d="M40 218.6 L40.9 215 L41.8 211.7 L42.7 208.6 L43.5 205.8 L44.4 203.1 L45.3 200.6 L46.2 198.2 L47.1 195.9 L47.9 193.8 L48.8 191.7 L49.7 189.8 L50.6 187.9 L51.4 186.1 L52.3 184.4 L53.2 182.7 L54.1 181.1 L55 179.6 L55.8 178.1 L56.7 176.7 L57.6 175.3 L58.5 174 L59.3 172.7 L60.2 171.4 L61.1 170.2 L62 169 L62.8 167.8 L63.7 166.7 L64.6 165.6 L65.5 164.5 L66.4 163.5 L67.2 162.5 L68.1 161.5 L69 160.5 L69.9 159.5 L70.7 158.6 L71.6 157.7 L72.5 156.8 L73.4 155.9 L74.2 155.1 L75.1 154.2 L76 153.4 L76.9 152.6 L77.8 151.8 L78.6 151 L79.5 150.2 L80.4 149.5 L81.3 148.8 L82.1 148 L83 147.3 L83.9 146.6 L84.8 145.9 L85.6 145.2 L86.5 144.6 L87.4 143.9 L88.3 143.3 L89.2 142.6 L90 142 L90.9 141.4 L91.8 140.7 L92.7 140.1 L93.5 139.5 L94.4 139 L95.3 138.4 L96.2 137.8 L97.1 137.2 L97.9 136.7 L98.8 136.1 L99.7 135.6 L100.6 135.1 L101.4 134.5 L102.3 134 L103.2 133.5 L104.1 133 L104.9 132.5 L105.8 132 L106.7 131.5 L107.6 131 L108.5 130.5 L109.3 130 L110.2 129.6 L111.1 129.1 L112 128.6 L112.8 128.2 L113.7 127.7 L114.6 127.3 L115.5 126.8 L116.3 126.4 L117.2 126 L118.1 125.5 L119 125.1 L119.9 124.7 L120.7 124.3 L121.6 123.9 L122.5 123.5 L123.4 123.1 L124.2 122.7 L125.1 122.3 L126 121.9 L126.9 121.5 L127.7 121.1 L128.6 120.7 L129.5 120.3 L130.4 120 L131.3 119.6 L132.1 119.2 L133 118.8 L133.9 118.5 L134.8 118.1 L135.6 117.8 L136.5 117.4 L137.4 117.1 L138.3 116.7 L139.2 116.4 L140 116 L140.9 115.7 L141.8 115.3 L142.7 115 L143.5 114.7 L144.4 114.3 L145.3 114 L146.2 113.7 L147 113.4 L147.9 113 L148.8 112.7 L149.7 112.4 L150.6 112.1 L151.4 111.8 L152.3 111.5 L153.2 111.2 L154.1 110.9 L154.9 110.6 L155.8 110.3 L156.7 110 L157.6 109.7 L158.4 109.4 L159.3 109.1 L160.2 108.8 L161.1 108.5 L162 108.2 L162.8 107.9 L163.7 107.7 L164.6 107.4 L165.5 107.1 L166.3 106.8 L167.2 106.6 L168.1 106.3 L169 106 L169.9 105.7 L170.7 105.5 L171.6 105.2 L172.5 104.9 L173.4 104.7 L174.2 104.4 L175.1 104.2 L176 103.9 L176.9 103.6 L177.7 103.4 L178.6 103.1 L179.5 102.9 L180.4 102.6 L181.3 102.4 L182.1 102.1 L183 101.9 L183.9 101.6 L184.8 101.4 L185.6 101.2 L186.5 100.9 L187.4 100.7 L188.3 100.4 L189.1 100.2 L190 100 L190.9 99.7 L191.8 99.5 L192.7 99.3 L193.5 99 L194.4 98.8 L195.3 98.6 L196.2 98.4 L197 98.1 L197.9 97.9 L198.8 97.7 L199.7 97.5 L200.5 97.2 L201.4 97 L202.3 96.8 L203.2 96.6 L204.1 96.4 L204.9 96.1 L205.8 95.9 L206.7 95.7 L207.6 95.5 L208.4 95.3 L209.3 95.1 L210.2 94.9 L211.1 94.7 L212 94.5 L212.8 94.3 L213.7 94.1 L214.6 93.8 L215.5 93.6 L216.3 93.4 L217.2 93.2 L218.1 93 L219 92.8 L219.8 92.6 L220.7 92.4 L221.6 92.2 L222.5 92.1 L223.4 91.9 L224.2 91.7 L225.1 91.5 L226 91.3 L226.9 91.1 L227.7 90.9 L228.6 90.7 L229.5 90.5 L230.4 90.3 L231.2 90.1 L232.1 90 L233 89.8 L233.9 89.6 L234.8 89.4 L235.6 89.2 L236.5 89 L237.4 88.9 L238.3 88.7 L239.1 88.5 L240 88.3 L240.9 88.1 L241.8 88 L242.6 87.8 L243.5 87.6 L244.4 87.4 L245.3 87.3 L246.2 87.1 L247 86.9 L247.9 86.7 L248.8 86.6 L249.7 86.4 L250.5 86.2 L251.4 86 L252.3 85.9 L253.2 85.7 L254.1 85.5 L254.9 85.4 L255.8 85.2 L256.7 85 L257.6 84.9 L258.4 84.7 L259.3 84.5 L260.2 84.4 L261.1 84.2 L261.9 84.1 L262.8 83.9 L263.7 83.7 L264.6 83.6 L265.5 83.4 L266.3 83.3 L267.2 83.1 L268.1 82.9 L269 82.8 L269.8 82.6 L270.7 82.5 L271.6 82.3 L272.5 82.2 L273.3 82 L274.2 81.8 L275.1 81.7 L276 81.5 L276.9 81.4 L277.7 81.2 L278.6 81.1 L279.5 80.9 L280.4 80.8 L281.2 80.6 L282.1 80.5 L283 80.3 L283.9 80.2 L284.7 80 L285.6 79.9 L286.5 79.7 L287.4 79.6 L288.3 79.5 L289.1 79.3 L290 79.2 L290.9 79 L291.8 78.9 L292.6 78.7 L293.5 78.6 L294.4 78.4 L295.3 78.3 L296.2 78.2 L297 78 L297.9 77.9 L298.8 77.7 L299.7 77.6 L300.5 77.5 L301.4 77.3 L302.3 77.2 L303.2 77 L304 76.9 L304.9 76.8 L305.8 76.6 L306.7 76.5 L307.6 76.4 L308.4 76.2 L309.3 76.1 L310.2 76 L311.1 75.8 L311.9 75.7 L312.8 75.6 L313.7 75.4 L314.6 75.3 L315.4 75.2 L316.3 75 L317.2 74.9 L318.1 74.8 L319 74.6 L319.8 74.5 L320.7 74.4 L321.6 74.2 L322.5 74.1 L323.3 74 L324.2 73.9 L325.1 73.7 L326 73.6 L326.8 73.5 L327.7 73.4 L328.6 73.2 L329.5 73.1 L330.4 73 L331.2 72.9 L332.1 72.7 L333 72.6 L333.9 72.5 L334.7 72.4 L335.6 72.2 L336.5 72.1 L337.4 72 L338.3 71.9 L339.1 71.7 L340 71.6 L340.9 71.5 L341.8 71.4 L342.6 71.3 L343.5 71.1 L344.4 71 L345.3 70.9 L346.1 70.8 L347 70.7 L347.9 70.5 L348.8 70.4 L349.7 70.3 L350.5 70.2 L351.4 70.1 L352.3 70 L353.2 69.8 L354 69.7 L354.9 69.6 L355.8 69.5 L356.7 69.4 L357.5 69.3 L358.4 69.2 L359.3 69 L360.2 68.9 L361.1 68.8 L361.9 68.7 L362.8 68.6 L363.7 68.5 L364.6 68.4 L365.4 68.2 L366.3 68.1 L367.2 68 L368.1 67.9 L368.9 67.8 L369.8 67.7 L370.7 67.6 L371.6 67.5 L372.5 67.4 L373.3 67.2 L374.2 67.1 L375.1 67 L376 66.9 L376.8 66.8 L377.7 66.7 L378.6 66.6 L379.5 66.5 L380.4 66.4 L381.2 66.3 L382.1 66.2 L383 66.1 L383.9 66 L384.7 65.8 L385.6 65.7 L386.5 65.6 L387.4 65.5 L388.2 65.4 L389.1 65.3 L390 65.2" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="2.8" stroke-linejoin="round"/><path d="M30 206.4 L30.9 205 L31.8 203.5 L32.7 202.1 L33.6 200.7 L34.5 199.3 L35.4 197.9 L36.3 196.6 L37.2 195.3 L38.1 194 L39 192.7 L39.9 191.4 L40.8 190.1 L41.7 188.9 L42.6 187.7 L43.5 186.5 L44.4 185.3 L45.3 184.1 L46.2 182.9 L47.1 181.8 L48 180.7 L48.9 179.6 L49.8 178.5 L50.7 177.4 L51.6 176.3 L52.5 175.2 L53.4 174.2 L54.3 173.2 L55.2 172.2 L56.1 171.2 L57 170.2 L57.9 169.2 L58.8 168.3 L59.7 167.3 L60.6 166.4 L61.5 165.5 L62.4 164.5 L63.3 163.6 L64.2 162.8 L65.1 161.9 L66 161 L66.9 160.2 L67.8 159.3 L68.7 158.5 L69.6 157.7 L70.5 156.9 L71.4 156.1 L72.3 155.3 L73.2 154.5 L74.1 153.8 L75 153 L75.9 152.2 L76.8 151.5 L77.7 150.8 L78.6 150.1 L79.5 149.3 L80.4 148.6 L81.3 147.9 L82.2 147.3 L83.1 146.6 L84 145.9 L84.9 145.3 L85.8 144.6 L86.7 144 L87.6 143.3 L88.5 142.7 L89.4 142.1 L90.3 141.5 L91.2 140.9 L92.1 140.3 L93 139.7 L93.9 139.1 L94.8 138.5 L95.7 137.9 L96.6 137.4 L97.5 136.8 L98.4 136.2 L99.3 135.7 L100.2 135.2 L101.1 134.6 L102 134.1 L102.9 133.6 L103.8 133.1 L104.7 132.5 L105.6 132 L106.5 131.5 L107.4 131 L108.3 130.6 L109.2 130.1 L110.1 129.6 L111 129.1 L111.9 128.6 L112.8 128.2 L113.7 127.7 L114.6 127.3 L115.5 126.8 L116.4 126.4 L117.3 125.9 L118.2 125.5 L119.1 125 L120 124.6 L120.9 124.2 L121.8 123.8 L122.7 123.4 L123.6 122.9 L124.5 122.5 L125.4 122.1 L126.3 121.7 L127.2 121.3 L128.1 120.9 L129 120.5 L129.9 120.2 L130.8 119.8 L131.7 119.4 L132.6 119 L133.5 118.6 L134.4 118.3 L135.3 117.9 L136.2 117.5 L137.1 117.2 L138 116.8 L138.9 116.5 L139.8 116.1 L140.7 115.8 L141.6 115.4 L142.5 115.1 L143.4 114.7 L144.3 114.4 L145.2 114 L146.1 113.7 L147 113.4 L147.9 113.1 L148.8 112.7 L149.7 112.4 L150.6 112.1 L151.5 111.8 L152.4 111.5 L153.3 111.1 L154.2 110.8 L155.1 110.5 L156 110.2 L156.9 109.9 L157.8 109.6 L158.7 109.3 L159.6 109 L160.5 108.7 L161.4 108.4 L162.3 108.1 L163.2 107.8 L164.1 107.5 L165 107.3 L165.9 107 L166.8 106.7 L167.7 106.4 L168.6 106.1 L169.5 105.8 L170.4 105.6 L171.3 105.3 L172.2 105 L173.1 104.8 L174 104.5 L174.9 104.2 L175.8 104 L176.7 103.7 L177.6 103.4 L178.5 103.2 L179.4 102.9 L180.3 102.7 L181.2 102.4 L182.1 102.1 L183 101.9 L183.9 101.6 L184.8 101.4 L185.7 101.1 L186.6 100.9 L187.5 100.6 L188.4 100.4 L189.3 100.2 L190.2 99.9 L191.1 99.7 L192 99.4 L192.9 99.2 L193.8 99 L194.7 98.7 L195.6 98.5 L196.5 98.3 L197.4 98 L198.3 97.8 L199.2 97.6 L200.1 97.3 L201 97.1 L201.9 96.9 L202.8 96.7 L203.7 96.4 L204.6 96.2 L205.5 96 L206.4 95.8 L207.3 95.6 L208.2 95.3 L209.1 95.1 L210 94.9 L210.9 94.7 L211.8 94.5 L212.7 94.3 L213.6 94.1 L214.5 93.8 L215.4 93.6 L216.3 93.4 L217.2 93.2 L218.1 93 L219 92.8 L219.9 92.6 L220.8 92.4 L221.7 92.2 L222.6 92 L223.5 91.8 L224.4 91.6 L225.3 91.4 L226.2 91.2 L227.1 91 L228 90.7 L228.9 90.5 L229.8 90.3 L230.7 90.1 L231.6 89.9 L232.5 89.7 L233.4 89.5 L234.3 89.3 L235.2 89.1 L236.1 88.9 L237 88.7 L237.9 88.6 L238.8 88.4 L239.7 88.2 L240.6 88 L241.5 87.8 L242.4 87.6 L243.3 87.4 L244.2 87.2 L245.1 87 L246 86.8 L246.9 86.6 L247.8 86.4 L248.7 86.2 L249.6 86 L250.5 85.8 L251.4 85.6 L252.3 85.4 L253.2 85.2 L254.1 85 L255 84.7 L255.9 84.5 L256.8 84.3 L257.7 84.1 L258.6 83.9 L259.5 83.7 L260.4 83.5 L261.3 83.3 L262.2 83.1 L263.1 82.9 L264 82.7 L264.9 82.4 L265.8 82.2 L266.7 82 L267.6 81.8 L268.5 81.6 L269.4 81.3 L270.3 81.1 L271.2 80.9 L272.1 80.7 L273 80.4 L273.9 80.2 L274.8 80 L275.7 79.7 L276.6 79.5 L277.5 79.2 L278.4 79 L279.3 78.8 L280.2 78.5 L281.1 78.3 L282 78 L282.9 77.7 L283.8 77.5 L284.7 77.2 L285.6 76.9 L286.5 76.7 L287.4 76.4 L288.3 76.1 L289.2 75.8 L290.1 75.6 L291 75.3 L291.9 75 L292.8 74.7 L293.7 74.4 L294.6 74.1 L295.5 73.8 L296.4 73.4 L297.3 73.1 L298.2 72.8 L299.1 72.5 L300 72.1 L300.9 71.8 L301.8 71.5 L302.7 71.1 L303.6 70.8 L304.5 70.4 L305.4 70 L306.3 69.7 L307.2 69.3 L308.1 68.9 L309 68.5 L309.9 68.1 L310.8 67.7 L311.7 67.3 L312.6 66.9 L313.5 66.4 L314.4 66 L315.3 65.6 L316.2 65.1 L317.1 64.7 L318 64.2 L318.9 63.7 L319.8 63.3 L320.7 62.8 L321.6 62.3 L322.5 61.8 L323.4 61.2 L324.3 60.7 L325.2 60.2 L326.1 59.6 L327 59.1 L327.9 58.5 L328.8 58 L329.7 57.4 L330.6 56.8 L331.5 56.2 L332.4 55.6 L333.3 54.9 L334.2 54.3 L335.1 53.7 L336 53 L336.9 52.3 L337.8 51.6 L338.7 51 L339.6 50.2 L340.5 49.5 L341.4 48.8 L342.3 48 L343.2 47.3 L344.1 46.5 L345 45.7 L345.9 44.9 L346.8 44.1 L347.7 43.3 L348.6 42.4 L349.5 41.6 L350.4 40.7 L351.3 39.8 L352.2 38.9 L353.1 37.9 L354 37 L354.9 36 L355.8 35.1 L356.7 34.1 L357.6 33.1 L358.5 32 L359.4 31 L360.3 29.9 L361.2 28.8 L362.1 27.7 L363 26.6 L363.9 25.5 L364.8 24.3 L365.7 23.1 L366.6 21.9 L367.5 20.7 L368.4 19.5 L369.3 18.2 L370.2 16.9 L371.1 15.6 L372 14.3 L372.9 12.9 L373.8 11.5 L374.7 10.1" fill="none" stroke="var(--fig-orange, #b45309)" stroke-width="1.9" stroke-dasharray="6 4" stroke-linejoin="round"/><path d="M35.4 217.9 L36.3 215.5 L37.2 213.2 L38.1 210.9 L39 208.7 L39.9 206.5 L40.8 204.4 L41.7 202.4 L42.6 200.4 L43.5 198.5 L44.4 196.6 L45.3 194.8 L46.2 193.1 L47.1 191.3 L48 189.7 L48.9 188 L49.8 186.4 L50.7 184.9 L51.6 183.4 L52.5 181.9 L53.4 180.5 L54.3 179.1 L55.2 177.7 L56.1 176.4 L57 175.1 L57.9 173.8 L58.8 172.5 L59.7 171.3 L60.6 170.1 L61.5 169 L62.4 167.8 L63.3 166.7 L64.2 165.7 L65.1 164.6 L66 163.6 L66.9 162.5 L67.8 161.5 L68.7 160.6 L69.6 159.6 L70.5 158.7 L71.4 157.7 L72.3 156.8 L73.2 156 L74.1 155.1 L75 154.2 L75.9 153.4 L76.8 152.6 L77.7 151.8 L78.6 151 L79.5 150.2 L80.4 149.4 L81.3 148.7 L82.2 147.9 L83.1 147.2 L84 146.5 L84.9 145.8 L85.8 145.1 L86.7 144.4 L87.6 143.7 L88.5 143.1 L89.4 142.4 L90.3 141.8 L91.2 141.2 L92.1 140.5 L93 139.9 L93.9 139.3 L94.8 138.7 L95.7 138.1 L96.6 137.5 L97.5 137 L98.4 136.4 L99.3 135.8 L100.2 135.3 L101.1 134.7 L102 134.2 L102.9 133.7 L103.8 133.1 L104.7 132.6 L105.6 132.1 L106.5 131.6 L107.4 131.1 L108.3 130.6 L109.2 130.1 L110.1 129.6 L111 129.1 L111.9 128.7 L112.8 128.2 L113.7 127.7 L114.6 127.3 L115.5 126.8 L116.4 126.4 L117.3 125.9 L118.2 125.5 L119.1 125.1 L120 124.6 L120.9 124.2 L121.8 123.8 L122.7 123.4 L123.6 122.9 L124.5 122.5 L125.4 122.1 L126.3 121.7 L127.2 121.3 L128.1 120.9 L129 120.5 L129.9 120.2 L130.8 119.8 L131.7 119.4 L132.6 119 L133.5 118.6 L134.4 118.3 L135.3 117.9 L136.2 117.5 L137.1 117.2 L138 116.8 L138.9 116.5 L139.8 116.1 L140.7 115.8 L141.6 115.4 L142.5 115.1 L143.4 114.7 L144.3 114.4 L145.2 114.1 L146.1 113.7 L147 113.4 L147.9 113.1 L148.8 112.7 L149.7 112.4 L150.6 112.1 L151.5 111.8 L152.4 111.5 L153.3 111.1 L154.2 110.8 L155.1 110.5 L156 110.2 L156.9 109.9 L157.8 109.6 L158.7 109.3 L159.6 109 L160.5 108.7 L161.4 108.4 L162.3 108.1 L163.2 107.8 L164.1 107.5 L165 107.3 L165.9 107 L166.8 106.7 L167.7 106.4 L168.6 106.1 L169.5 105.8 L170.4 105.6 L171.3 105.3 L172.2 105 L173.1 104.8 L174 104.5 L174.9 104.2 L175.8 104 L176.7 103.7 L177.6 103.4 L178.5 103.2 L179.4 102.9 L180.3 102.7 L181.2 102.4 L182.1 102.1 L183 101.9 L183.9 101.6 L184.8 101.4 L185.7 101.1 L186.6 100.9 L187.5 100.6 L188.4 100.4 L189.3 100.2 L190.2 99.9 L191.1 99.7 L192 99.4 L192.9 99.2 L193.8 99 L194.7 98.7 L195.6 98.5 L196.5 98.3 L197.4 98 L198.3 97.8 L199.2 97.6 L200.1 97.3 L201 97.1 L201.9 96.9 L202.8 96.7 L203.7 96.5 L204.6 96.2 L205.5 96 L206.4 95.8 L207.3 95.6 L208.2 95.4 L209.1 95.1 L210 94.9 L210.9 94.7 L211.8 94.5 L212.7 94.3 L213.6 94.1 L214.5 93.9 L215.4 93.7 L216.3 93.4 L217.2 93.2 L218.1 93 L219 92.8 L219.9 92.6 L220.8 92.4 L221.7 92.2 L222.6 92 L223.5 91.8 L224.4 91.6 L225.3 91.4 L226.2 91.2 L227.1 91 L228 90.8 L228.9 90.6 L229.8 90.5 L230.7 90.3 L231.6 90.1 L232.5 89.9 L233.4 89.7 L234.3 89.5 L235.2 89.3 L236.1 89.1 L237 88.9 L237.9 88.8 L238.8 88.6 L239.7 88.4 L240.6 88.2 L241.5 88 L242.4 87.8 L243.3 87.7 L244.2 87.5 L245.1 87.3 L246 87.1 L246.9 87 L247.8 86.8 L248.7 86.6 L249.6 86.4 L250.5 86.3 L251.4 86.1 L252.3 85.9 L253.2 85.8 L254.1 85.6 L255 85.4 L255.9 85.3 L256.8 85.1 L257.7 84.9 L258.6 84.8 L259.5 84.6 L260.4 84.5 L261.3 84.3 L262.2 84.1 L263.1 84 L264 83.8 L264.9 83.7 L265.8 83.5 L266.7 83.4 L267.6 83.3 L268.5 83.1 L269.4 83 L270.3 82.8 L271.2 82.7 L272.1 82.6 L273 82.5 L273.9 82.3 L274.8 82.2 L275.7 82.1 L276.6 82 L277.5 81.9 L278.4 81.8 L279.3 81.7 L280.2 81.6 L281.1 81.5 L282 81.4 L282.9 81.3 L283.8 81.2 L284.7 81.2 L285.6 81.1 L286.5 81.1 L287.4 81 L288.3 81 L289.2 80.9 L290.1 80.9 L291 80.9 L291.9 80.9 L292.8 80.9 L293.7 80.9 L294.6 81 L295.5 81 L296.4 81 L297.3 81.1 L298.2 81.2 L299.1 81.3 L300 81.4 L300.9 81.5 L301.8 81.7 L302.7 81.8 L303.6 82 L304.5 82.2 L305.4 82.4 L306.3 82.7 L307.2 83 L308.1 83.3 L309 83.6 L309.9 83.9 L310.8 84.3 L311.7 84.7 L312.6 85.2 L313.5 85.6 L314.4 86.2 L315.3 86.7 L316.2 87.3 L317.1 87.9 L318 88.6 L318.9 89.3 L319.8 90.1 L320.7 90.9 L321.6 91.8 L322.5 92.7 L323.4 93.7 L324.3 94.7 L325.2 95.8 L326.1 97 L327 98.2 L327.9 99.5 L328.8 100.9 L329.7 102.4 L330.6 103.9 L331.5 105.6 L332.4 107.3 L333.3 109.1 L334.2 111 L335.1 113 L336 115.2 L336.9 117.4 L337.8 119.8 L338.7 122.2 L339.6 124.9 L340.5 127.6 L341.4 130.5 L342.3 133.5 L343.2 136.7 L344.1 140 L345 143.5 L345.9 147.2 L346.8 151 L347.7 155 L348.6 159.3 L349.5 163.7 L350.4 168.3 L351.3 173.2 L352.2 178.3 L353.1 183.6 L354 189.1 L354.9 194.9 L355.8 201 L356.7 207.4 L357.6 214" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.9" stroke-linejoin="round"/><text x="165.9" y="125.6" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">0</text><text x="296.8" y="125.6" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">1</text><text x="34" y="101.6" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">−1</text><line x1="40" y1="249" x2="66" y2="249" stroke="var(--text-main, #0f172a)" stroke-width="2.8"/><text x="72" y="254" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">ln(1 + x)</text><line x1="160" y1="249" x2="186" y2="249" stroke="var(--fig-orange, #b45309)" stroke-width="1.9" stroke-dasharray="6 4"/><text x="192" y="254" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-orange, #b45309)">degré 5</text><line x1="275" y1="249" x2="301" y2="249" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.9"/><text x="307" y="254" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-bleu, #2563eb)">degré 10</text></svg>

:::exemple
En $x = 1$, la série $\sum \frac{(-1)^{n-1}}{n}$ converge (série alternée). Le théorème donne sa somme : $\lim\limits_{x \to 1^-} \ln(1 + x) = \ln 2$.
:::

:::contre-exemple La réciproque est fausse
$\sum (-1)^n x^n = \dfrac{1}{1 + x} \to \dfrac{1}{2}$ quand $x \to 1^-$. Pourtant la série $\sum (-1)^n$ diverge. Il faut **vérifier d'abord** que la série converge au bord.
:::

:::question La série dérivée de $\sum_{n \ge 1} \frac{z^n}{n^2}$ se comporte-t-elle de la même façon au bord ?
Non. Le rayon est le même, $1$, mais la série dérivée $\sum \frac{z^{n-1}}{n}$ diverge en $z = 1$. La dérivation conserve le rayon, pas le comportement au bord.
:::`
      },
      {
        title: r`7. Les fonctions analytiques et leurs zéros isolés`,
        content: r`Une série entière est centrée en $0$. On peut aussi se centrer en un point $x_0$, avec des puissances de $x - x_0$.

:::definition Fonction analytique
Soit $I$ un intervalle ouvert de $\mathbb{R}$. Une fonction $f : I \to \mathbb{C}$ est **analytique** sur $I$ si, pour **tout** $x_0 \in I$, il existe $r > 0$ et une suite $(a_n)$ tels que
$$f(x) = \sum_{n \ge 0} a_n (x - x_0)^n$$
dès que $|x - x_0| < r$.
:::

Une telle fonction est $\mathcal{C}^\infty$, et $a_n = \frac{f^{(n)}(x_0)}{n!}$. Les sommes, produits et dérivées de fonctions analytiques sont analytiques.

:::theoreme La somme d'une série entière est analytique
Si $\sum a_n x^n$ a pour rayon $R > 0$, sa somme est analytique sur $]-R ; R[$. En $x_0$, son développement a un rayon au moins égal à $R - |x_0|$.
:::

L'idée : on développe $(x_0 + h)^n$ par la formule du binôme, puis on regroupe les puissances de $h$. C'est permis par convergence absolue, car $|x_0| + |h| < R$.

:::exemple
$f(x) = \dfrac{1}{1 - x}$ en $x_0 = \frac{1}{2}$. On pose $x = \frac{1}{2} + h$ :
$$f(x) = \frac{1}{\frac{1}{2} - h} = \frac{2}{1 - 2h} = \sum_{n \ge 0} 2^{n+1}h^n.$$
Le rayon est $\frac{1}{2}$ : c'est la distance de $\frac{1}{2}$ au point $1$, où $f$ n'est pas définie.
:::

:::theoreme Principe des zéros isolés
Soit $f$ analytique sur un intervalle ouvert $I$, **non identiquement nulle**. Alors chaque zéro $x_0$ de $f$ est **isolé** : il existe $\eta > 0$ tel que $f(x) \neq 0$ pour $0 < |x - x_0| < \eta$.
:::

:::demonstration
Soit $x_0$ un zéro de $f$, et $f(x) = \sum a_n(x - x_0)^n$ près de $x_0$.
1. **Si un des $a_n$ est non nul**, soit $a_p$ le premier. Alors $f(x) = (x - x_0)^p g(x)$, où $g$ est continue et $g(x_0) = a_p \neq 0$. Donc $g$ ne s'annule pas près de $x_0$, et $x_0$ est isolé.
2. **Si tous les $a_n$ sont nuls**, $f$ est nulle près de $x_0$. Montrons que c'est impossible. Soit $A$ l'ensemble des points de $I$ au voisinage desquels $f$ est nulle.
3. $A$ est ouvert par définition, et non vide car $x_0 \in A$.
4. $A$ est fermé dans $I$ : si $y$ est limite de points de $A$, toutes les dérivées de $f$ sont nulles en ces points, donc en $y$ par continuité. Le développement de $f$ en $y$ est nul, donc $y \in A$.
5. $I$ est connexe, donc $A = I$ et $f$ est identiquement nulle : c'est exclu.
:::

:::corollaire Prolongement analytique
Deux fonctions analytiques sur $I$ qui sont égales sur un petit intervalle ouvert de $I$ sont égales sur **tout** $I$. Il suffit même qu'elles soient égales aux points d'une suite injective qui converge dans $I$.
:::

:::contre-exemple Pour une fonction seulement $\mathcal{C}^\infty$
La fonction nulle sur $]-\infty ; 0]$ et égale à $e^{-1/x^2}$ sur $]0 ; +\infty[$ est $\mathcal{C}^\infty$. Elle est nulle sur un intervalle sans être nulle partout. Elle n'est donc pas analytique sur $\mathbb{R}$.
:::

:::question $f$ est analytique sur $\mathbb{R}$ et $f\left(\frac{1}{n}\right) = 0$ pour tout $n \ge 1$. Que dire de $f$ ?
Par continuité, $f(0) = 0$. Ce zéro n'est pas isolé, car $\frac{1}{n} \to 0$. Donc $f$ est la fonction nulle.
:::`
      },
      {
        title: r`8. Vers la variable complexe : fonctions holomorphes`,
        content: r`Pourquoi le développement de $\frac{1}{1 + x^2}$ a-t-il pour rayon $1$, alors que cette fonction est définie et $\mathcal{C}^\infty$ sur tout $\mathbb{R}$ ? La réponse se voit dans le plan complexe.

<svg class="geo-svg-figure" viewBox="0 0 420 250" width="420" height="250" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Plan complexe. Le disque de centre 0 et de rayon 1 est bloqué par les points i et moins i, où la fonction 1 sur 1 plus z au carré n'est pas définie. Sur l'axe réel, rien ne se passe en 1 ni en moins 1." xmlns="http://www.w3.org/2000/svg"><circle cx="200" cy="125" r="75" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.1" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><line x1="30" y1="125" x2="395" y2="125" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><line x1="200" y1="12" x2="200" y2="240" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><circle cx="200" cy="50" r="5" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5"/><circle cx="200" cy="200" r="5" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5"/><text x="211" y="43" font-family="system-ui, sans-serif" font-size="16" fill="var(--fig-rouge, #dc2626)" font-weight="700">i</text><text x="211" y="218" font-family="system-ui, sans-serif" font-size="16" fill="var(--fig-rouge, #dc2626)" font-weight="700">−i</text><text x="280" y="142" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">1</text><text x="120" y="142" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="end">−1</text><circle cx="200" cy="125" r="3" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><text x="206" y="142" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">0</text><text x="245" y="44" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-rouge, #dc2626)">fonction non définie</text><text x="300" y="114" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)">axe réel</text><text x="24" y="60" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-bleu, #2563eb)">disque de</text><text x="24" y="78" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-bleu, #2563eb)">convergence</text></svg>

:::idee
En variable complexe, $\frac{1}{1 + z^2}$ n'est pas définie en $z = i$ ni en $z = -i$. Ces deux points sont à la distance $1$ de $0$ : ils empêchent le disque de convergence de grandir.
:::

:::definition Fonction holomorphe
Soit $U$ un ouvert de $\mathbb{C}$. Une fonction $f : U \to \mathbb{C}$ est **holomorphe** sur $U$ si, pour tout $z_0 \in U$, le quotient $\dfrac{f(z_0 + h) - f(z_0)}{h}$ a une limite dans $\mathbb{C}$ quand $h \to 0$ **dans $\mathbb{C}$**. Cette limite est notée $f'(z_0)$.
:::

:::theoreme Conditions de Cauchy-Riemann
On écrit $f(x + iy) = P(x, y) + iQ(x, y)$, avec $P$ et $Q$ réelles. Alors $f$ est holomorphe sur $U$ si et seulement si $P$ et $Q$ sont différentiables et
$$\frac{\partial P}{\partial x} = \frac{\partial Q}{\partial y}, \qquad \frac{\partial P}{\partial y} = -\frac{\partial Q}{\partial x}.$$
:::

:::exemple
Pour $f(z) = z^2$ : $P = x^2 - y^2$ et $Q = 2xy$. On a bien $\frac{\partial P}{\partial x} = 2x = \frac{\partial Q}{\partial y}$ et $\frac{\partial P}{\partial y} = -2y = -\frac{\partial Q}{\partial x}$.
:::

:::contre-exemple La conjugaison
Pour $f(z) = \overline{z}$ : $P = x$ et $Q = -y$. Alors $\frac{\partial P}{\partial x} = 1$ et $\frac{\partial Q}{\partial y} = -1$. Cette fonction n'est holomorphe nulle part.
:::

:::theoreme Holomorphe et analytique
• La somme d'une série entière est holomorphe sur $D(0, R)$, de dérivée $\sum n a_n z^{n-1}$.
• Réciproquement (**admis**, théorie de Cauchy), une fonction holomorphe sur $U$ est développable en série entière sur tout disque ouvert $D(z_0, r) \subset U$.
:::

:::remarque
C'est très différent de la variable réelle. Une seule dérivée au sens complexe suffit pour être développable en série entière. En variable réelle, même une infinité de dérivées ne suffit pas.
:::

:::question Quel est le rayon du développement en $0$ de $\frac{1}{z^2 - 2z + 5}$ ?
Le dénominateur s'annule pour $z = 1 \pm 2i$, de module $\sqrt{5}$. La fonction est holomorphe sur $D(0, \sqrt{5})$, donc $R \ge \sqrt{5}$. Son module tend vers $+\infty$ en $1 + 2i$, donc le disque ne peut pas être plus grand : $R = \sqrt{5}$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Déterminer un rayon de convergence (cas standard et cas lacunaire)',
        example: r`Déterminer les rayons de $\sum\limits_{n \ge 1} \dfrac{n!}{n^n}z^n$ et de $\sum\limits_{n \ge 0} 2^n z^{2n}$.`,
        steps: [
          r`**Vérifier les hypothèses.** Dans la première série, $a_n = \dfrac{n!}{n^n}$ n'est jamais nul : la règle de d'Alembert peut s'appliquer.`,
          r`**Calculer le rapport.** $\dfrac{a_{n+1}}{a_n} = \dfrac{(n+1)!\,n^n}{(n+1)^{n+1}\,n!} = \left(\dfrac{n}{n+1}\right)^n = \left(1 + \dfrac{1}{n}\right)^{-n} \to e^{-1}$. Donc $R = e$.`,
          r`**Repérer une série lacunaire.** Dans la seconde, les coefficients d'indice impair sont nuls : le rapport $\frac{a_{n+1}}{a_n}$ n'a pas de sens.`,
          r`**Poser $u = z^2$.** La série $\sum 2^n u^n$ a pour rayon $\frac{1}{2}$. Il y a donc convergence si $|z|^2 < \frac{1}{2}$ et divergence grossière si $|z|^2 > \frac{1}{2}$.`,
          r`**Conclusion.** Le second rayon vaut $\dfrac{1}{\sqrt{2}}$. Contrôle avec la somme : pour $|z| < \frac{1}{\sqrt{2}}$, c'est $\frac{1}{1 - 2z^2}$, non définie en $z = \frac{1}{\sqrt{2}}$.`
        ]
      },
      {
        title: 'Méthode : Étudier la convergence sur le bord du disque',
        example: r`Pour quels $z \in \mathbb{C}$ la série $\sum\limits_{n \ge 1} \dfrac{z^n}{n\,2^n}$ converge-t-elle ?`,
        steps: [
          r`**Rayon.** $\dfrac{a_{n+1}}{a_n} = \dfrac{n}{2(n+1)} \to \dfrac{1}{2}$, donc $R = 2$ : convergence absolue si $|z| < 2$, divergence si $|z| > 2$.`,
          r`**Paramétrer le bord.** Pour $|z| = 2$, on écrit $z = 2e^{i\theta}$. Le terme général devient $\dfrac{e^{in\theta}}{n}$.`,
          r`**Tester la convergence absolue.** $\left|\dfrac{e^{in\theta}}{n}\right| = \dfrac{1}{n}$ : la série ne converge pas absolument. Il faut étudier chaque point. En $z = 2$, c'est la série harmonique, qui diverge.`,
          r`**Autres points : critère de Dirichlet.** Si $z \neq 2$, les sommes $\sum\limits_{n=1}^N e^{in\theta}$ sont bornées par $\dfrac{1}{|\sin(\theta/2)|}$, et $\dfrac{1}{n}$ décroît vers $0$. La série converge.`,
          r`**Conclusion.** La série converge si et seulement si $|z| \le 2$ et $z \neq 2$. Contrôle : en $z = -2$, on trouve $\sum \frac{(-1)^n}{n}$, série alternée convergente.`
        ]
      },
      {
        title: r`Méthode : Calculer la somme d'une série numérique avec le théorème radial d'Abel`,
        example: r`Calculer $\displaystyle\sum_{n \ge 0} \frac{(-1)^n}{2n+1} = 1 - \frac{1}{3} + \frac{1}{5} - \frac{1}{7} + \dots$`,
        steps: [
          r`**Introduire une série entière.** On pose $f(x) = \sum\limits_{n \ge 0} \dfrac{(-1)^n}{2n+1}x^{2n+1}$. Avec $u = x^2$, on trouve un rayon égal à $1$.`,
          r`**Calculer $f$ sur $]-1 ; 1[$.** On dérive terme à terme : $f'(x) = \sum\limits_{n \ge 0} (-x^2)^n = \dfrac{1}{1 + x^2}$. Comme $f(0) = 0$, $f(x) = \arctan x$.`,
          r`**Vérifier la convergence au bord.** En $x = 1$, $\sum \dfrac{(-1)^n}{2n+1}$ converge : c'est une série alternée dont le terme décroît vers $0$ en valeur absolue.`,
          r`**Conclusion.** Par le théorème radial d'Abel, $\sum\limits_{n \ge 0} \dfrac{(-1)^n}{2n+1} = \lim\limits_{x \to 1^-} \arctan x = \dfrac{\pi}{4}$. Le même raisonnement avec $\ln(1 + x)$ donne $\sum\limits_{n \ge 1} \dfrac{(-1)^{n-1}}{n} = \ln 2$.`
        ]
      },
      {
        title: 'Méthode : Résoudre une équation différentielle avec une série entière',
        example: r`Trouver la solution développable en série entière de $y'' + xy' + y = 0$, avec $y(0) = 1$ et $y'(0) = 0$.`,
        steps: [
          r`**Supposer la solution trouvée.** Soit $y(x) = \sum\limits_{n \ge 0} a_n x^n$ une solution de rayon $R > 0$. Alors $a_0 = y(0) = 1$ et $a_1 = y'(0) = 0$.`,
          r`**Tout écrire avec $x^n$.** $y'' = \sum\limits_{n \ge 0} (n+2)(n+1)a_{n+2}x^n$ et $xy' = \sum\limits_{n \ge 0} n a_n x^n$.`,
          r`**Identifier les coefficients.** Pour tout $n$ : $(n+2)(n+1)a_{n+2} + (n+1)a_n = 0$, donc $a_{n+2} = -\dfrac{a_n}{n+2}$.`,
          r`**Résoudre la récurrence.** $a_1 = 0$, donc tous les $a_{2p+1}$ sont nuls. Et $a_{2p} = \dfrac{(-1)^p}{2 \times 4 \times \dots \times (2p)} = \dfrac{(-1)^p}{2^p\,p!}$.`,
          r`**Vérifier le rayon.** La série $\sum \dfrac{(-1)^p}{2^p\,p!}x^{2p}$ a un rayon infini. Les calculs sont donc valables sur $\mathbb{R}$, et la somme est bien solution.`,
          r`**Conclusion.** $y(x) = \sum\limits_{p \ge 0} \dfrac{1}{p!}\left(-\dfrac{x^2}{2}\right)^p = e^{-x^2/2}$. Contrôle : $y' = -xy$, donc $y'' = -y - xy'$.`
        ]
      }
    ],
    traps: [
      r`La règle de d'Alembert sur $\frac{a_{n+1}}{a_n}$ suppose les coefficients non nuls à partir d'un certain rang. Pour $\sum a_n z^{2n}$, poser $u = z^2$ ou raisonner sur la série numérique.`,
      r`Si $\left|\frac{a_{n+1}}{a_n}\right| \to \ell$, le rayon est $\frac{1}{\ell}$ et non $\ell$.`,
      r`La convergence est normale sur les disques fermés $\overline{D}(0, \rho)$ avec $\rho < R$, pas toujours sur tout le disque ouvert $D(0, R)$.`,
      r`La réciproque du théorème radial d'Abel est fausse : $\sum (-1)^n x^n \to \frac{1}{2}$ quand $x \to 1^-$, mais $\sum (-1)^n$ diverge.`,
      r`La dérivation conserve le rayon mais pas le comportement au bord : $\sum \frac{z^n}{n^2}$ converge pour $|z| = 1$, sa dérivée diverge en $z = 1$.`,
      r`Une fonction $\mathcal{C}^\infty$ n'est pas toujours développable en série entière : $e^{-1/x^2}$, prolongée par $0$, a une série de Taylor nulle en $0$.`,
      r`Le rayon d'une somme peut dépasser le minimum des rayons quand ceux-ci sont égaux : $\sum z^n$ et $\sum (-z^n)$ ont pour somme la série nulle.`
    ],
    recap: [
      r`Lemme d'Abel : si $(a_n z_0^n)$ est bornée, $\sum a_n z^n$ converge normalement sur $\overline{D}(0, \rho)$ pour $\rho < |z_0|$.`,
      r`$|z| < R$ : convergence absolue. $|z| > R$ : divergence grossière. $|z| = R$ : à étudier.`,
      r`Règle de d'Alembert : $\left|\frac{a_{n+1}}{a_n}\right| \to \ell \implies R = \frac{1}{\ell}$. Hadamard : $\frac{1}{R} = \limsup |a_n|^{1/n}$.`,
      r`Sur $]-R ; R[$, la somme est $\mathcal{C}^\infty$. On dérive et on intègre terme à terme, sans changer le rayon.`,
      r`Unicité : $a_n = \frac{f^{(n)}(0)}{n!}$.`,
      r`Théorème radial d'Abel : si $\sum a_n R^n$ converge, alors $\lim_{x \to R^-} \sum a_n x^n = \sum a_n R^n$.`,
      r`Une fonction analytique non nulle sur un intervalle a des zéros isolés.`,
      r`En variable complexe, holomorphe équivaut à analytique (admis).`
    ],
    flashcards: [
      { q: r`Énoncer le lemme d'Abel.`, a: r`Si $(a_n z_0^n)$ est bornée avec $z_0 \neq 0$, alors $\sum a_n z^n$ converge normalement sur tout disque fermé $\overline{D}(0, \rho)$ avec $\rho < |z_0|$.` },
      { q: r`Énoncer la formule de Hadamard.`, a: r`$\frac{1}{R} = \limsup_{n \to +\infty} |a_n|^{1/n}$.` },
      { q: r`Comment se comporte la série pour $|z| > R$ ?`, a: r`La suite $(a_n z^n)$ n'est pas bornée : la série diverge grossièrement.` },
      { q: r`Énoncer le théorème radial d'Abel.`, a: r`Si $\sum a_n R^n$ converge (avec $0 < R < +\infty$ le rayon), alors $\lim_{x \to R^-} \sum a_n x^n = \sum a_n R^n$.` },
      { q: r`Quel est le lien entre les coefficients et les dérivées de la somme ?`, a: r`$a_n = \frac{f^{(n)}(0)}{n!}$ : le développement en série entière est unique.` },
      { q: r`Quel est le rayon de $\sum \frac{n!}{n^n}z^n$ ?`, a: r`$R = e$, car $\frac{a_{n+1}}{a_n} = \left(1 + \frac{1}{n}\right)^{-n} \to e^{-1}$.` },
      { q: r`Donner le développement en série entière de $\ln(1 + x)$.`, a: r`$\ln(1 + x) = \sum_{n \ge 1} \frac{(-1)^{n-1}x^n}{n}$ pour $|x| < 1$ (et aussi pour $x = 1$).` },
      { q: r`Énoncer le principe des zéros isolés.`, a: r`Si $f$ est analytique sur un intervalle ouvert et non identiquement nulle, chacun de ses zéros est isolé.` },
      { q: r`Pourquoi le développement en $0$ de $\frac{1}{1 + x^2}$ a-t-il pour rayon $1$ ?`, a: r`En variable complexe, $\frac{1}{1 + z^2}$ n'est pas définie en $\pm i$, à la distance $1$ de $0$.` }
    ]
  };
})();
