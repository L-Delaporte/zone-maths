/**
 * Agrégation : générateurs dédiés d'analyse fonctionnelle (agreg-12, agreg-13, agreg-17).
 * Chargé avant js/agregGenerators.js, qui les tire (window.MathsGenerators.AGREG_DEDICATED).
 * Recalculs indépendants : scripts/tests/agreg_verify_espaces.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
  const U = window.MathsGenUtils;
  const r = String.raw;
  const R = (a, b) => U.randInt(a, b);
  const NZ = (a, b) => U.randNonZero(a, b);
  const pick = (arr) => U.randChoice(arr);
  const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;
  const fact = (n) => { let v = 1; for (let i = 2; i <= n; i++) v *= i; return v; };
  /** Fraction réduite : saisie « a/b » */
  const inp = (n, d) => {
    if (d < 0) { n = -n; d = -d; }
    const g = U.gcd(n, d);
    return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`;
  };
  const F = (n, d) => `$${U.frac(n, d)}$`;
  const sup = (e) => (e === 1 ? '' : `^{${e}}`);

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

  /** Norme sur R^3 : nom affiché, norme duale (valeur) */
  const NORMS = {
    1: { tex: r`\|\cdot\|_1`, dual: (a) => Math.max(...a.map(Math.abs)), why: r`\max_i |a_i|` },
    2: { tex: r`\|\cdot\|_2`, dual: (a) => Math.round(Math.sqrt(a.reduce((s, x) => s + x * x, 0))), why: r`\sqrt{a_1^2 + a_2^2 + a_3^2}` },
    3: { tex: r`\|\cdot\|_\infty`, dual: (a) => a.reduce((s, x) => s + Math.abs(x), 0), why: r`|a_1| + |a_2| + |a_3|` }
  };
  const QUADS = [[1, 2, 2], [2, 3, 6], [1, 4, 8], [4, 4, 7], [2, 6, 9], [6, 6, 7], [3, 4, 12], [2, 4, 4]];
  const vector = (p) => (p === 2 ? U.shuffleArray(pick(QUADS)).map((x) => pick([-1, 1]) * x) : [NZ(-6, 6), NZ(-6, 6), NZ(-6, 6)]);
  const form = (a) => U.poly(a.map((c, i) => [c, `x_${i + 1}`]));

  const DEDICATED = {
    /** Espaces métriques */
    'agreg-12'(t, id) {
      const fam = {
        /** Borne supérieure de |f'| sur un segment */
        lipschitz() {
          const a = R(0, 3), b = a + R(1, 4);
          if (Math.random() < 0.5) {
            const p = R(1, 6), q = R(1, 4), s = a + q;
            return ask(id, t, 'Constante de Lipschitz sur un segment', 'Montrer qu\'une application est lipschitzienne',
              r`Quelle est la plus petite constante $k$ telle que la fonction $f : x \mapsto \dfrac{${p}}{x + ${q}}$ soit $k$-lipschitzienne sur $[${a} ; ${b}]$ ?`,
              F(p, s * s), [F(p, (b + q) * (b + q)), F(p, s), F(p, q * q), F(p, s * (b + q))],
              r`Pour une fonction de classe $\mathcal{C}^1$ sur un segment, cette constante est le maximum de $|f'|$.`,
              r`$|f'(x)| = \frac{${p}}{(x + ${q})^2}$ est décroissante sur $[${a} ; ${b}]$.`,
              r`$|f'(x)| = \frac{${p}}{(x + ${q})^2}$ est maximale en $x = ${a}$, où elle vaut $\frac{${p}}{${s}^2} = ${U.frac(p, s * s)}$. L'inégalité des accroissements finis montre que cette constante convient ; le taux d'accroissement en $${a}$ tend vers $f'(${a})$, donc aucune constante plus petite ne convient.`, inp(p, s * s));
          }
          const m = NZ(-4, 4), n = NZ(-9, 9);
          const da = 2 * m * a + n, db = 2 * m * b + n, v = Math.max(Math.abs(da), Math.abs(db));
          return ask(id, t, 'Constante de Lipschitz sur un segment', 'Montrer qu\'une application est lipschitzienne',
            r`Quelle est la plus petite constante $k$ telle que la fonction $f : x \mapsto ${U.polyX([m, n, 0])}$ soit $k$-lipschitzienne sur $[${a} ; ${b}]$ ?`,
            `$${v}$`, [`$${Math.min(Math.abs(da), Math.abs(db))}$`, `$${Math.abs(m * (a + b) + n)}$`, `$${2 * Math.abs(m) * b + Math.abs(n)}$`, `$${v + 1}$`],
            r`Pour une fonction de classe $\mathcal{C}^1$ sur un segment, cette constante est le maximum de $|f'|$.`,
            r`$f'$ est affine : $|f'|$ atteint son maximum en une extrémité du segment.`,
            r`$f'(x) = ${U.polyX([2 * m, n])}$ est affine, donc $|f'|$ est maximale en une extrémité. $f'(${a}) = ${da}$ et $f'(${b}) = ${db}$ : la meilleure constante est $${v}$.`, v);
        },
        /** Estimation a priori du théorème du point fixe */
        iterations() {
          const [a, b] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [7, 10], [9, 10]]);
          const d = pick([1, 2, 3, 4, 5]), p = R(2, 6);
          const k = a / b;
          const n = Math.ceil(Math.log(Math.pow(10, -p) * (1 - k) / d) / Math.log(k) - 1e-12);
          const naive = Math.ceil(Math.log(Math.pow(10, -p) / d) / Math.log(k) - 1e-12);
          return ask(id, t, 'Nombre d\'itérations garanti', 'Estimer l\'erreur dans une méthode de point fixe',
            r`Soit $f$ une contraction de rapport $\frac{${a}}{${b}}$ d'un espace métrique complet, $x_{n+1} = f(x_n)$ et $\ell$ son point fixe. On sait que $d(x_0, x_1) = ${d}$. Quel est le plus petit entier $n$ pour lequel l'estimation a priori garantit que $d(x_n, \ell) \leq 10^{-${p}}$ ?`,
            `$${n}$`, [`$${n - 1}$`, `$${n + 1}$`, `$${naive === n ? n + 3 : naive}$`, `$${n + 2}$`],
            r`L'estimation a priori est $d(x_n, \ell) \leq \frac{k^n}{1-k}\,d(x_0, x_1)$.`,
            r`Il faut résoudre $\left(\frac{${a}}{${b}}\right)^n \times ${U.frac(b * d, b - a)} \leq 10^{-${p}}$ ; prenez le logarithme, en faisant attention au signe de $\ln\frac{${a}}{${b}}$.`,
            r`On cherche le plus petit $n$ tel que $\frac{k^n}{1-k} \times ${d} \leq 10^{-${p}}$ avec $k = \frac{${a}}{${b}}$, c'est-à-dire $k^n \leq ${U.frac(b - a, b * d)} \times 10^{-${p}}$. Comme $\ln k < 0$, cela équivaut à $n \geq \frac{\ln\left(${U.frac(b - a, b * d)} \times 10^{-${p}}\right)}{\ln\frac{${a}}{${b}}} \approx ${U.dec(Math.log(Math.pow(10, -p) * (1 - k) / d) / Math.log(k), 2)}$. Donc $n = ${n}$.`, n);
        },
        /** Récurrence affine contractante du plan, point fixe entier */
        affine() {
          const m = R(3, 7);
          const row = () => { let u, v; do { u = NZ(-4, 4); v = NZ(-4, 4); } while (Math.abs(u) + Math.abs(v) >= m); return [u, v]; };
          const [a, b] = row(), [c, d] = row();
          const X = NZ(-5, 5), Y = NZ(-5, 5);
          const E = m * X - a * X - b * Y, G = m * Y - c * X - d * Y;
          const k = Math.max(Math.abs(a) + Math.abs(b), Math.abs(c) + Math.abs(d));
          return ask(id, t, 'Limite d\'une suite récurrente affine du plan', 'Appliquer le théorème du point fixe',
            r`Soit $(x_0, y_0) \in \mathbb{R}^2$ et, pour tout $n \in \mathbb{N}$,
$$x_{n+1} = \frac{1}{${m}}\left(${U.poly([[a, 'x_n'], [b, 'y_n'], [E, '']])}\right), \qquad y_{n+1} = \frac{1}{${m}}\left(${U.poly([[c, 'x_n'], [d, 'y_n'], [G, '']])}\right).$$
Quelle est la limite de la suite $(x_n)$ ?`,
            `$${X}$`, [`$${Y === X ? X + 2 : Y}$`, `$${-X}$`, `$${X + 1}$`, `$${E === X ? X - 2 : E}$`],
            r`Montrez que l'application affine associée est contractante pour la norme $\|\cdot\|_\infty$.`,
            r`La limite est le point fixe $(x, y)$ : résolvez le système linéaire de deux équations obtenu en supprimant les indices.`,
            r`Pour $\|\cdot\|_\infty$, l'application est lipschitzienne de rapport $\frac{${k}}{${m}} < 1$ et $\mathbb{R}^2$ est complet : la suite converge vers l'unique point fixe, pour tout $(x_0, y_0)$. Ce point vérifie $${U.poly([[m - a, 'x'], [-b, 'y']])} = ${E}$ et $${U.poly([[-c, 'x'], [m - d, 'y']])} = ${G}$, dont l'unique solution est $(x, y) = (${X} ; ${Y})$. Donc $x_n \to ${X}$.`, X);
        },
        /** Composantes connexes de {P > 0} ou {P >= 0} */
        composantes() {
          const s = R(3, 5);
          const roots = U.pickDistinct([-4, -3, -2, -1, 0, 1, 2, 3, 4], s).sort((x, y) => x - y);
          const mult = roots.map(() => pick([1, 1, 2, 3]));
          const sg = pick([1, -1]), large = Math.random() < 0.5;
          // signe sur chacun des s + 1 intervalles, de droite à gauche
          const sign = Array(s + 1);
          sign[s] = sg;
          for (let i = s - 1; i >= 0; i--) sign[i] = mult[i] % 2 ? -sign[i + 1] : sign[i + 1];
          const pos = sign.filter((x) => x > 0).length;
          let v;
          if (!large) v = pos;
          else {
            const glued = roots.filter((_, i) => sign[i] > 0 && sign[i + 1] > 0).length;
            const isolated = roots.filter((_, i) => sign[i] < 0 && sign[i + 1] < 0).length;
            v = pos - glued + isolated;
          }
          if (v === 0) return fam.composantes();
          const P = (sg < 0 ? '-' : '') + roots.map((x, i) => `${x === 0 ? 'x' : `(x ${U.formatSign(-x)})`}${sup(mult[i])}`).join('');
          const ends = [r`-\infty`, ...roots.map(String), r`+\infty`];
          const list = sign.map((x, i) => (x > 0 ? `$]${ends[i]} ; ${ends[i + 1]}[$` : null)).filter(Boolean).join(', ') || 'aucun';
          return ask(id, t, 'Composantes connexes d\'une partie de la droite', 'Compter des composantes connexes',
            r`Soit $P(x) = ${P}$. Combien de composantes connexes a l'ensemble $\{x \in \mathbb{R} : P(x) ${large ? r`\geq` : '>'} 0\}$ ?`,
            `$${v}$`, [`$${v + 1}$`, `$${Math.max(1, v - 1) === v ? v + 2 : v - 1}$`, `$${s + 1}$`, `$${pos}$`],
            r`Faites un tableau de signes : une racine de multiplicité paire ne change pas le signe.`,
            large ? r`Les racines appartiennent à l'ensemble : elles peuvent relier deux intervalles, ou former des points isolés.` : r`Les racines n'appartiennent pas à l'ensemble : deux intervalles voisins où $P > 0$ restent séparés.`,
            r`$P > 0$ exactement sur les intervalles suivants : ${list}. ${large ? r`On ajoute les racines : celles qui séparent deux intervalles où $P > 0$ les relient ; celles qui sont entourées de deux intervalles où $P < 0$ forment des singletons.` : r`Les racines sont exclues, donc ces intervalles sont les composantes connexes.`} Le nombre de composantes connexes est $${v}$.`, v);
        },
        /** Régions du plan découpées par des droites */
        droites() {
          const L = R(3, 6), lines = [];
          while (lines.length < L) {
            const l = [pick(['v', 'h', 'p', 'm']), R(-3, 3)];
            if (!lines.some((x) => x[0] === l[0] && x[1] === l[1])) lines.push(l);
          }
          lines.sort((x, y) => 'vhpm'.indexOf(x[0]) - 'vhpm'.indexOf(y[0]) || x[1] - y[1]);
          const co = { v: [1, 0], h: [0, 1], p: [-1, 1], m: [1, 1] };
          const pts = {};
          for (let i = 0; i < L; i++) for (let j = i + 1; j < L; j++) {
            const [a, b] = co[lines[i][0]], [c, d] = co[lines[j][0]], e = lines[i][1], f = lines[j][1], D = a * d - b * c;
            if (D === 0) continue;
            const key = `${2 * (e * d - b * f) / D};${2 * (a * f - e * c) / D}`.replace(/-0(?!\d)/g, '0');
            (pts[key] = pts[key] || new Set()).add(i).add(j);
          }
          const mu = Object.values(pts).map((s) => s.size);
          const v = 1 + L + mu.reduce((s, x) => s + x - 1, 0);
          const eq = { v: (c) => `x = ${c}`, h: (c) => `y = ${c}`, p: (c) => `y = ${U.poly([[1, 'x'], [c, '']])}`, m: (c) => `y = ${U.poly([[-1, 'x'], [c, '']])}` };
          const list = lines.map((l) => `$${eq[l[0]](l[1])}$`).join(' ; ');
          const multi = mu.filter((x) => x > 2).length;
          return ask(id, t, 'Régions découpées par des droites', 'Compter des composantes connexes',
            r`Combien de composantes connexes a le complémentaire dans $\mathbb{R}^2$ de la réunion des $${L}$ droites d'équations ${list} ?`,
            `$${v}$`, [`$${1 + L + L * (L - 1) / 2}$`, `$${v - 1}$`, `$${v + 1}$`, `$${2 * L}$`, `$${Math.pow(2, L)}$`],
            r`Ajoutez les droites une par une : une nouvelle droite crée autant de régions qu'elle a de tronçons.`,
            r`Une droite coupée en $j$ points distincts par les précédentes a $j + 1$ tronçons. Attention aux droites parallèles et aux points communs à plus de deux droites.`,
            r`Chaque région est une intersection de demi-plans ouverts, donc convexe, donc connexe : il suffit de compter les régions. Ajouter une droite qui coupe les précédentes en $j$ points distincts crée $j + 1$ régions. Au total, le nombre de régions est $1 + ${L} + \sum_M (\mu(M) - 1)$, où $\mu(M)$ est le nombre de droites passant par le point d'intersection $M$. Il y a ici $${mu.length}$ point${mu.length > 1 ? 's' : ''} d'intersection, ${multi ? `dont $${multi}$ où passent au moins trois droites` : 'tous communs à deux droites seulement'}, et la somme vaut $${v - 1 - L}$. Le nombre de composantes connexes est $${v}$.`, v);
        },
        /** Suite somme de suites périodiques et d'une suite de limite nulle */
        adherence() {
          const a = NZ(-4, 4), b = NZ(-4, 4), c = NZ(-3, 3);
          const T = pick([
            [r`\cos\left(\frac{n\pi}{2}\right)`, [2, 0, -2, 0]], [r`\sin\left(\frac{n\pi}{2}\right)`, [0, 2, 0, -2]],
            [r`\cos\left(\frac{2n\pi}{3}\right)`, [2, -1, -1]], [r`\cos\left(\frac{n\pi}{3}\right)`, [2, 1, -1, -2, -1, 1]]
          ]);
          const per = T[1].length % 2 ? 2 * T[1].length : T[1].length;
          const vals = [];
          for (let n = 0; n < per; n++) vals.push(2 * a * (n % 2 ? -1 : 1) + b * T[1][n % T[1].length]);
          const uniq = [...new Set(vals)].sort((x, y) => x - y);
          const v = uniq.length;
          return ask(id, t, 'Nombre de valeurs d\'adhérence', 'Déterminer des valeurs d\'adhérence',
            r`Combien de valeurs d'adhérence a la suite de terme général $u_n = ${U.poly([[a, '(-1)^n'], [b, T[0]]])} ${c < 0 ? '-' : '+'} \dfrac{${Math.abs(c)}}{n + 1}$ ?`,
            `$${v}$`, [[`$${per}$`, r`C'est une période de la partie périodique. Certaines valeurs sont-elles prises plusieurs fois au cours d'une période ?`],
              [`$${T[1].length}$`, r`C'est la période du terme trigonométrique seul : il faut aussi tenir compte de $(-1)^n$, puis des valeurs répétées.`],
              [`$${new Set(T[1]).size}$`, r`C'est le nombre de valeurs prises par le terme trigonométrique seul : il faut aussi tenir compte de $(-1)^n$.`],
              [`$${2 * new Set(T[1]).size}$`, r`Vous avez multiplié les nombres de valeurs des deux termes : toutes les combinaisons sont-elles atteintes, et donnent-elles des sommes différentes ?`],
              [`$${v + 1}$`, r`Le terme $\frac{${Math.abs(c)}}{n + 1}$ tend vers $0$ : il n'ajoute pas de valeur d'adhérence.`],
              [`$${v - 1}$`, r`Il manque une valeur : dressez la liste complète pour $n = 0, \dots, ${per - 1}$ avant de retirer les répétitions.`]],
            r`Le dernier terme tend vers $0$ : il ne change pas les valeurs d'adhérence.`,
            r`Le reste est périodique, de période $${per}$ : calculez ses valeurs sur une période et retirez les répétitions.`,
            r`Une suite périodique a pour valeurs d'adhérence les valeurs qu'elle prend, et ajouter une suite de limite nulle ne change rien. Sur une période, pour $n = 0, \dots, ${per - 1}$, les valeurs sont $${vals.map((x) => U.frac(x, 2)).join(' ; ')}$. Les valeurs distinctes sont $${uniq.map((x) => U.frac(x, 2)).join(' ; ')}$ : il y en a $${v}$.`, v);
        },
        /** Recouvrement minimal d'un pavé, norme infinie */
        boules() {
          const n = t >= 4 ? 3 : 2;
          const L = Array.from({ length: n }, () => R(1, 6));
          const [p, q] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 1], [3, 5], [2, 5], [5, 4], [4, 5]]);
          const parts = L.map((x) => Math.ceil(x * q / (2 * p) - 1e-9));
          const v = parts.reduce((x, y) => x * y, 1);
          const pave = L.map((x) => `[0 ; ${x}]`).join(r` \times `);
          return ask(id, t, 'Recouvrement d\'un pavé par des boules', 'Utiliser la précompacité',
            r`$\mathbb{R}^{${n}}$ est muni de la norme $\|\cdot\|_\infty$. Quel est le nombre minimal de boules **fermées** de rayon $${U.frac(p, q)}$ nécessaires pour recouvrir le pavé $${pave}$ ?`,
            `$${v}$`, [`$${L.map((x) => Math.ceil(x * q / p - 1e-9)).reduce((x, y) => x * y, 1)}$`, `$${parts.reduce((x, y) => x + y, 0)}$`, `$${v + 1}$`, `$${L.map((x) => Math.floor(x * q / (2 * p) + 1e-9) + 1).reduce((x, y) => x * y, 1)}$`],
            r`À quoi ressemble une boule fermée pour la norme $\|\cdot\|_\infty$ ? Quelle est la longueur de son côté ?`,
            r`Une boule a pour côté $${U.frac(2 * p, q)}$. Traitez chaque direction séparément ; pour la minoration, cherchez des points deux à deux distants de plus de $${U.frac(2 * p, q)}$.`,
            r`Une boule fermée est un pavé de côté $${U.frac(2 * p, q)}$. Il faut $${parts.join(' ; ')}$ intervalles de cette longueur pour recouvrir les côtés de longueurs $${L.join(' ; ')}$ : $${parts.join(r` \times `)} = ${v}$ boules suffisent. Ce nombre est minimal : si un côté de longueur $L$ exige $m$ intervalles, on peut y placer $m$ points deux à deux distants de plus de $${U.frac(2 * p, q)}$ ; le produit de ces familles donne $${v}$ points dont deux quelconques ne sont jamais dans une même boule.`, v);
        }
      };
      const byTier = {
        1: ['lipschitz', 'adherence', 'composantes'],
        2: ['lipschitz', 'affine', 'iterations', 'composantes'],
        3: ['iterations', 'affine', 'droites', 'boules'],
        4: ['droites', 'boules', 'iterations', 'adherence']
      };
      return fam[pick(byTier[t])]();
    },

    /** Espaces normés, Banach, Hilbert */
    'agreg-13'(t, id) {
      const fam = {
        /** Norme duale sur R^3 */
        forme() {
          const p = pick([1, 2, 3]), a = vector(p), N = NORMS[p], v = N.dual(a);
          const abs = a.map(Math.abs);
          const all = [NORMS[1].dual(a), NORMS[3].dual(a), Math.abs(a[0] + a[1] + a[2])];
          return ask(id, t, 'Norme d\'une forme linéaire en dimension finie', 'Calculer une norme subordonnée',
            r`$\mathbb{R}^3$ est muni de la norme $${N.tex}$. Quelle est la norme de la forme linéaire $\varphi(x) = ${form(a)}$ ?`,
            `$${v}$`, all.concat([v + 1, Math.min(...abs)]).map((x) => `$${x}$`),
            r`Majorez $|\varphi(x)|$ en fonction de $\|x\|$, puis cherchez un vecteur qui réalise l'égalité.`,
            p === 2 ? r`Utilisez l'inégalité de Cauchy-Schwarz et son cas d'égalité.` : p === 1 ? r`La boule unité de $\|\cdot\|_1$ a pour sommets les vecteurs $\pm e_i$ : que valent $|\varphi(e_i)|$ ?` : r`La boule unité de $\|\cdot\|_\infty$ a pour sommets les vecteurs à coordonnées $\pm 1$.`,
            r`Pour $\varphi(x) = a_1x_1 + a_2x_2 + a_3x_3$, on a $\|\varphi\| = ${N.why}$, soit $${v}$ ici. ${p === 2 ? r`C'est l'inégalité de Cauchy-Schwarz, avec égalité pour $x = a$.` : p === 1 ? r`En effet $|\varphi(x)| \leq \max|a_i| \sum|x_i|$, avec égalité pour le vecteur de base $e_i$ où $|a_i|$ est maximal.` : r`En effet $|\varphi(x)| \leq \left(\sum|a_i|\right)\|x\|_\infty$, avec égalité pour le vecteur dont les coordonnées sont les signes des $a_i$.`}`, v);
        },
        /** Norme 1 ou infinie d'une matrice */
        matrice() {
          const n = R(2, 3), m = R(2, 3), inf = Math.random() < 0.5;
          const A = Array.from({ length: n }, () => Array.from({ length: m }, () => R(-6, 6)));
          const rows = A.map((l) => l.reduce((s, x) => s + Math.abs(x), 0));
          const cols = A[0].map((_, j) => A.reduce((s, l) => s + Math.abs(l[j]), 0));
          const v = inf ? Math.max(...rows) : Math.max(...cols);
          if (v === 0) return fam.matrice();
          const s = inf ? r`\|\cdot\|_\infty` : r`\|\cdot\|_1`;
          return ask(id, t, 'Norme subordonnée d\'une matrice', 'Calculer une norme subordonnée',
            r`$\mathbb{R}^{${m}}$ et $\mathbb{R}^{${n}}$ sont munis de la norme $${s}$. Quelle est la norme subordonnée de $A = ${mat(A)}$ ?`,
            `$${v}$`, [Math.max(...rows), Math.max(...cols), Math.max(...A.flat().map(Math.abs)), v + 1, A.flat().reduce((x, y) => x + Math.abs(y), 0)].map((x) => `$${x}$`),
            r`Pour cette norme, faut-il sommer les valeurs absolues par lignes ou par colonnes ?`,
            inf ? r`$|(Ax)_i| \leq \sum_j |a_{ij}|\,\|x\|_\infty$ : c'est la plus grande somme par ligne.` : r`$\|Ax\|_1 \leq \sum_j |x_j|\,\|C_j\|_1$, où $C_j$ est la $j$-ième colonne.`,
            inf ? r`La norme subordonnée à $\|\cdot\|_\infty$ est le maximum des sommes de valeurs absolues par **ligne** : ces sommes sont $${rows.join(' ; ')}$, donc $\|A\| = ${v}$. Elle est atteinte sur un vecteur de coordonnées $\pm 1$ choisies selon les signes de la ligne correspondante.` : r`La norme subordonnée à $\|\cdot\|_1$ est le maximum des sommes de valeurs absolues par **colonne** : ces sommes sont $${cols.join(' ; ')}$, donc $\|A\| = ${v}$. Elle est atteinte sur le vecteur de base correspondant.`, v);
        },
        /** f -> int_0^L (mt - n) f(t) dt, norme uniforme ou norme 1 */
        poids() {
          const m = R(1, 5), L = R(1, 3), n = R(1, Math.max(1, m * L - 1));
          if (n >= m * L) return fam.poids();
          const g = U.polyX([m, -n], 't'), un = Math.random() < 0.35;
          if (un) {
            const v = Math.max(n, m * L - n);
            return ask(id, t, 'Norme d\'une forme linéaire définie par un poids', 'Calculer une norme subordonnée',
              r`Sur $\mathcal{C}([0 ; ${L}], \mathbb{R})$ muni de la norme $\|f\|_1 = \int_0^{${L}} |f(t)|\,dt$, soit $\varphi(f) = \displaystyle\int_0^{${L}} (${g})f(t)\,dt$. Quelle est la norme de $\varphi$ ?`,
              `$${v}$`, [[F(n * n + (m * L - n) * (m * L - n), 2 * m), r`C'est $\int_0^{${L}}|g|$, où $g$ est le poids : ce serait la norme de $\varphi$ si l'espace était muni de la norme uniforme.`],
                [F(Math.abs(m * L * L - 2 * n * L), 2), r`C'est $|\varphi(1)|$, la valeur en une seule fonction, dont la norme $\|1\|_1$ vaut $${L}$. Cherchez plutôt la borne supérieure de $|\varphi(f)|$ quand $\|f\|_1 = 1$.`],
                [`$${m * L}$`, r`C'est l'écart entre les valeurs du poids aux deux extrémités. Cherchez plutôt où sa valeur absolue est maximale.`],
                [`$${m * L + n}$`, r`C'est une majoration trop grossière du poids, $${m * L} + ${n}$ : cette valeur est-elle atteinte sur $[0 ; ${L}]$ ?`]],
              r`Pour la norme $\|\cdot\|_1$, comparez $|\varphi(f)|$ à $\max|g| \times \|f\|_1$, où $g$ est le poids.`,
              r`Testez $\varphi$ sur des fonctions positives d'intégrale $1$ concentrées près d'un point où $|g|$ est maximal.`,
              r`$|\varphi(f)| \leq \max_{[0 ; ${L}]}|g|\,\|f\|_1$ avec $g(t) = ${g}$. Des fonctions continues positives, d'intégrale $1$, concentrées près d'un point où $|g|$ est maximal montrent que cette constante est optimale. Comme $g$ est affine, avec $g(0) = ${-n}$ et $g(${L}) = ${m * L - n}$, la norme vaut $${v}$.`, v);
          }
          const N = n * n + (m * L - n) * (m * L - n);
          return ask(id, t, 'Norme d\'une forme linéaire définie par un poids', 'Calculer une norme subordonnée',
            r`Sur $\mathcal{C}([0 ; ${L}], \mathbb{R})$ muni de la norme uniforme, soit $\varphi(f) = \displaystyle\int_0^{${L}} (${g})f(t)\,dt$. Quelle est la norme de $\varphi$ ?`,
            F(N, 2 * m), [[F(Math.abs(m * L * L - 2 * n * L), 2), r`C'est $|\varphi(1)|$. Le poids change de signe : une fonction qui change de signe en même temps que lui donne davantage.`],
              [`$${Math.max(n, m * L - n)}$`, r`C'est le maximum de la valeur absolue du poids : ce serait la norme de $\varphi$ si l'espace était muni de $\|\cdot\|_1$.`],
              [F(m * L * L + 2 * n * L, 2), r`C'est $\int_0^{${L}}(${U.polyX([m, n], 't')})\,dt$ : cette majoration est trop grossière, car $|${g}| < ${U.polyX([m, n], 't')}$ dès que $t > 0$.`],
              [`$${m * L}$`, r`C'est l'écart entre les valeurs du poids aux deux extrémités. Pour la norme uniforme, c'est une intégrale qu'il faut calculer.`]],
            r`La norme est $\int_0^{${L}} |${g}|\,dt$ : où le poids change-t-il de signe ?`,
            r`Le poids s'annule en $t = ${U.frac(n, m)}$ : calculez l'aire de deux triangles.`,
            r`$\|\varphi\| = \int_0^{${L}} |${g}|\,dt$ : on approche le signe du poids par des fonctions continues. Le poids s'annule en $${U.frac(n, m)}$. Les deux triangles ont pour aires $\frac12 \times ${U.frac(n, m)} \times ${n} = ${U.frac(n * n, 2 * m)}$ et $\frac12 \times ${U.frac(m * L - n, m)} \times ${m * L - n} = ${U.frac((m * L - n) * (m * L - n), 2 * m)}$. La norme vaut $${U.frac(N, 2 * m)}$ ; elle n'est pas atteinte.`, inp(N, 2 * m));
        },
        /** min sur b de int (pt + q - b)^2 */
        constantes() {
          const a = R(-2, 2), L = R(1, 4), p = NZ(-5, 5), q = R(-6, 6);
          const N = p * p * L * L * L;
          return ask(id, t, 'Distance quadratique aux constantes', 'Calculer une distance par projection orthogonale',
            r`Calculez $\displaystyle\min_{b \in \mathbb{R}} \int_{${a}}^{${a + L}} (${U.polyX([p, q], 't')} - b)^2\,dt$.`,
            F(N, 12), [F(N, 3), F(N, 4), F(N * L, 12), F(p * p * L * L, 12)],
            r`C'est le carré d'une distance à la droite des fonctions constantes, pour le produit scalaire $\int fg$.`,
            r`La meilleure constante est la valeur moyenne de la fonction sur l'intervalle.`,
            r`Le projeté de $f(t) = ${U.polyX([p, q], 't')}$ sur les constantes est sa valeur moyenne, égale à $f(c)$ où $c = ${U.frac(2 * a + L, 2)}$ est le milieu de l'intervalle. Alors $f(t) - f(c) = ${U.coefStr(p, 2 * a + L === 0 ? 't' : `(t ${2 * a + L < 0 ? '+' : '-'} ${U.frac(Math.abs(2 * a + L), 2)})`)}$, et l'intégrale de son carré est $${p * p} \times \frac{${L}^3}{12} = ${U.frac(N, 12)}$.`, inp(N, 12));
        },
        /** min sur (a, b) de int (pt^2 + qt + s - at - b)^2 */
        affines() {
          const u = R(-2, 1), L = R(1, 3), p = NZ(-6, 6), q = R(-5, 5), s = R(-5, 5);
          const N = p * p * Math.pow(L, 5);
          return ask(id, t, 'Distance quadratique aux fonctions affines', 'Calculer une distance par projection orthogonale',
            r`Calculez $\displaystyle\min_{(a, b) \in \mathbb{R}^2} \int_{${u}}^{${u + L}} (${U.polyX([p, q, s], 't')} - at - b)^2\,dt$.`,
            F(N, 180), [F(N, 80), F(N, 45), F(p * p * L * L * L, 12), F(N, 5)],
            r`Les termes de degré au plus $1$ sont absorbés par $at + b$ : seule la partie en $t^2$ compte.`,
            r`Centrez l'intervalle : avec $h$ la demi-longueur, le polynôme unitaire de degré $2$ orthogonal aux fonctions affines sur $[-h ; h]$ est $x^2 - \frac{h^2}{3}$.`,
            r`La distance au carré est $${p * p}$ fois celle de $t^2$ aux fonctions affines. Avec $x = t - c$, où $c$ est le milieu et $h = ${U.frac(L, 2)}$ la demi-longueur, l'écart minimal est $x^2 - \frac{h^2}{3}$, et $\int_{-h}^{h}\left(x^2 - \frac{h^2}{3}\right)^2dx = \frac{2h^5}{5} - \frac{4h^5}{9} + \frac{2h^5}{9} = \frac{8h^5}{45}$. Le minimum vaut $${p * p} \times \frac{8}{45} \times ${L === 2 ? '1' : r`\left(${U.frac(L, 2)}\right)^5`} = ${U.frac(N, 180)}$.`, inp(N, 180));
        },
        /** Distance d'un point à un hyperplan affine de R^3 */
        hyperplan() {
          const p = pick([1, 2, 3]), a = vector(p), N = NORMS[p], x = [R(-4, 4), R(-4, 4), R(-4, 4)];
          const c = R(-9, 9), num = Math.abs(a[0] * x[0] + a[1] * x[1] + a[2] * x[2] - c), v = N.dual(a);
          if (num === 0) return fam.hyperplan();
          return ask(id, t, 'Distance à un hyperplan', 'Relier norme d\'une forme linéaire et distance',
            r`$\mathbb{R}^3$ est muni de la norme $${N.tex}$. Quelle est la distance du point $M = (${x.join(' ; ')})$ au plan d'équation $${form(a)} = ${c}$ ?`,
            F(num, v), [F(num, NORMS[1].dual(a)), F(num, NORMS[3].dual(a)), `$${num}$`, F(num, v + 1)],
            r`Si $\varphi$ est une forme linéaire continue non nulle, la distance de $M$ à $\{\varphi = c\}$ est $\frac{|\varphi(M) - c|}{\|\varphi\|}$.`,
            r`La norme de $\varphi$ dépend de la norme choisie sur $\mathbb{R}^3$ : ici, $\|\varphi\| = ${N.why}$.`,
            r`Notons $\varphi(x) = ${form(a)}$. On a $|\varphi(M) - c| = ${num}$ et, pour cette norme, $\|\varphi\| = ${N.why} = ${v}$. Si $\varphi(h) = c - \varphi(M)$, alors $\|h\| \geq \frac{${num}}{${v}}$, avec égalité pour un $h$ bien choisi, car $\|\varphi\|$ est atteinte en dimension finie. La distance est $${U.frac(num, v)}$.`, inp(num, v));
        },
        /** Polynôme orthogonal unitaire de degré 2, évalué en un point */
        orthogonal() {
          const L = R(1, 4), w = Math.random() < 0.5, c = R(-3, 4);
          if (w) {
            // poids t sur [0, L] : X^2 - (6L/5) X + 3L^2/10
            const N = 10 * c * c - 12 * L * c + 3 * L * L;
            return ask(id, t, 'Polynôme orthogonal de degré 2', 'Construire des polynômes orthogonaux',
              r`$\mathbb{R}[X]$ est muni du produit scalaire $\langle P, Q\rangle = \displaystyle\int_0^{${L}} P(t)Q(t)\,t\,dt$. Soit $P_2$ le polynôme unitaire de degré $2$ orthogonal à $\mathbb{R}_1[X]$. Calculez $P_2(${c})$.`,
              F(N, 10), [F(6 * c * c - 6 * L * c + L * L, 6), F(N + 10, 10), F(-N, 10), F(10 * c * c - 12 * L * c - 3 * L * L, 10)],
              r`Cherchez $P_2 = X^2 + aX + b$ en écrivant deux conditions d'orthogonalité, à $1$ et à $X$.`,
              r`Les moments sont $\int_0^{${L}} t^k \cdot t\,dt = \frac{${L}^{k+2}}{k + 2}$ : n'oubliez pas le poids $t$.`,
              r`On écrit $P_2 = X^2 + aX + b$. L'orthogonalité à $1$ et à $X$ donne $\frac{${L}^4}{4} + a\frac{${L}^3}{3} + b\frac{${L}^2}{2} = 0$ et $\frac{${L}^5}{5} + a\frac{${L}^4}{4} + b\frac{${L}^3}{3} = 0$. On trouve $a = ${U.frac(-6 * L, 5)}$ et $b = ${U.frac(3 * L * L, 10)}$, d'où $P_2(${c}) = ${U.frac(N, 10)}$.`, inp(N, 10));
          }
          const u = R(-2, 2), M = 2 * u + L; // milieu M/2, demi-longueur L/2
          const N = 3 * (2 * c - M) * (2 * c - M) - L * L;
          return ask(id, t, 'Polynôme orthogonal de degré 2', 'Construire des polynômes orthogonaux',
            r`$\mathbb{R}[X]$ est muni du produit scalaire $\langle P, Q\rangle = \displaystyle\int_{${u}}^{${u + L}} P(t)Q(t)\,dt$. Soit $P_2$ le polynôme unitaire de degré $2$ orthogonal à $\mathbb{R}_1[X]$. Calculez $P_2(${c})$.`,
            F(N, 12), [F(N + 2 * L * L, 12), F((2 * c - M) * (2 * c - M), 4), F(-N, 12), F(3 * c * c - 1, 3)],
            r`Centrez l'intervalle : posez $x = t - m$, où $m$ est le milieu.`,
            r`Sur $[-h ; h]$, le polynôme cherché est $x^2 - \frac{h^2}{3}$ : il est pair, donc orthogonal à $x$.`,
            r`Soit $m = ${U.frac(M, 2)}$ le milieu et $h = ${U.frac(L, 2)}$ la demi-longueur. Le polynôme $(X - m)^2 - \beta$ est orthogonal à $X - m$ par parité, et à $1$ si $\beta = \frac{1}{2h}\int_{-h}^h x^2\,dx = \frac{h^2}{3} = ${U.frac(L * L, 12)}$. Donc $P_2(${c}) = \left(${U.frac(2 * c - M, 2)}\right)^2 - ${U.frac(L * L, 12)} = ${U.frac(N, 12)}$.`, inp(N, 12));
        },
        /** Opérateur diagonal de l^2, coefficients homographiques */
        diagonal() {
          const a = NZ(-6, 6), b = NZ(-9, 9), c = R(1, 4), d = R(1, 5);
          const first = Math.abs(b) / d, lim = Math.abs(a) / c;
          if (a * d === b * c) return fam.diagonal();
          const top = first >= lim, N = top ? Math.abs(b) : Math.abs(a), D = top ? d : c;
          return ask(id, t, 'Norme d\'un opérateur diagonal', 'Calculer une norme subordonnée',
            r`Sur $\ell^2(\mathbb{N})$, soit $u$ l'opérateur défini par $(u(x))_n = \lambda_n x_n$, avec $\lambda_n = \dfrac{${U.polyX([a, b], 'n')}}{${U.polyX([c, d], 'n')}}$ pour $n \in \mathbb{N}$. Quelle est la norme de $u$ ?`,
            F(N, D), [top ? [F(Math.abs(a), c), r`C'est la limite de $|\lambda_n|$. Comparez-la avec le premier coefficient.`] : [F(Math.abs(b), d), r`C'est $|\lambda_0|$. Comparez ce nombre avec la limite de $|\lambda_n|$.`],
              [F(Math.abs(a + b), c + d), r`C'est $|\lambda_1|$ : la norme est la borne supérieure de tous les $|\lambda_n|$.`],
              [F(Math.abs(a) + Math.abs(b), c + d), r`Vous avez ajouté des valeurs absolues au numérateur : $\lambda_1$ a pour module $\frac{|${a} ${U.formatSign(b)}|}{${c + d}}$. Et la norme tient compte de tous les $\lambda_n$.`],
              [F(Math.abs(a) * d + Math.abs(b) * c, c * d), r`Vous avez ajouté $|\lambda_0|$ et la limite de $|\lambda_n|$ : la norme est une borne supérieure, et non une somme.`]],
            r`La norme d'un opérateur diagonal est la borne supérieure des modules de ses coefficients.`,
            r`La suite $(\lambda_n)$ est monotone : comparez $|\lambda_0|$ et la limite de $|\lambda_n|$.`,
            r`$\|u\| = \sup_n|\lambda_n|$ : majoration immédiate, et $\|u(e_n)\| = |\lambda_n|$. La suite $(\lambda_n)$ est monotone, comprise entre $\lambda_0 = ${U.frac(b, d)}$ et sa limite $${U.frac(a, c)}$. La borne supérieure de $|\lambda_n|$ est donc le plus grand des modules de ces deux nombres : $\|u\| = ${U.frac(N, D)}$. ${top ? r`Elle est atteinte sur $e_0$.` : r`C'est la limite de $|\lambda_n|$ : elle n'est pas atteinte.`}`, inp(N, D));
        }
      };
      const byTier = {
        1: ['forme', 'matrice', 'diagonal'],
        2: ['matrice', 'poids', 'hyperplan', 'constantes'],
        3: ['poids', 'affines', 'hyperplan', 'orthogonal'],
        4: ['orthogonal', 'affines', 'poids', 'diagonal']
      };
      return fam[pick(byTier[t])]();
    },

    /** Intégration */
    'agreg-17'(t, id) {
      const pw = (v, e) => (e === 0 ? '' : e === 1 ? v : `${v}^{${e}}`);
      const co = (a, v) => (a === 1 ? v : `${a}${v}`);
      const fam = {
        /** (1 ± at/n)^n t^k e^{-bt} */
        dominee() {
          const k = R(0, 4), a = R(1, 3), plus = Math.random() < 0.5;
          const b = plus ? a + R(1, 3) : R(0, 3), s = plus ? b - a : a + b;
          const E = b === 0 ? '' : `e^{-${co(b, 't')}}`;
          const N = fact(k), D = Math.pow(s, k + 1);
          const up = plus ? r`+\infty` : a === 1 ? 'n' : `n/${a}`;
          const wrong = plus ? a + b : Math.abs(b - a) || b + a + 1;
          return ask(id, t, 'Limite par convergence dominée', 'Justifier une interversion de limite et d\'intégrale',
            r`Calculez $\displaystyle\lim_{n \to +\infty} \int_0^{${up}} \left(1 ${plus ? '+' : '-'} \frac{${co(a, 't')}}{n}\right)^n ${pw('t', k)}${E}\,dt$.`,
            F(N, D), [F(N, Math.pow(wrong, k + 1)), F(N, Math.pow(s, Math.max(1, k))), F(N * (k + 1), D), F(1, D), F(N * s, D)].filter((x) => x !== F(N, D)),
            r`À $t$ fixé, quelle est la limite de $\left(1 ${plus ? '+' : '-'} \frac{${co(a, 't')}}{n}\right)^n$ ?`,
            plus ? r`L'inégalité $\ln(1 + u) \leq u$ donne $\left(1 + \frac{${co(a, 't')}}{n}\right)^n \leq e^{${co(a, 't')}}$, indépendant de $n$.` : r`Prolongez l'intégrande par $0$ au-delà de la borne ; l'inégalité $\ln(1 - u) \leq -u$ donne la domination par $e^{-${co(a, 't')}}$.`,
            r`${plus ? '' : r`On prolonge l'intégrande par $0$ au-delà de la borne supérieure. `}À $t$ fixé, $\left(1 ${plus ? '+' : '-'} \frac{${co(a, 't')}}{n}\right)^n \to e^{${plus ? '' : '-'}${co(a, 't')}}$, et cette puissance est majorée par sa limite, car $\ln(1 + u) \leq u$. L'intégrande est donc dominé par la fonction $${pw('t', k)}e^{-${co(s, 't')}}$, intégrable sur $[0 ; +\infty[$ et indépendante de $n$. La limite est $\int_0^{+\infty} ${pw('t', k)}e^{-${co(s, 't')}}\,dt = \frac{${k}!}{${s}^{${k + 1}}} = ${U.frac(N, D)}$.`, inp(N, D));
        },
        /** Gamma en un demi-entier */
        gammaDemi() {
          const s = R(1, 3), m = R(0, 5 - s), carre =Math.random() < 0.5;
          let N = fact(2 * m), D = Math.pow(4, m) * fact(m) * Math.pow(s, 2 * m + 1);
          if (carre) D *= 2;
          const e2 = s === 1 ? '' : s * s;
          const integ = carre ? r`${pw('t', 2 * m)}e^{-${e2}t^2}` : r`t^{${2 * m - 1 < 0 ? '-1/2' : `${2 * m - 1}/2`}}e^{-${e2}t}`;
          return ask(id, t, 'Intégrale eulérienne demi-entière', 'Calculer avec la fonction Gamma',
            r`L'intégrale $\displaystyle\int_0^{+\infty} ${integ}\,dt$ est égale à $k\sqrt{\pi}$. Donnez $k$.`,
            F(N, D), [F(N * 2, D), F(N, D * 2), F(N * s, D), F(N * (2 * m + 1), 2 * D), F(fact(m), Math.pow(s, 2 * m + 1))],
            carre ? r`Ramenez-vous à la fonction $\Gamma$ par le changement de variable $u = ${e2}t^2$, ou intégrez par parties.` : s === 1 ? r`C'est une valeur de $\Gamma(x) = \int_0^{+\infty} t^{x-1}e^{-t}\,dt$ : laquelle ?` : r`Ramenez-vous à la fonction $\Gamma$ par un changement de variable linéaire.`,
            r`$\Gamma\left(\frac12\right) = \sqrt\pi$ et $\Gamma(x + 1) = x\Gamma(x)$.`,
            r`${carre ? r`Avec $u = ${e2}t^2$, l'intégrale vaut $${U.frac(1, 2 * Math.pow(s, 2 * m + 1))}\,\Gamma\left(\frac{${2 * m + 1}}{2}\right)$.` : s === 1 ? r`L'intégrale est égale à $\Gamma\left(\frac{${2 * m + 1}}{2}\right)$.` : r`Avec $u = ${e2}t$, l'intégrale vaut $\frac{1}{${s * s}^{${2 * m + 1}/2}}\Gamma\left(\frac{${2 * m + 1}}{2}\right)$, et $${s * s}^{${2 * m + 1}/2} = ${Math.pow(s, 2 * m + 1)}$.`} Or $\Gamma\left(\frac{${2 * m + 1}}{2}\right) = ${U.frac(fact(2 * m), Math.pow(4, m) * fact(m)) === '1' ? '' : U.frac(fact(2 * m), Math.pow(4, m) * fact(m))}\sqrt\pi$. Donc $k = ${U.frac(N, D)}$.`, inp(N, D));
        },
        /** Monôme sur un triangle rectangle */
        triangle() {
          const a = R(1, 3), b = R(1, 3), p = R(0, 3), q = R(p === 0 ? 1 : 0, 3);
          const N = Math.pow(a, p + 1) * Math.pow(b, q + 1) * fact(p) * fact(q), D = fact(p + q + 2);
          return ask(id, t, 'Intégrale sur un triangle', 'Calculer une intégrale multiple',
            r`Soit $T$ le triangle de sommets $(0 ; 0)$, $(${a} ; 0)$ et $(0 ; ${b})$. Calculez $\displaystyle\iint_T ${pw('x', p)}${pw('y', q)}\,dx\,dy$.`,
            F(N, D), [[F(Math.pow(a, p + 1) * Math.pow(b, q + 1), (p + 1) * (q + 1)), r`C'est l'intégrale sur le rectangle $[0 ; ${a}] \times [0 ; ${b}]$. Dans le triangle, la borne supérieure pour $y$ dépend de $x$.`],
              [F(Math.pow(a, p + 1) * Math.pow(b, q + 1), 2 * (p + 1) * (q + 1)), r`Vous avez pris la moitié de l'intégrale sur le rectangle : c'est permis pour une fonction constante, pas pour celle-ci.`],
              [F(N, fact(p + q + 1)), r`Reprenez l'exposant après l'intégration en $y$ : $y^{${q}}$ se primitive en $\frac{y^{${q + 1}}}{${q + 1}}$, à prendre entre $0$ et une borne qui dépend de $x$.`],
              [F(N, D * a * b), r`Dans le changement de variables $x = ${co(a, 'u')}$, $y = ${co(b, 'v')}$, avez-vous tenu compte du jacobien ?`],
              [F(N, 2 * D), r`Vous avez divisé par $2$ en trop : les bornes de l'intégrale tiennent déjà compte de la forme du triangle.`]],
            r`À $x$ fixé dans $[0 ; ${a}]$, entre quelles valeurs $y$ varie-t-il ?`,
            r`Le changement de variables $x = ${co(a, 'u')}$, $y = ${co(b, 'v')}$ ramène au triangle $u, v \geq 0$, $u + v \leq 1$.`,
            r`Avec $x = ${co(a, 'u')}$ et $y = ${co(b, 'v')}$, l'intégrale vaut $${a}^{${p + 1}} \times ${b}^{${q + 1}}\iint_{u + v \leq 1} ${pw('u', p)}${pw('v', q)}\,du\,dv$. En intégrant d'abord en $v$ de $0$ à $1 - u$, on obtient $\int_0^1 ${pw('u', p)}\frac{(1 - u)^{${q + 1}}}{${q + 1}}\,du = \frac{${p}!\,${q}!}{${p + q + 2}!}$ (fonction bêta). Le résultat est $${U.frac(N, D)}$.`, inp(N, D));
        },
        /** Couronne, coordonnées polaires */
        couronne() {
          const r1 = R(0, 2), r2 = r1 + R(1, 2);
          const P = (e) => Math.pow(r2, e) - Math.pow(r1, e);
          const kind = pick(['pow', 'pow', 'x2', 'y2', 'xy']);
          let f, N, D, ang, e;
          if (kind === 'pow') { const k = R(1, 3); f = k === 1 ? '(x^2 + y^2)' : `(x^2 + y^2)^{${k}}`; e = 2 * k + 2; N = P(e); D = k + 1; ang = r`2\pi`; }
          else if (kind === 'xy') { f = 'x^2y^2'; e = 6; N = P(6); D = 24; ang = r`\int_0^{2\pi} \cos^2\theta\sin^2\theta\,d\theta = \frac{\pi}{4}`; }
          else { f = kind === 'x2' ? 'x^2' : 'y^2'; e = 4; N = P(4); D = 4; ang = r`\int_0^{2\pi} ${kind === 'x2' ? r`\cos` : r`\sin`}^2\theta\,d\theta = \pi`; }
          const dom = r1 === 0 ? `x^2 + y^2 \\leq ${r2 * r2}` : `${r1 * r1} \\leq x^2 + y^2 \\leq ${r2 * r2}`;
          return ask(id, t, 'Intégrale en coordonnées polaires', 'Calculer une intégrale multiple',
            r`Soit $D = \{(x, y) \in \mathbb{R}^2 : ${dom}\}$. L'intégrale $\displaystyle\iint_D ${f}\,dx\,dy$ est égale à $k\pi$. Donnez $k$.`,
            F(N, D), [F(N * 2, D), F(N, 2 * D), F(P(e - 1) * e, D * (e - 1)), F(N, D * 2 + 1)],
            r`Passez en coordonnées polaires, sans oublier le facteur $r$ du jacobien.`,
            r`L'intégrale en $r$ est $\int_{${r1}}^{${r2}} r^{${e - 1}}\,dr$.`,
            r`En coordonnées polaires, $dx\,dy = r\,dr\,d\theta$. L'intégrale est le produit de l'intégrale en $\theta$, soit $${ang}$, par $\int_{${r1}}^{${r2}} r^{${e - 1}}\,dr = ${U.frac(N, e)}$. Donc $k = ${U.frac(N, D)}$.`, inp(N, D));
        },
        /** F'(x0) pour une intégrale à paramètre classique */
        derivee() {
          const a = R(1, 4), x = R(1, 5), kind = pick(['cos', 'sin', 'exp', 'frullani']);
          const ea = `e^{-${co(a, 't')}}`;
          let f, N, D, d, val;
          if (kind === 'cos') { f = r`\frac{1 - \cos(xt)}{t}${ea}`; d = r`\sin(xt)${ea}`; N = x; D = x * x + a * a; val = r`\frac{x}{x^2 + ${a * a}}`; }
          else if (kind === 'sin') { f = r`\frac{\sin(xt)}{t}${ea}`; d = r`\cos(xt)${ea}`; N = a; D = x * x + a * a; val = r`\frac{${a}}{x^2 + ${a * a}}`; }
          else if (kind === 'exp') { f = r`\frac{1 - e^{-xt}}{t}${ea}`; d = r`e^{-(x + ${a})t}`; N = 1; D = x + a; val = r`\frac{1}{x + ${a}}`; }
          else { f = r`\frac{${ea} - e^{-xt}}{t}`; d = r`e^{-xt}`; N = 1; D = x; val = r`\frac{1}{x}`; }
          return ask(id, t, 'Dérivée d\'une intégrale à paramètre', 'Étudier une fonction définie par une intégrale',
            r`Pour $x > 0$, soit $F(x) = \displaystyle\int_0^{+\infty} ${f}\,dt$. Calculez $F'(${x})$.`,
            F(N, D), [F(N + 1, D), F(N, D + 1), F(kind === 'cos' ? a : x, D), F(-N, D), F(N, D * D)],
            r`Dérivez l'intégrande par rapport à $x$ : le facteur $\frac1t$ disparaît.`,
            r`Dominez la dérivée partielle au voisinage de $x = ${x}$, puis calculez $\int_0^{+\infty} ${d}\,dt$.`,
            r`La dérivée partielle de l'intégrande est $${d}$, dominée ${kind === 'frullani' ? r`pour $x \geq c > 0$ par la fonction $e^{-ct}$` : `par la fonction $${ea}$`}, intégrable et indépendante de $x$. Donc $F'(x) = \int_0^{+\infty} ${d}\,dt = ${val}$ et $F'(${x}) = ${U.frac(N, D)}$.`, inp(N, D));
        },
        /** Exposants p tels que |f|^p soit intégrable sur ]0, +inf[ */
        exposants() {
          const fr = [[1, 6], [1, 5], [1, 4], [1, 3], [2, 5], [1, 2], [3, 5], [2, 3], [3, 4], [4, 5], [5, 6], [1, 1]];
          const i = R(0, fr.length - 2), j = R(i + 1, fr.length - 1);
          const [a, b] = fr[i], [c, d] = fr[j], haut = Math.random() < 0.5;
          const ex = (u, v) => (v === 1 ? 'x' : `x^{${u}/${v}}`);
          const N = haut ? b : d, D = haut ? a : c;
          return ask(id, t, 'Exposants d\'intégrabilité', 'Déterminer l\'appartenance à un espace de puissances intégrables',
            r`Soit $f(x) = \dfrac{1}{${ex(a, b)} + ${ex(c, d)}}$ pour $x > 0$. L'ensemble des réels $p > 0$ tels que $f^p$ soit intégrable sur $]0 ; +\infty[$ est un intervalle ouvert. Quelle est sa borne ${haut ? 'supérieure' : 'inférieure'} ?`,
            F(N, D), [F(D, N), haut ? F(d, c) : F(b, a), F(b * d, a * d + b * c), F(N + D, D)],
            r`Cherchez un équivalent de $f$ en $0$ et un autre en $+\infty$ : le terme dominant n'est pas le même.`,
            r`$x^{-s}$ est intégrable près de $0$ si et seulement si $s < 1$, et près de $+\infty$ si et seulement si $s > 1$.`,
            r`En $0$, la plus petite puissance domine : $f(x)^p \sim x^{-${a === 1 && b === 1 ? '' : `${U.frac(a, b)}`}p}$, intégrable si et seulement si $p < ${U.frac(b, a)}$. En $+\infty$, la plus grande domine : $f(x)^p \sim x^{-${c === 1 && d === 1 ? '' : `${U.frac(c, d)}`}p}$, intégrable si et seulement si $p > ${U.frac(d, c)}$. L'ensemble cherché est $\left]${U.frac(d, c)} ; ${U.frac(b, a)}\right[$, de borne ${haut ? 'supérieure' : 'inférieure'} $${U.frac(N, D)}$.`, inp(N, D));
        },
        /** Convolution de deux indicatrices d'intervalles */
        convolution() {
          const a = R(-3, 1), b = a + R(1, 4), c = R(-3, 1), d = c + R(1, 4), h = R(1, 4), g = R(1, 3);
          const x2 = R(2 * (a + c) + 1, 2 * (b + d) - 1); // x = x2 / 2, à l'intérieur du support
          const lo = Math.max(2 * a, x2 - 2 * d), hi = Math.min(2 * b, x2 - 2 * c), N = h * g * (hi - lo);
          const ind = (k, u, v) => r`${k === 1 ? '' : k}\mathbf{1}_{[${u} ; ${v}]}`;
          const x = U.frac(x2, 2);
          return ask(id, t, 'Convolution de deux fonctions en escalier', 'Calculer un produit de convolution',
            r`Soit $f = ${ind(h, a, b)}$ et $g = ${ind(g, c, d)}$ sur $\mathbb{R}$. Calculez $(f * g)\left(${x}\right)$.`,
            F(N, 2), [[F(h * g * 2 * (b - a), 2), r`Vous avez intégré sur tout $[${a} ; ${b}]$ : pour certains de ces $y$, $g(x - y)$ est nul.`],
              [F(h * g * 2 * (d - c), 2), r`Vous avez pris toute la longueur du support de $g$ : pour certaines de ces valeurs, $f(y)$ est nul.`],
              [F(hi - lo, 2), r`C'est la longueur de l'intervalle où les deux facteurs sont non nuls. Quelle est la valeur du produit sur cet intervalle ?`],
              [F(h * g * Math.max(0, Math.min(b, d) - Math.max(a, c)), 1), r`Vous avez croisé les supports de $f$ et de $g$. Or il faut $g(x - y) \neq 0$, et non $g(y) \neq 0$ : quels sont les $y$ possibles ?`],
              [F(h * g * (b - a) * (d - c), 1), r`C'est le produit des intégrales de $f$ et de $g$, donc l'intégrale de $f * g$ sur $\mathbb{R}$, et non sa valeur en un point.`],
              [F((h + g) * (hi - lo), 2), r`Vous avez ajouté les valeurs de $f$ et de $g$ : l'intégrale porte sur leur produit.`]],
            r`$(f * g)(x) = \int_{\mathbb{R}} f(y)g(x - y)\,dy$ : pour quels $y$ l'intégrande est-il non nul ?`,
            r`$g(x - y) \neq 0$ équivaut à $${U.poly([[1, 'x'], [-d, '']])} \leq y \leq ${U.poly([[1, 'x'], [-c, '']])}$. Intersectez avec $[${a} ; ${b}]$.`,
            r`$f(y)g\left(${x} - y\right)$ vaut $${h * g}$ si $y \in [${a} ; ${b}] \cap \left[${U.frac(x2 - 2 * d, 2)} ; ${U.frac(x2 - 2 * c, 2)}\right]$, et $0$ sinon. Cette intersection est $\left[${U.frac(lo, 2)} ; ${U.frac(hi, 2)}\right]$, de longueur $${U.frac(hi - lo, 2)}$. Donc $(f * g)\left(${x}\right) = ${U.frac(N, 2)}$.`, inp(N, 2));
        },
        /** Gaussienne du plan, déterminant carré parfait */
        gauss() {
          let a, b, c, D, s;
          do { a = R(1, 6); c = R(1, 6); b = NZ(-4, 4); D = a * c - b * b; s = Math.round(Math.sqrt(D)); } while (D <= 0 || s * s !== D);
          const Qf = U.poly([[a, 'x^2'], [2 * b, 'xy'], [c, 'y^2']]);
          return ask(id, t, 'Intégrale gaussienne du plan', 'Calculer une intégrale multiple',
            r`L'intégrale $\displaystyle\iint_{\mathbb{R}^2} e^{-(${Qf})}\,dx\,dy$ est égale à $k\pi$. Donnez $k$.`,
            F(1, s), [F(1, D), `$${s}$`, F(1, a * c), F(1, a + c), F(2, s)],
            r`Écrivez la forme quadratique avec une matrice symétrique $S$ : l'intégrale ne dépend que de $\det S$.`,
            r`Mettez la forme quadratique en somme de carrés, ou diagonalisez $S$ dans une base orthonormée. Le coefficient de $xy$ vaut $2s_{12}$.`,
            r`La forme quadratique a pour matrice $S = ${mat([[a, b], [b, c]])}$, de déterminant $${D} > 0$ et de trace strictement positive : elle est définie positive. Dans une base orthonormée de vecteurs propres, l'intégrale devient $\int_{\mathbb{R}} e^{-\lambda u^2}\,du \int_{\mathbb{R}} e^{-\mu v^2}\,dv = \frac{\pi}{\sqrt{\lambda\mu}} = \frac{\pi}{\sqrt{\det S}}$. Donc $k = \frac{1}{\sqrt{${D}}} = ${U.frac(1, s)}$.`, inp(1, s));
        }
      };
      const byTier = {
        1: ['gammaDemi', 'convolution', 'triangle', 'couronne'],
        2: ['dominee', 'triangle', 'couronne', 'derivee'],
        3: ['dominee', 'derivee', 'exposants', 'gauss'],
        4: ['exposants', 'gauss', 'derivee', 'dominee']
      };
      return fam[pick(byTier[t])]();
    }
  };

  // Cumulable : en chargement par chapitre, chaque morceau n'apporte que ses propres chapitres
  const api = { AGREG_DEDICATED: Object.assign({}, window.MathsGenerators.AGREG_DEDICATED, DEDICATED) };
  Object.assign(window.MathsGenerators, api);
})();
