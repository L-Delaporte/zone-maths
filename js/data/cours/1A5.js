/**
 * Cours 1A5 : généralités sur les suites. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const C = { encre: 'var(--text-main, #0f172a)', gris: 'var(--text-muted, #64748b)', fond: 'var(--bg-surface, #ffffff)', bleu: 'var(--fig-bleu, #2563eb)', rouge: 'var(--fig-rouge, #dc2626)', vert: 'var(--fig-vert, #047857)', orange: 'var(--fig-orange, #b45309)' };
  const R = (v) => Math.round(v * 10) / 10;
  const fig = (w, h, dit, dessin) => `<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${dit}" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">${dessin}</svg>`;
  /** Texte bordé de la couleur du fond, pour rester lisible sur un trait. a : start, middle ou end */
  const T = (x, y, s, c = C.encre, a = 'middle', t = 13) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${a}" font-size="${t}" font-weight="600" fill="${c}" stroke="${C.fond}" stroke-width="5" stroke-linejoin="round" paint-order="stroke">${String(s).replace(/-(?=\d)/, '−')}</text>`;
  const L = (x1, y1, x2, y2, c = C.encre, w = 2) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const point = (x, y, c) => `<circle cx="${R(x)}" cy="${R(y)}" r="4" fill="${c}"/>`;
  const fleche = (x1, y1, x2, y2, c = C.encre, w = 1.6) => {
    const a = Math.atan2(y2 - y1, x2 - x1), p = (t) => `${R(x2 - 9 * Math.cos(a + t))},${R(y2 - 9 * Math.sin(a + t))}`;
    return L(x1, y1, x2 - 5 * Math.cos(a), y2 - 5 * Math.sin(a), c, w) + `<polygon points="${R(x2)},${R(y2)} ${p(0.42)} ${p(-0.42)}" fill="${c}"/>`;
  };

  // Le jeu en ligne : u(0) = 100 et u(n+1) = 0,6 u(n) + 120
  const J = (x) => 0.6 * x + 120, JEU = [100];
  for (let i = 0; i < 7; i++) JEU.push(J(JEU[i]));

  const NUAGE = (() => {
    const X = (n) => 46 + 40 * n, Y = (y) => 196 - 0.52 * y;
    return fig(330, 232, 'Nuage de points de la suite, dans un repère. En abscisse, le rang n de 0 à 6 ; en ordonnée, le terme. Points isolés : (0 ; 100), (1 ; 180), (2 ; 228), puis environ 257, 274, 284 et 291. Les points montent de moins en moins, sous une droite horizontale en pointillés à la hauteur 300.',
      [0, 1, 2, 3, 4, 5, 6].map((n) => L(X(n), Y(0), X(n), Y(320), C.gris, 0.4) + T(X(n), Y(0) + 17, n, C.gris, 'middle', 12)).join('')
      + [100, 200, 300].map((y) => (y < 300 ? L(X(0), Y(y), X(6.4), Y(y), C.gris, 0.4) : '') + T(X(0) - 7, Y(y) + 4, y, C.gris, 'end', 12)).join('')
      + `<line x1="${X(0)}" y1="${Y(300)}" x2="${X(6.4)}" y2="${Y(300)}" stroke="${C.vert}" stroke-width="2" stroke-dasharray="6 5"/>`
      + fleche(X(0), Y(0), X(6.75), Y(0)) + fleche(X(0), Y(0), X(0), Y(345))
      + JEU.slice(0, 7).map((v, n) => point(X(n), Y(v), C.bleu)).join('')
      + T(X(6.75), Y(0) + 17, 'n', C.encre) + T(X(0) + 9, Y(338), 'uₙ', C.encre, 'start')
      + T(X(1) + 9, Y(180) + 15, '(1 ; 180)', C.bleu, 'start') + T(X(2) + 9, Y(228) + 16, '(2 ; 228)', C.bleu, 'start'));
  })();

  const ESCALIER = (() => {
    const X = (x) => 30 + 0.8 * x, Y = (y) => 284 - 0.8 * y, S = [];
    for (let i = 0; i < 3; i++) S.push(L(X(JEU[i]), Y(i ? JEU[i] : 0), X(JEU[i]), Y(JEU[i + 1]), C.orange, 2.4), L(X(JEU[i]), Y(JEU[i + 1]), X(JEU[i + 1]), Y(JEU[i + 1]), C.orange, 2.4));
    const chute = [1, 2, 3].map((i) => `<line x1="${R(X(JEU[i]))}" y1="${R(Y(JEU[i]))}" x2="${R(X(JEU[i]))}" y2="${R(Y(0))}" stroke="${C.orange}" stroke-width="1.4" stroke-dasharray="3 4"/>`).join('');
    return fig(330, 312, 'Escalier d\'une suite récurrente. La droite d\'équation y = 0,6x + 120 et la droite d\'équation y = x se coupent au point (300 ; 300). On part de u0 = 100 sur l\'axe des abscisses, on monte jusqu\'à la première droite, on va horizontalement jusqu\'à la droite y = x, puis on recommence. Des pointillés descendent vers l\'axe et donnent u1 = 180, u2 = 228, et u3, proche de 257. Les marches se resserrent vers le point (300 ; 300).',
      fleche(X(0), Y(0), X(355), Y(0)) + fleche(X(0), Y(0), X(0), Y(345))
      + L(X(0), Y(0), X(335), Y(335), C.vert) + L(X(0), Y(120), X(340), Y(J(340)), C.bleu) + chute + S.join('')
      + JEU.slice(0, 4).map((v, i) => T(X(v), Y(0) + 18, 'u' + '₀₁₂₃'[i], C.orange)).join('')
      + point(X(300), Y(300), C.encre) + T(X(300) - 8, Y(300) - 12, '(300 ; 300)', C.encre, 'end')
      + T(X(0) + 8, Y(120) - 50, 'y = f(x)', C.bleu, 'start') + T(X(48) + 8, Y(48) + 9, 'y = x', C.vert, 'start'));
  })();

  const py = (...l) => '\n\n' + ['```python', ...l, '```'].join('\n') + '\n\n';

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['1A5'] || {};
  window.MATHS_COURSES['1A5'] = {
    title: '1A5 : Généralités sur les suites numériques et sens de variation',
    domain: 'Analyse et Suites',
    intro: r`Un jeu en ligne démarre avec $100$ joueurs. Chaque mois, $40\,\%$ des joueurs arrêtent, et $120$ nouveaux arrivent. Leur nombre va-t-il augmenter sans fin ?

**La question du chapitre :** comment décrire une quantité qui change étape par étape, et prouver qu'elle augmente ?`,
    prerequis: [
      { id: '2N5', pour: 'traduire « augmenter de $5\\,\\%$ » par une multiplication' },
      { id: '2A2', pour: 'dire ce qu\'est une fonction croissante' },
      { id: '1A1', pour: 'étudier un signe, raisonner par cas et par l\'absurde' }
    ],
    objectives: [
      'Distinguer le rang, le terme et le terme suivant.',
      'Calculer des termes avec une formule, une récurrence ou un programme Python.',
      'Traduire une situation, un motif ou un dénombrement par une suite.',
      'Représenter une suite par un nuage de points ou un escalier.',
      r`Étudier le sens de variation avec $u_{n+1} - u_n$, $\frac{u_{n+1}}{u_n}$ ou une fonction.`,
      'Conjecturer une limite et chercher un seuil.',
      'Raisonner par cas et par l\'absurde.'
    ],
    keyPoints: [
      {
        title: '1. Une suite : des rangs et des termes',
        content: r`:::definition
Une **suite** associe un nombre à chaque entier naturel $n$. Ce nombre est le **terme de rang $n$**. On le note $u_n$ ou $u(n)$. La suite entière se note $(u_n)$ ou $(u(n))$. Elle peut aussi commencer au rang $1$.
:::

:::exemple Le jeu en ligne
On note $u_n$ le nombre de joueurs au bout de $n$ mois.

| Rang $n$ | $0$ | $1$ | $2$ |
|---|---|---|---|
| Terme $u_n$ | $100$ | $180$ | $228$ |
:::

:::attention $u_{n+1}$ n'est pas $u_n + 1$
Avec $n = 1$ : $u_{n+1} = u_2 = 228$ est le terme **suivant**, mais $u_n + 1 = 180 + 1 = 181$.
:::

:::question Combien y a-t-il de termes de $u_0$ à $u_5$ ?
Il y en a $6$, et non $5$ : on compte aussi $u_0$. Leur somme commence donc par $u_0$.
:::`
      },
      {
        title: '2. Formule explicite ou relation de récurrence',
        content: r`:::definition Formule explicite
$u_n = f(n)$ : chaque terme se calcule **directement** à partir de son rang.
:::

:::exemple
Soit $u_n = 2n^2 - 5n$.
• $u_4 = 2 \times 4^2 - 5 \times 4 = 12$.
• On remplace $n$ par $n + 1$, entre parenthèses :
$$\begin{aligned} u_{n+1} &= 2(n + 1)^2 - 5(n + 1) \\ &= 2n^2 - n - 3 \end{aligned}$$
:::

:::definition Relation de récurrence
On donne le **premier terme** et une règle $u_{n+1} = f(u_n)$ : chaque terme se calcule à partir du **précédent**.
:::

:::exemple
Dans le jeu, il reste $60\,\%$ des joueurs et $120$ arrivent : $u_0 = 100$ et $u_{n+1} = 0{,}6u_n + 120$.
• Avec $n = 0$ : $u_1 = 0{,}6 \times 100 + 120 = 180$.
• Avec $n = 1$ : $u_2 = 0{,}6 \times 180 + 120 = 228$.
:::

:::remarque
La règle peut contenir $n$, le rang du terme **de départ**. Si $w_0 = 4$ et $w_{n+1} = w_n + 3n$, alors $w_1 = 4 + 3 \times 0 = 4$, puis $w_2 = 4 + 3 \times 1 = 7$.
:::

:::question Avec $u_{n+1} = 0{,}6u_n + 120$, a-t-on $u_{10} = 0{,}6 \times 10 + 120$ ?
Non : $10$ est un rang, pas un terme. On a $u_{10} = 0{,}6u_9 + 120$ : il faut d'abord calculer $u_9$.
:::

:::remarque Questions inverses
• Retrouver $u_0$ si $u_1 = 180$ : on résout $0{,}6u_0 + 120 = 180$, donc $u_0 = 100$.
• Retrouver $a$ et $b$ dans $u_{n+1} = au_n + b$ : on résout $u_1 = au_0 + b$ et $u_2 = au_1 + b$.
:::`
      },
      {
        title: '3. Le nuage de points d\'une suite',
        content: r`On place les points de coordonnées $(n ; u_n)$. Voici le jeu en ligne :

` + NUAGE + r`

L'**abscisse** est le rang, l'**ordonnée** est le terme. Les points restent isolés.

:::exemple Lire dans les deux sens
À l'abscisse $2$, on lit $u_2 = 228$. À l'ordonnée $180$, on lit le rang $n = 1$.
:::`
      },
      {
        title: '4. Traduire une situation par une suite',
        content: r`| À chaque étape, la quantité… | Relation |
|---|---|
| augmente de $5$ | $u_{n+1} = u_n + 5$ |
| augmente de $5\,\%$ | $u_{n+1} = 1{,}05u_n$ |
| baisse de $20\,\%$, puis gagne $30$ | $u_{n+1} = 0{,}8u_n + 30$ |

:::exemple Un dénombrement
On relie $n$ villes, chacune à toutes les autres, par une route. Soit $p_n$ le nombre de routes.
• Une ville de plus demande $n$ routes nouvelles : $p_1 = 0$ et $p_{n+1} = p_n + n$.
• Chaque ville a $n - 1$ routes, et chaque route est comptée deux fois : $p_n = \dfrac{n(n - 1)}{2}$.
:::

:::exemple Un algorithme
Pour le jeu, la boucle passe **six** fois au terme suivant : on obtient $u_6$.` + py('u = 100', 'for i in range(6):', '    u = 0.6 * u + 120', 'print(u)') + r`Il affiche environ $290{,}7$.
:::
`
      },
      {
        title: '5. Le sens de variation',
        content: r`:::definition
• $(u_n)$ est **croissante** si, pour tout entier naturel $n$, $u_{n+1} \geqslant u_n$.
• $(u_n)$ est **décroissante** si, pour tout entier naturel $n$, $u_{n+1} \leqslant u_n$.

Avec $>$ ou $<$, on ajoute **strictement**. Avec $=$, la suite est **constante**. Une suite croissante ou décroissante est dite **monotone**.
:::

:::methode Le signe de la différence
On calcule $u_{n+1} - u_n$. Toujours positif : la suite est croissante. Toujours négatif : elle est décroissante.
:::

:::exemple
Pour $u_n = 2n^2 - 5n$, on a trouvé $u_{n+1} = 2n^2 - n - 3$. Donc :
$$u_{n+1} - u_n = 4n - 3$$
C'est négatif pour $n = 0$, strictement positif ensuite. La suite est strictement croissante **à partir du rang $1$**. Son plus petit terme est $u_1 = -3$.
:::

:::question Si $u_0 < u_1 < u_2$, la suite est-elle croissante ?
On ne sait pas : ce n'est qu'une **conjecture**. Pour $u_n = 5n - n^2$, on trouve $0$, $4$, $6$, $6$, $4$… En revanche, une seule baisse, $u_4 < u_3$, prouve que la suite n'est pas croissante.
:::`
      },
      {
        title: '6. Deux autres méthodes',
        content: r`:::propriete Le quotient, si tous les termes sont strictement positifs
• Si $\frac{u_{n+1}}{u_n} \geqslant 1$ pour tout $n$, la suite est croissante.
• Si $\frac{u_{n+1}}{u_n} \leqslant 1$ pour tout $n$, la suite est décroissante.
:::

:::exemple
$u_n = 7 \times 1{,}2^n$ : les termes sont strictement positifs et $\dfrac{u_{n+1}}{u_n} = 1{,}2 > 1$. La suite est strictement croissante.
:::

:::propriete Une fonction, si $u_n = f(n)$
Si $f$ est croissante (ou décroissante) sur $[0 ; +\infty[$, la suite $(u_n)$ l'est aussi.
:::

:::demonstration
1. Quotient : si $\frac{u_{n+1}}{u_n} \geqslant 1$, on multiplie par $u_n > 0$, sans changer le sens : $u_{n+1} \geqslant u_n$.
2. Fonction croissante : $n < n + 1$, donc $f(n) \leqslant f(n + 1)$, c'est-à-dire $u_n \leqslant u_{n+1}$.
:::

| Forme de la suite | Méthode adaptée |
|---|---|
| polynôme, fraction, $u_{n+1} = u_n + \ldots$ | signe de $u_{n+1} - u_n$ |
| puissances d'exposant $n$, termes $> 0$ | quotient comparé à $1$ |
| $u_n = f(n)$, avec $f$ connue | variations de $f$ |

:::question La fonction $f(x) = 0{,}6x + 120$ est croissante. La suite $u_{n+1} = f(u_n)$ l'est-elle aussi ?
Pas toujours : avec $u_0 = 500$, on obtient $u_1 = 420$. La propriété concerne $u_n = f(n)$, pas $u_{n+1} = f(u_n)$.
:::`
      },
      {
        title: '7. L\'escalier d\'une suite récurrente',
        content: r`Pour $u_{n+1} = f(u_n)$, on place les termes **sans calcul**, avec la courbe de $f$ et la droite d'équation $y = x$.

` + ESCALIER + r`

:::methode
1. On place $u_0$ sur l'axe des abscisses.
2. On va **verticalement** jusqu'à la courbe de $f$, à la hauteur $f(u_0) = u_1$.
3. On va **horizontalement** jusqu'à la droite $y = x$, au point d'abscisse $u_1$.
4. On recommence à partir de $u_1$.
:::

Ici, les termes semblent augmenter et se rapprocher de $300$. Quand $f$ est décroissante, le tracé tourne : c'est une **toile d'araignée**.

:::remarque Partir de $300$
$0{,}6 \times 300 + 120 = 300$ : la suite serait constante. On trouve ce nombre en résolvant $f(x) = x$.
:::`
      },
      {
        title: '8. Quand $n$ devient grand : l\'idée de limite',
        content: r`:::exemple
• **Limite finie** : dans le jeu, les termes s'approchent autant que l'on veut de $300$. La suite **tend vers $300$**.
• **Limite infinie** : $n^2$ finit par dépasser n'importe quel nombre. La suite **tend vers $+\infty$**.
• **Pas de limite** : $(-1)^n$ vaut $1$, $-1$, $1$, $-1$…
:::

En Première, on **conjecture** une limite, sans la démontrer.

Un **seuil** est une valeur à dépasser. On cherche à partir de quel rang.`
      },
      {
        title: '9. Raisonner sur une suite',
        content: r`:::exemple Par disjonction des cas, selon la parité de $n$
Soit $u_n = n^2 + (-1)^n$. Comme $(-1)^{n+1} = -(-1)^n$ :
$$u_{n+1} - u_n = 2n + 1 - 2(-1)^n$$
• Si $n$ est pair, $(-1)^n = 1$ : la différence vaut $2n - 1$, strictement positive dès que $n \geqslant 1$.
• Si $n$ est impair, $(-1)^n = -1$ : elle vaut $2n + 3 > 0$.

La suite est strictement croissante à partir du rang $1$ seulement : $u_0 = 1$ et $u_1 = 0$.
:::

:::exemple Par l'absurde
Supposons que, pour $v_n = 2^n$, on ajoute toujours le même nombre $r$ d'un terme au suivant. Alors $r = v_1 - v_0 = 1$ et $r = v_2 - v_1 = 2$ : c'est impossible. La suite n'est donc pas **arithmétique** (chapitre 1A6).
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Étudier le sens de variation avec $u_{n+1} - u_n$',
        example: r`Étudier le sens de variation de la suite $u_n = \dfrac{n}{n + 1}$.`,
        steps: [
          r`**Écrire $u_{n+1}$.** On remplace $n$ par $n + 1$ : $u_{n+1} = \dfrac{n + 1}{n + 2}$.`,
          r`**Calculer la différence.** $u_{n+1} - u_n = \dfrac{(n + 1)^2 - n(n + 2)}{(n + 1)(n + 2)}$.`,
          r`**Réduire le numérateur.** $(n^2 + 2n + 1) - (n^2 + 2n) = 1$, donc $u_{n+1} - u_n = \dfrac{1}{(n + 1)(n + 2)}$.`,
          r`**Conclure avec le signe.** La différence est strictement positive pour tout $n$ : la suite est strictement croissante.`
        ]
      },
      {
        title: 'Méthode : Étudier le sens de variation avec le quotient',
        example: r`Étudier le sens de variation de la suite $u_n = \dfrac{4^n}{n + 2}$.`,
        steps: [
          r`**Vérifier le signe des termes.** $4^n > 0$ et $n + 2 > 0$, donc $u_n > 0$.`,
          r`**Calculer le quotient.** $\dfrac{u_{n+1}}{u_n} = \dfrac{4^{n+1}}{n + 3} \times \dfrac{n + 2}{4^n} = \dfrac{4(n + 2)}{n + 3}$.`,
          r`**Comparer à $1$ et conclure.** $4(n + 2) - (n + 3) = 3n + 5 > 0$, donc le quotient est strictement supérieur à $1$. La suite est strictement croissante.`
        ]
      },
      {
        title: 'Méthode : Passer d\'un motif à une formule',
        example: r`On aligne $n$ tables. Une table seule a $6$ places ; chaque table de plus ajoute $4$ places. Exprimer le nombre $u_n$ de places.`,
        steps: [
          r`**Écrire la récurrence.** $u_1 = 6$ et $u_{n+1} = u_n + 4$.`,
          r`**Compter les ajouts.** On ajoute $n - 1$ tables à la première : $u_n = 6 + 4(n - 1) = 4n + 2$.`,
          r`**Contrôler.** Pour $n = 3$ : $6 + 4 + 4 = 14$ et $4 \times 3 + 2 = 14$.`,
          r`**Chercher un rang.** Pour $50$ places : $4n + 2 = 50$ donne $n = 12$ tables.`
        ]
      },
      {
        title: 'Méthode : Conjecturer une limite et trouver un rang',
        example: r`Soit $u_n = 4 - \dfrac{3}{n + 2}$. À partir de quel rang l'écart entre $u_n$ et sa limite est-il inférieur à $0{,}01$ ?`,
        steps: [
          r`**Conjecturer la limite.** Quand $n$ est grand, $\dfrac{3}{n + 2}$ est proche de $0$ : la limite semble être $4$.`,
          r`**Écrire l'écart.** $|u_n - 4| = \dfrac{3}{n + 2}$.`,
          r`**Résoudre.** $\dfrac{3}{n + 2} < 0{,}01$ équivaut à $n + 2 > 300$, soit $n > 298$ : c'est vrai à partir du rang $299$.`
        ]
      },
      {
        title: 'Méthode : Déterminer un seuil avec un algorithme Python',
        example: r`Soit $u_0 = 5$ et $u_{n+1} = 0{,}8u_n + 3$. Quel est le plus petit entier $n$ tel que $u_n > 14$ ?`,
        steps: [
          r`**Écrire la boucle.** On continue **tant que** le seuil n'est pas dépassé :` + py('u = 5', 'n = 0', 'while u <= 14:', '    u = 0.8 * u + 3', '    n = n + 1', 'print(n)'),
          r`**Lire le résultat et contrôler.** Le programme affiche $11$. En effet, $u_{10} \approx 13{,}93$ et $u_{11} \approx 14{,}14$.`
        ]
      }
    ],
    traps: [
      r`Confondre rang et terme : « à partir de quel rang ? » attend une valeur de $n$.`,
      r`Oublier le signe des termes. Pour $u_n = -2^n$, le quotient vaut $2$, et pourtant la suite est décroissante.`,
      r`Écrire $u_{2n} = 2u_n$. Pour $u_n = n^2$, on a $u_{2n} = (2n)^2 = 4n^2$.`,
      r`Croire qu'une suite est toujours monotone : $(-1)^n$ ne l'est pas.`
    ],
    recap: [
      r`$u_n$ est le **terme** de **rang** $n$ ; $u_{n+1}$ est le terme suivant.`,
      r`**Explicite**, $u_n = f(n)$ : calcul direct. **Récurrence**, $u_{n+1} = f(u_n)$ : de proche en proche.`,
      r`$u_{n+1} - u_n > 0$ pour tout $n$ : strictement croissante.`,
      r`$u_{n+1} - u_n < 0$ pour tout $n$ : strictement décroissante.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
