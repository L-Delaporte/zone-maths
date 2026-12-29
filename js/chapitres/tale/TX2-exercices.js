// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFiguresTale.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementairesGenerators.js, js/complementsLycee.js, js/familles/TA1.js, js/familles/TA2.js, js/familles/TA3.js, js/familles/TA4.js, js/familles/TA5.js, js/familles/TA6.js, js/familles/TA7.js, js/familles/TA8.js, js/familles/TA9.js, js/familles/TG1.js, js/familles/TG2.js, js/familles/TS1.js, js/familles/TS2.js, js/familles/TS3.js, js/familles/TS4.js, js/familles/TX1.js, js/familles/TX2.js, js/familles/TX3.js, js/familles/TX4.js, js/familles/TX5.js, js/familles/TC1.js, js/familles/TC2.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_xTX2arg(k, m) {
let kk = ((k % (2 * m)) + 2 * m) % (2 * m);
if (kk > m) kk -= 2 * m;
return this._xpi(this._Tq(kk, m));
},
_xTX2argz(tier) {
const a = this.randInt(1, 5); const A = a === 1 ? '' : String(a);
const r2 = '\\frac{\\sqrt{2}}{2}'; const r3 = '\\frac{\\sqrt{3}}{2}'; const h = '\\frac{1}{2}';
const cases = [
[String(a), 0, 1, String(a), '1', '0'], [`-${a}`, 1, 1, String(a), '-1', '0'],
[`${A}i`, 1, 2, String(a), '0', '1'], [`-${A}i`, -1, 2, String(a), '0', '-1'],
[this._TGSX_cplx(a, a), 1, 4, `${A}\\sqrt{2}`, r2, r2], [this._TGSX_cplx(a, -a), -1, 4, `${A}\\sqrt{2}`, r2, `-${r2}`],
[this._TGSX_cplx(-a, a), 3, 4, `${A}\\sqrt{2}`, `-${r2}`, r2], [this._TGSX_cplx(-a, -a), -3, 4, `${A}\\sqrt{2}`, `-${r2}`, `-${r2}`],
[`${A}\\sqrt{3} + ${A}i`, 1, 6, String(2 * a), r3, h], [`${a} + ${A}\\sqrt{3}i`, 1, 3, String(2 * a), h, r3],
[`-${A}\\sqrt{3} + ${A}i`, 5, 6, String(2 * a), `-${r3}`, h], [`${a} - ${A}\\sqrt{3}i`, -1, 3, String(2 * a), h, `-${r3}`]
];
const [z, k, m, mod, co, si] = this.randChoice(cases);
const th = this._TGSX_angle(k, m);
return this.makeExact('TX2', tier, 'Argument d\'un nombre complexe',
'Déterminer un argument d\'un nombre complexe',
`Déterminer l'argument $\\theta \\in ]-\\pi ; \\pi]$ du nombre complexe $z = ${z}$.`,
this._xTX2arg(k, m),
'Calcule $|z|$, puis cherche $\\theta$ tel que $\\cos\\theta = \\frac{\\mathrm{Re}(z)}{|z|}$ et $\\sin\\theta = \\frac{\\mathrm{Im}(z)}{|z|}$.',
`$|z| = ${mod}$ ; le signe de la partie réelle et celui de la partie imaginaire indiquent le quadrant.`,
`$|z| = ${mod}$, donc $\\cos\\theta = ${co}$ et $\\sin\\theta = ${si}$. L'unique réel de $]-\\pi ; \\pi]$ qui convient est $\\theta = ${th}$.`,
{ instruction: 'Saisir θ en radians (touche π ou « pi »), par exemple -3π/4.' });
},
_xTX2conj(tier) {
const r = this.randInt(2, 6); const m = this.randChoice([2, 3, 4, 6]);
let k;
do { k = this.randInt(-m + 1, m - 1); } while (k === 0 || this.gcd(Math.abs(k), m) !== 1);
const op = this.randInt(0, 2);
const [K, M] = op === 0 ? [-k, m] : op === 1 ? [k + m, m] : [2 * k + m, 2 * m];
const expo = (kk, mm) => { const t = this._TGSX_angle(kk, mm); return t === '0' ? `${r}` : `${r}e^{${t.startsWith('-') ? `-i${t.slice(1)}` : `i${t}`}}`; };
const w = ['\\overline{z}', '-z', 'iz'][op];
let kk = ((K % (2 * M)) + 2 * M) % (2 * M); if (kk > M) kk -= 2 * M;
const q = this._Tq(kk, M);
const th = this._TGSX_angle(k, m);
const why = [
`$\\overline{re^{i\\theta}} = re^{-i\\theta}$, donc $\\overline{z} = ${r}e^{-i\\left(${th}\\right)}$`,
`$-1 = e^{i\\pi}$, donc $-z = e^{i\\pi} \\times ${expo(k, m)} = ${r}e^{i\\left(${th} + \\pi\\right)}$`,
`$i = e^{i\\frac{\\pi}{2}}$, donc $iz = e^{i\\frac{\\pi}{2}} \\times ${expo(k, m)} = ${r}e^{i\\left(${th} + \\frac{\\pi}{2}\\right)}$`
][op];
const qq = this.makeExact('TX2', tier, 'Conjugué, opposé et produit par $i$ en forme exponentielle',
'Calculer dans la forme exponentielle',
`Soit $z = ${expo(k, m)}$. Écrire $${w}$ sous forme exponentielle.`,
`(${r};${q})`,
['Utilise $\\overline{re^{i\\theta}} = re^{-i\\theta}$.', 'Écris $-1$ sous forme exponentielle : $-1 = e^{i\\pi}$.', 'Écris $i$ sous forme exponentielle : $i = e^{i\\frac{\\pi}{2}}$.'][op] + ' Le module ne change pas.',
`${why}.`,
`${why}, puis on ramène l'argument dans $]-\\pi ; \\pi]$ : $${w} = ${expo(K, M)}$.`,
{ instruction: 'On écrit le résultat $re^{i\\theta}$ avec $r > 0$ et $\\theta \\in ]-\\pi ; \\pi]$ : saisir le couple (r ; θ), par exemple (2;-π/3) (touche π ou « pi »), ou le couple (r ; θ/π), en fractions si besoin.' });
qq.acceptedAnswers = [`(${r};${this._xpi(q)})`];
return qq;
},
_xTX2angle(tier) {
const W = [[0, 1, 1, 2], [0, -1, -1, 2], [1, 1, 1, 4], [1, -1, -1, 4], [-1, 1, 3, 4], [-1, -1, -3, 4], [0, 2, 1, 2], [0, -2, -1, 2], [2, 2, 1, 4], [-2, 2, 3, 4]];
const [wr, wi, k, m] = this.randChoice(W);
const A = [this.randInt(-4, 4), this.randInt(-4, 4)];
let d;
do { d = [this.randInt(-3, 3), this.randInt(-3, 3)]; } while (d[0] === 0 && d[1] === 0);
const e = [wr * d[0] - wi * d[1], wr * d[1] + wi * d[0]];
const B = [A[0] + d[0], A[1] + d[1]]; const C = [A[0] + e[0], A[1] + e[1]];
const Z = (P) => this._TGSX_cplx(P[0], P[1]) || '0';
const w = this._TGSX_cplx(wr, wi);
const th = this._TGSX_angle(k, m);
return this.makeExact('TX2', tier, 'Angle orienté et nombres complexes',
'Utiliser l\'argument de $\\frac{c - a}{b - a}$',
`Dans le plan complexe, les points $A$, $B$ et $C$ ont pour affixes $a = ${Z(A)}$, $b = ${Z(B)}$ et $c = ${Z(C)}$. Déterminer une mesure, dans $]-\\pi ; \\pi]$, de l'angle orienté $\\left(\\overrightarrow{AB}, \\overrightarrow{AC}\\right)$.`,
this._xTX2arg(k, m),
'Une mesure de $\\left(\\overrightarrow{AB}, \\overrightarrow{AC}\\right)$ est un argument de $\\frac{c - a}{b - a}$.',
`$c - a = ${Z(e)}$ et $b - a = ${Z(d)}$ : calcule le quotient (vérifie-le en multipliant).`,
`$c - a = ${Z(e)}$ et $b - a = ${Z(d)}$. On vérifie que $(${w})(${Z(d)}) = ${Z(e)}$, donc $\\frac{c - a}{b - a} = ${w}$, dont un argument est $${th}$. Ainsi $\\left(\\overrightarrow{AB}, \\overrightarrow{AC}\\right) = ${th}$ (modulo $2\\pi$).`,
{ instruction: 'Saisir la mesure en radians (touche π ou « pi »), par exemple -π/2.' });
},
_xpi(k) {
const m = String(k).match(/^(-?)(\d+)(?:\/(\d+))?$/);
if (!m) return null;
if (m[2] === '0') return '0';
return `${m[1]}${m[2] === '1' ? '' : m[2]}π${m[3] ? '/' + m[3] : ''}`;
},
_xsq(k, m) {
if (m === 1 || k === 0) return String(k);
return `${k === 1 ? '' : k === -1 ? '-' : k}√${m}`;
},
_TGSX_sqrt(n) {
if (n === 0) return '0';
let k = 1; let m = n;
for (let d = 2; d * d <= m; d++) { while (m % (d * d) === 0) { m /= d * d; k *= d; } }
if (m === 1) return String(k);
return (k === 1 ? '' : k) + `\\sqrt{${m}}`;
},
_TGSX_cplx(a, b) {
return this.poly([[a, ''], [b, 'i']]);
},
_TGSX_angle(k, m) {
const g = this.gcd(k, m); k /= g; m /= g;
if (m < 0) { k = -k; m = -m; }
k = ((k % (2 * m)) + 2 * m) % (2 * m);
if (k > m) k -= 2 * m;
const g2 = this.gcd(k, m); k /= g2; m /= g2;
if (k === 0) return '0';
if (m === 1) return k === 1 ? '\\pi' : '-\\pi';
const ak = Math.abs(k);
return (k < 0 ? '-' : '') + `\\frac{${ak === 1 ? '' : ak}\\pi}{${m}}`;
},
gen_TX2(tier) {
const xq = this._lyX('TX2', tier, [2, 2, 3, 2][tier - 1]); if (xq) return xq;
const C = (a, b) => this._TGSX_cplx(a, b);
const ang = (k, m) => this._TGSX_angle(k, m);
const EI = 'On écrit le résultat $re^{i\\theta}$ avec $r > 0$ et $\\theta \\in ]-\\pi ; \\pi]$ : saisir le couple (r ; θ), par exemple (2;-π/3) (touche π ou « pi »), ou le couple (r ; θ/π), en fractions si besoin.';
const EIacc = (r, th) => [`(${r};${this._xpi(th)})`];
const argPi = (k, m) => { let kk = ((k % (2 * m)) + 2 * m) % (2 * m); if (kk > m) kk -= 2 * m; return this._Tq(kk, m); };
const expo = (r, k, m) => {
const t = ang(k, m);
const rs = r === '1' || r === 1 ? '' : String(r);
if (t === '0') return rs || '1';
const arg = t.startsWith('-') ? `-i${t.slice(1)}` : `i${t}`;
return `${rs}e^{${arg}}`;
};
const exact = (lam, s, n, q) => {
if (n === 0 || s === 0) return 0;
const a = lam * s * n;
if (q === 1) return this.frac(a, 2);
if (a % 2 === 0) { const b = a / 2; return (b === 1 ? '' : b === -1 ? '-' : String(b)) + `\\sqrt{${q}}`; }
return (a < 0 ? '-' : '') + `\\frac{${Math.abs(a) === 1 ? '' : Math.abs(a)}\\sqrt{${q}}}{2}`;
};
const trig = (k, m) => {
const t = (k / m) * Math.PI;
const enc = (v) => {
const c = [[0, 1], [1, 1], [1, 2], [1, 3], [2, 1]].find(([n, q]) => Math.abs(Math.abs(v) - n * Math.sqrt(q) / 2) < 1e-9);
return [Math.sign(Math.round(v * 1e9)), c[0], c[1]];
};
return [enc(Math.cos(t)), enc(Math.sin(t))];
};
const remarkable = () => {
const m = this.randChoice([2, 3, 4, 6]);
let k;
do { k = this.randInt(-m + 1, m - 1); } while (k === 0 || this.gcd(k, m) !== 1);
return [k, m];
};
if (tier === 1) {
if (this.randInt(0, 1) === 0) {
const T = this.randChoice([[3, 4], [5, 12], [6, 8], [8, 15], [1, 1], [1, 2], [2, 3], [1, 3], [2, 2], [3, 3], [2, 4], [1, 7], [4, 4], [2, 5]]);
const a = T[0] * this.randChoice([-1, 1]); const b = T[1] * this.randChoice([-1, 1]);
const [x, y] = this.randInt(0, 1) ? [a, b] : [b, a];
const m2 = x * x + y * y;
const r = this._TGSX_sqrt(m2);
let kq = 1; let mq = m2;
for (let dd = 2; dd * dd <= mq; dd++) while (mq % (dd * dd) === 0) { mq /= dd * dd; kq *= dd; }
const qMod = this.makeMcq('TX2', 1, 'Module d\'un nombre complexe',
"Calculer $|a + ib| = \\sqrt{a^2 + b^2}$",
`Calculer le module du nombre complexe $z = ${C(x, y)}$.`,
`$|z| = ${r}$`,
[`$|z| = ${m2}$`, `$|z| = ${Math.abs(x) + Math.abs(y)}$`, `$|z| = ${this._TGSX_sqrt(Math.abs(x * x - y * y) || 3)}$`, `$|z| = ${this._TGSX_sqrt(m2 + 1)}$`, `$|z| = ${this._TGSX_sqrt(m2 + 2)}$`],
"$|a + ib| = \\sqrt{a^2 + b^2}$.",
"Simplifie la racine carrée si possible.",
`$|z| = \\sqrt{${this.paren(x)}^2 + ${this.paren(y)}^2} = \\sqrt{${m2}}${r === `\\sqrt{${m2}}` ? '' : ' = ' + r}$.`
);
return mq === 1 ? qMod : this._Tx(qMod, [kq, mq], 'On écrit $|z| = k\\sqrt{m}$ avec $k$, $m$ entiers et $m$ le plus petit possible : saisir $k\\sqrt{m}$, par exemple 3√2 (touche √ ou « sqrt »), ou le couple (k ; m).', [this._xsq(kq, mq)]);
}
const r = this.randInt(1, 6);
const [k, m] = remarkable();
const [c, s] = trig(k, m);
const Z = (cc, ss) => `$z = ${this.poly([[exact(r, ...cc), ''], [exact(r, ...ss), 'i']])}$`;
const neg = (v) => [-v[0], v[1], v[2]];
const ans = Z(c, s);
const cands = [Z(s, c), Z(neg(c), s), Z(c, neg(s)), Z(neg(c), neg(s)), Z([1, 2, 1], s), Z(c, [1, 2, 1])].filter((x) => x !== ans);
const t = ang(k, m);
return this.makeMcq('TX2', 1, 'De la forme exponentielle à la forme algébrique',
"Utiliser $re^{i\\theta} = r\\cos\\theta + ir\\sin\\theta$",
`Écrire sous forme algébrique $z = ${expo(r, k, m)}$.`,
ans, cands,
"$re^{i\\theta} = r(\\cos\\theta + i\\sin\\theta)$.",
`Utilise les valeurs remarquables de $\\cos\\left(${t}\\right)$ et $\\sin\\left(${t}\\right)$.`,
`$z = ${r === 1 ? '' : r}\\left(\\cos\\left(${t}\\right) + i\\sin\\left(${t}\\right)\\right) = ${ans.slice(5, -1)}$.`
);
}
if (tier === 2) {
const [k, m] = remarkable();
const [c, s] = trig(k, m);
const lam = this.randInt(1, 4);
const R = m === 4 ? lam * Math.SQRT2 : (m === 2 ? lam : 2 * lam);
const rr = m === 4 ? (lam === 1 ? '\\sqrt{2}' : `${lam}\\sqrt{2}`) : String(m === 2 ? lam : 2 * lam);
const val = (v) => exact(m === 4 ? lam * 2 : (m === 2 ? lam : 2 * lam), v[0], v[1], v[2]);
const coord = (v) => (m === 4 ? (v[0] * lam) : val(v));
const z = this.poly([[coord(c), ''], [coord(s), 'i']]);
void R;
if (this.randInt(0, 2) === 0) {
const cosSin = (th) => `\\cos\\left(${th}\\right) + i\\sin\\left(${th}\\right)`;
const sinCos = (th) => `\\sin\\left(${th}\\right) + i\\cos\\left(${th}\\right)`;
const wrap = (r, inner) => (r === '1' ? `$z = ${inner}$` : `$z = ${r}\\left(${inner}\\right)$`);
const T = (r, kk) => wrap(r, cosSin(ang(kk, m)));
const ansT = T(rr, k);
const sameAngle = (kk) => ((kk - k) % (2 * m) + 2 * m) % (2 * m) === 0;
const candsT = [-k, k + m, m - k].filter((kk) => !sameAngle(kk)).map((kk) => T(rr, kk));
candsT.push(T(m === 4 ? String(2 * lam) : (m === 2 ? String(lam + 1) : String(lam)), k));
if (c.join() !== s.join()) candsT.push(wrap(rr, sinCos(ang(k, m))));
const qT = this.makeMcq('TX2', 2, 'Forme trigonométrique d\'un nombre complexe',
"Déterminer le module et un argument, puis écrire $z = r(\\cos\\theta + i\\sin\\theta)$",
`Écrire sous forme trigonométrique le nombre complexe $z = ${z}$.`,
ansT, candsT,
"Calcule $|z|$, puis factorise $z$ par $|z|$ : $z = |z|\\left(\\frac{a}{|z|} + i\\frac{b}{|z|}\\right)$.",
"Reconnais $\\cos\\theta$ et $\\sin\\theta$ parmi les valeurs remarquables, en tenant compte de leurs signes.",
`$|z| = ${rr}$, puis $\\cos\\theta = ${exact(1, ...c) === 0 ? '0' : exact(1, ...c)}$ et $\\sin\\theta = ${exact(1, ...s) === 0 ? '0' : exact(1, ...s)}$, donc $\\theta = ${ang(k, m)}$ (modulo $2\\pi$). Ainsi ${ansT}.`
);
const EIT = 'On écrit le résultat $r(\\cos\\theta + i\\sin\\theta)$ avec $r > 0$ et $\\theta \\in ]-\\pi ; \\pi]$ : saisir le couple (r ; θ), par exemple (2;-π/3) (touche π ou « pi »), ou le couple (r ; θ/π), en fractions si besoin.';
return m === 4 ? qT : this._Tx(qT, [m === 2 ? lam : 2 * lam, argPi(k, m)], EIT, EIacc(m === 2 ? lam : 2 * lam, argPi(k, m)));
}
const A = (r, kk, mm) => `$z = ${expo(r, kk, mm)}$`;
const ans = A(rr, k, m);
const cands = [A(rr, -k, m), A(rr, m - k, m), A(rr, k + m, m), A(m === 4 ? 2 * lam : lam * 4, k, m), A(rr, 2 * k + (k % 2 === 0 ? 1 : 0), 2 * m)].filter((x) => x !== ans);
const q2 = this.makeMcq('TX2', 2, 'Forme exponentielle d\'un nombre complexe',
"Déterminer le module et un argument",
`Écrire sous forme exponentielle le nombre complexe $z = ${z}$.`,
ans, cands,
"Calcule $|z|$, puis cherche $\\theta$ tel que $\\cos\\theta = \\frac{a}{|z|}$ et $\\sin\\theta = \\frac{b}{|z|}$.",
"Repère le quadrant grâce aux signes de la partie réelle et de la partie imaginaire.",
`$|z| = ${rr}$, puis $\\cos\\theta = ${exact(1, ...c) === 0 ? '0' : exact(1, ...c)}$ et $\\sin\\theta = ${exact(1, ...s) === 0 ? '0' : exact(1, ...s)}$, donc $\\theta = ${ang(k, m)}$ (modulo $2\\pi$). Ainsi ${ans}.`
);
return m === 4 ? q2 : this._Tx(q2, [m === 2 ? lam : 2 * lam, argPi(k, m)], EI, EIacc(m === 2 ? lam : 2 * lam, argPi(k, m)));
}
if (tier === 3) {
const ms = [2, 3, 4, 6];
if (this.randInt(0, 1) === 0) {
const m = this.randChoice(ms); let k;
do { k = this.randInt(-m + 1, m); } while (k === 0);
const r = this.randChoice([1, 1, 2, 3]);
let n;
do { n = this.randInt(2, r === 3 ? 4 : 6); } while ((n * k) % (2 * m) === 0);
const base = expo(r, k, m);
const A = (R, kk, mm) => `$z^{${n}} = ${expo(R, kk, mm)}$`;
const ans = A(r ** n, n * k, m);
const cands = [A(r * n, n * k, m), A(r ** n, k, m), A(r ** n, n * k + m, m), A(r ** n, k + n, m), A(r ** n, -n * k, m), A(r ** n + 1, n * k, m)].filter((x) => x !== ans && !/= \d+\$$/.test(x));
return this._Tx(this.makeMcq('TX2', 3, 'Puissance d\'un nombre complexe (formule de Moivre)',
"Appliquer $(re^{i\\theta})^n = r^n e^{in\\theta}$",
`On pose $z = ${base}$. Écrire $z^{${n}}$ sous forme exponentielle, avec un argument dans $]-\\pi ; \\pi]$.`,
ans, cands,
"$(re^{i\\theta})^n = r^n e^{in\\theta}$.",
"Ramène l'argument dans $]-\\pi ; \\pi]$ en retirant un multiple de $2\\pi$.",
`$z^{${n}} = ${r === 1 ? '' : r + '^{' + n + '}'}e^{i \\times ${n} \\times ${ang(k, m) === '\\pi' ? '\\pi' : '\\left(' + ang(k, m) + '\\right)'}}$, et $${n} \\times ${ang(k, m) === '\\pi' ? '\\pi' : '\\left(' + ang(k, m) + '\\right)'} \\equiv ${ang(n * k, m)} \\pmod{2\\pi}$. Donc ${ans}.`.replace(/\$z\^\{(\d+)\} = /, '$z^{$1} = ')
), [r ** n, argPi(n * k, m)], EI, EIacc(r ** n, argPi(n * k, m)));
}
const m1 = this.randChoice(ms); const m2 = this.randChoice(ms);
const k1 = this.randNonZero(-m1 + 1, m1 - 1) || 1; const k2 = this.randNonZero(-m2 + 1, m2 - 1) || 1;
const r1 = this.randInt(1, 5); const r2 = this.randInt(1, 5);
const div = this.randInt(0, 1) === 1;
const L = this.lcm(m1, m2);
const kk1 = k1 * (L / m1); const kk2 = k2 * (L / m2);
const kr = div ? kk1 - kk2 : kk1 + kk2;
const modS = div ? this.frac(r1, r2) : String(r1 * r2);
const A = (R, kk) => `$${div ? '\\frac{z_1}{z_2}' : 'z_1 z_2'} = ${expo(R, kk, L)}$`;
const ans = A(modS, kr);
const cands = [A(modS, div ? kk1 + kk2 : kk1 - kk2), A(div ? String(r1 * r2) : String(r1 + r2), kr), A(modS, div ? kk2 - kk1 : kk1 * kk2), A(div ? this.frac(r2, r1) : String(r1 * r2 + 1), kr), A(modS, kr + L), A(div ? this.frac(r1 + 1, r2) : String(2 * r1 * r2), kr), A(div ? this.frac(3 * r1, r2) : String(r1 * r2 + 2), kr), A(div ? this.frac(r1 + 2, r2) : String(3 * r1 * r2), kr)].filter((x) => x !== ans);
return this._Tx(this.makeMcq('TX2', 3, div ? 'Quotient en forme exponentielle' : 'Produit en forme exponentielle',
"Multiplier les modules, additionner les arguments",
`On pose $z_1 = ${expo(r1, k1, m1)}$ et $z_2 = ${expo(r2, k2, m2)}$. Écrire $${div ? '\\frac{z_1}{z_2}' : 'z_1 z_2'}$ sous forme exponentielle (argument dans $]-\\pi ; \\pi]$).`,
ans, cands,
div ? "$\\frac{re^{i\\alpha}}{r'e^{i\\beta}} = \\frac{r}{r'}e^{i(\\alpha - \\beta)}$." : "$re^{i\\alpha} \\times r'e^{i\\beta} = rr'e^{i(\\alpha + \\beta)}$.",
"Mets les arguments au même dénominateur.",
`Module : $${div ? `\\frac{|z_1|}{|z_2|} = ${modS}` : `${r1} \\times ${r2} = ${modS}`}$. Argument : $${ang(k1, m1)} ${div ? '-' : '+'} ${/^-/.test(ang(k2, m2)) ? '\\left(' + ang(k2, m2) + '\\right)' : ang(k2, m2)} \\equiv ${ang(kr, L)} \\pmod{2\\pi}$. Donc ${ans}.`
), [div ? this._Tq(r1, r2) : r1 * r2, argPi(kr, L)], EI, EIacc(div ? this._Tq(r1, r2) : r1 * r2, argPi(kr, L)));
}
if (Math.random() < 0.45) {
const A0 = [this.randInt(-4, 4), this.randInt(-4, 4)];
let w0;
do { w0 = [this.randInt(-4, 4), this.randInt(-4, 4)]; } while (w0[0] === 0 && w0[1] === 0);
const B0 = [A0[0] + w0[0], A0[1] + w0[1]];
const s = this.randChoice([1, -1]);
const AC0 = [-s * w0[1], s * w0[0]];
const C0 = [A0[0] + AC0[0], A0[1] + AC0[1]];
const Z = (P) => `$z_C = ${C(P[0], P[1])}$`;
const ans = Z(C0);
return this._Tx(this.makeMcq('TX2', 4, 'Construction d\'un triangle rectangle isocèle',
'Traduire une rotation d\'angle $\\pm\\frac{\\pi}{2}$ par une multiplication par $\\pm i$',
`Dans le plan complexe, on donne les points $A$ et $B$ d'affixes $z_A = ${C(A0[0], A0[1])}$ et $z_B = ${C(B0[0], B0[1])}$. Déterminer l'affixe $z_C$ du point $C$ tel que $AC = AB$ et $(\\overrightarrow{AB}, \\overrightarrow{AC}) = ${s > 0 ? '' : '-'}\\frac{\\pi}{2}$ (le triangle $ABC$ est alors rectangle isocèle en $A$).`,
ans,
[[A0[0] - AC0[0], A0[1] - AC0[1]], [B0[0] + AC0[0], B0[1] + AC0[1]], [A0[0] + AC0[1], A0[1] + AC0[0]], [AC0[0], AC0[1]]]
.filter((P) => P[0] !== C0[0] || P[1] !== C0[1]).map(Z).filter((o, i, arr) => arr.indexOf(o) === i),
`Les conditions signifient que $\\frac{z_C - z_A}{z_B - z_A} = e^{${s > 0 ? '' : '-'}i\\frac{\\pi}{2}} = ${s > 0 ? 'i' : '-i'}$.`,
`Calcule $z_B - z_A$, multiplie par $${s > 0 ? 'i' : '-i'}$, puis ajoute $z_A$.`,
`$z_B - z_A = ${C(w0[0], w0[1])}$ et $z_C - z_A = ${s > 0 ? 'i' : '-i'}(${C(w0[0], w0[1])}) = ${C(AC0[0], AC0[1])}$, donc ${ans}.`
), C0, 'Écrire le résultat sous la forme $a + ib$ ($a$ et $b$ réels) et saisir le couple (a ; b).');
}
const zA = [this.randInt(-4, 4), this.randInt(-4, 4)];
let w;
do { w = [this.randInt(-3, 3), this.randInt(-3, 3)]; } while (w[0] === 0 && w[1] === 0);
const kind = this.randChoice(['rectiso', 'rect', 'align', 'iso']);
let q;
let AC;
if (kind === 'rectiso') { q = [0, this.randChoice([-1, 1])]; }
else if (kind === 'rect') { q = [0, this.randChoice([-3, -2, 2, 3])]; }
else if (kind === 'align') { q = [this.randChoice([-2, -1, 2, 3]), 0]; }
if (kind === 'iso') {
const [a, b] = this.randChoice([[3, 4], [4, 3], [3, -4], [4, -3]]);
w = [5 * w[0], 5 * w[1]];
const ww = [w[0] / 5, w[1] / 5];
AC = [ww[0] * a - ww[1] * b, ww[0] * b + ww[1] * a];
q = [a, b];
} else {
AC = [w[0] * q[0] - w[1] * q[1], w[0] * q[1] + w[1] * q[0]];
}
const zB = [zA[0] + w[0], zA[1] + w[1]];
const zC = [zA[0] + AC[0], zA[1] + AC[1]];
const qs = kind === 'iso' ? this.poly([[`\\frac{${q[0]}}{5}`, ''], [q[1] < 0 ? `-\\frac{${-q[1]}}{5}` : `\\frac{${q[1]}}{5}`, 'i']]) : C(q[0], q[1]);
const L = {
rectiso: 'Le triangle $ABC$ est rectangle isocèle en $A$',
rect: 'Le triangle $ABC$ est rectangle en $A$, mais pas isocèle',
align: 'Les points $A$, $B$ et $C$ sont alignés',
iso: 'Le triangle $ABC$ est isocèle en $A$, mais pas rectangle'
};
const just = {
rectiso: `$|q| = 1$ donc $AC = AB$, et $q$ est imaginaire pur donc $(\\overrightarrow{AB}, \\overrightarrow{AC}) = \\pm\\frac{\\pi}{2}$`,
rect: `$q$ est imaginaire pur donc $(\\overrightarrow{AB}, \\overrightarrow{AC}) = \\pm\\frac{\\pi}{2}$, mais $|q| = ${Math.abs(q[1])} \\neq 1$ donc $AC \\neq AB$`,
align: `$q$ est réel donc $\\overrightarrow{AC}$ et $\\overrightarrow{AB}$ sont colinéaires`,
iso: `$|q| = \\sqrt{\\frac{9}{25} + \\frac{16}{25}} = 1$ donc $AC = AB$, mais $q$ n'est pas imaginaire pur`
};
return this.makeMcq('TX2', 4, 'Nature d\'un triangle avec les nombres complexes',
"Interpréter module et argument de $\\frac{z_C - z_A}{z_B - z_A}$",
`Dans le plan complexe, on considère les points $A$, $B$, $C$ d'affixes $z_A = ${C(zA[0], zA[1])}$, $z_B = ${C(zB[0], zB[1])}$ et $z_C = ${C(zC[0], zC[1])}$. En calculant $q = \\frac{z_C - z_A}{z_B - z_A}$, déterminer la nature de la figure $ABC$.`,
L[kind], Object.keys(L).filter((x) => x !== kind).map((x) => L[x]),
"$\\left|\\frac{z_C - z_A}{z_B - z_A}\\right| = \\frac{AC}{AB}$ et $\\arg\\left(\\frac{z_C - z_A}{z_B - z_A}\\right) = (\\overrightarrow{AB}, \\overrightarrow{AC})$.",
`$z_B - z_A = ${C(w[0], w[1])}$ et $z_C - z_A = ${C(AC[0], AC[1])}$.`,
`$q = \\frac{${C(AC[0], AC[1]).replace(/^(-?\d+)$/, '($1)')}}{${C(w[0], w[1]).replace(/^(-?\d+)$/, '($1)')}} = ${qs}$ : ${just[kind]}. ${L[kind]}.`
);
}
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
TX2: { 1: ['_xTX2argz'], 2: ['_xTX2conj'], 4: ['_xTX2angle'] }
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
erreur_TX2() {
const r = rnd(2, 4), n = rnd(3, 4), k = pick(n === 3 ? [5, 7, 8] : [5, 7, 9]), cas = r ** n < 200 ? rnd(1, 3) : rnd(1, 2);
if (cas === 1) {
return {
type: 'relations', sujet: 'puissance d\'un complexe', intro: `Soit $z = ${r}e^{i\\frac{\\pi}{${k}}}$. ${nom()} écrit $z^{${n}}$ sous forme exponentielle.`, fausse: 1,
lignes: [{ t: `Le module de $z^{${n}}$ est $${r} \\times ${n} = ${n * r}$.`, c: `${n * r} = ${r}^${n}` }, { t: `Un argument de $z^{${n}}$ est $${n} \\times \\dfrac{\\pi}{${k}} = \\dfrac{${n}\\pi}{${k}}$.`, c: `${n}*pi/${k} = ${n}*pi/${k}` }, { t: `$z^{${n}} = ${n * r}e^{i\\frac{${n}\\pi}{${k}}}$`, c: `${n * r} = ${r}^${n}` }],
pourquoi: 'Les arguments s\'ajoutent, mais les modules se **multiplient** : le module d\'une puissance est la puissance du module.',
correction: `Le module est $${r}^{${n}} = ${r ** n}$, donc $z^{${n}} = ${r ** n}e^{i\\frac{${n}\\pi}{${k}}}$.`,
demande: `Quel est le module de $z^{${n}}$ ?`, reponse: r ** n, cible: `${r}^${n}`,
indice: 'Commence par calculer $z^2 = z \\times z$.', indice2: '$|zz\'| = |z| \\times |z\'|$ et $\\arg(zz\') = \\arg(z) + \\arg(z\')$.'
};
}
if (cas === 3) {
return {
type: 'relations', sujet: 'puissance d\'un complexe', intro: `Soit $z = ${r}e^{i\\frac{\\pi}{${k}}}$. ${nom()} étudie $z^{${n}}$, puis cherche le module de $z^{${2 * n}}$.`, fausse: 3,
lignes: [{ t: `Un argument de $z^{${n}}$ est $${n} \\times \\dfrac{\\pi}{${k}} = \\dfrac{${n}\\pi}{${k}}$.`, c: `${n}*pi/${k} = ${n}*pi/${k}` }, { t: `Le module de $z^{${n}}$ est $${r}^{${n}} = ${r ** n}$.`, c: `${r ** n} = ${r}^${n}` }, { t: `Le module de $z^{${2 * n}}$ est $2 \\times ${r ** n} = ${2 * r ** n}$.`, c: `${2 * r ** n} = ${r}^${2 * n}` }],
pourquoi: `$z^{${2 * n}} = z^{${n}} \\times z^{${n}}$ : le module n'est pas doublé, il est **élevé au carré**.`,
correction: `Le module est $${r ** n}^2 = ${r ** (2 * n)}$.`,
demande: `Quel est le module de $z^{${2 * n}}$ ?`, reponse: r ** (2 * n), cible: `${r}^${2 * n}`,
indice: 'Vérifie les trois lignes une par une, sans te fier au résultat précédent.', indice2: `Écris $z^{${2 * n}}$ comme un produit de deux facteurs égaux à $z^{${n}}$.`
};
}
return {
type: 'relations', sujet: 'puissance d\'un complexe', intro: `Soit $z = ${r}e^{i\\frac{\\pi}{${k}}}$. ${nom()} écrit $z^{${n}}$ sous forme exponentielle.`, fausse: 2,
lignes: [{ t: `Un argument de $z^{${n}}$ est $${n} \\times \\dfrac{\\pi}{${k}} = \\dfrac{${n}\\pi}{${k}}$.`, c: `${n}*pi/${k} = ${n}*pi/${k}` }, { t: `Le module de $z^{${n}}$ est $${n} \\times ${r} = ${n * r}$.`, c: `${n * r} = ${r}^${n}` }, { t: `$z^{${n}} = ${n * r}e^{i\\frac{${n}\\pi}{${k}}}$`, c: `${n * r} = ${r}^${n}` }],
pourquoi: 'Les arguments s\'ajoutent, mais les modules se **multiplient** : le module d\'une puissance est la puissance du module.',
correction: `Le module est $${r}^{${n}} = ${r ** n}$, donc $z^{${n}} = ${r ** n}e^{i\\frac{${n}\\pi}{${k}}}$.`,
demande: `Quel est le module de $z^{${n}}$ ?`, reponse: r ** n, cible: `${r}^${n}`,
indice: 'Commence par calculer $z^2 = z \\times z$.', indice2: '$|zz\'| = |z| \\times |z\'|$ et $\\arg(zz\') = \\arg(z) + \\arg(z\')$.'
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const pick = (list) => G.randChoice(list);
const R = (v) => Math.round(v * 100) / 100;
const INK = 'var(--text-main, #0f172a)';
const SOFT = 'var(--text-muted, #64748b)';
const BLUE = 'var(--primary, #2563eb)';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const dot = (x, y) => `<circle cx="${R(x)}" cy="${R(y)}" r="3.4" fill="${INK}"/>`;
const plane = (xmin, xmax, ymin, ymax, u, origine = '0') => {
const X = (x) => 16 + (x - xmin) * u, Y = (y) => 12 + (ymax - y) * u;
let body = '';
for (let x = xmin; x <= xmax; x++) body += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: 0.5 });
for (let y = ymin; y <= ymax; y++) body += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: 0.5 });
body += L(X(xmin), Y(0), X(xmax), Y(0), { w: 1.6 }) + L(X(0), Y(ymin), X(0), Y(ymax), { w: 1.6 });
body += T(X(0) - 8, Y(0) + 15, origine, { s: 12 }) + T(X(1), Y(0) + 15, '1', { s: 12 }) + T(X(0) - 9, Y(1) + 4, '1', { s: 12 });
return { X, Y, body, w: 32 + (xmax - xmin) * u, h: 24 + (ymax - ymin) * u };
};
const exo = (o) => Object.assign({ type: 'exact' }, o);
const un = { personnes: 'une personne', messages: 'un message', pièces: 'une pièce' };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
schema_TX2(tier) {
if (tier > 2) return null;
const [p, q, u] = tier === 1 ? pick([[3, 4, 24], [6, 8, 22], [5, 12, 17], [9, 12, 17], [8, 15, 15]]) : [3, 4, 24], tourne = Math.random() < 0.5, sens = () => pick([1, -1]);
const x = sens() * (tourne ? q : p), y = sens() * (tourne ? p : q), r = Math.hypot(x, y), bord = (v) => [Math.min(v, 0) - 2, Math.max(v, 0) + 2];
const { X, Y, body, w, h } = tier === 1 ? plane(...bord(x), ...bord(y), u) : plane(-5, 5, -5, 5, 24);
const cinq = (v) => [-15, -10, -5, 5, 10, 15].filter((n) => n > bord(v)[0] && n < bord(v)[1]), reperes = tier === 1 ? cinq(x).map((n) => L(X(n), Y(0) - 4, X(n), Y(0) + 4, { w: 1.6 }) + T(X(n), Y(0) + (y > 0 ? 17 : -9), String(n).replace('-', '−'), { s: 12 })).join('') + cinq(y).map((n) => L(X(0) - 4, Y(n), X(0) + 4, Y(n), { w: 1.6 }) + T(X(0) + (x > 0 ? -18 : 18), Y(n) + 4, String(n).replace('-', '−'), { s: 12 })).join('') : '';
const fig = svg(w, h, `Plan complexe quadrillé. Point M(${x} ; ${y}).${tier === 1 ? ` Graduations écrites sur les axes : ${[1, ...cinq(x), ...cinq(y)].join(', ').replace(/-/g, '−')}.` : ''}`, body + reperes + L(X(0), Y(0), X(x), Y(y), { c: BLUE }) + L(X(x), Y(0), X(x), Y(y), { d: '4 4', c: SOFT, w: 1.4 }) + L(X(0), Y(y), X(x), Y(y), { d: '4 4', c: SOFT, w: 1.4 }) + dot(X(x), Y(y)) + T(X(x) + (x > 0 ? 12 : -12), Y(y) + (y > 0 ? -5 : 14), 'M'));
if (tier === 1) {
return exo({
title: 'Module lu dans le plan complexe', skill: 'Interpréter géométriquement un module',
statement: `${fig}Le point $M$ a pour affixe $z$. Calculer $|z|$.`, answer: String(r),
hint1: 'Quelle distance le module de $z$ mesure-t-il ?', hint2: 'Lis les coordonnées de $M$, puis utilise le théorème de Pythagore.',
solution: `On lit $z = ${x} ${y < 0 ? '-' : '+'} ${Math.abs(y)}i$.\n\n$|z| = OM = \\sqrt{${x < 0 ? `(${x})` : x}^2 + ${y < 0 ? `(${y})` : y}^2} = \\sqrt{${r * r}} = ${r}$.`
});
}
const im = Math.random() < 0.5;
return exo({
title: 'Multiplier par i dans le plan complexe', skill: 'Interpréter géométriquement la multiplication par i',
statement: `${fig}Le point $M$ a pour affixe $z$. Quelle est la partie ${im ? 'imaginaire' : 'réelle'} de $iz$ ?`, answer: String(im ? x : -y),
hint1: 'Multiplier par $i$ fait tourner $M$ d\'un quart de tour autour de $O$, dans le sens direct.', hint2: 'Lis $z = a + ib$, puis développe $i(a + ib)$ avec $i^2 = -1$.',
solution: `On lit $z = ${x} ${y < 0 ? '-' : '+'} ${Math.abs(y)}i$.\n\n$iz = ${x}i ${y < 0 ? '-' : '+'} ${Math.abs(y)}i^2 = ${-y} ${x < 0 ? '-' : '+'} ${Math.abs(x)}i$ : la partie ${im ? 'imaginaire' : 'réelle'} est $${im ? x : -y}$.\n\nSur la figure, l'image de $M$ s'obtient par un quart de tour autour de $O$.`
});
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const R = (v) => Math.round(v * 100) / 100;
const nb = (v) => { const x = G.roundNum(v, 8); return Number.isInteger(x) ? G.formatThousands(x) : G.formatDecimal(x); };
const sg = (x) => (x < 0 ? `- ${nb(-x)}` : `+ ${nb(x)}`);
const ff = (n, d) => G.formatFraction(n, d);
const qa = (n, d) => G.fracAnswer(n, d);
const suite = (n, f = (i) => i) => [...Array(n).keys()].map(f);
const somme = (t) => t.map((v, i) => (i ? sg(v) : nb(v))).join(' ');
const exo = (o) => Object.assign({ type: 'exact' }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--fig-rouge, #dc2626)';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R(w)} ${R(h)}" width="${R(w)}" height="${R(h)}" style="width:100%; max-width:${R(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const dot = (x, y, r = 3.6, c = INK) => `<circle cx="${R(x)}" cy="${R(y)}" r="${r}" fill="${c}"/>`;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_TX2(tier) {
const piT = (n, d) => { const g = G.gcd(n, d), a = Math.abs(n / g), b = d / g, s = n < 0 ? '-' : ''; return n === 0 ? '0' : b === 1 ? `${s}${a === 1 ? '' : a}\\pi` : `${s}\\dfrac{${a === 1 ? '' : a}\\pi}{${b}}`; };
const piA = (n, d) => { const g = G.gcd(n, d), a = Math.abs(n / g), b = d / g; return n === 0 ? '0' : `${n < 0 ? '-' : ''}${a === 1 ? '' : a}π${b === 1 ? '' : `/${b}`}`; };
const OM = (n) => `Soit $\\omega = e^{\\frac{2i\\pi}{${n}}}$.`, cn = (k, u, v = 'x') => `\\${u}${k === 1 ? ` ${v}` : `(${k}${v})`}`;
const polygone = () => {
const n = pick([3, 4, 5, 6, 8, 9, 10, 12]), r = 84, c = 112, S = suite(n, (k) => [c + r * Math.cos(2 * Math.PI * k / n), c - r * Math.sin(2 * Math.PI * k / n)]);
const Q = pick([0, 1, 1, 2, 2, 3]), marque = Q === 1 || Q === 2, m = rnd(1, n - 1, n % 2 === 0 ? [n / 2] : []), aM = 2 * Math.PI * m / n;
const [quoi, axe, cote] = pick([['réelle', 'l\'axe des ordonnées', 1], ['réelle', 'l\'axe des ordonnées', -1], ['imaginaire', 'l\'axe des abscisses', 1], ['imaginaire', 'l\'axe des abscisses', -1]]), place = S.map(([x, y]) => Math.round(quoi === 'réelle' ? x - c : c - y)), nb = place.filter((v) => v * cote > 0).length, sur = place.filter((v) => v === 0).length;
const fig = svg(224, 224, `Cercle trigonométrique et polygone régulier inscrit. Ses sommets correspondent aux angles, en degrés : ${suite(n, (k) => 360 * k / n).join(' ; ')}.${marque ? ` Le sommet M correspond à l'angle ${360 * m / n}°.` : ''}`,
L(8, c, 216, c, { c: SOFT, w: 1 }) + L(c, 8, c, 216, { c: SOFT, w: 1 }) + `<circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="${SOFT}" stroke-width="1.6"/>` + S.map(([x, y], k) => L(x, y, ...S[(k + 1) % n], { c: BLUE, w: 2.4 })).join('') + S.map(([x, y]) => dot(x, y, 4, RED)).join('') + T(c - 9, c + 15, 'O', { s: 13 }) + T(c + r + 11, c - 6, '1', { s: 13 }) + (marque ? T(c + (r + 15) * Math.cos(aM), c - (r + 15) * Math.sin(aM) + 5, 'M', { s: 14 }) : ''));
const titre = { title: 'Racines de l\'unité et polygone régulier', skill: 'Interpréter géométriquement les racines $n$-ièmes de l\'unité' }, debut = `Les sommets du polygone régulier ci-dessous sont les images des solutions, dans $\\mathbb{C}$, de l'équation $z^{${n}} = 1$ :${fig}`, pas = `Deux sommets voisins sont séparés par un angle de $\\dfrac{2\\pi}{${n}}$`;
if (Q === 1) return exo({
...titre, statement: `${debut}On pose $\\omega = e^{\\frac{2i\\pi}{${n}}}$. Le sommet $M$ est l'image de $\\omega^k$, avec $0 \\leqslant k < ${n}$. Quelle est la valeur de $k$ ?`, answer: String(m),
hint1: 'Quel sommet est l\'image de $\\omega^0 = 1$ ? Quel sommet est l\'image de $\\omega$ ?', hint2: 'Pars du point d\'affixe $1$ et tourne dans le sens direct : chaque sommet suivant multiplie l\'affixe par $\\omega$.',
solution: `${pas}. Multiplier par $\\omega$ fait donc passer d'un sommet au suivant, dans le sens direct.\n\nLe point d'affixe $1$ est l'image de $\\omega^0$. On atteint $M$ après $${m}$ ${m > 1 ? 'pas' : 'seul pas'} : $M$ est l'image de $\\omega^{${m}}$, donc $k = ${m}$.`
});
if (Q === 2) return exo({
...titre, statement: `${debut}Quel est l'argument de l'affixe du sommet $M$ qui appartient à $[0 ; 2\\pi[$ ?\n\n*Écrire une fraction de $\\pi$ simplifiée, par exemple 3π/7.*`, answer: piA(2 * m, n),
hint1: 'Quel angle sépare deux sommets voisins, vus du centre $O$ ?', hint2: `Un tour complet mesure $2\\pi$ et contient $${n}$ angles égaux. Compte les pas du point d'affixe $1$ jusqu'à $M$, dans le sens direct.`,
solution: `${pas}.\n\nDu point d'affixe $1$ jusqu'à $M$, dans le sens direct, on compte $${m}$ pas. L'argument cherché est $${m} \\times \\dfrac{2\\pi}{${n}} = ${piT(2 * m, n)}$.`
});
if (Q === 3) return exo({
...titre, statement: `${debut}Parmi ces solutions, combien ont une partie ${quoi} strictement ${cote > 0 ? 'positive' : 'négative'} ?`, answer: String(nb),
hint1: `La partie ${quoi} d'un nombre complexe est l'${quoi === 'réelle' ? 'abscisse' : 'ordonnée'} de son image.`, hint2: `Regarde la position des sommets par rapport à ${axe}. Les points situés sur cet axe comptent-ils ?`,
solution: `La partie ${quoi} est l'${quoi === 'réelle' ? 'abscisse' : 'ordonnée'} du point. Elle est strictement ${cote > 0 ? 'positive' : 'négative'} pour les sommets situés ${quoi === 'réelle' ? (cote > 0 ? 'à droite' : 'à gauche') : cote > 0 ? 'au-dessus' : 'au-dessous'} de ${axe}.\n\n${sur > 1 ? `$${sur}$ sommets sont sur cet axe : leur partie ${quoi} est nulle, on ne les compte pas.` : sur ? `Un sommet est sur cet axe : sa partie ${quoi} est nulle, on ne le compte pas.` : 'Aucun sommet n\'est sur cet axe.'}\n\nOn compte $${nb}$ ${nb > 1 ? 'sommets, donc' : 'sommet, donc'} $${nb}$ ${nb > 1 ? 'solutions' : 'solution'}.`
});
return exo({
title: 'Racines de l\'unité et polygone régulier', skill: 'Interpréter géométriquement les racines $n$-ièmes de l\'unité',
statement: `Les sommets du polygone régulier ci-dessous sont les images des solutions, dans $\\mathbb{C}$, de l'équation $z^n = 1$ :${fig}Quelle est la valeur de $n$ ?`, answer: String(n),
hint1: 'Combien de solutions l\'équation $z^n = 1$ a-t-elle dans $\\mathbb{C}$ ?', hint2: 'Compte les sommets du polygone, sans oublier l\'image du nombre $1$.',
solution: `L'équation $z^n = 1$ a exactement $n$ solutions dans $\\mathbb{C}$ : les racines $n$-ièmes de l'unité. Leurs images sont les sommets d'un polygone régulier à $n$ côtés.\n\nLa figure compte $${n}$ sommets, donc $n = ${n}$.`
});
};
const nonReelles = () => {
const n = rnd(5, 40), pair = n % 2 === 0, r = pair ? n - 2 : n - 1;
return exo({
title: 'Nombre de racines de l\'unité', skill: 'Connaître les racines $n$-ièmes de l\'unité',
statement: `Combien l'équation $z^{${n}} = 1$ a-t-elle de solutions non réelles dans $\\mathbb{C}$ ?`, answer: String(r),
hint1: `Compte d'abord toutes les solutions dans $\\mathbb{C}$, puis les solutions réelles.`, hint2: `Les solutions réelles sont à chercher parmi $1$ et $-1$ : l'exposant est ${pair ? 'pair' : 'impair'}.`,
solution: `L'équation a $${n}$ solutions dans $\\mathbb{C}$, toutes de module $1$. Les seuls réels de module $1$ sont $1$ et $-1$.\n\n$1^{${n}} = 1$ et $(-1)^{${n}} = ${pair ? 1 : -1}$ : ${pair ? 'il y a deux solutions réelles, $1$ et $-1$' : 'la seule solution réelle est $1$'}.\n\n$${n} - ${pair ? 2 : 1} = ${r}$ : il y a $${r}$ solutions non réelles.`
});
};
const somme0 = () => {
const n = rnd(3, 12), c = rnd(-9, 9, [1, 0]), k = pick([1, 1, 2, 3]);
const s = suite(n - 1, (i) => (i ? `\\omega^${i + 1 > 9 ? `{${i + 1}}` : i + 1}` : '\\omega')), mont = n <= 5 ? s.join(' + ') : `${s[0]} + ${s[1]} + \\dots + ${s[n - 2]}`, v = c - k;
return exo({
title: 'Somme des racines de l\'unité', skill: 'Utiliser la somme des racines $n$-ièmes de l\'unité',
statement: `${OM(n)} Calculer $${c} + ${k === 1 ? mont : `${k}(${mont})`}$.`, answer: String(v),
hint1: `Les nombres $1$, $\\omega$, $\\omega^2$… sont les racines $${n}$-ièmes de l'unité. Que vaut leur somme ?`, hint2: 'Le nombre $1$ ne figure pas dans la somme de l\'énoncé : isole la somme des autres racines.',
solution: `Les racines $${n}$-ièmes de l'unité sont $1$ et les puissances de $\\omega$ de l'énoncé. Leur somme est nulle : $1 + ${mont} = 0$, donc $${mont} = -1$.\n\nLe nombre cherché est $${c} + ${k === 1 ? '' : `${k} \\times `}(-1) = ${v}$.`
});
};
const argument = () => {
const n = tier === 2 ? pick([5, 7, 8, 9, 10, 11, 12, 14, 15, 16, 18, 20]) : rnd(7, 15), sup = tier === 3, k = sup ? rnd(Math.floor(n / 2) + 1, n - 1) : rnd(2, Math.floor((n - 1) / 2)), num = sup ? 2 * (k - n) : 2 * k;
return exo({
title: 'Argument d\'une racine de l\'unité', skill: 'Placer une racine $n$-ième de l\'unité sur le cercle trigonométrique',
statement: `${OM(n)} Donner l'argument de $\\omega^{${k}}$ qui appartient à $${sup ? ']-\\pi ; \\pi]' : '[0 ; \\pi]'}$.\n\n*Écrire une fraction de $\\pi$ simplifiée, par exemple 3π/4.*`, answer: piA(num, n),
hint1: 'Quand on élève un nombre complexe à une puissance entière, son argument est multiplié par l\'exposant.', hint2: sup ? 'Le résultat obtenu est trop grand : on peut retirer $2\\pi$ sans changer le nombre complexe.' : 'Simplifie la fraction obtenue.',
solution: `$\\omega^{${k}} = e^{i\\frac{${2 * k}\\pi}{${n}}}$ : un argument est $${`\\dfrac{${2 * k}\\pi}{${n}}`}${G.gcd(2 * k, n) > 1 ? ` = ${piT(2 * k, n)}` : ''}$.\n\n${sup ? `Il est strictement supérieur à $\\pi$. On retire $2\\pi$ : $\\dfrac{${2 * k}\\pi}{${n}} - \\dfrac{${2 * n}\\pi}{${n}} = ${num % n === 0 || G.gcd(num, n) > 1 ? `-\\dfrac{${-num}\\pi}{${n}} = ` : ''}${piT(num, n)}$, qui appartient à $]-\\pi ; \\pi]$.` : 'Il appartient à $[0 ; \\pi]$.'}`
});
};
const EU = { cos: '\\cos x = \\dfrac{e^{ix} + e^{-ix}}{2}', sin: '\\sin x = \\dfrac{e^{ix} - e^{-ix}}{2i}' };
const FRACS = (n) => `\n\n*Écrire un ${n === 2 ? 'couple' : 'triplet'} de fractions irréductibles ou d'entiers, par exemple ${n === 2 ? '(1/3 ; -2)' : '(1/3 ; -2 ; 5/4)'}.*`;
const lin2 = () => {
const u = pick(['cos', 'sin']), m = pick([1, 2, 3, 4, 5, 6, 8, 10]), p = rnd(1, 3), e = u === 'cos' ? 1 : -1, X = p === 1 ? 'x' : `${p}x`;
return exo({
title: 'Linéariser un carré de cosinus ou de sinus', skill: 'Linéariser avec les formules d\'Euler',
statement: `À l'aide des formules d'Euler, linéariser l'expression $${m === 1 ? '' : m}\\${u}^2${p === 1 ? ' x' : `(${p}x)`}$ : déterminer les réels $a$ et $b$ tels que, pour tout réel $x$, elle soit égale à $a + b\\cos(${2 * p}x)$.\n\nDonner le couple $(a ; b)$.${FRACS(2)}`, answer: `(${qa(m, 2)} ; ${qa(e * m, 2)})`,
hint1: `Écris $${cn(p, u)}$ avec des exponentielles, puis développe le carré.`, hint2: `Regroupe ensuite $e^{${2 * p}ix}$ et $e^{-${2 * p}ix}$.${u === 'sin' ? ' Attention au carré de $2i$.' : ''}`,
solution: `D'après la formule d'Euler, $\\${u}^2${p === 1 ? ' x' : `(${X})`} = \\left(\\dfrac{e^{${p === 1 ? '' : p}ix} ${e > 0 ? '+' : '-'} e^{-${p === 1 ? '' : p}ix}}{${e > 0 ? '2' : '2i'}}\\right)^2 = \\dfrac{e^{${2 * p}ix} ${e > 0 ? '+' : '-'} 2 + e^{-${2 * p}ix}}{${e > 0 ? 4 : -4}}$.\n\nOr $e^{${2 * p}ix} + e^{-${2 * p}ix} = 2\\cos(${2 * p}x)$, donc $\\${u}^2${p === 1 ? ' x' : `(${X})`} = \\dfrac{1 ${e > 0 ? '+' : '-'} \\cos(${2 * p}x)}{2}$.${m > 1 ? `\n\nOn multiplie par $${m}$ : on obtient $${ff(m, 2)} ${e > 0 ? '+' : '-'} ${m === 2 ? '' : ff(m, 2)}\\cos(${2 * p}x)$.` : ''}\n\nLe couple est $\\left(${ff(m, 2)} ; ${ff(e * m, 2)}\\right)$.`
});
};
const lin3 = () => {
const u = pick(['cos', 'sin']), m = pick([1, 2, 3, 4, 5, 6, 8, 12]), e = u === 'cos' ? 1 : -1;
const dev = e > 0 ? 'e^{3ix} + 3e^{ix} + 3e^{-ix} + e^{-3ix}' : 'e^{3ix} - 3e^{ix} + 3e^{-ix} - e^{-3ix}';
return exo({
title: 'Linéariser un cube de cosinus ou de sinus', skill: 'Linéariser avec les formules d\'Euler et le binôme de Newton',
statement: `À l'aide des formules d'Euler, linéariser l'expression $${m === 1 ? '' : m}\\${u}^3 x$ : déterminer les réels $a$ et $b$ tels que, pour tout réel $x$, elle soit égale à $a\\${u}(3x) + b\\${u} x$.\n\nDonner le couple $(a ; b)$.${FRACS(2)}`, answer: `(${qa(e * m, 4)} ; ${qa(3 * m, 4)})`,
hint1: `Écris $\\${u} x$ avec des exponentielles, puis développe le cube avec la formule du binôme de Newton.`, hint2: `Regroupe les exponentielles deux par deux : celles d'exposants opposés donnent un ${u === 'cos' ? 'cosinus' : 'sinus'}.${u === 'sin' ? ' Attention au cube de $2i$.' : ''}`,
solution: `D'après la formule d'Euler, $${EU[u]}$.\n\nLa formule du binôme donne $(e^{ix} ${e > 0 ? '+' : '-'} e^{-ix})^3 = ${dev}$.\n\n${e > 0 ? 'On regroupe : cette somme vaut $2\\cos(3x) + 6\\cos x$. On divise par $2^3 = 8$ : $\\cos^3 x = \\dfrac{1}{4}\\cos(3x) + \\dfrac{3}{4}\\cos x$.' : 'On regroupe : cette somme vaut $2i\\sin(3x) - 6i\\sin x$. On divise par $(2i)^3 = -8i$ : $\\sin^3 x = -\\dfrac{1}{4}\\sin(3x) + \\dfrac{3}{4}\\sin x$.'}${m > 1 ? `\n\nOn multiplie les deux coefficients par $${m}$.` : ''}\n\nLe couple est $\\left(${ff(e * m, 4)} ; ${ff(3 * m, 4)}\\right)$.`
});
};
const lin4 = () => {
const u = pick(['cos', 'sin']), m = pick([1, 2, 3, 4, 5, 6, 8, 16]), e = u === 'cos' ? 1 : -1, s = e > 0 ? '+' : '-';
return exo({
title: 'Linéariser une puissance quatrième', skill: 'Linéariser avec les formules d\'Euler et le binôme de Newton',
statement: `À l'aide des formules d'Euler, linéariser l'expression $${m === 1 ? '' : m}\\${u}^4 x$ : déterminer les réels $a$, $b$ et $c$ tels que, pour tout réel $x$, elle soit égale à $a\\cos(4x) + b\\cos(2x) + c$.\n\nDonner le triplet $(a ; b ; c)$.${FRACS(3)}`, answer: `(${qa(m, 8)} ; ${qa(e * m, 2)} ; ${qa(3 * m, 8)})`,
hint1: `Écris $\\${u} x$ avec des exponentielles, puis développe la puissance quatrième avec le triangle de Pascal.`, hint2: 'Regroupe les exponentielles d\'exposants opposés. Le terme du milieu est une constante.',
solution: `D'après la formule d'Euler, $${EU[u]}$, et ${e > 0 ? '$2^4 = 16$' : '$(2i)^4 = 16$'}.\n\nLa formule du binôme donne $(e^{ix} ${s} e^{-ix})^4 = e^{4ix} ${s} 4e^{2ix} + 6 ${s} 4e^{-2ix} + e^{-4ix}$.\n\nOn regroupe : cette somme vaut $2\\cos(4x) ${s} 8\\cos(2x) + 6$. On divise par $16$ : $\\${u}^4 x = \\dfrac{1}{8}\\cos(4x) ${s} \\dfrac{1}{2}\\cos(2x) + \\dfrac{3}{8}$.${m > 1 ? `\n\nOn multiplie les trois coefficients par $${m}$.` : ''}\n\nLe triplet est $\\left(${ff(m, 8)} ; ${ff(e * m, 2)} ; ${ff(3 * m, 8)}\\right)$.`
});
};
const communes = () => {
const g = rnd(2, 6), [p, q] = pick([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [2, 7], [3, 7]]), a = g * p, b = g * q;
return exo({
title: 'Racines de l\'unité communes à deux équations', skill: 'Relier racines de l\'unité et diviseurs',
statement: `Combien de nombres complexes sont solutions à la fois de $z^{${a}} = 1$ et de $z^{${b}} = 1$ ?`, answer: String(g),
hint1: `Écris une solution de la première équation sous la forme $e^{\\frac{2ik\\pi}{${a}}}$. À quelle condition sur $k$ est-elle solution de la seconde ?`, hint2: `Le plus grand diviseur commun à $${a}$ et $${b}$ joue un rôle important.`,
solution: `Le plus grand diviseur commun à $${a}$ et $${b}$ est $${g}$ : $${a} = ${g} \\times ${p}$ et $${b} = ${g} \\times ${q}$.\n\nSi $z^{${g}} = 1$, alors $z^{${a}} = (z^{${g}})^{${p}} = 1$ et $z^{${b}} = (z^{${g}})^{${q}} = 1$.\n\nRéciproquement, d'après l'identité de Bézout, il existe des entiers $u$ et $v$ tels que $${a}u + ${b}v = ${g}$. Si $z$ vérifie les deux équations, alors $z^{${g}} = (z^{${a}})^u \\times (z^{${b}})^v = 1$.\n\nLes solutions communes sont donc les racines $${g}$-ièmes de l'unité : il y en a $${g}$.`
});
};
return tire(tier, { 1: [polygone, nonReelles], 2: [somme0, argument, lin2], 3: [argument, lin3], 4: [lin4, communes] });
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = G.atelier.rnd;
const pick = G.atelier.pick;
const melange = G.atelier.melange;
const tire = G.atelier.tire;
const cherche = G.atelier.cherche;
const prenom = G.atelier.prenom;
const par = G.atelier.par;
const plus = G.atelier.plus;
const fr = G.atelier.fr;
const nb = G.atelier.nb;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const ordre = G.atelier.ordre;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const cercle = G.atelierFigures.cercle;
const point = G.atelierFigures.point;
const fleche = G.atelierFigures.fleche;
const droit = G.atelierFigures.droit;
const repere = G.atelierFigures.repere;
const PI = Math.PI, abs = Math.abs, pgcd = (a, b) => abs(G.gcd(a, b)), distincts = (l) => new Set(l.map(String)).size === l.length;
const EXACT = '\n\n*Donner la valeur exacte : un entier, ou une racine comme 3√2.*', RAD = '\n\n*Écrire en radians, par exemple -5π/6.*', COUPLE = '\n\n*Écrire l\'affixe $x + iy$ sous la forme du couple (x ; y), par exemple (4 ; -7).*';
const im = (b) => (abs(b) === 1 ? 'i' : `${abs(b)}i`), sg = (b) => (b < 0 ? '-' : '+');
const cx = ([a, b]) => (!b ? `${a}` : a ? `${a} ${sg(b)} ${im(b)}` : `${b < 0 ? '-' : ''}${im(b)}`);
const moins = ([a, b]) => `z${a ? ` ${plus(-a)}` : ''}${b ? ` ${sg(-b)} ${im(b)}` : ''}`;
const som = (z, w) => [z[0] + w[0], z[1] + w[1]], dif = (z, w) => [z[0] - w[0], z[1] - w[1]], mul = (z, w) => [z[0] * w[0] - z[1] * w[1], z[0] * w[1] + z[1] * w[0]], opp = (z) => [-z[0] || 0, -z[1] || 0], n2 = (z) => z[0] * z[0] + z[1] * z[1];
const alea = (n) => cherche(() => [rnd(-n, n), rnd(-n, n)], (z) => z[0] && z[1]), S = (z) => `(${z[0]};${z[1]})`;
const rac = (n) => { let k = 1; for (let d = 2; d * d <= n; d++) while (n % (d * d) === 0) { n /= d * d; k *= d; } return [k, n]; };
const rt = ([k, m]) => (m === 1 ? `${k}` : `${k === 1 ? '' : k}√${m}`), rl = ([k, m]) => (m === 1 ? `${k}` : `${k === 1 ? '' : k}\\sqrt{${m}}`);
const pr = (k, m) => { let x = ((k % (2 * m)) + 2 * m) % (2 * m); if (x > m) x -= 2 * m; return x; };
const red = (k, m) => { const g = pgcd(k, m) || 1; return [k / g, m / g]; };
const piL = (k0, m0, f = '\\dfrac') => { const [k, m] = red(k0, m0), n = abs(k) === 1 ? '\\pi' : `${abs(k)}\\pi`; return k ? `${k < 0 ? '-' : ''}${m === 1 ? n : `${f}{${n}}{${m}}`}` : '0'; };
const piT = (k0, m0) => { const [k, m] = red(k0, m0); return k ? `${k < 0 ? '-' : ''}${abs(k) === 1 ? '' : abs(k)}π${m === 1 ? '' : `/${m}`}` : '0'; };
const ei = (k, m) => { const t = piL(k, m, '\\frac'); return t === '0' ? '1' : `e^{${t[0] === '-' ? `-i${t.slice(1)}` : `i${t}`}}`; };
const expo = (r, k, m) => (k ? `${r === 1 ? '' : r}${ei(k, m)}` : `${r}`);
const alg = (c, k, m) => {
const a = Math.cos(k * PI / m) < 0 ? -1 : 1, b = Math.sin(k * PI / m) < 0 ? -1 : 1, n = c === 1 ? '' : c, r3 = [2, 1, 4, 5].includes(abs(k)) && m === 3;
return m === 4 ? cx([a * c, b * c]) : r3 ? `${a * c} ${sg(b)} ${n}i\\sqrt{3}` : `${a < 0 ? '-' : ''}${n}\\sqrt{3} ${sg(b)} ${im(c)}`;
};
const ANGLES = [[1, 6], [1, 4], [1, 3], [2, 3], [3, 4], [5, 6]].flatMap(([k, m]) => [[k, m], [-k, m]]);
const lisse = (t) => t.replace(/\$|\s|\\left|\\right|\\,/g, '').replace(/\\([dt])frac/g, '\\frac');
const FACT = /\\frac\{((?:[^{}]|\{[^{}]*\})*)\}\{((?:[^{}]|\{[^{}]*\})*)\}|\\sqrt\{?(\d+)\}?|\\pi|\d+/g;
const val = (t) => { const v = [...t.matchAll(FACT)].reduce((s, m) => s * (m[1] !== undefined ? val(m[1]) / val(m[2]) : m[3] ? Math.sqrt(m[3]) : m[0] === '\\pi' ? PI : Number(m[0])), 1); return t[0] === '-' ? -v : v; };
const lireC = (t) => { const z = [0, 0]; (lisse(t).match(/[+-]?(?:\{[^{}]*(?:\{[^{}]*\})*[^{}]*\}|[^+-])+/g) || []).forEach((x) => { const i = /i(?!n)/.test(x) ? 1 : 0; z[i] += val(x); }); return z; };
const lireE = (s) => {
const x = lisse(s).replace(/^.*=/, ''), e = x.match(/^(.*?)e\^\{(-?)i(.*)\}$/), c = x.match(/^(.*?)\(?\\(cos|sin)\((.*?)\)\+i/);
if (e) return { r: e[1] ? val(e[1]) : 1, t: (e[2] ? -1 : 1) * val(e[3]) };
if (c) return { r: c[1] ? val(c[1]) : 1, t: c[2] === 'sin' ? PI / 2 - val(c[3]) : val(c[3]), sin: c[2] === 'sin' };
return { r: abs(val(x)), t: x[0] === '-' ? PI : 0 };
};
const tour = (t) => { let x = t % (2 * PI); if (x > PI + 1e-9) x -= 2 * PI; if (x < -PI + 1e-9) x += 2 * PI; return x; };
const memeA = (s, t) => abs(tour(s - t)) < 1e-6 || abs(abs(tour(s - t)) - 2 * PI) < 1e-6, pres = (a, b) => abs(a - b) < 1e-6;
const fra = (x) => { for (let d = 1; d <= 72; d++) if (abs(x * d - Math.round(x * d)) < 1e-6) return [Math.round(x * d), d]; return null; };
const txtE = (r, t) => { const q = fra(tour(t) / PI), R = fra(r); return q && R ? [`(${rep(...R)};${rep(...q)})`, `(${rep(...R)};${piT(...q)})`] : null; };
const polaires = (q, bon, l, angle, module) => {
if (!q.options) return l.map(([r, t, m]) => ({ a: txtE(r, t), m })).filter((x) => x.a);
return q.options.filter((_, i) => i !== q.correctIndex).map((a) => {
const e = lireE(a), f = l.find(([r, t]) => pres(r, e.r) && memeA(t, e.t));
return { a, m: e.sin ? 'Dans la forme trigonométrique, le cosinus est la partie réelle et le sinus accompagne $i$. Ici, ils sont échangés.' : f ? f[2] : pres(e.r, bon.r) ? angle : module };
});
};
const signeC = (t) => `Avec cet angle, le cosinus serait ${Math.cos(t) > 0 ? 'positif' : 'négatif'}. Est-ce le signe de la partie réelle de $z$ ?`, signeS = (t) => `Avec cet angle, le sinus serait ${Math.sin(t) > 0 ? 'positif' : 'négatif'}. Est-ce le signe de la partie imaginaire de $z$ ?`;
const TAN = 'Avec cet angle, on tombe sur le point opposé, de l\'autre côté de $O$. Le quotient $\\dfrac{b}{a}$ ne fait pas la différence : regarde les signes de $a$ et de $b$.', AXE = 'L\'image de $z$ est sur un axe. Place-la, puis mesure l\'angle à partir du demi-axe des réels positifs, dans le sens direct.';
const mauvais = (t) => (abs(Math.sin(2 * t)) < 1e-6 ? [0, PI / 2, PI, -PI / 2].filter((s) => !memeA(s, t)).map((s) => [s, AXE])
: [[-t, signeS(-t)], [PI - t, signeC(PI - t)], [PI + t, TAN], ...(abs(Math.cos(2 * t)) < 1e-6 ? [] : [[PI / 2 - t, 'As-tu échangé le cosinus et le sinus ? Le cosinus se calcule avec la partie réelle, le sinus avec la partie imaginaire.']])]);
const LIGNE = 'Refais cette ligne toi-même, sans regarder les autres. Trouves-tu vraiment un autre résultat ?';
const F2 = (a, b) => `(${rep(...a)};${rep(...b)})`;
const fautes = (q, o) => {
const s = q.statement, sans = s.replace(/<svg[^]*?<\/svg>/g, ''), z = (n = 'z') => (sans.match(new RegExp(`${n} = ([^$]*)\\$`)) || ['', '0'])[1];
const L1 = (l) => l.map(([a, m]) => ({ a, m }));
switch (q.title) {
case 'Argument d\'un nombre complexe': {
const [a, b] = lireC(z()), t = Math.atan2(b, a);
return mauvais(t).map(([x, m]) => ({ a: piT(...fra(tour(x) / PI)), m }));
}
case 'Module d\'un nombre complexe': {
const [a, b] = lireC(z()).map(abs), c = Math.round(a * a + b * b), d = Math.round(abs(a * a - b * b));
const l = [[c, 'C\'est le carré du module. Il reste à prendre la racine carrée.'], [a + b, 'Tu as additionné les deux longueurs. La distance se calcule avec le théorème de Pythagore : on ajoute les **carrés**.'], [Math.sqrt(d), 'As-tu soustrait les carrés ? Le nombre $i$ n\'entre pas dans la formule : on ajoute $a^2$ et $b^2$, tous deux positifs.']];
if (q.options) return q.options.filter((_, i) => i !== q.correctIndex).map((t) => { const v = val(lisse(t).replace(/^.*=/, '')), f = l.find(([x]) => pres(x, v)); return { a: t, m: f ? f[1] : 'Refais le calcul : $|a + ib| = \\sqrt{a^2 + b^2}$. Écris chaque carré avant d\'ajouter.' }; });
return [{ a: String(c), m: l[0][1] }, ...(pres(a + b, Math.round(a + b)) ? [{ a: String(Math.round(a + b)), m: l[1][1] }] : []), ...(d ? [{ a: [rt(rac(d)), S(rac(d))], m: l[2][1] }] : [])];
}
case 'De la forme exponentielle à la forme algébrique': {
const e = lireE(z()), b = [e.r * Math.cos(e.t), e.r * Math.sin(e.t)], pr2 = (u, v) => pres(u[0], v[0]) && pres(u[1], v[1]);
return q.options.filter((_, i) => i !== q.correctIndex).map((a) => {
const w = lireC(a.replace(/z =/, ''));
return { a, m: abs(b[0] * b[1]) < 1e-6 ? 'Place le point : son module est la distance à $O$, son argument dit sur quel demi-axe il se trouve.'
: pr2(w, [-b[0], -b[1]]) ? 'Place l\'angle sur le cercle trigonométrique. Quel est le signe de son cosinus ? Et celui de son sinus ?'
: pr2(w, [b[1], b[0]]) ? 'Les deux parties sont échangées : la partie réelle vient du cosinus, la partie imaginaire du sinus.'
: pr2(w, [-b[0], b[1]]) ? 'Dans quel quart du plan se trouve cet angle ? Relis le signe de son cosinus.' : pr2(w, [b[0], -b[1]]) ? 'Dans quel quart du plan se trouve cet angle ? Relis le signe de son sinus.'
: 'Relis les valeurs exactes du cosinus et du sinus de cet angle, avec leurs signes, puis multiplie-les par le module.' };
});
}
case 'Module lu dans le plan complexe': {
const [x, y] = (s.match(/M\((-?[−\d]+) ; (-?[−\d]+)\)/) || [0, 0, 0]).slice(1).map((v) => abs(Number(String(v).replace('−', '-'))));
return L1([[String(x + y), 'C\'est la longueur du trajet qui suit le quadrillage. Le module est la distance en ligne droite de $O$ à $M$.'], [String(x * x + y * y), 'C\'est le carré de la distance $OM$. Il reste à prendre la racine carrée.'], [[String(x), String(y)], 'C\'est la longueur d\'un seul côté du triangle rectangle. Le module est la longueur de l\'hypoténuse $[OM]$.']]);
}
case 'Nombre de racines de l\'unité': {
const n = Number(sans.match(/z\^\{(\d+)\}/)[1]);
return L1([[String(n), 'C\'est le nombre total de solutions. Certaines sont réelles : il faut les retirer.'], [[String(n - 1), String(n - 2)], 'Cherche les solutions réelles : remplace $z$ par $1$, puis par $-1$. Lesquelles conviennent avec cet exposant ?'], [['1', '2'], 'On demande les solutions qui ne sont **pas** réelles. Elles sont bien plus nombreuses.']]);
}
case 'Racines de l\'unité et polygone régulier': {
const A = ((s.match(/en degrés : ([\d ;]+)/) || [])[1] || '').split(';').map(Number), n = A.length, M = Number((s.match(/sommet M correspond à l'angle (\d+)/) || [])[1]), k = A.indexOf(M), p = sans.match(/partie (réelle|imaginaire) strictement (positive|négative)/);
const tour = (j) => { const g = o.pgcd(2 * j, n), a = 2 * j / g, b = n / g; return `${a === 1 ? '' : a}π${b === 1 ? '' : `/${b}`}`; };
if (p) {
const f = p[1] === 'réelle' ? Math.cos : Math.sin, autre = p[1] === 'réelle' ? Math.sin : Math.cos, sg = p[2] === 'positive' ? 1 : -1, c = (g, h) => String(A.filter((a) => h(g(a * Math.PI / 180) * sg)).length);
return L1([[c(f, (x) => x > -1e-9), 'As-tu compté un point situé sur l\'axe ? Sa coordonnée est nulle : elle n\'est ni strictement positive, ni strictement négative.'], [c(autre, (x) => x > 1e-9), 'La partie réelle se lit sur l\'axe horizontal, la partie imaginaire sur l\'axe vertical. As-tu regardé la bonne coordonnée ?'], [c(f, (x) => x < -1e-9), 'Relis le signe demandé, puis regarde de quel côté de l\'axe se trouvent les sommets que tu as comptés.'], [String(n), 'C\'est le nombre total de solutions. On ne demande que celles qui vérifient la condition.']]);
}
if (/argument/.test(sans)) return L1([[tour(n - k), 'As-tu tourné dans le sens direct ? C\'est le sens inverse des aiguilles d\'une montre.'], [String(k), 'C\'est le nombre de pas depuis le point d\'affixe $1$. Il reste à multiplier par l\'angle d\'un pas.'], [String(M), 'C\'est une mesure en degrés. L\'énoncé demande un argument en radians, compris entre $0$ et $2\\pi$.'], [tour(k / 2), 'Un tour complet mesure $2\\pi$, et non $\\pi$. Refais le calcul de l\'angle entre deux sommets voisins.'], [tour(k + 1), 'Le point d\'affixe $1$ a pour argument $0$. Compte les pas à partir de lui, sans le compter lui-même.']]);
if (/valeur de \$k\$/.test(sans)) return L1([[String(k + 1), 'Le point d\'affixe $1$ est l\'image de $\\omega^0$ : c\'est le numéro $0$, et non le numéro $1$.'], [String(n - k), 'As-tu tourné dans le sens direct ? C\'est le sens inverse des aiguilles d\'une montre.'], [String(M), 'C\'est une mesure d\'angle, en degrés. L\'énoncé demande un exposant.']]);
return L1([[String(360 / n), 'C\'est l\'angle, en degrés, entre deux sommets voisins vus de $O$. On cherche l\'exposant $n$.']]);
}
case 'Forme exponentielle d\'un nombre complexe': case 'Forme trigonométrique d\'un nombre complexe': case 'Forme trigonométrique et exponentielle': {
const [a, b] = lireC(z()), t = Math.atan2(b, a), r = Math.hypot(a, b);
return polaires(q, { r, t }, [...mauvais(t).map(([x, m]) => [r, x, m]), ...mauvais(t).map(([x]) => [r * r, x, 'Vérifie le module, qui est une racine carrée, puis place le point pour trouver le quart du plan.']), ...(r > 1 ? [[r * r, t, 'C\'est le carré du module qu\'on lit ici. Il reste à prendre la racine carrée.']] : [])],
'Vérifie l\'angle : son cosinus doit être $\\dfrac{a}{|z|}$ et son sinus $\\dfrac{b}{|z|}$, avec les bons signes.', 'Recalcule le module : $|a + ib| = \\sqrt{a^2 + b^2}$.');
}
case 'Conjugué, opposé et produit par $i$ en forme exponentielle': {
const { r, t } = lireE(z()), k = /\\overline/.test(sans) ? 0 : /-z/.test(sans) ? 1 : 2, l = [[-t, 'C\'est la forme exponentielle de $\\bar{z}$, le symétrique par rapport à l\'axe des réels.'], [t + PI, 'C\'est la forme exponentielle de $-z$, le symétrique par rapport à $O$.'], [t + PI / 2, 'C\'est la forme exponentielle de $iz$ : le point a fait un quart de tour.']];
return [{ a: txtE(r, t), m: 'C\'est $z$ lui-même. Que devient son argument dans le calcul demandé ?' }, ...l.filter((_, i) => i !== k).map(([x, m]) => ({ a: txtE(r, x), m })), { a: [`(-${r};${rep(...fra(tour(t) / PI))})`, `(-${r};${piT(...fra(tour(t) / PI))})`], m: 'Un module est toujours positif. Le signe moins se traduit par un angle : $-1 = e^{i\\pi}$.' }];
}
case 'Multiplier par i dans le plan complexe': {
const [x, y] = s.match(/M\((-?[−\d]+) ; (-?[−\d]+)\)/).slice(1).map((v) => Number(v.replace('−', '-'))), re = /partie réelle/.test(sans);
return L1(re ? [[String(y), 'As-tu remplacé $i^2$ par $-1$ ? C\'est le terme $i \\times ib$ qui donne la partie réelle.'], [[String(x), String(-x)], 'La partie réelle de $iz$ vient de la partie imaginaire de $z$. Développe $i(a + ib)$.']]
: [[String(-x), 'As-tu tourné dans le sens des aiguilles d\'une montre ? Multiplier par $i$ fait tourner dans l\'autre sens.'], [[String(y), String(-y)], 'La partie imaginaire de $iz$ vient de la partie réelle de $z$. Développe $i(a + ib)$.']]);
}
case 'Trouver l\'erreur : puissance d\'un complexe': return [{ a: ['1', '2', '3'], m: LIGNE }];
case 'Corriger l\'erreur : puissance d\'un complexe': {
const r = lireE(z()).r, n = Number(sans.match(/module de \$z\^\{(\d+)\}\$ \?/)[1]);
return L1([...(n > 4 ? [[String(2 * r ** (n / 2)), 'C\'est la ligne à corriger. Quand on multiplie un nombre par lui-même, son module n\'est pas doublé.']] : []), [String(n * r), 'Tu as multiplié le module par l\'exposant. Or $z^2 = z \\times z$ a pour module $|z| \\times |z|$.'], [String(-(r ** n)), 'Un module est une distance : il n\'est jamais négatif.'], [String(r), 'C\'est le module de $z$. Que devient-il quand on multiplie $z$ par lui-même ?'], [String(n ** r), 'Tu as échangé les rôles : ici, le module est la base et l\'entier est l\'exposant.']]);
}
case 'Linéariser un carré de cosinus ou de sinus': {
const x = sans.match(/l'expression \$(\d*)\\(cos|sin)/), m = Number(x[1] || 1), e = x[2] === 'cos' ? 1 : -1;
return L1([[F2([m, 2], [-e * m, 2]), e > 0 ? 'Teste ta formule avec $x = 0$ : le cosinus vaut $1$, l\'expression n\'est pas nulle.' : 'Teste ta formule avec $x = 0$ : le sinus est nul, l\'expression doit l\'être aussi. Que vaut $(2i)^2$ ?'], ...(m > 1 ? [[F2([1, 2], [e, 2]), 'Tu as linéarisé le carré seul. Que devient le nombre placé devant ?']] : []),
[[F2([m, 2], [e * m, 4]), F2([m, 4], [e * m, 4])], 'Quand on regroupe deux exponentielles d\'exposants opposés, on obtient **deux** fois le cosinus.'], [F2([m, 1], [e * m, 1]), 'Le dénominateur aussi est élevé au carré : $2^2$ ou $(2i)^2$.']]);
}
case 'Somme des racines de l\'unité': {
const x = sans.match(/Calculer \$(-?\d+) \+ (\d*)/), c = Number(x[1]), k = Number(x[2] || 1);
return L1([[String(c), 'La somme de **toutes** les racines est nulle, mais le nombre $1$ manque dans celle de l\'énoncé.'], [String(c + k), 'La somme de toutes les racines est nulle. Si on retire $1$ de cette somme, que reste-t-il ?'], ...(k > 1 ? [[String(c - 1), 'As-tu oublié le nombre placé devant la parenthèse ?']] : [])]);
}
case 'Argument d\'une racine de l\'unité': {
const n = Number(sans.match(/\{2i\\pi\}\{(\d+)\}/)[1]), k = Number(sans.match(/omega\^\{(\d+)\}/)[1]), P = 2 * k > n;
return L1([[piT(k, n), 'As-tu oublié un facteur $2$ ? L\'argument de $\\omega$ est lu dans l\'énoncé, puis multiplié par l\'exposant.'], [piT(2, n), 'C\'est l\'argument de $\\omega$. On demande celui d\'une puissance de $\\omega$.'],
...(P ? [[piT(2 * k, n), 'Cet angle est bien un argument, mais il n\'est pas dans l\'intervalle demandé. Retire un tour complet.'], [piT(2 * (n - k), n), 'Place ce point sur le cercle, en partant de $1$ dans le sens direct : est-il au-dessus ou au-dessous de l\'axe des réels ?'], [piT(2 * k - n, n), 'Un tour complet mesure $2\\pi$, et non $\\pi$.']] : [])]);
}
case 'Puissance d\'un nombre complexe (formule de Moivre)': {
const { r, t } = lireE(z()), n = Number(sans.match(/z\^\{(\d+)\}/)[1]), R = r ** n;
return polaires(q, { r: R, t: n * t }, [...(r > 1 ? [[n * r, n * t, 'Tu as multiplié le module par l\'exposant. Le module de $z^2$ est $|z| \\times |z|$ : il faut une puissance.'], [r, n * t, 'Et le module ? Lui aussi change quand on élève $z$ à une puissance.']] : []), [R, t, 'L\'argument a-t-il changé ? À chaque multiplication par $z$, on ajoute l\'argument de $z$.'], ...[-n * t, n * t + PI].map((x) => [R, x, 'Reprends la réduction de l\'argument : on ajoute ou on retire des tours complets de $2\\pi$, jamais des demi-tours.'])],
'Multiplie l\'argument par l\'exposant, puis ajoute ou retire des tours complets de $2\\pi$.', 'Reprends le module : on élève $|z|$ à la puissance demandée.');
}
case 'Produit en forme exponentielle': case 'Quotient en forme exponentielle': {
const u = lireE(z('z_1')), v = lireE(z('z_2')), d = /^Quot/.test(q.title), R = d ? u.r / v.r : u.r * v.r, t = d ? u.t - v.t : u.t + v.t;
return polaires(q, { r: R, t }, [[R, d ? u.t + v.t : u.t - v.t, d ? 'As-tu ajouté les arguments ? Pour un quotient, on les soustrait, en gardant leur signe.' : 'As-tu soustrait les arguments ? Pour un produit, on les ajoute, en gardant leur signe.'], ...(d ? [[1 / R, -t, 'C\'est le quotient dans l\'autre sens : $z_1$ est au numérateur.'], [R, -t, 'L\'ordre compte : argument du numérateur **moins** argument du dénominateur.']] : [[u.r + v.r, t, 'Dans un produit, les modules se multiplient. Ce sont les arguments qui s\'ajoutent.'], [R, u.t * v.t / PI, 'Dans un produit, les arguments s\'ajoutent. Ce sont les modules qui se multiplient.']]), [R, t + PI, 'Pour réduire un argument, on ajoute ou on retire un tour complet, $2\\pi$, pas un demi-tour.']],
`Reprends le calcul de l'argument : une ${d ? 'différence' : 'somme'} de fractions de $\\pi$, au même dénominateur.`, `Reprends le module : on ${d ? 'divise celui du numérateur par celui du dénominateur' : 'multiplie les deux modules'}.`);
}
case 'Linéariser un cube de cosinus ou de sinus': {
const x = sans.match(/l'expression \$(\d*)\\(cos|sin)/), m = Number(x[1] || 1), e = x[2] === 'cos' ? 1 : -1;
return L1([...(e < 0 ? [[[F2([m, 4], [3 * m, 4]), F2([m, 4], [-3 * m, 4])], 'Vérifie les signes : $(2i)^3 = -8i$. Teste ta formule avec $x = \\dfrac{\\pi}{2}$.']] : [[[F2([m, 4], [-3 * m, 4]), F2([-m, 4], [3 * m, 4])], 'Vérifie les signes en testant ta formule avec $x = 0$.']]), ...(m > 1 ? [[F2([e, 4], [3, 4]), 'Tu as linéarisé le cube seul. Que devient le nombre placé devant ?']] : []),
[F2([e * m, 8], [3 * m, 8]), 'Quand on regroupe deux exponentielles d\'exposants opposés, on obtient **deux** fois le cosinus ou le sinus.'], [F2([3 * m, 4], [e * m, 4]), 'Relis l\'ordre demandé : quel coefficient accompagne l\'angle $3x$ ?']]);
}
case 'Linéariser une puissance quatrième': {
const x = sans.match(/l'expression \$(\d*)\\(cos|sin)/), m = Number(x[1] || 1), e = x[2] === 'cos' ? 1 : -1, F3 = (a, b, c) => `(${rep(...a)};${rep(...b)};${rep(...c)})`;
return L1([[F3([m, 8], [-e * m, 2], [3 * m, 8]), 'Vérifie le signe du terme en $\\cos(2x)$ : teste ta formule avec $x = 0$.'], ...(m > 1 ? [[F3([1, 8], [e, 2], [3, 8]), 'Tu as linéarisé la puissance seule. Que devient le nombre placé devant ?']] : []), [F3([m, 16], [e * m, 4], [3 * m, 8]), 'Quand on regroupe deux exponentielles d\'exposants opposés, on obtient **deux** fois le cosinus.'], [F3([m, 8], [e * m, 2], [3 * m, 4]), 'Le terme du milieu du développement n\'a pas de partenaire : il ne compte qu\'une fois.']]);
}
case 'Nature d\'un triangle avec les nombres complexes':
return [[/alignés/, 'Les points sont alignés quand $q$ est un nombre réel. Calcule sa partie imaginaire.'], [/rectangle isocèle/, 'Il faut deux conditions à la fois : $|q| = 1$, et $q$ imaginaire pur. Vérifie chacune.'], [/est isocèle/, 'Isocèle en $A$ veut dire $|q| = 1$, et l\'angle est droit quand $q$ est imaginaire pur. Vérifie les deux points.'], [/est rectangle/, 'L\'angle en $A$ est droit quand $q$ est imaginaire pur, et $|q|$ compare $AC$ à $AB$. Vérifie les deux points.']].filter(([re]) => q.options.some((t, i) => i !== q.correctIndex && re.test(t))).map(([a, m]) => ({ a, m }));
case 'Construction d\'un triangle rectangle isocèle': {
const A = lireC(z('z_A')), B = lireC(z('z_B')), e = /= -\\frac\{\\pi\}/.test(sans) ? -1 : 1, w = dif(B, A), u = mul([0, e], w);
const l = [[dif(A, u), `Ce point donne aussi un triangle rectangle isocèle, mais l'angle n'a pas le bon sens. Multiplier par $i$ fait tourner dans le sens direct, par $-i$ dans l'autre.`], [u, 'C\'est l\'affixe du vecteur $\\overrightarrow{AC}$. Pour obtenir celle du point $C$, il reste à ajouter $z_A$.'], [som(B, u), 'Tu es parti de $B$. Le centre de la rotation est le sommet de l\'angle, ici $A$.'], [[A[0] + u[1], A[1] + u[0]], 'Reprends la multiplication : $i \\times ib = i^2 b = -b$ est une partie réelle.']];
if (!q.options) return l.map(([p, m]) => ({ a: S(p.map((x) => x || 0)), m }));
return q.options.filter((_, i) => i !== q.correctIndex).map((a) => { const p = lireC(a.replace(/z_C =/, '')), f = l.find(([x]) => pres(x[0], p[0]) && pres(x[1], p[1])); return { a, m: f ? f[1] : 'Reprends le calcul : $z_C - z_A$ est le produit de $z_B - z_A$ par $i$ ou par $-i$.' }; });
}
case 'Angle orienté et nombres complexes': {
const [a, b, c] = ['a', 'b', 'c'].map((n) => lireC(z(n))), u = dif(b, a), v = dif(c, a), t = Math.atan2(v[1], v[0]) - Math.atan2(u[1], u[0]);
return [[-t, 'Dans quel sens tournes-tu ? On va de $\\overrightarrow{AB}$ vers $\\overrightarrow{AC}$ : c\'est $c - a$ qui est au numérateur.'], [t + PI, 'Les deux vecteurs partent-ils de $A$ ? Si l\'un d\'eux arrive en $A$, l\'angle change de $\\pi$.'], [PI - t, 'Place le quotient dans le plan complexe : les signes de ses deux parties donnent le quart du plan.']].map(([x, m]) => ({ a: piT(...fra(tour(x) / PI)), m }));
}
case 'Racines de l\'unité communes à deux équations': {
const [a, b] = [...sans.matchAll(/z\^\{(\d+)\}/g)].map((m) => Number(m[1])), g = pgcd(a, b);
return L1([[String(a * b / g), `C'est un multiple commun des deux exposants. Teste avec de petits exposants : $z^${g === 2 ? 3 : 2} = 1$ et $z^${g === 2 ? 6 : 4} = 1$ ont ${g === 2 ? 'trois' : 'deux'} solutions communes.`], ...(g > 2 ? [[['1', '2'], 'Il y en a d\'autres que des réels : cherche un exposant qui divise les deux exposants de l\'énoncé.']] : [['1', 'Le nombre $1$ convient toujours. Teste aussi $-1$, puis cherche un exposant qui divise les deux exposants.']]), [[String(a), String(b)], 'C\'est le nombre de solutions d\'une seule des deux équations. Les autres solutions vérifient-elles aussi la seconde ?']]);
}
case 'Formule de Moivre et puissances': return [{ a: /64i/, m: 'L\'argument obtenu est un multiple de $\\pi$ : le nombre est donc réel.' }, { a: /^64$/, m: 'Réduis l\'argument : $12 \\times \\dfrac{\\pi}{4} = 3\\pi$. À combien de tours complets cela correspond-il ?' }];
case 'Formules d\'Euler et linéarisation': return [{ a: /1\}\{8/, m: 'Quand on regroupe $e^{3ix}$ et $e^{-3ix}$, on obtient **deux** fois le cosinus.' }, { a: /1\}\{2/, m: 'Les coefficients du cube sont $1$, $3$, $3$, $1$ : les deux cosinus n\'ont pas le même coefficient.' }, { a: /- 3/, m: 'Teste cette formule avec $x = 0$ : les deux membres doivent valoir $1$.' }];
default: return [];
}
};
const cible = (r, k, m) => {
const O = [160, 150], u = 32, P = (R, t) => [O[0] + R * Math.cos(t), O[1] - R * Math.sin(t)], M = P(r * u, k * PI / m), N = P(r * u + 17, k * PI / m + 0.12), fin = { c: C.gris, w: 1 };
return fig(`Cible centrée en O : quatre cercles de rayons 1, 2, 3 et 4, et ${2 * m} segments issus de O, régulièrement répartis, à partir du demi-axe des réels positifs. Le point M est sur le cercle de rayon ${r}, sur le segment numéro ${(k + 2 * m) % (2 * m)} en tournant dans le sens direct, le demi-axe des réels positifs étant le numéro 0.`,
[1, 2, 3, 4].map((j) => cercle(...O, j * u, fin)).join('') + [...Array(2 * m).keys()].map((j) => L(...O, ...P(4 * u, j * PI / m), fin)).join('') + fleche([O[0] - 142, O[1]], [O[0] + 148, O[1]], { c: C.encre, w: 1.8 }) + fleche([O[0], O[1] + 138], [O[0], O[1] - 142], { c: C.encre, w: 1.8 })
+ [1, 2, 3, 4].map((j) => T(O[0] + j * u - 8, O[1] + 14, j, { t: 12, h: 1 })).join('') + L(...O, ...M, { c: C.bleu, w: 2.6 }) + point(M, C.rouge) + T(N[0], N[1] + 5, 'M', { c: C.rouge, g: 700, h: 1 }));
};
const numeros = (M, P) => repere({ x: [-5, 5], y: [-5, 5], points: [], dit: `Plan complexe quadrillé. Point M(${M[0]} ; ${M[1]}). ${P.map((p, i) => `Point ${i + 1}(${p[0]} ; ${p[1]})`).join('. ')}.`,
plus: ({ X, Y }) => L(X(0), Y(0), X(M[0]), Y(M[1]), { c: C.rouge, w: 2 }) + point([X(M[0]), Y(M[1])], C.rouge) + T(X(M[0]) + (M[0] > 0 ? 13 : -13), Y(M[1]) + (M[1] > 0 ? -6 : 16), 'M', { c: C.rouge, g: 700, h: 1 }) + P.map((p, i) => cercle(X(p[0]), Y(p[1]), 10, { fond: C.bleu, f: 0.2, c: C.bleu, w: 1.8 }) + T(X(p[0]), Y(p[1]) + 5, i + 1, { t: 14, g: 700, c: C.bleu })).join('') });
const PAS = () => { const M = [40, 130], A = [170, 150], v = dif(A, M), P = [A[0] + v[1], A[1] - v[0]]; return fig('Trajet vu de dessus : on part du puits, on marche en ligne droite jusqu\'à un arbre, on fait un quart de tour à gauche, puis on parcourt encore la même distance jusqu\'au drapeau.', fleche(M, A, { c: C.bleu, w: 2.4 }) + fleche(A, P, { c: C.bleu, w: 2.4 }) + droit(A, M, P) + point(M) + point(A, C.vert) + point(P, C.rouge) + T(M[0] + 2, M[1] + 22, 'puits') + T(A[0] + 14, A[1] + 20, 'arbre', { c: C.vert }) + T(P[0] + 12, P[1] + 5, 'drapeau', { c: C.rouge, a: 'start' })); };
const PREUVES = [
{ sujet: 'Voici, dans le désordre, la démonstration du module d\'un produit : pour tous complexes $z$ et $z\'$, $|zz\'| = |z| \\times |z\'|$.',
etapes: ['Le carré d\'un module est le produit du nombre par son conjugué : $|zz\'|^2 = zz\' \\times \\overline{zz\'}$.', 'Le conjugué de ce produit est le produit des conjugués : $|zz\'|^2 = zz\' \\times \\bar{z} \\times \\bar{z\'}$.', 'On regroupe chaque nombre avec son conjugué : $|zz\'|^2 = (z\\bar{z}) \\times (z\'\\bar{z\'})$.', 'On reconnaît deux carrés de modules : $|zz\'|^2 = |z|^2 \\times |z\'|^2$.', 'Les modules sont positifs : on conclut en prenant la racine carrée des deux membres.'],
retenir: 'Pour démontrer une égalité de modules, on travaille avec les carrés, grâce à $|z|^2 = z\\bar{z}$.' },
{ sujet: 'Voici, dans le désordre, la résolution de l\'équation $z^n = 1$ dans $\\mathbb{C}$, avec $n \\ge 2$.',
etapes: ['Le nombre $0$ n\'est pas solution. On cherche donc $z$ sous la forme $re^{i\\theta}$, avec $r > 0$.', 'Avec cette écriture, l\'équation devient $r^ne^{in\\theta} = 1$.', 'On compare les modules et les arguments des deux membres : $r^n = 1$ et $n\\theta = 2k\\pi$, avec $k$ entier.', 'Comme $r$ est positif, on en tire $r = 1$ et $\\theta = \\dfrac{2k\\pi}{n}$.', 'Deux de ces angles donnent le même nombre quand les entiers $k$ diffèrent d\'un multiple de $n$ : on garde $k$ de $0$ à $n - 1$.'],
retenir: 'L\'équation $z^n = 1$ a exactement $n$ solutions : les $e^{i\\frac{2k\\pi}{n}}$.' },
{ sujet: 'Voici, dans le désordre, la démonstration de $\\cos(a - b) = \\cos a\\cos b + \\sin a\\sin b$.',
etapes: ['On choisit deux vecteurs $\\vec{s}$ et $\\vec{t}$ de norme $1$, qui font les angles $a$ et $b$ avec l\'axe des abscisses.', 'Leurs coordonnées sont donc $\\vec{s}(\\cos a ; \\sin a)$ et $\\vec{t}(\\cos b ; \\sin b)$.', 'Avec ces coordonnées, $\\vec{s} \\cdot \\vec{t} = \\cos a\\cos b + \\sin a\\sin b$.', 'Or ce produit scalaire se calcule aussi avec les normes et l\'angle : il vaut $1 \\times 1 \\times \\cos(a - b)$.', 'Les deux résultats sont égaux : c\'est la formule annoncée.'],
retenir: 'Calculer un même produit scalaire de deux façons donne une formule de trigonométrie.' },
{ sujet: 'On pose $\\omega = e^{i\\frac{2\\pi}{n}}$, avec $n \\ge 2$. Voici, dans le désordre, la démonstration de $1 + \\omega + \\omega^2 + \\dots + \\omega^{n-1} = 0$.',
etapes: ['On note $S$ la somme $1 + \\omega + \\omega^2 + \\dots + \\omega^{n-1}$.', 'On multiplie $S$ par $\\omega$ : $\\omega S = \\omega + \\omega^2 + \\dots + \\omega^n$.', 'Dans cette nouvelle somme, le dernier terme $\\omega^n$ vaut $1$ : on retrouve les termes de $S$, donc $\\omega S = S$.', 'On factorise cette égalité : $(\\omega - 1)S = 0$.', 'Comme $\\omega \\neq 1$, le facteur $\\omega - 1$ n\'est pas nul : c\'est l\'autre facteur, $S$, qui est nul.'],
retenir: 'Multiplier par $\\omega$ fait tourner le polygone régulier sur lui-même : la somme ne change pas, elle est donc nulle.' },
{ sujet: 'Soient $A$, $B$, $C$ trois points distincts d\'affixes $a$, $b$, $c$, tels que $\\dfrac{c - a}{b - a} = -2i$. Voici, dans le désordre, l\'étude du triangle $ABC$.',
etapes: ['On écrit le quotient donné sous forme exponentielle : $-2i = 2e^{-i\\frac{\\pi}{2}}$.', 'Cette écriture donne le module $2$ et un argument, $-\\dfrac{\\pi}{2}$.', 'Or ce module est le rapport $\\dfrac{AC}{AB}$, et cet argument est une mesure de $(\\overrightarrow{AB}, \\overrightarrow{AC})$.', 'On traduit alors ces deux nombres : $AC = 2AB$, et l\'angle en $A$ est droit.', 'Le triangle $ABC$ est donc rectangle en $A$, sans être isocèle.'],
retenir: 'Un seul quotient donne à la fois un rapport de longueurs et un angle.' }
];
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_TX2(q, o) {
const vus = new Set([q.answer, ...(q.acceptedAnswers || [])].map((t) => String(t).replace(/\s/g, '')));
return fautes(q, o).map(({ a, m }) => ({ a: a instanceof RegExp ? a : [].concat(a).filter((t) => !vus.has(t) && vus.add(t)), m })).filter((x) => x.a instanceof RegExp || x.a.length);
},
familles_TX2() {
return {
1: [
() => {
const x = cherche(() => { const a = alea(6), b = alea(6), w = dif(b, a); return { a, b, w, d: n2(w), e: [n2(w), abs(w[0]) + abs(w[1]), rt(rac(n2(som(a, b)) || 1)), rt(rac(n2([w[0], a[1] + b[1]]))), rt(rac(n2([a[0] + b[0], w[1]]))), rt(rac(n2(w)))] }; },
({ a, b, w, d, e }) => w[0] && w[1] && n2(som(a, b)) && a[0] + b[0] && a[1] + b[1] && distincts(e) && S(a) !== '(2;-1)' && S(b) !== '(2;-1)' && (rac(d)[1] === 1 || rac(d)[0] > 1 || Math.random() < 0.25)), { a, b, w, d, e } = x, r = rac(d);
return exo({
title: 'Distance entre deux points avec les affixes', skill: 'Calculer une distance avec un module',
statement: `Dans un repère orthonormé, les points $A$ et $B$ ont pour affixes $z_A = ${cx(a)}$ et $z_B = ${cx(b)}$. Calculer la distance $AB$.${EXACT}`, answer: rt(r),
hint1: 'La distance $AB$ est le module d\'un nombre complexe. Lequel ?', hint2: `L'affixe du vecteur $\\overrightarrow{AB}$ est $z_B - z_A = ${cx(w)}$.`,
solution: `La distance est $AB = |z_B - z_A|$.\n\n$z_B - z_A = (${cx(b)}) - (${cx(a)}) = ${cx(w)}$.\n\nDonc :\n$$\\begin{aligned} AB &= \\sqrt{${par(w[0])}^2 + ${par(w[1])}^2} \\\\ &= \\sqrt{${d}}${r[0] > 1 || r[1] === 1 ? ` = ${rl(r)}` : ''} \\end{aligned}$$`,
fautes: [{ a: String(d), m: 'C\'est le carré de la distance. Il reste à prendre la racine carrée.' }, { a: e[2], m: 'C\'est le module de la somme des deux affixes. Pour aller de $A$ à $B$, on calcule une différence.' }, { a: String(e[1]), m: 'Tu as additionné les deux longueurs. En ligne droite, c\'est le théorème de Pythagore : on ajoute les carrés.' }, { a: [e[3], e[4]], m: 'Vérifie la soustraction $z_B - z_A$ : soustraire un nombre négatif, c\'est ajouter son opposé.' }]
});
},
() => {
const m = pick([4, 6]), x = cherche(() => ({ r: rnd(2, 4), k: rnd(1 - m, m - 1) }), ({ k }) => k && 2 * abs(k) !== m && 4 * k !== m && (m === 6 || abs(k) !== 2)), { r, k } = x;
const E = (R, j, n = m) => `$z = ${expo(R, pr(j, n), n)}$`, bon = E(r, k);
return qcm({
title: 'Forme exponentielle lue sur une cible', skill: 'Lire un module et un argument sur une figure',
statement: `Les cercles ont pour centre $O$ et pour rayons $1$, $2$, $3$ et $4$. Les segments issus de $O$ partagent le plan en $${2 * m}$ angles égaux.${cible(r, k, m)}Quelle est la forme exponentielle de l'affixe $z$ du point $M$ ?`,
bon, faux: melange([[E(r, -k), 'De quel côté de l\'axe des réels se trouve $M$ ? Au-dessus, on tourne dans le sens direct, donc l\'angle est positif ; au-dessous, il est négatif.'], [E(r, m / 2 - k), 'As-tu mesuré l\'angle à partir de l\'axe vertical ? Un argument se mesure à partir du demi-axe des réels positifs.'], [E(r, k, 2 * m), 'Un tour complet mesure $2\\pi$, et non $\\pi$. Recalcule l\'angle entre deux segments voisins.'], [E(r === 2 ? 3 : r - 1, k), 'Compte les cercles en partant de $O$ : le module est le rayon de celui qui passe par $M$.'], [E(r, m - k), 'As-tu mesuré l\'angle à partir de la gauche ? Un argument se mesure à partir du demi-axe des réels positifs, à droite.']].filter(([t]) => t !== bon)),
hint1: 'Le module est la distance à $O$. L\'argument est l\'angle depuis le demi-axe des réels positifs.', hint2: `Deux segments voisins font un angle de $\\dfrac{2\\pi}{${2 * m}} = ${piL(1, m)}$.`,
solution: `$M$ est sur le cercle de rayon $${r}$ : $|z| = ${r}$.\n\nDeux segments voisins font un angle de $${piL(1, m)}$. Pour aller du demi-axe des réels positifs à $M$, on tourne de $${abs(k)}$ ${abs(k) > 1 ? 'angles' : 'angle'} dans le sens ${k > 0 ? 'direct' : 'indirect'} : $\\arg(z) = ${piL(k, m)}$.\n\nDonc ${bon}.`
});
},
() => {
const M = cherche(() => alea(4), (z) => abs(z[0]) !== abs(z[1]) && n2(z) > 9), [a, b] = M;
const l = melange([[[a, -b], '\\bar{z}', 'par la symétrie d\'axe l\'axe des réels'], [[-a, -b], '-z', 'par la symétrie de centre $O$'], [[-a, b], '-\\bar{z}', 'par la symétrie d\'axe l\'axe des imaginaires'], [[-b, a], 'iz', 'par un quart de tour autour de $O$, dans le sens direct'], [[b, -a], '-iz', 'par un quart de tour autour de $O$, dans le sens indirect']]), i = rnd(0, 4), [P, t, g] = l[i];
return exo({
title: 'Reconnaître l\'image de −z, de iz ou d\'un conjugué', skill: 'Traduire une opération sur z par une transformation du plan',
statement: `Le point $M$ a pour affixe $z$.${numeros(M, l.map((x) => x[0]))}Quel est le numéro du point d'affixe $${t}$ ?`, answer: String(i + 1),
hint1: `Lis les coordonnées de $M$, puis écris $z$ sous la forme $a + ib$.`, hint2: `$z = ${cx(M)}$. Calcule maintenant $${t}$.`,
solution: `On lit $z = ${cx(M)}$, donc $${t} = ${cx(P)}$. C'est le point numéro $${i + 1}$.\n\nCe point est l'image de $M$ ${g}.`,
fautes: l.map(([p, , h], j) => ({ a: String(j + 1), m: `Ce point a pour affixe $${cx(p)}$. On l'obtient à partir de $M$ ${h}.` })).filter((_, j) => j !== i)
});
}
],
2: [
() => {
const a = cherche(() => [rnd(-6, 6), rnd(-6, 6)], (z) => z[0] || z[1]), k = rnd(1, 3), o = opp(a), p = (z) => `$${cx(z)}$`;
const SIGNE = 'Attention aux signes : le module d\'une différence $z - a$ est la distance au point d\'affixe $a$. Écris l\'expression sous cette forme.';
let e, bon, faux, h2, sol;
if (k === 1) {
const r = rnd(2, 9), c = (z, R) => `Le cercle de centre d'affixe ${p(z)} et de rayon $${R}$`;
e = `|${moins(a)}| = ${r}`; bon = c(a, r);
faux = [[c(o, r), SIGNE], [c(a, r * r), 'Un module est déjà une distance, pas le carré d\'une distance.'], [`Le disque de centre d'affixe ${p(a)} et de rayon $${r}$`, 'Dans un disque, les distances au centre varient. Ici, une distance est imposée : elle est **égale** au second membre.'], [c(o, r * r), 'Relis le signe du centre, puis le rayon : un module est déjà une distance.']];
h2 = `$${moins(a)} = z - ${a[1] ? `(${cx(a)})` : par(a[0])}$ : c'est l'affixe du vecteur $\\overrightarrow{AM}$, où $A$ a pour affixe $${cx(a)}$.`;
sol = `Soit $A$ le point d'affixe $${cx(a)}$. On a $|${moins(a)}| = |z - z_A| = AM$.\n\nLa condition s'écrit $AM = ${r}$ : c'est le cercle de centre $A$ et de rayon $${r}$.`;
} else if (k === 2) {
const b = cherche(() => [rnd(-6, 6), rnd(-6, 6)], (z) => (z[0] || z[1]) && n2(z) !== n2(a)), d = (t, u, v) => `${t} ${p(u)} et ${p(v)}`, med = 'La médiatrice du segment joignant les points d\'affixes', q = opp(b);
e = `|${moins(a)}| = |${moins(b)}|`; bon = d(med, a, b);
faux = [[d(med, o, q), SIGNE], [d('La droite passant par les points d\'affixes', a, b), 'Les points cherchés sont à égale distance de deux points fixes. Une droite qui passe par ces deux points convient-elle ?'], [d('Le cercle dont un diamètre joint les points d\'affixes', a, b), 'Sur ce cercle, c\'est l\'angle qui est droit. La condition donnée compare deux distances.'], [d(med, a, q), SIGNE]];
h2 = `Soient $A$ et $B$ les points d'affixes $${cx(a)}$ et $${cx(b)}$ : les deux modules sont $AM$ et $BM$.`;
sol = `Soient $A$ et $B$ les points d'affixes $${cx(a)}$ et $${cx(b)}$. Les deux modules sont les distances $AM$ et $BM$.\n\nLa condition s'écrit $AM = BM$ : $M$ est à égale distance de $A$ et de $B$. L'ensemble cherché est la médiatrice de $[AB]$.`;
} else {
const D = [['0', 'la droite', 'horizontale'], ['\\dfrac{\\pi}{2}', 'le haut', 'verticale'], ['\\pi', 'la gauche', 'horizontale'], ['-\\dfrac{\\pi}{2}', 'le bas', 'verticale']], j = rnd(0, 3), d = (z, n) => `La demi-droite d'origine le point d'affixe ${p(z)}, exclu, dirigée vers ${D[n % 4][1]}`;
e = `\\arg(${moins(a)}) = ${D[j][0]}`; bon = d(a, j);
faux = [[d(o, j), 'Attention aux signes : l\'argument d\'une différence $z - a$ se lit à partir du point d\'affixe $a$. Écris l\'expression sous cette forme.'], [d(a, j + 2), 'Prends un point de cette demi-droite : quel angle fait le vecteur $\\overrightarrow{AM}$ avec l\'axe des réels ?'], [d(a, j + 1), 'Prends un point de cette demi-droite : quel angle fait le vecteur $\\overrightarrow{AM}$ avec l\'axe des réels ?'], [`La droite ${D[j][2]} passant par le point d'affixe ${p(a)}`, 'De part et d\'autre de ce point, l\'argument n\'est pas le même : il change de $\\pi$.']];
h2 = `Soit $A$ le point d'affixe $${cx(a)}$ : l'argument est une mesure de l'angle entre l'axe des réels et $\\overrightarrow{AM}$.`;
sol = `Soit $A$ le point d'affixe $${cx(a)}$. L'argument de $z - z_A$ est une mesure de l'angle $(\\vec{u}, \\overrightarrow{AM})$.\n\nCet angle est imposé : $M$ est sur la demi-droite d'origine $A$ dirigée vers ${D[j][1]}. Le point $A$ est exclu, car $0$ n'a pas d'argument.`;
}
return qcm({ title: 'Ensemble de points défini par une condition', skill: 'Traduire un module ou un argument en géométrie', statement: `Dans le plan complexe, quel est l'ensemble des points $M$ d'affixe $z$ tels que${k === 3 ? ', modulo $2\\pi$,' : ''} $${e}$ ?`, bon, faux: melange(faux), hint1: 'Écris chaque expression sous la forme $z - a$, puis traduis-la avec un point $A$ d\'affixe $a$.', hint2: h2, solution: sol });
},
() => {
const [k, m] = Math.random() < 0.7 ? pick(ANGLES.filter(([k, n]) => abs(k) * 2 > n)) : pick(ANGLES.filter(([k, n]) => abs(k) * 2 < n)), c = rnd(1, 9), g = abs(2 * k) > m ? k - Math.sign(k) * m : k, p = prenom(), R = { 6: '\\dfrac{1}{\\sqrt{3}}', 4: '1', 3: '\\sqrt{3}' }[m], t = `${g < 0 ? '-' : ''}${R}`;
const u = k * PI / m, juste = g === k;
return exo({
title: 'Argument trouvé avec la tangente', skill: 'Contrôler un argument avec le signe des deux parties',
statement: `On pose $z = ${alg(c, k, m)}$. Pour trouver un argument de $z$, ${p.nom} divise la partie imaginaire par la partie réelle et trouve $${t}$. Sa calculatrice lui donne l'angle de $\\left]-\\dfrac{\\pi}{2} ; \\dfrac{\\pi}{2}\\right[$ qui a cette tangente : $${piL(g, m)}$.\n\nQuel est l'argument de $z$ qui appartient à $]-\\pi ; \\pi]$ ?${RAD}`, answer: piT(k, m),
hint1: 'Place l\'image de $z$ dans le plan complexe. L\'angle de la calculatrice mène-t-il au bon quart du plan ?', hint2: `La partie réelle est ${Math.cos(u) > 0 ? 'positive' : 'négative'} et la partie imaginaire ${Math.sin(u) > 0 ? 'positive' : 'négative'}.`,
solution: `La partie réelle est ${Math.cos(u) > 0 ? 'positive' : 'négative'} et la partie imaginaire ${Math.sin(u) > 0 ? 'positive' : 'négative'} : le point est en ${Math.sin(u) > 0 ? 'haut' : 'bas'} à ${Math.cos(u) > 0 ? 'droite' : 'gauche'}.\n\n${juste ? `L'angle $${piL(g, m)}$ mène bien dans ce quart du plan : c'est l'argument cherché.` : `L'angle $${piL(g, m)}$ mène au point opposé, qui a la même tangente. On corrige d'un demi-tour : $${piL(g, m)} ${k > 0 ? '+' : '-'} \\pi = ${piL(k, m)}$.`}\n\nL'argument de $z$ est $${piL(k, m)}$.`,
fautes: [...(juste ? [] : [{ a: piT(g, m), m: 'La tangente ne distingue pas $z$ et $-z$. Avec cet angle, le cosinus serait positif : est-ce le signe de la partie réelle de $z$ ?' }]), ...(juste ? [{ a: piT(pr(k + m, m), m), m: TAN }] : []), { a: piT(-k, m), m: signeS(-u) }, { a: piT(pr(m - k, m), m), m: signeC(PI - u) }].filter((x, i, l) => l.findIndex((y) => y.a === x.a) === i)
});
},
() => {
const x = cherche(() => ({ r: rnd(2, 7), s: rnd(2, 7), u: pick([[1, 5], [2, 7], [1, 7], [2, 9], [1, 9], [1, 8]]), v: pick([[1, 5], [2, 7], [1, 7], [2, 9], [1, 9], [1, 8]]) }), ({ r, s, u, v }) => r !== s && u[1] !== v[1] && (r - 1) * (s - 1) !== 1 && r + s !== r * s), { r, s, u, v } = x, ou = (vrai, faux) => (Math.random() < 0.5 ? { t: vrai[0], v: true, p: vrai[1] } : { t: faux[0], v: false, p: faux[1] });
const A = piL(...u), B = piL(...v), D = u[1] * v[1], s1 = u[0] * v[1] + v[0] * u[1], d1 = u[0] * v[1] - v[0] * u[1];
const jeu = () => tire([
ou([`$|zz'| = ${r * s}$`, 'Les modules se multiplient.'], [`$|zz'| = ${r + s}$`, `Les modules se multiplient : $|zz'| = ${r * s}$.`]),
ou([`$|z + z'| < ${r + s}$`, 'L\'inégalité triangulaire est stricte, car $z$ et $z\'$ n\'ont pas le même argument : $O$ et leurs images ne sont pas alignés.'], [`$|z + z'| = ${r + s}$`, 'Le module d\'une somme n\'est pas la somme des modules, sauf si les deux nombres ont le même argument.']),
ou([`$|z^3| = ${r ** 3}$`, 'Le module d\'une puissance est la puissance du module.'], [`$|z^3| = ${3 * r}$`, `Le module est élevé au cube, il n'est pas multiplié par $3$ : $|z^3| = ${r ** 3}$.`]),
ou([`Un argument de $zz'$ est $${piL(s1, D)}$`, 'Les arguments s\'ajoutent.'], [`Un argument de $zz'$ est $${A} \\times ${B}$`, `Les arguments s'ajoutent, ils ne se multiplient pas : un argument est $${piL(s1, D)}$.`]),
ou([`Un argument de $\\dfrac{z}{z'}$ est $${piL(d1, D)}$`, 'On soustrait l\'argument du dénominateur.'], [`Un argument de $\\dfrac{z}{z'}$ est $${piL(-d1, D)}$`, `C'est un argument de $\\dfrac{z'}{z}$. On calcule $${A} - ${B} = ${piL(d1, D)}$.`]),
ou([`Un argument de $-z$ est $${piL(u[0] - u[1], u[1])}$`, `Les points d'affixes $z$ et $-z$ sont opposés : on ajoute ou on retire $\\pi$ à $${A}$.`], [`Un argument de $-z$ est $${piL(-u[0], u[1])}$`, 'C\'est un argument de $\\bar{z}$. Pour $-z$, on ajoute ou on retire $\\pi$.']),
Math.random() < 0.5 ? ou([`$|iz| = ${r}$`, '$|i| = 1$ : multiplier par $i$ fait tourner le point, sans changer sa distance à $O$.'], [`$|iz| = ${r + 1}$`, `$|i| = 1$, donc $|iz| = 1 \\times ${r}$.`])
: ou([`$\\left|-z\\right| = ${r}$`, 'Les points d\'affixes $z$ et $-z$ sont à la même distance de $O$.'], [`$\\left|-z\\right| = -${r}$`, 'Un module est une distance : il n\'est jamais négatif.'])
], 5);
const P = cherche(jeu, (l) => l.some((y) => y.v) && l.some((y) => !y.v));
return multi({ titre: 'Modules et arguments : démêler le vrai du faux', competence: 'Appliquer les règles sur les modules et les arguments', sujet: `$z$ a pour module $${r}$ et pour argument $${A}$ ; $z'$ a pour module $${s}$ et pour argument $${B}$.`, propositions: P, indice: 'Écris $z$ et $z\'$ sous forme exponentielle. Les règles valent pour les produits et les quotients.', indice2: 'Pour une somme, fais un dessin : les vecteurs d\'affixes $z$ et $z\'$ ont-ils la même direction ?' });
}
],
3: [
() => {
const Q = [['un nombre réel', (k, m, n) => (n * k) % m === 0], ['un réel strictement positif', (k, m, n) => (n * k) % (2 * m) === 0], ['un réel strictement négatif', (k, m, n) => (n * k) % m === 0 && (n * k) % (2 * m) !== 0], ['un imaginaire pur', (k, m, n) => (2 * n * k) % m === 0 && (n * k) % m !== 0]];
const pp = (f, k, m) => { for (let n = 1; n <= 24; n++) if (f(k, m, n)) return n; return 0; };
const { k, m, c, j } = cherche(() => { const [k, m] = pick(ANGLES); return { k, m, c: rnd(1, 4), j: pick([0, 1, 1, 2, 3, 3]) }; }, (x) => pp(Q[x.j][1], x.k, x.m) && !(x.k === 3 && x.m === 4) && !(x.k === 1 && x.m === 3 && x.c === 1)), n = pp(Q[j][1], k, m), autres = [...new Set(Q.map((q) => pp(q[1], k, m)))].filter((x) => x && x !== n);
const r = m === 4 ? `${c === 1 ? '' : c}\\sqrt{2}` : `${2 * c}`, but = ['un multiple de $\\pi$', 'un multiple de $2\\pi$', '$\\pi$ plus un multiple de $2\\pi$', '$\\dfrac{\\pi}{2}$ plus un multiple de $\\pi$'][j], F = `$${piL(k, m)}$`;
return exo({
title: 'Première puissance d\'une forme donnée', skill: 'Utiliser l\'argument d\'une puissance',
statement: `On pose $z = ${alg(c, k, m)}$. Quel est le plus petit entier $n \\ge 1$ tel que $z^n$ soit ${Q[j][0]} ?`, answer: String(n),
hint1: 'Le module ne joue aucun rôle ici. Que doit valoir l\'argument de $z^n$ ?', hint2: `Un argument de $z$ est ${F}. L'argument de $z^n$ doit être ${but}.`,
solution: `On a $|z| = ${r}$ et un argument de $z$ est ${F}. Un argument de $z^n$ est donc $n \\times ${k < 0 ? `\\left(${piL(k, m)}\\right)` : piL(k, m)}$.\n\nOn veut que cet argument soit ${but}. On essaie $n = 1$, $n = 2$, etc. : la première valeur qui convient est $n = ${n}$, car $${n} \\times ${k < 0 ? `\\left(${piL(k, m)}\\right)` : piL(k, m)} = ${piL(n * k, m)}$.`,
fautes: [...autres.map((x) => ({ a: String(x), m: `Avec cet exposant, l'argument est $${piL(x * k, m)}$, à un multiple de $2\\pi$ près. Où se trouve l'image de $z^n$ ?` })), { a: [String(2 * n), String(3 * n)].filter((x) => !autres.includes(Number(x))), m: 'Essaie des exposants plus petits, un par un, en ajoutant à chaque fois l\'argument de $z$.' }].filter((x) => x.a.length)
});
},
() => {
const { a, b } = cherche(() => ({ a: rnd(-7, 7), b: rnd(-7, 7) }), ({ a, b }) => a && b && pgcd(a, b) === 1 && abs(a) !== abs(b) && S([abs(a), abs(b)]) !== '(3;2)' && abs(a * a - b * b) !== abs(2 * a * b)), d = a * a + b * b, X = a * a - b * b, Y = 2 * a * b, c = Math.random() < 0.5, N = c ? X : Y, f = c ? '\\cos' : '\\sin';
return exo({
title: 'Angle double d\'un argument inconnu', skill: 'Relier le carré d\'un complexe et l\'angle double',
statement: `Soit $\\theta$ un argument de $z = ${cx([a, b])}$. Sans calculer $\\theta$, déterminer la valeur exacte de $${f}(2\\theta)$.\n\n*Écrire une fraction irréductible, par exemple 5/7.*`, answer: rep(N, d),
hint1: 'De quel nombre, construit avec $z$, l\'angle $2\\theta$ est-il un argument ?', hint2: `Calcule $z^2$ sous forme algébrique, puis son module. Une seule des deux parties sert pour $${f}(2\\theta)$.`,
solution: `Un argument de $z^2$ est $2\\theta$.\n\n$z^2 = (${cx([a, b])})^2 = ${a * a} ${sg(Y)} ${abs(Y)}i - ${b * b} = ${cx([X, Y])}$.\n\n$|z^2| = |z|^2 = ${a * a} + ${b * b} = ${d}$.\n\nDonc $${f}(2\\theta) = ${fr(N, d)}$.`,
fautes: [{ a: String(N), m: `Un ${c ? 'cosinus' : 'sinus'} est compris entre $-1$ et $1$. As-tu divisé par le module de $z^2$ ?` }, { a: rep(c ? Y : X, d), m: c ? 'C\'est la partie imaginaire de $z^2$ qui a servi ici. Laquelle correspond au cosinus ?' : 'C\'est la partie réelle de $z^2$ qui a servi ici. Laquelle correspond au sinus ?' }, { a: rep(-N, d), m: 'Reprends le développement de $z^2$ avec les signes de $a$ et de $b$, et $i^2 = -1$.' }, { a: c ? rep(a * a, d) : rep(b * b, d), m: `C'est le carré du ${c ? 'cosinus' : 'sinus'} de $\\theta$. Il faut la formule de l'angle double, ou le calcul de $z^2$.` }, { a: rep(a * b, d), m: 'Le double produit compte deux fois : $(a + ib)^2$ contient $2iab$.' }]
});
},
() => {
const x = cherche(() => { const a = alea(5), w = alea(4), t = pick([-3, -2, -1, 2, 3]), al = Math.random() < 0.5, v = mul(al ? [t, 0] : [0, t], w), y = som(a, v), re = Math.random() < 0.5; const k = re ? 0 : 1, l = 1 - k, u = v[l]; return { a, b: som(a, w), w, al, y, k, l, v, au: al ? -u * w[l] / w[k] : u * w[k] / w[l] }; }, (q) => q.w[0] !== q.w[1] && q.w[0] !== -q.w[1] && q.b[0] && q.b[1] && q.y[1] && q.y[0] && q.y[q.k] !== q.v[q.k] && abs(q.au + q.a[q.k] - q.y[q.k]) > 0.01), { a, b, w, al, y, k, l, au } = x;
const zC = k ? `${y[0]} + ti` : `t ${sg(y[1])} ${im(y[1])}`, cd = al ? 'les points $A$, $B$ et $C$ sont alignés' : 'les droites $(AB)$ et $(AC)$ sont perpendiculaires', w2 = n2(w), v = dif(y, a), u = v[l];
const e = al ? (k ? `${w[0]}T ${plus(-u * w[1])}` : `${-w[1]}T ${plus(u * w[0])}`) : (k ? `${w[1]}T ${plus(u * w[0])}` : `${w[0]}T ${plus(u * w[1])}`), E = e.replace(/^(-?)1T/, '$1T');
const autre = fra(au + a[k]);
return exo({
title: 'Régler un point pour un alignement ou un angle droit', skill: 'Traduire un alignement ou une orthogonalité avec un quotient',
statement: `Les points $A$, $B$ et $C$ ont pour affixes $a = ${cx(a)}$, $b = ${cx(b)}$ et $c = ${zC}$, où $t$ est un réel. Déterminer la valeur de $t$ pour laquelle ${cd}.`, answer: String(y[k]),
hint1: `Que doit-on imposer au quotient $\\dfrac{c - a}{b - a}$ : être réel, ou être imaginaire pur ?`, hint2: `$b - a = ${cx(w)}$. Multiplie $c - a$ par le conjugué de $b - a$ : la partie ${al ? 'imaginaire' : 'réelle'} du résultat doit être nulle.`,
solution: `On étudie $\\dfrac{c - a}{b - a}$, avec $b - a = ${cx(w)}$. On pose $T = t ${plus(-a[k])}$, donc $c - a = ${k ? `${u} + Ti` : `T ${sg(u)} ${im(u)}`}$.\n\nEn multipliant en haut et en bas par $${cx([w[0], -w[1]])}$, le dénominateur devient $${w2}$. La partie ${al ? 'imaginaire' : 'réelle'} du numérateur est $${E}$.\n\n${al ? 'Les points sont alignés quand le quotient est réel' : 'Les droites sont perpendiculaires quand le quotient est imaginaire pur'} : $${E} = 0$, soit $T = ${v[k]}$ et $t = ${y[k]}$.\n\nOn contrôle :\n$$\\frac{c - a}{b - a} = \\frac{${cx(v)}}{${cx(w)}} = ${cx(al ? [v[0] / w[0], 0] : [0, v[1] / w[0]])}$$`,
fautes: [{ a: autre ? rep(...autre) : 'aucune', m: al ? 'Avec cette valeur, le quotient est imaginaire pur : les droites sont perpendiculaires. Que vaut un quotient quand les points sont alignés ?' : 'Avec cette valeur, le quotient est réel : les points sont alignés. Que vaut un quotient quand l\'angle est droit ?' }, { a: String(v[k]), m: `C'est ${k ? 'l\'ordonnée' : 'l\'abscisse'} du vecteur $\\overrightarrow{AC}$. On demande la valeur de $t$, qui est une coordonnée du point $C$.` }].filter((f) => f.a !== 'aucune')
});
},
() => ordre({ titre: 'Démonstration à remettre dans l\'ordre', competence: 'Rédiger une démonstration avec des nombres complexes', indice: 'Commence par l\'étape qui n\'utilise que l\'énoncé. Dans chaque autre étape, cherche ce qui vient d\'être écrit juste avant.', redaction: true, ...pick(PREUVES) })
],
4: [
() => {
const x = cherche(() => { const w = alea(5), u = alea(5), e = pick([1, -1]); return { w, u, e, a: som(w, u), b: som(w, mul([0, e], u)) }; }, ({ w, u, a, b }) => abs(u[0]) !== abs(u[1]) && a[0] && a[1] && b[0] && b[1] && distincts([S(w), S(som(w, som(dif(a, w), dif(b, w)))), S(dif(b, a))])), { w, u, e, a, b } = x, i = e > 0 ? 'i' : '-i', nb = dif(b, mul([0, e], a)), aut = som(a, dif(b, w)), mi = [a[0] + b[0], a[1] + b[1]];
return exo({
title: 'Retrouver le centre d\'une rotation', skill: 'Utiliser l\'écriture complexe d\'une rotation',
statement: `Une rotation d'angle $${e > 0 ? '' : '-'}\\dfrac{\\pi}{2}$ transforme le point $A$ d'affixe $a = ${cx(a)}$ en le point $B$ d'affixe $b = ${cx(b)}$. Quelle est l'affixe $\\omega$ de son centre ?${COUPLE}`, answer: S(w),
hint1: 'Écris la relation entre $a$, $b$ et $\\omega$, comme si le centre était connu.', hint2: `La relation est $b - \\omega = ${i}(a - \\omega)$. Rassemble les termes en $\\omega$ dans un même membre.`,
solution: `Par définition de la rotation, $b - \\omega = ${i}(a - \\omega)$.\n\nOn isole $\\omega$ : $b ${e > 0 ? '- ia' : '+ ia'} = \\omega(1 ${e > 0 ? '- i' : '+ i'})$.\n\n$b ${e > 0 ? '- ia' : '+ ia'} = ${cx(nb)}$, donc :\n$$\\begin{aligned} \\omega &= \\frac{${cx(nb)}}{1 ${e > 0 ? '- i' : '+ i'}} \\\\ &= \\frac{(${cx(nb)})(1 ${e > 0 ? '+ i' : '- i'})}{2} = ${cx(w)} \\end{aligned}$$\n\nOn contrôle : $a - \\omega = ${cx(u)}$ et $b - \\omega = ${cx(mul([0, e], u))}$, qui est bien le produit de $${cx(u)}$ par $${i}$.`,
fautes: [{ a: S(aut.map((v) => v || 0)), m: 'Ce point est à la même distance de $A$ et de $B$, avec un angle droit. Mais dans quel sens va-t-on alors de $A$ vers $B$ ?' }, { a: `(${rep(mi[0], 2)};${rep(mi[1], 2)})`, m: 'C\'est le milieu de $[AB]$. Vu du milieu, l\'angle entre $A$ et $B$ est plat. Il doit être droit.' }, { a: S(dif(b, a)), m: 'C\'est l\'affixe du vecteur $\\overrightarrow{AB}$. Une rotation n\'est pas une translation : cherche un point fixe.' }]
});
},
() => {
const { n, R, q, j } = cherche(() => ({ n: pick([3, 4, 6]), R: rnd(2, 5), q: rnd(0, 3), j: rnd(0, 2) }), (x) => (x.n < 6 || x.R < 5) && (x.j < 2 || x.n === 4 || x.R % 2 === 0) && !(x.n === 3 && x.R === 2) && !(x.n === 6 && x.j === 0)), c = R ** n, m = { 3: 3, 4: 2, 6: 1 }[n];
const cote = [R, m], per = [n * R, m], aire = n === 4 ? [2 * R * R, 1] : n === 3 ? [3 * R * R / 4, 3] : [3 * R * R / 2, 3], V = [cote, per, aire][j], nom = { 3: 'triangle équilatéral', 4: 'carré', 6: 'hexagone régulier' }[n], tc = [`${c}`, `-${c}`, `${c}i`, `-${c}i`][q];
const co = n === 6 ? `Avec $O$, deux sommets voisins forment un triangle équilatéral : le côté est égal au rayon, $${R}$.` : `Dans le triangle formé par $O$ et deux sommets voisins, le côté mesure $2 \\times ${R} \\times \\sin\\left(\\dfrac{\\pi}{${n}}\\right) = ${rl(cote)}$.`;
const fin = [`La longueur d'un côté est donc $${rl(cote)}$.`, `Le périmètre est $${n} \\times ${rl(cote)} = ${rl(per)}$.`, n === 4 ? `L'aire est $(${rl(cote)})^2 = ${rl(aire)}$.` : `L'aire d'un triangle équilatéral de côté $s$ est $\\dfrac{\\sqrt{3}}{4}s^2$. ${n === 3 ? 'Ici' : 'L\'hexagone en contient six'}, donc l'aire est $${rl(aire)}$.`][j];
const F = [{ a: rt([V[0] * (j === 2 ? (c / R) ** 2 : c / R), V[1]]), m: `As-tu pris $${c}$ pour rayon du cercle ? Le module des solutions vérifie $|z|^{${n}} = ${c}$.` }, ...(j === 1 ? [{ a: rt(cote), m: 'C\'est la longueur d\'un seul côté. On demande le périmètre.' }, { a: rt(aire), m: 'C\'est l\'aire du polygone. On demande son périmètre.' }] : j ? [{ a: rt(per), m: 'C\'est le périmètre du polygone. On demande son aire.' }] : [{ a: rt(per), m: 'C\'est le périmètre. On demande la longueur d\'un seul côté.' }]), ...(n < 6 ? [{ a: String(j === 0 ? R : j === 1 ? n * R : R * R), m: 'Le côté n\'est égal au rayon que dans un hexagone régulier. Ici, calcule la distance entre deux sommets voisins.' }] : [])];
return exo({
title: 'Polygone des solutions d\'une équation', skill: 'Résoudre une équation de la forme z puissance n égale a, et l\'interpréter',
statement: `Les images des solutions de l'équation $z^{${n}} = ${tc}$ sont les sommets d'un ${nom}. ${['Quelle est la longueur d\'un côté', 'Quel est son périmètre', 'Quelle est son aire'][j]} ?${EXACT}`, answer: rt(V),
hint1: 'Toutes les solutions ont le même module : le polygone est inscrit dans un cercle de centre $O$. Quel est son rayon ?', hint2: `Le rayon $r$ vérifie $r^{${n}} = ${c}$. Vus de $O$, deux sommets voisins sont séparés d'un angle $\\dfrac{2\\pi}{${n}}$.`,
solution: `Si $z = re^{i\\theta}$ est solution, alors $r^{${n}} = ${c}$, donc $r = ${R}$ : le polygone est inscrit dans le cercle de centre $O$ et de rayon $${R}$.\n\n${co}\n\n${fin}`,
fautes: F.filter((x, i) => x.a !== rt(V) && F.findIndex((y) => y.a === x.a) === i)
});
},
() => {
const { n, m } = cherche(() => ({ n: rnd(5, 12), m: alea(5) }), (x) => n2(x.m) > 2 && n2(x.m) !== x.n && !(n2(x.m) + 1 === x.n)), d = n2(m);
return exo({
title: 'Somme des carrés des distances aux sommets', skill: 'Combiner module, conjugué et somme des racines de l\'unité',
statement: `Soient $A_1, A_2, \\dots, A_{${n}}$ les images des $${n}$ racines $${n}$-ièmes de l'unité, et $M$ le point d'affixe $m = ${cx(m)}$. Calculer la valeur exacte de :\n$$MA_1^2 + MA_2^2 + \\dots + MA_{${n}}^2$$`, answer: String(n * (d + 1)),
hint1: 'Écris $MA_k^2 = |m - \\omega_k|^2$, puis remplace le carré du module par un produit avec le conjugué.', hint2: `En développant, $|m - \\omega_k|^2 = |m|^2 + 1 - m\\overline{\\omega_k} - \\bar{m}\\omega_k$. Que vaut la somme de tous les $\\omega_k$ ? Et celle de leurs conjugués ?`,
solution: `On note $\\omega_k$ l'affixe de $A_k$. Comme $|\\omega_k| = 1$ :\n$$\\begin{aligned} MA_k^2 &= (m - \\omega_k)(\\bar{m} - \\overline{\\omega_k}) \\\\ &= |m|^2 + 1 - m\\overline{\\omega_k} - \\bar{m}\\omega_k \\end{aligned}$$\n\nOn ajoute ces $${n}$ égalités. La somme des $\\omega_k$ est nulle, celle de leurs conjugués aussi : les deux derniers termes disparaissent.\n\nIl reste $${n}(|m|^2 + 1)$. Or $|m|^2 = ${m[0] * m[0]} + ${m[1] * m[1]} = ${d}$. La somme vaut $${n} \\times ${d + 1} = ${n * (d + 1)}$.`,
fautes: [{ a: String(n * d), m: 'C\'est la somme obtenue si tous les sommets étaient en $O$. Ils sont sur le cercle de rayon $1$ : que devient le terme $|\\omega_k|^2$ ?' }, { a: String(d + 1), m: 'As-tu ajouté toutes les distances ? Il y en a une par sommet.' }, { a: String(d), m: 'C\'est $|m|^2$, c\'est-à-dire $OM^2$. Développe $|m - \\omega_k|^2$ pour chaque sommet.' }]
});
},
() => {
const x = cherche(() => { const a = alea(9), b = alea(9), e = pick([1, -1]), T2 = som(som(a, b), mul([0, e], dif(a, b))); return { a, b, e, T2 }; }, ({ a, b, T2 }) => T2[0] % 2 === 0 && T2[1] % 2 === 0 && a[0] !== b[0] && a[1] !== b[1] && abs(T2[0]) < 21 && abs(T2[1]) < 21 && n2(dif(a, b)) > 16), { a, b, e, T2 } = x, t = T2.map((v) => v / 2 || 0), au = dif(som(a, b), t), d = ['droite', 'gauche'], g = (s) => d[s > 0 ? 1 : 0], i = (s) => (s > 0 ? '+ i' : '- i');
return exo({
title: 'Le trésor et le puits disparu', skill: 'Modéliser un trajet avec des rotations',
statement: `Un parchemin dit : « Pars du puits et marche tout droit jusqu'au chêne. Fais un quart de tour à **${g(e)}**, parcours encore la même distance, plante un premier drapeau. Reviens au puits. Marche tout droit jusqu'au hêtre, fais un quart de tour à **${g(-e)}**, parcours encore la même distance, plante un second drapeau. Le trésor est au milieu des deux drapeaux. »\n\nVoici, vu de dessus, un trajet avec un quart de tour à gauche :${PAS()}Sur la carte, le chêne a pour affixe $a = ${cx(a)}$ et le hêtre $b = ${cx(b)}$. Mais le puits a disparu ! Quelle est l'affixe du trésor ?${COUPLE}`, answer: S(t),
hint1: 'Appelle $m$ l\'affixe inconnue du puits. Exprime avec $m$ l\'affixe de chaque drapeau.', hint2: `Le premier drapeau a pour affixe $a ${i(e)}(a - m)$, le second $b ${i(-e)}(b - m)$. Calcule l'affixe du milieu : que devient $m$ ?`,
solution: `Soit $m$ l'affixe du puits. Du puits au chêne, le vecteur a pour affixe $a - m$. Un quart de tour à gauche le multiplie par $i$, à droite par $-i$.\n\nLe premier drapeau a pour affixe $a ${i(e)}(a - m)$, le second $b ${i(-e)}(b - m)$.\n\nDans la somme, les termes en $m$ s'annulent : il reste $a + b ${i(e)}(a - b)$. La position du puits ne compte pas !\n\n$a + b = ${cx(som(a, b))}$ et $a - b = ${cx(dif(a, b))}$. La somme vaut $${cx(T2)}$.\n\nLe trésor est au milieu : son affixe est $${cx(t)}$.`,
fautes: [{ a: S(au.map((v) => v || 0)), m: 'As-tu inversé la gauche et la droite ? Un quart de tour à gauche se fait dans le sens direct : on multiplie par $i$.' }, { a: `(${rep(a[0] + b[0], 2)};${rep(a[1] + b[1], 2)})`, m: 'C\'est le milieu entre les deux arbres. Le trésor est au milieu des deux drapeaux.' }, { a: S(T2), m: 'C\'est la somme des affixes des deux drapeaux. Que faut-il faire pour obtenir leur milieu ?' }]
});
},
() => {
const QS = [[1, 1], [1, -1], [-1, 1], [-1, -1], [2, 2], [0, 2]], py = ([a, b]) => (a ? `${a} ${sg(b)} ${abs(b)}j` : `${b}j`);
const run = (z0, q, f) => { let z = z0, n = 0; while (f(z) && n < 40) { z = mul(z, q); n++; } return { n, z }; };
const x = cherche(() => {
const q = pick(QS), c0 = pick([1, 1, 2, 3, 5]), z0 = pick([[c0, 0], [-c0, 0], [0, c0], [0, -c0]]), t = Math.random() < 0.6, s = t ? pick([20, 50, 100, 200, 500, 1000, 3000]) : pick([10, 20, 50, 100, 500]), f = t ? (z) => n2(z) < s * s : (z) => z[1] !== 0 || z[0] < s;
const r = run(z0, q, f), l = t ? run([Math.hypot(...z0), 0], [q[0] ? 2 * abs(q[0]) : 2, 0], (z) => z[0] < s).n : run(mul(z0, q), q, (z) => z[1] !== 0).n + 1; return { q, z0, t, s, r, l };
}, ({ r, l, q, t, s }) => r.n > 3 && r.n !== s && r.n < 17 && l !== r.n && !(t && !q[0])), { q, z0, t, s, r, l } = x, k = Math.round(Math.atan2(q[1], q[0]) * 4 / PI), M = q[0] ? rl([abs(q[0]), 2]) : '2', m0 = abs(z0[0] + z0[1]), a0 = z0[0] ? (z0[0] > 0 ? 0 : 2) : z0[1] > 0 ? 1 : -1;
return exo({
title: 'Programme Python et puissances d\'un complexe', skill: 'Prévoir l\'effet d\'une boucle sur un nombre complexe',
statement: `En Python, $i$ s'écrit \`1j\`. ${t ? '`abs(z)` donne le module de $z$.' : '`z.real` et `z.imag` donnent la partie réelle et la partie imaginaire de $z$.'}\n\n${programme([`z = ${z0[0] || `${z0[1]}j`}`, 'n = 0', `while ${t ? `abs(z) < ${s}` : `z.imag != 0 or z.real < ${s}`}:`, `    z = z * (${py(q)})`, '    n = n + 1', 'print(n)'], 'python')}\n\nQuel nombre ce programme affiche-t-il ?`, answer: String(r.n),
hint1: `Écris le nombre $${cx(q)}$ sous forme exponentielle. Que deviennent le module et l'argument de $z$ à chaque tour de boucle ?`, hint2: `À chaque tour, le module est multiplié par $${M}$${t ? '' : ` et l'argument augmente de $${piL(k, 4)}$. La boucle s'arrête quand $z$ est un réel supérieur ou égal à $${s}$`}.`,
solution: `On a $${cx(q)} = ${M}\\,${ei(k, 4)}$. Au départ, $z = ${cx(z0)}$, de module $${m0}$.\n\nAprès $n$ tours, $|z| = ${m0} \\times ${M === '2' ? '2^n' : `\\left(${M}\\right)^n`}$${t ? '' : ` et un argument de $z$ est $${a0 ? `${piL(a0, 2)} + ` : ''}n \\times ${k < 0 ? `\\left(${piL(k, 4)}\\right)` : piL(k, 4)}$`}.\n\n${t ? `La boucle continue tant que ce module est inférieur à $${s}$. Après $${r.n - 1}$ tours, son carré vaut $${nb(n2(run(z0, q, ((c) => () => c++ < r.n - 1)(0)).z))}$, et après $${r.n}$ tours, $${nb(n2(r.z))}$. On compare avec $${s}^2 = ${nb(s * s)}$.` : `La boucle s'arrête quand $z$ est réel et au moins égal à $${s}$ : l'argument doit être un multiple de $2\\pi$. La première fois que les deux conditions sont réunies, $n = ${r.n}$ et $z = ${r.z[0]}$.`}\n\nLe programme affiche $${r.n}$.`,
fautes: [{ a: String(l), m: t ? `As-tu multiplié le module par $${q[0] ? 2 * abs(q[0]) : 2}$ à chaque tour ? Calcule le module de $${cx(q)}$ avec une racine carrée.` : `À ce moment-là, $z$ est réel, mais regarde aussi la seconde condition : $z$ est-il au moins égal à $${s}$ ?` }, { a: [String(r.n - 1), String(r.n + 1)], m: 'Refais les derniers tours un par un. La condition est testée avant chaque multiplication, avec la valeur de $z$ à ce moment-là.' }].filter((f, i) => i || abs(l - r.n) !== 1)
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["TX2"] = "c4dcac";
