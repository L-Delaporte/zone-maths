/**
 * Agrégation : générateurs dédiés de probabilités et statistiques (agreg-20, agreg-21, agreg-23).
 * Chargé avant js/agregGenerators.js, qui les tire (window.MathsGenerators.AGREG_DEDICATED).
 * Recalculs indépendants : scripts/tests/agreg_verify_probas.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
  const U = window.MathsGenUtils;
  const r = String.raw;
  const R = (a, b) => U.randInt(a, b);
  const NZ = (a, b) => U.randNonZero(a, b);
  const pick = (arr) => U.randChoice(arr);
  const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;

  /** exact : saisie attendue ; null : question à choix ; sans exact : conversion automatique si la réponse s'y prête */
  function ask(id, t, title, skill, statement, answer, distractors, h1, h2, sol, exact, instruction) {
    const q = U.makeMcq(id, t, title, skill, statement, answer, distractors, h1, h2, sol);
    if (exact === null) q.keepMcq = true;
    else if (exact !== undefined) {
      q.exactAnswer = String(exact);
      if (instruction) q.exactInstruction = instruction;
    }
    return U.applyExactPolicy(q, t);
  }

  /** Fraction réduite : { n, d, tex, txt } (dénominateur positif) */
  function Q(n, d) {
    if (d < 0) { n = -n; d = -d; }
    const g = U.gcd(n, d);
    n /= g; d /= g;
    return { n, d, tex: U.frac(n, d), txt: d === 1 ? String(n) : `${n}/${d}` };
  }
  const add = (x, y) => Q(x.n * y.d + y.n * x.d, x.d * y.d);
  const sub = (x, y) => Q(x.n * y.d - y.n * x.d, x.d * y.d);
  const mul = (x, y) => Q(x.n * y.n, x.d * y.d);
  const div = (x, y) => Q(x.n * y.d, x.d * y.n);
  const $ = (x) => `$${x.tex}$`;
  /** Distracteurs fractionnaires, seuls ou avec leur explication [Q, message], limités à l'intervalle ]lo ; hi[ s'il est donné */
  const wrong = (list, lo, hi) => list.map((x) => (Array.isArray(x) ? x : [x])).filter(([x]) => (lo === undefined || x.n / x.d > lo) && (hi === undefined || x.n / x.d < hi)).map(([x, m]) => (m ? [$(x), m] : $(x)));
  const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
  const bin = (n, k) => fact(n) / (fact(k) * fact(n - k));
  /** Dixièmes : 7 -> 0{,}7 ; 10 -> 1 ; 0 -> 0 */
  const dix = (k) => (k === 0 ? '0' : k === 10 ? '1' : `0{,}${k}`);
  const sum = (l) => l.reduce((x, y) => x + y, 0);

  const DEDICATED = {
    /** Lois, indépendance, fonctions génératrices */
    'agreg-20'(t, id) {
      const fam = {
        /** Formule de Bayes à trois sources */
        bayes() {
          const p1 = R(2, 6), p2 = R(1, 8 - p1), p3 = 10 - p1 - p2;
          const p = [p1, p2, p3], d = [R(1, 8), R(1, 8), R(1, 8)], j = R(0, 2);
          const S = p[0] * d[0] + p[1] * d[1] + p[2] * d[2];
          const v = Q(p[j] * d[j], S);
          return ask(id, t, 'Origine d\'une pièce défectueuse', 'Appliquer la formule de Bayes',
            r`Trois machines $M_1$, $M_2$, $M_3$ assurent respectivement $${p1}0\,\%$, $${p2}0\,\%$ et $${p3}0\,\%$ de la production. Leurs taux de pièces défectueuses sont respectivement $${d[0]}\,\%$, $${d[1]}\,\%$ et $${d[2]}\,\%$. Une pièce prise au hasard est défectueuse. Quelle est la probabilité qu'elle provienne de $M_${j + 1}$ ?`,
            $(v), wrong([Q(p[j], 10), Q(d[j], sum(d)), Q(S - p[j] * d[j], S), Q(p[j] * d[j], S + 1)], 0, 1),
            r`Quel est le système complet d'événements ? Quelles probabilités conditionnelles l'énoncé donne-t-il ?`,
            r`Calculez d'abord la probabilité qu'une pièce soit défectueuse, par la formule des probabilités totales.`,
            r`Probabilités totales : $\mathbb{P}(D) = \frac{${p[0]} \times ${d[0]} + ${p[1]} \times ${d[1]} + ${p[2]} \times ${d[2]}}{1000} = \frac{${S}}{1000}$. Formule de Bayes : $\mathbb{P}(M_${j + 1} \mid D) = \frac{${p[j]} \times ${d[j]}}{${S}} = ${v.tex}$.`, v.txt);
        },
        /** Espérance ou variance à partir d'une fonction génératrice factorisée */
        moments() {
          const forms = [[1, 1], [1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2], [3, 4], [4, 1], [1, 4]];
          const [[a, b], [c, d]] = U.pickDistinct(forms, 2);
          const m = R(2, 4), n = R(1, 3), varq = t >= 2;
          const lin = (x, y) => `${x} + ${y === 1 ? '' : y}s`;
          const E = add(Q(m * b, a + b), Q(n * d, c + d));
          const V = add(Q(m * a * b, (a + b) ** 2), Q(n * c * d, (c + d) ** 2));
          const v = varq ? V : E;
          const autres = varq
            ? [[E, r`C'est l'espérance de $X$ : l'énoncé demande la variance.`], [add(Q(m * m * a * b, (a + b) ** 2), Q(n * n * c * d, (c + d) ** 2)), r`Pour une somme de variables indépendantes de même loi, la variance est multipliée par leur nombre, et non par son carré.`],
              [add(Q(a * b, (a + b) ** 2), Q(c * d, (c + d) ** 2)), r`Vous avez oublié les exposants : chacun donne le nombre de variables de Bernoulli que l'on ajoute.`], [add(V, sub(mul(E, E), E)), r`C'est $G_X''(1) = \mathbb{E}(X(X - 1))$. Il reste à en déduire la variance.`]]
            : [[V, r`C'est la variance de $X$ : l'énoncé demande l'espérance.`], [add(Q(m * a, a + b), Q(n * c, c + d)), r`Vous avez utilisé les probabilités d'échec : c'est le coefficient de $s$ qui donne la probabilité de succès.`],
              [add(Q(b, a + b), Q(d, c + d)), r`Vous avez oublié les exposants : chacun donne le nombre de variables de Bernoulli que l'on ajoute.`], [mul(Q(m * b, a + b), Q(n * d, c + d)), r`Vous avez multiplié les deux espérances : un produit de fonctions génératrices correspond à une somme de variables indépendantes.`]];
          return ask(id, t, 'Moments par une fonction génératrice', 'Utiliser une fonction génératrice',
            r`Une variable $X$ à valeurs dans $\mathbb{N}$ a pour fonction génératrice $$G_X(s) = \Big(\frac{${lin(a, b)}}{${a + b}}\Big)^{${m}}\Big(\frac{${lin(c, d)}}{${c + d}}\Big)^{${n}}.$$ Calculez ${varq ? 'la variance' : 'l\'espérance'} de $X$.`,
            $(v), wrong(autres, 0),
            r`Un produit de fonctions génératrices : que peut-on dire d'une variable ayant cette loi ?`,
            r`$X$ a la loi d'une somme de deux variables binomiales indépendantes : identifiez leurs paramètres.`,
            r`$X$ a la loi de $Y + Z$ avec $Y \sim \mathcal{B}\big(${m}, ${U.frac(b, a + b)}\big)$ et $Z \sim \mathcal{B}\big(${n}, ${U.frac(d, c + d)}\big)$ indépendantes. ${varq
              ? r`Donc $\operatorname{Var}(X) = ${m} \times ${U.frac(b, a + b)} \times ${U.frac(a, a + b)} + ${n} \times ${U.frac(d, c + d)} \times ${U.frac(c, c + d)} = ${v.tex}$.`
              : r`Donc $\mathbb{E}(X) = ${m} \times ${U.frac(b, a + b)} + ${n} \times ${U.frac(d, c + d)} = ${v.tex}$.`}`, v.txt);
        },
        /** Espérance (palier 1) ou variance d'une densité polynomiale sur [0 ; 1] */
        densite() {
          const a = R(0, 5), b = R(a === 0 ? 1 : 0, 4);
          const al = a + 1, be = b + 1, s = al + be, varq = t >= 2;
          const E = Q(al, s), V = Q(al * be, s * s * (s + 1)), v = varq ? V : E;
          const mono = [U.pow('x', a), b === 0 ? '1' : b === 1 ? '(1 - x)' : `(1 - x)^{${b}}`].filter((x) => x !== '1').join('');
          return ask(id, t, 'Moment d\'une densité polynomiale', 'Calculer avec une loi à densité',
            r`Soit $X$ une variable de densité $f(x) = c\,${mono}$ sur $[0 ; 1]$ (nulle ailleurs), où $c$ est la constante qui convient. Calculez ${varq ? 'la variance' : 'l\'espérance'} de $X$.`,
            $(v), wrong([varq ? E : V, Q(1, 2), Q(be, s), Q(al, s + 1), Q(1, 12)], 0, 1),
            r`Commencez par déterminer $c$, en écrivant que l'intégrale de $f$ vaut $1$.`,
            r`On a $\int_0^1x^p(1-x)^q\,dx = \frac{p!\,q!}{(p+q+1)!}$ pour $p, q$ entiers naturels.`,
            r`$\int_0^1x^{${a}}(1-x)^{${b}}\,dx = \frac{${a}!\,${b}!}{${a + b + 1}!}$, donc $c = ${fact(a + b + 1) / (fact(a) * fact(b))}$. Alors $\mathbb{E}(X) = c\,\frac{${a + 1}!\,${b}!}{${a + b + 2}!} = ${E.tex}$${varq ? r`, $\mathbb{E}(X^2) = c\,\frac{${a + 2}!\,${b}!}{${a + b + 3}!} = ${U.frac(al * (al + 1), s * (s + 1))}$ et $\operatorname{Var}(X) = ${U.frac(al * (al + 1), s * (s + 1))} - \big(${E.tex}\big)^2 = ${V.tex}$` : ''}.`, v.txt);
        },
        /** Bilinéarité de la covariance, variables indépendantes */
        covariance() {
          const n = R(4, 12), [pn, pd] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5]]), l = R(1, 5);
          const a = NZ(-3, 3), b = NZ(-3, 3), c = NZ(-3, 3), d = NZ(-3, 3);
          const vx = Q(n * pn * (pd - pn), pd * pd);
          const v = add(mul(Q(a * c, 1), vx), Q(b * d * l, 1));
          const comb = (x, y) => U.poly([[x, 'X'], [y, 'Y']]);
          return ask(id, t, 'Covariance de deux combinaisons linéaires', 'Calculer une covariance',
            r`$X$ et $Y$ sont indépendantes, $X \sim \mathcal{B}\big(${n}, \frac{${pn}}{${pd}}\big)$ et $Y \sim \mathcal{P}(${l})$. Calculez $\operatorname{Cov}(${comb(a, b)}, ${comb(c, d)})$.`,
            $(v), ['$0$', $(Q(-v.n, v.d)), $(add(v, Q((a * d + b * c), 1))), $(add(mul(Q(a * c, 1), Q(n * pn, pd)), Q(b * d * l, 1)))],
            r`Développez par bilinéarité. Que vaut $\operatorname{Cov}(X, Y)$ ?`,
            r`Il ne reste que les termes en $\operatorname{Var}(X)$ et $\operatorname{Var}(Y)$ : donnez leurs valeurs.`,
            r`Par bilinéarité et comme $\operatorname{Cov}(X, Y) = 0$, la covariance vaut $${U.paren(a)} \times ${U.paren(c)} \times \operatorname{Var}(X) + ${U.paren(b)} \times ${U.paren(d)} \times \operatorname{Var}(Y)$, avec $\operatorname{Var}(X) = ${n} \times \frac{${pn}}{${pd}} \times \frac{${pd - pn}}{${pd}} = ${vx.tex}$ et $\operatorname{Var}(Y) = ${l}$. On obtient $${v.tex}$.`, v.txt);
        },
        /** Nombre moyen de boîtes vides : linéarité de l'espérance */
        boites() {
          const m = R(3, 7), n = R(2, m > 5 ? 4 : 5);
          const v = Q((m - 1) ** n, m ** (n - 1));
          return ask(id, t, 'Nombre moyen de boîtes vides', 'Utiliser la linéarité de l\'espérance',
            r`On range $${n}$ boules dans $${m}$ boîtes, chaque boule étant placée au hasard, uniformément et indépendamment des autres. Quelle est l'espérance du nombre de boîtes vides ?`,
            $(v), wrong([Q((m - 1) ** n, m ** n), Q(m - n, 1), sub(Q(m, 1), v), Q((m - 1) ** (n - 1), m ** (n - 2) || 1)], 0),
            r`Écrivez le nombre de boîtes vides comme une somme d'indicatrices.`,
            r`Ces indicatrices ne sont pas indépendantes, mais l'espérance est linéaire. Quelle est la probabilité qu'une boîte donnée soit vide ?`,
            r`Une boîte donnée est vide avec la probabilité $\big(\frac{${m - 1}}{${m}}\big)^{${n}}$. Par linéarité de l'espérance (sans indépendance des indicatrices), le nombre moyen de boîtes vides est $${m}\big(\frac{${m - 1}}{${m}}\big)^{${n}} = ${v.tex}$.`, v.txt);
        },
        /** Loi du nombre de points fixes */
        pointsFixes() {
          const n = R(4, 7), k = R(0, 3);
          const der = (j) => (j === 0 ? 1 : j === 1 ? 0 : (j - 1) * (der(j - 1) + der(j - 2)));
          const m = n - k;
          if (m === 1) return fam.pointsFixes();
          const v = Q(der(m), fact(k) * fact(m));
          return ask(id, t, 'Loi du nombre de points fixes', 'Dénombrer dans le groupe symétrique',
            r`On tire une permutation au hasard, uniformément, dans $\mathfrak{S}_{${n}}$. Quelle est la probabilité qu'elle ait exactement $${k}$ point${k > 1 ? 's' : ''} fixe${k > 1 ? 's' : ''} ?`,
            $(v), wrong([Q(1, fact(k + 1)), Q(der(m), fact(n)), Q(bin(n, k) * fact(m), fact(n)), Q(der(m) + 1, fact(k) * fact(m)), Q(1, n)], 0, 1),
            r`Choisissez les points fixes, puis comptez les permutations sans point fixe des éléments restants.`,
            r`Le nombre $d_m$ de permutations sans point fixe de $m$ éléments vérifie $d_m = (m-1)(d_{m-1} + d_{m-2})$, avec $d_0 = 1$ et $d_1 = 0$.`,
            r`${k === 0 ? 'Aucun point fixe à choisir' : `On choisit ${k === 1 ? 'le point fixe' : `les $${k}$ points fixes`}`} ($\binom{${n}}{${k}} = ${bin(n, k)}$), puis une permutation sans point fixe des $${m}$ ${k === 0 ? '' : 'autres '}éléments : il y en a $d_{${m}} = ${der(m)}$. La probabilité est $\frac{${bin(n, k)} \times ${der(m)}}{${n}!} = ${v.tex}$.`, v.txt);
        },
        /** Probabilité d'extinction : plus petit point fixe */
        extinction() {
          let w0 = R(1, 5), w2 = R(1, 6);
          if (w0 === w2) w2++;
          if (w0 > w2 && Math.random() < 0.75) [w0, w2] = [w2, w0];
          const w1 = R(1, 4), W = w0 + w1 + w2, z = R(1, 3), surv = w0 < w2;
          const q = surv ? Q(w0, w2) : Q(1, 1), v = Q(q.n ** z, q.d ** z);
          const mm = Q(w1 + 2 * w2, W);
          return ask(id, t, 'Extinction d\'une population', 'Étudier un processus de branchement',
            r`Dans un processus de Galton-Watson, chaque individu a $0$, $1$ ou $2$ descendants avec les probabilités respectives $\frac{${w0}}{${W}}$, $\frac{${w1}}{${W}}$ et $\frac{${w2}}{${W}}$. La population initiale compte $${z}$ individu${z > 1 ? 's' : ''}. Quelle est la probabilité d'extinction ?`,
            $(v), wrong([Q(w0, W), Q(w0 ** z, W ** z), Q(1, 1), Q(w2 > w0 ? w2 - w0 : w0 - w2, W), Q(1, 2)], 0, 1.01),
            r`Comparez d'abord à $1$ le nombre moyen de descendants d'un individu.`,
            r`La probabilité d'extinction depuis un individu est le plus petit point fixe dans $[0 ; 1]$ de la fonction génératrice ; les lignées sont indépendantes.`,
            r`Le nombre moyen de descendants est $${mm.tex}$${surv ? r` $> 1$. L'équation $G(s) = s$ s'écrit $${w2}s^2 - ${w0 + w2}s + ${w0} = 0$, de racines $1$ et $${q.tex}$ : la probabilité d'extinction depuis un individu est $${q.tex}$. ${z > 1 ? `Les $${z}$ lignées sont indépendantes : la réponse est $\\big(${q.tex}\\big)^{${z}} = ${v.tex}$.` : ''}`
              : r` $< 1$ : chaque lignée s'éteint presque sûrement. La probabilité d'extinction vaut $1$ (l'autre point fixe de $G$, $${U.frac(w0, w2)}$, est supérieur à $1$).`}`, v.txt);
        },
        /** Ordre de trois variables exponentielles */
        pannes() {
          const [a, b, c] = [R(1, 6), R(1, 6), R(1, 6)];
          const s = a + b + c;
          const v = Q(a * b, s * (b + c));
          return ask(id, t, 'Ordre des pannes de trois composants', 'Utiliser des lois exponentielles indépendantes',
            r`Trois composants ont des durées de vie indépendantes $X$, $Y$, $Z$ de lois exponentielles de paramètres respectifs $${a}$, $${b}$ et $${c}$. Quelle est la probabilité $\mathbb{P}(X < Y < Z)$ ?`,
            $(v), wrong([Q(1, 6), Q(a, s), Q(a * b, s * s), Q(c * b, s * (a + b)), Q(b, b + c)], 0, 1),
            r`Quelle est la probabilité que le premier composant en panne soit celui de durée $X$ ?`,
            r`Après la première panne, l'absence de mémoire permet de recommencer avec les deux composants restants.`,
            r`Le minimum est atteint par $X$ avec la probabilité $\frac{${a}}{${a} + ${b} + ${c}} = ${U.frac(a, s)}$. Par absence de mémoire, les deux durées restantes sont encore exponentielles et indépendantes : $Y < Z$ avec la probabilité $\frac{${b}}{${b} + ${c}} = ${U.frac(b, b + c)}$. Le produit vaut $${v.tex}$.`, v.txt);
        }
      };
      const byTier = {
        1: ['bayes', 'moments', 'densite'],
        2: ['bayes', 'moments', 'covariance', 'boites', 'densite'],
        3: ['extinction', 'pointsFixes', 'pannes', 'covariance', 'boites'],
        4: ['extinction', 'pointsFixes', 'pannes']
      };
      return fam[pick(byTier[t])]();
    },

    /** Convergences, théorèmes limites, estimation */
    'agreg-21'(t, id) {
      const fam = {
        /** Inégalité de Bienaymé-Tchebychev pour une moyenne de dés */
        tchebychev() {
          const f = R(3, 12), eps = pick([[1, 2], [1, 1], [1, 4]]);
          const vx = Q(f * f - 1, 12);
          let n, v, i = 0;
          do {
            n = pick([50, 60, 80, 100, 120, 150, 200, 250, 300, 400, 500, 600, 1000]) * (eps[1] === 4 ? 10 : 1);
            v = Q(vx.n * eps[1] ** 2, vx.d * n * eps[0] ** 2);
            i++;
          } while (v.n >= v.d && i < 50);
          const e = U.frac(eps[0], eps[1]);
          return ask(id, t, 'Majoration d\'un écart à la moyenne', 'Appliquer l\'inégalité de Bienaymé-Tchebychev',
            r`On lance $${n}$ fois un dé équilibré à $${f}$ faces, numérotées de $1$ à $${f}$. Soit $\overline{X}$ la moyenne des résultats et $m$ l'espérance d'un lancer. Quelle majoration de $\mathbb{P}\big(|\overline{X} - m| \geq ${e}\big)$ l'inégalité de Bienaymé-Tchebychev fournit-elle ?`,
            $(v), wrong([mul(v, Q(eps[0], eps[1])), mul(v, Q(1, 2)), Q(eps[1] ** 2, n), Q(v.n + 1, v.d + 1), mul(v, Q(2, 1))], 0),
            r`Il faut la variance d'un seul lancer, puis celle de la moyenne.`,
            r`La variance de la loi uniforme sur $\{1, \dots, f\}$ est $\frac{f^2-1}{12}$ ; celle de la moyenne est $n$ fois plus petite.`,
            r`$\operatorname{Var}(X_1) = \frac{${f}^2 - 1}{12} = ${vx.tex}$, donc $\operatorname{Var}(\overline{X}) = \frac{1}{${n}} \times ${vx.tex}$ par indépendance. On divise par $\varepsilon^2 = ${U.frac(eps[0] ** 2, eps[1] ** 2)}$ : la majoration est $${v.tex}$.`, v.txt);
        },
        /** Taille d'échantillon pour une demi-largeur donnée */
        taille() {
          const s = R(1, 12), e = pick([10, 20, 25, 40, 50, 80]);
          const num = (196 * s) ** 2, den = e * e;
          const v = Math.ceil(num / den - 1e-12);
          const ed = U.dec(e / 100);
          return ask(id, t, 'Taille minimale d\'un échantillon', 'Dimensionner un échantillon',
            r`On observe un échantillon d'une loi d'écart type connu $\sigma = ${s}$ et d'espérance inconnue $m$. Quelle est la plus petite taille $n$ pour laquelle l'intervalle de confiance asymptotique $\Big[\overline{X}_n \pm 1{,}96\,\frac{\sigma}{\sqrt{n}}\Big]$ a une demi-largeur au plus égale à $${ed}$ ?`,
            `$${v}$`, [`$${Math.ceil(196 * s / e)}$`, `$${Math.max(1, v - 1)}$`, `$${Math.ceil(num * s / den) + 1}$`, `$${4 * v}$`],
            r`Écrivez l'inégalité que doit vérifier $\sqrt{n}$.`,
            r`Il faut $n \geq \Big(\frac{1{,}96 \times ${s}}{${ed}}\Big)^2$, et $n$ est entier.`,
            r`$1{,}96\frac{${s}}{\sqrt{n}} \leq ${ed}$ équivaut à $n \geq \Big(\frac{1{,}96 \times ${s}}{${ed}}\Big)^2 ${U.isDecimal(num / den, 2) ? '=' : r`\approx`} ${U.dec(num / den, 2)}$. Le plus petit entier convenable est $${v}$.`, v);
        },
        /** Pente de la droite des moindres carrés */
        regression() {
          const x0 = R(0, 3), xs = pick([[0, 1, 2, 3], [0, 1, 2, 5], [0, 2, 3, 3], [0, 1, 3, 4], [0, 2, 4, 6]]).map((x) => x + x0);
          const s = pick([-2, -1, 1, 2, 3]), k = R(0, 9);
          const ys = xs.map((x) => s * x + k + R(-2, 2));
          const n = 4, sx = sum(xs), sy = sum(ys), sxy = sum(xs.map((x, i) => x * ys[i])), sxx = sum(xs.map((x) => x * x)), syy = sum(ys.map((y) => y * y));
          const v = Q(n * sxy - sx * sy, n * sxx - sx * sx);
          const vyy = n * syy - sy * sy;
          return ask(id, t, 'Pente d\'une droite de régression', 'Calculer une droite de régression',
            r`On observe les points $${xs.map((x, i) => `(${x} ; ${ys[i]})`).join('$, $')}$. Calculez le coefficient directeur de la droite de régression de $y$ en $x$ (méthode des moindres carrés).`,
            $(v), [[$(Q(ys[3] - ys[0], xs[3] - xs[0])), r`C'est la pente de la droite qui joint le premier point au dernier : les deux autres points comptent aussi.`],
              vyy ? [$(Q(n * sxy - sx * sy, vyy)), r`Vous avez divisé par la variance de $y$ : ce serait la régression de $x$ en $y$.`] : '',
              sx ? [$(Q(sy, sx)), r`C'est $\frac{\bar{y}}{\bar{x}}$, la pente de la droite qui joint l'origine au point moyen. La droite de régression passe-t-elle par l'origine ?`] : '',
              [$(Q(sxy, sxx)), r`C'est $\frac{\sum x_iy_i}{\sum x_i^2}$ : vous n'avez pas retranché les moyennes.`]],
            r`Calculez les moyennes $\bar{x}$ et $\bar{y}$, puis la covariance des deux séries.`,
            r`Le coefficient directeur est $\frac{\sum(x_i - \bar{x})(y_i - \bar{y})}{\sum(x_i - \bar{x})^2}$.`,
            r`$\bar{x} = ${U.frac(sx, n)}$ et $\bar{y} = ${U.frac(sy, n)}$. $\sum(x_i - \bar{x})(y_i - \bar{y}) = ${sxy} - 4\bar{x}\bar{y} = ${U.frac(n * sxy - sx * sy, n)}$ et $\sum(x_i - \bar{x})^2 = ${sxx} - 4\bar{x}^2 = ${U.frac(n * sxx - sx * sx, n)}$. Le quotient vaut $${v.tex}$.`, v.txt);
        },
        /** n min(X_i) converge vers une loi exponentielle de paramètre f(0) */
        minimum() {
          const a = R(1, 6), b = R(0, 6), c = R(b === 0 ? 1 : 0, 6);
          const v = Q(6 * a, 6 * a + 3 * b + 2 * c);
          const poly = U.poly([[a, ''], [b, 'x'], [c, 'x^2']]);
          return ask(id, t, 'Loi limite d\'un minimum', 'Étudier une convergence en loi',
            r`Soit $X_1, X_2, \dots$ des variables indépendantes de même densité $f(x) = \kappa(${poly})$ sur $[0 ; 1]$ (nulle ailleurs), où $\kappa$ est la constante qui convient. La suite $n\min(X_1, \dots, X_n)$ converge en loi vers une loi exponentielle. Quel est son paramètre ?`,
            $(v), wrong([[Q(a, 1), r`Vous avez oublié la constante $\kappa$ : pour que $f$ soit une densité, son intégrale doit valoir $1$.`], [Q(v.d, v.n), r`C'est l'espérance de la loi limite, c'est-à-dire l'inverse de son paramètre.`],
              [Q(6 * (a + b + c), 6 * a + 3 * b + 2 * c), r`C'est $f(1)$. Près de quel point de $[0 ; 1]$ le minimum se trouve-t-il quand $n$ est grand ?`],
              [Q(a + b + c, 1), r`Vous avez pris la valeur du polynôme en $1$, sans la constante $\kappa$. Près de quel point le minimum se trouve-t-il quand $n$ est grand ?`]], 0),
            r`Calculez $\mathbb{P}(n\min(X_1, \dots, X_n) > u)$ pour $u > 0$ fixé.`,
            r`Cette probabilité est $\big(1 - F\big(\frac{u}{n}\big)\big)^n$ : quel est le développement limité de $F$ en $0^+$ ?`,
            r`$\mathbb{P}(n\min X_i > u) = \big(1 - F\big(\frac{u}{n}\big)\big)^n$ et $F\big(\frac{u}{n}\big) = \frac{f(0)u}{n} + o\big(\frac{1}{n}\big)$ : la limite est $e^{-f(0)u}$. Or $\frac{1}{\kappa} = \int_0^1(${poly})\,dx = ${U.frac(6 * a + 3 * b + 2 * c, 6)}$, donc le paramètre est $f(0) = ${a === 1 ? '' : a}\kappa = ${v.tex}$.`, v.txt);
        },
        /** Méthode delta */
        delta() {
          const law = pick(['P', 'E', 'B']);
          let m, s2, txt;
          if (law === 'P') { const l = R(1, 6); m = Q(l, 1); s2 = Q(l, 1); txt = r`de Poisson de paramètre $${l}$`; }
          if (law === 'E') { const l = R(1, 4); m = Q(1, l); s2 = Q(1, l * l); txt = r`exponentielle de paramètre $${l}$`; }
          if (law === 'B') { const [a, b] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4]]); m = Q(a, b); s2 = Q(a * (b - a), b * b); txt = r`de Bernoulli de paramètre $\frac{${a}}{${b}}$`; }
          const [g, gp, gpt] = pick([
            ['x^2', mul(Q(2, 1), m), '2x'],
            ['x^3', mul(Q(3, 1), mul(m, m)), '3x^2'],
            [r`\frac{1}{x}`, div(Q(-1, 1), mul(m, m)), r`-\frac{1}{x^2}`]
          ]);
          const v = mul(mul(gp, gp), s2);
          return ask(id, t, 'Variance asymptotique d\'une fonction de la moyenne', 'Utiliser la méthode delta',
            r`(Externe.) Soit $\overline{X}_n$ la moyenne empirique d'un $n$-échantillon de la loi ${txt}, d'espérance $m$, et $g(x) = ${g}$${/frac/.test(g) ? ', avec une valeur arbitraire en 0' : ''}. La suite $\sqrt{n}\,\big(g(\overline{X}_n) - g(m)\big)$ converge en loi vers une loi normale centrée. Quelle est la variance de cette loi ?`,
            $(v), wrong([s2, mul(Q(Math.abs(gp.n), gp.d), s2), mul(gp, gp), add(v, s2)], 0),
            r`Le théorème central limite donne la limite en loi de $\sqrt{n}(\overline{X}_n - m)$ : avec quelle variance ?`,
            r`On écrit $g(\overline{X}_n) - g(m) \approx g'(m)(\overline{X}_n - m)$, ce que justifie le lemme de Slutsky.`,
            r`Ici $m = ${m.tex}$ et $\sigma^2 = ${s2.tex}$. Avec $g'(x) = ${gpt}$, $g'(m) = ${gp.tex}$. Par la méthode delta, la variance limite est $g'(m)^2\sigma^2 = ${mul(gp, gp).tex} \times ${s2.tex} = ${v.tex}$.`, v.txt);
        },
        /** Risque quadratique d'un estimateur biaisé d'une proportion */
        risque() {
          const n = R(3, 12), a = R(1, 3), b = 2 * a, [pn, pd] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5]]);
          const p = Q(pn, pd);
          const vr = Q(n * pn * (pd - pn), pd * pd * (n + b) ** 2);
          const bi = Q(a * pd - b * pn, pd * (n + b));
          const v = add(vr, mul(bi, bi));
          return ask(id, t, 'Risque quadratique d\'un estimateur', 'Calculer un risque quadratique',
            r`Soit $X_1, \dots, X_{${n}}$ un échantillon de la loi de Bernoulli de paramètre $p$, $S = X_1 + \dots + X_{${n}}$, et $T = \dfrac{S + ${a}}{${n + b}}$, estimateur de $p$. Calculez le risque quadratique $\mathbb{E}\big((T - p)^2\big)$ lorsque $p = ${p.tex}$.`,
            $(v), wrong([[vr, r`C'est la variance de $T$. L'estimateur est-il sans biais ?`], [Q(pn * (pd - pn), pd * pd * n), r`C'est le risque de la moyenne empirique $\frac{S}{${n}}$, et non celui de $T$.`],
              [add(vr, Q(Math.abs(bi.n), bi.d)), r`Vous avez ajouté le biais à la variance : dans la décomposition du risque, il est élevé au carré.`], [mul(bi, bi), r`C'est le carré du biais. La variance de $T$ compte aussi.`],
              [Q(n * pn * (pd - pn), pd * pd), r`C'est la variance de $S$ : que devient-elle quand on divise par $${n + b}$ ?`],
              [Q(n * pn * (pd - pn), pd * pd * (n + b)), r`Dans la variance de $T$, le facteur $\frac{1}{${n + b}}$ sort-il tel quel ?`]], 0),
            r`Décomposez le risque en variance et carré du biais.`,
            r`$\mathbb{E}(S) = ${n}p$ et $\operatorname{Var}(S) = ${n}p(1-p)$. Attention : une constante ajoutée ne change pas la variance, mais le facteur $\frac{1}{${n + b}}$ la divise par son carré.`,
            r`Biais : $\frac{${n}p + ${a}}{${n + b}} - p = \frac{${a} - ${b}p}{${n + b}} = ${bi.tex}$. Variance : $\frac{${n}p(1-p)}{${n + b}^2} = ${vr.tex}$. Risque : $${vr.tex} + \big(${bi.tex}\big)^2 = ${v.tex}$.`, v.txt);
        },
        /** Exposants pour lesquels X_n tend vers 0 dans L^p */
        exposants() {
          let u, w, be, v;
          do {
            [u, w] = pick([[1, 2], [1, 3], [1, 4], [1, 5], [2, 3], [2, 5], [3, 4], [1, 1], [2, 7], [3, 5]]);
            be = R(1, 5);
            v = Math.ceil((be * w) / u - 1e-9) - 1;
          } while (v < 1);
          const al = u === w ? '' : `^{${u}/${w}}`;
          const bt = be === 1 ? 'n' : `n^{${be}}`;
          return ask(id, t, 'Exposants de convergence dans Lᵖ', 'Comparer les modes de convergence',
            r`Pour $n \geq 2$, soit $X_n$ une variable telle que $\mathbb{P}(X_n = n${al}) = \frac{1}{${bt}}$ et $\mathbb{P}(X_n = 0) = 1 - \frac{1}{${bt}}$. Combien y a-t-il d'entiers $p \geq 1$ tels que $X_n$ tende vers $0$ dans $L^p$ ?`,
            `$${v}$`, [`$${v + 1}$`, `$${v + 2}$`, `$${Math.max(0, v - 1)}$`, `$${be}$`],
            r`Calculez $\mathbb{E}(|X_n|^p)$ : c'est une puissance de $n$.`,
            r`Cette puissance doit avoir un exposant **strictement** négatif.`,
            r`$\mathbb{E}(|X_n|^p) = n^{${u === w ? 'p' : r`\frac{${u === 1 ? '' : u}p}{${w}}`} - ${be}}$ tend vers $0$ si et seulement si $p < ${U.frac(be * w, u)}$. Il y a donc $${v}$ entier${v > 1 ? 's' : ''} $p \geq 1$ convenable${v > 1 ? 's' : ''}. La convergence en probabilité, elle, a toujours lieu.`, v);
        },
        /** Limite d'une intégrale multiple par la loi des grands nombres */
        quotient() {
          const b = R(1, 6), a = b + R(1, 6), k = R(1, 3);
          const v = Q(k * (b + 1), a + 1);
          const pw = (i, e) => (e === 1 ? `x_${i}` : `x_${i}^{${e}}`);
          return ask(id, t, 'Limite d\'une intégrale sur un cube', 'Utiliser la loi des grands nombres en analyse',
            r`Calculez $$\lim_{n \to +\infty}\int_{[0 ; 1]^n}\frac{${k === 1 ? '' : `${k}(`}${pw(1, a)} + \dots + ${pw('n', a)}${k === 1 ? '' : ')'}}{${pw(1, b)} + \dots + ${pw('n', b)}}\,dx_1 \cdots dx_n.$$`,
            $(v), wrong([Q(k * b, a), Q(k, a - b + 1), Q(a + 1, b + 1), Q(k, a + 1), Q(k * (b + 1), a + 2)], 0),
            r`Écrivez cette intégrale comme l'espérance d'un quotient de moyennes empiriques de variables uniformes.`,
            r`La loi forte des grands nombres donne la limite du quotient ; comme $x^{${a}} \leq x^{${b}}$ sur $[0 ; 1]$, il est borné.`,
            r`Avec $U_1, U_2, \dots$ indépendantes uniformes sur $[0 ; 1]$, l'intégrale est l'espérance de $R_n = ${k === 1 ? '' : r`${k}\,`}\frac{\frac{1}{n}\sum U_i^{${a}}}{\frac{1}{n}\sum U_i${b === 1 ? '' : `^{${b}}`}}$. Presque sûrement, $R_n \to ${k === 1 ? '' : r`${k} \times `}\frac{1/${a + 1}}{1/${b + 1}} = ${v.tex}$. Comme $0 \leq R_n \leq ${k}$, la convergence dominée donne la limite $${v.tex}$.`, v.txt);
        }
      };
      const byTier = {
        1: ['tchebychev', 'taille', 'regression'],
        2: ['taille', 'regression', 'risque', 'exposants'],
        3: ['minimum', 'delta', 'quotient', 'exposants'],
        4: ['minimum', 'delta', 'quotient', 'risque']
      };
      return fam[pick(byTier[t])]();
    },

    /** Modélisation, option A */
    'agreg-23'(t, id) {
      const fam = {
        /** Chaîne de naissance et de mort à trois états */
        stationnaire() {
          const a = R(1, 9), b = R(1, 6), c = R(1, 9 - b), d = R(1, 9), k = R(1, 3);
          const w = [b * d, a * d, a * c], S = sum(w), v = Q(w[k - 1], S);
          const P = [[10 - a, a, 0], [b, 10 - b - c, c], [0, d, 10 - d]].map((l) => l.map(dix));
          const autre = (j) => [Q(w[j], S), r`C'est la proportion du temps passé dans l'état $${j + 1}$ : l'énoncé demande celle de l'état $${k}$.`];
          return ask(id, t, 'Loi stationnaire à trois états', 'Déterminer une loi stationnaire',
            r`Une chaîne de Markov sur $\{1, 2, 3\}$ a pour matrice de transition $P = ${mat(P)}$. Vers quelle valeur tend la proportion du temps passé dans l'état $${k}$ ?`,
            $(v), wrong([[Q(1, 3), r`La loi uniforme est stationnaire seulement si la somme de chaque colonne de $P$ vaut $1$. Est-ce le cas ici ?`], autre(k % 3), autre((k + 1) % 3),
              [Q([10 - a, 10 - b - c, 10 - d][k - 1], 10), r`C'est la probabilité de rester dans l'état $${k}$ en une étape : la proportion du temps dépend aussi des retours depuis les autres états.`],
              [Q([10 - a + b, 10 + a - b - c + d, 10 + c - d][k - 1], 30), r`C'est la probabilité d'être dans l'état $${k}$ après une seule étape, en partant de la loi uniforme. L'énoncé demande une limite.`]], 0, 1),
            r`La chaîne est irréductible sur un ensemble fini : quel théorème donne cette limite ?`,
            r`Les flux s'équilibrent entre états voisins : $${dix(a)}\,\pi_1 = ${dix(b)}\,\pi_2$ et $${dix(c)}\,\pi_2 = ${dix(d)}\,\pi_3$.`,
            r`La chaîne est irréductible et finie, donc récurrente positive ; par le théorème ergodique, la proportion cherchée tend presque sûrement vers $\pi_${k}$. L'équation $\pi P = \pi$ équivaut ici à $${dix(a)}\,\pi_1 = ${dix(b)}\,\pi_2$ et $${dix(c)}\,\pi_2 = ${dix(d)}\,\pi_3$, donc $\pi = \frac{1}{${S}}(${w.join(', ')})$ et $\pi_${k} = ${v.tex}$.`, v.txt);
        },
        /** Ruine du joueur, p différent de 1/2 */
        ruine() {
          const [x, y] = pick([[2, 1], [1, 2], [3, 1], [1, 3], [3, 2], [2, 3]]); // rho = q/p = x/y
          const N = R(3, x + y === 5 ? 5 : 6), a = R(1, N - 1);
          const v = Q(y ** (N - a) * (x ** a - y ** a), x ** N - y ** N);
          const rho = U.frac(x, y);
          return ask(id, t, 'Atteindre un objectif avant la ruine', 'Utiliser un théorème d\'arrêt',
            r`Un joueur possède $${a}$ jeton${a > 1 ? 's' : ''}. À chaque partie, indépendamment des autres, il gagne un jeton avec la probabilité $\frac{${y}}{${x + y}}$ et en perd un avec la probabilité $\frac{${x}}{${x + y}}$. Il s'arrête lorsqu'il possède $${N}$ jetons ou lorsqu'il n'en a plus. Quelle est la probabilité qu'il atteigne $${N}$ jetons ?`,
            $(v), wrong([Q(a, N), Q(N - a, N), sub(Q(1, 1), v), Q(y, x + y), Q(y ** (N - a), (x + y) ** (N - a))], 0, 1),
            r`Cherchez $\rho$ tel que $(\rho^{S_n})$ soit une martingale, où $S_n$ est la fortune après $n$ parties.`,
            r`Avec $\rho = \frac{q}{p}$, le théorème d'arrêt donne $\mathbb{E}(\rho^{S_T}) = \rho^{${a}}$, et $S_T$ ne prend que deux valeurs.`,
            r`Avec $\rho = \frac{q}{p} = ${rho}$, $(\rho^{S_n})$ est une martingale, bornée jusqu'à l'arrêt, et $T$ est fini presque sûrement. Donc $(1 - u) + u\rho^{${N}} = \rho^{${a}}$, d'où $u = \frac{1 - \rho^{${a}}}{1 - \rho^{${N}}} = ${v.tex}$.`, v.txt);
        },
        /** Temps moyen d'absorption, deux états transitoires */
        absorption() {
          const p12 = R(1, 7), p11 = R(0, 9 - p12), p13 = 10 - p11 - p12;
          const p21 = R(1, 5), p22 = R(0, 9 - p21), p23 = 10 - p21 - p22;
          const k = R(1, 2);
          const det = (10 - p11) * (10 - p22) - p12 * p21;
          const h1 = Q(10 * (10 - p22 + p12), det), h2 = Q(10 * (10 - p11 + p21), det);
          const v = k === 1 ? h1 : h2, o = k === 1 ? h2 : h1;
          const P = [[p11, p12, p13], [p21, p22, p23], [0, 0, 10]].map((l) => l.map(dix));
          return ask(id, t, 'Temps moyen avant absorption', 'Conditionner par la première étape',
            r`Une chaîne de Markov sur $\{1, 2, 3\}$ a pour matrice de transition $P = ${mat(P)}$. Quel est le temps moyen d'atteinte de l'état $3$ en partant de l'état $${k}$ ?`,
            $(v), wrong([o, k === 1 ? Q(10, p13) : Q(10, p23), add(v, Q(1, 1)), Q(10, 10 - (k === 1 ? p11 : p22))], 0),
            r`Notez $h_1$ et $h_2$ les temps moyens cherchés, et conditionnez par la première transition.`,
            r`On obtient $h_1 = 1 + ${dix(p11)}\,h_1 + ${dix(p12)}\,h_2$ ; écrivez l'équation analogue pour $h_2$ et résolvez.`,
            r`En conditionnant par la première étape, $h_1 = 1 + ${dix(p11)}\,h_1 + ${dix(p12)}\,h_2$ et $h_2 = 1 + ${dix(p21)}\,h_1 + ${dix(p22)}\,h_2$ (ces espérances sont finies, car l'état $3$ est accessible depuis $1$ et $2$ et l'espace est fini). La résolution donne $h_1 = ${h1.tex}$ et $h_2 = ${h2.tex}$. La réponse est $${v.tex}$.`, v.txt);
        },
        /** Statistique du khi-deux d'ajustement */
        khi2() {
          const [w, tex] = pick([
            [[1, 2, 1], [r`\frac{1}{4}`, r`\frac{1}{2}`, r`\frac{1}{4}`]],
            [[1, 1, 1], [r`\frac{1}{3}`, r`\frac{1}{3}`, r`\frac{1}{3}`]],
            [[3, 2, 1], [r`\frac{1}{2}`, r`\frac{1}{3}`, r`\frac{1}{6}`]],
            [[1, 1, 1, 1], [r`\frac{1}{4}`, r`\frac{1}{4}`, r`\frac{1}{4}`, r`\frac{1}{4}`]],
            [[9, 3, 3, 1], [r`\frac{9}{16}`, r`\frac{3}{16}`, r`\frac{3}{16}`, r`\frac{1}{16}`]]
          ]);
          const u = R(10, 25), e = w.map((x) => x * u), n = sum(e);
          const dv = w.slice(1).map(() => NZ(-6, 6));
          dv.push(-sum(dv));
          const o = e.map((x, i) => x + dv[i]);
          if (Math.min(...o) < 1) return fam.khi2();
          const v = dv.reduce((s, x, i) => add(s, Q(x * x, e[i])), Q(0, 1));
          return ask(id, t, 'Statistique du khi-deux d\'ajustement', 'Calculer une statistique de test',
            r`Une hypothèse $H_0$ attribue à $${w.length}$ catégories les probabilités $${tex.join('$, $')}$. Sur $${n}$ observations indépendantes, on relève les effectifs $${o.join('$, $')}$. Combien vaut la statistique du $\chi^2$ d'ajustement ?`,
            $(v), wrong([dv.reduce((s, x, i) => add(s, Q(x * x, o[i])), Q(0, 1)), Q(sum(dv.map((x) => x * x)), n), Q(sum(dv.map(Math.abs)), u), Q(w.length - 1, 1)], 0),
            r`Calculez les effectifs théoriques sous $H_0$.`,
            r`Effectifs théoriques : $${e.join('$, $')}$. Divisez chaque écart au carré par l'effectif **théorique**.`,
            r`Effectifs théoriques : $${e.join('$, $')}$, d'écarts $${dv.join('$, $')}$ avec les effectifs observés. La statistique vaut $${dv.map((x, i) => r`\frac{${x * x}}{${e[i]}}`).join(' + ')} = ${v.tex}$. On la compare aux quantiles de $\chi^2(${w.length - 1})$.`, v.txt);
        },
        /** Loi conditionnelle dans un couple gaussien */
        gaussien() {
          const s = R(1, 9), c = NZ(-6, 6), t2 = Math.floor((c * c) / s) + R(1, 5);
          const m1 = R(-3, 3), m2 = R(-3, 3), x = m1 + NZ(-4, 4), esp = Math.random() < 0.6;
          const E = add(Q(m2, 1), Q(c * (x - m1), s)), V = Q(s * t2 - c * c, s), v = esp ? E : V;
          return ask(id, t, 'Conditionnement dans un couple gaussien', 'Utiliser un vecteur gaussien',
            r`$(X, Y)$ est un couple gaussien d'espérance $(${m1} ; ${m2})$ et de matrice de covariance $${mat([[s, c], [c, t2]])}$. Quelle est ${esp ? 'l\'espérance' : 'la variance'} de $Y$ sachant $X = ${x}$ ?`,
            $(v), esp ? [[`$${m2}$`, r`C'est l'espérance de $Y$ sans tenir compte de $X$. Or la covariance de $X$ et $Y$ n'est pas nulle.`], [$(V), r`C'est la variance de $Y$ sachant $X = ${x}$ : l'énoncé demande l'espérance.`],
              [$(add(Q(m2, 1), Q(c * x, s))), r`Il faut multiplier par l'écart entre $${x}$ et l'espérance de $X$, et non par $${x}$.`], [$(add(Q(m2, 1), Q(c * (x - m1), t2))), r`Vous avez divisé la covariance par la variance de $Y$ : c'est $X$ qui est connue.`]]
              : [[`$${t2}$`, r`C'est la variance de $Y$ sans tenir compte de $X$. Or connaître $X$ réduit l'incertitude sur $Y$.`], [$(E), r`C'est l'espérance de $Y$ sachant $X = ${x}$ : l'énoncé demande la variance.`],
                [$(Q(c * c, s)), r`C'est la part de la variance de $Y$ expliquée par $X$. Que reste-t-il quand $X$ est connue ?`], [$(Q(s * t2 - c * c, t2)), r`C'est la variance de $X$ sachant $Y$ : les rôles des deux variables sont échangés.`]],
            r`Cherchez un réel $a$ tel que $Y - aX$ soit non corrélée à $X$.`,
            r`Dans un vecteur gaussien, la non-corrélation entraîne l'indépendance. Ici $a = \frac{\operatorname{Cov}(X, Y)}{\operatorname{Var}(X)}$.`,
            r`Avec $a = ${U.frac(c, s)}$, $W = Y - aX$ est non corrélée à $X$, donc indépendante de $X$ puisque le couple $(X, W)$ est gaussien. ${esp
              ? r`Sachant $X = ${x}$, l'espérance de $Y$ est $\mathbb{E}(Y) + a(${x} - \mathbb{E}(X)) = ${m2} ${c * (x - m1) < 0 ? '-' : '+'} ${U.frac(Math.abs(c * (x - m1)), s)} = ${v.tex}$.`
              : r`Sachant $X = ${x}$, la variance de $Y$ est celle de $W$ : $\operatorname{Var}(Y) - \frac{\operatorname{Cov}(X, Y)^2}{\operatorname{Var}(X)} = ${t2} - \frac{${c * c}}{${s}} = ${v.tex}$. Elle ne dépend pas de la valeur de $X$.`}`, v.txt);
        },
        /** Processus de Poisson : loi binomiale sachant le nombre total */
        poisson() {
          const T = R(2, 6), s = R(1, T - 1), n = R(2, 5), k = R(1, n);
          const v = Q(bin(n, k) * s ** k * (T - s) ** (n - k), T ** n);
          return ask(id, t, 'Arrivées dans une partie de l\'intervalle', 'Utiliser un processus de Poisson',
            r`Des clients arrivent selon un processus de Poisson. On sait qu'il en est arrivé exactement $${n}$ pendant les $${T}$ premières heures. Quelle est la probabilité que $${k}$ exactement d'entre eux soi${k > 1 ? 'en' : ''}t arrivé${k > 1 ? 's' : ''} pendant ${s > 1 ? `les $${s}$ premières heures` : 'la première heure'} ?`,
            $(v), wrong([[Q(s ** k * (T - s) ** (n - k), T ** n), r`Vous avez fixé quels clients arrivent dans la première partie. De combien de façons peut-on les choisir ?`], [Q(1, n + 1), r`Les $${n + 1}$ nombres possibles de clients dans la première partie ne sont pas équiprobables.`],
              [Q(s, T), r`C'est la probabilité qu'un client donné arrive dans cette partie de l'intervalle. Il faut tenir compte des $${n}$ clients.`],
              [Q(bin(n, k) * (T - s) ** k * s ** (n - k), T ** n), r`Vous avez échangé les deux parties de l'intervalle : quelle est la probabilité qu'un client donné arrive dans la première ?`],
              [Q(T ** n - (T - s) ** n, T ** n), r`C'est la probabilité qu'au moins un client arrive dans cette partie de l'intervalle, et non un nombre fixé.`]], 0, 1),
            r`L'intensité du processus n'est pas donnée : disparaît-elle du résultat ?`,
            r`Sachant $N_{${T}} = ${n}$, les instants d'arrivée se comportent comme $${n}$ points uniformes indépendants.`,
            r`Sachant $N_{${T}} = ${n}$, $N_{${s}}$ suit la loi $\mathcal{B}\big(${n}, ${U.frac(s, T)}\big)$, quelle que soit l'intensité. La probabilité est $\binom{${n}}{${k}}\big(${U.frac(s, T)}\big)^{${k}}\big(${U.frac(T - s, T)}\big)^{${n - k}} = ${v.tex}$.`, v.txt);
        },
        /** Coût de la méthode du rejet */
        rejet() {
          const a = R(1, 4), b = R(1, a === 4 ? 2 : 3), m = pick([1, 2, 3, 4, 5, 10]);
          const c = Q((fact(a + b + 1) / (fact(a) * fact(b))) * a ** a * b ** b, (a + b) ** (a + b));
          const v = mul(c, Q(m, 1)), C = fact(a + b + 1) / (fact(a) * fact(b));
          const f = `${C}${a === 1 ? 'x' : `x^{${a}}`}${b === 1 ? '(1 - x)' : `(1 - x)^{${b}}`}`;
          return ask(id, t, 'Nombre moyen d\'essais par rejet', 'Simuler une variable aléatoire',
            r`On simule la densité $f(x) = ${f}$ sur $[0 ; 1]$ par la méthode du rejet, à partir de la loi uniforme sur $[0 ; 1]$ et avec la plus petite constante possible. Combien d'essais faut-il en moyenne pour obtenir ${m === 1 ? 'une valeur' : `$${m}$ valeurs`} ?`,
            $(v), wrong([div(Q(m, 1), c), Q(C * m, 1), Q(C * m, 2 ** (a + b)), add(v, Q(m, 1))].filter((x) => x.n / x.d > m || x.d === 1), 0),
            r`La constante optimale est le maximum de $f$ sur $[0 ; 1]$ : où est-il atteint ?`,
            r`$f$ est maximale en $\frac{${a}}{${a + b}}$. Chaque essai est accepté avec la probabilité $\frac{1}{c}$.`,
            r`$f$ est maximale en $x = ${U.frac(a, a + b)}$ et $c = \max f = ${c.tex}$. Le nombre d'essais pour une valeur suit la loi géométrique de paramètre $\frac{1}{c}$, d'espérance $c$. Pour ${m === 1 ? 'une valeur' : `$${m}$ valeurs`}, il faut en moyenne $${v.tex}$ essais.`, v.txt);
        },
        /** Durées exponentielles censurées */
        censure() {
          const tau = pick([10, 12, 15, 20, 24, 30]), d = R(2, 5), reste = R(2, 6), n = d + reste;
          const y = [];
          for (let i = 0; i < d; i++) y.push(R(1, tau - 1));
          const W = sum(y) + reste * tau, v = Q(W, d);
          return ask(id, t, 'Vraisemblance de durées censurées', 'Maximiser une vraisemblance',
            r`On teste $${n}$ composants identiques, de durées de vie indépendantes de loi exponentielle, pendant $${tau}$ jours. Seuls $${d}$ tombent en panne, aux instants $${y.join('$, $')}$ ; les $${reste}$ autres fonctionnent encore à la fin de l'essai. Quelle est l'estimation, par maximum de vraisemblance, de la durée de vie **moyenne** ?`,
            $(v), wrong([Q(sum(y), d), Q(W, n), Q(d, W), Q(sum(y) + tau, d + 1)], 0),
            r`Un composant encore en marche contribue à la vraisemblance par $\mathbb{P}(X > ${tau})$, et non par une densité.`,
            r`En notant $\lambda$ le paramètre et $W$ la durée totale de fonctionnement observée, la vraisemblance est $\lambda^{${d}}e^{-\lambda W}$.`,
            r`Durée totale observée : $W = ${y.join(' + ')} + ${reste} \times ${tau} = ${W}$. La vraisemblance $\lambda^{${d}}e^{-${W}\lambda}$ est maximale en $\hat\lambda = ${U.frac(d, W)}$. La durée de vie moyenne $\frac{1}{\lambda}$ est donc estimée par $${v.tex}$ jours.`, v.txt);
        }
      };
      const byTier = {
        1: ['stationnaire', 'khi2', 'rejet'],
        2: ['stationnaire', 'ruine', 'khi2', 'poisson'],
        3: ['ruine', 'absorption', 'gaussien', 'censure'],
        4: ['absorption', 'gaussien', 'poisson', 'censure']
      };
      return fam[pick(byTier[t])]();
    }
  };

  // Cumulable : en chargement par chapitre, chaque morceau n'apporte que ses propres chapitres
  const api = { AGREG_DEDICATED: Object.assign({}, window.MathsGenerators.AGREG_DEDICATED, DEDICATED) };
  Object.assign(window.MathsGenerators, api);
})();
