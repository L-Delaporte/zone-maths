/**
 * Cours G1 (3e) : théorème de Thalès, réciproque, contraposée, coefficient. Format : README, « Cours ». Contenu original.
 * Sur toutes les figures : le petit triangle en bleu, le grand en orange.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, polygone, L, T, nom, cote, droit, point, code } = window.MathsGenerators.atelierFigures;
  const trait = (P, Q, o) => L(P[0], P[1], Q[0], Q[1], o);
  const entre = (P, Q, t) => [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t];
  // Le trait orange, plus large, reste visible sous le bleu : on voit que le côté [AB] va de A à B
  const grand = (...P) => polygone(P, { fond: C.orange, f: 0.1, c: C.orange, w: 5.5 });
  const petit = (...P) => polygone(P, { fond: C.bleu, f: 0.2, c: C.bleu, w: 2.4 });
  const sous = (P, s) => T(P[0], P[1] + 18, s, { g: 700 });
  const sur = (P, s) => T(P[0], P[1] - 8, s, { g: 700 });
  // Cote reportée à l'extérieur, parallèle au côté [PQ]
  const report = (P, Q, s, dedans, d, o) => {
    const l = Math.hypot(Q[0] - P[0], Q[1] - P[1]); let n = [-(Q[1] - P[1]) / l, (Q[0] - P[0]) / l];
    if ((dedans[0] - P[0]) * n[0] + (dedans[1] - P[1]) * n[1] > 0) n = [-n[0], -n[1]];
    const dec = (X, k) => [X[0] + n[0] * k, X[1] + n[1] * k], fin = { c: o.c, w: 1.6 };
    return trait(dec(P, d), dec(Q, d), fin) + trait(dec(P, d - 5), dec(P, d + 5), fin) + trait(dec(Q, d - 5), dec(Q, d + 5), fin) + cote(dec(P, d), dec(Q, d), s, dedans, o);
  };

  // Les deux configurations
  const a1 = [65, 0], b1 = [0, 120], c1 = [130, 120], m1 = entre(a1, b1, 0.5), n1 = entre(a1, c1, 0.5);
  const a2 = [246, 44], b2 = [182, 120], c2 = [310, 120], m2 = entre(a2, b2, -0.55), n2 = entre(a2, c2, -0.55);
  const CONFIGS = fig('Deux figures. À gauche, triangles emboîtés : le triangle bleu AMN est à l\'intérieur du triangle orange ABC, M est sur [AB] et N sur [AC]. À droite, papillon : le triangle bleu AMN est au-dessus du point A et le triangle orange ABC en dessous ; A est entre M et B, et entre N et C. Dans les deux cas, (MN) est parallèle à (BC).',
    grand(a1, b1, c1) + petit(a1, m1, n1) + sur(a1, 'A') + sous(b1, 'B') + sous(c1, 'C') + T(m1[0] - 14, m1[1] + 4, 'M', { g: 700 }) + T(n1[0] + 14, n1[1] + 4, 'N', { g: 700 })
    + grand(a2, b2, c2) + petit(a2, m2, n2) + T(a2[0] + 18, a2[1] + 6, 'A', { g: 700 }) + sous(b2, 'B') + sous(c2, 'C') + sur(m2, 'M') + sur(n2, 'N')
    + T(65, 164, 'Triangles emboîtés', { t: 13, g: 700 }) + T(246, 164, 'Papillon', { t: 13, g: 700 }) + T(156, 184, 'Dans les deux cas : (MN) // (BC)', { t: 13 }));

  // Pourquoi trois quotients égaux : neuf petits triangles superposables
  const a = [110, 0], b = [0, 144], c = [220, 144], P = (i, j) => [a[0] + (b[0] - a[0]) * i / 3 + (c[0] - b[0]) * j / 3, a[1] + (b[1] - a[1]) * i / 3];
  const fin = { c: C.gris, w: 1.5 };
  const PARTAGE = fig('Triangle ABC découpé en neuf petits triangles superposables par des parallèles à ses côtés. Chaque côté est partagé en trois parts égales. Le triangle bleu AMN, avec M aux deux tiers de [AB] et N aux deux tiers de [AC], contient quatre petits triangles ; [MN] compte deux petites bases et [BC] trois.',
    grand(a, b, c) + petit(a, P(2, 0), P(2, 2))
    + trait(P(1, 0), P(1, 1), fin) + trait(P(1, 0), P(3, 2), fin) + trait(P(2, 0), P(3, 1), fin) + trait(P(1, 1), P(3, 1), fin) + trait(P(2, 2), P(3, 2), fin)
    + [0, 1, 2].map((i) => code(P(i, 0), P(i + 1, 0), 1) + code(P(i, i), P(i + 1, i + 1), 2) + code(P(3, i), P(3, i + 1), 3)).join('')
    + sur(a, 'A') + sous(b, 'B') + sous(c, 'C') + T(P(2, 0)[0] - 15, P(2, 0)[1] + 4, 'M', { g: 700 }) + T(P(2, 2)[0] + 15, P(2, 2)[1] + 4, 'N', { g: 700 }));

  // Quotients égaux, ordres différents : 1 cm vaut 24 px
  const o = [100, 50], sens = (deg, l) => [o[0] + 24 * l * Math.cos(deg * Math.PI / 180), o[1] + 24 * l * Math.sin(deg * Math.PI / 180)];
  const oB = sens(28, 6), oM = sens(28, 3), oC = sens(118, 4), oN = sens(118, -2);
  const ORDRE = fig('Deux droites se coupent en A. Sur la première, M est entre A et B : AM = 3 cm et AB = 6 cm. Sur la seconde, A est entre N et C : AN = 2 cm et AC = 4 cm. Les droites (MN) et (BC), en rouge, ne sont pas parallèles.',
    trait(o, oB) + trait(oN, oC) + trait(oM, oN, { c: C.rouge, w: 3 }) + trait(oB, oC, { c: C.rouge, w: 3 }) + [o, oB, oM, oC, oN].map((X) => point(X)).join('')
    + T(o[0] - 14, o[1] + 4, 'A', { g: 700 }) + T(oB[0] + 14, oB[1] + 5, 'B', { g: 700 }) + T(oM[0] + 12, oM[1] - 6, 'M', { g: 700 }) + T(oC[0] - 14, oC[1] + 5, 'C', { g: 700 }) + T(oN[0], oN[1] - 9, 'N', { g: 700 }));

  // Méthode 1 : AB = 8, AC = 10, BC = 12, AM = 6 (1 cm vaut 20 px)
  const d = [90, 0], e = [0, 132], f = [240, 132], g = entre(d, e, 0.75), h = entre(d, f, 0.75), bleu = { c: C.bleu, g: 700 }, orange = { c: C.orange, g: 700 };
  const DIRECT = fig('Triangle orange ABC et triangle bleu AMN, M sur [AB] et N sur [AC], (MN) parallèle à (BC). AM = 6 cm, AB = 8 cm, AC = 10 cm, BC = 12 cm. AN et MN sont cherchés.',
    grand(d, e, f) + petit(d, g, h) + cote(d, g, '6 cm', h, bleu) + cote(d, h, '?', g, Object.assign({ t: 16 }, bleu)) + T(112, 90, '?', Object.assign({ t: 16 }, bleu))
    + report(d, e, '8 cm', f, 46, orange) + report(d, f, '10 cm', e, 34, orange) + T(120, 151, '12 cm', orange)
    + sur(d, 'A') + sous(e, 'B') + sous(f, 'C') + T(g[0] - 13, g[1] + 6, 'M', { g: 700 }) + T(h[0] + 13, h[1] + 2, 'N', { g: 700 }));

  // Méthode 2 : IR = 4, IT = 10, IS = 6, RS = 5 (1 cm vaut 12 px)
  const t = [39, 167], u = [189, 167], i = [54, 48], R = entre(i, t, -0.4), S = entre(i, u, -0.4);
  const PAPILLON = fig('Papillon : les droites (RT) et (SU) se coupent en I. Triangle bleu IRS au-dessus de I, triangle orange ITU en dessous. (RS) est parallèle à (TU). IR = 4 cm, IS = 6 cm, RS = 5 cm. IU et TU sont cherchés.',
    grand(i, t, u) + petit(i, R, S) + cote(R, S, '5 cm', i, bleu) + cote(i, R, '4 cm', S, bleu) + cote(i, S, '6 cm', R, bleu) + cote(i, u, '?', t, Object.assign({ t: 16 }, orange)) + T(114, 185, '?', Object.assign({ t: 16 }, orange))
    + T(i[0] - 14, i[1] + 8, 'I', { g: 700 }) + sur(R, 'R') + sur(S, 'S') + sous(t, 'T') + sous(u, 'U'));

  // Méthode 4 : bâton de 2 m, ombre de 3 m ; château d'eau de 18 m, ombre de 27 m (1 m vaut 9,6 px)
  const k = 9.6, s = [0, 173], p = [3 * k, 173], q = [3 * k, 173 - 2 * k], H = [27 * k, 173], X = H[0];
  const OMBRE = fig('Un château d\'eau et un bâton vertical sur un sol horizontal ; leurs ombres finissent au même point S. Le bâton [PQ] mesure 2 m et son ombre [SP] 3 m. L\'ombre [SH] du château d\'eau mesure 27 m et sa hauteur [HT] est cherchée. Un rayon de soleil passe par S, Q et T.',
    polygone([[X, 0], [X + 34, 25], [X + 28, 56], [X + 12, 70], [X + 12, 173], [X - 12, 173], [X - 12, 70], [X - 28, 56], [X - 34, 25]], { fond: C.gris, f: 0.16, c: C.gris, w: 1.4 })
    + grand(s, H, [X, 0]) + petit(s, p, q) + droit(H, s, [X, 0]) + cote(p, q, '2 m', s, bleu) + T(11, 190, '3 m', bleu) + report(s, H, '27 m', [X, 0], 32, orange) + T(X + 17, 118, '?', Object.assign({ t: 16, a: 'start' }, orange))
    + T(-10, 178, 'S', { g: 700 }) + T(p[0] + 10, 190, 'P', { g: 700 }) + T(q[0] - 6, q[1] - 7, 'Q', { g: 700 }) + T(X, 190, 'H', { g: 700 }) + T(X, -8, 'T', { g: 700 }));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['G1'] || {};
  window.MATHS_COURSES['G1'] = {
    title: 'G1 : Théorème de Thalès et Réciproque',
    domain: 'Espace et Géométrie',
    intro: r`Un château d'eau est trop haut pour un mètre ruban. Au soleil, on plante un bâton de $2$ m pour que les deux ombres finissent au même point. Celle du bâton mesure $3$ m, celle du château d'eau $27$ m. Ces trois longueurs suffisent pour trouver sa hauteur.

**La question du chapitre :** avec des droites parallèles, comment passer des longueurs d'un triangle à celles d'un autre ? Et comment prouver que deux droites sont parallèles ?`,
    prerequis: [
      { id: '4G2', pour: 'le théorème de Thalès et sa réciproque dans un triangle' },
      { id: '4P1', pour: 'calculer une quatrième proportionnelle' },
      { id: '4N2', pour: 'simplifier et comparer deux fractions' }
    ],
    objectives: [
      'Reconnaître une configuration de Thalès : triangles emboîtés ou papillon.',
      'Écrire les trois quotients égaux, puis calculer une longueur, même inaccessible.',
      'Utiliser un coefficient d\'agrandissement ou de réduction, même pour une aire.',
      'Prouver que deux droites sont parallèles, ou qu\'elles ne le sont pas.'
    ],
    keyPoints: [
      {
        title: '1. Reconnaître une configuration de Thalès',
        content: r`Deux droites se coupent en $A$. Deux droites **parallèles**, qui ne passent pas par $A$, les coupent. On obtient deux triangles de sommet $A$ : $AMN$ en bleu, $ABC$ en orange.

` + CONFIGS + r`

• **Triangles emboîtés** : $M$ est sur $[AB]$ et $N$ est sur $[AC]$.
• **Papillon** : $A$ est entre $M$ et $B$, et entre $N$ et $C$.

:::definition Côtés correspondants
Deux côtés se correspondent s'ils sont sur la même droite, ou s'ils sont parallèles.
:::

| Triangle $AMN$ | $AM$ | $AN$ | $MN$ |
|:---|:---:|:---:|:---:|
| Triangle $ABC$ | $AB$ | $AC$ | $BC$ |

Sur la droite $(AB)$, les côtés sont $[AM]$ et $[AB]$, et non $[MB]$.`
      },
      {
        title: '2. Trois quotients égaux',
        content: r`:::theoreme Théorème de Thalès
Les droites $(MB)$ et $(NC)$ se coupent en $A$. Si $(MN) \parallel (BC)$, alors :
$$\frac{AM}{AB} = \frac{AN}{AC} = \frac{MN}{BC}$$
:::

En haut, les côtés du triangle $AMN$ ; en bas, ceux du triangle $ABC$. On peut aussi retourner les **trois** quotients.

:::exemple
Si $\dfrac{AM}{AB} = \dfrac{3}{4}$ et $AC = 12$ cm, alors $AN$ vaut les $\dfrac{3}{4}$ de $12$ cm : $AN = 9$ cm.
:::

**Pourquoi ?** Prenons $M$ aux deux tiers de $[AB]$. Des parallèles aux côtés partagent $ABC$ en neuf petits triangles superposables.

` + PARTAGE + r`

Chaque côté de $ABC$ compte $3$ parts égales ; $AM$, $AN$ et $MN$ en comptent $2$. Les trois quotients valent $\dfrac{2}{3}$.

Dans un papillon, un demi-tour du triangle $AMN$ autour de $A$ redonne des triangles emboîtés.`
      },
      {
        title: '3. Calculer une longueur',
        content: r`:::methode
On choisit deux quotients qui contiennent trois longueurs connues. **Sur les sécantes, toutes les longueurs partent du point commun $A$.**
:::

:::exemple On connaît $MB$, et non $AB$
Dans des triangles emboîtés, $AM = 4$ cm, $MB = 2$ cm et $BC = 9$ cm. Calculer $MN$.

D'abord, $AB = 4 + 2 = 6$ cm. Ensuite, $\dfrac{4}{6} = \dfrac{MN}{9}$. Par produit en croix, $MN = \dfrac{4 \times 9}{6} = 6$ cm.
:::

:::question Pourquoi ne pas écrire $\dfrac{AM}{MB} = \dfrac{MN}{BC}$ ?
On aurait $\dfrac{4}{2} = 2$, donc $MN = 18$ cm. C'est impossible : ici, $[MN]$ est plus court que $[BC]$.
:::`
      },
      {
        title: '4. Agrandir ou réduire : le coefficient',
        content: r`:::definition Coefficient
Les trois quotients valent un même nombre $k$. On multiplie par $k$ les longueurs de $ABC$ pour obtenir celles de $AMN$. C'est une **réduction** si $k < 1$, un **agrandissement** si $k > 1$.
:::

De $AMN$ vers $ABC$, on multiplie par l'inverse, $\dfrac{1}{k}$. Quand $M$ et $N$ sont des milieux (droite des milieux), $k = \dfrac{1}{2}$.

:::propriete Angles, périmètre et aire
Les angles ne changent pas. Le périmètre est multiplié par $k$, l'aire par $k^2$.
:::

:::exemple
Sur la figure de la partie 2, $k = \dfrac{2}{3}$. Le triangle bleu contient $4$ petits triangles sur $9$ : l'aire est multipliée par $\dfrac{4}{9} = \left(\dfrac{2}{3}\right)^2$.
:::

:::remarque Lien avec les homothéties (chapitre G3)
On passe de $AMN$ à $ABC$ par une homothétie de centre $A$. Son rapport est $\dfrac{AB}{AM}$ pour des triangles emboîtés, $-\dfrac{AB}{AM}$ pour un papillon.
:::`
      },
      {
        title: '5. Parallèles ou non : comparer deux quotients',
        content: r`:::theoreme Réciproque du théorème de Thalès
Les points $A$, $M$, $B$ et les points $A$, $N$, $C$ sont alignés **dans le même ordre**. Si $\dfrac{AM}{AB} = \dfrac{AN}{AC}$, alors $(MN) \parallel (BC)$.
:::

:::contre-exemple Quotients égaux, ordres différents
$AM = 3$ cm, $AB = 6$ cm, $AN = 2$ cm et $AC = 4$ cm : les deux quotients valent $\dfrac{1}{2}$.

` + ORDRE + r`

Mais $M$ est entre $A$ et $B$, alors que $A$ est entre $N$ et $C$. Les droites rouges ne sont pas parallèles.
:::

:::propriete Contraposée du théorème de Thalès
Les points $A$, $M$, $B$ sont alignés, et les points $A$, $N$, $C$ aussi. Si $\dfrac{AM}{AB} \neq \dfrac{AN}{AC}$, alors $(MN)$ et $(BC)$ ne sont pas parallèles.
:::

On calcule les deux quotients **séparément**, sans arrondir. Les produits en croix décident : $\dfrac{3}{4} = \dfrac{6}{8}$, car $3 \times 8 = 4 \times 6$.`
      },
      {
        title: '6. Théorème, réciproque ou contraposée ?',
        content: r`| On sait | On obtient | On cite |
|:---|:---|:---|
| droites parallèles | une longueur | le théorème |
| quotients égaux, même ordre des points | droites parallèles | la réciproque |
| quotients différents | droites non parallèles | la contraposée |

:::question Un énoncé demande si $(RS)$ et $(TU)$ sont parallèles. Peut-on citer le théorème de Thalès ?
Non. Il s'utilise quand on **sait déjà** que les droites sont parallèles. Ici, on compare deux quotients.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer une longueur avec le théorème de Thalès',
        example: r`Les droites $(MB)$ et $(NC)$ se coupent en $A$, et $(MN) \parallel (BC)$. Calculer $AN$ et $MN$.

` + DIRECT,
        steps: [
          r`**Vérifier la configuration.** $A$, $M$, $B$ sont alignés, $A$, $N$, $C$ aussi, et $(MN) \parallel (BC)$.`,
          r`**Écrire les quotients égaux.** D'après le théorème de Thalès :
$$\frac{AM}{AB} = \frac{AN}{AC} = \frac{MN}{BC}$$`,
          r`**Remplacer.** $\dfrac{6}{8} = \dfrac{AN}{10} = \dfrac{MN}{12}$`,
          r`**Calculer par produit en croix.** $AN = \dfrac{6 \times 10}{8} = 7{,}5$ cm et $MN = \dfrac{6 \times 12}{8} = 9$ cm.`,
          r`**Contrôler.** $AMN$ est le petit triangle : $7{,}5 < 10$ et $9 < 12$.`
        ]
      },
      {
        title: 'Méthode : Calculer une longueur dans un papillon',
        example: r`Les droites $(RT)$ et $(SU)$ se coupent en $I$, et $(RS) \parallel (TU)$. On donne $RT = 14$ cm. Calculer $IU$ et $TU$.

` + PAPILLON,
        steps: [
          r`**Partir du point commun.** Les triangles sont $IRS$ et $ITU$. Comme $I$ est entre $R$ et $T$, $IT = 14 - 4 = 10$ cm.`,
          r`**Écrire les quotients égaux.** $(RS) \parallel (TU)$, donc d'après le théorème de Thalès : $\dfrac{IR}{IT} = \dfrac{IS}{IU} = \dfrac{RS}{TU}$`,
          r`**Remplacer, puis calculer.** $\dfrac{4}{10} = \dfrac{6}{IU} = \dfrac{5}{TU}$, donc $IU = \dfrac{10 \times 6}{4} = 15$ cm et $TU = \dfrac{10 \times 5}{4} = 12{,}5$ cm.`,
          r`**Contrôler.** $ITU$ est le grand triangle : $15 > 6$ et $12{,}5 > 5$.`
        ]
      },
      {
        title: 'Méthode : Savoir si deux droites sont parallèles',
        example: r`Les points $A$, $M$, $B$ et les points $A$, $N$, $C$ sont alignés dans le même ordre. $AM = 3{,}5$ cm, $AB = 5$ cm et $AC = 8$ cm. A-t-on $(MN) \parallel (BC)$ si $AN = 5{,}6$ cm ? Et si $AN = 5{,}5$ cm ?`,
        steps: [
          r`**Vérifier l'ordre des points.** D'après l'énoncé, c'est le même sur les deux droites.`,
          r`**Calculer les quotients séparément.** $\dfrac{AM}{AB} = \dfrac{3{,}5}{5} = 0{,}7$. Premier cas : $\dfrac{5{,}6}{8} = 0{,}7$. Second cas : $\dfrac{5{,}5}{8} = 0{,}6875$.`,
          r`**Comparer sans arrondir.** $0{,}6875 \neq 0{,}7$. Si une division ne s'arrête pas, on compare les produits en croix.`,
          r`**Conclure.** Premier cas, quotients égaux : $(MN) \parallel (BC)$, d'après la **réciproque** du théorème de Thalès. Second cas, quotients différents : les droites ne sont pas parallèles, d'après la **contraposée**.`
        ]
      },
      {
        title: 'Méthode : Mesurer une hauteur avec une ombre',
        example: r`Un bâton $[PQ]$ et un château d'eau $[HT]$ ont des ombres qui finissent au même point $S$. Calculer la hauteur $HT$.

` + OMBRE,
        steps: [
          r`**Vérifier la configuration.** Le bâton et le château d'eau sont verticaux, donc $(PQ) \parallel (HT)$. $S$, $P$, $H$ sont alignés sur le sol ; $S$, $Q$, $T$ sur un rayon de soleil.`,
          r`**Écrire les quotients utiles.** $\dfrac{SP}{SH} = \dfrac{PQ}{HT}$, soit $\dfrac{3}{27} = \dfrac{2}{HT}$.`,
          r`**Calculer et conclure.** $HT = \dfrac{27 \times 2}{3} = 18$ m. C'est $9$ fois le bâton, comme pour les ombres.`
        ]
      }
    ],
    traps: [
      r`**Écrire $\dfrac{AM}{MB} = \dfrac{MN}{BC}$.** $[MB]$ n'est pas un côté de triangle : on part du point commun, avec $\dfrac{AM}{AB}$.`,
      r`**Retourner un seul quotient**, comme dans $\dfrac{AM}{AB} = \dfrac{AC}{AN}$. Le même triangle reste en haut partout.`,
      r`**Oublier l'ordre des points dans la réciproque.** Des quotients égaux ne suffisent pas : on écrit que les points sont alignés dans le même ordre.`,
      r`**Utiliser la réciproque avec $\dfrac{AM}{AB} = \dfrac{MN}{BC}$.** Cette égalité ne prouve rien : il faut $AN$ et $AC$, sur l'autre sécante.`,
      r`**Comparer des quotients arrondis.** $\dfrac{4}{7}$ et $\dfrac{5}{9}$ s'arrondissent à $0{,}6$. Pourtant ils diffèrent : $4 \times 9 = 36$ et $7 \times 5 = 35$.`
    ],
    recap: [
      r`Deux sécantes en $A$ et deux droites parallèles : $\dfrac{AM}{AB} = \dfrac{AN}{AC} = \dfrac{MN}{BC}$.`,
      r`Un triangle en haut, l'autre en bas. Sur les sécantes, on part de $A$.`,
      r`Coefficient $k$ : périmètre multiplié par $k$, aire par $k^2$.`,
      r`Parallèles connues : théorème. Quotients égaux, même ordre : réciproque. Quotients différents : contraposée.`
    ],
    flashcards: avant.flashcards
  };
})();
