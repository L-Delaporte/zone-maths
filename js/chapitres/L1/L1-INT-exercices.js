// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL1.js, js/complementsL1b.js, js/complementsL1c.js : ne pas modifier.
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
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const r = String.raw;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const nb = (x) => { const [e, d] = String(Math.abs(+x.toFixed(9))).split('.'); return `${x < 0 ? '-' : ''}${e.length > 4 ? e.replace(/\B(?=(\d{3})+$)/g, '\\,') : e}${d ? `{,}${d}` : ''}`; };
const par = (n) => (n < 0 ? `(${nb(n)})` : nb(n));
const pm = (n) => (n < 0 ? `- ${nb(-n)}` : `+ ${nb(n)}`);
const red = (a, b) => { const g = pgcd(a, b) * (b < 0 ? -1 : 1); return [a / g, b / g]; };
const fr = (a, b) => { const [p, q] = red(a, b); return q === 1 ? nb(p) : r`${p < 0 ? '-' : ''}\frac{${nb(Math.abs(p))}}{${nb(q)}}`; };
const ft = (a, b) => { const [p, q] = red(a, b); return q === 1 ? String(p) : `${p}/${q}`; };
const lin = (T) => {
let s = '';
for (const [c, v] of T) { if (!c) continue; const a = Math.abs(c), t = v ? (a === 1 ? v : nb(a) + v) : nb(a); s += s ? (c < 0 ? ' - ' : ' + ') + t : (c < 0 ? '-' : '') + t; }
return s || '0';
};
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o, juste, faux, mess) => { const list = G.shuffle([juste, ...faux]); return Object.assign({ type: 'mcq', options: list, correctIndex: list.indexOf(juste), answer: juste }, mess && { explanations: list.map((x) => (x === juste ? '' : mess[faux.indexOf(x)])) }, o); };
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const juger = (o, banque) => {
const v = G.shuffle(banque.filter((x) => x[1])), f = G.shuffle(banque.filter((x) => !x[1])), k = rnd(1, 3);
return G._multiQuestion(Object.assign({ propositions: v.slice(0, k).concat(f.slice(0, 4 - k)).map(([t, w, p]) => ({ t, v: w, p })) }, o));
};
const amorcer = (o) => {
const j = rnd(0, Math.max(0, Math.min(o.fausse - 1, o.lignes.length - 2)));
return j ? Object.assign({}, o, { intro: `${o.intro}\n\n**Déjà vérifié, sans erreur.** ${o.lignes.slice(0, j).join(' ')}`, lignes: o.lignes.slice(j), fausse: o.fausse - j }) : o;
};
const autresLignes = (fausse) => [1, 2, 3, 4, 5, 6].filter((i) => i !== fausse).map((i) => ({ a: String(i), m: 'Reprends les lignes dans l\'ordre, depuis le début. Pour chacune, cherche la règle ou le théorème qui la justifie, puis vérifie toutes ses hypothèses.' }));
const fautive = (o) => (o.amorce ? fautive(Object.assign(amorcer(o), { amorce: false })) : exo({
title: o.titre, skill: o.competence || 'Repérer l\'étape fausse d\'un raisonnement',
statement: `${o.intro}\n\n${o.lignes.map((l, i) => `**Ligne ${i + 1}** : ${l}`).join('\n\n')}\n\nCe raisonnement contient une erreur. **Quelle est la première ligne fausse ?**\n\n*Écrire seulement son numéro.*`,
answer: String(o.fausse), acceptedAnswers: [`ligne ${o.fausse}`], fautes: autresLignes(o.fausse), placeholder: 'Numéro de la ligne', hint1: o.indice, hint2: o.indice2,
solution: `La première ligne fausse est la **ligne ${o.fausse}**. ${o.pourquoi}\n\n**Raisonnement corrigé.** ${o.correction}`
}));
const BLEU = 'var(--fig-bleu, #2563eb)', ROUGE = 'var(--fig-rouge, #dc2626)', VERT = 'var(--fig-vert, #047857)', GRIS = 'var(--text-muted, #64748b)', NOIR = 'var(--text-main, #0f172a)';
const repere = (o) => {
const [x0, x1] = o.x, [y0, y1] = o.y, W = Math.round((x1 - x0) * o.ux + 50), H = Math.round((y1 - y0) * o.uy + 36);
const f2 = (v) => Math.round(v * 100) / 100, X = (x) => f2(30 + (x - x0) * o.ux), Y = (y) => f2(H - 20 - (y - y0) * o.uy), ax = Math.max(x0, Math.min(0, x1)), ay = Math.max(y0, Math.min(0, y1));
const lbl = (v) => String(+v.toFixed(2)).replace('.', ',').replace('-', '−');
let s = '';
for (let x = x0; x <= x1 + 1e-9; x += o.px || 1) s += `<line x1="${X(x)}" y1="${Y(y0)}" x2="${X(x)}" y2="${Y(y1)}" stroke="${GRIS}" stroke-width="0.5" stroke-opacity="0.35"/><text x="${X(x)}" y="${Y(ay) + 14}" font-size="11" text-anchor="middle" fill="${GRIS}">${lbl(x)}</text>`;
for (let y = y0; y <= y1 + 1e-9; y += o.py || 1) s += `<line x1="${X(x0)}" y1="${Y(y)}" x2="${X(x1)}" y2="${Y(y)}" stroke="${GRIS}" stroke-width="0.5" stroke-opacity="0.35"/>${Math.abs(y - ay) < 1e-9 ? '' : `<text x="${X(ax) - 5}" y="${Y(y) + 4}" font-size="11" text-anchor="end" fill="${GRIS}">${lbl(y)}</text>`}`;
s += `<line x1="${X(x0)}" y1="${Y(ay)}" x2="${X(x1)}" y2="${Y(ay)}" stroke="${GRIS}" stroke-width="1.5"/><line x1="${X(ax)}" y1="${Y(y0)}" x2="${X(ax)}" y2="${Y(y1)}" stroke="${GRIS}" stroke-width="1.5"/>`;
return `<svg class="geo-svg-figure" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="width:100%; max-width:${W}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${o.titre}" xmlns="http://www.w3.org/2000/svg">${s}${o.corps(X, Y)}</svg>`;
};
const courbe = (X, Y, f, a, b, color = BLEU) => { const p = []; for (let i = 0; i <= 120; i++) { const x = a + (b - a) * i / 120; p.push(`${X(x)},${Y(f(x))}`); } return `<polyline points="${p.join(' ')}" fill="none" stroke="${color}" stroke-width="2.2"/>`; };
const point = (X, Y, x, y, color = ROUGE) => `<circle cx="${X(x)}" cy="${Y(y)}" r="3.6" fill="${color}"/>`;
const qa = (x, y) => red(x[0] * y[1] + y[0] * x[1], x[1] * y[1]), qm = (x, y) => red(x[0] * y[0], x[1] * y[1]);
const polyL = (cs, v = 'x') => {
let s = '';
cs.forEach(([p, q], k) => { if (!p) return; const m = k ? (k === 1 ? v : `${v}^${k}`) : '', c = Math.abs(p) === q && m ? '' : fr(Math.abs(p), q); s += s ? (p < 0 ? ' - ' : ' + ') + c + m : (p < 0 ? '-' : '') + c + m; });
return s || '0';
};
const D = r`\displaystyle\int`;
const borne = (b) => (b === 1 ? r`{\,1}` : `{${b}}`);
const moyenneINT = () => {
const a = rnd(-3, 2), L = rnd(1, 4), b = a + L, p = rnd(-3, 3, [0]), q = rnd(-4, 4), c = rnd(-5, 6), F = (x) => 2 * p * x ** 3 + 3 * q * x * x + 6 * c * x, f = lin([[p, 'x^2'], [q, 'x'], [c, '']]);
return exo({
title: 'Valeur moyenne d\'une fonction', skill: 'Calculer une valeur moyenne',
statement: r`Soit $f(x) = ${f}$.

**Quelle est la valeur moyenne de $f$ sur $[${a} ; ${b}]$ ?**

*Donner un entier ou une fraction irréductible.*`,
answer: ft(F(b) - F(a), 6 * L), placeholder: 'Ex. : 17/3',
hint1: r`Quelle est la hauteur du rectangle de base $[${a} ; ${b}]$ qui a la même aire (algébrique) que la courbe ?`, hint2: r`C'est $\dfrac{1}{b - a}${D}_a^b f$, avec $b - a = ${L}$.`,
solution: r`Une primitive de $f$ est $F(x) = ${polyL([[0, 1], [c, 1], red(q, 2), red(p, 3)])}$.

$${D}_{${a}}^${borne(b)} f = F(${b}) - F(${a}) = ${fr(F(b), 6)} - ${F(a) < 0 ? `\\left(${fr(F(a), 6)}\\right)` : fr(F(a), 6)} = ${fr(F(b) - F(a), 6)}$.

On divise par la longueur $${L}$ de l'intervalle : la valeur moyenne est $${fr(F(b) - F(a), 6 * L)}$.`
});
};
const pariteINT = () => {
const a = rnd(1, 4), p = rnd(-3, 3, [0]), c = rnd(-4, 5, [0]), k = rnd(2, 5), odd = pick([r`x^3\cos x`, r`x\,e^{x^2}`, r`\sin(${k}x)`, r`\dfrac{x}{1 + x^4}`, r`x^2\sin x`, r`\arctan(${k}x)`]), v = 2 * p * a ** 3 + 2 * c * a;
return exo({
title: 'Intégrale et parité', skill: 'Utiliser la parité pour simplifier une intégrale',
statement: r`**Calculer $I = ${D}_{-${a}}^${borne(a)} \left(${odd} ${p < 0 ? '-' : '+'} ${lin([[3 * Math.abs(p), 'x^2']])} ${pm(c)}\right)dx$.**

*Donner un entier.*`,
answer: String(v), placeholder: 'Un entier',
hint1: r`L'intervalle est symétrique par rapport à $0$. Étudie la parité de chaque terme.`, hint2: r`L'intégrale d'une fonction impaire sur $[-a ; a]$ est nulle. Pour une fonction paire, c'est le double de l'intégrale sur $[0 ; a]$.`,
solution: r`La fonction $x \mapsto ${odd}$ est continue et impaire : son intégrale sur $[-${a} ; ${a}]$ est nulle. Inutile de chercher une primitive.

Le reste, $${lin([[3 * p, 'x^2'], [c, '']])}$, est pair. Donc $I = 2${D}_0^${borne(a)} (${lin([[3 * p, 'x^2'], [c, '']])})\,dx = 2\left[${lin([[p, 'x^3'], [c, 'x']])}\right]_0^{\,${a}} = ${v}$.`
});
};
const chaslesINT = () => {
const a = rnd(-3, 1), b = a + rnd(1, 3), c = b + rnd(1, 4), I = rnd(-6, 8), J = rnd(-6, 8, [I]), K = rnd(-5, 6, [0]), l = rnd(2, 5), m = rnd(-4, 4, [0]), v = l * (J - I) + m * K;
return exo({
title: 'Linéarité et relation de Chasles', skill: 'Combiner les propriétés de l\'intégrale',
statement: r`$f$ et $g$ sont continues sur $\mathbb{R}$. On sait que

$${D}_{${a}}^${borne(b)} f = ${I}$, $\quad ${D}_{${a}}^${borne(c)} f = ${J}$ $\quad$ et $\quad ${D}_{${c}}^${borne(b)} g = ${-K}$.

**Combien vaut $${D}_{${b}}^${borne(c)} (${l}f ${m < 0 ? '-' : '+'} ${Math.abs(m) === 1 ? '' : Math.abs(m)}g)$ ?**`,
answer: String(v), placeholder: 'Un entier',
hint1: r`Calcule d'abord l'intégrale de $f$, puis celle de $g$, entre $${b}$ et $${c}$.`, hint2: r`Relation de Chasles pour $f$ ; pour $g$, échanger les bornes change le signe.`,
solution: r`**Chasles.** $${D}_{${b}}^${borne(c)} f = ${D}_{${a}}^${borne(c)} f - ${D}_{${a}}^${borne(b)} f = ${J} - ${par(I)} = ${J - I}$.

**Bornes échangées.** $${D}_{${b}}^${borne(c)} g = -${D}_{${c}}^${borne(b)} g = ${K}$.

**Linéarité.** Le résultat est $${l} \times ${par(J - I)} ${m < 0 ? '-' : '+'} ${Math.abs(m)} \times ${par(K)} = ${v}$.`
});
};
const aireINT = () => {
let y; do y = [0, 0, 0, 0].map(() => rnd(-3, 4)); while (new Set(y).size < 3 || y.every((t) => t >= 0) || y.every((t) => t <= 0));
const xs = [0, 2, 4, 6], T = [0, 1, 2].map((i) => y[i] + y[i + 1]), S = T[0] + T[1] + T[2], P = xs.map((x, i) => `(${x} ; ${y[i]})`);
const fig = repere({
x: [-1, 7], y: [-4, 5], ux: 42, uy: 24, titre: `Fonction affine par morceaux sur [0 ; 6]. Sa courbe est la ligne brisée qui relie les points ${P.join(', ')}.`,
corps: (X, Y) => `<path d="M${X(0)},${Y(0)} ${xs.map((x, i) => `L${X(x)},${Y(y[i])}`).join(' ')} L${X(6)},${Y(0)} Z" fill="${BLEU}" fill-opacity="0.15"/><polyline points="${xs.map((x, i) => `${X(x)},${Y(y[i])}`).join(' ')}" fill="none" stroke="${BLEU}" stroke-width="2.4"/>` + xs.map((x, i) => point(X, Y, x, y[i], BLEU)).join('')
});
return exo({
title: 'Lire une intégrale sur un graphique', skill: 'Interpréter une intégrale comme une aire algébrique',
statement: `La courbe de $f$ sur $[0 ; 6]$ est la ligne brisée ci-dessous.\n\n${fig}\n\n**Combien vaut $${D}_0^{6} f$ ?**`,
answer: String(S), placeholder: 'Un entier',
hint1: 'Découpe l\'intervalle en trois morceaux et utilise la relation de Chasles.', hint2: r`Sur un morceau de longueur $2$, l'intégrale est $2$ fois la moyenne des ordonnées des deux extrémités. Une partie sous l'axe compte négativement.`,
solution: r`Sur chaque morceau, $f$ est affine. Son intégrale est la longueur du morceau multipliée par la moyenne des ordonnées aux extrémités (aire algébrique d'un trapèze) :

${T.map((t, i) => r`• sur $[${xs[i]} ; ${xs[i + 1]}]$ : $2 \times \dfrac{${lin([[y[i], ''], [y[i + 1], '']])}}{2} = ${t}$ ;`).join('\n')}

Avec la relation de Chasles, on additionne ces trois résultats : $${D}_0^{6} f = ${T.filter((t) => t).length > 1 ? lin(T.map((t) => [t, ''])) + ' = ' : ''}${S}$.`
});
};
const INT_BANQUE = [
[r`Si $f \le g$ sur $[a ; b]$, alors $\int_a^b f \le \int_a^b g$.`, true, r`C'est la croissance de l'intégrale, avec $a \le b$.`],
[r`$\left|\int_a^b f\right| \le \int_a^b |f|$`, true, r`On intègre $-|f| \le f \le |f|$.`],
[r`Si $f$ est positive et si $\int_a^b f = 0$, alors $f$ est nulle sur $[a ; b]$.`, true, r`$f$ est continue et de signe constant : c'est la stricte positivité.`],
[r`La fonction $x \mapsto \int_a^x f(t)\,dt$ est dérivable et sa dérivée est $f$.`, true, r`C'est le théorème fondamental de l'analyse, car $f$ est continue.`],
[r`Il existe $c \in [a ; b]$ tel que $\int_a^b f = (b - a)f(c)$.`, true, r`C'est la formule de la moyenne, valable pour $f$ continue.`],
[r`Si $\int_a^b f > 0$, alors $f$ prend au moins une valeur strictement positive.`, true, r`Sinon $f \le 0$ partout, et l'intégrale serait négative ou nulle.`],
[r`$\int_a^b fg = \int_a^b f \times \int_a^b g$`, false, r`Sur $[0 ; 1]$ avec $f(x) = g(x) = x$ : $\frac{1}{3} \neq \frac{1}{4}$.`],
[r`Si $\int_a^b f = 0$, alors $f$ est nulle sur $[a ; b]$.`, false, r`$f(x) = x$ sur $[-1 ; 1]$ a une intégrale nulle. Il manque l'hypothèse de signe constant.`],
[r`Si $\int_a^b f \ge 0$, alors $f \ge 0$ sur $[a ; b]$.`, false, r`$f(x) = x$ sur $[-1 ; 2]$ a une intégrale égale à $\frac{3}{2}$, mais $f(-1) < 0$.`],
[r`Si $\int_a^b f = \int_a^b g$, alors $f = g$ sur $[a ; b]$.`, false, r`Sur $[-1 ; 1]$, $f(x) = x$ et $g(x) = 0$ ont la même intégrale.`],
[r`$\int_a^b |f| = \left|\int_a^b f\right|$`, false, r`Pour $f(x) = x$ sur $[-1 ; 1]$, on obtient $1$ à gauche et $0$ à droite.`],
[r`Si $F$ est une primitive de $f$, alors $\int_a^b f = F(a) - F(b)$.`, false, r`C'est $F(b) - F(a)$ : la borne du haut vient en premier.`]
];
const jugerINT = () => juger({
titre: 'Propriétés de l\'intégrale : juger des affirmations', competence: 'Connaître les propriétés de l\'intégrale', sujet: r`$f$ et $g$ sont continues sur $[a ; b]$, avec $a < b$. Une proposition est juste si elle est vraie pour toutes les fonctions et tous les réels de ce type.`,
indice: r`Pour chaque affirmation, essaie $f(x) = x$ sur un intervalle bien choisi.`, indice2: r`Les propriétés d'ordre passent des fonctions aux intégrales, mais pas dans l'autre sens.`
}, INT_BANQUE);
const encadreINT = () => {
const a = rnd(0, 2), L = rnd(1, 4), b = a + L, k = rnd(1, 6), m = rnd(1, 5), n = pick([3, 4, 5]), da = a ** n + m, db = b ** n + m, lo = red(k * L, db), hi = red(k * L, da);
if (db > 700) return encadreINT();
return exo({
title: 'Encadrer une intégrale', skill: 'Utiliser la croissance de l\'intégrale',
statement: r`Soit $I = ${D}_{${a}}^${borne(b)} \dfrac{${k}}{x^${n} + ${m}}\,dx$. On note $u$ le minimum et $v$ le maximum de la fonction intégrée sur $[${a} ; ${b}]$.

En intégrant l'inégalité $u \le \dfrac{${k}}{x^${n} + ${m}} \le v$, on obtient un encadrement $\alpha \le I \le \beta$. **Donner le couple $(\alpha, \beta)$.**

*Écrire $(\alpha ; \beta)$, avec des entiers ou des fractions.*`,
answer: `(${ft(...lo)} ; ${ft(...hi)})`, placeholder: 'Ex. : (1/5 ; 3/2)',
hint1: r`Quel est le sens de variation de la fonction intégrée sur $[${a} ; ${b}]$ ?`, hint2: r`L'intégrale d'une constante $c$ sur un intervalle de longueur $${L}$ est $${L === 1 ? '' : L}c$.`,
solution: r`Sur $[${a} ; ${b}]$, $x^${n} + ${m}$ est croissante et strictement positive, donc la fonction est décroissante. Son maximum est $v = ${fr(k, da)}$, en $${a}$, et son minimum est $u = ${fr(k, db)}$, en $${b}$.

On intègre l'encadrement sur un intervalle de longueur $${L}$, avec $${a} < ${b}$ :

$${fr(...lo)} \le I \le ${fr(...hi)}$.`
});
};
const variableINT = () => {
const c = pick([1, 2, 3]), k = pick([2, 3, 4]), [v, dv, vc, hv] = pick([['x^2', 2 * c, c * c, '2x'], [`${k}x`, k, k * c, `${k}`], ['x^3', 3 * c * c, c ** 3, '3x^2']]), [u, du, uc, hu] = pick([['x', 1, c, '1'], ['-x', -1, -c, '-1'], ['0', 0, 0, '0']]);
const [f, F] = pick([[r`\dfrac{1}{1 + t^2}`, (t) => [1, 1 + t * t]], [r`\dfrac{1}{1 + t^4}`, (t) => [1, 1 + t ** 4]], [r`\dfrac{t}{1 + t^2}`, (t) => [t, 1 + t * t]], [r`\dfrac{t^2}{1 + t^4}`, (t) => [t * t, 1 + t ** 4]]]);
if (vc > 9) return variableINT();
const A = qm([dv, 1], red(...F(vc))), B = qm([-du, 1], red(...F(uc))), res = qa(A, B);
if (res[1] > 300) return variableINT();
return exo({
title: 'Dérivée d\'une intégrale à bornes variables', skill: 'Dériver une fonction définie par une intégrale',
statement: r`Pour $x \in \mathbb{R}$, on pose $H(x) = ${D}_{${u}}^{${v}} ${f}\,dt$.

**Combien vaut $H'(${c})$ ?**

*Donner un entier ou une fraction irréductible.*`,
answer: ft(...res), placeholder: 'Ex. : 3/10',
hint1: r`Note $F$ une primitive de la fonction intégrée, et écris $H(x)$ avec $F$. Il est inutile de calculer $F$.`, hint2: r`$H'(x) = v'(x)f\big(v(x)\big) - u'(x)f\big(u(x)\big)$, avec $u(x) = ${u}$ et $v(x) = ${v}$.`,
solution: r`On note $f(t) = ${f}$, continue sur $\mathbb{R}$, et $F$ une primitive de $f$. Alors $H(x) = F(${v}) - F(${u})$.

On dérive ces composées : $v'(x) = ${hv}$ et $u'(x) = ${hu}$. En $x = ${c}$ : $v(${c}) = ${vc}$, $v'(${c}) = ${dv}$, $u(${c}) = ${uc}$ et $u'(${c}) = ${du}$.

$H'(${c}) = ${dv} \times f(${vc}) - ${par(du)} \times f(${uc}) = ${dv} \times ${fr(...F(vc))} - ${par(du)} \times ${fr(...F(uc))} = ${fr(...res)}$.`
});
};
const bornesINT = () => {
const a = rnd(0, 3), b = a + rnd(1, 3), k = rnd(2, 6), s = rnd(b + 1, 9);
const [f, t, A, B, d] = pick([
[r`\dfrac{x}{\sqrt{x^2 + ${k}}}`, `x^2 + ${k}`, a * a + k, b * b + k, r`2x\,dx`],
[r`x\sqrt{${s} - x}`, `${s} - x`, s - a, s - b, r`-dx`],
[r`\dfrac{x^2}{(1 + x^3)^${k}}`, '1 + x^3', 1 + a ** 3, 1 + b ** 3, r`3x^2\,dx`],
[r`\dfrac{1}{1 + \sqrt{x}}`, r`\sqrt{x}`, a, b, r`\dfrac{dx}{2\sqrt{x}}`, 1],
[r`\dfrac{x}{(${k}x + 1)^3}`, `${k}x + 1`, k * a + 1, k * b + 1, `${k}\\,dx`]
]), rac = t.startsWith('\\sqrt'), x0 = rac ? a * a : a, x1 = rac ? b * b : b;
if (rac && a === 0) return bornesINT();
return exo({
title: 'Nouvelles bornes d\'un changement de variable', skill: 'Changer les bornes d\'une intégrale',
statement: r`Dans $I = ${D}_{${x0}}^${borne(x1)} ${f}\,dx$, on pose $t = ${t}$. L'intégrale devient $${D}_{\alpha}^{\beta} g(t)\,dt$, où $x = ${x0}$ correspond à $t = \alpha$ et $x = ${x1}$ à $t = \beta$.

**Donner le couple $(\alpha, \beta)$.**

*Écrire $(\alpha ; \beta)$, dans cet ordre.*`,
answer: `(${A} ; ${B})`, placeholder: '(α ; β)',
hint1: r`Quand $x$ vaut $${x0}$, que vaut $t$ ?`, hint2: r`On garde l'ordre des bornes : l'ancienne borne du bas donne la nouvelle borne du bas, même si elle est plus grande que l'autre.`,
solution: r`Pour $x = ${x0}$, $t = ${A}$ : c'est la borne du bas. Pour $x = ${x1}$, $t = ${B}$ : c'est la borne du haut.

Donc $(\alpha, \beta) = (${A}, ${B})$. ${A > B ? 'La borne du bas est ici la plus grande : c\'est normal, on peut ensuite échanger les bornes en changeant le signe. ' : ''}Il faut aussi remplacer $dx$, avec $dt = ${d}$.`
});
};
const ordreINT = () => pick([
() => G._orderQuestion({
titre: 'Ordonner une preuve : intégrale nulle d\'une fonction positive', sujet: r`$f$ est continue et positive sur $[a ; b]$, avec $a < b$. On veut démontrer que si $f$ n'est pas la fonction nulle, alors $\displaystyle\int_a^b f > 0$.`,
etapes: [r`$f$ est positive et non nulle : il existe $c \in [a ; b]$ tel que $f(c) > 0$.`, r`Par continuité en ce point $c$, il existe un segment $J \subset [a ; b]$ contenant $c$, de longueur $\eta > 0$, sur lequel $f \ge \dfrac{f(c)}{2}$.`, r`Sur ce segment, la croissance de l'intégrale donne $\displaystyle\int_J f \ge \eta \times \dfrac{f(c)}{2}$.`, r`Il reste à comparer cette intégrale sur $J$ à l'intégrale totale. Comme $f \ge 0$ en dehors de $J$, la relation de Chasles donne $\displaystyle\int_a^b f \ge \int_J f$.`, r`On enchaîne ces deux inégalités : $\displaystyle\int_a^b f \ge \eta \times \dfrac{f(c)}{2} > 0$.`],
retenir: r`Une fonction continue strictement positive en un point le reste sur tout un segment : c'est lui qui apporte une aire non nulle.`
}),
() => G._orderQuestion({
titre: 'Ordonner une preuve : dérivée de l\'intégrale', sujet: r`$f$ est continue sur un intervalle $I$, $a \in I$ et $F(x) = \displaystyle\int_a^x f(t)\,dt$. On fixe $x \in I$ et on veut démontrer que $F'(x) = f(x)$.`,
etapes: [r`Pour $h \neq 0$ tel que $x + h \in I$, la relation de Chasles donne $\dfrac{F(x + h) - F(x)}{h} = \dfrac{1}{h}\displaystyle\int_x^{x+h} f(t)\,dt$.`, r`On retranche $f(x)$, qui est une constante : la différence s'écrit $\dfrac{1}{h}\displaystyle\int_x^{x+h} \big(f(t) - f(x)\big)\,dt$.`, r`Il s'agit de rendre cette différence petite. Soit $\varepsilon > 0$. Par continuité de $f$ en $x$, il existe $\delta > 0$ tel que $|f(t) - f(x)| \le \varepsilon$ dès que $|t - x| \le \delta$.`, r`Pour $0 < |h| \le \delta$, on majore donc sa valeur absolue par $\dfrac{1}{|h|} \times |h|\varepsilon = \varepsilon$.`, r`Ainsi le taux d'accroissement de $F$ en $x$ tend vers $f(x)$ quand $h \to 0$.`],
retenir: r`La continuité de $f$ **en $x$** sert à la troisième étape : c'est elle qui rend $f(t) - f(x)$ petit.`
}),
() => G._orderQuestion({
titre: 'Ordonner une preuve : relation des intégrales de Wallis', sujet: r`On pose $W_n = \displaystyle\int_0^{\pi/2} \sin^nt\,dt$. On veut démontrer que $(n + 2)W_{n+2} = (n + 1)W_n$.`,
etapes: [r`On écrit $\sin^{n+2}t = \sin t \times \sin^{n+1}t$ dans l'intégrale $W_{n+2}$.`, r`Dans ce produit, on primitive $\sin t$ et on dérive $\sin^{n+1}t$. Le crochet $\big[-\cos t\sin^{n+1}t\big]_0^{\pi/2}$ est nul.`, r`Après cette intégration par parties, il reste $W_{n+2} = (n + 1)\displaystyle\int_0^{\pi/2} \cos^2t\sin^nt\,dt$.`, r`On remplace $\cos^2t$ par $1 - \sin^2t$ : la relation devient $W_{n+2} = (n + 1)(W_n - W_{n+2})$.`, r`On regroupe les termes en $W_{n+2}$ à gauche : on obtient la relation voulue.`],
retenir: r`On ne calcule pas l'intégrale : on la retrouve dans le second membre et on résout une équation.`
}),
() => G._orderQuestion({
titre: 'Ordonner une preuve : une suite d\'intégrales qui tend vers 0', sujet: r`$f$ est continue sur $[0 ; 1]$ et $I_n = \displaystyle\int_0^{\,1} x^nf(x)\,dx$. On veut démontrer que $I_n \to 0$.`,
etapes: [r`$f$ est continue sur un segment : elle est bornée. On note $M$ un majorant de $|f|$ sur $[0 ; 1]$.`, r`Pour $x \in [0 ; 1]$, on a donc $|x^nf(x)| \le Mx^n$.`, r`On majore la valeur absolue de l'intégrale par l'intégrale de la valeur absolue, puis on utilise cette inégalité : $|I_n| \le \displaystyle\int_0^{\,1} Mx^n\,dx$.`, r`Cette dernière intégrale se calcule : elle vaut $\dfrac{M}{n + 1}$.`, r`Comme $\dfrac{M}{n + 1} \to 0$, le théorème d'encadrement donne $I_n \to 0$.`],
retenir: r`Pour chaque $x < 1$, $x^nf(x) \to 0$, mais cela ne suffit pas à conclure : on passe par une majoration.`
})
])();
const techniqueINT = () => {
const a = rnd(2, 9), n = rnd(2, 5), T = { ipp: 'Une intégration par parties', es: 'Une décomposition en éléments simples', comp: 'Reconnaître une forme u′ × g(u)', lin: 'Une linéarisation', sinu: 'Le changement de variable x = sin t', par: 'La parité de la fonction' };
const [f, bon, faux, why] = pick([
[r`${D}_0^${borne(a)} x\,e^{-x}\,dx`, 'ipp', ['es', 'comp', 'par'], r`C'est un polynôme multiplié par une exponentielle : on dérive $x$ et on primitive $e^{-x}$. Le facteur $x$ n'est pas la dérivée de $-x$ (à une constante près) : ce n'est pas une forme composée.`],
[r`${D}_0^${borne(a)} x\,e^{-x^2}\,dx`, 'comp', ['ipp', 'es', 'par'], r`La dérivée de $-x^2$ est $-2x$ : la fonction est $-\dfrac{1}{2}u'e^u$ avec $u = -x^2$. Une intégration par parties échouerait, car on ne sait pas primitiver $e^{-x^2}$.`],
[r`${D}_1^{${a}} x^${n}\ln x\,dx`, 'ipp', ['es', 'comp', 'lin'], r`On dérive $\ln x$, qui devient $\dfrac{1}{x}$, et on primitive $x^${n}$.`],
[r`${D}_1^{${a}} \dfrac{(\ln x)^${n}}{x}\,dx`, 'comp', ['ipp', 'es', 'par'], r`$\dfrac{1}{x}$ est la dérivée de $\ln x$ : la fonction est $u'u^${n}$ avec $u = \ln x$.`],
[r`${D}_0^{\,1} \dfrac{dx}{(x + 1)(x + ${a})}`, 'es', ['ipp', 'comp', 'sinu'], r`C'est un quotient de polynômes dont le dénominateur a deux racines réelles : on l'écrit $\dfrac{\alpha}{x + 1} + \dfrac{\beta}{x + ${a}}$.`],
[r`${D}_0^{\pi/2} \sin^2(${a}x)\,dx`, 'lin', ['ipp', 'comp', 'es'], r`Le sinus est à une puissance paire et sa dérivée n'apparaît pas. On écrit $\sin^2(${a}x) = \dfrac{1 - \cos(${2 * a}x)}{2}$.`],
[r`${D}_0^{\pi/2} \sin^${n}x\cos x\,dx`, 'comp', ['ipp', 'lin', 'sinu'], r`$\cos x$ est la dérivée de $\sin x$ : la fonction est $u'u^${n}$ avec $u = \sin x$.`],
[r`${D}_0^{\,1} \sqrt{1 - x^2}\,dx`, 'sinu', ['es', 'comp', 'lin'], r`Avec $x = \sin t$, $\sqrt{1 - \sin^2t} = \cos t$ sur $\left[0 ; \frac{\pi}{2}\right]$ : la racine disparaît.`],
[r`${D}_{-${a}}^{${a}} \dfrac{x^3}{1 + x^${2 * n}}\,dx`, 'par', ['es', 'ipp', 'sinu'], r`La fonction est continue et impaire, et l'intervalle est symétrique : l'intégrale est nulle, sans aucun calcul de primitive.`]
]);
return qcm({
title: 'Choisir une technique d\'intégration', skill: 'Choisir une méthode de calcul adaptée',
statement: r`On veut calculer $${f}$.

**Quelle est la première idée qui mène le plus directement au résultat ?**`,
hint1: 'Observe la fonction : produit, quotient, fonction composée ? Et les bornes ?', hint2: r`Cherche d'abord une fonction $u$ dont la dérivée apparaît en facteur. Si ce n'est pas le cas, regarde la nature des facteurs.`, solution: why
}, T[bon], faux.map((x) => T[x]), faux.map((x) => ({
ipp: r`Une intégration par parties est utile quand un facteur se simplifie en le dérivant. Quel facteur dériverais-tu, et l'intégrale obtenue serait-elle plus simple ?`,
es: r`Cette décomposition concerne les quotients de polynômes, quand on sait factoriser le dénominateur. Est-ce le chemin le plus court ici ?`,
comp: r`Il faut trouver une fonction $u$ dont la dérivée est en facteur, à une constante près. Quelle fonction $u$ prendrais-tu ici ?`,
lin: r`Linéariser, c'est transformer une puissance de sinus ou de cosinus en somme. Est-ce nécessaire ici ?`,
sinu: r`Ce changement de variable sert à faire disparaître la racine carrée de $1 - x^2$. Y en a-t-il une ici ?`,
par: r`La parité sert quand l'intervalle est symétrique par rapport à $0$. Regarde les bornes de l'intégrale.`
})[x]));
};
const doubleINT = () => {
const p = rnd(-4, 5), q = rnd(-3, 4, [0]), s = pick([1, -1]);
const c1 = s * p - 2, c0 = s * q - p + 2 * s, A = -c0, B = s + c1 + c0, P = lin([[1, 'x^2'], [p, 'x'], [q, '']]), e = s > 0 ? 'e^x' : 'e^{-x}', E = s > 0 ? 'e' : r`\dfrac{1}{e}`;
if (!B) return doubleINT();
return exo({
title: 'Deux intégrations par parties', skill: 'Enchaîner deux intégrations par parties',
statement: r`On peut écrire $${D}_0^{\,1} (${P})\,${e}\,dx = a + b${s > 0 ? 'e' : r` \times \dfrac{1}{e}`}$, avec $a$ et $b$ entiers.

**Donner le couple $(a, b)$.**

*Écrire $(a ; b)$.*`,
answer: `(${A} ; ${B})`, placeholder: '(a ; b)',
hint1: r`Dérive le polynôme et primitive $${e}$. Il faut recommencer une fois.`, hint2: r`Une primitive a la forme $(\alpha x^2 + \beta x + \gamma)\,${e}$ : tu peux aussi identifier les coefficients.`,
solution: r`On note $P(x) = ${P}$. ${s > 0 ? r`En primitivant $e^x$ deux fois : $\displaystyle\int P\,e^x = P\,e^x - \int P'\,e^x = (P - P' + P'')\,e^x$` : r`En primitivant $e^{-x}$ deux fois : $\displaystyle\int P\,e^{-x} = -P\,e^{-x} + \int P'\,e^{-x} = -(P + P' + P'')\,e^{-x}$`}, avec $P'(x) = ${lin([[2, 'x'], [p, '']])}$ et $P'' = 2$.

Une primitive est donc $(${lin([[s, 'x^2'], [c1, 'x'], [c0, '']])})\,${e}$.

Entre $0$ et $1$ : $${lin([[B, '']])} \times ${E} - ${par(c0)}$. Donc $a = ${A}$ et $b = ${B}$.`
});
};
const trigoINT = () => {
const [p, q] = pick([[1, 2], [1, 3], [1, 4], [1, 5], [3, 0], [3, 1], [3, 2], [3, 3], [3, 4], [5, 0], [5, 2], [2, 3], [4, 3], [0, 5], [2, 5]]), sens = p % 2;
const co = sens ? p : q, au = sens ? q : p, m = (co - 1) / 2; let res = [0, 1]; const T = [];
for (let j = 0; j <= m; j++) { const c = (j % 2 ? -1 : 1) * [1, m, m * (m - 1) / 2][j]; T.push([c, `t^${au + 2 * j}`.replace(/t\^0/, '').replace(/t\^1$/, 't')]); res = qa(res, [c, au + 2 * j + 1]); }
const f = [p ? (p === 1 ? r`\cos x` : r`\cos^${p}x`) : '', q ? (q === 1 ? r`\sin x` : r`\sin^${q}x`) : ''].join(''), t = sens ? r`\sin x` : r`\cos x`;
return exo({
title: 'Produit de puissances de cosinus et de sinus', skill: 'Choisir le bon changement de variable trigonométrique',
statement: r`**Calculer $I = ${D}_0^{\pi/2} ${f}\,dx$.**

*Donner une fraction irréductible.*`,
answer: ft(...res), placeholder: 'Ex. : 8/15',
hint1: r`Laquelle des deux fonctions est à une puissance impaire ? Garde un seul de ses facteurs avec $dx$.`, hint2: r`Pose $t = ${t}$, puis remplace ${sens ? r`$\cos^2x$ par $1 - t^2$` : r`$\sin^2x$ par $1 - t^2$`}.`,
solution: r`${sens ? 'Le cosinus' : 'Le sinus'} est à une puissance impaire. On pose $t = ${t}$, donc $dt = ${sens ? r`\cos x\,dx` : r`-\sin x\,dx`}$. Quand $x$ va de $0$ à $\frac{\pi}{2}$, $t$ va de $${sens ? 0 : 1}$ à $${sens ? 1 : 0}$${sens ? '' : ' ; le signe moins remet les bornes dans l\'ordre'}.

$I = ${D}_0^{\,1} ${m ? `${au ? (au === 1 ? 't' : `t^${au}`) : ''}(1 - t^2)${m > 1 ? `^${m}` : ''}` : (au === 1 ? 't' : `t^${au}`)}\,dt${m ? ` = ${D}_0^{\\,1} (${lin(T)})\\,dt` : ''}$.

On intègre terme à terme : $I = ${T.map(([c, ], j) => (j ? (c < 0 ? ' - ' : ' + ') : '') + fr(Math.abs(c), au + 2 * j + 1)).join('')}${m ? ` = ${fr(...res)}` : ''}$.`
});
};
const erreurINT = () => {
const a = rnd(2, 6), b = rnd(1, 4);
return fautive(Object.assign({ titre: 'Trouver l\'erreur : calcul d\'une intégrale', competence: 'Repérer une étape fausse dans un calcul d\'intégrale', amorce: true }, pick([
() => ({
intro: r`On dérive $F(x) = ${D}_0^{\,x^2} \cos(${a}t)\,dt$ sur $\mathbb{R}$.`, lignes: [r`$t \mapsto \cos(${a}t)$ est continue sur $\mathbb{R}$ : elle a une primitive $G$.`, r`Donc $F(x) = G(x^2) - G(0)$.`, r`Par définition de $G$, $G'(x) = \cos(${a}x)$.`, r`On en déduit $F'(x) = \cos(${a}x^2)$.`, r`En particulier, $F'(0) = 1$.`], fausse: 4,
indice: r`$F$ est une fonction composée : laquelle est à l'intérieur ?`, indice2: r`Quel est le signe de $F(x)$ près de $0$ ? $F$ est-elle paire ?`, pourquoi: r`$x \mapsto G(x^2)$ est une fonction composée : sa dérivée est $2x\,G'(x^2)$. Il manque le facteur $2x$.`, correction: r`$F'(x) = 2x\cos(${a}x^2)$. En particulier, $F'(0) = 0$, ce qui est normal pour une fonction paire.`
}),
() => ({
intro: r`On cherche l'aire $\mathcal{A}$ du domaine compris entre l'axe des abscisses et la courbe de $f(x) = x^2 - ${lin([[a, 'x']])}$, pour $0 \le x \le ${2 * a}$.`, lignes: [r`$G(x) = \dfrac{x^3}{3} - ${fr(a, 2) === '1' ? '' : fr(a, 2)}x^2$ est une primitive de $f$.`, r`Donc $${D}_0^{${2 * a}} f(x)\,dx = G(${2 * a}) - G(0) = ${fr(2 * a ** 3, 3)}$.`, r`$f$ est continue sur $[0 ; ${2 * a}]$, donc $\mathcal{A} = ${fr(2 * a ** 3, 3)}$.`, r`Cette aire est aussi celle d'un rectangle de base $${2 * a}$ et de hauteur $${fr(a * a, 3)}$.`], fausse: 3,
indice: r`Étudie le signe de $f$ sur $[0 ; ${2 * a}]$.`, indice2: r`Une intégrale compte négativement ce qui est sous l'axe. Une aire est-elle parfois négative ?`, pourquoi: r`$f(x) = x(x - ${a})$ est négative sur $[0 ; ${a}]$ : l'intégrale retranche cette partie au lieu de l'ajouter.`, correction: r`$\mathcal{A} = ${D}_0^{${2 * a}} |f(x)|\,dx = -${D}_0^${borne(a)} f + ${D}_{${a}}^{${2 * a}} f = ${fr(a ** 3, 6)} + ${fr(5 * a ** 3, 6)} = ${a ** 3}$.`
}),
() => ({
intro: r`On calcule $I = ${D}_0^{\pi} ${a}\sin^2x\,dx$ en posant $u = \sin x$.`, lignes: [r`Quand $x = 0$, $u = 0$ ; quand $x = \pi$, $u = 0$.`, r`$du = \cos x\,dx$.`, r`De plus, $\cos^2x = 1 - u^2$.`, r`Donc $\cos x = \sqrt{1 - u^2}$ sur $[0 ; \pi]$, et $dx = \dfrac{du}{\sqrt{1 - u^2}}$.`, r`On obtient $I = ${D}_0^{\,0} \dfrac{${a}u^2}{\sqrt{1 - u^2}}\,du = 0$.`], fausse: 4,
indice: r`$${a}\sin^2x$ est positive : $I$ peut-elle être nulle ?`, indice2: r`Quel est le signe de $\cos x$ quand $x \in \left]\frac{\pi}{2} ; \pi\right]$ ?`, pourquoi: r`$\sqrt{1 - u^2} = |\cos x|$, et $\cos x$ est négatif sur $\left]\frac{\pi}{2} ; \pi\right]$ : l'égalité n'est vraie que sur $\left[0 ; \frac{\pi}{2}\right]$.`, correction: r`On linéarise : $\sin^2x = \dfrac{1 - \cos(2x)}{2}$. Donc $I = ${fr(a, 2) === '1' ? '' : fr(a, 2)}\left[x - \dfrac{\sin(2x)}{2}\right]_0^{\pi} = ${a % 2 ? r`\dfrac{${a}\pi}{2}` : `${a === 2 ? '' : a / 2}\\pi`}$.`
}),
() => ({
intro: r`On calcule $I = ${D}_{-${b}}^${borne(a)} \dfrac{dx}{x^2}$.`, lignes: [r`Pour $x \neq 0$, la dérivée de $-\dfrac{1}{x}$ est $\dfrac{1}{x^2}$.`, r`Donc $I = \left[-\dfrac{1}{x}\right]_{-${b}}^{\,${a}}$.`, r`Donc $I = -${fr(1, a)} - ${fr(1, b)} = ${fr(-a - b, a * b)}$.`], fausse: 2,
indice: r`Quel est le signe de la fonction intégrée ? Et celui du résultat ?`, indice2: r`Que se passe-t-il en $0$ ?`, pourquoi: r`$0 \in [-${b} ; ${a}]$ et la fonction n'y est ni définie, ni bornée au voisinage. La formule $G(b) - G(a)$ demande une fonction continue sur tout le segment.`, correction: r`Cette intégrale n'existe pas au sens du chapitre. Le résultat négatif trouvé pour une fonction positive était un signal d'alerte.`
}),
() => ({
intro: r`On calcule $I = ${D}_0^${borne(a)} \dfrac{x}{x^2 + ${b}}\,dx$ en posant $t = x^2 + ${b}$.`, lignes: [r`$dt = 2x\,dx$, donc $x\,dx = \dfrac{dt}{2}$.`, r`La fonction $\dfrac{x}{x^2 + ${b}}\,dx$ devient $\dfrac{dt}{2t}$.`, r`Donc $I = ${D}_0^${borne(a)} \dfrac{dt}{2t}$.`], fausse: 3,
indice: r`Quand $x = 0$, que vaut $t$ ?`, indice2: r`Dans un changement de variable, on change trois choses.`, pourquoi: r`Les bornes n'ont pas été changées : $x = 0$ donne $t = ${b}$ et $x = ${a}$ donne $t = ${a * a + b}$.`, correction: r`$I = ${D}_{${b}}^{${a * a + b}} \dfrac{dt}{2t} = \dfrac{1}{2}\ln\left(${fr(a * a + b, b)}\right)$.`
}),
() => ({
intro: r`On calcule $I = ${D}_0^{\pi} \sqrt{1 - \sin^2t}\,dt$.`, lignes: [r`La fonction $t \mapsto \sqrt{1 - \sin^2t}$ est continue sur $[0 ; \pi]$, donc $I$ existe.`, r`$1 - \sin^2t = \cos^2t$.`, r`Pour tout $t \in [0 ; \pi]$, $\sqrt{\cos^2t} = \cos t$.`, r`Donc $I = \big[\sin t\big]_0^{\pi} = 0$.`], fausse: 3,
indice: r`Quel est le signe de $\cos t$ sur $[0 ; \pi]$ ?`, indice2: r`$\sqrt{y^2} = |y|$.`, pourquoi: r`$\sqrt{\cos^2t} = |\cos t|$, et $\cos t < 0$ sur $\left]\frac{\pi}{2} ; \pi\right]$.`, correction: r`$I = ${D}_0^{\pi/2} \cos t\,dt - ${D}_{\pi/2}^{\pi} \cos t\,dt = 1 + 1 = 2$.`
}),
() => ({
intro: r`On calcule $I = ${D}_0^{\,1} x\,e^{${a}x}\,dx$ par parties.`, lignes: [r`On choisit $v(x) = x$ et $u'(x) = e^{${a}x}$.`, r`En dérivant $v$, on obtient $v'(x) = 1$.`, r`En primitivant $u'$, on obtient $u(x) = ${a}e^{${a}x}$.`, r`$I = \big[u(x)v(x)\big]_0^{\,1} - ${D}_0^{\,1} u(x)v'(x)\,dx$.`], fausse: 3,
indice: r`Dérive la fonction $u$ proposée.`, indice2: r`Une primitive de $e^{ax}$ est $\dfrac{1}{a}e^{ax}$.`, pourquoi: r`On a dérivé $e^{${a}x}$ au lieu de le primitiver : la dérivée de $${a}e^{${a}x}$ est $${a * a}e^{${a}x}$.`, correction: r`$u(x) = \dfrac{1}{${a}}e^{${a}x}$. On trouve $I = \dfrac{e^{${a}}}{${a}} - \dfrac{e^{${a}} - 1}{${a * a}}$.`
}),
() => ({
intro: r`On étudie la limite de $I_n = ${D}_0^{\,1} ${a}nx^{n-1}\,dx$ quand $n \to +\infty$.`, lignes: [r`Pour tout $x \in [0 ; 1[$, $${a}nx^{n-1} \to 0$ quand $n \to +\infty$.`, r`Comme la fonction intégrée tend vers $0$ pour tout $x \in [0 ; 1[$, $I_n \to 0$.`, r`En particulier, $I_n \le \dfrac{1}{10}$ à partir d'un certain rang.`], fausse: 2,
indice: r`Calcule $I_n$ pour $n \ge 1$.`, indice2: r`La limite d'une intégrale est-elle toujours l'intégrale de la limite ?`, pourquoi: r`On ne peut pas échanger limite et intégrale sans justification. Ici les fonctions deviennent très grandes près de $1$.`, correction: r`$I_n = \big[${a}x^n\big]_0^{\,1} = ${a}$ pour tout $n \ge 1$ : la limite est $${a}$.`
}),
() => ({
intro: r`On cherche une primitive de $f(x) = \dfrac{1}{x^2 + ${a * a}}$ sur $\mathbb{R}$.`, lignes: [r`$x^2 + ${a * a} = ${a * a}\left(1 + \left(\dfrac{x}{${a}}\right)^2\right)$.`, r`La fonction $\arctan\left(\dfrac{x}{${a}}\right)$ a pour dérivée $\dfrac{1}{1 + \left(\frac{x}{${a}}\right)^2}$.`, r`Donc $\dfrac{1}{${a * a}}\arctan\left(\dfrac{x}{${a}}\right)$ est une primitive de $f$.`], fausse: 2,
indice: r`Dérive soigneusement chaque fonction composée.`, indice2: r`$(\arctan u)' = \dfrac{u'}{1 + u^2}$.`, pourquoi: r`Il manque le facteur $u' = \dfrac{1}{${a}}$.`, correction: r`La dérivée de $\arctan\left(\dfrac{x}{${a}}\right)$ est $\dfrac{1}{${a}} \times \dfrac{1}{1 + \left(\frac{x}{${a}}\right)^2} = ${a}f(x)$. Une primitive de $f$ est donc $\dfrac{1}{${a}}\arctan\left(\dfrac{x}{${a}}\right)$.`
})
])()));
};
const rectanglesINT = () => {
const L = rnd(1, 3), p = rnd(2, 4), [f, a, K, why] = pick([
['x^2', 0, 2 * L, r`$|f'(x)| = 2x \le ${2 * L}$ sur $[0 ; ${L}]$`],
['x^3', 0, 3 * L * L, r`$|f'(x)| = 3x^2 \le ${3 * L * L}$ sur $[0 ; ${L}]$`],
[r`\sin x`, 0, 1, r`$|f'(x)| = |\cos x| \le 1$, avec égalité en $0$`],
['e^{-x}', 0, 1, r`$|f'(x)| = e^{-x} \le 1$, avec égalité en $0$`],
[r`\ln x`, 1, 1, r`$|f'(x)| = \dfrac{1}{x} \le 1$, avec égalité en $1$`]
]), n = Math.ceil(K * L * L * 10 ** p / 2 - 1e-9);
return exo({
title: 'Nombre de rectangles pour une précision donnée', skill: 'Contrôler l\'erreur de la méthode des rectangles',
statement: r`On approche $${D}_{${a}}^${borne(a + L)} f(x)\,dx$, avec $f(x) = ${f}$, par la méthode des rectangles à gauche avec $n$ rectangles. On note $K$ le maximum de $|f'|$ sur $[${a} ; ${a + L}]$. L'erreur est au plus $\dfrac{K(b - a)^2}{2n}$.

**Quel est le plus petit entier $n$ pour lequel cette majoration garantit une erreur d'au plus $10^{-${p}}$ ?**`,
answer: String(n), placeholder: 'Un entier',
hint1: r`Calcule $f'$, puis son maximum en valeur absolue sur l'intervalle.`, hint2: r`Il faut $\dfrac{K(b - a)^2}{2n} \le 10^{-${p}}$, avec $b - a = ${L}$. Isole $n$.`,
solution: r`${why}. Donc $K = ${K}$.

La longueur de l'intervalle est $${L}$. On veut $\dfrac{${K} \times ${L * L}}{2n} \le 10^{-${p}}$, c'est-à-dire $n \ge \dfrac{${K * L * L} \times 10^${p}}{2} = ${nb(K * L * L * 10 ** p / 2)}$.

Il faut $${nb(n)}$ rectangles.`
});
};
const arctanINT = () => {
const p = rnd(-3, 3), q = rnd(1, 5), k = rnd(1, 4), [u, w, m] = pick([[p, p + q, [1, 4]], [p - q, p + q, [1, 2]], [p - q, p, [1, 4]]]), v = red(k * m[0], m[1] * q), Q = lin([[1, 'x^2'], [-2 * p, 'x'], [p * p + q * q, '']]);
const pi = (a, b) => `${a === 1 ? '' : a}π${b === 1 ? '' : '/' + b}`, X = p ? `x ${pm(-p)}` : 'x';
return exo({
title: 'Fraction dont le dénominateur n\'a pas de racine', skill: 'Primitiver avec une forme canonique et arctan',
statement: r`**Calculer $I = ${D}_{${u}}^${borne(w)} \dfrac{${k}}{${Q}}\,dx$.**

*Donner un multiple de $\pi$, par exemple 3π/8.*`,
answer: pi(...v), placeholder: 'Ex. : 3π/8',
hint1: r`Calcule le discriminant du dénominateur, puis mets-le sous forme canonique.`, hint2: r`Une primitive de $\dfrac{1}{(x - p)^2 + q^2}$ est $\dfrac{1}{q}\arctan\left(\dfrac{x - p}{q}\right)$.`,
solution: r`Le dénominateur n'a pas de racine réelle : $${Q} = ${p ? `(${X})^2` : 'x^2'} + ${q === 1 ? 1 : `${q}^2`}$.

Une primitive est $${fr(k, q) === '1' ? '' : fr(k, q)}\arctan\left(${q === 1 ? X : `\\dfrac{${X}}{${q}}`}\right)$.

En $${w}$, l'arctangente vaut $${w === p ? '0' : r`\dfrac{\pi}{4}`}$ ; en $${u}$, elle vaut $${u === p ? '0' : r`-\dfrac{\pi}{4}`}$. La différence est $\dfrac{\pi}{${m[1]}}$.

Donc $I = ${fr(k, q) === '1' ? '' : fr(k, q) + r` \times `}\dfrac{\pi}{${m[1]}}${v[1] === m[1] && v[0] === 1 && fr(k, q) === '1' ? '' : ` = ${v[1] === 1 ? `${v[0] === 1 ? '' : v[0]}\\pi` : `\\dfrac{${v[0] === 1 ? '' : v[0]}\\pi}{${v[1]}}`}`}$.`
});
};
const simplesINT = () => {
const p = rnd(1, 4), d = rnd(1, 3), q = p + d, a = rnd(0, 3), b = a + rnd(1, 4), R = red((b + p) * (a + q), (b + q) * (a + p)), k = d;
return exo({
title: 'Éléments simples et logarithme', skill: 'Intégrer une fraction par décomposition',
statement: r`L'intégrale $I = ${D}_{${a}}^${borne(b)} \dfrac{${k}}{(x + ${p})(x + ${q})}\,dx$ s'écrit $\ln(c)$, avec $c$ rationnel.

**Combien vaut $c$ ?**

*Donner une fraction irréductible.*`,
answer: ft(...R), placeholder: 'Ex. : 9/8',
hint1: r`Écris la fraction sous la forme $\dfrac{\alpha}{x + ${p}} + \dfrac{\beta}{x + ${q}}$.`, hint2: r`Ici $\alpha = 1$ et $\beta = -1$. Regroupe ensuite les logarithmes en un seul.`,
solution: r`$\dfrac{1}{x + ${p}} - \dfrac{1}{x + ${q}} = \dfrac{${k}}{(x + ${p})(x + ${q})}$ : la décomposition est immédiate.

Sur $[${a} ; ${b}]$, $x + ${p}$ et $x + ${q}$ sont strictement positifs. Donc $I = \left[\ln\dfrac{x + ${p}}{x + ${q}}\right]_{${a}}^{\,${b}} = \ln\left(${fr(b + p, b + q)}\right) - \ln\left(${fr(a + p, a + q)}\right)$.

La différence de deux logarithmes est le logarithme du quotient : $c = ${fr(b + p, b + q)} \times ${fr(a + q, a + p)} = ${fr(...R)}$.`
});
};
const wallisINT = () => {
const n = rnd(4, 9), k = rnd(1, 3), f = pick([r`\sin^${n}t`, r`\cos^${n}t`]); let v = [1, 1]; const pas = [];
for (let m = n; m > 1; m -= 2) { v = qm(v, [m - 1, m]); pas.push(r`\dfrac{${m - 1}}{${m}}`); }
const pair = n % 2 === 0; v = qm(v, [k, pair ? 2 : 1]);
return exo({
title: 'Calculer une intégrale de Wallis', skill: 'Utiliser une relation de récurrence entre intégrales',
statement: r`On rappelle que $W_n = ${D}_0^{\pi/2} \sin^nt\,dt = ${D}_0^{\pi/2} \cos^nt\,dt$ vérifie $W_{n+2} = \dfrac{n + 1}{n + 2}W_n$.

**Calculer $${k === 1 ? '' : k}${D}_0^{\pi/2} ${f}\,dt$.**

*Donner ${pair ? r`un multiple de $\pi$, par exemple 3π/16` : 'une fraction irréductible'}.*`,
answer: pair ? `${v[0] === 1 ? '' : v[0]}π/${v[1]}` : ft(...v), placeholder: pair ? 'Ex. : 3π/16' : 'Ex. : 8/15',
hint1: r`Applique la relation plusieurs fois, en descendant de $2$ en $2$ depuis $${n}$. Où s'arrête-t-on ?`, hint2: r`$W_0 = \dfrac{\pi}{2}$ et $W_1 = 1$. La première étape est $W_{${n}} = ${pas[0]}\,W_{${n - 2}}$.`,
solution: r`On descend de $2$ en $2$ jusqu'à $W_{${pair ? 0 : 1}} = ${pair ? r`\dfrac{\pi}{2}` : 1}$ :

$W_{${n}} = ${pas.join(r` \times `)} \times W_{${pair ? 0 : 1}}$.

${k === 1 ? 'On obtient' : r`On multiplie par $${k}$ et on obtient`} $${pair ? `\\dfrac{${v[0] === 1 ? '' : v[0]}\\pi}{${v[1]}}` : fr(...v)}$.`
});
};
const suiteINT = () => {
const n = rnd(3, 5), cas = rnd(0, 2), pas = []; let a = cas === 2 ? 1 : -1, b = -a;
for (let k = 1; k <= n; k++) { [a, b] = cas === 2 ? [k * a, k * b - 1] : [-k * a, 1 - k * b]; pas.push([k, a, b]); }
const [I, rel, I0, u] = [[r`${D}_0^{\,1} x^n\,e^x\,dx`, 'I_n = e - nI_{n-1}', 'e - 1', r`on dérive $x^n$ et on primitive $e^x$`], [r`${D}_1^{e} (\ln x)^n\,dx`, 'I_n = e - nI_{n-1}', 'e - 1', r`on écrit $1 \times (\ln x)^n$, on primitive $1$ et on dérive $(\ln x)^n$`], [r`${D}_0^{\,1} x^n\,e^{-x}\,dx`, r`I_n = nI_{n-1} - \dfrac{1}{e}`, r`1 - \dfrac{1}{e}`, r`on dérive $x^n$ et on primitive $e^{-x}$`]][cas];
const aff = (p, q) => (cas === 2 ? r`${p} ${q < 0 ? '-' : '+'} \dfrac{${Math.abs(q)}}{e}` : lin([[p, ''], [q, 'e']]));
return exo({
title: 'Suite d\'intégrales définie par récurrence', skill: 'Établir et utiliser une relation de récurrence',
statement: r`Pour $n \in \mathbb{N}$, on pose $I_n = ${I}$. On peut écrire $I_{${n}} = a + b${cas === 2 ? r` \times \dfrac{1}{e}` : 'e'}$, avec $a$ et $b$ entiers.

**Donner le couple $(a, b)$.**

*Écrire $(a ; b)$.*`,
answer: `(${a} ; ${b})`, placeholder: '(a ; b)',
hint1: r`Cherche une relation entre $I_n$ et $I_{n-1}$ à l'aide d'une intégration par parties.`, hint2: r`Pour $n \ge 1$, ${u}. On obtient $${rel}$.`,
solution: r`Par parties, ${u} : $${rel}$ pour $n \ge 1$. De plus, $I_0 = ${I0}$.

${pas.map(([k, p, q]) => r`• $I_{${k}} = ${aff(p, q)}$`).join('\n')}

Donc $a = ${a}$ et $b = ${b}$.`
});
};
const limiteINT = () => {
const a = rnd(1, 6), b = rnd(1, 6), c = rnd(0, 4), k = rnd(1, 3), N = lin([[a, 'x'], [c, '']]), v = red(k * (a + c), 1 + b);
return exo({
title: 'Équivalent d\'une suite d\'intégrales', skill: 'Trouver une limite avec une intégration par parties',
statement: r`Pour $n \in \mathbb{N}$, on pose $I_n = ${D}_0^{\,1} x^n \times \dfrac{${N}}{x + ${b}}\,dx$.

**Quelle est la limite de $${k === 1 ? '' : k}nI_n$ quand $n \to +\infty$ ?**

*Donner un entier ou une fraction irréductible.*`,
answer: ft(...v), placeholder: 'Ex. : 5/3',
hint1: r`Intègre par parties en primitivant $x^n$. Quel terme reste quand on multiplie par $n$ ?`, hint2: r`Avec $f(x) = \dfrac{${N}}{x + ${b}}$ : $I_n = \dfrac{f(1)}{n + 1} - \dfrac{1}{n + 1}${D}_0^{\,1} x^{n+1}f'(x)\,dx$.`,
solution: r`On pose $f(x) = \dfrac{${N}}{x + ${b}}$, dérivable et de dérivée continue sur $[0 ; 1]$. On primitive $x^n$ et on dérive $f$ :

$I_n = \left[\dfrac{x^{n+1}}{n + 1}f(x)\right]_0^{\,1} - \dfrac{1}{n + 1}${D}_0^{\,1} x^{n+1}f'(x)\,dx = \dfrac{f(1)}{n + 1} - \dfrac{J_n}{n + 1}$.

$f'$ est continue sur un segment, donc bornée par un réel $M$ : $|J_n| \le M${D}_0^{\,1} x^{n+1}\,dx = \dfrac{M}{n + 2} \to 0$.

Donc $nI_n \to f(1) = ${fr(a + c, 1 + b)}$${k === 1 ? '' : r`, et $${k}nI_n \to ${fr(...v)}$`}.`
});
};
const minimumINT = () => {
const p = rnd(1, 5), q = rnd(1, 4, [p]), k = rnd(1, 4), v = red(k * (2 * q + 1), p + q + 1), P = (n) => (n === 1 ? 'x' : `x^${n}`);
return exo({
title: 'Rendre une intégrale minimale', skill: 'Étudier une fonction définie par une intégrale',
statement: r`Pour $m \in \mathbb{R}$, on pose $\Phi(m) = ${D}_0^{\,1} (${lin([[k, P(p)]])} - m${P(q)})^2\,dx$.

**Pour quelle valeur de $m$ ce nombre est-il minimal ?**

*Donner un entier ou une fraction irréductible.*`,
answer: ft(...v), placeholder: 'Ex. : 5/4',
hint1: r`Développe le carré et utilise la linéarité : $\Phi(m)$ est un trinôme du second degré en $m$.`, hint2: r`Le minimum de $Am^2 - 2Bm + C$, avec $A > 0$, est atteint en $m = \dfrac{B}{A}$.`,
solution: r`Par linéarité, $\Phi(m) = Am^2 - 2Bm + C$ avec $A = ${D}_0^{\,1} x^${2 * q}\,dx = \dfrac{1}{${2 * q + 1}}$, $B = ${D}_0^{\,1} ${lin([[k, P(p + q)]])}\,dx = ${fr(k, p + q + 1)}$ et $C$ indépendant de $m$.

$A > 0$ : ce trinôme est minimal en $m = \dfrac{B}{A} = ${fr(k, p + q + 1)} \times ${2 * q + 1} = ${fr(...v)}$.`
});
};
const equationINT = () => {
let a, b, k, m, num, den; do { a = rnd(-3, 4, [0]); b = rnd(-3, 4); k = pick([1, 2, 3, -1, -2]); m = rnd(0, 2); num = [k * (a * (m + 1) + b * (m + 2)), (m + 1) * (m + 2)]; den = [m + 1 - k, m + 1]; } while (!den[0] || !num[0]);
const c = red(num[0] * den[1], num[1] * den[0]), T = m ? (m === 1 ? 't' : 't^2') : '', v = qa([b, 1], c), I = r`${D}_0^{\,1} ${T ? T + r`\,` : ''}f(t)\,dt`, K = `${k === 1 ? '' : k === -1 ? '-' : k}`;
return exo({
title: 'Équation contenant une intégrale', skill: 'Remplacer une intégrale par une constante inconnue',
statement: r`$f$ est une fonction continue sur $\mathbb{R}$ telle que, pour tout $x \in \mathbb{R}$ :

$$f(x) = ${lin([[a, 'x'], [b, '']])} ${k < 0 ? '-' : '+'} ${Math.abs(k) === 1 ? '' : Math.abs(k)}${I}.$$

**Combien vaut $f(0)$ ?**

*Donner un entier ou une fraction irréductible.*`,
answer: ft(...v), placeholder: 'Ex. : 5/3',
hint1: r`L'intégrale ne dépend pas de $x$ : c'est une constante. Note $c = ${K}${I}$.`, hint2: r`Remplace $f(t)$ par $${lin([[a, 't'], [b, '']])} + c$ dans la définition de $c$ : tu obtiens une équation d'inconnue $c$.`,
solution: r`On pose $c = ${K}${I}$. C'est un nombre, et $f(x) = ${lin([[a, 'x'], [b, '']])} + c$.

On remplace dans la définition de $c$ : $c = ${K}${D}_0^{\,1} ${T}(${lin([[a, 't'], [b, '']])} + c)\,dt = ${fr(...num)} ${k < 0 ? '-' : '+'} ${fr(Math.abs(k), m + 1) === '1' ? '' : fr(Math.abs(k), m + 1)}c$.

Donc $${fr(...den) === '1' ? '' : fr(...den) === '-1' ? '-' : fr(...den)}c = ${fr(...num)}$, soit $c = ${fr(...c)}$. ${b ? r`Ainsi $f(0) = ${b} + c = ${fr(...v)}$.` : r`Ainsi $f(0) = c = ${fr(...v)}$.`}`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_L1-INT'(tier) {
return tire(tier, {
1: [moyenneINT, pariteINT, chaslesINT, aireINT, jugerINT],
2: [encadreINT, variableINT, bornesINT, aireINT, simplesINT, ordreINT, jugerINT],
3: [techniqueINT, doubleINT, trigoINT, erreurINT, rectanglesINT, arctanINT, ordreINT, jugerINT],
4: [wallisINT, suiteINT, limiteINT, minimumINT, equationINT, ordreINT]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["L1-INT"] = "93d97c";
