/**
 * Cours N2bis : calcul littéral et factorisation. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  /** Une formule longue ne passe à la ligne qu'après un signe = : chaque membre court est mis entre accolades, sinon ses parenthèses et ses crochets. */
  const signes = (f) => f.replace(/\\[a-z]+/g, 'x').replace(/[\s{}^$]/g, '').length;
  const membre = (m) => (signes(m) < 24 ? `{${m}}` : m.replace(/\([^()]*\)(\^2)?/g, '{$&}').replace(/\[[^[\]]*\]/g, '{$&}'));
  const tenir = (s) => s.replace(/\$\$[^$]+\$\$|\$[^$]+\$/g, (f) => (f[1] === '$' || signes(f) < 12 ? f : `$${f.slice(1, -1).split(' = ').map(membre).join(' = ')}$`));
  const r = (...a) => tenir(String.raw(...a));
  const { C, fig, rect, polygone, L, T } = window.MathsGenerators.atelierFigures;
  const BLEU = { fond: C.bleu, f: 0.2, w: 1.8 }, ORANGE = { fond: C.orange, f: 0.25, w: 1.8 }, OTE = { c: C.gris, w: 1.6, d: '5 4' };
  const gros = (x, y, s, c) => T(x, y + 6, s, { t: 18, c });

  // 12x + 20 = 4(3x + 5) : deux morceaux, un seul rectangle
  const RECTANGLE = fig('Rectangle de hauteur 4, partagé en deux morceaux. Le bleu a pour largeur 3x et pour aire 12x. L\'orange a pour largeur 5 et pour aire 20. La largeur totale est 3x + 5.',
    rect(0, 0, 150, 78, BLEU) + rect(150, 0, 92, 78, ORANGE)
    + gros(75, 39, '12x', C.bleu) + gros(196, 39, '20', C.orange) + gros(75, -16, '3x') + gros(196, -16, '5') + gros(-16, 39, '4')
    + L(0, 92, 242, 92, { c: C.gris, w: 1.6 }) + L(0, 87, 0, 97, { c: C.gris, w: 1.6 }) + L(242, 87, 242, 97, { c: C.gris, w: 1.6 }) + gros(121, 110, '3x + 5'));

  // x² - 9 et (x - 3)² : ce qui reste est en bleu
  const COMPARE = fig('Deux carrés de côté x. À gauche, on enlève dans un coin un petit carré de côté 3 : l\'aire bleue qui reste est x² − 9. À droite, on enlève deux bandes de largeur 3 : il reste un carré bleu de côté x − 3, d\'aire (x − 3)².',
    rect(72, 72, 38, 38, OTE) + polygone([[0, 0], [110, 0], [110, 72], [72, 72], [72, 110], [0, 110]], BLEU)
    + gros(55, -16, 'x') + gros(-14, 55, 'x') + gros(91, 124, '3') + gros(122, 91, '3') + T(50, 148, 'x² − 9', { t: 18, c: C.bleu })
    + rect(186, 0, 110, 110, OTE) + rect(186, 0, 72, 72, BLEU)
    + gros(222, -16, 'x − 3') + gros(277, -16, '3') + T(180, 42, 'x − 3', { t: 18, a: 'end' }) + T(241, 148, '(x − 3)²', { t: 18, c: C.bleu }));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['N2bis'] || {};
  window.MATHS_COURSES['N2bis'] = {
    title: 'N2 bis : Calcul littéral et factorisation',
    domain: 'Nombres et Calculs',
    intro: r`Combien vaut $101^2 - 99^2$ ? On peut calculer les deux carrés, $10\,201$ et $9\,801$, puis les soustraire. On peut aussi répondre de tête : $2 \times 200 = 400$.

D'où viennent ce $2$ et ce $200$ ? D'une différence que l'on a écrite comme un **produit**.

**La question du chapitre :** comment transformer une somme ou une différence en produit, et à quoi ce produit sert-il ?`,
    prerequis: [
      { id: 'N2', pour: 'développer, et connaître le produit $(a - b)(a + b)$' },
      { id: '5N5', pour: 'écrire $ka + kb$ sous la forme $k(a + b)$' },
      { id: '4N4', pour: 'reconnaître les carrés parfaits jusqu\'à $144$' }
    ],
    objectives: [
      'Reconnaître une forme factorisée.',
      'Trouver un facteur commun : un nombre, $x$, ou les deux.',
      'Factoriser quand le facteur commun est une parenthèse.',
      'Factoriser une différence de deux carrés.',
      'Factoriser complètement, puis contrôler.',
      'Utiliser un produit pour calculer, résoudre ou démontrer.'
    ],
    keyPoints: [
      {
        title: '1. Factoriser, c\'est écrire un produit',
        content: r`:::idee
L'aire de ce grand rectangle s'écrit de deux façons.
:::

` + RECTANGLE + r`

On ajoute les deux morceaux : $12x + 20$. Ou on multiplie la hauteur par la largeur totale : $4(3x + 5)$. C'est la même aire, donc $12x + 20 = 4(3x + 5)$.

:::definition
**Factoriser**, c'est transformer une somme ou une différence en **produit**. C'est l'inverse de **développer**.
:::

:::methode Reconnaître un produit
On cherche la **dernière** opération du calcul. Si c'est une multiplication ou un carré, l'expression est un produit : elle est factorisée.
:::

:::question $x(x + 2) + 3$ est-elle une forme factorisée ?
Non. La dernière opération est l'addition de $3$ : c'est une somme, dont $x(x + 2)$ est un terme.
:::`
      },
      {
        title: '2. Trouver un facteur commun',
        content: r`:::propriete
$$ka + kb = k(a + b)$$
$$ka - kb = k(a - b)$$
Le nombre $k$ est un facteur des deux termes : c'est le **facteur commun**.
:::

:::exemple Un nombre, la lettre, ou les deux
$$\begin{aligned} 18x - 24 &= \bm{6} \times 3x - \bm{6} \times 4 \\ &= \bm{6}(3x - 4) \\[6pt] 5x^2 + 9x &= \bm{x} \times 5x + \bm{x} \times 9 \\ &= \bm{x}(5x + 9) \\[6pt] 14x^2 - 21x &= \bm{7x} \times 2x - \bm{7x} \times 3 \\ &= \bm{7x}(2x - 3) \end{aligned}$$
:::

:::methode Prendre le plus grand facteur commun
$6$ est le plus grand entier qui divise $18$ et $24$. Avec $2$ seulement, on aurait $2(9x - 12)$ : il resterait un facteur commun, $3$. On prend aussi $x$, s'il est dans **tous** les termes.

Avec un facteur négatif, **tous** les signes changent : $-8x + 20 = -4(2x - 5)$.
:::

:::question Pourquoi $2x + 2$ n'est-il pas égal à $2(x)$ ?
$2(x)$ vaut $2x$ : le terme $2$ a disparu. Or $2 = 2 \times 1$ : il reste $1$ dans la parenthèse, et $2x + 2 = 2(x + 1)$.
:::`
      },
      {
        title: '3. Le facteur commun est une parenthèse',
        content: r`:::idee
Une parenthèse entière peut jouer le rôle de $k$ : on la traite comme un seul nombre. Cela prépare la seconde.
:::

:::exemple Factoriser $A = (x + 4)(2x + 1) + (x + 4)(x - 6)$
On écrit le facteur commun $x + 4$ devant, et ce qui reste entre crochets :
$$\begin{aligned} A &= (x + 4)[(2x + 1) + (x - 6)] \\ &= (x + 4)(3x - 5) \end{aligned}$$
:::

:::exemple Avec un signe moins : $B = (x + 4)(2x + 1) - (x + 4)(x - 6)$
$$\begin{aligned} B &= (x + 4)[(2x + 1) - (x - 6)] \\ &= (x + 4)[2x + 1 - x + 6] \\ &= (x + 4)(x + 7) \end{aligned}$$
Le signe $-$ devant $(x - 6)$ change ses **deux** signes.
:::

:::exemple Une parenthèse seule : $C = (x - 2)(3x + 5) - (x - 2)$
$$\begin{aligned} C &= (x - 2)(3x + 5) - (x - 2) \times 1 \\ &= (x - 2)[(3x + 5) - 1] \\ &= (x - 2)(3x + 4) \end{aligned}$$
:::

:::remarque Un carré cache un facteur commun
$(x + 3)^2 + 5(x + 3) = (x + 3)[(x + 3) + 5] = (x + 3)(x + 8)$, car $(x + 3)^2 = (x + 3)(x + 3)$.
:::`
      },
      {
        title: '4. Une différence de deux carrés',
        content: r`:::propriete À savoir par cœur
Pour tous les nombres $a$ et $b$ (démontré au chapitre N2) :
$$a^2 - b^2 = (a - b)(a + b)$$
:::

:::exemple Repérer $a$ et $b$
• $x^2 - 121 = x^2 - 11^2 = (x - 11)(x + 11)$
• $25x^2 - 4 = (5x)^2 - 2^2 = (5x - 2)(5x + 2)$
• $1 - 36x^2 = 1^2 - (6x)^2 = (1 - 6x)(1 + 6x)$

Comme en seconde, $a$ peut être une parenthèse :
$$\begin{aligned} & (x + 2)^2 - 49 \\ &= [(x + 2) - 7][(x + 2) + 7] \\ &= (x - 5)(x + 9) \end{aligned}$$
:::

Ne pas confondre ces deux aires bleues :

` + COMPARE + r`

À gauche, on enlève un petit carré ; à droite, deux bandes : il reste moins de bleu.

:::question $x^2 - 9$ est-il égal à $(x - 3)^2$ ?
Non. Pour $x = 5$, on a $5^2 - 9 = 16$, mais $(5 - 3)^2 = 4$. La bonne factorisation est $(x - 3)(x + 3)$ : elle donne $2 \times 8 = 16$.
:::

:::attention
$x^2 + 9$ est une **somme** de deux carrés : cette propriété ne s'applique pas.
:::`
      },
      {
        title: '5. Aller jusqu\'au bout, puis contrôler',
        content: r`:::definition
Une factorisation est **complète** quand aucune parenthèse ne peut plus être factorisée.
:::

:::exemple Factoriser complètement $3x^2 - 75$
$$\begin{aligned} 3x^2 - 75 &= 3(x^2 - 25) \\ &= 3(x - 5)(x + 5) \end{aligned}$$
Le facteur $3$ cachait une différence de deux carrés.
:::

:::methode Contrôler une factorisation
On développe le résultat : on doit retrouver l'expression de départ.

Essayer une valeur peut révéler une erreur, mais ne prouve pas l'égalité. Avec $x = 1$ : $3 \times 1^2 - 75 = -72$ et $3 \times (-4) \times 6 = -72$.
:::`
      },
      {
        title: '6. À quoi sert un produit ?',
        content: r`:::exemple Calculer de tête
• $101^2 - 99^2 = (101 - 99)(101 + 99) = 2 \times 200 = 400$
• $37 \times 99 + 37 = 37 \times (99 + 1) = 37 \times 100 = 3\,700$
:::

:::exemple Résoudre $3x^2 - 12x = 0$
On factorise : $3x(x - 4) = 0$. Un produit est nul si et seulement si l'un au moins de ses facteurs est nul (chapitre N4) : $3x = 0$ ou $x - 4 = 0$. Les solutions sont $0$ et $4$.
:::

:::exemple Démontrer
La somme de cinq entiers qui se suivent est $n + (n + 1) + (n + 2) + (n + 3) + (n + 4)$, soit $5n + 10 = 5(n + 2)$ : c'est **toujours** un multiple de $5$.
:::

| But | Forme utile |
|:---|:---|
| résoudre une équation « … $= 0$ » | factorisée |
| montrer un multiple de $5$ | factorisée : $5 \times$ un entier |
| calculer pour $x = 0$ | développée |
| comparer deux expressions | développée et réduite |`
      }
    ],
    methods: [
      {
        title: 'Méthode : Factoriser avec un facteur commun parenthèse',
        example: r`Factoriser $F = (3x - 1)(5x + 2) - (3x - 1)(x - 6)$.`,
        steps: [
          r`**Repérer le facteur commun.** $3x - 1$ est un facteur des deux termes.`,
          r`**L'écrire devant un crochet.** $F = (3x - 1)[(5x + 2) - (x - 6)]$.`,
          r`**Supprimer les parenthèses du crochet.** Le signe $-$ change les deux signes de $x - 6$ : $F = (3x - 1)[5x + 2 - x + 6] = (3x - 1)(4x + 8)$.`,
          r`**Finir la factorisation.** $4x + 8 = 4(x + 2)$, donc $F = 4(3x - 1)(x + 2)$.`,
          r`**Contrôler avec $x = 1$.** Au départ : $2 \times 7 - 2 \times (-5) = 24$. À la fin : $4 \times 2 \times 3 = 24$.`
        ]
      },
      {
        title: 'Méthode : Factoriser avec $a^2 - b^2$ pour résoudre une équation',
        example: r`Résoudre $(3x + 1)^2 - 25 = 0$.`,
        steps: [
          r`**Reconnaître une différence de deux carrés.** $(3x + 1)^2 - 5^2$ : ici, $a = 3x + 1$ et $b = 5$.`,
          r`**Écrire le produit $(a - b)(a + b)$.** $[(3x + 1) - 5][(3x + 1) + 5] = (3x - 4)(3x + 6)$.`,
          r`**Finir la factorisation.** $3x + 6 = 3(x + 2)$. L'équation devient $3(3x - 4)(x + 2) = 0$.`,
          r`**Utiliser le produit nul.** Le facteur $3$ n'est pas nul, donc $3x - 4 = 0$ ou $x + 2 = 0$.`,
          r`**Conclure et contrôler.** Les solutions sont $-2$ et $\dfrac{4}{3}$. Pour $x = -2$ : $(-6 + 1)^2 - 25 = 25 - 25 = 0$.`
        ]
      },
      {
        title: 'Méthode : Choisir comment factoriser',
        example: r`Factoriser complètement $12x^2 + 30x$, puis $81 - x^2$, puis $5x^2 - 20$.`,
        steps: [
          r`**Chercher d'abord un facteur commun.** Il doit être dans **tous** les termes : $12x^2 + 30x = 6x(2x + 5)$.`,
          r`**Sinon, chercher une différence de deux carrés.** $81 - x^2 = 9^2 - x^2 = (9 - x)(9 + x)$.`,
          r`**Regarder encore chaque parenthèse.** $5x^2 - 20 = 5(x^2 - 4)$ : il reste une différence de deux carrés. On obtient $5(x - 2)(x + 2)$.`,
          r`**Contrôler en développant.** $5(x - 2)(x + 2) = 5(x^2 - 4) = 5x^2 - 20$.`
        ]
      },
      {
        title: 'Méthode : Calculer de tête en factorisant',
        example: r`Calculer $48 \times 103 - 48 \times 3$, puis $75^2 - 25^2$.`,
        steps: [
          r`**Chercher un facteur commun.** $48$ est dans les deux produits : $48 \times 103 - 48 \times 3 = 48 \times (103 - 3)$.`,
          r`**Sinon, reconnaître deux carrés.** $75^2 - 25^2 = (75 - 25)(75 + 25)$.`,
          r`**Finir par un produit facile.** $48 \times 100 = 4\,800$ et $50 \times 100 = 5\,000$.`
        ]
      }
    ],
    traps: [
      r`Oublier le $1$ : $9x + 9 = 9x + 9 \times 1 = 9(x + 1)$, et non $9(x)$.`,
      r`Diviser un seul terme : $10x + 15 = 5(2x + 3)$, et non $5(2x + 15)$. On divise les **deux** termes.`,
      r`Écrire $x^2 - 16 = (x - 4)^2$. C'est faux : $x^2 - 16 = (x - 4)(x + 4)$.`,
      r`Oublier un signe : $-(x - 6) = -x + 6$, et non $-x - 6$. Le $-$ change les **deux** signes.`,
      r`S'arrêter trop tôt : dans $(3x + 15)(3x - 12)$, chaque parenthèse se factorise par $3$. On écrit $9(x + 5)(x - 4)$.`
    ],
    recap: [
      r`Factoriser, c'est transformer une somme ou une différence en produit.`,
      r`$ka + kb = k(a + b)$ : on prend le plus grand facteur commun.`,
      r`Un terme égal au facteur commun laisse $1$ : $kx + k = k(x + 1)$.`,
      r`Une parenthèse peut être le facteur commun. Après un signe $-$, on garde des crochets.`,
      r`$a^2 - b^2 = (a - b)(a + b)$, à savoir par cœur.`,
      r`On factorise jusqu'au bout, puis on contrôle en développant.`,
      r`Un produit sert à résoudre « … $= 0$ », à calculer de tête et à démontrer.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
