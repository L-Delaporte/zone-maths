// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures1ere.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/lyceeFigures2nde.js, js/complementsLycee.js, js/familles/1A1.js, js/familles/1A2.js, js/familles/1A3.js, js/familles/1A4.js, js/familles/1A5.js, js/familles/1A6.js, js/familles/1G1.js, js/familles/1G2.js, js/familles/1G3.js, js/familles/1S1.js, js/familles/1S2.js, js/familles/1S3.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_2nd_lin(a, b, v = 'x') {
return `(${this.poly([[a, v], [b, '']])})`;
},
_XFAC: 'Écrire la forme factorisée.',
_XDEV: 'Écrire l\'expression développée et réduite.',
_XCANON: 'Écrire la forme canonique $a(x - \\alpha)^2 + \\beta$.',
_xcanon(a, al, be) {
const lead = a === 1 ? '' : a === -1 ? '-' : String(a);
const sq = al === 0 ? 'x^2' : `(x${al > 0 ? '-' : '+'}${Math.abs(al)})^2`;
return `${lead}${sq}${be === 0 ? '' : be > 0 ? `+${be}` : be}`;
},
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
_1re_set(items) {
const seen = new Map();
for (const [v, s] of items) {
const key = Math.round(v * 1e9);
if (!seen.has(key)) seen.set(key, [v, s]);
}
const arr = [...seen.values()].sort((x, y) => x[0] - y[0]);
if (!arr.length) return '\\emptyset';
return `\\{${arr.map((x) => x[1]).join(' ; ')}\\}`;
},
_1re_canon(a, al, be) {
const lead = a === 1 ? '' : a === -1 ? '-' : String(a);
const sq = al === 0 ? 'x^2' : `(x ${this.formatSign(-al)})^2`;
return `${lead}${sq}${be === 0 ? '' : ' ' + this.formatSign(be)}`;
},
_1re_iv(lo, hi, loClosed, hiClosed) {
const L = lo === null ? ']-\\infty' : (loClosed ? '[' : ']') + lo;
const H = hi === null ? '+\\infty[' : hi + (hiClosed ? ']' : '[');
return `${L} ; ${H}`;
},
_x1A1fac() {
const a = this.randChoice([1, -1, 2, -2, 3, -3]);
const r1 = this.randInt(-7, 5);
const r2 = r1 + this.randInt(1, 7);
const B = -a * (r1 + r2);
const C = a * r1 * r2;
const D = B * B - 4 * a * C;
const rD = Math.abs(a) * (r2 - r1);
const q = this.makeExact('1A1', 2, 'Factoriser un trinôme',
'Factoriser un trinôme à l\'aide de ses racines',
`Factoriser $f(x) = ${this.polyX([a, -a * (r1 + r2), a * r1 * r2])}$ à l'aide de ses racines.\n**${this._XFAC}**`,
this._xprod(a, [[1, -r1], [1, -r2]]).plain,
'Calcule le discriminant pour trouver les racines du trinôme.',
`Le coefficient $a$ est celui de $x^2$ ; les racines sont les solutions de $f(x) = 0$.`,
`$\\Delta = ${this.paren(B)}^2 - 4 \\times ${this.paren(a)} \\times ${this.paren(C)} = ${D}${rD > 1 ? ` = ${rD}^2` : ''}$, donc $x_1 = ${r1}$ et $x_2 = ${r2}$. Ainsi $f(x) = a(x - x_1)(x - x_2) = ${this._xprod(a, [[1, -r1], [1, -r2]]).tex}$.`,
{ instruction: false });
q.answerType = 'factorisation';
return q;
},
_x1A1det() {
const r1 = this.randInt(-6, 3);
const r2 = r1 + this.randInt(1, 6);
let x0 = this.randInt(-4, 6);
while (x0 === r1 || x0 === r2) x0 = this.randInt(-4, 6);
const a = this.randNonZero(-3, 3);
const y0 = a * (x0 - r1) * (x0 - r2);
const q = this.makeExact('1A1', 3, 'Trinôme connaissant ses racines',
'Déterminer une fonction polynôme du second degré s\'annulant en deux réels donnés',
`La fonction polynôme du second degré $f$ s'annule en $${r1}$ et en $${r2}$, et $f(${x0}) = ${y0}$. Déterminer l'expression de $f(x)$.\n**${this._XDEV}**`,
this._xdev([a, -a * (r1 + r2), a * r1 * r2]),
`$f$ s'écrit $f(x) = a(x - x_1)(x - x_2)$ avec $x_1 = ${r1}$ et $x_2 = ${r2}$.`,
`Utilise $f(${x0}) = ${y0}$ pour trouver $a$, puis développe.`,
`$f(x) = a(x ${this.formatSign(-r1)})(x ${this.formatSign(-r2)})$ et $f(${x0}) = a \\times ${this.paren(x0 - r1)} \\times ${this.paren(x0 - r2)} = ${this.coefStr((x0 - r1) * (x0 - r2), 'a')} = ${y0}$, d'où $a = ${a}$. En développant : $f(x) = ${this.polyX([a, -a * (r1 + r2), a * r1 * r2])}$.`.replace(/\(x \+ 0\)|\(x - 0\)/g, 'x'),
{ instruction: false });
q.answerType = 'developpement';
return q;
},
_x1A1evid() {
const a = this.randChoice([1, 2, 3, -1, -2, 4]);
const one = this.randChoice([1, -1]);
let r = this.randNonZero(-9, 9);
if (r === one) r = one * 3;
const q = this.randChoice([1, 1, 2, 3]);
const A = a * q; const B = -a * (q * one + r); const C = a * one * r;
return this.makeExact('1A1', 4, 'Racine évidente',
'Factoriser en repérant une racine évidente et le produit des racines',
`On remarque que $${one}$ est une racine évidente de $f(x) = ${this.polyX([A, B, C])}$. Déterminer l'autre racine.`,
this._xf(r, q),
'Une racine étant connue, on obtient l\'autre grâce au produit des racines : $x_1 x_2 = \\frac{c}{a}$.',
`Vérifie d'abord que $f(${one}) = 0$, puis utilise $x_1 x_2 = ${this.frac(C, A)}$.`,
`$f(${one}) = ${this.poly([[A, ''], [B * one, ''], [C, '']])} = 0$. Le produit des racines vaut $\\frac{c}{a} = ${this.frac(C, A)}$, donc l'autre racine est $${this.frac(C, A)} \\div ${this.paren(one)} = ${this.frac(r, q)}$.`,
{ instruction: 'Saisir la valeur exacte (entier ou fraction).' });
},
_x1A1sgn() {
const a = this.randChoice([1, -1, 2, -2, 3, -3]);
const r1 = this.randInt(-7, 4);
const r2 = r1 + this.randInt(1, 7);
const sym = a > 0 ? '<' : '>';
return this.makeExact('1A1', 3, 'Signe d\'un trinôme sous forme factorisée',
'Étudier le signe d\'une fonction polynôme du second degré donnée sous forme factorisée',
`Soit $f(x) = ${a === 1 ? '' : a === -1 ? '-' : a}(x ${this.formatSign(-r1)})(x ${this.formatSign(-r2)})$. L'ensemble des solutions de $f(x) ${sym} 0$ est un intervalle $]m ; M[$ : saisir $(m ; M)$.`.replace(/\(x [+-] 0\)/g, 'x'),
`(${r1};${r2})`,
'Un trinôme est du signe de $a$ à l\'extérieur de ses racines et du signe contraire entre elles.',
`Les racines se lisent sur la forme factorisée ; ici $a = ${a}$.`,
`Les racines sont $${r1}$ et $${r2}$ et $a = ${a} ${a > 0 ? '> 0' : '< 0'}$ : $f(x)$ est ${a > 0 ? 'négatif' : 'positif'} strictement entre les racines. Donc $S = ]${r1} ; ${r2}[$.`,
{ instruction: 'Saisir (m ; M), par exemple (-2;5).' });
},
_x1A1cp(tier) {
if (tier === 3) {
const k = this.randInt(2, 9);
const reel = 'Soit $x$ un réel.';
const tri = 'Soit $ax^2 + bx + c$ un trinôme ($a \\neq 0$), de discriminant $\\Delta$.';
const { ctx, P, Q, nonQ, nonP } = this.randChoice([
{ ctx: reel, P: `$x > ${k}$`, Q: `$x^2 > ${k * k}$`, nonQ: `$x^2 \\le ${k * k}$`, nonP: `$x \\le ${k}$` },
{ ctx: reel, P: `$x < -${k}$`, Q: `$x^2 > ${k * k}$`, nonQ: `$x^2 \\le ${k * k}$`, nonP: `$x \\ge -${k}$` },
{ ctx: reel, P: `$x = ${k}$`, Q: `$x^2 = ${k * k}$`, nonQ: `$x^2 \\neq ${k * k}$`, nonP: `$x \\neq ${k}$` },
{ ctx: tri, P: '$\\Delta < 0$', Q: 'le trinôme ne s\'annule jamais', nonQ: 'le trinôme s\'annule au moins une fois', nonP: '$\\Delta \\ge 0$' },
{ ctx: tri, P: '$\\Delta > 0$', Q: 'le trinôme change de signe sur $\\mathbb{R}$', nonQ: 'le trinôme ne change pas de signe sur $\\mathbb{R}$', nonP: '$\\Delta \\le 0$' },
{ ctx: tri, P: '$a$ et $c$ sont de signes contraires', Q: 'le trinôme admet deux racines réelles distinctes', nonQ: 'le trinôme n\'admet pas deux racines réelles distinctes', nonP: '$a$ et $c$ ne sont pas de signes contraires' }
]);
return this._xa('keep', '1A1', 3, 'Contraposée d\'une implication',
'Formuler la contraposée d\'une implication',
`${ctx} Quelle est la contraposée de l'implication « si ${P}, alors ${Q} » ?`,
`Si ${nonQ}, alors ${nonP}.`,
[`Si ${Q}, alors ${P}.`, `Si ${nonP}, alors ${nonQ}.`, `Si ${P}, alors ${nonQ}.`, `Si ${nonQ}, alors ${P}.`],
'La contraposée de « si $A$, alors $B$ » est « si non $B$, alors non $A$ ».',
`Commence par écrire la négation de « ${Q} ».`,
`La contraposée de « si $A$, alors $B$ » est « si non $B$, alors non $A$ ». Ici, la négation de « ${Q} » est « ${nonQ} » et celle de « ${P} » est « ${nonP} » : on obtient « si ${nonQ}, alors ${nonP} ». Elle est équivalente à l'implication de départ ; ce n'est pas garanti pour la réciproque « si ${Q}, alors ${P} », qui est un autre énoncé.`);
}
const autre = this.randInt(0, 3);
if (autre) {
const applique = this.randInt(0, 2) > 0;
const x = autre === 1 ? 'c' : 'b';
const s = autre === 3 ? -1 : 1;
const val = this.randInt(1, 9) * (applique ? -s : s);
const libre = this.randNonZero(-9, 9);
const mot = s > 0 ? 'négatives' : 'positives';
const hyp = autre === 1 ? 'si $x^2 + bx + c > 0$ pour tout réel $x$' : `si le trinôme $x^2 + bx + c$ a deux racines strictement ${mot}`;
const non = autre === 1 ? 'il existe un réel $x$ tel que $x^2 + bx + c \\le 0$' : `le trinôme $x^2 + bx + c$ n'a pas deux racines strictement ${mot}`;
const oui = autre === 1 ? 'Il existe un réel $x$ tel que $T(x) \\le 0$.' : `$T$ n'a pas deux racines strictement ${mot}.`;
const recip = autre === 1 ? 'Pour tout réel $x$, $T(x) > 0$.' : `$T$ a deux racines strictement ${mot}.`;
const vide = 'Cette propriété ne permet pas de conclure.';
const B = `$${x} ${s > 0 ? '>' : '<'} 0$`;
const nonB = `$${x} ${s > 0 ? '\\le' : '\\ge'} 0$`;
const contre = autre === 1 ? 'pour $x^2 + 3x + 1$, on a $c > 0$, mais ce trinôme vaut $-1$ quand $x = -1$' : `pour $x^2 ${s > 0 ? '+' : '-'} x + 1$, on a ${B}, mais ce trinôme n'a aucune racine`;
return this._xa('keep', '1A1', 4, 'Raisonnement par contraposée',
'Utiliser la contraposée d\'une implication sur un trinôme',
`On admet la propriété suivante : pour tous réels $b$ et $c$, ${hyp}, alors ${B}.\nSoit $T(x) = ${this.polyX([1, x === 'b' ? val : libre, x === 'b' ? libre : val])}$. **Sans calculer $\\Delta$, que permet de conclure cette propriété sur $T$ ?**`,
applique ? oui : vide,
[applique ? vide : oui, recip, '$T$ admet une racine double.'],
'Une implication et sa contraposée sont équivalentes ; la réciproque, elle, peut être fausse.',
`Écris la contraposée de la propriété, puis regarde si $${x} = ${val}$ vérifie son hypothèse.`,
`La contraposée de la propriété est : si ${nonB}, alors ${non}. Ici, $${x} = ${val}$ : ` + (applique ? `la contraposée s'applique. ${oui}` : `elle ne s'applique pas. La réciproque de la propriété est fausse : ${contre}. La propriété ne permet donc pas de conclure.`));
}
const neg = this.randInt(0, 2) > 0;
const b = this.randNonZero(-9, 9);
const c = neg ? -this.randInt(1, 12) : this.randInt(1, 12);
const D = b * b - 4 * c;
const racine = '$T$ admet au moins une racine réelle.';
const rien = 'Cette propriété ne permet pas de conclure.';
return this._xa('keep', '1A1', 4, 'Raisonnement par contraposée',
'Utiliser la contraposée d\'une implication sur un trinôme',
`On admet la propriété suivante : pour tous réels $b$ et $c$, si le trinôme $x^2 + bx + c$ n'a pas de racine réelle, alors $c > 0$.\nSoit $T(x) = ${this.polyX([1, b, c])}$. **Sans calculer $\\Delta$, que permet de conclure cette propriété sur $T$ ?**`,
neg ? racine : rien,
[neg ? rien : racine, '$T$ n\'admet aucune racine réelle.', '$T$ admet une racine double.', '$T$ admet deux racines réelles opposées.'],
'Une implication et sa contraposée sont équivalentes ; la réciproque, elle, peut être fausse.',
`Écris la contraposée de la propriété, puis regarde si $c = ${c}$ vérifie son hypothèse.`,
neg
? `La contraposée de la propriété est : si $c \\le 0$, alors le trinôme $x^2 + bx + c$ a au moins une racine réelle. Ici $c = ${c} \\le 0$, donc $T$ admet au moins une racine réelle. Vérification : $\\Delta = ${D} > 0$.`
: `La contraposée de la propriété est : si $c \\le 0$, alors le trinôme a au moins une racine réelle. Ici $c = ${c} > 0$ : elle ne s'applique pas. Conclure que $T$ n'a pas de racine reviendrait à utiliser la réciproque, qui est fausse (par exemple, $x^2 + 3x + 1$ a deux racines réelles alors que $c = 1 > 0$). La propriété ne permet donc pas de conclure : seul le calcul de $\\Delta$ tranche, ici $\\Delta = ${D}$.`);
},
_x1A1sp() {
const r1 = this.randInt(-9, 8);
const r2 = r1 + this.randInt(1, 9);
if (r1 === 0 || r2 === 0) return this._x1A1sp();
const S = r1 + r2; const P = r1 * r2;
return this.makeExact('1A1', 4, 'Deux nombres de somme et produit donnés',
'Déterminer deux nombres connaissant leur somme et leur produit',
`**Pour aller plus loin** : déterminer les deux réels dont la somme vaut $${S}$ et le produit vaut $${P}$.`,
`(${r1};${r2})`,
'Ces deux nombres sont les racines du trinôme $x^2 - sx + p$.',
`Résous $${this.polyX([1, -S, P])} = 0$.`,
`Ce sont les racines de $${this.polyX([1, -S, P])}$ : $\\Delta = ${S * S - 4 * P}${r2 - r1 > 1 ? ` = ${r2 - r1}^2` : ''}$, d'où $x_1 = ${r1}$ et $x_2 = ${r2}$. Vérification : $${r1} + ${this.paren(r2)} = ${S}$ et $${r1} \\times ${this.paren(r2)} = ${P}$.`,
{ instruction: 'Saisir les deux nombres dans l\'ordre croissant : (x1 ; x2).' });
},
_xfa(p, q) {
return q === 0 ? this.coefStr(p, 'x') : this._2nd_lin(p, q);
},
_xroots(rs) {
const v = rs.map(([n, d]) => [n / d, this._xf(n, d)]).sort((u, w) => u[0] - w[0]).filter((r, i, t) => i === 0 || Math.abs(r[0] - t[i - 1][0]) > 1e-12);
return v.length === 1 ? v[0][1] : `(${v.map((r) => r[1]).join(';')})`;
},
_x1A1rac() {
const kind = this.randChoice([0, 0, 1, 1, 2]);
const a = this.randChoice([1, 1, 2, 3, 5, -1, -2, -3]);
const ka = a === 1 ? '' : a === -1 ? '-' : String(a);
let facs;
if (kind === 0) {
const r1 = this.randInt(-9, 9);
let r2 = this.randInt(-9, 9);
while (r2 === r1) r2 = this.randInt(-9, 9);
facs = [[1, -r1], [1, -r2]];
} else if (kind === 1) {
const p = this.randInt(2, 5);
let q = this.randNonZero(-9, 9);
while (this.gcd(p, Math.abs(q)) !== 1) q = this.randNonZero(-9, 9);
facs = [[p, q], [1, -this.randInt(-6, 6)]];
} else {
facs = [[1, -this.randNonZero(-9, 9)]];
}
facs.sort((u, v) => (u[1] === 0 ? 0 : 1) - (v[1] === 0 ? 0 : 1));
const expr = kind === 2 ? `${ka}${this._2nd_lin(1, facs[0][1])}^2` : `${ka}${facs.map(([p, q]) => this._xfa(p, q)).join('')}`;
const roots = facs.map(([p, q]) => [-q, p]);
const eqs = facs.map(([p, q]) => `${this.poly([[p, 'x'], [q, '']])} = 0`);
const sols = facs.map(([p, q]) => `x = ${this.frac(-q, p)}`);
return this.makeExact('1A1', 1, 'Racines lues sur la forme factorisée',
'Lire les racines d\'un trinôme donné sous forme factorisée',
`Soit $f$ la fonction polynôme du second degré définie sur $\\mathbb{R}$ par $f(x) = ${expr}$. Déterminer les racines de $f$.`,
this._xroots(roots),
'Les racines sont les solutions de $f(x) = 0$. Un produit est nul si et seulement si l\'un de ses facteurs est nul : inutile de développer ni de calculer $\\Delta$.',
kind === 2 ? `$f(x) = 0 \\iff ${this.poly([[1, 'x'], [facs[0][1], '']])} = 0$, car un carré est nul si et seulement si le nombre élevé au carré est nul.` : `$f(x) = 0 \\iff ${eqs[0]}$ ou $${eqs[1]}$.`,
kind === 2
? `$f(x) = 0 \\iff ${eqs[0]} \\iff ${sols[0]}$ : $f$ a une seule racine, $${this.frac(-facs[0][1], 1)}$ (racine double).`
: `${a === 1 ? '' : a === -1 ? 'Le facteur $-1$ n\'est pas nul, donc ' : `Le coefficient $${a}$ n'est pas nul, donc `}$f(x) = 0 \\iff ${eqs[0]}$ ou $${eqs[1]}$, soit $${sols[0]}$ ou $${sols[1]}$. Les racines de $f$ sont $${this.frac(-facs[0][1], facs[0][0])}$ et $${this.frac(-facs[1][1], facs[1][0])}$.`,
{ instruction: 'Saisir les racines dans l\'ordre croissant, sous la forme (x1 ; x2), par exemple (-3;1/2). S\'il n\'y en a qu\'une, la saisir seule.' });
},
_x1A1inc() {
const kind = this.randInt(0, 2);
const a = this.randChoice([1, 1, 2, 3, 4, -1, -2, -3]);
const ka = a === 1 ? '' : a === -1 ? '-' : String(a);
let eq; let ans; let h1; let h2; let sol;
if (kind === 0) {
const b = this.randNonZero(-9, 9);
eq = `${this.polyX([a, b, 0])} = 0`;
ans = this._xroots([[0, 1], [-b, a]]);
h1 = 'Inutile de calculer $\\Delta$ : factorise le membre de gauche par $x$.';
h2 = `$${this.polyX([a, b, 0])} = x${this._2nd_lin(a, b)}$.`;
sol = `$${this.polyX([a, b, 0])} = 0 \\iff x${this._2nd_lin(a, b)} = 0 \\iff x = 0$ ou $${this.poly([[a, 'x'], [b, '']])} = 0$, soit $x = 0$ ou $x = ${this.frac(-b, a)}$.`;
} else if (kind === 1) {
const neg = Math.random() < 0.3;
let k = 0; let c;
if (neg) c = a * this.randInt(1, 20);
else { k = this.randInt(1, 9); c = -a * k * k; }
eq = `${this.polyX([a, 0, c])} = 0`;
ans = neg ? 'aucune' : this._xroots([[-k, 1], [k, 1]]);
h1 = 'Inutile de calculer $\\Delta$ : isole $x^2$.';
h2 = `$${this.polyX([a, 0, c])} = 0 \\iff ${this.coefStr(a, 'x^2')} = ${-c}$.`;
sol = `$${this._iffChain(`${this.polyX([a, 0, c])} = 0`, `${this.coefStr(a, 'x^2')} = ${-c}`, `x^2 = ${-c / a}`)}$. ${neg ? `Un carré est toujours positif ou nul : l'équation n'a aucune solution réelle.` : `Les solutions sont $x = -\\sqrt{${k * k}} = ${-k}$ et $x = \\sqrt{${k * k}} = ${k}$.`}`;
} else {
const al = this.randNonZero(-6, 6);
const t = this.randInt(0, 4);
const k = this.randInt(1, 6);
const K = t === 0 ? 0 : t === 1 ? -a * this.randInt(1, 9) : a * k * k;
const lin = this.poly([[1, 'x'], [-al, '']]);
eq = `${ka}(${lin})^2 = ${K}`;
ans = K === 0 ? String(al) : K / a < 0 ? 'aucune' : this._xroots([[al - k, 1], [al + k, 1]]);
h1 = 'Inutile de développer : isole le carré $(' + lin + ')^2$.';
h2 = a === 1 ? `Le carré $(${lin})^2$ vaut $${K}$.` : K === 0 ? `Comme $${a} \\neq 0$, $${eq} \\iff (${lin})^2 = 0$.` : `$(${lin})^2 = ${K} \\div ${this.paren(a)}$.`;
sol = `$${this._iffChain(eq, `(${lin})^2 = ${K / a}`)}$. ${K === 0 ? `Un carré est nul si et seulement si le nombre est nul : $${lin} = 0$, soit $x = ${al}$ (solution unique).` : K / a < 0 ? 'Un carré est toujours positif ou nul : l\'équation n\'a aucune solution réelle.' : `Donc $${lin} = ${-k}$ ou $${lin} = ${k}$, soit $x = ${al - k}$ ou $x = ${al + k}$.`}`;
}
return this.makeExact('1A1', 2, 'Équation du second degré incomplète',
'Résoudre une équation du second degré sans calculer le discriminant',
`Résoudre dans $\\mathbb{R}$ l'équation $${eq}$.`,
ans, h1, h2, sol,
{ instruction: 'Saisir les solutions dans l\'ordre croissant, sous la forme (x1 ; x2), par exemple (-3;1/2). Une seule solution : la saisir seule ; aucune : saisir « aucune ».' });
},
_figParab(a, al, be, marks = [], line = null) {
const f = (x) => a * (x - al) * (x - al) + be;
const xmin = Math.min(-1, al - 4);
const xmax = Math.max(1, al + 4);
const ys = [0, be, ...marks.map((p) => p[1])];
let ymin = Math.min(-1, ...ys.map((y) => y - 1));
let ymax = Math.max(1, ...ys.map((y) => y + 1));
if (a > 0) ymax = Math.max(ymax, be + Math.min(6, 4 * a));
else ymin = Math.min(ymin, be - Math.min(6, -4 * a));
const r = (v) => Math.round(v * 100) / 100;
const label = `Parabole passant par les points (${al} ; ${be}), (${al - 1} ; ${f(al - 1)}) et (${al + 1} ; ${f(al + 1)})`
+ `${marks.length ? `. Points marqués : ${marks.map(([x, y, n]) => `${n ? n + ' ' : ''}(${x} ; ${y})`).join(', ')}` : ''}`
+ `${line ? `. Droite en pointillés passant par les points (0 ; ${line[1]}) et (1 ; ${line[0] + line[1]})` : ''}.`;
return this._figPlane({ xmin, xmax, ymin, ymax, label }, (X, Y) => {
const lim = a > 0 ? ymax : ymin;
const h = Math.sqrt((lim - be) / a);
const x1 = Math.max(xmin, al - h);
const x2 = Math.min(xmax, al + h);
const cx = (x1 + x2) / 2;
const cy = f(x1) + 2 * a * (x1 - al) * (cx - x1);
let s = `<path d="M ${r(X(x1))} ${r(Y(f(x1)))} Q ${r(X(cx))} ${r(Y(cy))} ${r(X(x2))} ${r(Y(f(x2)))}" fill="none" stroke="#2563eb" stroke-width="2.2"/>`;
if (line) {
const [m, p] = line;
let u1 = xmin;
let u2 = xmax;
if (m !== 0) {
const ua = (ymin - p) / m;
const ub = (ymax - p) / m;
u1 = Math.max(xmin, Math.min(ua, ub));
u2 = Math.min(xmax, Math.max(ua, ub));
}
s += `<line x1="${r(X(u1))}" y1="${r(Y(m * u1 + p))}" x2="${r(X(u2))}" y2="${r(Y(m * u2 + p))}" stroke="#dc2626" stroke-width="2" stroke-dasharray="6 4"/>`;
}
marks.forEach(([x, y, n]) => {
s += `<circle cx="${X(x)}" cy="${Y(y)}" r="3.4" fill="${this._FIG_INK}"/>`;
if (n) s += this._figT(X(x) + (x >= al ? 9 : -9), Y(y) + (a > 0 ? 16 : -8), n, { size: 13, weight: 700, anchor: x >= al ? 'start' : 'end' });
});
return s;
});
},
_parabPick(aList = [1, -1, 2, -2]) {
const a = this.randChoice(aList);
const al = this.randInt(-3, 3);
const be = a > 0 ? this.randInt(-4, 2) : this.randInt(-2, 4);
return { a, al, be };
},
_parabRoots(withRoots = true) {
if (!withRoots) {
const a = this.randChoice([1, -1, 2, -2]);
return { a, al: this.randInt(-3, 3), be: a > 0 ? this.randInt(1, 3) : -this.randInt(1, 3), roots: [] };
}
const [a, d] = this.randChoice([[1, 1], [-1, 1], [1, 2], [-1, 2], [2, 1], [-2, 1]]);
const al = this.randInt(-2, 2);
return { a, al, be: -a * d * d, roots: [al - d, al + d] };
},
_x1A1gsom() {
const { a, al, be } = this._parabPick();
const ext = a > 0 ? 'minimum' : 'maximum';
return this.makeExact('1A1', 1, 'Lire le sommet d\'une parabole',
'Lire graphiquement le sommet d\'une parabole',
`**Pour aller plus loin** : on a tracé ci-dessous la parabole représentant une fonction polynôme du second degré $f$.\n${this._figParab(a, al, be)}Lire graphiquement les coordonnées du sommet $S$ de la parabole.`,
`(${al};${be})`,
'Le sommet est le point où la parabole change de sens : c\'est le point le plus bas si elle est tournée vers le haut, le plus haut sinon.',
`La parabole est tournée vers ${a > 0 ? 'le haut' : 'le bas'} : cherche son point le plus ${a > 0 ? 'bas' : 'haut'}, puis lis son abscisse et son ordonnée.`,
`La parabole est tournée vers ${a > 0 ? 'le haut' : 'le bas'} ; son point le plus ${a > 0 ? 'bas' : 'haut'} est $S(${al} ; ${be})$. La fonction $f$ admet donc un ${ext} égal à $${be}$, atteint en $x = ${al}$.`,
{ instruction: 'Saisir les coordonnées du sommet sous la forme (x ; y).' });
},
_x1A1grac() {
const none = Math.random() < 0.2;
const { a, al, be, roots } = this._parabRoots(!none);
return this.makeExact('1A1', 1, 'Lire les racines sur une parabole',
'Lire graphiquement les racines d\'un trinôme',
`On a tracé ci-dessous la parabole représentant une fonction polynôme du second degré $f$.\n${this._figParab(a, al, be)}Lire graphiquement les racines de $f$.`,
none ? 'aucune' : `(${roots[0]};${roots[1]})`,
'Les racines de $f$ sont les solutions de $f(x) = 0$ : ce sont les abscisses des points où la parabole coupe l\'axe des abscisses.',
'Repère les points d\'intersection de la parabole avec l\'axe des abscisses, s\'il y en a.',
none
? `La parabole ne coupe pas l'axe des abscisses : elle est entièrement ${a > 0 ? 'au-dessus' : 'en dessous'} de cet axe. Le trinôme n'a donc aucune racine réelle (son discriminant est négatif).`
: `La parabole coupe l'axe des abscisses en deux points, d'abscisses $${roots[0]}$ et $${roots[1]}$ : les racines de $f$ sont $${roots[0]}$ et $${roots[1]}$. On remarque qu'elles sont symétriques par rapport à l'abscisse du sommet, $${al}$.`,
{ instruction: 'Saisir les racines dans l\'ordre croissant, sous la forme (x1 ; x2). S\'il n\'y en a aucune, saisir « aucune ».' });
},
_x1A1gcan() {
const { a, al, be } = this._parabPick([1, -1, 2, -2, 3, -3]);
const k = this.randChoice([-2, -1, 1, 2].filter((d) => Math.abs(a * d * d) <= 6));
const xA = al + k;
const yA = a * k * k + be;
const q = this.makeExact('1A1', 2, 'Forme canonique lue sur une parabole',
'Retrouver la forme canonique à partir de la courbe',
`La parabole ci-dessous représente une fonction polynôme du second degré $f$. Elle a pour sommet $S$ et passe par le point $A$.\n${this._figParab(a, al, be, [[al, be, 'S'], [xA, yA, 'A']])}Déterminer la forme canonique de $f(x)$.\n**${this._XCANON}**`,
this._xcanon(a, al, be),
'La forme canonique s\'écrit $f(x) = a(x - \\alpha)^2 + \\beta$, où $S(\\alpha ; \\beta)$ est le sommet de la parabole.',
`Le sommet donne $\\alpha$ et $\\beta$. Pour trouver $a$, écris que $A(${xA} ; ${yA})$ est sur la courbe : $f(${xA}) = ${yA}$.`,
`On lit $S(${al} ; ${be})$, donc $f(x) = a${al === 0 ? 'x^2' : `(x ${this.formatSign(-al)})^2`} ${this.formatSign(be)}$. Le point $A(${xA} ; ${yA})$ est sur la parabole : $a \\times ${this.paren(k)}^2 ${this.formatSign(be)} = ${yA}$, soit ${k * k === 1 ? '' : `$${this.coefStr(k * k, 'a')} = ${yA - be}$ et `}$a = ${a}$. Donc $f(x) = ${this._1re_canon(a, al, be)}$.`.replace(/ \+ 0\$/g, '$').replace(/ \+ 0 /g, ' '),
{ instruction: false });
q.answerType = 'canonique';
return q;
},
_x1A1gfac() {
const { a, al, be, roots } = this._parabRoots(true);
const [r1, r2] = roots;
const y0 = a * r1 * r2;
const useY = Math.abs(y0) <= 5 && r1 !== 0 && r2 !== 0;
const P = useY ? [0, y0, 'B'] : [al, be, 'S'];
const q = this.makeExact('1A1', 2, 'Forme factorisée lue sur une parabole',
'Retrouver la forme factorisée à partir de la courbe',
`La parabole ci-dessous représente une fonction polynôme du second degré $f$. Elle coupe l'axe des abscisses en deux points et passe par le point $${P[2]}$.\n${this._figParab(a, al, be, [[r1, 0, ''], [r2, 0, ''], P])}Déterminer la forme factorisée de $f(x)$.\n**${this._XFAC}**`,
this._xprod(a, [[1, -r1], [1, -r2]]).plain,
'Si $f$ a deux racines $x_1$ et $x_2$, alors $f(x) = a(x - x_1)(x - x_2)$.',
`Lis les racines sur l'axe des abscisses, puis utilise le point $${P[2]}(${P[0]} ; ${P[1]})$ pour trouver $a$.`,
`Les racines sont $${r1}$ et $${r2}$, donc $f(x) = a(x ${this.formatSign(-r1)})(x ${this.formatSign(-r2)})$. Le point $${P[2]}(${P[0]} ; ${P[1]})$ est sur la parabole : $a \\times ${this.paren(P[0] - r1)} \\times ${this.paren(P[0] - r2)} = ${P[1]}$, soit ${(P[0] - r1) * (P[0] - r2) === 1 ? '' : `$${this.coefStr((P[0] - r1) * (P[0] - r2), 'a')} = ${P[1]}$ et `}$a = ${a}$. Donc $f(x) = ${this._xprod(a, [[1, -r1], [1, -r2]]).tex}$.`.replace(/\(x \+ 0\)|\(x - 0\)/g, 'x'),
{ instruction: false });
q.answerType = 'factorisation';
return q;
},
_x1A1geq() {
const { a, al, be } = this._parabPick([1, -1, 2, -2]);
const good = this._1re_canon(a, al, be);
const pool = [this._1re_canon(-a, al, be), this._1re_canon(a, -al, be), this._1re_canon(a, al, -be), this._1re_canon(a, -al, -be), this._1re_canon(2 * a, al, be), this._1re_canon(-a, -al, be)]
.filter((e, i, t) => e !== good && t.indexOf(e) === i);
return this._xa('keep', '1A1', 3, 'Associer une parabole à son équation',
'Relier les coefficients de la forme canonique à l\'allure de la parabole',
`La parabole ci-dessous représente une fonction polynôme du second degré $f$.\n${this._figParab(a, al, be)}Quelle est l'expression de $f(x)$ ?`,
`$f(x) = ${good}$`,
pool.slice(0, 3).map((e) => `$f(x) = ${e}$`),
'Dans $f(x) = a(x - \\alpha)^2 + \\beta$ : le signe de $a$ donne le sens de la parabole et $S(\\alpha ; \\beta)$ est son sommet.',
`Lis le sommet, puis regarde si la parabole est tournée vers le haut ($a > 0$) ou vers le bas ($a < 0$). Pour départager, calcule l'image de $${al + 1}$.`,
`Le sommet est $S(${al} ; ${be})$ et la parabole est tournée vers ${a > 0 ? 'le haut, donc $a > 0$' : 'le bas, donc $a < 0$'}. De plus, en $x = ${al + 1}$, la courbe passe par $(${al + 1} ; ${a + be})$ : $a \\times 1^2 ${this.formatSign(be)} = ${a + be}$ donne $a = ${a}$. Donc $f(x) = ${good}$.`.replace(/ \+ 0 =/, ' ='));
},
_x1A1gdel() {
const kind = this.randChoice([0, 0, 1, 2]);
let a; let al; let be;
if (kind === 0) ({ a, al, be } = this._parabRoots(true));
else if (kind === 2) ({ a, al, be } = this._parabRoots(false));
else { a = this.randChoice([1, -1, 2, -2]); al = this.randInt(-3, 3); be = 0; }
const opts = ['$\\Delta > 0$ : $f$ a deux racines distinctes', '$\\Delta = 0$ : $f$ a une racine double', '$\\Delta < 0$ : $f$ n\'a aucune racine réelle'];
const n = ['deux points', 'un seul point (le sommet)', 'aucun point'][kind];
return this._xa('keep', '1A1', 3, 'Signe du discriminant lu sur une parabole',
'Relier le nombre de racines, le signe de $\\Delta$ et la position de la parabole',
`La parabole ci-dessous représente une fonction polynôme du second degré $f(x) = ax^2 + bx + c$, de discriminant $\\Delta$.\n${this._figParab(a, al, be)}Que peut-on dire de $\\Delta$ ?`,
opts[kind], [...opts.filter((_, i) => i !== kind), 'On ne peut rien dire de $\\Delta$ sans connaître $a$, $b$ et $c$.'],
'Le nombre de racines de $f$ est le nombre de points d\'intersection de la parabole avec l\'axe des abscisses.',
'Deux racines : $\\Delta > 0$ ; une racine double : $\\Delta = 0$ ; aucune racine : $\\Delta < 0$.',
`La parabole rencontre l'axe des abscisses en ${n}, donc ${opts[kind].replace(' :', ', et')}.`);
},
_x1A1gine() {
const { a, al, be, roots } = this._parabRoots(true);
const [r1, r2] = roots;
const [op, closed, wantPos] = this.randChoice([['>', false, true], ['<', false, false], ['\\ge', true, true], ['\\le', true, false]]);
const outside = (a > 0) === wantPos;
const ext = `$S = ${this._1re_iv(null, r1, false, closed)} \\cup ${this._1re_iv(r2, null, closed, false)}$`;
const inn = `$S = ${this._1re_iv(r1, r2, closed, closed)}$`;
const ans = outside ? ext : inn;
const where = wantPos ? 'au-dessus de' : 'en dessous de';
return this.makeMcq('1A1', 4, 'Inéquation résolue sur une parabole',
'Résoudre graphiquement une inéquation du second degré',
`La parabole ci-dessous représente une fonction polynôme du second degré $f$.\n${this._figParab(a, al, be)}Résoudre graphiquement l'inéquation $f(x) ${op} 0$.`,
ans,
[outside ? inn : ext, `$S = ${this._1re_iv(null, r1, false, !closed)} \\cup ${this._1re_iv(r2, null, !closed, false)}$`, `$S = ${this._1re_iv(r1, r2, !closed, !closed)}$`, `$S = ${this._1re_iv(al, null, closed, false)}$`].filter((o) => o !== ans),
`Résoudre $f(x) ${op} 0$ revient à chercher les abscisses des points de la parabole situés ${where} l'axe des abscisses${closed ? ' ou sur cet axe' : ''}.`,
`Lis les racines $${r1}$ et $${r2}$, puis regarde où la courbe est ${where} l'axe.`,
`La parabole coupe l'axe des abscisses en $${r1}$ et $${r2}$. Elle est ${where} l'axe ${outside ? 'à l\'extérieur des racines' : 'entre les racines'}${closed ? ', et sur l\'axe aux racines, qui sont donc incluses' : ', les racines étant exclues (inégalité stricte)'}. Donc ${ans}.`);
},
_x1A1gdro() {
for (;;) {
const { a, al, be } = this._parabPick([1, -1]);
const u = this.randInt(al - 3, al + 1);
const v = u + this.randInt(1, 3);
const f = (x) => a * (x - al) * (x - al) + be;
const m = (f(v) - f(u)) / (v - u);
const p = f(u) - m * u;
if (!Number.isInteger(m) || Math.abs(m) > 3 || Math.abs(p) > 6 || Math.abs(f(u)) > 6 || Math.abs(f(v)) > 6) continue;
const q = this.makeExact('1A1', 4, 'Intersections d\'une parabole et d\'une droite',
'Résoudre graphiquement $f(x) = g(x)$ avec une parabole et une droite',
`On a tracé la parabole représentant une fonction polynôme du second degré $f$ (trait plein) et la droite représentant une fonction affine $g$ (pointillés).\n${this._figParab(a, al, be, [[u, f(u), ''], [v, f(v), '']], [m, p])}Résoudre graphiquement l'équation $f(x) = g(x)$.`,
`(${u};${v})`,
'Les solutions de $f(x) = g(x)$ sont les abscisses des points d\'intersection des deux courbes.',
'Repère les points où la parabole et la droite se croisent, puis lis leurs abscisses.',
`La parabole et la droite se coupent en $(${u} ; ${f(u)})$ et $(${v} ; ${f(v)})$. Les solutions de $f(x) = g(x)$ sont donc $${u}$ et $${v}$.`,
{ instruction: 'Saisir les solutions dans l\'ordre croissant, sous la forme (x1 ; x2).' });
return q;
}
},
_1A1D(a, b, c, suffix = '') {
const d = b * b - 4 * a * c;
const m = -4 * a * c;
if (b === 0) return `Comme $b = 0$, $\\Delta = -4ac = -4 \\times ${this.paren(a)} \\times ${this.paren(c)} = ${d}${suffix}$`;
if (m === 0) return `Comme $c = 0$, $\\Delta = b^2 = ${this.paren(b)}^2 = ${d}${suffix}$`;
return `$\\Delta = ${this.paren(b)}^2 - 4 \\times ${this.paren(a)} \\times ${this.paren(c)} = ${b * b} ${this.formatSign(m)} = ${d}${suffix}$`;
},
gen_1A1(tier) {
const xq = this._lyX('1A1', tier, [2, 1, 3, 3][tier - 1]);
if (xq) return xq;
const P = (a, b, c) => this.polyX([a, b, c]);
if (tier === 1) {
if (this.randInt(0, 1) === 0) {
const a = this.randChoice([1, -1, 2, -2, 3, -3, 4, 5]);
const b = this.randInt(-9, 9);
const c = this.randNonZero(-9, 9);
const d = b * b - 4 * a * c;
return this.makeMcq('1A1', 1, 'Calcul du discriminant',
"Calculer $\\Delta = b^2 - 4ac$",
`Calculer le discriminant $\\Delta$ du trinôme $P(x) = ${P(a, b, c)}$.`,
`$\\Delta = ${d}$`,
[`$\\Delta = ${b * b + 4 * a * c}$`, `$\\Delta = ${-b * b - 4 * a * c}$`, `$\\Delta = ${b * b - 2 * a * c}$`, `$\\Delta = ${b - 4 * a * c}$`, `$\\Delta = ${4 * a * c - b * b}$`],
"Identifie $a$, $b$ et $c$, puis applique $\\Delta = b^2 - 4ac$.",
`Ici $a = ${a}$, $b = ${b}$ et $c = ${c}$. Attention aux signes !`,
`${this._1A1D(a, b, c)}.`
);
}
const cas = this.randInt(0, 2);
let a; let b; let c;
if (cas === 0) {
do { a = this.randChoice([1, -1, 2, -2, 3]); b = this.randInt(-8, 8); c = this.randNonZero(-8, 8); } while (b * b - 4 * a * c <= 0);
} else if (cas === 1) {
a = this.randChoice([1, -1, 2, -2, 3, 4]);
const r = this.randNonZero(-5, 5);
b = -2 * a * r;
c = a * r * r;
} else {
do { a = this.randChoice([1, -1, 2, -2, 3]); b = this.randInt(-6, 6); c = this.randNonZero(-9, 9); } while (b * b - 4 * a * c >= 0);
}
const d = b * b - 4 * a * c;
const labels = ['Deux solutions réelles distinctes', 'Une seule solution réelle (racine double)', 'Aucune solution réelle', 'Une infinité de solutions réelles'];
const ans = d > 0 ? labels[0] : d === 0 ? labels[1] : labels[2];
return this._xa([String(d > 0 ? 2 : d === 0 ? 1 : 0), 'Saisir le nombre de solutions réelles (0, 1 ou 2).'], '1A1', 1, 'Nombre de solutions d\'une équation du second degré',
"Utiliser le signe du discriminant",
`Combien de solutions réelles l'équation $${P(a, b, c)} = 0$ admet-elle ?`,
ans, labels.filter((l) => l !== ans),
"Calcule le discriminant $\\Delta = b^2 - 4ac$ et étudie son signe.",
`Ici $a = ${a}$, $b = ${b}$ et $c = ${c}$.`,
`${this._1A1D(a, b, c)}. ${d > 0 ? 'Comme $\\Delta > 0$, l\'équation admet deux solutions réelles distinctes.' : d === 0 ? 'Comme $\\Delta = 0$, l\'équation admet une unique solution (racine double).' : 'Comme $\\Delta < 0$, l\'équation n\'admet aucune solution réelle.'}`
);
}
if (tier === 2) {
const cas = this.randChoice([0, 0, 0, 1, 2]);
let A; let B; let C; let sol; let wrong; let expl;
let exA = null;
if (cas === 0) {
const q = this.randChoice([1, 1, 2, 3]);
const k = q === 1 ? this.randChoice([1, -1, 2, -2]) : this.randChoice([1, -1]);
const r1 = this.randInt(-6, 6);
let p;
do { p = this.randInt(-9, 9); } while (p === r1 * q || (q > 1 && p % q === 0));
A = k * q; B = -k * (p + q * r1); C = k * p * r1;
const r2s = this.frac(p, q);
exA = r1 < p / q ? `(${r1};${this._xf(p, q)})` : `(${this._xf(p, q)};${r1})`;
sol = this.randChoice([0]) === 0 ? `$S = ${this._1re_set([[r1, String(r1)], [p / q, r2s]])}$` : '';
wrong = [
`$S = ${this._1re_set([[-r1, String(-r1)], [-p / q, this.frac(-p, q)]])}$`,
`$S = ${this._1re_set([[r1, String(r1)]])}$`,
`$S = ${this._1re_set([[p, String(p)], [r1, String(r1)]])}$`,
'$S = \\emptyset$'
];
const D = B * B - 4 * A * C;
expl = `${this._1A1D(A, B, C, ' > 0')}, donc deux solutions : $x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}$ avec $\\sqrt{\\Delta} = ${Math.round(Math.sqrt(D))}$, ce qui donne $x_1 = ${String(r1)}$ et $x_2 = ${r2s}$. Donc ${sol}.`;
} else if (cas === 1) {
const k = this.randChoice([1, -1, 2, -2, 3]);
const r = this.randNonZero(-6, 6);
A = k; B = -2 * k * r; C = k * r * r;
sol = `$S = \\{${r}\\}$`;
wrong = [`$S = \\{${-r}\\}$`, `$S = \\{${Math.min(r, -r)} ; ${Math.max(r, -r)}\\}$`, '$S = \\emptyset$', `$S = \\{${r} ; ${2 * r}\\}$`];
expl = `${this._1A1D(A, B, C)} : l'équation admet une unique solution $x_0 = -\\frac{b}{2a} = ${r}$. Donc ${sol}.`;
} else {
const k = this.randChoice([1, -1, 2, -2]);
const h = this.randInt(-4, 4);
const m = k * this.randInt(1, 6);
A = k; B = -2 * k * h; C = k * h * h + m;
sol = '$S = \\emptyset$';
wrong = [`$S = \\{${h}\\}$`, `$S = \\{${Math.min(h - 1, h + 1)} ; ${h + 1}\\}$`, `$S = \\{${-h - 2} ; ${-h + 2}\\}$`, '$S = \\mathbb{R}$'];
const D = B * B - 4 * A * C;
expl = `${this._1A1D(A, B, C, ' < 0')} : l'équation n'a aucune solution réelle, ${sol}.`;
}
return this._xa(exA ? [exA, 'Saisir les deux solutions dans l\'ordre croissant : (x1 ; x2).'] : null, '1A1', 2, 'Résolution d\'une équation du second degré',
"Calculer $\\Delta$ puis les racines $\\frac{-b \\pm \\sqrt{\\Delta}}{2a}$",
`Résoudre dans $\\mathbb{R}$ l'équation : $${P(A, B, C)} = 0$.`,
sol, wrong,
"Calcule d'abord le discriminant $\\Delta = b^2 - 4ac$.",
"Si $\\Delta > 0$ : $x_{1,2} = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}$ ; si $\\Delta = 0$ : $x_0 = -\\frac{b}{2a}$ ; si $\\Delta < 0$ : pas de solution réelle.",
expl
);
}
if (tier === 3) {
const a = this.randChoice([1, -1, 2, -2, 3, -3]);
const al = this.randInt(-5, 5);
let be = this.randInt(-9, 9);
if (al === 0 && be === 0) be = 3;
const b = -2 * a * al;
const c = a * al * al + be;
const fx = P(a, b, c);
const fam = al === 0 ? this.randChoice([1, 2]) : this.randChoice([0, 0, 1, 2, 2]);
const inner = this.polyX([1, -2 * al, 0]);
const sol = al === 0 ? `Il n'y a pas de terme en $x$ : $f(x) = ${this._1re_canon(a, al, be)}$ est déjà sous forme canonique, avec $\\alpha = 0$ et $\\beta = ${be}$.` : `${a === 1 ? 'On complète le carré' : `On met $${a}$ en facteur dans les termes en $x$ et on complète le carré`} : $f(x) = ${a === 1 ? '' : a === -1 ? '-' : a}\\left(${inner}\\right) ${this.formatSign(c)}$ et $${inner} = (x ${this.formatSign(-al)})^2 - ${al * al}$, donc $f(x) = ${a === 1 ? '' : a === -1 ? '-' : a}(x ${this.formatSign(-al)})^2 ${this.formatSign(-a * al * al)} ${this.formatSign(c)}${c === 0 ? '' : ` = ${this._1re_canon(a, al, be)}`}$ : $\\alpha = ${al}$ et $\\beta = ${be}$.`.replace(/\(x [+-] 0\)\^2 - 0/, 'x^2').replace(/\(x [+-] 0\)/g, 'x').replace(/ \+ 0(?![\d{,])/g, '').replace(/ - 0(?![\d{,])/g, '');
if (fam === 0) {
return this._xa([this._xcanon(a, al, be), this._XCANON, null, 'canonique'], '1A1', 3, 'Forme canonique d\'un trinôme',
"Écrire un trinôme sous la forme $a(x - \\alpha)^2 + \\beta$",
`Quelle est la forme canonique de $f(x) = ${fx}$ ?`,
`$f(x) = ${this._1re_canon(a, al, be)}$`,
[`$f(x) = ${this._1re_canon(a, -al, be)}$`, `$f(x) = ${this._1re_canon(a, al, -be)}$`, `$f(x) = ${this._1re_canon(a, -al, c)}$`, `$f(x) = ${this._1re_canon(a, al, be + a)}$`, `$f(x) = ${this._1re_canon(-a, al, be)}$`],
"Mets $a$ en facteur dans les termes en $x$, puis complète le carré : $x^2 + kx = \\left(x + \\frac{k}{2}\\right)^2 - \\frac{k^2}{4}$.",
`Ici $a = ${a}$ et $b = ${b}$.`,
`${sol} Donc $f(x) = ${this._1re_canon(a, al, be)}$.`
);
}
if (fam === 1) {
return this.makeMcq('1A1', 3, 'Sommet d\'une parabole (pour aller plus loin)',
"Déterminer le sommet $S(\\alpha ; \\beta)$ de la parabole",
`*Pour aller plus loin.* Quelles sont les coordonnées du sommet $S$ de la parabole d'équation $y = ${fx}$ ?`,
`$S(${al} ; ${be})$`,
[`$S(${-al} ; ${be})$`, `$S(${al} ; ${c})$`, `$S(${be} ; ${al})$`, `$S(${-al} ; ${-be})$`, `$S(${al} ; ${-be})$`],
"Écris $f(x)$ sous forme canonique : mets $a$ en facteur dans les termes en $x$, puis complète le carré pour obtenir $a(x - \\alpha)^2 + \\beta$. Le sommet de la parabole est alors $S(\\alpha ; \\beta)$.",
al === 0
? "Ici, il n'y a pas de terme en $x$ : $f(x)$ s'écrit déjà sous la forme $a(x - \\alpha)^2 + \\beta$. Repère $\\alpha$ et $\\beta$."
: `Ici, $f(x) = ${a === 1 ? '' : a === -1 ? '-' : a}\\left(${inner}\\right)${c === 0 ? '' : ' ' + this.formatSign(c)}$ : écris $${inner}$ sous la forme $(x - \\alpha)^2 - \\alpha^2$.`,
`${sol} Le sommet est $S(${al} ; ${be})$.`
);
}
const typ = a > 0 ? 'minimum' : 'maximum';
const other = a > 0 ? 'maximum' : 'minimum';
return this.makeMcq('1A1', 3, 'Extremum d\'une fonction polynôme du second degré',
"Relier signe de $a$ et extremum",
`Soit $f(x) = ${fx}$ définie sur $\\mathbb{R}$. Quelle affirmation est exacte ?`,
`$f$ admet un ${typ} égal à $${be}$, atteint en $x = ${al}$`,
[`$f$ admet un ${other} égal à $${be}$, atteint en $x = ${al}$`, `$f$ admet un ${typ} égal à $${al}$, atteint en $x = ${be}$`, `$f$ admet un ${typ} égal à $${c}$, atteint en $x = 0$`, `$f$ admet un ${typ} égal à $${be}$, atteint en $x = ${-al}$`],
"Écris la forme canonique $a(x - \\alpha)^2 + \\beta$ : l'extremum vaut $\\beta$, atteint en $\\alpha$.",
`Le coefficient $a = ${a}$ est ${a > 0 ? 'positif : $f$ est décroissante puis croissante' : 'négatif : $f$ est croissante puis décroissante'}.`,
`${sol} Comme $a ${a > 0 ? '> 0' : '< 0'}$, $f$ admet un ${typ} égal à $${be}$, atteint en $x = ${al}$.`
);
}
const fam = this.randInt(0, 2);
if (fam === 0) {
const a = this.randChoice([1, -1, 2, -2, 3]);
const r1 = this.randInt(-6, 4);
const r2 = r1 + this.randInt(1, 6);
const ops = [['>', false, true], ['<', false, false], ['\\ge', true, true], ['\\le', true, false]];
const [op, closed, wantPos] = this.randChoice(ops);
const outside = (a > 0) === wantPos;
const ext = `$S = ${this._1re_iv(null, r1, false, closed)} \\cup ${this._1re_iv(r2, null, closed, false)}$`;
const inn = `$S = ${this._1re_iv(r1, r2, closed, closed)}$`;
const extO = `$S = ${this._1re_iv(null, r1, false, !closed)} \\cup ${this._1re_iv(r2, null, !closed, false)}$`;
const innO = `$S = ${this._1re_iv(r1, r2, !closed, !closed)}$`;
const ans = outside ? ext : inn;
const B = -a * (r1 + r2);
const C = a * r1 * r2;
return this.makeMcq('1A1', 4, 'Inéquation du second degré',
"Résoudre une inéquation à l'aide du signe d'un trinôme",
`Résoudre dans $\\mathbb{R}$ l'inéquation : $${P(a, B, C)} ${op} 0$.`,
ans, [outside ? inn : ext, outside ? innO : extO, outside ? extO : innO, `$S = ${this._1re_iv(-r2, -r1, closed, closed)}$`],
"Cherche les racines du trinôme, puis applique la règle : signe de $a$ à l'extérieur des racines.",
`Les racines sont $${r1}$ et $${r2}$ ; ici $a = ${a}$.`,
`$\\Delta = ${B * B - 4 * a * C} > 0$ et les racines sont $x_1 = ${r1}$, $x_2 = ${r2}$. Le trinôme est du signe de $a = ${a}$ à l'extérieur des racines et du signe contraire entre elles. On cherche où il est ${wantPos ? 'positif' : 'négatif'} (${closed ? 'au sens large, racines incluses' : 'strictement, racines exclues'}) : ${ans}.`
);
}
if (fam === 1) {
const a = this.randInt(1, 4);
const t = this.randInt(1, 4);
const c = a * t * t;
const m = 2 * a * t;
return this._xa([`(${-m};${m})`, 'Saisir les deux valeurs de $m$ dans l\'ordre croissant : (m1 ; m2).'], '1A1', 4, 'Trinôme à paramètre',
"Traduire « une unique solution » par $\\Delta = 0$",
`Pour quelles valeurs du réel $m$ l'équation $${this.coefStr(a, 'x^2')} + mx + ${c} = 0$ admet-elle une unique solution ?`,
`$m = ${-m}$ ou $m = ${m}$`,
[`$m = ${m}$ uniquement`, `$m = ${-2 * t}$ ou $m = ${2 * t}$`, `$m = ${-4 * a * c}$ ou $m = ${4 * a * c}$`, `$m = ${-t}$ ou $m = ${t}$`],
"L'équation admet une unique solution si et seulement si $\\Delta = 0$.",
`$\\Delta = m^2 - 4 \\times ${a} \\times ${c} = m^2 - ${4 * a * c}$.`,
`$\\Delta = m^2 - ${4 * a * c} = 0 \\iff m^2 = ${m * m} \\iff m = ${-m}$ ou $m = ${m}$.`
);
}
const r1 = this.randNonZero(-6, 6);
let r2;
do { r2 = this.randNonZero(-7, 7); } while (r2 === r1);
const B = -(r1 + r2);
const C = r1 * r2;
return this.makeMcq('1A1', 4, 'Somme et produit des racines',
"Utiliser le produit des racines $x_1 x_2 = \\frac{c}{a}$",
`On sait que $${r1}$ est une racine du trinôme $P(x) = ${P(1, B, C)}$. Quelle est l'autre racine ?`,
`$x_2 = ${r2}$`,
[`$x_2 = ${-r2}$`, `$x_2 = ${-r1}$`, `$x_2 = ${C}$`, `$x_2 = ${r2 + 1}$`],
"Pour un trinôme $x^2 + bx + c$ (coefficient dominant $1$) ayant deux racines, leur produit vaut $c$ et leur somme $-b$.",
`Ici le produit des racines vaut $${C}$ et l'une d'elles est $${r1}$.`,
`$x_1 x_2 = \\frac{c}{a} = ${C}$, donc $x_2 = ${C} \\div ${this.paren(r1)} = ${r2}$. Vérification : $x_1 + x_2 = ${r1 + r2} = -\\frac{b}{a}$.`
);
}
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'1A1': { 1: ['_x1A1rac', '_x1A1gsom', '_x1A1grac'], 2: ['_x1A1fac', '_x1A1inc', '_x1A1gcan', '_x1A1gfac'], 3: ['_x1A1det', '_x1A1sgn', '_x1A1cp', '_x1A1geq', '_x1A1gdel'], 4: ['_x1A1evid', '_x1A1sp', '_x1A1cp', '_x1A1gine', '_x1A1gdro'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const poly = (...c) => G.formatPoly(c);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1A1() {
const a = rnd(1, 4), b = rnd(-7, 7, [0]), c = rnd(1, 6), B = b * b, P = 4 * a * c, D = B + P;
if (B === P) return this.erreur_1A1();
const f = rnd(1, 3), carre = f === 2 && b < 0 && rnd(0, 1) === 1;
const juste = `$\\Delta = ${par(b)}^2 - 4 \\times ${a} \\times (-${c})$`;
const pourquoi = carre ? `$(${b})^2 = ${B}$ : le carré d'un nombre n'est jamais négatif.`
: f === 1 ? 'La formule est $\\Delta = b^2 - 4ac$, avec un signe moins devant $4ac$.'
: f === 2 ? `$-4 \\times ${a} \\times (-${c}) = +${P}$ : le produit de deux nombres négatifs est positif.` : `Soustraire un nombre négatif, c'est ajouter son opposé : $${B} - (-${P}) = ${B} + ${P}$.`;
return {
type: 'relations', sujet: 'calculer un discriminant', intro: `${nom()} calcule le discriminant de $${poly(a, b, -c)}$.`, fausse: f, v: { '\\Delta': D },
lignes: carre ? [juste, `$\\Delta = -${B} + ${P}$`, `$\\Delta = ${P - B}$`]
: [f === 1 ? `$\\Delta = ${par(b)}^2 + 4 \\times ${a} \\times (-${c})$` : juste, `$\\Delta = ${B} - ${f === 3 ? `(-${P})` : P}$`, `$\\Delta = ${B - P}$`],
pourquoi,
correction: `$\\Delta = ${B} + ${P} = ${D}$.`,
demande: 'Combien vaut $\\Delta$ ?', reponse: D, cible: '\\Delta',
indice: 'Contrôle chaque signe : celui de la formule, celui du carré, puis celui de $c$.', indice2: 'Quand $a$ et $c$ sont de signes contraires, quel est le signe de $\\Delta$ ?'
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const p = (n) => (n < 0 ? `(${n})` : `${n}`);
const sg = (n) => (n < 0 ? `- ${-n}` : `+ ${n}`);
const comparer = (o) => ({
type: 'exact', title: 'Comparer deux méthodes', skill: 'Choisir une méthode adaptée',
statement: `${o.sujet} Léa et Tom trouvent le même résultat par deux méthodes justes.\n\n**Méthode de Léa.** ${o.lea}\n\n**Méthode de Tom.** ${o.tom}\n\n**Quel nombre se cache derrière $\\square$ ?**${o.format ? `\n\n*${o.format}*` : ''}`,
answer: o.answer, hint1: o.indice1, hint2: o.indice2,
solution: `${o.solution}\n\n**Quelle méthode choisir ?** ${o.choix}`
});
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
methode_1A1(tier) {
if (tier > 3) return null;
const u = pick([-1, 2]), v = rnd(2, 9, [u]) * (tier === 3 ? pick([1, -1]) : 1), S = u + v, P = u * v;
if (S === 0) return this.methode_1A1(tier);
const co = Math.abs(S) === 1 ? '' : Math.abs(S);
return comparer({
sujet: `On cherche les racines de $f(x) = x^2 ${S > 0 ? '-' : '+'} ${co}x ${sg(P)}$.`,
lea: `Elle calcule le discriminant, $\\Delta = ${S * S - 4 * P}$, puis les deux racines avec les formules.`,
tom: `Il remarque que $f(${u}) = 0$. Le produit des racines est égal à $${P}$, donc l'autre racine est $\\square$.`,
answer: String(v), indice1: 'Quand un trinôme $ax^2 + bx + c$ a deux racines, leur produit est égal à $\\frac{c}{a}$.', indice2: `Quel nombre, multiplié par $${u}$, donne $${P}$ ?`,
solution: `$${p(u)} \\times ${p(v)} = ${P}$, donc l'autre racine est $${v}$. On contrôle avec la somme des racines : $${u} ${sg(v)} = ${S}$, l'opposé du coefficient de $x$.`,
choix: 'On teste d\'abord $1$, $-1$ et $2$ : si l\'un d\'eux est racine, le produit donne l\'autre sans discriminant. Sinon, le discriminant marche toujours, et il dit aussi s\'il n\'y a pas de racine.'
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
const poly = G.atelier.poly;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const repere = G.atelierFigures.repere;
const fig = G.atelierFigures.fig;
const polygone = G.atelierFigures.polygone;
const plan = G.atelierFigures.plan;
const nom = G.atelierFigures.nom;
const cote = G.atelierFigures.cote;
const signes = G.atelierTableaux.signes;
const lin = (r) => (r === 0 ? 'x' : `(x ${plus(-r)})`), linT = (r) => lin(r).replace(/ /g, '');
const co = (a) => (a === 1 ? '' : a === -1 ? '-' : nb(a));
const fac = (a, u, v) => (u === v ? `${co(a)}${lin(u)}^2` : `${co(a)}${v === 0 ? lin(v) + lin(u) : lin(u) + lin(v)}`);
const can = (a, al, be) => `${co(a)}${lin(al)}^2${be ? ` ${plus(be)}` : ''}`;
const facT = (a, u, v) => fac(a, u, v).replace(/ /g, ''), canT = (a, al, be) => can(a, al, be).replace(/ /g, '');
const cadre = (a, al, be) => { const c = a * al * al + be; return a > 0 ? [Math.min(-1, be - 1), Math.max(1, c + 1, be + 3)] : [Math.min(-1, c - 1, be - 3), Math.max(1, be + 1)]; };
const parab = (a, al, be) => {
const f = (x) => a * (x - al) * (x - al) + be;
return repere({
x: [Math.min(-1, al - 3), Math.max(1, al + 3)], y: cadre(a, al, be), pasX: 1, pasY: 1, courbes: [{ f, nom: 'f' }],
dit: `Parabole passant par les points (${al} ; ${be}), (${al - 1} ; ${f(al - 1)}) et (${al + 1} ; ${f(al + 1)}).`.replace(/-/g, '−')
});
};
const nom0 = () => prenom().nom;
const tri = (s) => {
const m = s.match(/(-?\d*)x\^2(?: ([+-]) (\d*)x(?![\^\w]))?(?: ([+-]) (\d+)(?!\d*x))?/), n = (t) => (t === '' ? 1 : t === '-' ? -1 : Number(t));
return m ? [n(m[1]), m[2] ? Number(m[2] + n(m[3])) : 0, m[4] ? Number(m[4] + m[5]) : 0] : [1, 0, 0];
};
const couple = (t) => (String(t).match(/-?\d+(?:\/\d+)?/g) || []);
const val = (t) => { const [n, d] = String(t).split('/').map(Number); return n / (d || 1); };
const opp = (t) => (Number(t) === 0 ? '0' : t[0] === '-' ? t.slice(1) : `-${t}`);
const cpl = (u, v) => (val(u) < val(v) ? `(${u};${v})` : `(${v};${u})`);
const lire = (s) => { const [al, be, , y] = (s.match(/passant par les points ([^"]*)/) || ['', ''])[1].replace(/−/g, '-').match(/-?\d+/g).map(Number); return [y - be, al, be]; };
const lireCan = (t) => { const m = t.replace(/\\left|\\right/g, '').match(/= (-?\d*)(?:\(x ([+-]) (\d+)\)|x)\^2(?: ([+-]) (\d+))?/); return m && [m[1] === '' ? 1 : m[1] === '-' ? -1 : Number(m[1]), m[2] ? -Number(m[2] + m[3]) : 0, m[4] ? Number(m[4] + m[5]) : 0]; };
const lireIv = (t) => ({ u: /cup|∪/.test(t), n: (t.replace(/[+-]?\\infty/g, '').match(/-?\d+/g) || []).map(Number), f: /\[-?\d|\d\]/.test(t) });
const msgIv = (t, bon) => {
const x = lireIv(t), y = lireIv(bon);
if (x.n.length !== y.n.length) return 'Une seule borne ne peut pas convenir : le signe change à chacune des deux racines.';
if (x.n.some((n, i) => n !== y.n[i])) return 'Les bornes ne sont pas les racines. Remplace $x$ par ces nombres dans le trinôme : obtient-on $0$ ?';
if (x.u !== y.u) return 'Teste un nombre situé entre les deux racines : l\'inégalité est-elle vérifiée ? Pense aussi au signe de $a$.';
return 'Regarde les crochets : pour les racines, le trinôme vaut $0$. L\'inégalité de l\'énoncé accepte-t-elle $0$ ?';
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_1A1(q, o) {
const s = q.statement, T = q.options || [], bon = T[q.correctIndex], faux = T.filter((t) => t !== bon);
switch (q.title) {
case 'Calcul du discriminant': {
const [a, b, c] = tri(s), D = (n, m) => ({ a: bon ? `$\\Delta = ${n}$` : String(n), m });
return [
D(b * b + 4 * a * c, 'Revois le signe du terme $-4ac$. Compte les facteurs négatifs, sans oublier celui de la formule.'),
D(-b * b - 4 * a * c, 'Tu as mis un signe moins devant le carré de $b$. Le carré d\'un nombre n\'est jamais négatif.'),
D(b - 4 * a * c, 'As-tu mis $b$ au carré ? La formule du discriminant commence par $b^2$.'),
D(b * b - 2 * a * c, 'Tu as multiplié $ac$ par $2$. Relis la formule du discriminant.'),
D(4 * a * c - b * b, 'Tu as calculé $4ac - b^2$ : la soustraction est dans l\'autre sens.'),
D(b * b, 'C\'est seulement $b^2$. Il reste à soustraire $4ac$.'),
D(b * b - a * c, 'As-tu multiplié $ac$ par $4$ ? Relis la formule du discriminant.'),
...(bon ? [{ a: /./, m: 'Refais le calcul en deux temps : $b^2$, puis $4ac$ avec son signe. Contrôle ensuite la soustraction.' }] : [])
];
}
case 'Nombre de solutions d\'une équation du second degré':
return [
{ a: bon ? /^Deux/ : '2', m: 'Il y aurait deux solutions si $\\Delta$ était strictement positif. Refais le calcul de $b^2 - 4ac$, en gardant les signes.' },
{ a: bon ? /^Une seule/ : '1', m: 'Une seule solution demande $\\Delta = 0$ exactement. Refais le calcul de $b^2 - 4ac$, en gardant les signes.' },
{ a: bon ? /^Aucune/ : '0', m: 'Il n\'y aurait aucune solution si $\\Delta$ était strictement négatif. Refais le calcul de $b^2 - 4ac$, en gardant les signes.' },
{ a: bon ? /infinité/ : '3', m: 'Une parabole coupe l\'axe des abscisses en deux points au plus : il n\'y a jamais plus de deux solutions.' }
];
case 'Racines lues sur la forme factorisée': {
const [u, v] = couple(q.answer), k = [...s.matchAll(/\((\d*)x ([+-]) (\d+)\)/g)].map((m) => String(-Number(m[2] + m[3])));
const F = [{ a: v === undefined ? opp(u) : cpl(opp(u), opp(v)), m: 'Regarde les signes : une parenthèse $(x + 5)$ s\'annule pour $x = -5$, et $(x - 5)$ pour $x = 5$.' }];
if (/\(\d+x/.test(s)) F.push({ a: k.length > 1 ? cpl(k[0], k[1]) : cpl('0', k[0] || '1'), m: 'As-tu terminé la résolution pour le facteur où $x$ est multiplié par un nombre ? Il reste une division à faire.' });
return F;
}
case 'Lire le sommet d\'une parabole': {
const [a, al, be] = lire(s);
return [{ a: [`(${al - 1};${a + be})`, `(${al + 1};${a + be})`], m: 'Ce point est bien sur la parabole, mais la courbe n\'y change pas de sens. Cherche le point le plus haut ou le plus bas.' }];
}
case 'Lire les racines sur une parabole': {
const [, al, be] = lire(s);
return [
{ a: `(${al};${be})`, m: 'Ce sont les coordonnées du sommet. Les racines sont les abscisses des points situés sur l\'axe des abscisses.' },
{ a: String(al), m: 'C\'est l\'abscisse du sommet. Une racine est l\'abscisse d\'un point situé sur l\'axe des abscisses.' },
{ a: 'aucune', m: 'Suis l\'axe des abscisses de gauche à droite : la parabole le touche-t-elle quelque part ?' }
];
}
case 'Comparer deux méthodes': {
const [, b, c] = tri(s), u = Number((s.match(/f\((-?\d+)\) = 0/) || [])[1]);
return [
{ a: String(u), m: 'C\'est la racine déjà trouvée. On cherche l\'autre.' },
{ a: String(c), m: `C'est le produit des deux racines. L'une d'elles est $${u}$ : quel est l'autre facteur ?` },
{ a: String(b - u), m: 'Tu as utilisé $b$ comme somme des racines. La somme est $-\\frac{b}{a}$, avec un signe moins.' },
{ a: String(c - u), m: 'Tu as soustrait. Dans un produit, on trouve un facteur en divisant par l\'autre.' }
];
}
case 'Factoriser un trinôme': {
const [a, b, c] = tri(s), d = Math.sqrt(b * b - 4 * a * c), u = (-b - d) / (2 * a), v = (-b + d) / (2 * a);
if (!Number.isInteger(u) || !Number.isInteger(v)) return [];
return [
...(u === -v ? [] : [{ a: facT(a, -u, -v), m: 'Regarde les signes : si $r$ est une racine, le facteur est $(x - r)$.' }]),
...(a === 1 ? [] : [{ a: facT(1, u, v), m: 'Développe ta réponse et compare le coefficient de $x^2$ avec celui de l\'énoncé.' }]),
...(a === 1 || u === -v ? [] : [{ a: facT(1, -u, -v), m: 'Développe ta réponse et compare-la à l\'énoncé : regarde le coefficient de $x^2$, puis les signes.' }])
];
}
case 'Équation du second degré incomplète': {
const [u, v] = couple(q.answer), car = s.match(/\^2 = (-?\d+)/), [a, b, c] = tri(s), F = [];
if (car) { if (v !== undefined) F.push({ a: cpl(opp(u), opp(v)), m: 'Regarde les signes : $x + 3 = 5$ donne $x = 2$, et non $x = 8$.' }, { a: [u, v], m: 'Deux nombres ont le même carré : un positif et un négatif. Étudie les deux cas.' }); }
else if (b) F.push({ a: cpl('0', opp(u === '0' ? v : u)), m: 'Une solution n\'annule pas son facteur. Résous l\'équation du premier degré, en faisant attention au signe.' }, { a: u === '0' ? v : u, m: 'As-tu divisé par $x$ ? On n\'en a pas le droit si $x$ peut être nul. Mets plutôt $x$ en facteur.' });
else if (v !== undefined) F.push({ a: v, m: 'Deux nombres ont le même carré : pense aussi aux nombres négatifs.' }, { a: [cpl(String(-c), String(c)), cpl(String(-c / a), String(c / a))], m: 'Tu as trouvé $x^2$. Il reste à chercher les nombres qui ont ce carré.' });
else { const k = Math.sqrt(Math.abs(c / a)); if (Number.isInteger(k)) F.push({ a: [`(${-k};${k})`, String(k)], m: 'Remplace $x$ par ta valeur dans l\'équation : son carré est positif, obtient-on bien $0$ ?' }); }
F.push({ a: 'aucune', m: 'Une équation sans solution demanderait qu\'un carré soit négatif. Est-ce le cas ici ?' });
return F;
}
case 'Résolution d\'une équation du second degré': {
if (bon) return [
{ a: /emptyset/, m: 'L\'équation n\'a aucune solution seulement si $\\Delta < 0$. Refais le calcul de $\\Delta$.' },
{ a: /mathbb/, m: 'Remplace $x$ par $0$, puis par $10$ : l\'égalité est-elle vraie à chaque fois ?' },
{ a: /;/, m: 'Calcule $\\Delta$ : son signe donne le nombre de solutions. Puis remplace $x$ par l\'une de tes valeurs : obtient-on $0$ ?' },
{ a: /./, m: 'Calcule $\\Delta$ : son signe donne le nombre de solutions. Puis remplace $x$ par ta valeur : obtient-on $0$ ?' }
];
const [a, b, c] = tri(s), d = Math.sqrt(b * b - 4 * a * c), [u, v] = couple(q.answer);
return [
{ a: cpl(opp(u), opp(v)), m: 'Les formules commencent par $-b$ : vérifie le signe que tu as pris.' },
{ a: cpl(String(-b - d), String(-b + d)), m: 'Tu as calculé $-b - \\sqrt{\\Delta}$ et $-b + \\sqrt{\\Delta}$. Il reste à diviser par $2a$.' },
...(Math.abs(a) === 1 ? [] : [{ a: cpl(rep(-b - d, 2), rep(-b + d, 2)), m: 'Tu as divisé par $2$. Dans la formule, on divise par $2a$.' }])
];
}
case 'Forme canonique lue sur une parabole': {
const [a, al, be] = lire(s);
return [
...(al ? [{ a: canT(a, -al, be), m: 'Regarde le signe dans la parenthèse : le carré doit s\'annuler à l\'abscisse du sommet.' }] : []),
...(a === 1 ? [] : [{ a: [canT(1, al, be), canT(-a, al, be)], m: 'Le sommet est le bon, mais remplace $x$ par l\'abscisse de $A$ : obtiens-tu son ordonnée ?' }])
];
}
case 'Forme factorisée lue sur une parabole': {
const [a, al, be] = lire(s), d = Math.sqrt(-be / a), [u, v] = [al - d, al + d];
return [
...(al ? [{ a: facT(a, -u, -v), m: 'Regarde les signes : si $r$ est une racine, le facteur est $(x - r)$.' }] : []),
...(a === 1 ? [] : [{ a: [facT(1, u, v), facT(-a, u, v)], m: 'Les racines sont les bonnes, mais ta courbe ne passe pas par le troisième point. Remplace $x$ par son abscisse.' }])
];
}
case 'Corriger l\'erreur : calculer un discriminant': {
const [a, b, c] = tri(s), L = [...s.matchAll(/\\Delta = (-?\d+)\$/g)].pop();
return [
...(L ? [{ a: L[1], m: 'C\'est le résultat du travail présenté, qui contient une erreur. Refais le calcul depuis la formule.' }] : []),
{ a: String(-b * b - 4 * a * c), m: 'Tu as mis un signe moins devant le carré de $b$. Le carré d\'un nombre n\'est jamais négatif.' },
{ a: String(b * b), m: 'C\'est seulement $b^2$. Il manque le terme $-4ac$.' }
];
}
case 'Trouver l\'erreur : calculer un discriminant': return [{ a: ['1', '2', '3'], m: 'Refais le calcul de cette ligne, avec $a$, $b$ et $c$ munis de leur signe. On cherche la première ligne qui n\'est pas juste.' }];
case 'Extremum d\'une fonction polynôme du second degré': {
const [a, b, c] = tri(s), al = -b / (2 * a), be = c - a * al * al;
return faux.map((t) => {
const [v, x] = (t.match(/-?\d+/g) || []).map(Number);
if (/maximum/.test(t) !== a < 0) return { a: t, m: 'Regarde le signe de $a$ : la parabole est-elle tournée vers le haut ou vers le bas ?' };
if (x === 0 && v === c && al) return { a: t, m: 'Tu as pris l\'image de $0$. L\'extremum est atteint en $\\alpha = -\\frac{b}{2a}$.' };
if (x === -al && v === be) return { a: t, m: 'Regarde le signe de $\\alpha$ : dans $a(x - \\alpha)^2 + \\beta$, le carré s\'annule pour $x = \\alpha$.' };
return { a: t, m: 'Calcule l\'image du nombre où tu places l\'extremum : trouves-tu la valeur annoncée ? N\'as-tu pas échangé les deux nombres ?' };
});
}
case 'Forme canonique d\'un trinôme': case 'Associer une parabole à son équation': {
const lu = /ssocier/.test(q.title), [A, b, c] = lu ? [0, 0, 0] : tri(s), [a, al, be] = lu ? lire(s) : [A, -b / (2 * A), c - b * b / (4 * A)];
if (!bon) return al === 0 ? [{ a: canT(a, 0, -be), m: 'Compare la constante de ta réponse avec celle de l\'énoncé, signe compris. Ici, il n\'y a pas de carré à compléter.' }] : [
{ a: canT(a, -al, be), m: 'Développe le carré de ta réponse : retrouves-tu le bon signe pour le terme en $x$ ?' },
...(Math.abs(a) === 1 ? [] : [{ a: canT(a, al, c - al * al), m: 'Le nombre retiré pour compléter le carré est dans le crochet : il est multiplié par $a$, lui aussi.' }]),
{ a: canT(a, al, c + a * al * al), m: 'En complétant le carré, on ajoute un nombre de trop : il faut le **retirer** ensuite. Vérifie en développant.' },
{ a: canT(a, al, c), m: 'Développe ta réponse : le carré apporte un nombre en plus. Il faut le compenser.' }
];
return faux.map((t) => {
const [u, x, y] = lireCan(t) || [];
if (Math.sign(u) !== Math.sign(a)) return { a: t, m: lu ? 'Le signe devant le carré dit si la parabole est tournée vers le haut ou vers le bas.' : 'Le coefficient devant le carré est celui de $x^2$ dans l\'énoncé.' };
if (x !== al) return { a: t, m: lu ? 'Avec cette expression, pour quelle valeur de $x$ le carré est-il nul ? Compare avec l\'abscisse du sommet.' : 'Développe le carré : retrouves-tu le terme en $x$ de l\'énoncé, avec son signe ?' };
if (y !== be) return { a: t, m: lu ? 'Avec cette expression, quelle est l\'ordonnée du sommet ? Compare avec la figure.' : 'Développe cette expression : retrouves-tu la constante de l\'énoncé ?' };
return { a: t, m: 'Le sommet est le bon. Compare maintenant un autre point de la courbe avec la valeur calculée.' };
});
}
case 'Trinôme connaissant ses racines': {
const [, u, v] = (s.match(/s'annule en \$(-?\d+)\$ et en \$(-?\d+)\$/) || []).map(Number), [a] = tri(String(q.answer));
return [
...(a === 1 ? [] : [{ a: o.polynome([1, -u - v, u * v]), m: 'Cette fonction s\'annule bien aux deux nombres donnés. Vérifie maintenant la dernière condition de l\'énoncé.' }]),
{ a: o.polynome([a, a * (u + v), a * u * v]), m: `Remplace $x$ par $${u}$ dans ta réponse : obtient-on $0$ ? Une racine $r$ donne le facteur $(x - r)$.` },
...(a === 1 ? [] : [{ a: o.polynome([a, -u - v, u * v]), m: 'Le coefficient $a$ multiplie les trois termes, pas seulement $x^2$.' }])
];
}
case 'Signe d\'un trinôme sous forme factorisée': { const [u, v] = couple(q.answer); return [{ a: cpl(opp(u), opp(v)), m: 'Regarde les signes : une parenthèse $(x + 5)$ s\'annule pour $x = -5$.' }]; }
case 'Signe du discriminant lu sur une parabole':
return [
{ a: /Delta > /, m: 'Avec $\\Delta > 0$, la parabole couperait l\'axe des abscisses en deux points. Compte les points communs sur la figure.' },
{ a: /Delta = 0/, m: 'Avec $\\Delta = 0$, la parabole toucherait l\'axe des abscisses en un seul point, son sommet. Regarde où est le sommet.' },
{ a: /Delta < /, m: 'Avec $\\Delta < 0$, la parabole ne rencontrerait pas l\'axe des abscisses. Suis cet axe sur la figure.' },
{ a: /./, m: 'La figure montre combien de fois la parabole rencontre l\'axe des abscisses. C\'est le nombre de racines, donc le signe de $\\Delta$.' }
];
case 'Contraposée d\'une implication': {
const [, P, Q] = s.match(/« si (.*?), alors (.*?) » \?/) || ['', '§', '§'];
return faux.map((t) => ({
a: t, m: t.startsWith(`Si ${Q}, alors ${P}`) ? 'C\'est la réciproque : tu as échangé les deux parties sans les nier. Elle n\'est pas équivalente à l\'implication.'
: t.startsWith(`Si ${P},`) ? 'L\'hypothèse est restée la même. Dans la contraposée, on part de la négation de la conclusion.'
: t.endsWith(`alors ${P}.`) ? 'Une seule des deux parties est niée. Il faut nier l\'hypothèse et la conclusion.'
: 'Tu as nié les deux parties sans les échanger. Dans la contraposée, la négation de la conclusion vient en premier.'
}));
}
case 'Sommet d\'une parabole (pour aller plus loin)': {
const [a, b, c] = tri(s), al = -b / (2 * a), f = (x) => a * x * x + b * x + c;
if (!bon) return al ? [{ a: `(${-al};${f(-al)})`, m: 'Le calcul de l\'image est juste, mais l\'abscisse du sommet est $-\\frac{b}{2a}$ : revois son signe.' }] : [];
return faux.map((t) => {
const [u, v] = (t.match(/-?\d+/g) || []).map(Number);
if (f(u) !== v) return { a: t, m: 'Remplace $x$ par l\'abscisse de ce point dans l\'équation : trouves-tu son ordonnée ?' };
return { a: t, m: 'Ce point est sur la parabole, mais l\'abscisse du sommet est $-\\frac{b}{2a}$.' };
});
}
case 'Somme et produit des racines': {
const [, b, c] = tri(s), u = Number((s.match(/\$(-?\d+)\$ est une racine/) || [])[1]), v = -b - u, D = (n, m) => ({ a: bon ? `$x_2 = ${n}$` : String(n), m });
return [
D(c, `C'est le produit des deux racines. L'une d'elles est $${u}$ : quel est l'autre facteur ?`),
D(-v, 'Regarde le signe : le produit des racines doit être égal à $c$. Est-ce le cas ?'),
D(-u, 'Deux racines ne sont opposées que si leur somme est nulle, donc si $b = 0$. Utilise plutôt le produit.'),
D(b - u, 'Tu as pris $b$ pour la somme des racines. C\'est $-b$ quand $a = 1$.'),
D(c - u, 'Tu as soustrait. Dans un produit, on trouve un facteur en divisant par l\'autre.'),
...(bon ? [D(v + 1, 'Multiplie ce nombre par la racine connue : obtient-on $c$ ?')] : [])
];
}
case 'Deux nombres de somme et produit donnés': { const [u, v] = couple(q.answer); return [{ a: cpl(opp(u), opp(v)), m: 'Le produit convient, mais calcule la somme. L\'équation à résoudre est $x^2 - sx + p = 0$, avec un signe moins devant $s$.' }]; }
case 'Inéquation du second degré': case 'Signe d\'un trinôme et inéquation': {
if (bon) return faux.map((t) => ({ a: t, m: msgIv(t, bon) }));
const [a, b, c] = tri(s), d = Math.sqrt(b * b - 4 * a * c), [u, v] = [(-b - d) / (2 * a), (-b + d) / (2 * a)].sort((x, y) => x - y);
const large = /\\ge|\\le/.test(s), pos = />|\\ge/.test(s), un = (g) => (g ? `]-∞;${u}]∪[${v};+∞[` : `]-∞;${u}[∪]${v};+∞[`), dans = (g) => (g ? `[${u};${v}]` : `]${u};${v}[`), dehors = (a > 0) === pos;
return [
{ a: (dehors ? dans : un)(large), m: 'Teste un nombre situé entre les deux racines : l\'inégalité est-elle vérifiée ? Pense aussi au signe de $a$.' },
{ a: (dehors ? un : dans)(!large), m: 'Les racines sont les bonnes. Regarde les crochets : l\'inégalité de l\'énoncé accepte-t-elle la valeur $0$ ?' },
{ a: (dehors ? dans : un)(!large), m: 'Teste un nombre situé entre les deux racines, puis une racine : l\'inégalité est-elle vérifiée ?' },
{ a: dehors ? (large ? `]-∞;${-v}]∪[${-u};+∞[` : `]-∞;${-v}[∪]${-u};+∞[`) : large ? `[${-v};${-u}]` : `]${-v};${-u}[`, m: 'Les bornes ne sont pas les racines. Remplace $x$ par ces nombres dans le trinôme : obtient-on $0$ ?' }
];
}
case 'Inéquation résolue sur une parabole': return faux.map((t) => ({ a: t, m: lireIv(t).n.length === 1 ? 'Cet intervalle commence à l\'abscisse du sommet : c\'est utile pour les variations. Ici, on compare la courbe à l\'axe des abscisses.' : msgIv(t, bon) }));
case 'Raisonnement par contraposée':
if (/n\^2/.test(s)) return [
{ a: /^Si n est impair/, m: 'C\'est la réciproque : les deux parties sont échangées, mais pas niées.' },
{ a: /^Si n\^2 est pair/, m: 'Les deux parties sont niées, mais pas échangées.' },
{ a: /./, m: 'Une seule des deux parties est niée. Il faut nier l\'hypothèse et la conclusion.' }
];
return [
{ a: /ne permet pas/, m: 'Écris la contraposée : « si non B, alors non A ». Regarde ensuite si $T$ vérifie sa première partie.' },
{ a: /double|opposées/, m: 'La propriété ne parle pas de cela. On ne garde que ce qu\'elle affirme, ou ce qu\'affirme sa contraposée.' },
{ a: /aucune|> 0|a deux racines strict/, m: 'Cette phrase est l\'hypothèse de la propriété. Aucune implication donnée ne permet d\'arriver à elle.' },
{ a: /au moins|Il existe|pas deux/, m: 'Quelle est la première partie de la contraposée ? Vérifie si ce trinôme la remplit.' }
];
case 'Racine évidente': {
const [a, b, c] = tri(s), u = Number((s.match(/que \$(-?1)\$/) || [])[1]);
return [
{ a: rep(-c / u, a), m: 'Regarde le signe : le produit des deux racines doit être égal à $\\frac{c}{a}$.' },
...(Math.abs(a) === 1 ? [] : [{ a: String(c / u), m: 'As-tu divisé par $a$ ? Le produit des racines est $\\frac{c}{a}$, pas $c$.' }]),
{ a: rep(-b, a), m: 'C\'est la somme des deux racines. L\'une d\'elles est connue : il reste une étape.' },
...(Math.abs(a) === 1 ? [] : [{ a: String(-c / u), m: 'Le produit des racines est $\\frac{c}{a}$, pas $c$. Revois aussi le signe.' }])
];
}
case 'Intersections d\'une parabole et d\'une droite': {
const [a, al, be] = lire(s), [u, v] = couple(q.answer).map(Number), f = (x) => a * (x - al) * (x - al) + be;
return u * v && f(u) !== f(v) ? [{ a: [`(${f(u)};${f(v)})`, `(${f(v)};${f(u)})`], m: 'Tu as donné les ordonnées des points communs. Les solutions sont leurs abscisses.' }] : [];
}
case 'Trinôme à paramètre': case 'Nombre de solutions selon un paramètre': {
const m = s.match(/(\d*)x\^2 [+-] mx \+ (\d+)/) || [0, 1, 4], n = 4 * (Number(m[1]) || 1) * m[2], r = Math.sqrt(n);
const M = { carre: 'Tu as trouvé la valeur de $m^2$. Il reste à chercher les nombres qui ont ce carré.', un: 'Deux nombres opposés ont le même carré : pense aux nombres négatifs.', autre: 'Remplace $m$ par cette valeur et calcule $\\Delta$ : trouves-tu $0$ ?' };
if (!bon) return [{ a: [`(${-n};${n})`, String(n)], m: M.carre }, { a: String(r), m: M.un }, { a: `(${-r / 2};${r / 2})`, m: M.autre }];
return faux.map((t) => { const v = (t.match(/-?\d+/g) || []).map(Number); return { a: t, m: v.some((x) => Math.abs(x) === n) ? M.carre : v.length === 1 && Math.abs(v[0]) === r ? M.un : M.autre }; });
}
case 'Racines et factorisation': return [{ a: /./, m: 'Développe ce produit : retrouves-tu le terme en $x$ et la constante de l\'énoncé, avec leurs signes ?' }];
case 'Équation avec une valeur absolue : disjonction des cas': return [
{ a: /-3 ; -2/, m: 'Certaines de ces valeurs sont racines dans un cas, sans vérifier la condition de ce cas. Remplace $x$ par chacune dans l\'équation de départ.' },
{ a: /./, m: 'Un nombre et son opposé ont le même carré et la même valeur absolue. Vérifie si l\'opposé de chaque solution convient aussi.' }
];
default: return [];
}
},
familles_1A1() {
return {
1: [
() => {
const [a, al, d] = cherche(() => [pick([1, 1, -1, 2, -2, 3]), rnd(-5, 5, [0]), rnd(1, 6)], ([, x, y]) => Math.abs(x) !== y), be = -a * d * d, [u, v] = [al - d, al + d];
const F = { dev: poly([a, -2 * a * al, a * u * v]), fac: fac(a, u, v), can: can(a, al, be) };
const [k, quoi, dit] = pick([
['dev', 'l\'image de $0$ par $f$', `quand $x = 0$, il ne reste que la constante : $f(0) = ${a * u * v}$`],
['dev', 'l\'ordonnée du point où la courbe coupe l\'axe des ordonnées', `l'ordonnée cherchée est l'image de $0$, donc la constante $${a * u * v}$`],
['fac', 'les solutions de l\'équation $f(x) = 0$', `en regardant quand chaque facteur est nul, on lit les solutions $${u}$ et $${v}$`],
['fac', 'les abscisses des points où la courbe coupe l\'axe des abscisses', `les abscisses cherchées sont les racines, $${u}$ et $${v}$`],
['can', `la plus ${a > 0 ? 'petite' : 'grande'} valeur de $f(x)$`, `le carré est nul pour $x = ${al}$, et la valeur cherchée est $${be}$`],
['can', 'l\'axe de symétrie de la parabole (pour aller plus loin)', `le sommet a pour abscisse $${al}$, donc l'axe a pour équation $x = ${al}$`]
]);
const M = { dev: 'Dans la forme développée, on ne lit que le signe de $a$ et l\'image de $0$. Le reste demande un calcul.', fac: 'La forme factorisée montre pour quelles valeurs de $x$ la fonction s\'annule. Est-ce la question posée ?', can: 'La forme canonique montre le sommet de la parabole. Est-ce la question posée ?' };
return qcm({
title: 'Choisir l\'écriture utile, sans calculer', skill: 'Choisir la forme adaptée à la question',
statement: `La même fonction $f$ s'écrit de trois façons :\n\n${melange(Object.values(F)).map((t) => `• $f(x) = ${t}$`).join('\n')}\n\nLaquelle permet de lire directement ${quoi} ?`,
bon: `$f(x) = ${F[k]}$`, faux: ['dev', 'fac', 'can'].filter((t) => t !== k).map((t) => [`$f(x) = ${F[t]}$`, M[t]]),
hint1: 'Que voit-on dans une somme de trois termes, dans un produit, dans un carré suivi d\'une constante ?', hint2: 'Essaie de répondre à la question avec chaque écriture. Une seule ne demande aucun calcul.',
solution: `On choisit la forme ${{ dev: 'développée', fac: 'factorisée', can: 'canonique' }[k]}, $${F[k]}$ : ${dit}.`
});
},
() => {
const [sa, sc] = [pick([1, -1]), pick([1, -1])];
const [a, al, be] = cherche(() => [sa * pick([1, 1, 2]), rnd(-3, 3), rnd(-4, 4)], ([x, y, z]) => { const c = x * y * y + z, [u, v] = cadre(x, y, z); return c * sc > 0 && Math.abs(c) <= 5 && v - u <= 8; }), t = (x, y) => `$a ${x > 0 ? '>' : '<'} 0$ et $c ${y > 0 ? '>' : '<'} 0$`;
return qcm({
title: 'Signes de a et de c lus sur une parabole', skill: 'Relier les coefficients à l\'allure de la parabole',
statement: `Voici la courbe d'une fonction $f(x) = ax^2 + bx + c$.${parab(a, al, be)}Quels sont les signes de $a$ et de $c$ ?`,
bon: t(sa, sc), faux: [
[t(-sa, sc), 'Regarde dans quel sens la parabole est tournée : vers le haut si $a > 0$, vers le bas si $a < 0$.'],
[t(sa, -sc), 'Le nombre $c$ est l\'image de $0$. Cherche le point de la courbe situé sur l\'axe des ordonnées.'],
[t(-sa, -sc), 'Le sens de la parabole donne le signe de $a$. Le point situé sur l\'axe des ordonnées donne $c$, car $f(0) = c$.']],
hint1: 'L\'un des deux signes se voit au sens de la parabole. L\'autre se lit sur l\'axe des ordonnées.', hint2: 'Calcule $f(0)$ : quel coefficient trouve-t-on ?',
solution: `La parabole est tournée vers le ${sa > 0 ? 'haut' : 'bas'}, donc $a ${sa > 0 ? '>' : '<'} 0$.\n\nOn a $f(0) = c$ : c'est l'ordonnée du point de la courbe situé sur l'axe des ordonnées. On lit $c = ${a * al * al + be}$, donc $c ${sc > 0 ? '>' : '<'} 0$.`
});
},
() => {
const som = pick([true, false]), [a, b, c] = cherche(() => [pick([1, 2, 3, 4, 5, -2, -3]), rnd(-9, 9, [0]), rnd(-9, 9, [0])], ([x, y, z]) => { const d = y * y - 4 * x * z; return d > 0 && !Number.isInteger(Math.sqrt(d)) && new Set([y / x, z / x, y, z].map(Math.abs)).size === (Math.abs(x) === 1 ? 2 : 4) && ![-y, z].includes(x * x); });
const [n, p] = som ? [-b, c] : [c, -b];
return exo({
title: 'Somme ou produit des racines, sans les calculer', skill: 'Utiliser la somme et le produit des racines',
statement: `Le trinôme $${poly([a, b, c])}$ a deux racines réelles $x_1$ et $x_2$. Sans les calculer, donner la valeur de $${som ? 'x_1 + x_2' : 'x_1 \\times x_2'}$.\n\n*Écrire un entier, ou une fraction irréductible comme 3/4.*`, answer: rep(n, a),
hint1: 'Deux formules donnent la somme et le produit des racines à partir de $a$, $b$ et $c$.', hint2: `Ici, $a = ${a}$, $b = ${b}$ et $c = ${c}$. ${som ? 'La formule de la somme utilise $a$ et $b$.' : 'La formule du produit utilise $a$ et $c$.'}`,
solution: som ? `La somme des racines est $-\\dfrac{b}{a}$. Avec $a = ${a}$ et $b = ${b}$, on trouve $x_1 + x_2 = ${fr(-b, a)}$.` : `Le produit des racines est $\\dfrac{c}{a}$. Avec $a = ${a}$ et $c = ${c}$, on trouve $x_1 \\times x_2 = ${fr(c, a)}$.`,
fautes: [
{ a: rep(-n, a), m: som ? 'Dans la formule de la somme, il y a un signe moins devant $\\frac{b}{a}$.' : 'Le produit des racines est $\\frac{c}{a}$, sans signe moins ajouté.' },
{ a: [rep(p, a), rep(-p, a)], m: som ? 'As-tu utilisé $c$ ? C\'est le produit des racines qui dépend de $c$. On demande la somme.' : 'As-tu utilisé $b$ ? C\'est la somme des racines qui dépend de $b$. On demande le produit.' },
...(a === 1 ? [] : [{ a: [String(n), String(-n)], m: `Il faut diviser par $a$, qui vaut ici $${a}$.` }])]
});
}
],
2: [
() => {
const k = rnd(-9, 9), v = pick(['ext', 'image', 'racine']), [s, d] = cherche(() => [rnd(-4, 7, [0]), rnd(2, 8)], ([x, y]) => Math.abs(x) !== y && x !== 2 * y && y !== 2 * x && 2 * x !== -y && 3 * Math.abs(x) !== y), [p, q] = melange([s - d, s + d]), mot = pick(['son minimum', 'son maximum']);
const [st, rp, F] = v === 'ext' ? [`On sait que $f(${s - d}) = ${k}$ et $f(${s + d}) = ${k}$. En quelle valeur de $x$ la fonction $f$ atteint-elle son extremum ?`, s, [{ a: String(2 * s), m: 'Tu as additionné les deux nombres. L\'axe de symétrie passe au milieu : il reste une étape.' }, { a: String(d), m: 'C\'est la moitié de l\'écart entre les deux nombres. On cherche le nombre situé au milieu.' }, { a: String(2 * d), m: 'C\'est l\'écart entre les deux nombres. On cherche le nombre situé au milieu.' }]]
: [v === 'image' ? `Elle atteint ${mot} en $${s}$, et $f(${p}) = ${k}$. Quel autre nombre a aussi pour image $${k}$ ?` : `Sa parabole a pour axe de symétrie la droite d'équation $x = ${s}$. L'une des racines de $f$ est $${p}$. Quelle est l'autre racine ?`, q,
[{ a: String(-p), m: 'Tu as pris l\'opposé. La symétrie se fait par rapport à l\'axe de la parabole, qui n\'est pas ici l\'axe des ordonnées.' }, { a: String(s - p), m: `C'est ce qu'il faut ajouter à $${p}$ pour arriver à l'axe de symétrie. Que faire ensuite ?` }, { a: String(2 * s), m: 'Tu as doublé l\'abscisse du sommet. Il faut que cette abscisse soit au milieu des deux nombres.' }]];
return exo({
title: 'Deux points de même hauteur', skill: 'Utiliser l\'axe de symétrie d\'une parabole',
statement: `**Pour aller plus loin** : soit $f$ une fonction polynôme du second degré. ${st}`, answer: String(rp),
hint1: 'Deux points de la parabole qui ont la même hauteur sont symétriques par rapport à son axe.', hint2: 'L\'abscisse du sommet est la moyenne des abscisses de deux points de même hauteur.',
solution: v === 'ext' ? `Les points d'abscisses $${s - d}$ et $${s + d}$ ont la même hauteur : ils sont symétriques par rapport à l'axe de la parabole.\n\nL'abscisse du sommet est leur milieu : $\\dfrac{${s - d} + ${par(s + d)}}{2} = ${s}$. L'extremum est atteint en $${s}$.`
: `Les deux points cherchés ont la même hauteur : l'abscisse du sommet, $${s}$, est au milieu de leurs abscisses.\n\nPour aller de $${p}$ à $${s}$, on ajoute $${par(s - p)}$. On recommence : $${s} ${plus(s - p)} = ${q}$.\n\n${v === 'image' ? `L'autre nombre est $${q}$.` : `L'autre racine est $${q}$.`}`,
fautes: F
});
},
() => {
const cas = pick([2, 2, 1, 0]), a = pick([1, -1, 2, -2, 3, -3]), S = (x) => (x > 0 ? '+' : '-'), Q = 'Voici le tableau de signes d\'une fonction polynôme du second degré $f$.';
const MA = 'Regarde le signe de $f(x)$ quand $x$ est très grand : c\'est le signe de $a$.', MR = 'Cette expression ne s\'annule pas aux mêmes nombres que dans le tableau. Remplace $x$ par ces nombres.', M2 = 'Vérifie deux choses : les nombres où l\'expression s\'annule, puis son signe quand $x$ est très grand.';
let x, l, E, sol;
if (cas === 2) { const [u, v] = cherche(() => [rnd(-7, 5), rnd(-4, 8)], ([m, n]) => m < n && m !== -n); x = ['-∞', String(u), String(v), '+∞']; l = [S(a), '0', S(-a), '0', S(a)]; E = [fac(a, u, v), fac(-a, u, v), fac(a, -u, -v), fac(-a, -u, -v)]; sol = `$f$ s'annule en $${u}$ et en $${v}$, donc $f(x) = a${fac(1, u, v)}$. À l'extérieur des racines, $f(x)$ est ${a > 0 ? 'positif, donc $a > 0$' : 'négatif, donc $a < 0$'}.`; }
else if (cas === 1) { const u = rnd(-8, 8, [0]); x = ['-∞', String(u), '+∞']; l = [S(a), '0', S(a)]; E = [can(a, u, 0), can(-a, u, 0), can(a, -u, 0), can(-a, -u, 0)]; sol = `$f$ s'annule seulement en $${u}$ : c'est une racine double, donc $f(x) = a${lin(u)}^2$. Ailleurs, $f(x)$ est ${a > 0 ? 'positif, donc $a > 0$' : 'négatif, donc $a < 0$'}.`; }
else { const [u, k] = [rnd(-6, 6, [0]), rnd(1, 9)]; x = ['-∞', '+∞']; l = [S(a)]; E = [can(a, u, S(a) === '+' ? k : -k), can(-a, u, S(a) === '+' ? -k : k), can(a, u, S(a) === '+' ? -k : k), can(-a, u, S(a) === '+' ? k : -k)]; sol = `$f(x)$ est toujours strictement ${a > 0 ? 'positif' : 'négatif'}. Dans $${E[0]}$, le terme en carré est toujours ${a > 0 ? 'positif' : 'négatif'} ou nul, et on ${a > 0 ? 'ajoute' : 'retire'} $${k}$ : le résultat ne s'annule jamais.`; }
return qcm({
title: 'Du tableau de signes à l\'expression', skill: 'Relier le signe d\'un trinôme à son expression',
statement: `${Q}\n\n${signes({ x, lignes: [['f(x)', ...l]] })}\n\nQuelle peut être l'expression de $f(x)$ ?`, bon: `$${E[0]}$`,
faux: cas ? [[`$${E[1]}$`, MA], [`$${E[2]}$`, MR], [`$${E[3]}$`, M2]] : [[`$${E[1]}$`, 'Remplace $x$ par le nombre qui annule le carré : le résultat a-t-il le signe du tableau ?'], [`$${E[2]}$`, 'Remplace $x$ par le nombre qui annule le carré, puis par un très grand nombre : a-t-on toujours le même signe ?'], [`$${E[3]}$`, 'Remplace $x$ par un très grand nombre : le résultat a-t-il le signe du tableau ?']],
hint1: 'Lis d\'abord où $f(x)$ s\'annule, s\'il s\'annule. Regarde ensuite son signe pour les grandes valeurs de $x$.', hint2: 'Pour les très grandes valeurs de $x$, le trinôme a le signe de $a$, le nombre placé devant le carré ou le produit.',
solution: `${sol}\n\nLa seule expression qui convient est $${E[0]}$.`
});
},
() => {
const [a, al, c] = cherche(() => [pick([1, 1, 2, 2, 3, -2]), rnd(-6, 6, [0]), rnd(-12, 15, [0])], ([x, y, z]) => { const k = y * y, L = [z - x * k, z, z + x * k, -x * k].concat(x === 1 ? [] : [z - k]); return new Set(L).size === L.length; }), be = c - a * al * al;
return exo({
title: 'Constante manquante dans une forme canonique', skill: 'Compléter un carré',
statement: `Pour tout réel $x$, on a l'égalité :\n\n$$${poly([a, -2 * a * al, c])} = ${can(a, al, 0)} + \\square$$\n\nQuel nombre se cache derrière $\\square$ ?`, answer: String(be),
hint1: `Développe $${can(a, al, 0)}$. Quelle constante obtient-on ?`, hint2: `$${lin(al)}^2 = ${poly([1, -2 * al, al * al])}$${a === 1 ? '' : `, et tout est multiplié par $${a}$`}. Que faut-il ajouter pour arriver à $${c}$ ?`,
solution: `On développe le carré : $${can(a, al, 0)} = ${poly([a, -2 * a * al, a * al * al])}$.\n\nLa constante est $${a * al * al}$, et on veut $${c}$. Le nombre caché est $${c} - ${par(a * al * al)} = ${be}$.`,
fautes: [
{ a: String(c), m: 'C\'est la constante de départ. Le carré, une fois développé, apporte aussi une constante : il faut en tenir compte.' },
...(a === 1 ? [] : [{ a: String(c - al * al), m: `Le nombre placé devant le carré multiplie toute la parenthèse développée, y compris $${al * al}$.` }]),
{ a: String(c + a * al * al), m: 'Tu as ajouté la constante apportée par le carré. Il faut au contraire la compenser.' },
{ a: String(-a * al * al), m: `Tu as compensé la constante du carré. Il reste à tenir compte de $${c}$.` }]
});
},
() => {
const saut = pick([0, 0, 1, 2]), [u, v, k] = saut === 0 ? pick([[-2, 12, 0.1], [-2, 10, 0.1], [-1, 15, 0.1], [-3, 7, 0.1], [-1, 9, 0.2], [-2, 6, 0.2], [-1, 11, 0.2], [-1, 7, 0.25], [-3, 9, 0.05], [-2, 14, 0.05], [-1, 13, 0.1], [-2, 8, 0.1]]) : saut === 1 ? pick([[0, 4, 0.75], [0, 6, 0.25], [0, 8, 0.2], [0, 10, 0.15], [0, 12, 0.1], [0, 14, 0.1]]) : pick([[0, 4, 0.75], [0, 6, 0.3], [0, 6, 0.25], [0, 8, 0.2], [0, 8, 0.15]]);
const m = (u + v) / 2, H = Math.round(k * (m - u) * (v - m) * 100) / 100, ou = pick([true, false, false]), h = (x) => rep(Math.round(k * (x - u) * (v - x) * 100) / 100);
const quoi = [['Un joueur lance un ballon. Quand le ballon est à $x$ mètres du joueur, mesurés au sol, sa hauteur en mètres est', 'du ballon', 'du joueur', 'le ballon'], ['Un jet d\'eau sort du sol. À $x$ mètres de la buse, la hauteur de l\'eau en mètres est', 'de l\'eau', 'de la buse', 'l\'eau'], ['Un dauphin saute hors de l\'eau. À $x$ mètres de son point de sortie, sa hauteur au-dessus de l\'eau, en mètres, est', 'du dauphin', 'du point de sortie', 'le dauphin']][saut];
return exo({
title: 'Point culminant d\'une trajectoire', skill: 'Trouver le sommet à partir de la forme factorisée',
statement: `${quoi[0]}\n\n$$h(x) = -${nb(k)}${u === 0 ? lin(0) + lin(v) : lin(u) + lin(v)}$$\n\n${ou ? `À quelle distance ${quoi[2]}, mesurée horizontalement, la hauteur est-elle maximale ? Répondre en mètres.` : `Quelle est la hauteur maximale ${quoi[1]}, en mètres ?`}`, answer: ou ? rep(m) : rep(H),
hint1: 'La parabole est symétrique : où se trouve son sommet par rapport aux deux racines ?', hint2: `Les racines de $h$ sont $${u}$ et $${v}$. ${ou ? 'Le sommet est à mi-chemin.' : 'Trouve l\'abscisse du sommet, puis calcule son image.'}`,
solution: `Les racines de $h$ sont $${u}$ et $${v}$. L'abscisse du sommet est leur milieu : $\\dfrac{${u} + ${v}}{2} = ${nb(m)}$.\n\n${ou ? `La hauteur est maximale à $${nb(m)}$ m ${quoi[2]}.` : `On calcule son image :\n\n$$h(${nb(m)}) = -${nb(k)} \\times ${nb(m - u)} \\times ${par(m - v)} = ${nb(H)}$$\n\nLa hauteur maximale est $${nb(H)}$ m.`}`,
fautes: ou ? [{ a: rep(v), m: `À cette distance, la hauteur est nulle : ${quoi[3]} est retombé${saut === 1 ? 'e' : ''}.` }, ...(u ? [{ a: rep(v / 2), m: 'Tu as pris la moitié d\'une racine. Le sommet est au milieu des deux racines, et aucune des deux n\'est $0$.' }] : []), ...(u ? [{ a: rep((v - u) / 2), m: 'C\'est la moitié de l\'écart entre les racines. Pour trouver le milieu, fais leur moyenne, avec leurs signes.' }] : [])]
: [{ a: rep(m), m: 'C\'est la distance horizontale à laquelle se trouve le sommet. On demande une hauteur : il reste un calcul.' }, ...(u ? [{ a: h(0), m: 'C\'est la hauteur au départ, pour $x = 0$. Cherche le sommet de la parabole.' }, { a: h(v / 2), m: 'Tu as pris la moitié d\'une racine comme abscisse du sommet. Le sommet est au milieu des **deux** racines.' }] : []), { a: rep(Math.round(H / k * 100) / 100), m: 'As-tu multiplié par le nombre placé devant le produit ?' }]
});
}
],
3: [
() => {
const sa = pick([1, -1]), sd = pick([1, 0, -1]), D = { '1,1': 'La parabole passe **en dessous** de l\'axe entre deux points, et reste au-dessus ailleurs.', '-1,1': 'La parabole passe **au-dessus** de l\'axe entre deux points, et reste en dessous ailleurs.', '1,0': 'La parabole touche l\'axe en un seul point, et reste **au-dessus** ailleurs.', '-1,0': 'La parabole touche l\'axe en un seul point, et reste **en dessous** ailleurs.', '1,-1': 'La parabole est toujours strictement **au-dessus** de l\'axe.', '-1,-1': 'La parabole est toujours strictement **en dessous** de l\'axe.' };
const [a, b, c] = cherche(() => { const x = sa * rnd(1, 4), al = rnd(-4, 4, [0]); return sd ? [x, rnd(-9, 9, [0]), rnd(-9, 9, [0])] : [x, -2 * x * al, x * al * al]; }, ([x, y, z]) => Math.sign(y * y - 4 * x * z) === sd), d = b * b - 4 * a * c, brut = (t) => t.replace(/\*\*/g, '');
const MA = 'Loin de son sommet, la parabole est du côté indiqué par le signe de $a$. Vérifie ce signe.', MD = 'Combien y a-t-il de points communs avec l\'axe ? Le signe de $\\Delta$ le dit : refais ce calcul.';
const cle = `${sa},${sd}`, faux = [`${-sa},${sd}`, ...melange(Object.keys(D).filter((k) => !k.endsWith(`,${sd}`)))];
return qcm({
title: 'Position d\'une parabole par rapport à l\'axe', skill: 'Utiliser les signes de a et du discriminant',
statement: `Sans tracer la courbe, dire comment la parabole d'équation $y = ${poly([a, b, c])}$ est placée par rapport à l'axe des abscisses.`,
bon: brut(D[cle]), faux: faux.map((k) => [brut(D[k]), k.endsWith(`,${sd}`) ? MA : k.startsWith(`${sa},`) ? MD : 'Vérifie deux choses : le nombre de points communs avec l\'axe, puis le sens de la parabole.']),
hint1: 'Deux signes suffisent : celui de $a$ et celui de $\\Delta$. Que dit chacun d\'eux ?', hint2: `$\\Delta = ${par(b)}^2 - 4 \\times ${par(a)} \\times ${par(c)}$. Calcule-le, puis regarde le signe de $a = ${a}$.`,
solution: `$\\Delta = ${par(b)}^2 - 4 \\times ${par(a)} \\times ${par(c)} = ${d}$. ${d > 0 ? 'Il y a deux racines : la parabole coupe l\'axe en deux points.' : d === 0 ? 'Il y a une seule racine : la parabole touche l\'axe en un point.' : 'Il n\'y a pas de racine : la parabole ne rencontre pas l\'axe.'}\n\n$a = ${a}$ est ${a > 0 ? 'positif : la parabole est tournée vers le haut' : 'négatif : la parabole est tournée vers le bas'}.\n\n${D[cle]}`
});
},
() => {
const tout = pick([true, false]), OP = [['>', '\\leqslant', '<'], ['\\geqslant', '<', '\\leqslant'], ['<', '\\geqslant', '>'], ['\\leqslant', '>', '\\geqslant']], [op, non, sym] = pick(OP);
const [a, al, be] = cherche(() => [pick([1, 1, -1, 2]), rnd(-4, 4, [0]), rnd(-4, 4)], ([, , z]) => z !== 0 || pick([true, false])), t = poly([a, -2 * a * al, a * al * al + be]);
const Q = (x, r) => `« ${x ? 'Pour tout réel' : 'Il existe un réel'} $x$${x ? ',' : ' tel que'} $${t} ${r} 0$ »`, juge = (r) => { const large = /slant/.test(r), sup = />|geq/.test(r), dans = sup === a > 0; return dans ? [large ? be * a >= 0 : be * a > 0, true] : [false, large ? be * a <= 0 : be * a < 0]; };
const vraie = juge(op)[tout ? 0 : 1];
return qcm({
title: 'Nier une proposition quantifiée', skill: 'Formuler la négation d\'une proposition quantifiée',
statement: `Voici une proposition, qui peut être vraie ou fausse :\n\n${Q(tout, op)}\n\nQuelle est sa négation ?`, bon: Q(!tout, non),
faux: melange([
[Q(tout, non), `Tu as nié l'inégalité, mais les premiers mots n'ont pas changé. ${tout ? 'Pour qu\'un « pour tout » soit faux, un seul contre-exemple suffit.' : 'Dire qu\'aucun nombre ne convient, c\'est parler de tous les réels.'}`],
[Q(!tout, sym), 'Regarde le cas où le trinôme vaut $0$ : une proposition et sa négation ne peuvent être ni vraies ni fausses ensemble.'],
[Q(!tout, op), 'Les premiers mots ont changé, mais pas l\'inégalité. Il faut la nier aussi.'],
[Q(tout, sym), 'Les premiers mots n\'ont pas changé. Demande-toi ce qu\'il faut trouver pour montrer que la proposition est fausse.']]),
hint1: 'La négation est vraie exactement quand la proposition est fausse. Deux choses changent.', hint2: `Quel est le contraire de « ${tout ? 'tous les réels conviennent' : 'au moins un réel convient'} » ? Et celui de « $${op} 0$ » ?`,
solution: `Le contraire de « ${tout ? 'pour tout' : 'il existe'} » est « ${tout ? 'il existe' : 'pour tout'} », et le contraire de « $${op} 0$ » est « $${non} 0$ ». La négation est donc :\n\n${Q(!tout, non)}\n\nLa forme canonique $${can(a, al, be)}$ montre que c'est ${vraie ? 'la proposition de départ qui est vraie' : 'la négation qui est vraie'}.`
});
},
() => {
const k = rnd(1, 4), [A, B, C0] = pick([[1, 5, 6], [2, 5, 3], [3, 5, 2], [1, 10, 24], [2, 10, 12], [3, 10, 8], [1, 13, 30], [2, 13, 15], [3, 13, 10]]), g = pick([1, 1, -1]), [a, b, c] = [g * A, pick([1, -1]) * B, pick([1, -1]) * C0];
const D = b * b - 4 * a * c, D1 = k === 1 ? b * b + 4 * a * c : D, e = Math.sqrt(D1), sb = k === 2 ? b : -b, rac = [[sb - e, 2 * a], [sb + e, 2 * a]].sort((x, y) => x[0] / x[1] - y[0] / y[1]), [u, v] = rac.map(([n, d]) => fr(n, d));
const [op, large, pos] = pick([['>', false, true], ['<', false, false], ['\\geqslant', true, true], ['\\leqslant', true, false]]), p = nom0(), dedans = (a > 0) !== pos, choix = k === 3 ? !dedans : dedans, f = k === 4 ? !large : large;
const M = 'On cherche la **première** ligne fausse. Refais chaque ligne à partir de ce qui précède : est-ce bien celle-ci qui contient l\'erreur ?';
return exo({
title: 'Une inéquation mal résolue', skill: 'Contrôler la résolution d\'une inéquation',
statement: `${p} résout l'inéquation $${poly([a, b, c])} ${op} 0$. Une erreur s'est glissée dans son travail.\n\n**Ligne 1** : $\\Delta = ${D1}$\n\n**Ligne 2** : les racines sont $${u}$ et $${v}$.\n\n**Ligne 3** : le trinôme est ${pos ? 'positif' : 'négatif'} ${choix ? 'entre les racines' : 'à l\'extérieur des racines'}.\n\n**Ligne 4** : $S = ${choix ? `${f ? '[' : ']'}${u} ; ${v}${f ? ']' : '['}` : `]-\\infty ; ${u}${f ? ']' : '['} \\cup ${f ? '[' : ']'}${v} ; +\\infty[`}$\n\nQuelle est la première ligne fausse ?\n\n*Écrire seulement son numéro.*`, answer: String(k),
hint1: 'Contrôle dans l\'ordre : le discriminant, les racines, le signe, puis les crochets.', hint2: 'On contrôle une racine en remplaçant $x$ par sa valeur : le trinôme doit valoir $0$. On contrôle un signe avec $x = 0$.',
solution: `La première ligne fausse est la ligne $${k}$.\n\n${[`$\\Delta = ${par(b)}^2 - 4 \\times ${par(a)} \\times ${par(c)} = ${D}$, et non $${D1}$.`, `Les formules commencent par $-b$, donc par $${-b}$. Les racines sont $${fr(rac[1][0] * -1, rac[1][1])}$ et $${fr(rac[0][0] * -1, rac[0][1])}$ : les signes ont été oubliés.`, `$a = ${a}$ est ${a > 0 ? 'positif' : 'négatif'}. Le trinôme est donc ${a > 0 ? 'positif' : 'négatif'} à l'extérieur des racines, et ${a > 0 ? 'négatif' : 'positif'} entre elles.`, `Pour les racines, le trinôme vaut $0$. L'inégalité est ${large ? 'large : les racines sont des solutions, les crochets les contiennent' : 'stricte : les racines ne sont pas des solutions, les crochets les excluent'}.`][k - 1]}`,
fautes: [1, 2, 3, 4].filter((n) => n !== k).map((n) => ({ a: String(n), m: M }))
});
},
() => {
const [a, u, v, op, F, n] = cherche(() => {
const x = pick([1, 1, -1, 2]), r = rnd(-7, 4), s = r + rnd(3, 8), o = pick(['<', '<=', '>', '>=']), ok = { '<': (y) => y < 0, '<=': (y) => y <= 0, '>': (y) => y > 0, '>=': (y) => y >= 0 }, f = (t) => x * (t - r) * (t - s), nbre = (g, fin = 10) => { let c = 0; for (let t = -10; t <= fin; t++) if (g(f(t))) c++; return c; };
const lar = o.length > 1 ? o[0] : `${o}=`; return [x, r, s, o, [nbre(ok[lar]), 21 - nbre(ok[o]), nbre(ok[o], 11), s - r], nbre(ok[o])];
}, ([, x, y, , L, m]) => y <= 8 && x !== -y && new Set([m, L[0], L[1], L[3]]).size === 4 && (L[2] === m || !L.filter((_, i) => i !== 2).includes(L[2])));
const [b, c] = [-a * (u + v), a * u * v], t = (k, s) => (k ? ` ${k < 0 ? '-' : '+'} ${Math.abs(k) === 1 && s ? '' : Math.abs(k) + (s ? '*' : '')}${s}` : ''), dehors = />/.test(op) === a > 0;
return exo({
title: 'Programme qui compte des entiers', skill: 'Lire un programme et utiliser le signe d\'un trinôme',
statement: `Voici un programme en Python.${programme(['def f(x):', `    return ${a === 1 ? '' : a === -1 ? '-' : `${a}*`}x**2${t(b, 'x')}${t(c, '')}`, '', 'n = 0', 'for x in range(-10, 11):', `    if f(x) ${op} 0:`, '        n = n + 1', 'print(n)'], 'python')}Quel nombre affiche-t-il ?`, answer: String(n),
hint1: 'La variable $n$ augmente de $1$ pour certains entiers. Lesquels ? Dans quel intervalle les cherche-t-on ?', hint2: `Les racines du trinôme sont $${u}$ et $${v}$. \`range(-10, 11)\` parcourt les entiers de $-10$ à $10$.`,
solution: `Le programme compte les entiers $x$, de $-10$ à $10$, tels que $f(x) ${op.replace('<=', '\\leqslant').replace('>=', '\\geqslant')} 0$.\n\nLes racines de $f$ sont $${u}$ et $${v}$, et $a = ${a} ${a > 0 ? '>' : '<'} 0$. Les entiers cherchés sont ${dehors ? 'à l\'extérieur des racines' : 'entre les racines'}, racines ${op.length > 1 ? 'comprises' : 'exclues'}.\n\n${dehors ? `De $-10$ à $${op.length > 1 ? u : u - 1}$, il y en a $${(op.length > 1 ? u : u - 1) + 11}$. De $${op.length > 1 ? v : v + 1}$ à $10$, il y en a $${11 - (op.length > 1 ? v : v + 1)}$.` : `Ce sont les entiers de $${op.length > 1 ? u : u + 1}$ à $${op.length > 1 ? v : v - 1}$.`} Le programme affiche $${n}$.`,
fautes: [
{ a: String(F[0]), m: `Regarde ce qui se passe pour les racines : $f(x)$ vaut $0$. La condition \`f(x) ${op} 0\` est-elle vérifiée ?` },
{ a: String(F[1]), m: 'Tu as compté les autres entiers. Teste un entier placé entre les racines : la condition du programme est-elle vérifiée ?' },
{ a: String(F[3]), m: 'C\'est l\'écart entre les deux racines. Compte plutôt un par un les entiers qui vérifient la condition.' },
...(F[2] === n ? [] : [{ a: String(F[2]), m: '`range(-10, 11)` s\'arrête avant $11$ : le dernier entier testé est $10$.' }])]
});
}
],
4: [
() => {
const [c, x] = cherche(() => [rnd(7, 20), rnd(1, 8, [2])], ([m, n]) => 2 * n < m && m !== 3 * n && n !== (m - 2 * n)), min = pick([false, false, true]), K = x * x + (c - x) * (c - x), t = c * 0.3;
const P = plan({ A: [0, 0], B: [c, 0], C: [c, c], D: [0, c], M: [t, 0], N: [c, t], P: [c - t, c], Q: [0, c - t] }, 200, 200), g = [100, 100];
const F = fig('Carré ABCD. M est sur le côté AB, N sur BC, P sur CD et Q sur DA. Les longueurs AM, BN, CP et DQ sont égales et notées x. Le quadrilatère MNPQ, colorié, est un carré incliné.',
polygone([P.A, P.B, P.C, P.D], { w: 2 }) + polygone([P.M, P.N, P.P, P.Q], { fond: C.bleu, f: 0.2, c: C.bleu, w: 2 }) + ['A', 'B', 'C', 'D', 'M', 'N', 'P', 'Q'].map((s) => nom(P[s], s, g)).join('') + cote(P.A, P.M, 'x', P.D) + cote(P.B, P.N, 'x', P.A) + cote(P.C, P.P, 'x', P.B) + cote(P.D, P.Q, 'x', P.C));
const s0 = `$ABCD$ est un carré de côté $${c}$ cm. On place $M$, $N$, $P$ et $Q$ sur ses côtés, avec $AM = BN = CP = DQ = x$ (en cm). Alors $MNPQ$ est un carré.${F}*La figure n'est pas en vraie grandeur.*\n\n`;
const s1 = `Chaque triangle rectangle a pour aire $\\dfrac{x(${c} - x)}{2}$, en cm². L'aire de $MNPQ$ est celle du grand carré moins celle des quatre triangles :\n\n$$\\begin{aligned} &${c}^2 - 2x(${c} - x) \\\\ &\\quad = 2x^2 - ${2 * c}x + ${c * c} \\end{aligned}$$\n\n`;
return exo({
title: 'Un carré dans un carré', skill: 'Mettre en équation un problème de géométrie',
statement: s0 + (min ? 'Quelle est la plus petite aire possible pour $MNPQ$, en cm² ?' : `L'aire de $MNPQ$ est égale à $${K}$ cm². Quelle est la **plus petite** valeur possible de $x$ ?`), answer: min ? rep(c * c / 2) : String(x),
hint1: 'Calcule l\'aire d\'un des quatre triangles rectangles en fonction de $x$. Que reste-t-il quand on les retire tous ?', hint2: `L'aire de $MNPQ$ est $${c}^2 - 2x(${c} - x)$, soit $2x^2 - ${2 * c}x + ${c * c}$.`,
solution: s1 + (min ? `Le coefficient de $x^2$ est positif : l'aire est minimale pour $x = \\dfrac{${2 * c}}{2 \\times 2} = ${nb(c / 2)}$. Elle vaut alors $2 \\times ${nb(c / 2)}^2 - ${2 * c} \\times ${nb(c / 2)} + ${c * c} = ${nb(c * c / 2)}$.\n\nLa plus petite aire est $${nb(c * c / 2)}$ cm², quand $M$, $N$, $P$ et $Q$ sont les milieux des côtés.`
: `On veut que cette aire soit égale à $${K}$, donc $2x^2 - ${2 * c}x + ${c * c - K} = 0$, soit $x^2 - ${c}x + ${(c * c - K) / 2} = 0$.\n\n$\\Delta = ${c * c} - ${2 * (c * c - K)} = ${(c - 2 * x) ** 2}$, et les racines sont $${x}$ et $${c - x}$. Les deux conviennent, car elles sont entre $0$ et $${c}$. La plus petite est $${x}$ cm.`),
fautes: min ? [{ a: rep(c, 2), m: 'C\'est la valeur de $x$ qui rend l\'aire minimale. On demande l\'aire elle-même : il reste un calcul.' }, { a: String(c * c), m: 'C\'est l\'aire du grand carré. Les quatre triangles prennent de la place dès que $x$ n\'est pas nul.' }, { a: rep(c * c, 4), m: 'Si $M$ est au milieu de $[AB]$, combien de triangles retire-t-on, et quelle est l\'aire de chacun ?' }]
: [{ a: String(c - x), m: 'Cette valeur vérifie bien l\'équation. Relis la question : est-ce celle qui est demandée ?' }, { a: rep(c * c - K, 4), m: 'C\'est l\'aire d\'un seul des quatre triangles, en cm². On demande la longueur $x$.' }, { a: `${x};${c - x}`, m: 'Tu as résolu l\'équation. Relis la question : une seule valeur est demandée.' }]
});
},
() => {
const cas = pick(['m', 'm', 'c', 'c']), s = pick([1, -1]), large = pick([true, false]), [a, t] = cherche(() => [pick([1, 1, 2, 3]), rnd(1, 7)], ([x, y]) => x * y > 1 && x * y !== 2 && (cas === 'm' ? x * y <= 12 : x * y * y <= 50 && y > 1)), g = large ? '[' : ']', d = large ? ']' : '[';
const op = `${s > 0 ? '>' : '<'}`.replace('>', large ? '\\geqslant' : '>').replace('<', large ? '\\leqslant' : '<'), sens = `strictement ${s > 0 ? 'positif' : 'négatif'}`;
const CONS = '\n\n*Répondre par un intervalle, par exemple $]-1 ; 4]$ ou $]7 ; +\\infty[$.*', H = 'Pour qu\'un trinôme garde toujours le même signe, combien de racines peut-il avoir ? Traduis cela avec $\\Delta$.', cond = large ? '\\Delta \\leqslant 0' : '\\Delta < 0', fin = `Le coefficient de $x^2$ est ${s > 0 ? 'positif' : 'négatif'}. Le trinôme est donc ${large ? `${s > 0 ? 'positif' : 'négatif'} ou nul` : sens} pour tout réel $x$ si et seulement si $${cond}$.`;
const T = 'Toujours du même signe', K = 'Utiliser le discriminant avec un paramètre', signe = pick([1, -1]);
if (cas === 'm') {
const n = 2 * a * t, c = a * t * t;
return exo({
title: T, skill: K, answerType: 'intervalle', statement: `Pour quelles valeurs du réel $m$ a-t-on $${co(s * a)}x^2 + mx ${plus(s * c)} ${op} 0$ pour **tout** réel $x$ ?${CONS}`, answer: `${g}${-n};${n}${d}`, hint1: H, hint2: `$\\Delta = m^2 - 4 \\times ${par(s * a)} \\times ${par(s * c)} = m^2 - ${n * n}$.`,
solution: `${fin}\n\n$\\Delta = m^2 - 4 \\times ${par(s * a)} \\times ${par(s * c)} = m^2 - ${n * n}$. On veut $m^2 ${large ? '\\leqslant' : '<'} ${n * n}$, c'est-à-dire $m$ entre $${-n}$ et $${n}$.\n\nL'ensemble cherché est $${g}${-n} ; ${n}${d}$.`,
fautes: [{ a: `${large ? ']' : '['}${-n};${n}${large ? '[' : ']'}`, m: 'Que se passe-t-il quand $\\Delta = 0$ ? Le trinôme s\'annule une fois : est-ce permis par l\'inégalité ?' }, { a: [`]-∞;${-n}[∪]${n};+∞[`, `]-∞;${-n}]∪[${n};+∞[`], m: 'Teste une valeur de $m$ de ton ensemble : $\\Delta$ est-il négatif ? Avec deux racines, le trinôme change de signe.' }, { a: [`]${-n * n};${n * n}[`, `[${-n * n};${n * n}]`], m: 'Tu as gardé la valeur de $m^2$. Cherche les nombres dont le carré est plus petit que cette valeur.' }, { a: [`]-∞;${n}[`, `]-∞;${n}]`], m: 'Teste $m = -1\\,000$ : que vaut $m^2$ ? Pense aux nombres négatifs.' }]
});
}
const b = signe * 2 * a * t, n = s * a * t * t, I = (x, h) => (s > 0 ? `${h ? '[' : ']'}${x};+∞[` : `]-∞;${x}${h ? ']' : '['}`), J = (x, h) => (s > 0 ? `]-∞;${x}${h ? ']' : '['}` : `${h ? '[' : ']'}${x};+∞[`);
return exo({
title: T, skill: K, answerType: 'intervalle', statement: `Pour quelles valeurs du réel $m$ a-t-on $${poly([s * a, b])} + m ${op} 0$ pour **tout** réel $x$ ?${CONS}`.replace(/\$(-?\d*)x ([+-]) (\d+) \+ m/, (_, p, q, w) => `$${p}x^2 ${q} ${w}x + m`), answer: I(n, large), hint1: H, hint2: `$\\Delta = ${par(b)}^2 - 4 \\times ${par(s * a)} \\times m = ${b * b} ${plus(-4 * s * a)}m$.`,
solution: `${fin}\n\n$\\Delta = ${b * b} ${plus(-4 * s * a)}m$. On résout $${b * b} ${plus(-4 * s * a)}m ${large ? '\\leqslant' : '<'} 0$ : on trouve $m ${s > 0 ? (large ? '\\geqslant' : '>') : large ? '\\leqslant' : '<'} ${n}$.\n\nL'ensemble cherché est $${I(n, large).replace(';', ' ; ').replace('∞', '\\infty')}$.`,
fautes: [{ a: I(n, !large), m: 'Que se passe-t-il quand $\\Delta = 0$ ? Le trinôme s\'annule une fois : est-ce permis par l\'inégalité ?' }, { a: [J(n, large), J(n, !large)], m: 'Teste une valeur de $m$ de ton intervalle : $\\Delta$ est-il négatif ? Quand on divise par un nombre négatif, le sens de l\'inégalité change.' }, { a: [I(-n, large), I(-n, !large), J(-n, large), J(-n, !large)], m: 'Remplace $m$ par la borne de ton intervalle : $\\Delta$ devrait être nul. Revois les signes.' }]
});
},
() => {
const k = rnd(1, 5), z = pick([1, -1]) * k, type = pick(['S', 'N', 'E', 'O']), im = (x) => `$T(${x})`;
const [A, B, why] = pick({
S: [['$c < 0$', '$T$ a deux racines distinctes', 'Si $c < 0$, alors $\\Delta = b^2 - 4c > 0$ : la condition suffit. Mais $x^2 - 3x + 2$ a deux racines, $1$ et $2$, avec $c = 2$ : elle n\'est pas nécessaire.'],
[`${im(z)} < 0$`, '$T$ a deux racines distinctes', `Comme $a = 1 > 0$, un trinôme sans racine, ou avec une racine double, n'est jamais strictement négatif : la condition suffit. Mais $(x ${plus(-z - 1)})(x ${plus(-z - 2)})$ a deux racines et vaut $2$ pour $x = ${z}$ : elle n'est pas nécessaire.`.replace('(x + 0)', 'x')],
[`${im(z)} = 0$`, '$T$ a au moins une racine réelle', `La condition dit que $${z}$ est une racine : elle suffit. Mais un trinôme peut avoir une autre racine, comme $(x ${plus(-z - 6)})^2$ : elle n'est pas nécessaire.`],
['$c > b^2$', '$T$ n\'a aucune racine réelle', 'Si $c > b^2$, alors $c > 0$ et $4c > c > b^2$, donc $\\Delta < 0$ : la condition suffit. Mais $x^2 + 2x + 3$ n\'a pas de racine ($\\Delta = -8$), alors que $3 < 2^2$ : elle n\'est pas nécessaire.']],
N: [['$c > 0$', '$T$ n\'a aucune racine réelle', 'Si $\\Delta < 0$, alors $4c > b^2 \\geqslant 0$, donc $c > 0$ : la condition est nécessaire. Mais $x^2 - 3x + 2$ a deux racines avec $c = 2 > 0$ : elle ne suffit pas.'],
[`${im(z)} > 0$`, 'pour tout réel $x$, $T(x) > 0$', `Si $T(x) > 0$ pour tout réel $x$, c'est vrai en particulier pour $x = ${z}$ : la condition est nécessaire. Mais $(x ${plus(-z - 1)})(x ${plus(-z - 2)})$ vaut $2$ pour $x = ${z}$ et s'annule ailleurs : elle ne suffit pas.`.replace('(x + 0)', 'x')],
['$b > 0$ et $c > 0$', '$T$ a deux racines strictement négatives', 'Si les deux racines sont négatives, leur somme $-b$ est négative et leur produit $c$ est positif : la condition est nécessaire. Mais $x^2 + x + 1$ n\'a aucune racine ($\\Delta = -3$) : elle ne suffit pas.']],
E: [['$b^2 > 4c$', '$T$ a deux racines distinctes', 'Ici, $\\Delta = b^2 - 4c$. La condition équivaut à $\\Delta > 0$, donc à l\'existence de deux racines distinctes.'],
[`${im(0)} = T(${2 * z})$`, `$b = ${-2 * z}$`, `On a $T(0) = c$ et $T(${2 * z}) = ${4 * z * z} ${plus(2 * z)}b + c$. Ces nombres sont égaux si et seulement si $${2 * z}b = ${-4 * z * z}$, soit $b = ${-2 * z}$.`],
['$c = \\dfrac{b^2}{4}$', '$T$ a une seule racine réelle', 'Ici, $\\Delta = b^2 - 4c$. La condition équivaut à $\\Delta = 0$, donc à l\'existence d\'une seule racine.'],
[`${im(z)} = 0$`, `$${z * z} ${z < 0 ? '-' : '+'} ${k === 1 ? '' : k}b + c = 0$`, `On calcule $T(${z}) = ${z * z} ${z < 0 ? '-' : '+'} ${k === 1 ? '' : k}b + c$. Les deux phrases disent la même chose.`]],
O: [['$b = 0$', '$T$ a une seule racine réelle', 'Avec $b = 0$, $x^2 + 1$ n\'a pas de racine : la condition ne suffit pas. Et $(x + 1)^2 = x^2 + 2x + 1$ a une seule racine avec $b = 2$ : elle n\'est pas nécessaire.'],
['$b > 0$', '$T$ a deux racines distinctes', '$x^2 + x + 1$ n\'a aucune racine, avec $b = 1 > 0$ : la condition ne suffit pas. Et $x^2 - 3x + 2$ a deux racines avec $b = -3$ : elle n\'est pas nécessaire.'],
[`$c > ${k}$`, '$T$ a au moins une racine réelle', `$x^2 + ${k + 1}$ n'a aucune racine : la condition ne suffit pas. Et $x^2 - 1$ a deux racines avec $c = -1$ : elle n'est pas nécessaire.`],
[`$b < ${-k}$`, '$T$ n\'a aucune racine réelle', `$x^2 - ${k + 1}x$ a deux racines, $0$ et $${k + 1}$ : la condition ne suffit pas. Et $x^2 + 1$ n'a aucune racine avec $b = 0$ : elle n'est pas nécessaire.`]]
}[type]);
const L = { S: 'Elle est suffisante, mais pas nécessaire.', N: 'Elle est nécessaire, mais pas suffisante.', E: 'Elle est nécessaire et suffisante.', O: 'Elle n\'est ni nécessaire ni suffisante.' };
const M = { S: 'Fais deux essais : un trinôme qui vérifie la condition, puis un trinôme qui vérifie la conclusion. À chaque fois, l\'autre partie est-elle forcément vraie ?', N: '« Nécessaire » veut dire : sans elle, la conclusion est impossible. « Suffisante » veut dire : elle entraîne la conclusion. Teste les deux sens.', E: 'Il faudrait deux implications vraies, dans un sens et dans l\'autre. Cherche des valeurs de $b$ et de $c$ pour tester chacune.', O: 'Il faudrait un contre-exemple dans chaque sens. Essaie de les trouver, ou de démontrer chaque implication.' };
return qcm({
title: 'Condition nécessaire ou suffisante', skill: 'Employer « condition nécessaire » et « condition suffisante »',
statement: `Soit $T(x) = x^2 + bx + c$, où $b$ et $c$ sont deux réels. On s'intéresse à la conclusion : « ${B} ».\n\nQue dire de la condition « ${A} » pour cette conclusion ?`, bon: L[type], faux: ['S', 'N', 'E', 'O'].filter((t) => t !== type).map((t) => [L[t], M[t]]),
hint1: 'Pose-toi deux questions. Si la condition est vraie, la conclusion l\'est-elle toujours ? Si la conclusion est vraie, la condition l\'est-elle toujours ?', hint2: 'Traduis la conclusion avec $\\Delta = b^2 - 4c$, avec les racines ou avec une image. Cherche ensuite un contre-exemple dans chaque sens.', solution: `${why}\n\n${L[type]}`
});
},
() => {
const [txtE, N, n, eq, dem, F] = pick([
() => { const m = rnd(6, 18); return [`Dans un tournoi, chaque équipe a rencontré une fois chacune des autres. Il y a eu $${m * (m - 1) / 2}$ matchs. Combien d'équipes ont participé ?`, m * (m - 1) / 2, m, ['n(n - 1)', 2, -1], 'Chacune des $n$ équipes joue $n - 1$ matchs. En comptant $n(n - 1)$, on compte chaque match deux fois.', 'C\'est le nombre de matchs joués par chaque équipe. On demande le nombre d\'équipes.']; },
() => { const m = rnd(8, 24); return [`Dans un groupe, chaque personne a envoyé une carte à chacune des autres. En tout, $${m * (m - 1)}$ cartes ont été envoyées. Combien de personnes y a-t-il dans ce groupe ?`, m * (m - 1), m, ['n(n - 1)', 1, -1], 'Chacune des $n$ personnes envoie $n - 1$ cartes.', 'C\'est le nombre de cartes envoyées par chaque personne. On demande le nombre de personnes.']; },
() => { const m = rnd(6, 16); return [`Un polygone convexe a $${m * (m - 3) / 2}$ diagonales. Combien de côtés a-t-il ?`, m * (m - 3) / 2, m, ['n(n - 3)', 2, -3], 'De chacun des $n$ sommets partent $n - 3$ diagonales : on ne compte ni ce sommet, ni ses deux voisins. En comptant $n(n - 3)$, on compte chaque diagonale deux fois.', 'C\'est le nombre de diagonales qui partent d\'un sommet. On demande le nombre de côtés.']; },
() => { const m = rnd(5, 14); return [`On empile des boîtes de conserve : $1$ boîte dans la rangée du haut, $2$ dans la suivante, puis $3$, et ainsi de suite. On utilise $${m * (m + 1) / 2}$ boîtes. Combien y a-t-il de rangées ?`, m * (m + 1) / 2, m, ['n(n + 1)', 2, 1], 'Avec $n$ rangées, il y a $1 + 2 + \\dots + n = \\dfrac{n(n + 1)}{2}$ boîtes.', 'La somme des entiers de $1$ à $n$ est $\\frac{n(n + 1)}{2}$. Vérifie ta réponse avec cette formule.']; }
])(), [ex, div, b] = eq, P = N * div, D = b * b + 4 * P;
return exo({
title: 'Compter à l\'envers', skill: 'Mettre en équation un problème de dénombrement',
statement: txtE, answer: String(n),
hint1: 'Note $n$ le nombre cherché. Exprime d\'abord en fonction de $n$ le nombre donné par l\'énoncé. Essaie avec un petit nombre.', hint2: div === 2 ? `On trouve l'équation $\\dfrac{${ex}}{2} = ${N}$.` : `On trouve l'équation $${ex} = ${N}$.`,
solution: `On note $n$ le nombre cherché, avec $n > 0$. ${dem}\n\nOn résout donc ${div === 2 ? `$\\dfrac{${ex}}{2} = ${N}$` : `$${ex} = ${N}$`}, soit $${poly([1, b, -P], 'n')} = 0$.\n\n$\\Delta = ${par(b)}^2 + 4 \\times ${nb(P)} = ${nb(D)}$ et $\\sqrt{\\Delta} = ${Math.sqrt(D)}$. Les racines sont $${-n - b}$ et $${n}$.\n\nLe nombre cherché est positif : la réponse est $${n}$.`,
fautes: [{ a: String(n + b), m: F }, { a: String(-n - b), m: 'C\'est une solution de l\'équation, mais relis l\'énoncé : que compte ce nombre ? Son signe convient-il ?' }, { a: rep(Math.sqrt(D)), m: 'C\'est la racine carrée du discriminant. Termine la formule qui donne $n$.' }, { a: rep(P), m: 'Tu as trouvé la valeur du produit. Il reste à résoudre l\'équation du second degré.' }, { a: String(2 * n), m: 'As-tu divisé par $2a$ dans la formule des racines ?' }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["1A1"] = "816ee0";
