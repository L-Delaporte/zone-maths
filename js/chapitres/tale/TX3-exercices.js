// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFiguresTale.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementairesGenerators.js, js/complementsLycee.js, js/familles/TA1.js, js/familles/TA2.js, js/familles/TA3.js, js/familles/TA4.js, js/familles/TA5.js, js/familles/TA6.js, js/familles/TA7.js, js/familles/TA8.js, js/familles/TA9.js, js/familles/TG1.js, js/familles/TG2.js, js/familles/TS1.js, js/familles/TS2.js, js/familles/TS3.js, js/familles/TS4.js, js/familles/TX1.js, js/familles/TX2.js, js/familles/TX3.js, js/familles/TX4.js, js/familles/TX5.js, js/familles/TC1.js, js/familles/TC2.js : ne pas modifier.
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
const m = this.randChoice([5, 7, 9, 11, 13]); const r = this.randInt(0, 5) ? this.randInt(3, m - 1) : 1;
let a; do { a = this.randInt(1, 5); } while ((a > 1 && (a * a - a) * r * r % m === 0) || a * r * (r - 2) % m === 0);
const b = this.randInt(-6, 6); const c = this.randInt(0, 20);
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
let a; do { a = this.randInt(2, 40); } while (a % p < 2);
let q; let s; do { q = this.randInt(10, 200); s = this.randInt(0, 7) ? this.randInt(2, p - 2) : 0; } while (this._TGSX_modpow(a, ((p - 1) * q + s) % p, p) === this._TGSX_modpow(a, s, p) || (a % p !== p - 1 && this._TGSX_modpow(a, s, p) === a % p));
const e = (p - 1) * q + s; const a0 = a % p;
if (a0 === p - 1 || (a0 * e) % p === this._TGSX_modpow(a, e, p)) return this._xTX3fer(tier);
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
const x0 = this.randInt(m2, m1 * m2 - 1); const a = x0 % m1; const b = x0 % m2;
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
let a; do { a = this.randChoice([this.randInt(15, 250), this.randInt(15, 250), -this.randInt(5, 80)]); } while (a < 0 && a % n && (2 * a) % n === 0);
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
do { a = this.randInt(20, 400); b = this.randInt(20, 400); c = this.randInt(1, 60); } while (a % n === 0 || b % n === 0 || c % n === 0 || (a * b - a - b) % n === 0 || (a * b * c - a * b - c) % n === 0);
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
let k = this.randInt(2, 4);
let aa = a;
const naif = (y) => [y, y * k, y + k].some((z) => (z - y ** k) % n === 0);
for (let t = 0; t < 400 && (aa % n <= 1 || aa % n === n - 1 || naif(aa % n)); t++) { aa = this.randInt(20, 400); k = this.randInt(2, 4); }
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
do { a = this.randInt(2, 30); } while (this.gcd(a, n) !== 1 || a % n === 1 || (n === 9 && a % 3 === 1));
const ra = a % n;
let d = 1; while (this._TGSX_modpow(ra, d, n) !== 1) d++;
let N; do { N = this.randInt(40, 2030); } while ((d > 2 && N % d === 1) || [this._TGSX_modpow(ra, N % n, n), (ra * N) % n].includes(this._TGSX_modpow(ra, N % d, n)));
const rest = N % d;
const r = this._TGSX_modpow(ra, rest, n);
if (ra === n - 1) return this.gen_TX3(3);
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
const cas = pick([1, 1, 2, 3, 3, 4]);
for (let essai = cas === 4 ? 300 : 0; essai < 300; essai++) {
const m = pick([5, 7, 11]), b = rnd(2, Math.min(m - 1, 6)), un = cas === 1, div = cas === 2, N = rnd(6, 14);
const res = (e) => { let x = 1; for (let i = 0; i < e; i++) x = x * b % m; return x; };
let d = 1; while (res(d) !== 1) d++;
const f = un ? d + (Math.random() < 0.5 ? 1 : -1) : d, vrai = N % f, Q = (N - vrai) / f, s = div ? vrai + pick([1, -1]) : vrai, R = un || div ? res(s) : b * s % m;
if (d < 3 || N <= f || s < 2 || s >= f || N % d < 2 || R === res(N) || (un && res(f) === 1)) continue;
return {
type: 'relations', sujet: 'puissances et congruences', intro: `${nom()} cherche le reste de la division de $${b}^{${N}}$ par $${m}$.`, fausse: cas,
lignes: [{ t: `$${b}^{${f}} \\equiv 1 \\pmod{${m}}$`, c: `mod(${b}^${f};${m}) = 1` }, { t: `$${N} = ${f} \\times ${Q} + ${s}$`, c: `${N} = ${f}*${Q}+${s}` }, un || div ? { t: `Donc $${b}^{${N}} \\equiv ${b}^{${s}} = ${b ** s}$ : le reste est $${R}$.`, c: `mod(${b}^${N};${m}) = ${R}` } : { t: `Donc $${b}^{${N}} \\equiv ${b} \\times ${s} = ${b * s}$ : le reste est $${R}$.`, c: `mod(${b}^${N};${m}) = ${R}` }],
pourquoi: div ? `$${f} \\times ${Q} + ${s} = ${f * Q + s}$, et non $${N}$ : le reste de la division de $${N}$ par $${f}$ est $${vrai}$.` : un ? `$${b}^{${f}} = ${b ** f}$, dont le reste dans la division par $${m}$ est $${res(f)}$, et non $1$.` : `Il reste une **puissance** à calculer : $${b}^{${s}}$, et non $${b} \\times ${s}$.`,
correction: `$${b}^{${d}} \\equiv 1 \\pmod{${m}}$ et $${N} = ${d} \\times ${Math.floor(N / d)} + ${N % d}$, donc $${b}^{${N}} \\equiv ${b}^{${N % d}} = ${b ** (N % d)}$, de reste $${res(N)}$.`,
demande: `Quel est le reste de la division de $${b}^{${N}}$ par $${m}$ ?`, reponse: res(N), cible: `mod(${b}^${N};${m})`,
indice: 'Calcule les restes des premières puissances : que remarques-tu ?', indice2: 'Avec quelle période ces restes se répètent-ils ?'
};
}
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
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = G.atelier.rnd;
const pick = G.atelier.pick;
const melange = G.atelier.melange;
const tire = G.atelier.tire;
const cherche = G.atelier.cherche;
const prenom = G.atelier.prenom;
const nb = G.atelier.nb;
const par = G.atelier.par;
const plus = G.atelier.plus;
const poly = G.atelier.poly;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const ordre = G.atelier.ordre;
const tableau = G.atelier.tableau;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const T = G.atelierFigures.T;
const cercle = G.atelierFigures.cercle;
const point = G.atelierFigures.point;
const fleche = G.atelierFigures.fleche;
const ENTIER = '\n\n*Saisir un nombre entier.*';
const mod = (a, n) => ((a % n) + n) % n;
const pm = (a, k, n) => { let x = 1 % n; for (let i = 0; i < k; i++) x = mod(x * a, n); return x; };
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const suite = (n) => [...Array(n).keys()];
const tous = (l) => new Set(l).size === l.length;
const cg = (a, b, n) => `${a} \\equiv ${b} \\pmod{${n}}`;
const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const eucl = (a, n) => { const r = mod(a, n); return `${a} = ${n} \\times ${par((a - r) / n)}${r ? ` + ${r}` : ''}`; };
const cycle = (a, n) => { const l = [mod(a, n)]; for (let x = mod(a * a, n); !l.includes(x); x = mod(x * a, n)) l.push(x); return l; };
const inverse = (a, n) => suite(n).find((u) => mod(a * u, n) === 1);
const COEF = [3, 1, 3, 1, 3, 1, 3];
const somme = (c, w = COEF) => c.reduce((s, x, i) => s + x * w[i], 0);
const v = (x, avant = '', apres = '') => [String(x), `$${avant}${x}${apres}$`];
const puissance = (q, unites) => {
const [, a, N] = (q.statement.match(/\$(\d+)\^\{(\d+)\}\$/) || []).map(Number), n = unites ? 10 : Number((q.statement.match(/par \$(\d+)\$/) || [])[1]);
return { a, N, n };
};
const net = (l) => { const vu = new Set(); return l.map(({ a, m }) => ({ a: [].concat(a).filter((x) => !vu.has(x) && vu.add(x)), m })).filter((f) => f.a.length); };
function messages(q) {
const S = q.statement, num = (re) => (S.match(re) || []).slice(1).map(Number);
switch (q.title) {
case 'Critère de divisibilité : chiffre manquant': {
const N = (S.match(/overline\{([\dc]+)\}/) || [])[1]; if (!N) return [];
const d = /par \$9\$/.test(S) ? 9 : 3, s = [...N].reduce((t, x) => t + (x === 'c' ? 0 : +x), 0), ok = (c, k) => (s + c) % k === 0, C9 = suite(10), max = /plus grand/.test(S);
return [
...(d === 9 ? [{ a: C9.filter((c) => ok(c, 3) && !ok(c, 9)).map(String), m: 'Avec ce chiffre, la somme est un multiple de $3$, mais pas de $9$ : le critère par $9$ est plus exigeant.' }]
: [{ a: C9.filter((c) => ok(c, 3) && C9.some((e) => ok(e, 3) && (max ? e > c : e < c))).map(String), m: `Avec ce chiffre, $N$ est bien divisible par $3$. Relis la question : est-ce le plus ${max ? 'grand' : 'petit'} chiffre possible ?` }]),
{ a: C9.filter((c) => !ok(c, 3)).map(String), m: `Remplace $c$ par ce chiffre et ajoute tous les chiffres de $N$ : la somme n'est pas un multiple de $${d}$.` }
];
}
case 'Quotient d\'une division euclidienne dans $\\mathbb{Z}$': {
const [a, b] = num(/euclidienne de \$(-?\d+)\$ par \$(\d+)\$/), f = Math.floor(a / b), r = a - b * f;
return [
{ a: String(f + 1), m: `Multiplie $${b}$ par ce nombre : le produit dépasse $${a}$. Le reste serait négatif, ce qui est interdit.` },
{ a: [f - 1, f - 2].map(String), m: `Multiplie $${b}$ par ce nombre et compare à $${a}$ : le reste serait trop grand, il doit être plus petit que $${b}$.` },
{ a: String(r), m: 'C\'est ce qu\'on trouve pour $r$, le reste. Relis la question : on demande $q$.' },
...(a < 0 ? [{ a: [-f, -f - 1].map(String), m: `Le nombre à diviser est négatif et $${b}$ est positif : quel est alors le signe du quotient ?` }] : [])
];
}
case 'Reste et congruence modulo $n$': {
const [a, n] = num(/tel que \$(-?\d+) \\equiv r \\pmod\{(\d+)\}/), r = mod(a, n), p = Math.abs(a) % n;
return [
...(a < 0 ? [{ a: v(p, 'r = '), m: `C'est le reste de $${-a}$. Pour $${a}$, on cherche le multiple de $${n}$ situé juste avant $${a}$, donc plus éloigné de zéro.` }, { a: String(-p), m: 'Un nombre négatif peut être congru au nombre de départ, mais il ne peut pas être un reste.' }] : []),
{ a: suite(n + 1).filter((x) => x !== r).flatMap((x) => v(x, 'r = ')), m: `Un reste doit être plus petit que $${n}$, et sa différence avec $${a}$ doit être un multiple de $${n}$. Contrôle ces deux points.` }
];
}
case 'Compatibilité des congruences avec les opérations': {
const [a, b, c, n] = num(/\$(\d+) \\times (\d+) \+ (\d+)\$ par \$(\d+)\$/), [x, y, z] = [a % n, b % n, c % n], bon = (x * y + z) % n;
return [
...(x * y + z >= n ? [{ a: String(x * y + z), m: `Tu as bien remplacé chaque nombre par son reste. Ce résultat dépasse encore $${n}$ : que faut-il faire ?` }] : []),
{ a: v(x * y % n), m: `C'est ce que donne le produit seul. As-tu ajouté le reste de $${c}$ ?` },
{ a: v((x + y + z) % n), m: 'C\'est la somme des trois restes. Entre les deux premiers nombres, le signe est $\\times$.' },
{ a: v(x * y * z % n), m: 'C\'est le produit des trois restes. Avant le dernier nombre, le signe est $+$.' },
{ a: suite(n).filter((k) => k !== bon).flatMap((k) => v(k)), m: `Refais le calcul avec les restes de $${a}$, $${b}$ et $${c}$ dans la division par $${n}$, puis réduis une dernière fois.` }
];
}
case 'Puissance et congruence': {
const { a, N, n } = puissance(q), x = a % n, bon = pm(a, N, n);
return [
{ a: v(x), m: `C'est le reste de $${a}$. Il faut encore l'élever à la puissance $${N}$, puis réduire.` },
...(x ** N >= n ? [{ a: String(x ** N), m: `La base est bien réduite. Ce nombre dépasse encore $${n}$ : ce n'est pas un reste.` }] : []),
{ a: [...v(x * N % n), String(x * N)], m: `C'est ce qu'on obtient en multipliant par $${N}$. Une puissance est un produit de $${N}$ facteurs égaux.` },
{ a: v((x + N) % n), m: `C'est ce qu'on obtient en ajoutant $${N}$ au reste de la base. Il faut calculer une puissance.` },
{ a: suite(n).filter((k) => k !== bon).flatMap((k) => v(k)), m: `Remplace $${a}$ par son reste modulo $${n}$, puis multiplie pas à pas, en réduisant à chaque fois.` }
];
}
case 'Reste d\'une expression en $n$': {
const [r, m] = num(/n \\equiv (\d+) \\pmod\{(\d+)\}/), t = (S.match(/euclidienne de \$([^$]*)\$/) || [])[1]; if (!t) return [];
const u = t.replace(/\s/g, ''), co = (re) => { const x = u.match(re); return x ? (/^[+-]?$/.test(x[1]) ? Number(x[1] + '1') : Number(x[1])) : 0; };
const a = co(/^(-?\d*)n\^2/), b = co(/n\^2([+-]\d*)n(?!\^)/), c = Number((u.match(/([+-]\d+)$/) || [])[1] || 0), V = a * r * r + b * r + c, bon = mod(V, m);
return [
...(V === bon ? [] : [{ a: String(V), m: `Tu as bien remplacé $n$ par son reste. Mais un reste n'est jamais négatif, et il est plus petit que $${m}$.` }]),
...(a === 1 ? [] : [{ a: String(mod((a * r) ** 2 + b * r + c, m)), m: 'L\'exposant ne porte que sur $n$, pas sur le nombre écrit devant. As-tu élevé $n$ au carré avant de multiplier ?' }]),
{ a: String(mod(a * 2 * r + b * r + c, m)), m: 'C\'est ce qu\'on obtient en doublant $n$. Mettre au carré, c\'est multiplier $n$ par lui-même.' },
{ a: suite(m).filter((k) => k !== bon).map(String), m: `Remplace $n$ par $${r}$ dans toute l'expression, puis divise le résultat par $${m}$.` }
];
}
case 'Reste d\'une grande puissance': case 'Petit théorème de Fermat': {
const { a, N, n } = puissance(q), l = cycle(a, n), d = l.length, bon = pm(a, N % d + d, n);
return [
{ a: v(pm(a, N % n, n)), m: `C'est ce qu'on obtient en réduisant l'exposant modulo $${n}$. L'exposant se réduit modulo la période des restes, pas modulo $${n}$.` },
{ a: v(a % n * (N % n) % n), m: `C'est ce qu'on obtient en multipliant $${a}$ par $${N}$. Une puissance n'est pas un produit par l'exposant.` },
{ a: v(a % n), m: `C'est le reste de $${a}$, donc de la première puissance. Cherche quand les restes se répètent.` },
{ a: suite(n).filter((k) => k !== bon && l.includes(k)).flatMap((k) => v(k)), m: 'Ce nombre fait bien partie des restes des puissances, mais à un autre rang. Refais la division de l\'exposant par la période.' },
{ a: suite(n).filter((k) => !l.includes(k)).flatMap((k) => v(k)), m: `Aucune puissance de $${a}$ n'a ce reste. Écris les restes un par un, en multipliant chaque fois par le reste de la base.` }
];
}
case 'Période des restes des puissances': {
const [a, m] = num(/\$(\d+)\^k \\equiv 1 \\pmod\{(\d+)\}/), d = cycle(a, m).length;
return [
{ a: '0', m: 'L\'énoncé demande un entier $k$ au moins égal à $1$.' },
...suite(2 * m).slice(1).filter((k) => k !== d).map((k) => ({ a: String(k), m: k % d ? `Le reste de $${a}^{${k}}$ dans la division par $${m}$ est $${pm(a, k, m)}$, et non $1$.` : `$${a}^{${k}}$ a bien pour reste $1$. Mais y a-t-il un exposant plus petit qui convient ?` }))
];
}
case 'Système de congruences': {
const [a, m, b, n] = num(/x \\equiv (\d+) \\pmod\{(\d+)\}\$ et \$x \\equiv (\d+) \\pmod\{(\d+)\}/), L = suite(2 * m * n), A = (x) => x % m === a, B = (x) => x % n === b, z = L.find((x) => A(x) && B(x));
return [
{ a: L.filter((x) => A(x) && B(x) && x !== z).map(String), m: 'Ce nombre vérifie les deux conditions, mais ce n\'est pas le plus petit entier naturel possible.' },
{ a: L.filter((x) => A(x) && !B(x)).map(String), m: `Ce nombre est bien congru à $${a}$ modulo $${m}$. Contrôle maintenant son reste dans la division par $${n}$.` },
{ a: L.filter((x) => !A(x) && B(x)).map(String), m: `Ce nombre est bien congru à $${b}$ modulo $${n}$. Contrôle maintenant son reste dans la division par $${m}$.` },
{ a: L.filter((x) => !A(x) && !B(x)).map(String), m: `Ce nombre ne vérifie aucune des deux conditions. Écris la liste $${b}$, $${b + n}$, $${b + 2 * n}$… et teste chaque nombre modulo $${m}$.` }
];
}
case 'Équation de congruence': case 'Résolution d\'équation modulaire': {
const [a, b, n] = num(/\$(\d+)x \\equiv (\d+) \\pmod\{(\d+)\}/), u = inverse(a, n), bon = u * b % n;
return suite(n).filter((x) => x !== bon).map((x) => ({ a: v(x, 'x \\equiv ', ` \\pmod{${n}}`), m: x === u ? `$${a} \\times ${x}$ a pour reste $1$ : c'est un inverse de $${a}$. Il reste à multiplier par $${b}$.` : x === a * b % n ? `C'est ce qu'on obtient en multipliant $${b}$ par $${a}$. Pour isoler $x$, on multiplie par un **inverse** de $${a}$.` : 'Remplace $x$ par ce nombre dans l\'équation, puis divise par le module : le reste n\'est pas celui du membre de droite.' }));
}
case 'Chiffre des unités d\'une grande puissance': {
const { a, N } = puissance(q, 1), l = cycle(a, 10), bon = l[(N - 1) % l.length];
return [
{ a: l.filter((x) => x !== bon).flatMap((x) => v(x)), m: `Ce chiffre fait partie du cycle des derniers chiffres, mais à une autre place. Que donne la division de $${N}$ par la longueur du cycle ?` },
{ a: suite(10).filter((x) => !l.includes(x)).flatMap((x) => v(x)), m: `Aucune puissance de $${a}$ ne se termine par ce chiffre. Calcule les derniers chiffres des premières puissances.` }
];
}
case 'Trouver l\'erreur : puissances et congruences':
return [{ a: ['1', '2', '3'].filter((x) => x !== String(q.answer)), m: 'Ce n\'est pas la première ligne fausse. Refais chaque ligne dans l\'ordre, à partir de l\'énoncé, sans te fier au résultat annoncé.' }];
case 'Corriger l\'erreur : puissances et congruences': {
const f = (S.match(/le reste est \$(\d+)\$/) || [])[1], [a, , n] = num(/division de \$(\d+)\^\{(\d+)\}\$ par \$(\d+)\$/);
return [...(f ? [{ a: f, m: 'C\'est le résultat du travail proposé, qui contient une erreur. Reprends le calcul depuis le début.' }] : []),
...(n ? [{ a: suite(n).filter((k) => String(k) !== q.answer).map(String), m: `Écris les restes de $${a}^1$, $${a}^2$, $${a}^3$… dans la division par $${n}$, en multipliant chaque fois par $${a}$.` }] : [])];
}
case 'Calcul de congruence':
return [{ a: '$2$', m: 'C\'est le reste de $3^2$. As-tu bien divisé l\'exposant $100$ par la période ?' }, { a: '$1$', m: 'Ce serait vrai si l\'exposant était un multiple de $6$. Effectue la division de $100$ par $6$.' }, { a: '$6$', m: 'C\'est le reste de $3^3$. Effectue la division de l\'exposant $100$ par la période, qui est $6$.' }];
case 'Carrés successifs modulo 17':
return [{ a: '$5$', m: 'C\'est le reste de la base, donc de $5^1$. Élève au carré plusieurs fois, en réduisant à chaque étape.' }, { a: '$16$', m: 'C\'est le reste de $5^8$. Combien de fois faut-il élever au carré pour atteindre l\'exposant $16$ ?' }, { a: '$0$', m: 'Un reste nul voudrait dire que $17$ divise $5^{16}$, qui n\'a que le facteur premier $5$.' }];
case 'Critère de divisibilité par congruence':
return [7, 9, 17].map((d) => ({ a: `$${d}$`, m: `Teste avec $n = 1$ : $A_1 = 4^2 - 1$ est-il un multiple de $${d}$ ?` }));
default: return [];
}
}
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_TX3(q) { return net(messages(q)); },
familles_TX3() {
const horloge = (n, s) => {
const P = (k, R) => [110 + R * Math.sin(2 * Math.PI * k / n), 90 - R * Math.cos(2 * Math.PI * k / n)];
return fig(`Horloge ronde à ${n} positions, numérotées de 0 à ${n - 1} dans le sens des aiguilles d'une montre, avec 0 en haut. L'aiguille est sur la position ${s}.`,
cercle(110, 90, 62, { c: C.gris, w: 1.6 }) + suite(n).map((k) => { const [x, y] = P(k, 77); return point(P(k, 62), k === s ? C.rouge : C.gris) + T(x, y + 5, k, { c: k === s ? C.rouge : C.encre, g: k === s ? 700 : 400 }); }).join('') + fleche([110, 90], P(s, 53), { c: C.rouge, w: 3 }));
};
const tabCode = (c) => tableau([['Chiffre', ...c.map((x) => (x === '?' ? '?' : `$${x}$`))], ['Coefficient', ...COEF.slice(0, c.length).map((x) => `$${x}$`), ...(c.length > 7 ? ['$1$'] : [])]]);
return {
1: [
() => {
const [n, s, k, e] = cherche(() => [rnd(5, 12), rnd(1, 11), rnd(14, 60), pick([1, -1])], ([a, b, c, g]) => b < a && tous([mod(b + g * c, a), mod(b - g * c, a), mod(g * c, a), b])), R = mod(s + e * k, n), av = e > 0;
return exo({
title: 'Tourner sur une horloge modulo n', skill: 'Lire une congruence sur une horloge',
statement: `Cette horloge a $${n}$ positions. L'aiguille est sur la position $${s}$. ${horloge(n, s)}On la fait ${av ? '**avancer**, dans le sens des aiguilles d\'une montre,' : '**reculer**, dans le sens inverse des aiguilles d\'une montre,'} de $${k}$ positions. Sur quelle position s'arrête-t-elle ?`, answer: String(R),
hint1: `Après combien de positions l'aiguille revient-elle à son point de départ ?`, hint2: `Des tours complets ne changent rien : $${eucl(k, n)}$.`,
solution: `On travaille modulo $${n}$, car $${n}$ positions font un tour complet.\n\nLe calcul est $${s} ${av ? '+' : '-'} ${k} = ${s + e * k}$, et $${eucl(s + e * k, n)}$. L'aiguille s'arrête sur la position $${R}$.`,
fautes: [{ a: String(mod(s - e * k, n)), m: `Tu as tourné dans l'autre sens. Relis l'énoncé : l'aiguille ${av ? 'avance' : 'recule'}.` }, { a: String(mod(e * k, n)), m: 'C\'est ce qu\'on obtient en partant de la position $0$. Regarde où est l\'aiguille au départ.' }, { a: String(s + e * k), m: 'Ce nombre n\'est pas une position de l\'horloge. Il reste à enlever, ou à ajouter, des tours complets.' }]
});
},
() => {
const n = rnd(5, 13), un = (t) => {
const a = rnd(20, 90), z = pick([-1, 1]) * rnd(2, 6), d = pick([-2, -1, 1, 2]);
if (t === 0) return [a, a - n * rnd(2, Math.floor(a / n) || 2)];
if (t === 1) return [a, a - n * (Math.ceil(a / n) + rnd(1, 3))];
if (t === 2) return [a, a - n * Math.abs(z) + d];
if (t === 3) return [a, a - n * (Math.ceil(a / n) + rnd(0, 2)) + d];
return [-a, a];
};
const L = cherche(() => { const t = melange([0, 1, 2, 3, 4]).slice(0, 4); return t.map(un); }, (l) => l.every(([a, b]) => a !== b && b !== 0) && tous(l.map(([a]) => Math.abs(a))) && l.some(([a, b]) => mod(a - b, n) === 0) && l.some(([a, b]) => mod(a - b, n)));
return multi({
titre: 'Congrus ou non congrus ?', competence: 'Reconnaître deux nombres congrus', sujet: 'Voici quatre congruences. Certaines sont vraies, d\'autres sont fausses.', question: 'Quelles congruences sont vraies ?',
propositions: L.map(([a, b]) => { const D = a - b; return { t: `$${cg(a, b, n)}$`, v: mod(D, n) === 0, p: `$${a} - ${par(b)} = ${D}$, et ${mod(D, n) ? `ce n'est pas un multiple de $${n}$` : `$${D} = ${n} \\times ${par(D / n)}$`}.` }; }),
indice: 'Deux nombres sont congrus modulo $n$ quand leur différence est un multiple de $n$.', indice2: `Pour chaque ligne, calcule la différence, puis divise-la par $${n}$. Avec un nombre négatif, soustraire revient à ajouter son opposé.`
});
},
() => {
const [J, k, e] = cherche(() => [rnd(0, 6), rnd(20, 200), pick([1, 1, -1])], ([, c]) => c % 7 && c !== 100 && tous([c, -c, c - 1, Math.floor(c / 7)].map((x) => mod(x, 7)))), j = (x) => cap(JOURS[mod(J + e * x, 7)]), av = e > 0, r = k % 7;
return qcm({
title: 'Quel jour de la semaine ?', skill: 'Utiliser une congruence modulo 7',
statement: `Aujourd'hui, nous sommes un ${JOURS[J]}. Quel jour de la semaine ${av ? `serons-nous dans $${k}$ jours` : `étions-nous il y a $${k}$ jours`} ?`,
bon: j(k), faux: [[j(-k), av ? 'On compte vers l\'avenir : à partir d\'aujourd\'hui, on avance dans la semaine.' : 'On compte vers le passé : à partir d\'aujourd\'hui, on recule dans la semaine.'], [j(k - 1), av ? 'As-tu compté aujourd\'hui comme le premier jour ? Dans $1$ jour, c\'est demain : aujourd\'hui compte pour $0$.' : 'As-tu compté aujourd\'hui comme le premier jour ? Il y a $1$ jour, c\'était hier : aujourd\'hui compte pour $0$.'], [j(Math.floor(k / 7)), `C'est ce qu'on obtient avec le quotient de $${k}$ par $7$. Il donne un nombre de semaines, qui ne change pas le jour.`]],
hint1: 'Au bout de combien de jours retrouve-t-on le même jour de la semaine ?', hint2: `$${eucl(k, 7)}$.`,
solution: `Les jours se répètent tous les $7$ jours : on travaille modulo $7$.\n\n$${eucl(k, 7)}$, donc $${cg(k, r, 7)}$. ${av ? 'On avance' : 'On recule'} seulement de $${r}$ ${r > 1 ? 'jours' : 'jour'} à partir de ${JOURS[J]} : c'est un **${j(k).toLowerCase()}**.`
});
},
() => {
const [a, b] = cherche(() => [pick([-1, -1, 1]) * rnd(20, 150), rnd(5, 12)], ([x, y]) => { const r = mod(x, y); return r && 2 * r !== y && Math.abs(x) > y; }), r = mod(a, b), f = (a - r) / b, e = (Q, R) => `$${a} = ${b} \\times ${par(Q)} ${plus(R)}$`, neg = a < 0;
return qcm({
title: 'Reconnaître une division euclidienne', skill: 'Connaître la condition sur le reste',
statement: `Quelle égalité est la division euclidienne de $${a}$ par $${b}$ ?`, bon: e(f, r),
faux: melange([[e(f + 1, r - b), 'Cette égalité est juste, mais regarde le nombre ajouté à la fin : un reste peut-il être négatif ?'], [e(f - 1, r + b), `Cette égalité est juste, mais regarde le nombre ajouté à la fin : un reste doit être plus petit que $${b}$.`], [neg ? e(f + 1, b - r) : e(f, b - r), 'Effectue le calcul de droite : il ne redonne pas le nombre de départ.']]),
hint1: 'Une division euclidienne demande une égalité juste, et une condition sur le reste.', hint2: `Le reste est compris entre $0$ et $${b - 1}$. Vérifie ensuite chaque égalité qui respecte cette condition.`,
solution: `Le multiple de $${b}$ situé juste avant $${a}$ est $${b} \\times ${par(f)} = ${b * f}$.\n\nDonc $${a} = ${b} \\times ${par(f)} + ${r}$, avec $0 \\le ${r} < ${b}$.`
});
},
() => {
const [n, r, M, e] = cherche(() => [rnd(6, 15), rnd(1, 14), pick([rnd(100, 900), -rnd(50, 200)]), pick([1, -1])], ([a, b, m]) => b < a && mod(m, a) !== b && mod(m, a) && mod(m + b, a)), up = e > 0;
let x = M + e; while (mod(x, n) !== r) x += e;
const p = M - mod(M, n);
return exo({
title: 'Le premier entier congru après une borne', skill: 'Écrire les entiers congrus à un nombre donné',
statement: `Quel est le plus ${up ? 'petit' : 'grand'} entier strictement ${up ? 'supérieur' : 'inférieur'} à $${M}$ qui soit congru à $${r}$ modulo $${n}$ ?${ENTIER}`, answer: String(x),
hint1: `Les entiers cherchés s'écrivent $${r} + ${n}k$, avec $k$ entier : ils sont espacés de $${n}$.`, hint2: `$${p}$ est un multiple de $${n}$ proche de $${M}$. Quel entier voisin est congru à $${r}$ ?`,
solution: `$${p} = ${n} \\times ${par(p / n)}$ est un multiple de $${n}$, donc $${p} + ${r} = ${p + r}$ est congru à $${r}$ modulo $${n}$. Les autres s'obtiennent en ajoutant ou en retirant $${n}$.\n\nAutour de $${M}$, on trouve $${Math.min(x, x - e * n)}$ et $${Math.max(x, x - e * n)}$. L'entier cherché est $${x}$.`,
fautes: [{ a: String(x - e * n), m: `Cet entier est bien congru à $${r}$ modulo $${n}$. Compare-le à $${M}$ : est-il du bon côté ?` }, { a: String(x + e * n), m: `Cet entier est bien congru à $${r}$ modulo $${n}$, mais il y en a un plus proche de $${M}$ du même côté.` }, { a: String(M + r), m: `Tu as ajouté $${r}$ à $${M}$. Cela ne marcherait que si $${M}$ était un multiple de $${n}$.` }, { a: String(p + (up ? n : 0)), m: `C'est un multiple de $${n}$ : son reste est $0$, et non $${r}$.` }]
});
},
() => {
const [a, b] = cherche(() => [rnd(10, 90), pick([-1, 1]) * rnd(3, 60)], ([x, y]) => x - y >= 12 && (x - y) % (x + y) && [2, 3, 5].some((p) => (x - y) % p === 0)), D = a - b, dv = suite(D).filter((k) => k > 1 && D % k === 0);
return exo({
title: 'Le plus grand module possible', skill: 'Relier congruence et différence',
statement: `Quel est le plus grand entier naturel $n$ tel que $${a} \\equiv ${b} \\pmod{n}$ ?${ENTIER}`, answer: String(D),
hint1: 'Traduis la congruence par une divisibilité : que doit diviser $n$ ?', hint2: `$n$ doit diviser $${a} - ${par(b)}$.`,
solution: `$${a} \\equiv ${b} \\pmod{n}$ signifie que $n$ divise $${a} - ${par(b)} = ${D}$.\n\nLe plus grand diviseur positif de $${D}$ est $${D}$ lui-même.`,
fautes: [{ a: dv.map(String), m: `La congruence est vraie avec ce module, car il divise la différence des deux nombres. Mais un module plus grand convient.` }, { a: String(Math.abs(a + b)), m: 'C\'est ce qu\'on obtient en ajoutant les deux nombres, ou en oubliant un signe. Une congruence porte sur leur différence.' }]
});
}
],
2: [
() => {
const c = cherche(() => suite(7).map(() => rnd(1, 9)), (l) => { const s = somme(l), b = l.reduce((x, y) => x + y); return s % 5 && l.join('') !== '4012345' && mod(b + 3 * s, 5) === 0; }), s = somme(c), k = mod(-s, 10);
return exo({
title: 'Calculer la clé d\'un code-barres', skill: 'Calculer une clé de contrôle modulo 10',
statement: `Un code-barres court a $7$ chiffres, suivis d'une clé. On multiplie chaque chiffre par son coefficient, on ajoute les $7$ produits, puis on ajoute la clé : le total doit être un multiple de $10$.\n\n${tabCode(c)}\n\nQuelle est la clé de ce code ?\n\n*Saisir un chiffre.*`, answer: String(k),
hint1: 'Commence par la somme des sept produits.', hint2: `Cette somme vaut $${s}$. Que faut-il ajouter pour atteindre un multiple de $10$ ?`,
solution: `La somme des produits est\n$$${c.map((x, i) => x * COEF[i]).join(' + ')} = ${s}$$\n\nLe multiple de $10$ suivant est $${s + k}$, et $${s + k} - ${s} = ${k}$ : la clé est $${k}$.`,
fautes: [{ a: String(mod(s, 10)), m: 'C\'est le reste de la somme dans la division par $10$. La clé **complète** la somme pour atteindre un multiple de $10$.' }, { a: [String(mod(-c.reduce((x, y) => x + y), 10)), String(mod(-somme(c, [1, 3, 1, 3, 1, 3, 1]), 10))], m: 'Vérifie les coefficients : le premier chiffre est multiplié par $3$, le deuxième par $1$, et ainsi de suite.' }]
});
},
() => {
const [a, b, d] = cherche(() => [rnd(2, 5), rnd(-20, 30, [0]), rnd(-9, 9, [0])], ([x, y, z]) => { const D = Math.abs(y - x * z); return D >= 5 && D <= 40 && D !== Math.abs(y) && D % (y - z) && D % (y + x * z) && Math.abs(y - z) !== Math.abs(y + x * z); }), D = Math.abs(b - a * d), A = poly([a, b], 'n'), B = poly([1, d], 'n');
const n0 = suite(3 * D).find((x) => x > 9 && mod(x + d, D) === 0);
return exo({
title: 'Un diviseur de deux expressions', skill: 'Utiliser une combinaison d\'entiers',
statement: `Soit $n$ un entier. Un entier naturel $d$ divise à la fois $${A}$ et $${B}$. Quelle est la plus grande valeur possible de $d$, quand on peut choisir $n$ ?${ENTIER}`, answer: String(D),
hint1: 'Cherche une combinaison des deux expressions dans laquelle $n$ disparaît.', hint2: `Calcule $(${A}) - ${a}(${B})$.`,
solution: `$d$ divise la combinaison suivante, où $n$ disparaît :\n\n$$(${A}) - ${a}(${B}) = ${b - a * d}$$\n\nDonc $d$ est au plus égal à $${D}$.\n\nCette valeur est possible : pour $n = ${n0}$, on obtient $${a * n0 + b} = ${D} \\times ${par((a * n0 + b) / D)}$ et $${n0 + d} = ${D} \\times ${(n0 + d) / D}$. La plus grande valeur est $${D}$.`,
fautes: [{ a: String(Math.abs(b - d)), m: `C'est la différence des deux constantes. Dans $(${A}) - (${B})$, il reste encore des $n$ : multiplie d'abord la deuxième expression.` }, { a: String(Math.abs(b + a * d)), m: 'Vérifie les signes : quand on soustrait une parenthèse, tous ses termes changent de signe.' }, { a: suite(D).filter((k) => k && D % k === 0).map(String), m: 'Ce nombre peut diviser les deux expressions, mais un nombre plus grand le peut aussi.' }]
});
},
() => {
const n = pick([6, 8, 9, 10, 12, 14, 15]), dv = suite(n).filter((k) => k > 1 && n % k === 0), H = `$${cg('a', 'b', n)}$`, si = (x, y) => `Si ${x}, alors ${y}.`;
const k = pick(suite(13).filter((x) => x > 1 && pgcd(x, n) === 1 && x < n)), c = pick(dv), h = n / c, m = pick(dv), t = rnd(3, 9), e = pick([2, 3]);
const x0 = cherche(() => pick(suite(5)), (x) => pm(2, x, n) !== pm(2, x + n, n)), [y, z] = cherche(() => [rnd(0, n - 1), rnd(0, n - 1)], ([u, w]) => u < w && (w * w - u * u) % n === 0);
const p = pick(dv), J = [
[si(H, `$${cg(`a^${e}`, `b^${e}`, n)}$`), true, 'On peut élever une congruence à une puissance.'],
[si(H, `$${cg(`${t}a`, `${t}b`, n)}$`), true, `On peut multiplier les deux membres par $${t}$.`],
[si(H, `$${cg('a', 'b', m)}$`), true, `$${n}$ divise $a - b$ et $${m}$ divise $${n}$, donc $${m}$ divise $a - b$.`],
[si(`$${cg(`${k}a`, `${k}b`, n)}$`, H), true, `$${k} \\times ${inverse(k, n)} = ${k * inverse(k, n)} \\equiv 1 \\pmod{${n}}$, donc $${k}$ a un inverse. On multiplie les deux membres par cet inverse.`],
[si(`$${cg(`${c}a`, `${c}b`, n)}$`, H), false, `Avec $a = ${h}$ et $b = 0$ : $${c} \\times ${h} = ${n}$ est congru à $0$, mais $${h}$ ne l'est pas.`],
[si(H, `$${cg('2^a', '2^b', n)}$`), false, `Avec $a = ${x0}$ et $b = ${x0 + n}$, les puissances ont pour restes $${pm(2, x0, n)}$ et $${pm(2, x0 + n, n)}$.`],
[si(`$${cg('a^2', 'b^2', n)}$`, H), false, `Avec $a = ${y}$ et $b = ${z}$ : $${z * z} - ${y * y} = ${z * z - y * y}$ est un multiple de $${n}$, mais pas $${z} - ${y} = ${z - y}$.`],
[si(H, `$${cg('a', 'b', 2 * n)}$`), false, `Avec $a = ${n}$ et $b = 0$ : $${n}$ n'est pas un multiple de $${2 * n}$.`],
[si(`$${cg('ab', '0', n)}$`, `$a$ ou $b$ est congru à $0$ modulo $${n}$`), false, `$${p} \\times ${n / p} = ${n}$, mais ni $${p}$ ni $${n / p}$ n'est un multiple de $${n}$.`]];
const V = tire(J.slice(0, 4), pick([1, 2, 2, 3])), F = tire(J.slice(4), 4 - V.length);
return multi({
titre: 'Règles permises ou interdites', competence: 'Connaître les règles de calcul sur les congruences', sujet: `$a$ et $b$ désignent des entiers naturels.`, question: 'Quelles affirmations sont vraies pour tous les entiers naturels $a$ et $b$ ?',
propositions: melange([...V, ...F]).map(([t2, w, p2]) => ({ t: t2, v: w, p: p2 })),
indice: 'Ajouter, multiplier, élever à une puissance : permis. Pour tout le reste, essaie de petits nombres.', indice2: `Teste avec $b = 0$, puis avec deux nombres qui diffèrent de $${n}$. Un seul contre-exemple suffit pour écarter une affirmation.`
});
},
() => {
const c = cherche(() => { const l = pick([4, 6]); return suite(l).map(() => rnd(1, 9)); }, (l) => { const s = l.reduceRight((t, x, i) => t + ((l.length - 1 - i) % 2 ? -x : x), 0), b = l.reduce((t, x) => t + x, 0); return s % 11 && tous([s, -s, b].map((x) => mod(x, 11))) && !['583236', '918082'].includes(l.join('')); });
const d = [...c].reverse(), s = d.reduce((t, x, i) => t + (i % 2 ? -x : x), 0), r = mod(s, 11), N = Number(c.join('')), b = c.reduce((t, x) => t + x, 0);
return exo({
title: 'Le reste par 11, sans poser la division', skill: 'Utiliser la somme alternée des chiffres',
statement: `À l'aide de la somme alternée des chiffres, déterminer le reste de la division euclidienne de $${nb(N)}$ par $11$.${ENTIER}`, answer: String(r),
hint1: 'Comme $10 \\equiv -1 \\pmod{11}$, on alterne les signes $+$ et $-$. Par quel chiffre faut-il commencer ?', hint2: `On part des unités : $${d.slice(0, 3).map((x, i) => (i ? (i % 2 ? '- ' : '+ ') : '') + x).join(' ')}$, et ainsi de suite.`,
solution: `En partant des unités : $${d.map((x, i) => (i ? (i % 2 ? '- ' : '+ ') : '') + x).join(' ')} = ${s}$.\n\n${s === r ? `Ce nombre est compris entre $0$ et $10$ : le reste est $${r}$.` : `Or $${cg(s, r, 11)}$ : le reste est $${r}$.`}`,
fautes: [{ a: String(mod(-s, 11)), m: 'C\'est ce qu\'on obtient en commençant par le chiffre de gauche, ou en perdant un signe. Le signe $+$ est pour le chiffre des unités.' }, { a: [...new Set([mod(b, 11), b])].map(String), m: 'C\'est ce que donne la somme des chiffres, utile pour $3$ et pour $9$. Pour $11$, les signes alternent.' }].concat(s < 0 || s > 10 ? [{ a: String(s), m: 'La somme alternée est bien calculée. Mais un reste n\'est jamais négatif, et il est plus petit que $11$.' }] : [])
});
}
],
3: [
() => {
const [m, b, c, N] = cherche(() => [pick([5, 6, 7, 8, 9, 10, 11]), rnd(0, 6), rnd(1, 9), rnd(40, 200)], ([p, x, y, M]) => { const z = suite(p).filter((k) => (k * k + x * k + y) % p === 0); return z.length > 1 && M % p && z.some((k) => k >= M % p) && z.some((k) => k < M % p) && z.length * Math.floor(M / p) + z.filter((k) => k < M % p).length !== p; });
const z = suite(m).filter((k) => (k * k + b * k + c) % m === 0), Q = Math.floor(N / m), e = N % m, x = z.filter((k) => k < e).length, R = z.length * Q + x, ex = `n*n${b ? ` + ${b > 1 ? b + '*' : ''}n` : ''} + ${c}`;
return exo({
title: 'Un programme qui compte des multiples', skill: 'Lire un programme et utiliser une table de congruences',
statement: `Voici un programme en Python.\n\n${programme(['total = 0', `for n in range(${N}):`, `    if (${ex}) % ${m} == 0:`, '        total = total + 1', 'print(total)'], 'python')}\n\nQuel nombre affiche-t-il ?${ENTIER}`, answer: String(R),
hint1: `Le résultat du test ne dépend que du reste de $n$ modulo $${m}$. Pour quels restes est-il vrai ?`, hint2: `Dresse la table de $${poly([1, b, c], 'n')}$ modulo $${m}$, puis utilise $${eucl(N, m)}$.`,
solution: `Table modulo $${m}$ :\n\n${tableau([['$n \\equiv$', ...suite(m).map((k) => `$${k}$`)], ['Valeur', ...suite(m).map((k) => `$${(k * k + b * k + c) % m}$`)]])}\n\nLe test est vrai pour ${z.length > 1 ? `$${z.length}$ restes` : 'un seul reste'} : ${z.map((k) => `$${k}$`).join(', ')}.\n\nLa boucle va de $0$ à $${N - 1}$, soit $${N}$ valeurs, et $${eucl(N, m)}$. Les $${Q}$ paquets complets donnent $${z.length} \\times ${Q} = ${z.length * Q}$ succès. Les $${e}$ dernières valeurs ont pour restes ${suite(e).map((k) => `$${k}$`).join(', ').replace(/, ([^,]*)$/, ' et $1')} : elles en donnent $${x}$ de plus.\n\nLe programme affiche $${R}$.`.replace('Les $1$ dernières valeurs ont pour restes $0$ : elles en donnent', 'La dernière valeur a pour reste $0$ : elle en donne'),
fautes: [{ a: String(z.length * Q), m: `C'est le compte sur les paquets complets de $${m}$ valeurs. Il reste des valeurs de $n$ à examiner à la fin.` }, { a: String(z.length * (Q + 1)), m: `Tu as compté un paquet complet de trop : les dernières valeurs de $n$ n'atteignent pas tous les restes modulo $${m}$.` }, { a: [String(Q), String(Q + 1)], m: `C'est à peu près le nombre de paquets de $${m}$ valeurs. Combien de fois le test est-il vrai dans chaque paquet ?` }, { a: String(z.length), m: `C'est le nombre de succès sur un seul paquet de $${m}$ valeurs. La boucle en parcourt plusieurs.` }]
});
},
() => {
const [f, m] = pick([['n^2', 6], ['n^2', 9], ['n^2', 11], ['n^2', 12], ['n^2', 13], ['n^3', 7], ['n^3', 9], ['n^3', 13], ['n^2 + n', 5], ['n^2 + n', 7], ['n^2 + n', 9], ['n^2 + n', 11], ['n^2 + n', 8]]), g = (k) => (f === 'n^2' ? k * k : f === 'n^3' ? k ** 3 : k * k + k) % m, A = suite(m).map(g);
const L = cherche(() => tire(suite(m).slice(1), 4), (l) => { const x = l.filter((k) => A.includes(k)).length; return x > 0 && x < 4; }).sort((a, b) => a - b);
return multi({
titre: 'Restes possibles d\'une expression', competence: 'Dresser une table de congruences', sujet: `On divise $${f}$ par $${m}$, pour tous les entiers $n$ possibles.`, question: 'Quels nombres sont des restes possibles ?',
propositions: L.map((k) => ({ t: `$${k}$`, v: A.includes(k), p: A.includes(k) ? `On obtient ce reste pour $n = ${A.indexOf(k)}$ : $${f.replace(/n/g, A.indexOf(k))} = ${f === 'n^2' ? A.indexOf(k) ** 2 : f === 'n^3' ? A.indexOf(k) ** 3 : A.indexOf(k) ** 2 + A.indexOf(k)}$, de reste $${k}$.` : `On teste $n = 0, 1, \\ldots, ${m - 1}$ : on ne trouve que ${suite(m).filter((r) => A.includes(r)).map((r) => `$${r}$`).join(', ')}.` })),
indice: `Le reste de $${f}$ ne dépend que du reste de $n$ modulo $${m}$ : combien de cas faut-il tester ?`, indice2: `Pour $n = 0, 1, 2, 3$, les restes sont $${A.slice(0, 4).join('$, $')}$. Continue jusqu'à $n = ${m - 1}$.`
});
},
() => {
const [m, u, s, a] = cherche(() => [pick([5, 7, 9, 11, 13, 17]), rnd(2, 5), rnd(1, 3), rnd(2, 12)], ([p, x, , y]) => x < p && y < p - 1 && !(p === 7 && x === 2) && !(p === 13 && x === 3)), A = u + m * s, b = m - a;
return ordre({
titre: 'Une divisibilité pour tout n, dans l\'ordre', competence: 'Rédiger une démonstration avec des congruences',
sujet: `On veut démontrer que, pour tout entier naturel $n$, $${a} \\times ${A}^n + ${b} \\times ${u}^n$ est divisible par $${m}$. Les étapes sont mélangées.`,
etapes: [`$${A} - ${u} = ${m * s}$ est un multiple de $${m}$, donc $${cg(A, u, m)}$.`, `On élève à la puissance $n$ les deux membres de cette congruence : $${cg(`${A}^n`, `${u}^n`, m)}$.`, `On multiplie par $${a}$ ces deux puissances : $${cg(`${a} \\times ${A}^n`, `${a} \\times ${u}^n`, m)}$.`, `On ajoute $${b} \\times ${u}^n$ aux deux membres. Le membre de droite devient $${a} \\times ${u}^n + ${b} \\times ${u}^n$.`, `Ce membre de droite est égal à $${m} \\times ${u}^n$, un multiple de $${m}$ : la divisibilité est démontrée.`],
retenir: 'On rend les bases identiques grâce à une congruence, puis on met la puissance en facteur.', indice: 'La démonstration commence par comparer les deux bases.', redaction: true
});
},
() => {
const [d, mo, nom] = pick([[14, 6, 'le 14 juillet'], [25, 11, 'le 25 décembre'], [11, 10, 'le 11 novembre'], [1, 4, 'le 1er mai'], [21, 5, 'le 21 juin'], [1, 8, 'le 1er septembre'], [31, 9, 'le 31 octobre']]), bis = (y) => y % 4 === 0;
const [Y, g] = cherche(() => [rnd(2025, 2034), rnd(3, 9)], ([y, k]) => { const l = suite(k).filter((i) => bis(y + i + 1)).length; return tous([0, k, k + l, 2 * k, -k - l].map((x) => mod(x, 7))); }), J = new Date(Date.UTC(Y, mo, d)).getUTCDay(), B = suite(g).map((i) => Y + i + 1).filter(bis), t = g + B.length, j = (x) => cap(JOURS[mod(J + x, 7)]);
return qcm({
title: 'La même date, quelques années plus tard', skill: 'Modéliser un calendrier avec des congruences',
statement: `En $${Y}$, ${nom} tombe un ${JOURS[J]}. Quel jour de la semaine cette date tombera-t-elle en $${Y + g}$ ?\n\nUne année a $365$ jours, ou $366$ si elle est bissextile. Entre $2024$ et $2044$, les années bissextiles sont celles dont le numéro est un multiple de $4$.`,
bon: j(t), faux: melange([[j(g), 'C\'est ce qu\'on obtient si toutes les années ont $365$ jours. Y a-t-il un 29 février entre les deux dates ?'], [j(0), 'Le jour ne reste pas le même d\'une année à la suivante : $365$ n\'est pas un multiple de $7$.'], [j(-t), 'Vérifie le sens du décalage : une année plus tard, on avance dans la semaine.'], [j(2 * g), 'C\'est ce qu\'on obtient en décalant de $2$ jours chaque année. Quel est le reste de $365$ dans la division par $7$ ?']]),
hint1: 'De combien de jours avance-t-on dans la semaine en une année ordinaire ? Et en une année bissextile ?', hint2: '$365 = 7 \\times 52 + 1$ et $366 = 7 \\times 52 + 2$. Compte les 29 février situés entre les deux dates.',
solution: `$365 \\equiv 1 \\pmod{7}$ : chaque année décale d'un jour. Un 29 février ajoute un jour de plus.\n\nIl y a $${g}$ années entre les deux dates, et ${['', 'un', 'deux', 'trois', 'quatre', 'cinq'][B.length]} 29 février (${B.map((y) => `$${y}$`).join(', ')}). Le décalage est $${g} + ${B.length} = ${t}$ jours${t > 6 ? `, et $${cg(t, t % 7, 7)}$` : ''}.\n\nÀ partir de ${JOURS[J]}, on avance de $${t % 7}$ ${t % 7 > 1 ? 'jours' : 'jour'} : c'est un **${j(t).toLowerCase()}**.`
});
}
],
4: [
() => {
const [a, b, x] = cherche(() => [pick([3, 5, 9, 11, 15, 17, 19]), rnd(2, 24), rnd(2, 25)], ([p, k, z]) => { const y = (p * z + k) % 26, u = inverse(p, 26); return !(p === 5 && k === 8) && p !== z && y > 1 && tous([z, y, mod(y - k, 26), mod(p * y + k, 26), mod(u * y - k, 26)]); }), y = (a * x + b) % 26, u = inverse(a, 26), let1 = (k) => String.fromCharCode(65 + k), w = mod(y - b, 26);
return exo({
title: 'Déchiffrer une lettre', skill: 'Inverser un chiffrement affine',
statement: `Les lettres ont un rang, de A $= 0$ à Z $= 25$. Pour chiffrer une lettre de rang $x$, on calcule le reste $y$ de $${a}x + ${b}$ dans la division par $26$, puis on écrit la lettre de rang $y$.\n\nOn reçoit la lettre ${let1(y)}, de rang $${y}$. Quel est le rang $x$ de la lettre d'origine ?${ENTIER}`, answer: String(x),
hint1: `Le nombre $${a}x + ${b}$ est congru à $${y}$ modulo $26$. Commence par isoler $${a}x$.`, hint2: `$${a} \\times ${u} = ${a * u} \\equiv 1 \\pmod{26}$ : multiplier par $${u}$ remplace la division par $${a}$.`,
solution: `Il faut résoudre :\n\n$$${cg(`${a}x + ${b}`, y, 26)}$$\n\nOn enlève $${b}$, ce qui donne $${cg(`${a}x`, y - b, 26)}$${w === y - b ? '' : `, c'est-à-dire $${cg(`${a}x`, w, 26)}$`}.\n\nOr $${a} \\times ${u} = ${a * u}$, de reste $1$, donc $${u}$ est un inverse de $${a}$. On multiplie par $${u}$ :\n\n$$${cg('x', `${u} \\times ${w}`, 26)}$$\n\n$${u} \\times ${w} = ${u * w}$ a pour reste $${x}$ : la lettre d'origine est ${let1(x)}, de rang $${x}$.\n\nOn contrôle : $${a} \\times ${x} + ${b} = ${a * x + b}$, de reste $${y}$.`,
fautes: [{ a: String(w), m: `Tu as bien enlevé le nombre ajouté. C'est la valeur de $${a}x$ modulo $26$ : il reste à trouver $x$.` }, { a: String(mod(a * y + b, 26)), m: 'Tu as chiffré la lettre reçue une deuxième fois. Il faut faire le chemin inverse.' }, { a: String(mod(u * y - b, 26)), m: `L'ordre compte : pour chiffrer, on multiplie puis on ajoute. Pour revenir en arrière, on enlève d'abord le nombre ajouté.` }, { a: String(y), m: 'C\'est le rang de la lettre reçue. On demande celui de la lettre d\'origine.' }]
});
},
() => {
const cas = pick([0, 1, 2, 3, 4, 5, 6, 0, 2, 3, 4]), [a, n, b] = cherche(() => (cas > 1 ? [cas * rnd(1, 7), cas * rnd(2, 9), cas * rnd(1, 7)] : [rnd(3, 20), rnd(8, 24), rnd(1, 20)]), ([x, m, y]) => { const g = pgcd(x, m); return x > 2 && x <= 24 && m >= 8 && m <= 24 && x < m && y < m && x !== y && (cas ? g === cas && y % g === 0 : g > 1 && y % g); }), g = pgcd(a, n), S = suite(n).filter((x) => a * x % n === b), R = S.length, h = n / g;
return exo({
title: 'Combien de solutions modulo n ?', skill: 'Résoudre une équation de congruence sans inverse',
statement: `Combien d'entiers $x$ compris entre $0$ et $${n - 1}$ vérifient $${cg(`${a}x`, b, n)}$ ?${ENTIER}`, answer: String(R),
hint1: `$${a}$ et $${n}$ ont-ils un diviseur commun autre que $1$ ? Que devient l'équation $${a}x = ${b} + ${n}k$ ?`, hint2: `Le plus grand diviseur commun à $${a}$ et $${n}$ est $${g}$. Est-il aussi un diviseur de $${b}$ ?`,
solution: R === 1 ? `$${a}$ et $${n}$ sont premiers entre eux : $${a}$ a un inverse modulo $${n}$, car $${a} \\times ${inverse(a, n)} = ${a * inverse(a, n)} \\equiv 1$.\n\nEn multipliant par $${inverse(a, n)}$ : $${cg('x', S[0], n)}$. Il y a une seule solution entre $0$ et $${n - 1}$, donc la réponse est $1$.`
: `L'équation signifie qu'il existe un entier $k$ tel que $${a}x = ${b} + ${n}k$.\n\n` + (R ? `On divise **les trois nombres** par $${g}$, ce qui donne $${a / g === 1 ? '' : a / g}x = ${b / g} + ${h === 1 ? '' : h}k$, donc $${cg(`${a / g === 1 ? '' : a / g}x`, b / g, h)}$.\n\nModulo $${h}$, la seule solution est $${S[0]}$. Entre $0$ et $${n - 1}$, cela donne $${R}$ solutions : ${S.map((x) => `$${x}$`).join(', ')}.` : `$${g}$ divise $${a}$ et $${n}$, donc il diviserait aussi $${a}x - ${n}k = ${b}$. C'est faux : il n'y a aucune solution, la réponse est $0$.`),
fautes: [...(R === 1 ? [] : [{ a: '1', m: `$${a}$ et $${n}$ ont un diviseur commun : la règle « une seule solution », qui demande un inverse de $${a}$, ne s'applique pas. Fais la table.` }]), ...(R ? [{ a: '0', m: `Calcule les multiples de $${a}$ un par un : l'un d'eux a pour reste $${b}$ dans la division par $${n}$.` }] : []), { a: suite(n).filter((x) => x > 1 && x !== R).map(String), m: `Dresse la table des restes de $${a}x$ modulo $${n}$, pour $x = 0, 1, 2$… Avec quelle période ces restes se répètent-ils ?` }]
});
},
() => {
const [M, L] = pick([[[4, 5, 6], 60], [[6, 8, 9], 72], [[5, 6, 8], 120], [[6, 9, 10], 90], [[4, 7, 8], 56], [[5, 6, 9], 90], [[6, 8, 10], 120]]), e = pick([-1, -1, 1]), d = cherche(() => rnd(1, 3), (x) => 2 * x % M[0]), k = cherche(() => rnd(2, 8), (x) => x * L > 110 && x * L < 520), N = L * k + e * d, lo = 10 * Math.floor((N - rnd(10, 40)) / 10), hi = lo + 50;
const [qui, verbe, ou] = pick([['figurants', 'se placent', 'une scène de film'], ['coureurs', 'se placent', 'le départ d\'une course'], ['spectateurs', 's\'assoient', 'un concert'], ['choristes', 'se rangent', 'un grand concert']]), P = prenom();
return exo({
title: 'Trouver l\'effectif d\'un groupe', skill: 'Traduire un problème par plusieurs congruences',
statement: `Pour ${ou}, ${P.nom} compte des ${qui} qui ${verbe} en rangées égales.\n\n${M.map((m) => `- Par rangées de $${m}$, il en reste $${mod(N, m)}$.`).join('\n')}\n\nIl y a entre $${lo}$ et $${hi}$ ${qui}. Combien sont-ils exactement ?${ENTIER}`, answer: String(N),
hint1: e > 0 ? 'Compare les trois restes. Que se passe-t-il si on enlève quelques personnes ?' : 'Compare chaque reste à la taille de la rangée. Combien de personnes manque-t-il pour compléter la dernière rangée ?', hint2: `En notant $N$ l'effectif, $N ${e > 0 ? '-' : '+'} ${d}$ est un multiple de $${M[0]}$, de $${M[1]}$ et de $${M[2]}$.`,
solution: (e > 0 ? `Le reste est toujours $${d}$ : $N - ${d}$ est un multiple de $${M[0]}$, de $${M[1]}$ et de $${M[2]}$.` : `Il manque toujours $${d}$ ${d > 1 ? 'personnes' : 'personne'} pour compléter la dernière rangée. Donc $${M.map((m) => `N \\equiv -${d} \\pmod{${m}}`).join('$, $')}$ : $N + ${d}$ est un multiple des trois nombres.`) + `\n\nLe plus petit multiple commun à $${M[0]}$, $${M[1]}$ et $${M[2]}$ est $${L}$. Le multiple de $${L}$ qui convient est $${L} \\times ${k} = ${L * k}$.\n\nDonc $N = ${L * k} ${e > 0 ? '+' : '-'} ${d} = ${N}$, bien compris entre $${lo}$ et $${hi}$.`,
fautes: [{ a: String(L * k), m: `Ce nombre est un multiple de $${M[0]}$, de $${M[1]}$ et de $${M[2]}$ : il ne resterait personne. Tiens compte des restes.` }, { a: String(L * k - e * d), m: 'Contrôle avec la première ligne de l\'énoncé : le reste obtenu n\'est pas le bon. Faut-il ajouter ou retirer ?' }, { a: suite(hi - lo + 1).map((i) => lo + i).filter((x) => x !== N && mod(x, M[0]) === mod(N, M[0])).map(String), m: `La condition sur les rangées de $${M[0]}$ est vérifiée. Contrôle maintenant les deux autres.` }]
});
},
() => {
const [a, m, c, N] = cherche(() => [rnd(2, 10), pick([7, 9, 11, 13]), rnd(1, 12), rnd(50, 200)], ([x, p, y, M]) => { if (x >= p || y >= p || pgcd(x, p) > 1) return false; const l = cycle(x, p), i = l.indexOf(p - y) + 1; return l.length > 2 && i > 0 && M % l.length && !(x === 2 && y === 1) && tous([Math.floor(M / l.length), Math.floor(M / l.length) + 1, Math.floor(M / p), Math.floor(M / p) + 1, l.length, i, p]); }), l = cycle(a, m), D = l.length, i = l.indexOf(m - c) + 1, Q = Math.floor(N / D), e = N % D, R = Q + (i <= e ? 1 : 0);
return exo({
title: 'Compter les exposants qui conviennent', skill: 'Utiliser la période des restes des puissances',
statement: `Pour combien d'entiers $n$ compris entre $1$ et $${N}$ le nombre $${a}^n + ${c}$ est-il divisible par $${m}$ ?${ENTIER}`, answer: String(R),
hint1: `Quel reste $${a}^n$ doit-il avoir dans la division par $${m}$ ?`, hint2: `Il faut $${cg(`${a}^n`, m - c, m)}$. Les restes des puissances de $${a}$ se répètent avec la période $${D}$.`,
solution: `$${m}$ divise $${a}^n + ${c}$ quand $${cg(`${a}^n`, `-${c}`, m)}$, c'est-à-dire quand le reste de $${a}^n$ est $${m - c}$.\n\nPour $n = 1, 2, 3$…, les restes de $${a}^n$ sont ${l.map((x) => `$${x}$`).join(', ')}, puis ils se répètent. Le reste $${m - c}$ apparaît une fois par période : $n = ${i}$, $${i + D}$, $${i + 2 * D}$…\n\nOr $${eucl(N, D)}$ : il y a $${Q}$ périodes complètes, puis $${e}$ ${e > 1 ? 'exposants' : 'exposant'} de plus. ${i <= e ? `Le rang $${i}$ est encore atteint dans cette dernière partie : $${Q} + 1 = ${R}$.` : `Le rang $${i}$ n'y est pas atteint.`}\n\n$${R}$ entiers conviennent.`,
fautes: [{ a: String(i <= e ? Q : Q + 1), m: 'Regarde bien la dernière période, qui est incomplète : contient-elle ou non un exposant qui convient ?' }, { a: String(D), m: 'C\'est la période des restes. Elle dit tous les combien un exposant convient, pas combien d\'exposants conviennent.' }, { a: String(i), m: 'C\'est le premier exposant qui convient. On demande combien il y en a en tout.' }, { a: [Math.floor(N / m), Math.floor(N / m) + 1].map(String), m: `C'est ce qu'on obtient en divisant par $${m}$. Les restes des puissances de $${a}$ ne se répètent pas tous les $${m}$ exposants.` }]
});
},
() => {
const [c, p] = cherche(() => [suite(7).map((i) => rnd(i ? 0 : 1, 9)), pick([0, 2, 4, 6])], ([l, i]) => { const x = l[i], k = mod(-somme(l), 10), t = somme(l) + k - 3 * x; return tous([x, mod(-t, 10), mod(-7 * -t, 10)]) && x !== k && t % 10; }), x = c[p], k = mod(-somme(c), 10), S = somme(c) + k - 3 * x, w = mod(-S, 10), code = [...c.map((y, i) => (i === p ? '?' : y)), k];
return exo({
title: 'Retrouver un chiffre illisible', skill: 'Résoudre une congruence dans un problème de codage',
statement: `Dans un code-barres à $8$ chiffres, on multiplie chaque chiffre par son coefficient. La somme des $8$ produits est toujours un multiple de $10$.\n\n${tabCode(code)}\n\nUn chiffre est illisible. Lequel est-ce ?\n\n*Saisir un chiffre.*`, answer: String(x),
hint1: 'Appelle $x$ le chiffre illisible. Quel est son coefficient ? Écris la somme en fonction de $x$.', hint2: `La somme des autres produits est $${S}$ : il faut que $${S} + 3x$ soit un multiple de $10$.`,
solution: `Soit $x$ le chiffre illisible, de coefficient $3$. La somme des autres produits est $${S}$, donc $${S} + 3x \\equiv 0 \\pmod{10}$, soit $${cg('3x', w, 10)}$.\n\nComme $3 \\times 7 = 21 \\equiv 1 \\pmod{10}$, on multiplie par $7$ : $${cg('x', 7 * w, 10)}$.\n\nLe chiffre illisible est le reste de $${7 * w}$ : c'est $${x}$. On contrôle : $${S} + 3 \\times ${x} = ${S + 3 * x}$.`,
fautes: [{ a: String(w), m: 'C\'est ce qu\'il manque pour atteindre un multiple de $10$. Le chiffre illisible est multiplié par son coefficient avant d\'être ajouté.' }, { a: String(mod(-x, 10)), m: `Vérifie le signe : le terme $3x$ doit compléter la somme des autres produits jusqu'à un multiple de $10$.` }, { a: suite(10).filter((y) => ![x, w, mod(-x, 10)].includes(y)).map(String), m: 'Remplace le chiffre illisible par ta réponse et refais la somme des huit produits : ce n\'est pas un multiple de $10$.' }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["TX3"] = "c4dcac";
