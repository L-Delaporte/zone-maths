// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures1ere.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/lyceeFigures2nde.js, js/complementsLycee.js, js/familles/1A1.js, js/familles/1A2.js, js/familles/1A3.js, js/familles/1A4.js, js/familles/1A5.js, js/familles/1A6.js, js/familles/1G1.js, js/familles/1G2.js, js/familles/1G3.js, js/familles/1S1.js, js/familles/1S2.js, js/familles/1S3.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_1re_iv(lo, hi, loClosed, hiClosed) {
const L = lo === null ? ']-\\infty' : (loClosed ? '[' : ']') + lo;
const H = hi === null ? '+\\infty[' : hi + (hiClosed ? ']' : '[');
return `${L} ; ${H}`;
},
_x1A4ext() {
const a = this.randNonZero(-4, 4);
const b = this.randInt(-6, 6);
const k = this.randChoice([1, 1, 2, -1, -2, 3]);
return this.makeExact('1A4', 4, 'Abscisse de l\'extremum de $(ax + b)e^{kx}$',
'Étudier le signe de la dérivée d\'une fonction $(ax + b)e^{kx}$',
`Soit $f(x) = (${this.polyX([a, b])})${k === 1 ? 'e^{x}' : `e^{${this.coefStr(k, 'x')}}`}$ sur $\\mathbb{R}$. La fonction $f$ admet un extremum : en quelle abscisse ?`,
this._xf(-(a + b * k), a * k),
'Dérive avec $(uv)\' = u\'v + uv\'$ et $(e^{kx})\' = ke^{kx}$.',
'Comme $e^{kx} > 0$, $f\'(x)$ a le signe d\'une expression affine : cherche où elle s\'annule.',
`$f'(x) = ${this.coefStr(a, `e^{${this.coefStr(k, 'x')}}`)} + (${this.polyX([a, b])}) \\times ${k === 1 ? '' : this.paren(k)}e^{${this.coefStr(k, 'x')}} = (${this.polyX([a * k, a + b * k])})e^{${this.coefStr(k, 'x')}}$. Elle s'annule en changeant de signe pour $x = ${this.frac(-(a + b * k), a * k)}$ : c'est l'abscisse de l'extremum.`.replace(/e\^\{x\}/g, 'e^{x}'),
{ instruction: 'Saisir la valeur exacte (entier ou fraction).' });
},
_x1A4mod() {
const N0 = this.randChoice([100, 200, 500, 1000, 2000]);
const t = this.randChoice([2, 5, 10, 20, -10, -20, -5]);
const n = this.randInt(2, 5);
const q = 1 + t / 100;
const v = Math.round(N0 * q ** n * 100) / 100;
return this.makeExact('1A4', 3, 'Croissance exponentielle discrète',
'Modéliser une évolution à taux constant (lien avec les suites géométriques)',
`La masse d'une culture de levures, de $${N0}$ mg au départ, ${t > 0 ? 'augmente' : 'diminue'} de $${Math.abs(t)}\\,\\%$ par heure. On modélise cette masse, en mg, après $n$ heures par $N(n) = ${N0} \\times ${this.dec(q)}^n$. Calculer $N(${n})$ (arrondir au centième).`,
this._xd(v, 2),
`${t > 0 ? 'Augmenter' : 'Diminuer'} de $${Math.abs(t)}\\,\\%$ revient à multiplier par $${this.dec(q)}$.`,
`Calcule $${this.dec(q)}^{${n}}$ puis multiplie par $${N0}$.`,
`$N(${n}) = ${N0} \\times ${this.dec(q)}^{${n}} ${Math.abs(N0 * q ** n - v) < 1e-7 ? '=' : '\\approx'} ${this.dec(v, 2)}$. La suite $(N(n))$ est géométrique de raison $${this.dec(q)}$ : c'est une évolution exponentielle.`,
{ instruction: 'Saisir la valeur arrondie au centième, par exemple 1102,5.' });
},
_x1A4dec() {
const N0 = this.randChoice([50, 80, 100, 200, 500, 1000]);
const k = this.randChoice([0.1, 0.2, 0.25, 0.5, 0.05, 0.3, 0.4]);
return this.makeExact('1A4', 2, 'Décroissance exponentielle $e^{-kt}$',
'Dériver une fonction $t \\mapsto Ae^{-kt}$',
`La quantité d'un médicament dans le sang est modélisée par $Q(t) = ${N0}e^{-${this.dec(k)}t}$ (en mg, $t$ en heures). Calculer $Q'(0)$, vitesse d'évolution de la quantité à l'instant $t = 0$ (en mg/h).`,
this._xd(-k * N0),
'Pour tout réel $a$, la dérivée de $t \\mapsto e^{at}$ est $t \\mapsto ae^{at}$.',
`Ici $a = -${this.dec(k)}$ et $e^0 = 1$.`,
`$Q'(t) = ${N0} \\times (-${this.dec(k)})e^{-${this.dec(k)}t} = ${this.dec(-k * N0)}e^{-${this.dec(k)}t}$, donc $Q'(0) = ${this.dec(-k * N0)}$ : la quantité diminue (fonction décroissante).`,
{ instruction: 'Saisir un nombre (avec son signe).' });
},
_1A4_exp(k) {
return k === 0 ? '1' : `e^{${this.coefStr(k, 'x')}}`;
},
gen_1A4(tier) {
const xq = this._lyX('1A4', tier, [3, 3, 3, 3][tier - 1]);
if (xq) return xq;
if (tier === 1) {
const fam = this.randInt(0, 2);
if (fam === 0) {
const a = this.randNonZero(-5, 6);
const b = this.randNonZero(-5, 6);
let c = this.randNonZero(-4, 5);
const k = a + b - c;
return this._xa(k === 1 ? null : [String(k), 'Le résultat s\'écrit $e^{kx}$ : saisir $k$.'], '1A4', 1, 'Propriétés algébriques de l\'exponentielle',
"Utiliser $e^a e^b = e^{a+b}$ et $\\frac{e^a}{e^b} = e^{a-b}$",
`Simplifier l'expression : $A = \\frac{${this._1A4_exp(a)} \\times ${this._1A4_exp(b)}}{${this._1A4_exp(c)}}$.`,
`$A = ${this._1A4_exp(k)}$`,
[`$A = ${this._1A4_exp(a * b - c)}$`, `$A = ${this._1A4_exp(a + b + c)}$`, `$A = ${this._1A4_exp(a - b - c)}$`, `$A = ${this._1A4_exp(c - a - b)}$`, `$A = ${this._1A4_exp(k + 1)}$`, `$A = ${this._1A4_exp(k - 1)}$`],
"$e^u \\times e^v = e^{u+v}$ et $\\frac{e^u}{e^w} = e^{u-w}$.",
`Additionne les exposants du numérateur puis soustrais celui du dénominateur.`,
`$A = e^{${this.coefStr(a, 'x')} ${this.formatSign(b).replace(/(\d+)$/, '$1x').replace(/^([+-]) 1x$/, '$1 x')} ${this.formatSign(-c).replace(/(\d+)$/, '$1x').replace(/^([+-]) 1x$/, '$1 x')}} = ${this._1A4_exp(k)}$.`
);
}
if (fam === 1) {
const a = this.randNonZero(-4, 4);
const n = this.randInt(2, 4);
const b = this.randNonZero(-5, 5);
const k = a * n + b;
return this._xa(k === 1 ? null : [String(k), 'Le résultat s\'écrit $e^{kx}$ : saisir $k$.'], '1A4', 1, 'Puissance d\'une exponentielle',
"Utiliser $(e^a)^n = e^{na}$",
`Simplifier l'expression : $B = \\left(${this._1A4_exp(a)}\\right)^${n} \\times ${this._1A4_exp(b)}$.`,
`$B = ${this._1A4_exp(k)}$`,
[`$B = ${this._1A4_exp(a + n + b)}$`, `$B = ${this._1A4_exp(a * n * b)}$`, `$B = ${this._1A4_exp(a ** n + b)}$`, `$B = ${this._1A4_exp(a * n - b)}$`, `$B = ${this._1A4_exp(k + 1)}$`, `$B = ${this._1A4_exp(k - 1)}$`],
"$(e^a)^n = e^{na}$.",
`$\\left(${this._1A4_exp(a)}\\right)^${n} = ${this._1A4_exp(a * n)}$.`,
`$B = ${this._1A4_exp(a * n)} \\times ${this._1A4_exp(b)} = ${this._1A4_exp(k)}$.`
);
}
const a = this.randInt(2, 9);
const b = this.randNonZero(-6, 6);
const c = this.randInt(2, 7);
const k = a + b - c;
const E = (n) => (n === 0 ? '1' : n === 1 ? 'e' : `e^{${n}}`);
return this._xa(k === 1 ? null : [String(k), 'Le résultat s\'écrit $e^{n}$ : saisir $n$.'], '1A4', 1, 'Calcul avec des puissances de $e$',
"Utiliser $e^a e^b = e^{a+b}$ et $\\frac{e^a}{e^b} = e^{a-b}$",
`Écrire sous la forme d'une seule puissance de $e$ : $C = \\frac{${E(a)} \\times ${E(b)}}{${E(c)}}$.`,
`$C = ${E(k)}$`,
[`$C = ${E(a * b - c)}$`, `$C = ${E(a + b + c)}$`, `$C = ${E(a * b === c ? k + 2 : Math.round(a * b / c) === a * b / c ? a * b / c : k - 1)}$`, `$C = ${E(-k)}$`],
"$e^a \\times e^b = e^{a+b}$ et $\\frac{e^a}{e^b} = e^{a-b}$.",
`Calcule l'exposant $${a} ${this.formatSign(b)} - ${c}$.`,
`$C = e^{${a} ${this.formatSign(b)} - ${c}} = ${E(k)}$.`
);
}
if (tier === 2) {
const fam = this.randInt(0, 2);
if (fam === 0) {
let k;
do { k = this.randNonZero(-6, 7); } while (k === 1);
const c = this.randNonZero(-4, 5);
const d = this.randInt(-6, 6);
const E = `e^{${this.coefStr(k, 'x')}}`;
const val = c * k + d;
return this._xa([String(val), 'Saisir la valeur de $f\'(0)$.'], '1A4', 2, 'Nombre dérivé en $0$ avec $e^{kx}$',
"Appliquer $(e^{kx})' = ke^{kx}$ puis $e^0 = 1$",
`On considère la fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = ${this.poly([[c, E], [d, 'x']])}$. Déterminer $f'(x)$, puis calculer $f'(0)$.`,
`$f'(0) = ${val}$`,
[`$f'(0) = ${c + d}$`, `$f'(0) = ${k + d}$`, `$f'(0) = ${c * k}$`, `$f'(0) = ${c * k - d}$`, `$f'(0) = ${-val}$`],
"Dérive chaque terme avec $(e^{kx})' = k\\,e^{kx}$, puis remplace $x$ par $0$ en utilisant $e^0 = 1$.",
`Commence par la dérivée de $${E}$, qui est $${this.coefStr(k, E)}$.`,
`$f'(x) = ${this.poly([[c * k, E], [d, '']])}$ et $e^0 = 1$, donc $f'(0) = ${d === 0 ? val : `${c * k} ${this.formatSign(d)} = ${val}`}$.`
);
}
if (fam === 1) {
const a = this.randNonZero(-4, 5);
const b = this.randInt(-6, 6);
const ans = `$f'(x) = (${this.polyX([a, a + b])})e^{x}$`;
return this._xa([`(${a};${a + b})`, 'Écrire $f\'(x) = (mx + p)e^{x}$ et saisir (m ; p).'], '1A4', 2, 'Dérivée d\'un produit avec $e^x$',
"Appliquer $(uv)' = u'v + uv'$",
`Déterminer la dérivée de $f(x) = (${this.polyX([a, b])})e^{x}$.`,
ans,
[`$f'(x) = ${this.coefStr(a, 'e^{x}')}$`, `$f'(x) = (${this.polyX([a, b])})e^{x}$`, `$f'(x) = (${this.polyX([a, b - a])})e^{x}$`, `$f'(x) = (${this.polyX([a, a * b])})e^{x}$`],
"Pose $u(x) = " + this.polyX([a, b]) + "$ et $v(x) = e^x$.",
`$u'(x) = ${a}$ et $v'(x) = e^x$ ; factorise par $e^x$.`,
`$f'(x) = ${this.coefStr(a, 'e^{x}')} + (${this.polyX([a, b])})e^{x} = (${this.polyX([a, a + b])})e^{x}$.`
);
}
const a = this.randNonZero(-3, 4);
const b = this.randInt(-5, 5);
const k = this.randChoice([-3, -2, -1, 2, 3]);
const ek = `e^{${this.coefStr(k, 'x')}}`;
const ans = `$f'(x) = (${this.polyX([a * k, a + b * k])})${ek}$`;
return this._xa([`(${a * k};${a + b * k})`, `Écrire $f'(x) = (mx + p)${ek}$ et saisir (m ; p).`], '1A4', 2, 'Dérivée de $(ax + b)e^{kx}$',
"Combiner produit et $(e^{kx})' = ke^{kx}$",
`Déterminer la dérivée de $f(x) = (${this.polyX([a, b])})${ek}$.`,
ans,
[`$f'(x) = (${this.polyX([a * k, a + b])})${ek}$`, `$f'(x) = ${this.coefStr(a * k, ek)}$`, `$f'(x) = (${this.polyX([a, a + b * k])})${ek}$`, `$f'(x) = (${this.polyX([a * k, b * k - a])})${ek}$`],
`Pose $u(x) = ${this.polyX([a, b])}$ et $v(x) = ${ek}$, donc $v'(x) = ${this.coefStr(k, ek)}$.`,
"Factorise par l'exponentielle.",
`$f'(x) = ${this.coefStr(a, ek)} + (${this.polyX([a, b])}) \\times ${this.paren(k)}${ek} = (${this.polyX([a * k, a + b * k])})${ek}$.`
);
}
if (tier === 3) {
const fam = this.randInt(0, 2);
let a; let b; let c; let d;
do { a = this.randNonZero(-4, 4); c = this.randInt(-4, 4); } while (a === c);
b = this.randInt(-6, 6);
d = this.randInt(-6, 6);
const L = this.poly([[a, 'x'], [b, '']]);
if (fam === 0) {
const R = this.poly([[c, 'x'], [d, '']]);
const xs = this.frac(d - b, a - c);
return this._xa([this._xf(d - b, a - c)], '1A4', 3, 'Équation avec des exponentielles',
"Utiliser $e^A = e^B \\iff A = B$",
`Résoudre dans $\\mathbb{R}$ l'équation : $e^{${L}} = ${this.pow('e', R)}$.`,
`$S = \\{${xs}\\}$`,
[`$S = \\{${this.frac(d + b, a - c)}\\}$`, `$S = \\{${this.frac(d - b, a + c === 0 ? 1 : a + c)}\\}$`, '$S = \\emptyset$', `$S = \\{${this.frac(b - d, a - c)}\\}$`, `$S = \\{${this.frac(d - b + 1, a - c)}\\}$`, `$S = \\{${this.frac(d - b - 1, a - c)}\\}$`],
"La fonction exponentielle est strictement croissante : $e^A = e^B \\iff A = B$.",
`Résous l'équation du premier degré $${L} = ${R}$.`,
`$${this._iffChain(`e^{${L}} = ${this.pow('e', R)}`, `${L} = ${R}`, `${this.coefStr(a - c, 'x')} = ${d - b}`, `x = ${xs}`)}$.`
);
}
if (fam === 1) {
const xs = this.frac(-b, a);
const k = this.randChoice([1, 1, 2, 3]);
const lhs = k === 1 ? `e^{${L}} = 1` : `${k}e^{${L}} = ${k}`;
return this._xa([this._xf(-b, a)], '1A4', 3, 'Équation $e^{u(x)} = 1$',
"Utiliser $e^A = 1 \\iff A = 0$",
`Résoudre dans $\\mathbb{R}$ l'équation : $${lhs}$.`,
`$S = \\{${xs}\\}$`,
[`$S = \\{${this.frac(b, a)}\\}$`, `$S = \\{${this.frac(1 - b, a)}\\}$`, '$S = \\emptyset$', `$S = \\{${this.frac(-a, b === 0 ? 1 : b)}\\}$`],
"$e^A = 1 = e^0 \\iff A = 0$.",
`Résous $${L} = 0$.`,
`$${this._iffChain(lhs, `e^{${L}} = e^{0}`, `${L} = 0`, `x = ${xs}`)}$.`
);
}
const R = this.poly([[c, 'x'], [d, '']]);
const op = this.randChoice(['>', '<', '\\ge', '\\le']);
const closed = op === '\\ge' || op === '\\le';
const greater = op === '>' || op === '\\ge';
const k = a - c;
const xs = this.frac(d - b, k);
const right = greater === (k > 0);
const ans = right ? `$S = ${this._1re_iv(xs, null, closed, false)}$` : `$S = ${this._1re_iv(null, xs, false, closed)}$`;
const opp = right ? `$S = ${this._1re_iv(null, xs, false, closed)}$` : `$S = ${this._1re_iv(xs, null, closed, false)}$`;
return this.makeMcq('1A4', 3, 'Inéquation avec des exponentielles',
"Utiliser $e^A < e^B \\iff A < B$",
`Résoudre dans $\\mathbb{R}$ l'inéquation : $e^{${L}} ${op} ${this.pow('e', R)}$.`,
ans,
[opp, right ? `$S = ${this._1re_iv(xs, null, !closed, false)}$` : `$S = ${this._1re_iv(null, xs, false, !closed)}$`, `$S = ${this._1re_iv(this.frac(b - d, k), null, closed, false)}$`, `$S = ${this._1re_iv(null, this.frac(b - d, k), false, closed)}$`],
"La fonction exponentielle est strictement croissante : elle conserve l'ordre.",
`Résous l'inéquation $${L} ${op} ${R}$ ; attention si tu divises par un nombre négatif.`,
`$${this._iffChain(`e^{${L}} ${op} ${this.pow('e', R)}`, `${L} ${op} ${R}`, `${this.coefStr(k, 'x')} ${op} ${d - b}`)}$. ${k < 0 ? 'On divise par $' + k + ' < 0$ : le sens de l\'inégalité change. ' : ''}Donc ${ans}.`
);
}
const fam = this.randInt(0, 2);
if (fam === 0) {
const a = this.randNonZero(-3, 3);
const b = this.randInt(-5, 5);
const xe = this.frac(-(a + b), a);
const typ = a > 0 ? 'minimum' : 'maximum';
const ivC = (x, right) => `$${right ? this._1re_iv(x, null, true, false) : this._1re_iv(null, x, false, true)}$`;
return this.makeMcq('1A4', 4, 'Étude d\'une fonction $(ax + b)e^x$',
"Étudier le signe de $f'(x)$ sachant que $e^x > 0$",
`Soit $f(x) = (${this.polyX([a, b])})e^{x}$ sur $\\mathbb{R}$. Déterminer le plus grand intervalle sur lequel $f$ est croissante.`,
ivC(xe, a > 0),
[ivC(xe, a < 0), ivC(this.frac(-b, a), a > 0), ivC(this.frac(a + b, a), a > 0), '$\\mathbb{R}$'],
"Dérive avec $(uv)' = u'v + uv'$ puis factorise par $e^x$.",
`$f'(x) = (${this.polyX([a, a + b])})e^{x}$, du signe de $${this.polyX([a, a + b])}$.`,
`$f'(x) = (${this.polyX([a, a + b])})e^{x}$. Comme $e^x > 0$, $f'(x)$ a le signe de $${this.polyX([a, a + b])}$, qui s'annule en $${xe}$ en passant ${a > 0 ? 'du négatif au positif' : 'du positif au négatif'}. Donc $f$ est croissante sur ${ivC(xe, a > 0)} et décroissante sur ${ivC(xe, a < 0)} : elle admet un ${typ} en $x = ${xe}$.`
);
}
if (fam === 1) {
const k = this.randChoice([-4, -3, -2, -1, 1, 2, 3, 4]);
const c = this.randChoice([1, 2, 3, -1, -2]);
const ek = `e^{${this.coefStr(k, 'x')}}`;
const xe = this.frac(-1, k);
const typ = (c * k < 0) ? 'maximum' : 'minimum';
const ivD = (x, right) => `$${right ? this._1re_iv(x, null, true, false) : this._1re_iv(null, x, false, true)}$`;
const decRight = c * k < 0;
return this.makeMcq('1A4', 4, 'Extremum d\'une fonction $cxe^{kx}$',
"Étudier le signe de $f'(x)$ sachant que $e^{kx} > 0$",
`Soit $f(x) = ${this.coefStr(c, 'x')}${ek}$ sur $\\mathbb{R}$. Déterminer le plus grand intervalle sur lequel $f$ est décroissante.`,
ivD(xe, decRight),
[ivD(xe, !decRight), ivD(this.frac(1, k), decRight), ivD(String(k), decRight), ivD('0', decRight)],
"$f'(x) = u'v + uv'$ avec $u(x) = " + this.coefStr(c, 'x') + "$.",
`$f'(x) = ${c === 1 ? '' : c === -1 ? '-' : c}(${this.polyX([k, 1])})${ek}$.`,
`$f'(x) = ${this.poly([[c, ek], [c * k, 'x' + ek]])} = ${c === 1 ? '' : c === -1 ? '-' : c}(${this.polyX([k, 1])})${ek}$, qui s'annule en $x = ${xe}$ en changeant de signe. Le coefficient de $x$ dans $f'(x)/e^{${this.coefStr(k, 'x')}}$ vaut $${c * k}$, donc $f'$ passe ${c * k > 0 ? 'du négatif au positif' : 'du positif au négatif'} : $f$ est décroissante sur ${ivD(xe, decRight)} et croissante sur ${ivD(xe, !decRight)} ; elle admet un ${typ} en $x = ${xe}$.`.replace('(x)/e', '(x) / e')
);
}
const a = this.randNonZero(-4, 4);
const b = this.randNonZero(-6, 6);
const r = this.frac(-b, a);
const pos = a > 0;
const ans = pos ? `$${this._1re_iv(r, null, true, false)}$` : `$${this._1re_iv(null, r, false, true)}$`;
const opp = pos ? `$${this._1re_iv(null, r, false, true)}$` : `$${this._1re_iv(r, null, true, false)}$`;
return this.makeMcq('1A4', 4, 'Signe d\'une expression avec exponentielle',
"Utiliser $e^x > 0$ pour tout réel $x$",
`Sur quel ensemble la fonction $f(x) = (${this.polyX([a, b])})e^{x}$ est-elle positive ou nulle ?`,
ans,
[opp, `$${this._1re_iv(this.frac(b, a), null, true, false)}$`, '$\\mathbb{R}$', `$${this._1re_iv(null, this.frac(b, a), false, true)}$`],
"Pour tout réel $x$, $e^x > 0$ : le signe de $f(x)$ est celui de l'autre facteur.",
`Étudie le signe de $${this.polyX([a, b])}$.`,
`$e^x > 0$, donc $f(x) \\ge 0 \\iff ${this.polyX([a, b])} \\ge 0 \\iff x ${pos ? '\\ge' : '\\le'} ${r}$${pos ? '' : ' (on divise par un nombre négatif)'}. L'ensemble cherché est ${ans}.`
);
}
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'1A4': { 2: ['_x1A4dec'], 3: ['_x1A4mod'], 4: ['_x1A4ext'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const XS = [-3, -1.5, 0.5, 1, 2, 4];
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1A4() {
const f = rnd(2, 4), a = rnd(2, 5), b = rnd(2, 4, a === 2 ? [2] : []), c = rnd(2, 6), d = rnd(2, 5, [c]), e = (k) => `e^{${k === 1 ? '' : k}x}`;
const juste = a * b + c - d, u = f === 2 ? a + b : a * b, v = f === 3 ? u * c : u + c, w = f === 4 ? v + d : v - d;
return {
type: 'calcul', sujet: 'propriétés de l\'exponentielle', intro: `Voici la simplification ${de(nom())}.`, fausse: f, v: { xs: XS },
lignes: [`$\\dfrac{\\left(${e(a)}\\right)^{${b}} \\times ${e(c)}}{${e(d)}}$`, `$= \\dfrac{${e(u)} \\times ${e(c)}}{${e(d)}}$`, `$= \\dfrac{${e(v)}}{${e(d)}}$`, `$= ${e(w)}$`],
pourquoi: f === 2 ? `$\\left(${e(a)}\\right)^{${b}}$ est le produit de $${b}$ facteurs $${e(a)}$ : on **multiplie** les exposants.`
: f === 3 ? 'Dans un produit d\'exponentielles, on **ajoute** les exposants.' : 'Dans un quotient d\'exponentielles, on **soustrait** l\'exposant du dénominateur.',
correction: `$\\dfrac{${e(a * b)} \\times ${e(c)}}{${e(d)}} = \\dfrac{${e(a * b + c)}}{${e(d)}} = ${e(juste)}$.`,
demande: 'L\'expression est égale à $e^{kx}$. Combien vaut $k$ ?', reponse: juste, cible: `${a}*${b}+${c}-${d}`,
indice: 'Les règles sont les mêmes qu\'avec les puissances de $10$.', indice2: 'Produit : les exposants s\'ajoutent. Quotient : ils se soustraient. Puissance de puissance : ils se multiplient.'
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
const txt = G.atelier.txt;
const fr = G.atelier.fr;
const par = G.atelier.par;
const plus = G.atelier.plus;
const poly = G.atelier.poly;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const ordre = G.atelier.ordre;
const tableau = G.atelier.tableau;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const polygone = G.atelierFigures.polygone;
const repere = G.atelierFigures.repere;
const ENT = '\n\n*Écrire un entier ou une fraction irréductible, par exemple 5/7.*';
const net = (x) => Math.round(x * 1e6) / 1e6;
const cent = (x) => Math.round(x * 100) / 100;
const ex = (k, v = 't') => `e^{${k === 1 ? '' : k === -1 ? '-' : nb(k)}${v}}`;
const pe = (n) => (n === 1 ? 'e' : `e^{${n}}`);
const affine = (s) => { let a = 0, b = 0; for (const m of s.replace(/\s/g, '').matchAll(/([+-]?)(\d*)(x?)/g)) if (m[2] || m[3]) { const v = (m[1] === '-' ? -1 : 1) * (m[2] ? +m[2] : 1); if (m[3]) a += v; else b += v; } return [a, b]; };
const expo = (s) => { const t = s.trim(), m = t.match(/^e\^\{?([^{}]*)\}?$/); return t === '1' ? [0, 0] : t === 'e' ? [0, 1] : affine(m ? m[1] : '0'); };
const tape = (t) => t.replace(/\$/g, '').replace(/^\s*(?:[A-Z]|f'\([x0]\))\s*=\s*/, '').replace(/(-?)\\d?frac\{(-?\d+)\}\{(\d+)\}/g, '$1$2/$3').replace(/\\infty/g, '∞').replace(/\\\{|\\\}|\s/g, '');
const fautes = (q, o) => {
const s = q.statement, X = (n, d = 1) => o.fraction(n, d);
const table = (l, lu, reste) => {
const vus = new Set(), T = l.map(([a, m]) => [[].concat(a).filter((t) => !vus.has(t) && vus.add(t)), m]).filter(([a]) => a.length);
if (!q.options || !q.options.length) return T.map(([a, m]) => ({ a, m }));
return q.options.filter((t, i) => i !== q.correctIndex).map((t) => { const v = lu(t), hit = T.find(([a]) => a.includes(v)); return hit || reste ? { a: t, m: hit ? hit[1] : reste } : null; }).filter(Boolean);
};
const rang = (t) => { const [a, b] = expo(t.replace(/\$/g, '').replace(/^\s*[A-Z] = /, '')); return String(a || b); };
const couple = (t) => { const m = t.match(/= (?:\(([^)]*)\)|(-?\d*))e\^/); if (!m) return ''; const [a, b] = m[1] === undefined ? [0, m[2] === '' ? 1 : m[2] === '-' ? -1 : +m[2]] : affine(m[1]); return `(${a};${b})`; };
const iv = (b, droite, ferme) => (droite ? `${ferme ? '[' : ']'}${b};+∞[` : `]-∞;${b}${ferme ? ']' : '['}`);
const f = s.match(/f\(x\) = \(([^)]*)\)e\^\{([^}]*)\}/), [a, b] = f ? affine(f[1]) : [], [k] = f ? affine(f[2]) : [];
const REELS = ['R', 'ℝ', ']-∞;+∞['], reel = (t) => (/mathbb/.test(t) ? 'ℝ' : tape(t));
switch (q.title) {
case 'Propriétés algébriques de l\'exponentielle': case 'Calcul avec des puissances de $e$': {
const m = s.match(/\\frac\{(.*?) \\times (.*?)\}\{(e(?:\^\{[^}]*\})?|1)\}/);
if (!m) return [];
const [u, v, w] = m.slice(1).map((t) => { const [x, y] = expo(t); return x || y; });
return table([
[X(u * v - w), 'Tu as multiplié les deux exposants du numérateur. Dans un produit d\'exponentielles, les exposants s\'ajoutent.'],
[X(u + v), 'C\'est l\'exposant du numérateur. Il reste à diviser : on soustrait l\'exposant du dénominateur.'],
[X(u + v + w), 'Tu as ajouté l\'exposant du dénominateur. Diviser par $e^{b}$ revient à **soustraire** $b$, avec son signe.'],
[X(w - u - v), 'La soustraction est à l\'envers : exposant du numérateur moins exposant du dénominateur.'],
[X(u - v - w), 'Tu as soustrait le deuxième exposant. Entre les deux facteurs du numérateur, le signe est $\\times$ : on ajoute.'],
[X(u * v, w), 'Tu as traité les exposants comme des nombres à multiplier et à diviser. On les ajoute, puis on soustrait.']
], rang, 'Reprends en deux étapes : ajoute les exposants du numérateur, puis soustrais celui du dénominateur, en surveillant les signes.');
}
case 'Puissance d\'une exponentielle': {
const m = s.match(/\\left\((e\^\{[^}]*\})\\right\)\^\{?(\d)\}? \\times (e\^\{[^}]*\})/);
if (!m) return [];
const [u] = expo(m[1]), n = +m[2], [v] = expo(m[3]);
return table([
[X(u + n + v), `Tu as ajouté $${n}$ à l'exposant. Une puissance de puissance se calcule en **multipliant** : le facteur est répété $${n}$ fois.`],
[X(u * n), 'C\'est l\'exposant de la parenthèse seule. Il reste à multiplier par la deuxième exponentielle.'],
[X(u * n * v), 'La parenthèse est juste, mais le produit de deux exponentielles se calcule en **ajoutant** les exposants.'],
[X(u ** n + v), `Tu as élevé l'exposant à la puissance $${n}$. On le multiplie par $${n}$.`],
[X(u * n - v), 'Tu as soustrait le dernier exposant. Le signe est $\\times$ : on l\'ajoute, avec son signe.'],
[X(u + v), `Tu as oublié la puissance $${n}$ : elle agit sur toute la parenthèse.`]
], rang, `Reprends en deux étapes : multiplie l'exposant de la parenthèse par $${n}$, puis ajoute l'autre exposant.`);
}
case 'Nombre dérivé en $0$ avec $e^{kx}$': {
const m = s.match(/f\(x\) = (-?\d*)e\^\{(-?\d*)x\}(?: ([+-]) (\d*)x)?/);
if (!m) return [];
const co = (t) => (t === '' ? 1 : t === '-' ? -1 : +t), c = co(m[1]), n = co(m[2]), d = m[3] ? (m[3] === '-' ? -1 : 1) * co(m[4]) : 0;
return table([
[X(c + d), `Tu as oublié un facteur : la dérivée de $${ex(n, 'x')}$ est $${n === -1 ? '-' : n}${ex(n, 'x')}$.`],
[X(n + d), 'Le coefficient placé devant l\'exponentielle a disparu : il multiplie aussi la dérivée.'],
[X(c * n), 'Tu as oublié le deuxième terme : sa dérivée est un nombre fixe, qui compte aussi pour $x = 0$.'],
[X(c * n - d), 'Vérifie le signe du deuxième terme quand tu dérives.'],
[X(d), 'L\'exponentielle ne disparaît pas en $0$ : $e^0 = 1$, et non $0$.'],
[X(c), 'C\'est $f(0)$. On demande $f\'(0)$ : dérive d\'abord, puis remplace $x$ par $0$.']
], tape, 'Dérive terme à terme, puis remplace $x$ par $0$ en utilisant $e^0 = 1$. Vérifie chaque signe.');
}
case 'Dérivée d\'un produit avec $e^x$':
return table([
[`(${a};${b})`, 'Tu as recopié $f(x)$. L\'exponentielle est égale à sa dérivée, mais pas ce produit : il faut aussi dériver le premier facteur.'],
[`(0;${a})`, 'Tu as multiplié les deux dérivées. La dérivée d\'un produit est $u\'v + uv\'$.'],
[`(${a};${b - a})`, 'La formule est $u\'v + uv\'$, avec un signe $+$ entre les deux termes.'],
[`(${a};${a * b})`, 'Pour factoriser par $e^x$, on **ajoute** les deux constantes, on ne les multiplie pas.']
], couple, 'Écris $u\'v + uv\'$ en entier avant de factoriser par l\'exponentielle.');
case 'Dérivée de $(ax + b)e^{kx}$':
return table([
[`(${a};${a + b})`, `La dérivée de $${ex(k, 'x')}$ n'est pas $${ex(k, 'x')}$ : il manque le facteur $${k}$.`],
[`(${a * k};${a + b})`, `Le facteur $${k}$ multiplie toute la parenthèse, donc aussi le nombre seul.`],
[`(0;${a * k})`, 'Tu as multiplié les deux dérivées. La dérivée d\'un produit est $u\'v + uv\'$.'],
[`(${a};${a + b * k})`, `Le facteur $${k}$ multiplie toute la parenthèse, donc aussi le terme en $x$.`],
[`(${a * k};${b * k})`, 'C\'est seulement $uv\'$. Il manque l\'autre terme, $u\'v$.'],
[`(${a * k};${b * k - a})`, 'La formule est $u\'v + uv\'$, avec un signe $+$ entre les deux termes.']
], couple, 'Écris $u\'v + uv\'$ en entier avant de factoriser par l\'exponentielle.');
case 'Décroissance exponentielle $e^{-kt}$': {
const m = s.match(/Q\(t\) = ([\d\\,]+)e\^\{-([\d{},]+)t\}/);
if (!m) return [];
const [A, r] = m.slice(1).map((t) => +t.replace(/\\,/g, '').replace('{,}', '.'));
return [{ a: X(A), m: 'C\'est $Q(0)$, la quantité au départ. On demande $Q\'(0)$, la vitesse à cet instant.' }, { a: o.decimal(A * r), m: 'Dans l\'exposant, le nombre qui multiplie $t$ est négatif. Et une quantité qui diminue a une dérivée négative.' },
{ a: o.decimal(-r), m: 'Le coefficient placé devant l\'exponentielle a disparu : il multiplie aussi la dérivée.' }, { a: '0', m: 'L\'exponentielle ne s\'annule pas en $0$ : $e^0 = 1$.' }];
}
case 'Trouver l\'erreur : propriétés de l\'exponentielle':
return ['1', '2', '3', '4'].filter((t) => t !== q.answer).map((t) => ({ a: t, m: t === '1' ? 'La ligne 1 est l\'expression de départ. Cherche le premier passage où une règle est mal utilisée.' : 'Compare cette ligne à la précédente : quelle règle a servi, et est-elle bien utilisée ? Fais de même pour les autres lignes.' }));
case 'Corriger l\'erreur : propriétés de l\'exponentielle': {
const l = s.match(/= e\^\{(-?\d*)x\}\$/g) || [], [z] = l.length ? expo(l.pop().slice(2, -1)) : [];
return z === undefined ? [] : [{ a: X(z), m: 'C\'est l\'exposant de la dernière ligne, qui suit l\'erreur. Repars de la ligne 1.' }];
}
case 'Équation avec des exponentielles': {
if (/x\^2/.test(s)) return [{ a: '$S = \\{-2 ; -3\\}$', m: 'Teste $-2$ dans l\'équation : les deux exposants sont-ils égaux ? Reprends les signes de la somme des racines.' }, { a: '$S = \\{3\\}$', m: 'Une équation du second degré peut avoir deux solutions : range tout du même côté, puis calcule le discriminant.' }, { a: '$S = \\emptyset$', m: 'Range tout du même côté : quel est le signe du discriminant ?' }];
const m = s.match(/: \$(.*?) = (.*?)\$/);
if (!m) return [];
const [u, v] = expo(m[1]), [w, z] = expo(m[2]);
return table([
[X(v - z, u - w), 'Vérifie les signes : les termes en $x$ d\'un côté, les nombres de l\'autre, et chaque terme déplacé change de signe.'],
[X(z + v, u - w), 'En passant de l\'autre côté du signe égal, le nombre ajouté change de signe.'],
...(u + w ? [[X(z - v, u + w), 'En passant de l\'autre côté du signe égal, le terme en $x$ change de signe.']] : []),
...(z - v ? [[X(u - w, z - v), 'La dernière division est à l\'envers : on divise par le coefficient de $x$.']] : [])
], tape, 'Deux exponentielles sont égales quand leurs exposants le sont : cette équation du premier degré a une solution. Reprends sa résolution.');
}
case 'Équation $e^{u(x)} = 1$': {
const m = s.match(/e\^\{([^}]*)\}/);
if (!m) return [];
const [u, v] = affine(m[1]);
return table([
[X(1 - v, u), 'Tu as résolu « exposant $= 1$ ». Or $e^1 = e$. Quel exposant donne $1$ ?'],
[X(v, u), 'L\'exposant doit être nul. Pour isoler $x$, le nombre ajouté change de signe.'],
...(v * v !== u * u && v ? [[X(-u, v), 'La division est à l\'envers : on divise par le coefficient de $x$.']] : [])
], tape, 'Le nombre $1$ est une puissance de $e$ : l\'équation a donc une solution.');
}
case 'Inéquation avec des exponentielles': {
const m = s.match(/: \$(.*?) (<|>|\\ge|\\le) (.*?)\$/);
if (!m) return [];
const [u, v] = expo(m[1]), [w, z] = expo(m[3]), c = /e$/.test(m[2]), n = u - w, d = (/>|ge/.test(m[2])) === n > 0, x = X(z - v, n), y = X(v - z, n);
return table([
[iv(x, !d, c), 'Choisis un nombre dans ton intervalle et remplace $x$ par ce nombre dans les deux exposants : l\'inégalité est-elle vraie ? Seule une division par un nombre négatif change le sens.'],
[iv(x, d, !c), 'Regarde le signe de l\'inéquation : la borne est-elle elle-même solution ?'],
[[iv(y, d, c), iv(y, !d, c)], 'La borne est à revoir : en isolant $x$, un terme déplacé change de signe.']
], tape, 'Compare les exposants, puis isole $x$ pas à pas, en surveillant le signe du nombre par lequel tu divises.');
}
case 'Croissance exponentielle discrète': {
const m = s.match(/= (\d+) \\times ([\d{},]+)\^n.*?N\((\d)\)/);
if (!m) return [];
const A = +m[1], r = +m[2].replace('{,}', '.'), n = +m[3], D = (x) => o.decimal(x, 2);
return [{ a: D(A * (1 + n * (r - 1))), m: 'Tu as appliqué le pourcentage à la masse de départ à chaque heure. Il s\'applique à la masse de l\'heure précédente.' }, { a: D(A * r * n), m: `L'exposant $${n}$ dit de multiplier $${n}$ fois de suite par le même nombre, et non de multiplier par $${n}$.` },
{ a: [D(A * r ** (n - 1)), D(A * r ** (n + 1))], m: `Compte les multiplications : une par heure, à partir de $${A}$.` }, { a: D(A * Math.abs(r - 1) ** n), m: 'Tu as multiplié par le taux seul. Une évolution en pourcentage part de $100\\,\\%$, c\'est-à-dire de $1$.' }];
}
case 'Abscisse de l\'extremum de $(ax + b)e^{kx}$':
return [{ a: X(-b, a), m: 'C\'est là que $f(x)$ s\'annule. L\'extremum est là où $f\'(x)$ s\'annule en changeant de signe.' }, { a: X(a + b * k, a * k), m: 'Vérifie les signes : reprends l\'équation « facteur affine $= 0$ ».' },
...(k === 1 ? [] : [{ a: X(-(a + b), a), m: `La dérivée de $${ex(k, 'x')}$ n'est pas $${ex(k, 'x')}$ : il manque le facteur $${k}$.` }])];
case 'Signe d\'une expression avec exponentielle':
return table([
[iv(X(-b, a), a < 0, true), 'Choisis un nombre dans ton intervalle, loin de la borne, et remplace $x$ par ce nombre dans la parenthèse : le résultat est-il positif ?'],
[[iv(X(b, a), a > 0, true), iv(X(b, a), a < 0, true)], 'Vérifie la borne : remplace $x$ par cette valeur dans la parenthèse. Trouves-tu $0$ ?'],
[iv(X(-b, a), a > 0, false), 'La fonction peut aussi être nulle : la borne convient-elle ?'],
[REELS, 'L\'exponentielle est toujours positive, mais la parenthèse change de signe.']
], reel);
case 'Étude d\'une fonction $(ax + b)e^x$':
return table([
[iv(X(-a - b, a), a < 0, true), 'Choisis un nombre dans ton intervalle, loin de la borne, et calcule le signe de $f\'(x)$. Une fonction est croissante là où sa dérivée est positive.'],
[[iv(X(-b, a), a > 0, true), iv(X(-b, a), a < 0, true)], 'Tu as étudié le signe de $f(x)$. Le sens de variation vient du signe de $f\'(x)$.'],
[[iv(X(a + b, a), a > 0, true), iv(X(a + b, a), a < 0, true)], 'Vérifie la borne : remplace $x$ par cette valeur dans $f\'(x)$. Trouves-tu $0$ ?'],
[REELS, 'L\'exponentielle est croissante, mais elle est ici multipliée par un facteur qui change de signe.']
], reel);
case 'Extremum d\'une fonction $cxe^{kx}$': {
const m = s.match(/f\(x\) = (-?\d*)xe\^\{(-?\d*)x\}/);
if (!m) return [];
const co = (t) => (t === '' ? 1 : t === '-' ? -1 : +t), c = co(m[1]), n = co(m[2]), d = c * n < 0;
return table([
[iv(X(-1, n), !d, true), 'Choisis un nombre dans ton intervalle, loin de la borne, et calcule le signe de $f\'(x)$. Une fonction est décroissante là où sa dérivée est négative.'],
[[iv(X(1, n), d, true), iv(X(1, n), !d, true)], 'Vérifie la borne : remplace $x$ par cette valeur dans $f\'(x)$. Trouves-tu $0$ ?'],
[[iv('0', d, true), iv('0', !d, true)], 'Tu as étudié le signe de $f(x)$. Le sens de variation vient du signe de $f\'(x)$.'],
[[iv(X(n), d, true), iv(X(n), !d, true)], 'C\'est le nombre qui multiplie $x$ dans l\'exposant. Résous $f\'(x) = 0$ pour trouver la borne.']
], tape, 'Factorise $f\'(x)$ par l\'exponentielle, puis étudie le signe de l\'autre facteur.');
}
case 'Simplification d\'exponentielles':
return [{ a: '$e^{4x+7}$', m: 'Tu as ajouté l\'exposant du dénominateur. Diviser revient à **soustraire** cet exposant.' }, { a: '$e^{-1}$', m: 'Mets l\'exposant du dénominateur entre parenthèses : soustraire $-4$, c\'est ajouter $4$.' }, { a: '$e^{2x-1}$', m: 'Reprends les termes en $x$ : ceux du numérateur s\'ajoutent, celui du dénominateur se soustrait.' }];
case 'Dérivée de $t \\mapsto e^{at}$':
return [{ a: '$f\'(t) = 5e^{-0{,}2t}$', m: 'Tu as recopié $f(t)$. La dérivée de $e^{at}$ est $a\\,e^{at}$ : il manque un facteur.' }, { a: '$f\'(t) = -0{,}2e^{-0{,}2t}$', m: 'Le nombre $5$ a disparu : il multiplie aussi la dérivée.' }, { a: '$f\'(t) = e^{-0{,}2t}$', m: 'Vérifie le signe du produit $5 \\times (-0{,}2)$. Une fonction décroissante a une dérivée négative.' }];
case 'Étude de fonction avec exponentielle':
return [{ a: '$-2$ (atteint en $x = 0$)', m: 'C\'est $g(0)$, mais $g\'(0)$ n\'est pas nul : la fonction descend encore.' }, { a: '$0$ (atteint en $x = 2$)', m: 'C\'est là que $g(x)$ s\'annule. Le minimum est là où $g\'(x)$ s\'annule en changeant de signe.' }, { a: '$-e^2$ (atteint en $x = -1$)', m: 'Vérifie le signe de la racine de $g\'(x)$, puis remplace $x$ par cette valeur dans $g(x)$.' }];
case 'L\'exponentielle ne s\'annule pas':
return [{ a: /mathbb\{R\}, donc elle/, m: 'La fonction $x \\mapsto x$ est croissante sur $\\mathbb{R}$, et pourtant elle s\'annule en $0$.' }, { a: /calculatrice|neq 0, donc|1 \\neq 0/, m: 'Un exemple ne prouve pas une propriété valable pour **tous** les réels.' }];
default: return [];
}
};
const EGALITES = [
() => { const [a, b] = cherche(() => [rnd(2, 6), rnd(2, 6)], ([x, y]) => x < y); return [`$e^{${a}} \\times e^{${b}} = e^{${a + b}}$`, `$e^{${a}} \\times e^{${b}} = e^{${a * b}}$`, 'Dans un produit, les exposants s\'ajoutent.', 'Dans un produit, les exposants s\'ajoutent, ils ne se multiplient pas.']; },
() => { const [a, b] = tire([2, 3, 4, 5], 2); return [`$e^{${a}} + e^{${a}} = 2e^{${a}}$`, `$e^{${a}} + e^{${b}} = e^{${a + b}}$`, 'On ajoute deux fois le même nombre.', 'La règle porte sur un produit, pas sur une somme.']; },
() => { const a = rnd(3, 6), n = pick([2, 3]); return [`$\\left(e^{${a}}\\right)^{${n}} = e^{${a * n}}$`, `$\\left(e^{${a}}\\right)^{${n}} = e^{${a + n}}$`, 'Pour une puissance de puissance, on multiplie les exposants.', 'Pour une puissance de puissance, on multiplie les exposants.']; },
() => ['$e^{0} = 1$', '$e^{0} = 0$', 'C\'est la définition : $\\exp(0) = 1$.', 'Par définition, $\\exp(0) = 1$ : une exponentielle n\'est jamais nulle.'],
() => { const a = rnd(2, 5); return [`$e^{-${a}} = \\dfrac{1}{e^{${a}}}$`, `$e^{-${a}} = -e^{${a}}$`, 'Un exposant négatif donne un inverse.', `$e^{-${a}}$ est l'inverse de $e^{${a}}$ : il est positif.`]; },
() => { const b = pick([2, 3]), a = b * rnd(3, 4); return [`$\\dfrac{e^{${a}}}{e^{${b}}} = e^{${a - b}}$`, `$\\dfrac{e^{${a}}}{e^{${b}}} = e^{${a / b}}$`, 'Dans un quotient, on soustrait les exposants.', 'Dans un quotient, on soustrait les exposants, on ne les divise pas.']; }
];
const DEPARTS = [
() => { const A = rnd(17, 23), B = 5 * rnd(8, 13); return [`On sort un plat du four à micro-ondes. Sa température, en degrés, après $t$ minutes est`, 'T', A, B, pick([0.05, 0.08, 0.1, 0.12]), 'Quelle est la température du plat à la sortie du four, en degrés ?']; },
() => { const A = rnd(19, 27), B = -(A - rnd(3, 6)); return [`On sort une boisson du réfrigérateur. Sa température, en degrés, après $t$ minutes est`, 'T', A, B, pick([0.03, 0.04, 0.05]), 'Quelle est la température de la boisson à la sortie du réfrigérateur, en degrés ?']; },
() => { const A = rnd(5, 7), B = rnd(38, 48); return [`Un parachutiste ouvre son parachute. Sa vitesse, en m/s, $t$ secondes plus tard est`, 'v', A, B, pick([0.8, 0.9, 1.2, 1.5]), 'Quelle est sa vitesse au moment où il ouvre son parachute, en m/s ?']; },
() => { const A = 100 * rnd(7, 15), B = -100 * rnd(2, 5); return [`On introduit des truites dans un lac. Le nombre de truites après $t$ années est modélisé par`, 'N', A, B, pick([0.2, 0.3, 0.4]), 'Combien de truites a-t-on introduites ?']; }
];
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_1A4: fautes,
familles_1A4() {
return {
1: [
() => {
const L = tire(EGALITES, 5).map((f) => f()), V = cherche(() => L.map(() => rnd(0, 1) === 1), (l) => l.filter(Boolean).length > 1 && l.filter((x) => !x).length > 1);
return multi({
titre: 'Égalités justes avec l\'exponentielle', competence: 'Reconnaître les règles de calcul sur l\'exponentielle', sujet: 'Voici cinq égalités écrites par des élèves.', question: 'Quelles égalités sont justes ?',
propositions: L.map(([j, f, p, r], i) => ({ t: V[i] ? j : f, v: V[i], p: V[i] ? p : r })),
indice: 'Les règles sont celles des puissances de $10$. Pour quelles opérations y a-t-il une règle ?', indice2: 'Produit : on ajoute les exposants. Quotient : on les soustrait. Puissance de puissance : on les multiplie. Somme : pas de règle.'
});
},
() => {
const v = ([s, n]) => s * Math.exp(n), ecrit = (l) => `$${l.map(([s, n]) => (s < 0 ? '-' : '') + (n ? pe(n) : '1')).join(' < ')}$`;
const L = cherche(() => tire([-4, -3, -2, -1, 0, 1, 2, 3, 4], 4).map((n) => [n && Math.random() < 0.35 ? -1 : 1, n]), (l) => {
const neg = l.filter((t) => t[0] < 0), inv = l.filter((t) => t[0] > 0 && t[1] < 0);
return neg.length && neg.length < 3 && inv.length && l.some((t) => t[0] > 0 && t[1] >= 0);
});
const tri = (cle) => ecrit(L.slice().sort((x, y) => cle(x) - cle(y))), bon = tri(v);
const F = [
[tri(([s, n]) => (n < 0 ? -s * Math.exp(-n) : s * Math.exp(n))), 'Un exposant négatif ne donne pas un nombre négatif : $e^{-n}$ est l\'inverse de $e^{n}$, il est compris entre $0$ et $1$.'],
[tri((t) => Math.abs(v(t))), 'Regarde les signes « $-$ » placés **devant** $e$ : ces nombres sont négatifs, donc plus petits que tous les autres.'],
[tri(([s, n]) => (s < 0 ? -100 + Math.exp(n) : Math.exp(n))), 'Compare de nouveau les nombres négatifs : le plus petit est le plus éloigné de zéro.'],
[ecrit(L.slice().sort((x, y) => v(y) - v(x))), 'Le premier nombre de la liste doit être le plus petit : cherche d\'abord les nombres négatifs.'],
[tri(([s, n]) => (s < 0 ? -100 + v([s, n]) : -n)), 'La fonction exponentielle est croissante : plus l\'exposant est grand, plus $e^{x}$ est grand.']
].filter(([t], i, l) => t !== bon && l.findIndex((x) => x[0] === t) === i);
return qcm({
title: 'Ranger des nombres écrits avec e', skill: 'Utiliser le signe et les variations de l\'exponentielle',
statement: `Quel rangement, du plus petit au plus grand, est juste pour les nombres ${melange(L).map((t) => ecrit([t])).join(' ; ')} ?`, bon, faux: melange(F),
hint1: 'Commence par séparer les nombres négatifs et les nombres positifs.', hint2: 'Le signe « $-$ » devant $e$ donne un nombre négatif. Dans l\'exposant, il donne un inverse. Et $1 = e^0$.',
solution: `Les nombres négatifs sont ceux qui ont un signe « $-$ » **devant** $e$.\n\nPour les nombres positifs, l'exponentielle est strictement croissante : on compare les exposants, avec $1 = e^{0}$. Pour les négatifs, l'ordre est inversé.\n\nLe rangement est : ${bon}.`
});
},
() => {
const [a, b] = pick([[0.5, 1], [0.4, 1], [0.5, 1.5], [0.3, 1], [0.6, 1.4], [0.4, 1.2]]), K = melange([a, b, -a, -b]), i = rnd(0, 3), k = K[i], N = ['C₁', 'C₂', 'C₃', 'C₄'], nom = (j) => `La courbe $C_${j + 1}$`;
return qcm({
title: 'Reconnaître une courbe exponentielle', skill: 'Reconnaître les courbes des fonctions exponentielles',
statement: `Voici quatre courbes.${repere({ x: [-3, 3], y: [0, 5], pasX: 1, pasY: 1, courbes: K.map((c, j) => ({ f: (x) => Math.exp(c * x), nom: N[j], c: [C.bleu, C.rouge, C.vert, C.violet][j] })), dit: `Quatre courbes qui passent par le point (0 ; 1). ${K.map((c, j) => `La courbe ${N[j]} passe par (1 ; ${txt(cent(Math.exp(c)))})`).join('. ')}.` })}Laquelle représente la fonction $t \\mapsto ${ex(k)}$ ?`,
bon: nom(i),
faux: K.map((c, j) => [nom(j), c === -k ? 'Regarde le signe du nombre qui multiplie $t$ : la fonction est-elle croissante ou décroissante ?' : c * k > 0 ? 'Le sens de variation convient. Compare les courbes en $t = 1$ : laquelle a l\'ordonnée qui convient ?' : 'Le nombre qui multiplie $t$ donne le sens de variation par son signe, et la raideur par sa taille. Vérifie les deux.']).filter((_, j) => j !== i),
hint1: `Quel est le signe de $${nb(k)}$ ? La fonction est-elle croissante ou décroissante ?`, hint2: `Il reste deux courbes. L'une correspond à $${nb(k)}$, l'autre à $${nb(Math.sign(k) * (Math.abs(k) === a ? b : a))}$ : laquelle est la plus raide ?`,
solution: `Le nombre $${nb(k)}$ est ${k > 0 ? 'positif : la fonction est croissante' : 'négatif : la fonction est décroissante'}. Il reste deux courbes, et celle-ci est la ${Math.abs(k) === a ? 'moins' : 'plus'} raide des deux.\n\nOn contrôle en $t = 1$ : $${k === 1 ? 'e' : k === -1 ? 'e^{-1}' : `e^{${nb(k)}}`} \\approx ${nb(cent(Math.exp(k)))}$. C'est la courbe $C_${i + 1}$.`
});
},
() => {
const [c, k, d, w] = cherche(() => [rnd(2, 12), pick([2, 3, 4, 5, -2, -3, -4, 0.5, -0.5, 0.1, 0.2, -0.1, -0.2, -0.4]), rnd(-9, 9, [0]), rnd(0, 2)], ([x, y, z]) => new Set([x * y, x, y, x + y, x * y + z].map(net)).size === 5), v = pick(['t', 'x']), E = w === 2 ? `e^{${nb(k)}${v} ${plus(d)}}` : ex(k, v), m = net(c * k);
return exo({
title: 'Coefficient d\'une dérivée', skill: 'Dériver une fonction exponentielle',
statement: `Soit $f(${v}) = ${c}${E}${w === 1 ? ` ${plus(d)}` : ''}$. Sa dérivée s'écrit $f'(${v}) = m\\,${E}$. Combien vaut $m$ ?`, answer: rep(m),
hint1: `Quelle est la dérivée de $${v} \\mapsto e^{a${v}}$ ?`, hint2: `Ici, $${v}$ est multiplié par $${nb(k)}$ dans l'exposant. Le coefficient $${c}$ reste en facteur.`,
solution: `${w === 2 ? `On a $${E} = e^{${d}} \\times ${ex(k, v)}$, où $e^{${d}}$ est un nombre fixe. La dérivée de $${v} \\mapsto ${E}$` : `La dérivée de $${v} \\mapsto ${E}$`} est $${v} \\mapsto ${nb(k)}${E}$${w === 1 ? ', et celle d\'un nombre fixe est nulle' : ''}.\n\nOn multiplie par $${c}$ : $m = ${c} \\times ${par(nb(k))} = ${nb(m)}$.`,
fautes: [{ a: rep(c), m: 'Tu as recopié le coefficient de $f$. La dérivée de $e^{at}$ est $a\\,e^{at}$ : un facteur apparaît.' }, { a: rep(k), m: `Le facteur $${nb(k)}$ est bien là, mais le coefficient $${c}$ reste aussi en facteur.` }, { a: rep(net(c + k)), m: 'Tu as ajouté les deux nombres. Ils se multiplient.' }]
.concat(w === 1 ? [{ a: rep(net(m + d)), m: 'La dérivée d\'un nombre fixe est nulle : ce nombre ne compte pas.' }] : []).concat(k < 0 ? [{ a: rep(-m), m: 'Regarde le signe du nombre qui multiplie la variable dans l\'exposant.' }] : [])
});
},
() => {
const [t, f, A, B, k, question] = cherche(() => pick(DEPARTS)(), (l) => l[2] + l[3] !== Math.abs(l[3]));
return exo({
title: 'Valeur de départ d\'un modèle', skill: 'Interpréter un modèle exponentiel',
statement: `${t} $${f}(t) = ${nb(A)} ${B < 0 ? '-' : '+'} ${nb(Math.abs(B))}${ex(-k)}$. ${question}`, answer: rep(A + B),
hint1: 'Quelle valeur de $t$ correspond au départ ?', hint2: 'Remplace $t$ par $0$. Combien vaut $e^0$ ?',
solution: `Au départ, $t = 0$ et $e^{0} = 1$. Le calcul est donc :\n$$${f}(0) = ${nb(A)} ${B < 0 ? '-' : '+'} ${nb(Math.abs(B))} \\times 1 = ${nb(A + B)}$$\n\nLa valeur de départ est $${nb(A + B)}$.`,
fautes: [{ a: rep(A), m: 'Tu as remplacé $e^0$ par $0$. Or $e^0 = 1$ : le deuxième terme compte.' }, { a: rep(Math.abs(B)), m: 'C\'est le nombre qui multiplie l\'exponentielle. Le premier terme compte aussi.' }, { a: rep(net(A - B)), m: 'Vérifie le signe placé devant le deuxième terme.' }]
});
}
],
2: [
() => {
const [i, j, l, c] = cherche(() => [...pick([[1, 1, 0], [0, 2, 0], [0, 0, 2], [1, 0, 1], [0, 1, 1], [-1, 0, 0], [0, 0, -1], [-1, 0, 1], [-1, 1, 0], [1, 2, 0], [2, 0, 1], [1, 1, 1], [-2, 0, 0], [-1, 0, -1]]), pick([1, 1, 2, 3, 4, 5, 10])], ([x, y, z, m]) => m === 1 || m * (2 * x + 3 * y + 5 * z) !== 2 ** x * 3 ** y * 5 ** z);
const P = [[i, 0.7, 2], [j, 1.1, 3], [l, 1.6, 5]].filter((p) => p[0]), x = net(P.reduce((s, [n, e]) => s + n * e, 0)), r = net(c * P.reduce((s, [n, , v]) => s * v ** n, 1)), som = net(c * P.reduce((s, [n, , v]) => s + n * v, 0));
const E = (e) => `e^{${nb(e)}}`, pos = P.filter((p) => p[0] > 0), neg = P.filter((p) => p[0] < 0), cote = (L, fin) => L.map(([n, e, v]) => (fin ? (Math.abs(n) > 1 ? `${v}^${Math.abs(n)}` : v) : Math.abs(n) > 1 ? `\\left(${E(e)}\\right)^${Math.abs(n)}` : E(e))).join(' \\times ') || '1';
const seul = P.length === 1 && P[0][0] === -1;
const F = (fin) => (neg.length ? `\\dfrac{${cote(pos, fin)}}{${cote(neg, fin)}}` : cote(pos, fin));
const dec = P.map(([n, e]) => (Math.abs(n) > 1 ? `${n} \\times ${nb(e)}` : nb(n * e))).join(' + ').replace(/\+ -/g, '- ').replace(/^-(\S+) ((?:\\times \S+ )?)\+ (.*)$/, '$3 - $1 $2').trim();
return exo({
title: 'Estimer une exponentielle avec des valeurs connues', skill: 'Utiliser les propriétés algébriques de l\'exponentielle',
statement: `On donne $e^{0{,}7} \\approx 2$ ; $e^{1{,}1} \\approx 3$ ; $e^{1{,}6} \\approx 5$.\n\nSans calculatrice, avec ces seules valeurs, estimer $A = ${c === 1 ? '' : c}${E(x)}$.\n\n*Écrire un nombre décimal, par exemple 7,5.*`, answer: rep(r),
hint1: `Comment obtenir l'exposant $${nb(x)}$ à partir de $0{,}7$, de $1{,}1$ et de $1{,}6$ ?`, hint2: seul ? `Un exposant négatif donne un inverse : $${E(x)} = \\dfrac{1}{${E(-x)}}$.` : `On remarque que $${nb(x)} = ${dec}$. Une somme dans l'exposant devient un produit, une différence devient un quotient.`,
solution: `${seul ? 'Un exposant négatif donne un inverse' : `On décompose l'exposant : $${nb(x)} = ${dec}$. Donc`} :\n$$${E(x)} = ${F(false)} \\approx ${F(true)} = ${nb(net(r / c))}$$${c === 1 ? '' : `\n\nOn multiplie par $${c}$ : $A \\approx ${nb(r)}$.`}\n\nL'estimation est $${nb(r)}$.`.replace(/\\dfrac/g, '\\frac'),
fautes: [...(P.length > 1 || Math.abs(P[0][0]) > 1 ? [{ a: rep(som), m: 'Tu as ajouté ou soustrait les valeurs données. Une somme dans l\'exposant correspond à un **produit** d\'exponentielles.' }] : [{ a: rep(som), m: 'Un exposant négatif ne donne pas un nombre négatif : $e^{-a}$ est l\'inverse de $e^{a}$.' }]),
...(c === 1 ? [] : [{ a: rep(net(r / c)), m: `C'est l'estimation de l'exponentielle seule. Il reste à multiplier par $${c}$.` }]),
...(neg.length ? [{ a: rep(net(c * P.reduce((s, [n, , v]) => s * v ** Math.abs(n), 1))), m: 'Regarde les signes dans la décomposition de l\'exposant : un signe moins correspond à une division.' }] : [])]
});
},
() => {
const [quoi, unite, Q, A, k] = pick([
() => ['Une population de castors compte', 'années', 'P', 10 * rnd(3, 20), pick([0.05, 0.08, 0.1, 0.12, 0.15])], () => ['Une culture de bactéries compte', 'heures', 'N', 1000 * rnd(2, 9), pick([0.2, 0.3, 0.4, 0.5, 0.6])],
() => ['La quantité d\'un médicament dans le sang, en mg, est', 'heures', 'Q', 10 * rnd(5, 40), -pick([0.1, 0.15, 0.2, 0.25, 0.3])], () => ['La masse d\'un échantillon radioactif, en grammes, est', 'jours', 'm', rnd(20, 90), -pick([0.04, 0.05, 0.08, 0.12])]
])(), T = cherche(() => rnd(2, 10), (t) => new Set([k * t, k, t, k + t, Math.abs(k * t)].map(net)).size >= 4 && Math.abs(k * t) !== 1), m = net(k * T), duree = rnd(0, 1) === 1;
const debut = `${quoi} $${Q}(t) = ${nb(A)}${ex(k)}$${/compte$/.test(quoi) ? (Q === 'P' ? ' animaux' : ' bactéries') : ''} après $t$ ${unite}.`, chaine = `${Q}(t + T) = ${nb(A)}e^{${nb(k)}t ${k < 0 ? '-' : '+'} ${nb(Math.abs(k))}T} = ${Q}(t) \\times e^{${nb(k)}T}`;
return exo({
title: 'Durée et multiplicateur', skill: 'Relier fonction exponentielle et évolution géométrique',
statement: duree ? `${debut}\n\nAu bout de quelle durée ce nombre est-il multiplié par $e^{${nb(m)}}$ ? Répondre en ${unite}.`.replace('ce nombre', /compte$/.test(quoi) ? 'ce nombre' : 'cette valeur').replace('cette valeur est-il multiplié', 'cette valeur est-elle multipliée')
: `${debut}\n\nToutes les $${T}$ ${unite}, ${/compte$/.test(quoi) ? 'ce nombre est multiplié' : 'cette valeur est multipliée'} par $e^{m}$. Combien vaut $m$ ?`,
answer: rep(duree ? T : m),
hint1: `Compare $${Q}(t + T)$ et $${Q}(t)$ : que devient l'exposant quand $t$ augmente d'une durée $T$ ?`, hint2: `L'exposant augmente de $${par(nb(k))} \\times T$. ${duree ? `Pour quelle durée $T$ ce produit vaut-il $${nb(m)}$ ?` : `Ici, $T = ${T}$.`}`,
solution: `Quand $t$ augmente d'une durée $T$, l'exposant augmente de $${par(nb(k))} \\times T$ :\n$$\\begin{aligned} ${chaine.replace(' = ' + nb(A), ' &= ' + nb(A)).replace(` = ${Q}(t) `, ` \\\\ &= ${Q}(t) `)} \\end{aligned}$$\n\n${duree ? `On cherche $T$ tel que $${nb(k)}T = ${nb(m)}$, donc $T = \\dfrac{${nb(m)}}{${nb(k)}} = ${T}$. La durée est de $${T}$ ${unite}.` : `Avec $T = ${T}$, on obtient $m = ${nb(k)} \\times ${T} = ${nb(m)}$${k < 0 ? '. Le multiplicateur est plus petit que $1$ : la quantité diminue' : ''}.`}`,
fautes: duree ? [{ a: rep(net(m * k)), m: 'Tu as multiplié les deux nombres. On cherche la durée qui, multipliée par le coefficient de $t$, donne l\'exposant voulu.' }, { a: rep(-T), m: 'Une durée est positive : regarde les signes des deux exposants.' }, { a: rep(net(k / m), 1), m: 'La division est à l\'envers : on divise l\'exposant voulu par le coefficient de $t$.' }]
: [{ a: rep(k), m: 'C\'est l\'exposant du multiplicateur pour une seule unité de temps. Ici, la durée est plus longue.' }, { a: rep(net(k + T)), m: 'Tu as ajouté la durée. Dans l\'exposant, elle **multiplie** le coefficient de $t$.' }, { a: String(T), m: 'C\'est la durée. Que devient l\'exposant quand $t$ augmente de cette durée ?' }, ...(k < 0 ? [{ a: rep(-m), m: 'La quantité diminue : regarde le signe du coefficient de $t$ dans l\'exposant.' }] : [])]
});
},
() => {
const [A, u, v] = cherche(() => [rnd(2, 4), rnd(-4, 4, [0]), rnd(0, 7)], ([a, x, y]) => { const s = (y - a) / x, k = s / a; return y !== a && Math.abs(k) >= 0.2 && Math.abs(k) <= 1.5 && s !== a && s * s !== a && a * s !== 1 && s * s * a !== 1; }), D = v - A, k = D / u / A;
return exo({
title: 'Retrouver l\'exposant grâce à une tangente', skill: 'Relier nombre dérivé et tangente',
statement: `La courbe d'une fonction $f : x \\mapsto A\\,e^{kx}$ et sa tangente au point $M$ d'abscisse $0$ sont tracées ci-dessous.${repere({ x: [-4, 4], y: [0, 7], pasX: 1, pasY: 1, courbes: [{ f: (x) => A * Math.exp(k * x) }, { f: (x) => A + D / u * x, c: C.rouge }], points: [[0, A, 'M'], [u, v, 'N']], dit: `Courbe de f et sa tangente au point M (0 ; ${A}). Cette tangente passe aussi par le point N (${txt(u)} ; ${v}).` })}Combien vaut $k$ ?${ENT}`, answer: rep(D, u * A),
hint1: 'Que valent $f(0)$ et $f\'(0)$, en fonction de $A$ et de $k$ ? Lesquels se lisent sur la figure ?', hint2: `$f(0) = A$ et $f'(0) = k \\times A$. La pente de la tangente se lit de $M$ à $N$.`,
solution: `La courbe passe par $M(0 ; ${A})$. Or $f(0) = A\\,e^0 = A$, donc $A = ${A}$.\n\nLa pente de la tangente est $\\dfrac{${v} - ${A}}{${u}} = ${fr(D, u)}$ : c'est $f'(0)$.\n\nComme $f'(x) = k \\times ${A}e^{kx}$, on a $f'(0) = ${A}k$. Donc $${A}k = ${fr(D, u)}$, et $k = ${fr(D, u * A)}$.`,
fautes: [{ a: rep(D, u), m: 'C\'est la pente de la tangente, donc $f\'(0)$. Or $f\'(0)$ n\'est pas égal à $k$ : dérive $A\\,e^{kx}$.' }, { a: rep(-D, u * A), m: 'Regarde la tangente de gauche à droite : monte-t-elle ou descend-elle ?' }, ...(Math.abs(D) === Math.abs(u) ? [] : [{ a: [rep(u, D), rep(u, D * A)], m: 'La pente est à l\'envers : on divise l\'écart entre les ordonnées par l\'écart entre les abscisses.' }]), { a: String(A), m: 'C\'est $f(0)$, la valeur de $A$. Pour trouver $k$, il faut aussi la pente de la tangente.' }]
});
}
],
3: [
() => {
const [y0, h, n, s] = cherche(() => [pick([1, 2, 4, 8, 10, 16, 20, 40, 64, 100]), pick([0.5, 0.5, 0.25, 0.2, 0.1]), rnd(2, 4), pick([1, 1, -1])], ([y, p, m, g]) => { let z = y; for (let i = 0; i < m; i++) z += g * p * z; return net(z) === z && Math.abs(z * 100 - Math.round(z * 100)) < 1e-9 && z !== y * (1 + g * p * m) && Math.abs(z - y * p ** m) > 1e-6; });
const L = [y0]; for (let i = 0; i < n; i++) L.push(net(L[i] * (1 + s * h)));
return exo({
title: 'Programme de la méthode d\'Euler', skill: 'Lire un programme qui construit une exponentielle',
statement: `Une fonction $f$ vérifie $f' = ${s < 0 ? '-' : ''}f$ et $f(0) = ${y0}$. Ce programme approche ses valeurs par la méthode d'Euler.${programme(['def euler(h, n):', `    y = ${y0}`, '    for k in range(n):', `        y = y ${s < 0 ? '-' : '+'} h * y`, '    return y'], 'python')}Quel nombre l'appel \`euler(${h}, ${n})\` renvoie-t-il ?`, answer: rep(L[n]),
hint1: 'Suis la variable $y$ : quelle est sa valeur après le premier passage dans la boucle ? Le deuxième passage repart de cette nouvelle valeur.', hint2: `Au premier passage, on calcule $${y0} ${s < 0 ? '-' : '+'} ${nb(h)} \\times ${y0} = ${nb(L[1])}$. La boucle se répète $${n}$ fois.`,
solution: `Voici les valeurs de $y$ : ${L.map((x) => `$${nb(x)}$`).join(', puis ')}.\n\nÀ chaque passage, $y$ est multiplié par $1 ${s < 0 ? '-' : '+'} ${nb(h)} = ${nb(net(1 + s * h))}$. L'appel renvoie donc $${nb(L[n])}$.\n\nC'est une valeur approchée de $f(${nb(net(n * h))})$, car on a avancé de $${n}$ pas de longueur $${nb(h)}$.`,
fautes: [{ a: rep(net(y0 * (1 + s * h * n))), m: 'Tu as ajouté ou retiré la même quantité à chaque passage. Or le produit $h \\times y$ change, car $y$ change.' }, { a: rep(L[n - 1]), m: `Compte les passages dans la boucle : il y en a $${n}$.` }, { a: rep(net(L[n] * (1 + s * h))), m: `Tu as fait un passage de trop : la boucle se répète $${n}$ fois.` }, { a: rep(net(y0 * h ** n)), m: 'Le programme ne remplace pas $y$ par $h \\times y$ : il part de la valeur de $y$ et la modifie.' }]
});
},
() => {
const S = cherche(() => {
const [A, B, k, f, texte, q] = pick([
() => { const a = rnd(18, 22), b = 5 * rnd(10, 14); return [a, b, -pick([0.06, 0.07, 0.08, 0.1]), 'T', `Une soupe refroidit. Sa température, en degrés, après $t$ minutes est`, (s) => `On peut la servir dès que sa température est inférieure à $${s}$ degrés. Au bout de combien de minutes, en nombre entier, est-ce possible ?`]; },
() => [0, 20 * rnd(5, 20), -pick([0.1, 0.15, 0.2, 0.25]), 'Q', 'La quantité d\'un médicament dans le sang, en mg, après $t$ heures est', (s) => `On peut en reprendre dès que cette quantité est inférieure à $${s}$ mg. Au bout de combien d'heures, en nombre entier, est-ce possible ?`],
() => [0, 100 * rnd(12, 60), pick([0.03, 0.04, 0.05, 0.06]), 'P', 'La population d\'un village après $t$ années est modélisée par', (s) => `Une nouvelle école sera construite dès que la population dépassera $${nb(s)}$ habitants. Au bout de combien d'années, en nombre entier, est-ce prévu ?`]
])(), t = rnd(5, 12), v = (x) => Math.exp(k * x), pasS = B > 1000 ? 100 : 5, s = Math.round((A + B * (v(t) + v(t - 1)) / 2) / pasS) * pasS;
return { A, B, k, f, texte, q, t, v, s, d: t - rnd(1, 3) };
}, ({ A, B, t, v, s, k }) => { const r = (s - A) / B, g = Math.sign(k); return g * (cent(v(t)) - r) > 0.012 && g * (r - cent(v(t - 1))) > 0.012 && (!A || s >= 45); });
const { A, B, k, f, texte, q, t, v, s, d } = S, r = (s - A) / B, T = [0, 1, 2, 3, 4].map((i) => d + i), rr = Math.abs(r * 1000 - Math.round(r * 1000)) < 1e-6 ? `$${nb(net(r))}$` : `environ $${nb(Math.round(r * 1000) / 1000)}$`, op = k > 0 ? '>' : '<';
const naif = A ? T.find((x) => cent(v(x)) < s / (A + B)) : undefined;
return exo({
title: 'Seuil lu dans une table de valeurs', skill: 'Résoudre un problème de seuil avec un modèle exponentiel',
statement: `${texte} $${f}(t) = ${A ? `${A} + ` : ''}${nb(B)}${ex(k)}$. ${q(s)}\n\nVoici des valeurs approchées.${tableau([['$t$'].concat(T.map((x) => `$${x}$`)), [`$${ex(k)}$`].concat(T.map((x) => `$${nb(cent(v(x)))}$`))])}`, answer: String(t),
hint1: `La table donne l'exponentielle seule. Écris l'inéquation $${f}(t) ${op} ${nb(s)}$, puis isole l'exponentielle.`, hint2: `${A ? `Soustrais d'abord $${A}$, puis divise par $${nb(B)}$.` : `Divise les deux membres par $${nb(B)}$.`} Compare ensuite le résultat aux valeurs de la table.`,
solution: `On isole l'exponentielle dans l'inéquation $${f}(t) ${op} ${nb(s)}$.\n\n${A ? `On soustrait $${A}$ : $${nb(B)}${ex(k)} ${op} ${nb(s - A)}$.\n\n` : ''}On divise par $${nb(B)}$, positif : $${ex(k)} ${op} \\dfrac{${nb(s - A)}}{${nb(B)}}$. Ce quotient vaut ${rr}.\n\nDans la table, l'exponentielle vaut environ $${nb(cent(v(t - 1)))}$ pour $t = ${t - 1}$, et $${nb(cent(v(t)))}$ pour $t = ${t}$. La fonction est ${k > 0 ? 'croissante' : 'décroissante'} : le seuil est franchi pour la première fois, en nombre entier, à $t = ${t}$.`,
fautes: [{ a: String(t - 1), m: 'Pour cette valeur, le seuil n\'est pas encore franchi : compare la valeur de la table au quotient trouvé.' }, ...(naif !== undefined && naif !== t && naif !== t - 1 ? [{ a: String(naif), m: `Avant de diviser, il faut soustraire $${A}$ des deux côtés : l'exponentielle ne multiplie que $${B}$.` }] : []), { a: String(t + 1), m: 'Le seuil est déjà franchi avant cette valeur. On demande la première.' }]
});
},
() => {
const type = rnd(0, 3), titre = 'Démonstration sur l\'exponentielle à remettre dans l\'ordre', competence = 'Enchaîner les étapes d\'une démonstration';
if (type === 0) {
const c = pick([2, 4, 5, -1, -2]), k = c === -1 ? '-' : c, cx = `${k}x`;
return ordre({ titre, competence, redaction: true, sujet: `On veut démontrer que, pour tout réel $x$, $e^{${cx}} \\geqslant ${cx} + 1$.`,
etapes: [`On étudie la différence : on pose $g(x) = e^{${cx}} ${c < 0 ? '+' : '-'} ${Math.abs(c) === 1 ? '' : Math.abs(c)}x - 1$.`, `On dérive cette fonction : $g'(x) = ${k}e^{${cx}} ${plus(-c)}$, soit $g'(x) = ${k}\\left(e^{${cx}} - 1\\right)$.`, 'Cette dérivée est négative si $x < 0$, nulle en $0$ et positive si $x > 0$.', 'D\'après ces signes, $g$ est décroissante, puis croissante : elle a un minimum en $0$.', 'Ce minimum vaut $g(0) = e^0 - 0 - 1 = 0$, donc $g(x) \\geqslant 0$ pour tout réel $x$.'],
retenir: 'Pour démontrer une inégalité, on étudie la différence des deux membres et on cherche son minimum.', indice: 'Dans quel ordre étudie-t-on une fonction : dérivée, signe, variations, extremum ? Repère ce que désigne chaque mot « cette », « ces » ou « ce ».' });
}
if (type === 1) {
const v = pick(['a', 'b', 'c']);
return ordre({ titre, competence, redaction: true, sujet: 'On veut démontrer que l\'exponentielle ne s\'annule jamais. On raisonne par l\'absurde.',
etapes: [`On suppose qu'il existe un réel $${v}$ tel que $e^{${v}} = 0$.`, `On multiplie les deux membres de cette égalité par $e^{-${v}}$ : on obtient $e^{${v}} \\times e^{-${v}} = 0$.`, `Or, d'après les règles de calcul, ce même produit vaut $e^{${v} - ${v}} = e^{0} = 1$.`, 'On a donc $0 = 1$ : c\'est impossible.', 'La supposition de départ est donc fausse : l\'exponentielle ne s\'annule jamais.'],
retenir: 'Dans un raisonnement par l\'absurde, on suppose le contraire de ce que l\'on veut prouver, puis on arrive à une contradiction.', indice: 'Un raisonnement par l\'absurde commence par supposer le contraire. Quelle étape parle de « cette égalité », et laquelle de « ce même produit » ?' });
}
if (type === 2) {
const A = rnd(2, 9), k = pick([0.2, 0.3, 0.5, 2, 3, -0.4, -0.1, -2]), K = nb(k), S = `${k < 0 ? '-' : '+'} ${nb(Math.abs(k))}`;
return ordre({ titre, competence, redaction: true, sujet: `Soit $u_n = ${A}e^{${K}n}$ pour tout entier naturel $n$. On veut démontrer que cette suite est géométrique, c'est-à-dire que l'on multiplie toujours par le même nombre.`,
etapes: [`On remplace $n$ par $n + 1$ dans la formule : $u_{n+1} = ${A}e^{${K}(n + 1)}$.`, `On développe cet exposant : $u_{n+1} = ${A}e^{${K}n ${S}}$.`, `La somme dans l'exposant devient un produit : $u_{n+1} = ${A}e^{${K}n} \\times e^{${K}}$.`, `On reconnaît $u_n$ dans ce produit : $u_{n+1} = u_n \\times e^{${K}}$.`, `Le nombre $e^{${K}}$ ne dépend pas de $n$ : la suite est géométrique, et sa raison est $e^{${K}}$.`],
retenir: 'Pour prouver qu\'une suite est géométrique, on exprime $u_{n+1}$ en fonction de $u_n$.', indice: 'On part de $u_{n+1}$ et on transforme l\'écriture jusqu\'à faire apparaître $u_n$.' });
}
const p = rnd(-4, 4, [0, -2]), z = -p - 1, a = poly([1, p]), b = poly([1, p + 1]);
return ordre({ titre, competence, redaction: true, sujet: `Soit $f(x) = (${a})e^{x}$. On veut démontrer que $f$ a un minimum et le calculer.`,
etapes: [`On dérive le produit : $f'(x) = 1 \\times e^{x} + (${a}) \\times e^{x}$.`, `On factorise cette expression par $e^{x}$ : $f'(x) = ${p + 1 ? `(${b})` : 'x\\,'}e^{x}$.`, `Comme $e^{x} > 0$, $f'(x)$ a le signe de l'autre facteur, $${b}$ : négatif avant $${z}$, positif après.`, `D'après ces signes, $f$ est décroissante jusqu'à $${z}$, puis croissante : elle a un minimum en $${z}$.`, `Ce minimum vaut $f(${z}) = -${z === 0 ? 'e^{0} = -1' : pe(z)}$.`],
retenir: 'Factoriser par l\'exponentielle permet de trouver le signe de la dérivée, car $e^x$ est toujours strictement positif.', indice: 'Dérivée, forme factorisée, signe, variations, extremum : chaque étape a besoin de la précédente.' });
}
],
4: [
() => {
const [a, b, k, u] = cherche(() => [rnd(-5, 5, [0]), rnd(-3, 3, [0]), pick([1, -1, 1, -1, 2, -2, 0.5, -0.5]), rnd(-3, 3, [0])], ([x, y, r, w]) => { const m = x + r * y, z = y + m * w, F = (t) => (x * t + y) * Math.exp(r * t), s = F(-0.5), t = F(-0.2); return (Math.min(s, t) > -0.5 || Math.abs(s - t) < 1) && Number.isInteger(z) && Math.abs(z) < 5 && m && z !== y && Math.abs(m) <= 4 && m !== x && x !== y && m !== y; }), m = net(a + k * b), v = b + m * u;
return exo({
title: 'Retrouver une fonction grâce à sa tangente', skill: 'Exploiter une image et un nombre dérivé lus sur un graphique',
statement: `La courbe ci-dessous représente une fonction $f$ de la forme $f(x) = (ax + b)${ex(k, 'x')}$. La droite est sa tangente au point $M$ d'abscisse $0$.${repere({ x: [-4, 4], y: [-5, 5], pasX: 1, pasY: 1, courbes: [{ f: (x) => (a * x + b) * Math.exp(k * x) }, { f: (x) => b + m * x, c: C.rouge }], points: [[0, b, 'M'], [u, v, 'N']], dit: `Courbe de f et sa tangente au point M (0 ; ${txt(b)}). Cette tangente passe aussi par le point N (${txt(u)} ; ${txt(v)}).` })}Déterminer $a$ et $b$.\n\n*Écrire le couple (a ; b), par exemple (7 ; -6).*`, answer: `(${a};${b})`,
hint1: 'Deux informations se lisent sur la figure : $f(0)$ et $f\'(0)$. Exprime-les en fonction de $a$ et de $b$.', hint2: `$f(0) = b$. En dérivant le produit, on trouve $f'(0) = a ${k < 0 ? '-' : '+'} ${Math.abs(k) === 1 ? '' : nb(Math.abs(k))}b$.`,
solution: `**Image.** $f(0) = b$ et la courbe passe par $M(0 ; ${b})$ : $b = ${b}$.\n\n**Pente.** De $M$ à $N$, on lit la pente $\\dfrac{${v} - ${par(b)}}{${u}} = ${nb(m)}$, donc $f'(0) = ${nb(m)}$.\n\n**Dérivée.** $f'(x) = a\\,${ex(k, 'x')} + (ax + b)${k === 1 ? '' : ` \\times ${k === -1 ? '(-1)' : par(nb(k))}`}${ex(k, 'x')}$, donc $f'(0) = a ${k < 0 ? '-' : '+'} ${Math.abs(k) === 1 ? '' : nb(Math.abs(k))}b$.\n\nAinsi $a ${k < 0 ? '-' : '+'} ${Math.abs(k) === 1 ? '' : nb(Math.abs(k)) + ' \\times '}${par(b)} = ${nb(m)}$, ce qui donne $a = ${a}$. Le couple est $(${a} ; ${b})$.`,
fautes: [{ a: `(${rep(m)};${b})`, m: 'As-tu pris la pente de la tangente pour $a$ ? Cette pente est $f\'(0)$ : dérive le produit pour la relier à $a$ et à $b$.' }, { a: `(${rep(net(m + k * b))};${b})`, m: 'Reprends l\'équation qui relie $a$, $b$ et la pente de la tangente : un terme déplacé change de signe.' }, { a: `(${b};${a})`, m: 'L\'ordre demandé est $(a ; b)$. Lequel des deux nombres est $f(0)$ ?' }]
});
},
() => {
const gauche = rnd(0, 1) === 0, [n, d] = pick([[2, 1], [4, 1], [5, 2], [5, 1], [5, 4], [10, 1], [8, 1]].filter((x) => gauche || x[0] / x[1] <= 5)), inv = n / d, k = d / n, c = gauche ? rnd(3, 9) : 1;
const p = gauche ? 0 : cherche(() => rnd(3, 9), (x) => x - inv >= 0.5 && Math.abs(x / 2 - inv) > 0.2 && x <= 3.2 * inv), x0 = gauche ? inv : net(p - inv), E = gauche ? `${c}${ex(-k, 'x')}` : ex(k, 'x');
const f = (x) => (gauche ? c * Math.exp(-k * x) : Math.exp(k * x)), X1 = gauche ? 3.2 * inv : p, h = gauche ? c : f(p), xm = gauche ? 1.7 * inv : cherche(() => p * pick([0.3, 0.45, 0.65, 0.75]), (x) => Math.abs(x - x0) > 0.12 * p), y = f(xm);
const fig = repere({ x: [0, X1 * 1.06], y: [0, h * 1.08], pasX: 999, pasY: 999, h: 210, courbes: [{ f, a: X1 }], points: [[xm, y, 'M', C.encre], [xm, 0, 'H', C.encre]].concat(gauche ? [] : [[p, 0, 'K', C.encre]]),
plus: ({ X, Y }) => polygone(gauche ? [[X(0), Y(0)], [X(xm), Y(0)], [X(xm), Y(y)], [X(0), Y(y)]] : [[X(xm), Y(0)], [X(p), Y(0)], [X(p), Y(y)], [X(xm), Y(y)]], { fond: C.orange, f: 0.2, c: C.orange }),
dit: gauche ? 'Schéma. Courbe décroissante au-dessus de l’axe des abscisses. Un rectangle a pour côtés l’axe des ordonnées, l’axe des abscisses jusqu’au point H, et le segment vertical de H au point M de la courbe.' : 'Schéma. Courbe croissante au-dessus de l’axe des abscisses. Un rectangle a pour base le segment allant du point H au point fixe K, et pour côté gauche le segment vertical de H au point M de la courbe.' });
const aire = gauche ? `${c}x\\,${ex(-k, 'x')}` : `(${p} - x)${ex(k, 'x')}`, der = gauche ? `${c}(1 - ${nb(k)}x)${ex(-k, 'x')}` : `(${nb(net(k * p - 1))} - ${nb(k)}x)${ex(k, 'x')}`, fac = gauche ? `1 - ${nb(k)}x` : `${nb(net(k * p - 1))} - ${nb(k)}x`;
return exo({
title: 'Rectangle d\'aire maximale sous une exponentielle', skill: 'Résoudre un problème d\'optimisation avec une exponentielle',
statement: `On découpe un panneau rectangulaire sous la courbe d'équation $y = ${E}$, pour $x$ entre $0$ et $${gauche ? 6 * Math.ceil(inv) : p}$. Le coin $M(x ; y)$ est sur la courbe, et $H$ est le point de l'axe des abscisses situé sous $M$.${fig}${gauche ? 'Le rectangle s\'appuie sur les deux axes.' : `La base du rectangle va de $H$ au point fixe $K(${p} ; 0)$.`} Pour quelle valeur de $x$ son aire est-elle la plus grande ?`, answer: rep(x0),
hint1: `Quelles sont la largeur et la hauteur du rectangle, en fonction de $x$ ? Écris son aire.`, hint2: `L'aire est $${aire}$. Dérive ce produit, puis factorise par l'exponentielle.`,
solution: `La largeur est $${gauche ? 'x' : `${p} - x`}$ et la hauteur est $${E}$. L'aire est donc :\n$$S(x) = ${aire}$$\n\nOn dérive ce produit et on factorise : $S'(x) = ${der}$.\n\nL'exponentielle est strictement positive : $S'(x)$ a le signe de $${fac}$, positif avant $${nb(x0)}$, négatif après. L'aire augmente, puis diminue : elle est maximale pour $x = ${nb(x0)}$.`,
fautes: gauche ? [{ a: rep(k), m: 'Ce nombre se lit dans l\'exposant. Écris l\'aire, dérive-la, puis résous jusqu\'au bout « dérivée $= 0$ ».' }, { a: rep(-inv), m: 'Ici, $x$ est une longueur : reprends les signes de la dérivée.' }, { a: '0', m: 'Pour $x = 0$, la largeur est nulle : le rectangle est aplati, son aire vaut $0$.' }]
: [{ a: rep(p / 2), m: 'Rien ne dit que le milieu convient : la hauteur du rectangle change avec $x$. Écris l\'aire et étudie ses variations.' }, { a: rep(inv), m: 'Relis ce que désigne $x$ : c\'est l\'abscisse de $M$, et non la largeur du rectangle.' }, { a: rep(net(p + inv)), m: 'Le point $M$ serait au-delà de $K$ : reprends les signes dans la dérivée de l\'aire.' }, { a: String(p), m: 'Pour cette valeur, la largeur du rectangle est nulle.' }, { a: '0', m: 'La largeur est alors la plus grande, mais la hauteur est la plus petite. L\'aire dépend des deux.' }]
});
},
() => {
const [q, [n, d]] = pick([[0.6, [1, 2]], [0.7, [1, 2]], [0.8, [1, 2]], [0.9, [1, 2]], [0.6, [3, 2]], [0.7, [3, 2]], [0.8, [3, 2]], [0.9, [3, 2]], [0.4, [1, 2]], [0.6, [3, 1]], [0.7, [3, 1]], [0.8, [3, 1]], [0.9, [3, 1]], [0.5, [3, 1]], [1.2, [1, 2]], [1.1, [1, 2]], [1.3, [1, 2]], [1.2, [3, 2]], [1.1, [3, 2]], [1.2, [3, 1]], [1.1, [3, 1]]]);
const T = d * pick(q > 1 ? [4, 5, 6, 8, 10] : [2, 3, 4, 5, 6]), U = T * n / d, a = d === 2 ? net(q * q) : q, b = net(a === q ? q ** 3 : n === 1 ? q : q ** 3), pc = (x) => net(x * 100), plus1 = q > 1, R = (x) => pc(plus1 ? x - 1 : x);
const [texte, u, avant, apres, demande] = plus1 ? pick([['On modélise une population d\'oiseaux par $P(t) = A\\,e^{kt}$, avec $t$ en années.', 'ans', 'la population a augmenté de', '', 'De quel pourcentage a-t-elle augmenté'], ['On modélise un capital placé à taux fixe par $C(t) = A\\,e^{kt}$, avec $t$ en années.', 'ans', 'le capital a augmenté de', '', 'De quel pourcentage a-t-il augmenté']])
: pick([['On modélise la quantité d\'un médicament dans le sang par $Q(t) = A\\,e^{-kt}$, avec $t$ en heures.', 'heures', 'il en reste', ' de la dose de départ', 'Quel pourcentage de la dose reste-t-il'], ['On modélise la masse d\'un produit radioactif par $m(t) = A\\,e^{-kt}$, avec $t$ en jours.', 'jours', 'il en reste', ' de la masse de départ', 'Quel pourcentage de cette masse reste-t-il'], ['Sous l\'eau, on modélise l\'intensité de la lumière par $I(t) = A\\,e^{-kt}$, avec $t$ la profondeur en mètres.', 'mètres', 'il en reste', ' par rapport à la surface', 'Quel pourcentage de l\'intensité reste-t-il']]);
const lieu = u === 'mètres' ? 'À' : 'Au bout de', lin = net(plus1 ? R(a) * n / d : 100 - (100 - R(a)) * n / d), prop = net(R(a) * n / d), sg = plus1 ? '' : '-', e = `e^{${sg}${T}k}`;
const calc = d === 1 ? [`$${U} = 3 \\times ${T}$, donc $e^{${sg}${U}k} = \\left(${e}\\right)^3 = ${nb(a)}^3 = ${nb(b)}$.`] : [`$\\left(e^{${sg}${T / 2}k}\\right)^2 = ${e} = ${nb(a)}$. Une exponentielle est positive, donc $e^{${sg}${T / 2}k} = \\sqrt{${nb(a)}} = ${nb(q)}$.`].concat(n === 1 ? [] : [`$${U} = 3 \\times ${T / 2}$, donc $e^{${sg}${U}k} = ${nb(q)}^3 = ${nb(b)}$.`]);
return exo({
title: 'Évolution sans connaître l\'exposant', skill: 'Utiliser les propriétés de l\'exponentielle dans un modèle',
statement: `${texte} On ne connaît ni $A$ ni $k$. ${lieu} $${T}$ ${u}, ${avant} $${nb(R(a))}\\,\\%$${apres}.\n\n${demande} ${lieu.toLowerCase()} $${U}$ ${u} ? Répondre en %.`, answer: rep(R(b)),
hint1: `Par quel nombre la quantité est-elle multipliée en $${T}$ ${u} ? Écris-le avec une exponentielle.`, hint2: d === 1 ? `$${e} = ${nb(a)}$. Exprime $e^{${sg}${U}k}$ comme une puissance de ce nombre.` : `$${e} = ${nb(a)}$, et $${e}$ est le carré de $e^{${sg}${T / 2}k}$.`,
solution: `En $${T}$ ${u}, on multiplie par $${e} = ${nb(a)}$.\n\n${calc.join('\n\n')}\n\nOn multiplie par $${nb(b)}$, ce qui correspond à ${plus1 ? `une augmentation de $${nb(R(b))}\\,\\%$` : `un reste de $${nb(R(b))}\\,\\%$`}.`,
fautes: [...(lin > 0 ? [{ a: rep(lin), m: 'Tu as supposé que l\'évolution est la même à chaque instant, comme pour une droite. Ici, on **multiplie** par le même nombre à intervalles égaux.' }] : []), ...(prop === lin || prop >= 100 && !plus1 ? [] : [{ a: rep(prop), m: 'Le pourcentage n\'est pas proportionnel à $t$ : à intervalles égaux, on multiplie par le même nombre.' }]),
...(plus1 ? [{ a: rep(pc(b)), m: 'C\'est ce que devient la quantité, par rapport à $100\\,\\%$ au départ. On demande de combien elle a augmenté.' }] : [{ a: rep(net(100 - R(b))), m: 'C\'est la part qui a disparu. On demande celle qui reste.' }]), ...(n === 3 && d === 2 ? [{ a: rep(R(q)), m: `C'est le pourcentage pour $${T / 2}$ ${u}. Il reste encore du chemin jusqu'à $${U}$.` }] : [])]
});
},
() => {
const [[n, d], p] = cherche(() => [pick([[1, 1], [2, 1], [1, 2], [3, 1], [1, 3], [-1, 1], [-2, 1], [-1, 2], [-3, 1], [-1, 3], [1, 4], [-1, 4]]), rnd(-6, 6, [0])], ([[x, y], z]) => Math.abs(x * z / y) <= 3 && z * x + y !== 0 && z * x - y !== 0 && z * x !== 2 * y && (z + 1) * x !== y), k = n / d, a = p + d / n, y = Math.exp(k * a), K = d === 1 ? (n === 1 ? '' : n === -1 ? '-' : n) : null, E = `e^{${K === null ? `${n < 0 ? '-' : ''}x/${d}` : `${K}x`}}`, m = d === 1 ? (n === 1 ? '' : n === -1 ? '-' : n) : fr(n, d);
const g = Math.min(0, p, a), w = Math.max(0, p, a), e = w - g;
const R = (N, D) => rep(N, D);
return exo({
title: 'Tangente menée depuis un point de l\'axe', skill: 'Utiliser l\'équation d\'une tangente à une courbe exponentielle',
statement: `Voici la courbe de la fonction $f : x \\mapsto ${E}$. Sa tangente en un point $M$ passe par le point $P(${p} ; 0)$.${repere({ x: [g - 0.2 * e, w + 0.2 * e], y: [0, y * 1.5], pasX: 999, pasY: 999, h: 210, courbes: [{ f: (x) => Math.exp(k * x) }, { f: (x) => y + k * y * (x - a), c: C.rouge }], points: [[a, y, 'M'], [p, 0, 'P', C.encre]], dit: `Schéma. Courbe ${k > 0 ? 'croissante' : 'décroissante'} au-dessus de l’axe des abscisses, et sa tangente en un point M. Cette tangente coupe l’axe des abscisses au point P.` })}Quelle est l'abscisse de $M$ ?${ENT}`, answer: R(p * n + d, n),
hint1: 'Appelle $a$ l\'abscisse de $M$ et écris l\'équation de la tangente en ce point.', hint2: `La tangente a pour équation $y = f'(a)(x - a) + f(a)$, avec $f'(a) = k\\,e^{ka}$ et $k = ${fr(n, d)}$. Le point $P$ est sur cette droite.`,
solution: `On note $a$ l'abscisse de $M$ et $k = ${fr(n, d)}$. L'ordonnée de $M$ est $e^{ka}$ et la pente de la tangente est $k\\,e^{ka}$. Son équation est donc :\n$$y = k\\,e^{ka}(x - a) + e^{ka}$$\n\nLe point $P(${p} ; 0)$ est sur cette droite. On remplace, puis on factorise par $e^{ka}$ :\n$$e^{ka}\\left(k(${p} - a) + 1\\right) = 0$$\n\nUne exponentielle n'est jamais nulle, donc $${m}(${p} - a) + 1 = 0$. On en tire $${p} - a = ${fr(-d, n)}$, donc $a = ${fr(p * n + d, n)}$.`,
fautes: [{ a: R(p * n - d, n), m: 'Vérifie les signes : sur la figure, le point $M$ que tu proposes est-il du bon côté de $P$ ?' }, { a: String(p), m: 'C\'est l\'abscisse de $P$, le point de l\'axe. On demande celle de $M$, le point de la courbe.' }, { a: R(d, n), m: 'C\'est ce que l\'on trouverait si la tangente passait par l\'origine. Ici, elle passe par $P$.' }, ...(Math.abs(k) === 1 ? [] : [{ a: R(p + 1, 1), m: 'La pente de la tangente n\'est pas égale à l\'ordonnée de $M$ : la dérivée de $e^{kx}$ est $k\\,e^{kx}$.' }])]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["1A4"] = "816ee0";
