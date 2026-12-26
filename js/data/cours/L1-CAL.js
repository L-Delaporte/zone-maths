/**
 * Cours L1-CAL : sommes et produits, binôme, trigonométrie, valeur absolue, inégalités. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L1-CAL'] = {
    title: r`L1-CAL : Calculer en licence : sommes, binôme, trigonométrie et inégalités`,
    domain: 'Outils de Calcul',
    intro: r`Au lycée, un calcul tient souvent en trois lignes. En licence, on additionne $n$ termes sans connaître $n$, on développe $(a + b)^n$, on encadre des nombres qu'on ne sait pas calculer.

**La question du chapitre :** comment mener ces calculs vite et sans erreur ? On rassemble ici les outils dont tous les autres chapitres se servent. Le programme de Terminale suffit pour commencer : aucun autre chapitre de licence n'est nécessaire.`,
    prerequis: [
      { pour: 'calcul algébrique, fonctions et dérivées du lycée' },
      { pour: 'cosinus, sinus et cercle trigonométrique' },
      { pour: 'raisonnement par récurrence' }
    ],
    objectives: [
      r`Repérer et éviter les erreurs de calcul classiques : racines, puissances, fractions, inégalités.`,
      r`Lire et transformer une somme $\Sigma$ ou un produit $\Pi$ : linéarité, découpage, changement d'indice.`,
      r`Calculer une somme : somme connue, télescopage, somme double.`,
      r`Développer avec la formule du binôme et trouver un coefficient sans tout développer.`,
      r`Retrouver les formules de trigonométrie, linéariser, transformer $a\cos x + b\sin x$.`,
      r`Résoudre une équation ou une inéquation trigonométrique.`,
      r`Travailler avec une valeur absolue ou une partie entière.`,
      r`Démontrer une inégalité en choisissant le bon outil.`
    ],
    keyPoints: [
      {
        title: r`1. Calculer juste : les règles sûres et les erreurs classiques`,
        content: r`Beaucoup de points se perdent en première année à cause d'une règle inventée. On commence donc par fixer celles qui sont sûres.

:::propriete Puissances et racines
Pour $a > 0$, $b > 0$ et $m, n$ entiers relatifs :
• $a^m a^n = a^{m+n}$, $\dfrac{a^m}{a^n} = a^{m-n}$ et $(a^m)^n = a^{mn}$ ;
• $(ab)^n = a^n b^n$ ;
• $\sqrt{ab} = \sqrt{a}\,\sqrt{b}$ (même si $a$ ou $b$ est nul) et $\sqrt{\dfrac{a}{b}} = \dfrac{\sqrt{a}}{\sqrt{b}}$.

Pour **tout** réel $x$ : $\sqrt{x^2} = |x|$. Par convention, $x^0 = 1$, même pour $x = 0$.
:::

:::exemple Trois calculs types
• $\dfrac{6^5}{2^3 \times 3^4} = \dfrac{2^5 \times 3^5}{2^3 \times 3^4} = 2^2 \times 3 = 12$.
• $\sqrt{72} = \sqrt{36 \times 2} = 6\sqrt{2}$.
• On fait disparaître une racine au dénominateur avec la **quantité conjuguée** :
$$\frac{1}{\sqrt{5} - 2} = \frac{\sqrt{5} + 2}{(\sqrt{5})^2 - 2^2} = \sqrt{5} + 2.$$
:::

Voici les erreurs les plus fréquentes. Chacune est réfutée par un test avec de petits nombres.

| Égalité **fausse** en général | Test | Règle juste |
|:---|:---|:---|
| $(a + b)^2 = a^2 + b^2$ | $a = b = 1$ : $4 \neq 2$ | $a^2 + 2ab + b^2$ |
| $\sqrt{a + b} = \sqrt{a} + \sqrt{b}$ | $a = 9$, $b = 16$ : $5 \neq 7$ | pas de formule |
| $\sqrt{x^2} = x$ | $x = -3$ : $3 \neq -3$ | $\sqrt{x^2} = \lvert x \rvert$ |
| $\frac{1}{a + b} = \frac{1}{a} + \frac{1}{b}$ | $a = b = 1$ : $\frac{1}{2} \neq 2$ | $\frac{1}{a} + \frac{1}{b} = \frac{a + b}{ab}$ |
| $\frac{a + b}{a} = b$ | $a = b = 1$ : $2 \neq 1$ | $1 + \frac{b}{a}$ |
| $2 \times 3^n = 6^n$ | $n = 2$ : $18 \neq 36$ | pas de simplification |
| $(-x)^2 = -x^2$ | $x = 1$ : $1 \neq -1$ | $(-x)^2 = x^2$ |

:::idee Le réflexe à prendre
Devant une formule douteuse, on la teste avec deux ou trois petits nombres. Un seul échec suffit à la rejeter. Un test réussi, lui, ne prouve rien.
:::

:::attention Simplifier et diviser
• On ne simplifie que par un **facteur** commun à tout le numérateur et à tout le dénominateur.
• On ne divise jamais une équation par une quantité qui peut être nulle. De $x^2 = 3x$, on ne déduit pas $x = 3$ : on écrit $x(x - 3) = 0$, donc $x = 0$ ou $x = 3$.
:::

Les inégalités demandent plus de soin que les égalités : certaines opérations changent leur sens.

:::propriete Opérations sur les inégalités
Soient $a \le b$ deux réels.
• **Ajouter** un même nombre : le sens est conservé.
• **Multiplier** par $c > 0$ : le sens est conservé. Par $c < 0$ : il est **renversé**, $ca \ge cb$.
• **Additionner** deux inégalités de même sens : c'est permis.
• **Multiplier** deux inégalités membre à membre : seulement si tout est positif.
• **Inverser** : si $0 < a \le b$, alors $\dfrac{1}{b} \le \dfrac{1}{a}$.
• **Élever au carré** : si $0 \le a \le b$, alors $a^2 \le b^2$.
:::

:::exemple Encadrer une différence, un quotient
On sait que $1 \le x \le 3$ et $2 \le y \le 5$. On ne soustrait **jamais** deux encadrements. On écrit $x - y = x + (-y)$.

En multipliant par $-1$ : $-5 \le -y \le -2$. On additionne : $-4 \le x - y \le 1$.

On ne les divise pas non plus. On écrit $\dfrac{x}{y} = x \times \dfrac{1}{y}$, avec $\dfrac{1}{5} \le \dfrac{1}{y} \le \dfrac{1}{2}$. Tout est positif, donc on multiplie : $\dfrac{1}{5} \le \dfrac{x}{y} \le \dfrac{3}{2}$.
:::

:::question Si $x < 3$, a-t-on $x^2 < 9$ ?
Pas toujours : $x = -4$ vérifie $x < 3$, mais $x^2 = 16$. La fonction carré n'est croissante que sur $[0 ; +\infty[$. L'énoncé juste est : $x^2 < 9 \iff -3 < x < 3$.
:::`
      },
      {
        title: r`2. Lire une somme $\Sigma$ et un produit $\Pi$`,
        content: r`Écrire « $1 + 2 + \dots + n$ » devient vite long et ambigu. Le symbole $\Sigma$ dit exactement quels nombres on additionne.

:::definition
Soient $m \le n$ deux entiers et $a_m, a_{m+1}, \dots, a_n$ des nombres.
$$\sum_{k=m}^{n} a_k = a_m + a_{m+1} + \dots + a_n,$$
$$\prod_{k=m}^{n} a_k = a_m \times a_{m+1} \times \dots \times a_n.$$
On lit : « somme, pour $k$ allant de $m$ à $n$, des $a_k$ ». La lettre $k$ est l'**indice**.

Par convention, une somme sans terme vaut $0$ et un produit sans facteur vaut $1$.
:::

Pour lire une somme, on remplace $k$ par la première valeur, puis par la suivante, et ainsi de suite jusqu'à la dernière.

:::exemple Quatre lectures
• $\displaystyle\sum_{k=2}^{5} k^2 = 4 + 9 + 16 + 25 = 54$.
• $\displaystyle\sum_{k=0}^{3} (2k + 1) = 1 + 3 + 5 + 7 = 16$.
• $\displaystyle\sum_{k=1}^{4} (-1)^k k = -1 + 2 - 3 + 4 = 2$.
• $\displaystyle\prod_{k=1}^{3} \frac{k + 1}{k} = \frac{2}{1} \times \frac{3}{2} \times \frac{4}{3} = 4$.
:::

:::propriete Compter les termes
De $m$ à $n$, il y a $n - m + 1$ entiers. Donc, si $c$ ne dépend pas de $k$ : $\displaystyle\sum_{k=m}^{n} c = (n - m + 1)\,c$.
:::

:::exemple
$\displaystyle\sum_{k=5}^{20} 3 = 16 \times 3 = 48$, car il y a $20 - 5 + 1 = 16$ termes, et non $15$.
:::

**L'indice est muet.** On peut changer sa lettre sans rien changer au résultat : $\displaystyle\sum_{k=1}^{n} k^2 = \sum_{j=1}^{n} j^2$. Le résultat dépend de $n$, jamais de $k$.

:::attention
• Un résultat final qui contient encore l'indice $k$ est faux.
• L'indice et la borne portent deux lettres différentes : $\displaystyle\sum_{n=1}^{n} n$ n'a pas de sens.
:::

:::propriete Les règles de calcul
• **Linéarité** : $\displaystyle\sum_{k=m}^{n} (\lambda a_k + \mu b_k) = \lambda \sum_{k=m}^{n} a_k + \mu \sum_{k=m}^{n} b_k$.
• **Découpage** : si $m \le p < n$, $\displaystyle\sum_{k=m}^{n} a_k = \sum_{k=m}^{p} a_k + \sum_{k=p+1}^{n} a_k$.
• **Produit** : $\displaystyle\prod_{k=1}^{n} (a_k b_k) = \prod_{k=1}^{n} a_k \times \prod_{k=1}^{n} b_k$, et $\displaystyle\prod_{k=1}^{n} (\lambda a_k) = \lambda^n \prod_{k=1}^{n} a_k$.
:::

:::exemple La linéarité
$$\begin{aligned} \sum_{k=1}^{4} (3k + 2) &= 3\sum_{k=1}^{4} k + \sum_{k=1}^{4} 2 \\ &= 3 \times 10 + 8 = 38. \end{aligned}$$
Contrôle direct : $5 + 8 + 11 + 14 = 38$.
:::

:::contre-exemple La somme d'un produit n'est pas le produit des sommes
$\displaystyle\sum_{k=1}^{2} k \times k = 1 + 4 = 5$, mais $\left(\displaystyle\sum_{k=1}^{2} k\right) \times \left(\displaystyle\sum_{k=1}^{2} k\right) = 3 \times 3 = 9$.
:::

:::question Combien vaut $\displaystyle\prod_{k=1}^{n} 2k$ ?
Le facteur $2$ apparaît $n$ fois : on trouve $2^n \times (1 \times 2 \times \dots \times n)$. Le produit des entiers de $1$ à $n$ se note $n!$ et se lit « factorielle $n$ » (partie 6). La réponse est donc $2^n\, n!$. Pour $n = 3$ : $2 \times 4 \times 6 = 48 = 2^3 \times 6$.
:::`
      },
      {
        title: r`3. Changer d'indice et télescoper`,
        content: r`:::idee
Changer d'indice, c'est renuméroter les termes. On additionne les mêmes nombres : le total ne bouge pas.
:::

:::exemple Décaler l'indice
La somme $S = \displaystyle\sum_{k=3}^{6} (k - 2)^2$ vaut $1 + 4 + 9 + 16$. On pose $j = k - 2$. Trois choses changent :
1. **la borne du bas** : $k = 3$ donne $j = 1$ ;
2. **la borne du haut** : $k = 6$ donne $j = 4$ ;
3. **le terme** : $k - 2$ devient $j$ (et, si $k$ apparaît ailleurs, on le remplace par $j + 2$).

Donc $S = \displaystyle\sum_{j=1}^{4} j^2 = 30$.
:::

:::propriete Deux changements d'indice utiles
• **Décalage** $j = k + p$ : $\displaystyle\sum_{k=m}^{n} a_{k+p} = \sum_{j=m+p}^{n+p} a_j$.
• **Renversement** $j = n - k$ : $\displaystyle\sum_{k=0}^{n} a_k = \sum_{j=0}^{n} a_{n-j}$. On additionne en partant de la fin.
:::

:::attention On ne peut pas poser $j = 2k$
$\displaystyle\sum_{k=1}^{3} 2k = 2 + 4 + 6 = 12$, mais $\displaystyle\sum_{j=2}^{6} j = 2 + 3 + 4 + 5 + 6 = 20$. Le nouvel indice sauterait les nombres impairs. Il doit parcourir **tous** les entiers entre ses bornes.
:::

Le changement d'indice explique le calcul le plus utile du chapitre. Quand chaque terme est une différence de deux termes voisins, presque tout s'annule.

:::theoreme Somme télescopique
$$\sum_{k=m}^{n} (a_{k+1} - a_k) = a_{n+1} - a_m.$$
Avec la différence dans l'autre sens : $\displaystyle\sum_{k=m}^{n} (a_k - a_{k+1}) = a_m - a_{n+1}$.

De même, si aucun $a_k$ n'est nul : $\displaystyle\prod_{k=m}^{n} \frac{a_{k+1}}{a_k} = \frac{a_{n+1}}{a_m}$.
:::

:::demonstration
1. Par linéarité, la somme vaut $\displaystyle\sum_{k=m}^{n} a_{k+1} - \sum_{k=m}^{n} a_k$.
2. On pose $j = k + 1$ dans la première : elle devient $\displaystyle\sum_{j=m+1}^{n+1} a_j$.
3. Les termes d'indices $m + 1$ à $n$ sont dans les deux sommes : ils s'annulent.
4. Il reste $a_{n+1}$ dans la première et $a_m$ dans la seconde. En multipliant par $-1$, on obtient l'autre sens. Pour le produit, on simplifie de la même façon.
:::

:::exemple Une fraction coupée en deux
On remarque que $\dfrac{1}{k} - \dfrac{1}{k + 1} = \dfrac{(k + 1) - k}{k(k + 1)} = \dfrac{1}{k(k + 1)}$. Donc
$$\begin{aligned} \sum_{k=1}^{n} \frac{1}{k(k + 1)} &= \sum_{k=1}^{n} \left(\frac{1}{k} - \frac{1}{k + 1}\right) \\ &= 1 - \frac{1}{n + 1}. \end{aligned}$$
Contrôle pour $n = 2$ : $\dfrac{1}{2} + \dfrac{1}{6} = \dfrac{2}{3} = 1 - \dfrac{1}{3}$.
:::

:::exemple Avec la quantité conjuguée
$\dfrac{1}{\sqrt{k + 1} + \sqrt{k}} = \dfrac{\sqrt{k + 1} - \sqrt{k}}{(k + 1) - k} = \sqrt{k + 1} - \sqrt{k}$. Donc
$$\sum_{k=1}^{n} \frac{1}{\sqrt{k + 1} + \sqrt{k}} = \sqrt{n + 1} - 1.$$
:::

:::question Que reste-t-il de $\displaystyle\sum_{k=1}^{n} \left(\frac{1}{k} - \frac{1}{k + 2}\right)$ ?
Le décalage est de $2$, donc il reste **deux** termes au début et **deux** à la fin : $1 + \dfrac{1}{2} - \dfrac{1}{n + 1} - \dfrac{1}{n + 2}$. Contrôle pour $n = 1$ : $1 - \dfrac{1}{3} = \dfrac{2}{3}$ et $\dfrac{3}{2} - \dfrac{1}{2} - \dfrac{1}{3} = \dfrac{2}{3}$.
:::`
      },
      {
        title: r`4. Les sommes à connaître par cœur`,
        content: r`Quelques sommes reviennent sans arrêt. Avec la linéarité, elles suffisent pour additionner n'importe quel polynôme en $k$ de petit degré.

:::theoreme Entiers, carrés, cubes
Pour tout $n \ge 1$ :
$$\begin{aligned} \sum_{k=1}^{n} k &= \frac{n(n + 1)}{2}, \\ \sum_{k=1}^{n} k^2 &= \frac{n(n + 1)(2n + 1)}{6}, \\ \sum_{k=1}^{n} k^3 &= \left(\frac{n(n + 1)}{2}\right)^2. \end{aligned}$$
:::

<svg class="geo-svg-figure" viewBox="0 0 270 190" width="270" height="190" style="width:100%; max-width:270px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Rectangle de 4 lignes et 5 colonnes de carreaux. Un escalier bleu contient 1, 2, 3 puis 4 carreaux par ligne ; un escalier orange identique, retourné, en contient 4, 3, 2 puis 1. Ensemble, ils remplissent le rectangle de 20 carreaux." xmlns="http://www.w3.org/2000/svg"><rect x="60" y="34" width="30" height="30" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="1"/><rect x="90" y="34" width="30" height="30" fill="var(--fig-orange, #b45309)" fill-opacity="0.2" stroke="var(--text-main, #0f172a)" stroke-width="1"/><rect x="120" y="34" width="30" height="30" fill="var(--fig-orange, #b45309)" fill-opacity="0.2" stroke="var(--text-main, #0f172a)" stroke-width="1"/><rect x="150" y="34" width="30" height="30" fill="var(--fig-orange, #b45309)" fill-opacity="0.2" stroke="var(--text-main, #0f172a)" stroke-width="1"/><rect x="180" y="34" width="30" height="30" fill="var(--fig-orange, #b45309)" fill-opacity="0.2" stroke="var(--text-main, #0f172a)" stroke-width="1"/><rect x="60" y="64" width="30" height="30" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="1"/><rect x="90" y="64" width="30" height="30" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="1"/><rect x="120" y="64" width="30" height="30" fill="var(--fig-orange, #b45309)" fill-opacity="0.2" stroke="var(--text-main, #0f172a)" stroke-width="1"/><rect x="150" y="64" width="30" height="30" fill="var(--fig-orange, #b45309)" fill-opacity="0.2" stroke="var(--text-main, #0f172a)" stroke-width="1"/><rect x="180" y="64" width="30" height="30" fill="var(--fig-orange, #b45309)" fill-opacity="0.2" stroke="var(--text-main, #0f172a)" stroke-width="1"/><rect x="60" y="94" width="30" height="30" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="1"/><rect x="90" y="94" width="30" height="30" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="1"/><rect x="120" y="94" width="30" height="30" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="1"/><rect x="150" y="94" width="30" height="30" fill="var(--fig-orange, #b45309)" fill-opacity="0.2" stroke="var(--text-main, #0f172a)" stroke-width="1"/><rect x="180" y="94" width="30" height="30" fill="var(--fig-orange, #b45309)" fill-opacity="0.2" stroke="var(--text-main, #0f172a)" stroke-width="1"/><rect x="60" y="124" width="30" height="30" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="1"/><rect x="90" y="124" width="30" height="30" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="1"/><rect x="120" y="124" width="30" height="30" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="1"/><rect x="150" y="124" width="30" height="30" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35" stroke="var(--text-main, #0f172a)" stroke-width="1"/><rect x="180" y="124" width="30" height="30" fill="var(--fig-orange, #b45309)" fill-opacity="0.2" stroke="var(--text-main, #0f172a)" stroke-width="1"/><g font-family="system-ui, sans-serif" font-size="14"><text x="50" y="54" text-anchor="end" fill="var(--fig-bleu, #2563eb)" font-weight="700">1</text><text x="220" y="54" fill="var(--fig-orange, #b45309)" font-weight="700">4</text><text x="50" y="84" text-anchor="end" fill="var(--fig-bleu, #2563eb)" font-weight="700">2</text><text x="220" y="84" fill="var(--fig-orange, #b45309)" font-weight="700">3</text><text x="50" y="114" text-anchor="end" fill="var(--fig-bleu, #2563eb)" font-weight="700">3</text><text x="220" y="114" fill="var(--fig-orange, #b45309)" font-weight="700">2</text><text x="50" y="144" text-anchor="end" fill="var(--fig-bleu, #2563eb)" font-weight="700">4</text><text x="220" y="144" fill="var(--fig-orange, #b45309)" font-weight="700">1</text><text x="135" y="22" text-anchor="middle" fill="var(--text-main, #0f172a)">5 carreaux</text><text x="135" y="176" text-anchor="middle" fill="var(--text-main, #0f172a)">4 lignes de 5 carreaux</text></g></svg>

La figure montre la première formule pour $n = 4$. Deux escaliers identiques forment un rectangle de $4 \times 5$ carreaux, donc $1 + 2 + 3 + 4 = \dfrac{4 \times 5}{2} = 10$.

:::exemple
• $1 + 2 + \dots + 100 = \dfrac{100 \times 101}{2} = 5\,050$.
• $1^2 + 2^2 + \dots + 10^2 = \dfrac{10 \times 11 \times 21}{6} = 385$.
• $1^3 + 2^3 + \dots + 10^3 = 55^2 = 3\,025$.
:::

:::demonstration de la somme des entiers, par renversement
1. On pose $S = \displaystyle\sum_{k=1}^{n} k$. En partant de la fin, $S = \displaystyle\sum_{k=1}^{n} (n + 1 - k)$.
2. On additionne : $2S = \displaystyle\sum_{k=1}^{n} \big(k + (n + 1 - k)\big) = \sum_{k=1}^{n} (n + 1)$.
3. Il y a $n$ termes égaux à $n + 1$ : $2S = n(n + 1)$.
:::

:::demonstration de la somme des carrés, par télescopage
1. On développe : $(k + 1)^3 - k^3 = 3k^2 + 3k + 1$.
2. On additionne de $k = 1$ à $n$. À gauche, la somme est télescopique. En notant $C = \displaystyle\sum_{k=1}^{n} k^2$ :
$$(n + 1)^3 - 1 = 3C + \frac{3n(n + 1)}{2} + n.$$
3. On isole $C$ : $3C = (n + 1)^3 - (n + 1) - \dfrac{3n(n + 1)}{2}$.
4. On factorise par $n + 1$ : $3C = (n + 1)\left(n^2 + 2n - \dfrac{3n}{2}\right) = \dfrac{n(n + 1)(2n + 1)}{2}$. On divise par $3$.
:::

:::demonstration de la somme des cubes, par télescopage
1. On pose $a_k = \dfrac{(k - 1)^2 k^2}{4}$. Alors $a_{k+1} - a_k = \dfrac{k^2\big((k + 1)^2 - (k - 1)^2\big)}{4}$.
2. Or $(k + 1)^2 - (k - 1)^2 = 4k$, donc $a_{k+1} - a_k = k^3$.
3. La somme télescope : elle vaut $a_{n+1} - a_1 = \dfrac{n^2(n + 1)^2}{4}$.
:::

:::theoreme Somme géométrique
Si $q \neq 1$ : $\quad \displaystyle\sum_{k=0}^{n} q^k = \frac{1 - q^{n+1}}{1 - q}$.

Plus généralement, en partant de $m$ : $\quad \displaystyle\sum_{k=m}^{n} q^k = q^m \times \frac{1 - q^{\,n-m+1}}{1 - q}$.

À retenir : « premier terme $\times\ \dfrac{1 - q^{\text{nombre de termes}}}{1 - q}$ ». Si $q = 1$, on additionne seulement des $1$ : la somme est égale au nombre de termes.
:::

:::demonstration
$(1 - q)\displaystyle\sum_{k=0}^{n} q^k = \sum_{k=0}^{n} (q^k - q^{k+1}) = 1 - q^{n+1}$, par télescopage. On divise par $1 - q \neq 0$. Pour la seconde formule, on factorise par $q^m$.
:::

:::exemple
• $\displaystyle\sum_{k=0}^{5} 3^k = \frac{1 - 3^6}{1 - 3} = \frac{728}{2} = 364$.
• $\displaystyle\sum_{k=2}^{6} \left(\frac{1}{2}\right)^k = \frac{1}{4} \times \frac{1 - \frac{1}{32}}{1 - \frac{1}{2}} = \frac{31}{64}$ : le premier terme est $\dfrac{1}{4}$ et il y a $5$ termes.
:::

Le même télescopage donne une factorisation très utile.

:::theoreme Factoriser $a^n - b^n$
Pour tous nombres $a$, $b$ et tout entier $n \ge 1$ :
$$a^n - b^n = (a - b)\sum_{k=0}^{n-1} a^{n-1-k}\, b^k.$$
:::

:::demonstration
En développant, $(a - b)\,a^{n-1-k}\,b^k = a^{n-k}\,b^k - a^{n-(k+1)}\,b^{k+1}$. C'est la différence de deux termes voisins. En additionnant de $k = 0$ à $n - 1$, il reste $a^n - b^n$.
:::

:::exemple
• $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$.
• $x^4 - 1 = (x - 1)(x^3 + x^2 + x + 1)$.
• Avec $-b$ à la place de $b$ : $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$.
• $7^n - 2^n = (7 - 2) \times (\text{un entier})$ : c'est toujours un multiple de $5$.
:::

:::question Combien vaut $2 + 4 + 8 + \dots + 2^{10}$ ?
C'est une somme géométrique : premier terme $2$, raison $2$, **dix** termes. Elle vaut $2 \times \dfrac{2^{10} - 1}{2 - 1} = 2\,046$. L'erreur courante est d'appliquer la formule qui commence à $k = 0$ et d'oublier de retirer $2^0 = 1$.
:::`
      },
      {
        title: r`5. Sommer sur un tableau : les sommes doubles`,
        content: r`:::idee
Une somme double additionne tous les nombres d'un tableau. On peut additionner ligne par ligne, ou colonne par colonne : le total est le même.
:::

:::propriete Tableau rectangulaire
$$\sum_{i=1}^{n} \sum_{j=1}^{p} a_{ij} = \sum_{j=1}^{p} \sum_{i=1}^{n} a_{ij}.$$
Si chaque case est un produit $a_i b_j$, la somme double se sépare :
$$\sum_{i=1}^{n} \sum_{j=1}^{p} a_i b_j = \left(\sum_{i=1}^{n} a_i\right)\left(\sum_{j=1}^{p} b_j\right).$$
:::

:::exemple Deux tableaux à $3$ lignes et $2$ colonnes
• $\displaystyle\sum_{i=1}^{3} \sum_{j=1}^{2} ij = (1 + 2 + 3)(1 + 2) = 18$.
• $\displaystyle\sum_{i=1}^{3} \sum_{j=1}^{2} (i + j)$ : ici, on ne peut pas séparer. On calcule d'abord la somme intérieure, où $i$ est fixe : $\displaystyle\sum_{j=1}^{2} (i + j) = 2i + 3$. Puis $\displaystyle\sum_{i=1}^{3} (2i + 3) = 12 + 9 = 21$.
:::

Souvent, on ne garde que les cases situées d'un côté de la diagonale : le tableau est un triangle.

:::propriete Tableau triangulaire
$$\sum_{1 \le i \le j \le n} a_{ij} = \sum_{j=1}^{n} \sum_{i=1}^{j} a_{ij} = \sum_{i=1}^{n} \sum_{j=i}^{n} a_{ij}.$$
:::

<svg class="geo-svg-figure" viewBox="0 0 400 225" width="400" height="225" style="width:100%; max-width:400px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Tableau de 4 lignes et 4 colonnes de points, i numérote les lignes et j les colonnes. Les points pleins sont ceux où i est inférieur ou égal à j : la diagonale et ce qui est au-dessus. La colonne j = 3 contient les points pleins i = 1, 2, 3 ; la ligne i = 2 contient les points pleins j = 2, 3, 4." xmlns="http://www.w3.org/2000/svg"><rect x="155" y="45" width="34" height="126" rx="17" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.14" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><rect x="109" y="91" width="126" height="34" rx="17" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.1" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><circle cx="80" cy="62" r="5.5" fill="var(--text-main, #0f172a)"/><circle cx="126" cy="62" r="5.5" fill="var(--text-main, #0f172a)"/><circle cx="172" cy="62" r="5.5" fill="var(--text-main, #0f172a)"/><circle cx="218" cy="62" r="5.5" fill="var(--text-main, #0f172a)"/><circle cx="80" cy="108" r="4.5" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><circle cx="126" cy="108" r="5.5" fill="var(--text-main, #0f172a)"/><circle cx="172" cy="108" r="5.5" fill="var(--text-main, #0f172a)"/><circle cx="218" cy="108" r="5.5" fill="var(--text-main, #0f172a)"/><circle cx="80" cy="154" r="4.5" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><circle cx="126" cy="154" r="4.5" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><circle cx="172" cy="154" r="5.5" fill="var(--text-main, #0f172a)"/><circle cx="218" cy="154" r="5.5" fill="var(--text-main, #0f172a)"/><circle cx="80" cy="200" r="4.5" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><circle cx="126" cy="200" r="4.5" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><circle cx="172" cy="200" r="4.5" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><circle cx="218" cy="200" r="5.5" fill="var(--text-main, #0f172a)"/><g font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)"><text x="80" y="34" text-anchor="middle">j = 1</text><text x="52" y="67" text-anchor="end">i = 1</text><text x="126" y="34" text-anchor="middle">2</text><text x="52" y="113" text-anchor="end" fill="var(--fig-rouge, #dc2626)" font-weight="700">2</text><text x="172" y="34" text-anchor="middle" fill="var(--fig-bleu, #2563eb)" font-weight="700">3</text><text x="52" y="159" text-anchor="end">3</text><text x="218" y="34" text-anchor="middle">4</text><text x="52" y="205" text-anchor="end">4</text><text x="280" y="67" fill="var(--fig-bleu, #2563eb)" font-weight="700">Colonne j = 3 :</text><text x="280" y="85" fill="var(--fig-bleu, #2563eb)">i va de 1 à 3</text><text x="280" y="122" fill="var(--fig-rouge, #dc2626)" font-weight="700">Ligne i = 2 :</text><text x="280" y="140" fill="var(--fig-rouge, #dc2626)">j va de 2 à 4</text></g></svg>

Pour écrire les bornes, on fixe l'indice extérieur et on demande : quelles valeurs l'autre peut-il prendre ? Sur la figure, $n = 4$. Pour $j = 3$, $i$ va de $1$ à $3$. Pour $i = 2$, $j$ va de $2$ à $4$.

:::exemple Choisir le bon ordre
Calculons $S_n = \displaystyle\sum_{1 \le i \le j \le n} \frac{i}{j}$. À $j$ fixé, $\dfrac{1}{j}$ est constant :
$$\begin{aligned} S_n &= \sum_{j=1}^{n} \frac{1}{j} \sum_{i=1}^{j} i \\ &= \sum_{j=1}^{n} \frac{1}{j} \times \frac{j(j + 1)}{2} \\ &= \sum_{j=1}^{n} \frac{j + 1}{2} = \frac{n(n + 3)}{4}. \end{aligned}$$
Contrôle pour $n = 2$ : $1 + \dfrac{1}{2} + 1 = \dfrac{5}{2}$. Dans l'autre ordre, on tombe sur $\displaystyle\sum_{j=i}^{n} \frac{1}{j}$, qu'on ne sait pas simplifier.
:::

:::attention
Les bornes de la somme extérieure sont des nombres fixes. L'écriture $\displaystyle\sum_{i=1}^{j} \sum_{j=1}^{n} a_{ij}$ n'a pas de sens : à l'extérieur, $j$ n'est pas encore défini.
:::

:::propriete Carré d'une somme
$$\left(\sum_{k=1}^{n} a_k\right)^2 = \sum_{k=1}^{n} a_k^2 + 2\sum_{1 \le i < j \le n} a_i a_j.$$
:::

:::demonstration
1. Le carré est la somme de tous les $a_i a_j$ du tableau carré : $\displaystyle\sum_{i=1}^{n} \sum_{j=1}^{n} a_i a_j$.
2. La diagonale ($i = j$) donne les $a_k^2$.
3. Les cases au-dessus de la diagonale et celles au-dessous ont la même somme, car $a_i a_j = a_j a_i$. D'où le facteur $2$.
:::

:::exemple Avec trois termes
$(a + b + c)^2 = a^2 + b^2 + c^2 + 2ab + 2ac + 2bc$.
:::

:::question Combien y a-t-il de couples $(i, j)$ d'entiers avec $1 \le i < j \le n$ ?
Pour $j$ fixé, $i$ prend $j - 1$ valeurs. Il y en a donc $\displaystyle\sum_{j=1}^{n} (j - 1) = \frac{n(n - 1)}{2}$. Pour $n = 3$, ce sont les trois couples $(1, 2)$, $(1, 3)$ et $(2, 3)$.
:::`
      },
      {
        title: r`6. Factorielles, coefficients binomiaux et formule du binôme`,
        content: r`On sait développer $(a + b)^2$ et $(a + b)^3$. Pour $(a + b)^{10}$, il faut une formule qui donne les coefficients. Ils s'écrivent avec des factorielles.

:::definition Factorielle
$n! = 1 \times 2 \times \dots \times n$ pour $n \ge 1$, et $0! = 1$. On a donc $(n + 1)! = (n + 1) \times n!$.
:::

:::exemple Simplifier sans tout calculer
$\dfrac{10!}{8!} = 10 \times 9 = 90$ et $\dfrac{(n + 2)!}{n!} = (n + 1)(n + 2)$.
:::

:::definition Coefficient binomial
Pour $0 \le k \le n$ : $\quad \displaystyle\binom{n}{k} = \frac{n!}{k!\,(n - k)!}$. On lit « $k$ parmi $n$ ». Pour $k > n$, on pose $\displaystyle\binom{n}{k} = 0$.

C'est le nombre de façons de choisir $k$ objets parmi $n$, sans tenir compte de l'ordre.
:::

:::exemple En pratique : $k$ facteurs en haut, $k!$ en bas
$\displaystyle\binom{10}{3} = \frac{10 \times 9 \times 8}{3 \times 2 \times 1} = 120$. À savoir : $\displaystyle\binom{n}{0} = 1$, $\displaystyle\binom{n}{1} = n$ et $\displaystyle\binom{n}{2} = \frac{n(n - 1)}{2}$.
:::

:::propriete Trois relations
• **Symétrie** : $\displaystyle\binom{n}{k} = \binom{n}{n - k}$ pour $0 \le k \le n$.
• **Pascal** : $\displaystyle\binom{n}{k - 1} + \binom{n}{k} = \binom{n + 1}{k}$ pour $1 \le k \le n$.
• **Sortir le $k$** : $\displaystyle k\binom{n}{k} = n\binom{n - 1}{k - 1}$ pour $1 \le k \le n$.
:::

<svg class="geo-svg-figure" viewBox="0 0 370 205" width="370" height="205" style="width:100%; max-width:370px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Triangle de Pascal, lignes n = 0 à 5 : 1 ; 1, 1 ; 1, 2, 1 ; 1, 3, 3, 1 ; 1, 4, 6, 4, 1 ; 1, 5, 10, 10, 5, 1. Deux traits rouges montrent que 4 et 6, voisins sur la ligne 4, ont pour somme le 10 placé entre eux sur la ligne 5." xmlns="http://www.w3.org/2000/svg"><line x1="172" y1="162" x2="185" y2="173" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><line x1="210" y1="162" x2="197" y2="173" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><g font-family="system-ui, sans-serif" font-size="16" text-anchor="middle" fill="var(--text-main, #0f172a)"><text x="215" y="28" >1</text><text x="191" y="60" >1</text><text x="239" y="60" >1</text><text x="167" y="92" >1</text><text x="215" y="92" >2</text><text x="263" y="92" >1</text><text x="143" y="124" >1</text><text x="191" y="124" >3</text><text x="239" y="124" >3</text><text x="287" y="124" >1</text><text x="119" y="156" >1</text><text x="167" y="156" fill="var(--fig-rouge, #dc2626)" font-weight="700">4</text><text x="215" y="156" fill="var(--fig-rouge, #dc2626)" font-weight="700">6</text><text x="263" y="156" >4</text><text x="311" y="156" >1</text><text x="95" y="188" >1</text><text x="143" y="188" >5</text><text x="191" y="188" fill="var(--fig-rouge, #dc2626)" font-weight="700">10</text><text x="239" y="188" >10</text><text x="287" y="188" >5</text><text x="335" y="188" >1</text></g><g font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)"><text x="10" y="28" >n = 0</text><text x="10" y="60" >n = 1</text><text x="10" y="92" >n = 2</text><text x="10" y="124" >n = 3</text><text x="10" y="156" >n = 4</text><text x="10" y="188" >n = 5</text></g></svg>

:::demonstration de la formule de Pascal, par le calcul
1. On met les deux fractions au dénominateur $k!\,(n + 1 - k)!$ :
$$\begin{aligned} \binom{n}{k - 1} &= \frac{n! \times k}{k!\,(n + 1 - k)!}, \\ \binom{n}{k} &= \frac{n! \times (n + 1 - k)}{k!\,(n + 1 - k)!}. \end{aligned}$$
2. On additionne : $k + (n + 1 - k) = n + 1$.
3. Le total est $\dfrac{(n + 1)!}{k!\,(n + 1 - k)!} = \displaystyle\binom{n + 1}{k}$.
:::

:::demonstration des deux autres relations
1. **Symétrie.** Choisir les $k$ objets qu'on prend revient à choisir les $n - k$ objets qu'on laisse.
2. **Sortir le $k$.** On utilise $k! = k \times (k - 1)!$ et $n! = n \times (n - 1)!$ :
$$k\binom{n}{k} = \frac{n!}{(k - 1)!\,(n - k)!} = n \times \frac{(n - 1)!}{(k - 1)!\,(n - k)!}.$$
3. Comme $n - k = (n - 1) - (k - 1)$, la dernière fraction est $\displaystyle\binom{n - 1}{k - 1}$.
:::

:::theoreme Formule du binôme
Pour tous nombres $a$ et $b$, et tout $n \in \mathbb{N}$ :
$$(a + b)^n = \sum_{k=0}^{n} \binom{n}{k}\, a^{k}\, b^{n - k}.$$
:::

:::demonstration par récurrence sur $n$
1. **Initialisation.** Pour $n = 0$, les deux membres valent $1$.
2. **Hérédité.** On suppose la formule vraie au rang $n$. On la multiplie par $a + b$ :
$$\begin{aligned} (a + b)^{n+1} = {}&\sum_{k=0}^{n} \binom{n}{k} a^{k+1} b^{n-k} \\ &+ \sum_{k=0}^{n} \binom{n}{k} a^{k} b^{n+1-k}. \end{aligned}$$
3. Dans la première somme, on pose $j = k + 1$ : elle devient $\displaystyle\sum_{j=1}^{n+1} \binom{n}{j - 1} a^{j} b^{n+1-j}$.
4. Pour $1 \le j \le n$, le coefficient de $a^j b^{n+1-j}$ est donc $\displaystyle\binom{n}{j - 1} + \binom{n}{j} = \binom{n + 1}{j}$, par la formule de Pascal.
5. Les termes extrêmes $b^{n+1}$ et $a^{n+1}$ ont le coefficient $1$. C'est la formule au rang $n + 1$.
:::

:::exemple Développer $(2x - 3)^3$
On prend $a = 2x$ et $b = -3$ : le signe reste avec le $3$. Les coefficients sont $1, 3, 3, 1$.
$$\begin{aligned} (2x - 3)^3 &= (2x)^3 + 3(2x)^2(-3) \\ &\quad + 3(2x)(-3)^2 + (-3)^3 \\ &= 8x^3 - 36x^2 + 54x - 27. \end{aligned}$$
Contrôle avec $x = 1$ : $(-1)^3 = -1$ et $8 - 36 + 54 - 27 = -1$.
:::

La formule se lit aussi de droite à gauche : elle permet de **calculer des sommes** de coefficients binomiaux.

:::propriete Trois sommes tirées du binôme
• $a = b = 1$ : $\quad \displaystyle\sum_{k=0}^{n} \binom{n}{k} = 2^n$.
• $a = -1$, $b = 1$, $n \ge 1$ : $\quad \displaystyle\sum_{k=0}^{n} (-1)^k \binom{n}{k} = 0$.
• Pour $n \ge 1$ : $\quad \displaystyle\sum_{k=0}^{n} k\binom{n}{k} = n\,2^{n-1}$.
:::

:::demonstration de la troisième somme
1. Le terme $k = 0$ est nul. Pour $k \ge 1$, on sort le $k$ : $\displaystyle k\binom{n}{k} = n\binom{n - 1}{k - 1}$.
2. La somme vaut donc $\displaystyle n\sum_{k=1}^{n} \binom{n - 1}{k - 1}$.
3. On pose $j = k - 1$ : c'est $\displaystyle n\sum_{j=0}^{n-1} \binom{n - 1}{j} = n\,2^{n-1}$.
:::

:::question Quel est le coefficient de $x^2$ dans $(1 + 2x)^5$ ?
Le terme en $x^2$ est $\displaystyle\binom{5}{2}(2x)^2 = 10 \times 4x^2 = 40x^2$. Le coefficient est $40$, et non $10$ : le $2$ est lui aussi au carré.
:::`
      },
      {
        title: r`7. Trigonométrie : les formules, et comment les retrouver`,
        content: r`Il y a beaucoup de formules de trigonométrie. Il suffit d'en savoir **deux** par cœur : les formules d'addition. Les autres s'en déduisent en une ligne.

:::propriete Valeurs et symétries à lire sur le cercle
| $x$ | $0$ | $\frac{\pi}{6}$ | $\frac{\pi}{4}$ | $\frac{\pi}{3}$ | $\frac{\pi}{2}$ |
|:---:|:---:|:---:|:---:|:---:|:---:|
| $\cos x$ | $1$ | $\frac{\sqrt{3}}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{1}{2}$ | $0$ |
| $\sin x$ | $0$ | $\frac{1}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{\sqrt{3}}{2}$ | $1$ |
| $\tan x$ | $0$ | $\frac{\sqrt{3}}{3}$ | $1$ | $\sqrt{3}$ | non définie |

• $\cos^2 x + \sin^2 x = 1$.
• $\cos(-x) = \cos x$ et $\sin(-x) = -\sin x$.
• $\cos(\pi - x) = -\cos x$ et $\sin(\pi - x) = \sin x$.
• $\cos(\pi + x) = -\cos x$ et $\sin(\pi + x) = -\sin x$.
• $\cos\left(\frac{\pi}{2} - x\right) = \sin x$ et $\sin\left(\frac{\pi}{2} - x\right) = \cos x$.
• $\cos\left(\frac{\pi}{2} + x\right) = -\sin x$ et $\sin\left(\frac{\pi}{2} + x\right) = \cos x$.
:::

:::theoreme Formules d'addition
Pour tous réels $a$ et $b$ :
$$\cos(a + b) = \cos a \cos b - \sin a \sin b,$$
$$\sin(a + b) = \sin a \cos b + \cos a \sin b.$$
En remplaçant $b$ par $-b$ :
$$\cos(a - b) = \cos a \cos b + \sin a \sin b,$$
$$\sin(a - b) = \sin a \cos b - \cos a \sin b.$$
:::

:::demonstration avec un produit scalaire
1. Dans un repère orthonormé, soient $\vec{u}(\cos a ; \sin a)$ et $\vec{v}(\cos b ; \sin b)$. Leur longueur est $1$.
2. Avec les coordonnées : $\vec{u} \cdot \vec{v} = \cos a \cos b + \sin a \sin b$.
3. Avec l'angle entre les deux vecteurs : $\vec{u} \cdot \vec{v} = \cos(a - b)$. La troisième formule est démontrée.
4. On remplace $b$ par $-b$ pour obtenir $\cos(a + b)$.
5. Enfin, $\sin(a + b) = \cos\left(\frac{\pi}{2} - a - b\right) = \cos\left(\left(\frac{\pi}{2} - a\right) - b\right)$, qu'on développe avec la troisième formule.
:::

:::definition Tangente
Si $\cos x \neq 0$, c'est-à-dire si $x$ n'est pas de la forme $\dfrac{\pi}{2} + k\pi$ avec $k \in \mathbb{Z}$ : $\quad \tan x = \dfrac{\sin x}{\cos x}$.

On a $\tan(x + \pi) = \tan x$, car le cosinus et le sinus changent tous les deux de signe.
:::

:::corollaire Tangente d'une somme
Quand les trois tangentes existent :
$$\tan(a + b) = \frac{\tan a + \tan b}{1 - \tan a\tan b}.$$
On l'obtient en divisant $\sin(a + b)$ par $\cos(a + b)$, puis en simplifiant en haut et en bas par $\cos a\cos b$.
:::

:::exemple Une nouvelle valeur exacte
$\dfrac{\pi}{12} = \dfrac{\pi}{3} - \dfrac{\pi}{4}$, donc
$$\begin{aligned} \cos\frac{\pi}{12} &= \frac{1}{2} \times \frac{\sqrt{2}}{2} + \frac{\sqrt{3}}{2} \times \frac{\sqrt{2}}{2} \\ &= \frac{\sqrt{2} + \sqrt{6}}{4} \approx 0{,}966. \end{aligned}$$
:::

On prend maintenant $b = a = x$ dans les formules d'addition.

:::corollaire Duplication
$$\begin{aligned} \sin(2x) &= 2\sin x \cos x, \\ \cos(2x) &= \cos^2 x - \sin^2 x \\ &= 2\cos^2 x - 1 \\ &= 1 - 2\sin^2 x. \end{aligned}$$
À l'envers, ces formules font disparaître un carré :
$$\begin{aligned} \cos^2 x &= \frac{1 + \cos(2x)}{2}, \\ \sin^2 x &= \frac{1 - \cos(2x)}{2}. \end{aligned}$$
:::

:::exemple
$\cos^2\dfrac{\pi}{8} = \dfrac{1 + \cos\frac{\pi}{4}}{2} = \dfrac{2 + \sqrt{2}}{4}$. Comme $\cos\dfrac{\pi}{8} > 0$, on obtient $\cos\dfrac{\pi}{8} = \dfrac{\sqrt{2 + \sqrt{2}}}{2}$.
:::

En additionnant ou en soustrayant deux formules d'addition, on transforme un produit en somme.

:::corollaire Produit en somme
$$\cos a \cos b = \frac{\cos(a - b) + \cos(a + b)}{2},$$
$$\sin a \sin b = \frac{\cos(a - b) - \cos(a + b)}{2},$$
$$\sin a \cos b = \frac{\sin(a + b) + \sin(a - b)}{2}.$$
:::

:::corollaire Somme en produit
En posant $a = \dfrac{p + q}{2}$ et $b = \dfrac{p - q}{2}$ :
$$\cos p + \cos q = 2\cos\frac{p + q}{2}\cos\frac{p - q}{2},$$
$$\sin p + \sin q = 2\sin\frac{p + q}{2}\cos\frac{p - q}{2}.$$
Le même calcul donne la différence de deux cosinus :
$$\cos p - \cos q = -2\sin\frac{p + q}{2}\sin\frac{p - q}{2}.$$
Pour $\sin p - \sin q$, on remplace $q$ par $-q$ dans la deuxième formule.
:::

:::exemple Résoudre une équation avec un produit
$\cos(3x) + \cos x = 0$ s'écrit $2\cos(2x)\cos x = 0$. Un produit n'est nul que si l'un de ses facteurs est nul : $\cos(2x) = 0$ ou $\cos x = 0$.

Donc $2x = \dfrac{\pi}{2} + k\pi$ ou $x = \dfrac{\pi}{2} + k\pi$. Les solutions sont les réels $\dfrac{\pi}{4} + \dfrac{k\pi}{2}$ et $\dfrac{\pi}{2} + k\pi$, avec $k \in \mathbb{Z}$.
:::

:::definition Linéariser
Linéariser un produit ou une puissance de $\cos x$ et $\sin x$, c'est l'écrire comme une somme de termes en $\cos(kx)$ et $\sin(kx)$, sans puissance ni produit de cosinus et de sinus. On sait alors trouver une primitive terme à terme.
:::

:::exemple Linéariser $\cos^3 x$
1. On sépare un carré : $\cos^3 x = \cos x \times \dfrac{1 + \cos(2x)}{2} = \dfrac{\cos x}{2} + \dfrac{\cos x \cos(2x)}{2}$.
2. On transforme le produit : $\cos x \cos(2x) = \dfrac{\cos x + \cos(3x)}{2}$.
3. On regroupe : $\cos^3 x = \dfrac{3}{4}\cos x + \dfrac{1}{4}\cos(3x)$.

Contrôle en $x = 0$ : $1 = \dfrac{3}{4} + \dfrac{1}{4}$.
:::

:::remarque Une autre méthode, plus tard
Avec les nombres complexes, les formules d'Euler et de Moivre linéarisent aussi les grandes puissances, comme $\cos^6 x$. On les verra dans le chapitre L1-CMP. Les formules réelles suffisent ici.
:::

:::question Comment retrouver $\sin(3x)$ en fonction de $\sin x$ ?
On écrit $3x = 2x + x$ : $\sin(3x) = \sin(2x)\cos x + \cos(2x)\sin x = 2\sin x \cos^2 x + (1 - 2\sin^2 x)\sin x$. Avec $\cos^2 x = 1 - \sin^2 x$, on obtient $\sin(3x) = 3\sin x - 4\sin^3 x$.
:::`
      },
      {
        title: r`8. Résoudre une équation ou une inéquation trigonométrique`,
        content: r`:::idee
On se ramène toujours à une égalité entre deux cosinus, deux sinus ou deux tangentes. Le cercle donne alors les angles, et la périodicité donne toutes les solutions.
:::

:::theoreme Les trois équations de base
Dans tout le tableau, $k$ parcourt $\mathbb{Z}$.

| Équation | Solutions |
|:---|:---|
| $\cos x = \cos a$ | $x = a + 2k\pi$ ou $x = -a + 2k\pi$ |
| $\sin x = \sin a$ | $x = a + 2k\pi$ ou $x = \pi - a + 2k\pi$ |
| $\tan x = \tan a$ | $x = a + k\pi$ |

Pour la tangente, on suppose que $\tan a$ existe : $\cos a \neq 0$. Par exemple, $\tan x = 1$ s'écrit $\tan x = \tan\frac{\pi}{4}$ : les solutions sont les réels $\frac{\pi}{4} + k\pi$.
:::

:::remarque La notation « modulo $2\pi$ »
Au lieu de $x = a + 2k\pi$ avec $k \in \mathbb{Z}$, on écrit souvent $x \equiv a \ [2\pi]$, qui se lit « $x$ est congru à $a$ modulo $2\pi$ ».
:::

<svg class="geo-svg-figure" viewBox="0 0 350 255" width="350" height="255" style="width:100%; max-width:350px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Cercle trigonométrique. La droite verticale d’abscisse 1/2 le coupe en deux points, repérés par les angles π/3 et −π/3, ou 5π/3. L’arc situé à droite de cette droite, en vert, correspond à cos x supérieur ou égal à 1/2." xmlns="http://www.w3.org/2000/svg"><line x1="30" y1="130" x2="272" y2="130" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><line x1="150" y1="14" x2="150" y2="246" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><circle cx="150" cy="130" r="95" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.6"/><path d="M197.5,47.73 A95,95 0 0 1 197.5,212.27" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="5"/><line x1="197.5" y1="24" x2="197.5" y2="236" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="150" y1="130" x2="197.5" y2="47.73" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6"/><line x1="150" y1="130" x2="197.5" y2="212.27" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6"/><circle cx="197.5" cy="47.73" r="4.5" fill="var(--fig-bleu, #2563eb)"/><circle cx="197.5" cy="212.27" r="4.5" fill="var(--fig-bleu, #2563eb)"/><g font-family="system-ui, sans-serif" font-size="14"><text x="209.5" y="41.73" fill="var(--fig-bleu, #2563eb)" font-weight="700">π/3</text><text x="209.5" y="228.27" fill="var(--fig-bleu, #2563eb)" font-weight="700">−π/3, ou 5π/3</text><text x="202.5" y="123" fill="var(--fig-rouge, #dc2626)" font-weight="700">1/2</text><text x="251" y="148" fill="var(--text-main, #0f172a)">1</text><text x="144" y="147" text-anchor="end" fill="var(--text-main, #0f172a)">O</text><text x="255" y="82" fill="var(--fig-vert, #047857)" font-weight="700">cos x ≥ 1/2</text></g></svg>

:::exemple Une équation, puis une inéquation
On résout sur $[0 ; 2\pi[$.
• $2\cos x = 1$ s'écrit $\cos x = \cos\dfrac{\pi}{3}$. Les solutions sont $\dfrac{\pi}{3}$ et $-\dfrac{\pi}{3} + 2\pi = \dfrac{5\pi}{3}$.
• $2\cos x \ge 1$ : on garde l'arc situé à droite de la droite verticale d'abscisse $\dfrac{1}{2}$. C'est $\left[0 ; \dfrac{\pi}{3}\right] \cup \left[\dfrac{5\pi}{3} ; 2\pi\right[$.

Sur $]-\pi ; \pi]$, la même inéquation donne un seul intervalle : $\left[-\dfrac{\pi}{3} ; \dfrac{\pi}{3}\right]$.
:::

:::exemple Avec $2x$ : ne pas perdre de solutions
Résolvons $\sin(2x) = \dfrac{\sqrt{3}}{2}$ sur $[0 ; 2\pi[$.
1. $\sin(2x) = \sin\dfrac{\pi}{3}$, donc $2x = \dfrac{\pi}{3} + 2k\pi$ ou $2x = \dfrac{2\pi}{3} + 2k\pi$.
2. On divise **tout** par $2$ : $x = \dfrac{\pi}{6} + k\pi$ ou $x = \dfrac{\pi}{3} + k\pi$.
3. On garde les valeurs dans $[0 ; 2\pi[$ : $\dfrac{\pi}{6}$, $\dfrac{\pi}{3}$, $\dfrac{7\pi}{6}$ et $\dfrac{4\pi}{3}$. Il y a **quatre** solutions.
:::

Quand l'équation mélange $\cos x$ et $\sin x$, on les réunit en un seul cosinus.

:::theoreme Transformer $a\cos x + b\sin x$
Soient $a$ et $b$ deux réels non tous les deux nuls, et $R = \sqrt{a^2 + b^2}$. Il existe un réel $\varphi$ tel que
$$\cos\varphi = \frac{a}{R} \quad \text{et} \quad \sin\varphi = \frac{b}{R}.$$
Alors, pour tout réel $x$ : $\quad a\cos x + b\sin x = R\cos(x - \varphi)$.
:::

:::demonstration
1. $\left(\dfrac{a}{R}\right)^2 + \left(\dfrac{b}{R}\right)^2 = \dfrac{a^2 + b^2}{R^2} = 1$. Le point $\left(\dfrac{a}{R} ; \dfrac{b}{R}\right)$ est donc sur le cercle trigonométrique : il a pour coordonnées $(\cos\varphi ; \sin\varphi)$ pour un certain $\varphi$.
2. On factorise par $R$ : $a\cos x + b\sin x = R(\cos\varphi\cos x + \sin\varphi\sin x)$.
3. On reconnaît la formule d'addition : c'est $R\cos(x - \varphi)$.
:::

:::exemple
Pour $\sqrt{3}\cos x + \sin x$ : $R = \sqrt{3 + 1} = 2$, $\cos\varphi = \dfrac{\sqrt{3}}{2}$ et $\sin\varphi = \dfrac{1}{2}$, donc $\varphi = \dfrac{\pi}{6}$. Ainsi $\sqrt{3}\cos x + \sin x = 2\cos\left(x - \dfrac{\pi}{6}\right)$.

L'équation $\sqrt{3}\cos x + \sin x = 1$ devient $\cos\left(x - \dfrac{\pi}{6}\right) = \cos\dfrac{\pi}{3}$. On trouve $x = \dfrac{\pi}{2} + 2k\pi$ ou $x = -\dfrac{\pi}{6} + 2k\pi$.
:::

:::corollaire
La fonction $x \mapsto a\cos x + b\sin x$ prend exactement les valeurs de $[-R ; R]$. L'équation $a\cos x + b\sin x = c$ a donc des solutions si et seulement si $|c| \le R$.
:::

:::attention Élever au carré peut ajouter des solutions
En partant de $\cos x + \sin x = -1$, le carré donne $\sin(2x) = 0$. Pourtant, $x = 0$ vérifie $\sin(2x) = 0$ et non l'équation de départ : $\cos 0 + \sin 0 = 1$. La transformation en $R\cos(x - \varphi)$ évite ce piège.
:::

:::question Quel est le maximum de $3\cos x + 4\sin x$ ?
C'est $R = \sqrt{9 + 16} = 5$, et non $3 + 4 = 7$ : $\cos x$ et $\sin x$ ne valent jamais $1$ en même temps.
:::`
      },
      {
        title: r`9. Valeur absolue et partie entière`,
        content: r`La valeur absolue mesure une **distance**. C'est cette idée, plus que la formule, qui aide à résoudre.

:::definition Valeur absolue
$|x| = x$ si $x \ge 0$, et $|x| = -x$ si $x < 0$. C'est la distance de $x$ à $0$. De même, $|x - a|$ est la distance de $x$ à $a$.
:::

<svg class="geo-svg-figure" viewBox="0 0 380 128" width="380" height="128" style="width:100%; max-width:380px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Droite graduée de −2 à 6. Le segment de −1 à 5, centré en 2, est en bleu : c’est l’ensemble des réels dont la distance à 2 est inférieure ou égale à 3." xmlns="http://www.w3.org/2000/svg"><line x1="14" y1="70" x2="366" y2="70" stroke="var(--text-muted, #64748b)" stroke-width="1.6"/><line x1="40" y1="65" x2="40" y2="75" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="40" y="94" font-family="system-ui, sans-serif" font-size="14" text-anchor="middle" fill="var(--text-main, #0f172a)">−2</text><line x1="78" y1="65" x2="78" y2="75" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="78" y="94" font-family="system-ui, sans-serif" font-size="14" text-anchor="middle" fill="var(--fig-bleu, #2563eb)" font-weight="700">−1</text><line x1="116" y1="65" x2="116" y2="75" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="116" y="94" font-family="system-ui, sans-serif" font-size="14" text-anchor="middle" fill="var(--text-main, #0f172a)">0</text><line x1="154" y1="65" x2="154" y2="75" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="154" y="94" font-family="system-ui, sans-serif" font-size="14" text-anchor="middle" fill="var(--text-main, #0f172a)">1</text><line x1="192" y1="65" x2="192" y2="75" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="192" y="94" font-family="system-ui, sans-serif" font-size="14" text-anchor="middle" fill="var(--fig-rouge, #dc2626)" font-weight="700">2</text><line x1="230" y1="65" x2="230" y2="75" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="230" y="94" font-family="system-ui, sans-serif" font-size="14" text-anchor="middle" fill="var(--text-main, #0f172a)">3</text><line x1="268" y1="65" x2="268" y2="75" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="268" y="94" font-family="system-ui, sans-serif" font-size="14" text-anchor="middle" fill="var(--text-main, #0f172a)">4</text><line x1="306" y1="65" x2="306" y2="75" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="306" y="94" font-family="system-ui, sans-serif" font-size="14" text-anchor="middle" fill="var(--fig-bleu, #2563eb)" font-weight="700">5</text><line x1="344" y1="65" x2="344" y2="75" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="344" y="94" font-family="system-ui, sans-serif" font-size="14" text-anchor="middle" fill="var(--text-main, #0f172a)">6</text><line x1="78" y1="70" x2="306" y2="70" stroke="var(--fig-bleu, #2563eb)" stroke-width="5"/><circle cx="78" cy="70" r="5.5" fill="var(--fig-bleu, #2563eb)"/><circle cx="306" cy="70" r="5.5" fill="var(--fig-bleu, #2563eb)"/><circle cx="192" cy="70" r="4.5" fill="var(--fig-rouge, #dc2626)"/><line x1="81" y1="42" x2="189" y2="42" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><line x1="81" y1="37" x2="81" y2="47" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><line x1="189" y1="37" x2="189" y2="47" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="135" y="32" font-family="system-ui, sans-serif" font-size="13" text-anchor="middle" fill="var(--text-main, #0f172a)">distance 3</text><line x1="195" y1="42" x2="303" y2="42" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><line x1="195" y1="37" x2="195" y2="47" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><line x1="303" y1="37" x2="303" y2="47" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="249" y="32" font-family="system-ui, sans-serif" font-size="13" text-anchor="middle" fill="var(--text-main, #0f172a)">distance 3</text><text x="190" y="120" font-family="system-ui, sans-serif" font-size="14" text-anchor="middle" fill="var(--text-main, #0f172a)">Les x tels que |x − 2| ≤ 3</text></svg>

:::propriete Traduire sans valeur absolue
Soient $a$ un réel et $\rho \ge 0$.
• $|x - a| \le \rho \iff a - \rho \le x \le a + \rho$ (être **proche** de $a$ : un intervalle).
• $|x - a| \ge \rho \iff x \le a - \rho$ **ou** $x \ge a + \rho$ (être **loin** de $a$ : deux morceaux).

De plus, $|xy| = |x| \times |y|$ et $|-x| = |x|$.
:::

:::exemple
• $|2x - 3| \le 5 \iff -5 \le 2x - 3 \le 5 \iff -1 \le x \le 4$.
• $|x + 1| > 4 \iff x < -5$ ou $x > 3$, car $|x + 1|$ est la distance de $x$ à $-1$.
• $|x - 1| = |x + 3|$ : $x$ est à égale distance de $1$ et de $-3$, donc $x = -1$.
:::

Avec plusieurs valeurs absolues, on découpe selon le signe de chaque expression.

:::exemple Résoudre $|x - 1| + |x + 2| \le 5$
| | $x \le -2$ | $-2 \le x \le 1$ | $x \ge 1$ |
|:---|:---:|:---:|:---:|
| $\lvert x - 1 \rvert$ | $1 - x$ | $1 - x$ | $x - 1$ |
| $\lvert x + 2 \rvert$ | $-x - 2$ | $x + 2$ | $x + 2$ |
| Somme | $-2x - 1$ | $3$ | $2x + 1$ |
| Condition | $x \ge -3$ | toujours vraie | $x \le 2$ |

On réunit les trois morceaux : $[-3 ; -2] \cup [-2 ; 1] \cup [1 ; 2] = [-3 ; 2]$.
:::

:::definition Partie entière
Pour tout réel $x$, la **partie entière** $\lfloor x \rfloor$ est l'unique entier tel que
$$\lfloor x \rfloor \le x < \lfloor x \rfloor + 1.$$
C'est le plus grand entier inférieur ou égal à $x$. On a donc aussi $x - 1 < \lfloor x \rfloor \le x$.
:::

:::exemple
• $\lfloor 3{,}7 \rfloor = 3$, $\lfloor 5 \rfloor = 5$ et $\lfloor -1{,}2 \rfloor = -2$, car $-2 \le -1{,}2 < -1$.
• Entre $1$ et $100$, il y a $\left\lfloor \dfrac{100}{7} \right\rfloor = 14$ multiples de $7$.
:::

:::propriete Ajouter un entier
Pour tout réel $x$ et tout **entier** $p$ : $\lfloor x + p \rfloor = \lfloor x \rfloor + p$.
:::

:::demonstration
On note $m = \lfloor x \rfloor$, donc $m \le x < m + 1$. On ajoute $p$ : $m + p \le x + p < (m + p) + 1$. Comme $m + p$ est un entier, c'est la partie entière de $x + p$.
:::

:::attention
• $\lfloor x \rfloor$ ne consiste pas à effacer les décimales : pour un nombre négatif, on descend.
• En général, $\lfloor x + y \rfloor \neq \lfloor x \rfloor + \lfloor y \rfloor$ : avec $x = y = 0{,}5$, on trouve $1$ et $0$.
:::

:::question Pour quels réels $x$ a-t-on $\lfloor 2x \rfloor = 3$ ?
La définition donne $3 \le 2x < 4$, donc $\dfrac{3}{2} \le x < 2$. Une équation avec une partie entière équivaut à un **encadrement**, large à gauche et strict à droite.
:::`
      },
      {
        title: r`10. Démontrer une inégalité : choisir le bon outil`,
        content: r`En analyse, on démontre plus souvent des inégalités que des égalités. Il n'y a pas de recette unique, mais une petite liste d'outils.

| Ce qu'on voit | Outil à essayer |
|:---|:---|
| deux expressions à comparer | étudier le **signe de la différence** |
| des carrés et des produits | faire apparaître un **carré**, toujours positif |
| une valeur absolue d'une somme | **inégalité triangulaire** |
| une somme de produits $x_k y_k$ | **Cauchy-Schwarz** |
| une puissance $n$-ième | **Bernoulli**, ou une récurrence |
| une seule variable réelle $x$ | **étude de la fonction** différence |

:::theoreme Inégalité triangulaire
Pour tous réels $x$ et $y$ :
$$\begin{aligned} |x + y| &\le |x| + |y|, \\ \big||x| - |y|\big| &\le |x - y|. \end{aligned}$$
Plus généralement, $\displaystyle\left|\sum_{k=1}^{n} x_k\right| \le \sum_{k=1}^{n} |x_k|$.
:::

:::demonstration
1. Les deux membres sont positifs : on peut comparer leurs carrés.
2. $|x + y|^2 = x^2 + 2xy + y^2 \le x^2 + 2|x||y| + y^2 = (|x| + |y|)^2$, car $xy \le |xy|$. La première inégalité est démontrée.
3. On l'applique à $x = (x - y) + y$ : $|x| \le |x - y| + |y|$, donc $|x| - |y| \le |x - y|$. En échangeant $x$ et $y$, $|y| - |x| \le |x - y|$ : c'est la deuxième inégalité.
4. La version à $n$ termes s'obtient par récurrence.
:::

:::exemple Majorer une expression
Si $|x| \le 2$, alors $|x^3 - 5x + 1| \le |x|^3 + 5|x| + 1 \le 8 + 10 + 1 = 19$. On **ajoute** les majorants, même s'il y a un signe moins dans l'expression.
:::

:::theoreme Inégalité arithmético-géométrique
Pour tous réels $a, b \ge 0$ : $\quad \sqrt{ab} \le \dfrac{a + b}{2}$, avec égalité si et seulement si $a = b$.
:::

:::demonstration
$a + b - 2\sqrt{ab} = (\sqrt{a} - \sqrt{b})^2 \ge 0$. Ce carré est nul si et seulement si $\sqrt{a} = \sqrt{b}$, c'est-à-dire $a = b$.
:::

:::exemple Trouver un minimum sans dériver
• Pour $x > 0$ : $x + \dfrac{4}{x} \ge 2\sqrt{x \times \dfrac{4}{x}} = 4$, avec égalité si $x = \dfrac{4}{x}$, soit $x = 2$.
• Un rectangle de périmètre $20$ a des côtés de somme $10$. Son aire est donc au plus $\left(\dfrac{10}{2}\right)^2 = 25$ : c'est celle du carré.
:::

:::theoreme Inégalité de Cauchy-Schwarz dans $\mathbb{R}^n$
Pour tous réels $x_1, \dots, x_n$ et $y_1, \dots, y_n$ :
$$\left(\sum_{k=1}^{n} x_k y_k\right)^2 \le \left(\sum_{k=1}^{n} x_k^2\right)\left(\sum_{k=1}^{n} y_k^2\right).$$
Il y a égalité si et seulement si les listes $(x_k)$ et $(y_k)$ sont proportionnelles : l'une est égale à l'autre multipliée par un nombre. Une liste nulle est proportionnelle à toutes les autres.
:::

:::demonstration avec un trinôme
1. Si tous les $x_k$ sont nuls, les deux membres valent $0$ : il y a égalité, et les listes sont proportionnelles. Sinon, on pose $A = \sum x_k^2 > 0$, $B = \sum x_k y_k$ et $C = \sum y_k^2$.
2. Pour tout réel $t$, $P(t) = \displaystyle\sum_{k=1}^{n} (t x_k + y_k)^2 = At^2 + 2Bt + C$.
3. $P(t) \ge 0$ pour tout $t$ : c'est une somme de carrés. Ce trinôme n'a donc pas deux racines distinctes : son discriminant $4B^2 - 4AC$ est négatif ou nul. D'où $B^2 \le AC$.
4. Il y a égalité si et seulement si $P$ s'annule en un certain $t$, c'est-à-dire si $y_k = -t x_k$ pour tout $k$.
:::

:::exemple
• Avec $y_k = 1$ pour tout $k$ : $\displaystyle\left(\sum_{k=1}^{n} x_k\right)^2 \le n\sum_{k=1}^{n} x_k^2$. Pour $1, 2, 3$ : $36 \le 3 \times 14 = 42$.
• Si $x^2 + y^2 = 1$, alors $(3x + 4y)^2 \le (9 + 16)(x^2 + y^2) = 25$, donc $3x + 4y \le 5$.
:::

:::theoreme Inégalité de Bernoulli
Pour tout réel $x \ge -1$ et tout $n \in \mathbb{N}$ : $\quad (1 + x)^n \ge 1 + nx$.
:::

:::demonstration par récurrence sur $n$
1. **Initialisation.** Pour $n = 0$ : $1 \ge 1$.
2. **Hérédité.** On suppose $(1 + x)^n \ge 1 + nx$. On multiplie par $1 + x$, qui est **positif** car $x \ge -1$ :
$$\begin{aligned} (1 + x)^{n+1} &\ge (1 + nx)(1 + x) \\ &= 1 + (n + 1)x + nx^2. \end{aligned}$$
3. Comme $nx^2 \ge 0$, on obtient $(1 + x)^{n+1} \ge 1 + (n + 1)x$.
:::

:::exemple
$1{,}01^{200} = (1 + 0{,}01)^{200} \ge 1 + 200 \times 0{,}01 = 3$, sans calculatrice.
:::

Il reste l'outil le plus général : étudier une fonction.

:::propriete Trois inégalités à connaître
• Pour tout réel $x$ : $e^x \ge 1 + x$.
• Pour tout $x > 0$ : $\ln x \le x - 1$.
• Pour tout réel $x$ : $|\sin x| \le |x|$.
:::

<svg class="geo-svg-figure" viewBox="0 0 350 250" width="350" height="250" style="width:100%; max-width:350px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe de la fonction exponentielle et droite d’équation y = 1 + x. La droite touche la courbe au point (0 ; 1) et reste en dessous partout ailleurs." xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="180" x2="292" y2="180" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><line x1="150" y1="12" x2="150" y2="246" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><line x1="12.5" y1="243" x2="282" y2="37.2" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><polyline points="12.5,176.55 15.15,176.38 17.79,176.2 20.44,176.02 23.09,175.82 25.73,175.61 28.38,175.4 31.03,175.17 33.67,174.93 36.32,174.68 38.97,174.42 41.62,174.15 44.26,173.86 46.91,173.56 49.56,173.24 52.2,172.9 54.85,172.55 57.5,172.19 60.14,171.8 62.79,171.4 65.44,170.97 68.08,170.53 70.73,170.06 73.38,169.57 76.03,169.06 78.67,168.52 81.32,167.95 83.97,167.36 86.61,166.73 89.26,166.08 91.91,165.39 94.55,164.67 97.2,163.92 99.85,163.13 102.49,162.29 105.14,161.42 107.79,160.5 110.43,159.54 113.08,158.54 115.73,157.48 118.38,156.37 121.02,155.2 123.67,153.98 126.32,152.7 128.96,151.35 131.61,149.94 134.26,148.45 136.9,146.9 139.55,145.27 142.2,143.56 144.84,141.76 147.49,139.87 150.14,137.89 152.78,135.82 155.43,133.64 158.08,131.36 160.72,128.96 163.37,126.44 166.02,123.8 168.67,121.03 171.31,118.12 173.96,115.07 176.61,111.87 179.25,108.51 181.9,104.99 184.55,101.29 187.19,97.41 189.84,93.34 192.49,89.06 195.13,84.58 197.78,79.87 200.43,74.94 203.07,69.76 205.72,64.32 208.37,58.62 211.02,52.64 213.66,46.36 216.31,39.77 218.96,32.85 221.6,25.6 224.25,17.99" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4"/><circle cx="150" cy="138" r="4.5" fill="var(--text-main, #0f172a)"/><g font-family="system-ui, sans-serif" font-size="14"><text x="216.25" y="24.3" text-anchor="end" fill="var(--fig-bleu, #2563eb)" font-weight="700">y = eˣ</text><text x="264" y="83.2" fill="var(--fig-rouge, #dc2626)" font-weight="700">y = 1 + x</text><text x="159" y="153" fill="var(--text-main, #0f172a)">1</text><text x="144" y="197" text-anchor="end" fill="var(--text-main, #0f172a)">O</text></g></svg>

:::demonstration par étude de fonction
1. On pose $g(x) = e^x - 1 - x$. Alors $g'(x) = e^x - 1$.
2. $g'(x) < 0$ si $x < 0$ et $g'(x) > 0$ si $x > 0$ : $g$ décroît, puis croît.
3. Son minimum est $g(0) = 0$. Donc $g(x) \ge 0$ pour tout $x$ : la première inégalité est démontrée.
4. Pour $x > 0$, on l'applique au réel $\ln x$ : $x = e^{\ln x} \ge 1 + \ln x$.
5. Pour le sinus, on pose $u(x) = x - \sin x$ et $v(x) = x + \sin x$ sur $[0 ; +\infty[$. Leurs dérivées $1 - \cos x$ et $1 + \cos x$ sont positives : $u$ et $v$ sont croissantes, et elles valent $0$ en $0$. Donc $u \ge 0$ et $v \ge 0$, c'est-à-dire $-x \le \sin x \le x$, ou encore $|\sin x| \le x$.
6. Si $x < 0$, on applique ce résultat à $-x$ : $|\sin x| = |\sin(-x)| \le -x = |x|$.
:::

:::question On veut montrer que $\dfrac{x^2}{1 + x^4} \le \dfrac{1}{2}$ pour tout réel $x$. Que choisir ?
Le signe de la différence suffit : $\dfrac{1}{2} - \dfrac{x^2}{1 + x^4} = \dfrac{1 - 2x^2 + x^4}{2(1 + x^4)} = \dfrac{(1 - x^2)^2}{2(1 + x^4)} \ge 0$. Un carré est apparu, sans étude de fonction.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer une somme à partir des sommes connues',
        example: r`Calculer $S_n = \displaystyle\sum_{k=1}^{n} k(k + 3)$ et donner le résultat factorisé.`,
        steps: [
          r`**Développer le terme.** $k(k + 3) = k^2 + 3k$.`,
          r`**Utiliser la linéarité.** $S_n = \displaystyle\sum_{k=1}^{n} k^2 + 3\sum_{k=1}^{n} k$.`,
          r`**Remplacer par les formules.** $S_n = \dfrac{n(n + 1)(2n + 1)}{6} + \dfrac{3n(n + 1)}{2}$.`,
          r`**Factoriser avant de développer.** Le facteur commun est $\dfrac{n(n + 1)}{6}$ :
$$\begin{aligned} S_n &= \frac{n(n + 1)\big((2n + 1) + 9\big)}{6} \\ &= \frac{n(n + 1)(n + 5)}{3}. \end{aligned}$$`,
          r`**Contrôler avec $n = 2$.** Directement : $1 \times 4 + 2 \times 5 = 14$. Avec la formule : $\dfrac{2 \times 3 \times 7}{3} = 14$.`
        ]
      },
      {
        title: 'Méthode : Calculer une somme par télescopage',
        example: r`Calculer $T_n = \displaystyle\sum_{k=1}^{n} \frac{1}{k(k + 2)}$.`,
        steps: [
          r`**Chercher une différence.** On cherche $a$ et $b$ tels que $\dfrac{1}{k(k + 2)} = \dfrac{a}{k} + \dfrac{b}{k + 2}$ pour tout $k$.`,
          r`**Trouver $a$ et $b$.** On réduit au même dénominateur : $a(k + 2) + bk = 1$ pour tout $k$. Donc $a + b = 0$ et $2a = 1$ : $a = \dfrac{1}{2}$ et $b = -\dfrac{1}{2}$.`,
          r`**Écrire les deux sommes.** $T_n = \dfrac{1}{2}\left(\displaystyle\sum_{k=1}^{n} \frac{1}{k} - \sum_{k=1}^{n} \frac{1}{k + 2}\right)$. Avec $j = k + 2$, la seconde est $\displaystyle\sum_{j=3}^{n+2} \frac{1}{j}$.`,
          r`**Éliminer les termes communs.** Il reste les termes d'indices $1$ et $2$, moins ceux d'indices $n + 1$ et $n + 2$ :
$$T_n = \frac{1}{2}\left(\frac{3}{2} - \frac{1}{n + 1} - \frac{1}{n + 2}\right).$$`,
          r`**Contrôler avec $n = 1$.** Directement : $\dfrac{1}{3}$. Avec la formule : $\dfrac{1}{2}\left(\dfrac{3}{2} - \dfrac{1}{2} - \dfrac{1}{3}\right) = \dfrac{1}{3}$.`
        ]
      },
      {
        title: 'Méthode : Calculer une somme double sur un triangle',
        example: r`Calculer $D_n = \displaystyle\sum_{i=1}^{n} \sum_{j=i}^{n} j$.`,
        steps: [
          r`**Décrire les couples.** On additionne sur les couples $(i, j)$ tels que $1 \le i \le j \le n$.`,
          r`**Choisir l'ordre.** Le terme $j$ ne dépend pas de $i$. Il est donc plus simple de sommer d'abord sur $i$, à $j$ fixé.`,
          r`**Écrire les nouvelles bornes.** $j$ va de $1$ à $n$ et, pour $j$ fixé, $i$ va de $1$ à $j$ : $D_n = \displaystyle\sum_{j=1}^{n} \sum_{i=1}^{j} j$.`,
          r`**Calculer de l'intérieur vers l'extérieur.** On additionne $j$ termes égaux à $j$ : $D_n = \displaystyle\sum_{j=1}^{n} j^2 = \frac{n(n + 1)(2n + 1)}{6}$.`,
          r`**Contrôler avec $n = 2$.** Les couples $(1,\ 1)$, $(1,\ 2)$ et $(2,\ 2)$ donnent $1 + 2 + 2 = 5$, et $\dfrac{2 \times 3 \times 5}{6} = 5$.`
        ]
      },
      {
        title: 'Méthode : Trouver un coefficient avec la formule du binôme',
        example: r`Trouver le terme constant du développement de $\left(x^2 - \dfrac{2}{x}\right)^6$.`,
        steps: [
          r`**Écrire le terme général.** Avec $a = x^2$ et $b = -\dfrac{2}{x}$ : $\displaystyle\binom{6}{k} (x^2)^k \left(-\frac{2}{x}\right)^{6-k}$.`,
          r`**Regrouper les puissances de $x$.** $x^{2k} \times x^{-(6-k)} = x^{3k-6}$. Le terme général est $\displaystyle\binom{6}{k} (-2)^{6-k}\, x^{3k-6}$.`,
          r`**Trouver la bonne valeur de $k$.** Le terme est constant si $3k - 6 = 0$, soit $k = 2$.`,
          r`**Calculer.** $\displaystyle\binom{6}{2} (-2)^4 = 15 \times 16 = 240$.`,
          r`**Conclure.** Le terme constant est $240$. Si l'équation en $k$ n'avait pas de solution entière entre $0$ et $6$, il n'y aurait pas de terme constant.`
        ]
      },
      {
        title: 'Méthode : Linéariser une expression trigonométrique',
        example: r`Linéariser $\sin^4 x$.`,
        steps: [
          r`**Faire apparaître des carrés.** $\sin^4 x = (\sin^2 x)^2 = \left(\dfrac{1 - \cos(2x)}{2}\right)^2$.`,
          r`**Développer.** $\sin^4 x = \dfrac{1}{4}\big(1 - 2\cos(2x) + \cos^2(2x)\big)$.`,
          r`**Recommencer avec le carré restant.** $\cos^2(2x) = \dfrac{1 + \cos(4x)}{2}$.`,
          r`**Regrouper.** $\sin^4 x = \dfrac{3}{8} - \dfrac{1}{2}\cos(2x) + \dfrac{1}{8}\cos(4x)$.`,
          r`**Contrôler deux valeurs.** En $0$ : $\dfrac{3}{8} - \dfrac{4}{8} + \dfrac{1}{8} = 0$. En $\dfrac{\pi}{2}$ : $\dfrac{3}{8} + \dfrac{4}{8} + \dfrac{1}{8} = 1$.`
        ]
      },
      {
        title: 'Méthode : Résoudre une équation trigonométrique avec cosinus et sinus',
        example: r`Résoudre $\cos x - \sqrt{3}\sin x = 1$ sur $[0 ; 2\pi[$.`,
        steps: [
          r`**Calculer $R$.** $R = \sqrt{1^2 + (\sqrt{3})^2} = 2$. Comme $|1| \le 2$, il y a des solutions.`,
          r`**Trouver $\varphi$.** $\cos\varphi = \dfrac{1}{2}$ et $\sin\varphi = -\dfrac{\sqrt{3}}{2}$, donc $\varphi = -\dfrac{\pi}{3}$.`,
          r`**Réécrire l'équation.** $2\cos\left(x + \dfrac{\pi}{3}\right) = 1$, soit $\cos\left(x + \dfrac{\pi}{3}\right) = \cos\dfrac{\pi}{3}$.`,
          r`**Résoudre dans $\mathbb{R}$.** $x + \dfrac{\pi}{3} = \pm\dfrac{\pi}{3} + 2k\pi$, donc $x = 2k\pi$ ou $x = -\dfrac{2\pi}{3} + 2k\pi$.`,
          r`**Garder l'intervalle demandé.** Sur $[0 ; 2\pi[$, les solutions sont $0$ et $\dfrac{4\pi}{3}$.`,
          r`**Contrôler.** Pour $x = \dfrac{4\pi}{3}$ : $-\dfrac{1}{2} - \sqrt{3} \times \left(-\dfrac{\sqrt{3}}{2}\right) = -\dfrac{1}{2} + \dfrac{3}{2} = 1$.`
        ]
      },
      {
        title: 'Méthode : Résoudre une inéquation avec un quotient',
        example: r`Résoudre $\dfrac{2x + 1}{x - 1} \ge 1$.`,
        steps: [
          r`**Écarter les valeurs interdites.** Il faut $x \neq 1$.`,
          r`**Ne pas multiplier par $x - 1$.** Son signe n'est pas connu. On passe tout du même côté : $\dfrac{2x + 1}{x - 1} - 1 \ge 0$.`,
          r`**Réduire au même dénominateur.** $\dfrac{(2x + 1) - (x - 1)}{x - 1} = \dfrac{x + 2}{x - 1} \ge 0$.`,
          r`**Étudier le signe.** Le numérateur s'annule en $-2$ et le dénominateur en $1$. Le quotient est strictement positif si $x < -2$ ou $x > 1$, et nul si $x = -2$.`,
          r`**Conclure.** $]-\infty ; -2] \cup ]1 ; +\infty[$. Contrôle : $x = 0$ donne $-1 \ge 1$, qui est faux ; $x = 2$ donne $5 \ge 1$, qui est vrai.`
        ]
      },
      {
        title: 'Méthode : Démontrer un encadrement par étude de fonction',
        example: r`Montrer que, pour tout $x \ge 0$ : $\quad x - \dfrac{x^2}{2} \le \ln(1 + x) \le x$.`,
        steps: [
          r`**Séparer les deux inégalités.** On étudie une différence pour chacune : $f(x) = x - \ln(1 + x)$ et $g(x) = \ln(1 + x) - x + \dfrac{x^2}{2}$. On veut $f \ge 0$ et $g \ge 0$ sur $[0 ; +\infty[$.`,
          r`**Dériver $f$.** $f'(x) = 1 - \dfrac{1}{1 + x} = \dfrac{x}{1 + x} \ge 0$. Donc $f$ est croissante et $f(x) \ge f(0) = 0$.`,
          r`**Dériver $g$.** $g'(x) = \dfrac{1}{1 + x} - 1 + x = \dfrac{x^2}{1 + x} \ge 0$. Donc $g$ est croissante et $g(x) \ge g(0) = 0$.`,
          r`**Conclure.** Les deux inégalités sont démontrées pour tout $x \ge 0$. Contrôle pour $x = 1$ : $0{,}5 \le \ln 2 \approx 0{,}69 \le 1$.`
        ]
      },
      {
        title: 'Méthode : Démontrer une inégalité en faisant apparaître des carrés',
        example: r`Montrer que, pour tous réels $a, b, c$ : $\quad a^2 + b^2 + c^2 \ge ab + bc + ca$.`,
        steps: [
          r`**Former la différence.** On étudie le signe de $\Delta = a^2 + b^2 + c^2 - ab - bc - ca$.`,
          r`**Multiplier par $2$ pour voir des doubles produits.** $2\Delta = 2a^2 + 2b^2 + 2c^2 - 2ab - 2bc - 2ca$.`,
          r`**Regrouper en carrés.** $2\Delta = (a - b)^2 + (b - c)^2 + (c - a)^2 \ge 0$.`,
          r`**Conclure.** $\Delta \ge 0$ : l'inégalité est vraie. Il y a égalité si et seulement si les trois carrés sont nuls, c'est-à-dire $a = b = c$.`
        ]
      }
    ],
    traps: [
      r`De $m$ à $n$, il y a $n - m + 1$ termes, et non $n - m$.`,
      r`Le résultat d'une somme ne contient jamais l'indice $k$.`,
      r`$\sum a_k b_k$ n'est pas $\sum a_k \times \sum b_k$, et $\sum a_k^2$ n'est pas $\left(\sum a_k\right)^2$.`,
      r`$\displaystyle\sum_{k=1}^{n} q^k$ commence à $q$, pas à $1$ : elle vaut $q\,\dfrac{1 - q^n}{1 - q}$ si $q \neq 1$.`,
      r`Dans $(2x - 3)^n$, la puissance porte aussi sur le $2$ et sur le signe : les termes sont $\binom{n}{k}(2x)^k(-3)^{n-k}$.`,
      r`Pour une équation en $2x$, on divise aussi $2k\pi$ par $2$ : on trouve deux fois plus de solutions sur $[0 ; 2\pi[$.`,
      r`$\sin x = \sin a$ donne $x = \pi - a + 2k\pi$ comme second cas, et non $-a + 2k\pi$.`,
      r`Multiplier une inégalité par un nombre négatif renverse son sens. Si le signe est inconnu, on ne multiplie pas : on étudie le signe d'une différence.`,
      r`$\sqrt{x^2} = |x|$, et non $x$. Pour $x$ négatif, $\sqrt{x^2} = -x$.`,
      r`Commencer une preuve par l'inégalité à démontrer n'est valable que si l'on raisonne par **équivalences**.`
    ],
    recap: [
      r`$\displaystyle\sum_{k=1}^{n} k = \frac{n(n+1)}{2}$, $\displaystyle\sum_{k=1}^{n} k^2 = \frac{n(n+1)(2n+1)}{6}$, $\displaystyle\sum_{k=0}^{n} q^k = \frac{1 - q^{n+1}}{1 - q}$ si $q \neq 1$.`,
      r`Télescopage : $\displaystyle\sum_{k=m}^{n} (a_{k+1} - a_k) = a_{n+1} - a_m$.`,
      r`Triangle : $\displaystyle\sum_{1 \le i \le j \le n} a_{ij} = \sum_{j=1}^{n} \sum_{i=1}^{j} a_{ij} = \sum_{i=1}^{n} \sum_{j=i}^{n} a_{ij}$.`,
      r`$\displaystyle(a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^k b^{n-k}$ et $\displaystyle a^n - b^n = (a - b)\sum_{k=0}^{n-1} a^{n-1-k} b^k$.`,
      r`$\cos(a + b) = \cos a\cos b - \sin a\sin b$ et $\sin(a + b) = \sin a\cos b + \cos a\sin b$ : les autres formules s'en déduisent.`,
      r`$a\cos x + b\sin x = R\cos(x - \varphi)$ avec $R = \sqrt{a^2 + b^2}$, $\cos\varphi = \frac{a}{R}$ et $\sin\varphi = \frac{b}{R}$.`,
      r`$|x - a| \le \rho \iff a - \rho \le x \le a + \rho$, et $\lfloor x \rfloor \le x < \lfloor x \rfloor + 1$.`,
      r`$|x + y| \le |x| + |y|$ ; $\sqrt{ab} \le \frac{a + b}{2}$ ; $\left(\sum x_k y_k\right)^2 \le \sum x_k^2 \sum y_k^2$ ; $(1 + x)^n \ge 1 + nx$ si $x \ge -1$.`,
      r`Pour prouver $A \le B$ : étudier le signe de $B - A$, avec un carré, un outil du cours ou une dérivée.`
    ],
    flashcards: [
      { q: r`Combien la somme $\displaystyle\sum_{k=m}^{n} a_k$ a-t-elle de termes ?`, a: r`$n - m + 1$.` },
      { q: r`Combien valent $\displaystyle\sum_{k=1}^{n} k$ et $\displaystyle\sum_{k=1}^{n} k^2$ ?`, a: r`$\dfrac{n(n+1)}{2}$ et $\dfrac{n(n+1)(2n+1)}{6}$.` },
      { q: r`Comment calcule-t-on une somme géométrique qui commence à $q^m$ ?`, a: r`Premier terme multiplié par $\dfrac{1 - q^N}{1 - q}$, où $N$ est le nombre de termes et $q \neq 1$.` },
      { q: r`Que vaut $\displaystyle\sum_{k=m}^{n} (a_{k+1} - a_k)$ ?`, a: r`$a_{n+1} - a_m$ : c'est une somme télescopique.` },
      { q: r`Factoriser $a^n - b^n$.`, a: r`$(a - b)(a^{n-1} + a^{n-2}b + \dots + ab^{n-2} + b^{n-1})$.` },
      { q: r`Comment échange-t-on les sommes dans $\displaystyle\sum_{i=1}^{n} \sum_{j=i}^{n} a_{ij}$ ?`, a: r`$\displaystyle\sum_{j=1}^{n} \sum_{i=1}^{j} a_{ij}$ : dans les deux cas, $1 \le i \le j \le n$.` },
      { q: r`Énoncer la formule de Pascal.`, a: r`$\displaystyle\binom{n}{k-1} + \binom{n}{k} = \binom{n+1}{k}$ pour $1 \le k \le n$.` },
      { q: r`Que valent $\displaystyle\sum_{k=0}^{n} \binom{n}{k}$ et $\displaystyle\sum_{k=0}^{n} (-1)^k\binom{n}{k}$ pour $n \ge 1$ ?`, a: r`$2^n$ et $0$ : on applique la formule du binôme à $(1 + 1)^n$ et à $(-1 + 1)^n$.` },
      { q: r`Exprimer $\cos^2 x$ et $\sin^2 x$ avec $\cos(2x)$.`, a: r`$\cos^2 x = \dfrac{1 + \cos(2x)}{2}$ et $\sin^2 x = \dfrac{1 - \cos(2x)}{2}$.` },
      { q: r`Quelles sont les solutions de $\sin x = \sin a$ ?`, a: r`$x = a + 2k\pi$ ou $x = \pi - a + 2k\pi$, avec $k \in \mathbb{Z}$.` },
      { q: r`Quel est le maximum de $a\cos x + b\sin x$ ?`, a: r`$\sqrt{a^2 + b^2}$.` },
      { q: r`Définir $\lfloor x \rfloor$ par un encadrement.`, a: r`C'est l'unique entier tel que $\lfloor x \rfloor \le x < \lfloor x \rfloor + 1$.` },
      { q: r`Énoncer l'inégalité de Cauchy-Schwarz dans $\mathbb{R}^n$ et son cas d'égalité.`, a: r`$\left(\sum x_k y_k\right)^2 \le \sum x_k^2 \times \sum y_k^2$, avec égalité si et seulement si les deux listes sont proportionnelles.` },
      { q: r`Énoncer l'inégalité de Bernoulli, avec son hypothèse.`, a: r`Pour $x \ge -1$ et $n \in \mathbb{N}$ : $(1 + x)^n \ge 1 + nx$.` },
      { q: r`Quelle inégalité relie $e^x$ et $1 + x$ ?`, a: r`$e^x \ge 1 + x$ pour tout réel $x$, avec égalité seulement en $0$.` }
    ]
  };
})();
