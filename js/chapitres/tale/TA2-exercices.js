// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFiguresTale.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementairesGenerators.js, js/complementsLycee.js, js/familles/TA1.js, js/familles/TA2.js, js/familles/TA3.js, js/familles/TA4.js, js/familles/TA5.js, js/familles/TA6.js, js/familles/TA7.js, js/familles/TA8.js, js/familles/TA9.js, js/familles/TG1.js, js/familles/TG2.js, js/familles/TS1.js, js/familles/TS2.js, js/familles/TS3.js, js/familles/TS4.js, js/familles/TX1.js, js/familles/TX2.js, js/familles/TX3.js, js/familles/TX4.js, js/familles/TX5.js, js/familles/TC1.js, js/familles/TC2.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
gen_TA2(tier) {
const xq = this._lyX('TA2', tier, [4, 2, 3, 2][tier - 1]); if (xq) return xq;
return this._TA_lim(this._TA2(tier), '\\lim u_n');
},
_TA2(tier) {
const T = 'TA2';
const PI = '$+\\infty$';
const MI = '$-\\infty$';
const inf = (s) => (s > 0 ? PI : MI);
if (tier === 1) {
const f = this.randInt(1, 4);
if (f === 4) {
const FI = 'Forme indéterminée : on ne peut pas conclure';
const kind = this.randInt(1, 4);
const A = this.randNonZero(-6, 6);
const B = kind === 3 ? Math.sign(A) * this.randInt(1, 9) : this.randNonZero(-9, 9);
const C = this.randInt(1, 5);
const x = this.randChoice(['n', 'n^2', '\\sqrt{n}']);
const small = `\\frac{${Math.abs(B)}}{${x}}`;
const head = `${A} ${B < 0 ? '-' : '+'} ${small}`;
const g = this.randChoice(['n', 'n^2', 'n^3', '\\sqrt{n}']);
const title = "Limite par opérations sur les limites";
const skill = 'Appliquer les règles de somme, de produit et de quotient';
const h1 = 'Cherche séparément la limite de chaque terme ou de chaque facteur, puis applique la règle d\'opération qui convient (tableaux du cours sur les opérations).';
if (kind === 1) {
const s = this.randChoice([1, -1]);
const expr = `${this.coefStr(s * C, g)} ${this.formatSign(A)} ${B < 0 ? '-' : '+'} ${small}`;
const sg = s > 0 ? '+' : '-';
return this.makeMcq(T, 1, title, skill,
`Déterminer la limite de la suite définie pour tout $n \\ge 1$ par $u_n = ${expr}$.`,
inf(s),
[inf(-s), `$${A}$`, '$0$', FI],
h1,
`$${this.coefStr(s * C, g)} \\to ${sg}\\infty$ et $${small} \\to 0$.`,
`$\\lim \\left(${this.coefStr(s * C, g)}\\right) = ${sg}\\infty$ et $\\lim ${small} = 0$ ; le terme $${A}$ est constant. Par somme d'une limite infinie et de limites finies, $\\lim u_n = ${sg}\\infty$.`
);
}
if (kind === 2) {
const s = this.randChoice([1, -1]);
const D = this.randInt(-9, 9);
const second = this.poly([[s * C, g], [D, '']]);
const sg = s > 0 ? '+' : '-';
const res = A * s > 0 ? '+' : '-';
return this.makeMcq(T, 1, title, skill,
`Déterminer la limite de la suite définie pour tout $n \\ge 1$ par $u_n = \\left(${head}\\right)\\left(${second}\\right)$.`,
inf(A * s),
[inf(-A * s), `$${A}$`, '$0$', FI],
h1,
`Le premier facteur tend vers $${A}$ (car $${small} \\to 0$) et le second vers $${sg}\\infty$.`,
`$\\lim \\left(${head}\\right) = ${A}$ par somme, et $\\lim \\left(${second}\\right) = ${sg}\\infty$. Par produit d'une limite finie non nulle (ici ${A > 0 ? 'positive' : 'négative'}) et d'une limite infinie, avec la règle des signes, $\\lim u_n = ${res}\\infty$.`
);
}
if (kind === 3) {
const K = this.randNonZero(-9, 9);
const lim = this.frac(K * Math.sign(A), Math.abs(A));
return this.makeMcq(T, 1, title, skill,
`Déterminer la limite de la suite définie pour tout $n \\ge 1$ par $u_n = \\frac{${K}}{${head}}$.`,
`$${lim}$`,
[`$${K}$`, '$0$', `$${this.frac(A * Math.sign(K), Math.abs(K))}$`, PI, FI],
h1,
`Le numérateur est constant égal à $${K}$ ; le dénominateur tend vers $${A}$ car $${small} \\to 0$.`,
`$\\lim \\left(${head}\\right) = ${A}$ par somme, et $${A} \\neq 0$. Par quotient de limites finies, $\\lim u_n = ${Math.abs(A) === 1 || lim === `\\frac{${K}}{${A}}` ? '' : A < 0 ? `${K} \\div (${A}) = ` : `\\frac{${K}}{${A}} = `}${lim}$.`
);
}
const D = this.randInt(1, 9);
const den = this.poly([[C, g], [D, '']]);
const E = Math.random() < 0.2 ? 0 : this.randNonZero(-9, 9);
const quo = `\\frac{${head}}{${den}}`;
return this._xa(Math.random() < 0.6 ? 'keep' : null, T, 1, title, skill,
`Déterminer la limite de la suite définie pour tout $n \\ge 1$ par $u_n = ${E ? `${E} + ` : ''}${quo}$.`,
`$${E}$`,
E ? ['$0$', `$${E + A}$`, `$${this.frac(E * C + A, C)}$`, PI, FI] : [`$${A}$`, `$${this.frac(A, C)}$`, PI, MI, FI],
h1,
`Le numérateur tend vers $${A}$ et le dénominateur vers $+\\infty$.`,
`$\\lim \\left(${head}\\right) = ${A}$ par somme, et $\\lim \\left(${den}\\right) = +\\infty$. Par quotient d'une limite finie par une limite infinie, $\\lim ${quo} = 0$. ${E ? `Par somme, $\\lim u_n = ${E}$.` : 'Donc $\\lim u_n = 0$.'}`
);
}
if (f === 1) {
const a = this.randNonZero(-6, 6);
const c = ((Math.abs(a) + this.randInt(0, 4)) % 6) + 1;
const b = this.randInt(-7, 7);
const d = this.randInt(1, 7);
const lim = this.frac(a, c);
return this.makeMcq(T, 1, "Limite d'un quotient de polynômes en $n$",
'Lever une indétermination en factorisant par le terme de plus haut degré',
`Déterminer la limite de la suite définie pour tout $n \\in \\mathbb{N}$ par $u_n = \\frac{${this.poly([[a, 'n'], [b, '']])}}{${this.poly([[c, 'n'], [d, '']])}}$.`,
`$${lim}$`,
[`$${this.frac(b, d)}$`, '$0$', inf(a), `$${this.frac(c, a)}$`, `$${a}$`],
'Factorise numérateur et dénominateur par $n$.',
`Pour $n \\ge 1$ : $u_n = \\frac{${a} ${this.formatSign(b)}/n}{${c} ${this.formatSign(d)}/n}$.`.replace(/ \+ 0\/n| - 0\/n/g, ''),
`Pour $n \\ge 1$, $u_n = \\frac{n(${this.poly([[a, ''], [`\\frac{${Math.abs(b)}}{n}`, '']]).replace('+ \\frac', b < 0 ? '- \\frac' : '+ \\frac')})}{n(${this.poly([[c, ''], [`\\frac{${d}}{n}`, '']])})}$. Les termes en $\\frac{1}{n}$ tendent vers $0$, donc $\\lim u_n = ${lim}$.`.replace(/ [+-] \\frac\{0\}\{n\}/, '')
);
}
if (f === 2) {
const Q = this.randChoice([['0{,}5', 0.5], ['0{,}2', 0.2], ['0{,}9', 0.9], ['-0{,}5', -0.5], ['\\frac{1}{3}', 1 / 3], ['\\frac{2}{3}', 2 / 3], ['-\\frac{3}{4}', -0.75], ['2', 2], ['3', 3], ['1{,}5', 1.5]]);
const k = this.randNonZero(-5, 5);
const L = this.randInt(-6, 6);
const head = (k === 1 ? '' : k === -1 ? '-' : `${k} \\times `) + `\\left(${Q[0]}\\right)^{n}`;
const expr = L === 0 ? head : `${head} ${this.formatSign(L)}`;
const conv = Math.abs(Q[1]) < 1;
const ans = conv ? `$${L}$` : inf(k);
return this.makeMcq(T, 1, "Limite d'une suite géométrique",
'Utiliser la limite de $q^n$ selon la valeur de $q$',
`Déterminer la limite de la suite définie pour tout $n \\in \\mathbb{N}$ par $u_n = ${expr}$.`,
ans,
['$0$', PI, MI, `$${L + k}$`, `$${k}$`, "La suite n'a pas de limite"].filter((x) => x !== ans),
'Si $-1 < q < 1$, $q^n \\to 0$ ; si $q > 1$, $q^n \\to +\\infty$.',
`Ici $q = ${Q[0]}$.`,
conv ? `Comme $-1 < ${Q[0]} < 1$, $\\left(${Q[0]}\\right)^{n} \\to 0$, donc $\\lim u_n = ${L}$.`
: `Comme $${Q[0]} > 1$, $\\left(${Q[0]}\\right)^{n} \\to +\\infty$ ; le coefficient $${k}$ étant ${k > 0 ? 'positif' : 'négatif'}, $\\lim u_n = ${k > 0 ? '+' : '-'}\\infty$.`
);
}
if (Math.random() < 0.6) {
const p = this.randInt(1, 3); const s = this.randInt(1, 6); const e = this.randInt(-9, 9);
const w = Math.random() < 0.6 ? -s : this.randNonZero(-9, 9);
const lin = p * (s + w); const cst = s * w + e;
const u = `(${this.poly([[p, 'n'], [s, '']])})(${this.poly([[p, 'n'], [w, '']])}) - ${this.coefStr(p * p, 'n^2')}${e ? ' ' + this.formatSign(e) : ''}`;
const red = this.poly([[lin, 'n'], [cst, '']]);
return this._xa('keep', T, 1, "Limite d'une suite polynomiale",
'Réduire une expression, puis utiliser le terme de plus haut degré',
`Déterminer la limite de la suite définie par $u_n = ${u}$.`,
lin ? inf(lin) : `$${cst}$`,
lin ? [inf(-lin), `$${cst}$`, lin === cst ? '$0$' : `$${lin}$`] : [PI, MI, `$${e}$`],
'Avant de chercher la limite, développe et réduis : quel est le terme de plus haut degré ?',
`Développe $(${this.poly([[p, 'n'], [s, '']])})(${this.poly([[p, 'n'], [w, '']])})$, puis regroupe les termes en $n^2$ et les termes en $n$.`,
`Le produit vaut $${this.poly([[p * p, 'n^2'], [lin, 'n'], [s * w, '']])}$. Les termes en $n^2$ se compensent : $u_n = ${red}$ pour tout $n$. ${lin ? `Le coefficient de $n$ est ${lin > 0 ? 'positif' : 'négatif'}, donc $\\lim u_n = ${lin > 0 ? '+' : '-'}\\infty$.` : `La suite est constante, donc $\\lim u_n = ${cst}$.`}`
);
}
const a = this.randNonZero(-5, 5);
const b = this.randInt(-9, 9);
const c = this.randInt(-9, 9);
const deg = this.randChoice([2, 3]);
const expr = this.poly([[a, `n^${deg}`], [b, 'n'], [c, '']]);
return this.makeMcq(T, 1, "Limite d'une suite polynomiale",
'Utiliser le terme de plus haut degré',
`Déterminer la limite de la suite définie par $u_n = ${expr}$.`,
inf(a),
[inf(-a), '$0$', `$${c}$`, `$${a}$`],
'Une suite polynomiale en $n$ a la limite de son terme de plus haut degré.',
`Factorise par $n^${deg}$.`,
`$u_n = n^${deg}\\left(${this.poly([[a, ''], [b ? (b < 0 ? '-' : '') + `\\frac{${Math.abs(b)}}{n^${deg - 1}}` : 0, ''], [c ? (c < 0 ? '-' : '') + `\\frac{${Math.abs(c)}}{n^${deg}}` : 0, '']])}\\right)$ et la parenthèse tend vers $${a}$, donc $\\lim u_n = ${a > 0 ? '+' : '-'}\\infty$.`.replace('n^1}', 'n}')
);
}
if (tier === 2) {
const f = this.randInt(1, 3);
if (f === 1) {
const L = this.randInt(-5, 5);
const a = this.randInt(1, 6);
const b = this.randInt(1, 6);
const lo = this.poly([[L, ''], [`-\\frac{${a}}{n}`, '']]);
const hi = this.poly([[L, ''], [`\\frac{${b}}{n^2}`, '']]);
return this.makeMcq(T, 2, 'Théorème des gendarmes',
"Déterminer une limite par encadrement",
`Soit une suite $(u_n)$ telle que, pour tout $n \\ge 1$, $${lo} \\le u_n \\le ${hi}$. Quelle est la limite de $(u_n)$ ?`,
`$${L}$`,
[`$${L - a}$`, `$${L + b}$`, '$0$', PI, "On ne peut pas conclure"],
'Cherche les limites des deux suites qui encadrent $u_n$.',
`$\\frac{${a}}{n} \\to 0$ et $\\frac{${b}}{n^2} \\to 0$.`,
`Les deux suites encadrantes tendent vers $${L}$. D'après le théorème des gendarmes, $(u_n)$ converge et $\\lim u_n = ${L}$.`
);
}
if (f === 2) {
const a = this.randNonZero(-6, 6);
const b = this.randInt(1, 6);
const osc = this.randChoice(['\\cos(n)', '\\sin(n)', '(-1)^n']);
const lim = this.frac(a, b);
return this.makeMcq(T, 2, 'Théorème des gendarmes',
'Encadrer un terme oscillant borné',
`Soit $(u_n)$ définie pour tout $n \\ge 1$ par $u_n = \\frac{${this.coefStr(a, 'n')} + ${osc}}{${this.coefStr(b, 'n')}}$. Quelle est sa limite ?`,
`$${lim}$`,
['$0$', `$${this.frac(a + 1, b)}$`, `$${this.frac(b, a)}$`, PI, "La suite n'a pas de limite"],
`Encadre $${osc}$ entre $-1$ et $1$.`,
`Pour $n \\ge 1$ : $\\frac{${this.coefStr(a, 'n')} - 1}{${this.coefStr(b, 'n')}} \\le u_n \\le \\frac{${this.coefStr(a, 'n')} + 1}{${this.coefStr(b, 'n')}}$.`,
`Les deux suites encadrantes valent $${lim} \\mp \\frac{1}{${this.coefStr(b, 'n')}}$ et tendent vers $${lim}$. Par le théorème des gendarmes, $\\lim u_n = ${lim}$.`
);
}
const a = this.randInt(1, 6);
const b = this.randInt(-9, 9);
const up = Math.random() < 0.5;
const conclut = Math.random() < 0.68;
const cr = conclut ? up : !up;
const rhs = this.poly([[cr ? a : -a, this.randChoice(['n', 'n^2', '\\sqrt{n}'])], [b, '']]);
const NON = 'On ne peut pas conclure';
const op = up ? '\\ge' : '\\le'; const L = cr ? '+\\infty' : '-\\infty';
return this.makeMcq(T, 2, 'Théorème de comparaison',
'Savoir quand une comparaison donne une limite infinie',
`Soit une suite $(u_n)$ telle que, pour tout $n \\in \\mathbb{N}$, $u_n ${op} ${rhs}$. Que peut-on dire de la limite de $(u_n)$ ?`,
conclut ? inf(cr ? 1 : -1) : NON,
conclut ? [inf(cr ? -1 : 1), NON, this.randChoice(['$0$', `$${b}$`])] : [PI, MI, this.randChoice(['$0$', `$${b}$`])],
`Quelle est la limite de $${rhs}$ ? Les termes $u_n$ sont-ils au-dessus ou au-dessous de cette suite ?`,
'Être au-dessus d\'une suite qui tend vers $+\\infty$ oblige à tendre vers $+\\infty$ ; être au-dessous d\'une suite qui tend vers $-\\infty$ oblige à tendre vers $-\\infty$. Es-tu dans l\'un de ces deux cas ?',
conclut ? `$\\lim (${rhs}) = ${L}$ et $u_n ${op} ${rhs}$ pour tout $n$ : par comparaison, $\\lim u_n = ${L}$.`
: `$\\lim (${rhs}) = ${L}$, mais les termes $u_n$ sont ${up ? 'au-dessus' : 'au-dessous'} de cette suite : l'inégalité n'impose rien. Par exemple, la suite de terme général $${rhs}$ vérifie l'inégalité et tend vers $${L}$ ; la suite constante égale à $${up ? 10 : -10}$ la vérifie aussi et tend vers $${up ? 10 : -10}$. On ne peut pas conclure.`
);
}
if (tier === 3) {
const f = this.randInt(1, 3);
if (f === 1) {
const p = this.randInt(1, 3);
const a = this.randNonZero(-9, 9);
const lim = this.frac(a, 2 * p);
return this.makeMcq(T, 3, 'Forme indéterminée et quantité conjuguée',
'Lever une indétermination « $\\infty - \\infty$ » avec la quantité conjuguée',
`Déterminer la limite de $u_n = \\sqrt{${this.poly([[p * p, 'n^2'], [a, 'n']])}} - ${this.coefStr(p, 'n')}$ (définie pour $n$ assez grand).`,
`$${lim}$`,
['$0$', PI, `$${this.frac(a, p)}$`, `$${a}$`, `$${this.frac(a, 4 * p)}$`],
'Multiplie et divise par la quantité conjuguée.',
`$u_n = \\frac{${this.coefStr(a, 'n')}}{\\sqrt{${this.poly([[p * p, 'n^2'], [a, 'n']])}} + ${this.coefStr(p, 'n')}}$.`,
`Avec la quantité conjuguée, $u_n = \\frac{${this.coefStr(a, 'n')}}{\\sqrt{${this.poly([[p * p, 'n^2'], [a, 'n']])}} + ${this.coefStr(p, 'n')}} = \\frac{${a}}{\\sqrt{${this.poly([[p * p, ''], [`\\frac{${Math.abs(a)}}{n}`, '']]).replace('+ \\frac', a < 0 ? '- \\frac' : '+ \\frac')}} + ${p}}$, qui tend vers $${lim}$.`.replace('\\frac{-', '-\\frac{')
);
}
if (f === 2) {
const a = this.randInt(3, 7);
const b = this.randInt(2, a - 1);
const p = this.randInt(1, 5);
const q = ((p + this.randInt(0, 3)) % 5) + 1;
const c = q + this.randInt(1, 4);
const t = (k, base) => (k === 1 ? `${base}^{n}` : `${k} \\times ${base}^{n}`);
const lim = this.frac(p, q);
return this.makeMcq(T, 3, 'Quotient de suites géométriques',
'Factoriser par la puissance dominante',
`Déterminer la limite de $u_n = \\frac{${t(p, a)} + ${b}^{n}}{${t(q, a)} + ${c}}$.`,
`$${lim}$`,
['$0$', PI, `$${this.frac(p + 1, q)}$`, `$${this.frac(q, p)}$`, '$1$'],
`Factorise numérateur et dénominateur par $${a}^{n}$.`,
`$\\left(${this.frac(b, a)}\\right)^{n} \\to 0$ et $\\frac{${c}}{${a}^{n}} \\to 0$.`,
`$u_n = \\frac{${p} + \\left(${this.frac(b, a)}\\right)^{n}}{${q} + \\frac{${c}}{${a}^{n}}}$ et comme $0 < ${this.frac(b, a)} < 1$, $\\lim u_n = ${lim}$.`
);
}
if (Math.random() < 0.42) {
const p = this.randInt(1, 5); const m = this.randInt(1, 6); let r = this.randNonZero(-9, 9);
if (r === p * m) r = -r;
const v = r - p * m; const s = this.randChoice([1, -1]);
const quo = `\\frac{${this.poly([[p, 'n^2'], [r, 'n']])}}{n + ${m}}`; const pn = this.coefStr(p, 'n');
return this._xa('keep', T, 3, 'Forme indéterminée « $\\infty - \\infty$ »',
'Lever une indétermination en réduisant au même dénominateur',
`Déterminer la limite de $u_n = ${s > 0 ? `${quo} - ${pn}` : `${pn} - ${quo}`}$.`,
`$${s * v}$`,
[PI, MI, this.randChoice(['$0$', `$${s * r}$`])],
'Les deux termes ont pour limite $+\\infty$, et on les soustrait : transforme l\'écriture avant de conclure.',
`Réduis au même dénominateur : $${pn} = \\frac{${this.poly([[p, 'n^2'], [p * m, 'n']])}}{n + ${m}}$.`,
`Au même dénominateur, les termes en $n^2$ se compensent : $u_n = \\frac{${this.coefStr(s * v, 'n')}}{n + ${m}}$. Pour $n \\ge 1$, on divise en haut et en bas par $n$ : $u_n = \\frac{${s * v}}{1 + \\frac{${m}}{n}}$. Le dénominateur tend vers $1$, donc $\\lim u_n = ${s * v}$.`
);
}
const a = this.randNonZero(-5, 5);
const b = this.randInt(1, 9) * (a > 0 ? 1 : -1);
const c = this.randInt(-9, 9);
return this.makeMcq(T, 3, 'Forme indéterminée « $\\infty - \\infty$ »',
'Lever une indétermination en factorisant par le terme dominant',
`Déterminer la limite de $u_n = ${this.poly([[a, 'n^3'], [-b, 'n^2'], [c, 'n']])}$.`,
inf(a),
[inf(-a), '$0$', `$${a - b}$`, 'Forme indéterminée : la suite n\'a pas de limite'],
'Les termes ont des limites de signes contraires : factorise par $n^3$.',
`$u_n = n^3\\left(${this.poly([[a, ''], [(b > 0 ? '-' : '') + `\\frac{${Math.abs(b)}}{n}`, ''], [c ? (c < 0 ? '-' : '') + `\\frac{${Math.abs(c)}}{n^2}` : 0, '']])}\\right)$.`,
`Pour $n \\geq 1$, on factorise : $u_n = n^3\\left(${this.poly([[a, ''], [(b > 0 ? '-' : '') + `\\frac{${Math.abs(b)}}{n}`, ''], [c ? (c < 0 ? '-' : '') + `\\frac{${Math.abs(c)}}{n^2}` : 0, '']])}\\right)$. La parenthèse tend vers $${a}$ et $n^3 \\to +\\infty$, donc $\\lim u_n = ${a > 0 ? '+' : '-'}\\infty$.`
);
}
if (Math.random() < 0.6) {
const [p, s] = this.randChoice([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5]]);
const t = this.randNonZero(-3, 3);
const L = s * t;
const r = t * (s - p);
let u0 = this.randInt(-5, 5);
if (u0 === L) u0 = L + 1;
const q = `\\frac{${p}}{${s}}`;
return this.makeMcq(T, 4, 'Suite arithmético-géométrique',
'Utiliser une suite auxiliaire géométrique pour obtenir une limite',
`Soit $(u_n)$ définie par $u_0 = ${u0}$ et $u_{n+1} = ${this.poly([[q, 'u_n'], [r, '']])}$. On pose $v_n = u_n ${this.formatSign(-L)}$. Sachant que $(v_n)$ est géométrique, quelle est la limite de $(u_n)$ ?`,
`$${L}$`,
[`$${r}$`, '$0$', `$${this.frac(r * s, s + p)}$`, `$${u0}$`, PI],
'Le point fixe $\\ell$ vérifie $\\ell = ' + this.poly([[q, '\\ell'], [r, '']]) + '$.',
`$(v_n)$ est géométrique de raison $${q}$, avec $-1 < ${q} < 1$.`,
`$v_{n+1} = u_{n+1} ${this.formatSign(-L)} = ${q}(u_n ${this.formatSign(-L)}) = ${q}v_n$. Comme $0 < ${q} < 1$, $v_n \\to 0$ donc $u_n = v_n ${this.formatSign(L)} \\to ${L}$.`
);
}
const a = this.randInt(1, 5);
const L = this.randInt(a + 2, a + 6);
const b = L * L - a * L;
const other = a - L;
return this.makeMcq(T, 4, 'Limite d\'une suite récurrente $u_{n+1} = f(u_n)$',
'Utiliser la continuité de $f$ pour déterminer la limite (point fixe)',
`Soit $(u_n)$ définie par $u_0 = 0$ et $u_{n+1} = \\sqrt{${this.poly([[a, 'u_n'], [b, '']])}}$. On admet que $(u_n)$ est croissante et majorée, donc convergente vers un réel $\\ell \\ge 0$. Que vaut $\\ell$ ?`,
`$${L}$`,
[`$${other}$`, `$${b}$`, `$\\sqrt{${b}}$`, `$${L + 1}$`],
`Par continuité, $\\ell = \\sqrt{${this.poly([[a, '\\ell'], [b, '']])}}$.`,
`Élève au carré : $\\ell^2 - ${this.coefStr(a, '\\ell')} - ${b} = 0$, puis garde la solution positive.`,
`$\\ell^2 = ${this.poly([[a, '\\ell'], [b, '']])}$ donne $(\\ell - ${L})(\\ell ${this.formatSign(-other)}) = 0$, soit $\\ell = ${L}$ ou $\\ell = ${other}$. Comme $\\ell \\ge 0$, $\\ell = ${L}$.`
);
},
_xTA2cmp(tier) {
const a = this.randInt(2, 7); const b = this.randInt(a, 9) * this.randChoice([-1, 1]); const A = this.randChoice([100, 150, 200, 250, 300, 500, 1000]);
const N = Math.max(0, Math.ceil((A - b) / a));
const m = this.poly([[a, 'n'], [b, '']]);
return this.makeExact('TA2', tier, 'Théorème de comparaison : rang d\'un seuil',
'Utiliser une minoration pour dépasser un seuil et conclure par comparaison',
`Une suite $(u_n)$ vérifie, pour tout entier naturel $n$, $u_n \\ge ${m}$. Quel est le plus petit entier $N$ tel que $${m} \\ge ${A}$ pour tout entier $n \\ge N$ (ce qui garantit $u_n \\ge ${A}$) ?`,
String(N),
'Résous l\'inéquation $an + b \\ge A$ d\'inconnue $n$, puis prends le plus petit entier qui convient.',
`Elle équivaut à $${a}n \\ge ${A - b}$.`,
`$${m} \\ge ${A} \\iff ${a}n \\ge ${A - b} \\iff n \\ge ${this.frac(A - b, a)}$, et $n \\mapsto ${m}$ est croissante : le plus petit entier qui convient est $N = ${N}$. Par comparaison, comme $\\lim (${m}) = +\\infty$, on a aussi $\\lim u_n = +\\infty$.`,
{ instruction: 'Saisir un nombre entier.' });
},
_xTA2geo(tier) {
const [p, r] = this.randChoice([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [-1, 2], [-1, 3], [-2, 3], [1, 5], [2, 5]]);
const a = this.randInt(2, 9);
const q = this.frac(p, r); const qP = p < 0 ? `\\left(${q}\\right)` : q;
return this.makeExact('TA2', tier, 'Limite d\'une somme géométrique',
'Calculer la limite de la somme des termes d\'une suite géométrique',
`Pour tout entier naturel $n$, on pose $S_n = \\sum_{k=0}^{n} ${a}\\left(${q}\\right)^k$. Déterminer $\\lim\\limits_{n \\to +\\infty} S_n$.`,
this._Tq(a * r, r - p),
'$S_n$ est la somme des $n + 1$ premiers termes d\'une suite géométrique : $S_n = a\\,\\frac{1 - q^{n+1}}{1 - q}$. Utilise ensuite la limite de $q^{n+1}$.',
`Ici $-1 < ${q} < 1$, donc $\\left(${q}\\right)^{n+1}$ tend vers $0$.`,
`$S_n = ${a} \\times \\frac{1 - ${qP}^{n+1}}{1 - ${qP}}$. Comme $-1 < ${q} < 1$, $${qP}^{n+1} \\to 0$, donc $\\lim S_n = \\frac{${a}}{1 - ${qP}} = \\frac{${a}}{${this.frac(r - p, r)}} = ${this.frac(a * r, r - p)}$.`,
{ instruction: this._XQ });
}
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
TA2: { 2: ['_xTA2cmp'], 4: ['_xTA2geo'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const ff = (n, d) => G.formatFraction(n, d);
const qa = (n, d) => G.fracAnswer(n, d);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const FRACTION = '\n\n*Écrire un entier ou une fraction irréductible, par exemple 3/4.*';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_TA2() {
const c = rnd(2, 5), a = rnd(1, 9, [c]), b = rnd(1, 9), d = rnd(1, 9), F = pick([1, 2, 3, 4]), g = `${c} + \\frac{${d}}{n}`, h = `${a} + \\frac{${b}}{n^2}`, r = `${c} + \\frac{${d}}{2}`, gauche = `${fr(4 * a + b, 4 * c + 2 * d)} = `;
const juste = { t: `On factorise par $n^2$ : $u_n = ${fr(h, g)}$.`, c: gauche + fr(`${a} + \\frac{${b}}{4}`, r) }, somme = { t: `Donc $\\ell = ${ff(a + b, c)}$.`, c: `\\ell = ${fr(a + b, c)}` };
return {
type: 'relations', sujet: 'forme indéterminée', intro: `${nom()} cherche la limite $\\ell$ de la suite $u_n = ${fr(`${a === 1 ? '' : a}n^2 + ${b}`, `${c}n^2 + ${d}n`)}$.`, fausse: F, v: { '\\ell': a / c },
lignes: [
[{ t: `On factorise par $n^2$ : $u_n = ${fr(`${a} + ${b}`, g)}$.`, c: gauche + fr(`${a} + ${b}`, r) }, { t: `Le dénominateur tend vers $${c}$.`, c: `${c} > 0` }, somme],
[juste, { t: `Le numérateur tend vers $${a} + ${b} = ${a + b}$.`, c: `${a} = ${a + b}` }, { t: `Le dénominateur tend vers $${c}$.`, c: `${c} > 0` }, somme],
[{ t: 'Le numérateur tend vers $+\\infty$.', c: `${a} > 0` }, { t: 'Le dénominateur tend vers $+\\infty$.', c: `${c} > 0` }, { t: 'Le quotient de deux infinis vaut $1$, donc $\\ell = 1$.', c: '\\ell = 1' }],
[juste, { t: `Le numérateur tend vers $${a}$.`, c: `${a} > 0` }, { t: `Le dénominateur tend vers $${c}$.`, c: `${c} > 0` }, { t: `Donc $\\ell = ${ff(c, a)}$.`, c: `\\ell = ${fr(c, a)}` }]
][F - 1],
pourquoi: ['En factorisant par $n^2$, il faut diviser **tous** les termes du numérateur par $n^2$, y compris la constante.', `La fraction $\\frac{${b}}{n^2}$ tend vers $0$, et non vers $${b}$.`, '« $\\frac{\\infty}{\\infty}$ » est une forme **indéterminée** : on ne peut rien en conclure directement.', 'La limite du **numérateur** se place en haut : le quotient a été renversé.'][F - 1],
correction: `On factorise par $n^2$ : $u_n = ${fr(`${a} + \\frac{${b}}{n^2}`, `${c} + \\frac{${d}}{n}`)}$, donc $\\ell = ${ff(a, c)}$.`,
demande: `Combien vaut $\\ell$ ?${FRACTION}`, reponse: qa(a, c), cible: '\\ell',
indice: 'Calcule $u_{100}$ à la calculatrice.', indice2: 'Mets le terme de plus haut degré en facteur en haut et en bas.'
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
methode_TA2(tier) {
if (tier < 2 || tier > 3) return null;
return ordre({
sujet: 'On veut démontrer qu\'une suite $(u_n)$ croissante et non majorée tend vers $+\\infty$. Les étapes sont mélangées.',
etapes: ['Soit $A$ un réel quelconque.', 'La suite n\'est pas majorée, donc $A$ n\'est pas un majorant : il existe un rang $N$ tel que $u_N > A$.', 'La suite est croissante, donc pour tout $n \\geqslant N$, on a $u_n \\geqslant u_N$.', 'On enchaîne les deux inégalités : pour tout $n \\geqslant N$, $u_n > A$.', 'Tout intervalle $]A ; +\\infty[$ contient donc tous les termes à partir d\'un certain rang : la suite tend vers $+\\infty$.'],
indice: 'Pour démontrer une limite infinie, on commence par fixer un réel $A$ quelconque.',
retenir: '« Non majorée » donne un seul terme au-dessus de $A$ ; c\'est la croissance qui y maintient tous les suivants.'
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
const nb = G.atelier.nb;
const txt = G.atelier.txt;
const fr = G.atelier.fr;
const plus = G.atelier.plus;
const poly = G.atelier.poly;
const rep = G.atelier.rep;
const IRR = G.atelier.IRR;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const ordre = G.atelier.ordre;
const tableau = G.atelier.tableau;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const point = G.atelierFigures.point;
const PI = '$\\lim u_n = +\\infty$', MI = '$\\lim u_n = -\\infty$', U = '$(u_n)$';
const R = (v) => Math.round(v * 10) / 10, range = (n) => [...Array(n).keys()], un = (t) => (t === '' ? 1 : t === '-' ? -1 : +t);
const nuage = (dit, P, bas, haut, H, niveaux, d = () => '') => {
const N = P[P.length - 1][0], X = (n) => R(34 + (n * 270) / N), Y = (v) => R(12 + ((haut - v) * H) / (haut - bas)), g = { c: C.gris, w: 1.5 };
return fig(dit, d(X, Y) + L(34, Y(0), 318, Y(0), g) + L(34, Y(bas), 34, Y(haut), g) + T(328, Y(0) + 5, 'n', { c: C.gris })
+ range(N).map((n) => L(X(n + 1), Y(0) - 3, X(n + 1), Y(0) + 3, g)).join('') + (bas < 0 ? '' : range(N).map((n) => T(X(n + 1), Y(0) + 18, String(n + 1), { c: C.gris, t: 13 })).join(''))
+ niveaux.map(([v, s, o]) => L(34, Y(v), 312, Y(v), o) + T(28, Y(v) + 5, s, { a: 'end', c: o.c, t: 14 })).join('') + P.map(([n, v]) => point([X(n), Y(v)], C.bleu)).join(''));
};
const TEST = 'Calcule un terme lointain à la calculatrice, par exemple pour $n = 10\\,000$ : s\'approche-t-il de ta réponse ?';
const fautes = (q, o) => {
const s = q.statement, m = (re) => (s.match(re) || []).slice(1), x = (n, d) => (d ? o.fraction(n, d) : 'aucune'), infini = q.options && /infty/.test(q.options[q.correctIndex]);
const [e = ''] = m(/u_n = (.*?)\$/);
switch (q.title) {
case 'Limite par opérations sur les limites': {
const [K, A] = m(/\\frac\{(-?\d+)\}\{(-?\d+) [+-] \\frac/).map(Number), [E0, A2, C2] = m(/u_n = (?:(-?\d+) \+ )?\\frac\{(-?\d+) [+-] .*?\}\{(\d*)(?:n(?:\^\d)?|\\sqrt\{n\}) \+ \d+\}\$/).map((t) => (t === undefined ? 0 : un(t)));
return [
[/indéterminée/, 'Compare avec la liste des formes indéterminées : $\\infty - \\infty$, $0 \\times \\infty$, $\\frac{\\infty}{\\infty}$ et $\\frac{0}{0}$. Cherche d\'abord la limite de chaque morceau.'],
[/infty/, infini ? 'Le sens dépend des signes. Cherche la limite de chaque terme ou de chaque facteur, avec son signe, puis applique la règle.' : 'Quelle partie du quotient tend vers l\'infini : le numérateur, le dénominateur, aucune des deux ? Relis le tableau des quotients.'],
...(K ? [[String(K), 'Tu as gardé le numérateur seul. Vers quel nombre le dénominateur tend-il ?'], [x(A, K), 'Le quotient est renversé : le nombre constant est au numérateur.']] : []),
...(E0 ? [['0', 'C\'est la limite du quotient seul. Que fait-on ensuite du nombre écrit devant ?'], [String(E0 + A2), 'Tu as pris la limite du numérateur à la place de celle du quotient. Que devient le dénominateur ?'], [x(E0 * C2 + A2, C2), 'Tu as divisé les coefficients comme si $n$ était présent en haut et en bas. Vers quoi tend le dénominateur ?']] : []),
...(A2 ? [[String(A2), 'C\'est la limite du numérateur seul. Que devient le dénominateur ?'], [x(A2, C2), 'Tu as divisé les coefficients comme si $n$ était présent en haut et en bas. Vers quoi tend le dénominateur ?']] : []),
[/=/, `Ce nombre n'est la limite que d'une partie de l'expression. ${TEST}`]];
}
case 'Limite d\'un quotient de polynômes en $n$': {
const [a, b, c, d] = (e.match(/^\\frac\{(-?\d*)n(?: ([+-] \d+))?\}\{(\d*)n \+ (\d+)\}$/) || []).slice(1).map((t, i) => (i % 2 ? +(t || '0').replace(' ', '') : un(t)));
const zero = 'Le numérateur tend lui aussi vers l\'infini : on ne peut pas dire que le quotient s\'annule. Factorise en haut et en bas par $n$.';
const l = [
[x(b, d), 'C\'est $u_0$, le quotient des termes constants. Quand $n$ est grand, quels termes comptent le plus ?'],
[String(a), 'Tu as gardé le coefficient du numérateur. Celui du dénominateur compte aussi : factorise en haut et en bas par $n$.'],
[x(c, a), 'Le quotient est renversé : le coefficient du numérateur se place en haut.']];
return q.options ? [[/infty/, 'Le numérateur et le dénominateur tendent tous les deux vers l\'infini : forme indéterminée. Factorise en haut et en bas par $n$.'], [/= 0$/, zero], ...l.map(([v, t]) => [choix(v), t])] : [...l, [b ? '0' : 'aucune', zero]];
}
case 'Limite d\'une suite polynomiale':
if (/\)\(/.test(e)) return [[/infty/, infini ? 'Développe le produit et réduis : quel est le signe du coefficient de $n$ ?' : 'Développe le produit et réduis : les termes en $n^2$ restent-ils ? Et les termes en $n$ ?'], [/=/, infini ? 'Développe le produit et réduis : l\'expression obtenue dépend-elle encore de $n$ ?' : 'Développe de nouveau le produit : une fois les termes en $n$ et en $n^2$ disparus, quel nombre reste-t-il ? Contrôle avec $n = 0$.']];
return [[/infty/, 'Factorise par la plus grande puissance de $n$ : le signe de son coefficient donne le sens. Les autres termes finissent par ne plus compter.'], [/= 0$/, 'Les termes ne se compensent pas : calcule $u_{100}$, puis $u_{1000}$. S\'approchent-ils de zéro ?'], [/=/, 'Ce nombre est un coefficient de l\'expression. Calcule $u_{100}$, puis $u_{1000}$ : les termes restent-ils près de lui ?']];
case 'Limite d\'une suite géométrique': {
const [k = '', q0, l = '0'] = m(/u_n = (-?\d*)(?: \\times )?\\left\((.*?)\\right\)\^\{n\}(?: ([+-] \d+))?\$/), K = un(k), c = +l.replace(' ', '');
const u0 = 'C\'est $u_0$, car $q^0 = 1$. On cherche ce que deviennent les termes quand $n$ est très grand.', seul = 'C\'est le nombre qui multiplie la puissance. Vers quoi tend la puissance elle-même ?', nul = 'C\'est peut-être la limite de la puissance seule. Que fait-on ensuite du nombre ajouté à la fin ?';
return q.options ? [[/pas de limite/, 'Une suite $(q^n)$ n\'a pas de limite quand $q \\leqslant -1$. Compare la raison à $-1$ et à $1$.'],
[/infty/, infini ? 'La puissance devient très grande. Quel est le signe du nombre qui la multiplie ?' : 'Compare la raison à $-1$ et à $1$ : les puissances d\'un tel nombre deviennent-elles grandes ou petites ?'],
[choix(String(K + c)), u0], [/= 0$/, infini ? 'La raison est plus grande que $1$ : calcule quelques puissances. Se rapprochent-elles de zéro ?' : nul], [choix(String(K)), seul], [/=/, TEST]]
: [[c ? '0' : 'aucune', nul], [String(K + c), u0], [String(K), seul]];
}
case 'Théorème des gendarmes': {
const [l, a, b] = m(/\$(?:(-?\d+) )?-? ?\\frac\{(\d+)\}\{n\} \\le u_n \\le (?:-?\d+ \+ )?\\frac\{(\d+)\}\{n\^2\}/).map((t) => +(t || 0));
if (a) return [[[String(l - a), String(l + b)], 'C\'est la valeur d\'une des deux bornes pour $n = 1$. Que deviennent ces bornes quand $n$ est très grand ?'], [l ? '0' : 'aucune', 'Les fractions tendent bien vers $0$, mais regarde le nombre auquel on les ajoute.'], [/./, 'Cherche la limite de chacune des deux suites qui encadrent $u_n$, puis compare-les.']];
const [A, B] = m(/u_n = \\frac\{(-?\d*)n \+ .*?\}\{(\d*)n\}/).map(un);
return [[[x(A + 1, B), x(A - 1, B)], 'Le terme qui oscille reste borné : il ne grandit pas avec $n$. Que devient-il une fois divisé par un très grand nombre ?'],
[q.options ? /pas de limite/ : 'aucune', 'Le terme qui oscille n\'a pas de limite, mais il est divisé par un nombre de plus en plus grand. Encadre-le entre deux nombres.'],
['0', 'Seul le terme qui oscille disparaît. Que devient l\'autre terme du numérateur, une fois divisé par le dénominateur ?'], [String(A), 'Il reste à tenir compte du coefficient de $n$ au dénominateur.'], [/./, 'Sépare la fraction en deux : le terme en $n$, puis le terme qui oscille. Cherche la limite de chaque morceau.']];
}
case 'Théorème de comparaison : rang d\'un seuil': {
const [a, b = '+ 0', A] = m(/tel que \$(\d+)n(?: ([+-] \d+))? \\ge (\d+)\$/), B = +b.replace(' ', ''), N = +q.answer, faux = (A - -B) / a;
return [[String(N - 1), 'Remplace $n$ par ta réponse : le seuil est-il vraiment atteint ? Il faut arrondir dans le bon sens.'],
[B ? [String(Math.ceil(faux)), String(Math.floor(faux))] : 'aucune', 'Vérifie ton calcul : le nombre ajouté à $an$ change de signe quand il passe de l\'autre côté de l\'inégalité.'],
[String(A - B), `Il reste à diviser par le coefficient de $n$.`]];
}
case 'Théorème de comparaison':
if (q.options && /ne peut pas/.test(q.options[q.correctIndex])) return [[/infty/, 'Cherche la limite de l\'autre suite, puis regarde le sens de l\'inégalité. Une suite constante peut-elle aussi vérifier cette inégalité ?'], [/=/, 'D\'où vient ce nombre ? Cherche la limite de la suite qui sert à comparer, puis regarde le sens de l\'inégalité.']];
return [[/ne peut pas/, 'Regarde dans quel sens va l\'inégalité, puis quelle est la limite de l\'autre suite : un théorème s\'applique.'], [/infty/, 'Calcule quelques valeurs de la suite qui sert à comparer. Vers quel infini va-t-elle ?'], [/=/, 'Ce nombre ne tient pas compte de $n$. Quelle est la limite de la suite qui sert à comparer ?']];
case 'Forme indéterminée « $\\infty - \\infty$ »':
if (/\{n \+ \d+\}/.test(e)) return [[/infty/, 'Réduis au même dénominateur : reste-t-il un terme en $n^2$ au numérateur ?'], [/= 0$/, 'Deux infinis de signes contraires ne s\'annulent pas forcément. Calcule $u_{100}$.'], [/=/, 'Réduit au même dénominateur, le terme écrit sans fraction donne aussi un terme en $n$. Contrôle avec $u_{100}$.']];
return [[/indéterminée/, '« Indéterminée » veut dire qu\'il faut transformer l\'écriture, pas que la limite n\'existe pas. Factorise par la plus grande puissance de $n$.'], [/infty/, 'Le terme de plus haut degré finit par l\'emporter. Quel est le signe de son coefficient ?'], [/= 0$/, 'Deux infinis de signes contraires ne s\'annulent pas forcément. Calcule $u_{100}$.'], [/=/, 'On n\'additionne pas des coefficients de puissances différentes. Calcule $u_{100}$ pour te faire une idée.']];
case 'Quotient de suites géométriques': {
const [p, r, c] = m(/\\frac\{(?:(\d) \\times )?\d\^\{n\} \+ \d\^\{n\}\}\{(?:(\d) \\times )?\d\^\{n\} \+ (\d)\}/).map((t) => +(t || 1));
return [['1', 'La limite dépend des coefficients des deux puissances dominantes. Factorise en haut et en bas par cette puissance.'], [x(p + 1, r), 'Tu as additionné les coefficients des deux puissances du numérateur. L\'une est négligeable devant l\'autre.'], [q.options ? 'aucune' : x(p, c), 'Au dénominateur, la constante est négligeable devant la puissance : c\'est le coefficient de la puissance qui compte.'], [x(p + 1, r + c), 'C\'est $u_0$. On cherche ce que deviennent les termes quand $n$ est très grand.'],
[x(r, p), 'Le quotient est renversé : le coefficient du numérateur se place en haut.'], ['0', 'Le numérateur ne tend pas vers $0$ : il contient la même puissance dominante que le dénominateur.'], [/infty/, 'Forme indéterminée : le dénominateur devient très grand, lui aussi. Factorise en haut et en bas.']];
}
case 'Forme indéterminée et quantité conjuguée': {
const [a, p] = m(/\{\d*n\^2 ([+-] \d*)n\} - (\d*)n\$/).map((t) => un(t.replace(/ |\+/g, '')));
return [['0', '$\\infty - \\infty$ est une forme indéterminée, pas une différence nulle. Calcule $u_{1000}$ pour le voir.'], [x(a, p), 'Au dénominateur, il y a une **somme** de deux termes qui se comportent tous les deux comme un multiple de $n$. As-tu compté les deux ?'],
[String(a), 'C\'est le coefficient du numérateur, après la quantité conjuguée. Il reste à diviser par la limite du dénominateur.'], [x(a, 4 * p), 'Revois la limite du dénominateur : la racine carrée de $n^2$ est $n$, pour $n$ positif.'], [/infty/, 'Les deux termes tendent vers l\'infini, mais on les soustrait. Utilise la quantité conjuguée.']];
}
case 'Suite arithmético-géométrique': {
const [u0, p, d, r, v] = m(/u_0 = (-?\d+)\$.*?\\frac\{(\d)\}\{(\d)\}u_n ([+-] \d+)\$.*?v_n = u_n ([+-] \d+)\$/).map((t) => +t.replace(' ', ''));
return [['0', 'C\'est la limite de $(v_n)$. Il faut encore revenir à $(u_n)$.'], [String(v), 'C\'est le nombre qui apparaît dans la définition de $v_n$. Écris $u_n$ en fonction de $v_n$ avant de conclure.'], [String(r), 'C\'est le nombre ajouté à chaque étape. Une fois à la limite, quel nombre reste inchangé quand on multiplie, puis qu\'on ajoute ?'],
[x(r * d, d + p), 'Vérifie l\'équation du point fixe : on **soustrait** le terme en $\\ell$ des deux côtés.'], [String(u0), 'C\'est le premier terme. Une limite ne dépend pas forcément de lui : cherche le nombre qui reste inchangé d\'une étape à l\'autre.'], [/infty/, 'Compare la raison de $(v_n)$ à $-1$ et à $1$ : ses puissances deviennent-elles grandes ou petites ?']];
}
case 'Limite d\'une somme géométrique': {
const [a, sg, p, d] = m(/\^\{n\} (\d+)\\left\((-?)\\frac\{(\d)\}\{(\d)\}\\right\)/), P = sg ? -p : +p;
return [[x(a * d, +d + P), 'Vérifie le dénominateur : dans la formule, c\'est $1 - q$, avec le signe de $q$.'], [x(d, d - P), 'As-tu oublié le nombre qui multiplie chaque terme ?'], [x(a * P, d - P), 'Il manque le premier terme : la somme commence à $k = 0$.'],
[String(a), 'C\'est le premier terme de la somme. Les suivants s\'ajoutent.'], ['0', 'C\'est la limite du terme ajouté, pas celle de la somme.']];
}
case 'Limite d\'une suite récurrente $u_{n+1} = f(u_n)$': {
const [a, b] = m(/\\sqrt\{(\d*)u_n \+ (\d+)\}/).map(un), N = Math.round((a + Math.sqrt(a * a + 4 * b)) / 2);
return [[String(a - N), 'Cette valeur vérifie l\'équation élevée au carré, mais une racine carrée peut-elle lui être égale ? Relis l\'énoncé.'], [String(b), 'C\'est la constante sous la racine. Remplace $u_n$ et $u_{n+1}$ par $\\ell$, puis résous l\'équation.'], ['0', 'C\'est le premier terme. Vérifie dans l\'équation $\\ell = f(\\ell)$ : est-ce un point fixe ?'], [/sqrt/, 'C\'est $u_1$, car $u_0 = 0$. La suite continue ensuite : cherche le nombre qui vérifie $\\ell = f(\\ell)$.'], [/./, 'Remplace $\\ell$ par ce nombre dans l\'équation $\\ell = f(\\ell)$ : est-elle vérifiée ?']];
}
case 'Convergence d\'une suite géométrique':
return [[choix('2'), 'C\'est $u_0$, car $q^0 = 1$. Que devient la puissance quand $n$ est très grand ?'], [/infty/, 'Compare la raison à $1$ : ses puissances successives deviennent-elles grandes ou petites ?']];
case 'Limite d\'une suite rationnelle':
return [[/infty/, 'Le numérateur tend vers l\'infini, mais le dénominateur aussi : forme indéterminée. Factorise en haut et en bas par $n^2$.'], [/frac/, 'C\'est $u_0$, le quotient des termes constants. Quand $n$ est grand, d\'autres termes l\'emportent.'], [/^0$/, 'Le dénominateur devient très grand, mais le numérateur aussi. Compare leurs termes de plus haut degré.']];
case 'Théorème des gendarmes sur une suite':
return [[/admet pas/, 'Le numérateur n\'a pas de limite, mais il reste borné. Par quoi est-il divisé ?'], [/infty/, 'Le terme en $n^2$ est au dénominateur. Encadre le numérateur entre deux nombres.'], [/^1$/, 'Un encadrement du numérateur ne donne pas la limite du quotient. Que devient le dénominateur ?']];
case 'Théorème de convergence monotone':
return [[/diverge/, 'Une suite croissante ne tend pas toujours vers $+\\infty$ : elle est ici majorée.'], [/=/, 'Remplace $l$ par ce nombre dans l\'équation $l = \\sqrt{2 + l}$ : est-elle vérifiée ?']];
default: return [];
}
};
const choix = (v) => { const [, s, n, d] = String(v).match(/^(-?)(\d+)(?:\/(\d+))?$/) || [0, '', 'aucune']; return new RegExp(`(?:^|= )${s}${d ? `\\\\d?frac\\{${n}\\}\\{${d}\\}` : n}$`); };
const bande = () => {
const l = rnd(2, 4), N = rnd(4, 9), u = cherche(() => range(12).map((i) => {
const n = i + 1, dedans = n >= N || (n < N - 1 && Math.random() < 0.55), ec = dedans ? pick(n >= N ? [0.1, 0.2, 0.3, 0.4, 0.6].slice(0, n > N + 1 ? 3 : 5) : [0.2, 0.4, 0.6]) : pick([1.4, 1.6, 1.8]);
return Math.round((l + pick([-1, 1]) * ec) * 10) / 10;
}), (v) => ![0, 1].includes(N - v.filter((t) => Math.abs(t - l) < 1).length) && v.slice(0, N - 2).some((t) => Math.abs(t - l) < 1) && v.slice(0, N - 2).some((t) => Math.abs(t - l) > 1)), premier = u.findIndex((t) => Math.abs(t - l) < 1) + 1;
return exo({
title: 'Rang à partir duquel tous les points sont dans la bande', skill: 'Lire la définition d\'une limite sur un graphique',
statement: `Voici les douze premiers termes d'une suite ${U}, à partir de $u_1$. On admet que **tous les termes suivants** sont dans la bande coloriée, entre $${l - 1}$ et $${l + 1}$.\n\n${nuage(`Nuage de points, n de 1 à 12. Une bande est coloriée entre les hauteurs ${l - 1} et ${l + 1}. Hauteurs des points, dans l'ordre : ${u.map(txt).join(' ; ')}.`, u.map((v, i) => [i + 1, v]), 0, l + 2, 190, [[l + 1, txt(l + 1), { c: C.vert, w: 1.5 }], [l - 1, txt(l - 1), { c: C.vert, w: 1.5 }]], (X, Y) => rect(34, Y(l + 1), 278, Y(l - 1) - Y(l + 1), { fond: C.vert, f: 0.16, c: 'none' }))}\n\nQuel est le plus petit rang $N$ à partir duquel **tous** les termes sont dans la bande ?`,
answer: String(N),
hint1: 'Entrer dans la bande ne suffit pas : il faut ne plus jamais en sortir.', hint2: 'Pars de la droite de la figure et reviens vers la gauche, jusqu\'au premier point hors de la bande.',
solution: `On cherche le dernier point hors de la bande : c'est celui de rang $${N - 1}$. À partir du rang suivant, tous les points sont dans la bande.\n\nDonc $N = ${N}$. C'est l'idée de la définition d'une limite : l'intervalle $]${l - 1} ; ${l + 1}[$ contient tous les termes à partir d'un certain rang.`,
fautes: [{ a: String(premier), m: 'À ce rang, un point est dans la bande. Mais les suivants y restent-ils tous ? Regarde toute la suite de la figure.' }, { a: String(N - 1), m: 'Regarde le point de ce rang : est-il dans la bande ?' }, { a: String(u.filter((t) => Math.abs(t - l) < 1).length), m: 'As-tu compté des points ? On demande un rang, qui se lit sur l\'axe horizontal.' }]
});
};
const formes = () => {
const t = pick([-5, -4, -3, -2, 2, 3, 4, 5]), I = (n) => (n > 0 ? '+\\infty' : '-\\infty');
const FI = [[['u_n + v_n', '\\infty - \\infty']], [['u_n w_n', '0 \\times \\infty'], ['v_n w_n', '0 \\times \\infty']], [['\\dfrac{u_n}{v_n}', '\\frac{\\infty}{\\infty}'], ['\\dfrac{v_n}{u_n}', '\\frac{\\infty}{\\infty}']]];
const OK = [['u_n - v_n', '+\\infty', 'on ajoute deux quantités qui tendent vers $+\\infty$'], ['u_n v_n', '-\\infty', 'règle des signes'], ['t_n u_n', I(t), 'produit d\'un réel non nul et d\'un infini'], ['t_n + v_n', '-\\infty', 'un réel ajouté à un infini ne change rien'], ['\\dfrac{w_n}{u_n}', '0', 'un nombre proche de $0$ est divisé par un très grand nombre'], ['\\dfrac{t_n}{v_n}', '0', 'un réel est divisé par un infini'], ['t_n w_n', '0', 'produit de deux limites finies'], ['\\dfrac{u_n}{t_n}', I(t), 'un infini est divisé par un réel non nul']];
const k = rnd(1, 3);
return multi({
titre: 'Reconnaître les formes indéterminées', competence: 'Savoir quand les règles d\'opérations ne suffisent pas',
sujet: `On sait que $\\lim u_n = +\\infty$, $\\lim v_n = -\\infty$, $\\lim w_n = 0$ et $\\lim t_n = ${t}$. On cherche la limite de chaque expression.`,
question: 'Quelles sont les formes indéterminées ?',
propositions: [...tire(FI, k).map((g) => pick(g)).map(([e, f]) => ({ t: `$${e}$`, v: true, p: `C'est la forme $${f}$ : les règles ne permettent pas de conclure.` })), ...tire(OK, 5 - k).map(([e, l, p]) => ({ t: `$${e}$`, v: false, p: `La limite est $${l}$ : ${p}.` }))],
indice: 'Remplace chaque suite par sa limite, puis compare avec les quatre formes indéterminées.', indice2: 'Attention aux signes : $u_n - v_n$ et $u_n + v_n$ ne donnent pas la même forme.'
});
};
const raison = () => {
const V = [pick([1.1, 1.15, 1.2, 1.25, 1.3, 1.35]), pick([0.4, 0.5, 0.6, 0.7, 0.75, 0.8, 0.9]), pick([-0.4, -0.5, -0.6, -0.7, -0.75, -0.8, -0.9]), pick([-1.1, -1.15, -1.2, -1.25, -1.3]), -1], i = rnd(1, 9) > 8 ? 4 : rnd(0, 3), q = V[i], P = range(9).map((n) => [n, Math.pow(q, n)]), v = P.map((p) => p[1]);
const bas = Math.min(0, ...v) - (i > 1 ? 0.3 : 0), haut = Math.max(1, ...v) + 0.2, grand = Math.abs(q) > 1;
const m = (w) => (w === -1 ? (q > 0 ? 'Une raison négative donne des signes alternés. Est-ce ce qu\'on voit ?' : 'Avec cette raison, tous les points seraient à la distance $1$ de l\'axe horizontal.') : w * q < 0 ? (w < 0 ? 'Une raison négative donne des signes alternés. Est-ce ce qu\'on voit ?' : 'Avec une raison positive, tous les termes seraient positifs. Regarde de quel côté de l\'axe sont les points.') : Math.abs(w) > 1 ? 'Avec cette raison, les points s\'éloigneraient de plus en plus de l\'axe horizontal.' : 'Avec cette raison, les points se rapprocheraient de plus en plus de l\'axe horizontal.');
return qcm({
title: 'Reconnaître la raison d\'une suite géométrique sur un nuage de points', skill: 'Relier la raison et le comportement d\'une suite géométrique',
statement: `Voici les termes de la suite $u_n = q^n$, de $n = 0$ à $n = 8$.\n\n${nuage(`Nuage de points, n de 0 à 8. Hauteurs des points, dans l'ordre, arrondies au centième : ${v.map((t) => txt(Math.round(t * 100) / 100)).join(' ; ')}.`, P, bas, haut, 180, [[1, '1', { c: C.gris, w: 1, d: '4 4' }]])}\n\nQuelle est la valeur de $q$ ?`,
bon: `$q = ${nb(q)}$`, faux: melange(V.filter((w) => w !== q)).slice(0, 3).map((w) => [`$q = ${nb(w)}$`, m(w)]),
hint1: 'Regarde d\'abord le signe des termes, puis s\'ils s\'éloignent ou se rapprochent de l\'axe.', hint2: 'Une raison négative fait alterner les signes. Une raison comprise entre $-1$ et $1$ rapproche les termes de $0$.',
solution: q === -1 ? 'Les signes alternent : la raison est négative. Tous les points sont à la distance $1$ de l\'axe : ils ne s\'éloignent pas et ne se rapprochent pas.\n\nDonc $q = -1$ : les termes valent tour à tour $1$ et $-1$, et la suite n\'a pas de limite.' : `${q < 0 ? 'Les signes alternent : la raison est négative.' : 'Tous les termes sont positifs, et le deuxième aussi : la raison est positive.'} ${grand ? 'Les points s\'éloignent de l\'axe : la raison est supérieure à $1$ ou inférieure à $-1$.' : 'Les points se rapprochent de l\'axe : la raison est comprise entre $-1$ et $1$.'}\n\nDonc $q = ${nb(q)}$. ${grand ? (q > 0 ? 'La suite tend vers $+\\infty$.' : 'La suite n\'a pas de limite.') : 'La suite tend vers $0$.'}`
});
};
const conjecture = () => {
const [a, b, c, d] = cherche(() => [rnd(-9, 15, [0]), rnd(-9, 20), pick([1, 2, 4, 5]), rnd(1, 9)], ([a1, b1, c1, d1]) => { const e = Math.abs(b1 * c1 - a1 * d1); return e >= 5 * c1 * c1 && e < 60 * c1 * c1 && (c1 === 1 || a1 % c1); });
const l = a / c, R = [10, 100, 1000, 10000], v = R.map((n) => Math.round(((a * n + b) / (c * n + d)) * 1e4) / 1e4);
return exo({
title: 'Conjecturer une limite avec un tableau de valeurs', skill: 'Observer des termes lointains',
statement: `Une calculatrice affiche ces valeurs d'une suite ${U}.\n\n${tableau([['$n$', ...R.map((n) => `$${nb(n)}$`)], ['$u_n$', ...v.map((t) => `$${nb(t)}$`)]])}\n\nVers quel nombre simple cette suite semble-t-elle tendre ?`,
answer: rep(l), answerType: 'exact',
hint1: 'Compare les dernières valeurs : de quel nombre simple s\'approchent-elles ?', hint2: `L'écart avec ce nombre est environ divisé par $10$ d'une colonne à la suivante. Observe $${nb(v[2])}$, puis $${nb(v[3])}$.`,
solution: `Les valeurs s'approchent de $${nb(l)}$. L'écart avec ce nombre est de plus en plus petit : $${nb(Math.round(Math.abs(v[1] - l) * 1e4) / 1e4)}$, puis $${nb(Math.round(Math.abs(v[2] - l) * 1e4) / 1e4)}$, puis $${nb(Math.round(Math.abs(v[3] - l) * 1e4) / 1e4)}$.\n\nOn **conjecture** que la limite est $${nb(l)}$. Ce n'est pas une preuve : ici $u_n = \\dfrac{${poly([a, b], 'n')}}{${poly([c, d], 'n')}}$, et la factorisation par $n$ le démontre.`,
fautes: [{ a: rep(v[3]), m: 'C\'est la dernière valeur du tableau. Les termes continuent de bouger : de quel nombre plus simple s\'approchent-ils ?' }, { a: rep(v[2]), m: 'C\'est une valeur du tableau. Regarde la suivante : de quel nombre s\'approche-t-on ?' }, { a: rep(v[0]), m: 'C\'est la première valeur du tableau. Les termes lointains renseignent mieux sur la limite.' }]
});
};
const vraiFaux = () => {
const M = rnd(3, 12), S = 'Toute suite', V = [
[[0, `${S} croissante tend vers $+\\infty$.`, 'Contre-exemple : $1 - \\frac{1}{n}$ est croissante et converge vers $1$.'], [1, `${S} croissante non majorée tend vers $+\\infty$.`, 'C\'est une propriété du cours.']],
[[0, `${S} bornée converge.`, 'Contre-exemple : $(-1)^n$ est bornée et n\'a pas de limite.'], [1, `${S} croissante et bornée converge.`, 'Elle est croissante et majorée : c\'est la convergence monotone.']],
[[0, `Une suite croissante et majorée par $${M}$ converge vers $${M}$.`, `Sa limite est inférieure ou égale à $${M}$. Par exemple, $${M - 1} - \\frac{1}{n}$ converge vers $${M - 1}$.`], [1, `Une suite croissante et majorée par $${M}$ a une limite inférieure ou égale à $${M}$.`, 'La convergence monotone donne l\'existence, et l\'inégalité passe à la limite.']],
[[0, `${S} décroissante et majorée converge.`, 'Contre-exemple : $-n$ est décroissante, majorée par $0$, et tend vers $-\\infty$.'], [1, `${S} décroissante à termes positifs converge.`, 'Elle est décroissante et minorée par $0$.']],
[[0, 'Si $u_n < 1$ pour tout $n$ et si $u_n \\to \\ell$, alors $\\ell < 1$.', 'À la limite, l\'inégalité devient large : $1 - \\frac{1}{n} < 1$, mais la limite est $1$.'], [1, 'Si $u_n < 1$ pour tout $n$ et si $u_n \\to \\ell$, alors $\\ell \\leqslant 1$.', 'Une inégalité stricte devient large à la limite.']],
[[0, `${S} divergente tend vers $+\\infty$ ou vers $-\\infty$.`, 'Une suite comme $(-1)^n$ diverge sans tendre vers un infini.'], [1, 'Une suite divergente peut n\'avoir aucune limite, ni finie ni infinie.', 'C\'est le cas de $(-1)^n$.']],
[[0, 'Si $u_n \\leqslant n$ pour tout $n$, alors $u_n \\to +\\infty$.', 'Être au-dessous d\'une suite qui tend vers $+\\infty$ n\'impose rien.'], [1, 'Si $u_n \\geqslant n$ pour tout $n$, alors $u_n \\to +\\infty$.', 'C\'est le théorème de comparaison.']],
[[0, 'Changer les cent premiers termes d\'une suite peut changer sa limite.', 'Une limite ne dépend que des termes à partir d\'un certain rang.'], [1, 'Changer les cent premiers termes d\'une suite ne change pas sa limite.', 'Seuls comptent les termes à partir d\'un certain rang.']]];
const c = cherche(() => tire(V, 5).map((g) => pick(g)), (l) => l.some((t) => t[0]) && l.some((t) => !t[0]));
return multi({
titre: 'Bornée, monotone, convergente : juger des affirmations', competence: 'Connaître les hypothèses exactes des théorèmes', sujet: 'Voici cinq affirmations sur les suites (dans les exemples, $n \\geqslant 1$).', question: 'Quelles sont les affirmations vraies ?',
propositions: c.map(([v, t, p]) => ({ t, v: !!v, p })), indice: 'Pour chaque affirmation, cherche une suite simple qui la mettrait en défaut.', indice2: 'Essaie $(-1)^n$, $1 - \\frac{1}{n}$, $-n$ et $n^2$.'
});
};
const theoreme = () => {
const a = rnd(2, 9), b = rnd(2, 9), l = rnd(-5, 5, [0]), M = rnd(5, 40), h = 'pour tout $n \\geqslant 1$', N = ['La comparaison à une suite de limite infinie', 'Le théorème des gendarmes', 'Le théorème de convergence monotone', 'Aucun des trois ne permet de conclure'];
const [i, d, p, dit] = pick([
() => pick([[0, `${h}, $u_n \\geqslant ${a}n - ${b}$`, `$${a}n - ${b} \\to +\\infty$ et ${U} est au-dessus : $u_n \\to +\\infty$.`], [0, `${h}, $u_n \\leqslant ${b} - ${a}n^2$`, `$${b} - ${a}n^2 \\to -\\infty$ et ${U} est au-dessous : $u_n \\to -\\infty$.`], [0, `${h}, $u_n \\geqslant \\sqrt{n} + ${a}$`, `$\\sqrt{n} + ${a} \\to +\\infty$ et ${U} est au-dessus : $u_n \\to +\\infty$.`]]),
() => pick([[1, `${h}, $${l} - \\dfrac{${a}}{n} \\leqslant u_n \\leqslant ${l} + \\dfrac{${b}}{n}$`, `Les deux bornes tendent vers le même réel $${l}$, donc $u_n \\to ${l}$.`], [1, `${h}, $0 \\leqslant u_n \\leqslant \\dfrac{${a}}{\\sqrt{n}}$`, 'Les deux bornes tendent vers $0$, donc $u_n \\to 0$.']]),
() => pick([[2, `${U} est croissante et, ${h}, $u_n \\leqslant ${M}$`, `La suite est croissante et majorée : elle converge, vers un réel inférieur ou égal à $${M}$.`], [2, `${U} est décroissante et, ${h}, $u_n > 0$`, 'La suite est décroissante et minorée par $0$ : elle converge.'], [2, `${h}, $u_{n+1} \\geqslant u_n$ et $u_n \\leqslant ${M}$`, 'La première inégalité dit que la suite est croissante, la seconde qu\'elle est majorée : elle converge.']]),
() => pick([[3, `${h}, $u_n \\leqslant ${a}n + ${b}$`, `Être au-dessous d'une suite qui tend vers $+\\infty$ n'impose rien : $u_n$ peut valoir $0$, $-n$ ou $(-1)^n$.`], [3, `${h}, $-${a} \\leqslant u_n \\leqslant ${a}$`, `Les deux bornes n'ont pas la même limite et la suite n'est pas dite monotone : $(-1)^n$ convient et n'a pas de limite.`], [3, `${h}, $${l} - \\dfrac{1}{n} \\leqslant u_n \\leqslant ${l + a} + \\dfrac{1}{n}$`, `Les bornes tendent vers deux réels différents, $${l}$ et $${l + a}$ : la suite peut osciller entre les deux.`], [3, `$u_1 < u_2 < u_3$ et, ${h}, $u_n \\leqslant ${M}$`, 'Trois termes rangés ne prouvent pas que la suite est croissante. On sait seulement qu\'elle est majorée : elle peut encore osciller ou tendre vers $-\\infty$.']])
])();
const m = ['Ce théorème demande une inégalité **du bon côté** : au-dessus d\'une suite qui tend vers $+\\infty$, ou au-dessous d\'une suite qui tend vers $-\\infty$.', 'Ce théorème demande deux bornes qui tendent vers **la même** limite finie.', 'Ce théorème demande une suite croissante **et** majorée, ou décroissante **et** minorée. Vérifie les deux conditions.', 'Relis les hypothèses de chaque théorème, une par une : toutes celles de l\'un d\'eux sont dans l\'énoncé.'];
return qcm({
title: 'Quel théorème permet de conclure ?', skill: 'Choisir un théorème d\'après ses hypothèses',
statement: `On sait seulement ceci sur une suite ${U} : ${d}.\n\nQuel théorème permet d'affirmer que ${U} a une limite, finie ou infinie ?`,
bon: N[i], faux: N.map((t, j) => [t, m[j]]).filter((t, j) => j !== i),
hint1: 'Que sait-on : une inégalité, un encadrement, un sens de variation ?', hint2: 'Pour chaque théorème, écris ses hypothèses, puis cherche-les dans l\'énoncé.', solution: `${p}\n\n**Réponse :** ${N[i].charAt(0).toLowerCase() + N[i].slice(1)}.`
});
};
const coefficient = () => {
const [a, c, b, d] = cherche(() => [rnd(-9, 12, [0, 1]), rnd(2, 6), rnd(2, 9), rnd(1, 9)], ([x, y]) => x % y && Math.abs(x) !== y && G.gcd(x, y) === 1), haut = Math.random() < 0.5, m = rnd(2, 4), A = a * m, D = c * m, l = fr(a, c);
return exo({
title: 'Retrouver un coefficient à partir de la limite', skill: 'Utiliser la limite d\'un quotient de polynômes à l\'envers',
statement: `Soit $k$ un réel non nul et ${U} la suite définie pour tout $n \\geqslant 1$ par $u_n = \\dfrac{${haut ? 'k' : A}n^2 + ${b}n}{${haut ? D : 'k'}n^2 + ${d}}$${haut ? '' : ' (on admet que le dénominateur ne s\'annule pas)'}.\n\nQuelle valeur de $k$ donne $\\lim u_n = ${l}$ ?`,
answer: String(haut ? A : D),
hint1: 'Calcule la limite en gardant la lettre $k$, puis écris une équation.', hint2: `En factorisant par $n^2$, on trouve que la limite est $${haut ? `\\dfrac{k}{${D}}` : `\\dfrac{${A}}{k}`}$.`,
solution: `Pour $n \\geqslant 1$, on factorise en haut et en bas par $n^2$ : le numérateur devient $${haut ? 'k' : A} + \\frac{${b}}{n}$ et le dénominateur $${haut ? D : 'k'} + \\frac{${d}}{n^2}$. La limite est donc $${haut ? `\\dfrac{k}{${D}}` : `\\dfrac{${A}}{k}`}$.\n\nOn résout $${haut ? `\\dfrac{k}{${D}} = ${l}$ : $k = ${D} \\times ${a < 0 ? `\\left(${l}\\right)` : l}` : `\\dfrac{${A}}{k} = ${l}$ : $k = ${A} \\div ${a < 0 ? `\\left(${l}\\right)` : l}`} = ${haut ? A : D}$.\n\nLa valeur cherchée est $k = ${haut ? A : D}$.`,
fautes: [{ a: String(haut ? a : c), m: 'Remplace $k$ par ta réponse : la fraction obtenue est-elle égale à la limite ? L\'autre coefficient n\'est pas celui de la fraction simplifiée.' }, { a: haut ? rep(a, c) : rep(c, a), m: 'La limite dépend aussi de l\'autre coefficient de $n^2$. Écris l\'équation complète.' }, { a: haut ? rep(a, c * D) : rep(A * a, c), m: haut ? 'Tu as divisé la limite par le coefficient du dénominateur. Isole $k$ dans l\'équation.' : 'Tu as multiplié le numérateur par la limite. Isole $k$ dans l\'équation : il est au dénominateur.' }]
});
};
const boucle = () => {
const [q, d, u0] = cherche(() => [pick([0.5, 0.6, 0.75, 0.8, 0.9]), rnd(2, 30), rnd(0, 90)], ([a, b, c]) => { const l = b / (1 - a), i = Math.round(l); return Math.abs(l - i) < 1e-9 && i >= 8 && i <= 90 && Math.abs(c - i) >= 5 && c !== b; });
const l = Math.round(d / (1 - q)), up = u0 < l, t = String(q), Q = nb(q), s = up ? '<' : '>';
return exo({
title: 'La boucle qui ne s\'arrête jamais', skill: 'Relier la limite d\'une suite et l\'arrêt d\'un programme',
statement: `Dans ce programme, \`A\` est un entier choisi au départ. On suppose que l'ordinateur calcule **en valeurs exactes**.\n\n${programme(['n = 0', `u = ${u0}`, `while u ${s} A:`, `    u = ${t} * u + ${d}`, '    n = n + 1', 'print(n)'], 'python')}\n\nQuel est le plus ${up ? 'petit' : 'grand'} entier \`A\` pour lequel la boucle ne s'arrête jamais ?`,
answer: String(l),
hint1: 'Étudie la suite des valeurs de `u` : a-t-elle une limite ? Les termes l\'atteignent-ils ?', hint2: `La limite $\\ell$ vérifie $\\ell = ${Q}\\ell + ${d}$. La suite est ${up ? 'croissante' : 'décroissante'}.`,
solution: `Les valeurs de \`u\` forment la suite $u_0 = ${u0}$, $u_{n+1} = ${Q}u_n + ${d}$.\n\n**Limite.** $\\ell = ${Q}\\ell + ${d}$ donne $${nb(Math.round((1 - q) * 100) / 100)}\\ell = ${d}$, soit $\\ell = ${l}$. La suite $u_n - ${l}$ est géométrique de raison $${Q}$ : on obtient $u_n = ${l} ${plus(u0 - l)} \\times ${Q}^n$.\n\n**Position.** Ainsi $u_n \\to ${l}$, et $u_n ${s} ${l}$ pour tout $n$ : la suite s'approche de $${l}$ sans l'atteindre.\n\n**Conclusion.** Si $A = ${l}$, la condition \`u ${s} A\` est toujours vraie : la boucle tourne sans fin. Si $A$ est un entier plus ${up ? 'petit' : 'grand'}, les termes finissent par ${up ? 'le dépasser' : 'passer au-dessous'} et la boucle s'arrête. La réponse est $${l}$. (Un vrai ordinateur arrondit, et finirait par s'arrêter.)`,
fautes: [{ a: String(up ? l + 1 : l - 1), m: 'Essaie l\'entier voisin, du côté du départ : les termes l\'atteignent-ils un jour ?' }, { a: String(up ? l - 1 : l + 1), m: 'Avec cette valeur, la condition finit-elle par devenir fausse ? Compare avec la limite de la suite.' }, { a: String(d), m: 'C\'est le nombre ajouté à chaque tour. Cherche plutôt le nombre qui resterait inchangé après un tour de boucle.' }, { a: String(u0), m: 'C\'est la valeur de départ : la boucle s\'arrête avant même de commencer. Que deviennent les valeurs suivantes ?' }, { a: rep(Math.round((d / (1 + q)) * 1e6) / 1e6), m: 'Vérifie l\'équation $\\ell = q\\ell + d$ : on soustrait $q\\ell$ des deux côtés.' }]
});
};
const rang = () => {
if (Math.random() < 0.5) {
const [F, v, e, quoi] = cherche(() => { const [q0, mi, ma, ps, v0, v1] = pick([['livret', 12, 60, 10, 2, 5], ['tee-shirt', 5, 25, 10, 6, 12], ['mug', 6, 30, 10, 3, 7]]); return [rnd(mi, ma) * ps, rnd(v0, v1), pick([0.1, 0.2, 0.3, 0.5]), q0]; }, ([f, , g]) => f / g <= 5000), N = Math.floor(F / e + 1e-9) + 1, V = nb(Math.round((v + e) * 100) / 100) + '0';
return exo({
title: 'À partir de quel rang est-on proche de la limite ?', skill: 'Trouver un rang à partir duquel une inégalité est vraie',
statement: `Pour imprimer des ${quoi}s, un atelier demande $${F}$ € de frais fixes, puis $${v}$ € par ${quoi}. Le coût moyen d'un ${quoi}, en euros, pour une commande de $n$ ${quoi}s est donc $c_n = \\dfrac{${F} + ${v}n}{n}$.\n\nÀ partir de combien de ${quoi}s commandés le coût moyen est-il **strictement inférieur** à $${V}$ € ?`,
answer: String(N),
hint1: 'Sépare la fraction en deux : quelle est la limite de $c_n$, et quel est l\'écart avec elle ?', hint2: `$c_n = ${v} + \\dfrac{${F}}{n}$ : il faut $\\dfrac{${F}}{n} < ${nb(e)}$.`,
solution: `On sépare la fraction : $c_n = ${v} + \\dfrac{${F}}{n}$. Le coût moyen tend vers $${v}$ €, en restant au-dessus.\n\nOn veut $${v} + \\dfrac{${F}}{n} < ${V}$, soit $\\dfrac{${F}}{n} < ${nb(e)}$. Comme $n > 0$, cela équivaut à $n > \\dfrac{${F}}{${nb(e)}}$.\n\n${Math.abs(F / e - Math.round(F / e)) < 1e-9 ? `Or $\\dfrac{${F}}{${nb(e)}} = ${nb(Math.round(F / e))}$, et l'inégalité est stricte` : `Or $\\dfrac{${F}}{${nb(e)}} \\approx ${nb(Math.round((F / e) * 10) / 10)}$, et $n$ est entier`} : il faut au moins $${nb(N)}$ ${quoi}s.`,
fautes: [{ a: String(N - 1), m: `Remplace $n$ par ta réponse et calcule le coût moyen : est-il strictement inférieur au prix demandé ?` }, { a: rep(Math.ceil(F / (v + e))), m: `As-tu oublié le prix de chaque ${quoi} ? Le coût moyen contient les frais fixes partagés **et** le prix unitaire.` }, { a: rep(Math.round(F * e * 10) / 10), m: 'Tu as multiplié les frais fixes par l\'écart. Isole $n$ dans l\'inégalité.' }]
});
}
const [a, b, d, p] = cherche(() => [rnd(-4, 6, [0]), rnd(-9, 20, [0]), rnd(2, 9), pick([10, 100, 1000])], ([x, y, z, t]) => { const k = Math.abs(y - x * z); return k >= 2 && k !== Math.abs(y) && k <= 12 && k * t - z > 5; }), K = b - a * d, k = Math.abs(K), N = k * p - d + 1;
return exo({
title: 'À partir de quel rang est-on proche de la limite ?', skill: 'Trouver un rang à partir duquel une inégalité est vraie',
statement: `Soit ${U} la suite définie pour tout $n \\in \\mathbb{N}$ par $u_n = \\dfrac{${poly([a, b], 'n')}}{n + ${d}}$. Elle converge vers $${a}$.\n\nQuel est le plus petit rang $N$ à partir duquel l'écart entre $u_n$ et $${a}$ est **strictement inférieur** à $${nb(1 / p)}$ ?`,
answer: String(N),
hint1: `Calcule $u_n ${plus(-a)}$ en réduisant au même dénominateur.`, hint2: `On trouve $u_n ${plus(-a)} = \\dfrac{${K}}{n + ${d}}$. L'écart est donc $\\dfrac{${k}}{n + ${d}}$.`,
solution: `On calcule la différence avec la limite :\n$$u_n ${plus(-a)} = \\frac{${poly([a, b], 'n')} ${a < 0 ? '+' : '-'} ${Math.abs(a) === 1 ? '' : Math.abs(a)}(n + ${d})}{n + ${d}} = \\frac{${K}}{n + ${d}}$$\nL'écart est donc $\\dfrac{${k}}{n + ${d}}$. On veut $\\dfrac{${k}}{n + ${d}} < ${nb(1 / p)}$, soit $n + ${d} > ${nb(k * p)}$, c'est-à-dire $n > ${nb(k * p - d)}$.\n\nLe plus petit rang est $N = ${nb(N)}$. L'écart diminue quand $n$ augmente : l'inégalité reste vraie ensuite.`,
fautes: [{ a: String(N - 1), m: 'Calcule l\'écart pour ce rang : est-il **strictement** inférieur au nombre demandé ?' }, { a: [String(N + d), String(k * p)], m: 'As-tu oublié la constante du dénominateur ? On compare d\'abord $n + d$, puis on isole $n$.' }, { a: [String(N + 2 * d), String(k * p + d)], m: 'La constante du dénominateur change de signe quand elle passe de l\'autre côté de l\'inégalité.' }, { a: [String(Math.abs(b) * p - d + 1), String(Math.abs(b) * p)], m: 'Le numérateur de l\'écart n\'est pas la constante de l\'énoncé : réduis d\'abord $u_n - \\ell$ au même dénominateur.' }]
});
};
const demonstration = () => ordre({
titre: 'Démonstration du cours sur les limites à reconstituer', competence: 'Rédiger une démonstration du programme', redaction: true,
...pick([
{ sujet: 'Soit $q > 1$. On veut démontrer que $\\lim q^n = +\\infty$. Les étapes sont mélangées.', etapes: ['On pose $a = q - 1$. Comme $q > 1$, on a $a > 0$.', 'L\'inégalité de Bernoulli donne alors, pour tout $n$ : $q^n = (1 + a)^n \\geqslant 1 + na$.', 'Le membre de droite de cette inégalité tend vers $+\\infty$, car $a > 0$.', 'Par comparaison, la suite $(q^n)$, placée au-dessus, tend aussi vers $+\\infty$.'], retenir: 'L\'inégalité de Bernoulli remplace une puissance par une expression du premier degré, dont on connaît la limite.', indice: 'Quel nombre faut-il introduire pour utiliser l\'inégalité de Bernoulli ?' },
{ sujet: 'Soit $0 < q < 1$. On veut démontrer que $\\lim q^n = 0$, en sachant déjà que $Q^n \\to +\\infty$ quand $Q > 1$. Les étapes sont mélangées.', etapes: ['On pose $Q = \\frac{1}{q}$. Comme $0 < q < 1$, on a $Q > 1$.', 'D\'après le résultat déjà connu, $Q^n$ tend vers $+\\infty$.', 'Or $q^n$ est l\'inverse de cette suite, dont on vient de trouver la limite.', 'L\'inverse d\'une suite qui tend vers $+\\infty$ tend vers $0$ : on a donc $\\lim q^n = 0$.'], retenir: 'On se ramène à un cas déjà traité en passant à l\'inverse.', indice: 'Comment se ramener à une raison supérieure à $1$ ?' },
{ sujet: 'On suppose que $u_n \\leqslant v_n$ à partir du rang $n_0$, et que $\\lim v_n = -\\infty$. On veut démontrer que $\\lim u_n = -\\infty$. Les étapes sont mélangées.', etapes: ['Soit $A$ un réel quelconque.', 'Comme $\\lim v_n = -\\infty$, l\'intervalle $]-\\infty ; A[$ contient tous les termes $v_n$ à partir d\'un certain rang $n_1$.', 'Dès que $n$ dépasse à la fois $n_0$ et ce rang $n_1$, on a $u_n \\leqslant v_n < A$.', 'L\'intervalle $]-\\infty ; A[$ contient donc aussi tous les termes $u_n$ à partir d\'un certain rang.', 'Le réel $A$ était quelconque : par définition, $\\lim u_n = -\\infty$.'], retenir: 'Une limite infinie se démontre avec un réel $A$ quelconque, fixé au début.', indice: 'Par quoi commence la définition d\'une limite infinie ?' },
{ sujet: 'Soit $0 < q < 1$ et $S_n = 1 + q + \\dots + q^n$. On veut démontrer que $\\lim S_n = \\frac{1}{1 - q}$. Les étapes sont mélangées.', etapes: ['Comme $q \\neq 1$, on peut écrire $S_n = \\frac{1 - q^{n+1}}{1 - q}$.', 'La puissance qui apparaît dans cette formule tend vers $0$, car $0 < q < 1$.', 'Le numérateur de la formule tend donc vers $1$.', 'On divise cette limite par la constante non nulle $1 - q$ : $S_n$ tend vers $\\frac{1}{1 - q}$.'], retenir: 'La somme ajoute toujours plus de termes positifs, et pourtant elle converge.', indice: 'Peut-on trouver la limite avant d\'avoir une formule pour $S_n$ ?' }
])
});
const contreExemple = () => {
const a = rnd(2, 9), q = rnd(2, 5), M = a + rnd(1, 6);
const S = {
a: [`u_n = ${a} - \\dfrac{1}{n}`, `elle est croissante, tous ses termes sont strictement compris entre $0$ et $${a}$, et sa limite est $${a}$`],
b: ['u_n = (-1)^n', 'ses termes valent tour à tour $-1$ et $1$ : elle est bornée, son carré est constant, elle n\'est ni croissante ni décroissante, et elle n\'a pas de limite'],
c: [`u_n = (-${q})^n`, 'ses termes de rang pair dépassent n\'importe quel réel, mais ses termes de rang impair sont négatifs : elle n\'est ni majorée ni minorée, et elle n\'a pas de limite'],
d: ['u_n = \\dfrac{2 + (-1)^n}{n}', 'elle est encadrée par $\\frac{1}{n}$ et $\\frac{3}{n}$, donc ses termes sont strictement positifs et sa limite est $0$ ; mais $u_1 = 1$, $u_2 = 1{,}5$ et $u_3 = \\frac{1}{3}$ : elle n\'est ni croissante ni décroissante'],
e: [`u_n = \\dfrac{${a}}{n}`, 'elle est décroissante, ses termes sont strictement positifs, et sa limite est $0$'],
f: [`u_n = -${q}n`, 'elle est décroissante et majorée par $0$, mais elle tend vers $-\\infty$ : elle n\'est pas minorée'],
g: ['u_n = n + 2(-1)^n', '$n - 2 \\leqslant u_n$, donc elle est minorée par $-1$ et tend vers $+\\infty$ ; mais $u_1 = -1$, $u_2 = 4$ et $u_3 = 1$ : elle n\'est ni croissante ni décroissante'],
h: [`u_n = ${q}n^2`, 'elle est croissante, ses termes sont strictement positifs, et elle tend vers $+\\infty$ : elle n\'est pas majorée'],
i: [`u_n = -\\dfrac{${a}}{n}`, 'elle est croissante, ses termes sont strictement négatifs, et sa limite est $0$'],
j: [`u_n = ${a} + \\dfrac{(-1)^n}{n}`, `ses termes sont strictement positifs et sa limite est $${a}$ ; mais $u_1 = ${a - 1}$, $u_2 = ${nb(a + 0.5)}$ et $u_3 < u_2$ : elle n'est ni croissante ni décroissante`],
k: [`u_n = ${a} + (-1)^n`, `ses termes valent tour à tour $${a - 1}$ et $${a + 1}$ : elle est bornée, à termes strictement positifs, ni croissante ni décroissante, et elle n'a pas de limite`],
l: [`u_n = ${a} + \\dfrac{1}{n}`, `elle est décroissante, tous ses termes sont supérieurs à $${a}$, et sa limite est $${a}$`]
};
const Z = Object.fromEntries(Object.entries(S).map(([k, v]) => [k, v[0]]));
const AFF = [
['Toute suite croissante tend vers $+\\infty$', 'ai', 'ahi'],
['Toute suite bornée converge', 'bk', 'abdeijkl'],
['Toute suite non majorée tend vers $+\\infty$', 'c', 'cgh'],
['Toute suite à termes positifs qui tend vers $0$ est décroissante', 'd', 'de'],
['Si une suite convergente a tous ses termes strictement positifs, alors sa limite est strictement positive', 'de', 'adejl'],
['Si la suite $(u_n^2)$ converge, alors la suite $(u_n)$ converge', 'b', 'abdeijl'],
['Toute suite majorée a une limite finie', 'bfk', 'abdefijkl'],
['Toute suite qui tend vers $+\\infty$ est croissante', 'g', 'gh'],
['Toute suite décroissante tend vers $-\\infty$', 'el', 'efl'],
['Toute suite convergente est croissante ou décroissante', 'dj', 'adeijl'],
['Toute suite décroissante à termes positifs tend vers $0$', 'l', 'el'],
[`Toute suite croissante majorée par $${M}$ converge vers $${M}$`, 'ai', 'ai'],
['Toute suite qui n\'a aucune limite, ni finie ni infinie, est non bornée', 'bk', 'bck'],
['Toute suite non bornée tend vers $+\\infty$ ou vers $-\\infty$', 'c', 'cfgh'],
[`Si une suite convergente a tous ses termes strictement inférieurs à $${a}$, alors sa limite est strictement inférieure à $${a}$`, 'a', 'adi'],
['Toute suite qui n\'est pas croissante est décroissante', 'bcdgjk', 'bcdefgjkl'],
['Toute suite minorée converge', 'bghk', 'abdeghijkl'],
['Toute suite qui tend vers $0$ a tous ses termes positifs', 'i', 'dei'],
['Toute suite décroissante est minorée', 'f', 'efl'],
['Toute suite croissante est majorée', 'h', 'ahi'],
['Toute suite à termes strictement positifs a une limite finie', 'hk', 'adehjkl']
];
const j = pick(Object.keys(Z)), [A, X, H] = pick(AFF.filter((t) => t[1].includes(j))), faux = Object.keys(Z).filter((k) => !X.includes(k)), H1 = faux.filter((k) => H.includes(k)), autres = melange([...tire(H1, Math.min(2, H1.length)), ...tire(faux.filter((k) => !H.includes(k)), 3)].slice(0, 3));
return qcm({
title: 'Choisir un contre-exemple', skill: 'Montrer qu\'une affirmation est fausse',
statement: `L'affirmation suivante est **fausse** :\n\n« ${A}. »\n\nQuelle suite, définie pour $n \\geqslant 1$, le prouve ?`,
bon: `$${Z[j]}$`, faux: autres.map((k) => [`$${Z[k]}$`, H.includes(k) ? 'Cette suite vérifie l\'hypothèse, mais aussi la conclusion : elle est d\'accord avec l\'affirmation. Elle ne prouve donc pas que l\'affirmation est fausse.' : 'Cette suite ne vérifie pas l\'hypothèse de l\'affirmation : elle n\'est pas concernée, donc elle ne prouve rien.']),
hint1: 'Un contre-exemple vérifie l\'hypothèse, mais pas la conclusion.', hint2: 'Calcule les quatre premiers termes de chaque suite, puis teste d\'abord l\'hypothèse.',
solution: `Il faut une suite qui vérifie l'hypothèse sans vérifier la conclusion.\n\nLa suite $${Z[j]}$ convient : ${S[j][1]}.`
});
};
const dose = () => {
const [q, M, h] = cherche(() => [pick([20, 25, 30, 35, 40, 45]), rnd(10, 60) * 10, pick([6, 8, 12])], ([a, b]) => (b * (100 - a)) % 500 === 0), d = (M * (100 - q)) / 100, k = q / 100;
return exo({
title: 'Dose maximale d\'un médicament à long terme', skill: 'Utiliser la limite d\'une suite pour régler un paramètre',
statement: `Un patient prend la même dose de $d$ mg d'un médicament toutes les $${h}$ heures. Entre deux prises, son corps élimine $${100 - q}\\,\\%$ de la quantité présente.\n\nLe traitement peut durer aussi longtemps que nécessaire, et la quantité présente dans le corps ne doit **jamais dépasser** $${M}$ mg.\n\nQuelle est la plus grande dose $d$ possible, en mg ?`,
answer: String(d),
hint1: `Note $u_n$ la quantité juste après la prise numéro $n + 1$ : $u_0 = d$. Quelle relation lie $u_{n+1}$ et $u_n$ ?`, hint2: `$u_n = d + ${nb(k)}d + \\dots + ${nb(k)}^n d$. Cette somme est croissante : vers quoi tend-elle ?`,
solution: `Juste après une prise, la quantité présente est maximale. On note $u_n$ cette quantité après la prise numéro $n + 1$ : $u_0 = d$ et $u_{n+1} = ${nb(k)}u_n + d$, car il reste $${q}\\,\\%$ du produit.\n\nDonc $u_n$ est une somme géométrique :\n$$u_n = d \\times \\frac{1 - ${nb(k)}^{n+1}}{${nb(1 - k)}}$$\nCette suite est croissante et tend vers $\\dfrac{d}{${nb(1 - k)}}$ sans l'atteindre. Elle reste sous $${M}$ pour tout $n$ exactement quand $\\dfrac{d}{${nb(1 - k)}} \\leqslant ${M}$, soit $d \\leqslant ${nb(1 - k)} \\times ${M}$.\n\nLa plus grande dose possible est $${d}$ mg.`,
fautes: [{ a: String(M), m: 'Avec cette dose, la première prise convient. Mais que se passe-t-il à la deuxième, quand il reste encore du produit ?' }, { a: rep((M * q) / 100), m: 'As-tu utilisé la part qui reste au lieu de la part éliminée, ou l\'inverse ? Écris $u_{n+1}$ en fonction de $u_n$ et de $d$.' }, { a: [String(Math.floor((100 * M) / (100 + q))), rep(Math.round((1000 * M) / (100 + q)) / 10)], m: 'Cette dose convient pour deux prises. Vérifie avec la troisième, puis les suivantes.' }]
});
};
const parametre = () => {
const [p, b, c, d] = cherche(() => [rnd(2, 6), rnd(-9, 15, [0]), rnd(-9, 9), rnd(1, 5) * pick([-1, 1])], ([x, y, z, t]) => { const l = y - x * t; return l !== 0 && Math.abs(l) <= 20 && l !== x && x * t * t - y * t + z !== 0 && z !== 0 && ![0, x].includes(y + x * t) && y !== x && ![x, y, y + x * t].includes(z / t); }), l = b - p * d, D = `n ${plus(d)}`;
return exo({
title: 'Une seule valeur de $a$ rend la suite convergente', skill: 'Étudier une limite selon un paramètre',
statement: `Soit $a$ un réel et ${U} la suite définie pour tout $n \\geqslant ${d < 0 ? 1 - d : 1}$ par $$u_n = \\frac{${poly([p, b, c], 'n')}}{${D}} - an$$\nIl existe une **unique** valeur de $a$ pour laquelle ${U} converge vers un réel. Quelle est alors sa limite ?`,
answer: String(l),
hint1: 'Réduis au même dénominateur, puis regarde le coefficient de $n^2$ au numérateur.', hint2: `Le numérateur est $(${p} - a)n^2 + (${b} ${d < 0 ? '+' : '-'} ${Math.abs(d) === 1 ? '' : Math.abs(d)}a)n ${plus(c)}$. Que faut-il pour que la limite soit finie ?`,
solution: `**Même dénominateur.** Le numérateur devient $(${p} - a)n^2 + (${b} ${d < 0 ? '+' : '-'} ${Math.abs(d) === 1 ? '' : Math.abs(d)}a)n ${plus(c)}$, et le dénominateur reste $${D}$.\n\n**Valeur de $a$.** Si $a \\neq ${p}$, le numérateur est de degré $2$ et le dénominateur de degré $1$ : la limite est infinie. Il faut donc $a = ${p}$.\n\n**Limite.** Pour $a = ${p}$, $u_n = \\dfrac{${poly([l, c], 'n')}}{${D}}$. On factorise en haut et en bas par $n$ : $\\lim u_n = ${l}$.`,
fautes: [{ a: String(p), m: 'C\'est la valeur de $a$ qui convient. On demande la limite de la suite pour cette valeur.' }, { a: String(b), m: 'Le terme $-an$ est aussi multiplié par le dénominateur tout entier, constante comprise. Reprends la réduction au même dénominateur.' }, { a: String(b + p * d), m: 'Vérifie le signe quand tu développes $-an$ multiplié par le dénominateur.' }, { a: '0', m: 'Pour cette valeur de $a$, les termes en $n^2$ s\'annulent, mais il reste des termes en $n$ au numérateur.' }, { a: rep(c, d), m: 'C\'est le quotient des termes constants. Quand $n$ est grand, ce sont les termes en $n$ qui comptent.' }]
});
};
const coloriage = () => {
const [li, co] = pick([[2, 2], [1, 3], [2, 3], [3, 3], [1, 4], [1, 5]]), N = li * co, k = rnd(1, N - 2), P = range(N).map((i) => [Math.floor(i / co), i % co]), R = P[N - 1], S = [...P.slice(0, N - 1)].slice(0, k), n = k, d = N - 1, W = 210;
const dessin = (x, y, w, h, etape) => (etape > 5 || w < 3 || h < 3 ? '' : S.map(([i, j]) => rect(x + (j * w) / co, y + (i * h) / li, w / co, h / li, { fond: C.bleu, f: 0.45, c: 'none' })).join('')
+ range(co - 1).map((j) => L(x + ((j + 1) * w) / co, y, x + ((j + 1) * w) / co, y + h, { w: 1.2 / etape })).join('') + range(li - 1).map((i) => L(x, y + ((i + 1) * h) / li, x + w, y + ((i + 1) * h) / li, { w: 1.2 / etape })).join('')
+ dessin(x + (R[1] * w) / co, y + (R[0] * h) / li, w / co, h / li, etape + 1));
const f = pick(['tapis', 'panneau', 'drapeau', 'vitrail']), pi = `partie${k > 1 ? 's' : ''}`;
return exo({
title: 'Colorier sans fin : vers quelle part du carré ?', skill: 'Reconnaître une somme géométrique dans une figure',
statement: `Pour dessiner un ${f} carré, on le partage en $${N}$ parties de même aire et on en colorie $${k}$. On choisit l'une des parties restantes, on la partage à son tour en $${N}$ parties égales, on en colorie $${k}$, et on recommence **sans fin**.\n\n${fig(`Carré partagé en ${N} parties égales (${li} ligne${li > 1 ? 's' : ''}, ${co} colonnes). ${k} ${pi} ${k > 1 ? 'sont coloriées' : 'est coloriée'}. La dernière partie, en bas à droite, est partagée et coloriée de la même façon, et ainsi de suite, de plus en plus petit.`, dessin(20, 6, W, W, 1) + rect(20, 6, W, W, { fond: 'none', c: C.encre, w: 2 }))}\n\nVers quelle fraction de l'aire du carré l'aire coloriée tend-elle ? ${IRR}`,
answer: rep(n, d), answerType: 'exact',
hint1: 'Quelle fraction du carré colorie-t-on à la première étape ? à la deuxième ? Par combien passe-t-on de l\'une à l\'autre ?', hint2: `L'aire coloriée après $n$ étapes est $${frac(k, N)} + \\dfrac{${k}}{${N}^2} + \\dots + \\dfrac{${k}}{${N}^n}$.`,
solution: `À chaque étape, on travaille dans une partie $${N}$ fois plus petite. Après $n$ étapes, la fraction coloriée est\n$$S_n = \\frac{${k}}{${N}} + \\frac{${k}}{${N}^2} + \\dots + \\frac{${k}}{${N}^n}$$\nC'est la somme de $n$ termes d'une suite géométrique de raison $\\dfrac{1}{${N}}$ et de premier terme $${frac(k, N)}$ :\n$$S_n = \\frac{${k}}{${N}} \\times \\frac{1 - \\left(\\frac{1}{${N}}\\right)^n}{1 - \\frac{1}{${N}}}$$\nComme $-1 < \\dfrac{1}{${N}} < 1$, la puissance tend vers $0$. La limite est $${frac(k, N)} \\div ${frac(N - 1, N)} = ${fr(n, d)}$.\n\nL'aire coloriée tend vers $${fr(n, d)}$ de l'aire du carré.`,
fautes: [{ a: rep(k, N), m: 'C\'est la part coloriée à la première étape. Les étapes suivantes en ajoutent.' }, { a: rep(k * N + k, N * N), m: 'C\'est la part coloriée après deux étapes. On continue sans fin : utilise la somme des termes d\'une suite géométrique.' }, { a: rep(k * N, N - 1), m: 'Dans la formule de la somme, quel est le premier terme ? Ton résultat dépasse l\'aire du carré.'.replace(k * N > N - 1 ? '' : ' Ton résultat dépasse l\'aire du carré.', '') }, { a: '1', m: 'On ne remplit pas tout le carré : à chaque étape, certaines parties restent blanches pour toujours.'.replace('blanches', 'sans couleur') }, { a: rep(k, N + 1), m: 'Vérifie le dénominateur de la formule de la somme : c\'est $1 - q$.' }]
});
};
const frac = (n, d) => `\\dfrac{${n}}{${d}}`;
const deuxFixes = () => {
const [a, b] = cherche(() => [rnd(1, 5), rnd(3, 9)], ([x, y]) => y - x >= 2), i = pick([0, 0, 1, 1, 2]), u0 = [() => rnd(a + 1, b - 1), () => b + rnd(1, 4), () => b][i](), u1 = fr(u0 * u0 + a * b, a + b), s = a + b;
const v = (t) => `$\\lim u_n = ${t}$`, bon = [v(a), PI, v(b)][i];
const M = { [v(a)]: 'Ce nombre est bien un point fixe. Mais compare $u_1$ et $u_0$ : la suite peut-elle aller jusqu\'à lui ?', [v(b)]: 'Ce nombre est bien un point fixe. Mais compare $u_1$ et $u_0$ : la suite s\'en rapproche-t-elle ou s\'en éloigne-t-elle ?', [PI]: 'Compare $u_1$ et $u_0$ : les termes augmentent-ils vraiment ?', [v(0)]: 'Remplace $\\ell$ par $0$ dans l\'équation du point fixe : est-elle vérifiée ?' };
return qcm({
title: 'Deux points fixes : quelle est la limite ?', skill: 'Croiser le sens de variation et les points fixes',
statement: `Soit ${U} la suite définie par $u_0 = ${u0}$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+1} = \\dfrac{u_n^2 + ${a * b}}{${s}}$. On admet que cette suite est monotone, c'est-à-dire croissante ou décroissante, et que tous ses termes sont positifs.\n\nQuelle est sa limite ?`,
bon, faux: melange([v(a), v(b), PI, v(0)].filter((t) => t !== bon)).map((t) => [t, M[t]]),
hint1: 'Cherche les points fixes, puis calcule $u_1$ pour savoir si la suite est croissante ou décroissante.', hint2: `L'équation du point fixe est $\\ell^2 - ${s}\\ell + ${a * b} = 0$ : ses solutions sont $${a}$ et $${b}$.`,
solution: `**Points fixes.** Si la suite converge vers $\\ell$, alors $\\ell^2 - ${s}\\ell + ${a * b} = 0$, soit $(\\ell - ${a})(\\ell - ${b}) = 0$. Donc $\\ell = ${a}$ ou $\\ell = ${b}$.\n\n**Sens de variation.** $u_1 = ${u1}$ ${i === 0 ? `est inférieur à $u_0$ : la suite, monotone, est décroissante. Elle est minorée par $0$, donc elle converge.\n\n**Choix.** Tous les termes sont inférieurs ou égaux à $${u0}$, donc $\\ell \\leqslant ${u0} < ${b}$. La limite est $${a}$.` : i === 1 ? `est supérieur à $u_0$ : la suite, monotone, est croissante.\n\n**Choix.** Si elle convergeait, sa limite serait supérieure ou égale à $u_0 = ${u0}$. Or aucun point fixe ne dépasse $${b}$. Donc elle ne converge pas : croissante et non majorée, elle tend vers $+\\infty$.` : `est égal à $u_0$ : on part d'un point fixe, donc tous les termes sont égaux à $${b}$. La suite est constante, sa limite est $${b}$.`}`
});
};
const minoration = () => {
const racine = Math.random() < 0.5, c = racine ? rnd(2, 6) : pick([3, 4, 5, 6, 8, 10]), k = pick([8, 10, 12, 15, 20, 25, 30, 40]), A = racine ? c * k : pick([50, 100, 200, 300, 500]), N = racine ? k * k : Math.ceil((2 * A) / c);
const t = racine ? (j) => `\\frac{${c}}{\\sqrt{${j}}}` : (j, l) => `\\frac{${c === 1 ? '' : c}${j}}{${l}}`;
return exo({
title: 'Minorer une somme pour dépasser un seuil', skill: 'Minorer chaque terme d\'une somme, puis comparer',
statement: `Pour tout entier $n \\geqslant 1$, on pose $$S_n = ${racine ? `${t(1)} + ${t(2)} + \\dots + ${t('n')}` : `${`\\frac{${c}}{2} + \\frac{${2 * c}}{3} + \\dots + \\frac{${c}n}{n + 1}`}`}$$\nOn remplace chacun des $n$ termes par le **plus petit** d'entre eux. On obtient ainsi un nombre $m_n$, avec $S_n \\geqslant m_n$.\n\nÀ partir de quel entier $n$ a-t-on $m_n \\geqslant ${A}$, ce qui garantit $S_n \\geqslant ${A}$ ?`,
answer: String(N),
hint1: 'Les termes de la somme vont-ils en augmentant ou en diminuant ? Quel est le plus petit ?', hint2: racine ? `Le plus petit terme est le dernier, donc $m_n = n \\times ${t('n')}$. Simplifie.` : `Les termes augmentent. Le plus petit est le premier, donc $m_n = n \\times ${fr(c, 2)}$.`,
solution: racine
? `Quand $k$ augmente, $\\dfrac{${c}}{\\sqrt{k}}$ diminue : le plus petit des $n$ termes est le dernier.\n$$m_n = n \\times \\frac{${c}}{\\sqrt{n}} = ${c === 1 ? '' : c}\\sqrt{n}$$\n$${c === 1 ? '' : c}\\sqrt{n} \\geqslant ${A}$ équivaut à $\\sqrt{n} \\geqslant ${k}$, soit $n \\geqslant ${nb(N)}$. L'entier cherché est $${nb(N)}$.\n\nAinsi, chaque terme tend vers $0$, et pourtant $S_n \\to +\\infty$ par comparaison.`
: `$\\dfrac{${c}k}{k + 1} = ${c} - \\dfrac{${c}}{k + 1}$ augmente avec $k$ : le plus petit des $n$ termes est le premier, $${fr(c, 2)}$. Donc $m_n = ${c % 2 ? `${fr(c, 2)}n` : `${c / 2}n`}$.\n\n$m_n \\geqslant ${A}$ équivaut à $n \\geqslant ${(2 * A) % c ? `${frac(2 * A, c)}` : nb((2 * A) / c)}$. L'entier cherché est $${nb(N)}$.\n\nComme $m_n \\to +\\infty$, on a aussi $S_n \\to +\\infty$ par comparaison.`,
fautes: racine
? [{ a: [String(k), rep(Math.round(Math.sqrt(k) * 1e4) / 1e4)], m: 'As-tu trouvé $\\sqrt{n}$ au lieu de $n$, ou remplacé chaque terme par le premier, qui est le plus grand ?' }, { a: String(A * A), m: 'As-tu tenu compte du nombre placé au numérateur de chaque terme ?' }, { a: String(N + 1), m: 'Teste l\'entier précédent : l\'inégalité demandée est large.' }]
: [{ a: String(Math.ceil(A / c)), m: 'Tu as remplacé les termes par le coefficient du numérateur, plus grand qu\'eux tous. Calcule le premier et le deuxième terme.' }, { a: String(A), m: 'Quel est le plus petit des termes ? Multiplie-le par le nombre de termes, puis résous l\'inéquation.' }, { a: String(N - 1), m: 'Remplace $n$ par ta réponse dans $m_n$ : le seuil est-il atteint ?' }, { a: rep((A * c) / 2), m: 'Tu as multiplié le seuil par le plus petit terme. Isole $n$ dans l\'inéquation.' }]
});
};
const sansDouble = (q, liste) => {
if (q.options) return liste;
const vu = [], val = (a) => { const t = String(a).replace(',', '.').split('/'); return t.length > 1 ? t[0] / t[1] : +t[0]; };
const neuf = (a) => { const v = val(a); if (Number.isNaN(v)) return true; if (vu.some((w) => Math.abs(w - v) < 1e-9)) return false; vu.push(v); return true; };
return liste.map(([a, m]) => [Array.isArray(a) ? a.filter(neuf) : neuf(a) ? a : 'aucune', m]).filter(([a]) => !Array.isArray(a) || a.length);
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_TA2(q, o) { return sansDouble(q, fautes(q, o)).filter(([a]) => a !== 'aucune').map(([a, m]) => ({ a: q.options && typeof a === 'string' ? choix(a) : q.options && Array.isArray(a) ? new RegExp(a.map((t) => choix(t).source).join('|')) : a, m })).filter(({ a }) => q.options || !(a instanceof RegExp)); },
familles_TA2() {
return { 1: [bande, formes, raison, conjecture], 2: [vraiFaux, theoreme, coefficient], 3: [boucle, rang, demonstration, contreExemple], 4: [dose, parametre, coloriage, deuxFixes, minoration] };
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["TA2"] = "c4dcac";
