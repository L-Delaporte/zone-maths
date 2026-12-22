// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js, js/complementsSante.js : ne pas modifier.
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
'sante-07'(t, id) {
      const q = pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8]);
      const L = pick([100, 200, 400, 500, 1000]);
      const Dd = rd(L * (1 - q));
      const fam07 = t <= 2 ? pick(['doses', 'geo', 'arith']) : 'suite';
      if (fam07 === 'geo') {
        const [qg, N0] = pick([[2, pick([500, 1000, 2000, 3000, 5000])], [3, pick([200, 400, 500, 1000])], [1.5, pick([1600, 3200, 4800, 6400])]]);
        const ng = t === 1 ? pick([2, 3, 4]) : pick([4, 5, 6].filter((m) => qg !== 3 || m <= 5));
        const un = rd(N0 * qg ** ng);
        const hTxt = qg === 2 ? 'double' : qg === 3 ? 'triple' : `est multiplié par $1{,}5$`;
        return Q(id, t, 'Croissance bactérienne', 'Calculer un terme d\'une suite géométrique en contexte',
          `Dans une culture, le nombre de bactéries ${hTxt} toutes les heures. On note $u_n$ le nombre de bactéries au bout de $n$ heures, avec $u_0 = ${NB(N0)}$. Calculer $u_{${ng}}$.`,
          `$${NB(un)}$`, distinct(un, [rd(N0 * qg ** (ng - 1)), rd(N0 * qg ** (ng + 1)), rd(N0 * qg * ng), rd(N0 + qg * ng)]).slice(0, 3).map((v) => `$${NB(v)}$`),
          `La suite $(u_n)$ est géométrique de raison $${D(qg)}$ : $u_n = u_0 \\times ${D(qg)}^{n}$.`,
          `$u_{${ng}} = ${NB(N0)} \\times ${D(qg)}^{${ng}}$ ; calculer d'abord $${D(qg)}^{${ng}}$.`,
          `$u_{${ng}} = ${NB(N0)} \\times ${D(qg)}^{${ng}} = ${NB(N0)} \\times ${D(rd(qg ** ng), 6)} = ${NB(un)}$ bactéries.`, String(un), 'Saisir le nombre seul.');
      }
      if (fam07 === 'arith') {
        const d0 = pick([5, 10, 20, 25, 50]), r = pick([2, 2.5, 5, 10]), na = t === 1 ? R(2, 6) : R(6, 12);
        const un = rd(d0 + na * r);
        return Q(id, t, 'Dose progressive', 'Calculer un terme d\'une suite arithmétique en contexte',
          `Un traitement débute à $${d0}\\ \\mathrm{mg}$ par jour, puis la dose quotidienne est augmentée de $${D(r)}\\ \\mathrm{mg}$ chaque semaine. On note $u_n$ la dose quotidienne (en mg) au bout de $n$ semaines, avec $u_0 = ${d0}$. Calculer $u_{${na}}$.`,
          `$${D(un)}$`, distinct(un, [rd(d0 + (na - 1) * r), rd(d0 + (na + 1) * r), rd(na * r), rd(d0 + r)]).slice(0, 3).map((v) => `$${D(v)}$`),
          `La suite $(u_n)$ est arithmétique de raison $${D(r)}$ : $u_n = u_0 + n\\,r$.`,
          `$u_{${na}} = ${d0} + ${na} \\times ${D(r)}$.`,
          `$u_{${na}} = ${d0} + ${na} \\times ${D(r)} = ${d0} + ${D(rd(na * r))} = ${D(un)}\\ \\mathrm{mg}$.`, inp(un), 'Saisir le nombre seul, en mg.');
      }
      if (t <= 2) {
        const u1 = rd(q * Dd + Dd), u2 = rd(q * u1 + Dd);
        const ask2 = t === 2;
        const ans = ask2 ? u2 : u1;
        return Q(id, t, 'Doses répétées', 'Calculer les premiers termes d\'une suite arithmético-géométrique',
          `Un patient reçoit $${D(Dd)}\\ \\mathrm{mg}$ d'un médicament toutes les $12$ heures. Entre deux prises, l'organisme élimine $${D(100 * (1 - q))}\\,\\%$ du médicament présent. On note $u_n$ la quantité (en mg) juste après la $(n+1)$-ième prise, avec $u_0 = ${D(Dd)}$. Calculer $u_{${ask2 ? 2 : 1}}$.`,
          `$${D(ans)}$`, [`$${D(ask2 ? 3 * Dd : 2 * Dd)}$`, `$${D(ask2 ? u1 * q : Dd * q)}$`, `$${D(ans + Dd * q)}$`],
          `Il reste $${D(100 * q)}\\,\\%$ du médicament avant chaque nouvelle prise : $u_{n+1} = ${D(q)}\\,u_n + ${D(Dd)}$.`,
          `$u_1 = ${D(q)} \\times ${D(Dd)} + ${D(Dd)}$.`,
          `$u_1 = ${D(q)} \\times ${D(Dd)} + ${D(Dd)} = ${D(u1)}$${ask2 ? `, puis $u_2 = ${D(q)} \\times ${D(u1)} + ${D(Dd)} = ${D(u2)}$` : ''}.`, inp(ans), 'Saisir le nombre seul, en mg.');
      }
      const fam7 = pick(['lim', 'lim', 'epid', 'compar']);
      if (fam7 !== 'lim') return suitesSante(fam7, t, id);
      return Q(id, t, 'Quantité limite', 'Déterminer la limite d\'une suite arithmético-géométrique',
        `Un patient reçoit $${D(Dd)}\\ \\mathrm{mg}$ d'un médicament à intervalles réguliers. Entre deux prises, il reste $${D(100 * q)}\\,\\%$ de la quantité présente, si bien que la quantité juste après chaque prise vérifie $u_{n+1} = ${D(q)}\\,u_n + ${D(Dd)}$. Vers quelle valeur, en mg, la suite $(u_n)$ converge-t-elle ?`,
        `$${D(L)}$`, [`$${D(Dd / q)}$`, `$${D(Dd * (1 + q))}$`, `$${D(Dd)}$`],
        'La limite $\\ell$ vérifie $\\ell = q\\,\\ell + D$ (point fixe).',
        `Résoudre $\\ell = ${D(q)}\\,\\ell + ${D(Dd)}$, soit $${D(1 - q)}\\,\\ell = ${D(Dd)}$.`,
        `Comme $0 < ${D(q)} < 1$, la suite converge vers le point fixe $\\ell = \\dfrac{${D(Dd)}}{1 - ${D(q)}} = ${D(L)}\\ \\mathrm{mg}$.`, inp(L), 'Saisir le nombre seul, en mg.');
    }
};
const NB = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
const distinct = (ans, list) => list.filter((v, i) => Number.isFinite(v) && Math.abs(v - ans) > 1e-9 && list.findIndex((w) => Math.abs(w - v) < 1e-9) === i);
function suitesSante(fam, t, id) {
    if (fam === 'epid') {
      const a = pick([3, 5, 8, 10, 12]), q = pick([2, 3]), n = q === 2 ? R(5, 9) : R(4, 7);
      const S = a * (q ** n - 1) / (q - 1);
      return Q(id, t, 'Cas cumulés d\'une épidémie', 'Calculer une somme de termes d\'une suite géométrique',
        `Au début d'une épidémie, on recense $${a}$ nouveaux cas la première semaine, puis le nombre de nouveaux cas est multiplié par $${q}$ chaque semaine. Combien de cas au total aura-t-on recensés au cours des $${n}$ premières semaines ?`,
        `$${NB(S)}$`, distinct(S, [a * q ** n, a * q ** (n - 1), a * (q ** (n + 1) - 1) / (q - 1)]).map((v) => `$${NB(v)}$`),
        `Les nombres de nouveaux cas forment une suite géométrique de premier terme $${a}$ et de raison $${q}$.`,
        `Somme de $${n}$ termes : $\\text{premier terme} \\times \\dfrac{1 - q^{${n}}}{1 - q}$.`,
        `$${a} \\times \\dfrac{${q}^{${n}} - 1}{${q} - 1} = ${a} \\times \\dfrac{${q ** n} - 1}{${q - 1}} = ${NB(S)}$ cas.`, String(S));
    }
    let A0, r, B0, p, n, u, v, guard = 0;
    do {
      A0 = pick([5000, 8000, 10000, 12000]); r = pick([200, 300, 400, 500]); B0 = pick([2000, 3000, 4000]); p = pick([5, 8, 10, 12]);
      n = 0;
      while (n < 80 && B0 * (1 + p / 100) ** n <= A0 + r * n) n++;
      u = (k) => A0 + r * k; v = (k) => B0 * (1 + p / 100) ** k;
    } while ((n < 3 || n > 40 || v(n) - u(n) < 1 || u(n - 1) - v(n - 1) < 1) && guard++ < 50);
    return Q(id, t, 'Comparer deux registres', 'Comparer une évolution arithmétique et une évolution géométrique',
      `Un registre de donneurs de moelle osseuse compte $${NB(A0)}$ inscrits et gagne $${r}$ inscrits par an. Un second registre compte $${NB(B0)}$ inscrits, et son nombre d'inscrits augmente de $${p}\\,\\%$ par an. Au bout de combien d'années entières le second registre comptera-t-il pour la première fois plus d'inscrits que le premier ?`,
      `$${n}$`, distinct(n, [n - 1, n + 1, Math.ceil((A0 - B0) / (B0 * p / 100 - r)) > 0 ? Math.ceil((A0 - B0) / (B0 * p / 100 - r)) : n + 2]).map((x) => `$${x}$`),
      `Écrire $u_n = ${NB(A0)} + ${r}n$ (suite arithmétique) et $v_n = ${NB(B0)} \\times ${D(1 + p / 100)}^n$ (suite géométrique).`,
      'Calculer les termes à la calculatrice (tableau de valeurs) et chercher le premier rang où $v_n > u_n$.',
      `$u_{${n - 1}} = ${NB(u(n - 1))}$ et $v_{${n - 1}} \\approx ${NB(Math.round(v(n - 1)))}$, donc $v_{${n - 1}} < u_{${n - 1}}$ ; $u_{${n}} = ${NB(u(n))}$ et $v_{${n}} \\approx ${NB(Math.round(v(n)))}$, donc $v_{${n}} > u_{${n}}$. Réponse : au bout de $${n}$ ans.`, String(n));
  }
const THEMES = {};
const LYC_EXCLUDE = {
'sante-07': /abonnés|arbres|Somme géométrique en situation|Comparer deux évolutions/
};
const LYC_ONLY = {};
function lyceeDraw(chapterId, t, lycee) {
    const L = window.MathsLyceeGenerators, theme = L && THEMES[chapterId];
    const saved = {};
    if (theme) Object.keys(theme).forEach((k) => { saved[k] = L[k]; L[k] = theme[k]; });
    try {
      for (let essai = 0; essai < 30; essai++) {
        const src = pick(lycee);
        const srcTier = t >= 3 && Math.random() < 0.5 ? Math.min(4, t + 1) : t;
        let q = null;
        try {
          q = window.MathsAdvancedGenerators.generate(src, srcTier);
        } catch (e) {
          q = null;
        }
        if (!q || !q.statement) continue;
        const txt = `${q.title || ''} ${q.statement}`;
        const ex = LYC_EXCLUDE[chapterId], only = (LYC_ONLY[chapterId] || {})[src];
        if ((ex && ex.test(txt)) || (only && !only.test(txt))) continue;
        return q;
      }
      return null;
    } finally {
      if (theme) Object.keys(saved).forEach((k) => { L[k] = saved[k]; });
    }
  }
const SOURCES = {
'sante-07': ['1A6']
};
const STATIC_SHARE = { 1: 0.15, 2: 0.2, 3: 0.4, 4: 0.55 };
const api = {
    SANTE_SOURCES: Object.assign({}, window.MathsGenerators.SANTE_SOURCES, SOURCES),
    SANTE_DEDICATED: Object.assign({}, window.MathsGenerators.SANTE_DEDICATED, DEDICATED),
    _santeGenerate(chapterId, tier) {
      const t = Math.min(4, Math.max(1, parseInt(tier, 10) || 1));
      if (Math.random() < (STATIC_SHARE[t] || 0)) return null;
      const lycee = (SOURCES[chapterId] || []).filter(() => window.MathsAdvancedGenerators);
      const ded = DEDICATED[chapterId];
      let useDed = ded && (!lycee.length || Math.random() < 0.67);
      let q = null;
      try {
        if (useDed) q = ded(t, chapterId);
        else if (lycee.length) {
          q = lyceeDraw(chapterId, t, lycee);
          if (!q && ded) { useDed = true; q = ded(t, chapterId); }
        }
      } catch (e) {
        q = null;
      }
      if (!q || !q.statement) return null;
      q.chapterId = chapterId;
      q.tier = t;
      q.id = `${chapterId}-${useDed ? 'ded' : 'lyc'}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
      return q;
    }
  };
Object.keys(SOURCES).forEach((id) => {
    api['generate' + id] = function (tier) {
      return api._santeGenerate(id, tier);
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
const melange = (list) => G.shuffle(list);
const arr = (x, d = 0) => G.roundNum(Math.sign(x) * Math.round(Math.abs(x) * 10 ** d + 1e-7) / 10 ** d, 8);
const nb = (v) => { const x = G.roundNum(v, 8), [e, f] = String(Math.abs(x)).split('.'); return (x < 0 ? '-' : '') + e.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,') + (f ? `{,}${f}` : ''); };
const txt = (x) => String(G.roundNum(x, 8)).replace('.', ',');
const ARR = ['à l\'unité', 'au dixième', 'au centième', 'au millième'];
const s = (n) => (n >= 2 ? 's' : '');
const ex = (title, skill, statement, answer, hint1, hint2, solution, plus) => Object.assign({ type: 'exact', title, skill, statement, answer: typeof answer === 'number' ? txt(answer) : answer, placeholder: 'Un nombre', hint1, hint2, solution }, plus);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])(tier) : null);
const P = (t, v, p) => ({ t, v, p });
const Ct = (dire, juste, faux, p) => { const f = faux.filter((x) => x !== juste), v = !f.length || Math.random() < 0.5; return { t: dire(v ? juste : pick(f)), v, p }; };
const C = (dire, juste, faux, p) => Ct(dire, nb(juste), faux.filter(Number.isFinite).map(nb), p);
const juger = (titre, competence, sujet, faire, indice, indice2, n = 5) => {
    let l, i = 0;
    do l = melange(faire()).slice(0, n); while (++i < 60 && (!l.some((x) => x.v) || l.every((x) => x.v)));
    return G._multiQuestion({ titre, competence, sujet, propositions: l, indice, indice2 });
  };
const travail = (o) => {
    const calc = (err) => o.etapes.reduce((v, e, i) => v.concat(i === err ? e.faux(v) : e.juste(v)), []), fin = (err) => calc(err).pop();
    const ks = o.etapes.map((e, i) => (e.faux ? i : -1)).filter((i) => i >= 0), utiles = ks.filter((i) => txt(fin(i)) !== txt(fin(-1)));
    if (!utiles.length) o.corriger = false;
    const k = pick(o.corriger ? utiles : ks);
    const dits = calc(k), bons = calc(-1), der = bons[bons.length - 1];
    return Object.assign({
      type: 'exact', title: `${o.corriger ? 'Corriger' : 'Trouver'} l'erreur : ${o.sujet}`, skill: 'Repérer et corriger une erreur',
      statement: `${o.intro}\n\n${o.etapes.map((e, i) => `**Ligne ${i + 1}** : ${e.dire(dits, i === k)}`).join('\n\n')}\n\n${o.corriger ? `Une des lignes est fausse. ${o.corriger}` : 'Une des lignes est fausse, et les suivantes utilisent son résultat. Quelle est la **première ligne fausse** ?\n\n*Écrire seulement son numéro.*'}`,
      hint1: o.indice, hint2: o.indice2,
      solution: `La première ligne fausse est la **ligne ${k + 1}**. ${o.etapes[k].pourquoi}\n\n**Calcul corrigé.**\n\n${o.etapes.map((e, i) => `• ${e.dire(bons, false)}`).join('\n\n')}${o.controle ? `\n\n**Contrôle.** ${o.controle}` : ''}`
    }, o.corriger ? { answer: txt(der), placeholder: 'Le résultat juste' } : { answer: String(k + 1), acceptedAnswers: [`ligne ${k + 1}`], placeholder: 'Numéro de la ligne' });
  };
const R1 = (v) => Math.round(v * 10) / 10;
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLEU = 'var(--fig-bleu, #2563eb)', ROUGE = 'var(--fig-rouge, #dc2626)';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, t, o = {}) => `<text x="${R1(x)}" y="${R1(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 13}" fill="${o.c || INK}">${t}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R1(x1)}" y1="${R1(y1)}" x2="${R1(x2)}" y2="${R1(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 1.5}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const dot = (x, y, c = BLEU) => `<circle cx="${R1(x)}" cy="${R1(y)}" r="4" fill="${c}"/>`;
const dec = (v) => String(G.roundNum(v, 6)).replace('.', ',');
const repere = (xm, px, ym, py, nomX, nomY) => {
    const w = 440, h = 270, X = (x) => 50 + x / xm * 370, Y = (y) => 225 - y / ym * 195;
    let b = '';
    for (let i = 0; i <= Math.round(xm / px); i++) b += L(X(i * px), Y(0), X(i * px), Y(ym), { c: SOFT, w: 0.5 }) + T(X(i * px), Y(0) + 17, dec(i * px), { c: SOFT });
    for (let i = 0; i <= Math.round(ym / py); i++) b += L(X(0), Y(i * py), X(xm), Y(i * py), { c: SOFT, w: 0.5 }) + T(X(0) - 6, Y(i * py) + 4.5, dec(i * py), { a: 'end', c: SOFT });
    b += L(X(0), Y(0), X(xm), Y(0)) + L(X(0), Y(0), X(0), Y(ym)) + T(X(xm), Y(0) + 36, nomX, { a: 'end' }) + T(X(0) - 40, 16, nomY, { a: 'start' });
    return { X, Y, b, w, h };
  };
const clair = (x, d) => Math.abs(Math.abs(x) * 10 ** d % 1 - 0.5) > 0.03;
const calc = (d) => `\n\n*Calculatrice utile. Arrondir ${ARR[d]}.*`;
const ecrireSuite = () => {
    const p = pick([10, 15, 20, 25, 30, 40, 60]), b = pick([5, 10, 20, 50, 75, 100, 200]), [avant, u, apres] = pick([['Chaque jour, l\'organisme élimine $P$ % du médicament A présent, puis le patient en prend une dose de $B$ mg.', 'la quantité de médicament, en mg, juste après la prise du jour $n$', ''], ['Chaque semaine, $P$ % des patients d\'un programme le quittent et $B$ nouveaux patients le rejoignent.', 'le nombre de patients la semaine $n$', ''], ['Chaque nuit, une culture perd $P$ % de ses cellules, puis on en ajoute $B$ milliers.', 'le nombre de cellules, en milliers, le matin du jour $n$', '']]);
    return ex('Écrire une relation de récurrence', 'Traduire une situation par une suite', `${avant.replace('$P$', `$${p}$`).replace('$B$', `$${b}$`)}\n\nOn note $u_n$ ${u}. On a $u_{n+1} = a\\,u_n + b$.${apres}\n\n**Donne le couple $(a ; b)$.**`, `(${txt(1 - p / 100)} ; ${b})`,
      `Après une perte de $${p}$ %, quelle part reste-t-il ?`, 'Perdre $p$ %, c\'est multiplier par $1 - \\dfrac{p}{100}$. L\'apport constant s\'ajoute ensuite.',
      `Il reste $${100 - p}$ % : on multiplie par $${nb(1 - p / 100)}$. Puis on ajoute $${b}$.\n\n$u_{n+1} = ${nb(1 - p / 100)}\\,u_n + ${b}$, donc $(a ; b) = (${nb(1 - p / 100)} ; ${b})$.\n\nPrendre $a = ${nb(p / 100)}$ reviendrait à garder la part éliminée.`, { placeholder: '(a ; b)' });
  };
const paliers = () => {
    const d = pick([2, 3, 4, 5, 7]), A = pick([40, 50, 60, 80]), c = pick([2.5, 5]), n = rnd(3, 7);
    const j = d * n + rnd(1, d);
    return ex('Dose à un jour donné d\'un protocole', 'Compter les paliers d\'un protocole', `Pour arrêter progressivement un traitement, un patient prend $${A}$ mg par jour pendant $${d}$ jours, puis la dose est réduite de $${nb(c)}$ mg tous les $${d}$ jours.\n\n**Quelle dose prend-il le $${j}$e jour, en mg ?**`, A - c * n,
      `Les jours $1$ à $${d}$ forment le premier palier. Dans quel palier se trouve le jour $${j}$ ?`, `La dose du $n$-ième palier est $${A} - ${nb(c)}(n - 1)$ : au premier palier, on n'a encore rien retiré.`,
      `Le palier $${n}$ se termine le jour $${d * n}$ et le palier $${n + 1}$ le jour $${d * (n + 1)}$ : le jour $${j}$ est dans le palier $${n + 1}$.\n\nIl y a eu $${n}$ réductions : $${A} - ${n} \\times ${nb(c)} = ${nb(A - c * n)}$ mg.`);
  };
const compterTermes = (tier) => {
    if (tier === 1) {
      const a = rnd(3, 15), n = rnd(6, Math.min(25, 32 - a)), [q, f] = pick([['Un patient prend un comprimé par jour', 'Combien de comprimés prend-il ?'], ['On relève la température d\'un patient une fois par jour', 'Combien de relevés fait-on ?'], ['Une infirmière passe une fois par jour', 'Combien de passages fait-elle ?']]);
      return ex('Compter des jours sans se tromper', 'Compter les termes d\'une liste', `${q}, du $${a}$ au $${a + n - 1}$ mars **inclus**.\n\n**${f}**`, n, 'Teste ta méthode sur un petit cas : du $3$ au $5$ inclus, il y a $3$ jours.', 'De $a$ à $b$ inclus, il y a $b - a + 1$ entiers.', `$${a + n - 1} - ${a} + 1 = ${n}$.\n\nLa simple différence $${a + n - 1} - ${a} = ${n - 1}$ oublie le premier jour.`, { placeholder: 'Un entier' });
    }
    const h = pick([4, 6, 8, 12]), j = rnd(3, 10), h0 = pick([6, 8]);
    return ex('Compter les prises d\'un traitement', 'Compter les termes d\'une suite arithmétique', `Un patient prend une gélule toutes les $${h}$ heures. La première prise a lieu lundi à $${h0}$ h. La dernière a lieu exactement $${j * 24}$ heures plus tard.\n\n**Combien de gélules a-t-il prises en tout ?**`, j * 24 / h + 1,
      `Les heures des prises, comptées depuis la première, sont $0$, $${h}$, $${2 * h}$, …, $${j * 24}$.`, 'Le nombre de termes est le nombre d\'intervalles plus un.',
      `Il y a $\\dfrac{${j * 24}}{${h}} = ${j * 24 / h}$ intervalles entre les prises.\n\nIl y a donc $${j * 24 / h} + 1 = ${j * 24 / h + 1}$ prises : la première ne suit aucun intervalle.`, { placeholder: 'Un entier' });
  };
const doseTotale = () => {
    let A, c, n; do { A = pick([30, 40, 50, 60, 80, 100]); c = pick([2.5, 5, 10]); n = rnd(5, 12); } while (A - c * (n - 1) <= 0);
    const fin = A - c * (n - 1), S = n * (A + fin) / 2;
    return ex('Dose totale d\'un protocole décroissant', 'Calculer une somme de termes', `Un patient prend $${A}$ mg de médicament A la première semaine, puis sa dose hebdomadaire diminue de $${nb(c)}$ mg chaque semaine. Le traitement dure $${n}$ semaines.\n\n**Quelle quantité totale prend-il, en mg ?**`, S,
      'Combien prend-il la dernière semaine ?', 'Somme d\'une suite arithmétique : nombre de termes $\\times \\dfrac{\\text{premier} + \\text{dernier}}{2}$.',
      `Dernière semaine : $${A} - ${n - 1} \\times ${nb(c)} = ${nb(fin)}$ mg (il y a $${n - 1}$ diminutions, pas $${n}$).\n\nTotal : $${n} \\times \\dfrac{${A} + ${nb(fin)}}{2} = ${nb(S)}$ mg.`);
  };
const lirePlateau = () => {
    const a = pick([0.5, 0.6, 0.7, 0.4]), l = pick([10, 20, 40, 50, 100]) * 10, g = repere(10, 1, l * 1.2, l / 10, 'n', 'quantité (mg)'); let b = g.b + L(g.X(0), g.Y(l), g.X(10), g.Y(l), { c: ROUGE, d: '6 4' }); const v = [];
    for (let n = 0; n <= 10; n++) { const u = l * (1 - a ** n); v.push(u); b += dot(g.X(n), g.Y(u)); }
    return ex('Plateau lu sur un graphique', 'Relier plateau, dose et part éliminée', `Entre deux prises, l'organisme élimine $${nb((1 - a) * 100)}$ % du médicament A présent. À chaque prise, le patient reçoit toujours la même dose. Les points donnent la quantité présente juste après la $n$-ième prise ($0$ avant la première) ; ils se rapprochent de la droite en pointillés.${svg(g.w, g.h, `Nuage de points d'une suite croissante partant de 0, qui se rapproche de la droite horizontale d'ordonnée ${l}. ${[1, 2, 3].map((n) => `Terme ${n} : environ ${arr(v[n])}`).join(' ; ')}. Quantités en mg.`, b)}**Quelle est la dose de chaque prise, en mg ?**`, l * (1 - a),
      'Lis d\'abord la valeur du plateau.', 'Au plateau, ce qui est apporté compense exactement ce qui est éliminé.',
      `Le plateau vaut $${nb(l)}$ mg.\n\nÀ ce niveau, l'organisme élimine $${nb((1 - a) * 100)}$ % de $${nb(l)}$ mg, soit $${nb(1 - a)} \\times ${nb(l)} = ${nb(l * (1 - a))}$ mg entre deux prises. La dose est donc de $${nb(l * (1 - a))}$ mg.\n\n**Contrôle.** Le premier point après le départ est à $${nb(l * (1 - a))}$ mg.`);
  };
const jugerDoses = (tier) => {
    let a, D; do { a = pick([0.2, 0.4, 0.5, 0.6, 0.75, 0.8]); D = pick([50, 100, 200, 300]); } while (arr(D / (1 - a), 2) % 1);
    const l = arr(D / (1 - a), 4), u = [D, a * D + D, a * (a * D + D) + D].map((x) => arr(x, 4));
    return juger('Doses répétées : juger des affirmations', 'Étudier une suite de doses répétées', `Un patient prend $${D}$ mg de médicament A chaque matin. En $24$ heures, l'organisme en élimine $${nb((1 - a) * 100)}$ %. On note $u_n$ la quantité présente, en mg, juste après la $n$-ième prise : $u_1 = ${D}$.`,
      () => [
        C((y) => `$u_2 = ${y}$`, u[1], [2 * D, arr((1 - a) * D + D, 2), a * D], `Il reste $${nb(a)} \\times ${D} = ${nb(a * D)}$ mg, puis on ajoute $${D}$ mg.`),
        C((y) => `$u_3 = ${y}$`, u[2], [3 * D, arr(a * u[1], 2), arr(u[1] + a * D, 2)], `$u_3 = ${nb(a)} \\times ${nb(u[1])} + ${D} = ${nb(u[2])}$.`),
        Ct((y) => `Pour tout $n \\geq 1$, $u_{n+1} = ${y}$.`, `${nb(a)}\\,u_n + ${D}`, [`${nb(1 - a)}\\,u_n + ${D}`, `${nb(a)}(u_n + ${D})`], `On garde $${nb(a * 100)}$ % de la quantité, puis on ajoute la dose.`),
        C((y) => `À long terme, la quantité juste après une prise se rapproche de $${y}$ mg.`, l, [arr(D / a, 1), 3 * D, arr(l - D, 2)], `Le plateau vérifie $\\ell = ${nb(a)}\\ell + ${D}$, donc $\\ell = \\dfrac{${D}}{${nb(1 - a)}} = ${nb(l)}$.`),
        P('Si on double la dose, le plateau double.', true, `Le plateau est $\\dfrac{D}{${nb(1 - a)}}$ : il est proportionnel à la dose $D$.`),
        P('Si on double la dose, le plateau est approché deux fois plus vite.', false, `La rapidité dépend seulement du facteur $${nb(a)}$, pas de la dose.`),
        P('La suite $(u_n)$ est arithmétique.', false, 'La quantité ajoutée est constante, mais la quantité éliminée change : la différence entre deux termes n\'est pas constante.')
      ], 'Chaque jour : d\'abord l\'élimination, ensuite la prise.', `Il reste $${nb(a * 100)}$ % : le facteur est $${nb(a)}$.`, tier === 2 ? 4 : 5);
  };
const seuilArith = () => {
    let a, b, S; do { a = pick([5, 10, 12, 15, 20, 25]); b = pick([2, 3, 4, 5, 7]); S = pick([40, 50, 60, 75, 90, 100]); } while ((S - a) % b === 0 || S < a + 4 * b);
    const n = Math.ceil((S - a) / b), [q, u] = pick([['Un patient en rééducation marche', 'minutes'], ['Un kinésithérapeute fait travailler un genou pendant', 'minutes'], ['Un patient fait des exercices pendant', 'minutes']]);
    return ex('Séance où un objectif est dépassé', 'Résoudre une inéquation avec une suite arithmétique', `${q} $${a}$ ${u} à la séance $1$, puis $${b}$ ${u} de plus à chaque séance.\n\n**À quelle séance dépasse-t-il pour la première fois $${S}$ ${u} ?**`, n + 1,
      'Exprime la durée de la séance $n$ : combien d\'augmentations y a-t-il eu ?', `Séance $n$ : $${a} + ${b}(n - 1)$. Résous $${a} + ${b}(n - 1) > ${S}$.`,
      `$${a} + ${b}(n - 1) > ${S}$ équivaut à $n - 1 > \\dfrac{${S - a}}{${b}}$, soit $n - 1 > ${nb(arr((S - a) / b, 2))}$ environ.\n\nLe plus petit entier possible est $n - 1 = ${n}$, donc $n = ${n + 1}$.\n\n**Contrôle.** Séance $${n}$ : $${a + b * (n - 1)}$ ${u} ; séance $${n + 1}$ : $${a + b * n}$ ${u}.`, { placeholder: 'Un entier' });
  };
const ordreAux = () => {
    let a, D; do { a = pick([0.2, 0.4, 0.5, 0.6, 0.75, 0.8]); D = pick([30, 50, 60, 100, 150]); } while (arr(D / (1 - a), 2) % 1);
    const l = nb(arr(D / (1 - a), 2));
    return G._orderQuestion({
      titre: 'Démontrer qu\'une suite auxiliaire est géométrique', competence: 'Ordonner une démonstration', sujet: `La quantité de médicament vérifie $u_{n+1} = ${nb(a)}\\,u_n + ${D}$. On pose $v_n = u_n - ${l}$ et on veut démontrer que $(v_n)$ est géométrique.`,
      etapes: [`On part de la définition au rang suivant : $v_{n+1} = u_{n+1} - ${l}$.`, `On remplace $u_{n+1}$ par son expression : $v_{n+1} = ${nb(a)}\\,u_n + ${D} - ${l}$.`, `On regroupe les constantes : $v_{n+1} = ${nb(a)}\\,u_n - ${nb(arr(a * D / (1 - a), 2))}$.`, `On factorise par $${nb(a)}$ : $v_{n+1} = ${nb(a)}\\left(u_n - ${l}\\right)$.`, `On reconnaît $v_n$ dans la parenthèse : $v_{n+1} = ${nb(a)}\\,v_n$, donc $(v_n)$ est géométrique.`],
      retenir: 'On exprime toujours le terme de rang $n + 1$ en fonction de celui de rang $n$.', indice: 'La première ligne ne fait qu\'écrire la définition de $v$ au rang $n + 1$.'
    });
  };
const chaineSomme = () => {
    let a, q, n; do { q = pick([2, 3]); n = rnd(4, 7); a = pick([3, 5, 10, 20, 100]); } while (q === 3 && n > 6);
    return travail({
      sujet: 'somme des cas d\'une épidémie', corriger: Math.random() < 0.5 && '**Quel est le bon total ?**',
      intro: `Le premier jour, on compte $${a}$ nouveaux cas d'une infection. Ce nombre est multiplié par $${q}$ chaque jour. On cherche le total des cas sur les $${n}$ premiers jours, avec $S = a \\times \\dfrac{q^{n} - 1}{q - 1}$.`,
      etapes: [
        { juste: () => n, faux: () => n - 1, dire: (v) => `nombre de termes à additionner : $n = ${v[0]}$`, pourquoi: `Du jour $1$ au jour $${n}$, il y a $${n}$ termes : le premier jour compte aussi.` },
        { juste: (v) => q ** v[0], faux: (v) => q * v[0], dire: (v, f) => (f ? `puissance : $${q}^{${v[0]}} = ${q} \\times ${v[0]} = ${nb(v[1])}$` : `puissance : $${q}^{${v[0]}} = ${nb(v[1])}$`), pourquoi: `$${q}^{${n}}$ est un produit de $${n}$ facteurs égaux à $${q}$, et non $${q} \\times ${n}$.` },
        { juste: (v) => (v[1] - 1) / (q - 1), faux: (v) => (v[1] - 1) / (q - 1) + (q === 2 ? 2 : 1) - (q === 2 ? 1 : 0.5), dire: (v, f) => (f ? `quotient : $\\dfrac{${nb(v[1])}}{${q} - 1} = ${nb(v[2])}$` : `quotient : $\\dfrac{${nb(v[1])} - 1}{${q} - 1} = ${nb(v[2])}$`), pourquoi: 'Le numérateur est $q^{n} - 1$ : on a oublié de soustraire $1$.' },
        { juste: (v) => arr(a * v[2], 4), dire: (v) => `total : $${a} \\times ${nb(v[2])} = ${nb(v[3])}$` }
      ],
      indice: 'Compare avec les deux premiers jours, calculés à la main.', indice2: `$S = ${a} \\times \\dfrac{${q}^{n} - 1}{${q} - 1}$, où $n$ est le nombre de jours.`,
      controle: `À la main : $${Array.from({ length: n }, (_, i) => nb(a * q ** i)).join(' + ')} = ${nb(a * (q ** n - 1) / (q - 1))}$.`
    });
  };
const parEcart = () => {
    let a, l, u0, n, v; do { a = pick([0.5, 0.6, 0.7, 0.8, 0.9]); l = pick([100, 200, 250, 400, 500]); u0 = pick([0, 50, 80, 600, 700]); n = rnd(3, 12); v = l + (u0 - l) * a ** n; } while (!clair(v, 0) || Math.abs((u0 - l) * a ** n) < 3 || u0 === l);
    const D = arr(l * (1 - a), 4);
    return ex('Calculer un terme éloigné', 'Utiliser l\'écart au plateau', `La quantité de médicament A présente dans l'organisme, en mg, vérifie $u_0 = ${u0}$ et $u_{n+1} = ${nb(a)}\\,u_n + ${nb(D)}$.\n\n**Calcule $u_{${n}}$.**${calc(0)}`, arr(v),
      'Cherche d\'abord le plateau $\\ell$, puis l\'écart au plateau.', 'L\'écart $u_n - \\ell$ est multiplié par le même facteur à chaque étape.',
      `Plateau : $\\ell = \\dfrac{${nb(D)}}{1 - ${nb(a)}} = ${l}$.\n\nÉcart de départ : $u_0 - \\ell = ${u0} - ${l} = ${u0 - l}$. Après $${n}$ étapes, il est multiplié par $${nb(a)}^{${n}}$.\n\n$u_{${n}} = ${l} ${u0 < l ? '-' : '+'} ${Math.abs(u0 - l)} \\times ${nb(a)}^{${n}} \\approx ${nb(arr(v))}$ mg.`);
  };
const prises90 = (tier) => {
    let a, p, n; do { a = pick([0.4, 0.5, 0.6, 0.7, 0.75, 0.8, 0.85]); p = tier === 3 ? 90 : pick([80, 95, 99]); n = Math.log(1 - p / 100) / Math.log(a); } while (Math.abs(n - Math.round(n)) < 0.05 || n < 2);
    const N = Math.ceil(n);
    return ex('Nombre de prises pour approcher le plateau', 'Résoudre une inéquation avec une puissance', `Entre deux prises, il reste $${nb(a * 100)}$ % du médicament. En partant de zéro, la quantité présente juste après la $n$-ième prise est $u_n = \\ell\\left(1 - ${nb(a)}^{n}\\right)$, où $\\ell$ est le plateau.\n\n**À partir de combien de prises dépasse-t-on $${p}$ % du plateau ?**\n\n*Calculatrice utile. Répondre par un entier.*`, N,
      `Traduis : $1 - ${nb(a)}^{n} > ${nb(p / 100)}$.`, `$${nb(a)}^{n} < ${nb(1 - p / 100)}$ : prends le logarithme (le sens change, car $\\ln ${nb(a)} < 0$) ou teste les entiers.`,
      `$1 - ${nb(a)}^{n} > ${nb(p / 100)}$ équivaut à $${nb(a)}^{n} < ${nb(1 - p / 100)}$, donc à $n > \\dfrac{\\ln ${nb(1 - p / 100)}}{\\ln ${nb(a)}} \\approx ${nb(arr(n, 2))}$.\n\nIl faut $${N}$ prises.\n\n**Contrôle.** $${nb(a)}^{${N - 1}} \\approx ${nb(arr(a ** (N - 1), 4))}$ et $${nb(a)}^{${N}} \\approx ${nb(arr(a ** N, 4))}$. Le résultat ne dépend pas de la dose.`, { placeholder: 'Un entier' });
  };
const doseVisee = () => {
    let e, l, bas; do { e = pick([0.2, 0.25, 0.3, 0.4, 0.6, 0.8]); l = pick([100, 150, 200, 250, 300, 400, 500, 600]); bas = Math.random() < 0.5; } while ((l * e) % 1 || (bas && arr(l * e / (1 - e), 2) % 1));
    const D = bas ? arr(l * e / (1 - e), 2) : l * e;
    return ex('Choisir la dose pour un plateau visé', 'Résoudre un problème inverse sur un plateau', `Entre deux prises, l'organisme élimine $${nb(e * 100)}$ % du médicament A. Le patient prend la même dose $D$ à intervalles réguliers. À long terme, on veut que la quantité présente **juste ${bas ? 'avant' : 'après'}** chaque prise soit de $${l}$ mg.\n\n**Quelle dose $D$ faut-il choisir, en mg ?**`, D,
      bas ? `Juste après la prise, la quantité est de $${l} + D$.` : 'Au plateau, la dose remplace exactement ce qui a été éliminé.', bas ? `Écris que, de $${l} + D$, il reste $${l}$ après élimination.` : `Il s'élimine $${nb(e * 100)}$ % de $${l}$ mg entre deux prises.`,
      bas ? `Juste après une prise : $${l} + D$. Avant la suivante, il en reste $${nb((1 - e) * 100)}$ % : $${nb(1 - e)}(${l} + D) = ${l}$.\n\nDonc $${l} + D = \\dfrac{${l}}{${nb(1 - e)}} = ${nb(l + D)}$ et $D = ${nb(D)}$ mg.\n\n**Contrôle.** $${nb(e)} \\times ${nb(l + D)} = ${nb(D)}$ : la dose compense la quantité éliminée.` : `Juste après une prise : $${l}$ mg. Avant la suivante, l'organisme élimine $${nb(e)} \\times ${l} = ${nb(D)}$ mg.\n\nPour revenir à $${l}$ mg, la dose doit être de $${nb(D)}$ mg.\n\n**Contrôle.** Plateau : $\\dfrac{${nb(D)}}{${nb(e)}} = ${l}$.`);
  };
const partEliminee = () => {
    let D, l, p; do { D = pick([40, 50, 60, 80, 100, 150, 200]); p = pick([10, 20, 25, 40, 50, 80]); l = D * 100 / p; } while (l % 1);
    return ex('Retrouver la part éliminée', 'Exploiter la valeur d\'un plateau', `Un patient prend $${D}$ mg de médicament A par jour. Après plusieurs semaines, la quantité présente juste après chaque prise est stable, égale à $${nb(l)}$ mg.\n\n**Quel pourcentage du médicament l'organisme élimine-t-il entre deux prises ?**`, p,
      'La quantité est stable : que peut-on dire de la quantité éliminée entre deux prises ?', `Il s'élimine $${D}$ mg entre deux prises, à partir de $${nb(l)}$ mg.`,
      `La quantité est stable, donc l'organisme élimine exactement la dose : $${D}$ mg entre deux prises.\n\n$\\dfrac{${D}}{${nb(l)}} = ${nb(p / 100)}$, soit $${p}$ %.\n\n**Contrôle.** $${nb(1 - p / 100)} \\times ${nb(l)} + ${D} = ${nb(l)}$.`);
  };
const doseCharge = () => {
    let e, D; do { e = pick([0.2, 0.25, 0.4, 0.5]); D = pick([50, 75, 100, 125, 150, 200, 250]); } while ((D / e) % 1);
    return ex('Dose de charge', 'Atteindre le plateau dès la première prise', `Un traitement d'entretien apporte $${D}$ mg de médicament A par jour, et l'organisme en élimine $${nb(e * 100)}$ % entre deux prises. Pour être tout de suite au plateau, on donne une première prise plus forte, puis $${D}$ mg les jours suivants.\n\n**De combien de milligrammes doit être cette première prise ?**`, D / e,
      'La première prise doit amener directement au plateau.', 'Le plateau $\\ell$ (juste après la prise) vérifie $\\ell = a\\,\\ell + D$, où $a$ est la part restante.',
      `$\\ell = ${nb(1 - e)}\\,\\ell + ${D}$, donc $${nb(e)}\\,\\ell = ${D}$ et $\\ell = \\dfrac{${D}}{${nb(e)}} = ${nb(D / e)}$ mg.\n\nAvec une première prise de $${nb(D / e)}$ mg, la quantité avant la deuxième prise est $${nb(D / e * (1 - e))}$ mg, puis $${nb(D / e * (1 - e))} + ${D} = ${nb(D / e)}$ mg : on reste au plateau.`);
  };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_sante-07'(tier) {
      return tire(tier, { 1: [ecrireSuite, paliers, compterTermes], 2: [compterTermes, doseTotale, lirePlateau, jugerDoses, seuilArith], 3: [lirePlateau, jugerDoses, ordreAux, chaineSomme, chaineSomme, parEcart, prises90], 4: [prises90, doseVisee, partEliminee, doseCharge] });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["sante-07"] = "7f033f";
