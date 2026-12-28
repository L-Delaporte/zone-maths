/**
 * Cours 6N5 : division euclidienne, division décimale, multiples et diviseurs. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, T, L } = window.MathsGenerators.atelierFigures;
  const range = (n) => [...Array(n).keys()];

  // 23 = 5 × 4 + 3 : quatre sauts de 5, puis un reste de 3
  const u = 12.4, X = (v) => v * u, arc = (a, b, h, c) => `<path d="M ${X(a)} -4 Q ${X((a + b) / 2)} ${-2 * h} ${X(b)} -4" fill="none" stroke="${c}" stroke-width="2.5"/>`;
  const SAUTS = fig('Demi-droite graduée de 0 à 25. En partant de 0, quatre sauts de 5 mènent à 5, 10, 15 et 20. Un morceau de 3, plus court, mène de 20 à 23.',
    L(0, 0, X(25) + 8, 0) + range(26).map((i) => L(X(i), i % 5 ? -3 : -6, X(i), i % 5 ? 3 : 6, { w: 1.2 })).join('')
    + range(4).map((i) => arc(5 * i, 5 * i + 5, 20, C.bleu) + T(X(5 * i + 2.5), -28, '5', { c: C.bleu, g: 700 })).join('')
    + L(X(20), 0, X(23), 0, { c: C.orange, w: 6 }) + T(X(21.5), -14, '3', { c: C.orange, g: 700 })
    + [0, 5, 10, 15, 20, 25].map((v) => T(X(v), 23, String(v), { t: 14 })).join('') + T(X(23), 23, '23', { t: 14, g: 700, c: C.orange }));

  // Divisions posées : lignes = [texte, colonne du dernier chiffre, y]
  const mot = (s, col, y, o) => [...s].reverse().map((c, i) => T(12 + 20 * (col - i), y, c, Object.assign({ t: 18 }, o))).join('');
  const POSE = fig('Division posée de 745 par 6. Le quotient 124 est écrit sous le diviseur. Sous le dividende, on lit les restes successifs : 1, puis 14 ; 2, puis 25 ; et le dernier reste, 1.',
    mot('745', 2, 0) + mot('14', 1, 28) + mot('25', 2, 56) + mot('1', 2, 84, { c: C.orange, g: 700 }) + L(68, -18, 68, 92) + T(86, 0, '6', { t: 18 }) + L(68, 9, 136, 9) + mot('124', 5.7, 30, { c: C.bleu, g: 700 })
    + T(160, 0, 'dividende et diviseur', { a: 'start', t: 14, c: C.gris }) + T(160, 30, 'quotient', { a: 'start', t: 14, c: C.bleu }) + T(160, 84, 'reste', { a: 'start', t: 14, c: C.orange }));
  const DECI = fig('Division posée de 23 par 5. Le reste 3 est suivi d\'un zéro abaissé : 30 dixièmes. Le dernier reste est 0. Le quotient est 4,6.',
    mot('23', 1, 0) + mot('3', 1, 28) + mot('0', 2, 28, { c: C.orange, g: 700 }) + mot('0', 2, 56) + L(68, -18, 68, 64) + T(86, 0, '5', { t: 18 }) + L(68, 9, 136, 9) + T(100, 30, '4,6', { t: 18, c: C.bleu, g: 700 })
    + T(150, 32, '3 unités = 30 dixièmes', { a: 'start', t: 14, c: C.orange }));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['6N5'] || {};
  window.MATHS_COURSES['6N5'] = {
    title: '6N5 : Division euclidienne, division décimale, multiples et diviseurs',
    domain: 'Nombres et Calculs',
    intro: r`Cinq amis se partagent $23$ cartes : chacun en reçoit $4$, et il en reste $3$. Les mêmes amis se partagent $23$ € : chacun reçoit $4{,}60$ €, et il ne reste rien.

**La question du chapitre :** quand faut-il s'arrêter au reste, et quand peut-on continuer après la virgule ?`,
    prerequis: [
      { id: '6N1', pour: 'connaître les unités, les dixièmes et les centièmes' },
      { id: '6N2', pour: 'arrondir un nombre décimal' },
      { id: '6N4', pour: 'multiplier, pour contrôler une division' }
    ],
    objectives: [
      'Effectuer une division euclidienne et écrire son égalité.',
      'Utiliser le quotient et le reste pour répondre à une question.',
      'Reconnaître un multiple, un diviseur.',
      'Utiliser les critères de divisibilité par $2$, $5$ et $10$.',
      'Trouver les diviseurs d\'un nombre, des diviseurs ou des multiples communs.',
      'Diviser un nombre décimal par un entier inférieur à $10$.',
      'Choisir la bonne division dans un problème.'
    ],
    keyPoints: [
      {
        title: '1. La division euclidienne',
        content: r`On distribue $23$ cartes à $5$ joueurs. À chaque tour, on donne $5$ cartes. Combien de tours complets peut-on faire ?

` + SAUTS + r`

On fait $4$ sauts de $5$. Il reste $3$ cartes : pas assez pour un autre tour.
$$23 = 5 \times 4 + 3$$

:::definition
Faire la **division euclidienne** d'un entier par un entier non nul, c'est trouver le **quotient** et le **reste**, deux entiers tels que :
• dividende $=$ diviseur $\times$ quotient $+$ reste ;
• reste $<$ diviseur.
:::

Ici, $23$ est le dividende, $5$ le diviseur, $4$ le quotient et $3$ le reste. Quand on divise par $5$, le reste est $0$, $1$, $2$, $3$ ou $4$.

:::question $23 = 5 \times 3 + 8$ est-elle l'égalité de la division euclidienne de $23$ par $5$ ?
Non. Le calcul est juste, mais $8 > 5$ : on peut encore faire un saut de $5$.
:::`
      },
      {
        title: '2. Poser la division',
        content: r`On divise $745$ par $6$, en commençant par les centaines.

` + POSE + r`

:::exemple Les étapes
• $7$ centaines : $1$ fois $6$, reste $1$. On abaisse le $4$ : $14$ dizaines.
• $14$ dizaines : $2$ fois $6$, reste $2$. On abaisse le $5$ : $25$ unités.
• $25$ unités : $4$ fois $6$, reste $1$.
Donc $745 = 6 \times 124 + 1$.
:::

Pour prévoir la taille du quotient : $6 \times 100 = 600$ et $6 \times 1\,000 = 6\,000$. Le quotient est entre $100$ et $1\,000$ : il a trois chiffres.

:::attention Le zéro au quotient
$618 = 600 + 18$, donc $618 \div 6 = 100 + 3 = 103$, et non $13$.
:::`
      },
      {
        title: '3. Que faire du reste ?',
        content: r`On range $53$ pots dans des caisses de $8$. La division donne $53 = 8 \times 6 + 5$. La réponse dépend de la **question**.

| Question | Réponse |
|:--|:--|
| Combien de caisses pleines ? | $6$, le quotient |
| Combien de pots hors des caisses pleines ? | $5$, le reste |
| Combien de caisses pour **tout** ranger ? | $6 + 1 = 7$ |
| Combien de pots manquent pour remplir la dernière caisse ? | $8 - 5 = 3$ |

:::exemple Ce qui se répète
Quel jour serons-nous $45$ jours après un mardi ? $45 = 7 \times 6 + 3$. Après $6$ semaines, c'est encore mardi. On avance de $3$ jours : vendredi.
:::`
      },
      {
        title: '4. Multiples et diviseurs',
        content: r`:::definition
Si le reste est $0$, la division « tombe juste ». Avec $63 = 9 \times 7$, on dit que :
• $63$ est un **multiple** de $9$ ;
• $63$ est **divisible** par $9$ ;
• $9$ est un **diviseur** de $63$.
:::

$63$ est aussi un multiple de $7$. Le facteur manquant dans $9 \times \ldots = 63$ est le résultat de $63 \div 9$.

:::exemple Compter des multiples
Après $0$, les multiples de $8$ sont $8$, $16$, $24$… Comme $53 = 8 \times 6 + 5$, il y en a $6$ entre $1$ et $53$.
:::

:::question $4$ est-il un multiple de $20$ ?
Non, c'est un **diviseur** de $20$, car $20 = 4 \times 5$.
:::`
      },
      {
        title: '5. Les critères par 2, 5 et 10',
        content: r`:::propriete On regarde le chiffre des unités
| Divisible par | Chiffre des unités |
|:-:|:-:|
| $2$ | $0$, $2$, $4$, $6$ ou $8$ |
| $5$ | $0$ ou $5$ |
| $10$ | $0$ |
:::

**Pourquoi ?** Prenons $3\,476$ : c'est $347$ dizaines et $6$ unités. Une dizaine se partage toujours par $2$, par $5$ et par $10$. Seules les $6$ unités décident : $3\,476$ est divisible par $2$, mais ni par $5$ ni par $10$.

:::remarque Pour aller plus loin : par 3 et par 9 (en 5e)
On additionne les chiffres. Si la somme est un multiple de $9$, le nombre est divisible par $9$. Pareil avec $3$. Pour $4\,572$ : $4 + 5 + 7 + 2 = 18$, donc $4\,572$ est divisible par $9$ et par $3$.
:::`
      },
      {
        title: '6. Diviseurs communs, multiples communs',
        content: r`Les diviseurs vont **par deux** : $28 = 1 \times 28 = 2 \times 14 = 4 \times 7$. Les diviseurs de $28$ sont donc $1$, $2$, $4$, $7$, $14$ et $28$.

:::exemple
• Les diviseurs de $20$ sont $1$, $2$, $4$, $5$, $10$ et $20$. Les diviseurs **communs** à $20$ et $28$ sont $1$, $2$ et $4$.
• Multiples de $6$ : $6$, $12$, $18$, $24$, $30$… Multiples de $10$ : $10$, $20$, $30$… Après $0$, le premier multiple **commun** est $30$. Les suivants sont ceux de $30$ : $60$, $90$…
:::`
      },
      {
        title: '7. La division décimale',
        content: r`Pour partager $23$ € entre $5$ amis, on ne s'arrête pas au reste. On change les $3$ euros restants en $30$ dixièmes.

` + DECI + r`

$30$ dixièmes partagés en $5$ donnent $6$ dixièmes. Donc $23 \div 5 = 4{,}6$. On contrôle : $5 \times 4{,}6 = 23$.

:::methode
On place la virgule au quotient **au moment d'abaisser le chiffre des dixièmes**.
:::

:::attention La division ne s'arrête pas toujours
Pour $20 \div 3$, le reste est toujours $2$ : $6{,}666\ldots$ On donne un arrondi : $20 \div 3 \approx 6{,}7$ au dixième.
:::`
      },
      {
        title: '8. Quelle division choisir ?',
        content: r`| On partage | Division | Exemple |
|:--|:--|:--|
| des objets entiers : cartes, élèves | euclidienne | $23 = 5 \times 4 + 3$ |
| ce qui se coupe : prix, longueur, masse | décimale | $23 \div 5 = 4{,}6$ |

La question compte aussi. Combien de morceaux de $5$ m dans $23$ m de corde ? On cherche un nombre **entier** de morceaux : $4$, et il reste $3$ m.`
      }
    ],
    methods: [
      {
        title: 'Méthode : Résoudre un problème de division euclidienne',
        example: r`On plante $200$ bulbes par rangées de $16$. Combien de rangées complètes ? Combien de bulbes restent ?`,
        steps: [
          r`**Écrire des multiples du diviseur.** $16 \times 10 = 160$ ; $16 \times 12 = 192$ ; $16 \times 13 = 208$.`,
          r`**Garder le plus grand qui ne dépasse pas.** C'est $192$ : le quotient est $12$.`,
          r`**Calculer le reste.** $200 - 192 = 8$, et $8 < 16$.`,
          r`**Relire la question et répondre.** $200 = 16 \times 12 + 8$ : il y a $12$ rangées complètes et il reste $8$ bulbes.`
        ]
      },
      {
        title: 'Méthode : Reconnaître un partage ou un groupement',
        example: r`**A** : on répartit $72$ élèves en $6$ équipes. **B** : on forme des équipes de $6$ avec $72$ élèves.`,
        steps: [
          r`**Chercher ce que l'on connaît.** En A, le nombre d'équipes : c'est un **partage**. En B, la taille d'une équipe : c'est un **groupement**.`,
          r`**Calculer.** Dans les deux cas, $72 \div 6 = 12$.`,
          r`**Donner le sens du résultat.** En A, $12$ élèves par équipe. En B, $12$ équipes.`
        ]
      },
      {
        title: 'Méthode : Tester la divisibilité et trouver tous les diviseurs',
        example: r`Trouver tous les diviseurs de $45$.`,
        steps: [
          r`**Commencer par $1$.** $45 = 1 \times 45$.`,
          r`**Tester $2$ et $5$ avec le chiffre des unités.** C'est $5$, donc $45$ est divisible par $5$, pas par $2$. $45 = 5 \times 9$.`,
          r`**Tester les autres par une division.** $45 = 3 \times 15$ : oui. $45 = 4 \times 11 + 1$ : non. $45 = 6 \times 7 + 3$ : non.`,
          r`**S'arrêter quand les paires se répètent.** $45 = 7 \times 6 + 3$ et $45 = 8 \times 5 + 5$ : non. Pour $9$, on retrouve $9 \times 5$.`,
          r`**Conclure.** Il y a six diviseurs : $1$, $3$, $5$, $9$, $15$ et $45$.`
        ]
      },
      {
        title: 'Méthode : Diviser un nombre décimal par un entier',
        example: r`Calculer $17{,}4 \div 4$.`,
        steps: [
          r`**Diviser les unités.** $17$ unités : $4$ fois $4$, reste $1$.`,
          r`**Placer la virgule, puis abaisser les dixièmes.** $14$ dixièmes : $3$ fois $4$, reste $2$.`,
          r`**Ajouter un zéro si le reste n'est pas nul.** $20$ centièmes : $5$ fois $4$, reste $0$.`,
          r`**Conclure et contrôler.** $17{,}4 \div 4 = 4{,}35$, car $4 \times 4{,}35 = 17{,}4$.`
        ]
      },
      {
        title: 'Méthode : Arrondir un quotient',
        example: r`Donner l'arrondi au dixième de $50 \div 7$.`,
        steps: [
          r`**Calculer un chiffre de plus.** $50 \div 7 = 7{,}14\ldots$`,
          r`**Regarder ce chiffre.** C'est $4$ : on garde les dixièmes. À partir de $5$, on ajouterait un dixième.`,
          r`**Conclure.** $50 \div 7 \approx 7{,}1$.`
        ]
      },
      {
        title: 'Méthode : Chercher un nombre à partir de ses restes',
        example: r`Un nombre est entre $30$ et $50$. Divisé par $5$, il a pour reste $2$. Divisé par $4$, il a pour reste $1$. Quel est ce nombre ?`,
        steps: [
          r`**Partir du plus grand diviseur.** Un multiple de $5$, plus $2$ : $32$, $37$, $42$ ou $47$.`,
          r`**Tester l'autre condition.** $32 = 4 \times 8$ ; $37 = 4 \times 9 + 1$ ; $42 = 4 \times 10 + 2$ ; $47 = 4 \times 11 + 3$.`,
          r`**Conclure.** Le nombre est $37$.`
        ]
      }
    ],
    traps: [
      r`Répondre $6$ caisses pour ranger $53$ pots par $8$ : les $5$ derniers pots sont oubliés.`,
      r`Confondre multiple et diviseur : $24$ est un multiple de $6$, et $6$ est un diviseur de $24$.`,
      r`Regarder le premier chiffre : $534$ commence par $5$, mais il n'est pas divisible par $5$.`,
      r`Oublier un zéro au quotient : $8{,}04 \div 4 = 2{,}01$, et non $2{,}1$.`
    ],
    recap: [
      r`Dividende $=$ diviseur $\times$ quotient $+$ reste, avec **reste $<$ diviseur**.`,
      r`Dans un problème, on relit la question avant d'utiliser le reste.`,
      r`Reste $0$ : le dividende est un **multiple** du diviseur.`,
      r`Par $2$, $5$ et $10$ : on regarde le **chiffre des unités**.`,
      r`Division décimale : on place la virgule quand on abaisse les dixièmes.`,
      r`On contrôle toujours une division par une **multiplication**.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
