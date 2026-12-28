// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures2nde.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementsLycee.js, js/familles/2N1.js, js/familles/2N2.js, js/familles/2N3.js, js/familles/2N4.js, js/familles/2N5.js, js/familles/2A1.js, js/familles/2A2.js, js/familles/2A3.js, js/familles/2G1.js, js/familles/2G2.js, js/familles/2G3.js, js/familles/2S1.js, js/familles/2S2.js, js/familles/2S3.js, js/familles/2S4.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
gen_2N2(tier) {
const xq = this._lyX('2N2', tier, [1, 2, 1, 2][tier - 1]);
if (xq) return xq;
const L = (a, b) => this._2nd_lin(a, b);
if (tier === 1) {
const a = this.randInt(1, 6);
const b = this.randNonZero(-9, 9);
const A = `${L(a, b)}^2`;
const ans = this.polyX([a * a, 2 * a * b, b * b]);
return this._xa([this._xdev([a * a, 2 * a * b, b * b]), this._XDEV, null, 'developpement'], '2N2', 1, b > 0 ? 'Développement : carré d\'une somme' : 'Développement : carré d\'une différence',
b > 0 ? 'Appliquer $(u + v)^2 = u^2 + 2uv + v^2$' : 'Appliquer $(u - v)^2 = u^2 - 2uv + v^2$',
`Développer et réduire l'expression : $A = ${A}$.`,
`$${ans}$`,
[`$${this.polyX([a * a, 0, b * b])}$`, `$${this.polyX([a * a, -2 * a * b, b * b])}$`, `$${this.polyX([a, 2 * a * b, b * b])}$`, `$${this.polyX([a * a, a * b, b * b])}$`, `$${this.polyX([a * a, 0, -b * b])}$`],
b > 0 ? 'Identité remarquable : $(u + v)^2 = u^2 + 2uv + v^2$.' : 'Identité remarquable : $(u - v)^2 = u^2 - 2uv + v^2$.',
`Ici $u = ${this.coefStr(a, 'x')}$ et $v = ${Math.abs(b)}$ : le double produit vaut $2 \\times ${a === 1 ? 'x' : `${a}x`} \\times ${Math.abs(b)} = ${this.coefStr(2 * a * Math.abs(b), 'x')}$.`,
`$A = ${A} = ${a === 1 ? 'x^2' : `(${a}x)^2`} ${b > 0 ? '+' : '-'} 2 \\times ${a === 1 ? 'x' : `${a}x`} \\times ${Math.abs(b)} + ${Math.abs(b)}^2 = ${ans}$.`
);
}
if (tier === 2) {
if (Math.random() < 0.4) {
const a = this.randInt(1, 7);
const b = this.randInt(1, 9);
const B = `${L(a, -b)}${L(a, b)}`;
const ans = this.polyX([a * a, 0, -b * b]);
return this._xa([this._xdev([a * a, 0, -b * b]), this._XDEV, null, 'developpement'], '2N2', 2, 'Différence de deux carrés',
'Développer avec $(u - v)(u + v) = u^2 - v^2$',
`Développer et réduire l'expression : $B = ${B}$.`,
`$${ans}$`,
[`$${this.polyX([a * a, 0, b * b])}$`, `$${this.polyX([a * a, -2 * a * b, -b * b])}$`, `$${this.polyX([a, 0, -b * b])}$`, `$${this.polyX([a * a, -2 * a * b, b * b])}$`],
'Formule : $(u - v)(u + v) = u^2 - v^2$.',
'Les termes en $x$ s\'annulent.',
`$B = ${a === 1 ? 'x^2' : `(${a}x)^2`} - ${b}^2 = ${ans}$.`
);
}
const a = this.randNonZero(-5, 5);
const b = this.randNonZero(-7, 7);
const c = this.randNonZero(-5, 5);
const d = this.randNonZero(-7, 7);
const B = `${L(a, b)}${L(c, d)}`;
const ans = this.polyX([a * c, a * d + b * c, b * d]);
return this._xa([this._xdev([a * c, a * d + b * c, b * d]), this._XDEV, null, 'developpement'], '2N2', 2, 'Double distributivité',
'Développer un produit de deux facteurs affines',
`Développer et réduire l'expression : $B = ${B}$.`,
`$${ans}$`,
[`$${this.polyX([a * c, 0, b * d])}$`, `$${this.polyX([a * c, a * d - b * c, b * d])}$`, `$${this.polyX([a * c, a * d + b * c, -b * d])}$`, `$${this.polyX([a + c, a * d + b * c, b * d])}$`, `$${this.polyX([a * c, a * b + c * d, b * d])}$`, `$${this.polyX([a * c, 2 * a * d, b * d])}$`, `$${this.polyX([-a * c, a * d + b * c, b * d])}$`, `$${this.polyX([a * c, a * d + b * c, b + d])}$`].filter((o) => !/^\$-?\d+\$$/.test(o)),
'Chaque terme du premier facteur multiplie chaque terme du second.',
`$B = ${this.coefStr(a, 'x')} \\times ${this.paren(this.coefStr(c, 'x'))} + ${this.coefStr(a, 'x').replace(/^/, '')} \\times ${this.paren(d)} + ${this.paren(b)} \\times ${this.paren(this.coefStr(c, 'x'))} + ${this.paren(b)} \\times ${this.paren(d)}$.`.replace(/\+ -/g, '+ (-').replace(/\(-([^)]*?) \\times/g, '(-$1) \\times'),
`$B = ${this.poly([[a * c, 'x^2'], [a * d, 'x'], [b * c, 'x'], [b * d, '']])} = ${ans}$.`
);
}
if (tier === 3) {
let a, b, c, d, e, f, minus, inner;
do {
a = this.randInt(1, 5);
b = this.randNonZero(-7, 7);
c = this.randInt(1, 4);
d = this.randNonZero(-6, 6);
e = this.randInt(1, 4);
f = this.randNonZero(-6, 6);
minus = Math.random() < 0.45;
inner = minus ? [c - e, d - f] : [c + e, d + f];
} while (inner[0] === 0 || inner[1] === 0 || this.gcd(a, Math.abs(b)) !== 1 || this.gcd(Math.abs(inner[0]), Math.abs(inner[1])) !== 1);
const F = L(a, b);
const C = `${F}${L(c, d)} ${minus ? '-' : '+'} ${F}${L(e, f)}`;
const ans = `${F}${L(inner[0], inner[1])}`;
const wrongMinus = minus ? `${F}${L(c - e, d + f)}` : `${F}${L(c + e, d - f)}`;
return this._xa([this._xprod(1, [[a, b], inner]).plain, this._XFAC, null, 'factorisation'], '2N2', 3, 'Factorisation par un facteur commun',
'Identifier et mettre en facteur une expression commune',
`Factoriser l'expression : $C = ${C}$.`,
`$${ans}$`,
[`$${wrongMinus}$`, `$${F}${L(c * e, d * f)}$`, `$${L(a, -b)}${L(inner[0], inner[1])}$`, `$${F}^2${L(inner[0], inner[1])}$`, `$${F}${L(inner[0], -inner[1])}$`],
`Le facteur commun est $${F}$.`,
minus ? 'Attention au signe « - » devant le second produit : il change tous les signes du second facteur.' : 'Mets en facteur, puis réduis le crochet.',
`$C = ${F}[${this.poly([[c, 'x'], [d, '']])} ${minus ? `- (${this.poly([[e, 'x'], [f, '']])})` : `+ ${this.poly([[e, 'x'], [f, '']])}`}] = ${ans}${inner[0] < 0 || (inner[0] === a && inner[1] === b) ? ` = ${this._xprod(1, [[a, b], inner]).tex}` : ''}$.`.replace(/\+ -/g, '- ')
);
}
const a = this.randInt(1, 4);
const b = this.randNonZero(-6, 6);
if (Math.random() < 0.5) {
const k = this.randInt(1, 7);
const D = `${L(a, b)}^2 - ${k * k}`;
const raw = `${L(a, b - k)}${L(a, b + k)}`;
const full = this._xprod(1, [[a, b - k], [a, b + k]]);
const ans = full.tex;
return this._xa([full.plain, this._XFAC, null, 'factorisation'], '2N2', 4, 'Factorisation : différence de deux carrés',
'Reconnaître $u^2 - v^2 = (u - v)(u + v)$ avec $u$ composé',
`Factoriser l'expression : $D = ${D}$.`,
`$${ans}$`,
[`$${L(a, -k)}${L(a, k)}$`, `$${L(a, b - k * k)}${L(a, b)}$`, `$${L(a, b + k)}^2$`, `$${L(a, b - k)}^2$`, `$${L(a, -b - k)}${L(a, -b + k)}$`],
`Écris $${k * k} = ${k}^2$ et applique $u^2 - v^2 = (u - v)(u + v)$.`,
`Ici $u = ${this.poly([[a, 'x'], [b, '']])}$ et $v = ${k}$.`,
`$D = [${L(a, b)} - ${k}][${L(a, b)} + ${k}] = ${raw}${raw !== ans ? ` = ${ans}` : ''}$.${this._x2N2fin(full, [[a, b - k], [a, b + k]])}`
);
}
let c = this.randInt(1, 4);
while (c === a) c = this.randInt(1, 4);
const d = this.randNonZero(-6, 6);
if (b === d && a === c) return this.gen_2N2(4);
const D = `${L(a, b)}^2 - ${L(c, d)}^2`;
const f1 = [a - c, b - d];
const f2 = [a + c, b + d];
const raw = `${L(f1[0], f1[1])}${L(f2[0], f2[1])}`;
const full = this._xprod(1, [f1, f2]);
const ans = full.tex;
return this._xa([full.plain, this._XFAC, null, 'factorisation'], '2N2', 4, 'Factorisation : différence de deux carrés',
'Factoriser $u^2 - v^2$ avec deux expressions affines',
`Factoriser l'expression : $D = ${D}$.`,
`$${ans}$`,
[`$${L(a - c, b + d)}${L(a + c, b - d)}$`, `$${L(f1[0], f1[1])}^2$`, `$${L(a - c, b - d)}${L(a - c, b + d)}$`, `$${L(a + c, b + d)}^2$`, `$${L(a * a - c * c, b * b - d * d)}$`],
'Applique $u^2 - v^2 = (u - v)(u + v)$ sans développer.',
`Ici $u = ${this.poly([[a, 'x'], [b, '']])}$ et $v = ${this.poly([[c, 'x'], [d, '']])}$ ; attention aux parenthèses dans $u - v$.`,
`$D = [${L(a, b)} - ${L(c, d)}][${L(a, b)} + ${L(c, d)}] = ${raw}${raw !== ans ? ` = ${ans}` : ''}$.${this._x2N2fin(full, [f1, f2])}`
);
},
_XFAC: 'Écrire la forme factorisée.',
_XDEV: 'Écrire l\'expression développée et réduite.',
_xdev(coeffs) {
return this.polyX(coeffs).replace(/\s+/g, '');
},
_xprod(k, facs) {
const fs = [];
for (const [a, b] of facs) {
const g = (this.gcd(Math.abs(a), Math.abs(b)) || 1) * (a < 0 ? -1 : 1);
k *= g;
fs.push([a / g, b / g]);
}
const groups = [];
for (const f of fs) {
const gr = groups.find((x) => x.f[0] === f[0] && x.f[1] === f[1]);
if (gr) gr.n++; else groups.push({ f, n: 1 });
}
groups.sort((u, v) => (u.f[1] === 0 ? 0 : 1) - (v.f[1] === 0 ? 0 : 1));
const body = groups.map(({ f, n }) => {
const base = f[1] === 0 && f[0] === 1 ? 'x' : `(${this.poly([[f[0], 'x'], [f[1], '']])})`;
return n > 1 ? `${base}^${n}` : base;
}).join('');
const tex = `${k === 1 ? '' : k === -1 ? '-' : k}${body}`;
return { tex, plain: tex.replace(/\s+/g, ''), k };
},
_x2N2dev() {
const k = this.randNonZero(-5, 6);
const a = this.randNonZero(-5, 5);
const b = this.randNonZero(-7, 7);
const m = this.randInt(1, 5);
const c = this.randNonZero(-5, 5);
const d = this.randNonZero(-7, 7);
const A = k * a - m * c;
const B = k * b - m * d;
if (A === 0) return this._x2N2dev();
const e = `${k === 1 ? '' : k === -1 ? '-' : k}${this._2nd_lin(a, b)} - ${m === 1 ? '' : m}${this._2nd_lin(c, d)}`;
const q = this.makeExact('2N2', 1, 'Développer et réduire',
'Distribuer un facteur et un signe « - » devant une parenthèse',
`Développer et réduire $E = ${e}$.\n**${this._XDEV}**`,
this._xdev([A, B]),
'Distribue chaque facteur sur la parenthèse qui le suit.',
'Le signe « - » devant la seconde parenthèse change le signe de chacun de ses termes.',
`$E = ${this.poly([[k * a, 'x'], [k * b, '']])} ${m === 1 ? '-' : `- ${m} \\times`} (${this.poly([[c, 'x'], [d, '']])})$ $= ${this.poly([[k * a, 'x'], [k * b, '']])} ${this.poly([[-m * c, 'x'], [-m * d, '']]).replace(/^(?!-)/, '+ ').replace(/^-/, '- ')} = ${this.poly([[A, 'x'], [B, '']])}$.`,
{ instruction: false });
q.answerType = 'developpement';
return q;
},
_x2N2fac() {
const g = this.randInt(1, 6);
let p = this.randInt(1, 6);
let q = this.randNonZero(-9, 9);
while (this.gcd(p, Math.abs(q)) !== 1) { p = this.randInt(1, 6); q = this.randNonZero(-9, 9); }
const a = g * p;
const b = g * q;
const ex = this.makeExact('2N2', 2, 'Factoriser $ax^2 + bx$',
'Mettre en facteur le plus grand facteur commun',
`Factoriser au maximum $F = ${this.polyX([a, b, 0])}$.\n**${this._XFAC}**`,
this._xprod(g, [[1, 0], [p, q]]).plain,
'Les deux termes contiennent le facteur $x$.',
`Cherche aussi le plus grand diviseur commun de $${a}$ et $${Math.abs(b)}$.`,
`$${this.polyX([a, b, 0])} = ${g === 1 ? '' : g}x \\times ${this.coefStr(p, 'x')} ${q > 0 ? '+' : '-'} ${g === 1 ? '' : g}x \\times ${Math.abs(q)} = ${g === 1 ? '' : g}x${this._2nd_lin(p, q)}$ : les coefficients $${p}$ et $${q}$ restant dans la parenthèse n'ont plus de diviseur commun autre que 1, la factorisation est complète.`,
{ instruction: false });
ex.answerType = 'factorisation';
return ex;
},
_x2N2fin(full, facs) {
const affines = facs.filter((f) => f[1] !== 0);
if (affines.some((f) => this.gcd(Math.abs(f[0]), Math.abs(f[1])) > 1)) return ' On met en facteur les nombres communs aux coefficients de chaque facteur pour obtenir la forme factorisée complète.';
if (full.k < 0 && affines.some((f) => f[0] < 0)) return ' On a seulement sorti le signe « - » devant le produit.';
return '';
},
_x2N2den() {
const p = this.randNonZero(-7, 7);
const a = this.randNonZero(-9, 9);
const b = this.randNonZero(-6, 6);
const lin = this.poly([[1, 'x'], [p, '']]);
const minus = b < 0;
const m = b;
const n = a + b * p;
return this.makeExact('2N2', 3, 'Réduire au même dénominateur',
'Écrire une somme sous la forme d\'un seul quotient',
`Pour $x \\neq ${-p}$, écrire $B = \\dfrac{${a}}{${lin}} ${minus ? '-' : '+'} ${Math.abs(b)}$ sous la forme $\\dfrac{mx + n}{${lin}}$. Saisir $(m ; n)$.`,
`(${m};${n})`,
`Écris $${Math.abs(b)} = \\dfrac{${Math.abs(b)}(${lin})}{${lin}}$.`,
'Additionne (ou soustrais) les numérateurs une fois le dénominateur commun obtenu.',
`$B = \\dfrac{${a}}{${lin}} ${minus ? '-' : '+'} \\dfrac{${Math.abs(b)}(${lin})}{${lin}} = \\dfrac{${a} ${minus ? '-' : '+'} (${this.poly([[Math.abs(b), 'x'], [Math.abs(b) * p, '']])})}{${lin}} = \\dfrac{${this.poly([[m, 'x'], [n, '']])}}{${lin}}$. Donc $(m ; n) = (${m} ; ${n})$.`,
{ instruction: 'Saisir (m ; n), par exemple (2;-5).' });
},
_x2N2form() {
const al = this.randNonZero(-6, 6);
let k = this.randInt(1, 7);
while (k === Math.abs(al)) k = this.randInt(1, 7);
const dev = this.polyX([1, -2 * al, al * al - k * k]);
const can = `${this._2nd_lin(1, -al)}^2 - ${k * k}`;
const fac = `${this._2nd_lin(1, -al - k)}${this._2nd_lin(1, -al + k)}`;
const ask = this.randInt(0, 2);
const q = ['Calculer $f(0)$.', 'Résoudre $f(x) = 0$.', `Calculer $f(${al})$.`][ask];
const ans = [String(al * al - k * k), `(${al - k};${al + k})`, String(-k * k)][ask];
const form = ['développée', 'factorisée', 'avec un carré'][ask];
const sol = [
`Avec la forme développée, $f(0)$ est le terme constant : $f(0) = ${al * al - k * k}$.`,
`Avec la forme factorisée : $f(x) = 0 \\iff x ${this.formatSign(-al - k)} = 0$ ou $x ${this.formatSign(-al + k)} = 0$, soit $x = ${al + k}$ ou $x = ${al - k}$.`,
`Avec l'écriture contenant un carré : $f(${al}) = (${al} - ${this.paren(al)})^2 - ${k * k} = 0 - ${k * k} = ${-k * k}$.`
][ask];
return this.makeExact('2N2', 4, 'Choisir la forme adaptée',
'Choisir l\'écriture la plus adaptée à la question',
`On admet que, pour tout réel $x$ : $f(x) = ${dev} = ${can} = ${fac}$. En choisissant la forme la plus adaptée, ${q.charAt(0).toLowerCase() + q.slice(1)}`,
ans,
'Chaque forme est adaptée à un type de question.',
`Ici, la forme ${form} donne la réponse presque sans calcul.`,
sol,
{ instruction: ask === 1 ? 'Saisir les deux solutions dans l\'ordre croissant : (x1 ; x2).' : 'Saisir un nombre entier.' });
},
_x2N2car() {
let a; let b;
do { a = this.randInt(1, 5); b = this.randInt(1, 9); } while (this.gcd(a, b) !== 1);
const s = Math.random() < 0.5 ? 1 : -1;
const k = this.randChoice([1, 1, 1, 1, 1, 1, 1, 2, 3, 5, -1, -2]);
const C = this.polyX([k * a * a, 2 * k * s * a * b, k * b * b]);
const T = this.polyX([a * a, 2 * s * a * b, b * b]);
const ax = a === 1 ? 'x' : `${a}x`;
const sq = a === 1 ? 'x^2' : `(${a}x)^2`;
const lin = this.poly([[a, 'x'], [s * b, '']]);
const kS = k === 1 ? '' : k === -1 ? '-' : String(k);
const full = this._xprod(k, [[a, s * b], [a, s * b]]);
const ex = this.makeExact('2N2', 3, 'Factorisation : carré parfait',
'Reconnaître une identité remarquable $a^2 \\pm 2ab + b^2$',
`Factoriser au maximum $C = ${C}$.\n**${this._XFAC}**`,
full.plain,
`${k === 1 ? '' : `Mets d'abord $${k === -1 ? '-1' : k}$ en facteur, puis reconnais`}${k === 1 ? 'Reconnais' : ''} l'identité remarquable $a^2 ${s > 0 ? '+' : '-'} 2ab + b^2 = (a ${s > 0 ? '+' : '-'} b)^2$.`,
`${k === 1 ? '' : `$C = ${kS}(${T})$. `}${a === 1 ? '' : `$${a * a}x^2 = ${sq}$ et `}$${b * b} = ${b}^2$ : vérifie le double produit $2 \\times ${ax} \\times ${b}$.`,
`${k === 1 ? '' : `$C = ${kS}(${T})$ et `}$${T} = ${sq} ${s > 0 ? '+' : '-'} 2 \\times ${ax} \\times ${b} + ${b}^2 = (${lin})^2$, donc $C = ${full.tex}$.`,
{ instruction: false });
ex.answerType = 'factorisation';
return ex;
},
_x2N2dcar(tier) {
let a; let b; let c; let d;
do {
a = this.randInt(1, 4); c = this.randInt(1, 4); b = this.randInt(-6, 6); d = this.randInt(-6, 6);
} while (a === c || b === 0 || d === 0 || b - d === 0 || b + d === 0);
const L1 = this.poly([[a, 'x'], [b, '']]); const L2 = this.poly([[c, 'x'], [d, '']]);
const facs = [[a - c, b - d], [a + c, b + d]];
const full = this._xprod(1, facs);
const f1 = this.poly([[a - c, 'x'], [b - d, '']]); const f2 = this.poly([[a + c, 'x'], [b + d, '']]);
const ex = this.makeExact('2N2', tier, 'Factorisation : différence des carrés de deux binômes',
'Reconnaître et factoriser une expression de la forme $A^2 - B^2$',
`Factoriser au maximum $F = (${L1})^2 - (${L2})^2$.\n**${this._XFAC}**`,
full.plain,
'Reconnais l\'identité remarquable $A^2 - B^2 = (A - B)(A + B)$.',
`Avec $A = ${L1}$ et $B = ${L2}$ : $F = \\left[(${L1}) - (${L2})\\right]\\left[(${L1}) + (${L2})\\right]$. Réduis chaque crochet.`,
`$F = \\left[(${L1}) - (${L2})\\right]\\left[(${L1}) + (${L2})\\right] = (${f1})(${f2})$, soit $F = ${full.tex}$.${this._x2N2fin(full, facs)}`,
{ instruction: false });
ex.answerType = 'factorisation';
return ex;
}
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'2N2': { 1: ['_x2N2dev'], 2: ['_x2N2fac'], 3: ['_x2N2den', '_x2N2car'], 4: ['_x2N2form', '_x2N2dcar'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const pm = (n) => (n < 0 ? `- ${-n}` : `+ ${n}`);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const poly = (...c) => G.formatPoly(c);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_2N2() {
const fausse = pick([2, 2, 3, 4]), c = rnd(2, 5), d = rnd(1, 9), a = rnd(2, 5), b = rnd(2, 7, [a]), k = rnd(2, 9), m = k * rnd(2, 5), carre = Math.random() < 0.6;
const depart = carre ? `(${a}x - ${b})^2` : fr(`${k}x + ${m}`, k), P = carre ? [a * a, -2 * a * b, b * b] : [0, 1, m / k];
const M = fausse > 2 ? P : carre ? pick([[a * a, 0, -b * b], [a * a, 0, b * b], [a * a, -2 * a * b, -b * b]]) : [0, 1, m];
const e = fausse === 3 ? -d : d, juste = poly(P[0], P[1] - c, P[2] + d);
return {
type: 'calcul', sujet: carre ? 'carré d\'une différence' : 'simplifier un quotient', intro: `Voici le calcul ${de(nom())}.`, fausse,
lignes: [`$${depart} - (${c}x - ${d})$`, `$= ${poly(...M)} - (${c}x - ${d})$`, `$= ${poly(...M)} - ${c}x ${pm(e)}$`, `$= ${poly(M[0], fausse === 4 ? M[1] + c : M[1] - c, M[2] + e)}$`],
pourquoi: fausse === 3 ? `Le signe « moins » change le signe des deux termes : $-(${c}x - ${d}) = -${c}x + ${d}$.` : fausse === 4 ? `Les termes en $x$ sont mal réduits : on ajoute $${poly(P[1], 0)}$ et $-${c}x$.`
: carre ? `$(a - b)^2 = a^2 - 2ab + b^2$ : on obtient $${poly(...P)}$.` : `On ne peut simplifier que par un **facteur** du numérateur entier : $${k}x + ${m} = ${k}(x + ${m / k})$.`,
correction: `$${depart} = ${poly(...P)}$, donc l'expression est égale à $${poly(...P)} - ${c}x + ${d}$, c'est-à-dire à $${juste}$.`,
demande: 'Quelle est l\'expression juste, développée et réduite ?', reponse: juste, plus: { answerType: 'developpement', placeholder: carre ? 'Par exemple x^2 - 5x + 4' : 'Par exemple -2x + 11' },
indice: 'Teste les lignes avec $x = 1$.', indice2: `Compare chaque ligne à la précédente : ${carre ? 'développement du carré' : 'simplification du quotient'}, signe « moins », puis réduction.`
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
const cherche = G.atelier.cherche;
const prenom = G.atelier.prenom;
const nb = G.atelier.nb;
const plus = G.atelier.plus;
const par = G.atelier.par;
const poly = G.atelier.poly;
const rep = G.atelier.rep;
const repPoly = G.atelier.repPoly;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const ordre = G.atelier.ordre;
const multi = G.atelier.multi;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const pgcd = (a, b) => G.gcd(Math.abs(a), Math.abs(b));
const DEV = 'developpement', FAC = 'factorisation';
const ECRIRE = '\n\n*Écrire l\'expression développée et réduite, par exemple 3x^2-4x+1.*', ECRIRE1 = '\n\n*Écrire une expression réduite, par exemple 2x+7.*';
const lin = (a, b) => `(${poly([a, b])})`, fac = (a, b) => `(${repPoly([a, b])})`;
const mx = (a) => (a === 1 ? 'x' : `${a}x`), carre = (a) => (a === 1 ? 'x^2' : `(${a}x)^2`);
const DOUBLE = 'Il manque le double produit. Un carré est un produit de deux parenthèses : sa double distributivité donne quatre termes.';
const GROS = { t: 16, g: 700 };
const decoupe = (dit, t, c, cotes = []) => fig(dit, [[0, 0, 112, 112, t[0], c[0]], [112, 0, 56, 112, t[1], c[1]], [0, 112, 112, 56, t[1], c[1]], [112, 112, 56, 56, t[2], c[2]]].map(([x, y, w, h, s, k]) => rect(x, y, w, h, k ? { fond: C.bleu, f: 0.28 } : {}) + (s ? T(x + w / 2, y + h / 2 + 6, s, GROS) : '')).join('')
+ (cotes[0] ? T(56, -9, cotes[0]) + T(140, -9, cotes[1]) + T(-10, 61, cotes[0], { a: 'end' }) + T(-10, 145, cotes[1], { a: 'end' }) : ''));
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_2N2(q, o) {
const s = q.statement, choix = q.options || [], P = (c) => [o.polynome(c), `$${poly(c)}$`];
const F = [...s.replace(/[A-Za-z]\(x\)/g, '').matchAll(/\((-?\d*)x(?: ([+-]) (\d+))?\)/g)].map((m) => [m[1] === '' ? 1 : m[1] === '-' ? -1 : +m[1], m[3] ? +(m[2] + m[3]) : 0]);
const [[a, b] = [], [c, d] = [], [, ] = [], [e, f] = []] = F, prod = (x, y) => [`${fac(...x)}${fac(...y)}`, `$${lin(...x)}${lin(...y)}$`];
const nu = (t) => String(t).replace(/[$\s]/g, ''), vu = new Map([[nu(q.answer), -1]]);
const tri = (l) => l.map((e, i) => ({ a: [].concat(e.a).filter((t) => { if (!vu.has(nu(t))) vu.set(nu(t), i); return vu.get(nu(t)) === i; }), m: e.m })).filter((e) => e.a.length);
switch (q.title) {
case 'Développement : carré d\'une somme': case 'Développement : carré d\'une différence': case 'Identité remarquable élémentaire':
return [
{ a: P([a * a, 0, b * b]), m: DOUBLE },
{ a: P([a * a, 0, -b * b]), m: 'C\'est le développement de $(a - b)(a + b)$. Ici, on multiplie une parenthèse par elle-même : il y a un double produit.' },
{ a: P([a * a, -2 * a * b, b * b]), m: 'Le signe du double produit est faux : il est le même que le signe écrit entre les deux termes de la parenthèse.' },
{ a: P([a * a, a * b, b * b]), m: 'Tu as compté le produit des deux termes une seule fois. Il apparaît deux fois quand on développe : c\'est le « double produit ».' },
{ a: P([a * a, 2 * a * b, -b * b]), m: 'Regarde le dernier terme : c\'est le carré d\'un nombre. Un carré peut-il être négatif ?' },
...(a === 1 ? [] : [{ a: [...P([a, 2 * a * b, b * b]), ...P([a, a * b, b * b])], m: `Le carré porte sur tout le terme $${mx(a)}$, donc aussi sur le nombre $${a}$.` }])
];
case 'Développer et réduire': {
const m = s.match(/E = (-?\d*)\(.*?\) ([+-]) (\d*)\(/); if (!m) return [];
const k = m[1] === '' ? 1 : m[1] === '-' ? -1 : +m[1], g = +(m[2] + (m[3] || 1));
return tri([
{ a: P([k * a + g * c, k * b - g * d]), m: 'Le facteur placé devant la seconde parenthèse multiplie ses deux termes, avec son signe. Vérifie le signe du dernier nombre.' },
...(g * g === 1 ? [] : [{ a: P([k * a + g * c, k * b + d]), m: 'Dans la seconde parenthèse, tu n\'as multiplié que le premier terme. Le facteur se distribue sur les deux.' }]),
...(k === 1 ? [] : [{ a: P([k * a + g * c, b + g * d]), m: 'Dans la première parenthèse, tu n\'as multiplié que le premier terme. Le facteur se distribue sur les deux.' }]),
{ a: P([k * a - g * c, k * b - g * d]), m: 'Regarde le signe entre les deux produits : tu as calculé avec le signe contraire.' },
{ a: P([k * a - g * c, k * b + g * d]), m: 'Regarde le terme en $x$ de la seconde parenthèse : son signe doit tenir compte du facteur placé devant.' }
]);
}
case 'Différence de deux carrés':
if (/Factoriser/.test(s)) return [{ a: /3x - 1/, m: 'Revois la somme des deux parenthèses : on ajoute $-3$ et $4$, avec leurs signes.' }, { a: /3x \+ 1.*x \+ 1/, m: 'Revois la différence : on soustrait toute la parenthèse $(x + 4)$, donc aussi son nombre $4$.' }, { a: /3x \+ 7/, m: 'Calcule séparément la différence, puis la somme des deux parenthèses, en gardant le signe de $-3$.' }];
return [
{ a: P([a * a, 0, b * b]), m: 'Les termes en $x$ s\'annulent bien. Mais les deux derniers nombres sont de signes contraires : quel est le signe de leur produit ?' },
{ a: P([c * a, 2 * a * b, b * b]), m: 'C\'est le développement du carré d\'une parenthèse. Ici, les deux parenthèses n\'ont pas le même signe au milieu.' },
{ a: [...P([a * a, 2 * a * b, -b * b]), ...P([a * a, -2 * a * b, -b * b])], m: 'Développe les quatre produits : les deux termes en $x$ sont opposés, que devient leur somme ?' },
...(a === 1 ? [] : [{ a: P([a, 0, -b * b]), m: `Le carré porte sur tout le terme $${mx(a)}$, donc aussi sur le nombre $${a}$.` }]),
...(b * b === 1 ? [] : [{ a: P([a * a, 0, -Math.abs(b)]), m: 'Le dernier terme est un produit de deux nombres opposés, pas seulement l\'un des deux.' }])
];
case 'Double distributivité':
return tri([
{ a: P([a * c, 0, b * d]), m: 'Il n\'y a pas de terme en $x$ dans ta réponse. Il y a quatre produits à calculer, et deux d\'entre eux sont des termes en $x$.' },
{ a: [...P([a * c, a * d - b * c, b * d]), ...P([a * c, b * c - a * d, b * d])], m: 'Le terme en $x$ est la somme de deux produits. Vérifie le signe de chacun, et que tu as bien compté les deux.' },
{ a: P([a * c, -a * d - b * c, b * d]), m: 'Le terme en $x$ a le signe contraire : garde le signe de chaque nombre quand tu calcules les deux produits du milieu.' },
{ a: P([a * c, a * d + b * c, -b * d]), m: 'Le dernier terme est le produit des deux nombres. Revois son signe.' },
{ a: P([a * c, a * d + b * c, b + d]), m: 'Pour le dernier terme, tu as additionné les deux nombres. Dans un développement, on les multiplie.' },
{ a: P([a + c, a * d + b * c, b * d]), m: 'Pour le terme en $x^2$, tu as additionné les deux coefficients. On multiplie les deux termes en $x$ entre eux.' },
{ a: P([-a * c, a * d + b * c, b * d]), m: 'Revois le signe du terme en $x^2$ : c\'est le produit des deux termes en $x$.' },
{ a: P([a * c, a * b + c * d, b * d]), m: 'Pour les termes en $x$, on multiplie un terme de la première parenthèse par un terme de la **seconde**, jamais deux termes de la même.' },
{ a: P([a * c, 2 * a * d, b * d]), m: 'Les deux produits du milieu sont différents : tu as compté deux fois le même.' },
{ a: P([a * c, a * d, b * d]), m: 'Il manque un des deux produits du milieu. Chaque terme de la première parenthèse multiplie les deux termes de la seconde.' },
{ a: P([a * c, b * c, b * d]), m: 'Il manque un des deux produits du milieu. Chaque terme de la première parenthèse multiplie les deux termes de la seconde.' },
{ a: choix.filter((t) => !/x\^2/.test(t)).concat(o.polynome([a * c + a * d + b * c, b * d])), m: 'Un terme en $x$ multiplié par un terme en $x$ donne un terme en $x^2$ : on ne le réduit pas avec les termes en $x$.' }
]);
case 'Factoriser $ax^2 + bx$': {
const m = s.match(/F = (-?\d*)x\^2 ([+-]) (\d*)x/); if (!m) return [];
const p = m[1] === '' ? 1 : m[1] === '-' ? -1 : +m[1], r = +(m[2] + (m[3] || 1)), g = pgcd(p, r), h = g === 1 ? 'x' : `${g}x`;
return [
{ a: `${h}${fac(p / g, -r / g)}`, m: 'Le facteur commun est bon. Développe ta réponse : le signe du second terme ne redonne pas l\'expression de départ.' },
...(g === 1 ? [] : [{ a: `${h}${fac(p / g, r)}`, m: 'Dans la parenthèse, seul le premier terme a été divisé par le facteur commun. Il faut diviser les deux.' },
{ a: `x${fac(p / g, r / g)}`, m: 'Développe ta réponse : elle ne redonne pas les coefficients de départ. Le nombre sorti de la parenthèse a disparu.' },
{ a: `${h}${fac(p, r)}`, m: 'Tu as écrit le facteur commun devant sans diviser les termes de la parenthèse. Développe pour le voir.' }])
];
}
case 'Factorisation par un facteur commun': case 'Factorisation avec facteur commun': {
const g = /\) - \(/.test(s) ? -1 : 1; if (F.length < 4) return [];
if (q.id === '2N2-2') return [{ a: /3x \+ 11/, m: 'Dans le crochet, revois la somme de $-4$ et de $7$ : garde le signe de chaque nombre.' }, { a: /x [+-] 11/, m: 'Entre les deux produits, il y a un signe « plus » : dans le crochet, on ajoute les deux parenthèses, on ne les soustrait pas.' }];
return tri([
...(g < 0 ? [{ a: prod([a, b], [c - e, d + f]), m: 'Dans le crochet, on soustrait toute la seconde parenthèse : le « moins » change aussi le signe de son dernier nombre.' },
{ a: prod([a, b], [c + e, d + f]), m: 'Entre les deux produits, il y a un signe « moins » : dans le crochet, on soustrait la seconde parenthèse.' }]
: [{ a: prod([a, b], [c + e, d - f]), m: 'Le facteur commun est bon. Dans le crochet, revois l\'addition des deux nombres, avec leurs signes.' }]),
{ a: [`${fac(a, b)}^2${fac(c + g * e, d + g * f)}`, `$${lin(a, b)}^2${lin(c + g * e, d + g * f)}$`], m: `Le facteur commun ne s'écrit qu'une fois : dans $ka + kb = k(a + b)$, on n'écrit pas $k^2$.` },
{ a: prod([a, b], [c * e, d * f]), m: 'Dans le crochet, tu as multiplié les termes. Dans $ka + kb = k(a + b)$, on garde l\'opération écrite entre les deux produits.' },
{ a: prod([a, -b], [c + g * e, d + g * f]), m: 'Recopie le facteur commun sans changer son signe.' },
{ a: prod([a, b], [c + g * e, -d - g * f]), m: 'Dans le crochet, le terme en $x$ est juste. Revois le signe du nombre qui le suit.' },
{ a: [...prod([a, b], [1, d + g * f]), ...prod([a, b], [-1, -d - g * f])], m: 'Dans le crochet, réduis de nouveau les termes en $x$.' }
]);
}
case 'Factorisation : carré parfait': {
const m = s.match(/C = (-?\d*)x\^2 ([+-]) (\d*)x ([+-]) (\d+)/); if (!m) return [];
const A = m[1] === '' ? 1 : m[1] === '-' ? -1 : +m[1], B = +(m[2] + m[3]), D = +(m[4] + m[5]);
const k = [1, 2, 3, 5, 6, 7].map((x) => x * Math.sign(A)).find((x) => Number.isInteger(Math.sqrt(A / x)) && Number.isInteger(Math.sqrt(D / x))); if (!k) return [];
const u = Math.sqrt(A / k), v = Math.sqrt(D / k) * Math.sign(B / k), t = k === 1 ? '' : k === -1 ? '-' : String(k);
return tri([
{ a: `${t}${fac(u, -v)}^2`, m: 'Les deux carrés sont bien trouvés. Mais le signe entre les deux termes est celui du double produit.' },
{ a: `${t}${fac(u, v)}${fac(u, -v)}`, m: 'Cette forme donne une différence de deux carrés, sans terme en $x$. Ici, il y a trois termes.' },
{ a: `${t}${fac(u * u, v * v * Math.sign(v))}^2`, m: 'Dans la parenthèse, on écrit les nombres dont on prend le carré, pas les carrés eux-mêmes.' },
...(t ? [{ a: `${fac(u, v)}^2`, m: `Développe ta réponse et regarde le terme en $x^2$ : le nombre mis en facteur au départ ne doit pas disparaître.` }] : [])
]);
}
case 'Réduire au même dénominateur': {
const m = s.match(/B = \\dfrac\{(-?\d+)\}\{x ([+-]) (\d+)\} ([+-]) (\d+)/); if (!m) return [];
const n = +m[1], p = +(m[2] + m[3]), k = +(m[4] + m[5]), z = (x, y) => `(${x};${y})`;
return tri([
...(k * k === 1 ? [] : [{ a: z(k, n + p), m: 'Pour écrire le nombre avec le bon dénominateur, on multiplie toute la parenthèse. Vérifie son second terme.' }]),
{ a: z(k, n - k * p), m: 'Le coefficient de $x$ est bon. Pour le second nombre, développe de nouveau le produit, avec son signe.' },
{ a: [z(k, n), z(k, n + k)], m: 'Le coefficient de $x$ est bon. Le numérateur du nombre entier est un produit : développe-le, il a deux termes.' },
{ a: z(-k, n - k * p), m: 'Regarde le signe écrit devant le nombre entier : tu as calculé avec le signe contraire.' },
{ a: z(0, n + k), m: 'Tu as ajouté le nombre au numérateur. On l\'écrit d\'abord avec le même dénominateur que le quotient.' },
{ a: z(n + k * p, k), m: 'Les deux nombres sont échangés : $m$ est le coefficient de $x$.' }
]);
}
case 'Factorisation : différence de deux carrés': case 'Factorisation : différence des carrés de deux binômes': case 'Différence de deux carrés composés': {
const K = s.match(/\)\^2 - (\d+)\$/), k = K && Math.sqrt(+K[1]);
const CAR = [`${fac(a, b)}^2`, `$${lin(a, b)}^2$`];
if (K) return tri([
...(k === 1 ? [] : [{ a: prod([a, b - k * k], [a, b + k * k]), m: `$${K[1]}$ est déjà un carré : dans l'identité $a^2 - b^2$, cherche quel nombre joue le rôle de $b$.` }]),
{ a: prod([a, -k], [a, k]), m: 'Dans chaque crochet, il faut garder toute la parenthèse, avec son second terme.' },
{ a: prod([a, b - k * k], [a, b]), m: `Écris d'abord $${K[1]}$ comme le carré d'un nombre. Les deux facteurs de l'identité contiennent chacun ce nombre.` },
{ a: [`${fac(a, b - k)}^2`, `$${lin(a, b - k)}^2$`, `${fac(a, b + k)}^2`, `$${lin(a, b + k)}^2$`], m: 'La différence de deux carrés n\'est pas le carré d\'une différence : ses deux facteurs sont différents.' },
{ a: prod([a, -b - k], [a, -b + k]), m: 'Recopie la parenthèse sans changer le signe de son second terme.' }, { a: CAR, m: 'Il manque le nombre qu\'on soustrait. Utilise l\'identité $a^2 - b^2 = (a - b)(a + b)$.' }
]);
if (F.length < 2) return [];
return tri([
{ a: prod([a - c, b + d], [a + c, b + d]), m: 'Dans le premier crochet, on soustrait toute la seconde parenthèse : le « moins » change aussi le signe de son dernier nombre.' },
{ a: prod([a - c, b - d], [a - c, b - d]).concat(`${fac(a - c, b - d)}^2`, `$${lin(a - c, b - d)}^2$`, `${fac(a + c, b + d)}^2`, `$${lin(a + c, b + d)}^2$`), m: 'La différence de deux carrés n\'est pas le carré d\'une différence : ses deux facteurs sont différents.' },
{ a: prod([a, b], [c, d]).concat(prod([a, -b], [c, -d])), m: 'Tu as multiplié les deux parenthèses de départ. L\'identité utilise leur différence et leur somme.' },
{ a: prod([a - c, b - d], [a + c, b - d]), m: 'Dans la somme des deux parenthèses, revois le calcul des nombres sans $x$.' },
{ a: prod([a - c, b - d], [a - c, b + d]), m: 'Tes deux facteurs ont le même terme en $x$. Or l\'un est la différence des deux parenthèses, l\'autre est leur somme.' },
{ a: [o.polynome([a * a - c * c, b * b - d * d]), `$${lin(a * a - c * c, b * b - d * d)}$`], m: 'Tu as soustrait les carrés terme à terme. Le carré d\'une parenthèse contient aussi un double produit : pars de $a^2 - b^2 = (a - b)(a + b)$.' },
{ a: prod([a - c, b + d], [a + c, b - d]), m: 'Dans un crochet, on soustrait toute la seconde parenthèse ; dans l\'autre, on l\'ajoute. Refais les deux calculs pour les nombres sans $x$.' },
{ a: prod([a + c, b - d], [a + c, b + d]), m: 'Dans la différence des deux parenthèses, revois le calcul des termes en $x$.' }
]);
}
case 'Choisir la forme adaptée': {
const K = s.match(/\^2 - (\d+) =/), X = s.match(/calculer \$f\((-?\d+)\)/); if (!K || !F.length) return [];
const al = -F[0][1], k = Math.sqrt(+K[1]), v0 = al * al - k * k;
if (!X) return [{ a: `(${Math.min(-al - k, -al + k)};${Math.max(-al - k, -al + k)})`, m: 'Résous une équation par facteur : le nombre qui annule $x - a$ est $a$, et non $-a$.' },
{ a: [`(${-k};${k})`], m: 'Ces nombres viennent du carré soustrait. Les solutions se lisent dans la forme factorisée.' }];
return tri(+X[1] === 0
? [{ a: String(-k * k), m: 'Tu as lu le nombre écrit après le carré. Quand $x = 0$, le carré n\'est pas nul.' }, { a: String(al * al), m: 'Tu as calculé le carré, mais il reste un nombre à soustraire.' }, { a: String(-v0), m: 'Remplace $x$ par $0$ dans la forme développée, sans oublier le signe écrit devant le dernier terme.' }]
: [{ a: String(v0), m: 'C\'est la valeur de $f(0)$. On demande une autre valeur : remplace $x$ par le bon nombre.' }, { a: String(k * k), m: 'Regarde le signe écrit devant ce nombre, juste après le carré.' }, { a: '0', m: 'Le carré est nul pour cette valeur, mais il reste un nombre après le carré.' }, { a: String(4 * al * al - k * k), m: 'Dans la parenthèse, tu as changé un signe : remplace $x$ et recalcule la différence.' }]);
}
case 'Calcul sur les puissances':
return [
{ a: /18/, m: '$9^{-1} = 3^{-2}$ : écris tout avec des puissances de $2$ et de $3$, puis soustrais les exposants des quotients.' },
{ a: /^\$?2\$?$/, m: '$6^3 = 2^3 \\times 3^3$. Compte de nouveau les facteurs $3$ en haut et en bas.' },
{ a: /frac/, m: '$6^3 = (2 \\times 3)^3$ : l\'exposant porte sur les deux facteurs. Compte de nouveau les facteurs $2$.' }];
default:
if (/^Trouver l'erreur/.test(q.title)) return [{ a: '1', m: 'La ligne 1 est l\'expression de départ : elle est juste par définition. Compare les suivantes avec elle.' },
{ a: ['2', '3', '4'].filter((t) => t !== String(q.answer)), m: 'Remplace $x$ par $1$, puis par $2$, dans chaque ligne. Cherche la première ligne qui n\'a plus la même valeur que la ligne 1.' }];
if (/^Corriger l'erreur/.test(q.title)) {
const l = [...s.matchAll(/\*\*Ligne \d\*\* : \$= ([^$]*)\$/g)].map((m) => m[1]);
const plein = l.map((t) => t.replace(/\s/g, '')).filter((t) => !/[\\(]/.test(t)), r = [];
if (plein.length) r.push({ a: plein, m: 'C\'est une ligne du travail donné, qui contient une erreur. Compare-la à la ligne 1 en remplaçant $x$ par $1$.' });
if (/carré/.test(q.title) && F.length) {
const e1 = F[1] ? -c : +(s.match(/\^2 \+ (\d*)x/) || [0, 0])[1], e0 = F[1] ? -d : 0;
r.push({ a: o.polynome([a * a, e1, b * b + e0]), m: DOUBLE });
if (F[1]) r.push({ a: o.polynome([a * a, 2 * a * b + e1, b * b - e0]), m: 'Le signe « moins » placé devant la seconde parenthèse change le signe de ses deux termes.' });
}
return r;
}
return [];
}
},
familles_2N2() {
return {
1: [
() => {
const k = rnd(0, 2), [p, r] = cherche(() => [rnd(2, 9), rnd(2, 9)], ([x, y]) => pgcd(x, y) === 1 && (k || (x !== 2 && x !== 4))), c = [[p * p, 0, 0], [2 * p * r, 0], [p * r, 0]][k];
const quoi = ['le grand carré', 'les deux rectangles', 'un des deux rectangles'][k];
const dessin = decoupe(`Carré dont chaque côté est partagé en deux longueurs, ${p}x et ${r}. Il est découpé en un grand carré, deux rectangles et un petit carré. Partie coloriée : ${quoi}.`, ['', '', ''], [k === 0, k === 1, 0], [mx(p), r]);
const un = k === 2 ? fig(`Carré dont chaque côté est partagé en deux longueurs, ${p}x et ${r}. Il est découpé en un grand carré, deux rectangles et un petit carré. Partie coloriée : ${quoi}.`, rect(0, 0, 112, 112) + rect(112, 0, 56, 112, { fond: C.bleu, f: 0.28 }) + rect(0, 112, 112, 56) + rect(112, 112, 56, 56) + T(56, -9, mx(p)) + T(140, -9, r) + T(-10, 61, mx(p), { a: 'end' }) + T(-10, 145, r, { a: 'end' })) : dessin;
return exo({
title: 'Un morceau du carré découpé', skill: 'Relier une identité remarquable à une aire',
statement: `Un carré a pour côté $${poly([p, r])}$, avec $x > 0$. On le découpe en quatre morceaux.${un}Quelle est l'aire de la partie **coloriée**, en fonction de $x$ ?\n\n*Écrire une expression réduite, par exemple 6x ou 5x^2.*`,
answer: repPoly(c), answerType: DEV,
hint1: k ? 'L\'aire d\'un rectangle est le produit de ses deux dimensions. Lis-les sur les bords du carré.' : 'Lis la longueur du côté de ce morceau sur le bord de la figure.',
hint2: k ? `Un rectangle mesure $${mx(p)}$ sur $${r}$.${k === 1 ? ' Combien de rectangles sont coloriés ?' : ''}` : `Le côté mesure $${mx(p)}$ : multiplie cette longueur par elle-même.`,
solution: k ? `Un rectangle a pour dimensions $${mx(p)}$ et $${r}$. Son aire est $${mx(p)} \\times ${r} = ${p * r}x$.${k === 1 ? `\n\nDeux rectangles sont coloriés : l'aire est $2 \\times ${p * r}x = ${2 * p * r}x$. C'est le **double produit** de l'identité.` : `\n\nUn seul rectangle est colorié : l'aire cherchée est $${p * r}x$.`}`
: `Ce morceau est un carré de côté $${mx(p)}$. Son aire est $${carre(p)} = ${p * p}x^2$.`,
fautes: k ? [k === 1 ? { a: `${p * r}x`, m: 'C\'est l\'aire d\'un seul rectangle. Compte les morceaux coloriés.' } : { a: `${2 * p * r}x`, m: 'C\'est l\'aire des deux rectangles réunis. Compte les morceaux coloriés.' },
{ a: [`${p + r}x`, repPoly([p, r])], m: 'Tu as additionné les deux dimensions. L\'aire d\'un rectangle est leur produit.' }, { a: String(p * r), m: 'La lettre $x$ a disparu : une des deux dimensions contient $x$.' }]
: [{ a: `${p}x^2`, m: `Le carré porte sur tout le terme $${mx(p)}$, donc aussi sur le nombre $${p}$.` }, { a: `${p * p}x`, m: 'Le nombre est bon. Mais $x$ aussi est multiplié par lui-même.' }, { a: `${2 * p}x`, m: 'Tu as multiplié la longueur par $2$. Mettre au carré, c\'est la multiplier par elle-même.' }, { a: `${4 * p}x`, m: 'C\'est le périmètre de ce morceau. On demande son aire.' }]
});
},
() => {
const v = rnd(0, 1), [p, r] = cherche(() => [rnd(1, 6), rnd(2, 9)], ([x, y]) => pgcd(x, y) === 1 && x !== y), A = p === 1 ? 'x²' : `${p * p}x²`;
const t = v ? [A, '', r * r] : [A, `${mx(p * r)}`, ''];
return exo({
title: 'Retrouver le côté d\'un carré découpé', skill: 'Reconnaître le carré d\'une somme sur une figure',
statement: `Un grand carré est découpé en deux carrés et deux rectangles identiques. L'aire de certains morceaux est écrite dessus, avec $x > 0$.${decoupe(`Grand carré découpé en quatre. ${v ? `Aire du premier carré : ${A}. Aire du second carré : ${r * r}` : `Aire du premier carré : ${A}. Aire de chaque rectangle : ${p * r}x`}. Les autres aires ne sont pas données.`, t, [0, 0, 0])}Quelle est la longueur du côté du **grand carré**, en fonction de $x$ ?${ECRIRE1}`,
answer: repPoly([p, r]), answerType: DEV,
hint1: 'Cherche d\'abord le côté du carré dont l\'aire est connue. Quel nombre, multiplié par lui-même, donne cette aire ?',
hint2: v ? 'Le côté du grand carré est la somme des côtés des deux carrés.' : `Le premier carré a pour côté $${mx(p)}$. C'est aussi une dimension du rectangle : trouve l'autre.`,
solution: `Le premier carré a pour aire $${p === 1 ? 'x^2' : `${p * p}x^2 = (${p}x)^2`}$ : son côté est $${mx(p)}$.\n\n${v ? `Le second a pour aire $${r * r} = ${r}^2$ : son côté est $${r}$.` : `Chaque rectangle a pour aire $${p * r}x = ${mx(p)} \\times ${r}$ : son autre dimension est $${r}$.`}\n\nLe côté du grand carré est $${poly([p, r])}$, et son aire est $${lin(p, r)}^2 = ${poly([p * p, 2 * p * r, r * r])}$.`,
fautes: v ? [{ a: repPoly([p * p, 0, r * r]), m: 'C\'est la somme de deux aires. On demande une longueur : cherche le côté de chaque carré.' }, ...(p > 1 ? [{ a: repPoly([p * p, r * r]), m: 'Pour passer d\'une aire de carré à son côté, on cherche le nombre dont c\'est le carré.' }] : []), { a: repPoly([p, r * r]), m: 'Le premier côté est bon. Fais le même travail pour le second carré.' }, ...(p > 1 ? [{ a: repPoly([p * p, r]), m: 'Le second côté est bon. Fais le même travail pour le premier carré.' }] : []), { a: repPoly([2 * p, 2 * r]), m: 'Tu as compté deux fois chaque longueur. Un seul côté du grand carré est demandé.' }]
: [{ a: repPoly([p * p, p * r, 0]), m: 'Tu as additionné des aires. On demande une longueur : cherche les dimensions de chaque morceau.' }, { a: (p > 1 ? [repPoly([p, p * r])] : []).concat(repPoly([p + p * r, 0])), m: 'L\'aire du rectangle n\'est pas une longueur. Divise-la par la dimension que tu connais.' }, { a: String(r), m: 'C\'est la seconde partie du côté. Ajoute la première.' }, { a: `${mx(p)}`, m: 'C\'est la première partie du côté. Il reste à trouver la seconde.' }]
});
},
() => {
const [a, b, c, k] = [rnd(1, 9), rnd(1, 9), rnd(2, 9), rnd(2, 6)], S = 'La dernière opération est une ', M = `${S}multiplication`;
const V = [[`$${lin(1, a)}${lin(k, -b)}$`, `${M} : c'est un produit de deux parenthèses.`], [`$x${lin(k, -b)}$`, `${M} : c'est le produit de $x$ par une parenthèse.`], [`$${lin(k, -a)}^2$`, 'Un carré est un produit : la parenthèse est multipliée par elle-même.'], [`$-${k}${lin(1, b)}$`, `${M} : c'est le produit d'un nombre par une parenthèse.`]];
const N = [[`$${lin(1, a)}${lin(k, -b)} + ${c}$`, `${S}addition : c'est une somme.`], [`$x${lin(k, b)} - ${c}$`, `${S}soustraction : ce n'est pas un produit.`], [`$${lin(1, -b)}^2 - ${c}$`, `${S}soustraction : ce n'est pas un produit.`], [`$${k}${lin(1, a)} + x^2$`, `${S}addition : c'est une somme.`], [`$x^2 - ${c * c}$`, 'C\'est une différence. On pourrait la factoriser, mais elle ne l\'est pas encore.']];
const n = rnd(1, 3), l = melange(V).slice(0, n).map((t) => [...t, true]).concat(melange(N).slice(0, 4 - n + rnd(0, 1)).map((t) => [...t, false]));
return multi({
titre: 'Somme ou produit ?', competence: 'Reconnaître une expression factorisée', sujet: 'On observe ces expressions, sans les transformer.',
question: 'Quelles expressions sont écrites sous forme factorisée ?', propositions: l.map(([t, p, v]) => ({ t, v, p })),
indice: 'Une expression factorisée est un produit. Cherche la dernière opération à effectuer quand on remplace $x$ par un nombre.', indice2: 'Une parenthèse élevée au carré est un produit. Un terme ajouté ou soustrait à la fin donne une somme.'
});
},
() => {
const v = rnd(0, 2), [p, r] = cherche(() => [rnd(1, 6), rnd(3, 9)], ([x, y]) => pgcd(x, y) === 1 && x !== y && x !== 2), s = pick([1, -1]), sg = s > 0 ? '+' : '-', B = 2 * p * r, sq = '\\square';
const e = [`(${mx(p)} ${sg} ${sq})^2 = ${poly([p * p, s * B, r * r])}`, `${lin(p, s * r)}^2 = ${mx(p * p).replace('x', 'x^2')} ${sg} ${sq}\\,x + ${r * r}`, `(${mx(p)} - ${sq})(${mx(p)} + ${sq}) = ${poly([p * p, 0, -r * r])}`][v];
return exo({
title: 'Terme manquant d\'une identité', skill: 'Utiliser les identités remarquables',
statement: `Le même nombre positif est caché sous ${v === 2 ? 'les deux carrés' : 'le carré'} $${sq}$. L'égalité est vraie pour tout réel $x$ :\n\n$$${e}$$\n\nQuel est ce nombre ?`.replace('Le même nombre positif est caché sous le', 'Un nombre positif est caché sous le'),
answer: String(v === 1 ? B : r),
hint1: v === 1 ? 'Quel terme contient $x$ dans le développement d\'un carré ?' : 'Compare le dernier terme des deux membres. Quel lien a-t-il avec le nombre caché ?',
hint2: v === 1 ? `C'est le double produit de $${mx(p)}$ et de $${r}$.` : `On cherche le nombre positif dont le carré est $${r * r}$.${v ? '' : ' Contrôle ensuite avec le terme du milieu.'}`,
solution: v === 1 ? `Le terme en $x$ est le double produit : $2 \\times ${mx(p)} \\times ${r} = ${B}x$.\n\nLe nombre caché est $${B}$.` : `Le dernier terme est le carré du nombre caché${v ? ', précédé d\'un signe « moins »' : ''}. Or $${r * r} = ${r}^2$ : ce nombre est $${r}$.\n\n${v ? `On contrôle : $${lin(p, -r)}${lin(p, r)} = ${poly([p * p, 0, -r * r])}$.` : `On contrôle avec le double produit : $2 \\times ${mx(p)} \\times ${r} = ${B}x$.`}`,
fautes: v === 1 ? [{ a: String(p * r), m: 'C\'est le produit des deux termes. Dans le développement, il apparaît deux fois.' }, ...(p > 1 ? [{ a: String(2 * r), m: `Tu as oublié le coefficient $${p}$ de $x$ dans la parenthèse.` }] : []), { a: String(p + r), m: 'Tu as additionné les deux nombres. Le terme du milieu vient de deux produits égaux.' }, { a: String(-B), m: 'Le signe est déjà écrit devant le carré $\\square$ : le nombre caché est positif.' }]
: [{ a: String(r * r), m: 'C\'est le carré du nombre caché. Lequel, multiplié par lui-même, donne ce résultat ?' }, { a: [r * r / 2, B, B / 2].filter((x) => x !== r && (v === 0 || x === r * r / 2)).map((x) => rep(x)), m: 'Remplace le carré par ce nombre et développe : tu ne retrouves pas le membre de droite.' }, { a: String(-r), m: 'L\'énoncé dit que le nombre caché est positif : le signe est déjà écrit devant.' }]
});
},
() => {
const v = rnd(0, 2), [d, e] = cherche(() => [10 * rnd(3, 10), rnd(1, 4)], ([x, y]) => (v < 2 || y > 2) && !(x === 100 && y === 1) && !(x === 60 && y === 3) && !(x === 80 && y === 2) && !(x === 50 && y === 1)), s = v ? -1 : 1;
const N = v < 2 ? `${d + s * e}^2` : `${d - e} \\times ${d + e}`, R = v < 2 ? (d + s * e) ** 2 : d * d - e * e;
return exo({
title: 'Calculer de tête avec une identité', skill: 'Utiliser une identité remarquable en calcul mental',
statement: `Sans calculatrice et sans poser d'opération, calculer $${N}$.`, answer: String(R),
hint1: `Utilise le nombre rond $${d}$, dont le carré est facile à calculer.`, hint2: v < 2 ? `$${d + s * e} = ${d} ${s > 0 ? '+' : '-'} ${e}$. N'oublie pas le double produit.` : `C'est $(${d} - ${e})(${d} + ${e})$ : quelle identité reconnais-tu ?`,
solution: v < 2 ? `On écrit $${d + s * e} = ${d} ${s > 0 ? '+' : '-'} ${e}$, puis on développe le carré :\n\n$$\\begin{aligned} (${d} ${s > 0 ? '+' : '-'} ${e})^2 &= ${d}^2 ${s > 0 ? '+' : '-'} 2 \\times ${d} \\times ${e} + ${e}^2 \\\\ &= ${nb(d * d)} ${s > 0 ? '+' : '-'} ${2 * d * e} + ${e * e} = ${nb(R)} \\end{aligned}$$`
: `On écrit $${N} = (${d} - ${e})(${d} + ${e})$. C'est une différence de deux carrés :\n\n$$${d}^2 - ${e}^2 = ${nb(d * d)} - ${e * e} = ${nb(R)}$$`,
fautes: v < 2 ? [{ a: String(d * d + e * e), m: DOUBLE }, { a: String(d * d + s * d * e + e * e), m: 'Tu as compté le produit une seule fois. Dans le carré d\'une somme ou d\'une différence, il compte deux fois.' }, ...(v ? [{ a: String(d * d - e * e), m: 'C\'est la différence des deux carrés, et non le carré de la différence : il manque le double produit.' }, { a: String(d * d - 2 * d * e - e * e), m: 'Le dernier terme est un carré : il s\'ajoute toujours.' }] : []), { a: String(d * d + s * 2 * d * e), m: `Il manque le dernier terme, le carré de $${e}$.` }, { a: String(2 * (d + s * e)), m: 'Tu as multiplié par $2$. Élever au carré, c\'est multiplier le nombre par lui-même.' }]
: [{ a: String(d * d + e * e), m: 'Dans $(a - b)(a + b)$, le second carré est soustrait. Le produit est donc plus petit que le carré du nombre rond.' }, { a: String(d * d), m: 'C\'est le carré du nombre rond. Il reste une petite correction à faire.' }, { a: String(d * d - e), m: 'On soustrait le carré de l\'écart, et non l\'écart lui-même.' }, { a: String(d * d - 2 * e), m: 'On soustrait le carré de l\'écart, et non son double.' }]
});
},
() => {
const [a, b, c, k] = cherche(() => [rnd(1, 7), rnd(-9, 9, [0]), rnd(1, 6), rnd(-8, 8, [0])], ([x, y, z, t]) => y !== -x * t && y !== x * t && z * t !== -y && z * t !== y), d = -c * k, m = rnd(0, 1) && c > 1;
const D = m ? `${d} ${plus(c)}x`.replace('+ 1x', '+ x') : poly([c, d]);
return exo({
title: 'Valeur interdite d\'un quotient', skill: 'Trouver la valeur interdite d\'une expression',
statement: `Pour quelle valeur de $x$ le quotient suivant n'existe-t-il pas ?\n\n$$\\frac{${poly([a, b])}}{${D}}$$`, answer: String(k),
hint1: 'Par quel nombre ne peut-on jamais diviser ?', hint2: `On résout l'équation $${D} = 0$.`,
solution: `Le quotient n'existe pas quand son **dénominateur** est nul.\n\nOn résout $${D} = 0$, c'est-à-dire $${c === 1 ? 'x' : `${c}x`} = ${-d}$. On trouve $x = ${k}$ : c'est la valeur interdite.`,
fautes: [{ a: rep(-b, a), m: 'Cette valeur annule le numérateur : le quotient vaut alors $0$, ce qui est permis. Regarde le dénominateur.' }, { a: String(-k), m: 'Remplace $x$ par ce nombre dans le dénominateur : tu n\'obtiens pas $0$. Vérifie le signe.' },
{ a: '0', m: 'Pour $x = 0$, le dénominateur n\'est pas nul. On cherche le nombre $x$ qui donne un dénominateur nul.' }, { a: [String(d), String(-d)], m: 'Ce nombre vient de l\'équation, avant la dernière étape. Isole le terme en $x$, puis fais une division pour trouver $x$.' }].slice(0, c === 1 ? 3 : 4)
});
}
],
2: [
() => {
const k = rnd(0, 3), s = pick([1, -1]), [p, r] = cherche(() => [rnd(1, 7), rnd(2, 9)], ([x, y]) => pgcd(x, y) === 1 && x !== y), [a, c, d, e, f] = cherche(() => [rnd(1, 9), rnd(2, 5), rnd(1, 9), rnd(1, 4), rnd(1, 9)], (l) => l[1] !== l[3] && l[2] !== l[4]), g = pick([2, 3, 5, 7]);
const E = k === 0 ? pick([poly([g * p, s * g * r, 0]), `${lin(1, s * a)}${lin(c, d)} - ${lin(1, s * a)}${lin(e, f)}`, `${lin(c, s * a)}^2 ${pick(['+', '-'])} ${g}${lin(c, s * a)}`, poly([g, 0, -g * r * r])]) : k === 1 ? pick([poly([p * p, 0, -r * r]), `${lin(1, s * a)}^2 - ${r * r}`, `${r * r} - ${p === 1 ? '' : p * p}x^2`]) : poly([p * p, (k === 2 ? 2 : -2) * p * r, r * r]);
const X = ['Mettre un facteur commun devant', 'Utiliser $a^2 - b^2 = (a - b)(a + b)$', 'Utiliser $a^2 + 2ab + b^2 = (a + b)^2$', 'Utiliser $a^2 - 2ab + b^2 = (a - b)^2$'];
const M = ['Aucun nombre (sauf $1$), aucune lettre et aucune parenthèse n\'est en facteur dans tous les termes.', 'Cette identité demande exactement deux carrés, séparés par un signe « moins ». Vérifie chaque terme.', 'Cette identité demande deux carrés et un double produit précédé d\'un signe « plus ». Compte les termes et vérifie-les.', 'Cette identité demande deux carrés et un double produit précédé d\'un signe « moins ». Compte les termes et vérifie-les.'];
return qcm({
title: 'Choisir la première étape', skill: 'Choisir une méthode de factorisation',
statement: `On veut factoriser cette expression :\n\n$$${E}$$\n\nPar quoi peut-on commencer ?`, bon: X[k], faux: [0, 1, 2, 3].filter((i) => i !== k).map((i) => [X[i], M[i]]),
hint1: 'Cherche d\'abord un facteur présent dans tous les termes. S\'il n\'y en a pas, compte les termes.', hint2: 'Deux termes : pense à $a^2 - b^2$. Trois termes : contrôle le double produit et son signe.',
solution: [`Un même facteur se trouve dans tous les termes de $${E}$ : on le met devant. On regarde ensuite si la parenthèse obtenue se factorise encore.`, `Il n'y a pas de facteur commun. L'expression $${E}$ est la différence de deux carrés : on utilise $a^2 - b^2$.`, `L'expression $${E}$ contient deux carrés, $${carre(p)}$ et $${r}^2$, et le double produit $2 \\times ${mx(p)} \\times ${r} = ${2 * p * r}x$ avec un signe « plus ».`, `L'expression $${E}$ contient deux carrés, $${carre(p)}$ et $${r}^2$, et le double produit $2 \\times ${mx(p)} \\times ${r} = ${2 * p * r}x$ avec un signe « moins ».`][k] + `\n\nLa première étape est donc : ${X[k][0].toLowerCase()}${X[k].slice(1)}.`
});
},
() => {
const v = pick([0, 1, 2, 2]), [p, r] = cherche(() => [rnd(2, 9), rnd(2, 9)], ([x, y]) => pgcd(x, y) === 1), A = `${p}x`, ask = ['la hauteur', 'la longueur', 'l\'aire'][v];
const F = fig(`À gauche, un carré de côté ${A} dont on a retiré, dans un coin, un carré de côté ${r}. Un trait coupe la partie restante en deux rectangles. À droite, les deux rectangles sont recollés côte à côte et forment un seul rectangle.`,
rect(0, 0, 110, 74, { fond: C.bleu, f: 0.2 }) + rect(0, 74, 74, 36, { fond: C.orange, f: 0.28 }) + rect(74, 74, 36, 36, { d: '5 4', c: C.gris, w: 1.3 }) + T(55, -9, A) + T(-10, 60, A, { a: 'end' }) + T(92, 127, r) + T(122, 97, r)
+ rect(150, 18, 110, 74, { fond: C.bleu, f: 0.2 }) + rect(260, 18, 36, 74, { fond: C.orange, f: 0.28 }) + (v === 1 ? T(223, 110, '?', GROS) : '') + (v ? '' : T(138, 60, '?', GROS)));
const n = nb(r);
return exo({
title: 'Un carré évidé devient un rectangle', skill: 'Factoriser une différence de deux carrés',
statement: `Dans un carré de côté $${A}$, on retire un carré de côté $${n}$, avec $${A} > ${n}$. On coupe ce qui reste, puis on recolle les deux morceaux pour former un rectangle.${F}${v === 2 ? 'Écrire l\'aire du rectangle sous forme **factorisée**, en fonction de $x$.\n\n*Par exemple (2x-7)(x+1).*' : `Quelle est ${ask} du rectangle, en fonction de $x$ ?${ECRIRE1}`}`,
answer: v === 2 ? `${fac(p, -r)}${fac(p, r)}` : repPoly([p, v ? r : -r]), answerType: v === 2 ? FAC : DEV,
hint1: v === 2 ? 'L\'aire du rectangle est aussi la différence des aires des deux carrés.' : 'Suis chaque morceau : quelle est sa position dans le carré de départ, et de quel côté le mesure-t-on ?',
hint2: v === 2 ? `C'est $(${A})^2 - ${r}^2$ : quelle identité reconnais-tu ?` : v ? 'La longueur du rectangle est faite du côté entier du carré, et de la petite dimension du second morceau.' : 'La hauteur du rectangle est celle du morceau du haut : le côté du carré, moins le côté du carré retiré.',
solution: `Le morceau du haut mesure $${A}$ sur $${poly([p, -r])}$. L'autre mesure $${poly([p, -r])}$ sur $${r}$.\n\nUne fois recollés, ils forment un rectangle de hauteur $${poly([p, -r])}$ et de longueur $${poly([p, r])}$.\n\nSon aire est $${lin(p, -r)}${lin(p, r)}$, égale à $(${A})^2 - ${r}^2 = ${poly([p * p, 0, -r * r])}$.`,
fautes: v === 2 ? [{ a: `${fac(p, -r)}^2`, m: 'C\'est l\'aire d\'un carré. Or les deux dimensions du rectangle sont différentes : suis chaque morceau sur la figure.' }, { a: `${fac(p, r)}^2`, m: 'Cette aire est plus grande que celle du carré de départ : c\'est impossible, on lui a retiré un morceau.' }, { a: `x${fac(p * p, -r)}`, m: 'Développe ta réponse : tu ne retrouves pas la différence des deux aires.' }, ...(p > 1 ? [{ a: `${fac(p * p, -r * r)}${fac(p * p, r * r)}`, m: 'Dans l\'identité, on écrit les longueurs des côtés, et non leurs carrés.' }] : [])]
: [{ a: repPoly([p, v ? -r : r]), m: 'C\'est l\'autre dimension du rectangle. Regarde où est placé le point d\'interrogation.' }, { a: `${p}x`, m: `C'est le côté du carré de départ. Il faut tenir compte du carré de côté $${r}$.` }, { a: repPoly([p * p, 0, -r * r]), m: 'C\'est l\'aire du rectangle. On demande une longueur.' }]
});
},
() => {
const [p, r] = cherche(() => [rnd(3, 7), rnd(3, 11)], ([x, y]) => pgcd(x, y) === 1), B = 2 * p * r;
return exo({
title: 'Compléter un carré', skill: 'Faire apparaître le carré d\'une somme',
statement: `Le carré de gauche a pour aire $${poly([p * p, 0, 0])}$, avec $x > 0$. Les deux rectangles coloriés sont identiques et ont **ensemble** pour aire $${B}x$.${decoupe(`Grand carré incomplet : un carré d'aire ${p === 1 ? '' : p * p}x², deux rectangles identiques coloriés, et un petit carré manquant marqué d'un point d'interrogation.`, [`${p === 1 ? '' : p * p}x²`, '', '?'], [0, 1, 0])}Quel nombre faut-il ajouter à $${poly([p * p, B, 0])}$ pour obtenir l'aire du **grand carré** ?`,
answer: String(r * r),
hint1: 'Trouve l\'aire d\'un seul rectangle, puis ses deux dimensions.', hint2: `Un rectangle a pour aire $${p * r}x$. L'une de ses dimensions est $${mx(p)}$.`,
solution: `Un rectangle a pour aire $${B}x \\div 2 = ${p * r}x$. L'une de ses dimensions est $${mx(p)}$, le côté du carré de gauche. L'autre est donc $${r}$.\n\nLe petit carré manquant a pour côté $${r}$ : son aire est $${r}^2 = ${r * r}$.\n\nOn a bien $${poly([p * p, B, r * r])} = ${lin(p, r)}^2$.`,
fautes: [{ a: String(r), m: 'C\'est le côté du petit carré. On demande le nombre à ajouter à l\'aire.' }, { a: String(p * r), m: 'Ce nombre vient de l\'aire d\'un rectangle. Cherche la dimension de ce rectangle qui est aussi le côté du petit carré.' }, { a: String(B), m: 'Tu as repris le coefficient de $x$. Il donne l\'aire des deux rectangles, pas celle du petit carré.' },
{ a: String(4 * r * r), m: 'Tu as utilisé l\'aire des deux rectangles à la fois. Partage-la d\'abord en deux.' }, { a: String(p * p * r * r), m: `Tu as mis au carré le nombre de l'aire d'un rectangle. Divise d'abord cette aire par $${mx(p)}$.` }, { a: String(2 * r), m: 'Ce nombre est le double du côté du petit carré. Son aire est le produit du côté par lui-même.' }]
});
},
() => {
const [u, v, w] = cherche(() => [rnd(-3, 4), rnd(-3, 5), rnd(0, 6)], ([x, y, z]) => x < y && y < z && x + y + z !== 0 && x * y + y * z + x * z !== 0), S = u + v + w, Q = u * v + v * w + u * w, R = u * v * w;
const g = (x) => x ** 3 + Q * x, d = (x) => S * x * x + R, bon = cherche(() => rnd(-3, 6), (x) => ![u, v, w].includes(x) && Math.abs(g(x)) < 400);
const ep = (x) => `$x = ${x}$`;
return qcm({
title: 'Un contre-exemple à trouver', skill: 'Réfuter une égalité',
statement: `Une personne affirme : « Pour tout réel $x$, $${poly([1, 0, Q, 0])} = ${poly([S, 0, R])}$. » C'est faux.\n\nQuelle valeur de $x$ est un **contre-exemple** ?`, bon: ep(bon),
faux: [u, v, w].map((x) => [ep(x), `Pour $x = ${x}$, calcule les deux membres : on trouve $${g(x)}$ des deux côtés. L'égalité est vraie pour ce nombre.`]),
hint1: 'Un contre-exemple est un nombre pour lequel les deux membres sont **différents**.', hint2: 'Remplace $x$ par chacun des nombres proposés, dans les deux membres. Mets les nombres négatifs entre parenthèses.',
solution: `Pour $x = ${bon}$, le membre de gauche vaut $${par(bon)}^3 ${plus(Q)} \\times ${par(bon)} = ${g(bon)}$. Celui de droite vaut $${S === 1 ? '' : S === -1 ? '-' : `${S} \\times `}${par(bon)}^2${R ? ` ${plus(R)}` : ''} = ${d(bon)}$.\n\nLes deux membres sont différents : $x = ${bon}$ est un contre-exemple. Pour les trois autres nombres, l'égalité est vraie, mais cela ne prouve pas qu'elle l'est toujours.`
});
}
],
3: [
() => {
const [a, b, c, d, e] = cherche(() => [rnd(-7, 7, [0, -1, -2]), rnd(2, 6), rnd(-8, 8, [0]), rnd(1, 5), rnd(-8, 8, [0])], ([, y, z, t, u]) => y > t && z !== u && z !== -u && pgcd(y - t, z - u) === 1 && pgcd(y - t, z + u) === 1 && Math.abs(z - u) !== 1), k = rnd(2, 4), v = rnd(0, 1), U = lin(1, a), p = prenom();
const f2 = k === 2, car = f2 && v ? '^2' : '', s2 = f2 && !v ? 1 : -1, s3 = k === 3 ? 1 : s2, n3 = c + s3 * e, n4 = k === 4 ? (v ? c + e : e - c) : n3, x4 = b + s2 * d;
const l = [`${U}${lin(b, c)} - ${U}${lin(d, e)}`, `${U}${car}[${lin(b, c)} ${s2 > 0 ? '+' : '-'} ${lin(d, e)}]`, `${U}${car}(${poly([b, c])} ${s2 > 0 ? `+ ${poly([d, e])}` : `- ${mx(d)} ${plus(s3 * e)}`})`, `${U}${car}${lin(x4, n4)}`];
const why = k === 2 ? (v ? 'Le facteur commun ne s\'écrit qu\'une seule fois : il n\'est pas élevé au carré.' : 'Entre les deux produits, il y a un signe « moins ». Il doit rester dans le crochet.') : k === 3 ? 'Le signe « moins » porte sur toute la parenthèse : les deux signes changent, pas seulement le premier.' : `Le crochet de la ligne 3 est juste, mais il est mal réduit : $${c} ${plus(-e)} = ${c - e}$.`;
return exo({
title: 'Vérifier une factorisation ligne par ligne', skill: 'Contrôler une factorisation',
statement: `${p.nom} a factorisé une expression. Une des lignes contient une erreur.\n\n${l.map((t, i) => `**Ligne ${i + 1}** : $${i ? '= ' : ''}${t}$`).join('\n\n')}\n\nQuel est le numéro de la **première ligne fausse** ?`, answer: String(k),
hint1: 'Compare chaque ligne à la précédente : facteur commun, signes, puis réduction.', hint2: 'Tu peux aussi remplacer $x$ par $1$ dans chaque ligne, puis par $2$ : la première valeur différente signale l\'erreur.',
solution: `La première ligne fausse est la **ligne ${k}**. ${why}\n\nLe travail juste se termine par $${U}${lin(b - d, c - e)}$.`,
fautes: [{ a: '1', m: 'La ligne 1 est l\'expression de départ : elle est juste par définition.' }, { a: ['2', '3', '4'].filter((t) => t !== String(k)), m: 'Compare cette ligne à celle qui la précède, puis fais de même pour les autres. On cherche la **première** qui change la valeur.' }]
});
},
() => {
const v = rnd(0, 2), t = (x) => `\\frac{${x[0]}}{${x[1]}}`; let N, D, R, F, non, sol;
if (v === 0) {
const [q, a, b, c, d, s] = cherche(() => [rnd(-7, 7, [0]), rnd(2, 6), rnd(-8, 8, [0]), rnd(1, 5), rnd(-8, 8, [0]), pick([1, -1])], ([x, y, z, u, w, g]) => y !== u && z + g * w !== 0 && !(y + g * u === 1 && z + g * w === x)), U = lin(1, q);
N = `${U}${lin(a, b)} ${s > 0 ? '+' : '-'} ${U}${lin(c, d)}`; D = poly([1, q]); R = [a + s * c, b + s * d]; non = `$x \\neq ${-q}$`;
F = [{ a: repPoly([a + s * c, b - s * d]), m: s > 0 ? 'Après simplification, on additionne les deux parenthèses. Revois la somme des nombres sans $x$.' : 'On soustrait toute la seconde parenthèse : le « moins » change aussi le signe de son dernier nombre.' }, { a: [repPoly([a, b]), repPoly([c, d])], m: 'Tu n\'as gardé qu\'un des deux produits. Le facteur commun se met devant les **deux**, puis on simplifie.' }, ...(s < 0 ? [{ a: repPoly([a + c, b + d]), m: 'Entre les deux produits, il y a un signe « moins » : garde-le entre les parenthèses.' }] : [])];
sol = `$${U}$ est un facteur commun. Le numérateur est égal à $${U}[${lin(a, b)} ${s > 0 ? '+' : '-'} ${lin(c, d)}]$, soit $${U}${lin(...R)}$.`;
} else if (v === 1) {
const [g, a, b] = cherche(() => [rnd(2, 6), rnd(1, 7), rnd(-9, 9, [0])], ([, y, z]) => pgcd(y, z) === 1);
N = poly([g * a, g * b, 0]); D = `${g}x`; R = [a, b]; non = '$x \\neq 0$';
F = [{ a: repPoly([a + g * b, 0]), m: 'Tu n\'as divisé que le premier terme. On met le facteur commun devant tout le numérateur avant de simplifier.' }, { a: repPoly([g * a, g * b]), m: `Tu as simplifié par $x$. On peut encore simplifier par $${g}$, en haut et en bas.` }, { a: repPoly([a, b, 0]), m: `Tu as simplifié par $${g}$. On peut encore simplifier par $x$, en haut et en bas.` }, { a: repPoly([a, g * b]), m: `Le second terme aussi se divise par $${g}$.` }];
sol = `On met $${g}x$ en facteur au numérateur : $${N} = ${g}x${lin(a, b)}$.`;
} else {
const [q, m] = cherche(() => [rnd(-7, 7, [0]), rnd(2, 9)], ([x, y]) => y !== x && y !== 2 * x && y !== -2 * x && Math.abs(x) > 1), U = lin(1, q);
N = `${poly([1, 0, -q * q])} + ${m}${U}`; D = poly([1, q]); R = [1, m - q]; non = `$x \\neq ${-q}$`;
F = [{ a: repPoly([1, 0, m - q * q]), m: 'Tu n\'as simplifié que le dernier terme. Le facteur doit être commun à **tout** le numérateur.' }, { a: repPoly([1, -q]), m: `Tu as simplifié la différence de deux carrés, mais le terme $${m}${U}$ a disparu.` }, { a: repPoly([1, m + q]), m: `Revois la factorisation de $${poly([1, 0, -q * q])}$ : quel facteur reste-t-il quand on a retiré $${U}$ ?` }];
sol = `On factorise d'abord $${poly([1, 0, -q * q])} = ${lin(1, -q)}${lin(1, q)}$. Le facteur $${U}$ est alors commun : le numérateur est égal à $${U}[${lin(1, -q)} + ${m}]$, soit $${U}${lin(...R)}$.`;
}
return exo({
title: 'Simplifier un quotient en factorisant', skill: 'Simplifier une expression fractionnaire',
statement: `Pour ${non}, simplifier au maximum :\n\n$$${t([N, D])}$$${ECRIRE1}`, answer: repPoly(R), answerType: DEV,
hint1: 'On ne simplifie qu\'un facteur commun à tout le numérateur et au dénominateur. Commence par factoriser le numérateur.', hint2: `Fais apparaître $${v === 1 ? D : `(${D})`}$ en facteur au numérateur.`,
solution: `${sol}\n\nPour ${non}, on simplifie par $${v === 1 ? D : `(${D})`}$, qui n'est pas nul. Il reste $${poly(R)}$.`, fautes: F
});
},
() => {
const k = rnd(0, 3), [U, s] = cherche(() => [rnd(2, 6), rnd(1, 3)], ([x, y]) => x > y && x * y <= 15 && x - y !== y), m = (U - s) / 2, M = 5 * ((U + s) / 2) ** 2, h0 = 5 * U * s;
const Q = [['Quelle est la hauteur **maximale** de la balle, en mètres ?', M], ['Au bout de combien de secondes la balle touche-t-elle l\'eau ?', U], [`Au bout de combien de secondes la balle repasse-t-elle à la hauteur de départ, $${h0}$ m ?`, U - s], ['Au bout de combien de secondes la balle est-elle **au plus haut** ?', m]][k];
const f = { M: { a: rep(M), m: 'C\'est la hauteur maximale, en mètres. Relis la question.' }, U: { a: String(U), m: 'À cet instant, la hauteur est nulle : la balle arrive dans l\'eau. Relis la question.' }, m: { a: rep(m), m: 'À cet instant, la balle est au plus haut. Relis la question.' }, h: { a: String(h0), m: 'C\'est la hauteur au départ, pour $t = 0$. La balle monte ensuite.' }, s: { a: String(-s), m: 'Un temps après le lancer est positif. L\'équation a une autre solution.' }, d: { a: rep(U - s), m: 'À cet instant, la balle est à la même hauteur qu\'au départ. Relis la question.' }, z: { a: '0', m: 'C\'est l\'instant du lancer. On cherche un instant plus tard.' } };
return exo({
title: 'Trois formes pour la hauteur d\'une balle', skill: 'Choisir la forme adaptée d\'une expression',
statement: `Du haut d'une falaise, on lance une balle vers le haut. Elle retombe dans la mer. Sa hauteur au-dessus de l'eau, en mètres, $t$ secondes après le lancer, est donnée par trois formes de la même expression :\n\n$$\\begin{aligned} h(t) &= ${poly([-5, 5 * (U - s), h0], 't')} \\\\ &= 5(${U} - t)(t + ${s}) \\\\ &= ${nb(M)} - 5(t - ${nb(m)})^2 \\end{aligned}$$\n\n${Q[0]}`, answer: rep(Q[1]),
hint1: 'Chaque forme répond vite à une question : valeur nulle, valeur de départ, ou plus grande valeur. Laquelle te sert ici ?', hint2: ['Un carré n\'est jamais négatif : quand $h(t)$ est-il le plus grand possible ?', 'Au niveau de l\'eau, $h(t) = 0$. Un produit est nul si l\'un de ses facteurs est nul.', `Dans la forme développée, on veut $h(t) = ${h0}$ : les termes en $t$ doivent donner $0$.`, 'Un carré n\'est jamais négatif : pour quelle valeur de $t$ est-il nul ?'][k],
solution: [`La balle est au plus haut quand on soustrait le moins possible. Or $5(t - ${nb(m)})^2 \\geqslant 0$, et ce nombre est nul pour $t = ${nb(m)}$.\n\nLa hauteur maximale est donc $${nb(M)}$ m.`, `La balle touche l'eau quand la hauteur est nulle. Avec la forme factorisée, $${U} - t = 0$ ou $t + ${s} = 0$, donc $t = ${U}$ ou $t = -${s}$.\n\nLe temps est positif : la balle touche l'eau au bout de $${U}$ s.`, `Avec la forme développée, la hauteur vaut $${h0}$ quand $${poly([-5, 5 * (U - s), 0], 't')} = 0$, soit $5t(${U - s} - t) = 0$.\n\nOn trouve $t = 0$ (le lancer) ou $t = ${U - s}$ : la balle repasse à cette hauteur au bout de $${U - s}$ s.`, `La balle est au plus haut quand on soustrait le moins possible, donc quand le carré $(t - ${nb(m)})^2$ est nul.\n\nC'est au bout de $${nb(m)}$ s.`][k],
fautes: [[f.m, f.h, { a: rep(5 * m * m), m: 'Tu as utilisé seulement une partie de la forme avec un carré. Pour quelle valeur de $t$ ce carré est-il nul ?' }], [f.s, f.m, f.d], [f.z, f.m, f.U], [f.d, f.M, f.U, { a: rep(-m), m: 'Un temps après le lancer est positif. Quelle valeur annule la parenthèse ?' }]][k]
});
},
() => {
const [sujet, etapes, retenir] = pick([
['La somme des carrés de deux entiers consécutifs est toujours impaire.', ['Deux entiers consécutifs s\'écrivent $n$ et $n + 1$, avec $n$ entier.', 'La somme de leurs carrés s\'écrit $n^2 + (n + 1)^2$.', 'En développant, on obtient $n^2 + n^2 + 2n + 1$, c\'est-à-dire $2n^2 + 2n + 1$.', 'En mettant $2$ en facteur dans les deux premiers termes, on trouve $2(n^2 + n) + 1$.', 'Donc le résultat est un nombre pair plus $1$ : il est impair.'], 'Pour démontrer une parité, on fait apparaître $2 \\times$ (un entier), avec ou sans $+ 1$.'],
['Si on ajoute $1$ au produit de deux entiers impairs consécutifs, on obtient un carré.', ['Deux entiers impairs consécutifs s\'écrivent $2n - 1$ et $2n + 1$, avec $n$ entier.', 'Leur produit, augmenté de $1$, s\'écrit $(2n - 1)(2n + 1) + 1$.', 'En développant avec $(a - b)(a + b) = a^2 - b^2$, on obtient $4n^2 - 1 + 1$.', 'En réduisant, on trouve $4n^2$.', 'Donc le résultat est égal à $(2n)^2$ : c\'est le carré d\'un entier.'], 'Une identité remarquable évite de développer terme à terme.'],
['La différence des carrés de deux entiers impairs consécutifs est un multiple de $8$.', ['Deux entiers impairs consécutifs s\'écrivent $2n - 1$ et $2n + 1$, avec $n$ entier.', 'La différence de leurs carrés s\'écrit $(2n + 1)^2 - (2n - 1)^2$.', 'En développant chaque carré, on obtient $4n^2 + 4n + 1 - (4n^2 - 4n + 1)$.', 'En supprimant la parenthèse et en réduisant, on trouve $8n$.', 'Donc le résultat est le produit de $8$ par un entier : c\'est un multiple de $8$.'], 'On garde la parenthèse après un signe « moins », puis on change tous les signes.'],
['Le produit de trois entiers consécutifs, augmenté de celui du milieu, est un cube.', ['Trois entiers consécutifs s\'écrivent $n - 1$, $n$ et $n + 1$, avec $n$ entier.', 'Leur produit, augmenté de celui du milieu, s\'écrit $(n - 1) \\times n \\times (n + 1) + n$.', 'En développant $(n - 1)(n + 1) = n^2 - 1$, on obtient $n(n^2 - 1) + n$.', 'En distribuant $n$ puis en réduisant, on trouve $n^3 - n + n$, soit $n^3$.', 'Donc le résultat est le cube de l\'entier du milieu.'], 'Nommer $n$ l\'entier du milieu donne des calculs plus simples.']]);
return ordre({ titre: 'Une propriété des entiers à démontrer', competence: 'Démontrer avec le calcul littéral', sujet: `On veut démontrer : « ${sujet} »`, etapes, retenir, redaction: true, indice: 'On nomme les entiers, on traduit la phrase par une expression, on développe, on réduit, puis on conclut.' });
},
() => {
const v = pick([0, 0, 1, 2]), [q, p0, S, st] = cherche(() => { const x = pick([2, 3, 4, 5]), y = rnd(1, 6), e = rnd(3, 7), w = y * x ** e; return [x, y, pick([w, w, w + rnd(1, w)]), pick(['<', '<='])]; }, ([x, y, w]) => w <= 3000 && w > 20 && y !== x);
let n = 0, p = p0, av = p0; const suite = [p0]; const d = v === 2 ? 2 ** rnd(6, 9) * pick([1, 3]) : 0;
if (v === 2) { p = d; suite[0] = d; const lim = pick([20, 30, 25, 18, 24]); while (st === '<' ? p > lim : p >= lim) { av = p; p /= 2; n++; suite.push(p); } return finir(['n = 0', `p = ${d}`, `while p ${st === '<' ? '>' : '>='} ${lim}:`, '    p = p / 2', '    n = n + 1', 'print(n)'], `$p$ ${st === '<' ? 'n\'est plus supérieur à' : 'est plus petit que'} $${lim}$`); }
while (st === '<' ? p < S : p <= S) { av = p; p *= q; n++; suite.push(p); }
return finir(['n = 0', `p = ${p0}`, `while p ${st} ${S}:`, `    p = p * ${q}`, '    n = n + 1', `print(${v === 1 ? 'p' : 'n'})`], `$p$ ${st === '<' ? 'n\'est plus inférieur à' : 'dépasse'} $${nb(S)}$`);
function finir(code, fin) {
const P = v === 1;
return exo({
title: 'Une boucle sur les puissances', skill: 'Lire une boucle non bornée en Python',
statement: `Voici un programme en Python.${programme(code, 'python')}Quel nombre affiche-t-il ?`, answer: rep(P ? p : n),
hint1: 'Fais un tableau avec les valeurs successives de p et de n. La condition est testée avant chaque passage dans la boucle.', hint2: `Au début, p vaut $${nb(suite[0])}$. Après un passage, p vaut $${nb(suite[1])}$ et n vaut $1$. Continue, en surveillant la condition.`,
solution: `Les valeurs successives de p sont : ${suite.map((x) => `$${nb(x)}$`).join(', ')}.\n\nLa boucle s'arrête dès que ${fin}, après $${n}$ passages. Le programme affiche ${P ? 'la valeur de p' : 'la valeur de n'} : $${nb(P ? p : n)}$.`,
fautes: P ? [{ a: rep(av), m: 'Avec cette valeur, la condition est encore vraie : la boucle fait un passage de plus.' }, { a: String(n), m: 'C\'est la valeur de n, le nombre de passages. Regarde ce qui est écrit dans la dernière ligne.' }, { a: String(p * q), m: 'Avec la valeur précédente de p, la condition est déjà fausse : la boucle s\'est arrêtée avant.' }]
: [{ a: [String(n - 1), String(n + 1)], m: 'Refais le tableau passage par passage. n vaut $0$ avant la boucle, et la condition est testée avant chaque passage.' }, { a: rep(p), m: 'C\'est la dernière valeur de p. Regarde ce qui est écrit dans la dernière ligne.' }]
});
}
}
],
4: [
() => {
const k = rnd(1, 4), n = cherche(() => rnd(6, 45), (x) => x !== k), D = k * (2 * n + k), g = rnd(0, 1), R = g ? n + k : n;
return exo({
title: 'Deux entiers et la différence de leurs carrés', skill: 'Mettre un problème en équation avec une identité',
statement: `${k === 1 ? 'Deux entiers naturels se suivent.' : `La différence de deux entiers naturels est $${k}$.`} La différence de leurs carrés est $${D}$. Quel est le plus **${g ? 'grand' : 'petit'}** de ces deux entiers ?`, answer: String(R),
hint1: 'Nomme $n$ le plus petit. Écris le plus grand en fonction de $n$, puis la différence des carrés.', hint2: `$(n + ${k})^2 - n^2 = ${D}$. Développe, ou factorise avec $a^2 - b^2$ : les $n^2$ disparaissent.`,
solution: `On note $n$ le plus petit. Le plus grand est $n + ${k}$. La différence des carrés se factorise :\n\n$$\\begin{aligned} &(n + ${k})^2 - n^2 \\\\ &= [(n + ${k}) - n][(n + ${k}) + n] \\\\ &= ${k === 1 ? '2n + 1' : `${k}(2n + ${k})`} \\end{aligned}$$\n\nDonc ${k === 1 ? '' : `$${k}(2n + ${k}) = ${D}$, soit `}$2n + ${k} = ${D / k}$, et $n = ${n}$. Les deux entiers sont $${n}$ et $${n + k}$ : le plus ${g ? 'grand' : 'petit'} est $${R}$.\n\nOn vérifie : $${n + k}^2 - ${n}^2 = ${nb((n + k) ** 2)} - ${nb(n * n)} = ${D}$.`,
fautes: [{ a: String(g ? n : n + k), m: 'C\'est l\'un des deux entiers, mais pas celui qui est demandé. Relis la question.' }, { a: String(D / k), m: 'C\'est la somme des deux entiers. Il reste à trouver chacun d\'eux.' }, { a: k === 2 ? rep(D, 4) : [rep(D, 2), rep(D, 2 * k)], m: 'Tu as divisé trop tôt : dans le développement, il reste un nombre à soustraire avant de diviser.' }]
});
},
() => {
const m = rnd(3, 5), w = cherche(() => rnd(6, 16), (x) => x > m), j = m - 1, D = j * j * w, u = 42;
let s = ''; for (let i = 0; i < m; i++) for (let k = 0; k < m; k++) { const c = i % j === 0 && k % j === 0; s += rect(k * u, i * u, u, u, c ? { fond: i === k ? C.bleu : C.orange, f: 0.3, w: 1.5 } : { w: 1 }); }
s += T(u / 2, u / 2 + 6, 'n', GROS) + T(u * (m - 0.5), u / 2 + 6, 'A', GROS) + T(u / 2, u * (m - 0.5) + 6, 'B', GROS) + T(u * (m - 0.5), u * (m - 0.5) + 6, 'E', GROS);
return exo({
title: 'Un carré dans un tableau de nombres', skill: 'Démontrer une propriété avec une lettre',
statement: `On écrit les entiers $1$, $2$, $3$… dans un tableau, ligne après ligne, toujours avec le même nombre de colonnes. On entoure un carré de $${m}$ lignes sur $${m}$ colonnes.${fig(`Carré de ${m} lignes et ${m} colonnes. Coin en haut à gauche : n. En haut à droite : A. En bas à gauche : B. En bas à droite : E.`, s)}Quel que soit le carré choisi, $A \\times B - n \\times E = ${D}$. Combien de **colonnes** le tableau a-t-il ?`, answer: String(w),
hint1: 'Note $c$ le nombre de colonnes. Quand on descend d\'une ligne, de combien le nombre augmente-t-il ?', hint2: `$A = n + ${j}$ et $B = n + ${j}c$. Exprime $E$, puis développe $A \\times B - n \\times E$.`,
solution: `On note $c$ le nombre de colonnes. On ajoute $1$ en allant d'une case vers la droite, et $c$ en descendant d'une ligne.\n\nDonc $A = n + ${j}$, $B = n + ${j}c$ et $E = n + ${j}c + ${j}$.\n\n$$\\begin{aligned} A \\times B &= n^2 + ${j}nc + ${j}n + ${j * j}c \\\\ n \\times E &= n^2 + ${j}nc + ${j}n \\end{aligned}$$\n\nLa différence est $${j * j}c$, quel que soit $n$. On a $${j * j}c = ${D}$, donc $c = ${w}$ : le tableau a $${w}$ colonnes.`,
fautes: [{ a: rep(D, j), m: `D'un coin au coin opposé, il y a $${j}$ pas à droite **et** $${j}$ pas vers le bas. Développe complètement $A \\times B$.` }, { a: rep(D, m * m), m: `Entre deux coins, compte les déplacements et non les cases : on se déplace de $${j}$ cases, pas de $${m}$.` }, { a: String(m), m: 'C\'est le nombre de colonnes du carré entouré, pas celui du tableau.' }, { a: String(D), m: 'Ce serait le cas pour un carré de $2$ cases sur $2$. Ici, le carré est plus grand : exprime $A$, $B$ et $E$ avec $n$.' }]
});
},
() => {
const [s, A] = cherche(() => [rnd(9, 24), rnd(12, 120)], ([x, y]) => x * x > 4.4 * y && x * x < 5.6 * y && !Number.isInteger(Math.sqrt(x * x - 4 * y))), r = Math.sqrt(s * s - 4 * A), h = 190 * (s - r) / (s + r), R = s * s - 2 * A;
return exo({
title: 'La diagonale d\'un rectangle inconnu', skill: 'Utiliser une identité dans un problème',
statement: `Un rectangle a pour périmètre $${2 * s}$ cm et pour aire $${A}$ cm². On note $d$ la longueur de sa diagonale, en centimètres.${fig(`Rectangle avec une diagonale de longueur d. Périmètre : ${2 * s} cm. Aire : ${A} cm². Les côtés ne sont pas donnés.`, rect(0, 0, 190, h, { fond: C.bleu, f: 0.12 }) + L(0, h, 190, 0, { c: C.rouge, w: 2.5 }) + T(100, h / 2 - 14, 'd', { t: 17, c: C.rouge, h: 1 }))}Sans chercher les côtés, calculer $d^2$.`, answer: String(R),
hint1: 'Note $a$ et $b$ les deux côtés. Que valent $a + b$, $ab$, et $d^2$ en fonction de $a$ et de $b$ ?', hint2: `$a + b = ${s}$ et $ab = ${A}$. Développe $(a + b)^2$ pour y voir apparaître $a^2 + b^2$.`,
solution: `On note $a$ et $b$ les côtés. Le demi-périmètre donne $a + b = ${s}$, et l'aire donne $ab = ${A}$.\n\nD'après le théorème de Pythagore, $d^2 = a^2 + b^2$. Or $(a + b)^2 = a^2 + 2ab + b^2$, donc :\n\n$$\\begin{aligned} d^2 &= (a + b)^2 - 2ab \\\\ &= ${s}^2 - 2 \\times ${A} = ${R} \\end{aligned}$$`,
fautes: [{ a: String(s * s), m: 'Tu as calculé $(a + b)^2$. Ce n\'est pas $a^2 + b^2$ : il y a un double produit à retirer.' }, { a: String(s * s - A), m: 'Dans le développement de $(a + b)^2$, le produit $ab$ apparaît deux fois.' }, { a: String(4 * s * s - 2 * A), m: 'Tu as utilisé le périmètre entier. La somme d\'une longueur et d\'une largeur n\'en est que la moitié.' }, { a: String(s * s + 2 * A), m: 'Le double produit est contenu dans $(a + b)^2$ : pour obtenir $a^2 + b^2$, on le retire.' }, { a: String(s * s - 4 * A), m: 'Tu as calculé $(a - b)^2$. On cherche $a^2 + b^2$.' }]
});
},
() => {
const v = rnd(0, 2), N = v === 1 ? pick([500, 1000, 2000, 5000, 250]) : rnd(1100, 9800), [k, l] = cherche(() => [rnd(2, 9), rnd(2, 9)], ([x, y]) => x !== y && x > 2 && y > 2), n = (x) => nb(N + x);
const [E, R, F, sol, h] = [
[`${n(0)}^2 - ${n(-k)} \\times ${n(k)}`, k * k, [{ a: String(-k * k), m: 'Écris le produit développé entre parenthèses : le « moins » placé devant change le signe de ses deux termes.' }, { a: '0', m: 'Le produit n\'est pas égal au carré : développe-le avec $(a - b)(a + b)$.' }, { a: String(k), m: 'On soustrait le carré de l\'écart, et non l\'écart.' }, { a: String(2 * k), m: 'Ce nombre est l\'écart entre les deux facteurs du produit. Développe $(a - b)(a + b)$.' }],
`On note $a = ${n(0)}$. Les facteurs du produit sont $a - ${k}$ et $a + ${k}$ :\n\n$$a^2 - (a - ${k})(a + ${k}) = a^2 - (a^2 - ${k * k}) = ${k * k}$$`, `Note $a = ${n(0)}$. Les deux facteurs du produit s'écrivent $a - ${k}$ et $a + ${k}$.`],
[`${n(k)}^2 - ${n(-k)}^2`, 4 * k * N, [{ a: String(4 * k * k), m: 'Tu as calculé le carré de la différence. Ici, c\'est la différence de deux carrés.' }, { a: String(2 * k * N), m: 'L\'un des deux facteurs est juste, l\'autre non. Recalcule la somme et la différence des deux nombres.' }, { a: String(2 * k), m: 'C\'est la différence des deux nombres. Il faut encore la multiplier par leur somme.' }, { a: String(2 * N), m: 'C\'est la somme des deux nombres. Il faut encore la multiplier par leur différence.' }, { a: '0', m: 'Les deux nombres sont différents, leurs carrés aussi.' }],
`C'est une différence de deux carrés. On utilise $a^2 - b^2 = (a - b)(a + b)$ :\n\n$$(${n(k)} - ${n(-k)})(${n(k)} + ${n(-k)}) = ${2 * k} \\times ${nb(2 * N)} = ${nb(4 * k * N)}$$`, 'Utilise $a^2 - b^2 = (a - b)(a + b)$ : la différence et la somme sont faciles à calculer.'],
[`${n(-k)} \\times ${n(k)} - ${n(-l)} \\times ${n(l)}`, l * l - k * k, [{ a: String(k * k - l * l), m: 'Écris le second développement entre parenthèses : le « moins » placé devant change le signe de ses deux termes.' }, { a: '0', m: 'Les deux produits ne sont pas égaux : développe chacun d\'eux avec $(a - b)(a + b)$.' }, { a: String(-k * k - l * l), m: 'Le « moins » porte sur toute la parenthèse du second développement : son dernier terme change aussi de signe.' }, { a: [String(l - k), String(2 * l - 2 * k)], m: 'Dans chaque développement, on soustrait le carré de l\'écart, et non l\'écart.' }],
`On note $a = ${n(0)}$. Les produits s'écrivent $(a - ${k})(a + ${k})$ et $(a - ${l})(a + ${l})$ :\n\n$$\\begin{aligned} &(a^2 - ${k * k}) - (a^2 - ${l * l}) \\\\ &= a^2 - ${k * k} - a^2 + ${l * l} = ${l * l - k * k} \\end{aligned}$$`, `Note $a = ${n(0)}$. Le premier produit s'écrit $(a - ${k})(a + ${k})$. Fais de même pour le second.`]
][v];
return exo({
title: 'Un grand calcul sans calculatrice', skill: 'Choisir une identité pour simplifier un calcul',
statement: `Calculer ce nombre, sans calculatrice et sans poser d'opération :\n\n$$${E}$$`, answer: String(R),
hint1: v === 1 ? 'Ne calcule pas les carrés. Quelle identité transforme une différence de deux carrés en produit ?' : 'Tous ces nombres sont proches d\'un même entier. Donne-lui un nom, par exemple $a$, et écris les autres avec $a$.', hint2: h, solution: sol, fautes: F
});
},
() => {
const [m, d, r] = cherche(() => [rnd(2, 6), rnd(1, 6), rnd(7, 30)], ([x, y, z]) => z - y >= 4 && z !== 2 * y && z % x !== 0), c = m * d + r, R = r - d, autres = [...Array(R).keys()].filter((n) => r % (n + d) === 0).map(String);
return exo({
title: 'Un quotient qui doit être entier', skill: 'Transformer une écriture fractionnaire',
statement: `Pour un entier naturel $n$, on considère le quotient :\n\n$$\\frac{${poly([m, c], 'n')}}{n + ${d}}$$\n\nQuel est le **plus grand** entier $n$ pour lequel ce quotient est un nombre entier ?`, answer: String(R),
hint1: `Fais apparaître $n + ${d}$ au numérateur : combien vaut $${m}(n + ${d})$, et que faut-il ajouter ?`, hint2: `Le numérateur est égal à $${m}(n + ${d}) + ${r}$. Coupe le quotient en deux.`,
solution: `On fait apparaître le dénominateur au numérateur : $${poly([m, c], 'n')} = ${m}(n + ${d}) + ${r}$. Donc :\n\n$$\\frac{${poly([m, c], 'n')}}{n + ${d}} = ${m} + \\frac{${r}}{n + ${d}}$$\n\nCe nombre est entier quand $n + ${d}$ divise $${r}$. Le plus grand diviseur de $${r}$ est $${r}$ : on prend $n + ${d} = ${r}$, donc $n = ${R}$.\n\nLe quotient vaut alors $${m} + 1 = ${m + 1}$. Au-delà, $\\dfrac{${r}}{n + ${d}}$ est compris entre $0$ et $1$ : le quotient n'est plus entier.`,
fautes: [{ a: String(r), m: `C'est la valeur que doit prendre le dénominateur $n + ${d}$. Trouve ensuite $n$.` }, ...(autres.length ? [{ a: autres, m: 'Pour ce nombre, le quotient est bien entier. Mais un entier plus grand convient aussi.' }] : []), { a: String(c), m: 'Calcule le quotient pour ce nombre : il n\'est pas entier. Fais d\'abord apparaître le dénominateur au numérateur.' }, { a: String(c - d), m: `Tu as cherché à diviser $${c}$ par $n + ${d}$. Mais le terme $${m}n$ compte aussi : fais apparaître $${m}(n + ${d})$.` }]
});
},
() => {
const k = rnd(0, 2), [p, m, g] = cherche(() => [rnd(12, 24), rnd(2, 5), pick([10, 20, 5])], ([x, y]) => x - 2 * y >= 7 && x - 2 * y !== y), u = p - 2 * m, M = g * (u + m) ** 2, R0 = g * p * u;
const [lieu, qui] = pick([['Un petit théâtre', 'spectateurs'], ['Un musée', 'visiteurs'], ['Une patinoire', 'patineurs']]);
return exo({
title: 'Le prix qui rapporte le plus', skill: 'Choisir la forme adaptée pour optimiser',
statement: `${lieu} vend l'entrée $${p}$ € et accueille $${g * u}$ ${qui} par jour. Une étude prévoit $${g}$ ${qui} de plus par jour pour chaque baisse de $1$ € du prix. Pour une baisse de $x$ euros, avec $0 \\leqslant x \\leqslant ${p}$, la recette d'un jour, en euros, est :\n\n$$\\begin{aligned} R(x) &= (${p} - x)(${g * u} + ${g}x) \\\\ &= ${poly([-g, 2 * g * m, R0]).replace(String(R0), nb(R0))} \\\\ &= ${nb(M)} - ${g}(x - ${m})^2 \\end{aligned}$$\n\n${['Quelle est la recette **maximale** d\'un jour, en euros ?', 'À quel **prix** faut-il vendre l\'entrée pour que la recette soit la plus grande possible, en euros ?', `Pour $x = 0$, la recette est de $${nb(R0)}$ €. À quel **autre prix** la recette est-elle la même, en euros ?`][k]}`, answer: String([M, p - m, u][k]),
hint1: 'Choisis d\'abord la forme de $R(x)$ qui répond à la question. Et relis ce que représente $x$.', hint2: ['Un carré n\'est jamais négatif : quand soustrait-on le moins possible ?', 'La recette est maximale quand le carré est nul. La valeur de $x$ trouvée est une baisse, pas un prix.', `Avec la forme développée, on cherche $x$ non nul tel que les termes en $x$ donnent $0$. C'est une baisse, pas un prix.`][k],
solution: [`On utilise la forme avec un carré. Comme $${g}(x - ${m})^2 \\geqslant 0$, la recette ne dépasse jamais $${nb(M)}$.\n\nElle vaut $${nb(M)}$ € quand le carré est nul, pour une baisse de $${m}$ € : c'est la recette maximale.`, `Avec la forme qui contient un carré, la recette est maximale quand $(x - ${m})^2 = 0$, donc pour une baisse de $${m}$ €.\n\nLe prix de l'entrée est alors $${p} - ${m} = ${p - m}$ €.`, `Avec la forme développée, on veut $${poly([-g, 2 * g * m, 0])} = 0$, c'est-à-dire $${g}x(${2 * m} - x) = 0$.\n\nOn trouve $x = 0$ ou $x = ${2 * m}$. Une baisse de $${2 * m}$ € donne le prix $${p} - ${2 * m} = ${u}$ €.`][k],
fautes: [[{ a: String(R0), m: 'C\'est la recette sans baisse de prix. Une autre valeur de $x$ rapporte davantage.' }, { a: String(m), m: 'C\'est la baisse de prix qui donne la plus grande recette. On demande cette recette.' }, { a: String(p - m), m: 'C\'est un prix d\'entrée. On demande la recette d\'un jour.' }], [{ a: String(m), m: 'C\'est la baisse du prix, et non le prix de l\'entrée.' }, { a: String(M), m: 'C\'est la recette d\'un jour. On demande le prix de l\'entrée.' }, { a: String(p + m), m: 'Le prix baisse de $x$ euros : tu l\'as augmenté.' }, { a: String(u), m: 'À ce prix, la recette est la même qu\'au départ : ce n\'est pas la plus grande.' }], [{ a: String(2 * m), m: 'C\'est la baisse du prix, et non le prix de l\'entrée.' }, { a: String(p), m: 'C\'est le prix de départ. On cherche un autre prix.' }, { a: String(p - m), m: 'À ce prix, la recette est la plus grande possible. On cherche la même recette qu\'au départ.' }, { a: String(p + 2 * m), m: 'Le prix baisse de $x$ euros : tu l\'as augmenté.' }]][k]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["2N2"] = "e264e4";
