/**
 * Agrégation : générateurs dédiés d'algèbre linéaire (agreg-01, agreg-02).
 * Chargé avant js/agregGenerators.js, qui les tire (window.MathsGenerators.AGREG_DEDICATED).
 * Recalculs indépendants : scripts/tests/agreg_verify_algebre.js.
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

  const DEDICATED = {
    /** Réduction, Dunford, exponentielle */
    'agreg-02'(t, id) {
      const fam = {
        /** Polynôme annulateur (X - a)(X - b), rang ou trace connus */
        traceAnnulateur() {
          const n = R(4, 8), k = R(1, n - 1);
          const a = NZ(-4, 4);
          let b = NZ(-4, 4);
          while (b === a) b = NZ(-4, 4);
          const tr = k * a + (n - k) * b;
          const fac = (x) => `(A ${U.formatSign(-x)}I_{${n}})`;
          return ask(id, t, 'Multiplicité et trace', 'Exploiter un polynôme annulateur',
            r`Soit $A \in \mathcal{M}_{${n}}(\mathbb{C})$ telle que $${fac(a)}${fac(b)} = 0$ et $\operatorname{tr}(A) = ${tr}$. Quelle est la dimension du sous-espace propre $\ker(A ${U.formatSign(-a)}I_{${n}})$ ?`,
            `$${k}$`, [`$${n - k}$`, `$${k + 1}$`, `$${Math.max(0, k - 1)}$`, `$${n}$`],
            r`Le polynôme annulateur est scindé à racines simples : que peut-on dire de $A$ ?`,
            r`Notez $k$ la dimension cherchée : la trace vaut $${a === 1 ? '' : a === -1 ? '-' : a}k ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}(${n} - k)$.`,
            r`$A$ annule $(X ${U.formatSign(-a)})(X ${U.formatSign(-b)})$, scindé à racines simples : $A$ est diagonalisable, à valeurs propres dans $\{${a} ; ${b}\}$. Avec $k = \dim\ker(A ${U.formatSign(-a)}I_{${n}})$, on a $\operatorname{tr}(A) = ${a}k ${U.formatSign(b)}(${n} - k) = ${tr}$, d'où $${a - b}k = ${tr - n * b}$ et $k = ${k}$.`, k);
        },
        /** Dimension du commutant d'une matrice diagonalisable */
        commutant() {
          const parts = [];
          const s = R(2, 4);
          for (let i = 0; i < s; i++) parts.push(R(1, 3));
          const n = parts.reduce((x, y) => x + y, 0);
          const vals = U.pickDistinct([-3, -2, -1, 0, 1, 2, 3, 4, 5], s).sort((x, y) => x - y);
          const dim = parts.reduce((x, y) => x + y * y, 0);
          const chi = vals.map((v, i) => `${v === 0 ? 'X' : `(X ${U.formatSign(-v)})`}${parts[i] > 1 ? `^{${parts[i]}}` : ''}`).join('');
          return ask(id, t, 'Dimension du commutant', 'Étudier les endomorphismes qui commutent',
            r`Soit $A \in \mathcal{M}_{${n}}(\mathbb{C})$ une matrice **diagonalisable** de polynôme caractéristique $${chi}$. Quelle est la dimension du sous-espace $\{M : AM = MA\}$ ?`,
            `$${dim}$`, [[`$${n}$`, r`C'est le minimum possible, atteint quand les valeurs propres sont toutes simples. Est-ce le cas ici ?`],
              [`$${s}$`, r`C'est la dimension de l'espace des polynômes en $A$. D'autres matrices commutent avec $A$.`],
              [`$${n * n}$`, r`Toutes les matrices ne commutent avec $A$ que si $A$ est une homothétie. Ici, $A$ a plusieurs valeurs propres.`],
              [`$${n * n - dim}$`, r`C'est le nombre de coefficients situés hors des blocs diagonaux, dans une base de vecteurs propres : ceux-là doivent être nuls.`]],
            r`$M$ commute avec $A$ si et seulement si $M$ laisse stable chaque sous-espace propre de $A$.`,
            r`Dans une base de vecteurs propres, $M$ est diagonale par blocs ; la taille des blocs est donnée par les multiplicités.`,
            r`Dans une base de vecteurs propres, $M$ est diagonale par blocs, de tailles les multiplicités $${parts.join(', ')}$. La dimension vaut $${parts.map((p) => `${p}^2`).join(' + ')} = ${dim}$.`, dim);
        },
        /** Coefficients d'une puissance de bloc triangulaire (Dunford) */
        puissanceDunford() {
          const a = pick([-2, -1, 1, 2, 3]), b = NZ(-4, 4), k = R(3, 6);
          const v = k * b * Math.pow(a, k - 1);
          return ask(id, t, 'Puissance par la décomposition de Dunford', 'Utiliser une décomposition de Dunford',
            r`Soit $A = ${mat([[a, b], [0, a]])}$. Calculez le coefficient en première ligne, deuxième colonne, de $A^{${k}}$.`,
            `$${v}$`, [`$${Math.pow(b, k)}$`, `$${b * Math.pow(a, k - 1)}$`, `$${k * b * Math.pow(a, k)}$`, `$${-v}$`],
            r`Écrivez $A = D + N$ avec $D$ scalaire et $N$ nilpotente.`,
            r`$D$ et $N$ commutent et $N^2 = 0$ : la formule du binôme n'a que deux termes non nuls.`,
            r`$A = ${a}I_2 + N$ avec $N = ${mat([[0, b], [0, 0]])}$ et $N^2 = 0$. Donc $A^{${k}} = ${U.paren(a)}^{${k}} I_2 + ${k} \times ${U.paren(a)}^{${k - 1}} N$. Le coefficient cherché est $${k} \times ${U.paren(a)}^{${k - 1}} \times ${U.paren(b)} = ${v}$.`, v);
        },
        /** Degré du polynôme minimal à partir de blocs de Jordan */
        minimalJordan() {
          const nl = R(2, 3);
          const vals = U.pickDistinct([-2, -1, 0, 1, 2, 3], nl);
          const blocks = vals.map(() => {
            const m = R(1, 3), out = [];
            for (let i = 0; i < m; i++) out.push(R(1, 4));
            return out.sort((x, y) => y - x);
          });
          const n = blocks.flat().reduce((x, y) => x + y, 0);
          const deg = blocks.reduce((x, y) => x + y[0], 0);
          const list = vals.map((v, i) => blocks[i].map((s) => `$J_{${s}}(${v})$`).join(', ')).join(', ');
          const mu = vals.map((v, i) => `${v === 0 ? 'X' : `(X ${U.formatSign(-v)})`}${blocks[i][0] > 1 ? `^{${blocks[i][0]}}` : ''}`).join('');
          const geo = blocks.reduce((x, y) => x + y.length, 0);
          if (t >= 3 && Math.random() < 0.5) {
            return ask(id, t, 'Dimension d\'un sous-espace propre et blocs de Jordan', 'Lire une réduite de Jordan',
              r`$J_k(\lambda)$ désigne le bloc de Jordan de taille $k$ associé à $\lambda$. Une matrice $A$ est diagonale par blocs, de blocs ${list}. Quelle est la somme des dimensions des sous-espaces propres de $A$ ?`,
              `$${geo}$`, [`$${n}$`, `$${nl}$`, `$${deg}$`, `$${geo + 1}$`],
              r`Quelle est la dimension du sous-espace propre d'un seul bloc de Jordan ?`,
              r`Chaque bloc $J_k(\lambda)$ contribue pour une droite au sous-espace propre associé à $\lambda$.`,
              r`$J_k(\lambda) - \lambda I_k$ est de rang $k - 1$ : chaque bloc apporte une dimension. La somme cherchée est le nombre de blocs, soit $${geo}$. ${geo === n ? 'La matrice est ici diagonale.' : `Comme $${geo} < ${n}$, la matrice n'est pas diagonalisable.`}`, geo);
          }
          return ask(id, t, 'Degré du polynôme minimal', 'Lire une réduite de Jordan',
            r`$J_k(\lambda)$ désigne le bloc de Jordan de taille $k$ associé à $\lambda$. Une matrice $A$ est diagonale par blocs, de blocs ${list}. Quel est le degré de son polynôme minimal ?`,
            `$${deg}$`, [`$${n}$`, `$${nl}$`, `$${geo}$`, `$${deg + 1}$`],
            r`Le polynôme minimal d'une matrice diagonale par blocs est le ppcm de ceux des blocs.`,
            r`Pour chaque valeur propre, seul le plus grand bloc compte.`,
            r`Le polynôme minimal de $J_k(\lambda)$ est $(X - \lambda)^k$. Le ppcm est $\mu_A = ${mu}$, de degré $${deg}$.`, deg);
        },
        /** Trace de A^k par les valeurs propres */
        tracePuissance() {
          const vals = [R(-3, 3), R(-3, 3), R(-3, 3)];
          const k = R(2, 4);
          const e1 = vals[0] + vals[1] + vals[2];
          const e2 = vals[0] * vals[1] + vals[0] * vals[2] + vals[1] * vals[2];
          const e3 = vals[0] * vals[1] * vals[2];
          const v = vals.reduce((x, y) => x + Math.pow(y, k), 0);
          return ask(id, t, 'Trace d\'une puissance', 'Utiliser les valeurs propres',
            r`Le polynôme caractéristique de $A \in \mathcal{M}_3(\mathbb{C})$ est $\chi_A = ${U.polyX([1, -e1, e2, -e3], 'X')}$. Calculez $\operatorname{tr}(A^{${k}})$.`,
            `$${v}$`, [`$${Math.pow(e1, k)}$`, `$${-v}$`, `$${v + e1}$`, `$${e1 * e1 - e2}$`],
            r`$A$ est trigonalisable sur $\mathbb{C}$ : quelles sont les valeurs propres de $A^{${k}}$, avec multiplicité ?`,
            r`Cherchez les racines entières de $\chi_A$, ou utilisez les sommes de Newton.`,
            r`$\chi_A$ a pour racines, avec multiplicité, $${vals.slice().sort((x, y) => x - y).join(' ; ')}$. En trigonalisant $A$, on voit que $A^{${k}}$ a pour valeurs propres leurs puissances $${k}$-ièmes : $\operatorname{tr}(A^{${k}}) = ${vals.slice().sort((x, y) => x - y).map((x) => `${U.paren(x)}^{${k}}`).join(' + ')} = ${v}$.`, v);
        },
        /** Exponentielle : coefficient de exp(tA) pour un bloc 2x2 ou 3x3 nilpotent */
        expNilpotent() {
          const a = NZ(-4, 4), b = NZ(-4, 4), c = NZ(-4, 4);
          // exp(N) pour N = [[0,a,c],[0,0,b],[0,0,0]] : coefficient (1,3) = c + ab/2
          const num = 2 * c + a * b;
          return ask(id, t, 'Exponentielle d\'une matrice nilpotente', 'Calculer une exponentielle de matrice',
            r`Soit $N = ${mat([[0, a, c], [0, 0, b], [0, 0, 0]])}$. Calculez le coefficient en première ligne, troisième colonne, de $\exp(N)$.`,
            `$${U.frac(num, 2)}$`, [`$${c}$`, `$${c + a * b}$`, `$${U.frac(a * b, 2)}$`, `$${U.frac(num + 2, 2)}$`],
            r`$N$ est nilpotente : la somme qui définit $\exp(N)$ est finie.`,
            r`$N^3 = 0$, donc $\exp(N) = I_3 + N + \frac{1}{2}N^2$.`,
            r`$N^3 = 0$ et $N^2$ a pour seul coefficient non nul $${U.paren(a)} \times ${U.paren(b)} = ${a * b}$, en première ligne et troisième colonne. Donc le coefficient cherché de $\exp(N) = I_3 + N + \frac{1}{2}N^2$ est $${c} ${a * b < 0 ? '-' : '+'} \frac{${Math.abs(a * b)}}{2} = ${U.frac(num, 2)}$.`,
            num % 2 === 0 ? num / 2 : `${num}/2`);
        },
        /** Nombre de classes de similitude des solutions de P(A) = 0, P scindé à racines simples */
        classes() {
          const n = R(4, 9), k = R(2, 4);
          const roots = U.pickDistinct([-2, -1, 0, 1, 2, 3], k).sort((x, y) => x - y);
          const bin = (N, K) => { let v = 1; for (let i = 1; i <= K; i++) v = (v * (N - K + i)) / i; return Math.round(v); };
          const v = bin(n + k - 1, k - 1);
          const P = roots.map((x) => (x === 0 ? 'A' : `(A ${U.formatSign(-x)}I_{${n}})`)).join('');
          return ask(id, t, 'Classes de similitude des solutions d\'une équation', 'Classer des endomorphismes à similitude près',
            r`Combien y a-t-il de classes de similitude de matrices $A \in \mathcal{M}_{${n}}(\mathbb{C})$ vérifiant $${P} = 0$ ?`,
            `$${v}$`, [`$${Math.pow(k, n)}$`, `$${bin(n, k)}$`, `$${bin(n - 1, k - 1)}$`, `$${k}$`],
            r`Ces matrices sont diagonalisables. Qu'est-ce qui détermine la classe de similitude d'une matrice diagonalisable ?`,
            r`On compte les familles de $${k}$ entiers naturels (les multiplicités, éventuellement nulles) de somme $${n}$.`,
            r`Le polynôme est scindé à racines simples : $A$ est diagonalisable, et sa classe est déterminée par les dimensions $m_1, \dots, m_{${k}}$ des noyaux $\ker(A - \lambda I)$, entiers naturels de somme $${n}$. Il y en a $\binom{${n + k - 1}}{${k - 1}} = ${v}$.`, v);
        }
      };
      const byTier = {
        1: ['traceAnnulateur', 'puissanceDunford', 'tracePuissance'],
        2: ['commutant', 'puissanceDunford', 'expNilpotent', 'tracePuissance'],
        3: ['minimalJordan', 'expNilpotent', 'commutant', 'classes'],
        4: ['minimalJordan', 'classes', 'commutant']
      };
      return fam[pick(byTier[t])]();
    }
  };

  // Cumulable : en chargement par chapitre, chaque morceau n'apporte que ses propres chapitres
  const api = { AGREG_DEDICATED: Object.assign({}, window.MathsGenerators.AGREG_DEDICATED, DEDICATED) };
  Object.assign(window.MathsGenerators, api);
})();
