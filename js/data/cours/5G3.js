/**
 * Cours 5G3 : angles et parallélisme, somme des angles d'un triangle. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 * Dans toutes les figures, deux angles de la même couleur forment une paire.
 */
(function () {
  const r = String.raw;
  const { C, fig, polygone, L, T, point, nom, code, droit, plan } = window.MathsGenerators.atelierFigures;
  const PI = Math.PI / 180, trait = (A, B, o) => L(A[0], A[1], B[0], B[1], o);
  /** Point à la distance d de P, dans la direction a (en degrés, sens direct, y vers le haut) */
  const dir = (P, a, d) => [P[0] + d * Math.cos(a * PI), P[1] - d * Math.sin(a * PI)];
  /** Angle colorié de sommet S, entre les directions a et b ; t : sa mesure, écrite devant l'arc */
  const coin = (S, a, b, c, t = '', R = 22) => {
    const arc = Array.from({ length: 13 }, (_, k) => dir(S, a + (b - a) * k / 12, R)), m = (a + b) / 2, D = R + 8 + Math.abs(Math.cos(m * PI)) * t.length * 3.8, P = dir(S, m, D);
    return polygone([S, ...arc], { fond: c, f: 0.32, c, w: 1.6 }) + (t ? T(P[0], P[1] + 5, t, { c, t: 14, g: 700, h: 1 }) : '');
  };
  const direction = (S, P) => (Math.atan2(S[1] - P[1], P[0] - S[0]) / PI + 360) % 360;
  /** Angle PSQ colorié, d'après ses trois points */
  const coinDe = (P, S, Q, c, t, R) => { const a = direction(S, P); let b = direction(S, Q); if (b - a > 180) b -= 360; if (a - b > 180) b += 360; return coin(S, Math.min(a, b), Math.max(a, b), c, t, R); };
  /**
   * Droites (d) et (d'), d'inclinaisons a1 et a2, coupées en A et en B par une sécante d'inclinaison s ; milieu en x.
   * marques : [point, position, couleur, texte], position 1 à 4 dans le sens direct à partir du côté droit de la droite.
   */
  const paire = (x, { h = 74, s = 62, a1 = 0, a2 = 0, l = 66, marques = [], noms = true, plus = () => '' }) => {
    const k = h / 2 / Math.tan(s * PI), P = { A: [x + k, 0], B: [x - k, h] }, a = { A: a1, B: a2 };
    const secteur = (p, q) => [[a[p], s], [s, 180 + a[p]], [180 + a[p], 180 + s], [180 + s, 360 + a[p]]][q - 1];
    const d = (p) => [dir([x, P[p][1]], 180 + a[p], l), dir([x, P[p][1]], a[p], l)], bout = (p, t) => T(d(p)[1][0] + 4, d(p)[1][1] - 7, t, { t: 13, a: 'end' });
    // la droite passe par P[p] : on la prolonge à partir de ce point
    const tr = (p) => trait(dir(P[p], 180 + a[p], l + (P[p][0] - x)), dir(P[p], a[p], l - (P[p][0] - x)));
    return marques.map(([p, q, c, t]) => coin(P[p], ...secteur(p, q), c, t)).join('') + tr('A') + tr('B') + trait(dir(P.A, s, 34), dir(P.B, 180 + s, 34)) + (noms ? bout('A', '(d)') + bout('B', '(d\')') : '') + plus(P);
  };

  // Deux droites sécantes : deux paires d'angles opposés
  const OPPOSES = fig('Deux droites se coupent en O. Elles forment quatre angles. En bleu, deux angles face à face, de 40 degrés chacun. En orange, les deux autres angles, face à face, de 140 degrés chacun. Un angle bleu et un angle orange côte à côte forment un angle plat.',
    coin([0, 0], -20, 20, C.bleu, '40°', 34) + coin([0, 0], 160, 200, C.bleu, '40°', 34) + coin([0, 0], 20, 160, C.orange, '140°', 20) + coin([0, 0], 200, 340, C.orange, '140°', 20)
    + trait(dir([0, 0], 200, 110), dir([0, 0], 20, 110)) + trait(dir([0, 0], 160, 110), dir([0, 0], 340, 110)) + point([0, 0]));

  // Les deux paires à reconnaître, avec des droites qui ne sont pas parallèles
  const POSITIONS = fig('Deux dessins des mêmes droites (d) et (d\'), non parallèles, coupées par une sécante. À gauche, deux angles alternes-internes en bleu : ils sont entre les deux droites, l\'un à gauche de la sécante, l\'autre à droite. À droite, deux angles correspondants en orange : ils sont tous les deux au-dessus de leur droite, à droite de la sécante.',
    paire(76, { a1: 6, a2: -6, marques: [['A', 3, C.bleu], ['B', 1, C.bleu]] }) + paire(244, { a1: 6, a2: -6, marques: [['A', 1, C.orange], ['B', 1, C.orange]] })
    + T(76, 128, 'alternes-internes', { c: C.bleu }) + T(244, 128, 'correspondants', { c: C.orange }));

  // Droites parallèles : le demi-tour autour du milieu échange les deux angles
  const DEMI_TOUR = fig('Deux droites parallèles (d) et (d\') coupées par une sécante en A et en B. Le point I est le milieu de [AB] : les deux moitiés portent le même codage. Les deux angles alternes-internes, en bleu, mesurent 62 degrés chacun.',
    paire(150, { h: 96, l: 120, marques: [['A', 3, C.bleu, '62°'], ['B', 1, C.bleu, '62°']], plus: ({ A, B }) => { const I = [150, 48]; return code(A, I, 2, { c: C.vert }) + code(I, B, 2, { c: C.vert }) + point(A) + point(B) + point(I, C.vert) + T(A[0] + 15, A[1] + 18, 'A') + T(B[0] - 15, B[1] - 8, 'B') + T(165, 54, 'I', { c: C.vert }); } }));

  // Mêmes positions, mesures différentes
  const SANS = fig('Deux droites non parallèles coupées par une sécante. Les deux angles alternes-internes, en bleu, mesurent 55 degrés et 75 degrés.',
    paire(150, { h: 96, s: 65, a1: 10, a2: -10, l: 120, marques: [['A', 3, C.bleu, '55°'], ['B', 1, C.bleu, '75°']] }));

  // Somme des angles : la parallèle à (BC) passant par A
  const SOMME = (() => {
    const P = plan({ B: [0, 0], C: [7, 0], A: [2.7, 3.5] }, 250, 130), { A, B, C: K } = P, M = [A[0] - 100, A[1]], N = [A[0] + 145, A[1]];
    return fig('Triangle ABC et droite (MN), parallèle à (BC), qui passe par A. En bleu, l\'angle B du triangle et l\'angle MAB, de même mesure. En rouge, l\'angle C du triangle et l\'angle NAC, de même mesure. En orange, l\'angle A du triangle. Autour de A, les angles bleu, orange et rouge forment un angle plat.',
      coinDe(A, B, K, C.bleu, '', 28) + coinDe(M, A, B, C.bleu, '', 28) + coinDe(A, K, B, C.rouge, '', 34) + coinDe(N, A, K, C.rouge, '', 34) + coinDe(B, A, K, C.orange, '', 24)
      + trait(M, N, { d: '7 4' }) + polygone([A, B, K], {}) + point(M) + point(N) + T(M[0], M[1] - 9, 'M') + T(A[0], A[1] - 9, 'A') + T(N[0], N[1] - 9, 'N') + T(B[0] - 4, B[1] + 18, 'B') + T(K[0] + 4, K[1] + 18, 'C'));
  })();

  // Trois triangles particuliers
  const PARTICULIERS = (() => {
    const V = { c: C.vert }, tri = (x, m, S, texte, plus) => { const P = S.map(([a, b]) => [x + a, b]); return polygone(P, { fond: C.bleu, f: 0.08, c: C.encre }) + plus(P) + T(x + m, 118, texte, { t: 12 }); };
    return fig('Trois triangles codés. À gauche, un triangle isocèle : deux côtés égaux, et les deux angles à la base mesurent 65 degrés. Au milieu, un triangle équilatéral : trois côtés égaux et trois angles de 60 degrés. À droite, un triangle rectangle isocèle : un angle droit, deux côtés égaux et deux angles de 45 degrés.',
      tri(0, 40, [[40, 9], [0, 95], [80, 95]], 'isocèle', ([A, B, K]) => coinDe(A, B, K, C.bleu, '65°', 14) + coinDe(A, K, B, C.bleu, '65°', 14) + code(A, B, 1, V) + code(A, K, 1, V))
      + tri(94, 50, [[50, 8.4], [0, 95], [100, 95]], 'équilatéral', ([A, B, K]) => coinDe(A, B, K, C.bleu, '60°', 14) + coinDe(A, K, B, C.bleu, '60°', 14) + coinDe(B, A, K, C.bleu, '60°', 24) + code(A, B, 2, V) + code(A, K, 2, V) + code(B, K, 2, V))
      + tri(210, 45, [[0, 5], [0, 95], [90, 95]], 'rectangle isocèle', ([A, B, K]) => coinDe(B, A, K, C.bleu, '45°', 36) + coinDe(A, K, B, C.bleu, '45°', 22) + droit(B, A, K) + code(A, B, 1, V) + code(B, K, 1, V)));
  })();

  // Méthodes
  const CORRESPOND = fig('Deux droites parallèles (d) et (d\') coupées par une sécante. Sur (d), au-dessus et à gauche de la sécante, un angle de 118 degrés. Sur (d\'), à la même place, un angle orange sans mesure. À côté de lui, au-dessus de (d\') et à droite de la sécante, un angle marqué x.',
    paire(150, { h: 90, l: 120, marques: [['A', 2, C.orange, '118°'], ['B', 2, C.orange], ['B', 1, C.vert, 'x']] }));
  const PREUVE = fig('Deux droites (d) et (d\') coupées par une sécante. Sur (d), au-dessous et à droite de la sécante, un angle de 128 degrés. Sur (d\'), au-dessus et à droite de la sécante, un angle de 52 degrés.',
    paire(150, { h: 90, s: 52, l: 125, marques: [['A', 4, C.vert, '128°'], ['B', 1, C.bleu, '52°']] }));
  const ENCHAINE = (() => {
    const P = plan({ A: [0, 4], B: [6.2, 4], C: [0.6, 0], D: [7, 0] }, 230, 125), q = Object.assign({}, P), pro = 24;
    return fig('Les droites (AB) et (CD) sont parallèles, (AB) en haut. La sécante (BC) descend de B vers la gauche. L\'angle ABC, en bleu, mesure 35 degrés. L\'angle BCD, en bleu, est alterne-interne avec lui. Dans le triangle BCD, l\'angle en D mesure 79 degrés, et l\'angle CBD est marqué d\'un point d\'interrogation.',
      coinDe(q.A, q.B, q.C, C.bleu, '35°', 28) + coinDe(q.B, q.C, q.D, C.bleu, '', 28) + coinDe(q.B, q.D, q.C, C.rouge, '79°', 18) + coinDe(q.C, q.B, q.D, C.vert, '?', 20)
      + L(q.A[0] - 10, q.A[1], q.B[0] + pro, q.B[1]) + L(q.C[0] - pro, q.C[1], q.D[0] + 10, q.D[1]) + trait(q.B, q.C) + trait(q.B, q.D)
      + T(q.A[0], q.A[1] - 9, 'A') + T(q.B[0], q.B[1] - 9, 'B') + T(q.C[0], q.C[1] + 20, 'C') + T(q.D[0], q.D[1] + 20, 'D') + point(q.A));
  })();
  const COUDE = (() => {
    const a = 40, b = 30, h = 116, W = h / (Math.tan(a * PI) + Math.tan(b * PI)), A = [40, 0], M = [40 + W, W * Math.tan(a * PI)], B = [40, h], X = 250;
    return fig('Deux droites parallèles (d) et (d\'), et un point M entre elles. A est sur (d), B est sur (d\'). L\'angle en A, entre (d) et [AM], mesure 40 degrés. L\'angle en B, entre (d\') et [BM], mesure 30 degrés. En pointillés, la parallèle à (d) passant par M partage l\'angle AMB en un angle bleu et un angle rouge.',
      coin(A, -a, 0, C.bleu, '40°', 30) + coin(B, 0, b, C.rouge, '30°', 30) + coin(M, 180 - a, 180, C.bleu, '', 30) + coin(M, 180, 180 + b, C.rouge, '', 30)
      + L(0, 0, X, 0) + L(0, h, X, h) + L(0, M[1], X, M[1], { d: '6 4', c: C.gris }) + trait(A, M) + trait(B, M) + point(A) + point(B) + point(M)
      + T(A[0], -10, 'A') + T(B[0], h + 19, 'B') + T(M[0] + 12, M[1] - 8, 'M') + T(X, -8, '(d)', { t: 13, a: 'end' }) + T(X, h - 8, '(d\')', { t: 13, a: 'end' }));
  })();

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['5G3'] || {};
  window.MATHS_COURSES['5G3'] = {
    title: '5G3 : Angles et parallélisme (alternes-internes)',
    domain: 'Espace et Géométrie',
    intro: r`Une menuisière a tracé deux longues lignes sur un mur. Sont-elles parallèles ? Elle ne peut pas les prolonger. Elle pose une latte en travers et mesure **deux angles**.

**La question du chapitre :** comment deux angles peuvent-ils prouver que deux droites sont parallèles ? Et comment calculer un angle sans rapporteur ?`,
    prerequis: [
      { id: '6G3', pour: 'nommer et mesurer un angle, connaître sa bissectrice' },
      { id: '6G4', pour: 'reconnaître un triangle isocèle, équilatéral ou rectangle' },
      { id: '5G2', pour: 'savoir ce que conserve un demi-tour' }
    ],
    objectives: [
      'Reconnaître des angles opposés, supplémentaires, alternes-internes ou correspondants.',
      'Calculer un angle grâce à des parallèles, en justifiant chaque étape.',
      'Démontrer que deux droites sont parallèles, ou qu\'elles ne le sont pas.',
      'Démontrer que la somme des angles d\'un triangle est 180°, et s\'en servir.',
      'Connaître les angles des triangles particuliers et des équerres.'
    ],
    keyPoints: [
      {
        title: '1. Deux droites qui se coupent',
        content: r`Un angle **nul** mesure $0^\circ$, un angle **droit** $90^\circ$, un angle **plat** $180^\circ$, un angle **plein** $360^\circ$. Un angle **aigu** est plus petit que l'angle droit. Un angle **obtus** est entre le droit et le plat.

:::definition Quatre mots pour deux angles
• **Adjacents** : même sommet, un côté commun, et placés de part et d'autre de ce côté.
• **Supplémentaires** : leur somme est $180^\circ$.
• **Complémentaires** : leur somme est $90^\circ$.
• **Opposés par le sommet** : face à face, quand deux droites se coupent.
:::

` + OPPOSES + r`

:::propriete Angles opposés par le sommet
Deux angles opposés par le sommet ont la **même mesure**.
:::

:::exemple Pourquoi ?
Chaque angle bleu forme un angle plat avec le même angle orange. Ils mesurent donc tous les deux $180^\circ - 140^\circ = 40^\circ$.
:::`
      },
      {
        title: '2. Deux droites et une sécante',
        content: r`Une droite qui coupe les deux droites $(d)$ et $(d')$ s'appelle une **sécante**. Elle forme huit angles. Deux sortes de paires sont utiles.

` + POSITIONS + r`

:::definition Alternes-internes, correspondants
| | Alternes-internes | Correspondants |
| --- | --- | --- |
| Entre les deux droites ? | tous les deux | un seul |
| Côté de la sécante | un de chaque côté | le même côté |
| On voit | un « Z » | un « F » |
:::

:::question Deux angles alternes-internes ont-ils toujours la même mesure ?
Non. Ces mots donnent la **place** des angles, pas leur mesure. Sur la figure ci-dessus, $(d)$ et $(d')$ ne sont pas parallèles : les angles bleus sont différents.
:::`
      },
      {
        title: '3. Droites parallèles : les angles sont égaux',
        content: r`$(d) \parallel (d')$ se lit « $(d)$ est parallèle à $(d')$ ».

:::propriete Pour calculer un angle
**Si** deux droites sont **parallèles**, **alors** une sécante forme avec elles des angles alternes-internes de même mesure. Les angles correspondants ont aussi la même mesure.
:::

` + DEMI_TOUR + r`

:::demonstration Pourquoi ? Avec un demi-tour
1. On fait un demi-tour autour de $I$, le milieu de $[AB]$. Le point $A$ arrive en $B$.
2. La sécante passe par $I$ : elle revient sur elle-même.
3. L'image de $(d)$ est une parallèle à $(d)$ qui passe par $B$ : c'est $(d')$.
4. Un angle bleu arrive donc sur l'autre. Or un demi-tour conserve les angles : ils ont la même mesure.
5. Un angle correspondant est opposé par le sommet à l'un des angles bleus : il a lui aussi la même mesure.
:::

Sans droites parallèles, l'égalité est fausse :

` + SANS
      },
      {
        title: '4. Angles égaux : les droites sont parallèles',
        content: r`La menuisière fait le chemin inverse : elle part des deux angles.

:::propriete Pour démontrer un parallélisme (réciproque)
**Si** deux droites coupées par une sécante forment deux angles alternes-internes **de même mesure**, **alors** ces droites sont **parallèles**. C'est vrai aussi avec deux angles correspondants.
:::

:::exemple Deux angles alternes-internes
• $74^\circ$ et $74^\circ$ : les lignes sont parallèles.
• $74^\circ$ et $71^\circ$ : elles ne le sont pas. Si elles l'étaient, les angles seraient égaux.
:::

:::methode Quelle phrase citer ?
| Je sais que… | J'en déduis que… |
| --- | --- |
| les droites sont parallèles | les angles sont égaux (partie 3) |
| les angles sont égaux | les droites sont parallèles (partie 4) |
:::

:::demonstration Pourquoi la réciproque est-elle vraie ?
1. On refait le demi-tour autour de $I$. L'image de $(d)$ passe par $B$ et elle est parallèle à $(d)$.
2. Cette image forme avec la sécante le même angle que $(d')$, du même côté : c'est donc $(d')$. Elle est bien parallèle à $(d)$.
:::`
      },
      {
        title: '5. La somme des angles d\'un triangle',
        content: r`On découpe les trois coins d'un triangle en papier. Côte à côte, ils semblent former un angle plat. Est-ce vrai pour **tous** les triangles ?

:::propriete Somme des angles
Dans tout triangle, la somme des trois angles est $180^\circ$.
$$\widehat{A} + \widehat{B} + \widehat{C} = 180^\circ$$
:::

` + SOMME + r`

:::demonstration À savoir refaire
1. On trace la parallèle à $(BC)$ qui passe par $A$. On y place $M$ et $N$, comme sur la figure.
2. Les angles bleus $\widehat{MAB}$ et $\widehat{ABC}$ sont alternes-internes. Les droites sont parallèles : ils sont égaux.
3. De même, les angles rouges $\widehat{NAC}$ et $\widehat{ACB}$ sont égaux.
4. Les points $M$, $A$ et $N$ sont alignés : en $A$, les trois angles forment un angle plat, $180^\circ$.
5. On remplace chaque angle par son égal : $\widehat{ABC} + \widehat{BAC} + \widehat{ACB} = 180^\circ$.
:::

:::exemple
Un triangle a deux angles de $80^\circ$ et $36^\circ$. Le troisième mesure $180^\circ - 116^\circ = 64^\circ$.
:::

:::question Un triangle peut-il avoir deux angles obtus ?
Non. À eux deux, ils dépasseraient déjà $180^\circ$.
:::`
      },
      {
        title: '6. Les triangles particuliers',
        content: PARTICULIERS + r`

:::propriete Leurs angles
• **Isocèle** : les deux angles **à la base** ont la même mesure. La base est le côté opposé au sommet principal.
• **Équilatéral** : trois angles de $60^\circ$, car $180 \div 3 = 60$.
• **Rectangle** : les deux angles aigus sont complémentaires, car il reste $180^\circ - 90^\circ = 90^\circ$.
• **Rectangle isocèle** : deux angles aigus de $45^\circ$.
:::

:::propriete Reconnaître un triangle isocèle
Si un triangle a deux angles de même mesure, alors il est isocèle. Son sommet principal est le sommet du troisième angle.
:::

:::exemple Les deux équerres
Une équerre a pour angles $45^\circ$, $45^\circ$ et $90^\circ$. L'autre a $30^\circ$, $60^\circ$ et $90^\circ$ : c'est la moitié d'un triangle équilatéral.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer le troisième angle d\'un triangle',
        example: r`Dans le triangle $RST$, $\widehat{R} = 47^\circ$ et $\widehat{S} = 72^\circ$. Calculer $\widehat{T}$.`,
        steps: [
          r`**Additionner les deux angles connus.** $47^\circ + 72^\circ = 119^\circ$.`,
          r`**Retirer cette somme de $180^\circ$.** $\widehat{T} = 180^\circ - 119^\circ = 61^\circ$.`,
          r`**Contrôler.** $47 + 72 + 61 = 180$.`
        ]
      },
      {
        title: 'Méthode : Calculer les angles d\'un triangle isocèle',
        example: r`$KLM$ est isocèle en $K$. Calculer ses angles si $\widehat{K} = 52^\circ$, puis si $\widehat{L} = 52^\circ$.`,
        steps: [
          r`**Repérer les angles égaux.** Le sommet principal est $K$ : ce sont $\widehat{L}$ et $\widehat{M}$.`,
          r`**Si l'on connaît $\widehat{K}$, partager le reste en deux.** $180^\circ - 52^\circ = 128^\circ$, puis $128^\circ \div 2 = 64^\circ$ pour $\widehat{L}$ et pour $\widehat{M}$.`,
          r`**Si l'on connaît $\widehat{L}$, le compter deux fois.** $\widehat{M} = 52^\circ$ et $\widehat{K} = 180^\circ - 2 \times 52^\circ = 76^\circ$.`
        ]
      },
      {
        title: 'Méthode : Calculer un angle grâce à des parallèles',
        example: r`$(d) \parallel (d')$. Calculer l'angle $x$.` + CORRESPOND,
        steps: [
          r`**Chercher un angle égal à l'angle connu.** Les angles orange sont correspondants et $(d) \parallel (d')$ : ils mesurent tous les deux $118^\circ$.`,
          r`**Passer à l'angle demandé.** $x$ et l'angle orange de $(d')$ forment un angle plat : $x = 180^\circ - 118^\circ = 62^\circ$.`,
          r`**Contrôler.** $118 + 62 = 180$, et $x$ est bien un angle aigu.`
        ]
      },
      {
        title: 'Méthode : Démontrer que deux droites sont parallèles',
        example: r`Les droites $(d)$ et $(d')$ sont-elles parallèles ?` + PREUVE,
        steps: [
          r`**Chercher une paire connue.** Les angles marqués ne sont ni alternes-internes, ni correspondants. On calcule donc l'angle voisin de $128^\circ$, à gauche de la sécante : $180^\circ - 128^\circ = 52^\circ$.`,
          r`**Écrire ce que l'on sait.** « Cet angle et l'angle de $52^\circ$ sont alternes-internes et de même mesure. »`,
          r`**Citer la réciproque.** « Or, si deux angles alternes-internes ont la même mesure, alors les droites sont parallèles. »`,
          r`**Conclure.** « Donc $(d) \parallel (d')$. » Avec deux mesures différentes, elles ne seraient pas parallèles.`
        ]
      },
      {
        title: 'Méthode : Enchaîner deux étapes en justifiant',
        example: r`$(AB) \parallel (CD)$. Calculer $\widehat{CBD}$.` + ENCHAINE,
        steps: [
          r`**Chercher ce qui manque.** Dans le triangle $BCD$, on connaît un seul angle. Il en faut un deuxième : $\widehat{BCD}$.`,
          r`**Justifier la première étape.** $\widehat{ABC}$ et $\widehat{BCD}$ sont alternes-internes et $(AB) \parallel (CD)$, donc $\widehat{BCD} = 35^\circ$.`,
          r`**Justifier la deuxième étape et conclure.** La somme des angles du triangle $BCD$ est $180^\circ$, donc $\widehat{CBD} = 180^\circ - 114^\circ = 66^\circ$.`
        ]
      },
      {
        title: 'Méthode : Ajouter une parallèle',
        example: r`$(d) \parallel (d')$. Calculer $\widehat{AMB}$.` + COUDE,
        steps: [
          r`**Tracer la parallèle à $(d)$ qui passe par $M$.** Elle est aussi parallèle à $(d')$. Elle partage $\widehat{AMB}$ en deux.`,
          r`**Utiliser deux paires d'angles alternes-internes.** L'angle bleu en $M$ mesure $40^\circ$, l'angle rouge en $M$ mesure $30^\circ$.`,
          r`**Additionner.** $\widehat{AMB} = 40^\circ + 30^\circ = 70^\circ$.`
        ]
      }
    ],
    traps: [
      r`Écrire « alternes-internes, **donc** égaux ». Il manque une condition : les droites doivent être **parallèles**.`,
      r`Citer la mauvaise phrase. Pour **prouver** un parallélisme, on part des angles égaux, pas des droites parallèles.`,
      r`Dire « ça se voit sur la figure ». Il faut des mesures données et une propriété.`,
      r`Croire que mesurer un triangle démontre la somme $180^\circ$. Une mesure est approchée et ne vaut que pour **un** triangle.`,
      r`Confondre complémentaires (somme $90^\circ$) et supplémentaires (somme $180^\circ$).`,
      r`Se tromper d'angles égaux dans un triangle isocèle : ils sont **à la base**.`
    ],
    recap: [
      r`Deux angles **opposés par le sommet** ont la même mesure.`,
      r`**Alternes-internes** : entre les droites, un de chaque côté de la sécante. **Correspondants** : du même côté, à la même place.`,
      r`Droites parallèles : angles alternes-internes égaux, angles correspondants égaux.`,
      r`Angles alternes-internes (ou correspondants) égaux : droites parallèles.`,
      r`Dans tout triangle, la somme des angles est $180^\circ$.`,
      r`Triangle isocèle : deux angles égaux à la base. Équilatéral : trois angles de $60^\circ$.`,
      r`Triangle rectangle : la somme des deux angles aigus est $90^\circ$.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
