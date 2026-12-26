/**
 * L1-CAL : sommes et produits, binôme, trigonométrie, valeur absolue, inégalités. Exercices rédigés, feuille de TD et devoirs. Contenu original.
 * Le cours est dans js/data/cours/L1-CAL.js, les exercices générés dans js/complementsL1c.js.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_EXERCISES = window.MATHS_EXERCISES || {};
  window.MATHS_WORKSHEETS = window.MATHS_WORKSHEETS || {};
  window.MATHS_DS_BANK = window.MATHS_DS_BANK || {};

  window.MATHS_EXERCISES['L1-CAL'] = [
    // ------------------------------------------------------------------ palier 1
    {
      id: 'L1-CAL-1a', tier: 1, type: 'exact', title: 'Simplifier avec des puissances',
      skill: 'Décomposer avant de simplifier',
      statement: r`**Calculer $A = \dfrac{12^3 \times 15^2}{2^4 \times 3^4 \times 5}$ sans calculatrice.**

*Donner un entier.*`,
      answer: '60', placeholder: 'Un entier',
      hint1: r`N'effectue pas les produits. Écris $12$ et $15$ comme des produits de nombres premiers.`,
      hint2: r`$12^3 = (2^2 \times 3)^3 = 2^6 \times 3^3$. Fais de même avec $15^2$.`,
      solution: r`On décompose : $12^3 = (2^2 \times 3)^3 = 2^6 \times 3^3$ et $15^2 = 3^2 \times 5^2$.

Le numérateur est donc $2^6 \times 3^5 \times 5^2$. On soustrait les exposants :
$$A = 2^{6-4} \times 3^{5-4} \times 5^{2-1} = 4 \times 3 \times 5 = 60.$$`
    },
    {
      id: 'L1-CAL-1b', tier: 1, type: 'exact', title: 'Utiliser la quantité conjuguée',
      skill: 'Faire disparaître une racine du dénominateur',
      statement: r`**Simplifier $B = \dfrac{4}{\sqrt{7} - \sqrt{3}} - \sqrt{7}$.**

*Donner la valeur exacte.*`,
      answer: '√3', placeholder: 'Ex. : 2√5',
      hint1: r`Multiplie le numérateur et le dénominateur de la fraction par $\sqrt{7} + \sqrt{3}$.`,
      hint2: r`$(\sqrt{7} - \sqrt{3})(\sqrt{7} + \sqrt{3}) = 7 - 3$.`,
      solution: r`On multiplie en haut et en bas par la quantité conjuguée $\sqrt{7} + \sqrt{3}$ :
$$\frac{4}{\sqrt{7} - \sqrt{3}} = \frac{4(\sqrt{7} + \sqrt{3})}{7 - 3} = \sqrt{7} + \sqrt{3}.$$
Donc $B = \sqrt{7} + \sqrt{3} - \sqrt{7} = \sqrt{3}$.`
    },
    {
      id: 'L1-CAL-1c', tier: 1, type: 'exact', title: 'Additionner des multiples de 7',
      skill: 'Écrire une somme avec le symbole Σ avant de la calculer',
      statement: r`**Calculer la somme de tous les multiples de $7$ compris entre $1$ et $300$.**

*Donner un entier.*`,
      answer: '6321', placeholder: 'Un entier',
      hint1: r`Un multiple de $7$ s'écrit $7k$. Quelles sont la première et la dernière valeur de $k$ ?`,
      hint2: r`$7 \times 42 = 294$ et $7 \times 43 = 301$. Sors ensuite le facteur $7$ de la somme.`,
      solution: r`Les multiples de $7$ s'écrivent $7k$. On veut $1 \le 7k \le 300$. Comme $7 \times 42 = 294$ et $7 \times 43 = 301$, $k$ va de $1$ à $42$.

$$\begin{aligned} \sum_{k=1}^{42} 7k &= 7\sum_{k=1}^{42} k = 7 \times \frac{42 \times 43}{2} \\ &= 7 \times 903 = 6\,321. \end{aligned}$$`
    },
    {
      id: 'L1-CAL-1d', tier: 1, type: 'exact', title: 'Ne pas perdre de solution',
      skill: 'Factoriser au lieu de diviser',
      statement: r`**Résoudre dans $\mathbb{R}$ l'équation $x^3 = 4x$.**

*Donner les trois solutions dans l'ordre croissant, sous la forme $(a ; b ; c)$.*`,
      answer: '(-2 ; 0 ; 2)', placeholder: '(a ; b ; c)',
      hint1: r`Peut-on diviser par $x$ ? Que se passe-t-il pour $x = 0$ ?`,
      hint2: r`Passe tout du même côté, puis factorise par $x$.`,
      solution: r`On ne divise pas par $x$, qui peut être nul. On passe tout du même côté et on factorise :
$$x^3 - 4x = x(x^2 - 4) = x(x - 2)(x + 2).$$
Un produit n'est nul que si l'un de ses facteurs est nul. Les solutions sont $-2$, $0$ et $2$.

En divisant par $x$, on aurait obtenu $x^2 = 4$ et perdu la solution $0$.`
    },
    // ------------------------------------------------------------------ palier 2
    {
      id: 'L1-CAL-2a', tier: 2, type: 'exact', title: 'Additionner les carrés des nombres impairs',
      skill: 'Développer, puis utiliser la linéarité',
      statement: r`**Calculer $S = \displaystyle\sum_{k=1}^{20} (2k - 1)^2$.**

*Donner un entier.*`,
      answer: '10660', placeholder: 'Un entier',
      hint1: r`Développe le carré : la somme se sépare en trois sommes connues.`,
      hint2: r`$\displaystyle\sum_{k=1}^{20} k = 210$ et $\displaystyle\sum_{k=1}^{20} k^2 = \frac{20 \times 21 \times 41}{6} = 2\,870$.`,
      solution: r`On développe : $(2k - 1)^2 = 4k^2 - 4k + 1$. Par linéarité,
$$\begin{aligned} S &= 4\sum_{k=1}^{20} k^2 - 4\sum_{k=1}^{20} k + \sum_{k=1}^{20} 1 \\ &= 4 \times 2\,870 - 4 \times 210 + 20 \\ &= 11\,480 - 840 + 20 = 10\,660. \end{aligned}$$
Le dernier terme vaut $20$, et non $1$ : on additionne vingt fois le nombre $1$.`
    },
    {
      id: 'L1-CAL-2b', tier: 2, type: 'exact', title: 'Un produit qui se simplifie',
      skill: 'Reconnaître un produit télescopique',
      statement: r`**Calculer $P = \displaystyle\prod_{k=2}^{20} \left(1 - \frac{1}{k^2}\right)$.**

*Donner une fraction irréductible.*`,
      answer: '21/40', placeholder: 'Une fraction',
      hint1: r`Réduis au même dénominateur, puis factorise le numérateur.`,
      hint2: r`$1 - \dfrac{1}{k^2} = \dfrac{k - 1}{k} \times \dfrac{k + 1}{k}$. Sépare $P$ en deux produits.`,
      solution: r`On a $1 - \dfrac{1}{k^2} = \dfrac{k^2 - 1}{k^2} = \dfrac{k - 1}{k} \times \dfrac{k + 1}{k}$. On sépare en deux produits, qui se simplifient chacun :

• $\displaystyle\prod_{k=2}^{20} \frac{k - 1}{k} = \frac{1}{2} \times \frac{2}{3} \times \dots \times \frac{19}{20} = \frac{1}{20}$ ;
• $\displaystyle\prod_{k=2}^{20} \frac{k + 1}{k} = \frac{3}{2} \times \frac{4}{3} \times \dots \times \frac{21}{20} = \frac{21}{2}$.

Donc $P = \dfrac{1}{20} \times \dfrac{21}{2} = \dfrac{21}{40}$.`
    },
    {
      id: 'L1-CAL-2c', tier: 2, type: 'exact', title: 'Calculer sans connaître x',
      skill: 'Utiliser la formule du binôme avec un inverse',
      statement: r`Un réel $x$ non nul vérifie $x + \dfrac{1}{x} = 3$.

**Calculer $x^3 + \dfrac{1}{x^3}$.**

*Donner un entier.*`,
      answer: '18', placeholder: 'Un entier',
      hint1: r`Il est inutile de calculer $x$. Quelle puissance de $x + \dfrac{1}{x}$ fait apparaître $x^3$ ?`,
      hint2: r`Développe $\left(x + \dfrac{1}{x}\right)^3$ : les termes du milieu se regroupent en $3\left(x + \dfrac{1}{x}\right)$.`,
      solution: r`On développe le cube avec les coefficients $1, 3, 3, 1$ :
$$\begin{aligned} \left(x + \frac{1}{x}\right)^3 &= x^3 + 3x + \frac{3}{x} + \frac{1}{x^3} \\ &= x^3 + \frac{1}{x^3} + 3\left(x + \frac{1}{x}\right). \end{aligned}$$
Donc $27 = x^3 + \dfrac{1}{x^3} + 9$, et $x^3 + \dfrac{1}{x^3} = 18$.`
    },
    {
      id: 'L1-CAL-2d', tier: 2, type: 'exact', title: 'Le cosinus d\'une différence',
      skill: 'Utiliser une formule d\'addition',
      statement: r`Soient $a$ et $b$ dans $\left]0 ; \dfrac{\pi}{2}\right[$ tels que $\sin a = \dfrac{3}{5}$ et $\cos b = \dfrac{5}{13}$.

**Calculer $\cos(a - b)$.**

*Donner une fraction irréductible.*`,
      answer: '56/65', placeholder: 'Une fraction',
      hint1: r`La formule demande quatre valeurs. Il en manque deux : $\cos a$ et $\sin b$.`,
      hint2: r`$\cos(a - b) = \cos a\cos b + \sin a\sin b$. Sur $\left]0 ; \dfrac{\pi}{2}\right[$, les cosinus et les sinus sont positifs.`,
      solution: r`**Valeurs manquantes.** Tout est positif sur $\left]0 ; \dfrac{\pi}{2}\right[$, donc
$\cos a = \sqrt{1 - \dfrac{9}{25}} = \dfrac{4}{5}$ et $\sin b = \sqrt{1 - \dfrac{25}{169}} = \dfrac{12}{13}$.

**Formule d'addition.**
$$\begin{aligned} \cos(a - b) &= \cos a\cos b + \sin a\sin b \\ &= \frac{4}{5} \times \frac{5}{13} + \frac{3}{5} \times \frac{12}{13} \\ &= \frac{20 + 36}{65} = \frac{56}{65}. \end{aligned}$$`
    },
    // ------------------------------------------------------------------ palier 3
    {
      id: 'L1-CAL-3a', tier: 3, type: 'exact', title: 'Se ramener au second degré',
      skill: 'Résoudre une équation en sinus et cosinus',
      statement: r`**Résoudre $2\cos^2 x + 3\sin x = 3$ sur $[0 ; 2\pi[$.**

*Donner les trois solutions dans l'ordre croissant, sous la forme $(a ; b ; c)$.*`,
      answer: '(π/6 ; π/2 ; 5π/6)', placeholder: '(a ; b ; c), avec π',
      hint1: r`L'équation mélange $\cos$ et $\sin$. Écris tout avec un seul des deux.`,
      hint2: r`Avec $\cos^2 x = 1 - \sin^2 x$ et $s = \sin x$, on obtient $2s^2 - 3s + 1 = 0$.`,
      solution: r`On remplace $\cos^2 x$ par $1 - \sin^2 x$ et on pose $s = \sin x$ :
$$2 - 2s^2 + 3s = 3 \iff 2s^2 - 3s + 1 = 0.$$
Le nombre $1$ est racine évidente. Le produit des racines vaut $\dfrac{1}{2}$, donc l'autre racine est $\dfrac{1}{2}$.

• $\sin x = 1$ donne $x = \dfrac{\pi}{2}$.
• $\sin x = \dfrac{1}{2}$ donne $x = \dfrac{\pi}{6}$ ou $x = \dfrac{5\pi}{6}$.

Les solutions sont $\dfrac{\pi}{6}$, $\dfrac{\pi}{2}$ et $\dfrac{5\pi}{6}$.`
    },
    {
      id: 'L1-CAL-3b', tier: 3, type: 'exact', title: 'Linéariser pour intégrer',
      skill: 'Transformer un produit avant de chercher une primitive',
      statement: r`**Calculer $I = \displaystyle\int_0^{\pi/2} \sin^2 x\,\cos^2 x\,dx$.**

*Donner la valeur exacte.*`,
      answer: 'π/16', placeholder: 'Une expression avec π',
      hint1: r`Commence par regrouper : $\sin^2 x\cos^2 x = (\sin x\cos x)^2$.`,
      hint2: r`$\sin x\cos x = \dfrac{\sin(2x)}{2}$, puis $\sin^2(2x) = \dfrac{1 - \cos(4x)}{2}$.`,
      solution: r`**Linéarisation.** On utilise deux fois les formules de l'angle double :
$$\begin{aligned} \sin^2 x\cos^2 x &= \left(\frac{\sin(2x)}{2}\right)^2 \\ &= \frac{1 - \cos(4x)}{8}. \end{aligned}$$
**Intégration.** Il n'y a plus de produit : on intègre terme à terme.
$$I = \left[\frac{x}{8} - \frac{\sin(4x)}{32}\right]_0^{\pi/2} = \frac{\pi}{16},$$
car $\sin(2\pi) = \sin 0 = 0$.`
    },
    {
      id: 'L1-CAL-3c', tier: 3, type: 'exact', title: 'Une somme de factorielles',
      skill: 'Faire apparaître une différence de termes voisins',
      statement: r`**Calculer $S = \displaystyle\sum_{k=1}^{6} k \times k!$ sans calculer les six termes.**

*Donner un entier.*`,
      answer: '5039', placeholder: 'Un entier',
      hint1: r`Cherche une suite dont la différence de deux termes voisins vaut $k \times k!$.`,
      hint2: r`Écris $k = (k + 1) - 1$, puis développe $\big((k + 1) - 1\big) \times k!$.`,
      solution: r`On écrit $k = (k + 1) - 1$ :
$$\begin{aligned} k \times k! &= (k + 1) \times k! - k! \\ &= (k + 1)! - k!. \end{aligned}$$
La somme est télescopique :
$$\begin{aligned} S &= \sum_{k=1}^{6} \big((k + 1)! - k!\big) \\ &= 7! - 1! = 5\,040 - 1 = 5\,039. \end{aligned}$$`
    },
    {
      id: 'L1-CAL-3d', tier: 3, type: 'exact', answerType: 'intervalle', title: 'Une inéquation avec valeur absolue',
      skill: 'Enlever une valeur absolue en distinguant deux cas',
      statement: r`**Résoudre dans $\mathbb{R}$ l'inéquation $|2x - 1| \le x + 4$.**

*Donner un intervalle.*`,
      answer: '[-1 ; 5]', placeholder: 'Ex. : ]-3 ; 2]',
      hint1: r`Le second membre dépend de $x$. Sépare les cas selon le signe de $2x - 1$.`,
      hint2: r`Si $x \ge \dfrac{1}{2}$, l'inéquation devient $2x - 1 \le x + 4$. Sinon, elle devient $1 - 2x \le x + 4$.`,
      solution: r`**Cas $x \ge \dfrac{1}{2}$.** Alors $|2x - 1| = 2x - 1$. L'inéquation devient $2x - 1 \le x + 4$, soit $x \le 5$. On garde $\left[\dfrac{1}{2} ; 5\right]$.

**Cas $x < \dfrac{1}{2}$.** Alors $|2x - 1| = 1 - 2x$. L'inéquation devient $1 - 2x \le x + 4$, soit $-3 \le 3x$ et $x \ge -1$. On garde $\left[-1 ; \dfrac{1}{2}\right[$.

**Conclusion.** On réunit les deux cas : les solutions forment $[-1 ; 5]$. Aux deux bornes, il y a égalité : $|-3| = 3$ et $|9| = 9$.`
    },
    // ------------------------------------------------------------------ palier 4
    {
      id: 'L1-CAL-4a', tier: 4, type: 'exact', title: 'Un indice sur deux',
      skill: 'Combiner deux développements du binôme',
      statement: r`**Calculer $S = \displaystyle\sum_{k=0}^{4} \binom{8}{2k}\,2^{2k}$ sans calculer chaque terme.**

*Donner un entier.*`,
      answer: '3281', placeholder: 'Un entier',
      hint1: r`Cette somme ne garde que les indices pairs du développement de $(1 + 2)^8$. Comment supprimer les indices impairs ?`,
      hint2: r`Additionne les développements de $(1 + 2)^8$ et de $(1 - 2)^8$.`,
      solution: r`On écrit deux développements :
$$\begin{aligned} (1 + 2)^8 &= \sum_{j=0}^{8} \binom{8}{j} 2^j, \\ (1 - 2)^8 &= \sum_{j=0}^{8} \binom{8}{j} (-1)^j\, 2^j. \end{aligned}$$
On les additionne. Pour $j$ impair, les deux termes sont opposés et s'annulent. Pour $j = 2k$, ils sont égaux. Donc
$$3^8 + (-1)^8 = 2S.$$
On obtient $S = \dfrac{6\,561 + 1}{2} = 3\,281$.`
    },
    {
      id: 'L1-CAL-4b', tier: 4, type: 'exact', title: 'Le plus grand des deux indices',
      skill: 'Regrouper les cases égales d\'une somme double',
      statement: r`On note $\max(i, j)$ le plus grand des deux nombres $i$ et $j$.

**Calculer $S = \displaystyle\sum_{i=1}^{10} \sum_{j=1}^{10} \max(i, j)$.**

*Donner un entier.*`,
      answer: '715', placeholder: 'Un entier',
      hint1: r`Dessine le tableau pour $3$ lignes et $3$ colonnes. Où se trouvent les cases qui contiennent $3$ ?`,
      hint2: r`La valeur $m$ apparaît dans $m^2 - (m - 1)^2 = 2m - 1$ cases.`,
      solution: r`On additionne par valeurs au lieu d'additionner par lignes. Les couples tels que $\max(i, j) \le m$ sont au nombre de $m^2$. La valeur $m$ apparaît donc dans $m^2 - (m - 1)^2 = 2m - 1$ cases.

$$\begin{aligned} S &= \sum_{m=1}^{10} m(2m - 1) \\ &= 2\sum_{m=1}^{10} m^2 - \sum_{m=1}^{10} m \\ &= 2 \times 385 - 55 = 715. \end{aligned}$$`
    },
    {
      id: 'L1-CAL-4c', tier: 4, type: 'exact', title: 'La partie entière d\'une somme',
      skill: 'Encadrer une somme par deux sommes télescopiques',
      statement: r`On pose $S = \displaystyle\sum_{k=1}^{100} \frac{1}{\sqrt{k}}$.

**Déterminer $\lfloor S \rfloor$ sans calculer la somme.**

*Donner un entier.*`,
      answer: '18', placeholder: 'Un entier',
      hint1: r`Compare $\dfrac{1}{\sqrt{k}}$ avec $\sqrt{k + 1} - \sqrt{k}$ et avec $\sqrt{k} - \sqrt{k - 1}$.`,
      hint2: r`$\sqrt{k + 1} - \sqrt{k} = \dfrac{1}{\sqrt{k + 1} + \sqrt{k}} < \dfrac{1}{2\sqrt{k}}$. Traite l'autre différence de la même façon.`,
      solution: r`**Encadrement d'un terme.** Avec la quantité conjuguée, pour $k \ge 1$ :
$$\begin{aligned} \sqrt{k + 1} - \sqrt{k} &= \frac{1}{\sqrt{k + 1} + \sqrt{k}} < \frac{1}{2\sqrt{k}}, \\ \sqrt{k} - \sqrt{k - 1} &= \frac{1}{\sqrt{k} + \sqrt{k - 1}} > \frac{1}{2\sqrt{k}}. \end{aligned}$$

**Minoration.** En additionnant de $1$ à $100$ : $S > 2(\sqrt{101} - 1) > 2(10 - 1) = 18$.

**Majoration.** On garde le premier terme, qui vaut $1$, et on additionne les autres de $2$ à $100$ : $S < 1 + 2(\sqrt{100} - 1) = 19$.

Donc $18 < S < 19$ et $\lfloor S \rfloor = 18$.`
    },
    {
      id: 'L1-CAL-4d', tier: 4, type: 'exact', title: 'Un minimum à trois variables',
      skill: 'Appliquer l\'inégalité de Cauchy-Schwarz et vérifier l\'égalité',
      statement: r`Les réels $x$, $y$ et $z$ vérifient $x + 2y + 2z = 18$.

**Quelle est la plus petite valeur possible de $x^2 + y^2 + z^2$ ?**

*Donner un entier.*`,
      answer: '36', placeholder: 'Un entier',
      hint1: r`Lis $x + 2y + 2z$ comme une somme de produits, avec les coefficients $1$, $2$ et $2$.`,
      hint2: r`Cauchy-Schwarz : $(1 \times x + 2 \times y + 2 \times z)^2 \le (1^2 + 2^2 + 2^2)(x^2 + y^2 + z^2)$.`,
      solution: r`**Inégalité.** D'après Cauchy-Schwarz,
$$\begin{aligned} 18^2 &= (x + 2y + 2z)^2 \\ &\le (1 + 4 + 4)(x^2 + y^2 + z^2). \end{aligned}$$
Donc $x^2 + y^2 + z^2 \ge \dfrac{324}{9} = 36$.

**Cette valeur est-elle atteinte ?** Il y a égalité quand $(x, y, z)$ est proportionnel à $(1, 2, 2)$. Avec $x = t$, $y = z = 2t$, la condition donne $9t = 18$, soit $t = 2$.

Le triplet $(2, 4, 4)$ convient : $2 + 8 + 8 = 18$ et $4 + 16 + 16 = 36$. Le minimum est donc $36$.`
    }
  ];

  window.MATHS_WORKSHEETS['L1-CAL'] = [
    {
      id: 'L1-CAL-fiche_td', title: 'Feuille de TD L1 : sommes, binôme, trigonométrie et inégalités', filename: 'TD_L1_Calculer_en_licence.md',
      statement: r`## Travaux Dirigés L1 : calculer en licence

### Exercice 1 : des calculs sûrs (3 points)
1. Simplifier $A = \dfrac{2^7 \times 9^2}{6^4}$ et $B = \sqrt{50} - \sqrt{18} + \sqrt{8}$.
2. Développer $(2 + \sqrt{3})^2$. En déduire une écriture plus simple de $\sqrt{7 + 4\sqrt{3}}$.
3. L'égalité $\sqrt{x^2 + 9} = x + 3$ est-elle vraie pour tout $x \ge 0$ ? Pour quelles valeurs de $x \ge 0$ l'est-elle ?

### Exercice 2 : des encadrements (3 points)
On suppose que $-1 \le x \le 2$ et $3 \le y \le 4$.
1. Encadrer $x + y$, puis $x - y$.
2. Encadrer $x^2$. Attention au signe de $x$.
3. Encadrer le produit $xy$, en séparant les cas $x \ge 0$ et $x < 0$.

### Exercice 3 : des sommes connues (4 points)
Soit $n \ge 1$. Calculer en fonction de $n$ :
1. $\displaystyle\sum_{k=1}^{n} (4k - 1)$ ;
2. $\displaystyle\sum_{k=n}^{2n} k$ ;
3. $\displaystyle\sum_{k=1}^{n} k(k + 1)$, sous forme factorisée ;
4. $\displaystyle\sum_{k=1}^{n} 2^{2k - 1}$.

### Exercice 4 : télescopages (3 points)
1. Vérifier que $\dfrac{1}{k(k + 1)} - \dfrac{1}{(k + 1)(k + 2)} = \dfrac{2}{k(k + 1)(k + 2)}$ pour $k \ge 1$.
2. En déduire $\displaystyle\sum_{k=1}^{n} \frac{1}{k(k + 1)(k + 2)}$.
3. Calculer $\displaystyle\sum_{k=1}^{n} \ln\left(1 + \frac{1}{k}\right)$ et $\displaystyle\prod_{k=1}^{n} \frac{2k + 1}{2k - 1}$.

### Exercice 5 : la formule du binôme (4 points)
1. Développer $(x + 2)^4$.
2. Quel est le coefficient de $x^5$ dans le développement de $(1 - 2x)^7$ ?
3. Calculer $\displaystyle\sum_{k=0}^{n} \binom{n}{k} 2^k$ pour $n \in \mathbb{N}$.
4. Calculer $\displaystyle\sum_{k=0}^{n} k\binom{n}{k} 2^k$ pour $n \ge 1$.

### Exercice 6 : des sommes doubles (3 points)
1. Calculer $\displaystyle\sum_{i=1}^{n} \sum_{j=1}^{n} (i + 2j)$.
2. Calculer $\displaystyle\sum_{1 \le i \le j \le n} j$.
3. Contrôler les deux résultats pour $n = 2$.

### Exercice 7 : trigonométrie (5 points)
1. Calculer $\cos\left(\dfrac{5\pi}{12}\right)$ en écrivant $\dfrac{5\pi}{12} = \dfrac{\pi}{4} + \dfrac{\pi}{6}$.
2. Linéariser $\cos^4 x$.
3. Résoudre $\cos(3x) = \cos x$ sur $[0 ; 2\pi[$.
4. Résoudre $\sqrt{3}\cos x + \sin x \ge 1$ sur $]-\pi ; \pi]$.

### Exercice 8 : démontrer une inégalité (5 points)
1. Montrer que, pour tous $a, b, c > 0$, $(a + b)(b + c)(c + a) \ge 8abc$.
2. Montrer que, pour tout $x \ge 0$, $x - \dfrac{x^2}{2} \le \ln(1 + x) \le x$.
3. Soit $x$ un réel. Montrer que $\lfloor x \rfloor + \lfloor -x \rfloor$ vaut $0$ si $x$ est entier, et $-1$ sinon.`,
      solution: r`### Correction Exercice 1 : des calculs sûrs
1. $9^2 = 3^4$ et $6^4 = 2^4 \times 3^4$, donc $A = 2^{7-4} = 8$.
$B = 5\sqrt{2} - 3\sqrt{2} + 2\sqrt{2} = 4\sqrt{2}$.
2. $(2 + \sqrt{3})^2 = 4 + 4\sqrt{3} + 3 = 7 + 4\sqrt{3}$. Comme $2 + \sqrt{3} > 0$, on a $\sqrt{7 + 4\sqrt{3}} = 2 + \sqrt{3}$.
3. Non : pour $x = 4$, on a $\sqrt{25} = 5$ et $4 + 3 = 7$. Pour $x \ge 0$, les deux membres sont positifs, donc l'égalité équivaut à celle des carrés : $x^2 + 9 = x^2 + 6x + 9$, soit $x = 0$. Elle n'est vraie que pour $x = 0$.

### Correction Exercice 2 : des encadrements
1. On additionne les encadrements : $2 \le x + y \le 6$. Ensuite, $-4 \le -y \le -3$, donc $-5 \le x - y \le -1$.
2. La fonction carré n'est pas croissante sur $[-1 ; 2]$. Si $0 \le x \le 2$, alors $0 \le x^2 \le 4$. Si $-1 \le x \le 0$, alors $0 \le x^2 \le 1$. Dans tous les cas, $0 \le x^2 \le 4$.
3. Si $x \ge 0$, tout est positif : $0 \le xy \le 2 \times 4 = 8$. Si $x < 0$, alors $0 < -x \le 1$, donc $0 < -xy \le 4$ et $-4 \le xy < 0$. Dans tous les cas, $-4 \le xy \le 8$. Ces valeurs sont atteintes, pour $(-1, 4)$ et $(2, 4)$.

### Correction Exercice 3 : des sommes connues
1. Par linéarité : $4 \times \dfrac{n(n + 1)}{2} - n = 2n(n + 1) - n = n(2n + 1)$.
2. Il y a $2n - n + 1 = n + 1$ termes. On découpe :
$$\begin{aligned} \sum_{k=n}^{2n} k &= \sum_{k=1}^{2n} k - \sum_{k=1}^{n-1} k \\ &= n(2n + 1) - \frac{n(n - 1)}{2} \\ &= \frac{3n(n + 1)}{2}. \end{aligned}$$
Contrôle : c'est $n + 1$ fois $\dfrac{3n}{2}$, la moyenne du premier terme $n$ et du dernier terme $2n$.
3. On développe, puis on factorise :
$$\begin{aligned} &\sum_{k=1}^{n} (k^2 + k) \\ &= \frac{n(n + 1)(2n + 1)}{6} + \frac{n(n + 1)}{2} \\ &= \frac{n(n + 1)(2n + 4)}{6} \\ &= \frac{n(n + 1)(n + 2)}{3}. \end{aligned}$$
4. $2^{2k-1} = 2 \times 4^{k-1}$ : c'est une somme géométrique de raison $4$, de premier terme $2$, avec $n$ termes. Elle vaut $2 \times \dfrac{4^n - 1}{4 - 1} = \dfrac{2(4^n - 1)}{3}$.

### Correction Exercice 4 : télescopages
1. Au même dénominateur, la différence vaut $\dfrac{(k + 2) - k}{k(k + 1)(k + 2)} = \dfrac{2}{k(k + 1)(k + 2)}$.
2. On pose $a_k = \dfrac{1}{k(k + 1)}$. Le terme général est $\dfrac{1}{2}(a_k - a_{k+1})$, donc la somme vaut
$$\frac{1}{2}(a_1 - a_{n+1}) = \frac{1}{4} - \frac{1}{2(n + 1)(n + 2)}.$$
Contrôle pour $n = 1$ : $\dfrac{1}{4} - \dfrac{1}{12} = \dfrac{1}{6}$.
3. $\ln\left(1 + \dfrac{1}{k}\right) = \ln(k + 1) - \ln k$, donc la somme vaut $\ln(n + 1) - \ln 1 = \ln(n + 1)$. Dans le produit, chaque numérateur se simplifie avec le dénominateur suivant : il reste $\dfrac{2n + 1}{1} = 2n + 1$.

### Correction Exercice 5 : la formule du binôme
1. Les coefficients sont $1, 4, 6, 4, 1$ : $(x + 2)^4 = x^4 + 8x^3 + 24x^2 + 32x + 16$. Contrôle avec $x = 1$ : $3^4 = 81$ et $1 + 8 + 24 + 32 + 16 = 81$.
2. Le terme en $x^5$ est $\displaystyle\binom{7}{5}(-2x)^5 = 21 \times (-32)x^5$. Le coefficient est $-672$.
3. On reconnaît la formule du binôme avec $a = 2$ et $b = 1$ : la somme vaut $3^n$.
4. Le terme d'indice $0$ est nul. Pour $k \ge 1$, $\displaystyle k\binom{n}{k} = n\binom{n - 1}{k - 1}$. On pose $j = k - 1$ :
$$\begin{aligned} \sum_{k=1}^{n} n\binom{n - 1}{k - 1} 2^k &= 2n\sum_{j=0}^{n-1} \binom{n - 1}{j} 2^j \\ &= 2n \times 3^{n-1}. \end{aligned}$$

### Correction Exercice 6 : des sommes doubles
1. À $i$ fixé, $\displaystyle\sum_{j=1}^{n} (i + 2j) = ni + n(n + 1)$. On additionne pour $i$ de $1$ à $n$ :
$$\frac{n^2(n + 1)}{2} + n^2(n + 1) = \frac{3n^2(n + 1)}{2}.$$
2. À $j$ fixé, $i$ prend $j$ valeurs, de $1$ à $j$. Donc
$$\sum_{j=1}^{n} \sum_{i=1}^{j} j = \sum_{j=1}^{n} j^2 = \frac{n(n + 1)(2n + 1)}{6}.$$
3. Pour $n = 2$, la première somme est $3 + 5 + 4 + 6 = 18$, et la formule donne $\dfrac{3 \times 4 \times 3}{2} = 18$. La seconde est $1 + 2 + 2 = 5$, et la formule donne $\dfrac{2 \times 3 \times 5}{6} = 5$.

### Correction Exercice 7 : trigonométrie
1. $\cos\left(\dfrac{\pi}{4} + \dfrac{\pi}{6}\right) = \dfrac{\sqrt{2}}{2} \times \dfrac{\sqrt{3}}{2} - \dfrac{\sqrt{2}}{2} \times \dfrac{1}{2} = \dfrac{\sqrt{6} - \sqrt{2}}{4}$.
2. On élève au carré $\cos^2 x = \dfrac{1 + \cos(2x)}{2}$, puis on remplace $\cos^2(2x)$ par $\dfrac{1 + \cos(4x)}{2}$ :
$$\begin{aligned} \cos^4 x &= \frac{1 + 2\cos(2x) + \cos^2(2x)}{4} \\ &= \frac{3}{8} + \frac{\cos(2x)}{2} + \frac{\cos(4x)}{8}. \end{aligned}$$
Contrôle en $x = 0$ : $\dfrac{3}{8} + \dfrac{4}{8} + \dfrac{1}{8} = 1$.
3. Soit $3x = x + 2k\pi$, donc $x = k\pi$. Soit $3x = -x + 2k\pi$, donc $x = \dfrac{k\pi}{2}$. Sur $[0 ; 2\pi[$, les solutions sont $0$, $\dfrac{\pi}{2}$, $\pi$ et $\dfrac{3\pi}{2}$.
4. On factorise par $\sqrt{3 + 1} = 2$ : $\sqrt{3}\cos x + \sin x = 2\cos\left(x - \dfrac{\pi}{6}\right)$. L'inéquation devient $\cos\left(x - \dfrac{\pi}{6}\right) \ge \dfrac{1}{2}$, soit $-\dfrac{\pi}{3} \le x - \dfrac{\pi}{6} \le \dfrac{\pi}{3}$ à $2k\pi$ près. Sur $]-\pi ; \pi]$, les solutions forment $\left[-\dfrac{\pi}{6} ; \dfrac{\pi}{2}\right]$.

### Correction Exercice 8 : démontrer une inégalité
1. L'inégalité arithmético-géométrique donne $a + b \ge 2\sqrt{ab}$, $b + c \ge 2\sqrt{bc}$ et $c + a \ge 2\sqrt{ca}$. Tout est positif : on peut multiplier membre à membre. Le produit des trois racines est $\sqrt{a^2b^2c^2} = abc$, d'où $(a + b)(b + c)(c + a) \ge 8abc$.
2. **Majoration.** On pose $f(x) = x - \ln(1 + x)$ sur $[0 ; +\infty[$. Alors $f'(x) = 1 - \dfrac{1}{1 + x} = \dfrac{x}{1 + x} \ge 0$. La fonction $f$ est croissante et $f(0) = 0$, donc $f \ge 0$.
**Minoration.** On pose $g(x) = \ln(1 + x) - x + \dfrac{x^2}{2}$. Alors
$$g'(x) = \frac{1}{1 + x} - 1 + x = \frac{x^2}{1 + x} \ge 0.$$
La fonction $g$ est croissante et $g(0) = 0$, donc $g \ge 0$.
3. Si $x$ est entier, la somme vaut $x + (-x) = 0$. Sinon, on pose $n = \lfloor x \rfloor$. On a $n < x < n + 1$, donc $-n - 1 < -x < -n$. Ainsi $\lfloor -x \rfloor = -n - 1$, et la somme vaut $-1$.`
    }
  ];

  window.MATHS_DS_BANK['L1-CAL'] = [
    {
      id: 'L1-CAL-ds-01', title: 'Lire et écrire des sommes', difficulty: 1, points: 5,
      statement: r`Les questions sont indépendantes.

1. Écrire $\displaystyle\sum_{k=2}^{6} (3k - 1)$ sans le symbole $\Sigma$, puis calculer cette somme.
2. Calculer $\displaystyle\prod_{k=1}^{5} \frac{2k}{k + 1}$.
3. Écrire avec le symbole $\Sigma$ la somme $\dfrac{1}{3} + \dfrac{1}{5} + \dfrac{1}{7} + \dots + \dfrac{1}{41}$.
4. Combien de termes y a-t-il dans $\displaystyle\sum_{k=7}^{40} 5$ ? Combien vaut cette somme ?
5. Un élève écrit : $\displaystyle\sum_{k=1}^{n} (k + k^2) = \frac{n(n + 1)}{2} + nk^2$. Pourquoi voit-on tout de suite que c'est faux ? Donner le résultat correct, sous forme factorisée.`,
      solution: r`**1.** On remplace $k$ par $2$, $3$, $4$, $5$ et $6$ : $5 + 8 + 11 + 14 + 17 = 55$.

**2.** On sépare le produit. Le facteur $2$ apparaît cinq fois, et les fractions $\dfrac{k}{k + 1}$ se simplifient :
$$2^5 \times \frac{1}{2} \times \frac{2}{3} \times \frac{3}{4} \times \frac{4}{5} \times \frac{5}{6} = \frac{32}{6} = \frac{16}{3}.$$

**3.** Les dénominateurs sont les nombres impairs $2k + 1$. Pour $k = 1$, on obtient $3$. L'équation $2k + 1 = 41$ donne $k = 20$. La somme est donc $\displaystyle\sum_{k=1}^{20} \frac{1}{2k + 1}$.

**4.** Il y a $40 - 7 + 1 = 34$ termes, tous égaux à $5$. La somme vaut $34 \times 5 = 170$.

**5.** Le résultat proposé contient encore l'indice $k$. Or $k$ n'existe qu'à l'intérieur de la somme : le résultat ne peut dépendre que de $n$. Par linéarité,
$$\begin{aligned} &\sum_{k=1}^{n} (k + k^2) \\ &= \frac{n(n + 1)}{2} + \frac{n(n + 1)(2n + 1)}{6} \\ &= \frac{n(n + 1)(2n + 4)}{6} \\ &= \frac{n(n + 1)(n + 2)}{3}. \end{aligned}$$
Contrôle pour $n = 1$ : $1 + 1 = 2$ et $\dfrac{1 \times 2 \times 3}{3} = 2$.`
    },
    {
      id: 'L1-CAL-ds-02', title: 'Cinq affirmations à corriger', difficulty: 1, points: 5,
      statement: r`Les cinq affirmations suivantes sont fausses. Pour chacune, donner un contre-exemple numérique, puis écrire un énoncé juste et le justifier.

1. Pour tout réel $x$, $\sqrt{(x - 2)^2} = x - 2$.
2. Pour tous $a, b > 0$, $\sqrt{a^2 + b^2} = a + b$. *(L'énoncé juste sera une inégalité.)*
3. Pour tout entier $n \ge 1$, $2^n + 2^n = 4^n$.
4. Pour tous réels $x$ et $y$ tels que $x < y$, on a $x^2 < y^2$.
5. L'équation $x^2 = 5x$ a pour seule solution $5$.`,
      solution: r`**1.** Pour $x = 0$ : $\sqrt{(-2)^2} = 2$, mais $x - 2 = -2$. Une racine carrée est toujours positive. L'énoncé juste est $\sqrt{(x - 2)^2} = |x - 2|$ : le nombre $|x - 2|$ est positif et son carré est $(x - 2)^2$.

**2.** Pour $a = 3$ et $b = 4$ : $\sqrt{25} = 5$, mais $a + b = 7$. L'énoncé juste est $\sqrt{a^2 + b^2} < a + b$ pour $a, b > 0$. En effet, $(a + b)^2 = a^2 + b^2 + 2ab > a^2 + b^2$, et la fonction racine carrée est strictement croissante.

**3.** Pour $n = 2$ : $4 + 4 = 8$, mais $4^2 = 16$. L'énoncé juste est $2^n + 2^n = 2 \times 2^n = 2^{n+1}$.

**4.** Pour $x = -3$ et $y = 1$ : on a $x < y$, mais $x^2 = 9$ et $y^2 = 1$. L'énoncé juste est : si $0 \le x < y$, alors $x^2 < y^2$. En effet, $y^2 - x^2 = (y - x)(y + x)$ est le produit de deux nombres strictement positifs.

**5.** Le nombre $0$ est aussi solution : $0^2 = 5 \times 0$. On ne divise pas par $x$, on factorise : $x^2 - 5x = x(x - 5)$. L'équation a donc deux solutions, $0$ et $5$.`
    },
    {
      id: 'L1-CAL-ds-03', title: 'Un télescopage à trois pas', difficulty: 2, points: 6,
      statement: r`Pour $n \ge 1$, on pose $S_n = \displaystyle\sum_{k=1}^{n} \frac{3}{k(k + 3)}$.

1. Trouver deux réels $a$ et $b$ tels que, pour tout $k \ge 1$, $\dfrac{3}{k(k + 3)} = \dfrac{a}{k} + \dfrac{b}{k + 3}$.
2. Écrire $S_n$ comme la différence de deux sommes, puis poser $j = k + 3$ dans la seconde.
3. En déduire une expression de $S_n$ sans symbole $\Sigma$.
4. Contrôler cette expression pour $n = 1$.
5. Déterminer la limite de $S_n$ quand $n$ tend vers $+\infty$, puis celle de $\displaystyle\sum_{k=1}^{n} \frac{1}{k(k + 3)}$.`,
      solution: r`**1.** On réduit au même dénominateur : $\dfrac{a}{k} + \dfrac{b}{k + 3} = \dfrac{(a + b)k + 3a}{k(k + 3)}$. Il suffit que $a + b = 0$ et $3a = 3$, soit $a = 1$ et $b = -1$. Donc $\dfrac{3}{k(k + 3)} = \dfrac{1}{k} - \dfrac{1}{k + 3}$.

**2.** Par linéarité, puis avec $j = k + 3$ :
$$S_n = \sum_{k=1}^{n} \frac{1}{k} - \sum_{k=1}^{n} \frac{1}{k + 3} = \sum_{k=1}^{n} \frac{1}{k} - \sum_{j=4}^{n+3} \frac{1}{j}.$$

**3.** On complète les deux sommes pour qu'elles aillent toutes les deux de $1$ à $n + 3$. On note $T = \displaystyle\sum_{k=1}^{n+3} \frac{1}{k}$.
• À la première somme, il manque les trois derniers termes de $T$ : elle vaut $T - \dfrac{1}{n + 1} - \dfrac{1}{n + 2} - \dfrac{1}{n + 3}$.
• À la seconde, il manque les trois premiers : elle vaut $T - 1 - \dfrac{1}{2} - \dfrac{1}{3}$.

On soustrait : $T$ disparaît. Comme $1 + \dfrac{1}{2} + \dfrac{1}{3} = \dfrac{11}{6}$, on obtient, pour tout $n \ge 1$ :
$$S_n = \frac{11}{6} - \frac{1}{n + 1} - \frac{1}{n + 2} - \frac{1}{n + 3}.$$

**4.** Pour $n = 1$, la définition donne $\dfrac{3}{1 \times 4} = \dfrac{3}{4}$. La formule donne $\dfrac{11}{6} - \dfrac{1}{2} - \dfrac{1}{3} - \dfrac{1}{4} = \dfrac{22 - 6 - 4 - 3}{12} = \dfrac{9}{12} = \dfrac{3}{4}$.

**5.** Les trois dernières fractions tendent vers $0$, donc $S_n$ tend vers $\dfrac{11}{6}$. La seconde somme vaut $\dfrac{S_n}{3}$ : elle tend vers $\dfrac{11}{18}$.`
    },
    {
      id: 'L1-CAL-ds-04', title: 'Le binôme pour développer et pour approcher', difficulty: 2, points: 6,
      statement: r`1. Donner les coefficients binomiaux $\displaystyle\binom{5}{k}$ pour $k$ de $0$ à $5$. Expliquer comment on les obtient à partir de ceux de la ligne $n = 4$.
2. Développer $(x - 2)^5$. Contrôler le résultat avec $x = 1$.
3. Quel est le coefficient de $x^6$ dans le développement de $(x^2 + 3)^7$ ?
4. a) Calculer la somme des trois premiers termes du développement de $(1 + 0{,}02)^5$, en commençant par $1$.
   b) Montrer que cette valeur approche $1{,}02^5$ avec une erreur inférieure à $10^{-4}$.`,
      solution: r`**1.** La ligne $n = 4$ est $1, 4, 6, 4, 1$. Les deux coefficients du bord valent $1$. Pour $1 \le k \le 4$, la formule de Pascal $\displaystyle\binom{5}{k} = \binom{4}{k - 1} + \binom{4}{k}$ dit que chaque coefficient est la somme des deux qui sont au-dessus de lui. On obtient $1, 5, 10, 10, 5, 1$.

**2.** On prend $a = x$ et $b = -2$. Les puissances de $-2$ sont $1, -2, 4, -8, 16, -32$, d'où
$$\begin{aligned} (x - 2)^5 = {}&x^5 - 10x^4 + 40x^3 \\ &- 80x^2 + 80x - 32. \end{aligned}$$
Contrôle avec $x = 1$ : $(-1)^5 = -1$ et $1 - 10 + 40 - 80 + 80 - 32 = -1$.

**3.** Le terme général est $\displaystyle\binom{7}{k}(x^2)^k\, 3^{7-k}$. L'exposant de $x$ est $2k$ : il vaut $6$ pour $k = 3$. Le coefficient est $\displaystyle\binom{7}{3} \times 3^4 = 35 \times 81 = 2\,835$.

**4. a)** Les trois premiers termes sont $1$, $5 \times 0{,}02 = 0{,}1$ et $10 \times 0{,}02^2 = 0{,}004$. Leur somme est $1{,}104$.

**b)** L'erreur est la somme des trois termes suivants, tous positifs :
• $10 \times 0{,}02^3 = 0{,}000\,08$ ;
• $5 \times 0{,}02^4 = 0{,}000\,000\,8$ ;
• $0{,}02^5 = 0{,}000\,000\,003\,2$.

Leur somme est inférieure à $0{,}000\,081$, donc à $10^{-4}$.`
    },
    {
      id: 'L1-CAL-ds-05', title: 'Autour de l\'angle π/12', difficulty: 2, points: 7,
      statement: r`1. En remarquant que $\dfrac{\pi}{12} = \dfrac{\pi}{3} - \dfrac{\pi}{4}$, calculer les valeurs exactes de $\cos\left(\dfrac{\pi}{12}\right)$ et de $\sin\left(\dfrac{\pi}{12}\right)$.
2. Montrer que $\tan\left(\dfrac{\pi}{12}\right) = 2 - \sqrt{3}$.
3. Calculer $\sin\left(\dfrac{\pi}{12}\right)\cos\left(\dfrac{\pi}{12}\right)$ de deux façons : avec la question 1, puis avec une formule de duplication.
4. Résoudre $\cos x = \dfrac{\sqrt{6} + \sqrt{2}}{4}$ sur $[0 ; 2\pi[$.
5. Résoudre $\cos(2x) = \dfrac{\sqrt{3}}{2}$ sur $[0 ; 2\pi[$.`,
      solution: r`**1.** Avec $\cos(a - b) = \cos a\cos b + \sin a\sin b$ et $\sin(a - b) = \sin a\cos b - \cos a\sin b$ :
$$\begin{aligned} \cos\left(\frac{\pi}{12}\right) &= \frac{1}{2} \times \frac{\sqrt{2}}{2} + \frac{\sqrt{3}}{2} \times \frac{\sqrt{2}}{2} \\ &= \frac{\sqrt{6} + \sqrt{2}}{4}, \\ \sin\left(\frac{\pi}{12}\right) &= \frac{\sqrt{3}}{2} \times \frac{\sqrt{2}}{2} - \frac{1}{2} \times \frac{\sqrt{2}}{2} \\ &= \frac{\sqrt{6} - \sqrt{2}}{4}. \end{aligned}$$

**2.** On divise le sinus par le cosinus, puis on multiplie en haut et en bas par $\sqrt{6} - \sqrt{2}$ :
$$\begin{aligned} \tan\left(\frac{\pi}{12}\right) &= \frac{\sqrt{6} - \sqrt{2}}{\sqrt{6} + \sqrt{2}} = \frac{(\sqrt{6} - \sqrt{2})^2}{6 - 2} \\ &= \frac{8 - 2\sqrt{12}}{4} = 2 - \sqrt{3}, \end{aligned}$$
car $\sqrt{12} = 2\sqrt{3}$.

**3.** Avec la question 1 : $\dfrac{(\sqrt{6} - \sqrt{2})(\sqrt{6} + \sqrt{2})}{16} = \dfrac{6 - 2}{16} = \dfrac{1}{4}$.
Avec la duplication : $\sin a\cos a = \dfrac{\sin(2a)}{2}$, donc le produit vaut $\dfrac{1}{2}\sin\left(\dfrac{\pi}{6}\right) = \dfrac{1}{4}$. Les deux résultats concordent.

**4.** L'équation s'écrit $\cos x = \cos\left(\dfrac{\pi}{12}\right)$. Donc $x = \dfrac{\pi}{12} + 2k\pi$ ou $x = -\dfrac{\pi}{12} + 2k\pi$. Sur $[0 ; 2\pi[$, les solutions sont $\dfrac{\pi}{12}$ et $\dfrac{23\pi}{12}$.

**5.** L'équation s'écrit $\cos(2x) = \cos\left(\dfrac{\pi}{6}\right)$, donc $2x = \pm\dfrac{\pi}{6} + 2k\pi$. On divise tout par $2$, y compris $2k\pi$ : $x = \pm\dfrac{\pi}{12} + k\pi$. Sur $[0 ; 2\pi[$, il y a quatre solutions : $\dfrac{\pi}{12}$, $\dfrac{11\pi}{12}$, $\dfrac{13\pi}{12}$ et $\dfrac{23\pi}{12}$.`
    },
    {
      id: 'L1-CAL-ds-06', title: 'Une somme, trois méthodes', difficulty: 3, points: 8,
      statement: r`Pour $n \ge 1$, on pose $S_n = \displaystyle\sum_{k=1}^{n} k\,2^k$. On calcule $S_n$ de trois façons.

1. Calculer $S_1$, $S_2$ et $S_3$.
2. **Par décalage.**
   a) Montrer que $2S_n = \displaystyle\sum_{j=2}^{n+1} (j - 1)\,2^j$.
   b) En calculant $2S_n - S_n$, montrer que $S_n = (n - 1)\,2^{n+1} + 2$.
3. **Par une somme double.**
   a) Justifier que $S_n = \displaystyle\sum_{k=1}^{n} \sum_{j=1}^{k} 2^k$.
   b) Échanger les deux sommes, puis retrouver le résultat.
4. **Par télescopage.** Trouver deux réels $a$ et $b$ tels que la suite $u_k = (ak + b)\,2^k$ vérifie $u_{k+1} - u_k = k\,2^k$ pour tout $k$. Conclure.`,
      solution: r`**1.** $S_1 = 2$, $S_2 = 2 + 8 = 10$ et $S_3 = 10 + 24 = 34$.

**2. a)** $2S_n = \displaystyle\sum_{k=1}^{n} k\,2^{k+1}$. On pose $j = k + 1$ : $j$ va de $2$ à $n + 1$ et $k = j - 1$. Donc $2S_n = \displaystyle\sum_{j=2}^{n+1} (j - 1)\,2^j$.

**b)** On isole le dernier terme de $2S_n$, qui vaut $n\,2^{n+1}$, et le premier terme de $S_n$, qui vaut $2$. Pour les indices de $2$ à $n$, la différence des termes est $(j - 1)2^j - j\,2^j = -2^j$. Ainsi
$$\begin{aligned} S_n &= 2S_n - S_n = n\,2^{n+1} - 2 - \sum_{j=2}^{n} 2^j \\ &= n\,2^{n+1} - 2 - (2^{n+1} - 4) \\ &= (n - 1)\,2^{n+1} + 2. \end{aligned}$$
Contrôle : $n = 3$ donne $2 \times 16 + 2 = 34$.

**3. a)** Dans la somme intérieure, $2^k$ ne dépend pas de $j$ : on additionne $k$ fois le même nombre, d'où $k\,2^k$.

**b)** Les indices vérifient $1 \le j \le k \le n$. À $j$ fixé, $k$ va de $j$ à $n$ :
$$\begin{aligned} S_n &= \sum_{j=1}^{n} \sum_{k=j}^{n} 2^k \\ &= \sum_{j=1}^{n} (2^{n+1} - 2^j) \\ &= n\,2^{n+1} - (2^{n+1} - 2) \\ &= (n - 1)\,2^{n+1} + 2. \end{aligned}$$

**4.** On calcule :
$$\begin{aligned} &u_{k+1} - u_k \\ &= 2(ak + a + b)\,2^k - (ak + b)\,2^k \\ &= (ak + 2a + b)\,2^k. \end{aligned}$$
Il suffit que $a = 1$ et $2a + b = 0$, donc $b = -2$ : $u_k = (k - 2)\,2^k$. La somme est télescopique :
$$S_n = u_{n+1} - u_1 = (n - 1)\,2^{n+1} + 2,$$
car $u_1 = -2$. On retrouve le même résultat.`
    },
    {
      id: 'L1-CAL-ds-07', title: 'Un cosinus et un sinus réunis', difficulty: 3, points: 8,
      statement: r`Pour tout réel $x$, on pose $f(x) = \cos x - \sqrt{3}\sin x$.

1. Déterminer $R > 0$ et $\varphi \in\ ]-\pi ; \pi]$ tels que $f(x) = R\cos(x - \varphi)$ pour tout réel $x$.
2. Résoudre $f(x) = 1$ sur $]-\pi ; \pi]$.
3. Résoudre $f(x) \ge 1$ sur $]-\pi ; \pi]$.
4. Donner le maximum et le minimum de $f$, et les réels de $]-\pi ; \pi]$ où ils sont atteints.
5. Résoudre $f(x) = 2\cos(2x)$ sur $]-\pi ; \pi]$.`,
      solution: r`**1.** $R = \sqrt{1^2 + (\sqrt{3})^2} = 2$. On factorise :
$$f(x) = 2\left(\frac{1}{2}\cos x - \frac{\sqrt{3}}{2}\sin x\right).$$
On cherche $\varphi$ tel que $\cos\varphi = \dfrac{1}{2}$ et $\sin\varphi = -\dfrac{\sqrt{3}}{2}$ : c'est $\varphi = -\dfrac{\pi}{3}$. Donc $f(x) = 2\cos\left(x + \dfrac{\pi}{3}\right)$.

**2.** L'équation devient $\cos\left(x + \dfrac{\pi}{3}\right) = \dfrac{1}{2}$, soit $x + \dfrac{\pi}{3} = \pm\dfrac{\pi}{3} + 2k\pi$. Donc $x = 2k\pi$ ou $x = -\dfrac{2\pi}{3} + 2k\pi$. Sur $]-\pi ; \pi]$, les solutions sont $-\dfrac{2\pi}{3}$ et $0$.

**3.** On veut $\cos\left(x + \dfrac{\pi}{3}\right) \ge \dfrac{1}{2}$, soit $-\dfrac{\pi}{3} \le x + \dfrac{\pi}{3} \le \dfrac{\pi}{3}$ à $2k\pi$ près. Donc $-\dfrac{2\pi}{3} \le x \le 0$ à $2k\pi$ près. Les autres valeurs de $k$ donnent des intervalles hors de $]-\pi ; \pi]$. Les solutions forment $\left[-\dfrac{2\pi}{3} ; 0\right]$.

**4.** Un cosinus varie entre $-1$ et $1$, donc $-2 \le f(x) \le 2$. Le maximum $2$ est atteint quand $x + \dfrac{\pi}{3} = 2k\pi$, donc en $-\dfrac{\pi}{3}$. Le minimum $-2$ est atteint quand $x + \dfrac{\pi}{3} = \pi + 2k\pi$, donc en $\dfrac{2\pi}{3}$.

**5.** L'équation s'écrit $\cos\left(x + \dfrac{\pi}{3}\right) = \cos(2x)$. Il y a deux familles de solutions.
• $2x = x + \dfrac{\pi}{3} + 2k\pi$, soit $x = \dfrac{\pi}{3} + 2k\pi$. Sur l'intervalle, il reste $\dfrac{\pi}{3}$.
• $2x = -x - \dfrac{\pi}{3} + 2k\pi$, soit $x = -\dfrac{\pi}{9} + \dfrac{2k\pi}{3}$. Sur l'intervalle, on obtient $-\dfrac{7\pi}{9}$, $-\dfrac{\pi}{9}$ et $\dfrac{5\pi}{9}$.

Les solutions sont $-\dfrac{7\pi}{9}$, $-\dfrac{\pi}{9}$, $\dfrac{\pi}{3}$ et $\dfrac{5\pi}{9}$.`
    },
    {
      id: 'L1-CAL-ds-08', title: 'Quatre moyennes', difficulty: 3, points: 8,
      statement: r`Pour $a > 0$ et $b > 0$, on définit quatre moyennes :
$$\begin{aligned} H &= \frac{2ab}{a + b}, & G &= \sqrt{ab}, \\ A &= \frac{a + b}{2}, & Q &= \sqrt{\frac{a^2 + b^2}{2}}. \end{aligned}$$

1. Calculer ces quatre nombres pour $a = 1$ et $b = 7$. Donner des valeurs approchées à $10^{-2}$ près et les ranger.
2. Démontrer que $G \le A$.
3. Vérifier que $H \times A = G^2$. En déduire que $H \le G$.
4. Démontrer que $A \le Q$.
5. À quelle condition a-t-on $H = G = A = Q$ ?
6. Applications.
   a) Une cycliste fait un trajet aller à $20$ km/h et revient par le même chemin à $30$ km/h. Quelle est sa vitesse moyenne ? De quelle moyenne s'agit-il ?
   b) Un rectangle a pour périmètre $20$ cm. Quelle est la plus petite longueur possible de sa diagonale ?`,
      calculator: true,
      solution: r`**1.** $H = \dfrac{14}{8} = 1{,}75$ ; $G = \sqrt{7} \approx 2{,}65$ ; $A = 4$ ; $Q = \sqrt{25} = 5$. On observe $H < G < A < Q$.

**2.** On étudie la différence :
$$\begin{aligned} A - G &= \frac{a - 2\sqrt{ab} + b}{2} \\ &= \frac{(\sqrt{a} - \sqrt{b})^2}{2} \ge 0. \end{aligned}$$

**3.** $H \times A = \dfrac{2ab}{a + b} \times \dfrac{a + b}{2} = ab = G^2$. Donc $H = G \times \dfrac{G}{A}$. D'après la question 2, $\dfrac{G}{A} \le 1$. Comme $G > 0$, on obtient $H \le G$.

**4.** $A$ et $Q$ sont positifs, donc il suffit de comparer leurs carrés :
$$\begin{aligned} Q^2 - A^2 &= \frac{2a^2 + 2b^2 - (a + b)^2}{4} \\ &= \frac{(a - b)^2}{4} \ge 0. \end{aligned}$$

**5.** Si $a = b$, les quatre moyennes valent $a$. Réciproquement, si elles sont égales, alors $A = Q$, donc $(a - b)^2 = 0$ et $a = b$. La condition est $a = b$.

**6. a)** On note $d$ la longueur du trajet, en km. La durée totale est $\dfrac{d}{20} + \dfrac{d}{30} = \dfrac{d}{12}$ heures, pour une distance $2d$. La vitesse moyenne est $\dfrac{2d}{d/12} = 24$ km/h. C'est la moyenne $H$ : $\dfrac{2 \times 20 \times 30}{50} = 24$. Elle est inférieure à $25$ km/h.

**b)** On note $a$ et $b$ les côtés, en cm : $a + b = 10$, donc $A = 5$. La diagonale est $\sqrt{a^2 + b^2} = \sqrt{2}\,Q \ge \sqrt{2}\,A = 5\sqrt{2}$. Il y a égalité pour $a = b = 5$. La plus petite diagonale mesure $5\sqrt{2}$ cm, soit environ $7{,}07$ cm : c'est celle du carré.`
    },
    {
      id: 'L1-CAL-ds-09', title: 'Une somme de cosinus', difficulty: 3, points: 8,
      statement: r`Pour $n \ge 1$ et $x$ réel, on pose $C_n(x) = \displaystyle\sum_{k=1}^{n} \cos(kx)$.

1. Combien vaut $C_n(x)$ si $x$ est un multiple de $2\pi$ ?

Dans la suite, $x$ n'est pas un multiple de $2\pi$.

2. Montrer que, pour tout $k$ :
$$\begin{aligned} &2\sin\left(\frac{x}{2}\right)\cos(kx) \\ &= \sin\left(kx + \frac{x}{2}\right) - \sin\left(kx - \frac{x}{2}\right). \end{aligned}$$
3. En déduire que
$$C_n(x) = \frac{\sin\left(nx + \frac{x}{2}\right)}{2\sin\left(\frac{x}{2}\right)} - \frac{1}{2}.$$
4. En prenant $n = 2$ et $x = \dfrac{2\pi}{5}$, montrer que $\cos\left(\dfrac{2\pi}{5}\right) + \cos\left(\dfrac{4\pi}{5}\right) = -\dfrac{1}{2}$.
5. En déduire que $c = \cos\left(\dfrac{2\pi}{5}\right)$ est solution d'une équation du second degré, puis donner sa valeur exacte.`,
      solution: r`**1.** Si $x = 2m\pi$ avec $m$ entier, tous les cosinus valent $1$. Donc $C_n(x) = n$.

**2.** On note $u = kx$ et $v = \dfrac{x}{2}$, puis on développe avec les formules d'addition :
$$\begin{aligned} \sin(u + v) &= \sin u\cos v + \cos u\sin v, \\ \sin(u - v) &= \sin u\cos v - \cos u\sin v. \end{aligned}$$
On soustrait : les premiers termes s'annulent et il reste $2\cos u\sin v$, soit $2\sin\left(\dfrac{x}{2}\right)\cos(kx)$.

**3.** On pose $a_k = \sin\left(kx - \dfrac{x}{2}\right)$. Alors $a_{k+1} = \sin\left(kx + \dfrac{x}{2}\right)$. En additionnant l'égalité de la question 2 pour $k$ de $1$ à $n$, on obtient une somme télescopique :
$$\begin{aligned} &2\sin\left(\frac{x}{2}\right) C_n(x) = a_{n+1} - a_1 \\ &= \sin\left(nx + \frac{x}{2}\right) - \sin\left(\frac{x}{2}\right). \end{aligned}$$
Comme $x$ n'est pas un multiple de $2\pi$, $\dfrac{x}{2}$ n'est pas un multiple de $\pi$ et $\sin\left(\dfrac{x}{2}\right) \neq 0$. On peut diviser, ce qui donne la formule.

**4.** Pour $n = 2$ et $x = \dfrac{2\pi}{5}$ : $nx + \dfrac{x}{2} = \dfrac{4\pi}{5} + \dfrac{\pi}{5} = \pi$. Or $\sin\pi = 0$, donc $C_2(x) = -\dfrac{1}{2}$. C'est l'égalité demandée.

**5.** Avec la duplication, $\cos\left(\dfrac{4\pi}{5}\right) = 2c^2 - 1$. La question 4 donne $c + 2c^2 - 1 = -\dfrac{1}{2}$, soit
$$4c^2 + 2c - 1 = 0.$$
Le discriminant vaut $4 + 16 = 20$. Les racines sont $\dfrac{-1 + \sqrt{5}}{4}$ et $\dfrac{-1 - \sqrt{5}}{4}$. L'angle $\dfrac{2\pi}{5}$ est dans $\left]0 ; \dfrac{\pi}{2}\right[$, donc $c > 0$ : on trouve $c = \dfrac{\sqrt{5} - 1}{4}$.`
    },
    {
      id: 'L1-CAL-ds-10', title: 'La somme des inverses', difficulty: 4, points: 10,
      statement: r`Pour $n \ge 1$, on pose $H_n = \displaystyle\sum_{k=1}^{n} \frac{1}{k}$. On ne connaît pas de formule simple pour $H_n$. On va l'encadrer.

1. En étudiant une fonction, démontrer que $\ln(1 + t) \le t$ pour tout $t > -1$.
2. En déduire que, pour tout entier $k \ge 1$ :
$$\frac{1}{k + 1} \le \ln(k + 1) - \ln k \le \frac{1}{k}.$$
*(Pour la minoration, on pourra prendre $t = -\dfrac{1}{k + 1}$.)*
3. Démontrer que, pour tout $n \ge 1$, $\ln(n + 1) \le H_n \le 1 + \ln n$.
4. Quelle est la limite de $H_n$ ? Et celle de $\dfrac{H_n}{\ln n}$ ?
5. On suppose que $H_n > 10$. Montrer que $n \ge 8\,104$. On donne $e^9 \approx 8\,103{,}08$.
6. On pose $D_n = H_{2n} - H_n$.
   a) Écrire $D_n$ avec un seul symbole $\Sigma$.
   b) Démontrer que $\ln\left(\dfrac{2n + 1}{n + 1}\right) \le D_n \le \ln 2$. En déduire la limite de $D_n$.`,
      solution: r`**1.** On pose $f(t) = t - \ln(1 + t)$ sur $]-1 ; +\infty[$. Alors $f'(t) = 1 - \dfrac{1}{1 + t} = \dfrac{t}{1 + t}$, qui a le signe de $t$. La fonction $f$ décroît sur $]-1 ; 0]$ et croît sur $[0 ; +\infty[$. Son minimum est $f(0) = 0$, donc $f(t) \ge 0$.

**2.** **Majoration.** Avec $t = \dfrac{1}{k}$ : $\ln(k + 1) - \ln k = \ln\left(1 + \dfrac{1}{k}\right) \le \dfrac{1}{k}$.

**Minoration.** Avec $t = -\dfrac{1}{k + 1}$, qui est bien supérieur à $-1$ : $1 + t = \dfrac{k}{k + 1}$, donc $\ln k - \ln(k + 1) \le -\dfrac{1}{k + 1}$. On multiplie par $-1$, ce qui renverse le sens : $\ln(k + 1) - \ln k \ge \dfrac{1}{k + 1}$.

**3.** On additionne la majoration de la question 2 pour $k$ de $1$ à $n$. La somme des logarithmes est télescopique :
$$\ln(n + 1) - \ln 1 \le \sum_{k=1}^{n} \frac{1}{k}.$$
Donc $\ln(n + 1) \le H_n$.
Pour $n \ge 2$, on additionne la minoration pour $k$ de $1$ à $n - 1$ :
$$\sum_{k=1}^{n-1} \frac{1}{k + 1} \le \ln n.$$
Avec $j = k + 1$, le membre de gauche est $\displaystyle\sum_{j=2}^{n} \frac{1}{j} = H_n - 1$. Donc $H_n \le 1 + \ln n$. Pour $n = 1$, les deux membres valent $1$.

**4.** Comme $\ln(n + 1)$ tend vers $+\infty$, $H_n$ tend aussi vers $+\infty$. Pour $n \ge 2$, on divise l'encadrement par $\ln n > 0$ :
$$\frac{\ln(n + 1)}{\ln n} \le \frac{H_n}{\ln n} \le \frac{1}{\ln n} + 1.$$
Le membre de droite tend vers $1$. À gauche, $\ln(n + 1) \ge \ln n$, donc le quotient est au moins égal à $1$. D'après le théorème des gendarmes, $\dfrac{H_n}{\ln n}$ tend vers $1$.

**5.** Si $H_n > 10$, alors $1 + \ln n \ge H_n > 10$. Donc $\ln n > 9$ et $n > e^9 \approx 8\,103{,}08$. Comme $n$ est entier, $n \ge 8\,104$. Cette somme croît donc très lentement.

**6. a)** Les $n$ premiers termes s'annulent : $D_n = \displaystyle\sum_{k=n+1}^{2n} \frac{1}{k}$.

**b)** **Minoration.** Pour chaque $k$, $\dfrac{1}{k} \ge \ln(k + 1) - \ln k$. On additionne de $n + 1$ à $2n$ : $D_n \ge \ln(2n + 1) - \ln(n + 1)$.

**Majoration.** Au rang $k - 1$, la question 2 donne $\dfrac{1}{k} \le \ln k - \ln(k - 1)$ pour $k \ge 2$. On additionne de $n + 1$ à $2n$ : $D_n \le \ln(2n) - \ln n = \ln 2$.

**Limite.** $\dfrac{2n + 1}{n + 1} = 2 - \dfrac{1}{n + 1}$ tend vers $2$, donc le membre de gauche tend vers $\ln 2$. D'après le théorème des gendarmes, $D_n$ tend vers $\ln 2$.`
    },
    {
      id: 'L1-CAL-ds-11', title: 'Cauchy-Schwarz et ses conséquences', difficulty: 4, points: 10,
      statement: r`Soient $n \ge 1$ et $a_1, \dots, a_n, b_1, \dots, b_n$ des réels.

1. On suppose que les $a_k$ ne sont pas tous nuls. En étudiant le trinôme $P(t) = \displaystyle\sum_{k=1}^{n} (a_k t + b_k)^2$, démontrer l'inégalité de Cauchy-Schwarz :
$$\left(\sum_{k=1}^{n} a_k b_k\right)^2 \le \left(\sum_{k=1}^{n} a_k^2\right)\left(\sum_{k=1}^{n} b_k^2\right).$$
Que se passe-t-il si tous les $a_k$ sont nuls ?
2. En déduire que, pour tous réels $x_1, \dots, x_n$, $\displaystyle\left(\sum_{k=1}^{n} x_k\right)^2 \le n\sum_{k=1}^{n} x_k^2$.
3. Démontrer que $\displaystyle\sum_{k=1}^{n} \sqrt{k} \le n\sqrt{\frac{n + 1}{2}}$.
4. On suppose que $x_k > 0$ pour tout $k$. Démontrer que
$$\left(\sum_{k=1}^{n} x_k\right)\left(\sum_{k=1}^{n} \frac{1}{x_k}\right) \ge n^2.$$
5. Soient $a, b, c > 0$ tels que $a + b + c = 1$. Quelle est la plus petite valeur de $\dfrac{1}{a} + \dfrac{1}{b} + \dfrac{1}{c}$ ?
6. Soient $a, b, c > 0$ quelconques. En appliquant la question 4 aux nombres $b + c$, $c + a$ et $a + b$, démontrer que
$$\frac{a}{b + c} + \frac{b}{c + a} + \frac{c}{a + b} \ge \frac{3}{2}.$$`,
      solution: r`**1.** On note $A = \displaystyle\sum_{k=1}^{n} a_k^2$, $B = \displaystyle\sum_{k=1}^{n} a_k b_k$ et $C = \displaystyle\sum_{k=1}^{n} b_k^2$. En développant chaque carré, puis par linéarité :
$$P(t) = At^2 + 2Bt + C.$$
Les $a_k$ ne sont pas tous nuls, donc $A > 0$ : $P$ est un trinôme du second degré. C'est une somme de carrés, donc $P(t) \ge 0$ pour tout $t$. Il n'a pas deux racines distinctes, sinon il serait strictement négatif entre elles. Son discriminant est donc négatif ou nul : $4B^2 - 4AC \le 0$, soit $B^2 \le AC$.

Si tous les $a_k$ sont nuls, les deux membres valent $0$ : l'inégalité reste vraie.

**2.** On prend $a_k = 1$ et $b_k = x_k$ pour tout $k$. Alors $\displaystyle\sum_{k=1}^{n} a_k^2 = n$, et on obtient l'inégalité demandée.

**3.** On applique la question 2 avec $x_k = \sqrt{k}$ :
$$\left(\sum_{k=1}^{n} \sqrt{k}\right)^2 \le n\sum_{k=1}^{n} k = n \times \frac{n(n + 1)}{2}.$$
Tout est positif : on prend la racine carrée, ce qui donne $\displaystyle\sum_{k=1}^{n} \sqrt{k} \le n\sqrt{\frac{n + 1}{2}}$.

**4.** On prend $a_k = \sqrt{x_k}$ et $b_k = \dfrac{1}{\sqrt{x_k}}$ dans la question 1. Alors $a_k b_k = 1$, donc la somme des produits vaut $n$. On obtient bien
$$n^2 \le \left(\sum_{k=1}^{n} x_k\right)\left(\sum_{k=1}^{n} \frac{1}{x_k}\right).$$

**5.** Avec $n = 3$, la question 4 donne $1 \times \left(\dfrac{1}{a} + \dfrac{1}{b} + \dfrac{1}{c}\right) \ge 9$. Pour $a = b = c = \dfrac{1}{3}$, la somme vaut $3 + 3 + 3 = 9$. La plus petite valeur est donc $9$, et elle est atteinte.

**6.** On note $s = a + b + c$ et $T$ le membre de gauche. On ajoute $1$ à chaque fraction : $\dfrac{a}{b + c} + 1 = \dfrac{s}{b + c}$, et de même pour les autres. Donc
$$T + 3 = s\left(\frac{1}{b + c} + \frac{1}{c + a} + \frac{1}{a + b}\right).$$
Or $(b + c) + (c + a) + (a + b) = 2s$. La question 4 donne
$$2s\left(\frac{1}{b + c} + \frac{1}{c + a} + \frac{1}{a + b}\right) \ge 9.$$
Donc $T + 3 \ge \dfrac{9}{2}$, soit $T \ge \dfrac{3}{2}$.`
    },
    {
      id: 'L1-CAL-ds-12', title: 'Des puissances presque entières', difficulty: 4, points: 10,
      statement: r`Pour $n \in \mathbb{N}$, on pose $u_n = (2 + \sqrt{3})^n$, $v_n = (2 - \sqrt{3})^n$ et $w_n = u_n + v_n$.

1. Calculer $w_0$, $w_1$ et $w_2$.
2. a) Développer $u_n$ et $v_n$ avec la formule du binôme. Que deviennent les termes d'indice impair dans la somme $w_n$ ?
   b) En déduire que $w_n$ est un entier **pair**.
3. Montrer que $u_n v_n = 1$, puis que $0 < v_n < 1$ pour $n \ge 1$.
4. Pour $n \ge 1$, exprimer $\lfloor u_n \rfloor$ en fonction de $w_n$. En déduire que $\lfloor u_n \rfloor$ est toujours impair.
5. Calculer $w_3$, puis $\lfloor (2 + \sqrt{3})^3 \rfloor$.
6. Montrer que la distance entre $(2 + \sqrt{3})^{10}$ et l'entier $w_{10}$ est inférieure à $10^{-5}$. On admet que $2 - \sqrt{3} < 0{,}27$.
7. Montrer que $w_{n+2} = 4w_{n+1} - w_n$ pour tout $n$. Retrouver ainsi la valeur de $w_3$.`,
      solution: r`**1.** $w_0 = 1 + 1 = 2$ et $w_1 = 4$. Ensuite, $u_2 = 4 + 4\sqrt{3} + 3 = 7 + 4\sqrt{3}$ et $v_2 = 7 - 4\sqrt{3}$, donc $w_2 = 14$.

**2. a)** La formule du binôme donne
$$\begin{aligned} u_n &= \sum_{k=0}^{n} \binom{n}{k} 2^{n-k} (\sqrt{3})^k, \\ v_n &= \sum_{k=0}^{n} \binom{n}{k} 2^{n-k} (-1)^k (\sqrt{3})^k. \end{aligned}$$
Pour $k$ impair, les deux termes sont opposés : ils s'annulent dans $w_n$.

**b)** Pour $k = 2j$, les deux termes sont égaux et $(\sqrt{3})^{2j} = 3^j$. Il reste
$$w_n = 2\sum_{0 \le 2j \le n} \binom{n}{2j} 2^{n-2j}\, 3^j.$$
La somme est un entier, donc $w_n$ est un entier pair.

**3.** $u_n v_n = \big((2 + \sqrt{3})(2 - \sqrt{3})\big)^n = (4 - 3)^n = 1$. Pour $n \ge 1$, $u_n > 1$ car $2 + \sqrt{3} > 1$. Donc $v_n = \dfrac{1}{u_n}$ est strictement compris entre $0$ et $1$.

**4.** On a $u_n = w_n - v_n$ avec $0 < v_n < 1$, donc $w_n - 1 < u_n < w_n$. Comme $w_n - 1$ est un entier, $\lfloor u_n \rfloor = w_n - 1$. Or $w_n$ est pair, donc $\lfloor u_n \rfloor$ est impair.

**5.** Avec la formule de la question 2 pour $n = 3$, les indices sont $j = 0$ et $j = 1$ :
$$w_3 = 2(2^3 + 3 \times 2 \times 3) = 2 \times 26 = 52.$$
Donc $\lfloor (2 + \sqrt{3})^3 \rfloor = 51$.

**6.** La distance cherchée est $w_{10} - u_{10} = v_{10} = (2 - \sqrt{3})^{10} < 0{,}27^{10}$. Or $0{,}27^2 = 0{,}072\,9 < 0{,}08$, donc
$$0{,}27^{10} < 0{,}08^5 = 3{,}276\,8 \times 10^{-6} < 10^{-5}.$$

**7.** Les nombres $2 + \sqrt{3}$ et $2 - \sqrt{3}$ ont pour somme $4$ et pour produit $1$ : ce sont les racines de $x^2 - 4x + 1$. Si $x$ est l'un d'eux, $x^2 = 4x - 1$. En multipliant par $x^n$ : $x^{n+2} = 4x^{n+1} - x^n$. On écrit cette égalité pour les deux nombres et on additionne : $w_{n+2} = 4w_{n+1} - w_n$.

On retrouve $w_2 = 4 \times 4 - 2 = 14$ et $w_3 = 4 \times 14 - 4 = 52$.`
    }
  ];
})();
