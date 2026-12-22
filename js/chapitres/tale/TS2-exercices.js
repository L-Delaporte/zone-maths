// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFiguresTale.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementairesGenerators.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_TGSX_noInt(arr) {
    return arr.filter((x) => !/^\$-?\d+\$$/.test(x));
  },
gen_TS2(tier) {
    const xq = this._lyX('TS2', tier, 2); if (xq) return xq;
    const D = (x) => this.dec(x);
    if (tier === 1) {
      const EX = this.randInt(-5, 12) + this.randChoice([0, 0, 0.5]);
      const EY = this.randInt(-4, 10);
      const a = this.randChoice([-3, -2, 2, 3, 4, 5]);
      const b = this.randInt(-9, 9);
      if (this.randInt(0, 1) === 0) {
        const r = a * EX + b;
        return this.makeMcq('TS2', 1, 'Linéarité de l\'espérance',
          "Appliquer $E(aX + b) = aE(X) + b$",
          `Une variable aléatoire $X$ vérifie $E(X) = ${D(EX)}$. Calculer $E(${this.poly([[a, 'X'], [b, '']])})$.`,
          `$E(${this.poly([[a, 'X'], [b, '']])}) = ${D(r)}$`,
          [r - b, a * EX, EX + b, a * (EX + b), r + 2 * b].filter((x) => x !== r).map((x) => `$E(${this.poly([[a, 'X'], [b, '']])}) = ${D(x)}$`),
          "L'espérance est linéaire : $E(aX + b) = aE(X) + b$.",
          `Calcule $${a} \\times ${this.paren(D(EX))} ${this.formatSign(b)}$.`.replace(' + 0$', '$').replace(' - 0$', '$'),
          `$E(${this.poly([[a, 'X'], [b, '']])}) = ${this.poly([[a, 'E(X)'], [b, '']])} = ${a} \\times ${this.paren(D(EX))}${b ? ' ' + this.formatSign(b) : ''} = ${D(r)}$.`
        );
      }
      const c = this.randChoice([-2, -1, 2, 3]);
      const r = a * EX + c * EY;
      const expr = this.poly([[a, 'X'], [c, 'Y']]);
      return this.makeMcq('TS2', 1, 'Espérance d\'une combinaison de variables',
        "Appliquer $E(aX + cY) = aE(X) + cE(Y)$ (sans hypothèse d'indépendance)",
        `Deux variables aléatoires $X$ et $Y$, définies sur le même univers, vérifient $E(X) = ${D(EX)}$ et $E(Y) = ${EY}$. Calculer $E(${expr})$.`,
        `$E(${expr}) = ${D(r)}$`,
        [EX + EY, a * EX - c * EY, a * c * EX * EY, r + 1].filter((x) => x !== r).map((x) => `$E(${expr}) = ${D(x)}$`).concat(['On ne peut pas conclure sans savoir si $X$ et $Y$ sont indépendantes']),
        "La linéarité de l'espérance est toujours vraie, même sans indépendance.",
        `Par linéarité, $E(${expr})$ s'écrit $${this.poly([[a, 'E(X)'], [c, 'E(Y)']])}$.`,
        `$E(${expr}) = ${this.poly([[a, 'E(X)'], [c, 'E(Y)']])} = ${a} \\times ${this.paren(D(EX))} + ${this.paren(c)} \\times ${this.paren(EY)} = ${D(r)}$.`
      );
    }
    if (tier === 2) {
      const VX = this.randInt(1, 12);
      const VY = this.randInt(1, 12);
      const a = this.randChoice([-3, -2, 2, 3, 4]);
      const b = this.randInt(-9, 9);
      if (this.randInt(0, 1) === 0) {
        const r = a * a * VX;
        const ex = this.poly([[a, 'X'], [b, '']]);
        return this.makeMcq('TS2', 2, 'Variance d\'une transformation affine',
          "Appliquer $V(aX + b) = a^2 V(X)$",
          `Une variable aléatoire $X$ a pour variance $V(X) = ${VX}$. Calculer $V(${ex})$.`,
          `$V(${ex}) = ${r}$`,
          [a * VX, a * VX + b, r + b, Math.abs(a) * VX].filter((x) => x !== r).map((x) => `$V(${ex}) = ${x}$`),
          "Une translation ne change pas la dispersion ; un facteur $a$ multiplie la variance par $a^2$.",
          "$V(aX + b) = a^2 V(X)$.",
          `$V(${ex}) = ${this.paren(a)}^2 \\times ${VX} = ${r}$.`
        );
      }
      const c = this.randChoice([-2, -1, 1, 2, 3]);
      const r = a * a * VX + c * c * VY;
      const ex = this.poly([[a, 'X'], [c, 'Y']]);
      return this.makeMcq('TS2', 2, 'Variance d\'une somme de variables indépendantes',
        "Appliquer $V(aX + cY) = a^2V(X) + c^2V(Y)$ pour $X$, $Y$ indépendantes",
        `$X$ et $Y$ sont deux variables aléatoires indépendantes telles que $V(X) = ${VX}$ et $V(Y) = ${VY}$. Calculer $V(${ex})$.`,
        `$V(${ex}) = ${r}$`,
        [a * VX + c * VY, a * a * VX - c * c * VY, VX + VY, (a + c) ** 2 * (VX + VY), r + 1].filter((x) => x !== r).map((x) => `$V(${ex}) = ${x}$`),
        "Pour des variables indépendantes, les variances s'additionnent, les coefficients sont élevés au carré.",
        "Même avec un signe moins, la variance s'ajoute.",
        `Par indépendance : $V(${ex}) = ${this.paren(a)}^2 V(X) + ${this.paren(c)}^2 V(Y) = ${a * a} \\times ${VX} + ${c * c} \\times ${VY} = ${r}$.`
      );
    }
    if (tier === 3) {
      let mu; let Va; let delta;
      do { mu = this.randInt(5, 60); Va = this.randInt(2, 40); delta = this.randInt(2, 12); } while (Va >= delta * delta);
      if (this.randInt(0, 1) === 0) {
        const b = this.frac(Va, delta * delta);
        return this.makeMcq('TS2', 3, 'Inégalité de Bienaymé-Tchebychev',
          "Majorer $P(|X - E(X)| \\ge \\delta)$ par $\\frac{V(X)}{\\delta^2}$",
          `Une variable aléatoire $X$ vérifie $E(X) = ${mu}$ et $V(X) = ${Va}$. Quel majorant de $P(|X - ${mu}| \\ge ${delta})$ donne l'inégalité de Bienaymé-Tchebychev ?`,
          `$${b}$`,
          this._TGSX_noInt([[Va, delta], [delta * delta - Va, delta * delta], [Va * Va, delta * delta], [delta, Va + delta], [Va, 2 * delta], [Va + 1, delta * delta], [Va, delta * delta + 1], [Va, (delta + 1) * (delta + 1)]]
            .filter(([p, q]) => p < q).map(([p, q]) => `$${this.frac(p, q)}$`)),
          "$P(|X - E(X)| \\ge \\delta) \\le \\frac{V(X)}{\\delta^2}$.",
          `Ici $\\delta = ${delta}$ donc $\\delta^2 = ${delta * delta}$.`,
          `D'après l'inégalité de Bienaymé-Tchebychev : $P(|X - ${mu}| \\ge ${delta}) \\le \\frac{V(X)}{\\delta^2} = \\frac{${Va}}{${delta}^2} = ${b}$.`
        );
      }
      const lo = mu - delta; const hi = mu + delta;
      const b = this.frac(delta * delta - Va, delta * delta);
      return this._Tx(this.makeMcq('TS2', 3, 'Minoration par Bienaymé-Tchebychev',
        "Minorer la probabilité d'un intervalle centré sur l'espérance",
        `Une variable aléatoire $X$ vérifie $E(X) = ${mu}$ et $V(X) = ${Va}$. Quelle minoration de $P(${lo} < X < ${hi})$ donne l'inégalité de Bienaymé-Tchebychev ?`,
        `$P(${lo} < X < ${hi}) \\ge ${b}$`,
        [`$P(${lo} < X < ${hi}) \\ge ${this.frac(Va, delta * delta)}$`, `$P(${lo} < X < ${hi}) \\le ${this.frac(Va, delta * delta)}$`, `$P(${lo} < X < ${hi}) \\ge ${this.frac(Math.max(1, delta - 1), delta)}$`, `$P(${lo} < X < ${hi}) \\ge ${this.frac(2 * delta * delta - Va, 2 * delta * delta)}$`],
        "Pars de l'inégalité de Bienaymé-Tchebychev : $P(|X - E(X)| \\ge \\delta) \\le \\frac{V(X)}{\\delta^2}$, puis passe à l'événement contraire.",
        `L'événement $\\{${lo} < X < ${hi}\\}$ est le contraire de $\\{|X - ${mu}| \\ge ${delta}\\}$.`,
        `$P(${lo} < X < ${hi}) = 1 - P(|X - ${mu}| \\ge ${delta}) \\ge 1 - \\frac{${Va}}{${delta}^2} = ${b}$.`
      ), this._Tq(delta * delta - Va, delta * delta), 'Saisir le minorant sous forme de fraction irréductible.');
    }
    const v = this.randChoice([1, 2, 3, 4, 5, 6, 8, 9, 10, 12, 16, 20, 25]);
    const dl = this.randChoice([1, 2, 5]);
    const al = this.randChoice([1, 5, 10]);
    if (this.randInt(0, 2) === 0) {
      const nn = this.randChoice([10, 20, 25, 50, 100, 200, 400]);
      const A = (x) => `$V(M_n) = ${D(x)}$`;
      return this.makeMcq('TS2', 4, 'Variance de la moyenne empirique',
        "Appliquer $V(M_n) = \\frac{V(X)}{n}$",
        `$X_1, \\dots, X_n$ sont $n = ${nn}$ variables aléatoires indépendantes de même loi, de variance $${v}$. On note $M_n = \\frac{X_1 + \\dots + X_n}{n}$ la moyenne empirique. Calculer $V(M_n)$.`,
        A(v / nn), [A(v), A(v * nn), A(v / (nn * nn)), A(v / Math.sqrt(nn))],
        "$V(X_1 + \\dots + X_n) = nV(X)$ par indépendance, et $V(aY) = a^2V(Y)$.",
        "$V(M_n) = \\frac{1}{n^2} \\times nV(X)$.",
        `$V(M_n) = \\frac{1}{n^2} \\times n V(X) = \\frac{V(X)}{n} = ${this.frac(v, nn)}${this.frac(v, nn) === D(v / nn) ? '' : ` = ${D(v / nn)}`}$.`
      );
    }
    const num = v * 100 * 100; const den = al * dl * dl;
    const n = Math.ceil(num / den);
    return this._Tx(this.makeMcq('TS2', 4, 'Inégalité de concentration : taille d\'échantillon',
      "Trouver $n$ tel que $\\frac{V(X)}{n\\delta^2} \\le \\alpha$",
      `$X_1, \\dots, X_n$ sont indépendantes, de même loi d'espérance $\\mu$ et de variance $${v}$, et $M_n$ est leur moyenne. À l'aide de l'inégalité de concentration, déterminer le plus petit entier $n$ pour lequel cette majoration garantit $P(|M_n - \\mu| \\ge ${D(dl / 10)}) \\le ${D(al / 100)}$.`,
      `$n = ${n}$`,
      [`$n = ${Math.ceil(v * 100 * 10 / (al * dl))}$`, `$n = ${Math.ceil(v * 100 / (dl * dl))}$`, `$n = ${n * 2}$`, `$n = ${Math.ceil(Math.sqrt(num / den))}$`],
      "Inégalité de concentration : $P(|M_n - \\mu| \\ge \\delta) \\le \\frac{V(X)}{n\\delta^2}$.",
      "Il suffit que $\\frac{V(X)}{n\\delta^2} \\le \\alpha$, soit $n \\ge \\frac{V(X)}{\\alpha\\delta^2}$.",
      `On veut $\\frac{${v}}{n \\times ${D(dl / 10)}^2} \\le ${D(al / 100)}$, soit $n \\ge \\frac{${v}}{${D(al / 100)} \\times ${D(dl * dl / 100)}} ${Number.isInteger(num / den) ? '=' : '\\approx'} ${D(num / den, 2)}$. Le plus petit entier qui convient pour cette majoration est $n = ${n}$.`
    ), n, 'Saisir un nombre entier.');
  },
_xTS2esum(tier) {
    let xs;
    do { xs = [this.randInt(-5, 0), this.randInt(1, 4), this.randInt(5, 10)]; } while (new Set(xs).size < 3);
    const p1 = this.randInt(1, 6); const p2 = this.randInt(1, 8 - p1); const p3 = 10 - p1 - p2;
    const ps = [p1, p2, p3];
    const n = this.randInt(2, 10);
    const E10 = xs.reduce((s, x, i) => s + x * ps[i], 0);
    const D = (x) => this.dec(x);
    return this.makeExact('TS2', tier, 'Espérance d\'une somme de variables de même loi',
      'Utiliser la linéarité de l\'espérance pour une somme de variables',
      `Le gain $X$ d'une partie d'un jeu vérifie $P(X = ${xs[0]}) = ${D(p1 / 10)}$, $P(X = ${xs[1]}) = ${D(p2 / 10)}$ et $P(X = ${xs[2]}) = ${D(p3 / 10)}$. On joue $${n}$ parties et on note $S = X_1 + \\cdots + X_{${n}}$ le gain total, où chaque $X_i$ a la loi de $X$. Calculer $E(S)$.`,
      this._xd(n * E10 / 10),
      'Par linéarité de l\'espérance, $E(X_1 + \\cdots + X_n) = E(X_1) + \\cdots + E(X_n) = nE(X)$, même sans indépendance.',
      'Commence par calculer $E(X) = \\sum x_i P(X = x_i)$.',
      `$E(X) = ${this.paren(xs[0])} \\times ${D(p1 / 10)} + ${xs[1]} \\times ${D(p2 / 10)} + ${xs[2]} \\times ${D(p3 / 10)} = ${D(E10 / 10)}$, donc $E(S) = ${n} \\times ${this.paren(D(E10 / 10))} = ${D(n * E10 / 10)}$.`,
      { instruction: this._XDEC });
  },
_xTS2sig(tier) {
    const r = this.randInt(2, 10); const n = r * r;
    const s10 = this.randChoice([5, 8, 12, 15, 20, 25, 30, 4, 6]);
    const D = (x) => this.dec(x);
    return this.makeExact('TS2', tier, 'Écart type d\'une somme de variables indépendantes de même loi',
      'Calculer l\'écart type d\'une somme de variables aléatoires indépendantes',
      `Les variables aléatoires $X_1, \\ldots, X_{${n}}$ sont indépendantes et ont toutes pour écart type $${D(s10 / 10)}$. On pose $S = X_1 + \\cdots + X_{${n}}$. Calculer l'écart type $\\sigma(S)$.`,
      this._xd(r * s10 / 10),
      'Pour des variables indépendantes, les variances s\'ajoutent : $V(S) = nV(X_1)$. L\'écart type est la racine carrée de la variance.',
      `$V(S) = ${n} \\times ${D(s10 / 10)}^2$.`,
      `$V(S) = ${n} \\times ${D(s10 / 10)}^2 = ${D(n * s10 * s10 / 100)}$, donc $\\sigma(S) = \\sqrt{${D(n * s10 * s10 / 100)}} = \\sqrt{${n}} \\times ${D(s10 / 10)} = ${r} \\times ${D(s10 / 10)} = ${D(r * s10 / 10)}$.`,
      { instruction: this._XDEC });
  },
_xTS2delta(tier) {
    const dl = this.randChoice([2, 4, 5, 10]); const V = this.randInt(1, Math.floor(dl * dl / 2));
    const mu = this.randInt(10, 100);
    const D = (x) => this.dec(x);
    const p = V / (dl * dl);
    return this.makeExact('TS2', tier, 'Choisir l\'écart dans l\'inégalité de Bienaymé-Tchebychev',
      'Choisir $\\delta$ pour obtenir une minoration donnée',
      `Une variable aléatoire $X$ a pour espérance $${mu}$ et pour variance $${V}$. Pour quelle valeur de $\\delta > 0$ l'inégalité de Bienaymé-Tchebychev donne-t-elle exactement $P(${mu} - \\delta < X < ${mu} + \\delta) \\ge ${D(1 - p)}$ ?`,
      String(dl),
      'L\'inégalité de Bienaymé-Tchebychev donne $P(|X - \\mu| \\ge \\delta) \\le \\frac{V(X)}{\\delta^2}$, donc $P(|X - \\mu| < \\delta) \\ge 1 - \\frac{V(X)}{\\delta^2}$.',
      `Il faut $\\frac{${V}}{\\delta^2} = ${D(p)}$.`,
      `$P(${mu} - \\delta < X < ${mu} + \\delta) = P(|X - ${mu}| < \\delta) \\ge 1 - \\frac{${V}}{\\delta^2}$. On veut $1 - \\frac{${V}}{\\delta^2} = ${D(1 - p)}$, soit $\\delta^2 = \\frac{${V}}{${D(p)}} = ${dl * dl}$, donc $\\delta = ${dl}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_xTS2conc(tier) {
    let V; let n; let d10; let num; let den;
    do {
      V = this.randInt(1, 9); n = this.randChoice([50, 100, 200, 250, 400, 500, 1000]); d10 = this.randChoice([1, 2, 5, 10]);
      num = V * 100; den = n * d10 * d10;
    } while (num / den > 0.5 || !this.isDecimal(num / den, 4));
    const mu = this.randInt(1, 20);
    const D = (x) => this.dec(x);
    return this.makeExact('TS2', tier, 'Majorant donné par l\'inégalité de concentration',
      'Appliquer l\'inégalité de concentration à une moyenne empirique',
      `Les variables $X_1, \\ldots, X_{${n}}$ sont indépendantes, de même loi, d'espérance $${mu}$ et de variance $${V}$. On note $M_{${n}}$ leur moyenne. Quel majorant de $P(|M_{${n}} - ${mu}| \\ge ${D(d10 / 10)})$ l'inégalité de concentration donne-t-elle ?`,
      this._xd(num / den),
      'L\'inégalité de concentration s\'écrit $P(|M_n - \\mu| \\ge \\delta) \\le \\frac{V(X_1)}{n\\delta^2}$.',
      `Ici $n\\delta^2 = ${n} \\times ${D(d10 / 10)}^2 = ${D(n * d10 * d10 / 100)}$.`,
      `$P(|M_{${n}} - ${mu}| \\ge ${D(d10 / 10)}) \\le \\frac{${V}}{${n} \\times ${D(d10 / 10)}^2} = \\frac{${V}}{${D(n * d10 * d10 / 100)}} = ${D(num / den)}$.`,
      { instruction: this._XDEC });
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
TS2: { 1: ['_xTS2esum'], 2: ['_xTS2sig'], 3: ['_xTS2delta'], 4: ['_xTS2conc'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_TS2() {
      const n = pick([4, 5, 10, 20]), w = rnd(1, 6), V = n * w;
      return {
        type: 'relations', sujet: 'variance d\'une moyenne', intro: `$X_1$, …, $X_{${n}}$ sont indépendantes, de même variance $${V}$. On note $S$ leur somme et $M = ${fr('S', n)}$ leur moyenne. ${nom()} calcule $V(M)$.`, fausse: 2, v: { 'V(S)': n * V, 'V(M)': w },
        lignes: [`$V(S) = ${n} \\times ${V} = ${n * V}$`, `$V(M) = ${fr('V(S)', n)}$`, `$V(M) = ${V}$`],
        pourquoi: `$V(aX) = a^2V(X)$ : diviser par $${n}$ divise la variance par $${n}^2 = ${n * n}$.`,
        correction: `$V(M) = ${fr(n * V, n * n)} = ${w}$.`,
        demande: 'Combien vaut $V(M)$ ?', reponse: w, cible: 'V(M)',
        indice: 'Une moyenne varie-t-elle autant qu\'une seule valeur ?', indice2: 'L\'écart type se comporte comme une longueur, la variance comme un carré.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["TS2"] = "d78987";
