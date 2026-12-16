// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
_cp_pc(p) {
    return this.dec(p / 100);
  },
gen_capes_13(t) {
    if (this._cp_static()) return null;
    const C = 'capes-13';
    const pc = (p) => this._cp_pc(p);
    if (t === 1) {
      if (this.randInt(0, 1)) {
        const pa = this.randChoice([20, 25, 40, 50, 60, 75, 80]);
        const pab = this.randInt(1, pa / 5 - 1) * 5;
        return this.makeExact(C, 1, 'Calcul d\'une probabilité conditionnelle',
          'Appliquer la définition de $P_A(B)$',
          `On donne $P(A) = ${pc(pa)}$ et $P(A \\cap B) = ${pc(pab)}$. Calculer $P_A(B)$.`,
          this._cp_q(pab, pa),
          'Par définition, $P_A(B) = \\frac{P(A \\cap B)}{P(A)}$.',
          'Divise la probabilité de l\'intersection par celle de l\'événement par lequel on conditionne.',
          `$P_A(B) = \\frac{${pc(pab)}}{${pc(pa)}} = ${this.frac(pab, pa)}$.`);
      }
      const pa = this.randInt(1, 9) * 10; const pb = this.randInt(1, 19) * 5;
      return this.makeExact(C, 1, 'Probabilités composées',
        'Lire la probabilité d\'un chemin dans un arbre pondéré',
        `On donne $P(A) = ${pc(pa)}$ et $P_A(B) = ${pc(pb)}$. Calculer $P(A \\cap B)$.`,
        this._cp_q(pa * pb, 10000),
        'La probabilité d\'un chemin est le produit des probabilités des branches qui le composent.',
        '$P(A \\cap B) = P(A) \\times P_A(B)$.',
        `$P(A \\cap B) = ${pc(pa)} \\times ${pc(pb)} = ${this.dec(pa * pb / 10000)}$.`);
    }
    if (t === 2) {
      if (this.randInt(0, 1)) {
        const pa = this.randInt(1, 9) * 10; const b1 = this.randInt(1, 19) * 5; let b2 = this.randInt(1, 19) * 5;
        if (b2 === b1) b2 = b1 === 95 ? 50 : b1 + 5;
        const num = pa * b1 + (100 - pa) * b2;
        return this.makeExact(C, 2, 'Formule des probabilités totales',
          'Utiliser la partition $\\{A, \\bar{A}\\}$',
          `On donne $P(A) = ${pc(pa)}$, $P_A(B) = ${pc(b1)}$ et $P_{\\bar{A}}(B) = ${pc(b2)}$. Calculer $P(B)$.`,
          this._cp_q(num, 10000),
          'Additionner les probabilités des deux chemins de l\'arbre qui mènent à $B$.',
          `$P(\\bar{A}) = ${pc(100 - pa)}$.`,
          `$P(B) = P(A)P_A(B) + P(\\bar{A})P_{\\bar{A}}(B) = ${pc(pa)} \\times ${pc(b1)} + ${pc(100 - pa)} \\times ${pc(b2)} = ${this.dec(num / 10000)}$.`);
      }
      const pa = this.randInt(1, 9) * 10; const pb = this.randInt(1, 9) * 10;
      const num = 100 * pa + 100 * pb - pa * pb;
      return this.makeExact(C, 2, 'Événements indépendants',
        'Utiliser l\'indépendance pour calculer une réunion',
        `$A$ et $B$ sont deux événements indépendants tels que $P(A) = ${pc(pa)}$ et $P(B) = ${pc(pb)}$. Calculer $P(A \\cup B)$.`,
        this._cp_q(num, 10000),
        'Pour des événements indépendants, $P(A \\cap B) = P(A) \\times P(B)$.',
        '$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.',
        `$P(A \\cap B) = ${pc(pa)} \\times ${pc(pb)} = ${this.dec(pa * pb / 10000)}$, donc $P(A \\cup B) = ${pc(pa)} + ${pc(pb)} - ${this.dec(pa * pb / 10000)} = ${this.dec(num / 10000)}$.`);
    }
    if (t === 3) {
      if (this.randInt(0, 1)) {
        const pa = this.randChoice([1, 2, 4, 5, 10, 20]); const se = this.randChoice([80, 90, 95, 98, 99]); const fp = this.randChoice([1, 2, 5, 10]);
        const num = pa * se; const den = pa * se + (100 - pa) * fp;
        return this.makeExact(C, 3, 'Formule de Bayes',
          'Inverser un conditionnement',
          `Une maladie touche $${pa}$ % d'une population. Un test est positif chez $${se}$ % des malades et chez $${fp}$ % des personnes saines. On note $M$ l'événement « être malade » et $T$ l'événement « avoir un test positif ». Calculer $P_T(M)$ (valeur exacte).`,
          this._cp_q(num, den),
          'Construire l\'arbre ($M$ ou non, puis $T$ ou non), calculer $P(T)$ par la formule des probabilités totales.',
          `$P_T(M) = \\frac{P(M \\cap T)}{P(T)}$.`,
          `$P(M \\cap T) = ${pc(pa)} \\times ${pc(se)} = ${this.dec(num / 10000)}$ et $P(T) = ${this.dec(num / 10000)} + ${pc(100 - pa)} \\times ${pc(fp)} = ${this.dec(den / 10000)}$, donc $P_T(M) = ${this.frac(num, den)} \\approx ${this.dec(num / den, 3)}$.`);
      }
      const r = this.randInt(2, 8); const nn = this.randInt(2, 8);
      const N = r + nn;
      return this.makeExact(C, 3, 'Deux tirages sans remise',
        'Utiliser un arbre pondéré pour des tirages successifs',
        `Une urne contient $${r}$ boules rouges et $${nn}$ boules noires. On tire successivement et sans remise deux boules. Quelle est la probabilité d'obtenir deux boules de la même couleur ?`,
        this._cp_q(r * (r - 1) + nn * (nn - 1), N * (N - 1)),
        'Les probabilités du second tirage dépendent du résultat du premier.',
        `Additionne les probabilités des chemins « rouge puis rouge » et « noire puis noire ».`,
        `$P = P(R_1 \\cap R_2) + P(N_1 \\cap N_2) = ${this.frac(r, N)} \\times ${this.frac(r - 1, N - 1)} + ${this.frac(nn, N)} \\times ${this.frac(nn - 1, N - 1)} = ${this.frac(r * (r - 1) + nn * (nn - 1), N * (N - 1))}$.`);
    }
    if (this.randInt(0, 1)) {
      const p = this.randChoice([5, 10, 15, 20, 25, 30, 40, 50]); const s = this.randChoice([90, 95, 99]);
      let n = 0; let q = 1;
      while (1 - q < s / 100 - 1e-12) { q *= (100 - p) / 100; n++; }
      return this.makeExact(C, 4, 'Au moins un succès',
        'Passer à l\'événement contraire pour des épreuves indépendantes',
        `Un joueur gagne une partie avec probabilité $${pc(p)}$, les parties étant indépendantes. Quel est le nombre minimal $n$ de parties à jouer pour que la probabilité de gagner au moins une fois soit supérieure ou égale à $${pc(s)}$ ?`,
        String(n),
        'L\'événement contraire de « gagner au moins une fois » est « perdre toutes les parties ».',
        `Résous $1 - ${pc(100 - p)}^n \\ge ${pc(s)}$ à l'aide du logarithme népérien.`,
        `La probabilité de gagner au moins une fois en $n$ parties vaut $1 - ${pc(100 - p)}^n$. L'inéquation équivaut à $${pc(100 - p)}^n \\le ${this.dec(1 - s / 100)}$, soit $n \\ge \\frac{\\ln(${this.dec(1 - s / 100)})}{\\ln(${pc(100 - p)})} \\approx ${this.dec(Math.log(1 - s / 100) / Math.log(1 - p / 100), 2)}$ (on divise par un logarithme négatif). Le plus petit entier convenable est $n = ${n}$.`);
    }
    const r = this.randChoice([60, 70, 75, 80, 85, 90, 95]); const s = this.randChoice([5, 10, 15, 20, 25, 30, 40]);
    return this.makeExact(C, 4, 'État stable d\'un système à deux états',
      'Combiner probabilités totales et suites arithmético-géométriques',
      `Chaque mois, un abonné reste abonné le mois suivant avec probabilité $${pc(r)}$, et une personne non abonnée s'abonne le mois suivant avec probabilité $${pc(s)}$. On note $p_n$ la probabilité qu'une personne soit abonnée le mois $n$. La suite $(p_n)$ converge vers $\\ell$. Calculer $\\ell$.`,
      this._cp_q(s, 100 - r + s),
      'Établir une relation de récurrence entre $p_{n+1}$ et $p_n$ par la formule des probabilités totales.',
      `$p_{n+1} = ${pc(r)}\\,p_n + ${pc(s)}(1 - p_n)$ ; la limite est un point fixe.`,
      `$p_{n+1} = ${this.dec((r - s) / 100)}\\,p_n + ${pc(s)}$. La suite est arithmético-géométrique de coefficient compris strictement entre $-1$ et $1$ ; sa limite vérifie $\\ell = ${this.dec((r - s) / 100)}\\,\\ell + ${pc(s)}$, d'où $\\ell = \\frac{${pc(s)}}{${this.dec((100 - r + s) / 100)}} = ${this.frac(s, 100 - r + s)}$.`);
  }
});
(window.MathsChapitres = window.MathsChapitres || {})["capes-13"] = "263852";
