// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
gen_capes_10(t) {
    if (this._cp_static()) return null;
    const C = 'capes-10';
    const primes = [5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];
    const inv = (a, m) => { for (let x = 1; x < m; x++) if ((a * x) % m === 1) return x; return null; };
    if (t === 1 && this.randInt(0, 1)) {
      let ps; let es; let n;
      do {
        ps = this.pickDistinct([2, 3, 5, 7], this.randInt(2, 3)).sort((u, v) => u - v);
        es = ps.map(() => this.randInt(1, 3));
        n = ps.reduce((r, p, i) => r * p ** es[i], 1);
      } while (n > 2000);
      const cnt = es.reduce((r, e) => r * (e + 1), 1);
      return this.makeExact(C, 1, 'Nombre de diviseurs d\'un entier',
        'Exploiter la décomposition en facteurs premiers',
        `Combien l'entier $${n}$ possède-t-il de diviseurs positifs ?`,
        String(cnt),
        'Décompose l\'entier en produit de facteurs premiers.',
        'Si $n = \\prod p_i^{\\alpha_i}$, un diviseur positif est un produit $\\prod p_i^{\\beta_i}$ avec $0 \\le \\beta_i \\le \\alpha_i$ : compte les choix pour chaque exposant.',
        `$${n} = ${ps.map((p, i) => this.pow(String(p), es[i])).join(' \\times ')}$. Un diviseur positif est déterminé par le choix des exposants : il y en a $${es.map((e) => e + 1).join(' \\times ')} = ${cnt}$.`,
        { instruction: 'Saisir un nombre entier.' });
    }
    if (t === 1) {
      const g = this.randChoice([2, 3, 4, 5, 6, 7, 8, 9, 12, 15]);
      let a; let b;
      do { a = g * this.randInt(4, 40); b = g * this.randInt(4, 40); } while (a === b);
      const G = this.gcd(a, b);
      const steps = [];
      let x = Math.max(a, b); let y = Math.min(a, b);
      while (y) { steps.push(x % y ? `${x} = ${Math.floor(x / y)} \\times ${y} + ${x % y}` : `${x} = ${Math.floor(x / y)} \\times ${y}`); [x, y] = [y, x % y]; }
      return this.makeExact(C, 1, 'PGCD par l\'algorithme d\'Euclide',
        'Mettre en œuvre l\'algorithme d\'Euclide',
        `Calculer $\\operatorname{pgcd}(${a}, ${b})$.`,
        String(G),
        'Algorithme d\'Euclide : $\\operatorname{pgcd}(a, b) = \\operatorname{pgcd}(b, r)$ où $r$ est le reste de la division de $a$ par $b$.',
        'Le PGCD est le dernier reste non nul.',
        `Divisions successives : $${steps.join('$ ; $')}$. Le dernier reste non nul est $${G}$.`,
        { instruction: 'Saisir un nombre entier.' });
    }
    if (t === 2 && this.randInt(0, 1)) {
      const p2 = this.randChoice([5, 7, 11, 13, 17, 19, 23]);
      const a2 = this.randInt(2, p2 - 1);
      let N2;
      do { N2 = this.randInt(50, 500); } while (N2 % (p2 - 1) === 0);
      const r2 = N2 % (p2 - 1);
      let val = 1;
      for (let i = 0; i < r2; i++) val = (val * a2) % p2;
      return this.makeExact(C, 2, 'Reste d\'une puissance et petit théorème de Fermat',
        'Réduire un exposant à l\'aide du petit théorème de Fermat',
        `Déterminer le reste de la division euclidienne de $${a2}^{${N2}}$ par $${p2}$.`,
        String(val),
        `$${p2}$ est premier et ne divise pas $${a2}$ : d'après le petit théorème de Fermat, $${a2}^{${p2 - 1}} \\equiv 1 \\pmod{${p2}}$.`,
        `Effectue la division euclidienne de l'exposant : $${N2} = ${Math.floor(N2 / (p2 - 1))} \\times ${p2 - 1} + ${r2}$.`,
        `$${N2} = ${Math.floor(N2 / (p2 - 1))} \\times ${p2 - 1} + ${r2}$, donc $${a2}^{${N2}} \\equiv \\left(${a2}^{${p2 - 1}}\\right)^{${Math.floor(N2 / (p2 - 1))}} \\times ${a2}^{${r2}} \\equiv ${a2}^{${r2}} \\equiv ${val} \\pmod{${p2}}$. Comme $0 \\le ${val} \\lt ${p2}$, le reste est $${val}$.`,
        { instruction: 'Saisir un nombre entier.' });
    }
    if (t === 2) {
      const p = this.randChoice(primes); const a = this.randInt(2, p - 1);
      const x = inv(a, p);
      return this.makeExact(C, 2, 'Inverse modulaire',
        'Déterminer un inverse modulo $p$ (Bézout ou Fermat)',
        `Déterminer l'inverse de $${a}$ dans $\\mathbb{Z}/${p}\\mathbb{Z}$, c'est-à-dire l'unique $x \\in \\{1, \\dots, ${p - 1}\\}$ tel que $${a}x \\equiv 1 \\pmod{${p}}$.`,
        String(x),
        `$${p}$ est premier et ne divise pas $${a}$ : une relation de Bézout $${a}u + ${p}v = 1$ existe.`,
        'Applique l\'algorithme d\'Euclide étendu (ou teste les multiples de $' + a + '$).',
        `$${a} \\times ${x} = ${a * x} = ${Math.floor(a * x / p)} \\times ${p} + 1$, donc $${a} \\times ${x} \\equiv 1 \\pmod{${p}}$ : l'inverse est $${x}$.`,
        { instruction: 'Saisir un nombre entier.' });
    }
    if (t === 3) {
      if (this.randInt(0, 1)) {
        let m1 = this.randInt(3, 11); let m2 = this.randInt(3, 13);
        while (this.gcd(m1, m2) !== 1 || m1 === m2) { m1 = this.randInt(3, 11); m2 = this.randInt(3, 13); }
        const r1 = this.randInt(0, m1 - 1); const r2 = this.randInt(0, m2 - 1);
        let x = 0;
        while (x % m1 !== r1 || x % m2 !== r2) x++;
        return this.makeExact(C, 3, 'Théorème des restes chinois',
          'Résoudre un système de congruences',
          `Déterminer le plus petit entier naturel $x$ tel que $x \\equiv ${r1} \\pmod{${m1}}$ et $x \\equiv ${r2} \\pmod{${m2}}$.`,
          String(x),
          `$${m1}$ et $${m2}$ sont premiers entre eux : la solution est unique modulo $${m1 * m2}$.`,
          `Écris $x = ${r1} + ${m1}k$ et résous la congruence obtenue modulo $${m2}$.`,
          `Les solutions sont les $x \\equiv ${x} \\pmod{${m1 * m2}}$ : en effet $${r1 ? `${x} = ${Math.floor(x / m1)} \\times ${m1} + ${r1}` : `${x} = ${Math.floor(x / m1)} \\times ${m1}`}$ et $${r2 ? `${x} = ${Math.floor(x / m2)} \\times ${m2} + ${r2}` : `${x} = ${Math.floor(x / m2)} \\times ${m2}`}$. Le plus petit entier naturel est $${x}$.`,
          { instruction: 'Saisir un nombre entier.' });
      }
      const ps = this.pickDistinct([2, 3, 5, 7, 11], 2).sort((u, v) => u - v);
      const e1 = this.randInt(1, 3); const e2 = this.randInt(1, 2);
      const n = ps[0] ** e1 * ps[1] ** e2;
      const phi = ps[0] ** (e1 - 1) * (ps[0] - 1) * ps[1] ** (e2 - 1) * (ps[1] - 1);
      return this.makeExact(C, 3, 'Indicatrice d\'Euler',
        'Calculer $\\varphi(n)$ à partir de la décomposition en facteurs premiers',
        `Calculer $\\varphi(${n})$, nombre d'entiers de $\\{1, \\dots, ${n}\\}$ premiers avec $${n}$.`,
        String(phi),
        `Décompose $${n}$ en facteurs premiers.`,
        '$\\varphi(p^k) = p^{k-1}(p - 1)$ et $\\varphi$ est multiplicative.',
        `$${n} = ${this.pow(String(ps[0]), e1)} \\times ${this.pow(String(ps[1]), e2)}$, donc $\\varphi(${n}) = \\varphi(${ps[0] ** e1})\\,\\varphi(${ps[1] ** e2}) = ${ps[0] ** (e1 - 1) * (ps[0] - 1)} \\times ${ps[1] ** (e2 - 1) * (ps[1] - 1)} = ${phi}$.`,
        { instruction: 'Saisir un nombre entier.' });
    }
    if (this.randInt(0, 1)) {
      let a4; let b4; let c4; let x4; let y4;
      do {
        a4 = this.randInt(3, 13); b4 = this.randInt(3, 13); c4 = this.randInt(30, 200);
        x4 = 0;
        if (this.gcd(a4, b4) !== 1 || a4 === b4) { x4 = -1; continue; }
        while ((c4 - a4 * x4) % b4 !== 0) x4++;
        y4 = (c4 - a4 * x4) / b4;
      } while (x4 < 0 || y4 < 0);
      const K = Math.floor(y4 / a4);
      return this.makeExact(C, 4, 'Solutions positives d\'une équation diophantienne',
        'Dénombrer les solutions naturelles à partir de la solution générale',
        `Combien l'équation $${a4}x + ${b4}y = ${c4}$ admet-elle de solutions $(x ; y) \\in \\mathbb{N}^2$ ?`,
        String(K + 1),
        `Comme $\\operatorname{pgcd}(${a4}, ${b4}) = 1$, à partir d'une solution particulière $(x_0 ; y_0)$, les solutions entières sont $x = x_0 + ${b4}k$, $y = y_0 - ${a4}k$, $k \\in \\mathbb{Z}$.`,
        `Une solution particulière est $(${x4} ; ${y4})$ ; traduis $x \\ge 0$ et $y \\ge 0$ sur $k$.`,
        `Une solution particulière est $(${x4} ; ${y4})$, car $${a4} \\times ${x4} + ${b4} \\times ${y4} = ${c4}$. Les solutions entières sont $x = ${x4} + ${b4}k$ et $y = ${y4} - ${a4}k$ (théorème de Gauss). Comme $${x4} \\lt ${b4}$, $x \\ge 0$ équivaut à $k \\ge 0$ ; et $y \\ge 0$ équivaut à $k \\le ${y4 % a4 === 0 ? K : `${this.frac(y4, a4)}$, soit $k \\le ${K}`}$. Il y a donc $${K + 1}$ solution${K + 1 > 1 ? 's' : ''}.`,
        { instruction: 'Saisir un nombre entier.' });
    }
    let p; let q; let e; let phi;
    do {
      [p, q] = this.pickDistinct([5, 7, 11, 13, 17, 19, 23], 2);
      phi = (p - 1) * (q - 1);
      e = this.randChoice([3, 5, 7, 11, 13, 17]);
    } while (this.gcd(e, phi) !== 1 || e >= phi);
    const d = inv(e, phi);
    return this.makeExact(C, 4, 'Clé privée RSA',
      'Calculer l\'exposant de déchiffrement RSA',
      `Dans le cryptosystème RSA, on prend $p = ${p}$, $q = ${q}$ (donc $n = ${p * q}$) et l'exposant public $e = ${e}$. Déterminer l'exposant privé $d \\in \\{1, \\dots, \\varphi(n) - 1\\}$ tel que $ed \\equiv 1 \\pmod{\\varphi(n)}$.`,
      String(d),
      '$\\varphi(n) = (p - 1)(q - 1)$.',
      `$\\varphi(n) = ${phi}$ ; cherche l'inverse de $${e}$ modulo $${phi}$ (Euclide étendu).`,
      `$\\varphi(n) = ${p - 1} \\times ${q - 1} = ${phi}$ et $${e} \\times ${d} = ${e * d} = ${Math.floor(e * d / phi)} \\times ${phi} + 1$, donc $d = ${d}$. Le déchiffrement $c \\mapsto c^{d} \\bmod ${p * q}$ inverse le chiffrement $m \\mapsto m^{${e}} \\bmod ${p * q}$ (petit théorème de Fermat et restes chinois).`,
      { instruction: 'Saisir un nombre entier.' });
  }
});
(window.MathsChapitres = window.MathsChapitres || {})["capes-10"] = "263852";
