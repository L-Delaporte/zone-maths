/**
 * Agrégation : générateurs dédiés d'équations différentielles, d'analyse complexe et d'analyse de Fourier
 * (agreg-16, agreg-18, agreg-19).
 * Chargé avant js/agregGenerators.js, qui les tire (window.MathsGenerators.AGREG_DEDICATED).
 * Recalculs indépendants : scripts/tests/agreg_verify_analyse.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
  const U = window.MathsGenUtils;
  const r = String.raw;
  const R = (a, b) => U.randInt(a, b);
  const NZ = (a, b) => U.randNonZero(a, b);
  const pick = (arr) => U.randChoice(arr);
  const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;
  /** Fraction pour la saisie : 6/4 -> « 3/2 », 4/2 -> « 2 » */
  const inp = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = U.gcd(n, d); return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`; };
  const F = (n, d) => U.frac(n, d);
  /** Multiple rationnel de pi : pi, 3pi, \frac{1}{2}\pi */
  const P = (n, d = 1, m = r`\pi`) => U.poly([[F(n, d), m]]);
  const fact = (n) => (n < 2 ? 1 : n * fact(n - 1));
  /** Somme de fractions [num, den] */
  const sum = (list) => { let n = 0, d = 1; list.forEach(([a, b]) => { n = n * b + a * d; d *= b; const g = U.gcd(n, d); n /= g; d /= g; }); return d < 0 ? [-n, -d] : [n, d]; };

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
    /** Équations différentielles */
    'agreg-16'(t, id) {
      const fam = {
        /** x' = a x^p, x(0) > 0 : T = 1 / ((p - 1) a x0^(p - 1)) */
        explosion() {
          const p = R(2, 4), a = R(1, 5), m = R(1, 4), inv = Math.random() < 0.6;
          const mp = Math.pow(m, p - 1);
          const n = inv ? mp : 1, d = (p - 1) * a * (inv ? 1 : mp);
          const x0 = inv ? F(1, m) : String(m);
          const ax = a === 1 ? '' : a;
          const c0 = inv ? String(mp) : F(1, mp);
          return ask(id, t, 'Temps d\'explosion', 'Reconnaître une explosion en temps fini',
            r`La solution maximale de $x' = ${ax}x^${p}$, $x(0) = ${x0}$ est définie sur un intervalle $]-\infty ; T[$. Que vaut $T$ ?`,
            `$${F(n, d)}$`, [`$${F(n, a)}$`, `$${F(d, n)}$`, `$${F(n * (p - 1), a)}$`, `$${F(n, d * p)}$`],
            r`La solution ne s'annule jamais, par unicité : on peut séparer les variables.`,
            p === 2 ? r`Calculez la dérivée de $\dfrac{1}{x}$.` : r`Calculez la dérivée de $\dfrac{1}{x^{${p - 1}}}$.`,
            r`Par unicité, $x > 0$ sur son intervalle de définition. La dérivée de $x^{-${p - 1}}$ est $-${p - 1 === 1 ? '' : p - 1}x'x^{-${p}} = -${(p - 1) * a}$, donc $x(t)^{-${p - 1}} = ${c0} - ${(p - 1) * a === 1 ? '' : (p - 1) * a}t$. Cette quantité doit rester strictement positive : $T = ${F(n, d)}$, et $x(t) \to +\infty$ en $T$.`, inp(n, d));
        },
        /** y'' + (k/t) y' + b(t) y = 0 : W = W(1) t^(-k) */
        wronskien() {
          const k = NZ(-4, 3), w = NZ(-5, 5), s = R(2, 3);
          const tk = k === -1 ? 't' : `t^{${-k}}`;
          const b = pick(['t^2', '(1 + t^2)', r`(2 + \cos t)`, r`(1 + \sin t)`]);
          const n = k < 0 ? w * Math.pow(s, -k) : w, d = k < 0 ? 1 : Math.pow(s, k);
          return ask(id, t, 'Wronskien d\'une équation singulière en 0', 'Utiliser le wronskien',
            r`Soit $y_1$ et $y_2$ deux solutions sur $]0 ; +\infty[$ de $y'' ${k < 0 ? '-' : '+'} \dfrac{${Math.abs(k)}}{t}y' + ${b}y = 0$, et $W = y_1y_2' - y_1'y_2$. On suppose $W(1) = ${w}$. Calculez $W(${s})$.`,
            `$${F(n, d)}$`, [[`$${F(w * d, Math.abs(k < 0 ? Math.pow(s, -k) : 1))}$`, r`C'est le résultat obtenu avec un signe contraire dans l'équation vérifiée par $W$. Remplacez $y_1''$ et $y_2''$ dans $W' = y_1y_2'' - y_1''y_2$.`],
              [`$${w}$`, r`Le wronskien n'est constant que si l'équation n'a pas de terme en $y'$. Ce terme est-il absent ici ?`],
              [`$${F(-n, d)}$`, r`Le wronskien de deux solutions indépendantes ne s'annule pas : il garde sur $]0 ; +\infty[$ le signe de $W(1)$.`],
              [`$${w * k * s}$`, r`$W$ vérifie une équation $W' = a(t)W$ : on la résout avec l'exponentielle d'une primitive de $a$, et non en multipliant par le coefficient.`]],
            r`Le coefficient de $y$ ne joue aucun rôle : dérivez $W$ et utilisez l'équation.`,
            r`$W$ vérifie une équation linéaire du premier ordre : $W' = ${k < 0 ? '' : '-'}\dfrac{${Math.abs(k)}}{t}W$.`,
            r`$W' = y_1y_2'' - y_1''y_2 = ${k < 0 ? '' : '-'}\frac{${Math.abs(k)}}{t}W$, donc $W(t) = W(1)\,${tk} = ${U.coefStr(w, tk)}$. D'où $W(${s}) = ${F(n, d)}$.`, inp(n, d));
        },
        /** Nature de l'origine pour X' = AX dans le plan */
        nature() {
          const names = ['Un col', 'Un nœud stable', 'Un nœud instable', 'Un foyer stable', 'Un foyer instable', 'Un centre'];
          const type = (a, b, c, d) => {
            const tr = a + d, de = a * d - b * c, D = tr * tr - 4 * de;
            if (de < 0) return 0;
            if (D > 0) return tr < 0 ? 1 : 2;
            if (D < 0) return tr < 0 ? 3 : tr > 0 ? 4 : 5;
            return -1;
          };
          const goal = R(0, 5);
          let a, b, c, d;
          do { a = R(-4, 4); b = NZ(-5, 5); c = NZ(-5, 5); d = goal === 5 ? -a : R(-4, 4); } while (a * d - b * c === 0 || type(a, b, c, d) !== goal);
          const tr = a + d, de = a * d - b * c, D = tr * tr - 4 * de;
          const why = de < 0 ? r`Le déterminant est le produit des valeurs propres : elles sont réelles et de signes opposés.`
            : D > 0 ? r`Le discriminant $\tau^2 - 4\delta = ${D}$ est strictement positif : les valeurs propres sont réelles, distinctes et de même signe, celui de la trace.`
              : tr === 0 ? r`Les valeurs propres sont imaginaires pures : les solutions sont périodiques.`
                : r`Le discriminant $\tau^2 - 4\delta = ${D}$ est strictement négatif : les valeurs propres sont conjuguées, de partie réelle $${F(tr, 2)}$.`;
          /** Ce que demande la nature choisie à tort (rang i dans names) et ce qu'il faut vérifier */
          const dit = (i) => {
            if (i === 0) return r`Un col demande des valeurs propres réelles de signes opposés, donc $\det A < 0$. Calculez ce déterminant.`;
            if (i === 5) return r`Un centre demande des valeurs propres imaginaires pures, donc une trace nulle et un déterminant strictement positif.`;
            const noeud = i < 3;
            if (goal === 0) return noeud ? r`Un nœud demande deux valeurs propres de même signe : que dit ici le signe de $\det A$ ?` : r`Un foyer demande des valeurs propres non réelles, donc $\det A > 0$. Calculez ce déterminant.`;
            if (noeud !== (goal < 3)) return noeud ? r`Un nœud demande des valeurs propres réelles : quel est le signe de $(\operatorname{tr}A)^2 - 4\det A$ ?` : r`Un foyer demande des valeurs propres non réelles : quel est le signe de $(\operatorname{tr}A)^2 - 4\det A$ ?`;
            if (goal === 5) return r`Les valeurs propres sont bien non réelles, mais un foyer demande une partie réelle non nulle. Calculez la trace.`;
            return noeud ? r`Les valeurs propres sont bien réelles et de même signe, mais lequel ? La trace est leur somme.` : r`Les valeurs propres sont bien non réelles, mais la stabilité dépend du signe de leur partie réelle, qui est la moitié de la trace.`;
          };
          return ask(id, t, 'Nature de l\'origine', 'Lire un portrait de phase',
            r`On considère le système $X' = AX$ avec $A = ${mat([[a, b], [c, d]])}$. Quelle est la nature de l'origine ?`,
            names[goal], names.map((x, i) => [x, dit(i)]).filter((_, i) => i !== goal),
            r`La trace et le déterminant de $A$ suffisent : inutile de calculer les solutions.`,
            r`Regardez d'abord le signe de $\det A$, puis celui de $(\operatorname{tr}A)^2 - 4\det A$.`,
            r`$\tau = \operatorname{tr}A = ${tr}$ et $\delta = \det A = ${de}$. ${why} L'origine est ${names[goal].replace('Un', 'un')}.`, null);
        },
        /** A = lambda I + N, N^2 = 0 : e^{-lambda T} x(T) = x0 + T (N X0)_1 */
        double() {
          const l = NZ(-3, 3), a = NZ(-2, 2), b = NZ(-2, 2), T = R(2, 5);
          const N = [[a * b, -a * a], [b * b, -a * b]];
          let x0, y0;
          do { x0 = R(-4, 4); y0 = R(-4, 4); } while (N[0][0] * x0 + N[0][1] * y0 === 0);
          const nx = N[0][0] * x0 + N[0][1] * y0, v = x0 + T * nx;
          const ex = (s) => (s === 1 ? 'e' : `e^{${s}}`);
          const lI = `${l < 0 ? '+' : '-'} ${Math.abs(l) === 1 ? '' : Math.abs(l)}I_2`;
          return ask(id, t, 'Système à valeur propre double', 'Résoudre un système différentiel linéaire',
            r`Soit $A = ${mat([[l + N[0][0], N[0][1]], [N[1][0], l + N[1][1]]])}$ et $X = (x, y)$ la solution de $X' = AX$ telle que $X(0) = (${x0}, ${y0})$. Calculez $${ex(-l * T)}\,x(${T})$.`,
            `$${v}$`, [[`$${x0}$`, r`C'est $x(0)$. Ce serait le résultat si $A$ était égale à $\lambda I_2$ : que devient le terme en $N = A - \lambda I_2$ ?`],
              [`$${nx}$`, r`C'est la première composante de $NX(0)$, avec $N = A - \lambda I_2$. Reprenez l'expression complète de $e^{tN}X(0)$.`],
              [`$${x0 + nx}$`, r`Dans $e^{tN} = I_2 + tN$, n'oubliez pas le facteur $t$ : on se place ici à l'instant $${T}$.`],
              [`$${x0 - T * nx}$`, r`Reprenez les signes de $N = A - \lambda I_2$, puis ceux du produit $NX(0)$.`]],
            r`Le polynôme caractéristique de $A$ a une racine double $\lambda$ : que vaut $(A - \lambda I_2)^2$ ?`,
            r`$e^{tA} = e^{${l === 1 ? '' : l === -1 ? '-' : l}t}(I_2 + tN)$ avec $N = A ${lI}$.`,
            r`$\operatorname{tr}A = ${2 * l}$ et $\det A = ${l * l}$ : $\chi_A = (X ${U.formatSign(-l)})^2$. Donc $N = A ${lI} = ${mat(N)}$ vérifie $N^2 = 0$, et $X(t) = e^{${l === 1 ? '' : l === -1 ? '-' : l}t}(X(0) + tNX(0))$. La première composante de $NX(0)$ est $${nx}$, d'où $${ex(-l * T)}\,x(${T}) = ${x0} + ${T} \times ${U.paren(nx)} = ${v}$.`, v);
        },
        /** Dimension de l'espace des solutions bornées sur R+ */
        bornees() {
          const blocks = [];
          const nb = R(3, 4);
          for (let i = 0; i < nb; i++) {
            const kind = pick(['z', 'r', 'n', 'p', 'z', 'n']);
            if (kind === 'r') blocks.push({ tex: r`$R_{${R(1, 5)}}$`, size: 2, dim: 2, why: 'rotations, toutes bornées' });
            else {
              const k = R(1, 3), l = kind === 'z' ? 0 : kind === 'n' ? -R(1, 4) : R(1, 4);
              blocks.push({ tex: `$J_{${k}}(${l})$`, size: k, dim: l < 0 ? k : l === 0 ? 1 : 0 });
            }
          }
          const v = blocks.reduce((s, b) => s + b.dim, 0), n = blocks.reduce((s, b) => s + b.size, 0);
          return ask(id, t, 'Solutions bornées en temps positif', 'Relier réduction et comportement asymptotique',
            r`On note $J_k(\lambda)$ le bloc de Jordan de taille $k$ associé à $\lambda$ et $R_\omega = \begin{pmatrix} 0 & -\omega \\ \omega & 0 \end{pmatrix}$. Une matrice réelle $A$ est diagonale par blocs, de blocs ${blocks.map((b) => b.tex).join(', ')}. Quelle est la dimension de l'espace des solutions réelles de $X' = AX$ bornées sur $[0 ; +\infty[$ ?`,
            `$${v}$`, [`$${n}$`, `$${Math.max(0, v - 1)}$`, `$${v + 1}$`, `$${n - v}$`],
            r`Le système se découpe selon les blocs : traitez-les un par un.`,
            r`Pour $J_k(\lambda)$, les solutions font intervenir $e^{\lambda t}, te^{\lambda t}, \dots, t^{k-1}e^{\lambda t}$ : lesquelles restent bornées en $+\infty$ ?`,
            r`Contribution de $J_k(\lambda)$ : $k$ si $\lambda < 0$ (l'exponentielle l'emporte), $1$ si $\lambda = 0$ (seul un vecteur propre donne une solution bornée), $0$ si $\lambda > 0$. Contribution de $R_\omega$ : $2$. Dans l'ordre des blocs, on obtient $${blocks.map((b) => b.dim).join(' + ')} = ${v}$.`, v);
        },
        /** y'' + lambda y = 0 sur [0, L pi] */
        limites() {
          const L = R(1, 4), M = R(8, 90), mixed = Math.random() < 0.5;
          let v = 0;
          if (mixed) while ((2 * v + 1) * (2 * v + 1) <= 4 * L * L * M) v++;
          else while ((v + 1) * (v + 1) <= L * L * M) v++;
          const Lp = L === 1 ? r`\pi` : `${L}` + r`\pi`;
          const om = mixed ? (L === 1 ? r`k + \frac{1}{2}` : r`\frac{2k + 1}{${2 * L}}`) : (L === 1 ? 'k' : r`\frac{k}{${L}}`);
          return ask(id, t, 'Valeurs propres d\'un problème aux limites', 'Étudier un problème aux limites',
            r`Pour combien de réels $\lambda \in ]0 ; ${M}]$ le problème $y'' + \lambda y = 0$, $y(0) = 0$, $${mixed ? `y'(${Lp})` : `y(${Lp})`} = 0$ a-t-il une solution non nulle sur $[0 ; ${Lp}]$ ?`,
            `$${v}$`, [`$${v + 1}$`, `$${Math.max(0, v - 1)}$`, `$${2 * v + 1}$`, `$${Math.floor(Math.sqrt(M)) + 7}$`],
            r`Posez $\lambda = \omega^2$ avec $\omega > 0$ et écrivez toutes les solutions nulles en $0$.`,
            mixed ? r`Il reste à résoudre $\cos(\omega \times ${Lp}) = 0$.` : r`Il reste à résoudre $\sin(\omega \times ${Lp}) = 0$.`,
            r`Avec $\lambda = \omega^2$, $\omega > 0$, la condition en $0$ donne $y = C\sin(\omega t)$. La seconde condition équivaut à $\omega = ${om}$, avec $k ${mixed ? r`\geq 0` : r`\geq 1`}$ entier. Il reste à imposer $\omega^2 \leq ${M}$ : on trouve $${v}$ valeurs de $k$${v > 0 ? `, de $${mixed ? 0 : 1}$ à $${mixed ? v - 1 : v}$` : ''}.`, v);
        },
        /** Sturm : q > m^2 sur [0, T pi] */
        zeros() {
          const m = R(2, 7), T = R(2, 12), v = m * T;
          return ask(id, t, 'Nombre minimal de zéros', 'Étudier les zéros des solutions',
            r`Soit $q$ une fonction continue sur $[0 ; ${T}\pi]$ telle que $q(t) > ${m * m}$ pour tout $t$, et $y$ une solution non nulle de $y'' + q(t)y = 0$. Quel est le plus grand entier $N$ tel que l'on puisse affirmer que $y$ s'annule au moins $N$ fois sur $]0 ; ${T}\pi[$ ?`,
            `$${v}$`, [`$${v - 1}$`, `$${v + 1}$`, `$${T}$`, `$${m * m * T}$`],
            r`Comparez avec une équation à coefficient constant dont vous connaissez les zéros des solutions.`,
            r`$\sin(${m}t)$ vérifie $z'' + ${m * m}z = 0$ : en combien d'intervalles ses zéros découpent-ils $[0 ; ${T}\pi]$ ?`,
            r`$z(t) = \sin(${m}t)$ est solution de $z'' + ${m * m}z = 0$ et s'annule en $\frac{k\pi}{${m}}$. Ces points découpent $[0 ; ${T}\pi]$ en $${T} \times ${m} = ${v}$ intervalles. Comme $q > ${m * m}$, le théorème de comparaison de Sturm donne un zéro de $y$ à l'intérieur de chacun. On ne peut pas affirmer mieux : prendre $q$ constante, à peine supérieure à $${m * m}$, et une phase convenable. Donc $N = ${v}$.`, v);
        },
        /** y'' - (a + b) y' + ab y = 0, valeur en ln s */
        ordre2() {
          const s = R(2, 3);
          const [a, b] = U.pickDistinct(s === 2 ? [-2, -1, 1, 2, 3] : [-1, 1, 2], 2);
          let al, be;
          do { al = NZ(-4, 4); be = NZ(-4, 4); } while (al + be === 0);
          const [n, d] = sum([a, b].map((e, i) => { const c = i ? be : al; return e < 0 ? [c, Math.pow(s, -e)] : [c * Math.pow(s, e), 1]; }));
          const y1 = al * a + be * b;
          const ex = (e) => `e^{${e === 1 ? '' : e === -1 ? '-' : e}t}`;
          /** c s^e + c2 s^e2 */
          const enS = (c, e, c2, e2) => `$${F(...sum([[c, e], [c2, e2]].map(([k, m]) => (m < 0 ? [k, Math.pow(s, -m)] : [k * Math.pow(s, m), 1]))))}$`;
          return ask(id, t, 'Équation d\'ordre deux et conditions initiales', 'Résoudre une équation linéaire',
            r`Soit $y$ la solution de $${U.poly([[1, "y''"], [-(a + b), "y'"], [a * b, 'y']])} = 0$ telle que $y(0) = ${al + be}$ et $y'(0) = ${y1}$. Calculez $y(\ln ${s})$.`,
            `$${F(n, d)}$`, [[enS(al, b, be, a), r`Vous avez échangé les deux constantes : à quelle racine caractéristique chacune est-elle associée ? Contrôlez avec $y'(0) = ${y1}$.`],
              [enS(al * a, a, be * b, b), r`C'est la valeur de $y'(\ln ${s})$ : l'énoncé demande celle de $y$.`],
              [enS(al, -a, be, -b), r`Vérifiez les signes des racines caractéristiques : leur somme est l'opposé du coefficient de $y'$.`],
              [`$${al + be}$`, r`C'est $y(0)$, la valeur à l'instant $0$ et non en $\ln ${s}$.`]],
            r`Cherchez les racines du polynôme caractéristique : elles sont entières.`,
            r`$y(t) = \alpha\,${ex(a)} + \beta\,${ex(b)}$, avec $\alpha + \beta = ${al + be}$ et $${U.poly([[a, r`\alpha`], [b, r`\beta`]])} = ${y1}$.`,
            r`Les racines caractéristiques sont $${a}$ et $${b}$. Les conditions initiales donnent $y(t) = ${U.poly([[al, ex(a)], [be, ex(b)]])}$. Comme $e^{\ln ${s}} = ${s}$, $y(\ln ${s}) = ${al} \times ${a === 1 ? s : `${s}^{${a}}`} ${be < 0 ? '-' : '+'} ${Math.abs(be)} \times ${b === 1 ? s : `${s}^{${b}}`} = ${F(n, d)}$.`, inp(n, d));
        }
      };
      const byTier = {
        1: ['explosion', 'wronskien', 'ordre2'],
        2: ['double', 'ordre2', 'nature', 'wronskien'],
        3: ['bornees', 'zeros', 'nature', 'double'],
        4: ['bornees', 'limites', 'zeros']
      };
      return fam[pick(byTier[t])]();
    },

    /** Fonctions holomorphes et méromorphes */
    'agreg-18'(t, id) {
      const fam = {
        /** Résidu en 0 de (p0 + p1 z) e^{bz} / z^n */
        residuMultiple() {
          const n = t === 1 ? R(2, 3) : R(3, 5), b = NZ(-3, 3), p0 = NZ(-4, 4), p1 = t === 1 && Math.random() < 0.4 ? 0 : NZ(-4, 4);
          const [u, d] = sum([[p0 * Math.pow(b, n - 1), fact(n - 1)], [p1 * Math.pow(b, n - 2), fact(n - 2)]]);
          const ebz = `e^{${b === 1 ? '' : b === -1 ? '-' : b}z}`;
          const num = p1 === 0 ? U.coefStr(p0, ebz) : `(${U.poly([[p1, 'z'], [p0, '']])})${ebz}`;
          const c = (k) => F(Math.pow(b, k), fact(k));
          const zp = (k) => (k === 0 ? 'z^0' : k === 1 ? 'z' : `z^{${k}}`);
          return ask(id, t, 'Résidu en un pôle multiple à l\'origine', 'Calculer un résidu',
            r`Calculez le résidu en $0$ de $f(z) = \dfrac{${num}}{z^${n}}$.`,
            `$${F(u, d)}$`, [[`$${F(p0 * Math.pow(b, n), fact(n))}$`, r`Vous avez utilisé la puissance $z^${n}$ du numérateur. Après division par $z^${n}$, laquelle donne un terme en $\frac1z$ ?`],
              [`$${F(p0 * Math.pow(b, n - 1), fact(n - 1))}$`, r`Le terme $${U.coefStr(p1, 'z')}$ du premier facteur contribue lui aussi : par quelle puissance de l'exponentielle faut-il le multiplier ?`],
              [`$${p0 * Math.pow(b, n - 1) + p1 * Math.pow(b, n - 2)}$`, r`Vous avez oublié les factorielles dans le développement de $${ebz}$.`],
              [`$${F(-u, d)}$`, b < 0 ? r`Reprenez les signes : ceux des puissances de $${b}$ dans le développement de $${ebz}$, et ceux du premier facteur.` : r`Reprenez les signes du premier facteur du numérateur. Les coefficients du développement de $${ebz}$ sont tous positifs.`],
              [`$${p0}$`, r`C'est la valeur du numérateur en $0$ : ce serait le résidu si le pôle était simple. Quel est l'ordre du pôle ici ?`]],
            r`Le résidu est un coefficient du numérateur développé en série entière : lequel ?`,
            r`Il faut le coefficient de $${zp(n - 1)}$ dans le numérateur, donc les coefficients de $${zp(n - 1)}$ et de $${zp(n - 2)}$ dans $${ebz}$.`,
            r`Dans $${ebz}$, le coefficient de $${zp(n - 1)}$ est $${c(n - 1)}$ et celui de $${zp(n - 2)}$ est $${c(n - 2)}$. Le coefficient de $${zp(n - 1)}$ dans le numérateur, qui est le résidu cherché, vaut ${p1 === 0 ? r`$${p0} \times ${U.paren(c(n - 1))} = ${F(u, d)}$` : r`$${p0} \times ${U.paren(c(n - 1))} ${p1 < 0 ? '-' : '+'} ${Math.abs(p1)} \times ${U.paren(c(n - 2))} = ${F(u, d)}$`}.`, inp(u, d));
        },
        /** (1/2i pi) intégrale sur |z| = R d'une fraction à pôles entiers */
        cercle() {
          let poles, al, be, Rn, inside;
          do {
            poles = U.pickDistinct([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5], 3).sort((x, y) => x - y);
            al = R(-3, 3); be = NZ(-5, 5); Rn = pick([3, 5, 7, 9]);
            inside = poles.filter((p) => Math.abs(p) * 2 < Rn);
          } while (!inside.length || inside.length === 3 || poles.some((p) => al * p + be === 0));
          const res = (p) => { const o = poles.filter((q) => q !== p); return [al * p + be, (p - o[0]) * (p - o[1])]; };
          const [n, d] = sum(inside.map(res));
          const all = sum(poles.filter((p) => !inside.includes(p)).map(res));
          const den = poles.map((p) => `(z ${U.formatSign(-p)})`).join('');
          return ask(id, t, 'Intégrale sur un cercle centré en 0', 'Appliquer le théorème des résidus',
            r`Calculez $\displaystyle\frac{1}{2i\pi}\int_{|z| = \frac{${Rn}}{2}}\frac{${U.poly([[al, 'z'], [be, '']])}}{${den}}\,dz$, le cercle étant parcouru une fois dans le sens direct.`,
            `$${F(n, d)}$`, [[`$${F(all[0], all[1])}$`, r`C'est la somme des résidus aux pôles extérieurs au cercle. Comparez le module de chaque pôle au rayon $\frac{${Rn}}{2}$.`],
              [`$${F(...sum(inside.map((p) => [1, res(p)[1]])))}$`, r`Le résidu en un pôle simple contient aussi la valeur du numérateur en ce pôle : l'avez-vous calculée ?`],
              ['$0$', r`C'est la somme des résidus en tous les pôles. Sont-ils tous à l'intérieur du cercle ?`]],
            r`Tous les pôles sont simples, mais tous ne comptent pas : comparez leur module au rayon $\frac{${Rn}}{2}$.`,
            r`${inside.length === 1 ? 'Un seul pôle est' : 'Deux pôles sont'} à l'intérieur du cercle. En un pôle simple $a$, le résidu est $\lim_{z \to a}(z - a)f(z)$.`,
            r`${inside.length === 1 ? r`Seul le pôle $${inside[0]}$ est` : r`Les pôles $${inside.join('$ et $')}$ sont`} à l'intérieur du cercle. ${inside.map((p) => { const [a, b] = res(p); return r`Le résidu en $${p}$ est $\frac{${a}}{${poles.filter((q) => q !== p).map((q) => U.paren(p - q)).join(r` \times `)}} = ${F(a, b)}$.`; }).join(' ')} ${inside.length === 1 ? r`L'intégrale normalisée vaut donc $${F(n, d)}$.` : r`Leur somme vaut $${F(n, d)}$.`}`, inp(n, d));
        },
        /** Intégrales sur R de 1/((x²+a²)(x²+b²)), x²/(…), 1/(x²+a²)² */
        droite() {
          const kind = R(0, 2);
          let a = R(1, 7), b = R(1, 7);
          while (kind < 2 && a === b) b = R(1, 7);
          if (kind < 2 && a > b) [a, b] = [b, a];
          const fa = `(x^2 + ${a * a})`, fb = `(x^2 + ${b * b})`;
          let n, d, f, sol;
          if (kind === 0) {
            n = 1; d = a * b * (a + b); f = r`\frac{dx}{${fa}${fb}}`;
            sol = r`Pôles du demi-plan supérieur : $${a === 1 ? '' : a}i$ et $${b}i$, simples. Les résidus sont $\frac{1}{${2 * a}i \times ${b * b - a * a}}$ et $\frac{1}{${2 * b}i \times (${a * a - b * b})}$. L'intégrale vaut $2i\pi$ fois leur somme : $\frac{\pi}{${b * b - a * a}}\left(${F(1, a)} - ${F(1, b)}\right) = ${P(n, d)}$.`;
          } else if (kind === 1) {
            n = 1; d = a + b; f = r`\frac{x^2\,dx}{${fa}${fb}}`;
            sol = r`Pôles du demi-plan supérieur : $${a === 1 ? '' : a}i$ et $${b}i$, simples. Les résidus sont $\frac{-${a * a}}{${2 * a}i \times ${b * b - a * a}}$ et $\frac{-${b * b}}{${2 * b}i \times (${a * a - b * b})}$. L'intégrale vaut $2i\pi$ fois leur somme : $\frac{\pi(${b} - ${a})}{${b * b - a * a}} = ${P(n, d)}$.`;
          } else {
            n = 1; d = 2 * a * a * a; f = r`\frac{dx}{${fa}^2}`;
            sol = r`Seul pôle du demi-plan supérieur : $${a === 1 ? '' : a}i$, double. Le résidu est la dérivée de $(z + ${a === 1 ? '' : a}i)^{-2}$ en ce point : $\frac{-2}{(${2 * a}i)^3} = \frac{1}{${4 * a * a * a}i}$. L'intégrale vaut $2i\pi \times \frac{1}{${4 * a * a * a}i} = ${P(n, d)}$.`;
          }
          return ask(id, t, 'Intégrale rationnelle sur la droite réelle', 'Appliquer le théorème des résidus',
            r`On écrit $\displaystyle\int_{-\infty}^{+\infty}${f} = k\pi$. Donnez $k$.`,
            `$${F(n, d)}$`, [`$${F(2, d)}$`, `$${F(1, a * a * b * b + 1)}$`, `$${F(1, d + 1)}$`, `$${F(1, 2 * d)}$`],
            r`Fermez le contour par un grand demi-cercle dans le demi-plan supérieur : quels pôles contient-il ?`,
            kind === 2 ? r`Le pôle $${a === 1 ? '' : a}i$ est double : le résidu s'obtient par une dérivée.` : r`Les pôles $${a === 1 ? '' : a}i$ et $${b}i$ sont simples ; le demi-cercle ne contribue pas à la limite.`,
            r`Sur un demi-cercle de rayon $\rho$, l'intégrande est $O(\rho^{-2})$ : sa contribution tend vers $0$. ${sol}`, inp(n, d));
        },
        /** Intégrale de 0 à 2 pi de c/(A + B cos) */
        trigo() {
          const [A, B, H] = pick([[5, 3, 4], [5, 4, 3], [13, 5, 12], [13, 12, 5], [17, 8, 15], [17, 15, 8], [25, 7, 24], [25, 24, 7], [10, 6, 8], [10, 8, 6]]);
          const s = pick([1, -1]), fn = pick([r`\cos`, r`\sin`]), c = R(1, 4);
          const n = 2 * c, d = H;
          return ask(id, t, 'Intégrale trigonométrique par les résidus', 'Appliquer le théorème des résidus',
            r`On écrit $\displaystyle\int_0^{2\pi}\frac{${c === 1 ? '' : c + r`\,`}d\theta}{${A} ${s > 0 ? '+' : '-'} ${B}${fn}\theta} = k\pi$. Donnez $k$.`,
            `$${F(n, d)}$`, [[`$${F(n, A)}$`, r`Vous avez remplacé le dénominateur par sa valeur moyenne $${A}$ : la moyenne de l'inverse n'est pas l'inverse de la moyenne.`],
              [`$${F(c, d)}$`, r`Reprenez les facteurs $2$ : celui de $2i\pi$, et celui qui vient de l'écriture du cosinus ou du sinus avec $z$ et $\frac1z$.`],
              [`$${F(n, A + B)}$`, r`Vous avez remplacé le dénominateur par son maximum $${A + B}$ : cela donne seulement une minoration de l'intégrale.`],
              [`$${F(2 * n, d)}$`, r`Reprenez le résidu : la dérivée d'un trinôme $\alpha z^2 + \beta z + \gamma$ en une racine vaut $\pm\sqrt{\Delta}$. Que vaut ici le discriminant ?`]],
            r`Posez $z = e^{i\theta}$ et ramenez-vous au cercle unité.`,
            r`Le dénominateur devient un trinôme du second degré en $z$, dont une seule racine est de module inférieur à $1$. Son discriminant fait apparaître $\sqrt{${A}^2 - ${B}^2} = ${H}$.`,
            (s > 0 && fn === r`\cos` ? '' : r`Par translation de $\theta$, on se ramène à $${A} + ${B}\cos\theta$. `) + r`Avec $z = e^{i\theta}$, l'intégrale est $\displaystyle\int_{|z| = 1}\frac{${2 * c}\,dz}{i(${B}z^2 + ${2 * A}z + ${B})}$. Les racines du trinôme sont $\frac{-${A} \pm ${H}}{${B}}$, de produit $1$ : seule $\frac{-${A} + ${H}}{${B}}$ est dans le disque unité, et le résidu y vaut $\frac{${2 * c}}{i \times 2 \times ${H}}$. L'intégrale vaut $2i\pi \times \frac{${c}}{${H}i} = ${P(n, d)}$.`, inp(n, d));
        },
        /** Rouché : un terme domine sur |z| = rho */
        rouche() {
          let ex, co, rho, vals, k, tot;
          do {
            rho = R(1, 2);
            const n = R(5, 9), m = R(2, n - 2), l = R(1, Math.max(1, m - 1));
            ex = l < m ? [n, m, l, 0] : [n, m, 0];
            co = ex.map((_, i) => (i === 0 ? pick([1, 1, 2]) : NZ(-4, 4)));
            co[1] = NZ(-1, 1) * R(4, 12) * (rho === 2 ? pick([1, 2, 3]) : 1);
            vals = ex.map((e, i) => Math.abs(co[i]) * Math.pow(rho, e));
            tot = vals.reduce((x, y) => x + y, 0);
            k = vals.findIndex((v) => 2 * v > tot);
          } while (k < 0 || k > 1);
          const Pz = U.poly(ex.map((e, i) => [co[i], e === 0 ? '' : e === 1 ? 'z' : `z^${e}`]));
          const dom = U.coefStr(co[k], ex[k] === 1 ? 'z' : `z^${ex[k]}`);
          return ask(id, t, 'Zéros d\'un polynôme dans un disque', 'Appliquer le théorème de Rouché',
            r`Combien le polynôme $P(z) = ${Pz}$ a-t-il de zéros, comptés avec multiplicité, dans le disque $\{|z| < ${rho}\}$ ?`,
            `$${ex[k]}$`, [`$${ex[0]}$`, `$${ex[1]}$`, `$${ex[k] + 1}$`, `$${Math.max(0, ex[0] - ex[k])}$`, '$0$'],
            r`Comparez les modules des différents termes de $P$ sur le cercle $|z| = ${rho}$.`,
            r`Sur ce cercle, l'un des termes a un module strictement supérieur à la somme des modules des autres.`,
            r`Pour $|z| = ${rho}$, le terme $${dom}$ a pour module $${vals[k]}$, et la somme des modules des autres termes vaut $${tot - vals[k]} < ${vals[k]}$. Par le théorème de Rouché, $P$ a autant de zéros que $${dom}$ dans le disque : $${ex[k]}$.`, ex[k]);
        },
        /** Rayon de convergence de la série de Taylor en z0 */
        rayon() {
          const [u, q, H] = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17]]);
          const z0 = R(-4, 4), p = z0 + pick([u, -u]);
          const quad = U.poly([[1, 'z^2'], [-2 * p, 'z'], [p * p + q * q, '']]);
          let s = null;
          if (t >= 2) do { s = z0 + NZ(-H - 5, H + 5); } while (s === 0);
          const v = s === null ? H : Math.min(H, Math.abs(s - z0));
          const f = s === null ? r`\dfrac{e^z}{${quad}}` : r`\dfrac{e^z}{(z ${U.formatSign(-s)})(${quad})}`;
          return ask(id, t, 'Rayon de convergence par les singularités', 'Exploiter l\'analyticité',
            r`Quel est le rayon de convergence de la série de Taylor en $${z0}$ de la fonction $f(z) = ${f}$ ?`,
            `$${v}$`, [[`$${H}$`, r`C'est la distance de $${z0}$ aux deux pôles non réels. L'autre pôle est-il plus proche ?`],
              s === null ? '' : [`$${Math.abs(s - z0)}$`, r`C'est la distance de $${z0}$ au pôle réel. Les pôles non réels sont-ils plus proches ?`],
              [`$${u}$`, r`C'est l'écart entre $${z0}$ et la partie réelle des pôles non réels. La distance se mesure dans le plan complexe.`],
              [`$${q}$`, r`C'est la partie imaginaire d'un pôle, en valeur absolue. La distance se mesure à partir de $${z0}$.`],
              [`$${u + q}$`, r`Vous avez ajouté les écarts horizontal et vertical : dans le plan complexe, la distance est le module de la différence.`]],
            r`Où $f$ cesse-t-elle d'être holomorphe ?`,
            r`Le trinôme a pour racines $${p} \pm ${q}i$. Calculez la distance de $${z0}$ à chaque pôle.`,
            r`Les pôles de $f$ sont $${p} \pm ${q}i$${s === null ? '' : r` et $${s}$`} : $e^z$ ne s'annule pas, donc aucune simplification n'est possible. ${r`La distance de $${z0}$ aux pôles $${p} \pm ${q}i$ est $\sqrt{${u}^2 + ${q}^2} = ${H}$`}${s === null ? '' : r`, et sa distance à $${s}$ est $${Math.abs(s - z0)}$`}. La série converge sur le plus grand disque ouvert où $f$ est holomorphe, et pas au-delà, car $|f|$ tend vers l'infini en un pôle : le rayon est $${v}$.`, v);
        },
        /** Ordre en 0 d'un quotient de fonctions usuelles */
        ordre() {
          const B = [[r`\sin z`, 1], [r`(1 - \cos z)`, 2], [r`(\sin z - z)`, 3], [r`(e^z - 1)`, 1], [r`(e^z - 1 - z)`, 2]];
          const D = [['z', 1], [r`(e^z - 1)`, 1], [r`\sin z`, 1]];
          let n1, n2, dd, p1, p2, pd, v;
          do {
            [n1, n2] = U.pickDistinct(B, 2); dd = pick(D);
            p1 = R(1, 3); p2 = R(1, 2); pd = R(1, 9);
            if (t === 1) p2 = 0;
            v = n1[1] * p1 + n2[1] * p2 - pd * dd[1];
          } while (v === 0 || dd[0] === n1[0] || (p2 && dd[0] === n2[0]));
          const pw = ([s], e) => (e === 0 ? '' : e === 1 ? s : /^\\sin z$/.test(s) ? r`\sin^${e}z` : `${s}^${e}`);
          const num = pw(n1, p1) + (p2 ? r`\,` + pw(n2, p2) : '');
          const N = n1[1] * p1 + n2[1] * p2;
          return ask(id, t, 'Ordre d\'annulation ou d\'explosion en 0', 'Classer une singularité isolée',
            r`Soit $f(z) = \dfrac{${num}}{${pw(dd, pd)}}$. Quel est l'entier relatif $m$ tel que $z^{-m}f(z)$ ait une limite finie et non nulle quand $z \to 0$ ?`,
            `$${v}$`, [[`$${-v}$`, r`Vérifiez le sens : $z^{-m}f(z)$ a une limite finie non nulle quand $f(z)$ se comporte comme $z^m$, avec $m$ positif pour un zéro et négatif pour un pôle.`],
              [`$${N}$`, r`C'est l'ordre d'annulation du numérateur. Le dénominateur s'annule lui aussi en $0$.`],
              [`$${p1 + p2 - pd}$`, r`Vous avez compté chaque facteur à l'ordre $1$. Un développement limité montre que l'un d'eux s'annule à un ordre plus grand.`],
              [`$${N + pd}$`, r`Vous avez ajouté l'ordre du dénominateur : que fait un facteur qui s'annule quand il est au dénominateur ?`]],
            r`Cherchez l'ordre d'annulation en $0$ de chaque facteur.`,
            r`Un développement limité donne le premier terme non nul de chaque facteur ; les ordres s'ajoutent dans un produit et se retranchent dans un quotient.`,
            r`En $0$, ${[n1].concat(p2 ? [n2] : []).map(([s, o]) => r`$${s}$ s'annule à l'ordre $${o}$`).join(' et ')}. Le numérateur s'annule donc à l'ordre $${N}$ et le dénominateur à l'ordre $${pd}$. D'où $m = ${N} - ${pd} = ${v}$ : ${v > 0 ? r`la singularité est éliminable, et $f$ prolongée a un zéro d'ordre $${v}$.` : r`$0$ est un pôle d'ordre $${-v}$.`}`, v);
        },
        /** Indice d'un chemin fermé par rapport à 0 */
        indice() {
          const [p, q] = U.pickDistinct([-4, -3, -2, -1, 1, 2, 3, 4], 2);
          let a, b, c;
          do { a = R(1, 7); b = R(1, 7); c = Math.random() < 0.5 ? 0 : R(1, 3); } while (Math.max(a, b, c) * 2 <= a + b + c);
          const e = (n) => `e^{${n === 1 ? '' : n === -1 ? '-' : n}it}`;
          const list = [[a, p], [b, q]].concat(c ? [[c, 0]] : []).sort((x, y) => y[1] - x[1]);
          const [m, v] = list.reduce((x, y) => (y[0] > x[0] ? y : x));
          const others = a + b + c - m;
          return ask(id, t, 'Indice d\'un chemin par rapport à 0', 'Calculer un indice',
            r`Soit $\gamma(t) = ${U.poly(list.map(([k, n]) => [k, n === 0 ? '' : e(n)]))}$ pour $t \in [0 ; 2\pi]$. Calculez l'indice de $\gamma$ par rapport à $0$.`,
            `$${v}$`, [`$${p + q}$`, `$${v === p ? q : p}$`, `$${-v}$`, '$0$', `$${v + 1}$`],
            r`L'un des termes a un module plus grand que la somme des modules des autres.`,
            v === 0 ? r`Le terme constant domine : le chemin reste-t-il dans un disque qui évite $0$ ?` : r`Mettez $${m === 1 ? '' : m}${e(v)}$ en facteur. Dans quel disque l'autre facteur reste-t-il ?`,
            v === 0 ? r`$|\gamma(t) - ${m}| \leq ${others} < ${m}$ : le chemin reste dans un disque qui ne contient pas $0$, donc l'indice est $0$.`
              : r`$\gamma(t) = ${m === 1 ? '' : m}${e(v)}w(t)$ avec $|w(t) - 1| \leq \frac{${others}}{${m}} < 1$. Le chemin $w$ reste dans un disque qui ne contient pas $0$ : son indice est nul. L'indice d'un produit étant la somme des indices, celui de $\gamma$ est $${v}$.`, v);
        }
      };
      const byTier = {
        1: ['residuMultiple', 'ordre', 'indice', 'rayon'],
        2: ['cercle', 'rayon', 'ordre', 'residuMultiple'],
        3: ['droite', 'trigo', 'rouche', 'cercle'],
        4: ['rouche', 'droite', 'trigo', 'residuMultiple']
      };
      return fam[pick(byTier[t])]();
    },

    /** Séries de Fourier et transformation de Fourier */
    'agreg-19'(t, id) {
      const c = (k, f = r`\cos`) => (k === 1 ? `${f} x` : `${f}(${k}x)`);
      const fam = {
        /** c_n de A cos(px) cos(qx) + C cos(rx) */
        coefficient() {
          const q = R(1, 4), p = q + R(1, 4), A = NZ(-6, 6), C = NZ(-5, 5), s = R(1, 9);
          const n = pick([p + q, p - q, s]);
          const parts = [];
          if (n === p + q || n === p - q) parts.push([A, 4]);
          if (n === s) parts.push([C, 2]);
          const [u, d] = sum(parts);
          return ask(id, t, 'Coefficient de Fourier d\'un produit de cosinus', 'Calculer un coefficient de Fourier',
            r`Soit $f(x) = ${U.poly([[A, c(p) + r`\,` + c(q)], [C, c(s)]])}$. Calculez le coefficient de Fourier $c_{${n}}(f) = \dfrac{1}{2\pi}\displaystyle\int_{-\pi}^{\pi}f(x)e^{-${n === 1 ? '' : n}ix}\,dx$.`,
            `$${F(u, d)}$`, [`$${F(2 * u, d)}$`, `$${F(u, 2 * d)}$`, `$${F(A, 2)}$`, `$${F(C, 1)}$`, `$${F(A + C, 2)}$`],
            r`Linéarisez le produit : aucune intégrale n'est nécessaire.`,
            r`$\cos a\cos b = \frac{1}{2}\big(\cos(a + b) + \cos(a - b)\big)$, et $\cos(kx) = \frac{1}{2}(e^{ikx} + e^{-ikx})$.`,
            r`$${c(p)}\,${c(q)} = \frac{1}{2}\big(${c(p + q)} + ${c(p - q)}\big)$ : ce produit contribue pour $\frac{1}{4}$ aux coefficients d'indices $\pm${p + q}$ et $\pm${p - q}$. Le terme $${c(s)}$ contribue pour $\frac{1}{2}$ aux indices $\pm${s}$. Donc $c_{${n}}(f) = ${parts.map(([a, b]) => r`\frac{${a}}{${b}}`).join(' + ')}${parts.length === 1 && F(parts[0][0], parts[0][1]) === r`\frac{${parts[0][0]}}{${parts[0][1]}}` ? '' : ` = ${F(u, d)}`}$.`, inp(u, d));
        },
        /** Moyenne de f² */
        parseval() {
          const [m, n] = U.pickDistinct([1, 2, 3, 4, 5, 6], 2), k = R(1, 6);
          const a0 = NZ(-4, 4), a = NZ(-5, 5), b = NZ(-5, 5), e = t === 1 ? 0 : NZ(-5, 5);
          const num = 2 * a0 * a0 + a * a + b * b + e * e;
          const f = U.poly([[a0, ''], [a, c(m)], [e, c(n)], [b, c(k, r`\sin`)]]);
          return ask(id, t, 'Moyenne quadratique d\'un polynôme trigonométrique', 'Appliquer l\'égalité de Parseval',
            r`Soit $f(x) = ${f}$. Calculez $\dfrac{1}{2\pi}\displaystyle\int_{-\pi}^{\pi}f(x)^2\,dx$.`,
            `$${F(num, 2)}$`, [`$${a0 * a0 + a * a + b * b + e * e}$`, `$${F(num - a0 * a0, 2)}$`, `$${a0 * a0}$`, `$${F(num + 1, 2)}$`],
            r`Les fonctions $1$, $\cos(kx)$ et $\sin(kx)$ sont deux à deux orthogonales : ne développez pas le carré.`,
            r`La moyenne de $\cos^2(kx)$ et celle de $\sin^2(kx)$ valent $\frac{1}{2}$ pour $k \geq 1$ ; celle de la constante $1$ vaut $1$.`,
            r`Par orthogonalité, la moyenne de $f^2$ est $${U.paren(a0)}^2 + \frac{1}{2}\left(${[a, e, b].filter((x) => x).map((x) => `${U.paren(x)}^2`).join(' + ')}\right) = ${a0 * a0} + ${F(a * a + b * b + e * e, 2)} = ${F(num, 2)}$.`, inp(num, 2));
        },
        /** Somme de la série en un saut */
        saut() {
          let al, be, de;
          do { al = R(-6, 6); be = NZ(-5, 5); de = R(-5, 5); } while (al === de || al === be + de);
          const at0 = Math.random() < 0.5;
          const right = at0 ? de : al, left = at0 ? al : be + de;
          const u = right + left;
          const expr = U.poly([[be < 0 ? '-' : 1, r`\frac{${U.coefStr(Math.abs(be), 'x')}}{\pi}`], [de, '']]);
          return ask(id, t, 'Valeur de la série de Fourier en un point de discontinuité', 'Appliquer le théorème de Dirichlet',
            r`Soit $f$ une fonction $2\pi$-périodique telle que $f(x) = ${al}$ sur $]-\pi ; 0[$ et $f(x) = ${expr}$ sur $]0 ; \pi[$. Vers quelle valeur sa série de Fourier converge-t-elle au point $${at0 ? '0' : r`\pi`}$ ?`,
            `$${F(u, 2)}$`, [[`$${left}$`, r`C'est la limite à gauche de $f$ en ce point. Quel rôle joue la limite à droite ?`],
              [`$${right}$`, r`C'est la limite à droite de $f$ en ce point. Quel rôle joue la limite à gauche ?`],
              [`$${u}$`, r`C'est la somme des limites à gauche et à droite. Que dit exactement le théorème de Dirichlet ?`],
              [`$${F(at0 ? al + be + de : al + de, 2)}$`, at0 ? r`C'est la valeur obtenue au point $\pi$ : l'énoncé demande celle en $0$.` : r`C'est la valeur obtenue au point $0$ : l'énoncé demande celle en $\pi$.`]],
            r`$f$ est de classe $\mathcal{C}^1$ par morceaux : la valeur éventuelle de $f$ au point considéré n'intervient pas.`,
            at0 ? r`Calculez les limites à gauche et à droite en $0$.` : r`Par périodicité, la limite à droite en $\pi$ est la limite à droite en $-\pi$.`,
            r`D'après le théorème de Dirichlet, la somme est la demi-somme des limites à gauche et à droite. ${at0 ? r`En $0$ : $f(0^-) = ${left}$ et $f(0^+) = ${right}$` : r`En $\pi$ : $f(\pi^-) = ${left}$ et $f(\pi^+) = f((-\pi)^+) = ${right}$`}. La limite est $\frac{${left} ${U.formatSign(right)}}{2} = ${F(u, 2)}$.`, inp(u, 2));
        },
        /** a_n ou b_n de ax² + bx + c sur ]-pi, pi[ */
        trinome() {
          const a = NZ(-5, 5), b = NZ(-5, 5), k = R(-4, 4), n = R(2, 7), even = Math.random() < 0.6;
          const sg = n % 2 ? -1 : 1;
          const u = even ? 4 * a * sg : -2 * b * sg, d = even ? n * n : n;
          return ask(id, t, 'Coefficient de Fourier d\'un trinôme', 'Calculer un coefficient de Fourier',
            r`Soit $f$ la fonction $2\pi$-périodique telle que $f(x) = ${U.polyX([a, b, k])}$ sur $]-\pi ; \pi]$. Calculez $${even ? 'a' : 'b'}_{${n}}(f) = \dfrac{1}{\pi}\displaystyle\int_{-\pi}^{\pi}f(x)${even ? r`\cos` : r`\sin`}(${n}x)\,dx$.`,
            `$${F(u, d)}$`, [[`$${F(-u, d)}$`, r`Reprenez les signes : $\cos(n\pi) = (-1)^n$, et chaque intégration par parties apporte aussi le sien.`],
              [`$${F(u, 2 * d)}$`, r`Par parité, l'intégrale sur $]-\pi ; \pi]$ est le double de celle sur $[0 ; \pi]$ : l'avez-vous compté ?`],
              [`$${F(even ? -2 * b * sg : 4 * a * sg, even ? n : n * n)}$`, even ? r`C'est le coefficient $b_{${n}}(f)$ : il vient de la partie impaire de $f$.` : r`C'est le coefficient $a_{${n}}(f)$ : il vient de la partie paire de $f$.`],
              [`$${F(2 * u, d)}$`, r`Il y a un facteur $2$ de trop : le doublement dû à la parité ne se compte qu'une fois.`]],
            even ? r`Seule la partie paire de $f$ contribue aux coefficients $a_n$.` : r`Seule la partie impaire de $f$ contribue aux coefficients $b_n$.`,
            even ? r`Il reste $\frac{2}{\pi}\int_0^\pi ${U.coefStr(a, 'x^2')}\cos(${n}x)\,dx$ : intégrez deux fois par parties.` : r`Il reste $\frac{2}{\pi}\int_0^\pi ${U.coefStr(b, 'x')}\sin(${n}x)\,dx$ : intégrez par parties.`,
            even ? r`Les termes $${U.coefStr(b, 'x')}$ et constant ne contribuent pas à $a_{${n}}$ (imparité pour l'un, orthogonalité pour l'autre). Deux intégrations par parties donnent $\frac{2}{\pi}\int_0^\pi x^2\cos(nx)\,dx = \frac{4(-1)^n}{n^2}$. Donc $a_{${n}}(f) = ${a} \times \frac{4 \times ${U.paren(sg)}}{${n * n}} = ${F(u, d)}$.`
              : r`Les termes pairs ne contribuent pas à $b_{${n}}$. Une intégration par parties donne $\frac{2}{\pi}\int_0^\pi x\sin(nx)\,dx = \frac{2(-1)^{n+1}}{n}$. Donc $b_{${n}}(f) = ${b} \times \frac{2 \times ${U.paren(-sg)}}{${n}} = ${F(u, d)}$.`, inp(u, d));
        },
        /** Somme de sin²(n a)/n² = a(pi - a)/2, a = p pi/q */
        creneau() {
          let p, q;
          do { q = R(2, 12); p = R(1, q - 1); } while (U.gcd(p, q) !== 1);
          const u = p * (q - p), d = 2 * q * q;
          const ang = r`\frac{${p === 1 ? '' : p}\pi}{${q}}`, nang = r`\frac{${p === 1 ? '' : p}n\pi}{${q}}`;
          return ask(id, t, 'Somme tirée de Parseval pour un créneau', 'Déduire une somme d\'une série de Fourier',
            r`En appliquant l'égalité de Parseval à la fonction $2\pi$-périodique qui vaut $1$ sur $\left[-${ang} ; ${ang}\right]$ et $0$ sur le reste de $[-\pi ; \pi]$, on obtient $\displaystyle\sum_{n \geq 1}\frac{\sin^2\left(${nang}\right)}{n^2} = k\pi^2$. Donnez $k$.`,
            `$${F(u, d)}$`, [`$${F(2 * u, d)}$`, `$${F(p, 2 * q)}$`, `$${F(p * p, q * q)}$`, `$${F(u, 2 * d)}$`],
            r`Notez $a = ${ang}$ et calculez $c_0$, puis $c_n$ pour $n \neq 0$.`,
            r`$c_0 = \dfrac{a}{\pi}$ et $c_n = \dfrac{\sin(na)}{\pi n}$ ; la moyenne de $f^2$ est $\dfrac{a}{\pi}$.`,
            r`Avec $a = ${ang}$ : $c_0 = \frac{a}{\pi}$, $c_n = \frac{\sin(na)}{\pi n}$, et Parseval donne $\frac{a}{\pi} = \frac{a^2}{\pi^2} + \frac{2}{\pi^2}\sum_{n \geq 1}\frac{\sin^2(na)}{n^2}$. Donc la somme vaut $\frac{a(\pi - a)}{2} = \frac{1}{2} \times ${F(p, q)} \times ${F(q - p, q)}\,\pi^2 = ${P(u, d, r`\pi^2`)}$.`, inp(u, d));
        },
        /** Plancherel (externe) */
        plancherel() {
          const four = Math.random() < 0.35;
          if (four) {
            const a = R(1, 6), k = R(1, 5), u = 2 * k * a * a * a;
            return ask(id, t, 'Intégrale par Plancherel (externe)', 'Appliquer le théorème de Plancherel',
              r`On écrit $\displaystyle\int_{\mathbb{R}}${k === 1 ? '' : k}\left(\frac{${a === 1 ? r`\sin x` : r`\sin(${a}x)`}}{x}\right)^4dx = \lambda\pi$. Donnez $\lambda$.`,
              `$${F(u, 3)}$`, [`$${k * a}$`, `$${F(u, 6)}$`, `$${F(2 * k * a, 3)}$`, `$${F(u + 3, 3)}$`],
              r`Le carré du sinus cardinal est, à une constante près, la transformée de Fourier d'une fonction « triangle ».`,
              r`Si $\chi$ est l'indicatrice de $[-${a} ; ${a}]$, alors $\chi * \chi$ a pour transformée $\left(\frac{2${a === 1 ? r`\sin\xi` : r`\sin(${a}\xi)`}}{\xi}\right)^2$.`,
              r`$(\chi * \chi)(x) = \max(${2 * a} - |x|, 0)$. Par Plancherel, $\int_{\mathbb{R}}\frac{16\sin^4(a\xi)}{\xi^4}\,d\xi = 2\pi\int_{-2a}^{2a}(2a - |x|)^2\,dx = 2\pi \times \frac{16a^3}{3}$, donc $\int_{\mathbb{R}}\left(\frac{\sin(ax)}{x}\right)^4dx = \frac{2\pi a^3}{3}$. Avec $a = ${a}$${k === 1 ? '' : r` et le facteur $${k}$`} : $\lambda = ${F(u, 3)}$.`, inp(u, 3));
          }
          const a = R(1, 9), b = R(1, 9), k = R(1, 6), v = k * Math.min(a, b);
          const s = (m) => (m === 1 ? r`\sin x` : r`\sin(${m}x)`);
          return ask(id, t, 'Intégrale par Plancherel (externe)', 'Appliquer le théorème de Plancherel',
            r`On écrit $\displaystyle\int_{\mathbb{R}}\frac{${k === 1 ? '' : k}${a === b ? (a === 1 ? r`\sin^2x` : r`\sin^2(${a}x)`) : `${s(a)}\\,${s(b)}`}}{x^2}\,dx = \lambda\pi$. Donnez $\lambda$.`,
            `$${v}$`, [`$${k * Math.max(a, b)}$`, `$${k * a * b}$`, `$${F(k * (a + b), 2)}$`, `$${2 * v}$`, `$${v + 1}$`],
            r`$\frac{\sin(a\xi)}{\xi}$ est, à une constante près, la transformée de Fourier d'une fonction très simple.`,
            r`La transformée de l'indicatrice de $[-a ; a]$ est $\frac{2\sin(a\xi)}{\xi}$. Écrivez Plancherel pour deux indicatrices.`,
            r`Pour les indicatrices $\chi_a$ et $\chi_b$ de $[-a ; a]$ et $[-b ; b]$, Plancherel donne $\int_{\mathbb{R}}\frac{4\sin(a\xi)\sin(b\xi)}{\xi^2}\,d\xi = 2\pi\int_{\mathbb{R}}\chi_a\chi_b = 4\pi\min(a, b)$. L'intégrale sans facteur vaut donc $\pi\min(a, b) = ${P(Math.min(a, b))}$, et $\lambda = ${v}$.`, v);
        },
        /** Solution périodique de x'' + w x = A cos(nt) + B cos(mt) */
        periodique() {
          const w = pick([-3, -2, -1, 2, 3, 5, 6, 7, 8, 10]);
          const [n, m] = U.pickDistinct([1, 2, 3, 4], 2).sort((x, y) => x - y);
          const A = NZ(-6, 6), B = NZ(-6, 6);
          const [u, d] = sum([[A, w - n * n], [B, w - m * m]]);
          const ct = (k) => (k === 1 ? r`\cos t` : r`\cos(${k}t)`);
          return ask(id, t, 'Solution périodique d\'une équation différentielle', 'Utiliser coefficients et dérivation',
            r`L'équation $x'' ${w < 0 ? '-' : '+'} ${Math.abs(w) === 1 ? '' : Math.abs(w)}x = ${U.poly([[A, ct(n)], [B, ct(m)]])}$ a une unique solution $2\pi$-périodique $x$. Calculez $x(0)$.`,
            `$${F(u, d)}$`, [`$${F(A + B, w)}$`, `$${F(u + d, d)}$`, `$${F(-u, d)}$`, `$${A + B}$`],
            r`Cherchez $x$ coefficient de Fourier par coefficient de Fourier.`,
            r`$c_k(x'') = -k^2c_k(x)$ : l'équation devient $(${w} - k^2)c_k(x) = c_k(f)$, où $f$ est le second membre.`,
            r`Pour tout $k \in \mathbb{Z}$, $(${w} - k^2)c_k(x) = c_k(f)$, et $${w}$ n'est pas le carré d'un entier : d'où l'unicité. On obtient $x(t) = ${U.poly([[F(A, w - n * n), ct(n)], [F(B, w - m * m), ct(m)]])}$, donc $x(0) = ${F(u, d)}$.`, inp(u, d));
        },
        /** Limite de racine(t) somme exp(-pi n² t a²/b²) (externe) */
        theta() {
          let a, b;
          do { a = R(1, 6); b = R(1, 9); } while (U.gcd(a, b) !== 1);
          const k = NZ(-5, 5), u = k * b, d = a;
          const co = a === 1 && b === 1 ? '' : b === 1 ? `${a * a}` : '';
          const ex = b === 1 ? r`-${co}\pi n^2t` : r`-\frac{${a === 1 ? '' : a * a}\pi n^2t}{${b * b}}`;
          return ask(id, t, 'Équivalent d\'une série gaussienne (externe)', 'Appliquer la formule de Poisson',
            r`Calculez $\displaystyle\lim_{t \to 0^+}${k === 1 ? '' : k === -1 ? '-' : k}\sqrt{t}\sum_{n \in \mathbb{Z}}\exp\left(${ex}\right)$.`,
            `$${F(u, d)}$`, [`$${F(k * a, b)}$`, `$${k}$`, `$${F(k * b * b, a * a)}$`, `$${F(2 * u, d)}$`, `$${F(u + d, d)}$`],
            r`La fonction $\theta(s) = \sum_{n \in \mathbb{Z}}e^{-\pi n^2s}$ tend vers $1$ en $+\infty$. Quelle formule relie son comportement en $0$ à son comportement en $+\infty$ ?`,
            r`La formule de Poisson donne $\theta(s) = \frac{1}{\sqrt{s}}\,\theta\left(\frac{1}{s}\right)$, donc $\theta(s) \sim \frac{1}{\sqrt{s}}$ quand $s \to 0^+$.`,
            r`La somme est $\theta(s)$ avec $s = ${F(a * a, b * b) === '1' ? '' : F(a * a, b * b)}t$. Comme $\theta(s) = \frac{1}{\sqrt{s}}\,\theta\left(\frac{1}{s}\right)$ et $\theta\left(\frac{1}{s}\right) \to 1$ quand $s \to 0^+$, on a $\sqrt{t}\,\theta(s) \to ${F(b, a)}$. ${k === 1 ? '' : r`Avec le facteur $${k}$, la`}${k === 1 ? 'La' : ''} limite est $${F(u, d)}$.`, inp(u, d));
        }
      };
      const byTier = {
        1: ['coefficient', 'parseval', 'saut'],
        2: ['trinome', 'parseval', 'periodique', 'saut'],
        3: ['trinome', 'creneau', 'periodique', 'plancherel'],
        4: ['creneau', 'plancherel', 'theta']
      };
      return fam[pick(byTier[t])]();
    }
  };

  // Cumulable : en chargement par chapitre, chaque morceau n'apporte que ses propres chapitres
  const api = { AGREG_DEDICATED: Object.assign({}, window.MathsGenerators.AGREG_DEDICATED, DEDICATED) };
  Object.assign(window.MathsGenerators, api);
})();
