// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/agregGenAlgebre.js, js/agregGenerators.js : ne pas modifier.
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
generateL3_GRP2(tier) {
    const more = this._L23_more('L3GRP2', tier);
    if (more) return more;
    const C = 'L3-GRP2';
    if (tier === 1) {
      const G = this.randChoice([12, 16, 18, 20, 24, 30, 36, 40, 48, 60, 72, 96, 120]);
      const st = this.randChoice(this._L3divisors(G).filter((d) => d > 1 && d < G));
      const orb = G / st;
      if (Math.random() < 0.5) {
        return this.makeMcq(C, 1, 'Relation orbite-stabilisateur : cardinal d\'une orbite',
          "Calculer le cardinal d'une orbite à partir de l'ordre du stabilisateur",
          `Un groupe fini $G$ d'ordre $${G}$ agit sur un ensemble $X$. Le stabilisateur $G_x$ d'un point $x \\in X$ est d'ordre $${st}$. Quel est le cardinal de l'orbite $\\mathcal{O}_x$ ?`,
          `$${orb}$`,
          [`$${st}$`, `$${G - st}$`, `$${G}$`, `$${G * st}$`, `$1$`],
          'Relation orbite-stabilisateur : $|\\mathcal{O}_x| = [G : G_x]$.',
          `Calcule $\\frac{|G|}{|G_x|}$.`,
          `D'après la relation orbite-stabilisateur, $|\\mathcal{O}_x| = [G : G_x] = \\dfrac{|G|}{|G_x|} = ${G} / ${st} = ${orb}$.`);
      }
      return this.makeMcq(C, 1, 'Relation orbite-stabilisateur : ordre du stabilisateur',
        "Calculer l'ordre d'un stabilisateur à partir du cardinal de l'orbite",
        `Un groupe fini $G$ d'ordre $${G}$ agit sur un ensemble $X$, et l'orbite d'un point $x$ compte $${orb}$ éléments. Quel est l'ordre du stabilisateur $G_x$ ?`,
        `$${st}$`,
        [`$${orb}$`, `$${G - orb}$`, `$${G}$`, `$${G * orb}$`, `$1$`],
        'Relation orbite-stabilisateur : $|G| = |\\mathcal{O}_x| \\times |G_x|$.',
        `Calcule $\\frac{|G|}{|\\mathcal{O}_x|}$.`,
        `D'après la relation orbite-stabilisateur, $|G_x| = \\dfrac{|G|}{|\\mathcal{O}_x|} = ${G} / ${orb} = ${st}$.`);
    }
    if (tier === 2) {
      const n = this.randInt(4, 8);
      const k = this.randInt(2, n);
      const f = (x) => this._L3fact(x);
      const ans = f(n) / (f(n - k) * k);
      return this.makeMcq(C, 2, 'Dénombrement de cycles dans le groupe symétrique',
        'Compter les $k$-cycles de $\\mathfrak{S}_n$',
        `Combien le groupe symétrique $\\mathfrak{S}_{${n}}$ contient-il de ${k}-cycles ?`,
        `$${ans}$`,
        [`$${f(n) / (f(k) * f(n - k))}$`, `$${f(n) / f(n - k)}$`, `$${f(k - 1)}$`, `$${f(n) / k}$`, `$${f(n)}$`, `$${2 * ans}$`, `$${n * k}$`, `$${ans + n}$`],
        `Choisis d'abord le support du cycle ($\\binom{${n}}{${k}}$ possibilités).`,
        `Sur un support fixé de $${k}$ éléments, compte les ordres cycliques possibles : il y en a $(${k} - 1)!$.`,
        `Un ${k}-cycle est déterminé par son support ($\\binom{${n}}{${k}} = ${f(n) / (f(k) * f(n - k))}$ choix) et par l'ordre cyclique de ses éléments ($(${k} - 1)! = ${f(k - 1)}$ choix). Il y a donc $${f(n) / (f(k) * f(n - k))} \\times ${f(k - 1)} = ${ans}$ cycles de longueur $${k}$ dans $\\mathfrak{S}_{${n}}$.`);
    }
    if (tier === 3) {
      let p;
      let a;
      let m;
      let N;
      do {
        p = this.randChoice([2, 3, 5, 7]);
        a = this.randInt(1, 3);
        m = this.randInt(2, 40);
        N = p ** a * m;
      } while (m % p === 0 || N > 1000 || N < 12);
      const dm = this._L3divisors(m);
      const ans = dm.filter((d) => d % p === 1 % p);
      const fmt = (s) => `$n_{${p}} \\in \\{${[...new Set(s)].sort((x, y) => x - y).join(', ')}\\}$`;
      const cands = [fmt(dm), fmt([1]), fmt([...ans, p]), fmt([1, p + 1]), fmt([1, m]), fmt(this._L3divisors(N).filter((d) => d % p === 0 || d === 1))];
      if (ans.length > 1) cands.push(fmt(ans.slice(0, -1)));
      return this.makeMcq(C, 3, 'Théorèmes de Sylow : nombre de $p$-Sylow',
        'Appliquer les congruences et divisibilités de Sylow',
        `Soit $G$ un groupe d'ordre $${N} = ${this._L3factorTex(N)}$. D'après les théorèmes de Sylow, quelles sont les valeurs possibles du nombre $n_{${p}}$ de ${p}-sous-groupes de Sylow de $G$ ?`,
        fmt(ans),
        cands,
        `Écris $|G| = ${p}^{${a}} \\times ${m}$ avec $${p}$ ne divisant pas $${m}$.`,
        `On a $n_{${p}} \\equiv 1 \\pmod{${p}}$ et $n_{${p}}$ divise $${m}$.`,
        `Ici $|G| = ${this.pow(String(p), a)} \\times ${m}$. Les théorèmes de Sylow imposent $n_{${p}} \\mid ${m}$ et $n_{${p}} \\equiv 1 \\pmod{${p}}$. Les diviseurs de $${m}$ sont $${dm.join(', ')}$ ; ceux congrus à $1$ modulo $${p}$ sont $${ans.join(', ')}$. ${ans.length === 1 ? `Donc $n_{${p}} = 1$ : le ${p}-Sylow est distingué dans $G$.` : ''}`);
    }
    if (Math.random() < 0.5) {
      const p = this.randChoice([5, 7, 11]);
      const k = this.randInt(1, 4);
      const Xc = this.randInt(p + 1, 120);
      const r = Xc % p;
      const others = [...Array(p).keys()].filter((x) => x !== r);
      return this.makeMcq(C, 4, 'Action d\'un $p$-groupe : points fixes modulo $p$',
        'Utiliser la formule des classes pour un $p$-groupe',
        `Un groupe $G$ d'ordre $${p}^{${k}}$ agit sur un ensemble fini $X$ de cardinal $${Xc}$. On note $X^G$ l'ensemble des points fixes. Quel est le reste de la division euclidienne de $|X^G|$ par $${p}$ ?`,
        `$${r}$`,
        [...this.shuffleArray(others).slice(0, 3).map((x) => `$${x}$`), `$${Xc}$`],
        'Les orbites non réduites à un point ont un cardinal qui divise $|G|$ et est différent de $1$.',
        `Chaque orbite non triviale a donc un cardinal multiple de $${p}$.`,
        `$X$ est réunion disjointe des orbites. Une orbite a pour cardinal un diviseur de $${p}^{${k}}$ : c'est $1$ (point fixe) ou un multiple de $${p}$. Donc $|X| \\equiv |X^G| \\pmod{${p}}$, soit $|X^G| \\equiv ${Xc} \\equiv ${r} \\pmod{${p}}$.${r !== 0 ? ' En particulier, l\'action possède au moins un point fixe.' : ''}`);
    }
    const pairs = [[3, 5], [3, 11], [5, 7], [3, 17], [5, 29], [7, 11], [5, 13], [3, 23], [5, 17], [7, 13], [11, 13], [3, 29], [5, 19], [7, 17], [11, 17], [13, 17], [5, 23], [7, 19]];
    const [p, q] = this.randChoice(pairs);
    if (Math.random() < 0.5) {
      return this.makeMcq(C, 4, 'Sylow : groupes d\'ordre $pq$',
        'Montrer qu\'un $p$-Sylow est distingué',
        `Soit $G$ un groupe d'ordre $${p * q} = ${p} \\times ${q}$. Combien $G$ possède-t-il de sous-groupes d'ordre $${p}$ ?`,
        '$1$',
        [`$${q}$`, `$${p}$`, `$${q + 1}$`, `$${p + 1}$`],
        `$n_{${p}}$ divise $${q}$ et $n_{${p}} \\equiv 1 \\pmod{${p}}$.`,
        `Regarde si $${q} \\equiv 1 \\pmod{${p}}$.`,
        `Par Sylow, $n_{${p}} \\in \\{1, ${q}\\}$ et $n_{${p}} \\equiv 1 \\pmod{${p}}$. Or $${q} \\equiv ${q % p} \\pmod{${p}}$, donc $n_{${p}} = 1$ : il y a un unique sous-groupe d'ordre $${p}$, distingué. (De même $n_{${q}} = 1$, et $G \\simeq \\mathbb{Z}/${p * q}\\mathbb{Z}$.)`);
    }
    return this.makeMcq(C, 4, 'Sylow : classification des groupes d\'ordre $pq$',
      'Conclure à la cyclicité par les théorèmes de Sylow',
      `Soit $G$ un groupe d'ordre $${p * q} = ${p} \\times ${q}$. À quel groupe $G$ est-il nécessairement isomorphe ?`,
      `$\\mathbb{Z}/${p * q}\\mathbb{Z}$`,
      [`$\\mathbb{Z}/${p}\\mathbb{Z} \\times \\mathbb{Z}/${p}\\mathbb{Z}$`, `$D_{${(p * q) / 2 === Math.floor((p * q) / 2) ? (p * q) / 2 : q}}$`, `$\\mathfrak{S}_{${p}}$`, `$\\mathbb{Z}/${q}\\mathbb{Z}$`],
      `Compte les ${p}-Sylow et les ${q}-Sylow.`,
      'Deux sous-groupes distingués d\'intersection triviale dont le produit des ordres vaut $|G|$ donnent un produit direct.',
      `On a $n_{${q}} \\mid ${p}$ et $n_{${q}} \\equiv 1 \\pmod{${q}}$, donc $n_{${q}} = 1$ ; et $n_{${p}} \\mid ${q}$ avec $n_{${p}} \\equiv 1 \\pmod{${p}}$ et $${q} \\not\\equiv 1 \\pmod{${p}}$, donc $n_{${p}} = 1$. Les deux Sylow $P$ et $Q$ sont distingués, $P \\cap Q = \\{e\\}$, donc $G \\simeq P \\times Q \\simeq \\mathbb{Z}/${p}\\mathbb{Z} \\times \\mathbb{Z}/${q}\\mathbb{Z} \\simeq \\mathbb{Z}/${p * q}\\mathbb{Z}$ (lemme chinois).`);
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
_L3GRP2_fams(tier) {
    return { 1: [this._L3GRP2_dihedral], 2: [this._L3GRP2_sign, this._L3GRP2_dihColor], 3: [this._L3GRP2_sylCard, this._L3GRP2_sylElts] }[tier];
  },
_L3GRP2_dihedral() {
    const n = this.randInt(5, 12);
    if (Math.random() < 0.6) {
      const k = this.randInt(2, n - 1);
      const g = this.gcd(n, k);
      const ord = n / g;
      return this.makeMcq('L3-GRP2', 1, 'Ordre d\'une rotation du groupe diédral',
        'Calculer l\'ordre de $r^k$ dans $D_n$',
        `Dans le groupe diédral $D_{${n}}$, formé des isométries d'un polygone régulier à $${n}$ côtés, $r$ désigne la rotation d'angle $\\frac{2\\pi}{${n}}$. Quel est l'ordre de l'élément $r^{${k}}$ ?`,
        `$${ord}$`,
        [n, k, g, 2, 2 * n, ord * 2, ord + 1].map((v) => `$${v}$`),
        '$r$ est d\'ordre $n$ dans $D_n$, et dans un groupe cyclique l\'ordre de $r^k$ est $\\frac{n}{n \\wedge k}$.',
        `Calcule d'abord $${n} \\wedge ${k}$.`,
        `$${n} \\wedge ${k} = ${g}$, donc $r^{${k}}$ est d'ordre $\\frac{${n}}{${g}} = ${ord}$.`);
    }
    const ans = n % 2 ? n : n + 1;
    return this.makeMcq('L3-GRP2', 1, 'Éléments d\'ordre 2 du groupe diédral',
      'Dénombrer les réflexions et les rotations d\'ordre 2 de $D_n$',
      `Combien d'éléments d'ordre $2$ le groupe diédral $D_{${n}}$, formé des isométries d'un polygone régulier à $${n}$ côtés, contient-il ?`,
      `$${ans}$`,
      [n % 2 ? n + 1 : n, n - 1, 2 * n, 1, 2, Math.floor(n / 2)].map((v) => `$${v}$`),
      'Les éléments de $D_n$ sont les $n$ rotations $r^k$ et les $n$ réflexions $r^k s$.',
      'Les réflexions sont d\'ordre $2$ ; une rotation $r^k$ non triviale l\'est seulement si $2k \\equiv 0 \\pmod n$.',
      `Les $${n}$ réflexions sont d'ordre $2$. ${n % 2 ? `Comme $${n}$ est impair, aucune rotation non triviale n'est d'ordre $2$` : `Comme $${n}$ est pair, seule la rotation $r^{${n / 2}}$, symétrie centrale, est d'ordre $2$ parmi les rotations`}. Il y a donc $${ans}$ éléments d'ordre $2$.`);
  },
_L3GRP2_dihColor() {
    const n = this.randInt(3, 6);
    const c = this.randInt(2, 5);
    let fixRot = 0;
    for (let k = 0; k < n; k++) fixRot += c ** this.gcd(n, k);
    const fixRef = n % 2 ? n * c ** ((n + 1) / 2) : (n / 2) * c ** (n / 2 + 1) + (n / 2) * c ** (n / 2);
    const ans = (fixRot + fixRef) / (2 * n);
    const nom = { 3: 'triangle équilatéral', 4: 'carré', 5: 'pentagone régulier', 6: 'hexagone régulier' }[n];
    return this._L23_mcq('L3-GRP2', 2, 'Coloriages d\'un polygone à isométrie près',
      'Appliquer la formule de Burnside au groupe diédral',
      `On colorie les sommets d'un ${nom} avec $${c}$ couleurs, sans obligation d'utiliser toutes les couleurs. Combien y a-t-il de coloriages à isométrie du polygone près ?`,
      `$${ans}$`,
      [c ** n, fixRot / n, Math.floor(c ** n / (2 * n)), fixRef / n, ans + 1, ans + 2].map((v) => `$${v}$`),
      'Le nombre cherché est le nombre d\'orbites de l\'action de $D_n$ sur les coloriages : utilise la formule de Burnside.',
      `$D_{${n}}$ a $${2 * n}$ éléments. Un élément qui a $\\ell$ cycles sur les sommets fixe $${c}^\\ell$ coloriages.`,
      `Rotations : $\\sum_{k=0}^{${n - 1}} ${c}^{${n} \\wedge k} = ${fixRot}$. Réflexions : ${n % 2 ? `chacune des $${n}$ a $${(n + 1) / 2}$ cycles, soit $${fixRef}$ coloriages fixes au total` : `$${n / 2}$ réflexions à $${n / 2 + 1}$ cycles et $${n / 2}$ à $${n / 2}$ cycles, soit $${fixRef}$ coloriages fixes au total`}. Burnside donne $\\frac{${fixRot} + ${fixRef}}{${2 * n}} = ${ans}$.`,
      String(ans), 'Saisir un nombre entier.');
  },
_L3GRP2_sign() {
    const n = this.randInt(5, 7);
    const s = this.shuffleArray(Array.from({ length: n }, (_, i) => i + 1));
    let inv = 0;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (s[i] > s[j]) inv++;
    const eps = inv % 2 ? -1 : 1;
    return this.makeMcq('L3-GRP2', 2, 'Signature d\'une permutation',
      'Décomposer en cycles disjoints et calculer la signature',
      `Calculer la signature $\\varepsilon(\\sigma)$ de la permutation $\\sigma = \\begin{pmatrix} ${Array.from({ length: n }, (_, i) => i + 1).join(' & ')} \\\\ ${s.join(' & ')} \\end{pmatrix}$ de $\\mathfrak{S}_{${n}}$.`,
      `$\\varepsilon(\\sigma) = ${eps}$`,
      [`$\\varepsilon(\\sigma) = ${-eps}$`, '$\\varepsilon(\\sigma) = 0$', `$\\varepsilon(\\sigma) = ${inv}$`],
      'Décompose $\\sigma$ en produit de cycles à supports disjoints.',
      'Un cycle de longueur $\\ell$ a pour signature $(-1)^{\\ell - 1}$ ; on peut aussi compter les inversions.',
      `$\\sigma$ présente $${inv}$ inversions (couples $i < j$ avec $\\sigma(i) > \\sigma(j)$), donc $\\varepsilon(\\sigma) = ${inv === 1 ? '' : `(-1)^{${inv}} = `}${eps}$.`
    );
  },
_L3GRP2_sylCard() {
    const p = this.randChoice([2, 3, 5]);
    const e = this.randInt(1, p === 2 ? 4 : 2);
    const m = this.randChoice([3, 5, 7, 11, 13, 15, 21].filter((x) => x % p !== 0));
    const n = p ** e * m;
    return this.makeMcq('L3-GRP2', 3, 'Ordre d\'un $p$-sous-groupe de Sylow',
      'Identifier l\'ordre des $p$-Sylow à partir de la factorisation de $|G|$',
      `Soit $G$ un groupe d'ordre $${n}$. Quel est l'ordre d'un $${p}$-sous-groupe de Sylow de $G$ ?`,
      `$${p ** e}$`,
      [p, p ** (e + 1), m, n / p].filter((x) => x !== p ** e).map((x) => `$${x}$`),
      `Factorise $${n}$ et isole la plus grande puissance de $${p}$ qui le divise.`,
      'Un $p$-Sylow de $G$ est un sous-groupe d\'ordre $p^{\\alpha}$ où $|G| = p^{\\alpha} m$ avec $p \\nmid m$.',
      `$${n} = ${this.pow(String(p), e)} \\times ${m}$ avec $${p} \\nmid ${m}$ : les $${p}$-Sylow sont d'ordre $${p ** e}$ (ils existent par le premier théorème de Sylow).`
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
  },
_L3GRP2_sylElts() {
    const [p, N, np] = this.randChoice([
      [3, 12, 4], [3, 24, 4], [3, 21, 7], [3, 39, 13], [3, 42, 7], [3, 48, 4], [3, 57, 19], [3, 60, 10], [3, 84, 7],
      [3, 93, 31], [3, 111, 37], [3, 120, 10], [3, 120, 4], [3, 168, 28],
      [5, 55, 11], [5, 60, 6], [5, 110, 11], [5, 120, 6], [5, 155, 31], [5, 205, 41],
      [7, 56, 8], [7, 168, 8], [7, 203, 29]
    ]);
    const m = N / p, ans = np * (p - 1);
    return this.makeExact('L3-GRP2', 3, 'Sylow : nombre d\'éléments d\'ordre $p$',
      'Dénombrer des éléments à l\'aide des sous-groupes de Sylow',
      `Soit $G$ un groupe d'ordre $${N} = ${p} \\times ${m}$. On suppose que $G$ possède exactement $${np}$ sous-groupes de Sylow d'ordre $${p}$ (une telle situation est réalisée par au moins un groupe). Combien $G$ possède-t-il d'éléments d'ordre $${p}$ ?`,
      String(ans),
      `Un élément d'ordre $${p}$ engendre un sous-groupe d'ordre $${p}$, qui est un $${p}$-Sylow puisque $${p}^2$ ne divise pas $${N}$.`,
      `Deux $${p}$-Sylow distincts sont d'ordre premier : leur intersection est réduite à $\\{e\\}$. Chacun contient $${p - 1}$ éléments d'ordre $${p}$.`,
      `Chaque élément d'ordre $${p}$ appartient à un unique $${p}$-Sylow, et chacun des $${np}$ Sylow contient $${p - 1}$ éléments d'ordre $${p}$ (tous ses éléments sauf $e$). D'où $${np} \\times ${p - 1} = ${ans}$ éléments d'ordre $${p}$. (Compatibilité : $${np} \\equiv 1 \\pmod{${p}}$ et $${np} \\mid ${m}$.)`
    );
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const pick = (arr) => window.MathsGenUtils.randChoice(arr);
const SOURCES = {
'agreg-03': ['L3-GRP1', 'L3-GRP2']
};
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
        q = useDed ? ded(t, chapterId) : window.MathsAdvancedGenerators.generate(pick(sources), t + 1);
      } catch (e) {
        q = null;
      }
      if (!q || !q.statement) return null;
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
(window.MathsChapitres = window.MathsChapitres || {})["agreg-03"] = "f181bc";
