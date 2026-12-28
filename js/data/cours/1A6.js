/**
 * Cours 1A6 : suites arithmétiques et suites géométriques. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  // Dessin : ces quelques fonctions sont ici, car les pages publiques et les tests chargent les cours sans les générateurs.
  const C = { encre: 'var(--text-main, #0f172a)', gris: 'var(--text-muted, #64748b)', fond: 'var(--bg-surface, #ffffff)', bleu: 'var(--fig-bleu, #2563eb)', orange: 'var(--fig-orange, #b45309)' };
  const R = (v) => Math.round(v * 10) / 10;
  const fig = (w, h, dit, dessin) => `<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${dit}" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">${dessin}</svg>`;
  /** Texte bordé de la couleur du fond, pour rester lisible sur un trait. a : start, middle ou end */
  const T = (x, y, s, c = C.encre, a = 'middle', t = 13) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${a}" font-size="${t}" font-weight="600" fill="${c}" stroke="${C.fond}" stroke-width="5" stroke-linejoin="round" paint-order="stroke">${s}</text>`;
  const L = (x1, y1, x2, y2, c = C.encre, w = 2, d = '') => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${d && ` stroke-dasharray="${d}"`}/>`;
  const tete = (x, y, dx, dy) => `<polygon points="${x},${y} ${x - 9 * dx - 4 * dy},${y - 9 * dy - 4 * dx} ${x - 9 * dx + 4 * dy},${y - 9 * dy + 4 * dx}" fill="${C.encre}"/>`;
  const range = (n) => [...Array(n).keys()];

  // Points alignés ou non : u(n) = 2 + 3n en bleu, v(n) = 2^n en orange
  const X = (n) => 40 + 62 * n, Y = (y) => 274 - 15 * y;
  const POINTS = fig(330, 304, 'Points des deux suites pour n de 0 à 4. En ronds bleus, la suite arithmétique de termes 2 ; 5 ; 8 ; 11 ; 14 : les points sont alignés sur une droite en pointillés. En carrés orange, la suite géométrique de termes 1 ; 2 ; 4 ; 8 ; 16 : les points montent de plus en plus vite et ne sont pas alignés.',
    range(9).map((k) => L(X(0), Y(2 * k), X(4) + 14, Y(2 * k), C.gris, 0.4) + (k ? T(X(0) - 9, Y(2 * k) + 4, 2 * k, C.gris, 'end', 12) : '')).join('') + range(5).map((n) => L(X(n), Y(0), X(n), Y(16), C.gris, 0.4) + T(X(n), Y(0) + 19, n, C.gris, 'middle', 12)).join('')
    + L(X(0), Y(0), X(4) + 24, Y(0), C.encre, 1.6) + tete(X(4) + 32, Y(0), 1, 0) + L(X(0), Y(0), X(0), Y(17) + 2, C.encre, 1.6) + tete(X(0), Y(17) - 5, 0, -1)
    + L(X(0), Y(2), X(4), Y(14), C.bleu, 1.5, '4 5')
    + range(5).map((n) => `<circle cx="${X(n)}" cy="${Y(2 + 3 * n)}" r="5" fill="${C.bleu}"/><rect x="${X(n) - 4.5}" y="${Y(2 ** n) - 4.5}" width="9" height="9" fill="${C.orange}"/>`).join('')
    + T(X(1) + 4, Y(9.3), '+ 3 à chaque rang', C.bleu, 'middle') + T(X(3) + 20, Y(4.6), '× 2 à chaque rang', C.orange, 'middle'));

  // Deux escaliers 1 + 2 + 3 + 4 + 5 forment un rectangle de 5 lignes et 6 colonnes
  const c = 34;
  const ESCALIER = fig(262, 222, 'Rectangle de 5 lignes et 6 colonnes, soit 30 cases. En bleu, un escalier de 1, 2, 3, 4 puis 5 cases, de haut en bas. En orange, le même escalier retourné remplit le reste : 5, 4, 3, 2 puis 1 cases.',
    range(5).map((i) => range(6).map((j) => `<rect x="${40 + c * j}" y="${10 + c * i}" width="${c}" height="${c}" fill="${j <= i ? C.bleu : C.orange}" fill-opacity="${j <= i ? 0.5 : 0.16}" stroke="${C.gris}" stroke-width="1"/>`).join('')).join('')
    + `<polyline points="${[[40, 10], ...range(5).flatMap((i) => [[74 + c * i, 10 + c * i], [74 + c * i, 44 + c * i]])].map((p) => p.join(',')).join(' ')}" fill="none" stroke="${C.encre}" stroke-width="2.5"/>`
    + `<rect x="40" y="10" width="${6 * c}" height="${5 * c}" fill="none" stroke="${C.encre}" stroke-width="2.5"/>`
    + range(5).map((i) => T(24, 32 + c * i, i + 1, C.bleu, 'middle', 14)).join('') + T(40 + 3 * c, 204, '5 + 1 = 6 colonnes', C.encre));

  const PROGRAMME = '\n\n' + ['```python', 'n = 0', 'b = 2000', 'while b <= 2000 + 100 * n:', '    n = n + 1', '    b = b * 1.04', 'print(n)', '```'].join('\n') + '\n\n';

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['1A6'] || {};
  window.MATHS_COURSES['1A6'] = {
    title: '1A6 : Suites arithmétiques et suites géométriques',
    domain: 'Analyse et Suites',
    intro: r`Deux villages ont chacun $2\,000$ habitants. Le premier gagne $100$ habitants par an. Le second grandit de $4\,\%$ par an. La première année, le second n'en gagne que $80$.

**La question du chapitre :** le second village dépassera-t-il un jour le premier ? À partir de quand ?`,
    prerequis: [
      { id: '1A5', pour: 'calculer les termes d\'une suite, étudier le signe de $u_{n+1} - u_n$' },
      { id: '2N5', pour: 'associer un coefficient multiplicateur à une hausse ou à une baisse' },
      { id: '1A4', pour: 'faire le lien avec l\'exponentielle' }
    ],
    objectives: [
      'Reconnaître une suite arithmétique ou géométrique et trouver sa raison.',
      'Exprimer $u_n$ en fonction de $n$, à partir de $u_0$, de $u_1$ ou d\'un autre terme.',
      'Donner le sens de variation et le comportement de la suite.',
      'Modéliser une évolution constante, en valeur ou en pourcentage.',
      'Calculer une somme de termes consécutifs.',
      'Trouver à partir de quel rang un seuil est dépassé.'
    ],
    keyPoints: [
      {
        title: '1. Suites arithmétiques : ajouter toujours le même nombre',
        content: r`:::definition
Une suite $(u_n)$ est **arithmétique** s'il existe un nombre $r$ tel que, pour tout $n$ :
$$u_{n+1} = u_n + r$$
Le nombre $r$ est la **raison**. Il peut être négatif.
:::

:::propriete Terme général
Pour tous rangs $n$ et $p$ :
$$u_n = u_0 + nr \quad \text{et} \quad u_n = u_p + (n - p)r$$
:::

:::exemple Le premier village
Après $n$ années, il a $a_n$ habitants : $a_0 = 2\,000$ et $r = 100$. Donc $a_n = 2\,000 + 100n$, et $a_{10} = 3\,000$.
:::

:::demonstration
1) Soit $v_n = u_n - nr$.
2) $v_{n+1} - v_n = u_{n+1} - u_n - r = r - r = 0$ : la suite $(v_n)$ est constante.
3) Donc $v_n = v_0 = u_0$, c'est-à-dire $u_n = u_0 + nr$.
4) Par différence, $u_n - u_p = (n - p)r$.
:::

:::question Une suite de raison $5$ commence à $u_1 = 8$. Combien vaut $u_{10}$ ?
De $u_1$ à $u_{10}$, on fait $9$ pas, et non $10$ : $u_{10} = 8 + 9 \times 5 = 53$.
:::`
      },
      {
        title: '2. Suites géométriques : multiplier toujours par le même nombre',
        content: r`:::definition
Une suite $(u_n)$ est **géométrique** s'il existe un nombre $q$ non nul tel que, pour tout $n$ :
$$u_{n+1} = q \times u_n$$
Le nombre $q$ est la **raison**.
:::

:::propriete Terme général
Pour tous rangs $n$ et $p$, avec $n \geqslant p$ :
$$u_n = u_0 \times q^n \quad \text{et} \quad u_n = u_p \times q^{n-p}$$
:::

:::exemple
Si $u_0 = 7$ et $q = -2$, alors $u_4 = 7 \times (-2)^4 = 7 \times 16 = 112$. La puissance se calcule avant le produit.
:::

:::demonstration
1) Soit $w_n = \dfrac{u_n}{q^n}$, possible car $q \neq 0$.
2) $w_{n+1} = \dfrac{q\,u_n}{q^{n+1}} = \dfrac{u_n}{q^n} = w_n$ : la suite $(w_n)$ est constante.
3) Donc $w_n = w_0 = u_0$, c'est-à-dire $u_n = u_0 \times q^n$.
:::`
      },
      {
        title: '3. Reconnaître une suite, par le calcul ou sur un graphique',
        content: r`| | Arithmétique | Géométrique |
|---|---|---|
| Ce qui est constant | $u_{n+1} - u_n$ | $\dfrac{u_{n+1}}{u_n}$, si aucun terme n'est nul |
| Formule | $u_n = a + bn$ | $u_n = a \times b^n$ |
| Raison | $b$ | $b$ |

` + POINTS + r`

Les ronds bleus sont **alignés** : on monte de $3$ à chaque rang. Les points d'une suite arithmétique sont sur la droite d'équation $y = u_0 + rx$ : c'est une croissance **linéaire**. Les carrés orange ne sont pas alignés : quand $q > 1$ et $u_0 > 0$, la croissance est dite **exponentielle**.

:::contre-exemple Ni l'une ni l'autre
Soit $u_n = n^2 + 3$. Alors $u_0 = 3$, $u_1 = 4$ et $u_2 = 7$. Les différences $1$ et $3$ ne sont pas égales, les quotients $\dfrac{4}{3}$ et $\dfrac{7}{4}$ non plus. Ici, trois termes suffisent pour dire **non**.
:::

:::question Les trois premiers termes sont $2$, $4$ et $6$. La suite est-elle arithmétique ?
On ne peut pas le savoir : trois termes ne prouvent rien pour les suivants. Pour dire **oui**, on calcule $u_{n+1} - u_n$ pour **tout** $n$.
:::`
      },
      {
        title: '4. Sens de variation et comportement',
        content: r`:::propriete
**Arithmétique** : croissante si $r > 0$, décroissante si $r < 0$, constante si $r = 0$.

**Géométrique** :

| | $0 < q < 1$ | $q > 1$ |
|---|---|---|
| $u_0 > 0$ | décroissante | croissante |
| $u_0 < 0$ | croissante | décroissante |

Si $q = 1$, la suite est constante. Si $q < 0$ et $u_0 \neq 0$, les signes alternent : elle n'est ni croissante ni décroissante.
:::

:::exemple
Pour $u_n = -5 \times 2^n$, les termes sont $-5$ ; $-10$ ; $-20$… La raison est plus grande que $1$, et pourtant la suite est décroissante.
:::

:::demonstration
$u_{n+1} - u_n = u_0\,q^{n+1} - u_0\,q^n = u_0\,q^n(q - 1)$. Si $q > 0$, ce nombre a le signe de $u_0(q - 1)$.
:::

Quand $n$ devient grand, on observe (limites démontrées en Terminale) :
• si $q > 1$, $q^n$ devient aussi grand que l'on veut ;
• si $-1 < q < 1$, $q^n$ se rapproche de $0$ : $0{,}8^{20} \approx 0{,}01$ ;
• si $q \leqslant -1$, la suite $(q^n)$ n'a pas de limite.`
      },
      {
        title: '5. Modéliser une évolution',
        content: r`:::propriete
• Ajouter chaque fois le même **nombre** : suite **arithmétique**.
• Augmenter chaque fois de $t\,\%$ : suite **géométrique** de raison $1 + \dfrac{t}{100}$.
• Diminuer chaque fois de $t\,\%$ : suite **géométrique** de raison $1 - \dfrac{t}{100}$.
:::

:::exemple Le second village
Augmenter de $4\,\%$, c'est garder $100\,\%$ et ajouter $4\,\%$ : on multiplie par $1{,}04$. Donc $b_n = 2\,000 \times 1{,}04^n$, et $b_{10} \approx 2\,960$. Il est encore derrière le premier.
:::

:::question Pourquoi la raison n'est-elle pas $0{,}04$ ?
Multiplier par $0{,}04$ donne **seulement** l'augmentation. Le village passerait de $2\,000$ à $80$ habitants.
:::

**Placements.** Intérêts **simples** : la même somme chaque année, suite arithmétique. Intérêts **composés** : les intérêts rapportent à leur tour, suite géométrique.

**À savoir lire :** le coefficient $0{,}93$ correspond à une baisse de $7\,\%$.

**Lien avec l'exponentielle.** $e^{an} = (e^a)^n$ : la suite de terme général $e^{an}$ est géométrique de raison $e^a$.`
      },
      {
        title: '6. Somme de termes d\'une suite arithmétique',
        content: r`:::propriete Somme des premiers entiers
$$1 + 2 + \dots + n = \frac{n(n + 1)}{2}$$
:::

` + ESCALIER + r`

L'escalier bleu compte $1 + 2 + 3 + 4 + 5$ cases. Deux escaliers forment un rectangle de $5 \times 6 = 30$ cases. Un seul en compte donc $15$.

:::demonstration
1) On écrit $S$ dans les deux sens : $S = 1 + 2 + \dots + n$ et $S = n + (n - 1) + \dots + 1$.
2) On ajoute colonne par colonne. Chaque colonne donne $n + 1$, et il y a $n$ colonnes.
3) Donc $2S = n(n + 1)$, puis on divise par $2$.
:::

:::propriete Cas général
$$S = \text{nombre de termes} \times \frac{\text{premier} + \text{dernier}}{2}$$
De $u_p$ à $u_n$, il y a $n - p + 1$ termes. De $u_0$ à $u_n$, il y en a $n + 1$.
:::

La preuve est la même : chaque colonne donne $\text{premier} + \text{dernier}$.

:::exemple
De $u_3$ à $u_8$, il y a $8 - 3 + 1 = 6$ termes. Si $u_3 = 10$ et $u_8 = 25$, leur somme est $6 \times \dfrac{10 + 25}{2} = 105$.
:::`
      },
      {
        title: '7. Somme de termes d\'une suite géométrique',
        content: r`:::propriete
Si $q \neq 1$ :
$$1 + q + q^2 + \dots + q^n = \frac{1 - q^{n+1}}{1 - q}$$
Pour des termes consécutifs d'une suite géométrique :
$$S = \text{premier} \times \frac{1 - q^{\text{nombre de termes}}}{1 - q}$$
:::

:::demonstration
1) On pose $S = 1 + q + \dots + q^n$.
2) On multiplie par $q$ : $qS = q + q^2 + \dots + q^{n+1}$.
3) On soustrait. Les termes communs disparaissent : $S - qS = 1 - q^{n+1}$.
4) On factorise : $(1 - q)S = 1 - q^{n+1}$. Comme $q \neq 1$, on divise par $1 - q$.
:::

:::exemple
$1 + 4 + 16 + 64 = \dfrac{1 - 4^4}{1 - 4} = \dfrac{-255}{-3} = 85$. Il y a **quatre** termes, de $4^0$ à $4^3$.
:::

Si $q = 1$, tous les termes sont égaux : on multiplie le premier par leur nombre.`
      },
      {
        title: '8. À partir de quand ? Chercher un seuil',
        content: r`Retour aux villages. On compare $a_n$ et $b_n$ rang par rang, au tableur ou à la calculatrice.

| $n$ | $10$ | $11$ | $12$ |
|---|---|---|---|
| $a_n$ | $3\,000$ | $3\,100$ | $3\,200$ |
| $b_n$ (arrondi) | $2\,960$ | $3\,079$ | $3\,202$ |

Le second village passe devant au bout de $12$ ans. Ce programme trouve ce rang : il avance d'une année **tant que** le second n'est pas devant.` + PROGRAMME + r`On admet qu'une croissance exponentielle finit toujours par dépasser une croissance linéaire.`
      }
    ],
    methods: [
      {
        title: 'Méthode : Montrer qu\'une suite est arithmétique ou géométrique',
        example: r`Étudier la nature de $u_n = 9 - 4n$ et de $v_n = 5 \times 3^{n+1}$.`,
        steps: [
          r`**Choisir le test.** Formule du type $a + bn$ : on calcule une différence. Exposant $n$ : on exprime $v_{n+1}$ avec $v_n$.`,
          r`**Tester $(u_n)$.** $u_{n+1} - u_n = 9 - 4(n + 1) - (9 - 4n) = -4$, constante : suite arithmétique de raison $-4$, avec $u_0 = 9$.`,
          r`**Tester $(v_n)$.** $v_{n+1} = 5 \times 3^{n+2} = 3 \times v_n$ : suite géométrique de raison $3$, avec $v_0 = 5 \times 3 = 15$.`
        ]
      },
      {
        title: 'Méthode : Trouver la raison et le premier terme avec deux termes',
        example: r`(1) $(u_n)$ est arithmétique, $u_4 = 9$ et $u_{10} = 33$. (2) $(v_n)$ est géométrique, $q > 0$, $v_2 = 20$ et $v_4 = 80$.`,
        steps: [
          r`**Compter les pas.** De $u_4$ à $u_{10}$ : $6$ pas. De $v_2$ à $v_4$ : $2$ pas.`,
          r`**Trouver la raison.** (1) $6r = 33 - 9 = 24$, donc $r = 4$. (2) $q^2 = 80 \div 20 = 4$ et $q > 0$, donc $q = 2$.`,
          r`**Revenir au rang 0.** (1) $u_0 = 9 - 4 \times 4 = -7$, donc $u_n = -7 + 4n$. (2) $v_0 = 20 \div 2^2 = 5$, donc $v_n = 5 \times 2^n$.`,
          r`**Trouver un rang.** $u_n = 53$ équivaut à $4n = 60$, soit $n = 15$.`
        ]
      },
      {
        title: 'Méthode : Calculer une somme de termes d\'une suite arithmétique',
        example: r`Calculer $S = 9 + 14 + 19 + \dots + 104$.`,
        steps: [
          r`**Reconnaître la suite.** On ajoute $5$ à chaque fois : $u_0 = 9$ et $u_n = 9 + 5n$.`,
          r`**Compter les termes.** $9 + 5n = 104$ donne $n = 19$. De $u_0$ à $u_{19}$, il y a $20$ termes.`,
          r`**Appliquer la formule.** $S = 20 \times \dfrac{9 + 104}{2} = 1\,130$.`
        ]
      },
      {
        title: 'Méthode : Calculer la somme des puissances consécutives',
        example: r`Calculer $S = 5 + 10 + 20 + \dots + 640$.`,
        steps: [
          r`**Reconnaître la suite.** On multiplie par $2$ à chaque fois : $u_n = 5 \times 2^n$.`,
          r`**Compter les termes.** $5 \times 2^n = 640$ donne $2^n = 128$, donc $n = 7$. Il y a $8$ termes.`,
          r`**Appliquer la formule.** $S = 5 \times \dfrac{1 - 2^8}{1 - 2} = 5 \times 255 = 1\,275$.`
        ]
      },
      {
        title: 'Méthode : Calculer une somme de termes géométriques en situation',
        example: r`Une coureuse fait $20$ km la première semaine, puis $5\,\%$ de plus chaque semaine. Quelle distance totale en $8$ semaines ?`,
        steps: [
          r`**Modéliser.** Suite géométrique de premier terme $d_1 = 20$ et de raison $1{,}05$. De $d_1$ à $d_8$, il y a $8$ termes.`,
          r`**Appliquer la formule.** $S = 20 \times \dfrac{1 - 1{,}05^8}{1 - 1{,}05} \approx 191$.`,
          r`**Conclure.** Environ $191$ km, un peu plus que $8 \times 20 = 160$ km.`
        ]
      },
      {
        title: 'Méthode : Trouver à partir de quand un seuil est franchi',
        example: r`Une machine achetée $6\,000$ € perd $15\,\%$ de sa valeur par an. À partir de quand vaut-elle moins de $3\,000$ € ?`,
        steps: [
          r`**Modéliser.** $V_n = 6\,000 \times 0{,}85^n$ : la suite est décroissante.`,
          r`**Encadrer le seuil.** $V_4 \approx 3\,132$ et $V_5 \approx 2\,662$.`,
          r`**Conclure.** La suite décroît, donc $V_n < 3\,000$ dès $n = 5$ : au bout de $5$ ans.`
        ]
      },
      {
        title: 'Méthode : Utiliser une suite auxiliaire géométrique (pour aller plus loin)',
        example: r`Soit $u_0 = 2$ et $u_{n+1} = 0{,}6\,u_n + 4$. Exprimer $u_n$ en fonction de $n$.`,
        steps: [
          r`**Chercher le nombre qui ne change pas.** $\ell = 0{,}6\ell + 4$ donne $0{,}4\ell = 4$, soit $\ell = 10$. On pose $v_n = u_n - 10$.`,
          r`**Montrer que $(v_n)$ est géométrique.** $v_{n+1} = 0{,}6u_n + 4 - 10 = 0{,}6(u_n - 10) = 0{,}6v_n$.`,
          r`**Conclure.** $v_0 = -8$, donc $v_n = -8 \times 0{,}6^n$ et $u_n = 10 - 8 \times 0{,}6^n$.`
        ]
      }
    ],
    traps: [
      r`**Prendre $0{,}05$ comme raison d'une hausse de $5\,\%$.** La raison est $1{,}05$.`,
      r`**Compter $n$ termes de $u_0$ à $u_n$.** Il y en a $n + 1$, car $u_0$ compte aussi.`,
      r`**Écrire $u_n = u_1 + nr$.** De $u_1$ à $u_n$, il n'y a que $n - 1$ pas : $u_n = u_1 + (n - 1)r$.`,
      r`**Additionner des pourcentages.** Deux hausses de $5\,\%$ donnent $1{,}05^2 = 1{,}1025$, soit $10{,}25\,\%$ de hausse.`
    ],
    recap: [
      r`**Arithmétique** : $u_{n+1} = u_n + r$ et $u_n = u_0 + nr$. Points alignés.`,
      r`**Géométrique** : $u_{n+1} = q\,u_n$ et $u_n = u_0 \times q^n$.`,
      r`Hausse de $t\,\%$ : raison $1 + \dfrac{t}{100}$. Baisse de $t\,\%$ : raison $1 - \dfrac{t}{100}$.`,
      r`De $u_p$ à $u_n$ : $n - p + 1$ termes.`,
      r`$1 + 2 + \dots + n = \dfrac{n(n + 1)}{2}$ et, si $q \neq 1$, $1 + q + \dots + q^n = \dfrac{1 - q^{n+1}}{1 - q}$.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
