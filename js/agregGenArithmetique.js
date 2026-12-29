/**
 * Agrégation : générateurs dédiés d'arithmétique, de polynômes et de corps finis (agreg-05, agreg-06, agreg-07).
 * Chargé avant js/agregGenerators.js, qui les tire (window.MathsGenerators.AGREG_DEDICATED).
 * Recalculs indépendants : scripts/tests/agreg_verify_arithmetique.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
  const U = window.MathsGenUtils;
  const r = String.raw;
  const R = (a, b) => U.randInt(a, b);
  const NZ = (a, b) => U.randNonZero(a, b);
  const pick = (arr) => U.randChoice(arr);
  const mod = (a, n) => ((a % n) + n) % n;
  const powmod = (a, k, n) => { let v = 1 % n; for (let i = 0; i < k; i++) v = (v * a) % n; return v; };
  const invmod = (a, n) => { for (let x = 1; x < n; x++) if (mod(a * x, n) === 1) return x; return 0; };
  /** Décomposition en facteurs premiers : [[p, exposant]] */
  const factorize = (n) => {
    const out = [];
    for (let p = 2; p * p <= n; p++) {
      let v = 0;
      while (n % p === 0) { n /= p; v++; }
      if (v) out.push([p, v]);
    }
    if (n > 1) out.push([n, 1]);
    return out;
  };
  const texFactors = (f) => f.map(([p, v]) => (v > 1 ? `${p}^{${v}}` : `${p}`)).join(r` \times `);
  const phi = (n) => factorize(n).reduce((x, [p, v]) => x * Math.pow(p, v - 1) * (p - 1), 1);
  const divisors = (n) => { const out = []; for (let d = 1; d <= n; d++) if (n % d === 0) out.push(d); return out; };
  const order = (a, n) => { let v = mod(a, n), k = 1; while (v !== 1) { v = (v * a) % n; k++; } return k; };
  const mulPoly = (A, B) => { const C = Array(A.length + B.length - 1).fill(0); A.forEach((x, i) => B.forEach((y, j) => { C[i + j] += x * y; })); return C; };
  const evalPoly = (A, x) => A.reduce((s, c) => s * x + c, 0);
  const lin = (a) => (a === 0 ? 'X' : `(X ${U.formatSign(-a)})`);
  const ratio = (n, d) => { const g = U.gcd(n, d) * (d < 0 ? -1 : 1); return d / g === 1 ? `${n / g}` : `${n / g}/${d / g}`; };

  /** exact : saisie attendue ; null : question à choix ; sans exact : conversion automatique si la réponse s'y prête */
  function ask(id, t, title, skill, statement, answer, distractors, h1, h2, sol, exact, instruction) {
    const q = U.makeMcq(id, t, title, skill, statement, answer, distractors, h1, h2, sol);
    if (exact === null) q.keepMcq = true;
    else if (exact !== undefined) {
      q.exactAnswer = String(exact);
      if (instruction) q.exactInstruction = instruction;
      else if (typeof exact === 'number') q.exactInstruction = 'Saisir un nombre entier.';
    }
    return U.applyExactPolicy(q, t);
  }

  /** Polynôme cyclotomique : coefficients du plus haut degré au terme constant */
  function cyclotomic(n) {
    let P = [1].concat(Array(n - 1).fill(0), [-1]);
    divisors(n).filter((d) => d < n).forEach((d) => {
      const D = cyclotomic(d), Qt = [];
      P = P.slice();
      while (P.length >= D.length) {
        const c = P[0];
        Qt.push(c);
        D.forEach((x, i) => { P[i] -= c * x; });
        P.shift();
      }
      P = Qt;
    });
    return P;
  }

  const DEDICATED = {
    /** Anneaux, arithmétique, Z/nZ */
    'agreg-05'(t, id) {
      const fam = {
        /** Deux congruences, modules premiers entre eux ou non */
        congruences() {
          let m, n, d;
          do { m = R(5, 16); n = R(5, 16); d = U.gcd(m, n); } while (m === n || m % n === 0 || n % m === 0 || (t === 1) !== (d === 1));
          const l = (m * n) / d;
          const x = R(Math.max(m, n) + 1, l - 1);
          const a = x % m, b = x % n;
          const k0 = (x - a) / m, c = mod(b - a, n);
          return ask(id, t, 'Deux congruences simultanées', 'Résoudre un système de congruences',
            r`Quel est le plus petit entier naturel $x$ tel que $x \equiv ${a} \pmod{${m}}$ et $x \equiv ${b} \pmod{${n}}$ ?`,
            `$${x}$`, [[`$${x + l}$`, r`Ce nombre vérifie les deux congruences, mais est-ce le plus petit entier naturel possible ?`],
              [`$${mod(x + m, l)}$`, r`Ce nombre vérifie la première congruence, mais pas la seconde : calculez son reste modulo $${n}$.`],
              [`$${mod(x + n, l)}$`, r`Ce nombre vérifie la seconde congruence, mais pas la première : calculez son reste modulo $${m}$.`],
              [`$${mod(l - x, l)}$`, r`Ce nombre est congru à $${a ? -a : 0}$ modulo $${m}$ et à $${b ? -b : 0}$ modulo $${n}$ : reprenez les signes.`]],
            r`Écrivez $x = ${a} + ${m}k$ et traduisez la seconde congruence.`,
            r`On doit résoudre $${m}k \equiv ${c} \pmod{${n}}$${d > 1 ? r`, puis diviser par $${d}$ **y compris le module**` : ''}.`,
            r`${d > 1 ? r`$${m} \wedge ${n} = ${d}$ divise $${b} - ${a} = ${b - a}$ : le système a des solutions` : r`$${m}$ et $${n}$ sont premiers entre eux : le système a des solutions`}, uniques modulo $${m} \vee ${n} = ${l}$. Avec $x = ${a} + ${m}k$, on obtient $${m}k \equiv ${c} \pmod{${n}}$${d > 1 ? r`, soit $${m / d}k \equiv ${c / d} \pmod{${n / d}}$` : ''}, donc $k \equiv ${k0} \pmod{${n / d}}$. La plus petite solution est $${a} + ${m} \times ${k0} = ${x}$.`, x);
        },
        /** Nombre de solutions de ax = b dans Z/nZ */
        equationLineaire() {
          const d = R(2, 6), n = d * R(3, 12);
          const a = d * R(1, n / d - 1);
          const g = U.gcd(a, n);
          const b = Math.random() < 0.75 ? g * R(1, n / g - 1) : R(1, n - 1);
          const v = b % g === 0 ? g : 0;
          return ask(id, t, r`Équation linéaire modulo n`, 'Calculer dans Z/nZ',
            r`Combien l'équation $${a}x = ${b}$ a-t-elle de solutions dans $\mathbb{Z}/${n}\mathbb{Z}$ ?`,
            `$${v}$`, [`$${v ? 0 : g}$`, '$1$', `$${n / g}$`, `$${g + 1}$`],
            r`Comparez $${b}$ au PGCD de $${a}$ et de $${n}$.`,
            r`$${a} \wedge ${n} = ${g}$. L'équation a des solutions si et seulement si ce nombre divise $${b}$.`,
            v ? r`$${a} \wedge ${n} = ${g}$ divise $${b}$. L'équation équivaut à $${a === g ? 'x' : `${a / g}x`} \equiv ${b / g} \pmod{${n / g}}$${a === g ? '' : r`, où $${a / g}$ est inversible`} : une seule classe modulo $${n / g}$, qui se relève en $${g}$ classes modulo $${n}$. Il y a $${g}$ solutions.`
              : r`$${a} \wedge ${n} = ${g}$ ne divise pas $${b}$, alors qu'il divise $${a}x$ et $${n}$ : l'équation n'a aucune solution. La réponse est $0$.`, v);
        },
        /** Inverse modulo n */
        inverse() {
          let n, a;
          do { n = R(20, 97); a = R(5, n - 2); } while (U.gcd(a, n) !== 1);
          const v = invmod(a, n);
          return ask(id, t, 'Inverse modulo n', 'Utiliser l\'algorithme d\'Euclide étendu',
            r`Quel est l'entier $u \in \{1, \dots, ${n - 1}\}$ tel que $${a}u \equiv 1 \pmod{${n}}$ ?`,
            `$${v}$`, [`$${n - v}$`, `$${mod(v + 1, n) || 2}$`, `$${n - a}$`],
            r`Cherchez une relation de Bézout entre $${a}$ et $${n}$.`,
            r`Effectuez l'algorithme d'Euclide étendu, puis réduisez le coefficient de $${a}$ modulo $${n}$.`,
            r`L'algorithme d'Euclide étendu fournit $${a} \times ${v} - ${n} \times ${(a * v - 1) / n} = 1$. L'inverse de $${a}$ modulo $${n}$ est donc $${v}$.`, v);
        },
        /** Morphismes de groupes entre groupes cycliques */
        morphismes() {
          const d = R(2, 9), n = d * R(2, 7), m = d * R(2, 7), v = U.gcd(n, m);
          return ask(id, t, 'Morphismes entre groupes cycliques', 'Étudier les morphismes de Z/nZ',
            r`Combien y a-t-il de morphismes de **groupes** de $(\mathbb{Z}/${n}\mathbb{Z}, +)$ dans $(\mathbb{Z}/${m}\mathbb{Z}, +)$ ?`,
            `$${v}$`, [`$${m}$`, `$${n}$`, '$1$', `$${(n * m) / v}$`],
            r`Un tel morphisme est déterminé par l'image de $\bar 1$.`,
            r`L'image $y$ de $\bar 1$ doit vérifier $${n}y = 0$ dans $\mathbb{Z}/${m}\mathbb{Z}$.`,
            r`Un morphisme est déterminé par l'image $y$ de $\bar 1$, avec la seule condition $${n}y = 0$ dans $\mathbb{Z}/${m}\mathbb{Z}$. Cette équation a $${n} \wedge ${m} = ${v}$ solutions : il y a $${v}$ morphismes.`, v);
        },
        /** Ordre d'un élément inversible */
        ordre() {
          let n, a, k;
          do { n = R(11, 65); a = R(2, n - 2); k = U.gcd(a, n) === 1 ? order(a, n) : 0; } while (k < 3);
          const f = phi(n);
          const checks = factorize(k).map(([p]) => (k === p ? r`$${a} \not\equiv 1$` : r`$${a}^{${k / p}} \equiv ${powmod(a, k / p, n)}$`)).join(' et ');
          return ask(id, t, 'Ordre d\'un élément inversible', 'Déterminer la structure du groupe des inversibles',
            r`Quel est l'ordre de $\overline{${a}}$ dans le groupe multiplicatif $(\mathbb{Z}/${n}\mathbb{Z})^\times$ ?`,
            `$${k}$`, [`$${f}$`, `$${n - 1}$`, `$${k * 2}$`, `$${k % 2 ? k + 1 : k / 2}$`],
            r`L'ordre divise le cardinal du groupe.`,
            r`$\varphi(${n}) = ${f}$ : il suffit d'essayer les diviseurs de $${f}$.`,
            r`$\varphi(${n}) = ${f}$, donc l'ordre divise $${f}$. On calcule $${a}^{${k}} \equiv 1 \pmod{${n}}$, alors que ${checks} modulo $${n}$ : aucun diviseur strict de $${k}$ ne convient. L'ordre est $${k}$.`, k);
        },
        /** x² = 1 dans Z/nZ */
        racinesUnite() {
          const e2 = R(0, 5), odd = U.pickDistinct([3, 5, 7, 9, 11, 13, 25], R(1, 3)).filter((x, i, l) => !(x === 9 && l.includes(3)) && !(x === 25 && l.includes(5)));
          const n = odd.reduce((x, y) => x * y, 1) * Math.pow(2, e2);
          const c2 = e2 <= 1 ? 1 : e2 === 2 ? 2 : 4;
          const v = c2 * Math.pow(2, odd.length);
          return ask(id, t, 'Solutions d\'une équation quadratique modulo n', 'Utiliser le théorème chinois',
            r`Combien l'équation $x^2 = 1$ a-t-elle de solutions dans $\mathbb{Z}/${n}\mathbb{Z}$ ?`,
            `$${v}$`, ['$2$', `$${v * 2}$`, `$${v / 2}$`, `$${factorize(n).length}$`],
            r`Décomposez $${n}$ en produit de puissances de nombres premiers.`,
            r`Modulo $p^\alpha$ avec $p$ impair, il y a deux solutions. Le cas des puissances de $2$ est particulier.`,
            r`$${n} = ${texFactors(factorize(n))}$. Modulo chaque puissance d'un nombre premier impair, l'équation a $2$ solutions${e2 ? r` ; modulo $${Math.pow(2, e2)}$, elle en a ${c2 === 1 ? 'une seule' : `$${c2}$`}` : ''}. Le théorème chinois donne $${c2 > 1 ? r`${c2} \times ` : ''}${odd.length > 1 ? `2^{${odd.length}} = ${v}` : c2 > 1 ? `2 = ${v}` : '2'}$ solutions.`, v);
        },
        /** Déchiffrement RSA */
        rsa() {
          let p, q, e, f;
          do { p = pick([3, 5, 7, 11, 13]); q = pick([5, 7, 11, 13, 17, 19]); e = pick([3, 5, 7, 11]); f = (p - 1) * (q - 1); } while (p >= q || U.gcd(e, f) !== 1 || p * q > 150 || e >= f || (e - 1) % U.lcm(p - 1, q - 1) === 0); // sinon m^e = m pour tout m
          const n = p * q, d = invmod(e, f);
          let m, c;
          do { m = R(2, n - 2); c = powmod(m, e, n); } while (c === m);
          return ask(id, t, 'Déchiffrer un message RSA', 'Appliquer le chiffrement RSA',
            r`On utilise le chiffrement RSA avec la clé publique $(n, e) = (${n} ; ${e})$. Quel est le message $m \in \{0, \dots, ${n - 1}\}$ dont le chiffré, $m^{${e}} \bmod ${n}$, est $${c}$ ?`,
            `$${m}$`, [`$${n - m}$`, `$${mod(c * d, n)}$`, `$${powmod(c, e, n)}$`, `$${mod(m + 1, n)}$`],
            r`Factorisez $${n}$, puis calculez $\varphi(${n})$.`,
            r`$${n} = ${p} \times ${q}$ et $\varphi(${n}) = ${f}$. Cherchez l'inverse de $${e}$ modulo $${f}$.`,
            r`$${n} = ${p} \times ${q}$, donc $\varphi(${n}) = ${p - 1} \times ${q - 1} = ${f}$. L'inverse de $${e}$ modulo $${f}$ est $d = ${d}$, car $${e} \times ${d} = ${e * d} = ${(e * d - 1) / f} \times ${f} + 1$. On déchiffre : $m \equiv ${c}^{${d}} \equiv ${m} \pmod{${n}}$. Le calcul se fait modulo $${p}$ et modulo $${q}$, puis par le théorème chinois.`, m);
        },
        /** Exposant du groupe des inversibles */
        exposant() {
          const parts = U.pickDistinct([[8, 2], [16, 4], [3, 2], [5, 4], [7, 6], [9, 6], [11, 10], [13, 12], [17, 16], [19, 18], [25, 20], [31, 30]], R(2, 3))
            .filter(([x], i, l) => !l.slice(0, i).some(([y]) => U.gcd(x, y) > 1)).sort((x, y) => x[0] - y[0]);
          const n = parts.reduce((x, [y]) => x * y, 1), v = parts.reduce((x, [, y]) => U.lcm(x, y), 1), f = phi(n);
          return ask(id, t, 'Exposant du groupe des inversibles', 'Déterminer la structure du groupe des inversibles',
            r`Quel est le plus petit entier $k \geq 1$ tel que $a^k \equiv 1 \pmod{${n}}$ pour **tout** entier $a$ premier avec $${n}$ ?`,
            `$${v}$`, [`$${f}$`, `$${v * 2}$`, `$${n - 1}$`, `$${v / 2}$`],
            r`Décrivez $(\mathbb{Z}/${n}\mathbb{Z})^\times$ à l'aide du théorème chinois.`,
            r`L'exposant d'un produit de groupes est le PPCM des exposants. Attention aux puissances de $2$ : $(\mathbb{Z}/2^\alpha\mathbb{Z})^\times$ est d'exposant $2^{\alpha-2}$ pour $\alpha \geq 3$.`,
            r`$${n} = ${texFactors(factorize(n))}$. ${parts.map(([x, y]) => r`$(\mathbb{Z}/${x}\mathbb{Z})^\times$ est d'exposant $${y}$`).join(' ; ')}. ${parts.length > 1 ? r`Le PPCM est $${v}$` : r`L'exposant cherché est $${v}$`}, alors que $\varphi(${n}) = ${f}$.`, v);
        },
        /** Nombre de représentations comme somme de deux carrés */
        deuxCarres() {
          const base = U.pickDistinct([5, 13, 17, 29, 37], R(1, 2));
          const f = base.map((p) => [p, p === 5 ? R(1, 3) : p === 13 ? R(1, 2) : 1]);
          let n = f.reduce((x, [p, v]) => x * Math.pow(p, v), 1);
          n *= pick([1, 1, 2, 4, 8]);
          const extra = pick([1, 1, 9, 9, 3, 7]);
          if (n * extra <= 6000) n *= extra;
          const fac = factorize(n);
          const bad = fac.find(([p, v]) => p % 4 === 3 && v % 2);
          const ones = fac.filter(([p]) => p % 4 === 1);
          const v = bad ? 0 : 4 * ones.reduce((x, [, y]) => x * (y + 1), 1);
          return ask(id, t, 'Représentations par une somme de deux carrés', 'Exploiter les entiers de Gauss',
            r`Combien y a-t-il de couples $(a, b) \in \mathbb{Z}^2$ tels que $a^2 + b^2 = ${n}$ ?`,
            `$${v}$`, [`$${bad ? 8 : 0}$`, `$${v / 4 || 4}$`, `$${v * 2 || 12}$`, `$${v / 2 || 2}$`],
            r`Décomposez $${n}$ en facteurs premiers et regardez leurs classes modulo $4$.`,
            r`Il s'agit de compter les entiers de Gauss de norme $${n}$, à l'aide de la factorialité de $\mathbb{Z}[i]$.`,
            r`$${n} = ${texFactors(fac)}$. ${bad ? r`Le nombre premier $${bad[0]} \equiv 3 \pmod 4$ y figure avec un exposant impair : $${n}$ n'est pas somme de deux carrés. La réponse est $0$.`
              : r`Les facteurs premiers congrus à $3$ modulo $4$ ont un exposant pair, donc $${n}$ est somme de deux carrés. Un entier de Gauss de norme $${n}$ est déterminé par un inversible ($4$ choix) et, pour chaque $p \equiv 1 \pmod 4$, par la répartition de $v_p(${n})$ facteurs entre deux irréductibles conjugués. On obtient $4 \times ${ones.map(([, y]) => `(${y} + 1)`).join(r` \times `)} = ${v}$.`}`, v);
        },
        /** Nombre d'idéaux de Z[i]/(n) */
        idealsGauss() {
          const n = pick([2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 14, 15, 17, 18, 20, 21, 24, 25, 26, 28, 29, 30, 34, 35, 36, 39, 40, 45, 50, 52, 60, 65]);
          const fac = factorize(n);
          const cnt = ([p, v]) => (p === 2 ? 2 * v + 1 : p % 4 === 1 ? (v + 1) * (v + 1) : v + 1);
          const v = fac.reduce((x, y) => x * cnt(y), 1);
          const why = ([p, e]) => (p === 2 ? r`$2 = -i(1+i)^2$, donc l'exposant de $1 + i$ dans $${n}$ est $${2 * e}$ : $${2 * e + 1}$ choix`
            : p % 4 === 1 ? r`$${p}$ est le produit de deux irréductibles conjugués non associés, d'exposant $${e}$ chacun : $${(e + 1) * (e + 1)}$ choix`
              : r`$${p}$ est irréductible, d'exposant $${e}$ : $${e + 1}$ choix`);
          return ask(id, t, 'Compter les idéaux d\'un quotient', 'Exploiter les entiers de Gauss',
            r`Combien l'anneau $\mathbb{Z}[i]/(${n})$ a-t-il d'idéaux ?`,
            `$${v}$`, [`$${divisors(n).length}$`, `$${v + 1}$`, `$${n * n}$`, `$${fac.length + 1}$`],
            r`$\mathbb{Z}[i]$ est principal : les idéaux du quotient correspondent aux diviseurs de $${n}$ dans $\mathbb{Z}[i]$, à un inversible près.`,
            r`Décomposez chaque facteur premier de $${n} = ${texFactors(fac)}$ dans $\mathbb{Z}[i]$.`,
            r`On compte les diviseurs de $${n} = ${texFactors(fac)}$ dans $\mathbb{Z}[i]$, à un inversible près. ${fac.map(why).join(' ; ')}. ${fac.length > 1 ? r`Au total, $${fac.map(cnt).join(r` \times `)} = ${v}$ idéaux.` : r`Il y a donc $${v}$ idéaux.`}`, v);
        }
      };
      const byTier = {
        1: ['congruences', 'equationLineaire', 'inverse', 'morphismes'],
        2: ['congruences', 'ordre', 'racinesUnite', 'rsa'],
        3: ['exposant', 'deuxCarres', 'ordre', 'rsa'],
        4: ['idealsGauss', 'deuxCarres', 'exposant']
      };
      return fam[pick(byTier[t])]();
    },

    /** Polynômes et fractions rationnelles */
    'agreg-06'(t, id) {
      const fam = {
        /** Sommes de puissances des racines d'un polynôme de degré 3 */
        newton() {
          const s1 = R(-3, 3), s2 = NZ(-5, 5), s3 = NZ(-5, 5);
          const k = { 1: R(2, 3), 2: R(3, 4), 3: R(4, 5), 4: R(5, 6) }[t];
          const s = [3, s1, s1 * s1 - 2 * s2];
          for (let i = 3; i <= k; i++) s.push(s1 * s[i - 1] - s2 * s[i - 2] + s3 * s[i - 3]);
          const v = s[k];
          /** Même calcul avec une erreur : signe devant sigma_2, signe de sigma_3, ou s_0 faux */
          const avec = (e2, e3, s0) => { const z = [s0, s1, s1 * s1 - 2 * e2]; for (let i = 3; i <= k; i++) z.push(s1 * z[i - 1] - e2 * z[i - 2] + e3 * z[i - 3]); return `$${z[k]}$`; };
          return ask(id, t, 'Somme de puissances des racines', 'Exprimer une fonction symétrique des racines',
            r`Soit $x_1, x_2, x_3$ les racines complexes, répétées selon leur multiplicité, de $P = ${U.polyX([1, -s1, s2, -s3], 'X')}$. Calculez $x_1^{${k}} + x_2^{${k}} + x_3^{${k}}$.`,
            `$${v}$`, [[`$${Math.pow(s1, k)}$`, r`C'est $(x_1 + x_2 + x_3)^{${k}}$ : la puissance d'une somme n'est pas la somme des puissances.`],
              [avec(-s2, s3, 3), r`Reprenez le signe devant $\sigma_2$ : $x_1^2 + x_2^2 + x_3^2 = \sigma_1^2 - 2\sigma_2$, et ce signe revient dans la récurrence.`],
              [avec(s2, -s3, 3), r`Reprenez le signe de $\sigma_3$ : pour un polynôme unitaire de degré $3$, le terme constant est $-x_1x_2x_3$.`],
              [avec(s2, s3, 1), r`Dans la récurrence, la somme des puissances d'exposant $0$ compte les racines : combien y en a-t-il ?`],
              [`$${-v}$`, r`Reprenez les signes : le coefficient de $X^2$ est $-(x_1 + x_2 + x_3)$ et le terme constant est $-x_1x_2x_3$.`]],
            r`Lisez les fonctions symétriques élémentaires sur les coefficients, en faisant attention aux signes.`,
            r`$\sigma_1 = ${s1}$, $\sigma_2 = ${s2}$, $\sigma_3 = ${s3}$. ${k === 2 ? r`Développez $\sigma_1^2$.` : r`Sommez les égalités $x_i^{m} = \sigma_1x_i^{m-1} - \sigma_2x_i^{m-2} + \sigma_3x_i^{m-3}$.`}`,
            r`$\sigma_1 = ${s1}$, $\sigma_2 = ${s2}$, $\sigma_3 = ${s3}$. Notons $s_m$ la somme des puissances $m$-ièmes : $s_0 = 3$, $s_1 = ${s1}$, $s_2 = \sigma_1^2 - 2\sigma_2 = ${s[2]}$${k > 2 ? r`, puis $s_m = \sigma_1s_{m-1} - \sigma_2s_{m-2} + \sigma_3s_{m-3}$ pour $m \geq 3$, d'où ${s.slice(3).map((x, i) => `$s_${i + 3} = ${x}$`).join(', ')}` : ''}. La réponse est $${v}$.`, v);
        },
        /** Ordre de multiplicité d'une racine */
        multiplicite() {
          const a = pick([-2, -1, 1, 2]), m = R(1, 4);
          let Q;
          do { Q = Math.random() < 0.5 ? [1, R(-3, 3)] : [1, R(-2, 2), R(-3, 3)]; } while (evalPoly(Q, a) === 0);
          let P = Q;
          for (let i = 0; i < m; i++) P = mulPoly(P, [1, -a]);
          return ask(id, t, 'Multiplicité d\'une racine donnée', 'Déterminer un ordre de multiplicité',
            r`Quel est l'ordre de multiplicité de la racine $${a}$ du polynôme $P = ${U.polyX(P, 'X')}$ ?`,
            `$${m}$`, ['$1$', '$2$', '$3$', '$4$', '$5$'],
            r`Évaluez $P$ et ses dérivées successives en $${a}$, ou divisez plusieurs fois par $${lin(a).replace(/^\(|\)$/g, '')}$.`,
            r`Avec l'algorithme de Horner, on enchaîne facilement les divisions par $${lin(a).replace(/^\(|\)$/g, '')}$ jusqu'à obtenir un reste non nul.`,
            r`En divisant ${m === 1 ? 'une' : `$${m}$`} fois par $${lin(a).replace(/^\(|\)$/g, '')}$, on trouve $P = ${m === 1 ? lin(a) : `${lin(a)}^{${m}}`}Q$ avec $Q = ${U.polyX(Q, 'X')}$, et $Q(${a}) = ${evalPoly(Q, a)} \neq 0$. La multiplicité est $${m}$.`, m);
        },
        /** Coefficient d'un pôle simple */
        elementsSimples() {
          const [a, b, c] = U.pickDistinct([-3, -2, -1, 0, 1, 2, 3], 3);
          let u, w;
          do { u = NZ(-4, 4); w = R(-5, 5); } while ([a, b, c].some((x) => u * x + w === 0));
          const num = u * a + w, den = (a - b) * (a - c);
          const pole = a === 0 ? 'X' : `X ${U.formatSign(-a)}`;
          const others = [b, c].map((x) => U.paren(a - x)).join(r` \times `);
          return ask(id, t, 'Coefficient d\'un élément simple', 'Décomposer une fraction rationnelle',
            r`On décompose $F = \dfrac{${U.polyX([u, w], 'X')}}{${[a, b, c].slice().sort((x, y) => x - y).map(lin).join('')}}$ en éléments simples sur $\mathbb{Q}$. Quel est le coefficient de $\dfrac{1}{${pole}}$ ?`,
            `$${U.frac(num, den)}$`, [`$${U.frac(-num, den)}$`, `$${num}$`, `$${U.frac(num, (a - b) * (c - a))}$`, `$${U.frac(den, num)}$`, `$${U.frac(num + den, den)}$`],
            r`Le pôle $${a}$ est simple : que se passe-t-il si l'on multiplie $F$ par $${pole}$ ?`,
            r`Après multiplication par $${pole}$, on remplace $X$ par $${a}$.`,
            r`On multiplie $F$ par $${pole}$, puis on évalue en $${a}$ : le numérateur vaut $${num}$ et les deux facteurs restants valent $${a - b}$ et $${a - c}$. Le coefficient est $\dfrac{${num}}{${others}} = ${U.frac(num, den)}$.`, ratio(num, den));
        },
        /** Nombre de facteurs irréductibles de X^n - 1 ou X^n + 1 sur Q */
        facteursXn() {
          const plus = t >= 3;
          const n = plus ? R(4, 48) : R(6, 64);
          const divs = plus ? divisors(2 * n).filter((d) => n % d !== 0) : divisors(n);
          const v = divs.length;
          return ask(id, t, 'Nombre de facteurs irréductibles sur les rationnels', 'Utiliser les polynômes cyclotomiques',
            r`Combien de facteurs irréductibles unitaires la décomposition de $X^{${n}} ${plus ? '+' : '-'} 1$ dans $\mathbb{Q}[X]$ comporte-t-elle ?`,
            `$${v}$`, [[`$${n}$`, r`C'est le degré, donc le nombre de facteurs sur $\mathbb{C}$. Sur $\mathbb{Q}$, plusieurs racines se regroupent dans un même facteur.`],
              [`$${phi(n)}$`, r`C'est $\varphi(${n})$, le degré du polynôme cyclotomique $\Phi_{${n}}$ : un degré, et non un nombre de facteurs.`],
              plus ? [`$${divisors(2 * n).length}$`, r`C'est le nombre de facteurs de $X^{${2 * n}} - 1$ : tous ne divisent pas $X^{${n}} + 1$.`] : [`$${v - 1}$`, r`Il manque un facteur : avez-vous compté tous les diviseurs de $${n}$, y compris $1$ et $${n}$ ?`],
              plus ? [`$${divisors(n).length}$`, r`C'est le nombre de facteurs de $X^{${n}} - 1$, et non de $X^{${n}} + 1$.`] : ['$2$', r`La factorisation par $X - 1$ donne deux facteurs, mais le second se décompose encore.`],
              [`$${plus ? Math.ceil(n / 2) : Math.floor(n / 2) + 1}$`, r`C'est le nombre de facteurs sur $\mathbb{R}$. Les trinômes obtenus sont-ils tous à coefficients rationnels ?`]],
            plus ? r`$X^{${n}} + 1 = \dfrac{X^{${2 * n}} - 1}{X^{${n}} - 1}$.` : r`Classez les racines de $X^{${n}} - 1$ selon leur ordre.`,
            plus ? r`On obtient le produit des $\Phi_d$ pour $d$ divisant $${2 * n}$ mais ne divisant pas $${n}$.` : r`$X^{${n}} - 1 = \prod_{d \mid ${n}}\Phi_d$ et chaque $\Phi_d$ est irréductible sur $\mathbb{Q}$.`,
            r`${plus ? r`$X^{${n}} + 1 = \frac{X^{${2 * n}} - 1}{X^{${n}} - 1}$ est le produit des $\Phi_d$ pour $d$ divisant $${2 * n}$ sans diviser $${n}$` : r`$X^{${n}} - 1$ est le produit des $\Phi_d$ pour $d$ divisant $${n}$`}, et ces polynômes sont irréductibles et distincts. Ici $d \in \{${divs.join(' ; ')}\}$ : il y a $${v}$ facteur${v > 1 ? 's' : ''}.`, v);
        },
        /** Valeur de Phi_n en un entier */
        valeurCyclotomique() {
          let n, a, P, v;
          do { n = pick([3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 15, 16, 18, 20, 24]); a = pick([-3, -2, -1, 1, 2, 3, 4, 5, 10]); P = cyclotomic(n); v = evalPoly(P, a); } while (Math.abs(v) > 20000);
          return ask(id, t, 'Valeur d\'un polynôme cyclotomique', 'Utiliser les polynômes cyclotomiques',
            r`Calculez $\Phi_{${n}}(${a})$, où $\Phi_{${n}}$ désigne le polynôme cyclotomique d'indice $${n}$.`,
            `$${v}$`, [`$${v + 2}$`, `$${Math.abs(a) < 2 ? 0 : v - a}$`, `$${evalPoly(P, -a)}$`, `$${v + n}$`],
            r`Déterminez d'abord $\Phi_{${n}}$ : son degré est $\varphi(${n}) = ${phi(n)}$.`,
            r`Utilisez $X^{${n}} - 1 = \prod_{d \mid ${n}}\Phi_d$, ou une réduction du type $\Phi_{np}(X) = \Phi_n(X^p)$ quand $p$ divise $n$.`,
            r`En divisant $X^{${n}} - 1$ par le produit des $\Phi_d$ pour $d$ diviseur strict de $${n}$, on trouve $\Phi_{${n}} = ${U.polyX(P, 'X')}$. Donc $\Phi_{${n}}(${a}) = ${v}$.`, v);
        },
        /** Nombre premier pour le critère d'Eisenstein */
        eisenstein() {
          const primes = [2, 3, 5, 7, 11, 13];
          const works = (P, p) => P[0] % p !== 0 && P.slice(1).every((c) => c % p === 0) && P[P.length - 1] % (p * p) !== 0;
          let P, p;
          do {
            p = pick([2, 3, 5, 7]);
            const deg = R(3, 5);
            const lead = pick([1, 1, 2, 3, 4, 5, 9]);
            P = [lead].concat(Array.from({ length: deg - 1 }, () => p * R(-4, 4)), [p * NZ(-15, 15)]);
          } while (P.slice(1, -1).filter((c) => c).length < 2 || primes.filter((x) => works(P, x)).length !== 1 || !works(P, p));
          return ask(id, t, 'Nombre premier du critère d\'Eisenstein', 'Montrer qu\'un polynôme est irréductible sur Q',
            r`Pour quel nombre premier $p$ le critère d'Eisenstein s'applique-t-il directement au polynôme $P = ${U.polyX(P, 'X')}$ ?`,
            `$${p}$`, primes.filter((x) => x !== p).map((x) => `$${x}$`),
            r`Le nombre $p$ divise tous les coefficients sauf le coefficient dominant.`,
            r`Vérifiez aussi que $p^2$ ne divise pas le terme constant $${P[P.length - 1]}$.`,
            r`$p = ${p}$ ne divise pas le coefficient dominant $${P[0]}$, divise tous les autres coefficients, et $${p * p}$ ne divise pas $${P[P.length - 1]}$. Aucun autre nombre premier ne remplit ces trois conditions. Le polynôme est donc irréductible sur $\mathbb{Q}$, avec $p = ${p}$.`, p);
        },
        /** Discriminant de X^3 + pX + q */
        discriminant() {
          const p = NZ(-9, 9), q = NZ(-9, 9);
          const v = -4 * p * p * p - 27 * q * q;
          return ask(id, t, 'Discriminant d\'un polynôme de degré trois', 'Exprimer une fonction symétrique des racines',
            r`Le discriminant d'un polynôme unitaire de degré $3$, de racines complexes $x_1, x_2, x_3$, est $\Delta = (x_1 - x_2)^2(x_1 - x_3)^2(x_2 - x_3)^2$. Calculez celui de $${U.polyX([1, 0, p, q], 'X')}$.`,
            `$${v}$`, [`$${-v}$`, `$${4 * p * p * p - 27 * q * q}$`, `$${-4 * p * p * p + 27 * q * q}$`, `$${p * p - 4 * q}$`],
            r`Pour $P = (X - x_1)(X - x_2)(X - x_3)$, on a $P'(x_1) = (x_1 - x_2)(x_1 - x_3)$.`,
            r`$\Delta = -P'(x_1)P'(x_2)P'(x_3)$, ce qui mène à la formule $-4p^3 - 27q^2$ pour $X^3 + pX + q$.`,
            r`Pour $X^3 + pX + q$, $\Delta = -P'(x_1)P'(x_2)P'(x_3) = -4p^3 - 27q^2$. Avec $p = ${p}$ et $q = ${q}$ : $-4 \times ${U.paren(p * p * p)} - 27 \times ${q * q} = ${v}$. ${v > 0 ? 'Il est strictement positif : les trois racines sont réelles et distinctes.' : v < 0 ? 'Il est strictement négatif : une seule racine est réelle.' : 'Il est nul : il y a une racine multiple.'}`, v);
        },
        /** Nombre de racines réelles distinctes d'un polynôme de degré trois : 1, 2 ou 3, choisi d'abord */
        racinesReelles() {
          const v = pick([1, 2, 3]), titre = 'Nombre de racines réelles d\'un polynôme de degré trois', but = 'Localiser les racines d\'un polynôme';
          const question = (P) => r`Combien le polynôme $${U.polyX(P, 'X')}$ a-t-il de racines réelles **distinctes** ?`;
          const choix = ['$0$', '$1$', '$2$', '$3$'];
          if (v !== 2 && Math.random() < 0.4) {
            let p, q, D;
            do { p = R(-14, 4); q = NZ(-20, 20); D = -4 * p * p * p - 27 * q * q; } while (D === 0 || p === 0 || (D > 0) !== (v === 3));
            return ask(id, t, titre, but, question([1, 0, p, q]), `$${v}$`, choix,
              r`Étudiez les variations, ou le signe du discriminant.`,
              p > 0 ? r`La dérivée $3X^2 + ${p}$ ne s'annule pas sur $\mathbb{R}$.` : r`Le discriminant de $X^3 + pX + q$ est $-4p^3 - 27q^2$.`,
              r`$\Delta = -4 \times ${U.paren(p)}^3 - 27 \times ${U.paren(q)}^2 = ${D}$. ${D > 0 ? r`Comme $\Delta > 0$, les racines sont réelles et distinctes : il y en a $3$.` : r`Comme $\Delta < 0$, deux racines sont complexes conjuguées non réelles : il y a $1$ racine réelle.`}`, v);
          }
          // Points critiques entiers a < b : P = X^3 - 3(a + b)/2 X^2 + 3ab X + c, avec P(a) maximum local et P(b) minimum local
          let a, b, c, P, A, B;
          do {
            a = R(-4, 3); b = R(a + 1, 4); c = R(-40, 40);
            const Q = [1, -3 * (a + b) / 2, 3 * a * b, 0];
            if ((a + b) % 2) { A = NaN; continue; }
            if (v === 2) c = -evalPoly(Q, pick([a, b]));
            P = [1, Q[1], Q[2], c]; A = evalPoly(P, a); B = evalPoly(P, b);
          } while (Number.isNaN(A) || (A * B === 0 ? 2 : A * B < 0 ? 3 : 1) !== v || Math.abs(c) > 60);
          const der = a === 0 || b !== 0 ? `${lin(a)}${lin(b)}` : `${lin(b)}${lin(a)}`;
          return ask(id, t, titre, but, question(P), `$${v}$`, choix,
            r`Étudiez les variations de la fonction polynôme associée.`,
            r`La dérivée est $3${der}$. Comparez à $0$ les valeurs du polynôme en $${a}$ et en $${b}$.`,
            r`Notons $P$ ce polynôme. $P' = 3${der}$ : $P$ croît sur $]-\infty ; ${a}]$, décroît sur $[${a} ; ${b}]$, puis croît sur $[${b} ; +\infty[$. Le maximum local est $P(${a}) = ${A}$ et le minimum local est $P(${b}) = ${B}$. ${v === 3 ? r`Le premier est strictement positif et le second strictement négatif : $P$ s'annule une fois sur chacun des trois intervalles, il a $3$ racines réelles distinctes.` : v === 1 ? r`Ils sont non nuls et de même signe : $P$ ne s'annule que sur ${A > 0 ? 'le premier' : 'le dernier'} intervalle, il a une seule racine réelle.` : r`$P$ et $P'$ s'annulent en $${A === 0 ? a : b}$, qui est donc une racine double. $P$ a une autre racine, simple : il a $2$ racines réelles distinctes.`}`, v);
        },
        /** Résultant avec un polynôme du second degré scindé */
        resultant() {
          let a, b, P;
          do {
            a = R(-3, 3); b = R(-3, 3);
            P = Math.random() < 0.5 ? [1, R(-3, 3), NZ(-5, 5)] : [1, R(-2, 2), R(-3, 3), NZ(-4, 4)];
          } while (a >= b || Math.abs(evalPoly(P, a) * evalPoly(P, b)) > 900);
          const pa = evalPoly(P, a), pb = evalPoly(P, b), v = pa * pb;
          return ask(id, t, 'Calcul d\'un résultant', 'Utiliser le résultant',
            r`Calculez le résultant (déterminant de la matrice de Sylvester) des polynômes $P = ${U.polyX(P, 'X')}$ et $Q = ${U.polyX([1, -a - b, a * b], 'X')}$.`,
            `$${v}$`, [`$${v === 0 ? 1 : 0}$`, `$${-v || 2}$`, `$${pa + pb}$`, `$${v + pa}$`, `$${v + 1}$`],
            r`Le résultant s'exprime à l'aide des valeurs de l'un des polynômes en les racines de l'autre.`,
            r`$Q$ a deux racines entières. Comme $Q$ est unitaire de degré pair, le résultant est le produit des valeurs de $P$ en ces racines.`,
            r`$Q = ${lin(a)}${lin(b)}$ est unitaire de degré $2$ : le résultant est $P(${a})P(${b}) = ${U.paren(pa)} \times ${U.paren(pb)} = ${v}$. ${v === 0 ? 'Il est nul : les deux polynômes ont une racine commune.' : 'Il est non nul : les deux polynômes sont premiers entre eux.'}`, v);
        }
      };
      const byTier = {
        1: ['newton', 'multiplicite', 'elementsSimples', 'facteursXn'],
        2: ['newton', 'elementsSimples', 'valeurCyclotomique', 'eisenstein'],
        3: ['discriminant', 'racinesReelles', 'valeurCyclotomique', 'resultant'],
        4: ['resultant', 'racinesReelles', 'newton', 'facteursXn']
      };
      return fam[pick(byTier[t])]();
    },

    /** Extensions de corps et corps finis */
    'agreg-07'(t, id) {
      const SF = [2, 3, 5, 6, 7, 10, 11, 13, 14, 15, 21, 22];
      const legendre = (a, p) => (mod(a, p) === 0 ? 0 : Array.from({ length: p - 1 }, (_, i) => ((i + 1) * (i + 1)) % p).includes(mod(a, p)) ? 1 : -1);
      // accolades : sans elles, _polishQuestion retire les parenthèses, et le symbole devient une fraction
      const leg = (a, p) => r`\left({\frac{${a}}{${p}}}\right)`;
      const fam = {
        /** Nombre de sous-corps */
        sousCorps() {
          const p = pick([2, 3, 5, 7]), n = R(4, 60), D = divisors(n), v = D.length;
          return ask(id, t, 'Compter les sous-corps', 'Étudier les sous-corps d\'un corps fini',
            r`Combien le corps à $${p}^{${n}}$ éléments possède-t-il de sous-corps, lui-même compris ?`,
            `$${v}$`, [`$${n}$`, `$${v - 1 || 3}$`, `$${factorize(n).length}$`, `$${v + 1}$`],
            r`Un sous-corps a $${p}^d$ éléments. Quelles sont les valeurs possibles de $d$ ?`,
            r`Il existe un unique sous-corps à $${p}^d$ éléments pour chaque diviseur $d$ de $${n}$, et aucun autre.`,
            r`Si $k$ est un sous-corps à $${p}^d$ éléments, le corps est un $k$-espace vectoriel, donc $d$ divise $${n}$ ; et pour chaque diviseur il y a exactement un sous-corps. Les diviseurs de $${n}$ sont $${D.join(', ')}$ : il y a $${v}$ sous-corps.`, v);
        },
        /** Solutions de x^k = 1 dans F_q */
        racinesPuissance() {
          const [q, tex] = pick([[13, '13'], [16, '16'], [19, '19'], [25, '25'], [27, '27'], [31, '31'], [37, '37'], [49, '49'], [61, '61'], [64, '64'], [81, '81'], [121, '121'], [125, '125'], [128, '128']]);
          const k = R(3, 40), v = U.gcd(k, q - 1);
          return ask(id, t, 'Racines de l\'unité dans un corps fini', 'Calculer dans un corps fini',
            r`Combien l'équation $x^{${k}} = 1$ a-t-elle de solutions dans le corps $\mathbb{F}_{${tex}}$ ?`,
            `$${v}$`, [`$${k}$`, '$1$', `$${q - 1}$`, `$${v + 1}$`],
            r`Quelle est la structure du groupe multiplicatif de $\mathbb{F}_{${tex}}$ ?`,
            r`Ce groupe est cyclique d'ordre $${q - 1}$.`,
            r`$\mathbb{F}_{${tex}}^\times$ est cyclique d'ordre $${q - 1}$. Dans un groupe cyclique d'ordre $N$, l'équation $x^k = 1$ a $k \wedge N$ solutions. Ici, $${k} \wedge ${q - 1} = ${v}$.`, v);
        },
        /** Générateurs du groupe multiplicatif */
        generateurs() {
          const q = pick([8, 9, 11, 13, 16, 17, 19, 23, 25, 27, 29, 31, 32, 37, 41, 43, 47, 49, 53, 61, 64, 81, 121, 125, 128]);
          const v = phi(q - 1);
          return ask(id, t, 'Générateurs du groupe multiplicatif', 'Calculer dans un corps fini',
            r`Combien le groupe multiplicatif du corps $\mathbb{F}_{${q}}$ possède-t-il de générateurs ?`,
            `$${v}$`, [`$${q - 1}$`, '$1$', `$${phi(q)}$`, `$${v + 1}$`],
            r`Ce groupe est cyclique : quel est son ordre ?`,
            r`Un groupe cyclique d'ordre $N$ a $\varphi(N)$ générateurs.`,
            r`$\mathbb{F}_{${q}}^\times$ est cyclique d'ordre $${q - 1} = ${texFactors(factorize(q - 1))}$. Il a donc $\varphi(${q - 1}) = ${v}$ générateurs.`, v);
        },
        /** Degré de Q(√a, √b, …) : rang choisi d'abord, puis des radicaux dépendants des premiers */
        multiquadratique() {
          let L, span, gens;
          const sf = (n) => factorize(n).reduce((x, [p, v]) => (v % 2 ? x * p : x), 1);
          const k = t === 1 ? pick([1, 2, 3]) : pick([1, 2, 2, 3, 3, 4, 4]);
          do {
            const n = t === 1 ? (k === 3 ? pick([3, 3, 4]) : R(Math.max(2, k), 3)) : Math.max(k, R(3, 4));
            const base = U.pickDistinct(SF, k);
            L = base.slice();
            while (L.length < n) {
              const s = base.filter(() => Math.random() < 0.6);
              L.push(sf((s.length ? s : [base[0]]).reduce((x, y) => x * y, 1)) * pick(k === 1 ? [4, 9, 16, 25] : [1, 1, 4, 9]));
            }
            if (k === 1 && Math.random() < 0.6) L[0] = base[0] * pick([4, 9, 16]);
            L = L.map((x) => [x, Math.random()]).sort((x, y) => x[1] - y[1]).map((x) => x[0]);
            // rang sur F_2 des vecteurs d'exposants (réduction par ou exclusif des parties sans facteur carré)
            span = [1]; gens = [];
            L.forEach((x) => { const s = sf(x); if (!span.includes(s)) { gens.push(x); span.slice().forEach((y) => span.push(sf(y * s))); } });
          } while (gens.length !== k || new Set(L).size < L.length || L.some((x) => x > 200 || Number.isInteger(Math.sqrt(x))));
          const v = span.length;
          const dep = L.filter((x) => !gens.includes(x)), max = 2 ** L.length;
          const dit = (x) => (x > max ? r`Chaque racine carrée multiplie le degré par $1$ ou par $2$ : avec $${L.length}$ racines, il ne peut pas dépasser $${max}$.`
            : x > v ? r`Vous comptez trop de racines indépendantes : cherchez parmi ces nombres un produit qui soit le carré d'un rationnel.`
              : r`Une racine ne change rien au degré seulement si son radicande est, à un carré près, un produit des précédents. Recomptez les racines vraiment nouvelles.`);
          return ask(id, t, 'Degré d\'une extension multiquadratique', 'Calculer le degré d\'une extension',
            r`Quel est le degré sur $\mathbb{Q}$ du corps $\mathbb{Q}(${L.map((x) => r`\sqrt{${x}}`).join(', ')})$ ?`,
            `$${v}$`, [2, 4, 8, 16].filter((x) => x !== v).map((x) => [`$${x}$`, dit(x)]), // toujours en QCM : en saisie, 4 pour 2 ferait dire « il reste à prendre la racine carrée »
            r`Y a-t-il, à un carré près, une relation multiplicative entre les nombres sous les radicaux ?`,
            r`On adjoint les racines une par une : chacune multiplie le degré par $1$ ou par $2$, selon que le nombre est ou non un carré dans le corps précédent.`,
            r`Le degré est $2^k$, où $k$ est le nombre de générateurs indépendants modulo les carrés de $\mathbb{Q}$. ${dep.length ? r`Ici, ${dep.map((x) => r`$\sqrt{${x}}$`).join(' et ')} ${dep.length > 1 ? 'sont des produits' : 'est un produit'} de racines déjà adjointes et ${dep.length > 1 ? 'de rationnels' : 'd\'un rationnel'} : il reste $${gens.map((x) => r`\sqrt{${x}}`).join(', ')}$.` : r`Aucun produit de plusieurs de ces nombres n'est un carré de $\mathbb{Q}$ : ils sont tous indépendants.`} Le degré est $2^{${gens.length}} = ${v}$.`, null);
        },
        /** Inverse dans F_p(θ), θ² = d */
        inverseRupture() {
          const p = pick([5, 7, 11, 13]);
          let d;
          do d = R(2, p - 1); while (legendre(d, p) !== -1);
          const a = R(1, p - 1), b = R(1, p - 1);
          const N = mod(a * a - d * b * b, p), iN = invmod(N, p), u = mod(a * iN, p), w = mod(-b * iN, p);
          const bt = b === 1 ? r`\theta` : r`${b}\theta`;
          return ask(id, t, 'Inverse dans un corps de rupture', 'Calculer dans un corps fini',
            r`Le polynôme $X^2 - ${d}$ est irréductible sur $\mathbb{F}_{${p}}$. Soit $\theta$ l'une de ses racines. On écrit $(${a} + ${bt})^{-1} = u + v\theta$ avec $u, v \in \{0, \dots, ${p - 1}\}$. Que vaut $u$ ?`,
            `$${u}$`, [[`$${w}$`, r`C'est $v$, le coefficient de $\theta$ : l'énoncé demande $u$.`],
              [`$${mod(-u, p)}$`, r`Reprenez le signe du produit de $${a} + ${bt}$ par sa quantité conjuguée : on retranche $(${bt})^2$ à $${a}^2$, et non l'inverse.`],
              [`$${invmod(a, p)}$`, r`C'est l'inverse de $${a}$ seul : l'inverse d'une somme n'est pas la somme des inverses.`],
              mod(a * a + d * b * b, p) ? [`$${mod(a * invmod(mod(a * a + d * b * b, p), p), p)}$`, r`Vous avez calculé $${a}^2 + ${d} \times ${b}^2$ : le produit par la quantité conjuguée donne une différence de deux carrés.`] : '',
              [`$${mod(a * N, p)}$`, r`Vous avez multiplié par $(${a} + ${bt})(${a} - ${bt})$ : c'est son inverse dans $\mathbb{F}_{${p}}$ qu'il faut utiliser.`]],
            r`Multipliez par la quantité conjuguée $${a} - ${bt}$.`,
            r`$(${a} + ${bt})(${a} - ${bt}) = ${a * a} - ${d * b * b} \equiv ${N} \pmod{${p}}$, qu'il reste à inverser dans $\mathbb{F}_{${p}}$.`,
            r`$(${a} + ${bt})(${a} - ${bt}) = ${a * a} - ${b * b} \times ${d} = ${N}$ dans $\mathbb{F}_{${p}}$, et l'inverse de $${N}$ est $${iN}$. Donc $(${a} + ${bt})^{-1} = ${iN}(${a} - ${bt}) = ${u} + ${w}\theta$, et $u = ${u}$.`, u);
        },
        /** Polynôme minimal de √a + √b */
        sommeRadicaux() {
          const [a, b] = U.pickDistinct(SF, 2).sort((x, y) => x - y);
          const B = -2 * (a + b), C = (a - b) * (a - b);
          const askC = Math.random() < 0.5;
          const v = askC ? C : B;
          return ask(id, t, 'Polynôme minimal d\'une somme de deux radicaux', 'Déterminer un polynôme minimal',
            r`Le polynôme minimal de $\sqrt{${a}} + \sqrt{${b}}$ sur $\mathbb{Q}$ s'écrit $X^4 + sX^2 + p$. Que vaut $${askC ? 'p' : 's'}$ ?`,
            `$${v}$`, [`$${-v}$`, `$${askC ? B : C}$`, `$${a * b}$`, `$${a + b}$`],
            r`Élevez $\alpha = \sqrt{${a}} + \sqrt{${b}}$ au carré, puis isolez le radical restant.`,
            r`$\alpha^2 - ${a + b} = 2\sqrt{${a * b}}$.`,
            r`$\alpha^2 = ${a + b} + 2\sqrt{${a * b}}$, donc $(\alpha^2 - ${a + b})^2 = ${4 * a * b}$ et $\alpha^4 - ${2 * (a + b)}\alpha^2 + ${C} = 0$. Le degré est bien $4$, car $${a}$, $${b}$ et $${a * b}$ ne sont pas des carrés de $\mathbb{Q}$. Donc $${askC ? 'p' : 's'} = ${v}$.`, v);
        },
        /** Symbole de Legendre par réciprocité ; toujours en QCM : en saisie, « bonne au signe près » donnerait la réponse */
        legendreSymbole() {
          const p = pick([29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97, 101, 103, 107, 109, 113, 127, 131, 137, 139, 149, 151]);
          const vise = pick([1, 1, 1, -1, -1, -1, 0, 0]);
          let a, b;
          do {
            b = vise ? R(5, p - 1) : 0;
            a = vise ? b + p * pick([0, 0, R(1, 6), R(1, 6), R(1, 6)]) : p * R(2, 9);
          } while (vise && (Number.isInteger(Math.sqrt(b)) || legendre(b, p) !== vise));
          const red = a >= p ? r`$${a} = ${Math.floor(a / p)} \times ${p}${b ? ` + ${b}` : ''}$` : '';
          const reduire = r`Un symbole de Legendre est non nul si et seulement si $${p}$ ne divise pas $${a}$. Effectuez la division euclidienne.`;
          const euler = [`$${p - 1}$`, r`Le critère d'Euler donne une classe modulo $${p}$. Le symbole est, parmi les trois valeurs rappelées dans l'énoncé, l'entier de cette classe.`];
          if (!vise) {
            return ask(id, t, 'Symbole de Legendre', 'Utiliser la réciprocité quadratique',
              r`Calculez le symbole de Legendre $${leg(a, p)}$, où $${p}$ est premier. Il vaut $0$ si $${p}$ divise $${a}$ ; sinon, il vaut $1$ si $${a}$ est un carré modulo $${p}$, et $-1$ dans le cas contraire.`,
              '$0$', [['$1$', reduire], ['$-1$', reduire], euler],
              r`Le symbole ne dépend que de la classe de $${a}$ modulo $${p}$ : commencez par réduire.`,
              r`Effectuez la division euclidienne de $${a}$ par $${p}$.`,
              r`${red} : $${p}$ divise $${a}$, donc $${leg(a, p)} = 0$.`, null);
          }
          const fac = factorize(b).filter(([, e]) => e % 2);
          const v = fac.reduce((x, [l]) => x * legendre(l, p), 1);
          const why = ([l]) => {
            if (l === 2) return r`$${leg(2, p)} = ${legendre(2, p)}$, car $${p} \equiv ${p % 8} \pmod 8$`;
            const neg = l % 4 === 3 && p % 4 === 3;
            return r`$${leg(l, p)} = ${neg ? '-' : ''}${leg(p, l)} = ${neg ? '-' : ''}${leg(p % l, l)} = ${legendre(l, p)}$, car $${p % l}$ ${legendre(p, l) === 1 ? 'est' : 'n\'est pas'} un carré modulo $${l}$`;
          };
          return ask(id, t, 'Symbole de Legendre', 'Utiliser la réciprocité quadratique',
            r`Calculez le symbole de Legendre $${leg(a, p)}$, où $${p}$ est premier. Il vaut $0$ si $${p}$ divise $${a}$ ; sinon, il vaut $1$ si $${a}$ est un carré modulo $${p}$, et $-1$ dans le cas contraire.`,
            `$${v}$`, [[`$${-v}$`, r`Reprenez les signes un par un : pour le facteur $2$, regardez $${p}$ modulo $8$ ; la réciprocité change le signe seulement si les deux nombres premiers sont congrus à $3$ modulo $4$.`], ['$0$', reduire], euler],
            red ? r`Le symbole ne dépend que de la classe de $${a}$ modulo $${p}$ : commencez par réduire.` : r`Commencez par savoir si $${a}$ est premier ; sinon, utilisez la multiplicativité du symbole.`,
            r`${red ? r`Le reste de $${a}$ modulo $${p}$ est $${b}$. ` : ''}${fac.some(([l]) => l === 2) ? r`Pour le facteur $2$, regardez $${p}$ modulo $8$. ` : ''}${fac.some(([l]) => l !== 2) ? r`Appliquez la loi de réciprocité quadratique à chaque facteur premier impair d'exposant impair${red ? r` de $${b}$` : ''}. Le signe change seulement si les deux nombres premiers sont congrus à $3$ modulo $4$.` : ''}`,
            r`${red ? r`${red}, donc $${leg(a, p)} = ${leg(b, p)}$. ` : ''}${factorize(b).length === 1 && factorize(b)[0][1] === 1 ? r`$${b}$ est premier.` : r`$${b} = ${texFactors(factorize(b))}$${factorize(b).some(([, e]) => e % 2 === 0) ? ' ; un facteur d\'exposant pair ne compte pas' : ''}.`} ${fac.map(why).join(' ; ')}. ${fac.length > 1 ? 'Le produit donne' : 'Donc'} $${leg(a, p)} = ${v}$.`, null);
        },
        /** Nombre de polynômes irréductibles de degré n sur F_q */
        irreductibles() {
          let q, n;
          do { q = pick([2, 3, 4, 5, 7, 8, 9]); n = R(2, 10); } while (Math.pow(q, n) > 20000);
          const mu = (m) => { const f = factorize(m); return f.some(([, v]) => v > 1) ? 0 : f.length % 2 ? -1 : 1; };
          const D = divisors(n).reverse().filter((d) => mu(n / d) !== 0);
          const S = D.reduce((x, d) => x + mu(n / d) * Math.pow(q, d), 0), v = S / n;
          const sum = D.map((d, i) => `${mu(n / d) < 0 ? (i ? ' - ' : '-') : i ? ' + ' : ''}${q}${d > 1 ? `^{${d}}` : ''}`).join('');
          return ask(id, t, 'Compter les polynômes irréductibles sur un corps fini', 'Dénombrer des polynômes irréductibles',
            r`Combien y a-t-il de polynômes **unitaires** irréductibles de degré $${n}$ dans $\mathbb{F}_{${q}}[X]$ ?`,
            `$${v}$`, [`$${Math.pow(q, n)}$`, `$${S}$`, `$${Math.floor(Math.pow(q, n) / n) + (Math.floor(Math.pow(q, n) / n) === v ? 1 : 0)}$`, `$${v + 1}$`, `$${v + 2}$`],
            r`$X^{${q}^{${n}}} - X$ est le produit des polynômes unitaires irréductibles de degré divisant $${n}$.`,
            r`Comparez les degrés : $${q}^{${n}} = \sum_{d \mid ${n}}d\,I(d)$, puis inversez cette formule.`,
            r`La comparaison des degrés dans la factorisation de $X^{${q}^{${n}}} - X$ et l'inversion de Möbius donnent $I(${n}) = \frac{1}{${n}}\left(${sum}\right) = \frac{${S}}{${n}} = ${v}$.`, v);
        },
        /** Nombre de facteurs de Φ_n modulo p */
        facteursCyclo() {
          let n, p;
          do { n = pick([5, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 20, 21, 24, 25, 26, 28, 30, 31]); p = pick([2, 3, 5, 7, 11, 13, 17, 19]); } while (n % p === 0);
          const f = phi(n), k = order(p, n), v = f / k;
          return ask(id, t, 'Factoriser un polynôme cyclotomique sur un corps premier', 'Factoriser sur un corps fini',
            r`Combien de facteurs irréductibles la réduction modulo $${p}$ du polynôme cyclotomique $\Phi_{${n}}$ possède-t-elle dans $\mathbb{F}_{${p}}[X]$ ?`,
            `$${v}$`, [`$${k}$`, `$${f}$`, '$1$', `$${v * 2}$`, `$${v + 1}$`],
            r`Tous les facteurs irréductibles ont le même degré : le degré sur $\mathbb{F}_{${p}}$ d'un élément d'ordre $${n}$.`,
            r`Ce degré est l'ordre de $${p}$ dans $(\mathbb{Z}/${n}\mathbb{Z})^\times$.`,
            r`$${p}$ ne divise pas $${n}$, donc les racines de la réduction sont simples et d'ordre $${n}$. Une telle racine est dans $\mathbb{F}_{${p}^m}$ si et seulement si $${n}$ divise $${p}^m - 1$ : son degré est l'ordre de $${p}$ modulo $${n}$, soit $${k}$. Comme $\deg\Phi_{${n}} = ${f}$, il y a $\frac{${f}}{${k}} = ${v}$ facteur${v > 1 ? 's' : ''}.`, v);
        },
        /** Points d'une conique x² - dy² = c */
        conique() {
          const p = pick([5, 7, 11, 13, 17, 19, 23, 29, 31]);
          const d = R(2, p - 1), c = R(1, p - 1), e = legendre(d, p), v = p - e;
          return ask(id, t, 'Points d\'une conique sur un corps fini', 'Compter les carrés d\'un corps fini',
            r`Combien l'équation $x^2 - ${d}y^2 = ${c}$ a-t-elle de solutions $(x, y)$ dans $\mathbb{F}_{${p}}^2$ ?`,
            `$${v}$`, [`$${p + e}$`, `$${p}$`, `$${2 * p}$`, `$${(p + 1) / 2}$`],
            r`$${d}$ est-il un carré de $\mathbb{F}_{${p}}$ ?`,
            e === 1 ? r`$${d}$ est un carré : factorisez le premier membre.` : r`$${d}$ n'est pas un carré : le premier membre est $z^{${p + 1}}$ pour $z = x + y\delta \in \mathbb{F}_{${p * p}}$, avec $\delta^2 = ${d}$.`,
            e === 1 ? r`$${d}$ est un carré de $\mathbb{F}_{${p}}$ : avec $\delta^2 = ${d}$, l'équation s'écrit $(x - \delta y)(x + \delta y) = ${c}$. Le changement de variables est bijectif et $st = ${c}$ a $${p} - 1 = ${v}$ solutions.`
              : r`$${d}$ n'est pas un carré de $\mathbb{F}_{${p}}$ : avec $\delta^2 = ${d}$ dans $\mathbb{F}_{${p * p}}$, l'équation s'écrit $(x + y\delta)^{${p + 1}} = ${c}$. L'application $z \mapsto z^{${p + 1}}$ est un morphisme surjectif de $\mathbb{F}_{${p * p}}^\times$ sur $\mathbb{F}_{${p}}^\times$, de noyau de cardinal $${p + 1}$ : il y a $${v}$ solutions.`, v);
        }
      };
      const byTier = {
        1: ['sousCorps', 'racinesPuissance', 'generateurs', 'multiquadratique'],
        2: ['multiquadratique', 'inverseRupture', 'sommeRadicaux', 'legendreSymbole'],
        3: ['irreductibles', 'facteursCyclo', 'conique', 'inverseRupture'],
        4: ['irreductibles', 'facteursCyclo', 'conique', 'legendreSymbole']
      };
      return fam[pick(byTier[t])]();
    }
  };

  // Cumulable : en chargement par chapitre, chaque morceau n'apporte que ses propres chapitres
  const api = { AGREG_DEDICATED: Object.assign({}, window.MathsGenerators.AGREG_DEDICATED, DEDICATED) };
  Object.assign(window.MathsGenerators, api);
})();
