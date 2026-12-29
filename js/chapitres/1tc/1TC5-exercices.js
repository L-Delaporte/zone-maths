// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/premiereVoiesGenerators.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementsLycee.js, js/familles/1TC1.js, js/familles/1TC2.js, js/familles/1TC3.js, js/familles/1TC4.js, js/familles/1TC5.js, js/familles/1TC6.js : ne pas modifier.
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
_1TC5_fx(r) { return r === 0 ? 'x' : `x ${r < 0 ? '+' : '-'} ${this.dec(Math.abs(r), 4)}`; },
_1TC5_fact(a, x1, x2) {
const c = a === 1 ? '' : a === -1 ? '-' : this.dec(a, 4);
if (x1 === 0) return `${c}x(${this._1TC5_fx(x2)})`;
if (x2 === 0) return `${c}x(${this._1TC5_fx(x1)})`;
return `${c}(${this._1TC5_fx(x1)})(${this._1TC5_fx(x2)})`;
},
_1TC5_factIn(a, x1, x2) {
const c = a === 1 ? '' : a === -1 ? '-' : this.decText(a, 4);
const f = (r) => (r === 0 ? 'x' : `x${r < 0 ? '+' : '-'}${this.decText(Math.abs(r), 4)}`);
if (x1 === 0) return `${c}x(${f(x2)})`;
if (x2 === 0) return `${c}x(${f(x1)})`;
return `${c}(${f(x1)})(${f(x2)})`;
},
_1TC5_tri(a, b, c) {
const lead = a === 1 ? '' : a === -1 ? '-' : this.dec(a, 4);
let s = `${lead}x^2`;
if (b) s += ` ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : this.dec(Math.abs(b), 4)}x`;
if (c) s += ` ${c < 0 ? '-' : '+'} ${this.dec(Math.abs(c), 4)}`;
return s;
},
_1TC5_roots(min = -6, max = 7) {
let x1; let x2;
do { x1 = this.randInt(min, max); x2 = this.randInt(min, max); } while (x1 === x2);
return x1 < x2 ? [x1, x2] : [x2, x1];
},
gen_1TC5(tier) {
const g4 = this._g4X('1TC5', tier, 4);
if (g4) return g4;
const T = '1TC5';
const D = (x) => this.dec(x, 4);
const I = (x) => this._int(x);
const pr = (x) => (x < 0 ? `(${D(x)})` : D(x));
const F = (a, x1, x2) => this._1TC5_fact(a, x1, x2);
const val = (a, x1, x2, x) => this._r(a * (x - x1) * (x - x2));
const NEG = '\\left]-\\infty ; ';
const POS = ' ; +\\infty\\right[';
const ca = (p) => (p === 1 ? 'a' : p === -1 ? '-a' : `${p}a`);
const COUPLE = 'Saisir les coordonnées sous la forme (x ; y), par exemple (2 ; -4,5).';
if (tier === 1) {
const fam = this.randInt(0, 3);
if (fam === 0) {
const [x1, x2] = this._1TC5_roots();
const a = this.randChoice([-3, -2, -1, 2, 3, 4, 5, -0.5, 0.5]);
const sw = Math.random() < 0.5;
const fx = sw ? F(a, x2, x1) : F(a, x1, x2);
return this._xa('keep', T, 1, 'Racines d\'une forme factorisée',
'Lire les racines d\'une fonction donnée sous forme factorisée',
`On considère la fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = ${fx}$. Quelles sont les solutions de l'équation $f(x) = 0$ ?`,
`$${x1}$ et $${x2}$`,
[`$${-x2}$ et $${-x1}$`, a === x1 || a === x2 ? `$${D(a)}$ seulement` : `$${D(a)}$, $${x1}$ et $${x2}$`,`$${x1}$ et $${-x2}$`, `$${-x1}$ et $${x2}$`],
'Un produit de facteurs est nul si, et seulement si, l\'un de ses facteurs est nul ; le coefficient constant devant les parenthèses ne s\'annule jamais.',
`Résous séparément $${this._1TC5_fx(x1)} = 0$ et $${this._1TC5_fx(x2)} = 0$.`,
`D'après la règle du produit nul, $f(x) = 0$ lorsque $${this._1TC5_fx(x1)} = 0$, soit $x = ${x1}$, ou lorsque $${this._1TC5_fx(x2)} = 0$, soit $x = ${x2}$. Le facteur $${D(a)}$ n'est jamais nul. Les solutions sont $${x1}$ et $${x2}$.`
);
}
if (fam === 1) {
const a = this.randChoice([-3, -2, -1, -0.5, 0.5, 1, 2, 4]);
const c = this.randChoice([-6, -4, -3, -1, 0, 1, 2, 5, 7]);
const up = a > 0;
const top = `$\\left(0 ; ${c}\\right)$`;
return this._xa('keep', T, 1, 'Allure d\'une parabole',
'Associer une parabole à une fonction x ↦ ax² + c',
`La courbe représentative de la fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = ${this._1TC5_tri(a, 0, c)}$ est une parabole. Laquelle de ces descriptions est correcte ?`,
`Parabole tournée vers ${up ? 'le haut' : 'le bas'}, de sommet ${top}`,
[`Parabole tournée vers ${up ? 'le bas' : 'le haut'}, de sommet ${top}`, `Parabole tournée vers ${up ? 'le haut' : 'le bas'}, de sommet $\\left(${c} ; 0\\right)$`, `Parabole tournée vers ${up ? 'le bas' : 'le haut'}, de sommet $\\left(0 ; ${D(a)}\\right)$`],
'L\'orientation de la parabole dépend du signe du coefficient de $x^2$ ; la courbe est symétrique par rapport à l\'axe des ordonnées, donc son sommet a pour abscisse $0$.',
`Le coefficient de $x^2$ vaut $${D(a)}$ ; calcule ensuite $f(0)$.`,
`Le coefficient de $x^2$ est $${D(a)}$, ${up ? 'positif : la parabole est tournée vers le haut' : 'négatif : la parabole est tournée vers le bas'}. Elle est symétrique par rapport à l'axe des ordonnées et $f(0) = ${c}$ : le sommet est ${top}${up ? ', point le plus bas de la courbe' : ', point le plus haut de la courbe'}.`
);
}
if (fam === 2) {
const [x1, x2] = this._1TC5_roots(-5, 6);
const a = this.randChoice([-3, -2, -1, 2, 3, 0.5]);
let x0; do { x0 = this.randInt(-4, 7); } while (x0 === x1 || x0 === x2);
const ans = val(a, x1, x2, x0);
return this._xa([this.decText(ans), this._VAL], T, 1, 'Image par une forme factorisée',
'Calculer une image à partir de la forme factorisée',
`On considère la fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = ${F(a, x1, x2)}$. Calculer $f(${x0})$.`,
`$${D(ans)}$`,
[`$${D(-ans)}$`, `$${D(this._r((x0 - x1) * (x0 - x2)))}$`, `$${D(this._r(a * (x0 + x1) * (x0 + x2)))}$`, `$${D(this._r(a * (x0 - x1) + (x0 - x2)))}$`],
'On remplace $x$ par la valeur donnée dans chaque facteur, puis on multiplie les nombres obtenus (attention aux signes).',
`Calcule d'abord chacune des parenthèses pour $x = ${x0}$.`,
`$f(${x0}) = ${D(a)} \\times ${pr(x0 - x1)} \\times ${pr(x0 - x2)} = ${D(ans)}$.`
);
}
const [x1, x2] = this._1TC5_roots(-5, 6);
const a = this.randChoice([-3, -2, -1, 1, 2, 3]);
const up = a > 0;
const opp = x1 === -x2;
const sq = (k) => `${k === 1 ? '' : k === -1 ? '-' : D(k)}(x^2 + ${x2 * x2})`;
const wrong = opp ? [F(-a, x1, x2), sq(a), sq(-a)] : [F(-a, x1, x2), F(a, -x1, -x2), F(-a, -x1, -x2)];
return this._xa('keep', T, 1, 'Expression d\'une parabole décrite',
'Associer une parabole à une forme factorisée',
`Une parabole tournée vers ${up ? 'le haut' : 'le bas'} coupe l'axe des abscisses aux points d'abscisses $${x1}$ et $${x2}$. Laquelle de ces fonctions peut-elle représenter ?`,
`$f(x) = ${F(a, x1, x2)}$`,
wrong.map((w) => `$f(x) = ${w}$`),
'Les abscisses des points d\'intersection avec l\'axe des abscisses sont les racines ; le signe du coefficient placé devant les parenthèses donne l\'orientation de la parabole.',
`Cherche une expression qui s'annule en $${x1}$ et en $${x2}$, puis regarde le signe du coefficient devant les parenthèses.`,
`$${F(a, x1, x2)}$ s'annule pour $x = ${x1}$ et pour $x = ${x2}$ (produit nul), et son coefficient $${a}$ est ${up ? 'positif : la parabole est tournée vers le haut' : 'négatif : la parabole est tournée vers le bas'}. ${opp ? `En revanche, $x^2 + ${x2 * x2}$ est toujours strictement positif : $${sq(a)}$ et $${sq(-a)}$ ne s'annulent jamais.` : `L'expression $${F(a, -x1, -x2)}$, elle, s'annule en $${-x1}$ et en $${-x2}$.`}`
);
}
if (tier === 2) {
const fam = this.randInt(0, 3);
const [x1, x2] = this._1TC5_roots();
const a = this.randChoice([-3, -2, -1, -0.5, 0.5, 1, 2, 3]);
const al = this._r((x1 + x2) / 2);
const be = val(a, x1, x2, al);
if (fam === 0) {
return this._xa([this.decText(al), this._VAL], T, 2, 'Abscisse du sommet',
'Déterminer l\'axe de symétrie d\'une parabole',
`On considère $f(x) = ${F(a, x1, x2)}$. Quelle est l'abscisse du sommet de la parabole représentant $f$ ?`,
`$${D(al)}$`,
[`$${D(-al)}$`, `$${D(this._r((x2 - x1) / 2))}$`, `$${D(x1 + x2)}$`, `$${D(be)}$`],
'La parabole est symétrique par rapport à la droite verticale qui passe au milieu des deux racines : l\'abscisse du sommet est la moyenne des racines.',
`Les racines sont $${x1}$ et $${x2}$ ; calcule leur moyenne.`,
`$f$ s'annule en $${x1}$ et en $${x2}$. Par symétrie, l'abscisse du sommet est $\\alpha = \\frac{${x1} + ${pr(x2)}}{2} = ${D(al)}$ ; l'axe de symétrie est la droite d'équation $x = ${D(al)}$.`
);
}
if (fam === 1) {
return this._xa([`(${this.decText(al)};${this.decText(be)})`, COUPLE], T, 2, 'Coordonnées du sommet',
'Déterminer le sommet d\'une parabole',
`On considère $f(x) = ${F(a, x1, x2)}$. Quelles sont les coordonnées du sommet $S$ de la parabole représentant $f$ ?`,
`$S\\left(${D(al)} ; ${D(be)}\\right)$`,
[`$S\\left(${D(al)} ; ${D(-be)}\\right)$`, `$S\\left(${D(be)} ; ${D(al)}\\right)$`, `$S\\left(${D(-al)} ; ${D(be)}\\right)$`],
'L\'abscisse du sommet est la moyenne des racines ; son ordonnée est l\'image de cette abscisse.',
`L'abscisse du sommet est $\\alpha = \\frac{${x1} + ${pr(x2)}}{2}$ ; calcule ensuite $f(\\alpha)$.`,
`Les racines sont $${x1}$ et $${x2}$, donc $\\alpha = \\frac{${x1} + ${pr(x2)}}{2} = ${D(al)}$. Puis $f(${D(al)}) = ${D(a)} \\times ${pr(this._r(al - x1))} \\times ${pr(this._r(al - x2))} = ${D(be)}$. Le sommet est $S\\left(${D(al)} ; ${D(be)}\\right)$, ${a > 0 ? 'minimum' : 'maximum'} de $f$ puisque $${D(a)} ${a > 0 ? '> 0' : '< 0'}$.`
);
}
if (fam === 2) {
const inside = `$\\left[${x1} ; ${x2}\\right]$`;
const outside = `$${NEG}${x1}\\right] \\cup \\left[${x2}${POS}$`;
return this._xa('keep', T, 2, 'Signe d\'une forme factorisée',
'Déterminer le signe d\'une fonction donnée sous forme factorisée',
`On considère $f(x) = ${F(a, x1, x2)}$. Sur quel ensemble a-t-on $f(x) \\geqslant 0$ ?`,
a > 0 ? outside : inside,
[a > 0 ? inside : outside, `$\\left[${-x2} ; ${-x1}\\right]$`, a > 0 ? `$\\left]${x1} ; ${x2}\\right[$` : `$${NEG}${x1}\\right[ \\cup \\left]${x2}${POS}$`],
'Une expression $a(x - x_1)(x - x_2)$ est du signe de $a$ à l\'extérieur des racines et du signe contraire entre les racines.',
`Les racines sont $${x1}$ et $${x2}$ et le coefficient $a$ vaut $${D(a)}$.`,
`Les racines sont $${x1}$ et $${x2}$ et $a = ${D(a)}$ est ${a > 0 ? 'positif' : 'négatif'}. Donc $f(x)$ est ${a > 0 ? 'positif à l\'extérieur des racines et négatif entre elles' : 'négatif à l\'extérieur des racines et positif entre elles'}, et nul en $${x1}$ et $${x2}$ : $f(x) \\geqslant 0$ sur ${a > 0 ? outside : inside}.`
);
}
const inc = a > 0 ? `$\\left[${D(al)}${POS}$` : `$${NEG}${D(al)}\\right]$`;
const dec = a > 0 ? `$${NEG}${D(al)}\\right]$` : `$\\left[${D(al)}${POS}$`;
return this._xa('keep', T, 2, 'Sens de variation',
'Dresser le tableau de variations d\'une fonction du second degré',
`On considère $f(x) = ${F(a, x1, x2)}$. Quel est le plus grand intervalle sur lequel la fonction $f$ est croissante ?`,
inc,
[dec, `$\\left[${x1} ; ${x2}\\right]$`, a > 0 ? `$\\left[${x2}${POS}$` : `$${NEG}${x1}\\right]$`],
'Le sommet de la parabole a pour abscisse la moyenne des racines ; la fonction change de sens de variation en cette abscisse, dans un sens qui dépend du signe de $a$.',
`L'abscisse du sommet est $\\frac{${x1} + ${pr(x2)}}{2}$ ; la parabole est tournée vers ${a > 0 ? 'le haut' : 'le bas'}.`,
`L'abscisse du sommet est $\\alpha = \\frac{${x1} + ${pr(x2)}}{2} = ${D(al)}$. Comme $a = ${D(a)}$ est ${a > 0 ? 'positif, $f$ est décroissante puis croissante' : 'négatif, $f$ est croissante puis décroissante'} : $f$ est croissante sur ${inc} et décroissante sur ${dec}.`
);
}
if (tier === 3) {
const fam = this.randInt(0, 3);
if (fam === 0) {
const a = this.randChoice([-3, -2, -1, 1, 2, 3, -0.5, 0.5]);
const al = this.randChoice([-4, -3, -2, -1, 1, 2, 3, 4, 5]);
const b = this._r(-2 * a * al);
let c = 0; while (c === 0) c = this.randInt(-9, 12);
const lead = a === 1 ? '' : a === -1 ? '-' : D(a);
const lin = `${lead}x ${b < 0 ? '-' : '+'} ${D(Math.abs(b))}`;
return this._xa([String(al), this._VAL], T, 3, 'Axe de symétrie sans formule',
'Déterminer l\'axe de symétrie à l\'aide de deux points de même ordonnée',
`On considère $f(x) = ${this._1TC5_tri(a, b, c)}$. En résolvant l'équation $f(x) = ${c}$, déterminer l'abscisse $\\alpha$ du sommet de la parabole représentant $f$.`,
`$${al}$`,
[`$${2 * al}$`, `$${-al}$`, `$${D(this._r(-b))}$`, `$${D(this._r(b / (2 * a)))}$`],
'Deux points de la parabole qui ont la même ordonnée sont symétriques par rapport à l\'axe : l\'axe passe au milieu de leurs abscisses.',
`$f(x) = ${c} \\iff ${this._1TC5_tri(a, b, 0)} = 0$ : factorise par $x$.`,
`$f(x) = ${c} \\iff ${this._1TC5_tri(a, b, 0)} = 0 \\iff x(${lin}) = 0$, donc $x = 0$ ou $x = ${2 * al}$. Les points d'abscisses $0$ et $${2 * al}$ ont la même ordonnée $${c}$ : ils sont symétriques par rapport à l'axe de la parabole. Donc $\\alpha = \\frac{0 + ${pr(2 * al)}}{2} = ${al}$ : l'axe de symétrie est la droite d'équation $x = ${al}$.`
);
}
if (fam === 1) {
const [x1, x2] = this._1TC5_roots();
const a = this.randChoice([-3, -2, -1, 1, 2, 3, 0.5]);
const op = this.randChoice(['\\geqslant', '\\leqslant', '>', '<']);
const wantPos = op === '\\geqslant' || op === '>';
const strict = op === '>' || op === '<';
const posOutside = a > 0;
const outside = strict ? `$S = ${NEG}${x1}\\right[ \\cup \\left]${x2}${POS}$` : `$S = ${NEG}${x1}\\right] \\cup \\left[${x2}${POS}$`;
const inside = strict ? `$S = \\left]${x1} ; ${x2}\\right[$` : `$S = \\left[${x1} ; ${x2}\\right]$`;
const outside2 = !strict ? `$S = ${NEG}${x1}\\right[ \\cup \\left]${x2}${POS}$` : `$S = ${NEG}${x1}\\right] \\cup \\left[${x2}${POS}$`;
const inside2 = !strict ? `$S = \\left]${x1} ; ${x2}\\right[$` : `$S = \\left[${x1} ; ${x2}\\right]$`;
const ans = wantPos === posOutside ? outside : inside;
return this._xa(null, T, 3, 'Inéquation et forme factorisée',
'Résoudre une inéquation à l\'aide d\'une forme factorisée',
`Résoudre dans $\\mathbb{R}$ l'inéquation $${F(a, x1, x2)} ${op} 0$.`,
ans,
[ans === outside ? inside : outside, ans === outside ? outside2 : inside2, `$S = \\left[${-x2} ; ${-x1}\\right]$`],
'Une expression $a(x - x_1)(x - x_2)$ est du signe de $a$ à l\'extérieur des racines et du signe contraire entre elles ; attention aux crochets selon que l\'inégalité est stricte ou large.',
`Les racines sont $${x1}$ et $${x2}$, et le coefficient devant les parenthèses est ${a > 0 ? 'positif' : 'négatif'}.`,
`Les racines sont $${x1}$ et $${x2}$. Comme $${D(a)}$ est ${a > 0 ? 'positif' : 'négatif'}, l'expression est ${a > 0 ? 'positive' : 'négative'} à l'extérieur de l'intervalle $\\left[${x1} ; ${x2}\\right]$ et ${a > 0 ? 'négative' : 'positive'} entre les racines, où elle s'annule. ${strict ? 'L\'inégalité est stricte : les racines sont exclues.' : 'L\'inégalité est large : les racines sont incluses.'} ${ans}.`
);
}
if (fam === 2) {
let x1; let x2;
do { [x1, x2] = this._1TC5_roots(-6, 8); } while ((x2 - x1) % 2 !== 0 || x1 + x2 === 0);
const a = this.randChoice([-3, -2, -1, -0.5, 0.5, 1, 2, 3]);
const al = (x1 + x2) / 2;
const be = val(a, x1, x2, al);
const kind = a > 0 ? 'minimum' : 'maximum';
return this._xa([this.decText(be), this._VAL], T, 3, 'Extremum d\'un modèle factorisé',
'Déterminer l\'extremum d\'une fonction du second degré',
`On considère la fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = ${F(a, x1, x2)}$. Elle admet un ${kind}. Quelle est la valeur de ce ${kind} ?`,
`$${D(be)}$`,
[`$${D(-be)}$`, `$${D(al)}$`, `$${D(val(a, x1, x2, 0)) === D(be) ? D(be + 1) : D(val(a, x1, x2, 0))}$`],
'L\'extremum est atteint au sommet de la parabole, dont l\'abscisse est la moyenne des racines ; il vaut l\'image de cette abscisse.',
`L'abscisse du sommet est $\\frac{${x1} + ${pr(x2)}}{2} = ${D(al)}$ ; calcule son image.`,
`Les racines sont $${x1}$ et $${x2}$, donc le sommet a pour abscisse $\\alpha = ${D(al)}$. Puis $f(${D(al)}) = ${D(a)} \\times ${pr(al - x1)} \\times ${pr(al - x2)} = ${D(be)}$. Comme $a = ${D(a)}$ est ${a > 0 ? 'positif' : 'négatif'}, c'est un ${kind} : il vaut $${D(be)}$, atteint en $x = ${D(al)}$.`
);
}
const [x1, x2] = this._1TC5_roots(-5, 6);
const a = this.randChoice([-3, -2, -1.5, -1, -0.5, 0.5, 1.5, 2, 3]);
let x0; do { x0 = this.randInt(-4, 7); } while (x0 === x1 || x0 === x2);
const y0 = val(a, x1, x2, x0);
const p = (x0 - x1) * (x0 - x2);
return this._xa([this.decText(a), this._VAL], T, 3, 'Retrouver le coefficient a',
'Déterminer une forme factorisée à partir de la courbe',
`Une fonction du second degré $f$ s'écrit $f(x) = a${F(1, x1, x2)}$, et sa parabole passe par le point de coordonnées $\\left(${x0} ; ${D(y0)}\\right)$. Quelle est la valeur de $a$ ?`,
`$${D(a)}$`,
[`$${D(-a)}$`, `$${D(this._r(y0 * p))}$`, `$${D(this._r(y0 - p))}$`],
'Les coordonnées d\'un point de la courbe vérifient l\'équation $y = f(x)$ : on remplace $x$ et $f(x)$ par ces coordonnées, puis on isole $a$.',
`Remplace $x$ par $${x0}$ : $f(${x0}) = a \\times ${pr(x0 - x1)} \\times ${pr(x0 - x2)}$.`,
`$f(${x0}) = a \\times ${pr(x0 - x1)} \\times ${pr(x0 - x2)} = ${ca(p)}$. Or $f(${x0}) = ${D(y0)}$, donc $${ca(p)} = ${D(y0)}$ et $a = ${D(y0)} \\div ${pr(p)} = ${D(a)}$.`
);
}
const fam = this.randInt(0, 3);
if (fam === 0) {
const sit = this.randChoice([
['Un ballon est lancé ; sa hauteur, en mètres, est modélisée par', 0, 2.5, 2, 8],
['Le jet d\'eau d\'une fontaine suit une trajectoire dont la hauteur, en mètres, est modélisée par', 0, 1, 1, 6],
['Lors d\'un lancer de poids, la hauteur du poids, en mètres, est modélisée par', 1.4, 2.4, 2, 6.5]
]);
const ctx = sit[0];
let x1; let x2; let a; let al; let be; let h0;
do {
x1 = this.randChoice([0, 0, -2, -2]); x2 = this.randChoice([6, 8, 10, 12, 14, 16, 18, 20]); a = this.randChoice([-0.05, -0.1, -0.2, -0.25]);
al = (x1 + x2) / 2; be = val(a, x1, x2, al); h0 = val(a, x1, x2, 0);
} while (h0 < sit[1] || h0 > sit[2] || be < sit[3] || be > sit[4]);
return this._xa([this.decText(be), this._VAL], T, 4, 'Hauteur maximale d\'une trajectoire',
'Utiliser un modèle quadratique pour résoudre un problème',
`${ctx} $h(x) = ${F(a, x1, x2)}$, où $x$ est la distance horizontale parcourue, en mètres ($0 \\leqslant x \\leqslant ${x2}$). Quelle hauteur maximale, en mètres, est atteinte ?`,
`$${D(be)}$`,
[`$${D(al)}$`, `$${D(val(a, x1, x2, 0)) === D(be) ? D(be * 2) : D(val(a, x1, x2, 0))}$`, `$${D(this._r(-a * al * al))}$`, `$${D(this._r(be / 2))}$`],
'Le maximum est atteint au sommet de la parabole ; son abscisse est la moyenne des racines de la forme factorisée.',
`Les racines de $h$ sont $${x1}$ et $${x2}$ : calcule leur moyenne, puis son image par $h$.`,
`$h(x) = 0$ pour $x = ${x1}$ et $x = ${x2}$. Le sommet a pour abscisse $\\alpha = \\frac{${x1} + ${x2}}{2} = ${D(al)}$, et $h(${D(al)}) = ${D(a)} \\times ${pr(al - x1)} \\times ${pr(al - x2)} = ${D(be)}$. Comme $${D(a)} < 0$, la parabole est tournée vers le bas : la hauteur maximale est $${D(be)}$ m, atteinte à $${D(al)}$ m du point de départ (horizontalement).`
);
}
if (fam === 1) {
const dispo = this.randInt(0, 3);
const k = [1, 2, 1, 3][dispo];
const L = dispo === 0 ? 4 * this.randInt(6, 25) : dispo === 1 ? 4 * this.randInt(8, 30) : dispo === 2 ? 2 * this.randInt(8, 30) : 6 * this.randInt(6, 20);
const M = dispo === 0 ? L / 2 : L;
const r2 = M / k;
const al = r2 / 2;
const be = this._r(k * al * al);
const aire = (x) => this._r(x * (M - k * x));
const kx = k === 1 ? 'x' : `${k}x`;
const expr = `x(${M} - ${kx})`;
const fact = `-${kx}(x - ${r2})`;
const pour = this.randChoice(['pour des poules', 'pour des chèvres', 'pour des moutons', 'pour des lapins', 'pour un potager']);
const pose = [
`Avec $${L}$ m de grillage, on veut clôturer un enclos rectangulaire ${pour}. On note $x$ la longueur, en mètres, d'un côté.`,
`Avec $${L}$ m de grillage, on veut clôturer un enclos rectangulaire ${pour}, adossé à un mur (le côté le long du mur ne nécessite pas de grillage). On note $x$ la longueur, en mètres, de chacun des deux côtés perpendiculaires au mur.`,
`Avec $${L}$ m de grillage, on veut clôturer un enclos rectangulaire ${pour}, dans un coin formé par deux murs perpendiculaires : il ne faut du grillage que sur deux côtés. On note $x$ la longueur, en mètres, de l'un de ces deux côtés.`,
`Avec $${L}$ m de grillage, on veut clôturer un enclos rectangulaire ${pour}, adossé à un mur (le côté le long du mur ne nécessite pas de grillage) et partagé en deux par un grillage perpendiculaire au mur. On note $x$ la longueur, en mètres, de chacune des trois lignes de grillage perpendiculaires au mur.`
][dispo];
let demande = this.randChoice(['aire', 'aire', 'x', 'autre', 'gain']);
if (k === 1 && demande === 'autre') demande = 'gain';
let x0; do { x0 = this.randInt(2, r2 - 1); } while (Math.abs(x0 - al) < 2);
const gain = this._r(be - aire(x0));
const cas = {
aire: ['Quelle est l\'aire maximale, en m², de l\'enclos ?', be, [al, 2 * be, al * al, r2, be / 2], `L'aire maximale est $${I(be)}$ m², obtenue pour $x = ${D(al)}$ m.`],
x: ['Pour quelle valeur de $x$, en mètres, l\'aire de l\'enclos est-elle maximale ?', al, [r2, be, M, al / 2], `L'aire est maximale pour $x = ${D(al)}$ m : elle vaut alors $${I(be)}$ m².`],
autre: ['Quand l\'aire est maximale, quelle est la longueur, en mètres, du côté parallèle au mur ?', M / 2, [al, r2, be, M - al, M], `L'aire est maximale pour $x = ${D(al)}$ m. Le côté parallèle au mur mesure alors $${M} - ${k} \\times ${D(al)} = ${D(M / 2)}$ m.`],
gain: [`On prévoyait de prendre $x = ${x0}$. De combien de m² l'aire de l'enclos augmente-t-elle si l'on choisit plutôt la valeur de $x$ qui la rend maximale ?`, gain, [be, aire(x0), Math.abs(al - x0), al], `Pour $x = ${x0}$, l'aire est $${x0} \\times ${M - k * x0} = ${I(aire(x0))}$ m². Le gain est $${I(be)} - ${I(aire(x0))} = ${I(gain)}$ m².`]
}[demande];
const faux = [...new Set(cas[2].map((v) => this._r(v)))].filter((v) => v !== cas[1] && v > 0).slice(0, 4);
return this._xa([this.decText(cas[1]), this._VAL], T, 4, 'Aire maximale d\'un enclos',
'Utiliser un modèle quadratique pour résoudre un problème',
`${pose} On admet que l'aire de l'enclos est $A(x) = ${expr}$, pour $0 \\leqslant x \\leqslant ${r2}$. ${cas[0]}`,
`$${I(cas[1])}$`,
faux.map((v) => `$${I(v)}$`),
'Écris $A(x)$ sous la forme $a(x - x_1)(x - x_2)$ : le maximum est atteint au milieu des deux racines.',
`$A(x) = ${fact}$ : les racines sont $0$ et $${r2}$.`,
`$A(x) = ${expr} = ${fact}$, qui s'annule en $0$ et en $${r2}$. Comme le coefficient $-${k}$ est négatif, $A$ admet un maximum en $\\alpha = \\frac{0 + ${r2}}{2} = ${D(al)}$. Puis $A(${D(al)}) = ${D(al)} \\times (${M} - ${D(k * al)}) = ${I(be)}$. ${cas[3]}`
);
}
if (fam === 2) {
const q1 = this.randInt(2, 25);
const q2 = this.randInt(8, 19) * 5;
const a = this.randChoice([-0.5, -1, -2]);
const Q = 100;
const ans = `$\\left[${q1} ; ${q2}\\right]$`;
return this._xa(null, T, 4, 'Production rentable',
'Étudier le signe d\'un modèle quadratique',
`Un artisan fabrique entre $0$ et $${Q}$ objets par semaine. Son bénéfice hebdomadaire, en euros, pour $x$ objets fabriqués et vendus est modélisé par $B(x) = ${F(a, q1, q2)}$. Pour quelles quantités $x$ de l'intervalle $\\left[0 ; ${Q}\\right]$ le bénéfice est-il positif ou nul ?`,
ans,
[`$\\left[0 ; ${q1}\\right] \\cup \\left[${q2} ; ${Q}\\right]$`, `$\\left]${q1} ; ${q2}\\right[$`, `$\\left[${q1} ; ${Q}\\right]$`],
'Repère les racines de la forme factorisée, puis utilise la règle des signes : du signe de $a$ à l\'extérieur des racines, du signe contraire entre elles.',
`Les racines sont $${q1}$ et $${q2}$, et le coefficient devant les parenthèses est négatif.`,
`$B(x) = 0$ pour $x = ${q1}$ et $x = ${q2}$. Comme $${D(a)} < 0$, $B(x)$ est négatif à l'extérieur des racines et positif entre elles. Sur $\\left[0 ; ${Q}\\right]$, le bénéfice est positif ou nul pour $x \\in ${ans.slice(1, -1)}$ : entre $${q1}$ et $${q2}$ objets par semaine.`
);
}
let x1; let x2;
do { [x1, x2] = this._1TC5_roots(-5, 7); } while ((x2 - x1) % 2 !== 0);
const a = this.randChoice([-3, -2, -1, 1, 2, 3]);
const al = (x1 + x2) / 2;
const be = val(a, x1, x2, al);
const h = (x2 - x1) / 2;
return this._xa([this._1TC5_factIn(a, x1, x2), 'Écrire f(x) sous forme factorisée, par exemple -3(x+1)(x-4).', null, 'factorisation'], T, 4, 'Forme factorisée à partir du sommet',
'Déterminer une forme factorisée à partir des éléments d\'une parabole',
`Une parabole coupe l'axe des abscisses aux points d'abscisses $${x1}$ et $${x2}$, et son sommet a pour ordonnée $${be}$. Elle représente une fonction du second degré $f$. Déterminer la forme factorisée de $f(x)$.`,
`$f(x) = ${F(a, x1, x2)}$`,
[`$f(x) = ${F(-a, x1, x2)}$`, `$f(x) = ${F(a, -x2, -x1)}$`, `$f(x) = ${F(be, x1, x2)}$`],
'Les racines donnent $f(x) = a(x - x_1)(x - x_2)$ ; l\'abscisse du sommet est leur moyenne, et l\'ordonnée connue du sommet permet de trouver $a$.',
`L'abscisse du sommet est $\\frac{${x1} + ${pr(x2)}}{2} = ${D(al)}$ : écris l'équation $f(${D(al)}) = ${be}$.`,
`On a $f(x) = a${F(1, x1, x2)}$. Le sommet a pour abscisse $\\alpha = ${D(al)}$, donc $f(${D(al)}) = a \\times ${pr(al - x1)} \\times ${pr(al - x2)} = ${ca(-h * h)}$. Comme $f(${D(al)}) = ${be}$, on obtient $a = ${be} \\div ${pr(-h * h)} = ${a}$. Donc $f(x) = ${F(a, x1, x2)}$.`
);
},
_1T4_iv(lo, a, b, hi) {
const A = a === -Infinity ? '-\\infty' : a;
const B = b === Infinity ? '+\\infty' : b;
return `${lo && a !== -Infinity ? '[' : ']'}${A} ; ${B}${hi && b !== Infinity ? ']' : '['}`;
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
},
_g4ParSom(ch, tier) {
const L = this._g4L();
const { a, al, be } = L._parabPick([1, -1, 2, -2]);
const ext = a > 0 ? 'minimum' : 'maximum';
return this.makeExact(ch, tier, 'Sommet lu sur une parabole',
'Lire graphiquement le sommet d\'une parabole et l\'extremum associé',
`La parabole ci-dessous représente une fonction polynôme du second degré $f$.\n${L._figParab(a, al, be)}Lire graphiquement les coordonnées du sommet $S$ de la parabole.`,
`(${al};${be})`,
'Le sommet est le point où la parabole change de sens : son point le plus bas si elle est tournée vers le haut, son point le plus haut sinon.',
`La parabole est tournée vers ${a > 0 ? 'le haut' : 'le bas'} : cherche son point le plus ${a > 0 ? 'bas' : 'haut'}, puis lis son abscisse et son ordonnée.`,
`La parabole est tournée vers ${a > 0 ? 'le haut' : 'le bas'} ; son point le plus ${a > 0 ? 'bas' : 'haut'} est $S(${al} ; ${be})$. La fonction $f$ admet donc un ${ext} égal à $${be}$, atteint en $x = ${al}$ ; la droite d'équation $x = ${al}$ est l'axe de symétrie de la parabole.`,
{ instruction: 'Saisir les coordonnées du sommet sous la forme (x ; y), par exemple (2;-3).' });
}
});
window.MathsPremiereVoiesGenerators = window.MathsPremiereVoiesGenerators || {};
window.MathsPremiereVoiesGenerators._G4X = Object.assign({
'1TC5': { 1: ['_g4ParSom'], 2: ['_g4ParIneq'], 3: ['_g4ParFac'] }
}, window.MathsPremiereVoiesGenerators._G4X);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const essais = (...s) => Array.from({ length: 121 }, (_, i) => i / 2 - 30).concat(s);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1TC5() {
const a = rnd(2, 5), r = rnd(1, 8), f = rnd(2, 4), s = rnd(1, 8, f === 3 ? [r].concat([1, 2, 3, 4, 5, 6, 7, 8].filter((k) => (k - r) % 2)) : [r]), droite = f === 4 && rnd(0, 1) === 1;
const d = f === 2 ? -a : 0, X = droite ? [-r, -s] : [r, s], par = f === 2 ? [r - a, -a - s] : X, L1 = `${a}(x - ${r})(x + ${s}) = 0`;
return {
type: 'equivalence', sujet: 'lire les racines', intro: `Soit $f(x) = ${a}(x - ${r})(x + ${s})$. ${nom()} résout l'équation $f(x) = 0$.`, fausse: f, v: { xs: essais(r, -r, -s, s, r - a, -a - s, (r - s) / 2) },
lignes: [`$${L1}$`, `$(x - ${r})(x + ${s}) = ${d}$`,
f === 3 ? `$x - ${r} + x + ${s} = 0$` : `$x - ${r} = ${d}$ ou $x + ${s} = ${d}$`,
f === 3 ? `$x = ${(r - s) / 2}$` : `$x = ${par[0]}$ ou $x = ${par[1]}$`],
pourquoi: f === 2 ? `Pour supprimer le facteur $${a}$, on **divise** les deux membres par $${a}$, et $0 \\div ${a} = 0$.`
: f === 3 ? 'Un produit est nul quand l\'un de ses facteurs est nul. On n\'additionne pas les facteurs.'
: droite ? `$x - ${r} = 0$ donne $x = ${r}$ : on ajoute $${r}$ aux deux membres.` : `$x + ${s} = 0$ donne $x = -${s}$ : on soustrait $${s}$ aux deux membres.`,
correction: `$x - ${r} = 0$ ou $x + ${s} = 0$ : les racines sont $${r}$ et $-${s}$.`,
demande: 'Quelle est la plus petite racine de $f$ ?', reponse: -s, cible: String(-s),
indice: 'Compare chaque ligne à la précédente : a-t-on le droit de passer de l\'une à l\'autre ?', indice2: 'Une racine annule l\'une des parenthèses. Teste les valeurs annoncées à la dernière ligne.'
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
const txt = G.atelier.txt;
const par = G.atelier.par;
const plus = G.atelier.plus;
const poly = G.atelier.poly;
const rep = G.atelier.rep;
const repPoly = G.atelier.repPoly;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const ordre = G.atelier.ordre;
const tableau = G.atelier.tableau;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const repere = G.atelierFigures.repere;
const ligne = G.atelierFigures.ligne;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const point = G.atelierFigures.point;
const rect = G.atelierFigures.rect;
const polygone = G.atelierFigures.polygone;
const droit = G.atelierFigures.droit;
const R = (x) => Math.round(x * 1e6) / 1e6;
const mult = (a) => (a === 1 ? '' : a === -1 ? '-' : nb(a));
const fac = (r) => (r === 0 ? 'x' : `(x ${plus(-r)})`);
const F = (a, p, q) => `${mult(a)}${q === 0 ? fac(q) + fac(p) : fac(p) + fac(q)}`;
const img = (a, p, q, x) => R(a * (x - p) * (x - q));
const calc = (a, p, q, x) => `${nb(a)} \\times ${par(R(x - p))} \\times ${par(R(x - q))}`;
const nombre = (s) => Number(String(s).replace(/\\,/g, '').replace(/\{,\}|,/g, '.').replace(/[^\d.-]/g, ''));
const racine = (f) => { const m = f.match(/([+-]) ([\d{},]+)/); return m ? (m[1] === '-' ? 1 : -1) * nombre(m[2]) : 0; };
const forme = (s) => {
const m = String(s).replace(/f\(x\)|h\(x\)|B\(x\)|A\(x\)|\\,/g, '').match(/(-?(?:\d+(?:\{,\}\d+)?)?)(x|\(x [+-] [\d{},]+\))(\(x [+-] [\d{},]+\))/);
if (!m) return null;
const [p, q] = [racine(m[2]), racine(m[3])].sort((u, v) => u - v);
return { a: m[1] === '' ? 1 : m[1] === '-' ? -1 : nombre(m[1]), p, q };
};
const decrite = (s) => {
const m = s.match(/aria-label="[^"]*?points ([^"]*)"/);
if (!m) return null;
const [[u, v], [x, y]] = [...m[1].replace(/−/g, '-').matchAll(/\((-?[\d,.]+) ; (-?[\d,.]+)\)/g)].map((k) => [nombre(k[1]), nombre(k[2])]);
return { al: u, be: v, a: (y - v) / ((x - u) * (x - u)) };
};
const RACINE = 'Vérifie chaque valeur dans la parenthèse d\'où elle vient : la parenthèse doit être égale à $0$.';
const EXCLU = 'Regarde les crochets : une inégalité stricte exclut les racines, une inégalité large les inclut.';
const COTE = 'Tu as pris le mauvais côté des racines. Le signe est celui de $a$ à l\'extérieur des racines, le contraire entre elles.';
const lisible = (t) => String(t).replace(/\$/g, '');
const cle = (t) => { const m = String(t).match(/^(-?[\d,]+)(?:\/(\d+))?$/); return m ? String(R(nombre(m[1]) / (m[2] || 1))) : String(t); };
const net = (tirage) => () => {
let e;
for (let i = 0; i < 80; i++) { e = tirage(); const l = [e.answer].concat(...e.fautes.map((f) => [...new Set([].concat(f.a).map(cle))])).map(cle); if (new Set(l).size === l.length) break; }
return exo(e);
};
const arc = (f, u, v, X, Y) => Array.from({ length: 41 }, (_, i) => u + (v - u) * i / 40).map((x) => [X(x), Y(f(x))]);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_1TC5(q, o) {
const f = forme(q.statement), S = q.statement;
const choix = (dire) => (q.options || []).filter((_, i) => i !== q.correctIndex).map((t) => ({ a: t, m: dire(lisible(t)) })).filter((x) => x.m);
const nums = (l) => (q.options ? l.flatMap((e) => q.options.filter((t) => /^\$?-?[\d{},\\ ]+\$?( m²?)?$/.test(t.replace(/ m[²]?$/, '')) && nombre(t.replace('²', '')) === e.a).map((t) => ({ a: t, m: e.m }))) : l.map((e) => ({ a: o.decimal(e.a, 4), m: e.m })));
switch (q.title) {
case 'Racines d\'une forme factorisée': {
if (!f) return [];
return choix((t) => {
const v = (t.match(/-?\d+(?:\{,\}\d+)?/g) || []).map(nombre);
if (v.length !== 2) return 'Le coefficient placé devant les parenthèses n\'est pas une racine : il ne contient pas $x$ et n\'est jamais nul.';
return RACINE;
});
}
case 'Expression d\'une parabole décrite': {
const haut = /vers le haut/.test(S);
return choix((t) => {
const g = forme(t);
if (!g) return 'Un carré n\'est jamais négatif : cette parenthèse ne s\'annule jamais. Cette courbe ne coupe pas l\'axe des abscisses.';
const u = S.match(/abscisses \$(-?\d+)\$ et \$(-?\d+)\$/).slice(1).map(Number).find((x) => img(g.a, g.p, g.q, x) !== 0);
if (u !== undefined) return `Remplace $x$ par $${u}$ dans cette expression : tu n'obtiens pas $0$.`;
return (g.a > 0) !== haut ? 'Regarde le signe du coefficient placé devant : il décide si la parabole est tournée vers le haut ou vers le bas.' : '';
});
}
case 'Allure d\'une parabole': {
const haut = !/f\(x\) = -/.test(S);
return choix((t) => {
if (/droite/.test(t)) return 'La fonction contient $x^2$ : sa courbe n\'est pas une droite. Une droite vient d\'une expression de la forme $mx + p$.';
if (/vers le haut/.test(t) !== haut) return 'Regarde le signe du coefficient de $x^2$ : s\'il est positif, la parabole s\'ouvre vers le haut ; s\'il est négatif, vers le bas.';
return 'Calcule $f(0)$ : c\'est l\'ordonnée du point de la courbe situé sur l\'axe des ordonnées. Les coordonnées s\'écrivent (abscisse ; ordonnée).';
});
}
case 'Sommet lu sur une parabole': {
const d = decrite(S);
if (!d || d.al === 0) return [];
return [{ a: `(0;${o.decimal(d.a * d.al * d.al + d.be)})`, m: 'C\'est le point où la courbe coupe l\'axe des ordonnées. Le sommet est l\'endroit où la courbe change de sens.' }];
}
case 'Image par une forme factorisée': {
const x = nombre(S.match(/Calculer \$f\((-?\d+)\)/)[1]), { a, p, q: s } = f;
return nums([
{ a: R((x - p) * (x - s)), m: `Tu as multiplié les deux parenthèses, mais oublié le coefficient $${nb(a)}$ placé devant.` },
{ a: R(a * (x + p) * (x + s)), m: `Reprends le calcul de chaque parenthèse : remplace $x$ par $${x}$, sans changer le signe écrit dans la parenthèse.` },
{ a: R(a * (x - p) + (x - s)), m: 'Tu as additionné les deux parenthèses. Il n\'y a pas de signe entre elles : c\'est une multiplication.' },
{ a: R(a * a * (x - p) * (x - s)), m: 'Tu as multiplié les deux parenthèses par le coefficient. Il ne compte qu\'une fois.' },
{ a: R(-a * (x - p) * (x - s)), m: a < 0 ? 'Reprends le produit : le signe $-$ placé devant les parenthèses compte aussi comme un facteur négatif.' : 'Reprends le produit : compte les facteurs négatifs, puis applique la règle des signes.' }
].filter((e, i) => Math.abs(a) !== 1 || (i !== 0 && i !== 3)));
}
case 'Signe d\'une forme factorisée': {
if (!f) return [];
const large = /geqslant|leqslant/.test(S);
return choix((t) => {
const v = (t.match(/-?\d+/g) || []).map(Number), d = forme(q.options[q.correctIndex]) || f;
if (v[0] !== d.p || v[1] !== d.q) return RACINE;
const union = /cup/.test(t), bon = /cup/.test(q.options[q.correctIndex]);
return union !== bon ? COTE : large ? 'Ici l\'inégalité est large : demande-toi si $f(x)$ a le droit d\'être égal à $0$.' : 'Ici l\'inégalité est stricte : demande-toi si $f(x)$ a le droit d\'être égal à $0$.';
});
}
case 'Inéquation lue sur une parabole': {
const bon = lisible(q.options[q.correctIndex]), bornes = (t) => (t.match(/-?\d+/g) || []).join();
return choix((t) => (bornes(t) !== bornes(bon) ? 'Cette borne est l\'abscisse du sommet. La courbe change de côté de l\'axe des abscisses aux points où elle le coupe.'
: /cup/.test(t) !== /cup/.test(bon) ? 'Repère les points de la courbe : cherche-t-on ceux qui sont au-dessus ou en dessous de l\'axe des abscisses ? Lis ensuite leurs abscisses.' : EXCLU));
}
case 'Sens de variation': {
const al = R((f.p + f.q) / 2);
return choix((t) => {
const v = (t.match(/-?\d+(?:\{,\}\d+)?/g) || []).map(nombre);
return v.length === 1 && v[0] === al ? 'Sur cet intervalle, la fonction est décroissante. Regarde le signe de $a$ pour savoir si la courbe descend ou monte en premier.'
: 'La fonction change de sens au sommet, et non aux racines. Calcule d\'abord l\'abscisse du sommet.';
});
}
case 'Abscisse du sommet': case 'Sommet d\'une parabole': {
const { a, p, q: s } = f, al = (p + s) / 2;
return nums([
{ a: R(p + s), m: p * s === 0 ? 'C\'est une racine. Le sommet est au milieu des deux racines.' : 'Tu as additionné les racines. Pour une moyenne, il reste une division à faire.' },
{ a: R((s - p) / 2), m: s === 0 ? 'Vérifie que chaque racine annule bien sa parenthèse. Calcule ensuite la moitié de leur **somme**, et non de leur écart.' : 'Tu as pris la moitié de l\'écart entre les racines. Le milieu est la moitié de leur **somme**.' },
{ a: img(a, p, s, al), m: 'C\'est l\'ordonnée du sommet. La question porte sur son abscisse.' },
{ a: -al, m: RACINE.replace('valeur', 'racine') },
...[p, s].filter((x) => x !== p + s && x !== -al && x !== (s - p) / 2 && x !== img(a, p, s, al)).map((x) => ({ a: x, m: 'C\'est une racine. Le sommet est au milieu des deux racines.' }))
]);
}
case 'Coordonnées du sommet': {
const { a, p, q: s } = f, d = (s - p) / 2, som = p + s;
if (q.options) return choix((t) => {
const [x, y] = (t.match(/-?\d+(?:\{,\}\d+)?/g) || []).map(nombre);
return x !== som / 2 ? 'L\'abscisse du sommet est la moyenne des racines. Vérifie le signe de chaque racine : elle annule sa parenthèse.'
: y === img(1, p, s, x) ? 'Pour l\'ordonnée, n\'oublie pas le coefficient placé devant les parenthèses.' : 'Reprends le calcul de $f(\\alpha)$ : remplace $x$ dans chaque parenthèse, puis compte les facteurs négatifs.';
});
return [
{ a: `(${o.decimal(d)};${o.decimal(img(a, p, s, d), 4)})`, m: d === som ? 'L\'abscisse du sommet est la **moitié** de la **somme** des racines.' : 'L\'abscisse du sommet est la moitié de la **somme** des racines, et non de leur écart.' },
{ a: `(${o.decimal(som)};${o.decimal(img(a, p, s, som), 4)})`, m: 'Tu as additionné les racines sans diviser par $2$ : le sommet est au milieu des racines.' },
{ a: `(${o.decimal(som / 2)};0)`, m: 'Un point d\'ordonnée $0$ est sur l\'axe des abscisses. L\'ordonnée du sommet se calcule avec $f(\\alpha)$.' }
];
}
case 'Trouver l\'erreur : lire les racines':
return [{ a: ['1', '2', '3', '4'].filter((k) => k !== String(q.answer)), m: 'Pour contrôler une ligne, compare-la à la précédente : une valeur de $x$ qui vérifie l\'une doit vérifier l\'autre.' }];
case 'Corriger l\'erreur : lire les racines': {
return f ? [{ a: [f.p, f.q].filter((x) => x !== nombre(q.answer)), m: 'Ce nombre annule bien une parenthèse. Relis la question : quelle racine demande-t-on ?' },
{ a: [-f.p, -f.q], m: RACINE }] : [];
}
case 'Extremum d\'un modèle factorisé': {
const { a, p, q: s } = f, al = (p + s) / 2;
return nums([
{ a: al, m: 'C\'est l\'abscisse du sommet, là où l\'extremum est atteint. Sa valeur est l\'**image** de ce nombre.' },
...(Math.abs(a) === 1 ? [] : [{ a: img(1, p, s, al), m: 'Tu as multiplié les deux parenthèses, mais oublié le coefficient placé devant.' }]),
{ a: img(a, p, s, 0), m: 'C\'est $f(0)$. L\'extremum est atteint au sommet, au milieu des racines.' },
{ a: -img(a, p, s, al), m: a < 0 ? 'Reprends le produit : le signe $-$ placé devant les parenthèses compte aussi comme un facteur négatif.' : 'Reprends le produit : compte les facteurs négatifs, puis applique la règle des signes.' }
]);
}
case 'Inéquation et forme factorisée': {
const { a, p, q: s } = f, m = S.match(/(geqslant|leqslant|>|<)\s*0/)[1], pos = /geq|>/.test(m), large = /slant/.test(m);
const dedans = (l, u = p, v = s) => (l ? `[${u};${v}]` : `]${u};${v}[`), dehors = (l, u = p, v = s) => `]-∞;${u}${l ? ']' : '['}∪${l ? '[' : ']'}${v};+∞[`;
const [bon, autre] = (a > 0) === pos ? [dehors, dedans] : [dedans, dehors];
const l = [[autre(large), COTE], [bon(!large), EXCLU], [autre(!large), COTE], [bon(large, -s, -p), RACINE], [autre(large, -s, -p), RACINE]];
if (!q.options) return l.map(([x, t]) => ({ a: x, m: t }));
const nu = (t) => lisible(t).replace(/S = |\\left|\\right|\s/g, '').replace(/\\infty/g, '∞').replace(/\\cup/g, '∪').replace('+∞', '+∞');
return choix((t) => (l.find(([x]) => x === nu(t)) || [0, RACINE])[1]);
}
case 'Retrouver le coefficient a': {
const [, x, y] = S.match(/left\((-?\d+) ; (-?[\d{},]+)\\right/).map(nombre), k = R((x - f.p) * (x - f.q));
return nums([
{ a: R(y * k), m: 'Tu as multiplié l\'ordonnée du point par le produit des parenthèses. L\'inconnue $a$ est multipliée par ce produit : pour l\'isoler, on divise.' },
...(y === 2 * k ? [] : [{ a: R(y - k), m: 'Tu as soustrait le produit des parenthèses. Il **multiplie** $a$ : pour l\'isoler, on divise.' }]),
{ a: y, m: 'C\'est l\'ordonnée du point. Elle est égale à $a$ multiplié par les deux parenthèses.' },
{ a: k, m: 'C\'est le produit des deux parenthèses. Il reste à écrire que $a$ fois ce produit est égal à l\'ordonnée du point.' },
{ a: R(-y / k), m: 'Contrôle : remplace $a$ par ce nombre et $x$ par l\'abscisse du point. Retrouves-tu son ordonnée ?' }
]);
}
case 'Axe de symétrie sans formule': {
const al2 = 2 * nombre(q.answer), c = nombre(S.match(/l'équation \$f\(x\) = (-?\d+)\$/)[1]), k = S.match(/x\^2 ([+-]) ([\d{},]*)x/), b = k ? (k[1] === '-' ? 1 : -1) * (k[2] ? nombre(k[2]) : 1) : 0;
return nums([
{ a: al2, m: 'C\'est la solution non nulle de l\'équation. L\'axe passe au milieu des **deux** solutions.' },
{ a: 0, m: 'C\'est l\'une des deux solutions de l\'équation. L\'axe passe au milieu des deux.' },
{ a: c, m: 'C\'est l\'ordonnée commune des deux points. On cherche une abscisse.' },
{ a: -al2 / 2, m: 'Remplace $x$ par chacune de tes deux solutions dans l\'équation : l\'égalité est-elle vraie ?' },
...(q.options ? [{ a: b, m: 'Ce nombre vient du coefficient de $x$. Factorise par $x$ et résous l\'équation : l\'axe passe au milieu des deux solutions.' }] : [])
]);
}
case 'Forme factorisée lue sur une parabole': case 'Forme factorisée à partir du sommet': {
const d = decrite(S), m = S.match(/abscisses \$(-?\d+)\$ et \$(-?\d+)\$, et son sommet a pour ordonnée \$(-?\d+)\$/);
let a, p, s, be;
if (d) { const e = Math.sqrt(-d.be / d.a); [a, p, s, be] = [d.a, R(d.al - e), R(d.al + e), d.be]; } else if (m) { [p, s, be] = m.slice(1).map(Number); a = -be / ((s - p) / 2) ** 2; } else return [];
const pt = d && S.match(/([A-Z]) \((-?−?[\d,.]+) ; ([-−]?[\d,.]+)\)/), y = pt ? nombre(pt[3].replace('−', '-')) : be;
const e = (k, u, v) => `${k === 1 ? '' : k === -1 ? '-' : o.decimal(k)}${[u, v].map((r) => (r === 0 ? 'x' : `(x${r > 0 ? '-' : '+'}${Math.abs(r)})`)).sort((x, y) => x.length - y.length).join('')}`;
if (q.options) return choix((t) => { const g = forme(t); return !g ? '' : g.p !== p || g.q !== s ? RACINE : 'Remplace $x$ par l\'abscisse du sommet dans cette expression : retrouves-tu son ordonnée ?'; });
return [
...(p === -s ? [] : [{ a: e(a, -p, -s), m: 'Remplace $x$ par une abscisse lue sur l\'axe : ton expression ne donne pas $0$. Vérifie le signe dans chaque parenthèse.' }]),
...(a === 1 ? [] : [{ a: e(1, p, s), m: `Les racines ne suffisent pas. Remplace $x$ par l'abscisse ${pt ? `de $${pt[1]}$` : 'du sommet'} dans ton expression : retrouves-tu son ordonnée ?` }]),
...(y === 1 || y === 0 ? [] : [{ a: e(y, p, s), m: `Tu as pris l'ordonnée ${pt ? `de $${pt[1]}$` : 'du sommet'} comme coefficient. Ce point sert à écrire une équation dont l'inconnue est $a$.` }])
].filter((x) => x.a !== e(a, p, s));
}
case 'Hauteur maximale d\'une trajectoire': case 'Hauteur maximale d\'un ballon': {
const { a, p, q: s } = f, al = (p + s) / 2;
return nums([
{ a: al, m: 'C\'est la distance à laquelle le sommet est atteint. La hauteur est l\'**image** de ce nombre par $h$.' },
{ a: s, m: 'C\'est la distance où la hauteur redevient nulle. On cherche la hauteur au sommet.' },
{ a: img(1, p, s, al), m: 'Tu as oublié le coefficient placé devant les parenthèses. Une hauteur négative doit t\'alerter.' },
{ a: R(-img(1, p, s, al)), m: 'Tu as oublié le coefficient placé devant les parenthèses.' },
{ a: img(a, p, s, 0), m: 'C\'est $h(0)$, la hauteur au départ. Le maximum est atteint au milieu des racines.' },
...(p === 0 ? [] : [{ a: R(-a * al * al), m: 'Remplace $x$ par l\'abscisse du sommet dans **chaque** parenthèse, puis effectue chaque calcul avant de multiplier.' }]),
{ a: R(img(a, p, s, al) / 2), m: 'Reprends le calcul de $h(\\alpha)$ : les deux parenthèses et le coefficient se multiplient, sans autre opération.' }
]);
}
case 'Production rentable': {
const { p, q: s } = f;
const l = [[`[0;${p}]∪[${s};100]`, COTE], [`]${p};${s}[`, 'Aux racines, le bénéfice est nul. Relis la question : ces valeurs conviennent-elles ?'], [`[${p};100]`, 'Teste une grande quantité, par exemple $100$ : le bénéfice est-il encore positif ?'], [`[0;${s}]`, 'Teste $x = 0$ : le bénéfice est-il positif quand on ne fabrique rien ?']];
if (!q.options) return l.map(([a, m]) => ({ a, m }));
return choix((t) => (l.find(([x]) => x === t.replace(/\\left|\\right|\s/g, '').replace(/\\cup/g, '∪')) || [])[1]);
}
case 'Aire maximale d\'un enclos': case 'Aire maximale d’un enclos': {
const [, M, c] = S.match(/A\(x\) = x\((\d+) - (\d?)x\)/), k = +(c || 1), g = nombre(S.match(/Avec \$(\d+)\$ m/)[1]), s = M / k, al = s / 2, A = (x) => x * (M - k * x), be = A(al), x0 = +(S.match(/prendre \$x = (\d+)\$/) || [])[1];
const l = x0 ? [
{ a: be, m: 'C\'est l\'aire maximale. On demande de combien l\'aire augmente par rapport à celle qui était prévue.' },
{ a: A(x0), m: 'C\'est l\'aire prévue au départ. Compare-la à l\'aire maximale.' },
{ a: Math.abs(al - x0), m: 'C\'est un écart entre deux longueurs. On demande un écart entre deux **aires** : calcule-les d\'abord.' },
{ a: al, m: 'C\'est la valeur de $x$ qui donne la plus grande aire. Calcule les deux aires, puis compare-les.' }
] : /Pour quelle valeur de \$x\$/.test(S) ? [
{ a: s, m: 'C\'est une racine de $A$ : pour cette valeur, l\'aire est nulle.' },
{ a: be, m: 'C\'est une aire. On demande la longueur $x$.' },
{ a: +M, m: 'Avec cette valeur, il ne reste pas assez de grillage pour l\'autre côté.' },
{ a: al / 2, m: 'Refais la moyenne des deux racines : on les additionne, puis on divise une seule fois par $2$.' },
{ a: g / (k + 1), m: 'Tous les côtés grillagés seraient égaux. Rien ne dit que l\'aire est alors la plus grande : cherche les racines de $A$.' }
] : /côté parallèle au mur \?/.test(S) ? [
{ a: al, m: 'C\'est la valeur de $x$, la longueur d\'un côté perpendiculaire au mur. On demande l\'autre côté.' },
{ a: s, m: 'C\'est une racine de $A$. Cherche d\'abord la valeur de $x$ qui rend l\'aire maximale.' },
{ a: be, m: 'C\'est une aire. On demande une longueur.' },
{ a: +M, m: 'C\'est toute la longueur du grillage. Il en faut aussi pour les côtés perpendiculaires au mur.' },
{ a: M - al, m: `Le grillage perpendiculaire au mur est posé $${k}$ fois : retire toutes ces longueurs, pas une seule.` }
] : [
{ a: al, m: 'C\'est la valeur de $x$ qui donne la plus grande aire. L\'aire est l\'image de ce nombre par $A$.' },
{ a: s, m: 'C\'est une racine de $A$ : pour cette valeur, l\'aire est nulle. Le maximum est au milieu des racines.' },
{ a: 2 * be, m: 'Reprends le calcul : remplace $x$ par la moyenne des racines dans $A(x)$, puis effectue chaque parenthèse.' },
...(k > 1 ? [{ a: al * (M - al), m: `Le grillage perpendiculaire au mur est posé $${k}$ fois : pour trouver l'autre côté, retire toutes ces longueurs.` }] : []),
{ a: be / 2, m: 'Reprends le calcul : remplace $x$ par la moyenne des racines dans $A(x)$, puis effectue chaque parenthèse.' },
...(k > 1 ? [{ a: al * al, m: 'Un carré ne convient pas ici : le mur remplace un côté. Calcule $A(x)$ au milieu des racines.' }] : []),
...(+M === g / 2 ? [{ a: g * g / 4, m: 'Le grillage fait le tour complet : la moitié de sa longueur suffit pour deux côtés qui se suivent.' }] : [])
];
const juste = x0 ? be - A(x0) : /Pour quelle valeur/.test(S) ? al : /côté parallèle au mur \?/.test(S) ? M / 2 : be;
return nums(l.filter((e, i) => e.a > 0 && e.a !== juste && l.findIndex((x) => x.a === e.a) === i));
}
case 'Axe de symétrie par deux images égales':
return choix((t) => (/^y/.test(t) ? 'L\'axe de symétrie est une droite **verticale** : son équation commence par $x =$.' : /7/.test(t) ? '$7$ est l\'ordonnée commune des deux points. L\'axe se trouve avec leurs abscisses.' : 'Calcule la moyenne des deux abscisses : attention, l\'une d\'elles est négative.'));
default: return [];
}
},
familles_1TC5() {
return {
1: [
() => {
const [a, c] = cherche(() => [pick([1, -1, 2, -2, 0.5, -0.5]), rnd(-3, 3, [0])], ([x, y]) => Math.abs(x) !== Math.abs(y)), f = (x) => a * x * x + c, u = Math.abs(a) === 0.5 ? 2 : 1;
const e = (m, p) => `$f(x) = ${poly([m, 0, p])}$`;
return qcm({
title: 'Reconnaître une fonction d\'après sa parabole', skill: 'Associer une parabole à une fonction x ↦ ax² + c',
statement: `Voici la courbe d'une fonction $f$. Ses points d'abscisses $0$ et $${u}$ sont marqués.${repere({ x: [-4, 4], y: a > 0 ? [-3, 5] : [-5, 3], courbes: [{ f, nom: '', c: C.bleu }], points: [[0, c, ''], [u, f(u), '']], dit: `Parabole tournée vers le ${a > 0 ? 'haut' : 'bas'}, symétrique par rapport à l'axe des ordonnées. Points marqués : le sommet (0 ; ${txt(c)}) et le point (${u} ; ${txt(f(u))}).` })}Quelle est l'expression de $f(x)$ ?`,
bon: e(a, c),
faux: melange([[e(-a, c), 'Regarde de quel côté s\'ouvre la parabole, puis le signe du coefficient de $x^2$ dans cette expression.'],
[e(a, -c), 'Calcule l\'image de $0$ avec cette expression, puis compare-la à la hauteur du sommet.'],
[e(c, a), `Tu as échangé les deux nombres. Avec cette expression, l'image de $0$ serait $${nb(a)}$.`],
[e(Math.abs(a) === 1 ? 2 * a : a / Math.abs(a), c), `Vérifie avec le point d'abscisse $${u}$ : cette expression ne donne pas son ordonnée.`],
[e(-a, -c), 'Regarde de quel côté s\'ouvre la parabole, puis la hauteur de son sommet.']]),
hint1: 'La hauteur du sommet donne un nombre de l\'expression ; le sens d\'ouverture donne un signe.', hint2: `Le sommet donne $f(0)$. Pour trouver le coefficient de $x^2$, lis ensuite $f(${u})$.`,
solution: `Le sommet est $(0 ; ${c})$, donc $f(x) = ax^2 ${plus(c)}$.\n\nOn lit $f(${u}) = ${nb(f(u))}$, donc $a \\times ${u}^2 ${plus(c)} = ${nb(f(u))}$ et $a = ${nb(a)}$.\n\nOn contrôle : $a$ est ${a > 0 ? 'positif, la parabole est bien tournée vers le haut' : 'négatif, la parabole est bien tournée vers le bas'}. La fonction est ${e(a, c)}.`
});
},
net(() => {
const [al, d, y] = cherche(() => [rnd(-4, 6, [0]), rnd(1, 7) * pick([1, -1]), rnd(-9, 9, [0])], ([u, v, w]) => { const r = u + v, s = u - v; return r !== 0 && s !== 0 && w !== s && s !== Math.abs(v); }), p = al + d, haut = rnd(0, 1) === 1;
const Y = (t) => (haut ? 130 - 110 * t * t : 20 + 110 * t * t), X = (t) => 150 + 105 * t, A = [X(d > 0 ? 0.75 : -0.75), Y(0.75)], B = [X(d > 0 ? -0.75 : 0.75), Y(0.75)];
const pts = Array.from({ length: 41 }, (_, i) => -1 + i / 20).map((t) => [X(t), Y(t)]);
const dessin = L(150, 0, 150, 150, { c: C.rouge, d: '6 4', w: 1.8 }) + ligne(pts, { c: C.bleu, w: 2.4 }) + point(A) + point(B)
+ T(A[0] + (d > 0 ? 16 : -16), A[1] + 5, 'A') + T(B[0] + (d > 0 ? -16 : 16), B[1] + 5, 'B') + T(150, 168, `x = ${txt(al)}`, { c: C.rouge });
return {
title: 'Second point à la même hauteur', skill: 'Utiliser la symétrie d\'une parabole',
statement: `Une parabole a pour axe de symétrie la droite d'équation $x = ${al}$. Elle passe par $A(${p} ; ${y})$. Le point $B$ est l'autre point de la parabole de même ordonnée que $A$.${fig(`Schéma qui n'est pas en vraie grandeur : une parabole tournée vers le ${haut ? 'haut' : 'bas'}, son axe de symétrie en pointillés, d'équation x = ${txt(al)}, le point A à ${d > 0 ? 'droite' : 'gauche'} de l'axe et le point B de l'autre côté, à la même hauteur.`, dessin)}*Le schéma n'est pas en vraie grandeur.*\n\nQuelle est l'abscisse de $B$ ?`, answer: String(al - d),
hint1: 'Quel est l\'écart entre l\'abscisse de $A$ et l\'axe ?', hint2: `De $${p}$ à $${al}$, l'écart est $${Math.abs(d)}$. On retrouve le même écart de l'autre côté de l'axe.`,
solution: `L'axe passe au milieu de $A$ et $B$. De $A$ à l'axe, on ${d > 0 ? 'recule' : 'avance'} de $${Math.abs(d)}$ ; on ${d > 0 ? 'recule' : 'avance'} encore de $${Math.abs(d)}$ : $${al} ${plus(-d)} = ${al - d}$.\n\nL'abscisse de $B$ est $${al - d}$. On vérifie : $\\dfrac{${p} + ${par(al - d)}}{2} = ${al}$.`,
fautes: [{ a: String(y), m: 'C\'est l\'ordonnée de $B$, la même que celle de $A$. On demande son abscisse.' }, { a: String(Math.abs(d)), m: 'C\'est l\'écart entre $A$ et l\'axe. Il faut le reporter de l\'autre côté de l\'axe.' }, { a: String(-p), m: 'Tu as pris le symétrique par rapport à l\'axe des ordonnées. Ici, l\'axe de la parabole est ailleurs.' },
{ a: rep(p + al, 2), m: 'C\'est le milieu entre $A$ et l\'axe. C\'est l\'axe qui est au milieu de $A$ et $B$.' }, { a: String(p + al), m: 'Tu as additionné les deux nombres. Pars plutôt de l\'écart entre $A$ et l\'axe.' }, { a: String(al), m: 'C\'est l\'abscisse de l\'axe. Le point $B$ est de l\'autre côté.' }]
};
}),
net(() => {
const [qui, objet, lA, mini, maxi, LA, haut] = pick([
['Au handball, une joueuse tire de loin', 'le ballon', [0.05, 0.1, 0.2], 1.4, 2.4, [6, 20], 6],
['Au badminton, un joueur frappe un volant', 'le volant', [0.05, 0.1, 0.2], 1.2, 2.6, [6, 12], 7],
['Un pompier arrose avec sa lance', 'le jet d\'eau', [0.05, 0.1], 1, 1.8, [10, 24], 10],
['Une élève lance une balle depuis une fenêtre', 'la balle', [0.1, 0.2, 0.25], 3, 8, [8, 16], 12],
['Une plongeuse saute du bord d\'un rocher', 'la plongeuse', [0.5, 1], 2.5, 9, [3, 6], 11]]);
const [a, m, D] = cherche(() => [pick(lA), rnd(1, 4), rnd(LA[0], LA[1])], ([u, v, w]) => { const z = R(u * v * w); return z >= mini && z <= maxi && u * ((v + w) / 2) ** 2 <= haut && w - v > 1 && z !== w && z !== v && !(u === 0.2 && v === 1 && w === 9); }), h0 = R(a * m * D);
return {
title: 'Hauteur au départ d\'une trajectoire', skill: 'Interpréter l\'image de 0 dans un modèle quadratique',
statement: `${qui}. Quand ${objet} a avancé de $x$ mètres à l'horizontale, sa hauteur, en mètres, est $h(x) = ${F(-a, -m, D)}$.\n\nQuelle est sa hauteur au départ, en mètres ?`, answer: rep(h0),
hint1: 'Au départ, quelle distance horizontale a été parcourue ?', hint2: `Remplace $x$ par $0$ dans chaque parenthèse : la première vaut $${m}$.`,
solution: `Au départ, la distance parcourue est $0$ : on calcule $h(0)$.\n\n$h(0) = ${calc(-a, -m, D, 0)} = ${nb(h0)}$\n\nLa hauteur de départ est $${nb(h0)}$ m.`,
fautes: [{ a: String(D), m: 'C\'est une racine : la distance à laquelle la hauteur est nulle. Au départ, c\'est $x$ qui est nul.' }, { a: [String(m * D), String(-m * D)], m: 'Tu as multiplié les deux parenthèses, mais oublié le coefficient placé devant.' }, { a: rep(R(a * ((m + D) / 2) ** 2)), m: 'C\'est la hauteur maximale. On demande la hauteur au départ, quand $x = 0$.' }, { a: '0', m: 'L\'objet ne part pas du sol. Remplace $x$ par $0$, et non $h(x)$ par $0$.' }, { a: [String(m), String(-m)], m: 'Ce nombre se lit dans la première parenthèse. Pour une hauteur, il faut calculer toute l\'expression.' }]
};
}),
() => {
const [intro, f, l] = pick([
['Un ballon est lancé. Quand il a avancé de $x$ mètres, sa hauteur est $h(x)$ mètres.', 'h', [['À quelle distance le ballon retombe-t-il au sol ?', 0], ['De quelle hauteur le ballon part-il ?', 1], ['Jusqu\'à quelle hauteur le ballon monte-t-il ?', 2], ['À quelle distance du départ le ballon est-il le plus haut ?', 3]]],
['Un atelier fabrique $x$ objets par jour. Son bénéfice, en euros, est $B(x)$ ; un bénéfice négatif est une perte.', 'B', [['Pour quelles productions l\'atelier ne gagne-t-il rien et ne perd-il rien ?', 0], ['Combien l\'atelier perd-il s\'il ne fabrique rien ?', 1], ['Quel est le plus grand bénéfice possible ?', 2], ['Combien d\'objets faut-il fabriquer pour gagner le plus possible ?', 3], ['Pour quelles productions l\'atelier gagne-t-il de l\'argent ?', 4]]],
['Une nuit d\'hiver, la température $t$ heures après minuit est $T(t)$ degrés. La courbe de $T$ est une parabole tournée vers le haut.', 'T', [['À quels moments fait-il exactement $0$ degré ?', 0], ['Quelle température fait-il à minuit ?', 1], ['Quelle est la température la plus basse de la nuit ?', 2], ['À quel moment fait-il le plus froid ?', 3], ['À quels moments la température est-elle négative ?', 4]]],
['Une fusée à eau décolle d\'un support. Elle est à $h(t)$ mètres du sol, $t$ secondes après le départ.', 'h', [['Au bout de combien de temps la fusée touche-t-elle le sol ?', 0], ['À quelle hauteur le support se trouve-t-il ?', 1], ['Quelle est l\'altitude maximale de la fusée ?', 2], ['À quel instant la fusée commence-t-elle à redescendre ?', 3]]]]);
const [question, k] = pick(l), v = /T\(t\)|h\(t\)/.test(intro) ? 't' : 'x';
const X = [`les racines de $${f}$`, `l'image $${f}(0)$`, 'l\'ordonnée du sommet', 'l\'abscisse du sommet', `le signe de $${f}(${v})$`];
const M = [`Une racine est une valeur de $${v}$ pour laquelle $${f}(${v}) = 0$. Est-ce ce que demande la question ?`, `$${f}(0)$ est la valeur de $${f}$ quand $${v} = 0$. Est-ce ce que demande la question ?`, `L'ordonnée du sommet est la plus grande ou la plus petite valeur de $${f}(${v})$. La question demande-t-elle cette valeur ?`, `L'abscisse du sommet est la valeur de $${v}$ qui donne le maximum ou le minimum. Est-ce ce que demande la question ?`, `Le signe dit pour quelles valeurs $${f}(${v})$ est positif ou négatif. Est-ce ce que demande la question ?`];
return qcm({
title: 'Traduire une question par un élément de la parabole', skill: 'Interpréter les éléments d\'une parabole dans une situation',
statement: `${intro} On sait que $${f}$ est une fonction polynôme de degré $2$.\n\n« ${question} »\n\nQue faut-il chercher pour répondre ?`,
bon: X[k], faux: melange([0, 1, 2, 3, 4].filter((i) => i !== k).map((i) => [X[i], M[i]])),
hint1: `Demande-toi ce que l'on connaît et ce que l'on cherche : une valeur de $${v}$, ou une valeur de $${f}(${v})$ ?`, hint2: 'Dessine une parabole à main levée et repère le point, ou la partie de la courbe, dont parle la question.',
solution: [`On cherche $${v}$ tel que $${f}(${v}) = 0$ : ce sont les **racines** de $${f}$. On garde celles qui ont un sens dans la situation.`, `La question porte sur le moment où $${v} = 0$ : on calcule l'image **$${f}(0)$**.`, `On cherche la plus ${f === 'T' ? 'petite' : 'grande'} valeur de $${f}(${v})$ : c'est l'**ordonnée du sommet**.`, `On cherche la valeur de $${v}$ pour laquelle $${f}(${v})$ est le plus ${f === 'T' ? 'petit' : 'grand'} : c'est l'**abscisse du sommet**.`, `On cherche les valeurs de $${v}$ pour lesquelles $${f}(${v})$ est ${f === 'T' ? 'négatif' : 'positif'} : on étudie le **signe** de $${f}(${v})$.`][k]
});
}
],
2: [
net(() => {
const t = cherche(() => {
const p = rnd(-5, 4), d = rnd(1, 7), a = pick([1, 1, 2, -1, -1, -2]), y = rnd(-6, 9), s = p + d, X = [p, s];
for (let i = 0; i < 60 && X.length < 5; i++) { const x = rnd(-7, 9); if (!X.includes(x) && !X.includes(p + s - x) && 2 * x !== p + s) X.push(x); }
X.sort((u, v) => u - v);
return { p, s, a, y, X, V: X.map((x) => a * (x - p) * (x - s) + y) };
}, ({ p, s, a, y, X, V }) => { const al = (p + s) / 2, ext = X[V.indexOf(a > 0 ? Math.min(...V) : Math.max(...V))]; return X.length === 5 && p * s !== 0 && s - p > 1 && V.every((v) => Math.abs(v) < 60) && al !== (X[0] + X[4]) / 2 && al !== X[2] && ext !== al && y !== al && al !== (s - p) / 2 && p + s !== 0; });
const { p, s, a, y, X, V } = t, al = (p + s) / 2, ext = X[V.indexOf(a > 0 ? Math.min(...V) : Math.max(...V))];
return {
title: 'Axe trouvé dans un tableau de valeurs', skill: 'Trouver l\'axe de symétrie grâce à deux images égales',
statement: `Voici quelques valeurs d'une fonction $f$ polynôme de degré $2$.\n\n${tableau([['$x$', ...X.map((x) => `$${x}$`)], ['$f(x)$', ...V.map((x) => `$${x}$`)]])}\n\nQuelle est l'abscisse du sommet de la parabole ?`, answer: rep(al),
hint1: 'Deux points de même ordonnée sont symétriques par rapport à l\'axe. Le tableau en montre-t-il ?', hint2: `$f(${p})$ et $f(${s})$ sont égaux : où l'axe passe-t-il ?`,
solution: `On lit $f(${p}) = f(${s}) = ${y}$ : ces deux points sont symétriques par rapport à l'axe de la parabole.\n\nL'axe passe au milieu : $\\dfrac{${p} + ${par(s)}}{2} = ${nb(al)}$. L'abscisse du sommet est $${nb(al)}$.`,
fautes: [{ a: String(ext), m: `C'est la valeur de $x$ qui donne la plus ${a > 0 ? 'petite' : 'grande'} image **du tableau**. Le sommet peut se trouver entre deux colonnes.` }, { a: rep((s - p) / 2), m: 'Tu as pris la moitié de l\'écart entre les deux abscisses. Le milieu est la moitié de leur **somme**.' }, { a: String(p + s), m: 'Tu as additionné les deux abscisses. Il reste à diviser par $2$.' }, { a: String(y), m: 'C\'est l\'image commune des deux nombres. L\'axe se trouve avec leurs abscisses, sur la première ligne.' }, { a: rep((X[0] + X[4]) / 2), m: 'C\'est le milieu du tableau. Ses deux extrémités n\'ont pas la même image.' }]
};
}),
net(() => {
const v = rnd(0, 2), k = v === 1 ? pick([1, 3, 4]) : pick([3, 4, 5]), h0 = v ? pick([10, 15, 20, 25, 30, 40]) : 0;
const [H, scene] = cherche(() => { const h = v === 1 ? pick([85, 90, 100, 110, 120, 130, 140, 150]) : 5 * k * k + h0; return [h, pick([['Un caillou se détache du haut d\'une falaise', 'le caillou', 45, 170], ['Dans une tour d\'essai, on lâche une capsule', 'la capsule', 45, 150], ['Un écrou tombe du haut d\'une grue', 'l\'écrou', 45, 90]])]; }, ([h, s]) => h >= s[2] && h <= s[3]);
const [debut, objet] = scene, r = v === 1 ? H - 5 * k * k : k;
return {
title: 'Chute d\'un objet', skill: 'Utiliser une fonction x ↦ ax² + c dans une situation',
statement: `${debut}. Au bout de $t$ secondes, sa hauteur au-dessus du sol, en mètres, est $h(t) = ${H} - 5t^2$.\n\n${v === 0 ? `Au bout de combien de secondes ${objet} touche-t-${objet.startsWith('la') ? 'elle' : 'il'} le sol ?` : v === 1 ? `À quelle hauteur, en mètres, ${objet} se trouve-t-${objet.startsWith('la') ? 'elle' : 'il'} au bout de $${k}$ ${k > 1 ? 'secondes' : 'seconde'} ?` : `Au bout de combien de secondes ${objet} est-${objet.startsWith('la') ? 'elle' : 'il'} à $${h0}$ m du sol ?`}`, answer: String(r),
hint1: v === 1 ? 'On connaît $t$ et on cherche $h(t)$. Dans $5t^2$, sur quoi le carré porte-t-il ?' : `On connaît la hauteur et on cherche $t$ : quelle équation faut-il écrire ?`, hint2: v === 1 ? `Calcule d'abord $${k}^2$, puis multiplie par $5$.` : `On résout $${H} - 5t^2 = ${h0}$, donc $5t^2 = ${H - h0}$.`,
solution: v === 1 ? `On remplace $t$ par $${k}$ :\n\n$h(${k}) = ${H} - 5 \\times ${k}^2 = ${H} - ${5 * k * k} = ${r}$\n\nLa hauteur est $${r}$ m.` : `${v ? `On cherche $t$ tel que la hauteur soit $${h0}$ m` : 'Au sol, la hauteur est $0$'} : $${H} - 5t^2 = ${h0}$, donc $5t^2 = ${H - h0}$ et $t^2 = ${k * k}$.\n\nLes solutions sont $${k}$ et $-${k}$. Une durée est positive : $t = ${k}$.\n\nLa durée cherchée est $${k}$ s.`,
fautes: v === 1 ? [{ a: String(H - 25 * k * k), m: 'Tu as élevé $5t$ au carré. Le carré ne porte que sur $t$ : on calcule $t^2$, puis on multiplie par $5$.' }, { a: String(5 * k * k), m: 'C\'est la distance déjà parcourue pendant la chute. On demande la hauteur au-dessus du sol.' }, { a: String(H - 10 * k), m: `Tu as doublé $t$ au lieu de l'élever au carré : $${k}^2 = ${k} \\times ${k}$.` }, { a: String(H - 5 * k), m: 'Tu as oublié le carré : dans $5t^2$, on multiplie $5$ par $t \\times t$.' }]
: [{ a: String(k * k), m: 'C\'est la valeur de $t^2$. Il reste à trouver $t$.' }, { a: rep(k * k, 2), m: 'Tu as divisé $t^2$ par $2$. On cherche le nombre positif dont le **carré** est $t^2$.' }, { a: String(H - h0), m: 'C\'est la distance parcourue pendant la chute. On cherche une durée.' }, ...(v ? [{ a: String(H - 5 * h0 * h0), m: 'Tu as remplacé $t$ par une hauteur. C\'est $h(t)$ qui est une hauteur.' }] : [])]
};
}),
net(() => {
const [a, p, q] = cherche(() => [pick([2, 3, 4, 5, -1, -2, -3]), rnd(-7, 7, [0]), rnd(-7, 7, [0])], ([u, x, y]) => x < y && x !== -y && !(u === 2 && x === 1 && y === 4) && !(u === 2 && x === -1 && y === 5) && !(u === -1 && x === -1 && y === 7)), s = p + q, m = p * q;
const bon = [a, -a * s, a * m], E = (l) => repPoly(l);
return {
title: 'Développer une forme factorisée', skill: 'Passer de la forme factorisée à la forme développée',
statement: `Développer et réduire $f(x) = ${F(a, p, q)}$.`, answer: E(bon), answerType: 'developpement',
hint1: `Commence par le produit des deux parenthèses, sans t'occuper du ${a === -1 ? 'signe $-$ placé devant' : `coefficient $${a}$`}.`, hint2: `Le produit des parenthèses est $${poly([1, -s, m])}$. Multiplie ensuite **chaque** terme par $${a}$.`,
solution: `$f(x) = ${F(a, p, q)}$. On développe d'abord les deux parenthèses :\n$$(x ${plus(-p)})(x ${plus(-q)}) = ${poly([1, -s, m])}$$\nPuis on multiplie chaque terme par $${a}$ :\n$$f(x) = ${poly(bon)}$$\nOn contrôle avec $x = 0$ : ${`$${calc(a, p, q, 0)} = ${a * m}$`}, le dernier terme.`,
fautes: [{ a: E([1, -s, m]), m: `Tu as développé les parenthèses, mais oublié le ${a === -1 ? 'signe $-$ placé devant' : `coefficient $${a}$ placé devant`}.` }, { a: E([a, -s, m]), m: `Tu n'as multiplié que le premier terme par $${a}$. Il multiplie tous les termes de la parenthèse.` }, { a: E([a, 0, a * m]), m: 'Il manque les termes en $x$ : chaque terme de la première parenthèse multiplie chaque terme de la seconde.' }, { a: E([a, a * s, a * m]), m: 'Vérifie les signes des deux produits qui donnent les termes en $x$.' }, ...(a === -1 ? [] : [{ a: E([a * a, -a * a * s, a * a * m]), m: `Tu as multiplié les deux parenthèses par $${a}$. Le coefficient ne compte qu'une fois.` }]), { a: E([a, -a * s, m]), m: `Le dernier terme doit aussi être multiplié par $${a}$.` }]
};
})
],
3: [
() => {
const [a, p, q] = cherche(() => [pick([1, -1, 1, -1, 2, -2, 0.5, -0.5]), rnd(-4, 3), rnd(-3, 4)], ([u, x, y]) => { const d = y - x, be = u * d * d / 4, z = u * x * y, al = (x + y) / 2; return d > 1 && d % 2 === 0 && Number.isInteger(be) && Math.abs(be) <= 5 && Number.isInteger(z) && Math.abs(z) <= 4 && z !== 0 && al !== 0 && al !== be && !(u === -1 && x === -1 && y === 3); });
const al = (p + q) / 2, be = img(a, p, q, al), z = a * p * q, V = () => rnd(0, 1) === 1, mot = a > 0 ? 'minimum' : 'maximum';
const P = cherche(() => {
const v = [V(), V(), V(), V(), V()], sens = V(), k = rnd(0, 2);
const un = [{ t: `Le coefficient de $x^2$ est ${v[0] === a > 0 ? 'positif' : 'négatif'}.`, p: `La parabole est tournée vers le ${a > 0 ? 'haut, ce coefficient est positif' : 'bas, ce coefficient est négatif'}.` },
{ t: `Entre les racines, $f(x)$ est ${v[0] === a < 0 ? 'positif' : 'négatif'}.`, p: `Entre les racines, la courbe est ${a > 0 ? 'en dessous' : 'au-dessus'} de l'axe des abscisses.` },
{ t: `La fonction $f$ est ${v[0] === (a > 0) === sens ? 'croissante' : 'décroissante'} sur $${sens ? `\\left[${al} ; +\\infty\\right[` : `\\left]-\\infty ; ${al}\\right]`}$.`, p: `La fonction est ${a > 0 ? 'décroissante, puis croissante' : 'croissante, puis décroissante'} ; elle change de sens en $${al}$.` }][k];
const r = pick([p, q]), fx = v[4] ? r : -r;
return [{ ...un, v: v[0] }, { t: `$f(0) = ${v[1] ? z : al}$`, v: v[1], p: `La courbe coupe l'axe des ordonnées à la hauteur $${z}$.` },
{ t: `L'axe de symétrie a pour équation $x = ${v[2] ? al : be}$.`, v: v[2], p: `L'axe passe par le sommet, d'abscisse $${al}$.` },
{ t: `Le ${mot} de $f$ est $${v[3] ? be : al}$.`, v: v[3], p: `Le ${mot} est l'ordonnée du sommet, $${be}$ ; il est atteint en $${al}$.` },
{ t: `La forme factorisée de $f(x)$ contient le facteur $${fac(fx)}$.`, v: v[4], p: `Les racines sont $${p}$ et $${q}$ : les facteurs sont $${fac(p)}$ et $${fac(q)}$.` }].map((e, i) => ({ ...e, i, r }));
}, (l) => l.some((e) => e.v) && l.some((e) => !e.v) && l[4].r !== 0 && z !== al);
const f = (x) => a * (x - p) * (x - q);
return multi({
titre: 'Lire une parabole', competence: 'Lire les éléments d\'une parabole et les relier à son expression',
sujet: `Voici la parabole d'une fonction $f$ polynôme de degré $2$.${repere({ x: [-5, 5], y: a > 0 ? [be - 1, 5] : [-5, be + 1], pasX: 1, pasY: 1, courbes: [{ f, nom: '', c: C.bleu }], points: [[p, 0, ''], [q, 0, ''], [al, be, '']], dit: `Parabole tournée vers le ${a > 0 ? 'haut' : 'bas'}. Elle coupe l'axe des abscisses en ${txt(p)} et en ${txt(q)}. Son sommet est le point (${txt(al)} ; ${txt(be)}). Elle coupe l'axe des ordonnées à la hauteur ${txt(z)}.` })}`,
propositions: P.map(({ t, v, p: pq }) => ({ t, v, p: pq })),
indice: 'Repère d\'abord sur la courbe les points où elle coupe chacun des deux axes, puis le sommet.', indice2: 'Ne confonds pas l\'abscisse du sommet, lue à l\'horizontale, et son ordonnée, lue à la verticale.'
});
},
net(() => {
const [a, p, q, N] = cherche(() => [pick([1, 2, 3, -1, -2, -3]), rnd(-6, 4, [0]), rnd(3, 16), rnd(8, 15)], ([, x, y, n]) => { const s = (x + y) / 2; return Number.isInteger(s) && s >= 2 && s <= n - 2 && y - x >= 4; });
const s = (p + q) / 2, m = img(a, p, q, s), ou = rnd(0, 1) === 1, sg = (r) => `(x ${r < 0 ? '+' : '-'} ${Math.abs(r)})`, der = N - 1, mot = a > 0 ? 'petite' : 'grande';
return {
title: 'Programme qui cherche un extremum', skill: 'Lire un programme qui balaie les valeurs d\'une fonction',
statement: `Voici un programme en Python.${programme(['def f(x):', `    return ${a === 1 ? '' : a === -1 ? '-' : `${a} * `}${sg(p)} * ${sg(q)}`, '', 'm = f(0)', 's = 0', `for x in range(1, ${N}):`, `    if f(x) ${a > 0 ? '<' : '>'} m:`, '        m = f(x)', '        s = x', `print(${ou ? 's' : 'm'})`], 'python')}Quel nombre affiche-t-il ?`, answer: String(ou ? s : m),
hint1: `La variable m change chaque fois que le programme trouve une image plus ${mot}. Que contient-elle à la fin ? Et s ?`, hint2: `La courbe de $f$ est une parabole tournée vers le ${a > 0 ? 'haut' : 'bas'}. Inutile de calculer les $${N}$ images : où est son sommet ?`,
solution: `À la fin, m contient la plus ${mot} des images de $0$, $1$, …, $${der}$, et s le nombre qui a cette image.\n\nLes racines sont $${p}$ et $${q}$ ; le sommet a pour abscisse $\\dfrac{${p} + ${q}}{2} = ${s}$, un entier compris entre $0$ et $${der}$. Son ordonnée est $${calc(a, p, q, s)} = ${m}$.\n\nLe programme affiche la valeur de ${ou ? 's' : 'm'} : $${ou ? s : m}$.`,
fautes: [{ a: String(ou ? m : s), m: `C'est la valeur finale de ${ou ? 'm' : 's'}. Relis la dernière ligne : quelle variable le programme affiche-t-il ?` }, { a: String(img(a, p, q, 0)), m: 'C\'est la valeur de m avant la boucle. Elle change ensuite.' }, { a: ou ? [String(der), String(N)] : [String(img(a, p, q, der)), String(img(a, p, q, N))], m: 'La variable x va jusqu\'au bout, mais m et s ne changent que si la condition est vraie.' }, ...(ou ? [{ a: String(p + q), m: 'Tu as additionné les racines. L\'abscisse du sommet est leur moyenne.' }] : [])]
};
}),
() => {
const [a, al, c] = cherche(() => [pick([1, 2, 3, 4, -1, -2, -3]), rnd(-6, 6, [0]), rnd(-9, 12, [0])], ([u, v, w]) => !(u === -1 && v === 7) && u * v * v !== w && !(u === 2 && v === 3)), b = -2 * a * al, be = c - a * al * al, r = 2 * al;
return ordre({
titre: 'Trouver le sommet, étape par étape', competence: 'Déterminer l\'axe de symétrie en résolvant f(x) = c',
sujet: `On cherche le sommet de la parabole de $f(x) = ${poly([a, b, c])}$.`, redaction: true,
etapes: [`On cherche les nombres d'image $${c}$ : $${poly([a, b, c])} = ${c}$, donc $${poly([a, b, 0])} = 0$.`,
`On factorise le membre de gauche par $x$ : $x(${poly([a, b])}) = 0$.`,
`Ce produit est nul, donc $x = 0$ ou $x = ${r}$.`,
`Ces deux nombres ont la même image. L'axe de symétrie passe donc au milieu : $\\dfrac{0 + ${par(r)}}{2} = ${al}$.`,
`Le sommet est sur cet axe. Son ordonnée est donc $f(${al}) = ${be}$.`],
retenir: `Le sommet est $\\left(${al} ; ${be}\\right)$. Pour trouver l'axe sans formule, on cherche deux points de même ordonnée.`,
indice: 'Le milieu ne se calcule que si l\'on connaît déjà deux nombres qui ont la même image.'
});
},
net(() => {
const [nom, dMin, dMax, e] = pick([['Une arche de pont', 20, 60, 'de l\'arche'], ['L\'entrée d\'un tunnel', 9, 16, 'du tunnel'], ['Une serre de jardin, vue de face,', 4, 9, 'de la serre']]);
const [D, p, k] = cherche(() => [rnd(dMin, dMax), rnd(1, dMax - 1), pick([0.01, 0.02, 0.03, 0.04, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.5])], ([d, x, u]) => { const m = u * d * d / 4, h = u * x * (d - x); return x < d && Math.abs(d - 2 * x) >= 0.2 * d && Math.min(x, d - x) >= 0.08 * d && m >= 0.3 * d && m <= 0.6 * d && Math.abs(h * 10 - Math.round(h * 10)) < 1e-9 && Math.abs(d - 2 * x) !== Math.min(x, d - x) && h !== Math.abs(d - 2 * x); });
const H = R(k * p * (D - p)), g = Math.abs(D - 2 * p), loin = p > D / 2, z = 250 / D, X = (x) => 20 + x * z, Y = (y) => 160 - y * z, f = (x) => k * x * (D - x), u = Math.min(p, D - p);
const dessin = L(5, 160, 285, 160, { w: 1.6 }) + ligne(arc(f, 0, D, X, Y), { c: C.bleu, w: 2.6 }) + L(X(u), Y(H), X(D - u), Y(H), { c: C.rouge, w: 2.2 }) + T(145, Y(H) + ((f(D / 2) - H) * z > 28 ? -7 : 19), '?', { c: C.rouge, g: 700 })
+ L(X(p), Y(H), X(p), 160, { c: C.vert, d: '5 4', w: 1.6 }) + L(X(0), 172, X(p), 172, { c: C.vert, w: 2 }) + T(X(p / 2), 190, `${p} m`, { c: C.vert }) + L(X(0), 202, X(D), 202, { w: 1.6 }) + T(X(D / 2), 220, `${D} m`);
return {
title: 'Largeur d\'une arche à une hauteur donnée', skill: 'Utiliser l\'axe de symétrie d\'une parabole dans une situation',
statement: `${nom} a la forme d'une parabole, large de $${D}$ m au niveau du sol. À $${p}$ m du pied gauche, sa hauteur est $${nb(H)}$ m.${fig(`Arche parabolique posée sur le sol, large de ${D} m. À ${p} m du pied gauche, un trait vertical en pointillés monte jusqu'à l'arche. À cette hauteur, un segment horizontal, marqué d'un point d'interrogation, joint les deux côtés de l'arche.`, dessin)}Quelle est la largeur ${e} à $${nb(H)}$ m du sol, en mètres ?`, answer: String(g),
hint1: 'La hauteur est la même en deux endroits. Où est le second ?', hint2: `L'axe de symétrie est à $${nb(D / 2)}$ m du pied gauche. Le second point est donc à $${p}$ m du pied droit.`,
solution: `La parabole est symétrique : à $${p}$ m du pied **droit**, la hauteur est aussi $${nb(H)}$ m. Ce second point est à $${D} - ${p} = ${D - p}$ m du pied gauche.\n\nLa largeur est l'écart entre les deux points : $${Math.max(p, D - p)} - ${u} = ${g}$ m. La hauteur $${nb(H)}$ m ne sert pas au calcul.`,
fautes: [{ a: String(D - p), m: 'C\'est la distance entre ce point et le pied droit. Le segment cherché s\'arrête à l\'arche, pas à son pied.' }, { a: rep(g / 2), m: 'C\'est la distance entre l\'axe et l\'un des deux points. La largeur va d\'un point à l\'autre.' }, { a: rep(D / 2), m: 'C\'est la distance entre un pied et l\'axe de symétrie.' }, ...(loin ? [] : [{ a: String(2 * p), m: 'C\'est ce qu\'il faut enlever à la largeur au sol, des deux côtés réunis.' }]), { a: String(p), m: 'C\'est la distance entre le pied gauche et le premier point.' }]
};
})
],
4: [
net(() => {
const [lieu, objet, pr, qt, elle] = pick([
['Un théâtre', 'places', [12, 30], [120, 400], 'il'], ['Une association', 'tee-shirts', [10, 20], [60, 200], 'elle'], ['Un producteur', 'paniers de légumes', [8, 20], [40, 160], 'il'], ['Un club de sport', 'places de tournoi', [6, 15], [80, 300], 'il']]);
const [P, k, r, hausse] = cherche(() => [rnd(pr[0], pr[1]), pick([2, 4, 5, 6, 8, 10, 12, 15, 20]), rnd(10, 60), rnd(0, 1) === 1], ([x, y, z, u]) => { const Q = y * z, al = u ? (z - x) / 2 : (x - z) / 2; return Q >= qt[0] && Q <= qt[1] && Q % 10 === 0 && Number.isInteger(al) && al >= 2 && al <= 0.5 * x && z !== 2 * al + x + al; });
const Q = k * r, al = Math.abs(r - P) / 2, prix = (P + r) / 2, s = hausse ? 1 : -1, qf = Q - s * k * al, A = hausse ? `(${P} + x)(${Q} - ${k}x)` : `(${P} - x)(${Q} + ${k}x)`, r1 = hausse ? -P : -r, r2 = hausse ? r : P;
return {
title: 'Prix de la recette maximale', skill: 'Construire un modèle quadratique et trouver son maximum',
statement: `${lieu} vend $${Q}$ ${objet} à $${P}$ € l'unité. Pour chaque ${hausse ? 'hausse' : 'baisse'} de $1$ € du prix, ${elle} en vend $${k}$ de ${hausse ? 'moins' : 'plus'}.\n\nÀ quel prix, en euros, la recette est-elle la plus grande possible ?`, answer: String(prix),
hint1: `Note $x$ la ${hausse ? 'hausse' : 'baisse'} du prix, en euros. Écris le nouveau prix, puis la nouvelle quantité vendue, en fonction de $x$.`, hint2: `La recette est $R(x) = ${A}$. Pour quelles valeurs de $x$ est-elle nulle ?`,
solution: `Soit $x$ la ${hausse ? 'hausse' : 'baisse'}, en euros. La recette est le prix multiplié par la quantité : $R(x) = ${A}$.\n\nElle s'annule pour $x = ${r1}$ et pour $x = ${r2}$. Le coefficient de $x^2$ est $-${k}$, négatif : le maximum est atteint au milieu des racines, $x = \\dfrac{${r1} + ${r2}}{2} = ${al}$.\n\nLe prix est $${P} ${hausse ? '+' : '-'} ${al} = ${prix}$ €. La recette est alors $${prix} \\times ${qf} = ${nb(prix * qf)}$ €, contre $${nb(P * Q)}$ € au départ.`,
fautes: [{ a: String(al), m: `C'est la ${hausse ? 'hausse' : 'baisse'} qui donne le maximum. On demande le nouveau **prix**.` }, { a: String(P - s * al), m: `Relis l'énoncé : $x$ est une ${hausse ? 'hausse' : 'baisse'} du prix.` }, { a: nb(prix * qf).replace(/\\,/g, ''), m: 'C\'est la recette maximale. On demande le prix qui la donne.' }, { a: String(r), m: hausse ? 'C\'est la hausse pour laquelle on ne vend plus rien. Le maximum est au milieu des deux racines.' : 'Ce nombre vient de la racine négative. Le maximum est au milieu des deux racines.' }, { a: String(P), m: 'À ce prix, la recette n\'est pas la plus grande : calcule-la, puis calcule celle obtenue avec $1$ € de plus et avec $1$ € de moins.' }]
};
}),
net(() => {
const [debut, obst, hs, DD, MM] = pick([
['Au jeu de tennis-ballon, une joueuse frappe un ballon au ras du sol', 'un filet', [1, 1.1], [8, 16], [2, 4]], ['Un footballeur frappe un ballon posé au sol', 'une haie', [1.5, 1.8, 2, 2.5], [16, 40], [4, 9]], ['Un jet d\'eau part du sol', 'un muret', [0.5, 0.8, 1, 1.2], [6, 14], [2, 4.5]]]);
const [D, M, n, o] = cherche(() => [2 * rnd(DD[0] / 2, DD[1] / 2), R(rnd(MM[0] * 10, MM[1] * 10) / 10), rnd(1, DD[1]), pick(hs)], ([d, m, x, ob]) => { const h = 4 * m * x * (d - x) / (d * d); return x < d && x !== d / 2 && Math.abs(h * 100 - Math.round(h * 100)) < 1e-7 && Math.abs(100 * 4 * m / (d * d) - Math.round(400 * m / (d * d))) < 1e-7 && h - ob >= 0.2 && h - ob <= 3 && h < 0.97 * m && x >= 2 && !(d === 12 && m === 1.8); });
const a = R(4 * M / (D * D)), h = R(a * n * (D - n)), rrep = R(h - o), lin = R(M * Math.min(n, D - n) / (D / 2) - o), it = /ballon/.test(debut) ? 'le ballon' : 'le jet';
return {
title: 'Passer au-dessus d\'un obstacle', skill: 'Trouver l\'équation d\'une trajectoire et l\'utiliser',
statement: `${debut}. Sa trajectoire est une parabole : ${it} retombe à $${D}$ m du départ, après être monté à $${nb(M)}$ m au maximum. À $${n}$ m du départ se trouve ${obst} de $${nb(o)}$ m de haut.\n\nDe combien de mètres ${it} passe-t-il au-dessus de cet obstacle ?`, answer: rep(rrep),
hint1: `Note $h(x)$ la hauteur à $x$ mètres du départ. Quelles sont ses racines ? Quel point connais-tu en plus ?`, hint2: `On a $h(x) = ax(x - ${D})$, et le sommet donne $h(${D / 2}) = ${nb(M)}$. Trouve $a$, puis calcule $h(${n})$.`,
solution: `Soit $h(x)$ la hauteur à $x$ mètres du départ. Elle est nulle en $0$ et en $${D}$, donc $h(x) = ax(x - ${D})$.\n\nLe sommet a pour abscisse $${D / 2}$ : $a \\times ${D / 2} \\times (${-D / 2}) = ${nb(M)}$, donc $a = -${nb(a)}$.\n\nAu niveau de l'obstacle : $h(${n}) = ${calc(-a, 0, D, n).replace('\\times (0)', '')} = ${nb(h)}$ m.\n\nL'écart est $${nb(h)} - ${nb(o)} = ${nb(rrep)}$ m.`,
fautes: [{ a: rep(h), m: 'C\'est une hauteur au-dessus du **sol**. Compare-la à celle de l\'obstacle.' }, { a: rep(R(M - o)), m: 'Tu as utilisé la hauteur maximale. L\'obstacle n\'est pas à l\'endroit du sommet.' }, ...(lin > 0 ? [{ a: rep(lin), m: 'Tu as supposé que la hauteur augmente régulièrement, en ligne droite. La trajectoire est une parabole.' }] : []), { a: rep(R(a)), m: 'C\'est, au signe près, le coefficient de la fonction. Il sert à calculer la hauteur au niveau de l\'obstacle.' }]
};
}),
net(() => {
const FORMES = { c: [1, 1, (b) => `un carré de côté $[${b}]$`], t: [0.5, 1, (b, S) => `un triangle rectangle et isocèle en $${S}$, de côté $[${b}]$`], b: [0.5, 0.5, (b) => `un rectangle de base $[${b}]$, deux fois moins haut que large`], d: [2, 2, (b) => `un rectangle de base $[${b}]$, deux fois plus haut que large`] };
const [A, B, M] = pick([['A', 'B', 'M'], ['E', 'F', 'P'], ['R', 'S', 'N']]), un = pick(['cm', 'cm', 'm']), u = un === 'cm' ? 'cm²' : 'm²', LARG = { c: 'le carré', t: 'le triangle', b: 'le rectangle', d: 'le rectangle' };
const [g, d] = pick(['cc', 'ct', 'tc', 'cb', 'bc', 'cd', 'dc', 'td', 'dt', 'bd', 'db']).split(''), [al, hg, tg] = FORMES[g], [be, hd, td] = FORMES[d], s = al + be, sym = al === be;
const Lg = (s === 2.5 ? 5 : s === 2 ? 2 : 3) * (s === 2.5 ? rnd(2, 8) : s === 2 ? rnd(3, 20) : rnd(2, 13)), S = (x) => R(al * x * x + be * (Lg - x) * (Lg - x)), xm = R(be * Lg / s), S0 = S(xm), ex = poly([s, -2 * be * Lg, R(be * Lg * Lg)]);
const quoi = pick(sym ? ['x', 'aire', 'expr'] : ['x', 'aire', 'expr', 'autre']), libres = Array.from({ length: Lg + 1 }, (_, i) => i).filter((p) => 2 * xm - p >= 0 && 2 * xm - p <= Lg && p !== xm), p = pick(libres), autre = R(2 * xm - p);
const W = g === 'd' || d === 'd' ? 190 : 250, part = cherche(() => pick(g === 'd' ? [0.3, 0.36, 0.42] : d === 'd' ? [0.58, 0.64, 0.7] : [0.3, 0.36, 0.42, 0.58, 0.64, 0.7]), (v) => Math.abs(v - xm / Lg) > 0.05), w = W * part, v = W - w, bas = Math.max(w * hg, v * hd) + 10, X = 10 + w, Z = 10 + W;
const forme = (f, x0, l, h, bout, sens, c) => (f === 't' ? polygone([[bout, bas], [bout + sens * l, bas], [bout, bas - l]], { fond: c, f: 0.2, w: 1.8 }) + droit([bout, bas], [bout + sens * l, bas], [bout, bas - l]) : rect(x0, bas - h, l, h, { fond: c, f: 0.2, w: 1.8 }));
const dessin = forme(g, 10, w, w * hg, 10, 1, C.bleu) + forme(d, X, v, v * hd, Z, -1, C.orange) + T(10, bas + 18, A) + T(X, bas + 18, M) + T(Z, bas + 18, B) + T(10 + w / 2, bas - 7, 'x', { g: 700 }) + L(10, bas + 28, Z, bas + 28, { w: 1.6 }) + T(10 + W / 2, bas + 46, `${Lg} ${un}`);
const sans = (t) => t.replace(/\$|\[|\]/g, ''), f1 = tg(`${A}${M}`, A), f2 = td(`${M}${B}`, B), aire = (k, c) => (k === 1 ? c : k === 2 ? `2${c}` : `\\dfrac{${c}}{2}`), a1 = aire(al, 'x^2'), a2 = aire(be, `(${Lg} - x)^2`), bx = nb(2 * be * Lg);
const dit = { c: 'L\'aire d\'un carré est le carré de son côté', t: 'Ce triangle est la moitié d\'un carré', b: 'Le rectangle est la moitié d\'un carré de même base', d: 'Le rectangle est formé de deux carrés de même base' };
const axe = `L'équation $S(x) = S(0)$ s'écrit $${poly([s, -2 * be * Lg, 0])} = 0$, soit $x(${poly([s, -2 * be * Lg])}) = 0$ : ses solutions sont $0$ et $${nb(R(2 * xm))}$${2 * xm > Lg ? ' (cette seconde valeur sort du segment, mais elle sert à placer l\'axe)' : ''}. L'axe de la parabole passe au milieu, à l'abscisse $${nb(xm)}$.`, minimum = `Le coefficient de $x^2$ est $${nb(s)}$, positif : le sommet donne un minimum.`;
const Q = {
x: [`Pour quelle valeur de $x$, en ${un}, l'aire totale des deux figures est-elle la plus petite possible ?`, xm, `${axe} ${minimum}\n\nL'aire totale est la plus petite pour $x = ${nb(xm)}$ ${un}.`,
[[Lg / 2, `C'est le milieu du segment. Une même base ne donne pas la même aire dans les deux figures : étudie la fonction $S$ avant de conclure.`], [S0, 'C\'est une aire. On demande la longueur $x$.'], [2 * xm, `C'est une solution de $S(x) = S(0)$. Où se trouve l'axe de la parabole par rapport aux deux solutions ?`], [Lg, 'Avec cette valeur, une seule figure occupe tout le segment. Calcule l\'aire totale, puis essaie une autre position.'], [0, 'Avec cette valeur, une seule figure occupe tout le segment. Calcule l\'aire totale, puis essaie une autre position.'], [Lg - xm, `Vérifie quelle figure est construite sur $[${A}${M}]$, puis l'aire de chacune en fonction de $x$.`]]],
aire: [`Quelle est la plus petite valeur possible de l'aire totale des deux figures, en ${u} ?`, S0, `${axe} ${minimum}\n\n$S(${nb(xm)}) = ${al === 1 ? '' : `${nb(al)} \\times `}${nb(xm)}^2 + ${be === 1 ? '' : `${nb(be)} \\times `}${nb(R(Lg - xm))}^2 = ${nb(S0)}$. La plus petite aire totale est $${nb(S0)}$ ${u}.`,
[[xm, 'C\'est la valeur de $x$ qui donne le minimum. On demande l\'aire totale.'], [R(al * xm * xm), 'C\'est l\'aire d\'une seule des deux figures. On demande l\'aire **totale**.'], [R(be * (Lg - xm) ** 2), 'C\'est l\'aire d\'une seule des deux figures. On demande l\'aire **totale**.'], [S(Lg / 2), 'C\'est l\'aire totale quand le point est au milieu du segment. Une même base ne donne pas la même aire dans les deux figures : étudie la fonction $S$.'], [S(0), 'C\'est l\'aire totale quand le point est à une extrémité du segment. Essaie une autre position.'], [S(Lg), 'C\'est l\'aire totale quand le point est à une extrémité du segment. Essaie une autre position.']]],
autre: [`Pour $x = ${p}$, l'aire totale des deux figures est $${nb(S(p))}$ ${u}. Pour quelle autre valeur de $x$, en ${un}, obtient-on la même aire totale ?`, autre, `${axe}\n\nDeux abscisses qui ont la même image sont symétriques par rapport à cet axe. L'écart entre $${p}$ et $${nb(xm)}$ est $${nb(Math.abs(R(xm - p)))}$ : l'autre valeur est $${nb(xm)} ${p < xm ? '+' : '-'} ${nb(Math.abs(R(xm - p)))} = ${nb(autre)}$.\n\nOn contrôle : $S(${nb(autre)}) = ${nb(S(autre))}$. L'autre valeur est $x = ${nb(autre)}$ ${un}.`,
[[Lg - p, 'Tu as pris la symétrie par rapport au milieu du segment. Est-ce bien là que passe l\'axe de la parabole ?'], [xm, 'C\'est l\'abscisse du sommet. Cette valeur ne donne pas l\'aire demandée.'], [p, 'C\'est la valeur de l\'énoncé. On en cherche une autre qui donne la même aire.'], [S(p), 'C\'est l\'aire donnée par l\'énoncé. On demande une valeur de $x$.'], [Lg / 2, 'C\'est le milieu du segment. Calcule l\'aire totale à cet endroit : retrouves-tu celle de l\'énoncé ?']]]
}[quoi], E = (l) => repPoly(l), pol = [s, -2 * be * Lg, R(be * Lg * Lg)];
const commun = {
title: 'Deux figures sur un segment', skill: 'Modéliser une aire par une fonction du second degré',
statement: `Le segment $[${A}${B}]$ mesure $${Lg}$ ${un}. On place un point $${M}$ sur ce segment. D'un même côté du segment, on construit ${f1}${/large$|isocèle/.test(f1) ? ',' : ''} et ${f2}. On note $x$ la longueur $${A}${M}$, en ${un}, et $S(x)$ l'aire totale des deux figures, en ${u}.${fig(`Segment ${A}${B} de longueur ${Lg} ${un}, avec un point ${M} entre ${A} et ${B}. Sur ${A}${M}, de longueur x : ${sans(f1)}. Sur ${M}${B} : ${sans(f2)}.`, dessin)}${Q ? Q[0] : 'Exprimer $S(x)$ sous forme développée et réduite.'}`,
hint1: `Exprime la longueur $${M}${B}$ en fonction de $x$, puis l'aire de chaque figure.`
};
const modele = `On a $${M}${B} = ${Lg} - x$. Sur $[${A}${M}]$ : ${dit[g].charAt(0).toLowerCase() + dit[g].slice(1)}, donc l'aire est $${a1}$. Sur $[${M}${B}]$ : ${dit[d].charAt(0).toLowerCase() + dit[d].slice(1)}, donc l'aire est $${a2}$.\n\nL'aire totale est la somme des deux. On développe $(${Lg} - x)^2 = x^2 - ${2 * Lg}x + ${nb(Lg * Lg)}$, et on obtient $S(x) = ${ex}$.`;
if (quoi === 'expr') return { ...commun, answer: E(pol), answerType: 'developpement', hint2: `L'aire construite sur $[${M}${B}]$ est $${a2}$. Développe le carré, puis ajoute l'autre aire.`, solution: modele,
fautes: [[[s, 0, pol[2]], `Développe $(${Lg} - x)^2$ comme un produit de deux parenthèses : il manque un terme en $x$.`], [[s, -pol[1], pol[2]], `Regarde le signe du terme en $x$ dans le développement de $(${Lg} - x)^2$.`], ...(sym ? [] : [[[2, -2 * Lg, Lg * Lg], 'Tu as compté deux carrés. Relis la forme de chaque figure.'], [[s, -2 * al * Lg, R(al * Lg * Lg)], `Vérifie quelle figure est construite sur $[${A}${M}]$ et laquelle sur $[${M}${B}]$.`]]), [[al - be, 2 * be * Lg, R(-be * Lg * Lg)], 'L\'aire totale est la somme des deux aires, pas leur différence.']].map(([l, m]) => ({ a: E(l), m })).filter((x) => x.a !== E(pol)) };
const vus = [Q[1]], fautes = Q[3].filter(([a]) => { const n = R(a); if (vus.includes(n)) return false; vus.push(n); return true; }).map(([a, m]) => ({ a: rep(R(a)), m }));
return { ...commun, answer: rep(Q[1]), hint2: `L'aire totale est $S(x) = ${a1} + ${a2}$. Développe, puis résous $S(x) = S(0)$ : les solutions sont symétriques par rapport à l'axe de la parabole.`, solution: `${modele}\n\n${Q[2]}`, fautes };
}),
net(() => {
const [qui, quoi] = pick([['Un jardinier', 'un potager'], ['Une éleveuse', 'un enclos pour ses poules'], ['Une école', 'un jardin']]), p = prenom();
const [g, w] = cherche(() => [2 * rnd(10, 40), 2 * rnd(3, 12)], ([x, y]) => y <= 0.42 * x && y >= 0.2 * x && y * (x - y) / 2 - x * x / 8 !== 0), c = (g - w) / 2, S0 = w * c, faux = g * g / 8;
return {
title: 'Enclos contre un mur trop court', skill: 'Chercher un maximum sur l\'intervalle du problème',
statement: `${qui} dispose de $${g}$ m de grillage pour clôturer ${quoi} de forme rectangulaire. Un côté, sans grillage, est entièrement placé contre un mur long de $${w}$ m seulement. ${p.nom} prévoit un côté de $${nb(g / 2)}$ m contre le mur : c'est impossible.\n\nQuelle est l'aire maximale, en m², que l'on peut vraiment obtenir ?`, answer: String(S0),
hint1: 'Note $y$ la longueur du côté placé contre le mur. Quelles valeurs $y$ peut-il prendre ?', hint2: `Les deux autres côtés se partagent le reste du grillage : l'aire est $\\dfrac{y(${g} - y)}{2}$, avec $0 < y \\leqslant ${w}$. Le sommet est-il dans cet intervalle ?`,
solution: `Soit $y$ la longueur du côté contre le mur : $0 < y \\leqslant ${w}$. Les deux autres côtés mesurent chacun $\\dfrac{${g} - y}{2}$, donc l'aire est $A(y) = \\dfrac{y(${g} - y)}{2}$.\n\nLes racines sont $0$ et $${g}$ et la parabole est tournée vers le bas : $A$ est croissante jusqu'à $y = ${g / 2}$. Or $${w} < ${g / 2}$ : sur l'intervalle du problème, $A$ est croissante, et son maximum est atteint à la borne $y = ${w}$.\n\n$A(${w}) = \\dfrac{${w} \\times ${g - w}}{2} = ${nb(S0)}$. L'aire maximale est $${nb(S0)}$ m².`,
fautes: [{ a: rep(faux), m: 'C\'est l\'aire au sommet de la parabole. Le côté contre le mur serait plus long que le mur.' }, { a: String(w * (g - w)), m: 'Le reste du grillage se partage entre **deux** côtés.' }, { a: String(w * g), m: 'Le grillage ne forme pas un seul côté : il en couvre trois.' }, { a: String(c), m: 'C\'est la longueur des côtés perpendiculaires au mur. On demande l\'aire.' }, { a: String(w * w), m: 'Un carré n\'est pas obligatoire : avec un côté contre tout le mur, il reste du grillage pour allonger les deux autres.' }]
};
})
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["1TC5"] = "cb0cf9";
