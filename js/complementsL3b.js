/**
 * Exercices générés supplémentaires de L3, analyse, géométrie projective, numérique et probabilités : README, « Aides à l'apprentissage dans l'entraînement ».
 * Chaque méthode ['complement_' + id](palier) renvoie un exercice, ou null si le palier n'est pas prévu ; generateForChapter
 * (js/generatorsCore.js) en tire une grande partie des questions (COMPLEMENT_RATE_SUP). Les autres chapitres de L3 sont dans js/complementsL3.js.
 * Recalcul indépendant de chaque famille : scripts/tests/sup_verify_l3b.js, lancé par test_complements_sup.js.
 * L'aria-label décrit exactement chaque figure : il sert aux lecteurs d'écran et au recalcul.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const r = String.raw;
  const rnd = (a, b, not = []) => G.randInt(a, b, not);
  const pick = (list) => G.randChoice(list);
  const melange = (list) => G.shuffle(list);
  const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;
  const par = (n) => (n < 0 ? `(${n})` : `${n}`);
  /** Terme ajouté dans une somme : « + 3 », « - 5 » */
  const pm = (n) => (n < 0 ? `- ${-n}` : `+ ${n}`);
  /** Somme de termes avec des lettres : lin([2, -1, 0], ['x', 'y', 'z']) donne « 2x - y » */
  const lin = (c, v) => {
    let s = '';
    c.forEach((k, i) => {
      if (!k) return;
      const a = Math.abs(k), t = (a === 1 && v[i] ? '' : a) + v[i];
      s += s ? (k < 0 ? ' - ' : ' + ') + t : (k < 0 ? '-' : '') + t;
    });
    return s || '0';
  };
  const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
  const ff = (n, d = 1) => G.formatFraction(n, d);
  const qa = (n, d = 1) => G.fracAnswer(n, d);
  /** Fraction entre parenthèses si elle est négative, pour un produit */
  const pf = (n, d = 1) => (n * d < 0 ? r`\left(${ff(n, d)}\right)` : ff(n, d));
  /** Puissance sans exposant 1 : « x », « x^{3} » */
  const pw = (x, k) => (k === 1 ? x : `${x}^{${k}}`);
  const dec = (x) => G.formatDecimal(x);
  const dt = (x) => G.formatDecimal(x, { text: true });
  const mille = (n) => G.formatThousands(n);
  const fact = (n) => (n < 2 ? 1 : n * fact(n - 1));
  const binom = (n, k) => { let b = 1; for (let i = 1; i <= k; i++) b = b * (n - k + i) / i; return Math.round(b); };
  /** Réponse attendue d'un n-uplet */
  const rep = (l) => `(${l.join(';')})`;
  const cpl = (l) => `(${l.join(' ; ')})`;
  const exo = (o) => Object.assign({ type: 'exact' }, o);
  /** QCM : la première option est la bonne, generateForChapter les mélange */
  const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
  /** Une des familles prévues au palier demandé, ou null */
  const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
  const propo = (t, v, p) => ({ t, v, p });
  /** Quatre affirmations tirées de deux banques, de une à trois justes */
  const juger = (o) => {
    const k = rnd(1, 3);
    return G._multiQuestion({
      titre: o.titre, competence: o.competence, sujet: o.sujet, indice: o.indice, indice2: o.indice2,
      propositions: melange(o.vrai).slice(0, k).concat(melange(o.faux).slice(0, 4 - k))
    });
  };
  const preuve = (titre, sujet, etapes, retenir, indice) => G._orderQuestion({ titre: 'Ordonner une preuve : ' + titre, sujet, etapes, retenir: retenir[0].toUpperCase() + retenir.slice(1), indice, competence: 'Organiser une démonstration' });
  const REEL = '*Entier, décimal ou fraction irréductible.*';

  // Briques SVG
  const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--fig-bleu, #2563eb)', RED = 'var(--fig-rouge, #dc2626)', GREEN = 'var(--fig-vert, #15803d)';
  const R2 = (v) => Math.round(v * 100) / 100;
  const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R2(w)} ${R2(h)}" width="${R2(w)}" height="${R2(h)}" style="width:100%; max-width:${R2(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
  const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
  const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
  const dot = (x, y, c = INK, k = 4) => `<circle cx="${R2(x)}" cy="${R2(y)}" r="${k}" fill="${c}"/>`;
  const vide = (x, y, c = INK) => `<circle cx="${R2(x)}" cy="${R2(y)}" r="4" fill="var(--bg-card, #ffffff)" stroke="${c}" stroke-width="2"/>`;
  const ligne = (pts, c, d) => `<polyline points="${pts.map((p) => `${R2(p[0])},${R2(p[1])}`).join(' ')}" fill="none" stroke="${c}" stroke-width="2.6"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
  const polygone = (pts, c) => `<polygon points="${pts.map((p) => `${R2(p[0])},${R2(p[1])}`).join(' ')}" fill="${c}" fill-opacity="0.16" stroke="${c}" stroke-width="2"/>`;
  /** Quadrillage, unités u (en x) et v (en y), axes gradués à chaque entier (ordonnées écrites à gauche de x = bord) : renvoie { X, Y, w, h, body } */
  const plan = (xmin, xmax, ymin, ymax, u, v = u, bord = 0) => {
    const gx = 24, gy = 18, X = (x) => gx + (x - xmin) * u, Y = (y) => gy + (ymax - y) * v;
    let body = '';
    for (let x = xmin; x <= xmax; x++) body += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: x ? 0.4 : 1.5 }) + (x ? T(X(x), Y(0) + 14, x, { s: 11, w: 500 }) : '');
    for (let y = ymin; y <= ymax; y++) body += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: y ? 0.4 : 1.5 }) + (y ? T(X(bord) - 5, Y(y) + 4, y, { s: 11, w: 500, a: 'end' }) : '');
    return { X, Y, w: gx * 2 + (xmax - xmin) * u, h: gy * 2 + (ymax - ymin) * v, body };
  };
  const points = (l) => l.map((p) => `(${p.join(', ')})`).join(', ');

  // ===================================================================== L3-SDF : suites et séries de fonctions
  const sdfPosition = () => {
    let a, b, c, d;
    do { a = rnd(-4, 5, [0]); b = rnd(-4, 5, [0]); c = rnd(1, 4); d = rnd(1, 4); } while (a * d === b * c);
    return exo({
      title: 'Limite simple selon la position de x', skill: 'Déterminer une limite simple par cas',
      statement: r`Pour $n \ge 1$ et $x \ge 0$, on pose
$$f_n(x) = \dfrac{${lin([a, b], ['x^n', ''])}}{${lin([c, d], ['x^n', ''])}}.$$

La suite $(f_n)$ converge simplement vers une fonction $f$ sur $[0 ; +\infty[$. **Donner le triplet formé de $f\left(\frac{1}{2}\right)$, $f(1)$ et $f(2)$.**

*Écrire (a ; b ; c), avec des fractions irréductibles.*`,
      answer: rep([qa(b, d), qa(a + b, c + d), qa(a, c)]), placeholder: '(a ; b ; c)',
      hint1: r`Que devient $x^n$ quand $n \to +\infty$, pour $0 \le x < 1$, pour $x = 1$, puis pour $x > 1$ ?`, hint2: r`Pour $x > 1$, divise le numérateur et le dénominateur par $x^n$.`,
      solution: r`On fixe $x$ et on fait tendre $n$ vers $+\infty$.

• En $x = \frac{1}{2}$, et pour tout $x < 1$ : $x^n \to 0$, donc $f(x) = ${ff(b, d)}$.

• En $x = 1$ : $x^n = 1$ pour tout $n$, donc $f(1) = \dfrac{${a} ${pm(b)}}{${c} + ${d}} = ${ff(a + b, c + d)}$.

• En $x = 2$, et pour tout $x > 1$ : on divise par $x^n$, qui tend vers $+\infty$, donc $f(x) = ${ff(a, c)}$.

La limite $f$ est discontinue en $1$, alors que les $f_n$ sont continues : la convergence n'est pas uniforme.`
    });
  };

  const sdfPoint = () => {
    const q = pick([1, 1, 2]), k = rnd(1, 6), a = rnd(1, 5), b = rnd(1, 4), p = rnd(1, 4);
    const xn = r`\frac{${p}}{${pw('n', q)}}`, l = [k * p, a + b * p * p];
    return exo({
      title: 'Tester l\'uniformité sur une suite de points', skill: 'Évaluer l\'écart en des points qui dépendent de n',
      statement: r`Pour $n \ge 1$ et $x \ge 0$, on pose $f_n(x) = \dfrac{${lin([k], [`${pw('n', q)}x`])}}{${a} + ${lin([b], [`${pw('n', 2 * q)}x^2`])}}$. La suite $(f_n)$ converge simplement vers la fonction nulle sur $[0 ; +\infty[$.

On choisit les points $x_n = ${xn}$. **Calculer $\ell = \lim\limits_{n \to +\infty} f_n(x_n)$.**

${REEL}`,
      answer: qa(...l), placeholder: 'Ex. : 3/4',
      hint1: r`Remplace $x$ par $${xn}$ dans l'expression de $f_n(x)$ et simplifie.`, hint2: r`Le nombre obtenu ne dépend plus de $n$. Compare-le à la valeur que donnerait une convergence uniforme.`,
      solution: r`On remplace : $${pw('n', q)}x_n = ${p}$ et $${pw('n', 2 * q)}x_n^2 = ${p * p}$. Donc, pour tout $n$,
$$f_n(x_n) = \dfrac{${k * p}}{${a} + ${b * p * p}} = ${ff(...l)}.$$

Ainsi $\ell = ${ff(...l)}$.

**Conséquence.** $\|f_n\|_\infty \ge f_n(x_n) = ${ff(...l)}$ pour tout $n$ : cette norme ne tend pas vers $0$. La convergence n'est pas uniforme sur $[0 ; +\infty[$, bien que la limite simple soit continue.`
    });
  };

  const sdfDomaine = () => {
    const forme = rnd(1, 3); let u, ans, lat, sol, h2;
    if (forme === 1) {
      const k = rnd(1, 4), c = rnd(-6, 6, [0]), D = rnd(2, 6);
      u = r`\left(\dfrac{${lin([k, c], ['x', ''])}}{${D}}\right)^n`;
      ans = `]${qa(-c - D, k)};${qa(-c + D, k)}[`; lat = r`\left]${ff(-c - D, k)} ; ${ff(-c + D, k)}\right[`;
      h2 = r`Une série géométrique $\sum q^n$ converge si et seulement si $|q| < 1$.`;
      sol = r`À $x$ fixé, c'est une série géométrique de raison $q = \dfrac{${lin([k, c], ['x', ''])}}{${D}}$. Elle converge si et seulement si $|q| < 1$, c'est-à-dire
$$-${D} < ${lin([k, c], ['x', ''])} < ${D}.$$`;
    } else if (forme === 2) {
      const k = rnd(1, 5), c = rnd(-5, 7, [0]);
      u = r`e^{-n(${lin([k, -c], ['x', ''])})}`; ans = `]${qa(c, k)};+∞[`; lat = r`\left]${ff(c, k)} ; +\infty\right[`;
      h2 = r`$e^{-nA} = \left(e^{-A}\right)^n$ : c'est une série géométrique.`;
      sol = r`À $x$ fixé, c'est une série géométrique de raison $q = e^{-(${lin([k, -c], ['x', ''])})} > 0$. Elle converge si et seulement si $q < 1$, c'est-à-dire $${lin([k, -c], ['x', ''])} > 0$.`;
    } else {
      const k = rnd(1, 5), c = rnd(-4, 6, [0]);
      u = r`\dfrac{1}{n^{${lin([k, -c], ['x', ''])}}}`; ans = `]${qa(c + 1, k)};+∞[`; lat = r`\left]${ff(c + 1, k)} ; +\infty\right[`;
      h2 = r`Une série de Riemann $\sum \frac{1}{n^s}$ converge si et seulement si $s > 1$.`;
      sol = r`À $x$ fixé, c'est une série de Riemann d'exposant $s = ${lin([k, -c], ['x', ''])}$. Elle converge si et seulement si $s > 1$, c'est-à-dire $${lin([k], ['x'])} > ${c + 1}$.`;
    }
    return exo({
      title: 'Domaine de convergence simple d\'une série', skill: 'Reconnaître une série numérique de référence à x fixé', answerType: 'intervalle',
      statement: r`Pour $x \in \mathbb{R}$, on considère la série de fonctions $\displaystyle\sum_{n \ge 1} ${u}$.

**Pour quels réels $x$ cette série converge-t-elle ?**

*Écrire un intervalle, par exemple ]-1/2 ; 3[ ou ]2 ; +∞[ (on peut écrire +inf).*`,
      answer: ans, placeholder: ']a ; b[',
      hint1: r`Fixe $x$ : le terme général ne dépend plus que de $n$. Quel type de série numérique reconnais-tu ?`, hint2: h2,
      solution: r`${sol}

La série converge simplement sur $${lat}$, et elle diverge ailleurs.`
    });
  };

  const sdfAlternee = () => {
    const p = rnd(1, 5), q = rnd(0, 9), M = pick([50, 100, 200, 500, 1000]), n = Math.ceil((M - q) / p) - 1, D = lin([p, q, 1], ['n', '', 'x']);
    const reste = (M - p - q) / p;
    return exo({
      title: 'Majorer un reste alterné indépendamment de x', skill: 'Contrôler uniformément le reste d\'une série alternée',
      statement: r`Pour $x \ge 0$, on pose $S(x) = \displaystyle\sum_{n \ge 1} \dfrac{(-1)^n}{${D}}$. On note $R_n(x)$ le reste de rang $n$, c'est-à-dire la somme des termes d'indice $k > n$.

Le critère des séries alternées majore $|R_n(x)|$ par la valeur absolue du premier terme négligé. **Quel est le plus petit entier $n$ pour lequel cette majoration garantit $|R_n(x)| \le \dfrac{1}{${mille(M)}}$ pour tous les $x \ge 0$ à la fois ?**`,
      answer: String(n), placeholder: 'Un entier',
      hint1: r`Écris le premier terme négligé : son indice est $n + 1$. Pour quel $x \ge 0$ est-il le plus grand ?`, hint2: r`Le majorant doit être indépendant de $x$ : il s'obtient en $x = 0$.`,
      solution: r`Pour $x \ge 0$ fixé, $\dfrac{1}{${D}}$ décroît vers $0$. Le critère s'applique :
$$|R_n(x)| \le \dfrac{1}{${lin([p, p + q, 1], ['n', '', 'x'])}} \le \dfrac{1}{${lin([p, p + q], ['n', ''])}}.$$

Le dernier majorant est la valeur en $x = 0$ : il ne dépend pas de $x$. Il tend vers $0$, donc la convergence est uniforme.

On veut $${lin([p, p + q], ['n', ''])} \ge ${mille(M)}$, soit $n \ge ${Number.isInteger(reste) ? mille(reste) : r`\frac{${mille(M - p - q)}}{${p}}`}$. Le plus petit entier est $n = ${mille(n)}$.

**Remarque.** $\|u_n\|_\infty = \dfrac{1}{${lin([p, q], ['n', ''])}}$ est le terme général d'une série divergente : la convergence est uniforme sans être normale.`
    });
  };

  const sdfFigure = () => {
    let f, e, m;
    do {
      f = [rnd(1, 4)]; for (let i = 1; i <= 6; i++) f.push(Math.min(5, Math.max(1, f[i - 1] + rnd(-1, 1))));
      e = f.map(() => rnd(-2, 2)); e[rnd(0, 6)] = pick([-3, 3, 2]); m = Math.max(...e.map(Math.abs));
    } while (e.filter((x) => Math.abs(x) === m).length > 1 || f.some((y, i) => y + e[i] < 0 || y + e[i] > 7));
    const P = plan(0, 6, 0, 7, 40, 30), k = e.findIndex((x) => Math.abs(x) === m);
    const A = f.map((y, x) => [x, y]), B = f.map((y, x) => [x, y + e[x]]), px = (l) => l.map(([x, y]) => [P.X(x), P.Y(y)]);
    const fig = svg(P.w, P.h, `Quadrillage d'unité 1, x va de 0 à 6. La courbe de f, bleue en pointillés, est la ligne brisée qui joint les points ${points(A)}. La courbe de g, rouge, est la ligne brisée qui joint les points ${points(B)}.`,
      P.body + ligne(px(A), BLUE, '7 4') + ligne(px(B), RED) + px(A).map((p) => dot(p[0], p[1], BLUE, 3)).join('') + px(B).map((p) => dot(p[0], p[1], RED, 3)).join(''));
    return exo({
      title: 'Écart uniforme lu sur une figure', skill: 'Lire une norme uniforme sur deux courbes',
      statement: r`Voici les courbes de deux fonctions affines par morceaux sur $[0 ; 6]$ : $f$ (en bleu, pointillés) et $g$ (en rouge). Leurs sommets sont aux points du quadrillage.${fig}**Donner le couple $(x_0 ; \|g - f\|_\infty)$, où $x_0$ est le point où l'écart entre les deux courbes est le plus grand.**`,
      answer: rep([k, m]), placeholder: '(x₀ ; écart)',
      hint1: r`Pour chaque abscisse, mesure l'écart **vertical** entre les deux courbes. Il compte positivement, quelle que soit la courbe du dessus.`, hint2: r`Entre deux abscisses entières, $g - f$ est affine : le plus grand écart est atteint à une abscisse entière.`,
      solution: r`Aux abscisses $0, 1, \dots, 6$, les écarts $|g(x) - f(x)|$ valent $${e.map(Math.abs).join(r`,\; `)}$.

Entre deux entiers consécutifs, $g - f$ est affine, donc $|g - f|$ ne dépasse pas la plus grande des deux valeurs aux bornes. Le maximum est donc $${m}$, atteint en $x_0 = ${k}$.

$\|g - f\|_\infty = ${m}$ : la courbe de $g$ reste dans la bande de demi-largeur $${m}$ autour de celle de $f$, et aucune bande plus étroite ne convient.`
    });
  };

  const sdfInfini = () => {
    const q = rnd(2, 6), a = rnd(1, 7), b = rnd(0, 5), c = rnd(1, 4), t = r`\dfrac{${lin([a, b], ['x', ''])}}{${lin([c], ['x'])} + n}`;
    return exo({
      title: 'Limite d\'une somme de série en l\'infini', skill: 'Échanger une limite et une somme grâce à la convergence normale',
      statement: r`Pour $x \ge 0$, on pose $S(x) = \displaystyle\sum_{n \ge 1} \dfrac{1}{${q}^n} \times ${t}$.

**Justifier que l'on peut échanger limite et somme, puis calculer $\lim\limits_{x \to +\infty} S(x)$.**

${REEL}`,
      answer: qa(a, c * (q - 1)), placeholder: 'Ex. : 3/4',
      hint1: r`Majore $${t}$ par une constante, pour tous $x \ge 0$ et $n \ge 1$ : quel type de convergence obtiens-tu ?`, hint2: r`Le théorème de la double limite demande une convergence uniforme au voisinage de $+\infty$. Ensuite, calcule la limite de chaque terme, puis somme une série géométrique.`,
      solution: r`**Convergence.** Pour $x \ge 0$ et $n \ge 1$, $0 \le ${t} \le K$ avec $K = ${ff(a, c)}${b ? ` + ${b}` : ''}$${b ? ', en majorant séparément les deux termes du numérateur' : ''}. Donc $|u_n(x)| \le \dfrac{K}{${q}^n}$ : la série converge normalement, donc uniformément, sur $[0 ; +\infty[$.

**Limite de chaque terme.** À $n$ fixé, $${t} \to ${ff(a, c)}$ quand $x \to +\infty$.

**Double limite.**
$$\lim_{x \to +\infty} S(x) = ${ff(a, c)}\sum_{n \ge 1} \frac{1}{${q}^n} = ${ff(a, c)} \times ${ff(1, q - 1)} = ${ff(a, c * (q - 1))}.$$`
    });
  };

  const sdfForme = (p, q, s) => r`n^{\alpha}\,${pw('x', p)}\,e^{-${pw('n', q)}${pw('x', s)}}`;
  const sdfSeuil = () => {
    const p = rnd(1, 5), q = rnd(1, 4), s = pick([1, 1, 2]), th = p * q % s ? `${p * q}/${s}` : `${p * q / s}`;
    return exo({
      title: 'Exposant critique pour la convergence uniforme', skill: 'Calculer une norme uniforme par une étude de fonction', answerType: 'intervalle',
      statement: r`Soit $\alpha \in \mathbb{R}$. Pour $n \ge 1$ et $x \ge 0$, on pose $f_n(x) = ${sdfForme(p, q, s)}$. La suite $(f_n)$ converge simplement vers $0$ sur $[0 ; +\infty[$.

**Pour quelles valeurs de $\alpha$ la convergence est-elle uniforme sur $[0 ; +\infty[$ ?**

*Écrire un intervalle, par exemple ]-∞ ; 7/3[ (on peut écrire -inf).*`,
      answer: `]-∞;${qa(p * q, s)}[`, placeholder: ']-∞ ; b[',
      hint1: r`Cherche le maximum de $f_n$ sur $[0 ; +\infty[$ : pour quel $x$ la dérivée s'annule-t-elle ?`, hint2: r`Le maximum est atteint pour $${pw('n', q)}${pw('x', s)} = ${ff(p, s)}$. Exprime $\|f_n\|_\infty$ sous la forme $C\,n^{\beta}$.`,
      solution: r`$f_n$ est positive. Pour $x > 0$, $f_n'(x)$ a le signe de $${p} - ${lin([s], [`${pw('n', q)}${pw('x', s)}`])}$. Le maximum est donc atteint au point $x_n$ tel que $${pw('n', q)}${pw('x_n', s)} = ${ff(p, s)}$.

En ce point, l'exponentielle vaut $e^{-${p % s ? `${p}/${s}` : p / s}}$, qui ne dépend pas de $n$, et $${pw('x_n', p)}$ est égal à une constante fois $n^{-${th}}$. Donc
$$\|f_n\|_\infty = C\,n^{\alpha - ${th}}, \quad C > 0.$$

Cette norme tend vers $0$ si et seulement si $\alpha < ${ff(p * q, s)}$.

La convergence est uniforme pour $\alpha \in \left]-\infty ; ${ff(p * q, s)}\right[$. Pour les autres valeurs, elle est seulement simple.`
    });
  };

  const sdfArgument = () => {
    const U = r`La convergence est uniforme : $\|f_n - f\|_\infty \to 0$.`;
    const D = r`La convergence n'est pas uniforme : les $f_n$ sont continues, mais la limite simple est discontinue.`;
    const P = r`La convergence n'est pas uniforme : la limite simple est continue, mais, pour des points $x_n$ bien choisis, $f_n(x_n) - f(x_n)$ ne tend pas vers $0$.`;
    const N = r`La suite ne converge pas simplement sur tout cet ensemble.`;
    const k = rnd(2, 9), a = ff(k - 1, k), pi = '+\\infty';
    const [f, I, ok, why] = pick([
      [r`${k}x^n`, `[0 ; 1]`, D, r`La limite vaut $0$ sur $[0 ; 1[$ et $${k}$ en $x = 1$ : elle est discontinue. Une limite uniforme de fonctions continues serait continue.`],
      [r`${k}x^n`, `[0 ; 1[`, P, r`La limite est la fonction nulle, continue. Mais, avec $x_n = 1 - \frac{1}{n}$, $f_n(x_n) = ${k}\left(1 - \frac{1}{n}\right)^n \to \frac{${k}}{e} \neq 0$.`],
      [r`x^n`, r`\left[0 ; ${a}\right]`, U, r`La limite est $0$ et $\|f_n\|_\infty = \left(${a}\right)^n \to 0$. Loin de $1$, il n'y a plus de problème.`],
      [r`\dfrac{${k}nx}{1 + nx}`, `[0 ; ${pi}[`, D, r`La limite vaut $0$ en $x = 0$ et $${k}$ pour $x > 0$ : elle est discontinue en $0$, alors que les $f_n$ sont continues.`],
      [r`\dfrac{nx}{1 + nx}`, `[${k} ; ${pi}[`, U, r`Sur cet intervalle, la limite est $1$ et $|f_n(x) - 1| = \frac{1}{1 + nx} \le \frac{1}{1 + ${k}n} \to 0$. Le majorant ne dépend pas de $x$.`],
      [r`${k}nx\,e^{-nx}`, `[0 ; ${pi}[`, P, r`La limite est la fonction nulle, continue. Mais $f_n\left(\frac{1}{n}\right) = \frac{${k}}{e}$ pour tout $n$.`],
      [r`nx\,e^{-nx}`, `[${k} ; ${pi}[`, U, r`$t \mapsto t\,e^{-t}$ décroît sur $[1 ; +\infty[$, donc $0 \le f_n(x) \le ${k}n\,e^{-${k}n}$ pour $x \ge ${k}$ : ce majorant tend vers $0$ et ne dépend pas de $x$.`],
      [r`\dfrac{${k}x}{n}`, r`\mathbb{R}`, P, r`La limite est la fonction nulle, continue. Mais $f_n(n) = ${k}$ pour tout $n$. En fait, $f_n$ n'est même pas bornée.`],
      [r`\dfrac{x^2}{n}`, `[0 ; ${k}]`, U, r`La limite est $0$ et $\|f_n\|_\infty = \frac{${k * k}}{n} \to 0$. L'intervalle est borné : c'est ce qui change tout.`],
      [r`\sin\left(x + \dfrac{${k}}{n}\right)`, r`\mathbb{R}`, U, r`La limite est $\sin x$. D'après l'inégalité des accroissements finis, $|f_n(x) - \sin x| \le \frac{${k}}{n}$ pour tout $x$.`],
      [r`(-1)^n\,\dfrac{x^n}{${k}^n}`, `[0 ; ${k}]`, N, r`En $x = ${k}$, $f_n(x) = (-1)^n$ n'a pas de limite. Il n'y a donc pas convergence simple sur tout le segment.`],
      [r`\dfrac{1}{(1 + ${k}x)^n}`, `[0 ; ${pi}[`, D, r`La limite vaut $1$ en $x = 0$ et $0$ pour $x > 0$ : elle est discontinue, alors que les $f_n$ sont continues.`],
      [r`\dfrac{1}{(1 + ${k}x)^n}`, `[1 ; ${pi}[`, U, r`La limite est $0$ et $0 \le f_n(x) \le \frac{1}{${k + 1}^n}$ pour tout $x \ge 1$ : ce majorant tend vers $0$ et ne dépend pas de $x$.`],
      [r`${k}\sqrt{x^2 + \dfrac{1}{n^2}}`, r`\mathbb{R}`, U, r`La limite est $${k}|x|$ et $0 \le f_n(x) - ${k}|x| \le \frac{${k}}{n}$. La limite n'est pas dérivable en $0$, mais cela n'empêche pas la convergence uniforme.`]
    ]);
    return qcm({
      title: 'Choisir l\'argument qui règle la question', skill: 'Distinguer les raisons d\'une convergence uniforme ou non',
      statement: r`On pose $f_n(x) = ${f}$ pour $x \in ${I}$ et $n \ge 1$.

**Quelle affirmation décrit correctement le comportement de la suite $(f_n)$ sur cet ensemble ?**`,
      options: [ok, ...[U, D, P, N].filter((x) => x !== ok)],
      explanations: ['', ...[
        [U, r`Il faudrait un majorant de $|f_n(x) - f(x)|$ qui ne dépend pas de $x$ et qui tend vers $0$. Existe-t-il sur tout l'ensemble donné ?`],
        [D, r`Calcule la limite simple en chaque point de l'ensemble, et seulement là. Existe-t-elle partout, et a-t-elle vraiment un saut ?`],
        [P, ok === U ? r`Cherche le plus grand écart $|f_n(x) - f(x)|$ sur l'ensemble : s'il tend vers $0$, aucun choix des points $x_n$ ne peut convenir.` : r`Cet argument suppose que la limite simple existe partout et qu'elle est continue. Vérifie-le aux bornes de l'ensemble.`],
        [N, r`Fixe $x$ dans l'ensemble, puis fais tendre $n$ vers $+\infty$. Trouves-tu une valeur de $x$ pour laquelle $f_n(x)$ n'a pas de limite ?`]
      ].filter(([x]) => x !== ok).map(([, m]) => m)],
      hint1: r`Commence par la limite simple, sans oublier les bornes de l'ensemble. Existe-t-elle partout ? Est-elle continue ?`, hint2: r`Si la limite est continue, cherche où l'écart est le plus grand : près d'une borne, ou en un point qui dépend de $n$.`,
      solution: `${ok}\n\n${why}`
    });
  };

  const sdfJuger = () => juger({
    titre: 'Modes de convergence : juger des affirmations', competence: 'Connaître les liens entre les modes de convergence',
    sujet: r`$(f_n)$ et $(u_n)$ sont des suites de fonctions définies sur un intervalle $I$ de $\mathbb{R}$, à valeurs réelles. On note $f$ la limite simple de $(f_n)$ quand elle existe.`,
    indice: r`Pour chaque affirmation, teste deux exemples : $x^n$ sur $[0 ; 1[$ et la bosse qui glisse.`,
    vrai: [
      propo(r`Si $\sum u_n$ converge normalement sur $I$, alors $\sum u_n$ converge uniformément sur $I$.`, 1, r`Le reste vérifie $|R_n(x)| \le \sum_{k > n} \|u_k\|_\infty$ : ce majorant ne dépend pas de $x$ et tend vers $0$.`),
      propo(r`Si $(f_n)$ converge uniformément vers $f$ sur $I$ et si chaque $f_n$ est bornée, alors $f$ est bornée.`, 1, r`Il existe $n$ tel que $\|f_n - f\|_\infty \le 1$, donc $|f| \le |f_n| + 1$ sur $I$.`),
      propo(r`Si $\sum u_n$ converge uniformément sur $I$, alors $\|u_n\|_\infty \to 0$.`, 1, r`$u_n = R_{n-1} - R_n$, donc $\|u_n\|_\infty \le \|R_{n-1}\|_\infty + \|R_n\|_\infty \to 0$.`),
      propo(r`Si les $f_n$ sont continues et si $(f_n)$ converge uniformément sur tout segment de $I$, alors $f$ est continue sur $I$.`, 1, r`La continuité en un point ne dépend que des valeurs près de ce point : un segment de $I$ qui contient tous les points de $I$ voisins de lui suffit.`),
      propo(r`Si les $f_n$ sont croissantes et convergent simplement vers $f$, alors $f$ est croissante.`, 1, r`Pour $x \le y$, l'inégalité $f_n(x) \le f_n(y)$ passe à la limite. La convergence simple suffit pour une inégalité large.`),
      propo(r`Une limite uniforme de fonctions $\mathcal{C}^{\,1}$ peut ne pas être dérivable partout.`, 1, r`$\sqrt{x^2 + \frac{1}{n^2}}$ converge uniformément vers $|x|$, qui n'est pas dérivable en $0$.`)
    ],
    faux: [
      propo(r`Si $\sum u_n$ converge uniformément sur $I$, alors $\sum u_n$ converge normalement sur $I$.`, 0, r`$\sum \frac{(-1)^n}{n + x}$ converge uniformément sur $[0 ; +\infty[$, mais $\|u_n\|_\infty = \frac{1}{n}$.`),
      propo(r`Si les $f_n$ sont continues et convergent simplement vers une fonction continue, alors la convergence est uniforme.`, 0, r`$nx\,e^{-nx}$ sur $[0 ; +\infty[$ tend vers $0$, mais prend la valeur $\frac{1}{e}$ en $\frac{1}{n}$.`),
      propo(r`Si $(f_n)$ converge uniformément sur tout segment de $I$, alors elle converge uniformément sur $I$.`, 0, r`$x^n$ converge uniformément sur chaque $[0 ; a]$ avec $a < 1$, mais pas sur $[0 ; 1[$.`),
      propo(r`Si $I = [0 ; 1]$, si les $f_n$ sont continues et si $\int_0^{\,1} f_n \to \int_0^{\,1} f$, alors $(f_n)$ converge uniformément vers $f$.`, 0, r`Pour $x^n$, l'intégrale $\frac{1}{n+1}$ tend vers $0$, qui est l'intégrale de la limite, mais la convergence n'est pas uniforme.`),
      propo(r`Si $(f_n)$ converge uniformément vers $f$ et si les $f_n$ et $f$ sont $\mathcal{C}^{\,1}$, alors $(f_n')$ converge simplement vers $f'$.`, 0, r`$\frac{\sin(nx)}{n}$ converge uniformément vers $0$ sur $\mathbb{R}$, mais sa dérivée $\cos(nx)$ vaut $1$ en $0$ pour tout $n$.`),
      propo(r`Si $I = [0 ; +\infty[$ et si $|u_n(x)| \le \frac{x}{n^2}$ pour tous $x \in I$ et $n \ge 1$, alors $\sum u_n$ converge normalement sur $I$.`, 0, r`Le majorant dépend de $x$ et n'est pas borné. Pour $u_n(x) = \frac{x}{n^2}$, le sup de $|u_n|$ est infini.`)
    ]
  });

  const sdfErreur = () => {
    const k = rnd(2, 9), b = pick([
      { intro: r`Un étudiant étudie $f_n(x) = \dfrac{nx}{1 + ${k}n^2x^2}$ sur $[0 ; +\infty[$.`, fausse: 3,
        lignes: [r`Pour $x = 0$, $f_n(0) = 0$ pour tout $n$.`, r`Pour $x > 0$ fixé, $0 \le f_n(x) \le \dfrac{1}{${k}nx}$, donc $f_n(x) \to 0$ : la limite simple est la fonction nulle.`, r`Pour tout $x > 0$, $|f_n(x)| \le \dfrac{1}{${k}nx}$ et ce majorant tend vers $0$, donc $\|f_n\|_\infty \to 0$.`, r`La convergence est donc uniforme sur $[0 ; +\infty[$.`],
        pourquoi: r`Le majorant $\frac{1}{${k}nx}$ dépend de $x$ et n'est pas borné près de $0$ : il ne dit rien sur $\|f_n\|_\infty$.`, correction: r`On évalue au point $x_n = \frac{1}{n}$ : $f_n(x_n) = \frac{1}{${k + 1}}$ pour tout $n$. Donc $\|f_n\|_\infty$ ne tend pas vers $0$ et la convergence n'est pas uniforme.` },
      { intro: r`Une étudiante veut dériver $S(x) = \displaystyle\sum_{n \ge 1} \frac{\sin(nx)}{${k}n^2}$ sur $\mathbb{R}$.`, fausse: 3,
        lignes: [r`Les fonctions $u_n(x) = \dfrac{\sin(nx)}{${k}n^2}$ sont de classe $\mathcal{C}^{\,1}$, et $u_n'(x) = \dfrac{\cos(nx)}{${k}n}$.`, r`$|u_n(x)| \le \dfrac{1}{${k}n^2}$, donc $\sum u_n$ converge normalement sur $\mathbb{R}$ et $S$ est continue.`, r`Comme $\sum u_n$ converge normalement, on peut dériver terme à terme.`, r`Donc $S$ est $\mathcal{C}^{\,1}$ et $S'(0) = \displaystyle\sum_{n \ge 1} \frac{1}{${k}n}$.`],
        pourquoi: r`Pour dériver terme à terme, c'est la série des dérivées $\sum u_n'$ qui doit converger uniformément, pas $\sum u_n$.`, correction: r`En $x = 0$, $\sum u_n'(0) = \sum \frac{1}{${k}n}$ diverge : le théorème ne s'applique pas. Les arguments donnés montrent seulement que $S$ est continue.` },
      { intro: r`Un étudiant étudie la série $\displaystyle\sum_{n \ge 0} ${k}x^n(1 - x)$ sur $[0 ; 1]$.`, fausse: 4,
        lignes: [r`Pour $x \in [0 ; 1[$, la somme vaut $${k}(1 - x) \times \dfrac{1}{1 - x} = ${k}$.`, r`En $x = 1$, tous les termes sont nuls : la somme vaut $0$.`, r`La série converge donc simplement sur $[0 ; 1]$, et sa somme $S$ est discontinue en $1$.`, r`Comme chaque terme est continu et comme la série converge en tout point, la convergence est uniforme.`],
        pourquoi: r`Converger en tout point, c'est seulement la convergence simple. La ligne $3$ prouve même le contraire : si la convergence était uniforme, la somme serait continue.`, correction: r`$S$ est discontinue en $1$, alors que les termes sont continus : la convergence n'est pas uniforme sur $[0 ; 1]$. Elle l'est sur tout $[0 ; a]$ avec $a < 1$.` },
      { intro: r`Une étudiante cherche la limite de $\displaystyle\int_0^{\,1} f_n(x)\,dx$, où $f_n(x) = ${k}n^2x\,e^{-nx}$.`, fausse: 2,
        lignes: [r`Pour tout $x \in [0 ; 1]$ fixé, $f_n(x) \to 0$ (par croissances comparées si $x > 0$).`, r`Les $f_n$ sont continues et leur limite simple est continue, donc $\|f_n\|_\infty \to 0$ sur $[0 ; 1]$.`, r`La convergence est uniforme sur le segment $[0 ; 1]$, donc on peut échanger limite et intégrale.`, r`Donc $\displaystyle\int_0^{\,1} f_n(x)\,dx \to 0$.`],
        pourquoi: r`La convergence simple vers une fonction continue n'entraîne pas la convergence uniforme. Ici, $f_n\left(\frac{1}{n}\right) = \frac{${k}n}{e} \to +\infty$.`, correction: r`On calcule directement, avec $u = nx$ : $\int_0^{\,1} f_n(x)\,dx = ${k}\int_0^n u\,e^{-u}\,du \to ${k}$. La limite est $${k}$, et non $0$.` }
    ]);
    return G._errorQuestion(Object.assign({ sujet: 'convergence uniforme et échange de limites', competence: 'Contrôler les hypothèses d\'un échange de limites', indice: 'Pour chaque ligne, demande-toi quel théorème est utilisé et si ses hypothèses sont vérifiées.', indice2: 'Un majorant utile ne dépend pas de $x$, et une dérivation terme à terme porte sur la série des dérivées.' }, b), 'L3-SDF', 3);
  };

  const sdfOrdre = () => pick([
    () => preuve('une limite uniforme de fonctions continues est continue', r`$(f_n)$ converge uniformément vers $f$ sur un intervalle $I$, et chaque $f_n$ est continue en $a \in I$. On veut montrer que $f$ est continue en $a$.`, [
      r`Soit $\varepsilon > 0$. Par convergence uniforme, on choisit un entier $N$ tel que $\|f_N - f\|_\infty \le \varepsilon$.`,
      r`Cette fonction $f_N$, maintenant fixée, est continue en $a$ : il existe $\eta > 0$ tel que $|f_N(x) - f_N(a)| \le \varepsilon$ dès que $|x - a| \le \eta$.`,
      r`Pour un tel $x$, on écrit $|f(x) - f(a)| \le |f(x) - f_N(x)| + |f_N(x) - f_N(a)| + |f_N(a) - f(a)|$.`,
      r`Chacun de ces trois termes est au plus $\varepsilon$, donc $|f(x) - f(a)| \le 3\varepsilon$ : $f$ est continue en $a$.`
    ], r`l'entier $N$ est choisi **avant** $\eta$, et il convient pour tous les $x$ : c'est là que sert l'uniformité.`),
    () => preuve('la convergence normale entraîne la convergence uniforme', r`$\sum u_n$ est une série de fonctions à valeurs réelles qui converge normalement sur $A$. On veut montrer qu'elle converge uniformément sur $A$.`, [
      r`Pour tout $x \in A$, $|u_n(x)| \le \|u_n\|_\infty$, et la série $\sum \|u_n\|_\infty$ converge par hypothèse.`,
      r`Par comparaison, la série numérique $\sum u_n(x)$ converge absolument, donc elle converge, pour chaque $x \in A$.`,
      r`Son reste $R_n(x) = \sum_{k > n} u_k(x)$ a donc un sens, et $|R_n(x)| \le \sum_{k > n} \|u_k\|_\infty$.`,
      r`Le second membre de cette inégalité ne dépend pas de $x$, d'où $\|R_n\|_\infty \le \sum_{k > n} \|u_k\|_\infty$.`,
      r`Ce dernier majorant est le reste d'une série convergente : il tend vers $0$, donc $\|R_n\|_\infty \to 0$.`
    ], r`il faut d'abord la convergence simple, pour que le reste existe. Ensuite, on majore ce reste indépendamment de $x$.`),
    () => preuve('dériver une limite de fonctions', r`Les $f_n$ sont $\mathcal{C}^{\,1}$ sur $[a ; b]$, $f_n(a) \to \ell$, et $(f_n')$ converge uniformément vers $g$ sur $[a ; b]$. On veut montrer que $(f_n)$ converge simplement vers une fonction $\mathcal{C}^{\,1}$ de dérivée $g$.`, [
      r`Comme $f_n$ est $\mathcal{C}^{\,1}$, on a $f_n(x) = f_n(a) + \int_a^x f_n'(t)\,dt$ pour tout $x \in [a ; b]$.`,
      r`Dans cette égalité, l'intégrale tend vers $\int_a^x g(t)\,dt$, car $(f_n')$ converge uniformément vers $g$ sur un segment.`,
      r`Comme de plus $f_n(a) \to \ell$, on en déduit que $f_n(x)$ tend vers $f(x) = \ell + \int_a^x g(t)\,dt$.`,
      r`Dans cette formule pour $f$, la fonction $g$ est continue, comme limite uniforme des fonctions continues $f_n'$.`,
      r`On dérive donc l'intégrale par rapport à sa borne $x$ : $f$ est $\mathcal{C}^{\,1}$ et $f' = g$.`
    ], r`on ne dérive jamais une limite directement : on passe par l'intégrale, qui supporte la convergence uniforme.`, r`Le départ est une formule vraie pour chaque $f_n$, sans aucune limite.`)
  ])();

  const sdfDeuxSeuils = () => {
    const p = rnd(1, 4), q = rnd(1, 4);
    return exo({
      title: 'Deux seuils : norme uniforme et intégrale', skill: 'Comparer convergence uniforme et convergence des intégrales',
      statement: r`Soit $\alpha \in \mathbb{R}$. Pour $n \ge 1$ et $x \ge 0$, on pose $f_n(x) = ${sdfForme(p, q, 1)}$. La limite simple est la fonction nulle.

1. $(f_n)$ converge uniformément vers $0$ sur $[0 ; +\infty[$ si et seulement si $\alpha < A$.
2. $\displaystyle\int_0^{+\infty} f_n(x)\,dx \to 0$ si et seulement si $\alpha < B$.

**Donner le couple $(A ; B)$.**`,
      answer: rep([p * q, q * (p + 1)]), placeholder: '(A ; B)',
      hint1: r`Le changement de variable $u = ${pw('n', q)}x$ sert aux deux questions : il fait sortir toute la dépendance en $n$.`, hint2: r`Avec $u = ${pw('n', q)}x$ : $f_n(x) = n^{\alpha - ${p * q}}\,${pw('u', p)}e^{-u}$ et $dx = \dfrac{du}{${pw('n', q)}}$.`,
      solution: r`On pose $u = ${pw('n', q)}x$. Alors $${pw('x', p)} = \dfrac{${pw('u', p)}}{${pw('n', p * q)}}$ et $f_n(x) = n^{\alpha - ${p * q}}\,${pw('u', p)}e^{-u}$.

**1.** Quand $x$ décrit $[0 ; +\infty[$, $u$ aussi. Donc $\|f_n\|_\infty = n^{\alpha - ${p * q}} \times \sup\limits_{u \ge 0} ${pw('u', p)}e^{-u}$, et ce dernier sup est un nombre fixe, fini et non nul. La norme tend vers $0$ si et seulement si $\alpha < ${p * q}$.

**2.** Comme $dx = \dfrac{du}{${pw('n', q)}}$, on trouve $\displaystyle\int_0^{+\infty} f_n = n^{\alpha - ${p * q} - ${q}} \int_0^{+\infty} ${pw('u', p)}e^{-u}\,du = ${fact(p) === 1 ? '' : `${fact(p)}\\,`}n^{\alpha - ${q * (p + 1)}}$. Elle tend vers $0$ si et seulement si $\alpha < ${q * (p + 1)}$.

$(A ; B) = (${p * q} ; ${q * (p + 1)})$. Pour $${p * q} \le \alpha < ${q * (p + 1)}$, les intégrales tendent vers $0$ **sans** convergence uniforme.`
    });
  };

  const sdfDeriver = () => {
    const k = rnd(2, 7), m = rnd(1, 2), c = rnd(1, 5), n0 = m === 1 ? k : k * (k + 1), den = (k - 1) ** (m + 1);
    return exo({
      title: 'Somme obtenue par dérivation terme à terme', skill: 'Dériver une série de fonctions pour calculer une somme',
      statement: r`Pour $x > 0$, on pose $T(x) = \displaystyle\sum_{n \ge 1} e^{-nx}$.

1. Exprimer $T(x)$ à l'aide de $e^x$, puis justifier que $T$ est $${m === 1 ? r`\mathcal{C}^{\,1}` : r`\mathcal{C}^2`}$ sur $]0 ; +\infty[$ et se dérive terme à terme.
2. En déduire $\displaystyle\sum_{n \ge 1} \dfrac{${lin([c], [pw('n', m)])}}{${k}^n}$.

**Donner la valeur de cette dernière somme.**

${REEL}`,
      answer: qa(c * n0, den), placeholder: 'Ex. : 3/4',
      hint1: r`$e^{-nx} = \left(e^{-x}\right)^n$ : la somme est géométrique. Pour la dérivation, travaille sur $[a ; +\infty[$ avec $a > 0$.`, hint2: r`$T(x) = \dfrac{1}{e^x - 1}$. ${m === 1 ? r`Dérive une fois` : r`Dérive deux fois`}, puis remplace $x$ par $\ln ${k}$.`,
      solution: r`**1.** $T(x) = \dfrac{e^{-x}}{1 - e^{-x}} = \dfrac{1}{e^x - 1}$. Sur $[a ; +\infty[$ avec $a > 0$, ${m === 1 ? r`la dérivée de $e^{-nx}$ est majorée en valeur absolue par $n\,e^{-na}$` : r`les dérivées d'ordre $1$ et $2$ de $e^{-nx}$ sont majorées en valeur absolue par $n^2e^{-na}$`}, terme général d'une série convergente. ${m === 1 ? 'La série des dérivées converge' : 'Les séries dérivées convergent'} normalement sur chaque $[a ; +\infty[$, donc on dérive terme à terme sur $]0 ; +\infty[$.

**2.** ${m === 1 ? r`$-T'(x) = \displaystyle\sum_{n \ge 1} n\,e^{-nx} = \dfrac{e^x}{(e^x - 1)^2}$.` : r`$T''(x) = \displaystyle\sum_{n \ge 1} n^2e^{-nx} = \dfrac{e^x(e^x + 1)}{(e^x - 1)^3}$.`}

Pour $x = \ln ${k}$, $e^{-nx} = \dfrac{1}{${k}^n}$. On obtient $\displaystyle\sum_{n \ge 1} \dfrac{${pw('n', m)}}{${k}^n} = ${m === 1 ? r`\dfrac{${k}}{${k - 1}^2}` : r`\dfrac{${k} \times ${k + 1}}{${k - 1}^3}`} = ${ff(n0, den)}$${c === 1 ? '.' : r`, puis, en multipliant par $${c}$, la valeur $${ff(c * n0, den)}$.`}`
    });
  };

  const sdfInverse = () => {
    const alt = Math.random() < 0.5; let p, q;
    if (alt) { q = rnd(2, 9); do { p = q + rnd(1, q - 1); } while (pgcd(p, q) > 1); } else { q = rnd(1, 7); do { p = q + rnd(1, 9); } while (pgcd(p, q) > 1); }
    const ans = alt ? [p - q, q] : [p - q, p], t = alt ? r`\dfrac{(-1)^n a^{n+1}}{n + 1}` : r`\dfrac{a^{n+1}}{n + 1}`;
    return exo({
      title: 'Retrouver la borne par intégration terme à terme', skill: 'Reconnaître une série intégrée terme à terme',
      statement: r`On cherche le réel $a \in \left]0 ; 1\right[$ tel que
$$\sum_{n \ge 0} ${t} = \ln\left(${ff(p, q)}\right).$$

**Quelle est la valeur de $a$ ?**

*Écrire une fraction irréductible.*`,
      answer: qa(...ans), placeholder: 'Ex. : 3/4',
      hint1: r`Écris $\dfrac{a^{n+1}}{n + 1}$ comme l'intégrale d'une fonction simple sur $[0 ; a]$.`, hint2: r`$\displaystyle\sum_{n \ge 0} ${alt ? '(-1)^n' : ''}t^n = \dfrac{1}{1 ${alt ? '+' : '-'} t}$ converge normalement sur $[0 ; a]$, car $a < 1$.`,
      solution: r`$\dfrac{a^{n+1}}{n + 1} = \displaystyle\int_0^a t^n\,dt$. Sur $[0 ; a]$, $|t^n| \le a^n$ et $\sum a^n$ converge, car $a < 1$ : la série $\sum ${alt ? '(-1)^n' : ''}t^n$ converge normalement et s'intègre terme à terme.

$$\sum_{n \ge 0} ${t} = \int_0^a \frac{dt}{1 ${alt ? '+' : '-'} t} = ${alt ? r`\ln(1 + a)` : r`-\ln(1 - a) = \ln\left(\frac{1}{1 - a}\right)`}.$$

Il reste à résoudre ${alt ? r`$1 + a = ${ff(p, q)}$` : r`$\dfrac{1}{1 - a} = ${ff(p, q)}$, soit $1 - a = ${ff(q, p)}$`} : $a = ${ff(...ans)}$. On a bien $0 < a < 1$.`
    });
  };

  // ===================================================================== L3-SER : séries entières
  /** Nombre complexe à parties entières */
  const cx = (a, b) => (b ? (a ? `${a} ${b < 0 ? '-' : '+'} ` : b < 0 ? '-' : '') + (Math.abs(b) === 1 ? 'i' : `${Math.abs(b)}i`) : `${a}`);
  const module2 = (a, b) => `\\sqrt{${par(a)}^2 + ${par(b)}^2}`;
  const serEncadrer = () => {
    const tri = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10], [4, 3, 5], [12, 5, 13], [8, 15, 17]], signe = () => pick([1, -1]);
    const complexe = () => { const [a, b, m] = pick(tri); return [a * signe(), b * signe(), m]; }, simple = () => { const m = rnd(1, 16) * signe(); return Math.random() < 0.5 ? [m, 0, Math.abs(m)] : [0, m, Math.abs(m)]; };
    let u, v; do { u = Math.random() < 0.6 ? complexe() : simple(); v = Math.random() < 0.6 ? complexe() : simple(); } while (u[2] >= v[2] || (!(u[0] && u[1]) && !(v[0] && v[1])));
    const mod = (w) => (w[0] && w[1] ? r`${module2(w[0], w[1])} = ${w[2]}` : w[2]);
    return exo({
      title: 'Encadrer un rayon de convergence', skill: 'Utiliser les trois zones du plan',
      statement: r`Une série entière $\sum a_n z^n$ converge en $z = ${cx(u[0], u[1])}$ et diverge en $z = ${cx(v[0], v[1])}$.

Soit $R$ son rayon de convergence. **Donner le meilleur encadrement $m \le R \le M$ que l'on peut en déduire.**

*Écrire le couple (m ; M).*`,
      answer: rep([u[2], v[2]]), placeholder: '(m ; M)',
      hint1: r`Place ces deux nombres par rapport au disque de convergence : que dit la convergence en un point ? et la divergence ?`, hint2: r`Seul le module compte. Si $|z| > R$, la série diverge ; si $|z| < R$, elle converge.`,
      solution: r`• $|${cx(u[0], u[1])}| = ${mod(u)}$. Si $R$ était strictement plus petit que $${u[2]}$, la série divergerait en ce point. Donc $R \ge ${u[2]}$.

• $|${cx(v[0], v[1])}| = ${mod(v)}$. Si $R$ était strictement plus grand que $${v[2]}$, la série convergerait en ce point. Donc $R \le ${v[2]}$.

Ainsi $${u[2]} \le R \le ${v[2]}$. On ne peut pas faire mieux : chacun de ces deux points peut être exactement sur le bord du disque, où tout peut arriver.`
    });
  };

  const serDerivee = () => {
    const p = rnd(1, 3), n = p + rnd(1, 5 - p), k = rnd(-3, 3, [0, 1]), c = rnd(1, 4), ex = Math.random() < 0.5, m = n - p, co = c * k ** m;
    const f = ex ? `${lin([c], [pw('x', p)])}\\,e^{${lin([k], ['x'])}}` : r`\dfrac{${lin([c], [pw('x', p)])}}{${lin([1, -k], ['', 'x'])}}`;
    const an = ex ? ff(co, fact(m)) : `${co}`, val = ex ? fact(n) / fact(m) * co : fact(n) * co;
    return exo({
      title: 'Dérivée n-ième en 0 lue sur une série', skill: 'Relier coefficient et dérivée en 0',
      statement: r`Soit $f(x) = ${f}$.

**Sans dériver $f$, calculer $f^{(${n})}(0)$.**`,
      answer: String(val), placeholder: 'Un entier',
      hint1: r`Développe $f$ en série entière à partir d'un développement usuel. Quel est le coefficient de $x^{${n}}$ ?`, hint2: r`$f^{(n)}(0) = n! \times a_n$, où $a_n$ est le coefficient de $x^n$.`,
      solution: r`${ex ? r`$e^{${lin([k], ['x'])}} = \displaystyle\sum_{j \ge 0} \dfrac{${k < 0 ? `(${k})` : k}^j}{j!}x^j$` : r`$\dfrac{1}{${lin([1, -k], ['', 'x'])}} = \displaystyle\sum_{j \ge 0} ${k < 0 ? `(${k})` : k}^jx^j$ pour $|x| < ${ff(1, Math.abs(k))}$`}. On multiplie par $${lin([c], [pw('x', p)])}$ : le terme en $x^{${n}}$ vient de $j = ${m}$.

Son coefficient est $a_{${n}} = ${c === 1 ? '' : `${c} \\times `}${ex ? m === 1 ? par(k) : r`\dfrac{${par(k)}^{${m}}}{${m}!}` : m === 1 ? par(k) : `${par(k)}^{${m}}`} = ${an}$.

Par unicité du développement, $a_{${n}} = \dfrac{f^{(${n})}(0)}{${n}!}$. Donc $f^{(${n})}(0) = ${fact(n)} \times ${co < 0 ? r`\left(${an}\right)` : an} = ${val}$.`
    });
  };

  const serProduit = () => {
    const a = rnd(-4, 4, [0]), b = rnd(-3, 3, [0]), num = a * a + 2 * a * b + 2 * b * b;
    return exo({
      title: 'Produit de Cauchy : coefficient de degré 2', skill: 'Calculer un coefficient d\'un produit de Cauchy',
      statement: r`Au voisinage de $0$, on écrit $\dfrac{e^{${lin([a], ['x'])}}}{${lin([1, -b], ['', 'x'])}} = \displaystyle\sum_{n \ge 0} c_n x^n$.

**Calculer $c_2$.**

${REEL}`,
      answer: qa(num, 2), placeholder: 'Ex. : 5/2',
      hint1: r`Écris les trois premiers termes du développement de $e^{${lin([a], ['x'])}}$ et de $\dfrac{1}{${lin([1, -b], ['', 'x'])}}$.`, hint2: r`$c_2 = a_0b_2 + a_1b_1 + a_2b_0$ : on regroupe tous les produits de degré $2$.`,
      solution: r`$e^{${lin([a], ['x'])}} = 1 ${lin([a], ['x']).startsWith('-') ? '- ' + lin([-a], ['x']) : '+ ' + lin([a], ['x'])} + ${ff(a * a, 2)}x^2 + \dots$

$\dfrac{1}{${lin([1, -b], ['', 'x'])}} = 1 ${b < 0 ? '- ' + lin([-b], ['x']) : '+ ' + lin([b], ['x'])} + ${lin([b * b], ['x^2'])} + \dots$ pour $|x| < ${ff(1, Math.abs(b))}$.

On regroupe les termes de degré $2$ :
$$c_2 = 1 \times ${b * b} + ${par(a)} \times ${par(b)} + ${ff(a * a, 2)} \times 1 = ${ff(num, 2)}.$$`
    });
  };

  const serFactorielles = () => {
    const k = rnd(2, 9), inv = Math.random() < 0.5;
    const [a, L, rap, extra] = pick([
      [r`\dfrac{(n!)^2}{(2n)!}`, [1, 4], r`\dfrac{(n + 1)^2}{(2n + 2)(2n + 1)}`, r`le quotient des termes de plus haut degré est $\dfrac{n^2}{4n^2}$`],
      [r`\dfrac{n!\,(2n)!}{(3n)!}`, [4, 27], r`\dfrac{(n + 1)(2n + 2)(2n + 1)}{(3n + 3)(3n + 2)(3n + 1)}`, r`le quotient des termes de plus haut degré est $\dfrac{4n^3}{27n^3}$`],
      [r`\dfrac{(n!)^3}{(3n)!}`, [1, 27], r`\dfrac{(n + 1)^3}{(3n + 3)(3n + 2)(3n + 1)}`, r`le quotient des termes de plus haut degré est $\dfrac{n^3}{27n^3}$`],
      [r`\dfrac{(4n)!}{((2n)!)^2}`, [16, 1], r`\dfrac{(4n + 4)(4n + 3)(4n + 2)(4n + 1)}{\big((2n + 2)(2n + 1)\big)^2}`, r`le quotient des termes de plus haut degré est $\dfrac{256n^4}{16n^4}$`]
    ]);
    const l = inv ? [L[0], L[1] * k] : [L[0] * k, L[1]], g = pgcd(...l), [p, q] = [l[0] / g, l[1] / g];
    return exo({
      title: 'Rayon d\'une série à factorielles', skill: 'Appliquer la règle de d\'Alembert avec des factorielles',
      statement: r`Déterminer le rayon de convergence de la série entière $\displaystyle\sum_{n \ge 0} ${inv ? r`\dfrac{1}{${k}^n} \times ${a}` : `${k}^n \\times ${a}`}\,z^n$.

${REEL}`,
      answer: qa(q, p), placeholder: 'Ex. : 27/4',
      hint1: r`Les coefficients contiennent des factorielles : quelle règle les simplifie bien ?`, hint2: r`$(2n + 2)! = (2n + 2)(2n + 1)\,(2n)!$. Écris ainsi $\dfrac{a_{n+1}}{a_n}$, puis cherche sa limite.`,
      solution: r`Tous les coefficients sont non nuls. On simplifie les factorielles :
$$\frac{a_{n+1}}{a_n} = ${inv ? r`\frac{1}{${k}}` : k} \times ${rap}.$$

Pour la seconde fraction, ${extra} : elle tend vers $${ff(...L)}$. Donc $\left|\dfrac{a_{n+1}}{a_n}\right| \to \ell = ${ff(p, q)}$.

D'après la règle de d'Alembert, $R = \dfrac{1}{\ell} = ${ff(q, p)}$.`
    });
  };

  const serPoles = () => {
    let c, z, d;
    do {
      c = rnd(-3, 3); z = [[rnd(-4, 4), rnd(1, 4)], Math.random() < 0.5 ? [rnd(-4, 4), rnd(1, 4)] : [rnd(-4, 4), 0]];
      d = z.map(([a, b]) => (a - c) ** 2 + b * b);
    } while (d[0] === d[1] || Math.min(...d) < 1);
    const liste = z.flatMap(([a, b]) => (b ? [[a, b], [a, -b]] : [[a, 0]])), R2min = Math.min(...d), k = d.indexOf(R2min), P = plan(-5, 5, -5, 5, 28);
    const croix = ([a, b]) => L(P.X(a) - 6, P.Y(b) - 6, P.X(a) + 6, P.Y(b) + 6, { c: RED, w: 3 }) + L(P.X(a) - 6, P.Y(b) + 6, P.X(a) + 6, P.Y(b) - 6, { c: RED, w: 3 });
    const fig = svg(P.w, P.h, `Plan complexe, quadrillage d'unité 1, axe réel horizontal. Croix rouges aux points ${points(liste)}. Point bleu, centre du développement, au point (${c}, 0).`, P.body + liste.map(croix).join('') + dot(P.X(c), P.Y(0), BLUE, 5));
    return exo({
      title: 'Rayon lu dans le plan complexe', skill: 'Relier le rayon à la singularité la plus proche',
      statement: r`$f$ est une fraction rationnelle, écrite sous forme irréductible. Les croix rouges marquent tous ses pôles dans le plan complexe. On développe $f$ en série entière autour du point bleu $x_0 = ${c}$ :
$$f(x) = \sum_{n \ge 0} a_n${c ? `(x ${pm(-c)})` : 'x'}^n.$$${fig}**Quel est le carré $R^2$ du rayon de convergence de cette série ?**`,
      answer: String(R2min), placeholder: 'Un entier',
      hint1: r`Imagine un disque centré au point bleu, que l'on agrandit. Qu'est-ce qui l'arrête ?`, hint2: r`$f$ est holomorphe sur le plus grand disque ouvert centré en $x_0$ qui ne contient aucun pôle. Son rayon est la distance de $x_0$ au pôle le plus proche.`,
      solution: r`$f$ est holomorphe partout sauf aux pôles. Son développement en $x_0$ converge donc sur le plus grand disque ouvert sans pôle, et pas au-delà, car $|f|$ tend vers $+\infty$ en un pôle.

Distances au carré entre $x_0 = ${c}$ et les pôles : ${z.map(([a, b], i) => r`$${d[i]}$ pour $${b ? cx(a, b).replace(/(.*)([+-]) (.*)/, (m, x, s, y) => `${x}\\pm ${y}`).replace(/^(\d*i)$/, '\\pm $1') : a}$`).join(', ')}.

La plus petite est $R^2 = ${R2min}$${Number.isInteger(Math.sqrt(R2min)) ? `, soit $R = ${Math.sqrt(R2min)}$` : r`, soit $R = \sqrt{${R2min}}$`}.${z[k][1] ? r` Le pôle responsable n'est pas réel : sur $\mathbb{R}$ seul, on ne le verrait pas.` : ''}`
    });
  };

  const serBord = () => {
    const k = rnd(2, 7), s = pick([1, -1]), den = [[0, ''], [0.5, r`\sqrt{n}`], [1, 'n'], [1.5, r`n\sqrt{n}`], [2, 'n^2'], [3, 'n^3']];
    let l; const conv = ([e, a]) => (s * e > 0 ? a > 1 : a > 0);
    do { l = melange(den.flatMap(([a, t]) => [[1, a, t], [-1, a, t]])).slice(0, 4); } while (!l.some(conv) || l.every(conv));
    const nomA = (a) => (a === 0.5 ? r`\frac{1}{2}` : a === 1.5 ? r`\frac{3}{2}` : a);
    return G._multiQuestion({
      titre: 'Convergence en un point du bord', competence: 'Étudier une série entière sur le bord du disque',
      sujet: r`Ces quatre séries entières ont toutes pour rayon de convergence $${k}$. On se place au point $z = ${s * k}$, sur le bord du disque. Une proposition est juste si la série converge en ce point.`,
      indice: r`Remplace $z$ par $${s * k}$ dans chaque série : que reste-t-il ?`, indice2: r`Si les signes sont constants, c'est une série de Riemann. S'ils alternent, pense au critère des séries alternées, et vérifie que le terme général tend vers $0$.`,
      propositions: l.map((x) => {
        const [e, a, t] = x, alt = s * e < 0, v = conv(x), reste = t ? r`\dfrac{${alt ? '(-1)^n' : '1'}}{${t}}` : alt ? '(-1)^n' : '1';
        return propo(r`$\displaystyle\sum_{n \ge 1} \dfrac{${e < 0 ? '(-1)^n' : ''}z^n}{${t ? t + r`\,` : ''}${k}^n}$`, v, r`En $z = ${s * k}$, le terme général est $${reste}$. ${a === 0 ? 'Il ne tend pas vers $0$ : la série diverge grossièrement.' : alt ? r`Sa valeur absolue décroît vers $0$ : la série alternée converge.` : r`C'est une série de Riemann d'exposant $${nomA(a)}$ : elle ${v ? 'converge' : 'diverge'}.`}`);
      })
    });
  };

  const serEdo = () => {
    let a, b, A, B, pair, c2, v;
    do { a = rnd(-3, 3, [0]); b = rnd(-6, 6, [0]); A = rnd(-3, 4, [0]); B = rnd(-3, 4, [0]); pair = Math.random() < 0.5; c2 = pair ? [b * A, 2] : [(a + b) * B, 6]; v = pair ? [(2 * a + b) * b * A, 24] : [(3 * a + b) * (a + b) * B, 120]; } while (!v[0]);
    const n = pair ? 4 : 5;
    return exo({
      title: 'Équation différentielle d\'ordre 2 : relation de récurrence', skill: 'Résoudre une équation différentielle par série entière',
      statement: r`On cherche la solution sur $\mathbb{R}$ de $y'' = ${lin([a, b], ["xy'", 'y'])}$ telle que $y(0) = ${A}$ et $y'(0) = ${B}$, sous la forme $y(x) = \displaystyle\sum_{n \ge 0} c_n x^n$.

**Calculer $c_{${n}}$.**

${REEL}`,
      answer: qa(...v), placeholder: 'Ex. : -3/8',
      hint1: r`Écris $y'$ et $y''$ comme séries entières, puis identifie le coefficient de $x^n$ dans les deux membres.`, hint2: r`$y'' = \displaystyle\sum_{n \ge 0} (n + 2)(n + 1)c_{n+2}x^n$ et $xy' = \displaystyle\sum_{n \ge 0} n\,c_nx^n$.`,
      solution: r`On identifie les coefficients de $x^n$ : pour tout $n \ge 0$,
$$(n + 2)(n + 1)c_{n+2} = (${lin([a, b], ['n', ''])})\,c_n.$$

Les conditions initiales donnent $c_0 = ${A}$ et $c_1 = ${B}$.

${pair ? r`• $n = 0$ : $2c_2 = ${b} \times ${par(A)}$, donc $c_2 = ${ff(...c2)}$.

• $n = 2$ : $12c_4 = ${2 * a + b} \times ${pf(...c2)}$, donc $c_4 = ${ff(...v)}$.` : r`• $n = 1$ : $6c_3 = ${a + b} \times ${par(B)}$, donc $c_3 = ${ff(...c2)}$.

• $n = 3$ : $20c_5 = ${3 * a + b} \times ${pf(...c2)}$, donc $c_5 = ${ff(...v)}$.`}

La relation relie $c_{n+2}$ à $c_n$ seulement. Le facteur $\dfrac{${lin([a, b], ['n', ''])}}{(n + 2)(n + 1)}$ qui fait passer de l'un à l'autre tend vers $0$, donc le rayon est infini : la série est bien solution sur $\mathbb{R}$.`
    });
  };

  const serAutre = () => {
    const x0 = rnd(-4, 5, [0]), e = rnd(-4, 4, [0]), a = x0 + e, c = rnd(1, 6), h = `x ${pm(-x0)}`;
    if (!a) return serAutre();
    return exo({
      title: 'Développer autour d\'un autre point', skill: 'Changer le centre d\'un développement en série entière',
      statement: r`Soit $f(x) = \dfrac{${c}}{${lin([a, -1], ['', 'x'])}}$. Autour de $x_0 = ${x0}$, on écrit $f(x) = \displaystyle\sum_{n \ge 0} a_n(${h})^n$.

**Donner le couple $(R ; a_2)$, où $R$ est le rayon de convergence de cette série.**

*Écrire les fractions sous forme irréductible.*`,
      answer: rep([Math.abs(e), qa(c, e ** 3)]), placeholder: '(R ; a₂)',
      hint1: r`Pose $h = ${h}$ et écris le dénominateur en fonction de $h$.`, hint2: r`Mets le terme constant en facteur pour faire apparaître $\dfrac{1}{1 - q}$ avec $q$ proportionnel à $h$.`,
      solution: r`On pose $x = ${x0} + h$. Alors $${lin([a, -1], ['', 'x'])} = ${lin([e, -1], ['', 'h'])}$, d'où
$$f(x) = \dfrac{${c}}{${lin([e, -1], ['', 'h'])}} = ${ff(c, e)} \times \dfrac{1}{1 - \frac{h}{${e}}} = \sum_{n \ge 0} \dfrac{${c}}{${par(e)}^{n+1}}\,h^n.$$

Cette série géométrique converge si et seulement si $\left|\dfrac{h}{${e}}\right| < 1$, donc $R = ${Math.abs(e)}$. C'est la distance de $x_0$ au point $${a}$, où $f$ n'est pas définie.

Pour $n = 2$ : $a_2 = \dfrac{${c}}{${par(e)}^3} = ${ff(c, e ** 3)}$.`
    });
  };

  const serCauchyRiemann = () => {
    const p = rnd(-5, 5), q = rnd(-5, 5, p ? [] : [0]), s = rnd(-4, 5, [0]);
    return exo({
      title: 'Conditions de Cauchy-Riemann : partie imaginaire', skill: 'Retrouver une fonction holomorphe à partir de sa partie réelle',
      statement: r`Une fonction $f$, holomorphe sur $\mathbb{C}$, a pour partie réelle $P(x, y) = ${lin([p, -2 * q, -p, s], ['x^2', 'xy', 'y^2', 'x'])}$. Sa partie imaginaire est de la forme
$$Q(x, y) = m\,x^2 + n\,xy - m\,y^2 ${pm(s).replace(/ 1$/, ' ')}y.$$

**Donner le couple $(m ; n)$.**`,
      answer: rep([q, 2 * p]), placeholder: '(m ; n)',
      hint1: r`Écris les deux conditions de Cauchy-Riemann et calcule les dérivées partielles de $P$ et de $Q$.`, hint2: r`$\dfrac{\partial P}{\partial x} = \dfrac{\partial Q}{\partial y}$ et $\dfrac{\partial P}{\partial y} = -\dfrac{\partial Q}{\partial x}$, pour tous $x$ et $y$.`,
      solution: r`$\dfrac{\partial P}{\partial x} = ${lin([2 * p, -2 * q, s], ['x', 'y', ''])}$ et $\dfrac{\partial Q}{\partial y} = nx - 2my ${pm(s)}$. En identifiant : $n = ${2 * p}$ et $m = ${q}$.

La seconde condition le confirme : $\dfrac{\partial P}{\partial y} = ${lin([-2 * q, -2 * p], ['x', 'y'])}$ et $-\dfrac{\partial Q}{\partial x} = -2mx - ny$.

Donc $(m ; n) = (${q} ; ${2 * p})$.

**Contrôle.** $f(z) = (${cx(p, q)})z^2 ${s < 0 ? '- ' + lin([-s], ['z']) : '+ ' + lin([s], ['z'])}$, à une constante imaginaire près.`
    });
  };

  const serJuger = () => juger({
    titre: 'Rayon et bord : juger des affirmations', competence: 'Raisonner sur le disque de convergence',
    sujet: r`$\sum a_n z^n$ et $\sum b_n z^n$ sont deux séries entières, de rayons $R_a$ et $R_b$.`,
    indice: r`Teste chaque affirmation avec $\sum z^n$, $\sum \frac{z^n}{n}$ et une série qui n'a que des termes de degré pair.`,
    vrai: [
      propo(r`$\sum n^2a_n z^n$ a pour rayon $R_a$.`, 1, r`Multiplier les coefficients par un polynôme non nul en $n$ ne change pas le rayon.`),
      propo(r`Si $\sum a_n 2^n$ converge, alors $\sum a_n(-1)^n$ converge absolument.`, 1, r`La convergence en $2$ donne $R_a \ge 2$, et $|-1| = 1 < 2$.`),
      propo(r`Si $|a_n| \le 5$ pour tout $n$, alors $R_a \ge 1$.`, 1, r`La suite $(a_n \times 1^n)$ est bornée, donc $1$ appartient à l'ensemble dont $R_a$ est la borne supérieure.`),
      propo(r`Si $R_a < R_b$, alors $\sum (a_n + b_n)z^n$ a pour rayon $R_a$.`, 1, r`Pour $R_a < |z| < R_b$, une série diverge et l'autre converge : la somme diverge. Le rayon est donc exactement $R_a$.`),
      propo(r`Le développement en $0$ de $\frac{1}{1 + x^2}$ a pour rayon $1$, bien que cette fonction soit $\mathcal{C}^\infty$ sur $\mathbb{R}$.`, 1, r`$\sum (-1)^n x^{2n}$ a pour rayon $1$ : les pôles complexes $\pm i$ sont à la distance $1$ de $0$.`),
      propo(r`Si $a_n = \frac{f^{(n)}(0)}{n!}$ et si $f$ est la somme de $\sum b_n x^n$ sur $]-1 ; 1[$, alors $a_n = b_n$ pour tout $n$.`, 1, r`Une fonction développable en série entière n'a qu'un seul développement : sa série de Taylor.`)
    ],
    faux: [
      propo(r`Si $0 < R_a < +\infty$, alors $\sum a_n z^n$ converge en au moins un point du cercle $|z| = R_a$.`, 0, r`$\sum z^n$ diverge en tout point du cercle $|z| = 1$.`),
      propo(r`Si $\sum a_n 3^n$ converge, alors $\sum a_n(-3)^n$ converge.`, 0, r`Avec $a_n = \frac{(-1)^n}{n\,3^n}$, la série converge en $3$ (série alternée) et diverge en $-3$ (série harmonique).`),
      propo(r`Toute fonction $\mathcal{C}^\infty$ sur $\mathbb{R}$ est développable en série entière en $0$.`, 0, r`$e^{-1/x^2}$, prolongée par $0$ en $0$, a une série de Taylor nulle sans être nulle près de $0$.`),
      propo(r`Si $R_a = 1$ et si $\sum a_n x^n$ a une limite finie quand $x \to 1^-$, alors $\sum a_n$ converge.`, 0, r`$\sum (-1)^n x^n = \frac{1}{1 + x} \to \frac{1}{2}$, mais $\sum (-1)^n$ diverge : la réciproque du théorème radial d'Abel est fausse.`),
      propo(r`$\sum a_n z^{2n}$ a pour rayon $R_a$.`, 0, r`On pose $u = z^2$ : la série converge pour $|z|^2 < R_a$, donc le rayon est $\sqrt{R_a}$.`),
      propo(r`Si $R_a = R_b$, alors $\sum (a_n + b_n)z^n$ a pour rayon $R_a$.`, 0, r`Avec $b_n = -a_n$, la somme est la série nulle, de rayon $+\infty$.`)
    ]
  });

  const serOrdre = () => pick([
    () => preuve('lemme d\'Abel', r`Soit $z_0 \neq 0$ tel que la suite $(a_n z_0^n)$ soit bornée, et $0 \le \rho < |z_0|$. On veut montrer que $\sum a_n z^n$ converge normalement sur le disque fermé de centre $0$ et de rayon $\rho$.`, [
      r`Par hypothèse, il existe $M$ tel que $|a_n|\,|z_0|^n \le M$ pour tout $n$.`,
      r`Avec ce nombre $M$, soit $z$ tel que $|z| \le \rho$. On fait apparaître $z_0$ : $|a_n z^n| = |a_n|\,|z_0|^n \times \left(\dfrac{|z|}{|z_0|}\right)^n \le M\left(\dfrac{|z|}{|z_0|}\right)^n$.`,
      r`Ce majorant est lui-même au plus $M\,q^n$, où $q = \dfrac{\rho}{|z_0|}$ ne dépend pas de $z$.`,
      r`Comme $0 \le q < 1$, la série géométrique $\sum M\,q^n$ converge.`,
      r`Le terme général est majoré, indépendamment de $z$, par celui de cette série convergente : la convergence est normale sur le disque.`
    ], r`une simple borne en un point donne une convergence géométrique dans tout disque strictement plus petit.`),
    () => preuve('principe des zéros isolés en 0', r`Soit $f(x) = \sum a_n x^n$ sur $]-R ; R[$, avec $f(0) = 0$ et des coefficients non tous nuls. On veut montrer que $f$ ne s'annule qu'en $0$ sur un petit intervalle centré en $0$.`, [
      r`Les coefficients ne sont pas tous nuls : soit $p$ le plus petit indice tel que $a_p \neq 0$.`,
      r`Tous les termes d'indice inférieur à $p$ sont nuls, donc on peut factoriser : $f(x) = x^p g(x)$, avec $g(x) = \sum_{n \ge 0} a_{n+p}x^n$.`,
      r`Cette fonction $g$ est la somme d'une série entière de même rayon : elle est continue en $0$, et $g(0) = a_p \neq 0$.`,
      r`Par continuité, il existe donc $\eta > 0$ tel que $g(x) \neq 0$ pour $|x| < \eta$.`,
      r`Pour $0 < |x| < \eta$, on a alors $x^p \neq 0$ et $g(x) \neq 0$, donc $f(x) \neq 0$.`
    ], r`le premier coefficient non nul commande le comportement près de $0$, comme pour un développement limité.`),
    () => preuve('la série dérivée a le même rayon', r`Soit $R > 0$ le rayon de $\sum a_n z^n$. On veut montrer que $\sum n a_n z^{n}$ converge absolument pour tout $z$ tel que $|z| < R$.`, [
      r`Soit $z$ tel que $|z| < R$. On choisit un réel $\rho$ tel que $|z| < \rho < R$.`,
      r`Comme $\rho < R$, la suite $(a_n\rho^n)$ est bornée : il existe $M$ tel que $|a_n|\rho^n \le M$ pour tout $n$.`,
      r`Avec cette borne, $|n a_n z^n| = |a_n|\rho^n \times n\left(\dfrac{|z|}{\rho}\right)^n \le M\,n\,q^n$, où $q = \dfrac{|z|}{\rho}$.`,
      r`Or ce nombre $q$ vérifie $0 \le q < 1$, donc $\sum n\,q^n$ converge, par exemple avec la règle de d'Alembert.`,
      r`Par comparaison avec $\sum M\,n\,q^n$, la série $\sum n a_n z^n$ converge absolument.`
    ], r`le facteur $n$ est absorbé par la petite marge laissée entre $|z|$ et $\rho$.`)
  ])();

  const serPolynome = () => {
    let a, b, c; do { a = rnd(0, 3); b = rnd(-4, 4); c = rnd(-3, 5); } while (!a && !b);
    const k = rnd(2, 5), s = pick([1, 1, -1]), d = k - s;
    // Σ n(n-1)x^n = 2x²/(1-x)³, Σ n x^n = x/(1-x)², Σ x^n = 1/(1-x), avec x = s/k
    const num = 2 * a * k + (a + b) * s * k * d + c * k * d * d, den = d ** 3, x = ff(s, k), P = lin([a, b, c], ['n^2', 'n', '']);
    return exo({
      title: 'Somme à coefficients polynomiaux', skill: 'Décomposer un polynôme pour sommer une série',
      statement: r`Calculer $S = \displaystyle\sum_{n \ge 0} \dfrac{${s < 0 ? '(-1)^n' : ''}${[a, b, c].filter(Boolean).length > 1 || P[0] === '-' ? `(${P})` : P}}{${k}^n}$.

${REEL}`,
      answer: qa(num, den), placeholder: 'Ex. : 27/4',
      hint1: r`C'est la valeur en $x = ${x}$ de $\displaystyle\sum (${P})x^n$. ${a ? 'Écris $n^2 = n(n - 1) + n$ : quelles dérivées reconnais-tu ?' : 'Quelle dérivée reconnais-tu ?'}`, hint2: r`Pour $|x| < 1$ : $\sum nx^n = \dfrac{x}{(1 - x)^2}$${a ? r` et $\sum n(n - 1)x^n = \dfrac{2x^2}{(1 - x)^3}$` : ''}.`,
      solution: r`Le rayon est $1$ et $|x| < 1$ pour $x = ${x}$ : tout converge, et on dérive terme à terme $\sum x^n = \dfrac{1}{1 - x}$.

${a ? r`On écrit $${P} = ${lin([a, a + b, c], ['n(n - 1)', 'n', ''])}$. Pour $x = ${x}$ :

• $\displaystyle\sum n(n - 1)x^n = \dfrac{2x^2}{(1 - x)^3} = ${ff(2 * k, d ** 3)}$ ;

` : r`Pour $x = ${x}$ :

`}• $\displaystyle\sum nx^n = \dfrac{x}{(1 - x)^2} = ${ff(s * k, d * d)}$ ;

• $\displaystyle\sum x^n = \dfrac{1}{1 - x} = ${ff(k, d)}$.

On additionne avec les coefficients ${a ? `$${a}$, ` : ''}$${a + b}$ et $${c}$ : $S = ${ff(num, den)}$.`
    });
  };

  const serRecurrence = () => {
    let r1, r2, u0, u1, k; do { r1 = rnd(-3, 4, [0]); r2 = rnd(-3, 4, [0]); u0 = rnd(0, 4); u1 = rnd(-3, 5); k = Math.max(Math.abs(r1), Math.abs(r2)) + rnd(1, 3); } while (r1 === r2 || r1 === -r2 || u1 === r1 * u0 || u1 === r2 * u0);
    const a = r1 + r2, b = -r1 * r2, N = k * (u0 * k + u1 - a * u0), D = k * k - a * k - b, R = Math.max(Math.abs(r1), Math.abs(r2));
    return exo({
      title: 'Série génératrice d\'une suite récurrente', skill: 'Traduire une récurrence par une équation sur la somme',
      statement: r`Soit $(u_n)$ la suite telle que $u_0 = ${u0}$, $u_1 = ${u1}$ et $u_{n+2} = ${lin([a, b], ['u_{n+1}', 'u_n'])}$ pour tout $n \ge 0$. On pose $f(x) = \displaystyle\sum_{n \ge 0} u_n x^n$, dont on admet que le rayon est $${ff(1, R)}$.

**Calculer $\displaystyle\sum_{n \ge 0} \dfrac{u_n}{${k}^n}$.**

${REEL}`,
      answer: qa(N, D), placeholder: 'Ex. : 9/2',
      hint1: r`Multiplie la relation de récurrence par $x^{n+2}$, puis additionne pour tous les $n \ge 0$.`, hint2: r`$\displaystyle\sum_{n \ge 0} u_{n+2}x^{n+2} = f(x) - u_0 - x\,u_1$ et $\displaystyle\sum_{n \ge 0} u_{n+1}x^{n+2} = x\,(f(x) - u_0)$.`,
      solution: r`On multiplie la relation par $x^{n+2}$ et on additionne :
$$f(x) - u_0 - x\,u_1 = ${lin([a, b], ['x\\,(f(x) - u_0)', 'x^2f(x)'])}.$$

On isole $f(x)$ : $\left(${lin([1, -a, -b], ['', 'x', 'x^2'])}\right)f(x) = ${lin([u0, u1 - a * u0], ['', 'x'])}$, donc
$$f(x) = \dfrac{${lin([u0, u1 - a * u0], ['', 'x'])}}{${lin([1, -a, -b], ['', 'x', 'x^2'])}}.$$

Le point $x = \dfrac{1}{${k}}$ est dans le disque de convergence, car $${ff(1, k)} < ${ff(1, R)}$. On remplace :
$$f\left(\tfrac{1}{${k}}\right) = ${ff(N, D)}.$$`
    });
  };

  const serAbel = () => {
    let p, q; do { p = rnd(0, 3); q = rnd(-3, 6); } while ((!p && !q) || 2 * q === 3 * p || q === 2 * p || q === p);
    const A = q - p, B = 2 * p - q;
    return exo({
      title: 'Somme alternée avec le théorème radial d\'Abel', skill: 'Atteindre le bord du disque de convergence',
      statement: r`On pose $S = \displaystyle\sum_{n \ge 0} (-1)^n\,\dfrac{${lin([p, q], ['n', ''])}}{(n + 1)(n + 2)}$.

On peut écrire $S = a\ln 2 + b$ avec $a$ et $b$ entiers. **Donner le couple $(a ; b)$.**`,
      answer: rep([A - B, B]), placeholder: '(a ; b)',
      hint1: r`Décompose la fraction en éléments simples, puis reconnais des séries liées à $\ln(1 + x)$ prises en $x = 1$.`, hint2: r`$\displaystyle\sum_{n \ge 0} \dfrac{(-1)^n}{n + 1} = \ln 2$ : le théorème radial d'Abel s'applique, car la série converge.`,
      solution: r`**Décomposition.** $\dfrac{${lin([p, q], ['n', ''])}}{(n + 1)(n + 2)} = \dfrac{${A}}{n + 1} ${B < 0 ? '-' : '+'} \dfrac{${Math.abs(B)}}{n + 2}$.

**Au bord.** Pour $x \in \left[0 ; 1\right[$, $\ln(1 + x) = \displaystyle\sum_{n \ge 0} \dfrac{(-1)^n x^{n+1}}{n + 1}$. En $x = 1$, la série converge (série alternée). Le théorème radial d'Abel donne donc $\displaystyle\sum_{n \ge 0} \dfrac{(-1)^n}{n + 1} = \ln 2$.

En décalant l'indice, $\displaystyle\sum_{n \ge 0} \dfrac{(-1)^n}{n + 2} = 1 - \ln 2$.

**Conclusion.** Les deux séries convergent, donc on peut additionner : $S = ${lin([A], [r`\ln 2`])} ${B < 0 ? '-' : '+'} ${Math.abs(B) === 1 ? '' : Math.abs(B)}(1 - \ln 2) = ${lin([A - B, B], [r`\ln 2`, ''])}$.

Donc $(a ; b) = (${A - B} ; ${B})$.`
    });
  };

  // ===================================================================== L3-FOU : séries de Fourier
  const FOU_CONV = r`Notations : $f$ est $2\pi$-périodique, $a_0$ est sa valeur moyenne, et sa série de Fourier s'écrit $a_0 + \displaystyle\sum_{n \ge 1} \big(a_n\cos(nt) + b_n\sin(nt)\big)$.`;
  /** « 3 cos(2t) » dans une somme */
  const onde = (f, n) => `\\${f}(${n === 1 ? '' : n}t)`;
  const fouComplexes = () => {
    const n = rnd(1, 6), p = rnd(-5, 5, [0]), q = rnd(-5, 5, [0]);
    if (Math.random() < 0.5) return exo({
      title: 'Passer des coefficients complexes aux coefficients réels', skill: 'Relier les écritures réelle et complexe',
      statement: r`$f$ est à valeurs réelles, $2\pi$-périodique, et son coefficient de Fourier complexe d'indice $${n}$ vaut $c_{${n}}(f) = ${cx(p, q)}$.

**Donner le couple $(a_{${n}} ; b_{${n}})$ de ses coefficients de Fourier réels.**`,
      answer: rep([2 * p, -2 * q]), placeholder: '(a ; b)',
      hint1: r`Dans $S_N(f)$, regroupe les termes d'indices $${n}$ et $${-n}$. Que vaut $c_{${-n}}$ quand $f$ est réelle ?`, hint2: r`Pour $n \ge 1$, $c_n = \dfrac{a_n - ib_n}{2}$ et $c_{-n} = \overline{c_n}$.`,
      solution: r`On a $c_{${n}} = \dfrac{a_{${n}} - ib_{${n}}}{2}$, donc $a_{${n}} - ib_{${n}} = 2c_{${n}} = ${cx(2 * p, 2 * q)}$.

En identifiant les parties réelle et imaginaire : $a_{${n}} = ${2 * p}$ et $-b_{${n}} = ${2 * q}$, soit $b_{${n}} = ${-2 * q}$.

**Contrôle.** $c_{${n}} + c_{${-n}} = ${2 * p}$, qui est bien $a_{${n}}$. Attention au signe de $b_{${n}}$ : c'est le piège classique.`
    });
    const a = 2 * p, b = 2 * q, m = rnd(1, 7, [n]), k = rnd(-4, 5), l = rnd(-6, 6, [0]);
    return exo({
      title: 'Passer des coefficients réels aux coefficients complexes', skill: 'Relier les écritures réelle et complexe',
      statement: r`On pose $f(t) = ${lin([k, a, b, l], ['', onde('cos', n), onde('sin', n), onde('cos', m)])}$.

Le coefficient de Fourier complexe $c_{${n}}(f)$ s'écrit $x + iy$ avec $x$ et $y$ réels. **Donner le couple $(x ; y)$.**`,
      answer: rep([p, -q]), placeholder: '(x ; y)',
      hint1: r`Seuls les termes de fréquence $${n}$ comptent. Écris leur cosinus et leur sinus avec des exponentielles.`, hint2: r`$\cos\theta = \dfrac{e^{i\theta} + e^{-i\theta}}{2}$ et $\sin\theta = \dfrac{e^{i\theta} - e^{-i\theta}}{2i}$, d'où $c_n = \dfrac{a_n - ib_n}{2}$.`,
      solution: r`$f$ est un polynôme trigonométrique : ses coefficients se lisent directement. Ici $a_{${n}} = ${a}$ et $b_{${n}} = ${b}$.

$$c_{${n}}(f) = \dfrac{a_{${n}} - ib_{${n}}}{2} = \dfrac{${cx(a, -b)}}{2} = ${cx(p, -q)}.$$

Donc $(x ; y) = (${p} ; ${-q})$. Et $c_{${-n}}(f)$ est le conjugué, car $f$ est réelle.`
    });
  };

  /** Signal périodique affine sur chaque [i ; i+1[ : pieces = [[valeur en i, limite à gauche en i+1], …] sur une période */
  const signal = (pieces, xmin, xmax, ymax, nom) => {
    const p = pieces.length, P = plan(xmin, xmax, 0, ymax, 38, 30, xmin); let b = P.body;
    const de = (x) => pieces[((x % p) + p) % p];
    for (let x = xmin; x < xmax; x++) b += L(P.X(x), P.Y(de(x)[0]), P.X(x + 1), P.Y(de(x)[1]), { c: BLUE, w: 2.8 });
    for (let x = xmin; x <= xmax; x++) { const g = de(x - 1)[1], d = de(x)[0]; if (x > xmin && g !== d) b += vide(P.X(x), P.Y(g), BLUE); if (x < xmax) b += dot(P.X(x), P.Y(d), BLUE, 3.5); }
    return svg(P.w, P.h, `Courbe de ${nom}, périodique de période ${p}, tracée pour x de ${xmin} à ${xmax}. Sur une période : ${pieces.map((c, i) => `segment du point (${i}, ${c[0]}) inclus au point (${i + 1}, ${c[1]}) exclu`).join(', ')}.`, b);
  };
  const fouMoyenne = () => {
    const p = rnd(3, 4); let c; do { c = Array.from({ length: p }, () => { const a = rnd(0, 5); return Math.random() < 0.5 ? [a, a] : [a, rnd(0, 5)]; }); } while (c.some(([a, b]) => a + b === 0) || c.every(([a, b]) => a === c[0][0] && b === a));
    const s2 = c.reduce((s, [a, b]) => s + a + b, 0);
    return exo({
      title: 'Coefficient constant lu sur un graphique', skill: 'Lire une valeur moyenne sur une période',
      statement: r`Voici la courbe d'une fonction $f$ périodique de période $T = ${p}$.${signal(c, 0, 2 * p, 5, 'f')}**Quel est le coefficient constant $a_0$ de sa série de Fourier, c'est-à-dire sa valeur moyenne ?**

${REEL}`,
      answer: qa(s2, 2 * p), placeholder: 'Ex. : 7/3',
      hint1: r`Calcule l'aire sous la courbe sur **une seule** période. Quelle est sa longueur ?`, hint2: r`$a_0 = \dfrac{1}{T}\displaystyle\int_0^T f(t)\,dt$. Sur chaque intervalle de longueur $1$, l'aire est celle d'un rectangle ou d'un trapèze.`,
      solution: r`On découpe la période $[0 ; ${p}]$ en intervalles de longueur $1$. L'aire de chaque trapèze est la demi-somme des hauteurs aux deux bouts :
$$\int_0^{${p}} f(t)\,dt = ${c.map(([a, b]) => ff(a + b, 2)).join(' + ')} = ${ff(s2, 2)}.$$

On divise par la période : $a_0 = \dfrac{1}{${p}} \times ${ff(s2, 2)} = ${ff(s2, 2 * p)}$.

Les valeurs aux points de discontinuité ne changent pas l'intégrale.`
    });
  };

  const fouParite = () => {
    const sin = Math.random() < 0.5, k = rnd(2, 5);
    const PAIRES = ['t^2', '|t|', `t^4 - ${k}t^2`, r`t\sin(t)`, r`\cos(t^3)`, `e^{${k}t} + e^{-${k}t}`, `|t| + ${k}`, r`t\sin(${k}t)`, r`|\sin(t)|`];
    const IMPAIRES = ['t', 't^3', 't|t|', r`t\cos(t)`, `e^{${k}t} - e^{-${k}t}`, `${k}t - t^3`, r`\sin(t^3)`, r`|t|\sin(${k}t)`];
    const AUCUNE = [`t^2 + ${k}t`, 'e^{t}', 't + |t|', `t^3 + ${k}`, `(t - ${k})^2`, r`t^2\sin(t) + t^2`];
    const bon = melange(sin ? PAIRES : IMPAIRES), faux = melange((sin ? IMPAIRES : PAIRES).slice(0, 5).concat(AUCUNE)), v = rnd(1, 3), nom = sin ? 'b_n' : 'a_n';
    const why = (e) => (PAIRES.includes(e) ? r`Fonction paire : tous les $b_n$ sont nuls${sin ? '' : r`, mais pas tous les $a_n$, sinon elle serait nulle`}.` : IMPAIRES.includes(e) ? r`Fonction impaire (sauf peut-être en $\pi$, ce qui ne change aucune intégrale) : tous les $a_n$ sont nuls${sin ? r`, mais pas tous les $b_n$` : ''}.` : r`Ni paire ni impaire, et continue sur $\left]-\pi ; \pi\right[$ : il y a des coefficients non nuls des deux types.`);
    return G._multiQuestion({
      titre: 'Coefficients nuls par parité', competence: 'Prévoir les coefficients nuls',
      sujet: r`Chaque formule définit une fonction $f$ sur $]-\pi ; \pi]$, prolongée par $2\pi$-périodicité. Une proposition est juste si **tous** les coefficients $${nom}$ de $f$ sont nuls${sin ? '' : r`, y compris $a_0$`}.`,
      indice: r`Compare $f(-t)$ et $f(t)$. Les cosinus sont pairs, les sinus sont impairs.`, indice2: r`Fonction paire : tous les $b_n$ sont nuls. Fonction impaire : tous les $a_n$ sont nuls, $a_0$ compris.`,
      propositions: bon.slice(0, v).map((e) => propo(`$f(t) = ${e}$`, 1, why(e))).concat(faux.slice(0, 4 - v).map((e) => propo(`$f(t) = ${e}$`, 0, why(e))))
    });
  };

  const fouSomme = () => {
    let c, sauts; const p = 4, de = (x) => c[((x % p) + p) % p], S = (x) => [de(x - 1)[1], de(x)[0]];
    do { c = Array.from({ length: p }, () => { const a = rnd(0, 5); return Math.random() < 0.4 ? [a, a] : [a, rnd(0, 5)]; }); sauts = [-3, -2, -1, 0, 1, 2, 3].filter((x) => S(x)[0] !== S(x)[1]); } while (sauts.length < 2);
    const u = pick(sauts), v = pick([5, 6, 7, 8, 9, 10, 11].filter((x) => (x - u) % p)), k = Math.round(v / p), v0 = v - 4 * k, A = S(u), B = S(v);
    return exo({
      title: 'Somme d\'une série de Fourier lue sur un graphique', skill: 'Appliquer le théorème de Dirichlet à une discontinuité',
      statement: r`$f$ est périodique de période $4$ et affine sur chaque intervalle $[i ; i + 1[$, avec $i$ entier. On note $S(t)$ la somme de sa série de Fourier au point $t$.${signal(c, -4, 4, 5, 'f')}**Donner le couple $(S(${u}) ; S(${v}))$.**

*Écrire les nombres non entiers en fraction.*`,
      answer: rep([qa(A[0] + A[1], 2), qa(B[0] + B[1], 2)]), placeholder: '(3 ; 5/2)',
      hint1: r`Au point $t$, la série ne voit pas la valeur $f(t)$ : elle voit les limites à gauche et à droite.`, hint2: r`$S(t) = \dfrac{f(t^-) + f(t^+)}{2}$. Pour $t = ${v}$, ramène-toi au graphique avec la période $4$.`,
      solution: r`$f$ est $\mathcal{C}^{\,1}$ par morceaux : le théorème de Dirichlet donne $S(t) = \dfrac{f(t^-) + f(t^+)}{2}$ pour tout $t$.

• En $${u}$ : la limite à gauche est $${A[0]}$ (cercle vide), la limite à droite est $${A[1]}$. Donc $S(${u}) = ${ff(A[0] + A[1], 2)}$, alors que $f(${u}) = ${A[1]}$.

• En $${v} = ${v0} + ${4 * k}$ : par périodicité, $S(${v}) = S(${v0})$. Les limites en $${v0}$ sont $${B[0]}$ et $${B[1]}$, donc $S(${v}) = ${ff(B[0] + B[1], 2)}$.${B[0] === B[1] ? ' La fonction est continue en ce point : la somme est sa valeur.' : ''}`
    });
  };

  const fouCreneau = () => {
    let A, B; do { A = rnd(-4, 6); B = rnd(-4, 6); } while (A === B);
    const n = pick([1, 3, 5, 7]), s = Math.random() < 0.5, e = s || n % 4 === 1 ? 1 : -1, num = 2 * (A - B) * e;
    return exo({
      title: 'Un coefficient d\'une fonction en escalier', skill: 'Calculer un coefficient de Fourier par intégration',
      statement: r`$f$ est $2\pi$-périodique. Elle vaut $${A}$ sur $${s ? r`\left]0 ; \pi\right[` : r`\left]-\frac{\pi}{2} ; \frac{\pi}{2}\right[`}$ et $${B}$ sur $${s ? r`\left]-\pi ; 0\right[` : r`\left]\frac{\pi}{2} ; \frac{3\pi}{2}\right[`}$.

Le coefficient $${s ? 'b' : 'a'}_{${n}}$ de sa série de Fourier s'écrit $\dfrac{q}{\pi}$ avec $q$ rationnel. **Donner $q$.**

${REEL}`,
      answer: qa(num, n), placeholder: 'Ex. : 10/3',
      hint1: s ? r`Écris $b_{${n}}$ comme une intégrale sur $\left[-\pi ; \pi\right]$ et coupe-la en $0$.` : r`Écris $a_{${n}}$ comme une intégrale sur $\left[-\frac{\pi}{2} ; \frac{3\pi}{2}\right]$ et coupe-la en $\frac{\pi}{2}$.`,
      hint2: r`${s ? r`$b_n = \dfrac{1}{\pi}\displaystyle\int f(t)\sin(nt)\,dt$ et une primitive de $\sin(nt)$ est $-\dfrac{\cos(nt)}{n}$.` : r`$a_n = \dfrac{1}{\pi}\displaystyle\int f(t)\cos(nt)\,dt$ et une primitive de $\cos(nt)$ est $\dfrac{\sin(nt)}{n}$.`} Retirer une constante à $f$ ne change pas ce coefficient.`,
      solution: r`Retirer la constante $${B}$ ne change pas les coefficients d'indice $n \ge 1$. Il reste une fonction qui vaut $${A - B}$ sur $${s ? r`\left]0 ; \pi\right[` : r`\left]-\frac{\pi}{2} ; \frac{\pi}{2}\right[`}$ et $0$ ailleurs :
${s ? r`$$b_{${n}} = \dfrac{${A - B}}{\pi}\int_0^\pi \sin(${n === 1 ? '' : n}t)\,dt = \dfrac{${A - B}}{\pi} \times \dfrac{1 - \cos(${n === 1 ? '' : n}\pi)}{${n}} = \dfrac{${A - B}}{\pi} \times \dfrac{2}{${n}}.$$` : r`$$a_{${n}} = \dfrac{${A - B}}{\pi}\int_{-\pi/2}^{\pi/2} \cos(${n === 1 ? '' : n}t)\,dt = \dfrac{${A - B}}{\pi} \times \dfrac{2\sin\left(${n === 1 ? '' : n}\frac{\pi}{2}\right)}{${n}}, \quad \text{avec } \sin\left(${n === 1 ? '' : n}\tfrac{\pi}{2}\right) = ${e}.$$`}

Donc $q = ${ff(num, n)}$.`
    });
  };

  const fouDistance = () => {
    const N = rnd(1, 3), fr = melange([1, 2, 3, 4, 5, 6]).slice(0, 4).sort((a, b) => a - b);
    if (fr.filter((n) => n > N).length < 2 || fr[0] > N) return fouDistance();
    const c = fr.map(() => rnd(-5, 5, [0])), f = fr.map(() => pick(['cos', 'sin'])), gros = fr.map((n, i) => [n, i]).filter(([n]) => n > N).map(([, i]) => i), s = gros.reduce((a, i) => a + c[i] ** 2, 0);
    return exo({
      title: 'Distance à un espace de polynômes trigonométriques', skill: 'Voir une somme partielle comme une projection',
      statement: r`On munit l'espace des fonctions continues $2\pi$-périodiques de la norme $\|g\|_2 = \sqrt{\dfrac{1}{2\pi}\displaystyle\int_0^{2\pi} |g(t)|^2\,dt}$. Soit
$$f(t) = ${lin([rnd(-4, 4, [0]), ...c], ['', ...fr.map((n, i) => onde(f[i], n))])}.$$

$P$ décrit l'ensemble des polynômes trigonométriques de degré au plus $${N}$. **Quelle est la valeur minimale de $\|f - P\|_2^2$ ?**

${REEL}`,
      answer: qa(s, 2), placeholder: 'Ex. : 13/2',
      hint1: r`Quel polynôme $P$ de degré au plus $${N}$ est le plus proche de $f$ ? Pense à une projection orthogonale.`, hint2: r`Le meilleur $P$ est $S_{${N}}(f)$. Ensuite, $\|\cos(nt)\|_2^2 = \|\sin(nt)\|_2^2 = \dfrac{1}{2}$ pour $n \ge 1$, et ces fonctions sont orthogonales.`,
      solution: r`$S_{${N}}(f)$ est la projection orthogonale de $f$ sur l'espace des polynômes trigonométriques de degré au plus $${N}$ : c'est le meilleur choix. Il reste les termes de fréquence supérieure à $${N}$ :
$$f - S_{${N}}(f) = ${lin(gros.map((i) => c[i]), gros.map((i) => onde(f[i], fr[i])))}.$$

Les fonctions $\cos(nt)$ et $\sin(nt)$ sont deux à deux orthogonales, de norme au carré $\dfrac{1}{2}$. D'après le théorème de Pythagore :
$$\|f - S_{${N}}(f)\|_2^2 = \dfrac{${gros.map((i) => `${par(c[i])}^2`).join(' + ')}}{2} = ${ff(s, 2)}.$$`
    });
  };

  const fouChoisir = () => {
    const D = r`Le théorème de Dirichlet, appliqué en un point bien choisi`, Pa = r`L'égalité de Parseval`, RL = r`Le lemme de Riemann-Lebesgue`, U = r`L'injectivité : une fonction continue est déterminée par ses coefficients de Fourier`;
    const [f, but, bon, why] = pick([
      [r`$f(t) = t^2$ sur $[-\pi ; \pi]$, avec $a_n = \dfrac{4(-1)^n}{n^2}$`, r`calculer $\displaystyle\sum_{n \ge 1} \dfrac{1}{n^4}$`, Pa, r`Les carrés des coefficients font apparaître $\frac{1}{n^4}$ : c'est l'égalité de Parseval. En un point, on n'obtiendrait que des sommes en $\frac{1}{n^2}$.`],
      [r`$f(t) = t^2$ sur $[-\pi ; \pi]$, avec $a_n = \dfrac{4(-1)^n}{n^2}$`, r`calculer $\displaystyle\sum_{n \ge 1} \dfrac{(-1)^n}{n^2}$`, D, r`En $t = 0$, tous les cosinus valent $1$ : la série donne directement $\sum \frac{(-1)^n}{n^2}$. Les carrés de Parseval effaceraient les signes.`],
      [r`$f(t) = t^2$ sur $[-\pi ; \pi]$, avec $a_n = \dfrac{4(-1)^n}{n^2}$`, r`calculer $\displaystyle\sum_{n \ge 1} \dfrac{1}{n^2}$`, D, r`En $t = \pi$, $\cos(n\pi) = (-1)^n$ compense le signe de $a_n$. L'égalité de Parseval donnerait des $\frac{1}{n^4}$.`],
      [r`$f(t) = t$ sur $]-\pi ; \pi[$, avec $b_n = \dfrac{2(-1)^{n+1}}{n}$`, r`calculer $\displaystyle\sum_{n \ge 1} \dfrac{1}{n^2}$`, Pa, r`Les coefficients sont en $\frac{1}{n}$ : leurs carrés sont en $\frac{1}{n^2}$, c'est l'égalité de Parseval.`],
      [r`$f(t) = t$ sur $]-\pi ; \pi[$, avec $b_n = \dfrac{2(-1)^{n+1}}{n}$`, r`calculer $\displaystyle\sum_{p \ge 0} \dfrac{(-1)^p}{2p + 1}$`, D, r`En $t = \frac{\pi}{2}$, $\sin\left(n\frac{\pi}{2}\right)$ est nul pour $n$ pair et vaut $\pm 1$ pour $n$ impair : on obtient la somme alternée des inverses des impairs.`],
      [r`$f$ impaire, égale à $1$ sur $]0 ; \pi[$, avec $b_n = \dfrac{4}{n\pi}$ pour $n$ impair et $b_n = 0$ sinon`, r`calculer $\displaystyle\sum_{p \ge 0} \dfrac{1}{(2p + 1)^2}$`, Pa, r`Les carrés des coefficients non nuls sont proportionnels à $\frac{1}{(2p+1)^2}$ : c'est l'égalité de Parseval.`],
      [r`$f(t) = |t|$ sur $[-\pi ; \pi]$, avec $a_n = -\dfrac{4}{\pi n^2}$ pour $n$ impair et $a_n = 0$ pour $n$ pair non nul`, r`calculer $\displaystyle\sum_{p \ge 0} \dfrac{1}{(2p + 1)^2}$`, D, r`En $t = 0$, $f(0) = 0 = a_0 + \sum a_n$ donne la somme. L'égalité de Parseval donnerait des puissances quatrièmes.`],
      [r`$f(t) = |t|$ sur $[-\pi ; \pi]$, avec $a_n = -\dfrac{4}{\pi n^2}$ pour $n$ impair et $a_n = 0$ pour $n$ pair non nul`, r`calculer $\displaystyle\sum_{p \ge 0} \dfrac{1}{(2p + 1)^4}$`, Pa, r`Les carrés des coefficients non nuls sont proportionnels à $\frac{1}{(2p+1)^4}$ : c'est l'égalité de Parseval.`],
      [r`$f$ continue par morceaux, dont on ne sait rien de plus`, r`montrer que $\displaystyle\int_0^{2\pi} f(t)\sin(nt)\,dt \to 0$ quand $n \to +\infty$`, RL, r`C'est exactement l'énoncé de ce lemme. Il ne demande aucune dérivabilité.`],
      [r`$f$ de classe $\mathcal{C}^2$, dont on ne sait rien de plus`, r`montrer que $n^2c_n(f) \to 0$ quand $|n| \to +\infty$`, RL, r`On a $c_n(f'') = -n^2c_n(f)$, et les coefficients de $f''$, continue, tendent vers $0$ d'après ce lemme.`],
      [r`$f$ continue, dont tous les coefficients sont nuls sauf $a_3 = 2$`, r`montrer que $f(t) = 2\cos(3t)$ pour tout $t$`, U, r`$f$ et $t \mapsto 2\cos(3t)$ sont continues et ont les mêmes coefficients. Le théorème de Dirichlet demanderait une régularité que l'on n'a pas.`],
      [r`$f$ continue telle que $c_n(f) = 0$ pour tout $n$ impair`, r`montrer que $f$ est $\pi$-périodique`, U, r`La fonction $t \mapsto f(t + \pi)$ a pour coefficients $(-1)^nc_n(f) = c_n(f)$. Elle est continue, donc égale à $f$.`]
    ]);
    return qcm({
      title: 'Choisir entre Dirichlet, Parseval et les autres outils', skill: 'Choisir le bon théorème',
      statement: r`On dispose d'une fonction $2\pi$-périodique ${f}. On veut ${but}.

**Quel résultat permet de conclure directement ?**`,
      options: [bon, ...[D, Pa, RL, U].filter((x) => x !== bon)],
      explanations: ['', ...[[D, bon === U ? r`Ce théorème demande une fonction plus régulière qu'une fonction continue, par exemple dérivable par morceaux. L'énoncé donne-t-il cette hypothèse ?` : r`En un point, la série de Fourier donne une somme des coefficients eux-mêmes, sans carrés. Est-ce une telle somme que l'on cherche ici ?`], [Pa, r`Cette égalité donne la somme des carrés des modules des coefficients. Est-ce une telle somme que l'on cherche ici ?`], [RL, r`Ce lemme dit seulement que les coefficients de Fourier tendent vers $0$. Il ne donne ni la valeur d'une somme, ni une égalité de fonctions.`], [U, r`Ce résultat sert à montrer que deux fonctions continues sont égales. Est-ce ce que l'on demande ici ?`]].filter(([x]) => x !== bon).map(([, m]) => m)],
      hint1: r`Regarde ce que l'on cherche : une valeur de somme sans carrés, une somme de carrés, une limite, ou une égalité de fonctions ?`, hint2: r`Pour une somme, compare l'exposant de $n$ demandé avec celui du coefficient, puis avec celui de son carré.`,
      solution: r`La bonne réponse : **${bon}**.

${why}`
    });
  };

  const fouRegularite = () => {
    const k = rnd(2, 6), a = rnd(1, 5);
    const [e, p, why] = pick([
      ['t', 1, r`$f$ a un saut en $\pi$ : $f(\pi^-) = \pi$ et $f(\pi^+) = f(-\pi^+) = -\pi$.`],
      ['t^3', 1, r`$f$ a un saut en $\pi$ : $f(\pi^-) = \pi^3$ et $f(\pi^+) = -\pi^3$.`],
      ['|t|', 2, r`$f$ est continue, car $f(-\pi) = f(\pi)$. Mais $f'$ a des sauts en $0$ et en $\pi$.`],
      ['t^2', 2, r`$f$ est continue, car $f(-\pi) = f(\pi)$. Mais $f'(t) = 2t$ a un saut en $\pi$.`],
      ['t^4', 2, r`$f$ est continue, car $f(-\pi) = f(\pi)$. Mais $f'(t) = 4t^3$ a un saut en $\pi$.`],
      ['|t|^3', 2, r`$f$ est continue. Près de $0$, $f$ est de classe $\mathcal{C}^2$, mais $f'(t) = 3t|t|$ a un saut en $\pi$.`],
      [r`(\pi - |t|)^2`, 2, r`$f$ est continue. Mais $f'$ a un saut en $0$ : ses limites y sont $2\pi$ et $-2\pi$.`],
      [r`t(\pi - |t|)`, 3, r`$f$ est continue, et $f'(t) = \pi - 2|t|$ aussi, même en $\pi$. Mais $f''$ a des sauts en $0$ et en $\pi$.`],
      [r`t(\pi^2 - t^2)`, 3, r`$f$ est nulle en $\pm\pi$ et $f'(t) = \pi^2 - 3t^2$ est paire : $f$ et $f'$ sont continues. Mais $f''(t) = -6t$ a un saut en $\pi$.`],
      [r`(\pi^2 - t^2)^2`, 4, r`$f'(t) = -4t(\pi^2 - t^2)$ est nulle en $\pm\pi$ et $f''$ est paire : $f$, $f'$ et $f''$ sont continues. Mais $f'''(t) = 24t$ a un saut en $\pi$.`],
      [r`t(\pi^2 - t^2)^2`, 3, r`$f$ et $f'$ sont nulles en $\pm\pi$, donc continues. Mais $f''$, impaire, tend vers $8\pi^3$ en $\pi^-$ et vers $-8\pi^3$ de l'autre côté.`],
      [r`|\sin(t)|`, 2, r`$f$ est continue. Mais $f'$ a un saut en $0$ : ses limites y sont $-1$ et $1$.`],
      [r`\sin(t)\,|\sin(t)|`, 3, r`$f$ est continue et $f'(t) = 2\cos(t)\,|\sin(t)|$ aussi. Mais $f''$ a un saut en $0$ : ses limites y sont $-2$ et $2$.`]
    ]), aff = Math.random() < 0.5;
    const n = ["f", "f'", "f''", "f'''"][p - 1];
    return exo({
      title: 'Régularité et décroissance des coefficients', skill: 'Relier la régularité et la décroissance des coefficients',
      statement: r`$g$ est $2\pi$-périodique et $g(t) = ${aff ? '' : `${k}\\,`}${e}${aff ? ` + ${a}` : ''}$ pour $t \in \left]-\pi ; \pi\right]$.

**Quel est le plus grand entier $p$ tel que la suite $(n^p c_n(g))$ soit bornée ?**`,
      answer: String(p), placeholder: 'Un entier',
      hint1: r`Sur $\mathbb{R}$, $g$ est-elle continue ? Et ses dérivées successives ? Regarde les points $0$ et $\pi$.`, hint2: r`Chaque intégration par parties sans saut fait gagner un facteur $\dfrac{1}{n}$. Un saut de $g$ donne un terme en $\dfrac{1}{n}$, un saut de $g'$ un terme en $\dfrac{1}{n^2}$, etc.`,
      solution: r`${aff ? r`La constante $${a}$ ne change que $c_0$.` : r`Le facteur $${k}$ ne change pas l'ordre de grandeur.`} On étudie donc $f(t) = ${e}$ sur $\left]-\pi ; \pi\right]$, prolongée par périodicité.

${why}

Le premier saut apparaît donc pour $${n}$. ${p > 1 ? r`On a $c_n(${n}) = (in)^{${p - 1}}c_n(f)$, par intégrations par parties sans terme de bord. ` : ''}Une fonction $\mathcal{C}^{\,1}$ par morceaux qui a des sauts a des coefficients de l'ordre de $\dfrac{1}{n}$, et pas mieux. Donc $c_n(f)$ est de l'ordre de $\dfrac{1}{n^{${p}}}$ : $p = ${p}$.`.replace(/n\^\{1\}/g, 'n').replace(/\(in\)\^\{1\}/g, '(in)\\,')
    });
  };

  const fouJuger = () => juger({
    titre: 'Fourier et modes de convergence : juger des affirmations', competence: 'Connaître les hypothèses de chaque théorème',
    sujet: r`$f$ est une fonction $2\pi$-périodique, à valeurs réelles et continue par morceaux.`,
    indice: r`Garde deux exemples en tête : une fonction créneau, qui a des sauts, et la fonction égale à $|t|$ sur $[-\pi ; \pi]$, qui n'en a pas.`,
    vrai: [
      propo(r`Si $f$ est continue et $\mathcal{C}^{\,1}$ par morceaux, sa série de Fourier converge normalement vers $f$.`, 1, r`Dans ce cas $\sum |c_n(f)|$ converge, et la somme, continue, a les mêmes coefficients que $f$.`),
      propo(r`$a_n(f) \to 0$ et $b_n(f) \to 0$, sans autre hypothèse.`, 1, r`C'est le lemme de Riemann-Lebesgue.`),
      propo(r`L'égalité de Parseval est vraie pour $f$, même si $f$ a des sauts.`, 1, r`La convergence en moyenne quadratique a lieu pour toute fonction continue par morceaux.`),
      propo(r`Si $f$ est de classe $\mathcal{C}^2$, alors $n^2c_n(f) \to 0$.`, 1, r`$n^2c_n(f) = -c_n(f'')$, qui tend vers $0$ d'après le lemme de Riemann-Lebesgue.`),
      propo(r`Si $f$ est continue et si tous ses coefficients de Fourier sont nuls, alors $f$ est nulle.`, 1, r`L'égalité de Parseval donne $\int |f|^2 = 0$, donc $f = 0$ par continuité.`),
      propo(r`Changer la valeur de $f$ en un seul point de chaque période ne change pas sa série de Fourier.`, 1, r`Les coefficients sont des intégrales : une valeur isolée n'y compte pas.`)
    ],
    faux: [
      propo(r`Si $f$ est $\mathcal{C}^{\,1}$ par morceaux, sa série de Fourier converge vers $f(t)$ en tout point $t$.`, 0, r`En un saut, elle converge vers la demi-somme des limites à gauche et à droite.`),
      propo(r`Si $f$ est $\mathcal{C}^{\,1}$ par morceaux, sa série de Fourier converge uniformément sur $\mathbb{R}$.`, 0, r`Une limite uniforme de fonctions continues est continue : c'est impossible si $f$ a un saut.`),
      propo(r`Il existe une telle fonction $f$ avec $a_n = 0$ et $b_n = \frac{1}{\sqrt{n}}$ pour tout $n \ge 1$.`, 0, r`L'inégalité de Bessel imposerait la convergence de $\sum b_n^2 = \sum \frac{1}{n}$.`),
      propo(r`Si $f$ est continue, sa série de Fourier converge en tout point.`, 0, r`Il existe des fonctions continues dont la série de Fourier diverge en un point. Il faut plus de régularité.`),
      propo(r`Si $f$ est de classe $\mathcal{C}^{\,1}$, alors $c_n(f') = n\,c_n(f)$.`, 0, r`L'intégration par parties donne $c_n(f') = in\,c_n(f)$ : il manque le facteur $i$.`),
      propo(r`Si $\sum \big(a_n^2 + b_n^2\big)$ converge, alors $\sum \big(|a_n| + |b_n|\big)$ converge.`, 0, r`Pour un créneau, $b_n$ est de l'ordre de $\frac{1}{n}$ : les carrés donnent une série convergente, les valeurs absolues non.`)
    ]
  });

  const fouOrdre = () => pick([
    () => preuve('inégalité de Bessel', r`$f$ est continue par morceaux et $2\pi$-périodique, $e_n(t) = e^{int}$, $c_n = \langle f, e_n \rangle$ et $S_N = \sum_{|n| \le N} c_ne_n$. On veut montrer que $\sum |c_n|^2$ converge et que sa somme est au plus $\|f\|_2^2$.`, [
      r`Les $e_n$ forment une famille orthonormée, donc $\langle S_N, e_n \rangle = c_n$ pour $|n| \le N$, et $\|S_N\|_2^2 = \sum_{|n| \le N} |c_n|^2$.`,
      r`Par différence avec $\langle f, e_n \rangle = c_n$, on obtient $\langle f - S_N, e_n \rangle = 0$ pour tout $|n| \le N$.`,
      r`Ainsi $f - S_N$ est orthogonale à tous ces $e_n$, donc à $S_N$, qui en est une combinaison linéaire.`,
      r`Cette orthogonalité permet d'appliquer le théorème de Pythagore : $\|f\|_2^2 = \|S_N\|_2^2 + \|f - S_N\|_2^2 \ge \|S_N\|_2^2$.`,
      r`Les sommes partielles de $\sum |c_n|^2$, à termes positifs, sont donc majorées par $\|f\|_2^2$ : la série converge, et sa somme vérifie la même inégalité.`
    ], r`c'est de la géométrie : une projection orthogonale est plus courte que le vecteur projeté.`),
    () => preuve('lemme de Riemann-Lebesgue', r`$f$ est continue par morceaux sur $[a ; b]$. On veut montrer que $I_n = \int_a^b f(t)e^{int}\,dt$ tend vers $0$ quand $n \to +\infty$.`, [
      r`Soit $\varepsilon > 0$. On choisit une fonction en escalier $\varphi$ telle que $|f - \varphi| \le \frac{\varepsilon}{2(b - a)}$ sur $[a ; b]$.`,
      r`Pour cette fonction $\varphi$, l'intégrale $J_n = \int_a^b \varphi(t)e^{int}\,dt$ est une somme finie de termes $\lambda\int_c^d e^{int}\,dt$.`,
      r`Chacun de ces termes a un module au plus égal à $\frac{2|\lambda|}{n}$, donc $J_n \to 0$ : il existe $N$ tel que $|J_n| \le \frac{\varepsilon}{2}$ pour $n \ge N$.`,
      r`Pour de tels $n$, on compare : $|I_n| \le \int_a^b |f - \varphi| + |J_n|$.`,
      r`Chacun de ces deux derniers termes est au plus $\frac{\varepsilon}{2}$, donc $|I_n| \le \varepsilon$ pour $n \ge N$.`
    ], r`on règle d'abord un cas simple, les fonctions en escalier, puis on approche : la densité fait le reste.`),
    () => preuve('convergence normale de la série de Fourier', r`$f$ est $2\pi$-périodique, continue et $\mathcal{C}^{\,1}$ par morceaux. On veut montrer que sa série de Fourier converge normalement vers $f$.`, [
      r`Comme $f$ est continue et $\mathcal{C}^{\,1}$ par morceaux, une intégration par parties donne $c_n(f') = in\,c_n(f)$.`,
      r`On isole $c_n(f)$ pour $n \neq 0$ : $|c_n(f)| = \frac{1}{|n|}\,|c_n(f')|$.`,
      r`On majore ce produit avec $xy \le \frac{1}{2}(x^2 + y^2)$ : $|c_n(f)| \le \frac{1}{2}\left(\frac{1}{n^2} + |c_n(f')|^2\right)$.`,
      r`Les deux termes de ce majorant donnent des séries convergentes (Riemann, puis Bessel pour $f'$), donc $\sum |c_n(f)|$ converge.`,
      r`Comme $|c_n(f)e^{int}| = |c_n(f)|$, la série de Fourier converge alors normalement sur $\mathbb{R}$, vers une fonction continue $g$.`,
      r`Cette fonction $g$ a les mêmes coefficients de Fourier que $f$, et les deux sont continues : $g = f$.`
    ], r`l'inégalité de Bessel est appliquée à la dérivée $f'$, et non à $f$ : c'est ce qui donne la convergence de $\sum |c_n(f)|$.`, r`Le point de départ est le lien entre les coefficients de $f$ et ceux de $f'$.`)
  ])();

  const fouEquation = () => {
    const cr = Math.random() < 0.5, k = rnd(2, 12, [4, 9]) * pick([1, -1]), n = cr ? pick([1, 3, 5]) : rnd(1, 5), A = rnd(1, 4);
    const D = n * (k - n * n), num = cr ? 4 * A : 2 * A * (n % 2 ? 1 : -1);
    return exo({
      title: 'Solution périodique d\'une équation différentielle', skill: 'Résoudre une équation différentielle terme à terme',
      statement: r`Soit $f$ la fonction $2\pi$-périodique ${cr ? r`impaire égale à $${A}$ sur $\left]0 ; \pi\right[$` : r`telle que $f(t) = ${lin([A], ['t'])}$ sur $\left]-\pi ; \pi\right[$`}. On cherche la fonction $y$, $2\pi$-périodique et de classe $\mathcal{C}^{\,1}$, telle que
$$y'' ${k < 0 ? '-' : '+'} ${Math.abs(k)}y = f$$
en tout point où $f$ est continue. On l'écrit sous la forme $y(t) = \displaystyle\sum_{n \ge 1} \beta_n\sin(nt)$.

${cr ? r`Le coefficient $\beta_{${n}}$ s'écrit $\dfrac{q}{\pi}$ avec $q$ rationnel. **Donner $q$.**` : r`**Calculer $\beta_{${n}}$.**`}

${REEL}`,
      answer: qa(num, D), placeholder: 'Ex. : -4/21',
      hint1: r`Calcule d'abord $b_n(f)$. Que devient $\beta_n\sin(nt)$ quand on lui applique le membre de gauche ?`, hint2: r`$(\sin(nt))'' = -n^2\sin(nt)$ : l'équation devient $(${k} - n^2)\,\beta_n = b_n(f)$ pour chaque $n$.`,
      solution: r`**Coefficients de $f$.** $f$ est impaire, donc $a_n = 0$. ${cr ? r`$b_n = \dfrac{2}{\pi}\displaystyle\int_0^\pi ${A}\sin(nt)\,dt = \dfrac{${2 * A}(1 - (-1)^n)}{n\pi}$. Pour $n = ${n}$ : $b_{${n}} = ${n === 1 ? r`\dfrac{${4 * A}}{\pi}` : r`\dfrac{${4 * A}}{${n}\pi}`}$.` : r`Une intégration par parties donne $b_n = \dfrac{${2 * A}(-1)^{n+1}}{n}$. Pour $n = ${n}$ : $b_{${n}} = ${ff(num, n)}$.`}

**Équation.** $y$ et $y'$ sont continues : deux intégrations par parties montrent que le coefficient de $\sin(nt)$ dans $y''$ est $-n^2\beta_n$. On identifie : $(${k} - n^2)\,\beta_n = b_n$. Aucun facteur $${k} - n^2$ n'est nul : il y a une seule solution périodique.

Pour $n = ${n}$, $${k} - ${n * n} = ${k - n * n}$. Donc $${cr ? 'q' : `\\beta_{${n}}`} = ${n === 1 && !cr ? num : ff(num, n)} \times ${pf(1, k - n * n)} = ${ff(num, D)}$.

**Justification.** $\beta_n$ est de l'ordre de $\dfrac{1}{n^3}$ : la série et sa série dérivée convergent normalement, donc $y$ est bien de classe $\mathcal{C}^{\,1}$. On ne peut pas en dire autant de $y''$, qui a les mêmes sauts que $f$.`
    });
  };

  const fouImpulsion = () => {
    const k = rnd(3, 12), p = rnd(1, k - 1); if (pgcd(p, k) > 1 || 2 * p === k) return fouImpulsion();
    const a = p === 1 ? r`\frac{\pi}{${k}}` : r`\frac{${p}\pi}{${k}}`, s = r`\sin^2\left(${p === 1 ? r`\frac{n\pi}{${k}}` : r`\frac{${p}n\pi}{${k}}`}\right)`;
    return exo({
      title: 'Égalité de Parseval pour une impulsion', skill: 'Calculer une somme par l\'égalité de Parseval',
      statement: r`$f$ est $2\pi$-périodique. Sur $\left]-\pi ; \pi\right]$, elle vaut $1$ si $|t| \le ${a}$, et $0$ sinon.

1. Calculer ses coefficients de Fourier.
2. En déduire $S = \displaystyle\sum_{n \ge 1} \dfrac{${s}}{n^2}$.

La somme s'écrit $S = q\,\pi^2$ avec $q$ rationnel. **Donner $q$.**`,
      answer: qa(p * (k - p), 2 * k * k), placeholder: 'Ex. : 3/32',
      hint1: r`$f$ est paire : calcule $a_0$, puis $a_n$. Où vois-tu apparaître $\sin^2$ ?`, hint2: r`$\dfrac{1}{2\pi}\displaystyle\int_{-\pi}^{\pi} f(t)^2\,dt = a_0^2 + \dfrac{1}{2}\sum_{n \ge 1} a_n^2$, et ici $f^2 = f$.`,
      solution: r`**1.** $f$ est paire, donc $b_n = 0$. On intègre entre $-${a}$ et $${a}$ :
$$a_0 = \dfrac{1}{2\pi} \times 2 \times ${a} = ${ff(p, k)}, \qquad a_n = \dfrac{1}{\pi}\int_{-${a}}^{${a}} \cos(nt)\,dt = \dfrac{2}{n\pi}\sin\left(${p === 1 ? r`\frac{n\pi}{${k}}` : r`\frac{${p}n\pi}{${k}}`}\right).$$

**2.** Comme $f^2 = f$, la moyenne de $f^2$ est aussi $${ff(p, k)}$. L'égalité de Parseval donne
$$${ff(p, k)} = ${ff(p * p, k * k)} + \dfrac{1}{2}\sum_{n \ge 1} \dfrac{4\,${s}}{n^2\pi^2} = ${ff(p * p, k * k)} + \dfrac{2S}{\pi^2}.$$

Donc $S = \dfrac{\pi^2}{2}\left(${ff(p, k)} - ${ff(p * p, k * k)}\right) = ${ff(p * (k - p), 2 * k * k)}\,\pi^2$, et $q = ${ff(p * (k - p), 2 * k * k)}$.`
    });
  };

  const fouMinimum = () => {
    const a = rnd(1, 4), N = rnd(1, 3), H = [[1, 1], [5, 4], [49, 36]][N - 1], noms = [r`\alpha`, r`\beta`, r`\gamma`].slice(0, N), g = lin([a], ['t']);
    return exo({
      title: 'Minimiser une moyenne quadratique', skill: 'Reconnaître une projection dans un problème de minimum',
      statement: r`Pour ${N > 1 ? 'des réels' : 'un réel'} ${noms.map((x) => `$${x}$`).join(', ')}, on pose
$$M = \dfrac{1}{2\pi}\int_{-\pi}^{\pi} \left(${g} - ${noms.map((x, i) => r`${x}${onde('sin', i + 1)}`).join(' - ')}\right)^2 dt.$$

Le minimum de $M$ s'écrit $u\,\pi^2 - v$ avec $u$ et $v$ rationnels. **Donner le couple $(u ; v)$.**`,
      answer: rep([qa(a * a, 3), qa(2 * a * a * H[0], H[1])]), placeholder: '(1/3 ; 5/2)',
      hint1: r`$M$ est le carré d'une distance entre $t \mapsto ${g}$ et une combinaison de sinus. Quelle combinaison est la plus proche ?`, hint2: r`Le minimum est atteint pour les coefficients de Fourier $b_n$. Il vaut $\|f\|_2^2 - \dfrac{1}{2}\sum b_n^2$, où la somme porte sur les fréquences utilisées.`,
      solution: r`Soit $f$ la fonction $2\pi$-périodique égale à $${g}$ sur $]-\pi ; \pi[$. Elle est impaire. Les fonctions $\sin(nt)$ sont orthogonales : le minimum est atteint pour la projection orthogonale de $f$, donc pour $b_n(f) = \dfrac{${2 * a}(-1)^{n+1}}{n}$.

D'après le théorème de Pythagore, ce minimum vaut $\|f\|_2^2 - \dfrac{1}{2}\left(${noms.map((x, i) => `b_${i + 1}^2`).join(' + ')}\right)$.

• $\|f\|_2^2 = \dfrac{1}{2\pi}\displaystyle\int_{-\pi}^{\pi} ${a === 1 ? '' : a * a}t^2\,dt = ${a === 1 ? r`\dfrac{\pi^2}{3}` : r`${ff(a * a, 3)}\,\pi^2`}$.

• $\dfrac{1}{2}\left(${noms.map((x, i) => ff(4 * a * a, (i + 1) ** 2)).join(' + ')}\right) = ${ff(2 * a * a * H[0], H[1])}$.

Le minimum est donc $${ff(a * a, 3)}\,\pi^2 - ${ff(2 * a * a * H[0], H[1])}$, et $(u ; v) = \left(${ff(a * a, 3)} ; ${ff(2 * a * a * H[0], H[1])}\right)$.`
    });
  };

  // ===================================================================== L3-GPR : géométrie projective et inversion
  const pt = (p) => `[${p.join(' : ')}]`;
  const GPR_P = r`On utilise les coordonnées homogènes $[x_0 : x_1 : x_2]$ de $\mathbb{P}^2(\mathbb{R})$. Le point du plan de coordonnées $(x, y)$ correspond à $[1 : x : y]$, et la droite à l'infini a pour équation $x_0 = 0$.`;
  const gprInfini = () => {
    const A = [rnd(-5, 5), rnd(-5, 5)], u = rnd(-5, 5, [0]), v = rnd(-6, 6, [0]), t = rnd(1, 4), B = [A[0] + u, A[1] + v];
    return exo({
      title: 'Point à l\'infini d\'une droite', skill: 'Passer du plan affine au plan projectif',
      statement: r`${GPR_P}

La droite qui passe par $A(${A[0]}, ${A[1]})$ et $B(${B[0]}, ${B[1]})$ a un seul point à l'infini. Il s'écrit $[0 : ${t} : m]$. **Donner $m$.**

${REEL}`,
      answer: qa(t * v, u), placeholder: 'Ex. : -3/2',
      hint1: r`Le point à l'infini d'une droite indique une direction. Quel vecteur dirige $(AB)$ ?`, hint2: r`Si $(u, v)$ dirige la droite, son point à l'infini est $[0 : u : v]$, à un facteur non nul près.`,
      solution: r`Le vecteur $\overrightarrow{AB} = (${u}, ${v})$ dirige la droite. Ses points s'écrivent $[1 : ${lin([A[0], u], ['', 's'])} : ${lin([A[1], v], ['', 's'])}]$. On divise par $s$, puis on fait tendre $s$ vers l'infini : on obtient $[0 : ${u} : ${v}]$.

On veut $${t}$ en deuxième position. On multiplie tout par $${ff(t, u)}$ : $m = ${v} \times ${pf(t, u)} = ${ff(t * v, u)}$.

Toutes les droites parallèles à $(AB)$ passent par ce même point : c'est là qu'elles se coupent.`
    });
  };

  const gprRapport = () => {
    const cev = Math.random() < 0.5, prod = cev ? -1 : 1, q = () => { let a, b; do { a = rnd(-5, 5, [0]); b = rnd(1, 5); } while (pgcd(a, b) > 1 || a === b); return [a, b]; };
    const a = q(), b = q(), n = prod * a[1] * b[1], d = a[0] * b[0];
    if (n === d) return gprRapport();
    // position du dernier point : R = (A - γB)/(1 - γ)
    return exo({
      title: cev ? 'Théorème de Ceva : rapport manquant' : 'Théorème de Ménélaüs : rapport manquant', skill: cev ? 'Traduire un concours de droites par un produit' : 'Traduire un alignement par un produit',
      statement: r`$ABC$ est un triangle. Les points $P \in (BC)$, $Q \in (CA)$ et $R \in (AB)$ sont définis par
$$\overrightarrow{PB} = ${ff(...a)}\,\overrightarrow{PC}, \qquad \overrightarrow{QC} = ${ff(...b)}\,\overrightarrow{QA}, \qquad \overrightarrow{RA} = \gamma\,\overrightarrow{RB}.$$

**Pour quelle valeur de $\gamma$ ${cev ? r`les droites $(AP)$, $(BQ)$ et $(CR)$ sont-elles concourantes ou parallèles` : r`les points $P$, $Q$ et $R$ sont-ils alignés`} ?**

${REEL}`,
      answer: qa(n, d), placeholder: 'Ex. : -3/4',
      hint1: r`Quel théorème relie ces trois rapports ? Ne confonds pas le cas de trois points alignés avec celui de trois droites concourantes.`, hint2: cev ? r`Théorème de Ceva : le produit des trois rapports vaut $-1$. Pense aux médianes, pour lesquelles chaque rapport vaut $-1$.` : r`Théorème de Ménélaüs : le produit des trois rapports vaut $1$.`,
      solution: r`D'après le théorème de ${cev ? 'Ceva' : 'Ménélaüs'}, la condition est
$$${ff(...a)} \times ${pf(...b)} \times \gamma = ${prod}.$$

Le produit des deux premiers rapports est $${ff(a[0] * b[0], a[1] * b[1])}$, donc $\gamma = ${prod === 1 ? r`` : '-'}\dfrac{1}{${ff(a[0] * b[0], a[1] * b[1])}} = ${ff(n, d)}$.

${cev ? r`**Pour retenir le signe.** Les médianes donnent trois milieux, donc trois rapports égaux à $-1$, dont le produit est bien $-1$.` : r`**Pour retenir le signe.** Une droite qui ne passe par aucun sommet coupe deux côtés ou aucun : il y a un nombre pair de rapports négatifs, donc le produit est positif.`}`.replace(/\\gamma = (-?)\\dfrac\{1\}\{(-?\d+)\} = /, (m, s, x) => `\\gamma = ${s}\\dfrac{1}{${x}} = `)
    });
  };

  const gprDistance = () => {
    let a, b, c; do { a = rnd(2, 9); b = rnd(2, 9); c = rnd(2, 12); } while (c >= a + b || c <= Math.abs(a - b));
    const k = rnd(2, 20);
    return exo({
      title: 'Distance entre deux images par inversion', skill: 'Utiliser les triangles semblables de l\'inversion',
      statement: r`$O$, $M$ et $N$ sont trois points non alignés tels que $OM = ${a}$, $ON = ${b}$ et $MN = ${c}$. On note $M'$ et $N'$ leurs images par l'inversion de centre $O$ et de puissance $${k}$.

**Calculer la distance $M'N'$.**

${REEL}`,
      answer: qa(k * c, a * b), placeholder: 'Ex. : 5/3',
      hint1: r`Compare les triangles $OMN$ et $ON'M'$ : ils ont l'angle en $O$ en commun.`, hint2: r`De $OM \times OM' = ON \times ON'$ on tire $\dfrac{OM'}{ON} = \dfrac{ON'}{OM}$ : les deux triangles sont semblables.`,
      solution: r`Par définition, $OM' = ${ff(k, a)}$ et $ON' = ${ff(k, b)}$.

Donc $\dfrac{OM'}{ON} = \dfrac{ON'}{OM} = \dfrac{${k}}{${a} \times ${b}} = ${ff(k, a * b)}$. Avec l'angle commun en $O$, les triangles $OMN$ et $ON'M'$ sont semblables, et ce nombre est leur rapport.

$$M'N' = \dfrac{k \times MN}{OM \times ON} = ${ff(k, a * b)} \times ${c} = ${ff(k * c, a * b)}.$$

L'inversion ne conserve pas les distances, et elle ne les multiplie pas toutes par le même nombre.`
    });
  };

  const gprConique = () => {
    const type = rnd(0, 2), f = -rnd(1, 9); let a, b, c, d, e, D;
    // d et e sont tirés dans la boucle : une parabole avec d = e = 0 est toujours dégénérée
    do { d = rnd(-5, 5); e = rnd(-5, 5); a = rnd(1, 5); b = rnd(-6, 6); c = rnd(-4, 5); if (type === 2) { const p = rnd(1, 3), q = rnd(-3, 3, [0]); a = p * p; b = 2 * p * q; c = q * q; } D = b * b - 4 * a * c; } while (Math.sign(D) !== [-1, 1, 0][type] || Math.abs(D) === 0 && type !== 2 || 4 * a * c * f + b * d * e - a * e * e - c * d * d - f * b * b === 0);
    const noms = [r`Une ellipse`, r`Une hyperbole`, r`Une parabole`], q = lin([a, b, c], ['x_1^2', 'x_{1}x_2', 'x_2^2']);
    return qcm({
      title: 'Nature d\'une conique par ses points à l\'infini', skill: 'Compter les points à l\'infini d\'une conique',
      statement: r`${GPR_P}

Une conique non dégénérée, qui a des points réels, a pour équation homogène
$$${lin([a, b, c, d, e, f], ['x_1^2', 'x_{1}x_2', 'x_2^2', 'x_0x_1', 'x_0x_2', 'x_0^2'])} = 0.$$

**Quelle est la nature de sa trace dans le plan affine ?**`,
      options: [noms[type], ...noms.filter((_, i) => i !== type), r`Une droite`],
      explanations: ['', ...[r`Une ellipse n'a aucun point réel à l'infini. Avec $x_0 = 0$, il faudrait un discriminant strictement négatif, et il vaut $${D}$.`, r`Une hyperbole a deux points à l'infini. Avec $x_0 = 0$, il faudrait un discriminant strictement positif, et il vaut $${D}$.`, r`Une parabole a un seul point à l'infini. Avec $x_0 = 0$, il faudrait un discriminant nul, et il vaut $${D}$.`].filter((_, i) => i !== type), r`L'énoncé dit que la conique n'est pas dégénérée : son équation ne se factorise pas, et elle ne contient aucune droite.`],
      hint1: r`Cherche les points de la conique qui sont sur la droite à l'infini : que devient l'équation ?`, hint2: r`Avec $x_0 = 0$, il reste une équation du second degré en $t = \dfrac{x_1}{x_2}$. Son discriminant donne le nombre de points à l'infini.`,
      solution: r`On coupe avec la droite à l'infini, en posant $x_0 = 0$ : il reste $${q} = 0$. Le discriminant de cette forme est $${b < 0 ? `(${b})` : b}^2 - 4 \times ${a} \times ${par(c)} = ${D}$.

${['Il est strictement négatif : aucun point réel à l\'infini. La courbe reste bornée : c\'est une **ellipse**.', 'Il est strictement positif : deux points réels à l\'infini, qui sont les directions des deux asymptotes. C\'est une **hyperbole**.', 'Il est nul : un seul point à l\'infini, où la conique est tangente à la droite à l\'infini. C\'est une **parabole**.'][type]}

Les termes qui contiennent $x_0$ ne jouent aucun rôle dans ce comptage. La conique n'est pas dégénérée : ce n'est donc pas une droite.`
    });
  };

  const gprCercleFigure = () => {
    let a, b; do { a = rnd(-3, 3, [0]); b = rnd(-3, 3, [0]); } while (Math.abs(a * b) === 9);
    const k = rnd(2, 12), P = plan(-7, 7, -7, 7, 23), R = Math.sqrt(a * a + b * b) * 23;
    const fig = svg(P.w, P.h, `Repère orthonormé d'origine O, quadrillage d'unité 1. Cercle bleu de centre (${a}, ${b}) qui passe par O et recoupe l'axe des abscisses au point (${2 * a}, 0) et l'axe des ordonnées au point (0, ${2 * b}).`,
      P.body + `<circle cx="${R2(P.X(a))}" cy="${R2(P.Y(b))}" r="${R2(R)}" fill="none" stroke="${BLUE}" stroke-width="2.6"/>` + dot(P.X(a), P.Y(b), BLUE, 3.5) + dot(P.X(0), P.Y(0), RED, 4.5) + T(P.X(0) + 12, P.Y(0) - 7, 'O', { c: RED }));
    return exo({
      title: 'Image d\'un cercle passant par le centre d\'inversion', skill: 'Reconnaître la droite image d\'un cercle',
      statement: r`Le cercle bleu passe par $O$. Son image par l'inversion de centre $O$ et de puissance $${k}$ est une droite, qui coupe l'axe des abscisses en $(u, 0)$ et l'axe des ordonnées en $(0, v)$.${fig}**Donner le couple $(u ; v)$.**

*Écrire les nombres non entiers en fraction.*`,
      answer: rep([qa(k, 2 * a), qa(k, 2 * b)]), placeholder: '(3/2 ; -3)',
      hint1: r`Un point et son image sont alignés avec $O$. Quels points du cercle ont leur image sur les axes ?`, hint2: r`Lis les deux points où le cercle recoupe les axes, puis prends leur image : si $M = (x, 0)$, alors $M' = \left(\frac{k}{x}, 0\right)$.`,
      solution: r`Le cercle passe par $O$ : son image est une droite. Deux points suffisent pour la connaître.

• Le cercle recoupe l'axe des abscisses en $(${2 * a}, 0)$. Son image $(u, 0)$ vérifie $${2 * a} \times u = ${k}$, donc $u = ${ff(k, 2 * a)}$.

• Il recoupe l'axe des ordonnées en $(0, ${2 * b})$. Son image $(0, v)$ vérifie $${2 * b} \times v = ${k}$, donc $v = ${ff(k, 2 * b)}$.

**Contrôle.** Le centre du cercle est $(${a}, ${b})$. La droite trouvée est perpendiculaire à la droite qui joint $O$ à ce centre, comme prévu.`
    });
  };

  const gprAligner = () => {
    let A, B, C, i, cof, u, v; const inf = Math.random() < 0.6;
    do {
      A = [1, rnd(-4, 4), rnd(-4, 4)]; B = [inf ? 0 : 1, rnd(-4, 4), rnd(-4, 4)]; u = rnd(1, 2); v = rnd(-2, 3, [0]); C = A.map((x, j) => u * x + v * B[j]); i = rnd(1, 2);
      cof = A[0] * B[3 - i] - A[3 - i] * B[0];
    } while (!cof || !C[0] || Math.max(...C.map(Math.abs)) > 12 || (!B[1] && !B[2]));
    const M = C.map((x, j) => (j === i ? 'm' : x)), k = cof * (i === 1 ? -1 : 1), cst = -k * C[i];
    return exo({
      title: 'Aligner trois points projectifs', skill: 'Tester un alignement par un déterminant',
      statement: r`Dans $\mathbb{P}^2(\mathbb{R})$, on considère les points $A = ${pt(A)}$, $B = ${pt(B)}$ et $C = ${pt(M)}$.

**Pour quelle valeur de $m$ ces trois points sont-ils alignés ?**`,
      answer: String(C[i]), placeholder: 'Un entier',
      hint1: r`Un point projectif est une droite vectorielle de $\mathbb{R}^3$. Que signifie « alignés » pour les trois vecteurs ?`, hint2: r`Les points sont alignés si et seulement si le déterminant $3 \times 3$ de leurs coordonnées homogènes est nul.`,
      solution: r`Les trois points sont alignés si et seulement si les trois vecteurs sont dans un même plan vectoriel, donc si
$$\det${mat([0, 1, 2].map((j) => [A[j], B[j], M[j]]))} = 0.$$

On développe : le déterminant vaut $${lin([k, cst], ['m', ''])}$. Il est nul pour $m = ${C[i]}$.

**Contrôle.** $(${C.join(', ')}) = ${u === 1 ? '' : u}(${A.join(', ')}) ${v < 0 ? '-' : '+'} ${Math.abs(v) === 1 ? '' : Math.abs(v)}(${B.join(', ')})$.${inf ? r` Le point $B$ est à l'infini : l'alignement signifie que la droite $(AC)$ a pour direction $(${B[1]}, ${B[2]})$.` : ''}`
    });
  };

  const gprTroisPoints = () => {
    let p, a, b, l, x1, x2, t; const h = (x) => (a * x + b) / (x - p);
    do { p = rnd(-4, 4); a = rnd(-5, 5); b = rnd(-9, 9); l = [-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6].filter((x) => x !== p && Number.isInteger(h(x))); t = rnd(-6, 6, [p]); l = melange(l.filter((x) => x !== t)); [x1, x2] = l; } while (a * p + b === 0 || l.length < 2 || !a);
    const y1 = h(x1), y2 = h(x2), D = `x ${pm(-p)}`.replace('x + 0', 'x').replace('x - 0', 'x');
    return exo({
      title: 'Homographie donnée par trois images', skill: 'Déterminer une homographie de la droite projective',
      statement: r`$h$ est l'homographie de $\mathbb{P}^{\,1}(\mathbb{R}) = \mathbb{R} \cup \{\infty\}$ telle que $h(${p}) = \infty$, $h(${x1}) = ${y1}$ et $h(${x2}) = ${y2}$.

**Calculer $h(${t})$.**

${REEL}`,
      answer: qa(a * t + b, t - p), placeholder: 'Ex. : 7/2',
      hint1: r`Où s'annule le dénominateur de $h$ ? Cela donne déjà sa forme.`, hint2: r`$h(x) = \dfrac{ax + b}{${D}}$. Les deux autres conditions donnent un système en $a$ et $b$.`,
      solution: r`Comme $h(${p}) = \infty$, le dénominateur s'annule en $${p}$ : à un facteur près, $h(x) = \dfrac{ax + b}{${D}}$.

• $h(${x1}) = ${y1}$ donne $${lin([x1, 1], ['a', 'b'])} = ${y1} \times ${par(x1 - p)} = ${y1 * (x1 - p)}$.

• $h(${x2}) = ${y2}$ donne $${lin([x2, 1], ['a', 'b'])} = ${y2} \times ${par(x2 - p)} = ${y2 * (x2 - p)}$.

Par différence, $a = ${a}$, puis $b = ${b}$. Donc $h(x) = \dfrac{${lin([a, b], ['x', ''])}}{${D}}$, et
$$h(${t}) = \dfrac{${a * t + b}}{${t - p}}${t - p < 2 || pgcd(Math.abs(a * t + b), t - p) > 1 ? ` = ${ff(a * t + b, t - p)}` : ''}.$$

Trois images suffisent toujours : une homographie de $\mathbb{P}^{\,1}$ est déterminée par les images de trois points distincts.`
    });
  };

  const gprParabole = () => {
    let a, b, d, e, f, sur; do { a = rnd(1, 6); b = rnd(-8, 8, [0]); d = rnd(-5, 5, [0]); e = rnd(-5, 5); f = rnd(-6, 6); sur = Math.random() < 0.5; } while (2 * a * e === b * d); // non dégénérée quand b² = 4ac
    return exo({
      title: 'Paramètre pour obtenir une parabole', skill: 'Utiliser la tangence à la droite à l\'infini',
      statement: r`Pour $m \in \mathbb{R}$, on considère la conique d'équation
$$${lin([a, b], [sur ? 'y^2' : 'x^2', 'xy'])} + m\,${sur ? 'x' : 'y'}^2${lin([1, d, e, f], ['', sur ? 'y' : 'x', sur ? 'x' : 'y', '']).slice(1)} = 0.$$

**Pour quelle valeur de $m$ est-elle tangente à la droite à l'infini, donc de type parabolique ?**

${REEL}`,
      answer: qa(b * b, 4 * a), placeholder: 'Ex. : 9/4',
      hint1: r`Écris l'équation en coordonnées homogènes, puis cherche ses points sur la droite à l'infini.`, hint2: r`Seuls les termes de degré $2$ restent. Il faut une racine double.`,
      solution: r`On pose $x = \dfrac{x_1}{x_0}$ et $y = \dfrac{x_2}{x_0}$, on multiplie par $x_0^2$, puis on prend $x_0 = 0$. Il ne reste que les termes de degré $2$ :
$$${lin([a, b], [sur ? 'x_2^2' : 'x_1^2', 'x_{1}x_2'])} + m\,${sur ? 'x_1' : 'x_2'}^2 = 0.$$

La conique est tangente à la droite à l'infini si cette équation a une solution double, donc si son discriminant est nul :
$$${par(b)}^2 - 4 \times ${a} \times m = 0, \quad \text{d'où } m = ${ff(b * b, 4 * a)}.$$

Pour $m$ plus grand, il n'y a aucun point réel à l'infini (type ellipse). Pour $m$ plus petit, il y en a deux (type hyperbole).`
    });
  };

  const gprCercle = () => {
    let a, b, s, p, k; do { a = rnd(-5, 5); b = rnd(-5, 5); s = rnd(1, 6); p = a * a + b * b - s * s; k = rnd(2, 24); } while (!p || Math.abs(p) > 24 || !a && !b || Math.abs(p) / pgcd(k, p) > 6);
    const eq = lin([1, 1, -2 * a, -2 * b, p], ['x^2', 'y^2', 'x', 'y', '']);
    return exo({
      title: 'Image d\'un cercle qui évite le centre d\'inversion', skill: 'Calculer le centre et le rayon d\'un cercle image',
      statement: r`Dans un repère orthonormé d'origine $O$, $\mathcal{C}$ est le cercle de centre $\Omega(${a}, ${b})$ et de rayon $${s}$. Il ne passe pas par $O$ : son image par l'inversion de centre $O$ et de puissance $${k}$ est un cercle de centre $(u, v)$ et de rayon $\rho$.

**Donner le triplet $(u ; v ; \rho)$.**

*Écrire les nombres non entiers en fraction.*`,
      answer: rep([qa(k * a, p), qa(k * b, p), qa(k * s, Math.abs(p))]), placeholder: '(1/2 ; -3 ; 5/4)',
      hint1: r`Écris l'équation de $\mathcal{C}$ sous forme développée, puis remplace $(x, y)$ par les coordonnées de l'image réciproque.`, hint2: r`Si $M'(x', y')$ est l'image de $M(x, y)$, alors $x = \dfrac{${k}x'}{x'^2 + y'^2}$ et $y = \dfrac{${k}y'}{x'^2 + y'^2}$, car l'inversion est sa propre réciproque.`,
      solution: r`**Équation de $\mathcal{C}$** : $${eq} = 0$. Le nombre $p = ${p}$ est la puissance de $O$ par rapport à $\mathcal{C}$.

On remplace $x$ et $y$, puis on multiplie par $x'^2 + y'^2$ :
$$${p === 1 ? '' : p === -1 ? '-' : p}\left(x'^2 + y'^2\right)${lin([1, -2 * a * k, -2 * b * k], ['', "x'", "y'"]).slice(1)} + ${k * k} = 0.$$

On divise par $${p}$ : c'est un cercle, de centre $\left(\dfrac{${k} \times ${par(a)}}{${p}}, \dfrac{${k} \times ${par(b)}}{${p}}\right) = \left(${ff(k * a, p)}, ${ff(k * b, p)}\right)$.

Le cercle image est aussi l'image de $\mathcal{C}$ par l'homothétie de centre $O$ et de rapport $\dfrac{${k}}{${p}}$. Son rayon est donc $\rho = \dfrac{${k}}{${Math.abs(p)}} \times ${s} = ${ff(k * s, Math.abs(p))}$.

**Attention.** Ce centre n'est pas l'image de $\Omega$ par l'inversion.`
    });
  };

  const gprJuger = () => juger({
    titre: 'Plan projectif et inversion : juger des affirmations', competence: 'Distinguer ce qu\'une transformation conserve',
    sujet: r`On travaille dans le plan projectif réel $\mathbb{P}^2(\mathbb{R})$, ou dans le plan euclidien pour l'inversion.`,
    indice: r`Pour chaque affirmation, demande-toi ce qui se passe à l'infini, ou au centre de l'inversion.`,
    vrai: [
      propo(r`Deux droites distinctes de $\mathbb{P}^2(\mathbb{R})$ se coupent toujours en un seul point.`, 1, r`Ce sont deux plans vectoriels distincts de $\mathbb{R}^3$ : leur intersection est une droite vectorielle, donc un point projectif.`),
      propo(r`Une homographie de $\mathbb{P}^{\,1}(\mathbb{R})$ qui fixe trois points distincts est l'identité.`, 1, r`Une homographie de $\mathbb{P}^{\,1}$ est déterminée par les images de trois points distincts.`),
      propo(r`Une projection centrale d'une droite sur une autre conserve le birapport de quatre points.`, 1, r`C'est une homographie entre deux droites projectives, et le birapport est l'invariant des homographies.`),
      propo(r`$[2 : -4 : 6]$ et $[-1 : 2 : -3]$ sont le même point.`, 1, r`Le second vecteur est le premier multiplié par $-\frac{1}{2}$.`),
      propo(r`L'inversion de centre $O$ transforme un cercle passant par $O$, privé de $O$, en une droite.`, 1, r`Son équation développée n'a pas de terme constant : l'équation de l'image n'a donc pas de terme du second degré.`),
      propo(r`Une conique non dégénérée tangente à la droite à l'infini est une parabole dans le plan affine.`, 1, r`Elle a un seul point à l'infini : c'est la caractérisation projective de la parabole.`)
    ],
    faux: [
      propo(r`Une homographie du plan projectif conserve les milieux.`, 0, r`Elle peut envoyer à l'infini un point du plan. Le milieu suppose de fixer la droite à l'infini : c'est une notion affine.`),
      propo(r`$[0 : 0 : 0]$ est l'origine du plan affine.`, 0, r`Le vecteur nul ne définit aucun point projectif. L'origine est $[1 : 0 : 0]$.`),
      propo(r`L'inversion transforme toute droite en une droite.`, 0, r`Une droite qui ne passe pas par le centre $O$ de l'inversion devient un cercle passant par $O$, privé de ce point.`),
      propo(r`L'image du centre d'un cercle par une inversion est le centre du cercle image.`, 0, r`L'inversion ne conserve pas les milieux : le centre du cercle image est un autre point en général.`),
      propo(r`Étant donné quatre points distincts de $\mathbb{P}^2(\mathbb{R})$, une homographie peut les envoyer sur quatre points distincts quelconques.`, 0, r`Une homographie conserve l'alignement : il faut que trois points parmi quatre ne soient jamais alignés, des deux côtés.`),
      propo(r`La composée de deux homothéties est toujours une homothétie.`, 0, r`Si le produit des rapports vaut $1$, c'est une translation.`)
    ]
  });

  const gprOrdre = () => pick([
    () => preuve('une homographie conserve le birapport', r`$h(x) = \dfrac{ax + b}{cx + d}$ avec $\Delta = ad - bc \neq 0$, et $x_1, x_2, x_3, x_4$ sont quatre réels distincts où $h$ est définie. On veut montrer que $\dfrac{(x_3 - x_1)(x_4 - x_2)}{(x_3 - x_2)(x_4 - x_1)}$ ne change pas quand on remplace chaque $x_i$ par $y_i = h(x_i)$.`, [
      r`Pour deux indices $i$ et $j$, on réduit au même dénominateur : $y_i - y_j = \dfrac{\Delta\,(x_i - x_j)}{(cx_i + d)(cx_j + d)}$.`,
      r`On remplace, avec cette formule, chacune des quatre différences dans le birapport des $y_i$.`,
      r`Dans le quotient obtenu, $\Delta$ figure deux fois en haut et deux fois en bas. Comme $\Delta \neq 0$, il se simplifie.`,
      r`Les facteurs $cx_i + d$ qui restent se simplifient aussi : chaque indice apparaît une fois en haut et une fois en bas.`,
      r`Après ces deux simplifications, il ne reste que le birapport des $x_i$.`
    ], r`une seule formule, celle d'une différence $y_i - y_j$, contient toute la preuve.`),
    () => preuve('image d\'une droite par une inversion', r`$\mathcal{D}$ est une droite qui ne passe pas par $O$. On veut montrer que l'image de tout point de $\mathcal{D}$ par l'inversion de centre $O$ et de puissance $k > 0$ est sur un même cercle passant par $O$.`, [
      r`Soit $H$ le projeté orthogonal de $O$ sur $\mathcal{D}$, et $H'$ son image : $OH \times OH' = k$.`,
      r`Soit $M$ un autre point de $\mathcal{D}$, et $M'$ son image. On a alors $OM \times OM' = OH \times OH'$.`,
      r`Cette égalité s'écrit $\dfrac{OM'}{OH} = \dfrac{OH'}{OM}$. Comme l'angle en $O$ est commun, les triangles $OM'H'$ et $OHM$ sont semblables.`,
      r`Les angles correspondants de ces triangles sont égaux : $\widehat{OM'H'} = \widehat{OHM} = 90°$.`,
      r`Le point $M'$ voit donc $[OH']$ sous un angle droit : il est sur le cercle de diamètre $[OH']$, qui passe par $O$ et ne dépend pas de $M$. Le point $H'$ est lui aussi sur ce cercle.`
    ], r`le projeté orthogonal du centre d'inversion donne le diamètre du cercle image.`),
    () => preuve('trois points fixes imposent l\'identité', r`$h(x) = \dfrac{ax + b}{cx + d}$, avec $ad - bc \neq 0$, fixe trois réels distincts. On veut montrer que $h$ est l'identité.`, [
      r`Si $x$ est un réel fixe, alors $ax + b = x(cx + d)$, c'est-à-dire $cx^2 + (d - a)x - b = 0$.`,
      r`Le polynôme de cette équation, de degré au plus $2$, a donc trois racines distinctes d'après l'hypothèse.`,
      r`Un tel polynôme est nul : $c = 0$, $d = a$ et $b = 0$.`,
      r`On remplace ces valeurs dans $h$ : $h(x) = \dfrac{ax}{a} = x$, où $a \neq 0$ car $ad - bc \neq 0$.`
    ], r`compter les racines d'un polynôme suffit. Cela prouve aussi qu'une homographie est déterminée par trois images.`),
    () => preuve('point fixe unique d\'une application affine', r`$f$ est une application affine du plan, de partie linéaire $L$, et $1$ n'est pas valeur propre de $L$. On veut montrer que $f$ a un point fixe et un seul.`, [
      r`On fixe une origine $O$. Pour tout point $M$, $\overrightarrow{Of(M)} = \overrightarrow{Of(O)} + L(\overrightarrow{OM})$.`,
      r`D'après cette formule, $f(M) = M$ équivaut à $(\text{id} - L)(\overrightarrow{OM}) = \overrightarrow{Of(O)}$.`,
      r`L'application $\text{id} - L$ qui vient d'apparaître est injective, car $1$ n'est pas valeur propre de $L$.`,
      r`Cette application est donc bijective, puisqu'on est en dimension finie.`,
      r`Par bijectivité, l'équation en $\overrightarrow{OM}$ a une seule solution : elle donne l'unique point fixe.`
    ], r`chercher un point fixe revient à résoudre une équation linéaire.`)
  ])();

  const gprFuite = () => {
    const m = rnd(-4, 4, [0]), a = rnd(-6, 6), b = rnd(1, 8); let p; do { p = rnd(-6, 6); } while (m * a + p === b || p === b);
    return exo({
      title: 'Projection centrale : points de fuite', skill: 'Suivre les points à l\'infini dans une projection',
      statement: r`$\pi$ est la projection de centre $S(${a}, ${b})$ de l'axe des abscisses sur la droite $\mathcal{D}$ d'équation $y = ${lin([m, p], ['x', ''])}$ : l'image de $M$ est l'intersection de $(SM)$ et de $\mathcal{D}$.

• Un seul point $U(u, 0)$ de l'axe n'a pas d'image dans le plan affine : son image est à l'infini.

• Un seul point $V$ de $\mathcal{D}$, d'abscisse $v$, est l'image du point à l'infini de l'axe.

**Donner le couple $(u ; v)$.**

*Écrire les nombres non entiers en fraction.*`,
      answer: rep([qa(a * m - b, m), qa(b - p, m)]), placeholder: '(5/2 ; -1)',
      hint1: r`Quand la droite $(SM)$ ne coupe-t-elle pas $\mathcal{D}$ ? Et quelle droite passant par $S$ va vers le point à l'infini de l'axe ?`, hint2: r`$(SU)$ est parallèle à $\mathcal{D}$, et $(SV)$ est parallèle à l'axe des abscisses.`,
      solution: r`**Point $U$.** Son image est à l'infini : $(SU)$ est parallèle à $\mathcal{D}$, donc de pente $${m}$. D'où $\dfrac{${b} - 0}{${a} - u} = ${m}$, soit $u = ${a} - ${pf(b, m)} = ${ff(a * m - b, m)}$.

**Point $V$.** Le point à l'infini de l'axe est la direction horizontale. La droite horizontale passant par $S$ a pour équation $y = ${b}$. Elle coupe $\mathcal{D}$ quand $${lin([m, p], ['x', ''])} = ${b}$, soit $v = ${ff(b - p, m)}$.

Donc $(u ; v) = \left(${ff(a * m - b, m)} ; ${ff(b - p, m)}\right)$. Entre droites projectives, $\pi$ est une bijection : aucun point n'est oublié.`
    });
  };

  const gprSuite = () => {
    let p, q, n, s, A, B, C, D, g, u0; do {
      p = rnd(-4, 5); q = rnd(-4, 5, [p]); s = rnd(2, 5); n = rnd(-s + 1, s - 1, [0]);
      A = p * s - q * n; B = p * q * (n - s); C = s - n; D = p * n - q * s; g = pgcd(pgcd(A, B), pgcd(C, D)); u0 = rnd(-5, 6, [p, q]);
    } while (pgcd(n, s) > 1 || !A || !D);
    [A, B, C, D] = [A, B, C, D].map((x) => x / g);
    { let u = u0; for (let i = 0; i < 40; i++) { const d = C * u + D; if (Math.abs(d) < 1e-9) return gprSuite(); u = (A * u + B) / d; } }
    return exo({
      title: 'Suite homographique : limite et vitesse', skill: 'Linéariser une homographie avec ses points fixes',
      statement: r`On admet que la suite définie par $u_0 = ${u0}$ et $u_{n+1} = h(u_n)$, avec $h(x) = \dfrac{${lin([A, B], ['x', ''])}}{${lin([C, D], ['x', ''])}}$, existe pour tout $n$. L'homographie $h$ a deux points fixes $\alpha$ et $\beta$. Il existe $k$, avec $|k| < 1$, tel que
$$\dfrac{u_{n+1} - \alpha}{u_{n+1} - \beta} = k\,\dfrac{u_n - \alpha}{u_n - \beta}.$$

**Donner le couple $(\alpha ; k)$.** Ce nombre $\alpha$ est la limite de la suite.

*Écrire les nombres non entiers en fraction.*`,
      answer: rep([p, qa(n, s)]), placeholder: '(2 ; -1/3)',
      hint1: r`Résous $h(x) = x$. Laquelle des deux solutions attire la suite ?`, hint2: r`$h(x) - \alpha = h(x) - h(\alpha)$. En réduisant au même dénominateur, on trouve $k = \dfrac{c\beta + d}{c\alpha + d}$, où $cx + d$ est le dénominateur de $h$.`,
      solution: r`**Points fixes.** $h(x) = x$ équivaut à $${lin([C, D - A, -B], ['x^2', 'x', ''])} = 0$, soit $${C === 1 ? '' : C}(x ${pm(-p)})(x ${pm(-q)}) = 0$ : les points fixes sont $${p}$ et $${q}$.

**Rapport.** Pour un point fixe $\gamma$, $h(x) - \gamma = h(x) - h(\gamma) = \dfrac{\Delta\,(x - \gamma)}{(cx + d)(c\gamma + d)}$, avec $cx + d = ${lin([C, D], ['x', ''])}$. En divisant les deux égalités, $\Delta$ et $cx + d$ disparaissent :
$$k = \dfrac{c\beta + d}{c\alpha + d}.$$

En $${p}$, le dénominateur vaut $${C * p + D}$. En $${q}$, il vaut $${C * q + D}$. Pour avoir $|k| < 1$, il faut $\alpha = ${p}$ et $\beta = ${q}$ : $k = ${ff(n, s)}$.

Le quotient $\dfrac{u_n - \alpha}{u_n - \beta}$ est donc une suite géométrique de raison $k$, qui tend vers $0$ : $u_n \to ${p}$. C'est un changement de repère projectif qui envoie $\alpha$ en $0$ et $\beta$ à l'infini.`.replace(/\(x [+-] 0\)/g, 'x')
    });
  };

  const gprPoids = () => {
    const f = () => { let a, b; do { b = rnd(2, 7); a = rnd(1, b - 1); } while (pgcd(a, b) > 1); return [a, b]; };
    const [p, q] = f(), [s, t] = f(), wA = s * p, wB = (q - p) * (t - s), wC = p * (t - s), g = pgcd(pgcd(wA, wB), wC), [a, b, c] = [wA / g, wB / g, wC / g];
    return exo({
      title: 'Point de concours et poids', skill: 'Résoudre un problème de concours avec un barycentre',
      statement: r`$ABC$ est un triangle. $P$ et $Q$ sont définis par $\overrightarrow{BP} = ${ff(p, q)}\,\overrightarrow{BC}$ et $\overrightarrow{CQ} = ${ff(s, t)}\,\overrightarrow{CA}$. Les droites $(AP)$ et $(BQ)$ se coupent en $G$, et la droite $(CG)$ coupe $(AB)$ en $R$.

**Quel est le réel $k$ tel que $\overrightarrow{AR} = k\,\overrightarrow{AB}$ ?**

${REEL}`,
      answer: qa(b, a + b), placeholder: 'Ex. : 3/5',
      hint1: r`Écris $P$ comme barycentre de $B$ et $C$, puis $Q$ comme barycentre de $C$ et $A$. Peux-tu choisir le même poids pour $C$ ?`, hint2: r`Si $G$ est le barycentre de $(A, a)$, $(B, b)$, $(C, c)$, alors $R$ est celui de $(A, a)$ et $(B, b)$, d'où $\overrightarrow{AR} = \dfrac{b}{a + b}\overrightarrow{AB}$.`,
      solution: r`**Poids.** $P$ est le barycentre de $(B, ${q - p})$ et $(C, ${p})$. $Q$ est le barycentre de $(C, ${t - s})$ et $(A, ${s})$.

On multiplie chaque couple de poids par un nombre pour donner le même poids à $C$ : on obtient $(A, ${a})$, $(B, ${b})$, $(C, ${c})$.

**Point $G$.** Par associativité, le barycentre de ces trois points pondérés est sur $(AP)$ et sur $(BQ)$ : c'est $G$. Il est aussi sur la droite qui joint $C$ au barycentre de $(A, ${a})$ et $(B, ${b})$. Ce dernier est donc $R$.

$$\overrightarrow{AR} = \dfrac{${b}}{${a} + ${b}}\,\overrightarrow{AB}, \quad \text{soit } k = ${ff(b, a + b)}.$$

**Contrôle avec le théorème de Ceva.** $\dfrac{BP}{PC} \times \dfrac{CQ}{QA} \times \dfrac{AR}{RB} = ${ff(p, q - p)} \times ${ff(s, t - s)} \times ${ff(b, a)} = 1$.`
    });
  };

  // ===================================================================== L3-NUM : analyse numérique
  const code = (l) => '\n\n```python\n' + l.join('\n') + '\n```\n\n';
  /** Programme aux lignes numérotées en commentaire */
  const numerote = (l) => { const w = Math.max(...l.map((x) => x.length)) + 3; return code(l.map((x, i) => x.padEnd(w) + '# ' + (i + 1))); };
  const numErreur = () => {
    const [bas, haut] = pick([[0.5, 10], [0.2, 8], [0.1, 6], [2, 50], [0.5, 20], [4, 60], [0.25, 12], [1, 45], [0.4, 14], [3, 90]]), K = Math.round(haut / bas), s = pick([1, -1]), mid = rnd(Math.ceil(bas) + 1, haut - 1);
    const vp = melange([bas, haut * s, mid * pick([1, -1])]), e = pick([0.1, 0.2, 0.05, 0.3, 0.02]), v = Math.round(K * e * 1000) / 1000;
    return exo({
      title: 'Conditionnement et erreur sur la solution', skill: 'Majorer l\'effet d\'une erreur sur les données',
      statement: r`On résout $Ax = b$, où $A$ est une matrice symétrique réelle de valeurs propres $${vp.map(dec).join('$, $').replace(/\$, \$([^$]*)$/, '$ et $$$1')}$. Le second membre $b$ est connu avec une erreur relative d'au plus $${dec(e)}\,\%$, en norme euclidienne.

**Quelle majoration, en pourcentage, peut-on garantir pour l'erreur relative sur $x$ ?**`,
      answer: String(v), placeholder: 'Un nombre, sans le symbole %',
      hint1: r`Quel nombre, calculé avec $A$, mesure la façon dont une erreur relative peut grossir ?`, hint2: r`$\dfrac{\|\delta x\|}{\|x\|} \le \kappa_2(A)\,\dfrac{\|\delta b\|}{\|b\|}$. Pour une matrice symétrique, $\kappa_2(A) = \dfrac{\max|\lambda|}{\min|\lambda|}$.`,
      solution: r`$A$ est symétrique : $\|A\|_2$ est la plus grande valeur propre en valeur absolue, et $\|A^{-1}\|_2$ est l'inverse de la plus petite. Donc
$$\kappa_2(A) = \dfrac{${haut}}{${dec(bas)}} = ${K}.$$

L'erreur relative peut être multipliée par $${K}$ au plus : $${K} \times ${dec(e)}\,\% = ${dec(v)}\,\%$.

Cette borne est atteinte pour certains couples $(b, \delta b)$ : on ne peut pas garantir mieux.`
    });
  };

  const numDominante = () => {
    const s = () => rnd(-5, 5, [0]), a = [s(), s()], b = [s(), s()], c = [s(), s()], k = rnd(-3, 3), S = (l) => Math.abs(l[0]) + Math.abs(l[1]), d = S(b) + rnd(1, 3), v = Math.max(S(a) + 1, S(c) + 1 - k);
    if (v + k <= 0) return numDominante();
    return exo({
      title: 'Rendre une matrice à diagonale strictement dominante', skill: 'Tester un critère de convergence',
      statement: r`Soit $m$ un entier positif et $A = ${mat([['m', a[0], a[1]], [b[0], d, b[1]], [c[0], c[1], k ? `m ${pm(k)}` : 'm']])}$.

**Quel est le plus petit $m$ pour lequel $A$ est à diagonale strictement dominante ?** La méthode de Jacobi converge alors pour tout vecteur de départ.`,
      answer: String(v), placeholder: 'Un entier',
      hint1: r`Le critère se vérifie ligne par ligne. Que compares-tu dans chaque ligne ?`, hint2: r`Pour chaque $i$ : $|a_{ii}| > \displaystyle\sum_{j \neq i} |a_{ij}|$, avec une inégalité stricte et des valeurs absolues.`,
      solution: r`• Ligne 1 : $m > ${Math.abs(a[0])} + ${Math.abs(a[1])} = ${S(a)}$.

• Ligne 2 : $${d} > ${Math.abs(b[0])} + ${Math.abs(b[1])} = ${S(b)}$ : c'est toujours vrai.

• Ligne 3 : $${k ? `m ${pm(k)}` : 'm'} > ${Math.abs(c[0])} + ${Math.abs(c[1])} = ${S(c)}$${k ? `, soit $m > ${S(c) - k}$` : ''}.

Il faut donc $m > ${v - 1}$. L'inégalité est stricte : le plus petit entier est $m = ${v}$.

Le critère est suffisant, pas nécessaire : la méthode peut converger pour des valeurs plus petites.`
    });
  };

  const numRayleigh = () => {
    let A, x; const s = () => rnd(-3, 4); do { const [a, b, c, d, e, f] = [s(), s(), s(), s(), s(), s()]; A = [[a, b, c], [b, d, e], [c, e, f]]; x = [rnd(-2, 3), rnd(-2, 3), rnd(-2, 3)]; } while (x.filter(Boolean).length < 2 || new Set(x.map(Math.abs)).size < 2);
    const y = A.map((l) => l.reduce((t, a, j) => t + a * x[j], 0)), num = x.reduce((t, a, i) => t + a * y[i], 0), den = x.reduce((t, a) => t + a * a, 0);
    return exo({
      title: 'Quotient de Rayleigh', skill: 'Estimer une valeur propre',
      statement: r`Soit $A = ${mat(A)}$ et $x = ${mat(x.map((a) => [a]))}$.

**Calculer le quotient de Rayleigh $R(x) = \dfrac{{}^tx\,A\,x}{{}^tx\,x}$.** Il donne une estimation de valeur propre dans la méthode de la puissance itérée.

${REEL}`,
      answer: qa(num, den), placeholder: 'Ex. : 17/6',
      hint1: r`Calcule d'abord le vecteur $Ax$.`, hint2: r`Ensuite, $R(x) = \dfrac{\langle x, Ax \rangle}{\|x\|_2^2}$ : deux produits scalaires suffisent.`,
      solution: r`$Ax = ${mat(y.map((a) => [a]))}$.

$\langle x, Ax \rangle = ${x.map((a, i) => [a, y[i]]).filter(([a]) => a).map(([a, b], i) => `${i ? par(a) : a} \\times ${par(b)}`).join(' + ')} = ${num}$ et $\|x\|_2^2 = ${den}$.

Donc $R(x) = ${num === 0 ? '0' : r`\dfrac{${num}}{${den}}${pgcd(num, den) > 1 ? ` = ${ff(num, den)}` : ''}`}$.

Comme $A$ est symétrique, ce nombre est compris entre la plus petite et la plus grande valeur propre de $A$. Il est exact si $x$ est un vecteur propre.`
    });
  };

  const numPuissance = () => {
    let A, x0, x1, x2; do { A = [[rnd(1, 5), rnd(-2, 4)], [rnd(-2, 4), rnd(1, 5)]]; x0 = pick([[1, 0], [0, 1], [1, 1], [1, -1]]); const m = (x) => A.map((l) => l[0] * x[0] + l[1] * x[1]); x1 = m(x0); x2 = m(x1); } while (!x1[0] || !x2[0] || !A[0][1] || !A[1][0] || x1[0] * x2[1] === x1[1] * x2[0] || (A[0][0] - A[1][1]) ** 2 + 4 * A[0][1] * A[1][0] <= 0);
    return exo({
      title: 'Deux étapes de la puissance itérée', skill: 'Approcher la valeur propre dominante',
      statement: r`Soit $A = ${mat(A)}$ et $x_0 = ${mat(x0.map((a) => [a]))}$. On calcule, sans normaliser, $x_1 = Ax_0$ puis $x_2 = Ax_1$.

On estime la valeur propre dominante par le quotient $\lambda \approx \dfrac{(x_2)_1}{(x_1)_1}$ des premières coordonnées. **Quelle valeur obtient-on ?**

${REEL}`,
      answer: qa(x2[0], x1[0]), placeholder: 'Ex. : 13/4',
      hint1: r`Calcule $x_1$, puis $x_2$, avec deux produits matrice-vecteur. Il est inutile de calculer $A^2$.`, hint2: r`Si $x_k \approx c\,\lambda^kv$, alors le quotient de deux coordonnées successives tend vers $\lambda$.`,
      solution: r`$x_1 = Ax_0 = ${mat(x1.map((a) => [a]))}$ et $x_2 = Ax_1 = ${mat(x2.map((a) => [a]))}$.

L'estimation est $\lambda \approx ${x2[0] % x1[0] || x1[0] < 0 ? r`\dfrac{${x2[0]}}{${x1[0]}}${pgcd(x2[0], x1[0]) > 1 || x1[0] < 0 ? ` = ${ff(x2[0], x1[0])}` : ''}` : x2[0] / x1[0]}$.

Après deux étapes seulement, ce n'est qu'un ordre de grandeur. L'erreur est multipliée à chaque étape par un nombre proche de $\left|\dfrac{\lambda_2}{\lambda_1}\right|$. En pratique, on normalise $x_k$ pour éviter des nombres trop grands.`
    });
  };

  const numRelaxation = () => {
    const [p, q] = [pick([2, 4, 5]), pick([2, 4, 5])], a = rnd(-3, 3, [0]), b = rnd(-3, 3, [0]), f = rnd(-8, 9, [0]), g = rnd(-8, 9), w = pick([1.2, 0.5, 1.5, 0.8, 1.4]), x0 = Math.random() < 0.5 ? [0, 0] : [rnd(-2, 2), rnd(-2, 2)];
    const R4 = (x) => Math.round(x * 1e6) / 1e6 + 0, gx = R4((f - a * x0[1]) / p), x = R4((1 - w) * x0[0] + w * gx), gy = R4((g - b * x) / q), y = R4((1 - w) * x0[1] + w * gy), cst = R4(1 - w);
    if ([x, y].some((t) => String(t).length > 7)) return numRelaxation();
    const pd = (t) => (t < 0 ? `(${dec(t)})` : dec(t));
    return exo({
      title: 'Une étape de relaxation', skill: 'Appliquer la méthode de relaxation',
      statement: r`On résout le système
$$\begin{cases} ${lin([p, a], ['x', 'y'])} = ${f} \\ ${lin([b, q], ['x', 'y'])} = ${g} \end{cases}$$
par la méthode de relaxation (SOR) de paramètre $\omega = ${dec(w)}$, à partir de $(x_0, y_0) = (${x0.join(', ')})$.

**Donner le couple $(x_1 ; y_1)$ obtenu après une étape.**

*Écrire les valeurs exactes, par exemple (1,2 ; -0,35).*`,
      answer: rep([x, y]), placeholder: '(x₁ ; y₁)',
      hint1: r`À chaque ligne, calcule d'abord la valeur que donnerait Gauss-Seidel, puis mélange-la avec l'ancienne valeur.`, hint2: r`$x_1 = (1 - \omega)x_0 + \omega\,\tilde{x}$. Pour la seconde ligne, utilise la valeur $x_1$ que tu viens de calculer.`,
      solution: r`**Première ligne.** Gauss-Seidel donnerait $\tilde{x} = \dfrac{${f} - ${par(a)} \times ${par(x0[1])}}{${p}} = ${dec(gx)}$. Donc
$$x_1 = ${pd(cst)} \times ${par(x0[0])} + ${dec(w)} \times ${pd(gx)} = ${dec(x)}.$$

**Seconde ligne**, avec la nouvelle valeur $x_1$ : $\tilde{y} = \dfrac{${g} - ${par(b)} \times ${pd(x)}}{${q}} = ${dec(gy)}$. Donc
$$y_1 = ${pd(cst)} \times ${par(x0[1])} + ${dec(w)} \times ${pd(gy)} = ${dec(y)}.$$

Avec $\omega = 1$, on retrouverait exactement Gauss-Seidel.`
    });
  };

  const numProgramme = () => {
    const [prog, res, quoi, tr] = pick([
      () => {
        const y0 = rnd(1, 4), n = 3, [e, f, m] = pick([['t - y', (t, y) => t - y, 'y\' = t - y'], ['2 * t + y', (t, y) => 2 * t + y, 'y\' = 2t + y'], ['y - 1', (t, y) => y - 1, 'y\' = y - 1'], ['t * y', (t, y) => t * y, 'y\' = ty'], ['4 - 2 * y', (t, y) => 4 - 2 * y, 'y\' = 4 - 2y']]), h = 0.5;
        let t = 0, y = y0; const l = []; for (let k = 0; k < n; k++) { y = y + h * f(t, y); t += h; l.push(r`• tour ${k + 1} : $y = ${dec(y)}$, puis $t = ${dec(t)}$`); }
        return [[`y = ${y0}`, 't = 0', 'h = 0.5', `for k in range(${n}):`, `    y = y + h * (${e})`, '    t = t + h', 'print(y)'], y, r`C'est la méthode d'Euler explicite pour $${m}$, avec un pas de $${dec(0.5)}$ et $${n}$ étapes. L'ordre des deux lignes compte : $y$ est calculé avec l'ancienne valeur de $t$.`, l];
      },
      () => {
        const N = rnd(2, 60, [4, 9, 16, 25, 36, 49]), a0 = Math.floor(Math.sqrt(N)), n = rnd(3, 4); let a = a0, b = a0 + 1; const l = [];
        for (let k = 0; k < n; k++) { const c = (a + b) / 2; if (c * c > N) b = c; else a = c; l.push(r`• tour ${k + 1} : $c = ${dec(c)}$ et $c^2 ${c * c > N ? '>' : '<'} ${N}$, donc $${c * c > N ? 'b' : 'a'} = ${dec(c)}$`); }
        return [[`a = ${a0}`, `b = ${a0 + 1}`, `for k in range(${n}):`, '    c = (a + b) / 2', `    if c ** 2 > ${N}:`, '        b = c', '    else:', '        a = c', 'print(a)'], a, r`C'est une dichotomie : $a$ est une valeur approchée par défaut de $\sqrt{${N}}$. L'intervalle a pour longueur $\dfrac{1}{2^{${n}}}$ à la fin.`, l];
      },
      () => {
        const p = [rnd(-3, 3, [0]), rnd(-4, 4), rnd(-5, 5), rnd(-6, 6)], x = rnd(-3, 4, [0, 1]); let s = 0; const l = [];
        p.forEach((c, k) => { s = s * x + c; l.push(r`• tour ${k + 1} : $s = ${s}$`); });
        return [[`p = [${p.join(', ')}]`, `x = ${x}`, 's = 0', 'for c in p:', '    s = s * x + c', 'print(s)'], s, r`C'est le schéma de Hörner : il calcule $P(${x})$ pour $P(X) = ${lin(p, ['X^3', 'X^2', 'X', ''])}$, avec une seule multiplication par coefficient.`, l];
      },
      () => {
        const n = rnd(4, 9), l = []; let c = 0; for (let k = 0; k < n - 1; k++) { c += (n - 1 - k) * (n - k); l.push(r`• $k = ${k}$ : la boucle intérieure fait $${n - 1 - k}$ tour${n - 1 - k > 1 ? 's' : ''} et ajoute chaque fois $${n - k}$, donc $c = ${c}$`); }
        return [[`n = ${n}`, 'c = 0', 'for k in range(n - 1):', '    for i in range(k + 1, n):', '        c = c + n - k', 'print(c)'], c, r`Ce programme compte les multiplications et divisions du pivot de Gauss sur la partie matrice, pour une taille $${n}$. Le total est $\dfrac{(n - 1)n(n + 1)}{3}$, de l'ordre de $\dfrac{n^3}{3}$.`, l];
      },
      () => {
        const n = rnd(3, 4), a = rnd(0, 2), [e, f, m] = pick([['x ** 2', (x) => x * x, 'x^2'], ['x ** 2 + 1', (x) => x * x + 1, 'x^2 + 1'], ['x * (4 - x)', (x) => x * (4 - x), 'x(4 - x)'], ['6 - x', (x) => 6 - x, '6 - x']]); let s = 0; const l = [];
        for (let k = 0; k < n; k++) { const x = a + (k + 0.5) * 0.5; s += f(x); l.push(r`• $k = ${k}$ : $x = ${dec(x)}$, puis $s = ${dec(s)}$`); }
        return [[`a = ${a}`, 'h = 0.5', 's = 0', `for k in range(${n}):`, '    x = a + (k + 0.5) * h', `    s = s + ${e.includes(' + ') || e.includes(' - ') && !e.includes('(') ? `(${e})` : e}`, 'print(h * s)'], s / 2, r`C'est la méthode du point milieu pour $\displaystyle\int_{${a}}^{${dec(a + n / 2)}} (${m})\,dx$. Il ne faut pas oublier le facteur $h = ${dec(0.5)}$ de la dernière ligne.`, l];
      }
    ])();
    return exo({
      title: 'Prévoir l\'affichage d\'un programme', skill: 'Suivre l\'exécution d\'un programme de calcul',
      statement: r`On exécute ce programme Python.${code(prog)}**Quelle valeur affiche-t-il ?**`,
      answer: String(res), placeholder: 'Un nombre',
      hint1: r`Fais un tableau avec une colonne par variable et une ligne par tour de boucle.`, hint2: r`Dans une boucle, chaque ligne utilise les valeurs les plus récentes. \`range(n)\` donne les entiers de $0$ à $n - 1$.`.replace(/\\`/g, '`'),
      solution: r`On suit les variables tour par tour :

${tr.join(' ;\n\n')}.

Le programme affiche $${dec(res)}$.

**Ce qu'il fait.** ${quoi}`
    });
  };

  const numTangente = () => {
    let x0, y0, dx, dy; do { x0 = rnd(3, 6); y0 = rnd(2, 6); dx = rnd(1, 3); dy = rnd(1, 5); } while (pgcd(dx, dy) > 1 || y0 * dx % dy === 0 || 1.27 * y0 * dx / dy >= x0 || y0 - dy < -2); // f s'annule en x0 - 1,27 y0/m : ce zéro doit rester sur la figure
    const m = dy / dx, c = m * m / (6 * y0), P = plan(0, 7, -2, 7, 38, 30), f = (x) => y0 + m * (x - x0) + c * (x - x0) ** 2, tg = (x) => y0 + m * (x - x0);
    const cr = []; for (let i = 0; i <= 140; i++) { const x = i / 20; if (f(x) >= -2 && f(x) <= 7 && (y0 <= 4 || x > x0 - 3 * y0 / m)) cr.push([P.X(x), P.Y(f(x))]); }
    const xa = Math.max(0, x0 - (y0 + 2) / m), xb = Math.min(7, x0 + (7 - y0) / m), B = [x0 - dx, y0 - dy];
    const fig = svg(P.w, P.h, `Quadrillage d'unité 1. Courbe bleue de f, qui passe par le point (${x0}, ${y0}). Droite rouge en pointillés : tangente à la courbe en ce point, elle passe aussi par le point (${B[0]}, ${B[1]}).`,
      P.body + ligne(cr, BLUE) + L(P.X(xa), P.Y(tg(xa)), P.X(xb), P.Y(tg(xb)), { c: RED, d: '7 4' }) + dot(P.X(x0), P.Y(y0), BLUE, 5) + dot(P.X(B[0]), P.Y(B[1]), RED, 4));
    return exo({
      title: 'Une étape de Newton lue sur une figure', skill: 'Interpréter la méthode de Newton par la tangente',
      statement: r`On cherche un zéro de $f$ par la méthode de Newton, à partir de $x_0 = ${x0}$. La figure montre la courbe de $f$ et sa tangente au point d'abscisse $${x0}$, qui passe par les deux points marqués.${fig}**Quelle est la valeur exacte de $x_1$ ?**

${REEL}`,
      answer: qa(x0 * dy - y0 * dx, dy), placeholder: 'Ex. : 7/3',
      hint1: r`Où se trouve $x_1$ sur la figure ? Une lecture approchée ne suffit pas : calcule-le.`, hint2: r`$x_1 = x_0 - \dfrac{f(x_0)}{f'(x_0)}$, où $f'(x_0)$ est la pente de la tangente. Lis-la entre les deux points marqués.`,
      solution: r`On lit $f(${x0}) = ${y0}$. La tangente passe par $(${x0}, ${y0})$ et $(${B[0]}, ${B[1]})$ : sa pente est $f'(${x0}) = \dfrac{${y0} - ${par(B[1])}}{${x0} - ${par(B[0])}} = ${ff(dy, dx)}$.

$x_1$ est l'abscisse du point où cette tangente coupe l'axe des abscisses :
$$x_1 = ${x0} - \dfrac{${y0}}{${ff(dy, dx)}} = ${x0} - ${ff(y0 * dx, dy)} = ${ff(x0 * dy - y0 * dx, dy)}.$$

Le zéro de $f$ le plus proche de $x_0$ est un peu à gauche de $x_1$ : ici, la courbe est au-dessus de sa tangente.`
    });
  };

  const numCorriger = () => {
    const [sujet, prog, bugs] = pick([
      [r`cette fonction doit calculer une valeur approchée de $\displaystyle\int_a^b f(x)\,dx$ par la méthode des trapèzes, avec $n$ sous-intervalles`,
        ['def trapezes(f, a, b, n):', '    h = (b - a) / n', '    s = (f(a) + f(b)) / 2', '    for k in range(1, n):', '        s = s + f(a + k * h)', '    return h * s'],
        [[3, '    s = f(a) + f(b)', r`les valeurs aux deux bouts comptent chacune pour moitié`], [4, '    for k in range(0, n):', r`$f(a)$ est déjà compté dans la ligne 3 : la boucle doit commencer à $1$`], [2, '    h = (b - a) / (n - 1)', r`il y a $n$ sous-intervalles, donc le pas est $\frac{b - a}{n}$`], [6, '    return s', r`il manque la largeur $h$ de chaque trapèze`]]],
      [r`cette fonction doit effectuer **une** étape de la méthode de Jacobi pour le système $Ax = b$, à partir du vecteur $x$`,
        ['def jacobi(A, b, x):', '    n = len(b)', '    y = [0] * n', '    for i in range(n):', '        s = 0', '        for j in range(n):', '            if j != i:', '                s = s + A[i][j] * x[j]', '        y[i] = (b[i] - s) / A[i][i]', '    return y'],
        [[3, '    y = x', r`$y$ et $x$ désignent alors la même liste : les nouvelles valeurs remplacent les anciennes pendant le calcul, ce qui donne la méthode de Gauss-Seidel`], [9, '        y[i] = (s - b[i]) / A[i][i]', r`on isole $x_i$ : c'est $b_i$ moins la somme des autres termes, et non l'inverse`], [9, '        y[i] = (b[i] - s) / A[0][0]', r`on divise par le coefficient diagonal de la ligne $i$`], [8, '                s = s + A[j][i] * x[j]', r`la ligne $i$ du système contient les coefficients $a_{ij}$, pas $a_{ji}$`]]],
      [r`cette fonction doit approcher par dichotomie un zéro de $f$, continue sur $[a ; b]$, avec $f(a)$ et $f(b)$ de signes contraires`,
        ['def dichotomie(f, a, b, eps):', '    while b - a > eps:', '        c = (a + b) / 2', '        if f(a) * f(c) <= 0:', '            b = c', '        else:', '            a = c', '    return (a + b) / 2'],
        [[4, '        if f(a) * f(c) > 0:', r`si $f(a)$ et $f(c)$ ont le même signe, le zéro est dans $[c ; b]$ : c'est $a$ qu'il faut remplacer`], [2, '    while b - a < eps:', r`il faut continuer tant que l'intervalle est trop grand. Ici, la boucle ne démarre pas`], [3, '        c = (b - a) / 2', r`$\frac{b - a}{2}$ est la demi-longueur, pas le milieu`]]],
      [r`cette fonction doit effectuer $n$ étapes de la méthode d'Euler explicite, de pas $h$, pour $y' = F(t, y)$`,
        ['def euler(F, t, y, h, n):', '    for k in range(n):', '        y = y + h * F(t, y)', '        t = t + h', '    return y'],
        [[3, '        y = y + F(t, y)', r`l'accroissement de $y$ est la pente multipliée par le pas $h$`], [3, '        y = h * F(t, y)', r`il faut partir de l'ancienne valeur de $y$`], [4, '        t = t * h', r`le temps avance de $h$ à chaque étape : c'est une addition`]]],
      [r`cette fonction doit calculer $P(x)$ par le schéma de Hörner, où la liste \`p\` contient les coefficients de $P$ par degrés **décroissants**`.replace(/\\`/g, '`'),
        ['def horner(p, x):', '    s = p[0]', '    for k in range(1, len(p)):', '        s = s * x + p[k]', '    return s'],
        [[4, '        s = s + x * p[k]', r`c'est la somme déjà calculée qui doit être multipliée par $x$`], [5, '    return s * x', r`le dernier tour de boucle a ajouté le terme constant, donc $s$ vaut déjà $P(x)$`], [2, '    s = 1', r`le calcul doit partir du coefficient dominant`]]]
    ]), [n, faux, why] = pick(bugs), l = prog.slice(); l[n - 1] = faux;
    return exo({
      title: 'Trouver la ligne à corriger dans un programme', skill: 'Vérifier un programme de calcul numérique',
      statement: r`Le numéro de chaque ligne est écrit en commentaire. En principe, ${sujet}. Une seule ligne est fausse.${numerote(l)}**Quel est le numéro de cette ligne ?**`,
      answer: String(n), placeholder: 'Un numéro de ligne',
      hint1: r`Teste le programme à la main sur un cas très simple, dont tu connais le résultat.`, hint2: r`Regarde d'abord l'initialisation, puis les bornes de la boucle, puis la formule, et enfin la valeur renvoyée.`,
      solution: r`L'erreur est à la **ligne ${n}** : ${why}.

Ligne corrigée :
${code([prog[n - 1].trim()])}
Pour trouver ce genre d'erreur, on compare le programme à un calcul fait à la main sur un petit exemple.`
    });
  };

  /** 0.00032 → 3{,}2 \times 10^{-4} */
  const sci = (x) => { let e = Math.floor(Math.log10(x)), m = Math.round(x / 10 ** e * 10) / 10; if (m >= 10) { m /= 10; e++; } return e === 0 ? dec(m) : r`${dec(m)} \times 10^{${e}}`; };
  const numOrdreMethode = () => {
    const p = rnd(1, 4), N0 = pick([5, 10, 20, 50]), q = pick([2, 2, 3, 10]), C = rnd(12, 95) / 10, e0 = C * 10 ** -rnd(1, 3), N = [N0, N0 * q, N0 * q * q], e = N.map((n, i) => e0 / q ** (p * i) * (1 + rnd(-10, 10) / 1000));
    return exo({
      title: 'Ordre d\'une méthode lu sur ses erreurs', skill: 'Mesurer l\'ordre de convergence d\'une méthode',
      statement: r`On teste une méthode numérique sur un problème dont la solution est connue. Avec $N$ sous-intervalles, donc un pas $h$ proportionnel à $\dfrac{1}{N}$, on mesure ces erreurs :

| $N$ | $${mille(N[0])}$ | $${mille(N[1])}$ | $${mille(N[2])}$ |
| --- | --- | --- | --- |
| Erreur | $${sci(e[0])}$ | $${sci(e[1])}$ | $${sci(e[2])}$ |

L'erreur se comporte comme $C\,h^p$. **Quel est l'entier $p$, l'ordre de la méthode ?**`,
      answer: String(p), placeholder: 'Un entier',
      hint1: r`Par combien l'erreur est-elle divisée quand $N$ est multiplié par $${q}$ ?`, hint2: r`Si l'erreur est $C\,h^p$, diviser $h$ par $${q}$ divise l'erreur par $${q}^p$.`,
      solution: r`Quand $N$ est multiplié par $${q}$, le pas $h$ est divisé par $${q}$.

Le quotient $\dfrac{${sci(e[0])}}{${sci(e[1])}}$ est proche de $${mille(q ** p)}$, et le second quotient aussi : l'erreur est divisée par environ $${mille(q ** p)}$.

Or ${p === 1 ? r`$${q} = ${q}^p$ pour $p = 1$` : r`$${mille(q ** p)} = ${q}^{${p}}$`} : la méthode est d'ordre $p = ${p}$.

${['C\'est le comportement de la méthode d\'Euler explicite.', 'C\'est le comportement de la méthode des trapèzes ou de celle du point milieu.', 'Un tel ordre demande une méthode plus élaborée, comme certaines méthodes de Runge-Kutta.', 'C\'est le comportement de la méthode de Simpson, ou de la méthode de Runge-Kutta classique.'][p - 1]}`
    });
  };

  const numJacobi = () => {
    const sym = Math.random() < 0.4; let a, b, c, n, d;
    do { a = rnd(2, 9); c = rnd(2, 9); b = rnd(-6, 6, [0]); [n, d] = sym ? [Math.round(Math.sqrt(a * c)), 1] : [a * c, Math.abs(b)]; } while ((sym && n * n !== a * c) || (!sym && n % d === 0 && Math.random() < 0.6));
    const A = sym ? [[a, 't'], ['t', c]] : pick([[[a, 't'], [b, c]], [[a, b], ['t', c]]]), prod = sym ? 't^2' : lin([b], ['t']);
    return exo({
      title: 'Convergence de Jacobi selon un paramètre', skill: 'Calculer un rayon spectral avec un paramètre',
      statement: r`Pour $t \in \mathbb{R}$, on applique la méthode de Jacobi à un système de matrice $A = ${mat(A)}$.

**Pour quelles valeurs de $t$ la méthode converge-t-elle, quel que soit le vecteur de départ ?**

*Écrire un intervalle, avec des entiers ou des fractions irréductibles, par exemple ]-5/2 ; 5/2[.*`,
      answer: `]${qa(-n, d)};${qa(n, d)}[`, placeholder: ']… ; …[',
      hint1: r`Écris la matrice d'itération $J$, puis cherche ses valeurs propres en fonction de $t$.`, hint2: r`$J$ a une diagonale nulle : ses valeurs propres vérifient $\lambda^2 = \dfrac{a_{12}a_{21}}{a_{11}a_{22}}$. Elles peuvent être complexes, et c'est leur module qui compte.`,
      solution: r`La matrice de Jacobi est $J = ${mat([['0', r`-\frac{${A[0][1]}}{${a}}`], [r`-\frac{${A[1][0]}}{${c}}`, '0']]).replace(/-\\frac\{-(\d+)\}/g, '\\frac{$1}')}$. Son polynôme caractéristique est $\lambda^2 - \dfrac{${prod}}{${a * c}}$.

Les deux valeurs propres, réelles ou imaginaires pures, ont le même module : $\rho(J)^2 = \dfrac{|${prod}|}{${a * c}}$.

La méthode converge pour tout départ si et seulement si $\rho(J) < 1$, donc $|${prod}| < ${a * c}$, soit $|t| < ${ff(n, d)}$.

L'ensemble cherché est $\left]${ff(-n, d)} ; ${ff(n, d)}\right[$. Le critère de la diagonale strictement dominante demanderait ${sym ? r`$|t| < ${Math.min(a, c)}$${a === c ? ' : ici, il donne le même résultat' : ', ce qui est plus restrictif'}` : 'des conditions sur chaque ligne : il est suffisant, mais pas nécessaire'}.`
    });
  };

  const numOmega = () => {
    let A, l, m; do { const a = rnd(1, 9), c = rnd(1, 9), b = rnd(-4, 4, [0]), D = (a - c) ** 2 + 4 * b * b, s = Math.round(Math.sqrt(D)); A = [[a, b], [b, c]]; l = (a + c - s) / 2; m = (a + c + s) / 2; if (s * s !== D) l = 0; } while (l <= 0);
    return exo({
      title: 'Meilleur pas pour le gradient à pas fixe', skill: 'Optimiser un rayon spectral',
      statement: r`Pour résoudre $Ax = b$ avec $A = ${mat(A)}$, symétrique définie positive, on utilise l'itération
$$x_{k+1} = x_k - \alpha\,(Ax_k - b), \quad \alpha > 0.$$

On choisit le pas $\alpha$ qui rend le rayon spectral $\rho$ de la matrice d'itération le plus petit possible. **Donner le couple $(\alpha ; \rho)$.**

*Écrire des fractions irréductibles.*`,
      answer: rep([qa(2, l + m), qa(m - l, l + m)]), placeholder: '(2/7 ; 3/7)',
      hint1: r`La matrice d'itération est $I - \alpha A$. Quelles sont ses valeurs propres, en fonction de celles de $A$ ?`, hint2: r`$\rho = \max\big(|1 - \alpha\lambda_1|, |1 - \alpha\lambda_2|\big)$. Le minimum est atteint quand les deux valeurs absolues sont égales.`,
      solution: r`**Valeurs propres de $A$.** Trace $${l + m}$, déterminant $${l * m}$ : ce sont $\lambda_1 = ${l}$ et $\lambda_2 = ${m}$.

**Rayon spectral.** $I - \alpha A$ a pour valeurs propres $1 - ${lin([l], [r`\alpha`])}$ et $1 - ${lin([m], [r`\alpha`])}$. Quand $\alpha$ augmente à partir de $0$, $|1 - ${lin([l], [r`\alpha`])}|$ diminue d'abord, mais $|1 - ${lin([m], [r`\alpha`])}|$ finit par augmenter. Le meilleur choix est celui où les deux sont égales :
$$1 - ${lin([l], [r`\alpha`])} = ${lin([m], [r`\alpha`])} - 1, \quad \text{d'où } \alpha = \dfrac{2}{${l} + ${m}} = ${ff(2, l + m)}.$$

Alors $\rho = 1 - ${l === 1 ? '' : `${l} \\times `}${ff(2, l + m)} = ${ff(m - l, l + m)}$.

On retrouve $\rho = \dfrac{\kappa_2(A) - 1}{\kappa_2(A) + 1}$ avec $\kappa_2(A) = ${ff(m, l)}$ : plus $A$ est mal conditionnée, plus la méthode est lente.`
    });
  };

  const numJuger = () => juger({
    titre: 'Méthodes numériques : juger des affirmations', competence: 'Connaître les garanties d\'une méthode',
    sujet: r`$A$ est une matrice réelle inversible, et les fonctions sont aussi dérivables que nécessaire.`,
    indice: r`Pour chaque affirmation, cherche un petit exemple : une matrice diagonale, une fonction comme $\arctan$, un polynôme.`,
    vrai: [
      propo(r`Si $A$ est à diagonale strictement dominante, la méthode de Jacobi converge pour tout vecteur de départ.`, 1, r`Dans ce cas $\|J\|_\infty < 1$, donc $\rho(J) < 1$.`),
      propo(r`Multiplier $A$ par $1\,000$ ne change pas son conditionnement.`, 1, r`$\|1\,000A\|$ est multiplié par $1\,000$ et $\|(1\,000A)^{-1}\|$ est divisé par $1\,000$.`),
      propo(r`Si $A$ est orthogonale, alors $\kappa_2(A) = 1$.`, 1, r`$A$ et $A^{-1}$ conservent la norme euclidienne : leur norme subordonnée vaut $1$.`),
      propo(r`La méthode de Simpson est exacte pour tous les polynômes de degré $3$.`, 1, r`Son degré d'exactitude est $3$, un de plus que ce que donne l'interpolation, grâce à la symétrie.`),
      propo(r`$x_{k+1} = Bx_k + c$ peut converger pour tout départ même si $\|B\|_\infty > 1$.`, 1, r`Seul compte $\rho(B) < 1$. Par exemple, $B = \begin{pmatrix} 0 & 5 \\ 0 & 0 \end{pmatrix}$ a un rayon spectral nul.`),
      propo(r`Près d'un zéro simple, l'erreur de la méthode de Newton est à peu près élevée au carré à chaque étape, à une constante près.`, 1, r`C'est la convergence quadratique : le nombre de décimales justes double environ à chaque étape.`)
    ],
    faux: [
      propo(r`Une matrice de déterminant très petit est toujours mal conditionnée.`, 0, r`$10^{-3}I$ a un déterminant minuscule, mais un conditionnement égal à $1$.`),
      propo(r`La méthode de Newton converge quel que soit le point de départ.`, 0, r`Pour $\arctan$, elle diverge si l'on part trop loin de $0$. Le théorème est local.`),
      propo(r`Quand on augmente le nombre de points équidistants, le polynôme d'interpolation d'une fonction $\mathcal{C}^\infty$ converge toujours uniformément vers elle.`, 0, r`C'est le phénomène de Runge : pour $\frac{1}{1 + x^2}$ sur $[-5 ; 5]$, l'écart explose près des bords.`),
      propo(r`Si le résidu $\|b - A\tilde{x}\|$ est petit, alors $\tilde{x}$ est proche de la solution, quelle que soit la matrice.`, 0, r`L'erreur relative peut être $\kappa(A)$ fois plus grande que le résidu relatif.`),
      propo(r`Si la méthode de Jacobi converge pour une matrice, celle de Gauss-Seidel converge aussi.`, 0, r`C'est faux en général : il existe des matrices $3 \times 3$ pour lesquelles seule la méthode de Jacobi converge.`),
      propo(r`Diviser le pas par $2$ divise l'erreur de la méthode des trapèzes par $2$ environ.`, 0, r`L'erreur est de l'ordre de $h^2$ : elle est divisée par $4$ environ.`)
    ]
  });

  const numOrdre = () => pick([
    () => preuve('rôle du conditionnement', r`$A$ est inversible, $Ax = b$ avec $b \neq 0$, et $A(x + \delta x) = b + \delta b$. On veut montrer que $\frac{\|\delta x\|}{\|x\|} \le \|A\|\,\|A^{-1}\|\,\frac{\|\delta b\|}{\|b\|}$.`, [
      r`On soustrait les deux systèmes : $A\,\delta x = \delta b$.`,
      r`On inverse cette relation : $\delta x = A^{-1}\delta b$, donc $\|\delta x\| \le \|A^{-1}\|\,\|\delta b\|$.`,
      r`Il reste à diviser par $\|x\|$, qu'il faut donc minorer. Du premier système, on tire $\|b\| = \|Ax\| \le \|A\|\,\|x\|$.`,
      r`Cette minoration s'écrit $\frac{1}{\|x\|} \le \frac{\|A\|}{\|b\|}$, car $b \neq 0$ et $x \neq 0$.`,
      r`On multiplie membre à membre les majorations de $\|\delta x\|$ et de $\frac{1}{\|x\|}$ : c'est l'inégalité cherchée.`
    ], r`l'inégalité utilise $A^{-1}$ pour majorer l'erreur, et $A$ pour minorer la solution.`),
    () => preuve('Jacobi et diagonale dominante', r`$A$ est à diagonale strictement dominante. On veut montrer que la méthode de Jacobi converge pour tout vecteur de départ.`, [
      r`Les $a_{ii}$ ne sont pas nuls, donc la matrice d'itération $J$ existe. Ses coefficients sont $0$ sur la diagonale et $-\frac{a_{ij}}{a_{ii}}$ ailleurs.`,
      r`Pour la ligne $i$ de cette matrice, la somme des valeurs absolues est $\frac{1}{|a_{ii}|}\sum_{j \neq i} |a_{ij}|$, strictement inférieure à $1$ par hypothèse.`,
      r`On prend le maximum de ces sommes sur toutes les lignes : $\|J\|_\infty < 1$.`,
      r`Le rayon spectral est majoré par cette norme subordonnée, donc $\rho(J) < 1$.`,
      r`Un rayon spectral strictement inférieur à $1$ entraîne la convergence pour tout départ.`
    ], r`une norme facile à calculer suffit souvent à majorer le rayon spectral.`),
    () => preuve('erreur d\'interpolation', r`$f$ est de classe $\mathcal{C}^{\,n+1}$ sur un intervalle $I$, $P$ est le polynôme de degré au plus $n$ qui interpole $f$ en des points distincts $x_0, \dots, x_n$ de $I$, et $\pi(t) = \prod_{i=0}^{n} (t - x_i)$. Pour $x \in I$ distinct des $x_i$, on veut écrire $f(x) - P(x) = \frac{f^{(n+1)}(\xi)}{(n+1)!}\,\pi(x)$, avec $\xi \in I$.`, [
      r`On pose $g(t) = f(t) - P(t) - K\pi(t)$, où la constante $K$ est choisie pour que $g(x) = 0$.`,
      r`Ainsi définie, $g$ s'annule en $x$ et aux $n + 1$ points $x_i$ : elle a au moins $n + 2$ zéros distincts.`,
      r`On applique le théorème de Rolle entre ces zéros, puis entre ceux de $g'$, et ainsi de suite : $g^{(n+1)}$ s'annule en un point $\xi$.`,
      r`Or $P^{(n+1)} = 0$ et $\pi^{(n+1)} = (n+1)!$. L'égalité $g^{(n+1)}(\xi) = 0$ donne donc $K = \frac{f^{(n+1)}(\xi)}{(n+1)!}$.`,
      r`On reporte cette valeur de $K$ dans $g(x) = 0$ : c'est la formule annoncée.`
    ], r`on fabrique une fonction qui a un zéro de trop, puis on utilise le théorème de Rolle.`)
  ])();

  const numPoids = () => {
    const ch = [[0, 1], [1, 4], [1, 3], [1, 2], [2, 3], [3, 4], [1, 1]], V = [[[0, 1], [1, 2], [1, 1]]].map(String); let n, w, den = 1; const h = pick([1, 1, 2, 3]);
    do {
      n = melange(ch).slice(0, 3).sort((a, b) => a[0] / a[1] - b[0] / b[1]);
      const x = n.map(([a, b]) => a * 12 / b); // en douzièmes
      // poids du nœud i : intégrale sur [0 ; 1] du polynôme de Lagrange
      w = x.map((xi, i) => { const [p, q] = x.filter((_, j) => j !== i); return [2 * 144 - 3 * 12 * (p + q) + 6 * p * q, 6 * (xi - p) * (xi - q)]; }).map(([a, b]) => { const g = pgcd(a, b) * Math.sign(b); return [a / g, b / g]; });
    } while (V.includes(String(n)) || w.some(([a, b]) => b > 24 || !a));
    const noeuds = n.map(([a, b]) => { const g = pgcd(a * h, b); return [a * h / g, b / g]; }), po = w.map(([a, b]) => { const g = pgcd(a * h, b); return [a * h / g, b / g]; });
    return exo({
      title: 'Trouver les poids d\'une formule de quadrature', skill: 'Imposer un degré d\'exactitude',
      statement: r`On cherche des réels $\alpha$, $\beta$ et $\gamma$ tels que la formule
$$\int_0^{\,${h}} f(x)\,dx \approx \alpha f\left(${ff(...noeuds[0])}\right) + \beta f\left(${ff(...noeuds[1])}\right) + \gamma f\left(${ff(...noeuds[2])}\right)$$
soit exacte pour tous les polynômes de degré au plus $2$. **Donner le triplet $(\alpha ; \beta ; \gamma)$.**

*Écrire des fractions irréductibles.*`,
      answer: rep(po.map((x) => qa(...x))), placeholder: '(2/3 ; -1/3 ; 2/3)',
      hint1: r`Par linéarité, il suffit que la formule soit exacte pour trois polynômes simples. Lesquels ?`, hint2: r`Écris l'égalité pour $f = 1$, $f = x$ et $f = x^2$ : on obtient un système de trois équations.`,
      solution: r`La formule est linéaire en $f$ : il suffit de la vérifier pour $1$, $x$ et $x^2$.
$$\begin{cases} \alpha + \beta + \gamma = ${h} \\ ${noeuds.map((x, i) => [x, [r`\alpha`, r`\beta`, r`\gamma`][i]]).filter(([x]) => x[0]).map(([x, s]) => `${x[0] === x[1] ? '' : ff(...x) + r`\,`}${s}`).join(' + ')} = ${ff(h * h, 2)} \\ ${noeuds.map((x, i) => [x, [r`\alpha`, r`\beta`, r`\gamma`][i]]).filter(([x]) => x[0]).map(([x, s]) => `${x[0] === x[1] ? '' : ff(x[0] ** 2, x[1] ** 2) + r`\,`}${s}`).join(' + ')} = ${ff(h ** 3, 3)} \end{cases}$$

La résolution donne $\alpha = ${ff(...po[0])}$, $\beta = ${ff(...po[1])}$ et $\gamma = ${ff(...po[2])}$. La solution est unique, car les trois nœuds sont distincts : le déterminant du système est un déterminant de Vandermonde.

**Contrôle.** La somme des poids est bien $${h}$, la longueur de l'intervalle.${po.some(([a]) => a < 0) ? ' Un poids négatif est possible, mais il rend la formule plus sensible aux erreurs d\'arrondi.' : ''}`
    });
  };

  const numStabilite = () => {
    const l = rnd(1, 4), m = rnd(12, 90), p = rnd(-2, 2, [0]), q = rnd(-2, 2), T = pick([1, 2, 5, 10]), P = [[1, p], [q, 1 + p * q]]; // déterminant 1
    const A = [[-l * P[1][1] * P[0][0] + m * P[0][1] * P[1][0], l * P[0][0] * P[0][1] - m * P[0][1] * P[0][0]], [-l * P[1][0] * P[1][1] + m * P[1][1] * P[1][0], l * P[1][0] * P[0][1] - m * P[1][1] * P[0][0]]], N = Math.floor(m * T / 2) + 1;
    return exo({
      title: 'Stabilité de la méthode d\'Euler explicite', skill: 'Choisir un pas qui garantit la stabilité',
      statement: r`Le système différentiel $Y' = AY$, avec $A = ${mat(A)}$, a toutes ses solutions qui tendent vers $0$. On le résout sur $[0 ; ${T}]$ par la méthode d'Euler explicite avec $N$ pas égaux.

On impose que l'itération $Y_{k+1} = (I + hA)Y_k$ soit stable, c'est-à-dire que $Y_k \to 0$ quand $k \to +\infty$ pour tout $Y_0$. **Quel est le plus petit $N$ possible ?**`,
      answer: String(N), placeholder: 'Un entier',
      hint1: r`Cherche les valeurs propres de $A$, avec sa trace et son déterminant. Que deviennent-elles pour $I + hA$ ?`, hint2: r`Il faut $|1 + h\lambda| < 1$ pour **chaque** valeur propre $\lambda$. C'est la plus grande en valeur absolue qui impose le pas.`,
      solution: r`**Valeurs propres de $A$.** La trace vaut $${-l - m}$ et le déterminant $${mille(l * m)}$ : ce sont $${-l}$ et $${-m}$.

**Stabilité.** Les valeurs propres de $I + hA$ sont $1 ${l === 1 ? '- h' : `- ${l}h`}$ et $1 - ${m}h$. Il faut $\rho(I + hA) < 1$, donc $|1 ${l === 1 ? '- h' : `- ${l}h`}| < 1$ et $|1 - ${m}h| < 1$. La seconde condition est la plus forte : $h < ${ff(2, m)}$.

**Nombre de pas.** Avec $h = \dfrac{${T}}{N}$, on obtient $N > \dfrac{${T} \times ${m}}{2} = ${ff(T * m, 2)}$. L'inégalité est stricte : $N = ${N}$.

La composante en $e^{-${m}t}$ disparaît presque tout de suite de la solution exacte, mais elle impose un pas très petit : le problème est **raide**.`
    });
  };

  const numEtapes = () => {
    const [prog, n, sol] = pick([
      () => { const a = rnd(0, 3), L0 = pick([1, 2, 3, 4, 5]), k = rnd(2, 6), eps = 10 ** -k; let n = 0, d = L0; while (d > eps) { d /= 2; n++; }
        const N = (a + rnd(2, 8) / 10 * L0) ** 2;
        return [[`a, b, n = ${a}, ${a + L0}, 0`, `while b - a > ${eps < 1e-4 ? `1e-${k}` : String(eps)}:`, '    c = (a + b) / 2', `    if c ** 2 > ${Math.round(N * 10) / 10}:`, '        b = c', '    else:', '        a = c', '    n = n + 1', 'print(n)'], n,
          r`À chaque tour, la longueur $b - a$ est divisée par $2$, quel que soit le côté choisi. Après $n$ tours, elle vaut $\dfrac{${L0}}{2^n}$.

La boucle s'arrête dès que $\dfrac{${L0}}{2^n} \le 10^{-${k}}$, soit $2^n \ge ${mille(L0 * 10 ** k)}$.

Or $2^{${n - 1}} = ${mille(2 ** (n - 1))}$ et $2^{${n}} = ${mille(2 ** n)}$ : le programme affiche $${n}$.`]; },
      () => { const [p, q] = pick([[1, 2], [1, 3], [2, 3], [3, 4], [1, 4], [2, 5], [3, 5], [1, 5]]), k = rnd(2, 5), E = rnd(1, 9), eps = 10 ** -k; let n = 0, e = E; while (e > eps) { e = p * e / q; n++; }
        const v = (m) => { const x = E * (p / q) ** m; return sci(x); };
        return [[`e, n = ${E}, 0`, `while e > ${eps < 1e-4 ? `1e-${k}` : String(eps)}:`, `    e = ${p === 1 ? '' : `${p} * `}e / ${q}`, '    n = n + 1', 'print(n)'], n,
          r`Ce programme prévoit le nombre d'étapes d'une méthode itérative dont l'erreur, au départ $${E}$, est multipliée par $\rho = ${ff(p, q)}$ à chaque étape. Après $n$ tours, elle vaut $${E === 1 ? '' : `${E} \\times `}\left(${ff(p, q)}\right)^n$.

La boucle s'arrête dès que ce nombre est au plus $10^{-${k}}$, soit $n \ge \dfrac{${k}\ln 10${E === 1 ? '' : ` + \\ln ${E}`}}{-\ln\left(${ff(p, q)}\right)}$.

On trouve $n = ${n}$. En effet, après $${n - 1}$ tours l'erreur vaut environ $${v(n - 1)}$, et après $${n}$ tours environ $${v(n)}$.`]; }
    ])();
    return exo({
      title: 'Nombre de tours d\'une boucle while', skill: 'Prévoir le nombre d\'itérations d\'une méthode',
      statement: r`On exécute ce programme Python.${code(prog)}**Quelle valeur affiche-t-il ?** Il faut raisonner, pas suivre la boucle tour par tour. La calculatrice est permise.`,
      answer: String(n), placeholder: 'Un entier',
      hint1: r`Quelle quantité décide de l'arrêt ? Comment change-t-elle à chaque tour ?`, hint2: r`C'est une suite géométrique : écris sa valeur après $n$ tours, puis l'inégalité qui arrête la boucle.`,
      solution: sol
    });
  };

  // ===================================================================== L3-PROG : programmation linéaire et optimisation
  /** Énoncé d'un programme linéaire en x et y : contraintes [a, b, signe, second membre] */
  const plTexte = (z, cs) => r`$$\max\ Z = ${z} \quad \text{sous} \quad \begin{cases} ${cs.map(([a, b, s, d]) => `${lin([a, b], ['x', 'y'])} ${s} ${d}`).join(r` \\ `)} \\ x \ge 0,\; y \ge 0 \end{cases}$$`;
  /** Deux contraintes qui se coupent en un sommet entier S, de pentes croissantes a/b */
  const deuxContraintes = (max = 6) => {
    let a, b, S; do { a = [rnd(1, 5), rnd(1, 5)]; b = [rnd(1, 5), rnd(1, 5)]; S = [rnd(1, max), rnd(1, max)]; } while (a[0] * b[1] >= b[0] * a[1] || pgcd(...a) > 1 || pgcd(...b) > 1);
    return { a, b, S, ra: a[0] * S[0] + a[1] * S[1], rb: b[0] * S[0] + b[1] * S[1] };
  };
  const progBases = () => {
    const n = rnd(2, 5), m = rnd(2, 6), v = binom(n + m, m);
    return exo({
      title: 'Majorer le nombre de sommets', skill: 'Compter les bases d\'un programme linéaire',
      statement: r`Un programme linéaire a $${n}$ variables positives et $${m}$ contraintes de la forme $\,{}^ta_i\,x \le b_i$. On le met sous forme standard en ajoutant une variable d'écart par contrainte.

Une base s'obtient en choisissant $${m}$ variables parmi toutes les variables. **Quel est le nombre de choix possibles ?** Ce nombre majore le nombre de sommets du polyèdre des contraintes.`,
      answer: String(v), placeholder: 'Un entier',
      hint1: r`Combien de variables y a-t-il en tout, une fois les variables d'écart ajoutées ?`, hint2: r`On choisit sans ordre : c'est un coefficient binomial.`,
      solution: r`Il y a $${m}$ variables d'écart, donc $${n} + ${m} = ${n + m}$ variables en tout. Une base en contient $${m}$, une par contrainte.

Le nombre de choix est $\dbinom{${n + m}}{${m}} = ${v}$.

Certains choix donnent une matrice non inversible ou une solution avec une coordonnée négative : il y a souvent bien moins de sommets. Mais ce nombre reste fini, et c'est ce qui permet au simplexe de s'arrêter.`
    });
  };

  const progRapports = () => {
    let a, b, q, k; do { a = Array.from({ length: 4 }, () => rnd(-4, 6)); b = a.map(() => rnd(1, 24)); q = a.map((x, i) => (x > 0 ? b[i] / x : Infinity)); k = q.indexOf(Math.min(...q)); } while (a.filter((x) => x > 0).length < 2 || !a.some((x) => x < 0) || q.filter((x) => x === q[k]).length > 1);
    return exo({
      title: 'Test des rapports', skill: 'Choisir la variable sortante du simplexe',
      statement: r`Au cours de l'algorithme du simplexe, les variables de base s'expriment ainsi en fonction de la variable entrante $x_1$, les autres variables hors base restant nulles :
$$\begin{cases} ${b.map((d, i) => `s_${i + 1} = ${lin([d, -a[i]], ['', 'x_{1}'])}`).join(r` \\ `)} \end{cases}$$

**Quelle est la plus grande valeur que l'on peut donner à $x_1$ ?**

${REEL}`,
      answer: qa(b[k], a[k]), placeholder: 'Ex. : 7/2',
      hint1: r`Toutes les variables doivent rester positives. Lesquelles diminuent quand $x_1$ augmente ?`, hint2: r`Seules les lignes où $x_1$ a un coefficient négatif limitent $x_1$. Pour chacune, cherche quand la variable s'annule, puis prends la plus petite valeur.`,
      solution: r`${b.map((d, i) => r`• $s_${i + 1} \ge 0$ : ${a[i] > 0 ? `il faut $x_1 \\le ${ff(d, a[i])}$` : a[i] < 0 ? `$s_${i + 1}$ augmente avec $x_1$, donc il n'y a aucune limite` : `$s_${i + 1}$ ne dépend pas de $x_1$, donc il n'y a aucune limite`}.`).join('\n\n')}

La condition la plus forte vient de $s_${k + 1}$ : la plus grande valeur est $x_1 = ${ff(b[k], a[k])}$. La variable $s_${k + 1}$ s'annule et sort de la base.

Un rapport calculé avec un coefficient du mauvais signe n'aurait aucun sens : il ne faut jamais le retenir.`
    });
  };

  const progDual = () => {
    const n = 3, base = rnd(1, 3), num = [1, 2, 3].map((i) => (i === base ? 0 : 1)), y = num.map((t) => { if (!t) return [0, 1]; const d = rnd(1, 5), a = rnd(1, 9), g = pgcd(a, d); return [a / g, d / g]; }), Z = rnd(20, 180);
    const hors = [1, 2, 3].filter((i) => i !== base);
    return exo({
      title: 'Lire la solution duale à la fin du simplexe', skill: 'Lire les prix marginaux dans la dernière expression de Z',
      statement: r`Un programme linéaire a deux variables $x_1, x_2$ et trois contraintes de type $\le$, de variables d'écart $s_1$, $s_2$ et $s_3$. À la fin de l'algorithme du simplexe, on obtient
$$Z = ${Z} ${hors.map((i) => `- ${y[i - 1][0] === y[i - 1][1] ? '' : ff(...y[i - 1]) + r`\,`}s_${i}`).join(' ')}.$$

**Donner la solution optimale $(y_1 ; y_2 ; y_3)$ du programme dual.**

*Écrire les nombres non entiers en fraction.*`,
      answer: rep(y.map((t) => qa(...t))), placeholder: '(1/2 ; 0 ; 3)',
      hint1: r`Chaque contrainte a une variable d'écart et une variable duale. Quel lien y a-t-il entre les deux à l'optimum ?`, hint2: r`$y_i$ est l'opposé du coût réduit de $s_i$. Une variable d'écart absente de l'expression a un coût réduit nul.`,
      solution: r`À l'optimum, $y_i$ est l'opposé du coefficient de $s_i$ dans $Z$.

${hors.map((i) => r`• $s_${i}$ a pour coefficient $${ff(-y[i - 1][0], y[i - 1][1])}$ : $y_${i} = ${ff(...y[i - 1])}$.`).join('\n\n')}

• $s_${base}$ n'apparaît pas : elle est dans la base, donc $y_${base} = 0$. La contrainte $${base}$ n'est pas saturée en général, et en desserrer le second membre ne rapporte rien.

Ces nombres sont les prix marginaux : une petite augmentation du second membre $b_i$ augmente l'optimum $${Z}$ de $y_i$ par unité.`
    });
  };

  const progFigure = () => {
    let V, c, z, k; const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    do {
      V = [[0, 0], [rnd(3, 7), 0], [rnd(3, 8), rnd(1, 4)], [rnd(1, 6), rnd(3, 6)], [0, rnd(2, 6)]]; c = [rnd(1, 5), rnd(1, 5)]; z = V.map((p) => c[0] * p[0] + c[1] * p[1]); k = z.indexOf(Math.max(...z));
    } while (V.some((p, i) => cr(p, V[(i + 1) % 5], V[(i + 2) % 5]) <= 0) || z.filter((t) => t === z[k]).length > 1 || Math.random() < 0.6 && (k === 1 || k === 4));
    const P = plan(0, 8, 0, 7, 38, 34), fig = svg(P.w, P.h, `Repère, quadrillage d'unité 1. Polygone des contraintes, bleu, de sommets ${points(V)}.`, P.body + polygone(V.map(([x, y]) => [P.X(x), P.Y(y)]), BLUE) + V.map(([x, y]) => dot(P.X(x), P.Y(y), BLUE, 4)).join(''));
    const Z = lin(c, ['x', 'y']);
    return exo({
      title: 'Optimum lu sur le polygone des contraintes', skill: 'Résoudre graphiquement un programme linéaire',
      statement: r`Voici le polygone des points admissibles d'un programme linéaire. On veut rendre maximale la fonction $Z = ${Z}$ sur ce polygone.${fig}**En quel point $(x ; y)$ le maximum est-il atteint ?**`,
      answer: rep(V[k]), placeholder: '(x ; y)',
      hint1: r`Un programme linéaire qui a une solution optimale en a une en un sommet. Combien de points faut-il tester ?`, hint2: r`Fais glisser une droite de la forme $${Z} = z$ quand $z$ augmente : le dernier point touché est l'optimum. Vérifie en calculant $Z$ aux sommets voisins.`,
      solution: r`Le polygone est borné et non vide : le maximum existe, et il est atteint en un sommet. On calcule $Z$ en chaque sommet :

| Sommet | ${V.map((p) => `$${cpl(p)}$`).join(' | ')} |
| --- | ${V.map(() => '---').join(' | ')} |
| $Z$ | ${z.map((t) => `$${t}$`).join(' | ')} |

La plus grande valeur est $${z[k]}$, atteinte seulement en $${cpl(V[k])}$.

Le sommet le plus haut ou le plus à droite n'est pas toujours le bon : c'est la direction de $(${c.join(', ')})$ qui décide.`
    });
  };

  const progPivot = () => {
    let A, b, c, i; do { A = [[rnd(1, 5), rnd(-2, 5)], [rnd(1, 5), rnd(-2, 5)]]; b = [rnd(4, 24), rnd(4, 24)]; c = [rnd(3, 9), rnd(1, 9)]; i = b[0] * A[1][0] < b[1] * A[0][0] ? 0 : 1; } while (b[0] * A[1][0] === b[1] * A[0][0] || c[1] > c[0] || !A[0][1] || !A[1][1] || c[1] * A[i][0] === c[0] * A[i][1]);
    const p = A[i][0], q = A[i][1], n = c[1] * p - c[0] * q;
    return exo({
      title: 'Effectuer un pivot complet', skill: 'Changer de base dans le simplexe',
      statement: r`On maximise $Z = ${lin(c, ['x_{1}', 'x_2'])}$. Avec les variables d'écart, on part de
$$\begin{cases} s_1 = ${lin([b[0], -A[0][0], -A[0][1]], ['', 'x_{1}', 'x_2'])} \\ s_2 = ${lin([b[1], -A[1][0], -A[1][1]], ['', 'x_{1}', 'x_2'])} \end{cases}$$

On fait entrer $x_1$ dans la base. La variable d'écart $s$ qui s'annule la première en sort. Après ce pivot, on écrit $Z = z_0 + \alpha\,x_2 + \beta\,s$. **Donner le triplet $(z_0 ; \alpha ; \beta)$.**

*Écrire les nombres non entiers en fraction.*`,
      answer: rep([qa(c[0] * b[i], p), qa(n, p), qa(-c[0], p)]), placeholder: '(15 ; 1/2 ; -3/2)',
      hint1: r`Compare les rapports pour savoir si c'est $s_1$ ou $s_2$ qui sort.`, hint2: r`Dans la ligne de la variable sortante, isole $x_1$, puis remplace $x_1$ dans l'expression de $Z$.`,
      solution: r`**Variable sortante.** $s_1$ s'annule pour $x_1 = ${ff(b[0], A[0][0])}$ et $s_2$ pour $x_1 = ${ff(b[1], A[1][0])}$. La plus petite valeur est la seconde limite atteinte en premier : c'est $s_${i + 1}$ qui sort.

**Pivot.** On isole $x_1$ : $x_1 = ${p === 1 ? `${lin([b[i], -q], ['', 'x_2'])} - s_${i + 1}` : `\\dfrac{${lin([b[i], -q], ['', 'x_2'])} - s_${i + 1}}{${p}}`}$.

**Substitution.** $Z = ${c[0]}x_1 + ${lin([c[1]], ['x_2'])}$ devient
$$Z = ${ff(c[0] * b[i], p)} + \left(${c[1]} - ${ff(c[0], p)} \times ${par(q)}\right)x_2 - ${c[0] === p ? '' : ff(c[0], p) + r`\,`}s_${i + 1}.$$

Donc $(z_0 ; \alpha ; \beta) = \left(${ff(c[0] * b[i], p)} ; ${ff(n, p)} ; ${ff(-c[0], p)}\right)$.

${n > 0 ? r`Comme $\alpha > 0$, la solution n'est pas encore optimale : on ferait ensuite entrer $x_2$.` : r`Tous les coûts réduits sont négatifs : la solution obtenue, avec $x_2 = 0$, est optimale.`}`.replace('La plus petite valeur est la seconde limite atteinte en premier : c\'est', 'La plus petite de ces deux valeurs décide : c\'est')
    });
  };

  const progAdmissible = () => {
    const A = [[rnd(1, 4), rnd(1, 4)], [rnd(1, 4), rnd(1, 4)]], c = [rnd(3, 9), rnd(3, 9)], b = [rnd(4, 20), rnd(4, 20)], bon = (y) => y.every((t) => t >= 0) && c.every((d, j) => A[0][j] * y[0] + A[1][j] * y[1] >= d);
    const tous = []; for (let i = -1; i <= 6; i++) for (let j = -1; j <= 6; j++) tous.push([i, j]);
    const V = melange(tous.filter((y) => bon(y) && y[0] + y[1] < 8)), F = melange(tous.filter((y) => !bon(y) && y[0] + y[1] > 0 && (Math.min(...y) >= 0 ? c.some((d, j) => A[0][j] * y[0] + A[1][j] * y[1] >= d - 3) : c.every((d, j) => A[0][j] * y[0] + A[1][j] * y[1] >= d)))), v = rnd(1, 3);
    if (V.length < 3 || F.length < 3) return progAdmissible();
    return G._multiQuestion({
      titre: 'Points admissibles du dual', competence: 'Vérifier l\'admissibilité dans le programme dual',
      sujet: r`On considère le programme linéaire
${plTexte(lin(c, ['x', 'y']), [[...A[0], r`\le`, b[0]], [...A[1], r`\le`, b[1]]])}
Une proposition est juste si le couple $(y_1, y_2)$ est admissible pour le programme **dual**.`,
      indice: r`Écris d'abord le dual : une variable par contrainte du primal, une contrainte par variable du primal.`, indice2: r`Les contraintes du dual sont $\,{}^tA\,y \ge c$ et $y \ge 0$ : ce sont les **colonnes** de $A$ qui servent.`,
      propositions: [...V.slice(0, v).map((y) => [y, 1]), ...F.slice(0, 4 - v).map((y) => [y, 0])].map(([y, ok]) => {
        const l = c.map((d, j) => A[0][j] * y[0] + A[1][j] * y[1]), neg = y.some((t) => t < 0), k = l.findIndex((t, j) => t < c[j]);
        return propo(`$(y_1, y_2) = (${y.join(', ')})$`, ok, ok ? r`Les contraintes $${lin([A[0][0], A[1][0]], ['y_1', 'y_2'])} \ge ${c[0]}$ et $${lin([A[0][1], A[1][1]], ['y_1', 'y_2'])} \ge ${c[1]}$ sont vérifiées, avec $${l[0]}$ et $${l[1]}$. Donc $${b[0] * y[0] + b[1] * y[1]}$ majore $Z$.` : neg ? r`Une variable duale est négative : on ne peut pas multiplier une inégalité $\le$ par un nombre négatif sans la retourner.` : r`La contrainte $${lin([A[0][k], A[1][k]], ['y_1', 'y_2'])} \ge ${c[k]}$ n'est pas vérifiée : on trouve $${l[k]}$.`);
      })
    });
  };

  const progParametre = () => {
    const { a, b, ra, rb } = deuxContraintes(), i = rnd(0, 1), l = [a, b][i], k = rnd(1, 9), px = Math.random() < 0.5;
    return exo({
      title: 'Paramètre donnant une infinité d\'optimums', skill: 'Reconnaître un objectif parallèle à une contrainte',
      statement: r`Soit $m > 0$. On considère le programme linéaire
${plTexte(px ? `m\\,x + ${lin([k], ['y'])}` : `${lin([k], ['x'])} + m\\,y`, [[...a, r`\le`, ra], [...b, r`\le`, rb]])}
On admet que chacune des deux contraintes porte un côté du polygone.

**Pour quelle valeur de $m$ tous les points du côté porté par la ${i ? 'seconde' : 'première'} contrainte sont-ils optimaux ?**

${REEL}`,
      answer: px ? qa(k * l[0], l[1]) : qa(k * l[1], l[0]), placeholder: 'Ex. : 9/2',
      hint1: r`Que vaut $Z$ le long de ce côté, si tous ses points sont optimaux ?`, hint2: r`$Z$ doit être constante sur le côté : la droite $Z = z$ est parallèle à la droite de la contrainte. Les coefficients sont alors proportionnels.`,
      solution: r`Tous les points du côté donnent la même valeur de $Z$. Les droites $Z = z$ sont donc parallèles à la droite $${lin(l, ['x', 'y'])} = ${i ? rb : ra}$ : les coefficients sont proportionnels.
$$\dfrac{${px ? 'm' : k}}{${l[0]}} = \dfrac{${px ? k : 'm'}}{${l[1]}}, \quad \text{d'où } m = ${px ? ff(k * l[0], l[1]) : ff(k * l[1], l[0])}.$$

**Vérification.** Pour cette valeur, $Z = ${px ? ff(k, l[1]) : ff(k, l[0])}\,(${lin(l, ['x', 'y'])})$. La contrainte donne donc $Z \le ${ff(k * (i ? rb : ra), px ? l[1] : l[0])}$, avec égalité exactement sur ce côté.

Dans le simplexe, cela se voit à un coût réduit nul pour une variable hors base.`
    });
  };

  const progDiagnostic = () => {
    const O = [r`Il a une seule solution optimale`, r`Il a une infinité de solutions optimales`, r`$Z$ n'est pas majorée : il n'y a pas de maximum`, r`Aucun point ne vérifie toutes les contraintes`], le = r`\le`, ge = r`\ge`;
    const p = rnd(1, 4), q = rnd(1, 4), a = rnd(1, 8), b = rnd(1, 8), k = rnd(1, 3), coin = [[-p, 1, le, a], [1, -q, le, b]];
    const [t, z, cs, why] = pick([
      () => { const u = rnd(2, 5), v = rnd(2, 5), s = p * u + q * v, d = s - rnd(1, 3); return [3, [rnd(1, 6), rnd(1, 6)], melange([[p, q, le, d], [1, 0, ge, u], [0, 1, ge, v]]), r`Si $x \ge ${u}$ et $y \ge ${v}$, alors $${lin([p, q], ['x', 'y'])} \ge ${s}$, ce qui dépasse $${d}$. Les contraintes sont incompatibles.`]; },
      () => [2, [rnd(1, 5), rnd(1, 5)], coin, r`Pour tout $t \ge 0$, le point $(t, t)$ est admissible : $${lin([-p, 1], ['t', 't'])} \le ${a}$ et $${lin([1, -q], ['t', 't'])} \le ${b}$, car les membres de gauche sont négatifs ou nuls. Or $Z$ tend vers $+\infty$ le long de ces points.`],
      () => { const e = rnd(1, 3); return [0, [k, -k * (q + e)], coin, r`Le domaine n'est pas borné, mais cela ne suffit pas pour que $Z$ le soit. D'après la seconde contrainte, $x \le ${lin([b, q], ['', 'y'])}$, donc $Z \le ${lin([k * b, -k * e], ['', 'y'])} \le ${k * b}$. L'égalité demande $y = 0$ et $x = ${b}$ : un seul point.`]; },
      () => [1, [k, -k * q], coin, r`$Z = ${k === 1 ? '' : k + r`\,`}(${lin([1, -q], ['x', 'y'])})$ : la seconde contrainte donne $Z \le ${k * b}$, avec égalité pour tous les points $\left(${lin([b, q], ['', 'y'])},\, y\right)$, qui sont admissibles pour $y \ge 0$.`],
      () => { const u = rnd(1, 5), v = rnd(1, 5), d = p * u + q * v, U = u + rnd(1, 4); return [1, [k * p, k * q], [[p, q, le, d], [1, 0, le, U]], r`$Z = ${k === 1 ? '' : k + r`\,`}(${lin([p, q], ['x', 'y'])})$ : la première contrainte donne $Z \le ${k * d}$, avec égalité sur tout un côté du polygone, qui contient par exemple $(${u}, ${v})$ et $\left(0, ${ff(d, q)}\right)$.`]; },
      () => { const e = rnd(1, 4), f = rnd(1, 4); return [0, [e, f], [[1, 0, le, a], [0, 1, le, b], [1, 1, le, a + b + rnd(1, 3)]], r`Les deux premières contraintes donnent $Z \le ${e * a + f * b}$, avec égalité seulement pour $x = ${a}$ et $y = ${b}$. Ce point vérifie la troisième contrainte : c'est l'unique optimum.`]; }
    ])();
    return qcm({
      title: 'Diagnostiquer un programme linéaire', skill: 'Distinguer les quatre issues possibles',
      statement: r`On considère le programme linéaire
${plTexte(lin(z, ['x', 'y']), cs)}
**Quelle affirmation décrit ce programme ?**`,
      options: [O[t], ...O.filter((_, i) => i !== t)],
      explanations: ['', ...O.map((_, i) => (t === 3 ? r`Avant de parler d'optimum, cherche un point qui vérifie toutes les contraintes à la fois. En trouves-tu un ?`
        : i === 3 ? r`Teste l'origine : $(0, 0)$ vérifie-t-elle toutes les contraintes ?`
        : t === 2 ? r`Regarde d'abord si $Z$ peut augmenter sans fin : essaie les points $(t, t)$ avec $t$ de plus en plus grand.`
        : [r`Compare les coefficients de $Z$ avec ceux des contraintes : $Z$ peut-elle garder la même valeur tout le long d'un côté du domaine ?`, r`Il faudrait que $Z$ soit constante sur tout un côté du domaine. Compare ses coefficients avec ceux des contraintes atteintes à l'optimum.`, r`Cherche à majorer $Z$ à l'aide des contraintes : y a-t-il un nombre qu'elle ne peut pas dépasser ?`][i])).filter((_, i) => i !== t)],
      hint1: r`Fais un dessin rapide. Le domaine est-il vide ? Est-il borné ?`, hint2: r`Un domaine non borné n'empêche pas forcément un maximum : regarde si $Z$ augmente dans les directions qui partent à l'infini.`,
      solution: r`**${O[t]}.** ${why}`
    });
  };

  const progMarginal = () => {
    const { a, b, S, ra, rb } = deuxContraintes(); let y1, y2, c; const D = a[0] * b[1] - a[1] * b[0]; // négatif
    let n = 0; do { c = [rnd(1, 9), rnd(1, 9)]; y1 = c[0] * b[1] - c[1] * b[0]; y2 = a[0] * c[1] - a[1] * c[0]; n++; } while ((y1 >= 0 || y2 >= 0) && n < 200);
    if (y1 >= 0 || y2 >= 0) return progMarginal();
    return exo({
      title: 'Prix marginaux de deux ressources', skill: 'Calculer la solution duale par les écarts complémentaires',
      statement: r`Un atelier fabrique $x$ lots d'un produit A et $y$ lots d'un produit B. Le bénéfice est $Z$, en centaines d'euros. Les deux contraintes viennent des heures disponibles sur deux machines :
${plTexte(lin(c, ['x', 'y']), [[...a, r`\le`, ra], [...b, r`\le`, rb]])}
L'optimum est atteint en $(x, y) = (${S.join(', ')})$, où les deux machines sont pleinement utilisées.

**Donner le couple $(y_1 ; y_2)$ des prix marginaux, c'est-à-dire le gain sur $Z$ pour une petite augmentation d'une heure de chaque machine.**

*Écrire les nombres non entiers en fraction.*`,
      answer: rep([qa(y1, D), qa(y2, D)]), placeholder: '(1/3 ; 4/3)',
      hint1: r`Les prix marginaux sont les solutions du programme dual. À l'optimum, $x > 0$ et $y > 0$ : que disent les écarts complémentaires ?`, hint2: r`Comme $x$ et $y$ sont strictement positifs, les deux contraintes du dual sont des égalités : résous $\,{}^tA\,\begin{pmatrix} y_1 \\ y_2 \end{pmatrix} = c$.`,
      solution: r`Comme $x > 0$ et $y > 0$ à l'optimum, les écarts complémentaires imposent l'égalité dans les deux contraintes du dual :
$$\begin{cases} ${lin([a[0], b[0]], ['y_1', 'y_2'])} = ${c[0]} \\ ${lin([a[1], b[1]], ['y_1', 'y_2'])} = ${c[1]} \end{cases}$$

La résolution donne $y_1 = ${ff(y1, D)}$ et $y_2 = ${ff(y2, D)}$. Ces nombres sont positifs : la solution duale est admissible, ce qui confirme que le point est optimal.

**Contrôle par dualité forte.** $${ra} \times ${ff(y1, D)} + ${rb} \times ${ff(y2, D)} = ${c[0] * S[0] + c[1] * S[1]}$, et $Z(${S.join(', ')}) = ${c[0] * S[0] + c[1] * S[1]}$.

Ce prix n'est valable que pour de petites variations, tant que les deux mêmes contraintes restent saturées à l'optimum.`
    });
  };

  const progJuger = () => juger({
    titre: 'Simplexe et dualité : juger des affirmations', competence: 'Connaître les résultats de la programmation linéaire',
    sujet: r`$(P)$ est un programme linéaire de maximisation, et $(D)$ est son dual.`,
    indice: r`Pour chaque affirmation, essaie un programme à une ou deux variables, facile à dessiner.`,
    vrai: [
      propo(r`Si $(P)$ a une solution optimale et si son domaine a des sommets, alors un sommet est optimal.`, 1, r`C'est le théorème qui justifie le simplexe : on peut se limiter aux sommets.`),
      propo(r`Si $x$ est admissible pour $(P)$ et $y$ pour $(D)$, avec la même valeur, alors les deux sont optimaux.`, 1, r`Par dualité faible, chaque valeur du dual majore chaque valeur du primal. L'égalité interdit toute amélioration.`),
      propo(r`Si $(P)$ n'est pas majoré, alors $(D)$ n'a aucun point admissible.`, 1, r`Un point admissible du dual donnerait un majorant de $Z$, d'après la dualité faible.`),
      propo(r`L'ensemble des solutions optimales de $(P)$ est convexe.`, 1, r`C'est l'intersection du domaine avec l'ensemble d'équation $Z = z^{\ast}$. Tous deux sont convexes.`),
      propo(r`Si une contrainte de $(P)$ n'est pas saturée à l'optimum, sa variable duale est nulle.`, 1, r`C'est un écart complémentaire : le produit de l'écart et de la variable duale est nul.`),
      propo(r`Avec la règle de Bland, l'algorithme du simplexe s'arrête toujours.`, 1, r`Cette règle empêche de cycler sur des bases dégénérées, et il n'y a qu'un nombre fini de bases.`)
    ],
    faux: [
      propo(r`Si le domaine de $(P)$ n'est pas borné, alors $Z$ n'est pas majorée.`, 0, r`Pour $\max(-x)$ avec $x \ge 0$, le domaine n'est pas borné, et le maximum est $0$.`),
      propo(r`Une solution optimale est toujours unique.`, 0, r`Si $Z$ est parallèle à un côté du polygone, tout ce côté peut être optimal.`),
      propo(r`Si $(P)$ n'a aucun point admissible, alors $(D)$ n'est pas minoré.`, 0, r`Il se peut aussi que $(D)$ n'ait aucun point admissible.`),
      propo(r`Toute solution optimale de $(P)$ est un sommet du domaine.`, 0, r`S'il y a plusieurs solutions optimales, les points situés entre deux d'entre elles le sont aussi, sans être des sommets.`),
      propo(r`Augmenter le second membre d'une contrainte $\le$ augmente toujours strictement l'optimum.`, 0, r`Si la contrainte n'est pas saturée, l'optimum ne change pas : son prix marginal est nul.`),
      propo(r`À chaque pivot du simplexe, la valeur de $Z$ augmente strictement.`, 0, r`Sur une base dégénérée, la variable entrante peut prendre la valeur $0$ : $Z$ ne change pas.`)
    ]
  });

  const progOrdre = () => pick([
    () => preuve('dualité faible', r`$x$ est admissible pour $\max\,{}^tc\,x$, $Ax \le b$, $x \ge 0$, et $y$ est admissible pour $\min\,{}^tb\,y$, $\,{}^tA\,y \ge c$, $y \ge 0$. On veut montrer que $\,{}^tc\,x \le {}^tb\,y$.`, [
      r`Comme $y$ est admissible pour le dual, $c \le {}^tA\,y$. On multiplie par $x \ge 0$ : $\,{}^tc\,x \le {}^t({}^tA\,y)\,x$.`,
      r`On transpose le membre de droite de cette inégalité : c'est ${'$'}\,{}^ty\,(Ax)$.`,
      r`On utilise alors l'admissibilité de $x$ pour majorer $Ax$ par $b$. Comme $y \ge 0$, on obtient $\,{}^ty\,(Ax) \le {}^ty\,b$.`,
      r`On enchaîne les deux inégalités : $\,{}^tc\,x \le {}^ty\,(Ax) \le {}^ty\,b = {}^tb\,y$.`
    ], r`chaque contrainte de signe sert une fois : $x \ge 0$ pour la première inégalité, $y \ge 0$ pour la seconde.`, r`La première étape utilise la contrainte du dual.`),
    () => preuve('critère d\'arrêt du simplexe', r`Pour une base réalisable $B$, on a écrit $Z = z_0 + \sum_{j \notin B} \overline{c}_j x_j$, égalité vraie pour tout point qui vérifie les contraintes d'égalité. On suppose $\overline{c}_j \le 0$ pour tout $j \notin B$. On veut montrer que la solution de base est optimale.`, [
      r`Soit $x$ un point admissible quelconque. Toutes ses coordonnées sont positives.`,
      r`Pour ce point, chaque produit $\overline{c}_jx_j$ est donc négatif ou nul, car $\overline{c}_j \le 0$.`,
      r`En remplaçant dans l'expression de $Z$, on obtient $Z(x) \le z_0$.`,
      r`Ce majorant $z_0$ est atteint : la solution de base a toutes ses variables hors base nulles, donc $Z$ y vaut $z_0$.`,
      r`Aucun point admissible ne fait donc mieux que la solution de base : elle est optimale.`
    ], r`l'expression de $Z$ avec les variables hors base est à elle seule une preuve d'optimalité.`),
    () => preuve('KKT suffit dans le cas convexe', r`$f$ et $g$ sont convexes et différentiables sur $\mathbb{R}^n$. Le point $x^{\ast}$ vérifie $g(x^{\ast}) \le 0$, et il existe $\mu \ge 0$ tel que $\nabla f(x^{\ast}) + \mu\nabla g(x^{\ast}) = 0$ et $\mu g(x^{\ast}) = 0$. On veut montrer que $x^{\ast}$ minimise $f$ sous la contrainte $g \le 0$.`, [
      r`On pose $L(x) = f(x) + \mu g(x)$. Comme $\mu \ge 0$, cette fonction est convexe.`,
      r`Le gradient de $L$ s'annule en $x^{\ast}$ : par convexité, $x^{\ast}$ minimise donc $L$ sur $\mathbb{R}^n$.`,
      r`Pour tout $x$ admissible, ce minimum donne $f(x^{\ast}) + \mu g(x^{\ast}) \le f(x) + \mu g(x)$.`,
      r`Dans cette inégalité, le terme $\mu g(x^{\ast})$ est nul, et $\mu g(x) \le 0$ car $\mu \ge 0$ et $g(x) \le 0$.`,
      r`Il reste $f(x^{\ast}) \le f(x)$ pour tout $x$ admissible.`
    ], r`le multiplicateur transforme un problème avec contrainte en un problème sans contrainte.`)
  ])();

  const progSensibilite = () => {
    const { a, b, S, ra, rb } = deuxContraintes(), c = rnd(1, 9), px = Math.random() < 0.5;
    // S est optimal si a[0]/a[1] <= cx/cy <= b[0]/b[1]
    const lo = px ? [c * a[0], a[1]] : [c * b[1], b[0]], hi = px ? [c * b[0], b[1]] : [c * a[1], a[0]];
    return exo({
      title: 'Analyse de sensibilité sur l\'objectif', skill: 'Étudier la stabilité d\'un sommet optimal',
      statement: r`Soit $m > 0$ un prix qui peut varier. On considère le programme linéaire
${plTexte(px ? `m\\,x + ${lin([c], ['y'])}` : `${lin([c], ['x'])} + m\\,y`, [[...a, r`\le`, ra], [...b, r`\le`, rb]])}
Les deux droites des contraintes se coupent en $S(${S.join(', ')})$.

**Pour quelles valeurs de $m$ le point $S$ est-il une solution optimale ?**

*Écrire un intervalle, par exemple [3/2 ; 4].*`,
      answer: `[${qa(...lo)};${qa(...hi)}]`, placeholder: '[… ; …]',
      hint1: r`Quand $m$ varie, la droite $Z = z$ tourne autour de $S$. Entre quelles positions $S$ reste-t-il le meilleur point ?`, hint2: r`La pente de cette droite doit rester entre celles des deux contraintes. Autre méthode : cherche quand la solution du dual reste positive.`,
      solution: r`$S$ est optimal si et seulement si on peut écrire $Z$ comme une combinaison des deux contraintes à coefficients $y_1, y_2 \ge 0$ :
$$\begin{cases} ${lin([a[0], b[0]], ['y_1', 'y_2'])} = ${px ? 'm' : c} \\ ${lin([a[1], b[1]], ['y_1', 'y_2'])} = ${px ? c : 'm'} \end{cases}$$

Cela revient à demander que le rapport des coefficients de $x$ et de $y$ dans $Z$ soit compris entre ceux des deux contraintes :
$$${ff(...a)} \le ${px ? `\\dfrac{m}{${c}}` : `\\dfrac{${c}}{m}`} \le ${ff(...b)}.$$

On obtient $m \in \left[${ff(...lo)} ; ${ff(...hi)}\right]$.

Aux deux bornes, $S$ reste optimal, mais il n'est plus le seul : tout un côté l'est aussi. En dehors, l'optimum saute à un autre sommet.`
    });
  };

  const progProjection = () => {
    let a, b, c, P, n, N; do { a = rnd(-4, 4); b = rnd(-4, 4); P = [rnd(-5, 7), rnd(-5, 7)]; c = rnd(-6, 12); N = a * a + b * b; n = a * P[0] + b * P[1] - c; } while (!a || !b || n <= 0 || pgcd(a, b) > 1 || n % N && (N / pgcd(n, N) > 5));
    const g = lin([a, b], ['x', 'y']), T = [[P[0] * N - n * a, N], [P[1] * N - n * b, N], [2 * n, N]];
    return exo({
      title: 'Minimiser une distance avec les conditions KKT', skill: 'Résoudre un problème convexe avec une contrainte',
      statement: r`On veut minimiser $f(x, y) = ${P[0] ? `(x ${pm(-P[0])})^2` : 'x^2'} + ${P[1] ? `(y ${pm(-P[1])})^2` : 'y^2'}$ sous la contrainte $${g} \le ${c}$. On note $\mu$ le multiplicateur, avec la condition
$$\nabla f(x, y) + \mu\,\nabla g(x, y) = 0, \quad \text{où } g(x, y) = ${lin([a, b, -c], ['x', 'y', ''])}.$$

**Donner le triplet $(x ; y ; \mu)$ de la solution.**

*Écrire les nombres non entiers en fraction.*`,
      answer: rep(T.map((t) => qa(...t))), placeholder: '(1 ; 5/2 ; 3)',
      hint1: r`Le minimum sans contrainte est-il admissible ? Si non, que peux-tu dire de la contrainte à l'optimum ?`, hint2: r`La contrainte est saturée. Exprime $x$ et $y$ en fonction de $\mu$, puis remplace dans $${g} = ${c}$.`,
      solution: r`**La contrainte est active.** Sans contrainte, le minimum est en $(${P.join(', ')})$, où $${g} = ${n + c} > ${c}$ : ce point n'est pas admissible. Donc $\mu > 0$ et $${g} = ${c}$.

**Équations.** $2${P[0] ? `(x ${pm(-P[0])})` : 'x'} ${lin([1, a], ['', r`\mu`]).slice(1).trim()} = 0$ et $2${P[1] ? `(y ${pm(-P[1])})` : 'y'} ${lin([1, b], ['', r`\mu`]).slice(1).trim()} = 0$. Donc
$$x = ${P[0] ? P[0] : ''} ${a > 0 ? '-' : P[0] ? '+' : ''} \dfrac{${Math.abs(a) === 1 ? '' : Math.abs(a)}\mu}{2}, \qquad y = ${P[1] ? P[1] : ''} ${b > 0 ? '-' : P[1] ? '+' : ''} \dfrac{${Math.abs(b) === 1 ? '' : Math.abs(b)}\mu}{2}.$$

**Multiplicateur.** On remplace dans $${g} = ${c}$ : $${n + c} - \dfrac{${N}\mu}{2} = ${c}$, donc $\mu = ${ff(2 * n, N)} \ge 0$.

D'où $x = ${ff(...T[0])}$ et $y = ${ff(...T[1])}$.

$f$ et $g$ sont convexes : les conditions KKT suffisent, c'est bien le minimum. C'est la projection orthogonale du point $(${P.join(', ')})$ sur la droite $${g} = ${c}$.`
    });
  };

  const progChangement = () => {
    const { a, b, S, rb } = deuxContraintes(5), ra = a[0] * S[0] + a[1] * S[1];
    // objectif strictement entre les deux contraintes ; troisième contrainte y <= h, non saturée en S
    let c, n = 0; do { c = [rnd(1, 9), rnd(1, 9)]; n++; } while (!(c[0] * a[1] > c[1] * a[0] && c[0] * b[1] < c[1] * b[0]) && n < 200); if (n >= 200) return progChangement();
    // on augmente ra : le sommet glisse sur la droite b vers le haut, x diminue ; limite x = 0 ou y = h
    const h = S[1] + rnd(1, 4), y0 = rb / b[1], lim = y0 <= h ? null : h; if (lim === null || (rb - b[1] * h) % b[0]) return progChangement();
    const xh = (rb - b[1] * h) / b[0], rmax = a[0] * xh + a[1] * h, zmax = c[0] * xh + c[1] * h; if (rmax <= ra) return progChangement();
    const D = a[0] * b[1] - a[1] * b[0], y1 = [c[0] * b[1] - c[1] * b[0], D];
    return exo({
      title: 'Jusqu\'où augmenter une ressource', skill: 'Déterminer la zone de validité d\'un prix marginal',
      statement: r`On considère le programme linéaire
${plTexte(lin(c, ['x', 'y']), [[...a, r`\le`, 'b_1'], [...b, r`\le`, rb], [0, 1, r`\le`, h]])}
Pour $b_1 = ${ra}$, l'optimum est en $(${S.join(', ')})$, où les deux premières contraintes sont saturées. On augmente peu à peu $b_1$.

**Donner le couple $(\beta ; Z^{\ast})$, où $\beta$ est la plus grande valeur de $b_1$ pour laquelle ces deux contraintes restent saturées à l'optimum, et $Z^{\ast}$ la valeur optimale correspondante.**`,
      answer: rep([rmax, zmax]), placeholder: '(β ; Z*)',
      hint1: r`Quand $b_1$ augmente, le sommet optimal glisse le long de la droite de la deuxième contrainte. Dans quel sens ?`, hint2: r`Ce sommet reste admissible tant que $y \le ${h}$ et $x \ge 0$. Cherche laquelle de ces deux limites est atteinte la première.`,
      solution: r`Le sommet reste sur la droite $${lin(b, ['x', 'y'])} = ${rb}$. Quand $b_1$ augmente, $y$ augmente et $x$ diminue, car $${ff(...a)} < ${ff(...b)}$.

**Limite.** Avec $x = 0$, on aurait $y = ${ff(rb, b[1])} > ${h}$ : c'est donc $y = ${h}$ qui est atteint en premier. Alors $x = \dfrac{${rb} - ${b[1]} \times ${h}}{${b[0]}} = ${xh}$.

En ce point, $\beta = ${a[0]} \times ${xh} + ${a[1]} \times ${h} = ${rmax}$ et $Z^{\ast} = ${c[0]} \times ${xh} + ${c[1]} \times ${h} = ${zmax}$.

**Contrôle avec le prix marginal.** Le prix marginal de la première ressource est $y_1 = ${ff(...y1)}$. L'optimum passe de $${c[0] * S[0] + c[1] * S[1]}$ à $${c[0] * S[0] + c[1] * S[1]} + ${ff(...y1)} \times ${rmax - ra} = ${zmax}$.

Au-delà de $${rmax}$, la première contrainte n'est plus saturée : l'augmenter encore ne rapporte plus rien.`
    });
  };

  // ===================================================================== L3-MES : mesure et intégrale de Lebesgue
  const mesMonotone = () => {
    if (Math.random() < 0.5) {
      const [p, q] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [1, 5]]), [u, v] = pick([[1, 1], [1, 2], [1, 3], [2, 3], [3, 4]]), k = rnd(0, 1);
      const num = u * p ** k * q, den = v * q ** k * (q - p), c = u === v ? '' : ff(u, v);
      return exo({
        title: 'Mesure d\'une réunion dénombrable d\'intervalles', skill: 'Utiliser la sigma-additivité de la mesure de Lebesgue',
        statement: r`On note $\lambda$ la mesure de Lebesgue. Pour tout entier $n \ge ${k}$, on pose $I_n = \left[n\, ;\, n + ${c}${c ? r`\times ` : ''}\left(${ff(p, q)}\right)^n\right[$.

**Calculer $\lambda\left(\displaystyle\bigcup_{n \ge ${k}} I_n\right)$.**

${REEL}`,
        answer: qa(num, den), placeholder: 'Ex. : 9/4',
        hint1: r`Les intervalles $I_n$ peuvent-ils se couper ? Compare leur longueur à $1$.`, hint2: r`La mesure d'une réunion dénombrable d'ensembles deux à deux disjoints est la somme des mesures. Ici, c'est une série géométrique.`,
        solution: r`La longueur de $I_n$ est au plus $1$, donc $I_n \subset [n ; n + 1[$ : ces intervalles sont deux à deux disjoints.

Par $\sigma$-additivité,
$$\lambda\left(\bigcup_{n \ge ${k}} I_n\right) = \sum_{n \ge ${k}} ${c}${c ? r`\times ` : ''}\left(${ff(p, q)}\right)^n = ${c}${c ? r`\times ` : ''}\dfrac{${k ? ff(p, q) : 1}}{1 - ${ff(p, q)}} = ${ff(num, den)}.$$

La réunion n'est pas bornée, mais sa mesure est finie.`
      });
    }
    // A_n = [a + p/n ; b - q/n] croissante, ou ]a - p/n ; b + q/n[ décroissante
    const a = rnd(-6, 4), b = a + rnd(4, 9), c = rnd(1, 3), p = rnd(1, 4), q = rnd(1, 4), croit = Math.random() < 0.5, d = b + 5;
    const L1 = croit ? [c * a, p] : [c * a, -p], L2 = croit ? [c * b, -q] : [c * b, q], f = (l) => r`\dfrac{${lin(l, ['n', ''])}}{${c === 1 ? 'n' : `${c}n`}}`;
    return exo({
      title: 'Mesure d\'une limite monotone d\'ensembles', skill: 'Utiliser la continuité monotone d\'une mesure',
      statement: r`On note $\lambda$ la mesure de Lebesgue. Pour $n \ge 3$, on pose
$$A_n = ${croit ? r`\left[${f(L1)}\, ;\, ${f(L2)}\right]` : r`\left]${f(L1)}\, ;\, ${f(L2)}\right[`} \cup \left[${d}\, ;\, ${d + 1} ${croit ? '-' : '+'} \dfrac{1}{n}\right].$$

**Calculer $\lambda\left(\displaystyle\big${croit ? 'cup' : 'cap'}_{n \ge 3} A_n\right)$.**`,
      answer: String(b - a + 1), placeholder: 'Un nombre',
      hint1: r`La suite $(A_n)$ est-elle croissante ou décroissante pour l'inclusion ? Réécris les bornes avec $\frac{1}{n}$.`, hint2: croit ? r`Pour une suite croissante, $\lambda\left(\bigcup A_n\right) = \lim \lambda(A_n)$.` : r`Pour une suite décroissante, $\lambda\left(\bigcap A_n\right) = \lim \lambda(A_n)$, à condition que l'un des $A_n$ soit de mesure finie.`,
      solution: r`Les bornes s'écrivent $${a} ${croit ? '+' : '-'} ${ff(p, c)}\times\dfrac{1}{n}$ et $${b} ${croit ? '-' : '+'} ${ff(q, c)}\times\dfrac{1}{n}$ : quand $n$ augmente, $A_n$ ${croit ? 'grandit' : 'diminue'}. La suite est ${croit ? 'croissante' : 'décroissante, et $\\lambda(A_3) < +\\infty$'}.

Par continuité ${croit ? 'croissante' : 'décroissante'} de la mesure, on passe à la limite :
$$\lambda\left(\big${croit ? 'cup' : 'cap'}_{n \ge 3} A_n\right) = \lim_{n \to +\infty} \lambda(A_n) = (${b} - ${par(a)}) + 1 = ${b - a + 1}.$$

${croit ? 'Que les bornes limites soient atteintes ou non ne change rien : un point est de mesure nulle.' : r`L'hypothèse de mesure finie est indispensable : $[n ; +\infty[$ décroît vers l'ensemble vide, avec une mesure toujours infinie.`}`
    });
  };

  const mesTribu = () => {
    const n = rnd(5, 9), E = Array.from({ length: n }, (_, i) => i + 1); let P, sig, at;
    do { P = Array.from({ length: rnd(2, 3) }, () => E.filter(() => Math.random() < 0.45)); sig = E.map((x) => P.map((A) => +A.includes(x)).join('')); at = [...new Set(sig)]; } while (P.some((A) => A.length < 1 || A.length === n) || new Set(P.map(String)).size < P.length || at.length < 3);
    const nom = ['A', 'B', 'C'], atomes = at.map((s) => E.filter((x, i) => sig[i] === s)), ens = (l) => r`\{${l.join(' , ')}\}`;
    return exo({
      title: 'Compter les éléments d\'une tribu engendrée', skill: 'Trouver les atomes d\'une tribu finie',
      statement: r`Sur $E = \{1 , 2 , \dots , ${n}\}$, on considère ${P.map((A, i) => `$${nom[i]} = ${ens(A)}$`).join(P.length === 2 ? ' et ' : ', ').replace(/, (\$C)/, ' et $1')}.

**Combien d'éléments contient la tribu engendrée par ${P.map((A, i) => `$${nom[i]}$`).join(P.length === 2 ? ' et ' : ', ').replace(/, (\$C)/, ' et $1')} ?**`,
      answer: String(2 ** atomes.length), placeholder: 'Un entier',
      hint1: r`Regroupe les éléments de $E$ que ces ensembles ne permettent pas de distinguer.`, hint2: r`Ces groupes forment une partition de $E$. Un élément de la tribu est une réunion quelconque de ces groupes.`,
      solution: r`Deux éléments de $E$ sont dans le même groupe s'ils appartiennent exactement aux mêmes ensembles parmi ${P.map((A, i) => `$${nom[i]}$`).join(', ')}. On obtient la partition
$$${atomes.map(ens).join(r`,\quad `)}.$$

Il y a $${atomes.length}$ groupes, appelés atomes. La tribu engendrée est formée de toutes les réunions d'atomes, y compris la réunion vide : elle contient $2^{${atomes.length}} = ${2 ** atomes.length}$ éléments.

C'est bien plus que ${P.length === 2 ? '$4$ ensembles' : 'les ensembles de départ'} : il faut aussi les complémentaires, les réunions et les intersections.`
    });
  };

  const mesPresque = () => {
    const a = rnd(1, 4), p = rnd(0, 4), q = rnd(1, 6), m = rnd(1, 3), c = rnd(2, 9), P = lin([p || q, p ? q : 0], [pw('x', m), '']), k = p || q, d = p ? q : 0;
    const num = k * a ** (m + 1) + d * a * (m + 1), den = m + 1, spe = pick([r`x \in \mathbb{Q}`, r`x \in \mathbb{Q}`, r`x \text{ est décimal}`, r`x \text{ est de la forme } \frac{k}{2^j},\ k, j \in \mathbb{N}`]);
    return exo({
      title: 'Intégrer une fonction modifiée sur un ensemble négligeable', skill: 'Négliger un ensemble de mesure nulle',
      statement: r`Sur $[0 ; ${a}]$, on définit
$$f(x) = \begin{cases} ${c} & \text{si } ${spe} \\ ${P} & \text{sinon} \end{cases}$$

**Calculer l'intégrale de Lebesgue $\displaystyle\int_{[0 ; ${a}]} f\,d\lambda$.**

${REEL}`,
      answer: qa(num, den), placeholder: 'Ex. : 14/3',
      hint1: r`Quelle est la mesure de l'ensemble des $x$ de la première ligne ?`, hint2: r`Un ensemble dénombrable est négligeable, et deux fonctions égales presque partout ont la même intégrale.`,
      solution: r`Les $x$ de la première ligne forment un ensemble dénombrable, contenu dans $\mathbb{Q}$ : il est négligeable. Donc $f$ est égale presque partout à $x \mapsto ${P}$, qui est continue.

$$\int_{[0 ; ${a}]} f\,d\lambda = \int_0^{\,${a}} ${d ? `\\left(${P}\\right)` : P}\,dx = ${ff(num, den)}.$$

La valeur $${c}$ ne joue aucun rôle. Cette fonction n'est pas intégrable au sens de Riemann : elle est discontinue presque partout.`
    });
  };

  const mesExposants = () => {
    const f1 = () => { let a, b; do { a = rnd(1, 7); b = rnd(1, 6); } while (pgcd(a, b) > 1 || a / b > 4); return [a, b]; }, t = rnd(0, 2), X = ([a, b]) => (b === 1 ? (a === 1 ? 'x' : `x^{${a}}`) : `x^{${a}/${b}}`);
    let [a, b] = [f1(), f1()]; while (t === 2 && a[0] * b[1] === b[0] * a[1]) b = f1(); if (a[0] * b[1] > b[0] * a[1]) [a, b] = [b, a];
    const F = [r`\dfrac{1}{${X(a)}}`, r`\dfrac{1}{${X(a)}}`, r`\dfrac{1}{${X(a)} + ${X(b)}}`][t], I = [r`\left]0 ; 1\right]`, r`\left[1 ; +\infty\right[`, r`\left]0 ; +\infty\right[`][t], inv = ([p, q]) => [q, p];
    const ans = [`]0;${qa(...inv(a))}[`, `]${qa(...inv(a))};+∞[`, `]${qa(...inv(b))};${qa(...inv(a))}[`][t], tex = [r`\left]0 ; ${ff(...inv(a))}\right[`, r`\left]${ff(...inv(a))} ; +\infty\right[`, r`\left]${ff(...inv(b))} ; ${ff(...inv(a))}\right[`][t];
    return exo({
      title: 'Exposants d\'intégrabilité', skill: 'Trouver les puissances intégrables d\'une fonction',
      statement: r`Soit $f(x) = ${F}$ sur $${I}$.

**Pour quels réels $p > 0$ la fonction $f^p$ est-elle intégrable sur cet intervalle ?**

*Écrire un intervalle, avec des entiers ou des fractions irréductibles, par exemple ]0 ; 2/3[ ou ]2 ; +∞[ (on peut écrire +inf).*`,
      answer: ans, placeholder: ']… ; …[',
      hint1: r`Où est le problème : près de $0$, près de $+\infty$, ou aux deux endroits ? Donne un équivalent de $f^p$.`, hint2: r`$\dfrac{1}{x^s}$ est intégrable près de $0$ si et seulement si $s < 1$, et près de $+\infty$ si et seulement si $s > 1$.`,
      solution: [r`Sur $]0 ; 1]$, le seul problème est en $0$. $f(x)^p = \dfrac{1}{x^s}$ avec $s = ${a[0] === a[1] ? '' : ff(...a) + r`\,`}p$.

C'est intégrable si et seulement si $s < 1$, donc $p < ${ff(...inv(a))}$.`, r`Sur $[1 ; +\infty[$, le seul problème est en $+\infty$. $f(x)^p = \dfrac{1}{x^s}$ avec $s = ${a[0] === a[1] ? '' : ff(...a) + r`\,`}p$.

C'est intégrable si et seulement si $s > 1$, donc $p > ${ff(...inv(a))}$.`, r`**En $0$.** La plus petite puissance domine : $f(x)^p \sim \dfrac{1}{x^s}$ avec $s = ${a[0] === a[1] ? '' : ff(...a) + r`\,`}p$. Il faut $s < 1$, donc $p < ${ff(...inv(a))}$.

**En $+\infty$.** La plus grande puissance domine : $f(x)^p \sim \dfrac{1}{x^s}$ avec $s = ${b[0] === b[1] ? '' : ff(...b) + r`\,`}p$. Il faut $s > 1$, donc $p > ${ff(...inv(b))}$.`][t] + r`

L'ensemble cherché est $${tex}$. ${t === 2 ? r`Sur $]0 ; +\infty[$, appartenir à $L^p$ n'entraîne rien pour les exposants plus petits ni plus grands.` : t ? r`Près de $+\infty$, augmenter $p$ aide, car $f \le 1$.` : r`Près de $0$, diminuer $p$ aide, car $f \ge 1$.`}`
    });
  };

  const mesDomination = () => {
    const a = rnd(2, 6), q = r`1 + ${a}x^2`, R = r`[0 ; +\infty[`;
    const [f, E, ok, ko, why, mess] = pick([
      [r`n\sin\left(\dfrac{x}{n}\right)e^{-${a}x}`, R, r`x\,e^{-${a}x}`, [r`e^{-${a}x}`, r`n\,e^{-${a}x}`, 'x'], r`$|\sin u| \le |u|$ donne $\left|n\sin\frac{x}{n}\right| \le x$. La fonction $e^{-${a}x}$ est trop petite pour $x > 1$, $n\,e^{-${a}x}$ dépend de $n$, et $x$ n'est pas intégrable.`,
        [r`Pour $x > 1$, $f_n(x)$ tend vers $x\,e^{-${a}x}$, qui est plus grand que $e^{-${a}x}$ : cette fonction est trop petite.`, r`Cette fonction dépend de $n$ : il faut une seule fonction $g$, la même pour toutes les $f_n$.`, r`Elle majore bien les $f_n$, mais $\int_0^{+\infty} x\,dx = +\infty$ : elle n'est pas intégrable.`]],
      [r`\dfrac{\cos(nx)}{${q}}`, R, r`\dfrac{1}{${q}}`, [r`\dfrac{|\cos(nx)|}{${q}}`, '1', r`\dfrac{1}{1 + ${a}x}`], r`$|\cos(nx)| \le 1$ suffit. Le majorant $\frac{|\cos(nx)|}{${q}}$ dépend de $n$, et les deux autres ne sont pas intégrables sur $[0 ; +\infty[$.`,
        [r`Cette fonction dépend de $n$ : il faut une seule fonction $g$, la même pour toutes les $f_n$.`, r`La constante $1$ majore bien les $f_n$, mais elle n'est pas intégrable sur $[0 ; +\infty[$.`, r`En $+\infty$, elle se comporte comme $\frac{1}{${a}x}$ : elle n'est pas intégrable sur $[0 ; +\infty[$.`]],
      [r`\dfrac{x^n}{${a} + x}`, '[0 ; 1]', r`\dfrac{1}{${a}}`, ['0', r`\dfrac{x^n}{${a}}`, r`\dfrac{1}{x}`], r`$x^n \le 1$ et $${a} + x \ge ${a}$. Une constante est intégrable sur un segment. La limite $0$ ne majore pas $f_n$, $\frac{x^n}{${a}}$ dépend de $n$, et $\frac{1}{x}$ n'est pas intégrable en $0$.`,
        [r`$0$ est la limite des $f_n(x)$ pour $x < 1$, mais $f_n(x) > 0$ dès que $x > 0$ : elle ne les majore pas.`, r`Cette fonction dépend de $n$ : il faut une seule fonction $g$, la même pour toutes les $f_n$.`, r`Elle majore bien les $f_n$, mais elle n'est pas intégrable près de $0$.`]],
      [r`\left(1 + \dfrac{x}{n}\right)^n e^{-${a}x}`, R, a === 2 ? 'e^{-x}' : `e^{-${a - 1}x}`, [`e^{-${a}x}`, 'e^{x}', r`(1 + x)^n e^{-${a}x}`], r`$\left(1 + \frac{x}{n}\right)^n \le e^x$, d'où $f_n(x) \le e^{-${a === 2 ? '' : a - 1}x}$. La fonction $e^{-${a}x}$ est plus petite que $f_n$, $e^x$ n'est pas intégrable, et la dernière dépend de $n$.`,
        [r`Le facteur $\left(1 + \frac{x}{n}\right)^n$ est plus grand que $1$ pour $x > 0$ : cette fonction est plus petite que $f_n$.`, r`Elle majore bien les $f_n$, mais elle tend vers $+\infty$ : elle n'est pas intégrable sur $[0 ; +\infty[$.`, r`Cette fonction dépend de $n$ : il faut une seule fonction $g$, la même pour toutes les $f_n$.`]],
      [r`\dfrac{nx}{(1 + nx)(${q})}`, R, r`\dfrac{1}{${q}}`, [r`\dfrac{nx}{${q}}`, '1', r`\dfrac{x}{${q}}`], r`$0 \le \frac{nx}{1 + nx} \le 1$. Le majorant $\frac{nx}{${q}}$ dépend de $n$, $1$ n'est pas intégrable. La fonction $\frac{x}{${q}}$ est équivalente à $\frac{1}{${a}x}$ en $+\infty$ : elle n'est pas intégrable, et elle est trop petite près de $0$.`,
        [r`Cette fonction dépend de $n$ : il faut une seule fonction $g$, la même pour toutes les $f_n$.`, r`La constante $1$ majore bien les $f_n$, mais elle n'est pas intégrable sur $[0 ; +\infty[$.`, r`En $+\infty$, elle se comporte comme $\frac{1}{${a}x}$ : elle n'est pas intégrable sur $[0 ; +\infty[$.`]],
      [r`\dfrac{1}{x^2 + ${a} + \sin(nx)}`, R, r`\dfrac{1}{x^2 + ${a - 1}}`, [r`\dfrac{1}{x^2 + ${a}}`, r`\dfrac{1}{x^2 + ${a + 1}}`, '1'], r`$\sin(nx) \ge -1$, donc le dénominateur est au moins $x^2 + ${a - 1}$. Les deux autres fractions sont trop petites quand $\sin(nx) < 0$, et $1$ n'est pas intégrable.`,
        [r`Quand $\sin(nx) < 0$, le dénominateur de $f_n(x)$ est plus petit que $x^2 + ${a}$ : la fraction $f_n(x)$ est alors plus grande que celle-ci.`, r`Le dénominateur de $f_n(x)$ est toujours au plus $x^2 + ${a + 1}$ : cette fraction minore les $f_n$, elle ne les majore pas.`, r`La constante $1$ n'est pas intégrable sur $[0 ; +\infty[$.`]],
      [r`\dfrac{e^{-x^2/n}}{${a} + x^2}`, R, r`\dfrac{1}{${a} + x^2}`, [`e^{-x^2}`, r`\dfrac{1}{${a} + x}`, r`\dfrac{e^{-x^2/n}}{${a}}`], r`$e^{-x^2/n} \le 1$. La fonction $e^{-x^2}$ devient plus petite que $f_n$ quand $n$ est grand, $\frac{1}{${a} + x}$ n'est pas intégrable, et la dernière dépend de $n$.`,
        [r`Pour $x$ fixé, $f_n(x)$ tend vers $\frac{1}{${a} + x^2}$, qui dépasse $e^{-x^2}$ quand $x$ est grand : cette fonction est trop petite.`, r`En $+\infty$, elle se comporte comme $\frac{1}{x}$ : elle n'est pas intégrable sur $[0 ; +\infty[$.`, r`Cette fonction dépend de $n$ : il faut une seule fonction $g$, la même pour toutes les $f_n$.`]]
    ]);
    return qcm({
      title: 'Trouver une fonction dominante', skill: 'Vérifier l\'hypothèse de domination',
      statement: r`Pour $n \ge 1$, on pose $f_n(x) = ${f}$ sur $${E}$. On veut appliquer le théorème de convergence dominée.

**Quelle fonction $g$ peut servir de fonction dominante ?**`,
      options: [ok, ...ko].map((g) => `$g(x) = ${g}$`), explanations: ['', ...mess],
      hint1: r`Une bonne fonction $g$ remplit trois conditions. Lesquelles ?`, hint2: r`$|f_n(x)| \le g(x)$ pour tout $n$ et presque tout $x$, $g$ ne dépend pas de $n$, et $g$ est intégrable sur $${E}$.`,
      solution: r`$g(x) = ${ok}$ convient : elle majore $|f_n|$ pour tout $n$, elle ne dépend pas de $n$, et elle est intégrable sur $${E}$.

${why}`
    });
  };

  const mesSerie = () => {
    const k = rnd(1, 4), c = rnd(1, 6), m = rnd(1, 4), d = rnd(0, 5), car = Math.random() < 0.4, xk = pw('x', k), xk2 = `x^{${k === 1 ? 'n' : `${k}n`}}`, P = lin([c, d], [pw('x', m), '']);
    const pr = d ? `\\left(${P}\\right)` : P; // ∫ P (1 - x^k)^e
    let num = c * (d ? 1 : 1), den = m + 1; num = c + d * (m + 1);
    if (car) { const n2 = c * (m + k + 1 - (m + 1)), d2 = (m + 1) * (m + k + 1), n3 = d * k, d3 = k + 1; num = n2 * d3 + n3 * d2; den = d2 * d3; }
    const g = pgcd(num, den); num /= g; den /= g;
    return exo({
      title: 'Échanger une série et une intégrale', skill: 'Utiliser le théorème de Tonelli pour une série',
      statement: r`Calculer $S = \displaystyle\sum_{n \ge 0} \int_0^{\,1} ${pr}\left(1 - ${xk}\right)${car ? '^2' : ''}${xk2}\,dx$.

${REEL}`,
      answer: qa(num, den), placeholder: 'Ex. : 11/6',
      hint1: r`Calculer chaque intégrale séparément serait long. Que devient la somme si tu la fais **avant** l'intégrale ?`, hint2: r`Toutes les fonctions sont positives sur $[0 ; 1]$ : on peut échanger sans autre vérification. Ensuite, c'est une série géométrique.`,
      solution: r`Sur $[0 ; 1]$, tous les termes sont positifs et mesurables : le théorème de Tonelli permet d'échanger la somme et l'intégrale.
$$S = \int_0^{\,1} ${pr}\left(1 - ${xk}\right)${car ? '^2' : ''} \sum_{n \ge 0} ${xk2}\,dx.$$

Pour $0 \le x < 1$, $\displaystyle\sum_{n \ge 0} ${xk2} = \dfrac{1}{1 - ${xk}}$. Le point $x = 1$ est négligeable. Un facteur $1 - ${xk}$ se simplifie :
$$S = \int_0^{\,1} ${car ? `${pr}\\left(1 - ${xk}\\right)` : pr}\,dx =${ff(num, den)}.$$

${car ? 'La positivité suffit : il est inutile d\'étudier la convergence de la série de fonctions.' : r`La convergence n'est pas normale près de $1$ : c'est la positivité qui rend l'échange possible.`}`
    });
  };

  const mesNiveau = () => {
    let f, c, tot, l; do { f = Array.from({ length: 7 }, () => rnd(0, 6)); c = rnd(1, 4); l = []; for (let i = 0; i < 6; i++) { const [a, b] = [f[i], f[i + 1]], h = Math.max(a, b), m = Math.min(a, b); l.push(h <= c ? [0, 1] : m >= c ? [1, 1] : [h - c, h - m]); } tot = l.reduce(([n, d], [a, b]) => { const g = pgcd(n * b + a * d, d * b); return [(n * b + a * d) / g, d * b / g]; }, [0, 1]); } while (l.filter(([a, b]) => a && a < b).length < 2 || tot[1] === 1 || tot[1] > 20 || f.some((y, i) => i && y === c && f[i - 1] === c));
    const P = plan(0, 6, 0, 6, 44, 32), A = f.map((y, x) => [x, y]);
    const fig = svg(P.w, P.h, `Quadrillage d'unité 1. La courbe de f, bleue, est la ligne brisée qui joint les points ${points(A)}. Droite horizontale rouge en pointillés d'équation y = ${c}.`, P.body + ligne(A.map(([x, y]) => [P.X(x), P.Y(y)]), BLUE) + L(P.X(0), P.Y(c), P.X(6), P.Y(c), { c: RED, d: '7 4' }) + A.map(([x, y]) => dot(P.X(x), P.Y(y), BLUE, 3)).join(''));
    return exo({
      title: 'Mesure d\'un ensemble de niveau', skill: 'Lire la mesure d\'un ensemble sur un graphique',
      statement: r`Voici la courbe d'une fonction $f$, affine par morceaux sur $[0 ; 6]$.${fig}**Calculer $\lambda\left(\{f > ${c}\}\right)$, la mesure de Lebesgue de l'ensemble des $x$ tels que $f(x) > ${c}$.**

${REEL}`,
      answer: qa(...tot), placeholder: 'Ex. : 19/6',
      hint1: r`Repère les parties de la courbe situées au-dessus de la droite rouge. Que mesures-tu : une hauteur, une aire ou une longueur sur l'axe des abscisses ?`, hint2: r`Sur chaque segment, la courbe est une droite : la longueur cherchée s'obtient par proportionnalité.`,
      solution: r`On découpe $[0 ; 6]$ en intervalles de longueur $1$ et on calcule, sur chacun, la longueur de la partie où $f > ${c}$ :

${l.map(([a, b], i) => r`• sur $[${i} ; ${i + 1}]$, $f$ va de $${f[i]}$ à $${f[i + 1]}$ : ${a === 0 ? 'longueur $0$' : a === b ? 'longueur $1$' : r`longueur $\dfrac{${Math.max(f[i], f[i + 1])} - ${c}}{${Math.max(f[i], f[i + 1])} - ${Math.min(f[i], f[i + 1])}} = ${ff(a, b)}$`}`).join(' ;\n\n')}.

La mesure totale est $\lambda(\{f > ${c}\}) = ${l.filter(([a]) => a).map((x) => ff(...x)).join(' + ')} = ${ff(...tot)}$.

L'intégrale de Lebesgue se construit ainsi, par les hauteurs : $\displaystyle\int f\,d\lambda = \int_0^{+\infty} \lambda(\{f > t\})\,dt$.`
    });
  };

  const mesTheoreme = () => {
    const M = r`Le théorème de convergence monotone`, D = r`Le théorème de convergence dominée`, F = r`Le lemme de Fatou`, T = r`Le théorème de Tonelli`, B = r`Le théorème de Fubini`, k = rnd(2, 6);
    const [q, ok, why] = pick([
      [r`On pose $f_n(x) = \min\left(n, \dfrac{${k}}{x}\right)$ sur $]0 ; 1]$. On veut montrer que $\displaystyle\int_0^{\,1} f_n(x)\,dx \to +\infty$.`, M, r`La suite $(f_n)$ est positive et croissante, et sa limite $\frac{${k}}{x}$ a une intégrale infinie. Aucune fonction intégrable ne peut dominer les $f_n$.`],
      [r`On veut la limite de $\displaystyle\int_0^{+\infty} \dfrac{n\sin(x/n)}{x(1 + ${k}x^2)}\,dx$.`, D, r`$\left|\frac{n\sin(x/n)}{x}\right| \le 1$, donc $\frac{1}{1 + ${k}x^2}$ domine toutes les fonctions. Elles changent de signe et la suite n'est pas monotone.`],
      [r`$f$ est mesurable et **positive** sur $\mathbb{R}^2$. On ne sait pas si elle est intégrable. On veut intégrer d'abord en $y$, puis en $x$, au lieu de l'inverse.`, T, r`Pour une fonction positive, l'échange est toujours permis, même si la valeur commune est $+\infty$.`],
      [r`$f$ est mesurable sur $\mathbb{R}^2$ et change de signe. On a vérifié que $\displaystyle\iint |f| = ${k}$. On veut intégrer $f$ d'abord en $y$, puis en $x$, au lieu de l'inverse.`, B, r`La fonction change de signe, mais $|f|$ a une intégrale finie : $f$ est intégrable, et l'échange est permis.`],
      [r`Les $f_n$ sont mesurables et positives, $f_n \to f$ presque partout, et $\displaystyle\int f_n \le ${k}$ pour tout $n$. On ne sait rien de plus. On veut montrer que $\displaystyle\int f \le ${k}$.`, F, r`Sans monotonie ni domination, on n'a que l'inégalité $\int \liminf f_n \le \liminf \int f_n$. Elle suffit ici.`],
      [r`Les $f_n$ sont mesurables et positives, $f_n \to f$ presque partout, et $\displaystyle\int f_n \to 0$. On ne sait rien de plus. On veut montrer que $f = 0$ presque partout.`, F, r`On obtient $0 \le \int f \le \liminf \int f_n = 0$, donc $f = 0$ presque partout.`],
      [r`$f$ est mesurable et positive sur $\mathbb{R}$. On ne sait pas si elle est intégrable. On veut montrer que $\displaystyle\int_{-n}^n f \to \int_{\mathbb{R}} f$.`, M, r`Les fonctions $f\mathbf{1}_{[-n ; n]}$ sont positives et croissent vers $f$. La limite peut être $+\infty$, donc aucune domination n'est garantie.`],
      [r`$f$ est **intégrable** sur $\mathbb{R}$ et change de signe. On veut montrer que $\displaystyle\int_{-${k}n}^{${k}n} f \to \int_{\mathbb{R}} f$.`, D, r`$|f\mathbf{1}_{[-${k}n ; ${k}n]}| \le |f|$, qui est intégrable. La monotonie n'est pas garantie, car $f$ change de signe.`],
      [r`Soit $F(t) = \displaystyle\int_{\mathbb{R}} e^{-${k}x^2}\cos(tx)\,dx$. On veut montrer que $F$ est continue.`, D, r`Pour toute suite $t_n \to t$, les fonctions $e^{-${k}x^2}\cos(t_nx)$ convergent simplement et sont dominées par $e^{-${k}x^2}$.`],
      [r`$f$ est mesurable et positive sur $\mathbb{R}$. On veut montrer que $\displaystyle\int_{\mathbb{R}} f\,d\lambda = \int_0^{+\infty} \lambda(\{f > t\})\,dt$.`, T, r`On écrit $f(x) = \int_0^{+\infty} \mathbf{1}_{\{t < f(x)\}}\,dt$, puis on échange l'ordre des deux intégrales de cette fonction positive de $(x, t)$.`]
    ]);
    const autres = { [T]: [M, D, F], [B]: [M, D, F], [M]: [D, T, B] }[ok] || [M, D, F, T].filter((x) => x !== ok);
    return qcm({
      title: 'Choisir le théorème qui s\'applique', skill: 'Choisir le bon théorème de passage à la limite ou d\'échange',
      statement: q + '\n\n**Quel résultat permet de conclure directement ?**',
      options: [ok, ...autres],
      explanations: ['', ...autres.map((x) => ({
        [M]: r`Ce théorème demande une suite croissante de fonctions positives. L'énoncé en fournit-il une ?`,
        [D]: r`Ce théorème demande une suite de fonctions et une même fonction intégrable qui les majore toutes en valeur absolue. Laquelle prendrais-tu ?`,
        [F]: r`Ce lemme demande des fonctions positives et ne donne qu'une inégalité entre une intégrale et une limite inférieure. Est-ce suffisant ici ?`,
        [T]: r`Ce théorème échange l'ordre de deux intégrales pour une fonction positive de deux variables. Y a-t-il ici deux intégrales à échanger ?`,
        [B]: r`Ce théorème échange l'ordre de deux intégrales pour une fonction intégrable de deux variables. Y a-t-il ici deux intégrales à échanger ?`
      })[x])],
      hint1: r`Relève les hypothèses : signe, monotonie, majoration, intégrabilité. Laquelle est donnée ? Laquelle manque ?`, hint2: r`Croissance et positivité : convergence monotone. Majorant intégrable : convergence dominée. Positivité seule : Fatou pour une suite, Tonelli pour deux variables.`,
      solution: `**${ok}.** ${why}`
    });
  };

  const mesEchange = () => {
    const a = rnd(1, 4), k = rnd(1, 4), c = rnd(1, 4), t = rnd(0, 1); // g(y) = 1/(c + y²)² ou y/(c + y³)²… : ∫ y g(y) dy rationnel
    const s = c + a ** (t ? 3 : 2), num = k * (s - c), den = (t ? 3 : 2) * c * s, g = t ? r`\dfrac{y}{(${c} + y^3)^2}` : r`\dfrac{1}{(${c} + y^2)^2}`, y0 = k === 1 ? 'x' : r`x/${k}`;
    return exo({
      title: 'Changer l\'ordre d\'intégration', skill: 'Décrire un domaine dans l\'autre ordre',
      statement: r`Calculer $I = \displaystyle\int_0^{\,${k * a}} \left(\int_{${y0}}^{\,${a}} ${g}\,dy\right) dx$.

${REEL}`,
      answer: qa(num, den), placeholder: 'Ex. : 3/20',
      hint1: r`L'intégrale intérieure n'est pas simple à calculer. Dessine le domaine des $(x, y)$ et décris-le en choisissant $y$ d'abord.`, hint2: r`Le domaine est aussi l'ensemble des $(x, y)$ tels que $0 \le y \le ${a}$ et $0 \le x \le ${k === 1 ? 'y' : `${k}y`}$.`,
      solution: r`La fonction est positive : le théorème de Tonelli permet de changer l'ordre.

Le domaine est défini par $0 \le x \le ${k * a}$ et $${k === 1 ? 'x' : r`\dfrac{x}{${k}}`} \le y \le ${a}$. C'est aussi $0 \le y \le ${a}$ et $0 \le x \le ${k === 1 ? 'y' : `${k}y`}$. Donc
$$I = \int_0^{\,${a}} ${g} \left(\int_0^{\,${k === 1 ? 'y' : `${k}y`}} dx\right) dy = \int_0^{\,${a}} ${k === 1 ? '' : `${k} \\times `}${t ? r`\dfrac{y^2}{(${c} + y^3)^2}` : r`\dfrac{y}{(${c} + y^2)^2}`}\,dy.$$

Cette fois, on voit une primitive : $-${ff(k, t ? 3 : 2) === '1' ? '' : ff(k, t ? 3 : 2) + r`\times `}\dfrac{1}{${c} + y^${t ? 3 : 2}}$. Donc
$$I = ${ff(k, t ? 3 : 2) === '1' ? '' : ff(k, t ? 3 : 2)}\left(${ff(1, c)} - ${ff(1, s)}\right) = ${ff(num, den)}.$$`
    });
  };

  const mesConcentration = () => {
    let a, b; do { a = rnd(1, 5); b = rnd(2, 9); } while (b <= a); const h = rnd(1, 5);
    return exo({
      title: 'Bosse qui se concentre : convergence dans Lᵖ', skill: 'Comparer convergence presque partout et convergence dans Lᵖ',
      statement: r`Pour $n \ge 1$, on pose $f_n(x) = ${h === 1 ? '' : h}${pw('n', a)}\,\mathbf{1}_{]0 ; n^{-${b}}[}(x)$ sur $]0 ; 1[$. La suite $(f_n)$ tend vers $0$ en tout point.

**Pour quels réels $p \ge 1$ a-t-on $\|f_n\|_p \to 0$ ?**

*Écrire un intervalle, avec des entiers ou des fractions irréductibles, par exemple [1 ; 3/2[.*`,
      answer: `[1;${qa(b, a)}[`, placeholder: '[1 ; …[',
      hint1: r`Calcule $\|f_n\|_p^p$ : c'est l'intégrale d'une fonction qui ne prend qu'une valeur non nulle.`, hint2: r`$\displaystyle\int_0^{\,1} |f_n|^p = (\text{hauteur})^p \times (\text{largeur})$. Regarde le signe de l'exposant de $n$.`,
      solution: r`$f_n$ vaut $${h === 1 ? '' : h}${pw('n', a)}$ sur un intervalle de longueur $n^{-${b}}$, et $0$ ailleurs. Donc
$$\|f_n\|_p^p = ${h === 1 ? '' : `${h}^p \\times `}n^{${a === 1 ? '' : a}p} \times n^{-${b}} = ${h === 1 ? '' : `${h}^p\\,`}n^{${a === 1 ? '' : a}p - ${b}}.$$

Cette quantité tend vers $0$ si et seulement si $${a === 1 ? '' : a}p < ${b}$, soit $p < ${ff(b, a)}$. Avec $p \ge 1$, on obtient $\left[1 ; ${ff(b, a)}\right[$.

La convergence en tout point ne suffit donc pas. Pour $p \ge ${ff(b, a)}$, le théorème de convergence dominée ne peut pas s'appliquer à $|f_n|^p$ : aucune fonction intégrable ne les domine toutes.`
    });
  };

  const mesErreur = () => {
    const k = rnd(2, 7), banque = [
      { intro: r`Un étudiant étudie $f_n(x) = \dfrac{${k}n}{1 + n^2x^2}$ sur $[0 ; 1]$, pour $n \ge 1$.`, fausse: 1,
        lignes: [r`Pour tout $x \in [0 ; 1]$, $f_n(x) \to 0$.`, r`$\displaystyle\int_0^{\,1} f_n(x)\,dx = ${k}\arctan(n)$, qui tend vers $${k % 2 ? r`\dfrac{${k}\pi}{2}` : `${k === 2 ? '' : k / 2}\\pi`}$.`, r`S'il existait une fonction intégrable $g$ avec $|f_n| \le g$ pour tout $n$, la limite serait $0$.`, r`Aucune fonction intégrable ne domine donc toutes les $f_n$.`],
        pourquoi: r`Au point $0$, $f_n(0) = ${k}n \to +\infty$.`, correction: r`$f_n(x) \to 0$ pour tout $x \in ]0 ; 1]$, donc seulement **presque partout** sur $[0 ; 1]$. Cela suffit pour le théorème de convergence dominée, et la suite du raisonnement est correcte.` },
      { intro: r`Une étudiante étudie $f(x) = \dfrac{\sin(${k}x)}{x}$ sur $]0 ; +\infty[$.`, fausse: 1,
        lignes: [r`Pour $x \ge 1$, $|f(x)| \le \dfrac{1}{x}$, qui est intégrable sur $[1 ; +\infty[$.`, r`Pour tout $x > 0$, $|\sin(${k}x)| \le ${k}x$, donc $|f| \le ${k}$ sur $]0 ; 1]$, qui est de mesure finie.`, r`$f$ est intégrable sur $]0 ; 1]$ et sur $[1 ; +\infty[$, donc $f \in L^{\,1}(]0 ; +\infty[)$.`],
        pourquoi: r`$\displaystyle\int_1^A \frac{1}{x}\,dx = \ln A \to +\infty$ : $x \mapsto \frac{1}{x}$ n'est pas intégrable sur $[1 ; +\infty[$.`, correction: r`$\displaystyle\int_1^{+\infty} |f| = +\infty$, donc $f \notin L^{\,1}(]0 ; +\infty[)$. Seule la limite de $\displaystyle\int_0^A f$ quand $A \to +\infty$ existe : l'intégrale est semi-convergente.` },
      { intro: r`Un étudiant étudie $g(x) = \dfrac{${k}}{\sqrt{x}}$ sur $]0 ; 1]$.`, fausse: 1,
        lignes: [r`$g$ est positive et n'est pas bornée sur $]0 ; 1]$, donc $g \notin L^{\,1}(]0 ; 1])$.`, r`$g^2(x) = \dfrac{${k * k}}{x}$, et $\displaystyle\int_0^{\,1} \dfrac{${k * k}}{x}\,dx = +\infty$, donc $g \notin L^2(]0 ; 1])$.`, r`$g$ n'est donc ni dans $L^{\,1}(]0 ; 1])$, ni dans $L^2(]0 ; 1])$.`],
        pourquoi: r`Une fonction non bornée peut être intégrable.`, correction: r`$\displaystyle\int_0^{\,1} \frac{${k}}{\sqrt{x}}\,dx = ${2 * k}$, donc $g \in L^{\,1}(]0 ; 1])$. En revanche, $g \notin L^2(]0 ; 1])$.` },
      { intro: r`Une étudiante étudie $F(t) = \displaystyle\int_0^{+\infty} \dfrac{${k}e^{-tx}}{1 + x}\,dx$ pour $t > 0$.`, fausse: 2,
        lignes: [r`Pour $t > 0$ et $x \ge 0$, $0 \le \dfrac{${k}e^{-tx}}{1 + x} \le ${k}e^{-tx}$, donc $F(t)$ est bien définie.`, r`Pour tout $t > 0$, on a aussi $\dfrac{${k}e^{-tx}}{1 + x} \le \dfrac{${k}}{1 + x}$, qui est intégrable sur $[0 ; +\infty[$ et ne dépend pas de $t$.`, r`Par convergence dominée, $F$ est donc continue sur $]0 ; +\infty[$.`, r`De même, $F(t)$ a une limite finie quand $t$ tend vers $0$.`],
        pourquoi: r`$\displaystyle\int_0^A \frac{${k}}{1 + x}\,dx = ${k}\ln(1 + A) \to +\infty$ : ce majorant n'est pas intégrable.`, correction: r`Pour $t \ge a$, avec $a > 0$ fixé, on domine par $${k}e^{-ax}$. $F$ est donc continue sur $]0 ; +\infty[$, mais $F(t) \to +\infty$ quand $t \to 0$, par convergence monotone.` },
      { intro: r`Un étudiant pose $f_n = ${k}\left(\mathbf{1}_{[n ; n + 1[} - \mathbf{1}_{[n + 1 ; n + 2[}\right)$ sur $\mathbb{R}$, pour $n \ge 0$, et cherche à intégrer $\sum f_n$.`, fausse: 2,
        lignes: [r`Pour tout $n$, $\displaystyle\int f_n = ${k} - ${k} = 0$, donc $\displaystyle\sum_{n \ge 0} \int f_n = 0$.`, r`La série $\sum f_n$ converge en tout point, donc on peut échanger la somme et l'intégrale : $\displaystyle\int \sum_{n \ge 0} f_n = 0$.`, r`Les termes se simplifient : $\displaystyle\sum_{n \ge 0} f_n = ${k}\,\mathbf{1}_{[0 ; 1[}$.`, r`On obtient $\displaystyle\int_0^{\,1} ${k}\,dx = 0$.`],
        pourquoi: r`La convergence en tout point ne suffit pas. Il faut par exemple des fonctions positives, ou $\displaystyle\sum \int |f_n| < +\infty$.`, correction: r`Ici, $\displaystyle\int |f_n| = ${2 * k}$ pour tout $n$ : la série des intégrales des valeurs absolues diverge. L'intégrale de la somme vaut $${k}$, et la somme des intégrales vaut $0$.` },
      { intro: r`Une étudiante étudie $f = ${k}\,\mathbf{1}_{\mathbb{Q}}$ sur $[0 ; 1]$.`, fausse: 4,
        lignes: [r`$\mathbb{Q}$ est dénombrable, donc $\lambda(\mathbb{Q}) = 0$ et $f = 0$ presque partout.`, r`$f$ est donc intégrable au sens de Lebesgue, et $\displaystyle\int_{[0 ; 1]} f\,d\lambda = 0$.`, r`Tout intervalle non vide et non réduit à un point contient des rationnels et des irrationnels.`, r`Comme $f$ est égale presque partout à une fonction continue, $f$ est continue presque partout.`],
        pourquoi: r`« Égale presque partout à une fonction continue » n'entraîne pas « continue presque partout ».`, correction: r`D'après la ligne $3$, $f$ n'est continue en **aucun** point. Elle n'est donc pas intégrable au sens de Riemann, alors qu'elle l'est au sens de Lebesgue.` },
      { intro: r`Un étudiant étudie $f_n(x) = ${k}x^n$ sur $[0 ; 1]$, pour $n \ge 1$.`, fausse: 4,
        lignes: [r`$f_n(x) \to 0$ pour tout $x \in [0 ; 1[$, donc $f_n \to 0$ presque partout.`, r`$0 \le f_n \le ${k}$, et cette constante est intégrable sur $[0 ; 1]$.`, r`Par convergence dominée, $\displaystyle\int_0^{\,1} f_n(x)\,dx \to 0$.`, r`Le théorème donne aussi la convergence uniforme : $\displaystyle\sup_{[0 ; 1[} |f_n| \to 0$.`],
        pourquoi: r`Le théorème de convergence dominée donne une convergence des **intégrales**, pas une convergence uniforme.`, correction: r`$\displaystyle\int_0^{\,1} f_n(x)\,dx = \frac{${k}}{n + 1} \to 0$, mais $\displaystyle\sup_{[0 ; 1[} |f_n| = ${k}$ pour tout $n$ : la convergence n'est pas uniforme sur $[0 ; 1[$.` },
      { intro: r`Un étudiant cherche la limite de $I_n = \displaystyle\int_0^{\,1} f_n(x)\,dx$, où $f_n = ${k}n\,\mathbf{1}_{]0 ; 1/n[}$.`, fausse: 2,
        lignes: [r`Pour tout $x \in ]0 ; 1]$, $f_n(x) = 0$ dès que $n \ge \dfrac{1}{x}$, donc $f_n(x) \to 0$.`, r`Pour tout $n$, $|f_n| \le ${k}n$, et une constante est intégrable sur $[0 ; 1]$ : les $f_n$ sont dominées.`, r`Le théorème de convergence dominée s'applique donc.`, r`On en déduit $I_n \to 0$.`],
        pourquoi: r`Le majorant $${k}n$ dépend de $n$ : ce n'est pas une fonction dominante.`, correction: r`On calcule directement $I_n = ${k}n \times \frac{1}{n} = ${k}$ pour tout $n$. La limite est $${k}$, et aucune fonction intégrable ne domine les $f_n$.` },
      { intro: r`Une étudiante cherche la limite de $I_n = \displaystyle\int_{\mathbb{R}} f_n\,d\lambda$, où $f_n = ${k}\,\mathbf{1}_{[n ; +\infty[}$.`, fausse: 3,
        lignes: [r`Pour tout $x$, $f_n(x) = 0$ dès que $n > x$, donc $f_n \to 0$ en tout point.`, r`Les $f_n$ sont positives, et la suite $(f_n)$ est décroissante.`, r`La suite est monotone, donc le théorème de convergence monotone donne $I_n \to \displaystyle\int 0\,d\lambda$.`, r`La limite cherchée est donc $0$.`],
        pourquoi: r`Le théorème de convergence monotone demande une suite **croissante** de fonctions positives. Pour une suite décroissante, il faut en plus que l'une des intégrales soit finie.`, correction: r`Ici, $I_n = +\infty$ pour tout $n$ : la suite ne tend pas vers $0$.` },
      { intro: r`Un étudiant étudie un ouvert $U$ de $\mathbb{R}$ qui contient tous les rationnels.`, fausse: 4,
        lignes: [r`On range les rationnels en une suite $(r_n)_{n \ge 1}$ et on pose $U = \displaystyle\bigcup_{n \ge 1} \left]r_n - \frac{1}{${k}^n} ; r_n + \frac{1}{${k}^n}\right[$.`, r`$U$ est une réunion d'intervalles ouverts : c'est un ouvert, donc un ensemble mesurable.`, r`$U$ contient tous les rationnels : il est dense dans $\mathbb{R}$.`, r`Un ouvert dense remplit presque tout $\mathbb{R}$, donc $\lambda(U) = +\infty$.`],
        pourquoi: r`La densité ne dit rien sur la mesure.`, correction: r`Par sous-additivité, $\lambda(U) \le \displaystyle\sum_{n \ge 1} \frac{2}{${k}^n} = ${ff(2, k - 1)}$ : cet ouvert dense a une mesure finie.` },
      { intro: r`Une étudiante calcule $J = \displaystyle\int_0^{\,1}\left(\int_0^{\,1} ${k}\,\dfrac{x^2 - y^2}{(x^2 + y^2)^2}\,dy\right)dx$.`, fausse: 3,
        lignes: [r`Pour $x > 0$, $y \mapsto \dfrac{y}{x^2 + y^2}$ a pour dérivée $\dfrac{x^2 - y^2}{(x^2 + y^2)^2}$.`, r`L'intégrale intérieure vaut donc $\dfrac{${k}}{1 + x^2}$, et $J = ${k} \times \dfrac{\pi}{4}$.`, r`D'après le théorème de Fubini, intégrer d'abord en $x$, puis en $y$, donne la même valeur $J$.`, r`Or échanger les rôles de $x$ et $y$ change le signe de la fonction : cette autre intégrale vaut donc aussi $-J$, et $J = 0$.`],
        pourquoi: r`Le théorème de Fubini demande que la fonction soit intégrable sur $]0 ; 1[^2$, ce qui n'a pas été vérifié.`, correction: r`Les deux intégrales itérées valent $${k}\frac{\pi}{4}$ et $-${k}\frac{\pi}{4}$ : elles sont différentes. Cela prouve que la fonction n'est pas intégrable sur le carré.` },
      { intro: r`Un étudiant étudie $f(x) = \dfrac{${k}}{1 + |x|}$ sur $\mathbb{R}$.`, fausse: 3,
        lignes: [r`$f$ est continue, donc mesurable, et elle est bornée par $${k}$.`, r`$\displaystyle\int_{\mathbb{R}} f^2 = 2\int_0^{+\infty} \dfrac{${k * k}}{(1 + x)^2}\,dx = ${2 * k * k}$, donc $f \in L^2(\mathbb{R})$.`, r`On sait que $L^2 \subset L^{\,1}$, donc $f$ est intégrable sur $\mathbb{R}$.`, r`$f$ est donc à la fois dans $L^{\,1}(\mathbb{R})$ et dans $L^2(\mathbb{R})$.`],
        pourquoi: r`L'inclusion $L^2 \subset L^{\,1}$ n'est vraie que sur un ensemble de mesure **finie**.`, correction: r`$\int_0^A \frac{${k}}{1 + x}\,dx = ${k}\ln(1 + A) \to +\infty$ : $f$ n'est pas intégrable sur $\mathbb{R}$, bien qu'elle soit dans $L^2(\mathbb{R})$.` }
    ], fausse = pick([1, 2, 3, 4]), b = pick(banque.filter((x) => x.fausse === fausse)); // le rang de la ligne fausse d'abord : il ne se devine pas
    return G._errorQuestion(Object.assign({ sujet: 'hypothèses des théorèmes d\'intégration', competence: 'Contrôler les hypothèses d\'un théorème d\'intégration', indice: 'Pour chaque ligne, nomme le théorème utilisé et vérifie chacune de ses hypothèses.', indice2: 'À surveiller : un majorant intégrable qui ne dépend pas de $n$, le sens de la monotonie, une mesure finie, l\'intégrabilité, et ce que le théorème affirme exactement.' }, b), 'L3-MES', 3);
  };

  const mesJuger = () => juger({
    titre: 'Mesure et intégrale : juger des affirmations', competence: 'Connaître les contre-exemples de la théorie de la mesure',
    sujet: r`Les ensembles et les fonctions sont mesurables. On note $\lambda$ la mesure de Lebesgue sur $\mathbb{R}$.`,
    indice: r`Teste chaque affirmation sur des fonctions indicatrices d'intervalles qui se déplacent, se resserrent ou s'étalent.`,
    vrai: [
      propo(r`Toute partie dénombrable de $\mathbb{R}$ est négligeable.`, 1, r`C'est une réunion dénombrable de points, chacun de mesure nulle.`),
      propo(r`Si $f \ge 0$ et $\int f\,d\lambda = 0$, alors $f = 0$ presque partout.`, 1, r`D'après l'inégalité de Markov, chaque ensemble $\{f \ge \frac{1}{n}\}$ est négligeable, et leur réunion est $\{f > 0\}$.`),
      propo(r`Si $f$ est intégrable, alors $f$ est finie presque partout.`, 1, r`$\lambda(\{|f| = +\infty\}) \le \frac{1}{n}\int |f|$ pour tout $n$.`),
      propo(r`$L^2([0 ; 1]) \subset L^{\,1}([0 ; 1])$.`, 1, r`Par l'inégalité de Cauchy-Schwarz, $\int_0^{\,1} |f| \le \|f\|_2 \times \|1\|_2 = \|f\|_2$.`),
      propo(r`Si $\sum \int |f_n|\,d\lambda$ converge, alors $\sum f_n(x)$ converge pour presque tout $x$.`, 1, r`$\int \sum |f_n| = \sum \int |f_n| < +\infty$, donc $\sum |f_n(x)|$ est finie presque partout.`),
      propo(r`Si $(f_n)$ est positive et croissante vers $f$, alors $\int f_n \to \int f$, même si $\int f = +\infty$.`, 1, r`C'est le théorème de convergence monotone, qui ne demande aucune intégrabilité.`)
    ],
    faux: [
      propo(r`Un ouvert dense de $\mathbb{R}$ est de mesure infinie.`, 0, r`En entourant le $n$-ième rationnel d'un intervalle de longueur $\frac{\varepsilon}{2^n}$, on obtient un ouvert dense de mesure au plus $\varepsilon$.`),
      propo(r`$L^2(\mathbb{R}) \subset L^{\,1}(\mathbb{R})$.`, 0, r`$\frac{1}{1 + |x|}$ est dans $L^2(\mathbb{R})$, mais pas dans $L^{\,1}(\mathbb{R})$.`),
      propo(r`Si $f_n \ge 0$ et $f_n \to 0$ presque partout, alors $\int f_n \to 0$.`, 0, r`$n\mathbf{1}_{]0 ; 1/n[}$ tend vers $0$ partout, mais son intégrale vaut toujours $1$.`),
      propo(r`Si $f$ est continue et intégrable sur $\mathbb{R}$, alors $f(x) \to 0$ quand $x \to +\infty$.`, 0, r`Des pics de hauteur $1$ en chaque entier $n$, de largeur $\frac{1}{2^n}$, donnent une fonction intégrable sans limite.`),
      propo(r`Si $\int |f_n|\,d\lambda \to 0$, alors $f_n \to 0$ presque partout.`, 0, r`Des indicatrices d'intervalles de plus en plus courts, qui balaient $[0 ; 1]$ sans fin, ne convergent en aucun point de $[0 ; 1]$. Seule une suite extraite converge presque partout.`),
      propo(r`Toute partie négligeable de $\mathbb{R}$ est dénombrable.`, 0, r`L'ensemble de Cantor est négligeable et non dénombrable.`)
    ]
  });

  const mesOrdre = () => pick([
    () => preuve('lemme de Fatou', r`Les $f_n$ sont mesurables et positives. On admet le théorème de convergence monotone et on veut montrer que $\int \liminf f_n \le \liminf \int f_n$.`, [
      r`On pose $g_n = \inf_{k \ge n} f_k$. Ces fonctions sont mesurables et positives, et la suite $(g_n)$ est croissante.`,
      r`La limite de cette suite $(g_n)$ est, par définition, $\liminf f_n$.`,
      r`Le théorème de convergence monotone donne donc $\int \liminf f_n = \lim \int g_n$.`,
      r`Pour majorer cette limite, on remarque que $g_n \le f_n$, d'où $\int g_n \le \int f_n$, puis $\lim \int g_n \le \liminf \int f_n$.`,
      r`On enchaîne l'égalité et cette dernière inégalité : c'est le résultat.`
    ], r`l'infimum à partir du rang $n$ fabrique une suite croissante, à laquelle la convergence monotone s'applique.`),
    () => preuve('convergence dominée à partir du lemme de Fatou', r`Les $f_n$ et $f$ sont mesurables, $f_n \to f$ presque partout et $|f_n| \le g$ presque partout, avec $g$ intégrable. On veut montrer que $\int f_n \to \int f$.`, [
      r`En passant à la limite dans $|f_n| \le g$, on obtient $|f| \le g$ presque partout : $f$ est intégrable.`,
      r`Par inégalité triangulaire, $|f_n - f| \le |f_n| + |f| \le 2g$ : les fonctions $h_n = 2g - |f_n - f|$ sont positives presque partout.`,
      r`On applique le lemme de Fatou à ces fonctions $h_n$, qui tendent vers $2g$ : $\int 2g \le \liminf \int h_n = \int 2g - \limsup \int |f_n - f|$.`,
      r`Comme $\int 2g$ est finie, on peut la retrancher des deux côtés : $\limsup \int |f_n - f| \le 0$.`,
      r`Donc $\int |f_n - f| \to 0$, et $\left|\int f_n - \int f\right| \le \int |f_n - f|$ permet de conclure.`
    ], r`la fonction dominante sert deux fois : elle rend $h_n$ positive, et son intégrale finie peut être simplifiée.`),
    () => preuve('un ensemble dénombrable est négligeable', r`$D = \{x_1, x_2, x_3, \dots\}$ est une partie dénombrable de $\mathbb{R}$. On veut montrer que $\lambda(D) = 0$, sans utiliser la mesure d'un point.`, [
      r`Soit $\varepsilon > 0$. Pour chaque $n \ge 1$, on choisit un intervalle ouvert $I_n$ de longueur $\frac{\varepsilon}{2^n}$ qui contient $x_n$.`,
      r`La réunion de ces intervalles contient $D$, donc $\lambda(D) \le \lambda\left(\bigcup_{n \ge 1} I_n\right)$.`,
      r`Par sous-additivité, cette dernière mesure est au plus $\sum_{n \ge 1} \frac{\varepsilon}{2^n} = \varepsilon$.`,
      r`Ainsi $0 \le \lambda(D) \le \varepsilon$ pour tout $\varepsilon > 0$, donc $\lambda(D) = 0$.`
    ], r`une infinité de petites longueurs peut avoir une somme aussi petite que l'on veut.`),
    () => preuve('une fonction positive d\'intégrale nulle', r`$f$ est mesurable et positive, avec $\int f\,d\lambda = 0$. On veut montrer que $f = 0$ presque partout.`, [
      r`Pour $n \ge 1$, on pose $A_n = \left\{f \ge \frac{1}{n}\right\}$. L'inégalité de Markov donne $\lambda(A_n) \le n\int f\,d\lambda$.`,
      r`Comme $\int f\,d\lambda = 0$, chacun de ces ensembles $A_n$ est négligeable.`,
      r`La réunion de ces ensembles négligeables est donc négligeable, car elle est dénombrable.`,
      r`Or cette réunion est $\{f > 0\}$ : si $f(x) > 0$, alors $f(x) \ge \frac{1}{n}$ pour $n$ assez grand.`,
      r`Donc $\lambda(\{f > 0\}) = 0$, c'est-à-dire $f = 0$ presque partout.`
    ], r`on découpe une condition stricte, $f > 0$, en une infinité dénombrable de conditions larges.`)
  ])();

  const mesChangement = () => {
    const a = rnd(1, 5), k = rnd(0, 3), b = rnd(2, 9), c = rnd(1, 5), [g, g0, maj] = pick([[r`\dfrac{${b}}{1 + ${c === 1 ? '' : c}x^2}`, b, r`${b}`], [r`\dfrac{${b} + x}{1 + x}`, b, r`${Math.max(b, 1)}`], [r`${b}\cos(${c === 1 ? '' : c}x)`, b, r`${b}`], [r`\dfrac{${b}}{${c} + x}`, [b, c], ff(b, c)]]);
    const [p, q] = Array.isArray(g0) ? g0 : [g0, 1], num = fact(k) * p, den = a ** (k + 1) * q, ex = `e^{-${a === 1 ? '' : a}nx}`, eu = `e^{-${a === 1 ? '' : a}u}`;
    return exo({
      title: 'Changer de variable avant de dominer', skill: 'Rendre une suite de fonctions dominée',
      statement: r`On pose $g(x) = ${g}$ et, pour $n \ge 1$,
$$I_n = ${pw('n', k + 1)}\int_0^{+\infty} ${k ? pw('x', k) + r`\,` : ''}${ex}\,g(x)\,dx.$$

**Calculer $\lim\limits_{n \to +\infty} I_n$.**

${REEL}`,
      answer: qa(num, den), placeholder: 'Ex. : 5/4',
      hint1: r`Sous cette forme, les fonctions se concentrent près de $0$ et ne sont pas dominées. Quel changement de variable fait disparaître $n$ de l'exponentielle ?`, hint2: r`Pose $u = nx$. Il reste $g\left(\frac{u}{n}\right)$, qui tend vers $g(0)$, et $g$ est bornée.`,
      solution: r`**Changement de variable.** Avec $u = nx$, $dx = \dfrac{du}{n}$${k ? r` et $${pw('x', k)} = \dfrac{${pw('u', k)}}{${pw('n', k)}}$` : ''} : toutes les puissances de $n$ se simplifient.
$$I_n = \int_0^{+\infty} ${k ? pw('u', k) + r`\,` : ''}${eu}\,g\left(\frac{u}{n}\right)du.$$

**Convergence dominée.** À $u$ fixé, $g\left(\frac{u}{n}\right) \to g(0) = ${ff(p, q)}$, car $g$ est continue. De plus $|g| \le ${maj}$ sur $[0 ; +\infty[$, donc la fonction sous l'intégrale est dominée par $${maj === '1' ? '' : maj + r`\,`}${k ? pw('u', k) + r`\,` : ''}${eu}$, intégrable et indépendante de $n$.

**Limite.** $$\lim_{n \to +\infty} I_n = ${ff(p, q)}\int_0^{+\infty} ${k ? pw('u', k) + r`\,` : ''}${eu}\,du = ${ff(p, q)} \times ${k ? r`\dfrac{${k}!}{${a}^{${k + 1}}}`.replace(/\{1\^\{\d\}\}/, '{1}') : ff(1, a)} = ${ff(num, den)}.$$`
    });
  };

  const mesFrullani = () => {
    let a, b, c; do { a = rnd(1, 9); b = rnd(2, 12); c = rnd(1, 3); } while (b <= a || pgcd(a, b) > 1 && Math.random() < 0.7 || (b / a) ** c > 60);
    const e = (k) => `e^{-${k === 1 ? '' : k}x}`;
    return exo({
      title: 'Écrire l\'intégrande comme une intégrale', skill: 'Calculer une intégrale avec le théorème de Tonelli',
      statement: r`On veut calculer $I = \displaystyle\int_0^{+\infty} ${c === 1 ? '' : c + r`\times `}\dfrac{${e(a)} - ${e(b)}}{x}\,dx$.

1. Écrire $\dfrac{${e(a)} - ${e(b)}}{x}$ comme une intégrale par rapport à un paramètre $t \in [${a} ; ${b}]$.
2. Échanger les deux intégrales, puis conclure.

Le résultat s'écrit $I = \ln(q)$ avec $q$ rationnel. **Donner $q$.**

${REEL}`,
      answer: qa(b ** c, a ** c), placeholder: 'Ex. : 9/4',
      hint1: r`Quelle est la dérivée de $t \mapsto e^{-tx}$ ?`, hint2: r`$\displaystyle\int_{${a}}^{${b}} e^{-tx}\,dt = \dfrac{${e(a)} - ${e(b)}}{x}$ pour $x > 0$.`,
      solution: r`**1.** À $x > 0$ fixé, $\displaystyle\int_{${a}}^{${b}} e^{-tx}\,dt = \left[-\dfrac{e^{-tx}}{x}\right]_{${a}}^{${b}} = \dfrac{${e(a)} - ${e(b)}}{x}$.

**2.** La fonction $(x, t) \mapsto e^{-tx}$ est positive : le théorème de Tonelli permet l'échange.
$$I = ${c === 1 ? '' : c}\int_{${a}}^{${b}}\left(\int_0^{+\infty} e^{-tx}\,dx\right)dt = ${c === 1 ? '' : c}\int_{${a}}^{${b}} \dfrac{dt}{t} = ${c === 1 ? '' : c}\ln\left(${ff(b, a)}\right).$$

${c === 1 ? '' : r`Or $${c}\ln\left(${ff(b, a)}\right) = \ln\left(\left(${ff(b, a)}\right)^{${c}}\right)$. `}Donc $q = ${ff(b ** c, a ** c)}$.

Séparer les deux exponentielles dès le départ serait une faute : chacune des intégrales diverge en $0$.`
    });
  };

  const mesPolaires = () => {
    const k = rnd(2, 4), a = rnd(1, 5), c = rnd(1, 6), t = rnd(0, 2), [D, ang, angT, f] = [[r`\mathbb{R}^2`, [2, 1], r`[0 ; 2\pi]`, 1], [r`\{(x, y) : x \ge 0,\ y \ge 0\}`, [1, 2], r`\left[0 ; \frac{\pi}{2}\right]`, 4], [r`\{(x, y) : y \ge 0\}`, [1, 1], r`[0 ; \pi]`, 2]][t], num = c, den = f * (k - 1) * a ** (k - 1);
    return exo({
      title: 'Intégrale double en coordonnées polaires', skill: 'Calculer une intégrale double de fonction positive',
      statement: r`On note $D = ${D}$ et
$$I = \iint_D \dfrac{${c}}{(${a} + x^2 + y^2)^{${k}}}\,dx\,dy.$$

Le résultat s'écrit $I = q\,\pi$ avec $q$ rationnel. **Donner $q$.**

${REEL}`,
      answer: qa(num, den), placeholder: 'Ex. : 3/8',
      hint1: r`La fonction ne dépend que de la distance à l'origine. Quel changement de variables s'impose ?`, hint2: r`$dx\,dy = r\,dr\,d\theta$, avec $r > 0$ et $\theta \in ${angT}$. Le facteur $r$ donne une primitive immédiate.`,
      solution: r`La fonction est positive : l'intégrale a un sens dans $[0 ; +\infty]$. En coordonnées polaires, $\theta$ décrit $${angT}$ et $r$ décrit $]0 ; +\infty[$. D'après le théorème de Tonelli,
$$I = ${ang[0] === ang[1] ? r`\pi` : ang[0] === 2 ? r`2\pi` : r`\frac{\pi}{2}`} \times \int_0^{+\infty} \dfrac{${c === 1 ? '' : c}r}{(${a} + r^2)^{${k}}}\,dr.$$

Une primitive de $\dfrac{r}{(${a} + r^2)^{${k}}}$ est $-\dfrac{1}{${2 * (k - 1)}(${a} + r^2)${k === 2 ? '' : `^{${k - 1}}`}}$. L'intégrale de cette fraction vaut donc $${ff(1, 2 * (k - 1) * a ** (k - 1))}$.

$$I = ${ang[0] === ang[1] ? r`\pi` : ang[0] === 2 ? r`2\pi` : r`\frac{\pi}{2}`} \times ${c === 1 ? '' : `${c} \\times `}${ff(1, 2 * (k - 1) * a ** (k - 1))} = ${ff(num, den) === '1' ? '' : ff(num, den) + r`\,`}\pi.$$

L'intégrale est finie car l'exposant $${k}$ est strictement supérieur à $1$.`
    });
  };

  // ===================================================================== L3-PRC : probabilités à densité et statistique
  const AR = (x) => +x.toFixed(8);

  const prcMaximum = () => {
    const a = rnd(2, 10), t = rnd(1, a - 1), n = rnd(2, 4), max = Math.random() < 0.55, sup = Math.random() < 0.5, base = max ? t : a - t, q = a ** n, p = base ** n;
    // max ≤ t : (t/a)^n ; min > t : ((a − t)/a)^n ; contraires
    const contraire = max === sup, num = contraire ? q - p : p, V = max ? 'M' : 'm';
    return exo({
      title: 'Maximum ou minimum de variables uniformes', skill: 'Trouver la loi d\'un maximum ou d\'un minimum',
      statement: r`$X_{1}, \dots, X_{${n}}$ sont des variables indépendantes de loi uniforme sur $[0 ; ${a}]$. On note $${V} = ${max ? r`\max` : r`\min`}(X_{1}, \dots, X_{${n}})$.

**Calculer $\mathbb{P}(${V} ${sup ? '>' : r`\le`} ${t})$.**

${REEL}`,
      answer: qa(num, q), placeholder: 'Ex. : 19/27',
      hint1: max ? r`Traduis l'événement $\{M \le ${t}\}$ avec les variables $X_i$ : combien d'entre elles sont inférieures ou égales à $${t}$ ?` : r`Traduis l'événement $\{m > ${t}\}$ avec les variables $X_i$ : combien d'entre elles dépassent $${t}$ ?`,
      hint2: max ? r`$\{M \le ${t}\}$ est l'intersection des $\{X_i \le ${t}\}$, qui sont indépendants.${contraire ? ' Passe ensuite à l\'événement contraire.' : ''}` : r`$\{m > ${t}\}$ est l'intersection des $\{X_i > ${t}\}$, qui sont indépendants.${contraire ? ' Passe ensuite à l\'événement contraire.' : ''}`,
      solution: r`${max ? r`Le maximum est inférieur ou égal à $${t}$ si et seulement si **toutes** les variables le sont.` : r`Le minimum dépasse $${t}$ si et seulement si **toutes** les variables dépassent $${t}$.`} Par indépendance,
$$\mathbb{P}(${V} ${max ? r`\le` : '>'} ${t}) = \mathbb{P}(X_{1} ${max ? r`\le` : '>'} ${t})^{${n}} = \left(${ff(base, a)}\right)^{${n}} = ${ff(p, q)}.$$${contraire ? r`

L'événement demandé est le contraire : $\mathbb{P}(${V} ${sup ? '>' : r`\le`} ${t}) = 1 - ${ff(p, q)} = ${ff(num, q)}$.` : ''}

${max ? r`En remplaçant $${t}$ par $x$, on obtient la fonction de répartition de $M$, puis sa densité en dérivant.` : r`Pour un minimum, on passe par $\mathbb{P}(m > x)$. Pour un maximum, on utiliserait $\mathbb{P}(M \le x)$.`}`
    });
  };

  const prcRepartition = () => {
    const t = rnd(0, 1);
    if (t) {
      const a = rnd(-3, 3), l = rnd(2, 6), b = a + l, k = rnd(1, 3), u = rnd(a - 2, b - 1), v = rnd(Math.max(u, a) + 1, b + 2), F = (x) => (x <= a ? 0 : x >= b ? l ** k : (x - a) ** k), num = F(v) - F(u), X = a ? `(${lin([1, -a], ['x', ''])})` : 'x', J = pick([['<', r`\le`], [r`\le`, r`\le`], [r`\le`, '<']]);
      return exo({
        title: 'Lire une probabilité avec la fonction de répartition', skill: 'Utiliser une fonction de répartition',
        statement: r`La variable $X$ a pour fonction de répartition
$$F(x) = \begin{cases} 0 & \text{si } x < ${a} \\ \dfrac{${pw(k === 1 ? X.replace(/^\((.*)\)$/, '$1') : X, k)}}{${l ** k}} & \text{si } ${a} \le x \le ${b} \\ 1 & \text{si } x > ${b} \end{cases}$$

**Calculer $\mathbb{P}(${u} ${J[0]} X ${J[1]} ${v})$.**

${REEL}`,
        answer: qa(num, l ** k), placeholder: 'Ex. : 7/9',
        hint1: r`Exprime cette probabilité avec $F(${v})$ et $F(${u})$.`, hint2: r`$\mathbb{P}(u < X \le v) = F(v) - F(u)$. Regarde bien dans quel cas de la définition tombe chaque borne.`,
        solution: r`$F$ est continue : chaque valeur a une probabilité nulle, et les inégalités larges ou strictes donnent le même résultat.
$$\mathbb{P}(${u} ${J[0]} X ${J[1]} ${v}) = F(${v}) - F(${u}).$$

• ${v >= b ? r`$${v} \ge ${b}$, donc $F(${v}) = 1$` : r`$F(${v}) = ${ff(F(v), l ** k)}$`} ;

• ${u <= a ? r`$${u} \le ${a}$, donc $F(${u}) = 0$` : r`$F(${u}) = ${ff(F(u), l ** k)}$`}.

La probabilité est $${ff(num, l ** k)}$.`
      });
    }
    const k = rnd(1, 2), c = rnd(1, 4), u = c + rnd(1, 3), v = u + rnd(1, k === 1 ? 5 : 3), sup = Math.random() < 0.4, C = c ** k, num = sup ? C : C * (v ** k - u ** k), den = sup ? u ** k : u ** k * v ** k;
    return exo({
      title: 'Lire une probabilité avec la fonction de répartition', skill: 'Utiliser une fonction de répartition',
      statement: r`La variable $X$ a pour fonction de répartition
$$F(x) = \begin{cases} 0 & \text{si } x < ${c} \\ 1 - \dfrac{${C}}{${pw('x', k)}} & \text{si } x \ge ${c} \end{cases}$$

**Calculer $\mathbb{P}(${sup ? `X > ${u}` : r`${u} < X \le ${v}`})$.**

${REEL}`,
      answer: qa(num, den), placeholder: 'Ex. : 7/9',
      hint1: r`Quelle probabilité donne $F(${u})$ ?`, hint2: sup ? r`$\mathbb{P}(X > ${u}) = 1 - F(${u})$.` : r`$\mathbb{P}(${u} < X \le ${v}) = F(${v}) - F(${u})$.`,
      solution: sup ? r`$F(${u}) = \mathbb{P}(X \le ${u}) = 1 - ${ff(C, u ** k)}$. Par l'événement contraire,
$$\mathbb{P}(X > ${u}) = 1 - F(${u}) = ${ff(C, u ** k)}.$$` : r`$$\mathbb{P}(${u} < X \le ${v}) = F(${v}) - F(${u}) = \left(1 - ${ff(C, v ** k)}\right) - \left(1 - ${ff(C, u ** k)}\right) = ${ff(C, u ** k)} - ${ff(C, v ** k)} = ${ff(num, den)}.$$

**Contrôle.** $F$ est croissante, donc le résultat est positif.`
    });
  };

  const prcTchebychev = () => {
    const m = rnd(5, 60), s2 = rnd(1, 24), moy = Math.random() < 0.6, n = moy ? pick([10, 20, 25, 40, 50, 80, 100, 200]) : 1; let d; do { d = moy ? rnd(1, 4) : rnd(2, 12); } while (s2 >= n * d * d);
    const V = moy ? r`\overline{X}_{${n}}` : 'X', dans = Math.random() < 0.4, num = dans ? n * d * d - s2 : s2, den = n * d * d;
    return exo({
      title: 'Borne de Bienaymé-Tchebychev', skill: 'Encadrer une probabilité sans connaître la loi',
      statement: r`${moy ? r`$X_{1}, \dots, X_{${n}}$ sont des variables indépendantes et de même loi, d'espérance $${m}$ et de variance $${s2}$. On note $\overline{X}_{${n}}$ leur moyenne.` : r`$X$ est une variable d'espérance $${m}$ et de variance $${s2}$. On ne connaît pas sa loi.`}

**Quel ${dans ? 'minorant' : 'majorant'} de $\mathbb{P}(${dans ? `${m - d} < ${V} < ${m + d}` : r`|${V} - ${m}| \ge ${d}`})$ l'inégalité de Bienaymé-Tchebychev donne-t-elle ?**

${REEL}`,
      answer: qa(num, den), placeholder: 'Ex. : 3/16',
      hint1: dans ? r`Écris l'événement contraire avec une valeur absolue.` : moy ? r`Commence par la variance de la moyenne, et non celle d'une seule variable.` : r`L'inégalité utilise la variance et l'écart $${d}$.`,
      hint2: r`$\mathbb{P}(|Y - \mathbb{E}[Y]| \ge a) \le \dfrac{\text{Var}(Y)}{a^2}$${moy ? r`, et la variance d'une moyenne de $n$ variables indépendantes est divisée par $n$` : ''}.`,
      solution: r`${moy ? r`Par linéarité, $\mathbb{E}\left[${V}\right] = ${m}$. Par indépendance, $\text{Var}\left(${V}\right) = \dfrac{${s2}}{${n}}${pgcd(s2, n) > 1 ? ` = ${ff(s2, n)}` : ''}$.

` : ''}L'inégalité de Bienaymé-Tchebychev donne
$$\mathbb{P}(|${V} - ${m}| \ge ${d}) \le \dfrac{${moy ? ff(s2, n) : s2}}{${d}^2} = ${ff(s2, den)}.$$${dans ? r`

L'événement $\{${m - d} < ${V} < ${m + d}\}$ est le contraire : sa probabilité est au moins $1 - ${ff(s2, den)} = ${ff(num, den)}$.` : ''}

Cette borne est valable pour toute loi de variance $${s2}$ : elle est souvent très large.`
    });
  };

  const prcFigure = () => {
    let f, a, b, S, p; const A = (x, y) => { let s = 0; for (let i = x; i < y; i++) s += f[i] + f[i + 1]; return s; };
    do { f = [pick([0, 0, 1, 2]), ...Array.from({ length: 5 }, () => rnd(0, 5)), pick([0, 0, 1])]; a = rnd(0, 4); b = rnd(a + 1, 6); S = A(0, 6); p = A(a, b); } while (p < 3 || p >= S || S < 12 || S > 40 || f.every((y, i) => !i || y === f[i - 1]));
    const P = plan(0, 6, 0, 5, 44, 30), Q = f.map((y, x) => [x, y]), Z = [[a, 0], ...Q.filter(([x]) => x >= a && x <= b), [b, 0]];
    const fig = svg(P.w, P.h, `Quadrillage d'unité 1. La courbe de g, bleue, est la ligne brisée qui joint les points ${points(Q)}. La partie du plan sous la courbe, entre x = ${a} et x = ${b}, est coloriée en vert.`, P.body + polygone(Z.map(([x, y]) => [P.X(x), P.Y(y)]), GREEN) + ligne(Q.map(([x, y]) => [P.X(x), P.Y(y)]), BLUE) + Q.map(([x, y]) => dot(P.X(x), P.Y(y), BLUE, 3)).join(''));
    return exo({
      title: 'Lire une probabilité sur une courbe', skill: 'Relier une densité à une aire',
      statement: r`Une variable $X$, à valeurs dans $[0 ; 6]$, a pour densité $f = c\,g$, où $c$ est une constante et où $g$ est la fonction représentée ci-dessous.${fig}**Calculer $\mathbb{P}(${a} \le X \le ${b})$.**

${REEL}`,
      answer: qa(p, S), placeholder: 'Ex. : 5/12',
      hint1: r`Quelle doit être l'aire totale sous la courbe d'une densité ? Que vaut-elle pour $g$ ?`, hint2: r`$\mathbb{P}(${a} \le X \le ${b})$ est le quotient de l'aire verte par l'aire totale sous la courbe de $g$. Découpe en trapèzes de largeur $1$.`,
      solution: r`**Aire totale.** On découpe en trapèzes de largeur $1$ :
$$\int_0^6 g = ${Array.from({ length: 6 }, (_, i) => r`\frac{${lin([f[i], f[i + 1]], ['', ''])}}{2}`).join(' + ')} = ${ff(S, 2)}.$$

Une densité a une intégrale égale à $1$, donc $c = ${ff(2, S)}$.

**Aire verte.** Entre $${a}$ et $${b}$, l'aire sous la courbe de $g$ vaut $${ff(p, 2)}$. Donc
$$\mathbb{P}(${a} \le X \le ${b}) = c \times ${ff(p, 2)} = ${ff(2, S)} \times ${ff(p, 2)} = ${ff(p, S)}.$$`
    });
  };

  const prcTransformee = () => {
    const t = rnd(0, 4); let loi, Y, y0, num, den, sol, X0;
    if (t === 0) { const a = rnd(2, 7), k = rnd(2, 3), s = rnd(1, a - 1); loi = r`$X$ suit la loi uniforme sur $[0 ; ${a}]$`; Y = `X^${k}`; y0 = s ** k; num = 1; den = a * k * s ** (k - 1); X0 = r`[0 ; ${a ** k}]`;
      sol = r`Pour $y \in ]0 ; ${a ** k}[$, $\mathbb{P}(Y \le y) = \mathbb{P}(X \le y^{1/${k}}) = \dfrac{y^{1/${k}}}{${a}}$. On dérive : $f_Y(y) = \dfrac{1}{${a}} \times \dfrac{1}{${k}\,x^{${k - 1}}}$ avec $x = y^{1/${k}}$. Pour $y = ${y0}$, $x = ${s}$.`; }
    if (t === 1) { const l = rnd(1, 4), y = rnd(2, 4); loi = r`$X$ suit la loi exponentielle $\mathcal{E}(${l})$`; Y = 'e^X'; y0 = y; num = l; den = y ** (l + 1);
      sol = r`Pour $y > 1$, $\mathbb{P}(Y \le y) = \mathbb{P}(X \le \ln y) = 1 - e^{-${l === 1 ? '' : l}\ln y} = 1 - \dfrac{1}{${pw('y', l)}}$. On dérive : $f_Y(y) = \dfrac{${l}}{y^{${l + 1}}}$.`; }
    if (t === 2) { const a = rnd(1, 3), b = rnd(a + 1, 6), dbl = Math.random() < 0.5, s = dbl ? rnd(1, a) : rnd(a, b); if (s === a || s === b) return prcTransformee(); loi = r`$X$ suit la loi uniforme sur $[-${a} ; ${b}]$`; Y = 'X^2'; y0 = s * s; const n = s < a ? 2 : 1; num = n; den = (a + b) * 2 * s;
      sol = r`Pour $y > 0$, $\mathbb{P}(Y \le y) = \mathbb{P}(-\sqrt{y} \le X \le \sqrt{y})$. Pour $y = ${y0}$, $\sqrt{y} = ${s}$ : ${n === 2 ? r`les deux nombres $-${s}$ et $${s}$ sont dans $[-${a} ; ${b}]$. Autour de cette valeur, $\mathbb{P}(Y \le y) = \dfrac{2\sqrt{y}}{${a + b}}$` : r`seul $${s}$ est dans $[-${a} ; ${b}]$, car $-${s} < -${a}$. Autour de cette valeur, $\mathbb{P}(Y \le y) = \mathbb{P}(X \le \sqrt{y}) = \dfrac{\sqrt{y} + ${a}}{${a + b}}$`}. On dérive : $f_Y(y) = \dfrac{${n}}{${a + b}} \times \dfrac{1}{2\sqrt{y}}$.`; }
    if (t === 3) { const a = rnd(2, 6), c = rnd(1, 4), y = rnd(1, 5); if (c / y >= a) return prcTransformee(); loi = r`$X$ suit la loi uniforme sur $\left]0 ; ${a}\right]$`; Y = r`\dfrac{${c}}{X}`; y0 = y; num = c; den = a * y * y;
      sol = r`Pour $y > ${ff(c, a)}$, $\mathbb{P}(Y \le y) = \mathbb{P}\left(X \ge \dfrac{${c}}{y}\right) = 1 - \dfrac{${c}}{${a}y}$ : la fonction $x \mapsto \frac{${c}}{x}$ est décroissante, donc l'inégalité change de sens. On dérive : $f_Y(y) = \dfrac{${c}}{${a}y^2}$.`; }
    if (t === 4) { const a = rnd(2, 6), k = rnd(2, 4), s = rnd(1, a - 1), y = s; loi = r`$X$ a pour densité $f(x) = \dfrac{${k}${pw('x', k - 1)}}{${a ** k}}$ sur $[0 ; ${a}]$`; Y = r`${a} - X`; y0 = a - y; num = k * s ** (k - 1); den = a ** k;
      sol = r`Pour $y \in [0 ; ${a}]$, $\mathbb{P}(Y \le y) = \mathbb{P}(X \ge ${a} - y) = 1 - F_X(${a} - y)$. On dérive : $f_Y(y) = f(${a} - y)$, qui est bien positive. Pour $y = ${y0}$, on calcule $f(${s})$.`; }
    return exo({
      title: 'Densité d\'une variable transformée', skill: 'Trouver la densité de g(X)',
      statement: r`${loi}. On pose $Y = ${Y}$ et on note $f_Y$ sa densité.

**Calculer $f_Y(${y0})$.**

${REEL}`,
      answer: qa(num, den), placeholder: 'Ex. : 3/16',
      hint1: r`Écris d'abord la fonction de répartition : $\mathbb{P}(Y \le y)$, puis ramène-toi à un événement sur $X$.`, hint2: r`La densité s'obtient en dérivant la fonction de répartition. Vérifie si plusieurs valeurs de $X$ donnent la même valeur de $Y$.`,
      solution: r`On passe par la fonction de répartition.

${sol}

Donc $f_Y(${y0}) = ${ff(num, den)}$.

${t === 4 ? r`Ici, $f_Y(y)$ est simplement $f$ calculée à l'antécédent, car la dérivée de $x \mapsto ${Y.replace('X', 'x')}$ vaut $-1$. En général, il faut diviser par la valeur absolue de la dérivée.` : r`Attention : $f_Y(y)$ n'est pas la densité de $X$ calculée à l'antécédent. Il faut tenir compte de la dérivée.`}`
    });
  };

  const prcCaracteristique = () => {
    const t = rnd(0, 4), a = rnd(2, 6), k = rnd(2, 5), m = rnd(-6, 6, [0]), v = rnd(1, 9), n = rnd(3, 9), q = rnd(2, 5), p = rnd(1, q - 1);
    const c = [
      [r`e^{${lin([m], ['it'])} - ${v === 1 ? '' : v}t^2}`, m, 1, 2 * v, 1, r`\ln\varphi(t) = ${lin([m], ['it'])} - ${v === 1 ? '' : v}t^2`, r`C'est la loi $\mathcal{N}(${m}, ${2 * v})$ : l'exposant est $i\mu t - \frac{\sigma^2t^2}{2}$.`],
      [r`e^{${a}(e^{it} - 1)}`, a, 1, a, 1, r`\ln\varphi(t) = ${a}(e^{it} - 1) = ${a}it - ${ff(a, 2)}t^2 + o(t^2)`, r`C'est la loi de Poisson de paramètre $${a}$.`],
      [r`\dfrac{1}{(1 - ${a}it)^{${k}}}`, a * k, 1, a * a * k, 1, r`\ln\varphi(t) = -${k}\ln(1 - ${a}it) = ${a * k}it - ${ff(a * a * k, 2)}t^2 + o(t^2)`, r`C'est la loi de la somme de $${k}$ variables indépendantes de loi $\mathcal{E}\left(\frac{1}{${a}}\right)$.`],
      [r`\left(${ff(q - p, q)} + ${ff(p, q)}e^{it}\right)^{${n}}`, n * p, q, n * p * (q - p), q * q, r`\ln\varphi(t) = ${n}\ln\left(1 + ${ff(p, q)}(e^{it} - 1)\right) = ${ff(n * p, q)}it - ${ff(n * p * (q - p), 2 * q * q)}t^2 + o(t^2)`, r`C'est la loi binomiale de paramètres $${n}$ et $${ff(p, q)}$.`],
      [r`\dfrac{e^{${lin([m], ['it'])}}}{1 + ${v === 1 ? '' : v}t^2}`, m, 1, 2 * v, 1, r`\ln\varphi(t) = ${lin([m], ['it'])} - \ln(1 + ${v === 1 ? '' : v}t^2) = ${lin([m], ['it'])} - ${v === 1 ? '' : v}t^2 + o(t^2)`, r`C'est une loi à deux exponentielles symétriques autour de $${m}$.`]
    ][t];
    return exo({
      title: 'Moments lus sur une fonction caractéristique', skill: 'Tirer l\'espérance et la variance d\'une fonction caractéristique',
      statement: r`La variable $X$ a pour fonction caractéristique
$$\varphi(t) = \mathbb{E}\left[e^{itX}\right] = ${c[0]}.$$

**Donner l'espérance et la variance de $X$.**

*Écrire un couple (espérance ; variance), par exemple (2 ; 5/3).*`,
      answer: rep([qa(c[1], c[2]), qa(c[3], c[4])]), placeholder: '(… ; …)',
      hint1: r`Développe $\varphi$, ou plutôt $\ln\varphi$, à l'ordre $2$ en $0$.`, hint2: r`$\ln\varphi(t) = i\,\mathbb{E}[X]\,t - \dfrac{\text{Var}(X)}{2}\,t^2 + o(t^2)$ quand $\mathbb{E}[X^2]$ est finie.`,
      solution: r`On utilise le développement en $0$ : $\ln\varphi(t) = i\,\mathbb{E}[X]\,t - \dfrac{\text{Var}(X)}{2}\,t^2 + o(t^2)$.

Ici, $$${c[5]}.$$

Le coefficient de $it$ donne $\mathbb{E}[X] = ${ff(c[1], c[2])}$. Le coefficient de $-t^2$ est la moitié de la variance : $\text{Var}(X) = ${ff(c[3], c[4])}$.

**Contrôle.** ${c[6]}`
    });
  };

  const prcCorriger = () => {
    const n = rnd(2, 12), k = rnd(1, 4), t = rnd(0, 2), d = k === 1 ? r`de loi uniforme sur $[0 ; \theta]$` : r`de densité $f(x) = \dfrac{${k}${pw('x', k - 1)}}{\theta^{${k}}}$ sur $[0 ; \theta]$`;
    if (t === 2) return exo({
      title: 'Corriger le biais d\'un estimateur', skill: 'Rendre un estimateur sans biais',
      statement: r`$X_{1}, \dots, X_{${n}}$ sont indépendantes, de loi uniforme sur $[0 ; \theta]$, avec $\theta > 0$ inconnu. On note $m = \min(X_{1}, \dots, X_{${n}})$.

**Pour quelle constante $c$ l'estimateur $T = c\,m$ de $\theta$ est-il sans biais ?**

${REEL}`,
      answer: String(n + 1), placeholder: 'Un nombre',
      hint1: r`Il faut $\mathbb{E}[T] = \theta$. Quelle est l'espérance de $m$ ? Cherche d'abord sa loi.`, hint2: r`$\mathbb{P}(m > x) = \left(1 - \dfrac{x}{\theta}\right)^{${n}}$ pour $0 \le x \le \theta$, et $\mathbb{E}[m] = \displaystyle\int_0^{\theta} \mathbb{P}(m > x)\,dx$.`,
      solution: r`Pour $0 \le x \le \theta$, par indépendance, $\mathbb{P}(m > x) = \left(1 - \dfrac{x}{\theta}\right)^{${n}}$. Comme $m$ est positive,
$$\mathbb{E}[m] = \int_0^{\theta} \mathbb{P}(m > x)\,dx = \int_0^{\theta} \left(1 - \frac{x}{\theta}\right)^{${n}} dx = \dfrac{\theta}{${n + 1}}.$$

On veut $c\,\mathbb{E}[m] = \theta$, donc $c = ${n + 1}$.

Cet estimateur est sans biais, mais mauvais : il ne dépend que de la plus petite valeur, et son risque ne tend pas vers $0$ quand la taille de l'échantillon augmente.`
    });
    const N = t ? k : n * k; // t = 1 : moyenne ; t = 0 : maximum
    return exo({
      title: 'Corriger le biais d\'un estimateur', skill: 'Rendre un estimateur sans biais',
      statement: r`$X_{1}, \dots, X_{${n}}$ sont indépendantes, ${d}, avec $\theta > 0$ inconnu. On note ${t ? r`$\overline{X}$ leur moyenne` : r`$M = \max(X_{1}, \dots, X_{${n}})$`}.

**Pour quelle constante $c$ l'estimateur $T = c\,${t ? r`\overline{X}` : 'M'}$ de $\theta$ est-il sans biais ?**

${REEL}`,
      answer: qa(N + 1, N), placeholder: 'Ex. : 7/6',
      hint1: t ? r`Il faut $\mathbb{E}[T] = \theta$. Quelle est l'espérance de la moyenne ?` : r`Il faut $\mathbb{E}[T] = \theta$. Quelle est l'espérance de $M$ ? Cherche d'abord sa loi.`,
      hint2: t ? r`Par linéarité, $\mathbb{E}\left[\overline{X}\right] = \mathbb{E}[X_{1}]$. Calcule cette espérance avec la densité.` : r`$\mathbb{P}(M \le x) = \left(\dfrac{x}{\theta}\right)^{${N}}$ pour $0 \le x \le \theta$. La densité de $M$ s'obtient en dérivant.`,
      solution: (t ? r`Par linéarité, $\mathbb{E}\left[\overline{X}\right] = \mathbb{E}[X_{1}] = \displaystyle\int_0^{\theta} x \times ${k === 1 ? r`\dfrac{1}{\theta}` : r`\dfrac{${k}${pw('x', k - 1)}}{\theta^{${k}}}`}\,dx = \dfrac{${k === 1 ? '' : k}\theta}{${k + 1}}$.

On veut $c\,\mathbb{E}\left[\overline{X}\right] = \theta$, donc $c = ${ff(N + 1, N)}$. La taille de l'échantillon ne joue aucun rôle ici.` : r`**Loi de $M$.** Pour $0 \le x \le \theta$, $\mathbb{P}(X_{1} \le x) = ${k === 1 ? r`\dfrac{x}{\theta}` : r`\left(\dfrac{x}{\theta}\right)^{${k}}`}$, donc par indépendance $\mathbb{P}(M \le x) = \left(\dfrac{x}{\theta}\right)^{${N}}$. La densité de $M$ est $\dfrac{${N}x^{${N - 1}}}{\theta^{${N}}}$.

**Espérance.** $$\mathbb{E}[M] = \int_0^{\theta} \dfrac{${N}x^{${N}}}{\theta^{${N}}}\,dx = \dfrac{${N}}{${N + 1}}\,\theta.$$

Le maximum sous-estime $\theta$ en moyenne. On veut $c\,\mathbb{E}[M] = \theta$, donc $c = ${ff(N + 1, N)}$.`).replace('{1}x', '{x')
    });
  };

  const prcConjointe = () => {
    const i = rnd(0, 2), j = rnd(0, 2), c = (j + 1) * (i + j + 2), mono = [i ? pw('x', i) : '', j ? pw('y', j) : ''].join(''), f = c + mono, t = rnd(0, 3), k = rnd(2, 5); let q, num, den, sol;
    if (t === 0) { q = r`\mathbb{E}[X]`; num = i + j + 2; den = i + j + 3; sol = r`Avec cette densité marginale, $\mathbb{E}[X] = \displaystyle\int_0^{\,1} ${i + j + 2}${pw('x', i + j + 2)}\,dx = ${ff(num, den)}$.`; }
    if (t === 1) { q = r`\mathbb{E}[Y]`; num = c; den = (j + 2) * (i + j + 3); sol = r`Pour l'espérance de $Y$, on intègre $y\,f(x, y)$ sur le triangle :
$$\mathbb{E}[Y] = \int_0^{\,1} \left(\int_0^x ${c}${i ? pw('x', i) : ''}${pw('y', j + 1)}\,dy\right)dx = \int_0^{\,1} ${ff(c, j + 2)}${pw('x', i + j + 2)}\,dx = ${ff(num, den)}.$$`; }
    if (t === 2) { q = r`\mathbb{P}\left(X \le \dfrac{1}{${k}}\right)`; num = 1; den = k ** (i + j + 2); sol = r`Avec cette densité marginale, $\mathbb{P}\left(X \le \dfrac{1}{${k}}\right) = \displaystyle\int_0^{1/${k}} ${i + j + 2}${pw('x', i + j + 1)}\,dx = \left(\dfrac{1}{${k}}\right)^{${i + j + 2}} = ${ff(num, den)}$.`; }
    if (t === 3) { q = r`\mathbb{P}\left(Y \le \dfrac{X}{${k}}\right)`; num = 1; den = k ** (j + 1); sol = r`L'événement impose $0 < y \le \frac{x}{${k}}$ :
$$\mathbb{P}\left(Y \le \dfrac{X}{${k}}\right) = \int_0^{\,1} \left(\int_0^{x/${k}} ${f}\,dy\right)dx = \int_0^{\,1} ${ff(i + j + 2, den)}${pw('x', i + j + 1)}\,dx = ${ff(num, den)}.$$`; }
    return exo({
      title: 'Couple de densité donnée sur un triangle', skill: 'Calculer avec une densité conjointe',
      statement: r`Le couple $(X, Y)$ a pour densité
$$f(x, y) = \begin{cases} ${f} & \text{si } 0 < y < x < 1 \\ 0 & \text{sinon} \end{cases}$$

**Calculer $${q}$.**

${REEL}`,
      answer: qa(num, den), placeholder: 'Ex. : 3/8',
      hint1: r`Dessine le domaine où la densité n'est pas nulle : c'est un triangle, pas le carré.`, hint2: r`À $x$ fixé dans $]0 ; 1[$, $y$ ne varie que de $0$ à ${t === 3 ? r`$\frac{x}{${k}}$ pour l'événement étudié` : '$x$'}.`,
      solution: r`Le domaine est le triangle $0 < y < x < 1$ : à $x$ fixé, $y$ varie de $0$ à $x$.

${t === 0 || t === 2 ? r`**Loi de $X$.** Pour $0 < x < 1$, $f_X(x) = \displaystyle\int_0^x ${f}\,dy = ${i + j + 2}${pw('x', i + j + 1)}$.

` : ''}${sol}

$X$ et $Y$ ne sont pas indépendantes : le domaine n'est pas un rectangle, et connaître $X$ limite les valeurs de $Y$.`
    });
  };

  const prcRejet = () => {
    const [al, z] = pick([[r`5\,\%`, 1.645], [r`1\,\%`, 2.326], [r`10\,\%`, 1.282]]), n = pick([4, 16, 25, 64, 100, 400]), s = rnd(1, 12), m = rnd(10, 90), haut = Math.random() < 0.6, e = AR(z * s / Math.sqrt(n)), c = AR(haut ? m + e : m - e), S = haut ? '>' : '<';
    return exo({
      title: 'Région de rejet d\'un test unilatéral', skill: 'Construire la région de rejet d\'un test',
      statement: r`On mesure $${n}$ valeurs indépendantes de loi $\mathcal{N}(\mu, \sigma^2)$, avec $\sigma = ${s}$ connu. On teste
$$H_0 : \mu = ${m} \qquad \text{contre} \qquad H_1 : \mu ${S} ${m}$$
au niveau $${al}$. On rejette $H_0$ quand la moyenne observée $\overline{x}$ vérifie $\overline{x} ${haut ? r`\ge` : r`\le`} c$. On donne $\Phi(${dec(z)}) \approx ${dec({ 1.645: 0.95, 2.326: 0.99, 1.282: 0.9 }[z])}$.

**Calculer $c$.**

*Écrire la valeur décimale obtenue avec ce nombre, sans arrondir.*`,
      answer: dt(c), placeholder: 'Ex. : 21,316',
      hint1: r`Quelle est la loi de $\overline{X}$ si $H_0$ est vraie ? Quelles valeurs de $\overline{X}$ font penser à $H_1$ ?`, hint2: r`Sous $H_0$, $\dfrac{\overline{X} - ${m}}{${s}/\sqrt{${n}}}$ suit $\mathcal{N}(0, 1)$. Tout le risque est du même côté : on utilise $${dec(z)}$ et non le quantile d'un test bilatéral.`,
      solution: r`Si $H_0$ est vraie, $\overline{X}$ suit la loi normale d'espérance $${m}$ et d'écart-type $\dfrac{${s}}{\sqrt{${n}}} = ${dec(AR(s / Math.sqrt(n)))}$.

On rejette pour les ${haut ? 'grandes' : 'petites'} valeurs, car elles sont en faveur de $H_1$. On veut $\mathbb{P}(\overline{X} ${haut ? r`\ge` : r`\le`} c) = ${al}$ sous $H_0$, donc
$$c = ${m} ${haut ? '+' : '-'} ${dec(z)} \times ${dec(AR(s / Math.sqrt(n)))} = ${dec(c)}.$$

Le quantile d'un test bilatéral serait plus grand : il partage le risque entre les deux côtés.`
    });
  };

  const prcRisque = () => {
    const m = rnd(1, 9), s = rnd(1, 9), n = rnd(2, 12), N = n * m * m, D = N + s * s;
    if (Math.random() < 0.5) return exo({
      title: 'Réduire le risque en acceptant un biais', skill: 'Comparer le biais et la variance d\'un estimateur',
      statement: r`$X_{1}, \dots, X_{${n}}$ sont indépendantes, d'espérance $\mu$ et de variance $\sigma^2$. Pour estimer $\mu$, on étudie $T_c = c\,\overline{X}$, où $c$ est une constante.

**Quand $\mu = ${m}$ et $\sigma = ${s}$, pour quelle valeur de $c$ le risque quadratique $\mathbb{E}\left[(T_c - \mu)^2\right]$ est-il minimal ?**

${REEL}`,
      answer: qa(N, D), placeholder: 'Ex. : 16/17',
      hint1: r`Écris le risque comme somme de la variance et du carré du biais.`, hint2: r`$\text{Var}(T_c) = c^2\,\dfrac{\sigma^2}{n}$ et le biais vaut $(c - 1)\mu$. Le risque est un trinôme en $c$.`,
      solution: r`Le biais de $T_c$ est $c\mu - \mu = (c - 1)\mu$, et sa variance est $c^2\,\dfrac{\sigma^2}{n}$. Le risque est donc
$$R(c) = c^2 \times ${ff(s * s, n)} + (c - 1)^2 \times ${m * m}.$$

Sa dérivée est $R'(c) = 2c \times ${ff(s * s, n)} + 2(c - 1) \times ${m * m}$. Elle s'annule pour
$$c = \dfrac{${m * m}}{${m * m} + ${ff(s * s, n)}} = ${ff(N, D)}.$$

Le trinôme a un coefficient dominant positif : c'est un minimum. Comme $c < 1$, l'estimateur le moins risqué est biaisé. Mais ce $c$ dépend de $\mu$, qui est inconnu : on ne peut pas l'utiliser tel quel.`
    });
    const q = rnd(2, 5), p = q - 1, num = p * p * s * s + n * m * m, den = q * q * n;
    return exo({
      title: 'Réduire le risque en acceptant un biais', skill: 'Comparer le biais et la variance d\'un estimateur',
      statement: r`$X_{1}, \dots, X_{${n}}$ sont indépendantes, d'espérance $\mu$ et de variance $\sigma^2$. Pour estimer $\mu$, on utilise $T = ${ff(p, q)}\,\overline{X}$.

**Quand $\mu = ${m}$ et $\sigma = ${s}$, calculer le risque quadratique $\mathbb{E}\left[(T - \mu)^2\right]$.**

${REEL}`,
      answer: qa(num, den), placeholder: 'Ex. : 16/17',
      hint1: r`Ce risque n'est pas seulement une variance, car $T$ est biaisé.`, hint2: r`$\mathbb{E}\left[(T - \mu)^2\right] = \text{Var}(T) + (\mathbb{E}[T] - \mu)^2$.`,
      solution: r`**Biais.** $\mathbb{E}[T] - \mu = ${ff(p, q)} \times ${m} - ${m} = ${ff(-m, q)}$.

**Variance.** $\text{Var}(T) = \left(${ff(p, q)}\right)^2 \times \dfrac{${s * s}}{${n}} = ${ff(p * p * s * s, den)}$.

**Risque.** $$\mathbb{E}\left[(T - \mu)^2\right] = ${ff(p * p * s * s, den)} + ${ff(m * m, q * q)} = ${ff(num, den)}.$$

Celui de $\overline{X}$ est $\dfrac{${s * s}}{${n}}${pgcd(s * s, n) > 1 ? ` = ${ff(s * s, n)}` : ''}$ : ici, l'estimateur biaisé $T$ est ${num * n < s * s * den ? 'meilleur' : num * n === s * s * den ? 'aussi bon' : 'moins bon'}.`
    });
  };

  const prcErreur = () => {
    const k = rnd(2, 6), n = pick([25, 36, 49, 64, 100]), m = rnd(5, 40), b = pick([
      { intro: r`Un étudiant cherche la densité de $Y = X^2$, où $X$ suit la loi uniforme sur $[-1 ; 1]$.`, fausse: 2,
        lignes: [r`$X$ a pour densité $\dfrac{1}{2}$ sur $[-1 ; 1]$, et $Y$ prend ses valeurs dans $[0 ; 1]$.`, r`Pour $0 < y < 1$, $\mathbb{P}(Y \le y) = \mathbb{P}(X \le \sqrt{y}) = \dfrac{1 + \sqrt{y}}{2}$.`, r`En dérivant, $f_Y(y) = \dfrac{1}{4\sqrt{y}}$ sur $]0 ; 1[$.`],
        pourquoi: r`$X^2 \le y$ équivaut à $-\sqrt{y} \le X \le \sqrt{y}$ : les valeurs négatives de $X$ sont oubliées.`, correction: r`$\mathbb{P}(Y \le y) = \mathbb{P}(-\sqrt{y} \le X \le \sqrt{y}) = \sqrt{y}$, donc $f_Y(y) = \frac{1}{2\sqrt{y}}$. Son intégrale sur $]0 ; 1[$ vaut bien $1$, alors que celle de l'étudiant vaut $\frac{1}{2}$.` },
      { intro: r`Avec $${n}$ mesures de loi $\mathcal{N}(\mu, ${k * k})$, une étudiante a trouvé une moyenne $\overline{x} = ${m}$. Elle construit un intervalle de confiance.`, fausse: 4,
        lignes: [r`$\overline{X}$ suit la loi $\mathcal{N}\left(\mu, \dfrac{${k * k}}{${n}}\right)$.`, r`Donc $\mathbb{P}\left(|\overline{X} - \mu| \le 1{,}96 \times \dfrac{${k}}{${Math.sqrt(n)}}\right) \approx 0{,}95$.`, r`L'intervalle calculé est $I = \left[${m} - 1{,}96 \times \dfrac{${k}}{${Math.sqrt(n)}}\, ;\, ${m} + 1{,}96 \times \dfrac{${k}}{${Math.sqrt(n)}}\right]$.`, r`La probabilité que le nombre $\mu$ soit dans cet intervalle $I$ est donc $0{,}95$.`],
        pourquoi: r`$I$ est un intervalle fixé et $\mu$ est un nombre : plus rien n'est aléatoire. Soit $\mu$ est dans $I$, soit il n'y est pas.`, correction: r`Le niveau $95\,\%$ décrit la méthode : sur un grand nombre d'échantillons, environ $95\,\%$ des intervalles ainsi calculés contiennent $\mu$.` },
      { intro: r`Un étudiant étudie $X$ de loi $\mathcal{N}(0, 1)$ et $Y = ${k}X^2$.`, fausse: 3,
        lignes: [r`La densité de $X$ est paire, donc $\mathbb{E}[X] = 0$ et $\mathbb{E}[X^3] = 0$.`, r`$\text{Cov}(X, Y) = \mathbb{E}[XY] - \mathbb{E}[X]\,\mathbb{E}[Y] = ${k}\,\mathbb{E}[X^3] = 0$.`, r`La covariance est nulle, donc $X$ et $Y$ sont indépendantes.`, r`On en déduit $\mathbb{P}(|X| \le 1 \text{ et } Y \le ${k}) = \mathbb{P}(|X| \le 1)\,\mathbb{P}(Y \le ${k})$.`],
        pourquoi: r`Une covariance nulle n'entraîne pas l'indépendance. L'implication est vraie si $(X, Y)$ est un vecteur gaussien, ce qui n'est pas le cas ici.`, correction: r`$Y$ est une fonction de $X$. Les événements $\{|X| \le 1\}$ et $\{Y \le ${k}\}$ sont égaux : la probabilité de leur intersection est $\mathbb{P}(|X| \le 1)$, et non son carré.` },
      { intro: r`Une étudiante teste $H_0 : \mu = ${m}$ contre $H_1 : \mu \neq ${m}$, au niveau $5\,\%$, avec $${n}$ mesures gaussiennes d'écart-type connu.`, fausse: 4,
        lignes: [r`Sous $H_0$, la statistique $Z = \sqrt{${n}}\,\dfrac{\overline{X} - ${m}}{\sigma}$ suit la loi $\mathcal{N}(0, 1)$.`, r`On rejette $H_0$ si $|Z| \ge 1{,}96$.`, r`Les mesures donnent $z = 1{,}${k}$, donc on ne rejette pas $H_0$ au niveau $5\,\%$.`, r`On a donc démontré, avec un risque d'erreur de $5\,\%$, que $\mu = ${m}$.`],
        pourquoi: r`Ne pas rejeter $H_0$ ne la démontre pas : une valeur de $\mu$ proche de $${m}$ donnerait souvent le même résultat.`, correction: r`On conclut seulement que les données ne contredisent pas $H_0$ au niveau $5\,\%$. Le nombre $5\,\%$ est la probabilité de rejeter $H_0$ quand elle est vraie.` },
      { intro: r`Un étudiant estime le paramètre $\lambda$ d'une loi exponentielle avec $${n}$ variables indépendantes $X_i$. Il étudie $T = \dfrac{1}{\overline{X}}$.`, fausse: 3,
        lignes: [r`L'espérance de la loi $\mathcal{E}(\lambda)$ est $\dfrac{1}{\lambda}$.`, r`Par linéarité, $\mathbb{E}\left[\overline{X}\right] = \dfrac{1}{\lambda}$.`, r`Donc $\mathbb{E}[T] = \dfrac{1}{\mathbb{E}\left[\overline{X}\right]} = \lambda$.`, r`L'estimateur $T$ est donc sans biais.`],
        pourquoi: r`L'espérance d'un inverse n'est pas l'inverse de l'espérance : seule une fonction affine se comporte ainsi en général.`, correction: r`La somme $\sum X_i$ suit une loi gamma, et le calcul donne $\mathbb{E}[T] = \frac{${n}}{${n - 1}}\lambda$ : $T$ surestime $\lambda$ en moyenne. Il reste convergent.` },
      { intro: r`Une étudiante cherche la loi approchée de $S = X_{1} + \dots + X_{${n}}$, où les $X_i$ sont indépendantes, de même loi que $X$, d'espérance $${m}$ et de variance $${k}$.`, fausse: 3,
        lignes: [r`Par linéarité, $\mathbb{E}[S] = ${n} \times ${m} = ${n * m}$.`, r`Les variables sont indépendantes, de même loi et de variance finie : le théorème central limite s'applique.`, r`$S$ a la même loi que $${n}X$, donc $\text{Var}(S) = ${n}^2 \times ${k} = ${n * n * k}$.`, r`$S$ suit donc à peu près la loi $\mathcal{N}(${n * m}, ${n * n * k})$.`],
        pourquoi: r`Additionner $${n}$ variables indépendantes n'est pas multiplier l'une d'elles par $${n}$ : les écarts se compensent en partie.`, correction: r`Par indépendance, les variances s'ajoutent : $\text{Var}(S) = ${n} \times ${k} = ${n * k}$, et $S$ suit à peu près $\mathcal{N}(${n * m}, ${n * k})$.` }
    ]);
    return G._errorQuestion(Object.assign({ sujet: 'raisonner avec des variables aléatoires', competence: 'Contrôler un raisonnement probabiliste ou statistique', indice: 'Pour chaque ligne, demande-toi quelle propriété est utilisée et si ses hypothèses sont vérifiées.', indice2: 'Repère ce qui est aléatoire et ce qui est fixé, et les formules valables seulement pour des variables indépendantes ou pour une fonction affine.' }, b), 'L3-PRC', 3);
  };

  const prcJuger = () => juger({
    titre: 'Probabilités et statistique : juger des affirmations', competence: 'Connaître les hypothèses et les contre-exemples en probabilités',
    sujet: r`Les variables aléatoires sont réelles et définies sur un même espace.`,
    indice: r`Teste chaque affirmation sur des cas simples : une loi uniforme sur un petit intervalle, $Y = X^2$, $Y = -X$, une moyenne empirique.`,
    vrai: [
      propo(r`Si $X$ a une fonction de répartition $F$ continue et strictement croissante sur $\mathbb{R}$, alors $F(X)$ suit la loi uniforme sur $]0 ; 1[$.`, 1, r`$\mathbb{P}(F(X) \le u) = \mathbb{P}(X \le F^{-1}(u)) = u$.`),
      propo(r`Si $X_n \to X$ en probabilité, alors $X_n \to X$ en loi.`, 1, r`C'est une implication du cours. La réciproque est fausse en général, mais vraie si la limite est constante.`),
      propo(r`Si $(X, Y)$ est un vecteur gaussien et si $\text{Cov}(X, Y) = 0$, alors $X$ et $Y$ sont indépendantes.`, 1, r`La matrice de covariance est diagonale, donc la fonction caractéristique du couple est un produit.`),
      propo(r`Un estimateur biaisé peut avoir un risque quadratique plus petit qu'un estimateur sans biais.`, 1, r`Le risque est la somme de la variance et du carré du biais : un petit biais peut faire beaucoup baisser la variance.`),
      propo(r`Quand on multiplie la taille de l'échantillon par $4$, la largeur de l'intervalle de confiance d'une moyenne ($\sigma$ connu) est divisée par $2$.`, 1, r`La largeur est proportionnelle à $\frac{1}{\sqrt{n}}$.`),
      propo(r`Si $\mathbb{E}[(T_n - \theta)^2] \to 0$, alors $T_n \to \theta$ en probabilité.`, 1, r`D'après l'inégalité de Markov, $\mathbb{P}(|T_n - \theta| \ge \varepsilon) \le \frac{1}{\varepsilon^2}\mathbb{E}[(T_n - \theta)^2]$.`)
    ],
    faux: [
      propo(r`Une densité ne prend que des valeurs inférieures ou égales à $1$.`, 0, r`La densité de la loi uniforme sur $\left[0 ; \frac{1}{2}\right]$ vaut $2$. C'est l'intégrale qui vaut $1$.`),
      propo(r`Si $X$ et $Y$ suivent des lois normales, alors $X + Y$ suit une loi normale.`, 0, r`Il faut que le couple soit gaussien, par exemple par indépendance. Si $X$ est normale centrée et si $Y = \varepsilon X$, où $\varepsilon = \pm 1$ est un signe tiré à pile ou face, indépendamment de $X$, alors $Y$ est normale et $X + Y$ est nulle avec une probabilité $\frac{1}{2}$.`),
      propo(r`Si $X_n \to X$ en loi, alors $X_n - X \to 0$ en loi.`, 0, r`Si $X$ suit $\mathcal{N}(0, 1)$ et $X_n = -X$, toutes les $X_n$ ont la loi de $X$, mais $X_n - X = -2X$.`),
      propo(r`La $p$-valeur d'un test est la probabilité que $H_0$ soit vraie.`, 0, r`C'est la probabilité, calculée en supposant $H_0$ vraie, d'une valeur au moins aussi extrême que celle observée.`),
      propo(r`Si $T$ est un estimateur sans biais de $\theta$, alors $T^2$ est un estimateur sans biais de $\theta^2$.`, 0, r`$\mathbb{E}[T^2] = \theta^2 + \text{Var}(T)$, qui dépasse $\theta^2$ dès que $T$ n'est pas constante.`),
      propo(r`Toute variable à densité a une espérance.`, 0, r`La loi de Cauchy, de densité $\frac{1}{\pi(1 + x^2)}$, n'en a pas : $\int \frac{|x|}{1 + x^2}\,dx$ diverge.`)
    ]
  });

  const prcOrdre = () => pick([
    () => preuve('inégalité de Bienaymé-Tchebychev', r`$X$ admet une variance, et $a > 0$. On veut montrer que $\mathbb{P}(|X - \mathbb{E}[X]| \ge a) \le \dfrac{\text{Var}(X)}{a^2}$, sans admettre l'inégalité de Markov.`, [
      r`On pose $Y = (X - \mathbb{E}[X])^2$. C'est une variable positive, d'espérance $\text{Var}(X)$.`,
      r`On compare cette variable $Y$ à une indicatrice : $a^2\,\mathbf{1}_{\{Y \ge a^2\}} \le Y$, que $Y$ dépasse $a^2$ ou non.`,
      r`En prenant l'espérance de cette inégalité, on obtient $a^2\,\mathbb{P}(Y \ge a^2) \le \mathbb{E}[Y] = \text{Var}(X)$.`,
      r`Or les événements $\{Y \ge a^2\}$ et $\{|X - \mathbb{E}[X]| \ge a\}$ sont égaux. On remplace, puis on divise par $a^2$.`
    ], r`on majore une indicatrice, puis on prend l'espérance : c'est l'idée de toutes les inégalités de ce type.`),
    () => preuve('loi faible des grands nombres', r`$X_{1}, X_{2}, \dots$ sont indépendantes, de même loi, d'espérance $\mu$ et de variance $\sigma^2$. On veut montrer que $\overline{X}_n \to \mu$ en probabilité.`, [
      r`Par linéarité, $\mathbb{E}\left[\sum_{i=1}^n X_i\right] = n\mu$. Par indépendance, $\text{Var}\left(\sum_{i=1}^n X_i\right) = n\sigma^2$.`,
      r`On divise cette somme par $n$ : $\mathbb{E}\left[\overline{X}_n\right] = \mu$ et $\text{Var}\left(\overline{X}_n\right) = \frac{n\sigma^2}{n^2} = \frac{\sigma^2}{n}$.`,
      r`Soit $\varepsilon > 0$. Avec cette espérance et cette variance, l'inégalité de Bienaymé-Tchebychev donne $\mathbb{P}(|\overline{X}_n - \mu| \ge \varepsilon) \le \frac{\sigma^2}{n\varepsilon^2}$.`,
      r`À $\varepsilon$ fixé, ce majorant tend vers $0$ quand $n \to +\infty$ : c'est la convergence en probabilité.`
    ], r`l'indépendance sert une seule fois, pour additionner les variances.`),
    () => preuve('théorème central limite', r`Les $X_i$ sont i.i.d., d'espérance $\mu$ et de variance $\sigma^2 > 0$. On pose $Z_n = \dfrac{X_{1} + \dots + X_n - n\mu}{\sigma\sqrt{n}}$. On veut montrer que $Z_n \to \mathcal{N}(0, 1)$ en loi.`, [
      r`On centre et on réduit : $Y_i = \frac{X_i - \mu}{\sigma}$. Ces variables sont i.i.d., centrées, de variance $1$, et $Z_n = \frac{1}{\sqrt{n}}\sum_{i=1}^n Y_i$.`,
      r`Soit $\varphi$ la fonction caractéristique commune des $Y_i$. Par indépendance, celle de $Z_n$ est $\varphi\left(\frac{t}{\sqrt{n}}\right)^n$.`,
      r`Comme $\mathbb{E}[Y_{1}] = 0$ et $\mathbb{E}[Y_{1}^2] = 1$, cette fonction $\varphi$ vérifie $\varphi(u) = 1 - \frac{u^2}{2} + o(u^2)$ en $0$.`,
      r`On remplace $u$ par $\frac{t}{\sqrt{n}}$ : $\varphi\left(\frac{t}{\sqrt{n}}\right)^n = \left(1 - \frac{t^2}{2n} + o\left(\frac{1}{n}\right)\right)^n \to e^{-t^2/2}$, à $t$ fixé.`,
      r`Cette limite est la fonction caractéristique de $\mathcal{N}(0, 1)$. Le théorème de Lévy permet de conclure.`
    ], r`tout vient du développement limité à l'ordre $2$ : c'est pourquoi seules l'espérance et la variance comptent.`),
    () => preuve('un risque qui tend vers zéro donne un estimateur convergent', r`$T_n$ est un estimateur de $\theta$, de biais $b_n$, avec $b_n \to 0$ et $\text{Var}(T_n) \to 0$. On veut montrer que $T_n \to \theta$ en probabilité.`, [
      r`On note $m_n = \mathbb{E}[T_n]$ et on écrit $T_n - \theta = (T_n - m_n) + b_n$.`,
      r`On élève cette égalité au carré, puis on prend l'espérance : $\mathbb{E}\left[(T_n - \theta)^2\right] = \text{Var}(T_n) + 2b_n\,\mathbb{E}[T_n - m_n] + b_n^2$.`,
      r`Le terme du milieu est nul, car $\mathbb{E}[T_n] = m_n$. Le risque vaut donc $\text{Var}(T_n) + b_n^2$, et il tend vers $0$.`,
      r`Soit $\varepsilon > 0$. L'inégalité de Markov, appliquée à $(T_n - \theta)^2$, donne $\mathbb{P}(|T_n - \theta| \ge \varepsilon) \le \frac{1}{\varepsilon^2}\mathbb{E}\left[(T_n - \theta)^2\right]$.`,
      r`Le membre de droite est le risque divisé par $\varepsilon^2$ : il tend vers $0$, ce qui prouve la convergence en probabilité.`
    ], r`le risque se décompose en variance plus carré du biais. S'il tend vers $0$, l'estimateur est convergent.`),
    () => preuve('variance empirique sans biais', r`Les $X_i$ sont i.i.d., d'espérance $\mu$ et de variance $\sigma^2$. On veut montrer que $S_n^2 = \dfrac{1}{n - 1}\displaystyle\sum_{i=1}^n \left(X_i - \overline{X}_n\right)^2$ est un estimateur sans biais de $\sigma^2$.`, [
      r`On pose $Y_i = X_i - \mu$. Ces variables sont centrées, de variance $\sigma^2$, et $X_i - \overline{X}_n = Y_i - \overline{Y}_n$.`,
      r`On développe les carrés avec ces $Y_i$ : $\sum\left(Y_i - \overline{Y}_n\right)^2 = \sum Y_i^2 - n\,\overline{Y}_n^{\,2}$.`,
      r`On prend l'espérance de chacun de ces deux termes : $\mathbb{E}\left[\sum Y_i^2\right] = n\sigma^2$ et $\mathbb{E}\left[n\,\overline{Y}_n^{\,2}\right] = n \times \frac{\sigma^2}{n} = \sigma^2$.`,
      r`Par différence, la somme des carrés des écarts a pour espérance $(n - 1)\sigma^2$.`,
      r`En divisant par $n - 1$, on obtient $\mathbb{E}\left[S_n^2\right] = \sigma^2$.`
    ], r`on divise par $n - 1$ et non par $n$, car la moyenne empirique suit les données et réduit un peu les écarts.`)
  ])();

  const prcVraisemblance = () => {
    const n = rnd(3, 6), t = rnd(0, 6), D = (l) => l.join(r`\ ;\ `); let f, dom = 'x > 0', data, num, den = 1, ll, sol, x;
    if (t === 0) { const N = rnd(8, 30), s = rnd(3, 40); f = r`\theta\,x^{\theta - 1}`; dom = '0 < x < 1'; data = r`$${N}$ observations, avec $\displaystyle\sum_{i=1}^{${N}} \ln x_i = -${s}$`; num = N; den = s; ll = r`${N}\ln\theta - ${s}(\theta - 1)`; sol = r`\dfrac{${N}}{\theta} - ${s}`; }
    if (t === 1) { const N = rnd(8, 30), s = rnd(3, 40); f = r`\dfrac{\theta}{x^{\theta + 1}}`; dom = 'x > 1'; data = r`$${N}$ observations, avec $\displaystyle\sum_{i=1}^{${N}} \ln x_i = ${s}$`; num = N; den = s; ll = r`${N}\ln\theta - ${s}(\theta + 1)`; sol = r`\dfrac{${N}}{\theta} - ${s}`; }
    if (t === 2) { x = Array.from({ length: n }, () => rnd(1, 7)); const s = x.reduce((a, b) => a + b * b, 0); f = r`\dfrac{x}{\theta}\,e^{-x^2/(2\theta)}`; data = `$${D(x)}$`; num = s; den = 2 * n; ll = r`-${n}\ln\theta - \dfrac{${s}}{2\theta} + \text{constante}`; sol = r`-\dfrac{${n}}{\theta} + \dfrac{${s}}{2\theta^2}`; }
    if (t === 3) { x = Array.from({ length: n }, () => rnd(1, 9)); const s = x.reduce((a, b) => a + b, 0), k = rnd(2, 4); f = r`\dfrac{\theta^{${k}}${pw('x', k - 1)}}{${fact(k - 1)}}\,e^{-\theta x}`; if (k === 2) f = r`\theta^2x\,e^{-\theta x}`; data = `$${D(x)}$`; num = k * n; den = s; ll = r`${k * n}\ln\theta - ${s}\theta + \text{constante}`; sol = r`\dfrac{${k * n}}{\theta} - ${s}`; }
    if (t === 4) { do { x = Array.from({ length: n }, () => rnd(1, 30)); } while (x.filter((y) => y === Math.max(...x)).length > 1); f = r`\dfrac{1}{\theta}`; dom = r`0 \le x \le \theta`; data = `$${D(x)}$`; num = Math.max(...x); }
    if (t === 5) { do { x = Array.from({ length: pick([3, 5, 7]) }, () => rnd(1, 30)); } while (new Set(x).size < x.length); f = r`\dfrac{1}{2}\,e^{-|x - \theta|}`; dom = r`x \in \mathbb{R}`; data = `$${D(x)}$`; num = [...x].sort((a, b) => a - b)[(x.length - 1) / 2]; }
    if (t === 6) { do { x = Array.from({ length: n }, () => rnd(1, 30)); } while (x.filter((y) => y === Math.min(...x)).length > 1); f = r`e^{-(x - \theta)}`; dom = r`x \ge \theta`; data = `$${D(x)}$`; num = Math.min(...x); }
    const corr = t <= 3 ? r`**Log-vraisemblance.** $\ln L(\theta) = ${ll}$.

**Dérivée.** $(\ln L)'(\theta) = ${sol}$. Elle est positive avant sa seule racine $\theta = ${ff(num, den)}$ et négative après : c'est bien un maximum.

Donc $\hat{\theta} = ${ff(num, den)}$.` : t === 4 ? r`La vraisemblance vaut $L(\theta) = \dfrac{1}{\theta^{${n}}}$ si **toutes** les observations sont dans $[0 ; \theta]$, c'est-à-dire si $\theta \ge ${num}$, et $0$ sinon.

La fonction $\frac{1}{\theta^{${n}}}$ est décroissante : on prend le plus petit $\theta$ permis, $\hat{\theta} = \max(x_i) = ${num}$.

Dériver ne donnerait rien ici : la dérivée ne s'annule jamais, et le maximum est atteint au bord.` : t === 5 ? r`$\ln L(\theta) = -${x.length}\ln 2 - \displaystyle\sum_i |x_i - \theta|$. Il faut donc rendre minimale la somme des distances de $\theta$ aux observations.

Dans l'ordre croissant : $${D([...x].sort((a, b) => a - b))}$. Quand $\theta$ augmente un peu, la somme augmente de $1$ par observation située à gauche et diminue de $1$ par observation située à droite. Le minimum est atteint quand il y en a autant de chaque côté : c'est la **médiane**, $\hat{\theta} = ${num}$.

Avec une loi normale, on trouverait la moyenne : l'estimateur dépend du modèle choisi.` : r`La vraisemblance vaut $L(\theta) = e^{${n}\theta - ${x.reduce((a, b) => a + b, 0)}}$ si **toutes** les observations sont supérieures ou égales à $\theta$, c'est-à-dire si $\theta \le ${num}$, et $0$ sinon.

Cette expression est croissante en $\theta$ : on prend le plus grand $\theta$ permis, $\hat{\theta} = \min(x_i) = ${num}$.

Dériver ne donnerait rien ici : la dérivée ne s'annule jamais, et le maximum est atteint au bord.`;
    return exo({
      title: 'Maximum de vraisemblance : de la densité à l\'estimation', skill: 'Calculer une estimation du maximum de vraisemblance',
      statement: r`On observe des valeurs indépendantes d'une loi de densité
$$f_\theta(x) = ${f} \quad \text{si } ${dom}, \qquad f_\theta(x) = 0 \quad \text{sinon},$$
où ${t === 5 || t === 6 ? r`$\theta \in \mathbb{R}$` : r`$\theta > 0$`} est inconnu. On a relevé ${data}.

**Calculer l'estimation $\hat{\theta}$ du maximum de vraisemblance.**

${REEL}`.replace(r`\quad \text{si } x \in \mathbb{R}, \qquad f_\theta(x) = 0 \quad \text{sinon},`, r`\quad \text{pour } x \in \mathbb{R},`),
      answer: qa(num, den), placeholder: 'Ex. : 17/6',
      hint1: r`Écris la vraisemblance : c'est le produit des densités $f_\theta(x_i)$, vu comme une fonction de $\theta$.${t === 4 || t === 6 ? r` Pour quels $\theta$ est-elle non nulle ?` : ''}`,
      hint2: t <= 3 ? r`Prends le logarithme : le produit devient une somme. Dérive ensuite par rapport à $\theta$.` : t === 5 ? r`Maximiser $L$ revient à rendre minimale $\sum |x_i - \theta|$. Que se passe-t-il quand $\theta$ dépasse une observation ?` : r`Le domaine de la densité dépend de $\theta$. Étudie le sens de variation de $L$ là où elle n'est pas nulle.`,
      solution: corr
    });
  };

  const prcTaille = () => {
    const [niv, z] = pick([[95, 196], [95, 196], [99, 258], [90, 164]]), prop = Math.random() < 0.5; let s, h, N, D;
    // demi-largeur z σ/√n ≤ h, avec z en centièmes : n ≥ (z σ / (100 h))²
    do { h = prop ? pick([1, 2, 3, 4, 5]) : pick([1, 2, 5, 10, 20, 25, 50]); s = prop ? 1 : rnd(1, 15); N = prop ? z * z : (z * s) ** 2; D = prop ? 4 * h * h : h * h; } while (N / D > 20000 || N / D < 20 || N % D === 0);
    const n = Math.ceil(N / D), H = h / 100, Z = z / 100;
    return exo({
      title: 'Taille d\'échantillon pour une précision donnée', skill: 'Choisir la taille d\'un échantillon',
      statement: prop ? r`On veut estimer une proportion $p$ inconnue par un intervalle de confiance de niveau $${niv}\,\%$, de la forme $\hat{p} \pm ${dec(Z)}\sqrt{\dfrac{\hat{p}(1 - \hat{p})}{n}}$. La demi-largeur doit être au plus $${dec(H)}$, **quelle que soit** la proportion observée $\hat{p}$.

**Quelle est la plus petite taille $n$ qui convient ?**

*Écrire un entier.*` : r`Des mesures indépendantes suivent la loi $\mathcal{N}(\mu, \sigma^2)$, avec $\sigma = ${s}$ connu. On estime $\mu$ par l'intervalle de confiance de niveau $${niv}\,\%$ : $\overline{x} \pm ${dec(Z)}\,\dfrac{\sigma}{\sqrt{n}}$. La demi-largeur doit être au plus $${dec(H)}$.

**Quelle est la plus petite taille $n$ qui convient ?**

*Écrire un entier.*`,
      answer: String(n), placeholder: 'Un entier',
      hint1: prop ? r`Pour quelle valeur de $\hat{p}$ l'intervalle est-il le plus large ?` : r`Écris la condition sur la demi-largeur, puis isole $\sqrt{n}$.`,
      hint2: prop ? r`$\hat{p}(1 - \hat{p}) \le \dfrac{1}{4}$, avec égalité pour $\hat{p} = \dfrac{1}{2}$. La condition devient $\dfrac{${dec(Z)}}{2\sqrt{n}} \le ${dec(H)}$.` : r`On trouve $\sqrt{n} \ge \dfrac{${dec(Z)}\,\sigma}{${dec(H)}}$. N'oublie pas d'élever au carré, puis d'arrondir à l'entier **supérieur**.`,
      solution: prop ? r`La fonction $x \mapsto x(1 - x)$ est maximale en $\frac{1}{2}$, où elle vaut $\frac{1}{4}$. La demi-largeur est donc au plus $${dec(Z)}\sqrt{\dfrac{1}{4n}} = \dfrac{${dec(Z)}}{2\sqrt{n}}$, valeur atteinte si $\hat{p} = \frac{1}{2}$.

On veut $\dfrac{${dec(Z)}}{2\sqrt{n}} \le ${dec(H)}$, soit
$$n \ge \left(\dfrac{${dec(Z)}}{2 \times ${dec(H)}}\right)^2 \approx ${dec(+(N / D).toFixed(2))}.$$

Le plus petit entier est $${mille(n)}$. Pour une précision deux fois meilleure, il faudrait environ quatre fois plus d'observations.` : r`On veut $${dec(Z)} \times \dfrac{${s}}{\sqrt{n}} \le ${dec(H)}$, soit
$$n \ge \left(\dfrac{${dec(Z)} \times ${s}}{${dec(H)}}\right)^2 \approx ${dec(+(N / D).toFixed(2))}.$$

Le plus petit entier est $${mille(n)}$. Pour une précision deux fois meilleure, il faudrait environ quatre fois plus de mesures.`
    });
  };

  const prcSeuil = () => {
    let mu, s, C, n; const z = (k) => (C - k * mu) / (s * Math.sqrt(k)), k0 = rnd(30, 120);
    const ctx = pick([
      ['Une charge de camion', r`Des colis ont des masses indépendantes et de même loi, d'espérance $%m$ kg et d'écart-type $%s$ kg. Un camion peut transporter $%C$ kg.`, 'colis peut-on charger', 'que la charge maximale soit respectée', [8, 40]],
      ['Une file', r`Les durées de traitement de dossiers sont indépendantes et de même loi, d'espérance $%m$ minutes et d'écart-type $%s$ minutes. On dispose de $%C$ minutes.`, 'dossiers peut-on accepter', 'que tout soit traité dans le temps disponible', [4, 15]],
      ['Un câble', r`Des piles ont des durées de vie indépendantes et de même loi, d'espérance $%m$ heures et d'écart-type $%s$ heures. On les utilise l'une après l'autre dans un appareil. On étudie leur durée totale, qui ne doit pas dépasser $%C$ heures.`, 'piles peut-on prévoir', 'que la durée totale ne dépasse pas cette limite', [10, 30]]
    ]);
    do { mu = rnd(...ctx[4]); s = rnd(Math.max(2, Math.round(mu / 6)), Math.round(mu / 2)); C = Math.round((k0 * mu + 1.645 * s * Math.sqrt(k0)) / 10) * 10 + rnd(-1, 2) * 10; for (n = 1; z(n + 1) >= 1.645; n++); } while (n < 30 || z(n) - 1.645 < 0.04 || 1.645 - z(n + 1) < 0.04);
    const racine = (-1.645 * s + Math.sqrt((1.645 * s) ** 2 + 4 * mu * C)) / (2 * mu), M = (x) => (x >= 1000 ? mille(x) : x);
    return exo({
      title: 'Théorème central limite à l\'envers : trouver l\'effectif', skill: 'Résoudre un problème inverse avec le théorème central limite',
      statement: ctx[1].replace('%m', mu).replace('%s', s).replace('%C', M(C)) + r`

On utilise l'approximation du théorème central limite et $\Phi(1{,}645) \approx 0{,}95$.

**Combien de ${ctx[2]} au plus pour ${ctx[3]} avec une probabilité d'au moins $0{,}95$ ?**

*Écrire un entier.*`,
      answer: String(n), placeholder: 'Un entier',
      hint1: r`Note $n$ l'effectif et $S_n$ le total. Quelles sont son espérance et sa variance ? Écris la condition sur la variable centrée réduite.`, hint2: r`On obtient $${mu}n + 1{,}645 \times ${s === 1 ? '' : s}\sqrt{n} \le ${M(C)}$. Pose $u = \sqrt{n}$ : c'est une inéquation du second degré.`.replace(r`\times \sqrt`, r`\sqrt`),
      solution: r`Le total $S_n$ a pour espérance $${mu}n$ et pour écart-type $${s === 1 ? '' : s}\sqrt{n}$. D'après le théorème central limite,
$$\mathbb{P}(S_n \le ${M(C)}) \approx \Phi\left(\dfrac{${M(C)} - ${mu}n}{${s === 1 ? '' : s}\sqrt{n}}\right).$$

Il faut $\dfrac{${M(C)} - ${mu}n}{${s === 1 ? '' : s}\sqrt{n}} \ge 1{,}645$. Avec $u = \sqrt{n}$, cela s'écrit
$$${mu}u^2 + ${dec(AR(1.645 * s))}\,u - ${M(C)} \le 0.$$

La racine positive est $u \approx ${dec(+racine.toFixed(3))}$, donc $n \le u^2 \approx ${dec(+(racine * racine).toFixed(2))}$. Le plus grand entier est $${n}$.

**Contrôle.** Le quotient vaut environ $${dec(+z(n).toFixed(2))}$ pour $n = ${n}$ et $${dec(+z(n + 1).toFixed(2))}$ pour $n = ${n + 1}$. Diviser simplement $${M(C)}$ par $${mu}$ donnerait $${Math.floor(C / mu)}$, trop optimiste : la limite serait dépassée environ une fois sur deux.`
    });
  };

  Object.assign(G, {
    'complement_L3-SDF'(tier) {
      return tire(tier, {
        1: [sdfPosition, sdfPoint, sdfDomaine],
        2: [sdfAlternee, sdfFigure, sdfInfini],
        3: [sdfSeuil, sdfArgument, sdfJuger, sdfErreur, sdfOrdre],
        4: [sdfDeuxSeuils, sdfDeriver, sdfInverse, sdfOrdre]
      });
    },
    'complement_L3-SER'(tier) {
      return tire(tier, {
        1: [serEncadrer, serDerivee, serProduit],
        2: [serFactorielles, serPoles, serBord],
        3: [serEdo, serAutre, serCauchyRiemann, serJuger, serOrdre],
        4: [serPolynome, serRecurrence, serAbel, serOrdre]
      });
    },
    'complement_L3-FOU'(tier) {
      return tire(tier, {
        1: [fouComplexes, fouMoyenne, fouParite],
        2: [fouSomme, fouCreneau, fouDistance],
        3: [fouChoisir, fouRegularite, fouJuger, fouOrdre],
        4: [fouEquation, fouImpulsion, fouMinimum, fouOrdre]
      });
    },
    'complement_L3-GPR'(tier) {
      return tire(tier, {
        1: [gprInfini, gprRapport, gprDistance],
        2: [gprConique, gprCercleFigure, gprAligner],
        3: [gprTroisPoints, gprParabole, gprCercle, gprJuger, gprOrdre],
        4: [gprFuite, gprSuite, gprPoids, gprOrdre]
      });
    },
    'complement_L3-NUM'(tier) {
      return tire(tier, {
        1: [numErreur, numDominante, numRayleigh],
        2: [numPuissance, numRelaxation, numProgramme, numTangente],
        3: [numCorriger, numOrdreMethode, numJacobi, numOmega, numJuger, numOrdre],
        4: [numPoids, numStabilite, numEtapes, numOrdre]
      });
    },
    'complement_L3-PROG'(tier) {
      return tire(tier, {
        1: [progBases, progRapports, progDual],
        2: [progFigure, progPivot, progAdmissible],
        3: [progParametre, progDiagnostic, progMarginal, progJuger, progOrdre],
        4: [progSensibilite, progProjection, progChangement, progOrdre]
      });
    },
    'complement_L3-MES'(tier) {
      return tire(tier, {
        1: [mesMonotone, mesTribu, mesPresque],
        2: [mesExposants, mesDomination, mesSerie, mesNiveau],
        3: [mesTheoreme, mesEchange, mesConcentration, mesErreur, mesJuger, mesOrdre],
        4: [mesChangement, mesFrullani, mesPolaires, mesOrdre]
      });
    },
    'complement_L3-PRC'(tier) {
      return tire(tier, {
        1: [prcMaximum, prcRepartition, prcTchebychev],
        2: [prcFigure, prcTransformee, prcCaracteristique],
        3: [prcCorriger, prcConjointe, prcRejet, prcRisque, prcErreur, prcJuger, prcOrdre],
        4: [prcVraisemblance, prcTaille, prcSeuil, prcOrdre]
      });
    }
  });
})();
