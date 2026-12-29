// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/agregGenAlgebre.js, js/agregGenGroupes.js, js/agregGenArithmetique.js, js/agregGenGeometrie.js, js/agregGenSeries.js, js/agregGenEspaces.js, js/agregGenAnalyse.js, js/agregGenProbas.js, js/agregGenNumerique.js, js/agregGenOraux.js, js/agregGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL1_TAY(tier) {
const more = this._PSA_more('L1TAY', tier);
if (more) return more;
const R = this._L1Q();
const arg = (a) => this.coefStr(a, 'x');
const name = {
exp: (a) => `e^{${arg(a)}}`,
sin: (a) => `\\sin(${arg(a)})`,
cos: (a) => `\\cos(${arg(a)})`,
ln: (a) => `\\ln(1 ${a > 0 ? '+' : '-'} ${this.coefStr(Math.abs(a), 'x')})`,
geo: (a) => `\\dfrac{1}{1 ${a > 0 ? '-' : '+'} ${this.coefStr(Math.abs(a), 'x')}}`
};
const variants = (co, n) => {
const idx = co.map((c, k) => (c[0] !== 0 ? k : -1)).filter((k) => k > 0);
const out = [];
const last = idx[idx.length - 1];
const first = idx[0];
const mod = (f) => { const c2 = co.map((c) => c.slice()); f(c2); return `$${this._L1dl(c2, n)}$`; };
const xk = (k) => (k === 1 ? 'x' : `x^${k}`);
out.push([mod((c) => { c[last] = R.neg(c[last]); }), `Reprendre le terme en $${xk(last)}$ : son signe est-il bien celui que donne le calcul ?`]);
if (first !== last) out.push([mod((c) => { c[first] = R.neg(c[first]); }), `Reprendre le terme en $${xk(first)}$ : ${first === 1 ? 'son coefficient est $f\'(0)$. Quel est le signe de cette dérivée ?' : 'son signe est-il bien celui que donne le calcul ?'}`]);
out.push([mod((c) => { c[last] = R.mul(c[last], R.Q(2)); }), `Reprendre le coefficient de $${xk(last)}$ : ${last === 1 ? 'c\'est $f\'(0)$' : `c'est $\\frac{f^{(${last})}(0)}{${last}!}$`}. Une division a-t-elle été oubliée ?`]);
out.push([mod((c) => { c[last] = R.mul(c[last], R.Q(1, 2)); }), `Reprendre le coefficient de $${xk(last)}$ : ${last === 1 ? 'c\'est $f\'(0)$' : `c'est $\\frac{f^{(${last})}(0)}{${last}!}$`}. Une division a-t-elle été faite en trop ?`]);
return out;
};
if (tier === 1 && Math.random() < 0.4) {
const kind = this.randChoice(['exp', 'sin', 'cos', 'ln', 'geo']);
const a = this.randChoice([-3, -2, -1, 2, 3]);
const k = kind === 'sin' ? 3 : kind === 'cos' ? this.randChoice([2, 4]) : this.randChoice([2, 3, 4]);
const fk = (j) => (j <= 1 ? 1 : j * fk(j - 1));
const co = this._L1TAYbase(kind, a, k);
const c = co[k];
const D = (c[0] * fk(k)) / c[1];
const ans = `$f^{(${k})}(0) = ${D}$`;
const wrong = [R.s(c), String(-D), String(D * k), R.s(R.Q(D, k)), R.s(R.mul(c, R.Q(fk(k - 1))))];
return this._L1x(this.makeMcq(
'L1-TAY', 1, 'Dérivée en 0 lue sur un développement limité',
'Relier les coefficients d\'un DL aux dérivées successives (Taylor-Young)',
`Soit $f(x) = ${name[kind](a)}$. À l'aide du développement limité de $f$ en $0$, calculer $f^{(${k})}(0)$.`,
ans, [...new Set(wrong)].filter((w) => w !== String(D)).map((w) => `$f^{(${k})}(0) = ${w}$`),
`D'après la formule de Taylor-Young, le coefficient de $x^${k}$ dans le DL de $f$ en $0$ vaut $\\frac{f^{(${k})}(0)}{${k}!}$.`,
`Le DL usuel donne $${name[kind](a)} = ${this._L1dl(co, k)}$ : repère le coefficient de $x^${k}$.`,
`$${name[kind](a)} = ${this._L1dl(co, k)}$. Par unicité du DL et d'après Taylor-Young, le coefficient de $x^${k}$ vaut $\\frac{f^{(${k})}(0)}{${k}!}$, donc $f^{(${k})}(0) = ${k}! \\times ${this.paren(R.s(c))} = ${D}$.`
), String(D), 'Saisir un entier.');
}
if (tier === 3 && Math.random() < 0.4) {
const V = this.randInt(0, 2);
let expr; let c; let p; let dl1; let sol;
if (V === 0) {
const a = this.randChoice([1, 2, 3]); const b = this.randChoice([1, 2, 3]);
c = R.Q(a * (3 * b * b - a * a), 6); p = 3;
expr = `\\sin(${arg(a)}) - ${arg(a)}\\cos(${arg(b)})`;
dl1 = `\\sin(${arg(a)}) = ${this.poly([[a, 'x'], [R.s(R.Q(-(a ** 3), 6)), 'x^3']])} + o(x^3)`;
sol = `$${dl1}$ et $${arg(a)}\\cos(${arg(b)}) = ${arg(a)}\\left(${this.poly([[1, ''], [R.s(R.Q(-b * b, 2)), 'x^2']])} + o(x^2)\\right) = ${this.poly([[a, 'x'], [R.s(R.Q(-a * b * b, 2)), 'x^3']])} + o(x^3)$`;
} else if (V === 1) {
const a = this.randChoice([-3, -2, -1, 1, 2, 3]);
c = R.Q(a * a); p = 2;
expr = `e^{${arg(a)}} - 1 - ${name.ln(a)}`;
dl1 = `e^{${arg(a)}} = ${this.poly([[1, ''], [a, 'x'], [R.s(R.Q(a * a, 2)), 'x^2']])} + o(x^2)`;
sol = `$${dl1}$ et $${name.ln(a)} = ${this.poly([[a, 'x'], [R.s(R.Q(-a * a, 2)), 'x^2']])} + o(x^2)$`;
} else {
let a; let b;
do { a = this.randChoice([1, 2, 3]); b = this.randChoice([1, 2, 3, 4]); } while (2 * b === a * a);
c = R.Q(2 * b - a * a, 2); p = 2;
expr = `\\cos(${arg(a)}) - \\dfrac{1}{1 + ${this.coefStr(b, 'x^2')}}`;
dl1 = `\\cos(${arg(a)}) = ${this.poly([[1, ''], [R.s(R.Q(-a * a, 2)), 'x^2']])} + o(x^2)`;
sol = `$${dl1}$ et $\\frac{1}{1 + ${this.coefStr(b, 'x^2')}} = ${this.poly([[1, ''], [-b, 'x^2']])} + o(x^2)$`;
}
const eq = (cc, pp) => `$f(x) \\underset{0}{\\sim} ${this.coefStr(R.s(cc), pp === 1 ? 'x' : `x^${pp}`)}$`;
const right = eq(c, p);
const wrong = [eq(R.neg(c), p), eq(c, p - 1), eq(c, p + 1), eq(R.mul(c, R.Q(2)), p), eq(R.mul(c, R.Q(1, 2)), p)];
return this._L1x(this.makeMcq(
'L1-TAY', 3, 'Équivalent en 0 par développement limité',
'Obtenir un équivalent à partir du premier terme non nul d\'un DL',
`Soit $f(x) = ${expr}$. Déterminer un équivalent de $f$ en $0$ de la forme $c\\,x^p$, avec $c \\neq 0$.`,
right, wrong.map((w, i) => [w, [
'Reprendre le signe du premier terme non nul : dans quel ordre la différence est-elle faite ?',
`Le développement de $f$ n'a pas de terme en $${p - 1 === 1 ? 'x' : `x^${p - 1}`}$ : il se compense ou n'apparaît pas. Chercher le premier coefficient non nul.`,
`Un terme de degré inférieur à $${p + 1}$ subsiste dans le développement, et c'est lui qui l'emporte en $0$.`,
`Reprendre le coefficient de $x^${p}$ dans chacun des deux développements, puis faire la différence. Une division a-t-elle été oubliée ?`,
`Reprendre le coefficient de $x^${p}$ dans chacun des deux développements, puis faire la différence. Une division a-t-elle été faite en trop ?`
][i]]),
'Développe chaque terme en $0$ à un ordre suffisant : les premiers termes se compensent, le premier terme non nul de la différence donne l\'équivalent.',
`Commence par $${dl1}$, puis développe l'autre terme au même ordre.`,
`${sol}. Les termes de plus bas degré se compensent : $f(x) = ${this.coefStr(R.s(c), `x^${p}`)} + o(x^${p})$, donc $f(x) \\underset{0}{\\sim} ${this.coefStr(R.s(c), `x^${p}`)}$.`
), this._L1tup([[c[0], c[1]], p]), 'Saisir le couple (c ; p), par exemple (-1/3;3) pour un équivalent -x³/3.');
}
if (tier === 1) {
const kind = this.randChoice(['exp', 'sin', 'cos', 'ln', 'geo']);
const a = this.randChoice([-3, -2, -1, 1, 2, 3, 4]);
const n = kind === 'cos' ? 4 : 3;
const co = this._L1TAYbase(kind, a, n);
const ref = { exp: 'e^u = 1 + u + \\frac{u^2}{2} + \\frac{u^3}{6} + o(u^3)', sin: '\\sin u = u - \\frac{u^3}{6} + o(u^3)', cos: '\\cos u = 1 - \\frac{u^2}{2} + \\frac{u^4}{24} + o(u^4)', ln: '\\ln(1 + u) = u - \\frac{u^2}{2} + \\frac{u^3}{3} + o(u^3)', geo: '\\frac{1}{1 - u} = 1 + u + u^2 + u^3 + o(u^3)' }[kind];
const ans = `$${this._L1dl(co, n)}$`;
const idx = kind === 'cos' ? [0, 2, 4] : kind === 'sin' ? [1, 3] : [0, 1, 2, 3];
const lett = ['a', 'b', 'c', 'd'];
const form = this.poly(idx.map((k, i) => [1, `${lett[i]}${k === 0 ? '' : k === 1 ? 'x' : `x^${k}`}`]));
return this._L1x(this.makeMcq(
'L1-TAY', 1, 'Développement limité usuel en 0',
a === 1 ? 'Connaître les DL usuels en 0' : 'Composer un DL usuel par substitution',
`Quel est le développement limité à l'ordre ${n} en $0$ de $f(x) = ${name[kind](a)}$ ?`,
ans, variants(co, n),
`Pars du DL usuel : $${ref}$.`,
a === 1 ? `Ici $u = x$ : écris le DL usuel jusqu'à l'ordre ${n}.` : `Substitue $u = ${arg(a)}$ (qui tend vers $0$) et développe chaque puissance.`,
`Avec $u = ${arg(a)}$ dans $${ref}$, on obtient $${name[kind](a)} = ${this._L1dl(co, n)}$.`
), this._L1tup(idx.map((k) => co[k])),
this._L1dlInstr(form, n, idx.length));
}
if (tier === 2) {
const fam = this.randChoice(['prod', 'quot', 'pow']);
if (fam === 'pow') {
const al = this.randChoice([[1, 2], [-1, 2], [1, 3], [-1, 3], [3, 2], [2, 3], [-2, 1], [-3, 1], [5, 2], [-3, 2]]);
const A = R.Q(al[0], al[1]);
const c2 = R.mul(R.mul(A, R.sub(A, R.Q(1))), R.Q(1, 2));
const co = [R.Q(1), A, c2];
const powStr = al[1] === 1 ? `${al[0]}` : `${al[0] < 0 ? '-' : ''}\\frac{${Math.abs(al[0])}}{${al[1]}}`;
const f = `(1 + x)^{${powStr}}`;
return this._L1x(this.makeMcq(
'L1-TAY', 2, 'DL de $(1 + x)^\\alpha$',
'Appliquer la formule du binôme généralisé',
`Quel est le développement limité à l'ordre 2 en $0$ de $f(x) = ${f}$ ?`,
`$${this._L1dl(co, 2)}$`,
[...variants(co, 2), [`$${this._L1dl([R.Q(1), A, R.mul(R.mul(A, R.add(A, R.Q(1))), R.Q(1, 2))], 2)}$`, 'Reprendre le coefficient de $x^2$ : dans la formule, $\\alpha$ est multiplié par $\\alpha - 1$, et non par $\\alpha + 1$.']],
'$(1 + x)^\\alpha = 1 + \\alpha x + \\frac{\\alpha(\\alpha - 1)}{2} x^2 + o(x^2)$.',
`Ici $\\alpha = ${R.s(A)}$ et $\\alpha - 1 = ${R.s(R.sub(A, R.Q(1)))}$.`,
`$\\frac{\\alpha(\\alpha - 1)}{2} = \\frac{${this.paren(R.s(A))} \\times ${this.paren(R.s(R.sub(A, R.Q(1))))}}{2} = ${R.s(c2)}$, d'où $${f} = ${this._L1dl(co, 2)}$.`
), this._L1tup(co), this._L1dlInstr('a + bx + cx^2', 2, 3));
}
const a = this.randChoice([-3, -2, -1, 1, 2, 3]);
const b = this.randChoice([-3, -2, -1, 1, 2, 3]);
const n = 2;
const E = this._L1TAYbase('exp', a, n);
let co; let f; let how;
if (fam === 'prod') {
co = [R.Q(1), R.add(E[1], R.Q(b)), R.add(E[2], R.mul(R.Q(b), E[1]))];
f = `(${this.poly([[1, ''], [b, 'x']])})e^{${arg(a)}}`;
how = `$(${this.poly([[1, ''], [b, 'x']])})\\left(${this._L1dl(E, 2).replace(/ \+ o\(x\^2\)$/, '')}\\right) + o(x^2)$ ; on ne garde que les termes de degré $\\le 2$`;
} else {
const G = this._L1TAYbase('geo', b, n);
co = [0, 1, 2].map((k) => {
let s = R.Q(0);
for (let i = 0; i <= k; i++) s = R.add(s, R.mul(E[i], G[k - i]));
return s;
});
f = `\\dfrac{e^{${arg(a)}}}{${this.poly([[1, ''], [-b, 'x']])}}`;
how = `$e^{${arg(a)}} \\times \\frac{1}{${this.poly([[1, ''], [-b, 'x']])}} = \\left(${this._L1dl(E, 2).replace(/ \+ o\(x\^2\)$/, '')}\\right)\\left(${this._L1dl(G, 2).replace(/ \+ o\(x\^2\)$/, '')}\\right) + o(x^2)$`;
}
return this._L1x(this.makeMcq(
'L1-TAY', 2, 'Produit de développements limités',
'Multiplier des DL en tronquant à l\'ordre voulu',
`Quel est le développement limité à l'ordre 2 en $0$ de $f(x) = ${f}$ ?`,
`$${this._L1dl(co, 2)}$`,
[...variants(co, 2), [`$${this._L1dl([R.Q(1), co[1], E[2]], 2)}$`, 'Le terme en $x^2$ retenu est celui de l\'exponentielle seule. Quels autres produits de termes donnent aussi du $x^2$ ?']],
`Écris le DL à l'ordre 2 de chaque facteur.`,
'Développe le produit et ne conserve que les termes de degré au plus 2.',
`${how}. On obtient $f(x) = ${this._L1dl(co, 2)}$.`
), this._L1tup(co), this._L1dlInstr('a + bx + cx^2', 2, 3));
}
if (tier === 3) {
const fam = this.randChoice(['exp2', 'cos2', 'sin3', 'ln2', 'expdiff', 'sinratio']);
const a = this.randChoice([-3, -2, -1, 2, 3, 4]);
const L = (v) => `$\\ell = ${v}$`;
let expr; let val; let d; let sol;
if (fam === 'exp2') {
expr = `\\dfrac{e^{${arg(a)}} - 1 ${a > 0 ? '-' : '+'} ${this.coefStr(Math.abs(a), 'x')}}{x^2}`;
val = R.Q(a * a, 2); d = [
[R.Q(a * a), 'Dans le développement de $e^u$, par quel nombre le terme $u^2$ est-il divisé ?'],
[R.Q(a, 2), `Ici $u = ${arg(a)}$ : dans $u^2$, le carré porte aussi sur le coefficient de $x$.`],
[R.Q(-a * a, 2), 'Le premier terme non nul du numérateur vient de $\\frac{u^2}{2}$. Quel est son signe ?'],
[R.Q(0), 'Le numérateur tend vers $0$, mais le dénominateur aussi. Pousser le développement jusqu\'au terme en $x^2$.']
];
sol = `$e^{${arg(a)}} = ${this.poly([[1, ''], [a, 'x'], [R.s(R.Q(a * a, 2)), 'x^2']])} + o(x^2)$, donc le numérateur vaut $${this.coefStr(R.s(val), 'x^2')} + o(x^2)$`;
} else if (fam === 'cos2') {
expr = `\\dfrac{1 - \\cos(${arg(a)})}{x^2}`;
val = R.Q(a * a, 2); d = [
[R.Q(a * a), 'Dans le développement de $\\cos u$, par quel nombre le terme $u^2$ est-il divisé ?'],
[R.Q(-a * a, 2), 'Un cosinus ne dépasse jamais $1$ : quel est le signe du numérateur ?'],
[R.Q(1, 2), `C'est la limite obtenue avec $\\cos x$. Ici $u = ${arg(a)}$ : que vaut $u^2$ ?`],
[R.Q(0), 'Le numérateur tend vers $0$, mais le dénominateur aussi. Pousser le développement jusqu\'au terme en $x^2$.']
];
sol = `$\\cos(${arg(a)}) = 1 - \\frac{${this.coefStr(a * a, 'x^2')}}{2} + o(x^2)$, donc $1 - \\cos(${arg(a)}) = ${this.coefStr(R.s(val), 'x^2')} + o(x^2)$`;
} else if (fam === 'sin3') {
expr = `\\dfrac{${arg(a)} - \\sin(${arg(a)})}{x^3}`;
val = R.Q(a ** 3, 6); d = [
[R.Q(-(a ** 3), 6), 'Le numérateur est $u - \\sin u$, et non $\\sin u - u$. Reprendre le signe du terme en $u^3$.'],
[R.Q(a ** 3), 'Dans le développement de $\\sin u$, par quel nombre le terme $u^3$ est-il divisé ?'],
[R.Q(a, 6), `Ici $u = ${arg(a)}$ : dans $u^3$, le cube porte aussi sur le coefficient de $x$.`],
[R.Q(0), 'Le numérateur tend vers $0$, mais le dénominateur aussi. Pousser le développement jusqu\'au terme en $x^3$.']
];
sol = `$\\sin(${arg(a)}) = ${arg(a)} - \\frac{(${arg(a)})^3}{6} + o(x^3)$, donc le numérateur vaut $${this.coefStr(R.s(val), 'x^3')} + o(x^3)$`;
} else if (fam === 'ln2') {
expr = `\\dfrac{\\ln(1 ${a > 0 ? '+' : '-'} ${this.coefStr(Math.abs(a), 'x')}) ${a > 0 ? '-' : '+'} ${this.coefStr(Math.abs(a), 'x')}}{x^2}`;
val = R.Q(-a * a, 2); d = [
[R.Q(a * a, 2), 'Reprendre le développement de $\\ln(1 + u)$ : les signes de ses termes alternent.'],
[R.Q(-a * a), 'Dans le développement de $\\ln(1 + u)$, par quel nombre le terme $u^2$ est-il divisé ?'],
[R.Q(a, 2), `Ici $u = ${arg(a)}$ : dans $u^2$, le carré porte aussi sur le coefficient de $x$. Vérifier aussi le signe du terme en $u^2$.`],
[R.Q(0), 'Le numérateur tend vers $0$, mais le dénominateur aussi. Pousser le développement jusqu\'au terme en $x^2$.']
];
sol = `$\\ln(1 + u) = u - \\frac{u^2}{2} + o(u^2)$ avec $u = ${arg(a)}$, donc le numérateur vaut $${this.coefStr(R.s(val), 'x^2')} + o(x^2)$`;
} else if (fam === 'expdiff') {
let b = this.randChoice([-3, -2, -1, 1, 2, 3, 5]);
if (b === a) b = a + 1;
expr = `\\dfrac{e^{${arg(a)}} - e^{${arg(b)}}}{x}`;
val = R.Q(a - b); d = [
[R.Q(a + b), 'Les deux exponentielles sont retranchées : que deviennent leurs termes en $x$ ?'],
[R.Q(a * b), 'Le numérateur est une différence, pas un produit : que deviennent les termes en $x$ des deux développements ?'],
[R.Q(b - a), 'L\'ordre de la différence a été inversé : quelle exponentielle vient en premier ?'],
[R.Q(1), 'Chaque exponentielle tend vers $1$, donc le numérateur tend vers $0$. Comparer plutôt les termes en $x$.']
];
sol = `$e^{${arg(a)}} = ${this.poly([[1, ''], [a, 'x']])} + o(x)$ et $e^{${arg(b)}} = ${this.poly([[1, ''], [b, 'x']])} + o(x)$, donc le numérateur vaut $${this.coefStr(a - b, 'x')} + o(x)$`;
} else {
const b = this.randChoice([2, 3, 5, 7].filter((v) => v !== Math.abs(a)));
expr = `\\dfrac{\\sin(${arg(a)})}{\\tan(${b}x)}`;
val = R.Q(a, b); d = [
[R.Q(b, a), 'Le quotient des coefficients est inversé : lequel vient du numérateur ?'],
[R.Q(a * b), 'Les coefficients ont été multipliés. Que fait-on des équivalents du numérateur et du dénominateur ?'],
[R.Q(1), `Cela suppose que $\\sin(${arg(a)})$ et $\\tan(${b}x)$ sont équivalents en $0$. Quel est l'équivalent de chacun ?`],
[R.Q(0), 'Le numérateur tend vers $0$, mais le dénominateur aussi. Comparer leurs équivalents en $0$.']
];
sol = `$\\sin(${arg(a)}) \\sim ${arg(a)}$ et $\\tan(${b}x) \\sim ${b}x$ en $0$, donc le quotient est équivalent à $\\frac{${arg(a)}}{${b}x}$`;
}
return this.makeMcq(
'L1-TAY', 3, 'Calcul de limite par développement limité',
'Utiliser un DL (ou un équivalent) pour lever une indétermination',
`Déterminer $\\ell = \\lim\\limits_{x \\to 0} ${expr}$.`,
L(R.s(val)), d.map(([v, m]) => [L(R.s(v)), m]),
'Développe le numérateur jusqu\'au premier terme non nul.',
'Le premier terme non nul du DL donne un équivalent du numérateur.',
`${sol}. Ainsi $\\ell = ${R.s(val)}$.`
);
}
if (Math.random() < 0.3) return this._L1TAY_asym();
const fam = this.randChoice(['lncomp', 'invcomp', 'expcomp', 'sqrt']);
const a = this.randChoice([-3, -2, -1, 1, 2, 3]);
const b = this.randChoice([-3, -2, -1, 1, 2, 3, 4]);
const inner = this.poly([[a, 'x'], [b, 'x^2']]);
let f; let co; let how;
if (fam === 'lncomp') {
f = `\\ln(1 + ${inner})`.replace('+ -', '- ');
co = [R.Q(0), R.Q(a), R.Q(2 * b - a * a, 2)];
how = `Avec $u = ${inner}$ : $\\ln(1 + u) = u - \\frac{u^2}{2} + o(u^2)$ et $u^2 = ${this.coefStr(a * a, 'x^2')} + o(x^2)$`;
} else if (fam === 'invcomp') {
f = `\\dfrac{1}{1 + ${inner}}`.replace('+ -', '- ');
co = [R.Q(1), R.Q(-a), R.Q(a * a - b)];
how = `Avec $u = ${inner}$ : $\\frac{1}{1 + u} = 1 - u + u^2 + o(u^2)$ et $u^2 = ${this.coefStr(a * a, 'x^2')} + o(x^2)$`;
} else if (fam === 'expcomp') {
f = `e^{${inner}}`;
co = [R.Q(1), R.Q(a), R.Q(2 * b + a * a, 2)];
how = `Avec $u = ${inner}$ : $e^u = 1 + u + \\frac{u^2}{2} + o(u^2)$ et $u^2 = ${this.coefStr(a * a, 'x^2')} + o(x^2)$`;
} else {
const k = this.randChoice([-4, -2, 2, 4, 6, 1, -1, 3]);
f = `\\sqrt{1 ${k > 0 ? '+' : '-'} ${this.coefStr(Math.abs(k), 'x')}}`;
co = [R.Q(1), R.Q(k, 2), R.Q(-k * k, 8)];
how = `$\\sqrt{1 + u} = 1 + \\frac{u}{2} - \\frac{u^2}{8} + o(u^2)$ avec $u = ${arg(k)}$`;
}
const askPos = this.randInt(0, 1) === 1 && co[2][0] !== 0;
if (askPos) {
const c2 = co[2];
const tang = this.poly([[R.s(co[0]), ''], [R.s(co[1]), 'x']].reverse());
const pos = c2[0] > 0 ? 'au-dessus' : 'en dessous';
const ans = `$y = ${tang}$, et la courbe est localement ${pos} de sa tangente`;
return this.makeMcq(
'L1-TAY', 4, 'Tangente et position relative par DL',
'Lire tangente et position locale sur un DL d\'ordre 2',
`Soit $f(x) = ${f}$. Quelle est l'équation de la tangente à la courbe de $f$ en $0$ et la position locale de la courbe par rapport à cette tangente ?`,
ans,
[
[`$y = ${tang}$, et la courbe est localement ${c2[0] > 0 ? 'en dessous' : 'au-dessus'} de sa tangente`, 'La tangente est juste. La position se lit sur le signe du coefficient de $x^2$ : reprendre son calcul.'],
[`$y = ${this.poly([[R.s(R.neg(co[1])), 'x'], [R.s(co[0]), '']])}$, et la courbe est localement ${pos} de sa tangente`, 'La pente de la tangente est $f\'(0)$, le coefficient de $x$ dans le développement. Reprendre son signe.'],
[`$y = ${this.poly([[R.s(co[1]), 'x'], [R.s(co[0]), '']])}$, et la courbe traverse sa tangente (point d'inflexion)`, 'Pour que la courbe traverse sa tangente, le coefficient de $x^2$ devrait être nul. Le calculer.']
],
'Calcule le DL de $f$ à l\'ordre 2 en $0$ : $f(x) = a_0 + a_1 x + a_2 x^2 + o(x^2)$.',
'La tangente est $y = a_0 + a_1 x$ ; le signe de $a_2 \\neq 0$ donne la position.',
`${how}, d'où $f(x) = ${this._L1dl(co, 2)}$. La tangente en $0$ est $y = ${tang}$ et $f(x) - (${tang}) \\sim ${this.coefStr(R.s(c2), 'x^2')}$, de signe ${c2[0] > 0 ? 'positif' : 'négatif'} : la courbe est ${pos} de sa tangente au voisinage de $0$.`
);
}
return this._L1x(this.makeMcq(
'L1-TAY', 4, 'DL d\'une fonction composée',
'Composer des développements limités à l\'ordre 2',
`Quel est le développement limité à l'ordre 2 en $0$ de $f(x) = ${f}$ ?`,
`$${this._L1dl(co, 2)}$`,
variants(co, 2),
'Pose $u$ égal à l\'expression qui tend vers $0$ et compose avec le DL usuel.',
'Ne garde que les termes de degré au plus 2 dans $u$ et $u^2$.',
`${how}, d'où $f(x) = ${this._L1dl(co, 2)}$.`
), this._L1tup(co), this._L1dlInstr('a + bx + cx^2', 2, 3));
},
_L1Q() {
const Q = (n, d = 1) => {
if (d < 0) { n = -n; d = -d; }
const k = this.gcd(n, d);
return [n / k, d / k];
};
return {
Q,
add: (x, y) => Q(x[0] * y[1] + y[0] * x[1], x[1] * y[1]),
sub: (x, y) => Q(x[0] * y[1] - y[0] * x[1], x[1] * y[1]),
mul: (x, y) => Q(x[0] * y[0], x[1] * y[1]),
neg: (x) => [-x[0], x[1]],
s: (x) => this.frac(x[0], x[1]),
isZero: (x) => x[0] === 0
};
},
_L1x(q, input, instruction, answerType) {
if (q && q.type === 'mcq') {
q.exactAnswer = typeof input === 'string' ? input : this._L1in(input);
if (instruction) q.exactInstruction = instruction;
if (answerType) q.exactAnswerType = answerType;
}
return q;
},
_L1in(x) {
if (!Array.isArray(x)) return String(x);
let [n, d] = x;
if (d < 0) { n = -n; d = -d; }
const g = this.gcd(Math.abs(n), d) || 1;
n /= g; d /= g;
return d === 1 ? String(n) : `${n}/${d}`;
},
_L1TAY_asym() {
const R = this._L1Q();
const fam = this.randChoice(['exp', 'sqrt', 'ln']);
const ov = (k, pw = '') => `${k < 0 ? '-' : '+'} \\frac{${Math.abs(k)}}{${pw}}`;
let f; let m; let p; let c; let dev; let ref;
if (fam === 'exp') {
const al = this.randChoice([1, 1, 2, -1]);
const a = this.randChoice([-3, -2, -1, 1, 2, 3]);
let be = this.randInt(-3, 3);
if (al * a + 2 * be === 0) be += 1;
const lin = this.poly([[al, 'x'], [be, '']]);
const ua = `${a < 0 ? '-' : ''}\\frac{${Math.abs(a)}}{x}`;
f = `${be === 0 && al === 1 ? 'x' : `(${lin})`}e^{${ua}}`;
m = R.Q(al); p = R.Q(be + al * a); c = R.Q(al * a * a + 2 * be * a, 2);
ref = `e^{u} = 1 + u + \\frac{u^2}{2} + o(u^2)$ avec $u = ${ua}`;
dev = `f(x) = (${lin})\\left(1 ${ov(a, 'x')} + \\frac{${a * a}}{2x^2} + o\\left(\\frac{1}{x^2}\\right)\\right)`;
} else if (fam === 'sqrt') {
const b = this.randChoice([-6, -4, -3, -2, 2, 3, 4, 6]);
let k = this.randNonZero(-5, 9);
if (4 * k === b * b) k += 1;
f = `\\sqrt{${this.poly([[1, 'x^2'], [b, 'x'], [k, '']])}}`;
m = R.Q(1); p = R.Q(b, 2); c = R.Q(4 * k - b * b, 8);
const u = `${b < 0 ? '-' : ''}\\frac{${Math.abs(b)}}{x} ${ov(k, 'x^2')}`;
ref = `\\sqrt{1 + u} = 1 + \\frac{u}{2} - \\frac{u^2}{8} + o(u^2)$ avec $u = ${u}`;
dev = `f(x) = x\\sqrt{1 + u}$ pour $x > 0$, avec $u = ${u}`;
} else {
const a = this.randChoice([-3, -2, -1, 1, 2, 3, 4]);
const ua = `${a < 0 ? '-' : ''}\\frac{${Math.abs(a)}}{x}`;
f = `x^2 \\ln\\left(1 ${ov(a, 'x')}\\right)`;
m = R.Q(a); p = R.Q(-a * a, 2); c = R.Q(a ** 3, 3);
ref = `\\ln(1 + u) = u - \\frac{u^2}{2} + \\frac{u^3}{3} + o(u^3)$ avec $u = ${ua}`;
dev = `f(x) = x^2\\left(${ua} - \\frac{${a * a}}{2x^2} ${ov(c[0], `${c[1] === 1 ? '' : c[1]}x^3`)} + o\\left(\\frac{1}{x^3}\\right)\\right)`;
}
const aff = (mm, pp) => this.poly([[R.s(mm), 'x'], [R.s(pp), '']]);
const line = (mm, pp) => `$y = ${aff(mm, pp)}$`;
const cx = `\\frac{${Math.abs(c[0])}}{${c[1] === 1 ? '' : c[1]}x}`;
const posTxt = `$f(x) - (${aff(m, p)}) \\sim ${c[0] < 0 ? '-' : ''}${cx}$, de signe ${c[0] > 0 ? 'positif' : 'négatif'} pour $x > 0$ : la courbe est ${c[0] > 0 ? 'au-dessus' : 'en dessous'} de son asymptote au voisinage de $+\\infty$.`;
return this._L1x(this.makeMcq(
'L1-TAY', 4, 'Asymptote oblique par développement asymptotique',
'Étudier la position d\'une courbe par rapport à son asymptote',
`Soit $f(x) = ${f}$. Déterminer l'équation $y = mx + p$ de l'asymptote oblique à la courbe de $f$ en $+\\infty$.`,
line(m, p),
[line(m, R.neg(p)), line(m, R.Q(0)), line(m, R.mul(p, R.Q(2))), line(R.add(m, R.Q(1)), p), line(m, R.add(p, R.Q(1))), line(R.neg(m), p), line(m, R.sub(p, R.Q(1)))],
'Développe $f(x)$ en puissances de $\\frac{1}{x}$ : $f(x) = mx + p + \\frac{c}{x} + o\\left(\\frac{1}{x}\\right)$.',
`Utilise $${ref}$.`,
`$${dev}$, d'où $f(x) = ${aff(m, p)} ${c[0] < 0 ? '-' : '+'} ${cx} + o\\left(\\frac{1}{x}\\right)$. L'asymptote est la droite ${line(m, p)} ; ${posTxt}`
), `y=${this.polyPlain([m, p])}`, 'Écrire l\'équation réduite sous la forme $y = mx + p$.', 'equationDroite');
},
_L1dlInstr(form, n, k, fname = 'f(x)') {
const ex = { 2: '(2;-1/3)', 3: '(1;-2;1/2)', 4: '(1;-2;1/2;0)' }[k];
return `Écrire $${fname} = ${form} + o(x^${n})$ et saisir (${['a', 'b', 'c', 'd'].slice(0, k).join(' ; ')}), par exemple ${ex}.`;
},
_L1tup(arr) {
return `(${arr.map((x) => this._L1in(x)).join(';')})`;
},
_L1dl(coeffs, n, v = 'x') {
const R = this._L1Q();
const terms = coeffs.map((c, k) => [R.s(c), k === 0 ? '' : k === 1 ? v : `${v}^{${k}}`]).map(([c, m]) => [c, m.replace(/\^\{(\d)\}$/, '^$1')]);
return `${this.poly(terms)} + o(${n === 1 ? v : v + '^' + n})`;
},
_L1TAYbase(kind, a, n) {
const R = this._L1Q();
const fact = (k) => (k <= 1 ? 1 : k * fact(k - 1));
const out = [];
for (let k = 0; k <= n; k++) {
let c = R.Q(0);
if (kind === 'exp') c = R.Q(a ** k, fact(k));
else if (kind === 'sin') c = k % 2 === 1 ? R.Q((k % 4 === 1 ? 1 : -1) * a ** k, fact(k)) : R.Q(0);
else if (kind === 'cos') c = k % 2 === 0 ? R.Q((k % 4 === 0 ? 1 : -1) * a ** k, fact(k)) : R.Q(0);
else if (kind === 'ln') c = k === 0 ? R.Q(0) : R.Q((k % 2 === 1 ? 1 : -1) * a ** k, k);
else if (kind === 'geo') c = R.Q(a ** k);
out.push(c);
}
return out;
},
_PSA_more(code, tier) {
const g = this[`_${code}_psa`];
const d = g ? g.call(this, tier) : null;
if (!d || !d.f || !d.f.length || Math.random() >= d.p) return null;
return this.randChoice(d.f).call(this, tier);
},
_L1TAY_psa(tier) {
return { 1: { p: 0.34, f: [this._PSA_tayPoly] }, 2: { p: 0.34, f: [this._PSA_tayQuot] }, 3: { p: 0.34, f: [this._PSA_tayPuiss] } }[tier] || null;
},
_PSA_tayPoly() {
const c3 = this.randNonZero(-3, 3), c2 = this.randInt(-4, 4), c1 = this.randInt(-4, 4), c0 = this.randInt(-5, 5);
const asc = [c0, c1, c2, c3], x0 = this.randNonZero(-2, 2), k = this.randChoice([1, 2]);
const C = [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1]];
let bk = 0;
for (let j = k; j <= 3; j++) bk += asc[j] * C[j][k] * x0 ** (j - k);
const der = k === 1 ? [3 * c3, 2 * c2, c1] : [6 * c3, 2 * c2];
const fk = k === 1 ? 1 : 2, dname = k === 1 ? "P'" : "P''";
return this.makeExact('L1-TAY', 1, 'Formule de Taylor pour un polynôme', 'Appliquer la formule de Taylor aux polynômes',
`Soit $P(x) = ${this.polyX([c3, c2, c1, c0])}$. On écrit $P(x) = \\displaystyle\\sum_{k=0}^{3} b_k (x ${this.formatSign(-x0)})^k$.\n**Calculer $b_${k}$.**`,
String(bk),
`D'après la formule de Taylor pour les polynômes, $b_k = \\dfrac{P^{(k)}(${x0})}{k!}$.`,
`Tu as $${dname}(x) = ${this.polyX(der)}$ ; évalue-la en $${x0}$.`,
`$${dname}(${x0}) = ${bk * fk}$, donc $b_${k} = \\dfrac{${bk * fk}}{${k}!} = ${bk}$.`,
{ instruction: 'Saisir un nombre entier.' });
},
_PSA_tayQuot() {
let a, b;
do { a = this.randNonZero(-4, 4); b = this.randNonZero(-4, 4); } while (a === b);
const num = this.poly([[1, ''], [a, 'x']]), den = this.poly([[1, ''], [b, 'x']]);
return this.makeExact('L1-TAY', 2, 'Développement limité d\'un quotient', 'Développer un quotient en 0',
`Soit $f(x) = \\dfrac{${num}}{${den}}$.\n**Déterminer le coefficient de $x^2$ dans le développement limité de $f$ à l'ordre $2$ en $0$.**`,
String(b * b - a * b),
'Utilise $\\dfrac{1}{1 + u} = 1 - u + u^2 + o(u^2)$ quand $u \\to 0$, puis multiplie par le numérateur en ne gardant que les termes de degré au plus $2$.',
`Avec $u = ${this.coefStr(b, 'x')}$ : $\\dfrac{1}{${den}} = ${this.poly([[1, ''], [-b, 'x'], [b * b, 'x^2']])} + o(x^2)$.`,
`$f(x) = (${num})(${this.poly([[1, ''], [-b, 'x'], [b * b, 'x^2']])}) + o(x^2) = ${this.poly([[1, ''], [a - b, 'x'], [b * b - a * b, 'x^2']])} + o(x^2)$. Le coefficient de $x^2$ est $${b * b - a * b}$.`,
{ instruction: 'Saisir un nombre entier.' });
},
_PSA_tayPuiss() {
if (Math.random() < 0.5) {
const a = this.randNonZero(-5, 5), b = this.randInt(1, 4);
const inner = `1 ${a < 0 ? '-' : '+'} \\frac{${Math.abs(a)}}{x}`;
return this.makeExact('L1-TAY', 3, 'Forme indéterminée $1^{\\infty}$', 'Lever une indétermination par un équivalent',
`On admet que $L = \\displaystyle \\lim_{x \\to +\\infty} \\left(${inner}\\right)^{${this.coefStr(b, 'x')}}$ existe et s'écrit $L = e^k$.\n**Déterminer $k$.**`,
String(a * b),
'Écris $u^v = e^{v \\ln u}$, puis utilise l\'équivalent $\\ln(1 + h) \\sim h$ quand $h \\to 0$.',
`L'exposant devient $${this.coefStr(b, 'x')} \\ln\\left(${inner}\\right)$, et $\\ln\\left(${inner}\\right) \\sim ${a < 0 ? '-' : ''}\\frac{${Math.abs(a)}}{x}$.`,
`$${this.coefStr(b, 'x')} \\ln\\left(${inner}\\right) \\sim ${this.coefStr(b, 'x')} \\times ${a < 0 ? '\\left(-' : ''}\\frac{${Math.abs(a)}}{x}${a < 0 ? '\\right)' : ''} = ${a * b}$, donc l'exposant tend vers $${a * b}$ et $L = ${a * b === 1 ? 'e' : `e^{${a * b}}`}$ : $k = ${a * b}$.`,
{ instruction: 'Saisir k (nombre entier).' });
}
const a = this.randNonZero(-6, 6), b = this.randInt(1, 5);
const base = this.poly([[1, ''], [a, 'x']]), bx = this.coefStr(b, 'x');
return this.makeExact('L1-TAY', 3, 'Forme indéterminée $1^{\\infty}$', 'Lever une indétermination par un équivalent',
`On admet que $L = \\displaystyle \\lim_{x \\to 0} \\left(${base}\\right)^{\\frac{1}{${bx}}}$ existe et s'écrit $L = e^k$.\n**Déterminer $k$.**`,
this._L1in([a, b]),
'Écris $u^v = e^{v \\ln u}$, puis utilise l\'équivalent $\\ln(1 + h) \\sim h$ quand $h \\to 0$.',
`L'exposant devient $\\dfrac{\\ln(${base})}{${bx}}$, et $\\ln(${base}) \\sim ${this.coefStr(a, 'x')}$ en $0$.`,
`$\\dfrac{\\ln(${base})}{${bx}} \\sim \\dfrac{${this.coefStr(a, 'x')}}{${bx}} = ${this.frac(a, b)}$, donc $L = ${a === b ? 'e' : `e^{${this.frac(a, b)}}`}$ : $k = ${this.frac(a, b)}$.`,
{ instruction: 'Saisir k, sous forme de fraction irréductible si besoin.' });
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const r = String.raw;
const R = (a, b) => U.randInt(a, b);
const NZ = (a, b) => U.randNonZero(a, b);
const pick = (arr) => U.randChoice(arr);
const factorial = (n) => { let v = 1; for (let i = 2; i <= n; i++) v *= i; return v; };
const binomial = (n, k) => { let v = 1; for (let i = 1; i <= k; i++) v = (v * (n - k + i)) / i; return Math.round(v); };
function rat(n, d) {
if (d < 0) { n = -n; d = -d; }
const g = U.gcd(n, d);
n /= g; d /= g;
return { n, d, tex: U.frac(n, d), input: d === 1 ? String(n) : `${n}/${d}` };
}
function ask(id, t, title, skill, statement, answer, distractors, h1, h2, sol, exact, instruction) {
const q = U.makeMcq(id, t, title, skill, statement, answer, distractors, h1, h2, sol);
if (exact === null) q.keepMcq = true;
else if (exact !== undefined) {
q.exactAnswer = String(exact);
if (instruction) q.exactInstruction = instruction;
}
return U.applyExactPolicy(q, t);
}
const DEDICATED = {
'agreg-11'(t, id) {
const fam = {
limiteDL() {
let S, v, sol, h2;
const kind = R(1, 4);
do {
const a = NZ(-4, 4), A = Math.abs(a), b = R(1, 4), c = R(1, 4);
if (kind === 1) {
const m = (k) => (k === 1 ? 'x' : `${k}x`);
S = r`\frac{\sin(${m(A)}) - ${m(A)}\cos(${m(b)})}{x^3}`;
v = rat(3 * A * b * b - A ** 3, 6);
h2 = r`$\sin u = u - \frac{u^3}{6} + o(u^3)$ et $\cos u = 1 - \frac{u^2}{2} + o(u^2)$.`;
sol = r`Le numérateur vaut $-\frac{${A ** 3}x^3}{6} + \frac{${A * b * b}x^3}{2} + o(x^3)$.`;
} else if (kind === 2) {
S = r`\frac{\ln(1 ${a < 0 ? '-' : '+'} ${A === 1 ? '' : A}x) - \frac{${U.coefStr(a, 'x')}}{1 + ${b === 1 ? '' : b}x}}{x^2}`;
v = rat(2 * a * b - a * a, 2);
h2 = r`$\ln(1 + u) = u - \frac{u^2}{2} + o(u^2)$ et $\frac{1}{1 + u} = 1 - u + o(u)$.`;
sol = r`Les termes en $x$ se compensent, et le coefficient de $x^2$ au numérateur est $-\frac{${a * a}}{2} ${a * b < 0 ? '-' : '+'} ${Math.abs(a * b)}$.`;
} else if (kind === 3) {
S = r`\frac{\cos(${A === 1 ? '' : A}x) - e^{-${b === 1 ? '' : b}x^2}}{x^2}`;
v = rat(2 * b - a * a, 2);
h2 = r`$\cos u = 1 - \frac{u^2}{2} + o(u^2)$ et $e^u = 1 + u + o(u)$.`;
sol = r`Le numérateur vaut $-\frac{${a * a}x^2}{2} + ${b === 1 ? '' : b}x^2 + o(x^2)$.`;
} else {
S = r`\frac{e^{${A === 1 ? '' : A}x} - \frac{1 + ${A + c}x}{1 + ${c === 1 ? '' : c}x}}{x^2}`;
v = rat(A * A + 2 * A * c, 2);
h2 = r`$e^u = 1 + u + \frac{u^2}{2} + o(u^2)$ et $\frac{1}{1 + u} = 1 - u + u^2 + o(u^2)$.`;
sol = r`$\frac{1 + ${A + c}x}{1 + ${c === 1 ? '' : c}x} = 1 + ${A === 1 ? '' : A}x - ${A * c === 1 ? '' : A * c}x^2 + o(x^2)$ : le coefficient de $x^2$ au numérateur est $\frac{${A * A}}{2} + ${A * c}$.`;
}
} while (v.n === 0);
return ask(id, t, 'Limite par développements limités', 'Utiliser un développement limité',
r`Calculez $\displaystyle\lim_{x \to 0}${S}$.`,
`$${v.tex}$`, [`$${U.frac(-v.n, v.d)}$`, '$0$', `$${U.frac(v.n + v.d, v.d)}$`, `$${U.frac(2 * v.n, v.d)}$`],
r`À quel ordre faut-il développer le numérateur, compte tenu du dénominateur ?`, h2,
r`${sol} La limite est $${v.tex}$.`, v.input);
},
deriveeZero() {
const kind = R(1, 3);
let f, n, v, sol;
if (kind === 1) {
const p = R(1, 4), k = R(1, 3), a = NZ(-3, 3);
n = p + k;
v = (factorial(n) / factorial(k)) * a ** k;
f = r`${p === 1 ? 'x' : `x^${p}`}e^{${U.coefStr(a, 'x')}}`;
sol = r`$f(x) = \sum_{k \geq 0}\frac{${U.paren(a)}^k}{k!}x^{k + ${p}}$ : le coefficient de $x^${n}$ est $\frac{${U.paren(a)}^${k}}{${k}!}$`;
} else if (kind === 2) {
const al = NZ(-4, 4), be = NZ(-4, 4), a = pick([-3, -2, 2, 3]);
n = R(3, 5);
const c = al * a ** (n - 1) + be * a ** n;
v = factorial(n) * c;
f = r`\frac{${U.poly([[al, 'x'], [be, '']])}}{${U.poly([[1, ''], [-a, 'x']])}}`;
sol = r`$\frac{1}{${U.poly([[1, ''], [-a, 'x']])}} = \sum_{k \geq 0}${U.paren(a)}^kx^k$ : le coefficient de $x^${n}$ dans $f$ est $${al} \times ${U.paren(a)}^${n - 1} ${be < 0 ? '-' : '+'} ${Math.abs(be)} \times ${U.paren(a)}^${n} = ${c}$`;
} else {
const p = R(1, 3), q = R(2, 3), k = R(1, 2), a = pick([-3, -2, 2, 3]);
n = p + q * k;
v = factorial(n) * a ** k;
f = r`\frac{${p === 1 ? 'x' : `x^${p}`}}{${U.poly([[1, ''], [-a, `x^${q}`]])}}`;
sol = r`$f(x) = \sum_{k \geq 0}${U.paren(a)}^kx^{${q}k + ${p}}$ : le coefficient de $x^${n}$ est $${a ** k}$`;
}
return ask(id, t, 'Dérivée d\'ordre n à l\'origine', 'Utiliser un développement en série entière',
r`Soit $f(x) = ${f}$. Calculez $f^{(${n})}(0)$.`,
`$${v}$`, [`$${v / n}$`, `$${-v}$`, `$${v / factorial(n)}$`, '$0$'].filter((x) => /^\$-?\d+\$$/.test(x)),
r`Ne dérivez pas $${n}$ fois : utilisez l'unicité du développement en série entière.`,
r`$f^{(${n})}(0)$ est égal à $${n}!$ fois le coefficient de $x^${n}$.`,
r`${sol}, donc $f^{(${n})}(0) = ${v}$.`, v);
},
sommeRiemann() {
const p = R(1, 3), a = R(0, 4), b = R(1, 3), m = R(1, 3);
const v = rat((a + b * m) ** (p + 1) - a ** (p + 1), b * (p + 1));
return ask(id, t, 'Limite d\'une somme de Riemann', 'Calculer une limite de somme',
r`Calculez $\displaystyle\lim_{n \to +\infty}\frac{1}{n^${p + 1}}\sum_{k=1}^{${m === 1 ? '' : m}n}${a === 0 && p === 1 ? U.coefStr(b, 'k') : `(${U.poly([[a, 'n'], [b, 'k']])})${p > 1 ? `^${p}` : ''}`}$.`,
`$${v.tex}$`, [`$${U.frac((a + b) ** (p + 1) - a ** (p + 1), b * (p + 1))}$`, `$${U.frac((a + b * m) ** (p + 1) - a ** (p + 1), p + 1)}$`, `$${U.frac(v.n * 2, v.d)}$`, `$${U.frac((a + b * m) ** p, 1)}$`],
r`Faites apparaître $\frac1n\sum f\big(\frac kn\big)$.`,
r`La variable $\frac kn$ parcourt l'intervalle $[0 ; ${m}]$ : la limite est une intégrale sur cet intervalle.`,
r`La somme vaut $\frac1n\sum_{k=1}^{${m === 1 ? '' : m}n}f\big(\frac kn\big)$ avec $f(x) = ${p > 1 ? `(${U.poly([[a, ''], [b, 'x']])})^${p}` : U.poly([[a, ''], [b, 'x']])}$. Elle tend vers $\int_0^{${m}}f(x)\,dx = ${v.tex}$.`, v.input);
},
minimumPuissances() {
let p, q, x0, A, B;
do {
p = R(1, 3); q = R(1, 3); x0 = R(1, 3); A = R(1, 5);
B = (p * A * x0 ** (p + q)) / q;
} while (!Number.isInteger(B) || B > 900);
const v = rat(A * x0 ** p * (p + q), q);
return ask(id, t, 'Minimum d\'une somme de puissances', 'Utiliser la convexité',
r`Quel est le minimum de $f(x) = ${U.coefStr(A, p === 1 ? 'x' : `x^${p}`)} + \dfrac{${B}}{${q === 1 ? 'x' : `x^${q}`}}$ sur $]0 ; +\infty[$ ?`,
`$${v.tex}$`, [`$${x0}$`, `$${A + B}$`, `$${U.frac(v.n + v.d, v.d)}$`, `$${U.frac(2 * v.n, v.d)}$`],
r`$f$ est la somme de deux fonctions convexes : que dire d'un point critique ?`,
r`Résolvez $f'(x) = 0$, soit $x^${p + q} = ${x0 ** (p + q)}$.`,
r`Sur $]0 ; +\infty[$, $f$ est convexe et dérivable, donc un point critique est un minimum global. $f'(x) = 0$ équivaut à $${p * A === 1 ? '' : p * A}x^${p + q} = ${q * B}$, soit $x = ${x0}$. Le minimum est $f(${x0}) = ${A * x0 ** p} + ${U.frac(B, x0 ** q)} = ${v.tex}$.`, v.input);
},
regularite() {
const q = R(1, 4), trig = pick([r`\sin`, r`\cos`]);
const [k, type] = pick([[1, 'D'], [1, 'C'], [2, 'D'], [2, 'C'], [3, 'D'], [3, 'C'], [0, 'C']]);
const v = type === 'C' ? k * (q + 1) + 1 : (k - 1) * (q + 1) + 2;
const txt = type === 'C' ? (k === 0 ? r`continue sur $\mathbb{R}$` : r`de classe $\mathcal{C}^${k}$ sur $\mathbb{R}$`) : `${['', '', 'deux fois ', 'trois fois '][k]}dérivable en $0$`;
return ask(id, t, 'Régularité d\'une fonction oscillante', 'Étudier la régularité en un point',
r`Pour $p \in \mathbb{N}$, soit $f(x) = x^p${trig}\Big(\dfrac{1}{${q === 1 ? 'x' : `x^${q}`}}\Big)$ si $x \neq 0$ et $f(0) = 0$. Quel est le plus petit entier $p$ pour lequel $f$ est ${txt} ?`,
`$${v}$`, [`$${v + 1}$`, `$${v - 1}$`, `$${v + q}$`, `$${k + 1}$`, `$${v + 2}$`],
r`Chaque dérivation de la fonction composée fait perdre plusieurs puissances de $x$ : combien ?`,
r`Pour $x \neq 0$, le terme dominant de la dérivée est, au signe près, $${q === 1 ? '' : q}x^{p - ${q + 1}}$ fois une fonction oscillante.`,
r`${k === 0 ? 'La fonction' : `Pour $x \\neq 0$, chaque dérivation abaisse de $${q + 1}$ l'exposant du terme dominant. ${type === 'C' ? `La dérivée d'ordre $${k}$` : k === 1 ? 'La fonction' : `La dérivée d'ordre $${k - 1}$`}`} est dominée au voisinage de $0$ par $x^{${type === 'C' ? (k === 0 ? 'p' : `p - ${k * (q + 1)}`) : k === 1 ? 'p' : `p - ${(k - 1) * (q + 1)}`}}$ fois une fonction oscillante sans limite. ${type === 'C' ? 'Elle tend vers $0$ si et seulement si cet exposant est strictement positif' : 'Son taux d\'accroissement en $0$ a une limite si et seulement si cet exposant est strictement supérieur à $1$'} : $p \geq ${v}$.`,
v, 'Saisir un nombre entier.');
},
erreurRiemann() {
const [a, b] = t >= 4 ? pick([[0, 2], [1, 2], [1, 3], [0, 3], [-1, 1]]) : [0, 1];
let f, fa, fb;
do {
if (Math.random() < 0.55 || a < 0) {
const p = R(2, 4), al = NZ(-4, 4), be = R(-4, 4);
f = U.poly([[al, `x^${p}`], [be, 'x']]);
fa = [al * a ** p + be * a, 1]; fb = [al * b ** p + be * b, 1];
} else {
const al = R(1, 5), be = R(1, 4);
f = r`\frac{${al}}{x + ${be}}`;
fa = [al, a + be]; fb = [al, b + be];
}
} while (fa[0] * fb[1] === fb[0] * fa[1]);
const h = b - a;
const v = rat(h * (fb[0] * fa[1] - fa[0] * fb[1]), 2 * fa[1] * fb[1]);
const sum = h === 1 && a === 0 ? r`\frac1n\sum_{k=1}^nf\Big(\frac kn\Big)` : r`\frac{${h}}{n}\sum_{k=1}^nf\Big(${a === 0 ? '' : `${a} + `}\frac{${h === 1 ? '' : h}k}{n}\Big)`;
return ask(id, t, 'Terme d\'erreur d\'une somme de Riemann', 'Estimer l\'erreur d\'une méthode d\'intégration',
r`Soit $f(x) = ${f}$. Calculez la limite suivante :
$$\lim_{n \to +\infty}n\left(${sum} - \int_{${a}}^{${b}}f(x)\,dx\right)$$`,
`$${v.tex}$`, [`$${U.frac(-v.n, v.d)}$`, `$${U.frac(2 * v.n, v.d)}$`, '$0$', `$${U.frac(v.n + v.d, v.d)}$`],
r`Comparez sur chaque petit intervalle : l'erreur fait intervenir $f'$.`,
r`Pour $f$ de classe $\mathcal{C}^1$ sur $[a ; b]$, l'erreur des rectangles à droite est $\frac{b-a}{2n}\big(f(b) - f(a)\big) + o\big(\frac1n\big)$.`,
r`Sur un intervalle $[x_{k-1} ; x_k]$ de longueur $h = \frac{${h}}{n}$, $hf(x_k) - \int_{x_{k-1}}^{x_k}f = \int_{x_{k-1}}^{x_k}(t - x_{k-1})f'(t)\,dt$, de l'ordre de $\frac{h^2}{2}f'(x_k)$. En sommant, l'erreur est $\frac h2\int_{${a}}^{${b}}f' + o\big(\frac1n\big)$. La limite est $\frac{${h}}{2}\big(f(${b}) - f(${a})\big) = ${v.tex}$.`, v.input);
},
domaineIntegrale() {
const p = R(2, 6), q = R(2, 6), s = R(1, 4);
const T = pick([
{ N: r`\ln(1 + t^${p})`, z: p, g: 0, i: 'croît moins vite que toute puissance strictement positive de $t$' },
{ N: r`1 - e^{-t^${p}}`, z: p, g: 0, i: 'tend vers $1$' },
{ N: r`\arctan(t^${p})`, z: p, g: 0, i: r`tend vers $\frac\pi2$` },
{ N: r`\frac{t^${p}}{(1 + t)^${q}}`, z: p, g: p - q, i: r`est équivalente à $t^{${p - q}}$` },
{ N: r`\sqrt{1 + t^{${2 * p}}} - 1`, z: 2 * p, g: p, i: `est équivalente à $t^{${p}}$` },
{ N: s === 1 ? r`t - \sin t` : r`t^${s} - \sin(t^${s})`, z: 3 * s, g: s, i: `est équivalente à $t${s > 1 ? `^${s}` : ''}$` }
]);
const count = T.z - T.g - 1, max = Math.random() < 0.35;
const v = max ? T.z : count;
return ask(id, t, 'Domaine de convergence d\'une intégrale', 'Étudier une intégrale généralisée',
r`On considère $I(\alpha) = \displaystyle\int_0^{+\infty}\frac{1}{t^\alpha}\Big(${T.N}\Big)dt$, où $\alpha \in \mathbb{R}$. ${max ? r`Quel est le plus grand entier $\alpha$ pour lequel $I(\alpha)$ converge ?` : r`Pour combien d'entiers relatifs $\alpha$ l'intégrale $I(\alpha)$ converge-t-elle ?`}`,
`$${v}$`, [`$${v + 1}$`, `$${v + 2}$`, `$${Math.max(0, v - 1)}$`, `$${max ? count : T.z}$`],
r`La fonction intégrée est positive : étudiez séparément le voisinage de $0$ et celui de $+\infty$.`,
r`En $0$, la parenthèse est équivalente à une constante fois $t^{${T.z}}$. Faites de même en $+\infty$.`,
r`En $0$, la fonction est équivalente à une constante strictement positive fois $t^{${T.z} - \alpha}$ : convergence si et seulement si $\alpha < ${T.z + 1}$. En $+\infty$, la parenthèse ${T.i} : convergence si et seulement si $\alpha > ${T.g + 1}$. L'intégrale converge donc pour $${T.g + 1} < \alpha < ${T.z + 1}$${max ? `, et le plus grand entier est $${v}$` : `, ce qui donne $${v}$ ${v > 1 ? 'entiers' : 'entier'}`}.`, v);
},
pointIntermediaire() {
const n = R(1, 5), g = R(1, 4), m = n + g;
const v = rat(1, binomial(m, n));
const fact = factorial(n);
const D = (k) => (k === 1 ? "f'(0)" : k === 2 ? "f''(0)" : `f^{(${k})}(0)`);
const nul = g === 1 ? '' : g === 2 ? r`, $${D(n + 1)} = 0$` : r`, $${D(n + 1)} = ${g === 3 ? '' : r`\dots = `}${D(m - 1)} = 0$`;
const taylor = n === 1 ? 'f(h) = f(0)' : r`f(h) = \sum_{k=0}^{${n - 1}}\frac{h^k}{k!}f^{(k)}(0)`;
return ask(id, t, 'Point intermédiaire dans la formule de Taylor', 'Analyser une formule de Taylor',
r`Soit $f$ de classe $\mathcal{C}^\infty$ au voisinage de $0$${nul} et $${D(m)} \neq 0$. Pour $h > 0$ petit, on écrit la formule de Taylor-Lagrange $${taylor} + ${n === 1 ? 'h' : r`\frac{h^${n}}{${fact}}`}${n === 1 ? "f'" : n === 2 ? "f''" : `f^{(${n})}`}(\theta_hh)$ avec $\theta_h \in {]0 ; 1[}$. Calculez $\displaystyle\lim_{h \to 0^+}\theta_h${g === 1 ? '' : `^${g}`}$.`,
`$${v.tex}$`, [`$${U.frac(1, m)}$`, `$${U.frac(1, 2)}$`, `$${U.frac(1, n + 1)}$`, `$${U.frac(1, v.d + 1)}$`, `$${U.frac(1, factorial(g + 1))}$`],
r`Comparez avec la formule de Taylor-Young à l'ordre $${m}$.`,
r`Développez aussi la dérivée d'ordre $${n}$ au point $\theta_hh$, avec la formule de Taylor-Young à l'ordre $${g}$.`,
r`Notons $A = ${D(m)} \neq 0$. À l'ordre $${m}$, la formule de Taylor-Young donne, au-delà du terme en $h^${n}$, la contribution $\frac{A}{${m}!}h^${m} + o(h^${m})$. Par ailleurs, la dérivée d'ordre $${n}$ en $\theta_hh$ vaut $${D(n)} + \frac{A}{${g}!}(\theta_hh)^${g} + o(h^${g})$. En identifiant, $\frac{A}{${n}!\,${g}!}\theta_h^${g} \to \frac{A}{${m}!}$, donc la limite est $\frac{${n}!\,${g}!}{${m}!} = ${v.tex}$.`, v.input);
}
};
const byTier = {
1: ['limiteDL', 'deriveeZero', 'sommeRiemann'],
2: ['limiteDL', 'minimumPuissances', 'deriveeZero', 'regularite'],
3: ['erreurRiemann', 'regularite', 'domaineIntegrale', 'minimumPuissances'],
4: ['domaineIntegrale', 'pointIntermediaire', 'erreurRiemann']
};
return fam[pick(byTier[t])]();
}
};
const api = { AGREG_DEDICATED: Object.assign({}, window.MathsGenerators.AGREG_DEDICATED, DEDICATED) };
Object.assign(window.MathsGenerators, api);
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const pick = (arr) => window.MathsGenUtils.randChoice(arr);
const SOURCES = {
'agreg-11': ['L1-TAY']
};
const EXTERNE = new Set([
'Valeur d\'un polynôme cyclotomique', 'Nombre de facteurs irréductibles sur les rationnels', 'Nombre premier du critère d\'Eisenstein', 'Calcul d\'un résultant',
'Composantes connexes d\'une partie de la droite', 'Convolution de deux fonctions en escalier', 'Exposants de convergence dans Lᵖ',
'Localiser un spectre avec les disques', 'Conditionnement pour la norme infinie', 'Dernier pivot d\'une factorisation LU',
'Facteur de convergence de la puissance inverse', 'Gauss-Seidel pour une matrice tridiagonale',
'Degré d\'une extension de corps', 'Exposant d\'un groupe quotient'
]);
const SKIPPED = {
'agreg-11': ['DL d\'une fonction composée']
};
const VOUS_SURS = {
fais: 'faites', refais: 'refaites', écris: 'écrivez', réécris: 'réécrivez', décris: 'décrivez', résous: 'résolvez', construis: 'construisez',
reconnais: 'reconnaissez', soustrais: 'soustrayez', choisis: 'choisissez', descends: 'descendez', déduis: 'déduisez', réduis: 'réduisez',
prends: 'prenez', mets: 'mettez', lis: 'lisez', retiens: 'retenez', dois: 'devez', peux: 'pouvez', obtiens: 'obtenez', tu: 'vous',
reprends: 'reprenez', relis: 'relisez', pars: 'partez', comprends: 'comprenez', vois: 'voyez', sais: 'savez', viens: 'venez', perds: 'perdez', remets: 'remettez', as: 'avez',
ta: 'votre', ton: 'votre', tes: 'vos', toi: 'vous'
};
const VOUS_VERBES = Object.assign({
essaie: 'essayez', complète: 'complétez', intègre: 'intégrez', procède: 'procédez', considère: 'considérez', sépare: 'séparez', repère: 'repérez'
}, ...('calcule cherche commence développe utilise remplace décompose pose compte factorise divise multiplie identifie passe compare annule isole diagonalise '
+ 'étudie majore minore applique compose pense note exploite vérifie change élimine ajoute reporte trigonalise dérive additionne dresse teste regroupe '
+ 'détermine traite regarde contrôle montre relie recommence oublie trouve simplifie recalcule recopie place garde évalue dessine trace résume rappelle distingue raisonne normalise').split(' ').map((v) => ({ [v]: `${v}z` })));
const SUJETS = new Set('on il elle ils elles qui je nous vous ce cela ça'.split(' '));
function vouvoyer(text) {
const kept = [];
const s = String(text).replace(/-tu(?!\p{L})/gu, '-vous').replace(/(^|[^\p{L}])(as|es|\p{L}+es)-vous/giu, (m, a, v) => `${a}${/^as$/i.test(v) ? (v[0] === 'A' ? 'Avez' : 'avez') : /^es$/i.test(v) ? 'êtes' : v.replace(/es$/, 'ez')}-vous`)
.replace(/(^|[^\p{L}])(tu (?:(?:ne|le|la|les|l'|n'|y|en) ?)*)(\p{L}+)es(?!\p{L})/giu, '$1$2$3ez').replace(/```[\s\S]*?```|`[^`\n]+`|\$\$[\s\S]+?\$\$|\$[^$]+?\$|<[^>]+>/g, (m) => `\uE000${kept.push(m) - 1}\uE001`);
let start = true, link = 0, imperative = false, subject = false;
const out = s.replace(/[\p{L}]+|\uE000\d+\uE001|[^\p{L}\uE000]+/gu, (tok) => {
if (!/^\p{L}/u.test(tok)) {
if (/[.!?:;\n•]/.test(tok)) { start = true; link = 0; imperative = false; subject = false; }
else if (tok[0] === '\uE000') { start = false; link = 0; }
else if (/[,(]/.test(tok)) link = 2;
return tok;
}
const w = tok.toLowerCase();
const v = VOUS_SURS[w] || ((start || (!subject && (link === 2 || (link && imperative)))) && VOUS_VERBES[w]);
if (v) { imperative = true; subject = false; start = false; link = 0; return tok[0] === w[0] ? v : v[0].toUpperCase() + v.slice(1); }
if (SUJETS.has(w)) subject = true;
link = w === 'puis' ? 2 : /^(et|ou|mais|ensuite|enfin)$/.test(w) ? link || 1 : w === 'n' ? link : 0;
start = false;
return tok;
});
return out.replace(/(^|[^\p{L}])te ramener/gu, '$1vous ramener').replace(/\uE000(\d+)\uE001/g, (m, i) => kept[+i]);
}
const NOTATIONS = {};
function licence(chapterId, sources, t) {
const skipped = SKIPPED[chapterId] || [];
let q = null;
for (let i = 0; i < 20 && !q; i++) {
q = window.MathsAdvancedGenerators.generate(pick(sources), t + 1);
if (q && skipped.includes(q.title)) q = null;
}
if (!q) return null;
const notation = NOTATIONS[chapterId];
if (notation) {
const conv = (x) => (typeof x === 'string' ? x.replace(/\$[^$]+\$/g, notation) : Array.isArray(x) ? x.map(conv) : x);
['statement', 'hint1', 'hint2', 'solution', 'answer', 'options', 'explanations'].forEach((k) => { if (q[k]) q[k] = conv(q[k]); });
if (q.fautes) q.fautes = q.fautes.map((x) => ({ ...x, a: conv(x.a), m: conv(x.m) }));
}
['statement', 'hint1', 'hint2', 'solution'].forEach((k) => {
if (typeof q[k] !== 'string') return;
q[k] = vouvoyer(q[k]);
if (chapterId === 'agreg-08') {
q[k] = q[k].replace(/\\,\{\}\^\{t\}\s*u/g, '\\,u^{\\mathsf T}').replace(/(signature[^.]{0,20}\(\d), (\d\))/gi, '$1 ; $2');
}
});
if (q.fautes) q.fautes = q.fautes.map((x) => ({ ...x, m: vouvoyer(x.m) }));
return q;
}
const STATIC_SHARE = { 1: 0.35, 2: 0.35, 3: 0.45, 4: 0.6 };
const DEDICATED_SHARE = 0.7;
const api = {
AGREG_SOURCES: Object.assign({}, window.MathsGenerators.AGREG_SOURCES, SOURCES),
_agregGenerate(chapterId, tier) {
const t = Math.min(4, Math.max(1, parseInt(tier, 10) || 1));
const ded = (window.MathsGenerators.AGREG_DEDICATED || {})[chapterId];
const sources = t <= 3 && window.MathsAdvancedGenerators ? SOURCES[chapterId] || [] : [];
if (!ded && !sources.length) return null;
if (Math.random() < STATIC_SHARE[t]) return null;
const useDed = ded && (!sources.length || Math.random() < DEDICATED_SHARE);
let q = null;
try {
q = useDed ? ded(t, chapterId) : licence(chapterId, sources, t);
} catch (e) {
q = null;
}
if (!q || !q.statement) return null;
if (EXTERNE.has(q.title)) q.statement = `(Programme de l'externe.) ${q.statement}`;
q.chapterId = chapterId;
q.tier = t;
q.id = `${chapterId}-${useDed ? 'ded' : 'lic'}-gen-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
return q;
}
};
Object.keys(SOURCES).forEach((id) => {
api['generate' + id] = function (tier) {
return api._agregGenerate(id, tier);
};
});
Object.assign(window.MathsGenerators, api);
})();
(window.MathsChapitres = window.MathsChapitres || {})["agreg-11"] = "a050aa";
