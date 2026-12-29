// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL1.js, js/complementsL1b.js, js/complementsL1c.js : ne pas modifier.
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
const vir = (x) => String(+x.toFixed(6)).replace('.', ',');
const facto = (n) => (n < 2 ? 1 : n * facto(n - 1));
const qa = (x, y) => red(x[0] * y[1] + y[0] * x[1], x[1] * y[1]), qm = (x, y) => red(x[0] * y[0], x[1] * y[1]);
const polyL = (cs, v = 'x') => {
let s = '';
cs.forEach(([p, q], k) => { if (!p) return; const m = k ? (k === 1 ? v : `${v}^${k}`) : '', c = Math.abs(p) === q && m ? '' : fr(Math.abs(p), q); s += s ? (p < 0 ? ' - ' : ' + ') + c + m : (p < 0 ? '-' : '') + c + m; });
return s || '0';
};
const polyS = (cs) => {
let s = '';
cs.forEach(([p, q], k) => { if (!p) return; const m = k ? (k === 1 ? 'x' : `x^${k}`) : '', a = Math.abs(p), c = m ? (a === 1 ? m : a + m) + (q > 1 ? '/' + q : '') : ft(a, q); s += s ? (p < 0 ? ' - ' : ' + ') + c : (p < 0 ? '-' : '') + c; });
return s || '0';
};
const axT = (a, v = 'x') => (a === 1 ? v : a === -1 ? `-${v}` : a + v);
const USUELS = {
exp: { t: (a) => `e^{${axT(a)}}`, c: (k) => [1, facto(k)], u: 'e^u', g: r`\dfrac{u^k}{k!}` },
cos: { t: (a) => r`\cos(${axT(a)})`, c: (k) => (k % 2 ? [0, 1] : [k % 4 ? -1 : 1, facto(k)]), u: r`\cos u`, g: r`(-1)^p\dfrac{u^{2p}}{(2p)!}` },
sin: { t: (a) => r`\sin(${axT(a)})`, c: (k) => (k % 2 ? [k % 4 === 1 ? 1 : -1, facto(k)] : [0, 1]), u: r`\sin u`, g: r`(-1)^p\dfrac{u^{2p+1}}{(2p+1)!}` },
ln: { t: (a) => r`\ln(1 ${a < 0 ? '-' : '+'} ${axT(Math.abs(a))})`, c: (k) => (k ? [k % 2 ? 1 : -1, k] : [0, 1]), u: r`\ln(1 + u)`, g: r`(-1)^{k-1}\dfrac{u^k}{k}` },
inv: { t: (a) => r`\dfrac{1}{1 ${a < 0 ? '+' : '-'} ${axT(Math.abs(a))}}`, c: () => [1, 1], u: r`\dfrac{1}{1 - u}`, g: 'u^k' },
arctan: { t: (a) => r`\arctan(${axT(a)})`, c: (k) => (k % 2 ? [k % 4 === 1 ? 1 : -1, k] : [0, 1]), u: r`\arctan u`, g: r`(-1)^p\dfrac{u^{2p+1}}{2p+1}` }
};
const coefTAY = () => {
const f = USUELS[pick(['exp', 'cos', 'sin', 'ln', 'inv', 'arctan'])], a = rnd(-3, 3, [0, 1]); let k; do k = rnd(2, 5); while (!f.c(k)[0]);
const c = qm(f.c(k), [a ** k, 1]);
return exo({
title: 'Un coefficient dans un développement limité', skill: 'Composer un DL usuel avec ax',
statement: r`Soit $f(x) = ${f.t(a)}$.

**Quel est le coefficient de $x^${k}$ dans le développement limité de $f$ en $0$ à l'ordre $${k}$ ?**

*Donner un entier ou une fraction irréductible.*`,
answer: ft(...c), placeholder: 'Ex. : -4/3',
hint1: r`Pose $u = ${axT(a)}$, qui tend vers $0$. De quel DL usuel s'agit-il ?`, hint2: r`Le terme général du DL de $${f.u}$ est $${f.g}$. Remplace $u$ par $${axT(a)}$, sans oublier la puissance de $${a}$.`,
solution: r`On pose $u = ${axT(a)}$, qui tend vers $0$ avec $x$. Dans le DL de $${f.u}$, le terme en $u^${k}$ est $${polyL([...Array(k).fill([0, 1]), f.c(k)], 'u')}$.

Or $u^${k} = ${par(a)}^${k}\,x^${k} = ${lin([[a ** k, `x^${k}`]])}$. Le coefficient cherché est donc $${fr(...f.c(k))} \times ${par(a ** k)} = ${fr(...c)}$.`
});
};
const deriveeTAY = () => {
const k = rnd(2, 4), cs = Array.from({ length: k + 1 }, () => pick([[rnd(-5, 5), 1], [rnd(-5, 5, [0]), pick([2, 3, 4, 6])]])).map((x) => red(...x)); cs[k] = red(rnd(-7, 7, [0]), pick([2, 3, 4, 5, 6]));
const v = qm(cs[k], [facto(k), 1]), D = `f${k === 2 ? "''" : k === 3 ? "'''" : '^{(4)}'}(0)`;
return exo({
title: 'Lire une dérivée dans un développement limité', skill: 'Relier DL et dérivées successives',
statement: r`$f$ est de classe $C^{\infty}$ sur $\mathbb{R}$ et, quand $x \to 0$ :

$$f(x) = ${polyL(cs)} + o(x^${k}).$$

**Combien vaut $${D}$ ?**

*Donner un entier ou une fraction irréductible.*`,
answer: ft(...v), placeholder: 'Ex. : 15/2',
hint1: r`Écris la formule de Taylor-Young pour $f$ en $0$, puis compare avec ce DL.`, hint2: r`La partie régulière est unique : le coefficient de $x^${k}$ est $\dfrac{${D}}{${k}!}$.`,
solution: r`$f$ est de classe $C^{\infty}$, donc la formule de Taylor-Young s'applique : le coefficient de $x^${k}$ est $\dfrac{${D}}{${k}!}$.

Par unicité de la partie régulière, $\dfrac{${D}}{${facto(k)}} = ${fr(...cs[k])}$. Donc $${D} = ${facto(k)} \times ${cs[k][0] < 0 ? `\\left(${fr(...cs[k])}\\right)` : fr(...cs[k])} = ${fr(...v)}$.`
});
};
const courbeTAY = () => {
const a1 = pick([1, -1, 2, -2, 0.5, -0.5]), a0 = rnd(-1, 2, [0, a1]), a2 = pick([0.5, -0.5, 0.25, -0.25]), F = (x) => red(4 * x, 4), T = (c, d, e) => `$f(x) = ${polyL([F(c), F(d), F(e)])} + o(x^2)$`;
const fig = repere({
x: [-2, 2], y: [-5, 6], ux: 70, uy: 24, titre: `Courbe d'une fonction f en trait plein et sa tangente au point d'abscisse 0 en tirets. Elles se touchent au point (0 ; ${vir(a0)}). La tangente passe aussi par le point (2 ; ${vir(a0 + 2 * a1)}). La courbe est ${a2 > 0 ? 'au-dessus' : 'en dessous'} de la tangente.`,
corps: (X, Y) => courbe(X, Y, (x) => a0 + a1 * x + a2 * x * x, -2, 2) + `<line x1="${X(-2)}" y1="${Y(a0 - 2 * a1)}" x2="${X(2)}" y2="${Y(a0 + 2 * a1)}" stroke="${ROUGE}" stroke-width="1.8" stroke-dasharray="6 4"/>` + point(X, Y, 0, a0)
});
return qcm({
title: 'Reconnaître un développement limité sur une courbe', skill: 'Lire la tangente et la position sur un graphique',
statement: `La courbe d'une fonction $f$ (trait plein) et sa tangente au point d'abscisse $0$ (tirets) sont tracées ci-dessous.\n\n${fig}\n\n**Quel peut être le développement limité de $f$ en $0$ à l'ordre $2$ ?**`,
hint1: r`Lis d'abord $f(0)$, puis la pente de la tangente.`, hint2: r`Le terme en $x^2$ a le signe de $f(x)$ moins l'ordonnée de la tangente : regarde quelle courbe est au-dessus.`,
solution: r`La courbe et la tangente passent par $(0, ${fr(...F(a0))})$ : le terme constant est $${fr(...F(a0))}$.

La tangente passe aussi par $(2, ${fr(...F(a0 + 2 * a1))})$ : sa pente est $${fr(...F(a1))}$. C'est le coefficient de $x$.

La courbe est ${a2 > 0 ? 'au-dessus' : 'en dessous'} de sa tangente : le terme en $x^2$ est ${a2 > 0 ? 'positif' : 'négatif'}. Le seul DL possible est ${T(a0, a1, a2)}.`
}, T(a0, a1, a2), [T(a0, a1, -a2), T(a0, -a1, a2), T(a1, a0, a2)], [
r`Le signe du terme en $x^2$ donne la position par rapport à la tangente : avec ce développement, la courbe serait ${a2 > 0 ? 'en dessous' : 'au-dessus'} de sa tangente.`,
r`Avec ce développement, la pente de la tangente serait $${fr(...F(-a1))}$. Sur la figure, la tangente ${a1 > 0 ? 'monte' : 'descend'} de gauche à droite.`,
r`Avec ce développement, $f(0)$ serait égal à $${fr(...F(a1))}$. Lis sur la figure l'ordonnée du point d'abscisse $0$.`
]);
};
const TAY_BANQUE = [
[r`$o(x^2) + o(x^3) = o(x^2)$`, true, r`La somme est négligeable devant $x^2$ : le $o(x^3)$ l'est aussi, à plus forte raison.`],
[r`$x \times o(x^2) = o(x^3)$`, true, r`Si $\frac{g(x)}{x^2} \to 0$, alors $\frac{x\,g(x)}{x^3} \to 0$.`],
[r`$x^4 = o(x^3)$`, true, r`$\frac{x^4}{x^3} = x \to 0$.`],
[r`$o(x^2) \times o(x^3) = o(x^5)$`, true, r`Le quotient par $x^5$ est le produit de deux fonctions qui tendent vers $0$.`],
[r`Si $f(x) = o(x^3)$, alors $f(x) = o(x^2)$.`, true, r`$\frac{f(x)}{x^2} = x \times \frac{f(x)}{x^3} \to 0$.`],
[r`Si $f$ est paire et a un DL en $0$, les coefficients des puissances impaires sont nuls.`, true, r`On compare les DL de $f(x)$ et de $f(-x)$, et on utilise l'unicité.`],
[r`Si $f(x) = 2 + 3x + o(x)$ et $f(0) = 2$, alors $f'(0) = 3$.`, true, r`$\frac{f(x) - 2}{x} = 3 + o(1) \to 3$.`],
[r`$o(x^3) - o(x^3) = 0$`, false, r`Les deux $o(x^3)$ ne désignent pas la même fonction. Leur différence est un $o(x^3)$.`],
[r`$o(x^2) = o(x^3)$`, false, r`$x^{5/2}$ (pour $x > 0$) est un $o(x^2)$, mais pas un $o(x^3)$.`],
[r`Si $f(x) = o(x^2)$ et si $f$ est dérivable, alors $f'(x) = o(x)$.`, false, r`$f(x) = x^3\sin\frac{1}{x^2}$, avec $f(0) = 0$, est un $o(x^2)$. Mais $f'(x)$ contient $-2\cos\frac{1}{x^2}$, qui ne tend pas vers $0$.`],
[r`$\frac{o(x^3)}{x} = o(x^3)$`, false, r`On obtient seulement $o(x^2)$ : une division par $x$ fait perdre un ordre.`],
[r`Si $f$ a un DL à l'ordre $2$ en $0$, alors $f$ est deux fois dérivable en $0$.`, false, r`$f(x) = x^3\sin\frac{1}{x}$, avec $f(0) = 0$, est un $o(x^2)$, mais $f''(0)$ n'existe pas.`],
[r`Pour obtenir le DL de $e^{\cos x}$ en $0$, on remplace $u$ par $\cos x$ dans le DL en $0$ de $e^u$.`, false, r`$\cos x \to 1$, et non $0$. On écrit $e^{\cos x} = e \times e^{\cos x - 1}$.`],
[r`Si $f(x) \sim g(x)$, alors $f(x) - g(x) = 0$ près de $0$.`, false, r`$\sin x \sim x$, mais $\sin x - x \sim -\frac{x^3}{6}$.`]
];
const jugerTAY = () => juger({
titre: 'Règles de calcul avec les o : juger des affirmations', competence: 'Manipuler correctement les restes', sujet: r`Toutes les relations sont écrites quand $x \to 0$.`,
indice: r`Traduis chaque $o(x^n)$ : c'est une fonction dont le quotient par $x^n$ tend vers $0$.`, indice2: r`Un $o(x^n)$ n'est pas une fonction précise : deux $o(x^n)$ écrits dans la même ligne peuvent être différents.`
}, TAY_BANQUE);
const pointTAY = () => {
const cas = rnd(0, 2), s = rnd(2, 5), a = cas === 1 ? s * s : rnd(2, 6);
const [f, c, dev] = [
[r`\dfrac{1}{x}`, [1, a ** 3], r`$\dfrac{1}{${a} + h} = \dfrac{1}{${a}} \times \dfrac{1}{1 + \frac{h}{${a}}}$. Or $\dfrac{1}{1 + u} = 1 - u + u^2 + o(u^2)$ avec $u = \dfrac{h}{${a}}$. Le terme en $h^2$ est donc $\dfrac{1}{${a}} \times \dfrac{h^2}{${a * a}}$`],
[r`\sqrt{x}`, [-1, 8 * s ** 3], r`$\sqrt{${a} + h} = ${s}\sqrt{1 + \frac{h}{${a}}}$. Or $\sqrt{1 + u} = 1 + \dfrac{u}{2} - \dfrac{u^2}{8} + o(u^2)$ avec $u = \dfrac{h}{${a}}$. Le terme en $h^2$ est donc $-\dfrac{${s}}{8} \times \dfrac{h^2}{${a * a}}$`],
[r`\ln x`, [-1, 2 * a * a], r`$\ln(${a} + h) = \ln ${a} + \ln\left(1 + \frac{h}{${a}}\right)$. Or $\ln(1 + u) = u - \dfrac{u^2}{2} + o(u^2)$ avec $u = \dfrac{h}{${a}}$. Le terme en $h^2$ est donc $-\dfrac{1}{2} \times \dfrac{h^2}{${a * a}}$`]
][cas];
return exo({
title: 'Développement limité ailleurs qu\'en 0', skill: 'Se ramener en 0 par translation',
statement: r`Soit $f(x) = ${f}$. On pose $x = ${a} + h$ avec $h \to 0$ et on écrit $f(${a} + h) = a_0 + a_1h + a_2h^2 + o(h^2)$.

**Combien vaut $a_2$ ?**

*Donner une fraction irréductible.*`,
answer: ft(...c), placeholder: 'Ex. : -1/50',
hint1: r`Fais apparaître un DL usuel en $0$ : mets $${a}$ en facteur dans $${a} + h$.`, hint2: r`Pose $u = \dfrac{h}{${a}}$, qui tend vers $0$.`,
solution: r`${dev}.

Le coefficient cherché est $a_2 = ${fr(...c)}$.`
});
};
const integreTAY = () => {
const a = rnd(-3, 3, [0]), c = rnd(-3, 4), [g, k2] = pick([[`e^{${axT(a, 'x^2')}}`, [a * a, 2]], [r`\dfrac{1}{1 ${a < 0 ? '+' : '-'} ${axT(Math.abs(a), 'x^2')}}`, [a * a, 1]], [r`\ln(1 ${a < 0 ? '-' : '+'} ${axT(Math.abs(a), 'x^2')})`, [-a * a, 2], 0]]), k0 = g.startsWith('\\ln') ? [0, 1] : [1, 1];
const cs = [k0, [0, 1], [a, 1], [0, 1], red(...k2)], F = [[c, 1]].concat(cs.map((x, k) => qm(x, [1, k + 1])));
return exo({
title: 'Intégrer un développement limité', skill: 'Obtenir un DL par intégration', answerType: 'developpement',
statement: r`$F$ est la primitive sur un intervalle contenant $0$ de $f(x) = ${g}$, avec $F(0) = ${c}$.

**Quelle est la partie régulière du développement limité de $F$ en $0$ à l'ordre $5$ ?**

*Écrire seulement le polynôme, par exemple 2 + x - 4x^3/3.*`,
answer: polyS(F), placeholder: 'Ex. : 2 + x - 4x^3/3',
hint1: r`Écris d'abord le DL de $f$ à l'ordre $4$ en $0$.`, hint2: r`On intègre terme à terme, puis on ajoute la constante $F(0) = ${c}$.`,
solution: r`On pose $u = ${axT(a, 'x^2')}$, qui tend vers $0$ : $f(x) = ${polyL(cs)} + o(x^4)$.

$f$ est continue près de $0$ : on peut intégrer ce DL terme à terme, en ajoutant $F(0) = ${c}$ :

$F(x) = ${polyL(F)} + o(x^5)$.`
});
};
const majoreTAY = () => {
const m = pick([2, 5, 10, 4]), [f, n, P, M, e, why] = pick([
[r`\cos x`, 3, r`1 - \dfrac{x^2}{2}`, [1, 1], '', r`$f^{(4)} = \cos$ : son maximum est $1$, atteint en $0$. Le terme en $x^3$ du polynôme de Taylor est nul, on peut donc prendre $n = 3$`],
[r`\sin x`, 4, r`x - \dfrac{x^3}{6}`, [1, 1], '', r`$f^{(5)} = \cos$ : son maximum est $1$, atteint en $0$. Le terme en $x^4$ du polynôme de Taylor est nul, on peut donc prendre $n = 4$`],
['e^{-x}', 2, r`1 - x + \dfrac{x^2}{2}`, [1, 1], '', r`$f'''(x) = -e^{-x}$ : le maximum de $|f'''|$ est $1$, atteint en $0$`],
[r`\ln(1 + x)`, 2, r`x - \dfrac{x^2}{2}`, [2, 1], '', r`$f'''(x) = \dfrac{2}{(1 + x)^3}$ : son maximum est $2$, atteint en $0$`],
[r`\sqrt{1 + x}`, 1, r`1 + \dfrac{x}{2}`, [1, 4], '', r`$|f''(x)| = \dfrac{1}{4(1 + x)^{3/2}}$ : son maximum est $\dfrac{1}{4}$, atteint en $0$`]
]), v = red(M[0], M[1] * facto(n + 1) * m ** (n + 1));
return exo({
title: 'Majorer une erreur avec Taylor-Lagrange', skill: 'Appliquer l\'inégalité de Taylor-Lagrange',
statement: r`On remplace $f(x) = ${f}$ par $P(x) = ${P}$ pour $x = \dfrac{1}{${m}}$. $P$ est le polynôme de Taylor de $f$ en $0$ à l'ordre $n = ${n}$.

On note $M$ le maximum de $|f^{(${n + 1})}|$ sur $\left[0 ; \dfrac{1}{${m}}\right]$. **Quel majorant de l'erreur $\left|f\left(\frac{1}{${m}}\right) - P\left(\frac{1}{${m}}\right)\right|$ l'inégalité de Taylor-Lagrange donne-t-elle ?**

*Donner une fraction irréductible.*`,
answer: ft(...v), placeholder: 'Ex. : 1/640',
hint1: r`Calcule la dérivée d'ordre $${n + 1}$ de $f$, puis son maximum $M$ en valeur absolue.`, hint2: r`L'erreur est au plus $\dfrac{M\,x^{${n + 1}}}{${n + 1}!}$.`,
solution: r`${why}. Donc $M = ${fr(...M)}$.

L'erreur est au plus $\dfrac{M\,x^{${n + 1}}}{${n + 1}!} = \dfrac{${fr(...M)}}{${facto(n + 1)}} \times \dfrac{1}{${m}^${n + 1}} = ${fr(...v)}$.`
});
};
const ordreTAY = () => pick([
() => G._orderQuestion({
titre: 'Ordonner une preuve : unicité de la partie régulière', sujet: r`On suppose que $f(x) = P(x) + o(x^n) = Q(x) + o(x^n)$ quand $x \to 0$, avec $P$ et $Q$ de degré au plus $n$. On veut démontrer que $P = Q$.`,
etapes: [r`Par l'absurde, on suppose que $R = P - Q$ n'est pas le polynôme nul.`, r`On note $a_px^p$ son terme de plus bas degré, avec $a_p \neq 0$ et $p \le n$.`, r`Par différence des deux DL, $R(x) = o(x^n)$. Comme $p \le n$, on a aussi $R(x) = o(x^p)$, donc $\dfrac{R(x)}{x^p} \to 0$.`, r`Mais la définition de $a_px^p$ donne directement une autre limite : $\dfrac{R(x)}{x^p} \to a_p$.`, r`Par unicité de la limite, $a_p = 0$ : c'est une contradiction, donc $P = Q$.`],
retenir: r`Dans un polynôme non nul, c'est le terme de plus bas degré qui commande près de $0$.`
}),
() => G._orderQuestion({
titre: 'Ordonner une preuve : limite de la dérivée', sujet: r`$f$ est continue sur un intervalle $I$ et dérivable sur $I \setminus \{a\}$. On suppose que $f'(x) \to \ell$ quand $x \to a$. On veut démontrer que $f'(a) = \ell$.`,
etapes: [r`Soit $x \in I$ avec $x \neq a$. $f$ est continue entre $a$ et $x$, et dérivable strictement entre $a$ et $x$.`, r`Le théorème des accroissements finis donne donc $c_x$ strictement entre $a$ et $x$ tel que $\dfrac{f(x) - f(a)}{x - a} = f'(c_x)$.`, r`Quand $x \to a$, ce point $c_x$ tend vers $a$ par encadrement, tout en restant différent de $a$.`, r`On peut alors composer avec l'hypothèse sur $f'$ : $f'(c_x) \to \ell$.`, r`Le taux d'accroissement de $f$ en $a$ tend donc vers $\ell$ : $f$ est dérivable en $a$ et $f'(a) = \ell$.`],
retenir: r`La continuité **en $a$** est indispensable : elle permet d'appliquer le TAF sur un segment dont $a$ est une extrémité.`
}),
() => G._orderQuestion({
titre: 'Ordonner une preuve : hérédité de Taylor-Young', sujet: r`On suppose la formule de Taylor-Young vraie à l'ordre $n - 1$, avec $n \ge 2$. $f$ est $n$ fois dérivable en $0$ et $P$ est son polynôme de Taylor d'ordre $n$ en $0$. On veut démontrer que $f(x) - P(x) = o(x^n)$.`,
etapes: [r`On pose $h = f - P$. On a $h(0) = 0$ et $h' = f' - P'$.`, r`Or $P'$ est le polynôme de Taylor de $f'$ à l'ordre $n - 1$. L'hypothèse de récurrence, appliquée à $f'$, donne $h'(x) = o(x^{n-1})$.`, r`Soit $\varepsilon > 0$. D'après cette relation, il existe $\delta > 0$ tel que $|h'(t)| \le \varepsilon|t|^{n-1}$ dès que $|t| \le \delta$.`, r`Pour $|x| \le \delta$, on a donc $|h'(t)| \le \varepsilon|x|^{n-1}$ pour tout $t$ entre $0$ et $x$.`, r`L'inégalité des accroissements finis entre $0$ et $x$ donne alors $|h(x) - h(0)| \le \varepsilon|x|^{n-1} \times |x|$.`, r`Comme $h(0) = 0$, on a obtenu $|h(x)| \le \varepsilon|x|^n$ pour $|x| \le \delta$ : c'est exactement $h(x) = o(x^n)$.`],
retenir: r`On passe de $h'$ à $h$ avec les accroissements finis : on gagne ainsi un facteur $|x|$, donc un ordre.`
}),
() => G._orderQuestion({
titre: 'Ordonner une preuve : série de l\'exponentielle', sujet: r`Soit $x > 0$ fixé. On veut démontrer que $S_n = \displaystyle\sum_{k=0}^{n} \dfrac{x^k}{k!}$ tend vers $e^x$ quand $n \to +\infty$.`,
etapes: [r`On remarque que $S_n$ est la valeur en $x$ du polynôme de Taylor de $\exp$ en $0$ à l'ordre $n$.`, r`On veut donc majorer un reste de Taylor. Toutes les dérivées de $\exp$ sont égales à $\exp$, et sont majorées par $e^x$ sur $[0 ; x]$.`, r`Avec cette majoration, l'inégalité de Taylor-Lagrange donne $|e^x - S_n| \le \dfrac{e^x\,x^{n+1}}{(n + 1)!}$.`, r`Dans ce majorant, $x$ est fixé et $\dfrac{x^{n+1}}{(n + 1)!} \to 0$ par croissances comparées.`, r`Par encadrement, $|e^x - S_n| \to 0$, donc $S_n \to e^x$.`],
retenir: r`Ici c'est $n$ qui tend vers l'infini, avec $x$ fixé : Taylor-Young ne suffirait pas, car elle ne parle que de $x \to 0$.`
})
])();
const produitTAY = () => {
const F = [[r`\sin x`, 1], [r`1 - \cos x`, 2], [r`\ln(1 + x)`, 1], ['e^x - 1', 1], [r`x - \sin x`, 3], ['e^x - 1 - x', 2], [r`\arctan x`, 1], [r`x - \ln(1 + x)`, 2]];
const [f, g] = G.shuffle(F), n = rnd(4, 6), p = f[1], q = g[1], pw = (k) => (k === 1 ? 'x' : `x^${k}`);
if (p === 1 && q === 1 && rnd(0, 2)) return produitTAY();
return exo({
title: 'À quel ordre développer chaque facteur ?', skill: 'Prévoir l\'ordre utile dans un produit',
statement: r`On veut le développement limité à l'ordre $${n}$ en $0$ de $f(x)g(x)$, avec $f(x) = ${f[0]}$ et $g(x) = ${g[0]}$.

On développe $f$ à l'ordre $m$ et $g$ à l'ordre $p$, avec un reste $o(x^m)$ et un reste $o(x^p)$. **Quels sont les plus petits ordres $m$ et $p$ qui garantissent un reste $o(x^${n})$ dans le produit ?** On ne tient pas compte de la parité.

*Écrire $(m ; p)$.*`,
answer: `(${n - q} ; ${n - p})`, placeholder: '(m ; p)',
hint1: r`Cherche le premier terme non nul du DL de $f$ et celui du DL de $g$.`, hint2: r`Le reste de $f$ est multiplié par $g(x)$, qui se comporte comme une puissance de $x$ : le produit gagne des ordres.`,
solution: r`$f(x) \sim ${{ 1: 'x', 2: r`\frac{x^2}{2}`, 3: r`\frac{x^3}{6}` }[p]}$ et $g(x) \sim ${{ 1: 'x', 2: r`\frac{x^2}{2}`, 3: r`\frac{x^3}{6}` }[q]}$.

Le reste $o(x^m)$ de $f$ est multiplié par $g(x)$, de l'ordre de $${pw(q)}$ : cela donne $o(x^{m + ${q}})$. Il faut $m + ${q} \ge ${n}$, donc $m = ${n - q}$.

De même, le reste $o(x^p)$ de $g$ est multiplié par $f(x)$, de l'ordre de $${pw(p)}$. Il faut $p + ${p} \ge ${n}$, donc $p = ${n - p}$.`
});
};
const suiteTAY = () => {
const a = rnd(1, 4), m = rnd(0, 2), s = pick([1, -1]), q = a === 1 ? r`\dfrac{1}{n}` : r`\dfrac{${a}}{n}`;
const [A, B, c, k, dl] = pick([
[q, r`\ln\left(1 + ${q}\right)`, [a * a, 2], 2, r`\ln(1 + u) = u - \dfrac{u^2}{2} + o(u^2)`],
[q, r`\sin\left(${q}\right)`, [a ** 3, 6], 3, r`\sin u = u - \dfrac{u^3}{6} + o(u^3)`],
[q, r`\arctan\left(${q}\right)`, [a ** 3, 3], 3, r`\arctan u = u - \dfrac{u^3}{3} + o(u^3)`],
[`e^{${a}/n}`, r`1 - ${q}`, [a * a, 2], 2, r`e^u = 1 + u + \dfrac{u^2}{2} + o(u^2)`],
[r`\ln\left(1 + ${q}\right)`, r`\sin\left(${q}\right)`, [-a * a, 2], 2, r`\ln(1 + u) = u - \dfrac{u^2}{2} + o(u^2) \text{ et } \sin u = u + o(u^2)`]
]), C = red(s * c[0], c[1]), F = m ? (m === 1 ? 'n' : 'n^2') : '', d = s > 0 ? `${A} - ${B}` : `${B.replace(/^1 - /, '1 + ')} - ${A}`;
const dd = s > 0 && B.startsWith('1') ? `${A} - 1 - ${q}` : d;
return exo({
title: 'Équivalent d\'une suite par développement limité', skill: 'Trouver un équivalent quand les premiers termes se détruisent',
statement: r`Soit $u_n = ${F ? `${F}\\left(${dd}\\right)` : dd}$ pour $n \ge 1$. On peut écrire $u_n \sim C\,n^{\alpha}$, avec $C \neq 0$.

**Donner le couple $(C, \alpha)$.**

*Écrire $(C ; \alpha)$, avec des entiers ou des fractions, par exemple (5/3 ; -2).*`,
answer: `(${ft(...C)} ; ${m - k})`, placeholder: 'Ex. : (5/3 ; -2)',
hint1: r`Pose $u = ${q}$, qui tend vers $0$. Le terme en $u$ se détruit : va jusqu'au premier terme non nul.`, hint2: r`On a $${dl}$. On ne soustrait pas des équivalents.`,
solution: r`On pose $u = ${q}$, qui tend vers $0$. On utilise $${dl}$.

Les premiers termes se détruisent. Il reste, dans la ${F ? 'parenthèse' : 'différence'}, $${fr(s * Math.sign(c[0]) * (Math.abs(c[0]) / a ** k), c[1])}u^${k} + o(u^${k})$, équivalent à $\dfrac{${fr(...C)}}{n^${k}}$.

${F ? r`On multiplie par $${F}$ : ` : ''}$C = ${fr(...C)}$ et $\alpha = ${m - k}$.`
});
};
const erreurTAY = () => {
const a = rnd(2, 5);
return fautive(Object.assign({ titre: 'Trouver l\'erreur : développements limités', competence: 'Repérer un DL mal calculé', amorce: true }, pick([
() => ({
intro: r`On étudie la position de la courbe de $f(x) = \dfrac{1}{1 - ${a}x}$ par rapport à sa tangente $T$ au point d'abscisse $0$.`, lignes: [r`$f(x) = 1 + ${a}x + ${a * a}x^2 + o(x^2)$ quand $x \to 0$.`, r`La tangente $T$ a pour équation $y = 1 + ${a}x$.`, r`L'écart entre la courbe et $T$ est $f(x) - (1 + ${a}x) = ${a * a}x^2 + o(x^2)$.`, r`Comme $${a * a}x^2 \ge 0$, cet écart est positif ou nul pour tout $x \neq ${fr(1, a)}$.`, r`La courbe est donc au-dessus de $T$ partout où $f$ est définie.`], fausse: 4,
indice: r`Calcule $f(1)$ et l'ordonnée du point de $T$ d'abscisse $1$.`, indice2: r`Que dit un développement limité loin de $0$ ?`, pourquoi: r`Un développement limité en $0$ ne renseigne que **près de $0$**. Pour $x = 1$, $f(1) = -${fr(1, a - 1)}$ alors que $T$ passe à l'ordonnée $${1 + a}$.`, correction: r`On sait seulement qu'il existe un intervalle ouvert contenant $0$ sur lequel la courbe est au-dessus de $T$.`
}),
() => ({
intro: r`On cherche le DL à l'ordre $2$ en $0$ de $g(x) = \dfrac{e^{${a}x}}{1 - x}$.`, lignes: [r`$e^{${a}x} = 1 + ${a}x + ${fr(a * a, 2)}x^2 + o(x^2)$ et $\dfrac{1}{1 - x} = 1 + x + x^2 + o(x^2)$.`, r`On fait le produit en multipliant entre eux les termes de même degré : $g(x) = 1 + ${a}x + ${fr(a * a, 2)}x^2 + o(x^2)$.`, r`En particulier, $g'(0) = ${a}$.`], fausse: 2,
indice: r`Pour multiplier deux polynômes, quels produits donnent un terme en $x$ ?`, indice2: r`$1 \times x$ et $${a}x \times 1$ donnent tous les deux un terme en $x$.`, pourquoi: r`Dans un produit, il faut **développer** : chaque terme du premier facteur multiplie chaque terme du second.`, correction: r`En gardant les termes de degré au plus $2$ : $g(x) = 1 + (1 + ${a})x + \left(1 + ${a} + ${fr(a * a, 2)}\right)x^2 + o(x^2) = 1 + ${a + 1}x + ${fr(a * a + 2 * a + 2, 2)}x^2 + o(x^2)$.`
}),
() => ({
intro: r`On cherche un DL en $0$ de $g(x) = \dfrac{e^{${a}x} - 1}{x}$.`, lignes: [r`$e^{${a}x} = 1 + ${a}x + ${fr(a * a, 2)}x^2 + o(x^2)$.`, r`$e^{${a}x} - 1 = ${a}x + ${fr(a * a, 2)}x^2 + o(x^2)$.`, r`On divise par $x$ : $g(x) = ${a} + ${fr(a * a, 2)}x + o(x^2)$.`, r`Le DL de $g$ à l'ordre $2$ n'a donc pas de terme en $x^2$.`], fausse: 3,
indice: r`Que devient le reste quand on divise par $x$ ?`, indice2: r`$\dfrac{o(x^2)}{x} = o(x)$.`, pourquoi: r`En divisant par $x$, on perd un ordre : le reste est $o(x)$, et non $o(x^2)$.`, correction: r`$g(x) = ${a} + ${fr(a * a, 2)}x + o(x)$. Le terme en $x^2$ existe : il vaut $${fr(a ** 3, 6)}x^2$, et on ne l'obtient qu'en partant de l'ordre $3$.`
}),
() => ({
intro: r`On cherche le DL à l'ordre $2$ en $0$ de $g(x) = e^{\cos(${a}x)}$.`, lignes: [r`$\cos(${a}x) = 1 - ${fr(a * a, 2)}x^2 + o(x^2)$.`, r`$e^u = 1 + u + o(u)$ quand $u \to 0$.`, r`Avec $u = \cos(${a}x)$, on obtient $g(x) = 2 - ${fr(a * a, 2)}x^2 + o(x^2)$.`, r`En particulier, $g(x) \to 2$ quand $x \to 0$.`], fausse: 3,
indice: r`Calcule $g(0)$.`, indice2: r`Vers quoi tend $\cos(${a}x)$ quand $x \to 0$ ?`, pourquoi: r`$\cos(${a}x)$ tend vers $1$, pas vers $0$ : on ne peut pas utiliser le DL de $e^u$ en $0$. D'ailleurs $g(0) = e \neq 2$.`, correction: r`$g(x) = e \times e^{\cos(${a}x) - 1}$ avec $\cos(${a}x) - 1 \to 0$. Donc $g(x) = e - ${fr(a * a, 2)}e\,x^2 + o(x^2)$.`
}),
() => ({
intro: r`On cherche le DL à l'ordre $2$ en $0$ de $g(x) = \ln(1 + ${a}x + x^2)$.`, lignes: [r`On pose $u = ${a}x + x^2$, qui tend vers $0$.`, r`$\ln(1 + u) = u - \dfrac{u^2}{2} + o(u^2)$.`, r`Or $u^2 = o(x^2)$.`, r`Donc $g(x) = ${a}x + x^2 + o(x^2)$.`], fausse: 3,
indice: r`Développe $u^2 = (${a}x + x^2)^2$.`, indice2: r`Quel est le terme de plus bas degré de $u^2$ ?`, pourquoi: r`$u^2 = ${a * a}x^2 + ${2 * a}x^3 + x^4 = ${a * a}x^2 + o(x^2)$ : ce terme n'est pas négligeable à l'ordre $2$.`, correction: r`$g(x) = ${a}x + x^2 - ${fr(a * a, 2)}x^2 + o(x^2) = ${polyL([[0, 1], [a, 1], [2 - a * a, 2]].map((x) => red(...x)))} + o(x^2)$.`
}),
() => ({
intro: r`On cherche la limite en $0$ de $g(x) = \dfrac{\sin(${a}x) - \ln(1 + ${a}x)}{x^2}$.`, lignes: [r`$\sin(${a}x) = ${a}x + o(x)$.`, r`$\ln(1 + ${a}x) = ${a}x + o(x)$.`, r`Par différence, $\sin(${a}x) - \ln(1 + ${a}x) = 0$ près de $0$.`, r`Donc $g(x) \to 0$.`], fausse: 3,
indice: r`Que vaut $o(x) - o(x)$ ?`, indice2: r`Les deux $o(x)$ désignent des fonctions différentes.`, pourquoi: r`La différence est un $o(x)$, pas $0$. On ne peut rien conclure après division par $x^2$ : il faut développer plus loin.`, correction: r`À l'ordre $2$, $\sin(${a}x) - \ln(1 + ${a}x) = ${fr(a * a, 2)}x^2 + o(x^2)$. Donc $g(x) \to ${fr(a * a, 2)}$.`
}),
() => ({
intro: r`On majore l'erreur commise en remplaçant $f(x) = \sin(${a}x)$ par $${a}x$, pour $x = 0{,}1$.`, lignes: [r`$${a}x$ est le polynôme de Taylor de $f$ en $0$ à l'ordre $2$, car $f''(0) = 0$.`, r`Pour tout réel $t$, $|f'''(t)| \le 1$.`, r`D'après l'inégalité de Taylor-Lagrange, l'erreur est donc au plus $\dfrac{0{,}1^3}{3!}$.`], fausse: 2,
indice: r`Calcule $f'(t)$, $f''(t)$, puis $f'''(t)$.`, indice2: r`À chaque dérivation, un facteur $${a}$ apparaît.`, pourquoi: r`$f'''(t) = -${a ** 3}\cos(${a}t)$ : on a seulement $|f'''(t)| \le ${a ** 3}$.`, correction: r`L'erreur est au plus $${a ** 3} \times \dfrac{0{,}1^3}{6} = \dfrac{${nb(a ** 3 / 1000)}}{6}$.`
})
])()));
};
const inflexionTAY = () => {
const k = rnd(-4, 4, [0]), [f, c1, c2, c3] = pick([[`e^{${axT(k)}}`, [k, 1], [k * k, 2], [k ** 3, 6]], [USUELS.ln.t(k), [k, 1], [-k * k, 2], [k ** 3, 3]], [r`\sqrt{1 ${k < 0 ? '-' : '+'} ${axT(Math.abs(k))}}`, [k, 2], [-k * k, 8], [k ** 3, 16]], [USUELS.inv.t(k), [k, 1], [k * k, 1], [k ** 3, 1]]]), b = red(-c2[0], c2[1]), c0 = f.startsWith('\\ln') ? 0 : 1;
return exo({
title: 'Paramètre donnant un point d\'inflexion', skill: 'Utiliser un DL pour placer une courbe',
statement: r`Soit $b$ un réel et $f(x) = ${f} + bx^2$, définie près de $0$.

**Pour quelle valeur de $b$ la courbe de $f$ traverse-t-elle sa tangente au point d'abscisse $0$ ?**

*Donner un entier ou une fraction irréductible.*`,
answer: ft(...b), placeholder: 'Ex. : -9/2',
hint1: r`Écris le DL de $f$ en $0$ à l'ordre $3$. Quelle est la tangente ?`, hint2: r`L'écart entre la courbe et sa tangente doit changer de signe en $0$ : un terme en $x^2$ non nul l'en empêche.`,
solution: r`$${f} = ${polyL([[c0, 1], red(...c1), red(...c2), red(...c3)])} + o(x^3)$.

La tangente en $0$ est $y = ${polyL([[c0, 1], red(...c1)])}$. L'écart entre la courbe et la tangente est $\left(b ${c2[0] < 0 ? '-' : '+'} ${fr(Math.abs(c2[0]), c2[1])}\right)x^2 ${c3[0] < 0 ? '-' : '+'} ${fr(Math.abs(c3[0]), c3[1]) === '1' ? '' : fr(Math.abs(c3[0]), c3[1])}x^3 + o(x^3)$.

Si le coefficient de $x^2$ n'est pas nul, l'écart garde un signe constant près de $0$. S'il est nul, c'est-à-dire si $b = ${fr(...b)}$, l'écart a le signe du terme en $x^3$ : il change de signe en $0$.

Donc $b = ${fr(...b)}$ : le point d'abscisse $0$ est alors un point d'inflexion.`
});
};
const padeTAY = () => {
const k = rnd(-6, 6, [0]), V = axT(Math.abs(k)), S = k < 0 ? '-' : '+';
const [f, c1, c2] = pick([[`e^{${axT(k)}}`, [k, 1], [k * k, 2]], [r`\sqrt{1 ${S} ${V}}`, [k, 2], [-k * k, 8]], [r`1 + \ln(1 ${S} ${V})`, [k, 1], [-k * k, 2]], [r`\dfrac{1}{\sqrt{1 ${S} ${V}}}`, [-k, 2], [3 * k * k, 8]]]);
const b = red(-c2[0] * c1[1], c2[1] * c1[0]), a = qa(red(...c1), b);
return exo({
title: 'Approcher une fonction par un quotient', skill: 'Identifier les coefficients de deux DL',
statement: r`Soit $f(x) = ${f}$. On cherche deux réels $a$ et $b$ tels que, quand $x \to 0$ :

$$f(x) = \dfrac{1 + ax}{1 + bx} + o(x^2).$$

**Donner le couple $(a, b)$.**

*Écrire $(a ; b)$, avec des entiers ou des fractions.*`,
answer: `(${ft(...a)} ; ${ft(...b)})`, placeholder: 'Ex. : (1/2 ; -1/2)',
hint1: r`Écris le DL à l'ordre $2$ de chaque membre.`, hint2: r`$\dfrac{1 + ax}{1 + bx} = 1 + (a - b)x - b(a - b)x^2 + o(x^2)$. La partie régulière est unique.`,
solution: r`$f(x) = ${polyL([[1, 1], red(...c1), red(...c2)])} + o(x^2)$.

$\dfrac{1 + ax}{1 + bx} = (1 + ax)(1 - bx + b^2x^2 + o(x^2)) = 1 + (a - b)x - b(a - b)x^2 + o(x^2)$.

Par unicité de la partie régulière, $a - b = ${fr(...c1)}$ et $-b(a - b) = ${fr(...c2)}$. En divisant la seconde égalité par la première, $-b = ${fr(-b[0], b[1])}$, donc $b = ${fr(...b)}$.

Puis $a = ${fr(...c1)} ${b[0] < 0 ? '-' : '+'} ${fr(Math.abs(b[0]), b[1])} = ${fr(...a)}$.`
});
};
const reciproqueTAY = () => {
const a = rnd(-3, 3, [0]), b = rnd(-4, 5), c = 2 * a * a - b;
return exo({
title: 'Développement limité d\'une réciproque', skill: 'Obtenir le DL d\'une réciproque par identification', answerType: 'developpement',
statement: r`$f$ est une bijection de classe $C^{\infty}$ d'un intervalle ouvert contenant $0$ sur un intervalle ouvert, avec $f(x) = ${lin([[1, 'x'], [a, 'x^2'], [b, 'x^3']])} + o(x^3)$. On admet que $f^{-1}$ est aussi de classe $C^{\infty}$.

**Quelle est la partie régulière du développement limité de $f^{-1}$ en $0$ à l'ordre $3$ ?**

*Écrire seulement le polynôme en x, par exemple x + 2x^2 - x^3.*`,
answer: polyS([[0, 1], [1, 1], [-a, 1], [c, 1]]), placeholder: 'Ex. : x + 2x^2 - x^3',
hint1: r`Pose $f^{-1}(x) = \alpha x + \beta x^2 + \gamma x^3 + o(x^3)$ et utilise $f^{-1}\big(f(x)\big) = x$.`, hint2: r`Avec $y = f(x)$ : $y^2 = x^2 ${pm(2 * a).replace(/ 1$/, ' ')}x^3 + o(x^3)$ et $y^3 = x^3 + o(x^3)$.`,
solution: r`$f(0) = 0$, donc $f^{-1}(0) = 0$. On écrit $f^{-1}(y) = \alpha y + \beta y^2 + \gamma y^3 + o(y^3)$ et on remplace $y$ par $f(x)$, avec $y^2 = x^2 ${pm(2 * a)}x^3 + o(x^3)$ et $y^3 = x^3 + o(x^3)$ :

$x = \alpha x + (${axT(a, r`\alpha`)} + \beta)x^2 + (${lin([[b, r`\alpha`], [2 * a, r`\beta`], [1, r`\gamma`]])})x^3 + o(x^3)$.

Par unicité : $\alpha = 1$, puis $\beta = ${-a}$, puis $\gamma = ${b ? `${-b} ` : ''}${b ? pm(2 * a * a) : 2 * a * a} = ${c}$.

Donc $f^{-1}(x) = ${lin([[1, 'x'], [-a, 'x^2'], [c, 'x^3']])} + o(x^3)$.`
});
};
const precisionTAY = () => {
const [x, M, X, B] = pick([[1, 3, '1', 'e'], [1 / 2, 2, r`\frac{1}{2}`, r`\sqrt{e}`], [2, 8, '2', 'e^2'], [1 / 3, 2, r`\frac{1}{3}`, 'e^{1/3}']]), p = rnd(2, 7);
const T = (n) => M * x ** (n + 1) / facto(n + 1); let n = 0; while (T(n) > 10 ** -p) n++;
const ex = x === 1 ? '3' : x === 2 ? r`8 \times 2^{n+1}` : '2', de = x === 1 || x === 2 ? '(n + 1)!' : r`${Math.round(1 / x)}^{n+1}\,(n + 1)!`, Q = (k) => nb(+(T(k) * 10 ** p).toFixed(3));
return exo({
title: 'Ordre nécessaire pour une précision donnée', skill: 'Choisir l\'ordre avec l\'inégalité de Taylor-Lagrange',
statement: r`On calcule une valeur approchée de $${B}$ avec $\displaystyle\sum_{k=0}^{n} \dfrac{x^k}{k!}$ pour $x = ${X}$. Sur $[0 ; ${X}]$, on majore la dérivée de $\exp$ par $M = ${M}$.

**Quel est le plus petit entier $n$ pour lequel l'inégalité de Taylor-Lagrange garantit une erreur d'au plus $10^{-${p}}$ ?**`,
answer: String(n), placeholder: 'Un entier',
hint1: r`Écris le majorant de l'erreur en fonction de $n$.`, hint2: r`Il faut $\dfrac{${ex}}{${de}} \le 10^{-${p}}$. Essaie les entiers $n$ l'un après l'autre.`,
solution: r`L'erreur est au plus $\dfrac{M\,x^{n+1}}{(n + 1)!} = \dfrac{${ex}}{${de}}$.

Ce majorant ${x === 2 ? r`décroît à partir de $n = 1$` : 'décroît quand $n$ augmente'}. Multiplié par $10^${p}$, il vaut environ $${Q(n - 1)}$ pour $n = ${n - 1}$ et $${Q(n)}$ pour $n = ${n}$. Il devient donc inférieur ou égal à $10^{-${p}}$ à partir de $n = ${n}$.`
});
};
const limiteTAY = () => {
const k = rnd(-4, 5, [0]), V = axT(Math.abs(k)), S = k < 0 ? '-' : '+', K = axT(k);
const [N, a, l, d1, d2] = pick([
[r`e^{${K}} - \sqrt{1 + ax}`, [2 * k, 1], [k * k, 1], r`${k} - \dfrac{a}{2}`, r`${fr(k * k, 2)} + \dfrac{a^2}{8}`],
[r`\ln(1 ${S} ${V}) - a\sin x`, [k, 1], [-k * k, 2], `${k} - a`, fr(-k * k, 2)],
[r`e^{${K}} - 1 - a\ln(1 + x)`, [k, 1], [k * k + k, 2], `${k} - a`, r`${fr(k * k, 2)} + \dfrac{a}{2}`],
[r`\sqrt{1 ${S} ${V}} - \dfrac{1}{1 - ax}`, [k, 2], [-3 * k * k, 8], `${fr(k, 2)} - a`, `${fr(-k * k, 8)} - a^2`]
]);
return exo({
title: 'Paramètre rendant une limite finie', skill: 'Annuler les termes gênants d\'un DL',
statement: r`Soit $a$ un réel et $g(x) = \dfrac{${N}}{x^2}$ pour $x \neq 0$ proche de $0$. Une seule valeur de $a$ donne à $g$ une limite finie $\ell$ en $0$.

**Donner le couple $(a, \ell)$.**

*Écrire $(a ; \ell)$, avec des entiers ou des fractions.*`,
answer: `(${ft(...a)} ; ${ft(...l)})`, placeholder: 'Ex. : (3 ; -9/2)',
hint1: r`Écris le DL du numérateur à l'ordre $2$ en $0$, en gardant $a$.`, hint2: r`Le terme en $x$, divisé par $x^2$, donne une limite infinie, sauf si son coefficient est nul.`,
solution: r`Le numérateur s'écrit $\left(${d1}\right)x + \left(${d2}\right)x^2 + o(x^2)$.

Si le coefficient de $x$ n'est pas nul, $g(x)$ est équivalent à une constante non nulle divisée par $x$ : $|g(x)| \to +\infty$. Il faut donc $${d1} = 0$, soit $a = ${fr(...a)}$.

La limite est alors le coefficient de $x^2$ : $\ell = ${fr(...l)}$.`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_L1-TAY'(tier) {
return tire(tier, {
1: [coefTAY, deriveeTAY, courbeTAY, jugerTAY],
2: [pointTAY, integreTAY, majoreTAY, courbeTAY, ordreTAY, jugerTAY],
3: [produitTAY, suiteTAY, erreurTAY, inflexionTAY, ordreTAY, jugerTAY, limiteTAY],
4: [padeTAY, reciproqueTAY, precisionTAY, limiteTAY, ordreTAY]
});
}
});
const D = r`\displaystyle\int`;
})();
(window.MathsChapitres = window.MathsChapitres || {})["L1-TAY"] = "93d97c";
