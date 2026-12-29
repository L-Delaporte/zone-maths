// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFiguresTale.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementairesGenerators.js, js/complementsLycee.js, js/familles/TA1.js, js/familles/TA2.js, js/familles/TA3.js, js/familles/TA4.js, js/familles/TA5.js, js/familles/TA6.js, js/familles/TA7.js, js/familles/TA8.js, js/familles/TA9.js, js/familles/TG1.js, js/familles/TG2.js, js/familles/TS1.js, js/familles/TS2.js, js/familles/TS3.js, js/familles/TS4.js, js/familles/TX1.js, js/familles/TX2.js, js/familles/TX3.js, js/familles/TX4.js, js/familles/TX5.js, js/familles/TC1.js, js/familles/TC2.js : ne pas modifier.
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
'use strict';
const L = window.MathsLyceeGenerators;
if (!L) return;
const reg = (ch, tier, name) => {
const t = (L._LYX[ch] = L._LYX[ch] || {});
(t[tier] = t[tier] || []).push(name);
};
const cl = (v) => Math.round(v * 1e6) / 1e6;
const lab = (v) => String(cl(v)).replace('.', ',');
const tex = (v) => String(cl(v)).replace('.', '{,}');
const pts = (P) => P.map(([x, y]) => `(${lab(x)} ; ${lab(y)})`).join(', ');
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
const ftex = (n, d = 1) => {
if (d < 0) { n = -n; d = -d; }
const g = gcd(n, d);
n /= g; d /= g;
return d === 1 ? String(n) : `${n < 0 ? '-' : ''}\\frac{${Math.abs(n)}}{${d}}`;
};
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_G3_FILL: 'var(--fig-area, rgba(37, 99, 235, 0.2))',
_G3_FILL2: 'var(--fig-area-2, rgba(220, 38, 38, 0.18))',
_g3Broken(series, label, shade) {
const all = series.flatMap((s) => s.P);
const xs = all.map((p) => p[0]);
const ys = all.map((p) => p[1]);
const xmin = Math.min(-1, Math.min(...xs) - 1);
const xmax = Math.max(1, Math.max(...xs) + 1);
const ymin = Math.min(-1, Math.min(...ys) - 1);
const ymax = Math.max(1, Math.max(...ys) + 1);
return this._figPlane({ xmin, xmax, ymin, ymax, label }, (X, Y) => {
let s = shade ? shade(X, Y) : '';
const traits = (S) => S.P.slice(1).map((p, i) => [X(S.P[i][0]), Y(S.P[i][1]), X(p[0]), Y(p[1])]);
const ecart = (px, py, [a, b, c, d]) => {
const l = (c - a) ** 2 + (d - b) ** 2;
const t = l ? Math.max(0, Math.min(1, ((px - a) * (c - a) + (py - b) * (d - b)) / l)) : 0;
return Math.hypot(px - a - t * (c - a), py - b - t * (d - b));
};
const place = (S) => {
let best = null;
for (const [x, y] of S.P) for (const [dx, dy] of [[14, -13], [-14, -13], [14, 14], [-14, 14], [19, 0], [-19, 0]]) {
const cx = X(x) + dx;
const cy = Y(y) + dy;
if (cx < X(xmin) + 9 || cx > X(xmax) - 9 || cy < Y(ymax) + 9 || cy > Y(ymin) - 9) continue;
const loin = (T) => Math.min(...traits(T).map((g) => ecart(cx, cy, g)));
const autres = series.filter((T) => T !== S).map(loin);
const v = Math.min(loin(S), 13) + Math.min(...autres, 24) - (Math.abs(cy - Y(0) - 9) < 16 ? 9 : 0) - (Math.abs(cx - X(0) + 9) < 18 ? 9 : 0);
if (!best || v > best.v) best = { v, cx, cy };
}
return best;
};
series.forEach((S) => {
const c = S.color || this._G3_C1;
if (S.step) {
for (let i = 0; i < S.P.length - 1; i++) {
const [x0, y] = S.P[i];
const x1 = S.P[i + 1][0];
s += `<line x1="${X(x0)}" y1="${Y(y)}" x2="${X(x1)}" y2="${Y(y)}" stroke="${c}" stroke-width="2.4"/>`;
}
} else {
s += `<polyline points="${S.P.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')}" fill="none" stroke="${c}" stroke-width="2.2"${S.dash ? ' stroke-dasharray="6 4"' : ''}/>`;
s += S.P.map(([x, y]) => `<circle cx="${X(x)}" cy="${Y(y)}" r="2.6" fill="${c}"/>`).join('');
}
});
series.forEach((S) => {
const p = S.name && place(S);
if (p) s += this._figT(p.cx, p.cy + 4, S.name, { size: 13, weight: 700, fill: S.color || this._G3_C1 });
});
return s;
});
},
_g3Shade(P, X, Y) {
let s = '';
for (let i = 0; i < P.length - 1; i++) {
const [x0, y0] = P[i];
const [x1, y1] = P[i + 1];
if (y0 === 0 && y1 === 0) continue;
const fill = y0 + y1 > 0 ? this._G3_FILL : this._G3_FILL2;
s += `<polygon points="${X(x0)},${Y(0)} ${X(x0)},${Y(y0)} ${X(x1)},${Y(y1)} ${X(x1)},${Y(0)}" fill="${fill}" stroke="none"/>`;
}
return s;
},
_g3StepShade(P, X, Y) {
let s = '';
for (let i = 0; i < P.length - 1; i++) {
const [x0, y] = P[i];
const x1 = P[i + 1][0];
s += `<rect x="${X(x0)}" y="${Math.min(Y(0), Y(y))}" width="${X(x1) - X(x0)}" height="${Math.abs(Y(y) - Y(0))}" fill="${y > 0 ? this._G3_FILL : this._G3_FILL2}" stroke="none"/>`;
}
return s;
},
_g3Nodes(n, signed) {
for (;;) {
const x0 = this.randInt(-2, 1);
const P = [];
for (let i = 0; i <= n; i++) P.push([x0 + i, signed ? this.randInt(-3, 3) : this.randInt(0, 4)]);
let ok = true;
for (let i = 0; i < n; i++) if (P[i][1] * P[i + 1][1] < 0) ok = false;
if (!ok) continue;
if (signed && !(P.some((p) => p[1] > 0) && P.some((p) => p[1] < 0))) continue;
if (!signed && P.filter((p) => p[1] > 0).length < 2) continue;
if (P.every((p) => p[1] === P[0][1])) continue;
return P;
}
},
_g3Pieces(P) {
const out = [];
for (let i = 0; i < P.length - 1; i++) out.push((P[i][1] + P[i + 1][1]) / 2);
return out;
},
_g3Sum(vals) {
const nz = vals.filter((v) => v !== 0);
if (!nz.length) return '0';
return nz.map((v, i) => (i === 0 ? tex(v) : v < 0 ? `- ${tex(-v)}` : `+ ${tex(v)}`)).join(' ');
},
_g3TA7aire() {
const step = Math.random() < 0.35;
if (step) {
const x0 = this.randInt(-2, 1);
const P = [[x0, this.randInt(1, 4)]];
const k = this.randInt(3, 4);
for (let i = 0; i < k; i++) {
const x = P[P.length - 1][0] + this.randChoice([1, 1, 2]);
let y;
do { y = this.randInt(1, 4); } while (y === P[P.length - 1][1]);
P.push([x, y]);
}
const a = P[0][0];
const b = P[P.length - 1][0];
const rect = [];
for (let i = 0; i < P.length - 1; i++) rect.push([P[i + 1][0] - P[i][0], P[i][1]]);
const I = rect.reduce((s, [w, h]) => s + w * h, 0);
const label = `Fonction en escalier f sur [${a} ; ${b}] : ${rect.map(([w, h], i) => `f(x) = ${h} pour x dans ]${P[i][0]} ; ${P[i + 1][0]}[`).join(', ')}. Le domaine sous la courbe est colorié.`;
const fig = this._g3Broken([{ P, step: true }], label, (X, Y) => this._g3StepShade(P, X, Y));
return this.makeExact('TA7', 1, 'Intégrale d\'une fonction en escalier',
'Interpréter l\'intégrale d\'une fonction positive comme une aire',
`La fonction $f$ représentée ci-dessous est positive et constante sur chacun des intervalles ouverts délimités par les sauts. Le repère est orthonormé : un carreau a pour aire $1$ unité d'aire.\n${fig}Déterminer $\\int_{${a}}^{${b}} f(x)\\,dx$.`,
String(I),
'Une fonction en escalier positive délimite avec l\'axe des abscisses une réunion de rectangles : son intégrale est l\'aire totale de ces rectangles.',
'Le domaine colorié est formé de rectangles : additionne leurs aires (largeur × hauteur).',
`Le domaine se décompose en rectangles d'aires ${rect.map(([w, h]) => `$${w} \\times ${h} = ${w * h}$`).join(', ')}. Donc $\\int_{${a}}^{${b}} f(x)\\,dx = ${rect.map(([w, h]) => w * h).join(' + ')} = ${I}$ unités d'aire.`,
{ instruction: 'Saisir la valeur exacte (un entier).' });
}
const P = this._g3Nodes(this.randInt(3, 5), false);
const a = P[0][0];
const b = P[P.length - 1][0];
const pc = this._g3Pieces(P);
const I = pc.reduce((s, v) => s + v, 0);
const label = `Ligne brisée représentant f sur [${a} ; ${b}], reliant les points ${pts(P)}. Le domaine sous la courbe est colorié.`;
const fig = this._g3Broken([{ P }], label, (X, Y) => this._g3Shade(P, X, Y));
return this.makeExact('TA7', 1, 'Intégrale lue comme une aire sous une ligne brisée',
'Interpréter l\'intégrale d\'une fonction positive comme une aire',
`La fonction $f$ représentée ci-dessous est positive et affine entre deux points consécutifs marqués. Le repère est orthonormé : un carreau a pour aire $1$ unité d'aire.\n${fig}Déterminer $\\int_{${a}}^{${b}} f(x)\\,dx$.`,
lab(I),
'Pour une fonction positive, l\'intégrale est l\'aire, en unités d\'aire, du domaine compris entre la courbe, l\'axe des abscisses et les droites verticales aux bornes.',
'Découpe le domaine colorié en bandes verticales de largeur $1$ : ce sont des trapèzes, des rectangles ou des triangles ; l\'aire d\'un trapèze vaut (petite base + grande base) × hauteur ÷ 2.',
`Sur chaque intervalle de longueur $1$, l'aire vaut la moyenne des deux ordonnées : ${pc.map((v, i) => `$\\frac{${P[i][1]} + ${P[i + 1][1]}}{2} = ${tex(v)}$`).join(', ')}. Donc $\\int_{${a}}^{${b}} f(x)\\,dx = ${this._g3Sum(pc)} = ${tex(I)}$ unités d'aire.`,
{ instruction: 'Saisir la valeur exacte (entier ou décimal), par exemple 7,5.' });
},
_g3TA7sig() {
const P = this._g3Nodes(this.randInt(4, 6), true);
const a = P[0][0];
const b = P[P.length - 1][0];
const pc = this._g3Pieces(P);
const I = pc.reduce((s, v) => s + v, 0);
const Ap = pc.filter((v) => v > 0).reduce((s, v) => s + v, 0);
const Am = -pc.filter((v) => v < 0).reduce((s, v) => s + v, 0);
const label = `Ligne brisée représentant f sur [${a} ; ${b}], reliant les points ${pts(P)}. Les domaines entre la courbe et l'axe des abscisses sont coloriés.`;
const fig = this._g3Broken([{ P }], label, (X, Y) => this._g3Shade(P, X, Y));
return this.makeExact('TA7', 2, 'Intégrale d\'une fonction qui change de signe',
'Interpréter une intégrale comme une somme d\'aires comptées algébriquement',
`La fonction $f$ représentée ci-dessous est affine entre deux points consécutifs marqués. Le repère est orthonormé : un carreau a pour aire $1$ unité d'aire.\n${fig}Déterminer $\\int_{${a}}^{${b}} f(x)\\,dx$.`,
lab(I),
'Là où $f$ est négative, l\'aire du domaine compris entre la courbe et l\'axe des abscisses compte négativement dans l\'intégrale.',
'Calcule séparément l\'aire totale au-dessus de l\'axe et l\'aire totale en dessous, puis fais la différence.',
`Au-dessus de l'axe des abscisses, l'aire totale vaut $${tex(Ap)}$ ; en dessous, elle vaut $${tex(Am)}$ (aires des trapèzes et triangles de largeur $1$). Donc $\\int_{${a}}^{${b}} f(x)\\,dx = ${tex(Ap)} - ${tex(Am)} = ${tex(I)}$.`,
{ instruction: 'Saisir la valeur exacte (entier ou décimal, éventuellement négatif), par exemple -2,5.' });
},
_g3TA7moy() {
const signed = Math.random() < 0.4;
const P = this._g3Nodes(this.randInt(3, 6), signed);
const a = P[0][0];
const b = P[P.length - 1][0];
const pc = this._g3Pieces(P);
const I2 = pc.reduce((s, v) => s + 2 * v, 0);
const n = b - a;
const label = `Ligne brisée représentant f sur [${a} ; ${b}], reliant les points ${pts(P)}. Les domaines entre la courbe et l'axe des abscisses sont coloriés.`;
const fig = this._g3Broken([{ P }], label, (X, Y) => this._g3Shade(P, X, Y));
const m = this._Tq(I2, 2 * n);
const mt = ftex(I2, 2 * n);
return this.makeExact('TA7', 3, 'Valeur moyenne lue sur une ligne brisée',
'Calculer la valeur moyenne d\'une fonction sur un intervalle à l\'aide d\'aires',
`La fonction $f$ représentée ci-dessous est affine entre deux points consécutifs marqués. Le repère est orthonormé.\n${fig}Déterminer la valeur moyenne $\\mu$ de $f$ sur $[${a} ; ${b}]$.`,
m,
`La valeur moyenne de $f$ sur $[${a} ; ${b}]$ est $\\mu = \\frac{1}{${b} - ${this.paren(a)}} \\int_{${a}}^{${b}} f(x)\\,dx$.`,
`Calcule d'abord l'intégrale à l'aide des aires (${signed ? 'les aires sous l\'axe comptent négativement' : 'trapèzes de largeur $1$'}), puis divise par la longueur de l'intervalle.`,
`Par les aires : $\\int_{${a}}^{${b}} f(x)\\,dx = ${this._g3Sum(pc)} = ${tex(I2 / 2)}$. L'intervalle a pour longueur $${n}$, donc $\\mu = \\frac{1}{${n}} \\times ${tex(I2 / 2)} = ${mt}$.`,
{ instruction: 'Saisir la valeur exacte (entier, décimal ou fraction irréductible), par exemple 7/4.' });
},
_g3TA7deux() {
for (;;) {
const n = this.randInt(3, 5);
const x0 = this.randInt(-2, 1);
const line = Math.random() < 0.5;
const g0 = this.randInt(-3, 1);
const gs = this.randChoice([-1, 0, 0, 1]);
const G = []; const F = [];
let ok = true;
for (let i = 0; i <= n; i++) {
const gy = line ? g0 + gs * i : this.randInt(-3, 1);
const fy = gy + this.randInt(0, 3);
if (fy > 4 || gy < -3) ok = false;
G.push([x0 + i, gy]);
F.push([x0 + i, fy]);
}
if (!ok) continue;
const D = F.map((p, i) => [p[0], p[1] - G[i][1]]);
if (D.filter((p) => p[1] > 0).length < 2) continue;
if (F.every((p, i) => i === 0 || p[1] - F[i - 1][1] === F[1][1] - F[0][1]) && line) continue;
const pc = this._g3Pieces(D);
const A = pc.reduce((s, v) => s + v, 0);
const a = x0;
const b = x0 + n;
const label = `Deux lignes brisées sur [${a} ; ${b}]. La courbe C_f relie les points ${pts(F)}. La courbe C_g, en pointillés, relie les points ${pts(G)}. Le domaine compris entre les deux courbes est colorié.`;
const fig = this._g3Broken([
{ P: G, color: this._G3_C2, dash: true, name: 'C<tspan dy="3" font-size="10">g</tspan>' },
{ P: F, name: 'C<tspan dy="3" font-size="10">f</tspan>' }
], label, (X, Y) => `<polygon points="${[...F, ...G.slice().reverse()].map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')}" fill="${this._G3_FILL}" stroke="none"/>`);
return this.makeExact('TA7', 4, 'Aire entre deux courbes lue sur un graphique',
'Calculer l\'aire comprise entre deux courbes comme une intégrale de f - g',
`Les fonctions $f$ et $g$ représentées ci-dessous sont affines entre deux points consécutifs marqués, et $f(x) \\ge g(x)$ sur $[${a} ; ${b}]$. Le repère est orthonormé : un carreau a pour aire $1$ unité d'aire.\n${fig}Déterminer, en unités d'aire, l'aire $\\mathcal{A}$ du domaine compris entre $\\mathcal{C}_f$, $\\mathcal{C}_g$ et les droites d'équations $x = ${a}$ et $x = ${b}$.`,
lab(A),
`Comme $f \\ge g$ sur $[${a} ; ${b}]$, l'aire cherchée est $\\int_{${a}}^{${b}} \\left(f(x) - g(x)\\right)dx$.`,
'La fonction $f - g$ est elle aussi affine entre deux abscisses entières consécutives : calcule ses valeurs aux nœuds, puis l\'aire sous sa courbe par des trapèzes.',
`Aux abscisses $${F.map((p) => p[0]).join(' ; ')}$, la fonction $f - g$ prend les valeurs $${D.map((p) => p[1]).join(' ; ')}$. Sur chaque intervalle de longueur $1$, l'aire vaut la moyenne des deux valeurs : $\\mathcal{A} = ${this._g3Sum(pc)} = ${tex(A)}$ unités d'aire.`,
{ instruction: 'Saisir la valeur exacte (entier ou décimal), par exemple 7,5.' });
}
}
});
reg('TA7', 1, '_g3TA7aire');
reg('TA7', 2, '_g3TA7sig');
reg('TA7', 3, '_g3TA7moy');
reg('TA7', 4, '_g3TA7deux');
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_TA7() {
const f = rnd(1, 3), a = rnd(1, 4), c = a + rnd(1, 4), b = rnd(2, 5), Fb = b * b + c * b, Fa = a * a - c * a;
const G = f === 1 ? b * b + c : Fb, H = f === 2 ? -a * a - c * a : Fa, J = f === 3 ? Fb + Fa : G - H;
return {
type: 'relations', sujet: 'calculer une intégrale', intro: `${nom()} calcule $I = \\displaystyle\\int_{-${a}}^{${b}} (2x + ${c})\\,dx$ avec la primitive $F(x) = x^2 + ${c}x$.`, fausse: f, v: { F: (x) => x * x + c * x, I: Fb - Fa },
lignes: [`$F(${b}) = ${b * b} + ${f === 1 ? c : c * b} = ${G}$`, `$F(-${a}) = ${f === 2 ? '-' : ''}${a * a} - ${a * c} = ${H}$`, f === 3 ? `$I = ${Fb} - ${-Fa}$` : `$I = ${G} - (${H})$`, `$I = ${J}$`],
pourquoi: f === 1 ? `Le second terme est $${c}x$ : pour $x = ${b}$, il vaut $${c} \\times ${b} = ${c * b}$, et non $${c}$.` : f === 2 ? `Le carré d'un nombre négatif est positif : $(-${a})^2 = ${a * a}$.` : `$I = F(${b}) - F(-${a}) = ${Fb} - (${Fa})$ : soustraire un nombre négatif revient à ajouter son opposé.`,
correction: f === 3 ? `$I = ${Fb} + ${-Fa} = ${Fb - Fa}$.` : `${f === 1 ? `$F(${b}) = ${b * b} + ${c * b} = ${Fb}$` : `$F(-${a}) = ${a * a} - ${a * c} = ${Fa}$`}, donc $I = ${Fb} - (${Fa}) = ${Fb - Fa}$.`,
demande: 'Combien vaut $I$ ?', reponse: Fb - Fa, cible: 'I',
indice: 'Refais chaque calcul toi-même, avec des parenthèses autour des nombres négatifs.', indice2: `Calcule $F(${b})$, puis $F(-${a})$, et compare avec chaque ligne. Contrôle ensuite la différence.`
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nb = (v) => { const x = G.roundNum(v, 8); return Number.isInteger(x) ? G.formatThousands(x) : G.formatDecimal(x); };
const ff = (n, d) => G.formatFraction(n, d);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const qa = (n, d) => G.fracAnswer(n, d);
const suite = (n, f = (i) => i) => [...Array(n).keys()].map(f);
const IRR = '\n\n*Écrire une fraction irréductible, par exemple 3/4.*';
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_TA7(tier) {
const COUPLE_FRAC = '\n\n*Écrire un couple de fractions irréductibles, par exemple (1/3 ; 1/2).*';
const f2 = (n, d) => { const s = ff(n, d); return `${fr(n, d)}${G.gcd(n, d) > 1 ? ` = ${s}` : ''}`; };
const encadrer = () => {
const a = rnd(0, 2), l = rnd(1, 3), b = a + l, k = rnd(1, 6), carre = Math.random() < 0.5, c = rnd(1, 5), D = (x) => (carre ? x * x : x) + c;
const den = carre ? `x^2 + ${c}` : `x + ${c}`, fx = `\\dfrac{${k}}{${den}}`, bas = [k, D(b)], haut = [k, D(a)], t = ([n, d]) => ff(n, d);
return exo({
title: 'Encadrer une intégrale par comparaison', skill: 'Encadrer une intégrale à partir d\'un encadrement de la fonction',
statement: `La fonction $f : x \\mapsto ${fx}$ est décroissante sur $[${a} ; ${b}]$. On note $I = \\displaystyle\\int_{${a}}^{${b}} f(x)\\,dx$.\n\nEn encadrant $f$ par son minimum et son maximum sur $[${a} ; ${b}]$, on obtient un encadrement $m' \\leqslant I \\leqslant M'$. Donner le couple $(m' ; M')$.${COUPLE_FRAC}`, answer: `(${qa(k * l, D(b))} ; ${qa(k * l, D(a))})`,
hint1: `La fonction est décroissante : en quelle borne de l'intervalle atteint-elle son maximum ? son minimum ?`, hint2: 'N\'oublie pas de tenir compte de la longueur de l\'intervalle : l\'intégrale d\'une constante est l\'aire d\'un rectangle.',
solution: `La fonction $f$ est décroissante sur $[${a} ; ${b}]$ : pour tout $x$ de cet intervalle, $f(${b}) \\leqslant f(x) \\leqslant f(${a})$, avec $f(${b}) = ${t(bas)}$ et $f(${a}) = ${t(haut)}$.\n\nPar croissance de l'intégrale, ${l > 1 ? `comme l'intervalle a pour longueur $${l}$, ` : `comme l'intervalle a pour longueur $1$, `}$${l} \\times ${t(bas)} \\leqslant I \\leqslant ${l} \\times ${t(haut)}$.\n\nDonc $${ff(k * l, D(b))} \\leqslant I \\leqslant ${ff(k * l, D(a))}$.`
});
};
const variation = () => {
const c = rnd(1, 6), g = pick([[`\\dfrac{x^n}{x + ${c}}`, `x + ${c} > 0`, 'x'], [`\\dfrac{x^n}{x^2 + ${c}}`, `x^2 + ${c} > 0`, 'x'], [`x^n e^{${c > 1 ? c : ''}x}`, `e^{${c > 1 ? c : ''}x} > 0`, 'x'], [`x^n e^{-${c > 1 ? c : ''}x}`, `e^{-${c > 1 ? c : ''}x} > 0`, 'x']]);
const [A, B, dec, puiss, expr, pos] = pick([['0', '1', true, 'x', g[0], g[1]], ['1', String(rnd(2, 4)), false, 'x', g[0], g[1]], ['1', String(rnd(2, 4)), false, 'x', g[0], g[1]], ['1', 'e', true, '(\\ln x)', c > 1 ? `x^${c}(\\ln x)^n` : 'x(\\ln x)^n', c > 1 ? `x^${c} > 0` : 'x > 0']]);
const base = puiss === 'x' ? 'x' : '\\ln x', op = dec ? '\\leqslant' : '\\geqslant', non = dec ? '\\geqslant' : '\\leqslant', [oui, faux] = dec ? ['décroissante', 'croissante'] : ['croissante', 'décroissante'];
return qcm({
title: 'Sens de variation d\'une suite d\'intégrales', skill: 'Comparer deux intégrales par comparaison de fonctions',
statement: `Pour tout entier $n \\geqslant 1$, on pose $I_n = \\displaystyle\\int_{${A}}^{${B}} ${expr}\\,dx$. Quel est le sens de variation de la suite $(I_n)$ ?`,
options: [`Elle est ${oui}, car $${puiss}^{n+1} ${op} ${puiss}^n$ sur $[${A} ; ${B}]$.`, `Elle est ${faux}, car $${puiss}^{n+1} ${non} ${puiss}^n$ sur $[${A} ; ${B}]$.`, `Elle est ${dec ? 'croissante, car on intègre une fonction positive' : 'décroissante, car on intègre une fonction positive'}.`, 'On ne peut pas conclure sans calculer $I_n$ en fonction de $n$.'],
hint1: `Compare les fonctions intégrées aux rangs $n$ et $n + 1$ sur $[${A} ; ${B}]$.`, hint2: `Sur cet intervalle, compare $${base}$ avec $1$, puis multiplie par une quantité positive.`,
solution: `Sur $[${A} ; ${B}]$, on a $${dec ? `0 \\leqslant ${base} \\leqslant 1` : `${base} \\geqslant 1`}$. En multipliant par $${puiss}^n$, qui est positif, on obtient $${puiss}^{n+1} ${op} ${puiss}^n$.\n\nDe plus, $${pos}$ sur cet intervalle : l'inégalité est conservée pour les fonctions intégrées.\n\nPar croissance de l'intégrale, $I_{n+1} ${op} I_n$ : la suite est ${oui}. Il n'est pas nécessaire de calculer $I_n$.`
});
};
const relation = () => {
const a = rnd(2, 6), k = rnd(1, 9);
return exo({
title: 'Suite d\'intégrales : relation de récurrence', skill: 'Établir une relation de récurrence par linéarité',
statement: `Pour tout entier naturel $n$, on pose $I_n = \\displaystyle\\int_0^1 \\dfrac{x^n}{x + ${a}}\\,dx$.\n\nCalculer $I_{${k + 1}} + ${a}I_{${k}}$.${IRR}`, answer: qa(1, k + 1),
hint1: 'Regroupe les deux intégrales en une seule, par linéarité.', hint2: `Au numérateur, mets $x^{${k}}$ en facteur : une simplification apparaît.`,
solution: `Par linéarité, $I_{${k + 1}} + ${a}I_{${k}} = \\displaystyle\\int_0^1 \\dfrac{x^{${k + 1}} + ${a}x^{${k}}}{x + ${a}}\\,dx = \\int_0^1 \\dfrac{x^{${k}}(x + ${a})}{x + ${a}}\\,dx = \\int_0^1 x^{${k}}\\,dx$.\n\nOr $\\displaystyle\\int_0^1 x^{${k}}\\,dx = \\left[\\dfrac{x^{${k + 1}}}{${k + 1}}\\right]_0^1 = \\dfrac{1}{${k + 1}}$.\n\nLe même calcul donne, pour tout $n$, la relation $I_{n+1} + ${a}I_n = \\dfrac{1}{n + 1}$.`
});
};
const encadrerSuite = () => {
const a = rnd(1, 6), k = rnd(2, 9);
return exo({
title: 'Encadrer le terme d\'une suite d\'intégrales', skill: 'Encadrer une intégrale par comparaison de fonctions',
statement: `Pour tout entier naturel $n$, on pose $I_n = \\displaystyle\\int_0^1 \\dfrac{x^n}{x + ${a}}\\,dx$.\n\nEn encadrant $\\dfrac{1}{x + ${a}}$ par son minimum et son maximum sur $[0 ; 1]$, puis en multipliant par $x^{${k}}$, on obtient un encadrement $m' \\leqslant I_{${k}} \\leqslant M'$. Donner le couple $(m' ; M')$.${COUPLE_FRAC}`, answer: `(${qa(1, (a + 1) * (k + 1))} ; ${qa(1, a * (k + 1))})`,
hint1: `Sur $[0 ; 1]$, entre quelles valeurs $x + ${a}$ est-il compris ? Passe ensuite à l'inverse.`, hint2: `Il reste à calculer l'intégrale de $x^{${k}}$ sur $[0 ; 1]$.`,
solution: `Sur $[0 ; 1]$, $${a} \\leqslant x + ${a} \\leqslant ${a + 1}$, donc $\\dfrac{1}{${a + 1}} \\leqslant \\dfrac{1}{x + ${a}} \\leqslant ${ff(1, a)}$.\n\nOn multiplie par $x^{${k}}$, qui est positif, puis on intègre. Par croissance de l'intégrale : $\\dfrac{1}{${a + 1}} \\displaystyle\\int_0^1 x^{${k}}\\,dx \\leqslant I_{${k}} \\leqslant ${a > 1 ? `\\dfrac{1}{${a}} ` : ''}\\int_0^1 x^{${k}}\\,dx$, avec $\\displaystyle\\int_0^1 x^{${k}}\\,dx = \\dfrac{1}{${k + 1}}$.\n\nDonc $\\dfrac{1}{${(a + 1) * (k + 1)}} \\leqslant I_{${k}} \\leqslant \\dfrac{1}{${a * (k + 1)}}$.`
});
};
const parParties = () => {
const k = rnd(1, 6);
if (Math.random() < 0.5) {
const m = rnd(1, 5), xm = m > 1 ? `x^${m}` : 'x', F = `\\dfrac{x^${m + 1}}{${m + 1}}`;
return exo({
title: 'Suite d\'intégrales et intégration par parties', skill: 'Établir une relation de récurrence par intégration par parties',
statement: `Pour tout entier $n \\geqslant 1$, on pose $I_n = \\displaystyle\\int_1^e ${xm}(\\ln x)^n\\,dx$.\n\nÀ l'aide d'une intégration par parties, trouver le réel $c$ tel que $I_{${k + 1}} = \\dfrac{e^${m + 1}}{${m + 1}} + c\\,I_{${k}}$.${IRR}`, answer: qa(-(k + 1), m + 1),
hint1: `Dérive la puissance du logarithme et prends une primitive de $${xm}$.`, hint2: `La dérivée de $(\\ln x)^{${k + 1}}$ se calcule avec la formule $(u^n)' = n\\,u'\\,u^{n-1}$.`,
solution: `On pose $u'(x) = ${xm}$ et $v(x) = (\\ln x)^{${k + 1}}$, donc $u(x) = ${F}$ et $v'(x) = \\dfrac{${k + 1}}{x}${k > 1 ? `(\\ln x)^{${k}}` : '\\ln x'}$.\n\n$I_{${k + 1}} = \\left[${F}(\\ln x)^{${k + 1}}\\right]_1^e - \\displaystyle\\int_1^e ${F} \\times \\dfrac{${k + 1}}{x}(\\ln x)^{${k}}\\,dx$.\n\nLe crochet vaut $\\dfrac{e^${m + 1}}{${m + 1}}$, car $\\ln e = 1$ et $\\ln 1 = 0$. Dans l'intégrale, $\\dfrac{x^${m + 1}}{x} = ${xm}$.\n\nDonc $I_{${k + 1}} = \\dfrac{e^${m + 1}}{${m + 1}} - ${fr(k + 1, m + 1)}I_{${k}}$ : on trouve $c = ${G.gcd(k + 1, m + 1) > 1 ? `-${fr(k + 1, m + 1)} = ` : ''}${ff(-(k + 1), m + 1)}$.`
});
}
const a = rnd(2, 6);
return exo({
title: 'Suite d\'intégrales et intégration par parties', skill: 'Établir une relation de récurrence par intégration par parties',
statement: `Pour tout entier $n \\geqslant 1$, on pose $I_n = \\displaystyle\\int_0^1 x^n e^{${a}x}\\,dx$.\n\nÀ l'aide d'une intégration par parties, trouver le réel $c$ tel que $I_{${k + 1}} = \\dfrac{e^${a}}{${a}} + c\\,I_{${k}}$.${IRR}`, answer: qa(-(k + 1), a),
hint1: 'Dérive la puissance de $x$ et prends une primitive de l\'exponentielle.', hint2: `Une primitive de $x \\mapsto e^{ax}$ est $x \\mapsto \\dfrac{e^{ax}}{a}$, pour $a$ non nul.`,
solution: `On pose $u'(x) = e^{${a}x}$ et $v(x) = x^{${k + 1}}$, donc $u(x) = \\dfrac{e^{${a}x}}{${a}}$ et $v'(x) = ${k + 1}x^{${k}}$.\n\n$I_{${k + 1}} = \\left[\\dfrac{e^{${a}x}}{${a}}x^{${k + 1}}\\right]_0^1 - \\displaystyle\\int_0^1 \\dfrac{e^{${a}x}}{${a}} \\times ${k + 1}x^{${k}}\\,dx$.\n\nLe crochet vaut $\\dfrac{e^${a}}{${a}}$.\n\nDonc $I_{${k + 1}} = \\dfrac{e^${a}}{${a}} - ${fr(k + 1, a)}I_{${k}}$ : on trouve $c = ${G.gcd(k + 1, a) > 1 ? `-${fr(k + 1, a)} = ` : ''}${ff(-(k + 1), a)}$.`
});
};
const majoration = () => {
const a = pick([1, 2, 4, 5]), p = pick([10, 20, 50, 100, 200, 500, 1000]), N = p / a;
if (!Number.isInteger(N) || N < 3) return majoration();
return exo({
title: 'Majorer une suite d\'intégrales', skill: 'Majorer une intégrale et utiliser la majoration',
statement: `Pour tout entier naturel $n$, on pose $I_n = \\displaystyle\\int_0^1 \\dfrac{x^n}{x + ${a}}\\,dx$. En minorant $x + ${a}$ par $${a}$ sur $[0 ; 1]$, on obtient une majoration $I_n \\leqslant M_n$, où $M_n$ s'exprime simplement en fonction de $n$.\n\nQuel est le plus petit entier $n$ tel que $M_n \\leqslant ${nb(1 / p)}$ ?`, answer: String(N - 1),
hint1: `Majore $\\dfrac{x^n}{x + ${a}}$ par une fonction dont tu connais une primitive.`, hint2: 'Exprime $M_n$ en fonction de $n$, puis résous l\'inéquation en passant à l\'inverse : les deux membres sont strictement positifs.',
solution: `Sur $[0 ; 1]$, $x + ${a} \\geqslant ${a}$, donc $\\dfrac{x^n}{x + ${a}} \\leqslant ${a > 1 ? `\\dfrac{x^n}{${a}}` : 'x^n'}$.\n\nPar croissance de l'intégrale, $I_n \\leqslant ${a > 1 ? `\\dfrac{1}{${a}}` : ''}\\displaystyle\\int_0^1 x^n\\,dx = ${a > 1 ? `\\dfrac{1}{${a}(n + 1)}` : '\\dfrac{1}{n + 1}'}$ : c'est $M_n$.\n\n$M_n \\leqslant ${nb(1 / p)}$ équivaut à $${a > 1 ? `${a}(n + 1)` : 'n + 1'} \\geqslant ${nb(p)}$, soit $n \\geqslant ${nb(N - 1)}$. Le plus petit entier est $${nb(N - 1)}$.`
});
};
return tire(tier, { 2: [encadrer, variation], 3: [relation, encadrerSuite], 4: [parParties, majoration] });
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
const fr = G.atelier.fr;
const par = G.atelier.par;
const plus = G.atelier.plus;
const poly = G.atelier.poly;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const ordre = G.atelier.ordre;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const repere = G.atelierFigures.repere;
const polygone = G.atelierFigures.polygone;
const rect = G.atelierFigures.rect;
const bornes = (a, b) => [a, b].map((t) => (String(t) === '1' ? '{{1}}' : String(t).length > 1 ? `{${t}}` : t)).join('^');
const I = (a, b, f, d = 'x') => `\\displaystyle\\int_${bornes(a, b)} ${f}\\,d${d}`;
const E = (k) => `e^{${poly([k, 0])}}`;
const pas = (a, b, n = 40) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n);
const zone = ({ X, Y }, f, a, b, c = C.bleu, g = () => 0) => polygone([...pas(a, b).map((x) => [X(x), Y(f(x))]), ...pas(a, b).reverse().map((x) => [X(x), Y(g(x))])], { fond: c, f: 0.25, w: 0 });
const COUPLE = (ex) => `\n\n*Écrire le couple, par exemple ${ex}.*`;
const fautes = (q, o) => {
const s = q.statement, m = (re) => (s.match(re) || []).slice(1), x = (n, d = 1) => (d < 0 ? o.fraction(-n, -d) : o.fraction(n, d)), N = (String(q.answer).match(/-?\d+(?:[.,]\d+)?/g) || []).map((v) => +v.replace(',', '.'));
const [lo, hi] = m(/\\int_\{(-?\d+)\}\^\{(-?\d+)\}/).map(Number), un = (t) => (t === '' || t === undefined ? 1 : t === '-' ? -1 : +t);
const figure = (s.match(/aria-label="([^"]*)"/) || ['', ''])[1].replace(/−/g, '-'), points = (t) => [...t.matchAll(/\((-?\d+) ; (-?\d+)\)/g)].map((p) => +p[2]);
const trap = (y) => y.slice(1).reduce((t, v, i) => t + (v + y[i]) / 2, 0), somme = (y) => y.reduce((t, v) => t + v, 0);
const lu = (t) => {
let k = 1, f, v = String(t).replace(/[$\s]/g, '').split('=').pop().replace(/e(\^\{?-?\d+\}?)?|\\ln\(\d+\)/g, 'X');
if ((f = v.match(/^(-?)\\d?frac\{(.+)\}\{(\d+)\}$/))) [k, v] = [(f[1] ? -1 : 1) / f[3], f[2]]; else if ((f = v.match(/^(-?\d+)\((.+)\)$/))) [k, v] = [+f[1], f[2]];
const r = [0, 0], reste = v.replace(/([+-]?)(\d*)(X?)/g, (tout, g, n, X) => { if (!n && !X) return tout; r[X ? 0 : 1] += k * (g === '-' ? -1 : 1) * (n || 1); return ''; });
return reste ? [NaN, NaN] : r;
};
const de = (rappel, liste) => {
if (!q.options) return liste;
const cible = (a) => { const v = String(a).replace(/[()]/g, '').split(';').map((t) => { const [n, d = 1] = t.replace(',', '.').split('/').map(Number); return n / d; }); return v.length > 1 ? v : [0, v[0]]; };
return [...liste.flatMap(([l, msg]) => [].concat(l).flatMap((a) => { const [n, p] = cible(a); return q.options.filter((t) => { const [u, v] = lu(t); return Math.abs(u - n) + Math.abs(v - p) < 1e-9; }).map((t) => [t, msg]); })), [/./, rappel]];
};
const SIGNE = 'Regarde le signe devant la nouvelle intégrale : la formule est $\\int u\'v = [uv] - \\int uv\'$.', BAS = 'As-tu oublié la borne du bas ? On calcule $F(b) - F(a)$, et ici $F(a)$ n\'est pas nul.';
switch (q.title) {
case 'Calcul d\'une intégrale par primitive': {
const R = 'Dérive ta primitive pour la contrôler, puis calcule $F(b) - F(a)$ avec des parenthèses.', [c] = m(/\} (-?\d*)x\^2 \\, dx/);
if (c !== undefined) { const k = un(c), b = hi; return de(R, [[x(k * b ** 3), 'La puissance est bonne, mais il manque une division : la dérivée de $x^3$ est $3x^2$.'], [x(k * b * b), 'Tu as remplacé $x$ dans $f(x)$. Il faut d\'abord chercher une primitive de $f$.'], [x(2 * k * b), 'Tu as dérivé $f$. Pour une intégrale, on cherche une primitive : l\'exposant augmente.'], [x(k * b ** 3, 2), 'On divise par le nouvel exposant, celui de $x^3$.']]); }
const [e = ''] = m(/\} \((.*?)\) \\, dx/), [, a, , p] = e.replace(/\s/g, '').match(/^(-?\d*)x(([+-]\d+))?$/) || [], k = un(a), r = +(p || 0), F = (t) => k * t * t / 2 + r * t;
return de(R, [
[x(k * (hi - lo)), 'C\'est $f(b) - f(a)$. Il faut d\'abord chercher une primitive $F$, puis calculer $F(b) - F(a)$.'], [x(2 * F(hi), 2), BAS],
[x(2 * (F(hi) + F(lo)), 2), 'Tu as ajouté les deux valeurs de la primitive. On les soustrait : $F(b) - F(a)$, avec des parenthèses.'],
[x(k * (hi * hi - lo * lo) + r * (hi - lo)), 'Il manque une division : la dérivée de $x^2$ est $2x$, et non $x$.']]);
}
case 'Intégrale par la relation de Chasles': {
const [u, v] = [...s.matchAll(/\\mathrm\{d\}x = (-?\d+)/g)].map((t) => +t[1]), bornes = [...s.matchAll(/\\int_\{(-?\d+)\}\^\{(-?\d+)\}/g)].map((t) => [+t[1], +t[2]]), envers = bornes[2] && bornes[2][0] > bornes[2][1], tout = bornes[1] && bornes[0][0] === bornes[1][0];
return [
[String(u + v), envers ? 'Regarde l\'ordre des bornes demandées : échanger les bornes change le signe.' : 'Tu as ajouté les deux intégrales. Place les bornes sur une droite : l\'une des deux intégrales porte sur tout l\'intervalle.'],
[[String(u - v), String(v - u)], tout ? 'Soustraire est la bonne idée, mais dans l\'autre ordre : pars de l\'intégrale sur tout l\'intervalle, et enlève celle de la partie connue.' : 'Tu as soustrait les deux intégrales données. Place les trois bornes sur une droite : quel intervalle est coupé en deux ?']];
}
case 'Intégrale lue comme une aire sous une ligne brisée': case 'Valeur moyenne lue sur une ligne brisée': {
const y = points(figure), n = y.length - 1, moy = /moyenne/.test(q.title);
return [
...(moy ? [[x(2 * trap(y), 2), 'C\'est l\'intégrale. Pour une valeur moyenne, on la divise encore par la longueur de l\'intervalle.'], [x(somme(y), n + 1), 'Tu as fait la moyenne des ordonnées des points. Entre deux points, la fonction varie : passe par les aires.'], [x(2 * trap(y), 2 * (n + 1)), 'Tu as divisé par le nombre de points. La longueur de l\'intervalle est la différence des bornes.'], [x(y[0] + y[n], 2), 'Tu as fait la moyenne des valeurs aux deux bornes. Il faut tenir compte de toute la courbe.']]
: [[String(somme(y)), 'Tu as additionné les ordonnées des points. L\'intégrale est une aire : découpe le domaine en bandes de largeur $1$.']]),
...(moy ? [] : [[[String(somme(y) - y[n]), String(somme(y) - y[0])], 'Tu as compté des rectangles. Le haut de certaines bandes est oblique : ce sont des trapèzes ou des triangles.']])];
}
case 'Intégrale d\'une fonction en escalier': {
const P = [...figure.matchAll(/= (-?\d+) pour x dans \](-?\d+) ; (-?\d+)\[/g)].map((t) => t.slice(1).map(Number)), l = P.length ? P[P.length - 1][2] - P[0][1] : 0;
return [[String(somme(P.map((t) => t[0]))), 'Tu as additionné les hauteurs. Pour une aire, chaque hauteur se multiplie par la largeur de son rectangle.'], [String(l), 'C\'est la longueur de l\'intervalle. L\'intégrale est l\'aire du domaine colorié.']];
}
case 'Intégrale de l\'exponentielle': {
const [k, a] = [un(m(/\} (-?\d*)e\^\{x\}/)[0]), +m(/\\ln\((\d+)\)/)[0]];
return de('Reprends $F(b) - F(a)$ avec $F = f$ ici, puis simplifie $e^{\\ln(a)}$ et $e^0$.', [
[String(k * a), 'As-tu oublié la borne $0$ ? La primitive n\'y est pas nulle, car $e^0 = 1$.'], [String(k * (a + 1)), 'Les deux valeurs sont calculées, mais tu les as ajoutées : on calcule $F(b) - F(a)$.'],
[String(-k * (a - 1)), 'Tu as calculé $F(a) - F(b)$. La borne du haut vient en premier.'], [String(k * (Math.round(Math.exp(a)) - 1)), `Tu as remplacé la borne $\\ln(${a})$ par $${a}$. Simplifie plutôt $e^{\\ln(${a})}$.`], [String(k * (a - 2)), 'Relis la valeur de $e^0$ : ce n\'est pas $0$, et ce n\'est pas $2$.']]);
}
case 'Valeur moyenne d\'une fonction': {
const [p] = m(/f\(x\) = x\^2( [+-] \d+)?\$/).map((t) => +(t || '0').replace(/ /g, '')), [b] = m(/\[0 ; (\d+)\]/).map(Number);
return de('La valeur moyenne est l\'intégrale divisée par la longueur de l\'intervalle. Contrôle aussi ta primitive de $x^2$.', [
[x(b ** 3 + 3 * p * b, 3), 'C\'est l\'intégrale. Il reste à la diviser par la longueur de l\'intervalle.'], [x(b * b + 2 * p, 2), 'Tu as fait la moyenne de $f(0)$ et de la valeur à l\'autre borne. Cela ne marche que pour une fonction affine.'],
[String(b * b + p), 'Dérive ta primitive : la dérivée de $x^3$ est $3x^2$. As-tu bien divisé par $3$ ?'], [String(p), 'C\'est $f(0)$, une seule valeur de la fonction. La moyenne tient compte de tout l\'intervalle.']]);
}
case 'Intégrale d\'une fonction qui change de signe': {
const y = points(figure), A = y.slice(1).reduce((t, v, i) => t + Math.abs(v + y[i]) / 2, 0);
return [[o.decimal(A, 1), 'C\'est l\'aire totale des domaines coloriés. Dans une intégrale, l\'aire sous l\'axe compte négativement.'], [o.decimal(-trap(y), 1), 'Quels domaines comptent positivement : ceux du dessus de l\'axe, ou ceux du dessous ?'], [String(somme(y)), 'Tu as additionné les ordonnées des points. Calcule plutôt l\'aire de chaque bande.']];
}
case 'Intégrale de $\\frac{1}{x}$': {
const [c, a] = [+m(/frac\{(\d+)\}\{x\}/)[0], hi];
return de('Une primitive de $\\frac{1}{x}$ est $\\ln(x)$, et $\\ln(1) = 0$.', [[x(c, a), 'C\'est la valeur de $f$ à la borne du haut. Une intégrale se calcule avec une **primitive** de $f$.'],
...(q.options ? [[`(${c};${-c})`, 'Relis la valeur de $\\ln(1)$ : ce n\'est pas $1$.'], [x(c * (a * a - 1), 2 * a * a), 'La formule des puissances ne donne pas de primitive de $\\frac{1}{x}$. Quelle fonction a pour dérivée $\\frac{1}{x}$ ?'], [`(${c};0)`, 'Relis la borne du haut : c\'est elle qui remplace $x$ dans $\\ln(x)$.']] : []),
[String(-c), 'La borne du haut vient en premier dans $F(b) - F(a)$.'], [String(c * a), 'Le nombre qui est dans le logarithme y reste : on demande seulement le facteur placé devant.']]);
}
case 'Intégrale d\'une exponentielle': {
const k = un(m(/e\^\{(-?\d*)x\}/)[0]), c = un(m(/\\int_\{0\}\^\{1\} (\d*)e\^/)[0]), P = Math.abs(k), f = `${c > 1 ? c : ''}${E(k)}`, bon = `(${x(c, k)};${x(-c, k)})`, vus = [bon];
return de(`Dérive ta primitive : retrouves-tu $${f}$ ? N'oublie pas la borne $0$, où $e^0 = 1$.`, [
[[`(${c * k};${-c * k})`], 'Tu as multiplié par le coefficient de $x$ : c\'est ce que fait la dérivée. Pour une primitive, on divise.'], [[`(${c};${-c})`, ...(k < -1 ? [`(${-c};${c})`] : [])], `Dérive $${E(k)}$ : un facteur apparaît. Il faut le compenser dans la primitive.`],
...(c > 1 ? [[[`(${x(1, k)};${x(-1, k)})`], `As-tu oublié le nombre $${c}$ placé devant l'exponentielle ?`]] : []),
[[`(${x(c, k)};0)`, `(${x(c, P)};0)`, `(${c};0)`], 'À la borne $0$, la primitive n\'est pas nulle, car $e^0 = 1$.'], [[`(${x(c, k)};${x(c, k)})`, `(${x(c, P)};${x(c, P)})`, `(${c};${c})`], 'On soustrait la valeur à la borne du bas : $F(1) - F(0)$.'], [[`(${x(-c, k)};${x(c, k)})`], 'Contrôle le signe : ta réponse est-elle positive, comme la fonction ?']]
.map(([l, t]) => [l.filter((a) => !vus.includes(a) && vus.push(a)), t]).filter(([l]) => l.length));
}
case 'Trouver l\'erreur : calculer une intégrale':
return [[['1', '2', '3', '4'].filter((v) => v !== String(q.answer)), 'Refais le calcul de cette ligne en partant de la ligne précédente et de l\'énoncé. On demande la **première** ligne fausse.']];
case 'Corriger l\'erreur : calculer une intégrale':
return [[(m(/\*\*Ligne 4\*\* : \$I = (-?\d+)\$/) || []), 'C\'est le résultat du travail proposé, qui contient une erreur. Recalcule $F(b)$, puis $F(a)$, puis leur différence.'], [String(-N[0]), 'La borne du haut vient en premier : on calcule $F(b) - F(a)$.']];
case 'Sens de variation d\'une suite d\'intégrales':
return [[/positive/, 'Une fonction positive donne des intégrales positives. Cela ne dit pas si elles augmentent ou diminuent avec $n$.'], [/conclure/, 'On peut comparer deux intégrales sans les calculer : compare les fonctions, puis utilise la croissance de l\'intégrale.'],
[/car/, `Teste l'inégalité avec une valeur prise entre les bornes, pour $n = 1$ : est-elle vraie ?`]];
case 'Encadrer une intégrale par comparaison': {
const [k, e] = m(/dfrac\{(\d+)\}\{(.*?)\}\$/), [a, b] = m(/\[(\d+) ; (\d+)\]/).map(Number), c = +((e || '').match(/\+ (\d+)/) || [0, 0])[1], D = (t) => (/\^2/.test(e) ? t * t : t) + c, l = b - a;
return [[`(${x(+k, D(b))};${x(+k, D(a))})`, 'Tu as encadré la fonction. Pour encadrer son intégrale, il reste à tenir compte de la longueur de l\'intervalle.'], [`(${x(l * k, D(a))};${x(l * k, D(b))})`, 'Ton premier nombre est plus grand que le second. La fonction est décroissante : où est son minimum ?'], [`(${x(+k, D(a))};${x(+k, D(b))})`, 'Range tes deux nombres, puis pense à la longueur de l\'intervalle.']];
}
case 'Aire entre deux courbes': {
const [a, b] = m(/en \$x = (-?\d+)\$ et \$x = (-?\d+)\$/).map(Number), d = b - a, S = a + b, P = a * b, g = S * (b * b - a * a) / 2 - P * d;
return de('On intègre $g(x) - f(x)$ entre les deux points d\'intersection. Contrôle ta primitive en la dérivant.', [
[x(2 * g, 2), 'C\'est l\'intégrale de $g$ seule. L\'aire entre les courbes est l\'intégrale de $g(x) - f(x)$.'], [x(b ** 3 - a ** 3, 3), 'C\'est l\'intégrale de $f$ seule. L\'aire entre les courbes est l\'intégrale de $g(x) - f(x)$.'],
[x(-(d ** 3), 6), 'Une aire est positive. Quelle courbe est au-dessus de l\'autre ?'], [x(Math.round(2 * g) * 3 + 2 * (b ** 3 - a ** 3), 6), 'Tu as ajouté les deux intégrales. L\'écart entre les courbes est une différence.']]);
}
case 'Aire sous une parabole': {
const [c, d, a, b] = m(/f\(x\) = (-?\d*)x\^2 \+ (\d+)\$ pour \$x \\in \[(-?\d+) ; (\d+)\]/).map(un), F = (t) => c * t ** 3 + 3 * d * t, vus = [x(F(b) - F(a), 3)];
return de('Calcule $F(b) - F(a)$ avec des parenthèses autour de $F(a)$, puis contrôle ta primitive en la dérivant.', [
[x(F(b), 3), 'C\'est la valeur de $F$ à la borne du haut. Que fait-on de la valeur à la borne du bas ?'], [x(F(b) + F(a), 3), 'On calcule une différence, $F(b) - F(a)$. Reprends les signes avec des parenthèses autour de $F(a)$.'],
[String(c * (b ** 3 - a ** 3) + d * (b - a)), 'Contrôle ta primitive de $x^2$ : la dérivée de $x^3$ est $3x^2$.'], [String(d * (b - a)), 'As-tu tenu compte du terme en $x^2$ dans ta primitive ?'], [x(F(a) - F(b), 3), 'Une aire est positive. Quelle borne vient en premier dans le calcul ?'],
[x(2 * (F(b) - F(a)), 3), 'As-tu compté deux fois la même partie ? L\'aire est $F(b) - F(a)$, une seule fois.'], [String(c * (b * b - a * a)), 'Tu as utilisé $f$ au lieu de sa primitive $F$.']].filter(([v]) => !vus.includes(v) && vus.push(v)));
}
case 'Intégrale d\'une fonction trigonométrique': {
const f = /cos/.test(s) ? 'cos' : 'sin';
return [['0', 'Relis les valeurs du cosinus et du sinus aux deux bornes : l\'une des deux n\'est pas nulle, et la différence non plus.'], [String(m(/\} (\d+)\\(?:cos|sin)/)[0]), f === 'sin' ? 'C\'est le nombre placé devant le sinus. Calcule $-\\cos$ aux deux bornes, puis la différence.' : 'C\'est le nombre placé devant le cosinus. Calcule $\\sin$ aux deux bornes, puis la différence.'],
[/^-/.test(q.answer) ? String(q.answer).slice(1) : `-${q.answer}`, f === 'sin' ? 'Contrôle ta primitive : la dérivée du cosinus est $-\\sin$.' : 'Contrôle ta primitive : la dérivée du sinus est le cosinus, sans signe moins.']];
}
case 'Suite d\'intégrales : relation de récurrence': {
const k = +m(/I_\{(\d+)\}\$/)[0] || N[1] - 1;
return [[x(1, k + 2), 'La factorisation donne une puissance de $x$ : c\'est la plus petite des deux qui reste après simplification.'], [x(1, k), `Pour une primitive de $x^{${k}}$, on divise par le **nouvel** exposant.`], ['1', `C'est la valeur de $x^{${k}}$ en $1$. Il faut encore passer par une primitive.`]];
}
case 'Encadrer le terme d\'une suite d\'intégrales': {
const [a, k] = [+m(/\{x \+ (\d+)\}/)[0], +m(/I_\{(\d+)\}/)[0]];
return [[`(${x(1, a + 1)};${x(1, a)})`, `C'est l'encadrement de $\\frac{1}{x + ${a}}$. Il reste à multiplier par $x^{${k}}$, puis à intégrer.`], [`(${x(1, a * (k + 1))};${x(1, (a + 1) * (k + 1))})`, 'Ton premier nombre est plus grand que le second. Passer à l\'inverse change l\'ordre des nombres positifs.'],
[`(${x(1, (a + 1) * k)};${x(1, a * k)})`, `Pour une primitive de $x^{${k}}$, on divise par le **nouvel** exposant.`]];
}
case 'Aire entre deux courbes lue sur un graphique': {
const [f, g] = figure.split('La courbe C_g').map(points), n = f.length - 1, e = f.map((v, i) => v - g[i]), A = (y) => y.slice(1).reduce((t, v, i) => t + Math.abs(v + y[i]) / 2, 0);
return [[String(somme(e)), 'Tu as additionné les écarts en chaque point. Pour une aire, on calcule bande par bande, avec des trapèzes.'], [[o.decimal(somme(e) - e[n], 1), o.decimal(somme(e) - e[0], 1)], 'Tu as compté des rectangles. Quand l\'écart varie, une bande est un trapèze.'],
[o.decimal(trap(f) + trap(g), 1), 'Tu as ajouté les deux intégrales. L\'aire entre les courbes est l\'intégrale de $f(x) - g(x)$.'], [o.decimal(A(f), 1), 'C\'est l\'aire entre une seule courbe et l\'axe. On cherche l\'aire entre les deux courbes.']];
}
case 'Intégration par parties': {
const [k, c] = m(/\((-?\d*)x( [+-] \d+)?\)e/), [al, be] = q.options ? lu(q.answer) : N, L = [];
if (k !== undefined) { const u = un(k), b = +(c || '0').replace(/ /g, ''); L.push([`(${2 * u + b};${-b - u})`, SIGNE], [`(${b};${u})`, 'À la borne $0$, le crochet n\'est pas nul : $e^0 = 1$.'], [`(${b};${-b - u})`, 'Écris des parenthèses autour de la nouvelle intégrale : le signe moins porte sur ses deux termes.'], [`(${u + b};${-b})`, 'C\'est le crochet seul. Il reste à calculer la nouvelle intégrale.']); }
else if (/ln\(x\)/.test(s)) L.push([`(${al};${-be})`, SIGNE], [`(${al};${-al})`, 'Pour la nouvelle intégrale, n\'oublie pas la borne $1$.'], [x(1, al), 'Tu as dérivé le logarithme. Écris plutôt $\\ln(x) = 1 \\times \\ln(x)$, puis intègre par parties.'], [`(${al};0)`, 'C\'est le crochet seul. Il reste à calculer la nouvelle intégrale.']);
else L.push([`(${al + 2};-1)`, SIGNE], [`(${al};-1)`, 'Écris des parenthèses autour de la nouvelle intégrale : le signe moins porte sur ses deux termes.'], [`(${al};0)`, 'Dans la nouvelle intégrale, la borne $0$ compte : $e^0 = 1$.'], [`(${al + 1};0)`, 'C\'est le crochet seul. Il reste à calculer la nouvelle intégrale.']);
return de('Dérive ton choix de primitive, ou reprends la formule $[uv] - \\int uv\'$ terme à terme, avec des parenthèses.', L);
}
case 'Linéarité et relation de Chasles': {
const D = [...s.matchAll(/\\int_\{(-?\d+)\}\^\{(-?\d+)\} [fg]\(x\)\\,dx = (-?\d+)/g)].map((t) => t.slice(1).map(Number)), [A, B] = m(/\} \((-?\d*)f\(x\) ([+-] \d*)g\(x\)\)/).map((t) => un(t.replace(/[+ ]/g, ''))), [p, v, r] = D.map((t) => t[2]), rev = D[1] && D[1][0] > D[1][1];
return de('Commence par $\\int f$ sur tout l\'intervalle, avec les bornes dans le bon ordre. Applique ensuite la linéarité.', [
[String(A * (p + (rev ? v : -v)) + B * r), rev ? 'Regarde les bornes de la deuxième intégrale : elles sont dans l\'ordre inverse.' : 'Les deux intégrales de $f$ se suivent : par la relation de Chasles, on les ajoute.'],
[String(A * p + B * r), 'La première intégrale de $f$ ne couvre pas tout l\'intervalle. Utilise aussi la deuxième.'], [String(A * (p + (rev ? -v : v)) - B * r), 'Vérifie le signe du nombre placé devant $g(x)$.']]);
}
case 'Intégrale d\'une fonction de la forme $u\'u^n$': {
const [k, n] = m(/\} (\d*)x\\left\(x\^2 \+ 1\\right\)\^\{(\d)\}/), [m1, b, n1] = m(/\} \d*\\left\((\d*)x \+ (\d)\\right\)\^\{(\d)\}/), [K, B, H, n2, d] = k !== undefined ? [k / 2, 1, 2, +n, 2] : [1, +b, un(m1) + +b, +n1, un(m1)];
return [[x(K * H ** (n2 + 1), n2 + 1), BAS], [String(K * (H ** (n2 + 1) - B ** (n2 + 1))), 'Il manque une division : la dérivée de $u^{n+1}$ est $(n + 1)u\'u^n$.'], [String(K * (H ** n2 - B ** n2)), 'L\'exposant augmente de $1$ quand on cherche une primitive.'], [x(d * K * (H ** (n2 + 1) - B ** (n2 + 1)), n2 + 1), 'Le facteur $u\'(x)$ disparaît dans la primitive : contrôle en la dérivant.']];
}
case 'Suite d\'intégrales et intégration par parties': {
const [k1] = m(/tel que \$I_\{(\d+)\}/).map(Number), n = String(q.answer).split('/')[1] || 1;
return [[String(q.answer).replace('-', ''), SIGNE], [[String(-k1), String(k1)], 'N\'oublie pas le nombre qui divise la primitive $u(x)$ : il reste dans la nouvelle intégrale.'], [x(-1, +n), 'Quand on dérive la puissance, son exposant passe devant.'], [x(-(k1 - 1) * n * N[0], -k1 * n * n), 'C\'est l\'exposant de départ, celui de la puissance que tu dérives, qui passe devant.']];
}
case 'Majorer une suite d\'intégrales': {
const [a] = m(/\{x \+ (\d+)\}/).map(Number), n = +q.answer, p = a * (n + 1);
return [[String(n + 1), 'Vérifie ton expression de $M_n$ : une primitive de $x^n$ est $\\frac{x^{n+1}}{n+1}$.'], [[String(p - 1), String(p)], `As-tu utilisé la minoration $x + ${a} \\geqslant ${a}$ ? Elle donne un facteur de plus dans $M_n$.`], [String(n - 1), 'Calcule $M_n$ pour cette valeur : l\'inégalité demandée est-elle vraie ?']];
}
case 'Calcul d\'intégrale élémentaire':
return [['$26$', 'Contrôle ta primitive en la dérivant, et n\'oublie pas de soustraire sa valeur en $1$.'], [/16|20/, 'Contrôle ta primitive en la dérivant, puis refais $F(3)$ et $F(1)$ séparément.']];
case 'Primitive de la forme u\' e^u':
return [[/2\(/, 'Dérive $e^{x^2}$ : le facteur $2x$ apparaît déjà. Il n\'y a rien à compenser.'], [/\+/, 'On calcule $F(1) - F(0)$ : les deux valeurs se soustraient.'], [/^\$?e\$?$/, 'La primitive ne s\'annule pas en $0$, car $e^0 = 1$.']];
case 'Intégration par parties (IPP)':
return [[/e/, 'Reprends la formule $[uv] - \\int uv\'$ avec $v(x) = x$. Il faut des parenthèses autour de la nouvelle intégrale.'], [/2/, 'Que vaut $e^0$ ? Reprends la nouvelle intégrale avec ses deux bornes.']];
case 'Valeur moyenne et calcul d\'aire':
return [[/^\$?1\$?$/, 'C\'est l\'intégrale. Pour une valeur moyenne, on divise encore par la longueur de l\'intervalle.'], [/^\$?e - 1/, 'C\'est la longueur de l\'intervalle. Quelle est la formule de la valeur moyenne ?'], [/\{e\}/, 'C\'est la valeur de $f$ en $e$. La moyenne tient compte de tout l\'intervalle.']];
case 'Méthode de Brouncker pour ln 2':
return [[/7\}\{12/, 'Il manque les deux rectangles de l\'étape 3.'], [/./, 'La hauteur d\'un rectangle est la **différence** des deux hauteurs données. Sa largeur est la longueur de sa base.']];
default: return [];
}
};
const parParties = () => {
const sorte = pick(['exp', 'exp', 'cos', 'sin', 'ln', 'ln']), c = rnd(2, 6), cr = (t, a, b) => `\\left[${t}\\right]_${bornes(a, b)}`;
const L = (a, b, uv, s, k, reste) => `$${cr(uv, a, b)} ${s} ${k}${I(a, b, reste)}$`;
if (sorte === 'exp') {
const k = pick([-4, -3, -2, 2, 3, 4]), n = Math.abs(k), b = rnd(1, 4), s = k > 0 ? '-' : '+', z = k > 0 ? '+' : '-', t = k > 0 ? '' : '-', uv = `${t}\\dfrac{x${E(k)}}{${n}}`, q = `\\dfrac{1}{${n}}`;
return { f: `x${E(k)}`, a: 0, b, v: 'x', du: E(k), u: `${t}\\dfrac{${E(k)}}{${n}}`, dv: '1', bon: L(0, b, uv, s, q, E(k)), signe: L(0, b, uv, z, q, E(k)), prim: L(0, b, `${t}${n}x${E(k)}`, s, n, E(k)), der: L(0, b, uv, s, q, `x${E(k)}`) };
}
if (sorte === 'ln') {
const n = rnd(2, 5), b = rnd(2, 6), uv = `\\dfrac{x^${n + 1}\\ln(x)}{${n + 1}}`, q = `\\dfrac{1}{${n + 1}}`, d = n === 2 ? '1' : n === 3 ? 'x' : `x^${n - 2}`;
return { f: `x^${n}\\ln(x)`, a: 1, b, v: '\\ln(x)', du: `x^${n}`, u: `\\dfrac{x^${n + 1}}{${n + 1}}`, dv: '\\dfrac{1}{x}', bon: L(1, b, uv, '-', q, `x^${n}`), signe: L(1, b, uv, '+', q, `x^${n}`), prim: L(1, b, `${n}${n > 2 ? `x^${n - 1}` : 'x'}\\ln(x)`, '-', n, d), der: L(1, b, uv, '-', q, `x^${n + 1}`) };
}
const co = sorte === 'cos', [A, B] = co ? ['\\cos(x)', '\\sin(x)'] : ['\\sin(x)', '\\cos(x)'], b = pick(co ? ['\\pi/3', '\\pi/4'] : ['\\pi/2', '\\pi/3', '\\pi/4']), [t, tz, s, z] = co ? ['', '-', '-', '+'] : ['-', '', '+', '-'];
return { f: `${c}x${A}`, a: 0, b, v: `${c}x`, du: A, u: `${t}${B}`, dv: String(c), bon: L(0, b, `${t}${c}x${B}`, s, c, B), signe: L(0, b, `${t}${c}x${B}`, z, c, B), prim: L(0, b, `${tz}${c}x${B}`, z, c, B), der: L(0, b, `${t}${c}x${B}`, s, c, `x${B}`) };
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_TA7(q, o) {
const lu = (a) => String(a).replace(/[$\s]/g, ''), vus = new Set([lu(q.answer)]);
return fautes(q, o).flatMap(([l, m]) => [].concat(l).filter((a) => !vus.has(lu(a)) && vus.add(lu(a))).map((a) => ({ a, m })));
},
familles_TA7() {
return {
1: [
() => {
const [p, d, h, sg, dr] = cherche(() => [rnd(-3, 4), pick([2, 4]), rnd(1, 2), pick([1, -1]), pick([1, -1])], ([u, v, w, x, y]) => u && u + y * v && Math.abs(u + y * v) <= 4 && !(Math.min(u, u + y * v) === x * w && Math.max(u, u + y * v) === x * (w + v * v / 4)));
const f = (x) => sg * (h + (x - p) ** 2 / 4), [a, b] = [Math.min(p, p + dr * d), Math.max(p, p + dr * d)], bon = `$${sg < 0 ? '-' : ''}${I(a, b, 'f(x)')}$`, s1 = pick(['', '-']), s2 = pick(['', '-']), y = [Math.min(0, f(a), f(b)), Math.max(0, f(a), f(b))];
return qcm({
title: 'Quelle intégrale donne l\'aire coloriée ?', skill: 'Relier une aire et une intégrale, avec le bon signe',
statement: `Voici la courbe d'une fonction $f$. Le domaine colorié est limité par la courbe, l'axe des abscisses et deux droites verticales.${repere({ x: [Math.min(a, 0) - 1, Math.max(b, 0) + 1], y: [y[0] - 1, y[1] + 1], l: 280, pasX: 1, pasY: 1, courbes: [{ f, nom: 'f' }], plus: (o) => zone(o, f, a, b), dit: `Courbe de f, ${sg > 0 ? 'au-dessus' : 'en dessous'} de l'axe des abscisses. Elle passe par les points (${a} ; ${f(a)}) et (${b} ; ${f(b)}). Le domaine entre la courbe et l'axe des abscisses est colorié pour x de ${a} à ${b}.` })}Quelle expression donne son aire, en unités d'aire ?`,
bon, faux: melange([
[`$${sg < 0 ? '' : '-'}${I(a, b, 'f(x)')}$`, 'Cherche le signe de cette expression : une aire est toujours positive. Où est la courbe par rapport à l\'axe ?'],
[`$${s1}${I(f(a), f(b), 'f(x)')}$`, 'Tu as pris pour bornes des valeurs de $f$. Les bornes se lisent sur l\'axe des abscisses.'],
[`$${s2}${I(0, a < 0 && b > 0 ? b : a > 0 ? b : a, 'f(x)')}$`, 'Regarde où commence et où finit le domaine colorié, sur l\'axe des abscisses.']]),
hint1: 'Entre quelles abscisses le domaine est-il colorié ? Est-il au-dessus ou en dessous de l\'axe ?', hint2: `Le domaine va de $x = ${a}$ à $x = ${b}$. Sur cet intervalle, $f$ est ${sg > 0 ? 'positive' : 'négative'}.`,
solution: `Le domaine est compris entre les droites $x = ${a}$ et $x = ${b}$ : ce sont les bornes.\n\n${sg > 0 ? 'La fonction $f$ y est positive : l\'aire est égale à l\'intégrale.' : 'La fonction $f$ y est négative : son intégrale est un nombre négatif. L\'aire est donc l\'**opposé** de l\'intégrale.'}\n\nL'aire est ${bon}.`
});
},
() => {
const [a, d, mu, k] = cherche(() => [rnd(-3, 3, [0]), rnd(2, 5), rnd(2, 6), pick([-1, 1])], ([u, v, w]) => u + v && v !== w && ![u, u + v].includes(v * w) && u + v !== 1 && ![v * w, w * (u + v)].includes(2 * (v + w))), b = a + d, c = k * Math.min(0.9, (mu - 0.5) * 6 / d / d), f = (x) => mu + c * ((x - a - d / 2) ** 2 - d * d / 12);
return exo({
title: 'Du rectangle de même aire à l\'intégrale', skill: 'Interpréter graphiquement une valeur moyenne',
statement: `Voici la courbe d'une fonction $f$ positive sur $[${a} ; ${b}]$. Le rectangle en pointillés a la **même aire** que le domaine colorié.${repere({ x: [Math.min(a, 0) - 0.5, Math.max(b, 0) + 0.5], y: [0, Math.ceil(Math.max(f(a), f(a + d / 2), mu)) + 1], l: 280, pasX: 1, pasY: 1, courbes: [{ f, nom: 'f', de: a, a: b }], plus: (o) => zone(o, f, a, b) + rect(o.X(a), o.Y(mu), o.X(b) - o.X(a), o.Y(0) - o.Y(mu), { fond: 'none', c: C.orange, w: 2.6, d: '7 4' }), dit: `Courbe de f entre ${a} et ${b}, et domaine colorié sous cette courbe. Un rectangle en pointillés a pour base l'intervalle [${a} ; ${b}] et pour hauteur ${mu}.` })}Quelle est la valeur de $${I(a, b, 'f(x)')}$ ?`,
answer: String(mu * d),
hint1: 'L\'intégrale d\'une fonction positive est une aire. Quelle autre figure a la même aire ?', hint2: `Lis la hauteur du rectangle, puis la longueur de sa base, de $${a}$ à $${b}$.`,
solution: `$f$ est positive : son intégrale est l'aire du domaine colorié, donc celle du rectangle.\n\nLe rectangle a pour hauteur $${mu}$ : c'est la valeur moyenne de $f$. Sa base mesure $${b} - ${par(a)} = ${d}$.\n\nDonc $${I(a, b, 'f(x)')} = ${mu} \\times ${d} = ${mu * d}$.`,
fautes: [
{ a: String(mu), m: 'C\'est la hauteur du rectangle, donc la valeur moyenne de $f$. L\'intégrale est une aire.' }, { a: String(d), m: 'C\'est la longueur de la base. Il faut aussi la hauteur pour calculer une aire.' },
{ a: String(mu * b), m: 'Regarde la base du rectangle : elle ne commence pas à $0$.' }, { a: String(2 * (mu + d)), m: 'C\'est le périmètre du rectangle. On cherche une aire.' }]
});
},
() => {
const a = rnd(1, 4), b = a + rnd(2, 4), [deb, f, tot, moy, varie, u] = pick([
['Une cycliste roule. Sa vitesse à l\'instant $t$ est $v(t)$, en km/h, avec $t$ en heures.', 'v', 'La distance parcourue, en km,', 'La vitesse moyenne, en km/h,', 'La variation de la vitesse, en km/h,', 'h'],
['Une pompe remplit un bassin. Son débit à l\'instant $t$ est $d(t)$, en L/min, avec $t$ en minutes.', 'd', 'Le volume d\'eau versé, en L,', 'Le débit moyen, en L/min,', 'La variation du débit, en L/min,', 'min'],
['Des panneaux solaires ont une puissance $p(t)$, en kW, à l\'instant $t$, en heures.', 'p', 'L\'énergie produite, en kWh,', 'La puissance moyenne, en kW,', 'La variation de la puissance, en kW,', 'h'],
['Une tige de bambou pousse. Sa vitesse de croissance est $c(t)$, en cm par jour, avec $t$ en jours.', 'c', 'La hauteur gagnée, en cm,', 'La vitesse moyenne de croissance, en cm par jour,', 'La variation de la vitesse de croissance, en cm par jour,', 'jours'],
['Des visiteurs entrent dans un musée. À l\'instant $t$, en heures, ils arrivent au rythme de $r(t)$ personnes par heure.', 'r', 'Le nombre de visiteurs entrés', 'Le nombre moyen d\'entrées par heure', 'La variation du rythme des entrées, en personnes par heure,', 'h']]);
const moyen = Math.random() < 0.5, entre = `entre $t = ${a}$ et $t = ${b}$`, J = I(a, b, `${f}(t)`, 't'), T = [`${tot} ${entre}.`, `${moy} ${entre}.`];
return qcm({
title: 'Que mesure cette intégrale ?', skill: 'Interpréter une intégrale ou une valeur moyenne dans une situation',
statement: `${deb}\n\nQue représente le nombre $${moyen ? `\\dfrac{1}{${b - a}}` : ''}${J}$ ?`,
bon: T[moyen ? 1 : 0], faux: melange([
moyen ? [T[0], 'Ce total serait donné par l\'intégrale seule. À quoi sert le facteur placé devant ?'] : [T[1], 'Pour une moyenne, on divise l\'intégrale par la durée. Est-ce le cas ici ?'],
[`${varie} ${entre}.`, `Une variation se calcule avec une soustraction : $${f}(${b}) - ${f}(${a})$. Ici, on intègre.`],
[`${moyen ? moy : tot} entre $t = 0$ et $t = ${b}$.`, 'Regarde la borne du bas de l\'intégrale : à quel instant commence-t-on ?']]),
hint1: 'Une intégrale additionne des produits « valeur de la fonction × petite durée ». Quelle grandeur obtient-on ?', hint2: `Regarde les bornes, $${a}$ et $${b}$, puis s'il y a une division par la durée $${b - a}$${u === 'jours' ? ' jours' : ` ${u}`}.`,
solution: `Pendant une très petite durée, la fonction ne change presque pas. Le produit « valeur × durée » donne une petite quantité, et l'intégrale additionne toutes ces quantités de $t = ${a}$ à $t = ${b}$.\n\n${moyen ? `On divise ensuite par la durée, $${b} - ${a} = ${b - a}$ : c'est une **valeur moyenne**, dans la même unité que la fonction.` : 'L\'unité est le produit des deux unités : c\'est une quantité totale.'}\n\n**Réponse :** ${T[moyen ? 1 : 0].charAt(0).toLowerCase()}${T[moyen ? 1 : 0].slice(1)}`
});
},
() => {
const rac = Math.random() < 0.5, [a, k, F, val, va, der] = cherche(() => {
const u = rnd(0, 3), z = rnd(1, 6);
if (rac) { const r = rnd(2, 9), c = r * r - z * z; return [u, z, `\\sqrt{t^2 ${plus(c)}}`, r, null, r * r, c]; }
const p = pick([1, 1, 2, 3]), q = rnd(-5, 5, [0]), r = rnd(-6, 6, [0]), g = (t) => p * t * t + q * t + r; return [u, z, poly([p, q, r], 't'), g(z), g(u), 2 * p * z + q, 1];
}, ([u, z, , v, w, e, c]) => z > u && c > 0 && ![u, z, w, e, 0].includes(v) && (rac || (v - w !== v && w !== 0)));
return exo({
title: 'Dériver une fonction définie par une intégrale', skill: 'Utiliser le théorème fondamental : la dérivée redonne la fonction intégrée',
statement: `Pour $x \\geqslant ${a}$, on pose $F(x) = \\displaystyle\\int_{${a}}^{x} ${rac ? F : `(${F})`}\\,dt$. Quelle est la valeur de $F'(${k})$ ?`,
answer: String(val),
hint1: `Que sait-on de la fonction $x \\mapsto \\displaystyle\\int_{a}^{x} f(t)\\,dt$ par rapport à $f$ ?`, hint2: `Elle est la primitive de $f$ qui s'annule en $${a}$. Ici, $f(t) = ${F}$ : aucune intégrale n'est à calculer.`,
solution: `La fonction $f : t \\mapsto ${F}$ est continue. $F$ est donc la primitive de $f$ qui s'annule en $${a}$, et $F' = f$.\n\nAinsi, $F'(${k}) = f(${k}) = ${rac ? `\\sqrt{${val * val}} = ` : ''}${val}$. La borne $${a}$ n'intervient pas.`,
fautes: [
{ a: '0', m: `C'est la valeur de $F(${a})$. On demande un nombre dérivé.` },
...(rac ? [{ a: String(der), m: 'C\'est le nombre placé sous la racine carrée. Termine le calcul.' }] : [{ a: String(val - va), m: `Tu as calculé $f(${k}) - f(${a})$. Dériver $F$ redonne $f$, sans soustraction.` }, { a: String(der), m: 'Tu as dérivé $f$. C\'est $F$ qu\'on dérive : sa dérivée est $f$ elle-même.' }, { a: String(va), m: `C'est $f(${a})$. En quel nombre demande-t-on la dérivée ?` }])]
});
}
],
2: [
() => {
const e = parParties();
return qcm({
title: 'Appliquer la formule d\'intégration par parties', skill: 'Écrire une intégration par parties avec le bon signe',
statement: `On veut calculer $J = ${I(e.a, e.b, e.f)}$ par parties. On pose $v(x) = ${e.v}$ et $u'(x) = ${e.du}$.\n\nQuelle expression de $J$ obtient-on ?`,
bon: e.bon, faux: melange([
[e.signe, 'Regarde le signe devant la nouvelle intégrale : la formule contient un signe moins, et $u(x)$ a son propre signe.'],
[e.prim, 'Contrôle $u(x)$ : en la dérivant, retrouves-tu $u\'(x)$ ?'],
[e.der, 'Sous la nouvelle intégrale, $v$ doit être remplacée par sa dérivée $v\'$.']]),
hint1: 'Cherche d\'abord $u(x)$, une primitive de $u\'$, et $v\'(x)$. Écris ensuite $\\big[uv\\big] - \\int uv\'$.', hint2: `$v'(x) = ${e.dv}$ et $u(x) = ${e.u}$.`,
solution: `On a $v'(x) = ${e.dv}$ et $u(x) = ${e.u}$. $u$ et $v$ sont dérivables, de dérivées continues.\n\nLa formule $\\displaystyle\\int u'v = \\big[uv\\big] - \\int uv'$ donne, après simplification de $u(x)v'(x)$ :\n\n${e.bon}`
});
},
() => {
const k = rnd(2, 5), n = rnd(2, 5), c = rnd(1, 9), a = rnd(1, 5), b = a + rnd(1, 5);
const [bon, v, pourquoi] = pick([[`x${E(k)}`, 'x', 'exponentielle'], [`x${E(-k)}`, 'x', 'exponentielle'], [`(x + ${c})\\cos(x)`, `x + ${c}`, 'cosinus'], [`(x + ${c})\\sin(x)`, `x + ${c}`, 'sinus'], [`x^${n}\\ln(x)`, '\\ln(x)', 'ln'], [`${k}\\ln(x)`, '\\ln(x)', 'ln']]);
const F = tire([
[`xe^{${k}x^2}`, 'L\'exposant a pour dérivée un nombre fois $x$, et $x$ est en facteur : c\'est la forme $u\'e^u$, à un nombre près.'],
[`\\dfrac{\\ln(x)}{x}`, 'Avec $u(x) = \\ln(x)$, on a $u\'(x) = \\frac{1}{x}$ : c\'est la forme $u\'u$, dont on connaît une primitive.'],
[`\\dfrac{x}{x^2 + ${c}}`, 'Au dénominateur, $u(x)$ a pour dérivée $2x$ : c\'est la forme $\\frac{u\'}{u}$, à un nombre près.'],
[`x(x^2 + ${c})^${n}`, 'La parenthèse a pour dérivée $2x$, et $x$ est en facteur : c\'est la forme $u\'u^n$, à un nombre près.'],
['\\sin(x)\\cos(x)', 'Avec $u(x) = \\sin(x)$, on a $u\'(x) = \\cos(x)$ : c\'est la forme $u\'u$.'],
[`\\dfrac{e^x}{e^x + ${c}}`, 'Le numérateur est la dérivée du dénominateur : c\'est la forme $\\frac{u\'}{u}$.']], 3);
return qcm({
title: 'Reconnaître l\'intégrale à calculer par parties', skill: 'Choisir entre une forme composée et une intégration par parties',
statement: `Voici quatre intégrales entre $${a}$ et $${b}$. Trois d'entre elles se calculent directement, avec une primitive d'une forme composée. La quatrième demande une intégration par parties.\n\nQuelle est cette quatrième intégrale ?`,
bon: `$${I(a, b, bon)}$`, faux: F.map(([t, m]) => [`$${I(a, b, t)}$`, m]),
hint1: 'Dans chaque intégrale, cherche une expression $u(x)$ dont la dérivée est en facteur, à un nombre près.', hint2: 'Les formes à repérer sont $u\'e^u$, $u\'u^n$ et $\\dfrac{u\'}{u}$. Une seule intégrale n\'a aucune de ces formes.',
solution: `Les trois autres sont des formes composées : ${F.map(([t]) => `$${t}$`).join(', ')}. Dans chacune, la dérivée de $u$ est en facteur, à un nombre près.\n\nPour $${bon}$, ce n'est pas le cas. On intègre par parties en dérivant $v(x) = ${v}$ : ${pourquoi === 'ln' ? 'le logarithme disparaît.' : `il ne reste que l${pourquoi === 'exponentielle' ? '\'exponentielle' : `e ${pourquoi === 'cosinus' ? 'sinus' : 'cosinus'}`} à intégrer.`}`
});
},
() => {
const n = rnd(3, 4), a = rnd(-2, 3), c = rnd(1, 3), s = pick([1, -1]), bombe = Math.random() < 0.5, M = n * (n + 1) / 2, t = (k) => k * (k + 1) / 2, b = a + n;
const g = (k) => c + (bombe ? M - t(n - k) : t(k)), f = (x) => g(s > 0 ? x - a : b - x), Y = Array.from({ length: n + 1 }, (_, i) => f(a + i)), S = Y.reduce((p, q) => p + q, 0), mi = Math.min(...Y), ma = Math.max(...Y), sens = s > 0 ? 'croissante' : 'décroissante', inf = s > 0 ? Y.slice(0, -1) : Y.slice(1), sup = s > 0 ? Y.slice(1) : Y.slice(0, -1);
return exo({
title: 'Encadrer une intégrale avec des rectangles', skill: 'Encadrer une aire par la méthode des rectangles',
statement: `La fonction $f$ est ${sens} sur $[${a} ; ${b}]$. Aux abscisses entières, elle prend des valeurs entières.${repere({ x: [Math.min(a, 0) - 0.3, Math.max(b, 0) + 0.3], y: [0, ma + 1], l: 280, pasX: 1, pasY: 1, courbes: [{ f, de: a, a: b }], points: Y.map((y, i) => [a + i, y]), dit: `Courbe ${sens} de f, qui passe par les points ${Y.map((y, i) => `(${a + i} ; ${y})`).join(', ')}.` })}On découpe $[${a} ; ${b}]$ en $${n}$ bandes de largeur $1$. Dans chaque bande, on trace le plus grand rectangle placé sous la courbe, puis le plus petit rectangle qui contient le domaine sous la courbe.\n\nQuel encadrement $m \\leqslant ${I(a, b, 'f(x)')} \\leqslant M$ obtient-on ?${COUPLE('(9 ; 14)').replace('le couple', 'le couple (m ; M)')}`,
answer: `(${S - ma};${S - mi})`,
hint1: 'Dans une bande, la hauteur du rectangle est la valeur de $f$ à gauche ou à droite. Laquelle reste sous la courbe ?', hint2: `$f$ est ${sens} : sous la courbe, la hauteur est la valeur de $f$ à ${s > 0 ? 'gauche' : 'droite'} de chaque bande.`,
solution: `Chaque rectangle a pour largeur $1$ : son aire est égale à sa hauteur.\n\n$f$ est ${sens} :\n\n- sous la courbe, on prend les valeurs à ${s > 0 ? 'gauche' : 'droite'} : $m = ${inf.join(' + ')} = ${S - ma}$ ;\n- au-dessus, on prend les valeurs à ${s > 0 ? 'droite' : 'gauche'} : $M = ${sup.join(' + ')} = ${S - mi}$.\n\nDonc $${S - ma} \\leqslant ${I(a, b, 'f(x)')} \\leqslant ${S - mi}$.`,
fautes: [
{ a: `(${S - mi};${S - ma})`, m: 'Ton premier nombre est plus grand que le second. Les rectangles sous la courbe donnent la plus petite somme.' },
{ a: `(${n * mi};${n * ma})`, m: 'Tu as utilisé un seul grand rectangle pour tout l\'intervalle. Ici, chaque bande a sa propre hauteur.' },
{ a: [`(${S - ma};${S})`, `(${S};${S - mi})`, `(${S - mi};${S})`, `(${S};${S - ma})`], m: `Combien y a-t-il de rectangles ? Avec $${n}$ bandes, on additionne $${n}$ hauteurs, et non une par point.` }]
});
},
() => {
const a = rnd(-4, 2), d = rnd(2, 5), b = a + d, k = rnd(2, 6), J = (t, u = a, v = b) => `$\\int_${bornes(u, v)} ${t}\\,dx$`, S = `sur $[${a} ; ${b}]$`, e = (t) => t.replace(/\$/g, '');
const v = tire([
{ t: `Si $f \\leqslant 0$ ${S}, alors ${J('f(x)')} est négative ou nulle.`, p: 'C\'est la positivité appliquée à $-f$ : les bornes sont dans l\'ordre croissant.' },
{ t: `$${e(J('(f(x) + ' + k + ')'))} = ${e(J('f(x)'))} + ${k * d}$.`, p: `L'intégrale de la constante $${k}$ est l'aire d'un rectangle : $${k} \\times ${d} = ${k * d}$.` },
{ t: `$${e(J('f(x)', b, a))} = -${e(J('f(x)'))}$.`, p: 'Échanger les bornes change le signe.' },
{ t: `$${e(J(`${k}f(x)`))} = ${k}${e(J('f(x)'))}$.`, p: 'C\'est la linéarité : un facteur constant sort de l\'intégrale.' },
{ t: `Si $f \\leqslant g$ ${S}, alors $${e(J('f(x)'))} \\leqslant ${e(J('g(x)'))}$.`, p: 'C\'est la croissance de l\'intégrale : les bornes sont dans l\'ordre croissant.' },
{ t: `Si $f \\geqslant ${k}$ ${S}, alors la valeur moyenne de $f$ ${S} est supérieure ou égale à $${k}$.`, p: `$${e(J('f(x)'))} \\geqslant ${k * d}$, et on divise par la longueur $${d}$.` }], rnd(1, 3)).map((t) => ({ ...t, v: true }));
const f = tire([
{ t: `Si ${J('f(x)')} est positive, alors $f \\geqslant 0$ ${S}.`, p: 'La fonction $f$ peut être négative sur une partie de l\'intervalle, si l\'aire au-dessus de l\'axe l\'emporte.' },
{ t: `$${e(J('(g(x) + ' + k + ')'))} = ${e(J('g(x)'))} + ${k}$.`, p: `L'intégrale de la constante $${k}$ vaut $${k} \\times ${d} = ${k * d}$, et non $${k}$.` },
{ t: `$${e(J('f(x)g(x)'))} = ${e(J('f(x)'))} \\times ${e(J('g(x)'))}$.`, p: `Pour $f = g = 1$, on aurait $${d} = ${d} \\times ${d}$.` },
{ t: `La valeur moyenne de $g$ ${S} est $\\dfrac{g(${a}) + g(${b})}{2}$.`, p: 'La moyenne tient compte de toutes les valeurs, et non des deux bornes seulement.' },
{ t: `Si ${J('g(x)')} vaut $0$, alors $g$ est nulle ${S}.`, p: 'Les aires au-dessus et en dessous de l\'axe peuvent se compenser.' },
{ t: `L'aire entre la courbe de $f$ et l'axe des abscisses, ${S}, est ${J('f(x)')}.`, p: 'Si $f$ prend des valeurs négatives, l\'intégrale les compte négativement, alors qu\'une aire est positive.' }], 5 - v.length).map((t) => ({ ...t, v: false }));
return multi({
titre: 'Intégrale, aire, moyenne : juger des affirmations', competence: 'Connaître les propriétés de l\'intégrale et leurs limites', sujet: 'Soient $f$ et $g$ deux fonctions continues sur $\\mathbb{R}$. On juge chaque affirmation.',
question: 'Quelles affirmations sont vraies pour toutes les fonctions $f$ et $g$ ?', propositions: [...v, ...f],
indice: 'Pour réfuter une affirmation, un seul exemple suffit : essaie une fonction constante, puis une fonction qui change de signe.', indice2: 'Distingue une propriété et sa réciproque : « si $f$ est positive, alors l\'intégrale est positive » ne se lit pas dans l\'autre sens.'
});
}
],
3: [
() => {
const prim = (k, u, w) => (x) => k * (x ** 3 - 3 * (u + w) / 2 * x * x + 3 * u * w * x);
const [p, q, a, b, s] = cherche(() => { const u = rnd(-3, 2), w = u + pick([2, 4]); return [u, w, rnd(u, w - 1), w + rnd(1, 2), pick([1, -1])]; }, ([u, w, t, y, k]) => { const g = prim(k, u, w), m = g(w) - g(t), n = g(y) - g(w), z = Math.abs; return u + w && u * w && y <= 6 && new Set([m + n, -m - n, z(m), z(n)]).size === 4; });
const F = prim(s, p, q), f = poly([3 * s, -3 * s * (p + q), 3 * s * p * q]), u = F(q) - F(a), v = F(b) - F(q), A = Math.abs(u) + Math.abs(v), fac = (r) => `(x ${plus(-r)})`;
return exo({
title: 'Aire quand la fonction change de signe', skill: 'Découper une aire selon le signe de la fonction',
statement: `Soit $f(x) = ${f}$. Calculer l'**aire**, en unités d'aire, du domaine compris entre la courbe de $f$, l'axe des abscisses et les droites d'équations $x = ${a}$ et $x = ${b}$.`,
answer: String(A),
hint1: `Étudie d'abord le signe de $f(x)$ sur $[${a} ; ${b}]$ : la courbe traverse-t-elle l'axe ?`, hint2: `$f(x) = ${3 * s}${fac(p)}${fac(q)}$ change de signe en $${q}$. Calcule deux intégrales : de $${a}$ à $${q}$, puis de $${q}$ à $${b}$.`,
solution: `**Signe.** On factorise : $f(x) = ${3 * s}${fac(p)}${fac(q)}$. Sur $[${a} ; ${b}]$, $f$ est ${s > 0 ? 'négative puis positive' : 'positive puis négative'}, et change de signe en $${q}$.\n\n**Deux intégrales.** Une primitive est $F(x) = ${poly([s, -3 * s * (p + q) / 2, 3 * s * p * q, 0])}$.\n\n- $${I(a, q, 'f(x)')} = F(${q}) - F(${a}) = ${F(q)} - ${par(F(a))} = ${u}$ ;\n- $${I(q, b, 'f(x)')} = F(${b}) - F(${q}) = ${F(b)} - ${par(F(q))} = ${v}$.\n\n**Aire.** On additionne les deux aires, qui sont positives : $${Math.abs(u)} + ${Math.abs(v)} = ${A}$ unités d'aire.`,
fautes: [
{ a: String(u + v), m: `C'est l'intégrale de $${a}$ à $${b}$ : la partie sous l'axe y compte négativement. Pour une aire, il faut découper.` }, { a: String(-u - v), m: 'Changer le signe de l\'intégrale totale ne suffit pas : une seule partie du domaine est sous l\'axe.' },
{ a: [String(Math.abs(u)), String(Math.abs(v))], m: 'C\'est l\'aire d\'une seule partie du domaine, d\'un côté de l\'axe.' }, ...[Math.abs(F(a)) + Math.abs(F(b))].filter((t) => ![A, u + v, -u - v, Math.abs(u), Math.abs(v)].includes(t)).map((t) => ({ a: String(t), m: 'Calcule chaque intégrale comme une différence $F(b) - F(a)$, en passant par la valeur où $f$ s\'annule.' }))]
});
},
() => {
const reel = Math.random() < 0.5, [a, b, c] = cherche(() => [reel ? 0 : rnd(-1, 3), rnd(3, 10), rnd(1, 9)], ([u, v, w]) => { const V = v * v + w * v - u * u - w * u; return v > u + 1 && 2 * v !== V && V !== 2 * v + w && (!reel || V >= 30) && v + w !== v * 2; }), V = b * b + c * b - a * a - c * a, K = a * a + c * a, f = poly([2, c], reel ? 't' : 'x'), z = reel ? 'T' : 'b';
return exo({
title: 'Retrouver une borne à partir de l\'intégrale', skill: 'Traduire une condition sur une intégrale par une équation',
statement: reel ? `Une pompe démarre. Pendant les $15$ premières minutes, son débit au bout de $t$ minutes est $d(t) = ${f}$, en litres par minute.\n\nAu bout de combien de minutes a-t-elle versé $${V}$ litres ?` : `Trouver le réel $b$, plus grand que $${a}$, tel que $${I(a, 'b', `(${f})`)} = ${V}$.`,
answer: String(b),
hint1: reel ? 'Le volume versé entre l\'instant $0$ et l\'instant $T$ est l\'intégrale du débit. Exprime-le en fonction de $T$.' : 'Calcule d\'abord l\'intégrale en fonction de $b$, avec une primitive.', hint2: `On obtient $${z}^2 + ${c === 1 ? '' : c}${z}${K ? ` ${plus(-K)}` : ''} = ${V}$ : c'est une équation du second degré.`,
solution: `${reel ? 'Au bout de $T$ minutes, le volume versé est l\'intégrale du débit' : 'On calcule l\'intégrale en fonction de $b$'} :\n\n$$${reel ? `\\int_0^T (${f})\\,dt = \\left[t^2 + ${c === 1 ? '' : c}t\\right]_0^T = T^2 + ${c === 1 ? '' : c}T` : `\\int_{${a}}^b (${f})\\,dx = b^2 + ${c === 1 ? '' : c}b${K ? ` ${plus(-K)}` : ''}`}$$\n\nOn résout $${poly([1, c, -V - K], z)} = 0$. Le discriminant est $${c * c + 4 * (V + K)} = ${2 * b + c}^2$, et les solutions sont $${b}$ et $${-b - c}$.\n\n${reel ? `Une durée est positive : la pompe a versé $${V}$ litres au bout de $${b}$ minutes.` : `On cherche $b$ plus grand que $${a}$ : $b = ${b}$.`}`,
fautes: [
{ a: rep(V - c, 2), m: reel ? 'Tu as cherché quand le **débit** atteint ce nombre. Le volume est l\'intégrale du débit.' : 'Tu as résolu $f(b)$ égal au nombre donné. C\'est l\'intégrale qui doit valoir ce nombre.' }, { a: String(-b - c), m: reel ? 'Une durée ne peut pas être négative. L\'équation a deux solutions.' : `Cette valeur est-elle plus grande que $${a}$ ? L'équation a deux solutions.` },
{ a: rep(V, c), m: reel ? 'Tu as gardé le débit du départ. Or le débit augmente avec le temps.' : 'As-tu oublié le terme en $2x$ dans la primitive ?' }]
});
},
() => {
const [a, n, h, c, t, w] = cherche(() => [rnd(0, 2), rnd(3, 4), pick([0.5, 0.5, 2]), rnd(1, 9), pick([0, 1, 0.5]), pick([1, 1, -1])], ([, , e, , m]) => m !== 0.5 || e === 2), b = a + n * h, K = w > 0 ? c : Math.ceil(b * b) + c, f = (x) => K + w * x * x;
const X = pas(0, n - 1, n - 1).map((k) => a + (k + t) * h), Y = X.map(f), S = Y.reduce((p, q) => p + q, 0), autre = pas(0, n - 1, n - 1).reduce((p, k) => p + f(a + (k + (t === 1 ? 0 : 1)) * h), 0) * h, arg = `a + ${t ? `(k + ${t === 1 ? 1 : '0.5'})` : 'k'}*h`;
return exo({
title: 'Prévoir ce qu\'affiche un programme de rectangles', skill: 'Lire un programme Python de calcul approché',
statement: `Que vaut le nombre affiché par ce programme ?${programme(['def f(x):', `    return ${w > 0 ? `x**2 + ${K}` : `${K} - x**2`}`, '', `a, b, n = ${a}, ${b}, ${n}`, 'h = (b - a) / n', 's = 0', 'for k in range(n):', `    s = s + f(${arg}) * h`, 'print(s)'], 'python')}*Écrire la valeur exacte, sans arrondir.*`,
answer: rep(S * h),
hint1: 'Calcule $h$, puis écris les valeurs prises par $k$ : combien y en a-t-il ? À chaque tour, on ajoute l\'aire d\'un rectangle.', hint2: `$h = ${nb(h)}$ et $k$ va de $0$ à $${n - 1}$. Au premier tour, on calcule $f(${nb(X[0])}) \\times ${nb(h)}$.`,
solution: `La largeur d'un rectangle est $h = \\dfrac{${nb(b)} - ${a}}{${n}} = ${nb(h)}$. La boucle fait $${n}$ tours, pour $k$ de $0$ à $${n - 1}$.\n\nLes hauteurs sont :\n\n${X.map((x, i) => `- $f(${nb(x)}) = ${nb(Y[i])}$`).join('\n')}\n\nLeur somme est $${nb(S)}$. Le programme affiche $${nb(S)} \\times ${nb(h)} = ${nb(S * h)}$, valeur approchée de $${I(a, nb(b), 'f(x)')}$.`,
fautes: [
{ a: rep(S), m: 'Tu as additionné les hauteurs. Chaque hauteur est multipliée par la largeur $h$.' }, { a: rep(Math.round(autre * 1e6) / 1e6), m: `Regarde où $f$ est calculée : la formule placée entre parenthèses dit si c'est à gauche, au milieu ou à droite de chaque bande.` },
{ a: rep((S + f(a + (n + t) * h)) * h), m: `\`range(${n})\` donne $${n}$ valeurs de $k$, à partir de $0$. Tu as fait un tour de trop.` }, { a: rep(Y[n - 1] * h), m: 'C\'est le dernier rectangle seulement. La variable `s` additionne tous les rectangles.' }]
});
},
() => {
const [n, k] = cherche(() => [rnd(2, 5), rnd(3, 9)], ([u, v]) => { const g = v * (u - 1) / 10 / (u + 1); return g >= 0.15 && g <= 0.55 && g !== 0.5 && Math.abs(g - 1 / 3) > 1e-9; }), a = k / 10, d = nb(a), r = nb((10 - k) / 10), L = (x) => a * x ** n + (1 - a) * x, num = k * (n - 1), den = 10 * (n + 1);
return exo({
title: 'Courbe de Lorenz et indice de Gini', skill: 'Calculer une aire entre deux courbes dans une situation économique',
statement: `Dans un pays, $L(x)$ est la part du revenu total que reçoit la part $x$ la plus pauvre de la population. Par exemple, $L(0{,}5)$ est la part que reçoit la moitié la plus pauvre. Si tous les revenus étaient égaux, on aurait $L(x) = x$.${repere({ x: [0, 1], y: [0, 1], l: 230, norme: true, pasX: 0.2, pasY: 0.2, courbes: [{ f: (x) => x, c: C.orange }, { f: L, nom: 'L' }], plus: (o) => zone(o, (x) => x, 0, 1, C.bleu, L), dit: 'Segment de la droite d\'équation y = x et courbe de L, située en dessous, entre 0 et 1. Les deux se rejoignent aux points (0 ; 0) et (1 ; 1). Le domaine compris entre les deux est colorié.' })}L'**indice de Gini** mesure les inégalités : c'est le **double** de l'aire coloriée. Ici, $L(x) = ${d}x^${n} + ${r}x$.\n\nQuel est l'indice de Gini de ce pays ?\n\n*Écrire un nombre décimal exact ou une fraction irréductible.*`,
answer: rep(num, den),
hint1: 'L\'aire coloriée est comprise entre deux courbes : laquelle est au-dessus ?', hint2: `L'aire est l'intégrale de $x - L(x)$ de $0$ à $1$, avec $x - L(x) = ${d}x - ${d}x^${n}$. N'oublie pas de la doubler.`,
solution: `La droite est au-dessus de la courbe. L'écart est $x - L(x) = ${d}x - ${d}x^${n}$.\n\nL'aire coloriée est :\n\n$$\\int_0^{{1}} (${d}x - ${d}x^${n})\\,dx = ${d} \\times \\left(\\frac{1}{2} - \\frac{1}{${n + 1}}\\right) = ${fr(num, 2 * den)}$$\n\nL'indice de Gini est le double : $${fr(num, den)}$. Il vaut $0$ si tous les revenus sont égaux, et se rapproche de $1$ quand les inégalités sont très fortes.`,
fautes: [
{ a: rep(num, 2 * den), m: 'C\'est l\'aire coloriée. Relis la définition de l\'indice de Gini.' }, { a: rep(den - num, 2 * den), m: 'C\'est l\'aire sous la courbe de $L$. On cherche l\'aire comprise entre la droite et la courbe.' },
{ a: rep(den - num, den), m: 'Tu as doublé l\'aire sous la courbe de $L$. L\'aire coloriée est entre la droite et la courbe.' }, { a: rep(-num, den), m: 'Une aire est positive : quelle courbe est au-dessus de l\'autre ?' }]
});
}
],
4: [
() => {
const [b, c] = cherche(() => [rnd(-5, 5), rnd(-5, 6)], ([u, v]) => u && v + 1 && u - v - 2 && v - 3 && u + v + 2), P = poly([1, b, c]), al = c + 1, be = b - c - 2, K = 2 - b, D = poly([2, b]);
return exo({
title: 'Intégrer deux fois par parties', skill: 'Enchaîner deux intégrations par parties',
statement: `Calculer $J = ${I(0, 1, `(${P})e^x`)}$. On écrit le résultat sous la forme $J = \\alpha e + \\beta$, avec $\\alpha$ et $\\beta$ entiers.${COUPLE('(4 ; -9)').replace('le couple', 'le couple (α ; β)')}`,
answer: `(${al};${be})`,
hint1: 'Dérive le polynôme et garde l\'exponentielle. Que devient le degré du polynôme après une première intégration par parties ?', hint2: `Une première fois : $J = \\left[(${P})e^x\\right]_0^{{1}} - ${I(0, 1, `(${D})e^x`)}$. Recommence avec cette nouvelle intégrale.`,
solution: `**Première fois.** On pose $v(x) = ${P}$ et $u'(x) = e^x$. Alors $v'(x) = ${D}$ et $u(x) = e^x$.\n\nLe crochet $\\left[(${P})e^x\\right]_0^{{1}}$ vaut $${poly([1 + b + c, -c], 'e')}$. Donc $J = ${poly([1 + b + c, -c], 'e')} - K$, avec $K = ${I(0, 1, `(${D})e^x`)}$.\n\n**Deuxième fois.** On pose $v(x) = ${D}$, donc $v'(x) = 2$ :\n\n$$\\begin{aligned} K &= \\left[(${D})e^x\\right]_0^{{1}} - \\int_0^{{1}} 2e^x\\,dx \\\\ &= ${poly([2 + b, -b], 'e')} - 2(e - 1) \\\\ &= ${poly([b, K], 'e') || 0} \\end{aligned}$$\n\n**Conclusion.** $J = ${poly([1 + b + c, -c], 'e')} - ${b > 0 && !K ? poly([b, 0], 'e') : `(${poly([b, K], 'e')})`} = ${poly([al, be], 'e')}$.`,
fautes: [
{ a: `(${c - 3};${b - c + 2})`, m: 'La dernière intégrale se retrouve avec le mauvais signe. Écris des parenthèses autour de la deuxième intégration par parties.' }, { a: `(${2 * b + c + 5};${-c - b - 2})`, m: 'Vérifie les signes : la formule contient un signe moins devant la nouvelle intégrale, à chaque fois.' },
{ a: `(${al};0)`, m: 'La borne $0$ compte : $e^0 = 1$, et le polynôme n\'y est pas forcément nul.' }, { a: `(${1 + b + c};${-c})`, m: 'C\'est le premier crochet seul. Il reste une intégrale à calculer.' }, { a: `(${b};${K})`, m: 'C\'est la valeur de la deuxième intégrale. Il faut encore la retrancher du premier crochet.' }]
});
},
() => {
const inv = Math.random() < 0.5, [a, b, c] = pick(inv ? [[4, 9, 6], [8, 18, 12], [9, 16, 12], [9, 25, 15], [2, 18, 6], [1, 9, 3], [3, 27, 9], [4, 25, 10], [1, 16, 4], [1, 25, 5], [12, 27, 18]] : [[1, 7, 5], [7, 17, 13], [2, 14, 10], [7, 23, 17], [3, 21, 15], [4, 28, 20], [17, 31, 25]]), k = inv ? a * rnd(2, 5) : pick([2, 4, 6]);
const f = inv ? (x) => k / x : (x) => k * x, tex = inv ? `\\dfrac{${k}}{x}` : `${k}x`, ma = inv ? k / a : k * b, py = [1, 2, 5, 10, 20, 50].find((p) => ma / p <= 7) || 50, px = b > 20 ? 5 : b > 9 ? 2 : 1;
return exo({
title: 'Partager une aire en deux', skill: 'Traduire une égalité d\'aires par une équation',
statement: `Soit $f(x) = ${tex}$ sur $[${a} ; ${b}]$. Une droite verticale, d'équation $x = c$, partage le domaine colorié en deux parties de **même aire**.${repere({ x: [0, b * 1.08], y: [0, ma * 1.12], l: 280, pasX: px, pasY: py, courbes: [{ f, de: a, a: b, nom: 'f' }], plus: (o) => zone(o, f, a, b), dit: `Courbe ${inv ? 'décroissante' : ''} de f entre les abscisses ${a} et ${b}. Le domaine colorié est compris entre la courbe, l'axe des abscisses et les droites x = ${a} et x = ${b}.`.replace('Courbe  de', 'Segment de droite, courbe de') })}Quelle est la valeur de $c$ ?`,
answer: String(c),
hint1: `Exprime en fonction de $c$ l'aire de la partie gauche, de $${a}$ à $c$. Fais de même pour la partie droite.`, hint2: inv ? `L'égalité des aires donne $\\ln(c) - \\ln(${a}) = \\ln(${b}) - \\ln(c)$.` : `L'égalité des aires donne $c^2 - ${a * a} = ${b * b} - c^2$.`,
solution: `$f$ est positive : chaque aire est une intégrale. Une primitive de $f$ est $F(x) = ${inv ? `${k}\\ln(x)` : `${k === 2 ? '' : k / 2}x^2`}$.\n\nOn veut $F(c) - F(${a}) = F(${b}) - F(c)$, c'est-à-dire $2F(c) = F(${a}) + F(${b})$. ${inv ? `On divise par $${k}$ :\n\n$$2\\ln(c) = \\ln(${a}) + \\ln(${b}) = \\ln(${a * b})$$\n\nDonc $\\ln(c^2) = \\ln(${a * b})$, puis $c^2 = ${a * b}$.` : `On divise par $${k / 2 === 1 ? 1 : k / 2}$ :\n\n$$2c^2 = ${a * a} + ${b * b} = ${a * a + b * b}$$\n\nDonc $c^2 = ${c * c}$.`.replace('On divise par $1$ :', 'Cela donne :')} Comme $c$ est positif, $c = ${c}$.\n\nCe n'est pas le milieu de $[${a} ; ${b}]$ : ${inv ? 'la courbe est plus haute à gauche, donc la partie gauche est plus étroite' : 'la courbe est plus haute à droite, donc la partie droite est plus étroite'}.`,
fautes: [
{ a: rep(a + b, 2), m: 'C\'est le milieu de l\'intervalle. Les deux parties ont alors la même largeur, mais pas la même hauteur.' }, { a: String(c * c), m: 'C\'est la valeur de $c^2$. Il reste une étape.' },
{ a: rep(b - a, 2), m: 'C\'est la moitié de la largeur du domaine. Il faut comparer des aires.' }]
});
},
() => {
const [p, d, e] = cherche(() => [rnd(-3, 2), rnd(2, 4), rnd(1, 2)], ([u, v, w]) => v ** 3 !== 2 * w ** 3 + 3 * v * w * w && u + v + w <= 5), q = p + d, b = q + e, g = poly([p + q, -p * q]) || '0', n1 = d ** 3, n2 = 2 * e ** 3 + 3 * d * e * e, h = poly([-1, p + q, -p * q]);
return exo({
title: 'Aire entre deux courbes qui se croisent', skill: 'Étudier la position de deux courbes avant de calculer une aire',
statement: `Soient $f(x) = x^2$ et $g(x) = ${g}$. Calculer l'aire, en unités d'aire, du domaine compris entre les deux courbes et les droites d'équations $x = ${p}$ et $x = ${b}$.\n\n*Écrire un entier ou une fraction irréductible.*`,
answer: rep(n1 + n2, 6),
hint1: 'Cherche d\'abord les abscisses où les courbes se croisent. La même courbe est-elle toujours au-dessus ?', hint2: `$g(x) - f(x) = ${h}$ s'annule en $${p}$ et en $${q}$. Sépare le calcul en $${q}$.`,
solution: `**Position.** $g(x) - f(x) = ${h} = -(x ${plus(-p)})(x ${plus(-q)})$. Sur $[${p} ; ${q}]$, $g$ est au-dessus. Sur $[${q} ; ${b}]$, $f$ est au-dessus.\n\n**Primitive.** Une primitive de $g - f$ est $H(x) = ${poly([fr(-1, 3), fr(p + q, 2), -p * q, 0])}$.\n\n**Deux aires.**\n\n- De $${p}$ à $${q}$ : $H(${q}) - H(${p}) = ${fr(n1, 6)}$.\n- De $${q}$ à $${b}$ : $-(H(${b}) - H(${q})) = ${fr(n2, 6)}$.\n\n**Total.** L'aire est $${fr(n1, 6)} + ${fr(n2, 6)} = ${fr(n1 + n2, 6)}$ unités d'aire.`.replace(/\(x [+-] 0\)/g, 'x'),
fautes: [
{ a: [rep(n1 - n2, 6), rep(n2 - n1, 6)], m: 'Tu as intégré la différence des deux fonctions d\'un seul coup. Une des parties compte alors négativement.' }, { a: rep(n1, 6), m: `C'est l'aire de $${p}$ à $${q}$ seulement. Le domaine continue jusqu'à $${b}$.` },
{ a: rep(n2, 6), m: `C'est l'aire de $${q}$ à $${b}$ seulement. Le domaine commence en $${p}$.` }]
});
},
() => {
const cas = rnd(1, 3), cr = Math.random() < 0.5, k = rnd(2, 9), [x1, x2] = cr ? ['f(x)', 'f(x + h)'] : ['f(x + h)', 'f(x)'], D = 'F(x + h) - F(x)', q = `\\int_0^{{1}} \\frac{x^n}{x + ${k}}\\,dx`;
const [sujet, etapes, retenir, indice] = cas === 1 ? [
`La fonction $f$ est continue, positive et **${cr ? 'croissante' : 'décroissante'}** sur $[a ; b]$. On note $F(x)$ l'aire sous sa courbe entre $a$ et $x$. On veut montrer que $F' = f$. On traite ici $h > 0$, et le cas $h < 0$ est analogue.`,
[`L'aire sous la courbe entre $x$ et $x + h$ est égale à $${D}$.`, `$f$ est ${cr ? 'croissante' : 'décroissante'}, donc cette aire est comprise entre celles de deux rectangles de largeur $h$ : $h${x1} \\leqslant ${D} \\leqslant h${x2}$.`, `On divise chaque membre de cet encadrement par $h$ : $${x1} \\leqslant \\frac{${D}}{h} \\leqslant ${x2}$.`, 'Quand $h$ tend vers $0$, les deux membres extrêmes tendent vers $f(x)$, car $f$ est continue.', 'D\'après le théorème des gendarmes, le quotient tend donc lui aussi vers $f(x)$ : c\'est $F\'(x)$.'],
'Le taux d\'accroissement de l\'aire est coincé entre deux valeurs de $f$, qui se rapprochent.', 'Pars de l\'aire d\'une bande, encadre-la, puis fais apparaître un taux d\'accroissement.'
] : cas === 2 ? [
'Les fonctions $u$ et $v$ sont dérivables sur $[a ; b]$, de dérivées continues. On veut démontrer la formule d\'intégration par parties.',
['Le produit $uv$ est dérivable, et $(uv)\' = u\'v + uv\'$.', 'La fonction $uv$ est donc une primitive de cette somme : $\\int_a^b (u\'v + uv\') = \\big[uv\\big]_a^b$.', 'Par linéarité, on sépare cette intégrale en deux : $\\int_a^b u\'v + \\int_a^b uv\' = \\big[uv\\big]_a^b$.', 'On retranche enfin la seconde intégrale des deux membres : $\\int_a^b u\'v = \\big[uv\\big]_a^b - \\int_a^b uv\'$.'],
'La formule vient de la dérivée d\'un produit, que l\'on intègre.', 'De quelle formule de dérivation part-on ?'
] : [
`Pour $n \\in \\mathbb{N}$, on pose $I_n = ${q}$. On veut montrer que la suite $(I_n)$ tend vers $0$.`,
[`Pour $x$ dans $[0 ; 1]$, on a $x + ${k} \\geqslant ${k}$, donc $0 \\leqslant \\frac{1}{x + ${k}} \\leqslant \\frac{1}{${k}}$.`, `On multiplie cet encadrement par $x^n$, qui est positif : $0 \\leqslant \\frac{x^n}{x + ${k}} \\leqslant \\frac{x^n}{${k}}$.`, `On intègre ces inégalités de $0$ à $1$ : $0 \\leqslant I_n \\leqslant \\frac{1}{${k}}\\int_0^{{1}} x^n\\,dx$.`, `La dernière intégrale vaut $\\frac{1}{n + 1}$, donc $0 \\leqslant I_n \\leqslant \\frac{1}{${k}(n + 1)}$.`, 'Le membre de droite tend vers $0$. On conclut avec le théorème des gendarmes.'],
'On encadre la fonction, on intègre l\'encadrement, puis on passe à la limite.', 'On ne sait pas calculer $I_n$ simplement : on commence par encadrer la fonction.'
];
return ordre({ titre: 'Démonstration du chapitre à reconstituer', competence: 'Enchaîner les arguments d\'une démonstration sur les intégrales', sujet, etapes, retenir, indice });
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["TA7"] = "e7edd9";
