// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFiguresTale.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementairesGenerators.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_TGSX_cplx(a, b) {
    return this.poly([[a, ''], [b, 'i']]);
  },
_TGSX_noInt(arr) {
    return arr.filter((x) => !/^\$-?\d+\$$/.test(x));
  },
gen_TX1(tier) {
    const xq = this._lyX('TX1', tier, [4, 3, 2, 2][tier - 1]); if (xq) return xq;
    const C = (a, b) => this._TGSX_cplx(a, b);
    const CI = 'Écrire le résultat sous la forme $a + ib$ ($a$ et $b$ réels) et saisir le couple (a ; b).';
    if (tier === 1) {
      const a = this.randNonZero(-9, 9); const b = this.randNonZero(-9, 9);
      const fam = this.randInt(1, 3);
      if (fam === 1) {
        const R = (x, y) => `$\\text{Re}(z) = ${x}$ et $\\text{Im}(z) = ${y}$`;
        return this._Tx(this.makeMcq('TX1', 1, 'Parties réelle et imaginaire',
          "Identifier $\\text{Re}(z)$ et $\\text{Im}(z)$ dans l'écriture $a + ib$",
          `Quelles sont la partie réelle et la partie imaginaire du nombre complexe $z = ${C(a, b)}$ ?`,
          R(a, b), [R(a, this.coefStr(b, 'i')), R(b, a), R(a, -b), R(-a, b)],
          "La partie imaginaire est un nombre réel : le coefficient de $i$, sans le $i$.",
          "Le signe fait partie de la partie imaginaire.",
          `$z = ${C(a, b)}$ s'écrit $a + ib$ avec $a = ${a}$ et $b = ${b}$ : $\\text{Re}(z) = ${a}$ et $\\text{Im}(z) = ${b}$.`
        ), [a, b], 'Saisir le couple (Re(z) ; Im(z)).');
      }
      const c = this.randNonZero(-9, 9); const d = this.randNonZero(-9, 9);
      if (fam === 2) {
        const op = this.randChoice(['+', '-']);
        const s = op === '+' ? 1 : -1;
        const r = C(a + s * c, b + s * d);
        return this._Tx(this.makeMcq('TX1', 1, op === '+' ? 'Somme de nombres complexes' : 'Différence de nombres complexes',
          "Additionner parties réelles et parties imaginaires séparément",
          `On pose $z_1 = ${C(a, b)}$ et $z_2 = ${C(c, d)}$. Écrire $z_1 ${op} z_2$ sous forme algébrique.`,
          `$${r}$`,
          this._TGSX_noInt([`$${C(a - s * c, b - s * d)}$`, `$${C(a + s * c, b - s * d)}$`, `$${C(a + s * d, b + s * c)}$`, `$${C(a * c, b * d)}$`, `$${C(-(a + s * c), b + s * d)}$`, `$${C(a + s * c, -(b + s * d))}$`]),
          op === '+' ? '$(a + ib) + (c + id) = (a + c) + i(b + d)$.' : '$(a + ib) - (c + id) = (a - c) + i(b - d)$.',
          "Regroupe les parties réelles d'un côté, les parties imaginaires de l'autre.",
          `$z_1 ${op} z_2 = (${a} ${op} ${this.paren(c)}) + (${b} ${op} ${this.paren(d)})i = ${r}$.`
        ), [a + s * c, b + s * d], CI);
      }
      return this._Tx(this.makeMcq('TX1', 1, 'Conjugué d\'un nombre complexe',
        "Écrire $\\bar{z} = a - ib$",
        `Quel est le conjugué $\\bar{z}$ du nombre complexe $z = ${C(a, b)}$ ?`,
        `$\\bar{z} = ${C(a, -b)}$`,
        [`$\\bar{z} = ${C(-a, b)}$`, `$\\bar{z} = ${C(-a, -b)}$`, `$\\bar{z} = ${C(b, a)}$`],
        "Le conjugué de $a + ib$ est $a - ib$.",
        "Seul le signe de la partie imaginaire change.",
        `$\\bar{z} = \\overline{${C(a, b)}} = ${C(a, -b)}$.`
      ), [a, -b], CI);
    }
    if (tier === 2) {
      const a = this.randNonZero(-6, 6); const b = this.randNonZero(-6, 6);
      const fam = this.randInt(1, 3);
      if (fam === 1) {
        const c = this.randNonZero(-6, 6); const d = this.randNonZero(-6, 6);
        const re = a * c - b * d; const im = a * d + b * c;
        return this._Tx(this.makeMcq('TX1', 2, 'Produit de deux nombres complexes',
          "Développer en utilisant $i^2 = -1$",
          `Écrire sous forme algébrique le produit $(${C(a, b)})(${C(c, d)})$.`,
          `$${C(re, im)}$`,
          (im === 0 ? (x) => x : (x) => this._TGSX_noInt(x))([`$${C(a * c + b * d, im)}$`, `$${C(a * c, b * d)}$`, `$${C(re, a * d - b * c)}$`, `$${C(-re, im)}$`, `$${C(re, -im)}$`, `$${C(im, re)}$`]),
          "Développe comme d'habitude puis remplace $i^2$ par $-1$.",
          `Le terme $(${this.coefStr(b, 'i')}) \\times (${this.coefStr(d, 'i')}) = ${this.coefStr(b * d, 'i^2')} = ${-b * d}$.`,
          `$(${C(a, b)})(${C(c, d)}) = ${this.poly([[a * c, ''], [a * d, 'i'], [b * c, 'i'], [b * d, 'i^2']])} = ${C(re, im)}$.`
        ), [re, im], CI);
      }
      if (fam === 2) {
        const m = a * a + b * b;
        return this.makeMcq('TX1', 2, 'Produit d\'un complexe par son conjugué',
          "Calculer $z\\bar{z} = a^2 + b^2$",
          `Pour $z = ${C(a, b)}$, calculer $z\\bar{z}$.`,
          `$z\\bar{z} = ${m}$`,
          [`$z\\bar{z} = ${a * a - b * b}$`, `$z\\bar{z} = ${C(a * a, b * b)}$`, `$z\\bar{z} = ${2 * a}$`, `$z\\bar{z} = ${m + 2 * a * b}$`],
          "$(a + ib)(a - ib) = a^2 - (ib)^2 = a^2 + b^2$.",
          "Le résultat est toujours un réel positif.",
          `$z\\bar{z} = (${C(a, b)})(${C(a, -b)}) = ${this.paren(a)}^2 + ${this.paren(b)}^2 = ${m}$.`
        );
      }
      const re = a * a - b * b; const im = 2 * a * b;
      return this._Tx(this.makeMcq('TX1', 2, 'Carré d\'un nombre complexe',
        "Développer $(a + ib)^2 = a^2 - b^2 + 2abi$",
        `Écrire $z^2$ sous forme algébrique pour $z = ${C(a, b)}$.`,
        `$z^2 = ${C(re, im)}$`,
        [`$z^2 = ${C(a * a + b * b, im)}$`, `$z^2 = ${C(a * a, b * b)}$`, `$z^2 = ${C(re, a * b)}$`, `$z^2 = ${C(re, -im)}$`],
        "Identité remarquable avec $i^2 = -1$.",
        `$(${this.coefStr(b, 'i')})^2 = ${-b * b}$.`,
        `$z^2 = ${this.paren(a)}^2 + 2 \\times ${this.paren(a)} \\times (${this.coefStr(b, 'i')}) + (${this.coefStr(b, 'i')})^2 = ${a * a} ${this.formatSign(im)}i - ${b * b} = ${C(re, im)}$.`
      ), [re, im], CI);
    }
    if (tier === 3) {
      if (this.randInt(0, 1) === 0) {
        const c = this.randNonZero(-4, 4); const d = this.randNonZero(-4, 4);
        const p = this.randInt(-5, 5); const q = this.randNonZero(-5, 5);
        const a = p * c - q * d; const b = p * d + q * c;
        const m = c * c + d * d;
        return this._Tx(this.makeMcq('TX1', 3, 'Quotient de deux nombres complexes',
          "Multiplier numérateur et dénominateur par le conjugué du dénominateur",
          `Écrire sous forme algébrique $\\frac{${C(a, b)}}{${C(c, d)}}$.`,
          `$${C(p, q)}$`,
          this._TGSX_noInt([`$${C(p, -q)}$`, `$${C(q, p)}$`, `$${C(-p, q)}$`, `$${C(p + 1, q)}$`, `$${C(p, q + 1)}$`, `$${C(-p, -q)}$`, `$${C(p + 1, -q)}$`, `$${C(p - 1, q)}$`, `$${C(2 * p + 1, 2 * q)}$`].filter((x) => x !== `$${C(p, q)}$`)),
          `Multiplie en haut et en bas par $\\overline{${C(c, d)}} = ${C(c, -d)}$.`,
          `Au dénominateur : $(${C(c, d)})(${C(c, -d)}) = ${m}$.`,
          `$\\frac{${C(a, b)}}{${C(c, d)}} = \\frac{(${C(a, b)})(${C(c, -d)})}{${m}} = \\frac{${C(p * m, q * m)}}{${m}} = ${C(p, q)}$.`
        ), [p, q], CI);
      }
      const a = this.randNonZero(-5, 5); const b = this.randNonZero(-5, 5);
      const m = a * a + b * b;
      const F = (x, y) => `$${this.poly([[this.frac(x, m), ''], [this.frac(y, m), 'i']])}$`;
      const Fm = (x, y, mm) => `$${this.poly([[this.frac(x, mm), ''], [this.frac(y, mm), 'i']])}$`;
      return this._Tx(this.makeMcq('TX1', 3, 'Inverse d\'un nombre complexe',
        "Écrire $\\frac{1}{z}$ sous forme algébrique",
        `Écrire sous forme algébrique l'inverse de $z = ${C(a, b)}$.`,
        F(a, -b), [F(a, b), F(-a, b), `$${C(a, -b)}$`, Fm(a, -b, Math.abs(a * a - b * b) || m + 1)],
        "Multiplie numérateur et dénominateur par le conjugué $\\bar{z}$.",
        `$z\\bar{z} = ${this.paren(a)}^2 + ${this.paren(b)}^2 = ${m}$.`,
        `$\\frac{1}{z} = \\frac{\\bar{z}}{z\\bar{z}} = \\frac{${C(a, -b)}}{${m}} = ${F(a, -b).slice(1, -1)}$.`
      ), [this._Tq(a, m), this._Tq(-b, m)], CI);
    }
    if (Math.random() < 0.45) {
      const k = this.randChoice([-3, -2, 2, 3, 4]);
      const x = this.randInt(-5, 5); const y = this.randNonZero(-5, 5);
      const A = (1 + k) * x; const B = (1 - k) * y;
      const ans = `$z = ${C(x, y)}$`;
      return this._Tx(this.makeMcq('TX1', 4, 'Équation avec le conjugué',
        'Résoudre une équation en posant $z = x + iy$',
        `Résoudre dans $\\mathbb{C}$ l'équation $z ${k < 0 ? '-' : '+'} ${Math.abs(k)}\\bar{z} = ${C(A, B)}$.`,
        ans,
        [`$z = ${C(x, -y)}$`, `$z = ${C(this.frac(A, 1 - k) === String(x) ? x + 1 : this.frac(A, 1 - k), this.frac(B, 1 + k) === String(y) ? y + 1 : this.frac(B, 1 + k))}$`, `$z = ${C(-x, y)}$`, `$z = ${C(x + 1, y)}$`].filter((o, i, arr) => o !== ans && arr.indexOf(o) === i),
        'Pose $z = x + iy$ avec $x$, $y$ réels ; alors $\\bar{z} = x - iy$.',
        'Identifie les parties réelles et les parties imaginaires des deux membres.',
        `Avec $z = x + iy$ : $z ${k < 0 ? '-' : '+'} ${Math.abs(k)}\\bar{z} = ${this.coefStr(1 + k, 'x')} + i(${this.coefStr(1 - k, 'y')})$ : partie réelle $${this.coefStr(1 + k, 'x')}$, partie imaginaire $${this.coefStr(1 - k, 'y')}$. Par identification, $${this.coefStr(1 + k, 'x')} = ${A}$ et $${this.coefStr(1 - k, 'y')} = ${B}$, d'où $x = ${x}$ et $y = ${y}$ : ${ans}.`
      ), [x, y], CI);
    }
    const p = this.randInt(-5, 5); const q = this.randInt(1, 5);
    const k = this.randChoice([1, 1, 1, 2, 3]);
    const A = k; const B = -2 * p * k; const Cc = k * (p * p + q * q);
    const delta = B * B - 4 * A * Cc;
    const S = (x, y) => `$S = \\{${C(x, -y)} ; ${C(x, y)}\\}$`;
    const eq = this.poly([[A, 'z^2'], [B, 'z'], [Cc, '']]);
    return this._Tx(this.makeMcq('TX1', 4, 'Équation du second degré dans $\\mathbb{C}$',
      "Résoudre $az^2 + bz + c = 0$ quand $\\Delta < 0$",
      `Résoudre dans $\\mathbb{C}$ l'équation $${eq} = 0$.`,
      S(p, q),
      [S(-p, q), S(p, 2 * q), `$S = \\{${p - q} ; ${p + q}\\}$`, '$S = \\emptyset$', S(p, q + 1)],
      "Calcule $\\Delta = b^2 - 4ac$ ; s'il est négatif, les solutions sont $\\frac{-b \\pm i\\sqrt{-\\Delta}}{2a}$.",
      `Ici $\\Delta = ${delta}$, donc $\\sqrt{-\\Delta} = ${Math.sqrt(-delta)}$.`,
      `$\\Delta = ${this.paren(B)}^2 - 4 \\times ${A} \\times ${Cc} = ${delta} < 0$. Les solutions sont conjuguées : $z = \\frac{${-B} \\pm ${Math.sqrt(-delta)}i}{${2 * A}}$, soit $z_1 = ${C(p, -q)}$ et $z_2 = ${C(p, q)}$.`
    ), [p, q], 'Les solutions s\'écrivent $p - iq$ et $p + iq$ avec $q > 0$ : saisir (p ; q).');
  },
_xTX1cond(tier) {
    const a = this.randNonZero(-5, 5); const c = this.randNonZero(-5, 5); const d = this.randNonZero(-5, 5);
    const reel = Math.random() < 0.5;
    const z2 = this._TGSX_cplx(c, d);
    const re = this.poly([[a * c, ''], [-d, 'm']]); const im = this.poly([[a * d, ''], [c, 'm']]);
    return this.makeExact('TX1', tier, 'Condition pour qu\'un complexe soit réel ou imaginaire pur',
      'Utiliser la forme algébrique pour traduire une condition sur un nombre complexe',
      `Soit $m$ un réel et $z = (${a} + mi)(${z2})$. Pour quelle valeur de $m$ le nombre $z$ est-il ${reel ? 'réel' : 'imaginaire pur'} ?`,
      reel ? this._Tq(-a * d, c) : this._Tq(a * c, d),
      `Développe $z$ (avec $i^2 = -1$) pour l'écrire sous la forme $x + iy$ : $z$ est ${reel ? 'réel si et seulement si sa partie imaginaire est nulle' : 'imaginaire pur si et seulement si sa partie réelle est nulle'}.`,
      `$\\mathrm{Re}(z) = ${re}$ et $\\mathrm{Im}(z) = ${im}$.`,
      `En développant avec $i^2 = -1$ : $z = ${this.poly([[a * c, ''], [a * d, 'i'], [c, 'mi'], [d, 'mi^2']])} = (${re}) + (${im})i$. ${reel ? `$z$ est réel si et seulement si $${im} = 0$, soit $m = ${this.frac(-a * d, c)}$.` : `$z$ est imaginaire pur si et seulement si $${re} = 0$, soit $m = ${this.frac(a * c, d)}$.`}`,
      { instruction: this._XQ });
  },
_xTX1poly(tier) {
    const p = this.randInt(-4, 4); const q = this.randInt(1, 5);
    const z0 = this._TGSX_cplx(p, q); const z0b = this._TGSX_cplx(p, -q);
    return this.makeExact('TX1', tier, 'Polynôme à coefficients réels de racine complexe donnée',
      'Utiliser les racines conjuguées d\'un trinôme à coefficients réels',
      `On cherche des réels $b$ et $c$ tels que $z_0 = ${z0}$ soit solution de l'équation $z^2 + bz + c = 0$. Déterminer $b$ et $c$.`,
      `(${-2 * p};${p * p + q * q})`,
      'Une équation à coefficients réels qui admet $z_0$ pour solution admet aussi $\\overline{z_0}$ : le trinôme est $(z - z_0)(z - \\overline{z_0})$.',
      `$\\overline{z_0} = ${z0b}$ ; la somme des deux solutions est $z_0 + \\overline{z_0} = ${2 * p}$.`,
      `Les solutions sont $z_0$ et $\\overline{z_0} = ${z0b}$, donc $z^2 + bz + c = (z - z_0)(z - \\overline{z_0}) = z^2 - (z_0 + \\overline{z_0})z + z_0\\overline{z_0}$. Or $z_0 + \\overline{z_0} = ${2 * p}$ et $z_0\\overline{z_0} = ${this.paren(p)}^2 + ${q}^2 = ${p * p + q * q}$, donc $b = ${-2 * p}$ et $c = ${p * p + q * q}$.`,
      { instruction: 'Saisir la réponse sous la forme (b;c), par exemple (-4;13).' });
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
TX1: { 3: ['_xTX1cond'], 4: ['_xTX1poly'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_TX1() {
      const a = rnd(1, 7), b = rnd(1, 7, [a]);
      return {
        type: 'relations', sujet: 'produit par le conjugué', intro: `Soit $z = ${a} + ${b === 1 ? '' : b}i$. ${nom()} calcule $z\\overline{z}$.`, fausse: 2, v: { N: a * a + b * b },
        lignes: [{ t: `$z\\overline{z} = ${a}^2 - (${b === 1 ? '' : b}i)^2$`, c: `N = ${a}^2-(-(${b}^2))` }, { t: `$z\\overline{z} = ${a * a} - ${b * b}$`, c: `N = ${a * a}-${b * b}` }, { t: `$z\\overline{z} = ${a * a - b * b}$`, c: `N = ${a * a - b * b}` }],
        pourquoi: `$i^2 = -1$, donc $(${b === 1 ? '' : b}i)^2 = -${b * b}$, et $-(-${b * b}) = +${b * b}$.`,
        correction: `$z\\overline{z} = ${a * a} + ${b * b} = ${a * a + b * b}$.`,
        demande: 'Combien vaut $z\\overline{z}$ ?', reponse: a * a + b * b, cible: 'N',
        indice: 'Que vaut $i^2$ ?', indice2: '$z\\overline{z}$ est le carré du module : peut-il être négatif ?'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const melange = (list) => G.shuffle(list);
const R = (v) => Math.round(v * 100) / 100;
const nb = (v) => { const x = G.roundNum(v, 8); return Number.isInteger(x) ? G.formatThousands(x) : G.formatDecimal(x); };
const ent = (x) => (x < 0 ? `(${nb(x)})` : nb(x));
const sg = (x) => (x < 0 ? `- ${nb(-x)}` : `+ ${nb(x)}`);
const poly = (...c) => G.formatPoly(c);
const suite = (n, f = (i) => i) => [...Array(n).keys()].map(f);
const ligne = (list) => list.map((x) => `$${nb(x)}$`).join(' ; ');
const somme = (t) => t.map((v, i) => (i ? sg(v) : nb(v))).join(' ');
const COUPLE = '\n\n*Écrire un couple, par exemple (3 ; -2).*';
const exo = (o) => Object.assign({ type: 'exact' }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_TX1(tier) {
      const P = (...c) => poly(...c).replace(/x/g, 'z'), M = (a) => (a === 0 ? 'z' : `(z ${sg(-a)})`), dans = (Q, z) => Q.reduce((s, c) => s * z + c, 0);
      const im = (b) => (b === 1 ? 'i' : b === -1 ? '-i' : `${b}i`), alg = (a, b) => (b === 0 ? String(a) : a === 0 ? im(b) : `${a} ${b < 0 ? '-' : '+'} ${im(Math.abs(b))}`);
      const racine = () => {
        const a = rnd(-3, 3, [0]), p = rnd(-4, 4), q = rnd(1, 9), c = [1, p - a, q - a * p, -a * q], autres = melange([-3, -2, -1, 1, 2, 3].filter((x) => x !== a && dans(c, x) !== 0)).slice(0, 3);
        if (autres.length < 3) return racine();
        const terme = (k, e) => `${ent(a)}${e > 1 ? `^${e}` : ''}`;
        const lignes = [c[0], c[1], c[2]].map((k, i) => (k === 0 ? '' : `${i ? `${k < 0 ? '-' : '+'} ${Math.abs(k) === 1 ? '' : `${Math.abs(k)} \\times `}` : ''}${terme(k, 3 - i)}`)).filter(Boolean).join(' ');
        return exo({
          title: 'Reconnaître une racine d\'un polynôme de degré 3', skill: 'Vérifier qu\'un nombre est racine d\'un polynôme',
          statement: `On considère le polynôme $P(z) = ${P(...c)}$.\n\nParmi les nombres ${ligne(melange([a, ...autres]))}, un seul est une racine de $P$. Lequel ?`, answer: String(a),
          hint1: 'Un nombre $a$ est une racine de $P$ lorsque $P(a) = 0$.', hint2: 'Remplace $z$ par chacun des nombres proposés, en mettant les nombres négatifs entre parenthèses.',
          solution: `$P(${a}) = ${lignes} ${sg(c[3])} = ${dans(c, a)}$ : $${a}$ est une racine de $P$.\n\nPour les autres nombres : ${autres.map((x) => `$P(${x}) = ${dans(c, x)}$`).join(' ; ')}.\n\nLe polynôme $P$ peut donc se factoriser par $${M(a)}$.`
        });
      };
      const cube = () => {
        const a = rnd(-3, 3, [0]), b = rnd(-3, 3, [0]), re = a ** 3 - 3 * a * b * b, i = 3 * a * a * b - b ** 3, bi = b === 1 ? 'i' : `(${im(b)})`, A = ent(a);
        return exo({
          title: 'Puissance d\'un complexe par la formule du binôme', skill: 'Appliquer la formule du binôme de Newton dans $\\mathbb{C}$',
          statement: `Développer $(${alg(a, b)})^3$ avec la formule du binôme de Newton. On écrit le résultat sous forme algébrique $x + iy$.\n\nDonner le couple $(x ; y)$.${COUPLE}`, answer: `(${re} ; ${i})`,
          hint1: 'Les coefficients se lisent dans le triangle de Pascal, sur la ligne de la puissance $3$.', hint2: 'Remplace ensuite $i^2$ et $i^3$ par leurs valeurs, puis regroupe les réels et les imaginaires purs.',
          solution: `$(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$, avec $a = ${a}$ et $b = ${im(b)}$.\n\nLes quatre termes sont $a^3 = ${a ** 3}$ ; $3a^2b = 3 \\times ${a * a} \\times ${bi} = ${im(3 * a * a * b)}$ ; $3ab^2 = 3 \\times ${A} \\times (${-b * b}) = ${-3 * a * b * b}$ ; $b^3 = ${im(-(b ** 3))}$.\n\nOn regroupe : $${a ** 3} ${sg(-3 * a * b * b)} = ${re}$ pour la partie réelle, et $${3 * a * a * b} ${sg(-(b ** 3))} = ${i}$ pour la partie imaginaire.\n\nDonc $(${alg(a, b)})^3 = ${alg(re, i)}$ : le couple est $(${re} ; ${i})$.`
        });
      };
      const quatre = () => {
        const a = rnd(-3, 3, [0]), b = rnd(-3, 3, [0]), t = [a ** 4, 4 * a ** 3 * b, -6 * a * a * b * b, -4 * a * b ** 3, b ** 4], re = t[0] + t[2] + t[4], i = t[1] + t[3];
        return exo({
          title: 'Puissance d\'un complexe par la formule du binôme', skill: 'Appliquer la formule du binôme de Newton dans $\\mathbb{C}$',
          statement: `Développer $(${alg(a, b)})^4$ avec la formule du binôme de Newton. On écrit le résultat sous forme algébrique $x + iy$.\n\nDonner le couple $(x ; y)$.${COUPLE}`, answer: `(${re} ; ${i})`,
          hint1: 'Écris la ligne du triangle de Pascal qui correspond à la puissance $4$.', hint2: 'Les puissances de $i$ sont périodiques : calcule $i^2$, $i^3$ et $i^4$ avant de regrouper.',
          solution: `$(a + b)^4 = a^4 + 4a^3b + 6a^2b^2 + 4ab^3 + b^4$, avec $a = ${a}$ et $b = ${im(b)}$.\n\nLes cinq termes sont, dans l'ordre, $${t[0]}$ ; $${im(t[1])}$ ; $${t[2]}$ ; $${im(t[3])}$ ; $${t[4]}$.\n\nPartie réelle : $${t[0]} ${sg(t[2])} ${sg(t[4])} = ${re}$. Partie imaginaire : $${t[1]} ${sg(t[3])} = ${i}$.\n\nDonc $(${alg(a, b)})^4 = ${alg(re, i)}$ : le couple est $(${re} ; ${i})$.`
        });
      };
      const identification = (a, b, c) => `On développe : $${M(a)}(z^2 + bz + c) = z^3 + (b ${sg(-a)})z^2 + (c ${a === 1 ? '- b' : a === -1 ? '+ b' : `${sg(-a)}b`})z ${a === 1 ? '- c' : a === -1 ? '+ c' : `${sg(-a)}c`}$.\n\nPar identification, $b ${sg(-a)} = ${b - a}$, donc $b = ${b}$ ; puis $${Math.abs(a) === 1 ? (a === 1 ? '-c' : 'c') : `${-a}c`} = ${-a * c}$, donc $c = ${c}$.`;
      const factoriser = () => {
        const a = rnd(-4, 4, [0]), b = rnd(-5, 5), c = rnd(-6, 9, [0]), Q = [1, b - a, c - a * b, -a * c];
        return exo({
          title: 'Factoriser un polynôme de degré 3 par z − a', skill: 'Factoriser un polynôme dont on connaît une racine',
          statement: `On considère le polynôme $P(z) = ${P(...Q)}$. Le nombre $${a}$ est une racine de $P$.\n\nDéterminer les réels $b$ et $c$ tels que, pour tout complexe $z$, $P(z) = ${M(a)}(z^2 + bz + c)$. Donner le couple $(b ; c)$.${COUPLE}`, answer: `(${b} ; ${c})`,
          hint1: 'Développe le membre de droite et range les termes par puissances décroissantes de $z$.', hint2: 'Deux polynômes égaux pour tout $z$ ont les mêmes coefficients : compare d\'abord les termes en $z^2$, puis les constantes.',
          solution: `${identification(a, b, c)}\n\nContrôle avec le coefficient de $z$ : $${c} - ${ent(a)} \\times ${ent(b)} = ${c - a * b}$.\n\nLe polynôme se factorise donc en $${M(a)}(${P(1, b, c)})$ : le couple est $(${b} ; ${c})$.`
        });
      };
      const resoudre = () => {
        const a = rnd(-4, 4, [0]), p = rnd(-4, 4), q = rnd(1, 5), b = -2 * p, c = p * p + q * q, Q = [1, b - a, c - a * b, -a * c], D = b * b - 4 * c;
        return exo({
          title: 'Résoudre une équation de degré 3 dans ℂ', skill: 'Factoriser pour résoudre une équation dans $\\mathbb{C}$',
          statement: `On considère dans $\\mathbb{C}$ l'équation $${P(...Q)} = 0$, dont $${a}$ est une solution.\n\nUne seule de ses solutions a une partie imaginaire strictement positive. On l'écrit $x + iy$, avec $x$ et $y$ réels. Donner le couple $(x ; y)$.${COUPLE}`, answer: `(${p} ; ${q})`,
          hint1: `Factorise le premier membre par $${M(a)}$.`, hint2: 'Il reste une équation du second degré à coefficients réels : que donne le signe de son discriminant ?',
          solution: `On cherche $b$ et $c$ tels que le premier membre soit égal à $${M(a)}(z^2 + bz + c)$.\n\n${identification(a, b, c)}\n\nL'équation s'écrit $${M(a)}(${P(1, b, c)}) = 0$. Pour le second facteur, $\\Delta = ${ent(b)}^2 - 4 \\times ${c} = ${D}$ : les solutions sont $\\dfrac{${-b} \\pm i\\sqrt{${-D}}}{2}$, soit $${alg(p, q)}$ et $${alg(p, -q)}$.\n\nCelle dont la partie imaginaire est strictement positive est $${alg(p, q)}$ : le couple est $(${p} ; ${q})$.`
        });
      };
      const coefficient = () => {
        const n = rnd(4, 7), m = pick([2, 4].filter((x) => x < n)), a = rnd(1, 3), k = n - m, C = G.binomial ? G.binomial(n, k) : suite(m, (i) => (n - i) / (i + 1)).reduce((x, y) => x * y, 1), v = Math.round(C) * a ** m * (m === 2 ? -1 : 1), s = Math.random() < 0.5 ? 1 : -1;
        return exo({
          title: 'Coefficient dans un développement par le binôme', skill: 'Utiliser la formule du binôme de Newton dans $\\mathbb{C}$',
          statement: `On développe $(z ${s > 0 ? '+' : '-'} ${im(a)})^${n}$ avec la formule du binôme de Newton.\n\nQuel est le coefficient de $z^${k}$ ?`, answer: String(v),
          hint1: `Écris le terme général de la formule du binôme et cherche celui qui contient $z^${k}$.`, hint2: `Les exposants de $z$ et de l'autre terme ont pour somme $${n}$. Pense aux puissances de $i$.`,
          solution: `Le terme en $z^${k}$ est $\\dbinom{${n}}{${k}} z^${k} (${im(s * a)})^${m}$.\n\n$\\dbinom{${n}}{${k}} = ${Math.round(C)}$ et $(${im(s * a)})^${m} = ${a > 1 ? `${ent(s * a)}^${m} \\times i^${m} = ${a ** m} \\times ${m === 2 ? '(-1)' : '1'} = ` : ''}${a ** m * (m === 2 ? -1 : 1)}$.\n\nLe coefficient est $${Math.round(C)} \\times ${ent(a ** m * (m === 2 ? -1 : 1))} = ${v}$.`
        });
      };
      return tire(tier, { 1: [racine], 2: [cube], 3: [factoriser, quatre], 4: [resoudre, coefficient] });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["TX1"] = "d78987";
