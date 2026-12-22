// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js, js/vetoGenerators.js, js/complementsVeto.js, js/complementsVetoB.js : ne pas modifier.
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
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const R = (a, b) => U.randInt(a, b);
const pick = (arr) => U.randChoice(arr);
const rd = (x, d = 6) => U.round(x, d);
const inp = (x, d = 6) => String(rd(x, d));
const D = (x, d = 4) => U.dec(x, d);
function Q(chapterId, tier, title, skill, statement, answer, distractors, h1, h2, sol, exact, instruction) {
    const q = U.makeMcq(chapterId, tier, title, skill, statement, answer, distractors, h1, h2, sol);
    if (exact === null) q.keepMcq = true;
    else if (exact !== undefined) {
      q.exactAnswer = exact;
      if (instruction) q.exactInstruction = instruction;
    }
    return U.applyExactPolicy(q, tier);
  }
const DEDICATED = {
'veto-12'(t, id) {
      const PHI = [[0.5, 0.6915], [0.75, 0.7734], [1, 0.8413], [1.25, 0.8944], [1.5, 0.9332], [2, 0.9772], [2.5, 0.9938]];
      const AR4 = 'Saisir la valeur arrondie à $10^{-4}$.';
      const E = (x) => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
      const PHI_TXT = (u, phi) => `$\\Phi(${D(u)}) \\approx ${D(phi)}$`;
      const evenement = (moy, ecart, u, phi) => {
        const sup = rd(moy + u * ecart), inf = rd(moy - u * ecart), type = R(0, 2);
        const val = [phi, rd(1 - phi, 4), rd(2 * phi - 1, 4)];
        const v = val[type];
        return {
          val: v,
          autres: val.filter((_, i) => i !== type).concat([rd(2 * (1 - phi), 4)]).map((x) => `$${D(x)}$`),
          txt: (X) => [`P(${X} \\leq ${E(D(sup))})`, `P(${X} \\geq ${E(D(sup))})`, `P(${E(D(inf))} \\leq ${X} \\leq ${E(D(sup))})`][type],
          z: [`P(Z \\leq ${D(u)})`, `P(Z \\geq ${D(u)})`, `P(-${D(u)} \\leq Z \\leq ${D(u)})`][type],
          fin: [`\\Phi(${D(u)})`, `1 - \\Phi(${D(u)})`, `2\\Phi(${D(u)}) - 1`][type] + ` \\approx ${D(v)}`
        };
      };
      const uPour = (pas, mult) => pick(PHI.filter(([x]) => Number.isInteger(rd(x * pas * mult, 6))));
      const COUPLES = [[6, 6], [12, 6], [15, 6], [8, 8], [16, 8], [20, 8], [10, 10], [20, 10], [25, 10], [30, 10], [12, 12], [24, 12], [30, 12], [15, 15], [30, 15], [20, 20], [40, 20]];
      const MESURES = ['la masse (en g) d\'un rongeur', 'la concentration (en mg/L) d\'un métabolite sanguin', 'la longueur (en mm) d\'une larve', 'la masse (en g) d\'un poussin'];
      const GRANDEURS = ['de la masse (en g) d\'un poussin', 'de la concentration (en mg/L) d\'un métabolite sanguin', 'de la longueur (en mm) d\'une larve', 'de la masse (en g) d\'un rongeur'];
      const CARACTERES = ['porteur d\'un parasite', 'vacciné', 'porteur du caractère étudié'];
      const CARACTERES_PL = ['porteurs d\'un parasite', 'vaccinés', 'porteurs du caractère étudié'];
      const donneesTest = (zs) => {
        const r = pick([6, 8, 10, 12, 15, 20]), m0 = pick([40, 60, 120, 150, 200, 300]);
        const q = pick([0.5, 1, 2, 2.5, 5].filter((x) => x * r <= m0 / 2));
        const z = rd(pick(zs) * pick([1, -1])), s = rd(q * r), xb = rd(m0 + z * q);
        const enonce = `Dans une population de référence, l'espérance ${pick(GRANDEURS)} vaut $m_0 = ${D(m0)}$. Sur un échantillon de $n = ${r * r}$ individus d'un élevage, on observe une moyenne $\\overline{x} = ${D(xb)}$ et un écart type empirique $s = ${D(s)}$. On teste $H_0 : m = m_0$ contre $H_1 : m \\neq m_0$.`;
        return { q, r, n: r * r, s, xb, m0, z, a: rd(Math.abs(z)), enonce };
      };
      const calculT = (d) => `$t_n = \\dfrac{${D(d.xb)} - ${D(d.m0)}}{${D(d.s)} / ${d.r}}$, avec $\\dfrac{${D(d.s)}}{\\sqrt{${d.n}}} = ${D(d.q)}$, donc $t_n = ${D(d.z)}$`;
      const fam = {
        centrer() {
          const mu = pick([50, 80, 120, 200, 400]), si = pick([2, 4, 8, 10, 20]), [u, phi] = pick(PHI);
          const e = evenement(mu, si, u, phi);
          return Q(id, t, 'Loi normale : centrer et réduire', 'Calculer une probabilité avec une loi normale',
            `Une mesure biologique $X$ suit la loi normale $\\mathcal{N}(${mu}, ${si * si})$ (espérance $${mu}$, variance $${si * si}$). On donne ${PHI_TXT(u, phi)}, où $\\Phi$ est la fonction de répartition de $\\mathcal{N}(0, 1)$. Calculer $${e.txt('X')}$, arrondie à $10^{-4}$.`,
            `$${D(e.val)}$`, e.autres,
            'Centre et réduis : $Z = \\dfrac{X - \\mu}{\\sigma}$ suit $\\mathcal{N}(0, 1)$, où $\\sigma$ est la racine carrée de la variance.',
            `Ici $\\sigma = ${si}$ : traduis l'événement à l'aide de $Z$.`,
            `$\\sigma = ${si}$ et $Z = \\dfrac{X - ${mu}}{${si}}$, donc $${e.txt('X')} = ${e.z} = ${e.fin}$.`, inp(e.val, 4), AR4);
        },
        mediane() {
          const lam = pick([0.05, 0.1, 0.2, 0.25, 0.5, 2]), m = rd(Math.LN2 / lam, 2);
          return Q(id, t, 'Médiane d\'une loi exponentielle', 'Calculer une médiane avec la loi exponentielle',
            `La durée de séjour $T$ (en jours) d'un animal sur un site suit la loi exponentielle de paramètre $\\lambda = ${D(lam)}$. Déterminer la médiane de $T$, c'est-à-dire le réel $m$ tel que $P(T \\leq m) = \\dfrac{1}{2}$, arrondie au centième.`,
            `$${D(m)}$`, [`$${D(rd(1 / lam, 2))}$`, `$${D(rd(2 / lam, 2))}$`, `$${D(rd(Math.LN2 * lam, 2))}$`],
            'Écris $F(m) = \\dfrac{1}{2}$ avec $F(x) = 1 - e^{-\\lambda x}$.',
            'Cette équation donne $e^{-\\lambda m} = \\dfrac{1}{2}$ : applique le logarithme.',
            `$1 - e^{-\\lambda m} = \\dfrac{1}{2} \\iff m = \\dfrac{\\ln 2}{\\lambda} = \\dfrac{\\ln 2}{${D(lam)}} \\approx ${D(m)}$ ${m < 2 ? 'jour' : 'jours'}.`, inp(m, 2), 'Saisir la valeur arrondie au centième.');
        },
        sommeNormales() {
          const [a, b, s] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20]]);
          const m1 = pick([20, 40, 60, 100]), m2 = pick([30, 50, 80, 150]);
          const [u, phi] = uPour(s, 1);
          const e = evenement(m1 + m2, s, u, phi);
          return Q(id, t, 'Somme de lois normales indépendantes', 'Utiliser la stabilité de la loi normale par somme',
            `Les masses $X$ et $Y$ de deux organes sont indépendantes, avec $X \\sim \\mathcal{N}(${m1}, ${a * a})$ et $Y \\sim \\mathcal{N}(${m2}, ${b * b})$. On donne ${PHI_TXT(u, phi)}. Calculer $${e.txt('X + Y')}$, arrondie à $10^{-4}$.`,
            `$${D(e.val)}$`, e.autres,
            'Une somme de deux lois normales indépendantes suit une loi normale : additionne les espérances et les variances.',
            `Ici $X + Y$ a pour espérance $${m1 + m2}$ : calcule sa variance, puis son écart type.`,
            `$X + Y \\sim \\mathcal{N}(${m1 + m2}, ${s * s})$, d'écart type $${s}$. Avec $Z = \\dfrac{X + Y - ${m1 + m2}}{${s}}$, on obtient $${e.txt('X + Y')} = ${e.z} = ${e.fin}$.`, inp(e.val, 4), AR4);
        },
        tailleBienayme() {
          const eps = pick([0.1, 0.05, 0.04, 0.02]), del = pick([0.1, 0.05, 0.2, 0.25]);
          const ceil = (x) => Math.ceil(rd(x, 6));
          const nm = ceil(1 / (4 * eps * eps * del));
          return Q(id, t, 'Taille d\'échantillon par Bienaymé-Tchebychev', 'Dimensionner un échantillon',
            `On estime la proportion $p$ d'animaux porteurs d'un caractère par la fréquence $F_n$ observée sur $n$ animaux. À l'aide de l'inégalité de Bienaymé-Tchebychev et de la majoration $p(1 - p) \\leq \\dfrac{1}{4}$, déterminer le plus petit entier $n$ qui garantit $P(|F_n - p| \\geq ${D(eps)}) \\leq ${D(del)}$.`,
            `$${E(nm)}$`, [`$${E(ceil(1 / (eps * eps * del)))}$`, `$${E(ceil(1 / (2 * eps * eps * del)))}$`, `$${E(ceil(1 / (4 * eps * del)))}$`],
            'Calcule $V(F_n)$ en fonction de $n$, puis applique l\'inégalité de Bienaymé-Tchebychev.',
            '$V(F_n) = \\dfrac{p(1 - p)}{n} \\leq \\dfrac{1}{4n}$ : il reste à majorer par la probabilité demandée.',
            `$P(|F_n - p| \\geq ${D(eps)}) \\leq \\dfrac{1}{4n \\times ${D(rd(eps * eps, 6), 6)}}$. Il suffit que ce majorant soit au plus $${D(del)}$, soit $n \\geq \\dfrac{1}{4 \\times ${D(rd(eps * eps, 6), 6)} \\times ${D(del)}}$, d'où $n = ${E(nm)}$.`, String(nm));
        },
        tcl() {
          const [si, r] = pick(COUPLES), s = rd(si / r), m = pick([120, 150, 200, 250, 300, 400]), n = r * r;
          const [u, phi] = uPour(s, 10);
          const e = evenement(m, s, u, phi);
          return Q(id, t, 'Théorème central limite', 'Approcher la loi d\'une moyenne empirique',
            `On mesure ${pick(MESURES)} sur $n = ${n}$ individus. Les mesures sont indépendantes, de même loi (non supposée normale), d'espérance $${m}$ et d'écart type $${si}$. On note $\\overline{X}_n$ leur moyenne. On donne ${PHI_TXT(u, phi)}. À l'aide du théorème central limite, donner une valeur approchée de $${e.txt('\\overline{X}_n')}$, arrondie à $10^{-4}$.`,
            `$${D(e.val)}$`, e.autres,
            'Le théorème central limite permet d\'approcher la loi de $\\dfrac{\\overline{X}_n - m}{\\sigma / \\sqrt{n}}$ par $\\mathcal{N}(0, 1)$.',
            `Ici $\\dfrac{\\sigma}{\\sqrt{n}} = \\dfrac{${si}}{${r}}$ : traduis l'événement sur la variable centrée réduite.`,
            `$\\dfrac{\\sigma}{\\sqrt{n}} = ${D(s)}$, donc $Z = ${s === 1 ? `\\overline{X}_n - ${m}` : `\\dfrac{\\overline{X}_n - ${m}}{${D(s)}}`}$ suit approximativement $\\mathcal{N}(0, 1)$ et $${e.txt('\\overline{X}_n')} \\approx ${e.z} = ${e.fin}$.`, inp(e.val, 4), AR4);
        },
        moivre() {
          const [n, p, sd] = pick([[100, 0.5, 5], [400, 0.5, 10], [144, 0.5, 6], [196, 0.5, 7], [900, 0.5, 15], [100, 0.2, 4], [225, 0.2, 6], [400, 0.2, 8], [625, 0.2, 10], [100, 0.1, 3], [400, 0.1, 6], [900, 0.1, 9]]);
          const mu = rd(n * p), [u, phi] = uPour(sd, 1), e = evenement(mu, sd, u, phi);
          return Q(id, t, 'Théorème de Moivre-Laplace', 'Approcher une loi binomiale par une loi normale',
            `Dans un élevage, chaque animal est ${pick(CARACTERES)} avec la probabilité $p = ${D(p)}$, indépendamment des autres. On note $X$ le nombre de ces animaux parmi $n = ${n}$. On donne ${PHI_TXT(u, phi)}. À l'aide du théorème de Moivre-Laplace (approximation par une loi normale, sans correction de continuité), donner une valeur approchée de $${e.txt('X')}$, arrondie à $10^{-4}$.`,
            `$${D(e.val)}$`, e.autres,
            'Le théorème de Moivre-Laplace permet d\'approcher la loi de $\\dfrac{X - np}{\\sqrt{np(1 - p)}}$ par $\\mathcal{N}(0, 1)$.',
            `Ici $np = ${D(mu)}$ : calcule $np(1 - p)$ et son écart type, puis traduis l'événement.`,
            `$X \\sim \\mathcal{B}(${n}, ${D(p)})$, avec $np = ${D(mu)}$ et $\\sqrt{np(1 - p)} = ${sd}$. Avec $Z = \\dfrac{X - ${D(mu)}}{${sd}}$, on obtient $${e.txt('X')} \\approx ${e.z} = ${e.fin}$.`, inp(e.val, 4), AR4);
        },
        precision() {
          const r = pick([6, 7, 8, 10, 12, 15, 20]), n = r * r, xb = pick([45, 60, 120, 180, 350, 412]);
          const q = pick([0.5, 1, 2, 2.5, 4, 5].filter((x) => x * r <= xb / 2)), s = rd(q * r);
          const h = rd(1.96 * q);
          return Q(id, t, 'Précision d\'une moyenne observée', 'Mesurer la précision d\'une moyenne grâce au théorème central limite',
            `On mesure ${pick(MESURES)} sur $n = ${n}$ animaux. On note $\\overline{X}_n$ la moyenne et $S_n$ l'écart type empiriques, et $m$ l'espérance, inconnue. On observe $S_n = ${D(s)}$. À l'aide de la seconde forme du théorème central limite et de $P(|Z| \\leq 1{,}96) \\approx 0{,}95$ pour $Z \\sim \\mathcal{N}(0, 1)$, déterminer le réel $h$ tel que $P\\left(|\\overline{X}_n - m| \\leq h\\right) \\approx 0{,}95$, en remplaçant $S_n$ par sa valeur observée.`,
            `$${D(h)}$`, [rd(1.96 * s), q, rd(1.96 * q / r, 2)].map((x) => `$${D(x)}$`),
            'La loi de $\\dfrac{\\overline{X}_n - m}{S_n / \\sqrt{n}}$ est proche de $\\mathcal{N}(0, 1)$ pour $n$ grand.',
            `$|\\overline{X}_n - m| \\leq h$ équivaut à $\\left|\\dfrac{\\overline{X}_n - m}{S_n / \\sqrt{n}}\\right| \\leq \\dfrac{h}{S_n / \\sqrt{n}}$, avec $\\sqrt{n} = ${r}$.`,
            `Il faut $\\dfrac{h}{S_n / \\sqrt{n}} = 1{,}96$. Or $\\dfrac{${D(s)}}{${r}} = ${D(q)}$, donc $h = 1{,}96 \\times ${D(q)} = ${D(h)}$. La moyenne observée est à moins de $${D(h)}$ de l'espérance avec une probabilité proche de $0{,}95$.`, inp(h, 4));
        },
        sansMemoire() {
          const m = pick([2, 3, 4, 5]), dejaVu = m * R(1, 4), u = m * R(1, 4), k = u / m, j = dejaVu / m;
          const e = (x) => `$e^{-${x}}$`;
          return Q(id, t, 'Loi exponentielle : absence de mémoire', 'Utiliser l\'absence de mémoire de la loi exponentielle',
            `La durée de fonctionnement $X$ (en années) d'un capteur de température suit la loi $\\mathcal{E}\\left(\\dfrac{1}{${m}}\\right)$. Le capteur fonctionne encore au bout de $${dejaVu}$ ans. Quelle est la probabilité qu'il fonctionne encore au moins $${u}$ ans de plus ?`,
            e(k), [e(k + j), `$1 - e^{-${k}}$`, k === j ? e(k + j + 1) : e(j)],
            'Traduis la question par une probabilité conditionnelle : on sait déjà que le capteur a fonctionné un certain temps.',
            `On cherche $P_{(X > ${dejaVu})}(X > ${dejaVu + u})$, et $P(X > x) = e^{-x/${m}}$ pour $x \\geq 0$.`,
            `$P_{(X > ${dejaVu})}(X > ${dejaVu + u}) = \\dfrac{P(X > ${dejaVu + u})}{P(X > ${dejaVu})} = \\dfrac{e^{-${dejaVu + u}/${m}}}{e^{-${dejaVu}/${m}}} = e^{-${u}/${m}} = e^{-${k}}$. C'est $P(X > ${u})$ : la durée déjà écoulée ne compte pas.`, null);
        },
        carreUniforme() {
          const a = R(1, 5), k = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5]]);
          const y = fracTex(k[0] ** 2 * a * a, k[1] ** 2), rac = fracTex(k[0] * a, k[1]);
          return Q(id, t, 'Loi du carré d\'une variable uniforme', 'Trouver la loi de $u(X)$ avec la fonction de répartition',
            `$X$ suit la loi uniforme sur $[0 ; ${a}]$ et $Y = X^{2}$. Déterminer la fonction de répartition $F_Y$ de $Y$, puis calculer $F_Y\\left(${y}\\right)$.`,
            `$${fracTex(k[0], k[1])}$`, [fracTex(k[0] ** 2, k[1] ** 2), fracTex(k[1] - k[0], k[1]), rac, y, fracTex(k[0], 2 * k[1])].filter((x) => x !== fracTex(k[0], k[1])).map((x) => `$${x}$`),
            'Écris $F_Y(y) = P(X^{2} \\leq y)$ et traduis cet événement avec $X$, qui est positive.',
            `Pour $0 \\leq y \\leq ${a * a}$ : $P(X^{2} \\leq y) = P(X \\leq \\sqrt{y})$, et $F_X(x) = ${a === 1 ? 'x' : `\\dfrac{x}{${a}}`}$ sur $[0 ; ${a}]$.`,
            `Pour $0 \\leq y \\leq ${a * a}$, $F_Y(y) = P(X \\leq \\sqrt{y}) = ${a === 1 ? '\\sqrt{y}' : `\\dfrac{\\sqrt{y}}{${a}}`}$. De plus, $F_Y(y) = 0$ si $y < 0$ et $F_Y(y) = 1$ si $y > ${a * a}$. Donc $F_Y\\left(${y}\\right) = ${a === 1 ? '' : `\\dfrac{1}{${a}} \\times `}${rac}${a === 1 ? '' : ` = ${fracTex(k[0], k[1])}`}$.`, fracInput(k[0], k[1]));
        },
        maxUniforme() {
          const n = R(2, 5), a = pick([1, 2, 3, 6, 10, 12, 24]);
          const un = a === 1 ? 'x' : `\\dfrac{x}{${a}}`;
          const dens = a === 1 ? `${n}x^{${n - 1}}` : `\\dfrac{${n}x^{${n - 1}}}{${a}^{${n}}}`;
          return Q(id, t, 'Maximum de variables uniformes', 'Étudier un maximum avec la fonction de répartition',
            `$${n}$ animaux arrivent à un point d'eau à des instants indépendants, de loi uniforme sur $[0 ; ${a}]$ (en heures). On note $M$ l'instant d'arrivée du dernier. Déterminer une densité de $M$, puis calculer $E(M)$.`,
            `$${fracTex(n * a, n + 1)}$`, [fracTex(a, 2), fracTex(a, n + 1), String(a), fracTex((n - 1) * a, n)].filter((x) => x !== fracTex(n * a, n + 1)).map((x) => `$${x}$`),
            'Le maximum est inférieur ou égal à $x$ si et seulement si toutes les variables le sont : utilise l\'indépendance.',
            `Pour $0 \\leq x \\leq ${a}$, $P(M \\leq x) = ${a === 1 ? 'x' : `\\left(${un}\\right)`}^{${n}}$ : dérive pour obtenir une densité, puis intègre.`,
            `Pour $0 \\leq x \\leq ${a}$, $P(M \\leq x) = ${a === 1 ? 'x' : `\\left(${un}\\right)`}^{${n}}$. Une densité de $M$ est donc $${dens}$ sur $[0 ; ${a}]$ et $0$ ailleurs. Alors $E(M) = \\displaystyle\\int_0^{${a}} x \\times ${dens}\\,dx = ${a === 1 ? `\\dfrac{${n}}{${n + 1}}` : `\\dfrac{${n} \\times ${a}^{${n + 1}}}{${n + 1} \\times ${a}^{${n}}} = ${fracTex(n * a, n + 1)}`}$.`, fracInput(n * a, n + 1));
        },
        convolution() {
          const a = R(1, 4), b = a + R(1, 3), k = fracTex(a * b, b - a);
          const e = (c) => `e^{-${c === 1 ? '' : c}x}`, et = (c, v) => `e^{-${c === 1 ? '' : c}${v}}`, co = (c) => (c === 1 ? '' : String(c)), kt = k === '1' ? '' : k;
          return Q(id, t, 'Densité d\'une somme : formule rappelée', 'Appliquer la formule de la densité d\'une somme de variables indépendantes',
            `Les durées de deux étapes successives d'une réaction sont indépendantes, de lois $X \\sim \\mathcal{E}(${a})$ et $Y \\sim \\mathcal{E}(${b})$. On rappelle que $X + Y$ a pour densité $f_{X+Y}(x) = \\displaystyle\\int_{-\\infty}^{+\\infty} f_X(t)f_Y(x - t)\\,dt$. Que vaut $f_{X+Y}(x)$ pour $x \\geq 0$ ?`,
            `$${kt}\\left(${e(a)} - ${e(b)}\\right)$`,
            [`$${co(a + b)}${e(a + b)}$`, `$${co(a)}${e(a)} + ${co(b)}${e(b)}$`, `$${co(a * b)}${e(a + b)}$`],
            'Cherche d\'abord les réels $t$ pour lesquels $f_X(t)$ et $f_Y(x - t)$ sont tous les deux non nuls.',
            'Il faut $t \\geq 0$ et $x - t \\geq 0$ : on intègre de $0$ à $x$.',
            `Pour $x \\geq 0$, le produit est non nul seulement si $0 \\leq t \\leq x$, donc $f_{X+Y}(x) = \\displaystyle\\int_0^x ${co(a)}${et(a, 't')} \\times ${co(b)}${et(b, '(x - t)')}\\,dt = ${a * b}${e(b)}\\int_0^x e^{${co(b - a)}t}\\,dt$.\nCette intégrale vaut $${b - a === 1 ? 'e^{x} - 1' : `\\dfrac{e^{${b - a}x} - 1}{${b - a}}`}$. Donc $f_{X+Y}(x) = ${kt}\\left(${e(a)} - ${e(b)}\\right)$.`, null);
        },
        testMoyenne() {
          if (Math.random() < 0.4) {
            const d = donneesTest([0.6, 1.2, 1.5, 1.8, 2.2, 2.5, 3, 3.5]);
            return Q(id, t, 'Test de conformité : statistique', 'Calculer la statistique d\'un test de conformité à la moyenne',
              `${d.enonce} Calculer la valeur observée $t_n$ de la statistique $T_n = \\dfrac{\\overline{X}_n - m_0}{S_n / \\sqrt{n}}$.`,
              `$${D(d.z)}$`, [`$${D(-d.z)}$`, `$${D(rd(d.z / d.r, 2))}$`, `$${D(rd(d.z * d.r))}$`],
              'Remplace $\\overline{X}_n$ et $S_n$ par leurs valeurs observées dans la statistique.',
              `Le dénominateur vaut $\\dfrac{${D(d.s)}}{\\sqrt{${d.n}}}$, avec $\\sqrt{${d.n}} = ${d.r}$.`,
              `${calculT(d)}.`, inp(d.z, 4));
          }
          const d = donneesTest(Math.random() < 0.5 ? [2.2, 2.5, 3, 3.5] : [0.6, 1.2, 1.5, 1.8]);
          const rej = d.a > 1.96, a = D(d.a);
          const ok = rej ? `On rejette $H_0$ au seuil de 5 % : $|t_n| = ${a} > 1{,}96$.` : `On ne rejette pas $H_0$ au seuil de 5 % : $|t_n| = ${a} \\leq 1{,}96$.`;
          const autres = rej
            ? [`On ne rejette pas $H_0$ au seuil de 5 % : $|t_n| = ${a} \\leq 1{,}96$.`, `On ne rejette pas $H_0$ : $|t_n| = ${D(rd(d.a / d.r, 2))} \\leq 1{,}96$.`, 'On a démontré que $m = m_0$.']
            : [`On rejette $H_0$ au seuil de 5 % : $|t_n| = ${D(rd(d.a * d.r))} > 1{,}96$.`, 'On rejette $H_0$, car $\\overline{x} \\neq m_0$.', 'On a démontré que $m = m_0$.'];
          return Q(id, t, 'Test de conformité à la moyenne', 'Conclure un test de conformité à la moyenne',
            `${d.enonce} Pour $Z \\sim \\mathcal{N}(0, 1)$, on a $P(|Z| \\leq 1{,}96) \\approx 0{,}95$. Quelle est la conclusion du test au seuil de 5 % ?`,
            ok, autres,
            'Sous $H_0$, $T_n = \\dfrac{\\overline{X}_n - m_0}{S_n / \\sqrt{n}}$ suit approximativement $\\mathcal{N}(0, 1)$ : calcule sa valeur observée.',
            `Le dénominateur vaut $\\dfrac{${D(d.s)}}{${d.r}}$ ; compare ensuite $|t_n|$ à $1{,}96$.`,
            `${calculT(d)}. ${rej ? `Comme $|t_n| > 1{,}96$, on rejette $H_0$ au seuil de 5 %.` : `Comme $|t_n| \\leq 1{,}96$, on ne rejette pas $H_0$ au seuil de 5 %, ce qui ne prouve pas que $m = m_0$.`}`, null);
        },
        testSeuils() {
          const groupe = pick([[1.2, 1.5, 1.8], [2.1, 2.2, 2.4, 2.5], [2.7, 2.8, 3, 3.2, 3.5]]);
          const d = donneesTest(groupe), a = d.a;
          const R5 = 'On rejette $H_0$ au seuil de 5 % et au seuil de 1 %.', R51 = 'On rejette $H_0$ au seuil de 5 %, mais pas au seuil de 1 %.';
          const R1 = 'On rejette $H_0$ au seuil de 1 %, mais pas au seuil de 5 %.', R0 = 'On ne rejette $H_0$ à aucun de ces deux seuils.';
          const ok = a > 2.58 ? R5 : a > 1.96 ? R51 : R0;
          return Q(id, t, 'Test de conformité : deux seuils', 'Comparer les conclusions d\'un test selon le seuil',
            `${d.enonce} Pour $Z \\sim \\mathcal{N}(0, 1)$, on a $P(|Z| \\leq 1{,}96) \\approx 0{,}95$ et $P(|Z| \\leq 2{,}58) \\approx 0{,}99$. Quelle est la conclusion du test ?`,
            ok, [R5, R51, R1, R0].filter((x) => x !== ok),
            'Calcule la valeur observée $t_n$ de $T_n = \\dfrac{\\overline{X}_n - m_0}{S_n / \\sqrt{n}}$.',
            'Compare $|t_n|$ à $1{,}96$ pour le seuil de 5 %, puis à $2{,}58$ pour le seuil de 1 %.',
            `${calculT(d)}, d'où $|t_n| = ${D(a)}$. ${a > 2.58 ? `Comme $|t_n| > 2{,}58 > 1{,}96$, on rejette $H_0$ aux deux seuils.` : a > 1.96 ? `Comme $1{,}96 < |t_n| \\leq 2{,}58$, on rejette $H_0$ au seuil de 5 %, mais pas au seuil de 1 %.` : `Comme $|t_n| \\leq 1{,}96 < 2{,}58$, on ne rejette $H_0$ à aucun des deux seuils.`}`, null);
        },
        testProportion() {
          const n = pick([100, 400, 1600, 2500, 10000]), r = Math.sqrt(n), d = rd(0.98 / r), p0 = pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6]);
          const carac = pick(CARACTERES_PL);
          const hyp = `On teste $H_0 : p = p_0$ contre $H_1 : p \\neq p_0$, avec $p_0 = ${D(p0)}$, où $p$ est la proportion d'animaux ${carac} dans une population`;
          const majo = 'Comme l\'écart type empirique d\'une proportion vérifie $S_n = \\sqrt{F_n(1 - F_n)} \\leq \\dfrac{1}{2}$, on applique le test par majoration de l\'écart type.';
          const h1 = 'Pour une proportion, $S_n \\leq \\dfrac{1}{2}$ : au seuil de 5 %, le rejet a lieu quand $|f - p_0|$ dépasse $1{,}96 \\times \\dfrac{1/2}{\\sqrt{n}}$.';
          if (Math.random() < 0.4) {
            return Q(id, t, 'Test sur une proportion : valeur critique', 'Déterminer la règle de décision d\'un test sur une proportion',
              `${hyp}, sur un échantillon de $n = ${E(n)}$ animaux. ${majo} Déterminer le réel $d$ tel qu'on rejette $H_0$ au seuil de 5 % lorsque $|f - ${D(p0)}| > d$ ($f$ est la fréquence observée, et $P(|Z| \\leq 1{,}96) \\approx 0{,}95$ pour $Z \\sim \\mathcal{N}(0, 1)$).`,
              `$${D(d, 6)}$`, [`$${D(rd(1.96 / r), 6)}$`, `$${D(rd(0.5 / r), 6)}$`, `$${D(rd(0.98 / n, 8), 8)}$`],
              h1,
              `Ici $\\sqrt{n} = ${r}$ : remplace dans cette expression.`,
              `$d = 1{,}96 \\times \\dfrac{1/2}{\\sqrt{${E(n)}}} = \\dfrac{0{,}98}{${r}} = ${D(d, 6)}$.`, inp(d, 6));
          }
          const facteur = pick([0.5, 0.7, 1.4, 1.6, 2]), sens = pick([1, -1]);
          let k = Math.round(n * (p0 + sens * facteur * d));
          if (k <= 0 || k >= n) k = Math.round(n * (p0 - sens * facteur * d));
          const f = rd(k / n, 6), ec = rd(Math.abs(f - p0), 6), rej = ec > d;
          const okT = rej ? `On rejette $H_0$ au seuil de 5 % : $|f - ${D(p0)}| = ${D(ec, 6)} > ${D(d, 6)}$.` : `On ne rejette pas $H_0$ au seuil de 5 % : $|f - ${D(p0)}| = ${D(ec, 6)} \\leq ${D(d, 6)}$.`;
          const autres = rej
            ? [`On ne rejette pas $H_0$ au seuil de 5 % : $|f - ${D(p0)}| = ${D(ec, 6)} \\leq ${D(d, 6)}$.`, 'On a démontré que $p \\neq p_0$ avec certitude.', `On ne rejette pas $H_0$, car $f$ et $${D(p0)}$ sont des proportions.`]
            : [`On rejette $H_0$ au seuil de 5 % : $|f - ${D(p0)}| = ${D(ec, 6)} > ${D(d, 6)}$.`, `On rejette $H_0$, car $f \\neq ${D(p0)}$.`, `On a démontré que $p = ${D(p0)}$.`];
          return Q(id, t, 'Test de conformité d\'une proportion', 'Conclure un test sur une proportion par majoration de l\'écart type',
            `${hyp}. Sur $n = ${E(n)}$ animaux observés, $${E(k)}$ sont ${carac}. ${majo} On a $P(|Z| \\leq 1{,}96) \\approx 0{,}95$ pour $Z \\sim \\mathcal{N}(0, 1)$. Quelle est la conclusion du test au seuil de 5 % ?`,
            okT, autres,
            h1,
            `Calcule la fréquence observée $f = \\dfrac{${E(k)}}{${E(n)}}$, puis compare $|f - ${D(p0)}|$ à la borne.`,
            `$f = ${D(f, 6)}$ et $|f - ${D(p0)}| = ${D(ec, 6)}$. La borne vaut $\\dfrac{0{,}98}{\\sqrt{${E(n)}}} = ${D(d, 6)}$. ${rej ? 'L\'écart dépasse cette borne : on rejette $H_0$ au seuil de 5 %.' : 'L\'écart ne dépasse pas cette borne : on ne rejette pas $H_0$ au seuil de 5 %, ce qui ne prouve pas que $p = p_0$.'}`, null);
        },
        tailleProportion() {
          const e = pick([0.1, 0.05, 0.04, 0.03, 0.025, 0.02, 0.015, 0.01]);
          const ceil = (x) => Math.ceil(rd(x, 6));
          const nm = ceil((0.98 / e) ** 2);
          const borne = (0.98 / e) ** 2, relBorne = Math.abs(borne - rd(borne, 2)) < 1e-6 ? '=' : '\\approx';
          return Q(id, t, 'Taille d\'échantillon pour une proportion', 'Dimensionner un échantillon grâce au théorème de Moivre-Laplace',
            `On estime une proportion $p$ par la fréquence $F_n$ observée sur $n$ animaux. D'après le théorème de Moivre-Laplace, l'écart $|F_n - p|$ est inférieur à $1{,}96\\,\\dfrac{\\sqrt{p(1 - p)}}{\\sqrt{n}}$ avec une probabilité proche de $0{,}95$. En majorant $\\sqrt{p(1 - p)}$ par $\\dfrac{1}{2}$, déterminer le plus petit entier $n$ pour lequel cette borne vaut au plus $${D(e)}$.`,
            `$${E(nm)}$`, [`$${E(ceil((1.96 / e) ** 2))}$`, `$${E(ceil(0.98 / e))}$`, `$${E(ceil((0.5 / e) ** 2))}$`],
            'Écris l\'inéquation $\\dfrac{0{,}98}{\\sqrt{n}} \\leq e$, puis isole $\\sqrt{n}$.',
            `Élève au carré l'inégalité $\\sqrt{n} \\geq \\dfrac{0{,}98}{${D(e)}}$, puis arrondis à l'entier supérieur.`,
            `$\\dfrac{0{,}98}{\\sqrt{n}} \\leq ${D(e)} \\iff n \\geq \\left(\\dfrac{0{,}98}{${D(e)}}\\right)^{2} ${relBorne} ${E(D(rd(borne, 2), 2))}$, d'où $n = ${E(nm)}$.`, String(nm));
        },
        tclSomme() {
          const [si, r] = pick([[20, 10], [30, 10], [25, 8], [40, 6], [15, 12], [30, 12], [50, 6], [20, 15], [10, 20], [25, 12]]);
          const n = r * r, m = pick([200, 250, 300, 400, 500]), tot = n * m, se = si * r, [u, phi] = uPour(se, 1);
          const intro = `Dans un élevage de $n = ${n}$ animaux, les consommations journalières (en g) sont indépendantes, de même loi, d'espérance $${m}$ et d'écart type $${si}$. On note $S$ la consommation totale.`;
          if (Math.random() < 0.5) {
            const e = evenement(tot, se, u, phi);
            return Q(id, t, 'Théorème central limite : consommation totale', 'Approcher la loi d\'une somme de variables indépendantes',
              `${intro} On donne ${PHI_TXT(u, phi)}. À l'aide du théorème central limite, donner une valeur approchée de $${e.txt('S')}$, arrondie à $10^{-4}$.`,
              `$${D(e.val)}$`, e.autres,
              'Exprime l\'espérance et la variance de la somme $S$ de ces variables indépendantes.',
              `Ici $E(S) = ${E(tot)}$ : détermine l'écart type de $S$, qui est $\\sigma\\sqrt{n}$.`,
              `$E(S) = ${n} \\times ${m} = ${E(tot)}$ et l'écart type de $S$ vaut $${si}\\sqrt{${n}} = ${se}$. Avec $Z = \\dfrac{S - ${E(tot)}}{${se}}$, on obtient $${e.txt('S')} \\approx ${e.z} = ${e.fin}$.`, inp(e.val, 4), AR4);
          }
          const c = rd(tot + u * se);
          return Q(id, t, 'Théorème central limite : prévoir un stock', 'Déterminer un seuil à l\'aide du théorème central limite',
            `${intro} On donne ${PHI_TXT(u, phi)}. À l'aide du théorème central limite, déterminer le plus petit stock $c$ (en g) tel que $P(S \\leq c)$ soit approximativement au moins égale à $${D(phi)}$.`,
            `$${E(c)}$`, [`$${E(rd(tot + u * si))}$`, `$${E(tot)}$`, `$${E(rd(tot + u * si * n))}$`],
            'Exprime $P(S \\leq c)$ à l\'aide de la variable centrée réduite de $S$.',
            `L'écart type de $S$ vaut $${si}\\sqrt{${n}}$ ; il faut $\\dfrac{c - E(S)}{\\sigma\\sqrt{n}}$ égal à $${D(u)}$.`,
            `$E(S) = ${E(tot)}$ et l'écart type de $S$ vaut $${se}$. On cherche $\\dfrac{c - ${E(tot)}}{${se}} = ${D(u)}$, soit $c = ${E(tot)} + ${D(u)} \\times ${se} = ${E(c)}$ g.`, String(c));
        },
        minExpo() {
          const [a, b] = pick([[0.1, 0.1], [0.1, 0.4], [0.2, 0.3], [0.2, 0.2], [0.5, 0.5], [0.1, 0.15], [1, 1], [0.4, 0.6], [0.25, 0.25], [0.05, 0.15], [0.3, 0.7]]);
          const s = rd(a + b), v = rd(1 / s);
          const taux = (c) => (c === 1 ? 't' : `${D(c)}t`);
          return Q(id, t, 'Minimum de deux lois exponentielles', 'Étudier le minimum de variables indépendantes',
            `Deux causes indépendantes peuvent mettre fin à la présence d'un animal sur un site : les durées associées (en années) suivent les lois $\\mathcal{E}(${D(a)})$ et $\\mathcal{E}(${D(b)})$. On note $T$ le minimum de ces deux durées. Calculer $E(T)$.`,
            `$${D(v)}$`, [`$${D(rd(1 / a + 1 / b))}$`, `$${D(rd(2 / s))}$`, `$${D(rd(1 / (2 * s)))}$`],
            'Pour $t \\geq 0$, $P(T > t) = P(T_1 > t)P(T_2 > t)$ par indépendance.',
            `Ce produit vaut $e^{-${taux(s)}}$ : reconnais la loi de $T$.`,
            `$P(T > t) = e^{-${taux(a)}}e^{-${taux(b)}} = e^{-${taux(s)}}$ pour $t \\geq 0$, donc $T \\sim \\mathcal{E}(${D(s)})$ et $E(T) = \\dfrac{1}{${D(s)}} = ${D(v)}$.`, inp(v));
        }
      };
      const parPalier = {
        1: [0, 1, 2],
        2: [0, 1, 2, 3, 4, 'centrer'],
        3: ['tcl', 'tcl', 'moivre', 'moivre', 'precision', 'sommeNormales', 'mediane', 'tailleBienayme', 'carreUniforme', 'carreUniforme', 'sansMemoire'],
        4: ['testMoyenne', 'testMoyenne', 'testSeuils', 'testProportion', 'testProportion', 'tailleProportion', 'tclSomme', 'minExpo', 'maxUniforme', 'convolution']
      };
      const k = pick(parPalier[t]);
      if (typeof k === 'string') return fam[k]();
      if (k === 0) {
        const a = R(0, 6), b = a + pick([2, 4, 6, 10]);
        const askV = t >= 2 && Math.random() < 0.5;
        const m = (a + b) / 2, v = rd((b - a) ** 2 / 12);
        if (!askV) {
          return Q(id, t, 'Loi uniforme : espérance', 'Connaître l\'espérance d\'une loi uniforme',
            `La durée (en minutes) d'une intervention suit la loi uniforme sur $[${a} ; ${b}]$. Quelle est son espérance ?`,
            `$${D(m)}$`, [`$${D(b - a)}$`, `$${D((b - a) / 2)}$`, `$${D(b)}$`],
            'L\'espérance d\'une loi uniforme est le milieu de l\'intervalle.',
            `$E(X) = \\dfrac{a + b}{2}$ avec $a = ${a}$ et $b = ${b}$.`,
            `$E(X) = \\dfrac{${a} + ${b}}{2} = ${D(m)}$ minutes.`, inp(m));
        }
        const L = b - a;
        const candV = [[L / 12, `$${fracTex(L, 12)}$`], [L * L / 4, `$${fracTex(L * L, 4)}$`], [m, `$${D(m)}$`], [L * L, `$${L * L}$`], [L * L / 6, `$${fracTex(L * L, 6)}$`]];
        const vus = [L * L / 12], disV = [];
        candV.forEach(([x, tx]) => { if (disV.length < 3 && !vus.some((y) => Math.abs(x - y) < 1e-9)) { vus.push(x); disV.push(tx); } });
        return Q(id, t, 'Loi uniforme : variance', 'Utiliser la variance d\'une loi uniforme (formule rappelée)',
          `$X$ suit la loi uniforme sur $[${a} ; ${b}]$. On rappelle que la variance d'une loi uniforme sur $[a ; b]$ vaut $\\dfrac{(b - a)^2}{12}$. Quelle est la variance de $X$ ? (Donner la valeur exacte.)`,
          `$${fracTex(L * L, 12)}$`,
          disV,
          'Applique la formule rappelée : la variance ne dépend que de la longueur $b - a$ de l\'intervalle.',
          `Ici $b - a = ${L}$ : élève cette longueur au carré, puis divise par $12$.`,
          `$V(X) = \\dfrac{${L}^2}{12} = \\dfrac{${L * L}}{12} = ${fracTex(L * L, 12)}$${(L * L) % 12 === 0 ? '' : `, soit environ $${D(v, 3)}$`}.`, fracInput(L * L, 12));
      }
      if (k === 1) {
        const lam = pick([0.5, 0.25, 0.2, 0.1, 2, 0.05]);
        const askE = Math.random() < 0.5;
        if (askE) {
          return Q(id, t, 'Loi exponentielle : espérance', 'Connaître l\'espérance d\'une loi exponentielle',
            `La durée de vie (en années) d'un appareil d'analyse suit la loi exponentielle de paramètre $\\lambda = ${D(lam)}$. Quelle est sa durée de vie moyenne ?`,
            `$${D(1 / lam)}$`, [`$${D(lam)}$`, `$${D(1 / lam ** 2)}$`, `$${D(rd(Math.LN2 / lam, 2))}$`],
            'L\'espérance d\'une loi exponentielle est l\'inverse de son paramètre.',
            '$E(X) = \\dfrac{1}{\\lambda}$.',
            `$E(X) = \\dfrac{1}{${D(lam)}} = ${D(1 / lam)}$ : la durée de vie moyenne est de $${D(1 / lam)}$ ${1 / lam < 2 ? 'an' : 'ans'}.`, inp(1 / lam));
        }
        const s = pick([1, 2, 3, 4, 5]);
        const ex = rd(lam * s);
        return Q(id, t, 'Loi exponentielle : probabilité', 'Calculer une probabilité avec la loi exponentielle',
          `$X$ suit la loi exponentielle de paramètre $\\lambda = ${D(lam)}$. Exprimer $P(X > ${s})$.`,
          `$e^{-${D(ex)}}$`, [`$1 - e^{-${D(ex)}}$`, `$${D(lam)}e^{-${D(ex)}}$`, `$e^{${D(ex)}}$`],
          'La fonction de répartition d\'une loi exponentielle est $F(x) = 1 - e^{-\\lambda x}$ pour $x \\geq 0$.',
          '$P(X > s) = 1 - F(s)$.',
          `$P(X > ${s}) = e^{-\\lambda \\times ${s}} = e^{-${D(ex)}}$.`, null);
      }
      if (k === 2) {
        const n = R(1, 5);
        return Q(id, t, 'Normalisation d\'une densité', 'Vérifier qu\'une fonction est une densité',
          `Pour quelle valeur de $c$ la fonction $f$ définie par $f(x) = c\\,x^{${n}}$ sur $[0 ; 1]$ et $f(x) = 0$ ailleurs est-elle une densité de probabilité ?`,
          `$${n + 1}$`, [`$${n}$`, `$\\dfrac{1}{${n + 1}}$`, `$${n + 2}$`],
          'Une densité est positive et d\'intégrale égale à 1 sur $\\mathbb{R}$.',
          `$\\displaystyle\\int_0^1 x^{${n}}\\,\\mathrm{d}x = \\dfrac{1}{${n + 1}}$.`,
          `$\\displaystyle\\int_0^1 c\\,x^{${n}}\\,\\mathrm{d}x = \\dfrac{c}{${n + 1}} = 1 \\iff c = ${n + 1}$.`, String(n + 1));
      }
      if (k === 3) {
        const [v, eps] = pick([[4, 5], [9, 4], [16, 5], [25, 10], [1, 2], [2, 4], [9, 5], [16, 10], [4, 10], [3, 2]]);
        const bnd = rd(v / (eps * eps));
        return Q(id, t, 'Inégalité de Bienaymé-Tchebychev', 'Majorer une probabilité par l\'inégalité de Bienaymé-Tchebychev',
          `Une variable aléatoire $X$ a pour espérance $m$ et pour variance $${v}$. Quel majorant de $P(|X - m| \\geq ${eps})$ donne l'inégalité de Bienaymé-Tchebychev ?`,
          `$${D(bnd)}$`, [`$${D(rd(Math.sqrt(v) / eps))}$`, `$${D(rd(v / eps))}$`, `$${D(rd(1 - bnd))}$`],
          'L\'inégalité fait intervenir la variance et le carré de l\'écart.',
          '$P(|X - m| \\geq \\varepsilon) \\leq \\dfrac{V(X)}{\\varepsilon^2}$.',
          `$P(|X - m| \\geq ${eps}) \\leq \\dfrac{${v}}{${eps}^2} = ${D(bnd)}$.`, fracInput(v, eps * eps));
      }
      const p = pick([0.1, 0.2, 0.3, 0.5]), n = pick([100, 400, 1000, 2500]);
      const vm = rd(p * (1 - p) / n, 8);
      return Q(id, t, 'Variance d\'une moyenne empirique', 'Calculer la variance d\'une moyenne de variables indépendantes',
        `Dans un élevage, chaque animal est porteur d'un parasite avec probabilité $p = ${D(p)}$, indépendamment des autres. On note $\\overline{X}_n$ la proportion de porteurs parmi $n = ${n}$ animaux. Calculer $V(\\overline{X}_n)$.`,
        `$${D(vm, 8)}$`, [`$${D(rd(p * (1 - p)), 4)}$`, `$${D(rd(p * (1 - p) / Math.sqrt(n), 8), 8)}$`, `$${D(rd(n * p * (1 - p)), 4)}$`],
        'La variance d\'une moyenne de $n$ variables indépendantes de même loi est la variance commune divisée par $n$.',
        `Chaque indicatrice suit une loi de Bernoulli de variance $p(1 - p) = ${D(rd(p * (1 - p)))}$.`,
        `$V(\\overline{X}_n) = \\dfrac{p(1 - p)}{n} = \\dfrac{${D(rd(p * (1 - p)))}}{${n}} = ${D(vm, 8)}$ : elle tend vers 0, d'où la loi faible des grands nombres.`, inp(vm, 8));
    }
};
function gcd(a, b) { return b ? gcd(b, a % b) : Math.abs(a); }
function fracTex(p, q) { const g = gcd(p, q); return q / g === 1 ? String(p / g) : `\\dfrac{${p / g}}{${q / g}}`; }
function fracInput(p, q) { const g = gcd(p, q); return q / g === 1 ? String(p / g) : `${p / g}/${q / g}`; }
function remplacer(q, de, vers) {
    ['statement', 'answer', 'hint1', 'hint2', 'solution'].forEach((k) => { if (typeof q[k] === 'string') q[k] = q[k].replace(de, vers); });
    ['options', 'choices'].forEach((k) => { if (Array.isArray(q[k])) q[k] = q[k].map((o) => (typeof o === 'string' ? o.replace(de, vers) : o)); });
    return q;
  }
const RETOUCHES = {};
function sansChi(q) {
    const DET = '\\det(A - \\lambda I_2)';
    const enLambda = (c) => c.replace(/(\\[A-Za-z]+)|X(?![A-Za-z])/g, (m, cmd) => (cmd ? m : '\\lambda '));
    const math = (s) => s.replace(/\$([^$]*)\$/g, (m, c) => {
      if (/^X\^2[^$]*= 0$/.test(c)) return `$${enLambda(c)}$`;
      if (!/\\chi_A/.test(c) || c === '\\chi_A') return m;
      const r = enLambda(c.replace(/\\chi_A\(X\) = \\det\(XI_2 - A\)/g, DET).replace(/\\chi_A\(X\)/g, DET));
      return `$${r}$`;
    });
    const texte = (s) => (typeof s !== 'string' ? s : math(s)
      .replace(/\$\\chi_A\$/g, `le polynôme $${DET}$`)
      .replace(/Polynôme caractéristique/g, `Polynôme $${DET}$`)
      .replace(/le polynôme caractéristique/g, `le polynôme $${DET}$`)
      .replace(/polynôme caractéristique/g, `polynôme $${DET}$`));
    ['title', 'skill', 'statement', 'answer', 'hint1', 'hint2', 'solution'].forEach((k) => { q[k] = texte(q[k]); });
    ['options', 'choices'].forEach((k) => { if (Array.isArray(q[k])) q[k] = q[k].map(texte); });
    remplacer(q, '(trace et déterminant)', `: ce sont les racines du polynôme $${DET}$`);
    remplacer(q, /\\operatorname\{tr\}/g, '\\mathrm{Tr}');
    ['hint1', 'hint2'].filter((k) => /\\mathrm\{Tr\}/.test(q[k])).slice(0, 1).forEach((k) => { q[k] += ' Ici, $\\mathrm{Tr}(A)$ désigne la somme des coefficients diagonaux de $A$.'; });
    if (!/\\det\(A - \\lambda I_2\)/.test(q.statement)) q.statement = `On rappelle que $\\lambda$ est valeur propre de $A$ si et seulement si $${DET} = 0$.\n` + q.statement;
    return q;
  }
if (RETOUCHES['veto-09']) ['Polynôme caractéristique d\'une matrice 2x2', 'Polynôme caractéristique d\'une matrice 2×2', 'Valeurs propres d\'une matrice 2×2',
    'Valeurs propres d\'une matrice 2x2', 'Spectre d\'un polynôme en A',
    'Critère de diagonalisabilité'].forEach((t) => { RETOUCHES['veto-09'][t] = sansChi; });
const REMPLACES = {};
const SOURCES = {
'veto-12': { sup: [], lyc: ['TS2'] }
};
const EXCLUDED = {};
const AUTORISES = {};
const TITRES = {
    'Valeurs propres d\'une matrice 2x2': 'Valeurs propres d\'une matrice 2×2',
    'Valeur propre associée à un vecteur': 'Valeur propre associée à un vecteur propre',
    'Dimension d\'un sous-espace de polynômes $\\mathbb{R}_n[X]$': 'Dimension d\'un sous-espace de polynômes',
    'Application de dérivation concrète sur $\\mathbb{R}_2[X]$': 'Application de dérivation sur $\\mathbb{R}_2[X]$',
    'Calcul concret de l\'image d\'un vecteur par une application linéaire': 'Image d\'un vecteur par une application linéaire',
    'Détection concrète de non-linéarité': 'Reconnaître une application non linéaire',
    'Théorème du rang appliqué à un exemple concret': 'Théorème du rang sur un exemple',
    'Inverse d\'une matrice triangulaire unipotente 3x3': 'Inverse d\'une matrice triangulaire de diagonale 1',
    'Puissance n-ième d\'une matrice triangulaire unipotente': 'Puissance n-ième d\'une matrice triangulaire',
    'Théorème du cardinal : Famille de 4 vecteurs dans $\\mathbb{R}^3$': 'Famille de quatre vecteurs dans $\\mathbb{R}^3$'
  };
function harmoniser(q) {
    q.title = (TITRES[q.title] || q.title).replace(/^Polynôme \$\\det\(A - \\lambda I_2\)\$ d'une matrice 2x2$/, 'Polynôme $\\det(A - \\lambda I_2)$ d\'une matrice 2×2')
      .replace(/\b([23])x([23])\b/g, '$1×$2')
      .replace(/^Caractérisation d'un SEV : (.)/, (m, c) => `Sous-espace vectoriel ou non : ${c.toLowerCase()}`);
    remplacer(q, /\{\}\^t\s?([A-Z])(?![A-Za-z])/g, '$1^{T}');
    remplacer(q, /(^|[^A-Za-zÀ-ÿ$\\{])(DOIT|TOUJOURS|JAMAIS|PAS|FINIE|FINI|UNIQUEMENT)(?![A-Za-zÀ-ÿ])/g, (m, a, w) => a + w.toLowerCase());
    remplacer(q, ' stricte (nilpotente)', ', de diagonale nulle');
    remplacer(q, ', d\'où la nilpotence', '');
    remplacer(q, /la matrice est nilpotente d'indice \d+ et triangulaire supérieure stricte/, 'la matrice est triangulaire supérieure, de diagonale nulle');
    remplacer(q, 'le noyau de la forme linéaire', 'le noyau de l\'application linéaire');
    remplacer(q, ' (point d\'inflexion)', '');
    if (typeof q.skill === 'string') q.skill = q.skill.replace('avec matrice nilpotente', 'où une puissance de $N$ est nulle').replace('Décomposer en éléments simples', 'Écrire le terme général comme une différence');
    if (typeof q.solution === 'string') q.solution = q.solution.replace(/ Attention : (?:pour estimer la variance d'une population, on divise par \$n - 1\$ et non par \$n\$|l'estimateur sans biais divise par \$n - 1\$)\./, '');
    return q;
  }
const AUTORISES_SET = {};
Object.keys(AUTORISES).forEach((c) => { AUTORISES_SET[c] = new Set(AUTORISES[c]); });
const DEDICATED_TIERS = {};
const DED_WEIGHT = {};
const STATIC_SHARE = { 1: 0.15, 2: 0.2, 3: 0.35, 4: 0.5 };
const api = {
    VETO_SOURCES: Object.assign({}, window.MathsGenerators.VETO_SOURCES, SOURCES),
    _vetoGenerate(chapterId, tier) {
      const t = Math.min(4, Math.max(1, parseInt(tier, 10) || 1));
      if (Math.random() < (STATIC_SHARE[t] || 0)) return null;
      const src = SOURCES[chapterId] || {};
      const AG = window.MathsAdvancedGenerators;
      const SD = window.MathsGenerators.SANTE_DEDICATED || {};
      const pool = [];
      if (DEDICATED[chapterId] && (!DEDICATED_TIERS[chapterId] || DEDICATED_TIERS[chapterId].includes(t))) {
        const poids = DED_WEIGHT[chapterId] || 2;
        for (let i = 0; i < poids; i++) pool.push(['ded', () => DEDICATED[chapterId](t, chapterId)]);
      }
      if (AG) {
        (src.sup || []).forEach((s) => pool.push(['sup', () => AG.generate(s, t)]));
        if (t <= 2) (src.lyc || []).forEach((s) => pool.push(['lyc', () => AG.generate(s, t + 1)]));
      }
      (src.sante || []).filter((s) => SD[s]).forEach((s) => pool.push(['ded', () => SD[s](Math.min(4, t + 1), chapterId)]));
      if (!pool.length) return null;
      const exclu = EXCLUDED[chapterId];
      let kind, q = null;
      for (let essai = 0; essai < 40; essai++) {
        const [k, fn] = pick(pool);
        kind = k;
        try {
          q = fn();
        } catch (e) {
          q = null;
        }
        if (!q || !q.statement) return null;
        const remplace = REMPLACES[chapterId] && REMPLACES[chapterId][q.title];
        if (remplace) {
          q = remplace(t, chapterId);
          kind = 'ded';
          break;
        }
        if ((k === 'sup' || k === 'lyc') && AUTORISES_SET[chapterId] && !AUTORISES_SET[chapterId].has(q.title)) {
          q = null;
          continue;
        }
        if (!exclu || !exclu.test([q.title, q.skill, q.statement, q.hint1, q.hint2, q.solution].concat(q.options || []).join(' '))) break;
        q = null;
      }
      if (!q) return null;
      const retouche = kind !== 'ded' && RETOUCHES[chapterId] && RETOUCHES[chapterId][q.title];
      if (retouche) q = retouche(q);
      harmoniser(q);
      q.chapterId = chapterId;
      q.tier = t;
      q.id = `${chapterId}-${kind}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
      return q;
    }
  };
Object.keys(SOURCES).forEach((id) => {
    api['generate' + id] = function (tier) {
      return api._vetoGenerate(id, tier);
    };
  });
Object.assign(window.MathsGenerators, api);
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const r = String.raw;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const exo = (o) => Object.assign({ type: 'exact' }, o);
const tire = (tier, familles) => (familles[tier] ? bornes(pick(familles[tier])(tier)) : null);
const borne1 = (s) => (typeof s === 'string' ? s.replace(/(_(?:\{[^{}]*\}|\w))\^(?:\{1\}|1(?!\d))/g, '$1^{{1}}').replace(/\bC\^1\b/g, 'C^{{1}}') : s);
const bornes = (q) => {
    for (const k of ['statement', 'solution', 'hint1', 'hint2']) q[k] = borne1(q[k]);
    if (q.options) q.options = q.options.map(borne1);
    return q;
  };
const fr = (n, d) => G.formatFraction(n, d).replace('\\frac', '\\dfrac');
const qa = (n, d) => G.fracAnswer(n, d);
const nb = (v) => { const x = G.roundNum(v, 8); return Number.isInteger(x) ? G.formatThousands(x) : G.formatDecimal(x); };
const txt = (x) => G.formatDecimal(G.roundNum(x, 8), { text: true });
const par = (x) => (x < 0 ? `(${nb(x)})` : nb(x));
const pm = (x) => (x < 0 ? `- ${nb(-x)}` : `+ ${nb(x)}`);
const co = (a) => G.formatCoef(a);
const suite = (n, f = (i) => i) => [...Array(n).keys()].map(f);
const total = (l) => G.roundNum(l.reduce((s, x) => s + x, 0), 8);
const IRR = '\n\n*Écrire un entier ou une fraction irréductible, par exemple 3/4.*';
const DEC = '\n\n*Écrire un nombre décimal, par exemple 0,25.*';
const COUPLE = '\n\n*Écrire un couple, par exemple (3 ; -2).*';
const code = (lignes) => '\n\n```python\n' + lignes.join('\n') + '\n```\n\n';
const juger = (o) => {
    const k = rnd(1, 3), carte = (v) => ([t, p]) => ({ t, v, p });
    return G._multiQuestion({
      titre: o.titre, competence: o.competence, sujet: o.sujet, indice: o.indice, indice2: o.indice2,
      propositions: G.shuffle(o.vrais).slice(0, k).map(carte(true)).concat(G.shuffle(o.faux).slice(0, 4 - k).map(carte(false)))
    });
  };
const preuve = (o) => G._orderQuestion(Object.assign({}, o, { titre: 'Ordonner une preuve : ' + o.titre }));
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--danger, #dc2626)';
const R2 = (v) => Math.round(v * 100) / 100;
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R2(w)} ${R2(h)}" width="${R2(w)}" height="${R2(h)}" style="width:100%; max-width:${R2(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const trace = (pts, c = BLUE, w = 2.6) => `<polyline points="${pts.map(([x, y]) => `${R2(x)},${R2(y)}`).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
const PHI12 = [[0.25, 0.5987], [0.5, 0.6915], [0.75, 0.7734], [0.8, 0.7881], [1, 0.8413], [1.2, 0.8849], [1.25, 0.8944], [1.5, 0.9332], [1.75, 0.9599], [2, 0.9772], [2.5, 0.9938]];
const QUATRE12 = '\n\n*Écrire un nombre décimal avec quatre chiffres après la virgule.*';
const densiteFigure12 = (tier) => {
    const W = 300, X0 = 54, Y0 = 210;
    if (tier === 1) {
      const n = 5; let h; do { h = suite(n - 1, () => rnd(1, 7)); h.push(20 - total(h)); } while (h[n - 1] < 1 || h[n - 1] > 8 || new Set(h).size < 3);
      const u = W / (n + 1), X = (t) => X0 + t * u, Y = (v) => Y0 - v * 22; let b = '';
      for (let k = 0; k <= 8; k += 2) b += L(X(0), Y(k), X(6), Y(k), { c: SOFT, w: 0.5 }) + T(X(0) - 8, Y(k) + 4, txt(k / 20), { s: 12, w: 500, c: SOFT, a: 'end' });
      for (let k = 1; k <= 7; k += 2) b += L(X(0), Y(k), X(6), Y(k), { c: SOFT, w: 0.3 });
      h.forEach((v, i) => { b += `<rect x="${R2(X(i))}" y="${R2(Y(v))}" width="${R2(u)}" height="${R2(v * 22)}" fill="${BLUE}" fill-opacity="0.18" stroke="${BLUE}" stroke-width="2"/>`; });
      for (let k = 0; k <= 6; k++) b += T(X(k), Y0 + 18, String(k), { s: 13, w: 500, c: SOFT });
      b += L(X(0), Y0, X(6), Y0, { w: 1.8 }) + L(X(0), Y0, X(0), Y(8.4), { w: 1.8 });
      const g = rnd(0, 3), d = rnd(g + 1, 4 + (g > 0 ? 1 : 0)), v = total(h.slice(g, d));
      return exo({
        title: 'Lire une probabilité sur la courbe d\'une densité', skill: 'Traduire une probabilité par une aire',
        statement: r`$X$ est la durée d'une consultation, en dizaines de minutes. La figure montre sa densité, constante sur chaque intervalle de longueur $1$ et nulle en dehors de $[0 ; 5]$.${svg(X(6) + 14, Y0 + 30, `Densité constante par morceaux : ${h.map((x, i) => `${txt(x / 20)} de ${i} à ${i + 1}`).join(' ; ')}`, b)}**Calcule $P(${g} \le X \le ${d})$.**${DEC}`, answer: txt(v / 20), placeholder: 'Un nombre décimal',
        hint1: r`Pour une variable à densité, une probabilité est une aire sous la courbe.`, hint2: r`Chaque rectangle a pour largeur $1$ : son aire est égale à sa hauteur.`,
        solution: r`$P(${g} \le X \le ${d})$ est l'aire sous la courbe entre $${g}$ et $${d}$ : $${h.slice(g, d).map((x) => nb(x / 20)).join(' + ')} = ${nb(v / 20)}$.

**Contrôle.** L'aire totale vaut $${h.map((x) => nb(x / 20)).join(' + ')} = 1$. Une inégalité stricte ne changerait rien, car $P(X = ${g}) = 0$.`
      });
    }
    const b0 = pick([4, 5, 6, 8, 10]), p = rnd(2, b0 - 1), x = rnd(1, p), montee = Math.random() < 0.5, u = W / b0, X = (t) => X0 + t * u, h = 130, x1 = montee ? x : rnd(p, b0 - 1), num0 = montee ? x1 * x1 : (b0 - x1) ** 2, den = montee ? b0 * p : b0 * (b0 - p);
    const f = (t) => (t <= p ? t / p : (b0 - t) / (b0 - p)) * h, zone = montee ? `${X(0)},${Y0} ${R2(X(x1))},${R2(Y0 - f(x1))} ${R2(X(x1))},${Y0}` : `${R2(X(b0))},${Y0} ${R2(X(x1))},${R2(Y0 - f(x1))} ${R2(X(x1))},${Y0}`;
    let b = `<polygon points="${zone}" fill="${BLUE}" fill-opacity="0.22"/>` + L(X(0), Y0, X(b0) + 26, Y0, { w: 1.8 }) + L(X(0), Y0, X(0), Y0 - h - 22, { w: 1.8 }) + L(X(0), Y0 - h, X(p), Y0 - h, { c: SOFT, w: 1.2, d: '5 4' }) + L(X(p), Y0, X(p), Y0 - h, { c: SOFT, w: 1.2, d: '5 4' }) + trace([[X(0), Y0], [X(p), Y0 - h], [X(b0), Y0]]) + T(X(0) - 14, Y0 - h + 5, 'h', { s: 16 });
    for (const t of new Set([0, x1, p, b0])) b += T(X(t), Y0 + 18, String(t), { s: 14, w: 600, c: t === x1 ? BLUE : SOFT });
    return exo({
      title: 'Lire une probabilité sur la courbe d\'une densité', skill: 'Traduire une probabilité par une aire',
      statement: r`$X$ est la durée de sommeil d'un animal, en heures. Sa densité est nulle en dehors de $[0 ; ${b0}]$, et sa courbe forme un triangle avec l'axe des abscisses. La hauteur $h$ n'est pas donnée.${svg(X(b0) + 40, Y0 + 30, `Densité en triangle de sommets (0 ; 0), (${p} ; h) et (${b0} ; 0). La zone entre ${montee ? `0 et ${x1}` : `${x1} et ${b0}`} est coloriée`, b)}**Calcule $P(X ${montee ? r`\le` : r`\ge`} ${x1})$.**${IRR}`, answer: qa(num0, den), placeholder: 'Fraction irréductible',
      hint1: r`Trouve d'abord $h$ : quelle doit être l'aire totale sous la courbe ?`, hint2: r`$\dfrac{${b0} \times h}{2} = 1$. Ensuite, la zone coloriée est un triangle : trouve sa hauteur par proportionnalité.`,
      solution: r`**Hauteur.** L'aire totale vaut $1$ : $\dfrac{${b0}h}{2} = 1$, donc $h = ${fr(2, b0)}$.

**Zone coloriée.** ${x1 === p ? r`Elle va jusqu'au sommet : sa hauteur est $h = ${fr(2, b0)}$.` : montee ? r`Entre $0$ et $${p}$, la densité est proportionnelle à $x$ : en $${x1}$, elle vaut $${fr(x1, p)} \times h = ${fr(2 * x1, b0 * p)}$.` : r`Entre $${p}$ et $${b0}$, la densité est proportionnelle à $${b0} - x$ : en $${x1}$, elle vaut $${fr(b0 - x1, b0 - p)} \times h = ${fr(2 * (b0 - x1), b0 * (b0 - p))}$.`}

L'aire de ce triangle est $\dfrac{1}{2} \times ${montee ? x1 : b0 - x1} \times ${fr(2 * (montee ? x1 : b0 - x1), den)} = ${fr(num0, den)}$. C'est la probabilité cherchée.`
    });
  };
const FF12 = () => { const k = rnd(3, 10), m = rnd(2, 5); return pick([
    { t: k === 1 ? 'x^2' : r`\dfrac{x^2}{${k * k}}`, i: r`[0 ; ${k}]`, f: (x) => [x * x, k * k], xs: suite(k - 1, (j) => j + 1), av: 0, inv: (n, d) => r`$x^2 = ${k * k} \times ${fr(n, d)}$`, s: 'x \\ge 0' },
    { t: r`\dfrac{x^3}{${m ** 3}}`, i: r`[0 ; ${m}]`, f: (x) => [x ** 3, m ** 3], xs: suite(m - 1, (j) => j + 1), av: 0, inv: (n, d) => r`$x^3 = ${m ** 3} \times ${fr(n, d)}$` },
    { t: r`1 - \dfrac{1}{x^2}`, i: r`[1 ; +\infty[`, f: (x) => [x * x - 1, x * x], xs: suite(8, (j) => j + 2), av: 1, inv: (n, d) => r`$\dfrac{1}{x^2} = 1 - ${fr(n, d)} = ${fr(d - n, d)}$`, s: 'x \\ge 1' },
    { t: r`1 - \dfrac{${k}}{x}`, i: r`[${k} ; +\infty[`, f: (x) => [x - k, x], xs: suite(8, (j) => k + (j + 1) * (k % 2 ? 1 : 2)), av: k, inv: (n, d) => r`$\dfrac{${k}}{x} = 1 - ${fr(n, d)} = ${fr(d - n, d)}$` }
  ]); };
const probaF12 = () => {
    const F = FF12(), a = pick(F.xs.slice(0, -1).concat(F.xs.length < 2 ? F.xs : [])), b = pick(F.xs.filter((x) => x > a)); if (!a || !b) return probaF12();
    const [n1, d1] = F.f(a), [n2, d2] = F.f(b), n = n2 * d1 - n1 * d2, d = d1 * d2, op = pick([['<', r`\le`], [r`\le`, r`\le`], ['<', '<']]);
    return exo({
      title: 'Probabilité avec une fonction de répartition', skill: 'Utiliser P(a < X ≤ b) = F(b) − F(a)',
      statement: r`$X$ est une variable à densité. Sur $${F.i}$, sa fonction de répartition est $F(x) = ${F.t}$.

**Calcule $P(${a} ${op[0]} X ${op[1]} ${b})$.**${IRR}`, answer: qa(n, d), placeholder: 'Fraction irréductible',
      hint1: r`Il n'y a pas d'intégrale à calculer : $F$ est déjà une fonction de répartition.`, hint2: r`$P(a < X \le b) = F(b) - F(a)$. Les inégalités larges ou strictes ne changent rien ici.`,
      solution: r`$P(${a} ${op[0]} X ${op[1]} ${b}) = F(${b}) - F(${a}) = ${fr(n2, d2)} - ${fr(n1, d1)} = ${fr(n, d)}$.

$X$ est à densité : chaque valeur isolée a une probabilité nulle, donc inégalités larges et strictes donnent le même résultat.`
    });
  };
const seuilF12 = () => {
    const F = FF12(), x = pick(F.xs), [n, d] = F.f(x), haut = Math.random() < 0.5, [a, b] = haut ? [d - n, d] : [n, d];
    return exo({
      title: 'Trouver un seuil avec une fonction de répartition', skill: 'Résoudre F(x) = p',
      statement: r`Le temps de réaction $X$ d'un animal, en secondes, est une variable à densité. Sur $${F.i}$, sa fonction de répartition est $F(x) = ${F.t}$.

**Pour quelle valeur de $x$ a-t-on $P(X ${haut ? '>' : r`\le`} x) = ${fr(a, b)}$ ?**`, answer: String(x), placeholder: 'Un entier',
      hint1: haut ? r`$P(X > x) = 1 - F(x)$ : quelle est donc la valeur de $F(x)$ ?` : r`$P(X \le x)$ est exactement $F(x)$ : il reste une équation à résoudre.`, hint2: r`Résous $${F.t} = ${fr(n, d)}$ sur $${F.i}$.`,
      solution: r`${haut ? r`$P(X > x) = 1 - F(x) = ${fr(a, b)}$, donc $F(x) = 1 - ${fr(a, b)} = ${fr(n, d)}$.` : r`On cherche $x$ tel que $F(x) = ${fr(n, d)}$.`}

On obtient ${F.inv(n, d)}, donc $x = ${x}$${F.s ? ` (car $${F.s}$)` : ''}.

Cette solution est la seule : $F$ est strictement croissante sur $${F.i}$.`
    });
  };
const symetriePhi12 = () => {
    const [a, v] = pick(PHI12), cas = pick([
      { q: r`P(-${nb(a)} \le Z \le ${nb(a)})`, r: 2 * v - 1, s: r`$P(-a \le Z \le a) = \Phi(a) - \Phi(-a) = \Phi(a) - (1 - \Phi(a)) = 2\Phi(a) - 1$. Avec $a = ${nb(a)}$ : $2 \times ${nb(v)} - 1 = ${nb(2 * v - 1)}$.` },
      { q: r`P(Z \le -${nb(a)})`, r: 1 - v, s: r`$P(Z \le -a) = P(Z \ge a) = 1 - \Phi(a)$. Avec $a = ${nb(a)}$ : $1 - ${nb(v)} = ${nb(1 - v)}$.` },
      { q: r`P(|Z| \ge ${nb(a)})`, r: 2 - 2 * v, s: r`Il y a deux queues, de même aire par symétrie : $P(|Z| \ge a) = 2(1 - \Phi(a))$. Avec $a = ${nb(a)}$ : $2 \times (1 - ${nb(v)}) = ${nb(2 - 2 * v)}$.` },
      { q: r`P(0 \le Z \le ${nb(a)})`, r: v - 0.5, s: r`Par symétrie, $\Phi(0) = 0{,}5$. Donc $P(0 \le Z \le a) = \Phi(a) - 0{,}5$. Avec $a = ${nb(a)}$ : $${nb(v)} - 0{,}5 = ${nb(v - 0.5)}$.` }]);
    return exo({
      title: 'Utiliser la symétrie de la loi normale', skill: 'Passer de Φ(a) à une autre probabilité',
      statement: r`$Z$ suit la loi $\mathcal{N}(0, 1)$, de fonction de répartition $\Phi$. On donne $\Phi(${nb(a)}) \approx ${nb(v)}$.

**Donne une valeur approchée de $${cas.q}$.**${QUATRE12}`, answer: txt(cas.r), placeholder: 'Un nombre décimal',
      hint1: r`Dessine la cloche, symétrique par rapport à $0$, et colorie la zone cherchée.`, hint2: r`$\Phi(-a) = 1 - \Phi(a)$ et $\Phi(0) = 0{,}5$.`,
      solution: r`${cas.s}

**Contrôle.** Le résultat est compris entre $0$ et $1$, et il correspond à la zone dessinée.`
    });
  };
const survieExp12 = () => {
    const k = pick([2, 3, 4, 5, 10]), a = pick([2, 3, 4, 5, 6, 10, 12]), m = rnd(1, 3), n = rnd(1, 4), inf = Math.random() < 0.4; if (m === n || k ** n > 1000 || k ** m > 1000) return survieExp12();
    const N = k ** n, rep = inf ? [N - 1, N] : [1, N], g = G.fracAnswer(n, m); if (!Number.isInteger(a * n)) return survieExp12();
    const A = a * m, B = a * n;
    return exo({
      title: 'Survie exponentielle sans calculatrice', skill: 'Utiliser les puissances au lieu de chercher λ',
      statement: r`La durée de vie $X$ d'un marqueur dans le sang, en heures, suit une loi exponentielle. On sait que $P(X > ${A}) = ${fr(1, k ** m)}$.

**Calcule $P(X ${inf ? r`\le` : '>'} ${B})$.**${IRR}`, answer: qa(...rep), placeholder: 'Fraction irréductible',
      hint1: r`Il est inutile de calculer $\lambda$. Écris $P(X > ${A})$ et $P(X > ${B})$ avec l'exponentielle.`, hint2: r`$P(X > x) = e^{-\lambda x}$, donc $P(X > ${B}) = \left(e^{-${a}\lambda}\right)^{${n}}$. Trouve $e^{-${a}\lambda}$.`.replace(/\^\{1\}/g, ''),
      solution: r`Pour $x \ge 0$, $P(X > x) = e^{-\lambda x}$.

${m === 1 ? r`On connaît $e^{-${a}\lambda} = ${fr(1, k)}$.` : r`$\left(e^{-${a}\lambda}\right)^{${m}} = e^{-${A}\lambda} = ${fr(1, k ** m)}$, et $e^{-${a}\lambda} > 0$, donc $e^{-${a}\lambda} = ${fr(1, k)}$.`}

${n === 1 ? r`C'est exactement $P(X > ${B})$.` : r`Alors $P(X > ${B}) = \left(${fr(1, k)}\right)^{${n}} = ${fr(1, N)}$.`}${inf ? r` On passe au contraire : $P(X \le ${B}) = 1 - ${fr(1, N)} = ${fr(N - 1, N)}$.` : ''}

À chaque durée de $${a}$ heures, la probabilité de survie est multipliée par $${fr(1, k)}$.`
    });
  };
const combNormale12 = () => {
    const m1 = rnd(5, 40), m2 = rnd(5, 40), s1 = rnd(1, 6), s2 = rnd(1, 6), [a, b] = pick([[1, -1], [1, -1], [2, -1], [1, 2], [2, 1], [1, -2], [3, -1]]), m = a * m1 + b * m2, v = a * a * s1 * s1 + b * b * s2 * s2, e = `${co(a)}X ${b < 0 ? '-' : '+'} ${co(Math.abs(b))}Y`;
    return exo({
      title: 'Combinaison de deux variables normales', skill: 'Trouver l\'espérance et la variance d\'une combinaison',
      statement: r`$X \sim \mathcal{N}(${m1}, ${s1 * s1})$ et $Y \sim \mathcal{N}(${m2}, ${s2 * s2})$ sont indépendantes. Alors $${e}$ suit une loi $\mathcal{N}(\mu, \sigma^2)$.

**Donne le couple $(\mu ; \sigma^2)$.**${COUPLE}`, answer: `(${m} ; ${v})`, placeholder: '(μ ; σ²)',
      hint1: r`Calcule séparément l'espérance et la variance.`, hint2: r`L'espérance est linéaire. Pour la variance, $V(aX + bY) = a^2V(X) + b^2V(Y)$, car $X$ et $Y$ sont indépendantes.`,
      solution: r`• $\mu = ${a === 1 ? '' : `${a} \\times `}${m1} ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : `${Math.abs(b)} \\times `}${m2} = ${m}$.
• $\sigma^2 = ${a === 1 ? '' : `${a * a} \\times `}${s1 * s1} + ${b * b === 1 ? '' : `${b * b} \\times `}${s2 * s2} = ${v}$.

${b < 0 ? 'Les variances s\'**ajoutent**, même pour une différence : retrancher une quantité incertaine ajoute de l\'incertitude.' : 'On additionne les variances, jamais les écarts-types.'}`
    });
  };
const programmeRejets12 = () => {
    const n = rnd(6, 7), T0 = suite(n, () => pick([1, -1]) * (Math.random() < 0.5 ? rnd(2, 19) / 10 : rnd(20, 32) / 10)), dec = pick([['1.96', 1.96, '5'], ['2.58', 2.58, '1']]), bil = Math.random() < 0.7, c = T0.filter((t) => t > dec[1] || (bil && t < -dec[1])).length, f = (t) => String(t), piege = T0.filter((t) => t < -dec[1]).length;
    if (!piege || c === n) return programmeRejets12();
    return exo({
      title: 'Programme : compter les rejets d\'un test', skill: 'Lire une règle de décision dans un programme',
      statement: `La liste T contient les statistiques de test calculées dans plusieurs élevages.${code(['def rejets(T):', '    c = 0', '    for t in T:', bil ? `        if t > ${dec[0]} or t < -${dec[0]}:` : `        if t > ${dec[0]}:`, '            c = c + 1', '    return c'])}**Que renvoie \`rejets([${T0.map(f).join(', ')}])\` ?**`, answer: String(c), placeholder: 'Un entier',
      hint1: 'Parcours la liste et note les valeurs qui remplissent la condition.', hint2: bil ? `La condition revient à |t| > ${dec[1] === 1.96 ? '1,96' : '2,58'} : pense aux valeurs négatives.` : 'Seules les grandes valeurs positives sont comptées ici : lis bien la condition.',
      solution: r`Valeurs comptées : ${T0.filter((t) => t > dec[1] || (bil && t < -dec[1])).map((t) => `$${nb(t)}$`).join(', ') || 'aucune'}. Le programme renvoie $${c}$.

${bil ? r`La condition équivaut à $|t| > ${nb(dec[1])}$ : c'est la règle de rejet du test au seuil de $${dec[2]}\,\%$.` : r`Attention : ce programme oublie les écarts négatifs. La règle du test au seuil de $${dec[2]}\,\%$ est $|t| > ${nb(dec[1])}$. Il faudrait ajouter « or t < -${dec[0]} ».`.replace(`-${dec[0]} »`, `-${dec[1] === 1.96 ? '1.96' : '2.58'} »`)}`
    });
  };
const comparerNormales12 = () => {
    const [a, b, c] = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 16, 20]]), [z, v] = pick(PHI12.filter(([x]) => Number.isInteger(x * c * 2))), m1 = rnd(50, 90), d = z * c, plus = Math.random() < 0.5, m2 = G.roundNum(m1 - d, 4), sup = Math.random() < 0.5, x = sup ? v : 1 - v;
    const [X, Y] = plus ? [[m1, a], [m2, b]] : [[m2, a], [m1, b]], t = plus === sup;
    return exo({
      title: 'Comparer deux variables normales', skill: 'Étudier la différence de deux variables normales',
      statement: r`La masse $X$ d'un mâle suit $\mathcal{N}(${nb(X[0])}, ${X[1]}^2)$ et celle $Y$ d'une femelle suit $\mathcal{N}(${nb(Y[0])}, ${Y[1]}^2)$, en kg. Les deux animaux sont choisis au hasard, indépendamment. On donne $\Phi(${nb(z)}) \approx ${nb(v)}$.

**Donne une valeur approchée de $P(X ${t ? '>' : '<'} Y)$.**${QUATRE12}`, answer: txt(x), placeholder: 'Un nombre décimal',
      hint1: r`Pose $D = X - Y$ : la question porte sur le signe de $D$.`, hint2: r`$D$ suit une loi normale d'espérance $${nb(X[0])} - ${nb(Y[0])}$ et de variance $${a}^2 + ${b}^2$. Ensuite, centre et réduis.`,
      solution: r`$D = X - Y$ suit une loi normale, avec $E(D) = ${nb(X[0])} - ${nb(Y[0])} = ${nb(X[0] - Y[0])}$ et $V(D) = ${a * a} + ${b * b} = ${c * c}$, car $X$ et $Y$ sont indépendantes. Son écart-type est donc $${c}$.

On cherche $P(D ${t ? '>' : '<'} 0)$. On pose $Z = \dfrac{D ${pm(-(X[0] - Y[0]))}}{${c}}$, qui suit $\mathcal{N}(0, 1)$ :

$P(D ${t ? '>' : '<'} 0) = P\left(Z ${t ? '>' : '<'} ${nb(-(X[0] - Y[0]) / c)}\right) ${sup ? r`= \Phi(${nb(z)})`.replace('${nb(z)}', nb(z)) : r`= 1 - \Phi(${nb(z)})`.replace('${nb(z)}', nb(z))} \approx ${nb(x)}$.

**Contrôle.** ${X[0] > Y[0] ? 'Les mâles sont en moyenne plus lourds' : 'Les femelles sont en moyenne plus lourdes'} : la probabilité est bien ${x > 0.5 ? 'supérieure' : 'inférieure'} à $0{,}5$.`
    });
  };
const loiFonction12 = () => {
    const l = rnd(1, 4), y = l > 2 ? rnd(2, 4) : rnd(2, 7), c = pick([
      { x: r`X \sim \mathcal{E}(${l})`, u: 'e^X', n: y ** l - 1, d: y ** l, i: r`\ln ${y}`, s: r`$e^X \le ${y}$ équivaut à $X \le \ln ${y}$, car le logarithme est strictement croissant. Donc $P(Y \le ${y}) = 1 - e^{-${l === 1 ? '' : l}\ln ${y}} = 1 - ${l === 1 ? fr(1, y) : r`\dfrac{1}{${y}^{${l}}}`} = ${fr(y ** l - 1, y ** l)}$.`, y },
      { x: r`X \sim \mathcal{U}([0 ; ${l + 1}])`, u: r`\sqrt{X}`, n: 1, d: 0, s: '', racine: true },
      { x: r`X \sim \mathcal{E}(${l})`, u: r`e^{-X}`, n: 1, d: y ** l, s: r`$e^{-X} \le ${fr(1, y)}$ équivaut à $-X \le -\ln ${y}$, soit $X \ge \ln ${y}$ : le sens de l'inégalité change. Donc $P\left(Y \le ${fr(1, y)}\right) = P(X \ge \ln ${y}) = e^{-${l === 1 ? '' : l}\ln ${y}} = ${fr(1, y ** l)}$.`, y: r`${fr(1, y)}`, yn: 1 / y }
    ]);
    if (c.racine) { const m = pick([4, 9, 16, 25, 5, 10, 12, 20]), k = rnd(1, Math.floor(Math.sqrt(m - 1))); Object.assign(c, { x: r`X \sim \mathcal{U}([0 ; ${m}])`, n: k * k, d: m, y: k, s: r`$\sqrt{X} \le ${k}$ équivaut à $X \le ${k * k}$, car $X \ge 0$ et le carré est croissant sur $[0 ; +\infty[$. Donc $P(Y \le ${k}) = P(X \le ${k * k}) = ${fr(k * k, m)}$.` }); }
    return exo({
      title: 'Loi d\'une fonction d\'une variable à densité', skill: 'Passer par la fonction de répartition',
      statement: r`$${c.x}$ et $Y = ${c.u}$. **Calcule $P\left(Y \le ${c.y}\right)$.**${IRR}`, answer: qa(c.n, c.d), placeholder: 'Fraction irréductible',
      hint1: r`Traduis l'événement $\left(Y \le ${c.y}\right)$ avec $X$, sans toucher à la densité.`, hint2: r`Isole $X$ dans l'inégalité. Attention au sens si la fonction est décroissante. Puis utilise la fonction de répartition de $X$.`,
      solution: r`${c.s}

Faire la même chose avec $y$ quelconque donne la fonction de répartition de $Y$. On la dérive ensuite pour obtenir une densité.`
    });
  };
const quantile12 = (tier) => {
    const b = rnd(1, 9), k = tier === 3 ? 1 : rnd(2, 3), p = [2 ** k - 1, 2 ** k], ctx = pick(['La durée de vie $T$ d\'un insecte, en semaines,', 'Le délai $T$ avant une récidive, en mois,', 'La distance $T$ parcourue par une graine, en mètres,']);
    return exo({
      title: 'Médiane et quantiles d\'une densité', skill: 'Résoudre P(T ≤ m) = p',
      statement: r`${ctx} a pour densité $f(t) = ${b === 1 ? 't' : r`\dfrac{t}{${b}}`}\,e^{-t^2/${2 * b}}$ pour $t \ge 0$, et $f(t) = 0$ pour $t < 0$.

Soit $m > 0$ le réel tel que $P(T \le m) = ${fr(...p)}$. On peut écrire $m^2 = k\ln 2$, avec $k$ entier. **Donne $k$.**`, answer: String(2 * b * k), placeholder: 'Un entier',
      hint1: r`Calcule $P(T > m)$ ou $P(T \le m)$ : la densité est de la forme $-u'e^{u}$.`, hint2: r`$\int_0^m f(t)\,dt = 1 - e^{-m^2/${2 * b}}$. Résous ensuite l'équation avec le logarithme.`,
      solution: r`Une primitive de $f$ sur $[0 ; +\infty[$ est $t \mapsto -e^{-t^2/${2 * b}}$, donc $P(T \le m) = 1 - e^{-m^2/${2 * b}}$.

On veut $1 - e^{-m^2/${2 * b}} = ${fr(...p)}$, soit $e^{-m^2/${2 * b}} = ${fr(1, p[1])}$, donc $\dfrac{m^2}{${2 * b}} = \ln ${p[1]}${k > 1 ? ` = ${k}\\ln 2` : ''}$.

On obtient $m^2 = ${2 * b * k}\ln 2$ : $k = ${2 * b * k}$. ${tier === 3 ? 'Ce réel $m$ est la médiane : une fois sur deux, $T$ est plus petit.' : r`Une fois sur $${p[1]}$ seulement, $T$ dépasse cette valeur.`}`
    });
  };
const tailleTest12 = () => {
    const [z, c, s0] = pick([[1.96, 3.8416, 5], [2.58, 6.6564, 1]]), k = pick([3, 3.5, 4, 4.5, 5, 6, 7, 8, 9, 10]), d = pick([0.1, 0.2, 0.4, 0.5, 1, 2]), s = G.roundNum(k * d, 4), m0 = rnd(10, 60), n = Math.ceil(c * k * k), x = G.roundNum(m0 + pick([1, -1]) * d, 4);
    return exo({
      title: 'Taille minimale pour rejeter l\'hypothèse', skill: 'Étudier l\'effet de la taille de l\'échantillon',
      statement: r`Une référence donne une masse moyenne $m_0 = ${m0}$ kg. Dans un élevage, un échantillon a une moyenne $\overline x = ${nb(x)}$ kg et un écart-type empirique $s = ${nb(s)}$ kg.

On suppose que ces deux valeurs resteraient les mêmes avec un échantillon plus grand. **À partir de quelle taille $n$ rejette-t-on l'hypothèse $m = m_0$ au seuil de $${s0}\,\%$ ?** On donne $${nb(z)}^2 = ${nb(c)}$.`, answer: String(n), placeholder: 'Un entier',
      hint1: r`Écris la statistique de test $t = \dfrac{\overline x - m_0}{s/\sqrt n}$ en fonction de $\sqrt n$.`, hint2: r`On rejette quand $|t| > ${nb(z)}$. Isole $\sqrt n$, puis élève au carré : les deux membres sont positifs.`,
      solution: r`$|t| = \dfrac{|${nb(x)} - ${m0}|}{${nb(s)}}\sqrt n = \dfrac{${nb(d)}}{${nb(s)}}\sqrt n = \dfrac{\sqrt n}{${nb(k)}}$.

On rejette quand $|t| > ${nb(z)}$, soit $\sqrt n > ${nb(z)} \times ${nb(k)}$, donc $n > ${nb(c)} \times ${nb(k * k)} = ${nb(c * k * k)}$.

Le plus petit entier est $n = ${n}$, assez grand pour utiliser l'approximation normale. Un écart fixe finit toujours par être significatif si l'échantillon est assez grand : « significatif » ne veut pas dire « important ».`
    });
  };
const sommeUniformes12 = () => {
    const [a, b] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [4, 5], [3, 2], [4, 3], [5, 3], [5, 4], [7, 4], [6, 5], [8, 5]]), sup = Math.random() < 0.4, petit = a < b, base = petit ? [a * a, 2 * b * b] : [2 * b * b - (2 * b - a) ** 2, 2 * b * b], R = sup ? [base[1] - base[0], base[1]] : base, s = fr(a, b);
    return exo({
      title: 'Somme de deux durées uniformes', skill: 'Trouver la densité d\'une somme avec la formule rappelée',
      statement: r`Deux soins successifs durent $X$ et $Y$ heures. $X$ et $Y$ sont indépendantes et suivent la loi uniforme sur $[0 ; 1]$. On pose $S = X + Y$, et on rappelle que $f_S(x) = \int_{-\infty}^{+\infty} f_X(t)f_Y(x - t)\,dt$.

**Calcule $P\left(S ${sup ? '>' : r`\le`} ${s}\right)$.**${IRR}`, answer: qa(...R), placeholder: 'Fraction irréductible',
      hint1: r`$f_X(t)f_Y(x - t)$ vaut $1$ quand $0 \le t \le 1$ **et** $0 \le x - t \le 1$, et $0$ sinon.`, hint2: r`$f_S(x) = x$ sur $[0 ; 1]$ et $f_S(x) = 2 - x$ sur $[1 ; 2]$. La courbe est un triangle.`,
      solution: r`Le produit vaut $1$ quand $t$ est à la fois dans $[0 ; 1]$ et dans $[x - 1 ; x]$. La densité est la longueur de l'intersection :

• pour $0 \le x \le 1$ : $f_S(x) = x$ ;
• pour $1 \le x \le 2$ : $f_S(x) = 2 - x$.

${petit ? r`$P\left(S \le ${s}\right) = \int_0^{${a}/${b}} x\,dx = \dfrac{1}{2} \times \left(${s}\right)^2 = ${fr(...base)}$.` : r`$P\left(S > ${s}\right) = \int_{${a}/${b}}^{2}(2 - x)\,dx = \dfrac{1}{2} \times \left(${fr(2 * b - a, b)}\right)^2 = ${fr((2 * b - a) ** 2, 2 * b * b)}$${sup ? '' : r`, donc $P\left(S \le ${s}\right) = 1 - ${fr((2 * b - a) ** 2, 2 * b * b)} = ${fr(...base)}$`}.`}${petit && sup ? r` Donc $P\left(S > ${s}\right) = 1 - ${fr(...base)} = ${fr(...R)}$.` : ''}

$S$ ne suit pas une loi uniforme : les valeurs proches de $1$ sont les plus fréquentes.`
    });
  };
const VRAI12 = [
    [r`Une densité de probabilité peut prendre des valeurs supérieures à $1$.`, r`La densité de la loi uniforme sur $\left[0 ; \dfrac{1}{2}\right]$ vaut $2$. C'est l'intégrale qui vaut $1$.`],
    [r`Si $X$ est une variable à densité, $P(X = a) = 0$ pour tout réel $a$.`, r`C'est l'intégrale de la densité de $a$ à $a$.`],
    [r`Si $X \sim \mathcal{E}(\lambda)$, sa médiane est plus petite que son espérance.`, r`La médiane est $\dfrac{\ln 2}{\lambda}$ et l'espérance $\dfrac{1}{\lambda}$, avec $\ln 2 < 1$.`],
    [r`Si on multiplie par $4$ la taille de l'échantillon, l'écart-type de la moyenne est divisé par $2$.`, r`Cet écart-type est $\dfrac{\sigma}{\sqrt n}$.`],
    [r`Un test qui rejette $H_0$ au seuil de $1\,\%$ la rejette aussi au seuil de $5\,\%$.`, r`Si $|t| > 2{,}58$, alors $|t| > 1{,}96$.`],
    [r`Si $X \sim \mathcal{N}(0, 1)$, alors $-X \sim \mathcal{N}(0, 1)$.`, r`La densité est paire. On a aussi $E(-X) = 0$ et $V(-X) = 1$.`]
  ];
const FAUX12 = [
    [r`Dans la loi $\mathcal{N}(50, 16)$, l'écart-type est $16$.`, r`Le second paramètre est la variance : l'écart-type est $4$.`],
    [r`Si on ne rejette pas $H_0$, on a démontré que $H_0$ est vraie.`, r`Les données ne la contredisent pas, c'est tout. Un échantillon plus grand pourrait conduire au rejet.`],
    [r`Si $X$ et $Y$ sont indépendantes et suivent la loi uniforme sur $[0 ; 1]$, alors $X + Y$ suit la loi uniforme sur $[0 ; 2]$.`, r`La densité de $X + Y$ est un triangle : les valeurs proches de $1$ sont les plus probables.`],
    [r`Pour des variables $X$ et $Y$ indépendantes, $\sigma(X + Y) = \sigma(X) + \sigma(Y)$.`, r`Ce sont les **variances** qui s'ajoutent.`],
    [r`Le théorème central limite exige que chaque variable suive une loi normale.`, r`La loi de départ est quelconque : il suffit que les variables soient indépendantes, de même loi, avec une variance finie et non nulle.`],
    [r`Au seuil de $5\,\%$, la probabilité que $H_0$ soit vraie est de $5\,\%$.`, r`Le seuil est la probabilité de rejeter $H_0$ **quand elle est vraie**.`]
  ];
const juger12 = () => juger({
    titre: 'Densités, théorèmes limites et tests : juger des affirmations', competence: 'Interpréter correctement une densité ou un test', sujet: r`$H_0$ désigne l'hypothèse testée dans un test de conformité.`,
    vrais: VRAI12, faux: FAUX12, indice: 'Pour les densités, pense à des aires. Pour les tests, demande-toi ce que l\'on suppose et ce que l\'on observe.', indice2: r`$\mathcal{N}(\mu, \sigma^2)$ : le second paramètre est la variance, et $\sigma(\overline X_n) = \dfrac{\sigma}{\sqrt n}$.`
  });
const ordre12 = () => pick([
    () => preuve({
      titre: 'le minimum de deux lois exponentielles', sujet: r`$X \sim \mathcal{E}(\lambda)$ et $Y \sim \mathcal{E}(\mu)$ sont indépendantes. On veut démontrer que $M = \min(X, Y)$ suit la loi $\mathcal{E}(\lambda + \mu)$.`,
      etapes: [
        r`Soit $x \ge 0$. Le minimum dépasse $x$ si et seulement si les deux variables dépassent $x$ : $(M > x) = (X > x) \cap (Y > x)$.`,
        r`Par indépendance, on en déduit $P(M > x) = P(X > x)P(Y > x)$.`,
        r`On remplace ces deux facteurs par leurs valeurs : $P(M > x) = e^{-\lambda x}e^{-\mu x} = e^{-(\lambda + \mu)x}$.`,
        r`On passe au contraire : la fonction de répartition de $M$ est $F_M(x) = 1 - e^{-(\lambda + \mu)x}$ pour $x \ge 0$.`,
        r`Pour $x < 0$, $F_M(x) = 0$. On reconnaît sur tout $\mathbb{R}$ la fonction de répartition de $\mathcal{E}(\lambda + \mu)$.`
      ],
      retenir: r`Pour un minimum, on part de $P(M > x)$. Pour un maximum, on part de $P(M \le x)$.`
    }),
    () => preuve({
      titre: 'la loi faible des grands nombres', sujet: r`$X_1, \dots, X_n$ sont indépendantes, de même loi, d'espérance $m$ et de variance $\sigma^2$. Soit $\varepsilon > 0$. On veut démontrer que $P(|\overline X_n - m| \ge \varepsilon) \to 0$ quand $n \to +\infty$. On calcule d'abord l'espérance de $\overline X_n$, puis sa variance.`,
      etapes: [
        r`Par linéarité, $E(\overline X_n) = \dfrac{1}{n}(m + \dots + m) = m$.`,
        r`Par indépendance, les variances s'ajoutent : $V(\overline X_n) = \dfrac{1}{n^2} \times n\sigma^2 = \dfrac{\sigma^2}{n}$.`,
        r`Avec cette espérance et cette variance, l'inégalité de Bienaymé-Tchebychev donne $P(|\overline X_n - m| \ge \varepsilon) \le \dfrac{\sigma^2}{n\varepsilon^2}$.`,
        r`Ce majorant tend vers $0$ quand $n \to +\infty$, car $\sigma$ et $\varepsilon$ sont fixés.`,
        r`Une probabilité est positive : par encadrement, elle tend elle aussi vers $0$.`
      ],
      retenir: r`Espérance, variance, inégalité, puis encadrement : l'indépendance ne sert que pour la variance.`
    }),
    () => preuve({
      titre: 'l\'absence de mémoire de la loi exponentielle', sujet: r`$X \sim \mathcal{E}(\lambda)$, $s \ge 0$ et $t \ge 0$. On veut démontrer que $P_{(X > s)}(X > s + t) = P(X > t)$.`,
      etapes: [
        r`On calcule d'abord, pour $x \ge 0$ : $P(X > x) = 1 - F(x) = e^{-\lambda x}$.`,
        r`Par définition d'une probabilité conditionnelle, on cherche $\dfrac{P\left((X > s + t) \cap (X > s)\right)}{P(X > s)}$.`,
        r`Comme $t \ge 0$, $(X > s + t)$ entraîne $(X > s)$ : le numérateur est simplement $P(X > s + t)$.`,
        r`On remplace dans le quotient les deux probabilités par des exponentielles : $\dfrac{e^{-\lambda(s + t)}}{e^{-\lambda s}} = e^{-\lambda t}$.`,
        r`C'est la valeur de $P(X > t)$ : l'égalité est démontrée.`
      ],
      retenir: r`Un composant qui suit une loi exponentielle ne vieillit pas : ce qu'il a déjà vécu ne compte pas.`
    })
  ])();
const erreurTest12 = () => {
    const n = pick([36, 49, 64, 81, 100, 144, 225, 400]), q = Math.sqrt(n), e = pick([0.1, 0.2, 0.25, 0.5, 1]), s = G.roundNum(e * q, 4), t = pick([1.2, 1.4, 1.6, 1.8, 2.2, 2.4, 2.8, 3, 3.2]) * pick([1, -1]), m0 = rnd(12, 60), x = G.roundNum(m0 + t * e, 4), faux = pick([1, 2, 3]);
    const e1 = faux === 1 ? pick([G.roundNum(s / n, 5), s]) : e, t1 = faux === 2 ? G.roundNum(faux === 2 ? pick([(x - m0) * e, -t, (x - m0) / s]) : t, 4) : G.roundNum((x - m0) / e1, 4), rej = Math.abs(t1) > 1.96, dit = faux === 3 ? !rej : rej;
    if (faux === 2 && (Math.abs(t1 - t) < 1e-6 || !Number.isInteger(Math.round(t1 * 1e6) / 1e2))) return erreurTest12();
    if (!Number.isInteger(Math.round(t1 * 1e6) / 1e2) || Math.abs(t1) > 60) return erreurTest12();
    return G._errorQuestion({
      sujet: 'un test de conformité à la moyenne', competence: 'Contrôler les étapes d\'un test',
      intro: r`Une référence donne une taille moyenne $m_0 = ${m0}$ cm. Sur $n = ${n}$ animaux, on trouve $\overline x = ${nb(x)}$ cm et $s = ${nb(s)}$ cm. Un étudiant teste l'hypothèse $m = m_0$ au seuil de $5\,\%$.`,
      lignes: [r`$\dfrac{s}{\sqrt n} = ${nb(e1)}$`, r`La statistique de test vaut $t = ${nb(t1)}$.`, r`${dit ? 'On rejette' : 'On ne rejette pas'} l'hypothèse $m = m_0$ au seuil de $5\,\%$.`],
      fausse: faux, pourquoi: { 1: e1 === s ? r`Il manque la division par $\sqrt n = ${q}$ : $\dfrac{${nb(s)}}{${q}} = ${nb(e)}$.` : r`On divise par $\sqrt n = ${q}$, et non par $n$ : $\dfrac{${nb(s)}}{${q}} = ${nb(e)}$.`, 2: t1 === G.roundNum(-t, 4) ? r`$t = \dfrac{\overline x - m_0}{s/\sqrt n} = \dfrac{${nb(x)} - ${m0}}{${nb(e)}} = ${nb(t)}$ : le signe est celui de $\overline x - m_0$.` : r`$t = \dfrac{\overline x - m_0}{s/\sqrt n} = \dfrac{${nb(x)} - ${m0}}{${nb(e)}} = ${nb(t)}$ : on divise l'écart par $\dfrac{s}{\sqrt n}$.`, 3: r`$|t| = ${nb(Math.abs(t1))}$ est ${rej ? 'supérieur' : 'inférieur'} à $1{,}96$ : ${rej ? 'on rejette l\'hypothèse' : 'on ne rejette pas l\'hypothèse'}.` }[faux],
      correction: r`$\dfrac{s}{\sqrt n} = ${nb(e)}$, $t = ${nb(t)}$, et $|t| ${Math.abs(t) > 1.96 ? '>' : r`\le`} 1{,}96$ : ${Math.abs(t) > 1.96 ? 'on rejette l\'hypothèse' : 'on ne rejette pas l\'hypothèse'}.`,
      indice: r`Refais les calculs dans l'ordre : $\dfrac{s}{\sqrt n}$, puis $t$, puis la comparaison.`, indice2: r`$t = \dfrac{\overline x - m_0}{s/\sqrt n}$, et on rejette au seuil de $5\,\%$ quand $|t| > 1{,}96$.`
    }, 'veto-12', 3);
  };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_veto-12'(tier) {
      return tire(tier, { 1: [densiteFigure12, probaF12, symetriePhi12, survieExp12], 2: [densiteFigure12, seuilF12, survieExp12, combNormale12, programmeRejets12, juger12], 3: [comparerNormales12, loiFonction12, quantile12, juger12, ordre12, erreurTest12], 4: [tailleTest12, sommeUniformes12, quantile12, ordre12] });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["veto-12"] = "7f5dd9";
