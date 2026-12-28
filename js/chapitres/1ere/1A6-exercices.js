// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures1ere.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/lyceeFigures2nde.js, js/complementsLycee.js, js/familles/1A1.js, js/familles/1A2.js, js/familles/1A3.js, js/familles/1A4.js, js/familles/1A5.js, js/familles/1A6.js, js/familles/1G1.js, js/familles/1G2.js, js/familles/1G3.js, js/familles/1S1.js, js/familles/1S2.js, js/familles/1S3.js : ne pas modifier.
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
`$v_0 = ${this.dec(vp)} \\div ${p === 1 ? this.paren(this.dec(q)) : `${this.paren(this.dec(q))}^{${p}} = ${this.dec(vp)} \\div ${this.paren(this.dec(q ** p, 8))}`} = ${this.dec(v0)}$, donc $v_n = ${this.dec(v0)} \\times ${this.paren(this.dec(q))}^n$.`,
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
const n = this.randInt(4, q === 2 ? 8 : 5);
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
const p = pick([0, 0, 1, 1, rnd(2, 5)]), u0 = rnd(1, 9), r = rnd(2, 5), n = pick([10, 20, 30, 12, 14]), un = u0 + (n - p) * r, k = n - p + 1, faux = p === 1 ? n + 1 : n - p, forme = rnd(0, 2);
const compte = { t: `La somme contient $${faux}$ termes.`, c: `${faux} = ${k}` }, e = `${u0} + ${n - p} \\times ${r}`;
return {
type: 'relations', sujet: 'nombre de termes d\'une somme', intro: `$(u_n)$ est arithmétique, de premier terme $u_${p} = ${u0}$ et de raison $${r}$. ${nom()} calcule $S = u_${p} + u_${p + 1} + \\dots + u_{${n}}$.`, fausse: forme + 1, v: { S: k * (u0 + un) / 2, [`u_{${n}}`]: un },
lignes: [...[[compte, `$u_{${n}} = ${e} = ${un}$`], [`$u_{${n}} = ${e} = ${un}$`, compte], [`$u_{${n}} = ${e}$`, `$u_{${n}} = ${un}$`, compte]][forme], `$S = ${faux} \\times ${fr(`${u0} + ${un}`, 2)} = ${dec(faux * (u0 + un) / 2)}$`],
pourquoi: `De $u_${p}$ à $u_{${n}}$, il y a $${n}${p ? ` - ${p}` : ''} + 1 = ${k}$ termes, car on compte aussi $u_${p}$.`,
correction: `$S = ${k} \\times ${fr(`${u0} + ${un}`, 2)} = ${dec(k * (u0 + un) / 2)}$.`,
demande: 'Combien vaut $S$ ?', reponse: txt(k * (u0 + un) / 2), cible: 'S',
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
do { for (let i = n - 1; i > 0; i--) { const j = rnd(0, i); [place[i], place[j]] = [place[j], place[i]]; } } while (place.every((x, i) => x === i) || place.every((x, i) => x === n - 1 - i));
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
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = G.atelier.rnd;
const pick = G.atelier.pick;
const melange = G.atelier.melange;
const cherche = G.atelier.cherche;
const prenom = G.atelier.prenom;
const nb = G.atelier.nb;
const fr = G.atelier.fr;
const par = G.atelier.par;
const plus = G.atelier.plus;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const tableau = G.atelier.tableau;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const rect = G.atelierFigures.rect;
const lu = (t) => {
const s = String(t).replace(/[${}]|\\,|\s/g, (c) => (c === '{' || c === '}' ? c : '')).replace(/\{,\}/g, '.').replace(/−/g, '-');
const f = s.match(/(-?)\\d?frac\{(-?\d+)\}\{(-?\d+)\}/);
if (f) return (f[1] ? -1 : 1) * f[2] / f[3];
const m = s.match(/-?\d+(?:\.\d+)?/g);
return m ? Number(m[m.length - 1]) : NaN;
};
const egal = (a, b) => Math.abs(a - b) < 0.006;
const unique = (l, cle) => l.filter((e, i) => l.findIndex((x) => cle(x) === cle(e)) === i);
const nombres = (q, l) => (q.options
? l.flatMap(([v, m]) => q.options.filter((t, i) => i !== q.correctIndex && egal(lu(t.split(/=|\\approx/).pop()), v)).map((a) => ({ a, m })))
: unique(l, (e) => Math.round(e[0] * 100)).map(([v, m]) => ({ a: rep(Math.round(v * 100) / 100), m })));
const couples = (q, l) => (q.options
? l.flatMap(([[x, y], m]) => q.options.filter((t, i) => { const [a, b] = t.split(' et ').map((s) => lu(s.split('=').pop())); return i !== q.correctIndex && egal(a, x) && egal(b, y); }).map((a) => ({ a, m })))
: unique(l, (e) => e[0].map((v) => Math.round(v * 1000)).join()).map(([[x, y], m]) => ({ a: `(${rep(x)};${rep(y)})`, m })));
const donnee = (q, nom) => { const i = q.statement.indexOf(`${nom} = `); return i < 0 ? NaN : lu(q.statement.slice(i + nom.length + 3).split('$')[0]); };
const raisonDe = (q) => { const m = q.statement.match(/raison (?:\$[rq] = |\$)([^$]*)\$/); return m ? lu(m[1]) : NaN; };
const points = (q) => [...q.statement.matchAll(/\((\d+) ; ([-−]?[\d,]+)\)/g)].map((m) => Number(m[2].replace('−', '-').replace(',', '.')));
const FOIS = (k, mot) => (k === 1 ? `une seule fois ${mot}` : `$${k}$ fois ${mot}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_1A6(q, o) {
const s = q.statement;
switch (q.title) {
case 'Terme d\'une suite arithmétique': {
const p = Number(s.match(/terme \$u_(\d)/)[1]), u = donnee(q, `u_${p}`), r = raisonDe(q), n = Number(s.match(/Calculer \$u_\{(\d+)/)[1]), k = n - p;
const pas = (j) => [u + j * r, `C'est ce qu'on obtient en ajoutant ${FOIS(j, 'la raison')}. Combien de pas y a-t-il de $u_${p}$ à $u_{${n}}$ ?`];
return nombres(q, [pas(k + 1), pas(k - 1), pas(k + 2), [u - k * r, 'Vérifie le signe de la raison : ajouter un nombre négatif fait descendre, ajouter un nombre positif fait monter.'],
[k * r, `Tu as calculé ce qu'on ajoute en tout. On part de $u_${p}$, qui n'est pas nul.`], [n * r, 'Tu as multiplié la raison par le rang. Il manque la valeur de départ.'],
[u * r + n, 'Les rôles sont mélangés : c\'est la raison que l\'on répète, puis on l\'ajoute au premier terme.'], [(u + r) * k, 'La multiplication ne porte que sur la raison, pas sur le premier terme.']]);
}
case 'Terme d\'une suite géométrique': {
const v = donnee(q, 'v_0'), r = raisonDe(q), n = Number(s.match(/Calculer \$v_(\d)/)[1]);
const f = (j) => [v * r ** j, `C'est ce qu'on obtient en multipliant ${FOIS(j, 'par la raison')}. Combien de pas y a-t-il de $v_0$ à $v_${n}$ ?`];
return nombres(q, [f(n - 1), f(n + 1), [v * r * n, 'Tu as multiplié la raison par le rang. Une puissance est un produit répété : $q^3 = q \\times q \\times q$.'],
[v + n * r, 'Tu as ajouté la raison à chaque pas. Dans une suite géométrique, on multiplie.'], [-v * r ** n, r < 0 ? 'Vérifie le signe : le produit d\'un nombre pair de facteurs négatifs est positif, celui d\'un nombre impair est négatif.' : 'Vérifie le signe : la puissance est positive, le premier terme donne le signe du résultat.'],
...(v === 1 ? [] : [[(v * r) ** n, 'L\'exposant ne porte que sur la raison : calcule la puissance avant de multiplier par $v_0$.']])]);
}
case 'Reconnaître une suite arithmétique': case 'Reconnaître une suite géométrique': {
const geo = /géom/.test(q.title), lit = (t) => { const m = t.match(/raison \$([^$]*)\$(?:.*= ([^$]*)\$)?/); return { g: /géom/.test(t), r: lu(m[1]), u: m[2] ? lu(m[2]) : NaN }; }, J = lit(q.options[q.correctIndex]);
return q.options.map((t, i) => {
if (i === q.correctIndex) return null;
const x = lit(t);
if (x.g !== J.g) return { a: t, m: geo ? 'Calcule $u_0$, $u_1$ et $u_2$ : ajoute-t-on toujours le même nombre ?' : 'Calcule $u_0$, $u_1$ et $u_2$ : multiplie-t-on toujours par le même nombre ?' };
if (x.r === J.r) return { a: t, m: geo ? 'Pour trouver $u_0$, on remplace $n$ par $0$ partout, y compris dans l\'exposant.' : 'Pour trouver $u_0$, on remplace $n$ par $0$. Tu as peut-être calculé un autre terme.' };
if (x.r === -J.r && x.u === J.u) return { a: t, m: geo ? 'Regarde le signe du nombre qui est élevé à la puissance.' : 'Regarde le signe devant le terme en $n$ : la suite monte-t-elle ou descend-elle ?' };
return { a: t, m: geo ? 'Le nombre placé devant ne change pas avec $n$. La raison est le nombre par lequel on multiplie à chaque rang.' : 'Les rôles sont échangés : la raison est le nombre qui multiplie $n$.' };
}).filter(Boolean);
}
case 'Suite arithmétique lue sur un nuage de points': {
const v = points(q), r = v[1] - v[0], g = Number((s.match(/gradué de \$(\d+)\$/) || [])[1]);
return couples(q, [[[v[1], r], 'La raison est bonne. Le premier terme est l\'ordonnée du point d\'abscisse $0$, sur l\'axe vertical.'], [[v[0], v[1]], 'Le second nombre est $u_1$. La raison est ce qu\'on ajoute pour passer de $u_0$ à $u_1$.'],
[[v[0], -r], 'Le premier terme est bon. Regarde si les points montent ou descendent.'], ...(g > 1 ? [[[v[0], r / g], `L'axe des ordonnées est gradué de $${g}$ en $${g}$ : un carreau ne vaut pas $1$.`], [[v[0] / g, r / g], `L'axe des ordonnées est gradué de $${g}$ en $${g}$ : un carreau ne vaut pas $1$.`]] : [])]);
}
case 'Nature d\'une suite lue sur un nuage de points': {
const v = points(q);
const ar = v[1] - v[0] === v[2] - v[1];
return q.options.map((t, i) => {
if (i === q.correctIndex) return null;
if (/ni arith/.test(t)) return { a: t, m: ar ? 'Compare les écarts $u_1 - u_0$, $u_2 - u_1$, $u_3 - u_2$ : que remarques-tu ?' : 'Les points ne sont pas alignés, mais calcule aussi les quotients $\\dfrac{u_1}{u_0}$ et $\\dfrac{u_2}{u_1}$.' };
if (/géom/.test(t)) return { a: t, m: 'Multiplie chaque terme par ce nombre : retrouves-tu bien le terme suivant, à tous les rangs ?' };
return { a: t, m: ar ? 'Ajoute cette raison à $u_0$ : retrouves-tu $u_1$ ? Regarde aussi si les points montent ou descendent.' : 'Les points d\'une suite arithmétique sont alignés. Est-ce le cas ici ?' };
}).filter(Boolean);
}
case 'Raison d\'une suite arithmétique': case 'Terme général d\'une suite arithmétique': {
const T0 = [...s.matchAll(/u_\{(\d+)\} = (-?\d+)/g)].map((m) => [Number(m[1]), Number(m[2])]), [[p, up], B] = T0, gen = !B;
const r = gen ? raisonDe(q) : (B[1] - up) / (B[0] - p), u0 = up - p * r, c = (x, y) => (gen ? [y, x] : [x, y]);
return couples(q, [[c(r, up), `La raison est bonne, mais ce premier terme est $u_{${p}}$. Il faut revenir au rang $0$.`], [c(r, up + p * r), `La raison est bonne. Pour revenir de $u_{${p}}$ à $u_0$, on enlève la raison à chaque pas.`],
[c(r, u0 + r), 'C\'est $u_1$. Compte de nouveau les pas jusqu\'au rang $0$.'],
...(gen ? [] : [[[-r, up + p * r], `La raison est l'écart entre le terme d'arrivée et le terme de départ : $u_{${B[0]}} - u_{${p}}$, dans cet ordre.`], [[(B[1] - up) / B[0], up], `L'écart se partage entre les pas qui vont du rang $${p}$ au rang $${B[0]}$, et $u_{${p}}$ n'est pas $u_0$.`],
[[B[1] - up, up], 'Tu as donné l\'écart total. Il se partage entre plusieurs pas.'], [[B[1] - up, up - p * (B[1] - up)], 'Tu as donné l\'écart total. Il se partage entre plusieurs pas.']])]);
}
case 'Raison d\'une suite géométrique': {
const [[p, a], [, b]] = [...s.matchAll(/v_\{(\d+)\} = (\d+)/g)].map((m) => [Number(m[1]), Number(m[2])]), r = Math.sqrt(b / a), d = (b - a) / 2;
return couples(q, [[[r * r, a / r / r], 'Entre ces deux termes, il y a deux pas : ce quotient est $q^2$, pas $q$.'], [[r, a], `La raison est bonne, mais ce premier terme est $v_{${p}}$. Il faut revenir au rang $0$.`], [[r, a / r ** (p - 1)], 'La raison est bonne. C\'est $v_1$ : compte de nouveau les divisions pour revenir au rang $0$.'],
[[d, a - p * d], 'Tu as traité la suite comme une suite arithmétique. Ici, on multiplie par la même raison à chaque pas.'], [[r * r, a / r ** (2 * p)], 'Entre ces deux termes, il y a deux pas : ce quotient est $q^2$, pas $q$.']]);
}
case 'Terme général d\'une suite géométrique': {
if (q.options) return [{ a: '$\\frac{3}{32}$', m: 'Compte de nouveau les pas : la suite commence à $v_1$, pas à $v_0$.' }, { a: '$\\frac{3}{8}$', m: 'Compte de nouveau les multiplications nécessaires pour aller de $v_1$ à $v_5$.' }, { a: '$\\frac{1}{16}$', m: 'C\'est la puissance de la raison. Il manque le premier terme.' }];
const [, p, x] = s.match(/v_\{(\d+)\} = ([^$]*)\$/), r = raisonDe(q), a = lu(x), n = Number(p);
return couples(q, [[[a, r], `La raison est bonne, mais ce nombre est $v_{${n}}$. Il faut $v_0$.`], [[a * r ** n, r], `Pour revenir de $v_{${n}}$ à $v_0$, on divise par la raison à chaque pas.`], ...(n * r === r ** n ? [] : [[[a / (n * r), r], 'Tu as divisé par la raison multipliée par le rang. On divise par une puissance de la raison.']]), [[a - n * r, r], 'Tu as enlevé la raison à chaque pas, comme pour une suite arithmétique. Ici, on divise.']]);
}
case 'Trouver l\'erreur : nombre de termes d\'une somme':
return [1, 2, 3, 4].filter((k) => String(k) !== q.answer).map((k) => ({ a: String(k), m: 'Refais cette ligne en partant de l\'énoncé et de ce qui est écrit avant elle. Combien de termes la somme compte-t-elle vraiment ?' }));
case 'Corriger l\'erreur : nombre de termes d\'une somme': {
const m = [...s.matchAll(/S = ([\d\\, ]+) \\times \\dfrac\{(-?\d+) \+ (-?\d+)\}\{2\}/g)].pop();
if (!m) return [];
const [, n, x, y] = m.map(lu);
return nombres(q, [[n * (x + y) / 2, 'C\'est le résultat du travail proposé, qui contient l\'erreur. Compte les termes un par un sur un exemple plus court.'], [n * (x + y), 'La somme du premier et du dernier terme se divise par $2$ : on multiplie par leur moyenne.']]);
}
case 'Somme de termes consécutifs d\'une suite arithmétique': {
const u = donnee(q, 'u_0'), r = raisonDe(q), n = Number(s.match(/dots \+ u_\{(\d+)/)[1]), d = u + n * r;
return nombres(q, [[n * (u + d) / 2, `Tu as compté $${n}$ termes. Compte-les sur un exemple court : combien y en a-t-il de $u_0$ à $u_2$ ?`], [(n + 1) * (u + d), 'Tu as oublié de diviser par $2$ : on multiplie par la **moyenne** du premier et du dernier terme.'],
[(n + 1) * u + n * r, 'La raison ne s\'ajoute pas une seule fois par terme : le dernier terme la contient déjà plusieurs fois. Utilise la moyenne du premier et du dernier.'], [(n + 2) * (u + d + r) / 2, `Tu es allé jusqu'au terme de rang $${n + 1}$. La somme s'arrête avant.`], [d, 'C\'est le dernier terme. On demande la somme de tous les termes.']]);
}
case 'Somme de termes d\'une suite géométrique': {
const v = donnee(q, 'v_0'), r = raisonDe(q), n = Number(s.match(/dots \+ v_\{(\d+)/)[1]), S = (k) => v * (r ** k - 1) / (r - 1);
return nombres(q, [[S(n), `L'exposant de la formule est le nombre de termes. Combien de termes y a-t-il de $v_0$ à $v_{${n}}$ ?`], [v * r ** n, 'C\'est le dernier terme. On demande la somme de tous les termes.'], [S(n + 2), `L'exposant de la formule est le nombre de termes. Combien de termes y a-t-il de $v_0$ à $v_{${n}}$ ?`],
...(r > 2 ? [[v * (r ** (n + 1) - 1), 'Tu as oublié de diviser par $1 - q$, au dénominateur de la formule.']] : []), ...(v > 1 ? [[S(n + 1) / v, 'Tu as calculé la somme des puissances de la raison. Il reste à tenir compte du premier terme.']] : [])]);
}
case 'Somme des premiers entiers': {
const n = lu(s.match(/dots \+ (\d+)/)[1]);
return nombres(q, [[n * (n + 1), 'Tu as calculé l\'aire du rectangle formé par deux escaliers. La somme demandée correspond à un seul.'], [n * (n - 1) / 2, 'Vérifie ta formule avec $1 + 2 + 3$ : elle doit donner $6$.'], [n * n, 'Vérifie ta formule avec $1 + 2 + 3$ : elle doit donner $6$.'], [(n + 1) * (n + 2) / 2, `Tu as ajouté $${n + 1}$ de trop : la somme s'arrête à $${n}$.`], [n * n / 2, 'Vérifie ta formule avec $1 + 2 + 3$ : elle doit donner $6$.']]);
}
case 'Terme de rang élevé à partir d\'un nuage de points': {
const v = points(q), N = Number(s.match(/Calculer \$u_\{(\d+)/)[1]);
if (/arithm/.test(s)) {
const r = v[1] - v[0], g = Number((s.match(/gradué de \$(\d+)\$/) || [])[1]);
return nombres(q, [[v[0] + (N - 1) * r, 'Le premier point a pour abscisse $0$, pas $1$ : compte de nouveau les pas.'], [v[0] + (N + 1) * r, 'Le premier point a pour abscisse $0$ : compte de nouveau les pas.'], [N * r, 'Tu as calculé ce qu\'on ajoute en tout. Il manque la valeur de départ, $u_0$.'], [v[0] - N * r, 'Regarde si les points montent ou descendent : cela donne le signe de la raison.'], ...(g > 1 ? [[v[0] + N * r / g, `L'axe des ordonnées est gradué de $${g}$ en $${g}$ : un carreau ne vaut pas $1$.`]] : [])]);
}
const x = v[1] / v[0], [hn, hd] = Math.abs(x) < 1 ? [Math.sign(x), Math.round(1 / Math.abs(x))] : [x, 1], f = (j) => o.fraction(v[0] * hn ** j, hd ** j);
return [{ a: f(N - 1), m: `C'est $u_{${N - 1}}$. Le premier point a pour abscisse $0$ : compte de nouveau les multiplications.` }, { a: f(N + 1), m: `C'est $u_{${N + 1}}$. Le premier point a pour abscisse $0$ : compte de nouveau les multiplications.` },
{ a: rep(v[0] + N * (v[1] - v[0])), m: 'Tu as ajouté le même nombre à chaque rang. Les points ne sont pas alignés : ici, on multiplie.' }];
}
case 'Évolutions en pourcentage et suite géométrique': {
const [A] = o.nombres(s), t = lu(s.match(/de \$([^$]*?)\\,\\%/)[1]) / 100 * (/diminue/.test(s) ? -1 : 1), n = Number(s.match(/bout de \$(\d+)/)[1]);
return nombres(q, [[A * (1 + n * t), 'Tu as multiplié le pourcentage par le nombre d\'années. Chaque année, il s\'applique à la nouvelle valeur, pas à la valeur de départ.'], [A * (1 + t) ** (n - 1), `C'est la valeur au bout de $${n - 1}$ ans. Compte de nouveau les évolutions.`], [A * (1 - t) ** n, t > 0 ? 'Tu as traduit une baisse. Ici, la quantité augmente.' : 'Tu as traduit une hausse. Ici, la quantité diminue.'],
[A * (1 + t) ** (n + 1), `C'est la valeur au bout de $${n + 1}$ ans. Compte de nouveau les évolutions.`], [A * (1 + t), 'C\'est la valeur au bout d\'un an seulement.'], [A * (1 + t) * n, 'On multiplie par le coefficient à chaque année : c\'est une puissance, pas un produit par le nombre d\'années.']]);
}
case 'Pour aller plus loin : suite arithmético-géométrique': {
const [, x, z] = s.match(/u_\{n\+1\} = (.*?)u_n ([+-] \d+)/), a = x.trim() === '-' ? -1 : x.trim() ? lu(x) : 1, b = Number(z.replace(' ', '')), l = b / (1 - a), F = (v, d) => o.fraction(v, d);
const E = unique([[[-b, 1 - a], 'Vérifie le signe : remplace $\\ell$ par ta valeur dans $\\ell = a\\ell + b$, avec les nombres de l\'énoncé.'], [[b, a], 'Tu as divisé par le coefficient de $u_n$. Regroupe d\'abord les termes en $\\ell$ dans le même membre.'], ...(a === -1 ? [[[2 * b, 1], 'L\'équation contient deux fois $\\ell$ : il faut diviser, pas multiplier.']] : [[[b, 1 + a], 'En passant $a\\ell$ dans l\'autre membre, on le soustrait, on ne l\'ajoute pas.']]), [[b, 1], 'Tu as donné la constante de l\'énoncé. Le nombre cherché vérifie $\\ell = a\\ell + b$.']], ([[n, d]]) => Math.round(n / d * 1000)).filter(([[n, d]]) => !egal(n / d, l));
return q.options ? E.flatMap(([[n, d], m]) => q.options.filter((t, i) => i !== q.correctIndex && egal(lu(t.split('=')[1]), n / d)).map((t) => ({ a: t, m }))) : E.map(([[n, d], m]) => ({ a: F(n, d), m }));
}
case 'Somme géométrique en situation': {
const [a, r, n] = o.nombres(s).slice(0, 3), S = (k) => a * (r ** k - 1) / (r - 1);
return nombres(q, [[a * r ** (n - 1), 'C\'est le nombre d\'arbres plantés la dernière année. On demande le total.'], [S(n + 1), 'L\'exposant de la formule est le nombre de termes, c\'est-à-dire le nombre d\'années.'], [S(n - 1), 'Il y a une plantation chaque année, y compris la première : compte de nouveau les termes.'], [a * r ** n, 'Ce n\'est pas un total : tu as calculé un seul terme de la suite.'],
...(r > 2 ? [[a * (r ** n - 1), 'Tu as oublié de diviser par $1 - q$, au dénominateur de la formule.']] : []), [a * n * r, 'Le nombre d\'arbres est multiplié **chaque année** : les termes ne sont pas tous égaux.'], [a * n, 'Tu as compté le même nombre d\'arbres chaque année. Il est multiplié d\'une année à l\'autre.']]);
}
case 'Comparer deux évolutions : recherche d\'un seuil': {
const [A, r, B, t] = o.nombres(s), N = q.options ? lu(q.options[q.correctIndex]) : Number(q.answer), Bn = (n) => B * (1 + t / 100) ** n;
return nombres(q, [-3, -2, -1, 1, 2, 3].map((d) => N + d).filter((n) => n > 0).map((n) => [n, n < N ? `Au bout de $${n}$ mois, le site A compte $${nb(A + n * r)}$ abonnés et le site B environ $${nb(Math.round(Bn(n)))}$. Qui est devant ?`
: `Au bout de $${n}$ mois, le site B est bien devant. L'était-il déjà avant ?`]));
}
case 'Somme d\'une suite géométrique': return [{ a: '$128$', m: 'C\'est la puissance qui apparaît dans la formule. Vérifie sur $1 + 2 + 4$.' }, { a: '$63$', m: 'Tu as oublié le dernier terme : compte de nouveau les termes de la somme.' }, { a: '$255$', m: 'Tu as ajouté un terme qui n\'est pas dans la somme.' }];
case 'Modélisation par une suite géométrique': return [{ a: /1\{,\}02/, m: 'Multiplier par un nombre plus grand que $1$ fait augmenter la population. Ici, elle diminue.' }, { a: /1000n/, m: 'Tu enlèves chaque année le même nombre d\'habitants. Or les $2\\,\\%$ se calculent sur une population qui change.' }, { a: /0\{,\}02/, m: 'Ce nombre est la part perdue. On multiplie par la part qui reste.' }];
case 'Limite de la somme d\'une suite géométrique': return [{ a: '$3$', m: 'Calcule $S_1$ et $S_2$ : les termes ajoutés deviennent vite très petits.' }, { a: '$1$', m: 'C\'est $S_0$, le premier terme. On ajoute ensuite des nombres positifs.' }, { a: /frac\{2\}\{3\}/, m: 'C\'est le dénominateur $1 - q$ de la formule. La somme est déjà plus grande que $1$.' }];
case 'Suite arithmétique et terme général': return [{ a: '$-60$', m: 'C\'est ce qu\'on ajoute en tout. Il manque la valeur de départ.' }, { a: '$-53$', m: 'Compte de nouveau les pas : le premier terme est $u_0$.' }, { a: '$64$', m: 'La raison est négative : les termes descendent.' }];
case 'Somme des termes d\'une suite arithmétique': return [{ a: '$603$', m: 'Compte de nouveau les termes : résous $5 + 3n = 62$, puis n\'oublie pas le terme de rang $0$.' }, { a: '$1340$', m: 'Tu as oublié de diviser par $2$ : on multiplie par la moyenne du premier et du dernier.' }, { a: '$700$', m: 'Vérifie la moyenne du premier et du dernier terme, puis le nombre de termes.' }];
case 'Montrer qu\'une suite n\'est pas géométrique': return [{ a: /^Non, car/, m: 'L\'argument est faux : une suite constante non nulle est à la fois arithmétique et géométrique.' }, { a: /^Oui/, m: 'Passer au suivant en ajoutant toujours le même nombre, c\'est la définition d\'une autre famille de suites.' }, { a: /^On ne peut/, m: 'Si le quotient change entre deux rangs, a-t-on besoin des autres termes ?' }];
default: return [];
}
},
familles_1A6() {
return {
1: [
() => {
const [h, quoi, sens, mot, ts] = pick([
['Le loyer d\'un studio augmente', 'ce loyer', 1, 'années', [1, 2, 3, 1.5, 2.5]], ['La population d\'une ville augmente', 'le nombre d\'habitants', 1, 'années', [1, 2, 3, 4, 0.5, 1.2]], ['Le nombre d\'abonnés d\'une chaîne augmente', 'ce nombre', 1, 'mois', [8, 12, 15, 20, 25, 30]],
['La valeur d\'une voiture diminue', 'cette valeur', -1, 'années', [12, 15, 18, 20, 25]], ['La masse d\'un glacier diminue', 'cette masse', -1, 'années', [1, 2, 3, 4, 2.5]], ['La quantité d\'un médicament dans le sang diminue', 'cette quantité', -1, 'heures', [10, 15, 20, 25, 30]], ['Le nombre d\'habitants d\'un village diminue', 'ce nombre', -1, 'années', [1, 2, 3, 1.5]]
]), t = pick(ts), a = 1 + sens * t / 100, x = (v) => Math.round(v * 1e6) / 1e6, u = { années: 'an', mois: 'mois', heures: 'heure' }[mot];
return exo({
title: 'Raison d\'une évolution en pourcentage', skill: 'Associer une suite géométrique à une évolution à taux constant',
statement: `${h} de $${nb(t)}\\,\\%$ par ${u}. On note $u_n$ ${quoi} après $n$ ${mot}. La suite $(u_n)$ est géométrique. Quelle est sa raison ?`, answer: rep(x(a)),
hint1: 'Par quel nombre multiplie-t-on une quantité pour lui appliquer cette évolution ?', hint2: `${sens > 0 ? 'On garde' : 'On part de'} $100\\,\\%$ et on ${sens > 0 ? 'ajoute' : 'enlève'} $${nb(t)}\\,\\%$.`,
solution: `Après cette ${sens > 0 ? 'hausse' : 'baisse'}, il y a $100\\,\\% ${sens > 0 ? '+' : '-'} ${nb(t)}\\,\\% = ${nb(100 + sens * t)}\\,\\%$ de la valeur précédente.\n\nOn multiplie donc à chaque fois par $${nb(x(a))}$ : c'est la raison de la suite.`,
fautes: [{ a: rep(x(t / 100)), m: sens > 0 ? 'Multiplier par ce nombre donne seulement l\'augmentation. Il faut garder aussi la valeur de départ.' : 'Multiplier par ce nombre donne ce qui est perdu. On cherche ce qui reste.' },
{ a: [rep(t), rep(-t)], m: 'C\'est le pourcentage. La raison est le nombre par lequel on **multiplie** à chaque étape.' }, { a: rep(x(-t / 100)), m: 'Une raison négative donnerait des quantités négatives une fois sur deux.' },
{ a: rep(x(1 - sens * t / 100)), m: sens > 0 ? 'Multiplier par un nombre plus petit que $1$ fait diminuer.' : 'Multiplier par un nombre plus grand que $1$ fait augmenter.' }, { a: [...(t < 10 ? [rep(x(1 + sens * t / 10))] : []), rep(x(1 + sens * t / 1000))], m: `Vérifie l'écriture décimale de $${nb(t)}\\,\\%$ : c'est $${nb(t)}$ divisé par $100$.` }, { a: rep(100 + sens * t), m: 'C\'est un pourcentage. Écris-le sous forme décimale pour obtenir la raison.' }]
});
},
() => {
const p = prenom(), k = pick(['a+', 'a-', 'g+', 'g-', 'gx']);
let h, bon, faux, sol, i2;
if (k[0] === 'a') {
const m = k === 'a-', [A, d, txt0] = m ? pick([() => { const A = rnd(8, 20) * 50, d = pick([15, 20, 25, 30]); return [A, d, `Une cuve contient $${nb(A)}$ litres d'eau. Chaque jour, on en utilise $${d}$ litres. On note $u_n$ le volume, en litres, après $n$ jours.`]; }, () => { const A = rnd(12, 30) * 10, d = pick([8, 12, 14, 15]); return [A, d, `Une bougie mesure $${A}$ mm. Chaque heure, elle raccourcit de $${d}$ mm. On note $u_n$ sa hauteur, en millimètres, après $n$ heures.`]; }])()
: pick([() => { const A = rnd(4, 20) * 20, d = pick([15, 25, 30, 35]); return [A, d, `${p.nom} a $${A}$ € d'économies et met de côté $${d}$ € par mois. On note $u_n$ ses économies, en euros, après $n$ mois.`]; }, () => { const A = rnd(48, 75) * 10, d = pick([8, 12, 15]); return [A, d, `Un loyer est de $${A}$ € par mois. Il augmente de $${d}$ € par an. On note $u_n$ le loyer mensuel, en euros, après $n$ années.`]; }])();
h = txt0; bon = `$u_n = ${nb(A)} ${m ? '-' : '+'} ${d}n$`;
faux = [[`$u_n = ${nb(A)} \\times ${m ? par(-d) : d}^n$`, m ? 'Cette formule multiplie à chaque étape. Ici, on enlève toujours le même nombre.' : 'Cette formule multiplie à chaque étape. Ici, on ajoute toujours le même nombre.'], [`$u_n = ${d} ${m ? '-' : '+'} ${nb(A)}n$`, 'Remplace $n$ par $0$ : cette formule ne donne pas la valeur de départ.'],
[`$u_n = ${nb(A)} ${m ? '-' : '+'} ${d}^n$`, 'Calcule $u_2 - u_1$ avec cette formule : retrouves-tu l\'évolution de l\'énoncé ?'], [`$u_n = ${nb(A)} ${m ? '+' : '-'} ${d}n$`, 'Regarde le sens de l\'évolution : la quantité augmente-t-elle ou diminue-t-elle ?']];
sol = `À chaque étape, on ${m ? 'enlève' : 'ajoute'} $${d}$ : la suite est arithmétique de raison $${m ? -d : d}$, et $u_0 = ${nb(A)}$.`; i2 = `On ${m ? 'enlève' : 'ajoute'} toujours le même nombre : que vaut $u_n$ après $n$ étapes ?`;
} else if (k === 'gx') {
const A = pick([20, 30, 50, 80, 150]), d = pick([2, 3]);
h = `Une vidéo est vue $${A}$ fois le jour de sa sortie. Ensuite, le nombre de vues quotidiennes est multiplié par $${d}$ chaque jour. On note $u_n$ le nombre de vues du $n$-ième jour qui suit la sortie, avec $u_0 = ${A}$.`; bon = `$u_n = ${A} \\times ${d}^n$`;
faux = [[`$u_n = ${A} + ${d}n$`, 'Cette formule ajoute toujours le même nombre. Ici, on multiplie.'], [`$u_n = ${A} \\times ${d}n$`, 'Remplace $n$ par $0$ : cette formule donne $0$, et non la valeur de départ.'], [`$u_n = ${d} \\times ${A}^n$`, 'Remplace $n$ par $0$ : cette formule ne donne pas la valeur de départ.'], [`$u_n = ${A * d}^n$`, 'L\'exposant ne porte que sur le nombre par lequel on multiplie à chaque étape.']];
sol = `À chaque étape, on multiplie par $${d}$ : la suite est géométrique de raison $${d}$, et $u_0 = ${A}$.`; i2 = 'On multiplie toujours par le même nombre : comment écrit-on un produit répété ?';
} else {
const m = k === 'g-', [A, t, f] = m ? pick([[rnd(9, 24) * 1000, pick([12, 15, 18, 20]), (A, t) => `Une voiture est achetée $${nb(A)}$ €. Elle perd $${t}\\,\\%$ de sa valeur chaque année. On note $u_n$ sa valeur, en euros, après $n$ années.`], [rnd(4, 9) * 100, pick([4, 5, 6, 8]), (A, t) => `Un village compte $${A}$ habitants. Leur nombre diminue de $${t}\\,\\%$ par an. On note $u_n$ ce nombre après $n$ années.`]])
: pick([[rnd(5, 30) * 100, pick([2, 3, 4]), (A, t) => `${p.nom} place $${nb(A)}$ € au taux annuel de $${t}\\,\\%$, à intérêts composés. On note $u_n$ le capital, en euros, après $n$ années.`], [rnd(12, 40) * 1000, pick([2, 3, 4]), (A, t) => `Une ville compte $${nb(A)}$ habitants. Leur nombre augmente de $${t}\\,\\%$ par an. On note $u_n$ ce nombre après $n$ années.`]]);
const c = nb((100 + (m ? -t : t)) / 100), e = nb(t / 100);
h = f(A, t); bon = `$u_n = ${nb(A)} \\times ${c}^n$`;
faux = [[`$u_n = ${nb(A)} \\times ${e}^n$`, m ? 'Multiplier par ce nombre donne ce qui est perdu, pas ce qui reste.' : 'Multiplier par ce nombre donne seulement l\'augmentation. Il faut garder aussi la valeur précédente.'], [`$u_n = ${nb(A)} ${m ? '-' : '+'} ${t}n$`, `Cette formule ${m ? 'enlève' : 'ajoute'} $${t}$ unités à chaque fois. Un pourcentage se calcule sur la valeur précédente.`],
[`$u_n = ${nb(A)} \\times ${c}n$`, 'Remplace $n$ par $0$ : cette formule donne $0$, et non la valeur de départ.'], [`$u_n = ${nb(A)} \\times ${nb((100 + (m ? t : -t)) / 100)}^n$`, 'Regarde le sens de l\'évolution : multiplier par un nombre plus grand que $1$ fait augmenter une quantité positive.']];
sol = `${m ? 'Diminuer' : 'Augmenter'} de $${t}\\,\\%$, c'est multiplier par $${c}$ : la suite est géométrique de raison $${c}$, et $u_0 = ${nb(A)}$.`; i2 = `Par quel nombre multiplie-t-on pour ${m ? 'diminuer' : 'augmenter'} de $${t}\\,\\%$ ?`;
}
return qcm({ title: 'Quelle formule pour cette situation ?', skill: 'Modéliser une évolution par une suite', statement: `${h}\n\nQuelle formule donne $u_n$ ?`, bon, faux: melange(faux), hint1: 'À chaque étape, ajoute-t-on toujours le même nombre, ou multiplie-t-on toujours par le même nombre ?', hint2: i2, solution: `${sol}\n\nDonc ${bon}.` });
},
() => {
const [p, n, c] = cherche(() => [pick([0, 0, 1, 2, 3, 4, 5, 6, 8, 10]), rnd(9, 40), pick(['s', 's', 'p', 'j'])], ([p, n, c]) => n - p > 6 && (c !== 'p' || p > 3) && (c !== 'j' || (p > 2 && n < 29)) && n - p + 1 !== p);
const k = n - p + 1;
const h = c === 's' ? `Combien de termes la somme $S = u_{${p}} + u_{${p + 1}} + \\dots + u_{${n}}$ contient-elle ?` : c === 'p' ? `On lit un livre de la page $${p}$ à la page $${n}$, ces deux pages comprises. Combien de pages lit-on ?` : `On verse chaque jour une somme sur un compte, du $${p}$ au $${n}$ mars, ces deux jours compris. Combien de versements fait-on ?`;
return exo({
title: 'Compter les termes d\'une somme', skill: 'Compter les termes de rang p à rang n', statement: h, answer: String(k),
hint1: 'Essaie avec un cas plus court : de $5$ à $7$ compris, combien y a-t-il de nombres entiers ?', hint2: `Combien d'entiers y a-t-il de $0$ à $${n}$ ? Lesquels faut-il retirer ?`,
solution: `De $0$ à $${n}$, il y a $${n + 1}$ nombres. ${p === 0 ? 'On les garde tous' : `On retire ceux qui viennent avant $${p}$ : il y en a $${p}$`}.\n\n${p === 0 ? `Il y a donc $${n} + 1 = ${k}$ termes, car $u_0$ compte aussi.` : `$${n + 1} - ${p} = ${k}$ : ${c === 's' ? `la somme contient $${k}$ termes` : c === 'p' ? `on lit $${k}$ pages` : `on fait $${k}$ versements`}.`}`,
fautes: [{ a: String(n - p), m: p === 0 ? 'C\'est le rang du dernier terme. Compte les termes de $u_0 + u_1 + u_2$ : as-tu le même nombre que le rang ?' : 'La différence compte les pas entre le début et la fin. Essaie avec une liste de trois éléments : trouves-tu trois ?' }, ...(p > 1 ? [{ a: [String(n), String(n + 1)], m: `Tu as compté depuis le début. Ici, on commence à $${p}$.` }] : []),
{ a: [n - p - 1, ...(p === 2 ? [] : [n - p + 2])].map(String), m: 'Vérifie ta façon de compter sur une liste très courte, écrite en entier.' }]
});
},
() => {
const geo = pick([1, 1, 0]), d = pick([0, 0, 1, 3]);
const [u, r] = geo ? cherche(() => { const [n, e] = pick([[2, 1], [3, 1], [-2, 1], [-3, 1], [1, 2], [-1, 2], [3, 2], [1, 5], [10, 1], [1, 10]]); return [rnd(1, 6) * e ** 3 * pick([1, 1, -1]), n / e]; }, ([x]) => Math.abs(x) < 2500) : [rnd(-9, 20, [0]), rnd(-9, 9, [-1, 0, 1])];
const v = [0, 1, 2, 3].map((i) => Math.round((geo ? u * r ** i : u + i * r) * 1000) / 1000), q1 = v[1] / v[0], e1 = v[1] - v[0], [rn, rd] = Number.isInteger(r) ? [r, 1] : Math.abs(r) < 1 ? [Math.sign(r), Math.round(1 / Math.abs(r))] : [Math.round(r * 2), 2], F = fr(rn, rd);
if (geo ? e1 === r : Number.isInteger(q1) && q1 === e1) return this.familles_1A6()[1][3]();
return exo({
title: 'Raison lue dans un tableau de valeurs', skill: 'Reconnaître la nature d\'une suite et trouver sa raison',
statement: `La suite $(u_n)$ est soit arithmétique, soit géométrique. Voici quatre termes consécutifs.\n\n${tableau([['$n$', ...v.map((x, i) => `$${i + d}$`)], ['$u_n$', ...v.map((x) => `$${nb(x)}$`)]])}\n\nQuelle est sa **raison** ?`, answer: rep(rn, rd),
hint1: 'Calcule deux différences de termes consécutifs. Sont-elles égales ?', hint2: geo ? 'Les différences ne sont pas égales : calcule les quotients.' : `La première différence est $${nb(v[1])} - ${par(v[0])}$.`,
solution: geo ? `Les différences ne sont pas égales : $${nb(v[1])} - ${par(v[0])} = ${nb(e1)}$ et $${nb(v[2])} - ${par(v[1])} = ${nb(v[2] - v[1])}$. La suite est donc géométrique.\n\nOn divise un terme par le précédent : la raison est $${F}$. On vérifie : $${nb(v[1])} \\times ${r < 0 ? `\\left(${F}\\right)` : F} = ${nb(v[2])}$.`
: `Les différences sont égales : $${nb(v[1])} - ${par(v[0])} = ${e1}$ et $${nb(v[2])} - ${par(v[1])} = ${e1}$. La suite est arithmétique de raison $${e1}$.`,
fautes: geo ? [{ a: rep(e1), m: 'C\'est la différence $u_{n+1} - u_n$ entre les deux premiers termes. Est-elle la même entre les deux suivants ?' }, { a: rep(rd, rn), m: 'Tu as divisé dans le mauvais sens : on divise un terme par celui qui le **précède**.' }, { a: rep(-rn, rd), m: 'Regarde les signes de deux termes consécutifs : sont-ils les mêmes ?' }]
: [{ a: rep(-r), m: 'Regarde si les termes augmentent ou diminuent. La raison est un terme moins celui qui le précède.' }, ...(Number.isInteger(q1 * 100) ? [{ a: rep(q1), m: 'Tu as divisé les deux premiers termes. Ce quotient est-il le même pour les deux suivants ?' }] : []), { a: rep(v[3] - v[0]), m: 'Tu as pris l\'écart entre le premier et le dernier terme du tableau : il y a plusieurs pas entre eux.' }]
});
}
],
2: [
() => {
const m = pick(['c', 't', 'm', 'd']), a = 24, [r, k0, nom] = { c: [3, 1, 'carrés en ligne'], t: [2, 1, 'triangles en ligne'], m: [5, 1, 'maisons accolées'], d: [5, 2, 'carrés sur deux lignes'] }[m];
const w = m === 't' ? 28 : a, large = (k) => (m === 't' ? (k + 1) * w / 2 : k * w), B = 56, E = (x1, y1, x2, y2) => L(x1, y1, x2, y2, { c: C.orange, w: 3.2 });
let s = '', x = 0;
for (let k = 1; k <= 3; k++) {
if (m === 't') { const h = 24; for (let i = 0; i < k + 2; i++) { const X = x + i * w / 2, haut = i % 2; if (i <= k) s += E(X, haut ? B - h : B, X + w / 2, haut ? B : B - h); if (i < k) s += E(X, haut ? B - h : B, X + w, haut ? B - h : B); } } else {
const et = m === 'd' ? 2 : 1;
for (let e = 0; e < et; e++) for (let i = 0; i <= k; i++) s += E(x + i * a, B - e * a, x + i * a, B - (e + 1) * a);
for (let e = 0; e <= et; e++) for (let i = 0; i < k; i++) s += E(x + i * a, B - e * a, x + (i + 1) * a, B - e * a);
if (m === 'm') for (let i = 0; i < k; i++) s += E(x + i * a, B - a, x + (i + 0.5) * a, B - a - 16) + E(x + (i + 0.5) * a, B - a - 16, x + (i + 1) * a, B - a);
}
s += T(x + large(k) / 2, B + 22, `étape ${k}`, { t: 13 }); x += large(k) + 34;
}
const N = rnd(12, 40), u = (k) => k0 + r * k;
return exo({
title: 'Motif d\'allumettes', skill: 'Modéliser un motif géométrique par une suite arithmétique',
statement: `On construit un motif avec des allumettes, toujours de la même façon.${fig(`Étapes 1, 2 et 3 d'un motif formé de ${nom} : ${u(1)}, ${u(2)} et ${u(3)} allumettes.`, s)}Combien d'allumettes faut-il pour l'étape $${N}$ ?`, answer: String(u(N)),
hint1: 'Compte les allumettes des trois étapes. Que faut-il ajouter pour passer d\'une étape à la suivante ?', hint2: `On note $u_n$ le nombre d'allumettes de l'étape $n$ : $u_1 = ${u(1)}$. Combien de pas y a-t-il de $u_1$ à $u_{${N}}$ ?`,
solution: `On compte $${u(1)}$, $${u(2)}$, puis $${u(3)}$ allumettes. À chaque étape, on en ajoute $${r}$ : les nombres d'allumettes forment une suite arithmétique de raison $${r}$, avec $u_1 = ${u(1)}$.\n\nDe $u_1$ à $u_{${N}}$, il y a $${N - 1}$ pas :\n$$u_{${N}} = ${u(1)} + ${N - 1} \\times ${r} = ${u(N)}$$\n\nIl faut $${u(N)}$ allumettes.`,
fautes: [{ a: String(u(1) + N * r), m: `Tu as ajouté $${r}$ autant de fois que le numéro de l'étape. Pour l'étape $2$, combien de fois l'ajoute-t-on à la première ?` }, { a: String(N * u(1)), m: 'Deux éléments voisins ont des allumettes en commun : le nombre n\'est pas proportionnel au numéro de l\'étape.' },
{ a: String(N * r), m: 'Essaie ta méthode sur l\'étape $1$ : trouves-tu le nombre d\'allumettes du dessin ?' }, { a: String((N - 1) * r), m: 'Tu as calculé ce qu\'on ajoute depuis la première étape. Il manque les allumettes de cette étape.' }]
});
},
() => {
const cr = pick([true, false]), A = () => rnd(2, 15), q1 = () => pick(['2', '3', '1{,}5', '1{,}2', '4']), q0 = () => pick(['0{,}5', '0{,}8', '0{,}9', '0{,}3']);
const P = [
() => { const b = rnd(2, 9); return [`$u_n = ${rnd(-20, -2)} + ${b}n$`, 1, `Suite arithmétique de raison $${b}$, positive : elle est croissante.`]; },
() => { const b = rnd(2, 9); return [`$u_n = ${rnd(10, 60)} - ${b}n$`, -1, `Suite arithmétique de raison $-${b}$, négative : elle est décroissante.`]; },
() => { const b = rnd(2, 9); return [`$u_0 = ${rnd(-9, 30)}$ et $u_{n+1} = u_n - ${b}$`, -1, `Suite arithmétique de raison $-${b}$, négative : elle est décroissante.`]; },
() => { const b = rnd(2, 9); return [`$u_0 = ${rnd(-30, 9)}$ et $u_{n+1} = u_n + ${b}$`, 1, `Suite arithmétique de raison $${b}$, positive : elle est croissante.`]; },
() => { const k = q1(); return [`$u_n = ${A()} \\times ${k}^n$`, 1, `Suite géométrique : premier terme positif, raison $${k} > 1$. Elle est croissante.`]; },
() => { const k = q0(); return [`$u_n = ${A()} \\times ${k}^n$`, -1, `Suite géométrique : premier terme positif, raison $${k}$ entre $0$ et $1$. Elle est décroissante.`]; },
() => { const k = q1(); return [`$u_n = -${A()} \\times ${k}^n$`, -1, `Suite géométrique : premier terme négatif, raison $${k} > 1$. Les termes s'éloignent de $0$ en restant négatifs : elle est décroissante.`]; },
() => { const k = q0(); return [`$u_n = -${A()} \\times ${k}^n$`, 1, `Suite géométrique : premier terme négatif, raison $${k}$ entre $0$ et $1$. Les termes restent négatifs et se rapprochent de $0$ : elle est croissante.`]; },
() => { const k = q1(); return [`$u_0 = -${A()}$ et $u_{n+1} = ${k}u_n$`, -1, `Suite géométrique : premier terme négatif, raison $${k} > 1$. Elle est décroissante.`]; },
() => [`$u_n = ${A()} \\times (-${rnd(2, 5)})^n$`, 0, 'Suite géométrique de raison négative : les termes changent de signe à chaque rang. Elle n\'est ni croissante ni décroissante.']
];
const l = cherche(() => melange(P).slice(0, 4).map((f) => f()), (x) => { const n = x.filter((y) => y[1] === (cr ? 1 : -1)).length; return n > 0 && n < 4 && x.some((y) => /\\times|[}\d]u_n/.test(y[0]) && y[1] === (cr ? 1 : -1)); });
return multi({
titre: 'Quelles suites sont croissantes ou décroissantes ?', competence: 'Donner le sens de variation d\'une suite arithmétique ou géométrique', sujet: 'Voici quatre suites, définies pour tout entier naturel $n$.', question: `Quelles suites sont ${cr ? 'croissantes' : 'décroissantes'} ?`,
propositions: l.map(([t, v, p]) => ({ t, v: v === (cr ? 1 : -1), p })), indice: 'Pour chaque suite, dis d\'abord si elle est arithmétique ou géométrique.', indice2: 'Pour une suite géométrique, regarde la raison **et** le signe du premier terme. En cas de doute, calcule $u_0$, $u_1$ et $u_2$.'
});
},
() => {
const geo = pick([1, 0, 0]), p = pick([0, 1, 1]), [u, r, n] = geo ? cherche(() => [rnd(2, 7), pick([2, 3, 5]), rnd(4, 11)], ([a, b, c]) => a !== b && a * b ** c < 9000) : [...cherche(() => [rnd(-9, 25, [0]), rnd(-8, 9, [-1, 0, 1]), rnd(9, 40)], ([a, b, c]) => a + c * b !== b * (c + p) && a !== b)], N = n + p, v = geo ? u * r ** n : u + n * r;
return exo({
title: 'Rang d\'un terme donné', skill: 'Résoudre une équation avec le terme général',
statement: `La suite $(u_n)$ est ${geo ? 'géométrique' : 'arithmétique'}, de premier terme $u_${p} = ${u}$ et de raison $${r}$. Un terme est égal à $${nb(v)}$. Quel est son rang $n$ ?`, answer: String(N),
hint1: `Combien de fois faut-il ${geo ? 'multiplier par' : 'ajouter'} la raison pour passer de $u_${p}$ à ce terme ?`, hint2: geo ? `Calcule $${nb(v)} \\div ${u}$, puis reconnais une puissance de $${r}$.` : `De $${u}$ à $${nb(v)}$, l'écart est $${nb(v - u)}$. Chaque pas vaut $${r}$.`,
solution: `${geo ? `$${nb(v)} \\div ${u} = ${nb(r ** n)} = ${r}^{${n}}$ : on multiplie $${n}$ fois par la raison.` : `$${nb(v)} ${u < 0 ? '+' : '-'} ${Math.abs(u)} = ${nb(v - u)}$ et $${nb(v - u)} \\div ${par(r)} = ${n}$ : on ajoute $${n}$ fois la raison.`}\n\nIl y a donc $${n}$ pas à partir de $u_${p}$. Le rang est $${p} + ${n} = ${N}$ : $u_{${N}} = ${nb(v)}$.`,
fautes: [{ a: String(p ? n : n + 1), m: p ? 'C\'est le nombre de pas depuis le premier terme. Quel est le rang de ce premier terme ?' : 'Le premier terme a le rang $0$, et non $1$. Compte les pas à partir de lui.' }, ...(geo ? [{ a: String(v / u), m: 'Tu as trouvé la puissance de la raison. On demande un rang : combien de fois multiplie-t-on ?' }, { a: rep(v / u, r), m: 'Tu as divisé par la raison une seule fois. Cherche plutôt l\'exposant de la puissance.' }]
: [{ a: String(v - u), m: 'C\'est l\'écart avec le premier terme. Combien de fois la raison y est-elle contenue ?' }, { a: rep(v, r), m: 'Tu as oublié le premier terme : enlève-le avant de diviser par la raison.' }]), { a: String(n + 2), m: 'Recompte les pas sur les trois premiers termes, en écrivant leurs rangs.' }]
});
}
],
3: [
() => {
const p = prenom(), [A, d, n, h] = pick([
() => { const a = rnd(2, 8) * 10, r = pick([5, 10, 15]), n = pick([8, 10, 12, 14, 15]); return [a, r, n, `${p.nom} verse $${a}$ € sur un livret le premier mois, puis, chaque mois, $${r}$ € de plus que le mois précédent. Quelle somme totale a-t-${p.il} versée en $${n}$ mois ?`]; },
() => { const a = rnd(6, 12), r = pick([1, 2, 3]), n = rnd(7, 11); return [a, r, n, `${p.nom} court $${a}$ km la première semaine, puis, chaque semaine, $${r}$ km de plus que la semaine précédente. Quelle distance totale, en kilomètres, a-t-${p.il} courue en $${n}$ semaines ?`]; },
() => { const a = rnd(8, 20), r = pick([2, 3, 4]), n = rnd(9, 16); return [a, r, n, `${p.nom} fait $${a}$ pompes le premier jour, puis, chaque jour, $${r}$ de plus que la veille. Combien de pompes a-t-${p.il} faites au total en $${n}$ jours ?`]; }
])(), D = A + (n - 1) * d, S = n * (A + D) / 2;
return exo({
title: 'Total d\'une quantité qui augmente régulièrement', skill: 'Calculer une somme de termes d\'une suite arithmétique en situation', statement: h, answer: String(S),
hint1: 'Les quantités forment une suite arithmétique. Quel est son dernier terme ?', hint2: `On note $u_1 = ${A}$ le premier terme. Le dernier est $u_{${n}}$ : combien de fois a-t-on ajouté $${d}$ ?`,
solution: `Les quantités forment une suite arithmétique : $u_1 = ${A}$ et la raison est $${d}$.\n\nLe dernier terme est :\n$$u_{${n}} = ${A} + ${n - 1} \\times ${d} = ${D}$$\n\nIl y a $${n}$ termes, de $u_1$ à $u_{${n}}$ :\n$$${n} \\times \\frac{${A} + ${D}}{2} = ${nb(S)}$$\n\nLe total est $${nb(S)}$${/€/.test(h) ? ' €' : /km/.test(h) ? ' km' : ''}.`,
fautes: [{ a: rep(D), m: 'C\'est la dernière quantité, pas le total. Il reste à additionner tous les termes.' }, { a: rep(n * (2 * A + n * d), 2), m: `Vérifie le dernier terme : au deuxième rang, on a ajouté $${d}$ une seule fois.` }, { a: rep((n + 1) * (2 * A + n * d), 2), m: 'La suite commence au rang $1$ : compte de nouveau les termes.' },
{ a: String(n * (A + d)), m: 'La quantité augmente à chaque fois : les termes ne sont pas tous égaux.' }, { a: String(n * A), m: 'Tu as compté la même quantité à chaque fois, sans l\'augmentation.' }, { a: String(n * (A + D)), m: 'Il manque la division par $2$ : on multiplie par la moyenne du premier et du dernier terme.' }, { a: String(A * n + d), m: 'L\'augmentation se répète à chaque fois, elle ne s\'ajoute pas une seule fois.' }]
});
},
() => {
const p = prenom();
const [A, t, S, n, c] = cherche(() => {
const c = pick(['livret', 'loyer', 'ville', 'voiture', 'dose', 'dose']), A = { livret: rnd(8, 40) * 100, loyer: rnd(48, 70) * 10, ville: rnd(15, 60) * 1000, voiture: rnd(12, 28) * 1000, dose: rnd(6, 20) * 50 }[c], t = { livret: pick([2, 3, 4]), loyer: pick([2, 3]), ville: pick([2, 3]), voiture: pick([12, 15, 18, 20]), dose: pick([15, 20, 25, 30]) }[c];
const g = 1 + (/voi|dos/.test(c) ? -t : t) / 100, n = /voi|dos/.test(c) ? rnd(3, 8) : rnd(6, 15), pas = { livret: 100, loyer: 10, ville: 1000, voiture: 500, dose: 10 }[c];
return [A, t, Math.round(A * (g ** n + g ** (n - 1)) / 2 / pas) * pas, n, c];
}, ([A, t, S, n, c]) => { const g = 1 + (/voi|dos/.test(c) ? -t : t) / 100, x = A * g ** n, y = A * g ** (n - 1), e = 0.12 * Math.abs(x - y); return Math.min(x, y) + e < S && S < Math.max(x, y) - e && Math.ceil(Math.abs(S / A - 1) * 100 / t) !== n; });
const bas = /voi|dos/.test(c), g = 1 + (bas ? -t : t) / 100, u = (k) => A * g ** k, V = (k) => nb(c === 'ville' ? Math.round(u(k)) : Math.round(u(k) * 10) / 10), an = c === 'dose' ? ['heure', 'd\'heures'] : ['an', 'd\'années'], lin = Math.ceil(Math.abs(S / A - 1) * 100 / t), uni = c === 'ville' ? 'habitants' : c === 'dose' ? 'mg' : '€';
const h = { livret: `${p.nom} place $${nb(A)}$ € sur un livret à $${t}\\,\\%$ par an, à intérêts composés. Au bout de combien d'années aura-t-${p.il} plus de $${nb(S)}$ € pour la première fois ?`, loyer: `Un loyer mensuel est de $${A}$ €. Il augmente de $${t}\\,\\%$ par an. Au bout de combien d'années vaudra-t-il plus de $${S}$ € pour la première fois ?`,
ville: `Une ville compte $${nb(A)}$ habitants. Leur nombre augmente de $${t}\\,\\%$ par an. Au bout de combien d'années la ville aura-t-elle plus de $${nb(S)}$ habitants pour la première fois ?`, voiture: `Une voiture est achetée $${nb(A)}$ €. Elle perd $${t}\\,\\%$ de sa valeur chaque année. Au bout de combien d'années vaudra-t-elle moins de $${nb(S)}$ € pour la première fois ?`,
dose: `On injecte $${nb(A)}$ mg d'un médicament. Chaque heure, le corps en élimine $${t}\\,\\%$. Au bout de combien d'heures en restera-t-il moins de $${S}$ mg pour la première fois ?` }[c];
const G2 = nb(Math.round(g * 100) / 100);
return exo({
title: 'À partir de quand le seuil est-il franchi ?', skill: 'Déterminer un seuil avec une suite géométrique', statement: `${h}\n\n*Calculatrice autorisée. Répondre par un nombre entier.*`, answer: String(n),
hint1: 'Écris la valeur après $n$ étapes, puis essaie plusieurs valeurs de $n$ à la calculatrice.', hint2: `Après $n$ ${c === 'dose' ? 'heures' : 'années'}, la valeur est $${nb(A)} \\times ${G2}^n$.`,
solution: `Chaque ${c === 'dose' ? 'heure' : 'année'}, on multiplie par $${G2}$. Après $n$ ${c === 'dose' ? 'heures' : 'années'}, la valeur est $${nb(A)} \\times ${G2}^n$.\n\nÀ la calculatrice, on trouve environ :\n• pour $n = ${n - 1}$ : $${V(n - 1)}$ ${uni} ;\n• pour $n = ${n}$ : $${V(n)}$ ${uni}.\n\nLa suite est ${bas ? 'décroissante' : 'croissante'} : le seuil est franchi pour la première fois au bout de $${n}$ ${c === 'dose' ? 'heures' : 'ans'}.`,
fautes: [...(lin > 0 && Math.abs(lin - n) > 0 ? [{ a: String(lin), m: `C'est ce qu'on trouve en ${bas ? 'enlevant' : 'ajoutant'} chaque fois $${t}\\,\\%$ de la valeur **de départ**. Le pourcentage s'applique à la valeur précédente.` }] : []),
...[-3, -2, -1, 1, 2, 3].map((d) => n + d).filter((k) => k > 0 && k !== lin).map((k) => ({ a: String(k), m: k < n ? `Pour $n = ${k}$, la calculatrice donne environ $${V(k)}$ ${uni}. Compare avec le seuil.` : 'Le seuil est bien franchi à ce moment-là. L\'était-il déjà plus tôt ?' }))]
});
},
() => {
const som = pick([1, 1, 0]), mul = pick([0, 1]);
const [u0, r, x] = cherche(() => (som ? [rnd(2, 7), mul ? pick([2, 3]) : rnd(2, 6), mul ? rnd(3, 5) : rnd(4, 6)] : [rnd(2, 9), mul ? pick([2, 3]) : rnd(3, 8), mul ? rnd(6, 60) * 10 : rnd(30, 80)]), ([a, b, y]) => { if (som) return a !== b; let u = a, k = 0; while (u < y) { u = mul ? u * b : u + b; k++; } return u !== y && k > 3 && k < 10; });
const op = mul ? '*' : '+', f = (u) => (mul ? u * r : u + r), T0 = [u0]; while (T0.length < 14) T0.push(f(T0[T0.length - 1]));
const S = (k) => T0.slice(0, k).reduce((a, b) => a + b, 0), n = som ? x : T0.findIndex((v) => v >= x), rep0 = som ? S(x) : n;
const code = som ? ['def mystere(n):', `    u = ${u0}`, '    s = 0', '    for k in range(n):', '        s = s + u', `        u = u ${op} ${r}`, '    return s'] : ['def mystere(s):', `    u = ${u0}`, '    n = 0', '    while u < s:', `        u = u ${op} ${r}`, '        n = n + 1', '    return n'];
return exo({
title: 'Résultat renvoyé par un programme', skill: 'Lire un algorithme de somme ou de seuil', statement: `Voici une fonction écrite en Python.\n\n${programme(code, 'python')}\n\nQuel nombre renvoie l'appel mystere(${x}) ?`, answer: String(rep0),
hint1: 'Fais tourner le programme à la main : écris les valeurs des variables après chaque passage dans la boucle.', hint2: som ? `La variable u prend les valeurs $${T0[0]}$, $${T0[1]}$, $${T0[2]}$… Que fait-on de ces valeurs ?` : `La variable u prend les valeurs $${T0[0]}$, $${T0[1]}$, $${T0[2]}$… Quand la boucle s'arrête-t-elle ?`,
solution: som ? `La variable u contient les termes d'une suite ${mul ? 'géométrique' : 'arithmétique'} de premier terme $${u0}$ et de raison $${r}$. La variable s additionne les $${x}$ premiers termes :\n$$${T0.slice(0, x).join(' + ')} = ${rep0}$$\n\nLe programme renvoie $${rep0}$.`
: `La variable u contient les termes d'une suite ${mul ? 'géométrique' : 'arithmétique'} : ${T0.slice(0, n + 1).map((v) => `$${v}$`).join(', ')}.\n\nLa boucle tourne tant que u est plus petit que $${x}$. Elle s'arrête à $${T0[n]}$, après $${n}$ passages. Le programme renvoie $${n}$ : c'est le premier rang où le terme atteint ou dépasse $${x}$, en partant du rang $0$.`,
fautes: som ? [{ a: String(T0[x]), m: 'C\'est la dernière valeur de u. Regarde quelle variable est renvoyée à la dernière ligne.' }, { a: String(T0[x - 1]), m: 'C\'est la dernière valeur ajoutée. Regarde quelle variable est renvoyée à la dernière ligne.' }, { a: [String(S(x + 1)), String(S(x - 1))], m: 'Compte les passages dans la boucle : range(3), par exemple, donne trois passages.' }, { a: String(S(x + 1) - u0), m: 'Regarde l\'ordre des deux lignes de la boucle : on ajoute u à s **avant** de modifier u.' }]
: [{ a: String(T0[n]), m: 'C\'est la dernière valeur de u. Regarde quelle variable est renvoyée à la dernière ligne.' }, { a: String(n - 1), m: `Après ce nombre de passages, u vaut $${T0[n - 1]}$. La boucle s'arrête-t-elle déjà ?` }, { a: String(n + 1), m: 'Au départ, n vaut $0$. Elle n\'augmente qu\'à la fin d\'un passage dans la boucle.' }, { a: String(S(n + 1)), m: 'Ce programme n\'additionne pas les termes : il compte des passages dans la boucle.' }]
});
}
],
4: [
() => {
const [A, d, t, n, X, Y] = cherche(() => {
const A = rnd(12, 30) * 500, d = rnd(12, 60) * 10, t = pick([2, 2.5, 3, 4]), n = rnd(8, 15), g = 1 + t / 100;
return [A, d, t, n, n * (2 * A + (n - 1) * d) / 2, A * (g ** n - 1) / (g - 1)];
}, ([A, d, t, n, X, Y]) => { const D = A + (n - 1) * d, E = A * (1 + t / 100) ** (n - 1); return Math.abs(X - Y) > 100 && Math.abs(X - Y) < 0.03 * X && Math.abs(D - E) > 20 && Math.abs(Y - Math.round(Y)) < 0.4 && d !== A * t / 100; });
const a = X < Y, R = Math.round, g = nb(1 + t / 100), D = A + (n - 1) * d, bon = R(Math.min(X, Y)), Yk = (k) => A * ((1 + t / 100) ** k - 1) / (t / 100);
return exo({
title: 'Deux baux : le total le moins cher', skill: 'Comparer une somme arithmétique et une somme géométrique',
statement: `${pick(['Une boulangère', 'Un fleuriste', 'Une libraire', 'Un coiffeur'])} hésite entre deux baux pour son local. Dans les deux cas, le loyer de la première année est de $${nb(A)}$ €.\n\n• **Premier bail** : le loyer annuel augmente de $${d}$ € chaque année.\n• **Second bail** : le loyer annuel augmente de $${nb(t)}\\,\\%$ chaque année.\n\nOn compare les deux baux d'après leur total sur $${n}$ ans. Quel est le total du moins cher, en euros ?\n\n*Calculatrice autorisée. Arrondir à l'unité si besoin.*`, answer: String(bon),
hint1: 'Quelle est la nature de chaque suite de loyers ? On cherche une somme, pas le dernier loyer.', hint2: `Chaque total compte $${n}$ loyers. Le dernier loyer du premier bail est $${nb(A)} + ${n - 1} \\times ${d}$ € ; le second est multiplié par $${g}$ chaque année.`,
solution: `**Premier bail.** Les loyers forment une suite arithmétique. Le dernier est $${nb(A)} + ${n - 1} \\times ${d} = ${nb(D)}$ €. Le total est :\n$$${n} \\times \\frac{${nb(A)} + ${nb(D)}}{2} = ${nb(X)}$$\n\n**Second bail.** Les loyers forment une suite géométrique de raison $${g}$. Le total est :\n$$${nb(A)} \\times \\frac{1 - ${g}^{${n}}}{1 - ${g}} \\approx ${nb(R(Y))}$$\n\nLe ${a ? 'premier' : 'second'} bail est le moins cher : $${nb(bon)}$ € sur $${n}$ ans.`,
fautes: [{ a: String(R(Math.max(X, Y))), m: 'C\'est bien le total de l\'un des baux. L\'as-tu comparé avec celui de l\'autre ?' }, { a: [String(R(D)), String(R(A * (1 + t / 100) ** (n - 1)))], m: 'C\'est le loyer de la dernière année. On compare les totaux de toutes les années.' },
{ a: [String(R(Yk(n + 1))), String(R(Yk(n - 1))), String((n + 1) * (2 * A + n * d) / 2), String((n - 1) * (2 * A + (n - 2) * d) / 2)], m: `Compte de nouveau les loyers : on en paie un par an pendant $${n}$ ans, et le premier compte.` }, { a: rep(n * (2 * A + n * d), 2), m: 'Vérifie le dernier loyer : la deuxième année, il n\'a augmenté qu\'une fois.' }, { a: String(n * A), m: 'C\'est le total sans aucune augmentation.' }, { a: String(R(A * (1 + t / 100) ** n)), m: 'Tu as calculé un seul loyer, pas une somme.' }]
});
},
() => {
const [a, n, bas] = cherche(() => [rnd(1, 6), rnd(8, 18), pick([0, 1])], ([a, n, b]) => (!b || a > 1) && n !== a), N = n * (2 * a + n - 1) / 2, fin = a + n - 1, w = 20, rg = 4, l = (a + rg - 1) * w;
let s = '';
for (let i = 0; i < rg; i++) for (let j = 0; j < a + i; j++) s += rect((l - (a + i) * w) / 2 + j * w, i * w, w, w, { fond: C.bleu, f: 0.25, w: 1.4 });
s += T(l / 2, rg * w + 20, 'et ainsi de suite', { t: 13 });
return exo({
title: 'Combien de rangées ?', skill: 'Retrouver le nombre de termes à partir de la somme',
statement: `Des boîtes sont empilées en rangées. La rangée tout en haut en compte $${a}$. Chaque rangée compte une boîte de plus que celle du dessus.${fig(`Haut de la pile : quatre rangées de ${a}, ${a + 1}, ${a + 2} et ${a + 3} boîtes, de haut en bas. La pile continue vers le bas.`, s)}La pile est faite avec $${N}$ boîtes. ${bas ? 'Combien de boîtes la rangée du bas compte-t-elle ?' : 'Combien de rangées compte-t-elle ?'}`, answer: String(bas ? fin : n),
hint1: 'On note $n$ le nombre de rangées. Exprime le nombre de boîtes de la dernière rangée, puis le total.', hint2: `La dernière rangée compte ${a === 1 ? '$n$ boîtes' : `$${a} + (n - 1)$ boîtes, soit $n ${plus(a - 1)}$`}. Écris l'équation donnée par le total $${N}$.`,
solution: `On note $n$ le nombre de rangées. La dernière compte ${a === 1 ? '$n$ boîtes' : `$${a} + (n - 1) = n + ${a - 1}$ boîtes`}. Le total est :\n$$n \\times \\frac{${a === 1 ? '1 + n' : `${a} + n + ${a - 1}`}}{2} = ${N}$$\n\nDonc $n(n + ${2 * a - 1}) = ${2 * N}$, c'est-à-dire $n^2 + ${a === 1 ? '' : 2 * a - 1}n - ${2 * N} = 0$.\n\n$\\Delta = ${(2 * a - 1) ** 2 + 8 * N} = ${2 * n + 2 * a - 1}^2$. La seule solution positive est $n = \\dfrac{-${2 * a - 1} + ${2 * n + 2 * a - 1}}{2} = ${n}$.\n\n${bas ? `Il y a $${n}$ rangées, donc celle du bas compte $${n} + ${a - 1} = ${fin}$ boîtes.` : `La pile compte $${n}$ rangées.`}`,
fautes: [...(a > 1 ? [bas ? { a: String(n), m: 'C\'est le nombre de rangées. On demande le nombre de boîtes de la dernière.' } : { a: String(fin), m: 'C\'est le nombre de boîtes de la rangée du bas. On demande le nombre de rangées.' }] : []), { a: [-1, 1].map((e) => (bas ? fin : n) + e).filter((x) => a === 1 || x !== (bas ? n : fin)).map(String), m: 'Calcule le nombre total de boîtes avec ta réponse. Trouves-tu celui de l\'énoncé ?' }, { a: String(N - a), m: 'Tu as retiré une seule rangée. Les rangées ne comptent pas toutes le même nombre de boîtes.' }, { a: String(2 * n + 2 * a - 1), m: 'C\'est la racine carrée du discriminant. Termine le calcul de la solution.' }]
});
},
() => {
const up = pick([1, 1, 0]), [t, A] = pick([[5, 400], [10, 100], [15, 400], [20, 100], [25, 80], [30, 100], [40, 100]]).map((x, i) => (i ? x * rnd(Math.ceil(600 / x), Math.floor(6000 / x)) : x)), q = 1 + (up ? t : -t) / 100, B = Math.round(A * q * q), tot = Math.round(Math.abs(q * q - 1) * 1e6) / 1e4;
const h = up ? pick(['Le nombre d\'adhérents d\'un club', 'Le nombre de vélos loués par an dans une ville', 'Le nombre de spectateurs d\'un festival']) : pick(['Le nombre de clients d\'un magasin', 'Le nombre de poissons d\'un lac', 'Le nombre de lecteurs d\'un journal']);
return exo({
title: 'Taux constant caché derrière deux ans', skill: 'Retrouver la raison d\'une suite géométrique, puis un taux',
statement: `En deux ans, ${h[0].toLowerCase()}${h.slice(1)} passe de $${nb(A)}$ à $${nb(B)}$. Il ${up ? 'augmente' : 'diminue'} du **même pourcentage** la première et la seconde année. Quel est ce pourcentage ?\n\n*Saisir un nombre positif, sans le signe %.*`, answer: rep(t),
hint1: 'Les trois valeurs successives forment une suite géométrique. Par quel nombre multiplie-t-on en deux ans ?', hint2: `En deux ans, on multiplie par $${nb(B)} \\div ${nb(A)} = ${nb(Math.round(q * q * 1e6) / 1e6)}$. C'est $q^2$.`,
solution: `On note $q$ la raison, positive. En deux ans, on multiplie par $q^2$ :\n$$q^2 = \\frac{${nb(B)}}{${nb(A)}} = ${nb(Math.round(q * q * 1e6) / 1e6)}$$\n\nDonc $q = \\sqrt{${nb(Math.round(q * q * 1e6) / 1e6)}} = ${nb(q)}$ : c'est une ${up ? 'hausse' : 'baisse'} de $${t}\\,\\%$ chaque année.\n\nOn vérifie : $${nb(A)} \\times ${nb(q)} \\times ${nb(q)} = ${nb(B)}$.`,
fautes: [{ a: rep(tot / 2), m: 'Tu as partagé en deux le pourcentage total. Or la seconde année, le pourcentage s\'applique à une valeur qui a déjà changé.' }, { a: rep(tot), m: 'C\'est l\'évolution totale en deux ans. On cherche celle d\'une seule année.' }, { a: [rep(q), rep(Math.round(q * 100))], m: 'C\'est le coefficient multiplicateur d\'une année. Traduis-le en pourcentage d\'évolution.' }, { a: rep(Math.round(q * q * 1e6) / 1e6), m: 'C\'est le coefficient pour deux années. Cherche celui d\'une seule.' }, { a: rep(t / 100), m: 'C\'est l\'écriture décimale du taux. La réponse est demandée en %.' }]
});
},
() => {
const k = rnd(2, 6), [i, j] = [rnd(1, 4), rnd(7, 9)], e = pick([1, 2]), m = rnd(3, 6), t = pick([5, 10, 20]), b = pick([5, 10]), x = rnd(2, 6), r = rnd(2, 4), V = (a, b) => pick([a, b]);
const tirage = () => [
V(['Une suite constante non nulle est à la fois arithmétique et géométrique.', true, 'Elle est arithmétique de raison $0$ et géométrique de raison $1$.'], ['Aucune suite n\'est à la fois arithmétique et géométrique.', false, 'Une suite constante non nulle l\'est : raison $0$ d\'un côté, raison $1$ de l\'autre.']),
V([`Une suite dont les trois premiers termes sont $${x}$, $${x * r}$ et $${x * r * r}$ est forcément géométrique.`, false, 'Trois termes ne disent rien des suivants : le quatrième peut être n\'importe quel nombre.'], [`Une suite dont les trois premiers termes sont $${x}$, $${x * r}$ et $${x * r * r}$ n'est pas arithmétique.`, true, `Les deux premières différences, $${x * r - x}$ et $${x * r * r - x * r}$, ne sont pas égales : cela suffit.`]),
V([`Une suite géométrique de raison $${r}$ est toujours croissante.`, false, 'Si le premier terme est négatif, elle est décroissante.'], [`Une suite géométrique de raison $${r}$ et de premier terme négatif est décroissante.`, true, `Un terme négatif multiplié par $${r}$ devient encore plus petit.`]),
V(V([`Si on multiplie par $${k}$ tous les termes d'une suite arithmétique, la raison ne change pas.`, false, `L'écart entre deux termes est lui aussi multiplié par $${k}$.`], [`Si on multiplie par $${k}$ tous les termes d'une suite arithmétique, la raison est multipliée par $${k}$.`, true, `$${k}u_{n+1} - ${k}u_n = ${k}(u_{n+1} - u_n) = ${k}r$.`]), V([`Si on multiplie par $${k}$ tous les termes d'une suite géométrique, la raison ne change pas.`, true, `$${k}u_{n+1} = ${k}q\\,u_n = q \\times ${k}u_n$ : on multiplie toujours par $q$.`], [`Si on multiplie par $${k}$ tous les termes d'une suite géométrique, la raison est multipliée par $${k}$.`, false, `Le quotient de deux termes consécutifs ne change pas : $${k}$ se simplifie.`])),
V(V([`Si on ajoute $${k}$ à tous les termes d'une suite arithmétique, la raison ne change pas.`, true, `L'écart entre deux termes reste le même : les deux ont augmenté de $${k}$.`], [`Si on ajoute $${k}$ à tous les termes d'une suite arithmétique, la raison augmente de $${k}$.`, false, 'L\'écart entre deux termes reste le même : la raison ne change pas.']), [`Si on ajoute $${k}$ à tous les termes d'une suite géométrique, on obtient toujours une suite géométrique.`, false, `Par exemple, $1$ ; $2$ ; $4$ devient $${1 + k}$ ; $${2 + k}$ ; $${4 + k}$. Les quotients ne sont plus égaux.`]),
V(V([`Dans toute suite arithmétique, $u_{${i}} + u_{${j}} = u_{${i + e}} + u_{${j - e}}$.`, true, `On ajoute $${e === 1 ? '' : e}r$ d'un côté et on l'enlève de l'autre : la somme ne change pas.`], [`Dans toute suite arithmétique, $u_{${i}} + u_{${j}} = u_{${i + j}}$.`, false, `Le membre de gauche vaut $2u_0 + ${i + j}r$, celui de droite $u_0 + ${i + j}r$.`]), V([`Dans toute suite géométrique, $u_{${i}} \\times u_{${j}} = u_{${i + e}} \\times u_{${j - e}}$.`, true, `Les deux produits valent $u_0^2 \\times q^{${i + j}}$.`], [`Dans toute suite géométrique, $u_{${i}} \\times u_{${j}} = u_{${i + j}}$.`, false, `Le produit vaut $u_0^2 \\times q^{${i + j}}$ : il y a un facteur $u_0$ de plus.`])),
V(V([`$${m}$ hausses successives de $${t}\\,\\%$ donnent une hausse totale de plus de $${m * t}\\,\\%$.`, true, 'Chaque hausse s\'applique aussi aux hausses précédentes.'], [`$${m}$ hausses successives de $${t}\\,\\%$ donnent une hausse totale ${V(`égale à $${m * t}\\,\\%$`, `de moins de $${m * t}\\,\\%$`)}.`, false, `On multiplie par $${nb(1 + t / 100)}^${m} \\approx ${nb(Math.round((1 + t / 100) ** m * 100) / 100)}$ : les pourcentages ne s'additionnent pas, la hausse est plus grande.`]), V([`$${m}$ baisses successives de $${b}\\,\\%$ donnent une baisse totale de moins de $${m * b}\\,\\%$.`, true, 'Chaque baisse s\'applique à une valeur déjà réduite.'], [`$${m}$ baisses successives de $${b}\\,\\%$ donnent une baisse totale ${V(`égale à $${m * b}\\,\\%$`, `de plus de $${m * b}\\,\\%$`)}.`, false, `On multiplie par $${nb(1 - b / 100)}^${m} \\approx ${nb(Math.round((1 - b / 100) ** m * 100) / 100)}$ : la baisse totale est plus petite, car chaque baisse s'applique à une valeur déjà réduite.`]))
];
const l = cherche(() => melange(tirage()).slice(0, 4), (y) => y.some((z) => z[1]) && y.some((z) => !z[1]));
return multi({ titre: 'Vrai ou faux sur les deux familles de suites', competence: 'Raisonner sur les suites arithmétiques et géométriques', sujet: 'Voici quatre affirmations sur les suites.', question: 'Quelles affirmations sont vraies ?', propositions: l.map(([y, v, p]) => ({ t: y, v, p })), indice: 'Essaie chaque affirmation sur une suite simple, puis sur une autre avec un premier terme négatif.', indice2: 'Un seul contre-exemple suffit pour dire qu\'une affirmation est fausse. Pour dire qu\'elle est vraie, écris les termes avec $u_0$ et la raison.' });
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["1A6"] = "816ee0";
