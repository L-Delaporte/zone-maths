/**
 * Cours 6G3 : angles, rapporteur, bissectrice. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 * Dans toutes les figures, les angles sont en degrés, comptés à partir de la droite et vers le haut.
 */
(function () {
  const r = String.raw;
  const { C, fig, ligne, L, T, R, point, code, droit, polygone } = window.MathsGenerators.atelierFigures;
  const G7 = { g: 700 };
  const suite = (n, f) => Array.from({ length: n }, (_, k) => f(k));
  /** Point à la distance d de S, dans la direction a */
  const P = (S, d, a) => [S[0] + d * Math.cos(a * Math.PI / 180), S[1] - d * Math.sin(a * Math.PI / 180)];
  const trait = (A, B, o) => L(A[0], A[1], B[0], B[1], o);
  const rayon = (S, d, a, o = { w: 2.4 }) => trait(S, P(S, d, a), o);
  const arc = (S, d, a, b, o) => ligne(suite(25, (k) => P(S, d, a + (b - a) * k / 24)), o);
  const part = (S, d, a, b, c) => polygone([S, ...suite(25, (k) => P(S, d, a + (b - a) * k / 24))], { fond: c, c: c, f: 0.22, w: 1.4 });
  const mot = (S, d, a, s, o) => { const A = P(S, d, a); return T(A[0], A[1] + 5, s, o); };

  /** Rapporteur : graduation extérieure (zéro à droite) et graduation intérieure, en bleu (zéro à gauche) */
  const rapporteur = (S) => polygone([[S[0] + 158, S[1] + 14], ...suite(37, (k) => P(S, 158, 5 * k)), [S[0] - 158, S[1] + 14]], { fond: C.gris, c: C.gris, f: 0.07, w: 1.3 })
    + suite(37, (k) => trait(P(S, k % 2 ? 100 : 95, 5 * k), P(S, 107, 5 * k), { c: C.gris, w: k % 2 ? 1 : 1.7 })).join('')
    + suite(19, (k) => mot(S, 145, 10 * k, 10 * k, { t: 12 }) + mot(S, 121, 10 * k, 180 - 10 * k, { t: 12, c: C.bleu })).join('');

  const VOCABULAIRE = (() => {
    const O = [0, 100];
    return fig('Angle de sommet B. Ses deux côtés sont les demi-droites [BA) et [BC), qui partent de B. L\'ouverture entre les deux est coloriée.',
      part(O, 42, 0, 50, C.vert) + rayon(O, 190, 0) + rayon(O, 150, 50) + point(O) + point(P(O, 110, 50)) + point(P(O, 130, 0))
      + T(-14, 106, 'B', G7) + T(56, 12, 'A', G7) + T(130, 122, 'C', G7) + T(-30, 80, 'sommet', { c: C.violet, t: 14 }) + T(132, 4, 'côté [BA)', { c: C.bleu, t: 14 }) + T(192, 90, 'côté [BC)', { c: C.bleu, t: 14 }) + T(64, 82, 'angle', { c: C.vert, t: 14 }));
  })();

  const LONGUEURS = (() => {
    const A = [0, 90], B = [170, 90], un = (S, d) => part(S, 26, 0, 40, C.vert) + rayon(S, d, 0) + rayon(S, d, 40) + point(S);
    return fig('Deux angles de même ouverture, 40 degrés. Le premier a des côtés courts, le deuxième a des côtés trois fois plus longs.',
      un(A, 48) + un(B, 144) + T(24, 114, '40°', { c: C.vert }) + T(242, 114, '40°', { c: C.vert }));
  })();

  const NATURES = (() => {
    const un = (x, y, a, nom, mes) => {
      const S = [x + (a === 0 ? -34 : a > 90 && a < 180 ? 8 : a === 90 || a === 50 ? -22 : 0), y];
      return (a === 90 ? '' : a ? part(S, a === 360 ? 13 : 18, 0, a, C.vert) : '') + rayon(S, a === 0 ? 68 : a === 130 ? 40 : a >= 180 ? 34 : 48, 0) + (a === 0 ? '' : rayon(S, a === 180 ? 38 : 46, a))
        + (a === 90 ? droit(S, P(S, 40, 0), P(S, 40, 90), { c: C.vert }) : '') + point(S) + T(x, y + 26, nom, { t: 14, g: 700 }) + T(x, y + 44, mes, { t: 13 });
    };
    return fig('Six angles. Angle nul : 0 degré, les côtés sont superposés. Angle aigu : entre 0 et 90 degrés. Angle droit : 90 degrés, un quart de tour. Angle obtus : entre 90 et 180 degrés. Angle plat : 180 degrés, les côtés se prolongent. Angle plein : 360 degrés, le tour complet.',
      un(50, 56, 0, 'nul', '0°') + un(165, 56, 50, 'aigu', 'entre 0° et 90°') + un(276, 56, 90, 'droit', '90°')
      + un(56, 172, 130, 'obtus', 'entre 90° et 180°') + un(165, 172, 180, 'plat', '180°') + un(272, 172, 360, 'plein', '360°'));
  })();

  const LECTURE = (() => {
    const O = [0, 0];
    return fig('Rapporteur dont le centre est sur O. La demi-droite [Ox) va vers la droite, [Oz) vers la gauche, [Oy) monte vers la droite. Sur la graduation extérieure, [Ox) est sur 0 et [Oy) sur 50. Sur la graduation intérieure, en bleu, [Oz) est sur 0 et [Oy) sur 130.',
      rapporteur(O) + part(O, 34, 0, 50, C.vert) + part(O, 24, 50, 180, C.bleu) + rayon(O, 106, 0) + rayon(O, 106, 50) + rayon(O, 106, 180) + point(O)
      + mot(O, 54, 25, '50°', { c: C.vert, g: 700, t: 14 }) + mot(O, 48, 118, '130°', { c: C.bleu, g: 700, t: 14 }) + T(74, -8, 'x', G7) + T(-74, -8, 'z', G7) + T(40, -66, 'y', G7) + T(0, 30, 'O', G7));
  })();

  const VOISINS = (() => {
    const O = [40, 90], S = [246, 60];
    return fig('Deux dessins. À gauche, deux angles adjacents de sommet O : ils sont de part et d\'autre du côté commun [OB). À droite, deux droites sécantes forment quatre angles : 65, 115, 65 et 115 degrés. Les angles de 65 degrés se font face, ceux de 115 degrés aussi.',
      part(O, 44, 0, 35, C.vert) + part(O, 34, 35, 95, C.orange) + rayon(O, 96, 0) + rayon(O, 96, 35) + rayon(O, 80, 95) + point(O) + T(28, 106, 'O', G7) + T(144, 96, 'A', G7) + T(128, 32, 'B', G7) + T(34, 4, 'C', G7)
      + part(S, 26, 0, 65, C.vert) + part(S, 26, 180, 245, C.vert) + part(S, 18, 65, 180, C.orange) + part(S, 18, 245, 360, C.orange) + rayon(S, 88, 0) + rayon(S, 88, 180) + rayon(S, 66, 65) + rayon(S, 66, 245)
      + mot(S, 48, 30, '65°', { t: 14, c: C.vert }) + mot(S, 48, 210, '65°', { t: 14, c: C.vert }) + mot(S, 38, 122, '115°', { t: 14, c: C.orange }) + mot(S, 38, 302, '115°', { t: 14, c: C.orange })
      + T(80, 142, 'adjacents', { t: 14 }) + T(246, 142, 'opposés par le sommet', { t: 14 }));
  })();

  const BISSECTRICE = (() => {
    const O = [0, 110], c = (a) => trait(P(O, 38, a), P(O, 50, a), { c: C.vert, w: 2 });
    return fig('Angle xOy de 80 degrés et sa bissectrice [Oz), en pointillés. Les angles xOz et zOy portent le même codage : 40 degrés chacun.',
      rayon(O, 170, 0) + rayon(O, 120, 80) + rayon(O, 170, 40, { c: C.violet, w: 2.4, d: '7 4' }) + arc(O, 44, 0, 80, { c: C.vert, w: 1.8 }) + c(20) + c(60) + point(O)
      + T(-12, 124, 'O', G7) + T(180, 114, 'x', G7) + T(34, -6, 'y', G7) + T(142, 2, 'z', { g: 700, c: C.violet }) + mot(O, 70, 20, '40°', { t: 14 }) + mot(O, 70, 60, '40°', { t: 14 }));
  })();

  const COMPAS = (() => {
    const V = { c: C.vert, w: 2 }, un = (x, k) => {
      const O = [x, 90], A = P(O, 46, 0), B = P(O, 46, 64), M = P(O, 78, 32), sens = (S) => Math.atan2(S[1] - M[1], M[0] - S[0]) * 180 / Math.PI, d = Math.hypot(M[0] - A[0], M[1] - A[1]);
      return rayon(O, 84, 0) + rayon(O, 84, 64) + arc(O, 46, -10, 74, k === 1 ? V : { c: C.gris, w: 1.4 }) + point(O) + point(A) + point(B)
        + (k > 1 ? arc(A, d, sens(A) - 15, sens(A) + 15, k === 2 ? V : { c: C.gris, w: 1.4 }) + arc(B, d, sens(B) - 15, sens(B) + 15, k === 2 ? V : { c: C.gris, w: 1.4 }) + point(M) : '')
        + (k > 2 ? rayon(O, 98, 32, { c: C.violet, w: 2.6 }) : '') + T(x - 8, 106, 'O', { t: 14 }) + T(A[0] + 13, 107, 'A', { t: 14 }) + T(B[0] - 14, B[1] - 2, 'B', { t: 14 }) + (k > 1 ? T(M[0] + (k > 2 ? -4 : 0), M[1] - 20, 'M', { t: 14 }) : '') + T(x + 38, 132, `dessin ${k}`, { t: 13 });
    };
    return fig('Trois dessins du même angle de sommet O. Dessin 1 : un arc de centre O coupe les deux côtés en A et en B. Dessin 2 : deux arcs de même rayon, de centres A et B, se coupent en M à l\'intérieur de l\'angle. Dessin 3 : la demi-droite [OM) est la bissectrice.',
      un(0, 1) + un(114, 2) + un(228, 3));
  })();

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['6G3'] || {};
  window.MATHS_COURSES['6G3'] = {
    title: '6G3 : Angles : vocabulaire, mesure et bissectrice',
    domain: 'Espace et Géométrie',
    intro: r`Au football, plus le but paraît « ouvert », plus il est facile de marquer. Cette ouverture est un angle.

**La question du chapitre :** comment mesurer une ouverture, la tracer, puis la partager en deux parts égales ?`,
    prerequis: [
      { id: '6G1', pour: 'demi-droites, points alignés, angle droit' },
      { id: '6G2', pour: 'médiatrice et axe de symétrie' }
    ],
    objectives: [
      'Nommer un angle et donner sa nature.',
      'Estimer un angle, puis le mesurer au rapporteur.',
      'Construire un angle de mesure donnée.',
      'Reconnaître des angles adjacents, supplémentaires, opposés par le sommet.',
      'Calculer un angle sans le mesurer.',
      'Construire et utiliser la bissectrice d\'un angle.'
    ],
    keyPoints: [
      {
        title: '1. Qu\'est-ce qu\'un angle ?',
        content: r`:::definition
Un **angle** est une ouverture entre deux demi-droites de même origine. Cette origine est le **sommet**. Les deux demi-droites sont les **côtés**.
:::

` + VOCABULAIRE + r`

:::exemple
Cet angle se note $\widehat{ABC}$ ou $\widehat{CBA}$. Le sommet $B$ est toujours **au milieu**. Les côtés sont $[BA)$ et $[BC)$.
:::

:::question Des côtés plus longs donnent-ils un angle plus grand ?
Non. Une demi-droite n'a pas de fin : on en dessine seulement un morceau. Seule l'**ouverture** compte.

` + LONGUEURS + r`
:::

:::methode Comparer sans mesurer
On décalque un angle. On pose le calque sur l'autre : sommet sur sommet, un côté sur un côté. Le plus ouvert dépasse.
:::`
      },
      {
        title: '2. Aigu, droit, obtus : estimer un angle',
        content: r`On mesure un angle en **degrés** ($^\circ$). Un angle droit mesure $90^\circ$. Un tour complet mesure $360^\circ$.

` + NATURES + r`

:::definition
• Un angle **aigu** est plus petit qu'un angle droit, mais pas nul.
• Un angle **obtus** est plus grand qu'un angle droit, et plus petit qu'un angle plat.
• Un angle **plat** a ses côtés dans le prolongement l'un de l'autre.
:::

:::exemple
Un angle droit, c'est trois parts de $30^\circ$. On voit un peu plus de deux parts : l'angle mesure environ $65^\circ$.
:::

:::remarque
Un angle compris entre $0^\circ$ et $180^\circ$ est dit **saillant**.
:::`
      },
      {
        title: '3. Lire un rapporteur',
        content: r`Un rapporteur porte deux graduations. Chacune part de $0$, d'un côté différent.

` + LECTURE + r`

La demi-droite $[Oy)$ passe par $50$ **et** par $130$. On suit la graduation dont le $0$ est sur l'autre côté de l'angle :
• $[Ox)$, sur le $0$ extérieur : $\widehat{xOy} = 50^\circ$ ;
• $[Oz)$, sur le $0$ bleu : $\widehat{zOy} = 130^\circ$.

:::methode Estimer d'abord
L'angle est-il aigu ou obtus ? Aigu, il ne peut pas mesurer $130^\circ$.
:::

:::exemple Aucun côté sur le zéro
Sur une même graduation, un côté passe par $20$ et l'autre par $85$. L'angle mesure $85^\circ - 20^\circ = 65^\circ$.
:::

:::question Les côtés sont trop courts pour atteindre la graduation. Que faire ?
On les **prolonge** à la règle. L'angle ne change pas.
:::`
      },
      {
        title: '4. Adjacents, supplémentaires, opposés',
        content: r`` + VOISINS + r`

:::definition
• Deux angles sont **adjacents** s'ils ont le même sommet, un côté commun, et sont de part et d'autre de ce côté.
• Deux angles sont **supplémentaires** si la somme de leurs mesures est $180^\circ$.
• Deux angles sont **opposés par le sommet** si les côtés de l'un prolongent les côtés de l'autre.
:::

:::propriete
• Les mesures de deux angles adjacents **s'ajoutent**.
• Deux angles opposés par le sommet ont **la même mesure**.
:::

:::demonstration Pourquoi les angles opposés sont-ils égaux ?
1. Un angle vert et un angle orange forment un angle plat. L'orange mesure donc $180^\circ - 65^\circ = 115^\circ$.
2. Cet angle orange forme aussi un angle plat avec l'autre angle vert : $180^\circ - 115^\circ = 65^\circ$.
3. Le calcul est le même avec une autre mesure.
:::

:::exemple Trouver l'angle qui manque
• Trois angles côte à côte forment un angle plat. Deux mesurent $70^\circ$ et $50^\circ$. Le troisième : $180^\circ - 120^\circ = 60^\circ$.
• Une demi-droite partage un angle droit. Une part : $25^\circ$. L'autre : $90^\circ - 25^\circ = 65^\circ$.
• Deux angles supplémentaires : l'un est le triple de l'autre. Soit $4$ parts égales : $180^\circ \div 4 = 45^\circ$, puis $3 \times 45^\circ = 135^\circ$.
:::

:::question Deux angles supplémentaires sont-ils toujours adjacents ?
Non. Ils peuvent être dessinés loin l'un de l'autre. Seule la somme compte.
:::`
      },
      {
        title: '5. La bissectrice d\'un angle',
        content: r`:::definition
La **bissectrice** d'un angle est la droite qui le partage en **deux angles adjacents de même mesure**. On trace souvent la demi-droite qui part du sommet.
:::

` + BISSECTRICE + r`

:::exemple
• L'angle mesure $80^\circ$ : chaque moitié mesure $80^\circ \div 2 = 40^\circ$.
• Une moitié mesure $35^\circ$ : l'angle entier mesure $2 \times 35^\circ = 70^\circ$.
:::

:::propriete Un pli suffit (admis)
La bissectrice est l'**axe de symétrie** de l'angle. En pliant le long de cette droite, un côté se pose sur l'autre.
:::

:::question Une demi-droite est à l'intérieur d'un angle. Est-ce sa bissectrice ?
Pas forcément : les **deux** parts doivent avoir la même mesure.
:::`
      },
      {
        title: '6. La bissectrice au compas',
        content: r`` + COMPAS + r`

1. Un arc de centre $O$ coupe les côtés en $A$ et $B$.
2. Deux arcs de **même rayon**, de centres $A$ et $B$, se coupent en $M$.
3. On trace $[OM)$ : c'est la bissectrice.

:::demonstration Pourquoi cela marche
1. $OA = OB$ et $MA = MB$ : les points $O$ et $M$ sont sur la médiatrice de $[AB]$.
2. En pliant le long de cette médiatrice $(OM)$, $A$ se pose sur $B$.
3. Le côté $[OA)$ se pose sur le côté $[OB)$ : les deux parts sont égales.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Mesurer un angle au rapporteur',
        example: r`Mesurer un angle $\widehat{xOy}$ plus ouvert qu'un angle droit.`,
        steps: [
          r`**Estimer.** L'angle est obtus : on attend un nombre entre $90$ et $180$.`,
          r`**Placer le centre.** Le centre du rapporteur va sur le sommet $O$.`,
          r`**Placer un zéro.** On tourne le rapporteur : un des deux $0$ vient sur le côté $[Ox)$.`,
          r`**Lire.** On part de ce $0$ et on suit la même graduation jusqu'à $[Oy)$.`,
          r`**Contrôler.** Si on lit $55$ et $125$, la mesure est $125^\circ$, car l'angle est obtus.`
        ]
      },
      {
        title: 'Méthode : Construire un angle de mesure donnée',
        example: r`Construire un angle $\widehat{xOy}$ de $115^\circ$.`,
        steps: [
          r`**Tracer un côté.** On trace la demi-droite $[Ox)$.`,
          r`**Placer le rapporteur.** Centre sur $O$, un des deux $0$ sur $[Ox)$.`,
          r`**Marquer un point.** On suit la graduation qui part de ce $0$, jusqu'à $115$. On y marque un point.`,
          r`**Tracer l'autre côté.** On trace $[Oy)$, qui part de $O$ et passe par ce point.`,
          r`**Contrôler.** $115 > 90$ : l'angle tracé doit être obtus.`
        ]
      },
      {
        title: 'Méthode : Calculer un angle sans le mesurer',
        example: r`$A$, $O$ et $C$ sont alignés, avec $O$ entre $A$ et $C$. On sait que $\widehat{AOB} = 48^\circ$. $[OD)$ est la bissectrice de $\widehat{BOC}$. Calculer $\widehat{AOD}$.`,
        steps: [
          r`**Dessiner.** On fait une figure à main levée.`,
          r`**Chercher l'angle entier.** $A$, $O$, $C$ sont alignés : $\widehat{AOC}$ est plat, il mesure $180^\circ$.`,
          r`**Enlever la partie connue.** $\widehat{BOC} = 180^\circ - 48^\circ = 132^\circ$.`,
          r`**Utiliser la bissectrice.** $\widehat{BOD} = 132^\circ \div 2 = 66^\circ$.`,
          r`**Ajouter les angles adjacents.** $\widehat{AOD} = 48^\circ + 66^\circ = 114^\circ$.`
        ]
      },
      {
        title: 'Méthode : Construire la bissectrice d\'un angle',
        example: r`Construire la bissectrice d'un angle $\widehat{xOy}$ de $124^\circ$, de trois façons.`,
        steps: [
          r`**Par pliage.** Le pli passe par $O$, et $[Ox)$ se pose sur $[Oy)$. On déplie et on repasse le pli.`,
          r`**Au rapporteur.** $124^\circ \div 2 = 62^\circ$. Le zéro sur $[Ox)$, on marque un point à $62^\circ$, du côté de $[Oy)$. On le relie à $O$.`,
          r`**Au compas.** Un arc de centre $O$ coupe les côtés en $A$ et $B$. Deux arcs de même rayon, de centres $A$ et $B$, se coupent en $M$. On trace $[OM)$.`,
          r`**Contrôler.** On mesure les deux parts : $62^\circ$ chacune.`
        ]
      },
      {
        title: 'Méthode : Partager un tour (horloge, roue)',
        example: r`Quel angle forment les aiguilles d'une horloge à $4$ h ? Et à $4$ h $30$ ?`,
        steps: [
          r`**Partager le tour.** Il y a $12$ intervalles égaux : $360^\circ \div 12 = 30^\circ$ chacun. La grande aiguille en parcourt un en $5$ minutes.`,
          r`**Compter les intervalles.** À $4$ h, il y en a $4$ entre les aiguilles : $4 \times 30^\circ = 120^\circ$.`,
          r`**Penser à la petite aiguille.** À $4$ h $30$, elle est au milieu entre $4$ et $5$. La grande est sur $6$. Il y a un intervalle et demi : $30^\circ + 15^\circ = 45^\circ$.`,
          r`**Garder le plus petit angle.** Si on trouve plus de $180^\circ$, on enlève le résultat à $360^\circ$.`
        ]
      }
    ],
    traps: [
      r`Lire la mauvaise graduation : on trouve $130^\circ$ au lieu de $50^\circ$. On estime **avant** de lire.`,
      r`Croire que des côtés longs font un grand angle.`,
      r`Écrire $\widehat{BAC}$ pour un angle de sommet $B$. Le sommet est la lettre du **milieu**.`,
      r`Confondre angle plat et angle droit. L'angle plat contient **deux** angles droits : $180^\circ$.`
    ],
    recap: [
      r`$\widehat{ABC}$ : le sommet est $B$, la lettre du milieu.`,
      r`**Aigu** : moins de $90^\circ$. **Droit** : $90^\circ$. **Obtus** : entre $90^\circ$ et $180^\circ$. **Plat** : $180^\circ$. **Plein** : $360^\circ$.`,
      r`**Rapporteur** : centre sur le sommet, un zéro sur un côté, on suit la graduation de ce zéro.`,
      r`Des angles **adjacents** s'ajoutent. Des angles **supplémentaires** ont pour somme $180^\circ$.`,
      r`Deux angles **opposés par le sommet** ont la même mesure.`,
      r`La **bissectrice** partage un angle en deux angles adjacents de même mesure.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
