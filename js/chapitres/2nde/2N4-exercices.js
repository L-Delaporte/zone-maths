// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures2nde.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementsLycee.js, js/familles/2N1.js, js/familles/2N2.js, js/familles/2N3.js, js/familles/2N4.js, js/familles/2N5.js, js/familles/2A1.js, js/familles/2A2.js, js/familles/2A3.js, js/familles/2G1.js, js/familles/2G2.js, js/familles/2G3.js, js/familles/2S1.js, js/familles/2S2.js, js/familles/2S3.js, js/familles/2S4.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_2N4_chain(...p) {
return p.filter((s, i) => i === 0 || s !== p[i - 1]).join(' \\iff ');
},
gen_2N4(tier) {
const xq = this._lyX('2N4', tier, [1, 2, 1, 1][tier - 1]);
if (xq) return xq;
const L = (a, b) => this._2nd_lin(a, b);
const iv = (lc, a, b, rc) => this._2nd_iv(lc, a, b, rc);
if (tier === 1) {
const kind = this.randInt(0, 3);
let a = this.randInt(1, 5);
let b = this.randNonZero(-9, 9);
let c = this.randInt(1, 4);
let d = this.randNonZero(-9, 9);
if (kind === 0) { a = 1; c = this.randInt(1, 3); }
let expr;
if (kind === 3) {
expr = `${this.coefStr(a, 'x')}${L(c, d)}`;
b = 0;
} else {
expr = `${L(a, b)}${L(c, d)}`;
}
const r1 = -b / a;
const r2 = -d / c;
const roots = [[-b, a], [-d, c]].sort((u, v) => u[0] / u[1] - v[0] / v[1]);
const same = Math.abs(r1 - r2) < 1e-12;
const S = same ? `S = \\{${this.frac(roots[0][0], roots[0][1])}\\}` : `S = \\{${this.frac(roots[0][0], roots[0][1])} ; ${this.frac(roots[1][0], roots[1][1])}\\}`;
const wrong = [
same ? `S = \\{${this.frac(roots[0][0], roots[0][1])} ; ${this.frac(-roots[0][0], roots[0][1])}\\}` : `S = \\{${this.frac(-roots[0][0], roots[0][1])} ; ${this.frac(-roots[1][0], roots[1][1])}\\}`,
b === 0 ? `S = \\{${d}\\}` : `S = \\{${b} ; ${d}\\}`,
`S = \\{${this.frac(-a, b === 0 ? 1 : b)} ; ${this.frac(-c, d)}\\}`,
same ? '\\emptyset' : `S = \\{${this.frac(roots[0][0], roots[0][1])}\\}`,
`S = \\{${this.frac(-b, 1)} ; ${this.frac(-d, 1)}\\}`
];
return this._xa(same ? null : [`(${this._xf(roots[0][0], roots[0][1])};${this._xf(roots[1][0], roots[1][1])})`, 'Saisir les deux solutions dans l\'ordre croissant : (x1 ; x2).'], '2N4', 1, 'Équation produit nul',
'Appliquer : un produit est nul si et seulement si l\'un de ses facteurs est nul',
`Résoudre dans $\\mathbb{R}$ l'équation : $${expr} = 0$.`,
`$${S}$`, wrong.map((s) => `$${s}$`),
'Un produit de facteurs est nul si et seulement si au moins un des facteurs est nul.',
'Résous séparément chaque équation du premier degré.',
`$${expr} = 0 \\iff ${kind === 3 ? this.coefStr(a, 'x') : this.poly([[a, 'x'], [b, '']])} = 0$ ou $${this.poly([[c, 'x'], [d, '']])} = 0$, soit $x = ${this.frac(-b, a)}$ ou $x = ${this.frac(-d, c)}$.${same ? ' Les deux facteurs ont la même racine : il n\'y a qu\'une seule solution.' : ''} Donc $${S}$.`
);
}
if (tier === 2) {
if (Math.random() < 0.5) {
const a = this.randNonZero(-6, 6);
const b = this.randNonZero(-9, 9);
const pos = Math.random() < 0.5;
const large = Math.random() < 0.5;
const r = this.frac(-b, a);
const sym = pos ? (large ? '\\ge' : '>') : (large ? '\\le' : '<');
const goRight = (a > 0) === pos;
const ans = goRight ? iv(large, r, '+\\infty', false) : iv(false, '-\\infty', r, large);
const opp = goRight ? iv(false, '-\\infty', r, large) : iv(large, r, '+\\infty', false);
const flip = goRight ? iv(!large, r, '+\\infty', false) : iv(false, '-\\infty', r, !large);
const r2 = this.frac(b, a);
return this.makeMcq('2N4', 2, 'Inéquation du premier degré',
'Résoudre $ax + b > 0$ en tenant compte du signe de $a$',
`Résoudre dans $\\mathbb{R}$ l'inéquation $${this.poly([[a, 'x'], [b, '']])} ${sym} 0$.`,
`$S = ${ans}$`,
[`$S = ${opp}$`, `$S = ${flip}$`, `$S = ${goRight ? iv(large, r2, '+\\infty', false) : iv(false, '-\\infty', r2, large)}$`, `$S = ${goRight ? iv(false, '-\\infty', r2, large) : iv(large, r2, '+\\infty', false)}$`],
'Isole $x$ ; si tu divises par un nombre négatif, l\'inégalité change de sens.',
a === 1 ? `${b > 0 ? `Retranche $${b}$` : `Ajoute $${-b}$`} aux deux membres ; le coefficient de $x$ valant $1$, il n'y a pas de division à faire.` : `On obtient $${this.coefStr(a, 'x')} ${sym} ${-b}$ puis on divise par $${a}$${a < 0 ? ' (négatif : on change le sens)' : ''}.`,
`$${this._2N4_chain(`${this.poly([[a, 'x'], [b, '']])} ${sym} 0`, `${this.coefStr(a, 'x')} ${sym} ${-b}`, `x ${goRight ? (large ? '\\ge' : '>') : (large ? '\\le' : '<')} ${r}`)}$. Donc $S = ${ans}$.`
);
}
const a = this.randNonZero(-6, 6);
let c = this.randNonZero(-6, 6);
while (c === a) c = this.randNonZero(-6, 6);
const b = this.randInt(-9, 9);
const d = this.randInt(-9, 9);
const k = a - c;
const m = d - b;
const r = this.frac(m, k);
const strict = Math.random() < 0.5;
const sym = strict ? '<' : '\\le';
const goLeft = k > 0;
const ans = goLeft ? iv(false, '-\\infty', r, !strict) : iv(!strict, r, '+\\infty', false);
return this.makeMcq('2N4', 2, 'Inéquation du premier degré',
'Regrouper les termes en $x$ puis isoler $x$',
`Résoudre dans $\\mathbb{R}$ l'inéquation $${this.poly([[a, 'x'], [b, '']])} ${sym} ${this.poly([[c, 'x'], [d, '']])}$.`,
`$S = ${ans}$`,
[`$S = ${goLeft ? iv(!strict, r, '+\\infty', false) : iv(false, '-\\infty', r, !strict)}$`, `$S = ${goLeft ? iv(false, '-\\infty', r, strict) : iv(strict, r, '+\\infty', false)}$`, `$S = ${goLeft ? iv(false, '-\\infty', this.frac(-m, k), !strict) : iv(!strict, this.frac(-m, k), '+\\infty', false)}$`, `$S = ${goLeft ? iv(false, '-\\infty', this.frac(m, a + c === 0 ? 1 : a + c), !strict) : iv(!strict, this.frac(m, a + c === 0 ? 1 : a + c), '+\\infty', false)}$`],
'Regroupe les $x$ dans un membre et les constantes dans l\'autre.',
k === 1 ? 'Après regroupement, le coefficient de $x$ vaut $1$ : il n\'y a pas de division à faire.' : `On obtient $${this.coefStr(k, 'x')} ${sym} ${m}$.${k < 0 ? ' On divise par un nombre négatif : le sens change.' : ''}`,
`$${this._2N4_chain(`${this.poly([[a, 'x'], [b, '']])} ${sym} ${this.poly([[c, 'x'], [d, '']])}`, `${this.coefStr(k, 'x')} ${sym} ${m}`, `x ${goLeft ? sym : (strict ? '>' : '\\ge')} ${r}`)}$. Donc $S = ${ans}$.`
);
}
if (tier === 3) {
const a = this.randNonZero(-4, 4);
const c = this.randNonZero(-4, 4);
let r1 = this.randInt(-6, 6);
let r2 = this.randInt(-6, 6);
while (r2 === r1) r2 = this.randInt(-6, 6);
const b = -a * r1;
const d = -c * r2;
const lo = Math.min(r1, r2);
const hi = Math.max(r1, r2);
const lead = a * c;
const wantNeg = Math.random() < 0.5;
const large = Math.random() < 0.5;
const sym = wantNeg ? (large ? '\\le' : '<') : (large ? '\\ge' : '>');
const inside = (lead > 0) === wantNeg;
const inS = iv(large, lo, hi, large);
const outS = `${iv(false, '-\\infty', lo, large)} \\cup ${iv(large, hi, '+\\infty', false)}`;
const ans = inside ? inS : outS;
const expr = `${L(a, b)}${L(c, d)}`;
return this.makeMcq('2N4', 3, 'Tableau de signes d\'un produit',
'Résoudre une inéquation produit à l\'aide d\'un tableau de signes',
`Résoudre dans $\\mathbb{R}$ l'inéquation $${expr} ${sym} 0$.`,
`$S = ${ans}$`,
[`$S = ${inside ? outS : inS}$`, `$S = ${inside ? iv(!large, lo, hi, !large) : `${iv(false, '-\\infty', lo, !large)} \\cup ${iv(!large, hi, '+\\infty', false)}`}$`, `$S = ${iv(large, -hi, -lo, large)}$`, `$S = ${iv(false, '-\\infty', lo, large)}$`],
'Étudie le signe de chaque facteur, puis applique la règle des signes dans un tableau.',
`Les facteurs s'annulent en $x = ${r1}$ et $x = ${r2}$.`,
`$${this.poly([[a, 'x'], [b, '']])}$ s'annule en $${r1}$ et est ${a > 0 ? 'positif' : 'négatif'} à sa droite ; $${this.poly([[c, 'x'], [d, '']])}$ s'annule en $${r2}$ et est ${c > 0 ? 'positif' : 'négatif'} à sa droite. Le produit est donc ${lead > 0 ? 'positif' : 'négatif'} à l'extérieur de $[${lo} ; ${hi}]$ et ${lead > 0 ? 'négatif' : 'positif'} entre $${lo}$ et $${hi}$.${this._x2N4tab(a, r1, c, r2, false)}Ainsi $S = ${ans}$.`
);
}
const a = this.randNonZero(-3, 3);
const c = this.randNonZero(-3, 3);
let r1 = this.randInt(-6, 6);
let r2 = this.randInt(-6, 6);
while (r2 === r1) r2 = this.randInt(-6, 6);
const b = -a * r1;
const d = -c * r2;
const lo = Math.min(r1, r2);
const hi = Math.max(r1, r2);
const lead = a * c;
const wantNeg = Math.random() < 0.5;
const large = Math.random() < 0.5;
const sym = wantNeg ? (large ? '\\le' : '<') : (large ? '\\ge' : '>');
const inside = (lead > 0) === wantNeg;
const cl = (x) => large && x === r1;
const inS = iv(cl(lo), lo, hi, cl(hi));
const outS = `${iv(false, '-\\infty', lo, cl(lo))} \\cup ${iv(cl(hi), hi, '+\\infty', false)}`;
const ans = inside ? inS : outS;
const expr = `\\dfrac{${this.poly([[a, 'x'], [b, '']])}}{${this.poly([[c, 'x'], [d, '']])}}`;
return this.makeMcq('2N4', 4, 'Inéquation quotient avec valeur interdite',
'Résoudre une inéquation quotient (tableau de signes, valeur interdite)',
`Résoudre dans $\\mathbb{R}$ l'inéquation $${expr} ${sym} 0$.`,
`$S = ${ans}$`,
[`$S = ${inside ? outS : inS}$`, `$S = ${inside ? iv(large, lo, hi, large) : `${iv(false, '-\\infty', lo, large)} \\cup ${iv(large, hi, '+\\infty', false)}`}$`, `$S = ${inside ? iv(!cl(lo) && lo !== r2, lo, hi, !cl(hi) && hi !== r2) : `${iv(false, '-\\infty', lo, !cl(lo) && lo !== r2)} \\cup ${iv(!cl(hi) && hi !== r2, hi, '+\\infty', false)}`}$`, `$S = ${iv(false, '-\\infty', r1, large)}$`],
'Un quotient a le même signe qu\'un produit, mais le dénominateur ne doit pas s\'annuler.',
`La valeur interdite est $x = ${r2}$ : le crochet y est toujours ouvert.`,
`Le numérateur s'annule en $${r1}$ et le dénominateur en $${r2}$ (valeur interdite). Le quotient est ${lead > 0 ? 'positif' : 'négatif'} à l'extérieur de ces deux valeurs et ${lead > 0 ? 'négatif' : 'positif'} entre elles.${this._x2N4tab(a, r1, c, r2, true)}${large ? `On inclut $${r1}$ (le quotient y est nul) mais jamais $${r2}$.` : 'Inégalité stricte : aucune borne n\'est incluse.'} Donc $S = ${ans}$.`
);
},
_xeq(m, p) {
return `y=${this.polyPlain([m, p])}`;
},
_x2N4lin() {
const a = this.randNonZero(-7, 7);
let c = this.randNonZero(-7, 7);
while (c === a) c = this.randNonZero(-7, 7);
const b = this.randInt(-12, 12);
const d = this.randInt(-12, 12);
if (b === d) return this._x2N4lin();
return this.makeExact('2N4', 1, 'Équation du premier degré',
'Résoudre $ax + b = cx + d$',
`Résoudre dans $\\mathbb{R}$ l'équation $${this.poly([[a, 'x'], [b, '']])} = ${this.poly([[c, 'x'], [d, '']])}$.`,
this._xf(d - b, a - c),
'Regroupe les termes en $x$ dans un membre et les constantes dans l\'autre.',
a - c === 1 ? 'Après regroupement, le coefficient de $x$ vaut $1$ : il n\'y a pas de division à faire.' : `Tu dois obtenir une équation de la forme $${this.coefStr(a - c, 'x')} = ${d - b}$.`,
`$${this._2N4_chain(`${this.poly([[a, 'x'], [b, '']])} = ${this.poly([[c, 'x'], [d, '']])}`, `${this.coefStr(a - c, 'x')} = ${d - b}`, `x = ${this.frac(d - b, a - c)}`)}$.`);
},
_x2N4quo(tier) {
const a = this.randNonZero(-5, 5);
const b = this.randInt(-9, 9);
const c = this.randInt(1, 4);
const d = this.randNonZero(-9, 9);
const k = this.randNonZero(-4, 4);
if (a === k * c || a * d === b * c) return this._x2N4quo(tier);
const xn = k * d - b;
const xd = a - k * c;
if (c * xn + d * xd === 0) return this._x2N4quo(tier);
const num = this.poly([[a, 'x'], [b, '']]);
const den = this.poly([[c, 'x'], [d, '']]);
return this.makeExact('2N4', tier, 'Équation quotient',
'Résoudre $\\frac{A(x)}{B(x)} = k$ en tenant compte de la valeur interdite',
`Résoudre l'équation $\\dfrac{${num}}{${den}} = ${k}$.`,
this._xf(xn, xd),
`Valeur interdite : $${den} \\neq 0$, soit $x \\neq ${this.frac(-d, c)}$.`,
`Pour $x \\neq ${this.frac(-d, c)}$, l'équation équivaut à $${num} = ${k === 1 ? den : k === -1 ? `-(${den})` : `${k}(${den})`}$.`,
`Pour $x \\neq ${this.frac(-d, c)}$ : $${this._2N4_chain(`${num} = ${this.poly([[k * c, 'x'], [k * d, '']])}`, `${this.coefStr(xd, 'x')} = ${xn}`, `x = ${this.frac(xn, xd)}`)}$. Cette valeur n'est pas la valeur interdite : c'est l'unique solution.`);
},
_x2N4ent() {
const a = this.randNonZero(-6, 6);
let c = this.randNonZero(-6, 6);
while (c === a) c = this.randNonZero(-6, 6);
const b = this.randInt(-15, 15);
const d = this.randInt(-15, 15);
const strict = Math.random() < 0.5;
const sym = strict ? '>' : '\\ge';
const ok = (x) => (strict ? a * x + b > c * x + d : a * x + b >= c * x + d);
const k = a - c;
const m = d - b;
const wantMin = k > 0;
let best = null;
for (let x = -60; x <= 60; x++) if (ok(x)) { if (wantMin && best === null) best = x; if (!wantMin) best = x; }
return this.makeExact('2N4', 2, 'Entier solution d\'une inéquation',
'Résoudre une inéquation du premier degré et l\'exploiter',
`Déterminer le ${wantMin ? 'plus petit' : 'plus grand'} nombre entier solution de l'inéquation $${this.poly([[a, 'x'], [b, '']])} ${sym} ${this.poly([[c, 'x'], [d, '']])}$.`,
String(best),
'Résous d\'abord l\'inéquation : regroupe les $x$ dans un membre.',
k === 1 ? 'Après regroupement, le coefficient de $x$ vaut $1$ : il n\'y a pas de division à faire.' : `On obtient $${this.coefStr(k, 'x')} ${sym} ${m}$ ; attention si tu divises par un nombre négatif.`,
`$${this._2N4_chain(`${this.poly([[a, 'x'], [b, '']])} ${sym} ${this.poly([[c, 'x'], [d, '']])}`, `${this.coefStr(k, 'x')} ${sym} ${m}`, `x ${k > 0 ? sym : (strict ? '<' : '\\le')} ${this.frac(m, k)}`)}$${k < 0 ? ' (division par un négatif : le sens change)' : ''}. Le ${wantMin ? 'plus petit' : 'plus grand'} entier qui convient est $${best}$.`,
{ instruction: 'Saisir un nombre entier.' });
},
_x2N4tab(a, r, c, s, q) {
const lo = Math.min(r, s); const hi = Math.max(r, s);
const sg = (k) => (k > 0 ? '+' : '-');
const row = (k, z) => [this.poly([[k, 'x'], [-k * z, '']]), sg(-k), z === lo ? '0' : '', sg(z === lo ? k : -k), z === hi ? '0' : '', sg(k)];
const mk = (z) => (q && z === s ? '||' : '0');
return window.MathsGenerators.atelierTableaux.signes({ x: ['-∞', lo, hi, '+∞'], lignes: [row(a, r), row(c, s), [q ? 'quotient' : 'produit', sg(a * c), mk(lo), sg(-a * c), mk(hi), sg(a * c)]] });
},
_x2N4cnt() {
let r1 = this.randInt(-7, 7);
let r2 = this.randInt(-7, 7);
while (Math.abs(r2 - r1) < 2) r2 = this.randInt(-7, 7);
if (r1 > r2) [r1, r2] = [r2, r1];
const a = this.randChoice([1, -1, 2, -2]);
const c = this.randChoice([1, -1, 3]);
const f = (x) => (a * x - a * r1) * (c * x - c * r2);
const neg = a * c > 0;
const large = Math.random() < 0.5;
const sym = neg ? (large ? '\\le' : '<') : (large ? '\\ge' : '>');
const ok = (x) => (neg ? (large ? f(x) <= 0 : f(x) < 0) : (large ? f(x) >= 0 : f(x) > 0));
let cnt = 0;
for (let x = r1 - 2; x <= r2 + 2; x++) if (ok(x)) cnt++;
const e = r1 === 0 ? `${this.poly([[a, 'x']])}${this._2nd_lin(c, -c * r2)}`
: r2 === 0 ? `${this.poly([[c, 'x']])}${this._2nd_lin(a, -a * r1)}`
: `${this._2nd_lin(a, -a * r1)}${this._2nd_lin(c, -c * r2)}`;
return this.makeExact('2N4', 3, 'Entiers solutions d\'une inéquation produit',
'Résoudre une inéquation produit à l\'aide d\'un tableau de signes',
`Combien de nombres entiers sont solutions de l'inéquation $${e} ${sym} 0$ ?`,
String(cnt),
'Dresse le tableau de signes du produit.',
`Les facteurs s'annulent en $${r1}$ et $${r2}$.`,
`$${this.poly([[a, 'x'], [-a * r1, '']])}$ s'annule en $${r1}$ et est ${a > 0 ? 'positif' : 'négatif'} à sa droite ; $${this.poly([[c, 'x'], [-c * r2, '']])}$ s'annule en $${r2}$ et est ${c > 0 ? 'positif' : 'négatif'} à sa droite. Le produit est donc ${neg ? 'positif' : 'négatif'} à l'extérieur de $[${r1} ; ${r2}]$ et ${neg ? 'négatif' : 'positif'} entre $${r1}$ et $${r2}$.${this._x2N4tab(a, r1, c, r2, false)}L'ensemble des solutions est $${this._2nd_iv(large, r1, r2, large)}$, qui contient $${cnt}$ entier${cnt > 1 ? 's' : ''}.`,
{ instruction: 'Saisir un nombre entier.' });
},
_x2N4mod() {
const ctx = this.randChoice([['une salle de sport', 'séances'], ['un cinéma', 'places'], ['une piscine', 'entrées'], ['une médiathèque', 'locations']]);
const q = this.randInt(7, 15);
const p = q - this.randInt(2, 5);
const F = this.randInt(15, 90);
const n0 = Math.floor(F / (q - p)) + 1;
return this.makeExact('2N4', 4, 'Modéliser par une inéquation',
'Modéliser un problème par une inéquation du premier degré',
`Pour ${ctx[0]}, deux tarifs sont proposés. Tarif A : abonnement de $${F}$ € puis $${p}$ € par ${ctx[1].slice(0, -1)}. Tarif B : $${q}$ € par ${ctx[1].slice(0, -1)}, sans abonnement. À partir de combien ${ctx[1] === 'entrées' ? 'd\'' : 'de '}${ctx[1]} le tarif A est-il strictement plus avantageux ?`,
String(n0),
`Pour $n$ ${ctx[1]}, le tarif A coûte $${F} + ${p}n$ et le tarif B coûte $${q}n$.`,
`Résous l'inéquation $${F} + ${p}n < ${q}n$ avec $n$ entier.`,
`$${F} + ${p}n < ${q}n \\iff ${F} < ${q - p}n \\iff n > ${this.frac(F, q - p)}$${Number.isInteger(F / (q - p)) ? '' : ` $\\approx ${this.dec(F / (q - p), 2)}$`}. Le plus petit entier qui convient est $${n0}$ : à partir de $${n0}$ ${ctx[1]}, le tarif A est plus avantageux.`,
{ instruction: 'Saisir un nombre entier.' });
},
_x2N4sq() {
const r = this.randInt(1, 15);
return this.makeExact('2N4', 1, 'Équation $x^2 = a$',
'Résoudre une équation du type $x^2 = a$',
`Résoudre dans $\\mathbb{R}$ l'équation $x^2 = ${r * r}$.`,
`(${-r};${r})`,
'Si $a > 0$, l\'équation $x^2 = a$ a deux solutions opposées.',
`Cherche les nombres dont le carré vaut $${r * r}$.`,
`$x^2 = ${r * r} \\iff x = -\\sqrt{${r * r}}$ ou $x = \\sqrt{${r * r}}$, soit $x = -${r}$ ou $x = ${r}$.`,
{ instruction: 'Saisir les deux solutions dans l\'ordre croissant : (x1 ; x2).' });
},
_x2N4inv() {
const a = this.randNonZero(-12, 12);
const b = this.randNonZero(-9, 9);
return this.makeExact('2N4', 1, 'Équation $\\frac{a}{x} = b$',
'Résoudre une équation du type $\\frac{a}{x} = b$',
`Résoudre dans $\\mathbb{R}^*$ l'équation $\\dfrac{${a}}{x} = ${b}$.`,
this._xf(a, b),
'Pour $x \\neq 0$, multiplie les deux membres par $x$.',
`On obtient $${this.coefStr(b, 'x')} = ${a}$.`,
`Pour $x \\neq 0$ : $\\dfrac{${a}}{x} = ${b} \\iff ${a} = ${this.coefStr(b, 'x')} \\iff x = ${this.frac(a, b)}$.`);
},
_x2N4iso() {
if (Math.random() < 0.5) {
const a = this.randNonZero(-6, 6);
const b = this.randNonZero(-6, 6);
const c = this.randInt(-12, 12);
const q = this.makeExact('2N4', 2, 'Isoler une variable',
'Exprimer une variable en fonction d\'une autre dans $ax + by = c$',
`On considère la relation $${this.poly([[a, 'x'], [b, 'y']])} = ${c}$. Exprimer $y$ en fonction de $x$.\n**Écrire $y$ en fonction de $x$ sous la forme $y = mx + p$.**`,
this._xeq([-a, b], [c, b]),
'Fais passer le terme en $x$ dans l\'autre membre.',
b === 1 ? 'Le coefficient de $y$ vaut $1$ : il n\'y a pas de division à faire.' : `Divise ensuite les deux membres par $${b}$.`,
`$${this._2N4_chain(`${this.poly([[a, 'x'], [b, 'y']])} = ${c}`, `${this.coefStr(b, 'y')} = ${this.poly([[-a, 'x'], [c, '']])}`, `y = ${this.poly([[this.frac(-a, b), 'x'], [this.frac(c, b), '']])}`)}$.`,
{ instruction: false });
q.answerType = 'equationDroite';
return q;
}
const f = this.randChoice([
['U = R \\times I', 'R', 'U', 'I', 'V', 'A', 'Ω'], ['d = v \\times t', 'v', 'd', 't', 'km', 'h', 'km/h'], ['P = U \\times I', 'I', 'P', 'U', 'W', 'V', 'A']]);
const y = this.randChoice([2, 4, 5, 8, 10, 0.5, 2.5]);
const res = this.randInt(2, 60);
const x = res * y;
return this.makeExact('2N4', 2, 'Isoler une variable dans une formule',
'Exprimer une variable en fonction des autres et faire une application numérique',
`On a la relation $${f[0]}$. Exprimer $${f[1]}$ en fonction de $${f[2]}$ et $${f[3]}$, puis calculer $${f[1]}$ (en ${f[6]}) pour $${f[2]} = ${this.dec(x)}$ ${f[4]} et $${f[3]} = ${this.dec(y)}$ ${f[5]}.`,
String(res),
`Divise les deux membres par $${f[3]}$ (non nul).`,
`$${f[1]} = \\dfrac{${f[2]}}{${f[3]}}$.`,
`$${f[1]} = \\dfrac{${f[2]}}{${f[3]}} = \\dfrac{${this.dec(x)}}{${this.dec(y)}} = ${res}$ ${f[6]}.`,
{ instruction: 'Saisir un nombre.' });
},
_x2N4qcnt(tier) {
let r1; let r2;
do { r1 = this.randInt(-7, 7); r2 = this.randInt(-7, 7); } while (Math.abs(r2 - r1) < 2);
const a = this.randChoice([1, -1, 2, -2]);
const c = this.randChoice([1, -1, 3]);
const neg = a * c > 0;
const large = Math.random() < 0.5;
const sym = neg ? (large ? '\\le' : '<') : (large ? '\\ge' : '>');
const N = this.poly([[a, 'x'], [-a * r1, '']]); const D = this.poly([[c, 'x'], [-c * r2, '']]);
const q = (x) => (a * x - a * r1) / (c * x - c * r2);
const ok = (x) => x !== r2 && (neg ? (large ? q(x) <= 0 : q(x) < 0) : (large ? q(x) >= 0 : q(x) > 0));
let cnt = 0;
for (let x = Math.min(r1, r2) - 2; x <= Math.max(r1, r2) + 2; x++) if (ok(x)) cnt++;
const lo = Math.min(r1, r2); const hi = Math.max(r1, r2);
const iv = `${lo === r1 && large ? '[' : ']'}${lo} ; ${hi}${hi === r1 && large ? ']' : '['}`;
return this.makeExact('2N4', tier, 'Entiers solutions d\'une inéquation quotient',
'Résoudre une inéquation quotient à l\'aide d\'un tableau de signes, en tenant compte de la valeur interdite',
`Combien de nombres entiers sont solutions de l'inéquation $\\dfrac{${N}}{${D}} ${sym} 0$ ?`,
String(cnt),
'Cherche la valeur interdite, puis dresse le tableau de signes du quotient : il a le même signe que le produit du numérateur par le dénominateur.',
`Le numérateur s'annule en $${r1}$ ; le dénominateur s'annule en $${r2}$, qui est une valeur interdite.`,
`Le numérateur $${N}$ s'annule en $${r1}$ et est ${a > 0 ? 'positif' : 'négatif'} à sa droite ; le dénominateur $${D}$ s'annule en $${r2}$ et est ${c > 0 ? 'positif' : 'négatif'} à sa droite. Le quotient est donc ${neg ? 'positif' : 'négatif'} à l'extérieur des valeurs $${lo}$ et $${hi}$, et ${neg ? 'négatif' : 'positif'} entre elles.${this._x2N4tab(a, r1, c, r2, true)}${large ? `Il s'annule en $${r1}$, qui est solution, mais $${r2}$ est exclu car c'est une valeur interdite.` : `Les valeurs $${r1}$ et $${r2}$ sont exclues (le quotient y est nul ou n'existe pas).`} L'ensemble des solutions est $${iv}$, qui contient $${cnt}$ entier${cnt > 1 ? 's' : ''}.`,
{ instruction: 'Saisir un nombre entier.' });
}
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'2N4': { 1: ['_x2N4lin', '_x2N4sq', '_x2N4inv'], 2: ['_x2N4quo', '_x2N4ent', '_x2N4iso'], 3: ['_x2N4cnt', '_x2N4quo'], 4: ['_x2N4mod', '_x2N4qcnt'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const pm = (n) => (n < 0 ? `- ${-n}` : `+ ${n}`);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const essais = (...s) => Array.from({ length: 121 }, (_, i) => i / 2 - 30).concat(s);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_2N4() {
const fausse = pick([2, 3]), n = nom();
if (Math.random() < 0.5) {
const k = rnd(2, 6), x0 = rnd(-6, 6, [0]), h = rnd(1, 3, [x0 / 2]), b = h * k, d = b - k * x0, w = x0 - 2 * h;
if (d === 0) return this.erreur_2N4();
const s2 = fausse === 2 ? d + b : d - b;
return {
type: 'equivalence', sujet: 'diviser une inéquation', intro: `${n} résout l'inéquation $-${k}x + ${b} \\leqslant ${d}$.`, fausse, v: { xs: essais(x0, w) },
lignes: [`$-${k}x + ${b} \\leqslant ${d}$`, `$-${k}x \\leqslant ${s2}$`, fausse === 2 ? `$x \\geqslant ${w}$` : `$x \\leqslant ${x0}$`],
pourquoi: fausse === 2 ? `Pour enlever $+${b}$, on soustrait $${b}$ aux **deux** membres : $${d} - ${b} = ${d - b}$.` : `On a divisé par $-${k}$, un nombre **négatif** : l'ordre s'inverse.`,
correction: `$-${k}x \\leqslant ${d - b}$, donc $x \\geqslant ${x0}$ : l'ensemble des solutions est $[${x0} ; +\\infty[$.`,
demande: 'Quel est l\'ensemble des solutions de l\'inéquation ?', reponse: `[${x0} ; +\\infty[`, plus: { answerType: 'intervalle', placeholder: 'Un intervalle, par exemple ]-∞ ; 12]' },
indice: 'Choisis un nombre qui vérifie la dernière ligne et teste-le dans les lignes précédentes.', indice2: 'Quelle opération fait passer d\'une ligne à la suivante ? Est-elle faite sur les deux membres ? Le sens doit-il changer ?'
};
}
const p = rnd(-6, 6, [0]), q = rnd(1, 9), m = rnd(2, 9, [q]), s = m - q;
if (s === 0 || s === p || s === -p) return this.erreur_2N4();
const F = `(x ${pm(-p)})`;
return {
type: 'equivalence', sujet: 'perdre une solution', intro: `${n} résout l'équation $${F}(x + ${q}) = ${m}${F}$.`, fausse, v: { xs: essais(p, s) },
lignes: [`$${F}(x + ${q}) = ${m}${F}$`, fausse === 2 ? `$x + ${q} = ${m}$` : `$${F}(x + ${q} - ${m}) = 0$`, `$x = ${s}$`],
pourquoi: fausse === 2 ? `On a divisé par $x ${pm(-p)}$, qui peut être **nul** : une solution a disparu.` : `Un produit est nul dès que l'**un** de ses facteurs est nul : le facteur $x ${pm(-p)}$ a été oublié.`,
correction: `$${F}(x + ${q} - ${m}) = 0$ équivaut à $x ${pm(-p)} = 0$ ou $x ${pm(-s)} = 0$ : les solutions sont $${p}$ et $${s}$.`,
demande: 'Quelle solution a été perdue ?', reponse: p, cible: String(p),
indice: 'Teste dans chaque ligne la valeur qui annule le facteur commun.', indice2: 'Peut-on toujours diviser par une expression qui contient $x$ ?'
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const p = (n) => (n < 0 ? `(${n})` : `${n}`);
const comparer = (o) => ({
type: 'exact', title: 'Comparer deux méthodes', skill: 'Choisir une méthode adaptée',
statement: `${o.sujet} Léa et Tom trouvent le même résultat par deux méthodes justes.\n\n**Méthode de Léa.** ${o.lea}\n\n**Méthode de Tom.** ${o.tom}\n\n**Quel nombre se cache derrière $\\square$ ?**${o.format ? `\n\n*${o.format}*` : ''}`,
answer: o.answer, hint1: o.indice1, hint2: o.indice2,
solution: `${o.solution}\n\n**Quelle méthode choisir ?** ${o.choix}`
});
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
methode_2N4(tier) {
if (tier > 3) return null;
const p = rnd(1, 9), r = rnd(2, 9, [p]), a = p + r, b = p - r, f = (z) => (z > 0 ? `(x - ${z})` : `(x + ${-z})`);
return comparer({
sujet: `On résout l'équation $(x - ${p})^2 = ${r * r}$.`,
lea: `Elle écrit que le nombre $x - ${p}$ a pour carré $${r * r}$ : $x - ${p} = ${r}$ ou $x - ${p} = -${r}$.`,
tom: `Il passe tout dans un membre, puis factorise la différence de deux carrés : $(x - \\square)${f(b)} = 0$.`,
answer: String(a), indice1: 'Dans quelle identité remarquable trouve-t-on une différence de deux carrés ?', indice2: `$(x - ${p})^2 - ${r}^2 = (x - ${p} - ${r})(x - ${p} + ${r})$.`,
solution: `Tom obtient $(x - ${p} - ${r})(x - ${p} + ${r}) = 0$, soit $(x - ${a})${f(b)} = 0$. Les deux méthodes donnent les mêmes solutions : $${a}$ et $${b}$.`,
choix: 'Quand l\'équation dit qu\'un carré est égal à un nombre positif, la méthode de Léa est la plus courte, à condition de ne pas oublier le nombre négatif. Celle de Tom sert dès que l\'on peut factoriser.'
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
const fr = G.atelier.fr;
const par = G.atelier.par;
const plus = G.atelier.plus;
const poly = G.atelier.poly;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const C = G.atelierFigures.C;
const repere = G.atelierFigures.repere;
const signes = G.atelierTableaux.signes;
const INF = Infinity, R = (x) => Math.round(x * 1e6) / 1e6;
const iv = ([g, a, b, d]) => `${g ? '[' : ']'}${a === -INF ? '-\\infty' : nb(a)} ; ${b === INF ? '+\\infty' : nb(b)}${d ? ']' : '['}`;
const ivr = ([g, a, b, d]) => `${g ? '[' : ']'}${a === -INF ? '-∞' : rep(a)};${b === INF ? '+∞' : rep(b)}${d ? ']' : '['}`;
const ens = (l) => l.map(iv).join(' \\cup '), ensr = (l) => l.map(ivr).join('∪');
const zone = (dedans, lo, hi, g, d) => (dedans ? [[g, lo, hi, d]] : [[false, -INF, lo, g], [d, hi, INF, false]]);
const FI = '\n\n*Écrire un intervalle, par exemple ]-∞ ; 12].*', FU = '\n\n*Écrire un intervalle ou une réunion d\'intervalles, par exemple ]-15 ; 0] ∪ [17 ; 19[.*';
const DEUX = '\n\n*Saisir les deux solutions dans l\'ordre croissant : (x1 ; x2).*';
const nombre = (s) => (/infty|∞/.test(s) ? (s[0] === '-' ? -INF : INF) : s.includes('/') ? s.split('/')[0] / s.split('/')[1] : Number(s));
const lire = (t) => [...String(t).replace(/\\d?frac\{(\d+)\}\{(\d+)\}/g, '$1/$2').replace(/\{,\}|,/g, '.').replace(/\\left|\\right|\s/g, '').matchAll(/([[\]])(-?[\d./]+|-\\infty|-∞);(-?[\d./]+|\+\\infty|\+∞)([[\]])/g)].map((m) => [m[1] === '[', nombre(m[2]), nombre(m[3]), m[4] === ']']);
const SYM = { '<': [-1, 0], '>': [1, 0], '\\leqslant': [-1, 1], '\\geqslant': [1, 1] };
const sym = (s, large) => (large ? (s > 0 ? '\\geqslant' : '\\leqslant') : s > 0 ? '>' : '<');
const sg = (s) => (s > 0 ? '+' : '-'), mot = (s) => (s > 0 ? 'positif' : 'négatif');
const lin = (a, r) => poly([a, -a * r]);
const table = ([a, r], [c, s], nom, q) => {
const lo = Math.min(r, s), hi = Math.max(r, s), ligne = (k, z) => [lin(k, z), sg(-k), z === lo ? '0' : '', sg(z === lo ? k : -k), z === hi ? '0' : '', sg(k)], z = (v) => (q && v === s ? '||' : '0');
return signes({ x: ['-∞', lo, hi, '+∞'], lignes: [ligne(a, r), ligne(c, s), [nom, sg(a * c), z(lo), sg(-a * c), z(hi), sg(a * c)]] });
};
const prod = (f, g) => { const [u, v] = g[1] === 0 && f[1] !== 0 ? [g, f] : [f, g]; return `${u[1] === 0 ? lin(...u) : `(${lin(...u)})`}(${lin(...v)})`; };
const quot = (f, g) => `\\dfrac{${lin(...f)}}{${lin(...g)}}`;
const CROCHET = 'Les bornes sont bonnes. Reprends-les une par une : l\'inégalité est-elle stricte ou large ? Le calcul est-il possible pour cette valeur ?';
const ZONE = 'Les bornes sont bonnes, mais ce ne sont pas les bonnes zones. Choisis un nombre dans ta réponse et teste-le dans l\'inéquation.';
const CROCHET1 = 'La borne et le côté sont bons. Reste le crochet : l\'inégalité est-elle stricte ou large ? Teste la borne dans l\'inéquation.';
const COTE = 'La borne est bonne. Pour le côté, teste un nombre de ton intervalle dans l\'inéquation. Le sens ne change que si on divise par un nombre négatif.';
const VOISIN = 'Écris l\'ensemble des solutions, puis la liste des entiers sur une ligne. Regarde chaque borne : est-elle comprise ?';
const LIGNE = 'Refais ce que dit cette ligne à partir des lignes du dessus. Est-elle juste ? Ou l\'erreur vient-elle d\'une ligne placée avant ?';
const aff = (t) => {
const s = [0, 0];
for (const [, g, n, x] of String(t).replace(/[\s()]/g, '').matchAll(/([+-]?)(\d*)(x?)/g)) if (n || x) s[x ? 0 : 1] += (g === '-' ? -1 : 1) * (n === '' ? 1 : +n);
return s;
};
const nombres = (t) => [...String(t).replace(/\\d?frac\{(\d+)\}\{(\d+)\}/g, '$1/$2').matchAll(/-?\d+(?:\/\d+)?/g)].map((m) => nombre(m[0]));
const pareil = (u, v) => u.length === v.length && u.every((x, i) => Math.abs(x - v[i]) < 1e-9);
const tri = (l) => [...l].sort((x, y) => x - y);
const ecart = (I, J) => {
const b = (l) => tri([...new Set(l.flatMap(([, x, y]) => [x, y]).filter((x) => Math.abs(x) < INF))]), p = b(I), q = b(J), forme = (l) => l.map(([, x, y]) => `${x},${y}`).join();
if (pareil(p, q)) return p.length === 1 ? (forme(I) === forme(J) ? CROCHET1 : COTE) : forme(I) === forme(J) ? CROCHET : ZONE;
if (pareil(tri(p.map((x) => -x)), q)) return p.length === 1 ? 'La borne a le mauvais signe. Remplace $x$ par cette borne : les deux membres sont-ils égaux ?' : 'Les bornes ont le mauvais signe. Résous de nouveau l\'équation qui donne chaque zéro, puis remplace $x$ par cette valeur pour vérifier.';
if (p.length > 1 && q.length === 1) return 'Une seule borne ne suffit pas : chaque facteur change de signe en son zéro. Dresse le tableau avec les deux valeurs.';
return 'La borne n\'est pas la bonne. Regroupe les termes en $x$ d\'un côté et les nombres de l\'autre, puis divise.';
};
const parChoix = (q) => { const bon = q.options[q.correctIndex], I = lire(bon); return q.options.filter((t) => t !== bon).map((t) => ({ a: t, m: ecart(I, lire(t)) })); };
const parEcrit = (I) => {
const dedans = I.length === 1, [lo, hi] = dedans ? [I[0][1], I[0][2]] : [I[0][2], I[1][1]], juste = ensr(I), tout = [true, false].flatMap((g) => [true, false].map((d) => [g, d]));
return [{ a: tout.map(([g, d]) => ensr(zone(dedans, lo, hi, g, d))).filter((t) => t !== juste), m: CROCHET }, { a: tout.map(([g, d]) => ensr(zone(!dedans, lo, hi, g, d))), m: ZONE },
...(lo === -hi ? [] : [{ a: tout.flatMap(([g, d]) => [true, false].map((k) => ensr(zone(k, -hi, -lo, g, d)))), m: ecart(I, zone(true, -hi, -lo, true, true)) }])];
};
const autour = (n) => ({ a: [n - 2, n - 1, n + 1, n + 2].filter((k) => k >= 0).map(String), m: VOISIN });
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_2N4(q, o) {
const s = q.statement, bon = q.options && q.options[q.correctIndex], t = (n, d) => o.fraction(n, d);
switch (q.title) {
case 'Équation produit nul': case 'Équation produit-nul': {
const m = s.match(/\$(\S*?x|\([^)]*\))\(([^)]*)\) = 0/);
if (!m) return [];
const [[a, b], [c, d]] = [aff(m[1]), aff(m[2])], z = [-b / a, -d / c];
const L = [[tri(z.map((x) => -x)), 'Les valeurs ont le mauvais signe. Remplace $x$ par ta réponse dans chaque parenthèse : trouves-tu $0$ ?'],
[tri([-b, -d]), 'Tu as changé le signe des constantes, sans diviser par le coefficient de $x$. Résous chaque équation jusqu\'au bout.'],
[tri([b, d]), 'Tu as recopié les constantes des parenthèses. Écris plutôt que chaque facteur est nul, puis résous ces deux équations.']];
if (!q.options) return L.map(([v, e]) => ({ a: `(${v.map((x) => t(Math.round(x * a * c), a * c)).join(';')})`, m: e }));
return q.options.filter((x) => x !== bon).map((x) => {
const v = tri(nombres(x)), e = L.find(([w]) => pareil(tri([...new Set(w)]), v));
return { a: x, m: e ? e[1] : v.length === 2 && pareil(tri(v.map((y) => 1 / Math.abs(y))), tri(z.map(Math.abs))) ? 'Une fraction est à l\'envers. On divise par le nombre qui multiplie $x$ : c\'est lui le dénominateur.' : v.length === 2 && pareil(tri(v.map(Math.abs)), tri([Math.abs(b), Math.abs(d)])) ? 'Il reste à diviser : résous chaque équation jusqu\'au bout, sans oublier le nombre qui multiplie $x$.' : /emptyset/.test(x) ? 'Un produit nul a au moins un facteur nul : résous chacune des deux équations.' : v.length < new Set(z).size ? 'Il y a deux facteurs : chacun donne une équation à résoudre.' : 'Vérifie en remplaçant $x$ par chaque valeur : le produit doit donner $0$.' };
});
}
case 'Équation $\\frac{a}{x} = b$': {
const m = s.match(/\\dfrac\{(-?\d+)\}\{x\} = (-?\d+)/);
if (!m) return [];
const [a, b] = [+m[1], +m[2]];
return [{ a: t(b, a), m: 'Ton quotient est à l\'envers. Multiplie les deux membres par $x$, puis divise par le nombre qui multiplie $x$.' }, { a: String(a * b), m: 'Tu as multiplié les deux nombres. Une fois écrit « nombre = nombre × $x$ », on divise.' }, { a: [String(a - b), String(b - a)], m: 'Tu as soustrait. Ici, $x$ est au dénominateur : multiplie les deux membres par $x$.' }];
}
case 'Équation du premier degré': case 'Résolution d\'équation du premier degré': {
const m = s.match(/\$([^$=]*x[^$=]*) = ([^$=]*)\$/);
if (!m) return [];
const [[a, b], [c, d]] = [aff(m[1]), aff(m[2])];
if (q.options) return [{ a: '$x = 1$', m: 'Tu as changé un nombre de membre sans changer son signe. Ajoute plutôt le même nombre aux deux membres.' }, { a: '$x = 16$', m: 'Il reste une étape : ce nombre est égal à $2x$, pas à $x$.' }, { a: '$x = -8$', m: 'Le signe n\'est pas le bon. Remplace $x$ par ta réponse dans chaque membre pour vérifier.' }];
const n = d - b, k = a - c;
return [...(Math.abs(k) > 1 ? [{ a: String(n), m: 'Tu as regroupé les termes, mais il reste un nombre qui multiplie $x$ : divise les deux membres par ce nombre.' }] : []),
...(a + c ? [{ a: t(n, a + c), m: 'Le terme en $x$ a changé de membre sans changer de signe. Soustrais-le aux deux membres.' }] : []),
{ a: t(d + b, k), m: 'La constante a changé de membre sans changer de signe. Soustrais-la aux deux membres.' },
...(a + c ? [{ a: t(d + b, a + c), m: 'Les deux termes ont changé de membre sans changer de signe. Écris l\'opération faite sur les deux membres.' }] : [])];
}
case 'Équation $x^2 = a$': {
const [n] = o.nombres(s.split('=')[1]), r = Math.sqrt(n);
return [{ a: [String(r), String(-r), `(${r};${r})`], m: `Ce nombre a bien pour carré $${n}$. Est-ce le seul ? Pense au signe d'un carré.` }, { a: `(${rep(-n / 2)};${rep(n / 2)})`, m: 'Tu as divisé par $2$. On cherche les nombres qui, multipliés par eux-mêmes, donnent ce résultat.' }, { a: `(${-n};${n})`, m: 'Tu as recopié le nombre. On cherche ceux dont le carré est égal à ce nombre.' }];
}
case 'Comparer deux méthodes': {
const m = s.match(/\(x - (\d+)\)\^2 = (\d+)\$/);
if (!m) return [];
const p = +m[1], r = Math.sqrt(m[2]), n = +q.answer;
return [{ a: [r, p].filter((x) => x !== n).map(String), m: 'Il faut réunir deux nombres : celui de la parenthèse de départ, et celui dont le carré est le second membre.' }, { a: String(-n), m: 'Le signe est déjà écrit devant le carré. Quelle valeur de $x$ annule cette parenthèse ?' },
{ a: String(p - r), m: 'Cette valeur correspond à l\'autre parenthèse. Laquelle est déjà écrite dans l\'énoncé ?' }, { a: [String(r * r), String(p + r * r)].filter((x) => x !== String(n)), m: 'On factorise $A^2 - B^2$ : de quel nombre le second membre est-il le carré ?' }].filter((e) => e.a !== String(n));
}
case 'Inéquation du premier degré': return parChoix(q);
case 'Tableau de signes d\'un produit': case 'Inéquation quotient avec valeur interdite': case 'Inéquation quotient et valeur interdite': return q.options ? parChoix(q) : parEcrit(lire(q.answer));
case 'Entier solution d\'une inéquation': {
const n = +q.answer;
return [{ a: [n - 1, n + 1].map(String), m: 'Teste cet entier dans l\'inéquation, puis l\'entier juste avant et l\'entier juste après.' }, ...(Math.abs(n) > 1 ? [{ a: String(-n), m: 'Vérifie le signe : remplace $x$ par cet entier dans les deux membres de l\'inéquation.' }] : [])];
}
case 'Équation quotient': {
const m = s.match(/\\dfrac\{([^}]*)\}\{([^}]*)\} = (-?\d+)/);
if (!m) return [];
const [a, b] = aff(m[1]), [c, d] = aff(m[2]), k = +m[3];
return [{ a: t(-d, c), m: 'C\'est la valeur interdite : le quotient n\'existe pas pour ce nombre. Il ne peut pas être solution.' },
...(k !== 1 && a !== k * c ? [{ a: t(d - b, a - k * c), m: `En développant, $${k}$ multiplie les **deux** termes du dénominateur.` }] : []),
{ a: t(-b, a), m: `Pour cette valeur, le quotient est égal à $0$. On veut qu'il soit égal à $${k}$.` },
{ a: t(k - b, a), m: `Tu as écrit que le numérateur est égal à $${k}$. Il faut d'abord multiplier les deux membres par le dénominateur.` },
...(a + k * c ? [{ a: t(k * d - b, a + k * c), m: 'Le terme en $x$ a changé de membre sans changer de signe. Soustrais-le aux deux membres.' }] : [])];
}
case 'Isoler une variable': {
const m = s.match(/\$(-?\d*)x ([+-]) (\d*)y = (-?\d+)\$/);
if (!m) return [];
const u = (v) => (v === '' ? 1 : v === '-' ? -1 : +v), a = u(m[1]), b = (m[2] === '-' ? -1 : 1) * u(m[3]), c = +m[4];
const ecrit = (p, r, v, w) => { const f = t(p, r), g = t(v, w); return `y=${f === '1' ? '' : f === '-1' ? '-' : f}x${v === 0 ? '' : g[0] === '-' ? g : `+${g}`}`; };
return [{ a: ecrit(a, b, c, b), m: 'Le terme en $x$ a changé de membre sans changer de signe. Soustrais-le aux deux membres.' },
...(Math.abs(b) > 1 && c ? [{ a: ecrit(-a, b, c, 1), m: `Tu n'as divisé qu'un des deux termes par $${b}$. On divise tout le membre.` }] : []),
...(b !== 1 ? [{ a: ecrit(-a, 1, c, 1), m: `Il reste $${b === -1 ? '-' : b}y$ dans un membre : divise les deux membres par $${b}$.` }] : []),
...(b < 0 && c ? [{ a: [ecrit(-a, b, -c, b), ecrit(a, b, -c, b)], m: `Vérifie les signes en divisant chaque terme par $${b}$, un nombre négatif.` }] : [])];
}
case 'Isoler une variable dans une formule': {
const [x, y] = [...s.matchAll(/= ([\d{},\\]+)\$ (?:V|km|W|A|h)\b/g)].map((m) => Number(m[1].replace(/\{,\}/, '.').replace(/\\,/g, '')));
if (!y) return [];
return [{ a: o.decimal(x * y, 3), m: 'Tu as multiplié les deux données. La lettre cherchée est un facteur du produit : on la trouve par une division.' }, { a: [o.decimal(y / x, 3), t(y * 10, x * 10)], m: 'Ta division est à l\'envers. C\'est le produit que l\'on divise par le facteur connu.' }];
}
case 'Entiers solutions d\'une inéquation produit': case 'Entiers solutions d\'une inéquation quotient': return [autour(+q.answer)];
case 'Modéliser par une inéquation': {
const [F, p, k] = o.nombres(s), n = +q.answer;
return [{ a: String(n - 1), m: 'Calcule les deux prix pour ce nombre. Le tarif A est-il **strictement** moins cher ?' }, { a: String(n + 1), m: 'Calcule les deux prix pour ce nombre, puis pour le nombre juste avant.' },
{ a: [...new Set([k, p].flatMap((v) => [Math.ceil(F / v), Math.floor(F / v)]))].filter((x) => Math.abs(x - n) > 1).map(String), m: 'As-tu divisé l\'abonnement par le prix d\'une seule unité ? On paie chaque unité avec les deux tarifs : compare les prix totaux.' }].filter((e) => e.a.length);
}
default:
if (/^Trouver l'erreur : (div|per)/.test(q.title)) return [{ a: ['1', '2', '3', '4'].filter((x) => x !== String(q.answer)), m: LIGNE }];
if (/^Corriger l'erreur : diviser/.test(q.title)) { const [[g, a, b, d]] = lire(q.answer); return [{ a: a === -INF ? [ivr([!d, b, INF, false]), ivr([d, b, INF, false])] : [ivr([false, -INF, a, g]), ivr([false, -INF, a, !g])], m: COTE }, { a: ivr(a === -INF ? [g, a, b, !d] : [!g, a, b, d]), m: CROCHET1 }]; }
if (/^Corriger l'erreur : perdre/.test(q.title)) { const n = +q.answer; return [{ a: String(-n), m: 'Vérifie le signe : remplace $x$ par ta réponse dans le facteur commun. Est-il nul ?' }, ...[...s.matchAll(/\$x = (-?\d+)\$/g)].slice(-1).map((m) => ({ a: m[1], m: 'Cette solution figure déjà à la dernière ligne. On cherche l\'autre : quelle valeur annule le facteur commun ?' }))]; }
return [];
}
},
familles_2N4() {
return {
1: [
() => {
const [a, z] = cherche(() => [pick([1, -1, 2, -2]), rnd(-3, 4)], ([k, r]) => r !== 0 && -k * r !== r), b = -a * z, s = pick([1, -1]), large = pick([true, false]), droite = a * s > 0;
const I = droite ? [large, z, INF, false] : [false, -INF, z, large], E = poly([a, b]), S = [[large, z, INF, false], [false, -INF, z, large]];
return exo({
title: 'Signe d\'une expression lu sur une droite', skill: 'Lire un signe sur une droite',
statement: `Voici la droite d'équation $y = ${E}$.${repere({ x: [-5, 6], y: [-5, 5], pasX: 1, pasY: 1, l: 270, courbes: [{ f: (x) => a * x + b }], points: [[z, 0, '', C.encre]], dit: `Droite d'équation y = ${E.replace(/-/g, '−')}. Elle ${a > 0 ? 'monte' : 'descend'} de gauche à droite et coupe l'axe des abscisses au point d'abscisse ${String(z).replace('-', '−')}.` })}Résoudre $${E} ${sym(s, large)} 0$.${FI}`,
answer: ivr(I), answerType: 'intervalle',
hint1: 'Sur quelle partie du dessin la droite est-elle au-dessus de l\'axe des abscisses ? En dessous ?', hint2: `La droite coupe l'axe en $${z}$. L'inégalité demande une expression ${s > 0 ? 'positive' : 'négative'}${large ? ' ou nulle' : ''}.`,
solution: `La droite coupe l'axe des abscisses en $${z}$. Elle est ${s > 0 ? 'au-dessus' : 'en dessous'} de l'axe ${droite ? 'après' : 'avant'} $${z}$.${signes({ x: ['-∞', z, '+∞'], lignes: [[E, sg(-a), '0', sg(a)]] })}L'inégalité est ${large ? `large : $${z}$ est compris` : `stricte : $${z}$ est exclu`}. Donc $S = ${iv(I)}$.`,
fautes: [{ a: S.map(ivr).concat(ivr([!large, z, INF, false]), ivr([false, -INF, z, !large])).filter((t) => (droite ? !/∞\[$/.test(t) : /∞\[$/.test(t))), m: 'La borne est bonne. Regarde de quel côté la droite est au-dessus de l\'axe, et de quel côté elle est en dessous.' },
{ a: ivr(droite ? [!large, z, INF, false] : [false, -INF, z, !large]), m: `Le côté est bon. Pour la borne : quand $x = ${z}$, l'expression vaut $0$. Est-ce permis par l'inégalité ?` },
{ a: [true, false].flatMap((g) => [ivr([g, b, INF, false]), ivr([false, -INF, b, g])]), m: 'Tu as pris le point où la droite coupe l\'axe des **ordonnées**. L\'expression est nulle là où elle coupe l\'axe des abscisses.' }]
});
},
() => {
const [a, r, c, s] = cherche(() => [pick([1, 2, 3, 4, 5, -1, -2]), rnd(-6, 6, [0]), pick([1, 2, 3, 4, 5, -1, -2]), rnd(-6, 6, [0])], ([k, u, l, v]) => Math.abs(u) !== Math.abs(v) && Math.abs(k * u) !== Math.abs(v) && Math.abs(l * v) !== Math.abs(u) && !(Math.abs(k) === 1 && Math.abs(l) === 1));
const inter = pick([true, true, false]), [k, z, w] = inter ? [c, s, r] : [a, r, s], E = lin(k, z);
return exo({
title: 'Valeur interdite, ou valeur qui annule', skill: 'Distinguer le zéro et la valeur interdite d\'un quotient',
statement: `On considère le quotient $${quot([a, r], [c, s])}$.\n\n${inter ? 'Quelle est sa valeur interdite ?' : 'Pour quelle valeur de $x$ ce quotient est-il égal à $0$ ?'}`, answer: String(z),
hint1: inter ? 'Dans un quotient, quelle opération est impossible ?' : 'Quand on divise, à quelle condition le résultat est-il nul ?', hint2: `Résous $${E} = 0$.`,
solution: `${inter ? 'On ne divise pas par $0$ : la valeur interdite annule le dénominateur.' : 'Un quotient est nul quand son numérateur est nul et que son dénominateur ne l\'est pas.'}\n\n$${E} = 0 \\iff x = ${z}$.${inter ? `\n\nLa valeur interdite est $${z}$.` : `\n\nPour $x = ${z}$, le dénominateur vaut $${nb(c * z - c * s)}$ : il n'est pas nul. La réponse est $${z}$.`}`,
fautes: [{ a: String(w), m: inter ? 'Pour cette valeur, c\'est le numérateur qui est nul : le quotient vaut $0$, il existe. Regarde le dénominateur.' : 'Pour cette valeur, c\'est le dénominateur qui est nul : le quotient n\'existe pas. Regarde le numérateur.' },
{ a: String(-z), m: 'Remplace $x$ par ta réponse dans l\'expression qui doit être nulle : trouves-tu $0$ ?' },
...(Math.abs(k) === 1 ? [] : [{ a: [String(k * z), String(-k * z)], m: 'Tu as gardé la constante. Il reste à diviser par le nombre qui multiplie $x$.' }]),
{ a: '0', m: 'Ce n\'est pas $x$ qui doit être nul, mais une expression où $x$ figure. Laquelle ?' }]
});
},
() => {
const x0 = rnd(-5, 5, [0, 1, -1]), X = par(x0), v = () => pick([true, false]), P = [];
{ const a = rnd(2, 6), c = rnd(1, 5, [a]), b = rnd(-9, 9, [0]), ok = v(), d = a * x0 + b - c * x0 + (ok ? 0 : pick([-2, 2, 3])); P.push({ t: `$${poly([a, b])} = ${poly([c, d])}$`, v: ok, p: `Pour $x = ${x0}$, le membre de gauche vaut $${a * x0 + b}$ et celui de droite vaut $${c * x0 + d}$.` }); }
{ const k = rnd(1, 7, [Math.abs(x0)]), ok = v(); P.push({ t: `$(${poly([1, ok ? -x0 : x0])})(${poly([1, k])}) = 0$`, v: ok, p: ok ? `$${X} ${plus(-x0)} = 0$ : le premier facteur est nul.` : `Les facteurs valent $${2 * x0}$ et $${x0 + k}$ : aucun n'est nul.` }); }
{ const a = -rnd(2, 5), ok = v(), m = pick([['>', 1], ['<', -1]]), e = pick([0, 0, 1]), N = a * x0, d = e ? N + (ok ? -1 : 1) * m[1] * rnd(1, 4) : N, o = e ? m[0] : ok ? sym(m[1], true) : m[0], j = SYM[o][0] * (N - d) > 0 || (SYM[o][1] && N === d); P.push({ t: `$${a}x ${o} ${d}$`, v: !!j, p: `Pour $x = ${x0}$, $${a}x$ vaut $${N}$, et $${N} ${o} ${d}$ est ${j ? 'vrai' : 'faux'}.` }); }
{ const ok = v(), k = rnd(1, 7, [Math.abs(x0)]); P.push(ok ? { t: `$\\dfrac{${poly([1, -x0])}}{${poly([1, k])}} = 0$`, v: true, p: `Le numérateur est nul et le dénominateur vaut $${x0 + k}$ : le quotient vaut $0$.` } : { t: `$\\dfrac{x^2 - ${x0 * x0}}{${poly([1, -x0])}} = 0$`, v: false, p: `Le dénominateur est nul pour $x = ${x0}$ : c'est une valeur interdite.` }); }
{ const ok = v(); P.push({ t: `$x^2 = ${ok ? x0 * x0 : 2 * Math.abs(x0) + (Math.abs(x0) === 2 ? 1 : 0)}$`, v: ok, p: `$${X}^2 = ${x0 * x0}$.` }); }
const L = cherche(() => tire(P, 4), (l) => l.some((e) => e.v) || !P.some((e) => e.v)), F = L.every((e) => e.v) ? L.slice(0, 3).concat({ t: `$x + ${Math.abs(x0) + 2} = 0$`, v: false, p: `$${x0} + ${Math.abs(x0) + 2} = ${x0 + Math.abs(x0) + 2}$, qui n'est pas nul.` }) : L.some((e) => e.v) ? L : L.slice(0, 3).concat({ t: `$${poly([3, -3 * x0])} = 0$`, v: true, p: `$3 \\times ${X} ${plus(-3 * x0)} = 0$.` });
return multi({
titre: 'Ce nombre est-il solution ?', competence: 'Tester un nombre dans une équation ou une inéquation',
sujet: `On teste le nombre $${x0}$, sans résoudre.`, question: `Quelles équations ou inéquations ont $${x0}$ pour solution ?`, propositions: melange(F),
indice: `Remplace $x$ par $${x0}$ dans chaque ligne, puis regarde si l'égalité ou l'inégalité est vraie.`, indice2: 'Dans un quotient, commence par le dénominateur : s\'il est nul, le calcul est impossible.'
});
}
],
2: [
() => {
const genre = pick(['affine', 'produit', 'quotient']), t = pick([1, -1]), nomme = (l) => signes(l);
if (genre === 'affine') {
const [a, z] = cherche(() => [rnd(1, 4), rnd(-5, 5, [0])], ([k, r]) => Math.abs(k * r) < 16), A = t * a, L = (u, v) => `$${poly([u, v])}$`, b = -A * z;
return qcm({
title: 'Une expression pour ce tableau de signes', skill: 'Passer d\'un tableau de signes à une expression',
statement: `Voici le tableau de signes d'une expression $A(x)$.${nomme({ x: ['-∞', z, '+∞'], lignes: [['A(x)', sg(-A), '0', sg(A)]] })}Quelle expression peut être $A(x)$ ?`,
bon: L(A, b), faux: [[L(-A, -b), 'Cette expression s\'annule au bon endroit. Mais quel est son signe après cette valeur ?'], [L(A, -b), 'Résous « cette expression est nulle » : le zéro est-il celui du tableau ?'], [L(-A, b), 'Résous « cette expression est nulle », puis compare avec le zéro du tableau.']],
hint1: 'Deux choses à vérifier : l\'endroit où l\'expression s\'annule, puis son signe après cette valeur.', hint2: `L'expression doit s'annuler en $${z}$. Après, son signe est celui du coefficient de $x$.`,
solution: `$${poly([A, b])} = 0 \\iff x = ${z}$ : le zéro convient.\n\nLe coefficient de $x$ est $${A}$ : après $${z}$, l'expression est ${A > 0 ? 'positive' : 'négative'}, comme dans le tableau. La réponse est $${poly([A, b])}$.`
});
}
const [r, s] = cherche(() => [rnd(-5, 5, [0]), rnd(-5, 5, [0])], ([u, v]) => Math.abs(u) !== Math.abs(v)), lo = Math.min(r, s), hi = Math.max(r, s), Q = genre === 'quotient', E = (f, g, x) => `$${x ? quot(f, g) : prod(f, g)}$`, neg = (f) => (t > 0 ? [1, f] : [-1, f]);
const z = (v) => (Q && v === s ? '||' : '0'), T = signes({ x: ['-∞', lo, hi, '+∞'], lignes: [['A(x)', sg(t), z(lo), sg(-t), z(hi), sg(t)]] });
return qcm({
title: 'Une expression pour ce tableau de signes', skill: 'Passer d\'un tableau de signes à une expression',
statement: `Voici le tableau de signes d'une expression $A(x)$.${T}Quelle expression peut être $A(x)$ ?`,
bon: E([1, r], neg(s), Q),
faux: melange([[E([1, r], [-neg(s)[0], s], Q), 'Les zéros sont bien placés. Regarde le signe quand $x$ est très grand : combien de facteurs sont négatifs ?'],
Q ? [E([1, s], neg(r), true), 'La double barre marque la valeur interdite. Pour quelle valeur le dénominateur de ce quotient est-il nul ?'] : [E([1, r], neg(s), true), 'Un quotient a une valeur interdite, marquée par une double barre. Y en a-t-il une dans ce tableau ?'],
[E([1, -r], [neg(s)[0], -s], Q), 'Cherche les valeurs qui annulent chaque facteur : sont-elles celles du tableau ?'],
...(Q ? [[E([1, r], neg(s), false), 'Un produit existe pour toutes les valeurs de $x$. Que signifie la double barre ?']] : [])]),
hint1: `Quelles valeurs annulent les facteurs ? ${Q ? 'Que signifie la double barre ?' : 'Quel est le signe dans la dernière zone ?'}`, hint2: `Dans la dernière zone, après $${hi}$, l'expression est ${t > 0 ? 'positive' : 'négative'}.`,
solution: `${Q ? `Le numérateur s'annule en $${r}$. La double barre en $${s}$ vient du dénominateur.` : `Les facteurs s'annulent en $${lo}$ et en $${hi}$.`} Voici le tableau complet de ${E([1, r], neg(s), Q)} :${table([1, r], neg(s), 'A(x)', Q)}La dernière ligne est celle de l'énoncé.`
});
},
() => {
const p = prenom(), n = '$n$';
const M = { oubli: 'Il manque une donnée de l\'énoncé : celle qui ne dépend pas de $n$.', groupe: (x) => `Ici, tout est multiplié. La quantité de départ, $${x}$, ne compte qu'une seule fois.`, sens: 'Le calcul est bon. Relis la condition avec un petit nombre et un grand nombre : le sens convient-il ?', inverse: 'Les deux nombres ont échangé leurs rôles : lequel est répété $n$ fois ?', signe: 'Cette quantité s\'ajoute-t-elle, ou se retire-t-elle ? Imagine la situation avec $n = 1$.' };
const X = pick([
() => { const m = 5 * rnd(80, 120), a = rnd(55, 95), c = pick([12, 15, 18, 20, 25]); return [`Un monte-charge supporte au plus $${m}$ kg. Une personne de $${a}$ kg y monte avec ${n} cartons de $${c}$ kg chacun.`, 'Quelle inéquation traduit la limite de charge ?', `${a} + ${c}n \\leqslant ${m}`, [[`${c}n \\leqslant ${m}`, M.oubli], [`(${a} + ${c})n \\leqslant ${m}`, M.groupe(a)], [`${a} + ${c}n \\geqslant ${m}`, M.sens], [`${a}n + ${c} \\leqslant ${m}`, M.inverse]], `La personne pèse $${a}$ kg, les cartons $${c}n$ kg. Le total, $${a} + ${c}n$, ne doit pas dépasser $${m}$.`]; },
() => { const f = rnd(12, 30), c = rnd(4, 11), b = 10 * rnd(8, 16); return [`${p.nom} s'inscrit à un club d'escalade : $${f}$ € d'inscription, puis $${c}$ € par séance. ${p.il === 'il' ? 'Il' : 'Elle'} ne veut pas dépenser plus de $${b}$ € pour ${n} séances.`, 'Quelle inéquation traduit cette condition ?', `${f} + ${c}n \\leqslant ${b}`, [[`${c}n \\leqslant ${b}`, M.oubli], [`(${f} + ${c})n \\leqslant ${b}`, M.groupe(f)], [`${f} + ${c}n \\geqslant ${b}`, M.sens], [`${f}n + ${c} \\leqslant ${b}`, M.inverse]], `L'inscription coûte $${f}$ €, les séances $${c}n$ €. La dépense, $${f} + ${c}n$, est au plus égale à $${b}$.`]; },
() => { const f = rnd(15, 45), c = pick([2, 3, 4]), g = 10 * rnd(10, 25); return [`Une classe vend ${n} parts de gâteau à $${c}$ € pour financer un voyage. Les ingrédients ont coûté $${f}$ €. La classe veut un bénéfice d'au moins $${g}$ €.`, 'Quelle inéquation traduit cet objectif ?', `${c}n - ${f} \\geqslant ${g}`, [[`${c}n \\geqslant ${g}`, M.oubli], [`${c}n + ${f} \\geqslant ${g}`, M.signe], [`${c}n - ${f} \\leqslant ${g}`, M.sens], [`${f}n - ${c} \\geqslant ${g}`, M.inverse]], `La vente rapporte $${c}n$ €. On retire $${f}$ € d'ingrédients : le bénéfice est $${c}n - ${f}$, et il doit être supérieur ou égal à $${g}$.`]; },
() => { const f = rnd(18, 60), c = rnd(4, 9), k = c + rnd(2, 5); return [`Pour louer un vélo, la formule A coûte $${f}$ € d'abonnement, puis $${c}$ € par jour. La formule B coûte $${k}$ € par jour, sans abonnement. On loue un vélo ${n} jours.`, 'Quelle inéquation traduit « la formule A est strictement moins chère que la formule B » ?', `${f} + ${c}n < ${k}n`, [[`${f} + ${c}n > ${k}n`, M.sens], [`(${f} + ${c})n < ${k}n`, M.groupe(f)], [`${f}n + ${c} < ${k}n`, M.inverse], [`${c}n < ${k}n`, M.oubli]], `La formule A coûte $${f} + ${c}n$ euros et la formule B $${k}n$ euros. « Moins chère » se traduit par $<$.`]; },
() => { const c = pick([6, 8, 9, 12, 15]), m = pick([10, 15, 20]), d = pick([90, 95, 100]); return [`La batterie d'un téléphone est chargée à $${d}\\,\\%$. Elle perd $${c}$ points de pourcentage par heure. On veut qu'il reste au moins $${m}\\,\\%$ après ${n} heures.`, 'Quelle inéquation traduit cette condition ?', `${d} - ${c}n \\geqslant ${m}`, [[`${d} - ${c}n \\leqslant ${m}`, M.sens], [`${d} + ${c}n \\geqslant ${m}`, M.signe], [`(${d} - ${c})n \\geqslant ${m}`, M.groupe(d)], [`${c}n \\geqslant ${m}`, M.oubli]], `Après $n$ heures, la batterie a perdu $${c}n$ points : il reste $${d} - ${c}n$. Ce nombre doit être supérieur ou égal à $${m}$.`]; }
])();
return qcm({
title: 'Traduire une situation par une inéquation', skill: 'Mettre un problème en inéquation', statement: `${X[0]}\n\n${X[1]}`, bon: `$${X[2]}$`, faux: melange(X[3].map(([t, m]) => [`$${t}$`, m])),
hint1: 'Quelle quantité ne dépend pas de $n$ ? Laquelle se répète $n$ fois ?', hint2: 'Écris d\'abord l\'expression totale en fonction de $n$. Compare-la ensuite : « au moins », c\'est supérieur ou égal ; « au plus », inférieur ou égal.',
solution: `${X[4]}\n\nL'inéquation est $${X[2]}$.`
});
},
() => {
const v = (x) => nb(x), AJ = 'On isole en deux temps : on retire d\'abord le terme ajouté, puis on divise tout le membre.', DI = 'Vérifie avec des nombres simples : choisis des valeurs, calcule la grandeur donnée, puis essaie ta formule.', EN = 'Le quotient est à l\'envers : on divise par ce qui multiplie la lettre cherchée.', SI = 'Vérifie le signe : quelle opération fait disparaître le terme ajouté ou retiré ?';
const X = pick([
() => { const a = rnd(8, 25), k = pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8]); return [`Un ressort mesure $L$ centimètres quand on y accroche une masse de $m$ grammes, avec $L = ${a} + ${v(k)}m$.`, 'm', 'L', `\\dfrac{L - ${a}}{${v(k)}}`, [[`\\dfrac{L}{${v(k)}} - ${a}`, AJ], [`\\dfrac{L + ${a}}{${v(k)}}`, SI], [`${v(k)}(L - ${a})`, DI]], `$L - ${a} = ${v(k)}m$, puis on divise par $${v(k)}$.`]; },
() => { const f = rnd(12, 60), c = rnd(3, 14); return [`Une location coûte $P$ euros pour $n$ heures, avec $P = ${f} + ${c}n$.`, 'n', 'P', `\\dfrac{P - ${f}}{${c}}`, [[`\\dfrac{P}{${c}} - ${f}`, AJ], [`\\dfrac{P + ${f}}{${c}}`, SI], [`${c}(P - ${f})`, DI]], `$P - ${f} = ${c}n$, puis on divise par $${c}$.`]; },
() => { const a = rnd(10, 28), k = pick([6, 6.5]); return [`En montagne, à $h$ kilomètres au-dessus de la vallée, la température est de $T$ degrés, avec $T = ${a} - ${v(k)}h$.`, 'h', 'T', `\\dfrac{${a} - T}{${v(k)}}`, [[`\\dfrac{T - ${a}}{${v(k)}}`, 'Regarde le signe devant $h$ dans la formule de départ. En montant, $T$ diminue : ta formule donne-t-elle une hauteur positive ?'], [`${a} - \\dfrac{T}{${v(k)}}`, AJ], [`\\dfrac{${a} + T}{${v(k)}}`, SI]], `$${v(k)}h = ${a} - T$, puis on divise par $${v(k)}$.`]; },
() => { const [x, y] = pick([['a', 'b'], ['b', 'a']]); return ['La moyenne $m$ de deux nombres $a$ et $b$ est $m = \\dfrac{a + b}{2}$.', x, `m$ et $${y}`, `2m - ${y}`, [[`\\dfrac{m}{2} - ${y}`, 'Pour faire disparaître une division par $2$, on multiplie les deux membres par $2$.'], [`2(m - ${y})`, 'Dans quel ordre as-tu fait les opérations ? Essaie ta formule avec $a = 4$, $b = 10$ et leur moyenne.'], [`2m + ${y}`, SI]], `$2m = a + b$, puis on soustrait $${y}$.`]; },
() => pick([['L\'aire d\'un trapèze de bases $B$ et $b$ et de hauteur $h$ est $A = \\dfrac{(B + b)h}{2}$.', 'h', 'A$, $B$ et $b', '\\dfrac{2A}{B + b}', [['\\dfrac{A}{2(B + b)}', 'Pour faire disparaître une division par $2$, on multiplie les deux membres par $2$.'], ['2A - (B + b)', 'La somme $B + b$ **multiplie** $h$. Quelle opération défait une multiplication ?'], ['\\dfrac{B + b}{2A}', EN]], '$2A = (B + b)h$, puis on divise par $B + b$, non nul.'],
['Le volume d\'un cône de rayon $r$ et de hauteur $h$ est $V = \\dfrac{\\pi r^2 h}{3}$.', 'h', 'V$ et $r', '\\dfrac{3V}{\\pi r^2}', [['\\dfrac{V}{3\\pi r^2}', 'Pour faire disparaître une division par $3$, on multiplie les deux membres par $3$.'], ['3V - \\pi r^2', 'Le nombre $\\pi r^2$ **multiplie** $h$. Quelle opération défait une multiplication ?'], ['\\dfrac{\\pi r^2}{3V}', EN]], '$3V = \\pi r^2 h$, puis on divise par $\\pi r^2$, non nul.']]),
() => pick([['Un objet lâché sans vitesse d\'une hauteur $h$ arrive au sol avec la vitesse $v$, et $v^2 = 2gh$ ($g$ est une constante).', 'h', 'v$ et $g', '\\dfrac{v^2}{2g}', [['\\dfrac{2g}{v^2}', EN], ['v^2 - 2g', 'Le nombre $2g$ **multiplie** $h$. Quelle opération défait une multiplication ?'], ['\\dfrac{v}{2g}', 'La formule contient $v^2$. Où est passé le carré ?']], 'On divise les deux membres par $2g$, non nul.'],
['L\'aire d\'un carré de côté $c$ et celle d\'un disque de rayon $r$ sont égales : $c^2 = \\pi r^2$.', 'r', 'c', '\\dfrac{c}{\\sqrt{\\pi}}', [['\\dfrac{c^2}{\\pi}', 'C\'est la valeur de $r^2$. Il reste une étape pour obtenir $r$.'], ['\\dfrac{c}{\\pi}', 'En prenant la racine carrée, tous les facteurs sont concernés, y compris $\\pi$.'], ['c\\sqrt{\\pi}', 'On isole $r^2$ en divisant, pas en multipliant.']], '$r^2 = \\dfrac{c^2}{\\pi}$. Comme $r > 0$ et $c > 0$, on prend la racine carrée.']])
])();
return qcm({
title: 'Isoler une lettre sans calcul numérique', skill: 'Exprimer une variable en fonction des autres', statement: `${X[0]}\n\nQuelle formule donne $${X[1]}$ en fonction de $${X[2]}$ ?`, bon: `$${X[1]} = ${X[3]}$`, faux: X[4].map(([t, m]) => [`$${X[1]} = ${t}$`, m]),
hint1: `Quelles opérations fait-on à partir de $${X[1]}$ ? Dans quel ordre faut-il les défaire ?`, hint2: 'Fais la même opération sur les deux membres, une étape à la fois.', solution: `On fait la même opération sur les deux membres. ${X[5]}\n\nOn obtient $${X[1]} = ${X[3]}$.`
});
}
],
3: [
() => {
const cas = pick([0, 0, 0, 1, 2]), [p, a, c, r] = cherche(() => [cas === 2 ? 0 : rnd(-6, 6, [0]), rnd(1, 5), rnd(-3, 4, [0]), rnd(-7, 7)], ([x, u, v, z]) => u !== v && z !== x && z !== -x && z !== 0), F = cas === 2 ? 'x' : `(${poly([1, -p])})`;
let g; let d; let A; let B;
if (cas === 1) { const k = r - p; g = `${F}^2`; d = `${k === 1 ? '' : k === -1 ? '-' : k}${F}`; A = [1, -p]; B = [0, k]; } else { const b = rnd(-8, 8, [0]); A = [a, b]; B = [c, (a - c) * r + b]; g = `${F}(${poly(A)})`; d = `${F}(${poly(B)})`; if (B[1] === 0) { B[1] = 0; d = `${poly([c])}${cas === 2 ? 'x^2' : `x${F}`}`.replace(/^1x/, 'x').replace(/^-1x/, '-x'); } }
const D = [A[0] - B[0], A[1] - B[1]], S = tri([p, r]), second = B[0] ? `(${poly(B)})` : par(B[1]);
return exo({
title: 'Équation avec un facteur commun', skill: 'Se ramener à une équation produit nul',
statement: `Résoudre dans $\\mathbb{R}$ l'équation :\n$$${g} = ${d}$$${DEUX}`, answer: `(${S[0]};${S[1]})`,
hint1: 'Les deux membres ont un facteur commun. Peut-on diviser par ce facteur sans connaître sa valeur ?', hint2: 'Passe tout dans le membre de gauche, puis mets le facteur commun devant un crochet.',
solution: `On passe tout dans un membre, puis on factorise par $${cas === 2 ? 'x' : poly([1, -p])}$ :\n$$${F}\\left[${cas === 1 ? poly(A) : `(${poly(A)})`} - ${second}\\right] = 0$$\n\nOn réduit le crochet : $${F}(${poly(D)}) = 0$.\n\nUn produit est nul si et seulement si l'un au moins de ses facteurs est nul : $${cas === 2 ? 'x' : poly([1, -p])} = 0$ ou $${poly(D)} = 0$, soit $x = ${p}$ ou $x = ${r}$.\n\nDonc $S = \\{${S[0]} ; ${S[1]}\\}$.`,
fautes: [{ a: [String(r), `(${r};${r})`], m: `Tu as sans doute divisé les deux membres par $${cas === 2 ? 'x' : poly([1, -p])}$. Ce facteur peut être nul : passe tout dans un membre et factorise.` }, { a: [String(p), `(${p};${p})`], m: 'Tu as annulé le facteur commun. Après la factorisation, il y a un deuxième facteur.' },
{ a: `(${tri([-p, r]).join(';')})`, m: 'Teste chaque valeur dans l\'équation de départ : les deux membres sont-ils égaux ?' }, { a: `(${tri([-p, -r]).join(';')})`, m: 'Vérifie les signes : pour quelle valeur de $x$ chaque facteur est-il nul ?' }].filter((e, i) => p !== 0 || i !== 2)
});
},
() => {
const [a, r, c, s] = cherche(() => [pick([1, -1, 2, -2, 0.5, -0.5]), rnd(-3, 4), pick([1, -1, 2, -2, 0.5, -0.5]), rnd(-3, 4)], ([k, u, l, v]) => Math.abs(u - v) > 1 && u !== -v && Math.abs(k * u) !== 0 && k !== l && Math.abs(k * u) <= 5 && Math.abs(l * v) <= 5), Q = pick([true, false]), large = pick([true, false]), S = pick([1, -1]);
const lo = Math.min(r, s), hi = Math.max(r, s), dedans = a * c * S < 0, inc = (z) => large && !(Q && z === s), I = zone(dedans, lo, hi, inc(lo), inc(hi)), E = Q ? '\\dfrac{f(x)}{g(x)}' : 'f(x) \\times g(x)', V = (k) => (k > 0 ? 'monte' : 'descend'), w = (z) => String(z).replace('-', '−');
const ligne = (n, k, z) => [n, sg(-k), z === lo ? '0' : '', sg(z === lo ? k : -k), z === hi ? '0' : '', sg(k)], m0 = (z) => (Q && z === s ? '||' : '0'), F = parEcrit(I).slice(0, 2);
return exo({
title: 'Deux droites, un seul signe', skill: 'Étudier le signe d\'un produit ou d\'un quotient à partir de deux droites',
statement: `Voici les droites qui représentent deux fonctions affines $f$ et $g$.${repere({ x: [-5, 6], y: [-5, 5], pasX: 1, pasY: 1, l: 280, courbes: [{ f: (x) => a * (x - r), nom: 'f' }, { f: (x) => c * (x - s), nom: 'g', c: C.rouge }], points: [[r, 0, '', C.bleu], [s, 0, '', C.rouge]], dit: `Deux droites. Celle de f ${V(a)} de gauche à droite et coupe l'axe des abscisses en ${w(r)}. Celle de g ${V(c)} de gauche à droite et le coupe en ${w(s)}.` })}Résoudre $${E} ${sym(S, large)} 0$.${FU}`,
answer: ensr(I), answerType: 'intervalle',
hint1: 'Où la droite de $f$ est-elle au-dessus de l\'axe des abscisses ? Même question pour $g$.', hint2: `Dresse un tableau de signes avec $${lo}$ et $${hi}$${Q ? '. Attention à la valeur qui annule $g(x)$' : ''}.`,
solution: `On lit le signe de $f(x)$ et de $g(x)$ sur les droites, puis on applique la règle des signes.${signes({ x: ['-∞', lo, hi, '+∞'], lignes: [ligne('f(x)', a, r), ligne('g(x)', c, s), [Q ? 'quotient' : 'produit', sg(a * c), m0(lo), sg(-a * c), m0(hi), sg(a * c)]] })}${large ? (Q ? `Le quotient est nul en $${r}$, qui est compris. $${s}$ est une valeur interdite.` : 'Le produit est nul en ces deux valeurs, qui sont comprises.') : 'L\'inégalité est stricte : les deux valeurs sont exclues.'} Donc $S = ${ens(I)}$.`,
fautes: [{ a: F[0].a, m: Q ? 'Les zones sont bonnes. Reprends chaque borne : le quotient y est-il nul, ou n\'existe-t-il pas ? L\'inégalité est-elle large ?' : 'Les zones sont bonnes. Reprends les bornes : le produit y est nul. L\'inégalité le permet-elle ?' }, { a: F[1].a, m: 'Les bornes sont bonnes. Reprends le signe de chaque droite, zone par zone, puis la règle des signes.' }]
});
},
() => {
const p = prenom(), fausse = rnd(1, 4), T = cherche(() => ({ a: pick([1, 2, 3, -1, -2]), r: rnd(-6, 6, [0]), c: pick([1, 2, 3, -1, -2]), s: rnd(-6, 6, [0]), S: pick([1, -1]), large: pick([true, true, false]), haut: pick([true, false]) }), (t) => Math.abs(t.r) !== Math.abs(t.s) && (fausse !== 3 || t.a < 0 || t.c < 0) && (fausse !== 4 || t.large)), { a, r, c, s, S, large, haut } = T;
const s1 = fausse === 1 ? -s : s, r1 = fausse === 2 ? -r : r, num = a < 0 && (c > 0 || haut);
const [ka, kc] = fausse === 3 ? (num ? [1, Math.sign(c)] : [Math.sign(a), 1]) : [Math.sign(a), Math.sign(c)], lo = Math.min(r1, s1), hi = Math.max(r1, s1), dedans = ka * kc * S < 0, mauvais = fausse === 4 ? pick(['interdite', 'zero']) : '';
const inc = (z) => (z === s1 ? mauvais === 'interdite' : large && mauvais !== 'zero'), I = zone(dedans, lo, hi, inc(lo), inc(hi)), J = zone(a * c * S < 0, Math.min(r, s), Math.max(r, s), large && Math.min(r, s) === r, large && Math.max(r, s) === r), E = `${quot([a, r], [c, s])} ${sym(S, large)} 0`;
const suite = (k) => (k > 0 ? 'négatif, puis positif' : 'positif, puis négatif');
const pourquoi = [`$${lin(c, s)} = 0$ donne $x = ${s}$, et non $${-s}$.`, `$${lin(a, r)} = 0$ donne $x = ${r}$, et non $${-r}$.`, `Dans $${num ? lin(a, r) : lin(c, s)}$, le coefficient de $x$ est négatif : l'expression est positive, puis négative.`, mauvais === 'zero' ? `L'inégalité est large, et le quotient vaut $0$ en $${r}$ : ce nombre est solution.` : `$${s}$ est une valeur interdite : elle n'est jamais solution.`][fausse - 1];
return exo({
title: 'Trouver l\'erreur : une inéquation quotient', skill: 'Contrôler la résolution d\'une inéquation quotient',
statement: `${p.nom} résout l'inéquation $${E}$.\n\n**Ligne 1** : la valeur interdite est $${s1}$.\n\n**Ligne 2** : le numérateur s'annule en $${r1}$.\n\n**Ligne 3** : quand $x$ augmente, le numérateur est ${suite(ka)} ; le dénominateur est ${suite(kc)}.\n\n**Ligne 4** : donc $S = ${ens(I)}$.\n\nCe travail contient une erreur. Quelle est la **première ligne fausse** ?\n\n*Écrire seulement son numéro.*`,
answer: String(fausse), hint1: 'Vérifie les lignes dans l\'ordre. Remplace $x$ par les valeurs annoncées, puis regarde les coefficients de $x$.', hint2: 'Si les trois premières lignes sont justes, dresse le tableau et regarde chaque crochet.',
solution: `La première ligne fausse est la **ligne ${fausse}**. ${pourquoi}\n\n**Travail corrigé.**${table([a, r], [c, s], 'quotient', true)}Donc $S = ${ens(J)}$.`,
fautes: [{ a: ['1', '2', '3', '4'].filter((x) => x !== String(fausse)), m: LIGNE }]
});
}
],
4: [
() => {
const [m, r, c, s, k] = cherche(() => [pick([1, -1, 2, -2, 3, -3]), rnd(-6, 7), pick([1, 1, 2, -1]), rnd(-5, 5, [0]), pick([-2, -1, 1, 2, 3])], ([u, v, w, x, y]) => v !== x && u + y * w !== 0 && v !== -x && -u * v - y * w * x !== 0), large = pick([true, false]), S = pick([1, -1]), a = m + k * c, d = -c * s, b = -m * r + k * d;
const lo = Math.min(r, s), hi = Math.max(r, s), I = zone(m * c * S < 0, lo, hi, large && lo === r, large && hi === r), D = poly([c, d]), F = parEcrit(I).slice(0, 2), aDroite = m * S > 0, ks = `${nb(Math.abs(k)) === '1' ? '' : Math.abs(k)}(${D})`;
return exo({
title: 'Comparer un quotient à un nombre', skill: 'Résoudre une inéquation quotient non comparée à zéro',
statement: `Résoudre dans $\\mathbb{R}$ l'inéquation $\\dfrac{${poly([a, b])}}{${D}} ${sym(S, large)} ${k}$.${FU}`, answer: ensr(I), answerType: 'intervalle',
hint1: 'Le signe du dénominateur n\'est pas connu : on ne multiplie pas par lui. À quel nombre sait-on comparer un quotient avec un tableau de signes ?', hint2: `${k > 0 ? 'Soustrais' : 'Ajoute'} $${Math.abs(k)}$ aux deux membres, puis réduis au dénominateur $${D}$.`,
solution: `La valeur interdite est $${s}$. Pour $x \\neq ${s}$, on se ramène à une comparaison avec $0$ :\n$$\\begin{aligned} \\frac{${poly([a, b])}}{${D}} ${plus(-k)} &= \\frac{${poly([a, b])} ${k > 0 ? '-' : '+'} ${ks}}{${D}} \\\\ &= \\frac{${poly([m, -m * r])}}{${D}} \\end{aligned}$$\n\nOn cherche où ce quotient est ${mot(S)}${large ? ' ou nul' : ''}.${table([m, r], [c, s], 'quotient', true)}${large ? `$${r}$ est compris, $${s}$ est interdit.` : 'L\'inégalité est stricte : les deux bornes sont exclues.'} Donc $S = ${ens(I)}$.`,
fautes: [{ a: [true, false].map((g) => ivr(aDroite ? [g, r, INF, false] : [false, -INF, r, g])), m: 'Tu as sans doute multiplié les deux membres par le dénominateur. Son signe change selon $x$ : ramène-toi plutôt à une comparaison avec $0$.' }, ...F]
});
},
() => {
const X = pick([['Une salle d\'escalade', 'séance', 'pour l\'année', [9, 14], [4, 7]], ['Un magasin de location de vélos', 'journée', 'pour la saison', [14, 20], [7, 11]], ['Un atelier de céramique', 'séance', 'pour l\'année', [15, 22], [8, 12]], ['Une patinoire', 'entrée', 'pour l\'hiver', [7, 10], [3, 5]]]);
const [q, p, u, w, ru, rw] = cherche(() => [rnd(...X[3]), rnd(...X[4]), rnd(5, 12), rnd(12, 30), rnd(0, 4), rnd(0, 6)], ([x, y, i, j, k, l]) => x - y >= 2 && k < x - y && l < y && j - i >= 5 && j - i <= 16 && i * (x - y) + k >= 15 && j + (l ? 1 : 0) !== 2 * i + 2), F = u * (q - p) + ru, f = F + p * w + rw;
const n1 = u + 1, n2 = rw ? w : w - 1, quoi = pick(['combien', 'debut', 'fin']), n = { combien: n2 - n1 + 1, debut: n1, fin: n2 }[quoi], U = X[1], num = (a, b) => fr(a, b);
const t = { combien: `Pour combien de nombres entiers de ${U}s la formule B est-elle strictement moins chère que chacune des deux autres ?`, debut: `La formule B est parfois strictement moins chère que chacune des deux autres. Quel est le plus petit nombre de ${U}s pour lequel c'est le cas ?`, fin: `La formule B est parfois strictement moins chère que chacune des deux autres. Quel est le plus grand nombre de ${U}s pour lequel c'est le cas ?` }[quoi];
const TE = `Calcule les trois prix pour ce nombre de ${U}s, puis pour le nombre juste avant et juste après.`;
return exo({
title: 'Trois formules, une plage', skill: 'Encadrer un nombre avec deux inéquations',
statement: `${X[0]} propose trois formules ${X[2]} :\n\n- formule A : $${q}$ € par ${U} ;\n- formule B : $${F}$ € d'abonnement, puis $${p}$ € par ${U} ;\n- formule C : $${f}$ €, nombre de ${U}s illimité.\n\n${t}`, answer: String(n),
hint1: 'Appelle $n$ ce nombre et écris le prix de chaque formule. Quelles comparaisons faut-il faire ?', hint2: `B est moins chère que A quand $${F} + ${p}n < ${q}n$, et moins chère que C quand $${F} + ${p}n < ${f}$.`,
solution: `Pour $n$ ${U}s, les prix sont $${q}n$, $${F} + ${p}n$ et $${f}$ euros.\n\nB est moins chère que A quand :\n$$\\begin{aligned} ${F} + ${p}n &< ${q}n \\\\ ${F} &< ${q - p}n \\\\ n &> ${num(F, q - p)} \\end{aligned}$$\n\nDonc $n \\geqslant ${n1}$.\n\nB est moins chère que C quand :\n$$\\begin{aligned} ${F} + ${p}n &< ${f} \\\\ ${p}n &< ${f - F} \\\\ n &< ${num(f - F, p)} \\end{aligned}$$\n\nDonc $n \\leqslant ${n2}$.\n\nLa formule B est la moins chère de $${n1}$ à $${n2}$ ${U}s. ${quoi === 'combien' ? `Cela fait $${n2} - ${n1} + 1 = ${n}$ nombres.` : `Le plus ${quoi === 'debut' ? 'petit' : 'grand'} est $${n}$.`}`,
fautes: quoi === 'combien'
? [{ a: String(n2), m: 'Pour ce nombre, la formule B est moins chère que C. Mais on demande combien de nombres conviennent, et il faut aussi comparer B et A.' }, { a: String(n1), m: 'Pour ce nombre, la formule B est moins chère que A. Mais on demande combien de nombres conviennent, et il faut aussi comparer B et C.' }, { a: [n - 2, n - 1, n + 1, n + 2].filter((x) => x !== n1 && x !== n2).map(String), m: 'Écris le premier et le dernier nombre qui conviennent, puis compte-les en incluant les deux. Vérifie les prix pour chacun.' }]
: [{ a: [String(n - 1), String(n + 1)], m: TE }, { a: String(quoi === 'debut' ? n2 : n1), m: 'Relis la question : cherche-t-on le début ou la fin de la plage ?' }, ...(quoi === 'debut' ? [{ a: [Math.ceil(F / q), Math.floor(F / q)].filter((x) => Math.abs(x - n) > 1).map(String), m: `Avec la formule B aussi, chaque ${U} se paie. Compare les prix totaux.` }] : [{ a: [Math.floor(f / p), Math.ceil(f / p)].filter((x) => Math.abs(x - n) > 1).map(String), m: 'N\'oublie pas l\'abonnement de la formule B quand tu la compares au forfait.' }]).filter((e) => e.a.length)]
});
},
() => {
const [r, s] = cherche(() => [rnd(-6, 6, [0]), rnd(-6, 6, [0])], ([u, v]) => Math.abs(u) !== Math.abs(v)), dedans = pick([true, false]), t = pick([1, -1]), S = dedans ? -t : t, lo = Math.min(r, s), hi = Math.max(r, s), I = zone(dedans, lo, hi, lo === r, hi === r);
const E = (n, d, x, l, pr) => `$${pr ? prod([1, n], [t, d]) : quot([1, n], [t, d])} ${sym(x, l)} 0$`;
return qcm({
title: 'Retrouver l\'inéquation', skill: 'Construire une inéquation à partir de ses solutions',
statement: `L'ensemble des solutions d'une inéquation est $S = ${ens(I)}$.\n\nQuelle est cette inéquation ?`, bon: E(r, s, S, true),
faux: melange([[E(s, r, S, true), `Regarde le crochet en $${r}$ : ce nombre peut-il être une valeur interdite ?`], [E(r, s, -S, true), 'Choisis un nombre à l\'intérieur de $S$ et teste-le dans cette inéquation.'], [E(r, s, S, true, true), `Remplace $x$ par $${s}$ dans cette inéquation : ce nombre est-il solution ? Et dans $S$ ?`], [E(r, s, S, false), `Remplace $x$ par $${r}$ dans cette inéquation : ce nombre est-il solution ? Et dans $S$ ?`]]),
hint1: 'Regarde les crochets. Que dit un crochet ouvert, alors que l\'autre est fermé ?', hint2: `$${s}$ est exclu : c'est une valeur interdite. $${r}$ est compris : il annule le numérateur.`,
solution: `$${r}$ est compris : le quotient y est nul, et l'inégalité est large. $${s}$ est exclu : il annule le dénominateur.\n\nOn contrôle les zones avec le tableau de signes :${table([1, r], [t, s], 'quotient', true)}Le quotient est ${mot(S)} ou nul sur $${ens(I)}$. L'inéquation est donc ${E(r, s, S, true)}.`
});
},
() => {
const p = prenom(), X = pick([['Au basket', 'lancers francs'], ['Au handball', 'tirs'], ['Au tennis', 'premiers services'], ['Au volley', 'services'], ['Au football', 'tirs au but']]);
const [k, t, s, x] = cherche(() => { const c = pick([60, 70, 75, 80, 90]), y = 5 * rnd(4, 12), z = Math.round(y * (c - rnd(6, 20)) / 100); return [c, y, z, Math.ceil(R((c * y / 100 - z) / (1 - c / 100)))]; }, ([c, y, z, v]) => v >= 4 && v <= 40 && z / y >= 0.4 && c * y / 100 - z >= 2 && Math.ceil(R(c * y / 100 - z)) < v - 1 && v !== z && v !== y && Math.abs(c - Math.round(100 * z / y) - v) > 1), c = nb(k / 100), exact = R((k * t / 100 - s) / (1 - k / 100)), manque = Math.ceil(R(k * t / 100 - s));
const but = R(k * t / 100 - s), reste = nb(R(1 - k / 100));
return exo({
title: 'Remonter son pourcentage de réussite', skill: 'Modéliser par une inéquation quotient',
statement: `${X[0]}, ${p.nom} a tenté $${t}$ ${X[1]} depuis le début de la saison et en a réussi $${s}$. ${p.il === 'il' ? 'Il' : 'Elle'} veut atteindre au moins $${k}\\,\\%$ de réussite, en réussissant tous ses prochains essais.\n\nCombien d'essais, au minimum, doit-${p.il} encore réussir d'affilée ?`, answer: String(x),
hint1: 'Si le nombre d\'essais réussis augmente de $x$, que devient le nombre total d\'essais ?', hint2: `La proportion de réussite devient $\\dfrac{${s} + x}{${t} + x}$. Elle doit être supérieure ou égale à $${c}$.`,
solution: `Après $x$ essais tous réussis, la proportion de réussite est $\\dfrac{${s} + x}{${t} + x}$. On veut :\n$$\\frac{${s} + x}{${t} + x} \\geqslant ${c}$$\n\nComme $x \\geqslant 0$, le dénominateur est **positif** : on peut multiplier par $${t} + x$ sans changer le sens.\n$$\\begin{aligned} ${s} + x &\\geqslant ${c}(${t} + x) \\\\ ${s} + x &\\geqslant ${nb(R(k * t / 100))} + ${c}x \\\\ ${reste}x &\\geqslant ${nb(but)} \\end{aligned}$$\n\nOn divise par $${reste}$ : $x \\geqslant ${Number.isInteger(exact) ? exact : fr(Math.round(but * 100), 100 - k)}$. Il faut au moins $${x}$ essais réussis d'affilée.`,
fautes: [{ a: [String(manque), rep(but)], m: `Tu as cherché $${k}\\,\\%$ de $${t}$ essais. Mais chaque nouvel essai augmente aussi le nombre total d'essais.` }, { a: [String(x - 1), String(x + 1)], m: 'Calcule la proportion de réussite pour ce nombre, puis pour le nombre juste avant.' }, { a: String(s + x), m: 'C\'est le nombre total d\'essais réussis à la fin. On demande combien il faut en ajouter.' }, { a: String(k - Math.round(100 * s / t)), m: 'Un essai réussi ne fait pas gagner un point de pourcentage à chaque fois. Écris la nouvelle proportion avec une lettre.' }]
});
},
() => {
const a = rnd(2, 6), b = rnd(2, 7, [a]), k = rnd(2, 9), c = rnd(2, 5), v = () => pick([true, false]), Z = (x) => `$${x}$`;
const P = [
() => (v() ? { t: Z(`x^2 = ${k}x \\iff {x = 0} \\ \\text{ou} \\ {x = ${k}}`), v: true, p: `On factorise : $x(x - ${k}) = 0$.` } : { t: Z(`x^2 = ${k}x \\iff x = ${k}`), v: false, p: '$0$ est solution de la première équation, pas de la seconde.' }),
() => (v() ? { t: Z(`-${c}x > ${c * a} \\iff x < -${a}`), v: true, p: `On divise par $-${c}$, négatif : le sens change.` } : { t: Z(`-${c}x > ${c * a} \\iff x > -${a}`), v: false, p: `$0$ vérifie la seconde inéquation, pas la première : le sens change quand on divise par $-${c}$.` }),
() => (v() ? { t: Z(`(x - ${a})(x + ${b}) = 0 \\iff {x = ${a}} \\ \\text{ou} \\ {x = -${b}}`), v: true, p: 'C\'est la règle du produit nul.' } : { t: Z(`x(x + ${b}) = ${k} \\iff {x = ${k}} \\ \\text{ou} \\ {x + ${b} = ${k}}`), v: false, p: `Pour $x = ${k}$, le produit vaut $${k * (k + b)}$, et non $${k}$. La règle ne marche qu'avec $0$.` }),
() => (v() ? { t: Z(`\\dfrac{x^2 - ${a * a}}{x - ${a}} = 0 \\iff x = -${a}`), v: true, p: `Le numérateur s'annule en $${a}$ et en $-${a}$, mais $${a}$ est interdit.` } : { t: Z(`\\dfrac{x^2 - ${a * a}}{x - ${a}} = 0 \\iff x^2 = ${a * a}`), v: false, p: `$${a}$ vérifie la seconde équation, mais c'est une valeur interdite dans la première.` }),
() => (v() ? { t: Z(`\\dfrac{x + ${a}}{x - ${b}} > 0 \\iff (x + ${a})(x - ${b}) > 0`), v: true, p: `Ce quotient et ce produit ont le même signe, et $${b}$ n'est solution ni de l'une ni de l'autre.` } : { t: Z(`\\dfrac{x + ${a}}{x - ${b}} \\geqslant 0 \\iff (x + ${a})(x - ${b}) \\geqslant 0`), v: false, p: `$${b}$ vérifie la seconde inéquation, mais c'est une valeur interdite dans la première.` }),
() => (v() ? { t: Z(`(x - ${b})^2 > 0 \\iff x \\neq ${b}`), v: true, p: `Un carré est positif, sauf en $${b}$ où il est nul.` } : { t: Z(`(x - ${b})^2 > 0 \\iff x > ${b}`), v: false, p: `Pour $x = 0$, le carré vaut $${b * b}$, qui est positif, alors que $0 < ${b}$.` }),
() => (v() ? { t: Z(`\\dfrac{x + ${a}}{x^2 + 1} \\leqslant 2 \\iff x + ${a} \\leqslant 2(x^2 + 1)`), v: true, p: '$x^2 + 1$ est toujours positif : on peut multiplier par ce nombre sans changer le sens.' } : { t: Z(`\\dfrac{x + ${a}}{x - ${b}} \\leqslant 2 \\iff x + ${a} \\leqslant 2(x - ${b})`), v: false, p: `Pour $x = 0$, le quotient est négatif, donc inférieur à $2$. Mais $${a} \\leqslant -${2 * b}$ est faux. Le signe de $x - ${b}$ n'est pas connu.` })
];
const L = cherche(() => tire(P, 4).map((f) => f()), (l) => l.some((e) => e.v) && l.some((e) => !e.v));
return multi({
titre: 'Équivalent, ou pas ?', competence: 'Raisonner sur les équivalences',
sujet: 'Le signe $\\iff$ veut dire « exactement les mêmes solutions ».', question: 'Quelles équivalences sont vraies pour tous les réels $x$ ?', propositions: L,
indice: 'Pour réfuter une équivalence, un seul nombre suffit : il est solution d\'un côté, pas de l\'autre.', indice2: 'Essaie $0$, les valeurs interdites et les valeurs qui annulent un facteur.'
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["2N4"] = "722aea";
