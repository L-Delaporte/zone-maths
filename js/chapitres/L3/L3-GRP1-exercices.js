// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL3_GRP1(tier) {
    const more = this._L23_more('L3GRP1', tier);
    if (more) return more;
    const C = 'L3-GRP1';
    if (tier === 1) {
      const n = this.randInt(6, 40);
      const k = this.randInt(2, n - 1);
      const g = this.gcd(k, n);
      const ord = n / g;
      return this.makeMcq(C, 1, "Ordre d'un élément de $\\mathbb{Z}/n\\mathbb{Z}$",
        "Calculer l'ordre d'une classe dans un groupe cyclique",
        `Dans le groupe additif $(\\mathbb{Z}/${n}\\mathbb{Z}, +)$, quel est l'ordre de la classe $\\bar{${k}}$ ?`,
        `$${ord}$`,
        [`$${g}$`, `$${n}$`, `$${k}$`, `$${n - k}$`, `$${2 * ord}$`],
        "L'ordre de $\\bar{k}$ est le plus petit entier $m \\geq 1$ tel que $n$ divise $mk$.",
        `Calcule $${k} \\wedge ${n}$.`,
        `L'ordre de $\\bar{k}$ dans $\\mathbb{Z}/n\\mathbb{Z}$ vaut $\\dfrac{n}{k \\wedge n}$. Ici $${k} \\wedge ${n} = ${g}$, donc l'ordre de $\\bar{${k}}$ est $${n} / ${g} = ${ord}$.`);
    }
    if (tier === 2) {
      if (Math.random() < 0.5) {
        const n = this.randInt(8, 60);
        const phi = this._L3phi(n);
        return this.makeMcq(C, 2, "Générateurs d'un groupe cyclique",
          "Dénombrer les générateurs de $\\mathbb{Z}/n\\mathbb{Z}$ avec l'indicatrice d'Euler",
          `Combien le groupe cyclique $(\\mathbb{Z}/${n}\\mathbb{Z}, +)$ possède-t-il de générateurs ?`,
          `$${phi}$`,
          [`$${n - 1}$`, `$${n - phi}$`, `$${this._L3divisors(n).length}$`, `$${Math.floor(n / 2)}$`, `$${phi / 2}$`],
          "La classe $\\bar{k}$ engendre $\\mathbb{Z}/n\\mathbb{Z}$ si et seulement si $k \\wedge n = 1$.",
          `Décompose $${n}$ en facteurs premiers et utilise $\\varphi(n) = n \\prod_{p \\mid n} \\left(1 - \\frac{1}{p}\\right)$.`,
          `Les générateurs sont les $\\bar{k}$ avec $k \\wedge ${n} = 1$. Leur nombre est $\\varphi(${n})$ ; comme ${this._L3factorTex(n) === String(n) ? `$${n}$ est premier` : `$${n} = ${this._L3factorTex(n)}$`}, on obtient $\\varphi(${n}) = ${phi}$.`);
      }
      const N = this.randChoice([12, 18, 20, 24, 28, 30, 36, 40, 42, 45, 48, 50, 54, 56, 60, 63, 72, 84, 90, 100]);
      const divs = this._L3divisors(N).filter((d) => d > 1 && d < N);
      const d = this.randChoice(divs);
      const non = this.shuffleArray([...Array(N - 2).keys()].map((i) => i + 2).filter((x) => N % x !== 0)).slice(0, 3);
      return this.makeMcq(C, 2, 'Théorème de Lagrange et sous-groupes d\'un groupe cyclique',
        "Utiliser Lagrange et la structure des sous-groupes de $\\mathbb{Z}/n\\mathbb{Z}$",
        `Soit $G$ un groupe cyclique d'ordre $${N}$. Lequel des entiers suivants est l'ordre d'un sous-groupe de $G$ ?`,
        `$${d}$`,
        non.map((x) => `$${x}$`),
        "D'après le théorème de Lagrange, l'ordre d'un sous-groupe divise l'ordre du groupe.",
        "Dans un groupe cyclique d'ordre $n$, il existe exactement un sous-groupe d'ordre $d$ pour chaque diviseur $d$ de $n$.",
        `Par Lagrange, l'ordre d'un sous-groupe divise $${N}$ : seul $${d}$ convient parmi les propositions. Réciproquement, $G$ étant cyclique, il possède un (unique) sous-groupe d'ordre $${d}$.`);
    }
    if (tier === 3) {
      let n;
      let cycles;
      do {
        n = this.randInt(6, 10);
        const perm = this.shuffleArray([...Array(n).keys()].map((i) => i + 1));
        const seen = new Set();
        cycles = [];
        for (let i = 1; i <= n; i++) {
          if (seen.has(i)) continue;
          const cyc = [];
          let j = i;
          while (!seen.has(j)) { seen.add(j); cyc.push(j); j = perm[j - 1]; }
          if (cyc.length > 1) cycles.push(cyc);
        }
      } while (cycles.length < 2);
      const lens = cycles.map((c) => c.length);
      const lcmAll = lens.reduce((a, b) => this.lcm(a, b), 1);
      const sum = lens.reduce((a, b) => a + b, 0);
      const prod = lens.reduce((a, b) => a * b, 1);
      const sig = lens.reduce((s, l) => s * ((l - 1) % 2 ? -1 : 1), 1);
      const sigmaTex = cycles.map((c) => '(' + c.join('\\;') + ')').join('');
      return this.makeMcq(C, 3, "Ordre d'une permutation",
        'Décomposer en cycles disjoints et utiliser le PPCM des longueurs',
        `Dans le groupe symétrique $\\mathfrak{S}_{${n}}$, on considère $\\sigma = ${sigmaTex}$ (produit de cycles à supports disjoints). Quel est l'ordre de $\\sigma$ ?`,
        `$${lcmAll}$`,
        [`$${sum}$`, `$${prod}$`, `$${Math.max(...lens)}$`, `$${n}$`, `$${this._L3fact(n)}$`],
        "Des cycles à supports disjoints commutent.",
        "L'ordre d'un $\\ell$-cycle est $\\ell$ ; l'ordre d'un produit de cycles disjoints est le PPCM des longueurs.",
        `Les longueurs des cycles sont $${lens.join(', ')}$. L'ordre de $\\sigma$ est donc $\\operatorname{ppcm}(${lens.join(', ')}) = ${lcmAll}$. (Au passage, sa signature vaut $\\varepsilon(\\sigma) = ${sig}$.)`);
    }
    if (Math.random() < 0.5) {
      const n = this.randChoice([12, 18, 20, 24, 30, 36, 40, 42, 48, 60, 72, 84, 90]);
      const d = this.randChoice(this._L3divisors(n).filter((x) => x > 2 && x < n));
      const ans = this._L3phi(d);
      return this.makeMcq(C, 4, "Éléments d'ordre donné dans un groupe cyclique",
        'Dénombrer les éléments d\'un ordre fixé dans $\\mathbb{Z}/n\\mathbb{Z}$',
        `Combien d'éléments d'ordre exactement $${d}$ le groupe $(\\mathbb{Z}/${n}\\mathbb{Z}, +)$ contient-il ?`,
        `$${ans}$`,
        [`$${d}$`, `$${n / d}$`, `$${this._L3phi(n)}$`, `$${d - 1}$`, `$${2 * ans}$`, '$1$', `$${d + 1}$`, `$${ans + 1}$`, `$${n}$`],
        `Les éléments d'ordre divisant $${d}$ forment l'unique sous-groupe d'ordre $${d}$, cyclique.`,
        "Dans un groupe cyclique d'ordre $d$, il y a $\\varphi(d)$ générateurs.",
        `Comme $${d}$ divise $${n}$, les éléments d'ordre $${d}$ sont exactement les générateurs de l'unique sous-groupe d'ordre $${d}$ (engendré par $\\bar{${n / d}}$), isomorphe à $\\mathbb{Z}/${d}\\mathbb{Z}$. Il y en a $\\varphi(${d}) = ${ans}$.`);
    }
    const m = this.randInt(4, 18);
    const nn = this.randInt(4, 18);
    const a = this.randInt(1, m - 1);
    const b = this.randInt(1, nn - 1);
    const oa = m / this.gcd(a, m);
    const ob = nn / this.gcd(b, nn);
    const ans = this.lcm(oa, ob);
    return this.makeMcq(C, 4, "Ordre d'un élément d'un produit direct",
      'Utiliser le PPCM des ordres des composantes',
      `Dans le groupe produit $\\mathbb{Z}/${m}\\mathbb{Z} \\times \\mathbb{Z}/${nn}\\mathbb{Z}$, quel est l'ordre de l'élément $(\\bar{${a}}, \\bar{${b}})$ ?`,
      `$${ans}$`,
      [`$${oa * ob}$`, `$${m * nn}$`, `$${oa + ob}$`, `$${this.lcm(m, nn)}$`, `$${Math.max(oa, ob)}$`, `$${2 * ans}$`, `$${ans + 1}$`, `$${this.gcd(oa, ob)}$`],
      "L'ordre de $(x, y)$ est le plus petit $k \\geq 1$ tel que $kx = 0$ et $ky = 0$.",
      "Calcule séparément l'ordre de chaque composante.",
      `L'ordre de $\\bar{${a}}$ dans $\\mathbb{Z}/${m}\\mathbb{Z}$ est $${m} / (${a} \\wedge ${m}) = ${oa}$ et celui de $\\bar{${b}}$ dans $\\mathbb{Z}/${nn}\\mathbb{Z}$ est $${nn} / (${b} \\wedge ${nn}) = ${ob}$. L'ordre du couple est $\\operatorname{ppcm}(${oa}, ${ob}) = ${ans}$.`);
  },
_L3phi(n) {
    let r = n;
    for (const [p] of this._L3factor(n)) r = r / p * (p - 1);
    return r;
  },
_L3GRP1_fams(tier) {
    return { 1: [this._L3GRP1_quot, this._L3GRP1_subgrp], 2: [this._L3GRP1_ordMult], 3: [this._L3GRP1_kerIm, this._L3GRP1_morph], 4: [this._L3GRP1_prodTors] }[tier];
  },
_L3GRP1_quot() {
    const n = this.randChoice([12, 15, 18, 20, 24, 30, 36, 40, 42, 45, 48, 60]);
    let a;
    do { a = this.randInt(2, n - 1); } while (this.gcd(a, n) === 1);
    const g = this.gcd(a, n);
    return this.makeMcq('L3-GRP1', 1, 'Ordre d\'un groupe quotient cyclique',
      'Construire un groupe quotient et calculer son ordre',
      `Dans $G = \\mathbb{Z}/${n}\\mathbb{Z}$, soit $H = \\langle \\overline{${a}} \\rangle$. Quel est l'ordre du groupe quotient $G/H$ ?`,
      `$|G/H| = ${g}$`,
      [n / g, a, n - a, n / a > 1 && Number.isInteger(n / a) ? a : g + 1].filter((x) => x !== g).map((x) => `$|G/H| = ${x}$`),
      `$H$ est engendré par $\\overline{${a}}$ : son ordre est l'ordre de $\\overline{${a}}$ dans $\\mathbb{Z}/${n}\\mathbb{Z}$.`,
      'L\'ordre de $\\overline{a}$ dans $\\mathbb{Z}/n\\mathbb{Z}$ vaut $\\frac{n}{a \\wedge n}$ ; puis Lagrange : $|G/H| = \\frac{|G|}{|H|}$.',
      `$${a} \\wedge ${n} = ${g}$, donc $|H| = ${n / g}$ et $|G/H| = \\frac{${n}}{${n / g}} = ${g}$ (en fait $H = \\langle \\overline{${g}} \\rangle$ et $G/H \\simeq \\mathbb{Z}/${g}\\mathbb{Z}$).`
    );
  },
_L3GRP1_kerIm() {
    let n, m, k;
    do { n = this.randChoice([6, 8, 9, 10, 12, 15, 18, 20, 24]); m = this.randChoice([4, 6, 8, 9, 10, 12, 15]); k = this.randInt(1, m - 1); } while ((k * n) % m !== 0 || m === n);
    const im = m / this.gcd(k, m);
    const ker = n / im;
    const ask = this.randChoice(['ker', 'im']);
    const ans = ask === 'ker' ? ker : im;
    const lab = ask === 'ker' ? '|\\ker f|' : '|\\mathrm{Im} f|';
    return this.makeMcq('L3-GRP1', 3, 'Premier théorème d\'isomorphisme',
      'Appliquer $G/\\ker f \\simeq \\mathrm{Im} f$',
      `Le morphisme $f : \\mathbb{Z}/${n}\\mathbb{Z} \\to \\mathbb{Z}/${m}\\mathbb{Z}$, $\\overline{x} \\mapsto \\overline{${this.coefStr(k, 'x')}}$ est bien défini (car $${m}$ divise $${k} \\times ${n}$). Calculer $${lab}$.`,
      `$${lab} = ${ans}$`,
      [ask === 'ker' ? im : ker, this.gcd(k, m), n, m].filter((x) => x !== ans).map((x) => `$${lab} = ${x}$`),
      '$\\mathrm{Im} f$ est le sous-groupe du groupe d\'arrivée engendré par $f(\\overline{1})$, et le premier théorème d\'isomorphisme donne $|\\ker f| \\times |\\mathrm{Im} f| = |G|$.',
      'Dans $\\mathbb{Z}/q\\mathbb{Z}$, la classe $\\overline{a}$ est d\'ordre $\\frac{q}{a \\wedge q}$ : applique-le à $f(\\overline{1})$, puis déduis l\'autre cardinal du produit.',
      `$\\mathrm{Im} f = \\langle \\overline{${k}} \\rangle$ est d'ordre $\\frac{${m}}{${k} \\wedge ${m}} = ${im}$, et $|\\ker f| = \\frac{${n}}{${im}} = ${ker}$.`
    );
  },
_L3GRP1_subgrp() {
    const n = this.randChoice([12, 18, 20, 24, 28, 30, 36, 40, 42, 44, 45, 48, 50, 52, 54, 56, 60, 63, 72, 75, 80, 84, 90, 96, 100]);
    const F = this._L3factor(n);
    const ans = F.reduce((s, [, e]) => s * (e + 1), 1);
    return this.makeExact('L3-GRP1', 1, 'Nombre de sous-groupes de $\\mathbb{Z}/n\\mathbb{Z}$',
      'Décrire les sous-groupes d\'un groupe cyclique',
      `Combien le groupe cyclique $(\\mathbb{Z}/${n}\\mathbb{Z}, +)$ possède-t-il de sous-groupes (en comptant $\\{\\bar{0}\\}$ et le groupe tout entier) ?`,
      String(ans),
      'Dans un groupe cyclique d\'ordre $n$, il existe exactement un sous-groupe d\'ordre $d$ pour chaque diviseur positif $d$ de $n$.',
      `Tu dois donc compter les diviseurs positifs de $${n} = ${this._L3factorTex(n)}$ : un diviseur s'obtient en choisissant l'exposant de chaque facteur premier.`,
      `Les sous-groupes de $\\mathbb{Z}/${n}\\mathbb{Z}$ sont les $\\langle \\overline{${n}/d} \\rangle$, d'ordre $d$, pour $d$ diviseur de $${n}$. Comme $${n} = ${this._L3factorTex(n)}$, le nombre de diviseurs est $${F.map(([, e]) => `(${e} + 1)`).join(' \\times ')} = ${ans}$ : il y a $${ans}$ sous-groupes.`
    );
  },
_L3GRP1_ordMult() {
    let n, a, k, pw;
    for (;;) {
      n = this.randChoice([7, 9, 11, 13, 14, 15, 17, 18, 19, 20, 21, 22, 26, 27]);
      a = this.randInt(2, n - 2);
      if (this.gcd(a, n) !== 1) continue;
      pw = [a]; while (pw[pw.length - 1] !== 1) pw.push((pw[pw.length - 1] * a) % n);
      k = pw.length;
      if (k >= 3) break;
    }
    const phi = this._L3phi(n);
    const P = (i) => (i === 0 ? String(a) : `${a}^{${i + 1}}`);
    return this.makeExact('L3-GRP1', 2, 'Ordre d\'un élément de $(\\mathbb{Z}/n\\mathbb{Z})^\\times$',
      'Calculer l\'ordre d\'un élément dans un groupe multiplicatif fini',
      `Dans le groupe multiplicatif $(\\mathbb{Z}/${n}\\mathbb{Z})^\\times$, déterminer l'ordre de la classe $\\bar{${a}}$.`,
      String(k),
      `L'ordre de $\\bar{${a}}$ est le plus petit entier $k \\geq 1$ tel que $${a}^k \\equiv 1 \\pmod{${n}}$ ; d'après le théorème de Lagrange, il divise $\\varphi(${n}) = ${phi}$.`,
      `Calcule les puissances successives modulo $${n}$ en réduisant à chaque étape : $${a}^2 \\equiv ${pw[1]} \\pmod{${n}}$, puis continue.`,
      `Modulo $${n}$ : $${pw.map((v, i) => `${P(i)} \\equiv ${v}`).join(', \\ ')}$. La première puissance congrue à $1$ est $${P(k - 1)}$, donc $\\bar{${a}}$ est d'ordre $${k}$ (et $${k}$ divise bien $${phi}$).`
    );
  },
_L3GRP1_morph() {
    let m, n, g;
    do { m = this.randInt(4, 40); n = this.randInt(4, 40); g = this.gcd(m, n); } while (m === n || g < 2 || g === m || g === n);
    return this.makeExact('L3-GRP1', 3, 'Morphismes entre groupes cycliques',
      'Déterminer un morphisme de groupes cycliques par l\'image d\'un générateur',
      `Combien existe-t-il de morphismes de groupes de $(\\mathbb{Z}/${m}\\mathbb{Z}, +)$ dans $(\\mathbb{Z}/${n}\\mathbb{Z}, +)$ ?`,
      String(g),
      `Un morphisme $f$ est déterminé par $y = f(\\bar{1})$, et une valeur $y \\in \\mathbb{Z}/${n}\\mathbb{Z}$ convient si et seulement si $${m}\\,y = \\bar{0}$ (car $\\bar{1}$ est d'ordre $${m}$).`,
      `Il s'agit donc de compter les solutions de $${m}\\,y \\equiv 0 \\pmod{${n}}$ dans $\\mathbb{Z}/${n}\\mathbb{Z}$ ; commence par calculer $${m} \\wedge ${n}$.`,
      `Comme $${m} \\wedge ${n} = ${g}$, $${m}\\,y \\equiv 0 \\pmod{${n}}$ équivaut à $${n / g} \\mid ${m / g}\\,y$, soit $${n / g} \\mid y$ (car $${m / g} \\wedge ${n / g} = 1$). Les solutions sont les multiples de $${n / g}$ modulo $${n}$ : il y en a $${g}$, donc $${g}$ morphismes.`
    );
  },
_L3GRP1_prodTors() {
    let m, n, k, g1, g2;
    do { m = this.randInt(4, 30); n = this.randInt(4, 30); k = this.randInt(2, 12); g1 = this.gcd(k, m); g2 = this.gcd(k, n); } while (m === n || g1 < 2 || g2 < 2 || g1 * g2 === m * n);
    return this.makeExact('L3-GRP1', 4, 'Éléments d\'ordre divisant $k$ dans un produit',
      'Résoudre $kx = 0$ composante par composante dans un produit de groupes cycliques',
      `Dans le groupe $G = \\mathbb{Z}/${m}\\mathbb{Z} \\times \\mathbb{Z}/${n}\\mathbb{Z}$, combien d'éléments $x$ vérifient $${k}x = 0$ (c'est-à-dire ont un ordre divisant $${k}$) ?`,
      String(g1 * g2),
      `$${k}(a, b) = (\\bar{0}, \\bar{0})$ si et seulement si $${k}a = \\bar{0}$ dans $\\mathbb{Z}/${m}\\mathbb{Z}$ et $${k}b = \\bar{0}$ dans $\\mathbb{Z}/${n}\\mathbb{Z}$ : on compte séparément les deux composantes.`,
      `Dans $\\mathbb{Z}/${m}\\mathbb{Z}$, l'équation $${k}a = \\bar{0}$ a exactement $${k} \\wedge ${m} = ${g1}$ solutions (les multiples de $${m / g1}$). Fais de même dans $\\mathbb{Z}/${n}\\mathbb{Z}$.`,
      `$${k}a = \\bar{0}$ dans $\\mathbb{Z}/${m}\\mathbb{Z}$ a $${k} \\wedge ${m} = ${g1}$ solutions et $${k}b = \\bar{0}$ dans $\\mathbb{Z}/${n}\\mathbb{Z}$ en a $${k} \\wedge ${n} = ${g2}$. Il y a donc $${g1} \\times ${g2} = ${g1 * g2}$ éléments de $G$ d'ordre divisant $${k}$.`
    );
  }
});
(window.MathsChapitres = window.MathsChapitres || {})["L3-GRP1"] = "ea8663";
