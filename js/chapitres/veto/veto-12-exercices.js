// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js, js/vetoGenerators.js : ne pas modifier.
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
        intervalle() {
          const r = pick([6, 7, 8, 10, 12, 15, 20]), n = r * r, xb = pick([45, 60, 120, 180, 350, 412]);
          const q = pick([0.5, 1, 2, 2.5, 4, 5].filter((x) => x * r <= xb / 2)), s = rd(q * r);
          const h = rd(1.96 * q), sup = rd(xb + h), inf = rd(xb - h);
          const ask = pick(['sup', 'inf', 'h']);
          const dist = [rd(1.96 * s), q, rd(1.96 * q / r, 2)];
          const conv = (v) => (ask === 'sup' ? rd(xb + v, 2) : ask === 'inf' ? rd(xb - v, 2) : v);
          const lib = { sup: 'la borne supérieure', inf: 'la borne inférieure', h: 'la demi-largeur' }[ask];
          const v = ask === 'sup' ? sup : ask === 'inf' ? inf : h;
          return Q(id, t, 'Intervalle pour une espérance', 'Encadrer une espérance grâce au théorème central limite',
            `Sur $n = ${n}$ animaux, on observe pour ${pick(MESURES)} une moyenne $\\overline{x} = ${xb}$ et un écart type empirique $s = ${D(s)}$. L'espérance $m$ est inconnue. À l'aide de la seconde forme du théorème central limite et de $P(|Z| \\leq 1{,}96) \\approx 0{,}95$ pour $Z \\sim \\mathcal{N}(0, 1)$, déterminer ${lib} de l'intervalle de confiance asymptotique de $m$ au niveau $95\\,\\%$.`,
            `$${D(v)}$`, dist.map((x) => `$${D(conv(x))}$`),
            'La seconde forme du théorème central limite remplace $\\sigma$ par $S_n$ : l\'intervalle est centré en $\\overline{x}$.',
            `La demi-largeur est $1{,}96\\,\\dfrac{s}{\\sqrt{n}}$, avec $\\sqrt{n} = ${r}$.`,
            `$1{,}96 \\times \\dfrac{${D(s)}}{${r}} = 1{,}96 \\times ${D(q)} = ${D(h)}$. L'intervalle est $[${D(inf)} ; ${D(sup)}]$, donc ${lib} vaut $${D(v)}$.`, inp(v, 4));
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
            `On souhaite estimer une proportion $p$ par la fréquence observée $f$ sur $n$ animaux. Par majoration de l'écart type ($S_n \\leq \\dfrac{1}{2}$), la demi-largeur de l'intervalle au niveau $95\\,\\%$ est au plus $1{,}96 \\times \\dfrac{1/2}{\\sqrt{n}}$. Déterminer le plus petit entier $n$ pour lequel cette demi-largeur vaut au plus $${D(e)}$.`,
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
        3: ['tcl', 'tcl', 'moivre', 'moivre', 'intervalle', 'sommeNormales', 'mediane', 'tailleBienayme'],
        4: ['testMoyenne', 'testMoyenne', 'testSeuils', 'testProportion', 'testProportion', 'tailleProportion', 'tclSomme', 'minExpo']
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
    if (!/\\det\(A - \\lambda I_2\)/.test(q.statement)) q.statement = `On rappelle que $\\lambda$ est valeur propre de $A$ si et seulement si $${DET} = 0$.\n` + q.statement;
    return q;
  }
if (RETOUCHES['veto-09']) ['Polynôme caractéristique d\'une matrice 2x2', 'Polynôme caractéristique d\'une matrice 2×2', 'Valeurs propres d\'une matrice 2×2',
    'Valeurs propres d\'une matrice 2x2', 'Valeurs propres et polynôme caractéristique 2x2', 'Spectre d\'un polynôme en A',
    'Critère de diagonalisabilité', 'Trace d\'une puissance par diagonalisation'].forEach((t) => { RETOUCHES['veto-09'][t] = sansChi; });
const REMPLACES = {};
const SOURCES = {
'veto-12': { sup: [], lyc: ['TS2'] }
};
const EXCLUDED = {};
const AUTORISES = {};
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
(window.MathsChapitres = window.MathsChapitres || {})["veto-12"] = "d0de9a";
