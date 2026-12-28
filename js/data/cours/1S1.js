/**
 * Cours 1S1 : probabilités conditionnelles, probabilités totales, indépendance, épreuves répétées. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, rect, cercle, polygone, T, L } = window.MathsGenerators.atelierFigures;
  const { arbre } = window.MathsGenerators.atelierTableaux;

  /** Nom d'un événement ; « !A » : contraire de A, surmonté d'une barre */
  const barre = (x, y, s, o) => (s[0] === '!' ? T(x, y, s.slice(1), o) + L(x - 5, y - 13, x + 5, y - 13, { w: 1.6 }) : T(x, y, s, o));

  // Verres contrôlés par une caméra : F fêlé, R rejeté
  const VERRES = arbre([{ nom: 'F', p: '0,04', suites: [{ nom: 'R', p: '0,9' }, { nom: '!R', p: '0,1' }] }, { nom: '!F', p: '0,96', suites: [{ nom: 'R', p: '0,025' }, { nom: '!R', p: '0,975' }] }]);
  const FEUX = arbre([{ nom: 'A', p: '0,4', suites: [{ nom: 'B', p: '0,8' }, { nom: '!B', p: '0,2' }] }, { nom: '!A', p: '0,6', suites: [{ nom: 'B', p: '0,8' }, { nom: '!B', p: '0,2' }] }]);
  const TROIS = arbre([['A', '0,6', '0,04', '0,96'], ['B', '0,25', '0,08', '0,92'], ['C', '0,15', '0,12', '0,88']].map(([nom, p, x, y]) => ({ nom, p, suites: [{ nom: 'R', p: x }, { nom: '!R', p: y }] })));

  // Carré d'aire 1 découpé en trois colonnes ; la partie colorée est l'événement E
  const PARTITION = fig('Rectangle d\'aire 1 découpé en trois colonnes. Colonne T, de largeur 0,5 : colorée en bas sur 0,2 de sa hauteur, aire 0,1. Colonne O, de largeur 0,3 : colorée sur 0,5 de sa hauteur, aire 0,15. Colonne V, de largeur 0,2 : colorée sur 0,8 de sa hauteur, aire 0,16.',
    [['T', 0, 150, 0.2, '0,5', '0,1'], ['O', 150, 90, 0.5, '0,3', '0,15'], ['V', 240, 60, 0.8, '0,2', '0,16']].map(([n, x, l, h, p, a]) =>
      rect(x, 24 + 150 * (1 - h), l, 150 * h, { fond: C.bleu, f: 0.22, c: C.bleu, w: 1.2 }) + rect(x, 24, l, 150, { w: 1.6 })
      + T(x + l / 2, 16, `${n} : ${p}`, { t: 14, g: 700 }) + T(x + l / 2, 24 + 150 * (1 - h / 2) + 5, a, { t: 14, g: 700, c: C.bleu })).join(''));

  // Deux carrés d'aire 1 : la part de B est la même dans les deux colonnes, ou non
  const carre = (x, h1, h2, nom) => [[x, 52, h1], [x + 52, 78, h2]].map(([u, l, h]) => rect(u, 26 + 130 * (1 - h), l, 130 * h, { fond: C.orange, f: 0.28, c: C.orange, w: 1.2 }) + rect(u, 26, l, 130, { w: 1.6 })).join('')
    + T(x + 26, 18, 'A', { t: 15, g: 700 }) + barre(x + 91, 18, '!A', { t: 15, g: 700 }) + T(x + 65, 176, nom, { t: 14, g: 700 });
  const INDEP = fig('Deux carrés d\'aire 1, chacun découpé en deux colonnes : A, de largeur 0,4, et le contraire de A, de largeur 0,6. La partie colorée, en bas, est l\'événement B. À gauche, elle a la même hauteur dans les deux colonnes : A et B sont indépendants. À droite, elle est bien plus haute dans la colonne A : A et B ne sont pas indépendants.',
    carre(0, 0.3, 0.3, 'Indépendants') + carre(170, 0.6, 0.1, 'Non indépendants'));

  // Arbre de trois épreuves de Bernoulli
  const NOEUD = (i) => (i % 2 ? '!S' : 'S');
  const Y = [(i) => 48 + 112 * i, (i) => 20 + 56 * i, (i) => 6 + 28 * i];
  const BERNOULLI = fig('Arbre de trois épreuves. Aux deux premiers niveaux, chaque branche S porte 0,2 et chaque branche non S porte 0,8 ; il en est de même au troisième. Huit chemins. Trois sont marqués, ceux qui ont exactement deux succès : S S non S, S non S S, et non S S S. Le chemin du bas n\'a aucun succès.',
    [0, 1].map((i) => L(0, 104, 60, Y[0](i), { w: 1.5 }) + barre(74, Y[0](i) + 5, NOEUD(i), { t: 15, g: 700 }) + T(24, i ? 146 : 72, i ? '0,8' : '0,2', { t: 13, c: C.gris })).join('')
    + [0, 1, 2, 3].map((i) => L(88, Y[0](i >> 1), 146, Y[1](i), { w: 1.5 }) + barre(160, Y[1](i) + 5, NOEUD(i), { t: 15, g: 700 }) + T(112, (Y[0](i >> 1) + Y[1](i)) / 2 + (i % 2 ? 17 : -7), i % 2 ? '0,8' : '0,2', { t: 13, c: C.gris })).join('')
    + [...Array(8).keys()].map((i) => {
      const s = [i >> 2, i >> 1, i].filter((k) => k % 2 === 0).length;
      return L(174, Y[1](i >> 1), 230, Y[2](i), { w: 1.5 }) + barre(243, Y[2](i) + 5, NOEUD(i), { t: 15, g: 700 }) + (s === 2 ? T(290, Y[2](i) + 5, '2 succès', { t: 13, g: 700, c: C.bleu }) : s === 0 ? T(290, Y[2](i) + 5, 'aucun', { t: 13, g: 700, c: C.rouge }) : '');
    }).join(''));

  // Cent points tirés au hasard dans le carré (tirage fixé)
  let g = 7;
  const alea = () => { g = (g * 16807) % 2147483647; return g / 2147483647; };
  const POINTS = Array.from({ length: 100 }, () => [alea(), alea()]);
  const DEDANS = POINTS.filter(([x, y]) => x * x + y * y <= 1).length;
  const tex = (x) => String(Math.round(100 * x) / 100).replace('.', '{,}');
  const ARC = Array.from({ length: 31 }, (_, k) => [190 * Math.sin(k * Math.PI / 60), 190 - 190 * Math.cos(k * Math.PI / 60)]);
  const MONTE = fig(`Carré de côté 1 et quart de disque de rayon 1, de centre le coin en bas à gauche. Cent points placés au hasard dans le carré : ${DEDANS} sont dans le quart de disque, dessinés pleins, et ${100 - DEDANS} sont en dehors, dessinés vides.`,
    polygone([[0, 190], ...ARC], { fond: C.bleu, f: 0.12, c: C.bleu, w: 1.6 }) + rect(0, 0, 190, 190, { w: 1.6 })
    + POINTS.map(([x, y]) => cercle(190 * x, 190 - 190 * y, 2.6, x * x + y * y <= 1 ? { fond: C.bleu, f: 1, c: C.bleu, w: 1 } : { c: C.rouge, w: 1.4 })).join('')
    + T(-8, 206, '0', { t: 14 }) + T(190, 207, '1', { t: 14 }) + T(-10, 6, '1', { t: 14 }));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['1S1'] || {};
  window.MATHS_COURSES['1S1'] = {
    title: '1S1 : Probabilités conditionnelles et indépendance d\'événements',
    domain: 'Probabilités et Statistiques',
    intro: r`Une caméra contrôle des verres à la sortie d'une usine. Elle repère $90\,\%$ des verres fêlés. Mais elle rejette aussi, par erreur, $2{,}5\,\%$ des bons verres. Un verre vient d'être rejeté. Est-il vraiment fêlé ?

**La question du chapitre :** comment une information change-t-elle une probabilité, et que veut dire « ne rien changer » ?`,
    prerequis: [
      { id: '2S2', pour: 'réunion, intersection, contraire, premiers arbres pondérés' },
      { id: '2S3', pour: 'simuler une expérience aléatoire en Python' }
    ],
    objectives: [
      'Calculer $P_A(B)$ avec la formule ou un tableau croisé.',
      'Construire un arbre pondéré et s\'en servir.',
      'Utiliser la formule des probabilités totales.',
      'Distinguer et calculer $P_A(B)$ et $P_B(A)$.',
      'Démontrer que deux événements sont indépendants, ou non.',
      'Représenter deux épreuves indépendantes par un arbre ou un tableau.',
      'Répéter au plus quatre fois une épreuve de Bernoulli.',
      'Estimer une aire par la méthode de Monte-Carlo.'
    ],
    keyPoints: [
      {
        title: '1. La probabilité de $B$ sachant $A$',
        content: r`Une médiathèque compte $200$ abonnés. On en choisit un au hasard. Soit $J$ : « il a moins de $25$ ans » et $M$ : « il emprunte des mangas ».

| | $M$ | $\overline{M}$ | Total |
|---|---|---|---|
| $J$ | $60$ | $20$ | $80$ |
| $\overline{J}$ | $40$ | $80$ | $120$ |
| Total | $100$ | $100$ | $200$ |

:::definition
Soit $A$ un événement de probabilité non nulle. La **probabilité de $B$ sachant $A$** est
$$P_A(B) = \frac{P(A \cap B)}{P(A)}$$
Pour un tirage au hasard dans une population : $P_A(B) = \dfrac{\text{Card}(A \cap B)}{\text{Card}(A)}$, où $\text{Card}(A)$ est le nombre d'éléments de $A$.
:::

:::exemple Une même case, trois questions
• Jeune **et** lecteur de mangas : $P(J \cap M) = \dfrac{60}{200} = 0{,}3$.
• Lecteur de mangas, **parmi les jeunes** : $P_J(M) = \dfrac{60}{80} = 0{,}75$.
• Jeune, **parmi les lecteurs de mangas** : $P_M(J) = \dfrac{60}{100} = 0{,}6$.
:::

L'indice désigne le groupe déjà connu. Son total va au dénominateur.

:::propriete
• $0 \le P_A(B) \le 1$ et $P_A(\overline{B}) = 1 - P_A(B)$.
• $P(A \cap B) = P(A) \times P_A(B)$.
• Si $P(B) \neq 0$, on a aussi $P(A \cap B) = P(B) \times P_B(A)$.
:::

:::question $P_A(\overline{B})$ et $P_{\overline{A}}(B)$ : est-ce la même chose ?
Non. $P_J(\overline{M}) = 1 - 0{,}75 = 0{,}25$ : on reste parmi les jeunes. $P_{\overline{J}}(M) = \dfrac{40}{120} = \dfrac{1}{3}$ : on a changé de groupe.
:::`
      },
      {
        title: '2. Traduire une situation par un arbre',
        content: r`Revenons aux verres. $4\,\%$ des verres sont fêlés. Soit $F$ : « le verre est fêlé » et $R$ : « le verre est rejeté ».

| Phrase | Notation |
|---|---|
| $4\,\%$ des verres sont fêlés | $P(F) = 0{,}04$ |
| $90\,\%$ **des verres fêlés** sont rejetés | $P_F(R) = 0{,}9$ |
| $2{,}5\,\%$ **des bons verres** sont rejetés | $P_{\overline{F}}(R) = 0{,}025$ |

On place ces nombres, puis on complète chaque nœud à $1$ :

` + VERRES + r`

:::propriete Règles de l'arbre
• **Nœud** : les branches issues d'un même nœud ont pour somme $1$.
• **Seconde branche** : elle porte une probabilité **sachant** le début du chemin.
• **Chemin** : on **multiplie** ses branches. $P(F \cap R) = P(F) \times P_F(R)$.
:::

:::exemple
$P(F \cap R) = 0{,}04 \times 0{,}9 = 0{,}036$ : $3{,}6\,\%$ des verres sont fêlés et rejetés.
$P(\overline{F} \cap R) = 0{,}96 \times 0{,}025 = 0{,}024$ : $2{,}4\,\%$ sont de bons verres rejetés par erreur.
:::`
      },
      {
        title: '3. La formule des probabilités totales',
        content: r`Quelle part des verres est rejetée ? Deux chemins mènent à $R$. On les additionne : $P(R) = 0{,}036 + 0{,}024 = 0{,}06$.

:::definition Partition de l'univers
Des événements $A_1, A_2, \ldots, A_n$ de probabilités non nulles forment une **partition** de l'univers $\Omega$ si :
• ils sont deux à deux incompatibles ;
• leur réunion est $\Omega$.
Chaque issue est donc dans un seul d'entre eux. C'est le cas de $A$ et $\overline{A}$.
:::

:::theoreme Formule des probabilités totales
Si $A$ et $\overline{A}$ ont des probabilités non nulles :
$$P(B) = P(A) \times P_A(B) + P(\overline{A}) \times P_{\overline{A}}(B)$$
Avec une partition $A_1, \ldots, A_n$ :
$$P(B) = P(A_1) \times P_{A_1}(B) + \ldots + P(A_n) \times P_{A_n}(B)$$
:::

:::demonstration
1. Les événements $A \cap B$ et $\overline{A} \cap B$ sont incompatibles : une issue n'est pas à la fois dans $A$ et dans $\overline{A}$.
2. Leur réunion est $B$. Donc $P(B) = P(A \cap B) + P(\overline{A} \cap B)$.
3. Chaque terme est un produit : $P(A \cap B) = P(A) \times P_A(B)$, et de même avec $\overline{A}$.
4. Avec une partition, le raisonnement est le même.
:::

:::exemple Trois écrans
Une vidéo est lancée sur un téléphone ($T$) dans $50\,\%$ des cas, un ordinateur ($O$) dans $30\,\%$ et un téléviseur ($V$) dans $20\,\%$. Elle est regardée en entier ($E$) dans $20\,\%$, $50\,\%$ et $80\,\%$ de ces cas.
:::

` + PARTITION + r`

Largeur d'une colonne : probabilité de l'écran. Hauteur colorée : probabilité de $E$ sachant cet écran. Chaque aire colorée est donc un produit, et le total est
$$P(E) = 0{,}1 + 0{,}15 + 0{,}16 = 0{,}41$$

:::question Peut-on écrire $P(E) = 0{,}2 + 0{,}5 + 0{,}8$ ?
Non : on trouverait $1{,}5$. Ces nombres sont des probabilités **sachant** l'écran. On multiplie d'abord chacun par celle de l'écran.
:::`
      },
      {
        title: '4. Remonter l\'arbre : $P_B(A)$',
        content: r`L'arbre donne $P_F(R)$ : la probabilité d'un rejet, sachant que le verre est fêlé. La question du début est inverse : le verre est rejeté, est-il fêlé ?

:::methode
On divise le chemin voulu par le total de tous les chemins qui mènent à l'événement connu :
$$P_B(A) = \frac{P(A \cap B)}{P(B)}$$
:::

:::exemple Réponse à la question du début
$$P_R(F) = \frac{P(F \cap R)}{P(R)} = \frac{0{,}036}{0{,}06} = 0{,}6$$
Un verre rejeté est fêlé six fois sur dix seulement. Les autres rejets sont de bons verres : ce sont des **faux positifs**.
:::

Les bons verres sont bien plus nombreux : même un faible taux d'erreur en rejette beaucoup.`
      },
      {
        title: '5. Événements indépendants',
        content: r`Parfois, savoir que $A$ est réalisé ne change pas la probabilité de $B$.

:::definition
$A$ et $B$ sont **indépendants** si
$$P(A \cap B) = P(A) \times P(B)$$
:::

:::propriete
Si $P(A) \neq 0$, $A$ et $B$ sont indépendants si et seulement si $P_A(B) = P(B)$. En effet, $P(A \cap B) = P(A) \times P_A(B)$.
:::

` + INDEP + r`

La partie colorée est $B$. À gauche, sa hauteur est la même dans les deux colonnes : connaître la colonne n'apprend rien sur $B$. À droite, $B$ est bien plus probable avec $A$.

:::exemple
À la médiathèque, $P(M) = 0{,}5$ et $P_J(M) = 0{,}75$. Ces nombres sont différents : $J$ et $M$ ne sont pas indépendants.
:::

:::propriete Avec les contraires
Si $A$ et $B$ sont indépendants, alors $A$ et $\overline{B}$ le sont aussi. De même pour $\overline{A}$ et $B$, et pour $\overline{A}$ et $\overline{B}$.
:::

:::demonstration
1. $A$ est la réunion des événements incompatibles $A \cap B$ et $A \cap \overline{B}$. Donc $P(A \cap \overline{B}) = P(A) - P(A \cap B)$.
2. Par indépendance, $P(A \cap \overline{B}) = P(A) - P(A) \times P(B)$.
3. On factorise : $P(A \cap \overline{B}) = P(A) \times (1 - P(B)) = P(A) \times P(\overline{B})$.
:::

:::exemple Réunion de deux événements indépendants
$P(A) = 0{,}2$ et $P(B) = 0{,}6$. Alors $P(A \cap B) = 0{,}12$ et
$$P(A \cup B) = 0{,}2 + 0{,}6 - 0{,}12 = 0{,}68$$
:::

:::question Deux événements incompatibles sont-ils indépendants ?
Non, si leurs probabilités ne sont pas nulles. Quand $A$ est réalisé, $B$ devient impossible. Par le calcul, $P(A \cap B) = 0$, alors que $P(A) \times P(B) > 0$.
:::`
      },
      {
        title: '6. Deux épreuves indépendantes',
        content: r`Deux épreuves sont indépendantes quand le résultat de l'une n'influence pas l'autre : deux lancers de dé, deux tirages **avec remise**. C'est souvent une **hypothèse** du modèle.

:::exemple
Sur un trajet, deux feux non coordonnés sont verts avec les probabilités $0{,}4$ ($A$) et $0{,}8$ ($B$).
:::

` + FEUX + r`

Après $A$ ou après $\overline{A}$, les branches portent les mêmes nombres : c'est la marque de l'indépendance. Les deux feux sont verts avec la probabilité $0{,}4 \times 0{,}8 = 0{,}32$. Un seul est vert avec la probabilité $0{,}4 \times 0{,}2 + 0{,}6 \times 0{,}8 = 0{,}56$.

Un tableau dit la même chose. Chaque case est le produit des deux totaux :

| | $B$ | $\overline{B}$ | Total |
|---|---|---|---|
| $A$ | $0{,}32$ | $0{,}08$ | $0{,}4$ |
| $\overline{A}$ | $0{,}48$ | $0{,}12$ | $0{,}6$ |
| Total | $0{,}8$ | $0{,}2$ | $1$ |

:::remarque Produit cartésien
On lance un dé à quatre faces, puis un dé à six faces. Soit $E$ et $F$ les ensembles de leurs résultats. L'univers est l'ensemble des couples $(x ; y)$ avec $x \in E$ et $y \in F$, noté $E \times F$. On a $\text{Card}(E \times F) = \text{Card}(E) \times \text{Card}(F)$. Ici, $4 \times 6 = 24$ couples, de probabilité $\dfrac{1}{4} \times \dfrac{1}{6} = \dfrac{1}{24}$ chacun si les dés sont équilibrés.
:::`
      },
      {
        title: '7. Répéter une épreuve de Bernoulli',
        content: r`:::definition
Une **épreuve de Bernoulli** a deux issues : le succès $S$, de probabilité $p$, et l'échec $\overline{S}$, de probabilité $1 - p$.
:::

On la répète $n$ fois, de façon indépendante, avec $n \le 4$. Toutes les branches $S$ de l'arbre portent $p$, et toutes les branches $\overline{S}$ portent $1 - p$.

:::exemple
Un gardien arrête un penalty avec la probabilité $0{,}2$. On suppose les tirs indépendants. Voici l'arbre pour trois tirs :
:::

` + BERNOULLI + r`

• **Exactement deux arrêts** : trois chemins, chacun de probabilité $0{,}2 \times 0{,}2 \times 0{,}8 = 0{,}032$. La probabilité est $3 \times 0{,}032 = 0{,}096$.
• **Au moins un arrêt** : c'est le contraire de « aucun arrêt », un seul chemin. La probabilité est $1 - 0{,}8^3 = 1 - 0{,}512 = 0{,}488$.

:::question Trois tirs à $0{,}2$ : a-t-on $0{,}6$ pour « au moins un arrêt » ?
Non. En ajoutant $0{,}2$ trois fois, on compte plusieurs fois les cas avec deux ou trois arrêts.
:::

Si la probabilité de succès change d'une épreuve à l'autre, les règles de l'arbre restent les mêmes.`
      },
      {
        title: '8. Choisir le bon calcul',
        content: r`| On cherche | On calcule |
|---|---|
| une branche manquante | $1$ moins les autres branches du nœud |
| « $A$ **et** $B$ » | le produit d'un chemin |
| $P(B)$, au bout de plusieurs chemins | la somme de ces chemins |
| la première étape, **sachant** la seconde | un chemin divisé par cette somme |
| « **au moins un** » | $1$ moins la probabilité de « aucun » |`
      },
      {
        title: '9. La méthode de Monte-Carlo',
        content: r`On veut une valeur approchée de $\pi$ avec du hasard. On place des points au hasard dans un carré de côté $1$.

` + MONTE + r`

Le quart de disque a pour aire $\dfrac{\pi}{4}$, et le carré $1$. Un point tombe donc dans le quart de disque avec la probabilité $\dfrac{\pi}{4}$. Ici, ` + '$' + DEDANS + r`$ points sur $100$ y sont, et $4 \times ` + tex(DEDANS / 100) + ' = ' + tex(DEDANS / 25) + r`$ est une première estimation de $\pi$.

En Python, random() donne un nombre au hasard entre $0$ et $1$ :

` + '```python\nfrom random import random\n\ndef estimer_pi(N):\n    c = 0\n    for k in range(N):\n        x = random()\n        y = random()\n        if x*x + y*y <= 1:\n            c = c + 1\n    return 4 * c / N\n```' + r`

Avec $N = 100\,000$, on obtient en général $\pi$ à $0{,}01$ près.

:::propriete Estimer une aire
Si $c$ points sur $N$ tombent dans une région d'un rectangle :
$$\text{aire de la région} \approx \text{aire du rectangle} \times \frac{c}{N}$$
:::

Sous la parabole d'équation $y = x^2$, entre $0$ et $1$, on compte les points tels que $y \le x^2$. La fréquence est proche de $\dfrac{1}{3}$, l'aire exacte (démontrée en Terminale).`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer une probabilité « inverse » $P_B(A)$',
        example: r`Parmi les enfants qui ont une angine, $20\,\%$ ont une angine à streptocoque ($S$). Un test rapide est positif ($T$) pour $90\,\%$ d'entre eux, et pour $5\,\%$ des autres. Le test est positif : quelle est la probabilité que ce soit un streptocoque ?`,
        steps: [
          r`**Traduire les données.** $P(S) = 0{,}2$, $P_S(T) = 0{,}9$ et $P_{\overline{S}}(T) = 0{,}05$. On cherche $P_T(S)$.`,
          r`**Calculer le chemin voulu.** $P(S \cap T) = 0{,}2 \times 0{,}9 = 0{,}18$.`,
          r`**Calculer le total $P(T)$.** $P(T) = 0{,}18 + 0{,}8 \times 0{,}05 = 0{,}18 + 0{,}04 = 0{,}22$.`,
          r`**Diviser.** $P_T(S) = \dfrac{0{,}18}{0{,}22} = \dfrac{9}{11} \approx 0{,}82$.`,
          r`**Refaire le test.** Si deux tests sont positifs, et indépendants dans chaque groupe, on remplace $0{,}9$ par $0{,}9^2$ et $0{,}05$ par $0{,}05^2$.`
        ]
      },
      {
        title: 'Méthode : Tester l\'indépendance de deux événements',
        example: r`On choisit au hasard un entier de $1$ à $12$. $A$ : « multiple de $3$ », $B$ : « au plus $6$ », $C$ : « au plus $8$ ». $A$ et $B$ sont-ils indépendants ? Et $A$ et $C$ ?`,
        steps: [
          r`**Calculer chaque probabilité.** $A = \{3 ; 6 ; 9 ; 12\}$, donc $P(A) = \dfrac{1}{3}$. De même, $P(B) = \dfrac{1}{2}$ et $P(C) = \dfrac{2}{3}$.`,
          r`**Comparer pour $A$ et $B$.** $A \cap B = \{3 ; 6\}$, donc $P(A \cap B) = \dfrac{1}{6}$. Et $P(A) \times P(B) = \dfrac{1}{3} \times \dfrac{1}{2} = \dfrac{1}{6}$. Il y a égalité.`,
          r`**Comparer pour $A$ et $C$.** $A \cap C = \{3 ; 6\}$, donc $P(A \cap C) = \dfrac{1}{6}$. Mais $P(A) \times P(C) = \dfrac{2}{9}$.`,
          r`**Conclure.** $A$ et $B$ sont indépendants, $A$ et $C$ ne le sont pas.`
        ]
      },
      {
        title: 'Méthode : Appliquer les probabilités totales avec trois branches',
        example: r`Un site livre ses colis avec trois transporteurs : $A$ ($60\,\%$ des colis), $B$ ($25\,\%$) et $C$ (le reste). Les taux de retard ($R$) sont de $4\,\%$, $8\,\%$ et $12\,\%$. Calculer $P(R)$, puis $P_R(C)$.`,
        steps: [
          r`**Dessiner l'arbre.** $P(C) = 1 - 0{,}6 - 0{,}25 = 0{,}15$.

` + TROIS,
          r`**Multiplier le long de chaque chemin vers $R$.** $0{,}6 \times 0{,}04 = 0{,}024$ ; $0{,}25 \times 0{,}08 = 0{,}02$ ; $0{,}15 \times 0{,}12 = 0{,}018$.`,
          r`**Additionner.** $P(R) = 0{,}024 + 0{,}02 + 0{,}018 = 0{,}062$.`,
          r`**Remonter l'arbre.** $P_R(C) = \dfrac{0{,}018}{0{,}062} \approx 0{,}29$.`,
          r`**Contrôler.** $P(R)$ est bien entre les taux extrêmes, $0{,}04$ et $0{,}12$.`
        ]
      },
      {
        title: 'Méthode : Retrouver une probabilité avec une équation',
        example: r`On sait que $P(A) = 0{,}3$, $P_A(B) = 0{,}9$ et $P(B) = 0{,}41$. Calculer $P_{\overline{A}}(B)$.`,
        steps: [
          r`**Nommer l'inconnue.** On pose $x = P_{\overline{A}}(B)$. De plus, $P(\overline{A}) = 0{,}7$.`,
          r`**Écrire les probabilités totales.** $0{,}41 = 0{,}3 \times 0{,}9 + 0{,}7x$.`,
          r`**Résoudre.** $0{,}7x = 0{,}41 - 0{,}27 = 0{,}14$, donc $x = \dfrac{0{,}14}{0{,}7} = 0{,}2$.`,
          r`**Contrôler.** $0{,}27 + 0{,}7 \times 0{,}2 = 0{,}41$. Si on cherche plutôt $x = P(A)$, on remplace $P(\overline{A})$ par $1 - x$ dans la formule.`
        ]
      },
      {
        title: 'Méthode : Exploiter un tableau croisé d\'effectifs',
        example: r`Sur $250$ festivaliers, $150$ sont venus en train ($T$), dont $60$ dorment au camping ($C$). Parmi les autres, $70$ dorment au camping. Calculer $P(C)$ et $P_C(T)$, puis étudier l'indépendance de $T$ et $C$.`,
        steps: [
          r`**Remplir le tableau.**

| | $C$ | $\overline{C}$ | Total |
|---|---|---|---|
| $T$ | $60$ | $90$ | $150$ |
| $\overline{T}$ | $70$ | $30$ | $100$ |
| Total | $130$ | $120$ | $250$ |`,
          r`**Choisir le bon total.** $P(C) = \dfrac{130}{250} = 0{,}52$. Parmi les $130$ campeurs, $60$ sont venus en train : $P_C(T) = \dfrac{60}{130} = \dfrac{6}{13}$.`,
          r`**Tester l'indépendance.** $P(T \cap C) = \dfrac{60}{250} = 0{,}24$ et $P(T) \times P(C) = 0{,}6 \times 0{,}52 = 0{,}312$.`,
          r`**Conclure.** $T$ et $C$ ne sont pas indépendants. Avec ces totaux, il aurait fallu $\dfrac{150 \times 130}{250} = 78$ campeurs venus en train.`
        ]
      },
      {
        title: 'Méthode : Calculer la probabilité de « au moins un succès »',
        example: r`Un QCM a quatre questions, avec quatre choix chacune, dont un seul juste. On répond au hasard. Probabilité d'avoir au moins une bonne réponse ?`,
        steps: [
          r`**Modéliser.** On répète $4$ fois, de façon indépendante, une épreuve de Bernoulli de succès « la réponse est bonne », avec $p = \dfrac{1}{4}$.`,
          r`**Passer au contraire.** « Aucune bonne réponse » est un seul chemin : $\left(\dfrac{3}{4}\right)^4 = \dfrac{81}{256}$.`,
          r`**Conclure.** $1 - \dfrac{81}{256} = \dfrac{175}{256} \approx 0{,}68$.`,
          r`**Dans l'autre sens.** Si on connaît $1 - (1 - p)^n$, on calcule d'abord $(1 - p)^n$, puis $1 - p$, et enfin $p$.`
        ]
      }
    ],
    traps: [
      r`Confondre $P_A(B)$, portée par une seconde branche, et $P(A \cap B)$, donnée par le chemin entier.`,
      r`Confondre $P_A(B)$ et $P_B(A)$. $90\,\%$ des verres fêlés sont rejetés, mais $60\,\%$ des verres rejetés sont fêlés.`,
      r`Oublier un chemin dans les probabilités totales, ou ajouter des branches sans les multiplier.`,
      r`Confondre indépendants et incompatibles. Incompatibles : $P(A \cap B) = 0$. Indépendants : $P(A \cap B) = P(A) \times P(B)$.`
    ],
    recap: [
      r`$P_A(B) = \dfrac{P(A \cap B)}{P(A)}$ : on ne regarde que $A$.`,
      r`$P(A \cap B) = P(A) \times P_A(B)$ : le produit d'un chemin.`,
      r`Probabilités totales : la somme de tous les chemins qui mènent à $B$.`,
      r`$P_B(A)$ : un chemin divisé par $P(B)$. En général, $P_B(A) \neq P_A(B)$.`,
      r`Indépendants : $P(A \cap B) = P(A) \times P(B)$, ou $P_A(B) = P(B)$ si $P(A) \neq 0$.`,
      r`Épreuves répétées : produit le long d'un chemin, somme des chemins.`,
      r`« Au moins un » : $1$ moins la probabilité de « aucun ».`
    ],
    flashcards: avant.flashcards
  };
})();
