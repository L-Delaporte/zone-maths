/**
 * Cours TX3 : arithmétique dans Z et congruences. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, T, L, ligne, cercle, point, fleche, fig } = window.MathsGenerators.atelierFigures;
  const fin = { c: C.gris, w: 1.3 };
  const suite = (n) => [...Array(n).keys()];
  /** Position numéro k sur une horloge à n positions, 0 en haut, dans le sens des aiguilles */
  const pos = (x, y, R, n, k) => [x + R * Math.sin(2 * Math.PI * k / n), y - R * Math.cos(2 * Math.PI * k / n)];
  const ote = (A, B, d) => { const l = Math.hypot(B[0] - A[0], B[1] - A[1]); return [[A[0] + (B[0] - A[0]) * d / l, A[1] + (B[1] - A[1]) * d / l], [B[0] - (B[0] - A[0]) * d / l, B[1] - (B[1] - A[1]) * d / l]]; };

  // -23 entre deux multiples de 6
  const DROITE = (() => {
    const X = (v) => 14 + 36 * (v + 25), y = 62;
    return fig('Droite graduée de −25 à −17. Les multiples de 6 y sont −24 et −18. Le nombre −23 est entre les deux. Une flèche va de −24 à −23, vers la droite : elle mesure 1. Une flèche va de −18 à −23, vers la gauche : elle correspond à −5.',
      fleche([4, y], [322, y], fin) + suite(9).map((i) => L(X(i - 25), y - 4, X(i - 25), y + 4, fin)).join('')
      + [[-24, C.bleu], [-23, C.rouge], [-18, C.bleu]].map(([v, c]) => point([X(v), y], c) + T(X(v), y + 22, String(v).replace('-', '−'), { c, g: 700 })).join('')
      + fleche([X(-24), y - 16], [X(-23), y - 16], { c: C.vert, w: 2 }) + T(X(-23.5), y - 24, '+ 1', { c: C.vert })
      + fleche([X(-18), y - 16], [X(-23), y - 16], { c: C.orange, w: 2 }) + T(X(-20.5), y - 24, '− 5', { c: C.orange }));
  })();

  // Les entiers enroulés autour d'une horloge à 5 positions
  const HORLOGE = (() => {
    const x = 170, y = 94, R = 46;
    return fig('Horloge à cinq positions numérotées 0, 1, 2, 3 et 4. Les entiers sont enroulés autour. En face de 0 : −5, 0, 5 et 10. En face de 1 : −4, 1, 6 et 11. En face de 2 : −3, 2, 7 et 12. En face de 3 : −2, 3, 8 et 13. En face de 4 : −1, 4, 9 et 14.',
      cercle(x, y, R, { c: C.gris, w: 1.6 }) + suite(5).map((k) => {
        const P = pos(x, y, R, 5, k), [a, dx, dy] = [['middle', 0, -14], ['start', 9, 0], ['start', 9, 14], ['end', -9, 14], ['end', -9, 0]][k];
        return point(P, C.bleu) + T(...pos(x, y + 5, R - 17, 5, k), k, { c: C.bleu, g: 700 }) + T(P[0] + dx, P[1] + 5 + dy - (k ? 0 : 4), [k - 5, k, k + 5, k + 10].join(', ').replace('-', '−'), { a });
      }).join(''));
  })();

  // Puissances de 3 puis de 2, modulo 10
  const CYCLES = (() => {
    const tour = (x, l, c) => { const P = [[x - 40, 26], [x + 40, 26], [x + 40, 98], [x - 40, 98]]; return P.map((A, i) => { const [u, v] = ote(A, P[(i + 1) % 4], 19); return cercle(...A, 16, { c, w: 1.8 }) + T(A[0], A[1] + 5, l[i], { g: 700 }) + fleche(u, v, { c, w: 1.8 }); }).join(''); };
    return fig('Deux cycles de restes dans la division par 10. À gauche, on multiplie par 3 à chaque flèche : 3, 9, 7, 1, puis de nouveau 3. À droite, on multiplie par 2 à chaque flèche : 2, 4, 8, 6, puis de nouveau 2.',
      tour(75, [3, 9, 7, 1], C.bleu) + tour(245, [2, 4, 8, 6], C.orange) + T(75, 67, '× 3', { c: C.bleu }) + T(245, 67, '× 2', { c: C.orange }));
  })();

  // Multiples de 5 et de 6 sur une horloge à 9 positions
  const MULTIPLES = (() => {
    const y = 86, R = 58, un = (x, a, c) => {
      const S = [0]; for (let v = a % 9; v; v = (v + a) % 9) S.push(v);
      return cercle(x, y, R, fin) + ligne([...S, 0].map((k) => pos(x, y, R, 9, k)), { c, w: 1.8 }) + suite(9).map((k) => point(pos(x, y, R, 9, k), S.includes(k) ? c : C.gris) + T(...pos(x, y + 5, R + 15, 9, k), k, { c: S.includes(k) ? c : C.gris, g: S.includes(k) ? 700 : 400 })).join('') + T(x, y + R + 42, 'multiples de ' + a, { c });
    };
    return fig('Deux horloges à neuf positions, de 0 à 8. À gauche, en avançant de 5 en 5 à partir de 0, on passe par toutes les positions avant de revenir à 0 : 5, 1, 6, 2, 7, 3, 8, 4. À droite, en avançant de 6 en 6, on ne passe que par 0, 6 et 3 : le trajet est un triangle.',
      un(84, 5, C.bleu) + un(254, 6, C.rouge));
  })();

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['TX3'] || {};
  window.MATHS_COURSES['TX3'] = {
    title: 'TX3 : Arithmétique dans Z et congruences',
    domain: 'Mathématiques Expertes',
    intro: r`Le nombre $3^{2050}$ a près de mille chiffres. Par quel chiffre se termine-t-il ?

**La question du chapitre :** comment trouver un reste, ou prouver une divisibilité ? L'idée : **remplacer chaque nombre par son reste**.`,
    prerequis: [
      { id: '2N1', pour: 'multiples, diviseurs, nombres premiers' },
      { id: '4N3', pour: 'calculer avec des puissances' },
      { id: 'TA1', pour: 'raisonner par récurrence' }
    ],
    objectives: [
      'Diviser dans $\\mathbb{Z}$, même un entier négatif.',
      'Calculer avec des congruences, trouver le reste d\'une grande puissance.',
      'Utiliser des critères de divisibilité et des clés de contrôle.',
      'Démontrer une divisibilité pour tout entier $n$.',
      'Résoudre $ax \\equiv b \\pmod{n}$ et un système de deux congruences.'
    ],
    keyPoints: [
      {
        title: '1. Diviser dans l\'ensemble des entiers relatifs',
        content: r`:::definition Divisibilité dans $\mathbb{Z}$
$a$ **divise** $b$ (noté $a \mid b$) s'il existe un entier relatif $k$ tel que $b = ka$. On dit que $b$ est un multiple de $a$.
:::

$-4 \mid 12$, car $12 = (-4) \times (-3)$. Tout entier divise $0$, car $0 = 0 \times a$.

:::propriete
• Si $a \mid b$ et $b \mid c$, alors $a \mid c$.
• Si $a \mid b$ et $a \mid c$, alors $a \mid bu + cv$ ($u$ et $v$ entiers).
:::

:::exemple Faire disparaître $n$
$d$ divise $2n + 9$ et $n + 1$. Il divise donc $(2n + 9) - 2(n + 1) = 7$. Ainsi $d \in \{-7 ; -1 ; 1 ; 7\}$.
:::`
      },
      {
        title: '2. La division euclidienne, même avec un négatif',
        content: r`:::theoreme Division euclidienne
Soit $a \in \mathbb{Z}$ et $b \in \mathbb{N}^*$. Il existe un **unique** couple d'entiers $(q ; r)$ tel que
$$a = bq + r \quad \text{et} \quad 0 \le r < b$$
$q$ est le quotient, $r$ le reste.
:::

Pour diviser $-23$ par $6$, on cherche le multiple de $6$ **juste avant** $-23$.

` + DROITE + r`

C'est $-24 = 6 \times (-4)$. Donc $-23 = 6 \times (-4) + 1$ : quotient $-4$, reste $1$.

:::question $-23 = 6 \times (-3) - 5$ : le reste est-il $-5$ ?
Non : un reste n'est jamais négatif. On a pris le multiple situé **après** $-23$.
:::

:::demonstration Existence et unicité
**Existence.** Soit $q$ le plus grand entier tel que $bq \le a$. Alors $bq \le a < b(q + 1)$, donc $r = a - bq$ vérifie $0 \le r < b$.

**Unicité.** Si $a = bq + r = bq' + r'$, alors $b(q - q') = r' - r$ est un multiple de $b$ compris strictement entre $-b$ et $b$ : c'est $0$. Donc $r = r'$, puis $q = q'$.
:::`
      },
      {
        title: '3. Congrus modulo n : le même reste',
        content: r`:::definition Congruence
Soit $n \ge 2$. Deux entiers $a$ et $b$ sont **congrus modulo** $n$ s'ils ont le même reste dans la division par $n$. On note $a \equiv b \pmod{n}$, ou $a \equiv b \ [n]$.
:::

Enroulons les entiers autour d'une horloge à $5$ positions : deux entiers congrus modulo $5$ tombent **au même endroit**.

` + HORLOGE + r`

On lit $13 \equiv 3 \equiv -2 \pmod{5}$.

:::propriete Trois façons de dire la même chose
$$\begin{aligned} a \equiv b \pmod{n} &\iff n \mid a - b \\ &\iff a = b + kn \end{aligned}$$
avec $k$ entier relatif.
:::

En effet, deux nombres de même reste diffèrent d'un multiple de $n$. La réciproque vient de l'unicité du reste.

:::attention Congru ne veut pas dire égal, ni reste
$48 \equiv 13 \pmod{5}$, mais le reste de $48$ est $3$ : lui seul est compris entre $0$ et $4$.
:::

En Python, ''a % n'' est ce reste : ''-23 % 6'' renvoie ''1''.`
      },
      {
        title: '4. Calculer avec les congruences',
        content: r`:::propriete Compatibilité avec les opérations
Si $a \equiv b \pmod{n}$ et $c \equiv d \pmod{n}$, alors, modulo $n$ :
• $a + c \equiv b + d$, $\ a - c \equiv b - d$ et $ac \equiv bd$ ;
• $a^k \equiv b^k$ pour tout entier naturel $k$.
:::

:::exemple Choisir le nombre le plus simple
Modulo $9$, $62 = 63 - 1 \equiv -1$ et $11 \equiv 2$. Donc
$$62^{35} \times 11 \equiv (-1)^{35} \times 2 = -2 \equiv 7 \pmod{9}$$
Le reste est $7$.
:::

:::demonstration
$n$ divise $a - b$ et $c - d$. Il divise donc :
1. $(a + c) - (b + d) = (a - b) + (c - d)$ ;
2. $ac - bd = a(c - d) + d(a - b)$.
Pour les puissances, par récurrence : on multiplie $a^k \equiv b^k$ par $a \equiv b$.
:::

:::attention On ne divise pas une congruence
$6 \times 5 \equiv 6 \times 2 \pmod{9}$, et pourtant $5 \not\equiv 2 \pmod{9}$. La partie 8 dit quand on peut simplifier.
:::

:::question Peut-on remplacer un exposant par un nombre congru ?
Non : $5 \equiv 1 \pmod{4}$, mais $2^5 \equiv 0$ et $2^1 \equiv 2 \pmod{4}$. On remplace la **base**, jamais l'exposant.
:::`
      },
      {
        title: '5. Les restes des puissances tournent en rond',
        content: r`D'une puissance à la suivante, on multiplie le reste par la base. Il y a un nombre limité de restes : l'un d'eux finit par revenir, et tout se répète. Modulo $10$ :

` + CYCLES + r`

:::exemple Le dernier chiffre de $3^{2050}$
Le cycle $3, 9, 7, 1$ a pour **période** $4$, et $3^4 \equiv 1$. Or $2050 = 4 \times 512 + 2$, donc
$$3^{2050} = \left(3^4\right)^{512} \times 3^2 \equiv 1 \times 9 \pmod{10}$$
$3^{2050}$ se termine par $9$.
:::

:::attention Un cycle ne contient pas toujours $1$
Pour $2^{2050}$, on compte dans le cycle $2, 4, 8, 6$. L'exposant a pour reste $2$ : on prend le deuxième, $4$. Pour un reste $0$, on prend le **dernier**.
:::

:::remarque
Si $p$ est premier et ne divise pas $a$, alors $a^{p-1} \equiv 1 \pmod{p}$ : c'est le petit théorème de Fermat (chapitre TX4). En Python, ''pow(3, 2050, 10)'' renvoie ''9''.
:::`
      },
      {
        title: '6. Critères de divisibilité et clés de contrôle',
        content: r`:::propriete En base dix
Un entier est congru :
• modulo $3$ et modulo $9$, à la **somme** de ses chiffres ;
• modulo $11$, à leur **somme alternée** : $+$ pour les unités, puis $-$, puis $+$…
:::

:::exemple $73\,458$
$7 + 3 + 4 + 5 + 8 = 27$ : divisible par $9$. $8 - 5 + 4 - 3 + 7 = 11$ : divisible par $11$.
:::

:::demonstration
$N = c_0 + 10c_1 + 10^2c_2 + \dots$
1. $10 \equiv 1 \pmod{9}$, donc $10^k \equiv 1$ et $N \equiv c_0 + c_1 + c_2 + \dots$
2. $10 \equiv -1 \pmod{11}$, donc $10^k \equiv (-1)^k$ et $N \equiv c_0 - c_1 + c_2 - \dots$
:::

:::exemple Une clé de contrôle
Un code-barres court a $7$ chiffres, puis une clé. On multiplie ces chiffres par $3, 1, 3, 1, 3, 1, 3$ et on ajoute. La clé complète la somme à un multiple de $10$.

Pour $4012345$ : $12 + 0 + 3 + 2 + 9 + 4 + 15 = 45$, donc la clé est $5$.
:::`
      },
      {
        title: '7. Tester tous les cas avec une table',
        content: r`Modulo $5$, il n'y a que cinq restes, donc cinq cas à tester.

:::exemple Les carrés modulo $5$
| $n \equiv$ | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| $n^2 \equiv$ | $0$ | $1$ | $4$ | $4$ | $1$ |

Un carré n'est jamais congru à $2$ ni à $3$ modulo $5$. Il ne se termine donc jamais par $2$, $3$, $7$ ou $8$.
:::`
      },
      {
        title: '8. Résoudre ax ≡ b : l\'inverse remplace la division',
        content: r`:::definition Inverse modulo $n$
$a'$ est un **inverse** de $a$ modulo $n$ si $aa' \equiv 1 \pmod{n}$.
:::

Sur une horloge à $9$ positions, avancer de $5$ en $5$ mène partout. De $6$ en $6$, on ne passe que par $0$, $6$ et $3$.

` + MULTIPLES + r`

$5 \times 2 = 10 \equiv 1$, donc $2$ est un inverse de $5$ modulo $9$. Mais $6$ n'en a pas.

:::propriete Existence (démontrée au chapitre TX4)
$a$ a un inverse modulo $n$ si et seulement si $a$ et $n$ sont **premiers entre eux** : leur seul diviseur commun positif est $1$.
:::

:::propriete Résoudre
Si $a'$ est un inverse de $a$ modulo $n$ :
$$ax \equiv b \pmod{n} \iff x \equiv a'b \pmod{n}$$
On multiplie par $a'$ dans un sens, par $a$ dans l'autre.
:::

:::exemple Et sans inverse ?
• $6x \equiv 5 \pmod{9}$ n'a aucune solution : $3$ divise $6x - 9k$, mais pas $5$.
• $6x \equiv 3 \pmod{9}$ a trois restes solutions : $2$, $5$ et $8$.
:::

:::exemple Chiffrer, déchiffrer
Une lettre de rang $x$ (A $= 0$, …, Z $= 25$) devient celle de rang $y \equiv 5x + 8 \pmod{26}$. Or $5 \times 21 = 105 \equiv 1$, donc on déchiffre avec $x \equiv 21(y - 8)$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Trouver le reste d\'une puissance modulo $n$',
        example: r`Déterminer le reste de $24^{2065}$ dans la division par $11$.`,
        steps: [
          r`**Réduire la base.** $24 \equiv 2$, donc $24^{2065} \equiv 2^{2065} \pmod{11}$.`,
          r`**Chercher une puissance congrue à 1.** $2^5 = 32 \equiv -1$, donc $2^{10} \equiv (-1)^2 = 1$.`,
          r`**Diviser l'exposant par la période.** $2065 = 10 \times 206 + 5$.`,
          r`**Conclure.** $2^{2065} = \left(2^{10}\right)^{206} \times 2^5$, congru à $1 \times (-1)$. Le reste est $10$.`
        ]
      },
      {
        title: 'Méthode : Démontrer une divisibilité avec une table de congruences',
        example: r`Démontrer que, pour tout entier $n$, $n^3 + 2n$ est divisible par $3$.`,
        steps: [
          r`**Lister les restes.** Modulo $3$ : $n \equiv 0$, $1$ ou $2$.`,
          r`**Calculer dans chaque cas.** On obtient $0$ ; $1 + 2 = 3 \equiv 0$ ; $8 + 4 = 12 \equiv 0$.`,
          r`**Conclure.** Dans tous les cas, $3$ divise $n^3 + 2n$.`
        ]
      },
      {
        title: 'Méthode : Démontrer une divisibilité avec les congruences',
        example: r`Démontrer que, pour tout $n \in \mathbb{N}$, $13$ divise $4^{2n+1} + 3^{n+2}$.`,
        steps: [
          r`**Isoler les puissances $n$-ièmes.** $4^{2n+1} = 4 \times 16^n$ et $3^{n+2} = 9 \times 3^n$.`,
          r`**Obtenir la même base.** $16 \equiv 3 \pmod{13}$, donc $16^n \equiv 3^n$.`,
          r`**Mettre en facteur.** $4 \times 3^n + 9 \times 3^n = 13 \times 3^n$, multiple de $13$.`
        ]
      },
      {
        title: 'Méthode : Retrouver un chiffre manquant',
        example: r`Trouver le chiffre $c$ tel que $\overline{52c418}$ soit divisible par $11$.`,
        steps: [
          r`**Choisir le critère.** Par $11$ : somme alternée, depuis les unités.`,
          r`**Écrire la somme.** $8 - 1 + 4 - c + 2 - 5 = 8 - c$.`,
          r`**Tester les chiffres de $0$ à $9$.** $8 - c$ est un multiple de $11$ seulement pour $c = 8$. On contrôle : $528\,418 = 11 \times 48\,038$.`
        ]
      },
      {
        title: 'Méthode : Résoudre une équation de congruence',
        example: r`Résoudre dans $\mathbb{Z}$ l'équation $5x \equiv 4 \pmod{14}$.`,
        steps: [
          r`**Chercher un inverse.** En essayant, on trouve $5 \times 3 = 15 \equiv 1$.`,
          r`**Multiplier les deux membres.** $15x \equiv 12$, donc $x \equiv 12 \pmod{14}$.`,
          r`**Conclure.** $x = 12 + 14k$, avec $k \in \mathbb{Z}$. On vérifie : $5 \times 12 = 60 = 14 \times 4 + 4$.`,
          r`**Sans inverse.** On dresse la table de $ax$ modulo $n$, et on lit.`
        ]
      },
      {
        title: 'Méthode : Résoudre un système de deux congruences',
        example: r`Trouver les entiers $x$ tels que $x \equiv 5 \pmod{6}$ et $x \equiv 3 \pmod{11}$.`,
        steps: [
          r`**Lister avec le grand module.** $3$, $14$, $25$, $36$, $47$…`,
          r`**Tester l'autre condition.** Leurs restes modulo $6$ sont $3$, $2$, $1$, $0$, $5$, donc $47$ convient.`,
          r`**Donner toutes les solutions.** $6$ et $11$ sont premiers entre eux, donc $x = 47 + 66k$, avec $k \in \mathbb{Z}$ (propriété vue en TX4).`
        ]
      }
    ],
    traps: [
      r`Un reste n'est jamais négatif : $-17 = 5 \times (-4) + 3$, le reste est $3$.`,
      r`Un produit congru à $0$ n'a pas forcément un facteur congru à $0$. Ainsi, $4 \times 5 \equiv 0 \pmod{10}$.`,
      r`Un exposant se réduit modulo la **période** du cycle, jamais modulo $n$.`
    ],
    recap: [
      r`**Reste** : $a = bq + r$ avec $0 \le r < b$.`,
      r`$a \equiv b \pmod{n}$ : même reste. On ajoute, on multiplie, mais on ne divise pas.`,
      r`**Puissance** : chercher le cycle, puis diviser l'exposant par la période.`,
      r`$ax \equiv b$ : multiplier par un **inverse** de $a$.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
  // Code en ligne : l'accent grave ne peut pas s'écrire dans String.raw
  const k = window.MATHS_COURSES['TX3'].keyPoints;
  k.forEach((p) => { p.content = p.content.replace(/''/g, String.fromCharCode(96)); });
})();
