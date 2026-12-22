// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures1ere.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/lyceeFigures2nde.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_XDEC: 'Saisir la valeur exacte (nombre décimal), par exemple 0,35.',
_x1S1arb(tier) {
    const a = this.randInt(2, 18) * 5; const b = this.randInt(2, 18) * 5; const c = this.randInt(2, 18) * 5;
    const ask = this.randInt(0, 2);
    const p = (x) => this.dec(x / 100);
    const lab = ['P(\\overline{A})', 'P_A(\\overline{B})', 'P_{\\overline{A}}(\\overline{B})'][ask];
    const v = [100 - a, 100 - b, 100 - c][ask];
    const rule = ['$P(\\overline{A}) = 1 - P(A)$', '$P_A(\\overline{B}) = 1 - P_A(B)$ : les deux branches issues de $A$ ont une somme égale à $1$', '$P_{\\overline{A}}(\\overline{B}) = 1 - P_{\\overline{A}}(B)$ : les deux branches issues de $\\overline{A}$ ont une somme égale à $1$'][ask];
    const given = [`$P(A) = ${p(a)}$`, `$P(A) = ${p(a)}$ et $P_A(B) = ${p(b)}$`, `$P(A) = ${p(a)}$, $P_A(B) = ${p(b)}$ et $P_{\\overline{A}}(B) = ${p(c)}$`][ask];
    const base = [a, b, c][ask];
    return this.makeExact('1S1', tier, 'Compléter un arbre pondéré',
      'Utiliser les règles de construction d\'un arbre pondéré',
      `Dans un arbre pondéré, le premier niveau porte les événements $A$ et $\\overline{A}$, le second les événements $B$ et $\\overline{B}$. On sait que ${given}. Calculer $${lab}$.`,
      this._xd(v / 100),
      'La somme des probabilités portées par les branches issues d\'un même nœud est égale à $1$.',
      rule + '.',
      `${rule}, donc $${lab} = 1 - ${p(base)} = ${p(v)}$.`,
      { instruction: this._XDEC });
  },
_x1S1ret(tier) {
    const a = this.randInt(2, 8); const b = this.randInt(1, 9); const c = this.randInt(1, 9);
    const PB = a * b + (10 - a) * c;
    const d = (x, k) => this.dec(x, k);
    return this.makeExact('1S1', tier, 'Retrouver une probabilité conditionnelle',
      'Utiliser la formule des probabilités totales',
      `$A$ et $B$ sont deux événements tels que $P(A) = ${d(a / 10)}$, $P_A(B) = ${d(b / 10)}$ et $P(B) = ${d(PB / 100)}$. Calculer $P_{\\overline{A}}(B)$.`,
      this._xd(c / 10),
      'Écris la formule des probabilités totales $P(B) = P(A)P_A(B) + P(\\overline{A})P_{\\overline{A}}(B)$ et résous l\'équation obtenue.',
      `$${d(PB / 100)} = ${d(a / 10)} \\times ${d(b / 10)} + ${d(1 - a / 10)} \\times P_{\\overline{A}}(B)$.`,
      `D'après la formule des probabilités totales, $${d(PB / 100)} = ${d(a / 10)} \\times ${d(b / 10)} + ${d((10 - a) / 10)} \\times P_{\\overline{A}}(B) = ${d(a * b / 100)} + ${d((10 - a) / 10)} \\times P_{\\overline{A}}(B)$. Donc $P_{\\overline{A}}(B) = \\frac{${d((PB - a * b) / 100)}}{${d((10 - a) / 10)}} = ${d(c / 10)}$.`,
      { instruction: this._XDEC });
  },
_x1S1tot3(tier) {
    let p;
    do { p = [this.randInt(2, 6) * 10, this.randInt(2, 6) * 10]; p.push(100 - p[0] - p[1]); } while (p[2] < 10);
    const q = [this.randInt(1, 8), this.randInt(1, 8), this.randInt(1, 8)];
    const S = p[0] * q[0] + p[1] * q[1] + p[2] * q[2];
    const d = (x) => this.dec(x, 4);
    return this.makeExact('1S1', tier, 'Probabilités totales avec trois événements',
      'Utiliser une partition en trois événements et la formule des probabilités totales',
      `Une usine fabrique des pièces sur trois machines : la machine 1 produit $${p[0]}\\,\\%$ des pièces, la machine 2 en produit $${p[1]}\\,\\%$ et la machine 3 le reste. Les proportions de pièces défectueuses sont respectivement $${q[0]}\\,\\%$, $${q[1]}\\,\\%$ et $${q[2]}\\,\\%$. On choisit une pièce au hasard et on note $D$ l'événement « la pièce est défectueuse ». Calculer $P(D)$.`,
      this._xd(S / 10000, 4),
      'Les événements $M_1$, $M_2$, $M_3$ (« la pièce vient de la machine 1, 2, 3 ») forment une partition : applique la formule des probabilités totales.',
      `$P(D) = P(M_1)P_{M_1}(D) + P(M_2)P_{M_2}(D) + P(M_3)P_{M_3}(D)$ avec $P(M_3) = ${d(p[2] / 100)}$.`,
      `$P(D) = ${d(p[0] / 100)} \\times ${d(q[0] / 100)} + ${d(p[1] / 100)} \\times ${d(q[1] / 100)} + ${d(p[2] / 100)} \\times ${d(q[2] / 100)} = ${d(p[0] * q[0] / 10000)} + ${d(p[1] * q[1] / 10000)} + ${d(p[2] * q[2] / 10000)} = ${d(S / 10000)}$.`,
      { instruction: this._XDEC });
  },
_1re_p(c) {
    return this.dec(c / 100);
  },
_x1S1bern(tier) {
    const n = tier >= 4 ? this.randInt(3, 4) : this.randInt(2, 3);
    const p = this.randChoice([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]);
    const ask = this.randInt(0, 2);
    const C = (m, k) => { let r = 1; for (let i = 0; i < k; i++) r = r * (m - i) / (i + 1); return r; };
    let k; let res; let lab; let sol;
    if (ask === 0) { k = n; res = p ** n; lab = `obtenir ${n} succès`; sol = `Un seul chemin de l'arbre : $P = ${this.dec(p)}^{${n}} = ${this.dec(res, 6)}$.`; }
    else if (ask === 1) { k = 0; res = 1 - (1 - p) ** n; lab = 'obtenir au moins un succès'; sol = `L'événement contraire est « aucun succès », de probabilité $${this.dec(1 - p)}^{${n}} = ${this.dec((1 - p) ** n, 6)}$. Donc $P = 1 - ${this.dec((1 - p) ** n, 6)} = ${this.dec(res, 6)}$.`; }
    else { k = this.randInt(1, n - 1); res = C(n, k) * p ** k * (1 - p) ** (n - k); lab = `obtenir exactement ${k} succès`; sol = `Dans l'arbre, $${C(n, k)}$ chemins comportent exactement ${k} succès ; chacun a pour probabilité $${this.dec(p)}^{${k}} \\times ${this.dec(1 - p)}^{${n - k}}$. Donc $P = ${C(n, k)} \\times ${this.dec(p ** k, 6)} \\times ${this.dec((1 - p) ** (n - k), 6)} = ${this.dec(res, 6)}$.`; }
    return this.makeExact('1S1', tier, 'Répétition d\'épreuves de Bernoulli',
      'Représenter par un arbre la répétition d\'épreuves de Bernoulli indépendantes',
      `On répète $${n}$ fois, de façon indépendante, une épreuve de Bernoulli dont la probabilité de succès est $${this.dec(p)}$. Calculer la probabilité d'${lab}.`,
      this._xd(res, 6),
      `Construis l'arbre à $${n}$ niveaux : chaque branche « succès » porte $${this.dec(p)}$, chaque branche « échec » porte $${this.dec(1 - p)}$.`,
      ask === 1 ? 'Passe par l\'événement contraire.' : 'Multiplie les probabilités le long d\'un chemin, puis additionne les chemins favorables.',
      sol,
      { instruction: 'Saisir la valeur exacte (nombre décimal), par exemple 0,384.' });
  },
gen_1S1(tier) {
    const xq = this._lyX('1S1', tier, [2, 1, 2, 2][tier - 1]);
    if (xq) return xq;
    const p = (c) => this._1re_p(c);
    if (tier === 1) {
      const pa = this.randInt(2, 8) * 10;
      const pab = this.randInt(1, 9) * 10;
      const inter = pa * pab / 100;
      const inv = this.randInt(0, 1) === 1;
      const P = (x) => this.dec(x / 100);
      if (!inv) {
        return this.makeMcq('1S1', 1, 'Calcul d\'une probabilité conditionnelle',
          "Appliquer $P_A(B) = \\frac{P(A \\cap B)}{P(A)}$",
          `On donne $P(A) = ${P(pa)}$ et $P(A \\cap B) = ${P(inter)}$. Calculer $P_A(B)$.`,
          `$P_A(B) = ${P(pab)}$`,
          [`$P_A(B) = ${P(pa * inter / 100)}$`, `$P_A(B) = ${P(100 - pab)}$`, `$P_A(B) = ${P(pa - inter)}$`, `$P_A(B) = ${P(pa + inter > 100 ? 100 - inter : pa + inter)}$`],
          "$P_A(B) = \\frac{P(A \\cap B)}{P(A)}$.",
          `Divise $${P(inter)}$ par $${P(pa)}$.`,
          `$P_A(B) = \\frac{${P(inter)}}{${P(pa)}} = ${P(pab)}$.`
        );
      }
      return this.makeMcq('1S1', 1, 'Probabilité d\'une intersection',
        "Appliquer $P(A \\cap B) = P(A) \\times P_A(B)$",
        `On donne $P(A) = ${P(pa)}$ et $P_A(B) = ${P(pab)}$. Calculer $P(A \\cap B)$.`,
        `$P(A \\cap B) = ${P(inter)}$`,
        [`$P(A \\cap B) = ${P(pa + pab > 100 ? Math.abs(pa - pab) : pa + pab)}$`, `$P(A \\cap B) = ${P(Math.round(pab * 100 / pa) > 100 ? 100 - inter / 2 : Math.round(pab * 100 / pa))}$`, `$P(A \\cap B) = ${P(pab)}$`, `$P(A \\cap B) = ${P((100 - pa) * pab / 100)}$`],
        "$P(A \\cap B) = P(A) \\times P_A(B)$.",
        `Multiplie $${P(pa)}$ par $${P(pab)}$.`,
        `$P(A \\cap B) = ${P(pa)} \\times ${P(pab)} = ${P(inter)}$.`
      );
    }
    if (tier === 2) {
      const pa = this.randInt(1, 9) * 10;
      const b1 = this.randInt(1, 19) * 5;
      const b2 = this.randInt(1, 19) * 5;
      const pb = (pa * b1 + (100 - pa) * b2) / 100;
      const P = (x) => this.dec(x / 100);
      return this.makeMcq('1S1', 2, 'Formule des probabilités totales',
        "Appliquer $P(B) = P(A) P_A(B) + P(\\overline{A}) P_{\\overline{A}}(B)$",
        `On donne $P(A) = ${P(pa)}$, $P_A(B) = ${P(b1)}$ et $P_{\\overline{A}}(B) = ${P(b2)}$. Calculer $P(B)$.`,
        `$P(B) = ${P(pb)}$`,
        [`$P(B) = ${P((b1 + b2) / 2)}$`, `$P(B) = ${P(pa * b1 / 100)}$`, `$P(B) = ${P((pa * b1 + pa * b2) / 100)}$`, `$P(B) = ${P((pa * b2 + (100 - pa) * b1) / 100)}$`, `$P(B) = ${P(b1 * b2 / 100)}$`],
        "$A$ et $\\overline{A}$ forment une partition de l'univers : utilise un arbre pondéré.",
        "Calcule $P(\\overline{A}) = 1 - P(A)$, puis additionne les produits des probabilités le long des deux chemins menant à $B$.",
        `$P(B) = ${P(pa)} \\times ${P(b1)} + ${P(100 - pa)} \\times ${P(b2)} = ${P(pa * b1 / 100)} + ${P((100 - pa) * b2 / 100)} = ${P(pb)}$.`
      );
    }
    if (tier === 3) {
      const P = (x) => this.dec(x / 100);
      if (this.randInt(0, 1) === 0) {
        const pa = this.randInt(1, 9) * 10;
        const pb = this.randInt(1, 9) * 10;
        const indep = this.randInt(0, 1) === 1;
        let inter = pa * pb / 100;
        if (!indep) {
          const lo = Math.max(1, pa + pb - 100); const hi = Math.min(pa, pb);
          inter = this.randChoice([-10, -5, 5, 10].map((s) => inter + s).filter((v) => v >= lo && v <= hi));
        }
        const yes = `Oui, car $P(A) \\times P(B) = ${P(pa * pb / 100)} = P(A \\cap B)$`;
        const no = `Non, car $P(A) \\times P(B) = ${P(pa * pb / 100)} \\neq P(A \\cap B)$`;
        return this.makeMcq('1S1', 3, 'Indépendance de deux événements',
          "Comparer $P(A \\cap B)$ et $P(A) \\times P(B)$",
          `On donne $P(A) = ${P(pa)}$, $P(B) = ${P(pb)}$ et $P(A \\cap B) = ${P(inter)}$. Les événements $A$ et $B$ sont-ils indépendants ?`,
          indep ? yes : no,
          [indep ? no : yes, 'Non, car $P(A \\cap B) \\neq 0$', 'Oui, car $P(A \\cap B) \\neq 0$', 'On ne peut pas conclure sans $P(A \\cup B)$'],
          "$A$ et $B$ sont indépendants si et seulement si $P(A \\cap B) = P(A) \\times P(B)$.",
          `Calcule $${P(pa)} \\times ${P(pb)}$.`,
          `$P(A) \\times P(B) = ${P(pa)} \\times ${P(pb)} = ${P(pa * pb / 100)}$ ${indep ? '$=$' : '$\\neq$'} $P(A \\cap B) = ${P(inter)}$ : les événements ${indep ? 'sont' : 'ne sont pas'} indépendants.`
        );
      }
      const pa = this.randInt(1, 9) * 10;
      const pb = this.randInt(1, 9) * 10;
      const u = pa + pb - pa * pb / 100;
      return this.makeMcq('1S1', 3, 'Réunion de deux événements indépendants',
        "Utiliser $P(A \\cup B) = P(A) + P(B) - P(A)P(B)$ si $A$ et $B$ sont indépendants",
        `$A$ et $B$ sont deux événements indépendants avec $P(A) = ${P(pa)}$ et $P(B) = ${P(pb)}$. Calculer $P(A \\cup B)$.`,
        `$P(A \\cup B) = ${P(u)}$`,
        [`$P(A \\cup B) = ${P(pa * pb / 100)}$`, `$P(A \\cup B) = ${P(pa + pb > 100 ? pa + pb - 100 : pa + pb)}$`, `$P(A \\cup B) = ${P(100 - pa * pb / 100)}$`, `$P(A \\cup B) = ${P(u - pa * pb / 100 > 0 ? u - pa * pb / 100 : u / 2)}$`],
        "$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.",
        "Par indépendance, $P(A \\cap B) = P(A) \\times P(B)$.",
        `$P(A \\cap B) = ${P(pa)} \\times ${P(pb)} = ${P(pa * pb / 100)}$, donc $P(A \\cup B) = ${P(pa)} + ${P(pb)} - ${P(pa * pb / 100)} = ${P(u)}$.`
      );
    }
    if (this.randInt(0, 1) === 0) {
      const pa = this.randInt(1, 9) * 10;
      const b1 = this.randInt(1, 19) * 5;
      const b2 = this.randInt(1, 19) * 5;
      const num = pa * b1;
      const den = pa * b1 + (100 - pa) * b2;
      const v = num / den;
      const exact = this.isDecimal(v, 2);
      const sym = exact ? '=' : '\\approx';
      const P = (x) => this.dec(x / 100);
      const r2 = (x) => this.dec(Math.round(x * 100) / 100);
      return this.makeMcq('1S1', 4, 'Inversion du conditionnement (Bayes)',
        "Calculer $P_B(A) = \\frac{P(A \\cap B)}{P(B)}$",
        `On donne $P(A) = ${P(pa)}$, $P_A(B) = ${P(b1)}$ et $P_{\\overline{A}}(B) = ${P(b2)}$. Calculer $P_B(A)$ (arrondie au centième).`,
        `$P_B(A) ${sym} ${r2(v)}$`,
        [`$P_B(A) ${sym} ${r2(b1 / 100)}$`, `$P_B(A) ${sym} ${r2(num / 10000)}$`, `$P_B(A) ${sym} ${r2(1 - v)}$`, `$P_B(A) ${sym} ${r2(den / 10000)}$`, `$P_B(A) ${sym} ${r2(Math.min(0.99, v + 0.1))}$`],
        "Calcule d'abord $P(A \\cap B)$ puis $P(B)$ par la formule des probabilités totales.",
        "$P(A \\cap B) = P(A) \\times P_A(B)$ et $P(B) = P(A \\cap B) + P(\\overline{A}) \\times P_{\\overline{A}}(B)$.",
        `$P(A \\cap B) = ${this.dec(num / 10000)}$ et $P(B) = ${this.dec(num / 10000)} + ${P(100 - pa)} \\times ${P(b2)} = ${this.dec(den / 10000)}$. Donc $P_B(A) = \\frac{${this.dec(num / 10000)}}{${this.dec(den / 10000)}} ${sym} ${r2(v)}$.`
      );
    }
    const nAB = this.randInt(5, 60); const nAnB = this.randInt(5, 60); const nnAB = this.randInt(5, 60); const nnAnB = this.randInt(5, 60);
    const ask = this.randInt(0, 2);
    const N = nAB + nAnB + nnAB + nnAnB;
    const cases = [
      ['P_B(A)', nAB, nAB + nnAB, `parmi les $${nAB + nnAB}$ individus de $B$, $${nAB}$ sont dans $A$`],
      ['P_A(B)', nAB, nAB + nAnB, `parmi les $${nAB + nAnB}$ individus de $A$, $${nAB}$ sont dans $B$`],
      ['P_{\\overline{B}}(A)', nAnB, nAnB + nnAnB, `parmi les $${nAnB + nnAnB}$ individus de $\\overline{B}$, $${nAnB}$ sont dans $A$`]
    ];
    const [lab, n, d, why] = cases[ask];
    return this.makeMcq('1S1', 4, 'Probabilité conditionnelle et tableau d\'effectifs',
      "Restreindre l'univers à l'événement conditionnant",
      `Dans une population de $${N}$ personnes, on note $A$ et $B$ deux caractères. Effectifs : $${nAB}$ ont $A$ et $B$, $${nAnB}$ ont $A$ sans $B$, $${nnAB}$ ont $B$ sans $A$, et $${nnAnB}$ n'ont ni $A$ ni $B$. On choisit une personne au hasard. Calculer $${lab}$.`,
      `$${lab} = ${this.frac(n, d)}$`,
      [`$${lab} = ${this.frac(n, N)}$`, `$${lab} = ${this.frac(n, N - d === 0 ? 1 : N - d)}$`, `$${lab} = ${this.frac(d - n, d)}$`, `$${lab} = ${this.frac(d, N)}$`, `$${lab} = ${this.frac(n, d + 1)}$`, `$${lab} = ${this.frac(n + 1, d + 1)}$`],
      "On restreint l'univers aux individus vérifiant la condition.",
      "Divise l'effectif de l'intersection par l'effectif de l'événement conditionnant.",
      `${why.charAt(0).toUpperCase() + why.slice(1)}, donc $${lab} = ${this.frac(n, d)}$.`
    );
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'1S1': { 1: ['_x1S1arb'], 2: ['_x1S1ret', '_x1S1tot3'], 3: ['_x1S1bern'], 4: ['_x1S1bern'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const txt = (x) => G.formatDecimal(x, { text: true });
const r4 = (x) => Math.round(x * 1e4) / 1e4;
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1S1() {
      const p = pick([0.2, 0.3, 0.4, 0.6, 0.7]), a = pick([0.1, 0.2, 0.3]), b = pick([0.4, 0.5, 0.6]), t = r4(p * a + (1 - p) * b);
      return {
        type: 'relations', sujet: 'probabilités totales', intro: `On donne $P(A) = ${dec(p)}$, $P_A(B) = ${dec(a)}$ et $P_{\\overline{A}}(B) = ${dec(b)}$. ${nom()} calcule $P(B)$.`, fausse: 2, v: { 'P(A)': p, 'P(\\overline{A})': r4(1 - p), 'P(B)': t },
        lignes: [`$P(\\overline{A}) = 1 - ${dec(p)} = ${dec(r4(1 - p))}$`, `$P(B) = ${dec(a)} + ${dec(b)}$`, `$P(B) = ${dec(r4(a + b))}$`],
        pourquoi: 'On a ajouté des probabilités **conditionnelles** : il faut d\'abord multiplier chacune par la probabilité de sa branche.',
        correction: `$P(B) = ${dec(p)} \\times ${dec(a)} + ${dec(r4(1 - p))} \\times ${dec(b)} = ${dec(r4(p * a))} + ${dec(r4((1 - p) * b))} = ${dec(t)}$.`,
        demande: 'Combien vaut $P(B)$ ?', reponse: txt(t), cible: 'P(B)',
        indice: 'Imagine $1\\,000$ personnes : combien sont dans $A$, puis dans $B$ ?', indice2: 'Dessine l\'arbre et suis tous les chemins qui mènent à $B$.'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const pick = (list) => G.randChoice(list);
const R = (v) => Math.round(v * 100) / 100;
const ff = (n, d) => G.formatFraction(n, d);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const qa = (n, d) => G.fracAnswer(n, d);
const INK = 'var(--text-main, #0f172a)';
const SOFT = 'var(--text-muted, #64748b)';
const BLUE = 'var(--primary, #2563eb)';
const RED = 'var(--danger, #dc2626)';
const FRACTION = '\n\n*Écrire une fraction irréductible, par exemple 3/4.*';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const rect = (x, y, w, h, fill = 'none', o = {}) => `<rect x="${R(x)}" y="${R(y)}" width="${R(w)}" height="${R(h)}" fill="${fill}" fill-opacity="${o.f || 0.18}" stroke="${o.c || INK}" stroke-width="${o.w || 1.6}"/>`;
const exo = (o) => Object.assign({ type: 'exact' }, o);
const CONTEXTES = [
    { gens: 'personnes', A: 'malades', nA: 'non malades', B: 'test positif', nB: 'test négatif', intro: 'On fait passer un test de dépistage à', q: 'dont le test est positif', cible: 'soit malade', a: [40, 50, 80, 100], pa: [80, 90], pb: [5, 10, 20] },
    { gens: 'messages', A: 'indésirables', nA: 'normaux', B: 'bloqués', nB: 'non bloqués', intro: 'Un filtre examine', q: 'bloqué par le filtre', cible: 'soit indésirable', a: [200, 300, 400], pa: [80, 90, 95], pb: [5, 10] },
    { gens: 'pièces', A: 'défectueuses', nA: 'conformes', B: 'rejetées', nB: 'acceptées', intro: 'Une machine contrôle', q: 'rejetée', cible: 'soit défectueuse', a: [50, 100, 150], pa: [80, 90], pb: [2, 4, 10] }
  ];
const un = { personnes: 'une personne', messages: 'un message', pièces: 'une pièce' };
const arbreEffectifs = (chapitre, palier) => {
    const c = pick(CONTEXTES), N = 1000, a = pick(c.a), b = N - a, x = a * pick(c.pa) / 100, y = b * pick(c.pb) / 100;
    if (!Number.isInteger(x) || !Number.isInteger(y)) return arbreEffectifs(chapitre, palier);
    const cache = palier === 1 ? pick(['a', 'x', 'y']) : '';
    const val = { N, a, b, x, x2: a - x, y, y2: b - y };
    const S = (k) => (k === cache ? '?' : String(val[k]));
    const box = (cx, cy, n, s, c2) => rect(cx - 50, cy - 17, 100, 38, c2, { f: 0.12 }) + T(cx, cy, n, { s: 15 }) + T(cx, cy + 15, s, { s: 11.5, w: 500 });
    const Lk = (x1, y1, x2, y2) => L(x1, y1 + 21, x2, y2 - 17, { c: SOFT, w: 1.6 });
    const fig = svg(460, 210, `Arbre d'effectifs. Total : ${N} ${c.gens}. ${c.A} : ${S('a')} ; ${c.nA} : ${S('b')}. Parmi les ${c.A}, ${c.B} : ${S('x')} ; ${c.nB} : ${S('x2')}. Parmi les ${c.nA}, ${c.B} : ${S('y')} ; ${c.nB} : ${S('y2')}.`,
      Lk(230, 28, 120, 100) + Lk(230, 28, 340, 100) + Lk(120, 100, 64, 178) + Lk(120, 100, 176, 178) + Lk(340, 100, 284, 178) + Lk(340, 100, 396, 178)
      + box(230, 28, String(N), c.gens, SOFT) + box(120, 100, S('a'), c.A, BLUE) + box(340, 100, S('b'), c.nA, SOFT)
      + box(64, 178, S('x'), c.B, RED) + box(176, 178, S('x2'), c.nB, SOFT) + box(284, 178, S('y'), c.B, RED) + box(396, 178, S('y2'), c.nB, SOFT));
    const intro = `${c.intro} $1\\,000$ ${c.gens}. Voici la répartition :${fig}`;
    if (palier === 1) {
      const ou = { a: [`le total $1\\,000$ et l'effectif $${b}$`, `$1\\,000 - ${b} = ${a}$`], x: [`l'effectif $${a}$ et la case voisine $${a - x}$`, `$${a} - ${a - x} = ${x}$`], y: [`l'effectif $${b}$ et la case voisine $${b - y}$`, `$${b} - ${b - y} = ${y}$`] }[cache];
      return exo({
        title: 'Compléter un arbre d\'effectifs', skill: 'Organiser des effectifs dans un arbre', statement: `${intro}Quel effectif doit remplacer le point d'interrogation ?`, answer: String(val[cache]),
        hint1: 'Chaque case se partage entre les deux cases placées en dessous.', hint2: 'La somme des deux cases du bas donne la case du haut.',
        solution: `On utilise ${ou[0]} : ${ou[1]}.`
      });
    }
    return exo({
      title: 'Probabilité conditionnelle sur un arbre d\'effectifs', skill: 'Calculer une probabilité conditionnelle à partir d\'effectifs',
      statement: `${intro}On choisit au hasard ${un[c.gens]} ${c.q}. Quelle est la probabilité qu'${c.gens === 'messages' ? 'il' : 'elle'} ${c.cible} ?${FRACTION}`, answer: qa(x, x + y),
      hint1: `On choisit seulement parmi les ${c.gens} de la catégorie « ${c.B} ». Où sont-${c.gens === 'messages' ? 'ils' : 'elles'} dans l'arbre ?`, hint2: `Additionne les deux cases « ${c.B} » : ce total va au dénominateur.`,
      solution: `Catégorie « ${c.B} » : $${x} + ${y} = ${x + y}$ ${c.gens}.\n\nParmi ${c.gens === 'messages' ? 'eux' : 'elles'}, $${x}$ sont ${c.A}.\n\nLa probabilité est $${fr(x, x + y)}$${G.gcd(x, x + y) > 1 ? ` $= ${ff(x, x + y)}$` : ''}, soit environ $${Math.round(100 * x / (x + y))}\\,\\%$. Elle dépend beaucoup du nombre de ${c.nA}, bien plus grand que celui des ${c.A}.`
    });
  };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
schema_1S1(tier) { return tier > 3 ? null : arbreEffectifs('1S1', tier); }
});
})();
(function () {
'use strict';
const L = window.MathsLyceeGenerators;
if (!L) return;
const reg = (ch, tier, name) => {
    const t = (L._LYX[ch] = L._LYX[ch] || {});
    const list = (t[tier] = t[tier] || []);
    if (!list.includes(name)) list.push(name);
  };
const RED = 'var(--danger, #dc2626)';
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_G2FRAC: 'Saisir une fraction irréductible, par exemple 7/12.',
_g2Pr(r, frac) {
      const [n, d] = r;
      if (frac) {
        const g = this.gcd(n, d) || 1;
        return { txt: `${n / g}/${d / g}`, tex: this.frac(n, d) };
      }
      return { txt: this.decText(n / d), tex: this.dec(n / d) };
    },
_g2Ev(e, ch) {
      if (!e.bar) return e.e;
      return ch === '1S1' ? `\\overline{${e.e}}` : `\\bar{${e.e}}`;
    },
_g2EvSvg(e, x, y, col) {
      let s = this._figT(x, y + 5, e.e, { size: 15, weight: 700, fill: col });
      if (e.bar) s += this._figL(x - 5.5, y - 9, x + 5.5, y - 9, col, 1.4);
      return s;
    },
_g2PrSvg(txt, x, y) {
      if (txt === '?') return this._figT(x, y + 5, '?', { size: 15, weight: 700, fill: RED });
      const m = txt.match(/^(\d+)\/(\d+)$/);
      if (!m) return this._figT(x, y + 4.5, txt, { size: 13 });
      const w = Math.max(m[1].length, m[2].length) * 7 + 4;
      return this._figT(x, y - 3, m[1], { size: 12 }) + this._figL(x - w / 2, y + 1, x + w / 2, y + 1, this._FIG_INK, 1) + this._figT(x, y + 13, m[2], { size: 12 });
    },
_g2Tree(lv1, lv2) {
      const W = 340;
      const fr = lv2.some((b) => b.some((e) => /\//.test(e.p))) || lv1.some((e) => /\//.test(e.p));
      const gap = fr ? 40 : 34;
      const sep = fr ? 18 : 6;
      const nLeaves = lv2.reduce((s, b) => s + b.length, 0);
      const H = nLeaves * gap + (lv2.length - 1) * sep + 12;
      const r = (v) => Math.round(v * 10) / 10;
      const x0 = 14;
      const x1 = 160;
      const x2 = 312;
      let k = 0;
      const nodes = lv2.map((b, g) => {
        const ys = b.map(() => 6 + gap / 2 + gap * k++ + g * sep);
        return { y: (ys[0] + ys[ys.length - 1]) / 2, ys };
      });
      const y0 = (nodes[0].y + nodes[nodes.length - 1].y) / 2;
      const ink = this._FIG_INK;
      let s = `<circle cx="${x0}" cy="${r(y0)}" r="3" fill="${ink}"/>`;
      const weight = (xa, ya, xb, yb, txt) => {
        const len = Math.hypot(xb - xa, yb - ya);
        let nx = (yb - ya) / len;
        let ny = -(xb - xa) / len;
        if (yb > ya) { nx = -nx; ny = -ny; }
        const off = /\//.test(txt) ? 17 : 11;
        const mx = (xa + xb) / 2;
        const my = (ya + yb) / 2;
        return this._g2PrSvg(txt, r(mx + nx * off), r(my + ny * off));
      };
      lv1.forEach((e, i) => {
        const n = nodes[i];
        s += this._figL(x0 + 3, r(y0), x1 - 13, r(n.y), ink, 1.4);
        s += weight(x0 + 3, y0, x1 - 13, n.y, e.p);
        s += this._g2EvSvg(e, x1, r(n.y), ink);
        lv2[i].forEach((f, j) => {
          const y = n.ys[j];
          s += this._figL(x1 + 12, r(n.y), x2 - 13, r(y), ink, 1.4);
          s += weight(x1 + 12, n.y, x2 - 13, y, f.p);
          s += this._g2EvSvg(f, x2, r(y), ink);
        });
      });
      const nm = (e) => (e.bar ? `non ${e.e}` : e.e);
      const label = `Arbre pondéré. Branches issues de la racine : ${lv1.map((e) => `${nm(e)} (${e.p})`).join(', ')}. ${lv1.map((e, i) => `Branches issues de ${nm(e)} : ${lv2[i].map((f) => `${nm(f)} (${f.p})`).join(', ')}`).join('. ')}.`;
      return this._figWrap(W, H, s, label, 340);
    },
_g2Pair(step = 5) {
      const a = this.randInt(1, 100 / step - 1) * step;
      return [a, 100 - a];
    },
_g2TreeData(three, names = ['A', 'B']) {
      let first;
      if (three) {
        let c;
        do { c = [this.randInt(2, 6) * 10, this.randInt(1, 5) * 10]; c.push(100 - c[0] - c[1]); } while (c[2] < 10);
        first = c.map((v, i) => ({ e: ['A', 'B', 'C'][i], bar: false, c: v }));
      } else {
        const [a, na] = this._g2Pair(this.randChoice([5, 10]));
        first = [{ e: names[0], bar: false, c: a }, { e: names[0], bar: true, c: na }];
      }
      const S = three ? 'E' : names[1];
      const second = first.map(() => { const [b, nb] = this._g2Pair(this.randChoice([5, 10])); return [{ e: S, bar: false, c: b }, { e: S, bar: true, c: nb }]; });
      return { lv1: first, lv2: second, S };
    },
_g2TreeFig(T, hide = []) {
      const h = (lv, i, j) => hide.some((t) => t[0] === lv && t[1] === i && (lv === 1 || t[2] === j));
      const txt = (c) => this.decText(c / 100);
      return this._g2Tree(T.lv1.map((e, i) => ({ e: e.e, bar: e.bar, p: h(1, i) ? '?' : txt(e.c) })),
        T.lv2.map((b, i) => b.map((f, j) => ({ e: f.e, bar: f.bar, p: h(2, i, j) ? '?' : txt(f.c) }))));
    },
_g2S1lec(tier) {
      const T = this._g2TreeData(false);
      const kind = this.randChoice(['root', 'cond', 'cond', 'cond']);
      const i = this.randInt(0, 1);
      const j = this.randInt(0, 1);
      const hidden = Math.random() < 0.6;
      const a = T.lv1[i];
      const b = T.lv2[i][j];
      const t = kind === 'root' ? a : b;
      const lab = kind === 'root' ? `P(${this._g2Ev(a, '1S1')})` : `P_{${this._g2Ev(a, '1S1')}}(${this._g2Ev(b, '1S1')})`;
      const D = (c) => this.dec(c / 100);
      const hide = hidden ? [kind === 'root' ? [1, i] : [2, i, j]] : [];
      const where = kind === 'root' ? 'au premier niveau' : `sur la branche qui va de $${this._g2Ev(a, '1S1')}$ à $${this._g2Ev(b, '1S1')}$`;
      return this.makeExact('1S1', tier, 'Lire une probabilité sur un arbre pondéré',
        'Lire et compléter un arbre pondéré',
        `On considère l'arbre pondéré ci-dessous.\n${this._g2TreeFig(T, hide)}Déterminer $${lab}$.`,
        this._xd(t.c / 100),
        'Au premier niveau, on lit $P(A)$ et $P(\\overline{A})$ ; au second niveau, les branches issues de $A$ portent les probabilités conditionnelles $P_A(B)$ et $P_A(\\overline{B})$.',
        hidden ? 'La somme des probabilités portées par les branches issues d\'un même nœud est égale à $1$.' : `Cherche la probabilité inscrite ${where}.`,
        hidden
          ? `La probabilité $${lab}$ est portée par la branche marquée « ? », située ${where}. Les branches issues du même nœud ont une somme égale à $1$, donc $${lab} = 1 - ${D(100 - t.c)} = ${D(t.c)}$.`
          : `La probabilité $${lab}$ est inscrite ${where} : $${lab} = ${D(t.c)}$.`,
        { instruction: this._XDEC });
    },
_g2S1tot(tier) {
      const frac = Math.random() < 0.4;
      if (frac) {
        const pool = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 6], [5, 6]];
        const pa = this.randChoice(pool);
        const pb = this.randChoice(pool);
        const pc = this.randChoice(pool);
        const c = (r) => [r[1] - r[0], r[1]];
        const P = (r) => this._g2Pr(r, true);
        const lv1 = [{ e: 'A', bar: false, p: P(pa).txt }, { e: 'A', bar: true, p: P(c(pa)).txt }];
        const lv2 = [[{ e: 'B', bar: false, p: P(pb).txt }, { e: 'B', bar: true, p: P(c(pb)).txt }], [{ e: 'B', bar: false, p: P(pc).txt }, { e: 'B', bar: true, p: P(c(pc)).txt }]];
        const na = c(pa);
        const n = pa[0] * pb[0] * na[1] * pc[1] + na[0] * pc[0] * pa[1] * pb[1];
        const d = pa[1] * pb[1] * na[1] * pc[1];
        const t1 = this.frac(pa[0] * pb[0], pa[1] * pb[1]);
        const t2 = this.frac(na[0] * pc[0], na[1] * pc[1]);
        return this.makeExact('1S1', tier, 'Probabilités totales lues sur un arbre',
          'Appliquer la formule des probabilités totales sur un arbre pondéré',
          `On considère l'arbre pondéré ci-dessous.\n${this._g2Tree(lv1, lv2)}Calculer $P(B)$.`,
          this._xf(n, d),
          '$A$ et $\\overline{A}$ forment une partition de l\'univers : $P(B) = P(A \\cap B) + P(\\overline{A} \\cap B)$.',
          'Chaque probabilité d\'intersection est le produit des probabilités le long du chemin : $P(A \\cap B) = P(A) \\times P_A(B)$.',
          `D'après la formule des probabilités totales, $P(B) = P(A) \\times P_A(B) + P(\\overline{A}) \\times P_{\\overline{A}}(B) = ${P(pa).tex} \\times ${P(pb).tex} + ${P(na).tex} \\times ${P(pc).tex} = ${t1} + ${t2} = ${this.frac(n, d)}$.`,
          { instruction: this._G2FRAC });
      }
      const three = Math.random() < 0.4;
      const T = this._g2TreeData(three);
      const S = T.S;
      const hide = Math.random() < 0.5 ? [[2, this.randInt(0, T.lv1.length - 1), 0]] : [];
      const D = (c) => this.dec(c / 100);
      const tot = T.lv1.reduce((s, e, i) => s + e.c * T.lv2[i][0].c, 0);
      const ev = (e) => this._g2Ev(e, '1S1');
      const pre = hide.length ? (() => { const k = hide[0][1]; return `On complète d'abord l'arbre : $P_{${ev(T.lv1[k])}}(${S}) = 1 - ${D(T.lv2[k][1].c)} = ${D(T.lv2[k][0].c)}$. `; })() : '';
      const part = three ? '$A$, $B$ et $C$ forment une partition de l\'univers' : '$A$ et $\\overline{A}$ forment une partition de l\'univers';
      return this.makeExact('1S1', tier, 'Probabilités totales lues sur un arbre',
        'Appliquer la formule des probabilités totales sur un arbre pondéré',
        `On considère l'arbre pondéré ci-dessous.\n${this._g2TreeFig(T, hide)}Calculer $P(${S})$.`,
        this._xd(tot / 10000),
        `${part} : $P(${S})$ est la somme des probabilités des chemins qui mènent à $${S}$.`,
        `Calcule ${T.lv1.map((e) => `$P(${ev(e)} \\cap ${S})$`).join(three ? ', ' : ' et ').replace(/, (?=[^,]*$)/, ' et ')} (produits le long des chemins), puis additionne.`,
        `${pre}D'après la formule des probabilités totales, $P(${S}) = ${T.lv1.map((e) => `P(${ev(e)}) \\times P_{${ev(e)}}(${S})`).join(' + ')} = ${T.lv1.map((e, i) => `${D(e.c)} \\times ${D(T.lv2[i][0].c)}`).join(' + ')} = ${this.dec(tot / 10000)}$.`,
        { instruction: this._XDEC });
    },
_g2S1bay(tier) {
      const T = this._g2TreeData(false);
      const [ia, jb] = this.randChoice([[0, 0], [0, 0], [1, 0], [0, 1]]);
      const ev = (e) => this._g2Ev(e, '1S1');
      const A = T.lv1[ia];
      const Bt = ev(T.lv2[0][jb]);
      const At = ev(A);
      const num = A.c * T.lv2[ia][jb].c;
      const den = T.lv1.reduce((s, e, i) => s + e.c * T.lv2[i][jb].c, 0);
      const D = (c) => this.dec(c / 100);
      const X = (v) => this.dec(v / 10000);
      const hide = Math.random() < 0.4 ? [[1, 1]] : [];
      const pre = hide.length ? `On complète d'abord l'arbre : $P(\\overline{A}) = 1 - ${D(T.lv1[0].c)} = ${D(T.lv1[1].c)}$. ` : '';
      const lab = `P_{${Bt}}(${At})`;
      return this.makeExact('1S1', tier, 'Inverser un conditionnement sur un arbre',
        'Calculer $P_B(A)$ à partir d\'un arbre pondéré (formule de Bayes)',
        `On considère l'arbre pondéré ci-dessous.\n${this._g2TreeFig(T, hide)}Calculer $${lab}$.`,
        this._xf(num, den),
        `L'arbre donne des probabilités sachant $A$ ou $\\overline{A}$ ; pour conditionner par $${Bt}$, on utilise $${lab} = \\dfrac{P(${At} \\cap ${Bt})}{P(${Bt})}$.`,
        `Calcule $P(${At} \\cap ${Bt})$ (un chemin), puis $P(${Bt})$ par la formule des probabilités totales (deux chemins).`,
        `${pre}$P(${At} \\cap ${Bt}) = ${D(A.c)} \\times ${D(T.lv2[ia][jb].c)} = ${X(num)}$ et $P(${Bt}) = ${T.lv1.map((e, i) => `${D(e.c)} \\times ${D(T.lv2[i][jb].c)}`).join(' + ')} = ${X(den)}$. Donc $${lab} = \\dfrac{${X(num)}}{${X(den)}} = ${this.frac(num, den)}$.`,
        { instruction: this._G2FRAC });
    }
});
reg('1S1', 1, '_g2S1lec');
reg('1S1', 2, '_g2S1tot');
reg('1S1', 4, '_g2S1bay');
})();
(window.MathsChapitres = window.MathsChapitres || {})["1S1"] = "d1ac43";
