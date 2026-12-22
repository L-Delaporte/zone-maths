// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFiguresTale.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementairesGenerators.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_xTX4ppd(tier) {
    const P = [7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];
    const i = this.randInt(0, 4); const p = P[i]; const q = P[this.randInt(i, P.length - 1)];
    const N = p * q;
    const before = [2, 3, 5, 7, 11, 13, 17, 19].filter((x) => x < p);
    return this.makeExact('TX4', tier, 'Plus petit diviseur premier',
      'Tester la divisibilité par les nombres premiers successifs',
      `Déterminer le plus petit diviseur premier de $${N}$.`,
      String(p),
      'Teste la divisibilité par les nombres premiers dans l\'ordre croissant : $2$, $3$, $5$, $7$, $11$…',
      `$${N}$ n'est divisible par aucun des nombres premiers ${before.map((x) => `$${x}$`).join(', ')} : continue avec les suivants.`,
      `$${N}$ n'est divisible par aucun des nombres premiers ${[2, 3, 5, ...before.filter((x) => x > 5)].map((x) => `$${x}$`).join(', ')}, mais $${N} = ${p} \\times ${q}$ : son plus petit diviseur premier est $${p}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_xTX4ndc(tier) {
    const g = this.randChoice([6, 8, 10, 12, 14, 15, 16, 18, 20, 24, 28, 30, 36]);
    let x; let y;
    do { x = this.randInt(2, 9); y = this.randInt(2, 9); } while (x === y || this.gcd(x, y) !== 1);
    const divs = []; for (let d = 1; d <= g; d++) if (g % d === 0) divs.push(d);
    return this.makeExact('TX4', tier, 'Diviseurs communs de deux entiers',
      'Relier les diviseurs communs de deux entiers à leur PGCD',
      `Combien les entiers $${g * x}$ et $${g * y}$ ont-ils de diviseurs communs positifs ?`,
      String(divs.length),
      'Les diviseurs communs à deux entiers sont exactement les diviseurs de leur PGCD.',
      `$${g * x} = ${g} \\times ${x}$ et $${g * y} = ${g} \\times ${y}$ avec $${x}$ et $${y}$ premiers entre eux, donc leur PGCD vaut $${g}$.`,
      `$${g * x} = ${g} \\times ${x}$ et $${g * y} = ${g} \\times ${y}$, où $${x}$ et $${y}$ sont premiers entre eux : $\\mathrm{PGCD}(${g * x} ; ${g * y}) = ${g}$. Les diviseurs communs positifs sont les diviseurs de $${g}$ : ${divs.join(', ')}, soit $${divs.length}$ diviseurs.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_xTX4gau(tier) {
    let a1; let b1;
    do { a1 = this.randInt(2, 9); b1 = this.randInt(2, 9); } while (this.gcd(a1, b1) !== 1);
    const g = this.randInt(2, 6); const a = g * a1; const b = g * b1;
    return this.makeExact('TX4', tier, 'Théorème de Gauss',
      'Utiliser le théorème de Gauss',
      `Déterminer le plus petit entier naturel $n \\ge 1$ tel que $${a}$ divise $${b}n$.`,
      String(a1),
      'Divise d\'abord $' + a + '$ et $' + b + '$ par leur PGCD, puis applique le théorème de Gauss.',
      `$\\mathrm{PGCD}(${a} ; ${b}) = ${g}$, et $${a}$ divise $${b}n$ si et seulement si $${a1}$ divise $${b1}n$.`,
      `$${a} = ${g} \\times ${a1}$ et $${b} = ${g} \\times ${b1}$, donc $${a}$ divise $${b}n$ si et seulement si $${a1}$ divise $${b1}n$. Comme $${a1}$ et $${b1}$ sont premiers entre eux, le théorème de Gauss donne : $${a1}$ divise $n$. Le plus petit entier $n \\ge 1$ qui convient est $n = ${a1}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_xTX4pgn(tier) {
    const a = this.randInt(2, 5); const c = this.randInt(1, 6); const D = this.randInt(2, 13);
    const b = a * c + D * (a * c - D > 0 && Math.random() < 0.5 ? -1 : 1);
    const n0 = ((-c % D) + D) % D;
    const e1 = this.polyX([a, b], 'n'); const e2 = this.polyX([1, c], 'n');
    return this.makeExact('TX4', tier, 'PGCD de deux expressions en $n$',
      'Utiliser une combinaison linéaire pour majorer un PGCD',
      `Pour tout entier naturel $n$, on note $d_n = \\mathrm{PGCD}(${e1} ; ${e2})$. Quelle est la plus grande valeur possible de $d_n$ ?`,
      String(D),
      'Tout diviseur commun de deux entiers divise toute combinaison linéaire de ces entiers : élimine $n$.',
      `$${e1} - ${a}(${e2}) = ${b - a * c}$.`,
      `$${e1} - ${a}(${e2}) = ${b - a * c}$, donc $d_n$ divise $${D}$ et $d_n \\le ${D}$. Pour $n = ${n0}$ : $${a * n0 + b} = ${D} \\times ${(a * n0 + b) / D}$ et $${n0 + c} = ${D} \\times ${(n0 + c) / D}$, donc $d_{${n0}} = ${D}$. La plus grande valeur possible est $${D}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_xTX4car(tier) {
    const pr = [2, 3, 5, 7]; let ex; let N; let k;
    do {
      ex = pr.map(() => this.randInt(0, 4));
      N = pr.reduce((s, p, i) => s * p ** ex[i], 1);
      k = pr.reduce((s, p, i) => (ex[i] % 2 ? s * p : s), 1);
    } while (N > 30000 || N < 50 || k === 1 || ex.filter((e) => e > 0).length < 2);
    const dec = pr.map((p, i) => (ex[i] ? (ex[i] === 1 ? `${p}` : `${p}^{${ex[i]}}`) : null)).filter(Boolean).join(' \\times ');
    const odd = pr.filter((p, i) => ex[i] % 2);
    return this.makeExact('TX4', tier, 'Rendre un entier carré parfait',
      'Utiliser la décomposition en facteurs premiers',
      `Déterminer le plus petit entier naturel $k \\ge 1$ tel que $${N}k$ soit le carré d'un entier.`,
      String(k),
      'Décompose l\'entier en produit de facteurs premiers : un entier est un carré si et seulement si tous les exposants de sa décomposition sont pairs.',
      `$${N} = ${dec}$.`,
      `$${N} = ${dec}$. Les exposants impairs sont ceux de ${odd.map((p) => `$${p}$`).join(', ')} : il faut et il suffit de multiplier une fois par chacun de ces nombres premiers. Donc $k = ${odd.join(' \\times ')}${odd.length > 1 ? ` = ${k}` : ''}$ et $${N} \\times ${k} = ${N * k} = ${Math.round(Math.sqrt(N * k))}^2$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_xTX4inv(tier) {
    const n = this.randChoice([26, 29, 31, 35, 37, 41, 43, 47, 53]);
    let a; do { a = this.randInt(3, n - 2); } while (this.gcd(a, n) !== 1);
    let [r0, r1, u0, u1, v0, v1] = [a, n, 1, 0, 0, 1];
    while (r1 !== 0) { const q = Math.floor(r0 / r1); [r0, r1] = [r1, r0 - q * r1]; [u0, u1] = [u1, u0 - q * u1]; [v0, v1] = [v1, v0 - q * v1]; }
    const u = ((u0 % n) + n) % n;
    return this.makeExact('TX4', tier, 'Inverse modulo $n$',
      'Déterminer un inverse modulo $n$ à l\'aide d\'une relation de Bézout',
      `Déterminer l'entier $u$ de $[0 ; ${n - 1}]$ tel que $${a}u \\equiv 1 \\pmod{${n}}$.`,
      String(u),
      `$${a}$ et $${n}$ sont premiers entre eux : l'algorithme d'Euclide permet d'obtenir des entiers $x$ et $y$ tels que $${a}x + ${n}y = 1$ (relation de Bézout).`,
      `Première étape de l'algorithme d'Euclide : $${n} = ${a} \\times ${Math.floor(n / a)} + ${n % a}$ ; continue, puis remonte les calculs.`,
      `L'algorithme d'Euclide (remonté) donne $${a} \\times ${this.paren(u0)} + ${n} \\times ${this.paren(v0)} = 1$, donc $${a} \\times ${this.paren(u0)} \\equiv 1 \\pmod{${n}}$. ${u0 === u ? 'L\'entier cherché' : `Comme $${u0} \\equiv ${u} \\pmod{${n}}$, l'entier cherché`} est $u = ${u}$ ; vérification : $${a} \\times ${u} = ${a * u} = ${n} \\times ${(a * u - 1) / n} + 1$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_TGSX_eucl(a, b, q, r) {
    return `${a} = ${b} \\times ${this.paren(q)}${r ? ' + ' + r : ''}`;
  },
_TGSX_egcd(a, b) {
    if (b === 0) return [a, 1, 0];
    const [g, x, y] = this._TGSX_egcd(b, a % b);
    return [g, y, x - Math.floor(a / b) * y];
  },
gen_TX4(tier) {
    const xq = this._lyX('TX4', tier, [1, 1, 2, 2][tier - 1]); if (xq) return xq;
    if (tier === 1) {
      const g = this.randChoice([2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 17, 18, 21, 24]);
      let x; let y;
      do { x = this.randInt(2, 25); y = this.randInt(2, 25); } while (x === y || this.gcd(x, y) !== 1);
      const a = g * x; const b = g * y;
      const steps = []; let p = Math.max(a, b); let q = Math.min(a, b);
      while (q) { steps.push(this._TGSX_eucl(p, q, Math.floor(p / q), p % q)); [p, q] = [q, p % q]; }
      const q1 = this.makeMcq('TX4', 1, 'PGCD par l\'algorithme d\'Euclide',
        "Appliquer l'algorithme d'Euclide",
        `Déterminer $\\text{PGCD}(${a} ; ${b})$.`,
        `$${g}$`,
        [`$${2 * g}$`, `$${g % 2 === 0 ? g / 2 : g + 1}$`, `$${x}$`, `$${y}$`, `$${g * x * y}$`],
        "Algorithme d'Euclide : $\\text{PGCD}(a ; b) = \\text{PGCD}(b ; r)$ où $r$ est le reste de $a$ par $b$.",
        "Le PGCD est le dernier reste non nul.",
        `$${steps.join('$ ; $')}$. Le dernier reste non nul est $${g}$, donc $\\text{PGCD}(${a} ; ${b}) = ${g}$.`
      );
      q1.exactInstruction = 'Saisir un nombre entier.';
      return q1;
    }
    if (tier === 2) {
      let a; let b;
      do { a = this.randInt(5, 60); b = this.randInt(5, 60); } while (a === b || this.gcd(a, b) !== 1);
      const [, u0] = this._TGSX_egcd(a, b);
      const u = ((u0 % b) + b) % b; const v = (1 - a * u) / b;
      const pair = (x, y) => `$u = ${x}$ et $v = ${y}$`;
      const eSteps = []; const eComb = [];
      let p = Math.max(a, b); let q = Math.min(a, b);
      let cp = p === a ? [1, 0] : [0, 1]; let cq = p === a ? [0, 1] : [1, 0];
      for (;;) {
        const qq = Math.floor(p / q); const r = p % q;
        eSteps.push(this._TGSX_eucl(p, q, qq, r));
        if (r === 0) break;
        const cr = [cp[0] - qq * cq[0], cp[1] - qq * cq[1]];
        eComb.push(`${r} = ${a} \\times ${this.paren(cr[0])} + ${b} \\times ${this.paren(cr[1])}`);
        [cp, cq, p, q] = [cq, cr, q, r];
      }
      const [U, Vb] = cq; const kk = (u - U) / b;
      const ajust = kk === 0
        ? `Ce couple vérifie déjà $0 \\le u < ${b}$ : $u = ${u}$ et $v = ${v}$.`
        : `Les couples $(${U} ${this.formatSign(b)}k ; ${Vb} ${this.formatSign(-a)}k)$, $k \\in \\mathbb{Z}$, conviennent aussi ; avec $k = ${kk}$, on obtient $u = ${u}$ et $v = ${v}$.`;
      const cands = [[-u, -v], [v, u], [u + 1, v], [u, v - 1], [u - b, v + a], [-u, v]]
        .filter(([x, y]) => !(x === u && y === v)).map(([x, y]) => pair(x, y));
      return this._Tx(this.makeMcq('TX4', 2, 'Identité de Bézout',
        "Trouver des coefficients de Bézout avec l'algorithme d'Euclide étendu",
        `Les entiers $${a}$ et $${b}$ sont premiers entre eux. Déterminer l'unique couple d'entiers $(u ; v)$ tel que $${a}u + ${b}v = 1$ et $0 \\le u < ${b}$.`,
        pair(u, v), cands,
        "Remonte les étapes de l'algorithme d'Euclide pour écrire $1$ comme combinaison de $" + a + "$ et $" + b + "$.",
        `Si $(u ; v)$ convient, $(u + ${b}k ; v - ${a}k)$ aussi : choisis $k$ pour que $0 \\le u < ${b}$.`,
        `Algorithme d'Euclide : $${eSteps.join('$ ; $')}$. On exprime chaque reste non nul à l'aide de $${a}$ et $${b}$, division après division : $${eComb.join('$ ; $')}$. Ainsi $${a} \\times ${this.paren(U)} + ${b} \\times ${this.paren(Vb)} = 1$. ${ajust} Vérification : $${a} \\times ${this.paren(u)} + ${b} \\times ${this.paren(v)} = ${a * u} ${this.formatSign(b * v)} = 1$, et $0 \\le ${u} < ${b}$.`
      ), [u, v], 'Saisir le couple (u ; v).');
    }
    if (tier === 3) {
      const ps = [2, 3, 5, 7, 11];
      let e; let N;
      do {
        e = ps.map(() => this.randInt(0, 3));
        e[3] = Math.min(e[3], 1); e[4] = Math.min(e[4], 1);
        N = ps.reduce((acc, p, i) => acc * p ** e[i], 1);
      } while (N < 30 || N > 5000 || e.filter((x) => x > 0).length < 2);
      const dec = (ee) => ps.map((p, i) => (ee[i] === 0 ? null : (ee[i] === 1 ? `${p}` : `${p}^{${ee[i]}}`))).filter(Boolean).join(' \\times ');
      if (this.randInt(0, 1) === 0) {
        const wrong = (f) => { const ee = [...e]; f(ee); return `$${N} = ${dec(ee)}$`; };
        const i = e.findIndex((x) => x > 0);
        const j = e.findIndex((x, k) => x > 0 && k !== i);
        return this.makeMcq('TX4', 3, 'Décomposition en facteurs premiers',
          "Décomposer un entier en produit de facteurs premiers",
          `Quelle est la décomposition en produit de facteurs premiers de $${N}$ ?`,
          `$${N} = ${dec(e)}$`,
          [wrong((ee) => { ee[i] += 1; ee[j] -= 1; }), wrong((ee) => { ee[i] += 1; }), wrong((ee) => { ee[j] = ee[j] + 1; ee[i] = Math.max(0, ee[i] - 1); }), `$${N} = ${dec(e).replace(/\b4\b/, '2^{2}')}$`.includes('2^{2}') ? `$${N} = ${dec(e).replace(/2\^\{2\}/, '4')}$` : wrong((ee) => { ee[0] += 2; })],
          "Divise successivement par les nombres premiers $2, 3, 5, 7, 11\\dots$",
          "Un facteur comme $4$, $6$ ou $9$ n'est pas premier.",
          `On divise successivement par les nombres premiers dans l'ordre croissant : $${(() => { const out = []; let c = N; ps.forEach((p, i) => { for (let m = 0; m < e[i]; m++) { out.push(`${c} \\div ${p} = ${c / p}`); c /= p; } }); return out.join('$ ; $'); })()}$. Donc $${N} = ${dec(e)}$ : tous les facteurs sont premiers.`
        );
      }
      const nd = e.reduce((acc, x) => acc * (x + 1), 1);
      return this.makeMcq('TX4', 3, 'Nombre de diviseurs positifs',
        "Utiliser la décomposition en facteurs premiers",
        `Sachant que $${N} = ${dec(e)}$, combien $${N}$ a-t-il de diviseurs positifs ?`,
        `$${nd}$`,
        [`$${e.reduce((acc, x) => acc * (x || 1), 1)}$`, `$${e.reduce((acc, x) => acc + x, 0) + 1}$`, `$${nd - 1}$`, `$${nd + 2}$`, `$${2 * nd}$`],
        `Un diviseur positif de $${N}$ s'écrit avec les mêmes facteurs premiers, chacun avec un exposant compris entre $0$ et son exposant dans $${N}$.`,
        "Pour un facteur $p^k$, il y a $k + 1$ choix d'exposant.",
        `Le nombre de diviseurs est $${e.filter((x) => x > 0).map((x) => `(${x} + 1)`).join(' \\times ')} = ${nd}$.`
      );
    }
    if (this.randInt(0, 1) === 0) {
      let a; let b;
      do { a = this.randInt(2, 15); b = this.randInt(2, 15); } while (a === b || this.gcd(a, b) !== 1);
      const x0 = this.randNonZero(-6, 6); const y0 = this.randNonZero(-6, 6);
      const c = a * x0 + b * y0;
      if (c === 0) return this.gen_TX4(4);
      const S = (p, q) => `$x = ${this.poly([[x0, ''], [p, 'k']])}$ et $y = ${this.poly([[y0, ''], [q, 'k']])}$, $k \\in \\mathbb{Z}$`;
      return this._Tx(this.makeMcq('TX4', 4, 'Équation diophantienne $ax + by = c$',
        "Utiliser une solution particulière et le théorème de Gauss",
        `On considère l'équation $(E) : ${a}x + ${b}y = ${c}$, d'inconnues entières. Le couple $(${x0} ; ${y0})$ en est une solution particulière. Quelles sont toutes les solutions de $(E)$ ?`,
        S(b, -a), [S(a, -b), S(b, a), S(-a, b), S(a * b, -a * b)],
        `Soustrais membre à membre : $${a}(${this.poly([[1, 'x'], [-x0, '']])}) = ${b}(${this.poly([[y0, ''], [-1, 'y']])})$.`,
        `Comme $\\text{PGCD}(${a} ; ${b}) = 1$, le théorème de Gauss donne : $${b}$ divise $${this.poly([[1, 'x'], [-x0, '']])}$.`,
        `Si $(x ; y)$ est solution, $${a}(${this.poly([[1, 'x'], [-x0, '']])}) = ${b}(${this.poly([[y0, ''], [-1, 'y']])})$. Par le théorème de Gauss ($${a}$ et $${b}$ premiers entre eux), $${this.poly([[1, 'x'], [-x0, '']])} = ${b}k$, puis $y = ${this.poly([[y0, ''], [-a, 'k']])}$. Réciproquement ces couples conviennent : ${S(b, -a)}.`
      ), [b, -a], `Les solutions s'écrivent $x = ${x0} + pk$, $y = ${y0} + qk$ ($k \\in \\mathbb{Z}$) avec $p > 0$ : saisir (p ; q).`.replace(/\+ -/g, '- '));
    }
    const primes = [3, 5, 7, 11, 13, 17];
    const [p, q] = this.pickDistinct(primes, 2);
    const n = p * q; const phi = (p - 1) * (q - 1);
    const es = [3, 5, 7, 11, 13, 17, 19, 23].filter((e) => e < phi && this.gcd(e, phi) === 1);
    let e; let d;
    let guard = 0;
    do {
      e = this.randChoice(es);
      d = 1; while ((e * d) % phi !== 1) d++;
      guard++;
    } while (d === e && guard < 20);
    const qr = this.makeMcq('TX4', 4, 'Chiffrement RSA : clé privée',
      "Calculer l'inverse de $e$ modulo $(p-1)(q-1)$",
      `Dans un système RSA « jouet », on choisit $p = ${p}$, $q = ${q}$, donc $n = ${n}$, et la clé publique $e = ${e}$. Déterminer la clé privée $d$, avec $0 < d < (p - 1)(q - 1)$ et $ed \\equiv 1 \\pmod{(p - 1)(q - 1)}$.`,
      `$d = ${d}$`,
      [`$d = ${phi - d}$`, `$d = ${(d + 1) % phi}$`, `$d = ${e}$`, `$d = ${phi}$`, `$d = ${n % phi === 0 ? d + 2 : n % phi}$`].filter((x) => x !== `$d = ${d}$`),
      `Calcule $(p - 1)(q - 1) = ${phi}$.`,
      `Cherche $d$ tel que $${e}d \\equiv 1 \\pmod{${phi}}$ (algorithme d'Euclide étendu).`,
      `$(p - 1)(q - 1) = ${p - 1} \\times ${q - 1} = ${phi}$ et $${e} \\times ${d} = ${e * d} = ${phi} \\times ${(e * d - 1) / phi} + 1$, donc $d = ${d}$. La sécurité du RSA repose sur le fait que factoriser un très grand $n = pq$ est impraticable en temps raisonnable.`
    );
    qr.exactInstruction = 'Saisir un nombre entier.';
    return qr;
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
TX4: { 1: ['_xTX4ppd', '_xTX4ndc'], 2: ['_xTX4gau', '_xTX4pgn'], 3: ['_xTX4car'], 4: ['_xTX4inv'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_TX4() {
      const a = 2 * rnd(4, 40) + 1, h = pick([2, 4, 8]), b = a + h;
      return {
        type: 'relations', sujet: 'théorème de Bézout', intro: `${nom()} cherche le PGCD de $${a}$ et de $${b}$.`, fausse: 2,
        lignes: [`$${b} \\times 1 + ${a} \\times (-1) = ${h}$`, { t: `D'après le théorème de Bézout, le PGCD est donc $${h}$.`, c: `pgcd(${a};${b}) = ${h}` }],
        pourquoi: `Si $au + bv = ${h}$, le PGCD **divise** $${h}$, mais il ne lui est pas forcément égal. On ne conclut directement que lorsque $au + bv = 1$.`,
        correction: `Le PGCD divise $${h}$ et divise $${a}$, qui est impair : il vaut $1$.`,
        demande: 'Quel est ce PGCD ?', reponse: 1, cible: `pgcd(${a};${b})`,
        indice: `$${h}$ divise-t-il $${a}$ ?`, indice2: 'Que dit exactement le théorème de Bézout, et dans quel sens ?'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["TX4"] = "d78987";
