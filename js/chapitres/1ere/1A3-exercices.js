// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures1ere.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/lyceeFigures2nde.js, js/complementsLycee.js, js/familles/1A1.js, js/familles/1A2.js, js/familles/1A3.js, js/familles/1A4.js, js/familles/1A5.js, js/familles/1A6.js, js/familles/1G1.js, js/familles/1G2.js, js/familles/1G3.js, js/familles/1S1.js, js/familles/1S2.js, js/familles/1S3.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_x1A3nd(tier) {
const kind = this.randInt(0, 3);
let f; let fp; let x0; let ans; let calc;
if (kind === 0) {
x0 = this.randNonZero(-4, 4); f = 'x^3'; fp = '3x^2'; ans = String(3 * x0 * x0);
calc = `3 \\times ${this.paren(x0)}^2 = ${3 * x0 * x0}`;
} else if (kind === 1) {
x0 = this.randNonZero(-5, 5); f = '\\frac{1}{x}'; fp = '-\\frac{1}{x^2}'; ans = this._xf(-1, x0 * x0);
calc = `-\\frac{1}{${this.paren(x0)}^2} = ${this.frac(-1, x0 * x0)}`;
} else if (kind === 2) {
const r = this.randInt(1, 7); x0 = r * r; f = '\\sqrt{x}'; fp = '\\frac{1}{2\\sqrt{x}}'; ans = this._xf(1, 2 * r);
calc = `\\frac{1}{2\\sqrt{${x0}}} = \\frac{1}{2 \\times ${r}} = ${this.frac(1, 2 * r)}`;
} else {
x0 = this.randNonZero(-3, 3); f = 'x^4'; fp = '4x^3'; ans = String(4 * x0 ** 3);
calc = `4 \\times ${this.paren(x0)}^3 = ${4 * x0 ** 3}`;
}
return this.makeExact('1A3', tier, 'Nombre dérivé d\'une fonction de référence',
'Utiliser les dérivées des fonctions de référence',
`Soit $f(x) = ${f}$. Calculer $f'(${x0})$.`,
ans,
'Écris d\'abord l\'expression de $f\'(x)$ à l\'aide du tableau des dérivées usuelles, puis remplace $x$ par la valeur donnée.',
`$f'(x) = ${fp}$.`,
`$f'(x) = ${fp}$, donc $f'(${x0}) = ${calc}$.`,
{ instruction: this._XQ });
},
_x1A3som(tier) {
const kind = this.randInt(0, 2);
const a = this.randNonZero(-4, 4); const b = this.randNonZero(-5, 5);
let f; let fp; let x0; let ans; let calc;
if (kind === 0) {
x0 = this.randChoice([-2, -1, 1, 2]);
f = `${this.poly([[a, 'x^2']])} ${b > 0 ? '+' : '-'} \\frac{${Math.abs(b)}}{x}`;
fp = `${this.poly([[2 * a, 'x']])} ${b > 0 ? '-' : '+'} \\frac{${Math.abs(b)}}{x^2}`;
ans = this._xf(2 * a * x0 ** 3 - b, x0 * x0);
calc = `${2 * a} \\times ${this.paren(x0)} ${b > 0 ? '-' : '+'} \\frac{${Math.abs(b)}}{${this.paren(x0)}^2} = ${this.frac(2 * a * x0 ** 3 - b, x0 * x0)}`;
} else if (kind === 1) {
const r = this.randInt(1, 4); x0 = r * r;
f = this.poly([[a, '\\sqrt{x}'], [b, 'x']]);
fp = `${a < 0 ? '-' : ''}\\frac{${Math.abs(a)}}{2\\sqrt{x}} ${b > 0 ? '+' : '-'} ${Math.abs(b)}`;
ans = this._xf(a + 2 * b * r, 2 * r);
calc = `${a < 0 ? '-' : ''}\\frac{${Math.abs(a)}}{2 \\times ${r}} ${b > 0 ? '+' : '-'} ${Math.abs(b)} = ${this.frac(a + 2 * b * r, 2 * r)}`;
} else {
x0 = this.randNonZero(-3, 3);
f = this.poly([[a, 'x^3'], [b, 'x']]);
fp = this.poly([[3 * a, 'x^2'], [b, '']]);
ans = String(3 * a * x0 * x0 + b);
calc = `${3 * a} \\times ${this.paren(x0)}^2 ${b > 0 ? '+' : '-'} ${Math.abs(b)} = ${3 * a * x0 * x0 + b}`;
}
return this.makeExact('1A3', tier, 'Dérivée d\'une somme de fonctions de référence',
'Dériver une somme et le produit d\'une fonction par une constante',
`Soit $f(x) = ${f}$${kind === 0 ? ' pour tout réel $x \\neq 0$' : kind === 1 ? ' sur $]0 ; +\\infty[$' : ''}. Calculer $f'(${x0})$.`,
ans,
'La dérivée d\'une somme est la somme des dérivées, et $(ku)\' = ku\'$ : dérive chaque terme à l\'aide des dérivées usuelles.',
`$f'(x) = ${fp}$.`,
`$f'(x) = ${fp}$, donc $f'(${x0}) = ${calc}$.`,
{ instruction: this._XQ });
},
_x1A3ineg(tier) {
const a = this.randInt(1, 4); const k = this.randChoice([1, 1, 2]); const b = this.randInt(-20, 30);
const m = b - 2 * k * a ** 3;
const f = this.polyX([k, 0, -3 * k * a * a, b]);
return this.makeExact('1A3', tier, 'Démontrer une inégalité par l\'étude des variations',
'Étudier les variations d\'une fonction pour établir une inégalité',
`Soit $f(x) = ${f}$ pour $x \\ge 0$. Déterminer le plus grand réel $m$ tel que $f(x) \\ge m$ pour tout réel $x \\ge 0$.`,
String(m),
'Étudie les variations de $f$ sur $[0 ; +\\infty[$ : le plus grand minorant cherché est le minimum de $f$.',
`$f'(x) = ${this.polyX([3 * k, 0, -3 * k * a * a])} = ${3 * k}(x - ${a})(x + ${a})$, du signe de $x - ${a}$ sur $[0 ; +\\infty[$.`,
`$f'(x) = ${3 * k}(x - ${a})(x + ${a})$. Sur $[0 ; +\\infty[$, $x + ${a} > 0$, donc $f'(x)$ a le signe de $x - ${a}$ : $f$ est décroissante sur $[0 ; ${a}]$ et croissante sur $[${a} ; +\\infty[$. Son minimum sur $[0 ; +\\infty[$ est $f(${a}) = ${k === 1 ? '' : `${k} \\times `}${a}^3 - ${3 * k * a * a} \\times ${a}${b === 0 ? '' : ` ${b < 0 ? '-' : '+'} ${Math.abs(b)}`} = ${m}$. Ainsi $f(x) \\ge ${m}$ pour tout $x \\ge 0$, et aucun réel plus grand ne convient puisque cette valeur est atteinte en $x = ${a}$ : $m = ${m}$.`,
{ instruction: 'Saisir un nombre entier.' });
},
_XDER(k) { return `Écrire $f${"'".repeat(k)}(x)$ sous forme développée et réduite.`; },
_xdev(coeffs) {
return this.polyX(coeffs).replace(/\s+/g, '');
},
_X2A3IV: 'Écrire l\'ensemble sous forme d\'intervalle ou de réunion d\'intervalles (symbole ∪ ou U), par exemple [-3;-1[∪]2;3].',
_x1A3xn() {
const a = this.randNonZero(-6, 6);
const n = this.randInt(1, 4);
const k = -n * a;
return this.makeExact('1A3', 2, 'Dérivée de $x^n$ avec $n$ entier négatif',
'Dériver $x \\mapsto x^n$ pour $n \\in \\mathbb{Z}$',
`Pour $x \\neq 0$, on pose $f(x) = ${a < 0 ? '-' : ''}\\dfrac{${Math.abs(a)}}{${this.pow('x', n)}}$. On a $f'(x) = \\dfrac{k}{x^p}$ : saisir $(k ; p)$.`,
`(${k};${n + 1})`,
`Écris $f(x) = ${a === 1 ? '' : a === -1 ? '-' : a}x^{${-n}}$.`,
'$(x^m)\' = mx^{m-1}$ reste vraie pour $m$ entier négatif.',
`$f(x) = ${a === 1 ? '' : a === -1 ? '-' : a}x^{${-n}}$, donc $f'(x) = ${a} \\times (${-n})x^{${-n - 1}} = ${this.coefStr(k, `x^{${-n - 1}}`)} = \\dfrac{${k}}{x^{${n + 1}}}$.`,
{ instruction: 'Saisir (k ; p), par exemple (-6;3).' });
},
_x1A3pt() {
const a = this.randNonZero(-4, 4);
const b = this.randInt(-5, 5);
const c = this.randNonZero(-3, 3);
const d = this.randNonZero(-6, 6);
const x0 = this.randNonZero(-3, 3);
if (b === 0 || a * x0 + b === 0 || c * x0 * x0 + d === 0) return this._x1A3pt();
const v = a * (c * x0 * x0 + d) + (a * x0 + b) * 2 * c * x0;
return this.makeExact('1A3', 3, 'Nombre dérivé d\'un produit',
'Dériver un produit puis calculer un nombre dérivé',
`Soit $f(x) = (${this.polyX([a, b])})(${this.polyX([c, 0, d])})$. Calculer $f'(${x0})$.`,
String(v),
`Pose $u(x) = ${this.polyX([a, b])}$ et $v(x) = ${this.polyX([c, 0, d])}$ : $f' = u'v + uv'$.`,
`$u'(x) = ${a}$ et $v'(x) = ${this.coefStr(2 * c, 'x')}$.`,
`$f'(x) = ${a === 1 ? '' : a === -1 ? '-' : a}(${this.polyX([c, 0, d])}) + ${b === 0 && a > 0 ? this.polyX([a, b]) : `(${this.polyX([a, b])})`} \\times ${this.paren(this.coefStr(2 * c, 'x'))}$. En $x = ${x0}$ : $u(${x0}) = ${a * x0 + b}$, $v(${x0}) = ${c * x0 * x0 + d}$, $v'(${x0}) = ${2 * c * x0}$, donc $f'(${x0}) = ${a} \\times ${this.paren(c * x0 * x0 + d)} + ${this.paren(a * x0 + b)} \\times ${this.paren(2 * c * x0)} = ${v}$.`);
},
_x1A3par() {
const a = this.randNonZero(-5, 5);
const b = this.randNonZero(-6, 6);
const kind = this.randInt(0, 3);
let f; let ans; let sol;
if (kind === 0) { f = this.poly([[a, 'x^4'], [b, 'x^2']]); ans = 'Paire'; sol = `$f(-x) = ${this.poly([[a, '(-x)^4'], [b, '(-x)^2']])} = f(x)$ : $f$ est paire, sa courbe est symétrique par rapport à l'axe des ordonnées.`; }
else if (kind === 1) { f = this.poly([[a, 'x^3'], [b, 'x']]); ans = 'Impaire'; sol = `$f(-x) = ${this.poly([[a, '(-x)^3'], [b, '(-x)']])} = ${this.poly([[-a, 'x^3'], [-b, 'x']])} = -f(x)$ : $f$ est impaire, sa courbe est symétrique par rapport à l'origine.`; }
else if (kind === 2 && Math.random() < 0.5) { f = `${this.coefStr(a, 'x^2')}\\sqrt{x^2 + ${Math.abs(b)}}`; ans = 'Paire'; sol = `$(-x)^2 = x^2$, donc $f(-x) = f(x)$ : $f$ est paire, sa courbe est symétrique par rapport à l'axe des ordonnées.`; }
else if (kind === 2 && Math.random() < 0.5) { f = `${this.coefStr(a, 'x^2')}\\sqrt{x^2 + ${Math.abs(b)}}`; ans = 'Paire'; sol = `$(-x)^2 = x^2$, donc $f(-x) = f(x)$ : $f$ est paire, sa courbe est symétrique par rapport à l'axe des ordonnées.`; }
else if (kind === 2 && Math.random() < 0.5) { f = `${this.coefStr(a, 'x^2')}\\sqrt{x^2 + ${Math.abs(b)}}`; ans = 'Paire'; sol = `$(-x)^2 = x^2$, donc $f(-x) = f(x)$ : $f$ est paire, sa courbe est symétrique par rapport à l'axe des ordonnées.`; }
else if (kind === 2) { f = `${this.coefStr(a, 'x')}\\sqrt{x^2 + ${Math.abs(b)}}`; ans = 'Impaire'; sol = `$\\sqrt{(-x)^2 + ${Math.abs(b)}} = \\sqrt{x^2 + ${Math.abs(b)}}$, donc $f(-x) = -f(x)$ : $f$ est impaire.`; }
else { f = this.poly([[a, 'x^2'], [b, 'x'], [1, '']]); ans = 'Ni paire ni impaire'; sol = `$f(1) = ${a + b + 1}$ et $f(-1) = ${a - b + 1}$ : on n'a ni $f(-1) = f(1)$ ni $f(-1) = -f(1)$, donc $f$ n'est ni paire ni impaire.`; }
if (kind === 3 && (a - b + 1 === a + b + 1 || a - b + 1 === -(a + b + 1))) return this._x1A3par();
return this._xa('keep', '1A3', 3, 'Parité d\'une fonction',
'Reconnaître une fonction paire ou impaire et la symétrie de sa courbe',
`La fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = ${f}$ est-elle paire, impaire, ou ni l'un ni l'autre ?`,
ans, ['Paire', 'Impaire', 'Ni paire ni impaire', 'Paire et impaire'].filter((s) => s !== ans),
'Calcule $f(-x)$ et compare-le à $f(x)$ et à $-f(x)$.',
'Paire : $f(-x) = f(x)$ (symétrie par rapport à l\'axe des ordonnées) ; impaire : $f(-x) = -f(x)$ (symétrie par rapport à l\'origine).',
sol);
},
gen_1A3(tier) {
const xq = this._lyX('1A3', tier, [2, 4, 2, 2][tier - 1]);
if (xq) return xq;
if (tier === 1) {
if (this.randInt(0, 2) === 0) {
const a = this.randNonZero(-6, 7);
const n = this.randInt(3, 7);
const b = this.randInt(-5, 5);
const fs = this.poly([[a, `x^${n}`], [b, 'x']]);
const ds = this.poly([[a * n, this.pow('x', n - 1)], [b, '']]);
return this._xa([this._xdev([a * n, ...Array(n - 2).fill(0), b]), this._XDER(1), null, 'developpement'], '1A3', 1, 'Dérivée d\'une fonction polynôme',
"Appliquer $(x^n)' = nx^{n-1}$",
`Déterminer la dérivée de $f(x) = ${fs}$.`,
`$f'(x) = ${ds}$`,
[`$f'(x) = ${this.poly([[a, this.pow('x', n - 1)], [b, '']])}$`, `$f'(x) = ${this.poly([[a * n, `x^${n}`], [b, '']])}$`, `$f'(x) = ${this.poly([[a * n, this.pow('x', n - 1)], [b, 'x']])}$`, `$f'(x) = ${this.poly([[a * (n - 1), this.pow('x', n - 1)], [b, '']])}$`, `$f'(x) = ${this.poly([[-a * n, this.pow('x', n - 1)], [b, '']])}$`, `$f'(x) = ${this.poly([[a * (n + 1), this.pow('x', n - 1)], [b, '']])}$`],
"$(x^n)' = nx^{n-1}$ et $(kx)' = k$.",
`Multiplie le coefficient par l'exposant ${n}, puis diminue l'exposant de 1.`,
`$f'(x) = ${a} \\times ${n}${this.pow('x', n - 1)}${b === 0 ? '' : ' ' + this.formatSign(b)} = ${ds}$.`
);
}
const a = this.randNonZero(-4, 4);
const b = this.randInt(-6, 6);
const c = this.randInt(-9, 9);
const d = this.randInt(-9, 9);
const fs = this.polyX([a, b, c, d]);
const ds = this.polyX([3 * a, 2 * b, c]);
return this._xa([this._xdev([3 * a, 2 * b, c]), this._XDER(1), null, 'developpement'], '1A3', 1, 'Dérivée d\'une fonction polynôme',
"Dériver terme à terme un polynôme",
`Déterminer la dérivée de $f(x) = ${fs}$.`,
`$f'(x) = ${ds}$`,
[`$f'(x) = ${this.polyX([3 * a, 2 * b, c, d])}$`, `$f'(x) = ${this.polyX([3 * a, b, c])}$`, `$f'(x) = ${this.polyX([a, b, c])}$`, `$f'(x) = ${this.polyX([3 * a, 2 * b, 0])}$`, `$f'(x) = ${this.polyX([-3 * a, 2 * b, c])}$`, `$f'(x) = ${this.polyX([2 * a, b, c])}$`],
"La dérivée d'une somme est la somme des dérivées ; la dérivée d'une constante est nulle.",
"$(x^3)' = 3x^2$, $(x^2)' = 2x$, $(x)' = 1$.",
`$f'(x) = ${a} \\times 3x^2 ${this.formatSign(b)} \\times 2x ${this.formatSign(c)} = ${ds}$.`.replace(/[+-] 0 \\times 2x /, '').replace(/ [+-] 0 = /, ' = ')
);
}
if (tier === 2) {
const fam = this.randInt(0, 3);
if (fam === 0) {
const a = this.randNonZero(-4, 5);
const b = this.randNonZero(-6, 6);
const c = this.randNonZero(-4, 5);
const d = this.randNonZero(-6, 6);
const ds = this.polyX([2 * a * c, a * d + b * c]);
return this._xa([this._xdev([2 * a * c, a * d + b * c]), this._XDER(1), null, 'developpement'], '1A3', 2, 'Dérivée d\'un produit',
"Appliquer $(uv)' = u'v + uv'$",
`Déterminer la dérivée de $f(x) = (${this.polyX([a, b])})(${this.polyX([c, d])})$.`,
`$f'(x) = ${ds}$`,
[`$f'(x) = ${a * c}$`, `$f'(x) = ${this.polyX([a * c, a * d + b * c])}$`, `$f'(x) = ${this.polyX([2 * a * c, a * d - b * c])}$`, `$f'(x) = ${this.polyX([2 * a * c, b * d])}$`],
"Pose $u(x) = " + this.polyX([a, b]) + "$ et $v(x) = " + this.polyX([c, d]) + "$.",
`$u'(x) = ${a}$ et $v'(x) = ${c}$.`,
`$f'(x) = u'v + uv' = ${a}(${this.polyX([c, d])}) ${c > 0 ? '+' : '-'} ${Math.abs(c) === 1 ? '' : Math.abs(c)}(${this.polyX([a, b])}) = ${ds}$.`
);
}
if (fam === 1) {
let a; let b; let c; let d;
do { a = this.randNonZero(-4, 4); b = this.randInt(-5, 5); c = this.randChoice([1, 1, 2, -1]); d = this.randNonZero(-5, 5); } while (a * d - b * c === 0);
const N = a * d - b * c;
const den = `(${this.polyX([c, d])})^2`;
const ans = `${N < 0 ? '-' : ''}\\frac{${Math.abs(N)}}{${den}}`;
const wr = (n) => `$f'(x) = ${n < 0 ? '-' : ''}\\frac{${Math.abs(n)}}{${den}}$`;
return this._xa([String(N), `On a $f'(x) = \\dfrac{k}{${den}}$ : saisir $k$.`], '1A3', 2, 'Dérivée d\'un quotient',
"Appliquer $\\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}$",
`Déterminer la dérivée de $f(x) = \\frac{${this.polyX([a, b])}}{${this.polyX([c, d])}}$ sur son ensemble de définition.`,
`$f'(x) = ${ans}$`,
[wr(-N), wr(a * d + b * c), wr(a * d), `$f'(x) = \\frac{${this.polyX([a, b])}}{${den}}`.replace(/$/, '$')],
"Pose $u(x) = " + this.polyX([a, b]) + "$ et $v(x) = " + this.polyX([c, d]) + "$.",
`$u'(x) = ${a}$ et $v'(x) = ${c}$ ; développe le numérateur $u'v - uv'$.`,
`$f'(x) = \\frac{${a}(${this.polyX([c, d])}) - ${this.paren(c)}(${this.polyX([a, b])})}{${den}} = ${ans}$.`
);
}
if (fam === 2) {
const a = this.randNonZero(-4, 4);
const b = this.randNonZero(-6, 6);
const k = this.randChoice([1, 2, 3, 5, -1, -2]);
const N = -k * a;
const den = `(${this.polyX([a, b])})^2`;
const mk = (n) => `$f'(x) = ${n < 0 ? '-' : ''}\\frac{${Math.abs(n)}}{${den}}$`;
return this._xa([String(N), `On a $f'(x) = \\dfrac{k}{${den}}$ : saisir $k$.`], '1A3', 2, 'Dérivée de l\'inverse d\'une fonction',
"Appliquer $\\left(\\frac{1}{v}\\right)' = -\\frac{v'}{v^2}$",
`Déterminer la dérivée de $f(x) = ${k < 0 ? '-' : ''}\\frac{${Math.abs(k)}}{${this.polyX([a, b])}}$.`,
mk(N),
[mk(-N), mk(k), `$f'(x) = ${N < 0 ? '-' : ''}\\frac{${Math.abs(N)}}{${this.polyX([a, b])}}$`, mk(N * 2)],
"$\\left(\\frac{k}{v}\\right)' = -\\frac{k v'}{v^2}$.",
`Ici $v(x) = ${this.polyX([a, b])}$ et $v'(x) = ${a}$.`,
`$f'(x) = -\\frac{${this.paren(k)} \\times ${this.paren(a)}}{${den}} = ${mk(N).slice(9, -1)}$.`
);
}
const a = this.randNonZero(-3, 4);
const b = this.randNonZero(-6, 6);
const top = this.polyX([3 * a, b]);
return this._xa([`(${3 * a};${b})`, 'Écrire $f\'(x) = \\dfrac{mx + p}{2\\sqrt{x}}$ et saisir (m ; p).'], '1A3', 2, 'Dérivée d\'un produit avec la racine carrée',
"Appliquer $(uv)' = u'v + uv'$ avec $(\\sqrt{x})' = \\frac{1}{2\\sqrt{x}}$",
`Déterminer la dérivée sur $]0 ; +\\infty[$ de $f(x) = (${this.polyX([a, b])})\\sqrt{x}$.`,
`$f'(x) = \\frac{${top}}{2\\sqrt{x}}$`,
[`$f'(x) = \\frac{${a}}{2\\sqrt{x}}$`, `$f'(x) = \\frac{${this.polyX([2 * a, b])}}{2\\sqrt{x}}$`, `$f'(x) = \\frac{${this.polyX([3 * a, -b])}}{2\\sqrt{x}}$`, `$f'(x) = ${this.coefStr(a, '\\sqrt{x}')}`.replace(/$/, '$')],
"Pose $u(x) = " + this.polyX([a, b]) + "$ et $v(x) = \\sqrt{x}$.",
"Mets tout au même dénominateur $2\\sqrt{x}$ en utilisant $\\sqrt{x} \\times \\sqrt{x} = x$.",
`$f'(x) = ${a}\\sqrt{x} + \\frac{${this.polyX([a, b])}}{2\\sqrt{x}} = \\frac{${2 * a}x + ${this.polyX([a, b])}}{2\\sqrt{x}} = \\frac{${top}}{2\\sqrt{x}}$.`.replace('+ -', '- ')
);
}
if (tier === 3) {
if (this.randInt(0, 2) === 0) {
const a = this.randNonZero(-3, 3);
const al = this.randInt(-5, 5);
const b = -2 * a * al;
const c = this.randInt(-6, 6);
const wantInc = this.randInt(0, 1) === 1;
const right = (a > 0) === wantInc;
const ans = right ? `$[${al} ; +\\infty[$` : `$]-\\infty ; ${al}]$`;
return this.makeMcq('1A3', 3, 'Variations d\'une fonction polynôme du second degré',
"Étudier le signe de $f'(x)$",
`Soit $f(x) = ${this.polyX([a, b, c])}$. Quel est le plus grand intervalle sur lequel $f$ est ${wantInc ? 'croissante' : 'décroissante'} ?`,
ans,
[right ? `$]-\\infty ; ${al}]$` : `$[${al} ; +\\infty[$`, `$[${-al} ; +\\infty[$`, `$]-\\infty ; ${-al}]$`, `$[${2 * al} ; +\\infty[$`],
"Calcule $f'(x)$ puis étudie son signe.",
`$f'(x) = ${this.polyX([2 * a, b])}$ s'annule en $x = ${al}$.`,
`$f'(x) = ${this.polyX([2 * a, b])}$ est ${a > 0 ? 'négative puis positive' : 'positive puis négative'} (elle change de signe en $${al}$). Donc $f$ est ${wantInc ? 'croissante' : 'décroissante'} sur ${ans}.`
);
}
const s = this.randChoice([1, -1]);
const r1 = this.randInt(-4, 2);
const r2 = r1 + this.randInt(1, 5);
const A = 2 * s;
const B = -3 * s * (r1 + r2);
const C = 6 * s * r1 * r2;
const D = this.randInt(-6, 6);
const wantInc = this.randInt(0, 1) === 1;
const insideInc = s < 0;
const inside = `$[${r1} ; ${r2}]$`;
const outside = `$]-\\infty ; ${r1}]$ et sur $[${r2} ; +\\infty[$`;
const ans = (wantInc === insideInc) ? inside : outside;
const q3 = this.makeMcq('1A3', 3, 'Variations d\'une fonction polynôme de degré 3',
"Factoriser $f'(x)$ et dresser son tableau de signes",
`Soit $f(x) = ${this.polyX([A, B, C, D])}$. Déterminer le ou les plus grands intervalles sur lesquels $f$ est ${wantInc ? 'croissante' : 'décroissante'}.`,
`Sur ${ans}`,
[`Sur ${ans === inside ? outside : inside}`, `Sur $[${-r2} ; ${-r1}]$`, `Sur $]-\\infty ; ${-r2}]$ et sur $[${-r1} ; +\\infty[$`, `Sur $[${r1} ; +\\infty[$`, `Sur $]-\\infty ; ${r2}]$`],
"Calcule $f'(x)$, puis cherche ses racines.",
`$f'(x) = ${this.polyX([3 * A, 2 * B, C])} = ${6 * s}(x ${this.formatSign(-r1)})(x ${this.formatSign(-r2)})$.`.replace('(x + 0)', 'x').replace('(x - 0)', 'x'),
`$f'(x) = ${6 * s}(x ${this.formatSign(-r1)})(x ${this.formatSign(-r2)})$ s'annule en $${r1}$ et $${r2}$ ; elle est du signe de $${6 * s}$ à l'extérieur des racines. Donc $f$ est ${wantInc ? 'croissante' : 'décroissante'} sur ${ans}.`.replace('(x + 0)', 'x').replace('(x - 0)', 'x')
);
return ans === inside ? this._Tx(q3, `[${r1};${r2}]`, 'Écrire l\'intervalle avec des bornes exactes, par exemple [-1;3].', null, 'intervalle') : q3;
}
if (this.randInt(0, 2) > 0) {
const s = this.randChoice([1, -1]);
const r1 = this.randInt(-3, 2);
const r2 = r1 + this.randInt(1, 4);
const A = 2 * s;
const B = -3 * s * (r1 + r2);
const C = 6 * s * r1 * r2;
const D = this.randInt(-6, 6);
const f = (x) => A * x ** 3 + B * x * x + C * x + D;
const wantMax = this.randInt(0, 1) === 1;
const xe = (wantMax === (s > 0)) ? r1 : r2;
const xo = xe === r1 ? r2 : r1;
const typ = wantMax ? 'maximum' : 'minimum';
return this._xa([`(${xe};${f(xe)})`, 'Saisir (x ; y) : abscisse où l\'extremum est atteint, puis sa valeur.'], '1A3', 4, 'Extremum local d\'une fonction polynôme',
"Repérer un changement de signe de $f'$",
`Soit $f(x) = ${this.polyX([A, B, C, D])}$ définie sur $\\mathbb{R}$. Quel est le ${typ} local de $f$ ?`,
`$${f(xe)}$, atteint en $x = ${xe}$`,
[`$${f(xo)}$, atteint en $x = ${xo}$`, `$${f(xe) + 1}$, atteint en $x = ${xe}$`, `$${xe}$, atteint en $x = ${f(xe)}$`, `$${f(-xe)}$, atteint en $x = ${-xe}$`],
"Un extremum local est atteint là où $f'$ s'annule en changeant de signe.",
`$f'(x) = ${6 * s}(x ${this.formatSign(-r1)})(x ${this.formatSign(-r2)})$.`.replace('(x + 0)', 'x').replace('(x - 0)', 'x'),
`$f'$ s'annule en $${r1}$ et $${r2}$. ${wantMax ? 'Elle passe du positif au négatif' : 'Elle passe du négatif au positif'} en $${xe}$ : $f$ y admet un ${typ} local égal à $f(${xe}) = ${f(xe)}$.`
);
}
const a = this.randInt(1, 5);
const t = this.randInt(1, 6);
const b = a * t * t;
return this._xa([`(${t};${2 * a * t})`, 'Saisir (x ; m) : abscisse où le minimum est atteint, puis la valeur $m$ du minimum.'], '1A3', 4, 'Optimisation sur $]0 ; +\\infty[$',
"Étudier les variations pour trouver un minimum",
`Soit $f(x) = ${this.coefStr(a, 'x')} + \\frac{${b}}{x}$ sur $]0 ; +\\infty[$. Quel est le minimum de $f$ ?`,
`$${2 * a * t}$, atteint en $x = ${t}$`,
[`$${a * t + b}$, atteint en $x = 1$`, `$${a * t}$, atteint en $x = ${t}$`, `$${2 * a * t}$, atteint en $x = ${t * t}$`, `$${a + b}$, atteint en $x = 1$`],
"Calcule $f'(x)$ et mets-la au même dénominateur.",
`$f'(x) = ${a} - \\frac{${b}}{x^2} = \\frac{${this.coefStr(a, 'x^2')} - ${b}}{x^2}$.`,
`$f'(x) = \\frac{${this.coefStr(a, 'x^2')} - ${b}}{x^2}$ est négative sur $]0 ; ${t}]$ et positive sur $[${t} ; +\\infty[$. Le minimum est $f(${t}) = ${a * t} + ${b / t} = ${2 * a * t}$.`
);
}
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'1A3': { 1: ['_x1A3nd', '_x1A3som'], 2: ['_x1A3xn'], 3: ['_x1A3pt', '_x1A3par'], 4: ['_x1A3ineg'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
'use strict';
const L = window.MathsLyceeGenerators;
if (!L) return;
const reg = (ch, tier, name) => {
const t = (L._LYX[ch] = L._LYX[ch] || {});
(t[tier] = t[tier] || []).push(name);
};
const COL = 'var(--primary, #2563eb)';
const R = (v) => Math.round(v * 100) / 100;
const pt = (x, y) => `(${x} ; ${y})`;
const par = (v) => (v < 0 ? `(${v})` : String(v));
const segs = (f, xa, xb, ymin, ymax) => {
const inside = (x) => { const y = f(x); return y >= ymin - 1e-9 && y <= ymax + 1e-9; };
const edge = (u, v) => {
const iu = inside(u);
for (let k = 0; k < 40; k++) { const m = (u + v) / 2; if (inside(m) === iu) u = m; else v = m; }
return iu ? u : v;
};
const n = 600;
const out = [];
let start = inside(xa) ? xa : null;
let prev = xa;
for (let i = 1; i <= n; i++) {
const x = xa + ((xb - xa) * i) / n;
const ins = inside(x);
if (start === null && ins) start = edge(prev, x);
else if (start !== null && !ins) { out.push([start, edge(prev, x)]); start = null; }
prev = x;
}
if (start !== null) out.push([start, xb]);
return out.filter(([u, v]) => v - u > 1e-6);
};
const bez = (f, df, u, v, X, Y) => {
const h = (v - u) / 3;
return `M ${R(X(u))} ${R(Y(f(u)))} C ${R(X(u + h))} ${R(Y(f(u) + df(u) * h))} ${R(X(v - h))} ${R(Y(f(v) - df(v) * h))} ${R(X(v))} ${R(Y(f(v)))}`;
};
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_g1Curve(f, df, xa, xb, win, label, extra) {
return this._figPlane(Object.assign({}, win, { label }), (X, Y) => {
const d = segs(f, xa, xb, win.ymin, win.ymax).map(([u, v]) => bez(f, df, u, v, X, Y)).join(' ');
return `<path d="${d}" fill="none" stroke="${COL}" stroke-width="2.2"/>${extra ? extra(X, Y) : ''}`;
});
},
_g1A3pick() {
for (;;) {
const D = this.randChoice([2, 2, 3, 4]);
const H = this.randChoice([-5, -4, -3, -2, 2, 3, 4, 5]);
const p = this.randInt(-3, 3 - D);
const q = p + D;
const yP = this.randInt(-3, 3);
const yQ = yP + H;
if (Math.abs(yQ) > 5) continue;
const xa = p - 1;
const xb = q + 1;
const f = (x) => { const s = (x - p) / D; return yP + H * (3 * s * s - 2 * s * s * s); };
const df = (x) => { const s = (x - p) / D; return (H * 6 * s * (1 - s)) / D; };
let lo = Infinity;
let hi = -Infinity;
for (let i = 0; i <= 200; i++) { const y = f(xa + ((xb - xa) * i) / 200); lo = Math.min(lo, y); hi = Math.max(hi, y); }
const win = { xmin: Math.min(-1, xa - 1), xmax: Math.max(1, xb + 1), ymin: Math.min(-1, Math.floor(lo) - 1), ymax: Math.max(1, Math.ceil(hi) + 1) };
if (win.ymax - win.ymin > 12 || win.xmax - win.xmin > 11) continue;
const label = `Courbe de la fonction f sur l'intervalle [${xa} ; ${xb}] (fonction polynôme de degré 3), à tangentes horizontales aux points ${pt(p, yP)} et ${pt(q, yQ)}.`;
const fig = this._g1Curve(f, df, xa, xb, win, label,
(X, Y) => `<circle cx="${R(X(xa))}" cy="${R(Y(f(xa)))}" r="3.2" fill="${COL}"/><circle cx="${R(X(xb))}" cy="${R(Y(f(xb)))}" r="3.2" fill="${COL}"/>`);
return { D, H, p, q, yP, yQ, xa, xb, f, df, fig, up: H > 0 };
}
},
_g1A3desc(kinds, bounds, ends = ['[', ']']) {
const iv = (i) => `$${i === 0 ? ends[0] : '['}${bounds[i] === -Infinity ? '-\\infty' : bounds[i]} ; ${bounds[i + 1] === Infinity ? '+\\infty' : bounds[i + 1]}${i === kinds.length - 1 ? ends[1] : ']'}$`;
const parts = kinds.map((k, i) => `${k ? 'croissante' : 'décroissante'} sur ${iv(i)}`);
return `$f$ est ${parts.length < 2 ? parts[0] : `${parts.slice(0, -1).join(', ')} puis ${parts[parts.length - 1]}`}`;
},
_g1A3var() {
const { p, q, xa, xb, yP, yQ, fig, up } = this._g1A3pick();
const k = [!up, up, !up];
const good = this._g1A3desc(k, [xa, p, q, xb]);
const pool = [this._g1A3desc(k.map((v) => !v), [xa, p, q, xb]), this._g1A3desc([k[0], k[1]], [xa, q, xb]), this._g1A3desc([k[1], k[2]], [xa, p, xb])];
return this._xa('keep', '1A3', 1, 'Variations lues sur la courbe d\'une fonction',
'Lire graphiquement les variations d\'une fonction',
`On a tracé ci-dessous la courbe d'une fonction $f$ définie sur $[${xa} ; ${xb}]$.\n${fig}Quelle affirmation décrit les variations de $f$ ?`,
good, pool,
'Une fonction est croissante sur un intervalle lorsque sa courbe « monte » de la gauche vers la droite sur cet intervalle.',
'Repère les abscisses des points où la courbe change de sens : ce sont elles qui délimitent les intervalles (pas les ordonnées).',
`La courbe ${up ? 'descend' : 'monte'} jusqu'au point $${pt(p, yP)}$, ${up ? 'monte' : 'descend'} jusqu'au point $${pt(q, yQ)}$, puis ${up ? 'descend' : 'monte'} jusqu'à l'abscisse $${xb}$. Donc ${good}.`);
},
_g1A3zer() {
const { p, q, xa, xb, yP, yQ, fig } = this._g1A3pick();
return this.makeExact('1A3', 2, 'Lire les solutions de $f\'(x) = 0$ sur une courbe',
'Relier les tangentes horizontales et l\'annulation de la dérivée',
`On a tracé ci-dessous la courbe d'une fonction $f$ dérivable sur $[${xa} ; ${xb}]$.\n${fig}Résoudre graphiquement l'équation $f'(x) = 0$ sur $]${xa} ; ${xb}[$.`,
`(${p};${q})`,
'$f\'(a)$ est le coefficient directeur de la tangente au point d\'abscisse $a$ : $f\'(a) = 0$ signifie que cette tangente est horizontale.',
'Cherche les points où la courbe change de sens : la tangente y est horizontale.',
`La courbe admet une tangente horizontale en ses deux points où elle change de sens, $${pt(p, yP)}$ et $${pt(q, yQ)}$, et nulle part ailleurs. Les solutions de $f'(x) = 0$ sont donc $${p}$ et $${q}$.`,
{ instruction: 'Saisir les solutions dans l\'ordre croissant, sous la forme (x1 ; x2).' });
},
_g1A3sgn() {
const { p, q, xa, xb, yP, yQ, fig, up } = this._g1A3pick();
const [op, wantPos, strict] = this.randChoice([['>', true, true], ['<', false, true], ['\\ge', true, false], ['\\le', false, false]]);
const middle = up === wantPos;
let raw;
let tex;
if (middle) {
raw = strict ? `]${p};${q}[` : `[${p};${q}]`;
tex = strict ? `]${p} ; ${q}[` : `[${p} ; ${q}]`;
} else {
raw = strict ? `[${xa};${p}[∪]${q};${xb}]` : `[${xa};${p}]∪[${q};${xb}]`;
tex = strict ? `[${xa} ; ${p}[ \\cup ]${q} ; ${xb}]` : `[${xa} ; ${p}] \\cup [${q} ; ${xb}]`;
}
const q2 = this.makeExact('1A3', 3, 'Signe de la dérivée lu sur la courbe de $f$',
'Déduire le signe de la dérivée des variations lues sur la courbe',
`On a tracé ci-dessous la courbe d'une fonction $f$ dérivable sur $[${xa} ; ${xb}]$.\n${fig}Résoudre graphiquement l'inéquation $f'(x) ${op} 0$ sur $[${xa} ; ${xb}]$.\n**${this._X2A3IV}**`,
raw,
`$f'(x) ${wantPos ? '> 0' : '< 0'}$ là où $f$ est strictement ${wantPos ? 'croissante' : 'décroissante'}, et $f'(x) = 0$ là où la tangente est horizontale.`,
'Lis les abscisses des points où la courbe change de sens, puis le sens de variation de $f$ entre ces abscisses.',
`$f$ est ${up ? 'décroissante' : 'croissante'} sur $[${xa} ; ${p}]$, ${up ? 'croissante' : 'décroissante'} sur $[${p} ; ${q}]$ et ${up ? 'décroissante' : 'croissante'} sur $[${q} ; ${xb}]$ ; la tangente est horizontale aux points $${pt(p, yP)}$ et $${pt(q, yQ)}$, donc $f'(${p}) = f'(${q}) = 0$. `
+ `$f'(x)$ est ${wantPos ? 'positive' : 'négative'} là où $f$ est ${wantPos ? 'croissante' : 'décroissante'}${strict ? `, en excluant les abscisses $${p}$ et $${q}$ où elle s'annule` : `, en incluant les abscisses $${p}$ et $${q}$ où elle s'annule`}. Donc $S = ${tex}$.`,
{ instruction: false });
q2.answerType = 'intervalle';
return q2;
},
_g1A3der() {
const [a, h] = this.randChoice([[1, 1], [-1, 1], [2, 1], [-2, 1], [1, 2], [-1, 2]]);
const s = this.randInt(-2, 2);
const r1 = s - h;
const r2 = s + h;
const be = -a * h * h;
const g = (x) => a * (x - s) * (x - s) + be;
const dg = (x) => 2 * a * (x - s);
const win = { xmin: Math.min(-1, s - 4), xmax: Math.max(1, s + 4), ymin: Math.min(-1, be - 1), ymax: Math.max(1, be + 1) };
if (a > 0) win.ymax = Math.max(win.ymax, be + Math.min(6, 4 * a));
else win.ymin = Math.min(win.ymin, be - Math.min(6, -4 * a));
const fig = this._g1Curve(g, dg, win.xmin, win.xmax, win,
`Courbe de la fonction dérivée f' (parabole) passant par les points ${pt(s, be)}, ${pt(r1, 0)} et ${pt(r2, 0)}.`,
(X, Y) => {
const sg = s >= 0 ? 1 : -1;
const xl = s + sg * Math.sqrt((0.6 * ((a > 0 ? win.ymax : win.ymin) - be)) / a);
return this._figT(R(X(xl) + 7 * sg), R(Y(g(xl)) + 4), 'C<tspan dy="3" font-size="10">f′</tspan>', { size: 13, weight: 700, fill: COL, anchor: sg > 0 ? 'start' : 'end' });
});
const k = a > 0 ? [true, false, true] : [false, true, false];
const B = [-Infinity, r1, r2, Infinity];
const E = [']', '['];
const good = this._g1A3desc(k, B, E);
const pool = [this._g1A3desc(k.map((v) => !v), B, E), this._g1A3desc([a < 0, a > 0], [-Infinity, s, Infinity], E), this._g1A3desc([a > 0, a < 0], [-Infinity, s, Infinity], E)];
return this._xa('keep', '1A3', 4, 'Variations de $f$ lues sur la courbe de $f\'$',
'Déduire les variations d\'une fonction de la courbe de sa dérivée',
`Une fonction $f$ est dérivable sur $\\mathbb{R}$. On a tracé ci-dessous la courbe représentative de sa fonction dérivée $f'$ (et non celle de $f$).\n${fig}Quelle affirmation décrit les variations de $f$ ?`,
good, pool,
'Les variations de $f$ se déduisent du signe de $f\'$ : on regarde si la courbe de $f\'$ est au-dessus ou en dessous de l\'axe des abscisses, pas si elle monte ou descend.',
'Lis les abscisses des points où la courbe de $f\'$ coupe l\'axe des abscisses, puis le signe de $f\'(x)$ de part et d\'autre.',
`La courbe de $f'$ coupe l'axe des abscisses en $${r1}$ et $${r2}$. Elle est ${a > 0 ? 'au-dessus' : 'en dessous'} de l'axe sur $]-\\infty ; ${r1}[$ et sur $]${r2} ; +\\infty[$, et ${a > 0 ? 'en dessous' : 'au-dessus'} sur $]${r1} ; ${r2}[$. `
+ `Donc $f'(x) ${a > 0 ? '>' : '<'} 0$ à l'extérieur des racines et $f'(x) ${a > 0 ? '<' : '>'} 0$ entre elles : ${good}. Attention : le sommet de la courbe de $f'$, d'abscisse $${s}$, ne correspond à aucun changement de sens de $f$.`);
}
});
function fig(self, vals, step) { return self._g1Nuage(vals, step); }
reg('1A3', 1, '_g1A3var');
reg('1A3', 2, '_g1A3zer');
reg('1A3', 3, '_g1A3sgn');
reg('1A3', 4, '_g1A3der');
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const poly = (...c) => G.formatPoly(c);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const XS = [-3, -1.5, 0.5, 1, 2, 4];
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1A3() {
const a = rnd(2, 5), b = rnd(1, 7), c = rnd(2, 5), d = rnd(-7, 7, [0]);
if (a * d + b * c === 0 || (a === c && b === d) || c + d < 2) return this.erreur_1A3();
const cas = pick([2, 3, 4]), F = a * d + b * c, dv = cas === 2 ? c + d : c, juste = `$f'(x) = ${a}(${poly(c, d)}) + ${dv}(${poly(a, b)})$`;
return {
type: 'relations', sujet: 'dérivée d\'un produit', intro: `Soit $f(x) = (${poly(a, b)})(${poly(c, d)})$. ${nom()} calcule $f'(x)$, avec $u(x) = ${poly(a, b)}$ et $v(x) = ${poly(c, d)}$.`, fausse: cas,
v: { xs: XS, "u'": () => a, "v'": () => c, "f'": (x) => 2 * a * c * x + a * d + b * c },
lignes: [`$u'(x) = ${a}$`, `$v'(x) = ${dv}$`, ...(cas === 3 ? [`$f'(x) = ${a} \\times ${c}$`, `$f'(x) = ${a * c}$`] : [juste, cas === 2 ? `$f'(x) = ${poly(a * c + a * dv, a * d + b * dv)}$` : `$f'(x) = ${poly(a * c, F)}$`])],
pourquoi: cas === 2 ? `Le nombre seul de $v(x)$ est une constante : sa dérivée est $0$, donc $v'(x) = ${c}$.` : cas === 3 ? 'La dérivée d\'un produit n\'est pas le produit des dérivées : $(uv)\' = u\'v + uv\'$.' : `Chacun des deux termes donne $${a * c}x$ : en tout, $${2 * a * c}x$.`,
correction: `$f'(x) = ${a}(${poly(c, d)}) + ${c}(${poly(a, b)}) = ${poly(2 * a * c, a * d + b * c)}$.`,
demande: 'Quelle est l\'expression juste de $f\'(x)$, développée et réduite ?', reponse: poly(2 * a * c, a * d + b * c), cible: "f'(x)", plus: { answerType: 'developpement', placeholder: 'Par exemple 6x + 5' },
indice: 'Refais le calcul sans regarder le travail : dérive d\'abord chaque facteur, puis écris la formule du produit.', indice2: 'Pour contrôler, développe $f(x)$, puis dérive l\'expression obtenue.'
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const R = (v) => Math.round(v * 100) / 100;
const nb = (v) => { const x = G.roundNum(v, 8); return Number.isInteger(x) ? G.formatThousands(x) : G.formatDecimal(x); };
const sg = (x) => (x < 0 ? `- ${nb(-x)}` : `+ ${nb(x)}`);
const suite = (n, f = (i) => i) => [...Array(n).keys()].map(f);
const exo = (o) => Object.assign({ type: 'exact' }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--fig-rouge, #dc2626)';
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_1A3(tier) {
const CONSIGNE = '\n\n*Écrire un intervalle ou une réunion d\'intervalles.*', INF = '+∞';
const dessus = Math.random() < 0.5, mot = dessus ? 'au-dessus' : 'au-dessous', signe = dessus ? '>' : '<', nature = dessus ? 'strictement positive' : 'strictement négative';
const brut = (I) => I.map(([a, b]) => `]${a};${b}[`).join('∪'), tex = (I) => I.map(([a, b]) => `]${String(a).replace('∞', '\\infty')} ; ${String(b).replace('∞', '\\infty')}[`).join(' \\cup ');
const facteur = (r) => (r === 0 ? 'x' : `(x ${sg(-r)})`), produit = (a, ...r) => `${a === 1 ? '' : a === -1 ? '-' : a}${r.map(facteur).join('')}`;
const question = `Sur quel ensemble la courbe $\\mathcal{C}_f$ est-elle strictement ${mot} de la courbe $\\mathcal{C}_g$ ?${CONSIGNE}`;
const pose = (f, g) => `On considère les fonctions $f$ et $g$ définies sur $\\mathbb{R}$ par $f(x) = ${G.formatPoly(f)}$ et $g(x) = ${G.formatPoly(g)}$. ${question}`;
const plus = (u, v) => { const n = Math.max(u.length, v.length), z = (w) => suite(n - w.length, () => 0).concat(w); return z(u).map((c, i) => c + z(v)[i]); };
const commun = {
title: 'Position relative de deux courbes', skill: 'Étudier le signe de f(x) − g(x)', answerType: 'intervalle',
hint1: 'La position relative des deux courbes est donnée par le signe de la différence $f(x) - g(x)$.'
};
const affine = () => {
const a = pick([1, 2, -1, 3]), m = pick([1, 2, 3, 4, -1, -2, -3, -4]), r = rnd(-6, 6, [0]), g = [a, rnd(-5, 5), rnd(-6, 6)], d = [m, -m * r], f = plus(g, d);
const droite = (m > 0) === dessus, I = [droite ? [r, INF] : ['-∞', r]];
return exo(Object.assign({}, commun, {
statement: pose(f, g), answer: brut(I), hint2: 'Réduis la différence : les termes en $x^2$ s\'éliminent, et il reste une inéquation du premier degré.',
solution: `$f(x) - g(x) = ${G.formatPoly(d)}$ : les termes en $x^2$ s'éliminent.\n\nLa courbe $\\mathcal{C}_f$ est strictement ${mot} de $\\mathcal{C}_g$ lorsque $${G.formatPoly(d)} ${signe} 0$, soit $${G.formatPoly([m, 0])} ${signe} ${m * r}$, c'est-à-dire $x ${droite ? '>' : '<'} ${r}$${m < 0 ? ` (on divise par $${m}$, qui est strictement négatif : le sens de l'inégalité change)` : ''}.\n\nL'ensemble cherché est $${tex(I)}$. Les courbes se coupent au point d'abscisse $${r}$.`
}));
};
const trinome = () => {
const a = tier === 2 ? pick([1, -1]) : pick([1, -1, 2, -2]), r = rnd(-5, 2), s = r + rnd(2, 6), d = [a, -a * (r + s), a * r * s];
let g; do { g = tier === 2 ? [0, rnd(-5, 5, [0]), rnd(-6, 6)] : [rnd(-3, 3, [0]), rnd(-5, 5), rnd(-6, 6)]; } while (g[0] + a === 0);
const f = plus(g, d), dehors = (a > 0) === dessus, I = dehors ? [['-∞', r], [s, INF]] : [[r, s]];
return exo(Object.assign({}, commun, {
statement: pose(f, tier === 2 ? g.slice(1) : g), answer: brut(I), hint2: 'La différence est un trinôme du second degré : cherche ses racines, puis applique la règle du signe.',
solution: `$f(x) - g(x) = ${G.formatPoly(d)} = ${produit(a, r, s)}$ : ce trinôme a pour racines $${r}$ et $${s}$.\n\nLe coefficient de $x^2$ est ${a > 0 ? 'strictement positif' : 'strictement négatif'} : la différence est ${a > 0 ? 'strictement négative' : 'strictement positive'} entre les racines et ${a > 0 ? 'strictement positive' : 'strictement négative'} à l'extérieur.\n\nLa courbe $\\mathcal{C}_f$ est strictement ${mot} de $\\mathcal{C}_g$ lorsque la différence est ${nature}, c'est-à-dire sur $${tex(I)}$.`
}));
};
const cubique = () => {
const p = rnd(-4, 3, [0]), q = rnd(p + 1, 5, [0]), d = [1, -(p + q), p * q, 0], g = [rnd(-2, 2), rnd(-4, 4), rnd(-5, 5)], f = plus(g, d), [a, b, c] = [0, p, q].sort((x, y) => x - y);
const I = dessus ? [[a, b], [c, INF]] : [['-∞', a], [b, c]], P = [[a, b], [c, INF]], N = [['-∞', a], [b, c]];
return exo(Object.assign({}, commun, {
statement: pose(f, G.formatPoly(g) === '0' ? [0] : g), answer: brut(I), hint2: 'Dans la différence, $x$ est en facteur. Factorise, puis dresse un tableau de signes.',
solution: `$f(x) - g(x) = ${G.formatPoly(d)} = x(${G.formatPoly(d.slice(0, 3))})$.\n\nLe trinôme $${G.formatPoly(d.slice(0, 3))}$ a pour racines $${p}$ et $${q}$ : la différence est égale à $x${facteur(p)}${facteur(q)}$.\n\nUn tableau de signes montre qu'elle est strictement négative sur $${tex(N)}$ et strictement positive sur $${tex(P)}$.\n\nLa courbe $\\mathcal{C}_f$ est donc strictement ${mot} de $\\mathcal{C}_g$ sur $${tex(I)}$.`
}));
};
const tangente = () => {
const a = pick([-2, -1, 1, 2]), s = rnd(-4, 4, [a]), b = -s - 2 * a, c = rnd(-4, 4), e = rnd(-5, 5), f = [1, b, c, e], F = (x) => x ** 3 + b * x * x + c * x + e, m = 3 * a * a + 2 * b * a + c, t = [m, F(a) - m * a];
const d = plus(f, t.map((x) => -x)), I = dessus ? (s < a ? [[s, a], [a, INF]] : [[s, INF]]) : (s < a ? [['-∞', s]] : [['-∞', a], [a, s]]);
return exo({
title: 'Position relative d\'une courbe et d\'une tangente', skill: 'Étudier la position d\'une courbe par rapport à une tangente', answerType: 'intervalle',
statement: `On considère la fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = ${G.formatPoly(f)}$, et la tangente $\\mathcal{T}$ à la courbe $\\mathcal{C}_f$ au point d'abscisse $${a}$. Sur quel ensemble la courbe $\\mathcal{C}_f$ est-elle strictement ${mot} de $\\mathcal{T}$ ?${CONSIGNE}`, answer: brut(I),
hint1: 'Détermine l\'équation réduite de la tangente, puis étudie le signe de la différence entre $f(x)$ et l\'expression obtenue.', hint2: `La différence s'annule en $${a}$, et même deux fois : elle se factorise par $${facteur(a)}^2$.`,
solution: `$f'(x) = ${G.formatPoly([3, 2 * b, c])}$, donc $f'(${a}) = ${m}$. De plus, $f(${a}) = ${F(a)}$.\n\nLa tangente a pour équation $y = ${G.formatPoly(t)}$.\n\nLa différence est $d(x) = f(x) - (${G.formatPoly(t)}) = ${G.formatPoly(d)} = ${facteur(a)}^2${facteur(s)}$ (on le vérifie en développant).\n\nOn a $${facteur(a)}^2 > 0$ pour $x \\neq ${a}$, donc $d(x)$ est du signe de $${G.formatPoly([1, -s])}$ et s'annule en $${a}$ et en $${s}$.\n\nLa courbe $\\mathcal{C}_f$ est strictement ${mot} de $\\mathcal{T}$ sur $${tex(I)}$.`
});
};
return tire(tier, { 1: [affine], 2: [trinome], 3: [trinome, cubique], 4: [tangente] });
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
const txt = G.atelier.txt;
const fr = G.atelier.fr;
const par = G.atelier.par;
const plus = G.atelier.plus;
const poly = G.atelier.poly;
const rep = G.atelier.rep;
const repPoly = G.atelier.repPoly;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const tableau = G.atelier.tableau;
const C = G.atelierFigures.C;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const rect = G.atelierFigures.rect;
const fig = G.atelierFigures.fig;
const repere = G.atelierFigures.repere;
const signes = G.atelierTableaux.signes;
const variations = G.atelierTableaux.variations;
const ENT = '\n\n*Écrire un entier ou une fraction irréductible, par exemple 5/7.*';
const lire = (s) => {
const c = [0, 0, 0, 0, 0, 0, 0, 0, 0];
for (const m of String(s).replace(/\s/g, '').matchAll(/([+-]?)(\d*)(x?)(?:\^\{?(\d)\}?)?/g)) if (m[2] || m[3]) c[m[3] ? +(m[4] || 1) : 0] += (m[1] === '-' ? -1 : 1) * (m[2] === '' ? 1 : +m[2]);
return c;
};
const val = (c, x) => c.reduce((s, k, i) => s + k * x ** i, 0);
const der = (c) => c.slice(1).map((k, i) => k * (i + 1));
const pareil = (a, b) => a.every((k, i) => k === (b[i] || 0));
const uniques = (l, j) => {
const plat = (t) => (typeof t === 'string' ? t.replace(/[$\s]/g, '') : t), vus = new Set();
const juste = plat(String(j));
return l.map(({ a, m }) => ({ a: [].concat(a).filter((t) => !vus.has(plat(t)) && vus.add(plat(t)) && !(/[[\]]/.test(t) && plat(t) === juste)), m })).filter((x) => x.a.length);
};
const ESSAI = 'Contrôle avec un nombre de cet ensemble : calcule son image par chacune des deux expressions, puis compare.';
const SENS = 'Calcule $f\'(x)$ pour un nombre de cet intervalle : son signe est-il celui que tu attends ?';
const fautes = (q, o) => {
const s = q.statement, X = (n, d = 1) => o.fraction(n, d), P = (c) => { const d = c.slice().reverse(), i = d.findIndex((k) => k); return i < 0 ? '0' : o.polynome(d.slice(i)); };
const lu = (re) => (s.match(re) || []).slice(1), ent = (re) => lu(re).map(Number);
const F = lire((s.match(/f\(x\) = ([^$]*)\$/) || ['', ''])[1]), f = (x) => val(F, x), df = (x) => val(der(F), x);
const choix = (dire) => (q.options || []).filter((t, i) => i !== q.correctIndex).map((t) => ({ a: t, m: dire(t.replace(/\$/g, '')) }));
const bon = q.options ? q.options[q.correctIndex] : String(q.answer), nombres = (t) => (String(t).replace(/−/g, '-').match(/-?\d+/g) || []).map(Number);
const pts = () => [...(s.match(/aria-label="([^"]*)"/) || ['', ''])[1].replace(/−/g, '-').matchAll(/\((-?\d+) ; (-?\d+)\)/g)].map((m) => [+m[1], +m[2]]);
const facteurs = () => lu(/f\(x\) = \(([^)]*)\)\(([^)]*)\)/).map(lire);
switch (q.title) {
case 'Dérivée d\'une fonction polynôme': {
const D = der(F), garde = [D[0] + F[0], ...D.slice(1)], haut = F.map((k, i) => (i ? k * i : 0)), bas = F.slice(1), x1 = [0, D[0] + D[1], ...D.slice(2)];
const M = [[garde, 'Tu as gardé le nombre ajouté à la fin. C\'est une constante : sa dérivée est $0$.'], [haut, 'Tu as multiplié chaque terme par son exposant. Il faut aussi diminuer cet exposant de $1$.'],
[bas, 'Tu as diminué les exposants, sans multiplier par eux : $(x^n)\' = nx^{n-1}$.'], [x1, 'La dérivée de $kx$ est le nombre $k$ : il ne reste pas de $x$ dans ce terme.'], [[0, ...D.slice(1)], 'Il manque la dérivée du terme en $x$ : celle de $kx$ est $k$.']];
return M.filter(([c]) => !pareil(c, D) && c.some((k) => k)).map(([c, m]) => ({ a: P(c), m })).concat(choix((t) => {
const c = lire(t.replace(/^.*?= /, '')), k = M.find(([w]) => pareil(w, c));
return k ? k[1] : 'Reprends terme par terme : on multiplie par l\'exposant, puis on diminue l\'exposant de $1$. Surveille aussi les signes.';
}));
}
case 'Position relative de deux courbes': case 'Position relative d\'une courbe et d\'une tangente': {
const n = nombres(q.answer.replace(/∞/g, '')), [u, v] = n, I = (...l) => l.map(([a, b]) => `]${a};${b}[`).join('∪'), inf = '-∞', sup = '+∞';
if (/tangente/.test(q.title)) {
const [a] = ent(/abscisse \$(-?\d+)\$/), r = n.find((x) => x !== a);
return [
{ a: [r < a ? I([r, sup]) : I([inf, r])], m: `Pour $x = ${a}$, la courbe et la tangente se touchent : la courbe n'est pas **strictement** d'un côté en ce point.` },
{ a: [I([inf, r]), I([r, sup]), I([inf, a], [a, r]), I([r, a], [a, sup])], m: ESSAI }, { a: [I([inf, a]), I([a, sup])], m: `La différence s'annule en $${a}$ sans changer de signe : elle est multipliée par un carré. Cherche son autre racine.` }
];
}
if (n.length === 1) return [{ a: [I([inf, u]), I([u, sup])], m: ESSAI }, { a: [I([inf, -u]), I([-u, sup])], m: 'Reprends la résolution : pour ta borne, les deux courbes ont-elles la même ordonnée ?' }, { a: [`[${u};+∞[`, `]-∞;${u}]`], m: 'Regarde le crochet : pour cette borne, les deux courbes se coupent. L\'énoncé dit « strictement ».' }];
if (n.length === 2) {
const D = lire(lu(/f\(x\) = ([^$]*)\$/)[0]).map((k, i) => k - lire(lu(/g\(x\) = ([^$]*)\$/)[0])[i]);
if (!D[3]) return [{ a: [I([u, v]), I([inf, u], [v, sup])], m: ESSAI }, { a: [I([-v, -u]), I([inf, -v], [-u, sup])], m: 'Vérifie les racines : remplace $x$ par tes bornes dans $f(x) - g(x)$. Trouves-tu $0$ ?' }, { a: [I([inf, u]), I([inf, v]), I([u, sup]), I([v, sup])], m: 'Une seule borne ne convient pas : la différence change de signe à chacune de ses deux racines.' }];
}
const [a, b, c] = n.slice().sort((x, y) => x - y);
return [{ a: [I([a, b], [c, sup]), I([inf, a], [b, c])], m: ESSAI }, { a: [I([inf, a], [c, sup]), I([a, c]), I([b, c]), I([a, b])], m: 'La différence a **trois** racines, car on peut mettre $x$ en facteur. Dresse son tableau de signes avec les trois.' }];
}
case 'Variations lues sur la courbe d\'une fonction': case 'Variations de $f$ lues sur la courbe de $f\'$': {
const der2 = /courbe de/.test(q.title) && /'/.test(q.title), mots = (t) => (t.match(/(dé)?croissante/g) || []).length;
return choix((t) => {
if (der2) return mots(t) === 2 ? 'Tu as décrit la courbe de $f\'$, qui change de sens à son sommet. Pour $f$, regarde quand cette courbe est au-dessus ou en dessous de l\'axe des abscisses.' : 'Reprends le lien : là où $f\'(x)$ est positive, que fait $f$ ? Lis d\'abord le signe de $f\'(x)$ à gauche du graphique.';
return mots(t) === 2 ? 'Suis la courbe jusqu\'au bout : combien de fois change-t-elle de sens ? Chaque changement donne une borne.' : 'Suis la courbe de la gauche vers la droite : au début, monte-t-elle ou descend-elle ?';
});
}
case 'Nombre dérivé d\'une fonction de référence': {
const [e, t] = lu(/f\(x\) = ([^$]*)\$\. Calculer \$f'\((-?\d+)\)/), a = Number(t), r = Math.round(Math.sqrt(Math.abs(a))), IMG = `C'est $f(${a})$. On demande $f'(${a})$ : dérive d'abord, remplace ensuite.`, EXP = 'Il manque une étape : $(x^n)\' = nx^{n-1}$. On multiplie par l\'exposant **et** on le diminue de $1$.';
if (/sqrt/.test(e)) return [{ a: X(1, r), m: 'Il manque le facteur $2$ : le dénominateur est $2\\sqrt{x}$.' }, { a: X(r), m: IMG }, { a: X(1, 2 * a), m: 'Au dénominateur, c\'est $2\\sqrt{x}$, et non $2x$ : calcule la racine carrée.' }, { a: X(2 * r), m: 'C\'est $2\\sqrt{x}$. Dans la formule, ce nombre est au dénominateur.' }];
if (/frac/.test(e)) return [{ a: X(1, a * a), m: 'La dérivée de $\\dfrac{1}{x}$ porte un signe $-$ : la fonction inverse est décroissante sur chacun de ses deux intervalles.' }, { a: X(1, a), m: IMG }, { a: X(-1, a), m: 'Au dénominateur de la dérivée, $x$ est au carré.' }];
const n = +e.slice(-1);
return [{ a: String(a ** n), m: IMG }, { a: [String(a ** (n - 1)), String(n * a ** n)], m: EXP }, { a: String(n * a), m: `Dans $f'(x) = ${n}x^${n - 1}$, n'oublie pas l'exposant.` }];
}
case 'Dérivée d\'une somme de fonctions de référence': {
const [e, t] = lu(/f\(x\) = ([^$]*)\$[^$]*(?:\$[^$]*\$)?\. Calculer \$f'\((-?\d+)\)/), x = Number(t), IMG = { m: `C'est $f(${x})$, et non $f'(${x})$ : dérive d'abord, remplace $x$ ensuite.` };
if (/sqrt/.test(e)) {
const [, u, v] = e.match(/^(-?\d*)\\sqrt\{x\} (.*)x$/), a = u === '' ? 1 : u === '-' ? -1 : +u, w = v.replace(' ', ''), b = w === '+' ? 1 : w === '-' ? -1 : +w, r = Math.sqrt(x);
return [{ a: X(a * r + b * x), ...IMG }, { a: X(a + b * r, r), m: 'La dérivée de $\\sqrt{x}$ est $\\dfrac{1}{2\\sqrt{x}}$ : il manque le facteur $2$ au dénominateur.' }, { a: X(1 + 2 * b * r, 2 * r), m: 'Le nombre qui multiplie $\\sqrt{x}$ multiplie aussi sa dérivée.' }, { a: X(a, 2 * r), m: 'Il manque la dérivée du terme en $x$ : celle de $kx$ est $k$.' }];
}
if (/frac/.test(e)) {
const [, u, g, d] = e.match(/^(-?\d*)x\^2 ([+-]) \\frac\{(\d+)\}/), a = u === '' ? 1 : u === '-' ? -1 : +u, b = +(g + d);
return [{ a: X(2 * a * x ** 3 + b, x * x), m: 'Vérifie le signe : la dérivée de $\\dfrac{1}{x}$ est $-\\dfrac{1}{x^2}$.' }, { a: X(a * x ** 3 + b, x), ...IMG }, { a: X(a * x ** 3 - b, x * x), m: 'La dérivée de $x^2$ est $2x$ : il manque ce facteur $2$.' }, { a: X(2 * a * x), m: 'Il manque la dérivée du second terme, celui en $\\dfrac{1}{x}$.' }];
}
const [b, , a] = F.slice(1);
return [{ a: X(f(x)), ...IMG }, { a: X(3 * a * x * x + b * x), m: 'La dérivée de $kx$ est le nombre $k$ : il ne reste pas de $x$ dans ce terme.' }, { a: X(a * x * x + b), m: 'La dérivée de $x^3$ est $3x^2$ : il manque ce facteur $3$.' }, { a: X(3 * a * x * x), m: 'Il manque la dérivée du terme en $x$ : celle de $kx$ est $k$.' }];
}
case 'Dérivée d\'un quotient': case 'Dérivée de l\'inverse d\'une fonction': {
const inv = /inverse/.test(q.title), [g, h, k] = lu(/f\(x\) = (-?)\\frac\{([^}]*)\}\{([^}]*)\}/), u = lire(h).map((z) => (g ? -z : z)), v = lire(k), [b, a] = u, [d, c] = v, K = b;
const M = inv ? [[K * c, 'Vérifie le signe : la dérivée de $\\dfrac{1}{v}$ est $-\\dfrac{v\'}{v^2}$, avec un signe $-$ devant.'], [K, 'Il manque $v\'(x)$ au numérateur : la dérivée de $\\dfrac{1}{v}$ est $-\\dfrac{v\'}{v^2}$.'], [-c, 'Le nombre placé au numérateur de $f(x)$ multiplie aussi la dérivée.'], [-K, 'Il manque $v\'(x)$ au numérateur : la dérivée de $\\dfrac{1}{v}$ est $-\\dfrac{v\'}{v^2}$.']]
: [[b * c - a * d, 'Vérifie l\'ordre des termes : le numérateur est $u\'v - uv\'$, et non $uv\' - u\'v$.'], [a * d + b * c, 'Le signe $-$ porte sur tout le produit $uv\'$ : garde $u(x)$ entre parenthèses avant de développer.'], [a * d, 'Il manque une partie de $uv\'$ : dans la parenthèse $u(x)$, le nombre seul compte aussi.'], [a * c, 'C\'est $u\'v\'$. Pour un quotient, le numérateur de la dérivée est $u\'v - uv\'$.'], [a, 'C\'est seulement $u\'(x)$. Le numérateur de la dérivée est $u\'v - uv\'$.']];
return M.map(([n, m]) => ({ a: String(n), m })).concat(choix((t) => {
const [, z, num, den] = t.match(/(-?)(?:\\frac\{([^}]*)\}\{(.*)\})?$/) || [], n = num && !/x/.test(num) ? Number(z + num) : NaN, m = M.find(([w]) => w === n);
if (num === undefined || !/\^2$/.test(den)) return 'Le dénominateur de $f(x)$ est élevé au carré dans la dérivée.';
if (Number.isNaN(n)) return 'Au numérateur, tu as gardé $u(x)$. Il faut calculer $u\'v - uv\'$.';
return m ? m[1] : 'Écris $u$, $v$, $u\'$ et $v\'$ sur une ligne, puis remplace dans la formule, sans sauter d\'étape.';
}));
}
case 'Lire les solutions de $f\'(x) = 0$ sur une courbe': {
const [[p, y], [r, z]] = pts();
return [{ a: `(${p};${y})`, m: 'Ce sont les coordonnées d\'un seul point. On demande les abscisses des **deux** points où la tangente est horizontale.' }, { a: `(${r};${z})`, m: 'Ce sont les coordonnées d\'un seul point. On demande les abscisses des **deux** points où la tangente est horizontale.' }, { a: [`(${y};${z})`, `(${z};${y})`], m: 'Tu as lu les ordonnées des points où la courbe change de sens. Les solutions sont des valeurs de $x$, donc des **abscisses**.' }];
}
case 'Dérivée d\'un produit avec la racine carrée': case 'Dérivée d\'un produit': {
const rac = s.match(/= \(([^)]*)\)\\sqrt\{x\}/);
if (rac) {
const [b, a] = lire(rac[1]), UV = 'Tu as multiplié les deux dérivées. Or $(uv)\' = u\'v + uv\'$ : il y a deux termes.';
return [{ a: `(0;${a})`, m: UV }, { a: `(${a};${b})`, m: 'C\'est seulement le terme $uv\'$. Il faut ajouter $u\'v$, écrit avec le même dénominateur $2\\sqrt{x}$.' }, { a: `(${2 * a};0)`, m: 'C\'est seulement le terme $u\'v$. Il faut ajouter $uv\'$.' }, { a: `(${2 * a};${b})`, m: 'Le premier terme donne $2 \\times u\' \\times x$, mais $uv\'$ apporte aussi un terme en $x$ : additionne les deux.' }]
.concat(choix((t) => (/\+ \\frac/.test(t) ? 'Dans le second terme, $v\'$ est multiplié par $u(x)$ : il manque ce facteur.' : new RegExp(`frac\\{${a === 1 ? '(1|x)' : a === -1 ? '-(1|x)' : a}\\}`).test(t) ? UV : /x\}$/.test(t) && !/frac/.test(t) ? 'C\'est seulement le terme $u\'v$. Il faut ajouter $uv\'$.' : 'Reprends la réduction au même dénominateur : $\\sqrt{x} \\times 2\\sqrt{x} = 2x$. Additionne ensuite les termes en $x$, puis surveille les signes.')));
}
const [[b, a], [d, c]] = facteurs(), M = [[[a * c], 'Tu as multiplié les deux dérivées. Or $(uv)\' = u\'v + uv\'$ : il y a deux termes.'], [[a * d - b * c], 'Les deux termes s\'ajoutent dans un produit : $u\'v + uv\'$. Le signe $-$ appartient à la formule du quotient.'], [[a * d + b * c, a * c], 'Chacun des deux termes $u\'v$ et $uv\'$ apporte un terme en $x$ : additionne-les.'], [[a * d - b * c, 2 * a * c], 'Le terme en $x$ est juste. Reprends le nombre seul : les deux termes $u\'v$ et $uv\'$ s\'**ajoutent**.'], [[b * d, a * d + b * c, a * c], 'Tu as développé $f(x)$. Il reste à dériver l\'expression obtenue.'], [[a * d, a * c], 'C\'est seulement $u\'v$. Il manque le terme $uv\'$.'], [[b * c, a * c], 'C\'est seulement $uv\'$. Il manque le terme $u\'v$.']];
return M.map(([z, m]) => ({ a: P(z.concat(0, 0)), m })).concat(choix((t) => { const z = lire(t.replace(/^.*?= /, '')), m = M.find(([w]) => pareil(z, w)); return m ? m[1] : 'Le terme en $x$ est juste. Reprends le nombre seul : additionne ceux que donnent $u\'v$ et $uv\'$.'; }));
}
case 'Dérivée de $x^n$ avec $n$ entier négatif': {
const [z, a0, , n0] = lu(/f\(x\) = (-?)\\dfrac\{(\d+)\}\{x(\^\{?(\d)\}?)?\}/), a = Number(z + a0), n = Number(n0 || 1);
return [
...(n > 1 ? [{ a: `(${-n * a};${n - 1})`, m: 'L\'exposant de $x$ diminue de $1$ : il est négatif, donc il s\'éloigne de $0$. Que devient alors le dénominateur ?' }, { a: `(${a};${n + 1})`, m: 'Le dénominateur est juste. On multiplie aussi par l\'exposant de $x$, qui est négatif.' }] : []),
{ a: `(${n * a};${n + 1})`, m: 'Le dénominateur est juste. L\'exposant de $x$ est négatif : il change le signe du coefficient.' }, { a: `(${-n * a};${n})`, m: 'Tu as multiplié par l\'exposant. Il faut aussi le diminuer de $1$.' }, { a: `(${a};${n})`, m: 'Ce sont les nombres de $f(x)$. On demande ceux de $f\'(x)$.' }
];
}
case 'Corriger l\'erreur : dérivée d\'un produit': {
const [[b, a], [d, c]] = facteurs(), m = (t) => ({ m: t });
return [{ a: P(lire(lu(/Ligne 4\*\* : \$f'\(x\) = ([^$]*)\$/)[0])), ...m('C\'est le résultat du travail proposé, qui contient une erreur. Contrôle ses lignes une par une.') }, { a: String(a * c), ...m('Tu as multiplié les deux dérivées. Or le produit des dérivées n\'est pas la dérivée du produit : il y a deux termes.') }, { a: P([a * d + b * c, a * c]), ...m('Chacun des deux termes $u\'v$ et $uv\'$ apporte un terme en $x$ : additionne-les.') }, { a: P([a * d - b * c, 2 * a * c]), ...m('Le terme en $x$ est juste. Reprends le nombre seul : les deux termes $u\'v$ et $uv\'$ s\'ajoutent.') }, { a: P([a * d, a * c]), ...m('C\'est seulement $u\'v$. Il manque le terme $uv\'$.') }, { a: P([b * c, a * c]), ...m('C\'est seulement $uv\'$. Il manque le terme $u\'v$.') }, { a: P([b * d, a * d + b * c, a * c]), ...m('Tu as développé $f(x)$. Il reste à dériver l\'expression obtenue.') }];
}
case 'Trouver l\'erreur : dérivée d\'un produit':
return ['1', '2', '4', '3'].filter((t) => t !== q.answer).map((t) => ({ a: t, m: 'Reprends le travail depuis le début, une ligne à la fois : cette ligne découle-t-elle bien de $f(x)$ et des formules du cours ?' }));
case 'Nombre dérivé d\'un produit': {
const [e, g, x0] = lu(/f\(x\) = \(([^)]*)\)\(([^)]*)\)\$\. Calculer \$f'\((-?\d+)\)/), u = lire(e), v = lire(g), x = Number(x0), [A, B, a, b] = [val(u, x), val(v, x), val(der(u), x), val(der(v), x)];
return [{ a: X(a * b), m: 'Tu as multiplié les deux dérivées. Or $(uv)\' = u\'v + uv\'$ : il y a deux termes.' }, { a: X(A * B), m: `C'est $f(${x})$, une valeur de $f$. On demande $f'(${x})$.` }, { a: X(a * B), m: 'C\'est seulement le terme $u\'v$. Il faut ajouter $uv\'$.' }, { a: X(A * b), m: 'C\'est seulement le terme $uv\'$. Il faut ajouter $u\'v$.' }, { a: X(a * B - A * b), m: 'Dans un produit, les deux termes s\'ajoutent : $u\'v + uv\'$. Le signe $-$ appartient à la formule du quotient.' }];
}
case 'Variations d\'une fonction polynôme de degré 3': {
const [r, t] = nombres(bon.replace(/\\infty|∞/g, '')), dire = (l) => (l.length === 2 && l.includes(r) && l.includes(t) ? SENS : l.length === 2 ? 'Vérifie les racines : remplace $x$ par tes bornes dans $f\'(x)$. Trouves-tu $0$ ?' : 'Une seule borne ne convient pas : $f\'(x)$ change de signe à chacune de ses **deux** racines.');
return [{ a: [`]-∞;${r}]∪[${t};+∞[`], m: SENS }, { a: [`[${-t};${-r}]`], m: 'Vérifie les racines : remplace $x$ par tes bornes dans $f\'(x)$. Trouves-tu $0$ ?' }, { a: [`[${f(r)};${f(t)}]`, `[${f(t)};${f(r)}]`], m: 'Ces bornes sont des images. Un intervalle de variation se donne avec des valeurs de $x$.' }, { a: [`]-∞;${r}]`, `[${t};+∞[`, `]-∞;${t}]`, `[${r};+∞[`], m: 'Une seule borne ne convient pas : $f\'(x)$ change de signe à chacune de ses **deux** racines.' }]
.concat(choix((c) => dire(nombres(c.replace(/\\infty/g, '')))));
}
case 'Signe de la dérivée lu sur la courbe de $f$': {
const [[p, y], [r, z]] = pts(), [xa, xb] = ent(/dérivable sur \$\[(-?\d+) ; (-?\d+)\]/), large = /ge|le/.test(lu(/f'\(x\) (\S+) 0/)[0]);
const J = (a, b, c = large) => (c ? `[${a};${b}]` : `]${a};${b}[`), E = (c = large) => (c ? `[${xa};${p}]∪[${r};${xb}]` : `[${xa};${p}[∪]${r};${xb}]`), dedans = !/∪/.test(q.answer);
return [
{ a: dedans ? [E(), E(!large)] : [J(p, r), J(p, r, !large)], m: 'Le signe de $f\'(x)$ se lit dans le sens de la courbe : elle monte, ou elle descend. Suis-la sur ton ensemble, de gauche à droite.' },
{ a: dedans ? J(p, r, !large) : E(!large), m: 'Les bornes sont justes. Regarde les crochets : aux points où la tangente est horizontale, $f\'(x) = 0$. L\'inégalité accepte-t-elle $0$ ?' },
{ a: [J(Math.min(y, z), Math.max(y, z)), J(Math.min(y, z), Math.max(y, z), !large)], m: 'Tu as lu des ordonnées. L\'ensemble cherché est formé de valeurs de $x$, donc d\'abscisses.' }
];
}
case 'Parité d\'une fonction': {
const essai = (e) => (/sqrt/.test(s) ? 1 : [1, 2, 3].find((z) => f(z) !== e * f(-z)));
return choix((t) => (/et impaire/.test(t) ? 'Seule une fonction nulle partout peut avoir ces deux propriétés à la fois. Est-ce que $f(x) = 0$ pour tout $x$ ?' : /^Ni/.test(t) ? 'Calcule $f(-x)$ en entier, avec $(-x)^2 = x^2$ et $(-x)^3 = -x^3$. Compare ensuite avec $f(x)$, puis avec $-f(x)$.' : t === 'Paire' ? `Compare $f(${essai(1)})$ et $f(${-essai(1)})$ : ces deux nombres sont-ils égaux ?` : `Compare $f(${essai(-1)})$ et $f(${-essai(-1)})$ : ces deux nombres sont-ils opposés ?`));
}
case 'Variations d\'une fonction polynôme du second degré': {
const [al] = nombres(bon.replace(/\\infty|∞/g, '')), VR = 'Vérifie la borne : en ce nombre, trouve-t-on $f\'(x) = 0$ ?';
return [{ a: [`]-∞;${al}]`, `[${al};+∞[`], m: SENS }, { a: [`]-∞;${-al}]`, `[${-al};+∞[`, `]-∞;${2 * al}]`, `[${2 * al};+∞[`], m: VR }, { a: [`]-∞;${f(al)}]`, `[${f(al)};+∞[`], m: 'Cette borne est une image, celle du sommet. Un intervalle de variation se donne avec des valeurs de $x$.' }].concat(choix((t) => (nombres(t.replace(/\\infty/g, ''))[0] === al ? SENS : VR)));
}
case 'Extremum local d\'une fonction polynôme': {
const x = q.options ? nombres(bon)[1] : nombres(bon)[0], y = f(x), z = -F[2] * 2 / (3 * F[3]) - x, w = Math.round(z), max = /maximum/.test(s);
const SG = `En ce nombre, $f'$ s'annule. Regarde son signe juste avant et juste après : est-ce bien un ${max ? 'maximum' : 'minimum'} ?`, IM = 'L\'abscisse est juste. Reprends le calcul de l\'image dans $f(x)$, terme par terme.';
return [{ a: `(${w};${f(w)})`, m: SG }, { a: `(${x};0)`, m: 'L\'abscisse est juste. Le second nombre est $f(x)$, et non $f\'(x)$ : remplace dans l\'expression de $f$.' }, { a: `(${y};${x})`, m: 'Tu as échangé les deux nombres : l\'abscisse d\'abord, la valeur de $f$ ensuite.' }, ...(x ? [{ a: `(${-x};${f(-x)})`, m: 'Vérifie les racines de $f\'(x)$ : en ce nombre, trouves-tu $0$ ?' }] : [])]
.concat(choix((t) => { const [b, a] = nombres(t); return a === w && b === f(w) ? SG : a === x ? IM : a === y && b === x ? 'Les deux nombres sont échangés : l\'extremum est une valeur de $f$, il est atteint en une valeur de $x$.' : 'Vérifie les racines de $f\'(x)$ : en ce nombre, trouves-tu $0$ ?'; }));
}
case 'Démontrer une inégalité par l\'étude des variations': {
const a = Math.round(Math.sqrt(-F[1] / (3 * F[3])));
return [{ a: String(a), m: 'C\'est la valeur de $x$ où $f$ atteint son minimum. On demande ce minimum : calcule son image par $f$.' }, { a: String(F[0]), m: 'C\'est $f(0)$. La fonction commence par décroître : elle prend ensuite des valeurs plus petites.' }, { a: String(f(a) - F[0]), m: 'Le nombre seul de $f(x)$ compte aussi dans le calcul de l\'image.' }, { a: String(f(-a)), m: 'Ce nombre est atteint pour une valeur négative de $x$. Ici, on étudie seulement $x \\ge 0$.' }];
}
case 'Optimisation sur $]0 ; +\\infty[$': {
const [u, b] = lu(/f\(x\) = (\d*)x \+ \\frac\{(\d+)\}/).map((t) => Number(t || 1)), t = Math.round(Math.sqrt(b / u));
const DER = 'L\'abscisse est juste. Pour la valeur, additionne les **deux** termes de $f(x)$.', UN = 'C\'est la valeur en $1$. Résous $f\'(x) = 0$ : le minimum est-il atteint en ce nombre ?', CA = 'Tu as trouvé $x^2$ : il reste à prendre sa racine carrée positive.';
return [...(t > 1 ? [{ a: [`(${t * t};${u * t * t + b / (t * t)})`, `(${t * t};${2 * u * t})`].map(String).filter((c) => !/\./.test(c)), m: CA }] : []), { a: `(${t};${u * t})`, m: DER }, { a: `(${t};0)`, m: 'L\'abscisse est juste. Le second nombre est $f(x)$, et non $f\'(x)$.' }, ...(t > 1 ? [{ a: `(1;${u + b})`, m: UN }] : [])]
.concat(choix((c) => { const [m, x] = nombres(c); return x === t ? DER : x === t * t && m === 2 * u * t ? CA : UN; }));
}
case 'Tableau de variations et extremum':
return [{ a: /^5/, m: 'En $2$, $f\'$ passe de $-$ à $+$ : quel type d\'extremum est-ce ?' }, { a: /^10/, m: 'C\'est une valeur au bord. L\'intervalle est ouvert : $3$ n\'en fait pas partie, et $f\'(3)$ n\'est pas nul.' }, { a: /^1/, m: 'C\'est une valeur au bord. L\'intervalle est ouvert : $0$ n\'en fait pas partie, et $f\'(0)$ n\'est pas nul.' }];
case 'Problème d\'optimisation':
return [{ a: /^100/, m: 'C\'est l\'aire d\'un carré de périmètre $40$ m. Ici, le mur remplace un côté : le grillage n\'en couvre que trois.' }, { a: /^400/, m: 'Avec un côté $x$ perpendiculaire au mur, l\'autre mesure $40 - 2x$. Un rectangle de cette aire est-il possible ?' }, { a: /^150/, m: 'Cette aire est possible, mais on peut faire mieux. Écris l\'aire avec une seule variable, puis étudie ses variations.' }];
case 'Dérivée nulle et extremum : un contre-exemple':
return [{ a: /tout point où/, m: 'La réciproque est fausse : à un extremum, la dérivée est nulle, mais elle peut s\'annuler sans extremum. Regarde son signe autour de $0$.' }, { a: /est un minimum/, m: 'Calcule $f(-1)$ et compare avec $f(0)$ : $f(0)$ est-il vraiment la plus petite valeur ?' }, { a: /n'est pas dérivable/, m: '$x \\mapsto x^3$ est dérivable pour tout réel $x$, de dérivée $3x^2$. L\'erreur est ailleurs.' }];
default: return [];
}
};
const lin = (r) => (r === 0 ? 'x' : `(x ${plus(-r)})`), co = (k) => (k === 1 ? '' : k === -1 ? '-' : String(k));
const SIGNES = ['++-+', '+--+', '+-++', '--+-', '-++-', '-+--'];
const cm = (x) => `${txt(x)} cm`;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_1A3(q, o) { return uniques(fautes(q, o), q.answer); },
familles_1A3() {
return {
1: [
() => {
const S = pick(SIGNES), [a, b, c] = cherche(() => [rnd(-7, 0), rnd(-3, 4), rnd(1, 8)], ([u, v, w]) => v - u > 1 && w - v > 1), Z = [a, b, c], quoi = pick(['max', 'min', 'rien']);
const sorte = (i) => (S[i] === S[i + 1] ? 'rien' : S[i] === '+' ? 'max' : 'min'), k = Z.findIndex((_, i) => sorte(i) === quoi), mot = { max: 'un maximum local', min: 'un minimum local' }[quoi];
const passe = (i) => (S[i] === S[i + 1] ? `garde le signe $${S[i]}$` : `passe de $${S[i]}$ à $${S[i + 1]}$`);
return exo({
title: 'Extremum d\'après le signe de la dérivée', skill: 'Relier les changements de signe de la dérivée aux extremums',
statement: `Une fonction $f$ est dérivable sur $\\mathbb{R}$. Voici le signe de sa dérivée.${signes({ x: ['-∞', ...Z.map(String), '+∞'], lignes: [['f\'(x)', S[0], '0', S[1], '0', S[2], '0', S[3]]] })}${quoi === 'rien' ? 'En quelle valeur de $x$ la dérivée s\'annule-t-elle **sans** que $f$ ait un extremum local ?' : `En quelle valeur de $x$ la fonction $f$ atteint-elle ${mot} ?`}`,
answer: String(Z[k]), hint1: 'Une dérivée nulle ne suffit pas. Que doit faire $f\'$ de part et d\'autre pour qu\'il y ait un extremum ?', hint2: 'Pour chaque zéro, traduis les signes voisins : $+$ signifie que $f$ monte, $-$ qu\'elle descend.',
solution: `On regarde le signe de $f'(x)$ de chaque côté des trois zéros :\n\n${Z.map((z, i) => `• en $${z}$, $f'$ ${passe(i)} : ${{ max: 'maximum local', min: 'minimum local', rien: 'pas d\'extremum' }[sorte(i)]}`).join(' ;\n')}.\n\nLa valeur cherchée est $${Z[k]}$.`,
fautes: Z.filter((_, i) => i !== k).map((z) => ({ a: String(z), m: `Autour de $${z}$, que fait $f$ ? Traduis le signe de $f'(x)$ juste avant, puis juste après : la courbe monte-t-elle ou descend-elle ?` }))
});
},
() => {
const a = rnd(2, 6), b = rnd(1, 9), k = rnd(2, 7), S = '$(u + v)\' = u\' + v\'$', F1 = '$(uv)\' = u\'v\'$', F2 = '$\\left(\\dfrac{u}{v}\\right)\' = \\dfrac{u\'}{v\'}$', V1 = '$\\left(\\dfrac{1}{v}\\right)\' = -\\dfrac{v\'}{v^2}$';
const PF = [F1, 'Cette formule est fausse : avec $u(x) = v(x) = x$, elle donnerait $1$ pour la dérivée de $x^2$.'], QF = [F2, 'Cette formule est fausse : la dérivée d\'un quotient n\'est pas le quotient des dérivées.'];
const [e, bon, faux, dit] = pick([
() => [pick([`(${a}x + ${b})\\sqrt{x}`, `(x^2 + ${b})\\sqrt{x}`, `(x^3 - ${b})\\sqrt{x}`, `(${b} - ${a}x)\\sqrt{x}`]), '$(uv)\' = u\'v + uv\'$', [PF, ['$(uv)\' = u\'v - uv\'$', 'Dans un produit, les deux termes s\'ajoutent. Le signe $-$ appartient à une autre formule.'], [S, 'Les deux facteurs sont multipliés, et non ajoutés : $f(x)$ n\'est pas une somme.']], 'le produit de deux expressions qui dépendent de $x$'],
() => [pick([`\\dfrac{${a}x + ${b}}{x^2 + ${k}}`, `\\dfrac{x^2 + ${b}}{x + ${k}}`, `\\dfrac{\\sqrt{x}}{x + ${k}}`, `\\dfrac{x^3}{${a}x + ${k}}`]), '$\\left(\\dfrac{u}{v}\\right)\' = \\dfrac{u\'v - uv\'}{v^2}$', [QF, [V1, 'Cette formule sert quand le numérateur est $1$. Ici, il dépend de $x$.'], ['$\\left(\\dfrac{u}{v}\\right)\' = \\dfrac{uv\' - u\'v}{v^2}$', 'Vérifie l\'ordre des termes avec $u(x) = x$ et $v(x) = 1$ : trouve-t-on la dérivée de $x$ ?']], 'le quotient de deux expressions qui dépendent de $x$'],
() => [pick([`x^2 + \\sqrt{x}`, `x^3 - \\dfrac{1}{x}`, `\\sqrt{x} + x^${rnd(4, 7)}`, `\\dfrac{1}{x} + x^${rnd(2, 6)}`]), '$(u + v)\' = u\' + v\'$', [['$(uv)\' = u\'v + uv\'$', 'Cette formule est vraie, mais elle concerne un produit. Ici, quelle opération sépare les deux termes ?'], PF, ['$\\left(\\dfrac{u}{v}\\right)\' = \\dfrac{u\'v - uv\'}{v^2}$', 'Cette formule est vraie, mais elle concerne un quotient. Quelle est la dernière opération faite quand on calcule $f(x)$ ?']], 'une somme de fonctions usuelles'],
() => [pick([`\\dfrac{1}{x^2 + ${b}}`, `\\dfrac{1}{${a}x + ${b}}`, `\\dfrac{1}{x^2 + ${a}x + ${b + 9}}`, `\\dfrac{1}{x^3 + ${b}}`]), V1, [['$\\left(\\dfrac{1}{v}\\right)\' = \\dfrac{1}{v\'}$', 'Cette formule est fausse : avec $v(x) = x$, elle donnerait $1$ pour la dérivée de $\\dfrac{1}{x}$.'], ['$\\left(\\dfrac{1}{v}\\right)\' = -\\dfrac{1}{v^2}$', 'Essaie cette formule avec $v(x) = 2x$, donc avec $\\dfrac{1}{2} \\times \\dfrac{1}{x}$ : le résultat est-il juste ?'], [S, 'La somme est au dénominateur : on ne dérive pas la fraction terme par terme.']], 'l\'inverse d\'une expression qui dépend de $x$']
])();
return qcm({
title: 'Choisir la formule de dérivation', skill: 'Reconnaître la forme d\'une fonction avant de la dériver',
statement: `Pour $x > 0$, on pose $f(x) = ${e}$. On veut calculer $f'(x)$. Quelle formule faut-il utiliser ?`, bon, faux: melange(faux),
hint1: 'Imagine le calcul de $f(2)$ : quelle est la **dernière** opération que l\'on fait ?', hint2: 'Une formule peut être vraie sans convenir ici, ou ressembler à la bonne en étant fausse. Contrôle chacune avec $x \\times x$ ou $\\dfrac{1}{x}$.',
solution: `La fonction est ${dit}. La formule à utiliser est donc :\n\n${bon}`
});
},
() => {
const paire = Math.random() < 0.5, c = pick([3, 5]), s = pick([-1, 1]), e = paire ? rnd(-2, 2) : 0, f = (x) => s * x * (x - c) / 2 + e, a = cherche(() => rnd(1, 5), (x) => f(x) && Math.abs(f(x)) !== x), y = f(a), Y = [0, 1, 2, 3, 4, 5].map(f);
return exo({
title: 'Image par parité lue sur une courbe', skill: 'Utiliser la symétrie de la courbe d\'une fonction paire ou impaire',
statement: `La fonction $f$ est définie sur $[-5 ; 5]$ et elle est **${paire ? 'paire' : 'impaire'}**. On a tracé sa courbe seulement pour $x \\geqslant 0$.${repere({ x: [-5, 5], y: [Math.min(-1, ...Y) - 1, Math.max(1, ...Y) + 1], pasX: 1, pasY: 1, courbes: [{ f, de: 0, a: 5 }], dit: `Courbe de f entre les abscisses 0 et 5 seulement. Elle passe par ${Y.map((v, x) => `(${x} ; ${txt(v)})`).join(', ')}.` })}Combien vaut $f(${-a})$ ?`,
answer: String(paire ? y : -y), hint1: `Quel nombre de l'intervalle $[0 ; 5]$ est lié à $${-a}$ par la symétrie ?`, hint2: `Lis $f(${a})$ sur la courbe. Puis utilise la définition : que vaut $f(-x)$ pour une fonction ${paire ? 'paire' : 'impaire'} ?`,
solution: `Sur la courbe, on lit $f(${a}) = ${y}$.\n\nLa fonction est ${paire ? 'paire : $f(-x) = f(x)$' : 'impaire : $f(-x) = -f(x)$'}. Donc $f(${-a}) = ${paire ? `f(${a})` : `-f(${a})`} = ${paire ? y : -y}$.\n\nLa courbe entière est symétrique par rapport à l'${paire ? 'axe des ordonnées' : 'origine'}.`,
fautes: [{ a: String(paire ? -y : y), m: paire ? 'Tu as changé le signe de l\'image. Relis la définition d\'une fonction **paire** : que dit-elle de $f(-x)$ et de $f(x)$ ?' : `Tu as donné $f(${a})$. Relis la définition d'une fonction **impaire** : que dit-elle de $f(-x)$ et de $f(x)$ ?` }, { a: [String(a), String(-a)], m: 'C\'est une abscisse. L\'image se lit sur l\'axe des ordonnées.' }]
});
},
() => {
const veut = pick(['f', 'd']), tirage = () => {
const x = [rnd(-9, -5)]; for (let i = 0; i < 3; i++) x.push(x[i] + rnd(3, 5));
const v = [0, 0, 0, 0].map(() => rnd(-9, 9, [0])), I = [0, 1, 2].filter((i) => v[i] * v[i + 1] > 0);
if ([0, 1].some((i) => (v[i + 1] - v[i]) * (v[i + 2] - v[i + 1]) >= 0) || I.length < 2) return null;
const [i, j] = melange(I).slice(0, 2).sort((m, n) => m - n), signe = pick([-1, 1]), Q = [i, j].reduce((l, n) => { const p = x[n] + rnd(1, x[n + 1] - x[n] - 1); return l.concat([{ t: 'f', n, p, z: Math.sign(v[n]) }, { t: 'd', n, p, z: Math.sign(v[n + 1] - v[n]) }]); }, []);
return { x, v, Q, signe, B: Q.filter((c) => c.z === signe) };
};
const { x, v, Q, signe, B: [b] } = cherche(tirage, (t) => t && t.B.length === 1 && t.B[0].t === veut), mot = signe > 0 ? 'positif' : 'négatif', nom = (c) => `$f${c.t === 'd' ? '\'' : ''}(${c.p})$`;
const inter = (c) => `$[${x[c.n]} ; ${x[c.n + 1]}]$`, raison = (c) => (c.t === 'd' ? `${nom(c)} est ${c.z > 0 ? 'positif' : 'négatif'}, car $f$ est ${c.z > 0 ? 'croissante' : 'décroissante'} sur ${inter(c)}` : `${nom(c)} est ${c.z > 0 ? 'positif' : 'négatif'}, car sur ${inter(c)}, $f(x)$ reste entre $${Math.min(v[c.n], v[c.n + 1])}$ et $${Math.max(v[c.n], v[c.n + 1])}$`);
return qcm({
title: 'Signe de $f$ ou signe de $f\'$', skill: 'Distinguer le signe d\'une fonction et celui de sa dérivée',
statement: `Voici le tableau de variations d'une fonction $f$, dérivable sur $[${x[0]} ; ${x[3]}]$. Sa dérivée ne s'annule qu'en $${x[1]}$ et en $${x[2]}$.${variations({ x: x.map(String), v: v.map(String) })}Quel nombre est strictement **${mot}** ?`,
bon: nom(b), faux: melange(Q.filter((c) => c !== b).map((c) => [nom(c), c.t === 'd' ? `C'est une valeur de $f'$ : elle dépend du **sens** de $f$. Entre $${x[c.n]}$ et $${x[c.n + 1]}$, la fonction monte-t-elle ou descend-elle ?` : `C'est une valeur de $f$, donc une hauteur. Entre quels nombres du tableau $f(${c.p})$ est-il placé ?`])),
hint1: 'Le tableau donne deux informations différentes : la hauteur de la courbe et son sens. Laquelle concerne $f$ ? Laquelle concerne $f\'$ ?', hint2: 'Place chaque nombre entre deux valeurs de la première ligne, puis regarde la flèche ou les valeurs voisines.',
solution: `${Q.map((c) => `• ${raison(c)}`).join(' ;\n')}.\n\nLe seul nombre strictement ${mot} est donc ${nom(b)}.`
});
}
],
2: [
() => {
const g = pick(['uv', 'u/v', '1/v', 'uv', 'u/v']), [u, du, v, dv] = cherche(() => [rnd(-6, 6, [0]), rnd(-5, 5, [0]), rnd(-3, 5, [0, 1, -1]), rnd(-5, 5, [0])], ([p, dp, w, dw]) => {
const l = g === 'uv' ? [dp * w + p * dw, dp * dw, dp * w - p * dw, dp * w, p * dw, p * w] : g === 'u/v' ? [(dp * w - p * dw) / w / w, dp / dw, (dp * w + p * dw) / w / w, -(dp * w - p * dw) / w / w, dp * w - p * dw, p / w, (dp * w - p * dw) / w] : [-dw / w / w, dw / w / w, 1 / dw, -1 / w / w, -dw, -dw / w, 1 / w];
return l[0] && new Set(l.map((z) => Math.round(z * 1e6))).size === l.length;
}), a = rnd(-4, 6), N = du * v - u * dv, inv = g === '1/v';
const M = { uv: { e: 'u(x) \\times v(x)', n: du * v + u * dv, d: 1, f: '(uv)\' = u\'v + uv\'', c: `${du} \\times ${par(v)} + ${par(u)} \\times ${par(dv)}`, x: [[du * dv, 1, 'Tu as multiplié les deux nombres dérivés. Or $(uv)\' = u\'v + uv\'$ : il y a deux termes.'], [N, 1, 'Dans un produit, les deux termes s\'ajoutent. Le signe $-$ appartient à la formule du quotient.'], [du * v, 1, 'C\'est seulement le terme $u\'v$. Il manque $uv\'$.'], [u * dv, 1, 'C\'est seulement le terme $uv\'$. Il manque $u\'v$.'], [u * v, 1, `C'est $f(${a})$, une valeur de $f$. On demande $f'(${a})$.`]] },
'u/v': { e: '\\dfrac{u(x)}{v(x)}', n: N, d: v * v, f: '\\left(\\dfrac{u}{v}\\right)\' = \\dfrac{u\'v - uv\'}{v^2}', c: `\\dfrac{${du} \\times ${par(v)} - ${par(u)} \\times ${par(dv)}}{${par(v)}^2}`, x: [[du, dv, 'Tu as divisé les deux nombres dérivés. Or la dérivée d\'un quotient n\'est pas le quotient des dérivées.'], [N, 1, 'C\'est le numérateur de la formule. Il reste à diviser par $v^2$.'], [-N, v * v, 'Vérifie l\'ordre des termes : le numérateur est $u\'v - uv\'$, et non $uv\' - u\'v$.'], [du * v + u * dv, v * v, 'Au numérateur, on soustrait : $u\'v - uv\'$. Le signe $+$ appartient à la formule du produit.'], [N, v, 'Le dénominateur de la formule est $v^2$, et non $v$.'], [u, v, `C'est $f(${a})$, une valeur de $f$. On demande $f'(${a})$.`]] },
'1/v': { e: '\\dfrac{1}{v(x)}', n: -dv, d: v * v, f: '\\left(\\dfrac{1}{v}\\right)\' = -\\dfrac{v\'}{v^2}', c: `-\\dfrac{${dv}}{${par(v)}^2}`, x: [[dv, v * v, 'Vérifie le signe : $\\left(\\dfrac{1}{v}\\right)\' = -\\dfrac{v\'}{v^2}$.'], [1, dv, 'Tu as pris l\'inverse de $v\'$. Or la dérivée d\'un inverse n\'est pas l\'inverse de la dérivée.'], [-1, v * v, 'Il manque un facteur au numérateur : $v\'$.'], [-dv, v, 'Le dénominateur de la formule est $v^2$, et non $v$.'], [-dv, 1, 'C\'est $-v\'$, le numérateur de la formule. Il reste à diviser par $v^2$.'], [1, v, `C'est $f(${a})$, une valeur de $f$. On demande $f'(${a})$.`]] } }[g];
const T1 = [[`$u(${a})$`, String(u)], [`$u'(${a})$`, String(du)], [`$v(${a})$`, String(v)], [`$v'(${a})$`, String(dv)]].slice(inv ? 2 : 0);
return exo({
title: 'Produit, quotient ou inverse sans expression', skill: 'Appliquer une formule de dérivation en un point',
statement: `${inv ? 'Une fonction $v$ est dérivable' : 'Deux fonctions $u$ et $v$ sont dérivables'} sur $\\mathbb{R}$, et $v$ ne s'annule pas. On connaît ces valeurs :${tableau([T1.map((c) => c[0]), T1.map((c) => `$${c[1]}$`)])}On pose $f(x) = ${M.e}$. Calculer $f'(${a})$.${ENT}`,
answer: rep(M.n, M.d), hint1: 'Quelle formule convient à la forme de $f$ ? Écris-la avant de remplacer.', hint2: `$${M.f}$. Remplace chaque lettre par sa valeur en $${a}$, avec des parenthèses pour les nombres négatifs.`,
solution: `On applique $${M.f}$ en $${a}$ :\n\n$$f'(${a}) = ${M.c.replace(/\\dfrac/g, '\\frac')} = ${fr(M.n, M.d)}$$\n\nDonc $f'(${a}) = ${fr(M.n, M.d)}$.`,
fautes: M.x.map(([n, d, m]) => ({ a: rep(n, d), m }))
});
},
() => {
const v1 = Math.random() < 0.5, [a, b, c] = cherche(() => [rnd(2, 5), rnd(-6, 6, [0]), rnd(1, 9)], ([x, y, z]) => (!v1 || y * y !== z) && x * z !== Math.abs(y)), sg = pick([-1, 1]), k = v1 ? sg * c : c;
const u = v1 ? [1, 0, k] : [a, b], v = v1 ? [1, b] : [1, 0, c], N = v1 ? [1, 2 * b, -k] : [-a, -2 * b, a * c], du = v1 ? '2x' : String(a), dv = v1 ? '1' : '2x', den = `(${poly(v)})^2`;
const somme = v1 ? [3, 2 * b, k] : [3 * a, 2 * b, a * c], signe = v1 ? [1, 2 * b, k] : [-a, 2 * b, a * c], P = (l) => repPoly(l);
return exo({
title: 'Numérateur de la dérivée d\'un quotient', skill: 'Dériver un quotient avec un terme du second degré', answerType: 'developpement',
statement: `${v1 ? `Pour $x \\neq ${-b}$` : 'Pour tout réel $x$'}, on pose $$f(x) = \\frac{${poly(u)}}{${poly(v)}}$$\n\nOn écrit $f'(x) = \\dfrac{N(x)}{${den}}$. Quelle est l'expression de $N(x)$, développée et réduite ?`, answer: P(N),
hint1: 'Pose $u(x)$ et $v(x)$. Quelle est la formule du numérateur ?', hint2: `$u'(x) = ${du}$ et $v'(x) = ${dv}$. Garde $u(x)$ entre parenthèses : le signe $-$ porte sur tout le terme $uv'$.`,
solution: `On pose $u(x) = ${poly(u)}$ et $v(x) = ${poly(v)}$, donc $u'(x) = ${du}$ et $v'(x) = ${dv}$.\n\nLe numérateur est $u'v - uv'$ :\n\n$$\\begin{aligned} N(x) &= ${v1 ? `2x(${poly(v)}) - (${poly(u)})` : `${a}(${poly(v)}) - (${poly(u)}) \\times 2x`} \\\\ &= ${v1 ? `2x^2 ${plus(2 * b)}x - x^2 ${plus(-k)}` : `${a}x^2 + ${a * c} - ${2 * a}x^2 ${plus(-2 * b)}x`} \\\\ &= ${poly(N)} \\end{aligned}$$`,
fautes: [{ a: P(signe), m: 'Le signe $-$ porte sur **tout** le terme $uv\'$ : en développant, chaque terme de la parenthèse change de signe.' }, { a: P(somme), m: 'Tu as additionné les deux termes. C\'est la formule du produit ; pour un quotient, on calcule $u\'v - uv\'$.' }, { a: P(N.map((z) => -z)), m: 'Vérifie l\'ordre des termes : c\'est $u\'v - uv\'$, et non $uv\' - u\'v$.' }, { a: P([v1 ? 2 : 2 * a, 0]), m: 'Tu as multiplié les deux dérivées. Or le numérateur est $u\'v - uv\'$.' }]
});
},
() => {
const paire = Math.random() < 0.35, max = Math.random() < 0.5, [m, c] = cherche(() => [rnd(1, 7), rnd(4, 12)], ([x, y]) => y - x > 1), [v0, v1, v2] = cherche(() => [paire ? rnd(-9, 9) : 0, rnd(-12, 12), rnd(-12, 12)], ([x, y, z]) => (y - x) * (z - y) < 0 && ![x, y, z].some((w) => [m, c].includes(Math.abs(w))) && z && Math.abs(y) !== Math.abs(z) && Math.abs(x) !== Math.abs(y) && Math.abs(x) !== Math.abs(z) && (paire || (max ? Math.max(0, y, z) < Math.max(Math.abs(y), Math.abs(z)) : Math.min(0, y, z) > -Math.max(Math.abs(y), Math.abs(z)))));
const V = [v0, v1, v2], vue = max ? Math.max(...V) : Math.min(...V), autre = max ? Math.min(...V) : Math.max(...V), R = paire ? vue : -autre, mot = max ? 'maximum' : 'minimum';
return exo({
title: 'Extremum sur tout l\'intervalle grâce à la parité', skill: 'Compléter une étude de fonction par symétrie',
statement: `La fonction $f$ est définie sur $[${-c} ; ${c}]$ et elle est **${paire ? 'paire' : 'impaire'}**. Voici son tableau de variations sur la moitié $[0 ; ${c}]$.${variations({ x: ['0', String(m), String(c)], v: V.map(String) })}Quel est le ${mot} de $f$ sur l'intervalle **entier** $[${-c} ; ${c}]$ ?`,
answer: String(R), hint1: `Complète le tableau pour $x$ entre $${-c}$ et $0$ : que vaut $f(${-m})$ ? Et $f(${-c})$ ?`, hint2: `Pour une fonction ${paire ? 'paire, $f(-x) = f(x)$' : 'impaire, $f(-x) = -f(x)$'}. Écris toutes les valeurs du tableau complet, puis compare-les.`,
solution: `La fonction est ${paire ? 'paire : $f(-x) = f(x)$' : 'impaire : $f(-x) = -f(x)$'}. On complète le tableau :${variations({ x: [String(-c), String(-m), '0', String(m), String(c)], v: [paire ? v2 : -v2, paire ? v1 : -v1, v0, v1, v2].map(String), sens: [paire ? v1 - v2 : v2 - v1, paire ? v0 - v1 : v1 - v0, v1 - v0, v2 - v1].map((z) => (z > 0 ? '+' : '-')) })}La plus ${max ? 'grande' : 'petite'} valeur est $${R}$ : c'est le ${mot} de $f$ sur $[${-c} ; ${c}]$.`,
fautes: [paire ? { a: String(-autre), m: 'Tu as changé le signe des images. C\'est la règle d\'une fonction impaire ; que dit la définition d\'une fonction paire ?' } : { a: String(vue), m: `C'est le ${mot} sur $[0 ; ${c}]$ seulement. Calcule aussi les images des nombres négatifs, comme $f(${-m})$.` }, { a: String(autre), m: `Relis la question : on cherche le ${mot}, donc la valeur la plus ${max ? 'grande' : 'petite'}.` }, { a: [String(m), String(-m), String(c), String(-c)].filter((z) => +z !== R && !V.includes(+z)), m: `C'est une valeur de $x$. Le ${mot} est une valeur de $f(x)$.` }].filter((z) => z.a.length)
});
}
],
3: [
() => {
const D = pick([2, 3, 4]), p = rnd(-3, 3 - D), r = p + D, s = pick([-1, 1]), k = 6 * s / (D * D), e = rnd(-1, 1), F = (x) => k * (x * x * x / 3 - (p + r) * x * x / 2 + p * r * x), f = (x) => F(x) - (F(p) + F(r)) / 2 + e;
const d = cherche(() => rnd(-2, 2, [0]), (z) => p + z > -4 && r + z < 4 && Math.abs(z) !== D), aucune = Math.random() < 0.22, g = (sg, z) => (x) => sg * k * (x - p - z) * (x - r - z);
const L3 = melange([aucune ? [-1, d, 'both'] : [1, 0, 'bon'], [-1, 0, 'opp'], [1, d, 'dec']]), nom = (t) => { const i = L3.findIndex((l) => l[2] === t); return i < 0 ? '' : `La courbe $c_${i + 1}$`; }, col = [C.rouge, C.vert, C.violet], AU = 'Aucune des trois courbes';
const faux = [[nom('opp'), 'Cette courbe coupe l\'axe des abscisses aux bons endroits. Compare maintenant son signe avec le sens de la courbe de $f$, au début du graphique.'], [nom('dec'), 'Regarde où cette courbe coupe l\'axe des abscisses : la tangente à la courbe de $f$ y est-elle horizontale ?'], [nom('both'), 'Regarde où cette courbe coupe l\'axe des abscisses : la tangente à la courbe de $f$ y est-elle horizontale ?'], [AU, 'Cherche d\'abord les abscisses où la courbe de $f$ change de sens. Une des trois courbes coupe-t-elle l\'axe des abscisses à ces endroits, avec le bon signe entre les deux ?']].filter(([t]) => t && (aucune ? t !== AU : true));
const z = (l) => `(${txt(p + l[1])} ; 0) et (${txt(r + l[1])} ; 0), ${l[0] * s > 0 ? 'en dessous' : 'au-dessus'} de l'axe des abscisses entre ces points`;
return qcm({
title: 'Reconnaître la courbe de la dérivée', skill: 'Relier la courbe d\'une fonction à celle de sa dérivée',
statement: `Voici la courbe d'une fonction $f$.${repere({ x: [-4, 4], y: [Math.floor(e - D / 2) - 1, Math.ceil(e + D / 2) + 1], pasX: 1, pasY: 1, courbes: [{ f, nom: 'f' }], dit: `Courbe de f. Elle ${s > 0 ? 'monte' : 'descend'}, puis change de sens à l'abscisse ${txt(p)}, puis de nouveau à l'abscisse ${txt(r)}.` })}Parmi ces trois courbes, laquelle est celle de $f'$ ?${repere({ x: [-4, 4], y: [-3, 3], pasX: 1, pasY: 1, courbes: L3.map((l, i) => ({ f: g(l[0], l[1]), nom: `c${'₁₂₃'[i]}`, c: col[i], d: [undefined, '7 4', '2 4'][i] })), dit: L3.map((l, i) => `Courbe c${i + 1} : parabole passant par ${z(l)}.`).join(' ') })}`,
bon: aucune ? AU : nom('bon'), faux: melange(faux), hint1: 'En quelles abscisses la courbe de $f$ a-t-elle une tangente horizontale ? Que vaut alors $f\'(x)$ ?', hint2: 'Regarde ensuite le signe : là où $f$ monte, la courbe de $f\'$ est au-dessus de l\'axe des abscisses.',
solution: `La courbe de $f$ change de sens aux abscisses $${p}$ et $${r}$ : $f'(x)$ s'y annule. La courbe de $f'$ coupe donc l'axe des abscisses en $${p}$ et en $${r}$.\n\nEntre $${p}$ et $${r}$, $f$ est ${s > 0 ? 'décroissante' : 'croissante'} : la courbe de $f'$ est ${s > 0 ? 'en dessous' : 'au-dessus'} de l'axe.\n\n${aucune ? 'Aucune des trois courbes ne vérifie ces deux conditions.' : `Seule ${nom('bon').replace('La', 'la')} vérifie ces deux conditions.`}`
});
},
() => {
const n = rnd(1, 5), s = pick([-1, 1]), [a, b] = cherche(() => [rnd(-4, 2), rnd(-1, 5)], ([x, y]) => y > x && (x + y) % 2 === 0 && x + y && x && y), c = rnd(-9, 9, [0]), B = -3 * s * (a + b) / 2, D = 3 * s * a * b, f = (x) => s * x ** 3 + B * x * x + D * x + c, d = [3 * s, 2 * B, D], P = prenom();
const dv = pick([[3 * s, B, D], [3 * s, 2 * B, D + c], [3 * s, 2 * B, -D]]), signe = (g) => `$f'(x)$ est ${g > 0 ? 'positive' : 'négative'} entre $${a}$ et $${b}$, ${g > 0 ? 'négative' : 'positive'} ailleurs`, va = (g) => `$f$ est ${g > 0 ? 'croissante' : 'décroissante'} sur $[${a} ; ${b}]$`, M = s > 0 ? a : b, m = s > 0 ? b : a, xm = pick([m, M]), fx = pick([0, f(xm) + pick([-2, 2]) * c]);
const J = [`$f'(x) = ${poly(d)}$`, `$f'(x) = ${3 * s}${lin(a)}${lin(b)}$`, signe(-s), va(-s), `le maximum local de $f$ est $${f(M)}$, atteint en $${M}$`];
const E = [`$f'(x) = ${poly(dv)}$`, `$f'(x) = ${3 * s}${lin(-a)}${lin(-b)}$`, signe(s), va(s), pick([`le maximum local de $f$ est $${f(m)}$, atteint en $${m}$`, ...(f(M) !== M ? [`le maximum local de $f$ est $${M}$, atteint en $${f(M)}$`] : []), ...(fx && f(M) ? [`le maximum local de $f$ est $0$, atteint en $${M}$`] : [])])];
const W = ['Une dérivée se calcule terme par terme : le nombre seul disparaît, et chaque exposant multiplie son terme.', 'Une racine $r$ donne le facteur $(x - r)$ : pour contrôler, on développe ou on remplace $x$ par la racine.', `Le coefficient de $x^2$ dans $f'(x)$ est ${s > 0 ? 'positif' : 'négatif'} : c'est le signe de $f'(x)$ à l'**extérieur** des racines.`, 'Là où $f\'$ est positive, $f$ est croissante ; là où elle est négative, $f$ est décroissante.', 'Un maximum local est une valeur de $f$. Il est atteint là où $f\'$ passe de $+$ à $-$.'];
const lg = J.map((t, i) => `**Ligne ${i + 1}** : ${i + 1 === n ? E[i] : t}.`), t = (l) => l.charAt(0).toUpperCase() + l.slice(1);
return exo({
title: 'Trouver l\'erreur : étude de variations', skill: 'Contrôler chaque étape d\'une étude de fonction', placeholder: 'Numéro de la ligne',
statement: `${P.nom} étudie la fonction $f(x) = ${poly([s, B, D, c])}$ sur $\\mathbb{R}$.\n\n${lg.join('\n\n').replace(/: le max/, ': Le max')}\n\nUne **seule** de ces cinq affirmations sur $f$ est fausse. Laquelle ?\n\n*Écrire seulement son numéro.*`, answer: String(n), acceptedAnswers: [`ligne ${n}`],
hint1: 'Refais toi-même l\'étude, sans regarder les lignes. Compare ensuite.', hint2: 'Chaque ligne se contrôle seule : développe une factorisation, calcule une image, essaie une valeur de $x$.',
solution: `La ligne fausse est la **ligne ${n}**. ${W[n - 1]}\n\nCe qu'il fallait écrire : ${J[n - 1]}.\n\nTableau de variations :${variations({ x: ['-∞', String(a), String(b), '+∞'], v: ['', String(f(a)), String(f(b)), ''], signe: s > 0 ? ['+', '-', '+'] : ['-', '+', '-'] })}`,
fautes: ['1', '2', '3', '4', '5'].filter((k) => +k !== n).map((k) => ({ a: k, m: 'Cette ligne est juste. Contrôle les autres une par une : développe, calcule une image, ou essaie une valeur de $x$.' }))
});
},
() => {
const bord = Math.random() < 0.5, t = cherche(() => {
const a = rnd(-3, 2), b = a + rnd(1, 4), k = (a + b) % 2 ? 2 : 1, s = pick([-1, 1]), c = rnd(-9, 9), B = -3 * k * s * (a + b) / 2, D = 3 * k * s * a * b, f = (x) => k * s * x ** 3 + B * x * x + D * x + c, u = a - rnd(1, 3), v = b + rnd(1, 3);
return { a, b, u, v, f, cf: [k * s, B, D, c], w: 3 * k * s, X: [u, a, b, v], Y: [u, a, b, v].map(f), max: Math.random() < 0.5 };
}, ({ Y, max, X }) => { const g = max ? Math.max(...Y) : Math.min(...Y), i = Y.indexOf(g); return Y.filter((y) => y === g).length === 1 && new Set(Y).size === 4 && Y.every((y) => Math.abs(y) < 120) && (i === 0 || i === 3) === bord && !X.includes(g); });
const { a, b, u, v, f, cf, w, X: xs, Y, max } = t, ans = max ? Math.max(...Y) : Math.min(...Y), mot = max ? 'maximum' : 'minimum', loc = max === Y[1] > Y[2] ? Y[1] : Y[2], opp = max ? Math.min(...Y) : Math.max(...Y);
return exo({
title: 'Plus grande ou plus petite valeur sur un intervalle fermé', skill: 'Comparer les extremums locaux et les valeurs aux bornes',
statement: `Soit $f(x) = ${poly(cf)}$. Quel est le ${mot} de $f$ sur l'intervalle $[${u} ; ${v}]$ ?`, answer: String(ans),
hint1: 'Dérive, puis dresse le tableau de variations de $f$ **sur cet intervalle**. Quelles valeurs faut-il comparer ?', hint2: `$f'(x) = ${w}${lin(a)}${lin(b)}$. Calcule quatre images : celles des deux racines et celles des deux bornes.`,
solution: `$f'(x) = ${poly([w, 2 * cf[1], cf[2]])} = ${w}${lin(a)}${lin(b)}$. On calcule les images des racines et des bornes, puis on dresse le tableau :${variations({ x: xs.map(String), v: Y.map(String), signe: w > 0 ? ['+', '-', '+'] : ['-', '+', '-'] })}La plus ${max ? 'grande' : 'petite'} de ces valeurs est $${ans}$. Le ${mot} de $f$ sur $[${u} ; ${v}]$ est $${ans}$, atteint en $${xs[Y.indexOf(ans)]}$${bord ? ', une borne de l\'intervalle' : ''}.`,
fautes: [...(bord ? [{ a: String(loc), m: `C'est bien un ${mot} **local**. Mais $f$ prend-elle une valeur encore plus ${max ? 'grande' : 'petite'} ailleurs sur l'intervalle ?` }] : []), { a: String(opp), m: `Relis la question : on cherche le ${mot}, donc la valeur la plus ${max ? 'grande' : 'petite'} de $f$.` }, { a: xs.filter((z) => !Y.includes(z)).map(String), m: `C'est une valeur de $x$. Le ${mot} est une valeur de $f(x)$ : calcule une image.` }, { a: Y.filter((y) => y !== ans && y !== opp && !(bord && y === loc)).map(String), m: `Cette valeur est bien prise par $f$, mais ce n'est pas la plus ${max ? 'grande' : 'petite'}. Compare les images des racines de $f'$ et des bornes.` }].filter((z) => z.a.length)
});
},
() => {
const cube = Math.random() < 0.5, [x0, N] = cherche(() => { const x = cube ? rnd(1, 3) : rnd(2, 7); return [x, x ** (cube ? 3 : 2) + rnd(cube ? -6 : -5, cube ? 6 : 5, [0])]; }, ([x, n]) => n > 1 && ![4, 9, 16, 25, 36, 49, 8, 27].includes(n) && Math.abs(n - x ** (cube ? 3 : 2)) < (cube ? 3 : 2) * x ** (cube ? 2 : 1) * 0.7);
const p = cube ? 3 : 2, y = x0 ** p - N, m = p * x0 ** (p - 1), num = x0 * m - y, eq = `x^${p} - ${N}`;
return exo({
title: 'Un pas de la méthode de Newton', skill: 'Remplacer une courbe par sa tangente pour approcher une solution',
statement: `On cherche une valeur approchée de la solution positive de $x^${p} = ${N}$. On pose $f(x) = ${eq}$ et on part de $x_0 = ${x0}$.\n\nLa tangente à la courbe de $f$ au point d'abscisse $${x0}$ coupe l'axe des abscisses en un point d'abscisse $x_1$. Calculer $x_1$.${ENT}`, answer: rep(num, m),
hint1: 'Il faut d\'abord l\'équation de la tangente. Sur l\'axe des abscisses, combien vaut $y$ ?', hint2: `$f(${x0}) = ${y}$ et $f'(${x0}) = ${m}$. La tangente a pour équation $y = ${m}(x - ${x0}) ${plus(y)}$.`,
solution: `On a $f'(x) = ${p === 2 ? '2x' : '3x^2'}$, donc $f(${x0}) = ${y}$ et $f'(${x0}) = ${m}$.\n\nLa tangente a pour équation $y = ${m}(x - ${x0}) ${plus(y)}$. Elle coupe l'axe des abscisses quand $y = 0$ :\n\n$$x_1 = ${x0} - \\frac{${y}}{${m}} = ${fr(num, m)}$$\n\nControle : $x_1 ${Number.isInteger(num * 1000 / m) ? '=' : '\\approx'} ${nb(Math.round(num / m * 1000) / 1000)}$, et la solution vaut environ $${nb(Math.round(N ** (1 / p) * 1000) / 1000)}$.`.replace('Controle', 'Contrôle'),
fautes: [{ a: rep(x0 * m + y, m), m: 'Vérifie le signe quand tu résous l\'équation : $f(x_0)$ change de membre.' }, { a: rep(y, m), m: 'C\'est l\'écart entre $x_0$ et $x_1$. Il reste à le retrancher de $x_0$.' }, { a: rep(x0 - y, 1), m: 'Il manque la pente de la tangente : on divise $f(x_0)$ par $f\'(x_0)$.' }, ...(y !== m && y !== -m && y * y !== m ? [{ a: rep(x0 * y - m, y), m: 'Le quotient est à l\'envers : on divise $f(x_0)$ par $f\'(x_0)$.' }] : []), { a: rep(y - m * x0, 1), m: 'C\'est l\'ordonnée du point de la tangente d\'abscisse $0$. Sur l\'axe des abscisses, c\'est $y$ qui vaut $0$.' }]
});
}
],
4: [
() => {
const [A, B, x] = pick([[16, 10, 2], [24, 9, 2], [24, 15, 3], [21, 16, 3], [30, 14, 3], [32, 20, 4], [40, 25, 5], [45, 24, 5], [48, 18, 4], [48, 30, 6]]), V = (t) => t * (A - 2 * t) * (B - 2 * t), autre = (A + B) / 3 - x, W = 230, H = Math.max(96, W * B / A), z = 34;
const [quoi, ou] = pick([['une feuille de carton', 'une boîte sans couvercle'], ['une plaque de métal', 'un moule à gâteau'], ['une feuille de papier épais', 'un plateau']]);
const coins = [[0, 0], [W - z, 0], [0, H - z], [W - z, H - z]].map(([u, v]) => rect(u, v, z, z, { fond: C.orange, f: 0.25, c: C.orange })).join('');
return exo({
title: 'Boîte dans une feuille rectangulaire', skill: 'Résoudre un problème d\'optimisation avec un volume',
statement: `Dans ${quoi} de $${A}$ cm sur $${B}$ cm, on découpe à chaque coin un carré de côté $x$ cm. On relève les bords pour former ${ou}.${fig(`Rectangle de ${A} cm sur ${B} cm, dessiné sans respecter l'échelle. À chaque coin, un carré de côté x est découpé. Le fond, au centre, est limité par des pointillés.`, rect(0, 0, W, H) + coins + rect(z, z, W - 2 * z, H - 2 * z, { c: C.bleu, d: '5 4' }) + T(W / 2, H / 2 + 5, 'fond', { c: C.bleu }) + T(z / 2, z / 2 + 5, 'x', { c: C.orange }) + T(W / 2, H + 20, cm(A)) + T(W + 8, H / 2 + 5, cm(B), { a: 'start' }))}Quel est le plus grand volume possible, en cm³ ?`,
answer: String(V(x)), hint1: 'Exprime les trois dimensions de la boîte avec $x$. Entre quelles valeurs $x$ peut-il varier ?', hint2: `$V(x) = x(${A} - 2x)(${B} - 2x) = ${poly([4, -2 * (A + B), A * B, 0])}$. Étudie le signe de $V'(x)$ pour $x$ entre $0$ et $${nb(B / 2)}$.`,
solution: `La hauteur est $x$, et le fond mesure $${A} - 2x$ sur $${B} - 2x$. Le nombre $x$ est compris entre $0$ et $${nb(B / 2)}$.\n\n$$\\begin{aligned} V(x) &= x(${A} - 2x)(${B} - 2x) \\\\ &= ${poly([4, -2 * (A + B), A * B, 0])} \\end{aligned}$$\n\nOn dérive :\n\n$$V'(x) = ${poly([12, -4 * (A + B), A * B])}$$\n\nLes racines de ce trinôme sont $${x}$ et $${fr(A + B - 3 * x, 3)}$. La seconde est trop grande : $x$ reste inférieur à $${nb(B / 2)}$.\n\n$V'(x)$ est positive avant $${x}$, négative après : $V$ est maximal pour $x = ${x}$.\n\n$V(${x}) = ${x} \\times ${A - 2 * x} \\times ${B - 2 * x} = ${nb(V(x))}$. Le plus grand volume est $${nb(V(x))}$ cm³.`,
fautes: [{ a: String(x), m: 'C\'est le côté des carrés à découper, en cm. On demande le **volume** de la boîte obtenue.' }, { a: String(x * (A - x) * (B - x)), m: 'Un carré est découpé à **chaque** bout : le fond perd deux fois $x$ dans chaque sens.' }, { a: String((A - 2 * x) * (B - 2 * x)), m: 'C\'est l\'aire du fond, en cm². Il reste à multiplier par la hauteur de la boîte.' }, { a: Number.isInteger(autre) ? String(V(autre)) : [], m: 'Vérifie la valeur de $x$ : avec deux carrés de ce côté, reste-t-il quelque chose de la largeur ?' }, { a: String(A * B * x), m: 'Le fond de la boîte est plus petit que la feuille : il faut retirer les coins.' }].filter((l) => l.a.length)
});
},
() => {
const [a, t, b, quoi] = cherche(() => { const [n, m, M, max] = pick([['bougies', 2, 6, 16], ['savons', 1, 4, 10], ['sacs en toile', 3, 9, 22], ['tasses', 3, 9, 20], ['lampes', 12, 30, 65]]); return [pick([0.1, 0.2, 0.4, 0.8]), 10 * rnd(1, 6), rnd(m, M), n, max]; }, ([x, u, w, , max]) => { const p = 2 * x * u + w; return p !== u && p <= max && x * u >= 2 && x * u * u >= 60 && x * u * u <= 800 && x * u * u !== p; }), c = a * t * t, moy = 2 * a * t + b, prix = Math.random() < 0.5, k = nb(a);
return exo({
title: 'Coût moyen le plus bas', skill: 'Minimiser un coût moyen',
statement: `Un atelier fabrique $q$ ${quoi} par jour, avec $1 \\leqslant q \\leqslant 100$. Le coût total de cette fabrication est, en euros :\n\n$$C(q) = ${k}q^2 + ${b === 1 ? '' : b}q + ${nb(c)}$$\n\nLe **coût moyen** est le coût total divisé par le nombre ${/^[aeiou]/.test(quoi) ? 'd\'' : 'de '}${quoi}. ${prix ? 'Quelle est la plus petite valeur possible du coût moyen, en euros ?' : 'Pour quelle valeur de $q$ ce coût moyen est-il le plus bas ?'}`,
answer: rep(prix ? moy : t), hint1: 'Quelle fonction faut-il étudier : $C(q)$, ou une autre ? Écris-la, puis simplifie-la.', hint2: `Le coût moyen est :\n\n$$M(q) = ${k}q ${plus(b)} + \\frac{${nb(c)}}{q}$$\n\nCalcule $M'(q)$ et cherche où elle s'annule.`,
solution: `On étudie le coût moyen, pour $q$ entre $1$ et $100$ :\n\n$$M(q) = \\frac{C(q)}{q} = ${k}q + ${b} + \\frac{${nb(c)}}{q}$$\n\nOn dérive :\n\n$$M'(q) = ${nb(a)} - \\frac{${nb(c)}}{q^2} = \\frac{${k}q^2 - ${nb(c)}}{q^2}$$\n\nElle a le signe de $${k}q^2 - ${nb(c)}$ : négative avant $${t}$, nulle en $${t}$, positive après, car $${nb(c)} \\div ${nb(a)} = ${nb(t * t)} = ${t}^2$.\n\nLe coût moyen est donc le plus bas pour $q = ${t}$. On calcule sa valeur :\n\n$$M(${t}) = ${nb(a * t)} + ${b} + ${nb(a * t)} = ${nb(moy)}$$\n\nChaque objet revient alors à $${nb(moy)}$ €.`,
fautes: prix ? [{ a: rep(t), m: `C'est le nombre de ${quoi} qui rend le coût moyen le plus bas. On demande ce coût, en euros.` }, { a: rep(2 * a * t), m: 'Dans le coût moyen, le terme en $q$ de $C(q)$ donne un nombre seul : il compte aussi.' }, { a: rep(a * t * t + b * t + c), m: 'C\'est le coût **total**. Le coût moyen s\'obtient en divisant par le nombre d\'objets.' }, { a: rep(a + b + c), m: `C'est le coût moyen pour $q = 1$. Que se passe-t-il quand on en fabrique davantage ?` }]
: [{ a: rep(t * t), m: 'C\'est la valeur de $q^2$. Il reste à prendre sa racine carrée positive.' }, { a: '1', m: 'Pour $q = 1$, c\'est le coût **total** qui est le plus bas. Le coût moyen est ce total divisé par $q$.' }, ...(t === 10 ? [] : [{ a: '100', m: 'Produire le plus possible ne suffit pas : le terme en $q^2$ finit par faire remonter le coût moyen.' }]), { a: rep(moy), m: 'C\'est le coût moyen le plus bas, en euros. On demande la valeur de $q$ qui le donne.' }, { a: rep(c), m: 'C\'est le coût fixe, celui que l\'on paie même sans rien fabriquer.' }]
});
},
() => {
const n = pick([1, 2]), k = n + 2, x = n === 1 ? 2 * rnd(3, 9) : rnd(4, 14), S = k * x * x / 2, y = k * x / 2, long = 2 * k * x, W = 220, H = 96, [qui, quoi] = pick([['Un éleveur', 'un enclos rectangulaire'], ['Une maraîchère', 'un potager rectangulaire'], ['Un refuge pour animaux', 'un parc rectangulaire']]);
const mot = n === 1 ? 'deux parties par une clôture parallèle' : 'trois parties par deux clôtures parallèles', V = [...Array(k).keys()].map((i) => i * W / (n + 1));
return exo({
title: 'Enclos partagé : la clôture la plus courte', skill: 'Résoudre un problème d\'optimisation avec une aire donnée',
statement: `${qui} veut clôturer ${quoi} de $${S}$ m², partagé en ${mot} à l'un des côtés.${fig(`Rectangle partagé en ${n + 1} parties par ${n === 1 ? 'un trait parallèle' : 'deux traits parallèles'} aux petits côtés. Ces ${k} traits ont pour longueur x. Les deux autres côtés ont pour longueur y.`, V.map((u) => L(u, 0, u, H, { c: C.orange, w: 3 })).join('') + L(0, 0, W, 0, { c: C.bleu, w: 3 }) + L(0, H, W, H, { c: C.bleu, w: 3 }) + T(-10, H / 2 + 5, 'x', { a: 'end', c: C.orange }) + T(W / 2, H + 20, 'y', { c: C.bleu }))}Quelle est, en mètres, la plus petite longueur **totale** de clôture possible ?`,
answer: String(long), hint1: `Écris la longueur totale avec $x$ et $y$, sans oublier ${n === 1 ? 'la séparation' : 'les séparations'}. Quelle égalité relie $x$ et $y$ ?`, hint2: `$xy = ${S}$, donc $y = \\dfrac{${S}}{x}$. La longueur totale est $L(x) = ${k}x + \\dfrac{${2 * S}}{x}$. Étudie ses variations pour $x > 0$.`,
solution: `Il y a $${k}$ longueurs $x$ et $2$ longueurs $y$. L'aire donne $xy = ${S}$, donc $y = \\dfrac{${S}}{x}$. Pour $x > 0$ :\n\n$$L(x) = ${k}x + \\frac{${2 * S}}{x}$$\n\nOn dérive :\n\n$$L'(x) = ${k} - \\frac{${2 * S}}{x^2} = \\frac{${k}x^2 - ${2 * S}}{x^2}$$\n\nElle a le signe de $${k}(x^2 - ${x * x})$. Elle est négative avant $${x}$ et positive après : le minimum est atteint pour $x = ${x}$, et alors $y = ${y}$.\n\n$L(${x}) = ${k} \\times ${x} + 2 \\times ${y} = ${long}$. Il faut au moins $${long}$ m de clôture.`,
fautes: [{ a: String(x), m: 'C\'est la longueur $x$ qui convient. On demande la longueur **totale** de clôture.' }, { a: String(y), m: 'C\'est la longueur $y$ qui convient. On demande la longueur **totale** de clôture.' }, { a: [String(2 * x + 2 * y), String(k * x + y)], m: 'Compte tous les traits de la figure : combien de fois faut-il prendre la longueur $x$ ? Et la longueur $y$ ?' }]
});
},
() => {
const inv = Math.random() < 0.5, t = inv ? rnd(2, 6) : pick([-4, -2, 2, 4]), a = inv ? rnd(1, 5) : -3 * t / 2, b = inv ? a * t * t : rnd(-9, 9, [0, a]), y = inv ? 2 * a * t : t ** 3 + a * t * t + b;
const E = inv ? 'ax + \\dfrac{b}{x}' : 'x^3 + ax^2 + b';
return exo({
title: 'Retrouver une fonction d\'après son extremum', skill: 'Traduire un extremum par deux équations',
statement: `${inv ? 'Pour $x > 0$' : 'Pour tout réel $x$'}, on pose $f(x) = ${E}$, où $a$ et $b$ sont deux nombres. On sait que $f$ admet un extremum local en $${t}$, égal à $${y}$.\n\nTrouver $a$ et $b$.\n\n*Écrire le couple (a ; b), par exemple (-7;11).*`, answer: `(${a};${b})`,
hint1: 'Une seule phrase donne deux renseignements : l\'un sur $f$, l\'autre sur $f\'$. Lesquels ?', hint2: inv ? `$f(${t}) = ${y}$ et $f'(${t}) = 0$, avec $f'(x) = a - \\dfrac{b}{x^2}$.` : `$f(${t}) = ${y}$ et $f'(${t}) = 0$, avec $f'(x) = 3x^2 + 2ax$.`,
solution: inv ? `L'extremum est atteint en $${t}$, donc $f'(${t}) = 0$. Or $f'(x) = a - \\dfrac{b}{x^2}$, donc $a = \\dfrac{b}{${t * t}}$, soit $b = ${t * t}a$.\n\nSa valeur donne $f(${t}) = ${y}$, soit $${t}a + \\dfrac{b}{${t}} = ${y}$. On remplace $b$ : $${t}a + ${t}a = ${y}$, donc $a = ${a}$.\n\nPuis $b = ${t * t} \\times ${a} = ${b}$. Le couple est $(${a} ; ${b})$.\n\nContrôle : $f'(x) = \\dfrac{${co(a)}x^2 - ${b}}{x^2}$ change bien de signe en $${t}$.`
: `L'extremum est atteint en $${t}$, donc $f'(${t}) = 0$. Or $f'(x) = 3x^2 + 2ax$, donc $${3 * t * t} ${plus(2 * t)}a = 0$, et $a = ${a}$.\n\nSa valeur donne $f(${t}) = ${y}$, soit $${t ** 3} ${plus(a)} \\times ${t * t} + b = ${y}$. On trouve $b = ${b}$. Le couple est $(${a} ; ${b})$.\n\nContrôle : $f'(x) = 3x^2 ${plus(2 * a)}x = 3x${lin(t)}$ change bien de signe en $${t}$.`,
fautes: [{ a: `(${b};${a})`, m: 'Tu as échangé les deux nombres : $a$ d\'abord, puis $b$.' }, ...(inv ? [{ a: `(${a};${a * t})`, m: 'La dérivée de $\\dfrac{b}{x}$ est $-\\dfrac{b}{x^2}$ : au dénominateur, $x$ est au carré.' }, { a: `(${a};${-b})`, m: 'Vérifie le signe de la dérivée de $\\dfrac{b}{x}$, puis contrôle que $f$ prend la valeur annoncée.' }] : [{ a: `(${-a};${y - t ** 3 + a * t * t})`, m: `Vérifie le signe de $a$ : remplace dans $f'(${t}) = 0$. L'égalité est-elle vraie ?` }, { a: `(${a};${y})`, m: `$b$ n'est pas la valeur de l'extremum : c'est $f(0)$. Écris l'égalité $f(${t}) = ${y}$ en entier.` }])]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["1A3"] = "816ee0";
