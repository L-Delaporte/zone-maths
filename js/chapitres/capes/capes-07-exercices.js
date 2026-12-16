// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
_cp_perm(n) {
    let p;
    do { p = this.shuffleArray([...Array(n).keys()].map((i) => i + 1)); } while (p.every((x, i) => x === i + 1));
    return p;
  },
_cp_cycles(p) {
    const seen = new Set(); const out = [];
    for (let i = 1; i <= p.length; i++) {
      if (seen.has(i)) continue;
      const c = [];
      let j = i;
      while (!seen.has(j)) { seen.add(j); c.push(j); j = p[j - 1]; }
      if (c.length > 1) out.push(c);
    }
    return out;
  },
_cp_two(p) {
    return `\\begin{pmatrix} ${p.map((_, i) => i + 1).join(' & ')} \\\\ ${p.join(' & ')} \\end{pmatrix}`;
  },
gen_capes_07(t) {
    if (this._cp_static()) return null;
    const C = 'capes-07';
    if (t === 1 && this.randInt(0, 1)) {
      const n1 = this.randInt(4, 7);
      const s1 = this._cp_perm(n1);
      const t1 = this._cp_perm(n1);
      const k1 = this.randInt(1, n1);
      const mid = t1[k1 - 1];
      const im = s1[mid - 1];
      return this.makeExact(C, 1, 'Image par une composée de permutations',
        'Composer deux permutations',
        `Dans $\\mathcal{S}_{${n1}}$, on considère $\\sigma = ${this._cp_two(s1)}$ et $\\tau = ${this._cp_two(t1)}$. Déterminer $(\\sigma \\circ \\tau)(${k1})$.`,
        String(im),
        '$(\\sigma \\circ \\tau)(k) = \\sigma(\\tau(k))$ : on applique d\'abord $\\tau$, puis $\\sigma$.',
        `La permutation $\\tau$ envoie $${k1}$ sur $${mid}$.`,
        `$\\tau(${k1}) = ${mid}$ et $\\sigma(${mid}) = ${im}$, donc $(\\sigma \\circ \\tau)(${k1}) = ${im}$.`,
        { instruction: 'Saisir un nombre entier.' });
    }
    if (t === 2 && Math.random() < 0.3) {
      const n = this.randInt(3, 24); const k = this.randInt(1, n - 1);
      const refl = this.randInt(0, 3) === 0;
      const g = this.gcd(n, k); const ord = refl ? 2 : n / g;
      const elt = `${this.pow('r', k)}${refl ? 's' : ''}`;
      return this.makeExact(C, 2, 'Ordre d\'un élément du groupe diédral',
        'Calculer l\'ordre d\'une isométrie d\'un polygone régulier',
        `Dans le groupe diédral $D_{${n}}$ des isométries d'un polygone régulier à $${n}$ côtés, d'ordre $${2 * n}$, on note $r$ la rotation d'angle $\\frac{2\\pi}{${n}}$ et $s$ une symétrie axiale. Quel est l'ordre de $${elt}$ ?`,
        String(ord),
        refl ? `Calcule le carré de $${elt}$ en utilisant $srs = r^{-1}$.` : 'L\'ordre de $r^k$ est le plus petit entier $m \\ge 1$ tel que $n$ divise $km$.',
        refl ? 'On a $sr^ks = r^{-k}$ pour tout entier $k$.' : `Ici $\\operatorname{pgcd}(${n}, ${k}) = ${g}$.`,
        refl
          ? `$(${elt})^2 = ${this.pow('r', k)}\\left(s${this.pow('r', k)}s\\right) = ${this.pow('r', k)}r^{-${k}} = \\mathrm{id}$, et $${elt} \\ne \\mathrm{id}$ car c'est une symétrie axiale : l'ordre vaut $2$.`
          : `$${elt}$ a pour ordre $\\frac{n}{\\operatorname{pgcd}(n, k)} = \\frac{${n}}{${g}} = ${ord}$.`,
        { instruction: 'Saisir un nombre entier.' });
    }
    if (t === 1 || t === 2) {
      const n = this.randInt(5, 8);
      const p = this._cp_perm(n);
      const cyc = this._cp_cycles(p);
      const cycTex = cyc.map((c) => `(${c.join('\\;')})`).join('');
      if (t === 1) {
        const ord = cyc.reduce((l, c) => this.lcm(l, c.length), 1);
        return this.makeExact(C, 1, 'Ordre d\'une permutation',
          'Décomposer en cycles à supports disjoints',
          `Dans $\\mathcal{S}_{${n}}$, quel est l'ordre de $\\sigma = ${this._cp_two(p)}$ ?`,
          String(ord),
          'Décompose $\\sigma$ en cycles à supports disjoints.',
          'L\'ordre est le PPCM des longueurs des cycles.',
          cyc.length === 1
            ? `$\\sigma = ${cycTex}$ est un cycle de longueur $${ord}$ : son ordre est $${ord}$.`
            : `$\\sigma = ${cycTex}$ (cycles de longueurs $${cyc.map((c) => c.length).join(', ')}$), qui commutent : l'ordre est $\\operatorname{ppcm}(${cyc.map((c) => c.length).join(', ')}) = ${ord}$.`,
          { instruction: 'Saisir un nombre entier.' });
      }
      const sgn = cyc.reduce((s, c) => s * (c.length % 2 ? 1 : -1), 1);
      let inv = 0;
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (p[i] > p[j]) inv++;
      if (this.randInt(0, 1)) {
        return this.makeExact(C, 2, 'Nombre d\'inversions d\'une permutation',
          'Calculer la signature par le nombre d\'inversions',
          `Dans $\\mathcal{S}_{${n}}$, combien d'inversions (couples $i < j$ tels que $\\sigma(i) > \\sigma(j)$) possède $\\sigma = ${this._cp_two(p)}$ ?`,
          String(inv),
          'Pour chaque position $i$, compte les valeurs plus petites situées à sa droite dans la seconde ligne.',
          '$\\varepsilon(\\sigma) = (-1)^{N}$ où $N$ est le nombre d\'inversions : contrôle avec les cycles.',
          `En parcourant la seconde ligne $${p.join(', ')}$ : ${p.map((x, i) => p.slice(i + 1).filter((y) => y < x).length).join(' + ')} $= ${inv}$ inversions. Contrôle : $\\sigma = ${cycTex}$ donne $\\varepsilon(\\sigma) = ${sgn} = ${this.pow('(-1)', inv)}$.`,
          { instruction: 'Saisir un nombre entier.' });
      }
      return this.makeExact(C, 2, 'Signature d\'une permutation',
        'Calculer une signature à partir de la décomposition en cycles',
        `Dans $\\mathcal{S}_{${n}}$, quelle est la signature $\\varepsilon(\\sigma)$ de $\\sigma = ${this._cp_two(p)}$ ?`,
        String(sgn),
        'Un cycle de longueur $k$ a pour signature $(-1)^{k-1}$.',
        'Décompose $\\sigma$ en cycles à supports disjoints, puis multiplie les signatures.',
        `$\\sigma = ${cycTex}$, d'où $\\varepsilon(\\sigma) = ${cyc.map((c) => this.pow('(-1)', c.length - 1)).join(' \\times ')} = ${sgn}$.`,
        { instruction: 'Saisir 1 ou -1.' });
    }
    if (t === 3) {
      if (Math.random() < 0.3) {
        if (this.randInt(0, 1) === 1) {
          const n = this.randInt(3, 24);
          const v = n % 2 ? n : n + 1;
          return this.makeExact(C, 3, 'Éléments d\'ordre 2 du groupe diédral',
            'Dénombrer les éléments d\'ordre 2 du groupe d\'isométries d\'un polygone',
            `Combien le groupe diédral $D_{${n}}$ des isométries d'un polygone régulier à $${n}$ côtés contient-il d'éléments d'ordre $2$ ?`,
            String(v),
            'Sépare les symétries axiales et les rotations.',
            'Une rotation de centre le centre du polygone est d\'ordre $2$ seulement si son angle vaut $\\pi$.',
            `Les $${n}$ symétries axiales sont d'ordre $2$. Une rotation d'angle $\\pi$ appartient à $D_{${n}}$ si et seulement si $${n}$ est pair. ${n % 2 ? `Ici $${n}$ est impair` : `Ici $${n}$ est pair`}, donc il y a $${v}$ éléments d'ordre $2$.`,
            { instruction: 'Saisir un nombre entier.' });
        }
        const n = this.randInt(3, 12);
        const axial = this.randInt(0, 1) === 1;
        const tr = axial ? Math.floor((n - 1) / 2) : n - 1;
        const sg = tr % 2 ? -1 : 1;
        return this.makeExact(C, 3, 'Action d\'une isométrie sur les sommets d\'un polygone',
          'Relier isométries d\'un polygone et permutations de ses sommets',
          `On numérote de $1$ à $${n}$, dans le sens direct, les sommets d'un polygone régulier à $${n}$ côtés. Quelle est la signature de la permutation des sommets induite par ${axial ? 'la symétrie axiale dont l\'axe passe par le sommet $1$' : `la rotation d'angle $\\frac{2\\pi}{${n}}$ autour du centre`} ?`,
          String(sg),
          axial ? 'Décompose cette permutation en transpositions : les sommets symétriques par rapport à l\'axe sont échangés.' : 'La permutation induite est un cycle de longueur $n$.',
          axial ? 'Compte les sommets situés sur l\'axe, selon la parité de $n$.' : 'Un cycle de longueur $k$ a pour signature $(-1)^{k-1}$.',
          axial
            ? `L'axe passe par ${n % 2 ? 'le seul sommet $1$' : 'deux sommets opposés'}. Les $${n % 2 ? n - 1 : n - 2}$ autres sommets sont échangés${tr === 1 ? '' : ' par paires'} : ${tr === 1 ? 'la permutation est une transposition, de signature $-1$' : `la permutation est un produit de $${tr}$ transpositions à supports disjoints, de signature $${this.pow('(-1)', tr)} = ${sg}$`}.`
            : `La permutation induite est le cycle $(${n <= 4 ? Array.from({ length: n }, (_, i) => i + 1).join('\\;') : `1\\;2\\;\\cdots\\;${n}`})$ de longueur $${n}$, de signature $${this.pow('(-1)', n - 1)} = ${sg}$.`,
          { instruction: 'Saisir 1 ou -1.' });
      }
      if (Math.random() < 0.35) {
        if (this.randInt(0, 1) === 1) {
          const n = this.randInt(5, 8);
          const sg = this._cp_perm(n);
          const ta = this._cp_perm(n);
          const cycS = this._cp_cycles(sg);
          const sTex = cycS.map((c) => `(${c.join('\\;')})`).join('');
          const rTex = cycS.map((c) => `(${c.map((x) => ta[x - 1]).join('\\;')})`).join('');
          const k = this.randInt(1, n);
          const j = ta.indexOf(k) + 1;
          const m = sg[j - 1];
          const ans = ta[m - 1];
          return this.makeExact(C, 3, 'Conjugaison dans le groupe symétrique',
            'Calculer un conjugué $\\tau\\sigma\\tau^{-1}$ en renommant les éléments des cycles',
            `Dans $\\mathcal{S}_{${n}}$, on considère $\\sigma = ${sTex}$ (décomposition en cycles à supports disjoints) et $\\tau = ${this._cp_two(ta)}$. Déterminer $(\\tau \\circ \\sigma \\circ \\tau^{-1})(${k})$.`,
            String(ans),
            'Si $\\sigma = (a_1\\; a_2\\; \\cdots\\; a_p)\\cdots$, alors $\\tau\\sigma\\tau^{-1} = (\\tau(a_1)\\; \\tau(a_2)\\; \\cdots\\; \\tau(a_p))\\cdots$ : on remplace chaque élément des cycles par son image par $\\tau$. On peut aussi calculer directement $\\tau(\\sigma(\\tau^{-1}(k)))$.',
            `Commence par l'antécédent de $${k}$ par $\\tau$ : $\\tau(${j}) = ${k}$.`,
            `$\\tau^{-1}(${k}) = ${j}$, $\\sigma(${j}) = ${m}$ et $\\tau(${m}) = ${ans}$, donc $(\\tau \\circ \\sigma \\circ \\tau^{-1})(${k}) = ${ans}$. Contrôle par renommage : $\\tau\\sigma\\tau^{-1} = ${rTex}$, qui a le même type cyclique que $\\sigma$ ; c'est le sens direct de la caractérisation des classes de conjugaison de $\\mathcal{S}_n$.`,
            { instruction: 'Saisir un nombre entier.' });
        }
        const p = this.randChoice([2, 3]);
        const n = this.randInt(4, 8);
        const J = Math.floor(n / p);
        const terms = [];
        for (let j = 1; j <= J; j++) terms.push(this._cp_fact(n) / (p ** j * this._cp_fact(j) * this._cp_fact(n - p * j)));
        const tot = terms.reduce((x, y) => x + y, 0);
        return this.makeExact(C, 3, 'Nombre d\'éléments d\'ordre donné',
          'Relier l\'ordre d\'une permutation à son type cyclique',
          `Combien d'éléments d'ordre $${p}$ le groupe $\\mathcal{S}_{${n}}$ contient-il ?`,
          String(tot),
          `L'ordre d'une permutation est le PPCM des longueurs de ses cycles. Comme $${p}$ est premier, une permutation est d'ordre $${p}$ si et seulement si elle est produit de $j \\ge 1$ cycles de longueur $${p}$ à supports disjoints.`,
          J === 1
            ? `Ici seul $j = 1$ est possible : compte les cycles de longueur $${p}$, en divisant le nombre de suites de $${p}$ éléments distincts par les $${p}$ écritures d'un même cycle.`
            : `Ici ${J === 2 ? '$j = 1$ ou $j = 2$' : `$j$ varie de $1$ à $${J}$`}. Pour $j = 1$, il y a $${terms[0]}$ ${p === 2 ? 'transpositions' : 'cycles de longueur $3$'}.`,
          `Le nombre de produits de $j$ cycles disjoints de longueur $${p}$ dans $\\mathcal{S}_{${n}}$ est $\\frac{${n}!}{${p}^{j}\\,j!\\,(${n} - ${p}j)!}$ : on range les éléments, puis on divise par les $${p}$ écritures de chaque cycle, par l'ordre des $j$ cycles et par l'ordre des points fixes. ${J === 1 ? `Ici seul $j = 1$ est possible, d'où $${tot}$ éléments.` : `Pour ${J === 2 ? '$j = 1$ et $j = 2$' : `$j = 1, \\dots, ${J}$`}, on obtient $${terms.join(' + ')} = ${tot}$ éléments.`}`,
          { instruction: 'Saisir un nombre entier.' });
      }
      if (Math.random() < 0.3) {
        const [l1, l2] = this.randChoice([[2, 2], [2, 2], [3, 2], [3, 2], [3, 3], [4, 2]]);
        const n = this.randInt(l1 + l2, 9); const fx = n - l1 - l2;
        const den = l1 * l2 * (l1 === l2 ? 2 : 1) * this._cp_fact(fx);
        const v = this._cp_fact(n) / den;
        return this.makeExact(C, 3, 'Cardinal d\'un type de cycles',
          'Dénombrer les permutations d\'un type cyclique donné',
          `Combien d'éléments de $\\mathcal{S}_{${n}}$ sont des produits de deux cycles à supports disjoints de longueurs $${l1}, ${l2}$ (les autres points étant fixes) ?`,
          String(v),
          'Choisis le support de chaque cycle, puis son ordre circulaire.',
          l1 === l2 ? 'Les deux cycles ont la même longueur : l\'ordre dans lequel on les choisit ne compte pas, divise par $2$.' : 'Un cycle de longueur $k$ sur un support fixé peut s\'écrire de $(k - 1)!$ façons.',
          `On choisit le support du cycle de longueur $${l1}$ ($\\binom{${n}}{${l1}}$ choix, puis $${this._cp_fact(l1 - 1)}$ cycle${l1 > 2 ? 's' : ''}), puis celui du cycle de longueur $${l2}$ parmi les $${n - l1}$ restants ($\\binom{${n - l1}}{${l2}}$ choix, puis $${this._cp_fact(l2 - 1)}$ cycle${l2 > 2 ? 's' : ''})${l1 === l2 ? ', et on divise par $2$ car les deux cycles jouent le même rôle' : ''}. Au total, $\\frac{${n}!}{${l1} \\times ${l2}${l1 === l2 ? ' \\times 2' : ''}${fx > 1 ? ` \\times ${fx}!` : ''}} = ${v}$.`,
          { instruction: 'Saisir un nombre entier.' });
      }
      const n = this.randInt(4, 9);
      const k = this.randInt(2, n);
      const v = this._cp_fact(n) / (this._cp_fact(n - k) * k);
      return this.makeExact(C, 3, 'Dénombrement des cycles',
        'Dénombrer les permutations d\'un type cyclique donné',
        `Combien le groupe $\\mathcal{S}_{${n}}$ contient-il de cycles de longueur $${k}$ ?`,
        String(v),
        `Choisis les $${k}$ éléments du support, puis l'ordre circulaire.`,
        `Il y a $\\binom{${n}}{${k}}$ supports et $(${k} - 1)!$ cycles par support.`,
        `$\\binom{${n}}{${k}} \\times (${k} - 1)! = ${this._cp_fact(n) / (this._cp_fact(k) * this._cp_fact(n - k))} \\times ${this._cp_fact(k - 1)} = ${v}$ : un même cycle s'écrit de $${k}$ façons, d'où aussi la formule $\\frac{${n}!}{(${n} - ${k})! \\times ${k}}$.`,
        { instruction: 'Saisir un nombre entier.' });
    }
    if (Math.random() < 0.3) {
      const n = this.randInt(3, 24);
      if (this.randInt(0, 2) === 0) {
        const v = n % 2 ? 1 : 2;
        return this.makeExact(C, 4, 'Centre du groupe diédral',
          'Déterminer le centre d\'un groupe de transformations',
          `Quel est le cardinal du centre du groupe diédral $D_{${n}}$ des isométries d'un polygone régulier à $${n}$ côtés ?`,
          String(v),
          'Un élément central commute en particulier avec $r$ et avec $s$.',
          '$r^k$ commute avec $s$ si et seulement si $r^{2k} = \\mathrm{id}$.',
          `Aucune symétrie axiale n'est centrale : $r(r^js)r^{-1} = r^{j+2}s \\ne r^js$ car $r^2 \\ne \\mathrm{id}$. Une rotation $r^k$ est centrale si et seulement si $r^{2k} = \\mathrm{id}$, soit $${n}$ divise $2k$. ${n % 2 ? `Ici $${n}$ est impair, donc seul $k = 0$ convient.` : `Ici $${n}$ est pair, donc $k = 0$ et $k = ${n / 2}$ conviennent.`} Le centre a $${v}$ élément${v > 1 ? 's' : ''}.`,
          { instruction: 'Saisir un nombre entier.' });
      }
      const rot = n % 2 ? (n + 1) / 2 : n / 2 + 1;
      const axes = n % 2 ? 1 : 2;
      const v = rot + axes;
      return this.makeExact(C, 4, 'Classes de conjugaison du groupe diédral',
        'Déterminer les classes de conjugaison d\'un groupe de transformations',
        `Combien le groupe diédral $D_{${n}}$ des isométries d'un polygone régulier à $${n}$ côtés possède-t-il de classes de conjugaison ?`,
        String(v),
        'La classe de $r^k$ est $\\{r^k, r^{-k}\\}$.',
        'Pour une symétrie, $r^i(r^js)r^{-i} = r^{j+2i}s$ et $s(r^js)s = r^{-j}s$ : regarde la parité de $j$ selon celle de $n$.',
        `Rotations : ${n % 2 ? `$\\{\\mathrm{id}\\}$ et $\\frac{${n} - 1}{2} = ${(n - 1) / 2}$ paire${n > 3 ? 's' : ''} $\\{r^k, r^{-k}\\}$` : `$\\{\\mathrm{id}\\}$, $\\{r^{${n / 2}}\\}$ et $\\frac{${n} - 2}{2} = ${(n - 2) / 2}$ paire${n > 4 ? 's' : ''} $\\{r^k, r^{-k}\\}$`}, soit $${rot}$ classes. Symétries : ${n % 2 ? 'comme $n$ est impair, $j + 2i$ prend toutes les valeurs modulo $n$, d\'où une seule classe' : 'comme $n$ est pair, la parité de $j$ est conservée, d\'où deux classes'}. Au total, $${v}$ classes.`,
        { instruction: 'Saisir un nombre entier.' });
    }
    const n = this.randInt(5, 9);
    let tp;
    do {
      tp = []; let rest = n;
      while (rest >= 2 && (tp.length < 2 || Math.random() < 0.5)) { const l = this.randInt(2, Math.min(rest, 5)); tp.push(l); rest -= l; }
    } while (tp.length < 2);
    tp.sort((x, y) => y - x);
    const cnt = {};
    tp.forEach((l) => { cnt[l] = (cnt[l] || 0) + 1; });
    const fixed = n - tp.reduce((a, b) => a + b, 0);
    let den = this._cp_fact(fixed);
    for (const [l, m] of Object.entries(cnt)) den *= (+l) ** m * this._cp_fact(m);
    const v = this._cp_fact(n) / den;
    const typeTex = tp.map((l) => `${l}`).join(', ');
    const perm = this.shuffleArray([...Array(n).keys()].map((i) => i + 1));
    let pos = 0;
    const sigTex = tp.map((l) => { const c = perm.slice(pos, pos + l); pos += l; return `(${c.join('\\;')})`; }).join('');
    const concrete = Math.random() < 0.6;
    const fixTxt = fixed ? ` et $${fixed}$ point${fixed > 1 ? 's' : ''} fixe${fixed > 1 ? 's' : ''}` : '';
    const denTex = `${Object.entries(cnt).map(([l, m]) => `${l}^{${m}} \\times ${m}!`).join(' \\times ')}${fixed > 1 ? ` \\times ${fixed}!` : ''}`;
    return this.makeExact(C, 4, 'Cardinal d\'une classe de conjugaison',
      'Utiliser la caractérisation des classes de conjugaison de $\\mathcal{S}_n$ par le type cyclique',
      concrete
        ? `Dans $\\mathcal{S}_{${n}}$, soit $\\sigma = ${sigTex}$, produit de cycles à supports disjoints de longueurs $${typeTex}$. Combien d'éléments sont conjugués à $\\sigma$ ?`
        : `Dans $\\mathcal{S}_{${n}}$, combien d'éléments sont conjugués à un produit de cycles à supports disjoints de longueurs $${typeTex}$ (les autres points étant fixes) ?`,
      String(v),
      'Deux permutations sont conjuguées si et seulement si elles ont le même type cyclique.',
      `Formule : $\\frac{n!}{\\prod_k k^{m_k}\\,m_k!}$, où $m_k$ est le nombre de cycles de longueur $k$ (les points fixes comptent comme cycles de longueur $1$).`,
      `${concrete ? `$\\sigma$ a des cycles de longueurs $${typeTex}$${fixTxt}. ` : ''}La classe est formée des permutations de même type cyclique. Son cardinal vaut $\\frac{${n}!}{${Object.entries(cnt).map(([l, m]) => `${l}^{${m}} \\times ${m}!`).join(' \\times ')}${fixed > 1 ? ` \\times ${fixed}!` : ''}} = \\frac{${this._cp_fact(n)}}{${den}} = ${v}$ (on divise par les rotations de chaque cycle et les permutations des cycles de même longueur).`,
      { instruction: 'Saisir un nombre entier.' });
  }
});
(window.MathsChapitres = window.MathsChapitres || {})["capes-07"] = "263852";
