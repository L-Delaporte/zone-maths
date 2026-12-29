// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFiguresTale.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementairesGenerators.js, js/complementsLycee.js, js/familles/TA1.js, js/familles/TA2.js, js/familles/TA3.js, js/familles/TA4.js, js/familles/TA5.js, js/familles/TA6.js, js/familles/TA7.js, js/familles/TA8.js, js/familles/TA9.js, js/familles/TG1.js, js/familles/TG2.js, js/familles/TS1.js, js/familles/TS2.js, js/familles/TS3.js, js/familles/TS4.js, js/familles/TX1.js, js/familles/TX2.js, js/familles/TX3.js, js/familles/TX4.js, js/familles/TX5.js, js/familles/TC1.js, js/familles/TC2.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_XDROITE: 'Écrire l\'équation réduite sous la forme $y = mx + p$.',
_xeq(m, p) {
return `y=${this.polyPlain([m, p])}`;
},
_ta4Path(f, df, a, b, X, Y) {
const r = (v) => Math.round(v * 100) / 100;
const n = Math.round((b - a) * 4);
const st = (b - a) / n;
const h = st / 3;
let d = `M ${r(X(a))} ${r(Y(f(a)))}`;
for (let i = 0; i < n; i++) {
const x0 = a + i * st;
const x1 = x0 + st;
d += ` C ${r(X(x0 + h))} ${r(Y(f(x0) + df(x0) * h))} ${r(X(x1 - h))} ${r(Y(f(x1) - df(x1) * h))} ${r(X(x1))} ${r(Y(f(x1)))}`;
}
return d;
},
_TA8_k(c, e) { return c === 1 ? e : c === -1 ? `-${e}` : `${c}${e}`; },
_TA8_fr(c, num, den) { return `${c < 0 ? '-' : ''}\\frac{${num}}{${den}}`; },
gen_TA8(tier) {
const xq = this._lyX('TA8', tier, 3); if (xq) return xq;
const T = 'TA8';
const L = (a, b) => this.poly([[a, 'x'], [b, '']]);
const Q = (a, p, q) => this.poly([[a, 'x^2'], [p, 'x'], [q, '']]);
const K = (c, e) => this._TA8_k(c, e);
const F = (s) => `$f'(x) = ${s}$`;
const F2 = (s) => `$f''(x) = ${s}$`;
const ex = (arg) => `e^{${arg}}`;
if (tier === 1) {
const fam = this.randInt(0, 4);
const a = this.randNonZero(-5, 5); const b = this.randNonZero(-7, 7);
const u = L(a, b);
if (fam === 0) {
const n = this.randInt(2, 5);
const P = (e) => this.pow(`(${u})`, e);
return this._Tx(this.makeMcq(T, 1, 'Dérivée de $(ax + b)^n$', 'Dériver $x \\mapsto g(ax + b)$',
`Soit $f(x) = (${u})^{${n}}$ sur $\\mathbb{R}$. Déterminer $f'(x)$.`,
F(K(n * a, P(n - 1))),
[F(K(n, P(n - 1))), F(K(n * a, P(n))), F(K(a, P(n - 1))), F(K((n - 1) * a, P(n - 1))), F(K(n * a * a, P(n - 1)))],
'Utilise $(u^n)\' = n u\' u^{n-1}$ avec $u(x) = ax + b$.',
`Ici $u(x) = ${u}$ et $u'(x) = ${a}$.`,
`$f'(x) = ${n} \\times ${this.paren(a)} \\times ${P(n - 1)} = ${K(n * a, P(n - 1))}$.`),
[n * a, n - 1], `On écrit $f'(x) = k(${u})^{m}$ : saisir (k ; m).`);
}
if (fam === 1) {
const c = this.randChoice([1, 1, 2, 3, -2]);
return this._Tx(this.makeMcq(T, 1, 'Dérivée de $e^{ax + b}$', 'Dériver $x \\mapsto e^{u(x)}$',
`Soit $f(x) = ${K(c, ex(u))}$ sur $\\mathbb{R}$. Déterminer $f'(x)$.`,
F(K(c * a, ex(u))),
[F(K(c, ex(u))), F(K(c * b, ex(u))), F(`${K(c, `(${u})`)}${ex(L(a, b - 1))}`), F(K(c * a, ex(L(a, b - 1)))), F(K(c * a, ex('x')))],
'Utilise $(e^u)\' = u\' e^u$.',
`Ici $u(x) = ${u}$ et $u'(x) = ${a}$.`,
`$f'(x) = ${c === 1 ? '' : `${this.paren(c)} \\times `}${this.paren(a)} \\times ${ex(u)} = ${K(c * a, ex(u))}$.`),
c * a, `On écrit $f'(x) = k${ex(u)}$ : saisir $k$.`);
}
if (fam === 2) {
const sq = `\\sqrt{${u}}`;
const ans = a % 2 === 0 ? this._TA8_fr(a, Math.abs(a / 2), sq) : this._TA8_fr(a, Math.abs(a), `2${sq}`);
return this._Tx(this.makeMcq(T, 1, 'Dérivée de $\\sqrt{ax + b}$', 'Dériver $x \\mapsto \\sqrt{u(x)}$',
`Soit $f(x) = ${sq}$, définie et dérivable sur l'intervalle où $${u} > 0$. Déterminer $f'(x)$.`,
F(ans),
[F(`\\frac{1}{2${sq}}`), F(this._TA8_fr(a, Math.abs(a), sq)), F(`${K(a, sq)}`), F(this._TA8_fr(-a, Math.abs(a), `2${sq}`)), F(`\\frac{${u}}{2${sq}}`)],
'Utilise $(\\sqrt{u})\' = \\frac{u\'}{2\\sqrt{u}}$.',
`Ici $u'(x) = ${a}$.`,
`$f'(x) = \\frac{u'(x)}{2\\sqrt{u(x)}}$ avec $u(x) = ${u}$ et $u'(x) = ${a}$, d'où $f'(x) = ${ans}$.`),
this._Tq(a, 2), `On écrit $f'(x) = \\frac{k}{${sq}}$ : saisir $k$ (entier ou fraction).`);
}
if (fam === 3) {
const ans = this._TA8_fr(-a, Math.abs(a), `(${u})^2`);
return this._Tx(this.makeMcq(T, 1, 'Dérivée de $\\frac{1}{ax + b}$', 'Dériver $x \\mapsto \\frac{1}{u(x)}$',
`Soit $f(x) = \\frac{1}{${u}}$, définie et dérivable sur un intervalle où $${u} \\neq 0$. Déterminer $f'(x)$.`,
F(ans),
[F(this._TA8_fr(a, Math.abs(a), `(${u})^2`)), F(`-\\frac{1}{(${u})^2}`), F(this._TA8_fr(-a, Math.abs(a), u)), F(`-\\frac{1}{${u}}`)],
'Utilise $\\left(\\frac{1}{u}\\right)\' = -\\frac{u\'}{u^2}$.',
`Ici $u'(x) = ${a}$.`,
`$f'(x) = -\\frac{u'(x)}{u(x)^2}$ avec $u(x) = ${u}$ et $u'(x) = ${a}$, d'où $f'(x) = ${ans}$.`),
-a, `On écrit $f'(x) = \\frac{k}{(${u})^2}$ : saisir $k$.`);
}
const ans = this._TA8_fr(a, Math.abs(a), u);
return this._Tx(this.makeMcq(T, 1, 'Dérivée de $\\ln(ax + b)$', 'Dériver $x \\mapsto \\ln(u(x))$',
`Soit $f(x) = \\ln(${u})$, définie et dérivable sur l'intervalle où $${u} > 0$. Déterminer $f'(x)$.`,
F(ans),
[F(`\\frac{1}{${u}}`), F(this._TA8_fr(-a, Math.abs(a), u)), F(this._TA8_fr(a, Math.abs(a), `(${u})^2`)), F(`${a}\\ln(${u})`)],
'Utilise $(\\ln u)\' = \\frac{u\'}{u}$.',
`Ici $u'(x) = ${a}$.`,
`$f'(x) = \\frac{u'(x)}{u(x)} = ${ans}$.`),
a, `On écrit $f'(x) = \\frac{k}{${u}}$ : saisir $k$.`);
}
if (tier === 2) {
const fam = this.randInt(0, 4);
if (fam === 0) {
const p = this.randNonZero(-6, 6); const q = this.randNonZero(-9, 9); const n = this.randInt(2, 4);
const u = Q(1, p, q); const du = L(2, p);
const P = (e) => this.pow(`(${u})`, e);
return this._Tx(this.makeMcq(T, 2, 'Dérivée de $u^n$', 'Dériver une puissance d\'une fonction',
`Soit $f(x) = (${u})^{${n}}$ sur $\\mathbb{R}$. Déterminer $f'(x)$.`,
F(`${n}(${du})${P(n - 1)}`),
[F(`${n}${P(n - 1)}`), F(`(${du})${P(n - 1)}`), F(`${n}(${du})${P(n)}`), F(`${n}${this.pow(`(${du})`, n - 1)}`), F(`${n - 1}(${du})${P(n - 1)}`)],
'Utilise $(u^n)\' = n\\,u\'\\,u^{n-1}$.',
`Ici $u(x) = ${u}$ et $u'(x) = ${du}$.`,
`$f'(x) = ${n} \\times (${du}) \\times ${P(n - 1)} = ${n}(${du})${P(n - 1)}$.`),
[2 * n, n * p, n - 1], `On écrit $f'(x) = (\\alpha x + \\beta)(${u})^{m}$ : saisir (α ; β ; m).`);
}
if (fam === 1) {
const a = this.randNonZero(-3, 3); const b = this.randNonZero(-5, 5);
const u = Q(a, b, 0); const du = L(2 * a, b);
return this._Tx(this.makeMcq(T, 2, 'Dérivée de $e^{u}$', 'Dériver $x \\mapsto e^{u(x)}$',
`Soit $f(x) = ${ex(u)}$ sur $\\mathbb{R}$. Déterminer $f'(x)$.`,
F(`(${du})${ex(u)}`),
[F(ex(u)), F(`(${u})${ex(L(2 * a, b))}`), F(`(${L(a, b)})${ex(u)}`), F(`(${du})${ex(du)}`), F(`(${du})${ex(Q(a, b, -1))}`)],
'Utilise $(e^u)\' = u\'\\,e^u$.',
`Ici $u(x) = ${u}$ et $u'(x) = ${du}$.`,
`$f'(x) = u'(x)e^{u(x)} = (${du})${ex(u)}$.`),
[2 * a, b], `On écrit $f'(x) = (\\alpha x + \\beta)${ex(u)}$ : saisir (α ; β).`);
}
if (fam === 2) {
const a = this.randInt(1, 4); const c = this.randInt(1, 9);
const u = Q(a, 0, c); const sq = `\\sqrt{${u}}`;
return this._Tx(this.makeMcq(T, 2, 'Dérivée de $\\sqrt{u}$', 'Dériver $x \\mapsto \\sqrt{u(x)}$',
`Soit $f(x) = ${sq}$ sur $\\mathbb{R}$. Déterminer $f'(x)$.`,
F(`\\frac{${this.coefStr(a, 'x')}}{${sq}}`),
[F(`\\frac{${this.coefStr(2 * a, 'x')}}{${sq}}`), F(`\\frac{1}{2${sq}}`), F(`\\frac{${this.coefStr(a, 'x')}}{2${sq}}`), F(`${this.coefStr(2 * a, 'x')}${sq}`), F(`\\frac{${this.coefStr(2 * a, 'x')}}{${u}}`)],
'Utilise $(\\sqrt{u})\' = \\frac{u\'}{2\\sqrt{u}}$.',
`Ici $u(x) = ${u} > 0$ et $u'(x) = ${this.coefStr(2 * a, 'x')}$.`,
`$f'(x) = \\frac{${this.coefStr(2 * a, 'x')}}{2${sq}} = \\frac{${this.coefStr(a, 'x')}}{${sq}}$.`),
a, `On écrit $f'(x) = \\frac{kx}{${sq}}$ : saisir $k$.`);
}
if (fam === 3) {
const a = this.randInt(1, 5); const c = this.randInt(1, 9);
const u = Q(a, 0, c);
return this._Tx(this.makeMcq(T, 2, 'Dérivée de $\\ln(u)$', 'Dériver $x \\mapsto \\ln(u(x))$',
`Soit $f(x) = \\ln(${u})$ sur $\\mathbb{R}$. Déterminer $f'(x)$.`,
F(`\\frac{${this.coefStr(2 * a, 'x')}}{${u}}`),
[F(`\\frac{1}{${u}}`), F(`\\frac{${this.coefStr(a, 'x')}}{${u}}`), F(`\\frac{${this.coefStr(2 * a, 'x')}}{(${u})^2}`), F(`${this.coefStr(2 * a, 'x')}\\ln(${u})`)],
'Utilise $(\\ln u)\' = \\frac{u\'}{u}$, valable car $u > 0$.',
`Ici $u(x) = ${u}$ et $u'(x) = ${this.coefStr(2 * a, 'x')}$.`,
`$f'(x) = \\frac{u'(x)}{u(x)} = \\frac{${this.coefStr(2 * a, 'x')}}{${u}}$.`),
2 * a, `On écrit $f'(x) = \\frac{kx}{${u}}$ : saisir $k$.`);
}
const p = this.randNonZero(-6, 6); const qq = Math.floor(p * p / 4) + this.randInt(1, 8);
const u = Q(1, p, qq); const du = L(2, p);
return this._Tx(this.makeMcq(T, 2, 'Dérivée de $\\frac{1}{u}$', 'Dériver l\'inverse d\'une fonction',
`Soit $f(x) = \\frac{1}{${u}}$ sur $\\mathbb{R}$ (le dénominateur ne s'annule pas). Déterminer $f'(x)$.`,
F(`-\\frac{${du}}{(${u})^2}`),
[F(`\\frac{${du}}{(${u})^2}`), F(`-\\frac{1}{(${u})^2}`), F(`-\\frac{${du}}{${u}}`), F(`\\frac{1}{${du}}`)],
'Utilise $\\left(\\frac{1}{u}\\right)\' = -\\frac{u\'}{u^2}$.',
`Ici $u'(x) = ${du}$.`,
`$f'(x) = -\\frac{u'(x)}{u(x)^2} = -\\frac{${du}}{(${u})^2}$.`),
[-2, -p], `On écrit $f'(x) = \\frac{\\alpha x + \\beta}{(${u})^2}$ : saisir (α ; β).`);
}
if (tier === 3) {
const fam = this.randInt(0, 4);
if (fam === 0 || fam === 3) {
const a = this.randNonZero(-3, 3); const b = this.randNonZero(-5, 5); const n = this.randInt(3, 5);
const u = L(a, b);
const P = (e) => this.pow(`(${u})`, e);
if (fam === 0) {
return this._Tx(this.makeMcq(T, 3, 'Dérivée seconde de $(ax + b)^n$', 'Calculer une dérivée seconde',
`Soit $f(x) = (${u})^{${n}}$ sur $\\mathbb{R}$. Déterminer $f''(x)$.`,
F2(K(n * (n - 1) * a * a, P(n - 2))),
[F2(K(n * (n - 1), P(n - 2))), F2(K(n * a, P(n - 1))), F2(K(n * (n - 1) * a, P(n - 2))), F2(K(n * n * a * a, P(n - 2))), F2(K(n * (n - 1) * a * a, P(n - 1)))],
'Calcule d\'abord $f\'(x)$, puis dérive à nouveau.',
`$f'(x) = ${K(n * a, P(n - 1))}$.`,
`$f'(x) = ${K(n * a, P(n - 1))}$, puis $f''(x) = ${n * a} \\times ${n - 1} \\times ${this.paren(a)} \\times ${P(n - 2)} = ${K(n * (n - 1) * a * a, P(n - 2))}$.`),
[n * (n - 1) * a * a, n - 2], `On écrit $f''(x) = k(${u})^{m}$ : saisir (k ; m).`);
}
let x0; let w;
do { x0 = this.randInt(-3, 3); w = a * x0 + b; } while (Math.abs(w) > 3 || (n - 2 > 1 && w === 0));
const v = n * (n - 1) * a * a * w ** (n - 2);
const A = (val) => `$f''(${x0}) = ${val}$`;
return this.makeMcq(T, 3, 'Valeur d\'une dérivée seconde', 'Calculer $f\'\'(a)$',
`Soit $f(x) = (${u})^{${n}}$ sur $\\mathbb{R}$. Calculer $f''(${x0})$.`,
A(v),
[A(n * a * w ** (n - 1)), A(n * (n - 1) * w ** (n - 2)), A(n * (n - 1) * a * w ** (n - 2)), A(w ** n), A(-v)],
'Exprime $f\'\'(x)$, puis remplace $x$ par la valeur demandée.',
'Dérive deux fois avec $(u^n)\' = n\\,u\'\\,u^{n-1}$, où $u\'$ est constant.',
`$f'(x) = ${K(n * a, P(n - 1))}$ et $f''(x) = ${K(n * (n - 1) * a * a, P(n - 2))}$. En $x = ${x0}$ : $${a} \\times ${this.paren(x0)} ${this.formatSign(b)} = ${w}$, donc $f''(${x0}) = ${n * (n - 1) * a * a} \\times ${this.pow(this.paren(w), n - 2)} = ${v}$.`);
}
if (fam === 1) {
const a = this.randNonZero(-6, 6);
const e = ex(this.coefStr(a, 'x^2'));
const m = Math.abs(a) > 3 ? this.randChoice([1, -1]) : this.randChoice([1, 1, -1, 2, -2, 3, 4]), B = 2 * a * m;
return this._Tx(this.makeMcq(T, 3, 'Dérivée seconde de $e^{ax^2}$', 'Dériver deux fois une composée',
`Soit $f(x) = ${this.coefStr(m, e)}$ sur $\\mathbb{R}$. Déterminer $f''(x)$.`,
F2(`(${this.poly([[2 * a * B, 'x^2'], [B, '']])})${e}`),
[F2(`${this.coefStr(B, 'x')}${e}`), F2(`(${this.poly([[2 * a * B, 'x^2'], [B, 'x']])})${e}`), F2(`(${this.poly([[a * B, 'x^2'], [B, '']])})${e}`), F2(`${this.coefStr(2 * a * B, 'x^2')}${e}`), F2(`(${this.poly([[2 * a * B, 'x^2'], [-B, '']])})${e}`)],
'Calcule $f\'(x)$ avec $(e^u)\' = u\'e^u$, puis dérive le produit obtenu.',
`$f'(x) = ${this.coefStr(B, 'x')}${e}$.`,
`$f'(x) = ${this.coefStr(B, 'x')}${e}$. Avec $(uv)' = u'v + uv'$ : $f''(x) = ${K(B, e)} + ${B < 0 ? `(${this.coefStr(B, 'x')})` : this.coefStr(B, 'x')} \\times ${a < 0 ? `(${this.coefStr(2 * a, 'x')})` : this.coefStr(2 * a, 'x')}${e} = (${this.poly([[2 * a * B, 'x^2'], [B, '']])})${e}$.`),
[2 * a * B, 0, B], `On écrit $f''(x) = (\\alpha x^2 + \\beta x + \\gamma)${e}$ : saisir (α ; β ; γ).`);
}
if (fam === 2) {
const m = this.randChoice([1, 1, -1, 2, -2, 3, 4, 5]);
const k = this.randNonZero(-7, 7);
const e = ex(this.coefStr(k, 'x'));
return this._Tx(this.makeMcq(T, 3, 'Dérivée seconde de $xe^{kx}$', 'Dériver deux fois un produit avec une composée',
`Soit $f(x) = ${this.coefStr(m, 'x')}${e}$ sur $\\mathbb{R}$. Déterminer $f''(x)$.`,
F2(`(${this.poly([[m * k * k, 'x'], [2 * m * k, '']])})${e}`),
[F2(`(${this.poly([[m * k, 'x'], [m, '']])})${e}`), F2(`(${this.poly([[m * k * k, 'x'], [m * k, '']])})${e}`), F2(`${this.coefStr(m * k * k, 'x')}${e}`), F2(`(${this.poly([[m * k * k, 'x'], [2 * m, '']])})${e}`), F2(`(${this.poly([[m * k, 'x'], [2 * m * k, '']])})${e}`)],
`Dérive le produit $${m === 1 ? 'x' : m === -1 ? '(-x)' : `${m}x`} \\times e^{kx}$ en utilisant $(e^{kx})' = ke^{kx}$.`,
`$f'(x) = (${this.poly([[m * k, 'x'], [m, '']])})${e}$.`,
`$f'(x) = ${K(m, e)} ${m * k > 0 ? '+' : '-'} ${this.coefStr(Math.abs(m * k), 'x')}${e} = (${this.poly([[m * k, 'x'], [m, '']])})${e}$, puis $f''(x) = ${K(m * k, e)} ${k > 0 ? '+' : '-'} ${K(Math.abs(k), `(${this.poly([[m * k, 'x'], [m, '']])})`)}${e} = (${this.poly([[m * k * k, 'x'], [2 * m * k, '']])})${e}$.`),
[m * k * k, 2 * m * k], `On écrit $f''(x) = (\\alpha x + \\beta)${e}$ : saisir (α ; β).`);
}
const a = this.randInt(1, 4); const b = this.randNonZero(-6, 6);
const u = L(a, b); const sq = `\\sqrt{${u}}`;
const ans = a % 2 === 0 ? `-\\frac{${a * a / 4}}{(${u})${sq}}` : `-\\frac{${a * a}}{4(${u})${sq}}`;
const d1 = a % 2 === 0 ? `\\frac{${a / 2}}{${sq}}` : `\\frac{${a}}{2${sq}}`;
return this._Tx(this.makeMcq(T, 3, 'Dérivée seconde de $\\sqrt{ax + b}$', 'Dériver deux fois une racine composée',
`Soit $f(x) = ${sq}$, définie sur l'intervalle où $${u} > 0$. Déterminer $f''(x)$.`,
F2(ans),
[F2(a % 2 === 0 ? `\\frac{${a * a / 4}}{(${u})${sq}}` : `\\frac{${a * a}}{4(${u})${sq}}`), F2(`-\\frac{${a}}{(${u})${sq}}`), F2(`-\\frac{${a * a}}{2${sq}}`), F2(`-\\frac{1}{4(${u})${sq}}`), F2(`-\\frac{${a * a}}{2(${u})${sq}}`)],
`On a $f'(x) = ${d1}$ : dérive cette expression de la forme $\\frac{k}{\\sqrt{u}}$.`,
'$\\left(\\frac{1}{\\sqrt{u}}\\right)\' = -\\frac{u\'}{2u\\sqrt{u}}$.',
`$f'(x) = ${d1}$, puis $f''(x) = ${a % 2 === 0 ? (a === 2 ? '' : `${a / 2} \\times `) : `\\frac{${a}}{2} \\times `}\\left(-\\frac{${a}}{2(${u})${sq}}\\right) = ${ans}$.`),
this._Tq(-a * a, 4), `On écrit $f''(x) = \\frac{k}{(${u})${sq}}$ : saisir $k$ (entier ou fraction).`);
}
const fam = this.randInt(0, 3);
if (fam === 0) {
const a = this.randChoice([-3, -2, -1, 1, 2, 3, 4, 5]); const s = this.randInt(1, 5); const x0 = this.randInt(-4, 6);
const b = s * s - a * x0;
if (b === 0) return this.gen_TA8(4);
const u = L(a, b);
const m = this.frac(a, 2 * s); const p = this.frac(2 * s * s - a * x0, 2 * s);
const y = (mm, pp) => `$y = ${this.poly([[mm, 'x'], [pp, '']])}$`;
return this._Tx(this.makeMcq(T, 4, 'Tangente à la courbe d\'une racine composée', 'Utiliser $(\\sqrt{u})\'$ pour une équation de tangente',
`Soit $f(x) = \\sqrt{${u}}$. Déterminer l'équation réduite de la tangente à la courbe de $f$ au point d'abscisse $${x0}$.`,
y(m, p),
[y(this.frac(a, s), this.frac(s * s - a * x0, s)), y(m, String(s)), y(this.frac(1, 2 * s), this.frac(2 * s * s - x0, 2 * s)), y(this.frac(a, 2 * s), this.frac(2 * s * s + a * x0, 2 * s))],
'La tangente en $a$ a pour équation $y = f\'(a)(x - a) + f(a)$.',
`$f(${x0}) = \\sqrt{${s * s}} = ${s}$ et $f'(x) = \\frac{${a}}{2\\sqrt{${u}}}$.`,
`$f(${x0}) = ${s}$ et $f'(${x0}) = \\frac{${a}}{2 \\times ${s}} = ${m}$. Donc $y = ${m === '1' ? '' : m === '-1' ? '-' : m}${x0 === 0 ? 'x' : `(x ${this.formatSign(-x0)})`} + ${s}$, soit ${y(m, p)}.`),
this._xeq([a, 2 * s], [2 * s * s - a * x0, 2 * s]), this._XDROITE, null, 'equationDroite');
}
if (fam === 1) {
const a = this.randNonZero(-4, 4); const x0 = this.randNonZero(-4, 4);
const b = -a * x0;
const u = L(a, b);
const y = (mm, pp) => `$y = ${this.poly([[mm, 'x'], [pp, '']])}$`;
return this._Tx(this.makeMcq(T, 4, 'Tangente à la courbe de $e^{ax + b}$', 'Utiliser $(e^u)\'$ pour une équation de tangente',
`Soit $f(x) = ${ex(u)}$. Déterminer l'équation réduite de la tangente à la courbe de $f$ au point d'abscisse $${x0}$.`,
y(a, 1 - a * x0),
[y(a, 1), y(1, 1 - x0), y(a, 1 + a * x0), y(a, -a * x0), y(-a, 1 + a * x0)],
`Il faut $f(${x0})$ et $f'(${x0})$, puis l'équation $y = f'(${x0})(x ${this.formatSign(-x0)}) + f(${x0})$.`,
`$${a} \\times ${this.paren(x0)} ${this.formatSign(b)} = 0$, donc $f(${x0}) = e^0 = 1$.`,
`$f'(x) = ${K(a, ex(u))}$, donc $f'(${x0}) = ${a}$ et $f(${x0}) = 1$. La tangente : $y = ${K(a, `(x ${this.formatSign(-x0)})`)} + 1$, soit ${y(a, 1 - a * x0)}.`),
this._xeq(a, 1 - a * x0), this._XDROITE, null, 'equationDroite');
}
if (fam === 2) {
const p = this.randNonZero(-8, 8);
const form = this.randInt(0, 3);
let f; let up;
if (form === 0) { f = ex(Q(1, p, 0)); up = true; } else if (form === 1) { f = ex(Q(-1, p, 0)); up = false; } else {
const q = Math.floor(p * p / 4) + this.randInt(1, 6);
f = form === 2 ? `\\ln(${Q(1, p, q)})` : `\\sqrt{${Q(1, p, q)}}`; up = true;
}
const c = up ? this.frac(-p, 2) : this.frac(p, 2);
const mc = up ? this.frac(p, 2) : this.frac(-p, 2);
const R = (v) => `$[${v} ; +\\infty[$`; const Lf = (v) => `$]-\\infty ; ${v}]$`;
const ans = up ? R(c) : Lf(c);
const du = up ? L(2, p) : L(-2, p);
return this.makeMcq(T, 4, 'Variations d\'une fonction composée', 'Étudier le signe de la dérivée d\'une composée',
`Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = ${f}$. Sur quel intervalle, le plus étendu possible, $f$ est-elle croissante ?`,
ans,
[up ? Lf(c) : R(c), R(mc), Lf(mc), '$\\mathbb{R}$'],
'Dérive la composée, puis étudie le signe de $f\'(x)$ : seul le facteur $u\'(x)$ peut changer de signe.',
`Le signe de $f'(x)$ est celui de $${du}$.`,
`$f'(x)$ est le produit de $${du}$ par un facteur strictement positif. Or $${du} \\ge 0 \\iff x ${up ? '\\ge' : '\\le'} ${c}$. Donc $f$ est croissante sur ${ans}.`);
}
const a = this.randNonZero(-3, 3); const b = this.randNonZero(-9, 9); const c = this.randInt(-9, 9); const d = this.randInt(-9, 9);
const f = this.poly([[a, 'x^3'], [b, 'x^2'], [c, 'x'], [d, '']]);
const f2 = this.poly([[6 * a, 'x'], [2 * b, '']]);
const x0 = this.frac(-b, 3 * a);
const R = (v) => `$[${v} ; +\\infty[$`; const Lf = (v) => `$]-\\infty ; ${v}]$`;
const ans = a > 0 ? R(x0) : Lf(x0);
return this.makeMcq(T, 4, 'Dérivée seconde et variations de $f\'$', 'Lire les variations de $f\'$ sur le signe de $f\'\'$',
`Soit $f(x) = ${f}$ sur $\\mathbb{R}$. Sur quel intervalle, le plus étendu possible, la fonction dérivée $f'$ est-elle croissante ?`,
ans,
[a > 0 ? Lf(x0) : R(x0), R(this.frac(b, 3 * a)), Lf(this.frac(b, 3 * a)), R(this.frac(-b, a)), '$\\mathbb{R}$'],
'$f\'\'$ est la dérivée de $f\'$ : $f\'$ est croissante là où $f\'\' \\ge 0$.',
`$f'(x) = ${this.poly([[3 * a, 'x^2'], [2 * b, 'x'], [c, '']])}$ et $f''(x) = ${f2}$.`,
`$f''(x) = ${f2} \\ge 0 \\iff x ${a > 0 ? '\\ge' : '\\le'} ${x0}$. Donc $f'$ est croissante sur ${ans} (on dit que $f$ y est convexe).`);
}
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
}, window.MathsLyceeGenerators._LYX);
(function () {
'use strict';
const L = window.MathsLyceeGenerators;
if (!L) return;
const reg = (ch, tier, name) => {
const t = (L._LYX[ch] = L._LYX[ch] || {});
(t[tier] = t[tier] || []).push(name);
};
const r2 = (v) => Math.round(v * 100) / 100;
const cl = (v) => Math.round(v * 1e6) / 1e6;
const lab = (v) => String(cl(v)).replace('.', ',');
const pts = (P) => P.map(([x, y]) => `(${lab(x)} ; ${lab(y)})`).join(', ');
const iv = (a, b) => `$[${a} ; ${b}]$`;
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
const ftex = (n, d = 1) => {
if (d < 0) { n = -n; d = -d; }
const g = gcd(n, d);
n /= g; d /= g;
return d === 1 ? String(n) : `${n < 0 ? '-' : ''}\\frac{${Math.abs(n)}}{${d}}`;
};
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_g3Dot(X, Y, x, y, name, dx = 8, dy = -7, color = this._G3_C2) {
return `<circle cx="${r2(X(x))}" cy="${r2(Y(y))}" r="3.4" fill="${color}"/>${name ? this._figT(r2(X(x) + dx), r2(Y(y) + dy), name, { size: 12, weight: 700, fill: color, anchor: dx < 0 ? 'end' : 'start' }) : ''}`;
},
_g3PolyFig(f, df, a, b, descr, extra) {
let lo = Infinity;
let hi = -Infinity;
for (let i = 0; i <= 240; i++) {
const v = f(a + (i * (b - a)) / 240);
lo = Math.min(lo, v);
hi = Math.max(hi, v);
}
const P = [];
for (let x = a; x <= b; x++) P.push([x, f(x)]);
const label = `${descr} sur l'intervalle [${a} ; ${b}], passant par les points ${pts(P)}.${extra ? ' ' + extra.label : ''}`;
return this._figPlane({ xmin: Math.min(-1, a - 1), xmax: Math.max(1, b + 1), ymin: Math.min(-1, Math.floor(lo) - 1), ymax: Math.max(1, Math.ceil(hi) + 1), label },
(X, Y) => `<path d="${this._ta4Path(f, df, a, b, X, Y)}" fill="none" stroke="${this._G3_C1}" stroke-width="2.2"/>${extra ? extra.draw(X, Y) : ''}`);
},
_g3TA8fp(tier) {
if (tier === 1) {
const c = this.randInt(-2, 2);
const r = this.randInt(1, 2);
const s = this.randChoice([-1, 1]);
const f = (x) => (s * ((x - c) ** 2 - r * r)) / 2;
const df = (x) => s * (x - c);
const neg = Math.random() < 0.5;
const G = iv(c - 3, c);
const D = iv(c, c + 3);
const ans = neg === (s > 0) ? G : D;
const fig = this._g3PolyFig(f, df, c - 3, c + 3, 'Courbe de la fonction dérivée f\', parabole');
const dec = s > 0 ? G : D;
const cro = s > 0 ? D : G;
return this._xa('keep', 'TA8', 1, 'Signe de $f\'\'$ lu sur la courbe de $f\'$',
'Relier le signe de $f\'\'$ aux variations de $f\'$',
`La courbe ci-dessous représente la **dérivée** $f'$ d'une fonction $f$ deux fois dérivable sur ${iv(c - 3, c + 3)}.\n${fig}Sur lequel de ces intervalles a-t-on $f''(x) ${neg ? '\\le' : '\\ge'} 0$ ?`,
ans,
[ans === G ? D : G, iv(c - r, c + r), iv(c - 3, c + 3)],
'$f\'\'$ est la dérivée de $f\'$ : son signe donne le sens de variation de $f\'$.',
'Ne regarde pas le signe de $f\'$ (au-dessus ou en dessous de l\'axe) mais si sa courbe monte ou descend.',
`La courbe de $f'$ descend sur ${dec} et monte sur ${cro} : $f'$ est décroissante sur ${dec}, donc $f'' \\le 0$ sur cet intervalle, et croissante sur ${cro}, donc $f'' \\ge 0$ sur celui-ci. La réponse est ${ans}. L'intervalle ${iv(c - r, c + r)} est celui où $f'$ est ${s > 0 ? 'négative' : 'positive'} : il renseigne sur les variations de $f$, pas sur le signe de $f''$.`);
}
const r1 = this.randInt(-3, 1);
const r2v = r1 + this.randInt(2, 3);
const s = this.randChoice([-1, 1]);
const f = (x) => (s * (x - r1) * (x - r2v)) / 2;
const df = (x) => (s * (2 * x - r1 - r2v)) / 2;
const max = Math.random() < 0.5;
const ans = max === (s > 0) ? r1 : r2v;
const other = ans === r1 ? r2v : r1;
const fig = this._g3PolyFig(f, df, r1 - 1, r2v + 1, 'Courbe de la fonction dérivée seconde f\'\', parabole');
const sg = (v) => (v > 0 ? 'positive' : 'négative');
return this.makeExact('TA8', 4, 'Extremum de $f\'$ lu sur la courbe de $f\'\'$',
'Déduire les variations de $f\'$ du signe de $f\'\'$',
`La courbe ci-dessous représente la **dérivée seconde** $f''$ d'une fonction $f$ deux fois dérivable sur ${iv(r1 - 1, r2v + 1)}.\n${fig}La fonction dérivée $f'$ admet un ${max ? 'maximum' : 'minimum'} local sur $]${r1 - 1} ; ${r2v + 1}[$. En quelle valeur de $x$ est-il atteint ?`,
String(ans),
'$f\'\'$ est la dérivée de $f\'$ : là où $f\'\' > 0$, $f\'$ est croissante ; là où $f\'\' < 0$, elle est décroissante.',
`Un ${max ? 'maximum' : 'minimum'} local de $f'$ correspond à un changement de signe de $f''$ ${max ? 'de + vers −' : 'de − vers +'}.`,
`On lit le signe de $f''$ : ${sg(s)} sur $[${r1 - 1} ; ${r1}[$, ${sg(-s)} sur $]${r1} ; ${r2v}[$, ${sg(s)} sur $]${r2v} ; ${r2v + 1}]$. Donc $f'$ est ${s > 0 ? 'croissante puis décroissante puis croissante' : 'décroissante puis croissante puis décroissante'} : elle admet un ${max ? 'maximum' : 'minimum'} local en $x = ${ans}$ (et un ${max ? 'minimum' : 'maximum'} local en $x = ${other}$).`,
{ instruction: 'Saisir la valeur de x (un entier).' });
},
_g3TA8u(tier) {
const kinds = tier === 2 ? ['carre', 'cube', 'exp'] : ['racine', 'ln', 'inv'];
for (;;) {
const kind = this.randChoice(kinds);
const a = this.randInt(-2, 2);
const c = this.randChoice([-1, 1]) / 2;
const m = this.randChoice([-2, -1, 1, 2]);
const u0 = { carre: this.randChoice([-3, -2, -1, 1, 2, 3]), cube: this.randChoice([-2, -1, 1, 2]), exp: 0, racine: this.randChoice([1, 4]), ln: this.randInt(1, 4), inv: this.randChoice([-2, -1, 1, 2]) }[kind];
const u = (x) => c * (x - a) ** 2 + m * (x - a) + u0;
const du = (x) => 2 * c * (x - a) + m;
const vs = [];
for (let x = a - 2; x <= a + 2; x++) vs.push(u(x));
if (Math.max(...vs) > 6 || Math.min(...vs) < -5) continue;
const xB = a + 1;
const yB = u0 + m;
const T = (x) => u0 + m * (x - a);
const ext = {
label: `Tangente à la courbe de u au point A(${a} ; ${u0}) : droite en pointillés passant par les points A(${a} ; ${u0}) et B(${xB} ; ${yB}).`,
draw: (X, Y) => {
const lo = Math.min(-1, Math.floor(Math.min(...vs)) - 1);
const hi = Math.max(1, Math.ceil(Math.max(...vs)) + 1);
let t0 = a - 2;
let t1 = a + 2;
const cut = (y) => a + (y - u0) / m;
const ya = T(t0);
const yb = T(t1);
if (ya < lo || ya > hi) t0 = cut(ya < lo ? lo : hi);
if (yb < lo || yb > hi) t1 = cut(yb < lo ? lo : hi);
return this._g3Dash(X(t0), Y(T(t0)), X(t1), Y(T(t1))) + this._g3Dot(X, Y, a, u0, 'A', -8, -7) + this._g3Dot(X, Y, xB, yB, 'B', 8, m > 0 ? 15 : -7);
}
};
const fig = this._g3PolyFig(u, du, a - 2, a + 2, 'Courbe de la fonction u, parabole', ext);
const F = { carre: '\\left(u(x)\\right)^2', cube: '\\left(u(x)\\right)^3', exp: 'e^{u(x)}', racine: '\\sqrt{u(x)}', ln: '\\ln\\left(u(x)\\right)', inv: '\\frac{1}{u(x)}' }[kind];
const formule = {
carre: '\\left(u^2\\right)\' = 2u\'u', cube: '\\left(u^3\\right)\' = 3u\'u^2', exp: '\\left(e^{u}\\right)\' = u\'e^{u}',
racine: '\\left(\\sqrt{u}\\right)\' = \\frac{u\'}{2\\sqrt{u}}', ln: '\\left(\\ln(u)\\right)\' = \\frac{u\'}{u}', inv: '\\left(\\frac{1}{u}\\right)\' = -\\frac{u\'}{u^2}'
}[kind];
const [n, d] = {
carre: [2 * m * u0, 1], cube: [3 * m * u0 * u0, 1], exp: [m, 1], racine: [m, 2 * Math.sqrt(u0)], ln: [m, u0], inv: [-m, u0 * u0]
}[kind];
const P = (v) => this.paren(v);
const calc = {
carre: `2 \\times ${P(m)} \\times ${P(u0)}`, cube: `3 \\times ${P(m)} \\times ${P(u0)}^2`, exp: `${P(m)} \\times e^{0}`,
racine: `\\frac{${m}}{2 \\times ${Math.sqrt(u0)}}`, ln: `\\frac{${m}}{${u0}}`, inv: `${m > 0 ? '-' : ''}\\frac{${Math.abs(m)}}{${P(u0)}^2}`
}[kind];
const dom = { racine: 'strictement positive', ln: 'strictement positive', inv: 'non nulle' }[kind];
return this.makeExact('TA8', tier, 'Dérivée d\'une composée lue sur la courbe de $u$',
'Appliquer la formule de dérivation d\'une fonction composée à partir d\'une lecture graphique',
`On a tracé ci-dessous la courbe d'une fonction $u$ dérivable sur $\\mathbb{R}$ et sa tangente au point $A$ d'abscisse $${a}$ (en pointillés, elle passe aussi par le point $B$).\n${fig}${dom ? `La fonction $u$ est ${dom} au voisinage de $${a}$, et l` : 'L'}a fonction $f$ est définie au voisinage de $${a}$ par $f(x) = ${F}$. Calculer $f'(${a})$.`,
this._Tq(n, d),
`Il faut lire deux nombres : $u(${a})$, ordonnée du point $A$, et $u'(${a})$, coefficient directeur de la tangente en $A$.`,
`Utilise la formule $${formule}$, puis remplace $u(${a})$ et $u'(${a})$ par les valeurs lues.`,
`On lit $u(${a}) = ${u0}$. La tangente passe par $A(${a} ; ${u0})$ et $B(${xB} ; ${yB})$, donc $u'(${a}) = \\frac{${yB} - ${P(u0)}}{${xB} - ${P(a)}} = ${m}$. Avec $${formule}$ : $f'(${a}) = ${calc} = ${ftex(n, d)}$.`,
{ instruction: 'Saisir la valeur exacte (entier ou fraction irréductible).' });
}
}
});
reg('TA8', 1, '_g3TA8fp');
reg('TA8', 2, '_g3TA8u');
reg('TA8', 3, '_g3TA8u');
reg('TA8', 4, '_g3TA8fp');
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const XS = [-3, -1.5, 0.5, 1, 2, 4];
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_TA8() {
const a = rnd(2, 6), b = rnd(1, 9), n = rnd(3, 5), f = rnd(1, 3), h = Math.random() < 0.5, U = `(${a}x + ${b})`, m = f === 2 && h ? n : n - 1;
return {
type: 'relations', sujet: 'dérivée d\'une composée', intro: `Soit $f(x) = (${a}x + ${b})^${n}$. ${nom()} calcule $f'(x)$, avec $u(x) = ${a}x + ${b}$.`, fausse: f, v: { xs: XS, "f'": (x) => n * a * (a * x + b) ** (n - 1), "u'": () => a, f: (x) => (a * x + b) ** n, u: (x) => a * x + b },
lignes: [`$u'(x) = ${f === 1 ? `${a}x` : a}$`, `$f'(x) = ${f === 2 && !h ? '' : `${n} \\times `}u'(x) \\times (u(x))^${m}$`, `$f'(x) = ${f === 1 ? `${n * a}x` : f === 2 ? (h ? n * a : a) : h ? n : n + a}${U}^${m}$`],
pourquoi: f === 1 ? `La dérivée de $${a}x + ${b}$ est le nombre $${a}$, sans $x$.` : f === 2 ? (h ? 'L\'exposant descend de $1$ quand on dérive une puissance.' : `Il manque le facteur $${n}$ : l'exposant passe devant.`) : h ? `Il manque le facteur $u'(x) = ${a}$, pourtant présent à la ligne 2.` : `On multiplie $${n}$ par $${a}$, on ne les additionne pas.`,
correction: `$u'(x) = ${a}$, donc $f'(x) = ${n} \\times ${a} \\times ${U}^${n - 1} = ${n * a}${U}^${n - 1}$.`,
demande: `On écrit $f'(x) = k(${a}x + ${b})^${n - 1}$. Combien vaut $k$ ?`, reponse: n * a, cible: `${n}*${a}`,
indice: 'Refais le calcul sans regarder le travail : dérive $u$, puis applique la formule de $(u^n)\'$.', indice2: 'Trois points à contrôler : la dérivée de $u$, la formule $(u^n)\' = n\\,u\'\\,u^{n-1}$, le calcul du coefficient.'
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
const nb = G.atelier.nb;
const txt = G.atelier.txt;
const fr = G.atelier.fr;
const par = G.atelier.par;
const plus = G.atelier.plus;
const poly = G.atelier.poly;
const rep = G.atelier.rep;
const repPoly = G.atelier.repPoly;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const tableau = G.atelier.tableau;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const point = G.atelierFigures.point;
const fleche = G.atelierFigures.fleche;
const repere = G.atelierFigures.repere;
const variations = G.atelierTableaux.variations;
const coefs = (t) => {
const c = [0, 0];
for (const [, s, k, x, e] of t.replace(/[\s$]/g, '').matchAll(/([+-]?)(\d*)(x(?:\^\{?(\d)\}?)?)?/g)) if (k || x) { const d = x ? +(e || 1) : 0; c[d] = (c[d] || 0) + (s === '-' ? -1 : 1) * (k === '' ? 1 : +k); }
return Array.from(c, (v) => v || 0);
};
const OUBLI = 'Il manque le facteur $u\'(x)$ : la formule multiplie par la dérivée de la fonction intérieure.';
const SIGNE = 'La dérivée de $\\dfrac{1}{u}$ est $-\\dfrac{u\'}{u^2}$ : reprends le signe moins de la formule.';
const UNEFOIS = 'C\'est ce qu\'on obtient en dérivant une seule fois. La dérivée seconde demande de dériver encore $f\'$.';
const fautes = (q, o) => {
const s = q.statement.replace(/<[^>]*>/g, ' '), opt = q.options || [], bon = opt[q.correctIndex], m = (re) => (s.match(re) || []).slice(1), x = (n, d) => o.fraction(n, d);
const parChoix = (f) => opt.filter((t) => t !== bon).map((t) => ({ a: t, m: f(t.replace(/\$/g, '')) }));
const uple = (...l) => `(${l.join(';')})`;
switch (q.title) {
case 'Dérivée de $(ax + b)^n$': case 'Dérivée d\'une puissance composée': {
const [U, e] = m(/\(([^()]*)\)\^\{?(\d)/), [, a] = coefs(U), n = +e, MN = 'L\'exposant descend de $1$ quand on dérive : $(u^n)\' = n\\,u\'\\,u^{n-1}$.', FN = 'Il manque un facteur : l\'exposant $n$ passe devant, et on multiplie aussi par $u\'(x)$.';
if (q.options) return parChoix((t) => { const [, k, p] = t.match(/= (-?\d*)\(.*\)(?:\^\{?(\d))?/), K = k === '' ? 1 : k === '-' ? -1 : +k; return +(p || 1) === n ? MN : K === n ? OUBLI : K === a ? FN : 'Le coefficient est le produit de l\'exposant $n$ par $u\'(x)$, chacun pris une seule fois. Recalcule-le.'; });
return [{ a: uple(n, n - 1), m: OUBLI }, { a: uple(a, n - 1), m: FN }, { a: [uple(n * a, n), uple(n, n)], m: MN }, { a: uple(n + a, n - 1), m: 'Tu as additionné l\'exposant et $u\'(x)$. Dans la formule, ces deux nombres se multiplient.' }];
}
case 'Dérivée de $e^{ax + b}$': {
const [k, U] = m(/= (-?\d*)e\^\{(.*?)\}/), [b, a] = coefs(U), c = k === '' ? 1 : k === '-' ? -1 : +k;
if (q.options) return parChoix((t) => (!t.includes(`e^{${U}}`) ? 'L\'exposant ne change pas quand on dérive une exponentielle : $(e^u)\' = u\'e^u$.' : /\)e/.test(t) ? 'On multiplie par la dérivée $u\'(x)$, et non par $u(x)$.' : new RegExp(`= ${k.replace('-', '\\-')}e`).test(t) ? OUBLI : 'Le coefficient de $f\'(x)$ est le nombre placé devant l\'exponentielle, multiplié par $u\'(x)$. Recalcule ce produit.'));
return [{ a: c, m: OUBLI }, ...(c === 1 ? [] : [{ a: a, m: 'Le nombre placé devant l\'exponentielle reste en facteur : il se multiplie avec $u\'(x)$.' }, { a: c + a, m: 'Tu as additionné. Le coefficient de départ et $u\'(x)$ se multiplient.' }]), { a: c * b, m: 'La dérivée de $u(x) = ax + b$ est $a$, le coefficient de $x$. Le terme $b$ disparaît en dérivant.' }];
}
case 'Dérivée de $\\sqrt{ax + b}$': {
const [, a] = coefs(m(/\\sqrt\{(.*?)\}/)[0]);
if (q.options) return parChoix((t) => (a !== 1 && /= \\frac\{1\}/.test(t) ? OUBLI : !/frac/.test(t) || /= .*x.*\}\{2/.test(t) ? 'La racine passe au dénominateur : $(\\sqrt{u})\' = \\dfrac{u\'}{2\\sqrt{u}}$, avec la dérivée $u\'$ au numérateur.' : 'Reprends la formule $\\dfrac{u\'}{2\\sqrt{u}}$ : le facteur $2$ est au dénominateur, et $u\'(x)$ garde son signe.'));
return [{ a: a, m: 'Il manque le facteur $2$ du dénominateur : $(\\sqrt{u})\' = \\dfrac{u\'}{2\\sqrt{u}}$.' }, { a: x(1, 2), m: OUBLI }, { a: 2 * a, m: 'Le $2$ de la formule est au dénominateur : on divise $u\'(x)$ par $2$, on ne multiplie pas.' }];
}
case 'Dérivée de $\\frac{1}{ax + b}$': {
const [, a] = coefs(m(/\\frac\{1\}\{(.*?)\}/)[0]);
if (q.options) return parChoix((t) => (!/\^2/.test(t) ? 'Le dénominateur est mis au carré : $\\left(\\dfrac{1}{u}\\right)\' = -\\dfrac{u\'}{u^2}$.' : /-\\frac\{1\}/.test(t) ? OUBLI : SIGNE));
return [{ a: a, m: SIGNE }, { a: [-1, 1], m: OUBLI }];
}
case 'Dérivée de $\\ln(ax + b)$': {
const [b, a] = coefs(m(/\\ln\((.*?)\)/)[0]);
if (q.options) return parChoix((t) => (/= \\frac\{1\}/.test(t) && !/\^2/.test(t) ? OUBLI : /\\ln/.test(t) ? 'Le logarithme disparaît quand on dérive : $(\\ln u)\' = \\dfrac{u\'}{u}$.' : /\^2/.test(t) ? 'Il n\'y a pas de carré dans la formule du logarithme : $(\\ln u)\' = \\dfrac{u\'}{u}$.' : 'Relis la formule $(\\ln u)\' = \\dfrac{u\'}{u}$ : elle ne contient aucun signe moins.'));
return [{ a: 1, m: OUBLI }, { a: b, m: 'Au numérateur, on écrit la dérivée de $u(x) = ax + b$, c\'est-à-dire le coefficient de $x$.' }, { a: -a, m: 'Relis la formule $(\\ln u)\' = \\dfrac{u\'}{u}$ : elle ne contient aucun signe moins.' }];
}
case 'Dérivée de $u^n$': {
const [U, e] = m(/\(([^()]*)\)\^\{?(\d)/), [, p] = coefs(U), n = +e;
if (q.options) return parChoix((t) => (!/\(2x/.test(t) ? OUBLI : /= \(/.test(t) ? 'L\'exposant passe devant : $(u^n)\' = n\\,u\'\\,u^{n-1}$.' : /x\^2/.test(t) ? 'Le facteur placé devant est l\'exposant de départ $n$ ; ensuite, l\'exposant de $u$ descend de $1$.' : 'La fonction intérieure $u(x)$ reste dans la parenthèse : on multiplie par $u\'(x)$ sans la remplacer.'));
return [{ a: uple(2, p, n - 1), m: 'L\'exposant passe devant : $(u^n)\' = n\\,u\'\\,u^{n-1}$. Il faut encore multiplier $u\'(x)$ par $n$.' }, { a: uple(2 * n, p, n - 1), m: 'Le facteur $n$ multiplie toute la parenthèse, pas un seul terme.' }, { a: [uple(2 * n, n * p, n), uple(2, p, n)], m: 'L\'exposant descend de $1$ quand on dérive : $(u^n)\' = n\\,u\'\\,u^{n-1}$.' }, { a: uple(0, n, n - 1), m: OUBLI }];
}
case 'Dérivée de $e^{u}$': case 'Dérivée d\'une exponentielle composée': {
const [U] = m(/e\^\{(.*?)\}/), [, b, a] = coefs(U);
if (q.options) return parChoix((t) => (!t.includes(`e^{${U}}`) ? 'L\'exposant ne change pas quand on dérive : $(e^u)\' = u\'e^u$.' : /\)e/.test(t) ? 'La dérivée de $ax^2$ est $2ax$ : recalcule $u\'(x)$.' : OUBLI));
return [{ a: uple(a, b), m: 'La dérivée de $ax^2$ est $2ax$ : recalcule $u\'(x)$ terme par terme.' }, { a: uple(2 * a, 0), m: 'Dans $u\'(x)$, le terme en $x$ laisse une constante : la dérivée de $bx$ est $b$.' }, { a: uple(0, 1), m: OUBLI }, { a: uple(b, 2 * a), m: 'Relis l\'ordre demandé : d\'abord le coefficient de $x$, ensuite la constante.' }];
}
case 'Dérivée de $\\sqrt{u}$': {
const [, , a] = coefs(m(/\\sqrt\{(.*?)\}/)[0]);
if (q.options) return parChoix((t) => (/= \\frac\{1\}/.test(t) ? OUBLI : /\\sqrt/.test(t) && /frac/.test(t) ? 'Reprends la formule $\\dfrac{u\'}{2\\sqrt{u}}$ avec $u\'(x)$ complet, puis simplifie une seule fois par $2$.' : 'La racine reste, et elle passe au dénominateur : $(\\sqrt{u})\' = \\dfrac{u\'}{2\\sqrt{u}}$.'));
return [{ a: 2 * a, m: 'Tu as bien $u\'(x)$ au numérateur, mais la formule a aussi un facteur $2$ au dénominateur.' }, { a: x(a, 2), m: 'La dérivée de $ax^2$ est $2ax$. Reprends $u\'(x)$, puis divise par $2$.' }, { a: 4 * a, m: 'Le $2$ de la formule est au dénominateur : on divise par $2$, on ne multiplie pas.' }, { a: [1, x(1, 2)], m: OUBLI }];
}
case 'Dérivée de $\\ln(u)$': case 'Dérivée d\'un logarithme composé': {
const [, , a] = coefs(m(/\\ln\((.*?)\)/)[0]);
if (q.options) return parChoix((t) => (/= \\frac\{1\}/.test(t) ? OUBLI : /\\ln/.test(t) ? 'Le logarithme disparaît quand on dérive : $(\\ln u)\' = \\dfrac{u\'}{u}$.' : /\^2\}/.test(t) ? 'Il n\'y a pas de carré au dénominateur : $(\\ln u)\' = \\dfrac{u\'}{u}$.' : 'La dérivée de $ax^2$ est $2ax$ : recalcule $u\'(x)$.'));
return [{ a: a, m: 'La dérivée de $ax^2$ est $2ax$ : recalcule $u\'(x)$.' }, { a: 1, m: OUBLI }];
}
case 'Dérivée de $\\frac{1}{u}$': {
const [, p] = coefs(m(/\\frac\{1\}\{(.*?)\}\$/)[0]);
if (q.options) return parChoix((t) => (/^f'\(x\) = \\frac\{1\}/.test(t) ? 'On ne dérive pas seulement le dénominateur : $\\left(\\dfrac{1}{u}\\right)\' = -\\dfrac{u\'}{u^2}$.' : /-\\frac\{1\}/.test(t) ? OUBLI : /\^2\}$/.test(t) ? SIGNE : 'Le dénominateur est mis au carré : $\\left(\\dfrac{1}{u}\\right)\' = -\\dfrac{u\'}{u^2}$.'));
return [{ a: uple(2, p), m: SIGNE }, { a: [uple(-2, p), uple(2, -p)], m: 'Le signe moins de la formule porte sur **tout** $u\'(x)$ : il change le signe des deux termes.' }, { a: [uple(0, -1), uple(0, 1)], m: OUBLI }];
}
case 'Dérivée d\'une composée lue sur la courbe de $u$': {
const l = q.statement.match(/A\((\S+) ; (\S+)\) et B\((\S+) ; (\S+)\)\./).slice(1).map((t) => +t.replace('−', '-').replace(',', '.').replace(')', '')), u = l[1], k = (l[3] - l[1]) / (l[2] - l[0]), R = Math.sqrt(u);
const F = (l2) => l2.map(([n, d, t]) => ({ a: x(n, d), m: t })), SANS = 'Il manque $u\'$ au point $A$ : c\'est le coefficient directeur de la tangente, à lire avec $A$ et $B$.', AVEC = 'Le nombre $u\'$ au point $A$ est bien utile, mais ce n\'est pas toute la formule. Où intervient l\'ordonnée de $A$ ?';
if (/\\right\)\^2\$/.test(s)) return F([[2 * u, 1, SANS], [2 * k, 1, AVEC], [u * u, 1, 'C\'est la valeur de $f$, le carré de $u$. On demande celle de sa dérivée.'], [k * u, 1, 'Il manque le facteur $2$ : $(u^2)\' = 2u\'u$.'], [k * k, 1, 'La dérivée de $u^2$ n\'est pas $(u\')^2$, mais $2u\'u$.']]);
if (/\\right\)\^3\$/.test(s)) return F([[3 * u * u, 1, SANS], [3 * k, 1, AVEC], [u ** 3, 1, 'C\'est la valeur de $f$, le cube de $u$. On demande celle de sa dérivée.'], [3 * k * u, 1, 'L\'exposant descend de $1$ seulement : dans $3u\'u^2$, $u$ est au carré.'], [k * u * u, 1, 'Il manque le facteur $3$ : $(u^3)\' = 3u\'u^2$.']]);
if (/e\^\{u/.test(s)) return F([[1, 1, 'C\'est la valeur de $f$ en ce point, $e^0$. Dans la dérivée, cette valeur est multipliée par $u\'$, à lire sur la tangente.'], [0, 1, 'L\'ordonnée de $A$ est $0$, mais $e^0$ n\'est pas nul. Reprends la formule $u\'e^u$.']]);
if (/\\sqrt/.test(s)) return F([[1, 2 * R, SANS], [k, R, 'Il manque le facteur $2$ du dénominateur : $(\\sqrt{u})\' = \\dfrac{u\'}{2\\sqrt{u}}$.'], [k, 2 * u, 'Au dénominateur, on prend la **racine** de $u$ au point $A$, pas $u$ lui-même.'], [k, 1, AVEC], [R, 1, 'C\'est la valeur de $f$. On demande celle de sa dérivée.']]);
if (/\\ln/.test(s)) return F([[1, u, SANS], [k, 1, AVEC], [u, k, 'La fraction est à l\'envers : $(\\ln u)\' = \\dfrac{u\'}{u}$.']]);
return F([[k, u * u, 'Relis la formule $-\\dfrac{u\'}{u^2}$ : elle commence par un signe moins, à combiner avec le signe de $u\'$.'], [-1, u * u, SANS], [-k, u, 'Au dénominateur, $u$ est au carré : $\\left(\\dfrac{1}{u}\\right)\' = -\\dfrac{u\'}{u^2}$.'], [1, u, 'C\'est la valeur de $f$. On demande celle de sa dérivée.']]);
}
case 'Corriger l\'erreur : dérivée d\'une composée': {
const [a, b, n] = m(/f\(x\) = \((\d+)x \+ (\d+)\)\^(\d)/).map(Number);
return [{ a: n, m: OUBLI }, { a: a, m: 'L\'exposant $n$ passe devant : $(u^n)\' = n\\,u\'\\,u^{n-1}$.' }, { a: n + a, m: 'L\'exposant et $u\'(x)$ se multiplient, ils ne s\'additionnent pas.' }, { a: [n * (a + b), n * a * a], m: 'Reprends $u\'(x)$ : la dérivée de $ax + b$ est $a$, et ce facteur ne compte qu\'une fois.' }];
}
case 'Trouver l\'erreur : dérivée d\'une composée':
return [{ a: ['1', '2', '3'], m: 'Refais cette ligne à partir de ce qui la précède et de la formule $(u^n)\' = n\\,u\'\\,u^{n-1}$. Trouves-tu autre chose ?' }];
case 'Signe de $f\'\'$ lu sur la courbe de $f\'$': {
const B = (t) => t.match(/-?\d+/g).map(Number), J = B(bon), l = opt.map(B), A = Math.min(...l.map((t) => t[0])), Z = Math.max(...l.map((t) => t[1])), mil = J[0] === A ? J[1] : J[0];
return parChoix((t) => { const [u, v] = B(t); return u === A && v === Z ? 'Sur cet intervalle, la courbe de $f\'$ monte puis descend, ou l\'inverse : $f\'\'$ change donc de signe.' : u < mil && v > mil ? 'Tu as lu le signe de $f\'$, qui donne les variations de $f$. Pour $f\'\'$, regarde si la courbe de $f\'$ monte ou descend.' : 'Sur cet intervalle, la courbe de $f\'$ monte-t-elle ou descend-elle ? Quel signe cela donne-t-il à sa dérivée $f\'\'$ ?'; });
}
case 'Valeur d\'une dérivée seconde': {
const [U, e, x0] = m(/\(([^()]*)\)\^\{?(\d).*?f''\((-?\d+)\)/), [b, a] = coefs(U), n = +e, w = a * x0 + b, F = [[n * a * w ** (n - 1), 'C\'est la valeur de $f\'$ en ce nombre. Il faut dériver encore une fois avant de remplacer $x$.'], [n * (n - 1) * w ** (n - 2), 'Il manque les facteurs $u\'(x)$ : on multiplie par $u\'(x)$ à **chaque** dérivation.'], [n * (n - 1) * a * w ** (n - 2), 'On multiplie par $u\'(x)$ à **chaque** dérivation, donc deux fois.'], [w ** n, 'C\'est l\'image par $f$ elle-même. Il faut dériver deux fois avant de remplacer $x$.']];
if (!q.options) return F.map(([v, t]) => ({ a: String(v), m: t }));
return parChoix((t) => (F.find(([v]) => t.endsWith(`= ${v}`)) || [0, 'Reprends les signes : $u\'(x)$ est multiplié deux fois, puis on remplace $x$ avec des parenthèses.'])[1]);
}
case 'Dérivée seconde de $(ax + b)^n$': {
const [U, e] = m(/\(([^()]*)\)\^\{?(\d)/), [, a] = coefs(U), n = +e, DEUX = 'On multiplie par $u\'(x)$ à **chaque** dérivation, donc deux fois.', EXP = 'L\'exposant descend de $1$ à chaque dérivation : la deuxième fois, c\'est $n - 1$ qui passe devant.';
if (q.options) return parChoix((t) => { const [, k, p] = t.match(/= (-?\d*)\(.*\)(?:\^\{?(\d))?/), K = k === '' ? 1 : k === '-' ? -1 : +k; return K === n * a && +(p || 1) === n - 1 ? UNEFOIS : K === n * (n - 1) || K === n * (n - 1) * a ? DEUX : EXP; });
return [{ a: uple(n * a, n - 1), m: UNEFOIS }, { a: [uple(n * (n - 1), n - 2), uple(n * (n - 1) * a, n - 2)], m: DEUX }, { a: [uple(n * n * a * a, n - 2), uple(n * (n - 1) * a * a, n - 1), uple(n * a * a, n - 2)], m: EXP }];
}
case 'Dérivée seconde de $\\sqrt{ax + b}$': {
const [, a] = coefs(m(/\\sqrt\{(.*?)\}/)[0]), S2 = 'La fonction $\\dfrac{1}{\\sqrt{u}}$ est de la forme $\\dfrac{1}{v}$ : sa dérivée commence par un signe moins.', N2 = 'Le facteur $u\'(x)$ et le facteur $\\dfrac{1}{2}$ apparaissent à **chaque** dérivation.';
if (q.options) return parChoix((t) => (!/-/.test(t.split('=')[1].replace(/\(.*?\)|\\sqrt\{.*?\}/g, '')) ? S2 : /\{2\\sqrt/.test(t) ? 'En dérivant $\\dfrac{1}{\\sqrt{u}}$, on trouve $u\\sqrt{u}$ au dénominateur, et non $\\sqrt{u}$ seul.' : N2));
return [{ a: x(a * a, 4), m: S2 }, { a: x(a, 2), m: UNEFOIS }, { a: [x(-1, 4), x(-a, 4), x(-a * a, 2), x(-a, 2), String(-a * a), String(-a)], m: N2 }];
}
case 'Dérivée seconde de $xe^{kx}$': {
const [c, kk] = m(/f\(x\) = (-?\d*)xe\^\{(-?\d*)x\}/).map((t) => (t === '' ? 1 : t === '-' ? -1 : +t)), k = kk, PR = 'À la deuxième dérivation, $f\'(x)$ est encore un produit : dérive les deux facteurs, puis regroupe les constantes.';
if (q.options) return parChoix((t) => { const [b, a] = coefs((t.match(/\(([^()]*)\)e/) || [0, t.match(/= (.*?)e/)[1]])[1]); return a === c * k && b === c ? UNEFOIS : PR; });
return [{ a: uple(c * k, c), m: UNEFOIS }, { a: [[k * k, k], [k * k, 0], [k * k, 1], [k * k, 2], [k, 2 * k], [k, k]].filter(([u, v]) => v !== 2 * k || u !== k * k).map(([u, v]) => uple(c * u, c * v)), m: PR }, ...(c === 1 ? [] : [{ a: uple(k * k, 2 * k), m: 'As-tu oublié le nombre placé devant $x$ ? Il reste en facteur à chaque dérivation.' }]), { a: uple(2 * c * k, c * k * k), m: 'Relis l\'ordre demandé : d\'abord le coefficient de $x$, ensuite la constante.' }];
}
case 'Dérivée seconde de $e^{ax^2}$': {
const [c, a] = m(/f\(x\) = (-?\d*)e\^\{(-?\d*)x\^2\}/).map((t) => (t === '' ? 1 : t === '-' ? -1 : +t)), PR = '$f\'(x)$ est le produit de $u\'(x)$ par $e^{u(x)}$ : sa dérivée a deux termes, $u\'\'\\,e^u$ et $(u\')^2\\,e^u$.';
if (q.options) return parChoix((t) => (/=[^(]*$/.test(t.split('e^')[0]) && !/x\^2/.test(t.split('e^')[0]) ? UNEFOIS : PR));
return [{ a: uple(0, 2 * a * c, 0), m: UNEFOIS }, { a: [[4 * a * a, 0, 0], [0, 0, 2 * a], [4 * a * a, 2 * a, 0], [2 * a * a, 0, 2 * a], [4 * a, 0, 2 * a], [2 * a, 0, 2 * a]].filter((l) => l[0] !== 4 * a * a || l[2] !== 2 * a).map((l) => uple(...l.map((v) => c * v))), m: PR }, ...(c === 1 ? [] : [{ a: uple(4 * a * a, 0, 2 * a), m: 'As-tu oublié le nombre placé devant l\'exponentielle ? Il reste en facteur à chaque dérivation.' }]), { a: uple(4 * a * a * c, 0, -2 * a * c), m: 'Reprends le signe de $u\'\'(x)$, la dérivée de $u\'(x)$ : c\'est lui qui donne la constante.' }];
}
case 'Calcul d\'une dérivée seconde':
return parChoix((t) => (/= -2e/.test(t) ? UNEFOIS : /= -4e/.test(t) ? 'On multiplie deux fois par $u\'(x) = -2$. Quel est le signe du produit de deux nombres négatifs ?' : 'À chaque dérivation, on multiplie par $u\'(x) = -2$.'));
case 'Tangente à la courbe d\'une racine composée': {
const [a, b, x0] = [...coefs(m(/\\sqrt\{(.*?)\}/)[0]).reverse(), +m(/abscisse \$(-?\d+)\$/)[0]], S = Math.sqrt(a * x0 + b), D = (n, d, N, E) => { const k = String(x(n, d)), p = String(x(N, E)); return `y=${/^-?1$/.test(k) ? k.replace('1', '') : k}x${p === '0' ? '' : (p[0] === '-' ? '' : '+') + p}`; };
const Y = (n, d) => [n, d, S * d - n * x0, d];
if (q.options) return parChoix((t) => (t.endsWith(`+ ${S}`) ? 'Développe $f\'(a)(x - a) + f(a)$ : il reste un terme $-a \\times f\'(a)$ à ajouter à $f(a)$.' : 'Contrôle ta droite : passe-t-elle par le point de la courbe ? Sa pente est-elle $\\dfrac{u\'(a)}{2\\sqrt{u(a)}}$ ?'));
return [{ a: D(...Y(a, S)), m: 'La pente est deux fois trop grande : reprends la formule $\\dfrac{u\'}{2\\sqrt{u}}$.' }, { a: D(...Y(1, 2 * S)), m: 'La pente ne contient pas $u\'(a)$ : il faut multiplier par la dérivée de la fonction intérieure.' }, { a: D(a, 2 * S, S, 1), m: 'Développe $f\'(a)(x - a) + f(a)$ : il reste un terme $-a \\times f\'(a)$ à ajouter à $f(a)$.' }, { a: D(a, 2 * S, 2 * S * S + a * x0, 2 * S), m: 'La tangente s\'écrit $y = f\'(a)(x - a) + f(a)$, avec $x$ **moins** $a$. Contrôle qu\'elle passe par le point de la courbe.' }];
}
case 'Tangente à la courbe de $e^{ax + b}$': {
const [, a] = coefs(m(/e\^\{(.*?)\}/)[0]), x0 = +m(/abscisse \$(-?\d+)\$/)[0], D = (k, p) => (q.options ? `$y = ${poly([k, p])}$` : `y=${o.polynome([k, p])}`);
const l = [{ a: D(a, 1), m: 'Développe $f\'(a)(x - a) + f(a)$ : il reste un terme $-a \\times f\'(a)$ à ajouter à $f(a)$.' }, { a: D(1, 1 - x0), m: 'La dérivée de $e^u$ est $u\'e^u$ : la pente contient aussi le facteur $u\'$.' }, { a: D(a, 1 + a * x0), m: 'La tangente s\'écrit $y = f\'(a)(x - a) + f(a)$, avec $x$ **moins** $a$. Contrôle qu\'elle passe par le point de la courbe.' }, { a: D(a, -a * x0), m: 'Il manque $f(a)$. Rappelle-toi que $e^0$ n\'est pas nul.' }];
return q.options ? [...l, { a: /y/, m: 'Contrôle ta droite : elle passe par le point de la courbe, et sa pente est $f\'(a)$.' }] : l;
}
case 'Variations d\'une fonction composée': case 'Variations d\'une racine composée': case 'Dérivée seconde et variations de $f\'$': {
const D2 = /seconde/.test(q.title), F = D2 ? m(/f\(x\) = (.*?)\$/)[0] : m(/(?:e\^\{|\\sqrt\{|\\ln\()(.*?)(?:\}|\)\$)/)[0], c = coefs(F), [n, d] = D2 ? [-c[2], 3 * c[3]] : [-c[1], 2 * c[2]], v = n / d, dr = (d > 0) !== /décroissante/.test(s);
const SENS = `Teste un nombre de cet intervalle dans $${D2 ? 'f\'\'(x)' : 'f\'(x)'}$ : le résultat a-t-il le signe voulu ?`, BORNE = `Remplace $x$ par la borne de ton intervalle dans $${D2 ? 'f\'\'(x)' : 'u\'(x)'}$ : trouves-tu $0$ ? Reprends l'équation en surveillant les signes.`;
const val = (t) => { const f = t.match(/(-?)\\frac\{(-?\d+)\}\{(\d+)\}/); return f ? (f[1] ? -1 : 1) * f[2] / f[3] : +(t.replace(/\\infty/g, '').match(/-?\d+/) || [NaN])[0]; };
if (q.options) return parChoix((t) => (/mathbb/.test(t) ? `Le signe de $${D2 ? 'f\'\'(x)' : 'f\'(x)'}$ change en un nombre : la fonction ne garde pas le même sens de variation sur $\\mathbb{R}$.` : Math.abs(val(t) - v) < 1e-9 ? SENS : BORNE));
const I = (w, z, droite) => (droite ? `[${x(w, z)};+∞[` : `]-∞;${x(w, z)}]`);
return [{ a: I(n, d, !dr), m: SENS }, ...(n ? [{ a: [I(-n, d, dr), I(-n, d, !dr), I(2 * n, d, dr), I(n, 2 * d, dr)], m: BORNE }] : [])];
}
case 'Extremum de $f\'$ lu sur la courbe de $f\'\'$': {
const [A, B] = m(/dérivable sur \$\[(-?\d+) ; (-?\d+)\]/).map(Number), mil = (A + B) / 2, r = 2 * mil - q.answer;
return [{ a: String(mil), m: 'C\'est là que $f\'\'$ atteint son extremum. On cherche celui de $f\'$ : où $f\'\'$ change-t-elle de signe ?' }, { a: String(r), m: '$f\'\'$ change bien de signe en ce nombre. Dans quel ordre : de $+$ à $-$, ou de $-$ à $+$ ? Déduis-en les variations de $f\'$.' }];
}
default: return [];
}
};
const r3 = (v) => Math.round(v * 1e6) / 1e6;
const FN = {
carre: (c) => [poly([1, 0, c]), (x) => x * x + c], affine: (a, b) => [poly([a, b]), (x) => a * x + b], moins: (c) => [`${c} - x^2`, (x) => c - x * x], cube: () => ['x^3', (x) => x ** 3]
};
const chaine = (n1, n2, a, b, c) => {
const N = (x, s, col) => T(x, 36, txt(s), { g: 700, t: 16, c: col }), M = (x, n, col) => rect(x, 12, 50, 38, { fond: col, f: 0.14, c: col, w: 2 }) + T(x + 25, 37, n, { g: 700, t: 17, c: col });
return fig(`On entre ${txt(a)} dans la machine ${n1}, qui donne ${txt(b)}. On entre ${txt(b)} dans la machine ${n2}, qui donne ${txt(c)}.`,
N(14, a) + fleche([34, 31], [54, 31]) + M(58, n1, C.bleu) + fleche([112, 31], [130, 31]) + N(150, b) + fleche([170, 31], [188, 31]) + M(192, n2, C.vert) + fleche([246, 31], [264, 31]) + N(286, c, C.rouge));
};
const itv = (x0, droite, ferme) => (droite ? `${ferme ? '[' : ']'}${x0};+∞[` : `]-∞;${x0}${ferme ? ']' : '['}`);
const itvT = (x0, droite, ferme) => (droite ? `${ferme ? '[' : ']'}${x0} ; +\\infty[` : `]-\\infty ; ${x0}${ferme ? ']' : '['}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_TA8(q, o) {
const vus = [String(q.answer)];
return fautes(q, o).map((e) => (e.a instanceof RegExp ? e : { ...e, a: [].concat(e.a).map(String).filter((t) => !vus.includes(t) && vus.push(t)) })).filter((e) => e.a instanceof RegExp || e.a.length);
},
familles_TA8() {
return {
1: [
() => {
const { u, g, a, ug, p, i, un } = cherche(() => {
const l = melange([FN.carre(rnd(-6, 6, [0, 3])), FN.affine(rnd(-4, 4, [0, 1, -1]), rnd(-7, 7, [0])), pick([FN.moins(rnd(2, 9)), FN.affine(rnd(-5, 5, [0, 1, -1]), rnd(-9, 9, [0])), FN.cube()])]), a = rnd(-3, 4, [0]), [u, g] = l, ordre = rnd(0, 1), [p, s] = ordre ? [u, g] : [g, u];
return { u, g, a, ug: ordre, p, i: p[1](a), un: s[1](p[1](a)) };
}, (t) => { const U = t.u[1](t.a), H = t.g[1](t.a), v = [t.u[1](H), t.g[1](U), t.i, U * H, U + H]; return Math.abs(t.un) < 60 && Math.abs(t.i) < 10 && t.i !== t.a && new Set(v).size === 5; });
const [n1, n2] = ug ? ['u', 'g'] : ['g', 'u'], autre = ug ? u[1](g[1](a)) : g[1](u[1](a)), S = (ug ? g : u)[0];
return exo({
title: 'Deux fonctions à la suite', skill: 'Calculer une image par une fonction composée',
statement: `On donne $u(x) = ${u[0]}$ et $g(x) = ${g[0]}$. Calculer $(${n2} \\circ ${n1})(${a})$.`, answer: String(un),
hint1: 'Par définition, $(v \\circ w)(x) = v\\big(w(x)\\big)$. Quelle fonction agit en premier ?', hint2: `On commence par la fonction intérieure : $${n1}(${a}) = ${i}$.`,
solution: `$(${n2} \\circ ${n1})(${a}) = ${n2}\\big(${n1}(${a})\\big)$ : on calcule d'abord $${n1}(${a})$.\n\n${chaine(n1, n2, a, i, un)}\n\n$${n1}(${a}) = ${p[0].replace(/x/g, a < 0 || /\dx/.test(p[0]) ? `${/\dx/.test(p[0]) ? ' \\times ' : ''}${par(a)}` : a)} = ${i}$, puis $${n2}(${i}) = ${S.replace(/x/g, `${/\dx/.test(S) ? ' \\times ' : ''}${par(i)}`)} = ${un}$.`,
fautes: [{ a: String(autre), m: `Tu as calculé dans l'autre ordre. Dans $${n2} \\circ ${n1}$, la fonction écrite à droite agit en premier.` }, { a: String(i), m: `C'est $${n1}(${a})$, la première étape. Il reste à appliquer $${n2}$ à ce nombre.` }, { a: String(u[1](a) * g[1](a)), m: 'Tu as multiplié les deux images. Le signe $\\circ$ n\'est pas une multiplication : on enchaîne les deux fonctions.' }, { a: String(u[1](a) + g[1](a)), m: 'Tu as additionné les deux images. On enchaîne les fonctions : la seconde s\'applique au résultat de la première.' }]
});
},
() => {
const a = rnd(2, 7), b = rnd(-9, 9, [0]), n = rnd(3, 6), q = rnd(0, 1);
const g = pick([(t) => `\\sqrt{${t}}`, (t) => `e^{${t}}`, (t) => (/^x$/.test(t) ? `x^${n}` : `(${t})^${n}`), (t) => `\\ln(${t})`, (t) => `\\dfrac{1}{${t}}`]);
const P = q ? 'x^2' : `${a}x`, U = `${P} ${plus(b)}`, E = (u, h) => `$u(x) = ${u}$ et $g(x) = ${h}$`;
return qcm({
title: 'Trouver la fonction intérieure', skill: 'Décomposer une fonction composée',
statement: `On veut écrire $f(x) = ${g(U)}$ sous la forme $f = g \\circ u$. Quel choix convient ?`, bon: E(U, g('x')),
faux: melange([[E(g('x'), U), 'Avec ces fonctions, $u$ agit en premier. Calcule $g\\big(u(x)\\big)$ : retrouves-tu $f(x)$ ?'], [E(P, `${g('x')} ${plus(b)}`), 'Remplace $x$ par $u(x)$ dans $g(x)$ : à quel endroit se trouve alors la constante ?'], [E(`x ${plus(b)}`, q ? g('x^2').replace(`(x^2)^${n}`, `x^${2 * n}`) : g(`${a}x`)), q ? 'Ici, on ajoute la constante **avant** d\'élever au carré. Est-ce l\'ordre des opérations dans $f(x)$ ?' : `Ici, le facteur $${a}$ multiplie aussi la constante. Remplace $x$ par $u(x)$ dans $g(x)$ pour le voir.`]]),
hint1: 'Imagine le calcul de $f(x)$ pour un nombre $x$ : quelles opérations fais-tu, et dans quel ordre ?', hint2: 'La dernière opération donne $g$. Tout ce qui est calculé avant donne $u$.',
solution: `Pour calculer $f(x)$, on calcule d'abord $${U}$ : c'est $u(x)$. La dernière opération donne $g(x) = ${g('x')}$.\n\nOn contrôle :\n\n$$g\\big(u(x)\\big) = ${g(U)} = f(x)$$`
});
},
() => {
const d = rnd(3, 4), a = rnd(-4, 5, [0]), b = rnd(-6, 6, [0]), c = rnd(-9, 9, [0]), e = rnd(-9, 9, [0]), P = d === 3 ? [a, b, c, e] : [a, 0, b, c, e], D = (p) => p.slice(0, -1).map((v, i) => v * (p.length - 1 - i)), P1 = D(P), P2 = D(P1);
return exo({
title: 'Dériver deux fois un polynôme', skill: 'Calculer une dérivée seconde',
statement: `Soit $f(x) = ${poly(P)}$ sur $\\mathbb{R}$. Déterminer $f''(x)$, sous forme développée et réduite.`, answer: repPoly(P2), answerType: 'developpement',
hint1: '$f\'\'$ est la dérivée de $f\'$. Que faut-il calculer en premier ?', hint2: `On trouve $f'(x) = ${poly(P1)}$.`,
solution: `On dérive deux fois :\n\n$$\\begin{aligned} f'(x) &= ${poly(P1)} \\\\ f''(x) &= ${poly(P2)} \\end{aligned}$$\n\nLes termes en $x$ et la constante de $f(x)$ ont disparu.`,
fautes: [{ a: repPoly(P1), m: UNEFOIS }, { a: repPoly([...P2.slice(0, -1), P2[P2.length - 1] + c]), m: 'Dans $f\'(x)$, le dernier terme est une constante : sa dérivée est $0$.' }, { a: repPoly(D(P2)), m: 'Tu as dérivé une fois de trop : $f\'\'$ s\'obtient en deux dérivations.' }, { a: repPoly(D(P).slice(0, -1)), m: 'À la deuxième dérivation, les coefficients changent encore : la dérivée de $kx^n$ est $k \\times n\\,x^{n-1}$.' }]
});
}
],
2: [
() => {
const c = rnd(1, 9), n = rnd(3, 6), k = rnd(2, 6), N = { p: '$(u^n)\' = n\\,u\'\\,u^{n-1}$', e: '$(e^u)\' = u\'\\,e^u$', l: '$(\\ln u)\' = \\dfrac{u\'}{u}$', r: '$(\\sqrt{u})\' = \\dfrac{u\'}{2\\sqrt{u}}$', i: '$\\left(\\dfrac{1}{u}\\right)\' = -\\dfrac{u\'}{u^2}$', m: '$(uv)\' = u\'v + uv\'$' };
const [f, b, autres, fin] = pick([
[`(x^2 + ${c})e^x`, 'm', 'epl', `on multiplie $x^2 + ${c}$ par $e^x$`], [`e^{x^2 + ${c}}`, 'e', 'mpr', `on prend l'exponentielle de $x^2 + ${c}$`], [`(e^x + ${c})^${n}`, 'p', 'eml', `on élève $e^x + ${c}$ à la puissance $${n}$`],
[`\\sqrt{e^x + ${c}}`, 'r', 'emi', `on prend la racine de $e^x + ${c}$`], [`\\ln(e^x + ${c})`, 'l', 'emi', `on prend le logarithme de $e^x + ${c}$`], [`(\\ln x)^${n}`, 'p', 'lme', `on élève $\\ln x$ à la puissance $${n}$`],
[`${k}x\\ln x`, 'm', 'lpi', `on multiplie $${k}x$ par $\\ln x$`], [`e^{\\sqrt{x}}`, 'e', 'rmp', 'on prend l\'exponentielle de $\\sqrt{x}$'], [`\\sqrt{x}\\,e^x`, 'm', 'erp', 'on multiplie $\\sqrt{x}$ par $e^x$'],
[`\\dfrac{1}{e^x + ${c}}`, 'i', 'eml', `on prend l'inverse de $e^x + ${c}$`], [`\\ln(x^${n} + ${c})`, 'l', 'pim', `on prend le logarithme de $x^${n} + ${c}$`], [`\\sqrt{x^${n} + ${c}}`, 'r', 'pmi', `on prend la racine de $x^${n} + ${c}$`], [`e^{\\frac{${k}}{x}}`, 'e', 'imp', `on prend l'exponentielle de $\\dfrac{${k}}{x}$`]
]);
const Q = { p: 'une puissance', e: 'une exponentielle', l: 'un logarithme', r: 'une racine carrée', i: 'un inverse', m: 'une multiplication de deux expressions qui contiennent $x$' };
return qcm({
title: 'Choisir la formule de dérivation', skill: 'Reconnaître la forme d\'une fonction',
statement: `On veut dériver $f(x) = ${f}$ sur $]0 ; +\\infty[$, sans transformer l'expression. Quelle formule correspond à la **dernière** opération du calcul de $f(x)$ ?`,
bon: N[b], faux: melange([...autres]).map((t) => [N[t], `Cette formule convient si le calcul de $f(x)$ se termine par ${Q[t]}. Est-ce la dernière opération ici ?`]),
hint1: 'Imagine que tu calcules $f(3)$ : quelles opérations fais-tu, et dans quel ordre ?', hint2: 'Le mot « dernière » compte : une exponentielle ou un logarithme peut n\'être qu\'une étape du calcul, cachée dans $u$.',
solution: `En dernier, ${fin}.\n\nLa formule à utiliser est donc ${N[b]}.`
});
},
() => {
const { a, x0, k } = cherche(() => ({ a: rnd(-5, 5, [0]), x0: rnd(-6, 7, [0]), k: rnd(0, 2) }), (t) => !(t.a === -2 && t.x0 === 5)), b = -a * x0, U = a < 0 && b > 0 ? `${b} - ${a === -1 ? '' : -a}x` : poly([a, b]), F = k === 1, D = a > 0;
const f = [`\\ln(${U})`, `\\sqrt{${U}}`, `\\dfrac{1}{\\sqrt{${U}}}`][k], sg = F ? '\\ge' : '>';
return exo({
title: 'Ensemble de définition d\'une composée', skill: 'Trouver où une fonction composée existe',
statement: `Déterminer l'ensemble de définition de $f(x) = ${f}$, c'est-à-dire tous les réels $x$ pour lesquels $f(x)$ existe.\n\n*Écrire un intervalle, avec $+\\infty$ ou $-\\infty$ si besoin.*`,
answer: itv(x0, D, F), answerType: 'intervalle',
hint1: ['Quels nombres ont un logarithme ? Applique cette condition à la fonction intérieure.', 'Quels nombres ont une racine carrée ? Applique cette condition à la fonction intérieure.', 'Il y a deux conditions : la racine doit exister, et le dénominateur ne doit pas être nul.'][k],
hint2: `Il faut résoudre $${U} ${sg} 0$.`,
solution: `La fonction intérieure est $u(x) = ${U}$. ${['Le logarithme n\'existe que pour les nombres strictement positifs.', 'La racine carrée existe pour les nombres positifs ou nuls.', 'La racine doit exister et ne pas être nulle : il faut un nombre strictement positif.'][k]}\n\n$${U} ${sg} 0$ équivaut à $x ${D ? sg : F ? '\\le' : '<'} ${x0}$${D ? '' : ' (on divise par un nombre négatif, le sens change)'}.\n\nL'ensemble de définition est $${itvT(x0, D, F)}$.`,
fautes: [{ a: itv(x0, D, !F), m: 'Regarde la borne : que vaut $f(x)$ quand la fonction intérieure est égale à $0$ ? Ce calcul est-il possible ?' }, { a: [itv(x0, !D, F), itv(x0, !D, !F)], m: 'Prends un nombre de ton intervalle et calcule la fonction intérieure : son signe convient-il ?' }, { a: [itv(-x0, D, F), itv(-x0, !D, F), itv(-x0, D, !F), itv(-x0, !D, !F)], m: 'Remplace $x$ par la borne de ton intervalle dans la fonction intérieure : elle devrait s\'annuler. Reprends l\'inéquation.' }]
});
},
() => {
const [p, q0] = pick([[0.54, 0.006], [0.45, 0.005], [0.36, 0.004], [0.6, 0.01], [0.9, 0.015], [0.72, 0.012], [0.6, 0.008], [0.75, 0.01], [0.36, 0.003], [0.48, 0.004], [0.9, 0.02]]), F = r3(2 * p / (3 * q0)), k = rnd(0, 2);
const t1 = cherche(() => 5 * rnd(1, F / 5 - 1), (t) => 2 * t !== F && 3 * t !== F && 3 * t !== 2 * F), acc = r3(2 * p - 6 * q0 * t1), vit = (t) => r3(2 * p * t - 3 * q0 * t * t), V = vit(F / 2), dist = (t) => r3(p * t * t - q0 * t ** 3);
const v = `${nb(r3(2 * p))}t - ${nb(r3(3 * q0))}t^2`, w = `${nb(r3(2 * p))} - ${nb(r3(6 * q0))}t`, R = (z) => rep(z);
const [Q, A, S, X] = [
[`Quelle est son accélération, en m/s², à l'instant $t = ${t1}$ ?`, acc, `On remplace : $d''(${t1}) = ${nb(r3(2 * p))} - ${nb(r3(6 * q0))} \\times ${t1} = ${nb(acc)}$. L'accélération est de $${nb(acc)}$ m/s² : ${acc < 0 ? 'la rame ralentit' : 'la rame prend de la vitesse'}.`,
[{ a: R(vit(t1)), m: 'C\'est la vitesse à cet instant, donnée par $d\'(t)$. L\'accélération est la dérivée de la vitesse.' }, { a: R(dist(t1)), m: 'C\'est la distance parcourue à cet instant. L\'accélération est la dérivée **seconde** de cette distance.' }, { a: R(r3(2 * p - 3 * q0 * t1)), m: 'Le terme en $t^2$ de la vitesse se dérive aussi : $t^2$ donne $2t$.' }]],
['À quel instant $t$, en secondes, sa vitesse est-elle la plus grande ?', F / 2, `$d''(t) \\ge 0$ équivaut à $t \\le ${F / 2}$ : la vitesse augmente jusqu'à $t = ${F / 2}$, puis diminue. Elle est la plus grande à l'instant $${F / 2}$ s.`,
[{ a: String(F), m: 'À cet instant, la vitesse est nulle : la rame arrive à la station. On cherche l\'instant où $d\'(t)$ est maximale.' }, { a: R(V), m: 'C\'est une vitesse, en m/s. On demande l\'instant où elle est atteinte.' }, { a: String(F / 4), m: 'Contrôle $d\'\'(t)$ en cet instant : la dérivée de $t^2$ est $2t$, et l\'équation doit donner $0$.' }]],
['Quelle est sa plus grande vitesse, en m/s ?', V, `$d''(t) \\ge 0$ équivaut à $t \\le ${F / 2}$ : la vitesse augmente jusqu'à $t = ${F / 2}$, puis diminue.\n\nSa plus grande valeur est $d'(${F / 2}) = ${nb(r3(2 * p))} \\times ${F / 2} - ${nb(r3(3 * q0))} \\times ${F / 2}^2 = ${nb(V)}$ m/s.`,
[{ a: String(F / 2), m: 'C\'est un instant, en secondes. Calcule maintenant la vitesse à cet instant.' }, { a: R(dist(F / 2)), m: 'C\'est la distance parcourue à cet instant. La vitesse se calcule avec $d\'(t)$.' }, { a: R(r3(dist(F) / F)), m: 'C\'est la vitesse **moyenne** sur tout le trajet. On cherche la plus grande valeur de $d\'(t)$.' }, { a: R(r3(2 * p)), m: 'C\'est l\'accélération au départ. On cherche la plus grande valeur de $d\'(t)$.' }]]
][k];
return exo({
title: 'Vitesse et accélération d\'une rame de métro', skill: 'Interpréter la dérivée seconde comme une accélération',
statement: `Une rame de métro relie deux stations en $${F}$ secondes. À l'instant $t$ (en s), elle a parcouru $d(t) = ${nb(p)}t^2 - ${nb(q0)}t^3$ mètres, pour $0 \\le t \\le ${F}$.\n\n${Q}`, answer: R(A), fautes: X,
hint1: k ? 'La vitesse est $d\'(t)$. Avec quelle dérivée étudie-t-on les variations de $d\'$ ?' : 'La vitesse est la dérivée de la distance. Et l\'accélération ?', hint2: `La vitesse est $d'(t) = ${v}$. Dérive encore une fois.`,
solution: `On dérive la distance, puis la vitesse :\n\n$$\\begin{aligned} d'(t) &= ${v} \\\\ d''(t) &= ${w} \\end{aligned}$$\n\n${S}`
});
}
],
3: [
() => {
const Z = [1, 2, 3, 4], t = () => Z.map(() => rnd(-5, 6, [0, 1])), { u, u1, g, g1, a } = cherche(() => ({ u: melange(Z), u1: t(), g: melange(Z), g1: t(), a: rnd(1, 4) }), ({ u, u1, g, g1, a }) => { const i = a - 1, j = u[i] - 1, k = g[i] - 1, B = u1[i] * g1[j], l = [B, u1[i] * g1[i], g1[i] * u1[k], g1[j], u1[i] * g[j], u1[i] + g1[j]]; return j !== i && k !== i && new Set(l).size === 6; });
const i = a - 1, j = u[i], B = u1[i] * g1[j - 1];
return exo({
title: 'Dériver une composée avec un tableau de valeurs', skill: 'Appliquer la formule avec des valeurs données',
statement: `Deux fonctions $u$ et $g$ sont dérivables sur $\\mathbb{R}$. On connaît quelques valeurs :\n\n${tableau([['$x$', ...Z.map((z) => `$${z}$`)], ['$u(x)$', ...u.map((z) => `$${z}$`)], ['$u\'(x)$', ...u1.map((z) => `$${z}$`)], ['$g(x)$', ...g.map((z) => `$${z}$`)], ['$g\'(x)$', ...g1.map((z) => `$${z}$`)]])}\n\nOn pose $h = g \\circ u$. Calculer $h'(${a})$.`, answer: String(B),
hint1: 'Écris la formule de $(g \\circ u)\'(x)$ avant de lire le tableau. En quel nombre faut-il prendre $g\'$ ?', hint2: `$h'(${a}) = u'(${a}) \\times g'\\big(u(${a})\\big)$, et le tableau donne $u(${a}) = ${j}$.`,
solution: `On applique la formule :\n\n$$h'(${a}) = u'(${a}) \\times g'\\big(u(${a})\\big)$$\n\nOn lit $u(${a}) = ${j}$ et $u'(${a}) = ${u1[i]}$. On lit ensuite $g'(${j}) = ${g1[j - 1]}$.\n\nDonc $h'(${a}) = ${u1[i]} \\times ${par(g1[j - 1])} = ${B}$.`,
fautes: [{ a: String(u1[i] * g1[i]), m: `Tu as pris $g'$ en $${a}$. Dans la formule, $g'$ se calcule en $u(${a})$ : lis d'abord ce nombre.` }, { a: String(g1[i] * u1[g[i] - 1]), m: 'C\'est la dérivée de $u \\circ g$. Ici, $u$ est la fonction intérieure : elle agit en premier.' }, { a: String(g1[j - 1]), m: OUBLI }, { a: String(u1[i] + g1[j - 1]), m: 'Tu as additionné. Dans la formule des composées, les deux dérivées se multiplient.' }, { a: String(u1[i] * g[j - 1]), m: 'Tu as pris $g$ au lieu de $g\'$. Relis la dernière ligne du tableau.' }]
});
},
() => {
const mn = rnd(0, 1), { A, m, B, v } = cherche(() => ({ A: rnd(-6, -1), m: rnd(-2, 4), B: rnd(3, 9), v: [rnd(2, 9), rnd(2, 9), rnd(2, 9)] }), (t) => t.A < t.m - 1 && t.m < t.B - 1 && t.v[0] !== t.v[2] && (mn ? t.v[1] < Math.min(t.v[0], t.v[2]) : t.v[1] > Math.max(t.v[0], t.v[2])));
const I = [`$[${A} ; ${m}]$`, `$[${m} ; ${B}]$`], up = mn ? [0, 1] : [1, 0], X = mn ? 'minimum' : 'maximum', Xi = mn ? 'maximum' : 'minimum';
const maj = (t) => t[0].toUpperCase() + t.slice(1), sens = (nom, s, pq) => { const i = rnd(0, 1), d = rnd(0, 1); return { t: `${nom} est ${d ? 'croissante' : 'décroissante'} sur ${I[i]}`, v: (s > 0 ? up[i] : 1 - up[i]) === d, p: pq }; };
const essai = () => {
const V = rnd(0, 1), l = [
sens('$e^{u}$', 1, 'l\'exponentielle est croissante, donc $e^u$ varie comme $u$'), sens('$\\sqrt{u}$', 1, 'la racine carrée est croissante, donc $\\sqrt{u}$ varie comme $u$'), sens('$\\dfrac{1}{u}$', -1, '$u$ est strictement positive et la fonction inverse est décroissante sur $]0 ; +\\infty[$, donc $\\dfrac{1}{u}$ varie en sens contraire de $u$'),
sens('$e^{-u}$', -1, '$-u$ varie en sens contraire de $u$, et l\'exponentielle conserve ce sens'),
{ t: `$\\ln(u)$ a pour ${X} $${V ? `\\ln(${v[1]})` : `\\ln(${m === 0 ? A : m})`.replace(/\(-/, '(')}$`, v: !!V, p: `le logarithme est croissant : ce ${X} est atteint en même temps que celui de $u$, et vaut $\\ln(${v[1]})$` },
pick([{ t: `$\\dfrac{1}{u}$ a pour ${Xi} $\\dfrac{1}{${v[1]}}$`, v: true, p: `$u$ a pour ${X} $${v[1]}$, et la fonction inverse est décroissante sur $]0 ; +\\infty[$` }, { t: `$\\dfrac{1}{u}$ a pour ${X} $\\dfrac{1}{${v[1]}}$`, v: false, p: `la fonction inverse est décroissante sur $]0 ; +\\infty[$ : le ${X} de $u$ donne un ${Xi} pour $\\dfrac{1}{u}$` }])
];
const k = melange(l).slice(0, 4);
return k.some((z) => z.v) && k.some((z) => !z.v) && !(k.includes(l[2]) && k.includes(l[5])) && new Set(k.map((z) => z.t)).size === 4 && !(V === 0 && k.includes(l[4]) && Math.abs(m || A) === v[1]) && k;
};
const c = cherche(essai, (k) => k);
return multi({
titre: 'Variations de composées à partir d\'un tableau', competence: 'Utiliser le sens de variation d\'une composée',
sujet: `Une fonction $u$ est définie sur $[${A} ; ${B}]$. Voici ses variations :\n\n${variations({ x: [A, m, B].map(String), v: v.map(String), nom: 'u(x)' })}`, propositions: c.map((z) => ({ ...z, p: `${maj(z.p)}.` })),
indice: 'Toutes les valeurs de $u$ sont strictement positives. La fonction appliquée à $u$ est-elle croissante ou décroissante ?', indice2: 'Une fonction croissante conserve l\'ordre des nombres : la composée varie comme $u$. Une fonction décroissante change l\'ordre.'
});
},
() => {
const { p, s } = cherche(() => ({ p: rnd(-6, 6, [0]), s: rnd(1, 4) }), (t) => !(t.s === 1 && [2, 3].includes(t.p))), a = -2 * p, b = p * p + s * s, f = (x) => Math.sqrt((x - p) ** 2 + s * s), g = p < 0 ? [p - 3, Math.max(1, p + 3)] : [Math.min(-1, p - 3), p + 3];
return exo({
title: 'Retrouver une fonction d\'après son minimum', skill: 'Exploiter la dérivée d\'une racine composée',
statement: `Voici la courbe de $f(x) = \\sqrt{x^2 + ax + b}$, où $a$ et $b$ sont deux réels. Son point le plus bas est $S(${p} ; ${s})$.${repere({ x: g, y: [-1, 6], l: 270, courbes: [{ f, nom: 'f', c: C.bleu, de: p - 3, a: p + 3 }], points: [[p, s, 'S']], dit: `Courbe de f, en forme de creux. Son point le plus bas est S(${txt(p)} ; ${s}).` })}Trouver $a$ et $b$.\n\n*Écrire (a ; b).*`, answer: `(${a};${b})`,
hint1: 'Que vaut $f\'$ au point le plus bas ? Écris $f\'(x)$ avec les lettres $a$ et $b$.', hint2: `$f'(x) = \\dfrac{2x + a}{2\\sqrt{x^2 + ax + b}}$ s'annule en $${p}$. Ensuite, utilise $f(${p}) = ${s}$.`,
solution: `On a $f = \\sqrt{u}$ avec $u(x) = x^2 + ax + b$, donc :\n\n$$f'(x) = \\dfrac{2x + a}{2\\sqrt{x^2 + ax + b}}$$\n\nLa tangente en $S$ est horizontale : $2 \\times ${par(p)} + a = 0$, donc $a = ${a}$.\n\nLa courbe passe par $S$ : $\\sqrt{${p * p} ${plus(a * p)} + b} = ${s}$, donc $${a * p + p * p} + b = ${s * s}$ et $b = ${b}$.`,
fautes: [{ a: `(${-a};${b})`, m: 'Remplace dans $2x + a$ : cette expression doit valoir $0$ pour l\'abscisse de $S$.' }, ...(s > 1 ? [{ a: `(${a};${p * p + s})`, m: 'L\'ordonnée de $S$ est la **racine** de $u(x)$ : il faut l\'élever au carré avant de chercher $b$.' }] : []), { a: [`(${a};${s * s})`, `(${a};${s})`], m: 'Remplace $x$ par l\'abscisse de $S$ dans $x^2 + ax + b$ : les termes $x^2$ et $ax$ comptent aussi.' }, { a: [`(${-p};${b})`, `(${p};${b})`, `(${p};${s})`], m: 'Le premier nombre se trouve en écrivant que $2x + a$ s\'annule pour l\'abscisse de $S$.' }]
});
},
() => {
const { K, n, a, b, x0 } = cherche(() => ({ K: rnd(0, 2), n: rnd(2, 4), a: rnd(-4, 5, [0, 1]), b: rnd(-7, 9, [0]), x0: rnd(-2, 4, [0]) }), (t) => { const w = t.K === 1 ? t.x0 * t.x0 + t.b : t.a * t.x0 + t.b, d = der(t, w), z = t.K === 1 ? 2 * t.x0 : t.a, l = t.K === 2 ? [d, 2 * d, Math.sqrt(w), d / t.a, z] : [d, w ** t.n, d / z, d / t.n, z]; return w !== 0 && Number.isInteger(d) && Math.abs(d) <= 200 && new Set(l).size === 5 && (t.K === 2 ? [4, 9, 16, 25].includes(w) : Math.abs(w) <= 5); });
const u = K === 1 ? x0 * x0 + b : a * x0 + b, du = K === 1 ? 2 * x0 : a, R = der({ K, n, a, b, x0 }, u), U = K === 1 ? `x**2 ${b < 0 ? '-' : '+'} ${Math.abs(b)}` : `${a === -1 ? '-x' : `${a}*x`} ${b < 0 ? '-' : '+'} ${Math.abs(b)}`, UT = K === 1 ? poly([1, 0, b]) : poly([a, b]), f = K === 2 ? `\\sqrt{${UT}}` : `(${UT})^${n}`;
const ext = K === 2 ? 1 / (2 * Math.sqrt(u)) : n * u ** (n - 1), val = K === 2 ? Math.sqrt(u) : u ** n;
return exo({
title: 'Ce que calcule un programme Python', skill: 'Reconnaître un nombre dérivé approché',
statement: `On exécute ce programme.${programme([...(K === 2 ? ['from math import sqrt'] : []), 'def f(x):', `    return ${K === 2 ? `sqrt(${U})` : `(${U})**${n}`}`, `a = ${x0}`, 'h = 0.0001', 'y = f(a + h) - f(a - h)', 'print(y/(2*h))'], 'python')}Le nombre affiché est très proche d'un entier. Lequel ?`, answer: String(R),
hint1: 'Le programme divise une différence d\'images par une différence de nombres très petite. Que mesure ce quotient ?', hint2: `Il affiche une valeur approchée de $f'(${x0})$, avec $f(x) = ${f}$.`,
solution: `Le quotient est la pente d'une sécante entre deux points très proches : le programme affiche une valeur approchée de $f'(${x0})$.\n\nIci, $f(x) = ${f}$, avec $u(x) = ${UT}$ et $u'(x) = ${K === 1 ? '2x' : a}$. Donc $f'(x) = ${K === 2 ? `\\dfrac{${a}}{2\\sqrt{${UT}}}` : K === 1 ? `${n} \\times 2x \\times ${n === 2 ? `(${UT})` : `(${UT})^${n - 1}`}` : `${n} \\times ${par(a)} \\times ${n === 2 ? `(${UT})` : `(${UT})^${n - 1}`}`}$.\n\nComme $u(${x0}) = ${u}$, on trouve $f'(${x0}) = ${K === 2 ? `\\dfrac{${a}}{2 \\times ${Math.sqrt(u)}}` : `${n} \\times ${par(du)} \\times ${par(u)}${n === 2 ? '' : `^${n - 1}`}`} = ${R}$.`,
fautes: [{ a: String(val), m: 'C\'est l\'image de $a$ par la fonction. Mais le programme affiche un quotient : que représente-t-il ?' }, { a: '0', m: 'Les deux images sont très proches, mais on divise leur différence par un nombre très petit lui aussi.' }, { a: rep(ext), m: OUBLI }, { a: String(du), m: 'C\'est la dérivée de la fonction intérieure. Il faut dériver toute l\'expression renvoyée par la fonction.' }, ...(K === 2 ? [{ a: rep(a / Math.sqrt(u)), m: 'Il manque le facteur $2$ du dénominateur : $(\\sqrt{u})\' = \\dfrac{u\'}{2\\sqrt{u}}$.' }] : [{ a: String(du * u ** (n - 1)), m: 'L\'exposant passe devant : $(u^n)\' = n\\,u\'\\,u^{n-1}$.' }])]
});
}
],
4: [
() => {
const [N, l, hs] = pick([['Un toboggan', 10, [2, 2.5, 3, 3.5, 4, 4.5]], ['Une rampe de skatepark', 5, [1.2, 1.4, 1.6, 1.8, 2, 2.2]], ['Une piste de luge', 20, [3, 4, 5, 6, 7]], ['Une piste de luge', 50, [5, 10, 15, 20]]]), H = pick(hs), a = r3(2 * H / l ** 3), b = r3(3 * H / l ** 2), P = r3(150 * H / l), h1 = `${nb(r3(3 * a))}x^2 - ${nb(r3(2 * b))}x`;
return exo({
title: 'La pente la plus forte', skill: 'Trouver l\'extremum de la dérivée avec la dérivée seconde',
statement: `${N} part d'une hauteur de $${nb(H)}$ m et arrive au sol $${l}$ m plus loin. À la distance horizontale $x$ du départ, de $0$ à $${l}$ m, sa hauteur en mètres est :\n\n$$f(x) = ${nb(a)}x^3 - ${nb(b)}x^2 + ${nb(H)}$$\n\nÀ l'endroit le plus raide, quelle est la pente de la descente, **en %** ?\n\n*Une pente de 20 % correspond à un coefficient directeur de $-0{,}2$.*`, answer: rep(P),
hint1: 'La pente au point d\'abscisse $x$ est donnée par $f\'(x)$. Comment trouver la plus petite valeur de $f\'$ ?', hint2: `$f'(x) = ${h1}$. Cherche où $f''$ s'annule, puis calcule $f'$ en ce nombre.`,
solution: `La pente est donnée par $f'$. Pour étudier $f'$, on dérive encore :\n\n$$\\begin{aligned} f'(x) &= ${h1} \\\\ f''(x) &= ${nb(r3(6 * a))}x - ${nb(r3(2 * b))} \\end{aligned}$$\n\n$f''$ s'annule en $${nb(l / 2)}$.\n\n${variations({ x: ['0', txt(l / 2), String(l)], v: ['0', txt(-P / 100), '0'], nom: 'f\'(x)', signe: ['-', '+'] }).trim()}\n\nLa plus petite valeur de $f'$ est $f'(${nb(l / 2)}) = ${nb(-P / 100)}$ : la pente la plus forte est de $${nb(P)}$ %.`,
fautes: [{ a: rep(r3(100 * H / l)), m: 'C\'est la pente moyenne, du départ à l\'arrivée. La descente est plus raide à certains endroits qu\'à d\'autres.' }, { a: rep(l / 2), m: 'C\'est l\'abscisse de l\'endroit le plus raide, en mètres. Calcule maintenant la pente en ce point.' }, { a: rep(P / 100), m: 'Il reste à écrire ce coefficient directeur en pourcentage.' }, { a: rep(H / 2), m: 'C\'est une hauteur, en mètres. La pente est donnée par la dérivée.' }]
});
},
() => {
const [m, t, n1] = pick([[5, 3, 4], [5, 4, 3], [13, 5, 12], [13, 12, 5]]), { d, k, ll } = cherche(() => ({ d: n1 * rnd(5, 40) * 5, k: pick([5, 10, 20]), ll: 50 * rnd(6, 60) }), (z) => z.d >= 150 && z.d <= 900 && z.ll > z.d / n1 * t * 1.25 && z.ll < z.d / n1 * t * 5 && z.ll !== 2 * z.d / n1 * t && m * z.k <= 130 && z.ll !== z.d), x = d / n1 * t, M = m * k, S = t * k, Q = `\\sqrt{x^2 + ${nb(d * d)}}`;
const nom = pick(['un câble électrique', 'une fibre optique', 'une conduite d\'eau']);
const DES = fig(`Schéma vu du dessus, pas à l'échelle. La côte est une droite. L'île I est en mer, en face du point O de la côte, à ${d} m. Le point A est sur la côte, à ${ll} m de O. Le point M est entre O et A, à la distance x de O. Le trajet va de I à M dans la mer, puis de M à A le long de la côte.`,
L(4, 118, 306, 118, { w: 1.6, c: C.gris }) + L(36, 24, 36, 118, { d: '5 4', c: C.gris }) + L(36, 24, 128, 118, { c: C.bleu, w: 3 }) + L(128, 118, 280, 118, { c: C.orange, w: 3 }) + [[36, 24], [36, 118], [128, 118], [280, 118]].map((p) => point(p)).join('')
+ T(50, 20, 'I', { g: 700 }) + T(36, 140, 'O', { g: 700 }) + T(128, 140, 'M', { g: 700 }) + T(280, 140, 'A', { g: 700 }) + T(30, 76, `${d} m`, { a: 'end', t: 14 }) + T(82, 136, 'x', { t: 15 }) + T(204, 108, 'côte', { c: C.orange, t: 14 }) + T(100, 70, 'mer', { c: C.bleu, t: 14, a: 'start' }));
return exo({
title: 'Le trajet le moins cher', skill: 'Minimiser une fonction qui contient une racine composée',
statement: `On relie l'île $I$ au point $A$ par ${nom}, en passant par un point $M$ de la côte. Un mètre coûte $${M}$ € en mer et $${S}$ € le long de la côte.\n\n${DES}\n\nOn donne $OA = ${nb(ll)}$ m et on note $x = OM$. Le coût, en euros, est donc $C(x) = ${M}${Q} + ${S}(${nb(ll)} - x)$, pour $x$ entre $0$ et $${nb(ll)}$.\n\nPour quelle valeur de $x$, en mètres, ce coût est-il le plus bas ?`, answer: String(x),
hint1: 'Dérive $C$ : la racine est de la forme $\\sqrt{u}$. Puis cherche où $C\'(x)$ change de signe.', hint2: `$C'(x) = \\dfrac{${M}x}{${Q}} - ${S}$. L'inéquation $C'(x) \\ge 0$ revient à $${m}x \\ge ${t}${Q}$ : compare les carrés.`,
solution: `On dérive : $C'(x) = ${M} \\times \\dfrac{2x}{2${Q}} - ${S} = \\dfrac{${M}x}{${Q}} - ${S}$.\n\n$C'(x) \\ge 0$ équivaut à $${m}x \\ge ${t}${Q}$, après division par $${k}$. Les deux membres sont positifs, on compare leurs carrés :\n\n$$\\begin{aligned} ${m * m}x^2 &\\ge ${t * t}(x^2 + ${nb(d * d)}) \\\\ ${n1 * n1}x^2 &\\ge ${t * t} \\times ${d}^2 \\\\ x &\\ge \\frac{${t} \\times ${d}}{${n1}} = ${nb(x)} \\end{aligned}$$\n\nDonc $C$ est décroissante sur $[0 ; ${nb(x)}]$, puis croissante sur $[${nb(x)} ; ${nb(ll)}]$. Le coût est le plus bas pour $x = ${nb(x)}$ m.`,
fautes: [{ a: '0', m: 'C\'est le trajet le plus court en mer, mais toute la côte reste à longer. Calcule $C\'(0)$ : que dit son signe ?' }, { a: String(ll), m: 'C\'est la ligne droite de $I$ à $A$, toute en mer, au prix le plus élevé.' }, { a: rep(r3(d * t / m)), m: 'La racine contient aussi $x^2$. Quand tu compares les carrés, regroupe tous les termes en $x^2$ du même côté.' }, { a: String(ll - x), m: 'C\'est la longueur $MA$, le long de la côte. On demande $x = OM$.' }, { a: rep(r3(d * n1 / t)), m: 'Reprends la dernière étape : on isole $x$ en divisant par son coefficient, pas l\'inverse.' }]
});
},
() => {
const K = rnd(0, 2), { a, b } = cherche(() => ({ a: rnd(-6, 7, [0]), b: rnd(-9, 9, [0]) }), (t) => (K === 0 ? t.b < 0 && Math.abs(t.a) > 1 : K === 1 ? Math.abs(t.a) > 1 && Math.abs(t.b) !== 1 && t.b !== -t.a : Math.abs(t.a) > 1 && G.gcd(Math.abs(t.a), Math.abs(t.b)) === 1)), U = poly([a, b]);
const [f, f1, n, d] = [[`\\sqrt{${U}}`, `\\dfrac{${a}}{2\\sqrt{${U}}}`, -2 * b, a], [`e^{${U}}`, `${a}e^{${U}}`, 1, a], [`\\dfrac{1}{${U}}`, `\\dfrac{${-a}}{(${U})^2}`, -b, 2 * a]][K], w = (z) => `$${z}$`;
const eq = [`$t \\times \\dfrac{${a}}{2\\sqrt{${poly([a, b], 't')}}} = \\sqrt{${poly([a, b], 't')}}$, donc $${a}t = 2(${poly([a, b], 't')})$`, `$t \\times ${par(a)}e^{${poly([a, b], 't')}} = e^{${poly([a, b], 't')}}$. L'exponentielle n'est pas nulle, donc $${a}t = 1$`, `$t \\times \\dfrac{${-a}}{(${poly([a, b], 't')})^2} = \\dfrac{1}{${poly([a, b], 't')}}$, donc $${-a}t = ${poly([a, b], 't')}$`][K];
return exo({
title: 'Une tangente qui passe par l\'origine', skill: 'Écrire une condition sur une tangente',
statement: `Soit $f(x) = ${f}$${K === 1 ? ' sur $\\mathbb{R}$' : `, pour tout $x$ tel que $${U} ${K ? '\\neq' : '>'} 0$`}. Une seule tangente à la courbe de $f$ passe par l'origine du repère.\n\nQuelle est l'abscisse du point où elle touche la courbe ?\n\n*Écrire un entier ou une fraction irréductible.*`, answer: rep(n, d),
hint1: 'Note $t$ l\'abscisse cherchée. Écris l\'équation de la tangente en ce point, puis traduis « elle passe par $(0 ; 0)$ ».', hint2: `La tangente passe par l'origine si $f(t) = t \\times f'(t)$, avec $f'(x) = ${f1}$.`,
solution: `Au point d'abscisse $t$, la tangente a pour équation $y = f'(t)(x - t) + f(t)$. Elle passe par l'origine si $0 = -t f'(t) + f(t)$, soit $t f'(t) = f(t)$.\n\nIci, $f'(x) = ${f1}$. On obtient ${eq}.\n\nOn trouve ${w(`t = ${fr(n, d)}`)}. Ce nombre convient : ${[`$${U}$ y vaut $${-b}$, qui est strictement positif`, 'la fonction est définie sur $\\mathbb{R}$', `$${U}$ y vaut $${fr(b, 2)}$, qui n'est pas nul`][K]}.`,
fautes: [{ a: '0', m: 'La tangente passe par l\'origine, mais elle touche la courbe ailleurs. Note $t$ l\'abscisse du point de contact.' }, { a: rep(-b, a), m: 'En ce nombre, la fonction intérieure s\'annule. Ce n\'est pas la condition : écris que l\'origine est sur la tangente.' }, { a: [rep(-n, d)], m: 'Reprends le signe : la tangente contient $f\'(t)(x - t)$, et on y remplace $x$ par $0$.' }, ...(K === 0 ? [{ a: rep(b, a), m: 'Reprends l\'équation : quand on multiplie par $2\\sqrt{u(t)}$, de quel côté va le facteur $2$ ?' }] : K === 1 ? [{ a: '1', m: 'Il manque un facteur dans $f\'(t)$ : la dérivée de $e^u$ est $u\'e^u$.' }] : [])]
});
},
() => {
const { k, c, n } = cherche(() => ({ k: pick([-3, -2, -1, 1, 2, 3, 4]), c: rnd(-9, 9, [0]), n: pick([10, 12, 15, 20, 24, 30, 50, 100]) }), (t) => { const v = t.n / t.k, l = [-t.c - v, -t.c, v - t.c, t.c, t.c + v, ...(Math.abs(t.k) > 1 ? [-t.c - t.n, t.n - t.c] : [])]; return Number.isInteger(v) && t.c + v !== 0 && new Set(l).size === l.length; }), e = `e^{${k === 1 ? '' : k === -1 ? '-' : k}x}`.replace('e^{x}', 'e^x'), F = ([u, v]) => (v ? `(${poly([u, v])})${e}` : `${poly([u, 0])}${e}`), D = ([u, v]) => [k * u, k * v + u], P = [1, c], P1 = D(P), P2 = D(P1), A = -c - n / k, z = (j) => fr(-c * k - j, k);
return exo({
title: 'Dériver encore et encore', skill: 'Repérer une régularité dans des dérivées successives',
statement: `Soit $f(x) = ${F(P)}$. On dérive $f$, puis on dérive le résultat, et ainsi de suite. Après $${n}$ dérivations, on obtient une fonction $g$.\n\nEn quel nombre $g$ s'annule-t-elle ?`, answer: String(A),
hint1: 'Calcule les deux ou trois premières dérivées. Mets chaque fois l\'exponentielle en facteur, et note où chacune s\'annule.', hint2: `$f'(x) = ${F(P1)}$ s'annule en $${z(1)}$, et $f''(x) = ${F(P2)}$ s'annule en $${z(2)}$.`,
solution: `$f(x)$ s'annule en $${-c}$. On dérive :\n\n$$\\begin{aligned} f'(x) &= ${F(P1)} \\\\ f''(x) &= ${F(P2)} \\end{aligned}$$\n\n$f'$ s'annule en $${z(1)}$, puis $f''$ en $${z(2)}$.\n\nC'est toujours ainsi : si $h(x)$ est de la forme $m(x - r)${e}$, alors\n\n$$h'(x) = m\\big(1 ${plus(k).replace(/ 1$/, ' ')}(x - r)\\big)${e}$$\n\ns'annule en $r ${k < 0 ? '+' : '-'} ${Math.abs(k) === 1 ? '1' : `\\dfrac{1}{${Math.abs(k)}}`}$. À chaque dérivation, le nombre cherché ${k < 0 ? 'augmente' : 'diminue'} de $${Math.abs(k) === 1 ? '1' : `\\dfrac{1}{${Math.abs(k)}}`}$.\n\nAprès $${n}$ dérivations, il vaut $${-c} ${k < 0 ? '+' : '-'} ${Math.abs(n / k)} = ${A}$.`,
fautes: [{ a: String(-c), m: 'C\'est le nombre où $f$ s\'annule. Ce nombre change à chaque dérivation : calcule $f\'(x)$ pour le voir.' }, { a: String(-c + n / k), m: 'Contrôle ta règle sur une seule dérivation : donne-t-elle bien le nombre où $f\'$ s\'annule ?' }, ...(Math.abs(k) > 1 ? [{ a: [String(-c - n), String(-c + n)], m: 'De combien ce nombre change-t-il à chaque dérivation ? Compare $f$ et $f\'$ : ce n\'est pas de $1$.' }] : []), { a: [String(c), String(c + n / k)], m: 'L\'expression $x + c$ s\'annule en $-c$ : reprends le signe de la constante.' }]
});
}
]
};
}
});
function der(t, u) { return t.K === 2 ? t.a / (2 * Math.sqrt(u)) : t.n * (t.K === 1 ? 2 * t.x0 : t.a) * u ** (t.n - 1); }
})();
(window.MathsChapitres = window.MathsChapitres || {})["TA8"] = "e7edd9";
