// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFiguresTale.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementairesGenerators.js, js/complementsLycee.js, js/familles/TA1.js, js/familles/TA2.js, js/familles/TA3.js, js/familles/TA4.js, js/familles/TA5.js, js/familles/TA6.js, js/familles/TA7.js, js/familles/TA8.js, js/familles/TA9.js, js/familles/TG1.js, js/familles/TG2.js, js/familles/TS1.js, js/familles/TS2.js, js/familles/TS3.js, js/familles/TS4.js, js/familles/TX1.js, js/familles/TX2.js, js/familles/TX3.js, js/familles/TX4.js, js/familles/TX5.js, js/familles/TC1.js, js/familles/TC2.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_xpi(k) {
const m = String(k).match(/^(-?)(\d+)(?:\/(\d+))?$/);
if (!m) return null;
if (m[2] === '0') return '0';
return `${m[1]}${m[2] === '1' ? '' : m[2]}π${m[3] ? '/' + m[3] : ''}`;
},
_TA9_pi(p, q) {
if (p === 0) return '0';
const g = this.gcd(p, q);
p /= g; q /= g;
if (q < 0) { p = -p; q = -q; }
const sg = p < 0 ? '-' : '';
const nu = Math.abs(p) === 1 ? '\\pi' : `${Math.abs(p)}\\pi`;
return q === 1 ? sg + nu : `${sg}\\frac{${nu}}{${q}}`;
},
_TA9_vals(withOnes = true) {
const v = [['0', 0], ['\\frac{1}{2}', 0.5], ['-\\frac{1}{2}', -0.5], ['\\frac{\\sqrt{2}}{2}', Math.SQRT2 / 2], ['-\\frac{\\sqrt{2}}{2}', -Math.SQRT2 / 2],
['\\frac{\\sqrt{3}}{2}', Math.sqrt(3) / 2], ['-\\frac{\\sqrt{3}}{2}', -Math.sqrt(3) / 2]];
return withOnes ? v.concat([['1', 1], ['-1', -1]]) : v;
},
_TA9_ivs() {
return [
{ tex: '[0 ; 2\\pi[', lo: 0, hi: 24, lc: true, rc: false },
{ tex: ']-\\pi ; \\pi]', lo: -12, hi: 12, lc: false, rc: true },
{ tex: '[0 ; \\pi]', lo: 0, hi: 12, lc: true, rc: true },
{ tex: '\\left[-\\frac{\\pi}{2} ; \\frac{\\pi}{2}\\right]', lo: -6, hi: 6, lc: true, rc: true },
{ tex: '[-\\pi ; 0]', lo: -12, hi: 0, lc: true, rc: true },
{ tex: '[\\pi ; 3\\pi]', lo: 12, hi: 36, lc: true, rc: true },
{ tex: '[0 ; 2\\pi]', lo: 0, hi: 24, lc: true, rc: true }
];
},
_TA9_solve(fn, v, I) {
const out = [];
for (let k = I.lo; k <= I.hi; k++) {
if ((k === I.lo && !I.lc) || (k === I.hi && !I.rc)) continue;
if (Math.abs(fn(k * Math.PI / 12) - v) < 1e-9) out.push(k);
}
return out;
},
_TA9_set(ks, nom = 'S') {
return ks.length ? `${nom} = \\left\\{${ks.map((k) => this._TA9_pi(k, 12)).join(' ; ')}\\right\\}` : `${nom} = \\emptyset`;
},
_TA9_ineq(pred, g, I) {
const bps = [I.lo];
for (let k = I.lo + 1; k < I.hi; k++) if (Math.abs(g(k * Math.PI / 12)) < 1e-9) bps.push(k);
bps.push(I.hi);
const X = (k) => k * Math.PI / 12;
const inc = (k) => !((k === I.lo && !I.lc) || (k === I.hi && !I.rc)) && pred(X(k));
const pieces = [];
let cur = null;
for (let i = 0; i + 1 < bps.length; i++) {
const a = bps[i]; const b = bps[i + 1];
const on = pred(X((a + b) / 2));
if (on) {
if (cur && cur.b === a && inc(a)) cur.b = b;
else { if (cur) pieces.push(cur); cur = { a, b }; }
} else if (cur) { pieces.push(cur); cur = null; }
}
if (cur) pieces.push(cur);
if (!pieces.length) return 'S = \\emptyset';
return 'S = ' + pieces.map((p) => `${inc(p.a) ? '[' : ']'}${this._TA9_pi(p.a, 12)} ; ${this._TA9_pi(p.b, 12)}${inc(p.b) ? ']' : '['}`).join(' \\cup ');
},
gen_TA9(tier) {
const xq = this._lyX('TA9', tier, 3); if (xq) return xq;
const T = 'TA9';
const L = (a, b) => this.poly([[a, 'x'], [b, '']]);
const K = (c, e) => (c === 1 ? e : c === -1 ? `-${e}` : `${c}${e}`);
const F = (s) => `$f'(x) = ${s}$`;
const sin = Math.sin; const cos = Math.cos;
if (tier === 1) {
const r = Math.random();
if (r < 0.5) {
const b = this.randInt(-5, 5); const a = b === 0 ? this.randInt(1, 5) : this.randNonZero(-5, 5); const k = this.randChoice([1, 1, 2, 3, -1, -2, 4]);
const arg = L(a, b);
const isSin = Math.random() < 0.5;
const S = `\\sin(${arg})`; const Cs = `\\cos(${arg})`;
const f = K(k, isSin ? S : Cs);
const ans = isSin ? K(k * a, Cs) : K(-k * a, S);
return this._Tx(this.makeMcq(T, 1, `Dérivée de $${isSin ? '\\sin' : '\\cos'}(ax + b)$`, 'Dériver $x \\mapsto \\sin(ax + b)$ et $x \\mapsto \\cos(ax + b)$',
`Soit $f(x) = ${f}$ sur $\\mathbb{R}$. Déterminer $f'(x)$.`,
F(ans),
isSin ? [F(K(-k * a, Cs)), F(K(k, Cs)), F(K(k * a, S)), F(K(-k, Cs)), F(K(k * a, `\\cos(${a === 1 ? 'x' : a === -1 ? '-x' : `${a}x`})`)), F(K(-k * a, S))]
: [F(K(k * a, S)), F(K(-k, S)), F(K(-k * a, Cs)), F(K(k, S)), F(K(-k * a, `\\sin(${a === 1 ? 'x' : a === -1 ? '-x' : `${a}x`})`)), F(K(k * a, Cs))],
'$\\sin\' = \\cos$, $\\cos\' = -\\sin$, et la dérivée de $x \\mapsto \\varphi(ax + b)$ est $x \\mapsto a\\,\\varphi\'(ax + b)$.',
`Ici la fonction intérieure $${arg}$ a pour dérivée $${a}$.`,
`$f'(x) = ${k === 1 ? '' : `${this.paren(k)} \\times `}${this.paren(a)} \\times ${isSin ? Cs : `(-${S})`} = ${ans}$.`),
isSin ? [0, k * a] : [-k * a, 0], `On écrit $f'(x) = \\alpha\\sin(${arg}) + \\beta\\cos(${arg})$ : saisir (α ; β).`);
}
if (r < 0.75) {
const a = this.randInt(2, 6); const b = this.randInt(-4, 4); const k = this.randChoice([1, 2, 3, -1, 5]);
const isSin = Math.random() < 0.5;
const f = K(k, `\\${isSin ? 'sin' : 'cos'}(${L(a, b)})`);
const A = (p, q) => `$T = ${this._TA9_pi(p, q)}$`;
return this._Tx(this.makeMcq(T, 1, 'Période d\'une fonction trigonométrique', 'Déterminer la période de $x \\mapsto \\sin(ax + b)$',
`Soit $f(x) = ${f}$ sur $\\mathbb{R}$. Quelle est la plus petite période $T > 0$ de la fonction $f$ ?`,
A(2, a),
[A(1, a), A(2, 1), A(2 * a, 1), A(4, a), A(a, 2)],
'$\\sin$ et $\\cos$ sont $2\\pi$-périodiques.',
`$f(x + T) = f(x)$ pour tout $x$ dès que $${a}T$ est un multiple de $2\\pi$.`,
`Pour tout réel $x$, $${a}\\left(x + \\frac{2\\pi}{${a}}\\right)${b === 0 ? '' : ` ${this.formatSign(b)}`} = ${L(a, b)} + 2\\pi$, donc $f\\left(x + \\frac{2\\pi}{${a}}\\right) = f(x)$. La plus petite période est $T = ${this._TA9_pi(2, a)}$.`),
this._Tq(2, a), 'On écrit $T = k\\pi$ : saisir $k$ (entier ou fraction).');
}
const fam = this.randChoice([['x\\sin(x)', 0], ['x\\cos(x)', 1], ['x^2\\cos(x)', 0], ['x^2\\sin(x)', 1], ['\\sin(x)\\cos(x)', 1], ['\\cos(x) + x^2', 0],
['\\sin(x) + x', 1], ['\\sin(x) + \\cos(x)', 2], ['x + \\cos(x)', 2], ['\\cos(2x) - 3', 0], ['\\sin(3x)', 1], ['x^3\\cos(x)', 1], ['\\cos(x - 1)', 2], ['x\\sin(x) + 1', 0], ['\\sin(x) - 2', 2]]);
const k = this.randChoice([1, 2, 3, 5, -1, -4]);
const f = K(k, fam[0]);
const labs = ['La fonction $f$ est paire', 'La fonction $f$ est impaire', 'La fonction $f$ n\'est ni paire ni impaire', 'La fonction $f$ est à la fois paire et impaire'];
return this.makeMcq(T, 1, 'Parité et fonctions trigonométriques', 'Utiliser la parité de $\\sin$ et $\\cos$',
`Soit $f(x) = ${f}$ sur $\\mathbb{R}$. Que peut-on dire de la parité de $f$ ?`,
labs[fam[1]], labs.filter((_, i) => i !== fam[1]),
'$\\cos(-x) = \\cos(x)$ (cosinus est paire) et $\\sin(-x) = -\\sin(x)$ (sinus est impaire).',
'Calcule $f(-x)$ et compare-le à $f(x)$ et à $-f(x)$.',
fam[1] === 0 ? 'Pour tout réel $x$, on vérifie que $f(-x) = f(x)$ : $f$ est paire (sa courbe est symétrique par rapport à l\'axe des ordonnées).'
: fam[1] === 1 ? 'Pour tout réel $x$, on vérifie que $f(-x) = -f(x)$ : $f$ est impaire (sa courbe est symétrique par rapport à l\'origine).'
: 'On trouve un réel $x$ (par exemple $x = \\frac{\\pi}{2}$ ou $x = 1$) tel que $f(-x) \\neq f(x)$ et $f(-x) \\neq -f(x)$ : $f$ n\'est ni paire ni impaire.');
}
if (tier === 2) {
if (Math.random() < 0.4) {
const a = this.randNonZero(-4, 4); const b = this.randInt(-5, 5);
const u = L(a, b); const isSin = Math.random() < 0.5;
const S = '\\sin(x)'; const Cs = '\\cos(x)';
const prod = (c, e) => (u === 'x' ? `x${e}` : u === '-x' ? `-x${e}` : `(${u})${e}`);
const f = prod(1, isSin ? S : Cs);
const cl = (t) => t.replace('+ -', '- ').replace('- -', '+ ');
const ans = isSin ? `${K(a, S)} + ${prod(1, Cs)}` : `${K(a, Cs)} - ${prod(1, S)}`;
const w1 = isSin ? `${K(a, S)} - ${prod(1, Cs)}` : `${K(a, Cs)} + ${prod(1, S)}`;
const w2 = isSin ? K(a, Cs) : K(-a, S);
const w3 = isSin ? `${K(a, Cs)} + ${prod(1, S)}` : `${K(-a, S)} + ${prod(1, Cs)}`;
const w4 = isSin ? prod(1, Cs) : (prod(1, S).startsWith('-') ? prod(1, S).slice(1) : `-${prod(1, S)}`);
return this._Tx(this.makeMcq(T, 2, 'Dérivée d\'un produit avec sinus ou cosinus', 'Dériver $u \\times \\sin$ ou $u \\times \\cos$',
`Soit $f(x) = ${f}$ sur $\\mathbb{R}$. Déterminer $f'(x)$.`,
cl(F(ans)), [F(w1), F(w2), F(w3), F(w4)].map(cl),
'Utilise $(uv)\' = u\'v + uv\'$.',
`Ici $u(x) = ${u}$, $u'(x) = ${a}$ et $v(x) = ${isSin ? S : Cs}$, $v'(x) = ${isSin ? Cs : `-${S}`}$.`,
`$f'(x) = ${a} \\times ${isSin ? S : Cs} + ${u === 'x' ? 'x' : `(${u})`} \\times ${isSin ? Cs : `(-${S})`} = ${cl(ans)}$.`),
isSin ? [0, a, a, b] : [-a, -b, 0, a], 'On écrit $f\'(x) = (\\alpha x + \\beta)\\sin(x) + (\\gamma x + \\delta)\\cos(x)$ : saisir (α ; β ; γ ; δ).');
}
const isSin = Math.random() < 0.5;
const fn = isSin ? sin : cos;
const X = `\\${isSin ? 'sin' : 'cos'}(x)`;
const rac = (n, r) => (r === 1 ? String(n) : `${n === 1 ? '' : n === -1 ? '-' : n}\\sqrt{${r}}`);
const [t, r] = this.randChoice(Math.random() < 0.1 ? [[3, 1], [-3, 1], [4, 1], [-4, 1], [2, 2], [-2, 3]] : [[0, 1], [1, 1], [-1, 1], [1, 2], [-1, 2], [1, 3], [-1, 3], [2, 1], [-2, 1]]);
const v = t * Math.sqrt(r) / 2; const vt = t % 2 ? `${t < 0 ? '-' : ''}\\frac{${rac(Math.abs(t), r)}}{2}` : rac(t / 2, r);
const a = this.randChoice(t % 2 ? [2, 4, 6, -2, -4] : [2, 3, 4, 5, -2, -3]); const b = a * t / 2;
const signe = (n) => (n < 0 ? '-' : '+'); const abs = (n) => rac(Math.abs(n), r); const c = this.randChoice([1, 2, 3].filter((k) => k !== -a)); const d = this.randNonZero(-5, 5);
const forme = this.randInt(0, 4); const simple = `${K(a, X)} = ${rac(b, r)}`;
const eq = forme === 0 ? `${X} = ${vt}` : forme === 1 || b === 0 && forme === 2 ? simple
: forme === 2 ? `${K(a, X)} ${signe(-b)} ${abs(b)} = 0`
: forme === 3 ? (r === 1 ? `${K(a, X)} ${signe(d)} ${Math.abs(d)} = ${b + d}` : `${rac(-b, r)} ${signe(a)} ${Math.abs(a)}${X} = 0`)
: `${K(a + c, X)}${b === 0 ? '' : ` ${signe(-b)} ${abs(b)}`} = ${K(c, X)}`;
const isole = eq === `${X} = ${vt}` ? '' : `${eq === simple ? 'L\'équation' : `En regroupant les termes, l'équation s'écrit $${simple}$. Elle`} équivaut à $${X} = ${vt}$.\n\n`;
const I = this._TA9_ivs()[0];
const sol = this._TA9_solve(fn, v, I);
const bord = Math.sign(v); const wrongs = !sol.length ? [[fn, bord], [fn, bord * Math.sqrt(this.randChoice([1, 2, 3])) / 2], [isSin ? cos : sin, bord]].map(([h, u]) => `$${this._TA9_set(this._TA9_solve(h, u, I))}$`) : [...(isole && Math.abs(b) * Math.sqrt(r) > 1 && Math.random() < 0.5 ? [this._TA9_set([])] : []), this._TA9_set(this._TA9_solve(fn, -v, I)), this._TA9_set(this._TA9_solve(isSin ? cos : sin, v, I)), this._TA9_set(sol.slice(0, 1)),
this._TA9_set(sol.map((k) => -k).sort((x, y) => x - y)), this._TA9_set(this._TA9_solve(fn, v, { lo: -12, hi: 12, lc: false, rc: true }))].map((s) => `$${s}$`);
return this._Tx(this.makeMcq(T, 2, `Équation $\\${isSin ? 'sin' : 'cos'}(x) = a$ sur $[0 ; 2\\pi[$`, 'Résoudre une équation trigonométrique sur un intervalle',
`Résoudre dans l'intervalle $I = ${I.tex}$ l'équation $${eq}$.`,
`$${this._TA9_set(sol)}$`, wrongs,
isole ? `Isole d'abord $${X}$ : quel nombre doit-il valoir ?` : `Sur le cercle trigonométrique, $${X}$ est l'${isSin ? 'ordonnée' : 'abscisse'} du point associé à $x$.`,
isole ? `On obtient $${X} = ${vt}$. Le cercle trigonométrique a-t-il des points ${isSin ? 'd\'ordonnée' : 'd\'abscisse'} $${vt}$ ? Lesquels ?` : !sol.length ? `Quelles sont la plus petite et la plus grande valeur possibles d'un ${isSin ? 'sinus' : 'cosinus'} ?` : isSin ? 'Si $\\alpha$ est solution, $\\pi - \\alpha$ l\'est aussi (à $2\\pi$ près).' : 'Si $\\alpha$ est solution, $-\\alpha$ l\'est aussi (à $2\\pi$ près).',
sol.length ? `${isole}Les solutions dans $I$ sont les réels de $I$ associés aux points du cercle ${isSin ? 'd\'ordonnée' : 'd\'abscisse'} $${vt}$ : $${this._TA9_set(sol)}$.${sol.length === 2 ? ` Ces deux points sont symétriques par rapport à l'axe des ${isSin ? 'ordonnées' : 'abscisses'}.` : ''}` : `${isole}Un ${isSin ? 'sinus' : 'cosinus'} est toujours compris entre $-1$ et $1$ : aucun réel ne convient, donc $S = \\emptyset$.`),
...this._TA9_exact(sol));
}
if (tier === 3) {
const r = Math.random();
if (r < 0.4) {
const isSin = Math.random() < 0.5;
const fn = isSin ? sin : cos;
const [vt, v] = this.randChoice(this._TA9_vals());
const ivs = this._TA9_ivs();
const I = this.randChoice(ivs.slice(1, 6));
const sol = this._TA9_solve(fn, v, I);
const wrongs = [this._TA9_set(this._TA9_solve(fn, v, ivs[0])), this._TA9_set(this._TA9_solve(fn, -v, I)), this._TA9_set(this._TA9_solve(isSin ? cos : sin, v, I)),
this._TA9_set(sol.slice(0, 1)), this._TA9_set(sol.map((k) => -k).sort((x, y) => x - y)), this._TA9_set(this._TA9_solve(fn, v, { lo: I.lo - 12, hi: I.hi + 12, lc: true, rc: true }))]
.filter((s) => s !== this._TA9_set(sol)).map((s) => `$${s}$`);
return this._Tx(this.makeMcq(T, 3, `Équation $\\${isSin ? 'sin' : 'cos'}(x) = a$ sur un intervalle`, 'Résoudre une équation trigonométrique sur un intervalle donné',
`Résoudre dans l'intervalle $I = ${I.tex}$ l'équation $\\${isSin ? 'sin' : 'cos'}(x) = ${vt}$.`,
`$${this._TA9_set(sol)}$`, wrongs,
'Commence par les solutions dans $[0 ; 2\\pi[$, puis ajoute ou retire des multiples de $2\\pi$ pour revenir dans $I$.',
`Attention aux bornes de $I = ${I.tex}$.`,
sol.length ? `On cherche les réels de $I$ dont l'image sur le cercle trigonométrique a ${isSin ? 'pour ordonnée' : 'pour abscisse'} $${vt}$ ; en tenant compte de la $2\\pi$-périodicité et des bornes : $${this._TA9_set(sol)}$.`
: `Les solutions de l'équation sont, à $2\\pi$ près, en dehors de $I = ${I.tex}$ : $S = \\emptyset$.`),
...this._TA9_exact(sol));
}
if (r < 0.65) {
const a = this.randNonZero(-7, 7); const b = this.randInt(1, 6);
const num = `\\sin(${this.coefStr(a, 'x')})`;
const A = (p, q) => `$\\ell = ${this.frac(p, q).replace('\\frac', '\\dfrac')}$`;
return this.makeMcq(T, 3, 'Pour aller plus loin : limite de référence $\\frac{\\sin(x)}{x}$', 'Utiliser $\\lim_{x \\to 0} \\frac{\\sin(x)}{x} = 1$',
`**Pour aller plus loin** (cette limite n'est pas un attendu du programme). Déterminer $\\ell = \\lim_{x \\to 0} \\frac{${num}}{${this.coefStr(b, 'x')}}$.`,
A(a, b),
[A(b, a), A(1, b), A(0, 1), A(a * b, 1), A(-a, b), A(a, 1)],
'$\\lim\\limits_{X \\to 0} \\frac{\\sin(X)}{X} = 1$ (c\'est le nombre dérivé de $\\sin$ en $0$).',
`Fais apparaître $\\frac{\\sin(X)}{X}$ avec $X = ${this.coefStr(a, 'x')}$ : multiplie et divise par $${a}$.`,
`Pour $x \\neq 0$, $\\frac{${num}}{${this.coefStr(b, 'x')}} = ${this.frac(a, b)} \\times \\frac{\\sin(X)}{X}$ avec $X = ${this.coefStr(a, 'x')}$ qui tend vers $0$. Donc $\\ell = ${this.frac(a, b)} \\times 1 = ${this.frac(a, b)}$.`.replace(/1 \\times \\frac/, '\\frac').replace(/= 1 \\times 1 = 1\$/, '= 1$'));
}
const kind = this.randInt(0, 3);
const k = this.randChoice([1, 2, 3, -1, -2]); const c = this.randInt(2, 5);
let f; let ans; let ws; let h; let lam; let form;
if (kind === 0) {
const e = `e^{${K(k, '\\sin(x)')}}`;
f = e; lam = k; form = `\\lambda\\cos(x)${e}`; ans = `${K(k, '\\cos(x)')}${e}`; ws = [`\\cos(x)${e}`, `${K(-k, '\\cos(x)')}${e}`, `${K(k, '\\sin(x)')}${e}`, `e^{${K(k, '\\cos(x)')}}`]; h = '$(e^u)\' = u\'e^u$ avec $u(x) = ' + K(k, '\\sin(x)') + '$.';
} else if (kind === 1) {
const kx = this.coefStr(k, 'x^2');
f = `\\cos(${kx})`; lam = -2 * k; form = `\\lambda x\\sin(${kx})`; ans = `${this.coefStr(-2 * k, 'x')}\\sin(${kx})`; ws = [`-\\sin(${kx})`, `${this.coefStr(2 * k, 'x')}\\sin(${kx})`, `${this.coefStr(-2 * k, 'x')}\\cos(${kx})`, `${this.coefStr(-k, 'x')}\\sin(${kx})`]; h = '$(\\cos(u))\' = -u\'\\sin(u)$.';
} else if (kind === 2) {
f = `\\ln(${c} + \\cos(x))`; lam = -1; form = `\\frac{\\lambda\\sin(x)}{${c} + \\cos(x)}`; ans = `-\\frac{\\sin(x)}{${c} + \\cos(x)}`; ws = [`\\frac{\\sin(x)}{${c} + \\cos(x)}`, `\\frac{1}{${c} + \\cos(x)}`, `-\\frac{\\cos(x)}{${c} + \\cos(x)}`, `-\\frac{\\sin(x)}{(${c} + \\cos(x))^2}`]; h = `$(\\ln(u))' = \\frac{u'}{u}$, avec $u(x) = ${c} + \\cos(x) > 0$.`;
} else {
f = `\\sqrt{${c} + \\sin(x)}`; lam = '1/2'; form = `\\frac{\\lambda\\cos(x)}{\\sqrt{${c} + \\sin(x)}}`; ans = `\\frac{\\cos(x)}{2\\sqrt{${c} + \\sin(x)}}`; ws = [`\\frac{\\cos(x)}{\\sqrt{${c} + \\sin(x)}}`, `-\\frac{\\cos(x)}{2\\sqrt{${c} + \\sin(x)}}`, `\\frac{1}{2\\sqrt{${c} + \\sin(x)}}`, `\\frac{\\sin(x)}{2\\sqrt{${c} + \\sin(x)}}`]; h = `$(\\sqrt{u})' = \\frac{u'}{2\\sqrt{u}}$, avec $u(x) = ${c} + \\sin(x) > 0$.`;
}
return this._Tx(this.makeMcq(T, 3, 'Dérivée d\'une composée trigonométrique', 'Dériver une composée faisant intervenir $\\sin$ ou $\\cos$',
`Soit $f(x) = ${f}$ sur $\\mathbb{R}$. Déterminer $f'(x)$.`,
F(ans), ws.map(F),
'Repère la fonction intérieure $u$ et utilise $(g \\circ u)\' = u\' \\times g\'(u)$.',
h,
`En appliquant la formule de dérivation d'une composée : $f'(x) = ${ans}$.`),
lam, `On écrit $f'(x) = ${form}$ : saisir $\\lambda$ (entier ou fraction).`);
}
const ivs = this._TA9_ivs();
const r4 = Math.random();
if (r4 < 0.3) {
const k = this.randInt(2, 4);
const isSin = Math.random() < 0.5;
const [vt, v] = this.randChoice(this._TA9_vals().filter((e) => e[1] !== 0 || !isSin));
const ext = Math.abs(v) === 1;
const n = ext ? k : 2 * k;
const fn = `\\${isSin ? 'sin' : 'cos'}(${k}x)`;
return this.makeMcq(T, 4, 'Nombre de solutions d\'une équation trigonométrique',
'Utiliser la périodicité pour dénombrer les solutions',
`Combien l'équation $${fn} = ${vt}$ admet-elle de solutions dans l'intervalle $[0 ; 2\\pi[$ ?`,
`$${n}$`,
[n === 2 ? 4 : 2, ext ? 2 * k : k, n + 1, 2 * k + 2].filter((x, i, arr) => x !== n && arr.indexOf(x) === i).map((x) => `$${x}$`),
`Pose $X = ${k}x$ : quand $x$ parcourt $[0 ; 2\\pi[$, $X$ parcourt $[0 ; ${2 * k}\\pi[$.`,
`Sur un intervalle de longueur $2\\pi$, l'équation $\\${isSin ? 'sin' : 'cos'}(X) = ${vt}$ a ${ext ? 'une seule solution' : 'deux solutions'}.`,
`Avec $X = ${k}x$, il s'agit de résoudre $\\${isSin ? 'sin' : 'cos'}(X) = ${vt}$ pour $X \\in [0 ; ${2 * k}\\pi[$, intervalle formé de $${k}$ périodes. Sur chaque période, ${ext ? `$${vt}$ est une valeur extrême : une seule solution` : `il y a exactement deux solutions (points du cercle ${isSin ? 'd\'ordonnée' : 'd\'abscisse'} $${vt}$)`}. D'où $${k} \\times ${ext ? 1 : 2} = ${n}$ solutions pour $x$.`
);
}
if (r4 < 0.72) {
const isSin = Math.random() < 0.5;
const fn = isSin ? sin : cos;
const [vt, v] = this.randChoice(this._TA9_vals(false).filter((e) => !isSin || e[1] !== 0));
const op = this.randChoice(['\\ge', '\\le', '>', '<']);
const I = this.randChoice([ivs[0], ivs[1]]);
const cmp = { '\\ge': (x, y) => x >= y - 1e-12, '\\le': (x, y) => x <= y + 1e-12, '>': (x, y) => x > y + 1e-12, '<': (x, y) => x < y - 1e-12 };
const anti = { '\\ge': '<', '\\le': '>', '>': '\\le', '<': '\\ge' };
const flipS = { '\\ge': '>', '\\le': '<', '>': '\\ge', '<': '\\le' };
const S = (f2, w, o, J = I) => `$${this._TA9_ineq((x) => cmp[o](f2(x), w), (x) => f2(x) - w, J)}$`;
const ans = S(fn, v, op);
return this.makeMcq(T, 4, `Inéquation trigonométrique`, 'Résoudre une inéquation $\\cos(x) \\ge a$ ou $\\sin(x) \\le a$ sur un intervalle',
`Résoudre dans l'intervalle $I = ${I.tex}$ l'inéquation $\\${isSin ? 'sin' : 'cos'}(x) ${op} ${vt}$.`,
ans,
[S(fn, v, anti[op]), S(fn, -v, op), S(isSin ? cos : sin, v, op), S(fn, v, flipS[op]), S(fn, v, op, I === ivs[0] ? ivs[1] : ivs[0])],
`Résous d'abord l'équation $\\${isSin ? 'sin' : 'cos'}(x) = ${vt}$ dans $I$.`,
`Sur le cercle trigonométrique, repère les points ${isSin ? 'dont l\'ordonnée' : 'dont l\'abscisse'} est ${{ '\\ge': 'supérieure ou égale', '\\le': 'inférieure ou égale', '>': 'strictement supérieure', '<': 'strictement inférieure' }[op]} à $${vt}$.`,
`L'ensemble des solutions de l'équation $\\${isSin ? 'sin' : 'cos'}(x) = ${vt}$ dans $I$ est $${this._TA9_set(this._TA9_solve(fn, v, I), 'E')}$ : ses éléments délimitent les intervalles cherchés. En lisant le cercle trigonométrique (ou la courbe de $\\${isSin ? 'sin' : 'cos'}$ sur $I$), on obtient ${ans}${/^\$S = [\]\[]/.test(ans) && /[<>]/.test(op) ? ' (les éléments de $E$ sont exclus car l\'inégalité est stricte)' : ''}.`);
}
const [ct, c] = this.randChoice([['', 1], ['\\sqrt{2}', Math.SQRT2], ['\\sqrt{3}', Math.sqrt(3)]]);
const kind = this.randInt(0, 3);
const half = { 1: '\\frac{1}{2}', [Math.SQRT2]: '\\frac{\\sqrt{2}}{2}', [Math.sqrt(3)]: '\\frac{\\sqrt{3}}{2}' }[c];
const defs = [
{ f: `${ct}x - 2\\sin(x)`, d: `${ct || 1} - 2\\cos(x)`, g: (x) => c - 2 * cos(x), eq: `\\cos(x) \\le ${half}` },
{ f: `${ct}x + 2\\sin(x)`, d: `${ct || 1} + 2\\cos(x)`, g: (x) => c + 2 * cos(x), eq: `\\cos(x) \\ge -${half}` },
{ f: `${ct}x + 2\\cos(x)`, d: `${ct || 1} - 2\\sin(x)`, g: (x) => c - 2 * sin(x), eq: `\\sin(x) \\le ${half}` },
{ f: `${ct}x - 2\\cos(x)`, d: `${ct || 1} + 2\\sin(x)`, g: (x) => c + 2 * sin(x), eq: `\\sin(x) \\ge -${half}` }
];
const D = defs[kind];
const I = this.randChoice([ivs[6], ivs[1]]);
const S = (g, J = I) => `$${this._TA9_ineq((x) => g(x) >= -1e-12, g, J)}$`;
return this.makeMcq(T, 4, 'Signe de la dérivée et variations', 'Étudier le signe d\'une dérivée trigonométrique',
`Soit $f(x) = ${D.f}$ sur $I = ${I.tex}$. Déterminer l'ensemble $S$ des réels $x$ de $I$ tels que $f'(x) \\ge 0$ (ce qui donne les intervalles sur lesquels $f$ est croissante).`,
S(D.g),
[S((x) => -D.g(x)), S(defs[kind ^ 1].g), S(defs[kind ^ 2].g), S(defs[kind ^ 3].g)],
'Dérive : $\\sin\' = \\cos$ et $\\cos\' = -\\sin$.',
`$f'(x) = ${D.d}$, et $f'(x) \\ge 0 \\iff ${D.eq}$.`,
`$f'(x) = ${D.d}$. Or $f'(x) \\ge 0 \\iff ${D.eq}$. En lisant le cercle trigonométrique sur $I = ${I.tex}$, on obtient ${S(D.g)}.`);
},
_TA9_exact(ks) {
const ins = 'Saisir les solutions dans l\'ordre croissant, entre parenthèses et séparées par « ; » s\'il y en a plusieurs, par exemple (π/7;3π/7) (touche π ou « pi ») ; on peut aussi saisir leurs quotients par $\\pi$, par exemple (1/7;3/7). Une seule solution : la saisir seule ; aucune : saisir « aucune ».';
if (!ks.length) return ['aucune', ins];
const v = ks.map((k) => this._Tq(k, 12));
const p = v.map((x) => this._xpi(x));
return [v.length === 1 ? v[0] : v, ins, [p.length === 1 ? p[0] : `(${p.join(';')})`]];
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
const tex = (v) => String(cl(v)).replace('.', '{,}');
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
const piLab = (k) => {
if (k === 0) return '0';
const g = gcd(k, 4);
const n = k / g;
const d = 4 / g;
return `${n < 0 ? '-' : ''}${Math.abs(n) === 1 ? '' : Math.abs(n)}π${d > 1 ? '/' + d : ''}`;
};
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_g3Fine(f, t0, t1, X, Y, ymin, ymax, n = 200, color = this._G3_C1) {
let d = '';
let pen = false;
for (let i = 0; i <= n; i++) {
const t = t0 + ((t1 - t0) * i) / n;
const y = f(t);
if (!(y >= ymin - 1e-9 && y <= ymax + 1e-9)) { pen = false; continue; }
d += `${pen ? 'L' : 'M'} ${r2(X(t))} ${r2(Y(y))} `;
pen = true;
}
return `<path d="${d.trim()}" fill="none" stroke="${color}" stroke-width="2.2"/>`;
},
_g3Trig(q0, q1, ym, label, draw) {
const ux = 34;
const uy = 40;
const ml = 30;
const mt = 14;
const W = ml + (q1 - q0) * ux + 18;
const H = mt + 2 * ym * uy + 22;
const X = (t) => ml + ((2 * t) / Math.PI - q0) * ux;
const Y = (y) => mt + (ym - y) * uy;
const t0 = (q0 * Math.PI) / 2;
const t1 = (q1 * Math.PI) / 2;
let s = '';
for (let q = q0; q <= q1; q++) s += this._figL(r2(X((q * Math.PI) / 2)), Y(ym), r2(X((q * Math.PI) / 2)), Y(-ym), this._FIG_GRID);
for (let j = -2 * ym; j <= 2 * ym; j++) s += this._figL(X(t0), Y(j / 2), r2(X(t1)), Y(j / 2), this._FIG_GRID);
s += this._figL(X(t0), Y(0), r2(X(t1) + 10), Y(0), this._FIG_INK, 1.5) + this._figTip(r2(X(t1) + 12), Y(0), 0);
s += this._figL(r2(X(0)), Y(-ym), r2(X(0)), Y(ym) - 8, this._FIG_INK, 1.5) + this._figTip(r2(X(0)), Y(ym) - 10, -90);
for (let q = q0; q <= q1; q++) if (q) s += this._figT(r2(X((q * Math.PI) / 2)), Y(0) + 13, piLab(2 * q).replace('-', '−'), { size: 9 });
for (let j = -2 * ym; j <= 2 * ym; j++) if (j) s += this._figT(r2(X(0) - 4), Y(j / 2) + 3.5, lab(j / 2).replace('-', '−'), { size: 9, anchor: 'end' });
s += this._figT(r2(X(0) - 4), Y(0) + 13, '0', { size: 9, anchor: 'end' });
s += draw(X, Y, t0, t1);
return this._figWrap(r2(W), H, s, `${label} Repère : une graduation horizontale vaut π/2, une graduation verticale vaut 0,5.`, 340);
},
_g3TrigPts(f, q0, q1, stepQ) {
const out = [];
for (let k = 2 * q0; k <= 2 * q1; k += stepQ) out.push(`(${piLab(k)} ; ${lab(f((k * Math.PI) / 4))})`);
return out.join(', ');
},
_g3TrigTex(k, a, fn) {
return `${k === 1 ? '' : k === -1 ? '-' : k}\\${fn}(${a === 1 ? 'x' : a + 'x'})`;
},
_g3TA9par() {
const kind = this.randChoice(['imp', 'pair', 'ni']);
const h = this.randChoice([2, 3, 4]);
let k = this.randChoice([1, -1, 2, -2]);
let a = this.randChoice([1, 2]);
let c = 0;
let fn = kind === 'imp' ? 'sin' : kind === 'pair' ? 'cos' : 'sin';
if (kind === 'pair' && Math.random() < 0.4) { k = 1; c = this.randChoice([-0.5, 0.5]); }
if (kind === 'ni') { k = 1; a = 1; c = this.randChoice([-1, -0.5, 0.5, 1]); fn = 'sin'; }
const g = fn === 'sin' ? Math.sin : Math.cos;
const f = (t) => k * g(a * t) + c;
const ym = Math.ceil(2 * (Math.abs(k) + Math.abs(c))) / 2 + 0.5;
const stepQ = a === 2 ? 1 : 2;
const label = `Courbe de la fonction f sur [${piLab(-2 * h)} ; ${piLab(2 * h)}], passant par les points ${this._g3TrigPts(f, -h, h, stepQ)}.`;
const fig = this._g3Trig(-h, h, ym, label, (X, Y, t0, t1) => this._g3Fine(f, t0, t1, X, Y, -ym, ym, 40 * 2 * h));
const opt = { imp: '$f$ est impaire', pair: '$f$ est paire', ni: '$f$ n\'est ni paire ni impaire' };
const v = (t) => tex(f(t));
const x0 = a === 2 ? '\\frac{\\pi}{4}' : '\\frac{\\pi}{2}';
const t0 = a === 2 ? Math.PI / 4 : Math.PI / 2;
const why = {
imp: `la courbe est symétrique par rapport à l'origine du repère : par exemple $f\\left(-${x0}\\right) = ${v(-t0)}$ et $f\\left(${x0}\\right) = ${v(t0)}$ sont opposés, et plus généralement $f(-x) = -f(x)$`,
pair: `la courbe est symétrique par rapport à l'axe des ordonnées : par exemple $f\\left(-${x0}\\right) = f\\left(${x0}\\right) = ${v(t0)}$, et plus généralement $f(-x) = f(x)$`,
ni: `$f\\left(-${x0}\\right) = ${v(-t0)}$ et $f\\left(${x0}\\right) = ${v(t0)}$ ne sont ni égaux ni opposés : la courbe n'est symétrique ni par rapport à l'axe des ordonnées, ni par rapport à l'origine`
}[kind];
return this._xa('keep', 'TA9', 1, 'Parité conjecturée sur une courbe trigonométrique',
'Reconnaître graphiquement la parité d\'une fonction trigonométrique',
`La courbe ci-dessous représente une fonction $f$ définie sur $\\mathbb{R}$, tracée sur $[${this._TA9_pi(-h, 2)} ; ${this._TA9_pi(h, 2)}]$.\n${fig}Que peut-on conjecturer sur la parité de $f$ ?`,
opt[kind],
Object.keys(opt).filter((x) => x !== kind).map((x) => opt[x]).concat(['$f$ est à la fois paire et impaire']),
'Une fonction paire a une courbe symétrique par rapport à l\'axe des ordonnées ; une fonction impaire, une courbe symétrique par rapport à l\'origine.',
'Compare les ordonnées de deux points d\'abscisses opposées, par exemple de part et d\'autre de l\'axe des ordonnées.',
`On conjecture que ${opt[kind]} : ${why}.`);
},
_g3TA9nb() {
const fn = this.randChoice(['sin', 'cos']);
const g = fn === 'sin' ? Math.sin : Math.cos;
const q0 = this.randInt(-4, 0);
const q1 = Math.min(q0 + this.randInt(4, 8), 6);
if (q1 - q0 < 4 || q1 < 1) return this._g3TA9nb();
const big = Math.random() < 0.15;
const k = this.randChoice([-1, 1]) * (big ? 1.5 : 0.5);
const ym = big ? 2 : 1.5;
const t0 = (q0 * Math.PI) / 2;
const t1 = (q1 * Math.PI) / 2;
let n = 0;
const N = 4000;
for (let i = 0; i < N; i++) {
const u = t0 + ((t1 - t0) * i) / N;
const w = u + (t1 - t0) / N;
if ((g(u) - k) * (g(w) - k) < 0) n++;
}
const I = `[${this._TA9_pi(q0, 2)} ; ${this._TA9_pi(q1, 2)}]`;
const kt = `${k < 0 ? '-' : ''}${big ? '\\frac{3}{2}' : '\\frac{1}{2}'}`;
const nom = fn === 'sin' ? 'sinus' : 'cosinus';
const label = `Courbe de la fonction ${nom} sur [${piLab(2 * q0)} ; ${piLab(2 * q1)}] et droite en pointillés d'équation y = ${lab(k)}.`;
const fig = this._g3Trig(q0, q1, ym, label, (X, Y) => this._g3Fine(g, t0, t1, X, Y, -ym, ym, 60 * (q1 - q0)) + this._g3Dash(X(t0), Y(k), X(t1), Y(k)));
return this.makeExact('TA9', 2, `Nombre de solutions de $\\${fn}(x) = k$ lu sur la courbe`,
'Dénombrer graphiquement les solutions d\'une équation trigonométrique sur un intervalle',
`On a tracé ci-dessous la courbe de la fonction ${nom} sur $I = ${I}$ et la droite d'équation $y = ${kt}$.\n${fig}Combien de solutions l'équation $\\${fn}(x) = ${kt}$ admet-elle sur $I$ ?`,
String(n),
`Les solutions de $\\${fn}(x) = ${kt}$ sont les abscisses des points d'intersection de la courbe et de la droite.`,
big ? `Compare $${kt}$ aux valeurs extrêmes de la fonction ${nom}.` : 'Compte les intersections arche par arche, sans oublier les extrémités de l\'intervalle tracé.',
big ? `Pour tout réel $x$, $-1 \\le \\${fn}(x) \\le 1$ : la droite d'équation $y = ${kt}$ ne coupe pas la courbe. L'équation n'a aucune solution sur $I$ : la réponse est $0$.`
: `La droite d'équation $y = ${kt}$ coupe la courbe en $${n}$ points sur $I = ${I}$ (la fonction ${nom} est $2\\pi$-périodique : deux solutions par période). L'équation $\\${fn}(x) = ${kt}$ admet donc $${n}$ solutions sur $I$.`,
{ instruction: 'Saisir le nombre de solutions (un entier).' });
},
_g3TA9zer() {
const kind = this.randChoice(['sin1', 'sin2', 'cos1']);
const k = this.randChoice([1, -1, 2, -2]);
const a = kind === 'sin2' ? 2 : 1;
const fn = kind === 'cos1' ? 'cos' : 'sin';
const g = fn === 'sin' ? Math.sin : Math.cos;
const f = (t) => k * g(a * t);
const q0 = this.randInt(-4, 0);
const q1 = Math.min(q0 + this.randInt(3, 8), 6);
if (q1 - q0 < 3 || q1 < 1) return this._g3TA9zer();
const ym = Math.abs(k) + 0.5;
const stepQ = a === 2 ? 1 : 2;
const sol = [];
for (let q = q0; q <= q1; q++) if (Math.abs(f((q * Math.PI) / 2)) < 1e-9) sol.push(6 * q);
if (sol.length > 4) return this._g3TA9zer();
const I ={ lo: 6 * q0, hi: 6 * q1 };
const It = `[${this._TA9_pi(q0, 2)} ; ${this._TA9_pi(q1, 2)}]`;
const label = `Courbe de la fonction f sur [${piLab(2 * q0)} ; ${piLab(2 * q1)}], passant par les points ${this._g3TrigPts(f, q0, q1, stepQ)}.`;
const fig = this._g3Trig(q0, q1, ym, label, (X, Y, t0, t1) => this._g3Fine(f, t0, t1, X, Y, -ym, ym, 60 * (q1 - q0)));
const set = (ks) => `$${this._TA9_set(ks)}$`;
const ans = set(sol);
const inner = sol.filter((x) => x !== I.lo && x !== I.hi);
const ext = [];
for (let q = 2 * q0; q <= 2 * q1; q++) if (Math.abs(Math.abs(f((q * Math.PI) / 4)) - Math.abs(k)) < 1e-9) ext.push(3 * q);
const g2 = fn === 'sin' ? Math.cos : Math.sin;
const other = [];
for (let q = q0; q <= q1; q++) if (Math.abs(g2((a * q * Math.PI) / 2)) < 1e-9) other.push(6 * q);
const shifted = sol.map((x) => x + 6).filter((x) => x <= I.hi);
const mir = sol.map((x) => -x).filter((x) => x >= I.lo && x <= I.hi).sort((x, y) => x - y);
const both = sol.concat(ext).sort((x, y) => x - y);
const wr = [...new Set([set(inner), set(ext), set(other), set(shifted), set(mir), set(sol.filter((x) => x >= 0)), set(both)])].filter((s) => s !== ans);
return this._Tx(this.makeMcq('TA9', 3, 'Zéros d\'une fonction trigonométrique lus sur sa courbe',
'Résoudre graphiquement une équation trigonométrique sur un intervalle',
`La courbe ci-dessous représente une fonction $f$ définie sur $\\mathbb{R}$, tracée sur l'intervalle $I = ${It}$.\n${fig}Résoudre graphiquement l'équation $f(x) = 0$ sur $I$.`,
ans, wr,
'Les solutions de $f(x) = 0$ sont les abscisses des points où la courbe coupe l\'axe des abscisses.',
`L'intervalle $I = ${It}$ est fermé : regarde aussi ce qui se passe à ses extrémités.`,
`La courbe coupe (ou touche) l'axe des abscisses aux points d'abscisses ${sol.map((x) => `$${this._TA9_pi(x, 12)}$`).join(', ')}, qui sont des graduations de l'axe. Donc ${ans}.`),
...this._TA9_exact(sol));
},
_g3TA9expr() {
const fn = this.randChoice(['sin', 'cos']);
const k = this.randChoice([1, -1, 2, -2]);
const a = this.randChoice([1, 2]);
const g = fn === 'sin' ? Math.sin : Math.cos;
const f = (t) => k * g(a * t);
const [q0, q1] = this.randChoice([[-4, 4], [-2, 4], [-4, 2], [-2, 6]]);
const ym = Math.abs(k) + 0.5;
const label = `Courbe de la fonction f sur [${piLab(2 * q0)} ; ${piLab(2 * q1)}], passant par les points ${this._g3TrigPts(f, q0, q1, 1)}.`;
const fig = this._g3Trig(q0, q1, ym, label, (X, Y, t0, t1) => this._g3Fine(f, t0, t1, X, Y, -ym, ym, 60 * (q1 - q0)));
const E = (kk, aa, ff) => `$f(x) = ${this._g3TrigTex(kk, aa, ff)}$`;
const of = fn === 'sin' ? 'cos' : 'sin';
const ka = k > 0 ? 3 - k : -3 - k;
const wr = this.shuffleArray([E(k, a, of), E(k, 3 - a, fn), E(-k, a, fn), E(ka, a, fn)]);
const per = a === 1 ? '2\\pi' : '\\pi';
return this._xa('keep', 'TA9', 4, 'Reconnaître une fonction trigonométrique sur sa courbe',
'Relier amplitude, période et valeur en 0 à l\'expression $k\\sin(ax)$ ou $k\\cos(ax)$',
`La courbe ci-dessous représente une fonction $f$ définie sur $\\mathbb{R}$, de la forme $x \\mapsto k\\sin(ax)$ ou $x \\mapsto k\\cos(ax)$ avec $k$ réel non nul et $a$ entier strictement positif.\n${fig}Quelle est l'expression de $f(x)$ ?`,
E(k, a, fn),
wr.slice(0, 3),
'Trois lectures suffisent : la valeur en $0$, la valeur maximale et la période.',
`Une fonction $x \\mapsto k\\sin(ax)$ s'annule en $0$, une fonction $x \\mapsto k\\cos(ax)$ y vaut $k$ ; la période est $\\frac{2\\pi}{a}$.`,
`On lit $f(0) = ${f(0) === 0 ? 0 : k}$ : ${fn === 'sin' ? 'c\'est une fonction du type $k\\sin(ax)$' : `c'est une fonction du type $k\\cos(ax)$ avec $k = ${k}$`}. Les valeurs de $f$ restent entre $${-Math.abs(k)}$ et $${Math.abs(k)}$${fn === 'sin' ? ` et, juste après $0$, la courbe ${k > 0 ? 'monte' : 'descend'} : $k = ${k}$` : ''}. Le motif se répète tous les $${per}$, donc $\\frac{2\\pi}{a} = ${per}$ et $a = ${a}$. Ainsi ${E(k, a, fn)}.`);
}
});
reg('TA9', 1, '_g3TA9par');
reg('TA9', 2, '_g3TA9nb');
reg('TA9', 3, '_g3TA9zer');
reg('TA9', 4, '_g3TA9expr');
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const pm = (n) => (n < 0 ? `- ${-n}` : `+ ${n}`);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const XS = [-3, -1.5, 0.5, 1, 2, 4];
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_TA9() {
if (Math.random() < 0.6) {
const un = Math.random() < 0.5, a = rnd(2, 6), b = rnd(1, 6, [a]), m = rnd(2, 6), c = Math.random() < 0.5, sg = c ? '-' : '', f = c ? '\\cos' : '\\sin', g = c ? '\\sin' : '\\cos', K = (c ? -1 : 1) * m * a, A = un ? a + b : a, I = `${a}x + ${b}`;
return {
type: 'relations', sujet: 'dériver sinus et cosinus', intro: `Soit $f(x) = ${m}${f}(${I})$. ${nom()} calcule $f'(x)$, avec $u(x) = ${I}$.`, fausse: un ? 1 : 3, v: { xs: XS, radians: true, "u'": () => a, "f'": (x) => K * (c ? Math.sin(a * x + b) : Math.cos(a * x + b)) },
lignes: [`$u'(x) = ${A}$`, `$f'(x) = ${sg}${m} \\times ${A} \\times ${g}(${I})$`, `$f'(x) = ${sg}${m * A}${g}(${un ? I : `x + ${b}`})$`],
pourquoi: un ? `La dérivée de la constante $${b}$ est $0$, donc $u'(x) = ${a}$.` : `Multiplier par $${a}$ devant ne retire rien dans la parenthèse : on garde $${I}$.`,
correction: `$f'(x) = ${sg}${m} \\times ${a} \\times ${g}(${I}) = ${K}${g}(${I})$.`,
demande: `On écrit $f'(x) = k${g}(${I})$. Combien vaut $k$ ?`, reponse: K, cible: `${sg}${m}*${a}`,
indice: 'Refais chaque ligne : la dérivée de $u$, puis la formule, puis le produit.', indice2: c ? '$(\\cos u)\' = -u\'\\sin u$.' : '$(\\sin u)\' = u\'\\cos u$.'
};
}
if (Math.random() < 0.6) {
const L = pick([1, 1, 2, 2, 2, 3, 3, 4, 4, 4]), h = Math.random() < 0.5, p = rnd(2, 5), q = rnd(2, 5, [p]), m = rnd(2, 6), n = rnd(2, 6), A = m * p, B = n * q, sc = `\\sin(${p}x)`, cs = `\\cos(${q}x)`;
const u = L === 1 ? (h ? A : -m) : -A, w = L === 2 ? (h ? -B : n) : B, f = L === 3 ? (h ? `${u}${sc} - ${B}${cs}` : `${B - A}\\sin(${p}x)\\cos(${q}x)`) : `${u}${sc} ${pm(w)}${cs}`;
if (B === A || (L === 3 && !h && Math.abs(B - A) === 1)) return this.erreur_TA9();
const fin0 = L === 4 ? (h ? `${-A} + ${B} = ${B - A}` : `${-A} + 0 = ${-A}`) : L === 3 ? (h ? `0 - ${B} = ${-B}` : `${B - A} \\times 0 \\times 1 = 0`) : `0 ${pm(w)} = ${w}`;
return {
type: 'relations', sujet: 'dériver sinus et cosinus', intro: `Soit $f(x) = ${m}\\cos(${p}x) + ${n}\\sin(${q}x)$. ${nom()} calcule $f'(x)$, puis $f'(0)$. On pose $u(x) = ${m}\\cos(${p}x)$ et $v(x) = ${n}\\sin(${q}x)$.`, fausse: L, v: { xs: XS, radians: true, "u'": (x) => -A * Math.sin(p * x), "v'": (x) => B * Math.cos(q * x), "f'": (x) => B * Math.cos(q * x) - A * Math.sin(p * x) },
lignes: [`$u'(x) = ${u}${sc}$`, `$v'(x) = ${w}${cs}$`, `$f'(x) = ${f}$`, `$f'(0) = ${fin0}$`],
pourquoi: L === 1 ? (h ? 'La dérivée du cosinus est **l\'opposé** du sinus.' : `Il manque le facteur $${p}$, dérivée de $${p}x$.`) : L === 2 ? (h ? 'La dérivée du sinus est le cosinus, sans signe moins.' : `Il manque le facteur $${q}$, dérivée de $${q}x$.`) : L === 3 ? (h ? 'La dérivée d\'une somme est la **somme** des dérivées.' : 'On ne réunit pas un sinus et un cosinus en un seul terme : la dérivée est une somme de deux termes.') : h ? '$\\sin(0) = 0$ : le premier terme est nul.' : '$\\sin(0) = 0$ et $\\cos(0) = 1$ : les deux valeurs sont échangées.',
correction: `$f'(x) = ${-A}${sc} + ${B}${cs}$, donc $f'(0) = ${-A} \\times 0 + ${B} \\times 1 = ${B}$.`,
demande: L === 4 ? 'Combien vaut $f\'(0)$ ?' : `On écrit $f'(x) = \\alpha${sc} + \\beta${cs}$. Combien vaut $${L === 1 ? '\\alpha' : '\\beta'}$ ?`, reponse: L === 1 ? -A : B, cible: L === 1 ? `-${m}*${p}` : `${n}*${q}`,
indice: 'Dérive toi-même chacun des deux termes, puis compare avec chaque ligne.', indice2: '$(\\cos u)\' = -u\'\\sin u$ et $(\\sin u)\' = u\'\\cos u$. Contrôle aussi la somme, puis les valeurs en $0$.'
};
}
const a = rnd(2, 6), m = rnd(2, 6), s = Math.random() < 0.5;
return {
type: 'relations', sujet: 'dériver sinus et cosinus', intro: `Soit $f(x) = ${m}\\cos(${a}x)$. ${nom()} calcule $f'(x)$, avec $u(x) = ${a}x$.`, fausse: 2, v: { xs: XS, radians: true, "u'": () => a, "f'": (x) => -m * a * Math.sin(a * x) },
lignes: [`$u'(x) = ${a}$`, s ? `$f'(x) = ${m} \\times ${a} \\times \\sin(${a}x)$` : `$f'(x) = -${m}\\sin(${a}x)$`].concat(s ? [`$f'(x) = ${m * a}\\sin(${a}x)$`] : []),
pourquoi: s ? 'La dérivée du cosinus est **l\'opposé** du sinus.' : `Il manque le facteur $u'(x) = ${a}$.`,
correction: `$f'(x) = ${m} \\times ${a} \\times (-\\sin(${a}x)) = -${m * a}\\sin(${a}x)$.`,
demande: `On écrit $f'(x) = k\\sin(${a}x)$. Combien vaut $k$ ?`, reponse: -m * a, cible: `-${m}*${a}`,
indice: 'La fonction cosinus est décroissante juste après $0$ : quel est le signe de sa dérivée ?', indice2: '$(\\cos u)\' = -u\'\\sin u$.'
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
const fig = G.atelierFigures.fig;
const repere = G.atelierFigures.repere;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const cercle = G.atelierFigures.cercle;
const point = G.atelierFigures.point;
const ligne = G.atelierFigures.ligne;
const fleche = G.atelierFigures.fleche;
const polygone = G.atelierFigures.polygone;
const angle = G.atelierFigures.angle;
const PI = Math.PI, R3 = Math.sqrt(3), abs = Math.abs;
const K = (c, e) => (c === 1 ? e : c === -1 ? `-${e}` : `${nb(c)}${e}`);
const arr = (x, d) => Math.round(x * 10 ** d) / 10 ** d;
const piT = (n, d = 1) => { const [a, b] = rep(n, d).split('/'), u = a === '0' ? '0' : a.replace(/^(-?)1?$/, '$1') + '\\pi'; return b ? u.replace(/^(-?)(.*)$/, (_, m, v) => `${m}\\dfrac{${v}}{${b}}`) : u; };
const piR = (n, d = 1) => { const [a, b] = rep(n, d).split('/'); return (a === '0' ? '0' : `${a === '1' ? '' : a === '-1' ? '-' : a}π`) + (b ? `/${b}` : ''); };
const VAL = [['0', 0], ['\\frac{1}{2}', 0.5], ['\\frac{\\sqrt{2}}{2}', Math.SQRT1_2], ['\\frac{\\sqrt{3}}{2}', R3 / 2], ['1', 1]].flatMap(([t, v]) => (v ? [[t, v], ['-' + t, -v]] : [[t, v]]));
const IV = [['[0 ; 2\\pi[', 0, 24, 1, 0], [']-\\pi ; \\pi]', -12, 12, 0, 1], ['[0 ; \\pi]', 0, 12, 1, 1], ['\\left[-\\frac{\\pi}{2} ; \\frac{\\pi}{2}\\right]', -6, 6, 1, 1], ['[-\\pi ; 0]', -12, 0, 1, 1], ['[\\pi ; 3\\pi]', 12, 36, 1, 1], ['[0 ; 2\\pi]', 0, 24, 1, 1]].map(([tex, lo, hi, lc, rc]) => ({ tex, lo, hi, dans: (k) => (lc ? k >= lo : k > lo) && (rc ? k <= hi : k < hi) }));
const tous = (I) => Array.from({ length: I.hi - I.lo + 1 }, (_, i) => I.lo + i), resout = (f, v, I) => tous(I).filter((k) => I.dans(k) && abs(f(k * PI / 12) - v) < 1e-9);
const zones = (ok, g, I) => {
const B = tous(I).filter((k) => k === I.lo || k === I.hi || abs(g(k * PI / 12)) < 1e-9), inc = (k) => I.dans(k) && ok(k * PI / 12), P = [];
B.slice(1).forEach((b, i) => { const a = B[i], z = P[P.length - 1]; if (ok((a + b) * PI / 24)) { if (z && z[1] === a && inc(a)) z[1] = b; else P.push([a, b]); } });
return P.map(([a, b]) => `${inc(a) ? '[' : ']'}${piR(a, 12)};${piR(b, 12)}${inc(b) ? ']' : '['}`).join('∪');
};
const tape = (s) => s.replace(/^S = /, '').replace(/\\d?frac\{([^{}]*)\}\{(\d+)\}/g, '$1/$2').replace(/\\left|\\right|\s/g, '').replace(/\\cup/g, '∪').replace(/\\pi/g, 'π');
const valeurs = (ks) => (ks.length === 1 ? [rep(ks[0], 12), piR(ks[0], 12)] : [`(${ks.map((k) => rep(k, 12)).join(';')})`, `(${ks.map((k) => piR(k, 12)).join(';')})`]);
const lireSet = (s) => { const m = s.match(/\\\{(.*?)\\right/); return m ? m[1].split(' ; ').map((t) => { const v = t.match(/^(-?)(?:\\d?frac\{(\d*)\\pi\}\{(\d+)\}|(\d*)\\pi|0)$/); return v && /pi/.test(t) ? (v[1] ? -12 : 12) * (v[2] || v[4] || 1) / (v[3] || 1) : 0; }) : []; };
const M_AXE = { cos: 'Le cosinus se lit sur l\'axe horizontal du cercle : c\'est une abscisse. Tu as cherché les points d\'après leur ordonnée.', sin: 'Le sinus se lit sur l\'axe vertical du cercle : c\'est une ordonnée. Tu as cherché les points d\'après leur abscisse.' };
function equation(q) {
const [, tex, eq, fn] = q.statement.match(/(?:I = |dans \$)([^$]*)\$ (?:l'équation|de l'équation) \$([^$]*\\(cos|sin)\(x\)[^$]*)\$/) || [];
const I = IV.find((i) => i.tex === tex); if (!I) return [];
const membre = (m) => {
let a = 0, b = 0; const d = /frac/.test(m) ? 2 : 1;
for (const [u, s, n, z, x] of m.replace(/\\frac\{(.*?)\}\{2\}/, '$1').replace(/\s/g, '').matchAll(/([+-]?)(\d*)(?:\\sqrt\{(\d)\})?(\\(?:cos|sin)\(x\))?/g)) if (u) { const c = (s === '-' ? -1 : 1) * (n || 1) * Math.sqrt(z || 1); if (x) a += c; else b += c / d; }
return [a, b];
};
const [[a1, b1], [a2, b2]] = eq.split('=').map(membre), A = a1 - a2, B = b2 - b1, w = B / A, hors = abs(w) > 1.001;
const f = Math[fn], g = Math[fn === 'cos' ? 'sin' : 'cos'], sol = (h, u, J = I) => resout(h, u, J), bon = sol(f, w), dedans = I.dans, ok = (h, u, k) => abs(h(k * PI / 12) - u) < 1e-9;
const dire = (l) => {
if (hors) return `Calcule d'abord la valeur que doit prendre $\\${fn}(x)$. Remplace ensuite $x$ par ta réponse dans l'équation : l'égalité est-elle vraie ?`;
if (!l.length) return abs(B) > 1.001 && abs(B - w) > 1e-9 ? `Un nombre multiplie $\\${fn}(x)$ dans l'équation. As-tu divisé les deux membres par ce nombre avant de chercher les points du cercle ?` : `La valeur cherchée est entre $-1$ et $1$ : des points du cercle conviennent. As-tu cherché, en ajoutant ou en retirant $2\\pi$, ceux qui tombent dans $I$ ?`;
if (l.some((k) => !dedans(k))) return `Relis l'intervalle, puis replace chacune de tes valeurs : est-elle bien entre les deux bornes ? Ajouter ou retirer $2\\pi$ donne le même point du cercle.`;
if (l.every((k) => ok(f, w, k))) return 'Le cercle a souvent deux points qui conviennent, et un intervalle peut contenir plusieurs tours. As-tu parcouru tout l\'intervalle, d\'une borne à l\'autre ?';
if (w && l.every((k) => ok(f, -w, k))) return `Ces réels donnent la valeur opposée. Regarde le signe du nombre : ${fn === 'cos' ? 'à droite ou à gauche de l\'axe vertical ?' : 'au-dessus ou au-dessous de l\'axe horizontal ?'}`;
if (l.every((k) => ok(g, w, k))) return M_AXE[fn];
return fn === 'cos' ? 'Calcule le cosinus de chacune de tes valeurs. Deux points de même cosinus sont symétriques par rapport à l\'axe des abscisses : $\\alpha$ et $-\\alpha$.' : 'Calcule le sinus de chacune de tes valeurs. Deux points de même sinus sont symétriques par rapport à l\'axe des ordonnées : $\\alpha$ et $\\pi - \\alpha$.';
};
if (q.options) return q.options.filter((_, i) => i !== q.correctIndex).map((c) => ({ a: c, m: dire(lireSet(c)) }));
const a = bon[0] || 0, S = [sol(g, w), sol(f, -w), bon.slice(0, 1), bon.slice(1), sol(f, w, IV[0]), sol(f, w, IV[1]), [-a, a].sort((x, y) => x - y), [a, 12 - a].sort((x, y) => x - y)];
if (hors) return [{ a: [[0], [12], [6], [18], [0, 12], [6, 18], ...[0.5, Math.SQRT1_2, R3 / 2].flatMap((u) => [sol(f, u), sol(f, -u)])].flatMap(valeurs), m: dire([]) }];
const vus = new Set([String(bon)]), brut = abs(B - w) < 1e-9 ? [] : sol(f, B), nonDiv = brut.length ? [{ a: valeurs(brut), m: `Un nombre multiplie $\\${fn}(x)$ dans l'équation. As-tu divisé les deux membres par ce nombre avant de chercher les points du cercle ?` }] : [];
if (nonDiv.length) vus.add(String(brut));
return nonDiv.concat(S.filter((l) => l.length && l[0] !== l[1] && !vus.has(String(l)) && vus.add(String(l))).map((l) => ({ a: valeurs(l), m: dire(l) }))).concat(bon.length ? [{ a: 'aucune', m: dire([]) }] : []);
}
function inequation(q) {
const s = q.statement, der = /f'\(x\)/.test(s), I = IV.find((i) => i.tex === (s.match(/I = ([^$]*)\$/) || s.match(/dans \$([^$]*)\$ de l'inéquation/) || [])[1]);
let f, v, op = '\\ge', C1, l;
if (der) {
const m = s.match(/f\(x\) = (\\sqrt\{\d\})?x ([+-]) 2\\(sin|cos)/); if (!m || !I) return [];
const c = m[1] ? Math.sqrt(+m[1][6]) : 1, e = m[2] === '+' ? 2 : -2, h = m[3] === 'sin' ? Math.cos : Math.sin, r = m[3] === 'sin' ? e : -e;
const E = (u, w) => zones((x) => c + u * w(x) >= -1e-12, (x) => c + u * w(x), I), N = zones((x) => c + r * h(x) <= 1e-12, (x) => c + r * h(x), I);
l = [[N, 'Sur ces intervalles, la dérivée est négative. Remplace $x$ par $0$ ou par une valeur simple dans $f\'(x)$ pour contrôler son signe.'],
[E(-r, h), m[3] === 'cos' ? 'Vérifie le signe de la dérivée : celle de $\\cos$ est $-\\sin$, avec un signe moins.' : 'Vérifie le signe de la dérivée : celle de $\\sin$ est $\\cos$, sans signe moins.'],
[E(r, m[3] === 'sin' ? Math.sin : Math.cos), 'As-tu bien dérivé ? Sinus et cosinus s\'échangent quand on dérive.'], [E(-r, m[3] === 'sin' ? Math.sin : Math.cos), 'As-tu bien dérivé ? Sinus et cosinus s\'échangent quand on dérive.']];
} else {
const m = s.match(/\\(cos|sin)\(x\) (\\ge|\\le|>|<) ([^$]*)\$/), w = m && VAL.find((x) => x[0] === m[3]); if (!w || !I) return [];
f = Math[m[1]]; [, , op] = m; [, v] = w; C1 = { '\\ge': (x, y) => x >= y - 1e-12, '\\le': (x, y) => x <= y + 1e-12, '>': (x, y) => x > y + 1e-12, '<': (x, y) => x < y - 1e-12 };
const S = (h, u, o, J = I) => zones((x) => C1[o](h(x), u), (x) => h(x) - u, J), g = m[1] === 'cos' ? Math.sin : Math.cos, sup = /ge|>/.test(op), bord = { '\\ge': '>', '\\le': '<', '>': '\\ge', '<': '\\le' }, ici = I.lo === 0;
const sens = `Prends une valeur dans ton ensemble et calcule son ${m[1] === 'cos' ? 'cosinus' : 'sinus'} : est-il plus ${sup ? 'grand' : 'petit'} que le nombre donné ?`;
l = [[S(f, v, op.length > 1 ? (sup ? '<' : '>') : sup ? '\\le' : '\\ge'), sens], [S(f, v, op.length > 1 ? (sup ? '\\le' : '\\ge') : sup ? '<' : '>'), sens],
[S(f, v, bord[op]), 'Relis le symbole de l\'inégalité : les réels où il y a égalité sont-ils solutions ? Cela décide du sens des crochets.'],
[S(f, -v, op), 'Vérifie le signe du nombre donné, puis replace la droite sur le cercle avant de choisir l\'arc.'], [S(g, v, op), M_AXE[m[1]]],
[S(f, v, op, IV[ici ? 1 : 0]), 'Relis l\'intervalle de l\'énoncé : toutes tes bornes doivent être dedans. Ajouter ou retirer $2\\pi$ donne le même point du cercle.']];
if (sup && v === 0.5 && m[1] === 'sin') l.push(['[π/6;π]', 'Près de $\\pi$, que vaut le sinus ? Suis le point sur le cercle : il finit par redescendre.']);
}
const juste = q.options && q.options[q.correctIndex];
if (q.options) return q.options.filter((c) => c !== juste).map((c) => { const t = l.find(([e]) => e === tape(c.replace(/\$/g, ''))); return t && { a: c, m: t[1] }; }).filter(Boolean);
const Z = String(q.answer).split('∪'), vus = new Set([q.answer]);
if (Z.length > 1) Z.forEach((z) => l.push([z, 'Suis le point sur le cercle, d\'une borne de $I$ à l\'autre : combien de fois entre-t-il dans la zone cherchée ?']));
return l.filter(([e]) => e && !vus.has(e) && vus.add(e)).map(([a, m]) => ({ a, m }));
}
function derivee(q) {
const m = q.statement.match(/f\(x\) = (-?\d*)\\(sin|cos)\((-?\d*)x([^)]*)\)/); if (!m) return [];
const co = (t) => (t === '' ? 1 : t === '-' ? -1 : +t), k = co(m[1]), a = co(m[3]), S = m[2] === 'sin', d = S ? k * a : -k * a, autre = S ? 'cos' : 'sin';
const garde = `Quand on dérive, sinus et cosinus s'échangent : la dérivée de $\\${m[2]}$ ne contient plus $\\${m[2]}$.`, facteur = 'Il faut aussi multiplier par la dérivée de l\'intérieur, le coefficient de $x$ dans la parenthèse.';
const signe = 'Refais le signe : la dérivée de $\\cos$ est $-\\sin$, celle de $\\sin$ est $\\cos$. Tiens compte aussi du signe de chaque coefficient.';
if (q.options) return q.options.filter((_, i) => i !== q.correctIndex).map((c) => {
const o = c.match(/= (-?\d*)\\(sin|cos)\((-?\d*)x([^)]*)\)/); if (!o) return null;
return { a: c, m: o[2] !== autre ? garde : o[4] !== m[4] ? 'L\'intérieur de la parenthèse ne change pas quand on dérive une composée : on le recopie en entier.' : abs(co(o[1])) !== abs(d) ? facteur : signe };
}).filter(Boolean);
const cp = (u) => (S ? `(0;${u})` : `(${u};0)`), non = (u) => (S ? `(${u};0)` : `(0;${u})`);
return [{ a: cp(-d), m: signe }, { a: [cp(k), cp(-k)].filter((t) => t !== cp(d) && t !== cp(-d)), m: facteur }, { a: [non(d), non(-d), non(k), non(-k)].filter((t, i, l) => l.indexOf(t) === i), m: `${garde} Relis aussi l'ordre de saisie : d'abord le coefficient de $\\sin$, puis celui de $\\cos$.` }].filter((x) => x.a.length);
}
function produit(q) {
const m = q.statement.match(/f\(x\) = \(?(-?\d*)x(?: ([+-]) (\d+))?\)?\\(sin|cos)\(x\)/); if (!m) return [];
const a = m[1] === '' ? 1 : m[1] === '-' ? -1 : +m[1], b = m[3] ? (m[2] === '-' ? -m[3] : +m[3]) : 0, S = m[4] === 'sin';
const t = ['La dérivée d\'un produit n\'est pas le produit des dérivées : $(uv)\' = u\'v + uv\'$, une somme de deux termes.', 'La formule $(uv)\' = u\'v + uv\'$ a deux termes. As-tu dérivé aussi le premier facteur ?', 'Refais le signe du second terme : la dérivée de $\\cos$ est $-\\sin$, celle de $\\sin$ est $\\cos$.', 'Dans $u\'v + uv\'$, chaque terme ne contient qu\'une seule dérivée. Relis quelle fonction va avec $u\'$, et laquelle va avec $u$.'];
if (q.options) return q.options.filter((_, i) => i !== q.correctIndex).map((c) => { const o = c.match(/= (.*?)\\(sin|cos)\(x\)(.*)/); return o && { a: c, m: !/sin|cos/.test(o[3]) ? t[/x/.test(o[1]) ? 1 : 0] : t[o[2] === m[4] ? 2 : 3] }; }).filter(Boolean);
const z = (...l) => `(${l.map((x) => (x === 0 ? 0 : x)).join(';')})`;
return S ? [{ a: z(0, 0, 0, a), m: t[0] }, { a: z(0, 0, a, b), m: t[1] }, { a: z(0, a, -a, -b), m: t[2] }, { a: [z(a, b, 0, a)], m: t[3] }, { a: z(a, b, a, 0), m: 'Relis l\'ordre de saisie : dans chaque parenthèse, d\'abord le coefficient de $x$, puis le terme constant.' }]
: [{ a: z(0, -a, 0, 0), m: t[0] }, { a: z(-a, -b, 0, 0), m: t[1] }, { a: z(a, b, 0, a), m: t[2] }, { a: [z(0, -a, a, b)], m: t[3] }];
}
const nomParite = (c) => (/la fois/.test(c) ? 0 : /ni paire/.test(c) ? 1 : /impaire/.test(c) ? 2 : 3);
const M_PAR = ['Seule la fonction nulle est à la fois paire et impaire. Compare $f(-x)$ à $f(x)$, puis à $-f(x)$, sur un exemple.', 'Pour écarter les deux cas, il faut un exemple où $f(-x)$ n\'est égal ni à $f(x)$ ni à $-f(x)$. En as-tu trouvé un ?',
'Pour une fonction impaire, $f(-x)$ et $f(x)$ sont toujours opposés. Prends deux abscisses opposées et compare les deux valeurs.', 'Pour une fonction paire, $f(-x)$ et $f(x)$ sont toujours égaux. Prends deux abscisses opposées et compare les deux valeurs.'];
const uniques = (l, bon) => { const vus = new Set([bon]); return l.map(({ a, m }) => ({ a: [].concat(a).filter((t) => !vus.has(t) && vus.add(t)), m })).filter((x) => x.a.length); };
function fautes(q, o) {
const s = q.statement, t = q.title, faux = (g) => q.options.filter((_, i) => i !== q.correctIndex).map((c) => ({ a: c, m: g(c) })).filter((x) => x.m);
if (/^Dérivée de /.test(t)) return derivee(q);
if (/^Dérivée d'un produit/.test(t)) return produit(q);
if (/^Équation \$/.test(t)) return equation(q);
if (/^Inéquation|^Signe de la dérivée/.test(t)) return inequation(q);
if (/^Parité (conj|et fonc)/.test(t)) return faux((c) => M_PAR[nomParite(c)]);
if (/^Période d'une fonction/.test(t)) {
const a = Math.abs(s.match(/(?:sin|cos)\((-?\d+)x/)[1]);
const l = [[2, 1, `$2\\pi$ est la période de $\\sin(x)$ et de $\\cos(x)$. Ici, le coefficient de $x$ est $${a}$ : le motif se répète plus souvent.`], [a, 1, `$${a}$ est le coefficient de $x$, pas la période. On cherche $T$ tel que $${a}T$ soit égal à $2\\pi$.`], [2 * a, 1, `Tu as multiplié $2\\pi$ par $${a}$. Quand $x$ est multiplié par $${a}$, la vague va plus vite : sa période est plus courte.`],
[1, a, `Au bout de ce temps, la parenthèse n'a augmenté que de $\\pi$, un demi-tour. Il faut un tour complet.`], [4, a, 'Après cette durée, le motif s\'est bien répété, mais plusieurs fois. On demande la **plus petite** période.'], [a, 2, `Tu as inversé la fraction : on résout $${a}T = 2\\pi$, donc on divise $2\\pi$ par le coefficient de $x$.`]];
return q.options ? faux((c) => (l.find(([n, d]) => tape(c.replace(/\$|T = /g, '')) === piR(n, d)) || [])[2]) : l.map(([n, d, m]) => ({ a: [rep(n, d), piR(n, d)], m }));
}
if (/^Nombre de solutions de/.test(t)) {
const m = s.match(/Courbe de la fonction (\w+) sur \[(\S+) ; (\S+)\][^=]*= (\S+)\./); if (!m) return [];
const lu = (x) => { const v = x.replace('−', '-').match(/^(-?)(\d*)(π?)(?:\/(\d+))?$/); return v && v[3] ? (v[1] ? -1 : 1) * (v[2] || 1) / (v[4] || 1) * PI : 0; };
const f = m[1] === 'sinus' ? Math.sin : Math.cos, k = parseFloat(m[4].replace(',', '.').replace('−', '-')), [u, w] = [lu(m[2]), lu(m[3])];
const compte = (v) => { let n = 0; for (let i = 0; i <= 2000; i++) { const x = u + (w - u) * i / 2000; if (abs(f(x) - v) < 1e-9 || (i && (f(x - (w - u) / 2000) - v) * (f(x) - v) < 0 && abs(f(x - (w - u) / 2000) - v) > 1e-9)) n++; } return n; };
if (abs(k) > 1) return [{ a: ['1', '2', '3', '4', '5'], m: 'Suis la droite en pointillés d\'un bout à l\'autre. Compare sa hauteur aux valeurs extrêmes de la courbe.' }];
return [{ a: String(compte(0)), m: 'C\'est le nombre de points où la courbe rencontre l\'axe des abscisses. On compte les rencontres avec la droite en pointillés.' }, { a: String(compte(-k)), m: 'Regarde bien la hauteur de la droite en pointillés : est-elle au-dessus ou au-dessous de l\'axe des abscisses ?' }, { a: '2', m: 'Deux solutions, c\'est ce qu\'on trouve sur **une** période, de longueur $2\\pi$. Quelle est la longueur de $I$ ?' }, { a: '1', m: 'Sur le cercle, deux points ont en général le même sinus ou le même cosinus. Suis la droite en pointillés jusqu\'au bout.' }].filter((x) => x.a !== q.answer);
}
if (/^Zéros d'une fonction/.test(t)) {
const P = [...(s.match(/passant par les points (.*?)\. Repère/) || ['', ''])[1].matchAll(/\((\S+) ; (\S+)\)/g)].map((m) => { const v = m[1].replace('−', '-').match(/^(-?)(\d*)(π?)(?:\/(\d+))?$/); return [v && v[3] ? (v[1] ? -12 : 12) * (v[2] || 1) / (v[4] || 1) : 0, parseFloat(m[2].replace(',', '.').replace('−', '-'))]; });
const max = Math.max(...P.map((p) => abs(p[1]))), sol = P.filter((p) => p[1] === 0).map((p) => p[0]), ext = P.filter((p) => abs(p[1]) === max).map((p) => p[0]), bouts = [P[0], P[P.length - 1]].map((p) => p && p[0]);
const dire = (l) => (l.some((k) => ext.includes(k)) ? 'À certaines de ces abscisses, la courbe est à un sommet ou à un creux. On cherche les points situés **sur** l\'axe des abscisses.' : l.every((k) => sol.includes(k)) ? 'Parcours tout l\'axe, des valeurs négatives jusqu\'aux deux extrémités de l\'intervalle, qui en font partie.' : 'Lis les graduations : une graduation vaut $\\dfrac{\\pi}{2}$. Vérifie qu\'à chacune de tes abscisses la courbe est sur l\'axe.');
if (q.options) return faux((c) => dire(lireSet(c)));
return [sol.filter((k) => !bouts.includes(k)), sol.filter((k) => k > 0), sol.filter((k) => k >= 0), ext].filter((l) => l.length && String(l) !== String(sol)).map((l) => ({ a: valeurs(l), m: dire(l) }));
}
if (/^Dérivée d'une composée/.test(t)) {
const inter = 'La fonction du dehors se dérive aussi, mais son intérieur ne change pas. Relis la formule rappelée dans l\'indice.', num = 'Au numérateur, on attend la dérivée de l\'intérieur $u$. La dérivée d\'une constante est $0$, et sinus et cosinus s\'échangent.';
if (q.options) { const bon = q.options[q.correctIndex]; return faux((c) => (/ln/.test(s) ? (/\^2/.test(c) ? 'Le carré au dénominateur vient de la dérivée de $\\dfrac{1}{u}$. Pour $\\ln(u)$, la formule est $\\dfrac{u\'}{u}$.' : /\{\\sin/.test(c) ? 'La dérivée de $\\cos$ est $-\\sin$ : as-tu gardé le signe moins ?' : num)
: /sqrt/.test(s) ? (!/\{2\\sqrt/.test(c) ? 'La dérivée de $\\sqrt{u}$ est $\\dfrac{u\'}{2\\sqrt{u}}$ : relis le dénominateur.' : /= -/.test(c) ? 'La dérivée de $\\sin$ est $\\cos$, sans signe moins.' : num)
: /e\^/.test(s) ? (!/\}\}?e|\)e/.test(c) || c.split('e^')[1] !== bon.split('e^')[1] ? 'L\'exposant ne change pas quand on dérive $e^u$ : on le recopie, et on multiplie par $u\'$.' : /\\sin\(x\)e/.test(c) ? 'Devant l\'exponentielle, on attend $u\'$ : sinus et cosinus s\'échangent quand on dérive.' : 'Devant l\'exponentielle, on attend $u\'$, avec son coefficient et son signe. Dérive l\'exposant seul.')
: /\\cos\(/.test(c) ? 'La dérivée de $\\cos(u)$ contient $\\sin(u)$, et non $\\cos(u)$.' : 'On multiplie par $u\'$, la dérivée de $x^2$ avec son coefficient, et la dérivée de $\\cos$ est $-\\sin$.')); }
if (/ln/.test(s)) return [{ a: '1', m: 'La dérivée de $\\cos$ est $-\\sin$ : as-tu gardé le signe moins ?' }];
if (/sqrt/.test(s)) return [{ a: ['1', '2'], m: 'La dérivée de $\\sqrt{u}$ est $\\dfrac{u\'}{2\\sqrt{u}}$ : relis le dénominateur.' }, { a: ['-1/2', '-1'], m: 'La dérivée de $\\sin$ est $\\cos$, sans signe moins.' }];
const v = s.match(/(?:e\^\{|\\cos\()(-?\d*)/)[1], k = v === '' ? 1 : v === '-' ? -1 : +v;
return /e\^/.test(s) ? [{ a: String(-k), m: 'Refais le signe : la dérivée de $\\sin$ est $\\cos$, sans signe moins.' }, { a: '1', m: 'Devant l\'exponentielle, on attend la dérivée de tout l\'exposant, avec son coefficient.' }] : [{ a: String(2 * k), m: 'Refais le signe : la dérivée de $\\cos$ est $-\\sin$.' }, { a: [String(-k), String(k)], m: 'La dérivée de $x^2$ est $2x$ : as-tu compté ce $2$ ?' }, { a: ['-2', '2'], m: 'L\'intérieur a un coefficient devant $x^2$ : il reste quand on dérive.' }];
}
if (/^Pour aller plus loin : limite/.test(t)) {
const m = [...s.matchAll(/\\sin\((-?\d*)x\)\}\{(\d*)x/g)].pop(); if (!m) return []; const a = m[1] === '' ? 1 : m[1] === '-' ? -1 : +m[1], b = +(m[2] || 1);
const l = [[0, 1, 'Le numérateur tend vers $0$, mais le dénominateur aussi : c\'est une forme indéterminée, on ne peut pas conclure ainsi.'], [b, a, 'Tu as inversé la fraction. Fais apparaître au dénominateur la même expression que dans le sinus.'], [1, 1, 'La limite $1$ est celle de $\\dfrac{\\sin(X)}{X}$, avec la **même** expression en haut et en bas. Est-ce le cas ici ?'], [-a, b, 'Vérifie le signe du coefficient de $x$ dans le sinus.'],
[a, 1, 'Tu as tenu compte du coefficient qui est dans le sinus. Et celui du dénominateur ?'], [1, b, 'Tu as tenu compte du coefficient du dénominateur. Et celui qui est dans le sinus ?'], [a * b, 1, 'Tu as multiplié les deux coefficients. L\'un est au numérateur, l\'autre au dénominateur.']];
return q.options ? faux((c) => (l.find(([n, d]) => rep(n, d) === tape(c.replace(/\$|\\ell = /g, ''))) || [])[2]) : l.map(([n, d, m2]) => ({ a: rep(n, d), m: m2 }));
}
if (/^Nombre de solutions d'une/.test(t)) {
const k = +s.match(/\((\d)x\)/)[1], ext = /= -?1\$/.test(s);
const l = [[ext ? 1 : 2, `C'est le nombre de solutions sur un seul tour. Ici, quand $x$ parcourt l'intervalle, $${k}x$ parcourt plusieurs tours.`], [ext ? 2 * k : k, ext ? 'La valeur est extrême : combien de points du cercle conviennent sur un tour ?' : 'As-tu compté tous les points du cercle qui conviennent sur chaque tour ?'], [2 * k + 1, 'La borne $2\\pi$ est exclue de l\'intervalle : ne compte pas deux fois le même point du cercle.'], [k + 1, 'La borne $2\\pi$ est exclue de l\'intervalle : ne compte pas deux fois le même point du cercle.'], [2, `Quand $x$ parcourt l'intervalle, $${k}x$ parcourt $${k}$ tours. Compte les solutions tour par tour.`], [4, 'Compte les points du cercle qui conviennent sur un tour, puis le nombre de tours.'], [2 * k + 2, 'Compte les points du cercle qui conviennent sur un tour, puis le nombre de tours.']];
return q.options ? faux((c) => (l.find(([n]) => c === `$${n}$` || c === String(n)) || [])[1]) : l.slice(0, 4).map(([n, m]) => ({ a: String(n), m }));
}
if (/^Reconnaître une fonction trig/.test(t)) {
const lit = (c) => { const m = c.match(/= (-?\d*)\\(sin|cos)\((\d*)x/); return [m[1] === '' ? 1 : m[1] === '-' ? -1 : +m[1], m[2], +(m[3] || 1)]; }, b = lit(q.options[q.correctIndex]);
return faux((c) => { const x = lit(c); return x[1] !== b[1] ? `Calcule la valeur en $0$ de cette expression : est-ce l'ordonnée du point de la courbe d'abscisse $0$ ?` : x[2] !== b[2] ? 'Quelle est la période de cette expression ? Compare-la à la distance entre deux sommets voisins de la courbe.' : abs(x[0]) !== abs(b[0]) ? 'Quelle est la plus grande valeur de cette expression ? Compare-la à la hauteur des sommets de la courbe.' : 'Juste après $0$, cette expression augmente-t-elle ou diminue-t-elle ? Compare avec la courbe.'; });
}
if (/dériver sinus et cosinus$/.test(t)) {
const m = s.match(/f\(x\) = (\d+)\\(cos|sin)\((\d+)x(?: \+ (\d+))?/); if (!m) return [];
const k = +m[1], a = +m[3];
const som = s.match(/f\(x\) = (\d+)\\cos\((\d+)x\) \+ (\d+)\\sin\((\d+)x\)/);
if (som) {
const [m1, p, n, z] = som.slice(1).map(Number), al = /vaut \$\\alpha\$/.test(s), c = al ? m1 : n, d = al ? p : z;
if (/^Trouver/.test(t)) return [{ a: ['1', '2', '3', '4'], m: 'Refais toi-même les deux dérivées, puis leur somme, puis le calcul en $0$. Compare ensuite avec chaque ligne.' }];
return [{ a: String(al ? c * d : -c * d), m: 'Refais le signe : la dérivée de $\\cos$ est $-\\sin$, celle de $\\sin$ est $\\cos$.' }, { a: [String(c), String(-c)], m: 'Il faut aussi multiplier par la dérivée de l\'intérieur de la parenthèse.' }, { a: [String(c + d), String(-c - d)], m: 'Le coefficient et la dérivée de l\'intérieur se multiplient. Tu les as additionnés.' }, { a: String(al ? n * z : -m1 * p), m: 'C\'est le coefficient qui vient de l\'autre terme de la somme. Relis ce que la question demande.' }, { a: String(n * z - m1 * p), m: 'As-tu réuni les deux termes en un seul ? Regarde ce que valent le sinus et le cosinus en $0$.' }];
}
if (/^Trouver/.test(t)) return [{ a: ['1', '2', '3'], m: 'Refais chaque ligne à partir de la précédente : la dérivée de $u$, puis le signe, puis le facteur, puis le produit.' }];
return [{ a: String(m[2] === 'cos' ? k * a : -k * a), m: 'Refais le signe : la dérivée de $\\cos$ est $-\\sin$, celle de $\\sin$ est $\\cos$.' }, { a: [String(-k), String(k)], m: 'Il faut aussi multiplier par $u\'(x)$, la dérivée de l\'intérieur.' }, { a: [String(k + a), String(-k - a)], m: 'Le coefficient et $u\'(x)$ se multiplient. Tu les as additionnés.' }].concat(m[4] ? [{ a: String((m[2] === 'cos' ? -k : k) * (a + +m[4])), m: 'La dérivée d\'une constante est $0$ : refais le calcul de $u\'(x)$ avant de multiplier.' }] : []);
}
return [];
}
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_TA9(q, o) { return uniques(fautes(q, o), q.options ? '' : String(q.answer)); },
familles_TA9() {
return {
1: [
() => {
const d = pick([1, -1]), t = cherche(() => rnd(20, 340), (u) => u % 90 >= 25 && u % 90 <= 65) * PI / 180, P = (u, R = 78) => [110 + R * Math.cos(u), 105 - R * Math.sin(u)];
const x = -Math.sin(t) * d > 0, y = Math.cos(t) * d > 0, dit = (a, b) => `$\\cos(x)$ ${a ? 'augmente' : 'diminue'} et $\\sin(x)$ ${b ? 'augmente' : 'diminue'}`;
const m = (a, b) => `Avec ce choix, $M$ partirait vers la ${a ? 'droite' : 'gauche'} et vers le ${b ? 'haut' : 'bas'}. Suis la flèche un court instant : est-ce ce que tu vois ?`;
const M = P(t), N = P(t, 98), arc = Array.from({ length: 15 }, (_, i) => P(t + d * (0.1 + 0.035 * i), 78));
const ou = `${Math.sin(t) > 0 ? 'en haut' : 'en bas'} à ${Math.cos(t) > 0 ? 'droite' : 'gauche'}`;
return qcm({
title: 'Sens de variation lu sur le cercle', skill: 'Relier le mouvement d\'un point du cercle aux variations de cosinus et de sinus',
statement: `Le point $M$ du cercle trigonométrique est associé au réel $x$. Quand $x$ ${d > 0 ? 'augmente' : 'diminue'} un peu, $M$ avance dans le sens de la flèche.${fig(`Cercle trigonométrique. Le point M est ${ou}. Une flèche part de M et suit le cercle dans le sens ${d > 0 ? 'direct, inverse des aiguilles d\'une montre' : 'des aiguilles d\'une montre'}.`,
                fleche([8, 105], [214, 105], { c: C.gris, w: 1.3 }) + fleche([110, 206], [110, 6], { c: C.gris, w: 1.3 }) + cercle(110, 105, 78, { w: 1.7 }) + ligne(arc, { c: C.orange, w: 4 }) + fleche(P(t + d * 0.56), P(t + d * 0.72), { c: C.orange, w: 4 }) + point(M, C.bleu) + T(N[0], N[1] + 5, 'M', { g: 700, c: C.bleu, h: 1 }) + T(101, 121, 'O', { g: 700 }))}Comment varient alors $\\cos(x)$ et $\\sin(x)$ ?`,
bon: dit(x, y), faux: [[!x, y], [x, !y], [!x, !y]].map(([a, b]) => [dit(a, b), m(a, b)]),
hint1: 'Le cosinus est l\'abscisse de $M$, le sinus est son ordonnée.', hint2: 'Au départ de la flèche, $M$ va-t-il vers la droite ou vers la gauche ? Vers le haut ou vers le bas ?',
solution: `Le point $M$ part vers la ${x ? 'droite' : 'gauche'} : son abscisse $\\cos(x)$ ${x ? 'augmente' : 'diminue'}.\n\nIl part vers le ${y ? 'haut' : 'bas'} : son ordonnée $\\sin(x)$ ${y ? 'augmente' : 'diminue'}.`
});
},
() => {
const [c, k, a, b, max] = cherche(() => [rnd(-9, 9, [0]), rnd(-8, 8, [-1, 0, 1]), rnd(1, 5), rnd(-4, 4), pick([1, 0])], ([u, v, w, z, m]) => { const e = m ? u + abs(v) : u - abs(v); return ![u, v, w, z, 0, abs(v)].includes(e) && abs(u) !== abs(v) && abs(u) !== 2 * abs(v) && !(u === 7 && v === -2); });
const fn = pick(['cos', 'sin']), e = max ? c + abs(k) : c - abs(k), u = `\\${fn}(${poly([a, b])})`, mot = max ? 'maximum' : 'minimum', nom = fn === 'cos' ? 'cosinus' : 'sinus';
return exo({
title: 'Maximum ou minimum sans dériver', skill: 'Encadrer une fonction trigonométrique',
statement: `Soit $f(x) = ${c} ${plus(k)}${u}$, définie sur $\\mathbb{R}$. Quel est le ${mot} de $f$ ?`, answer: String(e),
hint1: `Entre quels nombres un ${nom} est-il toujours compris ?`, hint2: `Multiplie l'encadrement $-1 \\le ${u} \\le 1$ par $${k}$, puis ajoute $${c}$. ${k < 0 ? 'Multiplier par un nombre négatif change le sens des inégalités.' : ''}`,
solution: `Pour tout $x$, $-1 \\le ${u} \\le 1$.\n\nOn multiplie par $${k}$ :\n$$${-abs(k)} \\le ${k}${u} \\le ${abs(k)}$$\nEn ajoutant $${c}$ : $${c - abs(k)} \\le f(x) \\le ${c + abs(k)}$.\n\nCes valeurs sont atteintes, car le ${nom} prend les valeurs $-1$ et $1$. Le ${mot} de $f$ est donc $${e}$.`,
fautes: [{ a: String(max ? c - abs(k) : c + abs(k)), m: k < 0 ? `Regarde le signe de $${k}$ : multiplier par un nombre négatif échange la plus grande et la plus petite valeur.` : `Relis la question : on demande le ${mot}. Quelle valeur du ${nom} rend $f(x)$ le plus ${max ? 'grand' : 'petit'} possible ?` },
{ a: String(c), m: `C'est la valeur de $f(x)$ quand le ${nom} est nul. Il prend aussi des valeurs plus grandes et plus petites.` }, { a: [String(max ? abs(k) : -abs(k))], m: `C'est l'extremum de $${k}${u}$ seul : pense au nombre ajouté.` },
...(a > 1 ? [{ a: String(max ? c + abs(k * a) : c - abs(k * a)), m: `Le coefficient $${a}$ est **dans** le ${nom} : il change la période, pas les valeurs extrêmes.` }] : [])]
});
},
() => {
const reel = pick([0, 1]);
if (reel) {
const [quoi, u, Ts] = pick([['Un pendule oscille avec une période de', 's', [3, 4, 5]], ['Dans un port, la marée se répète toutes les', 'h', [12]], ['Une grande roue fait un tour complet en', 'min', [8, 10, 15, 18, 20]], ['Au repos, une respiration complète dure', 's', [3, 4, 5]], ['Une bouée monte et redescend avec une période de', 's', [5, 6, 7, 9]]]), Tn = pick(Ts);
return exo({
title: 'Coefficient retrouvé à partir de la période', skill: 'Relier la période et le coefficient de la variable',
statement: `${quoi} $${Tn}$ ${u}. On modélise ce phénomène par une fonction de la forme $f(t) = m + A\\cos(at)$ où $a > 0$, avec $t$ en ${{ s: 'secondes', h: 'heures', min: 'minutes' }[u]}. Quelle est la valeur exacte de $a$ ?\n\n*Écrire $a$ avec $\\pi$, par exemple 3π/7.*`, answer: piR(2, Tn),
hint1: 'Quand $t$ augmente d\'une période, de combien $at$ doit-il augmenter ?', hint2: `Résous $a \\times ${Tn} = 2\\pi$.`,
solution: `La période de $\\cos(at)$ est $\\dfrac{2\\pi}{a}$. On veut donc $\\dfrac{2\\pi}{a} = ${Tn}$, soit $a = ${piT(2, Tn)}$.${Tn % 2 ? '' : `\n\nOn a simplifié : $\\dfrac{2\\pi}{${Tn}} = ${piT(2, Tn)}$.`}`,
fautes: [{ a: piR(1, Tn), m: 'Avec ce coefficient, une période ne ferait parcourir que $\\pi$, un demi-tour. Il faut un tour complet.' }, { a: rep(1, Tn), m: 'Tu as pris l\'inverse de la période. En radians, un tour complet correspond à $2\\pi$, pas à $1$.' }, { a: [piR(2 * Tn), piR(Tn), piR(Tn, 2)], m: 'Une période longue correspond à un petit coefficient : $a$ s\'obtient en divisant $2\\pi$ par la période.' }, { a: String(Tn), m: 'C\'est la période elle-même. On cherche le coefficient $a$ pour lequel $\\cos(at)$ a cette période.' }]
});
}
const [n, d] = pick([[3, 1], [4, 1], [5, 1], [6, 1], [8, 1], [1, 2], [1, 3], [1, 4], [3, 2], [5, 2], [2, 3], [4, 3], [5, 3], [3, 4], [2, 5]]), fn = pick(['cos', 'sin']);
return exo({
title: 'Coefficient retrouvé à partir de la période', skill: 'Relier la période et le coefficient de la variable',
statement: `La plus petite période de la fonction $x \\mapsto \\${fn}(ax)$, avec $a > 0$, est $T = ${piT(2 * d, n)}$. Quelle est la valeur de $a$ ?\n\n*Écrire un entier ou une fraction irréductible.*`, answer: rep(n, d),
hint1: 'Quand $x$ augmente d\'une période, de combien $ax$ doit-il augmenter ?', hint2: `Résous $a \\times ${piT(2 * d, n)} = 2\\pi$.`,
solution: `La période de $\\${fn}(ax)$ est $\\dfrac{2\\pi}{a}$. On a donc $a = \\dfrac{2\\pi}{T}$, c'est-à-dire $2\\pi$ divisé par $${piT(2 * d, n)}$.\n\nDiviser revient à multiplier par l'inverse : $a = 2 \\times ${fr(n, 2 * d)} = ${fr(n, d)}$.`,
fautes: [{ a: rep(d, n), m: 'Tu as inversé le quotient : c\'est $2\\pi$ que l\'on divise par la période.' }, { a: rep(2 * d, n), m: 'C\'est le nombre qui multiplie $\\pi$ dans la période, pas le coefficient $a$.' }, { a: rep(n, 2 * d), m: 'Le produit $a \\times T$ doit valoir un tour complet, $2\\pi$. Avec ta valeur, il vaut $\\pi$.' }]
});
}
],
2: [
() => {
const pr = pick([1, -1]), [Tn, v, i, j, n, r] = cherche(() => { const i1 = rnd(0, 2), j1 = rnd(0, 2, [i1]); return [rnd(7, 12), [rnd(-9, 9), rnd(-9, 9), rnd(-9, 9)], i1, j1, rnd(1, 4), rnd(1, 4)]; },
([t, w, a, b, n1, r1]) => w.every((z) => z && abs(z) > 1) && new Set(w.map(abs)).size === 3 && ![...w, ...w.map((z) => -z), 0].includes(w[a] + pr * w[b]) && ![0, ...w, ...w.map((z) => -z)].includes(w[a] - pr * w[b]) && ![n1 * t + a + 1, r1 * t - b - 1].includes(w[a] + pr * w[b]));
const p = n * Tn + i + 1, q = r * Tn - j - 1, e = v[i] + pr * v[j], mot = pr > 0 ? 'paire' : 'impaire';
return exo({
title: 'Images obtenues avec la parité et la période', skill: 'Utiliser la parité et la périodicité d\'une fonction',
statement: `Une fonction $f$ définie sur $\\mathbb{R}$ est **${mot}** et a pour période $${Tn}$. On sait que $f(1) = ${v[0]}$, $f(2) = ${v[1]}$ et $f(3) = ${v[2]}$.\n\nCalculer $f(${p}) + f(${q})$.`, answer: String(e),
hint1: 'Ajouter ou retirer la période ne change pas l\'image. Ramène chaque nombre près de $0$.', hint2: `$${p} = ${n} \\times ${Tn} + ${i + 1}$ et $${q} = ${r} \\times ${Tn} - ${j + 1}$.`,
solution: `On retire un nombre entier de périodes : $${p} = ${n} \\times ${Tn} + ${i + 1}$, donc $f(${p}) = f(${i + 1}) = ${v[i]}$.\n\nDe même, $${q} = ${r} \\times ${Tn} - ${j + 1}$, donc $f(${q}) = f(-${j + 1})$. Comme $f$ est ${mot}, $f(-${j + 1}) = ${pr > 0 ? '' : '-'}f(${j + 1}) = ${pr * v[j]}$.\n\nLa somme vaut $${v[i]} + ${par(pr * v[j])} = ${e}$.`,
fautes: [{ a: String(v[i] - pr * v[j]), m: `Relis la parité : pour une fonction ${mot}, que vaut $f(-x)$ par rapport à $f(x)$ ?` }, { a: String(v[i]), m: `C'est $f(${p})$ seulement. Il reste à ajouter $f(${q})$.` }, { a: String(pr * v[j]), m: `C'est $f(${q})$ seulement. Il reste à ajouter $f(${p})$.` }]
});
},
() => {
const [k, a, c, b] = cherche(() => [rnd(-5, 5, [0]), rnd(2, 5), rnd(-6, 6, [0]), rnd(2, 5)], ([u, w, z, y]) => w !== y && abs(u * w) !== abs(z) && abs(z) !== abs(u) && ![abs(u), abs(u * w)].includes(abs(y * z)) && ![0, abs(u)].includes(abs(u * w - z * y))), g = k * a;
const dr = (m, p) => `y=${m === 0 ? '' : `${m === 1 ? '' : m === -1 ? '-' : m}x`}${p > 0 && m !== 0 ? '+' : ''}${p === 0 ? '' : p}`;
return exo({
title: 'Tangente au point d\'abscisse 0', skill: 'Dériver une somme de fonctions trigonométriques et écrire une tangente',
statement: `Soit $f(x) = ${K(k, `\\sin(${a}x)`)} ${c > 0 ? '+' : '-'} ${K(abs(c), `\\cos(${b}x)`)}$. Donner l'équation réduite de la tangente à la courbe de $f$ au point d'abscisse $0$.`, answer: dr(g, c), answerType: 'equationDroite',
hint1: 'Il faut deux nombres : $f(0)$ et $f\'(0)$.', hint2: `$f'(x) = ${K(g, `\\cos(${a}x)`)} ${-c * b > 0 ? '+' : '-'} ${abs(c * b)}\\sin(${b}x)$. Remplace $x$ par $0$, avec $\\cos(0) = 1$ et $\\sin(0) = 0$.`,
solution: `On calcule l'image de $0$ : comme $\\sin(0) = 0$ et $\\cos(0) = 1$, $f(0) = ${c}$.\n\nOn dérive : $f'(x) = ${K(g, `\\cos(${a}x)`)} ${-c * b > 0 ? '+' : '-'} ${abs(c * b)}\\sin(${b}x)$, donc $f'(0) = ${g}$.\n\nLa tangente a pour pente $f'(0)$ et passe par le point de coordonnées $(0 ; f(0))$. Son équation est donc $y = ${poly([g, c])}$.`,
fautes: [{ a: dr(k, c), m: `La dérivée de $\\sin(${a}x)$ n'est pas $\\cos(${a}x)$ : il manque le facteur qui vient de l'intérieur.` }, { a: dr(-g, c), m: 'La dérivée de $\\sin$ est $\\cos$, sans signe moins. Refais le calcul de la pente.' }, { a: [dr(-c * b, c), dr(g - c * b, c)], m: `Dans $f'(0)$, le terme qui vient de $\\cos(${b}x)$ contient $\\sin(0)$ : combien vaut-il ?` }, { a: dr(c, g), m: 'La pente de la tangente est $f\'(0)$, son ordonnée à l\'origine est $f(0)$ : relis la place de chacun.' }, { a: [dr(g, 0), dr(g, k), dr(g, k + c)].filter((z) => z !== dr(g, c)), m: 'Recalcule $f(0)$ : $\\sin(0)$ et $\\cos(0)$ n\'ont pas la même valeur.' }]
});
},
() => {
const [intro, u, Tm, xm, pasX, ph, mins, maxs, nomX, py] = pick([
['Dans un port, on relève la hauteur de l\'eau, en mètres, pendant $24$ heures.', 'la hauteur de l\'eau, en mètres', 12, 24, 4, 0, [2, 4, 6], [8, 10, 12, 14], 'heures', 2], ['On relève la température d\'une serre, en degrés Celsius, pendant $24$ heures.', 'la température, en degrés Celsius', 24, 24, 4, 16, [8, 10, 12, 14], [20, 22, 24, 26, 28], 'heures', 4],
['Dans une piscine à vagues, on mesure la profondeur de l\'eau, en décimètres, au pied d\'une échelle.', 'la profondeur de l\'eau, en décimètres', 8, 16, 2, 2, [10, 12], [16, 18, 20], 'secondes', 2]]);
const [lo, hi] = cherche(() => [pick(mins), pick(maxs)], ([p, q]) => q > p && (py === 2 || (p % 4 === 0 && q % 4 === 0)) && q - p !== 2 * p && q - p >= 4), m = (lo + hi) / 2, A = (hi - lo) / 2, f = (t) => m + A * Math.cos(2 * PI * (t - ph) / Tm);
const H = repere({ x: [0, xm], y: [0, hi + py], pasX, pasY: py, courbes: [{ f, c: C.bleu }], n: 96, dit: `Courbe tracée entre les abscisses 0 et ${xm}, en ${nomX}. Elle ondule régulièrement. Ses sommets sont tous à la hauteur ${hi}, ses creux à la hauteur ${lo}. Deux sommets voisins sont séparés de ${Tm} ${nomX}${Tm === xm ? ' ; un seul est visible' : ''}. Une graduation verticale vaut ${py}.` });
return exo({
title: 'Moyenne et amplitude lues sur une courbe', skill: 'Lire les paramètres d\'un phénomène périodique',
statement: `${intro}${H}La courbe donne ${u}, en fonction du temps $t$. On la modélise par $f(t) = m + A\\cos(at + b)$, avec $A > 0$.\n\nDéterminer $m$ et $A$. *Saisir le couple (m;A).*`, answer: `(${rep(m)};${rep(A)})`,
hint1: 'Lis la plus grande et la plus petite valeur de la fonction. Que valent-elles en fonction de $m$ et de $A$ ?', hint2: `Le maximum est $m + A = ${hi}$ et le minimum est $m - A = ${lo}$.`,
solution: `On lit le maximum, $${hi}$, et le minimum, $${lo}$. Comme un cosinus varie de $-1$ à $1$, $f(t)$ varie de $m - A$ à $m + A$.\n\nLe milieu donne la moyenne : $m = \\dfrac{${hi} + ${lo}}{2} = ${nb(m)}$.\n\nLa moitié de l'écart donne l'amplitude : $A = \\dfrac{${hi} - ${lo}}{2} = ${nb(A)}$.`,
fautes: [{ a: [`(${hi};${lo})`, `(${lo};${hi})`], m: 'Tu as donné la plus grande et la plus petite valeur. Elles valent $m + A$ et $m - A$ : il reste à trouver $m$ et $A$.' }, { a: `(${rep(m)};${hi - lo})`, m: 'L\'écart entre le creux et le sommet compte l\'amplitude deux fois : une fois en dessous de la moyenne, une fois au-dessus.' }, { a: [`(${hi};${rep(A)})`, `(${lo};${rep(A)})`], m: 'La moyenne $m$ est à mi-hauteur entre les creux et les sommets, pas au bord.' }, { a: `(${rep(A)};${rep(m)})`, m: 'Relis l\'ordre de saisie : d\'abord $m$, puis $A$.' }]
});
},
() => {
const n = rnd(3, 6), p = pick([2, 3]), S = () => [
pick([[`L'équation $\\cos(x) = \\dfrac{${n - 1}}{${n}}$ a deux solutions dans $[0 ; 2\\pi[$.`, true, `$\\dfrac{${n - 1}}{${n}}$ est strictement entre $-1$ et $1$ : la droite coupe le cercle en deux points`], [`L'équation $\\sin(x) = \\dfrac{1}{${n}}$ a une seule solution dans $[0 ; 2\\pi[$.`, false, 'la droite horizontale coupe le cercle en deux points : si $\\alpha$ convient, $\\pi - \\alpha$ aussi'], [`L'équation $\\cos(x) = \\dfrac{${n + 1}}{${n}}$ a deux solutions dans $[0 ; 2\\pi[$.`, false, `$\\dfrac{${n + 1}}{${n}}$ est plus grand que $1$ : aucun cosinus n'atteint cette valeur`]]),
pick([['La fonction $\\cos$ est décroissante sur $[0 ; \\pi]$.', true, 'sa dérivée $-\\sin$ est négative sur cet intervalle'], ['La fonction $\\sin$ est décroissante sur $[0 ; \\pi]$.', false, 'elle croît jusqu\'à $\\dfrac{\\pi}{2}$ avant de décroître'], ['La fonction $\\sin$ est croissante sur $\\left[-\\dfrac{\\pi}{2} ; \\dfrac{\\pi}{2}\\right]$.', true, 'sa dérivée $\\cos$ est positive sur cet intervalle'], ['La fonction $\\cos$ est croissante sur $\\left[-\\dfrac{\\pi}{2} ; \\dfrac{\\pi}{2}\\right]$.', false, 'elle croît jusqu\'à $0$, puis décroît']]),
pick([[`Pour tout réel $x$, $\\sin(${p}x) = ${p}\\sin(x)$.`, false, p === 2 ? 'pour $x = \\dfrac{\\pi}{2}$, le premier membre vaut $0$ et le second vaut $2$' : 'pour $x = \\dfrac{\\pi}{2}$, le premier membre vaut $-1$ et le second vaut $3$'], ['Pour tout réel $x$, $\\cos(x + \\pi) = \\cos(x)$.', false, 'un demi-tour change le signe du cosinus : la période est $2\\pi$'], ['Pour tout réel $x$, $\\cos(-x) = \\cos(x)$.', true, 'la fonction $\\cos$ est paire'], ['Pour tout réel $x$, $\\sin(-x) = -\\sin(x)$.', true, 'la fonction $\\sin$ est impaire']]),
pick([[`La fonction $x \\mapsto ${n}\\cos(x)$ a pour maximum $${n}$.`, true, `le cosinus a pour maximum $1$, multiplié ici par $${n}$`], [`La fonction $x \\mapsto \\cos(${n}x)$ a pour maximum $${n}$.`, false, `un cosinus ne dépasse jamais $1$ : le coefficient $${n}$ est à l'intérieur`]]),
pick([[`La plus petite période de $x \\mapsto \\sin(${n}x)$ est $${piT(2, n)}$.`, true, `on divise $2\\pi$ par $${n}$`], [`La plus petite période de $x \\mapsto \\sin(${n}x)$ est $${piT(2 * n)}$.`, false, `on divise $2\\pi$ par $${n}$, on ne multiplie pas`], [`La plus petite période de $x \\mapsto \\sin\\left(\\dfrac{x}{${n}}\\right)$ est $${piT(2 * n)}$.`, true, `le coefficient de $x$ est $\\dfrac{1}{${n}}$ : la vague est $${n}$ fois plus longue`]])];
const choix = cherche(() => melange(S()).slice(0, 4), (l) => l.some((z) => z[1]) && l.some((z) => !z[1]));
return multi({ titre: 'Affirmations sur sinus et cosinus', competence: 'Contrôler une propriété des fonctions sinus et cosinus', sujet: 'On considère les affirmations suivantes.', propositions: choix.map(([t, v, z]) => ({ t, v, p: `${z[0].toUpperCase()}${z.slice(1)}.` })), indice: 'Pour chaque affirmation, dessine le cercle ou les deux vagues, puis essaie une valeur simple de $x$.', indice2: 'Une affirmation « pour tout réel $x$ » est fausse dès qu\'un seul réel la contredit : essaie $0$ ou $\\dfrac{\\pi}{2}$.' });
}
],
3: [
() => {
const X = pick([['Dans un port, la hauteur d\'eau, en mètres, $t$ heures après minuit, est', 'h', [12], [3, 4], [2, 4], ['l\'eau est-elle', 'à $# m de hauteur'], 'heures'], ['La hauteur d\'une cabine de grande roue, en mètres, $t$ minutes après le départ, est', 'h', [12, 18, 24], [2, 3, 4], [20, 22, 26, 30], ['la cabine est-elle', 'à $# m de hauteur'], 'minutes'], ['Une bouée monte et descend avec la houle. Sa hauteur au-dessus d\'un repère fixe, en centimètres, $t$ secondes après le début des mesures, est', 'h', [6, 12], [20, 30, 50], [40, 60, 80], ['la bouée est-elle', 'à $# cm de hauteur'], 'secondes']]);
const Tm = pick(X[2]), A = pick(X[4]), m = A + pick(X[3]), haut = X[6] === 'minutes' ? -1 : pick([1, -1]), v = pick([0.5, -0.5, 0]), y = m + haut * A * v, deux = pick([0, 0, 1]);
const base = v === 0.5 ? Tm / 6 : v === 0 ? Tm / 4 : Tm / 3, e = deux ? Tm - base : base, ang = v === 0.5 ? [1, 3] : v === 0 ? [1, 2] : [2, 3], co = piT(2, Tm), cs = `\\cos\\left(${co}t\\right)`, val = v === 0 ? '0' : `${v < 0 ? '-' : ''}\\dfrac{1}{2}`;
return exo({
title: 'Instant où une valeur est atteinte', skill: 'Résoudre une équation trigonométrique dans une situation concrète',
statement: `${X[0]}\n$$${X[1]}(t) = ${m} ${haut > 0 ? '+' : '-'} ${A}${cs}$$\nAu bout de combien ${X[6] === 'heures' ? 'd\'' : 'de '}${X[6]} ${X[5][0]} pour la **${deux ? 'deuxième' : 'première'} fois** ${X[5][1].replace('#', `${y}$`)} ?${Number.isInteger(e) ? '' : '\n\n*Donner la valeur exacte.*'}`, answer: rep(e),
hint1: `Écris l'équation $${X[1]}(t) = ${y}$, puis isole le cosinus.`, hint2: `On obtient ${`$${cs} = ${val}$`}. Cherche d'abord les valeurs de $${co}t$ entre $0$ et $2\\pi$.`,
solution: `On résout $${X[1]}(t) = ${y}$ : on obtient $${haut > 0 ? '' : '-'}${A}${cs} = ${y - m}$, donc $${cs} = ${val}$.\n\nEntre $0$ et $2\\pi$, il y a deux possibilités : $${co}t = ${piT(...ang)}$ ou $${co}t = 2\\pi - ${piT(...ang)}$.\n\nOn divise par $${co}$, c'est-à-dire qu'on multiplie par $\\dfrac{${Tm}}{2\\pi}$ : $t = ${nb(base)}$ ou $t = ${nb(Tm - base)}$.\n\nLa ${deux ? 'deuxième' : 'première'} fois, c'est donc au bout de $${nb(e)}$ ${e < 2 ? X[6].slice(0, -1) : X[6]}.`,
fautes: [{ a: rep(deux ? base : Tm - base), m: `Le cosinus reprend chaque valeur deux fois par période. Relis la question : est-ce la première ou la deuxième fois que l'on cherche ?` }, { a: [piR(...ang), rep(...ang)], m: `C'est une valeur de $${co}t$, un angle. Il reste à trouver $t$.` }, ...(v ? [{ a: rep(deux ? Tm - (v > 0 ? Tm / 3 : Tm / 6) : v > 0 ? Tm / 3 : Tm / 6), m: 'Vérifie le signe du cosinus après l\'avoir isolé, puis le réel remarquable que tu as choisi.' }] : []), { a: rep(Tm + base), m: 'Cet instant est dans la période suivante : la valeur a déjà été atteinte avant.' }]
});
},
() => {
const V = pick([['Lille', 4.2], ['Paris', 4], ['Lyon', 3.6], ['Marseille', 3.2], ['Bordeaux', 3.4]]), J = [['10 février', 41], ['1er mars', 60], ['15 avril', 105], ['5 mai', 125], ['20 mai', 140], ['20 juillet', 201], ['10 août', 222], ['1er septembre', 244], ['15 octobre', 288], ['5 novembre', 309], ['20 novembre', 324], ['20 janvier', 20]];
const w = 2 * PI / 365, val = (n) => 60 * V[1] * w * Math.cos(w * (n - 80)), [jour, n] = cherche(() => pick(J), ([, k]) => abs(val(k) * 10 - Math.floor(val(k) * 10) - 0.5) > 0.08 && Math.round(val(k) * 10) % 10 !== 0 && abs(Math.tan(w * (k - 80)) - 1) > 0.15), e = arr(val(n), 1), s = (x, d) => rep(arr(x, d));
const u = '\\dfrac{2\\pi}{365}';
return exo({
title: 'Vitesse à laquelle les jours changent', skill: 'Interpréter une dérivée dans un modèle périodique',
statement: `À ${V[0]}, la durée du jour, en heures, le $n$-ième jour de l'année est modélisée par\n$$D(n) = 12{,}2 + ${nb(V[1])}\\sin\\left(\\frac{2\\pi}{365}(n - 80)\\right)$$\nLe nombre $D'(n)$ indique de combien d'heures par jour cette durée change autour du jour $n$.\n\nCalculer ce changement le $${jour.replace(/^1er/, '1$er').replace(/ /, '$ ').replace('1$er$', '1^{\\text{er}}$')} ($n = ${n}$), en **minutes par jour**. Arrondir au dixième.\n\n*Le nombre est négatif si les jours raccourcissent.*`, answer: rep(e),
hint1: 'On dérive une fonction de la forme $m + A\\sin(an + b)$. La calculatrice doit être en radians.', hint2: `$D'(n) = ${nb(V[1])} \\times ${u}\\cos\\left(${u}(n - 80)\\right)$, en heures par jour. Une heure dure $60$ minutes.`,
solution: `On dérive : $D'(n) = ${nb(V[1])} \\times ${u}\\cos\\left(${u}(n - 80)\\right)$.\n\nPour $n = ${n}$, la calculatrice donne $D'(${n}) \\approx ${nb(arr(val(n) / 60, 4))}$ heure par jour.\n\nOn multiplie par $60$ : environ $${nb(e)}$ minutes par jour. Autour de cette date, les jours ${e > 0 ? 'rallongent' : 'raccourcissent'}.`,
fautes: [{ a: [s(val(n) / 60, 1), s(val(n) / 60, 2), s(val(n) / 60, 3), s(val(n) / 60, 4)], m: 'Ce résultat est en heures par jour. L\'énoncé demande des minutes par jour.' }, { a: s(60 * V[1] * Math.cos(w * (n - 80)), 1), m: 'As-tu multiplié par la dérivée de l\'intérieur, le coefficient de $n$ ? Imagine un tel changement du jour au lendemain : est-ce plausible ?' }, { a: s(60 * V[1] * w * Math.cos(w * (n - 80) * PI / 180), 1), m: 'C\'est ce qu\'affiche une calculatrice réglée en degrés. Les formules de dérivation supposent des radians.' }, { a: s(60 * V[1] * w * Math.sin(w * (n - 80)), 1), m: 'La dérivée de $\\sin$ est $\\cos$ : relis la fonction que tu as calculée.' }, { a: s(-val(n), 1), m: 'Vérifie le signe : à cette date, les jours rallongent-ils ou raccourcissent-ils ?' }].map((z) => ({ a: [].concat(z.a).filter((t) => !/^-?0$/.test(t)), m: z.m })).filter((z) => z.a.length)
});
},
() => {
const [m, A, t0, n] = cherche(() => [rnd(5, 9), pick([2, 3, 4]), pick([0.7, 0.25, -0.25, -0.7]), pick([24, 36, 48])], ([a, b, z, y]) => a - b >= 2 && !(y > 24 && abs(z) === 0.7)), sup = pick([1, 0]), fn = pick(['cos', 'sin']), seuil = arr(m + A * t0, 2), s = String(seuil);
const par12 = { 0.7: 3, 0.25: 5, '-0.25': 7, '-0.7': 9 }[t0], un = sup ? par12 : 12 - par12, e = un * n / 12, op = sup ? '>' : '<';
const L12 = Array.from({ length: 12 }, (_, t) => t).filter((t) => (Math[fn](PI * t / 6) > t0) === !!sup);
return exo({
title: 'Programme qui compte des heures de marée', skill: 'Lire un programme qui utilise une fonction périodique',
statement: `La hauteur d'eau dans un port, en mètres, $t$ heures après minuit, est\n$$h(t) = ${m} + ${A}\\${fn}\\left(\\dfrac{\\pi t}{6}\\right)$$\n${programme([`from math import ${fn}, pi`, '', 'n = 0', `for t in range(${n}):`, `    h = ${m} + ${A}*${fn}(pi*t/6)`, `    if h ${op} ${s}:`, '        n = n + 1', 'print(n)'], 'python')}\n\nQuel nombre ce programme affiche-t-il ?`, answer: String(e),
hint1: 'La hauteur est calculée pour chaque heure entière. Au bout de combien d\'heures les valeurs se répètent-elles ?', hint2: `La condition équivaut à $\\${fn}\\left(\\dfrac{\\pi t}{6}\\right) ${op} ${nb(t0)}$. Compte les valeurs de $t$ de $0$ à $11$ qui conviennent, avec $\\dfrac{\\sqrt{3}}{2} \\approx 0{,}87$.`,
solution: `La condition $h ${op} ${nb(seuil)}$ équivaut à $\\${fn}\\left(\\dfrac{\\pi t}{6}\\right) ${op} ${nb(t0)}$.\n\nPour $t$ entier, ce ${fn === 'cos' ? 'cosinus' : 'sinus'} ne prend que les valeurs $0$, $\\pm\\dfrac{1}{2}$, $\\pm\\dfrac{\\sqrt{3}}{2}$ et $\\pm 1$.\n\nSur une période, de $t = 0$ à $t = 11$, la condition est vraie pour $t = ${L12.join('$, $')}$ : cela fait $${un}$ valeurs.\n\nLe programme parcourt $${n}$ valeurs, soit $${n / 12}$ périodes de $12$ : il affiche $${n / 12} \\times ${un} = ${e}$.`,
fautes: [{ a: String(un), m: `C'est le compte sur une seule période de $12$ heures. Combien de valeurs de $t$ la boucle parcourt-elle ?` }, { a: String(n - e), m: `Relis la condition : le programme compte-t-il les hauteurs plus grandes ou plus petites que $${nb(seuil)}$ ?` }, { a: String(n), m: 'C\'est le nombre de tours de boucle. La variable n n\'augmente que si la condition est vraie.' }, { a: [String(e + 1), String(e - 1)], m: `La boucle commence à $t = 0$ et s'arrête à $t = ${n - 1}$. Refais la liste sur une période, sans oublier $0$.` }]
});
},
() => {
const [k, a, b] = cherche(() => [rnd(2, 5), rnd(3, 9), rnd(2, 7)], ([x, y]) => y > x), F = pick([
['f(x) = ' + `${a}x + ${k}\\cos(x)`, 'est strictement croissante sur $\\mathbb{R}$', [`La fonction $f$ est dérivable et, pour tout $x$, $f'(x) = ${a} - ${k}\\sin(x)$.`, `Le sinus qui apparaît dans cette dérivée est compris entre $-1$ et $1$, donc $-${k}\\sin(x)$ est compris entre $-${k}$ et $${k}$.`, `On ajoute $${a}$ à cet encadrement : $f'(x)$ est compris entre $${a - k}$ et $${a + k}$.`, 'Le plus petit de ces deux nombres est strictement positif : la dérivée l\'est donc partout, et $f$ est strictement croissante.'], 'quand l\'encadrement de la dérivée ne contient pas $0$, on connaît son signe'],
[`f(x) = ${a}x\\sin(${k}x)`, 'est paire', [`Soit $x$ un réel. On remplace $x$ par $-x$ : $f(-x) = ${a} \\times (-x) \\times \\sin(-${k}x)$.`, `Comme $\\sin$ est impaire, le dernier facteur de ce produit est égal à $-\\sin(${k}x)$.`, `Le produit contient maintenant deux signes moins, qui se compensent : il vaut $${a}x\\sin(${k}x)$.`, 'On reconnaît $f(x)$. L\'égalité $f(-x) = f(x)$ est donc vraie pour tout $x$, et $f$ est paire.'], 'le produit de deux fonctions impaires est une fonction paire'],
[`f(x) = \\cos(${k}x + ${b})`, `a pour période $${piT(2, k)}$`, [`Soit $x$ un réel et $T = ${piT(2, k)}$. On calcule $f(x + T) = \\cos(${k}(x + T) + ${b})$.`, `On développe dans cette parenthèse : on obtient $\\cos(${k}x + 2\\pi + ${b})$.`, `Le $2\\pi$ apparu ne change pas la valeur du cosinus : il reste $\\cos(${k}x + ${b})$.`, 'Ce résultat est $f(x)$ : l\'image est la même, pour tout $x$, une période plus loin.'], 'diviser $2\\pi$ par le coefficient de $x$ donne une période']]);
return ordre({ titre: 'Démonstration sur une fonction trigonométrique', competence: 'Rédiger une démonstration sur une fonction trigonométrique', sujet: `On veut démontrer que la fonction $${F[0]}$ ${F[1]}.`, etapes: F[2], retenir: `${F[3][0].toUpperCase()}${F[3].slice(1)}.`, indice: 'La première étape ne s\'appuie sur aucune autre. Cherche ensuite dans chaque phrase le mot qui renvoie à la précédente.', redaction: true });
}
],
4: [
() => {
const c = pick([6, 8, 10, 12, 14, 15, 16, 18, 20]), i = rnd(0, 2), e = [2 * c, arr(c * R3 / 2, 1), Math.round(3 * R3 / 4 * c * c)][i], quoi = ['la largeur de l\'ouverture, en haut, en cm', 'la profondeur de la gouttière, en cm (arrondir au dixième)', 'l\'aire de la section, en cm² (arrondir à l\'unité)'][i];
const h = 88 * Math.sin(1.3), d = 88 * Math.cos(1.3), A = [20, 20], B = [20 + d, 20 + h], D = [B[0] + 88, B[1]], E = [D[0] + d, 20];
return exo({
title: 'Gouttière qui contient le plus d\'eau', skill: 'Étudier une fonction trigonométrique pour trouver un optimum',
statement: `On plie une bande de métal de $${3 * c}$ cm de large en trois parties égales de $${c}$ cm, pour former une gouttière. Voici un pliage possible.${fig(`Section de la gouttière, en forme de trapèze ouvert vers le haut : un fond horizontal de ${c} cm et deux bords inclinés de ${c} cm. Chaque bord fait un angle θ avec l'horizontale. Ce n'est pas forcément le meilleur pliage.`, polygone([A, B, D, E], { fond: C.bleu, f: 0.14, c: 'none' }) + ligne([A, B, D, E], { w: 3 }) + L(...D, D[0] + 62, D[1], { c: C.gris, w: 1.4, d: '5 4' }) + angle(D, [D[0] + 50, D[1]], E, 'θ') + T((B[0] + D[0]) / 2, B[1] + 19, `${c} cm`) + T((A[0] + B[0]) / 2 - 27, (A[1] + B[1]) / 2 + 9, `${c} cm`))}L'aire de la section, en cm², est\n$$\\mathcal{A}(\\theta) = ${c * c}\\sin(\\theta)(1 + \\cos(\\theta))$$\navec $\\theta$ entre $0$ et $\\dfrac{\\pi}{2}$.\n\nOn choisit $\\theta$ pour que cette aire soit **maximale**. Quelle est alors ${quoi} ?`, answer: rep(e),
hint1: 'Dérive l\'aire comme un produit, puis exprime la dérivée avec $\\cos(\\theta)$ seulement.', hint2: `Avec $\\sin^2(\\theta) = 1 - \\cos^2(\\theta)$, on trouve que la dérivée est égale à $${c * c}$ fois $2\\cos^2(\\theta) + \\cos(\\theta) - 1$. Pose $X = \\cos(\\theta)$.`,
solution: `L'aire vaut $${c * c}\\,g(\\theta)$, où\n$$g(\\theta) = \\sin(\\theta)(1 + \\cos(\\theta))$$\nOn dérive ce produit :\n$$g'(\\theta) = \\cos(\\theta)(1 + \\cos(\\theta)) - \\sin^2(\\theta)$$\nOn remplace $\\sin^2(\\theta)$ par $1 - \\cos^2(\\theta)$, puis on factorise :\n$$\\begin{aligned} g'(\\theta) &= 2\\cos^2(\\theta) + \\cos(\\theta) - 1 \\\\ &= (2\\cos(\\theta) - 1)(\\cos(\\theta) + 1) \\end{aligned}$$\nLe second facteur est strictement positif. Le signe est donc celui de $2\\cos(\\theta) - 1$ : positif jusqu'à $\\dfrac{\\pi}{3}$, négatif ensuite. L'aire est maximale pour $\\theta = \\dfrac{\\pi}{3}$.\n\n${[`Chaque bord dépasse le fond de $${c}\\cos\\left(\\dfrac{\\pi}{3}\\right) = ${nb(c / 2)}$ cm. L'ouverture mesure $${c} + 2 \\times ${nb(c / 2)} = ${2 * c}$ cm.`, `La profondeur est $${c}\\sin(\\theta)$, soit $${c} \\times \\dfrac{\\sqrt{3}}{2} \\approx ${nb(e)}$ cm.`, `Cette aire vaut $${c * c} \\times \\dfrac{\\sqrt{3}}{2} \\times \\dfrac{3}{2} \\approx ${e}$ cm².`][i]}`,
fautes: [{ a: rep([c, c, c * c][i]), m: 'C\'est ce qu\'on obtient avec des bords verticaux. Compare avec des bords un peu plus écartés : l\'aire est-elle vraiment la plus grande ?' }, { a: rep([arr(c * (1 + Math.SQRT2), 1), arr(c * Math.SQRT1_2, 1), Math.round(c * c * Math.SQRT1_2 * (1 + Math.SQRT1_2))][i]), m: 'C\'est ce qu\'on obtient avec un angle de $45$ degrés. As-tu étudié le signe de la dérivée ?' }, { a: rep([arr(c * (1 + R3), 1), arr(c / 2, 1), Math.round(c * c / 2 * (1 + R3 / 2))][i]), m: 'C\'est ce qu\'on obtient avec $\\theta = \\dfrac{\\pi}{6}$. Vérifie le réel dont tu connais le cosinus.' }, ...(i === 0 ? [{ a: rep(c / 2 * 3), m: 'La section a deux bords inclinés, un de chaque côté du fond.' }] : [])]
});
},
() => {
const [R, b, Tm, n] = cherche(() => [pick([20, 24, 28, 30, 36, 40, 50]), rnd(2, 5), pick([6, 9, 12, 15, 18, 24]), pick([1, 1, 3])], ([, , t, k]) => t * k <= 36), haut = pick([1, 0]), sup = pick([1, 0]), H = R + b + (haut ? R / 2 : -R / 2), part = haut === sup ? 1 : 2, e = n * part * Tm / 3, p = prenom(), z = `${sup ? 'plus' : 'moins'} de $${H}$ m`;
const v = haut ? '-\\dfrac{1}{2}' : '\\dfrac{1}{2}', s = sup ? ['<', '>'] : ['>', '<'];
return exo({
title: 'Durée passée à une certaine hauteur', skill: 'Modéliser un mouvement circulaire et résoudre une inéquation',
statement: `Une grande roue de rayon $${R}$ m tourne à vitesse constante et fait un tour en $${Tm}$ minutes. Son point le plus bas est à $${b}$ m du sol. ${p.nom} monte dans une cabine au point le plus bas et fait ${n === 1 ? 'un tour complet' : `$${n}$ tours complets`}.\n\nPendant combien de minutes, en tout, ${p.il} se trouve à ${z} du sol ?`.replace(/, elle se trouve/, ' se trouve-t-elle').replace(/, il se trouve/, ' se trouve-t-il').replace(/en tout se trouve/, 'en tout, se trouve'), answer: rep(e),
hint1: 'À quelle hauteur est l\'axe ? Compare la hauteur demandée à celle de l\'axe, puis dessine le cercle.', hint2: `L'axe est à $${R + b}$ m. Si $x$ est l'angle parcouru depuis le bas, la hauteur est $${R + b} - ${R}\\cos(x)$.`,
solution: `L'axe est à $${R} + ${b} = ${R + b}$ m du sol. Après un angle $x$ depuis le bas, la hauteur est $${R + b} - ${R}\\cos(x)$.\n\nÊtre à ${z} équivaut à $${R + b} - ${R}\\cos(x) ${s[1]} ${H}$, donc à $\\cos(x) ${s[0]} ${v}$.\n\nLe cosinus vaut $${v}$ en $${haut ? '\\dfrac{2\\pi}{3}' : '\\dfrac{\\pi}{3}'}$ et en $${haut ? '\\dfrac{4\\pi}{3}' : '\\dfrac{5\\pi}{3}'}$. L'arc qui convient a pour longueur $${piT(2 * part, 3)}$, soit $${fr(part, 3)}$ de tour.\n\nLa roue tourne à vitesse constante : cela dure $${fr(part, 3)} \\times ${Tm} = ${nb(part * Tm / 3)}$ minutes${n > 1 ? ` par tour, donc $${n} \\times ${nb(part * Tm / 3)} = ${nb(e)}$ minutes en tout` : ''}.`,
fautes: [{ a: rep(n * (haut === sup ? 1 : 3) * Tm / 4), m: 'La hauteur ne varie pas à vitesse constante : la cabine change vite de hauteur au milieu, lentement en haut et en bas. Raisonne sur l\'angle parcouru.' }, { a: rep(n * (3 - part) * Tm / 3), m: `Place la hauteur sur le cercle et marque les deux points où la cabine y passe. Sur l'arc que tu as pris, la hauteur est-elle bien ${sup ? 'supérieure' : 'inférieure'} à celle de l'énoncé ?` }, ...(n > 1 ? [{ a: rep(part * Tm / 3), m: 'C\'est la durée pour un seul tour. Relis combien de temps dure le trajet.' }] : []), { a: rep(n * Tm / 2), m: 'La moitié du temps, c\'est pour la hauteur de l\'axe. Compare-la à la hauteur demandée.' }, ...(part === 2 ? [] : [{ a: rep(e / 2), m: 'La cabine passe à cette hauteur en montant et en descendant : compte les deux côtés du cercle.' }])]
});
},
() => {
const [k, a, d, fn, b] = cherche(() => [rnd(-7, 7, [0]), pick([2, 3, 4, 5, 6, 7]), pick([1, 1, 1, 2, 3]), pick(['sin', 'cos']), rnd(1, 9)], ([x, y, z]) => abs(x) > 1 && G.gcd(y, z) === 1 && abs(x) * y / z !== 1), up = pick([1, 0]), M = [abs(k) * a, d], u = d === 1 ? `\\${fn}(${a}x)` : `\\${fn}\\left(\\dfrac{${a}x}{${d}}\\right)`, val = fr(...M), g = fn === 'sin' ? 'cos' : 'sin', du = u.replace(fn, g);
const cd = fr(fn === 'sin' ? k * a : -k * a, d), sg = (fn === 'sin' ? k : -k) > 0 ? '+' : '';
return exo({
title: 'Valeur limite pour une fonction toujours monotone', skill: 'Utiliser l\'encadrement d\'un cosinus ou d\'un sinus pour le signe d\'une dérivée',
statement: `Soit $m$ un réel et $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = mx ${plus(k)}${u} + ${b}$. Quelle est la plus ${up ? 'petite' : 'grande'} valeur de $m$ pour laquelle $f$ est **${up ? '' : 'dé'}croissante sur $\\mathbb{R}$** ?`, answer: rep(up ? M[0] : -M[0], M[1]),
hint1: `Quel doit être le signe de $f'(x)$, pour **tous** les réels $x$ ?`, hint2: `$f'(x) = m ${sg}${cd}${du}$. Entre quelles valeurs le deuxième terme varie-t-il ?`,
solution: `La dérivée est $f'(x) = m ${sg}${cd}${du}$ pour tout réel $x$.\n\nLe deuxième terme prend toutes les valeurs entre $-${val}$ et $${val}$. Donc $f'(x)$ varie entre $m - ${val}$ et $m + ${val}$.\n\nLa fonction est ${up ? 'croissante' : 'décroissante'} sur $\\mathbb{R}$ si $f'(x)$ est toujours ${up ? 'positif ou nul : il faut et il suffit que $m - ' + val + ' \\ge 0$' : 'négatif ou nul : il faut et il suffit que $m + ' + val + ' \\le 0$'}.\n\nLa valeur cherchée est $m = ${up ? '' : '-'}${val}$. Dans ce cas, la dérivée ne s'annule qu'en des points isolés.`,
fautes: [{ a: rep(up ? -M[0] : M[0], M[1]), m: `Avec cette valeur, la dérivée atteint le mauvais signe. Écris sa plus ${up ? 'petite' : 'grande'} valeur en fonction de $m$.` }, { a: [String(abs(k)), String(-abs(k))], m: 'As-tu multiplié par la dérivée de l\'intérieur en dérivant ?' }, { a: '0', m: 'Avec $m = 0$, la fonction ondule : elle monte et descend tour à tour.' }]
});
},
() => {
const g = (x, y) => (y ? g(y, x % y) : x), ppcm = (x, y) => x * y / g(x, y), red = ([n, d]) => { const k = g(n, d); return [n / k, d / k]; };
const cas = cherche(() => { const l = [[2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [8, 1], [9, 1], [10, 1], [1, 2], [1, 3], [1, 4], [3, 2], [2, 3], [4, 3], [3, 4], [1, 5], [2, 5]]; const x = pick(l), y = pick(l), p = red([2 * x[1], x[0]]), q = red([2 * y[1], y[0]]); return { x, y, p, q, r: red([ppcm(p[0], q[0]), g(p[1], q[1])]) }; },
({ x, y, p, q, r }) => { const P = p[0] / p[1], Q = q[0] / q[1], Z = r[0] / r[1]; return P !== Q && Z <= 24 && Z !== P && Z !== Q && (Z !== 2 || Math.random() < 0.3) && x[1] + y[1] < 9; });
const { x, y, p, q, r } = cas, U = ([n, d], f) => (d === 1 ? `\\${f}(${n}x)` : `\\${f}\\left(\\dfrac{${n === 1 ? '' : n}x}{${d}}\\right)`), f1 = pick(['sin', 'cos']), f2 = pick(['sin', 'cos']), t = (z) => piT(z[0], z[1]), P = p[0] / p[1], Q = q[0] / q[1], Z = r[0] / r[1];
const so = red([p[0] * q[1] + q[0] * p[1], p[1] * q[1]]), pr = red([p[0] * q[0], p[1] * q[1]]), grand = P > Q ? p : q, petit = P > Q ? q : p, vu = (l) => l.filter((z) => z[0] / z[1] !== Z);
return exo({
title: 'Période d\'une somme', skill: 'Trouver une période commune à deux fonctions',
statement: `Soit $f(x) = ${U(x, f1)} + ${U(y, f2)}$. On admet que la plus petite période de $f$ est la plus petite période **commune** aux deux termes.\n\nCette période s'écrit $T = k\\pi$. Quelle est la valeur de $k$ ?\n\n*Écrire un entier ou une fraction irréductible.*`, answer: rep(...r),
hint1: 'Calcule d\'abord la période de chaque terme.', hint2: `Les périodes sont $${t(p)}$ et $${t(q)}$. Écris les premiers multiples de chacune, jusqu'à en trouver un commun.`,
solution: `Le premier terme a pour période $2\\pi$ divisé par $${fr(...x)}$, soit $${t(p)}$. Le second a pour période $2\\pi$ divisé par $${fr(...y)}$, soit $${t(q)}$.\n\nOn cherche le plus petit multiple commun : $${Math.round(Z / P)} \\times ${t(p)} = ${t(r)}$ et $${Math.round(Z / Q)} \\times ${t(q)} = ${t(r)}$. Aucun multiple plus petit ne convient aux deux, car $${Math.round(Z / P)}$ et $${Math.round(Z / Q)}$ n'ont pas de diviseur commun autre que $1$.\n\nDonc $T = ${t(r)}$ et $k = ${fr(...r)}$.`,
fautes: [{ a: rep(...grand), m: 'C\'est la plus grande des deux périodes. Au bout de ce temps, l\'autre terme a-t-il terminé un nombre entier de vagues ?' }, { a: rep(...petit), m: 'C\'est la plus petite des deux périodes. Au bout de ce temps, l\'autre terme n\'a pas fini sa vague.' }, ...[[[2, 1], '$2\\pi$ convient quand les deux coefficients sont entiers, mais est-ce ici une période de chaque terme, et la plus petite ?'], [so, 'On n\'additionne pas les deux périodes : on cherche une durée qui contient un nombre entier de fois chacune.'], [pr, 'On ne multiplie pas les deux périodes : on cherche leur plus petit multiple commun.']].filter(([z]) => vu([z]).length).map(([z, m]) => ({ a: rep(...z), m }))]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["TA9"] = "c4dcac";
