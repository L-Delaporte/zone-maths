/**
 * Cours 1T3 : suites arithmétiques et géométriques. Format : README, « Cours ». Contenu original.
 * Situation suivie : le chiffre d'affaires d'une boutique, 2 000 € au départ, + 500 € par mois (u) ou + 15 % par mois (v).
 * Textes en String.raw : une seule barre oblique inverse dans les formules ; ‹ et › y remplacent les accents graves qui entourent le code.
 */
(function () {
  const r = (...a) => String.raw(...a).replace(/[‹›]/g, '`');
  const { C, fig, rect, L, T, cercle } = window.MathsGenerators.atelierFigures;
  const suite = (n, f) => Array.from({ length: n }, (_, i) => f(i));

  // Feuille de calcul : B3 est sélectionnée, sa formule est écrite dans la barre du haut
  const W = [54, 86, 86], X = (j) => 26 + W.slice(0, j).reduce((s, w) => s + w, 0), Y = (i) => 40 + 27 * i;
  const LIGNES = [['n', 'u(n)', 'v(n)'], ['0', '2000', '2000'], ['1', '2500', '2300'], ['2', '3000', '2645'], ['3', '3500', '3041,75']];
  const FEUILLE = fig('Feuille de calcul. Ligne 1, les titres : n, u(n), v(n). Ligne 2 : 0, 2000, 2000. Ligne 3 : 1, 2500, 2300. Ligne 4 : 2, 3000, 2645. Ligne 5 : 3, 3500, 3041,75. La cellule B3 est sélectionnée : sa formule est =B2+500.',
    rect(0, -20, 252, 26, { w: 1.2, c: C.gris }) + T(22, -2, 'B3', { g: 700 }) + L(44, -20, 44, 6, { c: C.gris, w: 1.2 }) + T(56, -2, '=B2+500', { a: 'start', c: C.bleu, g: 700 })
    + rect(0, 13, 252, 162, { w: 1.4, c: C.gris }) + rect(0, 13, 252, 27, { fond: C.gris, f: 0.15, w: 0 }) + rect(0, 13, 26, 162, { fond: C.gris, f: 0.15, w: 0 })
    + ['A', 'B', 'C'].map((s, j) => T(X(j) + W[j] / 2, 32, s, { t: 13, c: C.gris }) + L(X(j), 13, X(j), 175, { c: C.gris, w: 1 })).join('')
    + LIGNES.map((l, i) => L(0, Y(i), 252, Y(i), { c: C.gris, w: 1 }) + T(13, Y(i) + 18, i + 1, { t: 13, c: C.gris }) + l.map((s, j) => T(X(j) + W[j] - 8, Y(i) + 19, s, { a: 'end', g: i ? 400 : 700 })).join('')).join('')
    + rect(X(1), Y(2), W[1], 27, { c: C.bleu, w: 2.6 }));

  /** Nuages de points : s = [[valeurs, couleur, forme (0 rond, 1 carré)]], une graduation tous les py */
  const nuage = (dit, s, ym, py, nomY) => {
    const n = s[0][0].length - 1, l = 280, h = 190, x = (i) => 12 + i * (l - 24) / n, y = (v) => h - v * h / ym;
    let d = '';
    for (let v = 0; v <= ym; v += py) d += L(0, y(v), l, y(v), { c: C.gris, w: v ? 0.7 : 1.8 }) + T(-6, y(v) + 5, String(v).replace(/(\d)(000)$/, '$1 $2'), { a: 'end', t: 13 });
    for (let i = 0; i <= n; i++) d += T(x(i), h + 19, i, { t: 13 });
    s.forEach(([V, c, carre]) => V.forEach((v, i) => { d += carre ? rect(x(i) - 4.5, y(v) - 4.5, 9, 9, { fond: C.fond || 'none', f: 1, c, w: 2 }) : cercle(x(i), y(v), 4.6, { fond: c, f: 1, c, w: 1 }); }));
    return fig(dit, d + T(-40, -14, nomY, { a: 'start', t: 13 }) + T(l, h + 38, 'n', { a: 'end', t: 14 }));
  };
  const CROISSANCES = nuage('Deux nuages de points, pour n de 0 à 12. Les points ronds, ceux de u, sont alignés, de 2 000 à 8 000. Les points carrés, ceux de v, partent aussi de 2 000 et suivent une ligne qui monte de plus en plus vite. Ils sont sous les ronds de n = 1 à n = 7, et au-dessus à partir de n = 8.',
    [[suite(13, (n) => 2000 + 500 * n), C.bleu, 0], [suite(13, (n) => 2000 * 1.15 ** n), C.rouge, 1]], 12000, 2000, 'euros par mois');
  const BAISSES = nuage('Deux nuages de points, pour n de 0 à 6. Les points ronds baissent de 800 à chaque rang, de 6 000 à 1 200 : ils sont alignés. Les points carrés baissent de 30 % à chaque rang, de 6 000 à environ 700 : ils suivent une ligne qui descend de moins en moins vite.',
    [[suite(7, (n) => 6000 - 800 * n), C.bleu, 0], [suite(7, (n) => 6000 * 0.7 ** n), C.rouge, 1]], 6000, 1000, 'valeur en euros');

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['1T3'] || {};
  window.MATHS_COURSES['1T3'] = {
    title: '1T3 : Suites arithmétiques et géométriques',
    domain: 'Analyse et Fonctions',
    intro: r`Une boutique encaisse $2\,000$ € ce mois-ci. Vaut-il mieux gagner $500$ € de plus chaque mois, ou $15\,\%$ de plus chaque mois ?

**La question du chapitre :** comment décrire, puis prévoir, une quantité qui change étape par étape ?`,
    prerequis: [
      { id: '1T1', pour: 'passer d\'un taux d\'évolution au coefficient multiplicateur' },
      { id: '1T2', pour: r`boucles ‹for› et ‹while›, listes, accumulateur` }
    ],
    objectives: [
      r`Calculer des termes : récurrence, tableur, Python, formule.`,
      'Modéliser une évolution par une suite.',
      'Reconnaître et démontrer la nature d\'une suite.',
      r`Donner le terme de rang $n$ et le sens de variation.`,
      'Déterminer un seuil, calculer une somme de termes.'
    ],
    keyPoints: [
      {
        title: '1. Une suite : des nombres numérotés',
        content: r`:::definition
Une **suite** $u$ associe un nombre $u(n)$ à chaque entier naturel $n$. Ce nombre, aussi noté $u_n$, est le **terme de rang $n$**.
:::

:::exemple
Un frigo est à $9$ °C, puis $7$ °C et $6$ °C une et deux heures après : $u(0) = 9$, $u(1) = 7$, $u(2) = 6$.
:::

:::attention $u(n + 1)$ n'est pas $u(n) + 1$
$u(n + 1)$ est le terme **suivant**. Ici, $u(0 + 1) = 7$, mais $u(0) + 1 = 10$.
:::

:::question De $u(0)$ à $u(5)$, combien y a-t-il de termes ?
$6$, en comptant $u(0)$. De $u(0)$ à $u(n)$, il y a $n + 1$ termes.
:::`
      },
      {
        title: '2. Calculer des termes : récurrence, tableur, Python',
        content: r`:::definition Deux façons de définir une suite
• Une **relation de récurrence** donne le calcul qui mène d'un terme au suivant.
• Une **formule** donne $u(n)$ directement à partir de $n$.
:::

:::exemple
• $u(0) = 4$ et $u(n + 1) = 3u(n) - 5$. On avance terme par terme : $u(1) = 3 \times 4 - 5 = 7$, puis $u(2) = 3 \times 7 - 5 = 16$.
• $w(n) = n^2 + 1$. On remplace $n$ : $w(10) = 10^2 + 1 = 101$.
:::

Pour la boutique : $+ 500$ € par mois en colonne B, $+ 15\,\%$ par mois en colonne C.

` + FEUILLE + r`

On tape le premier terme en B2, puis la relation en B3 : ‹=B2+500›. Recopiée vers le bas, elle devient ‹=B3+500›. En C3, on tape ‹=C2*1,15›. Le rang n'est pas le numéro de la ligne : $u(3)$ se lit en B5.

En Python, la liste ‹L› garde les termes de $u(0)$ à $u(3)$ :

‹‹‹python
u = 2000
L = [u]
for k in range(3):
    u = u + 500
    L.append(u)
print(L)
‹‹‹`
      },
      {
        title: '3. Suites arithmétiques : on ajoute toujours autant',
        content: r`:::definition
$u$ est **arithmétique de raison $r$** si, pour tout $n$ :
$$u(n + 1) = u(n) + r$$
:::

:::propriete Terme de rang $n$
De $u(0)$ à $u(n)$, on ajoute $n$ fois $r$ :
$$u(n) = u(0) + n \times r$$
Si l'on part du rang $1$, il y a un pas de moins : $u(n) = u(1) + (n - 1) \times r$.
:::

:::exemple
Dans une cuve de $90$ L d'eau, on verse $12$ L par minute : $u(n + 1) = u(n) + 12$. Après $10$ minutes, $u(10) = 90 + 10 \times 12 = 210$ L.
:::

:::propriete Sens de variation
$u$ est **croissante** (les termes augmentent) si $r > 0$, **décroissante** si $r < 0$, **constante** si $r = 0$.
:::`
      },
      {
        title: '4. Suites géométriques : on multiplie toujours par autant',
        content: r`:::definition
$v$, à termes strictement positifs, est **géométrique de raison $q$** (avec $q > 0$) si, pour tout $n$ :
$$v(n + 1) = q \times v(n)$$
:::

| À chaque étape | Raison $q$ | Exemple |
|:---|---|---|
| hausse de $t\,\%$ | $1 + \dfrac{t}{100}$ | $+ 7\,\%$ : $1{,}07$ |
| baisse de $t\,\%$ | $1 - \dfrac{t}{100}$ | $- 12\,\%$ : $0{,}88$ |

:::propriete Terme de rang $n$
De $v(0)$ à $v(n)$, on multiplie $n$ fois par $q$ :
$$v(n) = v(0) \times q^n$$
:::

:::exemple
Une machine de $6\,000$ € perd $12\,\%$ de sa valeur par an : $v(n + 1) = 0{,}88 \times v(n)$. Après $3$ ans, $v(3) = 6\,000 \times 0{,}88^3 \approx 4\,089$ €.
:::

:::propriete Sens de variation
$v$ est **croissante** si $q > 1$, **décroissante** si $0 < q < 1$, **constante** si $q = 1$.
:::

Multiplier un nombre positif par $q$ l'agrandit si $q > 1$, le diminue si $q < 1$.

:::question La raison $0{,}3$ traduit-elle une baisse de $30\,\%$ ?
Non. Multiplier par $0{,}3$, c'est **garder** $30\,\%$ : la baisse est de $70\,\%$.
:::`
      },
      {
        title: '5. Reconnaître une suite, puis le démontrer',
        content: r`:::methode Avec quelques termes
• Les différences de deux termes consécutifs sont égales : la suite semble arithmétique.
• Leurs quotients sont égaux : elle semble géométrique.
:::

:::contre-exemple Ni arithmétique ni géométrique
Chaque année, un club garde $60\,\%$ de ses $100$ membres, puis en accueille $50$ : $w(n + 1) = 0{,}6 \times w(n) + 50$. On obtient $100$, $110$, $116$ : ni les différences ($10$, $6$) ni les quotients ($1{,}1$ ; $1{,}05$ environ) ne sont égaux.
:::

Un contre-exemple suffit pour dire **non**. Pour dire **oui**, il faut un calcul pour **tout** $n$.

:::exemple Deux démonstrations
• $u(n) = 8n + 3$. Pour tout $n$ :
$$\begin{aligned} & u(n + 1) - u(n) \\ &= 8(n + 1) + 3 - (8n + 3) = 8 \end{aligned}$$
$u$ est arithmétique de raison $8$.
• $v(n) = 4 \times 1{,}5^n$. Pour tout $n$ :
$$\begin{aligned} v(n + 1) &= 4 \times 1{,}5^n \times 1{,}5 \\ &= 1{,}5 \times v(n) \end{aligned}$$
$v$ est géométrique de raison $1{,}5$.
:::`
      },
      {
        title: '6. Croissance linéaire ou exponentielle ?',
        content: r`Le **nuage de points** d'une suite est formé des points $(n\ ;\ u(n))$. Pour la boutique : ronds pour $+ 500$ €, carrés pour $+ 15\,\%$.

` + CROISSANCES + r`

Pour une suite arithmétique, les points sont **alignés** : l'évolution est **linéaire**. Pour une suite géométrique, elle est **exponentielle** : les hausses grandissent, car on prend $15\,\%$ d'une somme qui grandit. Au rang $8$, les carrés passent devant : environ $6\,118$ €, contre $6\,000$ €.

Une baisse arithmétique (ronds) est régulière ; une baisse géométrique (carrés) ralentit :

` + BAISSES + r`

:::question $+ 15\,\%$ par mois pendant $2$ mois, est-ce $+ 30\,\%$ ?
Non : on multiplie par $1{,}15^2 = 1{,}3225$. La hausse est de $32{,}25\,\%$.
:::`
      },
      {
        title: '7. Additionner des termes',
        content: r`:::exemple Recettes de la boutique sur $12$ mois ($+ 500$ € par mois)
‹‹‹python
s = 0
u = 2000
for k in range(12):
    s = s + u
    u = u + 500
print(s)
‹‹‹
L'**accumulateur** ‹s› ajoute les termes un par un : $u(0) + u(1) + \dots + u(11) = 57\,000$. On met ‹s = s + u› **avant** ‹u = u + 500› : sinon, $u(0)$ est oublié.
:::

Au tableur, colonne D : ‹=B2› en D2, ‹=D2+B3› en D3, puis on recopie.`
      }
    ],
    methods: [
      {
        title: 'Méthode : Modéliser une évolution par une suite',
        example: r`Une médiathèque prête $1\,600$ livres ce mois-ci. (A) $90$ livres de plus par mois ; (B) $5\,\%$ de plus par mois. Combien de prêts dans deux mois ?`,
        steps: [
          r`**Choisir le rang de départ.** Au rang $n$, on est dans $n$ mois : $a(0) = b(0) = 1\,600$.`,
          r`**Traduire « de plus ».** $a(n + 1) = a(n) + 90$, donc $a(n) = 1\,600 + 90n$.`,
          r`**Traduire le pourcentage.** $b(n + 1) = 1{,}05 \times b(n)$, donc $b(n) = 1\,600 \times 1{,}05^n$.`,
          r`**Calculer et conclure.** $a(2) = 1\,780$ et $b(2) = 1\,764$ : (A) est devant.`
        ]
      },
      {
        title: 'Méthode : Déterminer un seuil',
        example: r`Une eau contient $50$ mg/L de nitrates. Chaque filtrage en retire $40\,\%$. Après combien de filtrages est-on sous $5$ mg/L ?`,
        steps: [
          r`**Écrire la relation.** $c(0) = 50$ et $c(n + 1) = 0{,}6 \times c(n)$.`,
          r`**Calculer terme par terme.** $50$ ; $30$ ; $18$ ; $10{,}8$ ; $6{,}48$ ; $3{,}888$.`,
          r`**Ou programmer.** On continue tant que $c \geqslant 5$.
‹‹‹python
c = 50
n = 0
while c >= 5:
    c = c * 0.6
    n = n + 1
print(n)
‹‹‹`,
          r`**Conclure en encadrant.** $c(4) = 6{,}48$ et $c(5) = 3{,}888$ : il faut $5$ filtrages.`
        ]
      },
      {
        title: 'Méthode : Trouver un seuil par une inéquation',
        example: r`Un atelier a $900$ vis et en utilise $70$ par jour : $u(n) = 900 - 70n$. Quand en a-t-il moins de $300$ ?`,
        steps: [
          r`**Écrire l'inéquation.** $900 - 70n < 300$, donc $600 < 70n$.`,
          r`**Isoler $n$.** $n > \dfrac{600}{70}$, et $\dfrac{600}{70} \approx 8{,}57$.`,
          r`**Conclure et vérifier.** Après $9$ jours : $u(8) = 340$ et $u(9) = 270$.`
        ]
      },
      {
        title: 'Méthode : Retrouver la raison avec deux termes',
        example: r`$u$ est arithmétique, $u(4) = 31$ et $u(9) = 66$. $v$ est géométrique, $v(0) = 50$ et $v(2) = 72$. Trouver les raisons.`,
        steps: [
          r`**Compter les pas.** $5$ pas de $4$ à $9$ ; $2$ pas de $0$ à $2$.`,
          r`**Suite arithmétique : diviser l'écart.** $5r = 66 - 31 = 35$, donc $r = 7$.`,
          r`**Suite géométrique : passer par $q^2$.** $q^2 = \dfrac{72}{50} = 1{,}44$, donc $q = 1{,}2$.`,
          r`**Contrôler.** $50 \times 1{,}2 \times 1{,}2 = 72$.`
        ]
      },
      {
        title: 'Méthode : Calculer une somme de termes',
        example: r`Une fleuriste pose $14$ pots sur la première étagère, puis $3$ de plus à chaque étagère. Combien de pots sur $10$ étagères ?`,
        steps: [
          r`**Trouver le dernier terme.** $u(1) = 14$, puis $9$ pas de $3$ : $u(10) = 14 + 9 \times 3 = 41$.`,
          r`**Regrouper par paires.** $14 + 41 = 55$, $17 + 38 = 55$… Il y a $5$ paires.`,
          r`**Conclure.** $5 \times 55 = 275$ pots. Pour une suite géométrique, on additionne terme par terme.`
        ]
      }
    ],
    traps: [
      r`Une baisse de $3\,\%$ donne $q = 0{,}97$, et non $0{,}03$. Une hausse de $6\,\%$ donne $1{,}06$, et non $1{,}6$.`,
      r`Si le premier terme est $u(1)$, on arrive à $u(12)$ après $11$ pas, et non $12$.`,
      r`Trois termes ne prouvent rien : $1$, $2$, $4$ peut continuer par $8$ ou par $7$.`
    ],
    recap: [
      r`Arithmétique : $u(n + 1) = u(n) + r$ et $u(n) = u(0) + nr$. Points alignés.`,
      r`Géométrique : $v(n + 1) = q \times v(n)$ et $v(n) = v(0) \times q^n$.`,
      r`Hausse de $t\,\%$ : $q = 1 + \dfrac{t}{100}$ ; baisse : $q = 1 - \dfrac{t}{100}$.`,
      r`Croissante si $r > 0$ ou $q > 1$ ; décroissante si $r < 0$ ou $0 < q < 1$.`,
      r`Seuil : boucle ‹while› et compteur. Somme : boucle ‹for› et accumulateur.`
    ],
    flashcards: avant.flashcards
  };
})();
