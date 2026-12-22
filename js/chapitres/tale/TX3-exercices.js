// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFiguresTale.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementairesGenerators.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_xTX3quo(tier) {
    const b = this.randInt(3, 12); const a = this.randChoice([-1, -1, 1]) * this.randInt(20, 250);
    const q = Math.floor(a / b); const r = a - b * q;
    return this.makeExact('TX3', tier, 'Quotient d\'une division euclidienne dans $\\mathbb{Z}$',
      'Effectuer la division euclidienne d\'un entier relatif',
      `Déterminer le quotient $q$ de la division euclidienne de $${a}$ par $${b}$, c'est-à-dire l'entier $q$ tel que $${a} = ${b}q + r$ avec $0 \\le r < ${b}$.`,
      String(q),
      `Encadre $${a}$ entre deux multiples consécutifs de $${b}$ : $${b}q \\le ${a} < ${b}(q + 1)$.`,
      a < 0 ? 'Attention : le reste doit être positif, donc le quotient d\'un entier négatif est « arrondi vers le bas ».' : `Cherche le plus grand multiple de $${b}$ inférieur ou égal à $${a}$.`,
      `$${b} \\times ${this.paren(q)} = ${b * q} \\le ${a} < ${b * (q + 1)} = ${b} \\times ${this.paren(q + 1)}$, donc $${a} = ${b} \\times ${this.paren(q)}${r === 0 ? '' : ` + ${r}`}$ avec $0 \\le ${r} < ${b}$ : $q = ${q}$ (et $r = ${r}$).`,
      { instruction: 'Saisir un nombre entier.' });
  },
_xTX3crit(tier) {
    const mode = this.randInt(0, 2);
    let dg; let pos; let s; let c;
    do {
      const L = this.randInt(4, 5);
      dg = [this.randInt(1, 9), ...Array.from({ length: L - 1 }, () => this.randInt(0, 9))];
      pos = this.randInt(1, L - 1);
      s = dg.reduce((t, x, i) => (i === pos ? t : t + x), 0);
    } while (mode === 0 && s % 9 === 0);
    const ok = (x) => (s + x) % (mode === 0 ? 9 : 3) === 0;
    const cands = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(ok);
    c = mode === 1 ? cands[cands.length - 1] : cands[0];
    const N = dg.map((x, i) => (i === pos ? 'c' : String(x))).join('');
    const d = mode === 0 ? 9 : 3;
    const ask = mode === 0 ? `Déterminer $c$ pour que $N$ soit divisible par $9$.` : `Déterminer le ${mode === 1 ? 'plus grand' : 'plus petit'} chiffre $c$ pour lequel $N$ est divisible par $3$.`;
    return this.makeExact('TX3', tier, 'Critère de divisibilité : chiffre manquant',
      'Utiliser les critères de divisibilité par 3 et par 9',
      `On note $N = \\overline{${N}}$ l'entier qui s'écrit en base dix avec ces chiffres, où $c$ est un chiffre de $0$ à $9$. ${ask}`,
      String(c),
      `Un entier est divisible par $${d}$ si et seulement si la somme de ses chiffres est divisible par $${d}$ (car $10 \\equiv 1 \\pmod{${d}}$).`,
      `La somme des chiffres connus vaut $${s}$ : il faut que $${s} + c$ soit un multiple de $${d}$.`,
      `Comme $10 \\equiv 1 \\pmod{${d}}$, $N \\equiv ${s} + c \\pmod{${d}}$. Les chiffres $c$ tels que $${s} + c$ soit multiple de $${d}$ sont : ${cands.join(', ')}. ${mode === 0 ? `Le seul chiffre qui convient est $c = ${c}$.` : `Le ${mode === 1 ? 'plus grand' : 'plus petit'} est $c = ${c}$.`}`,
      { instruction: 'Saisir un chiffre.' });
  },
_xTX3poly(tier) {
    const m = this.randChoice([5, 7, 9, 11, 13]); const r = this.randInt(1, m - 1);
    const a = this.randInt(1, 5); const b = this.randInt(-6, 6); const c = this.randInt(0, 20);
    const V = a * r * r + b * r + c; const res = ((V % m) + m) % m;
    const ex = this.polyX([a, b, c], 'n');
    const sub = `${a === 1 ? '' : `${a} \\times `}${r}^2${b === 0 ? '' : ` ${b > 0 ? '+' : '-'} ${Math.abs(b) === 1 ? '' : `${Math.abs(b)} \\times `}${r}`}${c === 0 ? '' : ` + ${c}`}`;
    return this.makeExact('TX3', tier, 'Reste d\'une expression en $n$',
      'Utiliser la compatibilité des congruences avec l\'addition et la multiplication',
      `L'entier naturel $n$ vérifie $n \\equiv ${r} \\pmod{${m}}$. Déterminer le reste de la division euclidienne de $${ex}$ par $${m}$.`,
      String(res),
      `Les congruences sont compatibles avec l'addition et la multiplication : tu peux remplacer $n$ par $${r}$ dans l'expression, modulo $${m}$.`,
      `$${ex} \\equiv ${sub} \\pmod{${m}}$.`,
      `Comme $n \\equiv ${r} \\pmod{${m}}$, on a $${ex} \\equiv ${sub} = ${V} \\pmod{${m}}$. Or $${V} = ${m} \\times ${this.paren((V - res) / m)}${res === 0 ? '' : ` + ${res}`}$, donc le reste est $${res}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_xTX3fer(tier) {
    const p = this.randChoice([5, 7, 11, 13]);
    let a; do { a = this.randInt(2, 40); } while (a % p === 0);
    const q = this.randInt(10, 200); const s = this.randInt(0, p - 2);
    const e = (p - 1) * q + s; const a0 = a % p;
    const res = this._TGSX_modpow(a, e, p);
    return this.makeExact('TX3', tier, 'Petit théorème de Fermat',
      'Utiliser le petit théorème de Fermat pour calculer un reste',
      `Déterminer le reste de la division euclidienne de $${a}^{${e}}$ par $${p}$.`,
      String(res),
      `$${p}$ est premier et ne divise pas $${a}$ : d'après le petit théorème de Fermat, $${a}^{${p - 1}} \\equiv 1 \\pmod{${p}}$.`,
      `Effectue la division euclidienne de l'exposant : $${e} = ${p - 1} \\times ${q}${s === 0 ? '' : ` + ${s}`}$.`,
      `D'après le petit théorème de Fermat, $${a}^{${p - 1}} \\equiv 1 \\pmod{${p}}$. ${s === 0 ? `Comme $${e} = ${p - 1} \\times ${q}$, $${a}^{${e}} = \\left(${a}^{${p - 1}}\\right)^{${q}} \\equiv 1^{${q}} = 1 \\pmod{${p}}$` : `Comme $${e} = ${p - 1} \\times ${q} + ${s}$, $${a}^{${e}} = \\left(${a}^{${p - 1}}\\right)^{${q}} \\times ${a}^{${s}} \\equiv ${a}^{${s}} \\pmod{${p}}$. Or $${a} \\equiv ${a0} \\pmod{${p}}$, donc $${a}^{${s}} \\equiv ${a0}^{${s}} = ${a0 ** s}${a0 ** s === res ? '' : ` \\equiv ${res}`} \\pmod{${p}}$`} : le reste est $${res}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_xTX3ord(tier) {
    const m = this.randChoice([7, 9, 10, 11, 13, 14, 15, 17]);
    let a; do { a = this.randInt(2, m - 1); } while (this.gcd(a, m) !== 1);
    const pw = []; let x = 1; let k = 0;
    do { x = (x * a) % m; k++; pw.push(x); } while (x !== 1);
    return this.makeExact('TX3', tier, 'Période des restes des puissances',
      'Étudier les restes des puissances successives d\'un entier',
      `Déterminer le plus petit entier $k \\ge 1$ tel que $${a}^k \\equiv 1 \\pmod{${m}}$.`,
      String(k),
      `Calcule de proche en proche les restes de $${a}^1$, $${a}^2$, $${a}^3$… modulo $${m}$, en multipliant chaque reste par $${a}$.`,
      `$${a}^1 \\equiv ${pw[0]}$${pw.length > 1 ? ` et $${a}^2 \\equiv ${pw[1]} \\pmod{${m}}$` : ` \\pmod{${m}}$`}.`,
      `Restes successifs modulo $${m}$ : ${pw.map((v, i) => `$${a}^{${i + 1}} \\equiv ${v}$`).join(', ')}. Le premier égal à $1$ est obtenu pour $k = ${k}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_xTX3chin(tier) {
    const [m1, m2] = this.randChoice([[3, 4], [3, 5], [4, 5], [3, 7], [5, 7], [4, 7], [5, 8], [7, 8], [5, 9], [7, 9], [3, 8], [4, 9], [5, 6], [6, 7]]);
    const x0 = this.randInt(1, m1 * m2 - 1); const a = x0 % m1; const b = x0 % m2;
    const list = []; for (let x = b; x <= x0; x += m2) list.push(x);
    return this.makeExact('TX3', tier, 'Système de congruences',
      'Résoudre un système de deux congruences',
      `Déterminer le plus petit entier naturel $x$ tel que $x \\equiv ${a} \\pmod{${m1}}$ et $x \\equiv ${b} \\pmod{${m2}}$.`,
      String(x0),
      `Les entiers naturels tels que $x \\equiv ${b} \\pmod{${m2}}$ sont $${b}$, $${b + m2}$, $${b + 2 * m2}$… : cherche le premier d'entre eux qui convient aussi modulo $${m1}$.`,
      `Teste les restes modulo $${m1}$ de $${b}$, $${b + m2}$, $${b + 2 * m2}$…`,
      `Les entiers naturels congrus à $${b}$ modulo $${m2}$ sont ${list.map((x) => `$${x}$`).join(', ')}… Leurs restes modulo $${m1}$ sont ${list.map((x) => `$${x % m1}$`).join(', ')} : le premier égal à $${a}$ correspond à $x = ${x0}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_TGSX_modpow(a, e, n) {
    let r = 1; a = ((a % n) + n) % n;
    for (let i = 0; i < e; i++) r = (r * a) % n;
    return r;
  },
_TGSX_eucl(a, b, q, r) {
    return `${a} = ${b} \\times ${this.paren(q)}${r ? ' + ' + r : ''}`;
  },
gen_TX3(tier) {
    const xq = this._lyX('TX3', tier, [1, 2, 1, 2][tier - 1]); if (xq) return xq;
    if (tier === 1) {
      const n = this.randInt(3, 13);
      const a = this.randChoice([this.randInt(15, 250), this.randInt(15, 250), -this.randInt(5, 80)]);
      const r = ((a % n) + n) % n;
      const qq = (a - r) / n;
      return this.makeMcq('TX3', 1, 'Reste et congruence modulo $n$',
        "Déterminer le reste $r$ tel que $a \\equiv r \\pmod{n}$ avec $0 \\le r < n$",
        `Déterminer l'entier $r$ tel que $${a} \\equiv r \\pmod{${n}}$ et $0 \\le r < ${n}$.`,
        `$r = ${r}$`,
        [`$r = ${Math.abs(a) % n}$`, `$r = ${n - r}$`, `$r = ${(r + 1) % n}$`, `$r = ${Math.abs(qq) % n}$`, `$r = ${(r + 2) % n}$`],
        "Effectue la division euclidienne $a = nq + r$ avec $0 \\le r < n$.",
        a < 0 ? "Pour un entier négatif, le quotient est négatif et le reste reste positif." : `Cherche le plus grand multiple de ${n} inférieur ou égal à ${a}.`,
        `$${this._TGSX_eucl(a, n, qq, r)}$ avec $0 \\le ${r} < ${n}$, donc $${a} \\equiv ${r} \\pmod{${n}}$.`
      );
    }
    if (tier === 2) {
      const n = this.randInt(4, 12);
      let a; let b; let c;
      do { a = this.randInt(20, 400); b = this.randInt(20, 400); c = this.randInt(1, 60); } while (a % n === 0 || b % n === 0 || c % n === 0);
      const ra = a % n; const rb = b % n; const rc = c % n;
      if (this.randInt(0, 1) === 0) {
        const r = (ra * rb + rc) % n;
        return this.makeMcq('TX3', 2, 'Compatibilité des congruences avec les opérations',
          "Remplacer chaque nombre par son reste avant de calculer",
          `Sans calculer le produit, déterminer le reste de la division euclidienne de $${a} \\times ${b} + ${c}$ par $${n}$.`,
          `$${r}$`,
          [`$${(ra + rb + rc) % n}$`, `$${(ra * rb) % n}$`, `$${(r + 1) % n}$`, `$${(ra * rb * rc) % n}$`, `$${(r + n - 1) % n}$`],
          "Les congruences sont compatibles avec l'addition et la multiplication.",
          `$${a} \\equiv ${ra}$, $${b} \\equiv ${rb}$ et $${c} \\equiv ${rc} \\pmod{${n}}$.`,
          `$${a} \\times ${b} + ${c} \\equiv ${ra} \\times ${rb} + ${rc} = ${ra * rb + rc} \\equiv ${r} \\pmod{${n}}$. Le reste est $${r}$.`
        );
      }
      const k = this.randInt(2, 4);
      let aa = a;
      while (aa % n <= 1 || aa % n === n - 1) aa++;
      const rA = aa % n;
      const r = this._TGSX_modpow(aa, k, n);
      return this.makeMcq('TX3', 2, 'Puissance et congruence',
        "Utiliser $a \\equiv b \\pmod{n} \\Rightarrow a^k \\equiv b^k \\pmod{n}$",
        `Déterminer le reste de la division euclidienne de $${aa}^{${k}}$ par $${n}$.`,
        `$${r}$`,
        [`$${(rA * k) % n}$`, `$${rA}$`, `$${(r + 1) % n}$`, `$${(r + n - 1) % n}$`, `$${(rA + k) % n}$`],
        "Remplace d'abord la base par son reste modulo $n$.",
        `$${aa} \\equiv ${rA} \\pmod{${n}}$.`,
        `$${aa}^{${k}} \\equiv ${rA}^{${k}} = ${rA ** k} \\equiv ${r} \\pmod{${n}}$. Le reste est $${r}$.`
      );
    }
    if (tier === 3) {
      const n = this.randChoice([5, 7, 9, 11, 13]);
      let a;
      do { a = this.randInt(2, 30); } while (this.gcd(a, n) !== 1 || a % n === 1);
      const ra = a % n;
      let d = 1; while (this._TGSX_modpow(ra, d, n) !== 1) d++;
      const N = this.randInt(40, 2030);
      const rest = N % d;
      const r = this._TGSX_modpow(ra, rest, n);
      return this.makeMcq('TX3', 3, 'Reste d\'une grande puissance',
        "Chercher une puissance congrue à 1 puis utiliser la division euclidienne de l'exposant",
        `Déterminer le reste de la division euclidienne de $${a}^{${N}}$ par $${n}$.`,
        `$${r}$`,
        [`$${(r + 1) % n}$`, `$${this._TGSX_modpow(ra, N % n, n)}$`, `$${(ra * N) % n}$`, `$${(r + n - 2) % n}$`, `$${this._TGSX_modpow(ra, (rest + 1) % d, n)}$`],
        `Calcule les puissances successives de $${ra}$ modulo $${n}$ jusqu'à obtenir $1$.`,
        `On trouve $${a}^{${d}} \\equiv 1 \\pmod{${n}}$ : effectue la division euclidienne de l'exposant $${N}$ par $${d}$.`.replace(`^{1}`, ''),
        (a === ra ? '' : `$${a} \\equiv ${ra} \\pmod{${n}}$ et `) + `$${this.pow(String(ra), d)} \\equiv 1 \\pmod{${n}}$. Or $${this._TGSX_eucl(N, d, Math.floor(N / d), rest)}$, donc $${a}^{${N}} = \\left(${this.pow(String(a), d)}\\right)^{${Math.floor(N / d)}}${rest ? ' \\times ' + this.pow(String(a), rest) : ''} \\equiv ${rest ? this.pow(String(ra), rest) : '1'}${rest > 1 ? ' \\equiv ' + r : ''} \\pmod{${n}}$.`
      );
    }
    if (this.randInt(0, 1) === 0) {
      const n = this.randChoice([5, 7, 8, 9, 11, 12, 13, 15, 17]);
      let a;
      do { a = this.randInt(2, n - 1); } while (this.gcd(a, n) !== 1);
      const b = this.randInt(1, n - 1);
      let inv = 1; while ((a * inv) % n !== 1) inv++;
      const x = (inv * b) % n;
      return this._Tx(this.makeMcq('TX3', 4, 'Équation de congruence',
        "Résoudre $ax \\equiv b \\pmod{n}$ grâce à un inverse modulo $n$",
        `Résoudre dans $\\mathbb{Z}$ l'équation $${a}x \\equiv ${b} \\pmod{${n}}$.`,
        `$x \\equiv ${x} \\pmod{${n}}$`,
        [`$x \\equiv ${(b * a) % n} \\pmod{${n}}$`, `$x \\equiv ${(x + 1) % n} \\pmod{${n}}$`, `$x \\equiv ${inv} \\pmod{${n}}$`, `$x \\equiv ${(n - x) % n} \\pmod{${n}}$`, `$x \\equiv ${b} \\pmod{${n}}$`],
        `Cherche un entier $u$ tel que $${a}u \\equiv 1 \\pmod{${n}}$.`,
        `$${a} \\times ${inv} = ${a * inv} \\equiv 1 \\pmod{${n}}$.`,
        `Comme $${a} \\times ${inv} \\equiv 1 \\pmod{${n}}$, en multipliant par $${inv}$ : $${a}x \\equiv ${b} \\iff x \\equiv ${inv} \\times ${b} = ${inv * b} \\equiv ${x} \\pmod{${n}}$. Les solutions sont les entiers $x = ${x} + ${n}k$, $k \\in \\mathbb{Z}$.`.replace(/x = 0 \+ /, 'x = ')
      ), x, `Les solutions s'écrivent $x \\equiv x_0 \\pmod{${n}}$ avec $0 \\le x_0 < ${n}$ : saisir l'entier $x_0$.`);
    }
    const a = this.randChoice([2, 3, 7, 8, 12, 13, 17, 22, 27, 33, 37, 43, 47, 53, 57, 63, 67, 73, 77, 83, 87, 93, 97]);
    const N = this.randInt(20, 2030);
    const u = a % 10;
    let d = 1; while (this._TGSX_modpow(u, d + 4, 10) !== this._TGSX_modpow(u, 4, 10) || d < 1) d++;
    const e = ((N - 1) % d) + 1;
    const r = this._TGSX_modpow(u, e, 10);
    const cyc = Array.from({ length: d }, (_, i) => this._TGSX_modpow(u, i + 1, 10));
    return this.makeMcq('TX3', 4, 'Chiffre des unités d\'une grande puissance',
      "Travailler modulo 10 avec un cycle de restes",
      `Quel est le chiffre des unités de $${a}^{${N}}$ ?`,
      `$${r}$`,
      [...new Set([0, 1, 3, 7, 9, 2, 4, 6, 8, 5].filter((x) => x !== r))].slice(0, 6).map((x) => `$${x}$`).slice(0, 3).concat([`$${this._TGSX_modpow(u, (N % d) + 1, 10)}$`]),
      "Le chiffre des unités est le reste modulo 10.",
      `Les puissances successives de $${a}$ se terminent par : ${cyc.join(', ')}, puis le cycle recommence (période $${d}$).`,
      `$${a}^{k}$ modulo 10 suit le cycle ${cyc.join(', ')} de période $${d}$. Comme $${N} = ${d} \\times ${Math.floor((N - e) / d)} + ${e}$, $${a}^{${N}} \\equiv ${u}^{${e}} \\equiv ${r} \\pmod{10}$ : le chiffre des unités est ${r}.`.replace(/\^\{1\}/g, '')
    );
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
TX3: { 1: ['_xTX3quo', '_xTX3crit'], 2: ['_xTX3poly'], 3: ['_xTX3fer', '_xTX3ord'], 4: ['_xTX3chin'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_TX3() {
      const p = pick([5, 7, 11]), a = rnd(2, p - 1 > 6 ? 6 : p - 1), r = rnd(2, 3), n = p + r;
      const mod = (e) => { let x = 1; for (let i = 0; i < e; i++) x = x * a % p; return x; };
      if (mod(n) === mod(r)) return this.erreur_TX3();
      return {
        type: 'relations', sujet: 'puissances et congruences', intro: `${nom()} cherche le reste de la division de $${a}^{${n}}$ par $${p}$.`, fausse: 2,
        lignes: [{ t: `$${n} \\equiv ${r} \\pmod{${p}}$`, c: `mod(${n};${p}) = ${r}` }, { t: `Donc $${a}^{${n}} \\equiv ${a}^{${r}} \\pmod{${p}}$.`, c: `mod(${a}^${n};${p}) = mod(${a}^${r};${p})` }, { t: `$${a}^{${r}} = ${a ** r}$ : le reste est $${mod(r)}$.`, c: `mod(${a}^${n};${p}) = ${mod(r)}` }],
        pourquoi: 'On peut remplacer par un nombre congru la **base** d\'une puissance, mais pas son exposant.',
        correction: `$${p}$ est premier et ne divise pas $${a}$ : $${a}^{${p - 1}} \\equiv 1 \\pmod{${p}}$, donc $${a}^{${n}} \\equiv ${a}^{${n - p + 1}} \\equiv ${mod(n)} \\pmod{${p}}$.`,
        demande: `Quel est le reste de la division de $${a}^{${n}}$ par $${p}$ ?`, reponse: mod(n), cible: `mod(${a}^${n};${p})`,
        indice: 'Calcule les restes des premières puissances : que remarques-tu ?', indice2: 'Avec quelle période ces restes se répètent-ils ?'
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
methode_TX3(tier) {
      if (tier < 2 || tier > 3) return null;
      const u = rnd(2, 5), v = rnd(2, 5, [u]);
      return ordre({
        sujet: `Soit $a$, $b$, $c$ des entiers, avec $a \\neq 0$. On veut démontrer que si $a$ divise $b$ et $c$, alors $a$ divise $${u}b - ${v}c$. Les étapes sont mélangées.`,
        etapes: ['On suppose que $a$ divise $b$ et que $a$ divise $c$.', 'Par définition, il existe alors des entiers $k$ et $\\ell$ tels que $b = ka$ et $c = \\ell a$.', `On remplace $b$ et $c$ : $${u}b - ${v}c = ${u}ka - ${v}\\ell a$.`, `On met $a$ en facteur dans ce résultat : on obtient $(${u}k - ${v}\\ell)a$.`, `$${u}k - ${v}\\ell$ est un entier, donc $a$ divise $${u}b - ${v}c$.`],
        retenir: 'On traduit chaque divisibilité par une égalité avec un entier, on calcule, puis on revient à la définition.'
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["TX3"] = "b826ea";
