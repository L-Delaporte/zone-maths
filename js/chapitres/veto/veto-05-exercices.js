// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js, js/vetoGenerators.js, js/complementsVeto.js, js/complementsVetoB.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL1_INT(tier) {
const more = this._PSA_more('L1INT', tier);
if (more) return more;
const R = this._L1Q();
const arg = (a) => this.coefStr(a, 'x');
const I = (v) => `$I = ${v}$`;
if (tier === 1) {
const fam = this.randChoice(['poly', 'poly', 'trig', 'inv']);
if (fam === 'poly') {
const al = this.randInt(-3, 3);
const be = this.randInt(-4, 4);
const ga = this.randInt(-5, 5);
const p = this.randInt(-3, 2);
const q = p + this.randInt(1, 3);
if (al === 0 && be === 0 && ga === 0) return this.generateL1_INT(1);
const F = (x) => R.add(R.add(R.Q(al * x ** 3, 3), R.Q(be * x * x, 2)), R.Q(ga * x));
const val = R.sub(F(q), F(p));
const f = this.poly([[al, 'x^2'], [be, 'x'], [ga, '']]);
const Fs = this.poly([[R.s(R.Q(al, 3)), 'x^3'], [R.s(R.Q(be, 2)), 'x^2'], [ga, 'x']]);
const fx = (x) => al * x * x + be * x + ga;
return this.makeMcq(
'L1-INT', 1, "Intégrale d'un polynôme",
'Calculer une intégrale à l\'aide d\'une primitive',
`Calculer $I = \\displaystyle\\int_{${p}}^{${q}} (${f}) \\, dx$.`,
I(R.s(val)),
[
[I(R.s(R.add(F(q), F(p)))), `C'est $F(${q}) + F(${p})$, où $F$ est une primitive. Quelle opération relie ces deux valeurs dans une intégrale ?`],
[I(R.s(R.sub(F(p), F(q)))), "Les bornes ont été prises dans l'ordre inverse. Quelle valeur de la primitive vient en premier ?"],
[I(R.s(R.add(val, R.Q(2 * al * (q ** 3 - p ** 3), 3)))), "Vérifie la primitive du terme en $x^2$ : dérive-la pour retrouver l'intégrande. Une division manque."],
[I(R.s(R.Q(fx(q) - fx(p)))), `Tu as calculé $f(${q}) - f(${p})$ avec la fonction à intégrer. Il faut d'abord en chercher une primitive.`],
[I(R.s(R.add(val, R.Q(1)))), "La méthode est peut-être bonne : recalcule la primitive à chaque borne, en faisant attention aux signes et aux fractions."],
[I(R.s(R.add(val, R.Q(be * (q * q - p * p), 2)))), "Vérifie la primitive du terme en $x$ : dérive-la pour retrouver l'intégrande. Une division manque."]
],
'Détermine une primitive $F$ de l\'intégrande.',
`Prends la primitive $F : x \\mapsto ${Fs}$, puis calcule $F(${q}) - F(${p})$.`,
`$I = \\left[${Fs}\\right]_{${p}}^{${q}} = ${R.s(F(q))}${F(p)[0] === 0 ? '' : ` - ${this.paren(R.s(F(p)))} = ${R.s(val)}`}$.`
);
}
if (fam === 'trig') {
const k = this.randInt(1, 6);
const isSin = this.randInt(0, 1) === 1;
const up = isSin ? (k === 1 ? '\\pi' : `\\frac{\\pi}{${k}}`) : `\\frac{\\pi}{${2 * k}}`;
const val = isSin ? R.Q(2, k) : R.Q(1, k);
const fn = isSin ? `\\sin(${arg(k)})` : `\\cos(${arg(k)})`;
return this.makeMcq(
'L1-INT', 1, "Intégrale d'une fonction trigonométrique",
'Utiliser les primitives de $\\sin(kx)$ et $\\cos(kx)$',
`Calculer $I = \\displaystyle\\int_0^{${up}} ${fn} \\, dx$.`,
I(R.s(val)),
[
[I(R.s(R.mul(val, R.Q(k * k)))), `Dérive ta primitive : le facteur $${k}$ de $${arg(k)}$ doit se simplifier, et non s'ajouter.`],
[I(R.s(R.neg(val))), "La fonction est positive sur cet intervalle : quel est le signe de son intégrale ?"],
[I('0'), "La fonction est positive sur cet intervalle et n'y est pas toujours nulle : son intégrale peut-elle être nulle ?"],
[I(R.s(R.mul(val, R.Q(1, 2)))), isSin ? "Une seule borne semble comptée : que vaut la primitive en $0$ ?" : `Le facteur de la primitive vient de $${arg(k)}$, pas de la borne $${up}$.`]
],
isSin ? `Une primitive de $${fn}$ est $-\\frac{1}{${k}}\\cos(${arg(k)})$.`.replace('\\frac{1}{1}', '') : `Une primitive de $${fn}$ est $\\frac{1}{${k}}\\sin(${arg(k)})$.`.replace('\\frac{1}{1}', ''),
'Évalue la primitive aux deux bornes.',
isSin
? `$I = \\left[-${k === 1 ? '' : `\\frac{1}{${k}}`}\\cos(${arg(k)})\\right]_0^{${up}} = ${k === 1 ? '' : `\\frac{1}{${k}}`}(1 - \\cos\\pi) = ${R.s(val)}$.`
: `$I = \\left[${k === 1 ? '' : `\\frac{1}{${k}}`}\\sin(${arg(k)})\\right]_0^{${up}} = ${k === 1 ? '' : `\\frac{1}{${k}}`}\\sin\\frac{\\pi}{2} = ${R.s(val)}$.`
);
}
const a = this.randInt(1, 6);
const N = this.randInt(2, 9);
const lnN = `\\ln(${N})`;
return this.makeMcq(
'L1-INT', 1, "Intégrale de $\\frac{1}{x}$",
'Utiliser la primitive $\\ln|x|$',
`Calculer $I = \\displaystyle\\int_1^{${N}} \\frac{${a}}{x} \\, dx$.`,
I(this.coefStr(a, lnN)),
[
[I(`${this.frac(a, N)}`), a / N, `C'est la valeur de la fonction en $${N}$, pas une intégrale. Quelle est une primitive de $\\frac{1}{x}$ ?`],
[I(this.coefStr(a + 1, lnN)), (a + 1) * Math.log(N), `Le numérateur $${a}$ sort de l'intégrale sans changer. D'où viendrait un autre facteur ?`],
[I(`${a * (N - 1)}`), a * (N - 1), `C'est l'intégrale de la constante $${a}$ : le dénominateur $x$ a disparu.`],
[I(`\\ln(${a * N})`), Math.log(a * N), 'Un facteur placé devant une intégrale multiplie le résultat. Peut-il entrer tel quel dans le logarithme ?']
]
.filter(([, v]) => Math.abs(v - a * Math.log(N)) > 1e-9).map(([x, , m]) => [x, m]),
'Une primitive de $\\frac{1}{x}$ sur $]0 ; +\\infty[$ est $\\ln x$.',
'Pense à $\\ln 1 = 0$.',
`$I = ${a === 1 ? '' : a}\\left[\\ln x\\right]_1^{${N}} = ${a === 1 ? '' : a}(\\ln ${N} - \\ln 1) = ${this.coefStr(a, lnN)}$.`
);
}
if (tier === 2) {
const fam = this.randChoice(['xexp', 'xcos', 'xsin', 'xnln']);
const C = ' + C';
if (fam === 'xnln') {
const n = this.randInt(1, 6);
const m = n + 1;
const ans = `$${this.poly([[this.frac(1, m), `x^{${m}}\\ln x`], [this.frac(-1, m * m), `x^{${m}}`]]).replace(/\^\{(\d)\}/g, '^$1')}${C}$`;
const xn = n === 1 ? 'x' : `x^${n}`;
return this._L1x(this.makeMcq(
'L1-INT', 2, 'Intégration par parties avec un logarithme',
'Choisir $u = \\ln x$ et $v\' = x^n$',
`Déterminer une primitive sur $]0 ; +\\infty[$ de $f(x) = ${xn}\\ln x$.`,
ans,
[
[`$${this.poly([[this.frac(1, m), `x^{${m}}\\ln x`], [this.frac(1, m * m), `x^{${m}}`]]).replace(/\^\{(\d)\}/g, '^$1')}${C}$`, "Dérive cette expression : les termes sans logarithme se compensent-ils ? Reprends la formule $\\int uv' = uv - \\int u'v$."],
[`$${this.poly([[this.frac(1, m), `x^{${m}}\\ln x`], [this.frac(-1, m), `x^{${m}}`]]).replace(/\^\{(\d)\}/g, '^$1')}${C}$`, "Le terme avec le logarithme est juste. Pour l'autre, il reste une puissance de $x$ à intégrer : une division manque."],
[`$${this.poly([[n, `${n === 1 ? '' : n === 2 ? 'x' : `x^${n - 1}`}\\ln x`], [1, n === 1 ? '' : n === 2 ? 'x' : `x^${n - 1}`]])}${C}$`, "Tu as dérivé $f$. On cherche au contraire une fonction dont la dérivée est $f$."],
[`$${this.poly([[this.frac(1, m), `x^{${m}}`], [-1, 'x']]).replace(/\^\{(\d)\}/g, '^$1')}${C}$`, "Dérive cette expression : le logarithme de $f$ n'apparaît pas. Choisis $u(x) = \\ln x$ dans l'intégration par parties."]
],
`Pose $u(x) = \\ln x$ et $v'(x) = ${xn}$, donc $u'(x) = \\frac{1}{x}$ et $v(x) = \\frac{x^${m}}{${m}}$.`,
'$\\int u v\' = uv - \\int u\' v$.',
`On pose $u(x) = \\ln x$ et $v'(x) = ${xn}$, d'où $u'(x) = \\frac{1}{x}$ et $v(x) = \\frac{x^${m}}{${m}}$. Par IPP : $\\int ${xn}\\ln x \\, dx = \\frac{x^${m}}{${m}}\\ln x - \\int \\frac{x^${n === 1 ? '' : n}}{${m}} \\, dx = ${ans.slice(1, -1)}$.`.replace('x^}', 'x}')
), this._L1tup([[1, m], [-1, m * m]]), `Écrire $F(x) = \\alpha x^${m}\\ln x + \\beta x^${m}$ et saisir (α ; β), par exemple (1/2;-1/4).`);
}
const a = this.randChoice(fam === 'xexp' ? [-3, -2, -1, 1, 2, 3, 4, 5] : [1, 2, 3, 4, 5]);
const ia = this.frac(1, a);
const b = fam === 'xexp' ? this.randInt(-3, 3) : 0;
const ia2 = this.frac(1, a * a);
const kk = fam === 'xexp' ? 1 : this.randChoice([1, 1, 2, 3, 4, -1, -2, -3]);
const kx = this.coefStr(kk, 'x');
const ik = this.frac(kk, a); const ik2 = this.frac(kk, a * a);
const nik = this.frac(-kk, a); const nik2 = this.frac(-kk, a * a);
let ans; let d; let uv; let sol;
if (fam === 'xexp') {
const e = `e^{${arg(a)}}`;
const P = (c1, c0) => { const inn = this.poly([[c1, 'x'], [c0, '']]); return `${/ /.test(inn) ? `\\left(${inn}\\right)` : inn}${e}${C}`; };
const xb = this.poly([[1, 'x'], [b, '']]);
ans = `$${P(ia, this.frac(a * b - 1, a * a))}$`;
d = [
[`$${P(ia, this.frac(a * b + 1, a * a))}$`, "Reprends la formule : $\\int u'v$ se retranche de $uv$. Dérive ta réponse pour vérifier."],
[`$${P(ia, this.frac(b - 1, a))}$`, `L'exponentielle est intégrée deux fois : une fois pour $v$, une autre dans $\\int u'v$. Le facteur dû à $${arg(a)}$ manque la seconde fois.`],
[`$${P(a, a * b - 1)}$`, `Tu as pris pour $v$ la dérivée de $${e}$. Il en faut une primitive.`],
[`$${P(1, this.frac(a * b - 1, a))}$`, "Dérive ta réponse : tu retrouves $f$ à un facteur près. D'où vient-il ?"],
[`$${P(ia, this.frac(-1, a * a))}$`, `Le terme constant de $u(x) = ${xb}$ s'est perdu en route. Développe $uv$ en entier.`],
[`$${P(1, b)}$`, "C'est la fonction $f$ elle-même, à une constante près. Sa dérivée est-elle $f$ ?"],
[`$${P(ia, this.frac(b, a))}$`, "C'est seulement le produit $uv$. Il reste à retrancher $\\int u'v$."]
];
uv = `$u(x) = ${xb}$ et $v'(x) = ${e}$, donc $u'(x) = 1$ et $v(x) = ${this.coefStr(ia, e)}$`;
sol = `$\\int (${xb})${e} \\, dx = ${this.coefStr(ia, `(${xb})` + e)} - \\int ${this.coefStr(ia, e)} \\, dx = ${ans.slice(1, -1)}$`;
} else if (fam === 'xcos') {
const s = `\\sin(${arg(a)})`; const c = `\\cos(${arg(a)})`;
ans = `$${this.poly([[ik, 'x' + s], [ik2, c]])}${C}$`;
const xs = "Dérive le terme en $x\\cos$ de ta réponse : tu obtiens un terme en $x\\sin$, alors que $f$ contient $x\\cos$.";
d = [
[`$${this.poly([[nik, 'x' + s], [ik2, c]])}${C}$`, `Vérifie le signe de $v$ : quelle fonction a pour dérivée $${c}$ ?`],
[`$${this.poly([[ik2, 'x' + c], [nik, s]])}${C}$`, xs],
[`$${this.poly([[ik, 'x' + c], [ik2, s]])}${C}$`, xs],
[`$${this.poly([[ik2, 'x' + s], [ik, c]])}${C}$`, "Les deux coefficients sont échangés : lequel des deux termes demande deux intégrations successives ?"],
[`$${this.poly([[ik, 'x' + s], [nik2, c]])}${C}$`, "Vérifie le signe du second terme : on retranche $\\int u'v$, et une primitive de $\\sin$ est $-\\cos$."],
[`$${this.poly([[ik, 'x' + s], [ik, c]])}${C}$`, "Le second terme demande une intégration de plus, donc une division de plus. Dérive ta réponse pour le voir."],
[`$${this.poly([[kk * a, 'x' + s], [kk, c]])}${C}$`, `Dérive ta réponse : le facteur $${a}$ de $${arg(a)}$ doit se simplifier, et non s'ajouter.`]
];
uv = `$u(x) = ${kx}$ et $v'(x) = ${c}$, donc $u'(x) = ${kk}$ et $v(x) = ${this.coefStr(ia, s)}$`;
sol = `$\\int ${kx}${c} \\, dx = ${this.coefStr(ik, 'x' + s)} - \\int ${this.coefStr(ik, s)} \\, dx = ${ans.slice(1, -1)}$`;
} else {
const s = `\\sin(${arg(a)})`; const c = `\\cos(${arg(a)})`;
ans = `$${this.poly([[nik, 'x' + c], [ik2, s]])}${C}$`;
d = [
[`$${this.poly([[nik, 'x' + s], [ik2, c]])}${C}$`, "Dérive le terme en $x\\sin$ de ta réponse : tu obtiens un terme en $x\\cos$, alors que $f$ contient $x\\sin$."],
[`$${this.poly([[ik2, 'x' + c], [nik, s]])}${C}$`, "Dérive le terme en $x\\cos$ de ta réponse : retrouves-tu $f$, avec son signe et son coefficient ?"],
[`$${this.poly([[ik, 'x' + c], [ik2, s]])}${C}$`, `Vérifie le signe de $v$ : quelle fonction a pour dérivée $${s}$ ?`],
[`$${this.poly([[nik, 'x' + c], [nik2, s]])}${C}$`, "Vérifie le signe du second terme : on retranche $\\int u'v$, et $v$ porte déjà un signe moins."],
[`$${this.poly([[nik, 'x' + c], [ik, s]])}${C}$`, "Le second terme demande une intégration de plus, donc une division de plus. Dérive ta réponse pour le voir."],
[`$${this.poly([[-kk * a, 'x' + c], [kk, s]])}${C}$`, `Dérive ta réponse : le facteur $${a}$ de $${arg(a)}$ doit se simplifier, et non s'ajouter.`]
];
uv = `$u(x) = ${kx}$ et $v'(x) = ${s}$, donc $u'(x) = ${kk}$ et $v(x) = ${this.coefStr(this.frac(-1, a), c)}$`;
sol = `$\\int ${kx}${s} \\, dx = ${this.coefStr(nik, 'x' + c)} + \\int ${this.coefStr(ik, c)} \\, dx = ${ans.slice(1, -1)}$`;
}
const fx = fam === 'xexp' ? `${b === 0 ? 'x' : `(${this.poly([[1, 'x'], [b, '']])})`}e^{${arg(a)}}` : fam === 'xcos' ? `${kx}\\cos(${arg(a)})` : `${kx}\\sin(${arg(a)})`;
const ein = fam === 'xexp'
? [this._L1tup([[1, a], [a * b - 1, a * a]]), `Écrire $F(x) = (\\alpha x + \\beta)e^{${arg(a)}}$ et saisir (α ; β), par exemple (1/2;-3/4).`]
: fam === 'xcos'
? [this._L1tup([[kk, a], [kk, a * a]]), `Écrire $F(x) = \\alpha x\\sin(${arg(a)}) + \\beta\\cos(${arg(a)})$ et saisir (α ; β), par exemple (1/2;-3/4).`]
: [this._L1tup([[-kk, a], [kk, a * a]]), `Écrire $F(x) = \\alpha x\\cos(${arg(a)}) + \\beta\\sin(${arg(a)})$ et saisir (α ; β), par exemple (1/2;-3/4).`];
return this._L1x(this.makeMcq(
'L1-INT', 2, 'Intégration par parties',
'Choisir $u$ et $v\'$ et appliquer $\\int uv\' = uv - \\int u\'v$',
`Déterminer une primitive sur $\\mathbb{R}$ de $f(x) = ${fx}$.`,
ans, d,
`Pose ${uv}.`,
'Formule : $\\int u v\' = u v - \\int u\' v$.',
`On pose ${uv}. Par intégration par parties : ${sol}.`
), ein[0], ein[1]);
}
if (tier === 3) {
const fam = this.randChoice(['des', 'des', 'lnquot', 'power']);
if (fam === 'des') {
const p = this.randInt(-4, 3);
const q = p + this.randInt(1, 4);
const al = this.randInt(0, 3);
let be = this.randInt(-5, 5);
if (al * p + be === 0 || al * q + be === 0) be += 1;
if (al * p + be === 0 || al * q + be === 0) be += 1;
const A = R.Q(al * p + be, p - q);
const B = R.Q(al * q + be, q - p);
const den = `${this._L1fac(p, 'x')}${this._L1fac(q, 'x')}`;
const num = this.poly([[al, 'x'], [be, '']]);
const AB = (x, y) => `$a = ${R.s(x)}$ et $b = ${R.s(y)}$`;
return this._L1x(this.makeMcq(
'L1-INT', 3, 'Décomposition en éléments simples',
'Décomposer une fraction rationnelle pour l\'intégrer',
`Déterminer les réels $a$ et $b$ tels que, pour tout $x \\notin \\{${p}, ${q}\\}$ : $\\dfrac{${num}}{${den}} = \\dfrac{a}{${this.poly([[1, 'x'], [-p, '']])}} + \\dfrac{b}{${this.poly([[1, 'x'], [-q, '']])}}$.`,
AB(A, B),
[
[AB(B, A), `Les deux valeurs sont échangées : $a$ est au-dessus de $${this.poly([[1, 'x'], [-p, '']])}$, il se calcule donc avec la valeur de $x$ qui annule ce facteur.`],
[AB(R.neg(A), R.neg(B)), q === 0 ? `Vérifie le signe du quotient : le numérateur et l'autre facteur sont pris tous les deux en $x = ${p}$.` : `Vérifie le signe de l'autre facteur : que vaut $${this.poly([[1, 'x'], [-q, '']])}$ pour $x = ${p}$ ?`],
[AB(R.Q(al * p + be), R.Q(al * q + be)), "Ce sont les valeurs du numérateur. Il faut encore les diviser par la valeur de l'autre facteur."],
[AB(A, R.neg(B)), p === 0 ? `La valeur de $a$ est juste. Pour $b$, vérifie le signe du quotient : le numérateur et l'autre facteur sont pris tous les deux en $x = ${q}$.` : `La valeur de $a$ est juste. Pour $b$, que vaut $${this.poly([[1, 'x'], [-p, '']])}$ quand $x = ${q}$ ? Attention au signe.`]
],
`Multiplie par $${this._L1fac(p, 'x')}$ puis évalue en $x = ${p}$ pour obtenir $a$.`,
`De même, multiplie par $${this._L1fac(q, 'x')}$ et évalue en $x = ${q}$.`,
`$a = \\left.\\dfrac{${num}}{${this.poly([[1, 'x'], [-q, '']])}}\\right|_{x = ${p}} = \\dfrac{${al * p + be}}{${p} - ${this.paren(q)}} = ${R.s(A)}$ et $b = \\left.\\dfrac{${num}}{${this.poly([[1, 'x'], [-p, '']])}}\\right|_{x = ${q}} = \\dfrac{${al * q + be}}{${q} - ${this.paren(p)}} = ${R.s(B)}$. On en déduit une primitive $${this.coefStr(R.s(A), `\\ln|${this.poly([[1, 'x'], [-p, '']])}|`)} ${B[0] < 0 ? '-' : '+'} ${this.coefStr(R.s([Math.abs(B[0]), B[1]]), `\\ln|${this.poly([[1, 'x'], [-q, '']])}|`)}$.`
), this._L1tup([A, B]), 'Saisir (a ; b), par exemple (2;-1/3).');
}
if (fam === 'lnquot') {
const m = this.randInt(1, 6);
const c = this.randInt(1, 9);
const k = this.randInt(1, 5);
const top = k * k + c;
const g = this.gcd(top, c);
const ratio = c / g === 1 ? `${top / g}` : `\\frac{${top / g}}{${c / g}}`;
const lnr = c / g === 1 ? `\\ln(${ratio})` : `\\ln\\left(${ratio}\\right)`;
const coef = this.frac(m, 2);
const ans = I(this.coefStr(coef, lnr));
return this.makeMcq(
'L1-INT', 3, 'Changement de variable $u = x^2 + c$',
'Reconnaître une forme $\\frac{u\'}{u}$',
`Calculer $I = \\displaystyle\\int_0^{${k}} \\frac{${m === 1 ? '' : m}x}{x^2 + ${c}} \\, dx$.`,
ans,
[
[m, top / c, I(this.coefStr(m, lnr)), "Avec $du = 2x \\, dx$, que devient $x \\, dx$ ? Un facteur a été oublié."],
[m / 2, top, I(this.coefStr(coef, `\\ln(${top})`)), `La borne $x = 0$ compte aussi : que vaut $\\ln(x^2 + ${c})$ en $0$ ?`],
[m / 2, k * k, I(this.coefStr(coef, `\\ln(${k * k})`)), `La constante $${c}$ a disparu : c'est $x^2 + ${c}$ qui se trouve dans le logarithme, aux deux bornes.`],
[m / 4, top / c, I(this.coefStr(this.frac(m, 4), lnr)), "Le facteur $\\frac{1}{2}$ qui vient de $du = 2x \\, dx$ ne doit intervenir qu'une fois."],
[m / 2, c / top, I(`-${this.coefStr(coef, lnr)}`), "La fonction à intégrer est positive sur cet intervalle : quel est le signe de l'intégrale ?"]
]
.map(([q, x, s, msg]) => [q * Math.log(x), s, msg])
.filter(([v], i, l) => Math.abs(v - m / 2 * Math.log(top / c)) > 1e-9 && l.findIndex(([w]) => Math.abs(w - v) < 1e-9) === i)
.map(([, s, msg]) => [s, msg]),
`Pose $u = x^2 + ${c}$, donc $du = 2x \\, dx$.`,
`$\\frac{${m === 1 ? '' : m}x}{x^2 + ${c}} = ${coef === '1' ? '' : coef} \\cdot \\frac{2x}{x^2 + ${c}}$.`,
`Avec $u = x^2 + ${c}$ ($du = 2x \\, dx$), l'intégrande est $${coef === '1' ? '' : coef} \\cdot \\frac{u'}{u}$ : $I = ${coef === '1' ? '' : coef}\\left[\\ln(x^2 + ${c})\\right]_0^{${k}} = ${coef === '1' ? '' : coef}\\left(\\ln ${top} - \\ln ${c}\\right) = ${this.coefStr(coef, lnr)}$.`
);
}
const n = this.randInt(2, 6);
const c = this.randInt(1, 5);
const den = 2 * (n + 1);
const ans = `$\\dfrac{(x^2 + ${c})^{${n + 1}}}{${den}} + C$`;
return this._L1x(this.makeMcq(
'L1-INT', 3, 'Primitive de la forme $u\'u^n$',
'Reconnaître une dérivée composée',
`Déterminer une primitive sur $\\mathbb{R}$ de $f(x) = x(x^2 + ${c})^{${n}}$.`,
ans,
[`$\\dfrac{(x^2 + ${c})^{${n + 1}}}{${n + 1}} + C$`, `$\\dfrac{x^2(x^2 + ${c})^{${n + 1}}}{${den}} + C$`, `$${2 * n}x${this.pow(`(x^2 + ${c})`, n - 1)} + C$`, `$\\dfrac{(x^2 + ${c})^{${n - 1}}}{${2 * (n - 1)}} + C$`.replace('\\dfrac{(x^2 + ' + c + ')^{1}}{2}', '\\dfrac{x^2 + ' + c + '}{2}')],
`Avec $u(x) = x^2 + ${c}$, on a $u'(x) = 2x$.`,
`$f = \\frac{1}{2} u' u^{${n}}$ et une primitive de $u'u^n$ est $\\frac{u^{n+1}}{n+1}$.`,
`Avec $u(x) = x^2 + ${c}$ : $f(x) = \\frac{1}{2} \\cdot 2x(x^2 + ${c})^{${n}} = \\frac{1}{2}u'(x)u(x)^{${n}}$, donc $F(x) = \\frac{1}{2} \\cdot \\frac{(x^2 + ${c})^{${n + 1}}}{${n + 1}} = \\frac{(x^2 + ${c})^{${n + 1}}}{${den}}$ (à une constante près).`
), `1/${den}`, `Écrire $F(x) = k(x^2 + ${c})^{${n + 1}}$ et saisir k (fraction irréductible), par exemple 1/8.`);
}
const fam = this.randChoice(['pow', 'pow', 'pow', 'harm', 'atan', 'atan', 'exp', 'exp']);
const L = (v) => `$\\ell = ${v}$`;
if (fam === 'pow') {
const p = this.randInt(1, 9);
const a = this.randInt(1, 9);
const val = R.Q(a, p + 1);
const kp = p === 1 ? 'k' : `k^${p}`;
return this.makeMcq(
'L1-INT', 4, 'Somme de Riemann',
'Reconnaître une somme de Riemann et la convertir en intégrale',
`Déterminer $\\ell = \\lim\\limits_{n \\to +\\infty} \\displaystyle\\sum_{k=1}^{n} \\frac{${a === 1 ? '' : a}${kp}}{n^{${p + 1}}}$.`,
L(R.s(val)),
[L(R.s(R.Q(a, p))), L(R.s(R.Q(a, p + 2))), L(R.s(R.Q(a))), L('+\\infty'), L('0')],
`Écris la somme sous la forme $\\frac{1}{n}\\sum_{k=1}^{n} f\\left(\\frac{k}{n}\\right)$.`,
`Ici $f(x) = ${this.coefStr(a, p === 1 ? 'x' : `x^${p}`)}$ sur $[0 ; 1]$.`,
`$\\sum_{k=1}^{n} \\frac{${a === 1 ? '' : a}${kp}}{n^{${p + 1}}} = \\frac{1}{n}\\sum_{k=1}^{n} ${this.coefStr(a, p === 1 ? '\\frac{k}{n}' : `\\left(\\frac{k}{n}\\right)^${p}`)} \\to \\int_0^1 ${this.coefStr(a, p === 1 ? 'x' : `x^${p}`)} \\, dx = ${R.s(val)}$ : somme de Riemann de $f(x) = ${this.coefStr(a, p === 1 ? 'x' : `x^${p}`)}$, continue sur $[0 ; 1]$.`
);
}
if (fam === 'harm') {
const a = this.randInt(1, 8);
return this.makeMcq(
'L1-INT', 4, 'Somme de Riemann et logarithme',
'Reconnaître une somme de Riemann sur $[0 ; a]$',
`Déterminer $\\ell = \\lim\\limits_{n \\to +\\infty} \\displaystyle\\sum_{k=1}^{${a === 1 ? 'n' : a + 'n'}} \\frac{1}{n + k}$.`,
L(`\\ln(${a + 1})`),
[
a === 1 ? [L('\\frac{1}{2}'), "C'est $n$ fois le plus petit terme de la somme : une valeur qu'elle dépasse dès que $n \\geq 2$, pas sa limite."] : [L(`\\ln(${a})`), "Évalue la primitive de $\\frac{1}{1 + x}$ à la borne supérieure, sans oublier le $1$."],
[L(`${a}`), `C'est la longueur de l'intervalle $[0 ; ${a}]$. Cela suppose que la fonction $\\frac{1}{1 + x}$ reste égale à $1$.`],
[L('0'), "Chaque terme tend vers $0$, mais il y en a de plus en plus. Cherche une somme de Riemann."],
[L(`\\ln(${a + 2})`), "Vérifie la borne supérieure : que vaut $\\frac{k}{n}$ pour la dernière valeur de $k$ ?"],
[L('+\\infty'), `Chaque terme est inférieur à $\\frac{1}{n}$, et il y en a ${a === 1 ? '$n$' : `$${a}n$`} : la somme peut-elle dépasser $${a}$ ?`]
],
'Factorise par $n$ au dénominateur : $\\frac{1}{n + k} = \\frac{1}{n} \\cdot \\frac{1}{1 + k/n}$.',
`C'est une somme de Riemann de $x \\mapsto \\frac{1}{1 + x}$ sur $[0 ; ${a}]$, de pas $\\frac{1}{n}$.`,
`$\\sum_{k=1}^{${a === 1 ? 'n' : a + 'n'}} \\frac{1}{n} \\cdot \\frac{1}{1 + \\frac{k}{n}} \\to \\int_0^{${a}} \\frac{dx}{1 + x} = \\ln(${a + 1})$.`
);
}
if (fam === 'atan') {
const a = this.randInt(1, 8);
const ans = a === 1 ? '\\frac{\\pi}{4}' : `\\frac{\\arctan(${a})}{${a}}`;
return this.makeMcq(
'L1-INT', 4, 'Somme de Riemann et arctangente',
'Identifier la fonction intégrée dans une somme de Riemann',
`Déterminer $\\ell = \\lim\\limits_{n \\to +\\infty} \\displaystyle\\sum_{k=1}^{n} \\frac{n}{n^2 + ${a === 1 ? '' : a * a}k^2}$.`,
L(ans),
[
a === 1 ? [L('\\frac{\\pi}{2}'), "C'est la limite de $\\arctan$ en $+\\infty$. Ici, $\\frac{k}{n}$ reste entre $0$ et $1$."] : [L(`\\arctan(${a})`), `Dérive $\\arctan(${arg(a)})$ : retrouves-tu exactement la fonction à intégrer ? Un facteur manque.`],
a === 1 ? [L('\\ln(2)'), "C'est l'intégrale de $\\frac{1}{1 + x}$ sur $[0 ; 1]$. Regarde la puissance de $\\frac{k}{n}$ au dénominateur."] : [L(`\\frac{\\pi}{${4 * a}}`), `Le facteur est juste, mais $\\frac{\\pi}{4}$ est la valeur de $\\arctan(1)$. Que vaut $${arg(a)}$ à la borne $x = 1$ ?`],
[L('1'), "Cela suppose que chaque terme vaut $\\frac{1}{n}$. Or les termes diminuent quand $k$ augmente."],
[L(`\\frac{1}{${a * a + 1}}`), "C'est $n$ fois le dernier terme, le plus petit : une valeur que la somme dépasse dès que $n \\geq 2$, pas sa limite."]
],
'Écris $\\frac{n}{n^2 + c k^2} = \\frac{1}{n} \\cdot \\frac{1}{1 + c(k/n)^2}$.',
`Primitive : $\\int \\frac{dx}{1 + ${a === 1 ? '' : a * a}x^2} = ${a === 1 ? '' : `\\frac{1}{${a}}`}\\arctan(${arg(a)})$.`,
`$\\sum_{k=1}^{n} \\frac{1}{n} \\cdot \\frac{1}{1 + ${a === 1 ? '' : a * a}\\left(\\frac{k}{n}\\right)^2} \\to \\int_0^1 \\frac{dx}{1 + ${a === 1 ? '' : a * a}x^2} = ${ans}$.`
);
}
const a = this.randChoice([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6]);
const ea = a === 1 ? 'e' : `e^{${a}}`;
const good = a === 1 ? 'e - 1' : a === -1 ? '1 - e^{-1}' : a > 0 ? `\\frac{e^{${a}} - 1}{${a}}` : `\\frac{1 - e^{${a}}}{${-a}}`;
const dists = [
[L(ea), `C'est la valeur de $e^{${arg(a)}}$ en $x = 1$. Il faut l'intégrale de cette fonction sur $[0 ; 1]$, donc une primitive prise aux deux bornes.`],
[L('1'), `C'est la valeur de $e^{${arg(a)}}$ en $x = 0$. Or la fonction varie sur $[0 ; 1]$ : la limite est son intégrale.`],
[L(`${ea} + 1`), "Dans une intégrale, on retranche la valeur de la primitive en $0$, on ne l'ajoute pas." + (a === 1 ? '' : ' Vérifie aussi la primitive.')],
a === 1 ? [L('\\frac{e}{2}'), "Une primitive de $e^x$ est $e^x$ : d'où viendrait un facteur $\\frac{1}{2}$ ? N'oublie pas la borne $0$."]
: a > 0 ? [L(`\\frac{${ea} + 1}{${a}}`), "La primitive est juste, mais on retranche sa valeur en $0$, on ne l'ajoute pas."]
: [L(a === -1 ? 'e - 1' : `\\frac{e^{${-a}} - 1}{${-a}}`), `C'est le résultat obtenu avec $e^{${arg(-a)}}$. Vérifie le signe de l'exposant.`],
[L(a === 1 ? 'e' : `${ea} - 1`), `Dérive $e^{${arg(a)}}$ : ce n'est pas encore une primitive de la fonction à intégrer. Quel facteur manque ?`]
];
return this.makeMcq(
'L1-INT', 4, 'Somme de Riemann et exponentielle',
'Calculer la limite d\'une somme de Riemann',
`Déterminer $\\ell = \\lim\\limits_{n \\to +\\infty} \\dfrac{1}{n}\\displaystyle\\sum_{k=0}^{n-1} e^{${a === 1 ? '' : a === -1 ? '-' : a}k/n}$.`,
L(good),
dists,
'Somme de Riemann (à gauche) de $f(x) = e^{' + arg(a) + '}$ sur $[0 ; 1]$.',
`Une primitive de $e^{${arg(a)}}$ est $${this.coefStr(this.frac(1, a), `e^{${arg(a)}}`)}$.`,
`Avec $f(x) = e^{${arg(a)}}$ continue sur $[0 ; 1]$ : $\\ell = \\int_0^1 e^{${arg(a)}} \\, dx = \\left[${this.coefStr(this.frac(1, a), `e^{${arg(a)}}`)}\\right]_0^1 = ${good}$.`
);
},
generateL2_ING(tier) {
const more = this._L23_more('L2ING', tier);
if (more) return more;
if (tier === 1) {
const fam = this.randChoice(['inf', 'zero']);
let p, q;
if (fam === 'inf') {
do { q = this.randInt(1, 4); p = this.randInt(q + 1, 4 * q + 2); } while (this.gcd(p, q) !== 1);
} else {
do { q = this.randInt(2, 5); p = this.randInt(1, q - 1); } while (this.gcd(p, q) !== 1);
}
const alpha = this.frac(p, q);
const xa = q === 1 ? `x^${p}` : `x^{${alpha}}`;
const val = fam === 'inf' ? this.frac(q, p - q) : this.frac(q, q - p);
const I = fam === 'inf' ? `\\int_1^{+\\infty} \\frac{dx}{${xa}}` : `\\int_0^1 \\frac{dx}{${xa}}`;
return this.makeMcq('L2-ING', 1, 'Intégrale de Riemann de référence',
'Calculer $\\int \\frac{dx}{x^{\\alpha}}$ en $+\\infty$ ou en $0$',
`Justifier la convergence et calculer $I = ${I}$.`,
`$I = ${val}$`,
[fam === 'inf' ? this.frac(q, q - p) : this.frac(q, p - q), this.frac(p, q), this.frac(q, p), this.frac(q, p + q), 'Diverge'].map((x) => x === 'Diverge' ? 'L\'intégrale diverge' : `$I = ${x}$`),
fam === 'inf' ? '$\\int_1^{+\\infty} \\frac{dx}{x^{\\alpha}}$ converge si et seulement si $\\alpha > 1$.' : '$\\int_0^1 \\frac{dx}{x^{\\alpha}}$ converge si et seulement si $\\alpha < 1$.',
`Une primitive de $x^{-\\alpha}$ est $\\frac{x^{1 - \\alpha}}{1 - \\alpha}$ avec ici $\\alpha = ${alpha}$.`,
fam === 'inf'
? `$\\alpha = ${alpha} > 1$ : $\\int_1^{A} \\frac{dx}{${xa}} = \\frac{1 - A^{1 - \\alpha}}{\\alpha - 1} \\to \\frac{1}{\\alpha - 1} = ${val}$.`
: `$\\alpha = ${alpha} < 1$ : $\\int_{\\varepsilon}^{1} \\frac{dx}{${xa}} = \\frac{1 - \\varepsilon^{1 - \\alpha}}{1 - \\alpha} \\to \\frac{1}{1 - \\alpha} = ${val}$.`
);
}
if (tier === 2) {
const n = this.randInt(0, 3), a = this.randInt(1, 5);
const fact = [1, 1, 2, 6][n];
const ex = `e^{${this.coefStr(-a, 'x')}}`;
const integrand = n === 0 ? ex : `${this.pow('x', n)} ${ex}`;
const ans = this.frac(fact, a ** (n + 1));
return this.makeMcq('L2-ING', 2, 'Intégrale généralisée avec exponentielle',
'Calculer $\\int_0^{+\\infty} x^n e^{-ax} \\, dx$ par intégrations par parties',
`Calculer $I = \\int_0^{+\\infty} ${integrand} \\, dx$.`,
`$I = ${ans}$`,
[[this.frac(fact, a ** n), `Il manque un facteur $\\frac{1}{${a}}$ : chaque intégration de l'exponentielle en fournit un, y compris la toute dernière.`], [this.frac(1, a ** (n + 1)), `La puissance de $${a}$ est bonne, mais dériver $x^${n}$ à chaque intégration par parties fait sortir des facteurs qui ont disparu ici.`], [this.frac(fact * a, 1), `Plus le coefficient de $-x$ dans l'exponentielle est grand, plus l'intégrale est petite : ce nombre doit donc diviser, pas multiplier.`], [this.frac(n + 1, a ** (n + 1)), n === 1 ? 'Dériver $x$ une seule fois donne le facteur $1$ : d\'où viendrait le nombre $2$ ?' : `Les dérivations successives de $x^{${n}}$ font sortir les facteurs $${n}$, puis $${n - 1}$, etc. Le nombre $${n + 1}$, utilisé ici, n'en fait pas partie.`], [this.frac(fact, a ** (n + 2)), `Il y a un facteur $\\frac{1}{${a}}$ de trop. Contrôle sur un cas simple : que vaut l'intégrale de l'exponentielle seule ?`], ...(a === 1 ? [['+\\infty', `Un intervalle infini ne donne pas toujours une intégrale infinie : comment l'exponentielle se comporte-t-elle en $+\\infty$ face aux puissances de $x$ ?`], ['0', `La fonction intégrée est strictement positive sur $]0 ; +\\infty[$ : son intégrale peut-elle être nulle ?`], [`-${ans}`, `La fonction intégrée est positive, donc son intégrale aussi. Revoir le signe de la primitive de l'exponentielle.`]] : [])].map(([x, m]) => [`$I = ${x}$`, m]),
n === 0 ? `Une primitive de $${ex}$ est $${a === 1 ? '-' : this.frac(-1, a)}${ex}$.` : 'Intègre par parties en dérivant la puissance de $x$ (les termes de bord sont nuls).',
'$\\int_0^{+\\infty} x^n e^{-ax} \\, dx = \\frac{n!}{a^{n+1}}$ (récurrence sur $n$).',
`Par ${n === 0 ? 'calcul direct' : `$${n}$ intégration${n > 1 ? 's' : ''} par parties`}, $I = \\frac{${n}!}{${a}^{${n + 1}}} = ${ans}$.`.replace(`^{1}`, '')
);
}
if (tier === 3) {
const p = this.randInt(0, 3), q = this.randInt(Math.max(p, 1), p + 3), c = this.randInt(1, 5);
const d = q - p;
const numer = p === 0 ? '1' : this.pow('x', p);
const eq = d === 0 ? '1' : `\\frac{1}{${this.pow('x', d)}}`;
const S = {
conv: `Converge : $f(x) \\sim ${eq}$ en $+\\infty$, intégrable (Riemann, exposant $> 1$)`,
div: `Diverge : $f(x) \\sim ${eq}$ en $+\\infty$, non intégrable (exposant $\\leq 1$)`,
fake: 'Converge car $f(x) \\to 0$ en $+\\infty$',
cont: 'Converge car $f$ est continue sur $[1 ; +\\infty[$',
nc: 'On ne peut pas conclure sans calculer une primitive de $f$'
};
const kind = d >= 2 ? 'conv' : 'div';
return this.makeMcq('L2-ING', 3, 'Nature d\'une intégrale généralisée',
'Utiliser le critère d\'équivalence pour les fonctions positives',
`Quelle est la nature de $\\int_1^{+\\infty} f(x) \\, dx$ avec $f(x) = \\frac{${numer}}{${this.pow('x', q)} + ${c}}$ ?`,
S[kind], Object.keys(S).filter((k) => k !== kind && !(kind === 'div' && d === 0 && k === 'fake')).map((k) => [S[k], { conv: 'L\'équivalent est juste. Reste à lire l\'exposant de $x$ au dénominateur ($0$ pour une constante) : dépasse-t-il strictement $1$ ?', div: 'L\'équivalent est juste. Reste à lire l\'exposant de $x$ au dénominateur et à le comparer à $1$ : de quel côté est-il ?', fake: 'Tendre vers $0$ ne suffit pas : $\\frac{1}{\\sqrt{x}}$ tend vers $0$ et son intégrale sur $[1 ; +\\infty[$ diverge. C\'est la vitesse de décroissance qui compte.', cont: 'La continuité garantit l\'intégrale sur chaque segment $[1 ; A]$, pas une limite finie quand $A \\to +\\infty$ : penser à une fonction constante.', nc: 'Aucune primitive n\'est nécessaire : pour une fonction positive, un équivalent simple en $+\\infty$ suffit à conclure.' }[k]]),
'$f$ est continue et positive sur $[1 ; +\\infty[$ : cherche un équivalent en $+\\infty$.',
'$\\int_1^{+\\infty} \\frac{dx}{x^{\\alpha}}$ converge si et seulement si $\\alpha > 1$.',
`$f(x) \\sim ${eq}$ en $+\\infty$. ${d >= 2 ? `Exposant $${d} > 1$ : l'intégrale converge` : `Exposant $${d} \\leq 1$ : l'intégrale diverge`} (critère d'équivalence pour les fonctions positives).`
);
}
const cas = this.randInt(0, 3), toutBeta = [[-3, 1], [-2, 1], [-1, 1], [1, 2], [1, 1], [3, 2], [2, 1], [3, 1], [4, 1], [5, 1]];
const [ap, aq] = this.randChoice(cas === 0 ? [[2, 1], [3, 2], [3, 1], [4, 3], [5, 4], [6, 5]] : cas === 1 ? [[1, 2], [1, 3], [2, 3], [3, 4], [4, 5], [9, 10]] : [[1, 1]]);
const [bp, bq] = this.randChoice(cas < 2 ? toutBeta : cas === 2 ? [[2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [3, 2], [4, 3], [5, 4], [5, 2], [11, 10]] : [[1, 1], [1, 2], [1, 3], [2, 3], [3, 4], [9, 10], [-1, 1], [-2, 1], [-3, 1], [-4, 1]]);
const al = ap / aq, be = bp / bq;
const aStr = this.frac(ap, aq), bStr = this.frac(bp, bq);
const xa = this.pow('x', aStr);
const lnPow = (e) => e === '1' ? '\\ln x' : `(\\ln x)^{${e}}`;
let fx;
if (be < 0) fx = `\\frac{${lnPow(this.frac(-bp, bq))}}{${xa}}`;
else fx = `\\frac{1}{${xa} ${lnPow(bStr)}}`;
const kind = al > 1 ? 'a' : al < 1 ? 'c' : be > 1 ? 'b' : 'd';
const S = {
a: 'Converge (car $\\alpha > 1$)',
b: 'Converge (car $\\alpha = 1$ et $\\beta > 1$)',
c: 'Diverge (car $\\alpha < 1$)',
d: 'Diverge (car $\\alpha = 1$ et $\\beta \\leq 1$)'
};
return Object.assign(this.makeMcq('L2-ING', 4, 'Intégrales de Bertrand',
'Discuter la nature de $\\int_2^{+\\infty} \\frac{dx}{x^{\\alpha}(\\ln x)^{\\beta}}$',
`Quelle est la nature de $\\int_2^{+\\infty} ${fx} \\, dx$ ? (On l'écrit sous la forme $\\frac{1}{x^{\\alpha}(\\ln x)^{\\beta}}$.)`,
S[kind], Object.keys(S).filter((k) => k !== kind).map((k) => S[k]),
`Identifie $\\alpha = ${aStr}$ et $\\beta = ${bStr}$.`,
'Si $\\alpha \\neq 1$, le logarithme est négligeable devant toute puissance ; si $\\alpha = 1$, le changement de variable $u = \\ln x$ ramène à une intégrale de Riemann en $u$.',
kind === 'a' ? `$\\alpha = ${aStr} > 1$ : on compare à $\\frac{1}{x^{\\gamma}}$ avec $1 < \\gamma < \\alpha$, l'intégrale converge.`
: kind === 'c' ? `$\\alpha = ${aStr} < 1$ : $\\frac{1}{x^{\\alpha}(\\ln x)^{\\beta}}$ domine $\\frac{1}{x}$ au voisinage de $+\\infty$, l'intégrale diverge.`
: `$\\alpha = 1$ : avec $u = \\ln x$, on obtient $\\int_{\\ln 2}^{+\\infty} \\frac{du}{u^{\\beta}}$, avec $\\beta = ${bStr}$ : ${kind === 'b' ? 'convergente car $\\beta > 1$' : 'divergente car $\\beta \\leq 1$'}.`
), {
fautes: Object.keys(S).filter((k) => k !== kind).map((k) => ({
a: S[k], m: k === 'a' || k === 'c' ? 'Lis de nouveau l\'exposant de $x$ au dénominateur, puis compare-le avec $1$.'
: al === 1 ? 'Compare de nouveau $\\beta$ avec $1$. Un logarithme au numérateur correspond à un exposant $\\beta$ négatif.'
: 'Le logarithme ne décide que dans le cas limite. Lis d\'abord l\'exposant de $x$ au dénominateur.'
}))
});
},
_cp_fact(n) {
let r = 1;
for (let k = 2; k <= n; k++) r *= k;
return r;
},
gen_capes_06(t) {
if (this._cp_static()) return null;
const C = 'capes-06';
if (t === 1) {
if (Math.random() < 0.3) {
const kg = this.randChoice(['inf', 'zero', 'shift']);
const c0 = this.randNonZero(-9, 9);
if (kg === 'zero') {
const q = this.randInt(2, 6);
return this.makeExact(C, 1, 'Intégrale généralisée en une borne finie',
'Calculer une intégrale généralisée par passage à la limite',
`Calculer $\\displaystyle \\int_0^1 \\frac{${c0}}{t^{1/${q}}}\\,dt$.`,
this._cp_q(c0 * q, q - 1),
'Calcule l\'intégrale sur $[x ; 1]$ avec $0 \\lt x \\lt 1$, puis fais tendre $x$ vers $0$.',
`Une primitive de $t^{-1/${q}}$ est $${this.frac(q, q - 1)}\\,t^{${this.frac(q - 1, q)}}$.`,
`Pour $0 \\lt x \\lt 1$, $\\int_{x}^{1} \\frac{${c0}}{t^{1/${q}}}\\,dt = ${c0 === 1 ? '' : `${this.paren(c0)} \\times `}${this.frac(q, q - 1)}\\left(1 - x^{${this.frac(q - 1, q)}}\\right)$, qui tend vers $${this.frac(c0 * q, q - 1)}$ quand $x \\to 0^+$. La limite est finie, donc l'intégrale converge.`);
}
const p0 = this.randInt(2, 7);
const shifted = kg === 'shift';
const base = shifted ? '(1 + t)' : 't';
const lo = shifted ? 0 : 1;
const upX = `${shifted ? '(1 + x)' : 'x'}^{${1 - p0}}`;
const limFac = p0 === 2 ? (c0 === 1 ? `1 - ${upX}` : `\\left(1 - ${upX}\\right)`) : `\\frac{1 - ${upX}}{${p0 - 1}}`;
return this.makeExact(C, 1, 'Intégrale généralisée sur un intervalle non borné',
'Calculer une intégrale généralisée par passage à la limite',
`Calculer $\\displaystyle \\int_${lo}^{+\\infty} \\frac{${c0}}{${base}^{${p0}}}\\,dt$.`,
this._cp_q(c0, p0 - 1),
`Calcule l'intégrale sur $[${lo} ; x]$, puis fais tendre $x$ vers $+\\infty$.`,
`Une primitive de $${base}^{-${p0}}$ est $${p0 === 2 ? `-${base}^{-1}` : `\\frac{${base}^{${1 - p0}}}{${1 - p0}}`}$.`,
`Pour $x > ${lo}$, $\\int_${lo}^{x} \\frac{${c0}}{${base}^{${p0}}}\\,dt = ${c0 === 1 ? '' : `${this.paren(c0)} \\times `}${limFac}$, qui tend vers $${this.frac(c0, p0 - 1)}$ quand $x \\to +\\infty$ : la limite est finie, donc l'intégrale converge.`);
}
const p = this.randInt(2, 6); const c = this.randNonZero(-5, 5);
const co = (k) => (k === 1 ? '' : k === -1 ? '-' : String(k));
const shift = this.randInt(0, 1) === 1;
if (shift) {
return this.makeExact(C, 1, 'Limite d\'une somme de Riemann',
'Reconnaître une somme de Riemann',
`Calculer $\\displaystyle \\lim_{n \\to +\\infty} \\frac{1}{n}\\sum_{k=1}^{n} ${c === 1 ? '' : c === -1 ? '-' : c}\\left(1 + \\frac{k}{n}\\right)^{${p}}$.`,
this._cp_q(c * (2 ** (p + 1) - 1), p + 1),
'$\\frac{1}{n}\\sum_{k=1}^n f\\left(\\frac{k}{n}\\right) \\to \\int_0^1 f$ pour $f$ continue sur $[0 ; 1]$.',
`Ici $f(x) = ${c === 1 ? '' : c === -1 ? '-' : c}(1 + x)^{${p}}$.`,
`C'est une somme de Riemann de $x \\mapsto ${c === 1 ? '' : c === -1 ? '-' : c}(1 + x)^{${p}}$, continue sur $[0 ; 1]$ : la limite vaut $${c === 1 ? '' : c === -1 ? '-' : c}\\int_0^1 (1 + x)^{${p}}\\,dx = ${this.paren(c)} \\times \\frac{2^{${p + 1}} - 1}{${p + 1}} = ${this.frac(c * (2 ** (p + 1) - 1), p + 1)}$.`);
}
return this.makeExact(C, 1, 'Limite d\'une somme de Riemann',
'Reconnaître une somme de Riemann',
`Calculer $\\displaystyle \\lim_{n \\to +\\infty} \\sum_{k=1}^{n} ${c < 0 ? '-' : ''}\\frac{${co(Math.abs(c))}k^{${p}}}{n^{${p + 1}}}$.`,
this._cp_q(c, p + 1),
'Factorise par $\\frac{1}{n}$ pour faire apparaître $\\left(\\frac{k}{n}\\right)^p$.',
`La somme vaut $\\frac{1}{n}\\sum_{k=1}^n ${co(c)}\\left(\\frac{k}{n}\\right)^{${p}}$.`,
`$\\sum_{k=1}^{n} ${c < 0 ? '-' : ''}\\frac{${co(Math.abs(c))}k^{${p}}}{n^{${p + 1}}} = \\frac{1}{n}\\sum_{k=1}^n f\\left(\\frac{k}{n}\\right)$ avec $f(x) = ${co(c)}x^{${p}}$ continue, d'où la limite $\\int_0^1 ${co(c)}x^{${p}}\\,dx = ${this.frac(c, p + 1)}$.`);
}
if (t === 2) {
if (Math.random() < 0.35) {
const k = this.randInt(1, 9);
if (this.randInt(0, 1) === 1) {
return this.makeExact(C, 2, 'Seuil de convergence d\'une intégrale généralisée',
'Déterminer la nature d\'une intégrale généralisée par équivalent',
`Déterminer le plus petit entier naturel $\\alpha$ pour lequel $\\displaystyle \\int_1^{+\\infty} \\frac{${this.pow('t', k)}}{1 + t^{\\alpha}}\\,dt$ converge.`,
String(k + 2),
'Pour $\\alpha > 0$, cherche un équivalent positif de l\'intégrande en $+\\infty$.',
`L'intégrande est équivalent à $t^{${k} - \\alpha}$ ; compare à $\\int_1^{+\\infty}\\frac{dt}{t^{\\beta}}$.`,
`Pour $\\alpha = 0$, l'intégrande vaut $\\frac{${this.pow('t', k)}}{2}$ et l'intégrale diverge. Pour $\\alpha > 0$, l'intégrande, positif, est équivalent à $t^{${k} - \\alpha}$ en $+\\infty$ : l'intégrale converge si et seulement si $\\alpha - ${k} > 1$, soit $\\alpha > ${k + 1}$. Le plus petit entier convenable est $${k + 2}$.`,
{ instruction: 'Saisir un nombre entier.' });
}
const sinT = k === 1 ? '\\sin t' : `\\sin^{${k}} t`;
return this.makeExact(C, 2, 'Seuil de convergence d\'une intégrale généralisée',
'Déterminer la nature d\'une intégrale généralisée par équivalent',
`Déterminer le plus grand entier naturel $\\alpha$ pour lequel $\\displaystyle \\int_0^1 \\frac{${sinT}}{t^{\\alpha}}\\,dt$ converge.`,
String(k),
'Cherche un équivalent positif de l\'intégrande en $0$.',
`L'intégrande est équivalent à $t^{${k} - \\alpha}$ ; compare à $\\int_0^1\\frac{dt}{t^{\\beta}}$.`,
`Sur $]0 ; 1]$ l'intégrande est positif, équivalent à $t^{${k} - \\alpha}$ en $0$ : l'intégrale converge si et seulement si $\\alpha - ${k} \\lt 1$, soit $\\alpha \\lt ${k + 1}$. Le plus grand entier convenable est $${k}$.`,
{ instruction: 'Saisir un nombre entier.' });
}
const m = this.randInt(1, 10); const n = this.randInt(1, 10);
const num = this._cp_fact(m) * this._cp_fact(n); const den = this._cp_fact(m + n + 1);
return this.makeExact(C, 2, 'Intégrale de type Bêta',
'Intégrer par parties de façon répétée',
`Calculer $\\displaystyle I = \\int_0^1 ${this.pow('t', m)}${this.pow('(1 - t)', n)}\\,dt$.`,
this._cp_q(num, den),
`Intègre par parties en dérivant $${this.pow('(1 - t)', 'n')}$ : $I_{m,n} = \\frac{n}{m + 1}I_{m+1, n-1}$.`,
'On aboutit à $I_{m,n} = \\frac{m!\\,n!}{(m + n + 1)!}$.',
`Par parties, $I_{m,n} = \\left[\\frac{t^{m+1}}{m+1}(1 - t)^n\\right]_0^1 + \\frac{n}{m+1}I_{m+1,n-1} = \\frac{n}{m+1}I_{m+1,n-1}$, et $I_{m+n,0} = \\frac{1}{m+n+1}$. Donc $I = \\frac{${m}!\\,${n}!}{${m + n + 1}!} = ${this.frac(num, den)}$.`);
}
if (t === 3 && this.randInt(0, 2) === 0) {
const p = this.randInt(1, 6);
const c = this.randInt(1, 5);
const isSin = this.randInt(0, 1) === 1;
const ex = 2 * p + 1;
let wn = 1; let wd = 1;
const facts = [];
for (let j = 1; j <= p; j++) { wn *= 2 * j; wd *= 2 * j + 1; facts.push(`\\frac{${2 * j}}{${2 * j + 1}}`); }
const fn = isSin ? '\\sin' : '\\cos';
return this.makeExact(C, 3, 'Intégrales de Wallis',
'Établir et exploiter une relation de récurrence par intégration par parties',
`Calculer $\\displaystyle \\int_0^{\\pi/2} ${c === 1 ? '' : c}${fn}^{${ex}} t\\,dt$.`,
this._cp_q(c * wn, wd),
'Note $W_n = \\int_0^{\\pi/2} \\sin^n t\\,dt$ et écris $\\sin^{n+2} t = \\sin^{n+1} t \\cdot \\sin t$ pour intégrer par parties : tu obtiens une relation entre $W_{n+2}$ et $W_n$.',
isSin ? 'La relation est $W_{n+2} = \\frac{n+1}{n+2}W_n$ ; pour un exposant impair, on part de $W_1 = 1$.' : 'Le changement de variable $u = \\frac{\\pi}{2} - t$ ramène à $W_n$ ; ensuite, $W_{n+2} = \\frac{n+1}{n+2}W_n$ et $W_1 = 1$.',
`${isSin ? '' : `Le changement de variable $u = \\frac{\\pi}{2} - t$ donne $\\int_0^{\\pi/2} \\cos^{${ex}} t\\,dt = W_{${ex}}$. `}Par parties, $W_{n+2} = \\left[-\\sin^{n+1} t\\cos t\\right]_0^{\\pi/2} + (n+1)\\int_0^{\\pi/2} \\sin^n t\\cos^2 t\\,dt = (n+1)(W_n - W_{n+2})$, d'où $W_{n+2} = \\frac{n+1}{n+2}W_n$. Avec $W_1 = 1$ : $W_{${ex}} = ${p > 1 ? `${facts.join(' \\times ')} = ` : ''}${this.frac(wn, wd)}$, et l'intégrale vaut $${this.frac(c * wn, wd)}$.`);
}
if (t === 3) {
if (Math.random() < 0.4) {
const n = this.randInt(1, 6); const a = this.randInt(1, 6);
const ea = a === 1 ? '' : a;
const num = this._cp_fact(n); const den = a ** (n + 1);
return this.makeExact(C, 3, 'Dérivation sous le signe intégrale',
'Dériver une intégrale à paramètre',
`Pour $x > 0$, $G(x) = \\int_0^{+\\infty} e^{-xt}\\,dt = \\frac{1}{x}$. En dérivant sous le signe intégrale, calculer $\\displaystyle \\int_0^{+\\infty} ${this.pow('t', n)}e^{-${ea}t}\\,dt$.`,
this._cp_q(num, den),
'$\\frac{\\partial^k}{\\partial x^k}e^{-xt} = (-t)^k e^{-xt}$.',
`L'intégrale cherchée vaut $${n === 1 ? `-G'(${a})` : `(-1)^{${n}}G^{(${n})}(${a})`}$, avec $G^{(k)}(x) = \\frac{(-1)^k k!}{x^{k+1}}$.`,
`La domination $t^k e^{-xt} \\le t^k e^{-ct}$ sur tout $[c ; +\\infty[$, $c > 0$, justifie la dérivation : $G^{(k)}(x) = (-1)^k\\int_0^{+\\infty} t^k e^{-xt}\\,dt = \\frac{(-1)^k k!}{x^{k+1}}$. Pour $k = ${n}$ et $x = ${a}$ : $\\int_0^{+\\infty} ${this.pow('t', n)}e^{-${ea}t}\\,dt = \\frac{${n}!}{${a}^{${n + 1}}} = ${this.frac(num, den)}$.`);
}
const m = this.randInt(1, 12); const k = this.randInt(1, 5);
const num = (k % 2 ? -1 : 1) * this._cp_fact(k); const den = (m + 1) ** (k + 1);
return this.makeExact(C, 3, 'Dérivation sous le signe intégrale',
'Dériver une intégrale à paramètre',
`Pour $x > -1$, $F(x) = \\int_0^1 t^x\\,dt = \\frac{1}{x + 1}$. En dérivant sous le signe intégrale, calculer $\\displaystyle \\int_0^1 ${this.pow('t', m)}${k === 1 ? '\\ln t' : `(\\ln t)^{${k}}`}\\,dt$.`,
this._cp_q(num, den),
'$\\frac{\\partial^k}{\\partial x^k}t^x = (\\ln t)^k t^x$.',
`L'intégrale cherchée vaut $F^{(${k})}(${m})$, avec $F^{(k)}(x) = \\frac{(-1)^k k!}{(x+1)^{k+1}}$.`,
`La domination sur $[a ; b] \\subset ]-1 ; +\\infty[$ justifie la dérivation : $F^{(k)}(x) = \\int_0^1 (\\ln t)^k t^x\\,dt = \\frac{(-1)^k k!}{(x+1)^{k+1}}$. Pour $k = ${k}$ et $x = ${m}$ : $\\frac{${k % 2 ? '-' : ''}${this._cp_fact(k)}}{${m + 1}^{${k + 1}}} = ${this.frac(num, den)}$.`);
}
if (this.randInt(0, 1)) {
let a2; let b2;
do { a2 = this.randInt(1, 6); b2 = this.randInt(1, 6); } while (a2 === b2);
const isCos = this.randInt(0, 1) === 1;
const S = a2 * a2 + b2 * b2;
const nm = isCos ? a2 * a2 - b2 * b2 : 2 * a2 * b2;
const fn = isCos ? '\\cos' : '\\sin';
const arg = b2 === 1 ? 't' : `${b2}t`;
const expo = a2 === 1 ? 't' : `${a2}t`;
const Fx = isCos ? `\\frac{x}{x^2 + ${b2 * b2}}` : `\\frac{${b2}}{x^2 + ${b2 * b2}}`;
const dF = isCos ? `\\frac{${b2 * b2} - x^2}{(x^2 + ${b2 * b2})^2}` : `-\\frac{${2 * b2}x}{(x^2 + ${b2 * b2})^2}`;
return this.makeExact(C, 4, 'Intégrale oscillante et dérivation par rapport au paramètre',
'Dériver une intégrale généralisée à paramètre sous une hypothèse de domination',
`On admet que, pour tout $x > 0$, $F(x) = \\int_0^{+\\infty} e^{-xt}${fn}(${arg})\\,dt = ${Fx}$. En dérivant sous le signe intégrale, calculer $\\displaystyle \\int_0^{+\\infty} t\\,e^{-${expo}}${fn}(${arg})\\,dt$.`,
this._cp_q(nm, S * S),
'$\\frac{\\partial}{\\partial x}e^{-xt} = -t\\,e^{-xt}$ : l\'intégrale cherchée s\'exprime à l\'aide d\'une valeur de $F\'$.',
`L'intégrale cherchée vaut $-F'(${a2})$ ; dérive $F$ comme un quotient.`,
`Pour $x \\ge c > 0$, $\\left|t\\,e^{-xt}${fn}(${arg})\\right| \\le t\\,e^{-ct}$, intégrable sur $[0 ; +\\infty[$ : le théorème de dérivation sous le signe intégrale s'applique sur tout $[c ; +\\infty[$, donc sur $]0 ; +\\infty[$, et $F'(x) = -\\int_0^{+\\infty} t\\,e^{-xt}${fn}(${arg})\\,dt$. Or $F'(x) = ${dF}$. En $x = ${a2}$, l'intégrale vaut $-F'(${a2}) = ${this.frac(nm, S * S)}$.`);
}
const n = this.randInt(1, 9); const a = this.randInt(2, 9);
const num = this._cp_fact(n); const den = a ** (n + 1);
return this.makeExact(C, 4, 'Intégrale généralisée et fonction Gamma',
'Calculer une intégrale généralisée à l\'aide de $\\Gamma(n+1) = n!$',
`Calculer $\\displaystyle \\int_0^{+\\infty} ${this.pow('t', n)}e^{-${a === 1 ? '' : a}t}\\,dt$.`,
this._cp_q(num, den),
`Pose $u = ${a === 1 ? '' : a}t$.`,
'$\\int_0^{+\\infty} u^n e^{-u}\\,du = \\Gamma(n+1) = n!$.',
`L'intégrale converge : par croissances comparées, $${this.pow('t', n)}e^{-${a === 1 ? '' : a}t} \\le e^{-${a % 2 === 0 ? (a === 2 ? '' : a / 2) + 't' : (a === 1 ? '' : a) + 't/2'}}$ pour $t$ assez grand, et on conclut par comparaison de fonctions positives. Avec $u = ${a === 1 ? '' : a}t$ : $\\int_0^{+\\infty} ${this.pow('t', n)}e^{-${a === 1 ? '' : a}t}\\,dt = \\frac{\\Gamma(${n + 1})}{${a}^{${n + 1}}} = \\frac{${n}!}{${a ** (n + 1)}} = ${this.frac(num, den)}$.`);
},
_L1INT_psa(tier) {
return tier === 2 ? { p: 0.34, f: [this._PSA_intAbs] } : null;
},
_PSA_intAbs() {
const c = this.randInt(-3, 4), p = c - this.randInt(1, 4), q = c + this.randInt(1, 4);
const e = c === 0 ? 'x' : `x ${this.formatSign(-c)}`;
const d1 = (c - p) * (c - p), d2 = (q - c) * (q - c);
return this.makeExact('L1-INT', 2, 'Intégrale d\'une valeur absolue (Chasles)', 'Utiliser la relation de Chasles',
`**Calculer $I = \\displaystyle\\int_{${p}}^{${q}} |${e}| \\, \\mathrm{d}x$.**`,
this._L1in([d1 + d2, 2]),
`Coupe l'intégrale en $${c}$ avec la relation de Chasles : $${e}$ change de signe en ce point.`,
`$I = \\displaystyle\\int_{${p}}^{${c}} (${this.poly([[c, ''], [-1, 'x']])}) \\, \\mathrm{d}x + \\int_{${c}}^{${q}} (${this.poly([[1, 'x'], [-c, '']])}) \\, \\mathrm{d}x$.`,
`La première intégrale vaut $${this.frac(d1, 2)}$ et la seconde $${this.frac(d2, 2)}$ (aires de triangles), donc $I = ${this.frac(d1 + d2, 2)}$.`,
{ instruction: 'Saisir la valeur exacte, sous forme de fraction irréductible si besoin.' });
},
_L2ING_fams(tier) {
return {
1: [this._L2ING_shift, this._L2ING_alpha],
2: [this._L2ING_ippExp, this._L2ING_gaussOdd],
3: [this._L2ING_threshold, this._L2ING_finite],
4: [this._L2ING_bertrandVal, this._L2ING_count]
}[tier];
},
_L2ING_shift() {
const k = this.randInt(2, 4), a = this.randInt(0, 3), b = this.randInt(1, 3), c = this.randInt(1, 6);
const num = c, den = (k - 1) * (a + b) ** (k - 1);
return this.makeMcq('L2-ING', 1, 'Intégrale impropre d\'une puissance',
'Calculer une intégrale convergente sur $[a ; +\\infty[$',
`Calculer $I = \\int_{${a}}^{+\\infty} \\frac{${c}}{(x + ${b})^{${k}}} \\, dx$.`,
`$I = ${this.frac(num, den)}$`,
[[this.frac(c, k * (a + b) ** (k - 1)), 'Le facteur au dénominateur de la primitive est le nouvel exposant, en valeur absolue, et non l\'exposant de départ.'], [this.frac(c, (k - 1) * (a + b) ** k), 'La puissance n\'a pas changé : une primitive de $u^{-k}$ est proportionnelle à $u^{-k+1}$.'], [this.frac(c, (a + b) ** (k - 1)), 'La puissance est juste, mais le facteur $\\frac{1}{k - 1}$ de la primitive est oublié, où $k$ est l\'exposant du dénominateur.'], [this.frac(-num, den), 'La fonction intégrée est strictement positive : l\'intégrale ne peut pas être négative.'], ['0', 'La fonction intégrée est strictement positive : l\'intégrale ne peut pas être nulle.']].map(([x, m]) => [`$I = ${x}$`, m]),
`Une primitive de $(x + ${b})^{-${k}}$ est $\\frac{(x + ${b})^{-${k - 1}}}{-${k - 1}}$.`.replace('{-1}}{-1}', '{-1}}{-1}'),
'Calcule l\'intégrale sur $[a ; A]$, puis fais tendre $A$ vers $+\\infty$.',
`$\\int_{${a}}^{A} \\frac{${c} \\, dx}{(x + ${b})^{${k}}} = ${c === k - 1 ? '' : this.frac(c, k - 1)}\\left(${this.frac(1, (a + b) ** (k - 1))} - \\frac{1}{${this.pow(`(A + ${b})`, k - 1)}}\\right) \\to ${this.frac(num, den)}$ quand $A \\to +\\infty$.`
);
},
_L2ING_alpha() {
const p = this.randInt(0, 3), q = p + this.randInt(1, 4), c = this.randInt(1, 5), d = this.randInt(1, 5);
const N = p === 0 ? String(d + 1) : this.poly([[1, p === 1 ? 'x' : `x^${p}`], [d, '']]);
const D = this.poly([[1, q === 1 ? 'x' : `x^${q}`], [c, '']]);
const al = q - p;
return this.makeMcq('L2-ING', 1, 'Équivalent de Riemann en $+\\infty$',
'Trouver l\'exposant $\\alpha$ tel que $f(x) \\sim \\frac{C}{x^{\\alpha}}$',
`Soit $f(x) = \\frac{${N}}{${D}}$. Déterminer le réel $\\alpha$ tel que $f(x) \\sim \\frac{C}{x^{\\alpha}}$ en $+\\infty$ (avec $C > 0$).`,
`$\\alpha = ${al}$`,
[q + p, q, -al, al + 1].filter((x) => x !== al).map((x) => `$\\alpha = ${x}$`),
'Garde les termes dominants du numérateur et du dénominateur.',
'L\'intégrale $\\int_1^{+\\infty} f$ converge si et seulement si $\\alpha > 1$ (critère de Riemann par équivalence).',
`$f(x) \\sim ${p === 0 ? `\\frac{${d + 1}}{x^{${q}}}` : `\\frac{${this.pow('x', p)}}{x^{${q}}} = \\frac{1}{x^{${al}}}`}$ en $+\\infty$, donc $\\alpha = ${al}$ : l'intégrale $\\int_1^{+\\infty} f$ ${al > 1 ? 'converge' : 'diverge'}.`.replace(/x\^\{1\}/g, 'x')
);
},
_L2ING_ippExp() {
const a = this.randInt(-2, 3), b = this.randInt(-3, 3), c = this.randInt(-3, 4), k = this.randInt(1, 3);
if (a === 0 && b === 0) return this._L2ING_ippExp();
const num = 2 * a + b * k + c * k * k, den = k ** 3;
const P = this.poly([[a, 'x^2'], [b, 'x'], [c, '']]);
const ex = `e^{${this.coefStr(-k, 'x')}}`;
return this.makeMcq('L2-ING', 2, 'Intégrale de polynôme × exponentielle',
'Intégrer par parties sur $[0 ; +\\infty[$',
`Calculer $I = \\int_0^{+\\infty} (${P}) ${ex} \\, dx$.`,
`$I = ${this.frac(num, den)}$`,
[[this.frac(a + b * k + c * k * k, den), 'Le facteur $2! = 2$ du terme en $x^2$ est oublié : ce terme demande deux intégrations par parties.'], [this.frac(2 * a + b + c, 1), 'Le coefficient de l\'exponentielle n\'est pas pris en compte : chaque primitive de $e^{-kx}$ fait apparaître une division par $k$.'], [this.frac(num, k * k), 'Il manque une division par le coefficient de l\'exponentielle : $\\int_0^{+\\infty} e^{-kx} \\, dx = \\frac{1}{k}$.'], [this.frac(-num, den), 'Erreur de signe : la primitive de $e^{-kx}$ contient un signe moins, et la borne $0$ en apporte un second.'], [this.frac(c, k), c === 0 ? 'Une valeur nulle demanderait que les intégrales des termes du polynôme se compensent : calculer chacune d\'elles.' : 'Seul le terme constant est pris en compte : le reste du polynôme contribue aussi à l\'intégrale.'], [this.frac(2 * a - b * k + c * k * k, den), 'Erreur de signe sur le terme en $x$ : $x e^{-kx}$ est positif sur $[0 ; +\\infty[$, son intégrale aussi.']].map(([x, m]) => [`$I = ${x}$`, m]),
'Utilise la linéarité et $\\int_0^{+\\infty} x^n e^{-kx} \\, dx = \\frac{n!}{k^{n+1}}$ (intégrations par parties successives).',
'Les termes de bord des intégrations par parties sont nuls en $0$ (facteur $x$) ou en $+\\infty$ (croissances comparées), sauf le terme constant.',
`$I = ${this.paren(a)} \\times ${this.frac(2, k ** 3)} + ${this.paren(b)} \\times ${this.frac(1, k ** 2)} + ${this.paren(c)} \\times ${this.frac(1, k)} = ${this.frac(num, den)}$.`
);
},
_L2ING_gaussOdd() {
const n = this.randInt(0, 2), a = this.randInt(1, 4);
const f = [1, 1, 2][n];
const ans = this.frac(f, 2 * a ** (n + 1));
const ex = `e^{${this.coefStr(-a, 'x^2')}}`;
return this.makeMcq('L2-ING', 2, 'Intégrale de type gaussien (puissance impaire)',
'Changement de variable $u = ax^2$',
`Calculer $I = \\int_0^{+\\infty} ${this.pow('x', 2 * n + 1)} ${ex} \\, dx$.`,
`$I = ${ans}$`,
[this.frac(f, a ** (n + 1)), this.frac(f, 2 * a ** n), this.frac(f * 2, a ** (n + 1)), this.frac(1, 2 * a)].filter((x) => x !== ans).map((x) => `$I = ${x}$`),
'Pose $u = ' + this.coefStr(a, 'x^2') + '$ : $du = ' + this.coefStr(2 * a, 'x') + ' \\, dx$.',
'On se ramène à $\\int_0^{+\\infty} u^n e^{-u} \\, du = n!$.',
`Avec $u = ${this.coefStr(a, 'x^2')}$ : $I = \\frac{1}{${2 * a ** (n + 1)}} \\int_0^{+\\infty} ${n === 0 ? '' : this.pow('u', n) + ' '}e^{-u} \\, du = \\frac{${n}!}{${2 * a ** (n + 1)}} = ${ans}$.`
);
},
_L2ING_threshold() {
const b = this.randInt(2, 7), c = this.randInt(1, 4);
const ans = b - 2;
return this._L23_mcq('L2-ING', 3, 'Seuil de convergence d\'une intégrale',
'Utiliser le critère de Riemann par équivalence',
`Quel est le plus grand entier $a \\geq 0$ pour lequel $\\int_1^{+\\infty} \\frac{x^a}{x^{${b}} + ${c}} \\, dx$ converge ?`,
`$a = ${ans}$`,
[b - 1, b, b + 1, ans - 1].filter((x) => x >= 0 && x !== ans).map((x) => `$a = ${x}$`),
'L\'intégrande est continu et positif sur $[1 ; +\\infty[$ : cherche un équivalent en $+\\infty$.',
`$\\frac{x^a}{x^{${b}} + ${c}} \\sim \\frac{1}{x^{${b} - a}}$ : critère de Riemann.`,
`L'intégrale converge si et seulement si $${b} - a > 1$, c'est-à-dire $a < ${b - 1}$. Le plus grand entier convenable est $a = ${ans}$ (pour $a = ${b - 1}$, l'intégrande est équivalent à $\\frac{1}{x}$ et l'intégrale diverge).`,
String(ans), 'Saisir la valeur de a.'
);
},
_L2ING_finite() {
const a = this.randInt(-3, 3), k = this.randInt(1, 4), c = this.randInt(1, 5);
const ans = 2 * c * k;
const xa = a === 0 ? 'x' : `x ${this.formatSign(-a)}`;
return this.makeMcq('L2-ING', 3, 'Intégrale impropre en une borne finie',
'Étudier une singularité intégrable en une borne finie',
`Justifier la convergence et calculer $I = \\int_{${a}}^{${a + k * k}} \\frac{${c}}{\\sqrt{${xa}}} \\, dx$.`,
`$I = ${ans}$`,
[c * k, 4 * c * k, 2 * c * k * k, c * k * k].map((x) => `$I = ${x}$`),
`En $${a}$, l'intégrande se comporte comme $\\frac{1}{(x - a)^{1/2}}$ : exposant $\\frac{1}{2} < 1$, c'est intégrable (critère de Riemann en une borne finie).`.replace('(x - a)', `(${xa})`),
`Une primitive de $\\frac{1}{\\sqrt{${xa}}}$ est $2\\sqrt{${xa}}$.`,
`$\\int_{${a} + \\varepsilon}^{${a + k * k}} \\frac{${c} \\, dx}{\\sqrt{${xa}}} = ${2 * c}\\left(${k} - \\sqrt{\\varepsilon}\\right) \\to ${ans}$ quand $\\varepsilon \\to 0^+$.`
);
},
_L2ING_bertrandVal() {
const k = this.randInt(2, 4), m = this.randInt(1, 3);
const ans = this.frac(1, (k - 1) * m ** (k - 1));
const lo = m === 1 ? 'e' : `e^{${m}}`;
return this.makeMcq('L2-ING', 4, 'Calcul d\'une intégrale de Bertrand',
'Changement de variable $u = \\ln x$',
`Calculer $I = \\int_{${lo}}^{+\\infty} \\frac{dx}{x (\\ln x)^{${k}}}$.`,
`$I = ${ans}$`,
[this.frac(1, k * m ** (k - 1)), this.frac(1, (k - 1) * m ** k), this.frac(1, m ** (k - 1)), this.frac(1, k - 1 + m)].filter((x) => x !== ans).map((x) => `$I = ${x}$`),
'Pose $u = \\ln x$, d\'où $du = \\frac{dx}{x}$.',
`On obtient l'intégrale d'une puissance, $\\int \\frac{du}{u^{${k}}}$ sur $[${m} ; +\\infty[$, à calculer à l'aide d'une primitive.`,
`Avec $u = \\ln x$ : $I = \\int_{${m}}^{+\\infty} \\frac{du}{u^{${k}}} = \\left[-\\frac{1}{${k === 2 ? '' : k - 1}${this.pow('u', k - 1)}}\\right]_{${m}}^{+\\infty} = ${ans}$.`
);
},
_L2ING_count() {
const be = this.randInt(2, 6), lo = this.randInt(-4, -1), hi = this.randInt(be, be + 4);
let cnt = 0; for (let a = lo; a <= hi; a++) if (a > -1 && a < be - 1) cnt++;
return this.makeMcq('L2-ING', 4, 'Convergence aux deux bornes',
'Étudier séparément la convergence en $0$ et en $+\\infty$',
`Combien d'entiers $a \\in \\{${lo}, \\dots, ${hi}\\}$ rendent convergente l'intégrale $\\int_0^{+\\infty} \\frac{x^a}{1 + x^{${be}}} \\, dx$ ?`,
`$${cnt}$`,
[cnt + 1, cnt - 1, be, hi - lo + 1, be - 2].filter((x) => x >= 0 && x !== cnt).map((x) => `$${x}$`),
'Coupe en $1$ : étudie le comportement en $0^+$ puis en $+\\infty$.',
`En $0^+$, l'intégrande est équivalent à $x^a$ ; en $+\\infty$, à $x^{a - ${be}}$.`,
`En $0$ : convergence si et seulement si $a > -1$. En $+\\infty$ : si et seulement si $${be} - a > 1$, soit $a < ${be - 1}$. Les entiers convenables sont ceux de $\\{0, \\dots, ${be - 2}\\}$ : il y en a $${cnt}$.`
);
}
});
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
gen_TA7(tier) {
const xq = this._lyX('TA7', tier, [2, 3, 2, 2][tier - 1]); if (xq) return xq;
const T = 'TA7';
if (tier === 1) {
const r1 = Math.random();
if (r1 < 0.3) {
const a = this.randInt(2, 9); const k = this.randChoice([1, 1, 2, 3, -2]);
const I = k * (a - 1);
return this.makeMcq(T, 1, 'Intégrale de l\'exponentielle',
'Utiliser la primitive $e^{x}$ de $e^{x}$ et $e^{\\ln(a)} = a$',
`Calculer $I = \\int_{0}^{\\ln(${a})} ${this.coefStr(k, 'e^{x}')} \\, dx$.`,
`$I = ${I}$`,
[k * a, k * (a + 1), k * (Math.round(Math.exp(a)) - 1), -I, k * (a - 2)].filter((x, i, arr) => x !== I && arr.indexOf(x) === i).map((x) => `$I = ${x}$`),
`Une primitive de $${this.coefStr(k, 'e^{x}')}$ est $${this.coefStr(k, 'e^{x}')}$.`,
`$e^{\\ln(${a})} = ${a}$ et $e^{0} = 1$.`,
`$I = \\left[${this.coefStr(k, 'e^{x}')}\\right]_{0}^{\\ln(${a})} = ${k === 1 ? '' : k === -1 ? '-' : k}(e^{\\ln(${a})} - e^{0}) = ${k === 1 ? '' : k === -1 ? '-' : k}(${a} - 1) = ${I}$.`
);
}
if (r1 < 0.65) {
const c = this.randNonZero(-4, 4); const b = this.randInt(1, 6);
const I = c * b ** 3;
return this.makeMcq(T, 1, 'Calcul d\'une intégrale par primitive',
'Calculer $\\int_a^b f(x)\\,dx = F(b) - F(a)$',
`Calculer l'intégrale $I = \\int_{0}^{${b}} ${this.coefStr(c, 'x^2')} \\, dx$.`,
`$I = ${this.frac(I, 3)}$`,
[`$I = ${c * b * b}$`, `$I = ${I}$`, `$I = ${this.frac(I, 2)}$`, `$I = ${2 * c * b}$`, `$I = ${this.frac(c * b * b, 3)}$`, `$I = ${this.frac(I, 6)}$`, `$I = ${this.frac(I + 3 * c, 3)}$`, `$I = ${-c * b * b * b}$`],
`Une primitive de $${this.coefStr(c, 'x^2')}$ est $${this.coefStr(this.frac(c, 3), 'x^3')}$.`,
'Applique $I = F(b) - F(0)$.',
`$I = \\left[${this.coefStr(this.frac(c, 3), 'x^3')}\\right]_{0}^{${b}} = ${this.frac(c, 3) === '1' ? '' : this.frac(c, 3) === '-1' ? '-' : this.frac(c, 3) + ' \\times '}${b}^{3} = ${this.frac(I, 3)}$.`
);
}
const m = this.randNonZero(-5, 5); const p = this.randInt(-6, 6);
const lo = this.randInt(-3, 2); const hi = this.randInt(lo + 1, 5);
const num = m * (hi * hi - lo * lo) + 2 * p * (hi - lo);
const F = this.poly([[this.frac(m, 2), 'x^2'], [p, 'x']]);
return this.makeMcq(T, 1, 'Calcul d\'une intégrale par primitive',
'Calculer $\\int_a^b f(x)\\,dx = F(b) - F(a)$',
`Calculer l'intégrale $I = \\int_{${lo}}^{${hi}} (${this.poly([[m, 'x'], [p, '']])}) \\, dx$.`,
`$I = ${this.frac(num, 2)}$`,
[`$I = ${this.frac(m * hi * hi + 2 * p * hi, 2)}$`, `$I = ${m * (hi - lo)}$`, `$I = ${this.frac(m * (hi * hi + lo * lo) + 2 * p * (hi - lo), 2)}$`, `$I = ${m * (hi * hi - lo * lo) + p * (hi - lo)}$`, `$I = ${this.frac(num + 2, 2)}$`, `$I = ${this.frac(-num, 2)}$`, `$I = ${this.frac(num - 2, 2)}$`],
`Une primitive de la fonction intégrée est $F : x \\mapsto ${F}$.`,
`Calcule $F(${hi}) - F(${lo})$.`,
`$I = \\left[${F}\\right]_{${lo}}^{${hi}} = F(${hi}) - F(${lo})${m * lo * lo + 2 * p * lo === 0 ? '' : ` = ${this.frac(m * hi * hi + 2 * p * hi, 2)} - ${this.paren(this.frac(m * lo * lo + 2 * p * lo, 2))}`} = ${this.frac(num, 2)}$.`
);
}
if (tier === 2) {
const f = this.randInt(1, 3);
if (f === 1) {
const k = this.randNonZero(-6, 6), c = this.randChoice([1, 1, 2, 3, 4, 5, 6]);
const ek = k === 1 ? 'e' : `e^{${k}}`, ex = this.coefStr(c, `e^{${this.coefStr(k, 'x')}}`), K = Math.abs(k), g = this.gcd(c, K), D = K / g, dif = k > 0 ? `${ek} - 1` : `1 - ${ek}`;
const fois = (n, d, t, somme = true) => (d > 1 ? `\\frac{${n === 1 ? t : somme ? `${n}(${t})` : `${n}${t}`}}{${d}}` : n === 1 ? t : somme ? `${n}(${t})` : `${n}${t}`);
const ans = fois(c / g, D, dif);
return this._Tx(this.makeMcq(T, 2, 'Intégrale d\'une exponentielle',
'Utiliser une primitive de $e^{kx}$',
`Calculer $I = \\int_{0}^{1} ${ex} \\, dx$.`,
`$I = ${ans}$`,
[...(D > 1 || g > 1 ? [`$I = ${fois(c, 1, dif)}$`] : []), `$I = ${fois(c / g, D, ek, false)}$`, ...(K > 1 ? [`$I = ${fois(c * K, 1, dif)}$`] : []), `$I = ${fois(c / g, D, `${ek} + 1`)}$`, `$I = ${fois(c / g, D, k > 0 ? `1 - ${ek}` : `${ek} - 1`)}$`],
`Une primitive de $e^{kx}$ est $\\frac{1}{k}e^{kx}$.`,
`$I = \\left[${this.poly([[this.frac(c, k), `e^{${this.coefStr(k, 'x')}}`]])}\\right]_{0}^{1}$.`,
`$I = ${c === k ? '' : (c === -k ? '-' : this.frac(c, k)) + '('}${ek} - e^{0}${c === k ? '' : ')'} = ${ans}$.`
), [this._Tq(c, k), this._Tq(-c, k)], `On écrit $I = \\alpha ${ek} + \\beta$ avec $\\alpha$, $\\beta$ rationnels : saisir (α ; β).`);
}
if (f === 2) {
const a = this.randInt(2, 9); const c = this.randInt(1, 5);
const ans = this.coefStr(c, `\\ln(${a})`);
return this._Tx(this.makeMcq(T, 2, 'Intégrale de $\\frac{1}{x}$',
'Utiliser la primitive $\\ln$ de $\\frac{1}{x}$ sur $]0 ; +\\infty[$',
`Calculer $I = \\int_{1}^{${a}} \\frac{${c}}{x} \\, dx$.`,
`$I = ${ans}$`,
[`$I = ${this.frac(c, a)}$`, `$I = ${this.poly([[c, `\\ln(${a})`], [-c, '']])}$`, `$I = ${this.frac(c * (a * a - 1), 2 * a * a)}$`, `$I = ${this.coefStr(c, `\\ln(${a + 1})`)}$`],
'Une primitive de $\\frac{1}{x}$ sur $]0 ; +\\infty[$ est $\\ln(x)$.',
'$\\ln(1) = 0$.',
`$I = \\left[${this.coefStr(c, '\\ln(x)')}\\right]_{1}^{${a}} = ${this.coefStr(c, `\\ln(${a})`)} - ${this.coefStr(c, '\\ln(1)')} = ${ans}$.`
), c, `On écrit $I = \\lambda\\ln(${a})$ : saisir $\\lambda$.`);
}
const b = this.randInt(1, 6); const p = this.randInt(-5, 5);
const mu = this.frac(b * b + 3 * p, 3);
return this.makeMcq(T, 2, 'Valeur moyenne d\'une fonction',
'Calculer $\\mu = \\frac{1}{b - a}\\int_a^b f(x)\\,dx$',
`Calculer la valeur moyenne $\\mu$ de la fonction $f(x) = ${this.poly([[1, 'x^2'], [p, '']])}$ sur l'intervalle $[0 ; ${b}]$.`,
`$\\mu = ${mu}$`,
[`$\\mu = ${this.frac(b ** 3 + 3 * p * b, 3)}$`, `$\\mu = ${this.frac(b * b + 2 * p, 2)}$`, `$\\mu = ${b * b + p}$`, `$\\mu = ${this.frac(b * b + 3 * p, 6)}$`],
'La valeur moyenne est $\\mu = \\frac{1}{b - a}\\int_a^b f(x)\\,dx$.',
`Une primitive de $f$ est $${this.poly([['\\frac{1}{3}', 'x^3'], [p, 'x']])}$.`,
b === 1
? `$\\int_{0}^{1} f(x)\\,dx = ${mu}$ ; ici $b - a = 1$, donc $\\mu = ${mu}$.`
: `$\\int_{0}^{${b}} f(x)\\,dx = ${this.frac(b ** 3 + 3 * p * b, 3)}$, donc $\\mu = \\frac{1}{${b}} \\times ${this.paren(this.frac(b ** 3 + 3 * p * b, 3))} = ${mu}$.`
);
}
if (tier === 3) {
if (Math.random() < 0.6) {
const r1 = this.randInt(-3, 2); const r2 = this.randInt(r1 + 1, 4);
const g = this.poly([[r1 + r2, 'x'], [-r1 * r2, '']]);
const A = this.frac((r2 - r1) ** 3, 6);
return this.makeMcq(T, 3, 'Aire entre deux courbes',
'Calculer $\\int_a^b (g - f)$ quand $g \\ge f$',
`Soient $f(x) = x^2$ et $g(x) = ${g}$. Ces courbes se coupent en $x = ${r1}$ et $x = ${r2}$, et $g \\ge f$ entre ces deux valeurs. Calculer l'aire $\\mathcal{A}$ (en unités d'aire) du domaine compris entre les deux courbes.`,
`$\\mathcal{A} = ${A}$`,
[`$\\mathcal{A} = ${this.frac((r2 - r1) ** 3, 3)}$`, `$\\mathcal{A} = ${this.frac((r2 - r1) ** 3, 2)}$`, `$\\mathcal{A} = ${this.frac(r2 ** 3 - r1 ** 3, 3)}$`, `$\\mathcal{A} = ${(r2 - r1) ** 2}$`, `$\\mathcal{A} = ${this.frac((r2 - r1) ** 3, 12)}$`, `$\\mathcal{A} = ${this.frac((r2 - r1) ** 3 + 6, 6)}$`, `$\\mathcal{A} = ${(r2 - r1) ** 3}$`],
'$\\mathcal{A} = \\int_{a}^{b} (g(x) - f(x))\\,dx$.',
`$g(x) - f(x) = -(x - ${this.paren(r1)})(x - ${this.paren(r2)})$.`.replace(/x - \((-\d+)\)/g, (m0, v) => `x + ${-v}`).replace('x - 0', 'x'),
`$\\mathcal{A} = \\int_{${r1}}^{${r2}} (${this.poly([[-1, 'x^2'], [r1 + r2, 'x'], [-r1 * r2, '']])})\\,dx = ${A}$.`
);
}
const a = this.randChoice([-4, -3, -2, -2, -1, -1, 1]), b = this.randInt(Math.max(1, a + 1), Math.min(4, a + 5)), haut = Math.random() < 0.35, c = (haut ? 1 : -1) * this.randInt(1, 3);
const d = haut ? this.randInt(1, 6) : -c * Math.max(a * a, b * b) + this.randChoice([0, 0, 1, 2, 3]);
const F3 = (x) => c * x ** 3 + 3 * d * x, f = this.poly([[c, 'x^2'], [d, '']]), P = this.poly([[this.frac(c, 3), 'x^3'], [d, 'x']]), n = F3(b) - F3(a), A = this.frac(n, 3), V = (x) => `$\\mathcal{A} = ${this.frac(x, 3)}$`;
return this.makeMcq(T, 3, 'Aire sous une parabole',
'Calculer une aire avec une intégrale',
`Calculer l'aire $\\mathcal{A}$ (en unités d'aire) du domaine compris entre l'axe des abscisses et la courbe de $f(x) = ${f}$ pour $x \\in [${a} ; ${b}]$.`,
`$\\mathcal{A} = ${A}$`,
[V(F3(b)), V(3 * (c * (b ** 3 - a ** 3) + d * (b - a))), V(F3(b) + F3(a)), V(3 * d * (b - a)), V(2 * n)].filter((t) => !/= (-|0\$)/.test(t)),
'$f \\ge 0$ sur l\'intervalle : l\'aire est l\'intégrale de $f$.',
`Une primitive de $f$ est $F : x \\mapsto ${P}$.`,
`$\\mathcal{A} = \\int_{${a}}^{${b}} (${f})\\,dx = \\left[${P}\\right]_{${a}}^{${b}} = F(${b}) - F(${a}) = ${this.frac(F3(b), 3)} - ${F3(a) < 0 ? `\\left(${this.frac(F3(a), 3)}\\right)` : this.frac(F3(a), 3)} = ${A}$.`
);
}
const f = this.randInt(0, 3);
if (f === 0) {
const a = this.randInt(-3, 1); const b = a + this.randInt(1, 3); const c = b + this.randInt(1, 3);
const p = this.randNonZero(-6, 6); const qv = this.randNonZero(-6, 6); const r = this.randNonZero(-6, 6);
const al = this.randChoice([-3, -2, 2, 3, 4]); const be = this.randChoice([-2, -1, 1, 2, 3]);
const rev = Math.random() < 0.5;
const qq = rev ? -qv : qv;
const I = al * (p + qq) + be * r;
const lin = this.poly([[al, 'f(x)'], [be, 'g(x)']]);
return this.makeMcq(T, 4, 'Linéarité et relation de Chasles',
'Combiner linéarité, relation de Chasles et inversion des bornes',
`Les fonctions $f$ et $g$ sont continues sur $\\mathbb{R}$ et vérifient $\\int_{${a}}^{${b}} f(x)\\,dx = ${p}$, $\\int_{${rev ? c : b}}^{${rev ? b : c}} f(x)\\,dx = ${qv}$ et $\\int_{${a}}^{${c}} g(x)\\,dx = ${r}$. Calculer $I = \\int_{${a}}^{${c}} (${lin})\\,dx$.`,
`$I = ${I}$`,
[al * (p - qq) + be * r, al * (p + qq) - be * r, al * p + be * r, al * (p + qv) + be * r + (rev ? 0 : 2 * al), (al + be) * (p + qq + r)].filter((x) => x !== I).map((x) => `$I = ${x}$`),
'Utilise la linéarité : $\\int (\\alpha f + \\beta g) = \\alpha\\int f + \\beta\\int g$.',
`Relation de Chasles : $\\int_{${a}}^{${c}} f = \\int_{${a}}^{${b}} f + \\int_{${b}}^{${c}} f$${rev ? ', et $\\int_{' + b + '}^{' + c + '} f = -\\int_{' + c + '}^{' + b + '} f$' : ''}.`,
`${rev ? `En inversant les bornes, $\\int_{${b}}^{${c}} f(x)\\,dx = ${qq}$. ` : ''}Par la relation de Chasles, $\\int_{${a}}^{${c}} f(x)\\,dx = ${p} ${this.formatSign(qq)} = ${p + qq}$. Par linéarité, $I = ${al} \\times ${this.paren(p + qq)} ${be < 0 ? '-' : '+'} ${Math.abs(be) === 1 ? '' : Math.abs(be) + ' \\times '}${this.paren(r)} = ${I}$.`
);
}
if (f === 1) {
const b = this.randInt(-4, 5); const m = this.randInt(1, 3);
const lin = this.poly([[m, 'x'], [b, '']]);
const ans = this.poly([[b, 'e'], [m - b, '']]);
return this._Tx(this.makeMcq(T, 4, 'Intégration par parties',
'Appliquer $\\int_a^b u\'v = [uv]_a^b - \\int_a^b uv\'$',
`Calculer $I = \\int_{0}^{1} (${lin})e^{x} \\, dx$.`,
`$I = ${ans}$`,
[this.poly([[m + b, 'e'], [-b, '']]), this.poly([[b, 'e'], [-b, '']]), this.poly([[m + b, 'e'], [-b - m, '']]), this.poly([[b - m, 'e'], [2 * m - b, '']]), this.poly([[b + 1, 'e'], [m - b, '']])].map((d) => `$I = ${d}$`),
`Pose $v(x) = ${lin}$ et $u'(x) = e^{x}$.`,
`$v'(x) = ${m}$ et $u(x) = e^{x}$.`,
`$I = \\left[(${lin})e^{x}\\right]_{0}^{1} - \\int_{0}^{1} ${this.coefStr(m, 'e^{x}')}\\,dx = ${this.poly([[m + b, 'e'], [-b, '']])} - ${m === 1 ? '' : m}(e - 1) = ${ans}$.`
), [b, m - b], 'On écrit $I = \\alpha e + \\beta$ : saisir (α ; β).');
}
if (f === 2) {
const a = this.randInt(2, 6);
const ans = this.poly([[a, `\\ln(${a})`], [1 - a, '']]);
return this._Tx(this.makeMcq(T, 4, 'Intégration par parties',
'Calculer $\\int_1^a \\ln(x)\\,dx$ par parties',
`Calculer $I = \\int_{1}^{${a}} \\ln(x) \\, dx$.`,
`$I = ${ans}$`,
[this.poly([[a, `\\ln(${a})`], [-a, '']]), this.poly([[a, `\\ln(${a})`]]), this.frac(1, a), this.poly([[a, `\\ln(${a})`], [a - 1, '']])].map((d) => `$I = ${d}$`),
'Pose $v(x) = \\ln(x)$ et $u\'(x) = 1$.',
'$v\'(x) = \\frac{1}{x}$ et $u(x) = x$.',
`$I = \\left[x\\ln(x)\\right]_{1}^{${a}} - \\int_{1}^{${a}} 1\\,dx = ${a}\\ln(${a}) - (${a} - 1) = ${ans}$.`
), [a, 1 - a], `On écrit $I = \\alpha\\ln(${a}) + \\beta$ : saisir (α ; β).`);
}
const a = this.randInt(2, 5);
const ans = this.poly([[a - 1, `e^{${a}}`], [1, '']]);
return this._Tx(this.makeMcq(T, 4, 'Intégration par parties',
'Appliquer $\\int_a^b u\'v = [uv]_a^b - \\int_a^b uv\'$',
`Calculer $I = \\int_{0}^{${a}} xe^{x} \\, dx$.`,
`$I = ${ans}$`,
[this.poly([[a, `e^{${a}}`]]), this.poly([[a - 1, `e^{${a}}`]]), this.poly([[a + 1, `e^{${a}}`], [-1, '']]), this.poly([[a, `e^{${a}}`], [-1, '']])].map((d) => `$I = ${d}$`),
'Pose $v(x) = x$ et $u\'(x) = e^{x}$.',
'$v\'(x) = 1$ et $u(x) = e^{x}$.',
`$I = \\left[xe^{x}\\right]_{0}^{${a}} - \\int_{0}^{${a}} e^{x}\\,dx = ${a}e^{${a}} - (e^{${a}} - 1) = ${ans}$.`
), [a - 1, 1], `On écrit $I = \\alpha e^{${a}} + \\beta$ : saisir (α ; β).`);
},
_xTA7chas(tier) {
const a = this.randInt(-3, 1); const b = a + this.randInt(1, 3); const c = b + this.randInt(1, 3);
const I1 = this.randNonZero(-9, 9); const I2 = this.randNonZero(-9, 9);
const it = (u, v) => `\\int_{${u}}^{${v}} f(x)\\,\\mathrm{d}x`;
const v = this.randInt(0, 2);
const intro = 'Soit $f$ une fonction continue sur $\\mathbb{R}$.';
if (v === 0) {
return this.makeExact('TA7', tier, 'Intégrale par la relation de Chasles', 'Utiliser la relation de Chasles',
`${intro} On sait que $${it(a, b)} = ${I1}$ et $${it(b, c)} = ${I2}$. Calculer $${it(a, c)}$.`,
String(I1 + I2),
'Relation de Chasles : $\\int_a^b f + \\int_b^c f = \\int_a^c f$.',
`Découpe l'intervalle $[${a} ; ${c}]$ en $[${a} ; ${b}]$ et $[${b} ; ${c}]$.`,
`D'après la relation de Chasles, $${it(a, c)} = ${it(a, b)} + ${it(b, c)} = ${I1} + ${this.paren(I2)} = ${I1 + I2}$.`,
{ instruction: 'Saisir un nombre entier.' });
}
if (v === 1) {
const T = I1 + I2;
return this.makeExact('TA7', tier, 'Intégrale par la relation de Chasles', 'Utiliser la relation de Chasles',
`${intro} On sait que $${it(a, c)} = ${T}$ et $${it(a, b)} = ${I1}$. Calculer $${it(b, c)}$.`,
String(I2),
'Relation de Chasles : $\\int_a^b f + \\int_b^c f = \\int_a^c f$.',
`Écris $${it(a, c)} = ${it(a, b)} + ${it(b, c)}$.`,
`D'après la relation de Chasles, $${it(b, c)} = ${it(a, c)} - ${it(a, b)} = ${T} - ${this.paren(I1)} = ${I2}$.`,
{ instruction: 'Saisir un nombre entier.' });
}
return this.makeExact('TA7', tier, 'Intégrale par la relation de Chasles', 'Utiliser la relation de Chasles',
`${intro} On sait que $${it(a, b)} = ${I1}$ et $${it(b, c)} = ${I2}$. Calculer $${it(c, a)}$.`,
String(-(I1 + I2)),
'Relation de Chasles : $\\int_a^b f + \\int_b^c f = \\int_a^c f$ ; de plus, échanger les bornes change le signe.',
`Calcule d'abord $${it(a, c)}$.`,
`$${it(a, c)} = ${I1} + ${this.paren(I2)} = ${I1 + I2}$ (relation de Chasles), et $${it(c, a)} = -${it(a, c)} = ${-(I1 + I2)}$.`,
{ instruction: 'Saisir un nombre entier.' });
},
_xTA7trig(tier) {
const B = { 0: ['0', [0, 1], [1, 1]], 6: ['\\frac{\\pi}{6}', [1, 2], [1, 2, 'r3']], 3: ['\\frac{\\pi}{3}', [1, 2, 'r3'], [1, 2]], 2: ['\\frac{\\pi}{2}', [1, 1], [0, 1]], 1: ['\\pi', [0, 1], [-1, 1]] };
const [fn, lo, hi] = this.randChoice([['cos', 0, 2], ['cos', 0, 6], ['cos', 0, 3], ['cos', 2, 1], ['cos', 6, 2], ['sin', 0, 1], ['sin', 0, 2], ['sin', 0, 3], ['sin', 3, 1], ['sin', 2, 1]]);
const k = this.randInt(2, 6);
const tex = (v) => (v[2] ? (v[0] === 1 ? `\\frac{\\sqrt{3}}{${v[1]}}` : `\\frac{${v[0]}\\sqrt{3}}{${v[1]}}`) : this.frac(v[0], v[1]));
const sinv = (x) => B[x][1]; const cosv = (x) => B[x][2];
const P = fn === 'cos' ? sinv : cosv;
const sgn = fn === 'cos' ? 1 : -1;
const vh = P(hi); const vl = P(lo);
let ans; let ansTex;
if (vh[2] || vl[2]) {
const v = vh[2] ? vh : vl; const s = sgn * (vh[2] ? 1 : -1) * k;
const g = this.gcd(Math.abs(s), 2); const n = s / g; const d = 2 / g;
ans = d === 1 ? `${n === 1 ? '' : n === -1 ? '-' : n}√3` : `${n === 1 ? '' : n === -1 ? '-' : n}√3/${d}`;
ansTex = d === 1 ? `${n === 1 ? '' : n === -1 ? '-' : n}\\sqrt{3}` : `${n < 0 ? '-' : ''}\\frac{${Math.abs(n) === 1 ? '' : Math.abs(n)}\\sqrt{3}}{${d}}`;
if (v[0] !== 1 || v[1] !== 2) throw new Error('_xTA7trig : valeur inattendue');
} else {
const num = sgn * k * (vh[0] * vl[1] - vl[0] * vh[1]); const den = vh[1] * vl[1];
ans = this._Tq(num, den); ansTex = this.frac(num, den);
}
const prim = fn === 'cos' ? `${k}\\sin(x)` : `-${k}\\cos(x)`;
const F = fn === 'cos' ? '\\sin' : '\\cos';
const p = (v) => { const t = tex(v); return /^-/.test(t) ? `\\left(${t}\\right)` : t; };
return this.makeExact('TA7', tier, 'Intégrale d\'une fonction trigonométrique',
'Calculer une intégrale à l\'aide d\'une primitive de $\\sin$ ou de $\\cos$',
`Calculer $\\displaystyle\\int_{${B[lo][0]}}^{${B[hi][0]}} ${k}\\${fn}(x)\\,\\mathrm{d}x$.`,
ans,
'Une primitive de $\\cos$ est $\\sin$ et une primitive de $\\sin$ est $-\\cos$ ; utilise ensuite les valeurs exactes du cercle trigonométrique.',
`L'intégrale vaut $\\left[${prim}\\right]_{${B[lo][0]}}^{${B[hi][0]}}$.`,
`$\\displaystyle\\int_{${B[lo][0]}}^{${B[hi][0]}} ${k}\\${fn}(x)\\,\\mathrm{d}x = \\left[${prim}\\right]_{${B[lo][0]}}^{${B[hi][0]}} = ${sgn > 0 ? '' : '-'}${k}\\left(${F}\\left(${B[hi][0]}\\right) - ${F}\\left(${B[lo][0]}\\right)\\right)${vh[0] === 0 || vl[0] === 0 ? '' : ` = ${sgn > 0 ? '' : '-'}${k}\\left(${tex(vh)} - ${p(vl)}\\right)`} = ${ansTex}$.`,
{ instruction: 'Saisir la valeur exacte : entier, fraction ou racine carrée (par exemple 3√3/2, touche √ ou « sqrt »).' });
},
_xTA7uun(tier) {
const n = this.randInt(2, 3);
if (Math.random() < 0.5) {
const a = this.randInt(1, 3);
const num = a * (2 ** (n + 1) - 1); const den = n + 1;
return this.makeExact('TA7', tier, 'Intégrale d\'une fonction de la forme $u\'u^n$',
'Reconnaître la dérivée de $u^{n+1}$ pour calculer une intégrale',
`Calculer $\\displaystyle\\int_{0}^{1} ${2 * a}x\\left(x^2 + 1\\right)^{${n}}\\,\\mathrm{d}x$.`,
this._Tq(num, den),
'Reconnais la forme $u\'u^n$, dont une primitive est $\\frac{u^{n+1}}{n+1}$.',
'Avec $u(x) = x^2 + 1$, on a $u\'(x) = 2x$.',
`$${2 * a}x\\left(x^2 + 1\\right)^{${n}} = ${a === 1 ? '' : `${a} \\times `}u'(x)u(x)^{${n}}$ avec $u(x) = x^2 + 1$. Une primitive est $${a === 1 ? '' : `${a} \\times `}\\frac{\\left(x^2 + 1\\right)^{${n + 1}}}{${n + 1}}$, donc l'intégrale vaut $${a === 1 ? '' : `${a} \\times `}\\frac{2^{${n + 1}} - 1^{${n + 1}}}{${n + 1}} = ${this.frac(num, den)}$.`,
{ instruction: this._XQ });
}
const m = this.randInt(1, 3); const b = this.randInt(1, 2);
const num = (m + b) ** (n + 1) - b ** (n + 1); const den = n + 1;
const u = this.poly([[m, 'x'], [b, '']]);
return this.makeExact('TA7', tier, 'Intégrale d\'une fonction de la forme $u\'u^n$',
'Reconnaître la dérivée de $u^{n+1}$ pour calculer une intégrale',
`Calculer $\\displaystyle\\int_{0}^{1} ${m === 1 ? '' : m}\\left(${u}\\right)^{${n}}\\,\\mathrm{d}x$.`,
this._Tq(num, den),
'Reconnais la forme $u\'u^n$, dont une primitive est $\\frac{u^{n+1}}{n+1}$.',
`Avec $u(x) = ${u}$, on a $u'(x) = ${m}$.`,
`L'intégrande est $u'(x)u(x)^{${n}}$ avec $u(x) = ${u}$. Une primitive est $\\frac{\\left(${u}\\right)^{${n + 1}}}{${n + 1}}$, donc l'intégrale vaut $\\frac{${m + b}^{${n + 1}} - ${b}^{${n + 1}}}{${n + 1}} = ${this.frac(num, den)}$.`,
{ instruction: this._XQ });
}
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
TA7: { 1: ['_xTA7chas'], 3: ['_xTA7trig'], 4: ['_xTA7uun'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const R = (a, b) => U.randInt(a, b);
const pick = (arr) => U.randChoice(arr);
const D = (x, d = 4) => U.dec(x, d);
function Q(chapterId, tier, title, skill, statement, answer, distractors, h1, h2, sol, exact, instruction) {
const q = U.makeMcq(chapterId, tier, title, skill, statement, answer, distractors, h1, h2, sol);
if (exact === null) q.keepMcq = true;
else if (exact !== undefined) {
q.exactAnswer = exact;
if (instruction) q.exactInstruction = instruction;
}
return U.applyExactPolicy(q, tier);
}
const avecMessages = (q, faux, dit) => {
if (q && Array.isArray(q.options)) q.explanations = q.options.map((o) => { const i = faux.indexOf(o); return i < 0 ? null : dit[i]; });
return q;
};
const replis = (q, m) => {
if (!q || !Array.isArray(q.options)) return q;
const dits = (q.fautes || []).map((f) => f.a), reste = q.options.filter((o, i) => i !== q.correctIndex && !dits.includes(o));
if (reste.length) q.fautes = (q.fautes || []).concat(reste.map((a) => ({ a, m })));
return q;
};
const DEDICATED = {
'veto-05'(t, id) {
const expo = (e, q) => (q === 1 ? String(e) : `${e}/${q}`);
const pw = (n) => (n === 1 ? 'x' : `x^{${n}}`);
const cf = (tex) => (tex === '1' ? '' : tex);
if (t === 1 || (t === 2 && Math.random() < 0.5)) {
const inf = t === 1;
const [p, q] = inf
? pick([[2, 1], [3, 1], [4, 1], [5, 1], [3, 2], [5, 2], [7, 2], [4, 3], [5, 3], [7, 3], [5, 4], [7, 4]])
: pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5]]);
const c = R(1, 3), e = inf ? p - q : q - p;
const v = fracTex(c * q, e);
const dx = `${c === 1 ? '' : c + '\\,'}dx`;
const a = expo(p, q);
const borne = inf ? '$A > 1$' : '$\\varepsilon \\in ]0 ; 1[$';
const seg = inf ? `\\displaystyle\\int_1^A \\dfrac{${dx}}{x^{${a}}}` : `\\displaystyle\\int_{\\varepsilon}^1 \\dfrac{${dx}}{x^{${a}}}`;
const lim = inf ? 'A \\to +\\infty' : '\\varepsilon \\to 0^+';
const I = inf ? `\\displaystyle\\int_1^{+\\infty} \\dfrac{${dx}}{x^{${a}}}` : `\\displaystyle\\int_0^1 \\dfrac{${dx}}{x^{${a}}}`;
const reste = inf ? `A^{-${expo(e, q)}}` : `\\varepsilon^{${expo(e, q)}}`;
const prim = inf ? `-${cf(fracTex(q, e))}x^{-${expo(e, q)}}` : `${cf(fracTex(q, e))}x^{${expo(e, q)}}`;
return Q(id, t, inf ? 'Convergence en $+\\infty$ par une primitive' : 'Convergence en 0 par une primitive',
'Démontrer la nature d\'une intégrale généralisée à l\'aide d\'une primitive',
`Pour ${borne}, calculer $${seg}$, puis sa limite quand $${lim}$. Que vaut $${I}$ ?`,
`$${v}$`,
['L\'intégrale diverge', `$${fracTex(c * q, p)}$`, `$${fracTex(c * e, q)}$`, inf ? `$${fracTex(c * p, e)}$` : `$${fracTex(c * q, e + q)}$`],
inf ? 'Calculer l\'intégrale sur $[1 ; A]$ à l\'aide d\'une primitive de la puissance, puis passer à la limite.' : 'Calculer l\'intégrale sur $[\\varepsilon ; 1]$ à l\'aide d\'une primitive de la puissance, puis passer à la limite.',
`Une primitive de $x^{-${a}}$ sur $]0 ; +\\infty[$ est $${prim}$.`,
`Pour ${borne} : $${seg} = ${cf(v)}\\left(1 - ${reste}\\right)$. Comme $${reste} \\to 0$ quand $${lim}$, la limite est finie : l'intégrale converge et vaut $${v}$.`,
fracInput(c * q, e));
}
if (t === 2) {
const zero = Math.random() < 0.5, titre = zero ? 'Divergence en 0 par une primitive' : 'Divergence en $+\\infty$ par une primitive', skill = 'Démontrer la nature d\'une intégrale généralisée à l\'aide d\'une primitive';
const NB = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
const seuil = Math.random() < 0.6, liste = zero ? [[2, 1], [3, 1], [4, 1], [5, 1], [3, 2], [5, 2], [4, 3], [5, 3]] : [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5]];
const [p, q] = !seuil && Math.random() < 0.25 ? [1, 1] : pick(liste), c = R(1, 4), e = Math.abs(q - p), a = expo(p, q);
const dx = `${c === 1 ? '' : c + '\\,'}dx`, den = q === 1 ? pw(p) : `x^{${a}}`, B = zero ? '\\varepsilon' : 'A', borne = zero ? '$\\varepsilon \\in ]0 ; 1[$' : '$A > 1$';
const I = `\\displaystyle\\int_${zero ? '0^1' : '1^{+\\infty}'} \\dfrac{${dx}}{${den}}`, F = `\\displaystyle\\int_${zero ? '{\\varepsilon}^1' : '1^A'} \\dfrac{${dx}}{${den}}`, vers = zero ? '\\varepsilon \\to 0^+' : 'A \\to +\\infty';
const s = zero ? '-' : '', pui = (n) => (n === 1 && !zero ? B : `${B}^{${s}${n}}`), k = e ? cf(fracTex(c * q, e)) : '';
const valeur = e ? `${k}\\left(${pui(expo(e, q))} - 1\\right)` : `${s}${cf(String(c))}\\ln ${B}`;
const prim = e ? `$${s}${cf(fracTex(c * q, e))}x^{${s}${expo(e, q)}}$` : `$${cf(String(c))}\\ln x$`;
const h1 = `Calculer l'intégrale à l'aide d'une primitive, puis regarder ce qu'elle devient quand $${vers}$.`, h2 = `Une primitive de $x \\mapsto \\dfrac{${c}}{${den}}$ sur $]0 ; +\\infty[$ est $x \\mapsto ${prim.slice(1, -1)}$.`;
if (seuil) {
const n = pick([2, 3, 4, 5, 6, 10].filter((v) => v ** q <= 1024 && (c * q * (v ** e - 1)) % e === 0 && c * q * (v ** e - 1) / e <= 3000)), M = c * q * (n ** e - 1) / e, X = n ** q;
const f = (x) => `$${zero ? `\\dfrac{1}{${NB(x)}}` : NB(x)}$`;
const pas = pui(expo(e, q)), controle = `Remplace $${B}$ par cette valeur dans $F(${B})$ : on ne trouve pas $${NB(M)}$.`;
const pieges = [
zero ? [`$${NB(X)}$`, 'La borne $\\varepsilon$ est dans $]0 ; 1[$. Quel effet a un exposant négatif ?'] : null,
[f(n ** e), zero ? `Relis l'équation en $\\varepsilon$ : l'exposant de $\\varepsilon$ n'est pas $-1$.` : `C'est la valeur de $${pas}$. Il reste à trouver $A$.`, n ** e],
[f(n), `C'est la valeur de $${B}^{1/${q}}$, et non celle de $${B}$.`, n],
q > 1 ? [f(n * q), 'Élever à une puissance n\'est pas multiplier par l\'exposant.', n * q] : null,
e === 1 && q === 1 ? [f(n - 1), 'N\'oublie pas la valeur de la primitive en $1$ quand tu calcules l\'intégrale.', n - 1] : null,
[f(n ** (q + 1)), controle, n ** (q + 1)], [f(X + 1), controle, X + 1]
].filter((x, i, l) => x && x[2] !== X && x[2] !== 1 && l.findIndex((y) => y && y[0] === x[0]) === i).slice(0, 3);
return avecMessages(Q(id, t, titre, skill,
`On veut montrer que l'intégrale $${I}$ diverge. Pour ${borne}, on pose $F(${B}) = ${F}$.\nPour quelle valeur de $${B}$ a-t-on $F(${B}) = ${NB(M)}$ ?`,
f(X), pieges.map((x) => x[0]), h1, h2,
`$F(${B}) = ${valeur}$. L'équation $F(${B}) = ${NB(M)}$ s'écrit $${pui(expo(e, q))} = ${n ** e}$, donc $${B} = ${f(X).slice(1, -1)}$.\nLe même calcul est possible avec un nombre aussi grand que l'on veut à la place de $${NB(M)}$ : $F(${B}) \\to +\\infty$ quand $${vers}$, et l'intégrale diverge.`,
zero ? `1/${X}` : String(X), zero ? 'Saisir une fraction.' : 'Saisir un nombre entier.'), pieges.map((x) => x[0]), pieges.map((x) => x[1]));
}
const bon = `$F(${B}) = ${valeur}$, qui tend vers $+\\infty$`, inv = zero ? '' : '-';
const nu = (s0) => (s0.startsWith('\\left(') ? s0.slice(6, -7) : s0);
const erreurs = [
e ? `$F(${B}) = ${k}\\left(1 - ${B}^{${inv}${expo(e, q)}}\\right)$, qui tend vers $${fracTex(c * q, e)}$` : `$F(${B}) = ${cf(String(c))}\\left(1 - ${zero ? '\\varepsilon' : '\\dfrac{1}{A}'}\\right)$, qui tend vers $${c}$`,
`$F(${B}) = ${cf(String(c))}\\left(${B}^{${s}${expo(p + q, q)}} - 1\\right)$, qui tend vers $+\\infty$`,
e ? `$F(${B}) = ${s}${cf(String(c))}\\ln\\left(${B}^{${a}}\\right)$, qui tend vers $+\\infty$` : `$F(${B}) = ${s}${cf(String(c))}\\ln ${B}$, qui tend vers $0$`
];
const net = (x) => x.replace(/(= )(\\left\(.*?\\right\))(?=\$)/, (m, g, w) => g + nu(w)), faux = erreurs.map(net), dit = [
e ? `Contrôle en dérivant : on doit avoir $F'(${B}) = ${s}\\dfrac{${c}}{${den.replace('x', B)}}$. Est-ce le cas ici ?` : 'La dérivée de $x \\mapsto \\dfrac{1}{x}$ est $-\\dfrac{1}{x^2}$ : ce n\'est pas la fonction à intégrer.',
e ? 'Pour chercher une primitive d\'une puissance de $x$, on augmente l\'exposant de $1$. Écris d\'abord la fonction avec un exposant négatif.' : 'La règle des puissances de $x$ ne s\'applique pas à $\\dfrac{1}{x} = x^{-1}$ : quelle fonction a pour dérivée $\\dfrac{1}{x}$ ?',
e ? 'Le logarithme ne sert de primitive que pour $\\dfrac{1}{x}$, et non pour une autre puissance de $x$.' : `Pense à la courbe du logarithme : vers quoi tend $\\ln ${B}$ quand $${vers}$ ?`
];
return avecMessages(Q(id, t, titre, skill,
`On étudie l'intégrale $${I}$. Pour ${borne}, on pose $F(${B}) = ${F}$.\nQuel calcul de $F(${B})$, avec sa limite quand $${vers}$, est juste ?`,
net(bon), faux, h1, h2,
`Pour ${borne} : $F(${B}) = ${valeur} \\to +\\infty$ quand $${vers}$. L'intégrale diverge.${zero ? '' : ` Pourtant, $\\dfrac{${c}}{${den}}$ tend vers $0$ en $+\\infty$ : cela ne suffit pas pour qu'elle converge.`}`, null), faux, dit);
}
if (t === 3) {
const a = R(0, 3), c = R(1, 5);
const num = a === 0 ? '1' : pw(a);
if (Math.random() < 0.65) {
const d = R(2, 5);
const dn = d - 1;
return Q(id, t, 'Comparaison : démontrer la nature de la majorante', 'Conclure par comparaison après avoir calculé une primitive',
`On veut établir la convergence de $\\displaystyle\\int_1^{+\\infty} f(x)\\,dx$ avec $f(x) = \\dfrac{${num}}{${pw(a + d)} + ${c}}$. Pour $x \\geq 1$, on a $0 \\leq f(x) \\leq \\dfrac{1}{${pw(d)}}$.\nCalculer $\\displaystyle\\lim_{A \\to +\\infty} \\int_1^A \\dfrac{dx}{${pw(d)}}$.`,
`$${fracTex(1, dn)}$`,
[`$${fracTex(1, d)}$`, `$${dn}$`, `$${d}$`, `$${fracTex(1, d + 1)}$`],
'Calculer l\'intégrale sur $[1 ; A]$ à l\'aide d\'une primitive de la puissance.',
`Une primitive de $x^{-${d}}$ sur $[1 ; +\\infty[$ est $-${cf(fracTex(1, dn))}x^{-${dn}}$.`,
`$\\displaystyle\\int_1^A \\dfrac{dx}{${pw(d)}} = ${cf(fracTex(1, dn))}\\left(1 - A^{-${dn}}\\right) \\to ${fracTex(1, dn)}$. Cette limite est finie : l'intégrale de la majorante converge, donc, par comparaison de fonctions positives, $\\displaystyle\\int_1^{+\\infty} f(x)\\,dx$ converge.`,
fracInput(1, dn));
}
return Q(id, t, 'Comparaison : divergence', 'Conclure à la divergence par comparaison',
`Quelle est la nature de $\\displaystyle\\int_1^{+\\infty} f(x)\\,dx$ avec $f(x) = \\dfrac{${num}}{${pw(a + 1)} + ${c}}$ ?`,
`Elle diverge : $f(x) \\geq \\dfrac{1}{${1 + c}x}$ pour $x \\geq 1$ et $\\displaystyle\\int_1^A \\dfrac{dx}{x} = \\ln A \\to +\\infty$`,
[['Elle converge car $f(x) \\to 0$ en $+\\infty$', 'Tendre vers $0$ ne suffit pas : pense à $x \\mapsto \\dfrac{1}{x}$ sur $[1 ; +\\infty[$.'],
['Elle converge : $f(x) \\leq \\dfrac{1}{x}$ pour $x \\geq 1$ et $\\displaystyle\\int_1^A \\dfrac{dx}{x}$ a une limite finie', 'La majoration est juste, mais une primitive de $\\dfrac{1}{x}$ est $\\ln x$ : que fait $\\ln A$ quand $A \\to +\\infty$ ?'],
['Elle diverge car $f$ n\'est pas continue sur $[1 ; +\\infty[$', 'Pour $x \\geq 1$, le dénominateur est strictement positif : $f$ est-elle vraiment discontinue ? Cherche plutôt une comparaison en $+\\infty$.']],
'Minorer $f$ par une fonction positive dont on sait calculer l\'intégrale sur $[1 ; A]$.',
`Pour $x \\geq 1$, on a $${pw(a + 1)} + ${c} \\leq ${1 + c}${pw(a + 1)}$.`,
`Pour $x \\geq 1$ : $${pw(a + 1)} + ${c} \\leq ${1 + c}${pw(a + 1)}$, donc $f(x) \\geq \\dfrac{1}{${1 + c}x} \\geq 0$. Or $\\displaystyle\\int_1^A \\dfrac{dx}{${1 + c}x} = \\dfrac{\\ln A}{${1 + c}} \\to +\\infty$ : par comparaison de fonctions positives, l'intégrale diverge.`, null);
}
const a = R(1, 3), d = R(1, 4), c = R(1, 5), e = R(1, 5);
if (d >= 2 && Math.random() < 0.75) {
const p = R(1, 3), q = R(1, 4), g0 = gcd(p, q), P = p / g0, Qd = q / g0, dn = d - 1;
const co = (k, s) => `${k === 1 ? '' : k}${s}`;
const nT = co(p, pw(a)), dT = co(q, pw(a + d));
const eqv = `\\dfrac{${P}}{${co(Qd, pw(d))}}`;
const ans = fracTex(P, Qd * dn);
return replis(Q(id, t, 'Équivalent : démontrer la nature de la référence', 'Conclure par équivalence après avoir calculé une primitive',
`On étudie $\\displaystyle\\int_1^{+\\infty} f(x)\\,dx$ avec $f(x) = \\dfrac{${co(p, pw(a))} + ${e}}{${co(q, pw(a + d))} + ${c}}$.\nDéterminer l'équivalent $g(x) = \\dfrac{k}{x^{\\alpha}}$ de $f(x)$ en $+\\infty$, puis calculer $\\displaystyle\\lim_{A \\to +\\infty} \\int_1^A g(x)\\,dx$.`,
`$${ans}$`,
[[`$${fracTex(P, Qd * d)}$`, `On a divisé par $${d}$, l'exposant de $x$ dans $g$. Quel est l'exposant d'une primitive de $x^{-${d}}$ ?`],
[`$${fracTex(1, dn)}$`, `C'est la limite de l'intégrale de $\\dfrac{1}{x^{${d}}}$ seul : qu'est devenu le coefficient $k$ ?`],
[`$${fracTex(P, Qd)}$`, `C'est le coefficient $k$ de l'équivalent. Il reste à intégrer $\\dfrac{1}{x^{${d}}}$ sur $[1 ; A]$.`],
[`$${fracTex(P * dn, Qd)}$`, 'On a multiplié par un facteur au lieu de diviser. Dérive ta primitive pour la contrôler.']],
'Garder le terme dominant du numérateur et celui du dénominateur pour obtenir $g$, puis intégrer $g$ sur $[1 ; A]$ à l\'aide d\'une primitive de la puissance.',
`En $+\\infty$, le numérateur est équivalent à $${nT}$ et le dénominateur à $${dT}$ : simplifie leur quotient.`,
`En $+\\infty$ : $f(x) \\sim \\dfrac{${nT}}{${dT}} = ${eqv} = g(x)$, et $f$ et $g$ sont positives sur $[1 ; +\\infty[$. Pour $A > 1$ : $\\displaystyle\\int_1^A ${eqv}\\,dx = ${cf(fracTex(P, Qd * dn))}\\left(1 - A^{-${dn}}\\right) \\to ${ans}$. Cette limite est finie : l'intégrale de la référence converge, donc, par équivalence de fonctions positives, $\\displaystyle\\int_1^{+\\infty} f(x)\\,dx$ converge.`,
fracInput(P, Qd * dn)),
`Contrôle les deux étapes : le coefficient $k$ de l'équivalent, puis la limite de l'intégrale de $\\dfrac{1}{x^{${d}}}$ sur $[1 ; A]$.`);
}
const div = d === 1;
const calc = div
? '$\\displaystyle\\int_1^A \\dfrac{dx}{x} = \\ln A \\to +\\infty$'
: `$\\displaystyle\\int_1^A \\dfrac{dx}{${pw(d)}} = ${cf(fracTex(1, d - 1))}\\left(1 - A^{-${d - 1}}\\right) \\to ${fracTex(1, d - 1)}$`;
const eqv = `\\dfrac{1}{${pw(d)}}`;
const good = div
? `Elle diverge : $f(x) \\sim ${eqv}$ en $+\\infty$ et $\\displaystyle\\int_1^A \\dfrac{dx}{x} \\to +\\infty$`
: `Elle converge : $f(x) \\sim ${eqv}$ en $+\\infty$ et $\\displaystyle\\int_1^A \\dfrac{dx}{${pw(d)}}$ a une limite finie`;
const wrong = div
? [[`Elle converge : $f(x) \\sim ${eqv}$ en $+\\infty$ et $\\displaystyle\\int_1^A \\dfrac{dx}{x}$ a une limite finie`, 'L\'équivalent est juste, mais une primitive de $\\dfrac{1}{x}$ est $\\ln x$ : que fait $\\ln A$ quand $A \\to +\\infty$ ?'],
['Elle converge car $f(x) \\to 0$ en $+\\infty$', 'Tendre vers $0$ ne suffit pas : pense à $x \\mapsto \\dfrac{1}{\\sqrt{x}}$ sur $[1 ; +\\infty[$. Cherche un équivalent de $f$.']]
: [[`Elle diverge : $f(x) \\sim ${eqv}$ en $+\\infty$ et $\\displaystyle\\int_1^A \\dfrac{dx}{${pw(d)}} \\to +\\infty$`, `L'équivalent est juste. Calcule l'intégrale sur $[1 ; A]$ avec une primitive de $x^{-${d}}$ : que devient-elle quand $A \\to +\\infty$ ?`],
['Elle diverge car le numérateur tend vers $+\\infty$', 'Le dénominateur tend lui aussi vers $+\\infty$, et plus vite : que devient le quotient ? Garde les termes dominants.']];
return Q(id, t, 'Équivalent : démontrer la nature de la référence', 'Conclure par équivalence après avoir calculé une primitive',
`Quelle est la nature de $\\displaystyle\\int_1^{+\\infty} f(x)\\,dx$ avec $f(x) = \\dfrac{${pw(a)} + ${e}}{${pw(a + d)} + ${c}}$ ?`,
good,
[...wrong, ['On ne peut pas conclure sans primitive de $f$', 'Pour des fonctions positives, une comparaison ou un équivalent suffit : il n\'est pas nécessaire de savoir intégrer $f$.']],
'$f$ est continue et positive sur $[1 ; +\\infty[$ : chercher un équivalent simple en $+\\infty$.',
`Garder les termes dominants, puis calculer $\\displaystyle\\int_1^A \\dfrac{dx}{${pw(d)}}$ avec une primitive.`,
`$f(x) \\sim ${eqv}$ en $+\\infty$, et ces fonctions sont positives. Or ${calc}. Par équivalence, ${div ? 'l\'intégrale diverge' : 'l\'intégrale converge'}.`, null);
}
};
function gcd(a, b) { return b ? gcd(b, a % b) : Math.abs(a); }
function fracTex(p, q) { const g = gcd(p, q); return q / g === 1 ? String(p / g) : `\\dfrac{${p / g}}{${q / g}}`; }
function fracInput(p, q) { const g = gcd(p, q); return q / g === 1 ? String(p / g) : `${p / g}/${q / g}`; }
function remplacer(q, de, vers) {
['statement', 'answer', 'hint1', 'hint2', 'solution'].forEach((k) => { if (typeof q[k] === 'string') q[k] = q[k].replace(de, vers); });
['options', 'choices'].forEach((k) => { if (Array.isArray(q[k])) q[k] = q[k].map((o) => (typeof o === 'string' ? o.replace(de, vers) : o)); });
const conv = (x) => (typeof x === 'string' ? x.replace(de, vers) : x);
if (q.fautes) q.fautes = q.fautes.map((x) => ({ ...x, a: conv(x.a), m: conv(x.m) }));
return q;
}
const RETOUCHES = {};
function sansChi(q) {
const DET = '\\det(A - \\lambda I_2)';
const enLambda = (c) => c.replace(/(\\[A-Za-z]+)|X(?![A-Za-z])/g, (m, cmd) => (cmd ? m : '\\lambda '));
const math = (s) => s.replace(/\$([^$]*)\$/g, (m, c) => {
if (/^X\^2[^$]*= 0$/.test(c)) return `$${enLambda(c)}$`;
if (!/\\chi_A/.test(c) || c === '\\chi_A') return m;
const r = enLambda(c.replace(/\\chi_A\(X\) = \\det\(XI_2 - A\)/g, DET).replace(/\\chi_A\(X\)/g, DET));
return `$${r}$`;
});
const texte = (s) => (typeof s !== 'string' ? s : math(s)
.replace(/\$\\chi_A\$/g, `le polynôme $${DET}$`)
.replace(/Polynôme caractéristique/g, `Polynôme $${DET}$`)
.replace(/le polynôme caractéristique/g, `le polynôme $${DET}$`)
.replace(/polynôme caractéristique/g, `polynôme $${DET}$`)
.replace(/ de le polynôme /g, ' du polynôme '));
const message = (m) => {
if (typeof m !== 'string') return m;
const r = texte(m.replace('développer $\\det(XI_2 - A)$, où les coefficients diagonaux deviennent $X - a_{11}$ et $X - a_{22}$', `développer $${DET}$, où les coefficients diagonaux deviennent $a_{11} - \\lambda$ et $a_{22} - \\lambda$`)
.replace('dans $\\det(XI_2 - A)$, les coefficients diagonaux de $A$ sont retranchés de $X$', 'le terme en $\\lambda$ vient du produit $(a_{11} - \\lambda)(a_{22} - \\lambda)$')
.replace('$c = \\chi_A(0) = \\det(-A)$, et la matrice est de taille $2$', 'c\'est la valeur du polynôme pour $\\lambda = 0$')
.replace('le terme constant du polynôme caractéristique est $\\det(-A)$, pour une matrice de taille $2$', 'c\'est la valeur du polynôme pour $\\lambda = 0$')
.replace(/(à|avec|sont) la trace(?![a-z])/g, '$1 la somme des coefficients diagonaux'));
return /\\operatorname\{tr\}|\\mathrm\{Tr\}/.test(r) ? `${r} Ici, $\\mathrm{Tr}(A)$ désigne la somme des coefficients diagonaux de $A$.` : r;
};
['title', 'skill', 'statement', 'answer', 'hint1', 'hint2', 'solution'].forEach((k) => { q[k] = texte(q[k]); });
['options', 'choices'].forEach((k) => { if (Array.isArray(q[k])) q[k] = q[k].map(texte); });
if (q.fautes) q.fautes = q.fautes.map((x) => ({ ...x, a: texte(x.a), m: message(x.m) }));
remplacer(q, '(trace et déterminant)', `: ce sont les racines du polynôme $${DET}$`);
remplacer(q, /\\operatorname\{tr\}/g, '\\mathrm{Tr}');
['hint1', 'hint2'].filter((k) => /\\mathrm\{Tr\}/.test(q[k])).slice(0, 1).forEach((k) => { q[k] += ' Ici, $\\mathrm{Tr}(A)$ désigne la somme des coefficients diagonaux de $A$.'; });
if (!/\\det\(A - \\lambda I_2\)/.test(q.statement)) q.statement = `On rappelle que $\\lambda$ est valeur propre de $A$ si et seulement si $${DET} = 0$.\n` + q.statement;
return q;
}
if (RETOUCHES['veto-09']) ['Polynôme caractéristique d\'une matrice 2x2', 'Polynôme caractéristique d\'une matrice 2×2', 'Valeurs propres d\'une matrice 2×2',
'Valeurs propres d\'une matrice 2x2', 'Spectre d\'un polynôme en A',
'Critère de diagonalisabilité'].forEach((t) => { RETOUCHES['veto-09'][t] = sansChi; });
const REMPLACES = {};
const SOURCES = {
'veto-05': { sup: ['L1-INT', 'L2-ING', 'capes-06'], lyc: ['TA7'] }
};
const EXCLUDED = {
'veto-05': /^(?:Équivalent de Riemann|Intégrale de Riemann de référence|Seuil de convergence|Intégrale impropre en une borne finie|Nature d'une intégrale généralisée|Convergence aux deux bornes|Intégrales de Bertrand)/
};
const AUTORISES = {
'veto-05': [
'Aire entre deux courbes', 'Aire sous une parabole', 'Changement de variable $u = x^2 + c$',
'Intégrale de $\\frac{1}{x}$', 'Intégrale de polynôme × exponentielle', 'Intégrale de type Bêta',
'Intégrale de type gaussien (puissance impaire)', 'Intégrale d\'une exponentielle', 'Intégrale d\'une fonction trigonométrique',
'Intégrale d\'un polynôme', 'Intégrale généralisée avec exponentielle', 'Intégrale généralisée en une borne finie',
'Intégrale généralisée sur un intervalle non borné', 'Intégrale impropre d\'une puissance', 'Intégrales de Wallis', 'Intégration par parties',
'Intégration par parties avec un logarithme', 'Limite d\'une somme de Riemann', 'Primitive de la forme $u\'u^n$', 'Somme de Riemann',
'Somme de Riemann et arctangente', 'Somme de Riemann et exponentielle', 'Somme de Riemann et logarithme', 'Valeur moyenne d\'une fonction'
]
};
const TITRES = {
'Valeurs propres d\'une matrice 2x2': 'Valeurs propres d\'une matrice 2×2',
'Valeur propre associée à un vecteur': 'Valeur propre associée à un vecteur propre',
'Dimension d\'un sous-espace de polynômes $\\mathbb{R}_n[X]$': 'Dimension d\'un sous-espace de polynômes',
'Application de dérivation concrète sur $\\mathbb{R}_2[X]$': 'Application de dérivation sur $\\mathbb{R}_2[X]$',
'Calcul concret de l\'image d\'un vecteur par une application linéaire': 'Image d\'un vecteur par une application linéaire',
'Détection concrète de non-linéarité': 'Reconnaître une application non linéaire',
'Théorème du rang appliqué à un exemple concret': 'Théorème du rang sur un exemple',
'Inverse d\'une matrice triangulaire unipotente 3x3': 'Inverse d\'une matrice triangulaire de diagonale 1',
'Puissance n-ième d\'une matrice triangulaire unipotente': 'Puissance n-ième d\'une matrice triangulaire',
'Théorème du cardinal : Famille de 4 vecteurs dans $\\mathbb{R}^3$': 'Famille de quatre vecteurs dans $\\mathbb{R}^3$'
};
function harmoniser(q) {
q.title = (TITRES[q.title] || q.title).replace(/^Polynôme \$\\det\(A - \\lambda I_2\)\$ d'une matrice 2x2$/, 'Polynôme $\\det(A - \\lambda I_2)$ d\'une matrice 2×2')
.replace(/\b([23])x([23])\b/g, '$1×$2')
.replace(/^Caractérisation d'un SEV : (.)/, (m, c) => `Sous-espace vectoriel ou non : ${c.toLowerCase()}`);
remplacer(q, /\{\}\^t\s?([A-Z])(?![A-Za-z])/g, '$1^{T}');
remplacer(q, /(^|[^A-Za-zÀ-ÿ$\\{])(DOIT|TOUJOURS|JAMAIS|PAS|FINIE|FINI|UNIQUEMENT)(?![A-Za-zÀ-ÿ])/g, (m, a, w) => a + w.toLowerCase());
remplacer(q, ' stricte (nilpotente)', ', de diagonale nulle');
remplacer(q, ', d\'où la nilpotence', '');
remplacer(q, /la matrice est nilpotente d'indice \d+ et triangulaire supérieure stricte/, 'la matrice est triangulaire supérieure, de diagonale nulle');
remplacer(q, 'le noyau de la forme linéaire', 'le noyau de l\'application linéaire');
remplacer(q, ' (point d\'inflexion)', '');
if (typeof q.skill === 'string') q.skill = q.skill.replace('avec matrice nilpotente', 'où une puissance de $N$ est nulle').replace('Décomposer en éléments simples', 'Écrire le terme général comme une différence');
if (typeof q.solution === 'string') q.solution = q.solution.replace(/ Attention : (?:pour estimer la variance d'une population, on divise par \$n - 1\$ et non par \$n\$|l'estimateur sans biais divise par \$n - 1\$)\./, '');
return q;
}
const AUTORISES_SET = {};
Object.keys(AUTORISES).forEach((c) => { AUTORISES_SET[c] = new Set(AUTORISES[c]); });
const DEDICATED_TIERS = {};
const DED_WEIGHT = {};
const STATIC_SHARE = { 1: 0.15, 2: 0.2, 3: 0.35, 4: 0.5 };
const api = {
VETO_SOURCES: Object.assign({}, window.MathsGenerators.VETO_SOURCES, SOURCES),
_vetoGenerate(chapterId, tier) {
const t = Math.min(4, Math.max(1, parseInt(tier, 10) || 1));
if (Math.random() < (STATIC_SHARE[t] || 0)) return null;
const src = SOURCES[chapterId] || {};
const AG = window.MathsAdvancedGenerators;
const SD = window.MathsGenerators.SANTE_DEDICATED || {};
const pool = [];
if (DEDICATED[chapterId] && (!DEDICATED_TIERS[chapterId] || DEDICATED_TIERS[chapterId].includes(t))) {
const poids = DED_WEIGHT[chapterId] || 2;
for (let i = 0; i < poids; i++) pool.push(['ded', () => DEDICATED[chapterId](t, chapterId)]);
}
if (AG) {
(src.sup || []).forEach((s) => pool.push(['sup', () => AG.generate(s, t)]));
if (t <= 2) (src.lyc || []).forEach((s) => pool.push(['lyc', () => AG.generate(s, t + 1)]));
}
(src.sante || []).filter((s) => SD[s]).forEach((s) => pool.push(['ded', () => SD[s](Math.min(4, t + 1), chapterId)]));
if (!pool.length) return null;
const exclu = EXCLUDED[chapterId];
let kind, q = null;
for (let essai = 0; essai < 40; essai++) {
const [k, fn] = pick(pool);
kind = k;
try {
q = fn();
} catch (e) {
q = null;
}
if (!q || !q.statement) return null;
const remplace = REMPLACES[chapterId] && REMPLACES[chapterId][q.title];
if (remplace) {
q = remplace(t, chapterId);
kind = 'ded';
break;
}
if ((k === 'sup' || k === 'lyc') && AUTORISES_SET[chapterId] && !AUTORISES_SET[chapterId].has(q.title)) {
q = null;
continue;
}
if (!exclu || !exclu.test([q.title, q.skill, q.statement, q.hint1, q.hint2, q.solution].concat(q.options || []).join(' '))) break;
q = null;
}
if (!q) return null;
const retouche = kind !== 'ded' && RETOUCHES[chapterId] && RETOUCHES[chapterId][q.title];
if (retouche) q = retouche(q);
harmoniser(q);
q.chapterId = chapterId;
q.tier = t;
q.id = `${chapterId}-${kind}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
return q;
}
};
Object.keys(SOURCES).forEach((id) => {
api['generate' + id] = function (tier) {
return api._vetoGenerate(id, tier);
};
});
Object.assign(window.MathsGenerators, api);
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const r = String.raw;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const exo = (o) => Object.assign({ type: 'exact' }, o);
const tire = (tier, familles) => (familles[tier] ? bornes(pick(familles[tier])(tier)) : null);
const borne1 = (s) => (typeof s === 'string' ? s.replace(/(_(?:\{[^{}]*\}|\w))\^(?:\{1\}|1(?!\d))/g, '$1^{{1}}').replace(/\bC\^1\b/g, 'C^{{1}}') : s);
const bornes = (q) => {
for (const k of ['statement', 'solution', 'hint1', 'hint2']) q[k] = borne1(q[k]);
if (q.options) q.options = q.options.map(borne1);
return q;
};
const fr = (n, d) => G.formatFraction(n, d).replace('\\frac', '\\dfrac');
const qa = (n, d) => G.fracAnswer(n, d);
const nb = (v) => { const x = G.roundNum(v, 8); return Number.isInteger(x) ? G.formatThousands(x) : G.formatDecimal(x); };
const txt = (x) => G.formatDecimal(G.roundNum(x, 8), { text: true });
const par = (x) => (x < 0 ? `(${nb(x)})` : nb(x));
const pm = (x) => (x < 0 ? `- ${nb(-x)}` : `+ ${nb(x)}`);
const co = (a) => G.formatCoef(a);
const poly = (c, v = 'x') => G.formatPoly(c).replace(/x/g, v);
const suite = (n, f = (i) => i) => [...Array(n).keys()].map(f);
const total = (l) => G.roundNum(l.reduce((s, x) => s + x, 0), 8);
const IRR = '\n\n*Écrire un entier ou une fraction irréductible, par exemple 3/4.*';
const DEC = '\n\n*Écrire un nombre décimal, par exemple 0,25.*';
const COUPLE = '\n\n*Écrire un couple, par exemple (3 ; -2).*';
const code = (lignes) => '\n\n```python\n' + lignes.join('\n') + '\n```\n\n';
const juger = (o) => {
const k = rnd(1, 3), carte = (v) => ([t, p]) => ({ t, v, p });
return G._multiQuestion({
titre: o.titre, competence: o.competence, sujet: o.sujet, indice: o.indice, indice2: o.indice2,
propositions: G.shuffle(o.vrais).slice(0, k).map(carte(true)).concat(G.shuffle(o.faux).slice(0, 4 - k).map(carte(false)))
});
};
const preuve = (o) => G._orderQuestion(Object.assign({}, o, { titre: 'Ordonner une preuve : ' + o.titre }));
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--fig-rouge, #dc2626)';
const R2 = (v) => Math.round(v * 100) / 100;
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R2(w)} ${R2(h)}" width="${R2(w)}" height="${R2(h)}" style="width:100%; max-width:${R2(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const dot = (x, y, c = INK, k = 4) => `<circle cx="${R2(x)}" cy="${R2(y)}" r="${k}" fill="${c}"/>`;
const trace = (pts, c = BLUE, w = 2.6) => `<polyline points="${pts.map(([x, y]) => `${R2(x)},${R2(y)}`).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
const repere = (xmin, xmax, ymin, ymax, u = 34, v = u) => {
const X = (x) => 34 + (x - xmin) * u, Y = (y) => 16 + (ymax - y) * v, x0 = Math.min(Math.max(0, xmin), xmax), y0 = Math.min(Math.max(0, ymin), ymax);
let b = '';
for (let x = xmin; x <= xmax; x++) b += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: 0.5 }) + (x ? T(X(x), Y(y0) + 16, String(x).replace('-', '−'), { s: 12, w: 500, c: SOFT }) : '');
for (let y = ymin; y <= ymax; y++) b += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: 0.5 }) + (y ? T(X(x0) - 7, Y(y) + 4, String(y).replace('-', '−'), { s: 12, w: 500, c: SOFT, a: 'end' }) : '');
b += L(X(xmin), Y(y0), X(xmax), Y(y0), { w: 1.8 }) + L(X(x0), Y(ymin), X(x0), Y(ymax), { w: 1.8 });
return { X, Y, b, w: X(xmax) + 18, h: Y(ymin) + 26 };
};
const primitiveCondition05 = () => {
const n = pick([1, 2]), a = rnd(1, 3) * (n + 1) * pick([1, -1]), b = rnd(-6, 6), x0 = rnd(-1, 2), y0 = rnd(-5, 8), x1 = rnd(x0 + 1, 4), f = n === 2 ? [a, 0, b] : [a, b], P = (x) => a / (n + 1) * x ** (n + 1) + b * x, C = y0 - P(x0), v = P(x1) + C;
const F0 = n === 2 ? [a / 3, 0, b, 0] : [a / 2, b, 0];
return exo({
title: 'Primitive avec une condition', skill: 'Trouver la constante d\'une primitive',
statement: r`$F$ est la primitive de $f(x) = ${poly(f)}$ sur $\mathbb{R}$ telle que $F(${x0}) = ${y0}$. **Calcule $F(${x1})$.**`, answer: String(v), placeholder: 'Un entier',
hint1: r`Écris toutes les primitives de $f$ : elles contiennent une constante $C$.`, hint2: r`La condition $F(${x0}) = ${y0}$ donne $C$. Remplace ensuite $x$ par $${x1}$.`,
solution: r`Les primitives de $f$ sont $F(x) = ${poly(F0)} + C$.

La condition $F(${x0}) = ${y0}$ s'écrit $${P(x0)} + C = ${y0}$, donc $C = ${C}$.

Ainsi $F(${x1}) = ${P(x1)} ${pm(C)} = ${v}$.${''}

**Autre méthode.** $F(${x1}) = F(${x0}) + \displaystyle\int_{${x0}}^{${x1}} f(t)\,dt$ : la constante n'est alors pas nécessaire.`.replace(/ \+ 0 =/, ' =')
});
};
const chasles05 = () => {
const a = rnd(-3, 1, [0]), b = a + rnd(2, 4), c = b + rnd(2, 5), I = rnd(-6, 9, [0]), J = rnd(-6, 9, [0, I]), k = rnd(2, 4), m = rnd(-3, 3, [0]), t = pick([0, 1, 2]);
const int = (p, q, f = 'f(t)') => r`\displaystyle\int_{${p}}^{${q}} ${f}\,dt`;
const [q, v, s] = [
[int(b, c), J - I, r`$${int(a, c)} = ${int(a, b)} + ${int(b, c)}$, donc l'intégrale cherchée vaut $${J} ${pm(-I)} = ${J - I}$.`],
[int(a, c, `(${k}f(t) ${pm(m)})`), k * J + m * (c - a), r`Par linéarité, l'intégrale vaut $${k} \times ${par(J)} ${pm(m)} \times (${c} ${pm(-a)}) = ${k * J} ${pm(m * (c - a))} = ${k * J + m * (c - a)}$. L'intégrale de la constante $${m}$ est $${m}$ multiplié par la longueur de l'intervalle.`],
[int(c, b), I - J, r`D'abord, $${int(b, c)} = ${J} ${pm(-I)} = ${J - I}$ d'après la relation de Chasles. Quand on échange les bornes, l'intégrale change de signe : le résultat est $${I - J}$.`]
][t];
return exo({
title: 'Chasles et linéarité', skill: 'Utiliser les propriétés de l\'intégrale',
statement: r`$f$ est une fonction continue sur $\mathbb{R}$ telle que $${int(a, b)} = ${I}$ et $${int(a, c)} = ${J}$.

**Calcule $${q}$.**`, answer: String(v), placeholder: 'Un entier',
hint1: t === 1 ? r`Coupe l'intégrale d'une somme en deux intégrales.` : r`Place les trois bornes $${a}$, $${b}$ et $${c}$ sur un axe.`, hint2: t === 1 ? r`$${int(a, c, m)} = ${m} \times (${c} ${pm(-a)})$.` : r`Relation de Chasles : $\int_p^r f = \int_p^q f + \int_q^r f$.${t === 2 ? r` Et $\int_p^q f = -\int_q^p f$.` : ''}`, solution: s.replace(/\(([-\d]+) \+ 0\)/, '$1')
});
};
const parite05 = (tier) => {
const a = rnd(1, 3), I = rnd(1, 9), imp = pick([r`t^3\cos t`, r`\dfrac{t}{1 + t^2}`, r`t\,e^{-t^2}`, r`\sin(t^3)`]), k = rnd(2, 5), c = rnd(1, 4);
const direct = tier === 1, poly3 = [rnd(1, 9), 3 * rnd(1, 3), rnd(-9, 9, [0]), rnd(1, 5)], v2 = 2 * (poly3[1] / 3 * a ** 3 + poly3[3] * a);
if (direct) return exo({
title: 'Intégrale et parité', skill: 'Utiliser la symétrie d\'une fonction',
statement: r`Calcule $I = \displaystyle\int_{-${a}}^{${a}} (${poly(poly3, 't')})\,dt$.`, answer: String(v2), placeholder: 'Un entier',
hint1: r`L'intervalle est symétrique par rapport à $0$. Sépare les puissances impaires et les puissances paires de $t$.`, hint2: r`Sur $[-a ; a]$, l'intégrale d'une fonction impaire est nulle. Celle d'une fonction paire est le double de l'intégrale sur $[0 ; a]$.`,
solution: r`Les termes $${poly([poly3[0], 0, 0, 0], 't')}$ et $${poly([poly3[2], 0], 't')}$ sont impairs : leur intégrale sur $[-${a} ; ${a}]$ est nulle.

Il reste la partie paire : $I = 2\displaystyle\int_0^{${a}} (${poly([poly3[1], 0, poly3[3]], 't')})\,dt = 2\left[${poly([poly3[1] / 3, 0, poly3[3], 0], 't')}\right]_0^{${a}} = 2 \times ${v2 / 2} = ${v2}$.`
});
const v = 2 * k * I + 2 * a * c;
return exo({
title: 'Intégrale et parité', skill: 'Utiliser la symétrie d\'une fonction',
statement: r`$g$ est une fonction continue et **paire** telle que $\displaystyle\int_0^{${a}} g(t)\,dt = ${I}$.

**Calcule $\displaystyle\int_{-${a}}^{${a}} \left(${k}g(t) + ${imp} + ${c}\right)dt$.**`, answer: String(v), placeholder: 'Un entier',
hint1: r`Coupe l'intégrale en trois. Un des trois termes a une intégrale nulle : lequel ?`, hint2: r`$t \mapsto ${imp}$ est impaire.`,
solution: r`• $g$ est paire : $\displaystyle\int_{-${a}}^{${a}} g(t)\,dt = 2 \times ${I} = ${2 * I}$.
• $t \mapsto ${imp}$ est impaire et l'intervalle est symétrique : son intégrale est nulle. Inutile de chercher une primitive.
• L'intégrale de la constante $${c}$ vaut $${c} \times ${2 * a} = ${2 * a * c}$.

Le total est $${k} \times ${2 * I} + ${2 * a * c} = ${v}$.`
});
};
const deriverIntegrale05 = (tier) => {
const k = rnd(1, 4), n = pick([1, 2]), c = rnd(1, 3), a = rnd(0, 1), carre = tier >= 3, x = carre ? c * c : c;
const f = pick([{ t: (z) => r`\dfrac{${k}}{1 + ${z}^2}`, n: k, d: 1 + x * x }, { t: (z) => r`\dfrac{${z}}{${z} + ${k}}`, n: x, d: x + k }, { t: (z) => r`\sqrt{${z}^2 + ${2 * x + 1}}`, n: x + 1, d: 1 }]), [N, D] = carre ? [2 * c * f.n, f.d] : [f.n, f.d];
return exo({
title: 'Dériver une fonction définie par une intégrale', skill: 'Appliquer le théorème fondamental de l\'analyse',
statement: r`Pour $x \ge 0$, on pose $F(x) = \displaystyle\int_{${a}}^{${carre ? 'x^2' : 'x'}} ${f.t('t')}\,dt$. **Calcule $F'(${c})$.**${IRR}`, answer: qa(N, D), placeholder: 'Fraction irréductible',
hint1: carre ? r`Pose $G(x) = \displaystyle\int_{${a}}^{x} ${f.t('t')}\,dt$. Alors $F(x) = G(x^2)$.` : r`Il est inutile de calculer l'intégrale.`, hint2: carre ? r`$F'(x) = 2x\,G'(x^2)$, et $G'$ est la fonction qui est sous l'intégrale.` : r`Si $f$ est continue, $x \mapsto \displaystyle\int_a^x f(t)\,dt$ a pour dérivée $f$.`,
solution: r`La fonction $f : t \mapsto ${f.t('t')}$ est continue sur $[0 ; +\infty[$. D'après le théorème fondamental, $x \mapsto \displaystyle\int_{${a}}^x f(t)\,dt$ a pour dérivée $f$.

${carre ? r`Ici, la borne est $x^2$ : c'est une fonction composée, donc $F'(x) = 2x\,f(x^2)$.

$F'(${c}) = ${2 * c} \times f(${c * c}) = ${2 * c} \times ${fr(f.n, f.d)} = ${fr(N, D)}$.` : r`Donc $F'(${c}) = f(${c}) = ${fr(N, D)}$.

La borne $${a}$ ne joue aucun rôle : la changer ajoute une constante à $F$.`}`
});
};
const aireFigure05 = () => {
let y; do { y = suite(7, () => rnd(-3, 4)); } while (y.filter((v) => v < 0).length < 2 || y.filter((v) => v > 0).length < 2 || y.some((v, i) => i && v * y[i - 1] < 0 && v !== -y[i - 1]));
const t = suite(6, (i) => (y[i] + y[i + 1]) / 2), I = total(t), g = repere(0, 6, -3, 4, 40, 34);
const fig = svg(g.w, g.h, `Courbe de f sur l'intervalle de 0 à 6 : ligne brisée joignant les points ${y.map((v, i) => `(${i} ; ${v})`).join(', ')}`, g.b + trace(y.map((v, i) => [g.X(i), g.Y(v)])) + y.map((v, i) => dot(g.X(i), g.Y(v), BLUE, 3.5)).join(''));
const pos = total(t.filter((x) => x > 0)), neg = total(t.filter((x) => x < 0));
return exo({
title: 'Lire une intégrale sur une courbe', skill: 'Interpréter une intégrale comme une aire algébrique',
statement: r`Voici la courbe d'une fonction $f$, affine par morceaux.${fig}**Calcule $\displaystyle\int_0^6 f(t)\,dt$.**${DEC}`, answer: txt(I), placeholder: 'Un nombre',
hint1: r`Découpe en bandes de largeur $1$ : ce sont des triangles et des trapèzes.`, hint2: r`Une aire située sous l'axe des abscisses compte négativement. Sur une bande, l'intégrale est la moyenne des deux hauteurs.`,
solution: r`Sur chaque bande de largeur $1$, l'intégrale vaut $\dfrac{f(k) + f(k + 1)}{2}$ :

${t.map((v, i) => r`• de $${i}$ à $${i + 1}$ : $${nb(v)}$`).join(' ;\n')}.

La partie au-dessus de l'axe donne $${nb(pos)}$ et la partie en dessous $${nb(neg)}$. Donc $\displaystyle\int_0^6 f(t)\,dt = ${nb(pos)} ${pm(neg)} = ${nb(I)}$.${neg === 0 ? '' : r`

L'aire totale coloriée serait $${nb(pos - neg)}$ : ce n'est pas la même chose que l'intégrale.`}`.replace(/ \+ 0 =/, ' =')
});
};
const trapezes05 = () => {
const T = [0]; while (T.length < 5) T.push(T[T.length - 1] + pick([1, 1, 2, 2, 4])); const pic = rnd(4, 9) * 2, C = [0, rnd(2, pic / 2) * 2 - 2, pic, rnd(1, pic / 2 - 1) * 2, pick([0, 2])]; C[4] = Math.min(C[4], C[3]);
const p = suite(4, (i) => (C[i] + C[i + 1]) / 2 * (T[i + 1] - T[i])), S = total(p);
return exo({
title: 'Programme : aire sous une courbe de concentration', skill: 'Exécuter la méthode des trapèzes',
statement: `On a mesuré la concentration d'un antibiotique dans le sang d'un cheval : C[i] (en mg/L) à l'instant T[i] (en heures).${code([`T = [${T.join(', ')}]`, `C = [${C.join(', ')}]`, '', 'def aire(T, C):', '    s = 0', '    for i in range(len(T) - 1):', '        s = s + (C[i] + C[i + 1]) / 2 * (T[i + 1] - T[i])', '    return s'])}**Que renvoie \`aire(T, C)\` ?**`, answer: txt(S), placeholder: 'Un nombre',
hint1: 'Chaque tour de boucle ajoute l\'aire d\'un trapèze, entre deux mesures qui se suivent.', hint2: r`Aire d'un trapèze : moyenne des deux hauteurs, multipliée par la largeur. Attention, les largeurs ne sont pas toutes égales.`,
solution: r`Il y a $5$ mesures, donc $4$ trapèzes :

${p.map((v, i) => r`• $\dfrac{${C[i]} + ${C[i + 1]}}{2} \times (${T[i + 1]} - ${T[i]}) = ${nb(v)}$`).join(' ;\n').replace(/\+ 0\}/g, '+ {0}}')}.

La somme vaut $${nb(S)}$. En pharmacologie, c'est une valeur approchée de l'exposition au médicament, en mg·h/L.`
});
};
const changeAffine05 = () => {
const a = pick([2, 3, 4, 5, -1, -2]), b = rnd(-5, 5, [0]), p = rnd(-1, 2), q = p + rnd(1, 3), A = a * p + b, B = a * q + b, I = rnd(1, 12) * pick([1, -1]), [lo, hi] = [Math.min(A, B), Math.max(A, B)];
return exo({
title: 'Changement de variable affine', skill: 'Transformer les bornes et l\'élément différentiel',
statement: r`$f$ est continue sur $\mathbb{R}$ et $\displaystyle\int_{${lo}}^{${hi}} f(u)\,du = ${I}$. **Calcule $\displaystyle\int_{${p}}^{${q}} f(${poly([a, b], 't')})\,dt$.**${IRR}`, answer: qa(I, Math.abs(a)), placeholder: 'Un nombre exact',
hint1: r`Pose $u = ${poly([a, b], 't')}$. Que deviennent les bornes ? Que devient $dt$ ?`, hint2: r`$du = ${co(a)}dt$, donc $dt = ${fr(1, a)}du$. Quand $t = ${p}$, $u = ${A}$.`,
solution: r`On pose $u = ${poly([a, b], 't')}$, donc $du = ${co(a)}dt$ et $dt = ${fr(1, a)}\,du$.

Quand $t = ${p}$, $u = ${A}$. Quand $t = ${q}$, $u = ${B}$.

$\displaystyle\int_{${p}}^{${q}} f(${poly([a, b], 't')})\,dt = ${fr(1, a)}\int_{${A}}^{${B}} f(u)\,du${a < 0 ? r` = ${fr(1, -a)}\int_{${B}}^{${A}} f(u)\,du` : ''} = ${fr(I, Math.abs(a))}$.${a < 0 ? ' Le signe disparaît quand on remet les bornes dans l\'ordre.' : ''}`.replace(/-1\\,du/, '-du').replace(/= 1\\int/, r`= \int`).replace(/= -1\\int/, r`= -\int`)
});
};
const racineChange05 = () => {
const a = rnd(2, 5), k = pick([1, 1, 2, 3]), A = 2 * k * (a - 1), B = 2 * k;
return exo({
title: 'Changement de variable avec une racine', skill: 'Changer de variable, puis intégrer par parties',
statement: r`Avec le changement de variable $x = t^2$, on trouve $\displaystyle\int_0^{${a * a}} ${k === 1 ? '' : k}e^{\sqrt{x}}\,dx = a\,e^{${a}} + b$, avec $a$ et $b$ entiers.

**Donne le couple $(a ; b)$.**${COUPLE}`, answer: `(${A} ; ${B})`, placeholder: '(a ; b)',
hint1: r`$x = t^2$ avec $t \ge 0$ : alors $\sqrt{x} = t$ et $dx = 2t\,dt$. Pense aux bornes.`, hint2: r`Il reste $\displaystyle${2 * k}\int_0^{${a}} t\,e^t\,dt$ : intègre par parties, en dérivant $t$.`,
solution: r`On pose $x = t^2$, avec $t \in [0 ; ${a}]$. Alors $dx = 2t\,dt$ et $\sqrt{x} = t$ : l'intégrale vaut $\displaystyle ${2 * k}\int_0^{${a}} t\,e^t\,dt$.

Par parties : $\displaystyle\int_0^{${a}} t\,e^t\,dt = \left[t\,e^t\right]_0^{${a}} - \int_0^{${a}} e^t\,dt = ${a}e^{${a}} - (e^{${a}} - 1) = ${a - 1 === 1 ? '' : a - 1}e^{${a}} + 1$.

On multiplie par $${2 * k}$ : on obtient $${A}e^{${a}} + ${B}$, donc $(a ; b) = (${A} ; ${B})$.`
});
};
const gauss05 = (tier) => {
const s = rnd(2, 6), m = rnd(-4, 9, [0]), k = tier === 4 ? pick([0, 1]) : pick([0, 0, 2]), c = rnd(2, 5);
const d = rnd(-4, 6, [0, -c * m]), e = r`e^{-\frac{(x ${pm(-m)})^2}{${2 * s * s}}}`, K = k === 0 ? [s, 1] : k === 1 ? [s * (c * m + d), 1] : [1, s];
return exo({
title: 'Se ramener à l\'intégrale de Gauss', skill: 'Changer de variable dans une intégrale généralisée',
statement: r`On rappelle que $\displaystyle\int_{-\infty}^{+\infty} e^{-t^2/2}\,dt = \sqrt{2\pi}$.

On a alors $\displaystyle\int_{-\infty}^{+\infty} ${k === 1 ? `(${poly([c, d])})\\,` : ''}${k === 2 ? r`e^{-\frac{${s * s}x^2}{2}}` : e}\,dx = K\sqrt{2\pi}$. **Calcule $K$.**${IRR}`, answer: qa(...K), placeholder: 'Un nombre exact',
hint1: k === 2 ? r`Pose $t = ${s}x$ : que devient l'exposant ?` : r`Pose $t = \dfrac{x ${pm(-m)}}{${s}}$ : que devient l'exposant ?`, hint2: k === 2 ? r`$dx = \dfrac{1}{${s}}\,dt$.` : k === 1 ? r`$x = ${s}t ${pm(m)}$ et $dx = ${s}\,dt$. De plus, $t \mapsto t\,e^{-t^2/2}$ est impaire.` : r`$dx = ${s}\,dt$. Les bornes restent infinies.`,
solution: k === 2 ? r`On pose $t = ${s}x$ : $\dfrac{${s * s}x^2}{2} = \dfrac{t^2}{2}$ et $dx = \dfrac{1}{${s}}\,dt$. Les bornes restent $-\infty$ et $+\infty$.

L'intégrale vaut $\dfrac{1}{${s}}\displaystyle\int_{-\infty}^{+\infty} e^{-t^2/2}\,dt = \dfrac{1}{${s}}\sqrt{2\pi}$, donc $K = \dfrac{1}{${s}}$.` : r`On pose $t = \dfrac{x ${pm(-m)}}{${s}}$ : l'exposant devient $-\dfrac{t^2}{2}$, et $dx = ${s}\,dt$. Les bornes restent $-\infty$ et $+\infty$.

${k === 0 ? r`L'intégrale vaut $${s}\displaystyle\int_{-\infty}^{+\infty} e^{-t^2/2}\,dt = ${s}\sqrt{2\pi}$, donc $K = ${s}$.

C'est ce calcul qui donne le coefficient $\dfrac{1}{\sigma\sqrt{2\pi}}$ de la loi normale.` : r`On a $x = ${s}t ${pm(m)}$, donc $${poly([c, d])} = ${c * s}t ${pm(c * m + d)}$.

$t \mapsto t\,e^{-t^2/2}$ est impaire et son intégrale converge : elle est nulle. Il reste $${s} \times ${par(c * m + d)}\sqrt{2\pi}$, donc $K = ${K[0]}$.`}`
});
};
const reste05 = () => {
const cas = pick([0, 1]), e = pick([1, 2, 3]), k = rnd(1, 6), c = pick([1, 2, 5]);
if (cas === 0) {
const n = c * 10 ** e;
return exo({
title: 'Où couper une intégrale infinie ?', skill: 'Majorer le reste d\'une intégrale convergente',
statement: r`Pour programmer le calcul de $\displaystyle\int_1^{+\infty} \dfrac{${c}}{t^2 + ${k}t}\,dt$, on s'arrête à une borne $A$. L'erreur est $R(A) = \displaystyle\int_A^{+\infty} \dfrac{${c}}{t^2 + ${k}t}\,dt$. On majore $\dfrac{${c}}{t^2 + ${k}t}$ par $\dfrac{${c}}{t^2}$.

**Quel est le plus petit entier $A$ pour lequel cette majoration garantit $R(A) \le 10^{-${e}}$ ?**`, answer: String(n), placeholder: 'Un entier',
hint1: r`Calcule $\displaystyle\int_A^{x} \dfrac{${c}}{t^2}\,dt$, puis fais tendre $x$ vers $+\infty$.`, hint2: r`$\displaystyle\int_A^{+\infty} \dfrac{${c}}{t^2}\,dt = \dfrac{${c}}{A}$.`,
solution: r`Pour $t \ge 1$, $0 \le \dfrac{${c}}{t^2 + ${k}t} \le \dfrac{${c}}{t^2}$.

$\displaystyle\int_A^x \dfrac{${c}}{t^2}\,dt = \dfrac{${c}}{A} - \dfrac{${c}}{x}$, qui tend vers $\dfrac{${c}}{A}$ quand $x \to +\infty$. Donc $R(A) \le \dfrac{${c}}{A}$.

$\dfrac{${c}}{A} \le 10^{-${e}}$ équivaut à $A \ge ${c === 1 ? '' : c + r` \times `}10^{${e}} = ${nb(n)}$.`.replace('10^{1}', '10')
});
}
const p = pick([2, 3, 4]), a = pick([[1, 1], [1, 2], [1, 5], [1, 10]]), n = Math.ceil(a[1] * p * Math.LN10 - 1e-9), M = r`e^{-${a[1] === 1 ? 't' : `t/${a[1]}`}}`;
return exo({
title: 'Où couper une intégrale infinie ?', skill: 'Majorer le reste d\'une intégrale convergente',
statement: r`Un produit est éliminé à la vitesse $v(t) = ${fr(1, a[1])}${M}$ (en g/h). La quantité encore à éliminer à l'instant $A$ est $R(A) = \displaystyle\int_A^{+\infty} v(t)\,dt$.

**Quel est le plus petit nombre entier d'heures $A$ tel que $R(A) \le 10^{-${p}}$ g ?** On donne $\ln 10 \approx 2{,}303$.`.replace(r`= 1e`, '= e'), answer: String(n), placeholder: 'Un entier',
hint1: r`Calcule d'abord $R(A)$ avec une primitive.`, hint2: r`$R(A) = e^{-A${a[1] === 1 ? '' : `/${a[1]}`}}$. Prends ensuite le logarithme.`,
solution: r`Une primitive de $v$ est $-${M}$. Donc $\displaystyle\int_A^x v(t)\,dt = ${M.replace('t', 'A')} - ${M.replace('t', 'x')}$, et $R(A) = ${M.replace('t', 'A')}$ quand $x \to +\infty$.

$${M.replace('t', 'A')} \le 10^{-${p}}$ équivaut à $A \ge ${a[1] === 1 ? '' : a[1] + r` \times `}${p}\ln 10 \approx ${nb(Math.round(a[1] * p * 2.302585 * 100) / 100)}$.

Le plus petit entier est $${n}$.`
});
};
const lnPuissance05 = (tier) => {
const n = tier === 3 ? pick([2, 3]) : pick([3, 4, 5]), c = pick([1, 1, 2, 3]), I = [[1, -1]];
for (let k = 1; k <= n; k++) I.push([1 - k * I[k - 1][0], -k * I[k - 1][1]]);
const e2 = ([a, b]) => `${co(a)}e${b ? ' ' + pm(b) : ''}`.replace(/^0e \+ /, '').replace(/^0e - /, '-');
return exo({
title: 'Suite d\'intégrales avec un logarithme', skill: 'Trouver et utiliser une relation de récurrence',
statement: r`Pour $n \ge 0$, on pose $I_n = \displaystyle\int_1^e (\ln x)^n\,dx$. On a $${c === 1 ? '' : c}I_{${n}} = a\,e + b$, avec $a$ et $b$ entiers.

**Donne le couple $(a ; b)$.**${COUPLE}`, answer: `(${c * I[n][0]} ; ${c * I[n][1]})`, placeholder: '(a ; b)',
hint1: r`Intègre par parties en écrivant $(\ln x)^n = 1 \times (\ln x)^n$ : une primitive de $1$ est $x$.`, hint2: r`On obtient $I_n = e - n\,I_{n-1}$ pour $n \ge 1$, avec $I_0 = e - 1$.`,
solution: r`**Récurrence.** Par parties, avec $u(x) = x$ et $v(x) = (\ln x)^n$ : $I_n = \left[x(\ln x)^n\right]_1^e - \displaystyle\int_1^e x \times \dfrac{n(\ln x)^{n-1}}{x}\,dx = e - n\,I_{n-1}$ pour $n \ge 1$.

**Calcul.** $I_0 = e - 1$, puis :

${suite(n, (k) => r`• $I_{${k + 1}} = e - ${k ? k + 1 : ''}${I[k][0] ? `(${e2(I[k])})` : r` \times ${par(I[k][1])}`} = ${e2(I[k + 1])}$`).join(' ;\n')}.${c === 1 ? '' : r`

On multiplie par $${c}$.`}

Donc $(a ; b) = (${c * I[n][0]} ; ${c * I[n][1]})$.`
});
};
const exposition05 = () => {
const [p, q] = pick([[2, 1], [3, 1], [4, 1], [4, 2], [5, 2], [6, 2], [6, 3], [8, 2], [10, 5]]), a = rnd(2, 15), e = (n) => (n === 1 ? 'e^{-t}' : `e^{-t/${n}}`), Cl = pick([2, 4, 5, 10]), S = a * (p - q), dose = Math.random() < 0.5;
return exo({
title: 'Exposition totale à un médicament', skill: 'Calculer une intégrale généralisée de différence d\'exponentielles',
statement: r`Après une prise orale, la concentration (en mg/L) est $C(t) = ${a}\left(${e(p)} - ${e(q)}\right)$, avec $t$ en heures. L'exposition totale est $E = \displaystyle\int_0^{+\infty} C(t)\,dt$.

${dose ? r`La quantité éliminée est $${Cl} \times E$ (en mg), car le volume de sang épuré est de $${Cl}$ L par heure. **Calcule cette quantité.**` : '**Calcule $E$, en mg·h/L.**'}`, answer: String(dose ? S * Cl : S), placeholder: 'Un entier',
hint1: r`Calcule d'abord $\displaystyle\int_0^{+\infty} e^{-t/k}\,dt$ pour $k > 0$.`, hint2: r`$\displaystyle\int_0^x e^{-t/k}\,dt = k(1 - e^{-x/k}) \to k$. Les deux intégrales convergent : tu peux donc les soustraire.`,
solution: r`Pour $k > 0$, $\displaystyle\int_0^x e^{-t/k}\,dt = \left[-k\,e^{-t/k}\right]_0^x = k - k\,e^{-x/k}$, qui tend vers $k$ quand $x \to +\infty$.

Les deux intégrales convergent, donc, par linéarité, $E = ${a}(${p} - ${q}) = ${S}$ mg·h/L.${dose ? r`

La quantité éliminée est $${Cl} \times ${S} = ${S * Cl}$ mg.` : ''}`
});
};
const VRAI05 = [
[r`L'intégrale $\displaystyle\int_1^{+\infty} \dfrac{dt}{t^2}$ converge.`, r`$\displaystyle\int_1^x \dfrac{dt}{t^2} = 1 - \dfrac{1}{x} \to 1$.`],
[r`Si $f$ est continue et positive sur $[0 ; 1]$ avec $\displaystyle\int_0^1 f(t)\,dt = 0$, alors $f$ est nulle sur $[0 ; 1]$.`, r`C'est la propriété du cours. Les trois hypothèses servent : continue, positive, intégrale nulle.`],
[r`Si $f$ est continue sur $\mathbb{R}$, alors $x \mapsto \displaystyle\int_0^x f(t)\,dt$ est dérivable, de dérivée $f$.`, r`C'est le théorème fondamental de l'analyse.`],
[r`Si $f$ est continue et impaire, alors $\displaystyle\int_{-2}^{2} f(t)\,dt = 0$.`, r`Les deux moitiés se compensent : on le voit avec le changement de variable $u = -t$.`],
[r`Si $f \le g$ sur $[0 ; 1]$, avec $f$ et $g$ continues, alors $\displaystyle\int_0^1 f(t)\,dt \le \int_0^1 g(t)\,dt$.`, r`C'est la croissance de l'intégrale. Les bornes sont dans le bon sens.`],
[r`Deux primitives d'une même fonction sur un intervalle diffèrent d'une constante.`, r`Leur différence a une dérivée nulle sur un intervalle : elle est constante.`]
];
const FAUX05 = [
[r`Si $f(t) \to 0$ quand $t \to +\infty$, alors $\displaystyle\int_1^{+\infty} f(t)\,dt$ converge.`, r`$\dfrac{1}{t} \to 0$, mais $\displaystyle\int_1^x \dfrac{dt}{t} = \ln x \to +\infty$.`],
[r`Si $f$ est continue sur $[0 ; 1]$ avec $\displaystyle\int_0^1 f(t)\,dt = 0$, alors $f$ est nulle sur $[0 ; 1]$.`, r`Il manque « positive ». Pour $f(t) = 2t - 1$, l'intégrale est nulle.`],
[r`Si $f$ et $g$ sont continues, alors $\displaystyle\int_0^1 f(t)g(t)\,dt = \int_0^1 f(t)\,dt \times \int_0^1 g(t)\,dt$.`, r`Pour $f(t) = g(t) = t$ : $\dfrac{1}{3}$ d'un côté, $\dfrac{1}{4}$ de l'autre.`],
[r`$\displaystyle\int_{-1}^{1} \dfrac{dt}{t^2} = \left[-\dfrac{1}{t}\right]_{-1}^{1} = -2$.`, r`La fonction n'est pas définie en $0$, et l'intégrale diverge. Une fonction positive ne peut d'ailleurs pas avoir une intégrale négative.`],
[r`Si $f$ est continue sur $[0 ; 1]$, alors $\left|\displaystyle\int_0^1 f(t)\,dt\right| = \int_0^1 |f(t)|\,dt$.`, r`On a seulement $\le$. Pour $f(t) = 2t - 1$, le membre de gauche est nul et celui de droite vaut $\dfrac{1}{2}$.`],
[r`$\displaystyle\int_0^1 \dfrac{dt}{t}$ converge, car l'intervalle est de longueur finie.`, r`$\displaystyle\int_x^1 \dfrac{dt}{t} = -\ln x \to +\infty$ quand $x \to 0^+$ : l'intégrale diverge.`]
];
const juger05 = () => juger({
titre: 'Intégrales : juger des affirmations', competence: 'Vérifier les hypothèses avant de conclure', sujet: r`Pour chaque affirmation, cherche si toutes les hypothèses utiles sont présentes.`,
vrais: VRAI05, faux: FAUX05, indice: 'Pour les intégrales généralisées, reviens à la définition : une limite.', indice2: r`Teste avec $\dfrac{1}{t}$ et avec $f(t) = 2t - 1$ sur $[0 ; 1]$.`
});
const ordre05 = () => pick([
() => preuve({
titre: 'l\'intégrale d\'une fonction impaire', sujet: r`$f$ est continue et impaire sur $[-a ; a]$. On veut démontrer que $\displaystyle\int_{-a}^{a} f(t)\,dt = 0$.`,
etapes: [
r`La relation de Chasles coupe l'intégrale en $0$ : $\displaystyle\int_{-a}^{a} f(t)\,dt = \int_{-a}^{0} f(t)\,dt + \int_0^a f(t)\,dt$.`,
r`Dans la première de ces deux intégrales, on pose $u = -t$, donc $dt = -du$ : elle devient $\displaystyle\int_{a}^{0} f(-u)(-du)$.`,
r`On remet les bornes dans l'ordre, ce qui absorbe le signe : on obtient $\displaystyle\int_0^a f(-u)\,du$.`,
r`$f$ est impaire, donc $f(-u) = -f(u)$ : cette intégrale est égale à $\displaystyle -\int_0^a f(u)\,du$.`,
r`La somme des deux morceaux est donc nulle.`
],
retenir: r`Le même calcul avec une fonction paire donne $2\displaystyle\int_0^a f(t)\,dt$.`
}),
() => preuve({
titre: 'convergence sans primitive connue', sujet: r`On veut démontrer que $\displaystyle\int_1^{+\infty} e^{-t^2}\,dt$ converge, en revenant à la définition.`,
etapes: [
r`Pour $t \ge 1$, on a $t^2 \ge t$, donc $0 \le e^{-t^2} \le e^{-t}$.`,
r`On intègre cet encadrement entre $1$ et $x$ : $\displaystyle 0 \le \int_1^x e^{-t^2}\,dt \le \int_1^x e^{-t}\,dt$.`,
r`La dernière intégrale se calcule : elle vaut $e^{-1} - e^{-x}$, donc elle est inférieure à $e^{-1}$. La fonction $F(x) = \displaystyle\int_1^x e^{-t^2}\,dt$ est donc majorée.`,
r`De plus, $F'(x) = e^{-x^2} > 0$ : cette fonction $F$ est aussi croissante.`,
r`Croissante et majorée, $F$ a une limite finie en $+\infty$ : par définition, l'intégrale converge.`
],
retenir: r`Quand on ne connaît pas de primitive, on compare à une fonction que l'on sait intégrer. On prouve la convergence, pas la valeur.`
}),
() => preuve({
titre: 'une somme minorée par une intégrale', sujet: r`On note $H_n = 1 + \dfrac{1}{2} + \dots + \dfrac{1}{n}$. On veut démontrer que $H_n \ge \ln(n + 1)$.`,
etapes: [
r`Soit $k \ge 1$ un entier. Pour $t \in [k ; k + 1]$, la décroissance de la fonction inverse donne $\dfrac{1}{t} \le \dfrac{1}{k}$.`,
r`On intègre cette inégalité sur $[k ; k + 1]$, de longueur $1$ : $\displaystyle\int_k^{k+1} \dfrac{dt}{t} \le \dfrac{1}{k}$.`,
r`On ajoute les inégalités obtenues pour $k = 1, 2, \dots, n$. La relation de Chasles donne $\displaystyle\int_1^{n+1} \dfrac{dt}{t} \le H_n$.`,
r`Le membre de gauche vaut $\ln(n + 1) - \ln 1 = \ln(n + 1)$, ce qui donne l'inégalité annoncée.`
],
retenir: r`Comparer une somme et une intégrale : encadrer $f(t)$ sur $[k ; k + 1]$, intégrer, puis additionner.`
})
])();
const erreurIPP05 = () => {
const a = rnd(2, 6), b = rnd(-5, 7, [0, -a]), faux = pick([2, 3, 4, 5]), P = poly([a, b], 't'), E = (x, y) => `${co(x)}e${y ? ' ' + pm(y) : ''}`;
if (faux === 5 && b === 0) return erreurIPP05();
const cr = faux === 3 ? [a + b, 0] : [a + b, -b], it = faux === 4 ? [a, 0] : [a, -a], s = faux === 2 ? 1 : -1, fin = faux === 5 ? [b, -b - a] : [cr[0] + s * it[0], cr[1] + s * it[1]];
return G._errorQuestion({
sujet: 'une intégration par parties', competence: 'Contrôler une intégration par parties',
intro: r`Un étudiant calcule $I = \displaystyle\int_0^1 (${P})\,e^t\,dt$.`,
lignes: [r`On pose $v(t) = ${P}$ et $u'(t) = e^t$, donc $v'(t) = ${a}$ et $u(t) = e^t$.`, r`$I = \left[(${P})\,e^t\right]_0^1 ${s < 0 ? '-' : '+'} \displaystyle\int_0^1 ${a}e^t\,dt$`, r`$\left[(${P})\,e^t\right]_0^1 = ${E(...cr)}$`, r`$\displaystyle\int_0^1 ${a}e^t\,dt = ${E(...it)}$`, r`$I = ${E(...fin).replace(/^0e \+ /, '').replace(/^0e - /, '-')}$`],
fausse: faux, pourquoi: { 2: r`La formule est $\int u'v = [uv] - \int uv'$ : il faut un signe moins.`, 3: r`Il faut retrancher la valeur en $0$, qui est $${b}$ : elle n'est pas nulle, car $e^0 = 1$.`, 4: r`$\displaystyle\int_0^1 ${a}e^t\,dt = ${a}(e - 1)$ : la valeur en $0$ n'est pas nulle.`, 5: r`On soustrait toute l'intégrale, donc $-(${E(a, -a)}) = -${a}e + ${a}$. Le signe du second terme a été oublié.` }[faux],
correction: r`$I = (${E(a + b, -b)}) - (${E(a, -a)}) = ${E(b, a - b)}$.`,
indice: r`Écris la formule d'intégration par parties, puis compare ligne par ligne.`, indice2: r`$e^0 = 1$ : une valeur en $0$ ne disparaît pas toute seule.`
}, 'veto-05', 3);
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_veto-05'(tier) {
return tire(tier, { 1: [primitiveCondition05, chasles05, parite05, deriverIntegrale05], 2: [aireFigure05, trapezes05, changeAffine05, parite05, juger05], 3: [racineChange05, gauss05, deriverIntegrale05, juger05, ordre05, erreurIPP05, lnPuissance05], 4: [reste05, lnPuissance05, exposition05, ordre05, gauss05] });
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["veto-05"] = "2dfd20";
