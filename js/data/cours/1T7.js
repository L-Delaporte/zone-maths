/**
 * Cours 1T7 (1re technologique) : arbres, indépendance, épreuves répétées, variables aléatoires, simulation. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; le signe ~ remplace l'accent grave ; pas de dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = (...a) => String.raw(...a).replace(/~/g, '`');
  const { C, fig, rect, polygone, T, L } = window.MathsGenerators.atelierFigures;
  const { arbre } = window.MathsGenerators.atelierTableaux;

  // Bouteilles : M mal bouchée, R l'alarme retentit
  const BOUTEILLES = arbre([{ nom: 'M', p: '0,03', suites: [{ nom: 'R', p: '0,9' }, { nom: '!R', p: '0,1' }] }, { nom: '!M', p: '0,97', suites: [{ nom: 'R', p: '0,05' }, { nom: '!R', p: '0,95' }] }]);

  // Arbre de trois épreuves de Bernoulli, p = 1/4
  const ev = (x, y, i) => T(x, y + 5, 'S', { t: 15, g: 700 }) + (i % 2 ? L(x - 5, y - 9, x + 5, y - 9, { w: 1.6 }) : '');
  const Y = [(i) => 48 + 112 * i, (i) => 20 + 56 * i, (i) => 6 + 28 * i];
  const TROIS = fig('Arbre de trois épreuves. À chaque niveau, la branche S porte 1/4 et la branche contraire de S porte 3/4. Il y a huit chemins. Trois sont marqués « 2 succès » : S, S, contraire de S ; S, contraire de S, S ; contraire de S, S, S.',
    [0, 1].map((i) => L(0, 104, 60, Y[0](i), { w: 1.5 }) + ev(74, Y[0](i), i) + T(24, i ? 146 : 72, i ? '3/4' : '1/4', { t: 13, c: C.bleu })).join('')
    + [0, 1, 2, 3].map((i) => L(88, Y[0](i >> 1), 146, Y[1](i), { w: 1.5 }) + ev(160, Y[1](i), i) + T(112, (Y[0](i >> 1) + Y[1](i)) / 2 + (i % 2 ? 17 : -7), i % 2 ? '3/4' : '1/4', { t: 13, c: C.bleu })).join('')
    + [...Array(8).keys()].map((i) => L(174, Y[1](i >> 1), 230, Y[2](i), { w: 1.5 }) + ev(243, Y[2](i), i)
      + ([i >> 2, i >> 1, i].filter((k) => k % 2 === 0).length === 2 ? T(290, Y[2](i) + 5, '2 succès', { t: 13, g: 700, c: C.vert }) : '')).join(''));

  // Loi du nombre d'appels, et son point d'équilibre
  const vir = (v) => String(v).replace('.', ',');
  const X = (v) => 40 + 66 * v;
  const LOI = fig('Diagramme en bâtons de la loi de X. Les bâtons de 0, 1, 2 et 3 ont pour hauteurs 0,4, 0,25, 0,2 et 0,15. Sous l\'axe, un triangle marque l\'espérance, à l\'abscisse 1,1.',
    L(6, 130, 272, 130, { w: 1.6 }) + [[0, 0.4], [1, 0.25], [2, 0.2], [3, 0.15]].map(([v, p]) => rect(X(v) - 9, 130 - 240 * p, 18, 240 * p, { fond: C.bleu, f: 0.4, c: C.bleu, w: 1.4 }) + T(X(v), 122 - 240 * p, vir(p), { t: 14, g: 700, c: C.bleu }) + T(X(v), 148, v, { t: 14 })).join('')
    + polygone([[X(1.1), 152], [X(1.1) - 8, 166], [X(1.1) + 8, 166]], { fond: C.rouge, f: 0.9, c: C.rouge, w: 1 }) + T(X(1.1), 184, 'E(X) = 1,1', { t: 14, g: 700, c: C.rouge }));

  // 500 échantillons simulés de taille 400, p = 0,36 : effectifs des classes de largeur 0,0125 centrées en 0,36
  const EFF = [7, 6, 33, 66, 97, 110, 92, 52, 23, 8, 6];
  const HISTO = fig('Histogramme de 500 fréquences simulées, entre 0,29 et 0,43. Il a la forme d\'une cloche, la plus haute autour de p = 0,36. Deux traits verticaux en pointillés marquent p − 2s = 0,312 et p + 2s = 0,408 : presque toutes les fréquences sont entre les deux.',
    (() => {
      const x = (f) => 150 + 1900 * (f - 0.36), u = 1900 * 0.0125;
      return EFF.map((n, i) => rect(x(0.36) + (i - 5.5) * u, 140 - n, u, n, { fond: C.bleu, f: 0.35, c: C.bleu, w: 1.2 })).join('') + L(8, 140, 292, 140, { w: 1.6 })
        + [0.312, 0.408].map((f) => L(x(f), 34, x(f), 146, { c: C.rouge, w: 2, d: '5 4' }) + T(x(f), 162, vir(f), { t: 14, c: C.rouge, g: 700 })).join('')
        + L(x(0.36), 140, x(0.36), 146, { w: 1.6 }) + T(x(0.36), 162, '0,36', { t: 14, g: 700 })
        + T(x(0.312), 26, 'p − 2s', { t: 13, c: C.rouge }) + T(x(0.408), 26, 'p + 2s', { t: 13, c: C.rouge });
    })());

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['1T7'] || {};
  window.MATHS_COURSES['1T7'] = {
    title: '1T7 : Probabilités : conditionnement, variables aléatoires et échantillonnage',
    domain: 'Probabilités et Statistiques',
    intro: r`Dans une usine, $3\,\%$ des bouteilles sont mal bouchées. Une alarme sonne pour $90\,\%$ d'entre elles, et à tort pour $5\,\%$ des autres. Elle sonne : faut-il jeter la bouteille ?

**La question du chapitre :** comment calculer un risque, puis prévoir une moyenne ?`,
    prerequis: [
      { id: '2S2', pour: 'événement contraire, intersection, premiers arbres' },
      { id: '2S3', pour: 'échantillon, fréquence observée' },
      { id: '1T2', pour: 'boucle for et compteur' }
    ],
    objectives: [
      'Calculer $P_A(B)$ avec un tableau ou un arbre.',
      'Utiliser l\'indépendance, répéter une épreuve de Bernoulli.',
      'Calculer et interpréter une espérance.',
      'Situer une fréquence simulée ou observée.'
    ],
    keyPoints: [
      {
        title: '1. « Sachant » : $P(A \\cap B)$, $P_A(B)$ ou $P_B(A)$ ?',
        content: r`On tire au sort une commande. $S$ : « elle est sur place » ; $D$ : « elle contient un dessert ».

| | $D$ | $\overline{D}$ | Total |
|---|---|---|---|
| $S$ | $60$ | $90$ | $150$ |
| $\overline{S}$ | $15$ | $85$ | $100$ |
| Total | $75$ | $175$ | $250$ |

:::definition
Si $P(A) \neq 0$, la **probabilité de $B$ sachant $A$** est
$$P_A(B) = \frac{P(A \cap B)}{P(A)}$$
:::

:::exemple
• Parmi **toutes** les commandes : $P(S \cap D) = \dfrac{60}{250} = 0{,}24$.
• Parmi celles prises **sur place** : $P_S(D) = \dfrac{60}{150} = 0{,}4$.
• Parmi celles **avec dessert** : $P_D(S) = \dfrac{60}{75} = 0{,}8$.
:::

Le mot après « parmi » donne le dénominateur.`
      },
      {
        title: '2. L\'arbre pondéré',
        content: r`$M$ : « la bouteille est mal bouchée » ; $R$ : « l'alarme retentit ».

` + BOUTEILLES + r`

Au second niveau, les probabilités sont conditionnelles : $P_M(R) = 0{,}9$.

:::propriete
• Les branches issues d'un même point ont pour somme $1$.
• Le long d'un chemin, on **multiplie** : $P(A \cap B) = P(A) \times P_A(B)$.
:::

:::exemple
$P(M \cap R) = 0{,}03 \times 0{,}9 = 0{,}027$.
:::

:::remarque Le vocabulaire des tests
**Faux positif** : alarme à tort. **Faux négatif** : défaut non signalé. **Sensibilité** : $P_M(R)$. **Spécificité** : $P_{\overline{M}}(\overline{R})$.
:::`
      },
      {
        title: '3. Les probabilités totales',
        content: r`:::propriete Additionner les chemins qui mènent à $B$
$$P(B) = P(A) \times P_A(B) + P(\overline{A}) \times P_{\overline{A}}(B)$$
:::

:::exemple Faut-il jeter la bouteille ?
• Alarme à tort : $0{,}97 \times 0{,}05 = 0{,}0485$.
• En tout : $P(R) = 0{,}027 + 0{,}0485 = 0{,}0755$.
• $P_R(M) = \dfrac{0{,}027}{0{,}0755} \approx 0{,}36$. On la contrôle avant de la jeter.
:::

:::question Pourquoi $P_R(M)$ est-elle si loin de $P_M(R) = 0{,}9$ ?
Le groupe change. Les bonnes bouteilles, très nombreuses, font sonner plus souvent que les défauts.
:::`
      },
      {
        title: '4. Événements indépendants',
        content: r`:::definition
Si $P(A) \neq 0$, $B$ est **indépendant** de $A$ si $P_A(B) = P(B)$ : que $A$ soit réalisé ne change rien pour $B$.
:::

:::propriete
Pour $P(A)$ et $P(B)$ non nulles, cela équivaut à $P(A \cap B) = P(A) \times P(B)$.
:::

:::demonstration Si $B$ est indépendant de $A$, alors $A$ l'est de $B$
1. $P(A \cap B) = P(A) \times P_A(B) = P(A) \times P(B)$, car $P_A(B) = P(B)$.
2. Donc $P_B(A) = \dfrac{P(A \cap B)}{P(B)} = P(A)$.
:::

:::exemple
Pour les commandes, $P(D) = \dfrac{75}{250} = 0{,}3$, mais $P_S(D) = 0{,}4$ : $S$ et $D$ ne sont pas indépendants.
:::

:::question Deux événements incompatibles sont-ils indépendants ?
Non (sauf probabilité nulle) : si $A$ est réalisé, $B$ devient impossible.
:::`
      },
      {
        title: '5. Enchaîner des épreuves indépendantes',
        content: r`:::exemple
Un pâtissier réussit la cuisson (probabilité $0{,}95$) et, indépendamment, le glaçage ($0{,}8$). Les deux : $0{,}95 \times 0{,}8 = 0{,}76$.
:::

:::definition
Une **épreuve de Bernoulli** a deux issues : succès $S$, de probabilité $p$, ou échec $\overline{S}$ ($1 - p$).
:::

Une boîte sur quatre contient un jeton, indépendamment des autres. On en ouvre trois :

` + TROIS + r`

:::propriete
• **Exactement $k$ succès** : probabilité d'un chemin × **nombre de chemins**.
• **Au moins un succès** en $n$ épreuves : $1 - (1 - p)^n$, car le contraire est « aucun ».
:::

:::exemple
Pour deux jetons : $3 \times \left(\dfrac{1}{4}\right)^2 \times \dfrac{3}{4} = \dfrac{9}{64}$.
:::`
      },
      {
        title: '6. Variable aléatoire et loi',
        content: r`:::definition
Une **variable aléatoire** associe un nombre à chaque issue. Sa **loi** donne ses valeurs et leurs probabilités, de somme $1$.
:::

$X$ : nombre d'appels qu'un dépanneur reçoit en une heure.

` + LOI + r`

:::exemple
• $\{X = 2\}$ : « exactement deux appels ». $P(X = 2) = 0{,}2$.
• $\{X \leqslant 1\}$ : « au plus un appel ». $P(X \leqslant 1) = 0{,}4 + 0{,}25 = 0{,}65$.
• $\{X \geqslant 2\}$ : « au moins deux appels ». On additionne $0{,}2$ et $0{,}15$.
:::`
      },
      {
        title: '7. L\'espérance : une moyenne à long terme',
        content: r`:::definition
L'**espérance** de $X$ est $E(X) = x_1p_1 + x_2p_2 + \dots + x_kp_k$.
:::

:::exemple Le dépanneur
$0 \times 0{,}4 + 1 \times 0{,}25 + 2 \times 0{,}2 + 3 \times 0{,}15 = 1{,}1$

En $200$ heures : **environ** $200 \times 1{,}1 = 220$ appels.
:::

:::question Recevra-t-il $1{,}1$ appel dans l'heure qui vient ?
Non : $X$ est entier. L'espérance prédit une moyenne à long terme, pas **un** résultat.
:::

Le **gain algébrique** (ou bénéfice) est la somme reçue moins la somme payée. Le jeu est **équitable** si son espérance est nulle.

:::propriete Loi de Bernoulli
$X$ vaut $1$ avec la probabilité $p$, et $0$ sinon. Alors $E(X) = p$.
:::`
      },
      {
        title: '8. Simuler des échantillons',
        content: r`$36\,\%$ des clients commandent en ligne. Si on en interroge $400$, la **fréquence** observée **fluctue** autour de $0{,}36$.

~~~python
from random import random

def frequence(n):
    c = 0
    for i in range(n):
        if random() < 0.36:
            c = c + 1
    return c / n

F = [frequence(400)
     for k in range(500)]
~~~

• ~random()~ donne un nombre entre $0$ et $1$. Il est inférieur à $0{,}36$ avec la probabilité $0{,}36$.
• ~frequence(400)~ simule **un** échantillon de taille $400$. La liste ~F~ en simule $500$.

L'écart type de ~F~ est $s \approx 0{,}024$.

` + HISTO + r`

Entre les pointillés, on en compte $479$, soit $95{,}8\,\%$.`
      },
      {
        title: '9. Fréquence courante ou rare ?',
        content: r`:::propriete Constat sur les simulations
Environ $68\,\%$ des fréquences sont dans $[p - s ; p + s]$, $95\,\%$ dans $[p - 2s ; p + 2s]$, et presque toutes dans $[p - 3s ; p + 3s]$.
:::

:::exemple Avec $p = 0{,}36$ et $s = 0{,}024$
• $f = 0{,}38$ est entre $0{,}312$ et $0{,}408$ : c'est **courant**.
• $f = 0{,}44$ : l'écart à $p$, $0{,}08$, dépasse $3s$. C'est très **rare** : on doute de $p$.
:::

:::propriete Effet de la taille
$s$ est de l'ordre de $\dfrac{1}{\sqrt{n}}$. Pour diviser la dispersion par $k$, on multiplie la taille par $k^2$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Utiliser un arbre pondéré',
        example: r`$35\,\%$ des visites d'un site sont sur ordinateur ($O$). Un achat ($A$) suit $8\,\%$ d'entre elles et $4\,\%$ des autres. Calculer $P(A)$ et $P_A(O)$.`,
        steps: [
          r`**Multiplier le long des chemins.** $P(O \cap A) = 0{,}35 \times 0{,}08 = 0{,}028$ et $P(\overline{O} \cap A) = 0{,}65 \times 0{,}04 = 0{,}026$.`,
          r`**Additionner les chemins.** $P(A) = 0{,}028 + 0{,}026 = 0{,}054$.`,
          r`**Changer de groupe.** $P_A(O) = \dfrac{P(O \cap A)}{P(A)} = \dfrac{0{,}028}{0{,}054} \approx 0{,}52$.`
        ]
      },
      {
        title: 'Méthode : Retrouver une branche de l\'arbre',
        example: r`$P(A) = 0{,}2$, $P_A(B) = 0{,}65$ et $P(B) = 0{,}21$. Calculer $P_{\overline{A}}(B)$.`,
        steps: [
          r`**Soustraire le chemin connu.** $P(\overline{A} \cap B) = 0{,}21 - 0{,}2 \times 0{,}65 = 0{,}08$.`,
          r`**Diviser par la première branche.** $P_{\overline{A}}(B) = \dfrac{0{,}08}{0{,}8} = 0{,}1$.`
        ]
      },
      {
        title: 'Méthode : Tester l\'indépendance',
        example: r`$P(A) = 0{,}15$, $P(B) = 0{,}7$ et $P(A \cap B) = 0{,}105$. $A$ et $B$ sont-ils indépendants ?`,
        steps: [
          r`**Calculer le produit.** $P(A) \times P(B) = 0{,}15 \times 0{,}7 = 0{,}105$.`,
          r`**Comparer à $P(A \cap B)$.** C'est égal : $A$ et $B$ sont indépendants.`
        ]
      },
      {
        title: 'Méthode : Répéter une épreuve de Bernoulli',
        example: r`Un client sur vingt annule, indépendamment des autres. Sur trois, probabilité qu'au moins un annule ? Exactement un ?`,
        steps: [
          r`**« Au moins un » : passer par « aucun ».** Ici, $p = \dfrac{1}{20} = 0{,}05$, donc $1 - 0{,}95^3 = 0{,}142625$.`,
          r`**« Exactement un » : compter les chemins.** Il y en a trois : $3 \times 0{,}05 \times 0{,}95^2 = 0{,}135375$.`
        ]
      },
      {
        title: 'Méthode : Calculer une espérance',
        example: r`On mise $3$ €. On reçoit $25$ € avec la probabilité $0{,}04$, $5$ € avec la probabilité $0{,}2$, et rien sinon. Le jeu est-il équitable ?`,
        steps: [
          r`**Écrire la loi du gain.** On retire la mise : le gain vaut $22$, $2$ ou $-3$. La dernière probabilité est $1 - 0{,}04 - 0{,}2 = 0{,}76$.`,
          r`**Calculer.** $E(X) = 22 \times 0{,}04 + 2 \times 0{,}2 - 3 \times 0{,}76 = -1$.`,
          r`**Interpréter.** On perd en moyenne $1$ € par partie : le jeu n'est pas équitable. La mise équitable est la somme reçue en moyenne, $25 \times 0{,}04 + 5 \times 0{,}2 = 2$ €.`
        ]
      }
    ],
    traps: [
      r`Confondre $P_A(B)$ et $P_B(A)$. Le groupe de référence est écrit en indice.`,
      r`Croire qu'avec $E(X) = -1$ on perd $1$ € à chaque partie.`,
      r`Oublier de compter les chemins : « un succès sur trois » en a **trois**.`
    ],
    recap: [
      r`$P_A(B) = \dfrac{P(A \cap B)}{P(A)}$. Le long d'un chemin, on multiplie ; on additionne les chemins.`,
      r`Indépendance : $P_A(B) = P(B)$. Au moins un succès : $1 - (1 - p)^n$.`,
      r`$E(X) = x_1p_1 + \dots + x_kp_k$.`,
      r`Environ $95\,\%$ des fréquences simulées sont dans $[p - 2s ; p + 2s]$.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
