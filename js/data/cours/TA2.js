/**
 * Cours TA2 : limites de suites et théorèmes de convergence. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, rect, L, T, point } = window.MathsGenerators.atelierFigures;
  const range = (n) => [...Array(n).keys()];

  /** Axes d'un nuage de points (n ; u_n) : n de 0 à nMax, valeurs de bas à haut ; rend les échelles et le dessin des axes */
  const axes = (nMax, pasN, bas, haut, H) => {
    const X = (n) => Math.round((34 + (n * 268) / nMax) * 10) / 10, Y = (v) => Math.round((H - ((v - bas) * H) / (haut - bas) + 12) * 10) / 10;
    const dessin = L(34, Y(0), 312, Y(0), { c: C.gris, w: 1.5 }) + L(34, Y(bas), 34, Y(haut), { c: C.gris, w: 1.5 }) + T(322, Y(0) + 5, 'n', { c: C.gris })
      + range(Math.floor(nMax / pasN)).map((i) => (i + 1) * pasN).map((n) => L(X(n), Y(0) - 3, X(n), Y(0) + 3, { c: C.gris, w: 1.5 }) + T(X(n), Y(0) + 18, String(n), { c: C.gris, t: 13 })).join('');
    return { X, Y, dessin };
  };
  const niveau = (Y, v, s, o) => L(34, Y(v), 308, Y(v), o) + T(28, Y(v) + 5, s, { a: 'end', c: o.c, t: 14 });

  // u_n = 3 + 2(-1)^n / n et l'intervalle ]2,5 ; 3,5[
  const BANDE = (() => {
    const { X, Y, dessin } = axes(12, 2, 0, 4.4, 190), u = (n) => 3 + (2 * (n % 2 ? -1 : 1)) / n;
    return fig('Nuage de points de la suite u_n = 3 + 2(−1)^n/n, pour n de 1 à 12. Une bande horizontale est coloriée entre les hauteurs 2,5 et 3,5, autour de la limite 3, en pointillés. Les points vont alternativement au-dessous et au-dessus de 3, de plus en plus près. Les quatre premiers sont hors de la bande : 1 ; 4 ; environ 2,33 ; et 3,5, sur le bord. À partir du rang 5, tous les points sont dedans.',
      rect(34, Y(3.5), 274, Y(2.5) - Y(3.5), { fond: C.vert, f: 0.16, c: 'none' }) + dessin
      + niveau(Y, 3.5, '3,5', { c: C.vert, w: 1.5 }) + niveau(Y, 3, '3', { c: C.encre, w: 1.5, d: '6 4' }) + niveau(Y, 2.5, '2,5', { c: C.vert, w: 1.5 })
      + range(12).map((i) => i + 1).map((n) => point([X(n), Y(u(n))], n < 5 ? C.rouge : C.bleu)).join(''));
  })();

  // Gendarmes : 2 - 3/n et 2 + 3/n autour de 2 + 3cos(n)/n
  const GENDARMES = (() => {
    const { X, Y, dessin } = axes(20, 5, -1, 5, 210), N = range(20).map((i) => i + 1);
    const bord = (s) => N.slice(1).map((n) => L(X(n - 1), Y(2 + (3 * s) / (n - 1)), X(n), Y(2 + (3 * s) / n), { c: C.orange, w: 2 })).join('');
    return fig('Trois suites pour n de 1 à 20. En haut, les valeurs 2 + 3/n descendent de 5 vers 2. En bas, les valeurs 2 − 3/n montent de −1 vers 2. Entre les deux, les points de la suite u_n oscillent autour de 2 : ils sont de plus en plus serrés autour de la droite en pointillés, à la hauteur 2.',
      dessin + niveau(Y, 2, '2', { c: C.encre, w: 1.5, d: '6 4' }) + bord(1) + bord(-1)
      + N.map((n) => point([X(n), Y(2 + (3 * Math.cos(n)) / n)], C.bleu)).join('')
      + T(X(4.2), Y(3.4), '2 + 3/n', { c: C.orange, a: 'start' }) + T(X(5), Y(0.45), '2 − 3/n', { c: C.orange, a: 'start' }));
  })();

  // Suite croissante majorée par 5, de limite 4
  const MONOTONE = (() => {
    const { X, Y, dessin } = axes(12, 2, 0, 5.4, 180);
    return fig('Nuage de points d\'une suite croissante, pour n de 0 à 12. Les valeurs partent de 1 et montent de moins en moins vite. Deux droites horizontales sont tracées : l\'une à la hauteur 5, le majorant, que les points n\'approchent pas ; l\'autre en pointillés à la hauteur 4, la limite, dont les points se rapprochent par le dessous.',
      dessin + niveau(Y, 5, '5', { c: C.orange, w: 2 }) + niveau(Y, 4, '4', { c: C.encre, w: 1.5, d: '6 4' })
      + range(13).map((n) => point([X(n), Y(4 - 3 * Math.pow(0.7, n))], C.bleu)).join('')
      + T(X(2.2), Y(5) + 17, 'un majorant', { c: C.orange, a: 'start' }) + T(X(12), Y(4) + 32, 'la limite', { a: 'end' }));
  })();

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['TA2'] || {};
  window.MATHS_COURSES['TA2'] = {
    title: 'TA2 : Limites de suites et théorèmes de convergence',
    domain: 'Analyse et Suites',
    intro: r`Un patient prend le même comprimé toutes les huit heures. Son corps élimine une partie du produit entre deux prises. La quantité présente dans le sang augmente-t-elle sans fin, ou se stabilise-t-elle ?

**La question du chapitre :** que deviennent les termes d'une suite quand $n$ est très grand, et comment le **prouver** ? Une calculatrice donne une idée, jamais une preuve.`,
    prerequis: [
      { id: 'TA1', pour: 'raisonner par récurrence ; inégalité de Bernoulli' },
      { id: '1A6', pour: 'suites géométriques : terme général et somme des termes' },
      { id: '1A3', pour: 'sens de variation d\'une fonction' }
    ],
    objectives: [
      'Traduire une limite finie ou infinie avec des intervalles.',
      'Calculer une limite par opérations, et lever une forme indéterminée.',
      'Utiliser une comparaison ou le théorème des gendarmes.',
      'Connaître le comportement de $(q^n)$ selon la valeur de $q$.',
      'Prouver une convergence avec le théorème de convergence monotone.',
      'Trouver la limite d\'une suite $u_{n+1} = f(u_n)$ dont on sait qu\'elle converge.',
      'Rédiger les trois démonstrations du programme.'
    ],
    keyPoints: [
      {
        title: '1. Quand une suite converge-t-elle ?',
        content: r`:::idee
Dire que $u_n$ tend vers $3$, c'est dire que $u_n$ est aussi proche de $3$ qu'on le veut, **pourvu que $n$ soit assez grand**.
:::

:::definition Limite finie
La suite $(u_n)$ **converge** vers le réel $\ell$ si tout intervalle ouvert contenant $\ell$ contient **tous** les termes de la suite à partir d'un certain rang. On note $\lim\limits_{n \to +\infty} u_n = \ell$, ou $u_n \to \ell$.
:::

:::exemple
Pour $n \ge 1$, $u_n = 3 + \dfrac{2(-1)^n}{n}$. L'écart entre $u_n$ et $3$ est $\dfrac{2}{n}$.
Pour l'intervalle $]2{,}5 ; 3{,}5[$, il faut $\dfrac{2}{n} < 0{,}5$, soit $n > 4$ : tous les termes y sont à partir du rang $5$.
:::

` + BANDE + r`

Pour un intervalle plus étroit, le rang est plus grand, mais il existe toujours : $201$ pour $]2{,}99 ; 3{,}01[$. Donc $\lim u_n = 3$.

:::propriete
Si une suite a une limite, cette limite est **unique**. Une suite qui ne converge pas est dite **divergente**.
:::

:::question Le terme $u_2 = 4$ est loin de $3$. Est-ce gênant ?
Non. Une limite ne dépend pas des premiers termes : seul compte ce qui se passe à partir d'un certain rang.
:::`
      },
      {
        title: '2. Tendre vers l\'infini, ou n\'avoir aucune limite',
        content: r`:::definition Limite infinie
• $(u_n)$ **tend vers $+\infty$** si tout intervalle $]A ; +\infty[$ contient tous les termes à partir d'un certain rang.
• $(u_n)$ **tend vers $-\infty$** si tout intervalle $]-\infty ; A[$ contient tous les termes à partir d'un certain rang.
:::

Une suite divergente tend donc vers $+\infty$, vers $-\infty$, ou **n'a pas de limite**, comme $u_n = (-1)^n$, qui vaut tour à tour $1$ et $-1$.

:::definition Suite majorée, minorée, bornée
$(u_n)$ est **majorée** s'il existe un réel $M$ tel que $u_n \le M$ pour tout $n$. Elle est **minorée** s'il existe un réel $m$ tel que $u_n \ge m$ pour tout $n$. Elle est **bornée** si elle est majorée et minorée.
:::

:::propriete Suite croissante non majorée
Une suite croissante non majorée tend vers $+\infty$. Une suite décroissante non minorée tend vers $-\infty$.
:::

:::demonstration Cas croissant
1. Soit $A$ un réel quelconque. La suite n'est pas majorée, donc $A$ n'est pas un majorant : il existe un rang $N$ tel que $u_N > A$.
2. La suite est croissante, donc pour tout $n \ge N$, $u_n \ge u_N > A$.
3. L'intervalle $]A ; +\infty[$ contient tous les termes à partir du rang $N$. C'est vrai pour tout réel $A$, donc $\lim u_n = +\infty$.
:::

:::question Une suite croissante tend-elle toujours vers $+\infty$ ?
Non. $u_n = 1 - \dfrac{1}{n}$ (pour $n \ge 1$) est croissante, mais elle est majorée par $1$ et converge vers $1$.
:::`
      },
      {
        title: '3. Calculer avec les limites',
        content: r`:::propriete Limites à connaître
Pour tout entier $k \ge 1$, $n^k$ et $\sqrt{n}$ tendent vers $+\infty$ ; $\dfrac{1}{n^k}$ et $\dfrac{1}{\sqrt{n}}$ tendent vers $0$.
:::

Dans ces tableaux (règles admises), $\ell$ et $\ell'$ sont des réels, et $\infty$ désigne $+\infty$ ou $-\infty$. Le signe d'un produit ou d'un quotient suit la règle des signes. « F.I. » signifie **forme indéterminée**.

**Somme**

| $\lim u_n$ | $\ell$ | $\ell$ | $\ell$ | $+\infty$ | $-\infty$ | $+\infty$ |
|---|---|---|---|---|---|---|
| $\lim v_n$ | $\ell'$ | $+\infty$ | $-\infty$ | $+\infty$ | $-\infty$ | $-\infty$ |
| $\lim (u_n + v_n)$ | $\ell + \ell'$ | $+\infty$ | $-\infty$ | $+\infty$ | $-\infty$ | F.I. |

**Produit**

| $\lim u_n$ | $\ell$ | $\ell \neq 0$ | $\infty$ | $0$ |
|---|---|---|---|---|
| $\lim v_n$ | $\ell'$ | $\infty$ | $\infty$ | $\infty$ |
| $\lim (u_n v_n)$ | $\ell \ell'$ | $\infty$ | $\infty$ | F.I. |

**Quotient**

| $\lim u_n$ | $\ell$ | $\ell$ | $\ell \neq 0$ ou $\infty$ | $\infty$ | $0$ | $\infty$ |
|---|---|---|---|---|---|---|
| $\lim v_n$ | $\ell' \neq 0$ | $\infty$ | $0$, avec $v_n$ de signe constant | $\ell' \neq 0$ | $0$ | $\infty$ |
| $\lim \dfrac{u_n}{v_n}$ | $\dfrac{\ell}{\ell'}$ | $0$ | $\infty$ | $\infty$ | F.I. | F.I. |

:::exemple
• $n^2 + \dfrac{3}{n} \to +\infty$ : somme de $+\infty$ et $0$.
• $(2 - n)\sqrt{n} \to -\infty$ : produit de $-\infty$ et $+\infty$.
• $\dfrac{5}{1 + n^2} \to 0$ : quotient de $5$ par $+\infty$.
:::

:::attention « Indéterminée » ne veut pas dire « sans limite »
Trois différences de la forme $\infty - \infty$, trois résultats :
• $(n + 5) - n = 5 \to 5$ ;
• $n^2 - n = n(n - 1) \to +\infty$ ;
• $n - n^2 = n(1 - n) \to -\infty$.
Il faut transformer l'écriture avant de conclure.
:::

:::methode Lever une forme indéterminée
• **Polynôme ou quotient de polynômes** : on factorise par la plus grande puissance de $n$. La limite est celle du terme de plus haut degré, ou du quotient de ces termes.
• **Quotient de puissances $a^n$** : on factorise par la plus grande (partie 5).
• **Différence avec une racine** : on multiplie et on divise par la quantité conjuguée.
:::

:::exemple Quantité conjuguée
Pour $n \ge 1$ :
$$\begin{aligned} \sqrt{n^2 + 10n} - n &= \frac{(n^2 + 10n) - n^2}{\sqrt{n^2 + 10n} + n} \\ &= \frac{10}{\sqrt{1 + \frac{10}{n}} + 1} \end{aligned}$$
On simplifie par $n$. Le dénominateur tend vers $2$, donc la limite est $5$.
:::`
      },
      {
        title: '4. Comparer et encadrer',
        content: r`:::theoreme Comparaison
Si $u_n \le v_n$ à partir d'un certain rang :
• quand $u_n \to +\infty$, alors $v_n \to +\infty$ ;
• quand $v_n \to -\infty$, alors $u_n \to -\infty$.
:::

:::demonstration Cas de $+\infty$
1. On suppose que $u_n \le v_n$ à partir du rang $n_0$, et que $u_n \to +\infty$. Soit $A$ un réel.
2. L'intervalle $]A ; +\infty[$ contient tous les termes $u_n$ à partir d'un certain rang $n_1$.
3. Dès que $n$ est supérieur ou égal à $n_0$ et à $n_1$, on a $v_n \ge u_n > A$.
4. C'est vrai pour tout réel $A$, donc $\lim v_n = +\infty$.
:::

:::theoreme Gendarmes
Si $v_n \le u_n \le w_n$ à partir d'un certain rang, et si $(v_n)$ et $(w_n)$ convergent vers **la même** limite $\ell$, alors $(u_n)$ converge vers $\ell$.
:::

:::exemple
Pour $n \ge 1$, $u_n = 2 + \dfrac{3\cos(n)}{n}$. Comme $-1 \le \cos(n) \le 1$ :
$$2 - \frac{3}{n} \le u_n \le 2 + \frac{3}{n}$$
Les deux suites qui encadrent tendent vers $2$, donc $\lim u_n = 2$.
:::

` + GENDARMES + r`

Les points de $(u_n)$ restent entre les deux lignes : ils vont vers $2$.

:::propriete Limites et inégalités
Si $u_n \le v_n$ à partir d'un certain rang, et si $u_n \to \ell$ et $v_n \to \ell'$, alors $\ell \le \ell'$. En particulier, si $u_n \le M$ pour tout $n$, alors $\ell \le M$.
:::

:::question Si $u_n \ge n - 1$ pour tout $n$, que dire de $\lim u_n$ ? Et si $u_n \le n$ ?
Dans le premier cas, $u_n \to +\infty$ par comparaison. Dans le second, on ne peut rien dire : être **au-dessous** d'une suite qui tend vers $+\infty$ n'impose rien.
:::`
      },
      {
        title: '5. Limite de la suite $(q^n)$',
        content: r`:::propriete
| $q$ | $q \le -1$ | $-1 < q < 1$ | $q = 1$ | $q > 1$ |
|---|---|---|---|---|
| $\lim q^n$ | pas de limite | $0$ | $1$ | $+\infty$ |
:::

:::demonstration Les trois cas
1. **Si $q > 1$** : on pose $a = q - 1 > 0$. L'inégalité de Bernoulli (chapitre TA1) donne $q^n = (1 + a)^n \ge 1 + na$. Or $1 + na \to +\infty$, donc $q^n \to +\infty$ par comparaison.
2. **Si $0 < |q| < 1$** : $\dfrac{1}{|q|} > 1$, donc $\left(\dfrac{1}{|q|}\right)^n \to +\infty$, et son inverse $|q|^n$ tend vers $0$. Comme $-|q|^n \le q^n \le |q|^n$, les gendarmes donnent $q^n \to 0$. (Si $q = 0$, les termes sont nuls dès le rang $1$.)
3. **Si $q \le -1$** : les termes de rang pair sont supérieurs ou égaux à $1$, ceux de rang impair inférieurs ou égaux à $-1$. Aucune limite, finie ou infinie, n'est possible.
:::

:::exemple Factoriser par la plus grande puissance
$$\frac{4 \times 5^n - 3}{5^n + 2^n} = \frac{4 - \frac{3}{5^n}}{1 + \left(\frac{2}{5}\right)^n} \to 4$$
Car $5^n \to +\infty$ et $\left(\dfrac{2}{5}\right)^n \to 0$.
:::

:::question Quelle est la limite de $(-2)^n$ ?
Il n'y en a pas. Les termes $1$, $-2$, $4$, $-8$… sont de plus en plus éloignés de zéro, mais ils changent de signe à chaque rang.
:::`
      },
      {
        title: '6. Prouver qu\'une suite converge sans connaître sa limite',
        content: r`:::theoreme Convergence monotone (admis)
• Toute suite **croissante et majorée** converge.
• Toute suite **décroissante et minorée** converge.
:::

` + MONOTONE + r`

:::exemple
Cette suite est croissante et majorée par $5$, donc elle converge. Sa limite n'est pas $5$, mais $4$ : le théorème dit que la limite **existe**, pas combien elle vaut. On sait seulement que $\ell \le 5$.
:::

En pratique, les deux hypothèses se démontrent souvent par récurrence (TA1).

:::question Une suite bornée est-elle toujours convergente ?
Non : $(-1)^n$ reste entre $-1$ et $1$, sans limite. Il faut **aussi** que la suite soit croissante ou décroissante.
:::`
      },
      {
        title: '7. Limite d\'une suite $u_{n+1} = f(u_n)$',
        content: r`:::idee
Si $u_n$ se rapproche de $\ell$, alors $u_{n+1}$ aussi. L'égalité $u_{n+1} = f(u_n)$ devient $\ell = f(\ell)$.
:::

:::propriete Point fixe
Si $(u_n)$ **converge** vers $\ell$ et si $f$ est continue en $\ell$, alors $f(\ell) = \ell$. On dit que $\ell$ est un **point fixe** de $f$.
:::

La continuité est étudiée au chapitre TA3. Les fonctions usuelles sont continues là où elles sont définies.

:::attention D'abord la convergence, ensuite l'équation
Pour $u_0 = 1$ et $u_{n+1} = 2u_n$, l'équation $\ell = 2\ell$ donne $\ell = 0$. Pourtant $u_n = 2^n \to +\infty$ : la suite ne converge pas, l'équation ne dit donc rien.
:::`
      },
      {
        title: '8. Approcher une limite ou un nombre par un programme',
        content: r`Ce programme encadre $\sqrt{2}$ entre deux décimaux à $p$ chiffres. Il cherche le plus grand entier $k$ tel que $k^2 \le 2 \times 10^{2p}$ : alors $\dfrac{k}{10^p} \le \sqrt{2} < \dfrac{k + 1}{10^p}$.

:::exemple
` + '```python\ndef encadrement_racine2(p):\n    k = 1\n    while (k+1)**2 <= 2 * 10**(2*p):\n        k = k + 1\n    return k / 10**p, (k+1) / 10**p\n\nprint(encadrement_racine2(3))\n```' + r`
Il affiche $1{,}414$ et $1{,}415$. La même idée sert à approcher $\ln(2)$, ou la limite d'une suite.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Factoriser par le terme prépondérant',
        example: r`Calculer la limite de $u_n = \dfrac{5n^2 - 3n + 2}{2n^2 + 7}$.`,
        steps: [
          r`**Repérer la forme.** Le numérateur et le dénominateur tendent vers $+\infty$ : forme indéterminée.`,
          r`**Factoriser en haut et en bas par $n^2$.** Pour $n \ge 1$ :
$$u_n = \frac{n^2\left(5 - \frac{3}{n} + \frac{2}{n^2}\right)}{n^2\left(2 + \frac{7}{n^2}\right)} = \frac{5 - \frac{3}{n} + \frac{2}{n^2}}{2 + \frac{7}{n^2}}$$`,
          r`**Passer à la limite.** $\dfrac{1}{n}$ et $\dfrac{1}{n^2}$ tendent vers $0$ : le numérateur tend vers $5$, le dénominateur vers $2$.`,
          r`**Conclure.** Par quotient, $\lim u_n = \dfrac{5}{2}$.`
        ]
      },
      {
        title: 'Méthode : Utiliser le théorème des gendarmes avec une fonction bornée',
        example: r`Déterminer la limite de $u_n = \dfrac{4n + 3\cos(n)}{2n + 1}$.`,
        steps: [
          r`**Encadrer le terme qui oscille.** $-1 \le \cos(n) \le 1$, donc $4n - 3 \le 4n + 3\cos(n) \le 4n + 3$.`,
          r`**Diviser par un nombre positif.** $2n + 1 > 0$, donc $\dfrac{4n - 3}{2n + 1} \le u_n \le \dfrac{4n + 3}{2n + 1}$.`,
          r`**Chercher les deux limites.** En factorisant par $n$, on obtient $\dfrac{4 - \frac{3}{n}}{2 + \frac{1}{n}} \to 2$ et $\dfrac{4 + \frac{3}{n}}{2 + \frac{1}{n}} \to 2$.`,
          r`**Conclure.** Les deux limites sont égales : d'après le théorème des gendarmes, $\lim u_n = 2$.`
        ]
      },
      {
        title: 'Méthode : Calculer la limite d\'une suite récurrente convergente',
        example: r`Soit $u_0 = 0$ et $u_{n+1} = \sqrt{6u_n + 7}$. On a démontré par récurrence que $0 \le u_n \le u_{n+1} \le 7$ pour tout $n$. Déterminer $\lim u_n$.`,
        steps: [
          r`**Prouver la convergence.** La suite est croissante et majorée par $7$, donc elle converge vers un réel $\ell$, avec $0 \le \ell \le 7$.`,
          r`**Écrire l'équation du point fixe.** $f(x) = \sqrt{6x + 7}$ est continue sur $[0 ; +\infty[$, donc $\ell = \sqrt{6\ell + 7}$.`,
          r`**Résoudre.** On élève au carré : $\ell^2 - 6\ell - 7 = 0$, soit $(\ell - 7)(\ell + 1) = 0$. Donc $\ell = 7$ ou $\ell = -1$.`,
          r`**Choisir la solution possible.** Comme $\ell \ge 0$, $\lim u_n = 7$.`
        ]
      },
      {
        title: 'Méthode : Étudier une suite $u_{n+1} = au_n + b$ avec une suite géométrique',
        example: r`Chaque année, un club garde $80\,\%$ de ses membres et en accueille $30$ nouveaux : $u_0 = 50$ et $u_{n+1} = 0{,}8u_n + 30$. Combien de membres à long terme ?`,
        steps: [
          r`**Chercher le point fixe.** $\ell = 0{,}8\ell + 30$ donne $0{,}2\ell = 30$, soit $\ell = 150$.`,
          r`**Poser $v_n = u_n - 150$.** Alors $v_{n+1} = 0{,}8u_n + 30 - 150 = 0{,}8(u_n - 150) = 0{,}8v_n$ : la suite $(v_n)$ est géométrique de raison $0{,}8$.`,
          r`**Revenir à $u_n$.** $v_0 = 50 - 150 = -100$, donc $u_n = 150 - 100 \times 0{,}8^n$.`,
          r`**Conclure.** $-1 < 0{,}8 < 1$, donc $0{,}8^n \to 0$ et $\lim u_n = 150$ : le club se stabilise vers $150$ membres.`
        ]
      },
      {
        title: 'Méthode : Limite de la somme des termes d\'une suite géométrique',
        example: r`Déterminer la limite de $S_n = 2 + 2 \times 0{,}6 + 2 \times 0{,}6^2 + \dots + 2 \times 0{,}6^n$, noté aussi $\sum\limits_{k=0}^{n} 2 \times 0{,}6^k$.`,
        steps: [
          r`**Utiliser la formule de la somme.** Pour $q \neq 1$, $1 + q + \dots + q^n = \dfrac{1 - q^{n+1}}{1 - q}$. Donc $S_n = 2 \times \dfrac{1 - 0{,}6^{n+1}}{1 - 0{,}6} = 5\left(1 - 0{,}6^{n+1}\right)$.`,
          r`**Chercher la limite de $q^{n+1}$.** $-1 < 0{,}6 < 1$, donc $0{,}6^{n+1} \to 0$.`,
          r`**Conclure.** $\lim S_n = 5$.`,
          r`**Retenir le cas général.** Si $-1 < q < 1$, $1 + q + \dots + q^n \to \dfrac{1}{1 - q}$. Si $q \ge 1$, la somme vaut au moins $n + 1$ : elle tend vers $+\infty$.`
        ]
      },
      {
        title: 'Méthode : Déterminer un seuil avec un algorithme Python',
        example: r`On place $1\,000$ € à $5\,\%$ par an : $u_n = 1\,000 \times 1{,}05^n$. Au bout de combien d'années le capital dépasse-t-il $2\,000$ € ?`,
        steps: [
          r`**Justifier que le seuil sera atteint.** $1{,}05 > 1$, donc $u_n \to +\infty$ : la boucle s'arrêtera. Si $(u_n)$ croissait vers une limite inférieure ou égale au seuil, elle tournerait sans fin.`,
          '**Écrire la boucle.** On continue tant que le seuil n\'est pas dépassé :\n```python\nn = 0\nu = 1000\nwhile u <= 2000:\n    n = n + 1\n    u = u * 1.05\nprint(n)\n```',
          r`**Contrôler les deux rangs voisins.** $u_{14} \approx 1\,979{,}93$ et $u_{15} \approx 2\,078{,}93$.`,
          r`**Conclure.** Le programme affiche $15$ : le capital dépasse $2\,000$ € au bout de $15$ ans.`
        ]
      }
    ],
    traps: [
      r`$\infty - \infty$ ne vaut pas $0$, et $\dfrac{\infty}{\infty}$ ne vaut pas $1$ : ce sont des formes indéterminées, qu'on transforme avant de conclure.`,
      r`Une suite croissante ne tend pas toujours vers $+\infty$ : $1 - \dfrac{1}{n}$ est croissante et converge vers $1$.`,
      r`Une suite bornée ne converge pas toujours : $(-1)^n$ est bornée et n'a pas de limite.`,
      r`À la limite, une inégalité stricte devient **large** : $\dfrac{1}{n} > 0$ pour tout $n \ge 1$, mais $\lim \dfrac{1}{n} = 0$.`,
      r`Résoudre $f(\ell) = \ell$ ne prouve pas la convergence : il faut l'établir **avant**.`
    ],
    recap: [
      r`$u_n \to \ell$ : tout intervalle ouvert contenant $\ell$ contient tous les termes à partir d'un certain rang.`,
      r`**Formes indéterminées** : $\infty - \infty$, $0 \times \infty$, $\dfrac{\infty}{\infty}$, $\dfrac{0}{0}$.`,
      r`**Comparaison** : au-dessus d'une suite qui tend vers $+\infty$, on tend vers $+\infty$.`,
      r`**Gendarmes** : entre deux suites de même limite $\ell$, on tend vers $\ell$.`,
      r`**$q^n$** tend vers $0$ si $-1 < q < 1$, vers $+\infty$ si $q > 1$ ; pas de limite si $q \le -1$.`,
      r`**Croissante et majorée** (ou décroissante et minorée) : elle converge. Croissante non majorée : elle tend vers $+\infty$.`,
      r`Si $u_{n+1} = f(u_n)$ converge vers $\ell$ et si $f$ est continue en $\ell$, alors $f(\ell) = \ell$.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
