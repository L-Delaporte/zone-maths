// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFiguresTale.js, js/erreursLycee.js, js/schemas.js, js/methodes.js : ne pas modifier.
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
(window.MathsChapitres = window.MathsChapitres || {})["TX1"] = "b826ea";
