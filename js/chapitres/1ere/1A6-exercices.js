// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures1ere.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/lyceeFigures2nde.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_x1A6gen() {
    const geo = Math.random() < 0.5;
    const p = this.randInt(1, 5);
    if (!geo) {
      const r = this.randNonZero(-7, 7);
      const u0 = this.randInt(-10, 15);
      const up = u0 + p * r;
      return this.makeExact('1A6', 2, 'Terme général d\'une suite arithmétique',
        'Exprimer $u_n$ en fonction de $n$',
        `$(u_n)$ est arithmétique de raison $${r}$ et $u_{${p}} = ${up}$. On a $u_n = a + bn$ pour tout $n$ : saisir $(a ; b)$.`,
        `(${u0};${r})`,
        '$u_n = u_0 + nr$.',
        `Calcule d'abord $u_0 = u_{${p}} - ${p} \\times r$.`,
        `$u_0 = ${up} - ${p} \\times ${this.paren(r)} = ${u0}$, donc $u_n = ${this.poly([[u0, ''], [r, 'n']])}$ : $(a ; b) = (${u0} ; ${r})$.`,
        { instruction: 'Saisir (a ; b), par exemple (5;-3).' });
    }
    const q = this.randChoice([2, 3, -2, 0.5]);
    const v0 = this.randChoice([1, 2, 3, 4, 5, 6, 8]) * (q === 0.5 ? 2 ** p : 1);
    const vp = v0 * q ** p;
    return this.makeExact('1A6', 2, 'Terme général d\'une suite géométrique',
      'Exprimer $v_n$ en fonction de $n$',
      `$(v_n)$ est géométrique de raison $${this.dec(q)}$ et $v_{${p}} = ${this.dec(vp)}$. On a $v_n = a \\times b^n$ pour tout $n$ : saisir $(a ; b)$.`,
      `(${this._xd(v0)};${this._xd(q)})`,
      '$v_n = v_0 \\times q^n$.',
      `Calcule $v_0 = \\dfrac{v_{${p}}}{${this.pow('q', p)}}$.`,
      `$v_0 = ${this.dec(vp)} \\div ${p === 1 ? this.paren(this.dec(q)) : `${this.paren(this.dec(q))}^{${p}} = ${this.dec(vp)} \\div ${this.paren(this.dec(q ** p))}`} = ${this.dec(v0)}$, donc $v_n = ${this.dec(v0)} \\times ${this.paren(this.dec(q))}^n$.`,
      { instruction: 'Saisir (a ; b), par exemple (3;2) ou (4;0,5).' });
  },
_1A6_recoA(tier) {
    const a = this.randInt(2, 15);
    const r = this.randNonZero(-6, 6);
    return this.makeMcq('1A6', tier, 'Reconnaître une suite arithmétique',
      "Calculer $u_{n+1} - u_n$",
      `Soit $u_n = ${this.poly([[a, ''], [r, 'n']])}$ pour tout $n \\in \\mathbb{N}$. Quelle affirmation est exacte ?`,
      `$(u_n)$ est arithmétique de raison $${r}$ et de premier terme $u_0 = ${a}$`,
      [`$(u_n)$ est arithmétique de raison $${a}$ et de premier terme $u_0 = ${r}$`, `$(u_n)$ est géométrique de raison $${r}$`, `$(u_n)$ est arithmétique de raison $${r}$ et de premier terme $u_0 = ${a + r}$`, `$(u_n)$ est arithmétique de raison $${-r}$ et de premier terme $u_0 = ${a}$`],
      "Calcule $u_{n+1} - u_n$.",
      "Si cette différence est constante, la suite est arithmétique.",
      `$u_{n+1} - u_n = ${r}$ pour tout $n$ : la suite est arithmétique de raison $${r}$ et $u_0 = ${a}$.`
    );
  },
_1A6_recoG(tier) {
    const c = this.randChoice([2, 3, 5, -2, 4]);
    const q = this.randChoice([2, 3, -2, 5]);
    const k = this.randInt(1, 2);
    return this.makeMcq('1A6', tier, 'Reconnaître une suite géométrique',
      "Calculer $\\frac{u_{n+1}}{u_n}$ et $u_0$",
      `Soit $u_n = ${c} \\times ${this.paren(q)}^{n + ${k}}$ pour tout $n \\in \\mathbb{N}$. Quelle affirmation est exacte ?`,
      `$(u_n)$ est géométrique de raison $${q}$ et de premier terme $u_0 = ${c * q ** k}$`,
      [`$(u_n)$ est géométrique de raison $${q}$ et de premier terme $u_0 = ${c}$`, `$(u_n)$ est géométrique de raison $${c}$ et de premier terme $u_0 = ${q ** k}$`, `$(u_n)$ est arithmétique de raison $${q}$`, `$(u_n)$ est géométrique de raison $${-q}$ et de premier terme $u_0 = ${c * q ** k}$`],
      "Calcule $\\frac{u_{n+1}}{u_n}$.",
      `$u_{n+1} = ${c} \\times ${this.paren(q)}^{n + ${k + 1}}$.`,
      `$\\frac{u_{n+1}}{u_n} = ${q}$ pour tout $n$ : la suite est géométrique de raison $${q}$, et $u_0 = ${c} \\times ${this.pow(this.paren(q), k)} = ${c * q ** k}$.`
    );
  },
gen_1A6(tier) {
    const xq = this._lyX('1A6', tier, [2, 2, 3, 4][tier - 1]);
    if (xq) return xq;
    if (tier === 1) {
      if (this.randInt(0, 2) === 0) return this._1A6_recoA(1);
      if (this.randInt(0, 1) === 0) {
        const start = this.randInt(0, 1);
        const u = this.randInt(-10, 15);
        const r = this.randNonZero(-6, 8);
        const n = this.randInt(5, 30);
        const v = u + (n - start) * r;
        return this.makeMcq('1A6', 1, 'Terme d\'une suite arithmétique',
          "Appliquer $u_n = u_p + (n - p)r$",
          `Soit $(u_n)$ une suite arithmétique de premier terme $u_${start} = ${u}$ et de raison $r = ${r}$. Calculer $u_{${n}}$.`,
          `$u_{${n}} = ${v}$`,
          [`$u_{${n}} = ${u + (n - start - 1) * r}$`, `$u_{${n}} = ${u + (n - start + 1) * r}$`, `$u_{${n}} = ${u * r + n}$`, `$u_{${n}} = ${v + r * 2}$`],
          start === 0 ? "$u_n = u_0 + nr$." : "$u_n = u_1 + (n - 1)r$.",
          `Il y a $${n - start}$ « pas » de $u_${start}$ à $u_{${n}}$.`,
          `$u_{${n}} = u_${start} + ${n - start} \\times r = ${u} ${this.formatSign(r * (n - start))} = ${v}$.`
        );
      }
      const v0 = this.randChoice([1, 2, 3, 5, -2, -1, 4]);
      const q = this.randChoice([2, 3, -2, -3, 2]);
      const n = this.randInt(3, q === 2 || q === -2 ? 8 : 5);
      const v = v0 * q ** n;
      return this.makeMcq('1A6', 1, 'Terme d\'une suite géométrique',
        "Appliquer $v_n = v_0 \\times q^n$",
        `Soit $(v_n)$ une suite géométrique de premier terme $v_0 = ${v0}$ et de raison $q = ${q}$. Calculer $v_${n}$.`,
        `$v_${n} = ${v}$`,
        [`$v_${n} = ${v0 * q ** (n - 1)}$`, `$v_${n} = ${v0 + n * q}$`, `$v_${n} = ${v0 * q * n}$`, `$v_${n} = ${-v}$`, `$v_${n} = ${v0 * q ** (n + 1)}$`],
        "$v_n = v_0 \\times q^n$.",
        `Calcule d'abord la puissance $${this.paren(q)}^${n}$, puis multiplie par $v_0$.`,
        `$v_${n} = ${v0} \\times ${this.paren(q)}^${n} = ${v0} \\times ${this.paren(q ** n)} = ${v}$.`
      );
    }
    if (tier === 2) {
      if (this.randInt(0, 3) === 0) return this._1A6_recoG(2);
      if (this.randInt(0, 1) === 0) {
        const p = this.randInt(1, 6);
        const k = this.randInt(2, 8);
        const qn = p + k;
        const r = this.randNonZero(-7, 7);
        const up = this.randNonZero(-20, 20);
        const uq = up + k * r;
        const u0 = up - p * r;
        return this._xa([`(${r};${u0})`, 'Saisir (r ; u0).'], '1A6', 2, 'Raison d\'une suite arithmétique',
          "Utiliser $u_q - u_p = (q - p)r$",
          `$(u_n)$ est une suite arithmétique telle que $u_{${p}} = ${up}$ et $u_{${qn}} = ${uq}$. Déterminer sa raison $r$ et son premier terme $u_0$.`,
          `$r = ${r}$ et $u_0 = ${u0}$`,
          [`$r = ${-r}$ et $u_0 = ${up + p * r}$`, `$r = ${this.frac(uq - up, qn)}$ et $u_0 = ${up}$`, `$r = ${r}$ et $u_0 = ${up}$`, `$r = ${r}$ et $u_0 = ${u0 + r}$`],
          "Entre $u_p$ et $u_q$, on ajoute $(q - p)$ fois la raison.",
          `$u_{${qn}} - u_{${p}} = ${k}r$.`,
          `$${k}r = ${uq} - ${this.paren(up)} = ${uq - up}$, donc $r = ${r}$. Puis $u_0 = u_{${p}} - ${this.coefStr(p, 'r')} = ${up} ${this.formatSign(-p * r)} = ${u0}$.`
        );
      }
      const q = this.randChoice([2, 3, 4, 5]);
      const p = this.randInt(1, 4);
      const v0 = this.randChoice([1, 2, 3, 5]);
      const vp = v0 * q ** p;
      const vp2 = vp * q * q;
      return this._xa([`(${q};${v0})`, 'Saisir (q ; v0).'], '1A6', 2, 'Raison d\'une suite géométrique',
        "Utiliser $v_{p+2} = v_p \\times q^2$",
        `$(v_n)$ est une suite géométrique de raison $q > 0$ telle que $v_{${p}} = ${vp}$ et $v_{${p + 2}} = ${vp2}$. Déterminer $q$ et $v_0$.`,
        `$q = ${q}$ et $v_0 = ${v0}$`,
        [`$q = ${q * q}$ et $v_0 = ${this.frac(vp, q * q)}$`, `$q = ${(vp2 - vp) / 2}$ et $v_0 = ${vp - p * (vp2 - vp) / 2}$`, `$q = ${q}$ et $v_0 = ${vp}$`, `$q = ${q}$ et $v_0 = ${v0 * q}$`],
        "$v_{p+2} = v_p \\times q^2$.",
        `$q^2 = ${vp2} \\div ${vp} = ${q * q}$.`,
        `$q^2 = \\frac{v_{${p + 2}}}{v_{${p}}} = ${vp2} \\div ${vp} = ${q * q}$ et $q > 0$, donc $q = ${q}$. Puis $v_0 = \\frac{v_{${p}}}{${this.pow('q', p)}} = ${vp} \\div ${q ** p} = ${v0}$.`
      );
    }
    if (tier === 3) {
      const fam = this.randInt(0, 2);
      if (fam === 0) {
        const n = this.randInt(10, 120);
        const S = n * (n + 1) / 2;
        return this.makeMcq('1A6', 3, 'Somme des premiers entiers',
          "Appliquer $1 + 2 + \\dots + n = \\frac{n(n+1)}{2}$",
          `Calculer la somme $S = 1 + 2 + 3 + \\dots + ${n}$.`,
          `$S = ${S}$`,
          [`$S = ${n * n}$`, `$S = ${n * (n - 1) / 2}$`, `$S = ${n * (n + 1)}$`, `$S = ${(n + 1) * (n + 2) / 2}$`],
          "$1 + 2 + \\dots + n = \\frac{n(n+1)}{2}$.",
          `Ici $n = ${n}$.`,
          `$S = \\frac{${n} \\times ${n + 1}}{2} = ${S}$.`
        );
      }
      if (fam === 1) {
        const u0 = this.randInt(-10, 20);
        const r = this.randNonZero(-5, 6);
        const n = this.randInt(8, 30);
        const un = u0 + n * r;
        const S = (n + 1) * (u0 + un) / 2;
        return this.makeMcq('1A6', 3, 'Somme de termes consécutifs d\'une suite arithmétique',
          "Somme = nombre de termes × (premier + dernier) / 2",
          `$(u_n)$ est arithmétique de premier terme $u_0 = ${u0}$ et de raison $${r}$. Calculer $S = u_0 + u_1 + \\dots + u_{${n}}$.`,
          `$S = ${S}$`,
          [`$S = ${this.dec(n * (u0 + un) / 2)}$`, `$S = ${(n + 1) * (u0 + un)}$`, `$S = ${(n + 1) * u0 + n * r}$`, `$S = ${this.dec((n + 2) * (u0 + un + r) / 2)}$`],
          "$S = (\\text{nombre de termes}) \\times \\frac{\\text{premier} + \\text{dernier}}{2}$.",
          `Il y a $${n + 1}$ termes ; calcule d'abord le dernier, $u_{${n}}$.`,
          `$u_{${n}} = ${u0} ${this.formatSign(n * r)} = ${un}$, donc $S = ${n + 1} \\times \\frac{${u0} ${this.formatSign(un)}}{2} = ${this.dec(S)}$.`
        );
      }
      const q = this.randChoice([2, 3]);
      const v0 = this.randChoice([1, 2, 3, 5]);
      const n = this.randInt(4, q === 2 ? 10 : 7);
      const S = v0 * (q ** (n + 1) - 1) / (q - 1);
      return this.makeMcq('1A6', 3, 'Somme de termes d\'une suite géométrique',
        "Appliquer $1 + q + \\dots + q^n = \\frac{1 - q^{n+1}}{1 - q}$",
        `$(v_n)$ est géométrique de premier terme $v_0 = ${v0}$ et de raison $${q}$. Calculer $S = v_0 + v_1 + \\dots + v_{${n}}$.`,
        `$S = ${S}$`,
        [`$S = ${v0 * (q ** n - 1) / (q - 1)}$`, `$S = ${v0 * q ** n}$`, `$S = ${v0 * (q ** (n + 1) - 1)}$`, `$S = ${v0 * (q ** (n + 2) - 1) / (q - 1)}$`],
        "$v_0 + \\dots + v_n = v_0 \\times \\frac{1 - q^{n+1}}{1 - q}$ : il y a $n + 1$ termes.",
        `Ici $q^{${n + 1}} = ${q ** (n + 1)}$.`,
        `$S = ${v0} \\times \\frac{1 - ${q}^{${n + 1}}}{1 - ${q}} = ${v0} \\times ${(q ** (n + 1) - 1) / (q - 1)} = ${S}$.`
      );
    }
    const fam = this.randInt(0, 3);
    if (fam === 0) {
      const C0 = this.randInt(5, 40) * 100;
      const t = this.randChoice([2, 3, 4, 5, 10, -5, -10, -20]);
      const n = this.randInt(3, 10);
      const q = 1 + t / 100;
      const val = C0 * q ** n;
      const exact = this.isDecimal(val, 2);
      const fmt = (x) => this.dec(x, 2);
      const sym = exact ? '=' : '\\approx';
      return this.makeMcq('1A6', 4, 'Évolutions en pourcentage et suite géométrique',
        "Modéliser une évolution de $t\\,\\%$ par une suite géométrique de raison $1 + \\frac{t}{100}$",
        `Une quantité vaut $${C0}$ au départ et ${t > 0 ? 'augmente' : 'diminue'} de $${Math.abs(t)}\\,\\%$ chaque année. Quelle est sa valeur au bout de $${n}$ ans (arrondie au centième) ?`,
        `$C_{${n}} ${sym} ${fmt(val)}$`,
        [`$C_{${n}} ${sym} ${fmt(C0 * (1 + n * t / 100))}$`, `$C_{${n}} ${sym} ${fmt(C0 * q ** (n - 1))}$`, `$C_{${n}} ${sym} ${fmt(C0 * (1 - t / 100) ** n)}$`, `$C_{${n}} ${sym} ${fmt(C0 * q ** (n + 1))}$`],
        `${t > 0 ? 'Augmenter' : 'Diminuer'} de $${Math.abs(t)}\\,\\%$ revient à multiplier par $${this.dec(q)}$.`,
        `$C_n = ${C0} \\times ${this.dec(q)}^n$.`,
        `$(C_n)$ est géométrique de raison $${this.dec(q)}$ : $C_{${n}} = ${C0} \\times ${this.dec(q)}^{${n}} ${sym} ${fmt(val)}$.`
      );
    }
    if (fam === 1) {
      const a = this.randChoice([2, 3, -1, -2, 4]);
      const b = this.randNonZero(-9, 9);
      const l = this.frac(b, 1 - a);
      return this.makeMcq('1A6', 4, 'Pour aller plus loin : suite arithmético-géométrique',
        "Trouver la constante $\\ell$ telle que $v_n = u_n - \\ell$ soit géométrique",
        `**Pour aller plus loin.** Soit $u_{n+1} = ${this.poly([[a, 'u_n'], [b, '']])}$. Pour quelle valeur de $\\ell$ la suite $v_n = u_n - \\ell$ est-elle géométrique de raison $${a}$ ?`,
        `$\\ell = ${l}$`,
        [`$\\ell = ${this.frac(-b, 1 - a)}$`, `$\\ell = ${this.frac(b, a)}$`, a === -1 ? `$\\ell = ${2 * b}$` : `$\\ell = ${this.frac(b, 1 + a)}$`, `$\\ell = ${b}$`],
        "$\\ell$ est le point fixe : $\\ell = a\\ell + b$.",
        `Résous l'équation du premier degré d'inconnue $\\ell$ obtenue en remplaçant $u_n$ et $u_{n+1}$ par $\\ell$.`,
        `$v_{n+1} = u_{n+1} - \\ell = ${this.poly([[a, 'u_n'], [b, '']])} - \\ell$. Pour avoir $v_{n+1} = ${this.coefStr(a, 'v_n')} = ${this.poly([[a, 'u_n'], [-a, '\\ell']])}$, il faut $\\ell = ${this.poly([[a, '\\ell'], [b, '']])}$, soit $${this.coefStr(1 - a, '\\ell')} = ${b}$ et $\\ell = ${l}$.`
      );
    }
    if (fam === 2) {
      const a = this.randChoice([2, 3, 5, 10, 20, 50]);
      const q = this.randChoice([2, 3]);
      const n = this.randInt(5, q === 2 ? 10 : 7);
      const un = (q ** n - 1) / (q - 1);
      const S = a * un;
      return this.makeMcq('1A6', 4, 'Somme géométrique en situation',
        "Reconnaître une suite géométrique dans un énoncé et sommer ses termes",
        `Une association plante $${a}$ arbres la première année puis, chaque année, $${q}$ fois plus d'arbres que l'année précédente. Combien d'arbres a-t-elle plantés au total en $${n}$ ans ?`,
        `$S = ${S}$`,
        [`$S = ${a * q ** (n - 1)}$`, `$S = ${a * (q ** (n + 1) - 1) / (q - 1)}$`, `$S = ${a * (q ** (n - 1) - 1) / (q - 1)}$`, `$S = ${a * (q ** n - 1)}$`, `$S = ${a * n * q}$`],
        "Les nombres d'arbres plantés chaque année forment une suite géométrique : applique la formule de la somme de termes consécutifs.",
        `La raison est $${q}$, le premier terme est $${a}$ et la somme comporte $${n}$ termes.`,
        `Le nombre d'arbres plantés la $k$-ième année est $u_k = ${a} \\times ${q}^{k - 1}$ : $(u_k)$ est géométrique de raison $${q}$ et de premier terme $u_1 = ${a}$. Il y a $${n}$ termes, donc $S = ${a} \\times \\frac{1 - ${q}^{${n}}}{1 - ${q}} = ${a} \\times ${un} = ${S}$.`
      );
    }
    let A0; let B0; let r; let t; let N; let q;
    do {
      A0 = this.randInt(10, 30) * 100;
      B0 = A0 - this.randInt(2, 8) * 100;
      r = this.randChoice([20, 30, 50, 80, 100]);
      t = this.randChoice([3, 4, 5, 6, 8, 10]);
      q = 1 + t / 100;
      N = 1;
      while (B0 * q ** N <= A0 + N * r && N < 60) N++;
    } while (N < 3 || N > 30 || Math.abs(B0 * q ** N - (A0 + N * r)) < 1e-6 || Math.abs(B0 * q ** (N - 1) - (A0 + (N - 1) * r)) < 1e-6);
    const qD = this.dec(q);
    const fmtB = (n) => {
      const v = B0 * q ** n;
      return `${this.isDecimal(v, 2) ? '=' : '\\approx'} ${this.dec(v, 2)}`;
    };
    return this.makeMcq('1A6', 4, 'Comparer deux évolutions : recherche d\'un seuil',
      "Modéliser par une suite arithmétique et une suite géométrique, puis comparer leurs termes",
      `Le site A compte $${A0}$ abonnés et en gagne $${r}$ chaque mois. Le site B compte $${B0}$ abonnés et leur nombre augmente de $${t}\\,\\%$ chaque mois. Quel est le plus petit entier $N$ tel que, au bout de $N$ mois, le site B ait plus d'abonnés que le site A ?`,
      `$N = ${N}$`,
      [`$N = ${N - 1}$`, `$N = ${N + 1}$`, `$N = ${N + 2}$`, `$N = ${N - 2}$`],
      "Exprime les deux nombres d'abonnés en fonction de $n$ : l'une des deux suites est arithmétique, l'autre géométrique.",
      `$A_n = ${A0} + ${r}n$ et $B_n = ${B0} \\times ${qD}^n$ ; compare-les au tableur ou à la calculatrice pour des valeurs de $n$ de plus en plus grandes.`,
      `$A_n = ${A0} + ${r}n$ et $B_n = ${B0} \\times ${qD}^n$. Au tableur : $A_{${N - 1}} = ${A0 + (N - 1) * r}$ et $B_{${N - 1}} ${fmtB(N - 1)}$, donc le site B n'a pas encore dépassé le site A ; $A_{${N}} = ${A0 + N * r}$ et $B_{${N}} ${fmtB(N)}$, donc il l'a dépassé. Donc $N = ${N}$.`
    );
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'1A6': { 2: ['_x1A6gen'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
'use strict';
const L = window.MathsLyceeGenerators;
if (!L) return;
const reg = (ch, tier, name) => {
    const t = (L._LYX[ch] = L._LYX[ch] || {});
    (t[tier] = t[tier] || []).push(name);
  };
const par = (v) => (v < 0 ? `(${v})` : String(v));
const dif = (a, b) => (b === 0 ? String(a) : `${a} - ${par(b)}`);
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
const ftex = (n, d = 1) => {
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(n, d); n /= g; d /= g;
    return d === 1 ? String(n) : `${n < 0 ? '-' : ''}\\frac{${Math.abs(n)}}{${d}}`;
  };
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_g1A6ari() {
      for (;;) {
        const step = this.randChoice([1, 1, 2, 5]);
        const j = this.randChoice([-2, -1, 1, 2]);
        const i = this.randInt(-4, 8);
        const ks = [0, 1, 2, 3, 4, 5, 6].map((n) => i + j * n);
        if (Math.min(...ks) < -6 || Math.max(...ks) > 12 || Math.max(0, ...ks) - Math.min(0, ...ks) > 16) continue;
        return { step, u0: i * step, r: j * step, vals: ks.map((k) => k * step) };
      }
    },
_g1A6geo() {
      const kind = this.randChoice(['2', '1/2', '-2', '-1/2']);
      const s = this.randChoice([1, 1, 2]);
      if (kind === '2') { const u0 = s * this.randChoice([1, 1, 1, -1]); return { step: s, u0, q: [2, 1], vals: [0, 1, 2, 3, 4].map((n) => u0 * 2 ** n) }; }
      if (kind === '1/2') { const u0 = 16 * s; return { step: s, u0, q: [1, 2], vals: [0, 1, 2, 3, 4].map((n) => u0 / 2 ** n) }; }
      if (kind === '-2') return { step: s, u0: s, q: [-2, 1], vals: [0, 1, 2, 3].map((n) => s * (-2) ** n) };
      return { step: s, u0: 8 * s, q: [-1, 2], vals: [0, 1, 2, 3].map((n) => 8 * s / (-2) ** n) };
    },
_g1A6lec() {
      const { step, u0, r, vals } = this._g1A6ari();
      return this.makeExact('1A6', 1, 'Suite arithmétique lue sur un nuage de points',
        'Lire le premier terme et la raison d\'une suite arithmétique',
        `La suite $(u_n)$ est arithmétique. On a représenté ci-dessous ses premiers termes (axe des ordonnées gradué de $${step}$ en $${step}$).\n${fig(this, vals, step)}Lire son premier terme $u_0$ et sa raison $r$.`,
        `(${u0};${r})`,
        'Pour une suite arithmétique, on passe d\'un terme au suivant en ajoutant toujours la même raison : $r = u_{n+1} - u_n$.',
        'Lis $u_0$ (point d\'abscisse $0$) et $u_1$ (point d\'abscisse $1$), puis calcule leur différence.',
        `Le point d'abscisse $0$ a pour ordonnée $${u0}$, donc $u_0 = ${u0}$. On lit $u_1 = ${vals[1]}$, donc $r = u_1 - u_0 = ${dif(vals[1], u0)}${u0 === 0 ? '' : ` = ${r}`}$ : les points sont alignés et on ${r > 0 ? 'monte' : 'descend'} de $${Math.abs(r)}$ à chaque rang.`,
        { instruction: 'Saisir les deux nombres sous la forme (u0 ; r), par exemple (5;-2).' });
    },
_g1A6nat() {
      const kind = this.randChoice(['a', 'a', 'g', 'g', 'n']);
      const A = (r) => `La suite est arithmétique de raison $${r}$.`;
      const G = (n, d) => `La suite est géométrique de raison $${ftex(n, d)}$.`;
      const NI = 'La suite n\'est ni arithmétique ni géométrique.';
      let vals; let step; let good; let pool; let sol;
      if (kind === 'a') {
        const S = this._g1A6ari();
        ({ vals, step } = S);
        good = A(S.r);
        pool = [A(-S.r), G(S.r, 1), S.u0 !== 0 && S.u0 !== S.r && S.u0 !== -S.r ? A(S.u0) : null, NI].filter(Boolean);
        sol = `Les points sont alignés : on passe d'un terme au suivant en ajoutant toujours $${S.r}$ ($u_1 - u_0 = ${dif(vals[1], vals[0])}${vals[0] === 0 ? '' : ` = ${S.r}`}$, $u_2 - u_1 = ${dif(vals[2], vals[1])}${vals[1] === 0 ? '' : ` = ${S.r}`}$, …). La suite est donc arithmétique de raison $${S.r}$.`;
      } else if (kind === 'g') {
        const S = this._g1A6geo();
        ({ vals, step } = S);
        const [n, d] = S.q;
        good = G(n, d);
        pool = [A(vals[1] - vals[0]), G(d, n), A(ftex(n, d)), NI].filter((o) => o !== good);
        sol = `Chaque terme s'obtient en multipliant le précédent par $${ftex(n, d)}$ : $\\frac{u_1}{u_0} = \\frac{${vals[1]}}{${par(vals[0])}} = ${ftex(n, d)}$, $\\frac{u_2}{u_1} = \\frac{${vals[2]}}{${par(vals[1])}} = ${ftex(n, d)}$, … Les écarts entre termes consécutifs ne sont pas constants : la suite est géométrique de raison $${ftex(n, d)}$, pas arithmétique.`;
      } else {
        step = this.randChoice([1, 2]);
        const c = this.randInt(-2, 2);
        const t = this.randInt(0, 2);
        vals = [0, 1, 2, 3, 4].map((n) => step * ((n - t) * (n - t) + c));
        good = NI;
        const d1 = vals[1] - vals[0];
        const d2 = vals[2] - vals[1];
        pool = [A(d1), A(d2), vals[0] !== 0 && vals[1] !== 0 ? G(vals[1], vals[0]) : A(vals[3] - vals[2])];
        sol = `On a $u_1 - u_0 = ${d1}$ et $u_2 - u_1 = ${d2}$ : les écarts ne sont pas constants, la suite n'est pas arithmétique (les points ne sont pas alignés). `
          + `${vals.includes(0) ? 'Un des termes est nul alors que les suivants ne le sont pas tous' : `$\\frac{u_1}{u_0} = ${ftex(vals[1], vals[0])}$ et $\\frac{u_2}{u_1} = ${ftex(vals[2], vals[1])}$ ne sont pas égaux`} : elle n'est pas géométrique non plus.`;
      }
      return this._xa('keep', '1A6', 2, 'Nature d\'une suite lue sur un nuage de points',
        'Reconnaître graphiquement une suite arithmétique ou géométrique',
        `On a représenté ci-dessous les premiers termes d'une suite $(u_n)$ (axe des ordonnées gradué de $${step}$ en $${step}$).\n${fig(this, vals, step)}Quelle affirmation est exacte ?`,
        good, pool.filter((o, i, t) => o !== good && t.indexOf(o) === i),
        'Suite arithmétique : on ajoute toujours le même nombre (points alignés). Suite géométrique : on multiplie toujours par le même nombre.',
        'Calcule les différences $u_1 - u_0$, $u_2 - u_1$, … puis, si elles ne sont pas constantes, les quotients $\\frac{u_1}{u_0}$, $\\frac{u_2}{u_1}$, …',
        sol);
    },
_g1A6ter() {
      if (Math.random() < 0.5) {
        const { step, u0, r, vals } = this._g1A6ari();
        const N = this.randInt(10, 30);
        return this.makeExact('1A6', 3, 'Terme de rang élevé à partir d\'un nuage de points',
          'Utiliser l\'expression du terme général d\'une suite lue sur un graphique',
          `La suite $(u_n)$ est arithmétique. On a représenté ci-dessous ses premiers termes (axe des ordonnées gradué de $${step}$ en $${step}$).\n${fig(this, vals, step)}Calculer $u_{${N}}$.`,
          String(u0 + N * r),
          'Pour une suite arithmétique de premier terme $u_0$ et de raison $r$ : $u_n = u_0 + nr$.',
          'Lis $u_0$ et $u_1$ sur le graphique pour obtenir la raison.',
          `On lit $u_0 = ${u0}$ et $u_1 = ${vals[1]}$, donc $r = ${r}$. Alors $u_{${N}} = u_0 + ${N}r = ${u0} ${r < 0 ? '-' : '+'} ${N} \\times ${Math.abs(r)} = ${u0 + N * r}$.`,
          { instruction: 'Saisir un nombre entier.' });
      }
      const { step, u0, q: [n, d], vals } = this._g1A6geo();
      const N = this.randInt(5, 8);
      const num = u0 * n ** N;
      const den = d ** N;
      const g = gcd(num, den);
      const ans = den / g === 1 ? String(num / g) : `${num / g}/${den / g}`;
      return this.makeExact('1A6', 3, 'Terme de rang élevé à partir d\'un nuage de points',
        'Utiliser l\'expression du terme général d\'une suite lue sur un graphique',
        `La suite $(u_n)$ est géométrique. On a représenté ci-dessous ses premiers termes (axe des ordonnées gradué de $${step}$ en $${step}$).\n${fig(this, vals, step)}Calculer $u_{${N}}$.`,
        ans,
        'Pour une suite géométrique de premier terme $u_0$ et de raison $q$ : $u_n = u_0 \\times q^n$.',
        'Lis $u_0$ et $u_1$ sur le graphique ; la raison est le quotient $\\frac{u_1}{u_0}$.',
        `On lit $u_0 = ${u0}$ et $u_1 = ${vals[1]}$, donc $q = \\frac{${vals[1]}}{${par(vals[0])}} = ${ftex(n, d)}$. Alors $u_{${N}} = ${u0} \\times ${n > 0 && d === 1 ? n : `\\left(${ftex(n, d)}\\right)`}^{${N}} = ${ftex(num, den)}$.`,
        { instruction: 'Saisir la valeur exacte (nombre entier ou fraction irréductible, par exemple 3/8).' });
    }
});
function fig(self, vals, step) { return self._g1Nuage(vals, step); }
reg('1A6', 1, '_g1A6lec');
reg('1A6', 2, '_g1A6nat');
reg('1A6', 3, '_g1A6ter');
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const txt = (x) => G.formatDecimal(x, { text: true });
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1A6() {
      const u0 = rnd(1, 9), r = rnd(2, 5), n = pick([10, 20, 30, 12, 14]), un = u0 + n * r;
      return {
        type: 'relations', sujet: 'nombre de termes d\'une somme', intro: `$(u_n)$ est arithmétique, de premier terme $u_0 = ${u0}$ et de raison $${r}$. ${nom()} calcule $S = u_0 + u_1 + \\dots + u_{${n}}$.`, fausse: 2, v: { S: (n + 1) * (u0 + un) / 2, [`u_{${n}}`]: un },
        lignes: [`$u_{${n}} = ${u0} + ${n} \\times ${r} = ${un}$`, { t: `La somme contient $${n}$ termes.`, c: `${n} = ${n + 1}` }, `$S = ${n} \\times ${fr(`${u0} + ${un}`, 2)} = ${dec(n * (u0 + un) / 2)}$`],
        pourquoi: `De $u_0$ à $u_{${n}}$, il y a $${n} + 1 = ${n + 1}$ termes, car on compte aussi $u_0$.`,
        correction: `$S = ${n + 1} \\times ${fr(`${u0} + ${un}`, 2)} = ${dec((n + 1) * (u0 + un) / 2)}$.`,
        demande: 'Combien vaut $S$ ?', reponse: txt((n + 1) * (u0 + un) / 2), cible: 'S',
        indice: 'Combien de termes y a-t-il de $u_0$ à $u_2$ ?', indice2: 'De $u_p$ à $u_n$, il y a $n - p + 1$ termes.'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const ordre = (o) => {
    const n = o.etapes.length, place = [...Array(n).keys()];
    do { for (let i = n - 1; i > 0; i--) { const j = rnd(0, i); [place[i], place[j]] = [place[j], place[i]]; } } while (place.every((x, i) => x === i));
    const L = 'ABCDEF', rep = o.etapes.map((e, i) => L[place.indexOf(i)]);
    const bloc = (e) => (o.code ? `\`${e.replace(/^ +/, (s) => '····'.repeat(s.length / 4))}\`` : e);
    return {
      type: 'exact', title: o.code ? 'Remettre un programme dans l\'ordre' : `Remettre ${o.redaction ? 'une rédaction' : 'une démonstration'} dans l'ordre`,
      skill: o.code ? 'Reconstituer un algorithme' : 'Organiser un raisonnement',
      statement: `${o.sujet}\n\n${place.map((e, i) => `**${L[i]}.** ${bloc(o.etapes[e])}`).join('\n\n')}\n\n${o.code ? 'Les points au début d\'une ligne marquent son décalage vers la droite. ' : ''}**Dans quel ordre faut-il placer ces ${n} ${o.code ? 'lignes' : 'étapes'} ?**\n\n*Écrire les ${n} lettres à la suite, par exemple ${L.slice(0, n).split('').reverse().join('')}.*`,
      answer: rep.join(''), acceptedAnswers: [' ', ', ', ',', '-', ' - ', ';', ' ; '].map((s) => rep.join(s)), placeholder: `${n} lettres`,
      hint1: o.indice || 'Cherche d\'abord l\'étape qui ne s\'appuie sur aucune autre : c\'est le point de départ.',
      hint2: `L'étape **${rep[0]}** vient en premier et l'étape **${rep[n - 1]}** en dernier.`,
      solution: `L'ordre est **${rep.join('')}**.\n\n${o.etapes.map((e, i) => `**${rep[i]}.** ${bloc(e)}`).join('\n\n')}\n\n**À retenir.** ${o.retenir}`
    };
  };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
methode_1A6(tier) {
      if (tier < 2 || tier > 3) return null;
      return ordre({
        sujet: 'Soit $n \\geqslant 1$ et $S = 1 + 2 + \\dots + n$. On veut démontrer que $S = \\dfrac{n(n + 1)}{2}$. Les étapes sont mélangées.',
        etapes: ['On écrit la somme une seconde fois, dans l\'autre sens : $S = n + (n - 1) + \\dots + 1$.', 'On ajoute terme à terme les deux écritures de $S$ : chaque colonne donne la même somme, $n + 1$.', 'Il y a $n$ colonnes égales à $n + 1$, donc $2S = n(n + 1)$.', 'On divise les deux membres de cette égalité par $2$, ce qui donne la formule annoncée.'],
        retenir: 'La même idée donne la somme de termes consécutifs d\'une suite arithmétique : nombre de termes $\\times$ moyenne du premier et du dernier.'
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["1A6"] = "52ebe8";
