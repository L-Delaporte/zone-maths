// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/agregGenAlgebre.js, js/agregGenGroupes.js, js/agregGenArithmetique.js, js/agregGenGeometrie.js, js/agregGenSeries.js, js/agregGenEspaces.js, js/agregGenAnalyse.js, js/agregGenProbas.js, js/agregGenNumerique.js, js/agregGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL3_ANN(tier) {
    const more = this._L23_more('L3ANN', tier);
    if (more) return more;
    const C = 'L3-ANN';
    if (tier === 1) {
      let n;
      let a;
      do { n = this.randInt(7, 60); a = this.randInt(2, n - 1); } while (this.gcd(a, n) !== 1 || (a * a) % n === 1);
      let inv = 1;
      while ((a * inv) % n !== 1) inv++;
      return this._L23_mcq(C, 1, 'Inverse modulaire dans $\\mathbb{Z}/n\\mathbb{Z}$',
        "Calculer l'inverse d'une classe inversible par l'algorithme d'Euclide",
        `Déterminer l'inverse de $\\bar{${a}}$ dans l'anneau $\\mathbb{Z}/${n}\\mathbb{Z}$ (représentant choisi dans $\\{0, \\dots, ${n - 1}\\}$).`,
        `$\\bar{${inv}}$`,
        [`$\\bar{${n - inv}}$`, `$\\bar{${a}}$`, `$\\bar{${(inv + 1) % n}}$`, `$\\bar{${n - a}}$`, `$\\bar{${(inv + n - 1) % n}}$`],
        `$\\bar{${a}}$ est inversible car $${a} \\wedge ${n} = 1$.`,
        `Cherche une relation de Bézout $${a}u + ${n}v = 1$.`,
        `On vérifie : $${a} \\times ${inv} = ${a * inv} = ${Math.floor((a * inv) / n)} \\times ${n} + 1$, donc $\\bar{${a}} \\cdot \\bar{${inv}} = \\bar{1}$ dans $\\mathbb{Z}/${n}\\mathbb{Z}$.`,
        String(inv), `Saisir le représentant de l'inverse compris entre 0 et ${n - 1}.`);
    }
    if (tier === 2) {
      let n;
      do { n = this.randInt(8, 72); } while (this._L3factor(n).length === 1 && this._L3factor(n)[0][1] === 1);
      const phi = this._L3phi(n);
      if (Math.random() < 0.5) {
        const ans = n - phi - 1;
        return this.makeMcq(C, 2, 'Diviseurs de zéro dans $\\mathbb{Z}/n\\mathbb{Z}$',
          'Distinguer inversibles et diviseurs de zéro dans un anneau fini',
          `Combien l'anneau $\\mathbb{Z}/${n}\\mathbb{Z}$ possède-t-il de diviseurs de zéro non nuls ?`,
          `$${ans}$`,
          [`$${phi}$`, `$${n - phi}$`, `$${n - 1}$`, `$${this._L3divisors(n).length - 2}$`, `$${ans + 1}$`],
          'Dans un anneau fini, un élément non nul est soit inversible, soit diviseur de zéro.',
          `Les inversibles de $\\mathbb{Z}/${n}\\mathbb{Z}$ sont au nombre de $\\varphi(${n})$.`,
          `Dans $\\mathbb{Z}/${n}\\mathbb{Z}$, $\\bar{k} \\neq \\bar{0}$ est inversible si $k \\wedge ${n} = 1$ et diviseur de zéro sinon. Avec $${n} = ${this._L3factorTex(n)}$, on a $\\varphi(${n}) = ${phi}$, d'où $${n} - 1 - ${phi} = ${ans}$ diviseurs de zéro non nuls.`);
      }
      const ans = this._L3divisors(n).length;
      return this.makeMcq(C, 2, 'Idéaux de $\\mathbb{Z}/n\\mathbb{Z}$',
        'Décrire les idéaux d\'un quotient de $\\mathbb{Z}$',
        `Combien l'anneau $\\mathbb{Z}/${n}\\mathbb{Z}$ possède-t-il d'idéaux ?`,
        `$${ans}$`,
        [`$${phi}$`, `$${ans - 2}$`, `$${n}$`, `$${this._L3factor(n).length}$`, `$${ans + 1}$`],
        'Les idéaux de $\\mathbb{Z}/n\\mathbb{Z}$ correspondent aux idéaux de $\\mathbb{Z}$ contenant $n\\mathbb{Z}$.',
        '$d\\mathbb{Z} \\supset n\\mathbb{Z}$ si et seulement si $d$ divise $n$.',
        `Les idéaux de $\\mathbb{Z}/${n}\\mathbb{Z}$ sont les $d\\mathbb{Z}/${n}\\mathbb{Z}$ avec $d \\mid ${n}$ (y compris l'idéal nul et l'anneau entier). Les diviseurs de $${n}$ sont $${this._L3divisors(n).join(', ')}$ : il y a $${ans}$ idéaux.`);
    }
    if (tier === 3) {
      const nc = this.randInt(1, 2);
      const roots = this.pickDistinct([-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5], nc + 3);
      const common = roots.slice(0, nc);
      const pr = roots[nc];
      const qr = roots.slice(nc + 1);
      const P = this.polyX(this._L3expand([...common, pr]), 'X');
      const Q = this.polyX(this._L3expand([...common, ...qr]), 'X');
      const g = this.polyX(this._L3expand(common), 'X');
      const cands = [
        this.polyX(this._L3expand(common.map((r) => -r)), 'X'),
        this.polyX(this._L3expand([...common, pr]), 'X'),
        this.polyX(this._L3expand([...common, qr[0]]), 'X'),
        '1',
        this.polyX(this._L3expand([pr]), 'X')
      ].map((s) => `$${s}$`);
      return this.makeMcq(C, 3, 'PGCD de deux polynômes',
        'Calculer un PGCD dans $\\mathbb{Q}[X]$ (Euclide ou racines communes)',
        `Dans $\\mathbb{Q}[X]$, déterminer le PGCD unitaire de $P = ${P}$ et $Q = ${Q}$.`,
        `$P \\wedge Q = ${g}$`,
        cands.map((x) => x.replace(/^\$/, '$P \\wedge Q = ')),
        'Cherche les racines rationnelles de $P$ parmi les diviseurs de son terme constant.',
        'Le PGCD unitaire est le produit des $(X - r)$ pour les racines communes (simples ici).',
        `On factorise : $P = ${[...common, pr].map((r) => `(${this.polyX([1, -r], 'X')})`).join('')}$ et $Q = ${[...common, ...qr].map((r) => `(${this.polyX([1, -r], 'X')})`).join('')}$. Les racines communes sont $${common.join(', ')}$, donc $P \\wedge Q = ${g}$.`);
    }
    if (Math.random() < 0.6) {
      const q = this.randChoice([4, 5, 7, 8, 9, 11, 13, 16, 17, 19, 23, 25, 27, 29, 31, 32, 37, 41, 49, 64]);
      const ans = this._L3phi(q - 1);
      return this.makeMcq(C, 4, 'Générateurs du groupe multiplicatif d\'un corps fini',
        'Utiliser la cyclicité de $\\mathbb{F}_q^{\\times}$',
        `Combien le groupe multiplicatif $\\mathbb{F}_{${q}}^{\\times}$ du corps fini à $${q}$ éléments possède-t-il de générateurs ?`,
        `$${ans}$`,
        [q - 1, q - 2, this._L3phi(q), Math.floor((q - 1) / 2), ans + 1, ans - 1, 2 * ans].map((v) => `$${v}$`),
        'Le groupe multiplicatif d\'un corps fini est cyclique.',
        `$\\mathbb{F}_{${q}}^{\\times}$ est cyclique d'ordre $${q - 1}$.`,
        `$\\mathbb{F}_{${q}}^{\\times}$ est cyclique d'ordre ${this._L3factorTex(q - 1) === String(q - 1) ? `$${q - 1}$, nombre premier` : `$${q - 1} = ${this._L3factorTex(q - 1)}$`} ; un groupe cyclique d'ordre $m$ a $\\varphi(m)$ générateurs, soit ici $\\varphi(${q - 1}) = ${ans}$.`);
    }
    const p = this.randChoice([2, 3, 5, 7, 11, 13, 17, 19]);
    const ans = (p * p - p) / 2;
    return this.makeMcq(C, 4, 'Polynômes irréductibles de degré 2 sur $\\mathbb{F}_p$',
      'Dénombrer les polynômes unitaires irréductibles de degré 2',
      `Combien existe-t-il de polynômes unitaires irréductibles de degré $2$ dans $\\mathbb{F}_{${p}}[X]$ ?`,
      `$${ans}$`,
      [p * p, p * p - p, (p * p + p) / 2, p, p - 1, ans + 1, 2 * p].map((v) => `$${v}$`),
      'Un polynôme unitaire de degré 2 est réductible si et seulement s\'il a une racine dans $\\mathbb{F}_p$.',
      'Compte les polynômes $(X - a)(X - b)$ : avec $a = b$ ou avec $\\{a, b\\}$ paire.',
      `Il y a $${p}^2 = ${p * p}$ polynômes unitaires de degré $2$. Les réductibles sont les $(X - a)(X - b)$ : $${p}$ avec $a = b$ et $\\binom{${p}}{2} = ${(p * (p - 1)) / 2}$ avec $a \\neq b$, soit $${(p * (p + 1)) / 2}$. Il reste $${p * p} - ${(p * (p + 1)) / 2} = ${ans}$ irréductible${ans > 1 ? 's' : ''}.`);
  },
_L3factor(n) {
    const out = [];
    for (let p = 2; p * p <= n; p++) {
      if (n % p === 0) {
        let e = 0;
        while (n % p === 0) { n /= p; e++; }
        out.push([p, e]);
      }
    }
    if (n > 1) out.push([n, 1]);
    return out;
  },
_L3factorTex(n) {
    return this._L3factor(n).map(([p, e]) => this.pow(String(p), e)).join(' \\times ');
  },
_L3phi(n) {
    let r = n;
    for (const [p] of this._L3factor(n)) r = r / p * (p - 1);
    return r;
  },
_L3divisors(n) {
    const d = [];
    for (let k = 1; k <= n; k++) if (n % k === 0) d.push(k);
    return d;
  },
_L3expand(roots) {
    let c = [1];
    for (const r of roots) {
      const nc = new Array(c.length + 1).fill(0);
      for (let i = 0; i < c.length; i++) {
        nc[i] += c[i];
        nc[i + 1] -= r * c[i];
      }
      c = nc;
    }
    return c;
  },
_L3ANN_fams(tier) {
    return { 1: [this._L3ANN_units, this._L3ANN_fermat], 2: [this._L3ANN_nilp], 3: [this._L3ANN_ideals, this._L3ANN_crt], 4: [this._L3ANN_quotUnits] }[tier];
  },
_L3ANN_crt() {
    let m, n;
    do { m = this.randInt(3, 12); n = this.randInt(4, 15); } while (m === n || this.gcd(m, n) !== 1 || m * n > 150);
    const a = this.randInt(1, m - 1), b = this.randInt(1, n - 1);
    let u = 1;
    while ((u * m) % n !== 1) u++;
    const v = (1 - u * m) / n;
    const N = m * n, e1 = v * n, e2 = u * m;
    const mod = (z) => ((z % N) + N) % N;
    const raw = a * e1 + b * e2;
    const x = mod(raw);
    if (x % m !== a || x % n !== b || [u, v, e1].includes(x)) return this._L3ANN_crt();
    const T = (z) => `$x = ${z}$`;
    const dist = [mod(b * e1 + a * e2), mod(a * n + b * m), mod(x + m), mod(x + n), mod(a + b), mod(a * b)];
    return this.makeMcq('L3-ANN', 3, 'Système de congruences et théorème des restes chinois',
      'Résoudre un système de congruences à modules premiers entre eux',
      `Déterminer l'unique entier $x \\in \\{0, \\dots, ${N - 1}\\}$ tel que $x \\equiv ${a} \\pmod{${m}}$ et $x \\equiv ${b} \\pmod{${n}}$.`,
      T(x),
      dist.filter((z) => z !== x).map(T),
      `Comme $${m} \\wedge ${n} = 1$, le théorème des restes chinois donne une unique solution modulo $${N}$ : cherche une relation de Bézout $${m}u + ${n}v = 1$.`,
      `Avec $u = ${u}$ et $v = ${v}$, l'entier $${n}v = ${e1}$ est congru à $1$ modulo $${m}$ et à $0$ modulo $${n}$ ; construis de même un entier congru à $0$ modulo $${m}$ et à $1$ modulo $${n}$.`,
      `Relation de Bézout : $${u} \\times ${m} + ${this.paren(v)} \\times ${n} = 1$. On pose $e_1 = ${this.paren(v)} \\times ${n} = ${e1}$, qui vérifie $e_1 \\equiv 1 \\pmod{${m}}$ et $e_1 \\equiv 0 \\pmod{${n}}$, et $e_2 = ${u} \\times ${m} = ${e2}$, qui vérifie $e_2 \\equiv 0 \\pmod{${m}}$ et $e_2 \\equiv 1 \\pmod{${n}}$. Alors $x \\equiv ${a === 1 ? '' : a}e_1 + ${b === 1 ? '' : b}e_2 = ${raw === x ? `${x} \\pmod{${N}}` : `${raw} \\equiv ${x} \\pmod{${N}}`}$. Vérification : $${x} = ${(x - a) / m} \\times ${m} + ${a}$ et $${x} = ${(x - b) / n} \\times ${n} + ${b}$.`
    );
  },
_L3ANN_units() {
    const n = this.randChoice([12, 15, 16, 18, 20, 21, 24, 25, 27, 28, 30, 35, 36, 40, 45]);
    const ph = this._L3phi(n);
    return this.makeMcq('L3-ANN', 1, 'Nombre d\'inversibles de $\\mathbb{Z}/n\\mathbb{Z}$',
      'Utiliser l\'indicatrice d\'Euler',
      `Combien l'anneau $\\mathbb{Z}/${n}\\mathbb{Z}$ possède-t-il d'éléments inversibles ?`,
      `$${ph}$`,
      [n - 1, n / 2, ph + 2, n - ph].filter((x) => x !== ph && Number.isInteger(x)).map((x) => `$${x}$`),
      '$\\overline{a}$ est inversible dans $\\mathbb{Z}/n\\mathbb{Z}$ si et seulement si $a \\wedge n = 1$.',
      '$\\varphi(n) = n \\prod_{p \\mid n} \\left(1 - \\frac{1}{p}\\right)$.',
      `$${n} = ${this._L3factorTex(n)}$, donc $\\varphi(${n}) = ${n}${this._L3factor(n).map(([p]) => ` \\times \\left(1 - \\frac{1}{${p}}\\right)`).join('')} = ${ph}$.`
    );
  },
_L3ANN_ideals() {
    let a, b;
    do { a = this.randInt(4, 40); b = this.randInt(4, 40); } while (a === b || this.gcd(a, b) === 1 || this.gcd(a, b) === Math.min(a, b));
    const g = this.gcd(a, b), l = a * b / g;
    const T = (u, v) => `$(d ; m) = ${this._L23_tup([u, v])}$`;
    return this._L23_mcq('L3-ANN', 3, 'Somme et intersection d\'idéaux de $\\mathbb{Z}$',
      'Utiliser le caractère principal de $\\mathbb{Z}$',
      `Dans l'anneau principal $\\mathbb{Z}$, on écrit $${a}\\mathbb{Z} + ${b}\\mathbb{Z} = d\\mathbb{Z}$ et $${a}\\mathbb{Z} \\cap ${b}\\mathbb{Z} = m\\mathbb{Z}$ avec $d, m > 0$. Donner $(d ; m)$.`,
      T(g, l), [T(l, g), T(g, a * b), T(a + b, l), T(1, l)].filter((x) => x !== T(g, l)),
      '$a\\mathbb{Z} + b\\mathbb{Z}$ est le plus petit idéal contenant $a$ et $b$ (Bézout).',
      '$a\\mathbb{Z} \\cap b\\mathbb{Z}$ est l\'ensemble des multiples communs à $a$ et $b$.',
      `$d = ${a} \\wedge ${b} = ${g}$ et $m = \\mathrm{ppcm}(${a}, ${b}) = \\frac{${a} \\times ${b}}{${g}} = ${l}$.`,
      `(${g};${l})`, 'Saisir (d;m).'
    );
  },
_L3ANN_fermat() {
    let p, a, e, r;
    do { p = this.randChoice([7, 11, 13, 17, 19, 23]); a = this.randInt(2, p - 2); e = this.randInt(40, 400); r = e % (p - 1); } while (r < 2);
    let v = 1; for (let i = 0; i < r; i++) v = (v * a) % p;
    const qt = (e - r) / (p - 1);
    return this.makeExact('L3-ANN', 1, 'Reste d\'une puissance modulo un nombre premier',
      'Utiliser le petit théorème de Fermat dans $\\mathbb{Z}/p\\mathbb{Z}$',
      `Déterminer le reste de la division euclidienne de $${a}^{${e}}$ par $${p}$.`,
      String(v),
      `Petit théorème de Fermat : comme $${p}$ est premier et ne divise pas $${a}$, $${a}^{${p - 1}} \\equiv 1 \\pmod{${p}}$.`,
      `Divise l'exposant par $${p - 1}$ : $${e} = ${p - 1} \\times ${qt} + ${r}$, donc $${a}^{${e}} \\equiv ${a}^{${r}} \\pmod{${p}}$.`,
      `$${a}^{${e}} = ${qt === 1 ? `${a}^{${p - 1}}` : `\\left(${a}^{${p - 1}}\\right)^{${qt}}`} \\times ${a}^{${r}} \\equiv ${a}^{${r}} \\pmod{${p}}$, et $${a}^{${r}} \\equiv ${v} \\pmod{${p}}$. Le reste cherché est $${v}$.`,
      { instruction: 'Saisir un nombre entier.' }
    );
  },
_L3ANN_nilp() {
    const n = this.randChoice([12, 18, 20, 24, 27, 28, 32, 36, 40, 44, 45, 48, 50, 54, 63, 72, 75, 80, 98, 100]);
    const F = this._L3factor(n), rad = F.reduce((s, [p]) => s * p, 1), ans = n / rad;
    return this.makeExact('L3-ANN', 2, 'Éléments nilpotents de $\\mathbb{Z}/n\\mathbb{Z}$',
      'Caractériser les nilpotents de $\\mathbb{Z}/n\\mathbb{Z}$',
      `Combien l'anneau $\\mathbb{Z}/${n}\\mathbb{Z}$ possède-t-il d'éléments nilpotents (en comptant $\\bar{0}$) ?`,
      String(ans),
      `$\\bar{a}$ est nilpotent si et seulement si $${n}$ divise une puissance $a^k$, c'est-à-dire si et seulement si chaque facteur premier de $${n}$ divise $a$.`,
      `Décompose $${n} = ${this._L3factorTex(n)}$ : $a$ doit être un multiple du produit des facteurs premiers distincts de $${n}$.`,
      `$${n} = ${this._L3factorTex(n)}$, donc $\\bar{a}$ est nilpotent si et seulement si $${F.length > 1 ? F.map(([p]) => p).join(' \\times ') + ' = ' : ''}${rad}$ divise $a$. Dans $\\{0, \\dots, ${n - 1}\\}$, il y a $\\frac{${n}}{${rad}} = ${ans}$ multiples de $${rad}$ : l'anneau possède $${ans}$ nilpotents.`
    );
  },
_L3ANN_quotUnits() {
    const p = this.randChoice([3, 5, 7]);
    const kind = this.randInt(0, 2);
    const md = (x) => ((x % p) + p) % p;
    let b, c, r1, r2;
    if (kind === 0) { do { r1 = this.randInt(0, p - 1); r2 = this.randInt(0, p - 1); } while (r1 === r2); b = md(-(r1 + r2)); c = md(r1 * r2); }
    else if (kind === 1) { r1 = this.randInt(0, p - 1); b = md(-2 * r1); c = md(r1 * r1); }
    else { for (;;) { b = this.randInt(0, p - 1); c = this.randInt(1, p - 1); let root = false; for (let x = 0; x < p; x++) if (md(x * x + b * x + c) === 0) root = true; if (!root) break; } }
    const P = this.poly([[1, 'X^2'], [b, 'X'], [c, '']]);
    const Fp = `\\mathbb{F}_{${p}}`;
    const ans = kind === 0 ? (p - 1) ** 2 : kind === 1 ? p * (p - 1) : p * p - 1;
    const rt = (r) => (r === 0 ? 'X' : `X - ${r}`);
    const h2 = kind === 0
      ? `Ici $P = (${rt(r1)})(${rt(r2)})$ a deux racines distinctes : par le lemme chinois, $${Fp}[X]/(P) \\simeq ${Fp} \\times ${Fp}$.`
      : kind === 1
        ? `Ici $P = (${rt(r1)})^2$ : un polynôme $Q$ est inversible modulo $P$ si et seulement si $Q \\wedge P = 1$, c'est-à-dire si et seulement si $Q(${r1}) \\neq 0$.`
        : `$P$ n'a aucune racine dans $${Fp}$ (essaie les ${p} valeurs) ; étant de degré $2$, il est irréductible et le quotient est un corps.`;
    const sol = kind === 0
      ? `$P = (${rt(r1)})(${rt(r2)})$ avec $${r1} \\neq ${r2}$, donc $${Fp}[X]/(P) \\simeq ${Fp} \\times ${Fp}$ (lemme chinois). Les inversibles sont les couples de composantes non nulles : $(${p} - 1)^2 = ${ans}$.`
      : kind === 1
        ? `$P = (${rt(r1)})^2$. Tout élément du quotient s'écrit $u + v${r1 === 0 ? 'X' : `(X - ${r1})`}$ avec $u, v \\in ${Fp}$ ; il est inversible si et seulement si $u \\neq 0$. Il y a $${p - 1}$ choix de $u$ et $${p}$ choix de $v$, soit $${p} \\times ${p - 1} = ${ans}$ inversibles.`
        : `$P$ n'a pas de racine dans $${Fp}$ et il est de degré $2$, donc il est irréductible : $${Fp}[X]/(P)$ est un corps à $${p}^2 = ${p * p}$ éléments, dont $${p * p} - 1 = ${ans}$ sont inversibles.`;
    return this.makeExact('L3-ANN', 4, 'Inversibles d\'un quotient $\\mathbb{F}_p[X]/(P)$',
      'Décrire un anneau quotient de $\\mathbb{F}_p[X]$ selon la factorisation de $P$',
      `Dans $${Fp}[X]$, on pose $P = ${P}$. Combien l'anneau quotient $${Fp}[X]/(P)$ possède-t-il d'éléments inversibles ?`,
      String(ans),
      `Commence par chercher les racines de $P$ dans $${Fp}$ : la factorisation de $P$ décrit la structure du quotient (produit d'anneaux, élément nilpotent ou corps).`,
      h2, sol
    );
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const r = String.raw;
const R = (a, b) => U.randInt(a, b);
const pick = (arr) => U.randChoice(arr);
const mod = (a, n) => ((a % n) + n) % n;
const powmod = (a, k, n) => { let v = 1 % n; for (let i = 0; i < k; i++) v = (v * a) % n; return v; };
const invmod = (a, n) => { for (let x = 1; x < n; x++) if (mod(a * x, n) === 1) return x; return 0; };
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
const lin = (a) => (a === 0 ? 'X' : `(X ${U.formatSign(-a)})`);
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
const DEDICATED = {
'agreg-05'(t, id) {
      const fam = {
        congruences() {
          let m, n, d;
          do { m = R(5, 16); n = R(5, 16); d = U.gcd(m, n); } while (m === n || m % n === 0 || n % m === 0 || (t === 1) !== (d === 1));
          const l = (m * n) / d;
          const x = R(Math.max(m, n) + 1, l - 1);
          const a = x % m, b = x % n;
          const k0 = (x - a) / m, c = mod(b - a, n);
          return ask(id, t, 'Deux congruences simultanées', 'Résoudre un système de congruences',
            r`Quel est le plus petit entier naturel $x$ tel que $x \equiv ${a} \pmod{${m}}$ et $x \equiv ${b} \pmod{${n}}$ ?`,
            `$${x}$`, [`$${x + l}$`, `$${mod(x + m, l)}$`, `$${mod(x + n, l)}$`, `$${mod(l - x, l)}$`],
            r`Écrivez $x = ${a} + ${m}k$ et traduisez la seconde congruence.`,
            r`On doit résoudre $${m}k \equiv ${c} \pmod{${n}}$${d > 1 ? r`, puis diviser par $${d}$ **y compris le module**` : ''}.`,
            r`${d > 1 ? r`$${m} \wedge ${n} = ${d}$ divise $${b} - ${a} = ${b - a}$ : le système a des solutions` : r`$${m}$ et $${n}$ sont premiers entre eux : le système a des solutions`}, uniques modulo $${m} \vee ${n} = ${l}$. Avec $x = ${a} + ${m}k$, on obtient $${m}k \equiv ${c} \pmod{${n}}$${d > 1 ? r`, soit $${m / d}k \equiv ${c / d} \pmod{${n / d}}$` : ''}, donc $k \equiv ${k0} \pmod{${n / d}}$. La plus petite solution est $${a} + ${m} \times ${k0} = ${x}$.`, x);
        },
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
        morphismes() {
          const d = R(2, 9), n = d * R(2, 7), m = d * R(2, 7), v = U.gcd(n, m);
          return ask(id, t, 'Morphismes entre groupes cycliques', 'Étudier les morphismes de Z/nZ',
            r`Combien y a-t-il de morphismes de **groupes** de $(\mathbb{Z}/${n}\mathbb{Z}, +)$ dans $(\mathbb{Z}/${m}\mathbb{Z}, +)$ ?`,
            `$${v}$`, [`$${m}$`, `$${n}$`, '$1$', `$${(n * m) / v}$`],
            r`Un tel morphisme est déterminé par l'image de $\bar 1$.`,
            r`L'image $y$ de $\bar 1$ doit vérifier $${n}y = 0$ dans $\mathbb{Z}/${m}\mathbb{Z}$.`,
            r`Un morphisme est déterminé par l'image $y$ de $\bar 1$, avec la seule condition $${n}y = 0$ dans $\mathbb{Z}/${m}\mathbb{Z}$. Cette équation a $${n} \wedge ${m} = ${v}$ solutions : il y a $${v}$ morphismes.`, v);
        },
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
        rsa() {
          let p, q, e, f;
          do { p = pick([3, 5, 7, 11, 13]); q = pick([5, 7, 11, 13, 17, 19]); e = pick([3, 5, 7, 11]); f = (p - 1) * (q - 1); } while (p >= q || U.gcd(e, f) !== 1 || p * q > 150 || e >= f || (e - 1) % U.lcm(p - 1, q - 1) === 0);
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
    }
};
const api = { AGREG_DEDICATED: Object.assign({}, window.MathsGenerators.AGREG_DEDICATED, DEDICATED) };
Object.assign(window.MathsGenerators, api);
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const pick = (arr) => window.MathsGenUtils.randChoice(arr);
const SOURCES = {
'agreg-05': ['L3-ANN']
};
const EXTERNE = new Set([
    'Valeur d\'un polynôme cyclotomique', 'Nombre de facteurs irréductibles sur les rationnels', 'Nombre premier du critère d\'Eisenstein', 'Calcul d\'un résultant',
    'Composantes connexes d\'une partie de la droite', 'Convolution de deux fonctions en escalier', 'Exposants de convergence dans Lᵖ',
    'Localiser un spectre avec les disques', 'Conditionnement pour la norme infinie', 'Dernier pivot d\'une factorisation LU',
    'Facteur de convergence de la puissance inverse', 'Gauss-Seidel pour une matrice tridiagonale'
  ]);
const SKIPPED = {};
const VOUS_SURS = {
    fais: 'faites', refais: 'refaites', écris: 'écrivez', réécris: 'réécrivez', décris: 'décrivez', résous: 'résolvez', construis: 'construisez',
    reconnais: 'reconnaissez', soustrais: 'soustrayez', choisis: 'choisissez', descends: 'descendez', déduis: 'déduisez', réduis: 'réduisez',
    prends: 'prenez', mets: 'mettez', lis: 'lisez', retiens: 'retenez', dois: 'devez', peux: 'pouvez', obtiens: 'obtenez', tu: 'vous'
  };
const VOUS_VERBES = Object.assign({
    essaie: 'essayez', complète: 'complétez', intègre: 'intégrez', procède: 'procédez', considère: 'considérez', sépare: 'séparez', repère: 'repérez'
  }, ...('calcule cherche commence développe utilise remplace décompose pose compte factorise divise multiplie identifie passe compare annule isole diagonalise '
    + 'étudie majore minore applique compose pense note exploite vérifie change élimine ajoute reporte trigonalise dérive additionne dresse teste regroupe '
    + 'détermine traite regarde contrôle montre relie recommence oublie trouve simplifie').split(' ').map((v) => ({ [v]: `${v}z` })));
const SUJETS = new Set('on il elle ils elles qui je nous vous ce cela ça'.split(' '));
function vouvoyer(text) {
    const kept = [];
    const s = String(text).replace(/-tu(?!\p{L})/gu, '-vous').replace(/(^|[^\p{L}])as-vous/gu, '$1avez-vous').replace(/```[\s\S]*?```|`[^`\n]+`|\$\$[\s\S]+?\$\$|\$[^$]+?\$|<[^>]+>/g, (m) => `\uE000${kept.push(m) - 1}\uE001`);
    let start = true, link = 0, imperative = false, subject = false;
    const out = s.replace(/[\p{L}]+|\uE000\d+\uE001|[^\p{L}\uE000]+/gu, (tok) => {
      if (!/^\p{L}/u.test(tok)) {
        if (/[.!?:;\n•]/.test(tok)) { start = true; link = 0; imperative = false; subject = false; }
        else if (tok[0] === '\uE000') { start = false; link = 0; }
        else if (/[,(]/.test(tok)) link = 2;
        return tok;
      }
      const w = tok.toLowerCase();
      const v = VOUS_SURS[w] || ((start || (!subject && (link === 2 || (link && imperative)))) && VOUS_VERBES[w]);
      if (v) { imperative = true; subject = false; start = false; link = 0; return tok[0] === w[0] ? v : v[0].toUpperCase() + v.slice(1); }
      if (SUJETS.has(w)) subject = true;
      link = w === 'puis' ? 2 : /^(et|ou|mais|ensuite|enfin)$/.test(w) ? link || 1 : w === 'n' ? link : 0;
      start = false;
      return tok;
    });
    return out.replace(/(^|[^\p{L}])te ramener/gu, '$1vous ramener').replace(/\uE000(\d+)\uE001/g, (m, i) => kept[+i]);
  }
const NOTATIONS = {};
function licence(chapterId, sources, t) {
    const skipped = SKIPPED[chapterId] || [];
    let q = null;
    for (let i = 0; i < 20 && !q; i++) {
      q = window.MathsAdvancedGenerators.generate(pick(sources), t + 1);
      if (q && skipped.includes(q.title)) q = null;
    }
    if (!q) return null;
    const notation = NOTATIONS[chapterId];
    if (notation) {
      const conv = (x) => (typeof x === 'string' ? x.replace(/\$[^$]+\$/g, notation) : Array.isArray(x) ? x.map(conv) : x);
      ['statement', 'hint1', 'hint2', 'solution', 'answer', 'options', 'explanations'].forEach((k) => { if (q[k]) q[k] = conv(q[k]); });
    }
    ['statement', 'hint1', 'hint2', 'solution'].forEach((k) => {
      if (typeof q[k] !== 'string') return;
      q[k] = vouvoyer(q[k]);
      if (chapterId === 'agreg-08') {
        q[k] = q[k].replace(/\\,\{\}\^\{t\}\s*u/g, '\\,u^{\\mathsf T}').replace(/(signature[^.]{0,20}\(\d), (\d\))/gi, '$1 ; $2');
      }
    });
    return q;
  }
const STATIC_SHARE = { 1: 0.35, 2: 0.35, 3: 0.45, 4: 0.6 };
const DEDICATED_SHARE = 0.7;
const api = {
    AGREG_SOURCES: Object.assign({}, window.MathsGenerators.AGREG_SOURCES, SOURCES),
    _agregGenerate(chapterId, tier) {
      const t = Math.min(4, Math.max(1, parseInt(tier, 10) || 1));
      const ded = (window.MathsGenerators.AGREG_DEDICATED || {})[chapterId];
      const sources = t <= 3 && window.MathsAdvancedGenerators ? SOURCES[chapterId] || [] : [];
      if (!ded && !sources.length) return null;
      if (Math.random() < STATIC_SHARE[t]) return null;
      const useDed = ded && (!sources.length || Math.random() < DEDICATED_SHARE);
      let q = null;
      try {
        q = useDed ? ded(t, chapterId) : licence(chapterId, sources, t);
      } catch (e) {
        q = null;
      }
      if (!q || !q.statement) return null;
      if (EXTERNE.has(q.title)) q.statement = `(Programme de l'externe.) ${q.statement}`;
      q.chapterId = chapterId;
      q.tier = t;
      q.id = `${chapterId}-${useDed ? 'ded' : 'lic'}-gen-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
      return q;
    }
  };
Object.keys(SOURCES).forEach((id) => {
    api['generate' + id] = function (tier) {
      return api._agregGenerate(id, tier);
    };
  });
Object.assign(window.MathsGenerators, api);
})();
(window.MathsChapitres = window.MathsChapitres || {})["agreg-05"] = "d6b141";
