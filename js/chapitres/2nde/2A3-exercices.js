// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures2nde.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementsLycee.js, js/familles/2N1.js, js/familles/2N2.js, js/familles/2N3.js, js/familles/2N4.js, js/familles/2N5.js, js/familles/2A1.js, js/familles/2A2.js, js/familles/2A3.js, js/familles/2G1.js, js/familles/2G2.js, js/familles/2G3.js, js/familles/2S1.js, js/familles/2S2.js, js/familles/2S3.js, js/familles/2S4.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_2nd_sqrtParts(n) {
let a = 1;
let b = n;
for (let k = 2; k * k <= b; k++) {
while (b % (k * k) === 0) { b /= k * k; a *= k; }
}
return [a, b];
},
_2nd_sqrtTex(n) {
const [a, b] = this._2nd_sqrtParts(n);
if (b === 1) return String(a);
return (a === 1 ? '' : a) + `\\sqrt{${b}}`;
},
gen_2A3(tier) {
const xq = this._lyX('2A3', tier, [3, 2, 3, 0][tier - 1]);
if (xq) return xq;
const iv = (lc, a, b, rc) => this._2nd_iv(lc, a, b, rc);
if (tier === 1) {
const kind = this.randInt(0, 3);
if (kind === 0) {
let p = this.randInt(1, 9);
const q = this.randInt(2, 7);
while (this.gcd(p, q) !== 1) p = this.randInt(1, 9);
const s = this.randChoice([1, -1]);
const x = (s < 0 ? '-' : '') + `\\frac{${p}}{${q}}`;
return this.makeMcq('2A3', 1, 'Image par la fonction carré',
'Calculer le carré d\'une fraction',
`Calculer l'image de $${x}$ par la fonction carré.`,
`$${this.frac(p * p, q * q)}$`,
[`$${this.frac(-p * p, q * q)}$`, `$${this.frac(p * p, q)}$`, `$${this.frac(2 * p, q)}$`, `$${this.frac(p, q * q)}$`, `$${this.frac(2 * p, 2 * q + 1)}$`].filter((o) => !/^\$-?\d+\$$/.test(o)),
'Le carré d\'un nombre est toujours positif ou nul.',
'$\\left(\\frac{a}{b}\\right)^2 = \\frac{a^2}{b^2}$.',
`$\\left(${x}\\right)^2 = \\frac{${p * p}}{${q * q}}$.`.replace(`\\frac{${p * p}}{${q * q}}`, this.frac(p * p, q * q))
);
}
if (kind === 1) {
const [p, q] = Math.random() < 0.5 ? [this.randChoice([1, 2, 3, 4, 5, 6, 10]), 1] : this.randChoice([[1, 2], [3, 2], [5, 2], [1, 3], [2, 3], [4, 3], [1, 4], [3, 4], [1, 5], [2, 5], [1, 10], [3, 10]]);
const s = this.randChoice([1, -1]), x = this.frac(s * p, q), P = q > 1 ? `\\left(${x}\\right)` : this.paren(s * p), y = this.frac(s * p ** 3, q ** 3);
return this.makeMcq('2A3', 1, 'Image par la fonction cube',
'Calculer le cube d\'un nombre',
`**Pour aller plus loin** : calculer l'image de $${x}$ par la fonction cube $x \\mapsto x^3$.`,
`$${y}$`,
[`$${this.frac(-s * p ** 3, q ** 3)}$`, `$${3 * p % q || q < 2 ? this.frac(3 * s * p, q) : this.frac(s * p, q ** 3)}$`, ...(q > 1 ? [`$${this.frac(s * p ** 3, q)}$`] : []), `$${this.frac(p * p, q * q)}$`, ...(q > 1 ? [] : [`$${s * p ** 3 + s * p}$`])],
'Le cube d\'un nombre a le même signe que ce nombre.',
`$${P}^3 = ${P} \\times ${P} \\times ${P}$.`,
`$${P}^3 = ${y}$.`
);
}
if (kind === 2) {
let p = this.randInt(1, 9);
let q = this.randInt(2, 9);
while (this.gcd(p, q) !== 1 || p === q) { p = this.randInt(1, 9); q = this.randInt(2, 9); }
const s = this.randChoice([1, -1]);
const x = this.frac(s * p, q);
return this.makeMcq('2A3', 1, 'Image par la fonction inverse',
'Calculer l\'inverse d\'un nombre',
`Calculer l'image de $${x}$ par la fonction inverse $x \\mapsto \\frac{1}{x}$.`,
`$${this.frac(s * q, p)}$`,
[`$${this.frac(-s * q, p)}$`, `$${this.frac(-s * p, q)}$`, `$${this.frac(s * p * p, q * q)}$`, `$${this.frac(s * (q + 1), p)}$`, `$${this.frac(s * q, p + 1)}$`, `$${this.frac(s * q * q, p * p)}$`].filter((o) => !/^\$-?\d+\$$/.test(o) || /^\$-?\d+\$$/.test(`$${this.frac(s * q, p)}$`)),
'L\'inverse de $\\frac{a}{b}$ est $\\frac{b}{a}$, de même signe.',
'Ne confonds pas inverse et opposé.',
s < 0
? `Diviser par $\\frac{${p}}{${q}}$ revient à multiplier par $${this.frac(q, p)}$, et l'inverse d'un nombre négatif est négatif : $1 \\div \\left(${x}\\right) = ${this.frac(s * q, p)}$.`
: `Diviser par $\\frac{${p}}{${q}}$ revient à multiplier par $${this.frac(q, p)}$ : $1 \\div ${x} = ${this.frac(s * q, p)}$.`
);
}
const r = this.randInt(2, 15);
let k = this.randInt(2, 9);
while (k === r) k = this.randInt(2, 9);
return this.makeMcq('2A3', 1, 'Image par la fonction racine carrée',
'Calculer une racine carrée exacte',
`**Pour aller plus loin** : calculer l'image de $${r * r * k * k}$ par la fonction racine carrée.`,
`$${r * k}$`,
[`$${(r * r * k * k) / 2}$`.replace(/\./, '{,}'), `$${-r * k}$`, `$${r * k + 1}$`, `$${r + k}$`],
'Cherche le nombre positif dont le carré vaut ce nombre.',
`$${r * r * k * k} = ${r * r} \\times ${k * k}$.`,
`$\\sqrt{${r * r * k * k}} = \\sqrt{${r * r}} \\times \\sqrt{${k * k}} = ${r} \\times ${k} = ${r * k}$.`
);
}
if (tier === 2) {
const kind = this.randInt(0, 2);
if (kind === 0) {
const sub = this.randInt(0, 3);
let k;
let ans;
let sol;
if (sub === 0) { k = -this.randInt(1, 20); ans = 'S = \\emptyset'; sol = `Un carré est toujours positif ou nul, donc $x^2 = ${k}$ n'a pas de solution.`; }
else if (sub === 1) { const r = this.randInt(1, 12); k = r * r; ans = `S = \\{-${r} ; ${r}\\}`; sol = `$x^2 = ${k} \\iff x = -\\sqrt{${k}}$ ou $x = \\sqrt{${k}}$, soit $x = -${r}$ ou $x = ${r}$.`; }
else { k = this.randChoice([2, 3, 5, 6, 7, 8, 12, 18, 20, 27, 28, 32, 45, 50]); const t = this._2nd_sqrtTex(k); ans = `S = \\{-${t} ; ${t}\\}`; sol = `$x^2 = ${k} \\iff x = -\\sqrt{${k}}$ ou $x = \\sqrt{${k}}$${t !== `\\sqrt{${k}}` ? `, avec $\\sqrt{${k}} = ${t}$` : ''}.`; }
const t = k > 0 ? this._2nd_sqrtTex(k) : this._2nd_sqrtTex(-k);
return this._xa(sub === 1 ? [`(${-Math.sqrt(k)};${Math.sqrt(k)})`, 'Saisir les deux solutions dans l\'ordre croissant : (x1 ; x2).'] : null, '2A3', 2, 'Équation $x^2 = k$',
'Résoudre une équation avec la fonction carré',
`Résoudre dans $\\mathbb{R}$ l'équation $x^2 = ${k}$.`,
`$${ans}$`,
[`$S = \\{${t}\\}$`, `$S = \\{-${t} ; ${t}\\}$`, '$S = \\emptyset$', `$S = \\{${this.frac(k, 2)}\\}$`, `$S = \\{-${this.frac(Math.abs(k), 2)} ; ${this.frac(Math.abs(k), 2)}\\}$`, `$S = \\{-${Math.abs(k)} ; ${Math.abs(k)}\\}$`],
'Si $k > 0$, l\'équation $x^2 = k$ a deux solutions opposées ; si $k < 0$, aucune.',
'Pense aux deux solutions, positive et négative.',
`${sol} Donc $${ans}$.`
);
}
if (kind === 1) {
const [p, q] = Math.random() < 0.5 ? [this.randChoice([1, 2, 3, 4, 5, 6, 10]), 1] : this.randChoice([[1, 2], [3, 2], [5, 2], [1, 3], [2, 3], [4, 3], [1, 4], [3, 4], [1, 5], [2, 5], [1, 10], [3, 10]]);
const s = this.randChoice([1, -1]), x = this.frac(s * p, q), a = this.frac(p, q), k = this.frac(s * p ** 3, q ** 3), P = q > 1 ? `\\left(${x}\\right)` : this.paren(s * p);
const S = (t) => (q > 1 ? `$S = \\left\\{${t}\\right\\}$` : `$S = \\{${t}\\}$`);
return this._xa([this._xf(s * p, q)], '2A3', 2, 'Équation $x^3 = k$',
'Résoudre une équation avec la fonction cube',
`**Pour aller plus loin** : résoudre dans $\\mathbb{R}$ l'équation $x^3 = ${k}$.`,
S(x),
[S(`-${a} ; ${a}`), S(this.frac(-s * p, q)), '$S = \\emptyset$', S(this.frac(s * p ** 3, 3 * q ** 3))],
'La fonction cube est strictement croissante sur $\\mathbb{R}$ : chaque réel a un unique antécédent.',
q > 1 ? 'Cherche un nombre dont le numérateur et le dénominateur ont pour cubes ceux du nombre de droite.' : `Cherche le nombre dont le cube vaut $${k}$.`,
`$${P}^3 = ${k}$ et la fonction cube est strictement croissante, donc l'unique solution est $${x}$ : ${S(x)}.`
);
}
let p = this.randNonZero(-9, 9);
let q = this.randInt(1, 9);
while (this.gcd(p, q) !== 1) { p = this.randNonZero(-9, 9); q = this.randInt(1, 9); }
const k = this.frac(p, q);
return this._xa([this._xf(q, p)], '2A3', 2, 'Équation $\\frac{1}{x} = k$',
'Résoudre une équation avec la fonction inverse',
`Résoudre dans $\\mathbb{R}^*$ l'équation $\\dfrac{1}{x} = ${k}$.`,
`$S = \\left\\{${this.frac(q, p)}\\right\\}$`,
[`$S = \\left\\{${this.frac(-p, q)}\\right\\}$`, `$S = \\left\\{${this.frac(-q, p)}\\right\\}$`, '$S = \\emptyset$', `$S = \\left\\{${k}\\right\\}$`],
'Pour tout réel $x$ non nul, $\\frac{1}{1/x} = x$ : prends l\'inverse des deux membres.',
'Si $\\frac{1}{x} = k$ avec $k \\neq 0$, alors $x$ est l\'inverse de $k$.',
`$\\frac{1}{x} = ${k} \\iff x = ${this.frac(q, p)}$, donc $S = \\left\\{${this.frac(q, p)}\\right\\}$.`
);
}
if (tier === 3) {
const kind = this.randInt(0, 2);
if (kind === 0) {
const r = this.randInt(1, 9);
const k = r * r;
const less = Math.random() < 0.5;
const large = Math.random() < 0.5;
const sym = less ? (large ? '\\le' : '<') : (large ? '\\ge' : '>');
const inS = iv(large, -r, r, large);
const outS = `${iv(false, '-\\infty', -r, large)} \\cup ${iv(large, r, '+\\infty', false)}`;
const ans = less ? inS : outS;
return this.makeMcq('2A3', 3, 'Inéquation avec la fonction carré',
'Résoudre $x^2 < k$ ou $x^2 > k$ à l\'aide de la parabole',
`Résoudre dans $\\mathbb{R}$ l'inéquation $x^2 ${sym} ${k}$.`,
`$S = ${ans}$`,
[`$S = ${less ? outS : inS}$`, `$S = ${less ? iv(false, '-\\infty', r, large) : iv(large, r, '+\\infty', false)}$`, `$S = ${less ? iv(large, -k, k, large) : `${iv(false, '-\\infty', -k, large)} \\cup ${iv(large, k, '+\\infty', false)}`}$`, `$S = ${less ? iv(!large, -r, r, !large) : `${iv(false, '-\\infty', -r, !large)} \\cup ${iv(!large, r, '+\\infty', false)}`}$`],
`Trace la parabole $y = x^2$ et la droite $y = ${k}$.`,
`$x^2 = ${k}$ pour $x = -${r}$ et $x = ${r}$.`,
`La parabole est ${less ? 'en dessous' : 'au-dessus'} de la droite $y = ${k}$ ${less ? 'entre' : 'à l\'extérieur de'} $-${r}$ et $${r}$. Donc $S = ${ans}$.`
);
}
if (kind === 1) {
const k = this.randInt(1, 12);
const large = Math.random() < 0.5;
const ans = iv(true, 0, k * k, large);
return this.makeMcq('2A3', 3, 'Inéquation avec la fonction racine carrée',
'Résoudre $\\sqrt{x} \\le k$ en tenant compte de l\'ensemble de définition',
`**Pour aller plus loin** : résoudre dans $[0 ; +\\infty[$ l'inéquation $\\sqrt{x} ${large ? '\\le' : '<'} ${k}$.`,
`$S = ${ans}$`,
[`$S = ${iv(false, '-\\infty', k * k, large)}$`, `$S = ${iv(true, 0, k, large)}$`, `$S = ${iv(true, 0, 2 * k, large)}$`, `$S = ${iv(true, 0, k * k, !large)}$`],
'La fonction racine carrée est strictement croissante sur $[0 ; +\\infty[$.',
'N\'oublie pas que $x$ doit être positif ou nul.',
`Sur $[0 ; +\\infty[$, $\\sqrt{x} ${large ? '\\le' : '<'} ${k} \\iff x ${large ? '\\le' : '<'} ${k}^2 = ${k * k}$. Donc $S = ${ans}$.`
);
}
let p = this.randInt(1, 9);
let q = this.randInt(1, 6);
while (this.gcd(p, q) !== 1) { p = this.randInt(1, 9); q = this.randInt(1, 6); }
const k = this.frac(p, q);
const inv = this.frac(q, p);
const ans = `${iv(false, '-\\infty', 0, false)} \\cup ${iv(false, inv, '+\\infty', false)}`;
return this.makeMcq('2A3', 3, 'Inéquation avec la fonction inverse',
'Résoudre $\\frac{1}{x} < k$ en distinguant le signe de $x$',
`Résoudre dans $\\mathbb{R}^*$ l'inéquation $\\dfrac{1}{x} < ${k}$.`,
`$S = ${ans}$`,
[`$S = ${iv(false, inv, '+\\infty', false)}$`, `$S = ${iv(false, 0, inv, false)}$`, `$S = ${iv(false, '-\\infty', inv, false)}$`, `$S = ${iv(false, '-\\infty', 0, false)} \\cup ${iv(false, k, '+\\infty', false)}$`],
'Si $x < 0$, alors $\\frac{1}{x} < 0$ : l\'inégalité est automatiquement vraie.',
'Si $x > 0$, la fonction inverse est décroissante sur $]0 ; +\\infty[$.',
`Pour $x < 0$ : $\\frac{1}{x} < 0 < ${k}$, toujours vrai. Pour $x > 0$ : $\\frac{1}{x} < ${k} \\iff x > ${inv}$. Donc $S = ${ans}$.`
);
}
return null;
},
_XFIGSOL: 'Saisir la ou les solutions dans l\'ordre croissant, séparées par un point-virgule (par exemple -2;3), ou le mot « aucune ».',
_figListe(xs) {
const s = xs.map((x) => `$${x}$`);
return s.length < 2 ? s.join('') : `${s.slice(0, -1).join(', ')} et ${s[s.length - 1]}`;
},
_figAns(sols, mot) {
return !sols.length ? mot : sols.length === 1 ? String(sols[0]) : `(${sols.join(';')})`;
},
_figEns(sols) {
return sols.length ? `$\\mathcal{S} = \\{${sols.join(' ; ')}\\}$` : '$\\mathcal{S} = \\varnothing$';
},
_figRef(kind) {
if (kind === 'carre') {
return { f: (x) => x * x, tex: 'x^2', win: { xmin: -4, xmax: 4, ymin: -1, ymax: 10 },
desc: 'Courbe en forme de U, de sommet l\'origine, passant par les points (-3 ; 9), (-2 ; 4), (-1 ; 1), (0 ; 0), (1 ; 1), (2 ; 4) et (3 ; 9).' };
}
if (kind === 'abs') {
return { f: (x) => Math.abs(x), tex: '|x|', win: { xmin: -5, xmax: 5, ymin: -1, ymax: 5 },
desc: 'Courbe en forme de V, de sommet l\'origine, passant par les points (-4 ; 4), (-2 ; 2), (0 ; 0), (2 ; 2) et (4 ; 4).' };
}
return { f: (x) => 1 / x, tex: '\\frac{1}{x}', win: { xmin: -4, xmax: 4, ymin: -4, ymax: 4 },
desc: 'Courbe formée de deux branches séparées par l\'axe des ordonnées, passant par les points (-2 ; -0,5), (-1 ; -1), (1 ; 1) et (2 ; 0,5).' };
},
_figFn(f, a, b, w, X, Y, color, dash) {
const r = (v) => Math.round(v * 100) / 100;
let d = '';
let pen = false;
const n = Math.round((b - a) * 20);
for (let i = 0; i <= n; i++) {
const x = a + i / 20;
const y = f(x);
if (!(y >= w.ymin && y <= w.ymax)) { pen = false; continue; }
d += `${pen ? 'L' : 'M'} ${r(X(x))} ${r(Y(y))} `;
pen = true;
}
return `<path d="${d.trim()}" fill="none" stroke="${color}" stroke-width="${dash ? 2 : 2.2}"${dash ? ' stroke-dasharray="6 4"' : ''}/>`;
},
_figRefPlot(R, { a, b, win, k, dots, label }) {
const w = win || R.win;
const A = a === undefined ? w.xmin : a;
const B = b === undefined ? w.xmax : b;
return this._figPlane({ ...w, label }, (X, Y) => {
let s = this._figFn(R.f, A, B, w, X, Y, '#2563eb');
if (k !== undefined) s += `<line x1="${X(w.xmin)}" y1="${Y(k)}" x2="${X(w.xmax)}" y2="${Y(k)}" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="6 4"/>`;
(dots || []).forEach((x) => { s += `<circle cx="${X(x)}" cy="${Y(R.f(x))}" r="3.2" fill="#2563eb"/>`; });
return s;
});
},
_x2A3gid(tier) {
const mode = this.randChoice(['id', 'sens', 'img']);
const kind = this.randChoice(mode === 'id' ? ['carre', 'abs', 'inv', 'lin'] : ['carre', 'abs', 'inv']);
const R = kind === 'lin' ? { f: (x) => x, tex: 'x', win: { xmin: -4, xmax: 4, ymin: -4, ymax: 4 } } : this._figRef(kind);
const fig = kind === 'lin' ? '' : this._figRefPlot(R, { label: R.desc });
if (mode === 'id') {
const opt = { carre: '$x \\mapsto x^2$', abs: '$x \\mapsto |x|$', inv: '$x \\mapsto \\frac{1}{x}$', lin: '$x \\mapsto x$' };
const nom = { carre: 'la fonction carré', abs: 'la fonction valeur absolue', inv: 'la fonction inverse', lin: 'la fonction affine' };
const val = (c, x) => (c === 'inv' ? this.frac(1, x) : String({ carre: x * x, abs: Math.abs(x), lin: x }[c]));
const trace = this.randInt(0, 1) === 1;
let x0, x1, enonce;
if (trace) {
const [a, b] = this.randChoice({
carre: [[-3, 3], [-3, 1], [-1, 3], [-2, 3], [-3, 2], [0, 3], [-3, 0], [-2, 1]],
abs: [[-5, 5], [-4, 2], [-2, 4], [-3, 5], [-5, 3], [-2, 5], [-3, 2]],
inv: [[-4, 4], [0, 4], [-4, 0], [-4, 2], [-2, 4]],
lin: [[-4, 4], [-4, 2], [-3, 4], [-2, 3], [-3, 1], [-4, 0]]
}[kind]);
const pts = Array.from({ length: b - a + 1 }, (_, i) => a + i).filter((x) => (kind === 'inv' ? [1, 2, 4].includes(Math.abs(x)) : true));
const lus = pts.filter((x) => (kind === 'inv' ? Math.abs(x) === 2 : Math.abs(x) >= 2 && (x < 0 || kind === 'carre')));
x0 = this.randChoice(lus);
const forme = { carre: 'Courbe arrondie', abs: 'Courbe formée de deux segments de même extrémité, l\'origine', inv: a < 0 && b > 0 ? 'Courbe formée de deux branches séparées par l\'axe des ordonnées' : 'Courbe d\'une seule branche, qui se rapproche de l\'axe des ordonnées sans le toucher', lin: 'Segment de droite' }[kind];
const label = `${forme}, tracé${kind === 'lin' ? '' : 'e'} entre les abscisses ${a} et ${b}, passant par les points ${pts.map((x) => `(${x} ; ${String(R.f(x)).replace('.', ',')})`).join(', ')}.`;
enonce = `La courbe ci-dessous représente une fonction de référence, entre les abscisses $${a}$ et $${b}$.\n${this._figRefPlot(R, { a, b, label })}Quelle est cette fonction ?`;
} else {
x0 = -this.randInt(2, 6);
x1 = this.randInt(2, 6, [-x0]);
const pt = (n, x) => `$${n}\\left(${x} ; ${val(kind, x)}\\right)$`;
const [u, v] = this.randInt(0, 1) ? [x0, x1] : [x1, x0];
enonce = `La courbe d'une fonction de référence passe par les points ${pt('A', u)} et ${pt('B', v)}.\nQuelle est cette fonction ?`;
}
const autres = Object.keys(opt).filter((c) => c !== kind);
const q = this._xa('keep', '2A3', tier, 'Reconnaître une courbe de référence',
'Associer une fonction de référence à sa courbe', enonce,
opt[kind], autres.map((c) => opt[c]),
trace ? 'Lis les coordonnées d\'un ou deux points de la courbe, puis teste chaque fonction proposée.' : 'Un point est sur la courbe de $f$ si son ordonnée est l\'image de son abscisse par $f$.',
`Calcule l'image de $${x0}$ par chaque fonction proposée, puis compare avec l'ordonnée du point d'abscisse $${x0}$.`,
`Le point d'abscisse $${x0}$ a pour ordonnée $${val(kind, x0)}$. Or l'image de $${x0}$ est $${val(kind, x0)}$ par $x \\mapsto ${R.tex}$. Par les autres fonctions proposées, elle est différente : ${autres.map((c) => `$${val(c, x0)}$ par $x \\mapsto ${{ carre: 'x^2', abs: '|x|', inv: '\\frac{1}{x}', lin: 'x' }[c]}$`).join(', ')}. C'est donc ${nom[kind]} ${opt[kind]}.`);
q.fautes = autres.map((c) => ({ a: opt[c], m: `Cette fonction associe $${val(c, x0)}$ à $${x0}$. Est-ce bien l'ordonnée du point d'abscisse $${x0}$ ?` }));
return q;
}
if (mode === 'sens') {
const lim = kind === 'carre' ? 3 : kind === 'abs' ? 5 : 4;
const T = 'Sens de variation lu sur une courbe de référence', SK = 'Lire le sens de variation d\'une fonction de référence sur sa courbe';
const debut = `La courbe ci-dessous représente la fonction $x \\mapsto ${R.tex}$.\n${fig}`;
if (this.randInt(0, 2) > 0) {
const cas = kind === 'inv' ? this.randInt(0, 1) : this.randInt(0, 2), bas = kind === 'inv' ? 1 : 0;
const u = this.randInt(bas, lim - 1), w = this.randInt(u + 1, lim);
const [a, b] = cas === 2 ? [-this.randInt(1, lim), this.randInt(1, lim)] : cas === 1 ? [u, w] : [u ? -w : -w, u ? -u : 0];
const CR = 'croissante', DE = 'décroissante', DC = 'décroissante, puis croissante', CD = 'croissante, puis décroissante', CO = 'constante';
const bon = kind === 'inv' ? DE : [DE, CR, DC][cas];
const suivre = `Repère $${a}$ et $${b}$ sur l'axe des abscisses, puis suis la courbe de gauche à droite, de l'un à l'autre.`;
const M = {
[CR]: cas === 2 ? 'Suis la courbe sur tout l\'intervalle, en partant de sa borne de gauche : va-t-elle toujours dans le même sens ?' : `${suivre} Monte-t-elle ?`,
[DE]: cas === 2 ? 'Suis la courbe sur tout l\'intervalle, jusqu\'à sa borne de droite : va-t-elle toujours dans le même sens ?' : `${suivre} Descend-elle ?`,
[DC]: kind === 'inv' ? `${suivre} Change-t-elle de sens en chemin ?` : 'Cherche où la courbe change de sens. Cette abscisse est-elle à l\'intérieur de l\'intervalle donné ?',
[CD]: `${suivre} Que fait-elle en premier ?`,
[CO]: 'La courbe d\'une fonction constante est horizontale. Est-ce le cas ici ?'
};
const q = this._xa('keep', '2A3', tier, T, SK, `${debut}Sur l'intervalle $[${a} ; ${b}]$, quel est le sens de variation de cette fonction ?`,
`Elle est ${bon}.`, [CR, DE, DC, CD, CO].filter((x) => x !== bon).map((x) => `Elle est ${x}.`),
'Une fonction est croissante si sa courbe monte quand on la parcourt de gauche à droite, décroissante si elle descend.', suivre,
kind === 'inv' ? `L'intervalle $[${a} ; ${b}]$ ne contient pas $0$ : la courbe y est d'un seul tenant. De gauche à droite, elle descend. La fonction inverse est donc décroissante sur cet intervalle.`
: `La courbe descend jusqu'à l'origine, puis remonte. ${cas === 2 ? `L'intervalle $[${a} ; ${b}]$ contient $0$ à l'intérieur : la fonction est décroissante sur $[${a} ; 0]$, puis croissante sur $[0 ; ${b}]$.` : `L'intervalle $[${a} ; ${b}]$ est entièrement ${cas ? 'du côté des nombres positifs : la courbe y monte, donc la fonction y est croissante' : 'du côté des nombres négatifs : la courbe y descend, donc la fonction y est décroissante'}.`}`);
q.fautes = Object.keys(M).filter((x) => x !== bon).map((x) => ({ a: `Elle est ${x}.`, m: M[x] }));
return q;
}
const up = kind !== 'inv' && Math.random() < 0.5, mot = up ? 'croissante' : 'décroissante', p0 = kind === 'inv' ? 1 : 0;
const cote = (droite) => { const u = this.randInt(p0, lim - 1), w = this.randInt(u + 1, lim); return this.randInt(0, 2) === 0 ? (kind === 'inv' ? (droite ? ']0 ; +\\infty[' : ']-\\infty ; 0[') : droite ? '[0 ; +\\infty[' : ']-\\infty ; 0]') : droite ? `[${u} ; ${w}]` : `[${-w} ; ${u ? -u : 0}]`; };
const travers = () => `[${-this.randInt(1, lim)} ; ${this.randInt(1, lim)}]`;
const zone = cote(kind === 'inv' ? Math.random() < 0.5 : up);
const x1 = travers();
let x2 = travers();
if (x2 === x1) x2 = x1 === '[-1 ; 1]' ? '[-2 ; 1]' : '[-1 ; 1]';
const wrong = kind === 'inv' ? [x1, x2, ']-1 ; 1['] : [cote(!up), x1, '\\mathbb{R}'];
const q = this._xa('keep', '2A3', tier, T, SK, `${debut}Sur lequel de ces intervalles cette fonction est-elle ${mot} ?`,
`$${zone}$`, wrong.map((w) => `$${w}$`),
`Une fonction est ${mot} sur un intervalle si sa courbe y ${up ? 'monte' : 'descend'} quand on la parcourt de gauche à droite.`,
kind === 'inv' ? 'La courbe est coupée en deux branches de part et d\'autre de $x = 0$ : un intervalle qui contient $0$ peut-il convenir ?' : 'Parcours la courbe de gauche à droite et repère l\'abscisse à laquelle elle change de sens.',
kind === 'inv' ? `La fonction inverse n'est pas définie en $0$ : on étudie chaque branche séparément, et un intervalle qui contient $0$ ne convient pas. Sur $${zone}$, la courbe descend quand on la parcourt de gauche à droite : la fonction y est décroissante.`
: `La courbe descend jusqu'à l'origine, puis remonte. La fonction est donc décroissante sur $]-\\infty ; 0]$ et croissante sur $[0 ; +\\infty[$. Parmi les intervalles proposés, seul $${zone}$ est entièrement du bon côté.`);
q.fautes = wrong.map((w, i) => ({ a: `$${w}$`, m: kind === 'inv' ? 'Cet intervalle contient $0$, qui n\'a pas d\'inverse : la courbe y est coupée en deux.' : i ? 'Cet intervalle contient des nombres négatifs et des nombres positifs : la courbe y change de sens.' : 'Sur cette partie de l\'axe, parcours la courbe de gauche à droite : monte-t-elle ou descend-elle ?' }));
return q;
}
const a = kind === 'inv' ? this.randChoice([-1, 1]) : this.randNonZero(kind === 'abs' ? -4 : -3, kind === 'abs' ? 4 : 3);
const v = R.f(a);
const calc = kind === 'carre' ? `${a < 0 ? `(${a})` : a}^2 = ${v}` : kind === 'abs' ? `|${a}| = ${v}` : `f(${a}) = ${a < 0 ? `1 \\div (${a})` : `\\frac{1}{${a}}`} = ${v}`;
return this.makeExact('2A3', tier, 'Lire une image sur une courbe de référence',
'Lire graphiquement l\'image d\'un nombre par une fonction de référence',
`La courbe ci-dessous représente la fonction $f : x \\mapsto ${R.tex}$.\n${fig}Lire graphiquement l'image de $${a}$ par $f$.`,
String(v),
'L\'image d\'un nombre $a$ est l\'ordonnée du point de la courbe d\'abscisse $a$.',
`Place-toi en $x = ${a}$ sur l'axe des abscisses, va à la verticale jusqu'à la courbe, puis lis l'ordonnée.`,
`Le point de la courbe d'abscisse $${a}$ a pour ordonnée $${v}$, donc $f(${a}) = ${v}$. Par le calcul, on retrouve $${calc}$.`,
{ instruction: 'Saisir un nombre entier.' });
},
_x2A3gsol(tier) {
const kind = this.randChoice(['carre', 'abs', 'inv']);
const R = this._figRef(kind);
let k;
let sols;
let t;
if (kind === 'inv') {
const c = this.randChoice([[1, [1], '1'], [-1, [-1], '-1'], [0.5, [2], '\\frac{1}{2}'], [-0.5, [-2], '-\\frac{1}{2}'], [0, [], '0']]);
[k, sols, t] = c;
} else {
const r = kind === 'carre' ? this.randChoice([null, 0, 1, 2, 3]) : this.randChoice([null, 0, 1, 2, 3, 4]);
k = r === null ? -1 : kind === 'carre' ? r * r : r;
sols = r === null ? [] : r === 0 ? [0] : [-r, r];
t = String(k);
}
const eq = `${R.tex} = ${t}`;
const fig = this._figRefPlot(R, { k, label: `${R.desc} Une droite horizontale d'équation y = ${String(k).replace('.', ',')} est tracée en pointillés.` });
const fin = !sols.length
? `La droite d'équation $y = ${t}$ ne rencontre pas la courbe : l'équation n'a aucune solution, $\\mathcal{S} = \\varnothing$.`
: sols.length === 1
? `La droite d'équation $y = ${t}$ rencontre la courbe en un seul point, d'abscisse $${sols[0]}$ : ${this._figEns(sols)}.`
: `La droite d'équation $y = ${t}$ rencontre la courbe en deux points, d'abscisses ${this._figListe(sols)} : ${this._figEns(sols)}.`;
return this.makeExact('2A3', tier, 'Résoudre graphiquement $f(x) = k$ (fonction de référence)',
'Résoudre graphiquement une équation à l\'aide d\'une courbe de référence',
`On a tracé ci-dessous la courbe de la fonction $x \\mapsto ${R.tex}$ et, en pointillés, la droite d'équation $y = ${t}$.\n${fig}Résoudre graphiquement dans $\\mathbb{R}$ l'équation $${eq}$.`,
this._figAns(sols, 'aucune'),
'Les solutions sont les abscisses des points d\'intersection de la courbe et de la droite.',
`Repère les points où la droite d'équation $y = ${t}$ rencontre la courbe : combien y en a-t-il ?`,
fin,
{ instruction: this._XFIGSOL });
},
_figPos(sym) {
return { '\\le': 'sur ou au-dessous de', '<': 'strictement au-dessous de', '\\ge': 'sur ou au-dessus de', '>': 'strictement au-dessus de' }[sym];
},
_X2A3IV: 'Écrire l\'ensemble sous forme d\'intervalle ou de réunion d\'intervalles (symbole ∪ ou U), par exemple [-3;-1[∪]2;3].',
_x2A3gine(tier) {
const iv = (lc, a, b, rc) => this._2nd_iv(lc, a, b, rc);
const kind = this.randChoice(['carre', 'abs', 'inv']);
const R = this._figRef(kind);
const sym = this.randChoice(['\\le', '<', '\\ge', '>']);
const strict = sym === '<' || sym === '>';
const below = sym === '\\le' || sym === '<';
const key = { '\\le': 'le', '<': 'lt', '\\ge': 'ge', '>': 'gt' }[sym];
const flip = { le: 'lt', lt: 'le', ge: 'gt', gt: 'ge' }[key];
const comp = { le: 'ge', lt: 'gt', ge: 'le', gt: 'lt' }[key];
let all;
let wrong;
let dom;
let t;
let k;
let r;
let plot;
if (kind === 'inv') {
[k, r, t] = this.randChoice([[1, 1, '1'], [0.5, 2, '\\frac{1}{2}']]);
dom = ']0 ; 4]';
all = { le: iv(true, r, 4, true), lt: iv(false, r, 4, true), ge: iv(false, 0, r, true), gt: iv(false, 0, r, false) };
wrong = [all[flip], all[comp], all[{ le: 'gt', lt: 'ge', ge: 'lt', gt: 'le' }[key]]];
plot = { a: 0, b: 4, win: { xmin: -1, xmax: 5, ymin: -1, ymax: 5 }, dots: [4] };
} else {
const D = kind === 'carre' ? 3 : 5;
r = kind === 'carre' ? this.randInt(1, 2) : this.randInt(1, 4);
k = kind === 'carre' ? r * r : r;
t = String(k);
dom = `[-${D} ; ${D}]`;
const out = (lc, rc) => `${iv(true, -D, -r, lc)} \\cup ${iv(rc, r, D, true)}`;
all = { le: iv(true, -r, r, true), lt: iv(false, -r, r, false), ge: out(true, true), gt: out(false, false) };
wrong = [all[flip], all[comp], below ? iv(!strict, 0, r, !strict) : iv(!strict, r, D, true)];
plot = { a: -D, b: D, dots: [-D, D], win: kind === 'abs' ? { xmin: -6, xmax: 6, ymin: -1, ymax: 6 } : undefined };
}
const pos = this._figPos(sym);
const cuts = kind === 'inv' ? `au point d'abscisse $${r}$` : `aux points d'abscisses $${-r}$ et $${r}$`;
const fig = this._figRefPlot(R, { ...plot, k, label: `${kind === 'inv' ? 'Courbe d\'une seule branche, qui descend toujours et reste au-dessus de l\'axe des abscisses. Elle passe par les points (1 ; 1), (2 ; 0,5) et (4 ; 0,25).' : R.desc} La courbe est tracée sur l'intervalle ${dom}. Une droite horizontale d'équation y = ${String(k).replace('.', ',')} est tracée en pointillés.` });
return this._xa([this._xIv(`$${all[key]}$`), this._X2A3IV, null, 'intervalle'], '2A3', tier, 'Résoudre graphiquement une inéquation $f(x) \\le k$',
'Résoudre graphiquement une inéquation à l\'aide d\'une courbe de référence',
`On a tracé ci-dessous la courbe de la fonction $x \\mapsto ${R.tex}$ sur l'intervalle $${dom}$ et, en pointillés, la droite d'équation $y = ${t}$.\n${fig}Par lecture graphique, quel est l'ensemble des solutions sur $${dom}$ de l'inéquation $${R.tex} ${sym} ${t}$ ?`,
`$${all[key]}$`, wrong.map((w) => `$${w}$`),
`On cherche les abscisses des points de la courbe situés ${pos} la droite.`,
kind === 'inv' ? `La droite rencontre la courbe ${cuts}. De quel côté de cette abscisse la courbe est-elle ${below ? 'au-dessous' : 'au-dessus'} de la droite ?` : `La droite rencontre la courbe ${cuts}. Entre ces deux abscisses, la courbe est-elle au-dessus ou au-dessous de la droite ?`,
`La droite rencontre la courbe ${cuts}. Les points de la courbe situés ${pos} la droite ont pour abscisses les nombres de $${all[key]}$. ${strict ? 'L\'inégalité est stricte : les abscisses des points d\'intersection sont exclues.' : 'L\'inégalité est large : les abscisses des points d\'intersection sont incluses.'} Donc $\\mathcal{S} = ${all[key]}$.`);
},
_x2A3gfg(tier) {
const iv = (lc, a, b, rc) => this._2nd_iv(lc, a, b, rc);
const asIne = Math.random() < 0.5;
const L = asIne ? 2 : 3;
const a = this.randInt(-L, L - 2);
const b = this.randInt(a + 2, L);
const m = a + b;
const p = -a * b;
const tex = this.poly([[m, 'x'], [p, '']]);
const R = this._figRef('carre');
const lo = asIne ? -3 : -4;
const hi = asIne ? 3 : 4;
const label = `Parabole d'équation y = x² et droite passant par les points (${a} ; ${a * a}) et (${b} ; ${b * b}).`;
const fig = this._figPlane({ ...R.win, label }, (X, Y) => this._figFn(R.f, lo, hi, R.win, X, Y, '#2563eb') + this._figFn((x) => m * x + p, lo, hi, R.win, X, Y, '#dc2626', true));
const pts = `aux points d'abscisses $${a}$ et $${b}$`;
const intro = `On a tracé ci-dessous${asIne ? ', sur l\'intervalle $[-3 ; 3]$,' : ''} la parabole d'équation $y = x^2$ et, en pointillés, la droite d'équation $y = ${tex}$.\n${fig}`;
if (!asIne) {
return this.makeExact('2A3', tier, 'Résoudre graphiquement $x^2 = mx + p$',
'Résoudre graphiquement une équation avec une parabole et une droite',
`${intro}Résoudre graphiquement l'équation $x^2 = ${tex}$.`,
`(${a};${b})`,
'Les solutions sont les abscisses des points d\'intersection de la parabole et de la droite.',
'Repère les deux points communs à la parabole et à la droite, puis descends jusqu\'à l\'axe des abscisses.',
`La parabole et la droite se coupent ${pts}, c'est-à-dire aux points $(${a} ; ${a * a})$ et $(${b} ; ${b * b})$ : $\\mathcal{S} = \\{${a} ; ${b}\\}$.`,
{ instruction: this._XFIGSOL });
}
const sym = this.randChoice(['\\le', '<', '\\ge', '>']);
const key = { '\\le': 'le', '<': 'lt', '\\ge': 'ge', '>': 'gt' }[sym];
const strict = sym === '<' || sym === '>';
const out = (lc, rc) => `${iv(true, -3, a, lc)} \\cup ${iv(rc, b, 3, true)}`;
const all = { le: iv(true, a, b, true), lt: iv(false, a, b, false), ge: out(true, true), gt: out(false, false) };
const third = { le: iv(true, -3, b, true), lt: iv(false, a, 3, true), ge: iv(true, b, 3, true), gt: iv(false, b, 3, true) };
const wrong = [all[{ le: 'lt', lt: 'le', ge: 'gt', gt: 'ge' }[key]], all[{ le: 'ge', lt: 'gt', ge: 'le', gt: 'lt' }[key]], third[key]];
const pos = this._figPos(sym);
return this._xa([this._xIv(`$${all[key]}$`), this._X2A3IV, null, 'intervalle'], '2A3', tier, 'Résoudre graphiquement $x^2 \\le mx + p$',
'Résoudre graphiquement une inéquation avec une parabole et une droite',
`${intro}Par lecture graphique, quel est l'ensemble des solutions sur $[-3 ; 3]$ de l'inéquation $x^2 ${sym} ${tex}$ ?`,
`$${all[key]}$`, wrong.map((w) => `$${w}$`),
`On cherche les abscisses des points de la parabole situés ${pos} la droite.`,
`La parabole et la droite se coupent ${pts}. Entre ces deux abscisses, laquelle des deux est au-dessus de l'autre ?`,
`La parabole et la droite se coupent ${pts}. Entre ces deux abscisses, la parabole est au-dessous de la droite ; en dehors, elle est au-dessus. Les points de la parabole situés ${pos} la droite ont pour abscisses les nombres de $${all[key]}$. ${strict ? 'L\'inégalité est stricte : les abscisses des points d\'intersection sont exclues.' : 'L\'inégalité est large : les abscisses des points d\'intersection sont incluses.'} Donc $\\mathcal{S} = ${all[key]}$.`);
},
_x2A3sq(tier) {
const a = this.randNonZero(-6, 6);
const r = this.randInt(1, 8);
const lin = this.poly([[1, 'x'], [-a, '']]);
if (tier <= 3) {
return this.makeExact('2A3', tier, 'Équation $(x - a)^2 = k$',
'Résoudre une équation avec la fonction carré',
`Résoudre dans $\\mathbb{R}$ l'équation $(${lin})^2 = ${r * r}$.`,
`(${a - r};${a + r})`,
'L\'équation $X^2 = k$ (avec $k > 0$) a deux solutions : $X = -\\sqrt{k}$ et $X = \\sqrt{k}$.',
`Pose $X = ${lin}$ et résous $X^2 = ${r * r}$.`,
`$(${lin})^2 = ${r * r} \\iff ${lin} = -${r}$ ou $${lin} = ${r}$, soit $x = ${a - r}$ ou $x = ${a + r}$.`,
{ instruction: 'Saisir les deux solutions dans l\'ordre croissant : (x1 ; x2).' });
}
const less = Math.random() < 0.5;
const large = Math.random() < 0.5;
const sym = less ? (large ? '\\le' : '<') : (large ? '\\ge' : '>');
const S = less ? this._2nd_iv(large, a - r, a + r, large) : `${this._2nd_iv(false, '-\\infty', a - r, large)} \\cup ${this._2nd_iv(large, a + r, '+\\infty', false)}`;
return this.makeExact('2A3', 4, 'Inéquation $(x - a)^2 \\le k$',
'Résoudre une inéquation avec la fonction carré',
`L'ensemble des solutions de l'inéquation $(${lin})^2 ${sym} ${r * r}$ est ${less ? 'un intervalle' : 'la réunion de deux intervalles'} dont les bornes finies sont $m < M$. Saisir $(m ; M)$.`,
`(${a - r};${a + r})`,
`Pose $X = ${lin}$ : résous d'abord $X^2 ${sym} ${r * r}$ avec la parabole $y = X^2$.`,
`$X^2 ${sym} ${r * r}$ équivaut à ${less ? `$-${r} ${large ? '\\le' : '<'} X ${large ? '\\le' : '<'} ${r}$` : `$X ${large ? '\\le' : '<'} -${r}$ ou $X ${large ? '\\ge' : '>'} ${r}$`}.`,
`On revient à $x = X ${this.formatSign(a)}$ : $S = ${S}$. Les bornes sont $${a - r}$ et $${a + r}$.`,
{ instruction: 'Saisir (m ; M), par exemple (-3;5).' });
},
_x2A3sqrt() {
const a = this.randNonZero(-5, 5);
const k = this.randInt(1, 7);
const b = this.randInt(-9, 9);
const lin = this.poly([[a, 'x'], [b, '']]);
return this.makeExact('2A3', 4, 'Équation $\\sqrt{ax + b} = k$',
'Résoudre une équation avec la fonction racine carrée',
`**Pour aller plus loin** : résoudre l'équation $\\sqrt{${lin}} = ${k}$.`,
this._xf(k * k - b, a),
'Pour $k \\ge 0$ : $\\sqrt{X} = k \\iff X = k^2$.',
`Résous $${lin} = ${k * k}$.`,
`Comme $${k} \\ge 0$ : $${this._iffChain(`\\sqrt{${lin}} = ${k}`, `${lin} = ${k * k}`, `${this.coefStr(a, 'x')} = ${k * k - b}`, `x = ${this.frac(k * k - b, a)}`)}$. (Pour cette valeur, $${lin} = ${k * k} \\ge 0$.)`);
},
_x2A3abs(tier) {
if (tier <= 2) {
const a = this.randNonZero(-15, 15);
const b = this.randNonZero(-15, 15);
return this.makeExact('2A3', tier, 'Fonction valeur absolue',
'Connaître la fonction valeur absolue',
`Soit $f$ la fonction valeur absolue : $f(x) = |x|$. Calculer $f(${a}) - f(${b})$.`,
String(Math.abs(a) - Math.abs(b)),
'$|x| = x$ si $x \\ge 0$ et $|x| = -x$ si $x < 0$.',
'Calcule séparément chaque image : elles sont positives ou nulles.',
`$f(${a}) = |${a}| = ${Math.abs(a)}$ et $f(${b}) = |${b}| = ${Math.abs(b)}$, donc $f(${a}) - f(${b}) = ${Math.abs(a)} - ${Math.abs(b)} = ${Math.abs(a) - Math.abs(b)}$.`);
}
if (tier === 3) {
const k = this.randInt(1, 12);
const large = Math.random() < 0.5;
return this.makeExact('2A3', 3, 'Inéquation avec la fonction valeur absolue',
'Résoudre $|x| \\le k$ à l\'aide de la courbe de la fonction valeur absolue',
`L'ensemble des solutions de l'inéquation $|x| ${large ? '\\le' : '<'} ${k}$ est un intervalle de bornes $m < M$. Saisir $(m ; M)$.`,
`(${-k};${k})`,
'La courbe de $x \\mapsto |x|$ est formée de deux demi-droites symétriques par rapport à l\'axe des ordonnées.',
`$|x|$ est la distance de $x$ à $0$ : cherche les réels à distance ${large ? 'au plus' : 'strictement inférieure à'} ${k} de $0$.`,
`$|x| ${large ? '\\le' : '<'} ${k} \\iff -${k} ${large ? '\\le' : '<'} x ${large ? '\\le' : '<'} ${k}$ : $S = ${this._2nd_iv(large, -k, k, large)}$, bornes $-${k}$ et $${k}$.`,
{ instruction: 'Saisir (m ; M), par exemple (-4;4).' });
}
const c = this.randNonZero(-5, 5);
const k = this.randInt(-6, 6);
const d1 = this.randInt(1, 7);
let d2 = this.randInt(1, 7);
if (d2 === d1) d2 = d1 === 7 ? 1 : d1 + 1;
const a = c - d1;
const b = c + d2;
const D = Math.max(d1, d2);
const m = k;
const M = k + D;
const fx = `|x ${this.formatSign(-c)}|${k ? ` ${this.formatSign(k)}` : ''}`;
const plusK = k ? ` ${this.formatSign(k)}` : '';
return this.makeExact('2A3', 4, 'Extremums d\'une fonction avec valeur absolue',
'Utiliser la valeur absolue comme distance pour trouver des extremums',
`Soit $f(x) = ${fx}$ sur l'intervalle $[${a} ; ${b}]$. Donner le minimum $m$ et le maximum $M$ de $f$ sur cet intervalle : saisir $(m ; M)$.`,
`(${m};${M})`,
`$|x ${this.formatSign(-c)}|$ est la distance entre $x$ et $${c}$ : elle est la plus petite quand $x = ${c}$.`,
`Pour le maximum, compare les distances de $${c}$ aux deux bornes $${a}$ et $${b}$.`,
`$${c}$ appartient à $[${a} ; ${b}]$ : le minimum est $f(${c}) = ${k ? `0${plusK} = ${m}` : '0'}$. La plus grande distance de $x$ à $${c}$ est atteinte en $x = ${d1 > d2 ? a : b}$ et vaut $${D}$, donc le maximum est $${k ? `${D}${plusK} = ${M}` : `f(${d1 > d2 ? a : b}) = ${M}`}$.`,
{ instruction: 'Saisir (m ; M), par exemple (-2;7).' });
}
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'2A3': { 1: ['_x2A3abs', '_x2A3gid', '_x2A3gsol'], 2: ['_x2A3gine', '_x2A3gfg'], 3: ['_x2A3sq', '_x2A3abs'], 4: ['_x2A3sqrt', '_x2A3sq', '_x2A3abs'] }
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
const essais = (...s) => Array.from({ length: 121 }, (_, i) => i / 2 - 30).concat(s);
const FRACTION = '\n\n*Écrire un entier ou une fraction irréductible, par exemple 3/4.*';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_2A3() {
const r = rnd(2, 9), b = rnd(1, 9), m = pick([1, 1, 2, 3]);
if (Math.random() < 0.5) {
return {
type: 'equivalence', sujet: 'inéquation avec un carré', intro: `${nom()} résout l'inéquation $${m > 1 ? `${m}x^2 + ${m * b} \\leqslant ${m * (r * r + b)}` : `x^2 + ${b} \\leqslant ${r * r + b}`}$.`, fausse: m > 1 ? 4 : 3, v: { xs: essais(r, -r) },
lignes: [...(m > 1 ? [`$${m}x^2 + ${m * b} \\leqslant ${m * (r * r + b)}$`] : []), `$x^2 + ${b} \\leqslant ${r * r + b}$`, `$x^2 \\leqslant ${r * r}$`, `$x \\leqslant ${r}$`],
pourquoi: `$-${r + 1}$ est inférieur à $${r}$, mais son carré dépasse $${r * r}$ : la fonction carré n'est pas croissante sur $\\mathbb{R}$.`,
correction: `L'ensemble des solutions est $[-${r} ; ${r}]$.`,
demande: 'L\'ensemble des solutions est un intervalle $[\\alpha ; ' + r + ']$. Combien vaut $\\alpha$ ?', reponse: -r, cible: String(-r),
indice: 'Trace la parabole et la droite horizontale.', indice2: 'Teste un nombre négatif très éloigné de $0$.'
};
}
const p = rnd(2, 5), q = p + rnd(1, 5), deb = pick([0, 1]);
return {
type: 'relations', sujet: 'comparer des inverses', intro: `${nom()} compare $A = ${fr(1, p)} + 1$ et $B = ${fr(1, q)} + 1$.`, fausse: 2 + deb, v: { A: 1 / p + 1, B: 1 / q + 1 },
lignes: [...(deb ? [`$${p} < ${q}$`] : []), `$0 < ${p} < ${q}$`, `$${fr(1, p)} < ${fr(1, q)}$`, '$A < B$'],
pourquoi: 'La fonction inverse est **décroissante** sur $]0 ; +\\infty[$ : l\'ordre s\'inverse.',
correction: `$${fr(1, p)} > ${fr(1, q)}$, donc $A > B$ : la différence $A - B = ${fr(1, p)} - ${fr(1, q)} = ${ff(q - p, p * q)}$ est positive.`,
demande: `Combien vaut la différence $A - B$ ?${FRACTION}`, reponse: qa(q - p, p * q), cible: 'A - B',
indice: 'Compare une part de gâteau partagé en $' + p + '$ et une part de gâteau partagé en $' + q + '$.', indice2: 'Quel est le sens de variation de la fonction inverse ?'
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
const fr = G.atelier.fr;
const par = G.atelier.par;
const plus = G.atelier.plus;
const liste = G.atelier.liste;
const pl = G.atelier.pl;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const ordre = G.atelier.ordre;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const fleche = G.atelierFigures.fleche;
const ligne = G.atelierFigures.ligne;
const point = G.atelierFigures.point;
const repere = G.atelierFigures.repere;
const PLUS = '**Pour aller plus loin** : ';
const IV = '\n\n*Écrire un intervalle ou une réunion d\'intervalles, par exemple ]-8 ; 7] ou ]-∞ ; -8[ ∪ [7 ; +∞[. Bornes exactes.*';
const COUPLE = '\n\n*Saisir (m ; M), par exemple (-8 ; 7).*';
const net = (t) => String(t).replace(/\\d?frac\{(-?\d+)\}\{(\d+)\}/g, '$1/$2').replace(/\\sqrt\{(\d+)\}/g, '√$1').replace(/\\left|\\right|\\[{}]|[${}\s]/g, '').replace(/^S=/, '').replace(/\\infty/g, '∞').replace(/\\cup/g, '∪').replace(/\\emptyset|\\varnothing/g, '∅');
const deux = (q, l, reste) => {
if (!q.options) return l.filter(([a]) => a !== '').map(([a, m]) => ({ a, m }));
const bon = net(q.options[q.correctIndex]);
return q.options.filter((t) => net(t) !== bon).map((t) => { const x = l.find(([a]) => a === net(t)), m = x ? x[1] : reste && reste(net(t)); return m && { a: t, m }; }).filter(Boolean);
};
const lu = (t) => { const m = net(t).match(/^(-?)(\d+)(?:\/(\d+))?$/); return m ? [(m[1] ? -1 : 1) * m[2], +(m[3] || 1)] : null; };
const F = {
abs: { t: '|x|', n: 'valeur absolue', f: Math.abs, e: (x) => nb(Math.abs(x)) },
carre: { t: 'x^2', n: 'carré', f: (x) => x * x, e: (x) => nb(x * x) },
inv: { t: '\\dfrac{1}{x}', n: 'inverse', f: (x) => 1 / x, e: (x) => (Number.isInteger(x) ? fr(1, x) : nb(1 / x)) },
rac: { t: '\\sqrt{x}', n: 'racine carrée', f: Math.sqrt, e: (x) => (Number.isInteger(Math.sqrt(x)) ? nb(Math.sqrt(x)) : `\\sqrt{${nb(x)}}`) },
cube: { t: 'x^3', n: 'cube', f: (x) => x ** 3, e: (x) => nb(x ** 3) }
};
const SENS = { '\\mathbbR': 'Suis toute la courbe de gauche à droite : elle change de sens en chemin.', '[-1;1]': 'Entre $-1$ et $1$, la courbe descend puis monte : elle change de sens en $0$.', '\\mathbbR^*': 'Compare les images de $-2$ et de $4$ : l\'ordre est-il inversé ? D\'une branche à l\'autre, la courbe saute vers le haut.', ']-1;1[': 'Cet intervalle contient $0$, qui n\'a pas d\'inverse : la courbe y est coupée en deux.', '[-2;2]': 'Cet intervalle contient $0$, qui n\'a pas d\'inverse : la courbe y est coupée en deux.' };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_2A3(q, o) {
if (q.fautes && /^Reconnaître une courbe|^Sens de variation lu/.test(q.title)) return [];
const s = q.statement, x = (n, d) => o.fraction(n, d);
const LIGNE = [{ a: ['1', '2', '3', '4'], m: /inverses/.test(q.title) ? 'Ce n\'est pas la première ligne fausse. Écris chaque fraction sous forme décimale, puis contrôle les lignes une par une.' : 'Ce n\'est pas la première ligne fausse. Choisis plusieurs nombres, positifs et négatifs : vérifient-ils les mêmes lignes ?' }];
switch (q.title) {
case 'Fonction valeur absolue': {
const m = s.match(/f\((-?\d+)\) - f\((-?\d+)\)/), a = +m[1], b = +m[2], A = Math.abs(a), B = Math.abs(b);
return [...(a > 0 && b > 0 ? [] : [{ a: String(a - b), m: 'Tu as soustrait les deux nombres sans prendre leur valeur absolue. Calcule d\'abord chaque image : c\'est une distance à $0$.' }]),
...(a > 0 && b < 0 ? [] : [{ a: String(A + B), m: 'C\'est la somme des deux distances à $0$. L\'énoncé demande la différence des deux images.' }])];
}
case 'Image par la fonction carré': case 'Image par la fonction inverse': {
const [n, d] = lu(s.match(/image de \$(.*?)\$/)[1]), p = Math.abs(n), sg = n < 0 ? -1 : 1;
const l = /carré/.test(q.title) ? [
[x(-p * p, d * d), 'Un nombre multiplié par lui-même donne un résultat positif : (− × −) ou (+ × +).'],
...(p === 1 ? [] : [[x(p, d * d), 'Le dénominateur est au carré, mais pas le numérateur. On élève au carré le haut **et** le bas.']]),
[x(p * p, d), p === 2 ? 'Élever au carré, c\'est multiplier la fraction par elle-même : le dénominateur est aussi au carré.' : 'Le dénominateur n\'est pas au carré. On élève au carré le haut **et** le bas.'], ...(p === 2 ? [] : [[x(2 * p, d), 'Tu as multiplié par $2$. Élever au carré, c\'est multiplier le nombre par lui-même.']]), [x(sg * 2 * p, d), 'Tu as multiplié par $2$. Élever au carré, c\'est multiplier le nombre par lui-même.']
] : [
[x(-n, d), 'C\'est l\'opposé : il a pour somme $0$ avec le nombre. L\'inverse, multiplié par le nombre, donne $1$.'], [x(-sg * d, p), 'Un nombre et son inverse ont le même signe, puisque leur produit vaut $1$.'],
[x(n, d), 'C\'est le nombre de départ. Son inverse est le nombre qui, multiplié par lui, donne $1$.'], [x(sg * p * p, d * d), 'C\'est lié au carré du nombre. L\'inverse de $x$ est $1 \\div x$.'], [x(sg * d * d, p * p), 'Tu as aussi élevé au carré. L\'inverse de $x$ est $1 \\div x$.']
];
return deux(q, l, () => (/carré/.test(q.title) ? 'Multiplie la fraction par elle-même : numérateurs entre eux, dénominateurs entre eux.' : 'Multiplie ce nombre par celui de l\'énoncé : le produit doit être égal à $1$.'));
}
case 'Image par la fonction cube': {
const [n, d] = lu(s.match(/image de (\$[^$]*\$) par/)[1]);
return deux(q, [[x(-(n ** 3), d ** 3), 'Vérifie le signe : un produit de trois facteurs négatifs est négatif, un produit de trois facteurs positifs est positif.'],
...(n === 3 && d === 1 ? [['9', 'Le cube est un produit de **trois** facteurs égaux au nombre.']] : [[x(3 * n, d), 'Tu as multiplié par $3$. Le cube est un produit de trois facteurs égaux au nombre.']]),
...(d === 1 && [1, -1, 3].includes(n) ? [] : [[x(n * n, d * d), 'C\'est le carré du nombre. Pour le cube, il faut un facteur de plus.']]),
...(d === 1 ? [] : [[x(n ** 3, d), n * n === 1 ? 'Le dénominateur n\'a pas changé. Le cube est le produit de trois facteurs égaux à la fraction entière.' : 'Seul le numérateur est au cube. Le cube est le produit de trois facteurs égaux à la fraction entière.']]), ...(d === 1 || n * n === 1 ? [] : [[x(n, d ** 3), 'Seul le dénominateur est au cube. Le cube est le produit de trois facteurs égaux à la fraction entière.']])],
() => 'Le cube est un produit de trois facteurs égaux au nombre, sans rien ajouter.');
}
case 'Image par la fonction racine carrée': {
const n = +s.match(/image de \$(\d+)\$/)[1];
return deux(q, [[o.decimal(n / 2, 1), 'Tu as divisé par $2$. La racine carrée est le nombre positif dont le **carré** redonne le nombre de départ.'], [String(-Math.sqrt(n)), 'Une racine carrée n\'est jamais négative : c\'est le nombre **positif** dont le carré convient.']],
(t) => (/^\d+$/.test(t) ? `Contrôle en élevant au carré : $${t}^2 = ${nb(t * t)}$, et non $${nb(n)}$.` : 'La racine carrée est le nombre positif dont le carré redonne le nombre de départ.'));
}
case 'Lire une image sur une courbe de référence': {
const a = +s.match(/image de \$(-?\d+)\$/)[1];
return [{ a: String(a), m: 'C\'est l\'abscisse du point. L\'image se lit sur l\'axe **vertical**, celui des ordonnées.' }].filter(() => String(a) !== q.answer);
}
case 'Reconnaître une courbe de référence':
return [{ a: /\|x\|/, m: 'La courbe de la valeur absolue passe par $(-2 ; 2)$ et $(2 ; 2)$. Ces points sont-ils sur la figure ?' }, { a: /x\^2/, m: 'Pour $x = 2$, la fonction carré donne $4$. Le point $(2 ; 4)$ est-il sur la figure ?' },
{ a: /frac/, m: 'La fonction inverse n\'est pas définie en $0$ : sa courbe est en deux morceaux. Est-ce le cas ici ?' }, { a: /mapsto x$/, m: 'La courbe de $x \\mapsto x$ est une droite, qui passe par $(-2 ; -2)$. Est-ce le cas ici ?' }];
case 'Résoudre graphiquement $f(x) = k$ (fonction de référence)': {
const k = lu(s.match(/équation \$y = (.*?)\$/)[1]), v = k[0] / k[1], inv = /mapsto \\frac/.test(s), r = /x\^2/.test(s) ? Math.sqrt(v) : v;
if (inv) return v ? [...(Math.abs(v) === 1 ? [] : [{ a: x(k[0], k[1]), m: 'C\'est la hauteur de la droite, lue sur l\'axe des ordonnées. On demande l\'**abscisse** du point commun.' }]), { a: [`-${2};2`, '(-2;2)', '-1;1', '(-1;1)'], m: 'Pour chaque nombre proposé, vérifie son inverse : a-t-il le bon signe ?' }] : [{ a: '0', m: '$0$ n\'a pas d\'inverse : la courbe n\'a aucun point d\'abscisse $0$.' }];
if (v < 0) return [{ a: ['-1;1', '(-1;1)', '-1', '1', '0'], m: 'Regarde où passe la droite, puis où est la courbe : ont-elles vraiment ce point commun ?' }];
if (!v) return [{ a: 'aucune', m: 'La droite est l\'axe des abscisses. La courbe le touche-t-elle ?' }];
return [{ a: [String(r), String(-r)], m: 'Ce nombre convient. Suis la droite sur **toute** la largeur de la figure avant de conclure.' }, ...(r === v ? [] : [{ a: [`-${v};${v}`, `(-${v};${v})`, String(v)], m: 'Tu as pris la hauteur de la droite. On demande les abscisses des points communs.' }])];
}
case 'Sens de variation lu sur une courbe de référence':
return deux(q, [], (t) => SENS[t] || 'Sur cet intervalle, la courbe va dans l\'autre sens. On la parcourt toujours de gauche à droite.');
case 'Résoudre graphiquement $x^2 = mx + p$': {
const [, a, , b] = s.match(/points \((-?\d+) ; (\d+)\) et \((-?\d+) ; (\d+)\)/).map(Number);
return [{ a: [`(${a * a};${b * b})`, `(${Math.min(a * a, b * b)};${Math.max(a * a, b * b)})`], m: 'Tu as lu les ordonnées des points communs. Les solutions sont leurs **abscisses**, lues sur l\'axe horizontal.' }];
}
case 'Résoudre graphiquement $x^2 \\le mx + p$': case 'Résoudre graphiquement une inéquation $f(x) \\le k$': {
const droite = /mx/.test(q.title), op = s.match(/inéquation \$.*?(\\le|\\ge|<|>)/)[1], inf = /le|</.test(op), large = /e/.test(op), inv = /mapsto \\frac/.test(s);
let a, b, D;
if (droite) { const m = s.match(/points \((-?\d+) ; (\d+)\) et \((-?\d+) ; (\d+)\)/); [a, b, D] = [+m[1], +m[3], 3]; }
else { const k = lu(s.match(/équation \$y = (.*?)\$/)[1]), v = k[0] / k[1]; b = inv ? 1 / v : /x\^2/.test(s) ? Math.sqrt(v) : v; a = -b; D = /x\^2/.test(s) ? 3 : 5; }
const g = (e, u, v, f) => `${e ? '[' : ']'}${u};${v}${f ? ']' : '['}`;
const ens = (i, e) => (inv ? (i ? g(e, b, 4, true) : g(false, 0, b, e)) : i ? g(e, a, b, e) : `${g(true, -D, a, e)}∪${g(e, b, D, true)}`);
const l = [[ens(inf, !large), large ? 'Les bonnes zones, mais regarde les crochets : l\'inégalité est large, l\'égalité est donc permise aux points communs.' : 'Les bonnes zones, mais regarde les crochets : l\'inégalité est stricte, l\'égalité n\'est donc pas permise aux points communs.'],
[ens(!inf, large), `Tu as pris les points situés de l'autre côté de la droite. Ici, la courbe doit être **${inf ? 'sous' : 'au-dessus de'}** la droite.`], [ens(!inf, !large), `Tu as pris les points situés de l'autre côté de la droite. Ici, la courbe doit être **${inf ? 'sous' : 'au-dessus de'}** la droite.`]];
return deux(q, l, () => 'Teste un nombre de chaque partie de l\'axe des abscisses, à gauche, au milieu et à droite : lesquels vérifient l\'inégalité ?');
}
case 'Trouver l\'erreur : comparer des inverses': case 'Trouver l\'erreur : inéquation avec un carré': return LIGNE.map((e) => ({ a: e.a.filter((k) => k !== q.answer), m: e.m }));
case 'Corriger l\'erreur : comparer des inverses': {
const l = o.fractions(s), a = l[0][1], b = l[1][1];
return [{ a: x(a - b, a * b), m: 'C\'est $B - A$. Range d\'abord les deux fractions : entre deux nombres positifs, l\'ordre des inverses est inversé.' }, { a: x(a + b, a * b), m: 'Tu as additionné les deux fractions. On demande la différence $A - B$ : les deux $1$ disparaissent, et les fractions se soustraient.' },
{ a: String(b - a), m: 'Tu as soustrait les dénominateurs. Il faut un dénominateur commun pour soustraire les deux fractions.' }, { a: '0', m: 'Les deux $1$ disparaissent, mais les deux fractions sont différentes.' }];
}
case 'Corriger l\'erreur : inéquation avec un carré': {
const r = +s.match(/alpha ; (\d+)\]/)[1];
return [{ a: '0', m: 'Essaie $-1$ : son carré est $1$. Des nombres négatifs peuvent donc convenir.' }, { a: String(-r * r), m: `Élève ce nombre au carré : le résultat dépasse largement $${r * r}$. La borne a pour carré $${r * r}$.` }, { a: String(r), m: 'C\'est la borne de droite, déjà donnée. On cherche l\'autre borne.' }];
}
case 'Équation $x^2 = k$': {
const k = +s.match(/x\^2 = (-?\d+)/)[1], r = Math.sqrt(k);
return deux(q, [...(k > 0 ? [[String(r), 'Ce nombre convient. Un nombre négatif peut-il avoir le même carré ?']] : []),
...(k === 4 ? [] : [[`-${x(Math.abs(k), 2)};${x(Math.abs(k), 2)}`, 'Tu as divisé par $2$. Or $x^2$ est $x \\times x$, et non $2 \\times x$.'], [x(k, 2), 'Tu as divisé par $2$. Or $x^2$ est $x \\times x$, et non $2 \\times x$.']]), ['∅', 'Un carré peut prendre n\'importe quelle valeur positive ou nulle : regarde le signe du nombre à droite.'], ...(k === 1 ? [] : [[`-${Math.abs(k)};${Math.abs(k)}`, 'Élève ces nombres au carré : retrouves-tu le nombre de droite ?']])],
(t) => (k < 0 ? 'Élève un de ces nombres au carré, puis regarde le signe : retrouves-tu le nombre de droite ?' : /;/.test(t) ? 'Élève ces nombres au carré : retrouves-tu le nombre de droite ?' : 'Ce nombre convient. Un nombre négatif peut-il avoir le même carré ?'));
}
case 'Équation $x^3 = k$': {
const [k, e] = lu(s.match(/x\^3 = (.*?)\$/)[1]), c = Math.round(Math.cbrt(k)), g = Math.round(Math.cbrt(e)), a = x(Math.abs(c), g);
return deux(q, [[`-${a};${a}`, 'Calcule le cube de chacun : ils sont opposés, un seul peut convenir. C\'est le **carré** qui donne deux solutions.'], [x(-c, g), 'Vérifie le signe : le cube d\'un nombre a le même signe que ce nombre.'],
['∅', 'La courbe du cube monte de tout en bas à tout en haut : elle coupe chaque droite horizontale.'], [x(k, 3 * e), 'Tu as divisé par $3$. Or $x^3$ est $x \\times x \\times x$, et non $3 \\times x$.']]);
}
case 'Équation $\\frac{1}{x} = k$': {
const [p, d] = lu(s.match(/\{x\} = (.*?)\$/)[1]), sg = p < 0 ? -1 : 1, P = Math.abs(p);
return deux(q, [...(P === d ? [] : [[x(p, d), 'C\'est la valeur de $\\frac{1}{x}$. On demande $x$ : le nombre qui, multiplié par elle, donne $1$.'], [x(-p, d), 'C\'est l\'opposé. On cherche le nombre dont l\'**inverse** est à droite du signe égal.']]), [x(-sg * d, P), 'Un nombre et son inverse ont le même signe.'],
['∅', 'Seul $0$ n\'est l\'inverse d\'aucun nombre. Ici, le nombre de droite n\'est pas nul.']], () => 'Calcule l\'inverse de ce nombre, s\'il existe : trouves-tu le nombre placé à droite du signe égal ?');
}
case 'Équation $(x - a)^2 = k$': case 'Inéquation $(x - a)^2 \\le k$': {
const m = s.match(/\(x ([+-]) (\d+)\)\^2 .*?(\d+)\$/), a = (m[1] === '-' ? 1 : -1) * m[2], k = +m[3], r = Math.sqrt(k), y = s.match(/\(x [+-] \d+\)/)[0].slice(1, -1);
return [{ a: `(${-a - r};${-a + r})`, m: `Contrôle en remplaçant $x$ dans $${y}$. Pour isoler $x$, on ${a > 0 ? 'ajoute' : 'soustrait'} $${Math.abs(a)}$ aux deux membres.` }, { a: `(${-r};${r})`, m: `Ce sont les valeurs de $${y}$. Il reste à trouver celles de $x$.` },
...(r === 1 ? [] : [{ a: `(${a - k};${a + k})`, m: `Tu as utilisé $${k}$ au lieu de sa racine carrée : $X^2 = ${k}$ donne $X = -${r}$ ou $X = ${r}$.` }]), { a: String(a + r), m: /Inéquation/.test(q.title) ? `C'est une des deux bornes. Le nombre $${y}$ peut aussi être négatif : cherche l'autre borne.` : `Ce nombre convient, mais $${y}$ peut aussi être négatif : son carré serait le même.` }];
}
case 'Inéquation avec la fonction racine carrée': {
const m = s.match(/sqrt\{x\} (\\le|<) (\d+)/), k = +m[2], e = m[1] === '<' ? '[' : ']', n = e === '[' ? ']' : '[';
return deux(q, [[`]-∞;${k * k}${e}`, 'Un nombre strictement négatif n\'a pas de racine carrée : il ne peut pas être solution.'], ...(k > 1 ? [[`[0;${k}${e}`, `Teste $${nb(k * k - 1)}$ : sa racine carrée est plus petite que $${k}$. L'intervalle doit aller plus loin.`]] : []),
...(k !== 2 ? [[`[0;${2 * k}${e}`, 'Tu as doublé. Le nombre dont la racine carrée vaut $k$ est $k^2$, et non $2k$.']] : []), [`[0;${k * k}${e === '[' ? ']' : '['}`, 'Regarde le dernier crochet : l\'égalité est-elle permise par l\'énoncé ?'], [`]0;${k * k}${e}`, `La racine carrée de $0$ est $0$, plus petit que $${k}$ : ce nombre compte-t-il ?`]].filter(([a]) => a && n));
}
case 'Inéquation avec la fonction inverse': {
const [p, d] = lu(s.match(/\{x\} < (.*?)\$/)[1]), b = x(d, p), k = x(p, d);
return deux(q, [[`]${b};+∞[`, 'Cette partie convient. Essaie maintenant un nombre négatif : son inverse est-il plus petit que le nombre de droite ?'], [`]0;${b}[`, 'Plus $x$ est proche de $0$ du côté positif, plus son inverse est grand. Teste un nombre de cet intervalle.'],
[`]-∞;${b}[`, 'Cet intervalle contient $0$, qui n\'a pas d\'inverse. Et teste un nombre positif très petit.'], ...(p === d ? [] : [[`]-∞;0[∪]${k};+∞[`, 'La borne de droite est la valeur de $\\frac{1}{x}$, et non celle de $x$. Quel nombre a cet inverse ?'], [`]${k};+∞[`, 'La borne est la valeur de $\\frac{1}{x}$, et non celle de $x$. Et teste un nombre négatif.']]), [`]-∞;0[∪]0;${b}[`, 'Teste un nombre positif très petit : son inverse est très grand.']]);
}
case 'Inéquation avec la fonction carré': {
const m = s.match(/x\^2 (\\le|\\ge|<|>) (\d+)/), k = +m[2], r = Math.sqrt(k), inf = /le|</.test(m[1]), e = /e/.test(m[1]), g = (z) => (z ? ['[', ']'] : [']', '[']);
const dedans = (v, z) => `${g(z)[0]}-${v};${v}${g(z)[1]}`, dehors = (v, z) => `]-∞;-${v}${g(z)[1]}∪${g(z)[0]}${v};+∞[`, ens = inf ? dedans : dehors, autre = inf ? dehors : dedans;
const COTE = inf ? `Teste $${r + 10}$ : son carré est-il plus petit que $${k}$ ?` : `Teste $0$ : son carré est-il plus grand que $${k}$ ?`;
return deux(q, [[autre(r, e), COTE], [autre(r, !e), COTE], [ens(r, !e), 'Regarde les crochets : l\'énoncé permet-il l\'égalité ?'], ...(r > 1 ? [[ens(k, e), `Les bornes doivent avoir pour carré $${k}$. Calcule le carré de $${k}$.`]] : []),
[inf ? `]-∞;${r}${g(e)[1]}` : `${g(e)[0]}${r};+∞[`, `Teste $${-r - 10}$ dans l'inéquation : que vaut son carré ?`]]);
}
case 'Inéquation avec la fonction valeur absolue': {
const k = +s.match(/\|x\| \S+ (\d+)/)[1];
return [{ a: `(0;${k})`, m: 'Essaie un nombre négatif proche de $0$ : sa distance à $0$ est petite, il convient aussi.' }, { a: `(${k};${k})`, m: 'La première borne doit être plus petite que la seconde. Pense aux nombres négatifs.' }];
}
case 'Équation $\\sqrt{ax + b} = k$': {
const m = s.match(/sqrt\{(-?\d*)x(?: ([+-]) (\d+))?\} = (\d+)/), a = m[1] === '' ? 1 : m[1] === '-' ? -1 : +m[1], b = m[2] ? (m[2] === '-' ? -1 : 1) * m[3] : 0, k = +m[4];
return [...(k === 1 ? [] : [{ a: x(k - b, a), m: k - b === k * k + b ? `Écris d'abord $X = ${k}^2$, où $X$ est l'expression sous la racine. Résous ensuite en faisant la même opération des deux côtés.` : `Tu as enlevé la racine sans élever $${k}$ au carré. Si $\\sqrt{X} = ${k}$, alors $X = ${k}^2$.` }]), ...(k === 2 ? [] : [{ a: x(2 * k - b, a), m: `Tu as doublé $${k}$. Si $\\sqrt{X} = ${k}$, alors $X = ${k}^2$, et non $2 \\times ${k}$.` }]),
...(b ? [{ a: x(k * k + b, a), m: `Vérifie le passage de $${b > 0 ? b : -b}$ dans l'autre membre : on fait la même opération des deux côtés pour l'éliminer.` }] : []), ...(a === 1 || k * k === b ? [] : [{ a: String(k * k - b), m: `C'est la valeur de $${m[1]}x$. Il reste une étape pour trouver $x$.` }])];
}
case 'Extremums d\'une fonction avec valeur absolue': {
const m = s.match(/\|x ([+-]) (\d+)\|(?: ([+-]) (\d+))?\$ sur l'intervalle \$\[(-?\d+) ; (-?\d+)\]/), c = (m[1] === '-' ? 1 : -1) * m[2], k = m[3] ? (m[3] === '-' ? -1 : 1) * m[4] : 0, f = (t) => Math.abs(t - c) + k, u = f(+m[5]), v = f(+m[6]), lo = Math.min(u, v), hi = Math.max(u, v);
return [{ a: `(${lo};${hi})`, m: 'Tu as calculé les images des deux bornes. La courbe est un V : regarde aussi où est sa pointe.' }, { a: `(${k};${lo})`, m: 'Pour le maximum, compare les images des **deux** bornes de l\'intervalle.' }, ...(k ? [{ a: `(0;${hi - k})`, m: `Ce sont les valeurs de la distance seule. Il reste à tenir compte de $${plus(k)}$.` }] : [])];
}
case 'Ordre et fonction carré': return [{ a: /^25/, m: 'Lis cet encadrement : il dit que $25$ est plus petit que $4$.' }, { a: /^-25/, m: 'Un carré n\'est jamais négatif : il ne peut pas être compris entre deux nombres négatifs.' }, { a: /^0/, m: '$x$ peut-il être égal à $0$, ou très proche de $0$ ? Regarde l\'intervalle de départ.' }];
case 'Fonction racine carrée et comparaison': return [{ a: /./, m: 'Écris $2$ sous la forme $\\sqrt{4}$, puis compare les nombres placés sous les racines : la fonction racine carrée conserve l\'ordre.' }];
case 'Position relative de $x, x^2, x^3$': return [{ a: /./, m: 'Teste avec $x = 0{,}1$ : calcule son carré et son cube, puis compare les trois nombres.' }];
case 'Fonction inverse et encadrement contenant 0': return [{ a: /./, m: 'Traite séparément les nombres négatifs et les nombres positifs, et calcule l\'inverse de nombres très proches de $0$ : $0{,}01$ et $-0{,}01$.' }];
default: return [];
}
},
familles_2A3() {
return {
1: [
() => {
const loin = Math.random() < 0.3, K = loin ? Object.keys(F) : ['abs', 'carre', 'inv', 'lin'], k = pick(K), H = Object.assign({ lin: { t: 'x', n: 'linéaire $x \\mapsto x$', e: nb } }, F), a = k === 'abs' || k === 'lin' ? -rnd(2, 9) : k === 'carre' ? rnd(2, 7) * pick([-1, 1]) : k === 'cube' ? rnd(2, 4) * pick([-1, 1]) : k === 'rac' ? rnd(2, 7) ** 2 : rnd(2, 9) * pick([-1, 1]);
const P = `(${a} ; ${H[k].e(a)})`;
return qcm({
title: 'Une courbe passe par ce point', skill: 'Reconnaître une fonction de référence avec un point de sa courbe',
statement: `${loin ? `${PLUS}l` : 'L'}a courbe d'une fonction ${loin ? 'de référence ' : ''}passe par le point de coordonnées $${P}$. Quelle peut être cette fonction ?`, bon: `$x \\mapsto ${H[k].t}$`,
faux: melange(K.filter((j) => j !== k)).map((j) => [`$x \\mapsto ${H[j].t}$`, j === 'rac' && a < 0 ? `La fonction racine carrée n'est pas définie en $${a}$ : sa courbe n'a aucun point à cette abscisse.` : `Par cette fonction, l'image de $${a}$ est $${H[j].e(a)}$. Compare avec l'ordonnée du point.`]),
hint1: 'Un point $(a ; b)$ est sur la courbe de $f$ quand $f(a) = b$.', hint2: `Quelle fonction transforme $${a}$ en $${H[k].e(a)}$ ?`,
solution: `On cherche la fonction pour laquelle l'image de $${a}$ est $${H[k].e(a)}$.\n\nC'est la fonction ${H[k].n} : ${{ lin: 'l\'image est égale au nombre de départ', abs: `la distance de $${a}$ à $0$ est $${-a}$`, carre: `$${par(a)} \\times ${par(a)} = ${a * a}$`, cube: `$${par(a)} \\times ${par(a)} \\times ${par(a)} = ${a ** 3}$`, rac: `$${Math.sqrt(a)}^2 = ${a}$, avec $${Math.sqrt(a)}$ positif`, inv: `$${par(a)} \\times ${a < 0 ? `\\left(${fr(1, a)}\\right)` : fr(1, a)} = 1$` }[k]}.`
});
},
() => {
const k = pick(['carre', 'carre', 'abs', 'inv', 'inv', 'cube']), max = Math.random() < 0.5, D = [0.5, 2, 3, 4, 5, 6, 7, 8, 9, 10], N = k === 'inv' ? [0.2, 0.5, 2.5, 4, 8, 10] : D;
const z = k === 'inv' ? pick(['+', '-', 'm']) : 'm', X = cherche(() => tire(N, 4).map((v) => (z === '+' || (z === 'm' && Math.random() < 0.5) ? v : -v)), (l) => (z !== 'm' || (l.some((v) => v > 0) && l.some((v) => v < 0))) && (k !== 'cube' || l.every(Number.isInteger)));
const Y = X.map(F[k].f), b = X[Y.indexOf(max ? Math.max(...Y) : Math.min(...Y))], im = (v) => (k === 'inv' ? nb(1 / v) : F[k].e(v));
return exo({
title: 'Plus grande ou plus petite image', skill: 'Comparer des images par une fonction de référence',
statement: `${k === 'cube' ? `${PLUS}v` : 'V'}oici quatre nombres : ${X.map((v) => `$${nb(v)}$`).join(' ; ')}.\n\nLequel a la plus **${max ? 'grande' : 'petite'}** image par la fonction ${F[k].n} ?`, answer: rep(b),
hint1: 'Cette fonction conserve-t-elle l\'ordre, ou l\'inverse-t-elle ? Sépare les nombres négatifs et les nombres positifs.', hint2: { carre: 'Le carré d\'un nombre ne dépend que de sa distance à $0$.', abs: 'La valeur absolue d\'un nombre est sa distance à $0$.', inv: 'Un inverse a le même signe que le nombre. Parmi des nombres de même signe, l\'ordre est inversé.', cube: 'La fonction cube est croissante : elle conserve l\'ordre.' }[k],
solution: `${{ carre: 'Un carré ne dépend que de la distance du nombre à $0$.', abs: 'La valeur absolue est la distance à $0$.', inv: 'L\'inverse a le même signe que le nombre, et l\'ordre est inversé entre nombres de même signe.', cube: 'La fonction cube conserve l\'ordre : les images sont rangées comme les nombres.' }[k]}\n\nLes images, dans l'ordre de l'énoncé, sont ${liste(X.map((v) => `$${im(v)}$`))}. La plus ${max ? 'grande' : 'petite'} est celle de $${nb(b)}$.`,
fautes: X.filter((v) => v !== b).map((v) => ({ a: rep(v), m: `L'image de $${nb(v)}$ est $${im(v)}$. Un autre nombre de la liste a une image plus ${max ? 'grande' : 'petite'}.` }))
});
},
() => {
const n = () => rnd(2, 12), P = [
() => { const a = n(); return [`$(-${a})^2$`, false, `$(-${a})^2 = ${a * a}$ : un carré n'est jamais négatif.`]; }, () => { const a = n(); return [`$-${a}^2$`, true, `Seul $${a}$ est au carré : $-${a}^2 = -${a * a}$.`]; },
() => { const a = rnd(2, 6); return [`$(-${a})^3$`, true, `Un cube a le signe du nombre : $(-${a})^3 = -${a ** 3}$.`]; }, () => { const a = n(); return [`$\\dfrac{1}{-${a}}$`, true, 'Un inverse a le signe du nombre : ici, il est négatif.']; },
() => { const a = n(); return [`$|{-${a}}|$`, false, `C'est la distance de $-${a}$ à $0$ : elle vaut $${a}$.`]; }, () => { const a = n(); return [`$-|{-${a}}|$`, true, `$|{-${a}}| = ${a}$, et il reste un signe moins devant : $-${a}$.`]; },
() => { const a = n(); return [`$\\sqrt{(-${a})^2}$`, false, `Une racine carrée n'est jamais négative : celle-ci vaut $${a}$.`]; }, () => { const a = rnd(2, 9); return [`$-\\sqrt{${a * a}}$`, true, `$\\sqrt{${a * a}} = ${a}$, et il y a un signe moins devant : $-${a}$.`]; }];
const l = cherche(() => tire(P, 4).map((g) => g()), (t) => t.some((p) => p[1]) && t.some((p) => !p[1]));
return multi({ titre: 'Signe d\'une image, sans la calculer', competence: 'Connaître le signe des fonctions de référence', sujet: 'Sans calculatrice, chercher les nombres **strictement négatifs** de cette liste.', question: 'Quels nombres sont strictement négatifs ?', propositions: l.map(([t, v, p]) => ({ t, v, p })), indice: 'Un carré, une valeur absolue et une racine carrée ne sont jamais négatifs. Et un cube, un inverse ?', indice2: 'Repère si le signe moins est à l\'intérieur ou à l\'extérieur du carré, de la racine ou de la valeur absolue.' });
},
() => {
const rac = Math.random() < 0.5, img = Math.random() < 0.5, a = rac ? pick([0, 1, 4, 4, 9, 9]) : pick([-2, -2, 0, 1, 2, 2]), b = rac ? Math.sqrt(a) : a ** 3, f = rac ? F.rac : F.cube;
const dessin = rac ? repere({ x: [-1, 10], y: [-1, 4], pasX: 1, pasY: 1, courbes: [{ f: Math.sqrt, de: 0, a: 0.2 }, { f: Math.sqrt, de: 0.2, a: 10 }], dit: 'Courbe de la fonction racine carrée, tracée de 0 à 10. Elle part de l\'origine (0 ; 0) et passe par les points (1 ; 1), (4 ; 2) et (9 ; 3).' })
: repere({ x: [-4, 4], y: [-10, 10], pasX: 1, pasY: 2, h: 330, courbes: [{ f: f.f, de: -2.15, a: 2.15 }], points: [[-2, -8], [1, 1], [2, 8]], dit: 'Courbe de la fonction cube. Elle monte toujours et passe par les points (−2 ; −8), (−1 ; −1), (0 ; 0), (1 ; 1) et (2 ; 8).' });
const meme = a === b;
if (Math.random() < 0.55) {
const c = rac ? pick([2, 3, 5, 6, 7, 8]) : pick([-7, -6, -5, -4, -3, 2, 3, 4, 5, 6, 7]), n = Math.floor(rac ? Math.sqrt(c) : Math.cbrt(c)), quoi = rac ? `l'image de $${c}$` : `l'antécédent de $${c}$`;
return exo({
title: 'Lire la courbe de la racine carrée ou du cube', skill: 'Lire une image ou un antécédent sur une courbe de référence',
statement: `${PLUS}voici la courbe de la fonction ${f.n}.${dessin}${quoi[0].toUpperCase()}${quoi.slice(1)} n'est pas un entier : il est compris entre deux entiers consécutifs. Quel est le plus petit de ces deux entiers ?`.replace('un entier : il est compris', rac ? 'un entier : elle est comprise' : 'un entier : il est compris'), answer: String(n),
hint1: rac ? 'On part de l\'axe des abscisses, on rejoint la courbe, puis on lit sur l\'axe des ordonnées.' : 'On part de l\'axe des ordonnées, on rejoint la courbe, puis on lit sur l\'axe des abscisses.', hint2: `${rac ? 'Place-toi à l\'abscisse' : 'Place-toi à la hauteur'} $${c}$. Entre quelles graduations entières arrive-t-on sur l'autre axe ?`,
solution: `${rac ? `Le point de la courbe d'abscisse $${c}$ a une ordonnée comprise` : `Le point de la courbe d'ordonnée $${c}$ a une abscisse comprise`} entre $${n}$ et $${n + 1}$. Le plus petit de ces deux entiers est $${n}$.\n\nPar le calcul : ${rac ? `$${n}^2 = ${n * n}$ et $${n + 1}^2 = ${(n + 1) ** 2}$` : `$${par(n)}^3 = ${n ** 3}$ et $${par(n + 1)}^3 = ${(n + 1) ** 3}$`}, et $${c}$ est compris entre ces deux nombres.`,
fautes: [{ a: String(n + 1), m: `As-tu trouvé les deux entiers qui encadrent la valeur lue ? Range-les${n < 0 ? ' : entre deux nombres négatifs, le plus petit est le plus éloigné de $0$' : ' dans l\'ordre avant de choisir'}.` }, ...(c === n || c === n + 1 ? [] : [{ a: String(c), m: 'C\'est le nombre de l\'énoncé. Rejoins la courbe, puis lis sur l\'autre axe.' }])]
});
}
return exo({
title: 'Lire la courbe de la racine carrée ou du cube', skill: 'Lire une image ou un antécédent sur une courbe de référence',
statement: `${PLUS}voici la courbe de la fonction ${f.n}.${dessin}${img ? `Lire l'image de $${a}$.` : `Lire l'antécédent de $${b}$.`}`, answer: String(img ? b : a),
hint1: img ? 'On part de l\'axe des abscisses, on rejoint la courbe, puis on lit sur l\'axe des ordonnées.' : 'On part de l\'axe des ordonnées, on rejoint la courbe, puis on lit sur l\'axe des abscisses.', hint2: img ? `Place-toi à l'abscisse $${a}$.` : `Place-toi à la hauteur $${b}$.`,
solution: `Le point $(${a} ; ${b})$ est sur la courbe : ${img ? `l'image de $${a}$ est $${b}$` : `l'antécédent de $${b}$ est $${a}$`}.\n\nPar le calcul : $${rac ? `\\sqrt{${a}} = ${b}` : `${par(a)}^3 = ${b}`}$.`,
fautes: [...(meme ? [] : [{ a: String(img ? a : b), m: 'C\'est le nombre de l\'énoncé. Rejoins la courbe, puis lis sur l\'autre axe.' }]), ...(rac || meme ? [] : [{ a: String(-(img ? b : a)), m: 'Vérifie de quel côté de l\'origine se trouve le point de la courbe.' }]), ...(rac && !meme && img ? [{ a: String(a * a), m: 'Tu as échangé les rôles de l\'image et de l\'antécédent. La courbe donne $\\sqrt{x}$ à la hauteur, $x$ sur l\'axe horizontal.' }] : [])]
});
}
],
2: [
() => {
const n = () => rnd(2, 30), v = pick([0, 1, 2]), loin = Math.random() < 0.3, S = [
() => [`x^2 = ${n()}`, 2, 'un nombre strictement positif est le carré de deux nombres opposés'], () => [`x^2 = -${n()}`, 0, 'un carré n\'est jamais négatif'], () => ['x^2 = 0', 1, 'seul $0$ a pour carré $0$'],
() => [`|x| = ${n()}`, 2, 'deux nombres opposés sont à cette distance de $0$'], () => [`|x| = -${n()}`, 0, 'une distance n\'est jamais négative'], () => [`\\sqrt{x} = ${n()}`, 1, 'c\'est le carré du nombre de droite'],
() => [`\\sqrt{x} = -${n()}`, 0, 'une racine carrée n\'est jamais négative'], () => [`x^3 = -${n()}`, 1, 'la fonction cube prend chaque valeur une seule fois'], () => [`x^3 = ${n()}`, 1, 'la fonction cube prend chaque valeur une seule fois'],
() => [`\\dfrac{1}{x} = -${n()}`, 1, 'c\'est l\'inverse du nombre de droite'], () => ['\\dfrac{1}{x} = 0', 0, 'un quotient de numérateur $1$ n\'est jamais nul'],
() => ['|x| = 0', 1, 'seul $0$ est à la distance $0$ de $0$'], () => [`\\dfrac{1}{x} = ${n()}`, 1, 'c\'est l\'inverse du nombre de droite']];
const l = cherche(() => tire(S, 5).map((g) => g()), (t) => { const c = t.filter((e) => e[1] === v).length; return c > 0 && c < 4 && t.some((e) => /sqrt|x\^3/.test(e[0])) === loin; }), mot = ['n\'ont **aucune** solution', 'ont **exactement une** solution', 'ont **exactement deux** solutions'][v];
return multi({ titre: 'Compter les solutions sans résoudre', competence: 'Trouver le nombre de solutions de f(x) = k', sujet: `${loin ? `${PLUS}o` : 'O'}n imagine la courbe de chaque fonction, et une droite horizontale. On cherche les équations qui ${mot} dans $\\mathbb{R}$.`, question: `Quelles équations ${mot.replace(/\*/g, '')} ?`,
propositions: l.map(([t, c, p]) => ({ t: `$${t}$`, v: c === v, p: `${p[0].toUpperCase()}${p.slice(1)} : ${['aucune solution', 'une solution', 'deux solutions'][c]}.` })), indice: 'Combien de fois la droite d\'équation $y = k$ coupe-t-elle la courbe ?', indice2: loin ? 'La valeur absolue, le carré et la racine carrée ne sont jamais négatifs. Le cube prend toutes les valeurs, chacune une seule fois.' : 'La valeur absolue et le carré ne sont jamais négatifs. L\'inverse prend toutes les valeurs, sauf une.' });
},
() => {
const [x, c] = cherche(() => [Math.random() < 0.8 ? -rnd(2, 12) : rnd(2, 12), rnd(-5, 5, [0, 1, -1, -2])], ([u, w]) => ![Math.abs(u), Math.abs(u) * (1 + w)].includes(u * u + w * u)), A = Math.abs(x), v = A + c * x;
return exo({
title: 'La racine carrée d\'un carré', skill: 'Utiliser √(x²) = |x|',
statement: `On donne $x = ${x}$. Calculer $A = \\sqrt{x^2} ${plus(c)}x$.`, answer: String(v),
hint1: 'Remplace $x$ par sa valeur, puis calcule d\'abord ce qui est sous la racine.', hint2: `$x^2 = ${A * A}$. Quel nombre **positif** a pour carré $${A * A}$ ?`,
solution: `Sous la racine : $${par(x)}^2 = ${A * A}$, et $\\sqrt{${A * A}} = ${A}$${x < 0 ? `, et non $${x}$` : ''}.\n\nPuis $${c}x = ${c} \\times ${par(x)} = ${c * x}$. Le résultat est $${A} ${plus(c * x)} = ${v}$.`,
fautes: [...(x < 0 ? [{ a: String(x + c * x), m: `Tu as remplacé $\\sqrt{x^2}$ par $x$. Or $x$ est négatif, et une racine carrée ne l'est jamais.` }, { a: String(A + c * A), m: `Dans $${c}x$, le nombre $x$ garde son signe. Seule la racine carrée donne un nombre positif.` }] : []), { a: String(A * A + c * x), m: 'Tu as calculé le carré, mais pas sa racine.' }, { a: String(A), m: 'C\'est la valeur de la racine carrée. Il reste le deuxième terme.' }]
});
},
() => {
const z = pick(['c0', 'c0', 'c-', 'c+', 'i+', 'i-', 'k']), [a, b] = cherche(() => ({ c0: [-rnd(1, 9), rnd(1, 9)], 'c-': [-rnd(3, 11), -rnd(1, 9)], 'c+': [rnd(1, 7), rnd(3, 11)], 'i+': [rnd(1, 8), rnd(3, 12)], 'i-': [-rnd(3, 12), -rnd(1, 8)], k: [-rnd(1, 5), rnd(-2, 4)] })[z], ([u, v]) => u < v && u !== -v && v !== 0 && v - u > 1);
const k = z[0] === 'c' ? 'carre' : z[0] === 'i' ? 'inv' : 'cube', f = F[k], ys = [a, b].map(f.f).sort((u, v) => u - v), R = (t) => (k === 'inv' ? rep(1, 1 / t < 0 ? -Math.round(-1 / t) : Math.round(1 / t)) : String(t)), E = (t) => (k === 'inv' ? fr(1, Math.round(1 / t)) : nb(t));
const m = z === 'c0' ? 0 : ys[0], M = ys[1], dec = k === 'inv' || z === 'c-';
return exo({
title: 'Plus petite et plus grande valeur sur un intervalle', skill: 'Encadrer une image à l\'aide des variations',
statement: `${z === 'k' ? `${PLUS}u` : 'U'}n nombre $x$ varie dans l'intervalle $[${a} ; ${b}]$. Quelles sont la plus petite valeur $m$ et la plus grande valeur $M$ de $${f.t}$ ?${COUPLE}`, answer: `(${R(m)};${R(M)})`,
hint1: 'Dresse d\'abord le tableau de variations de la fonction sur cet intervalle.', hint2: k === 'carre' ? 'La fonction carré change de sens en $0$. Ce nombre est-il dans l\'intervalle ?' : k === 'inv' ? 'Tous les nombres de l\'intervalle ont le même signe : la fonction inverse y est décroissante.' : 'La fonction cube est croissante sur $\\mathbb{R}$.',
solution: `${z === 'c0' ? `L'intervalle contient $0$ : la fonction carré y descend jusqu'à $0$, puis remonte. Le minimum est donc $0$.\n\nLe maximum est atteint à une borne : $${par(a)}^2 = ${a * a}$ et $${b}^2 = ${b * b}$.` : `Sur cet intervalle, la fonction ${f.n} est ${dec ? 'décroissante : elle inverse' : 'croissante : elle conserve'} l'ordre.\n\nLes images des bornes sont $${E(f.f(a))}$ pour $${a}$ et $${E(f.f(b))}$ pour $${b}$.`}\n\nDonc $m = ${E(m)}$ et $M = ${E(M)}$.`,
fautes: [{ a: `(${a};${b})`, m: 'Ce sont les valeurs extrêmes de $x$. On demande celles de son image par la fonction.' }, ...(z === 'c0' ? [{ a: [`(${ys[0]};${ys[1]})`, `(${ys[1]};${ys[0]})`], m: 'Tu as calculé les carrés des deux bornes. Suis la courbe entre ces bornes : quel est son point le plus bas ?' }, { a: `(${-a * a};${b * b})`, m: 'Un carré n\'est jamais négatif : reprends le signe.' }] : []),
...(dec ? [{ a: `(${R(ys[1])};${R(ys[0])})`, m: 'Compare tes deux valeurs : $m$ doit être la plus petite. La fonction inverse-t-elle l\'ordre ?' }] : []), ...(z === 'c-' ? [{ a: `(${-a * a};${-b * b})`, m: 'Un carré n\'est jamais négatif : reprends le signe.' }] : []), ...(k === 'inv' ? [{ a: `(${R(-ys[1])};${R(-ys[0])})`, m: 'Un nombre et son inverse ont le même signe.' }] : [])]
});
}
],
3: [
() => {
if (Math.random() < 0.6) {
const [sol, v, d, K] = pick([['sèche', 30, 5, [2, 3, 4]], ['sèche', 40, 9, [2, 3]], ['mouillée', 30, 9, [2, 3]], ['mouillée', 40, 16, [2]], ['mouillée', 50, 25, [2]], ['sèche', 20, 2.5, [2, 3, 4, 5]], ['mouillée', 20, 4, [2, 3, 5]]]), k = pick(K), w = v * k, D = d * k * k, inverse = Math.random() < 0.4;
return exo({
title: 'Effet du carré ou du cube sur une grandeur', skill: 'Utiliser la fonction carré ou la fonction cube dans une situation',
statement: `Sur route ${sol}, la distance de freinage d'une voiture est proportionnelle au **carré** de sa vitesse. À $${v}$ km/h, elle est de $${nb(d)}$ m.\n\n${inverse ? `Un autre jour, sur la même route, la voiture freine sur $${nb(D)}$ m. À quelle vitesse roulait-elle, en km/h ?` : `Quelle est la distance de freinage, en mètres, à $${w}$ km/h ?`}`, answer: rep(inverse ? w : D),
hint1: 'L\'énoncé donne deux valeurs d\'une même grandeur. Par combien multiplie-t-on pour passer de l\'une à l\'autre ?', hint2: inverse ? `La distance est multipliée par $${k * k}$. Elle suit le carré de la vitesse.` : `La vitesse est multipliée par $${k}$. Que devient son carré ?`,
solution: inverse ? `La distance est multipliée par $${nb(D)} \\div ${nb(d)} = ${k * k}$.\n\nLe carré de la vitesse est aussi multiplié par $${k * k} = ${k}^2$. La vitesse est donc multipliée par $${k}$ : $${v} \\times ${k} = ${w}$ km/h.` : `La vitesse est multipliée par $${w} \\div ${v} = ${k}$.\n\nSon carré est multiplié par $${k}^2 = ${k * k}$, et la distance aussi : $${nb(d)} \\times ${k * k} = ${nb(D)}$ m.`,
fautes: inverse ? [{ a: rep(v * k * k), m: 'Tu as multiplié la vitesse comme la distance. C\'est le **carré** de la vitesse qui suit la distance.' }, { a: rep(k), m: 'C\'est le coefficient qui multiplie la vitesse. On demande la vitesse, en km/h.' }] : [{ a: rep(d * k), m: 'Tu as multiplié la distance comme la vitesse. Elle est proportionnelle au **carré** de la vitesse.' }, { a: rep(k * k), m: 'C\'est le coefficient qui multiplie la distance. On demande la distance, en mètres.' }]
});
}
const [mat, r, g, K] = pick([['d\'acier', 1, 4, [3, 5]], ['d\'acier', 2, 33, [2, 3]], ['de verre', 2, 10, [2, 3, 4]], ['de pâte à modeler', 2, 6, [2, 3, 4]], ['de bois', 3, 10, [2, 3]]]), k = pick(K);
return exo({
title: 'Effet du carré ou du cube sur une grandeur', skill: 'Utiliser la fonction carré ou la fonction cube dans une situation',
statement: `${PLUS}la masse d'une boule pleine ${mat} est proportionnelle au **cube** de son diamètre. Une boule de $${r}$ cm de diamètre a une masse de $${g}$ g.\n\nQuelle est la masse, en grammes, d'une boule de même matière et de $${r * k}$ cm de diamètre ?`, answer: rep(g * k ** 3),
hint1: 'L\'énoncé donne deux valeurs d\'une même grandeur. Par combien multiplie-t-on pour passer de l\'une à l\'autre ?', hint2: `Le diamètre est multiplié par $${k}$. Que devient son cube ?`,
solution: `Le diamètre est multiplié par $${r * k} \\div ${r} = ${k}$.\n\nSon cube est multiplié par $${k}^3 = ${k ** 3}$, et la masse aussi : $${g} \\times ${k ** 3} = ${nb(g * k ** 3)}$ g.`,
fautes: [{ a: rep(g * k), m: 'Tu as multiplié la masse comme le diamètre. Elle est proportionnelle au **cube** du diamètre.' }, { a: rep(g * k * k), m: 'Tu as utilisé le carré. La masse suit le **cube** : un facteur de plus.' }, ...(k === 3 ? [] : [{ a: rep(g * 3 * k), m: 'Le cube d\'un nombre n\'est pas son triple : c\'est un produit de trois facteurs égaux.' }]), { a: rep(k ** 3), m: 'C\'est le coefficient qui multiplie la masse. On demande la masse, en grammes.' }]
});
},
() => {
const [sujet, e, ret] = pick([
['la fonction carré est strictement **décroissante** sur $]-\\infty ; 0]$', ['Soit $a$ et $b$ deux réels tels que $a < b \\leqslant 0$.', 'On factorise la différence des images : $b^2 - a^2 = (b - a)(b + a)$.', 'Dans ce produit, $b - a$ est strictement positif, et $b + a$ est strictement négatif.', 'Le produit est donc strictement négatif : $b^2 - a^2 < 0$.', 'On en déduit $a^2 > b^2$ : l\'ordre est inversé.'], 'La fonction carré inverse l\'ordre sur $]-\\infty ; 0]$.'],
['la fonction carré est strictement **croissante** sur $[0 ; +\\infty[$', ['Soit $a$ et $b$ deux réels tels que $0 \\leqslant a < b$.', 'On factorise la différence des images : $b^2 - a^2 = (b - a)(b + a)$.', 'Dans ce produit, les deux facteurs sont strictement positifs.', 'Le produit est donc strictement positif : $b^2 - a^2 > 0$.', 'On en déduit $a^2 < b^2$ : l\'ordre est conservé.'], 'La fonction carré conserve l\'ordre sur $[0 ; +\\infty[$.'],
['la fonction inverse est strictement **décroissante** sur $]0 ; +\\infty[$', ['Soit $a$ et $b$ deux réels tels que $0 < a < b$.', 'On réduit la différence des images : $\\dfrac{1}{b} - \\dfrac{1}{a} = \\dfrac{a - b}{ab}$.', 'Dans ce quotient, $a - b$ est strictement négatif, et $ab$ est strictement positif.', 'Le quotient est donc strictement négatif : $\\dfrac{1}{b} - \\dfrac{1}{a} < 0$.', 'On en déduit $\\dfrac{1}{a} > \\dfrac{1}{b}$ : l\'ordre est inversé.'], 'La fonction inverse inverse l\'ordre sur $]0 ; +\\infty[$.'],
['sur $[0 ; 1]$, la parabole d\'équation $y = x^2$ est sous la droite d\'équation $y = x$, ou la touche', ['Soit $x$ un réel tel que $0 \\leqslant x \\leqslant 1$.', 'On factorise la différence des ordonnées : $x^2 - x = x(x - 1)$.', 'Dans ce produit, $x$ est positif ou nul, et $x - 1$ est négatif ou nul.', 'Le produit est donc négatif ou nul : $x^2 - x \\leqslant 0$.', 'On en déduit $x^2 \\leqslant x$ : le point de la parabole n\'est jamais au-dessus de celui de la droite.'], 'Entre $0$ et $1$, le carré d\'un nombre ne dépasse pas ce nombre.']]);
return ordre({ titre: 'Démontrer une propriété des fonctions de référence', competence: 'Rédiger une démonstration avec le signe d\'une différence', sujet: `${/parabole/.test(sujet) ? `${PLUS}o` : 'O'}n veut démontrer que ${sujet}.`, etapes: e, retenir: ret, redaction: true, indice: 'On choisit d\'abord des nombres quelconques, puis on étudie le **signe** d\'une différence écrite sous la forme d\'un produit ou d\'un quotient.' });
},
() => {
const z = pick([['0 < a < 1', 0.01], ['a > 1', 100], ['-1 < a < 0', -0.1], ['a < -1', -10], ['-1 < a < 0', -0.1], ['a < -1', -10]]), v = z[1], loin = v > 0 || Math.random() < 0.3, P = [['a', v], ['a^2', v * v], ['a^3', v ** 3], ['\\dfrac{1}{a}', 1 / v], v > 0 ? ['\\sqrt{a}', Math.sqrt(v)] : ['|a|', -v]].map(([t, y]) => [t, Math.round(y * 1e6) / 1e6]);
const [p, q, r] = cherche(() => tire(P, 3), (l) => (l.some((t) => /a\^3|sqrt/.test(t[0])) || (v > 0 && ['a', 'a^2'].every((e) => l.some((t) => t[0] === e)))) === loin).sort((a, b) => a[1] - b[1]), E = (l) => `$${l.map((t) => t[0]).join(' < ')}$`;
const faux = melange([[r, q, p], [q, p, r], [p, r, q], [q, r, p], [r, p, q]]).map((l) => { const [s, t] = l[0][1] > l[1][1] ? [l[0], l[1]] : [l[1], l[2]], val = (w) => (w[0] === 'a' ? '' : `$${w[0]} = ${nb(w[1])}$`), w = [val(s), val(t)].filter(Boolean); return [E(l), `Essaie avec $a = ${nb(v)}$ : tu trouves ${w.join(' et ')}. Compare ${s[0] === 'a' || t[0] === 'a' ? 'avec $a$' : 'ces deux nombres'}.`]; });
return qcm({
title: 'Ranger un nombre et ses images', skill: 'Comparer un nombre, son carré, son cube et son inverse',
statement: `${loin ? `${PLUS}u` : 'U'}n nombre $a$ vérifie $${z[0]}$. Dans quel ordre sont rangés les nombres $${melange([p, q, r]).map((t) => t[0]).join('$, $').replace(/, (\$[^$]*)$/, ' et $1')}$ ?`, bon: E([p, q, r]), faux,
hint1: 'Choisis un nombre simple qui vérifie la condition, puis calcule.', hint2: v > 0 ? 'Multiplier un nombre positif par un nombre compris entre $0$ et $1$ le diminue ; par un nombre plus grand que $1$, l\'augmente.' : 'Sépare d\'abord les images négatives et les images positives.',
solution: `On essaie $a = ${nb(v)}$ : ${[p, q, r].filter((t) => t[0] !== 'a').map((t) => `$${t[0]} = ${nb(t[1])}$`).join(' ; ')}. L'exemple donne ${E([p, q, r])}.\n\nL'ordre est le même pour tous les nombres de cet intervalle :\n${[v > 0 ? `• multiplier un nombre positif par $a$ le rend plus ${v < 1 ? 'petit' : 'grand'} ;` : `• un nombre négatif a un carré et une valeur absolue positifs, ${loin ? 'un cube et ' : ''}un inverse ${loin ? 'négatifs' : 'négatif'} ;`, v < 0 ? `• multiplier par $a$ ${v > -1 ? 'rapproche' : 'éloigne'} de $0$ ;` : ![p, q, r].some((t) => /sqrt/.test(t[0])) ? '' : `• $a = \\sqrt{a} \\times \\sqrt{a}$, donc $\\sqrt{a}$ est plus ${v < 1 ? 'grand' : 'petit'} que $a$ ;`, [p, q, r].some((t) => /frac/.test(t[0])) && `• l'inverse de $a$ est ${{ '0 < a < 1': 'plus grand que $1$', 'a > 1': 'compris entre $0$ et $1$', '-1 < a < 0': 'plus petit que $-1$', 'a < -1': 'compris entre $-1$ et $0$' }[z[0]]}.`].filter(Boolean).join('\n').replace(/ ;$/, '.')}`
});
},
() => {
const t = pick(['cube', 'rac', 'inv+', 'inv+', 'inv-', 'inv0']), e = Math.random() < 0.5, g = e ? '[' : ']', d = e ? ']' : '[', sup = e ? '\\geqslant' : '>', inf = e ? '\\leqslant' : '<';
const n = t === 'cube' ? rnd(-6, 6, [0, 1, -1]) : t === 'rac' ? rnd(3, 13) : rnd(2, 9), up = Math.random() < 0.5, i = rep(1, n), I = `\\dfrac{1}{${n}}`;
const Q = {
cube: () => ({ k: `x^3 ${up ? sup : inf} ${n ** 3}`, s: up ? `${g}${n};+∞[` : `]-∞;${n}${d}`, h: `Quel nombre a pour cube $${nb(n ** 3)}$ ?`, sol: `$${par(n)}^3 = ${nb(n ** 3)}$, et la fonction cube est strictement croissante sur $\\mathbb{R}$ : elle conserve l'ordre.`,
f: [[up ? `]-∞;${n}${d}` : `${g}${n};+∞[`, 'La fonction cube conserve l\'ordre. Teste $0$, puis regarde s\'il est dans ton intervalle.'], ...(up ? [[`]-∞;${-Math.abs(n)}${d}∪${g}${Math.abs(n)};+∞[`, 'C\'est la forme obtenue avec un carré. La courbe du cube, elle, ne fait que monter.']] : [[`${g}${-Math.abs(n)};${Math.abs(n)}${d}`, 'C\'est la forme obtenue avec un carré. La courbe du cube, elle, ne fait que monter.']])] }),
rac: () => ({ k: `\\sqrt{x} ${sup} ${n}`, s: `${g}${n * n};+∞[`, h: `Quel nombre a pour racine carrée $${n}$ ?`, sol: `$\\sqrt{${n * n}} = ${n}$, et la fonction racine carrée est strictement croissante sur $[0 ; +\\infty[$ : elle conserve l'ordre.`,
f: [[`${g}${n};+∞[`, `Teste $${n + 1}$ : sa racine carrée est-elle plus grande que $${n}$ ?`], [`[0;${n * n}${d}`, 'La fonction racine carrée conserve l\'ordre. Teste $0$ dans l\'inéquation.'], [`]-∞;${-n * n}${d}∪${g}${n * n};+∞[`, 'Un nombre strictement négatif n\'a pas de racine carrée.']] }),
'inv+': () => ({ k: `\\dfrac{1}{x} ${sup} ${n}`, s: `]0;${i}${d}`, h: 'Un nombre négatif peut-il convenir ? Regarde le signe de son inverse.', sol: `Si $x < 0$, son inverse est négatif : il n'est pas plus grand que $${n}$. Aucun nombre négatif ne convient.\n\nSi $x > 0$, la fonction inverse est décroissante et $${n}$ est l'inverse de $${I}$ : l'ordre est inversé, donc $x ${inf} ${I}$.`,
f: [[`${g}${i};+∞[`, 'La fonction inverse inverse l\'ordre. Teste $1$ dans l\'inéquation.'], [`]-∞;${i}${d}`, 'Cet intervalle contient $0$, qui n\'a pas d\'inverse, et des nombres négatifs. Teste $-1$.'], [`]-∞;0[∪]0;${i}${d}`, 'Teste $-1$ dans l\'inéquation : son inverse est négatif.'], [`]0;${n}${d}`, `La borne $${n}$ est la valeur de l'inverse, et non celle de $x$.`]] }),
'inv-': () => ({ k: `\\dfrac{1}{x} ${inf} -${n}`, s: `${g}-${i};0[`, h: 'Un nombre positif peut-il convenir ? Regarde le signe de son inverse.', sol: `Si $x > 0$, son inverse est positif : aucun nombre positif ne convient.\n\nSi $x < 0$, la fonction inverse est décroissante sur $]-\\infty ; 0[$ et $-${n}$ est l'inverse de $-${I}$ : l'ordre est inversé, donc $x ${sup} -${I}$.`,
f: [[`]-∞;-${i}${d}`, 'La fonction inverse inverse l\'ordre. Teste $-1$ dans l\'inéquation.'], [`${g}-${i};+∞[`, 'Cet intervalle contient $0$, qui n\'a pas d\'inverse, et des nombres positifs. Teste $1$.'], [`${g}-${i};0[∪]0;+∞[`, 'Teste $1$ dans l\'inéquation : son inverse est positif.']] }),
inv0: () => ({ k: `\\dfrac{1}{x} ${sup} -${n}`, s: `]-∞;-${i}${d}∪]0;+∞[`, h: 'Sépare les nombres positifs et les nombres négatifs.', sol: `Si $x > 0$, son inverse est positif, donc plus grand que $-${n}$ : tous les nombres strictement positifs conviennent.\n\nSi $x < 0$, la fonction inverse est décroissante sur $]-\\infty ; 0[$ et $-${n}$ est l'inverse de $-${I}$ : l'ordre est inversé, donc $x ${inf} -${I}$.`,
f: [[`]-∞;-${i}${d}`, 'Ces nombres conviennent. Essaie maintenant un nombre positif.'], [']0;+∞[', 'Ces nombres conviennent. Essaie maintenant $-1$.'], [`${g}-${i};+∞[`, 'Cet intervalle contient $0$, qui n\'a pas d\'inverse. Teste aussi $-1$.'], [`${g}-${i};0[∪]0;+∞[`, `Du côté négatif, l'ordre est inversé : teste $-1$ dans l'inéquation.`]] })
}[t](), joli = Q.s.replace(/(-?)1\/(\d+)/g, '$1\\dfrac{1}{$2}').replace(/;/g, ' ; ').replace(/∞/g, '\\infty').replace('∪', ' \\cup ');
return exo({
title: 'Inéquation : cube, racine carrée ou inverse', skill: 'Résoudre une inéquation avec une fonction de référence',
statement: `${t[0] === 'i' ? 'R' : `${PLUS}r`}ésoudre l'inéquation $${Q.k}$ dans ${{ c: '$\\mathbb{R}$', r: '$[0 ; +\\infty[$', i: '$\\mathbb{R}^*$' }[t[0]]}.${IV}`, answer: Q.s, answerType: 'intervalle',
hint1: 'Imagine la courbe de la fonction et la droite horizontale. Quelles parties de la courbe conviennent ?', hint2: Q.h, solution: `${Q.sol}\n\nL'ensemble des solutions est $${joli}$.`, fautes: Q.f.map(([a, m]) => ({ a, m }))
});
}
],
4: [
() => {
const cube = Math.random() < 0.4, ok = (v, a, b) => v > a && v < b;
const [a, b] = cube ? cherche(() => [-rnd(10, 200), rnd(10, 200)], ([u, v]) => [2, 3, 4, 5, 6].every((k) => k ** 3 !== -u && k ** 3 !== v)) : cherche(() => [rnd(5, 60), rnd(30, 170)], ([u, v]) => v > u + 20 && [u, v].every((w) => !Number.isInteger(Math.sqrt(w))));
const S = []; for (let k = -20; k <= 20; k++) if (ok(cube ? k ** 3 : k * k, a, b)) S.push(k);
const N = S.length, P = S.filter((k) => k > 0), Z = P.length, d = S[0], f = S[N - 1];
return exo({
title: 'Compter les entiers solutions', skill: 'Raisonner avec les variations du carré ou du cube',
statement: `${cube ? `${PLUS}c` : 'C'}ombien de nombres **entiers relatifs** $n$ vérifient $${a} < n^${cube ? 3 : 2} < ${b}$ ?`, answer: String(N),
hint1: 'Cherche d\'abord les entiers positifs, puis pense aux autres entiers relatifs.', hint2: cube ? `Le cube conserve l'ordre. Cherche le plus petit entier dont le cube dépasse $${a}$, puis le plus grand dont le cube reste sous $${b}$.` : `$${P[0]}^2 = ${P[0] ** 2}$ est le premier carré plus grand que $${a}$.`,
solution: cube ? `La fonction cube conserve l'ordre.\n\n$${par(d)}^3 = ${d ** 3}$ convient, mais $${par(d - 1)}^3 = ${(d - 1) ** 3}$ est trop petit. $${f}^3 = ${f ** 3}$ convient, mais $${f + 1}^3 = ${(f + 1) ** 3}$ est trop grand.\n\nLes solutions sont les entiers de $${d}$ à $${f}$, avec $0$ : il y en a $${N}$.`
: `Parmi les entiers positifs, $${P[0]}^2 = ${P[0] ** 2}$ est le premier carré qui convient, et $${f}^2 = ${f * f}$ le dernier : ${Z === 1 ? 'il y a $1$ solution' : `il y a $${Z}$ solutions, de $${P[0]}$ à $${f}$`}.\n\nLeurs opposés ont les mêmes carrés, et conviennent aussi. Au total : $2 \\times ${Z} = ${N}$.`,
fautes: cube ? [{ a: String(N - 1), m: 'As-tu compté $0$ ? Son cube est $0$, compris entre les deux nombres.' }, { a: String(Z), m: 'Tu as compté seulement les entiers strictement positifs. Le cube d\'un entier négatif est négatif : certains conviennent.' }, { a: String(Z + 1), m: 'Certains entiers négatifs conviennent aussi : leur cube est négatif.' }] : [{ a: String(Z), m: 'Tu as compté les entiers positifs. Que vaut le carré de leurs opposés ?' }, { a: String(N + 1), m: 'As-tu compté $0$ ? Son carré est $0$ : il ne convient pas.' }, { a: String(2 * f + 1), m: 'Tu as tenu compte seulement de la borne de droite. Le carré doit aussi être plus grand que la borne de gauche.' }]
});
},
() => {
const m = rnd(2, 8), neg = Math.random() < 0.6, s = neg ? -1 : 1, loin = Math.random() < 0.5, n = s * (loin ? m + 1 : m), autre = s * (loin ? m : m + 1);
const c = cherche(() => rnd(Math.floor(100 / (m + 1)) + 1, Math.ceil(100 / m) - 1) / 100, (v) => v > 1 / (m + 1) + 0.002 && v < 1 / m - 0.002);
const k1 = rnd((m - 1) ** 2 + 1, m * m - 1), k2 = rnd((m + 1) ** 2 + 1, (m + 2) ** 2 - 1), plusGrand = 1 / n > s * c;
return exo({
title: 'Nombre mystère', skill: 'Combiner le carré, la valeur absolue et l\'inverse',
statement: `Je suis un nombre entier relatif.\n\n- Mon carré est compris entre $${k1}$ et $${k2}$.\n- ${neg ? 'Je ne suis pas égal' : 'Je suis égal'} à ma valeur absolue.\n- Mon inverse est plus ${plusGrand ? 'grand' : 'petit'} que $${nb(s * c)}$.\n\nQui suis-je ?`, answer: String(n),
hint1: 'Le premier indice laisse plusieurs entiers possibles, positifs et négatifs. Écris-les tous.', hint2: `Le premier indice laisse $${-m - 1}$, $${-m}$, $${m}$ et $${m + 1}$. Utilise la valeur absolue, puis l'inverse.`,
solution: `Le carré est compris entre $${k1}$ et $${k2}$ : c'est $${m * m}$ ou $${(m + 1) ** 2}$. Il reste $${-m - 1}$, $${-m}$, $${m}$ et $${m + 1}$.\n\n${neg ? 'Un nombre différent de sa valeur absolue est strictement négatif' : 'Un nombre égal à sa valeur absolue est positif ou nul'} : il reste $${Math.min(autre, n)}$ et $${Math.max(autre, n)}$.\n\n$1 \\div ${par(autre)} \\approx ${nb(Math.round(1000 / autre) / 1000)}$ ne convient pas, $1 \\div ${par(n)} \\approx ${nb(Math.round(1000 / n) / 1000)}$ convient. Je suis $${n}$.`.replace(/\\approx (-?0\{,\}(?:5|25|2|125))\$/g, '= $1$'),
fautes: [{ a: String(autre), m: 'Les deux premiers indices sont respectés. Calcule ton inverse, et relis le troisième indice.' }, { a: [String(-n), String(-autre)], m: 'Vérifie le signe avec le deuxième indice : la valeur absolue est la distance à $0$.' }]
});
},
() => {
const a = rnd(2, 6), z = pick(['un', 'deux', 'zero', 'rac']), ent = z === 'un' || Math.random() < 0.5, b = ent ? -a * rnd(-6, 6, [0]) : cherche(() => rnd(-30, 30), (v) => v % a !== 0), t = -b / a, k = z === 'zero' ? pick(['x^2', '|x|']) : z === 'rac' ? '\\sqrt{x}' : z === 'un' ? pick(['x^2', '|x|']) : pick(['x^2', '|x|']);
const m = z === 'un' ? t : z === 'deux' ? Math.floor(t) + 1 : z === 'zero' ? Math.ceil(t) - 1 : Math.ceil(t), M = `${a}m ${plus(b)}`, D = z === 'un' ? '= 0' : z === 'deux' ? '> 0' : z === 'zero' ? '< 0' : '\\geqslant 0', H = (v) => a * v + b;
const dem = { un: `Pour quelle valeur de $m$ l'équation $${k} = ${M}$ a-t-elle **exactement une** solution ?`, deux: `Quelle est la **plus petite** valeur de $m$ pour laquelle l'équation $${k} = ${M}$ a deux solutions ?`, zero: `Quelle est la **plus grande** valeur de $m$ pour laquelle l'équation $${k} = ${M}$ n'a aucune solution ?`, rac: `Quelle est la **plus petite** valeur de $m$ pour laquelle l'équation $${k} = ${M}$ a une solution ?` }[z];
return exo({
title: 'Choisir un paramètre pour fixer le nombre de solutions', skill: 'Relier le nombre de solutions de f(x) = k au signe de k',
statement: `${z === 'rac' ? `${PLUS}l` : 'L'}'inconnue est $x$ ; $m$ est un ${z === 'un' ? 'nombre' : 'entier relatif'} fixé. ${dem}`, answer: String(m),
hint1: `Imagine la courbe de $x \\mapsto ${k}$ et une droite horizontale. À quelle hauteur doit-elle être ?`, hint2: `Le membre de droite doit vérifier $${M} ${D}$.`,
solution: `${{ un: `La droite horizontale touche la courbe en un seul point quand sa hauteur est $0$.`, deux: 'La droite horizontale coupe la courbe en deux points quand sa hauteur est strictement positive.', zero: 'La droite horizontale ne rencontre pas la courbe quand sa hauteur est strictement négative.', rac: 'Une racine carrée est positive ou nulle : il y a une solution quand le membre de droite est positif ou nul.' }[z]}\n\nIl faut donc $${M} ${D}$, c'est-à-dire $m ${D.split(' ')[0]} ${fr(-b, a)}$. ${z === 'un' ? `La valeur cherchée est $${m}$.` : `L'entier cherché est $${m}$.`}`,
fautes: [...(z === 'un' ? [{ a: rep(1 - b, a), m: 'Tu as pris un membre de droite égal à $1$. Combien de solutions l\'équation a-t-elle alors ?' }] : [...(ent && z !== 'rac' ? [{ a: String(t), m: 'Pour cette valeur, le membre de droite est nul. Combien de solutions l\'équation a-t-elle alors ?' }] : []), { a: [m - 1, m + 1].filter((v) => v !== t || z === 'rac').map(String), m: 'Calcule le membre de droite pour cette valeur et regarde son signe. Fais de même pour les entiers voisins, puis relis la question.' }]), ...(b % a || Math.abs(-t - m) < 2 ? [] : [{ a: String(-t), m: `Pour cette valeur, le membre de droite vaut $${H(-t)}$. Reprends la résolution.` }])]
});
},
() => {
const V = Math.random() < 0.35, r = V ? rnd(3, 12) : rnd(3, 9), k = V ? r : r * r, z = pick(['haut', 'aire', 'long']), f = V ? Math.abs : (x) => x * x, H = 118, X = (x) => 150 + 62 * x, Y = (y) => 150 - (V ? 50 : 26) * y, h = V ? 1.9 : 3.6, e = V ? 1.9 : Math.sqrt(3.6);
const dessin = fig(`Courbe d'équation y = ${V ? '|x|' : 'x²'} et droite horizontale d'équation y = k, au-dessus de l'axe des abscisses. La droite coupe la courbe au point A, à gauche, et au point B, à droite. O est l'origine. Le triangle OAB est tracé.`,
fleche([10, Y(0)], [300, Y(0)], { c: C.gris, w: 1.5 }) + fleche([X(0), 165], [X(0), 16], { c: C.gris, w: 1.5 }) + ligne(Array.from({ length: 61 }, (_, i) => -1.16 * e + 2.32 * e * i / 60).map((x) => [X(x), Y(f(x))]), { c: C.bleu, w: 2.6 }) + L(16, Y(h), 290, Y(h), { c: C.rouge, w: 2 })
+ (V ? '' : L(X(0), Y(0), X(-e), Y(h), { c: C.gris, d: '5 4' }) + L(X(0), Y(0), X(e), Y(h), { c: C.gris, d: '5 4' })) + point([X(-e), Y(h)]) + point([X(e), Y(h)]) + T(X(-e) - 16, Y(h) + 20, 'A', { t: 16 }) + T(X(e) + 16, Y(h) + 20, 'B', { t: 16 }) + T(X(0) + 12, Y(0) + 18, 'O', { t: 16 }) + T(312, Y(h) + 5, 'y = k', { t: 15, c: C.rouge }));
const lon = 2 * r, aire = r * k, q = { haut: [`On sait que $AB = ${lon}$. Quelle est la valeur de $k$ ?`, k], aire: [`On sait que $AB = ${lon}$. Quelle est l'aire du triangle $OAB$ ?`, aire], long: [`On sait que $k = ${k}$. Quelle est la longueur $AB$ ?`, lon] }[z];
return exo({
title: 'Une droite horizontale coupe la courbe', skill: 'Utiliser l\'égalité f(x) = k et la symétrie d\'une courbe de référence',
statement: `Dans un repère orthonormé, la droite d'équation $y = k$ coupe la courbe d'équation $y = ${V ? '|x|' : 'x^2'}$ en deux points $A$ et $B$. La figure n'est pas à l'échelle.${dessin}${q[0]}`, answer: String(q[1]),
hint1: 'Les points $A$ et $B$ ont la même ordonnée $k$. Que peut-on dire de leurs abscisses ?', hint2: z === 'long' ? `Leurs abscisses sont les solutions de l'équation $${V ? '|x|' : 'x^2'} = ${k}$.` : 'Leurs abscisses sont opposées : l\'axe des ordonnées passe par le milieu de $[AB]$.',
solution: `${z === 'long' ? `Les abscisses de $A$ et $B$ sont les solutions de $${V ? '|x|' : 'x^2'} = ${k}$ : ce sont $-${r}$ et $${r}$. La longueur $AB$ est donc $2 \\times ${r} = ${lon}$.` : `Les abscisses de $A$ et $B$ sont opposées et distantes de $${lon}$ : ce sont $-${r}$ et $${r}$.\n\nLe point $B$ est sur la courbe : $k = ${V ? `|${r}|` : `${r}^2`} = ${k}$.`}${z === 'aire' ? `\n\nLe triangle $OAB$ a pour base $AB$, et pour hauteur la distance de $O$ à la droite, qui vaut $${k}$. Son aire est $\\dfrac{${lon} \\times ${k}}{2} = ${aire}$.` : ''}`,
fautes: z === 'long' ? [{ a: String(r), m: 'C\'est l\'abscisse de $B$. Où est placé le point $A$ ?' }, { a: String(V ? k * k : 2 * k), m: V ? 'Tu as élevé au carré. Ici, la courbe est celle de la valeur absolue.' : 'Les abscisses des points $A$ et $B$ ont pour **carré** la hauteur $k$.' }]
: z === 'haut' ? [{ a: String(V ? lon : lon * lon), m: 'Tu as utilisé toute la longueur $AB$. Quelle est l\'abscisse de $B$ ?' }, ...(V ? [] : [{ a: String(r), m: 'C\'est l\'abscisse de $B$. On demande sa hauteur : $B$ est sur la parabole.' }, { a: String(lon), m: 'C\'est la longueur $AB$, donnée par l\'énoncé. On demande la hauteur de la droite.' }])]
: [{ a: String(lon * k), m: 'C\'est l\'aire d\'un rectangle de mêmes dimensions. Pour un triangle, on divise par $2$.' }, { a: String(k), m: 'C\'est la hauteur du triangle. Il reste à calculer son aire.' }, ...(V ? [] : [{ a: String(lon * lon * r), m: 'Tu as pris $AB$ pour l\'abscisse de $B$. Où se trouve le milieu de $[AB]$ ?' }])]
});
},
() => {
const V = Math.random() < 0.35, k = V ? rnd(3, 7) : rnd(3, 16), st = Math.random() < 0.4, f = V ? Math.abs : (x) => x * x, K = st ? k - 1 : k, col = [];
for (let x = 0; f(x) <= K; x++) col.push(K - f(x) + 1);
const N = col[0] + 2 * col.slice(1).reduce((s, c) => s + c, 0), r = col.length - 1, D = `y = ${V ? '|x|' : 'x²'}`, demi = col.reduce((s, c) => s + c, 0), bord = 2 * r + 1;
return exo({
title: 'Points à coordonnées entières au-dessus d\'une courbe', skill: 'Organiser un comptage avec une courbe de référence',
statement: `On s'intéresse aux points dont les deux coordonnées sont des nombres **entiers relatifs**.\n\nCombien de ces points sont situés à la fois sur la courbe d'équation $${D.replace('²', '^2')}$ ou au-dessus d'elle, et ${st ? `**strictement** sous la droite d'équation $y = ${k}$` : `sur la droite d'équation $y = ${k}$ ou sous elle`} ?`, answer: String(N),
hint1: 'Compte colonne par colonne : fixe l\'abscisse, puis cherche les ordonnées possibles.', hint2: `Pour $x = 0$, les ordonnées possibles vont de $0$ à $${K}$. Il y en a $${K + 1}$.`,
solution: `On fixe l'abscisse $x$. L'ordonnée va de $${V ? '|x|' : 'x^2'}$ à $${K}$.\n\n${col.map((c, i) => `• ${i ? `Pour $x = ${i}$ et pour $x = -${i}$` : 'Pour $x = 0$'}, il y a $${c}$ ${pl(c, 'point')}${i ? ' chaque fois' : ''}.`).join('\n')}\n\n${r > 1 ? `À droite de l'axe : $${col.slice(1).join(' + ')} = ${demi - col[0]}$ points, et autant à gauche.\n\n` : ''}Au total : $${col[0]} + 2 \\times ${demi - col[0]} = ${N}$ points.`,
fautes: [{ a: String(demi), m: 'Tu as compté les points d\'abscisse positive ou nulle. La courbe existe aussi à gauche de l\'axe des ordonnées.' }, { a: String(N - bord), m: 'Relis l\'énoncé : les points placés exactement sur la courbe comptent-ils ?' }, { a: String(2 * demi), m: 'Tu as compté deux fois les points placés sur l\'axe des ordonnées.' }, st ? { a: String(N + 2 * Math.floor(V ? k : Math.sqrt(k)) + 1), m: 'Tu as compté les points placés sur la droite. L\'énoncé dit « strictement sous ».' } : { a: String(N - 2 * bord + (col[r] === 1 ? 2 : 0)), m: 'Relis l\'énoncé : les points placés exactement sur la courbe et sur la droite comptent-ils ?' }].filter((e, i, l) => l.findIndex((g) => g.a === e.a) === i)
});
},
() => {
const n = rnd(2, 9), c = n * n, loin = Math.random() < 0.3, G1 = [
[() => [`Si $a < b$, alors $a^2 < b^2$.`, false, `Contre-exemple : $-${n} < 1$, mais $${c} > 1$.`], () => ['Si $0 \\leqslant a < b$, alors $a^2 < b^2$.', true, 'La fonction carré est strictement croissante sur $[0 ; +\\infty[$.'], () => ['Si $a < b \\leqslant 0$, alors $a^2 < b^2$.', false, `Contre-exemple : $-${n} < -1$, mais $${c} > 1$. Sur les négatifs, l'ordre est inversé.`]],
[() => ['Si $a < b$, alors $a^3 < b^3$.', true, 'La fonction cube est strictement croissante sur $\\mathbb{R}$.'], () => ['Si $a < b$, alors $|a| < |b|$.', false, `Contre-exemple : $-${n} < 1$, mais $${n} > 1$.`]],
[() => ['Si $a < b$, avec $a$ et $b$ non nuls, alors $\\dfrac{1}{a} > \\dfrac{1}{b}$.', false, `Contre-exemple : $-1 < ${n}$, mais $-1 < \\dfrac{1}{${n}}$.`], () => ['Si $0 < a < b$, alors $\\dfrac{1}{a} > \\dfrac{1}{b}$.', true, 'La fonction inverse est strictement décroissante sur $]0 ; +\\infty[$.'], () => ['Si $a < b < 0$, alors $\\dfrac{1}{a} > \\dfrac{1}{b}$.', true, 'La fonction inverse est strictement décroissante sur $]-\\infty ; 0[$.']],
[() => ['Pour tout réel $x$, $\\sqrt{x^2} = x$.', false, `Contre-exemple : pour $x = -${n}$, la racine vaut $${n}$.`], () => ['Pour tout réel $x$, $\\sqrt{x^2} = |x|$.', true, 'La racine carrée de $x^2$ est le nombre positif qui a le même carré que $x$ : sa distance à $0$.']],
[() => ['Pour tout réel $x$, $x^2 \\geqslant x$.', false, 'Contre-exemple : pour $x = 0{,}1$, le carré vaut $0{,}01$.'], () => ['Pour tout réel $x \\geqslant 1$, $x^2 \\geqslant x$.', true, '$x^2 - x = x(x - 1)$ est un produit de deux nombres positifs ou nuls.'], () => ['Pour tout réel $x \\leqslant 0$, $x^2 \\geqslant x$.', true, 'Un carré est positif ou nul, et $x$ est négatif ou nul.']],
[() => [`Si $x^2 = ${c}$, alors $x = ${n}$.`, false, `Contre-exemple : $(-${n})^2 = ${c}$.`], () => [`Si $x = -${n}$, alors $x^2 = ${c}$.`, true, `$(-${n})^2 = ${c}$.`]],
[() => [`Si $x^2 > ${c}$, alors $x > ${n}$.`, false, `Contre-exemple : $(-${n + 1})^2 = ${(n + 1) ** 2}$, mais $-${n + 1} < ${n}$.`], () => [`Si $x > ${n}$, alors $x^2 > ${c}$.`, true, 'La fonction carré est strictement croissante sur $[0 ; +\\infty[$.'], () => [`Si $x < ${n}$, alors $x^2 < ${c}$.`, false, `Contre-exemple : $-${n + 1} < ${n}$, mais $(-${n + 1})^2 = ${(n + 1) ** 2}$.`], () => [`Si $-${n} < x < ${n}$, alors $x^2 < ${c}$.`, true, `La distance de $x$ à $0$ est plus petite que $${n}$.`]]];
const l = cherche(() => tire(G1, 4).map((g) => pick(g)()), (t) => { const v = t.filter((e) => e[1]).length; return v > 0 && v < 4 && t.some((e) => /a\^3|geqslant x\$/.test(e[0])) === loin; });
return multi({ titre: 'Toujours vrai, ou contre-exemple ?', competence: 'Juger une affirmation générale, trouver un contre-exemple', sujet: `${loin ? `${PLUS}d` : 'D'}ans ces affirmations, les lettres désignent des réels quelconques qui vérifient la condition donnée. Une affirmation est juste si elle est vraie pour **tous** ces nombres.`, question: 'Quelles affirmations sont justes ?', propositions: l.map(([t, v, p]) => ({ t, v, p })), indice: 'Essaie chaque affirmation avec un nombre négatif, puis avec un nombre compris entre $0$ et $1$.', indice2: 'Un seul contre-exemple prouve qu\'une affirmation est fausse. Si aucun essai ne la met en défaut, cherche la propriété du cours qui la prouve.' });
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["2A3"] = "722aea";
