// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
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
(window.MathsChapitres = window.MathsChapitres || {})["L3-GRP2"] = "ea8663";
