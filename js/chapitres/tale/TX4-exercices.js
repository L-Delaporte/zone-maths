// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFiguresTale.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementairesGenerators.js, js/complementsLycee.js, js/familles/TA1.js, js/familles/TA2.js, js/familles/TA3.js, js/familles/TA4.js, js/familles/TA5.js, js/familles/TA6.js, js/familles/TA7.js, js/familles/TA8.js, js/familles/TA9.js, js/familles/TG1.js, js/familles/TG2.js, js/familles/TS1.js, js/familles/TS2.js, js/familles/TS3.js, js/familles/TS4.js, js/familles/TX1.js, js/familles/TX2.js, js/familles/TX3.js, js/familles/TX4.js, js/familles/TX5.js, js/familles/TC1.js, js/familles/TC2.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_xTX4ppd(tier) {
const P = [7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];
const i = this.randInt(0, 4); const p = P[i]; const q = P[this.randInt(i + 1, P.length - 1)];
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
const g = this.randChoice([8, 10, 12, 16, 18, 24, 25, 30, 36, 40, 48]);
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
const g = this.randChoice([2, 3, 4, 5, 6].filter((x) => x !== a1)); const a = g * a1; const b = g * b1;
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
let a; let c; let D; do { a = this.randInt(2, 5); c = this.randInt(1, 6); D = this.randInt(2, 13); } while (c % D === 0 || c * (a - 1) === 2 * D);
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
} while (N > 30000 || N < 50 || k === 1 || ex.filter((e) => e > 0).length < 2 || !ex.some((e) => e > 0 && e % 2 === 0));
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
let a; do { a = this.randInt(3, n - 2); } while (this.gcd(a, n) !== 1 || (a * a) % n === 1);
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
do { x = this.randInt(2, 25); y = this.randInt(2, 25); } while (Math.abs(x - y) < 2 || this.gcd(x, y) !== 1);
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
} while (N < 30 || N > 5000 || e.filter((x) => x > 0).length < 2 || Math.max(...e) < 2);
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
let p; let q; do { [p, q] = this.pickDistinct(primes, 2); } while ([8, 12, 20, 24].includes((p - 1) * (q - 1)));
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
const pick = (list) => G.randChoice(list);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_TX4() {
const g = pick([1, 1, 2, 3, 4, 5, 6, 7]), e = pick([2, 3, 4, 5]), k = pick([7, 9, 11, 13, 14, 16, 17, 19].filter((x) => G.gcd(x, e) === 1)), a = g * k, h = g * e, b = a + h, rang = pick([1, 2, 3]), suite = pick([0, 1, 2]), debut = rang === 3;
return {
type: 'relations', sujet: 'théorème de Bézout', intro: `${nom()} cherche le PGCD de $${a}$ et de $${b}$.`, fausse: rang,
lignes: [...(debut ? [`$${b} - ${a} = ${h}$`] : []), ...(rang > 1 ? [`$${b} \\times 1 + ${a} \\times (-1) = ${h}$`] : []), { t: rang > 1 ? `D'après le théorème de Bézout, le PGCD est donc $${h}$.` : `On a $${b} - ${a} = ${h}$. D'après le théorème de Bézout, le PGCD est donc $${h}$.`, c: `pgcd(${a};${b}) = ${h}` }, ...[{ t: `On en déduit que $${h}$ divise $${a}$.`, c: `mod(${a};${h}) = 0` }, { t: `De même, $${h}$ divise $${b}$.`, c: `mod(${b};${h}) = 0` }].slice(0, rang === 1 ? Math.max(1, suite) : suite)],
pourquoi: `Si $au + bv = ${h}$, le PGCD **divise** $${h}$, mais il ne lui est pas forcément égal. On ne conclut directement que lorsque $au + bv = 1$.`,
correction: `Le PGCD divise $${b} - ${a} = ${h}$ et divise $${a}$ : c'est le plus grand diviseur commun à $${h}$ et à $${a}$, soit $${g}$.`,
demande: 'Quel est ce PGCD ?', reponse: g, cible: `pgcd(${a};${b})`,
indice: `$${h}$ divise-t-il $${a}$ ?`, indice2: 'Que dit exactement le théorème de Bézout, et dans quel sens ?'
};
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
const nb = G.atelier.nb;
const par = G.atelier.par;
const plus = G.atelier.plus;
const liste = G.atelier.liste;
const pl = G.atelier.pl;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const ordre = G.atelier.ordre;
const tableau = G.atelier.tableau;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const fleche = G.atelierFigures.fleche;
const T = G.atelierFigures.T;
const pgcd = (a, b) => G.gcd(a, b);
const PREMIERS = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];
const premier = (n) => n > 1 && PREMIERS.every((p) => p * p > n || n % p !== 0);
const mod = (a, n) => ((a % n) + n) % n;
const puis = (a, k, n) => { let r = 1; for (let i = 0; i < k; i++) r = (r * a) % n; return r; };
const inverse = (a, n) => { let u = 1; while ((a * u) % n !== 1 && u < n) u++; return u; };
const nbDiv = (n) => { let c = 0; for (let d = 1; d <= n; d++) if (n % d === 0) c++; return c; };
const dec = (f) => f.filter(([, k]) => k > 0).map(([p, k]) => (k > 1 ? `${p}^{${k}}` : `${p}`)).join(' \\times ');
const val = (f) => f.reduce((s, [p, k]) => s * p ** k, 1);
const etendu = (a, b) => {
const l = [[a, null, 1, 0], [b, null, 0, 1]];
for (;;) {
const [R, , U, V] = l[l.length - 2], m = l[l.length - 1], q = Math.floor(R / m[0]), r = R - q * m[0];
if (!r) return l;
m[1] = q; l.push([r, null, U - q * m[2], V - q * m[3]]);
}
};
const couple = (x, y) => `(${x};${y})`;
const relation = (a, x, b, y) => `${a} \\times ${par(x)} + ${b} \\times ${par(y)}`;
const co = (t) => `\`${t}\``;
const schema = (n, e, gauche, envoi, droite, dit) => {
const bloc = (x, t, l, c) => rect(x, 0, 108, 106, { fond: c, f: 0.1, c, w: 1.6 }) + T(x + 54, 22, t, { t: 15, g: 700, c }) + T(x + 54, 64, l, { t: 15 });
return fig(`Schéma d'un envoi. L'émetteur, à gauche, a ${gauche[1]}. Le destinataire, à droite, a ${droite[1]}. Une flèche va du destinataire à l'émetteur : la clé publique, le couple (${n} ; ${e}). Une flèche va de l'émetteur au destinataire : le message chiffré, ${dit}.`,
bloc(0, 'Émetteur', gauche[0], C.bleu) + bloc(222, 'Destinataire', droite[0], C.vert) + fleche([216, 30], [114, 30], { c: C.vert, w: 2 }) + T(165, 20, `(${n} ; ${e})`, { t: 14, c: C.vert }) + T(165, 46, 'clé publique', { t: 13 })
+ fleche([114, 84], [216, 84], { c: C.rouge, w: 2 }) + T(165, 75, envoi, { t: 14, g: 700, c: C.rouge }) + T(165, 101, 'chiffré', { t: 13 }));
};
const puissances = (c, d, n) => {
const l = { 3: [2, 3], 5: [2, 4, 5], 7: [2, 4, 6, 7] }[d], v = (k) => puis(c, k, n);
return l.map((k, i) => { const [x, y] = k === 2 ? [c, c] : k === d ? [v(k - 1), c] : [v(l[i - 1]), v(2)], z = x * y; return `• $${c}^${k} ${k === 2 ? '=' : `\\equiv ${x} \\times ${y} =`} ${z}${z < n ? (k === 2 ? '' : ` \\pmod{${n}}`) : ` \\equiv ${v(k)} \\pmod{${n}}`}$`; }).join('\n');
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_TX4(q, o) {
const N = o.nombres(q.statement), [a, b] = N, Q = q.options || null;
const choix = (f) => Q.map((t, i) => { const m = i === q.correctIndex ? null : f(t, o.nombres(t)); return m && { a: t, m }; }).filter(Boolean);
switch (q.title) {
case 'Diviseurs communs de deux entiers':
return [{ a: String(pgcd(a, b)), m: 'C\'est le PGCD des deux nombres. La question demande combien il a de diviseurs positifs.' },
{ a: [2 * nbDiv(pgcd(a, b)), nbDiv(a), nbDiv(b)].map(String), m: 'Fais la liste des diviseurs positifs du PGCD, sans les négatifs, ni ceux qui ne divisent qu\'un seul des deux entiers.' }];
case 'PGCD par l\'algorithme d\'Euclide': {
const g = pgcd(a, b), petits = [...Array(g).keys()].filter((d) => d > 0 && d < g && g % d === 0);
const M = (x) => (g % x === 0 ? 'Ce nombre divise bien les deux entiers, mais il existe un diviseur commun plus grand.' : 'Divise les deux entiers par ce nombre : les deux divisions tombent-elles juste ? Un PGCD divise les deux nombres.');
if (Q) return choix((t, [x]) => M(x));
return [{ a: petits.map(String), m: M(1) }, { a: String(a * b / g), m: 'C\'est un multiple commun aux deux nombres. On cherche un diviseur commun, donc un nombre plus petit que chacun d\'eux, ou égal.' },
{ a: [a / g, b / g, a, b].filter((x) => g % x).map(String), m: M(g + 1) }, { a: String(Math.abs(a - b)), m: 'C\'est la différence des deux nombres. Le PGCD la divise, mais il faut poursuivre les divisions jusqu\'au reste nul.' }];
}
case 'Plus petit diviseur premier': {
const p = Number(q.answer);
return [{ a: String(a / p), m: 'Ce nombre est bien un diviseur premier, mais il existe un diviseur premier plus petit.' }, { a: '1', m: 'Le nombre $1$ n\'est pas premier : il n\'a qu\'un seul diviseur positif.' },
{ a: String(a), m: 'Ce nombre a d\'autres diviseurs que $1$ et lui-même : continue les essais, dans l\'ordre des nombres premiers.' }];
}
case 'PGCD de deux expressions en $n$': {
const m = q.statement.match(/PGCD\}\((\d+)n(?: ([+-]) (\d+))? ; n \+ (\d+)\)/); if (!m) return [];
const B = m[2] ? Number(m[2] + m[3]) : 0, c = Number(m[4]);
return [{ a: '1', m: 'Ce PGCD vaut $1$ pour certaines valeurs de $n$, mais pas pour toutes. On demande sa plus grande valeur.' },
pgcd(B, c) > 1 && { a: String(pgcd(B, c)), m: 'C\'est la valeur de $d_n$ pour $n = 0$ seulement. Cherche une combinaison des deux expressions où $n$ disparaît.' },
{ a: String(Math.abs(B - c)), m: `Tu as soustrait les deux expressions telles quelles : il reste des $n$. Multiplie d'abord $n + ${c}$ par $${m[1]}$.` }].filter(Boolean);
}
case 'Théorème de Gauss': {
const m = q.statement.match(/tel que \$(\d+)\$ divise \$(\d+)n/); if (!m) return [];
const [A, B] = [Number(m[1]), Number(m[2])], g = pgcd(A, B);
return [{ a: String(A), m: 'Cette valeur convient, mais existe-t-il un entier plus petit ? Simplifie d\'abord par le PGCD des deux nombres.' },
{ a: String(g), m: `C'est le PGCD de $${A}$ et de $${B}$. ` + ((B * g) % A ? `Avec cette valeur de $n$, $${A}$ ne divise pas $${B}n$ : simplifie d'abord par ce PGCD.` : 'Cette valeur de $n$ convient, mais existe-t-il un entier plus petit ?') },
{ a: String(B / g), m: `Essaie cette valeur de $n$ : $${A}$ divise-t-il $${B}n$ ? Le facteur qui manque vient de $${A}$, pas de $${B}$.` },
{ a: String(A * B / g), m: `C'est la valeur du produit $${B}n$. On demande $n$.` }];
}
case 'Identité de Bézout': {
const m = q.statement.match(/que \$(\d+)u \+ (\d+)v = 1/); if (!m) return [];
const [A, B] = [Number(m[1]), Number(m[2])];
const M = (x, y) => (A * x + B * y === 1 ? `L'égalité est vraie, mais $u$ doit être compris entre $0$ et $${B - 1}$ : ajoute ou retranche $${B}$ à $u$, et compense avec $v$.` : `Remplace $u$ et $v$ : on obtient $${relation(A, x, B, y)} = ${A * x + B * y}$, et non $1$.`);
if (Q) return choix((t, [x, y]) => M(x, y));
const [u, v] = o.nombres(q.answer);
return [1, -1, 2].map((k) => ({ a: couple(u - k * B, v + k * A), m: M(u - k * B, v + k * A) })).concat([{ a: couple(-u, -v), m: 'Remplace $u$ et $v$ dans l\'égalité : on obtient $-1$. Vérifie les signes de la dernière étape.' }]);
}
case 'Décomposition en facteurs premiers':
return choix((t) => {
const f = t.split('=')[1].replace(/[${}\s]/g, '').split('\\times').map((s) => s.split('^').map(Number)).map(([p, k]) => [p, k || 1]), P = val(f), c = f.find(([p]) => !premier(p));
return P !== a ? `Effectue ce produit : il vaut $${nb(P)}$, et non $${a}$. Compte combien de fois chaque facteur premier apparaît.` : c ? `Le produit est bon, mais $${c[0]}$ n'est pas un nombre premier : on peut encore le décomposer.` : null;
});
case 'Rendre un entier carré parfait': {
const n = Number((q.statement.match(/que \$(\d+)k/) || [])[1]); if (!n) return [];
const k = Number(q.answer), P = PREMIERS.filter((p) => n % p === 0), rad = P.reduce((s, p) => s * p, 1), rac = Math.round(Math.sqrt(n * k));
return [{ a: P.filter((p) => k % p === 0 && p !== k).map(String).concat('1'), m: 'Multiplie le nombre de l\'énoncé par celui-ci, puis décompose : tous les exposants sont-ils pairs ?' },
{ a: String(rad), m: 'Tu as pris tous les facteurs premiers. Un facteur dont l\'exposant est déjà pair n\'a pas besoin d\'être ajouté.' },
{ a: String(n), m: 'Le carré du nombre convient, mais ce n\'est pas le plus petit multiple qui soit un carré. Regarde les exposants.' },
{ a: rac === rad || rac === n ? null : String(rac), m: 'C\'est le nombre dont on obtient le carré. On demande le facteur $k$.' }].filter((x) => x.a && x.a.length);
}
case 'Nombre de diviseurs positifs': {
const e = q.statement.split('=')[1].split('$')[0].split('\\times').map((s) => Number((s.match(/\^\{?(\d+)/) || [0, 1])[1])), pr = e.reduce((s, x) => s * x, 1), so = e.reduce((s, x) => s + x, 0);
const M = (x) => (x === pr ? 'Tu as multiplié les exposants. L\'exposant $0$ est aussi possible : pour $p^k$, il y a $k + 1$ choix.' : x === so || x === so + 1 ? 'Tu as additionné les exposants. Les choix d\'exposants sont indépendants : on multiplie les nombres de choix.' : 'Pour $p^k$, l\'exposant d\'un diviseur va de $0$ à $k$. Compte ces choix pour chaque facteur, puis multiplie-les.');
if (Q) return choix((t, [x]) => M(x));
return [pr, so, so + 1, 2 ** e.length].map((x) => ({ a: String(x), m: x === 2 ** e.length && x !== pr && x !== so && x !== so + 1 ? 'Tu as compté deux choix par facteur premier. Un exposant supérieur à $1$ donne davantage de choix.' : M(x) }));
}
case 'Chiffrement RSA : clé privée': {
const m = q.statement.match(/p = (\d+)\$, \$q = (\d+)\$.*?e = (\d+)/); if (!m) return [];
const [p, r, e] = m.slice(1).map(Number), f = (p - 1) * (r - 1);
const M = (d) => (d === f ? `C'est $(p - 1)(q - 1)$, le modulo. Il faut maintenant l'inverse de $${e}$ modulo ce nombre.` : `Contrôle : $${e} \\times ${d} = ${e * d}$, et son reste dans la division par $(p - 1)(q - 1) = ${f}$ est $${(e * d) % f}$. Il devrait valoir $1$.`);
if (Q) return choix((t, [d]) => M(d));
return [{ a: String(e), m: 'C\'est la clé publique $e$, connue de tous. La clé privée $d$ est son inverse modulo $(p - 1)(q - 1)$.' }, { a: String(f), m: M(f) },
...(pgcd(e, p * r) === 1 ? [{ a: String(inverse(e, p * r)), m: 'Tu as cherché l\'inverse modulo $n = pq$. Pour la clé, on travaille modulo $(p - 1)(q - 1)$.' }] : []), { a: String(f - Number(q.answer)), m: M(f - Number(q.answer)) }];
}
case 'Inverse modulo $n$': {
const m = q.statement.match(/que \$(\d+)u.*?pmod\{(\d+)\}/); if (!m) return [];
const [A, n] = m.slice(1).map(Number), u = Number(q.answer);
return [{ a: String(u - n), m: `La relation est juste, mais on demande un entier compris entre $0$ et $${n - 1}$ : ajoute $${n}$.` },
{ a: String(n - u), m: `Calcule $${A} \\times ${n - u}$ : son reste dans la division par $${n}$ est $${n - 1}$, et non $1$. Vérifie le signe du coefficient trouvé.` },
{ a: String(mod(-(A * u - 1) / n, n)), m: `Est-ce le coefficient de $${n}$ dans la relation de Bézout ? C'est celui de $${A}$ qui donne l'inverse.` }];
}
case 'Équation diophantienne $ax + by = c$': {
const m = q.statement.match(/: (\d+)x \+ (\d+)y = /); if (!m) return [];
const [A, B] = m.slice(1).map(Number);
const M = (p, r) => (A * p + B * r !== 0 ? `Quand $k$ augmente de $1$, $${A}x + ${B}y$ varie de $${relation(A, p, B, r)} = ${A * p + B * r}$. Il devrait rester constant.` : 'Ces couples sont bien des solutions, mais il en existe d\'autres : le pas est trop grand.');
if (Q) return choix((t) => { const [p, r] = ['x', 'y'].map((l) => { const z = t.replace(/[\s$]/g, '').match(new RegExp(`${l}=[^k]*?([+-]?\\d*)k`)); return z ? (/^[+-]?$/.test(z[1]) ? Number(`${z[1]}1`) : Number(z[1])) : 0; }); return M(p, r); });
return [{ a: couple(A, -B), m: M(A, -B) }, { a: couple(B, A), m: M(B, A) }, { a: couple(-B, A), m: 'Ce sont les bons couples, parcourus dans l\'autre sens. La consigne impose $p > 0$.' }, { a: couple(A, B), m: M(A, B) }];
}
case 'Corriger l\'erreur : théorème de Bézout': {
const h = Number((q.statement.match(/le PGCD est donc \$(\d+)\$/) || q.statement.match(/le PGCD vaut \$(\d+)\$/) || [])[1]), g = Number(q.answer);
return [{ a: String(h), m: 'C\'est la conclusion fausse de ce travail. Ce nombre divise-t-il vraiment les deux entiers ?' }, ...(g > 1 ? [{ a: '1', m: 'Les deux nombres ont un diviseur commun plus grand que $1$. Applique l\'algorithme d\'Euclide.' }] : [])];
}
case 'Trouver l\'erreur : théorème de Bézout':
return [{ a: ['1', '2', '3', '4'].filter((x) => x !== q.answer), m: 'Relis chaque ligne : un calcul se refait, une conclusion se justifie par un théorème. Que dit exactement le théorème de Bézout ?' }];
case 'Théorème de Bézout':
return [{ a: /= 0/, m: 'Le couple $(b ; -a)$ vérifie toujours cette égalité, même quand $a$ et $b$ ont un diviseur commun.' }, { a: /tous les deux/, m: '$8$ et $15$ sont premiers entre eux, et pourtant aucun des deux n\'est un nombre premier.' }, { a: /ne divise pas/, m: '$4$ ne divise pas $6$, et pourtant $4$ et $6$ ont $2$ pour diviseur commun.' }];
case 'Algorithme d\'Euclide et coefficients de Bézout':
return choix((t, [u, v]) => `Remplace $u$ et $v$ : on obtient $${relation(31, u, 13, v)} = ${31 * u + 13 * v}$, et non $1$.`);
case 'Lemme de Gauss':
return choix((t) => (/28/.test(t) ? 'Ces couples sont des solutions, mais il en manque : $x - 3$ n\'est pas toujours un multiple de $28$.' : /3 \+/.test(t) ? 'Avec $k = 1$, le membre de gauche vaut $49$ et celui de droite $16$. Applique le théorème de Gauss : quel facteur de $4(y - 2)$ le nombre $7$ divise-t-il ?' : 'Avec $k = 0$, on obtient $(0 ; 0)$ : le membre de gauche vaut $-21$ et celui de droite $-8$.'));
case 'Résolution d\'équation diophantienne':
return choix((t) => (/x = 1/.test(t) ? 'Avec $k = 0$, on obtient $5 \\times 1 - 3 \\times 1 = 2$, et non $1$.' : /x = 3/.test(t) ? 'Avec $k = 0$, on obtient $5 \\times 3 - 3 \\times 2 = 9$, et non $1$.' : 'Avec $k = 1$, on obtient $5 \\times 7 - 3 \\times 6 = 17$, et non $1$ : regarde de combien $x$ et $y$ doivent varier.'));
default: return [];
}
},
familles_TX4() {
return {
1: [
() => {
const [L, i, j, r] = cherche(() => {
const b = rnd(12, 90), a = b * rnd(1, 4) + rnd(5, b - 1), l = []; let [x, y] = [a, b];
while (y) { l.push([x, y, Math.floor(x / y), x % y]); [x, y] = [y, x % y]; }
const k = rnd(0, Math.max(0, l.length - 2)), c = pick([2, 3, 3]);
return [l, k, c, l[k][c]];
}, ([l, k, c, v]) => l.length >= 3 && l.length <= 5 && v > (c === 2 ? 1 : 2) && l.flat().filter((z) => z === v).length === (c === 2 ? 1 : k + 2 < l.length ? 3 : 2));
const [A, B, q, s] = L[i], X = (v) => (v === r ? '$?$' : `$${v}$`);
return exo({
title: 'Tableau d\'Euclide à compléter', skill: 'Relier dividende, diviseur, quotient et reste',
statement: `Voici les divisions de l'algorithme d'Euclide pour $${L[0][0]}$ et $${L[0][1]}$, une par ligne.${j === 3 ? ' Les cases « ? » contiennent toutes le même nombre.' : ''}\n\n${tableau([['dividende', 'diviseur', 'quotient', 'reste'], ...L.map((l) => l.map(X))])}\n\nQuel nombre se cache derrière « ? » ?`,
answer: String(r), hint1: 'Sur chaque ligne : dividende = diviseur × quotient + reste.', hint2: j === 3 ? `Ligne $${i + 1}$ : $${A} = ${B} \\times ${q} + ?$` : `Ligne $${i + 1}$ : $${A} = ${B} \\times ? + ${s}$`,
solution: j === 3 ? `À la ligne $${i + 1}$ : $${A} - ${B} \\times ${q} = ${A} - ${B * q} = ${s}$.\n\nLe reste d'une ligne devient le diviseur de la ligne suivante : c'est pourquoi le même nombre revient. Il vaut $${s}$.` : `À la ligne $${i + 1}$ : $${A} - ${s} = ${A - s}$ et $${A - s} \\div ${B} = ${q}$.\n\nLe quotient caché est $${q}$.`,
fautes: j === 3 ? [{ a: String(B * q), m: 'C\'est le produit du diviseur par le quotient. Le reste est ce qui manque pour atteindre le dividende.' }, { a: q > 1 ? String(A - B) : '0', m: q > 1 ? 'Tu as retiré le diviseur une seule fois. Regarde le quotient de cette ligne.' : 'Un reste nul arrêterait l\'algorithme à cette ligne, or il continue.' }, ...(r === L[L.length - 2][3] ? [] : [{ a: String(L[L.length - 2][3]), m: 'C\'est le PGCD, le dernier reste non nul. On demande le nombre caché.' }])]
: [{ a: String(A - s), m: 'C\'est le produit du diviseur par le quotient. Il reste une division à faire.' }, { a: String(q + 1), m: 'Avec ce quotient, le produit dépasse le dividende.' }, { a: String(q - 1), m: 'Avec ce quotient, le reste serait plus grand que le diviseur.' }]
});
},
() => {
const [n, P] = cherche(() => { const x = rnd(15, 99); return [x, PREMIERS.filter((p) => x % p === 0)]; }, ([, l]) => l.length > 1), comp = melange([...Array(72).keys()].map((x) => x + 8).filter((x) => !premier(x) && x !== n && x % n));
const bon = comp.find((x) => pgcd(x, n) === 1 && Math.abs(x - n) > 1), grand = P[P.length - 1];
const F = melange([grand, ...comp.filter((x) => pgcd(x, n) > 1 && n % x).slice(0, 2)]);
return qcm({
title: 'Entier premier avec un nombre donné', skill: 'Reconnaître deux entiers premiers entre eux', statement: `Lequel de ces entiers est **premier avec $${n}$** ?`,
bon: `$${bon}$`, faux: F.map((x) => [`$${x}$`, x === grand ? `$${x}$ est un nombre premier, mais il divise $${n}$ : c'est un diviseur commun aux deux nombres.` : `$${P.find((p) => x % p === 0)}$ divise à la fois $${x}$ et $${n}$ : ils ont un diviseur commun autre que $1$.`]),
hint1: 'On ne demande pas un nombre premier. Deux entiers sont premiers entre eux quand leur seul diviseur commun positif est $1$.', hint2: `Les nombres premiers qui divisent $${n}$ sont ${liste(P.map((p) => `$${p}$`))}.`,
solution: `$${n}$ a pour diviseurs premiers ${liste(P.map((p) => `$${p}$`))}. Aucun ne divise $${bon}$ : $\\text{PGCD}(${bon} ; ${n}) = 1$.\n\n$${bon}$ n'est pas un nombre premier, mais il est premier **avec** $${n}$.`
});
},
() => {
const k = rnd(4, 11), p = PREMIERS[k - 1], s = PREMIERS[k], n = cherche(() => rnd(p * p, s * s), (x) => premier(x) && ![113, 373, 97, 127].includes(x)), e = Math.floor(Math.sqrt(n));
return exo({
title: 'Dernier nombre premier à tester', skill: 'Tester si un entier est premier sans essai inutile',
statement: `Pour savoir si $${n}$ est premier, on le divise par $2$, par $3$, par $5$… : on suit l'ordre des nombres premiers. Aucune division ne tombe juste.\n\nAprès quel nombre premier peut-on s'arrêter et affirmer que $${n}$ est premier ?`, answer: String(p),
hint1: 'Si un nombre a un diviseur autre que $1$ et lui-même, il en a un dont le carré ne dépasse pas ce nombre.', hint2: `Compare à $${n}$ les carrés des nombres premiers.`,
solution: `$${p}^2 = ${p * p}$ ne dépasse pas $${n}$, mais $${s}^2 = ${s * s}$ le dépasse. On teste les nombres premiers jusqu'à $${p}$.\n\nAucun ne divise $${n}$ : ce nombre est premier.`,
fautes: [{ a: String(s), m: `Le carré de ce nombre dépasse $${n}$ : cet essai est inutile.` }, ...(premier(e) ? [] : [{ a: String(e), m: `C'est la partie entière de $\\sqrt{${n}}$, mais ce nombre n'est pas premier.` }]),
{ a: String(PREMIERS[k - 2]), m: 'Le carré du nombre premier suivant ne dépasse pas encore le nombre étudié : on ne peut pas conclure.' }, { a: String(n), m: 'Il est inutile d\'aller aussi loin : regarde les carrés des nombres premiers.' }]
});
},
() => {
const k = pick([1, 2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 16, 18, 20]), [u, v] = cherche(() => [rnd(2, 11), rnd(2, 11)], ([x, y]) => x !== y && pgcd(x, y) === 1 && x !== k && y !== k);
const D = [...Array(k).keys()].map((x) => x + 1).filter((d) => k % d === 0), r = pick([`${u}a - ${v}b = ${k}`, `${u}a = ${v}b + ${k}`, `${v}b - ${u}a = -${k}`]);
return exo({
title: 'Valeurs possibles d\'un PGCD d\'après une relation', skill: 'Exploiter une relation de Bézout',
statement: `Deux entiers naturels non nuls $a$ et $b$ vérifient $${r}$. On ne connaît rien d'autre sur eux.\n\nCombien de valeurs différentes leur PGCD peut-il prendre ?`, answer: String(D.length),
hint1: 'Un diviseur commun à $a$ et à $b$ divise aussi toute combinaison de $a$ et de $b$.', hint2: `Le PGCD divise $${u}a - ${v}b$. Que vaut cette combinaison ?`,
solution: `Le PGCD de $a$ et $b$ divise $${u}a - ${v}b = ${k}$. ` + (k === 1 ? 'Il vaut donc $1$ : c\'est le théorème de Bézout. Il n\'y a qu\'une valeur possible.' : `Il fait donc partie des diviseurs positifs de $${k}$ : ${liste(D.map((d) => `$${d}$`))}.\n\nChacune de ces valeurs est atteinte par certains couples $(a ; b)$. Il y a $${D.length}$ valeurs possibles.`),
fautes: [...(k === 1 ? [] : [{ a: '1', m: `As-tu conclu que le PGCD vaut $${k}$ ? On sait seulement qu'il divise $${k}$.` }]), ...(k < 3 ? [] : [{ a: String(k), m: 'C\'est la valeur de la combinaison. Le PGCD la divise : combien de nombres cela laisse-t-il ?' }]), ...(k === 2 * D.length ? [] : [{ a: String(2 * D.length), m: 'Un PGCD est toujours positif : ne compte pas les diviseurs négatifs.' }]), { a: '0', m: 'Deux entiers non nuls ont toujours un PGCD : il a au moins une valeur possible.' }]
});
},
() => {
const a = pick([6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 25, 26, 27, 28, 32, 33, 34, 35, 36, 38, 39, 40, 44, 45, 50]), M = melange([...Array(38).keys()].map((x) => x + 3).filter((m) => m % a && a % m));
const bon = M.find((m) => pgcd(a, m) === 1 && !premier(m)), F = M.filter((m) => pgcd(a, m) > 1).slice(0, 3);
return qcm({
title: 'Quand le théorème de Gauss s\'applique', skill: 'Vérifier la condition du théorème de Gauss', statement: `Soit $n$ un entier naturel non nul. Quelle information permet d'affirmer que $${a}$ divise $n$ ?`,
bon: `$${a}$ divise $${bon}n$`, faux: F.map((m) => { const k = a / pgcd(a, m); return [`$${a}$ divise $${m}n$`, `Essaie $n = ${k}$ : $${m} \\times ${k} = ${m * k}$ est divisible par $${a}$, mais $${k}$ ne l'est pas.`]; }),
hint1: 'Quelle condition le théorème de Gauss demande-t-il sur les deux nombres connus ?', hint2: `Cherche les diviseurs communs de $${a}$ et de chaque coefficient de $n$.`,
solution: `$${a}$ et $${bon}$ sont premiers entre eux. Si $${a}$ divise $${bon}n$, alors $${a}$ divise $n$ d'après le théorème de Gauss.\n\nLes autres coefficients ont un diviseur commun avec $${a}$ : ${F.map((m) => `$\\text{PGCD}(${a} ; ${m}) = ${pgcd(a, m)}$`).join(', ')}. Le théorème ne s'applique pas.`
});
}
],
2: [
() => {
const [a, b, L] = cherche(() => { const y = rnd(7, 40), x = y * rnd(1, 3) + rnd(2, y - 1); return [x, y, etendu(x, y)]; }, ([x, , l]) => {
if (l.length < 5 || l.length > 6 || x === 43) return false;
const [p, c, f] = l.slice(-3); return c[1] > 1 || Math.abs(f[2]) > 3 ? new Set([couple(f[2], f[3]), couple(p[2] + c[1] * c[2], p[3] + c[1] * c[3]), couple(p[2] - c[2], p[3] - c[3]), couple(f[3], f[2])]).size === (c[1] > 1 ? 4 : 3) : false;
});
const [P, K, F] = L.slice(-3), q = K[1], n = (x) => (x === null ? '' : `$${x}$`);
return exo({
title: 'Couple de Bézout dans un tableau', skill: 'Utiliser l\'algorithme d\'Euclide étendu',
statement: `On applique l'algorithme d'Euclide étendu à $a = ${a}$ et $b = ${b}$. Chaque ligne vérifie $r = au + bv$.\n\n${tableau([['reste $r$', 'quotient $q$', '$u$', '$v$'], ...L.slice(0, -1).map((l) => l.map(n)), [n(F[0]), '', '$?$', '$?$']])}\n\nQuel couple $(u ; v)$ faut-il écrire sur la dernière ligne ?`, answer: couple(F[2], F[3]),
hint1: 'Dans chaque colonne : nouvelle ligne = ligne du dessus − $q$ × ligne actuelle.', hint2: `Pour les restes : $${F[0]} = ${P[0]} - ${q} \\times ${K[0]}$. Fais le même calcul avec les colonnes $u$ et $v$.`,
solution: `On part des deux lignes précédentes, avec $q = ${q}$ :\n\n• $u = ${P[2]} - ${q} \\times ${par(K[2])} = ${F[2]}$ ;\n• $v = ${P[3]} - ${q} \\times ${par(K[3])} = ${F[3]}$.\n\nContrôle : $${relation(a, F[2], b, F[3])} = ${a * F[2]} ${plus(b * F[3])} = ${F[0]}$.`,
fautes: [{ a: couple(P[2] + q * K[2], P[3] + q * K[3]), m: 'Tu as ajouté au lieu de soustraire. C\'est le même calcul que pour les restes : ligne du dessus moins $q$ fois la ligne actuelle.' }, ...(q > 1 ? [{ a: couple(P[2] - K[2], P[3] - K[3]), m: 'Tu as soustrait la ligne une seule fois. Il faut d\'abord la multiplier par le quotient $q$.' }] : []),
{ a: couple(K[2] - q * P[2], K[3] - q * P[3]), m: 'Tu as échangé les deux lignes : c\'est la ligne qui porte le quotient que l\'on multiplie.' }]
});
},
() => {
const [P, x, y] = cherche(() => { const p = [2, 3, 5, 7]; return [p, p.map((z) => rnd(0, z < 4 ? 4 : 2)), p.map((z) => rnd(0, z < 4 ? 4 : 2))]; }, ([p, e, f]) => {
const m = e.map((z, i) => Math.min(z, f[i])), g = val(p.map((z, i) => [z, m[i]])); if (g < 6 || g > 400) return false;
const c = p.filter((z, i) => m[i] > 0); return c.length > 1 && m.some((z) => z > 1) && e.some((z, i) => z > f[i] && f[i] > 0) && e.some((z, i) => z < f[i] && z > 0) && [e, f].every((l) => val(p.map((z, i) => [z, l[i]])) !== g && l.filter((z) => z).length > 1);
});
const D = (e) => P.map((p, i) => [p, e[i]]), mi = x.map((z, i) => Math.min(z, y[i])), g = val(D(mi)), com = P.filter((p, i) => mi[i] > 0);
const ppcm = val(D(x.map((z, i) => Math.max(z, y[i])))), gros = val(D(x.map((z, i) => (mi[i] ? Math.max(z, y[i]) : 0))));
return exo({
title: 'PGCD de deux nombres décomposés', skill: 'Lire un PGCD sur deux décompositions en facteurs premiers',
statement: `On donne $a = ${dec(D(x))}$ et $b = ${dec(D(y))}$.\n\nCalculer $\\text{PGCD}(a ; b)$.`, answer: String(g),
hint1: 'Un diviseur commun ne contient que des facteurs premiers présents dans les deux décompositions.', hint2: `Les facteurs premiers communs sont ${liste(com.map((p) => `$${p}$`))}. Pour chacun, quel exposant convient aux deux nombres ?`,
solution: `On garde les facteurs premiers communs, ${liste(com.map((p) => `$${p}$`))}, avec le plus petit des deux exposants :\n\n$$\\text{PGCD}(a ; b) = ${dec(D(mi))} = ${g}$$`,
fautes: [{ a: String(gros), m: 'Tu as pris les plus grands exposants des facteurs communs. Ce nombre divise-t-il vraiment $a$ et $b$ ?' }, ...(ppcm === gros ? [] : [{ a: String(ppcm), m: 'Tu as pris tous les facteurs avec le plus grand exposant : c\'est un multiple commun, pas un diviseur commun.' }]), { a: String(com.reduce((t, p) => t * p, 1)), m: 'Tu as pris chaque facteur commun une seule fois. Regarde les exposants : peut-on en prendre davantage ?' }]
});
},
() => {
const [p, a, k, r] = cherche(() => [pick([7, 11, 13, 17, 19, 23]), rnd(2, 9), rnd(3, 60), rnd(2, 4)], ([P, A, K, e]) => {
const N = (P - 1) * K + e, v = puis(A, e, P), w = puis(A, N % P, P); return A % P && ![1, A, e, P - 1, w].includes(v) && A ** e > P && w !== 1 && w !== e && !(P === 13 && A === 2) && !(P === 17 && A === 3);
});
const N = (p - 1) * k + r, v = puis(a, r, p);
return exo({
title: 'Grande puissance et petit théorème de Fermat', skill: 'Utiliser le petit théorème de Fermat',
statement: `Le nombre $${p}$ est premier. Quel est le reste de la division euclidienne de $${a}^{${N}}$ par $${p}$ ?`, answer: String(v),
hint1: `$${p}$ est premier et ne divise pas $${a}$. Quelle puissance de $${a}$ est congrue à $1$ modulo $${p}$ ?`, hint2: `$${a}^{${p - 1}} \\equiv 1 \\pmod{${p}}$. Divise $${N}$ par $${p - 1}$.`,
solution: `$${p}$ est premier et ne divise pas $${a}$ : $${a}^{${p - 1}} \\equiv 1 \\pmod{${p}}$ d'après le petit théorème de Fermat.\n\nOr $${N} = ${p - 1} \\times ${k} + ${r}$, donc $${a}^{${N}} \\equiv ${a}^{${r}} \\pmod{${p}}$.\n\nEnfin $${a}^{${r}} = ${a ** r} = ${p} \\times ${Math.floor(a ** r / p)} + ${v}$ : le reste est $${v}$.`,
fautes: [{ a: String(puis(a, N % p, p)), m: `As-tu divisé l'exposant par $${p}$ ? Le théorème de Fermat parle de l'exposant $p - 1$.` }, { a: '1', m: `Le reste $1$ s'obtient quand l'exposant est un multiple de $${p - 1}$. Est-ce le cas ici ?` }, { a: String(a ** r), m: 'Cette puissance est congrue au nombre étudié, mais un reste est plus petit que le diviseur : il manque une division.' }, { a: String(r), m: 'C\'est le reste de la division de l\'exposant. Il reste à calculer la puissance correspondante.' }]
});
},
() => {
const oui = tire([[4, 9], [8, 9], [5, 12], [7, 9], [4, 25], [9, 14], [8, 21], [10, 21], [9, 20], [5, 18], [7, 15], [11, 12]], 3), non = tire([[4, 6], [6, 10], [6, 9], [10, 15], [8, 12], [9, 15], [4, 14], [12, 15], [10, 14], [6, 21], [4, 10], [9, 12]], 3), t = rnd(1, 3);
const P = [...oui.slice(0, t).map(([a, b]) => ({ t: `Si $n$ est divisible par $${a}$ et par $${b}$, alors $n$ est divisible par $${a * b}$.`, v: true, p: `$${a}$ et $${b}$ sont premiers entre eux : on peut multiplier.` })),
...non.slice(0, 4 - t).map(([a, b], i) => { const g = pgcd(a, b), m = a * b / g; return i === 1 ? { t: `Si $n$ est divisible par $${a}$ et par $${b}$, alors $n$ est divisible par $${m}$.`, v: true, p: `$${a} = ${g} \\times ${a / g}$ et $${b} = ${g} \\times ${b / g}$. On écrit $n = ${a}k$ : $${b / g}$ divise $${a / g}k$, donc $k$ d'après Gauss.` } : { t: `Si $n$ est divisible par $${a}$ et par $${b}$, alors $n$ est divisible par $${a * b}$.`, v: false, p: `$${m}$ est divisible par $${a}$ et par $${b}$, mais pas par $${a * b}$.` }; })];
return multi({
titre: 'Divisible par deux nombres, donc par leur produit ?', competence: 'Utiliser la conséquence du théorème de Gauss sur les produits de diviseurs',
sujet: 'Soit $n$ un entier naturel non nul. On connaît deux diviseurs de $n$ : que peut-on en déduire ?', propositions: P,
indice: 'Les deux diviseurs connus sont-ils premiers entre eux ?', indice2: 'S\'ils ne le sont pas, cherche le plus petit nombre divisible par les deux, et teste l\'affirmation sur lui.'
});
}
],
3: [
() => {
const P = cherche(() => [0, 1, 2, 3].map(() => {
const g = pick([1, 2, 3, 4, 5, 6, 7]), [u, v] = cherche(() => [rnd(2, 9), rnd(2, 9)], ([x, y]) => x !== y && pgcd(x, y) === 1), s = pick([1, -1]), ok = g === 1 || Math.random() < 0.4;
const c = ok ? g * rnd(1, 9) : cherche(() => rnd(2, 60), (x) => x % g !== 0 && (g === 5 || pgcd(x, g) > 1 || g < 4 || g === 7));
return { a: g * u, b: s * g * v, g, c, v: ok };
}), (l) => new Set(l.map((x) => x.g)).size > 2 && l.some((x) => x.v) && l.some((x) => !x.v) && l.every((x) => x.c !== x.a && x.c !== Math.abs(x.b)));
const e = (x) => `$${x.a}x ${x.b < 0 ? '-' : '+'} ${Math.abs(x.b)}y = ${x.c}$`;
return multi({
titre: 'Équations qui ont des solutions entières', competence: 'Reconnaître si une équation diophantienne a des solutions',
sujet: 'Pour chacune de ces équations, on cherche des couples $(x ; y)$ d\'entiers **relatifs**.', question: 'Quelles équations ont au moins une solution ?',
propositions: P.map((x) => ({ t: e(x), v: x.v, p: `$\\text{PGCD}(${x.a} ; ${Math.abs(x.b)}) = ${x.g}$, qui ${x.v ? 'divise' : 'ne divise pas'} $${x.c}$.` })),
indice: 'Un diviseur commun des deux coefficients divise toujours le membre de gauche.', indice2: 'Compare le PGCD des deux coefficients au nombre de droite. Les solutions peuvent être négatives.'
});
},
() => {
const [a, b, x, y] = cherche(() => [rnd(5, 19), rnd(5, 19), rnd(1, 12), rnd(-9, 15)], ([p, q, X, Y]) => p !== q && pgcd(p, q) === 1 && p % q !== 1 && X < q && X > 1 && Math.abs(Y) > 1 && p * X + q * Y > 0 && (p * X + q * Y) % q !== 0 && Y - p !== 0);
const c = a * x + b * y, r = c % b, i = inverse(a % b, b);
return exo({
title: 'Plus petite solution positive d\'une équation', skill: 'Trouver une solution d\'une équation diophantienne',
statement: `On considère l'équation $${a}x + ${b}y = ${c}$, d'inconnues entières relatives.\n\nParmi ses solutions, déterminer le couple $(x ; y)$ où $x$ est le **plus petit entier naturel** possible.`, answer: couple(x, y),
hint1: `Pour quelles valeurs de $x$ le nombre $${c} - ${a}x$ est-il un multiple de $${b}$ ?`, hint2: `Essaie $x = 0$, $1$, $2$… : on cherche $${a}x \\equiv ${r} \\pmod{${b}}$. Un inverse de $${a}$ modulo $${b}$ évite les essais.`,
solution: `$${b}y = ${c} - ${a}x$ : $${a}x$ et $${c}$ ont le même reste modulo $${b}$, donc $${a}x \\equiv ${r} \\pmod{${b}}$.\n\nOr $${a} \\times ${i} = ${a * i} \\equiv 1 \\pmod{${b}}$. On multiplie par $${i}$ :\n\n$$x \\equiv ${r * i}${r * i === x ? '' : ` \\equiv ${x}`} \\pmod{${b}}$$\n\nLe plus petit entier naturel qui convient est $x = ${x}$.\n\nAlors $${b}y = ${c} - ${a * x} = ${c - a * x}$, donc $y = ${y}$. La solution cherchée est $(${x} ; ${y})$.`,
fautes: [{ a: [couple(x + b, y - a), couple(x + 2 * b, y - 2 * a)], m: `C'est bien une solution, mais $x$ n'est pas le plus petit possible : retranche $${b}$ à $x$ et compense avec $y$.` }, { a: [couple(x - b, y + a), couple(x - 2 * b, y + 2 * a)], m: 'C\'est bien une solution, mais $x$ est négatif. On demande un entier naturel.' }]
});
},
() => {
const V = pick([
() => { const [a, b] = cherche(() => { const g = rnd(2, 15); return [g * rnd(5, 14), g * rnd(3, 9)]; }, ([x, y]) => x > y && x % y && pgcd(x, y) > 1); const g = pgcd(a, b);
return [['def mystere(a, b):', '    while b != 0:', '        a, b = b, a % b', '    return a'], `mystere(${a}, ${b})`, g, 'Quel algorithme du cours remplace deux nombres par le diviseur et le reste ?', `Le programme répète la division euclidienne de $a$ par $b$, jusqu'à un reste nul : c'est l'algorithme d'Euclide. Il renvoie $\\text{PGCD}(${a} ; ${b}) = ${g}$.`, [[a % b === g ? null : a % b, 'C\'est le reste de la première division. La boucle continue tant que $b$ n\'est pas nul.'], [0, 'C\'est la dernière valeur de $b$. Le programme renvoie $a$.'], [b, 'C\'est la valeur de $a$ après un seul tour de boucle.']]]; },
() => { const [p, r] = cherche(() => [pick([3, 5, 7, 11, 13]), pick([7, 11, 13, 17, 19, 23, 29])], ([x, y]) => x < y), n = p * r;
return [['def mystere(n):', '    d = 2', '    while n % d != 0:', '        d = d + 1', '    return d'], `mystere(${n})`, p, 'À quelle condition sur $n$ et $d$ la boucle s\'arrête-t-elle ?', `La boucle essaie $d = 2$, $3$, $4$… et s'arrête au premier nombre qui divise $${n}$. Comme $${n} = ${p} \\times ${r}$, elle renvoie $${p}$, le plus petit diviseur de $${n}$ à partir de $2$.`, [[r, 'Ce nombre divise bien $n$, mais la boucle s\'est arrêtée avant de l\'atteindre.'], [2, 'C\'est la valeur de départ de $d$. Ce nombre divise-t-il $n$ ?'], [p > 3 ? p - 1 : null, 'La boucle ne s\'arrête pas à cette valeur, car le reste n\'est pas nul.']]]; },
() => { const n = pick([12, 16, 18, 20, 24, 28, 30, 32, 36, 40, 42, 45, 48, 50, 54, 60]), r = nbDiv(n);
return [['def mystere(n):', '    c = 0', '    for d in range(1, n + 1):', '        if n % d == 0:', '            c = c + 1', '    return c'], `mystere(${n})`, r, 'À quelle condition sur $d$ la variable $c$ augmente-t-elle ?', `La variable $c$ augmente de $1$ chaque fois que $d$ divise $${n}$. Le programme compte donc les diviseurs positifs de $${n}$ : ${liste([...Array(n).keys()].map((x) => x + 1).filter((d) => n % d === 0).map((d) => `$${d}$`))}. Il y en a $${r}$.`, [[n, 'C\'est le nombre de tours de boucle. La variable $c$ n\'augmente pas à chaque tour.'], [r - 2, 'As-tu pensé à toutes les valeurs de $d$, de la première à la dernière ?']]]; },
() => { const [p, k, m] = cherche(() => [pick([2, 3, 5]), rnd(2, 6), rnd(2, 14)], ([x, y, z]) => z % x && x ** y * z < 2500 && x !== y), n = p ** k * m;
return [['def mystere(n):', '    c = 0', `    while n % ${p} == 0:`, `        n = n // ${p}`, '        c = c + 1', '    return c'], `mystere(${n})`, k, `Que fait-on à $n$ à chaque tour ? Que compte $c$ ?`, `À chaque tour, on divise $n$ par $${p}$, tant que c'est possible. Or $${n} = ${p}^${k} \\times ${m}$, et $${m}$ n'est pas divisible par $${p}$. Le programme renvoie donc l'exposant de $${p}$ dans la décomposition : $${k}$.`, [[m, 'C\'est la dernière valeur de $n$. Le programme renvoie $c$, le nombre de tours.'], [p ** k, 'C\'est la puissance par laquelle on a divisé. Le programme renvoie seulement le nombre de divisions.']]]; },
() => { const [a, n] = cherche(() => [rnd(3, 9), rnd(11, 29)], ([x, y]) => pgcd(x, y) === 1 && (y + 1) % x && ![x, y - 1].includes(inverse(x, y))), u = inverse(a, n);
return [['def mystere(a, n):', '    u = 1', '    while (a * u) % n != 1:', '        u = u + 1', '    return u'], `mystere(${a}, ${n})`, u, 'Quelle congruence est vraie quand la boucle s\'arrête ?', `La boucle s'arrête au premier $u$ tel que $${a}u \\equiv 1 \\pmod{${n}}$ : c'est un inverse de $${a}$ modulo $${n}$. Or $${a} \\times ${u} = ${a * u}$, et le reste de $${a * u}$ dans la division par $${n}$ est $1$. Le programme renvoie donc $${u}$.`, [[1, 'La boucle continue tant que le reste est différent de $1$. Elle renvoie $u$, pas ce reste.'], [n - u, 'Avec cette valeur, le reste vaut $n - 1$, et non $1$ : la boucle ne s\'arrête pas.'], [a * u, 'C\'est la valeur du produit $a \\times u$. Le programme renvoie $u$.']]]; }
])();
const [L, appel, r, h, sol, F] = V;
return exo({
title: 'Lire un programme d\'arithmétique', skill: 'Prévoir ce que renvoie un algorithme d\'arithmétique', statement: `On donne cette fonction Python.\n\n${programme(L, 'python')}\n\nQuel nombre renvoie ${co(appel)} ?`, answer: String(r),
hint1: h, hint2: 'Fais tourner la boucle à la main : note les valeurs des variables à chaque tour.', solution: sol, fautes: F.filter(([x]) => x !== null && x !== r).map(([x, m]) => ({ a: String(x), m }))
});
},
() => ordre({
titre: 'Démonstration d\'arithmétique à remettre dans l\'ordre', competence: 'Rédiger une démonstration du programme', redaction: true,
...pick([
{ sujet: 'On veut démontrer le théorème de Gauss : si $a$ divise $bc$ et si $a$ et $b$ sont premiers entre eux, alors $a$ divise $c$. Les étapes sont mélangées.', etapes: ['D\'après le théorème de Bézout, il existe des entiers $u$ et $v$ tels que $au + bv = 1$.', 'On multiplie les deux membres de cette égalité par $c$ : $acu + bcv = c$.', '$a$ divise chacun des deux termes de la somme obtenue, car il divise $bc$ par hypothèse.', 'Donc $a$ divise cette somme, qui est égale à $c$.'], retenir: 'On part de Bézout, on multiplie par $c$, puis on utilise l\'hypothèse « $a$ divise $bc$ ».', indice: 'Quelle égalité obtient-on quand deux entiers sont premiers entre eux ?' },
{ sujet: 'On veut démontrer qu\'il existe une infinité de nombres premiers. Les étapes sont mélangées.', etapes: ['On suppose qu\'il n\'y a qu\'un nombre fini de nombres premiers : $p_1, p_2, \\dots, p_k$.', 'Avec tous ces nombres, on fabrique l\'entier $N = p_1 \\times p_2 \\times \\dots \\times p_k + 1$.', 'Cet entier $N$ a un diviseur premier, qui est donc l\'un des $p_i$.', 'Ce $p_i$ divise à la fois $N$ et le produit $N - 1$ : il divise leur différence, $1$.', 'C\'est impossible, car $p_i \\ge 2$ : la supposition de départ est fausse.'], retenir: 'C\'est un raisonnement par l\'absurde : on suppose la liste finie, et on fabrique un entier qui la contredit.', indice: 'C\'est un raisonnement par l\'absurde. Par quelle phrase commence-t-il ?' },
{ sujet: 'Soit $a$ et $b$ deux entiers premiers entre eux, qui divisent tous les deux $n$. On veut démontrer que $ab$ divise $n$. Les étapes sont mélangées.', etapes: ['Comme $a$ divise $n$, il existe un entier $k$ tel que $n = ak$.', 'Or $b$ divise aussi $n$, donc $b$ divise ce produit $ak$.', '$b$ est premier avec $a$ : d\'après le théorème de Gauss, $b$ divise alors le facteur $k$.', 'On peut donc écrire $k = bm$, avec $m$ entier.', 'En remplaçant $k$ par $bm$ dans la première égalité, $n = abm$ : $ab$ divise $n$.'], retenir: 'L\'hypothèse « premiers entre eux » sert à appliquer le théorème de Gauss.', indice: 'Traduis d\'abord « $a$ divise $n$ » par une égalité.' },
{ sujet: 'Soit $a$ et $b$ deux entiers non nuls, et $E$ l\'ensemble des entiers strictement positifs de la forme $au + bv$ ($u$ et $v$ entiers). On veut démontrer que le plus petit élément de $E$ divise $a$. Les étapes sont mélangées.', etapes: ['$E$ n\'est pas vide, car il contient $a^2 + b^2$ : on note $d$ son plus petit élément.', 'On effectue la division euclidienne de $a$ par ce nombre $d$ : $a = dq + r$, avec $0 \\le r < d$.', 'Ce reste, $r = a - dq$, est lui aussi de la forme $au + bv$.', 'S\'il était strictement positif, il serait donc dans $E$ et plus petit que $d$ : c\'est impossible.', 'Ainsi $r = 0$, et $d$ divise $a$.'], retenir: 'On divise $a$ par le plus petit élément, et on montre que le reste est nul.', indice: 'Il faut d\'abord nommer le nombre dont on parle.' }
])
}),
() => {
const [p, q, e, m] = cherche(() => [...pick([[3, 11, 3], [3, 17, 3], [3, 17, 5], [5, 11, 3], [5, 17, 3], [5, 13, 5], [3, 23, 3], [3, 29, 3], [7, 11, 7], [7, 13, 5], [5, 23, 3], [7, 17, 5]]), rnd(2, 12)], ([x, y, z, k]) => {
const n = x * y, c = puis(k, z, n); return k < n && k ** z > n && k ** z < 300000 && ![1, k, z, (k * z) % n, n - k].includes(c) && !(n === 33 && k === 4) && !(n === 55 && [8, 13].includes(k)) && new Set([c, puis(k, z - 1, n), (k * z) % n, puis(z, k, n)]).size === 4;
});
const n = p * q, c = puis(m, e, n);
return exo({
title: 'Chiffrer un message RSA', skill: 'Appliquer le principe du chiffrement RSA',
statement: `On veut envoyer le message $m = ${m}$ à une personne dont la clé publique RSA est $(n ; e) = (${n} ; ${e})$.\n\n${schema(n, e, [`m = ${m}`, `le message m = ${m}`], 'c = ?', ['clé privée d', 'sa clé privée d'], 'c, à trouver')}\n\nQuel nombre $c$, avec $0 \\le c < ${n}$, faut-il envoyer ?`, answer: String(c),
hint1: 'Le message chiffré est le reste de $m^e$ dans la division par $n$.', hint2: `Calcule $${m}^${e}$, par étapes si le nombre devient grand : à chaque étape, tu peux remplacer le résultat par son reste modulo $${n}$.`,
solution: `On calcule le reste de $${m}^${e}$ dans la division par $${n}$ :\n\n${puissances(m, e, n)}\n\nLe message chiffré est $c = ${c}$.`,
fautes: [{ a: String((m * e) % n), m: 'Tu as multiplié $m$ par $e$. Pour chiffrer, on élève $m$ à la puissance $e$.' }, { a: String(m ** e), m: 'Tu as calculé la puissance. Il reste à prendre son reste dans la division par $n$.' }, { a: String(puis(m, e - 1, n)), m: 'Compte les facteurs : il manque une multiplication par $m$.' }, { a: String(puis(e, m, n)), m: 'Tu as échangé le message et la clé : c\'est $m$ que l\'on élève à la puissance $e$.' }]
});
}
],
4: [
() => {
const [t, x1, x2, un] = pick([
['Une salle vend des places à tarif réduit et des places plein tarif', 'le tarif réduit est de', 'le plein tarif de', 'places'],
['Un club vend des écharpes et des maillots d\'occasion', 'une écharpe coûte', 'un maillot', 'articles'],
['À une fête de quartier, on sert des repas pour enfant et des repas pour adulte', 'un repas pour enfant coûte', 'un repas pour adulte', 'repas']
]);
const [a, b, S, l] = cherche(() => { const p = rnd(4, 9), q = rnd(10, 17), z = rnd(120, 520), r = []; for (let y = 0; q * y <= z; y++) if ((z - q * y) % p === 0) r.push([(z - q * y) / p, y]); return [p, q, z, r]; },
([p, q, , r]) => pgcd(p, q) === 1 && !(p === 8 && q === 13) && r.length >= 2 && r.length <= 6 && r.every(([x, y]) => x > 0 && y > 0));
const [x0, y0] = l[0], z = l[l.length - 1], K = l.length;
return exo({
title: 'Combien de répartitions pour une recette ?', skill: 'Résoudre une équation diophantienne et trier ses solutions',
statement: `${t} : ${x1} $${a}$ €, ${x2} $${b}$ €. La recette totale est de $${S}$ €.\n\nCombien de répartitions différentes entre les deux prix peuvent donner cette recette ?`, answer: String(K),
hint1: `Note $x$ et $y$ les nombres vendus à $${a}$ € et à $${b}$ €. Quelle équation vérifient-ils ? Quel est le signe de $x$ et de $y$ ?`, hint2: `Cherche une première solution de $${a}x + ${b}y = ${S}$. Pour garder la même recette, on remplace $${b}$ articles à $${a}$ € par $${a}$ articles à $${b}$ €.`.replace(/articles/g, un),
solution: `On cherche les entiers naturels $x$ et $y$ tels que $${a}x + ${b}y = ${S}$. Le couple $(${x0} ; ${y0})$ convient : $${a * x0} + ${b * y0} = ${S}$.\n\n$${a}$ et $${b}$ sont premiers entre eux. D'après le théorème de Gauss, les solutions entières sont les couples $(${x0} - ${b}k ; ${y0} + ${a}k)$, $k \\in \\mathbb{Z}$.\n\nIl faut $y \\ge 0$, donc $k \\ge 0$, car $${y0} < ${a}$. Il faut aussi $x \\ge 0$, donc $k \\le ${K - 1}$, car $${x0} - ${b} \\times ${K - 1} = ${z[0]}$ est plus petit que $${b}$.\n\nLes répartitions sont ${liste(l.map(([x, y]) => `$(${x} ; ${y})$`))} : il y en a $${K}$.`,
fautes: [{ a: '1', m: 'Tu as peut-être trouvé une répartition. Peut-on en obtenir une autre en échangeant des ventes des deux sortes, à recette égale ?' }, { a: [String(Math.floor(S / a)), String(Math.floor(S / b))], m: 'C\'est le nombre maximal de ventes à un seul prix. Pour chaque nombre de ventes à l\'autre prix, la recette doit tomber juste.' }, { a: String(Math.floor(S / b) + 1), m: 'As-tu compté tous les nombres possibles de ventes au prix le plus élevé ? Ce qui reste de la recette doit être un multiple de l\'autre prix.' }]
});
},
() => {
const [p, q, d, m] = cherche(() => [...pick([[3, 17, 3], [3, 17, 5], [5, 17, 3], [5, 17, 5], [3, 23, 3], [3, 23, 5], [3, 29, 3], [3, 29, 5], [3, 19, 5], [3, 19, 7], [7, 11, 7], [5, 13, 5], [7, 13, 5], [7, 13, 7], [5, 23, 3], [5, 23, 5], [7, 17, 5]]), rnd(2, 40)], ([x, y, z, k]) => {
const n = x * y, e = inverse(z, (x - 1) * (y - 1)), c = puis(k, e, n); return k < n - 1 && e !== z && ![k, 1, z, e].includes(c) && new Set([k, puis(c, e, n), (c * z) % n, z, c, puis(c, inverse(e, n), n)]).size === 6 && c < 60;
});
const n = p * q, f = (p - 1) * (q - 1), e = inverse(d, f), c = puis(m, e, n);
return exo({
title: 'Déchiffrer un message intercepté', skill: 'Retrouver une clé privée RSA et déchiffrer',
statement: `La clé publique RSA d'une personne est $(n ; e) = (${n} ; ${e})$. On a intercepté le message chiffré $c = ${c}$ qui lui était destiné.\n\n${schema(n, e, ['m = ?', 'un message m, à trouver'], `c = ${c}`, ['clé privée d', 'sa clé privée d'], `c = ${c}`)}\n\nCette clé est bien trop courte pour être sûre. Quel était le message $m$, avec $0 \\le m < ${n}$ ?`, answer: String(m),
hint1: 'Commence par retrouver les deux nombres premiers dont $n$ est le produit. Que permettent-ils de calculer ?', hint2: `$${n} = ${p} \\times ${q}$, donc $(p - 1)(q - 1) = ${f}$. Cherche $d$ tel que $${e}d \\equiv 1 \\pmod{${f}}$, puis calcule le reste de $${c}^d$.`,
solution: `**Factoriser.** $${n} = ${p} \\times ${q}$, donc $(p - 1)(q - 1) = ${p - 1} \\times ${q - 1} = ${f}$.\n\n**Trouver la clé privée.** $${e} \\times ${d} = ${e * d} = ${f} \\times ${(e * d - 1) / f} + 1$, donc $d = ${d}$.\n\n**Déchiffrer.** On calcule le reste de $${c}^${d}$ dans la division par $${n}$ :\n\n${puissances(c, d, n)}\n\nLe message était $m = ${m}$.`,
fautes: [{ a: String(d), m: 'C\'est la clé privée. Il reste à l\'utiliser pour déchiffrer $c$.' }, { a: String(puis(c, e, n)), m: 'Tu as utilisé la clé publique $e$ : cela chiffre le message une deuxième fois. Pour déchiffrer, il faut la clé privée.' }, { a: String((c * d) % n), m: 'Tu as multiplié $c$ par $d$. Pour déchiffrer, on élève $c$ à la puissance $d$.' },
...(pgcd(e, n) === 1 ? [{ a: String(puis(c, inverse(e, n), n)), m: 'As-tu cherché l\'inverse de $e$ modulo $n$ ? La clé privée est un inverse modulo $(p - 1)(q - 1)$.' }] : [])]
});
},
() => {
const [a, b, c, D, N] = cherche(() => { const x = rnd(2, 5), y = rnd(1, 9), d = pick([5, 7, 11, 13, 17]), z = x * y + pick([1, -1]) * d; return [x, z, y, d, 10 * rnd(5, 20)]; },
([x, z, y, d, M]) => z > 0 && z !== y && y % d !== 0 && Math.floor((M + y) / d) - Math.floor(y / d) !== Math.floor(M / d) && ![Math.floor(M / d), Math.floor((M + y) / d) - Math.floor(y / d)].includes(d) && !(x === 2 && z === 1 && y === 3));
const A = `${a}n + ${b}`, r = mod(-c, D), k = Math.floor((N - r) / D) + 1;
return exo({
title: 'Pour combien d\'entiers la fraction se simplifie-t-elle ?', skill: 'Étudier le PGCD de deux expressions',
statement: `Pour tout entier $n$ compris entre $1$ et $${N}$, on considère la fraction\n\n$$\\frac{${A}}{n + ${c}}$$\n\nPour combien de valeurs de $n$ cette fraction n'est-elle **pas** irréductible ?`, answer: String(k),
hint1: 'Une fraction n\'est pas irréductible quand le PGCD du numérateur et du dénominateur est plus grand que $1$. Cherche une combinaison où $n$ disparaît.', hint2: `$${A} - ${a}(n + ${c}) = ${b - a * c}$ : quelles valeurs le PGCD peut-il prendre ?`,
solution: `Le PGCD divise $${A} - ${a}(n + ${c}) = ${b - a * c}$. Comme $${D}$ est premier, il vaut $1$ ou $${D}$.\n\nIl vaut $${D}$ quand $${D}$ divise $n + ${c}$ : alors $${D}$ divise aussi $${A} = ${a}(n + ${c}) ${plus(b - a * c)}$. Cela revient à $n \\equiv ${r} \\pmod{${D}}$.\n\nEntre $1$ et $${N}$, ces entiers sont $${k < 5 ? [...Array(k).keys()].map((i) => r + i * D).join(', ') : `${r}, ${r + D}, ${r + 2 * D}, \\dots, ${r + (k - 1) * D}`}$. Or $${r + (k - 1) * D} = ${r} + ${D} \\times ${k - 1}$ : il y en a $${k}$.`,
fautes: [{ a: String(Math.floor(N / D)), m: `Tu as compté les multiples de $${D}$. C'est $n + ${c}$ qui doit être un multiple de $${D}$, pas $n$ : regarde la première et la dernière valeur.` }, { a: String(N - k), m: 'C\'est le nombre de fractions irréductibles. La question porte sur les autres.' }, { a: String(D), m: 'C\'est le PGCD quand la fraction se simplifie. On demande combien de valeurs de $n$ conviennent.' }]
});
},
() => {
const zero = Math.random() < 0.4, [n, p] = cherche(() => [rnd(20, 130), zero ? 5 : pick([3, 5, 7])], ([x, y]) => { let k = 0; for (let z = y; z <= x; z *= y) k += Math.floor(x / z); return x >= y * y && k !== y * y && x % 10 !== 0; }), E = []; for (let z = p; z <= n; z *= p) E.push(Math.floor(n / z));
const r = E.reduce((x, y) => x + y, 0), pw = (i) => (i ? `${p}^${i + 1} = ${p ** (i + 1)}` : `${p}`), deux = Math.floor(n / 2);
return exo({
title: 'Facteurs premiers d\'une factorielle', skill: 'Compter un facteur premier dans un grand produit',
statement: `On note $${n}! = 1 \\times 2 \\times 3 \\times \\dots \\times ${n}$.\n\n${zero ? `Par combien de zéros l'écriture décimale de $${n}!$ se termine-t-elle ?` : `Quel est l'exposant de $${p}$ dans la décomposition de $${n}!$ en facteurs premiers ?`}`, answer: String(r),
hint1: zero ? 'Chaque zéro final vient d\'un facteur $10 = 2 \\times 5$. Lequel de ces deux facteurs premiers est le plus rare dans le produit ?' : `Quels nombres, parmi $1$, $2$, …, $${n}$, apportent au moins un facteur $${p}$ ?`,
hint2: `Il y a $${E[0]}$ multiples de $${p}$ dans le produit. Certains contiennent-ils plusieurs fois le facteur $${p}$ ?`,
solution: `${zero ? 'Un zéro final correspond à un facteur $10 = 2 \\times 5$. Les facteurs $2$ sont bien plus nombreux que les facteurs $5$ : il suffit de compter les facteurs $5$.\n\n' : ''}Parmi les entiers de $1$ à $${n}$ :\n\n${E.map((x, i) => `• $${x}$ ${i ? `${pl(x, 'est multiple', 'sont multiples')} de $${pw(i)}$, et ${pl(x, 'apporte', 'apportent')} encore un facteur $${p}$` : `sont multiples de $${p}$, et apportent chacun un facteur $${p}$`}`).join(' ;\n')}.\n\nEn tout, $${E.join(' + ')} = ${r}$${zero ? ` facteurs $5$ : $${n}!$ se termine par $${r}$ zéros.` : ` : l'exposant de $${p}$ est $${r}$.`}`,
fautes: [{ a: String(E[0]), m: `Tu as compté une fois chaque multiple de $${p}$. Combien de fois $${p}$ apparaît-il dans $${p * p}$ ?` }, ...(zero ? [{ a: String(Math.floor(n / 10)), m: 'Tu as compté les multiples de $10$. Un produit comme $2 \\times 5$ donne aussi un zéro.' }, { a: String(deux), m: 'Tu as compté les nombres pairs. Un facteur $2$ ne donne un zéro que s\'il est associé à un facteur $5$.' }] : [{ a: String(E.length), m: `C'est l'exposant de la plus grande puissance de $${p}$ qui ne dépasse pas $${n}$. Ici, tous les facteurs du produit comptent.` }])]
});
},
() => {
const [q, a, b] = cherche(() => [pick([3, 5, 7]), rnd(1, 7), rnd(1, 4)], ([Q, x, y]) => x !== y && 2 ** x * Q ** y < 4000 && 2 ** x * Q ** y > 20 && !(Q === 3 && x + y < 4)), par2 = Math.random() < 0.5, n = 2 ** a * q ** b, D = (a + 1) * (b + 1), z = par2 ? 2 : q, D2 = par2 ? (a + 2) * (b + 1) : (a + 1) * (b + 2), u = D2 - D, v = D / u;
return exo({
title: 'Nombre caché par ses diviseurs', skill: 'Raisonner sur le nombre de diviseurs',
statement: `Un entier $N$ n'a que deux diviseurs premiers : $2$ et $${q}$. Il a exactement $${D}$ diviseurs positifs, et $${z}N$ en a exactement $${D2}$.\n\nQuel est ce nombre $N$ ?`, answer: String(n),
hint1: `Écris $N = 2^a \\times ${q}^b$. Combien $N$ a-t-il de diviseurs, en fonction de $a$ et de $b$ ?`, hint2: `$(a + 1)(b + 1) = ${D}$ et $${par2 ? '(a + 2)(b + 1)' : '(a + 1)(b + 2)'} = ${D2}$. Soustrais ces deux égalités.`,
solution: `On pose $N = 2^a \\times ${q}^b$. Alors $(a + 1)(b + 1) = ${D}$.\n\nMultiplier par $${z}$ augmente $${par2 ? 'a' : 'b'}$ de $1$ : $${par2 ? '(a + 2)(b + 1)' : '(a + 1)(b + 2)'} = ${D2}$. Par soustraction, $${par2 ? 'b' : 'a'} + 1 = ${D2} - ${D} = ${u}$, puis $${par2 ? 'a' : 'b'} + 1 = ${D} \\div ${u} = ${v}$.\n\nDonc $a = ${a}$ et $b = ${b}$ : $N = ${dec([[2, a], [q, b]])} = ${n}$.`,
fautes: [{ a: String(2 ** b * q ** a), m: `As-tu échangé les deux exposants ? Vérifie avec $${z}N$ : combien a-t-il de diviseurs ?` }, { a: String(n * 2 * q), m: 'Tu as pris les nombres de choix pour les exposants. Un exposant qui va de $0$ à $a$ donne $a + 1$ choix.' }, { a: String(n * z), m: `C'est la valeur de $${z}N$. On demande $N$.` }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["TX4"] = "c4dcac";
