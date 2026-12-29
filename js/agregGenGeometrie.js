/**
 * Agrégation : générateurs dédiés de géométrie et de calcul différentiel (agreg-08, agreg-09, agreg-15).
 * Chargé avant js/agregGenerators.js, qui les tire (window.MathsGenerators.AGREG_DEDICATED).
 * Recalculs indépendants : scripts/tests/agreg_verify_geometrie.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
  const U = window.MathsGenUtils;
  const r = String.raw;
  const R = (a, b) => U.randInt(a, b);
  const NZ = (a, b) => U.randNonZero(a, b);
  const pick = (arr) => U.randChoice(arr);
  const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;
  /** Point ou vecteur en coordonnées : (1 ; -2) */
  const pt = (v) => `(${v.join(' ; ')})`;
  /** Fraction : écriture LaTeX (F) et saisie attendue (E) */
  const F = (n, d) => U.frac(n, d);
  const E = (n, d) => {
    if (d < 0) { n = -n; d = -d; }
    const g = U.gcd(n, d);
    return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`;
  };
  const dot = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0);
  const isSquare = (n) => n >= 0 && Number.isInteger(Math.sqrt(n));
  /** Somme écrite sans « + - » : sum([3, -2]) → "3 - 2" */
  const sum = (arr) => arr.map((x, i) => (i === 0 ? String(x) : U.formatSign(x))).join(' ');
  /** Partie quadratique en x, y, z à partir de { xx, yy, zz, xy, xz, yz } puis termes de degré 1 et 0 */
  const quad = (c) => U.poly([[c.xx || 0, 'x^2'], [c.yy || 0, 'y^2'], [c.zz || 0, 'z^2'], [c.xy || 0, 'xy'], [c.xz || 0, 'xz'], [c.yz || 0, 'yz'],
    [c.x || 0, 'x'], [c.y || 0, 'y'], [c.z || 0, 'z'], [c.k || 0, '']]);
  /** Coefficients de d(l.x)^2 ajoutés à c, avec l = [lx, ly, lz, l0] */
  const addSquare = (c, d, l) => {
    const [a, b, e, k] = [l[0], l[1], l[2] || 0, l[3] || 0];
    const add = (key, v) => { c[key] = (c[key] || 0) + d * v; };
    add('xx', a * a); add('yy', b * b); add('zz', e * e);
    add('xy', 2 * a * b); add('xz', 2 * a * e); add('yz', 2 * b * e);
    add('x', 2 * a * k); add('y', 2 * b * k); add('z', 2 * e * k); add('k', k * k);
    return c;
  };
  const lin = (l) => U.poly([[l[0], 'x'], [l[1], 'y'], [l[2] || 0, 'z'], [l[3] || 0, '']]);
  /** Somme de carrés pondérés : [[2, forme], [-3, forme]] → "2(…)^2 - 3(…)^2" */
  const squares = (terms) => U.poly(terms.map(([d, l]) => {
    const s = lin(l);
    return [d, /^[xyz]$/.test(s) ? `${s}^2` : `(${s})^2`];
  }));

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

  const CONIQUES = ['Une ellipse', 'Une hyperbole', 'Une parabole', 'Un point', 'L\'ensemble vide', 'La réunion de deux droites sécantes', 'La réunion de deux droites parallèles'];
  const QUADRIQUES = ['Un ellipsoïde', 'Un hyperboloïde à une nappe', 'Un hyperboloïde à deux nappes', 'Un cône', 'Un paraboloïde elliptique', 'Un paraboloïde hyperbolique'];
  /** Message pour la conique de rang i choisie à la place de celle de rang vrai : ce qu'elle demande, puis ce qu'il faut regarder */
  const conique = (i, vrai) => {
    const demande = [r`Une ellipse demande deux carrés indépendants de même signe.`, r`Une hyperbole demande deux carrés de signes contraires et une constante non nulle.`, r`Une parabole demande un seul carré et une forme affine indépendante.`,
      r`On obtient un point quand une somme de deux carrés indépendants est nulle.`, r`L'ensemble est vide quand une somme de carrés est égale à un nombre strictement négatif.`, r`On obtient deux droites sécantes quand une différence de deux carrés est nulle.`, r`On obtient deux droites parallèles quand un seul carré est égal à une constante strictement positive.`][i];
    const forme = [0, 1, 2, 0, 0, 1, 2]; // deux carrés de même signe, deux de signes contraires, un seul
    return `${demande} ${forme[i] !== forme[vrai] ? 'Combien de carrés trouvez-vous ici, et de quels signes ?' : forme[i] === 2 ? 'Reste-t-il ici un terme du premier degré indépendant du carré ?' : 'Quelle constante reste-t-il ici, une fois les carrés formés ?'}`;
  };
  /** Même principe pour les quadriques */
  const quadrique = (i, vrai) => {
    const demande = [r`Un ellipsoïde demande trois carrés de même signe.`, r`Un hyperboloïde à une nappe demande, avec un second membre strictement positif, deux carrés positifs et un négatif.`, r`Un hyperboloïde à deux nappes demande, avec un second membre strictement positif, un carré positif et deux négatifs.`,
      r`Un cône demande un second membre nul et trois carrés qui ne sont pas tous de même signe.`, r`Un paraboloïde elliptique demande deux carrés de même signe et une variable du premier degré.`, r`Un paraboloïde hyperbolique demande deux carrés de signes contraires et une variable du premier degré.`][i];
    const suite = (i > 3) !== (vrai > 3) ? 'Combien de carrés trouvez-vous ici ?' : i > 3 ? 'Comparez ici les signes des deux carrés.' : i === 3 || vrai === 3 ? 'Que vaut ici le second membre ?' : 'Comptez ici les signes, après avoir rendu le second membre positif.';
    return `${demande} ${suite}`;
  };

  const DEDICATED = {
    /** Formes quadratiques, espaces euclidiens */
    'agreg-08'(t, id) {
      const fam = {
        /** b(u, v) à partir de l'expression de q */
        polaire() {
          const a = NZ(-4, 4), b = NZ(-5, 5), c = NZ(-4, 4);
          const u = [NZ(-3, 3), R(-3, 3)], v = [R(-3, 3), NZ(-3, 3)];
          const n2 = 2 * a * u[0] * v[0] + b * (u[0] * v[1] + u[1] * v[0]) + 2 * c * u[1] * v[1];
          return ask(id, t, 'Valeur de la forme polaire', 'Manipuler une forme quadratique',
            r`Sur $\mathbb{R}^2$, on considère la forme quadratique $q(x, y) = ${U.poly([[a, 'x^2'], [b, 'xy'], [c, 'y^2']])}$, de forme polaire $\varphi$. Calculez $\varphi(u, v)$ pour $u = ${pt(u)}$ et $v = ${pt(v)}$.`,
            `$${F(n2, 2)}$`, [`$${n2}$`, `$${F(n2 + b * (u[0] * v[1] + u[1] * v[0]), 2)}$`, `$${F(-n2, 2)}$`, `$${F(n2 + 2, 2)}$`],
            r`Écrivez d'abord la matrice de $q$ dans la base canonique.`,
            r`Le coefficient de $xy$ se partage en deux : hors de la diagonale, la matrice contient $${F(b, 2)}$.`,
            r`$2\varphi(u, v) = ${U.poly([[2 * a, 'x_ux_v'], [b, '(x_uy_v + y_ux_v)'], [2 * c, 'y_uy_v']])}$. Ici $x_ux_v = ${u[0] * v[0]}$, $x_uy_v + y_ux_v = ${u[0] * v[1] + u[1] * v[0]}$ et $y_uy_v = ${u[1] * v[1]}$, d'où $\varphi(u, v) = ${F(n2, 2)}$. On peut contrôler avec $\frac{1}{2}\big(q(u + v) - q(u) - q(v)\big)$.`, E(n2, 2));
        },
        /** Image d'un vecteur par une réflexion de R^3 */
        reflexion() {
          let n;
          do { n = [NZ(-2, 2), R(-2, 2), R(-2, 2)]; } while (n[1] === 0 && n[2] === 0);
          const x = [R(-4, 4), R(-4, 4), R(-4, 4)];
          if (dot(x, n) === 0) x[0] += 1;
          const N = dot(n, n), s = dot(x, n);
          const num = x[0] * N - 2 * s * n[0];
          return ask(id, t, 'Image d\'un vecteur par une réflexion', 'Utiliser une réflexion orthogonale',
            r`Dans $\mathbb{R}^3$ euclidien usuel, soit $s$ la réflexion par rapport au plan d'équation $${lin(n)} = 0$. Calculez la première coordonnée de $s(u)$ pour $u = ${pt(x)}$.`,
            `$${F(num, N)}$`, [`$${F(x[0] * N - s * n[0], N)}$`, `$${F(-num, N)}$`, `$${F(x[0] * N + 2 * s * n[0], N)}$`, `$${-x[0]}$`],
            r`Décomposez $u$ en une partie normale au plan et une partie dans le plan.`,
            r`Avec $a = ${pt(n)}$ normal au plan, $s(u) = u - 2\dfrac{\langle u, a \rangle}{\|a\|^2}a$.`,
            r`$a = ${pt(n)}$, $\|a\|^2 = ${N}$ et $\langle u, a \rangle = ${s}$. La première coordonnée de $s(u) = u - 2\frac{\langle u, a \rangle}{\|a\|^2}a$ est $${x[0]} - \frac{2 \times ${U.paren(s)}}{${N}} \times ${U.paren(n[0])} = ${F(num, N)}$.`, E(num, N));
        },
        /** Carré de la distance à une droite (palier 1) ou à un plan */
        distance() {
          const k = t === 1 ? 1 : 2, n = t === 1 ? 3 : 4;
          let v, x, G, H;
          do {
            v = Array.from({ length: k }, () => Array.from({ length: n }, () => R(-2, 2)));
            x = Array.from({ length: n }, () => R(-3, 3));
            const w = v.concat([x]);
            const g = w.map((p) => w.map((q) => dot(p, q)));
            G = k === 1 ? g[0][0] : g[0][0] * g[1][1] - g[0][1] ** 2;
            H = k === 1 ? g[0][0] * g[1][1] - g[0][1] ** 2
              : g[0][0] * (g[1][1] * g[2][2] - g[1][2] ** 2) - g[0][1] * (g[0][1] * g[2][2] - g[1][2] * g[0][2]) + g[0][2] * (g[0][1] * g[1][2] - g[1][1] * g[0][2]);
          } while (G === 0 || H === 0 || G > 60);
          const nom = k === 1 ? r`la droite $F$ engendrée par $v = ${pt(v[0])}$` : r`le plan $F$ engendré par $v = ${pt(v[0])}$ et $w = ${pt(v[1])}$`;
          const p0 = [dot(x, v[0]), dot(v[0], v[0])], p1 = k === 1 ? null : [dot(x, v[1]), dot(v[1], v[1])];
          /** Erreur sur le projeté : division oubliée (droite), ou projections ajoutées sans orthogonalité (plan) */
          const faux = k === 1 ? [dot(x, x) - p0[0] ** 2, 1] : [dot(x, x) * p0[1] * p1[1] - p0[0] ** 2 * p1[1] - p1[0] ** 2 * p0[1], p0[1] * p1[1]];
          return ask(id, t, 'Carré de la distance à un sous-espace', 'Calculer une distance à un sous-espace',
            r`Dans $\mathbb{R}^${n}$ euclidien usuel, soit ${nom}. Calculez $d(u, F)^2$ pour $u = ${pt(x)}$.`,
            `$${F(H, G)}$`, [[`$${dot(x, x)}$`, r`C'est $\|u\|^2$, le carré de la distance de $u$ à l'origine. Existe-t-il un point de $F$ plus proche ?`],
              [`$${F(dot(x, x) * G - H, G)}$`, r`C'est le carré de la norme du projeté de $u$ sur $F$. La distance se mesure entre $u$ et ce projeté.`],
              faux[0] > 0 ? [`$${F(...faux)}$`, k === 1 ? r`Dans la formule du projeté, on divise par $\|v\|^2$ : avez-vous oublié ce facteur ?` : r`Vous avez ajouté les projections sur $v$ et sur $w$ : c'est permis seulement si ces deux vecteurs sont orthogonaux.`] : '',
              [`$${H}$`, k === 1 ? r`C'est le déterminant de Gram de $(v, u)$ : il faut le comparer à celui de la base de $F$.` : r`C'est le déterminant de Gram de $(v, w, u)$ : il faut le comparer à celui de la base de $F$.`]],
            r`La distance est atteinte au projeté orthogonal de $u$ sur $F$.`,
            k === 1 ? r`$d(u, F)^2 = \|u\|^2 - \dfrac{\langle u, v \rangle^2}{\|v\|^2}$.` : r`Utilisez le quotient des déterminants de Gram $\dfrac{G(v, w, u)}{G(v, w)}$, ou calculez le projeté.`,
            k === 1 ? r`$\|u\|^2 = ${dot(x, x)}$, $\langle u, v \rangle = ${dot(x, v[0])}$ et $\|v\|^2 = ${G}$, donc $d(u, F)^2 = ${dot(x, x)} - \frac{${dot(x, v[0]) ** 2}}{${G}} = ${F(H, G)}$.`
              : r`$G(v, w) = \|v\|^2\|w\|^2 - \langle v, w \rangle^2 = ${G}$. Le déterminant de Gram de $(v, w, u)$ est $${mat([[dot(v[0], v[0]), dot(v[0], v[1]), dot(v[0], x)], [dot(v[0], v[1]), dot(v[1], v[1]), dot(v[1], x)], [dot(v[0], x), dot(v[1], x), dot(x, x)]]).replace(/pmatrix/g, 'vmatrix')} = ${H}$. Donc $d(u, F)^2 = ${G === 1 ? H : r`\frac{${H}}{${G}}${U.gcd(H, G) > 1 ? ` = ${F(H, G)}` : ''}`}$.`, E(H, G));
        },
        /** Signature par la méthode de Gauss */
        signature() {
          const d = [NZ(-3, 3), NZ(-3, 3), pick([-3, -2, -1, 0, 1, 2, 3])];
          const l = [[1, NZ(-2, 2), R(-2, 2)], [0, 1, NZ(-2, 2)], [0, 0, 1]];
          const c = {};
          d.forEach((x, i) => addSquare(c, x, l[i]));
          const p = d.filter((x) => x > 0).length, s = d.filter((x) => x < 0).length;
          const couples = [];
          for (let i = 0; i <= 3; i++) for (let j = 0; i + j <= 3; j++) if (i + j >= 2 && (i !== p || j !== s)) couples.push(`$(${i} ; ${j})$`);
          return ask(id, t, 'Signature d\'une forme quadratique', 'Déterminer une signature',
            r`Quelle est la signature $(p ; s)$ de la forme quadratique définie sur $\mathbb{R}^3$ par $q(x, y, z) = ${quad(c)}$ ?`,
            `$(${p} ; ${s})$`, U.shuffleArray(couples),
            r`Appliquez la méthode de Gauss en commençant par regrouper tous les termes en $x$.`,
            r`Le premier carré est $${squares([[d[0], l[0]]])}$. Développez-le et retranchez-le de $q$.`,
            r`La méthode de Gauss donne $q(x, y, z) = ${squares(d.map((x, i) => [x, l[i]]))}$. Les formes linéaires sont indépendantes : la signature se lit sur les signes des coefficients. Elle est égale à $(${p} ; ${s})$${p + s < 3 ? r`, et $q$ est dégénérée, de rang $${p + s}$` : ''}.`, null);
        },
        /** Seuil de définie positivité */
        parametre() {
          let a, b, c, D;
          do { a = R(1, 4); c = R(1, 6); b = R(-3, 3); D = a * c - b * b; } while (D <= 0);
          let v;
          do { v = [R(-3, 3), R(-3, 3)]; } while (v[0] === 0 && v[1] === 0);
          const num = c * v[0] * v[0] - 2 * b * v[0] * v[1] + a * v[1] * v[1];
          return ask(id, t, 'Seuil de définie positivité', 'Reconnaître une matrice symétrique définie positive',
            r`Pour $m$ réel, soit $A_m = ${mat([[a, b, v[0]], [b, c, v[1]], [v[0], v[1], 'm']])}$. Il existe un réel $m_0$ tel que $A_m$ soit définie positive si et seulement si $m > m_0$. Donnez $m_0$.`,
            `$${F(num, D)}$`, [`$${F(num, a * c)}$`, `$${num}$`, `$${F(-num, D)}$`, `$${v[0] * v[0] + v[1] * v[1]}$`],
            r`Utilisez le critère des mineurs principaux dominants.`,
            r`Les deux premiers mineurs valent $${a}$ et $${D}$ ; le troisième est une fonction affine de $m$.`,
            r`Les mineurs dominants d'ordre $1$ et $2$ valent $${a} > 0$ et $${D} > 0$. En développant selon la dernière ligne, $\det A_m = ${U.poly([[D, 'm'], [-num, '']])}$. La matrice est définie positive si et seulement si ce déterminant est strictement positif, soit $m > ${F(num, D)}$.`, E(num, D));
        },
        /** Extremum d'un quotient de formes quadratiques */
        simultanee() {
          let P;
          do { P = [[R(-2, 2), R(-2, 2)], [R(-2, 2), R(-2, 2)]]; } while (Math.abs(P[0][0] * P[1][1] - P[0][1] * P[1][0]) !== 1 || dot(P[0], P[1]) === 0);
          let l1, l2;
          do { l1 = R(-6, 9); l2 = R(-6, 9); } while (l1 === l2);
          const A = {}, B = {};
          addSquare(A, 1, P[0]); addSquare(A, 1, P[1]);
          addSquare(B, l1, P[0]); addSquare(B, l2, P[1]);
          const max = Math.random() < 0.5, v = max ? Math.max(l1, l2) : Math.min(l1, l2), w = l1 + l2 - v;
          return ask(id, t, 'Extremum d\'un quotient de formes quadratiques', 'Appliquer la réduction simultanée',
            r`Soit $q_1(x, y) = ${quad(A)}$ et $q_2(x, y) = ${quad(B)}$. La forme $q_1$ est définie positive. Quel est le **${max ? 'maximum' : 'minimum'}** de $\dfrac{q_2(x, y)}{q_1(x, y)}$ lorsque $(x, y)$ décrit $\mathbb{R}^2 \setminus \{(0, 0)\}$ ?`,
            `$${v}$`, [`$${w}$`, `$${l1 + l2}$`, `$${v + 1}$`, `$${l1 * l2}$`],
            r`Réduisez simultanément les deux formes.`,
            r`Si $A$ et $B$ sont les matrices de $q_1$ et de $q_2$, les extrema sont les racines de $\det(B - \lambda A)$.`,
            r`Avec $A = ${mat([[A.xx, A.xy / 2], [A.xy / 2, A.yy]])}$ et $B = ${mat([[B.xx, B.xy / 2], [B.xy / 2, B.yy]])}$, $\det(B - \lambda A) = ${U.poly([[1, r`\lambda^2`], [-(l1 + l2), r`\lambda`], [l1 * l2, '']])}$, de racines $${l1}$ et $${l2}$. Il existe une base orthonormée pour $q_1$ dans laquelle $q_2(X, Y) = ${U.poly([[l1, 'X^2'], [l2, 'Y^2']])}$ et $q_1(X, Y) = X^2 + Y^2$. Le ${max ? 'maximum' : 'minimum'} du quotient est $${v}$.`, v);
        },
        /** Norme subordonnée au carré */
        norme() {
          let a, b, c, d, s, D, q;
          do {
            a = R(-5, 5); b = R(-5, 5); c = R(-5, 5); d = R(-5, 5);
            s = a * a + b * b + c * c + d * d; D = a * d - b * c; q = s * s - 4 * D * D;
          } while (D === 0 || q <= 0 || !isSquare(q) || [a, b, c, d].filter((x) => x === 0).length > 1);
          const root = Math.sqrt(q), v = (s + root) / 2, w = (s - root) / 2;
          return ask(id, t, 'Carré d\'une norme subordonnée', 'Calculer une norme par les valeurs singulières',
            r`On munit $\mathbb{R}^2$ de la norme euclidienne et $\mathcal{M}_2(\mathbb{R})$ de la norme subordonnée, notée $\|\cdot\|$. Calculez $\|A\|^2$ pour $A = ${mat([[a, b], [c, d]])}$.`,
            `$${v}$`, [`$${s}$`, `$${w}$`, `$${D * D}$`, `$${Math.max(a * a + c * c, b * b + d * d)}$`],
            r`$\|Ax\|^2 = \langle A^{\mathsf T}Ax, x \rangle$ : reliez la norme aux valeurs propres d'une matrice symétrique.`,
            r`$\|A\|^2$ est la plus grande valeur propre de $A^{\mathsf T}A$, dont la trace est $${s}$ et le déterminant $${D * D}$.`,
            r`$A^{\mathsf T}A = ${mat([[a * a + c * c, a * b + c * d], [a * b + c * d, b * b + d * d]])}$ a pour polynôme caractéristique $X^2 - ${s}X + ${D * D} = (X - ${v})(X - ${w})$. La plus grande valeur propre est $${v}$ : $\|A\|^2 = ${v}$.`, v);
        },
        /** Signature de M -> tr(M^2) + k tr(M)^2 */
        traceForme() {
          const n = R(2, 5), k = pick([-3, -2, -1, 1, 2, 3]);
          const pos = Math.random() < 0.5;
          const sym = (n * (n + 1)) / 2, anti = (n * (n - 1)) / 2;
          const p = sym - (k < 0 ? 1 : 0), s = anti + (k < 0 ? 1 : 0);
          const v = pos ? p : s;
          return ask(id, t, 'Signature d\'une forme sur un espace de matrices', 'Déterminer une signature',
            r`Sur $\mathcal{M}_{${n}}(\mathbb{R})$, on considère la forme quadratique $q(M) = ${U.poly([[1, r`\operatorname{tr}(M^2)`], [k, r`\operatorname{tr}(M)^2`]])}$, de signature $(p ; s)$. Donnez l'entier $${pos ? 'p' : 's'}$.`,
            `$${v}$`, [`$${pos ? s : p}$`, `$${pos ? sym - (k < 0 ? 0 : 1) : anti + (k < 0 ? 0 : 1)}$`, `$${n * n}$`, `$${v + 2}$`],
            r`Décomposez $M$ en matrices scalaire, symétrique de trace nulle et antisymétrique.`,
            r`Ces trois sous-espaces sont deux à deux orthogonaux pour $q$. Étudiez le signe de $q$ sur chacun.`,
            r`Pour $M$ antisymétrique non nulle, $q(M) = \operatorname{tr}(M^2) = -\operatorname{tr}(M^{\mathsf T}M) < 0$ (dimension $${anti}$). Pour $M$ symétrique non nulle de trace nulle, $q(M) = \operatorname{tr}(M^{\mathsf T}M) > 0$ (dimension $${sym - 1}$). Enfin $q(I_{${n}}) = ${n} ${U.formatSign(k * n * n)} = ${n + k * n * n}$, strictement ${k < 0 ? 'négatif' : 'positif'}. Ces sous-espaces sont orthogonaux pour $q$ et de somme $\mathcal{M}_{${n}}(\mathbb{R})$ : la signature est $(${p} ; ${s})$, donc la réponse est $${v}$.`, v);
        }
      };
      const byTier = {
        1: ['polaire', 'reflexion', 'distance'],
        2: ['signature', 'parametre', 'distance', 'reflexion'],
        3: ['signature', 'simultanee', 'norme', 'parametre'],
        4: ['traceForme', 'simultanee', 'norme']
      };
      return fam[pick(byTier[t])]();
    },

    /** Géométrie affine, convexité, coniques et quadriques */
    'agreg-09'(t, id) {
      const area = (P, Q, S) => (Q[0] - P[0]) * (S[1] - P[1]) - (Q[1] - P[1]) * (S[0] - P[0]);
      const triangle = (m) => {
        let T;
        do { T = [0, 1, 2].map(() => [R(-m, m), R(-m, m)]); } while (area(...T) === 0);
        return T;
      };
      const names = (T, l) => T.map((p, i) => `$${l[i]}${pt(p)}$`).join(', ');
      const fam = {
        /** Coordonnée barycentrique normalisée */
        barycentrique() {
          const T = triangle(4), M = [R(-3, 3), R(-3, 3)], i = R(0, 2), S = area(...T);
          const P = T.slice();
          P[i] = M;
          const num = area(...P), L = 'ABC'[i], o = ['B, C', 'A, C', 'A, B'][i].split(', '), G = [r`\alpha`, r`\beta`, r`\gamma`][i];
          return ask(id, t, 'Coordonnée barycentrique', 'Utiliser les barycentres',
            r`Dans le plan rapporté à un repère, on donne ${names(T, 'ABC')} et $M${pt(M)}$. Le point $M$ est le barycentre de $(A, \alpha)$, $(B, \beta)$, $(C, \gamma)$ avec $\alpha + \beta + \gamma = 1$. Calculez $${G}$.`,
            `$${F(num, S)}$`, [`$${F(-num, S)}$`, `$${F(S - num, S)}$`, `$${F(num, 2 * S)}$`, `$${num}$`],
            r`Écrivez le poids cherché comme un quotient de deux déterminants, c'est-à-dire d'aires algébriques.`,
            r`Le poids de $${L}$ est le rapport des aires algébriques obtenu en remplaçant $${L}$ par $M$ dans le triangle $ABC$.`,
            r`$\det(\overrightarrow{AB}, \overrightarrow{AC}) = ${S}$. En remplaçant $${L}$ par $M$, le déterminant devient $${num}$. Donc $${G} = ${F(num, S)}$. Ce coefficient est nul si et seulement si $M$ est sur la droite $(${o.join('')})$.`, E(num, S));
        },
        /** Image d'un point par une application affine donnée par trois images */
        affine() {
          const T = triangle(3), A = [[R(-3, 3), R(-3, 3)], [R(-3, 3), R(-3, 3)]], b = [R(-4, 4), R(-4, 4)];
          const f = (p) => [A[0][0] * p[0] + A[0][1] * p[1] + b[0], A[1][0] * p[0] + A[1][1] * p[1] + b[1]];
          let D;
          do { D = [R(-4, 4), R(-4, 4)]; } while (T.some((p) => p[0] === D[0] && p[1] === D[1]));
          const v = f(D)[0], I = T.map(f);
          return ask(id, t, 'Image d\'un point par une application affine', 'Utiliser les applications affines',
            r`Une application affine $f$ du plan dans lui-même envoie $A${pt(T[0])}$ sur $A'${pt(I[0])}$, $B${pt(T[1])}$ sur $B'${pt(I[1])}$ et $C${pt(T[2])}$ sur $C'${pt(I[2])}$. Quelle est l'abscisse de l'image du point $D${pt(D)}$ ?`,
            `$${v}$`, [[`$${v - b[0]}$`, r`C'est l'abscisse de l'image par la partie linéaire seule : une application affine peut déplacer l'origine.`],
              [`$${f(D)[1]}$`, r`C'est l'ordonnée de l'image de $D$ : l'énoncé demande l'abscisse.`],
              [`$${A[0][0] * D[1] + A[0][1] * D[0] + b[0]}$`, r`Vous avez échangé les coefficients de $x$ et de $y$ dans l'abscisse $ax + by + c$. Contrôlez avec les images de $A$, $B$ et $C$.`],
              [`$${I[0][0] + I[1][0] + I[2][0]}$`, r`Vous avez ajouté les abscisses de $A'$, $B'$ et $C'$. Écrivez d'abord $D$ comme barycentre de $A$, $B$ et $C$, avec des coefficients de somme $1$.`]],
            r`Une application affine est déterminée par l'image d'un repère affine et conserve les barycentres.`,
            r`Cherchez l'abscisse de $f(x, y)$ sous la forme $ax + by + c$ : les trois points donnent trois équations.`,
            r`L'abscisse de $f(x, y)$ est de la forme $ax + by + c$. Les trois images donnent un système de solution $a = ${A[0][0]}$, $b = ${A[0][1]}$, $c = ${b[0]}$. Pour $D${pt(D)}$, on obtient $${U.paren(A[0][0])} \times ${U.paren(D[0])} + ${U.paren(A[0][1])} \times ${U.paren(D[1])} ${U.formatSign(b[0])} = ${v}$.`, v);
        },
        /** Maximum d'une fonction convexe sur un triangle */
        maxConvexe() {
          const T = triangle(4), a = R(-2, 2), b = R(-2, 2), p = R(1, 3), q = R(1, 3);
          const f = (P) => p * (P[0] - a) ** 2 + q * (P[1] - b) ** 2;
          const vals = T.map(f), v = Math.max(...vals);
          const sq = (x, m) => (m === 0 ? `${x}^2` : `(${x} ${U.formatSign(-m)})^2`);
          const separe = p * Math.max(...T.map((P) => (P[0] - a) ** 2)) + q * Math.max(...T.map((P) => (P[1] - b) ** 2));
          return ask(id, t, 'Maximum d\'une fonction convexe sur un triangle', 'Utiliser la convexité',
            r`Soit $K$ le triangle plein de sommets ${names(T, 'ABC')}. Quel est le maximum sur $K$ de $f(x, y) = ${U.poly([[p, sq('x', a)], [q, sq('y', b)]])}$ ?`,
            `$${v}$`, [[`$${Math.min(...vals)}$`, r`C'est la valeur en un sommet, mais $f$ est plus grande ailleurs : calculez-la aux trois sommets.`],
              [`$${vals[0] + vals[1] + vals[2] - v - Math.min(...vals)}$`, r`C'est la valeur en un sommet, mais $f$ est plus grande ailleurs : calculez-la aux trois sommets.`],
              [`$${separe}$`, r`Vous avez rendu maximal chaque carré séparément : les deux maximums sont-ils atteints au même point du triangle ?`],
              ['$0$', r`C'est le minimum de $f$ sur le plan, atteint en $(${a} ; ${b})$. L'énoncé demande le maximum sur $K$.`]],
            r`$f$ est convexe : où une fonction convexe atteint-elle son maximum sur un polygone ?`,
            r`Tout point de $K$ est barycentre à coefficients positifs des sommets : utilisez l'inégalité de Jensen.`,
            r`$f$ est convexe et tout point de $K$ est barycentre à coefficients positifs de $A$, $B$, $C$ : par l'inégalité de Jensen, $f \leq \max(f(A), f(B), f(C))$. Or $f(A) = ${vals[0]}$, $f(B) = ${vals[1]}$ et $f(C) = ${vals[2]}$. Le maximum est $${v}$.`, v);
        },
        /** Nature d'une conique, cas dégénérés compris */
        coniqueNature() {
          const u = [1, NZ(-2, 2), 0, R(-2, 2)], v = [0, 1, 0, R(-2, 2)];
          const kind = R(0, 6), e = pick([1, 1, 1, -1]);
          const p = e * R(1, 3), q = e * R(1, 3), k = R(1, 5);
          const c = {};
          let red, why;
          const add = (d, l) => addSquare(c, d, l);
          const cst = (x) => { c.k = (c.k || 0) + x; };
          if (kind === 0) { add(p, u); add(q, v); cst(-e * k); red = r`${squares([[p, u], [q, v]])} = ${e * k}`; why = 'une ellipse : deux carrés indépendants de même signe, et une constante de ce signe'; }
          else if (kind === 1) { const s = pick([1, -1]) * k; add(p, u); add(-q, v); cst(-s); red = r`${squares([[p, u], [-q, v]])} = ${s}`; why = 'une hyperbole : deux carrés de signes contraires et une constante non nulle'; }
          else if (kind === 2) { const m = NZ(-3, 3); add(p, u); c.y = (c.y || 0) + m; cst(m * v[3]); red = r`${squares([[p, u]])} = ${U.poly([[-m, 'Y']])} \text{ avec } Y = ${lin(v)}`; why = 'une parabole : un seul carré, et une forme affine indépendante'; }
          else if (kind === 3) { add(p, u); add(q, v); red = r`${squares([[p, u], [q, v]])} = 0`; why = 'un point : une somme de deux carrés de même signe n\'est nulle que si chacun l\'est'; }
          else if (kind === 4) { add(p, u); add(q, v); cst(e * k); red = r`${squares([[p, u], [q, v]])} = ${-e * k}`; why = 'l\'ensemble vide : les deux membres sont de signes contraires'; }
          else if (kind === 5) { add(p, u); add(-q, v); red = r`${squares([[p, u], [-q, v]])} = 0`; why = 'la réunion de deux droites sécantes : le premier membre est un produit de deux formes affines indépendantes'; }
          else { add(p, u); cst(-e * k); red = r`${squares([[p, u]])} = ${e * k}`; why = 'la réunion de deux droites parallèles : le carré d\'une forme affine est égal à une constante strictement positive'; }
          const eq = U.poly([[c.xx || 0, 'x^2'], [c.xy || 0, 'xy'], [c.yy || 0, 'y^2'], [c.x || 0, 'x'], [c.y || 0, 'y'], [c.k || 0, '']]);
          return ask(id, t, 'Nature d\'une courbe du second degré', 'Reconnaître une conique',
            r`Dans un repère orthonormé du plan, quelle est la nature de l'ensemble d'équation $${eq} = 0$ ?`,
            CONIQUES[kind], CONIQUES.map((x, i) => [x, conique(i, kind)]).filter((x, i) => i !== kind),
            r`Écrivez le premier membre à l'aide de carrés de formes affines, en commençant par les termes en $x$.`,
            r`Regroupez les termes en $x$ dans le carré de $${lin(u)}$, puis examinez ce qui reste.`,
            r`L'équation équivaut à $${red}$. C'est ${why}. (La réduction de Gauss suffit pour la nature ; elle ne donne pas les longueurs des axes.)`, null);
        },
        /** Équation polaire d'une ellipse, pôle en un foyer */
        polaireConique() {
          const n = R(2, 5), m = R(1, n - 1), g = U.gcd(n, m), P = R(1, 12), foyers = Math.random() < 0.4;
          const N = n / g, M = m / g;
          const num = foyers ? 2 * P * M : 2 * P * N, den = N * N - M * M;
          const grand = [2 * P * N, den];
          return ask(id, t, 'Équation polaire d\'une ellipse', 'Utiliser l\'équation polaire d\'une conique',
            r`Dans un repère orthonormé, le pôle étant l'origine, une ellipse a pour équation polaire $\rho = \dfrac{${P}}{${N} + ${M === 1 ? '' : M}\cos\theta}$. Calculez ${foyers ? 'la distance entre ses deux foyers' : 'la longueur de son grand axe'}.`,
            `$${F(num, den)}$`, [`$${F(num, 2 * den)}$`, `$${F(2 * P, N)}$`, `$${F(foyers ? grand[0] : 2 * P * M, den)}$`, `$${F(P, N - M)}$`],
            r`Le pôle est un foyer. En quels angles polaires se trouvent les sommets du grand axe ?`,
            r`Les sommets correspondent à $\theta = 0$ et $\theta = \pi$ : $\rho(0) = ${F(P, N + M)}$ et $\rho(\pi) = ${F(P, N - M)}$.`,
            r`Les sommets du grand axe sont obtenus pour $\theta = 0$ et $\theta = \pi$, à des distances $${F(P, N + M)}$ et $${F(P, N - M)}$ du foyer placé au pôle. Le grand axe mesure la somme, $${F(grand[0], den)}$. ${foyers ? r`La distance entre les foyers est la différence, $2c = ${F(num, den)}$ (on vérifie que $e = \frac{2c}{2a} = ${F(M, N)}$).` : r`L'excentricité est $${F(M, N)}$.`}`, E(num, den));
        },
        /** Carré de l'excentricité d'une conique à centre */
        excentricite() {
          let a, b, c, q;
          do { a = R(-6, 9); b = NZ(-6, 6); c = R(-6, 9); q = (a - c) ** 2 + 4 * b * b; } while (!isSquare(q) || a + c + Math.sqrt(q) <= 0 || a * c - b * b === 0 || Math.abs(a * c - b * b) > 90);
          const root = Math.sqrt(q), l1 = (a + c + root) / 2, l2 = (a + c - root) / 2, k = R(1, 12);
          const ell = l2 > 0;
          const num = ell ? l1 - l2 : -l2 + l1, den = ell ? l1 : -l2;
          return ask(id, t, 'Carré de l\'excentricité', 'Réduire l\'équation d\'une conique',
            r`Dans un repère orthonormé, la courbe d'équation $${U.poly([[a, 'x^2'], [2 * b, 'xy'], [c, 'y^2']])} = ${k}$ est une ${ell ? 'ellipse' : 'hyperbole'} d'excentricité $e$. Calculez $e^2$.`,
            `$${F(num, den)}$`, [`$${F(l1 - l2, ell ? l2 : l1)}$`, `$${F(Math.abs(l2), l1)}$`, `$${F(den, num)}$`, `$${F(num, 2 * den)}$`],
            r`Diagonalisez la matrice de la partie quadratique dans une base orthonormée.`,
            r`La matrice $${mat([[a, b], [b, c]])}$ a pour valeurs propres $${l1}$ et $${l2}$. Écrivez l'équation réduite et identifiez $a^2$ et $b^2$.`,
            ell ? r`Les valeurs propres sont $${l1}$ et $${l2}$ : dans un repère orthonormé, l'équation est $${U.poly([[l2, 'X^2'], [l1, 'Y^2']])} = ${k}$. Donc $a^2 = ${F(k, l2)}$ (plus petite valeur propre) et $b^2 = ${F(k, l1)}$. Alors $e^2 = \frac{a^2 - b^2}{a^2} = 1 - \frac{b^2}{a^2} = 1 - ${F(l2, l1)} = ${F(num, den)}$.`
              : r`Les valeurs propres sont $${l1}$ et $${l2}$ : dans un repère orthonormé, l'équation est $${U.poly([[l1, 'X^2'], [l2, 'Y^2']])} = ${k}$. Donc $a^2 = ${F(k, l1)}$ et $b^2 = ${F(k, -l2)}$, l'axe focal étant celui du carré positif. Alors $e^2 = \frac{a^2 + b^2}{a^2} = 1 + \frac{b^2}{a^2} = 1 + ${F(l1, -l2)} = ${F(num, den)}$.`, E(num, den));
        },
        /** Nature d'une quadrique */
        quadrique() {
          const l = [[1, NZ(-2, 2), R(-1, 1)], [0, 1, NZ(-1, 1)], [0, 0, 1]];
          const kind = R(0, 5), d = [R(1, 3), R(1, 3), R(1, 3)], k = R(1, 6), e = pick([1, 1, -1]);
          let sg, rhs, why, i;
          if (kind === 0) { sg = [1, 1, 1]; rhs = k; why = r`une somme de trois carrés indépendants, de coefficients de même signe, égale à une constante de ce signe`; }
          else if (kind === 1) { sg = [1, 1, 1]; i = R(0, 2); sg[i] = -1; rhs = k; why = r`une forme de signature $(2 ; 1)$ égale à une constante strictement positive (quitte à changer tous les signes)`; }
          else if (kind === 2) { sg = [-1, -1, -1]; i = R(0, 2); sg[i] = 1; rhs = k; why = r`une forme de signature $(1 ; 2)$ égale à une constante strictement positive (quitte à changer tous les signes) : la surface est en deux morceaux`; }
          else if (kind === 3) { sg = [1, 1, 1]; i = R(0, 2); sg[i] = -1; rhs = 0; why = r`une forme non dégénérée de signature $(2 ; 1)$ ou $(1 ; 2)$, égale à $0$`; }
          else if (kind === 4) { sg = [1, 1, 0]; rhs = 0; why = r`deux carrés de même signe et une troisième coordonnée affine au premier degré`; }
          else { sg = pick([[1, -1, 0], [-1, 1, 0]]); rhs = 0; why = r`deux carrés de signes contraires et une troisième coordonnée affine au premier degré`; }
          const co = sg.map((s, j) => e * s * d[j]);
          const c = {};
          co.forEach((x, j) => { if (x) addSquare(c, x, l[j]); });
          const parab = kind >= 4, m = NZ(-4, 4);
          const right = parab ? U.poly([[m, 'z']]) : String(e * rhs);
          const terms = co.map((x, j) => [x, l[j]]).filter((x) => x[0] !== 0);
          return ask(id, t, 'Nature d\'une quadrique donnée par son équation', 'Reconnaître une quadrique',
            r`Dans un repère orthonormé de l'espace, quelle est la nature de la surface d'équation $${quad(c)} = ${right}$ ?`,
            QUADRIQUES[kind], QUADRIQUES.map((x, j) => [x, quadrique(j, kind)]).filter((x, j) => j !== kind),
            r`Déterminez la signature de la partie quadratique par la méthode de Gauss.`,
            r`Le premier carré est $${squares([[co[0], l[0]]])}$. Tenez compte ensuite du second membre.`,
            r`La méthode de Gauss donne $${squares(terms)} = ${right}$. On reconnaît ${why}. C'est ${QUADRIQUES[kind].toLowerCase()}. La nature affine se lit ainsi ; les axes demandent une réduction en base orthonormée.`, null);
        },
        /** Aire d'une ellipse donnée par son équation */
        aireEllipse() {
          let a, b, c, D;
          do { a = R(1, 10); c = R(1, 10); b = NZ(-5, 5); D = a * c - b * b; } while (D <= 0 || !isSquare(D));
          const o = [R(-3, 3), R(-3, 3)], K = R(1, 6) * pick([1, 2, 3, 4]), s = Math.sqrt(D);
          const x = -2 * (a * o[0] + b * o[1]), y = -2 * (b * o[0] + c * o[1]);
          const k = a * o[0] ** 2 + 2 * b * o[0] * o[1] + c * o[1] ** 2 - K;
          return ask(id, t, 'Aire limitée par une ellipse', 'Réduire l\'équation d\'une conique',
            r`Dans un repère orthonormé, l'ellipse d'équation $${U.poly([[a, 'x^2'], [2 * b, 'xy'], [c, 'y^2'], [x, 'x'], [y, 'y'], [k, '']])} = 0$ limite une aire égale à $k\pi$. Donnez le réel $k$.`,
            `$${F(K, s)}$`, [`$${F(K, D)}$`, `$${K}$`, `$${F(K * K, D)}$`, `$${F(Math.abs(k) + 1, s)}$`],
            r`Placez l'origine au centre de l'ellipse, puis utilisez l'aire $\pi ab$.`,
            r`Au centre, l'équation devient $\lambda X^2 + \mu Y^2 = K$, avec $\lambda\mu = ${D}$. Le produit des demi-axes est $\dfrac{K}{\sqrt{\lambda\mu}}$.`,
            r`Le centre annule les deux dérivées partielles : c'est $${pt(o)}$. En y plaçant l'origine, l'équation devient $${U.poly([[a, 'X^2'], [2 * b, 'XY'], [c, 'Y^2']])} = ${K}$. En base orthonormée de vecteurs propres : $\lambda X'^2 + \mu Y'^2 = ${K}$ avec $\lambda\mu = ${a * c} - ${b * b} = ${D}$. Les demi-axes sont $\sqrt{${K}/\lambda}$ et $\sqrt{${K}/\mu}$ : l'aire est $\pi\frac{${K}}{\sqrt{${D}}} = ${F(K, s) === '1' ? '' : F(K, s)}\pi$, donc $k = ${F(K, s)}$.`, E(K, s));
        }
      };
      const byTier = {
        1: ['barycentrique', 'affine', 'maxConvexe'],
        2: ['coniqueNature', 'polaireConique', 'barycentrique', 'maxConvexe'],
        3: ['excentricite', 'quadrique', 'coniqueNature', 'polaireConique'],
        4: ['excentricite', 'quadrique', 'aireEllipse']
      };
      return fam[pick(byTier[t])]();
    },

    /** Calcul différentiel, extrema */
    'agreg-15'(t, id) {
      const fam = {
        /** Dérivée selon un vecteur d'un polynôme */
        directionnelle() {
          const c = [NZ(-3, 3), NZ(-3, 3), NZ(-3, 3), R(-4, 4)], a = [R(-2, 3), R(-2, 3)], v = [NZ(-3, 3), NZ(-3, 3)];
          const type = R(0, 1);
          const f = type ? [[c[0], 'x^2y'], [c[1], 'xy'], [c[2], 'y^2'], [c[3], 'x']] : [[c[0], 'x^3'], [c[1], 'xy^2'], [c[2], 'xy'], [c[3], 'y']];
          const [x, y] = a;
          const gx = type ? 2 * c[0] * x * y + c[1] * y + c[3] : 3 * c[0] * x * x + c[1] * y * y + c[2] * y;
          const gy = type ? c[0] * x * x + c[1] * x + 2 * c[2] * y : 2 * c[1] * x * y + c[2] * x + c[3];
          const w = gx * v[0] + gy * v[1];
          return ask(id, t, 'Dérivée selon un vecteur', 'Calculer une différentielle',
            r`Soit $f(x, y) = ${U.poly(f)}$ sur $\mathbb{R}^2$. Calculez $\mathrm{d}f_a(v)$ pour $a = ${pt(a)}$ et $v = ${pt(v)}$.`,
            `$${w}$`, [`$${gx + gy}$`, `$${gx * v[1] + gy * v[0]}$`, `$${gx * v[0] - gy * v[1]}$`, `$${w + 1}$`],
            r`Calculez les deux dérivées partielles de $f$, puis évaluez-les en $a$.`,
            r`$\mathrm{d}f_a(v) = \frac{\partial f}{\partial x}(a)\,v_1 + \frac{\partial f}{\partial y}(a)\,v_2$.`,
            r`$\frac{\partial f}{\partial x}(a) = ${gx}$ et $\frac{\partial f}{\partial y}(a) = ${gy}$. Donc $\mathrm{d}f_a(v) = ${U.paren(gx)} \times ${U.paren(v[0])} + ${U.paren(gy)} \times ${U.paren(v[1])} = ${w}$.`, w);
        },
        /** Nature d'un point critique */
        nature() {
          // Nature choisie d'abord : minimum, maximum, col ou hessienne dégénérée
          const i = pick([0, 0, 1, 1, 2, 2, 3]);
          let a, b, c;
          do {
            a = NZ(-4, 4); b = R(-4, 4); c = NZ(-4, 4);
            if (i === 3) { const m = NZ(-2, 2), n = NZ(-2, 2), e = pick([1, -1]); a = e * m * m; c = e * n * n; b = e * m * n; }
          } while ((a * c === b * b ? 3 : a * c < b * b ? 2 : a > 0 ? 0 : 1) !== i);
          const D = a * c - b * b, k = [R(-3, 3), NZ(-3, 3), R(-3, 3)], cst = R(-5, 5);
          const OPT = ['Un minimum local strict', 'Un maximum local strict', 'Un point col : ce n\'est pas un extremum local', 'La hessienne en ce point ne permet pas de conclure'];
          return ask(id, t, 'Nature d\'un point critique', 'Étudier un extremum',
            r`Soit $f(x, y) = ${U.poly([[a, 'x^2'], [2 * b, 'xy'], [c, 'y^2'], [k[0], 'x^3'], [k[1], 'xy^2'], [k[2], 'y^3'], [cst, '']])}$. Le point $(0 ; 0)$ est un point critique de $f$. Que peut-on en dire d'après la hessienne de $f$ en ce point ?`,
            OPT[i], OPT.filter((x, j) => j !== i),
            r`Calculez les dérivées partielles secondes de $f$ en $(0 ; 0)$ ; les termes de degré $3$ n'y contribuent pas.`,
            r`Avec $r = ${2 * a}$, $s = ${2 * b}$ et $t = ${2 * c}$, étudiez le signe de $rt - s^2$.`,
            r`La hessienne en $(0 ; 0)$ est $${mat([[2 * a, 2 * b], [2 * b, 2 * c]])}$, de déterminant $${4 * D}$. ${i === 3 ? 'Elle est dégénérée et semi-définie : la condition du second ordre ne permet pas de conclure. Il faudrait étudier les termes de degré supérieur.' : i === 2 ? 'Le déterminant est strictement négatif : les valeurs propres sont de signes contraires, c\'est un point col.' : `Le déterminant est strictement positif et $r = ${2 * a}$ est strictement ${a > 0 ? 'positif : la hessienne est définie positive, c\'est un minimum local strict.' : 'négatif : la hessienne est définie négative, c\'est un maximum local strict.'}`}`, null);
        },
        /** Intersection d'un plan tangent avec l'axe des cotes */
        planTangent() {
          let c, m, g;
          do {
            c = { xx: NZ(-3, 3), yy: NZ(-3, 3), zz: R(-2, 2), xy: R(-3, 3), z: R(-3, 3) };
            m = [NZ(-2, 2), NZ(-2, 2), NZ(-2, 2)];
            g = [2 * c.xx * m[0] + c.xy * m[1], 2 * c.yy * m[1] + c.xy * m[0], 2 * c.zz * m[2] + c.z];
          } while (g[2] === 0 || (g[0] === 0 && g[1] === 0));
          const k = c.xx * m[0] ** 2 + c.yy * m[1] ** 2 + c.zz * m[2] ** 2 + c.xy * m[0] * m[1] + c.z * m[2];
          const num = dot(g, m);
          return ask(id, t, 'Plan tangent à une surface', 'Déterminer un plan tangent',
            r`Dans l'espace, soit $\Sigma$ la surface d'équation $${quad(c)} = ${k}$ et $A${pt(m)}$, qui appartient à $\Sigma$. Le plan tangent à $\Sigma$ en $A$ coupe l'axe des cotes (axe $Oz$) au point $(0 ; 0 ; h)$. Calculez $h$.`,
            `$${F(num, g[2])}$`, [`$${F(-num, g[2])}$`, `$${F(num - g[2] * m[2], g[2])}$`, `$${F(k, g[2])}$`, `$${num}$`],
            r`Le gradient de la fonction qui définit $\Sigma$ est normal au plan tangent.`,
            r`Le plan tangent a pour équation $\langle \nabla F(A), M - A \rangle = 0$, avec $\nabla F(A) = ${pt(g)}$.`,
            r`Avec $F(x, y, z) = ${quad(c)}$, $\nabla F(A) = ${pt(g)}$. Le plan tangent a pour équation $${U.poly([[g[0], 'x'], [g[1], 'y'], [g[2], 'z']])} = ${num}$. Pour $x = y = 0$, on obtient $h = ${F(num, g[2])}$.`, E(num, g[2]));
        },
        /** Différentielle d'une fonction de matrice */
        diffMatrice() {
          const A = [[R(-3, 3), R(-3, 3)], [R(-3, 3), R(-3, 3)]], H = [[R(-3, 3), R(-3, 3)], [R(-3, 3), NZ(-3, 3)]];
          const mul = (P, Q) => P.map((l) => [0, 1].map((j) => l[0] * Q[0][j] + l[1] * Q[1][j]));
          const tr = (P) => P[0][0] + P[1][1];
          const kind = R(0, 3);
          const trAH = tr(mul(A, H)), trA2H = tr(mul(mul(A, A), H)), dDet = A[1][1] * H[0][0] - A[0][1] * H[1][0] - A[1][0] * H[0][1] + A[0][0] * H[1][1];
          const det = A[0][0] * A[1][1] - A[0][1] * A[1][0];
          const T = [
            [r`\operatorname{tr}(M^2)`, 2 * trAH, trAH, r`$\operatorname{tr}\big((A + H)^2\big) = \operatorname{tr}(A^2) + 2\operatorname{tr}(AH) + \operatorname{tr}(H^2)$, donc $\mathrm{d}f_A(H) = 2\operatorname{tr}(AH) = 2 \times ${U.paren(trAH)} = ${2 * trAH}$.`],
            [r`\operatorname{tr}(M^3)`, 3 * trA2H, trA2H, r`Les termes de $(A + H)^3$ de degré $1$ en $H$ sont $A^2H + AHA + HA^2$, tous de même trace. Donc $\mathrm{d}f_A(H) = 3\operatorname{tr}(A^2H) = 3 \times ${U.paren(trA2H)} = ${3 * trA2H}$.`],
            [r`\det(M)`, dDet, -dDet, r`$\mathrm{d}f_A(H) = \operatorname{tr}(\operatorname{com}(A)^{\mathsf T}H)$, avec $\operatorname{com}(A)^{\mathsf T} = ${mat([[A[1][1], -A[0][1]], [-A[1][0], A[0][0]]])}$. On obtient $${dDet}$.`],
            [r`\det(M)^2`, 2 * det * dDet, dDet * dDet, r`Par composition avec $u \mapsto u^2$, $\mathrm{d}f_A(H) = 2\det(A)\operatorname{tr}(\operatorname{com}(A)^{\mathsf T}H) = 2 \times ${U.paren(det)} \times ${U.paren(dDet)} = ${2 * det * dDet}$.`]
          ][kind];
          return ask(id, t, 'Différentielle d\'une fonction de matrice', 'Calculer une différentielle',
            r`Soit $f : \mathcal{M}_2(\mathbb{R}) \to \mathbb{R}$ définie par $f(M) = ${T[0]}$. Calculez $\mathrm{d}f_A(H)$ pour $A = ${mat(A)}$ et $H = ${mat(H)}$.`,
            `$${T[1]}$`, [`$${T[2]}$`, `$${-T[1]}$`, `$${T[1] + 2}$`, `$${T[1] + tr(H)}$`],
            r`Développez $f(A + H)$ et ne gardez que les termes de degré $1$ en $H$.`,
            kind < 2 ? r`Pour la trace, $\operatorname{tr}(XY) = \operatorname{tr}(YX)$, même si $X$ et $Y$ ne commutent pas.` : r`En dimension $2$, le terme de degré $1$ de $\det(A + H)$ est $a_{11}h_{22} + a_{22}h_{11} - a_{12}h_{21} - a_{21}h_{12}$.`,
            T[3], T[1]);
        },
        /** phi'(x0) pour y = phi(x) défini implicitement */
        implicite1() {
          let a, b, c, x, y, Fx, Fy;
          do { a = NZ(-4, 4); b = R(-3, 3); c = R(-5, 5); x = R(-2, 3); y = NZ(-2, 2); Fy = 3 * y * y + a * x; Fx = a * y + 2 * b * x + c; } while (Fy === 0 || Fx === 0);
          const K = y ** 3 + a * x * y + b * x * x + c * x;
          return ask(id, t, 'Dérivée d\'une fonction implicite', 'Appliquer le théorème des fonctions implicites',
            r`Au voisinage de $(${x} ; ${y})$, l'équation $${U.poly([[1, 'y^3'], [a, 'xy'], [b, 'x^2'], [c, 'x']])} = ${K}$ définit $y$ comme une fonction $\varphi$ de $x$, avec $\varphi(${x}) = ${y}$. Calculez $\varphi'(${x})$.`,
            `$${F(-Fx, Fy)}$`, [`$${F(Fx, Fy)}$`, `$${F(-Fy, Fx)}$`, `$${F(Fy, Fx)}$`, `$${-Fx}$`],
            r`Dérivez par rapport à $x$ l'identité obtenue en remplaçant $y$ par $\varphi(x)$.`,
            r`$\varphi'(x_0) = -\dfrac{\partial_xF(x_0, y_0)}{\partial_yF(x_0, y_0)}$.`,
            r`Avec $F(x, y) = ${U.poly([[1, 'y^3'], [a, 'xy'], [b, 'x^2'], [c, 'x']])}$ : $\partial_yF(${x}, ${y}) = ${Fy} \neq 0$, donc le théorème s'applique, et $\partial_xF(${x}, ${y}) = ${Fx}$. Donc $\varphi'(${x}) = -\frac{\partial_xF}{\partial_yF}(${x}, ${y}) = ${F(-Fx, Fy)}$.`, E(-Fx, Fy));
        },
        /** phi''(x0) */
        implicite2() {
          let a, b, c, x, y, Fx, Fy;
          do { a = NZ(-4, 4); b = R(-3, 3); c = R(-6, 6); x = R(-2, 3); y = NZ(-2, 2); Fy = 3 * y * y + a * x; Fx = a * y + 2 * b * x + c; } while (Fy === 0 || Fx % Fy !== 0 || Math.abs(Fx / Fy) > 3);
          const K = y ** 3 + a * x * y + b * x * x + c * x, p = Fx === 0 ? 0 : -Fx / Fy;
          const num = -(2 * b + 2 * a * p + 6 * y * p * p);
          return ask(id, t, 'Dérivée seconde d\'une fonction implicite', 'Appliquer le théorème des fonctions implicites',
            r`Au voisinage de $(${x} ; ${y})$, l'équation $${U.poly([[1, 'y^3'], [a, 'xy'], [b, 'x^2'], [c, 'x']])} = ${K}$ définit $y$ comme une fonction $\varphi$ de $x$, avec $\varphi(${x}) = ${y}$. Calculez $\varphi''(${x})$.`,
            `$${F(num, Fy)}$`, [`$${F(-num, Fy)}$`, `$${F(-2 * b, Fy)}$`, `$${F(num, 2 * Fy)}$`, `$${F(num + 2 * a * p, Fy)}$`, `$${p}$`],
            r`Dérivez deux fois l'identité $F(x, \varphi(x)) = 0$.`,
            r`La première dérivation donne $\varphi'(${x}) = ${p}$. Dérivez encore, sans oublier que $\varphi'$ dépend de $x$.`,
            r`En dérivant une fois : $${U.poly([[3, r`\varphi^2\varphi'`], [a, r`(\varphi + x\varphi')`], [2 * b, 'x'], [c, '']])} = 0$, d'où $\varphi'(${x}) = ${p}$. En dérivant encore : $${U.poly([[1, r`\big(${U.poly([[3, r`\varphi^2`], [a, 'x']])}\big)\varphi''`], [6, r`\varphi\varphi'^2`], [2 * a, r`\varphi'`], [2 * b, '']])} = 0$. En $x = ${x}$ : $${U.poly([[Fy, r`\varphi''(${x})`]])} = ${num}$, donc $\varphi''(${x}) = ${F(num, Fy)}$.`, E(num, Fy));
        },
        /** Maximum d'une forme linéaire sur un ellipsoïde */
        lagrange() {
          const n = t >= 4 ? 3 : 2;
          let l, p, k, S, den;
          do {
            l = Array.from({ length: n }, () => NZ(-6, 6)); p = Array.from({ length: n }, () => R(1, 4)); k = R(1, 24);
            den = p.reduce((x, y) => x * y, 1);
            S = k * l.reduce((s, x, i) => s + (x * x * den) / p[i], 0);
          } while (S % den !== 0 || !isSquare(S / den) || p.every((x) => x === 1));
          const v = Math.sqrt(S / den), X = ['x', 'y', 'z'], j = p.findIndex((x) => x !== 1);
          const f = U.poly(l.map((x, i) => [x, X[i]])), g = U.poly(p.map((x, i) => [x, `${X[i]}^2`]));
          return ask(id, t, 'Maximum d\'une forme linéaire sous contrainte', 'Résoudre un problème d\'extrema liés',
            r`Quel est le maximum de $f(${X.slice(0, n).join(', ')}) = ${f}$ lorsque $${g} = ${k}$ ?`,
            `$${v}$`, [`$${v * v}$`, `$${l.reduce((s, x) => s + Math.abs(x), 0)}$`, `$${v + 1}$`, `$${v - 1}$`],
            r`L'ensemble défini par la contrainte est compact. Écrivez que les gradients de $f$ et de la contrainte sont colinéaires.`,
            r`On peut aussi appliquer l'inégalité de Cauchy-Schwarz après avoir écrit $${U.poly([[l[j], X[j]]])} = \dfrac{${l[j]}}{\sqrt{${p[j]}}} \times \sqrt{${p[j]}}\,${X[j]}$ (de même pour les autres termes).`,
            r`La contrainte définit un ensemble compact, donc le maximum existe. Par les extrema liés, chaque coordonnée est proportionnelle au quotient du coefficient dans $f$ par le coefficient dans la contrainte. L'inégalité de Cauchy-Schwarz donne de même $f^2 \leq ${k}\left(${l.map((x, i) => (p[i] === 1 ? x * x : r`\frac{${x * x}}{${p[i]}}`)).join(' + ')}\right) = ${v * v}$, avec égalité atteinte. Le maximum est $${v}$.`, v);
        },
        /** Minimum d'une forme quadratique diagonale sous contrainte affine */
        minQuad() {
          const l = [NZ(-3, 3), NZ(-3, 3), NZ(-3, 3)], p = [R(1, 4), R(1, 4), R(1, 4)], d = NZ(-6, 6);
          const den = p[0] * p[1] * p[2];
          const s = l.reduce((x, y, i) => x + (y * y * den) / p[i], 0); // somme des l_i^2 / p_i = s / den
          const num = d * d * den;
          const mu = (i) => (l[i] % p[i] === 0 ? U.poly([[l[i] / p[i], r`\mu`]]) : r`${F(l[i], p[i])}\mu`);
          return ask(id, t, 'Minimum quadratique sous contrainte affine', 'Résoudre un problème d\'extrema liés',
            r`Quel est le minimum de $f(x, y, z) = ${U.poly([[p[0], 'x^2'], [p[1], 'y^2'], [p[2], 'z^2']])}$ sur le plan d'équation $${lin(l)} = ${d}$ ?`,
            `$${F(num, s)}$`, [`$${F(d * d, dot(l, l))}$`, `$${F(s, num)}$`, `$${F(2 * num, s)}$`, `$${F(num, 2 * s)}$`],
            r`$f(M) \to +\infty$ quand $M$ s'éloigne dans le plan : le minimum existe. Écrivez que le gradient de $f$ est normal au plan.`,
            r`En posant $(${2 * p[0]}x ; ${2 * p[1]}y ; ${2 * p[2]}z) = 2\mu\,${pt(l)}$, on exprime $x$, $y$ et $z$ en fonction de $\mu$ ; la contrainte donne $\mu$.`,
            r`$f$ est convexe et tend vers $+\infty$ à l'infini : le minimum existe. Au point cherché, $x = ${mu(0)}$, $y = ${mu(1)}$ et $z = ${mu(2)}$. La contrainte donne $\mu \times ${F(s, den)} = ${d}$, donc $\mu = ${F(d * den, s)}$. La valeur de $f$ est alors $\mu^2 \times ${F(s, den)} = ${U.paren(d)}\mu = ${F(num, s)}$.`, E(num, s));
        }
      };
      const byTier = {
        1: ['directionnelle', 'nature', 'planTangent', 'diffMatrice'],
        2: ['implicite1', 'diffMatrice', 'planTangent', 'nature'],
        3: ['implicite2', 'lagrange', 'minQuad', 'implicite1'],
        4: ['implicite2', 'lagrange', 'minQuad']
      };
      return fam[pick(byTier[t])]();
    }
  };

  // Cumulable : en chargement par chapitre, chaque morceau n'apporte que ses propres chapitres
  const api = { AGREG_DEDICATED: Object.assign({}, window.MathsGenerators.AGREG_DEDICATED, DEDICATED) };
  Object.assign(window.MathsGenerators, api);
})();
