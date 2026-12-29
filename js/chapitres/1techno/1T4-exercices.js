// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/premiereVoiesGenerators.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/generators1T8.js, js/complementsLycee.js, js/familles/1T1.js, js/familles/1T2.js, js/familles/1T3.js, js/familles/1T4.js, js/familles/1T5.js, js/familles/1T6.js, js/familles/1T7.js, js/familles/1T8.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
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
_xf(n, d = 1) {
if (d < 0) { n = -n; d = -d; }
const g = this.gcd(Math.abs(n), d) || 1;
n /= g; d /= g;
return d === 1 ? String(n) : `${n}/${d}`;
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
}
});
window.MathsPremiereVoiesGenerators = Object.assign(window.MathsPremiereVoiesGenerators || {}, {
_1T4_fact(a, x1, x2) {
const f = (r) => (r === 0 ? 'x' : `(x ${r > 0 ? '-' : '+'} ${Math.abs(r)})`);
const lead = a === 1 ? '' : a === -1 ? '-' : String(a);
if (x1 === x2) return `${lead}${f(x1) === 'x' ? 'x^2' : `${f(x1)}^2`}`;
const [p, q] = x1 === 0 ? [x1, x2] : x2 === 0 ? [x2, x1] : [x1, x2];
return `${lead}${f(p)}${f(q)}`;
},
_1T4_iv(lo, a, b, hi) {
const A = a === -Infinity ? '-\\infty' : a;
const B = b === Infinity ? '+\\infty' : b;
return `${lo && a !== -Infinity ? '[' : ']'}${A} ; ${B}${hi && b !== Infinity ? ']' : '['}`;
},
_1T4_sub(a, b, c, k) {
const K = k < 0 ? `(${k})` : `${k}`;
const parts = [];
const push = (v, body) => { if (v) parts.push({ neg: v < 0, txt: body(Math.abs(v)) }); };
push(a, (v) => (v === 1 ? `${K}^2` : `${v} \\times ${K}^2`));
push(b, (v) => (v === 1 ? `${K}` : `${v} \\times ${K}`));
push(c, (v) => `${v}`);
return parts.map((q, i) => (i === 0 ? (q.neg ? '-' : '') + q.txt : `${q.neg ? '-' : '+'} ${q.txt}`)).join(' ');
},
_1T4_xf(n, d) { return window.MathsLyceeGenerators._xf(n, d); },
_1T4_xprod(k, facs) { return window.MathsLyceeGenerators._xprod(k, facs); },
gen_1T4(tier) {
const g4 = this._g4X('1T4', tier, 3);
if (g4) return g4;
const T = '1T4';
const N = (x) => this.dec(x, 4);
const I = (x) => this._int(x);
const VAL = this._VAL;
const PX = (c) => this.polyX(c);
const FA = (a, x1, x2) => this._1T4_fact(a, x1, x2);
const par = (v) => (v < 0 ? `(${v})` : `${v}`);
const fam = this.randInt(0, 2);
if (tier === 1) {
if (fam === 0) {
const x1 = this.randNonZero(-4, 4); const h = this.randInt(1, 5); const x2 = x1 + h;
const m = this.randNonZero(-6, 6);
const f1 = this.randNonZero(-10, 15); const f2 = f1 + m * h;
return this._xa([String(m), VAL], T, 1, 'Taux de variation entre deux valeurs',
'Calculer un taux de variation',
`Une fonction $f$ vérifie $f(${x1}) = ${f1}$ et $f(${x2}) = ${f2}$. Calculer le taux de variation de $f$ entre $${x1}$ et $${x2}$.`,
`$${m}$`,
[`$${f2 - f1}$`, `$${-m}$`, `$${m * h === m ? m + 1 : this._r((x2 - x1) / (f2 - f1)) === m ? m + 2 : m + h}$`],
'Le taux de variation de $f$ entre $a$ et $b$ est $\\frac{f(b) - f(a)}{b - a}$ : c\'est la pente de la sécante passant par les points d\'abscisses $a$ et $b$.',
`Calcule d'abord $f(${x2}) - f(${x1}) = ${f2} - ${par(f1)}$, puis divise par $${x2} - ${par(x1)}$.`,
`$\\frac{f(${x2}) - f(${x1})}{${x2} - ${par(x1)}} = \\frac{${f2} - ${par(f1)}}{${h}} = \\frac{${f2 - f1}}{${h}} = ${m}$.`.replace(/ = \\frac\{-?\d+\}\{1\}(?= = )/, '')
);
}
if (fam === 1) {
const a = this.randNonZero(-3, 3); const b = this.randInt(-6, 6); const c = this.randInt(-9, 9);
const x = this.randNonZero(-4, 4);
const r = a * x * x + b * x + c;
return this._xa([String(r), VAL], T, 1, 'Image par une fonction du second degré',
'Calculer une image par une fonction polynôme du second degré',
`Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = ${PX([a, b, c])}$. Calculer $f(${x})$.`,
`$${r}$`,
[`$${-a * x * x + b * x + c}$`, `$${a * 2 * x + b * x + c}$`, `$${r + 2 * b * x || r + 4}$`],
'On remplace $x$ par la valeur donnée, en calculant le carré avant de multiplier par le coefficient, et en mettant les nombres négatifs entre parenthèses.',
`Commence par calculer $${par(x)}^2$.`,
`$f(${x}) = ${this._1T4_sub(a, b, c, x)} = ${[a * x * x, b * x, c].filter((v) => v !== 0).map((v, k) => (k === 0 ? `${v}` : `${v < 0 ? '-' : '+'} ${Math.abs(v)}`)).join(' ')} = ${r}$.`.replace(/= (-?\d+) = \1\$/, '= $1$')
);
}
const a = this.randChoice([1, 1, 1, -1, -1, -1, 0, 0]) * this.randInt(1, 4);
const c = this.randNonZero(-9, 9);
const sg = (v, corps) => `${v < 0 ? '-' : '+'} ${Math.abs(v) === 1 && corps ? '' : Math.abs(v)}${corps}`;
let ex; let calcul = '';
if (a) {
const v = this.randInt(0, 3);
const x1 = this.randInt(-5, 5); let x2 = this.randInt(-5, 5); if (x2 === x1) x2 = x1 + 3;
const b = this.randNonZero(-6, 6);
if (v === 0) ex = FA(a, x1, x2);
else if (v === 1) ex = `${c} ${sg(a, 'x^2')}`;
else if (v === 2) ex = `${c} ${sg(b, 'x')} ${sg(a, 'x^2')}`;
else { const m = Math.max(1, 1 - a) + this.randInt(0, 3); const p = m + a; const k = this.randInt(1, 6); ex = `${p === 1 ? '' : p}x(x + ${k}) - ${m === 1 ? '' : m}x^2`; calcul = `On développe et on réduit : $f(x) = ${PX([p, p * k, 0])} ${sg(-m, 'x^2')} = ${PX([a, p * k, 0])}$. `; }
} else {
const v = this.randInt(0, 2); const k = this.randInt(1, 6); const m = this.randInt(1, 5);
if (v === 0) { ex = `${m === 1 ? '' : m}x(x + ${k}) - ${m === 1 ? '' : m}x^2`; calcul = `On développe et on réduit : $f(x) = ${PX([m, m * k, 0])} ${sg(-m, 'x^2')} = ${PX([0, m * k, 0])}$. `; }
else if (v === 1) { ex = `x^2 - x(x - ${k}) ${sg(c, '')}`; calcul = `On développe et on réduit : $f(x) = x^2 - x^2 + ${k === 1 ? '' : k}x ${sg(c, '')} = ${PX([0, k, c])}$. `; }
else { ex = `(x + ${k})^2 - x^2`; calcul = `On développe et on réduit : $f(x) = x^2 + ${2 * k}x + ${k * k} - x^2 = ${PX([0, 2 * k, k * k])}$. `; }
}
const opts = ['La parabole est tournée vers le haut : $f$ admet un minimum.', 'La parabole est tournée vers le bas : $f$ admet un maximum.', 'Ce n\'est pas une parabole, mais une droite : $f$ est une fonction affine.', this.randChoice(['La parabole est tournée vers le haut : $f$ admet un maximum.', 'La parabole est tournée vers le bas : $f$ admet un minimum.'])];
const ans = opts[a > 0 ? 0 : a < 0 ? 1 : 2];
return this._xa('keep', T, 1, 'Allure d\'une parabole',
'Déterminer l\'allure d\'une parabole selon le signe de a',
`Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = ${ex}$. Que peut-on dire de sa courbe représentative ?`,
ans,
opts.filter((x) => x !== ans),
'C\'est le coefficient de $x^2$, une fois l\'expression développée et réduite, qui renseigne sur la courbe.',
'Développe ce qui peut l\'être, puis regroupe tous les termes en $x^2$. Quel coefficient trouves-tu ?',
a ? `${calcul}Le coefficient de $x^2$ est $a = ${a}$, ${a > 0 ? 'positif' : 'négatif'}. La parabole est tournée vers ${a > 0 ? 'le haut' : 'le bas'} et son sommet correspond au ${a > 0 ? 'minimum' : 'maximum'} de $f$.`
: `${calcul}Les termes en $x^2$ s'éliminent : $f$ est une fonction affine, et sa courbe est une droite.`
);
}
if (tier === 2) {
if (fam === 0) {
const a = this.randNonZero(-3, 3); const b = this.randInt(-6, 6); const c = this.randInt(-9, 9);
const x1 = this.randNonZero(-3, 2); const x2 = x1 + this.randInt(1, 4);
const f1 = a * x1 * x1 + b * x1 + c; const f2 = a * x2 * x2 + b * x2 + c;
if (f1 === 0) return this.gen_1T4(2);
const m = (f2 - f1) / (x2 - x1);
return this._xa([String(m), VAL], T, 2, 'Taux de variation d\'un trinôme',
'Calculer un taux de variation d\'une fonction polynôme du second degré',
`Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = ${PX([a, b, c])}$. Calculer le taux de variation de $f$ entre $${x1}$ et $${x2}$.`,
`$${m}$`,
[`$${f2 - f1}$`, `$${-m}$`, `$${m + a}$`],
'On calcule les deux images, puis le quotient $\\frac{f(b) - f(a)}{b - a}$.',
`Calcule $f(${x1})$ et $f(${x2})$.`,
`$f(${x1}) = ${f1}$ et $f(${x2}) = ${f2}$, donc le taux de variation vaut $\\frac{${f2} - ${par(f1)}}{${x2} - ${par(x1)}} = \\frac{${f2 - f1}}{${x2 - x1}} = ${m}$. ${m > 0 ? 'Il est positif : entre ces deux valeurs, $f$ augmente « en moyenne ».' : m < 0 ? 'Il est négatif : entre ces deux valeurs, $f$ diminue « en moyenne ».' : 'Il est nul : $f$ prend la même valeur aux deux bornes.'}`.replace(/ = \\frac\{-?\d+\}\{1\}(?= = )/, '')
);
}
if (fam === 1) {
const x1 = this.randInt(-6, 4); const x2 = x1 + this.randInt(1, 9);
const k = this.randInt(-8, 12);
const al = (x1 + x2) / 2;
return this._xa([this.decText(al), VAL], T, 2, 'Axe de symétrie d\'une parabole',
'Déterminer l\'axe de symétrie par symétrie',
`La courbe d'une fonction polynôme du second degré $f$ passe par les points $A(${x1} ; ${k})$ et $B(${x2} ; ${k})$. Quelle est l'abscisse $\\alpha$ du sommet de la parabole ?`,
`$${N(al)}$`,
[`$${N(x2 - x1)}$`, `$${N((x2 - x1) / 2)}$`, `$${k}$`],
'Deux points d\'une parabole de même ordonnée sont symétriques par rapport à l\'axe de la parabole : l\'axe passe par le milieu de leurs abscisses.',
`Calcule la moyenne des abscisses $${x1}$ et $${x2}$.`,
`Comme $f(${x1}) = f(${x2}) = ${k}$, l'axe de symétrie est la droite d'équation $x = \\frac{${x1} + ${x2}}{2}$, soit $x = ${N(al)}$. Le sommet a pour abscisse $\\alpha = ${N(al)}$.`.replace('+ -', '- ')
);
}
const a = this.randNonZero(-4, 4);
const x1 = this.randNonZero(-7, 7); let x2 = this.randInt(-7, 7); if (x2 === x1 || x2 === -x1) x2 = x1 > 0 ? x1 - 9 : x1 + 9;
const S = (u, w) => `$\\{${Math.min(u, w)} ; ${Math.max(u, w)}\\}$`;
const ans = S(x1, x2);
const wr = [S(-x1, -x2), S(a === x1 ? a + 10 : a, x1 === a ? x2 - 10 : x1), S(x1, -x2)];
return this._xa('keep', T, 2, 'Racines d\'une forme factorisée',
'Lire les racines d\'une forme factorisée',
`Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = ${FA(a, x1, x2)}$. Quel est l'ensemble des solutions de l'équation $f(x) = 0$ ?`,
ans,
[...new Set(wr)].filter((w) => w !== ans),
'Un produit est nul si et seulement si l\'un au moins de ses facteurs est nul ; le coefficient $a$, non nul, ne s\'annule jamais.',
'Écris l\'équation obtenue en annulant chacun des deux facteurs qui contiennent $x$.',
`$f(x) = 0$ équivaut à $${x1 === 0 ? 'x' : `x ${x1 > 0 ? '-' : '+'} ${Math.abs(x1)}`} = 0$ ou $x ${x2 > 0 ? '-' : '+'} ${Math.abs(x2)} = 0$, c'est-à-dire $x = ${x1}$ ou $x = ${x2}$. L'ensemble des solutions est ${ans}.`.replace('$x - 0 = 0$', '$x = 0$').replace('$x + 0 = 0$', '$x = 0$')
);
}
if (tier === 3) {
if (fam === 0) {
const a = this.randNonZero(-3, 3);
const x1 = this.randInt(-8, 4); const x2 = x1 + 2 * this.randInt(1, 5);
const al = (x1 + x2) / 2; const be = a * (al - x1) * (al - x2);
const mx = a < 0 ? 'maximum' : 'minimum';
return this._xa([String(be), VAL], T, 3, 'Extremum d\'une forme factorisée',
'Déterminer l\'extremum d\'une fonction du second degré',
`Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = ${FA(a, x1, x2)}$. Quelle est la valeur du ${mx} de $f$ ?`,
`$${be}$`,
[`$${N(al)}$`, `$${-be}$`, `$${a * (0 - x1) * (0 - x2) === be ? be + 1 : a * x1 * x2}$`],
'Le sommet de la parabole est sur l\'axe de symétrie, qui passe par le milieu des deux racines ; l\'extremum est l\'image de l\'abscisse du sommet.',
`Les racines sont $${x1}$ et $${x2}$ : calcule l'abscisse $\\alpha$ du milieu, puis $f(\\alpha)$.`,
`Les racines sont $${x1}$ et $${x2}$, donc $\\alpha = \\frac{${x1} + ${par(x2)}}{2} = ${al}$. Alors $f(${al}) = ${a === 1 ? '' : `${a} \\times `}${x1 === 0 ? par(al) : `(${al} - ${par(x1)})`} \\times ${x2 === 0 ? par(al) : `(${al} - ${par(x2)})`} = ${a === 1 ? '' : `${a} \\times `}${par(al - x1)} \\times ${par(al - x2)} = ${be}$. Comme $a = ${a} ${a < 0 ? '< 0' : '> 0'}$, c'est un ${mx}, atteint en $x = ${al}$.`
);
}
if (fam === 1) {
const a = this.randChoice([1, 1, 2, -1, -2, 3]);
const x1 = this.randChoice([1, -1, 2, -2]);
let x2 = this.randNonZero(-6, 6); if (x2 === x1 || x2 === -x1) x2 = -3 * x1;
const b = -a * (x1 + x2); const c = a * x1 * x2;
const full = this._1T4_xprod(a, [[1, -x1], [1, -x2]]);
return this._xa([full.plain, 'Écrire la forme factorisée.', null, 'factorisation'], T, 3, 'Factoriser connaissant une racine',
'Factoriser un polynôme du second degré connaissant une racine',
`Soit $f(x) = ${PX([a, b, c])}$. Vérifier que $${x1}$ est une racine de $f$, puis factoriser complètement $f(x)$.`,
`$${full.tex}$`,
[`$${this._1T4_xprod(a, [[1, x1], [1, x2]]).tex}$`, `$${this._1T4_xprod(1, [[1, -x1], [1, -x2]]).tex === full.tex ? this._1T4_xprod(-a, [[1, -x1], [1, -x2]]).tex : this._1T4_xprod(1, [[1, -x1], [1, -x2]]).tex}$`, `$${this._1T4_xprod(a, [[1, -x1], [1, x2]]).tex}$`],
'Si $x_1$ est une racine, alors $f(x) = a(x - x_1)(x - x_2)$ ; en développant, le terme constant vaut $a \\times x_1 \\times x_2$, ce qui donne l\'autre racine.',
`Calcule $f(${x1})$, puis cherche $x_2$ tel que $${a === 1 ? '' : `${a} \\times `}${par(x1)} \\times x_2 = ${c}$.`,
`$f(${x1}) = ${this._1T4_sub(a, b, c, x1)} = 0$ : $${x1}$ est bien une racine. On écrit $f(x) = ${a === 1 ? '' : a === -1 ? '-' : a}(x ${x1 < 0 ? '+' : '-'} ${Math.abs(x1)})(x - x_2)$ ; le terme constant donne $${a === 1 ? '' : `${a} \\times `}${par(x1)} \\times x_2 = ${c}$, d'où $x_2 = ${x2}$. Donc $f(x) = ${full.tex}$ (on vérifie en développant).`.replace(/ [+-] 0 \\times \S+/, '').replace(/ [+-] 0(?= =)/g, '')
);
}
const a = this.randChoice([1, 2, 3, -1, -2, -3]);
const x1 = this.randInt(-6, 3); const x2 = x1 + this.randInt(2, 7);
const op = this.randChoice(['>', '<', '\\geqslant', '\\leqslant']);
const strict = op === '>' || op === '<';
const wantPos = op === '>' || op === '\\geqslant';
const inside = (a > 0) !== wantPos;
const iv = this._1T4_iv.bind(this);
const ins = iv(!strict, x1, x2, !strict);
const outs = `${iv(false, -Infinity, x1, !strict)} \\cup ${iv(!strict, x2, Infinity, false)}`;
const ans = `$S = ${inside ? ins : outs}$`;
const wr = [`$S = ${inside ? outs : ins}$`, `$S = ${inside ? iv(strict, x1, x2, strict) : `${iv(false, -Infinity, x1, strict)} \\cup ${iv(strict, x2, Infinity, false)}`}$`, `$S = ${iv(!strict, -x2, -x1, !strict)}$`];
return this._xa('keep', T, 3, 'Signe d\'une forme factorisée',
'Résoudre une inéquation à l\'aide d\'une forme factorisée',
`Soit $f(x) = ${FA(a, x1, x2)}$. Résoudre dans $\\mathbb{R}$ l'inéquation $f(x) ${op} 0$.`,
ans,
wr,
'Une fonction $a(x - x_1)(x - x_2)$ a le signe de $a$ à l\'extérieur des racines et le signe contraire entre les racines (tableau de signes).',
`Les racines sont $${x1}$ et $${x2}$ : dresse un tableau de signes en tenant compte du signe de $a = ${a}$.`,
`Les racines sont $${x1}$ et $${x2}$. Comme $a = ${a}$ est ${a > 0 ? 'positif' : 'négatif'}, $f(x)$ est ${a > 0 ? 'positif' : 'négatif'} à l'extérieur des racines et ${a > 0 ? 'négatif' : 'positif'} entre elles. ${strict ? 'L\'inégalité est stricte : les racines sont exclues.' : 'L\'inégalité est large : les racines sont incluses.'} Donc ${ans}.`
);
}
if (fam === 0) {
const a = this.randChoice([1, 2, 3, 5]);
const x1 = this.randInt(1, 4); const x2 = x1 + 2 * this.randInt(3, 8);
const al = (x1 + x2) / 2; const be = -a * (al - x1) * (al - x2);
const b = a * (x1 + x2); const c = -a * x1 * x2;
return this._xa([String(be), VAL], T, 4, 'Bénéfice maximal',
'Optimiser une grandeur modélisée par une fonction du second degré',
`Une entreprise fabrique entre $0$ et $${x2 + 4}$ centaines d'objets. Son bénéfice, en milliers d'euros, est $B(x) = ${PX([-a, b, c])}$ pour $x$ centaines d'objets. On admet que $B(x) = ${FA(-a, x1, x2)}$. Quel est le bénéfice maximal, en milliers d'euros ?`,
`$${be}$`,
[`$${N(al)}$`, `$${-c}$`, `$${-a * al * al + b * al}$`],
'Le maximum d\'une fonction $a(x - x_1)(x - x_2)$ avec $a < 0$ est atteint au milieu des deux racines.',
`Les racines sont $${x1}$ et $${x2}$ : calcule l'abscisse du sommet puis son image par $B$.`,
`$\\alpha = \\frac{${x1} + ${x2}}{2} = ${al}$ et $B(${al}) = ${-a} \\times (${al} - ${x1})(${al} - ${x2}) = ${-a} \\times ${al - x1} \\times (${al - x2}) = ${be}$. Le bénéfice maximal est de $${be}$ milliers d'euros, pour $${al}$ centaines d'objets.`.replace(/^\$\\alpha = .*?= /, (m) => m).replace('-1 \\times', '-1 \\times')
);
}
if (fam === 1) {
const L = this.randChoice([4, 6, 8, 10, 12, 20]);
const h = this.randChoice([3, 4, 5, 6, 9, 10, 15].filter((x) => x <= L && x * 5 >= L && !(L === 12 && x === 9)));
const half = L / 2;
const d = half * half / this.gcd(h, half * half);
const tex = this.frac(-h, half * half);
return this._xa([this._1T4_xf(-h, half * half), this._VAL + ' Une fraction irréductible est acceptée.'], T, 4, 'Modéliser une arche',
'Déterminer une fonction du second degré à partir de ses racines et d\'un point',
`Une arche de pont a la forme d'une parabole. Dans un repère (unité : le mètre), ses pieds sont aux points d'abscisses $0$ et $${L}$, et son sommet est à $${h}$ m de hauteur. Elle est représentée par $f(x) = ax(x - ${L})$. Quelle est la valeur de $a$ ?`,
`$${tex}$`,
[[h, half * half], [-h, L * L], [-h, half * L], [-2 * h, half * half], [-h, 2 * half * half]].filter(([u, w]) => d === 1 || u % w !== 0).map(([u, w]) => `$${this.frac(u, w)}$`).filter((x, i, arr) => x !== `$${tex}$` && arr.indexOf(x) === i).slice(0, 3),
'On utilise le sommet : il est sur l\'axe de symétrie, au milieu des racines, et son ordonnée est connue.',
`Le sommet a pour abscisse $${half}$ ; écris l'équation $f(${half}) = ${h}$.`,
`Le sommet a pour abscisse $\\frac{0 + ${L}}{2} = ${half}$ et pour ordonnée $${h}$. Donc $a \\times ${half} \\times (${half} - ${L}) = ${h}$, soit $${-half * half}a = ${h}$ et $a = ${tex}$${d === 1 ? '' : ` (${(1000 * h) % (half * half) === 0 ? 'soit' : 'environ'} $${N(Math.round(-h / (half * half) * 1000) / 1000)}$)`}. On a bien $a < 0$ : l'arche est tournée vers le bas.`
);
}
const x1 = this.randChoice([1, 2]);
const x2 = x1 + this.randInt(4, 9);
const a = this.randChoice([1, 2]);
const b = a * (x1 + x2); const c = -a * x1 * x2;
const M = x2 + this.randInt(2, 5);
const iv = this._1T4_iv.bind(this);
const ans = `$${iv(true, x1, x2, true)}$`;
return this._xa('keep', T, 4, 'Zone de rentabilité',
'Déterminer le signe d\'une fonction du second degré connaissant une racine',
`Un artisan produit chaque jour $x$ objets, avec $0 \\leqslant x \\leqslant ${M}$. Son bénéfice quotidien, en dizaines d'euros, est $B(x) = ${PX([-a, b, c])}$. On a $B(${x1}) = 0$. Pour quelles valeurs de $x$ le bénéfice est-il positif ou nul ?`,
ans,
[`$${iv(true, 0, x1, true)} \\cup ${iv(true, x2, M, true)}$`, `$${iv(true, x1, x2 + x1, true)}$`, `$${iv(false, x1, x2, false)}$`],
'Connaissant une racine $x_1$, on écrit $B(x) = a(x - x_1)(x - x_2)$ et l\'on trouve $x_2$ grâce au terme constant ; on étudie ensuite le signe à l\'aide d\'un tableau de signes.',
`On écrit $B(x) = ${a === 1 ? '-' : -a}(x - ${x1})(x - x_2)$ : en développant, le terme constant vaut $${-a} \\times ${x1} \\times x_2$ et doit être égal à $${c}$.`,
`On écrit $B(x) = ${a === 1 ? '-' : -a}(x - ${x1})(x - x_2)$. En développant, le terme constant vaut $${-a} \\times ${x1} \\times x_2$ ; l'égalité $${-a} \\times ${x1} \\times x_2 = ${c}$ donne $x_2 = ${x2}$, donc $B(x) = ${FA(-a, x1, x2)}$. Comme $a = ${-a} < 0$, $B(x)$ est positif ou nul entre les racines : le bénéfice est positif ou nul pour $x \\in ${iv(true, x1, x2, true)}$.`
);
},
_g4ParTaux(ch, tier) {
const L = this._g4L();
for (;;) {
const { a, al, be } = L._parabPick([1, -1, 2, -2]);
const f = (x) => a * (x - al) * (x - al) + be;
const xA = al + this.randInt(-2, 1);
const xB = xA + this.randInt(1, 3);
if (xB > al + 2 || Math.abs(f(xA)) > 6 || Math.abs(f(xB)) > 6) continue;
const fA = f(xA); const fB = f(xB); const h = xB - xA;
const m = (fB - fA) / h;
const P = (v) => this._g4p(v);
return this._xa([String(m), this._VAL], ch, tier, 'Taux de variation lu sur une parabole',
'Lire des images sur une courbe et calculer un taux de variation',
`La parabole ci-dessous représente une fonction polynôme du second degré $f$. Les points $A$ et $B$ sont sur la courbe.\n${L._figParab(a, al, be, [[xA, fA, 'A'], [xB, fB, 'B']])}Calculer le taux de variation de $f$ entre $${xA}$ et $${xB}$.`,
`$${m}$`,
this._g4d(`$${m}$`, [fB - fA, -m, h === 1 ? m + 2 : fB - fA, fA + fB, m + 1, m - 1].map((v) => `$${v}$`)),
'Le taux de variation de $f$ entre $a$ et $b$ est $\\frac{f(b) - f(a)}{b - a}$ : c\'est le coefficient directeur de la droite $(AB)$.',
`Lis sur le quadrillage les ordonnées des points $A$ et $B$ : ce sont $f(${xA})$ et $f(${xB})$.`,
`On lit $A(${xA} ; ${fA})$ et $B(${xB} ; ${fB})$, donc $f(${xA}) = ${fA}$ et $f(${xB}) = ${fB}$. Le taux de variation vaut $\\frac{f(${xB}) - f(${xA})}{${xB} - ${P(xA)}} = \\frac{${fB} - ${P(fA)}}{${h}} = \\frac{${fB - fA}}{${h}} = ${m}$.`.replace(/ = \\frac\{-?\d+\}\{1\}(?= = )/, '')
+ (m > 0 ? ' Il est positif : entre ces deux valeurs, $f$ augmente « en moyenne ».' : m < 0 ? ' Il est négatif : entre ces deux valeurs, $f$ diminue « en moyenne ».' : ' Il est nul : $A$ et $B$ ont la même ordonnée.')
);
}
},
_g4ParIneq(ch, tier) {
const L = this._g4L();
const { a, al, be, roots } = L._parabRoots(true);
const [r1, r2] = roots;
const [op, strict, wantPos] = this.randChoice([['>', true, true], ['<', true, false], ['\\geqslant', false, true], ['\\leqslant', false, false]]);
const iv = this._1T4_iv.bind(this);
const inside = (a > 0) !== wantPos;
const ins = iv(!strict, r1, r2, !strict);
const outs = `${iv(false, -Infinity, r1, !strict)} \\cup ${iv(!strict, r2, Infinity, false)}`;
const ans = `$S = ${inside ? ins : outs}$`;
const where = wantPos ? 'au-dessus de' : 'en dessous de';
return this._xa('keep', ch, tier, 'Inéquation lue sur une parabole',
'Résoudre graphiquement une inéquation du second degré',
`La parabole ci-dessous représente une fonction polynôme du second degré $f$.\n${L._figParab(a, al, be)}Résoudre graphiquement dans $\\mathbb{R}$ l'inéquation $f(x) ${op} 0$.`,
ans,
this._g4d(ans, [`$S = ${inside ? outs : ins}$`, inside ? `$S = ${iv(strict, r1, r2, strict)}$` : `$S = ${iv(false, -Infinity, r1, strict)} \\cup ${iv(strict, r2, Infinity, false)}$`, `$S = ${iv(!strict, al, Infinity, false)}$`]),
`Résoudre $f(x) ${op} 0$ revient à chercher les abscisses des points de la parabole situés ${where} l'axe des abscisses${strict ? '' : ' ou sur cet axe'}.`,
'Lis les abscisses des deux points où la parabole coupe l\'axe des abscisses, puis repère de quel côté de l\'axe se trouve la courbe.',
`La parabole coupe l'axe des abscisses en $${r1}$ et $${r2}$ (les racines de $f$). Elle est tournée vers ${a > 0 ? 'le haut : elle est en dessous de l\'axe entre les racines et au-dessus à l\'extérieur' : 'le bas : elle est au-dessus de l\'axe entre les racines et en dessous à l\'extérieur'}. On cherche les points ${where} l'axe : ${inside ? 'entre les racines' : 'à l\'extérieur des racines'}${strict ? ', racines exclues (inégalité stricte)' : ', racines incluses (inégalité large)'}. Donc ${ans}.`
);
},
_g4ParFac(ch, tier) {
const L = this._g4L();
const { a, al, be, roots } = L._parabRoots(true);
const [r1, r2] = roots;
const y0 = a * r1 * r2;
const useY = Math.abs(y0) <= 5 && r1 !== 0 && r2 !== 0;
const P = useY ? [0, y0, 'B'] : [al, be, 'S'];
const fac = L._xprod(a, [[1, -r1], [1, -r2]]);
const k = (P[0] - r1) * (P[0] - r2);
const q = this.makeExact(ch, tier, 'Forme factorisée lue sur une parabole',
'Retrouver la forme factorisée d\'une fonction du second degré à partir de sa courbe',
`La parabole ci-dessous représente une fonction polynôme du second degré $f$. Elle coupe l'axe des abscisses en deux points et passe par le point $${P[2]}$.\n${L._figParab(a, al, be, [[r1, 0, ''], [r2, 0, ''], P])}Déterminer la forme factorisée de $f(x)$.`,
fac.plain,
'Si $f$ s\'annule en $x_1$ et en $x_2$, alors $f(x) = a(x - x_1)(x - x_2)$, avec $a$ à déterminer.',
`Lis les racines sur l'axe des abscisses, puis écris que le point $${P[2]}(${P[0]} ; ${P[1]})$ est sur la courbe pour trouver $a$.`,
`Les racines sont $${r1}$ et $${r2}$, donc $f(x) = a(x ${this.formatSign(-r1)})(x ${this.formatSign(-r2)})$. Le point $${P[2]}(${P[0]} ; ${P[1]})$ est sur la parabole : $a \\times ${this.paren(P[0] - r1)} \\times ${this.paren(P[0] - r2)} = ${P[1]}$, soit $${this.coefStr(k, 'a')} = ${P[1]}$ et $a = ${a}$ (${a > 0 ? 'positif : la parabole est bien tournée vers le haut' : 'négatif : la parabole est bien tournée vers le bas'}). Donc $f(x) = ${fac.tex}$.`.replace(/\(x \+ 0\)|\(x - 0\)/g, 'x'),
{ instruction: ch === '1TC5' ? 'Écrire f(x) sous forme factorisée, par exemple -3(x+1)(x-4).' : 'Écrire la forme factorisée, par exemple 2(x+1)(x-3).' });
q.answerType = 'factorisation';
return q;
}
});
window.MathsPremiereVoiesGenerators = window.MathsPremiereVoiesGenerators || {};
window.MathsPremiereVoiesGenerators._G4X = Object.assign({
'1T4': { 1: ['_g4ParTaux'], 2: ['_g4ParIneq'], 3: ['_g4ParFac'] }
}, window.MathsPremiereVoiesGenerators._G4X);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1T4() {
const f = rnd(1, 4), p = (k) => (k < 0 ? `(${k})` : `${k}`);
let a, b, c, y, z, n, d;
do {
a = rnd(1, 4); b = a + rnd(1, 5); c = rnd(1, 9);
y = f === 1 ? c - a * a : a * a + c; z = f === 2 ? 2 * b + c : b * b + c; n = z - y; d = f === 3 ? b - a : a + b;
} while (n <= 0 || (f < 4 && n === d * (b - a)) || (f === 2 && b < 3) || (f === 1 && y === 0));
const g = [2, 3, 5, 7, 2, 3].reduce((k, q) => (n % (k * q) === 0 && d % (k * q) === 0 ? k * q : k), 1), e = f === 4 ? `${a + b}` : n % d === 0 ? `${n / d}` : g > 1 ? fr(n / g, d / g) : '';
return {
type: 'relations', sujet: 'taux de variation', intro: `Soit $f(x) = x^2 + ${c}$. ${nom()} calcule le taux de variation $T$ de $f$ entre $-${a}$ et $${b}$.`, fausse: f, v: { f: (x) => x * x + c, T: b - a },
lignes: [`$f(-${a}) = ${y}$`, `$f(${b}) = ${z}$`, `$T = ${fr(`${z} - ${p(y)}`, f === 3 ? `${b} - ${a}` : `${b} - (-${a})`)}$`, `$T = ${fr(n, d)}${e ? ` = ${e}` : ''}$`],
pourquoi: [`Le carré de $-${a}$ est positif : $(-${a})^2 = ${a * a}$.`, `$${b}^2$ est $${b} \\times ${b} = ${b * b}$, et non $2 \\times ${b}$.`, `Le dénominateur est $${b} - (-${a}) = ${b} + ${a}$ : on soustrait un nombre négatif.`, `Le quotient de $${n}$ par $${d}$ est $${b - a}$ : c'est le diviseur qui a été recopié.`][f - 1],
correction: `$T = ${fr(`${b * b + c} - ${a * a + c}`, `${b} - (-${a})`)} = ${fr(b * b - a * a, a + b)} = ${b - a}$.`,
demande: 'Combien vaut $T$ ?', reponse: b - a, cible: 'T',
indice: 'Recalcule les deux images, puis le numérateur, le dénominateur et le quotient.', indice2: 'Garde des parenthèses autour de $-' + a + '$, dans le carré comme au dénominateur.'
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
const par = G.atelier.par;
const plus = G.atelier.plus;
const poly = G.atelier.poly;
const txt = G.atelier.txt;
const rep = G.atelier.rep;
const repPoly = G.atelier.repPoly;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const ordre = G.atelier.ordre;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const polygone = G.atelierFigures.polygone;
const ligne = G.atelierFigures.ligne;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const nom = G.atelierFigures.nom;
const repere = G.atelierFigures.repere;
const variations = G.atelierTableaux.variations;
const DEV = '\n\n*Écrire la forme développée, par exemple -3x^2+5x-7.*';
const NB = '\n\n*Écrire seulement le nombre.*';
const mon = (t) => (t === 0 ? 'x' : `(x ${plus(-t)})`);
const fac = (a, u, v) => `${a === 1 ? '' : a === -1 ? '-' : nb(a)}${v === 0 ? mon(v) + mon(u) : mon(u) + mon(v)}`;
const distincts = (l) => new Set(l.map((v) => Math.round(v * 1e6))).size === l.length;
const lire = (s) => {
const k = [0, 0, 0], t = s.replace(/\s/g, '').replace(/\{,\}/g, '.');
for (const [, g, n, x, c] of t.matchAll(/([+-]?)(\d*\.?\d*)(x?)((?:\^2)?)/g)) if (n || x) k[c ? 0 : x ? 1 : 2] += (g === '-' ? -1 : 1) * (n === '' ? 1 : Number(n));
return k;
};
const lireFac = (s) => {
const t = s.replace(/\s/g, ''), k = t.match(/^-?\d*/)[0], R = [...t.matchAll(/\(x([+-]\d+)\)/g)].map((m) => -Number(m[1]));
return [k === '' ? 1 : k === '-' ? -1 : Number(k), ...R, ...(R.length < 2 ? [0] : [])];
};
const deux = (v) => [rep(v), `$${nb(v)}$`];
const PENTE = 'Le taux de variation est un quotient : la différence des images, divisée par la différence des abscisses.';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_1T4(q, o) {
const s = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' '), expr = (s.match(/[fB]\(x\) = ([^$]+)\$/) || [])[1] || '';
const bon = q.options && q.options[q.correctIndex];
const taux = (u, y, v, z) => [
...(v - u === 1 ? [] : [{ a: deux(z - y), m: 'C\'est la différence des deux images. Il reste à la diviser par la différence des abscisses.' }]),
{ a: deux(z), m: 'C\'est une des deux images. Le taux de variation compare les deux images et les deux abscisses.' },
{ a: deux((y - z) / (v - u)), m: 'C\'est ce qu\'on obtient quand les différences ne sont pas prises dans le même ordre. En haut : $f(b) - f(a)$. En bas : $b - a$.' },
...(u < 0 && u + v ? [{ a: deux((z - y) / (v + u)), m: `Soustraire $${u}$, c'est ajouter $${-u}$ : refais le calcul du dénominateur avec des parenthèses.` }] : []),
...(y < 0 ? [{ a: deux((z + y) / (v - u)), m: `Au numérateur, l'image $${y}$ est négative : garde ses parenthèses quand tu la soustrais.` }] : []),
...(z !== y ? [{ a: rep(v - u, z - y), m: 'Vérifie la place de chaque différence : au numérateur, celle des **images** ; au dénominateur, celle des abscisses.' }] : [])
];
const ensembles = (f, r, t, F = 'f(x)', lire0 = 'Regarde le symbole de l\'inégalité') => q.options.filter((c) => c !== bon).map((c) => {
const n = (c.match(/-?\d+/g) || []).map(Number);
if (!n.includes(r) || !n.includes(t)) return { a: c, m: `Les bornes doivent être les racines : ce sont les nombres où $${F} = 0$. Vérifie chaque borne en calculant son image.` };
if (/cup/.test(c) !== /cup/.test(bon)) return { a: c, m: f };
return { a: c, m: `${lire0} : les racines donnent exactement $0$. Sont-elles solutions ? Le sens des crochets en dépend.` };
});
switch (q.title) {
case 'Taux de variation entre deux valeurs': case 'Taux de variation d\'un trinôme': case 'Taux de variation': case 'Taux de variation lu sur une parabole': {
if (/carré/.test(s)) return [{ a: '$15$', m: 'C\'est la différence des deux images. Il reste à la diviser par la différence des abscisses.' }, { a: '$3$', m: 'C\'est la différence des abscisses, donc le dénominateur du taux de variation.' }, { a: '$6$', m: PENTE }];
const [, u, v] = s.match(/entre \$(-?\d+)\$ et \$(-?\d+)\$/).map(Number);
if (expr) { const [a, b, c] = lire(expr), f = (x) => a * x * x + b * x + c; return taux(u, f(u), v, f(v)).concat(q.options ? [{ a: /./, m: PENTE + ' Recalcule les deux images avec des parenthèses.' }] : []); }
const lu = [...(/f\(-?\d+\) = /.test(s) ? s.matchAll(/f\((-?\d+)\) = (-?\d+)/g) : q.statement.replace(/−/g, '-').matchAll(/[AB] \((-?\d+) ; (-?\d+)\)/g))].map((m) => [+m[1], +m[2]]);
if (lu.length < 2) return [];
return taux(u, lu[0][1], v, lu[1][1]).concat(q.options ? [{ a: /./, m: PENTE }] : []);
}
case 'Image par une fonction du second degré': {
const [a, b, c] = lire(expr), x = +s.match(/Calculer \$f\((-?\d+)\)/)[1], y = a * x * x + b * x + c;
const E = [
[[-a * x * x + b * x + c, 2 * a * x + b * x + c, a * a * x * x + b * x + c], `Reprends le terme en $x^2$ : calcule d'abord $${par(x)}^2$, soit $${par(x)} \\times ${par(x)}$.${a === 1 ? '' : a === -1 ? ' Place ensuite le signe moins devant ce carré.' : ` Multiplie ensuite par $${a}$, avec son signe.`}`],
[b && x < 0 ? [y - 2 * b * x] : [], `Vérifie le signe du terme en $x$ : remplace $x$ par $(${x})$, avec ses parenthèses.`],
[c ? [y - c] : [], 'C\'est ce qu\'on obtient sans le terme constant : relis l\'expression jusqu\'au bout.']
], vu = (v) => E.filter(([l]) => l.includes(v)).length, commun = [...new Set(E.flatMap(([l]) => l))].filter((v) => vu(v) > 1);
return [
...(commun.length ? [{ a: commun.flatMap(deux), m: 'Recalcule terme par terme : d\'abord le carré, puis les produits, avec leurs signes. As-tu gardé tous les termes ?' }] : []),
...E.map(([l, m]) => ({ a: l.filter((v) => vu(v) === 1).flatMap(deux), m })).filter((e) => e.a.length),
...(q.options ? [{ a: /./, m: `Recalcule terme par terme : d'abord le carré, puis les produits, puis la somme. Écris $x$ entre parenthèses.` }] : [])
];
}
case 'Allure d\'une parabole':
return q.options.filter((c) => c !== bon).map((c) => {
if (/une droite/.test(c)) return { a: c, m: 'La courbe est une droite seulement si tous les termes en $x^2$ s\'éliminent. Développe et réduis l\'expression pour le vérifier.' };
if (/sommet est/.test(c)) return { a: c, m: /haut/.test(c) ? 'Regarde le signe du coefficient de $x^2$ : c\'est lui qui dit si la parabole est tournée vers le haut ou vers le bas.' : 'Le sommet est sur l\'axe de symétrie $x = 0$ : son abscisse est $0$. Calcule ensuite $f(0)$.' };
return { a: c, m: /haut.*maximum|bas.*minimum/.test(c) ? `Dessine une parabole tournée vers le ${/haut.*maximum/.test(c) ? 'haut' : 'bas'} : son sommet est-il son point le plus haut ou son point le plus bas ?` : 'Développe et réduis l\'expression, puis regroupe tous les termes en $x^2$. Quel est alors le coefficient de $x^2$ ?' };
});
case 'Axe de symétrie d\'une parabole': {
const [, u, k, v] = s.match(/A\((-?\d+) ; (-?\d+)\)\$ et \$B\((-?\d+) ;/).map(Number);
return [
...(u ? [{ a: deux((v - u) / 2), m: 'C\'est la moitié de l\'écart entre les abscisses. Pour le milieu, on prend la moitié de leur **somme**.' }, { a: deux(v - u), m: 'C\'est l\'écart entre les deux abscisses. L\'axe de symétrie passe à mi-chemin entre $A$ et $B$.' }] : [{ a: deux(v), m: 'C\'est l\'abscisse de $B$. L\'axe de symétrie passe à mi-chemin entre $A$ et $B$.' }]),
{ a: deux(k), m: 'C\'est l\'ordonnée commune à $A$ et $B$. On demande une abscisse.' },
{ a: deux(u + v), m: 'C\'est la somme des abscisses. Pour trouver le milieu, il reste à la diviser par $2$.' },
...(q.options ? [{ a: /./, m: 'Place $A$ et $B$ sur un axe gradué : le sommet est à la même distance de leurs deux abscisses.' }] : [])
];
}
case 'Racines d\'une forme factorisée': {
const [a, u, v] = lireFac(expr);
return q.options.filter((c) => c !== bon).map((c) => {
const n = (c.match(/-?\d+/g) || []).map(Number);
if (n.length > 2 || (n.includes(a) && a !== u && a !== v && a !== -u && a !== -v)) return { a: c, m: 'Le coefficient placé devant les parenthèses ne s\'annule jamais : il ne donne pas de racine.' };
return { a: c, m: 'Remplace $x$ par chacun de ces nombres : une parenthèse doit s\'annuler à chaque fois. Le facteur $x - r$ s\'annule en $r$, et le facteur $x + r$ en $-r$.' };
});
}
case 'Inéquation lue sur une parabole': {
const n = [...(bon.match(/-?\d+/g) || [])].map(Number);
return ensembles('Prends un nombre de cet ensemble et regarde la courbe à cette abscisse : est-elle du bon côté de l\'axe des abscisses ?', n[0], n[1]);
}
case 'Signe d\'une forme factorisée': case 'Inéquation du second degré': {
const [, u, v] = lireFac(expr || '-2(x + 1)(x - 4)');
return ensembles('Prends un nombre de cet ensemble et calcule son image : a-t-elle le signe demandé ? Le signe du coefficient placé devant compte aussi.', u, v, expr ? 'f(x)' : '-2(x + 1)(x - 4)');
}
case 'Zone de rentabilité': {
const n = (bon.match(/-?\d+/g) || []).map(Number);
return ensembles('Prends une production de cet ensemble et calcule le bénéfice : est-il positif ?', n[0], n[1], 'B(x)', 'Relis la fin de la question');
}
case 'Factoriser connaissant une racine': {
if (q.options) return [{ a: '$(x - 3)(x + 2)$', m: 'Développe : le premier terme est $x^2$, alors que $f(x)$ commence par $2x^2$.' }, { a: /./, m: 'Remplace $x$ par $3$ dans ce produit, puis développe : retrouves-tu $f(x)$ ?' }];
const [a, , c] = lire(expr), u = +s.match(/que \$(-?\d+)\$ est une racine/)[1], v = c / a / u, F = (k, r, t) => `${k === 1 ? '' : k === -1 ? '-' : k}(x${r > 0 ? '-' : '+'}${Math.abs(r)})(x${t > 0 ? '-' : '+'}${Math.abs(t)})`;
return [
{ a: F(a, -u, -v), m: 'Les signes sont à revoir : la racine $x_1$ donne le facteur $x - x_1$, qui s\'annule bien en $x_1$.' },
...(a === 1 ? [] : [{ a: F(1, u, v), m: 'Développe ton produit : le terme en $x^2$ n\'est pas celui de $f(x)$. Il manque un coefficient devant les parenthèses.' },
{ a: F(a, u, c / u), m: 'Pour l\'autre racine, le terme constant est $a \\times x_1 \\times x_2$. N\'oublie pas $a$ dans ce produit.' }]),
{ a: [F(a, u, -v), F(a, -u, v)], m: 'Remplace $x$ par la racine donnée, puis développe pour contrôler le terme constant : un des signes est à revoir.' }
];
}
case 'Extremum d\'une forme factorisée': case 'Bénéfice maximal': {
const B = q.title[0] === 'B', [a, u, v] = lireFac(B ? s.match(/admet que \$B\(x\) = ([^$]+)\$/)[1] : expr), m = (u + v) / 2;
return [
{ a: deux(m), m: B ? 'C\'est la quantité à produire, l\'abscisse du sommet. On demande le bénéfice : calcule l\'image de ce nombre.' : 'C\'est l\'abscisse du sommet, là où l\'extremum est atteint. Sa valeur est l\'image de ce nombre.' },
{ a: deux(a * u * v), m: 'C\'est la valeur de la fonction en $0$, le terme constant. L\'extremum est l\'image du milieu des racines.' },
...(Math.abs(a) === 1 ? [] : [{ a: deux((m - u) * (m - v)), m: `Tu as multiplié les deux parenthèses. N'oublie pas le coefficient $${a}$ placé devant.` }]),
{ a: deux(-a * (m - u) * (m - v)), m: 'Vérifie les signes du produit : entre les racines, une parenthèse est positive et l\'autre est négative.' },
...(B ? [{ a: deux(-a * u * v), m: 'Ce nombre vient du terme constant de $B(x)$. Le maximum se calcule au milieu des deux racines.' }, { a: deux(a * (m - u) * (m - v) - a * u * v), m: 'Il manque le terme constant de $B(x)$ dans ton calcul.' }] : []),
...(q.options ? [{ a: /./, m: 'Calcule d\'abord le milieu des deux racines, puis l\'image de ce nombre, avec des parenthèses.' }] : [])
];
}
case 'Forme factorisée lue sur une parabole':
return [];
case 'Sommet d\'une parabole':
return [{ a: '$(4 ; 9)$', m: 'Calcule l\'image de $4$ : $4 - 1$ et $4 - 7$ n\'ont pas le même signe.' }, { a: '$(-4 ; -9)$', m: 'Relis les racines : ce sont les nombres qui annulent $x - 1$ et $x - 7$. Le sommet est au milieu.' }, { a: '$(3 ; -9)$', m: 'L\'abscisse du sommet est le milieu des racines : la moitié de leur somme, pas de leur différence.' }];
case 'Tableau de variations':
return [{ a: /minimum/, m: 'Regarde le signe du coefficient de $x^2$ : la parabole est-elle tournée vers le haut ou vers le bas ?' }, { a: /maximum/, m: 'Ce nombre est l\'abscisse du sommet. Le maximum est l\'image de cette abscisse.' }, { a: /ailleurs/, m: 'Les racines donnent les changements de signe. Les variations changent au sommet, au milieu des racines.' }];
case 'Optimisation d\'une aire':
return [{ a: /^\$?10\$? m/, m: 'C\'est la valeur de $x$ qui donne l\'aire maximale. Il reste à calculer l\'aire.' }, { a: /400/, m: 'Vérifie la longueur du côté parallèle au mur : le grillage sert aussi pour les **deux** largeurs.' }, { a: /./, m: 'Reprends les deux dimensions : la largeur $x$ et la longueur $40 - 2x$, puis multiplie-les.' }];
case 'Modéliser une arche': {
const D = +s.match(/et \$(\d+)\$, et son sommet/)[1], h = +s.match(/est à \$(\d+)\$ m/)[1], d = D / 2;
return [
{ a: [rep(h, d * d), `$${nb(h / d / d)}$`], m: 'Regarde le sens de l\'arche : elle est tournée vers le bas. Quel est alors le signe de $a$ ?' },
{ a: rep(-h, d), m: `$f(${d})$ est un produit de trois facteurs : $a$, $${d}$ et $${d} - ${D}$. N'en oublie aucun.` },
{ a: rep(-h, D * D), m: 'Le sommet est au milieu des deux pieds : c\'est à cette abscisse que la hauteur est maximale.' },
{ a: rep(-d * d, h), m: 'Reprends la dernière étape : dans l\'équation, $a$ est multiplié par un nombre. Quelle division permet alors de trouver $a$ ?' },
...(q.options ? [{ a: /./, m: `Reprends l'équation $f(${d}) = ${h}$ : le premier membre est $a \\times ${d} \\times (${d} - ${D})$.` }] : [])
];
}
case 'Corriger l\'erreur : taux de variation': {
const c = Number((expr.match(/\+ (\d+)$/) || [0, 0])[1]), [, u, v] = s.match(/entre \$(-?\d+)\$ et \$(-?\d+)\$/).map(Number), a = u * u + c, b = v * v + c;
const fin = s.match(/Ligne 4\*\* : \$([^$]+)\$/)[1].split('=').pop().replace(/\\dfrac\{(\d+)\}\{(\d+)\}/, '$1/$2').trim();
return [
{ a: fin, m: 'C\'est le résultat du travail proposé, qui contient une erreur. Reprends chaque ligne, avec des parenthèses autour des nombres négatifs.' },
{ a: rep(b - a), m: 'C\'est la différence des images. Il reste à la diviser par la différence des abscisses.' }
];
}
default: return [];
}
},
familles_1T4() {
return {
1: [
() => {
const S = pick([
['V', 'le volume d\'eau d\'une cuve, en litres,', 'heures après le début de la mesure', 'litres par heure', () => 10 * rnd(-6, 6, [0, -1, 1]), () => 50 * rnd(8, 16)],
['T', 'la température d\'un four, en degrés Celsius,', 'minutes après une première mesure', 'degrés Celsius par minute', () => pick([-6, -5, -4, 8, 9, 11, 12, 14]), () => 10 * rnd(9, 13)],
['A', 'l\'altitude d\'une montgolfière, en mètres,', 'minutes après une première mesure', 'mètres par minute', () => 5 * rnd(-8, 12, [0, -1, 1]), () => 50 * rnd(8, 14)],
['D', 'la distance parcourue par une cycliste, en kilomètres,', 'heures après son départ', 'kilomètres par heure', () => rnd(14, 24), () => 0]
]);
const [u, h, m, y] = cherche(() => { const a = rnd(1, 4), k = rnd(2, 5), t = S[4](), y0 = S[0] === 'D' ? a * rnd(14, 24) : S[5](); return [a, k, t, y0]; }, ([a, k, t, y0]) => y0 + k * t > 40 && Math.abs(y0 / a - t) > 0.5 && Math.abs((y0 + k * t) / (a + k) - t) > 0.5 && a + k < 8 && (S[0] !== 'D' || a + k < 6) && !(S[0] === 'V' && a === 2 && k === 4) && Math.abs(t) !== k);
const v = u + h, z = y + m * h, N = S[0];
return exo({
title: 'Taux de variation d\'une grandeur', skill: 'Calculer un taux de variation avec son unité',
statement: `On note $${N}(t)$ ${S[1]} $t$ ${S[2]}. On sait que $${N}(${u}) = ${y}$ et $${N}(${v}) = ${z}$.\n\nCalculer le taux de variation de $${N}$ entre $${u}$ et $${v}$, en ${S[3]}.${NB}`,
answer: rep(m), hint1: 'De combien la grandeur a-t-elle varié ? En combien de temps ?', hint2: `Calcule la différence $${z} - ${y}$, puis divise par la durée.`,
solution: `On divise la variation de la grandeur par la durée :\n$$\\frac{${N}(${v}) - ${N}(${u})}{${v} - ${u}} = \\frac{${z} - ${y}}{${h}} = \\frac{${z - y}}{${h}} = ${m}$$\nEn moyenne, la grandeur ${m > 0 ? 'augmente' : 'diminue'} de $${Math.abs(m)}$ ${S[3]}.`,
fautes: [
{ a: rep(z - y), m: `C'est la variation totale entre $${u}$ et $${v}$. Un taux se rapporte à **une** unité de temps : il reste une division.` },
{ a: rep(-m), m: 'Compare les deux valeurs : la grandeur augmente-t-elle, ou diminue-t-elle ? Le signe du taux doit le dire.' },
{ a: rep(z, v), m: `Tu as divisé $${z}$ par $${v}$. On divise la **différence** des deux valeurs par la durée entre les deux mesures.` },
{ a: rep(z - y, v), m: `Tu as divisé par $${v}$, l'instant de la deuxième mesure. Quelle durée sépare les deux mesures ?` }]
});
},
() => {
const [a, d, al] = cherche(() => [...pick([[1, 1], [1, 2], [-1, 1], [-1, 2], [2, 1], [-2, 1], [0.5, 2], [-0.5, 2]]), rnd(-3, 3)], ([k, e, m]) => distincts([m - e, m + e, m, -k * e * e]));
const be = -a * d * d, u = al - d, v = al + d, ext = a > 0 ? 'minimum' : 'maximum', f = (x) => a * (x - u) * (x - v) + 0;
const k = rnd(0, 3), val = [u, v, al, be][k], quoi = ['la plus petite racine de $f$', 'la plus grande racine de $f$', 'l\'abscisse du sommet de la parabole', `la valeur du ${ext} de $f$`][k];
const R0 = 'En ce point, la courbe coupe l\'axe des abscisses : c\'est une racine. ';
const M = [[1, R0 + 'Relis la question : quelle racine demande-t-on ?'], [0, R0 + 'Relis la question : quelle racine demande-t-on ?'], [2, k === 3 ? 'C\'est l\'abscisse du sommet. La valeur d\'un extremum se lit sur l\'axe des ordonnées.' : 'C\'est l\'abscisse du sommet. Une racine se lit là où la courbe coupe l\'axe des abscisses.'], [3, k === 2 ? 'C\'est l\'ordonnée du sommet. L\'abscisse se lit sur l\'axe horizontal.' : 'C\'est l\'ordonnée du sommet. Une racine est une abscisse : cherche où la courbe coupe l\'axe horizontal.']];
return exo({
title: 'Lire une information sur une parabole', skill: 'Lire les racines, le sommet et l\'extremum sur une parabole',
statement: `Voici la courbe d'une fonction $f$ du second degré. ${repere({ x: [-6, 6], y: [-5, 5], pasX: 1, pasY: 1, courbes: [{ f, nom: 'f' }], points: [[al, be, '']], dit: `Parabole tournée vers le ${a > 0 ? 'haut' : 'bas'}. Elle coupe l'axe des abscisses en ${txt(u)} et ${txt(v)}. Son sommet est le point (${txt(al)} ; ${txt(be)}).` })}Lire ${quoi}.${NB}`,
answer: rep(val), hint1: k < 2 ? 'Une racine est un nombre dont l\'image est $0$. Où le voit-on sur la courbe ?' : k === 2 ? 'Le sommet est le point marqué. Sur quel axe lit-on une abscisse ?' : `Le ${ext} est la plus ${a > 0 ? 'petite' : 'grande'} valeur prise par la fonction. Sur quel axe la lit-on ?`,
hint2: k < 2 ? 'Repère les deux points où la courbe coupe l\'axe des abscisses.' : k === 2 ? 'Depuis le sommet, rejoins verticalement l\'axe des abscisses.' : 'Depuis le sommet, rejoins horizontalement l\'axe des ordonnées.',
solution: `La parabole coupe l'axe des abscisses en $${u}$ et $${v}$ : ce sont les racines. Son sommet est le point $(${al} ; ${nb(be)})$, où $f$ atteint son ${ext}.\n\nLa réponse est donc $${nb(val)}$.`,
fautes: M.filter(([i]) => i !== k).map(([i, m]) => ({ a: rep([u, v, al, be][i]), m: k === 3 && i < 2 ? R0 + 'L\'extremum se lit au sommet.' : k === 2 && i < 2 ? R0 + 'Le sommet est le point où la parabole change de sens.' : m }))
});
},
() => {
const [a, c] = cherche(() => [pick([1, -1, 2, -2, 0.5, -0.5]), rnd(-3, 3, [0])], ([x, y]) => Math.abs(x) !== Math.abs(y));
const e = (p, r) => `$f(x) = ${poly([p, 0, r])}$`, sens = 'Regarde si la parabole est tournée vers le haut ou vers le bas : cela donne le signe du coefficient de $x^2$.', som = 'Calcule $f(0)$ avec cette expression, puis lis l\'ordonnée du sommet sur la figure.';
return qcm({
title: 'Parabole et expression du type ax² + c', skill: 'Associer une parabole à une expression du type ax² + c',
statement: `Voici la courbe d'une fonction $f$ du second degré. Son sommet est sur l'axe des ordonnées. ${repere({ x: [-4, 4], y: [-5, 5], pasX: 1, pasY: 1, courbes: [{ f: (x) => a * x * x + c, nom: 'f' }], points: [[0, c, '']], dit: `Parabole tournée vers le ${a > 0 ? 'haut' : 'bas'}, de sommet (0 ; ${txt(c)}). Elle passe par les points d'abscisses −1 et 1, d'ordonnée ${txt(a + c)}.` })}Quelle est l'expression de $f(x)$ ?`,
bon: e(a, c), faux: melange([[e(-a, c), sens], [e(a, -c), som], [e(c, a), 'Les deux nombres ne jouent pas le même rôle : avec cette expression, combien vaut $f(0)$ ? Compare avec le sommet.'], [e(-a, -c), 'Calcule $f(0)$ avec cette expression, puis regarde le sens de la parabole : rien ne correspond à la figure.']]),
hint1: 'Le signe du coefficient de $x^2$ donne le sens de la parabole. Que donne le terme constant ?', hint2: 'Lis l\'ordonnée du sommet : c\'est $f(0)$.',
solution: `La parabole est tournée vers le ${a > 0 ? 'haut' : 'bas'} : le coefficient de $x^2$ est ${a > 0 ? 'positif' : 'négatif'}. Son sommet est $(0 ; ${c})$ : le terme constant est $${c}$.\n\nL'expression est ${e(a, c)}. On contrôle avec un autre point : $f(1) = ${nb(a)} ${plus(c)} = ${nb(a + c)}$, comme sur la figure.`
});
},
() => {
const [a, u, v, F] = cherche(() => {
const k = pick([1, 1, -1, 2]), r = rnd(-3, 3, [0]), s = rnd(-9, 9, [0]), f = (x) => k * (x - r) * (x - s);
return [k, r, s, melange([...new Set([-s, r + 1, r - 1, r + 2, r - 2])].filter((x) => x && f(x) && x !== -r)).slice(0, 2)];
}, ([, r, s, l]) => l.length === 2 && Math.abs(s) > 3 && r !== -s);
const [, b, c] = [a, -a * (u + v), a * u * v], f = (x) => a * x * x + b * x + c, P = poly([a, b, c]);
const calc = (x) => `${a === 1 ? '' : a === -1 ? '-' : `${a} \\times `}${par(x)}^2 ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : `${Math.abs(b)} \\times `}${par(x)} ${plus(c)}`;
return qcm({
title: 'Reconnaître une racine', skill: 'Vérifier qu\'un nombre est une racine',
statement: `Soit $f(x) = ${P}$. Lequel de ces nombres est une racine de $f$ ?`,
bon: `$${u}$`, faux: [[`$${-u}$`, `Calcule $f(${-u})$ en faisant attention aux signes : le résultat n'est pas $0$.`], ...F.map((x) => [`$${x}$`, `Calcule $f(${x})$ : une racine donne exactement $0$, et ici ce n'est pas le cas.`])],
hint1: 'Que doit valoir $f(x)$ quand $x$ est une racine ?', hint2: 'Remplace $x$ par chaque nombre proposé, avec des parenthèses s\'il est négatif.',
solution: `On cherche le nombre dont l'image est $0$ :\n$$f(${u}) = ${calc(u)} = 0$$\nLes autres ne conviennent pas : ${[-u, ...F].map((x) => `$f(${x}) = ${f(x)}$`).join(', ')}. La racine cherchée est $${u}$.`
});
}
],
2: [
() => {
const [x, y] = cherche(() => { const A = rnd(-7, -4), B = rnd(-1, 1), D = rnd(4, 8), s = pick([1, -1]), Z = rnd(0, 5) * s; return [[A, B, D], [Z - s * rnd(2, 6), Z, Z - s * rnd(2, 6)], s]; }, ([, w]) => w[0] !== w[2] && w[1] !== 0);
const up = y[1] > y[0], [A, B, D] = x, p = rnd(A + 1, B - 2), q0 = rnd(p + 1, B - 1), r = rnd(B + 1, D - 2), t = rnd(r + 1, D - 1), mot = (b) => (b ? 'croissante' : 'décroissante');
const E = (u, v) => `entre $${u}$ et $${v}$`;
const P = melange([
{ t: E(p, q0), v: up, p: `Sur $[${A} ; ${B}]$, $f$ est ${mot(up)}.` },
{ t: E(r, t), v: !up, p: `Sur $[${B} ; ${D}]$, $f$ est ${mot(!up)}.` },
{ t: E(A, D), v: y[2] > y[0], p: `$f(${D}) - f(${A}) = ${y[2]} - ${par(y[0])} = ${y[2] - y[0]}$, et on divise par un nombre positif.` },
pick([{ t: E(B, D), v: !up, p: `$f(${D}) - f(${B}) = ${y[2]} - ${par(y[1])} = ${y[2] - y[1]}$, et on divise par un nombre positif.` }, { t: E(A, B), v: up, p: `$f(${B}) - f(${A}) = ${y[1]} - ${par(y[0])} = ${y[1] - y[0]}$, et on divise par un nombre positif.` }])
]);
return multi({
titre: 'Signe d\'un taux avec un tableau de variations', competence: 'Relier le signe du taux de variation au sens de variation',
sujet: `Voici le tableau de variations d'une fonction $f$ définie sur $[${A} ; ${D}]$.\n\n${variations({ x: x.map(String), v: y.map(String), nom: 'f(x)' })}\n\nOn calcule le taux de variation de $f$ entre deux nombres.`, question: 'Quels taux de variation sont strictement positifs ?', propositions: P,
indice: 'Le taux de variation entre $a$ et $b$, avec $a < b$, a le même signe que $f(b) - f(a)$.', indice2: 'Si $f$ est monotone entre les deux nombres, son sens de variation donne le signe. Sinon, compare les valeurs du tableau.'
});
},
() => {
const [a, m, c] = cherche(() => [pick([1, 1, 2, 3, -1, -2]), rnd(-9, 9, [0]), rnd(-9, 9, [0])], ([k, s, d]) => distincts([s, s / 2, -s / 2, d]) && !(k === 2 && s === 6));
const b = -a * m, al = m / 2;
return exo({
title: 'Axe de symétrie en résolvant f(x) = c', skill: 'Trouver l\'axe de symétrie à l\'aide de deux points de même ordonnée',
statement: `Soit $f(x) = ${poly([a, b, c])}$.\n\nRésoudre l'équation $f(x) = ${c}$, puis en déduire l'abscisse du sommet de la parabole.${NB}`,
answer: rep(al), hint1: 'Les deux solutions de l\'équation donnent deux points de la courbe à la même hauteur. Où est l\'axe de symétrie ?', hint2: `L'équation $f(x) = ${c}$ revient à $${poly([a, b, 0])} = 0$. Mets $x$ en facteur.`,
solution: `L'équation $f(x) = ${c}$ s'écrit $${poly([a, b, 0])} = 0$, soit $${fac(a, m, 0)} = 0$. Les solutions sont $0$ et $${m}$.\n\nCes deux nombres ont la même image : l'axe de symétrie passe par leur milieu, $\\dfrac{0 ${plus(m)}}{2} = ${nb(al)}$.\n\nLe sommet a pour abscisse $${nb(al)}$.`,
fautes: [{ a: rep(m), m: `Ce nombre a la même image que $0$ : il donne un point à la hauteur $${c}$. L'axe de symétrie passe à mi-chemin entre ces deux points.` },
{ a: rep(-al), m: `Vérifie la solution non nulle : remplace $x$ par ce nombre dans $${poly([a, b, 0])}$, tu dois trouver $0$.` },
{ a: '0', m: `$0$ est bien une solution de l'équation. Cherche l'autre, puis prends le milieu des deux.` },
{ a: rep(c), m: 'C\'est la hauteur commune aux deux points, une ordonnée. On demande une abscisse.' }]
});
},
() => {
const [a, u, v] = cherche(() => { const r = rnd(-5, 4, [0]); return [pick([1, -1, 2, -2, 0.5, -0.5]), r, r + rnd(2, 6)]; }, ([k, r, s]) => s && s < 6 && r !== -s && Math.abs(k) * (s - r) ** 2 / 4 <= 4.6 && Math.abs(k) * (s - r) ** 2 / 4 >= 1);
const e = (k, r, s) => `$f(x) = ${fac(k, r, s)}$`, al = (u + v) / 2;
return qcm({
title: 'Parabole et forme factorisée', skill: 'Associer une parabole à sa forme factorisée',
statement: `Voici la courbe d'une fonction $f$ du second degré. ${repere({ x: [-6, 6], y: [-5, 5], pasX: 1, pasY: 1, courbes: [{ f: (x) => a * (x - u) * (x - v), nom: 'f' }], points: [[u, 0, ''], [v, 0, '']], dit: `Parabole tournée vers le ${a > 0 ? 'haut' : 'bas'}. Elle coupe l'axe des abscisses en ${txt(u)} et ${txt(v)}.` })}Quelle peut être l'expression de $f(x)$ ?`,
bon: e(a, u, v), faux: melange([[e(a, -u, -v), `Remplace $x$ par $${u}$ dans cette expression : trouves-tu $0$ ? Le facteur $x - r$ s'annule en $r$, et $x + r$ en $-r$.`], [e(-a, u, v), 'Regarde le sens de la parabole, puis le signe du coefficient placé devant les parenthèses.'], [e(a, u, -v), `Remplace $x$ par $${v}$ dans cette expression : trouves-tu $0$ ?`], [e(a, -u, v), `Remplace $x$ par $${u}$ dans cette expression : trouves-tu $0$ ?`]]),
hint1: 'En quels nombres la fonction s\'annule-t-elle ? Quel est le sens de la parabole ?', hint2: 'La racine $x_1$ donne le facteur $x - x_1$. Le sens de la parabole donne le signe du coefficient $a$.',
solution: `La courbe coupe l'axe des abscisses en $${u}$ et $${v}$ : les facteurs sont $x ${plus(-u)}$ et $x ${plus(-v)}$. La parabole est tournée vers le ${a > 0 ? 'haut' : 'bas'} : le coefficient $a$ est ${a > 0 ? 'positif' : 'négatif'}.\n\nParmi les expressions proposées, seule ${e(a, u, v)} convient.${Number.isInteger(al) ? ` Le sommet le confirme : $f(${al}) = ${nb(-a * (v - u) ** 2 / 4)}$.` : ''}`
});
},
() => {
const [objet, p, m, F] = cherche(() => { const [t, l, h] = pick([['lampes', 60, 90], ['sacs en cuir', 90, 140], ['tabourets', 50, 80], ['vases', 40, 60]]); return [t, 5 * rnd(l / 5, h / 5), rnd(4, 20), 50 * rnd(2, 8)]; }, ([, x, y, z]) => (x - y) ** 2 / 4 > z * 1.6 && x - y !== z);
return exo({
title: 'Construire une fonction bénéfice', skill: 'Exprimer un bénéfice à partir d\'une recette et d\'un coût',
statement: `Un atelier fabrique et vend $x$ ${objet} par mois. Le coût de fabrication, en euros, est $C(x) = ${poly([1, m, F])}$. Chaque objet est vendu $${p}$ €.\n\nDonner le bénéfice mensuel $B(x)$, en euros, sous forme développée et réduite.${DEV}`,
answer: repPoly([-1, p - m, -F]), answerType: 'developpement',
hint1: 'Quel calcul relie le bénéfice, la recette et le coût ? Commence par exprimer la recette en fonction de $x$.', hint2: `La recette est $${p}x$. On en soustrait **tout** le coût : mets-le entre parenthèses.`,
solution: `Le bénéfice est la recette moins le coût :\n$$\\begin{aligned} B(x) &= ${p}x - (${poly([1, m, F])}) \\\\ &= ${p}x - x^2 - ${m}x - ${F} \\\\ &= ${poly([-1, p - m, -F])} \\end{aligned}$$\nLe signe moins change le signe de **chaque** terme de la parenthèse.`,
fautes: [{ a: [repPoly([-1, p + m, F]), repPoly([-1, p - m, F]), repPoly([-1, p + m, -F])], m: 'Le signe moins devant la parenthèse change le signe de tous les termes du coût, pas seulement du premier.' },
{ a: repPoly([1, m - p, F]), m: 'Tu as calculé le coût moins la recette. Un bénéfice est positif quand la recette dépasse le coût.' },
{ a: repPoly([-1, -m, p - F]), m: `$${p}$ € est le prix d'un seul objet. Quelle est la recette pour $x$ objets ?` },
{ a: repPoly([1, m + p, F]), m: 'Tu as additionné la recette et le coût. Pour un bénéfice, on soustrait le coût.' }]
});
}
],
3: [
() => {
const n = rnd(1, 4), N = prenom();
const [a, u, v] = cherche(() => [pick([2, 3, -2, -3]), rnd(-4, 4, [0]), rnd(-5, 5, [0])], ([k, r, s]) => distincts([r, s, -r, -s]) && Math.abs(k * s) !== Math.abs(r) && !(k === -2 && (r === -1 || s === -1)));
const b = -a * (u + v), c = a * u * v, w = n === 1 ? a * v : n === 2 ? -v : v, k = n === 1 ? 1 : a, sg = n === 3 ? -1 : 1;
const [i, j] = [sg * u, sg * w].sort((x, y) => x - y), pos = pick([true, false]), ext = (a > 0) === pos, dedans = n === 4 ? ext : !ext, S = (d, x, y) => (d ? `]${x} ; ${y}[` : `]-\\infty ; ${x}[ \\cup ]${y} ; +\\infty[`), [r1, r2] = [u, v].sort((x, y) => x - y);
const prod = (q) => `${q === 1 ? '' : `${q} \\times `}${q === 1 ? u : par(u)}`;
const lignes = [`Le terme constant donne $${prod(k)} \\times x_2 = ${c}$.`, `Donc l'autre racine est $x_2 = ${w}$.`, `La forme factorisée est $f(x) = ${fac(a, sg * u, sg * w)}$.`, `L'ensemble des solutions est $S = ${S(dedans, i, j)}$.`];
const pourquoi = [`Le terme constant d'une forme factorisée est $a \\times x_1 \\times x_2$, avec $a = ${a}$. Ce facteur $a$ a été oublié.`, `On divise $${c}$ par $${a * u}$ : le quotient est $${v}$, et non $${-v}$.`, `La racine $${u}$ donne le facteur $x ${plus(-u)}$, et la racine $${v}$ le facteur $x ${plus(-v)}$ : ils s'annulent en ces nombres.`, `$a = ${a}$ : $f(x)$ est ${a > 0 ? 'positif' : 'négatif'} à l'extérieur des racines et ${a > 0 ? 'négatif' : 'positif'} entre elles.`][n - 1];
return exo({
title: 'Étude de signe à contrôler', skill: 'Contrôler une factorisation et une étude de signe',
statement: `Soit $f(x) = ${poly([a, b, c])}$. On sait que $${u}$ est une racine de $f$. ${N.nom} factorise $f(x)$, puis résout $f(x) ${pos ? '>' : '<'} 0$.\n\n${lignes.map((l, x) => `**Ligne ${x + 1}** : ${l}`).join('\n\n')}\n\nCe travail contient une erreur. Quelle est la **première ligne fausse** ?\n\n*Écrire seulement son numéro.*`,
answer: String(n), hint1: 'Vérifie chaque ligne à partir de celles qui la précèdent, sans sauter d\'étape.', hint2: 'Contrôle dans l\'ordre : le produit des racines par $a$, la division, le signe des facteurs, puis le signe de $f(x)$ avec un nombre choisi entre les racines.',
solution: `La première ligne fausse est la **ligne ${n}**. ${pourquoi}\n\n**Travail corrigé.** $${prod(a)} \\times x_2 = ${c}$, donc $x_2 = ${v}$ et $f(x) = ${fac(a, u, v)}$. Comme $a = ${a}$, $f(x)$ est ${a > 0 ? 'positif' : 'négatif'} à l'extérieur des racines : $S = ${S(!ext, r1, r2)}$.`,
fautes: [{ a: ['1', '2', '3', '4'].filter((x) => x !== String(n)), m: 'Refais cette ligne à partir de celles qui la précèdent, puis vérifie toutes les autres. On cherche la première qui n\'est pas juste.' }]
});
},
() => {
if (pick([0, 1])) {
const [u, v, h] = cherche(() => [...pick([[1, 3], [1, 4], [1, 5], [2, 4], [0.5, 2.5], [0.5, 3.5], [0.5, 4.5], [1.5, 3.5]]), rnd(0, 3)], ([x, y]) => distincts([x, y, y - x, x + y, (x + y) / 2]));
const b = 5 * (u + v), k = h + 5 * u * v, m = (u + v) / 2;
return exo({
title: 'Au-dessus d\'une hauteur donnée', skill: 'Résoudre une inéquation du type f(x) > k dans une situation',
statement: `On lance une fusée à eau. Au bout de $t$ secondes, sa hauteur en mètres est $h(t) = ${poly([-5, b, h], 't')}$. Elle atteint la hauteur de $${nb(k)}$ m pour la première fois à l'instant $t = ${nb(u)}$.\n\nPendant combien de secondes est-elle à plus de $${nb(k)}$ m de hauteur ?${NB}`,
answer: rep(v - u), hint1: 'La fusée passe deux fois à cette hauteur : en montant, puis en descendant. À quels instants ?', hint2: `Pose $h(t) - ${nb(k)} = ${poly([-5, b, h - k], 't')}$. Tu connais une racine : cherche l'autre avec le terme constant.`,
solution: `La hauteur dépasse $${nb(k)}$ m quand $h(t) - ${nb(k)} > 0$, avec $h(t) - ${nb(k)} = ${poly([-5, b, h - k], 't')}$.\n\nUne racine est $${nb(u)}$. L'autre vérifie $-5 \\times ${nb(u)} \\times t_2 = ${nb(h - k)}$, donc $t_2 = ${nb(v)}$.\n\nComme $a = -5 < 0$, l'expression est positive **entre** les racines. La durée est $${nb(v)} - ${nb(u)} = ${nb(v - u)}$ s.`,
fautes: [{ a: rep(v), m: `C'est l'instant où la fusée repasse à $${nb(k)}$ m en descendant. Elle n'était pas à plus de $${nb(k)}$ m dès le départ.` }, { a: rep(m), m: 'C\'est l\'instant où la fusée est au plus haut. On demande la durée entre deux passages à la même hauteur.' }, { a: rep(u + v), m: 'C\'est la somme des deux instants. Une durée est la différence entre deux instants.' }, { a: rep(u), m: 'C\'est l\'instant du premier passage, donné dans l\'énoncé. Cherche l\'instant du second.' }]
});
}
const [a, u, v] = cherche(() => [pick([0.1, 0.2]), rnd(1, 4), rnd(5, 11)], ([k, x, y]) => k * x * y >= 1 && k * (x + y) ** 2 / 4 <= 6 && distincts([x, y, y - x, x + y, (x + y) / 2]));
const D = u + v, k = Math.round(a * u * v * 10) / 10;
return exo({
title: 'Au-dessus d\'une hauteur donnée', skill: 'Résoudre une inéquation du type f(x) > k dans une situation',
statement: `Un arroseur projette un jet d'eau. À $x$ mètres de l'arroseur, la hauteur du jet, en mètres, est $h(x) = ${poly([-a, Math.round(a * D * 10) / 10, 0])}$. Le jet atteint la hauteur de $${nb(k)}$ m pour la première fois à $x = ${u}$.\n\nSur quelle largeur, en mètres et mesurée au sol, le jet passe-t-il à plus de $${nb(k)}$ m de hauteur ?${NB}`,
answer: rep(v - u), hint1: 'Le jet passe deux fois à cette hauteur : en montant, puis en descendant. À quelles distances ?', hint2: `Le jet part du sol en $x = 0$ et retombe en $x = ${D}$. Utilise la symétrie de la parabole, ou étudie $h(x) - ${nb(k)}$.`,
solution: `Le jet touche le sol quand $h(x) = 0$, soit $${nb(-a)}x(x - ${D}) = 0$ : en $0$ et en $${D}$. L'axe de symétrie est donc $x = ${nb(D / 2)}$.\n\nLe point symétrique de $${u}$ est $${D} - ${u} = ${v}$ : le jet est aussi à $${nb(k)}$ m de hauteur en $x = ${v}$.\n\nLa parabole est tournée vers le bas : elle est au-dessus de cette hauteur **entre** $${u}$ et $${v}$. La largeur est $${v} - ${u} = ${v - u}$ m.`,
fautes: [{ a: rep(v), m: `C'est la distance où le jet repasse à $${nb(k)}$ m en descendant. Près de l'arroseur, il était encore plus bas.` }, { a: rep(D / 2), m: 'C\'est l\'endroit où le jet est le plus haut. On demande la largeur entre deux points à la même hauteur.' }, { a: rep(D), m: 'C\'est la portée du jet, du départ au sol. On ne veut que la partie assez haute.' }, { a: rep(u), m: 'C\'est la distance du premier passage, donnée dans l\'énoncé. Cherche celle du second.' }]
});
},
() => {
const [a, al, c] = cherche(() => [pick([1, 1, 2, 3, -1, -2]), rnd(-5, 5, [0]), rnd(-9, 9, [0])], ([k, x, d]) => Math.abs(d - k * x * x) < 40 && d !== k * x * x && !(k === 2 && x === 3 && d === 7) && x !== d);
const b = -2 * a * al, be = c - a * al * al, sens = a > 0 ? 'minimum' : 'maximum';
return exo({
title: 'Sommet d\'une forme développée', skill: 'Déterminer les coordonnées du sommet sans formule',
statement: `Soit $f(x) = ${poly([a, b, c])}$. Déterminer les coordonnées du sommet de la parabole.\n\n*Écrire le couple, par exemple $(4 ; -7)$.*`,
answer: `(${al};${be})`, hint1: 'Cherche deux nombres qui ont la même image : l\'axe de symétrie passe au milieu.', hint2: `Résous $f(x) = ${c}$ : l'équation devient $${poly([a, b, 0])} = 0$.`,
solution: `On cherche les nombres qui ont la même image que $0$. L'équation $f(x) = ${c}$ s'écrit $${poly([a, b, 0])} = 0$, soit $${fac(a, 2 * al, 0)} = 0$ : les solutions sont $0$ et $${2 * al}$.\n\nL'axe passe au milieu : le sommet a pour abscisse $${al}$. Son ordonnée est :\n$$f(${al}) = ${a * al * al} ${plus(b * al)} ${plus(c)} = ${be}$$\nLe sommet est $(${al} ; ${be})$. Comme $a = ${a}$, c'est un ${sens}.`,
fautes: [{ a: `(${2 * al};${c})`, m: `Ce point est à la même hauteur que $(0 ; ${c})$. L'axe de symétrie passe à mi-chemin entre ces deux points.` },
{ a: `(0;${c})`, m: 'C\'est le point où la courbe coupe l\'axe des ordonnées. Il ne serait le sommet que s\'il n\'y avait pas de terme en $x$.' },
{ a: `(${-al};${a * al * al - b * al + c})`, m: `Vérifie l'équation $${poly([a, b, 0])} = 0$ : remplace $x$ par ta solution non nulle, tu dois trouver $0$.` }]
});
},
() => {
const a = rnd(-6, 6, [0, 1, -1]), c = rnd(-9, 9, [0]), dr = pick([true, false]), I = dr ? '[0 ; +\\infty[' : ']-\\infty ; 0]', cr = (a > 0) === dr;
return ordre({
titre: 'Sens de variation démontré avec le taux', competence: 'Démontrer un sens de variation avec le taux de variation',
sujet: `On veut démontrer que la fonction $f$ définie par $f(x) = ${poly([a, 0, c])}$ est strictement ${cr ? 'croissante' : 'décroissante'} sur $${I}$.`, redaction: true,
etapes: [`On prend deux nombres $x_1$ et $x_2$ dans $${I}$, avec $x_1 < x_2$.`,
`On écrit le taux de variation de $f$ entre ces deux nombres : $\\dfrac{${a}x_2^2 ${plus(c)} - (${a}x_1^2 ${plus(c)})}{x_2 - x_1}$.`,
`On réduit ce numérateur, puis on le factorise : $\\dfrac{${a}(x_2 - x_1)(x_2 + x_1)}{x_2 - x_1}$.`,
`On simplifie cette fraction par $x_2 - x_1$, qui n'est pas nul : il reste $${a}(x_2 + x_1)$.`,
`Or $x_2 + x_1$ est strictement ${dr ? 'positif' : 'négatif'} sur $${I}$ : ce produit est donc strictement ${cr ? 'positif' : 'négatif'}.`],
retenir: `Tous les taux de variation sont strictement ${cr ? 'positifs' : 'négatifs'} sur $${I}$ : $f$ y est strictement ${cr ? 'croissante' : 'décroissante'}.`,
indice: 'On part de deux nombres quelconques de l\'intervalle, on transforme leur taux de variation, et on étudie son signe à la fin.'
});
}
],
4: [
() => {
const [quoi, lieu, p, q, k] = cherche(() => {
const [t, l, x, y, z] = pick([['un billet', 'Un cinéma', () => rnd(5, 8), () => 10 * rnd(12, 40), [10, 20]], ['un tee-shirt', 'Une boutique', () => rnd(10, 16), () => 10 * rnd(4, 12), [2, 4, 5]], ['une entrée', 'Un parc de loisirs', () => rnd(12, 20), () => 20 * rnd(15, 40), [10, 20]]]);
return [t, l, x(), y(), pick(z)];
}, ([, , x, y, z]) => y % z === 0 && (y / z - x) % 2 === 0 && y / z - x >= 4 && y / z - x <= x * 1.3);
const M = q / k, al = (M - p) / 2, best = p + al, R = best * (q - k * al);
return exo({
title: 'Prix de vente le plus avantageux', skill: 'Modéliser une recette et trouver son maximum',
statement: `${lieu} vend $${q}$ ${quoi.replace(/^une? /, '').replace(/^billet/, 'billets').replace(/^tee-shirt/, 'tee-shirts').replace(/^entrée/, 'entrées')} par jour à $${p}$ € l'unité. Une étude montre que chaque augmentation de $1$ € fait perdre $${k}$ ventes par jour.\n\nQuel prix de vente, en euros, donne la plus grande recette ?${NB}`,
answer: rep(best), hint1: 'Note $x$ le nombre d\'augmentations de $1$ €. Quel est alors le prix ? Et le nombre de ventes ?', hint2: `La recette est $R(x) = (${p} + x)(${q} - ${k}x)$. Cherche les deux valeurs de $x$ qui l'annulent, puis leur milieu.`,
solution: `On note $x$ le nombre d'augmentations de $1$ €. Le prix est $${p} + x$ et le nombre de ventes $${q} - ${k}x$ :\n$$R(x) = (${p} + x)(${q} - ${k}x)$$\nCette recette s'annule pour $x = ${-p}$ et pour $x = ${M}$. Le coefficient de $x^2$ est $-${k}$, négatif : la recette a un maximum, atteint au milieu des racines, $\\dfrac{${-p} + ${M}}{2} = ${al}$.\n\nLe meilleur prix est $${p} + ${al} = ${best}$ €. La recette est alors $${best} \\times ${q - k * al} = ${nb(R)}$ €, au lieu de $${nb(p * q)}$ €.`,
fautes: [{ a: rep(al), m: 'C\'est l\'augmentation à appliquer. On demande le prix de vente après cette augmentation.' }, { a: rep(M), m: 'Avec cette valeur de $x$, il n\'y a plus aucune vente : la recette est nulle. Le maximum est ailleurs.' }, { a: rep(R), m: 'C\'est la recette maximale. On demande le prix qui permet de l\'obtenir.' }, { a: rep(p + M), m: 'À ce prix, il n\'y a plus aucune vente : la recette est nulle.' }, { a: rep(M / 2), m: `Le milieu se prend entre les **deux** racines de la recette. Le facteur $${p} + x$ en donne une, négative.` }]
});
},
() => {
const [D, H] = cherche(() => [2 * rnd(4, 20), 2 * rnd(4, 20)], ([x, y]) => x !== y && x / y <= 2 && y / x <= 1.5 && Math.abs(y / x * 20 - Math.round(y / x * 20)) < 1e-9);
const r = H / D, best = D * H / 4, u = Math.min(230 / D, 190 / H), X = 0.36 * D, Y = H - r * X, P = (x, y) => [x * u, -y * u], c = P(D / 3, H / 3);
const F = fig(`Triangle ABC rectangle en A, avec AB = ${D} cm et AC = ${H} cm. Le rectangle AMNP est à l'intérieur : M est sur le côté AB, N sur le côté BC, P sur le côté AC. La longueur AM est notée x.`,
rect(0, -Y * u, X * u, Y * u, { fond: C.bleu, f: 0.2, c: C.bleu }) + polygone([P(0, 0), P(D, 0), P(0, H)]) + nom(P(0, 0), 'A', c) + nom(P(D, 0), 'B', c) + nom(P(0, H), 'C', c) + T(X * u, 18, 'M') + T(X * u + 12, -Y * u - 5, 'N') + T(-13, -Y * u + 5, 'P') + T(X * u / 2, 16, 'x', { c: C.bleu }));
return exo({
title: 'Le plus grand rectangle dans un triangle', skill: 'Optimiser une aire dans une figure',
statement: `Dans une chute de tissu triangulaire $ABC$, rectangle en $A$, on découpe un rectangle $AMNP$. On donne $AB = ${D}$ cm et $AC = ${H}$ cm.${F}On pose $AM = x$, avec $0 \\leqslant x \\leqslant ${D}$. On admet que $MN = ${H} - ${nb(r) === '1' ? '' : nb(r)}x$.\n\nQuelle est l'aire maximale du rectangle, en cm² ?${NB}`,
answer: rep(best), hint1: 'Exprime l\'aire du rectangle en fonction de $x$. Pour quelles valeurs de $x$ est-elle nulle ?', hint2: `L'aire est $x(${H} - ${nb(r)}x)$. Elle est nulle en $0$ et en $${D}$ : où est son maximum ?`,
solution: `L'aire du rectangle est $AM \\times MN$ :\n$$\\mathcal{A}(x) = x(${H} - ${nb(r)}x)$$\nElle est nulle pour $x = 0$ et pour $x = ${D}$, car $${nb(r)} \\times ${D} = ${H}$. Le coefficient de $x^2$ est $-${nb(r)}$, négatif : il y a un maximum, atteint au milieu, en $x = ${D / 2}$.\n\nAlors $MN = ${H} - ${nb(r)} \\times ${D / 2} = ${H / 2}$, et l'aire maximale est $${D / 2} \\times ${H / 2} = ${best}$ cm². C'est la moitié de l'aire du triangle.`,
fautes: [{ a: rep(D / 2), m: 'C\'est la valeur de $x$ qui donne le maximum. Il reste à calculer l\'aire du rectangle.' }, { a: rep(H / 2), m: 'C\'est une des deux dimensions du rectangle. Il reste à calculer l\'aire.' }, { a: rep(D * H / 2), m: 'C\'est l\'aire du triangle entier. Le rectangle n\'en occupe qu\'une partie.' }, { a: rep(D * H), m: 'C\'est le produit des deux côtés de l\'angle droit. Le rectangle est à l\'intérieur du triangle : il est bien plus petit.' }]
});
},
() => {
const [D, H, w, y] = cherche(() => { const d = pick([8, 10, 10, 12, 16, 20]), h = d === 20 ? rnd(20, 24) / 2 : d === 16 ? rnd(8, 10) : rnd(10, 16) / 2, l = pick([2, 3, 4, 6]), e = (d - l) / 2; return [d, h, l, Math.round(4 * h * e * (d - e) / d / d * 1e6) / 1e6]; }, ([d, h, l, z]) => l < d * 0.6 && l !== d / 2 && Math.abs(z * 100 - Math.round(z * 100)) < 1e-6 && z >= 3 && h / d >= 0.5 && h - z > 0.2 && h / d <= 0.8 && distincts([z, h, (d - l) / 2, 4 * h * l * (d - l) / d / d, 2 * h * l * (d - l / 2) / d / d]));
const e = (D - w) / 2, a = -4 * H / D / D, u = Math.min(24, 300 / D), P = (x, z) => [x * u, -z * u], arc = Array.from({ length: 41 }, (_, i) => P(D * i / 40, a * (D * i / 40) * (D * i / 40 - D))), as = -a, bas = 0.86 * y;
const F = fig(`Coupe d'un tunnel en forme de parabole, large de ${D} m au sol et haut de ${txt(H)} m en son milieu. Un convoi rectangulaire, large de ${w} m, est placé au centre.`,
ligne(arc, { c: C.bleu, w: 3 }) + L(-14, 0, D * u + 14, 0) + rect(e * u, -bas * u, w * u, bas * u, { fond: C.orange, f: 0.25, c: C.orange }) + T(D * u / 2, -bas * u / 2 + 5, `${w} m`, { h: 1 })
+ L(0, 14, D * u, 14, { c: C.gris, w: 1.4 }) + L(0, 9, 0, 19, { c: C.gris, w: 1.4 }) + L(D * u, 9, D * u, 19, { c: C.gris, w: 1.4 }) + T(D * u / 2, 34, `${D} m`, { c: C.bleu }));
const coef = Number.isInteger(as * 1000) ? nb(-as) : `-${G.atelier.fr(8 * H, 2 * D * D)}`;
return exo({
title: 'Hauteur disponible sous un tunnel', skill: 'Déterminer une fonction du second degré, puis l\'utiliser',
statement: `Un tunnel a la forme d'une parabole. Il est large de $${D}$ m au sol et haut de $${nb(H)}$ m en son milieu. Un convoi rectangulaire large de $${w}$ m roule exactement au centre.${F}Quelle hauteur, en mètres, ce convoi ne doit-il pas dépasser ?\n\n*Ne pas arrondir.*`,
answer: rep(y), hint1: 'Place un repère dont l\'origine est le pied gauche du tunnel. Quelles sont les racines de la fonction ? À quelles abscisses sont les bords du convoi ?', hint2: `La hauteur du tunnel est $f(x) = ax(x - ${D})$, avec $f(${D / 2}) = ${nb(H)}$. Le bord gauche du convoi est à $\\dfrac{${D} - ${w}}{2}$ m du pied du tunnel.`,
solution: `On prend pour origine le pied gauche du tunnel : $f(x) = ax(x - ${D})$.\n\nLe sommet donne $a \\times ${D / 2} \\times (${-D / 2}) = ${nb(H)}$, donc $a = ${coef}$.\n\nLe bord gauche du convoi a pour abscisse $\\dfrac{${D} - ${w}}{2} = ${nb(e)}$. La hauteur du tunnel y est :\n$$f(${nb(e)}) = ${coef} \\times ${nb(e)} \\times (${nb(e - D)}) = ${nb(y)}$$\nPar symétrie, c'est la même hauteur au bord droit. Entre les deux, le tunnel est plus haut : le convoi ne doit pas dépasser $${nb(y)}$ m.`,
fautes: [{ a: rep(H), m: 'C\'est la hauteur au milieu du tunnel. Les bords du convoi passent là où le tunnel est moins haut.' }, { a: rep(Math.round(-a * w * (D - w) * 1e4) / 1e4), m: `Tu as calculé la hauteur à $${w}$ m du pied du tunnel. Le convoi est centré : à quelle distance du pied se trouve son bord ?` }, { a: rep(Math.round(-a * w / 2 * (D - w / 2) * 1e4) / 1e4), m: `Tu as calculé la hauteur à $${nb(w / 2)}$ m du pied du tunnel. C'est la distance entre le bord du convoi et le **milieu** du tunnel.` }, { a: rep(e), m: 'C\'est la distance entre le pied du tunnel et le bord du convoi. Il reste à calculer la hauteur du tunnel à cet endroit.' }].filter((g) => g.a !== rep(y))
});
},
() => {
const moins1 = pick([true, false]), baisse = pick([true, false]);
const [b, c, n] = cherche(() => { const x = rnd(-5, 5), y = rnd(7, 60), f = (t) => t * t + x * t - y; let k = 0; while (f(k) < 0) k++; return [x, y, k]; }, ([x, y, k]) => k > 2 && k < 11 && distincts([k, k - 1, 0, k * k + x * k - y, y - k * k - x * k, (k - 1) ** 2 + x * (k - 1) - y, y - (k - 1) ** 2 - x * (k - 1)]) && ![x * x + 4 * y].some((d) => Number.isInteger(Math.sqrt(d))) && !(x === 2 && y === 10));
const s = baisse ? -1 : 1, f = (t) => s * (t * t + b * t - c), py = (k) => (Math.abs(k) === 1 ? 'x' : `${Math.abs(k)}*x`);
const code = `${baisse ? '-' : ''}x**2${b ? ` ${s * b < 0 ? '-' : '+'} ${py(b)}` : ''} ${baisse ? '+' : '-'} ${c}`, P = poly([s, s * b, -s * c]), val = moins1 ? n - 1 : n, op = baisse ? '>' : '<';
return exo({
title: 'Balayage en Python', skill: 'Encadrer une racine à l\'aide d\'une boucle',
statement: `On cherche à encadrer une racine de $f(x) = ${P}$ avec ce programme.${programme(['def f(x):', `    return ${code}`, '', 'x = 0', `while f(x) ${op} 0:`, '    x = x + 1', moins1 ? 'print(x - 1)' : 'print(x)'], 'python')}Quel nombre le programme affiche-t-il ?${NB}`,
answer: String(val), hint1: 'À chaque tour, $x$ augmente de $1$. Quelle est la première valeur de $x$ pour laquelle la condition de la boucle est fausse ?', hint2: `Fais un tableau de valeurs de $f(x)$ pour $x = 0$, $1$, $2$… et arrête-toi quand $f(x)$ change de signe. Relis ensuite la dernière ligne du programme.`,
solution: `La boucle continue tant que $f(x) ${op} 0$. On calcule les images une par une, jusqu'au changement de signe :\n\n| $x$ | $${n - 2}$ | $${n - 1}$ | $${n}$ |\n|---|---|---|---|\n| $f(x)$ | $${f(n - 2)}$ | $${f(n - 1)}$ | $${f(n)}$ |\n\nLa boucle s'arrête avec $x = ${n}$. ${moins1 ? `Le programme affiche $x - 1$, soit $${n - 1}$.` : `Le programme affiche $${n}$.`}\n\nLa racine positive de $f$ est donc comprise entre $${n - 1}$ et $${n}$.`,
fautes: [{ a: String(moins1 ? n : n - 1), m: moins1 ? 'C\'est la valeur de $x$ à la sortie de la boucle. Relis la dernière ligne du programme.' : 'Pour cette valeur de $x$, la condition est encore vraie : la boucle fait un tour de plus.' }, { a: String(f(n)), m: 'C\'est l\'image du dernier nombre testé. Le programme affiche-t-il $f(x)$ ?' }, { a: String(f(n - 1)), m: 'C\'est une image. Le programme affiche-t-il $f(x)$ ?' }, { a: '0', m: 'C\'est la valeur de $x$ au départ. La boucle la modifie tant que sa condition est vraie.' }].filter((g) => g.a !== String(val))
});
},
() => {
const [al, d, k, m] = cherche(() => [rnd(-3, 5), rnd(2, 5), rnd(-8, 8, [0]), rnd(-8, 8, [0])], ([x, , y, z]) => y !== z && x !== 0 && Math.abs(y - z) > 2 && !(x === 2 && y === 3)), p = al - d, q0 = al + d, min = m < k;
const [v1, v2, v3, v4, v5] = cherche(() => Array.from({ length: 5 }, () => rnd(0, 1) === 1), (l) => l.slice(0, 4).filter(Boolean).length > 0 && l.slice(0, 4).filter(Boolean).length < 4);
const j = cherche(() => rnd(1, 6), (x) => x !== d), g = rnd(1, 3), racines = min ? m < 0 : m > 0;
const faux1 = pick([d, q0, 2 * al].filter((x) => x !== al));
const P = melange([
{ t: `La droite d'équation $x = ${v1 ? al : faux1}$ est l'axe de symétrie de la parabole.`, v: v1, p: `$${p}$ et $${q0}$ ont la même image : l'axe passe par leur milieu, $${al}$.` },
{ t: `$f$ admet un ${(v2 ? min : !min) ? 'minimum' : 'maximum'}.`, v: v2, p: `Le sommet a pour ordonnée $${m}$, ${min ? 'plus petite' : 'plus grande'} que $${k}$ : la parabole est tournée vers le ${min ? 'haut' : 'bas'}.` },
v3 ? { t: `$f(${al - j}) = f(${al + j})$`, v: true, p: `$${al - j}$ et $${al + j}$ sont symétriques par rapport à $${al}$.` } : { t: `$f(${p - g}) = f(${q0 - g})$`, v: false, p: `Le milieu de $${p - g}$ et $${q0 - g}$ n'est pas $${al}$ : ces nombres ne sont pas symétriques.` },
v4 ? { t: `L'équation $f(x) = ${k}$ a exactement deux solutions.`, v: true, p: `Les solutions sont $${p}$ et $${q0}$, et une parabole n'atteint jamais plus de deux fois la même hauteur.` } : { t: `L'équation $f(x) = ${m}$ a exactement deux solutions.`, v: false, p: `$${m}$ est l'ordonnée du sommet : cette hauteur n'est atteinte qu'une fois.` },
{ t: `La parabole ${v5 ? 'coupe' : 'ne coupe pas'} l'axe des abscisses.`, v: v5 === racines, p: racines ? `Le sommet, d'ordonnée $${m}$, est ${min ? 'en dessous' : 'au-dessus'} de l'axe et la parabole est tournée vers le ${min ? 'haut' : 'bas'} : elle le coupe deux fois.` : `Le ${min ? 'minimum' : 'maximum'} de $f$ est $${m}$ : toute la courbe est ${min ? 'au-dessus' : 'en dessous'} de l'axe.` }
]);
return multi({
titre: 'Déduire sans connaître l\'expression', competence: 'Exploiter la symétrie d\'une parabole',
sujet: `Une fonction $f$ du second degré vérifie $f(${p}) = ${k}$, $f(${al}) = ${m}$ et $f(${q0}) = ${k}$. On ne connaît pas son expression.`, question: 'Quelles affirmations sont vraies ?', propositions: P,
indice: 'Deux des trois nombres ont la même image. Que peut-on en déduire pour l\'axe de symétrie ?', indice2: 'Place les trois points dans un repère et trace l\'allure de la parabole.'
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["1T4"] = "0bdfab";
