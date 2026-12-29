/**
 * Agrégation : générateurs dédiés d'analyse réelle (agreg-10 suites et séries, agreg-11 fonctions d'une variable,
 * agreg-14 suites et séries de fonctions, séries entières, dénombrement).
 * Chargé avant js/agregGenerators.js, qui les tire (window.MathsGenerators.AGREG_DEDICATED).
 * Recalculs indépendants : scripts/tests/agreg_verify_series.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
  const U = window.MathsGenUtils;
  const r = String.raw;
  const R = (a, b) => U.randInt(a, b);
  const NZ = (a, b) => U.randNonZero(a, b);
  const pick = (arr) => U.randChoice(arr);
  const factorial = (n) => { let v = 1; for (let i = 2; i <= n; i++) v *= i; return v; };
  const binomial = (n, k) => { let v = 1; for (let i = 1; i <= k; i++) v = (v * (n - k + i)) / i; return Math.round(v); };

  /** Fraction n/d : { tex, input, n, d } sous forme irréductible */
  function rat(n, d) {
    if (d < 0) { n = -n; d = -d; }
    const g = U.gcd(n, d);
    n /= g; d /= g;
    return { n, d, tex: U.frac(n, d), input: d === 1 ? String(n) : `${n}/${d}` };
  }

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

  const DEDICATED = {
    /** Suites et séries numériques, développements asymptotiques */
    'agreg-10'(t, id) {
      const fam = {
        /** Somme de c / ((n + a)(n + a + d)) */
        telescopique() {
          const a = R(0, 4), d = R(1, 3), c = R(1, 6);
          const f = (k) => (k === 0 ? 'n' : `(n + ${k})`);
          let num = 0, den = 1;
          for (let j = 1; j <= d; j++) { num = num * (a + j) + den; den *= a + j; }
          const v = rat(c * num, d * den);
          const list = Array.from({ length: d }, (_, j) => (a + j + 1 === 1 ? '1' : r`\frac{1}{${a + j + 1}}`)).join(' + ');
          return ask(id, t, 'Somme d\'une série télescopique', 'Calculer la somme d\'une série',
            r`Calculez $\displaystyle\sum_{n=1}^{+\infty}\frac{${c}}{${f(a)}${f(a + d)}}$.`,
            `$${v.tex}$`, [`$${U.frac(c, a + 1)}$`, `$${U.frac(c * num, den)}$`, `$${U.frac(c, d)}$`, `$${U.frac(c * num + d * den, d * den)}$`],
            r`Décomposez le terme général en éléments simples.`,
            r`${d === 1 ? 'La somme partielle est télescopique : seuls le premier et le dernier terme subsistent.' : `Dans la somme partielle, il reste les $${d}$ premiers termes d'une suite et les $${d}$ derniers de l'autre.`}`,
            r`$\frac{${c}}{${f(a)}${f(a + d)}} = ${d === 1 ? (c === 1 ? '' : c) : U.frac(c, d) === '1' ? '' : U.frac(c, d)}\Big(\frac{1}{n${a ? ` + ${a}` : ''}} - \frac{1}{n + ${a + d}}\Big)$. Par télescopage, la somme vaut $${U.frac(c, d) === '1' ? '' : `${U.frac(c, d)}`}\Big(${list}\Big) = ${v.tex}$.`, v.input);
        },
        /** Valeurs d'adhérence de cos(p n pi / q) + b / n */
        adherence() {
          const q = R(2, 9);
          let p = R(1, 7);
          while (U.gcd(p, q) !== 1) p = R(1, 7);
          const trig = pick(['cos', 'sin']), b = NZ(-5, 5);
          const N = p % 2 === 0 ? q : 2 * q; // période
          const v = trig === 'cos' ? Math.floor(N / 2) + 1 : N % 2 === 1 ? N : N % 4 === 0 ? N / 2 + 1 : N / 2;
          const arg = r`\frac{${p === 1 ? '' : p}n\pi}{${q}}`;
          return ask(id, t, 'Nombre de valeurs d\'adhérence', 'Déterminer des valeurs d\'adhérence',
            r`Pour $n \geq 1$, soit $u_n = ${`\\${trig}`}\Big(${arg}\Big) ${b < 0 ? '-' : '+'} \frac{${Math.abs(b)}}{n}$. Combien la suite $(u_n)$ a-t-elle de valeurs d'adhérence ?`,
            `$${v}$`, [[`$${N}$`, r`C'est la période. Au cours d'une période, certaines valeurs sont prises plusieurs fois.`],
              [`$${q}$`, r`C'est le dénominateur de l'angle, et non le nombre de valeurs prises : cherchez la période, puis les symétries.`],
              [`$${2 * q}$`, r`Au bout de $${2 * q}$ termes, l'angle a fait un nombre entier de tours, mais certaines valeurs ont été prises plusieurs fois.`],
              ['$1$', r`Une suite bornée qui a une seule valeur d'adhérence converge. Est-ce le cas de celle-ci ?`],
              [`$${v + 1}$`, r`Le terme $\frac{${Math.abs(b)}}{n}$ tend vers $0$ : il n'ajoute pas de valeur d'adhérence.`],
              [`$${Math.max(1, v - 1)}$`, r`Il manque une valeur : dressez la liste sur une période entière, sans oublier $0$, $1$ et $-1$ quand ils sont atteints.`]],
            r`Le second terme tend vers $0$ : il ne change pas les valeurs d'adhérence.`,
            r`La suite $${`\\${trig}`}\big(${arg}\big)$ est périodique, de période $${N}$ : comptez ses valeurs distinctes, sans oublier les symétries.`,
            r`La suite $v_n = ${`\\${trig}`}\big(${arg}\big)$ est périodique de période $${N}$, et $u_n - v_n \to 0$ : les valeurs d'adhérence de $(u_n)$ sont les valeurs prises par $(v_n)$. Quand $n$ varie, $${arg}$ parcourt, à $2\pi$ près, les angles $\frac{2k\pi}{${N}}$ pour $0 \leq k < ${N}$. ${trig === 'cos' ? r`Deux angles opposés ont le même cosinus, et ce sont les seules coïncidences` : r`Deux angles de somme $\pi$ ont le même sinus, et ce sont les seules coïncidences`} : il y a $${v}$ valeurs distinctes.`, v);
        },
        /** u_{n+2} = (1 + s) u_{n+1} - s u_n, |s| < 1 */
        recurrenceLineaire() {
          const [a, b] = pick([[1, 2], [-1, 2], [1, 3], [-1, 3], [2, 3], [-2, 3], [1, 4], [-1, 4], [3, 4], [-3, 4], [1, 5], [2, 5]]);
          const u0 = R(-5, 5);
          let u1 = R(-5, 5);
          while (u1 === u0) u1 = R(-5, 5);
          const v = rat(b * u1 - a * u0, b - a);
          const rel = U.poly([[U.frac(a + b, b), 'u_{n+1}'], [U.frac(-a, b), 'u_n']]);
          return ask(id, t, 'Limite d\'une récurrence linéaire d\'ordre deux', 'Étudier une suite récurrente',
            r`Soit $(u_n)$ définie par $u_0 = ${u0}$, $u_1 = ${u1}$ et $u_{n+2} = ${rel}$ pour tout $n \in \mathbb{N}$. Calculez la limite de $(u_n)$.`,
            `$${v.tex}$`, [[`$${U.frac(b * u1 + a * u0, b + a || 1)}$`, r`Reprenez le signe de la seconde racine caractéristique : le produit des deux racines vaut $${U.frac(a, b)}$.`],
              [`$${U.frac(b * u0 - a * u1, b - a)}$`, r`Vous avez échangé les rôles de $u_0$ et de $u_1$ dans la quantité $u_{n+1} - \lambda u_n$, où $\lambda$ est la seconde racine.`],
              [`$${U.frac(u0 + u1, 2)}$`, r`La limite n'est pas la moyenne des deux premiers termes : cherchez une quantité conservée par la récurrence.`],
              [`$${u1}$`, r`Calculez $u_2$ : la suite n'est pas constante à partir du rang $1$.`]],
            r`Écrivez l'équation caractéristique : l'une de ses racines est évidente.`,
            r`Les racines sont $1$ et $${U.frac(a, b)}$, donc $u_n = \alpha + \beta\big(${U.frac(a, b)}\big)^n$ : la limite est $\alpha$.`,
            r`Le polynôme caractéristique a pour racines $1$ et $${U.frac(a, b)}$, donc $u_n = \alpha + \beta\big(${U.frac(a, b)}\big)^n$ et $u_n \to \alpha$. La quantité $u_{n+1} ${a > 0 ? '-' : '+'} ${U.frac(Math.abs(a), b)}u_n$ est constante : elle vaut $${U.frac(b * u1 - a * u0, b)}$ pour $n = 0$ et tend vers $${U.frac(b - a, b)}\alpha$. Donc $\alpha = ${v.tex}$.`, v.input);
        },
        /** Extrapolation à partir de deux valeurs approchées */
        richardson() {
          const p = R(1, 3), N = pick([5, 10, 20, 50]);
          const l = R(-40, 60) / 10, e = NZ(-9, 9) / 100, m = 2 ** p;
          const x1 = l + m * e, x2 = l + e;
          const D = (x) => U.dec(x, 4);
          return ask(id, t, 'Extrapolation de Richardson', 'Accélérer une convergence',
            r`Une suite vérifie $x_n = \ell + \dfrac{a}{${p === 1 ? 'n' : `n^${p}`}} + o\Big(\dfrac{1}{${p === 1 ? 'n' : `n^${p}`}}\Big)$, avec $a$ et $\ell$ inconnus. On a calculé $x_{${N}} = ${D(x1)}$ et $x_{${2 * N}} = ${D(x2)}$. Quelle valeur approchée de $\ell$ obtient-on par la combinaison de $x_{${N}}$ et $x_{${2 * N}}$ qui élimine le terme en $a$ ?`,
            `$${D(l)}$`, [`$${D(2 * x2 - x1 === l ? l + 0.1 : 2 * x2 - x1)}$`, `$${D((x1 + x2) / 2)}$`, `$${D(l - e)}$`, `$${D(l + 0.1)}$`],
            r`Quand on double $n$, par combien le terme $\frac{a}{${p === 1 ? 'n' : `n^${p}`}}$ est-il divisé ?`,
            r`Formez $${m}x_{2n} - x_n$, puis divisez par le bon entier.`,
            r`${m === 2 ? r`$2x_{2n} - x_n = \ell + o\big(\frac1n\big)$` : r`$${m}x_{2n} - x_n = ${m - 1}\ell + o\big(\frac{1}{n^${p}}\big)$`}, donc on calcule $${m === 2 ? r`2 \times ${U.paren(D(x2))} - ${U.paren(D(x1))}` : r`\frac{${m} \times ${U.paren(D(x2))} - ${U.paren(D(x1))}}{${m - 1}}`} = ${D(l)}$.`,
            U.decText(l, 4), 'Saisir un entier ou un nombre décimal (virgule décimale).');
        },
        /** (1 + a/n)^{bn + d} = e^{ab} (1 + c/n + o(1/n)) */
        puissance() {
          const a = NZ(-3, 3), b = R(1, 4), d = R(-3, 4);
          const v = rat(2 * a * d - a * a * b, 2);
          const ex = U.poly([[b, 'n'], [d, '']]);
          return ask(id, t, 'Développement asymptotique d\'une puissance', 'Obtenir un développement asymptotique',
            r`On écrit $\Big(1 ${a < 0 ? '-' : '+'} \dfrac{${Math.abs(a)}}{n}\Big)^{${ex}} = e^{${a * b}}\Big(1 + \dfrac cn + o\Big(\dfrac1n\Big)\Big)$ quand $n \to +\infty$. Calculez $c$.`,
            `$${v.tex}$`, [[`$${U.frac(-a * a * b, 2)}$`, r`Le terme constant de l'exposant contribue lui aussi, multiplié par le terme en $\frac1n$ du logarithme.`],
              [`$${U.frac(2 * a * d + a * a * b, 2)}$`, r`Reprenez le signe du terme d'ordre $2$ dans le développement de $\ln(1 + u)$.`],
              [`$${a * d}$`, r`Le développement du logarithme doit aller jusqu'au terme en $\frac{1}{n^2}$, car on le multiplie ensuite par un terme en $n$.`],
              [`$${a * d - a * a * b}$`, r`Reprenez le coefficient de $u^2$ dans le développement de $\ln(1 + u)$ : est-ce bien $-1$ ?`]],
            r`Prenez le logarithme et développez-le jusqu'au terme en $\frac1n$ inclus.`,
            r`$\ln\big(1 ${a < 0 ? '-' : '+'} \frac{${Math.abs(a)}}{n}\big) = ${a < 0 ? '-' : ''}\frac{${Math.abs(a)}}{n} - \frac{${a * a}}{2n^2} + o\big(\frac{1}{n^2}\big)$ : multipliez par $${ex}$.`,
            r`Le logarithme vaut $(${ex})\Big(${a < 0 ? '-' : ''}\frac{${Math.abs(a)}}{n} - \frac{${a * a}}{2n^2} + o\big(\frac{1}{n^2}\big)\Big) = ${a * b} + \frac cn + o\big(\frac1n\big)$, avec $c = ${d} \times ${U.paren(a)} - ${b} \times \frac{${a * a}}{2} = ${v.tex}$. On prend l'exponentielle : $e^{c/n + o(1/n)} = 1 + \frac cn + o\big(\frac1n\big)$.`, v.input);
        },
        /** u_{n+1} = f(u_n), f(x) = x - a x^{p+1} + o(x^{p+1}) : limite de n u_n^p */
        equivalentRecurrence() {
          const c = R(2, 6), k = R(2, 4);
          const T = pick([
            { f: r`\sin(u_n)`, a: [1, 6], p: 2 }, { f: r`\ln(1 + u_n)`, a: [1, 2], p: 1 }, { f: r`1 - e^{-u_n}`, a: [1, 2], p: 1 },
            { f: r`u_n e^{-${c}u_n}`, a: [c, 1], p: 1 }, { f: r`u_n e^{-${c}u_n^2}`, a: [c, 1], p: 2 },
            { f: r`\frac{u_n}{\sqrt{1 + ${c}u_n^2}}`, a: [c, 2], p: 2 }, { f: r`u_n\cos(${c}u_n)`, a: [c * c, 2], p: 2 },
            { f: r`u_n - ${c}u_n^{${k}}`, a: [c, 1], p: k - 1 }, { f: r`\frac{1}{${c}}\ln(1 + ${c}u_n)`, a: [c, 2], p: 1 },
            { f: r`\frac{1}{${c}}\sin(${c}u_n)`, a: [c * c, 6], p: 2 }, { f: r`\frac{1}{${c}}\arctan(${c}u_n)`, a: [c * c, 3], p: 2 }
          ]);
          const [n, d] = T.a, p = T.p, v = rat(d, n * p);
          const pw = p === 1 ? 'u_n' : `u_n^${p}`;
          const A = U.frac(n, d);
          return ask(id, t, 'Équivalent d\'une suite récurrente', 'Étudier une suite récurrente à convergence lente',
            r`Soit $u_{n+1} = ${T.f}$, avec $u_0 > 0$ assez petit pour que la suite reste strictement positive et tende vers $0$. Calculez $\displaystyle\lim_{n \to +\infty}n\,${pw}$.`,
            `$${v.tex}$`, [`$${U.frac(d, n)}$`, `$${U.frac(n * p, d)}$`, `$${U.frac(n, d)}$`, `$${U.frac(d, n * (p + 1))}$`],
            r`Développez $u_{n+1}$ en fonction de $u_n$ jusqu'au premier terme non linéaire.`,
            r`Étudiez $\frac{1}{u_{n+1}${p > 1 ? `^${p}` : ''}} - \frac{1}{${pw}}$ : cette différence a une limite finie non nulle.`,
            r`On a $u_{n+1} = u_n - ${A === '1' ? '' : A}u_n^${p + 1} + o(u_n^${p + 1})$. Donc $\frac{1}{u_{n+1}${p > 1 ? `^${p}` : ''}} - \frac{1}{${pw}} \to ${p === 1 ? A : r`${p} \times ${A} = ${U.frac(n * p, d)}`}$. D'après le théorème de Cesàro, $\frac{1}{${pw}} \sim ${U.frac(n * p, d) === '1' ? '' : U.frac(n * p, d)}n$, et la limite cherchée est $${v.tex}$.`, v.input);
        },
        /** Reste ou somme partielle d'une série à termes positifs */
        reste() {
          const al = R(1, 6), be = R(1, 5), ga = R(1, 5), de = R(1, 5);
          if (Math.random() < 0.5) {
            const deg = R(3, 5), e = deg - 2, v = rat(al, ga * e);
            return ask(id, t, 'Équivalent d\'un reste ou d\'une somme partielle', 'Sommer des relations de comparaison',
              r`Calculez $\displaystyle\lim_{n \to +\infty}${e === 1 ? 'n' : `n^${e}`}\sum_{k=n+1}^{+\infty}\frac{${U.poly([[al, 'k'], [be, '']])}}{${U.poly([[ga, `k^${deg}`], [de, '']])}}$.`,
              `$${v.tex}$`, [`$${U.frac(al, ga)}$`, `$${U.frac(al, ga * (e + 1))}$`, `$${U.frac(al * e, ga)}$`, '$0$'],
              r`Trouvez un équivalent simple du terme général, puis sommez les équivalents.`,
              r`Pour $s > 1$, $\sum_{k > n}\frac{1}{k^s} \sim \frac{1}{(s - 1)n^{s-1}}$.`,
              r`Le terme général est positif et équivalent à $${U.frac(al, ga) === '1' ? '' : `${U.frac(al, ga)} \\times `}\frac{1}{k^${deg - 1}}$, terme général d'une série convergente : les restes sont équivalents. Or $\sum_{k > n}\frac{1}{k^${deg - 1}} \sim \frac{1}{${e === 1 ? 'n' : `${e}n^${e}`}}$. La limite est $${v.tex}$.`, v.input);
          }
          const m = R(1, 3), v = rat(al, ga * (m + 1));
          return ask(id, t, 'Équivalent d\'un reste ou d\'une somme partielle', 'Sommer des relations de comparaison',
            r`Calculez $\displaystyle\lim_{n \to +\infty}\frac{1}{n^${m + 1}}\sum_{k=1}^n\frac{${U.poly([[al, `k^${m + 1}`], [be, '']])}}{${U.poly([[ga, 'k'], [de, '']])}}$.`,
            `$${v.tex}$`, [`$${U.frac(al, ga)}$`, `$${U.frac(al, ga * (m + 2))}$`, `$${U.frac(al * (m + 1), ga)}$`, '$0$'],
            r`Trouvez un équivalent simple du terme général, puis sommez les équivalents.`,
            r`$\sum_{k=1}^nk^{${m}} \sim \frac{n^${m + 1}}{${m + 1}}$, par comparaison à une intégrale.`,
            r`Le terme général est positif et équivalent à $${U.frac(al, ga) === '1' ? '' : U.frac(al, ga)}k${m > 1 ? `^${m}` : ''}$, terme général d'une série divergente : les sommes partielles sont équivalentes. Or $\sum_{k=1}^nk${m > 1 ? `^${m}` : ''} \sim \frac{n^${m + 1}}{${m + 1}}$. La limite est $${v.tex}$.`, v.input);
        },
        /** Plus grande racine de x^m + a x^(m-1) + b x^(m-2) = n^m : terme en 1/n */
        implicite() {
          const m = t >= 4 ? R(3, 4) : R(2, 3), a = NZ(-6, 6), b = t >= 4 || m === 2 ? R(-6, 6) : 0;
          const v = rat(a * a * (m - 1) - 2 * m * b, 2 * m * m);
          const mon = (k) => (k === 0 ? '' : k === 1 ? 'x' : `x^${k}`);
          const P = U.poly([[1, mon(m)], [a, mon(m - 1)], [b, mon(m - 2)]]);
          const s = U.frac(-a, m);
          const coef = m === 2 ? 'le terme constant' : `le coefficient de $${m === 3 ? 'n' : `n^${m - 2}`}$`;
          const start = `n ${a > 0 ? '-' : '+'} ${U.frac(Math.abs(a), m)}`;
          return ask(id, t, 'Développement d\'une suite définie implicitement', 'Étudier une suite implicite',
            r`Pour $n$ assez grand, soit $x_n$ la plus grande solution réelle de l'équation $${P} = n^${m}$. On montre que $x_n = ${start} + \dfrac cn + o\Big(\dfrac1n\Big)$. Calculez $c$.`,
            `$${v.tex}$`, [`$${U.frac(-v.n, v.d)}$`, `$${U.frac(a * a, m * m)}$`, `$${U.frac(-b, m)}$`, `$${U.frac(v.n + v.d, v.d)}$`],
            r`Remplacez $x$ par $${start} + \frac cn$ dans l'équation et identifiez.`,
            r`Posez $s = ${s}$. Les termes en $n^${m}$ et en $${m === 2 ? 'n' : `n^${m - 1}`}$ se compensent ; écrivez que ${coef} est nul.`,
            r`Avec $s = ${s}$ et $x_n = n + s + \frac cn + o\big(\frac1n\big)$, ${coef} dans $${P}$ est $${m}c + \binom{${m}}{2}s^2 ${a > 0 ? '+' : '-'} ${m - 1 === 1 ? Math.abs(a) : `${m - 1} \\times ${Math.abs(a)}`}s${b ? ` ${U.formatSign(b)}` : ''}$, et il doit être nul. Donc $c = ${v.tex}$.`, v.input);
        },
        /** Série harmonique alternée : p termes positifs, puis q négatifs */
        rearrangement() {
          const p = R(1, 7);
          let q = R(1, 7);
          while (q === p) q = R(1, 7);
          const v = rat(4 * p, q);
          return ask(id, t, 'Série harmonique alternée réarrangée', 'Étudier une série semi-convergente',
            r`On réordonne la série $\displaystyle\sum_{n \geq 1}\frac{(-1)^{n-1}}{n}$ en prenant alternativement $${p}$ ${p > 1 ? 'termes positifs' : 'terme positif'}, puis $${q}$ ${q > 1 ? 'termes négatifs' : 'terme négatif'}, dans leur ordre naturel. La série obtenue converge et sa somme s'écrit $\dfrac12\ln a$. Calculez $a$.`,
            `$${v.tex}$`, [[`$${U.frac(4 * q, p)}$`, r`Prendre davantage de termes positifs par paquet doit augmenter la somme : votre résultat varie-t-il dans ce sens ?`],
              ['$4$', r`Cela donne $\ln 2$, la somme dans l'ordre habituel. Une série semi-convergente peut changer de somme quand on la réordonne.`],
              ...[[2 * p, q], [p, q], [16 * p, q]].map(([x, y]) => [`$${U.frac(x, y)}$`, r`Contrôlez votre formule quand il y a autant de termes positifs que de négatifs par paquet : on doit retrouver $\ln 2$.`])],
            r`Exprimez la somme des $${p + q}N$ premiers termes avec $H_n = \sum_{k=1}^n\frac1k$.`,
            r`$\sum_{k=1}^m\frac{1}{2k-1} = H_{2m} - \frac12H_m$ et $H_n = \ln n + \gamma + o(1)$.`,
            r`La somme des $${p + q}N$ premiers termes est $H_{${2 * p}N} - \frac12H_{${p === 1 ? '' : p}N} - \frac12H_{${q === 1 ? '' : q}N}$, qui tend vers $\ln ${2 * p} - \frac12\ln ${p} - \frac12\ln ${q} = \frac12\ln\frac{${2 * p}^2}{${p} \times ${q}}$. Donc $a = ${v.tex}$. Le terme général tend vers $0$, donc toute la suite des sommes partielles a cette limite.`, v.input);
        }
      };
      const byTier = {
        1: ['telescopique', 'adherence', 'recurrenceLineaire', 'richardson'],
        2: ['puissance', 'equivalentRecurrence', 'reste', 'richardson', 'recurrenceLineaire'],
        3: ['implicite', 'equivalentRecurrence', 'reste', 'rearrangement'],
        4: ['implicite', 'rearrangement', 'equivalentRecurrence', 'puissance']
      };
      return fam[pick(byTier[t])]();
    },

    /** Fonctions d'une variable réelle : Taylor, convexité, intégration */
    'agreg-11'(t, id) {
      const fam = {
        limiteDL() {
          let S, v, sol, h2;
          const kind = R(1, 4);
          do {
            const a = NZ(-4, 4), A = Math.abs(a), b = R(1, 4), c = R(1, 4);
            if (kind === 1) {
              const m = (k) => (k === 1 ? 'x' : `${k}x`);
              S = r`\frac{\sin(${m(A)}) - ${m(A)}\cos(${m(b)})}{x^3}`;
              v = rat(3 * A * b * b - A ** 3, 6);
              h2 = r`$\sin u = u - \frac{u^3}{6} + o(u^3)$ et $\cos u = 1 - \frac{u^2}{2} + o(u^2)$.`;
              sol = r`Le numérateur vaut $-\frac{${A ** 3}x^3}{6} + \frac{${A * b * b}x^3}{2} + o(x^3)$.`;
            } else if (kind === 2) {
              S = r`\frac{\ln(1 ${a < 0 ? '-' : '+'} ${A === 1 ? '' : A}x) - \frac{${U.coefStr(a, 'x')}}{1 + ${b === 1 ? '' : b}x}}{x^2}`;
              v = rat(2 * a * b - a * a, 2);
              h2 = r`$\ln(1 + u) = u - \frac{u^2}{2} + o(u^2)$ et $\frac{1}{1 + u} = 1 - u + o(u)$.`;
              sol = r`Les termes en $x$ se compensent, et le coefficient de $x^2$ au numérateur est $-\frac{${a * a}}{2} ${a * b < 0 ? '-' : '+'} ${Math.abs(a * b)}$.`;
            } else if (kind === 3) {
              S = r`\frac{\cos(${A === 1 ? '' : A}x) - e^{-${b === 1 ? '' : b}x^2}}{x^2}`;
              v = rat(2 * b - a * a, 2);
              h2 = r`$\cos u = 1 - \frac{u^2}{2} + o(u^2)$ et $e^u = 1 + u + o(u)$.`;
              sol = r`Le numérateur vaut $-\frac{${a * a}x^2}{2} + ${b === 1 ? '' : b}x^2 + o(x^2)$.`;
            } else {
              S = r`\frac{e^{${A === 1 ? '' : A}x} - \frac{1 + ${A + c}x}{1 + ${c === 1 ? '' : c}x}}{x^2}`;
              v = rat(A * A + 2 * A * c, 2);
              h2 = r`$e^u = 1 + u + \frac{u^2}{2} + o(u^2)$ et $\frac{1}{1 + u} = 1 - u + u^2 + o(u^2)$.`;
              sol = r`$\frac{1 + ${A + c}x}{1 + ${c === 1 ? '' : c}x} = 1 + ${A === 1 ? '' : A}x - ${A * c === 1 ? '' : A * c}x^2 + o(x^2)$ : le coefficient de $x^2$ au numérateur est $\frac{${A * A}}{2} + ${A * c}$.`;
            }
          } while (v.n === 0);
          return ask(id, t, 'Limite par développements limités', 'Utiliser un développement limité',
            r`Calculez $\displaystyle\lim_{x \to 0}${S}$.`,
            `$${v.tex}$`, [`$${U.frac(-v.n, v.d)}$`, '$0$', `$${U.frac(v.n + v.d, v.d)}$`, `$${U.frac(2 * v.n, v.d)}$`],
            r`À quel ordre faut-il développer le numérateur, compte tenu du dénominateur ?`, h2,
            r`${sol} La limite est $${v.tex}$.`, v.input);
        },
        deriveeZero() {
          const kind = R(1, 3);
          let f, n, v, sol;
          if (kind === 1) {
            const p = R(1, 4), k = R(1, 3), a = NZ(-3, 3);
            n = p + k;
            v = (factorial(n) / factorial(k)) * a ** k;
            f = r`${p === 1 ? 'x' : `x^${p}`}e^{${U.coefStr(a, 'x')}}`;
            sol = r`$f(x) = \sum_{k \geq 0}\frac{${U.paren(a)}^k}{k!}x^{k + ${p}}$ : le coefficient de $x^${n}$ est $\frac{${U.paren(a)}^${k}}{${k}!}$`;
          } else if (kind === 2) {
            const al = NZ(-4, 4), be = NZ(-4, 4), a = pick([-3, -2, 2, 3]);
            n = R(3, 5);
            const c = al * a ** (n - 1) + be * a ** n;
            v = factorial(n) * c;
            f = r`\frac{${U.poly([[al, 'x'], [be, '']])}}{${U.poly([[1, ''], [-a, 'x']])}}`;
            sol = r`$\frac{1}{${U.poly([[1, ''], [-a, 'x']])}} = \sum_{k \geq 0}${U.paren(a)}^kx^k$ : le coefficient de $x^${n}$ dans $f$ est $${al} \times ${U.paren(a)}^${n - 1} ${be < 0 ? '-' : '+'} ${Math.abs(be)} \times ${U.paren(a)}^${n} = ${c}$`;
          } else {
            const p = R(1, 3), q = R(2, 3), k = R(1, 2), a = pick([-3, -2, 2, 3]);
            n = p + q * k;
            v = factorial(n) * a ** k;
            f = r`\frac{${p === 1 ? 'x' : `x^${p}`}}{${U.poly([[1, ''], [-a, `x^${q}`]])}}`;
            sol = r`$f(x) = \sum_{k \geq 0}${U.paren(a)}^kx^{${q}k + ${p}}$ : le coefficient de $x^${n}$ est $${a ** k}$`;
          }
          return ask(id, t, 'Dérivée d\'ordre n à l\'origine', 'Utiliser un développement en série entière',
            r`Soit $f(x) = ${f}$. Calculez $f^{(${n})}(0)$.`,
            `$${v}$`, [`$${v / n}$`, `$${-v}$`, `$${v / factorial(n)}$`, '$0$'].filter((x) => /^\$-?\d+\$$/.test(x)),
            r`Ne dérivez pas $${n}$ fois : utilisez l'unicité du développement en série entière.`,
            r`$f^{(${n})}(0)$ est égal à $${n}!$ fois le coefficient de $x^${n}$.`,
            r`${sol}, donc $f^{(${n})}(0) = ${v}$.`, v);
        },
        sommeRiemann() {
          const p = R(1, 3), a = R(0, 4), b = R(1, 3), m = R(1, 3);
          const v = rat((a + b * m) ** (p + 1) - a ** (p + 1), b * (p + 1));
          return ask(id, t, 'Limite d\'une somme de Riemann', 'Calculer une limite de somme',
            r`Calculez $\displaystyle\lim_{n \to +\infty}\frac{1}{n^${p + 1}}\sum_{k=1}^{${m === 1 ? '' : m}n}${a === 0 && p === 1 ? U.coefStr(b, 'k') : `(${U.poly([[a, 'n'], [b, 'k']])})${p > 1 ? `^${p}` : ''}`}$.`,
            `$${v.tex}$`, [`$${U.frac((a + b) ** (p + 1) - a ** (p + 1), b * (p + 1))}$`, `$${U.frac((a + b * m) ** (p + 1) - a ** (p + 1), p + 1)}$`, `$${U.frac(v.n * 2, v.d)}$`, `$${U.frac((a + b * m) ** p, 1)}$`],
            r`Faites apparaître $\frac1n\sum f\big(\frac kn\big)$.`,
            r`La variable $\frac kn$ parcourt l'intervalle $[0 ; ${m}]$ : la limite est une intégrale sur cet intervalle.`,
            r`La somme vaut $\frac1n\sum_{k=1}^{${m === 1 ? '' : m}n}f\big(\frac kn\big)$ avec $f(x) = ${p > 1 ? `(${U.poly([[a, ''], [b, 'x']])})^${p}` : U.poly([[a, ''], [b, 'x']])}$. Elle tend vers $\int_0^{${m}}f(x)\,dx = ${v.tex}$.`, v.input);
        },
        minimumPuissances() {
          let p, q, x0, A, B;
          do {
            p = R(1, 3); q = R(1, 3); x0 = R(1, 3); A = R(1, 5);
            B = (p * A * x0 ** (p + q)) / q;
          } while (!Number.isInteger(B) || B > 900);
          const v = rat(A * x0 ** p * (p + q), q);
          return ask(id, t, 'Minimum d\'une somme de puissances', 'Utiliser la convexité',
            r`Quel est le minimum de $f(x) = ${U.coefStr(A, p === 1 ? 'x' : `x^${p}`)} + \dfrac{${B}}{${q === 1 ? 'x' : `x^${q}`}}$ sur $]0 ; +\infty[$ ?`,
            `$${v.tex}$`, [`$${x0}$`, `$${A + B}$`, `$${U.frac(v.n + v.d, v.d)}$`, `$${U.frac(2 * v.n, v.d)}$`],
            r`$f$ est la somme de deux fonctions convexes : que dire d'un point critique ?`,
            r`Résolvez $f'(x) = 0$, soit $x^${p + q} = ${x0 ** (p + q)}$.`,
            r`Sur $]0 ; +\infty[$, $f$ est convexe et dérivable, donc un point critique est un minimum global. $f'(x) = 0$ équivaut à $${p * A === 1 ? '' : p * A}x^${p + q} = ${q * B}$, soit $x = ${x0}$. Le minimum est $f(${x0}) = ${A * x0 ** p} + ${U.frac(B, x0 ** q)} = ${v.tex}$.`, v.input);
        },
        regularite() {
          const q = R(1, 4), trig = pick([r`\sin`, r`\cos`]);
          const [k, type] = pick([[1, 'D'], [1, 'C'], [2, 'D'], [2, 'C'], [3, 'D'], [3, 'C'], [0, 'C']]);
          const v = type === 'C' ? k * (q + 1) + 1 : (k - 1) * (q + 1) + 2;
          const txt = type === 'C' ? (k === 0 ? r`continue sur $\mathbb{R}$` : r`de classe $\mathcal{C}^${k}$ sur $\mathbb{R}$`) : `${['', '', 'deux fois ', 'trois fois '][k]}dérivable en $0$`;
          return ask(id, t, 'Régularité d\'une fonction oscillante', 'Étudier la régularité en un point',
            r`Pour $p \in \mathbb{N}$, soit $f(x) = x^p${trig}\Big(\dfrac{1}{${q === 1 ? 'x' : `x^${q}`}}\Big)$ si $x \neq 0$ et $f(0) = 0$. Quel est le plus petit entier $p$ pour lequel $f$ est ${txt} ?`,
            `$${v}$`, [`$${v + 1}$`, `$${v - 1}$`, `$${v + q}$`, `$${k + 1}$`, `$${v + 2}$`],
            r`Chaque dérivation de la fonction composée fait perdre plusieurs puissances de $x$ : combien ?`,
            r`Pour $x \neq 0$, le terme dominant de la dérivée est, au signe près, $${q === 1 ? '' : q}x^{p - ${q + 1}}$ fois une fonction oscillante.`,
            r`${k === 0 ? 'La fonction' : `Pour $x \\neq 0$, chaque dérivation abaisse de $${q + 1}$ l'exposant du terme dominant. ${type === 'C' ? `La dérivée d'ordre $${k}$` : k === 1 ? 'La fonction' : `La dérivée d'ordre $${k - 1}$`}`} est dominée au voisinage de $0$ par $x^{${type === 'C' ? (k === 0 ? 'p' : `p - ${k * (q + 1)}`) : k === 1 ? 'p' : `p - ${(k - 1) * (q + 1)}`}}$ fois une fonction oscillante sans limite. ${type === 'C' ? 'Elle tend vers $0$ si et seulement si cet exposant est strictement positif' : 'Son taux d\'accroissement en $0$ a une limite si et seulement si cet exposant est strictement supérieur à $1$'} : $p \geq ${v}$.`,
            v, 'Saisir un nombre entier.');
        },
        erreurRiemann() {
          const [a, b] = t >= 4 ? pick([[0, 2], [1, 2], [1, 3], [0, 3], [-1, 1]]) : [0, 1];
          let f, fa, fb;
          do {
            if (Math.random() < 0.55 || a < 0) {
              const p = R(2, 4), al = NZ(-4, 4), be = R(-4, 4);
              f = U.poly([[al, `x^${p}`], [be, 'x']]);
              fa = [al * a ** p + be * a, 1]; fb = [al * b ** p + be * b, 1];
            } else {
              const al = R(1, 5), be = R(1, 4);
              f = r`\frac{${al}}{x + ${be}}`;
              fa = [al, a + be]; fb = [al, b + be];
            }
          } while (fa[0] * fb[1] === fb[0] * fa[1]);
          const h = b - a;
          const v = rat(h * (fb[0] * fa[1] - fa[0] * fb[1]), 2 * fa[1] * fb[1]);
          const sum = h === 1 && a === 0 ? r`\frac1n\sum_{k=1}^nf\Big(\frac kn\Big)` : r`\frac{${h}}{n}\sum_{k=1}^nf\Big(${a === 0 ? '' : `${a} + `}\frac{${h === 1 ? '' : h}k}{n}\Big)`;
          return ask(id, t, 'Terme d\'erreur d\'une somme de Riemann', 'Estimer l\'erreur d\'une méthode d\'intégration',
            r`Soit $f(x) = ${f}$. Calculez la limite suivante :
$$\lim_{n \to +\infty}n\left(${sum} - \int_{${a}}^{${b}}f(x)\,dx\right)$$`,
            `$${v.tex}$`, [`$${U.frac(-v.n, v.d)}$`, `$${U.frac(2 * v.n, v.d)}$`, '$0$', `$${U.frac(v.n + v.d, v.d)}$`],
            r`Comparez sur chaque petit intervalle : l'erreur fait intervenir $f'$.`,
            r`Pour $f$ de classe $\mathcal{C}^1$ sur $[a ; b]$, l'erreur des rectangles à droite est $\frac{b-a}{2n}\big(f(b) - f(a)\big) + o\big(\frac1n\big)$.`,
            r`Sur un intervalle $[x_{k-1} ; x_k]$ de longueur $h = \frac{${h}}{n}$, $hf(x_k) - \int_{x_{k-1}}^{x_k}f = \int_{x_{k-1}}^{x_k}(t - x_{k-1})f'(t)\,dt$, de l'ordre de $\frac{h^2}{2}f'(x_k)$. En sommant, l'erreur est $\frac h2\int_{${a}}^{${b}}f' + o\big(\frac1n\big)$. La limite est $\frac{${h}}{2}\big(f(${b}) - f(${a})\big) = ${v.tex}$.`, v.input);
        },
        domaineIntegrale() {
          const p = R(2, 6), q = R(2, 6), s = R(1, 4);
          const T = pick([
            { N: r`\ln(1 + t^${p})`, z: p, g: 0, i: 'croît moins vite que toute puissance strictement positive de $t$' },
            { N: r`1 - e^{-t^${p}}`, z: p, g: 0, i: 'tend vers $1$' },
            { N: r`\arctan(t^${p})`, z: p, g: 0, i: r`tend vers $\frac\pi2$` },
            { N: r`\frac{t^${p}}{(1 + t)^${q}}`, z: p, g: p - q, i: r`est équivalente à $t^{${p - q}}$` },
            { N: r`\sqrt{1 + t^{${2 * p}}} - 1`, z: 2 * p, g: p, i: `est équivalente à $t^{${p}}$` },
            { N: s === 1 ? r`t - \sin t` : r`t^${s} - \sin(t^${s})`, z: 3 * s, g: s, i: `est équivalente à $t${s > 1 ? `^${s}` : ''}$` }
          ]);
          const count = T.z - T.g - 1, max = Math.random() < 0.35;
          const v = max ? T.z : count;
          return ask(id, t, 'Domaine de convergence d\'une intégrale', 'Étudier une intégrale généralisée',
            r`On considère $I(\alpha) = \displaystyle\int_0^{+\infty}\frac{1}{t^\alpha}\Big(${T.N}\Big)dt$, où $\alpha \in \mathbb{R}$. ${max ? r`Quel est le plus grand entier $\alpha$ pour lequel $I(\alpha)$ converge ?` : r`Pour combien d'entiers relatifs $\alpha$ l'intégrale $I(\alpha)$ converge-t-elle ?`}`,
            `$${v}$`, [`$${v + 1}$`, `$${v + 2}$`, `$${Math.max(0, v - 1)}$`, `$${max ? count : T.z}$`],
            r`La fonction intégrée est positive : étudiez séparément le voisinage de $0$ et celui de $+\infty$.`,
            r`En $0$, la parenthèse est équivalente à une constante fois $t^{${T.z}}$. Faites de même en $+\infty$.`,
            r`En $0$, la fonction est équivalente à une constante strictement positive fois $t^{${T.z} - \alpha}$ : convergence si et seulement si $\alpha < ${T.z + 1}$. En $+\infty$, la parenthèse ${T.i} : convergence si et seulement si $\alpha > ${T.g + 1}$. L'intégrale converge donc pour $${T.g + 1} < \alpha < ${T.z + 1}$${max ? `, et le plus grand entier est $${v}$` : `, ce qui donne $${v}$ ${v > 1 ? 'entiers' : 'entier'}`}.`, v);
        },
        pointIntermediaire() {
          const n = R(1, 5), g = R(1, 4), m = n + g;
          const v = rat(1, binomial(m, n));
          const fact = factorial(n);
          const D = (k) => (k === 1 ? "f'(0)" : k === 2 ? "f''(0)" : `f^{(${k})}(0)`);
          const nul = g === 1 ? '' : g === 2 ? r`, $${D(n + 1)} = 0$` : r`, $${D(n + 1)} = ${g === 3 ? '' : r`\dots = `}${D(m - 1)} = 0$`;
          const taylor = n === 1 ? 'f(h) = f(0)' : r`f(h) = \sum_{k=0}^{${n - 1}}\frac{h^k}{k!}f^{(k)}(0)`;
          return ask(id, t, 'Point intermédiaire dans la formule de Taylor', 'Analyser une formule de Taylor',
            r`Soit $f$ de classe $\mathcal{C}^\infty$ au voisinage de $0$${nul} et $${D(m)} \neq 0$. Pour $h > 0$ petit, on écrit la formule de Taylor-Lagrange $${taylor} + ${n === 1 ? 'h' : r`\frac{h^${n}}{${fact}}`}${n === 1 ? "f'" : n === 2 ? "f''" : `f^{(${n})}`}(\theta_hh)$ avec $\theta_h \in {]0 ; 1[}$. Calculez $\displaystyle\lim_{h \to 0^+}\theta_h${g === 1 ? '' : `^${g}`}$.`,
            `$${v.tex}$`, [`$${U.frac(1, m)}$`, `$${U.frac(1, 2)}$`, `$${U.frac(1, n + 1)}$`, `$${U.frac(1, v.d + 1)}$`, `$${U.frac(1, factorial(g + 1))}$`],
            r`Comparez avec la formule de Taylor-Young à l'ordre $${m}$.`,
            r`Développez aussi la dérivée d'ordre $${n}$ au point $\theta_hh$, avec la formule de Taylor-Young à l'ordre $${g}$.`,
            r`Notons $A = ${D(m)} \neq 0$. À l'ordre $${m}$, la formule de Taylor-Young donne, au-delà du terme en $h^${n}$, la contribution $\frac{A}{${m}!}h^${m} + o(h^${m})$. Par ailleurs, la dérivée d'ordre $${n}$ en $\theta_hh$ vaut $${D(n)} + \frac{A}{${g}!}(\theta_hh)^${g} + o(h^${g})$. En identifiant, $\frac{A}{${n}!\,${g}!}\theta_h^${g} \to \frac{A}{${m}!}$, donc la limite est $\frac{${n}!\,${g}!}{${m}!} = ${v.tex}$.`, v.input);
        }
      };
      const byTier = {
        1: ['limiteDL', 'deriveeZero', 'sommeRiemann'],
        2: ['limiteDL', 'minimumPuissances', 'deriveeZero', 'regularite'],
        3: ['erreurRiemann', 'regularite', 'domaineIntegrale', 'minimumPuissances'],
        4: ['domaineIntegrale', 'pointIntermediaire', 'erreurRiemann']
      };
      return fam[pick(byTier[t])]();
    },

    /** Suites et séries de fonctions, séries entières, séries génératrices */
    'agreg-14'(t, id) {
      const fam = {
        rayon() {
          const kind = R(1, 4);
          let a, v, sol;
          const F = (k) => (k === 1 ? 'n!' : `(${k}n)!`);
          if (kind === 1) {
            const m = R(2, 5), b = R(1, m - 1), c = m - b;
            a = b === c ? r`\frac{${F(m)}}{(${F(b)})^2}` : r`\frac{${F(m)}}{${F(b)}\,${F(c)}}`;
            v = rat(b ** b * c ** c, m ** m);
            const pr = (k) => (k === 1 ? '' : `${k}^${k}`);
            sol = r`Le quotient de deux coefficients consécutifs est une fraction rationnelle en $n$ qui tend vers $\frac{${m}^${m}}{${b === 1 && c === 1 ? '1' : [pr(b), pr(c)].filter(Boolean).join(r` \times `)}}$`;
          } else if (kind === 2) {
            const [x, y] = U.pickDistinct([2, 3, 4, 5, 6, 7], 2), k = R(1, 4);
            a = r`\frac{${x}^n + ${y}^n}{n^${k} + 1}`.replace('n^1 ', 'n ');
            v = rat(1, Math.max(x, y));
            sol = r`Le coefficient est équivalent à $\frac{${Math.max(x, y)}^n}{n^${k}}$, et le quotient de deux coefficients consécutifs tend vers $${Math.max(x, y)}$`.replace('n^1}', 'n}');
          } else if (kind === 3) {
            const [x, y] = U.pickDistinct([2, 3, 4, 5, 6, 7], 2);
            let c = R(2, 7);
            while (c === Math.max(x, y)) c = R(2, 7);
            a = r`\frac{${c}^n}{${x}^n + ${y}^n}`;
            v = rat(Math.max(x, y), c);
            sol = r`Le coefficient est équivalent à $\big(\frac{${c}}{${Math.max(x, y)}}\big)^n$`;
          } else {
            const c = R(2, 9);
            a = r`\frac{${c}^n(n!)^2}{(2n)!}`;
            v = rat(4, c);
            sol = r`Le quotient de deux coefficients consécutifs vaut $\frac{${c}(n+1)^2}{(2n+1)(2n+2)}$, qui tend vers $${U.frac(c, 4)}$`;
          }
          return ask(id, t, 'Rayon de convergence d\'une série entière', 'Calculer un rayon de convergence',
            r`Quel est le rayon de convergence de $\displaystyle\sum_{n \geq 0}${a}\,z^n$ ?`,
            `$${v.tex}$`, [`$${U.frac(v.d, v.n)}$`, '$1$', `$${U.frac(v.n, v.d * 2)}$`, `$${U.frac(v.n * 2, v.d)}$`],
            r`Les coefficients sont strictement positifs : cherchez la limite du quotient $\frac{a_{n+1}}{a_n}$.`,
            r`Si $\frac{a_{n+1}}{a_n} \to \lambda$, alors $R = \frac1\lambda$. Un équivalent du coefficient suffit aussi.`,
            r`${sol}. Donc $R = ${v.tex}$.`, v.input);
        },
        sommeQuadratique() {
          const [p, q] = pick([[1, 2], [-1, 2], [1, 3], [-1, 3], [2, 3], [1, 4], [-1, 4], [3, 4], [1, 5], [-1, 5]]);
          const al = R(0, 3), be = al === 0 ? NZ(-4, 4) : R(-4, 4), ga = R(-3, 4);
          const D = q - p;
          const v = rat(al * p * (q + p) * q + be * p * q * D + ga * q * D * D, D ** 3);
          const P = U.poly([[al, 'n^2'], [be, 'n'], [ga, '']]);
          const x = U.frac(p, q);
          return ask(id, t, 'Somme d\'une série numérique par dérivation', 'Calculer la somme d\'une série',
            r`Calculez $\displaystyle\sum_{n=0}^{+\infty}(${P})\Big(${x}\Big)^n$.`,
            `$${v.tex}$`, [`$${U.frac(v.n + v.d, v.d)}$`, `$${U.frac(-v.n, v.d)}$`, `$${U.frac(ga * q, D)}$`, `$${U.frac(2 * v.n, v.d)}$`],
            r`Reconnaissez la valeur en $x = ${x}$ de la somme d'une série entière.`,
            r`Pour $|x| < 1$ : $\sum x^n = \frac{1}{1-x}$, $\sum nx^n = \frac{x}{(1-x)^2}$ et $\sum n^2x^n = \frac{x(1+x)}{(1-x)^3}$.`,
            r`En $x = ${x}$ : $\sum x^n = ${U.frac(q, D)}$, $\sum nx^n = ${U.frac(p * q, D * D)}$${al ? ` et $\\sum n^2x^n = ${U.frac(p * (q + p) * q, D ** 3)}$` : ''}. Par combinaison linéaire de séries convergentes, la somme vaut $${v.tex}$.`, v.input);
        },
        coefficient() {
          const [p, q] = U.pickDistinct([-3, -2, -1, 1, 2, 3], 2), al = R(-4, 4), be = NZ(-4, 4), n = R(3, 6);
          const h = (k) => (p ** (k + 1) - q ** (k + 1)) / (p - q);
          const v = be * h(n) + al * h(n - 1);
          const f = (k) => `(${U.poly([[1, ''], [-k, 'x']])})`;
          return ask(id, t, 'Coefficient du développement d\'une fraction', 'Développer en série entière',
            r`On développe $f(x) = \dfrac{${U.poly([[al, 'x'], [be, '']])}}{${f(p)}${f(q)}}$ en série entière au voisinage de $0$ : $f(x) = \displaystyle\sum_{n \geq 0}a_nx^n$. Calculez $a_{${n}}$.`,
            `$${v}$`, [`$${be * h(n)}$`, `$${-v}$`, `$${be * h(n - 1) + al * h(n - 2)}$`, `$${v + al + be}$`],
            r`Décomposez $f$ en éléments simples, ou trouvez une relation de récurrence entre les coefficients.`,
            r`Le dénominateur vaut $${U.poly([[1, ''], [-(p + q), 'x'], [p * q, 'x^2']])}$ : en multipliant, $a_n = ${U.poly([[p + q, 'a_{n-1}'], [-p * q, 'a_{n-2}']])}$ pour $n \geq 2$.`,
            r`On a $a_0 = ${be}$, $a_1 = ${al + be * (p + q)}$ et, pour $n \geq 2$, $a_n = ${U.poly([[p + q, 'a_{n-1}'], [-p * q, 'a_{n-2}']])}$. De proche en proche, $a_{${n}} = ${v}$.`, v);
        },
        sommeFactorielles() {
          const x = pick([-3, -2, -1, 1, 2, 3]), al = t >= 3 ? 1 : 0;
          const b2 = al ? R(-3, 3) : NZ(-3, 3), b1 = R(-4, 4), b0 = R(-5, 5);
          const v = al * (x ** 3 + 3 * x * x + x) + b2 * (x * x + x) + b1 * x + b0;
          const P = U.poly([[al, 'n^3'], [b2, 'n^2'], [b1, 'n'], [b0, '']]);
          const pow = x === 1 ? '' : r`${x < 0 ? `(${x})` : x}^n`;
          return ask(id, t, 'Somme d\'une série avec des factorielles', 'Calculer la somme d\'une série',
            r`On écrit $\displaystyle\sum_{n=0}^{+\infty}\frac{${pow ? `(${P})${/^\d/.test(pow) ? r` \times ` : ''}${pow}` : P}}{n!} = c\,e${x === 1 ? '' : `^{${x}}`}$. Calculez $c$.`,
            `$${v}$`, [`$${-v}$`, `$${al * x ** 3 + b2 * x * x + b1 * x + b0}$`, `$${v + x}$`, `$${v - 1}$`],
            r`Écrivez le polynôme en $n$ sur la base $1, n, n(n-1), n(n-1)(n-2)$.`,
            r`$\sum_{n}\frac{n(n-1)\cdots(n-k+1)}{n!}x^n = x^ke^x$, et $n^2 = n(n-1) + n$${al ? r`, $n^3 = n(n-1)(n-2) + 3n(n-1) + n$` : ''}.`,
            r`Pour tout $x$ : $\sum\frac{n}{n!}x^n = xe^x$, $\sum\frac{n^2}{n!}x^n = (x^2 + x)e^x$${al ? r`, $\sum\frac{n^3}{n!}x^n = (x^3 + 3x^2 + x)e^x$` : ''}. En $x = ${x}$, ces facteurs valent $${x}$${al ? `, $${x * x + x}$ et $${x ** 3 + 3 * x * x + x}$` : ` et $${x * x + x}$`}. Donc $c = ${v}$.`, v);
        },
        normeUniforme() {
          const [a, b] = pick([[1, 1], [2, 1], [1, 2], [3, 1], [1, 3], [2, 2], [3, 2], [2, 3]]), c = R(1, 12);
          const v = rat(c * a ** a * b ** b, (a + b) ** (a + b));
          return ask(id, t, 'Norme uniforme d\'une suite de fonctions', 'Distinguer les modes de convergence',
            r`Pour $n \geq 1$ et $x \in [0 ; 1]$, soit $f_n(x) = ${c === 1 ? '' : c}x^{${a === 1 ? '' : a}n}(1 - x^n)${b > 1 ? `^${b}` : ''}$. Calculez $\displaystyle\lim_{n \to +\infty}\|f_n\|_\infty$, où $\|f_n\|_\infty = \displaystyle\sup_{[0 ; 1]}|f_n|$.`,
            `$${v.tex}$`, [['$0$', r`C'est la limite simple. Le maximum de $f_n$ est atteint en un point qui dépend de $n$ : que vaut $f_n$ en ce point ?`],
              [`$${c}$`, r`C'est une majoration de $f_n$, mais cette valeur est-elle approchée ? Les deux facteurs ne sont pas proches de $1$ en même temps.`],
              [`$${U.frac(c, 4)}$`, r`Ce serait le maximum de $${c === 1 ? '' : c}u(1 - u)$. Avez-vous tenu compte des exposants ?`],
              [`$${U.frac(c * a, a + b)}$`, r`Vous avez utilisé la valeur de $x^n$ où le maximum est atteint, sans y calculer $f_n$ en entier.`]],
            r`La suite converge simplement vers $0$, mais cela ne donne pas la limite de $\|f_n\|_\infty$.`,
            r`Posez $u = x^n$ : quand $x$ décrit $[0 ; 1]$, $u$ décrit $[0 ; 1]$, et la norme ne dépend plus de $n$.`,
            r`Avec $u = x^n$, $\|f_n\|_\infty = \sup_{u \in [0 ; 1]}${c === 1 ? '' : c}u${a > 1 ? `^${a}` : ''}(1 - u)${b > 1 ? `^${b}` : ''}$. La dérivée s'annule en $u = ${U.frac(a, a + b)}$, et le maximum vaut $${v.tex}$ pour tout $n$. La convergence simple vers $0$ n'est donc pas uniforme.`, v.input);
        },
        solutionsEntieres() {
          let parts, n, counts, v;
          do {
            parts = U.pickDistinct([1, 2, 3, 4, 5, 6, 7], 3).sort((x, y) => x - y);
            n = R(10, 28);
            counts = []; // nombre de couples (x, y) pour chaque z
            for (let z = 0; parts[2] * z <= n; z++) {
              const m = n - parts[2] * z;
              let c = 0;
              for (let y = 0; parts[1] * y <= m; y++) if ((m - parts[1] * y) % parts[0] === 0) c++;
              counts.push(c);
            }
            v = counts.reduce((x, y) => x + y, 0);
          } while (v < 3);
          const fac = parts.map((p) => `(1 - t${p > 1 ? `^${p}` : ''})`).join('');
          const E = U.poly([[parts[0], 'x'], [parts[1], 'y'], [parts[2], 'z']]);
          return ask(id, t, 'Nombre de solutions d\'une équation linéaire', 'Dénombrer avec une série génératrice',
            r`Combien l'équation $${E} = ${n}$ a-t-elle de solutions $(x, y, z) \in \mathbb{N}^3$ ?`,
            `$${v}$`, [`$${v + 1}$`, `$${v + 2}$`, `$${Math.max(0, v - 1)}$`, `$${v + 4}$`],
            r`Fixez la valeur de $z$, puis comptez les couples $(x, y)$.`,
            r`Le nombre cherché est aussi le coefficient de $t^{${n}}$ dans $\frac{1}{${fac}}$.`,
            r`Le nombre cherché est le coefficient de $t^{${n}}$ dans $\frac{1}{${fac}}$, produit de trois séries géométriques. Autre voie : pour $z$ allant de $0$ à $${counts.length - 1}$, le nombre de couples $(x, y)$ est successivement $${counts.join(', ')}$. Le total est $${v}$.`, v, 'Saisir un nombre entier.');
        },
        equivalentSolutions() {
          const k = R(2, 4);
          let parts;
          do parts = U.pickDistinct([1, 2, 3, 4, 5, 6, 7, 8, 9], k).sort((x, y) => x - y); while (parts.reduce((g, x) => U.gcd(g, x)) !== 1);
          const prod = parts.reduce((x, y) => x * y, 1), v = rat(1, factorial(k - 1) * prod);
          const E = U.poly(parts.map((p, i) => [p, `x_${i + 1}`]));
          const fac = parts.map((p) => `(1 - t${p > 1 ? `^${p}` : ''})`).join('');
          return ask(id, t, 'Équivalent d\'un nombre de solutions', 'Exploiter les pôles d\'une série génératrice',
            r`Soit $a_n$ le nombre de solutions $(${parts.map((_, i) => `x_${i + 1}`).join(', ')}) \in \mathbb{N}^${k}$ de $${E} = n$. Calculez $\displaystyle\lim_{n \to +\infty}\frac{a_n}{${k === 2 ? 'n' : `n^${k - 1}`}}$.`,
            `$${v.tex}$`, [`$${U.frac(1, prod)}$`, `$${U.frac(1, factorial(k) * prod)}$`, '$0$', `$${U.frac(1, parts.reduce((x, y) => x + y, 0))}$`, `$${U.frac(1, prod * factorial(k - 1) + 1)}$`],
            r`Écrivez la série génératrice de $(a_n)$ : quel est son pôle d'ordre maximal ?`,
            r`Près de $1$, $1 - t^p \sim p(1 - t)$. De plus, $\frac{1}{(1-t)^${k}} = \sum_n${k === 2 ? '(n+1)' : r`\binom{n+${k - 1}}{${k - 1}}`}t^n$.`,
            r`$\sum a_nt^n = \frac{1}{${fac}}$. Les entiers $${parts.join(', ')}$ ont pour pgcd $1$, donc $1$ est la seule racine commune à tous les facteurs : c'est l'unique pôle d'ordre $${k}$, les autres ont un ordre inférieur et le même module. En $1$, la fraction est équivalente à $\frac{1}{${prod}(1-t)^${k}}$, donc $a_n \sim \frac{1}{${prod}} \times ${k === 2 ? 'n' : r`\frac{n^${k - 1}}{${k - 1}!}`}$. La limite est $${v.tex}$.`, v.input);
        },
        exposantCritique() {
          const be = R(1, 9), k = R(1, 4), integ = Math.random() < 0.5;
          const top = integ ? be + 1 : be;
          const v = Math.ceil(top / k) - 1;
          const xb = be === 1 ? 'x' : `x^${be}`, xk = k === 1 ? 'x' : `x^${k}`;
          const lim = U.frac(top, k);
          return ask(id, t, 'Exposant critique et mode de convergence', 'Distinguer les modes de convergence',
            r`Pour $\alpha \in \mathbb{Z}$, $n \geq 1$ et $x \in [0 ; 1]$, soit $f_n(x) = n^\alpha ${xb}(1 - ${xk})^n$. Quel est le plus grand entier $\alpha$ pour lequel ${integ ? r`$\displaystyle\int_0^1f_n(x)\,dx \to 0$` : r`$(f_n)$ converge uniformément vers $0$ sur $[0 ; 1]$`} ?`,
            `$${v}$`, [`$${v + 1}$`, `$${v + 2}$`, `$${v - 1}$`, `$${be}$`, `$${k}$`],
            r`À quelle échelle en $n$ la fonction $x \mapsto ${xb}(1 - ${xk})^n$ se concentre-t-elle ?`,
            r`Posez $x = ${k === 1 ? r`\frac sn` : r`\frac{s}{n^{1/${k}}}`}$ : alors $(1 - ${xk})^n \to e^{-s${k === 1 ? '' : `^${k}`}}$.`,
            integ
              ? r`Le changement de variable $x = ${k === 1 ? r`\frac sn` : r`s\,n^{-1/${k}}`}$ et la convergence dominée (car $(1 - u)^n \leq e^{-nu}$) donnent $\int_0^1f_n \sim C\,n^{\alpha - ${lim}}$ avec $C > 0$. La limite est nulle si et seulement si $\alpha < ${lim}$ : le plus grand entier est $${v}$.`
              : r`Le maximum de $${xb}(1 - ${xk})^n$ est atteint pour $${xk} = \frac{${be}}{${be} + ${k === 1 ? '' : k}n}$, donc $\|f_n\|_\infty \sim C\,n^{\alpha - ${lim}}$ avec $C > 0$. La convergence est uniforme si et seulement si $\alpha < ${lim}$ : le plus grand entier est $${v}$.`,
            v, 'Saisir un nombre entier.');
        },
        pointsFixes() {
          const n = R(4, 8), k = R(1, n - 2);
          const D = [1, 0];
          for (let i = 2; i <= n; i++) D.push((i - 1) * (D[i - 1] + D[i - 2]));
          const v = binomial(n, k) * D[n - k];
          return ask(id, t, 'Permutations à nombre de points fixes donné', 'Dénombrer avec une série génératrice',
            r`Combien le groupe symétrique $S_${n}$ contient-il de permutations ayant exactement $${k}$ ${k > 1 ? 'points fixes' : 'point fixe'} ?`,
            `$${v}$`, [`$${binomial(n, k) * factorial(n - k)}$`, `$${binomial(n, k)}$`, `$${D[n - k] === v ? v + n : D[n - k]}$`, `$${v + n}$`, `$${factorial(n - k)}$`],
            r`Choisissez d'abord les points fixes ; que doit faire la permutation sur les autres éléments ?`,
            r`Le nombre $D_m$ de permutations sans point fixe de $m$ éléments vérifie $D_m = m!\sum_{j=0}^m\frac{(-1)^j}{j!}$.`,
            r`On choisit les points fixes ($\binom{${n}}{${k}} = ${binomial(n, k)}$ choix), puis un dérangement des $${n - k}$ autres éléments ($D_${n - k} = ${D[n - k]}$ choix). La réponse est $${v}$. La série génératrice exponentielle de $(D_m)$ est $\frac{e^{-x}}{1 - x}$.`, v);
        }
      };
      const byTier = {
        1: ['rayon', 'sommeQuadratique', 'coefficient'],
        2: ['rayon', 'normeUniforme', 'sommeFactorielles', 'solutionsEntieres'],
        3: ['exposantCritique', 'pointsFixes', 'solutionsEntieres', 'normeUniforme'],
        4: ['equivalentSolutions', 'exposantCritique', 'pointsFixes', 'sommeFactorielles']
      };
      return fam[pick(byTier[t])]();
    }
  };

  // Cumulable : en chargement par chapitre, chaque morceau n'apporte que ses propres chapitres
  const api = { AGREG_DEDICATED: Object.assign({}, window.MathsGenerators.AGREG_DEDICATED, DEDICATED) };
  Object.assign(window.MathsGenerators, api);
})();
