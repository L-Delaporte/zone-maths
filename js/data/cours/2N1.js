/**
 * Cours 2N1 : ensembles de nombres, arithmétique et nombres réels. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const INK = 'var(--text-main, #0f172a)', GRIS = 'var(--text-muted, #64748b)', BLEU = 'var(--fig-bleu, #2563eb)', ROUGE = 'var(--fig-rouge, #dc2626)', VERT = 'var(--fig-vert, #047857)', VIOLET = 'var(--fig-violet, #7c3aed)', ORANGE = 'var(--fig-orange, #b45309)';
  const fig = (w, h, label, body) => `<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">${body}</svg>`;
  const T = (x, y, s, c = INK, plus = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-size="15" fill="${c}"${plus}>${s}</text>`;
  const L = (x1, y1, x2, y2, c = INK, w = 2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"/>`;
  const GRAS = ' font-weight="700"';

  // Cinq cadres emboîtés, du plus grand (R) au plus petit (N)
  const CADRES = [['R', '√2     π     −√7', ROUGE], ['Q', '1/3     −22/7     5/6', ORANGE], ['D', '2,5     −0,04     7/4', VERT], ['Z', '−1     −12', VIOLET], ['N', '0     1     35', BLEU]];
  const ENSEMBLES = fig(336, 240, 'Cinq cadres emboîtés. Le plus petit, N, contient 0, 1 et 35. Il est dans le cadre Z, qui contient en plus −1 et −12. Z est dans D, qui contient en plus 2,5, −0,04 et 7/4. D est dans Q, qui contient en plus 1/3, −22/7 et 5/6. Q est dans R, qui contient en plus racine de 2, pi et l\'opposé de racine de 7.',
    CADRES.map(([nom, ex, c], k) => `<rect x="${3 + 12 * k}" y="${3 + 8 * k}" width="${330 - 24 * k}" height="${234 - 48 * k}" rx="12" fill="${c}" fill-opacity="0.08" stroke="${c}" stroke-width="2"/>`
      + T(24 + 12 * k, 225 - 40 * k, nom, c, GRAS) + `<text x="${182}" y="${225 - 40 * k}" text-anchor="middle" font-size="15" fill="${INK}" xml:space="preserve">${ex}</text>`).join(''));

  // La diagonale du carré de côté 1, reportée sur la droite graduée
  const DROITE = fig(340, 158, 'Droite graduée de −0,5 à 2. Un carré de côté 1 est posé sur la droite, entre 0 et 1. Sa diagonale part de 0. Un arc de cercle de centre 0 la rabat sur la droite : elle arrive au point d\'abscisse racine de 2, un peu avant 1,5.',
    `<rect x="70" y="16" width="100" height="100" fill="${BLEU}" fill-opacity="0.1" stroke="${BLEU}" stroke-width="2"/>`
    + L(70, 116, 170, 16, ROUGE, 2.5) + `<path d="M170 16 A141.4 141.4 0 0 1 211.4 116" fill="none" stroke="${ROUGE}" stroke-width="1.8" stroke-dasharray="5 4"/>`
    + L(6, 116, 326, 116) + `<path d="M334 116 l-10 -5 v10 z" fill="${INK}"/>`
    + [[-0.5, '−0,5'], [0, '0'], [1, '1'], [2, '2']].map(([v, s]) => L(70 + 100 * v, 110, 70 + 100 * v, 122) + T(70 + 100 * v, 142, s)).join('')
    + `<circle cx="211.4" cy="116" r="5" fill="${ROUGE}"/>` + T(214, 142, '√2', ROUGE, GRAS) + T(108, 58, '√2', ROUGE, GRAS) + T(56, 71, '1', BLEU, GRAS));

  // E = entiers de 1 à 12, A = multiples de 3, B = diviseurs de 12
  const nombres = (l) => l.map(([n, x, y]) => T(x, y, n)).join('');
  const VENN = fig(336, 178, 'Un cadre E contient les entiers de 1 à 12. Deux ovales se croisent. Dans A seulement : 9. Dans A et B : 3, 6 et 12. Dans B seulement : 1, 2 et 4. En dehors des deux ovales : 5, 7, 8, 10 et 11.',
    `<rect x="3" y="3" width="330" height="172" rx="12" fill="none" stroke="${GRIS}" stroke-width="2"/>`
    + `<ellipse cx="128" cy="82" rx="78" ry="52" fill="${BLEU}" fill-opacity="0.14" stroke="${BLEU}" stroke-width="2"/><ellipse cx="208" cy="82" rx="78" ry="52" fill="${ORANGE}" fill-opacity="0.14" stroke="${ORANGE}" stroke-width="2"/>`
    + T(20, 24, 'E', GRIS, GRAS) + T(62, 40, 'A', BLEU, GRAS) + T(274, 40, 'B', ORANGE, GRAS)
    + nombres([[9, 90, 87], [3, 168, 64], [6, 152, 92], [12, 182, 106], [1, 236, 64], [2, 258, 88], [4, 230, 108], [5, 30, 110], [7, 52, 156], [8, 138, 162], [10, 214, 162], [11, 304, 140]]));

  const py = (lignes) => ['```python', ...lignes, '```'].join('\n');
  const BALAYAGE = py(['def balayage(n):', '    k = 10 ** n', '    while (k + 1) ** 2 <= 2 * 100 ** n:', '        k = k + 1', '    return k']);
  const MULTIPLES = py(['def est_multiple(a, b):', '    return a % b == 0', '', 'def plus_grand_multiple(a, b):', '    return (b // a) * a']);
  const PREMIER = py(['def est_premier(n):', '    d = 2', '    while d * d <= n:', '        if n % d == 0:', '            return False', '        d = d + 1', '    return n >= 2']);
  const code = (s) => '`' + s + '`';

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['2N1'] || {};
  window.MATHS_COURSES['2N1'] = {
    title: '2N1 : Ensembles de nombres, arithmétique et nombres réels',
    domain: 'Nombres et Calculs',
    intro: r`Combien mesure la diagonale d'un carré de côté $1$ ? La calculatrice affiche $1{,}414213562$. Pourtant, le carré de ce nombre se termine par le chiffre $4$ : il ne vaut pas exactement $2$.

**La question du chapitre :** les nombres décimaux et les fractions suffisent-ils pour tout mesurer ? On classe les nombres, puis on apprend à **démontrer** : un exemple ne suffit pas.`,
    prerequis: [
      { id: '4N4', pour: 'définition d\'une racine carrée, carrés parfaits' },
      { id: '4N2', pour: 'simplifier une fraction, nombres premiers' },
      { id: '4N3', pour: 'puissances de 10' },
      { id: '4G1', pour: 'théorème de Pythagore' }
    ],
    objectives: [
      'Trouver le plus petit ensemble de nombres qui contient un réel.',
      'Encadrer un réel par deux nombres décimaux.',
      'Utiliser $\\in$, $\\subset$, $\\cap$, $\\cup$, le complémentaire et le cardinal.',
      'Démontrer avec les multiples et la parité.',
      'Écrire une fraction sous forme irréductible ; pour aller plus loin, reconnaître un nombre premier.',
      'Formuler une négation, une réciproque, une contraposée ; donner un contre-exemple.',
      'Démontrer que $\\frac{1}{3}$ n\'est pas décimal et que $\\sqrt{2}$ est irrationnel.',
      'Calculer avec des racines carrées et des puissances.',
      'Lire un programme Python sur les multiples ou un balayage.'
    ],
    keyPoints: [
      {
        title: '1. Cinq ensembles de nombres emboîtés',
        content: r`:::definition Les ensembles de nombres
• $\mathbb{N}$, les **entiers naturels** : $0$, $1$, $2$, $3$…
• $\mathbb{Z}$, les **entiers relatifs** : $\ldots$, $-2$, $-1$, $0$, $1$, $2$…
• $\mathbb{D}$, les nombres **décimaux** : ils s'écrivent $\dfrac{a}{10^n}$, avec $a \in \mathbb{Z}$ et $n \in \mathbb{N}$. Leur écriture à virgule s'arrête.
• $\mathbb{Q}$, les nombres **rationnels** : ils s'écrivent $\dfrac{a}{b}$, avec $a$ et $b$ entiers et $b \neq 0$.
• $\mathbb{R}$, les nombres **réels** : ce sont les abscisses de tous les points d'une droite graduée.
:::

` + ENSEMBLES + r`

Chaque cadre contient tous les cadres plus petits. On écrit :
$$\mathbb{N} \subset \mathbb{Z} \subset \mathbb{D} \subset \mathbb{Q} \subset \mathbb{R}$$

:::definition Appartenir, être inclus
• $\in$ se lit « appartient à » : un **nombre** est dans un ensemble. $-12 \in \mathbb{Z}$, mais $-12 \notin \mathbb{N}$.
• $\subset$ se lit « est inclus dans » : tous les éléments d'un **ensemble** sont dans un autre.
• Un réel qui n'est pas rationnel est **irrationnel** : $\sqrt{2}$, $\pi$. L'ensemble des irrationnels se note $\mathbb{R} \setminus \mathbb{Q}$.
:::

:::exemple On calcule avant de classer
• $\dfrac{45}{9} = 5$, donc $\dfrac{45}{9} \in \mathbb{N}$.
• $\sqrt{1{,}44} = 1{,}2$ car $1{,}2^2 = 1{,}44$ : c'est un décimal.
• $\sqrt{10}$ est irrationnel. On admet que la racine carrée d'un entier naturel est soit un entier, soit un irrationnel.
:::

:::question Le nombre $5$ est-il décimal ?
Oui : $5 = \dfrac{50}{10}$. « Décimal » ne veut pas dire « avec une virgule ». Un entier appartient aussi à $\mathbb{D}$, à $\mathbb{Q}$ et à $\mathbb{R}$.
:::`
      },
      {
        title: '2. Situer un réel sur la droite, l\'encadrer',
        content: r`:::idee
$\sqrt{2}$ n'a pas d'écriture décimale exacte. Pourtant, il a une place exacte sur la droite.
:::

` + DROITE + r`

D'après le théorème de Pythagore, le carré de la diagonale vaut $1^2 + 1^2 = 2$. La diagonale mesure donc $\sqrt{2}$, et l'arc de cercle reporte cette longueur sur la droite.

:::definition Encadrement décimal
Encadrer un réel $x$ à $10^{-n}$ près, c'est trouver deux décimaux qui l'entourent et dont l'écart, l'**amplitude**, vaut $10^{-n}$.
:::

:::exemple
• $1{,}4^2 = 1{,}96$ et $1{,}5^2 = 2{,}25$, donc $1{,}4 < \sqrt{2} < 1{,}5$ : l'amplitude est $0{,}1$.
• Pour un quotient, on pose la division et on **coupe sans arrondir** : $\dfrac{23}{17} = 1{,}352\ldots$, donc $1{,}35 \leqslant \dfrac{23}{17} < 1{,}36$.
:::

Cette fonction Python avance pas à pas : c'est un **balayage**. On y compare des entiers, pour éviter les arrondis (boucles : chapitre 2S4).

` + BALAYAGE + r`

L'appel ` + code('balayage(3)') + r` renvoie $1414$, donc $1{,}414 \leqslant \sqrt{2} < 1{,}415$.

:::propriete Ce que montre l'écriture décimale
• Décimal : elle s'arrête.
• Rationnel non décimal : elle ne s'arrête pas, et un bloc de chiffres, la **période**, se répète.
• Irrationnel : elle ne s'arrête pas et n'a pas de période.
:::

:::exemple Trouver un chiffre éloigné
$\dfrac{6}{37} = 0{,}162\,162\ldots$ a une période de $3$ chiffres. Or $50 = 3 \times 16 + 2$ : le $50$ᵉ chiffre après la virgule est le deuxième de la période, $6$.
:::

:::question Le nombre $0{,}999\ldots$ est-il plus petit que $1$ ?
Non, ils sont **égaux**. $\dfrac{1}{3} = 0{,}333\ldots$ ; en multipliant par $3$, on obtient $1 = 0{,}999\ldots$ : deux écritures d'un même nombre.
:::`
      },
      {
        title: '3. Combiner des ensembles',
        content: r`:::definition Réunion, intersection, complémentaire
$A$ et $B$ sont deux **sous-ensembles** (parties) d'un ensemble $E$.
• $A \cap B$, l'**intersection** : les éléments de $A$ **et** de $B$.
• $A \cup B$, la **réunion** : les éléments de $A$ **ou** de $B$, ou des deux.
• $\overline{A}$ ou $E \setminus A$, le **complémentaire** : les éléments de $E$ qui ne sont pas dans $A$.
• $\text{Card}(A)$, le **cardinal** : le nombre d'éléments de $A$.
• $\varnothing$ : l'ensemble **vide**.
:::

:::exemple
$E$ est l'ensemble des entiers de $1$ à $12$, $A$ celui des multiples de $3$, $B$ celui des diviseurs de $12$.
:::

` + VENN + r`

$A \cap B = \{3 ; 6 ; 12\}$ est la partie commune, et $A \cup B = \{1 ; 2 ; 3 ; 4 ; 6 ; 9 ; 12\}$.

:::propriete Compter une réunion
$$\text{Card}(A \cup B) = \text{Card}(A) + \text{Card}(B) - \text{Card}(A \cap B)$$
Ici, $4 + 6 - 3 = 7$ : sans la soustraction, $3$, $6$ et $12$ seraient comptés deux fois.
:::

:::exemple Compter des multiples, de $1$ à $70$
• $70 = 9 \times 7 + 7$ : il y a $7$ multiples de $9$.
• Un multiple de $6$ **et** de $9$ est un multiple de $18$, leur plus petit multiple commun (et non de $6 \times 9 = 54$). $70 = 18 \times 3 + 16$ : il y en a $3$.
:::

:::question Que valent $\mathbb{Z} \cap \mathbb{R}$ et $\mathbb{Z} \cup \mathbb{R}$ ?
$\mathbb{Z} \subset \mathbb{R}$ : la partie commune est le plus petit, $\mathbb{Z}$ ; la réunion est le plus grand, $\mathbb{R}$.
:::

:::definition Couple
Dans un **couple** $(x ; y)$, l'ordre compte : $(1 ; 2) \neq (2 ; 1)$. Le **produit cartésien** $E \times F$ est l'ensemble des couples $(x ; y)$ avec $x \in E$ et $y \in F$. Avec $2$ éléments dans $E$ et $3$ dans $F$, il y a $2 \times 3 = 6$ couples.
:::`
      },
      {
        title: '4. Multiples, nombres pairs, nombres impairs',
        content: r`:::definition
Soient $a$ et $b$ deux entiers.
• $a$ est un **multiple** de $b$ s'il existe un entier $k$ tel que $a = kb$. Si $b \neq 0$, on dit aussi que $b$ est un **diviseur** de $a$.
• Un entier **pair** s'écrit $2k$, un entier **impair** s'écrit $2k + 1$, avec $k$ entier.
:::

:::exemple Le plus grand multiple de $13$ inférieur ou égal à $300$
$300 = 13 \times 23 + 1$, donc c'est $13 \times 23 = 299$.
:::

En Python, ` + code('a % b') + r` donne le reste de la division euclidienne et ` + code('a // b') + r` le quotient :

` + MULTIPLES + r`

La première fonction dit si $a$ est un multiple de $b$. La seconde renvoie le plus grand multiple de $a$ inférieur ou égal à $b$ : ` + code('plus_grand_multiple(13, 300)') + r` renvoie $299$.

:::propriete Deux résultats à savoir démontrer
• La somme de deux multiples de $a$ est un multiple de $a$.
• Le carré d'un nombre impair est impair.
:::

:::demonstration Somme de deux multiples de $a$
1. Soient $m$ et $m'$ deux multiples de $a$ : $m = ka$ et $m' = k'a$, avec $k$ et $k'$ entiers.
2. $m + m' = ka + k'a = (k + k')a$.
3. $k + k'$ est un entier, donc $m + m'$ est un multiple de $a$.
:::

:::demonstration Carré d'un nombre impair
1. Soit $n$ impair : $n = 2k + 1$, avec $k$ entier.
2. $n^2 = (2k + 1)^2 = 4k^2 + 4k + 1$.
3. $n^2 = 2(2k^2 + 2k) + 1$, et $2k^2 + 2k$ est un entier : $n^2$ est impair.
:::

:::exemple Deux impairs consécutifs (qui se suivent)
$(2n + 1) + (2n + 3) = 4n + 4 = 4(n + 1)$ : leur somme est toujours un multiple de $4$.
:::

:::question Pourquoi deux lettres, $k$ et $k'$ ?
Avec une seule lettre, on ne traiterait que le cas où les deux nombres sont égaux. De même, deux impairs s'écrivent $2k + 1$ et $2k' + 1$. Leur somme est $2(k + k' + 1)$ : elle est paire. Leur produit est $2(2kk' + k + k') + 1$ : il est impair.
:::`
      },
      {
        title: '5. Nombres premiers et fractions irréductibles',
        content: r`:::definition Pour aller plus loin (rappel du collège) : nombre premier
Un entier naturel est **premier** s'il a exactement deux diviseurs positifs : $1$ et lui-même. Les dix plus petits sont $2$, $3$, $5$, $7$, $11$, $13$, $17$, $19$, $23$, $29$.
:::

Tout entier supérieur ou égal à $2$ se décompose, d'une seule façon, en produit de facteurs premiers : $60 = 2^2 \times 3 \times 5$.

:::methode Pour aller plus loin : savoir si $n$ est premier
On teste les diviseurs premiers $2$, $3$, $5$… tant que leur carré ne dépasse pas $n$. Pour $113$ : ni $2$, ni $3$, ni $5$, ni $7$ ne conviennent, et $11^2 = 121 > 113$. Donc $113$ est premier.
:::

` + PREMIER + r`

Cette fonction essaie tous les entiers à partir de $2$, premiers ou non : c'est plus long, mais plus simple à programmer.

:::definition Fraction irréductible
Une fraction est **irréductible** si son numérateur et son dénominateur n'ont pas d'autre diviseur commun positif que $1$.
:::

:::exemple Un partage
Avec $48$ pommes et $60$ poires, on veut le plus grand nombre de paniers identiques, sans reste. Ce nombre divise $48$ et $60$ : le plus grand diviseur commun est $12$. On fait $12$ paniers de $4$ pommes et $5$ poires, et $\dfrac{48}{60} = \dfrac{4}{5}$.
:::

:::remarque Pour aller plus loin : décimal ou non ?
Une fraction **irréductible** est décimale exactement quand son dénominateur n'a pas d'autre facteur premier que $2$ et $5$ (admis). $\dfrac{9}{20} = \dfrac{45}{100} = 0{,}45$ est décimal ; $\dfrac{11}{15}$ ne l'est pas, à cause du facteur $3$.
:::`
      },
      {
        title: '6. Raisonner : implication, contre-exemple, négation',
        content: r`:::definition Proposition, implication
Une **proposition** est une phrase vraie ou fausse. « Si $P$, alors $Q$ » est une **implication**, notée $P \Rightarrow Q$.
:::

| | Phrase | Vraie ? |
|---|---|---|
| **Implication** | si $n$ est multiple de $10$, alors $n$ est multiple de $5$ | oui |
| **Réciproque** : on échange | si $n$ est multiple de $5$, alors $n$ est multiple de $10$ | non : $15$ |
| **Contraposée** : on échange et on nie | si $n$ n'est pas multiple de $5$, alors $n$ n'est pas multiple de $10$ | oui |

:::propriete
Une implication et sa **contraposée** sont vraies ensemble ou fausses ensemble. La réciproque, elle, s'étudie à part. Si l'implication et sa réciproque sont vraies, on parle d'**équivalence** : $P \Leftrightarrow Q$.
:::

:::exemple La contraposée au travail
« Si $n$ est impair, alors $n^2$ est impair » est vraie (partie 4). Sa contraposée l'est donc aussi : **si $n^2$ est pair, alors $n$ est pair**.
:::

:::methode Pour tout, il existe
• « **Pour tout** réel $x$, … » : un seul **contre-exemple** montre que c'est faux. Mille exemples ne prouvent pas que c'est vrai : on a seulement une **conjecture**.
• « **Il existe** un réel $x$ tel que … » : un seul exemple suffit à prouver.
:::

**La négation** est vraie exactement quand la proposition est fausse :

| Proposition | Négation |
|---|---|
| $x > 2$ | $x \leqslant 2$ |
| $A$ **et** $B$ | non $A$ **ou** non $B$ |
| $A$ **ou** $B$ | non $A$ **et** non $B$ |

:::exemple Disjonction des cas
Pour tout entier $n$, $n(n + 3)$ est pair. Si $n$ est pair, le produit est pair. Si $n$ est impair, $n + 3$ est pair, donc le produit aussi. Tous les cas sont traités.
:::

:::question « Tout nombre impair est premier » : quel est le contre-exemple, $4$ ou $9$ ?
$9$ : il est impair **et** il n'est pas premier. $4$ n'est pas impair : la phrase ne parle pas de lui.
:::`
      },
      {
        title: '7. Deux démonstrations par l\'absurde',
        content: r`:::methode Raisonner par l'absurde
On **suppose le contraire** de ce qu'on veut démontrer. On en déduit une contradiction. La supposition est donc fausse.
:::

:::theoreme
• $\dfrac{1}{3}$ n'est pas un nombre décimal.
• $\sqrt{2}$ n'est pas un nombre rationnel.
:::

:::demonstration $\dfrac{1}{3}$ n'est pas décimal
1. On suppose que $\dfrac{1}{3} = \dfrac{a}{10^n}$, avec $a$ entier et $n$ entier naturel.
2. En multipliant par $3 \times 10^n$, on obtient $10^n = 3a$ : $10^n$ est un multiple de $3$.
3. Or $10^n$ s'écrit avec un $1$ suivi de $n$ zéros. La somme de ses chiffres vaut $1$ : ce n'est pas un multiple de $3$.
4. **Contradiction** : $\dfrac{1}{3}$ n'est pas décimal.
:::

:::demonstration $\sqrt{2}$ est irrationnel
1. On suppose que $\sqrt{2} = \dfrac{p}{q}$, une fraction **irréductible** d'entiers positifs.
2. On élève au carré : $2 = \dfrac{p^2}{q^2}$, donc $p^2 = 2q^2$.
3. $p^2$ est pair, donc $p$ est pair (partie 6) : $p = 2k$, avec $k$ entier.
4. Alors $4k^2 = 2q^2$, donc $q^2 = 2k^2$.
5. $q^2$ est pair, donc $q$ est pair lui aussi.
6. **Contradiction** : $p$ et $q$ sont pairs, donc la fraction se simplifie par $2$. Elle n'était pas irréductible.
:::

:::exemple S'appuyer sur ce résultat
$5 + \sqrt{2}$ est irrationnel. S'il était égal à un rationnel $r$, alors $\sqrt{2} = r - 5$ serait rationnel : c'est faux.
:::

:::question La démonstration de $\sqrt{2}$ marche-t-elle aussi pour $\sqrt{3}$ ? pour $\sqrt{4}$ ?
Pour $\sqrt{3}$, oui. Si $a$ n'est pas un multiple de $3$, il s'écrit $3k + 1$ ou $3k + 2$, et le reste de $a^2$ dans la division par $3$ est $1$. Donc si $a^2$ est un multiple de $3$, $a$ aussi.

Pour $\sqrt{4}$, non : $6^2 = 36$ est un multiple de $4$, mais $6$ ne l'est pas. L'étape 3 ne marche plus.
:::`
      },
      {
        title: '8. Calculer avec des racines carrées',
        content: r`:::definition
Pour $a \geqslant 0$, $\sqrt{a}$ est le nombre **positif ou nul** dont le carré est $a$.
:::

:::propriete Règles de calcul
Pour $a \geqslant 0$ et $b \geqslant 0$ (avec $b \neq 0$ pour le quotient) :
$$\sqrt{ab} = \sqrt{a} \times \sqrt{b} \qquad \sqrt{\frac{a}{b}} = \frac{\sqrt{a}}{\sqrt{b}}$$
Pour tout réel $a$, $\sqrt{a^2} = |a|$, la distance de $a$ à $0$ (chapitre 2N3).
:::

:::exemple
• $\sqrt{63} = \sqrt{9 \times 7} = 3\sqrt{7}$ : on cherche un carré parfait, le plus grand possible.
• $\sqrt{63} + \sqrt{28}$ se réduit comme $3x + 2x$ : c'est $3\sqrt{7} + 2\sqrt{7} = 5\sqrt{7}$.
• $\sqrt{(-6)^2} = \sqrt{36} = 6$, et non $-6$.
:::

:::demonstration Racine carrée d'un produit
1. $\sqrt{a}\sqrt{b}$ est un produit de deux nombres positifs ou nuls : il est positif ou nul.
2. Son carré est $(\sqrt{a})^2 \times (\sqrt{b})^2 = ab$.
3. C'est donc le nombre positif ou nul dont le carré est $ab$ : c'est $\sqrt{ab}$.
:::

:::attention La racine d'une somme ne se coupe pas
On traverse en diagonale un terrain de $6$ m sur $8$ m. On marche $\sqrt{36 + 64} = \sqrt{100} = 10$ m. En longeant deux côtés, on marche $\sqrt{36} + \sqrt{64} = 6 + 8 = 14$ m. La diagonale est plus courte.
:::

:::demonstration Pour aller plus loin : si $a > 0$ et $b > 0$, $\sqrt{a + b} < \sqrt{a} + \sqrt{b}$
1. Les deux membres sont positifs : ils sont rangés comme leurs carrés.
2. $(\sqrt{a} + \sqrt{b})^2 = a + b + 2\sqrt{a}\sqrt{b}$, et $2\sqrt{a}\sqrt{b} > 0$.
3. Ce carré est donc plus grand que $a + b = (\sqrt{a + b})^2$.
:::`
      },
      {
        title: '9. Puissances, écritures, unités : les réflexes',
        content: r`:::propriete Puissances d'un nombre $a \neq 0$, avec $m$ et $n$ entiers relatifs
$$a^m \times a^n = a^{m + n} \qquad \frac{a^m}{a^n} = a^{m - n}$$
$$(a^m)^n = a^{m \times n} \qquad a^{-n} = \frac{1}{a^n}$$
:::

:::exemple
$$\frac{7^3 \times 7^{-5}}{7^{-4}} = \frac{7^{-2}}{7^{-4}} = 7^{-2 - (-4)} = 7^2$$
:::

:::methode Passer d'une fraction à l'écriture décimale
On cherche un dénominateur $10$, $100$ ou $1\,000$ : $\dfrac{13}{125} = \dfrac{13 \times 8}{125 \times 8} = \dfrac{104}{1\,000} = 0{,}104 = 10{,}4\,\%$.
:::

| Grandeur | Conversion |
|---|---|
| Aire | $1\ \text{m}^2 = 10\,000\ \text{cm}^2$ |
| Volume | $1\ \text{m}^3 = 1\,000\ \text{L}$ et $1\ \text{L} = 1\ \text{dm}^3 = 1\,000\ \text{cm}^3$ |
| Vitesse | $1$ m/s $= 3{,}6$ km/h |
| Durée | $1$ h $15$ min $= 1{,}25$ h |

:::question Comment retrouver $3{,}6$ ?
Une heure compte $3\,600$ s. À $1$ m/s, on parcourt $3\,600$ m en une heure, soit $3{,}6$ km. On multiplie par $3{,}6$ pour passer aux km/h, on divise pour revenir aux m/s.
:::

**Contrôler un résultat.** $49{,}8 \times 0{,}21 \approx 50 \times 0{,}2 = 10$ : un résultat proche de $100$ est donc faux. Un cycliste à $300$ km/h aussi.`
      }
    ],
    methods: [
      {
        title: 'Méthode : Déterminer le plus petit ensemble contenant un nombre',
        example: r`Trouver le plus petit ensemble contenant $A = -\sqrt{25}$, $B = -\dfrac{9}{4}$, $C = \dfrac{10}{6}$ et $D = \sqrt{15}$.`,
        steps: [
          r`**Simplifier d'abord.** $A = -5$ et $C = \dfrac{5}{3}$.`,
          r`**Reconnaître un entier.** $A = -5$ est un entier négatif : c'est $\mathbb{Z}$. Un entier positif serait dans $\mathbb{N}$.`,
          r`**Poser la division d'une fraction.** $B = -2{,}25$ : l'écriture s'arrête, c'est $\mathbb{D}$. $C = 1{,}666\ldots$ : elle ne s'arrête pas, c'est $\mathbb{Q}$.`,
          r`**Regarder les racines qui restent.** $15$ n'est pas le carré d'un entier : $D$ est irrationnel, c'est $\mathbb{R}$.`
        ]
      },
      {
        title: 'Méthode : Rendre une fraction irréductible',
        example: r`Rendre irréductible la fraction $\dfrac{90}{132}$.`,
        steps: [
          r`**Décomposer les deux nombres.** $90 = 2 \times 3^2 \times 5$ et $132 = 2^2 \times 3 \times 11$.`,
          r`**Repérer ce qui est commun.** $2 \times 3 = 6$ : c'est le plus grand diviseur commun.`,
          r`**Simplifier.** $\dfrac{90}{132} = \dfrac{6 \times 15}{6 \times 22} = \dfrac{15}{22}$.`,
          r`**Contrôler.** $15 = 3 \times 5$ et $22 = 2 \times 11$ n'ont plus de facteur commun.`
        ]
      },
      {
        title: 'Méthode : Réduire une somme de racines carrées',
        example: r`Écrire $A = \sqrt{125} - 2\sqrt{45} + \sqrt{80}$ sous la forme $a\sqrt{5}$, avec $a$ entier.`,
        steps: [
          r`**Chercher les carrés parfaits.** $125 = 25 \times 5$, $45 = 9 \times 5$ et $80 = 16 \times 5$.`,
          r`**Simplifier chaque racine.** $\sqrt{125} = 5\sqrt{5}$, $\sqrt{45} = 3\sqrt{5}$ et $\sqrt{80} = 4\sqrt{5}$.`,
          r`**Réduire.** $A = 5\sqrt{5} - 6\sqrt{5} + 4\sqrt{5} = (5 - 6 + 4)\sqrt{5} = 3\sqrt{5}$.`,
          r`**Contrôler à la calculatrice.** $A$ et $3\sqrt{5}$ valent tous deux environ $6{,}71$.`
        ]
      },
      {
        title: 'Méthode : Démontrer avec les multiples ou la parité',
        example: r`Démontrer que la somme de quatre entiers consécutifs est toujours paire.`,
        steps: [
          r`**Traduire avec une lettre.** Les entiers sont $n$, $n + 1$, $n + 2$ et $n + 3$, avec $n$ entier.`,
          r`**Calculer.** Leur somme est $4n + 6$.`,
          r`**Mettre en facteur le nombre voulu.** $4n + 6 = 2(2n + 3)$.`,
          r`**Conclure avec la définition.** $2n + 3$ est un entier, donc la somme est paire.`
        ]
      }
    ],
    traps: [
      r`Classer un nombre sur son apparence. $\dfrac{35}{7}$ et $\sqrt{64}$ sont des entiers naturels : on simplifie d'abord.`,
      r`Écrire $\dfrac{1}{3} = 0{,}33$. C'est une valeur approchée : $3 \times 0{,}33 = 0{,}99$. On écrit $\dfrac{1}{3} \approx 0{,}33$.`,
      r`Croire que « ne s'arrête pas » veut dire « irrationnel ». $0{,}666\ldots = \dfrac{2}{3}$ est rationnel.`,
      r`Écrire $\sqrt{a + b} = \sqrt{a} + \sqrt{b}$. On ne coupe une racine que sur un **produit** ou un **quotient**.`,
      r`Confondre réciproque et contraposée. Pour la contraposée, on échange **et** on nie.`,
      r`Démontrer avec un exemple. $3^2 = 9$ et $5^2 = 25$ sont impairs, mais cela ne dit rien des autres carrés.`,
      r`Croire que $1$ est premier. Il n'a qu'un seul diviseur positif. Le plus petit nombre premier est $2$.`
    ],
    recap: [
      r`$\mathbb{N} \subset \mathbb{Z} \subset \mathbb{D} \subset \mathbb{Q} \subset \mathbb{R}$ ; on simplifie un nombre avant de le classer.`,
      r`$\cap$ : **et** (la partie commune). $\cup$ : **ou** (l'un, l'autre ou les deux).`,
      r`Multiple de $b$ : $kb$. Pair : $2k$. Impair : $2k + 1$, avec $k$ entier.`,
      r`Le carré d'un impair est impair ; si $n^2$ est pair, alors $n$ est pair.`,
      r`Un contre-exemple suffit à montrer qu'une affirmation générale est fausse ; un exemple ne prouve pas qu'elle est vraie.`,
      r`$\dfrac{1}{3}$ est rationnel, mais pas décimal ; $\sqrt{2}$ et $\pi$ sont irrationnels.`,
      r`$\sqrt{ab} = \sqrt{a}\sqrt{b}$, mais $\sqrt{a + b} \neq \sqrt{a} + \sqrt{b}$ dès que $a > 0$ et $b > 0$.`,
      r`$a^m \times a^n = a^{m + n}$, $\dfrac{a^m}{a^n} = a^{m - n}$ et $(a^m)^n = a^{m \times n}$.`
    ],
    flashcards: avant.flashcards
  };
})();
