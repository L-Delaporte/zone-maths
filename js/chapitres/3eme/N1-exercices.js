// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/N1.js, js/familles/N2.js, js/familles/N2bis.js, js/familles/N3.js, js/familles/N4.js, js/familles/N5.js, js/familles/G0.js, js/familles/G1.js, js/familles/G2.js, js/familles/G2bis.js, js/familles/G3.js, js/familles/G4.js, js/familles/G5.js, js/familles/G6.js, js/familles/G7.js, js/familles/Org1.js, js/familles/Org2.js, js/familles/Org3.js, js/familles/Org4.js, js/familles/Algo.js, js/familles/3T1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generateN1(tier = 1, mastery = 0) {
return this._h3a_run('N1', tier, mastery, {
1: ['L', 'rel1', 'nature1', 'simp'],
2: ['L', 'rel2', 'add2', 'dec2', 'simp'],
3: ['L', 'prio3', 'prob3', 'vf3', 'prod3'],
4: ['L', 'tank4', 'inv4', 'nest4', 'mid4']
});
},
_h3a_coprime(min, max, d) {
let n, i = 0;
do { n = this.randInt(min, max); } while (this.gcd(n, d) !== 1 && ++i < 300);
return n;
},
_h3a_factTex(n) {
const f = this._h3a_factors(n);
const c = {};
for (const p of f) c[p] = (c[p] || 0) + 1;
return Object.keys(c).map(Number).sort((a, b) => a - b).map(p => (c[p] > 1 ? `${p}^{${c[p]}}` : `${p}`)).join(' \\times ');
},
_h3a_lcm(a, b) {
return Math.abs(a * b) / this.gcd(a, b);
},
_h3a_N1_rel1(t) {
if (Math.random() < 0.55) {
const n = this.randInt(3, 4);
const terms = [];
for (let i = 0; i < n; i++) terms.push({ s: i === 0 ? 1 : this.randChoice([1, -1]), v: this.randInt(-15, 15, [0]) });
if (!terms.some(x => x.v < 0)) terms[1].v = -terms[1].v;
const disp = terms.map((x, i) => (i === 0 ? this.formatDecimal(x.v) : `${x.s > 0 ? '+' : '-'} ${this._h3a_p(x.v)}`)).join(' ');
const vals = terms.map(x => x.s * x.v);
const res = vals.reduce((a, b) => a + b, 0);
const alg = vals.map((v, i) => (i === 0 ? `${v}` : `${v >= 0 ? '+' : '-'} ${Math.abs(v)}`)).join(' ');
const pos = vals.filter(v => v > 0).reduce((a, b) => a + b, 0), neg = vals.filter(v => v < 0).reduce((a, b) => a + b, 0);
return {
title: 'Somme algébrique de nombres relatifs',
statement: `Calculer :\n$$A = ${disp}$$`,
answer: `${res}`,
hint1: "Commence par transformer chaque soustraction en addition de l'opposé, puis regroupe les nombres positifs d'un côté et les nombres négatifs de l'autre.",
hint2: "Rappel : soustraire un nombre, c'est ajouter son opposé : $a - (-b) = a + b$ et $a - (+b) = a - b$. Pour ajouter deux nombres de signes contraires, on soustrait leurs distances à zéro et on garde le signe de celui qui en est le plus éloigné.",
solution: `**Étape 1 — Supprimer les parenthèses** (soustraire = ajouter l'opposé) :\n$$A = ${alg}$$\n**Étape 2 — Regrouper** : positifs : $${pos}$ ; négatifs : $${neg}$.\n**Étape 3 — Conclure** : $$A = ${pos} - ${Math.abs(neg)} = ${res}$$`,
_v: { k: '3N1.rel1', form: 'sum', vals }
};
}
const n = this.randInt(3, 4);
const f = [];
for (let i = 0; i < n; i++) f.push(this.randInt(2, n === 4 ? 5 : 9) * this.randChoice([1, -1]));
const res = f.reduce((a, b) => a * b, 1);
const nNeg = f.filter(x => x < 0).length;
const abs = f.map(Math.abs);
return {
title: 'Produit de nombres relatifs (règle des signes)',
statement: `Calculer :\n$$P = ${f.map((x, i) => (i === 0 ? `${x}` : this._h3a_p(x))).join(' \\times ')}$$`,
answer: `${res}`,
hint1: `Détermine d'abord le signe du produit en comptant les facteurs négatifs, puis multiplie les distances à zéro.`,
hint2: "Rappel (règle des signes) : un produit de facteurs non nuls est positif s'il comporte un nombre pair de facteurs négatifs, négatif s'il en comporte un nombre impair.",
solution: `**Étape 1 — Signe** : il y a ${nNeg} facteur${nNeg > 1 ? 's' : ''} négatif${nNeg > 1 ? 's' : ''}, nombre ${nNeg % 2 === 0 ? 'pair : le produit est positif' : 'impair : le produit est négatif'}.\n**Étape 2 — Distances à zéro** : $${abs.join(' \\times ')} = ${Math.abs(res)}$.\n**Conclusion** : $P = ${res}$.`,
_v: { k: '3N1.rel1', form: 'prod', vals: f }
};
},
_h3a_N1_nature1(t) {
const C = ['un entier naturel', 'un entier relatif négatif', 'un nombre décimal non entier', 'un nombre rationnel non décimal', 'un nombre non rationnel'];
const kind = this.randInt(0, 4);
let tex, v, why;
if (kind === 0) {
if (Math.random() < 0.5) { const r = this.randInt(2, 12); v = { form: 'sqrt', n: r * r, s: 1 }; tex = `\\sqrt{${r * r}}`; why = `$\\sqrt{${r * r}} = ${r}$ car $${r}^2 = ${r * r}$ : c'est un entier positif.`; }
else { const q = this.randInt(2, 9), k = this.randInt(2, 12); v = { form: 'frac', n: q * k, d: q }; tex = `\\dfrac{${q * k}}{${q}}`; why = `$${q * k} \\div ${q} = ${k}$ : c'est un entier positif.`; }
} else if (kind === 1) {
if (Math.random() < 0.5) { const r = this.randInt(2, 12); v = { form: 'sqrt', n: r * r, s: -1 }; tex = `-\\sqrt{${r * r}}`; why = `$-\\sqrt{${r * r}} = -${r}$ : c'est un entier négatif.`; }
else { const q = this.randInt(2, 9), k = this.randInt(2, 12); v = { form: 'frac', n: -q * k, d: q }; tex = `-\\dfrac{${q * k}}{${q}}`; why = `$-\\dfrac{${q * k}}{${q}} = -${k}$ : c'est un entier négatif.`; }
} else if (kind === 2) {
const d = this.randChoice([4, 5, 8, 20, 25, 40]);
let n = this.randInt(1, 3 * d); while (n % d === 0 || this.gcd(n, d) !== 1) n = this.randInt(1, 3 * d);
const sg = this.randChoice([1, -1]);
v = { form: 'frac', n: sg * n, d }; tex = `${sg < 0 ? '-' : ''}\\dfrac{${n}}{${d}}`;
why = `$${tex} = ${this.formatDecimal(sg * n / d)}$ : son écriture décimale s'arrête, mais ce n'est pas un entier.`;
} else if (kind === 3) {
const d = this.randChoice([3, 6, 7, 9, 11, 12, 15]);
let n = this.randInt(1, 3 * d); while (n % d === 0 || this.gcd(n, d) !== 1) n = this.randInt(1, 3 * d);
v = { form: 'frac', n, d }; tex = `\\dfrac{${n}}{${d}}`;
why = `La fraction $${tex}$ est irréductible et son dénominateur ${d} contient un facteur premier autre que 2 et 5 : son écriture décimale ne s'arrête pas. C'est un quotient d'entiers : un nombre rationnel non décimal.`;
} else {
if (Math.random() < 0.25) { v = { form: 'pi' }; tex = '\\pi'; why = "$\\pi$ ne peut pas s'écrire comme quotient de deux entiers : ce n'est pas un nombre rationnel."; }
else { const n = this.randChoice([2, 3, 5, 6, 7, 8, 10, 11, 12, 15, 20]); v = { form: 'sqrt', n, s: 1 }; tex = `\\sqrt{${n}}`; why = `${n} n'est pas le carré d'un entier, donc $\\sqrt{${n}}$ n'est pas un entier ; on admet qu'il ne peut pas s'écrire comme quotient de deux entiers : il n'est pas rationnel.`; }
}
const q = {
title: "Nature d'un nombre",
statement: `Quelle est la nature la plus précise du nombre $${tex}$ ?`,
hint1: "Commence par simplifier l'écriture du nombre (calcule la racine carrée si c'est possible, effectue la division) avant de choisir.",
hint2: "Rappel : tout entier est aussi un nombre décimal, et tout nombre décimal est aussi un nombre rationnel. L'écriture à virgule d'un décimal s'arrête ; un rationnel est un quotient de deux entiers ; $\\sqrt{2}$ et $\\pi$ ne sont pas rationnels.",
solution: `${why}\n**Conclusion** : $${tex}$ est ${C[kind]}.`,
_v: Object.assign({ k: '3N1.nature' }, v)
};
return this._h3a_mcq(q, C[kind], this.shuffle(C.filter((c, i) => i !== kind)), 5);
},
_h3a_N1_simp(t) {
let p, q, k;
do {
p = this.randInt(2, t === 1 ? 9 : 19); q = this.randInt(2, t === 1 ? 11 : 23);
} while (p === q || this.gcd(p, q) !== 1);
k = t === 1 ? this.randInt(2, 9) : this.randChoice([12, 14, 15, 18, 21, 24, 28, 30, 36]);
const a = p * k, b = q * k;
if (t === 1) {
return {
title: 'Rendre une fraction irréductible',
statement: `Écrire la fraction $\\dfrac{${a}}{${b}}$ sous forme irréductible.`,
answer: this.fracAnswer(a, b),
placeholder: 'Ex : 3/4',
hint1: `Cherche un nombre qui divise à la fois ${a} et ${b} (pense aux tables de multiplication et aux critères de divisibilité).`,
hint2: "Rappel : on ne change pas une fraction en divisant son numérateur et son dénominateur par un même nombre non nul. Elle est irréductible quand ils n'ont plus que 1 comme diviseur commun.",
solution: `**Étape 1** : $${a} = ${k} \\times ${p}$ et $${b} = ${k} \\times ${q}$.\n**Étape 2** : $$\\dfrac{${a}}{${b}} = \\dfrac{${k} \\times ${p}}{${k} \\times ${q}} = ${this._h3a_fr(a, b)}$$\n**Conclusion** : ${p} et ${q} n'ont pas d'autre diviseur commun que 1 : la fraction $${this._h3a_fr(a, b)}$ est irréductible.`,
_v: { k: '3N1.simp', a, b }
};
}
return {
title: 'Fraction irréductible grâce aux facteurs premiers',
statement: `En décomposant le numérateur et le dénominateur en produits de facteurs premiers, écrire $\\dfrac{${a}}{${b}}$ sous forme irréductible.`,
answer: this.fracAnswer(a, b),
placeholder: 'Ex : 3/4',
hint1: `Divise ${a} puis ${b} successivement par les nombres premiers 2, 3, 5, 7… jusqu'à obtenir 1.`,
hint2: "Rappel : après décomposition en facteurs premiers, on simplifie la fraction en supprimant tous les facteurs premiers communs au numérateur et au dénominateur.",
solution: `**Étape 1 — Décompositions** : $${a} = ${this._h3a_factTex(a)}$ et $${b} = ${this._h3a_factTex(b)}$.\n**Étape 2 — Facteurs communs** : leur produit est $${this._h3a_factTex(k)} = ${k}$.\n**Étape 3 — Simplification** : $$\\dfrac{${a}}{${b}} = \\dfrac{${k} \\times ${p}}{${k} \\times ${q}} = ${this._h3a_fr(a, b)}$$\n**Conclusion** : la fraction irréductible est $${this._h3a_fr(a, b)}$.`,
_v: { k: '3N1.simp', a, b }
};
},
_h3a_N1_rel2(t) {
const form = this.randInt(0, 2);
const r = () => this.randInt(-9, 9, [0, 1, -1]);
let a = r(), b = r(), c = r(), d = r(), tex, steps, res;
if (form === 0) {
if (c === d) d = c + 3;
const in1 = c - d, pr = b * in1; res = a - pr;
tex = `${a} - ${this._h3a_p(b)} \\times (${c} - ${this._h3a_p(d)})`;
steps = `$${c} - ${this._h3a_p(d)} = ${in1}$, puis $${this._h3a_p(b)} \\times ${this._h3a_p(in1)} = ${pr}$, enfin $${a} - ${this._h3a_p(pr)} = ${res}$`;
} else if (form === 1) {
const s = a + b, pr = s * c; res = pr - d;
tex = `(${a} + ${this._h3a_p(b)}) \\times ${this._h3a_p(c)} - ${this._h3a_p(d)}`;
steps = `$${a} + ${this._h3a_p(b)} = ${s}$, puis $${this._h3a_p(s)} \\times ${this._h3a_p(c)} = ${pr}$, enfin $${pr} - ${this._h3a_p(d)} = ${res}$`;
} else {
const k = r(); c = d * k;
const p1 = a * b; res = p1 - k;
tex = `${a} \\times ${this._h3a_p(b)} - ${this._h3a_p(c)} \\div ${this._h3a_p(d)}`;
steps = `$${a} \\times ${this._h3a_p(b)} = ${p1}$ et $${c} \\div ${this._h3a_p(d)} = ${k}$, enfin $${p1} - ${this._h3a_p(k)} = ${res}$`;
}
return {
title: 'Priorités opératoires avec des relatifs',
statement: `Calculer en détaillant les étapes :\n$$B = ${tex}$$`,
answer: `${res}`,
hint1: form === 1 ? 'Commence par la parenthèse, puis la multiplication, et termine par la soustraction.' : (form === 0 ? "Commence par la parenthèse, puis effectue la multiplication avant la soustraction." : 'La multiplication et la division sont prioritaires sur la soustraction : calcule-les séparément.'),
hint2: "Rappel des priorités : parenthèses, puis multiplications et divisions, puis additions et soustractions. Règle des signes : le produit (ou le quotient) de deux nombres de même signe est positif, de signes contraires est négatif.",
solution: `**Étapes** : ${steps}.\n**Conclusion** : $B = ${res}$.`,
_v: { k: '3N1.rel2', form, a, b, c, d }
};
},
_h3a_N1_add2(t) {
const pairs = [[4, 6], [6, 9], [10, 15], [3, 5], [4, 10], [6, 8], [9, 12], [5, 7], [8, 12], [6, 15]];
const [b, d] = this.shuffle(this.randChoice(pairs));
const a = this._h3a_coprime(1, 2 * b, b), c = this._h3a_coprime(1, 2 * d, d);
const s1 = this.randChoice([1, -1]), s2 = this.randChoice([1, -1]);
const m = this._h3a_lcm(b, d);
const A = s1 * a * (m / b), Cc = s2 * c * (m / d), num = A + Cc;
const tex = `${s1 < 0 ? '-' : ''}\\dfrac{${a}}{${b}} ${s2 > 0 ? '+' : '-'} \\dfrac{${c}}{${d}}`;
const fA = `${A < 0 ? '-' : ''}\\dfrac{${Math.abs(A)}}{${m}}`, fC = `\\dfrac{${Math.abs(Cc)}}{${m}}`;
return {
title: 'Somme de fractions de dénominateurs différents',
statement: `Calculer et donner le résultat sous forme irréductible :\n$$C = ${tex}$$`,
answer: this.fracAnswer(num, m),
placeholder: 'Ex : -5/12',
hint1: `Cherche le plus petit multiple commun à ${b} et ${d} : ce sera le dénominateur commun.`,
hint2: "Rappel : pour additionner deux fractions, on les écrit avec un même dénominateur (multiplier numérateur et dénominateur par un même nombre), puis on additionne les numérateurs en tenant compte des signes.",
solution: `**Étape 1 — Dénominateur commun** : le plus petit multiple commun à ${b} et ${d} est ${m}.\n**Étape 2 — Mise au même dénominateur** : $$C = ${fA} ${Cc > 0 ? '+' : '-'} ${fC}$$\n**Étape 3 — Calcul** : $$C = \\dfrac{${A} ${Cc > 0 ? '+' : '-'} ${Math.abs(Cc)}}{${m}} = ${num < 0 ? '-' : ''}\\dfrac{${Math.abs(num)}}{${m}}${this.gcd(num, m) !== 1 || num % m === 0 ? ` = ${this._h3a_fr(num, m)}` : ''}$$\n**Conclusion** : $C = ${this._h3a_fr(num, m)}$.`,
_v: { k: '3N1.add', a: s1 * a, b, c: s2 * c, d }
};
},
_h3a_N1_dec2(t) {
const d = this.randChoice([8, 16, 20, 25, 40, 50, 125, 32, 80]);
let n = this.randInt(1, 3 * d); while (n % d === 0) n = this.randInt(1, 3 * d);
const k = this.randChoice([1, 3, 3, 7]);
const a = n * k, b = d * k;
const [p, q] = this.simplifyFraction(a, b);
const f = this._h3a_factors(q);
const n2 = f.filter(x => x === 2).length, n5 = f.filter(x => x === 5).length, e = Math.max(n2, n5);
const mult = Math.pow(10, e) / q;
const val = this.roundNum(a / b);
return {
title: "Écriture décimale d'une fraction",
statement: `Le nombre $\\dfrac{${a}}{${b}}$ est un nombre décimal. Donner son écriture décimale exacte.`,
answer: this.formatDecimal(val, { text: true }),
placeholder: 'Ex : 0,375',
hint1: `Rends d'abord la fraction irréductible, puis cherche par quel nombre multiplier son dénominateur pour obtenir une puissance de 10.`,
hint2: "Rappel : une fraction irréductible est un nombre décimal si et seulement si son dénominateur n'a pas d'autres facteurs premiers que 2 et 5. On peut alors l'écrire avec un dénominateur 10, 100, 1 000…",
solution: `**Étape 1** : $\\dfrac{${a}}{${b}}${k > 1 || p !== a ? ` = \\dfrac{${p}}{${q}}` : ''}$ (irréductible) et $${q}${this._h3a_factors(q).length > 1 ? ` = ${this._h3a_factTex(q)}` : ''}$ : seuls les facteurs 2 et 5 apparaissent, c'est bien un décimal.\n**Étape 2** : $$\\dfrac{${p}}{${q}} = \\dfrac{${p} \\times ${mult}}{${q} \\times ${mult}} = \\dfrac{${p * mult}}{${this.formatThousands(q * mult)}} = ${this.formatDecimal(val)}$$\n**Conclusion** : $\\dfrac{${a}}{${b}} = ${this.formatDecimal(val)}$.`,
_v: { k: '3N1.dec', a, b }
};
},
_h3a_N1_prio3(t) {
let a, b, c, d, e, f, num1, den;
do {
b = this.randChoice([2, 3, 4, 5, 6]); d = this.randChoice([3, 4, 6, 8, 9, 10]);
a = this.randInt(1, 9); c = this.randInt(1, 9);
e = this.randInt(1, 9) * this.randChoice([1, -1]); f = this.randChoice([2, 3, 4, 5, 7]);
den = this._h3a_lcm(b, d); num1 = a * den / b - c * den / d;
} while (b === d || num1 === 0 || this.gcd(a, b) !== 1 || this.gcd(c, d) !== 1 || this.gcd(Math.abs(e), f) !== 1);
const [pN, pD] = this.simplifyFraction(num1, den);
const diffTex = this._h3a_fr(num1, den);
const rN = pN * f, rD = pD * e;
const eTex = `${e < 0 ? '-' : ''}\\dfrac{${Math.abs(e)}}{${f}}`;
const invAbs = Math.abs(e) === 1 ? `${f}` : `\\dfrac{${f}}{${Math.abs(e)}}`;
const invTex = e < 0 ? `\\left(-${invAbs}\\right)` : invAbs;
const reduit = this._h3a_fr(rN, rD);
const brut = Math.abs(rD) === 1 ? reduit : `${rN * rD < 0 ? '-' : ''}\\dfrac{${Math.abs(rN)}}{${Math.abs(rD)}}`;
return {
title: 'Quotient de fractions avec priorités',
statement: `Calculer et donner le résultat sous forme irréductible :\n$$D = \\left(\\dfrac{${a}}{${b}} - \\dfrac{${c}}{${d}}\\right) \\div \\left(${eTex}\\right)$$`,
answer: this.fracAnswer(rN, rD),
placeholder: 'Ex : -7/6',
hint1: `Calcule d'abord la différence entre parenthèses en mettant $\\dfrac{${a}}{${b}}$ et $\\dfrac{${c}}{${d}}$ au même dénominateur. Ensuite seulement, occupe-toi de la division.`,
hint2: "Rappel : diviser par une fraction non nulle, c'est multiplier par son inverse : $\\dfrac{p}{q} \\div \\dfrac{r}{s} = \\dfrac{p}{q} \\times \\dfrac{s}{r}$. Le signe suit la règle des signes.",
solution: `**Étape 1 — Parenthèse** : $$\\dfrac{${a}}{${b}} - \\dfrac{${c}}{${d}} = \\dfrac{${a * den / b}}{${den}} - \\dfrac{${c * den / d}}{${den}} = ${num1 < 0 ? '-' : ''}\\dfrac{${Math.abs(num1)}}{${den}}${this.gcd(Math.abs(num1), den) > 1 ? ` = ${diffTex}` : ''}$$\n**Étape 2 — Division = multiplication par l'inverse** : $$D = ${diffTex} \\times ${invTex} = ${brut}${brut === reduit ? '' : ` = ${reduit}`}$$\n**Conclusion** : $D = ${reduit}$.`,
_v: { k: '3N1.prio3', a, b, c, d, e, f }
};
},
_h3a_N1_prob3(t) {
const ctx = this.randChoice([
{ w: 'un jardin', A: 'au potager', B: 'aux fleurs', C: 'à la pelouse', u: 'de la surface du jardin' },
{ w: 'son budget mensuel', A: 'au logement', B: 'à l\'alimentation', C: 'aux loisirs et à l\'épargne', u: 'du budget' },
{ w: 'un héritage', A: 'à l\'aîné', B: 'au cadet', C: 'au benjamin', u: 'de l\'héritage' }
]);
let n1, d1, n2, d2;
do { d1 = this.randChoice([3, 4, 5, 6, 8]); n1 = this.randInt(1, d1 - 1); d2 = this.randChoice([3, 4, 5, 7]); n2 = this.randInt(1, d2 - 1); }
while (this.gcd(n1, d1) !== 1 || this.gcd(n2, d2) !== 1);
const ask = this.randChoice(['B', 'C']);
const rN = d1 - n1, rD = d1;
const bN = rN * n2, bD = rD * d2;
const cN = rN * (d2 - n2), cD = rD * d2;
const ansN = ask === 'B' ? bN : cN, ansD = ask === 'B' ? bD : cD;
return {
title: 'Problème : fraction d\'une fraction',
statement: `On partage ${ctx.w}. On attribue $\\dfrac{${n1}}{${d1}}$ ${ctx.u} ${ctx.A}, puis $\\dfrac{${n2}}{${d2}}$ **du reste** ${ctx.B}. Le reste va ${ctx.C}.\n**Quelle fraction ${ctx.u} est attribuée ${ask === 'B' ? ctx.B : ctx.C} ?** (fraction irréductible)`,
answer: this.fracAnswer(ansN, ansD),
placeholder: 'Ex : 3/10',
hint1: `Calcule d'abord la fraction restante après la première attribution (le tout vaut 1), puis prends ${ask === 'B' ? `${n2 > 1 ? 'les ' : ''}$\\dfrac{${n2}}{${d2}}$` : 'la part non attribuée'} de ce reste.`,
hint2: "Rappel : prendre une fraction d'une quantité, c'est multiplier : « $\\dfrac{a}{b}$ de $\\dfrac{c}{d}$ » $= \\dfrac{a}{b} \\times \\dfrac{c}{d}$.",
solution: `**Étape 1 — Reste après la première part** : $1 - \\dfrac{${n1}}{${d1}} = \\dfrac{${rN}}{${rD}}$.\n` +
(ask === 'B'
? `**Étape 2 — Part demandée** : $\\dfrac{${n2}}{${d2}} \\times \\dfrac{${rN}}{${rD}} = \\dfrac{${bN}}{${bD}}${this.gcd(bN, bD) > 1 ? ` = ${this._h3a_fr(bN, bD)}` : ''}$.`
: `**Étape 2 — Fraction du reste non attribuée** : $1 - \\dfrac{${n2}}{${d2}} = \\dfrac{${d2 - n2}}{${d2}}$.\n**Étape 3 — Part demandée** : $\\dfrac{${d2 - n2}}{${d2}} \\times \\dfrac{${rN}}{${rD}} = \\dfrac{${cN}}{${cD}}${this.gcd(cN, cD) > 1 ? ` = ${this._h3a_fr(cN, cD)}` : ''}$.`) +
`\n**Conclusion** : la part attribuée ${ask === 'B' ? ctx.B : ctx.C} représente $${this._h3a_fr(ansN, ansD)}$ ${ctx.u}.`,
_v: { k: '3N1.prob3', n1, d1, n2, d2, ask }
};
},
_h3a_N1_vf3(t) {
const but = this.randChoice([0, 1, 2]);
let a, b, c, d, m, num, p, q, f, cas, i = 0;
do {
b = this.randChoice([2, 3, 4, 5, 6, 8, 10, 12, 15]); d = but === 0 ? b : this.randChoice([3, 4, 5, 6, 8, 10, 12, 15, 20]);
a = this._h3a_coprime(1, 11, b); c = this._h3a_coprime(1, 13, d);
m = this._h3a_lcm(b, d); num = a * m / b + c * m / d; [p, q] = this.simplifyFraction(num, m); f = this._h3a_factors(q);
cas = q === 1 ? 0 : f.every(x => x === 2 || x === 5) ? 1 : 2;
} while (cas !== but && ++i < 2000);
const inv = Math.random() < 0.5, seule = [1, 2].map((x) => `Seule l'affirmation ${x} est vraie`);
const R = ['Les deux affirmations sont vraies', seule[inv ? 0 : 1], 'Les deux affirmations sont fausses', seule[inv ? 1 : 0]], bon = R[cas], dit = inv ? ['décimal', 'entier'] : ['entier', 'décimal'];
const M = ['Simplifie la fraction obtenue. Pour que $A$ soit entier, son dénominateur doit alors valoir $1$.', 'Tout se lit sur le dénominateur, une fois la fraction simplifiée. Vaut-il $1$ ? A-t-il un facteur premier autre que $2$ et $5$ ?', 'As-tu simplifié la fraction avant de conclure ? Certains facteurs du dénominateur peuvent disparaître.', 'Un nombre entier est aussi un nombre décimal : $40 = 40{,}0$. Ce cas est donc impossible.'];
const options = this.shuffle(R.slice());
return {
title: 'Vrai ou faux argumenté : nature d\'une somme',
statement: `On considère $A = \\dfrac{${a}}{${b}} + \\dfrac{${c}}{${d}}$.\n• **Affirmation 1 : « $A$ est un nombre ${dit[0]} ».**\n• **Affirmation 2 : « $A$ est un nombre ${dit[1]} ».**\n\nLesquelles sont vraies ? *(Justifier sur une feuille.)*`,
type: 'mcq', options, correctIndex: options.indexOf(bon), answer: bon,
fautes: R.map((r, k) => ({ a: r, m: M[k] })).filter((x) => x.a !== bon),
hint1: `Calcule $A$ sous forme de fraction irréductible, puis examine son dénominateur.`,
hint2: "Rappel : une fraction irréductible est un entier si son dénominateur vaut 1. C'est un nombre décimal si son dénominateur n'a pas d'autres facteurs premiers que 2 et 5.",
solution: `**Calcul** : $$A = \\dfrac{${a * m / b}}{${m}} + \\dfrac{${c * m / d}}{${m}} = \\dfrac{${num}}{${m}}${this.gcd(num, m) > 1 ? ` = ${this._h3a_fr(num, m)}` : ''}$$\n` +
(q === 1 ? `$A$ est égal à l'entier ${p}. Un entier est aussi un nombre décimal.` : `La fraction irréductible a pour dénominateur $${q}${f.length > 1 ? ` = ${this._h3a_factTex(q)}` : ''}$ : ${cas === 1 ? `seuls 2 et 5 apparaissent, donc $A$ est décimal ($A = ${this.formatDecimal(p / q)}$) mais pas entier.` : `un facteur premier autre que 2 et 5 apparaît, donc $A$ n'est pas décimal (ni entier).`}`) +
`\n**Conclusion** : ${bon.charAt(0).toLowerCase() + bon.slice(1)}.`,
_v: { k: '3N1.vf3', inv, a, b, c, d }
};
},
_h3a_N1_prod3(t) {
const fr = [];
for (let i = 0; i < 3; i++) {
let n, d; do { n = this.randInt(1, 12); d = this.randInt(2, 12); } while (this.gcd(n, d) !== 1);
fr.push([n * this.randChoice([1, -1]), d]);
}
if (!fr.some(x => x[0] < 0)) fr[0][0] = -fr[0][0];
const N = fr.reduce((a, x) => a * x[0], 1), D = fr.reduce((a, x) => a * x[1], 1);
const nNeg = fr.filter(x => x[0] < 0).length;
const tex = fr.map(([n, d]) => (n < 0 ? `\\left(-\\dfrac{${-n}}{${d}}\\right)` : `\\dfrac{${n}}{${d}}`)).join(' \\times ');
return {
title: 'Produit de fractions relatives',
statement: `Calculer et donner le résultat sous forme irréductible :\n$$E = ${tex}$$`,
answer: this.fracAnswer(N, D),
placeholder: 'Ex : -2/9',
hint1: "Détermine d'abord le signe du résultat, puis décompose numérateurs et dénominateurs pour simplifier avant de multiplier.",
hint2: "Rappel : $\\dfrac{a}{b} \\times \\dfrac{c}{d} = \\dfrac{a \\times c}{b \\times d}$. Un produit est négatif s'il contient un nombre impair de facteurs négatifs.",
solution: `**Étape 1 — Signe** : ${nNeg} facteur${nNeg > 1 ? 's' : ''} négatif${nNeg > 1 ? 's' : ''}, donc le produit est ${nNeg % 2 ? 'négatif' : 'positif'}.\n**Étape 2 — Produit des nombres sans leur signe** : $$\\dfrac{${fr.map(x => Math.abs(x[0])).join(' \\times ')}}{${fr.map(x => x[1]).join(' \\times ')}} = \\dfrac{${Math.abs(N)}}{${D}}${this.gcd(N, D) > 1 ? ` = ${this._h3a_fr(Math.abs(N), D)}` : ''}$$\n**Conclusion** : $E = ${this._h3a_fr(N, D)}$.`,
_v: { k: '3N1.prod3', fr }
};
},
_h3a_N1_tank4(t) {
let p, q, r, s, u, v, C, vol;
do {
q = this.randChoice([3, 4, 5, 6, 8]); p = this.randInt(2, q - 1);
s = this.randChoice([3, 4, 5]); r = this.randInt(1, s - 1);
v = this.randChoice([4, 5, 6, 10, 12]); u = this.randInt(1, v - 1);
const L = this._h3a_lcm(this._h3a_lcm(q * s, v), 1);
C = L * this.randInt(1, Math.max(1, Math.floor(600 / L)));
vol = C * p / q * (s - r) / s + C * u / v;
} while (this.gcd(p, q) !== 1 || this.gcd(r, s) !== 1 || this.gcd(u, v) !== 1 || vol > C || C < 40 || !Number.isInteger(vol));
const v1 = C * p / q, v2 = v1 * r / s, v3 = C * u / v;
return {
title: 'Problème type brevet : niveau d\'une cuve',
statement: `Une cuve de récupération d'eau a une capacité de $${C}$ L. Elle est remplie aux $\\dfrac{${p}}{${q}}$. On utilise les $\\dfrac{${r}}{${s}}$ **de son contenu** pour arroser, puis une averse ajoute une quantité d'eau égale à $\\dfrac{${u}}{${v}}$ **de la capacité**.\n**Combien de litres d'eau contient la cuve après l'averse ?**`,
answer: `${vol}`,
hint1: `Procède dans l'ordre chronologique : contenu de départ, quantité utilisée (une fraction du contenu, pas de la capacité), puis quantité ajoutée.`,
hint2: "Rappel : calculer « $\\dfrac{a}{b}$ de $Q$ », c'est calculer $\\dfrac{a}{b} \\times Q = (Q \\div b) \\times a$.",
solution: `**Étape 1 — Contenu de départ** : $\\dfrac{${p}}{${q}} \\times ${C} = ${v1}$ L.\n**Étape 2 — Eau utilisée** : $\\dfrac{${r}}{${s}} \\times ${this.formatDecimal(v1)} = ${this.formatDecimal(v2)}$ L, il reste $${this.formatDecimal(v1)} - ${this.formatDecimal(v2)} = ${this.formatDecimal(v1 - v2)}$ L.\n**Étape 3 — Averse** : $\\dfrac{${u}}{${v}} \\times ${C} = ${this.formatDecimal(v3)}$ L.\n**Conclusion** : la cuve contient $${this.formatDecimal(v1 - v2)} + ${this.formatDecimal(v3)} = ${vol}$ L.`,
_v: { k: '3N1.tank4', p, q, r, s, u, v, C }
};
},
_h3a_N1_inv4(t) {
const form = this.randChoice(['mul', 'add']);
let a, b, c, d;
do { a = this.randInt(1, 9) * this.randChoice([1, -1]); b = this.randInt(2, 9); c = this.randInt(1, 12) * this.randChoice([1, -1]); d = this.randInt(2, 12); }
while (this.gcd(Math.abs(a), b) !== 1 || this.gcd(Math.abs(c), d) !== 1 || a * d === b * c);
const ft = (n, dd) => `${n < 0 ? '-' : ''}\\dfrac{${Math.abs(n)}}{${dd}}`;
let N, D, sol;
if (form === 'mul') {
N = c * b; D = d * a;
sol = `**Étape 1** : $x = ${ft(c, d)} \\div \\left(${ft(a, b)}\\right)$ (on divise les deux membres par le facteur connu).\n**Étape 2** : $$x = ${ft(c, d)} \\times \\left(${a < 0 ? '-' : ''}${Math.abs(a) === 1 ? b : `\\dfrac{${b}}{${Math.abs(a)}}`}\\right) = ${Math.abs(D) === 1 ? this._h3a_fr(N, D) : `${N * D < 0 ? '-' : ''}\\dfrac{${Math.abs(N)}}{${Math.abs(D)}}${this.gcd(Math.abs(N), Math.abs(D)) > 1 ? ` = ${this._h3a_fr(N, D)}` : ''}`}$$`;
} else {
const m = this._h3a_lcm(b, d);
N = c * m / d - a * m / b; D = m;
sol = `**Étape 1** : $x = ${ft(c, d)} - \\left(${ft(a, b)}\\right)$ (on soustrait le terme connu aux deux membres).\n**Étape 2** : $$x = \\dfrac{${c * m / d}}{${m}} - \\left(\\dfrac{${a * m / b}}{${m}}\\right) = \\dfrac{${N}}{${m}}${this.gcd(N, m) > 1 || N === 0 ? ` = ${this._h3a_fr(N, m)}` : ''}$$`;
}
const ans = this.fracAnswer(N, D);
return {
title: form === 'mul' ? 'Trouver le facteur manquant' : 'Trouver le terme manquant',
statement: `Déterminer le nombre $x$ (sous forme irréductible) tel que :\n$$${form === 'mul' ? `${ft(a, b)} \\times x = ${ft(c, d)}` : `${ft(a, b)} + x = ${ft(c, d)}`}$$`,
answer: ans,
placeholder: 'Ex : -9/14',
hint1: form === 'mul' ? `Pour isoler $x$, divise les deux membres par $${ft(a, b)}$.` : `Pour isoler $x$, soustrais $${ft(a, b)}$ aux deux membres.`,
hint2: form === 'mul' ? "Rappel : diviser par une fraction non nulle revient à multiplier par son inverse ; l'inverse de $\\dfrac{a}{b}$ est $\\dfrac{b}{a}$ (de même signe)." : "Rappel : pour soustraire deux fractions, on les met au même dénominateur ; soustraire un nombre négatif revient à ajouter son opposé.",
solution: `${sol}\n**Vérification** : on remplace $x$ par $${this._h3a_fr(N, D)}$ dans l'égalité de départ.\n**Conclusion** : $x = ${this._h3a_fr(N, D)}$.`,
_v: { k: '3N1.inv4', form, a, b, c, d }
};
},
_h3a_N1_nest4(t) {
const p = this.randInt(1, 3), q = this.randInt(1, 4), r = this.randInt(2, 7);
const iN = q * r + 1;
const N = p * iN + r, D = iN;
return {
title: 'Défi : fraction à étages',
statement: `Calculer et donner le résultat sous forme irréductible :\n$$F = ${p} + \\dfrac{1}{${q} + \\dfrac{1}{${r}}}$$`,
answer: this.fracAnswer(N, D),
placeholder: 'Ex : 17/7',
hint1: `Commence par l'étage le plus bas : calcule $${q} + \\dfrac{1}{${r}}$ sous forme d'une seule fraction.`,
hint2: "Rappel : $\\dfrac{1}{\\frac{a}{b}} = \\dfrac{b}{a}$ (l'inverse d'une fraction s'obtient en échangeant numérateur et dénominateur).",
solution: `**Étape 1** : $${q} + \\dfrac{1}{${r}} = \\dfrac{${q * r}}{${r}} + \\dfrac{1}{${r}} = \\dfrac{${iN}}{${r}}$.\n**Étape 2** : $\\dfrac{1}{\\frac{${iN}}{${r}}} = \\dfrac{${r}}{${iN}}$.\n**Étape 3** : $$F = ${p} + \\dfrac{${r}}{${iN}} = \\dfrac{${p * iN}}{${iN}} + \\dfrac{${r}}{${iN}} = ${this._h3a_fr(N, D)}$$\n**Conclusion** : $F = ${this._h3a_fr(N, D)}$.`,
_v: { k: '3N1.nest4', p, q, r }
};
},
_h3a_N1_mid4(t) {
let a, b, c, d;
do { b = this.randInt(2, 9); d = this.randInt(2, 9); a = this.randInt(-9, 9, [0]); c = this.randInt(1, 12); }
while (b === d || this.gcd(Math.abs(a), b) !== 1 || this.gcd(c, d) !== 1);
const m = this._h3a_lcm(b, d);
const S = a * m / b + c * m / d;
const ft = (n, dd) => `${n < 0 ? '-' : ''}\\dfrac{${Math.abs(n)}}{${dd}}`;
return {
title: 'Défi : milieu de deux nombres',
statement: `Sur une droite graduée, on place les points $A$ et $B$ d'abscisses respectives $${ft(a, b)}$ et $${ft(c, d)}$.\n**Quelle est l'abscisse du milieu $M$ du segment $[AB]$ ?** (fraction irréductible)`,
answer: this.fracAnswer(S, 2 * m),
placeholder: 'Ex : 5/12',
hint1: "L'abscisse du milieu est la moyenne des abscisses des deux extrémités.",
hint2: "Rappel : la moyenne de deux nombres $u$ et $v$ est $\\dfrac{u + v}{2}$ ; diviser par 2 revient à multiplier par $\\dfrac{1}{2}$.",
solution: `**Étape 1 — Somme** : $$${ft(a, b)} + ${ft(c, d)} = \\dfrac{${a * m / b}}{${m}} + \\dfrac{${c * m / d}}{${m}} = ${ft(S, m)}$$\n**Étape 2 — Moitié** : $$${ft(S, m)} \\times \\dfrac{1}{2} = ${ft(S, 2 * m)}${this.gcd(S, 2 * m) > 1 || S === 0 ? ` = ${this._h3a_fr(S, 2 * m)}` : ''}$$\n**Conclusion** : $M$ a pour abscisse $${this._h3a_fr(S, 2 * m)}$.`,
_v: { k: '3N1.mid4', a, b, c, d }
};
},
_h3a_origN1(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const subType = this.randChoice(['add_same', 'sub_same', 'prod_frac', 'int_mult_frac']);
if (subType === 'add_same') {
const d = this.randChoice([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 20]);
const a = this._h3a_coprime(1, 15, d);
const b = this._h3a_coprime(1, 15, d);
const sum = a + b;
const [sN, sD] = this.simplifyFraction(sum, d);
const ansStr = sD === 1 ? `${sN}` : `${sN}/${sD}`;
return {
chapterId: 'N1',
tier: 1,
title: "Addition de fractions (même dénominateur)",
statement: `Calculer sous forme irréductible :\n$$A = \\frac{${a}}{${d}} + \\frac{${b}}{${d}}$$`,
type: 'exact',
answer: ansStr,
placeholder: "Ex: 4/3",
hint1: `Le dénominateur commun est déjà ${d}. Additionne les numérateurs $${a} + ${b}$.`,
solution: `$$A = \\frac{${a}}{${d}} + \\frac{${b}}{${d}} = \\frac{${a} + ${b}}{${d}} = \\frac{${sum}}{${d}}` + (sum !== sN || d !== sD ? ` = ${this.formatFraction(sum, d)}$$` : `$$`)
};
} else if (subType === 'sub_same') {
const d = this.randChoice([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 20]);
const a = this._h3a_coprime(5, 25, d);
const b = this._h3a_coprime(1, a - 1, d);
const diff = a - b;
const [sN, sD] = this.simplifyFraction(diff, d);
const ansStr = sD === 1 ? `${sN}` : `${sN}/${sD}`;
return {
chapterId: 'N1',
tier: 1,
title: "Soustraction de fractions (même dénominateur)",
statement: `Calculer sous forme irréductible :\n$$S = \\frac{${a}}{${d}} - \\frac{${b}}{${d}}$$`,
type: 'exact',
answer: ansStr,
placeholder: "Ex: 2/5",
hint1: `Le dénominateur commun est ${d}. Soustrais les numérateurs $${a} - ${b}$.`,
solution: `$$S = \\frac{${a}}{${d}} - \\frac{${b}}{${d}} = \\frac{${a} - ${b}}{${d}} = \\frac{${diff}}{${d}}` + (diff !== sN || d !== sD ? ` = ${this.formatFraction(diff, d)}$$` : `$$`)
};
} else if (subType === 'prod_frac') {
const b = this.randChoice([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
const a = this._h3a_coprime(1, 9, b);
const d = this.randChoice([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
const c = this._h3a_coprime(1, 9, d);
const [sN, sD] = this.simplifyFraction(a * c, b * d);
const ansStr = sD === 1 ? `${sN}` : `${sN}/${sD}`;
return {
chapterId: 'N1',
tier: 1,
title: "Multiplication de fractions simples",
statement: `Calculer sous forme irréductible :\n$$P = \\frac{${a}}{${b}} \\times \\frac{${c}}{${d}}$$`,
type: 'exact',
answer: ansStr,
placeholder: "Ex: 3/8",
hint1: "Multiplie les numérateurs entre eux et les dénominateurs entre eux.",
solution: `$$P = \\frac{${a}}{${b}} \\times \\frac{${c}}{${d}} = \\frac{${a} \\times ${c}}{${b} \\times ${d}} = \\frac{${a * c}}{${b * d}}` + (a * c !== sN || b * d !== sD ? ` = ${this.formatFraction(a * c, b * d)}$$` : `$$`)
};
} else {
const k = this.randInt(2, 12);
const b = this.randChoice([2, 3, 4, 5, 6, 7, 8, 9, 11, 13]);
const a = this._h3a_coprime(1, 9, b);
const [sN, sD] = this.simplifyFraction(k * a, b);
const ansStr = sD === 1 ? `${sN}` : `${sN}/${sD}`;
return {
chapterId: 'N1',
tier: 1,
title: "Produit d'un entier par une fraction",
statement: `Calculer sous forme d'une fraction irréductible :\n$$E = ${k} \\times \\frac{${a}}{${b}}$$`,
type: 'exact',
answer: ansStr,
placeholder: "Ex: 5/2",
hint1: `Écris l'entier sous forme d'une fraction : $${k} = \\frac{${k}}{1}$. Multiplie ensuite les numérateurs.`,
solution: `$$E = ${k} \\times \\frac{${a}}{${b}} = \\frac{${k} \\times ${a}}{${b}} = \\frac{${k * a}}{${b}}` + (k * a !== sN || b !== sD ? ` = ${this.formatFraction(k * a, b)}$$` : `$$`)
};
}
} else if (t === 2) {
const subType = this.randChoice(['div_frac', 'add_mult_den', 'sub_mult_den', 'div_by_int']);
if (subType === 'div_frac') {
const b = this.randChoice([3, 4, 5, 6, 7, 8, 9, 10, 11]);
const a = this._h3a_coprime(2, 9, b);
const d = this.randChoice([3, 4, 5, 6, 7, 8, 9, 10, 11]);
const c = this._h3a_coprime(2, 9, d);
const [sN, sD] = this.simplifyFraction(a * d, b * c);
const ansStr = sD === 1 ? `${sN}` : `${sN}/${sD}`;
return {
chapterId: 'N1',
tier: 2,
title: "Division de fractions (Multiplication par l'inverse)",
statement: `Calculer sous forme irréductible :\n$$D = \\frac{${a}}{${b}} \\div \\frac{${c}}{${d}}$$`,
type: 'exact',
answer: ansStr,
placeholder: "Ex: 6/5",
hint1: `Diviser par une fraction revient à multiplier par son inverse : $\\frac{${a}}{${b}} \\times \\frac{${d}}{${c}}$.`,
solution: `$$D = \\frac{${a}}{${b}} \\div \\frac{${c}}{${d}} = \\frac{${a}}{${b}} \\times \\frac{${d}}{${c}} = \\frac{${a * d}}{${b * c}}` + (a * d !== sN || b * c !== sD ? ` = ${this.formatFraction(a * d, b * c)}$$` : `$$`)
};
} else if (subType === 'add_mult_den') {
const k = this.randChoice([2, 3, 4, 5, 6]);
const d1 = this.randChoice([2, 3, 4, 5, 6, 7, 8, 9]);
const d2 = d1 * k;
const n1 = this._h3a_coprime(1, 9, d1);
const n2 = this._h3a_coprime(1, 14, d2);
const sum = (n1 * k) + n2;
const [sN, sD] = this.simplifyFraction(sum, d2);
const ansStr = sD === 1 ? `${sN}` : `${sN}/${sD}`;
return {
chapterId: 'N1',
tier: 2,
title: "Addition avec dénominateurs multiples",
statement: `Calculer sous forme irréductible :\n$$B = \\frac{${n1}}{${d1}} + \\frac{${n2}}{${d2}}$$`,
type: 'exact',
answer: ansStr,
placeholder: "Ex: 7/6",
hint1: `Le dénominateur commun est ${d2} (car $${d2} = ${d1} \\times ${k}$).`,
solution: `$$B = \\frac{${n1}}{${d1}} + \\frac{${n2}}{${d2}} = \\frac{${n1} \\times ${k}}{${d1} \\times ${k}} + \\frac{${n2}}{${d2}} = \\frac{${n1 * k}}{${d2}} + \\frac{${n2}}{${d2}} = \\frac{${sum}}{${d2}}` + (sum !== sN || d2 !== sD ? ` = ${this.formatFraction(sum, d2)}$$` : `$$`)
};
} else if (subType === 'sub_mult_den') {
const k = this.randChoice([2, 3, 4, 5, 6]);
const d1 = this.randChoice([2, 3, 4, 5, 6, 7, 8, 9]);
const d2 = d1 * k;
const n1 = this._h3a_coprime(3, 12, d1);
const n2 = this._h3a_coprime(1, n1 * k - 1, d2);
const diff = (n1 * k) - n2;
const [sN, sD] = this.simplifyFraction(diff, d2);
const ansStr = sD === 1 ? `${sN}` : `${sN}/${sD}`;
return {
chapterId: 'N1',
tier: 2,
title: "Soustraction avec dénominateurs multiples",
statement: `Calculer sous forme irréductible :\n$$M = \\frac{${n1}}{${d1}} - \\frac{${n2}}{${d2}}$$`,
type: 'exact',
answer: ansStr,
placeholder: "Ex: 5/6",
hint1: `Mets au même dénominateur ${d2} en multipliant la première fraction par ${k}.`,
solution: `$$M = \\frac{${n1}}{${d1}} - \\frac{${n2}}{${d2}} = \\frac{${n1 * k}}{${d2}} - \\frac{${n2}}{${d2}} = \\frac{${diff}}{${d2}}` + (diff !== sN || d2 !== sD ? ` = ${this.formatFraction(diff, d2)}$$` : `$$`)
};
} else {
const b = this.randChoice([3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
const a = this._h3a_coprime(2, 9, b);
const c = this.randInt(2, 8);
const [sN, sD] = this.simplifyFraction(a, b * c);
const ansStr = sD === 1 ? `${sN}` : `${sN}/${sD}`;
return {
chapterId: 'N1',
tier: 2,
title: "Division d'une fraction par un entier",
statement: `Calculer sous forme irréductible :\n$$Q = \\frac{${a}}{${b}} \\div ${c}$$`,
type: 'exact',
answer: ansStr,
placeholder: "Ex: 1/6",
hint1: `Diviser par $${c}$ revient à multiplier par $\\frac{1}{${c}}$.`,
solution: `$$Q = \\frac{${a}}{${b}} \\div ${c} = \\frac{${a}}{${b}} \\times \\frac{1}{${c}} = \\frac{${a}}{${b * c}}` + (a !== sN || b * c !== sD ? ` = ${this.formatFraction(a, b * c)}$$` : `$$`)
};
}
} else if (t === 3) {
const subType = this.randChoice(['mult_prioritaire_sub', 'mult_prioritaire_add', 'parentheses_mult']);
if (subType === 'mult_prioritaire_sub') {
let a, b, c, d, e, num, den;
do {
a = this.randInt(2, 9);
b = this.randChoice([3, 4, 5, 6, 7, 8, 9, 10]);
c = this.randInt(1, 6);
d = this.randInt(2, 7);
e = this.randChoice([3, 4, 5, 6, 7, 8, 9]);
num = a * e - c * d;
den = b * e;
} while (num <= 0 || this.gcd(a, b) !== 1 || this.gcd(c, b) !== 1 || this.gcd(d, e) !== 1 || this.gcd(c, e) !== 1 || this.gcd(d, b) !== 1);
const [sN, sD] = this.simplifyFraction(num, den);
const formatOpt = (n, d) => {
const [sn, sd] = this.simplifyFraction(n, d);
if (sd === 1) return `$${sn}$`;
return `$\\frac{${sn}}{${sd}}$`;
};
const correctAns = formatOpt(sN, sD);
const [badSubN, badSubD] = this.simplifyFraction((a - c) * d, b * e);
const d1 = formatOpt(badSubN, badSubD);
const d2 = formatOpt(a - c * d, b * e);
const d3 = formatOpt(sD, sN);
const options = [correctAns];
const explanations = [
"Parfait ! Tu as bien respecté la priorité de la multiplication avant la soustraction."
];
const addOpt = (cand, exp) => {
if (cand && !options.includes(cand)) {
options.push(cand);
explanations.push(exp);
}
};
addOpt(d1, "Attention : la multiplication est prioritaire sur la soustraction. Tu ne peux pas soustraire en premier !");
addOpt(d2, "Attention à la mise au même dénominateur pour la soustraction.");
addOpt(d3, "Attention : tu as inversé le numérateur et le dénominateur.");
const backups = [
[formatOpt(sN + 1, sD), "Attention à une erreur de calcul dans les numérateurs."],
[formatOpt(sN, sD + 1), "Attention au dénominateur commun."],
[formatOpt(sN + 2, sD), "Attention aux calculs intermédiaires."]
];
for (const [cand, exp] of backups) {
if (options.length < 4) addOpt(cand, exp);
}
return {
chapterId: 'N1',
tier: 3,
title: "Expression type Brevet avec priorités",
statement: `Calculer l'expression suivante et donner le résultat sous forme d'une fraction irréductible :\n$$C = \\frac{${a}}{${b}} - \\frac{${c}}{${b}} \\times \\frac{${d}}{${e}}$$`,
type: 'mcq',
options,
correctIndex: 0,
explanations,
hint1: `La multiplication $\\frac{${c}}{${b}} \\times \\frac{${d}}{${e}}$ est prioritaire sur la soustraction.`,
hint2: `1. Produit prioritaire : $\\frac{${c}}{${b}} \\times \\frac{${d}}{${e}} = \\frac{${c * d}}{${b * e}}$.\n2. Mets ensuite $\\frac{${a}}{${b}}$ au même dénominateur (${b * e}) en multipliant par ${e}.`,
solution: `1. **Multiplication prioritaire** :\n$$\\frac{${c}}{${b}} \\times \\frac{${d}}{${e}} = \\frac{${c * d}}{${b * e}}$$\n2. **Mise au même dénominateur et soustraction** :\n$$C = \\frac{${a} \\times ${e}}{${b} \\times ${e}} - \\frac{${c * d}}{${b * e}} = \\frac{${a * e} - ${c * d}}{${den}} = \\frac{${num}}{${den}}${this.gcd(num, den) > 1 ? ` = ${this.formatFraction(num, den)}` : ''}$$`
};
} else if (subType === 'mult_prioritaire_add') {
let a, b, c, d, e, f, num, den;
do {
a = this.randInt(1, 7);
b = this.randChoice([2, 3, 4, 5, 6, 7]);
c = this.randInt(1, 5);
d = this.randChoice([2, 3, 4, 5, 6, 7]);
e = this.randInt(1, 5);
f = this.randChoice([2, 3, 4, 5, 6]);
num = a * (d * f) + (c * e) * b;
den = b * d * f;
} while (this.gcd(a, b) !== 1 || this.gcd(c, d) !== 1 || this.gcd(e, f) !== 1 || this.gcd(c, f) !== 1 || this.gcd(e, d) !== 1 || b === (d * f));
const [sN, sD] = this.simplifyFraction(num, den);
const formatOpt = (n, d) => {
const [sn, sd] = this.simplifyFraction(n, d);
if (sd === 1) return `$${sn}$`;
return `$\\frac{${sn}}{${sd}}$`;
};
const correctAns = formatOpt(sN, sD);
const [badAddN, badAddD] = this.simplifyFraction((a * d + c * b) * e, b * d * f);
const d1 = formatOpt(badAddN, badAddD);
const d2 = formatOpt(a + c * e, b + d * f);
const d3 = formatOpt(sD, sN);
const options = [correctAns];
const explanations = [
"Bravo ! La multiplication a bien été effectuée en premier."
];
const addOpt = (cand, exp) => {
if (cand && !options.includes(cand)) {
options.push(cand);
explanations.push(exp);
}
};
addOpt(d1, "Attention : la multiplication est prioritaire sur l'addition. Tu ne peux pas additionner en premier !");
addOpt(d2, "Attention : on ne peut pas additionner les dénominateurs entre eux.");
addOpt(d3, "Attention : tu as inversé le numérateur et le dénominateur.");
const backups = [
[formatOpt(sN + 1, sD), "Attention à une petite erreur de calcul."],
[formatOpt(sN, sD + 1), "Attention au dénominateur commun."],
[formatOpt(sN + 2, sD), "Attention aux calculs intermédiaires."]
];
for (const [cand, exp] of backups) {
if (options.length < 4) addOpt(cand, exp);
}
return {
chapterId: 'N1',
tier: 3,
title: "Priorité de la multiplication sur l'addition",
statement: `Calculer sous forme irréductible :\n$$H = \\frac{${a}}{${b}} + \\frac{${c}}{${d}} \\times \\frac{${e}}{${f}}$$`,
type: 'mcq',
options,
correctIndex: 0,
explanations,
hint1: `Multiplie d'abord $\\frac{${c}}{${d}} \\times \\frac{${e}}{${f}} = \\frac{${c * e}}{${d * f}}$.`,
hint2: `1. Produit : $\\frac{${c}}{${d}} \\times \\frac{${e}}{${f}} = \\frac{${c * e}}{${d * f}}$.\n2. Somme : mets $\\frac{${a}}{${b}}$ et $\\frac{${c * e}}{${d * f}}$ au même dénominateur (${den}).`,
solution: `1. **Multiplication prioritaire** :\n$$\\frac{${c}}{${d}} \\times \\frac{${e}}{${f}} = \\frac{${c * e}}{${d * f}}$$\n2. **Addition avec dénominateur commun** :\n$$H = \\frac{${a}}{${b}} + \\frac{${c * e}}{${d * f}} = ${((g) => `\\frac{${a * d * f / g}}{${den / g}} + \\frac{${c * e * b / g}}{${den / g}} = \\frac{${num / g}}{${den / g}}`)(this.gcd(b, d * f))}${this.gcd(num, den) > this.gcd(b, d * f) ? ` = ${this.formatFraction(num, den)}` : ''}$$`
};
} else {
let a, b, c, sumNum, sumDen, e, f, num, den;
do {
a = this.randInt(1, 6);
b = this.randChoice([2, 3, 4, 5, 6, 7, 8]);
c = this.randInt(1, 6);
sumNum = a + c;
sumDen = b;
e = this.randInt(2, 7);
f = this.randChoice([3, 4, 5, 6, 7, 8, 9]);
num = sumNum * e;
den = sumDen * f;
} while (this.gcd(a, b) !== 1 || this.gcd(c, b) !== 1 || this.gcd(e, f) !== 1 || this.gcd(sumNum, sumDen) === sumNum || sumNum % sumDen === 0);
const [pN, pD] = this.simplifyFraction(sumNum, sumDen);
const sumTex = pN !== sumNum ? ` = \\frac{${pN}}{${pD}}` : '';
const [sN, sD] = this.simplifyFraction(num, den);
const formatOpt = (n, d) => {
const [sn, sd] = this.simplifyFraction(n, d);
if (sd === 1) return `$${sn}$`;
return `$\\frac{${sn}}{${sd}}$`;
};
const correctAns = formatOpt(sN, sD);
const [badPriorN, badPriorD] = this.simplifyFraction(a * f + c * e, b * f);
const d1 = formatOpt(badPriorN, badPriorD);
const [badDenN, badDenD] = this.simplifyFraction(sumNum * e, 2 * b * f);
const d2 = formatOpt(badDenN, badDenD);
const d3 = formatOpt(sD, sN);
const options = [correctAns];
const explanations = [
"Bravo ! Les parenthèses sont prioritaires sur la multiplication."
];
const addOpt = (cand, exp) => {
if (cand && !options.includes(cand)) {
options.push(cand);
explanations.push(exp);
}
};
addOpt(d1, "Attention : les calculs entre parenthèses sont toujours prioritaires sur la multiplication !");
addOpt(d2, "Attention : quand on additionne des fractions de même dénominateur, on ne touche pas au dénominateur !");
addOpt(d3, "Attention : tu as inversé le numérateur et le dénominateur.");
const backups = [
[formatOpt(sN + 1, sD), "Attention à une petite erreur de calcul."],
[formatOpt(sN, sD + 1), "Attention au dénominateur."],
[formatOpt(sN + 2, sD), "Attention aux calculs."]
];
for (const [cand, exp] of backups) {
if (options.length < 4) addOpt(cand, exp);
}
return {
chapterId: 'N1',
tier: 3,
title: "Calcul avec parenthèses prioritaires",
statement: `Calculer et donner sous forme irréductible :\n$$K = \\left(\\frac{${a}}{${b}} + \\frac{${c}}{${b}}\\right) \\times \\frac{${e}}{${f}}$$`,
type: 'mcq',
options,
correctIndex: 0,
explanations,
hint1: `Calcule d'abord entre parenthèses, en simplifiant si possible : $\\frac{${a}}{${b}} + \\frac{${c}}{${b}} = \\frac{${sumNum}}{${sumDen}}${sumTex}$.`,
hint2: `1. Parenthèses prioritaires : $\\frac{${a}}{${b}} + \\frac{${c}}{${b}} = \\frac{${sumNum}}{${sumDen}}$.\n2. Multiplication : $\\frac{${sumNum}}{${sumDen}} \\times \\frac{${e}}{${f}} = \\frac{${num}}{${den}}$.`,
solution: `1. **Calcul prioritaire entre parenthèses** :\n$$\\frac{${a}}{${b}} + \\frac{${c}}{${b}} = \\frac{${sumNum}}{${sumDen}}${sumTex}$$\n2. **Multiplication et simplification** :\n$$K = \\frac{${pN}}{${pD}} \\times \\frac{${e}}{${f}} = \\frac{${pN * e}}{${pD * f}}${this.gcd(pN * e, pD * f) > 1 ? ` = ${this.formatFraction(num, den)}` : ''}$$`
};
}
} else {
let a, b, c, d, numN, numD;
do {
b = this.randChoice([2, 3, 4, 5, 6, 7]);
d = this.randChoice([2, 3, 4, 5, 6, 7, 8]);
a = this.randInt(1, b + 3);
c = this.randInt(1, d + 3);
numN = a * d - c * b;
numD = b * d;
} while (
b === d ||
this.gcd(a, b) !== 1 ||
this.gcd(c, d) !== 1 ||
a === b ||
c === d ||
numN <= 0
);
let e, f, g, h, denN, denD;
do {
f = this.randChoice([2, 3, 4, 5, 6, 7]);
h = this.randChoice([2, 3, 4, 5, 6, 7, 8]);
e = this.randInt(1, f + 3);
g = this.randInt(1, h + 3);
denN = e * h + g * f;
denD = f * h;
} while (
f === h ||
this.gcd(e, f) !== 1 ||
this.gcd(g, h) !== 1 ||
e === f ||
g === h ||
denN <= 0
);
const [sNumN, sNumD] = this.simplifyFraction(numN, numD);
const [sDenN, sDenD] = this.simplifyFraction(denN, denD);
const [sN, sD] = this.simplifyFraction(sNumN * sDenD, sNumD * sDenN);
const formatOpt = (n, d) => {
const [sn, sd] = this.simplifyFraction(n, d);
if (sd === 1) return `$${sn}$`;
return `$\\frac{${sn}}{${sd}}$`;
};
const correctAns = formatOpt(sN, sD);
const d1 = formatOpt(sNumN * sDenN, sNumD * sDenD);
const d2 = formatOpt(sD, sN);
const d3 = formatOpt(numN, denN);
const options = [correctAns];
const explanations = [
"Excellent ! Tu as calculé séparément le numérateur et le dénominateur avant de multiplier par l'inverse."
];
const addOpt = (cand, exp) => {
if (cand && !options.includes(cand)) {
options.push(cand);
explanations.push(exp);
}
};
addOpt(d1, "Attention : diviser par une fraction revient à multiplier par son inverse. Ne multiplie pas directement sans inverser !");
addOpt(d2, "Attention : tu as inversé le résultat final (confusion entre numérateur et dénominateur).");
addOpt(d3, "Attention : n'oublie pas de mettre au même dénominateur le numérateur et le dénominateur.");
const backups = [
[formatOpt(sN + 1, sD), "Attention à une petite erreur de calcul dans les numérateurs."],
[formatOpt(sN, sD + 1), "Attention au dénominateur commun."],
[formatOpt(sNumN + sDenN, sNumD + sDenD), "Attention, on ne peut pas additionner le haut et le bas en ligne."],
[formatOpt(sN + 2, sD), "Attention aux étapes de calcul."]
];
for (const [cand, exp] of backups) {
if (options.length < 4) {
addOpt(cand, exp);
}
}
const numStr = (numN !== sNumN || numD !== sNumD) ? ` = \\frac{${sNumN}}{${sNumD}}` : '';
const denStr = (denN !== sDenN || denD !== sDenD) ? ` = \\frac{${sDenN}}{${sDenD}}` : '';
return {
chapterId: 'N1',
tier: 4,
title: "Défi Seconde : Fraction à étages complexe",
statement: `Calculer et donner le résultat sous forme d'une fraction irréductible :\n$$G = \\frac{\\dfrac{${a}}{${b}} - \\dfrac{${c}}{${d}}}{\\dfrac{${e}}{${f}} + \\dfrac{${g}}{${h}}}$$`,
type: 'mcq',
options,
correctIndex: 0,
explanations,
hint1: "Calcule séparément l'expression du haut (numérateur) et l'expression du bas (dénominateur) en les mettant chacune au même dénominateur.",
hint2: `1. Haut : $\\frac{${a}}{${b}} - \\frac{${c}}{${d}} = \\frac{${a}\\times${d} - ${c}\\times${b}}{${numD}} = \\frac{${numN}}{${numD}}${numStr}$.\n2. Bas : $\\frac{${e}}{${f}} + \\frac{${g}}{${h}} = \\frac{${e}\\times${h} + ${g}\\times${f}}{${denD}} = \\frac{${denN}}{${denD}}${denStr}$.\n3. On multiplie ensuite le haut par l'inverse du bas.`,
solution: `1. **Calcul du numérateur (en haut)** :\n$$\\frac{${a}}{${b}} - \\frac{${c}}{${d}} = \\frac{${a} \\times ${d}}{${b} \\times ${d}} - \\frac{${c} \\times ${b}}{${d} \\times ${b}} = \\frac{${numN}}{${numD}}${numStr}$$\n2. **Calcul du dénominateur (en bas)** :\n$$\\frac{${e}}{${f}} + \\frac{${g}}{${h}} = \\frac{${e} \\times ${h}}{${f} \\times ${h}} + \\frac{${g} \\times ${f}}{${h} \\times ${f}} = \\frac{${denN}}{${denD}}${denStr}$$\n3. **Division par multiplication par l'inverse** :\n$$G = \\frac{${sNumN}}{${sNumD}} \\div \\frac{${sDenN}}{${sDenD}} = \\frac{${sNumN}}{${sNumD}} \\times \\frac{${sDenD}}{${sDenN}} = \\frac{${sNumN * sDenD}}{${sNumD * sDenN}} = ${this.formatFraction(sN, sD)}$$`
};
}
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const qa = (n, d) => G.fracAnswer(n, d);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const calculDe = () => `Voici le calcul ${de(nom())}.`;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_N1() {
const fausse = rnd(2, 4), s = pick([1, -1]);
let a, b, c, e, f;
do {
[b, f] = pick([[3, 2], [3, 4], [3, 5], [4, 3], [4, 5], [5, 2], [5, 3], [5, 4], [6, 5], [7, 2], [7, 3], [8, 3], [9, 2]]);
a = rnd(1, b + 2); c = rnd(1, b - 1); e = rnd(1, 7, [f]);
} while (G.gcd(a, b) > 1 || G.gcd(c, b) > 1 || G.gcd(e, f) > 1 || a + s * c < 1 || a + s * c * e < 1 || 4 * (a * f + s * c * e) === 3 * b * f);
const d = b * f, p = c * e, n = a * f, N = n + s * p, S = s > 0 ? '+' : '-', produit = `${fr(a, b)} ${S} ${fr(p, d)}`, commun = `${fr(n, d)} ${S} ${fr(p, d)}`;
const lignes = {
2: [`${fr(a + s * c, b)} \\times ${fr(e, f)}`, fr(`${a + s * c} \\times ${e}`, `${b} \\times ${f}`), fr((a + s * c) * e, d)],
3: [produit, `${fr(a, d)} ${S} ${fr(p, d)}`, fr(a + s * p, d)],
4: [produit, commun, fr(N, 2 * d)]
}[fausse];
return {
type: 'calcul', sujet: 'fractions et priorités', intro: calculDe(), fausse,
lignes: [`${fr(a, b)} ${S} ${fr(c, b)} \\times ${fr(e, f)}`, ...lignes].map((l, k) => `$${k ? '= ' : ''}${l}$`),
pourquoi: {
2: 'La multiplication est prioritaire, avec des fractions comme avec des entiers.',
3: `Le dénominateur $${b}$ a été multiplié par $${f}$, mais pas le numérateur. Or $${fr(a, b)} = ${fr(n, d)}$.`,
4: `Les deux fractions sont des parts de même taille : seuls les numérateurs ${s > 0 ? 's\'additionnent' : 'se soustraient'}, le dénominateur reste $${d}$.`
}[fausse],
correction: `$${produit} = ${commun} = ${fr(N, d)}${G.gcd(N, d) > 1 ? ` = ${G.formatFraction(N, d)}` : ''}$.`,
demande: 'Quel est le résultat juste ?\n\n*Écrire un entier ou une fraction irréductible, par exemple 3/4.*', reponse: qa(N, d),
indice: 'Compare chaque ligne à celle du dessus : quelle opération vient d\'être faite ?', indice2: 'Vérifie dans l\'ordre : la multiplication d\'abord, puis un même dénominateur, puis les numérateurs.'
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
const frac = G.atelier.frac;
const par = G.atelier.par;
const pl = G.atelier.pl;
const rep = G.atelier.rep;
const IRR = G.atelier.IRR;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const polygone = G.atelierFigures.polygone;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const irr = (n, d) => G.gcd(n, d) === 1;
const FAMILLE = ['tous les nombres', 'rationnels', 'décimaux', 'entiers relatifs', 'entiers naturels'];
const sansFin = (n, d) => { const k = d % 11 ? (d % 9 && d !== 3 ? 4 : 3) : 4, N = Math.abs(n); return `${n < 0 ? '-' : ''}${Math.floor(N / d)}{,}${String(Math.floor(N % d * 10 ** k / d)).padStart(k, '0')}\\ldots`; };
const nombre = (z) => {
const s = Math.random() < 0.35 ? -1 : 1, k = rnd(2, 11), m = rnd(3, 9);
if (z > 2) {
const v = z === 4 ? 1 : -1, x = pick([`\\sqrt{${(k + 1) ** 2}}`, `\\dfrac{${(k + 1) * m}}{${m}}`]);
return [`${v < 0 ? '-' : ''}${x}`, `$${v < 0 ? '-' : ''}${x} = ${v * (k + 1)}$`];
}
if (z === 2) {
const d = pick([2, 4, 5, 8, 20]), n = s * cherche(() => rnd(1, 2 * d + 3), (x) => irr(x, d)), g = Math.random() < 0.5 ? 1 : pick([3, 6, 7]);
if (Math.random() < 0.25) return [nb(s * (10 * k + m) / 10), `$${nb(s * (10 * k + m) / 10)} = ${s < 0 ? '-' : ''}\\dfrac{${10 * k + m}}{10}$`];
return [frac(n * g, d * g), `$${frac(n * g, d * g)} = ${g > 1 ? `${frac(n, d)} = ` : ''}${nb(n / d)}$`];
}
if (z === 1) {
if (Math.random() < 0.3) { const c = pick([1, 2, 4, 5, 7, 8]); return [`0{,}${c}${c}${c}\\ldots`, `$0{,}${c}${c}${c}\\ldots = \\dfrac{${c}}{9}$`]; }
const d = pick([3, 6, 9, 11, 15]), n = s * cherche(() => rnd(2, 2 * d), (x) => irr(x, d)), g = Math.random() < 0.7 ? 1 : 2;
return [frac(n * g, d * g), `$${frac(n * g, d * g)} = ${sansFin(n, d)}$`];
}
const n = pick([3, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 17]), x = pick([['\\pi', 'π'], ['2\\pi'], ['\\dfrac{\\pi}{3}'], n, n, n, n, -n]);
return typeof x === 'number' ? [`${x < 0 ? '-' : ''}\\sqrt{${n}}`, `$${n}$ n'est pas un carré parfait, donc $${x < 0 ? '-' : ''}\\sqrt{${n}}$ est irrationnel`]
: [x[0], x[1] ? '$\\pi$ est irrationnel' : `$${x[0]}$ est irrationnel, comme $\\pi$`];
};
const brut = (t) => t.replace(/\\dfrac\{([^}]*)\}\{([^}]*)\}/, '$1/$2').replace(/\\sqrt\{(\d+)\}/, '√$1').replace('{,}', ',').replace('\\ldots', '…').replace('\\pi', 'π').replace('-', '−');
const zones = (z, N) => {
const coins = (i) => { const x = 7 * i, y = 37 * i, X = 330 - x, Y = 213 - 7 * i; return [[x, y], [X, y], [X, Y], [x, Y], [x, y]]; };
const dedans = z < 4 ? coins(z + 1).reverse() : [];
return fig(`Cinq rectangles emboîtés, du plus grand au plus petit : ${FAMILLE.join(', ')}. La zone coloriée est dans le rectangle « ${FAMILLE[z]} »${z < 4 ? `, mais en dehors du rectangle « ${FAMILLE[z + 1]} »` : ''}. Un nombre est écrit dans la partie propre à chacun des autres rectangles : ${N.map((n, i) => (i === z ? '' : `${n} pour « ${FAMILLE[i]} »`)).filter(Boolean).join(', ')}.`,
polygone([...coins(z), ...dedans], { fond: C.orange, f: 0.38, w: 0 })
+ FAMILLE.map((nom, i) => polygone(coins(i).slice(0, 4), { w: 1.5 }) + T(7 * i + 11, 37 * i + 24, nom, { a: 'start' }) + (i === z ? T(312 - 7 * i, 37 * i + 25, '?', { t: 17, g: 800, a: 'end' }) : T(319 - 7 * i, 37 * i + 24, N[i], { a: 'end', t: 15 }))).join(''));
};
const nettes = (l, q) => {
const vues = {}, liste = (f) => [...new Set([].concat(f.a))];
l.forEach((f) => liste(f).forEach((a) => { vues[a] = (vues[a] || 0) + 1; }));
return l.map((f) => ({ a: liste(f).filter((a) => a && vues[a] < 2 && a !== q.answer), m: f.m })).filter((f) => f.a.length);
};
const erreurs = (q, o) => {
const S = q.statement, F = o.fractions(S), [[a, b] = [], [c, d] = [], [e, f] = []] = F, x = (n, m) => o.fraction(n, m), moins = /\}\s*-\s*\\d?frac/.test(S) ? -1 : 1;
const SEPARES = 'Tu as calculé séparément les numérateurs et les dénominateurs. Le dénominateur donne la taille des parts : cherche d\'abord un dénominateur commun.';
const SIGNES = 'Compte les facteurs négatifs : s\'il y en a un nombre pair, le produit est positif ; sinon, il est négatif.';
switch (q.title) {
case 'Nature d\'un nombre': {
const t = S.match(/nombre \$(.*?)\$/)[1], [, r] = t.match(/sqrt\{(\d+)\}/) || [], moinsUn = t[0] === '-', div = `$${Math.abs(a)} \\div ${b}$`, entier = r ? Number.isInteger(Math.sqrt(r)) : a % b === 0;
const carre = r ? `Y a-t-il un entier dont le carré est $${r}$ ? Si oui, cette racine carrée se simplifie.` : 'On ne peut pas simplifier $\\pi$. Peut-on l\'écrire comme un quotient de deux entiers ?', simple = b ? `Effectue d'abord la division ${div} : tombe-t-elle juste ?` : carre;
return [
{ a: 'un entier naturel', m: moinsUn ? 'Un entier naturel n\'est jamais négatif. Regarde le signe devant ce nombre.' : simple },
{ a: 'un entier relatif négatif', m: moinsUn ? simple : 'Ce nombre est positif : il n\'y a pas de signe $-$ devant lui. Simplifie d\'abord son écriture.' },
{ a: 'un nombre décimal non entier', m: entier ? simple : b ? `Pose la division ${div} : s'arrête-t-elle ? L'écriture à virgule d'un nombre décimal s'arrête.` : 'La calculatrice affiche un arrondi. L\'écriture à virgule de ce nombre ne s\'arrête pas.' },
{ a: 'un nombre rationnel non décimal', m: entier ? simple : b ? `Pose la division ${div} jusqu'au bout. Un quotient n'est « non décimal » que si elle ne s'arrête jamais.` : 'Un nombre rationnel s\'écrit comme un quotient de deux entiers. Peut-on trouver ces deux entiers ici ?' },
{ a: 'un nombre non rationnel', m: b ? 'Un quotient de deux entiers est toujours un nombre rationnel, même si son écriture à virgule ne s\'arrête pas.' : carre }
];
}
case 'Rendre une fraction irréductible': case 'Fraction irréductible grâce aux facteurs premiers': {
const g = o.pgcd(a, b);
return [
{ a: String(g), m: 'C\'est le nombre par lequel on peut diviser en haut et en bas. Il reste à écrire la fraction obtenue.' },
{ a: [x(a / g, b), x(a, b / g)], m: 'As-tu divisé seulement en haut, ou seulement en bas ? La fraction change alors de valeur : on divise les deux par le même nombre.' }
];
}
case 'Somme algébrique de nombres relatifs': {
const termes = [...S.match(/A = (.*?)\$\$/)[1].matchAll(/(^|[+-] )\(?(-?\d+)\)?/g)].map((m) => [m[1][0] === '-' ? -1 : 1, +m[2]]), som = (g) => String(termes.reduce((t, [s, v], i) => t + g(s, v, i), 0)), moinsMoins = som((s, v) => (s < 0 && v < 0 ? v : s * v)), plusMoins = som((s, v, i) => (i && s > 0 && v < 0 ? -v : s * v)), abs = som((s, v) => Math.abs(v));
return [
{ a: moinsMoins, m: 'Soustraire un nombre négatif, c\'est ajouter son opposé : les deux signes $-$ qui se suivent deviennent un $+$.' },
{ a: plusMoins, m: 'Ajouter un nombre négatif, c\'est soustraire son opposé : le signe $+$ suivi d\'un signe $-$ devient un $-$.' },
{ a: abs === plusMoins ? '' : abs, m: 'Tu as ajouté tous les nombres sans tenir compte des signes. Regroupe les positifs d\'un côté, les négatifs de l\'autre.' }
];
}
case 'Produit de nombres relatifs (règle des signes)': {
const N = o.nombres(S);
return [{ a: String(-N.reduce((s, v) => s * v, 1)), m: SIGNES }, { a: String(N.reduce((s, v) => s + v, 0)), m: 'Tu as additionné les facteurs. Ici, toutes les opérations sont des multiplications.' }];
}
case 'Produit d\'un entier par une fraction': {
const [k] = o.nombres(S);
return [
{ a: x(a, b * k), m: `Tu as multiplié le dénominateur par $${k}$. L'entier $${k}$ s'écrit $\\frac{${k}}{1}$ : il multiplie le numérateur.` },
{ a: [`${k * a}/${k * b}`, x(a, b)], m: `As-tu multiplié en haut et en bas par $${k}$ ? La fraction garde alors sa valeur. Seul le numérateur est multiplié.` },
{ a: x(k * b + a, b), m: `Tu as additionné $${k}$ et la fraction. Ici, le signe est $\\times$.` }
];
}
case 'Multiplication de fractions simples': case 'Multiplication de fractions et simplification':
return [
{ a: x(a * d, b * c), m: 'Tu as multiplié « en croix » : c\'est la règle de la division. Dans un produit, on multiplie les numérateurs entre eux et les dénominateurs entre eux.' },
{ a: x(a * d + b * c, b * d), m: 'Tu as additionné les deux fractions. Ici, le signe est $\\times$ : pas besoin de dénominateur commun.' },
{ a: x(a + c, b + d), m: 'Tu as additionné en haut et en bas. Dans un produit de fractions, tout se multiplie.' }
];
case 'Addition de fractions (même dénominateur)': case 'Addition de fractions de même dénominateur': case 'Soustraction de fractions (même dénominateur)':
return [
{ a: x(a + moins * c, b + d), m: 'Tu as additionné les dénominateurs. Ce sont des parts de même taille : le dénominateur ne change pas.' },
{ a: x(a - moins * c, b), m: `Relis le signe entre les deux fractions : tu as ${moins > 0 ? 'soustrait' : 'additionné'} les numérateurs.` },
{ a: String(a + moins * c), m: 'Le calcul sur les numérateurs est bon, mais il manque le dénominateur : il donne la taille des parts.' },
{ a: [x(a * c, b), x(a * c, b * d)], m: 'Tu as multiplié les numérateurs. Regarde le signe entre les deux fractions.' }
];
case 'Addition avec dénominateurs multiples': case 'Somme de fractions de dénominateurs différents': case 'Addition avec dénominateurs différents': case 'Soustraction avec dénominateurs multiples':
if (a + moins * c === 0) return [{ a: '0', m: 'Le même numérateur ne suffit pas pour que deux fractions soient égales : ici, les parts n\'ont pas la même taille.' }];
return [
{ a: [x(a + moins * c, b + d), x(a + moins * c, b - d)], m: SEPARES },
{ a: [x(a + moins * c, b * d / o.pgcd(b, d)), x(a + moins * c, b * d)], m: 'Tu as changé les dénominateurs, mais pas les numérateurs. On multiplie en haut **et** en bas par le même nombre.' },
{ a: x(a * d - moins * c * b, b * d), m: 'Relis le signe entre les deux fractions : tu as fait l\'autre opération.' },
...(a < 0 ? [{ a: x(moins * c * b - a * d, b * d), m: 'As-tu oublié le signe $-$ placé devant la première fraction ?' }] : []),
{ a: x(a * c, b * d), m: 'Tu as multiplié les deux fractions. Regarde le signe : il faut d\'abord un dénominateur commun.' }
];
case 'Division de fractions (Multiplication par l\'inverse)':
return [
{ a: x(a * c, b * d), m: 'Tu as multiplié sans inverser la deuxième fraction. Diviser par une fraction, c\'est multiplier par son inverse.' },
{ a: x(b * c, a * d), m: 'Tu as inversé la première fraction. C\'est la deuxième, celle par laquelle on divise, que l\'on inverse.' },
{ a: x(b * d, a * c), m: 'Tu as inversé les deux fractions. On garde la première et on inverse seulement la deuxième.' }
];
case 'Division d\'une fraction par un entier': {
const k = o.nombres(S).pop();
return [
{ a: x(a * k, b), m: `Tu as multiplié par $${k}$. Diviser par $${k}$, c'est multiplier par $\\frac{1}{${k}}$ : le résultat doit être plus petit.` },
{ a: x(b * k, a), m: 'Tu as inversé la fraction au lieu de l\'entier. On garde le premier nombre et on inverse le deuxième.' },
{ a: x(b, a * k), m: 'Tu as inversé tout le quotient. On garde la fraction et on inverse seulement l\'entier.' }
];
}
case 'Écriture décimale d\'une fraction':
return [
{ a: `${a},${b}`, m: `Le trait de fraction est une division, pas une virgule : calcule $${a} \\div ${b}$.` },
{ a: [2, 3, 4].map((k) => o.decimal(b / a, k)), m: `Tu as divisé le dénominateur par le numérateur. Le trait de fraction se lit de haut en bas : $${a} \\div ${b}$.` }
];
case 'Priorités opératoires avec des relatifs': {
const [m, n, r, t] = o.nombres(S), forme = /B = \(/.test(S) ? 1 : /\\div/.test(S) ? 2 : 0;
return [
[{ a: String((m - n) * (r - t)), m: 'Tu as commencé par la soustraction de gauche. Après la parenthèse, la multiplication passe avant.' }, { a: String(m - n * r - t), m: `Le nombre $${n}$ multiplie **toute** la parenthèse. Calcule d'abord la parenthèse.` }, { a: String(m + n * (r - t)), m: r < t ? 'Le produit est bon, sauf peut-être son signe : soustraire un nombre négatif, c\'est ajouter son opposé.' : 'Tu as ajouté le produit. Relis le signe placé devant lui : il faut le soustraire.' }],
[{ a: String(m + n * r - t), m: `Le nombre $${r}$ multiplie **toute** la parenthèse, pas seulement son deuxième nombre.` }, { a: String((m + n) * (r - t)), m: 'Tu as fait la soustraction avant la multiplication. Après la parenthèse, la multiplication passe en premier.' }, { a: String((m + n) * r + t), m: 'Vérifie la dernière étape : soustraire un nombre, c\'est ajouter son opposé.' }],
[{ a: o.decimal((m * n - r) / t, 3), m: 'Tu as calculé de gauche à droite. La multiplication et la division se font toutes les deux avant la soustraction.' }, { a: String(m * n + r / t), m: 'Le produit et le quotient sont bons, sauf peut-être le signe du quotient. Vérifie aussi la soustraction.' }]
][forme];
}
case 'Corriger l\'erreur : fractions et priorités': {
const fin = [...S.matchAll(/\*\*Ligne \d\*\* : \$(.*?)\$/g)].pop()[1], [y] = o.fractions(fin);
return [
{ a: y ? x(...y) : o.nombres(fin).pop() + '', m: 'C\'est le résultat du travail proposé, et il contient une erreur. Refais le calcul depuis la ligne 1.' },
...(/Ligne 1\*\* : \$\\dfrac\{\d+\}\{\d+\} [+-] \\dfrac\{\d+\}\{\d+\} \\times/.test(S) ? [{ a: x(c * e, d * f), m: 'C\'est seulement le produit des deux dernières fractions. Le calcul n\'est pas fini.' }] : [])
];
}
case 'Trouver l\'erreur : fractions et priorités':
return Array.from(S.matchAll(/Ligne (\d)\*\*/g), (l) => +l[1]).filter((i) => i !== +q.answer).map((i) => ({ a: String(i), m: i === 1 ? 'La ligne 1 recopie le calcul à faire. Compare ensuite chaque ligne à celle du dessus.' : i < +q.answer ? `La ligne ${i} est égale à la ligne ${i - 1}. Continue à comparer chaque ligne à celle du dessus.` : 'On cherche la **première** ligne fausse. Vérifie aussi les lignes placées au-dessus de celle-ci.' }));
case 'Calcul avec parenthèses prioritaires':
return [
{ a: x(a * d * f + c * e * b, b * d * f), m: 'Tu as multiplié seulement la deuxième fraction. On calcule d\'abord la parenthèse, puis on multiplie tout le résultat.' },
{ a: x((a + c) * e, (b + d) * f), m: 'Dans la parenthèse, tu as aussi additionné les dénominateurs. Des parts de même taille : le dénominateur ne change pas.' },
{ a: x(a * d + c * b, b * d), m: 'C\'est la valeur de la parenthèse. Il reste à la multiplier par la dernière fraction.' }
];
case 'Expression type Brevet avec priorités': case 'Priorité de la multiplication sur l\'addition':
return [
{ a: x((a * d + moins * c * b) * e, b * d * f), m: `Tu as calculé de gauche à droite. La multiplication passe avant ${moins > 0 ? 'l\'addition' : 'la soustraction'}.` },
{ a: x(c * e, d * f), m: 'C\'est seulement le produit des deux dernières fractions. Le calcul n\'est pas fini.' },
{ a: [x(a + moins * c * e, b + d * f), x(a + moins * c * e, d * f - b)], m: `Le produit est fait. Ensuite, ${SEPARES[0].toLowerCase()}${SEPARES.slice(1)}` }
];
case 'Priorités opératoires complexes (Brevet)':
return [
{ a: x((a * d - c * b) * f, b * d * e), m: 'Tu as commencé par la soustraction. La division passe avant.' },
{ a: x(a * d * f - c * e * b, b * d * f), m: 'Tu as multiplié sans inverser. Diviser par une fraction, c\'est multiplier par son inverse.' }
];
case 'Problème : fraction d\'une fraction': {
const deux = x((b - a) * c, b * d), fin = x((b - a) * (d - c), b * d), B = q.answer === deux;
return [
{ a: x(a * c, b * d), m: 'Tu as pris une fraction de la première part. « Du reste » : c\'est une fraction de ce qui n\'est pas encore attribué.' },
B ? { a: x(c, d), m: 'Cette fraction est celle **du reste**, pas celle du tout. Que reste-t-il après la première part ?' } : { a: x(b * d - a * d - c * b, b * d), m: 'Tu as retiré la deuxième fraction du tout. Or c\'est une fraction du reste seulement.' },
{ a: B ? fin : deux, m: B ? 'C\'est ce qui reste à la fin, après les deux premières parts. Relis la question.' : 'C\'est la deuxième part. La question porte sur ce qui reste ensuite.' },
{ a: x(b - a, b), m: 'C\'est ce qui reste après la première part. Il faut encore tenir compte de la deuxième.' }
];
}
case 'Produit de fractions relatives': {
const [n, m] = F.reduce(([n, m], [u, v]) => [n * u, m * v], [1, 1]);
return [{ a: x(-n, m), m: SIGNES }, ...(F.length > 2 ? [{ a: x(a * c, b * d), m: 'Tu n\'as multiplié que les deux premières fractions. Il en reste une.' }] : [])];
}
case 'Quotient de fractions avec priorités': {
const n = a * d - c * b, m = b * d;
return [
{ a: x(-n * f, m * e), m: 'Vérifie le signe : un quotient est négatif quand les deux nombres sont de signes contraires, positif sinon.' },
{ a: x(n * e, m * f), m: 'Tu as multiplié sans inverser. Diviser par une fraction, c\'est multiplier par son inverse.' },
{ a: x(m * e, n * f), m: 'Tu as inversé la parenthèse. C\'est la fraction par laquelle on divise qu\'il faut inverser.' },
{ a: x(a * d * e - c * f * b, b * d * e), m: 'Tu as divisé seulement la deuxième fraction. On calcule d\'abord toute la parenthèse.' }
];
}
case 'Vrai ou faux argumenté : nature d\'une somme':
return [{ a: q.answer === 'vrai' ? 'faux' : 'vrai', m: `Additionne les deux fractions, puis simplifie. ${/entier/.test(S) ? 'Que devient alors le dénominateur ?' : 'Quels facteurs premiers reste-t-il au dénominateur ?'}` }];
case 'Problème de partage (type DNB)':
return [
{ a: x(a * d + c * b, b * d), m: 'C\'est la part de ceux qui ont voté pour A ou pour B. La question porte sur les autres.' },
{ a: [x(a + c, b + d), x(b + d - a - c, b + d)], m: SEPARES }
];
case 'Défi : fraction à étages': {
const [p, , n, , r] = o.nombres(S), k = n * r + 1;
return [
{ a: x(r, k), m: `C'est la valeur de la grande fraction seule. Il reste à lui ajouter $${p}$.` },
{ a: [x((p + n) * r + 1, r), x((p + r) * n + 1, n), x(p * n * r + r + n, n * r)], m: 'Calcule d\'abord **tout** le dénominateur de la grande fraction, pour n\'avoir qu\'un seul nombre. C\'est lui que l\'on inverse ensuite.' }
];
}
case 'Défi : milieu de deux nombres': {
const n = a * d + c * b, l = c * b - a * d, m = b * d;
return [
{ a: x(n, m), m: 'C\'est la somme des deux abscisses. Le milieu est leur moyenne : une étape manque.' },
{ a: [x(l, 2 * m), x(-l, 2 * m)], m: 'C\'est la moitié de l\'écart entre les deux abscisses : une distance. Pour le milieu, on part de leur somme.' },
{ a: [x(l, m), x(-l, m)], m: 'C\'est l\'écart entre les deux abscisses : une distance, pas la position du milieu.' },
{ a: x(2 * n, m), m: 'Tu as multiplié la somme par $2$. Une moyenne de deux nombres, c\'est leur somme divisée par $2$.' }
];
}
case 'Défi Seconde : Fraction à étages complexe': {
const [g, h] = F[3], n = a * d - c * b, m = e * h + g * f;
return [
{ a: x(n * m, b * d * f * h), m: 'Tu as multiplié le haut par le bas. Le grand trait de fraction est une division : on multiplie par l\'inverse du bas.' },
{ a: x(n, b * d), m: 'C\'est la valeur du haut. Il reste à la diviser par celle du bas.' },
{ a: x(m, f * h), m: 'C\'est la valeur du bas. Il faut diviser celle du haut par celle-ci.' }
];
}
case 'Problème type brevet : niveau d\'une cuve': {
const [C0] = o.nombres(S), v = (z) => o.decimal(C0 * z, 2), p = a / b, r = c / d, u = e / f;
return [
{ a: v(p - r + u), m: `Tu as retiré $\\frac{${c}}{${d}}$ **de la capacité**. On utilise une fraction de l'eau contenue dans la cuve.` },
{ a: v(p * (1 - r)), m: 'C\'est ce qui reste après l\'arrosage. Il manque l\'averse.' },
{ a: v(p * r + u), m: 'Tu as gardé l\'eau qui sert à arroser. C\'est l\'autre partie qui reste dans la cuve.' },
{ a: v(p * (1 - r) * (1 + u)), m: 'L\'averse ajoute une fraction **de la capacité**, et non de l\'eau qui reste.' },
{ a: v(p + u), m: 'As-tu oublié l\'eau utilisée pour arroser ? Il faut la retirer.' }
];
}
case 'Trouver le facteur manquant':
return [
{ a: x(a * c, b * d), m: 'Tu as multiplié les deux fractions. Ici, $x$ est déjà multiplié par la première : on le retrouve par une division.' },
{ a: x(-c * b, d * a), m: 'Vérifie le signe : que donne le produit de la première fraction par ta réponse ?' },
{ a: x(c * b - a * d, d * b), m: 'Tu as soustrait. Ici, $x$ est multiplié par la première fraction : on le retrouve par une division.' }
];
case 'Trouver le terme manquant':
return [
{ a: x(c * b + a * d, b * d), m: 'Tu as ajouté les deux fractions. La première est déjà dans la somme : on la retire du résultat.' },
{ a: x(a * d - c * b, b * d), m: 'Tu as soustrait dans l\'autre sens. Ajoute ta réponse à la première fraction : que trouves-tu ?' },
{ a: [x(c - a, d - b), x(c - a, d + b)], m: SEPARES }
];
case 'Défi : Fractions d\'un reste': {
const k = o.nombres(S).pop(), v = (n, m) => o.decimal(k * n / m, 2);
return [
{ a: v(b * d, b * d - a * d - c * b), m: 'Tu as retiré la deuxième fraction du trajet entier. Or c\'est une fraction de ce qui reste après le premier jour.' },
{ a: v(d, d - c), m: 'C\'est la distance qui restait après le premier jour. Il faut encore remonter au trajet entier.' },
{ a: v((b - a) * (d - c), b * d), m: 'Tu as pris une fraction de la distance restante. Or cette distance n\'est qu\'une partie du trajet, qui est donc plus long.' }
];
}
default: return [];
}
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_N1(q, o) { return q.fautes && /^Vrai ou faux argumenté : nature/.test(q.title) ? [] : nettes(erreurs(q, o), q); },
familles_N1() {
return {
1: [
() => {
const z = rnd(0, 4), [N, E] = cherche(() => [0, 1].map(() => [0, 1, 2, 3, 4].map(nombre)), ([A, B]) => A.every((x, i) => x[0] !== B[i][0]));
const M = N.map(([, e], i) => [`${e}. Il n'entre dans aucun des quatre rectangles intérieurs.`, `${e} : l'écriture à virgule ne s'arrête pas. Il entre dans « rationnels », pas dans « décimaux ».`,
`${e} : l'écriture à virgule s'arrête. Il entre dans « décimaux », pas dans « entiers relatifs ».`, `${e} : cet entier est négatif. Il entre dans « entiers relatifs », pas dans « entiers naturels ».`, `${e} : c'est un entier naturel. Il va dans le plus petit rectangle.`][i]);
return qcm({
title: 'Un nombre pour la zone coloriée', skill: 'Trouver la plus petite famille d\'un nombre',
statement: `Chaque rectangle représente une famille de nombres. Quatre nombres sont déjà placés.${zones(z, E.map((x) => brut(x[0])))}Quel nombre peut aller dans la zone coloriée ?`,
bon: `$${N[z][0]}$`, faux: melange([0, 1, 2, 3, 4].filter((i) => i !== z)).map((i) => [`$${N[i][0]}$`, M[i]]),
hint1: 'Lis le nom du rectangle colorié, puis celui du rectangle juste à l\'intérieur, s\'il y en a un.',
hint2: z < 4 ? `Le nombre cherché entre dans « ${FAMILLE[z]} », mais pas dans « ${FAMILLE[z + 1]} ». Simplifie chaque écriture.` : 'Le nombre cherché est un entier naturel. Simplifie chaque écriture.',
solution: `${z < 4 ? `La zone coloriée est dans « ${FAMILLE[z]} », mais en dehors de « ${FAMILLE[z + 1]} ».` : 'La zone coloriée est celle des entiers naturels.'}\n\n${M[z]}\n\nLe nombre qui convient est donc $${N[z][0]}$${/ldots/.test(N[z][0]) ? '' : '.'}`
});
},
() => {
const c = pick([1, 2, 4, 5, 7, 8]), pris = new Set();
const un = (z) => { const [t, e] = cherche(() => nombre(z), ([x]) => !pris.has(x)); pris.add(t); return { t: `$${t}$`, v: z > 1, p: z > 2 ? `${e} : un entier est aussi un nombre décimal.` : z === 2 ? `${e} : l'écriture à virgule s'arrête.` : z ? `${e} : l'écriture à virgule ne s'arrête pas.` : `${e} : son écriture à virgule ne s'arrête pas.` }; };
const s3 = { t: `$0{,}${c}${c}${c}$`, v: true, p: `$0{,}${c}${c}${c} = \\dfrac{${c}${c}${c}}{1\\,000}$ : l'écriture s'arrête après trois chiffres.` };
const sf = { t: `$0{,}${c}${c}${c}\\ldots$`, v: false, p: `Les points de suspension disent que les $${c}$ continuent sans fin : l'écriture ne s'arrête pas.` };
pris.add(`0{,}${c}${c}${c}\\ldots`);
const V = tire([un(pick([3, 4])), un(2), un(2), s3], rnd(1, 3)), F = melange([un(1), un(0), un(1), sf]);
return multi({
titre: 'Décimal, ou pas ?', competence: 'Reconnaître un nombre décimal, quelle que soit son écriture',
sujet: 'Des points de suspension veulent dire que les chiffres continuent sans fin.', question: 'Quels nombres sont des nombres décimaux ?',
propositions: [...V, ...F.slice(0, 5 - V.length)],
indice: 'Simplifie d\'abord. L\'écriture à virgule s\'arrête-t-elle ?', indice2: 'Une fraction irréductible est un nombre décimal si son dénominateur n\'a que des facteurs $2$ et $5$. Un entier est aussi un nombre décimal.'
});
},
() => {
const pres = () => { const d = rnd(11, 29), k = rnd(0, 4), s = k ? pick([-1, 1]) : 1; return { k, d, n: k * d + s, f: frac(k * d + s, d) }; };
const trois = Math.random() < 0.5, S = trois ? [1, 1, -1] : pick([[1, 1], [1, 1], [1, -1]]), somme = (P, g) => P.reduce((t, p, i) => t + S[i] * g(p), 0);
const P = cherche(() => S.map(pres), (l) => new Set(l.map((p) => p.d)).size === l.length && somme(l, (p) => p.k) > 0 && l.some((p) => p.k > 1) && l.filter((p) => !p.k).length < 2 && [l.reduce((t, p) => t + p.k, 0), somme(l, (p) => p.n), somme(l, (p) => p.d)].every((x, i, X) => i ? x !== somme(l, (p) => p.k) && x !== X[0] : true));
const r = somme(P, (p) => p.k), A = P.map((p, i) => `${i ? (S[i] < 0 ? '- ' : '+ ') : ''}${p.f}`).join(' '), z = P.find((p) => !p.k), g = P.find((p) => p.k > 1);
const pas = (p) => `$${p.f}$ est proche de $${p.k}$${p.k > 1 ? `, car $${p.k} \\times ${p.d} = ${p.k * p.d}$` : p.k ? `, car $${p.n}$ et $${p.d}$ sont presque égaux` : ` : une seule part sur $${p.d}$`}`;
return exo({
title: 'Prévoir un résultat sans poser le calcul', skill: 'Prévoir l\'ordre de grandeur d\'un résultat',
statement: `Sans poser le calcul, trouver l'entier le plus proche de $A$.\n\n$$A = ${A}$$`, answer: String(r),
hint1: 'Compare chaque numérateur à son dénominateur : de quel entier la fraction est-elle proche ?', hint2: `Par exemple, ${pas(g)}.`,
solution: `On remplace chaque fraction par l'entier le plus proche :\n\n${P.map((p) => `• ${pas(p)}${p === P[P.length - 1] ? '.' : ' ;'}`).join('\n')}\n\nDonc $A$ est proche de $${P.filter((p) => p.k).length > 1 ? `${P.map((p, i) => (p.k ? `${S[i] < 0 ? '-' : '+'} ${p.k}` : '')).filter(Boolean).join(' ').replace('+ ', '').trim()} = ` : ''}${r}$. La calculatrice donne $A \\approx ${nb(Math.round(1000 * somme(P, (p) => p.n / p.d)) / 1000)}$.`,
fautes: [
{ a: String(somme(P, (p) => p.n)), m: 'Tu as calculé seulement avec les numérateurs. Seul, un numérateur ne dit pas la valeur d\'une fraction : compare-le à son dénominateur.' },
{ a: String(somme(P, (p) => p.d)), m: 'Tu as calculé seulement avec les dénominateurs. Un grand dénominateur veut dire de petites parts, pas un grand nombre.' },
...(z ? [{ a: String(r + S[P.indexOf(z)]), m: `As-tu remplacé $${z.f}$ par $1$ ? Une seule part sur $${z.d}$, c'est presque rien.` }] : []),
...(S.includes(-1) && P[P.length - 1].k ? [{ a: String(P.reduce((t, p) => t + p.k, 0)), m: 'Tu as tout additionné. Relis les signes : la dernière fraction est soustraite.' }] : [])
]
});
}
],
2: [
() => {
const arr = (x, k) => Math.round(x * 10 ** k) / 10 ** k, vus = new Set();
const quotient = (D) => cherche(() => { const d = pick(D); return [rnd(1, 2 * d), d]; }, ([n, d]) => irr(n, d) && !vus.has(n / d) && vus.add(n / d));
const juste = () => { const [n, d] = quotient([4, 8, 16, 20, 25, 40]), x = nb(n / d); return { t: `$${frac(n, d)} = ${x}$`, v: true, p: `$${d} \\times ${x} = ${n}$ : l'égalité est exacte.` }; };
const suite = () => {
const v = Math.random() < 0.6, [n, d] = v ? quotient([3, 6, 9, 11, 15]) : cherche(() => quotient([6, 11]), ([a, b]) => b === 6 || a * 9 % 11 !== a * 90 % 11), x = sansFin(n, d), [, e, a, b] = x.match(/(\d+)\{,\}(\d)(\d)/);
return { t: `$${frac(n, d)} = ${v ? x : `${e}{,}${d === 6 ? a + b + a + b : a + b + b + b}\\ldots`}$`, v, p: v ? `La division de $${n}$ par $${d}$ ne s'arrête jamais : les points de suspension le disent.` : `La division donne $${x}$ : ce ne sont pas les mêmes chiffres qui se répètent.` };
};
const racine = () => { const x = pick([0.3, 0.4, 0.6, 0.7, 0.9, 1.1, 1.2, 1.3, 1.5, 2.5]); return { t: `$\\sqrt{${nb(arr(x * x, 2))}} = ${nb(x)}$`, v: true, p: `$${nb(x)} \\times ${nb(x)} = ${nb(arr(x * x, 2))}$ : l'égalité est exacte.` }; };
const arrondi = () => { const [n, d] = quotient([3, 6, 7, 9, 11, 12, 13]), x = arr(n / d, pick([2, 3])); return { t: `$${frac(n, d)} = ${nb(x)}$`, v: false, p: `$${d} \\times ${nb(x)} = ${nb(arr(d * x, 4))}$, et non $${n}$ : c'est un arrondi.` }; };
const irrationnel = () => { const [n, x] = cherche(() => { const n = rnd(3, 30); return [n, arr(Math.sqrt(n), 2)]; }, ([n, x]) => arr(x * x, 6) !== n && !Number.isInteger(x * 10)); return { t: `$\\sqrt{${n}} = ${nb(x)}$`, v: false, p: `$${nb(x)} \\times ${nb(x)} = ${nb(arr(x * x, 4))}$, et non $${n}$ : c'est un arrondi.` }; };
const pi = () => ({ t: `$\\pi = ${pick(['3{,}14', '3{,}1416', '\\dfrac{22}{7}'])}$`, v: false, p: '$\\pi$ est irrationnel : il n\'est égal à aucun quotient d\'entiers, donc à aucun décimal.' });
const v = rnd(1, 2);
return multi({
titre: 'Égal, ou seulement proche ?', competence: 'Distinguer une égalité d\'un arrondi',
sujet: 'Le signe $=$ veut dire « est exactement égal à ». Des points de suspension veulent dire que les chiffres continuent sans fin.', question: 'Quelles égalités sont justes ?',
propositions: [...tire([juste, racine], v), suite, ...tire([arrondi, arrondi, irrationnel, pi], 4 - v)].map((f) => f()),
indice: 'Contrôle chaque égalité par une multiplication : $\\dfrac{a}{b} = c$ veut dire que $b \\times c = a$, et $\\sqrt{a} = c$ que $c \\times c = a$.', indice2: 'Une calculatrice arrondit : un nombre qui s\'affiche n\'est pas toujours le nombre exact.'
});
},
() => {
const [debut, gr, un, de, [a, b], ...Q] = pick([
['Un ruban mesure # m.', 'longueur', 'm', 'du ruban', pick([[[9, 4], [3, 8]], [[8, 3], [2, 3]], [[9, 5], [3, 10]]]), 'On coud au bout un morceau de # m. Quelle longueur obtient-on ?', 'On en coupe un morceau de # m. Quelle longueur reste-t-il ?', 'On en coupe les #. Quelle est la longueur de ce morceau ?', 'On le coupe en morceaux de # m. Combien de morceaux obtient-on ?'],
['Un sac contient # kg de farine.', 'masse', 'kg', 'de la farine', pick([[[9, 10], [3, 20]], [[3, 2], [3, 10]], [[6, 5], [3, 20]]]), 'On y verse encore # kg. Quelle masse de farine contient-il alors ?', 'On en prend # kg. Quelle masse de farine reste-t-il ?', 'On en prend les #. Quelle masse de farine a-t-on prise ?', 'Un gâteau en demande # kg. Combien de gâteaux peut-on faire ?'],
['Un entraînement dure # h.', 'durée', 'h', 'de l\'entraînement', pick([[[3, 2], [3, 10]], [[7, 4], [7, 20]], [[9, 5], [3, 10]]]), 'On le prolonge de # h. Combien de temps dure-t-il alors ?', 'Il a commencé il y a # h. Combien de temps reste-t-il ?', 'On en passe les # à courir. Combien de temps court-on ?', 'On le partage en séances de # h. Combien de séances fait-on ?'],
['Un sentier mesure # km.', 'distance', 'km', 'du sentier', pick([[[9, 2], [3, 4]], [[21, 5], [3, 5]], [[16, 3], [2, 3]]]), 'On le parcourt, puis on marche encore # km. Quelle distance a-t-on faite ?', 'On a déjà marché # km. Quelle distance reste-t-il ?', 'On en a parcouru les #. Quelle distance a-t-on faite ?', 'On le partage en étapes de # km. Combien d\'étapes fait-on ?'],
['Un bidon contient # L de peinture.', 'quantité', 'L', 'de la peinture', pick([[[15, 4], [3, 4]], [[5, 2], [5, 8]], [[9, 2], [3, 4]]]), 'On y ajoute # L. Quelle quantité de peinture contient-il alors ?', 'On en utilise # L. Quelle quantité de peinture reste-t-il ?', 'On en utilise les #. Quelle quantité de peinture a-t-on utilisée ?', 'On remplit des pots de # L. Combien de pots remplit-on ?']
]);
const k = rnd(0, 3), A = frac(...a), B = frac(...b), calcul = [`${A} + ${B}`, `${A} - ${B}`, `${B} \\times ${A}`, `${A} \\div ${B}`], choix = Q.map((t) => t.replace('#', `$${B}$`).replace(' ?', '\u202f?'));
const sens = [`on ajoute deux ${gr}s`, `on enlève une ${gr} à une autre`, `on prend une fraction ${de}`, `on cherche combien de fois une ${gr} est contenue dans une autre`], nom = ['addition', 'soustraction', 'multiplication', 'division'];
const x = [[a[0] * b[1] + b[0] * a[1], a[1] * b[1]], [a[0] * b[1] - b[0] * a[1], a[1] * b[1]], [a[0] * b[0], a[1] * b[1]], [a[0] * b[1], a[1] * b[0]]][k];
return qcm({
title: 'À quelle question répond ce calcul ?', skill: 'Associer une opération à une situation',
statement: `${debut.replace('#', `$${A}$`)}\n\nÀ quelle question répond le calcul $${calcul[k]}$ ?`, bon: choix[k],
faux: [0, 1, 2, 3].filter((i) => i !== k).map((i) => [choix[i], `Pour répondre à cette question, ${sens[i]} : il faut une ${nom[i]}.`]),
hint1: `Dans chaque question, $${B}$ est-il une ${gr} en ${un}, ou une part ${de} ?`, hint2: `Le calcul est une ${nom[k]} : ${sens[k]}.`,
solution: `Le calcul est une ${nom[k]} : ${sens[k]}.\n\nLa bonne question est donc : « ${choix[k]} » On trouve $${calcul[k]} = ${fr(...x)}$${k < 3 ? ` ${un}` : ''}.`
});
},
() => {
const [debut, res, resS, caps, T] = pick([
['On a récolté # kg de miel. On le met dans des pots de ## kg.', 'pot', 'le miel', [[3, 8], [2, 5], [3, 4]], [2, 9]],
['On a pressé # L de jus de pomme. On le met dans des bouteilles de ## L.', 'bouteille', 'le jus', [[3, 4], [3, 10], [3, 2]], [3, 12]],
['On a préparé # L de soupe. On la sert dans des bols de ## L.', 'bol', 'la soupe', [[3, 10], [2, 5], [3, 8]], [2, 6]]
]);
const [c, d] = pick(caps), [n, m] = cherche(() => { const m = pick([2, 4, 5]); return [rnd(T[0] * m + 1, T[1] * m), m]; }, ([n, m]) => irr(n, m) && n * d % (m * c) && n * d % (m * c) * 2 !== m * c && n * d / (m * c) > 3 && n * d / (m * c) < 25);
const [N, D] = G.simplifyFraction(n * d, m * c), q = Math.floor(N / D), reste = N - q * D, k = rnd(0, 2), f = res === 'bouteille', un = res === 'pot' ? 'kg' : 'L';
const q2 = [`Combien de ${res}s peut-on remplir **entièrement** ?`, `Combien de ${res}s faut-il pour ne rien laisser ?`, `On remplit les ${res}s ${f ? 'l\'une après l\'autre' : 'l\'un après l\'autre'}. Quelle fraction ${f ? 'de la dernière' : 'du dernier'} ${res} est remplie ?${IRR}`];
return exo({
title: 'Remplir des récipients', skill: 'Interpréter le quotient de deux fractions',
statement: `${debut.replace('##', `$${frac(c, d)}$`).replace('#', `$${frac(n, m)}$`)} ${q2[k]}`, answer: k ? k > 1 ? rep(reste, D) : String(q + 1) : String(q),
hint1: `On cherche combien de fois $${frac(c, d)}$ est contenu dans $${frac(n, m)}$.`, hint2: `$${frac(n, m)} \\div ${frac(c, d)} = ${fr(N, D)}$. Combien d'entiers dans cette fraction ?`,
solution: `$$${frac(n, m)} \\div ${frac(c, d)} = ${frac(n, m)} \\times ${frac(d, c)} = ${fr(N, D)}$$\n\nOr $${N} = ${q} \\times ${D} + ${reste}$, donc $${fr(N, D)} = ${q} + ${fr(reste, D)}$ : on remplit $${q}$ ${res}s, et il reste de quoi remplir $${fr(reste, D)}$ de ${res}.\n\n${[`On peut remplir entièrement $${q}$ ${res}s.`, `Il faut $${q + 1}$ ${res}s : ${f ? 'la dernière n\'est pas pleine' : 'le dernier n\'est pas plein'}.`, `${f ? 'La dernière' : 'Le dernier'} ${res} est rempli${f ? 'e' : ''} ${reste > 1 ? 'aux' : 'au'} $${fr(reste, D)}$.`][k]}`,
fautes: [
...(k === 0 ? [{ a: String(q + 1), m: `Tu as compté ${f ? 'une bouteille qui ne sera pas pleine' : `un ${res} qui ne sera pas plein`}. Relis la question : que veut dire « entièrement » ?` }] : []),
...(k === 1 ? [{ a: String(q), m: `Avec ce nombre de ${res}s, il reste encore ${resS === 'la soupe' ? 'de la soupe' : `du ${resS.slice(3)}`}. La question demande de ne rien laisser.` }] : []),
...(k === 2 ? [{ a: rep(reste * c, D * d), m: `C'est la quantité qui reste, en ${un}. On demande quelle part d'${f ? 'une' : 'un'} ${res} elle remplit : compare-la à $${frac(c, d)}$.` }, { a: rep(D - reste, D), m: `C'est la partie vide ${f ? 'de la dernière' : 'du dernier'} ${res}. On demande la partie remplie.` }]
: [{ a: [String(Math.floor(n * c / (m * d))), String(Math.ceil(n * c / (m * d)))], m: `As-tu multiplié ? On cherche combien de fois la contenance ${f ? 'd\'une' : 'd\'un'} ${res} entre dans la quantité totale : c'est une division.` }]),
{ a: rep(N, D), m: k === 2 ? `C'est le quotient complet. Il compte aussi les ${res}s ${f ? 'pleines' : 'pleins'}, qu'il faut retirer.` : `C'est bien le quotient, mais on demande un nombre entier de ${res}s. Entre quels entiers se trouve-t-il ?` }
]
});
},
() => {
const [n, a, b] = cherche(() => { const n = pick([8, 9, 10, 12, 14, 15]); return [n, rnd(2, n - 4), rnd(2, n - 3)]; }, ([n, a, b]) => a + b < n && (a + b) * 2 > n && !irr(a, n) && !irr(b, n - a) && a * 2 !== n && b * 2 !== n - a && b * (2 * n - a) !== n * (n - a)), r = n - a;
const [tout, le, un, deux] = pick([['un mur à peindre', 'du mur', 'samedi', 'dimanche'], ['une haie à tailler', 'de la haie', 'le matin', 'l\'après-midi'], ['un sentier à baliser', 'du sentier', 'lundi', 'mardi']]);
const phrase = (x, y, z, t) => `${un[0].toUpperCase()}${un.slice(1)}, $${fr(x, y)}$ ${le}\u202f; ${deux}, $${fr(z, t)}$ du reste`, w = 312 / n;
const dessin = Array.from({ length: n }, (_, i) => rect(i * w, 0, w, 38, Object.assign({ w: 1.4 }, i < a ? { fond: C.bleu, f: 0.32 } : i < a + b ? { fond: C.orange, f: 0.38 } : {}))).join('') + T(a * w / 2, 60, un, { c: C.bleu }) + T((a + b / 2) * w, 60, deux, { c: C.orange });
return qcm({
title: 'Une fraction du reste, sur un schéma', skill: 'Distinguer une fraction du tout et une fraction du reste',
statement: `Cette bande représente ${tout}. En bleu : la partie faite ${un}. En orange : la partie faite ${deux}.${fig(`Bande partagée en ${n} parts égales : ${a} bleues, puis ${b} orange, puis ${r - b} non ${pl(r - b, 'coloriée')}.`, dessin)}Quelle phrase décrit ce schéma ?`,
bon: phrase(a, n, b, r),
faux: melange([
[phrase(a, n, b, n), `La partie orange occupe bien $${fr(b, n)}$ ${le}. Mais le reste, c'est seulement ce qui n'est pas bleu.`],
[phrase(a, n, r - b, r), 'La deuxième fraction décrit la partie non coloriée. Compte les parts orange.'],
[phrase(a, r, b, r), 'La première fraction compare les parts bleues aux parts qui ne le sont pas. Il faut les comparer à toutes les parts.'],
[phrase(r, n, b, r), 'La première fraction décrit ce qui n\'est pas bleu. Compte les parts bleues.']]),
hint1: 'Combien de parts en tout ? Combien en reste-t-il après la partie bleue ?', hint2: `La bande a $${n}$ parts. Après la partie bleue, il en reste $${r}$ : c'est sur elles que se compte la deuxième fraction.`,
solution: `La partie bleue compte $${a}$ parts sur $${n}$ : c'est $${frac(a, n)} = ${fr(a, n)}$ ${le}.\n\nIl reste $${r}$ parts. La partie orange en prend $${b}$ : c'est $${frac(b, r)} = ${fr(b, r)}$ **du reste**.`
});
}
],
3: [
() => {
const lu = ([d, u, m, i, j, k]) => {
const v = (t) => m + t * u, B = Math.abs(k - i) < Math.abs(k - j) ? i : j, h = Math.abs(k - B), s = k > B ? 1 : -1, n = j - i, MN = n * u;
return { v, B, h, s, n, e: [[v(B) * (n + 1) + s * h * MN, d * (n + 1)], [u, d], [v(B) - s * h * u, d], [h * u, d], [v(j) + MN, d], [v(i) - MN, d]] };
};
const D = cherche(() => [pick([4, 5, 6, 8, 9, 10, 12]), pick([1, 1, 2, 3]), rnd(-9, 12), rnd(0, 6), rnd(2, 8), rnd(0, 8)], (D) => {
const [d, u, m, i, j, k] = D, { v, h, n, e } = lu(D), P = v(k) / d, X = e.map(([a, b]) => Math.round(a / b * 1e6));
return irr(u, d) && n > 1 && n < 6 && h > 1 && v(k) % d && v(i) % d && v(j) && Math.abs(P) < 3 && G.gcd(v(i), d) !== G.gcd(v(j), d) && new Set([...X, Math.round(P * 1e6)]).size === 7;
});
const [d, u, , i, j, k] = D, { v, B, h, s: sens, n: e, e: faux } = lu(D), nomB = B === i ? 'M' : 'N', X = (t) => 36 * t, f = (n) => fr(n, d);
const noms = [[i, 'M', f(v(i))], [j, 'N', f(v(j))], [k, 'P', '?']];
const dessin = L(-14, 0, X(8) + 14, 0) + Array.from({ length: 9 }, (_, t) => L(X(t), -6, X(t), 6)).join('') + noms.map(([t, nom, x]) => L(X(t), -9, X(t), 9, { c: nom === 'P' ? C.rouge : C.bleu, w: 3.5 }) + T(X(t), -17, nom, { t: 16, c: nom === 'P' ? C.rouge : C.bleu }) + T(X(t), 29, brut(x), { t: 15, c: nom === 'P' ? C.rouge : C.encre })).join('');
const long = [v(j) - v(i), d], pas = [u, d], P = v(k);
return exo({
title: 'Une graduation à retrouver', skill: 'Repérer un nombre rationnel sur une droite graduée',
statement: `Sur cette droite, les graduations sont régulières. ${fig(`Droite graduée régulièrement, avec 9 graduations. ${noms.map(([t, nom, x]) => `${nom} est sur la graduation numéro ${t + 1}${nom === 'P' ? ', son abscisse est à trouver' : `, son abscisse est ${brut(x)}`}`).join('. ')}.`, dessin)}Quelle est l'abscisse du point $P$ ?${IRR}`, answer: rep(P, d),
hint1: 'Combien d\'intervalles y a-t-il entre $M$ et $N$ ? Quelle longueur représentent-ils ensemble ?', hint2: `De $M$ à $N$, il y a $${e}$ intervalles, pour une longueur de $${f(v(j))} - ${par(f(v(i)))} = ${fr(...long)}$.`,
solution: `**Longueur de $M$ à $N$.** $${f(v(j))} - ${par(f(v(i)))} = ${fr(...long)}$\n\n**Longueur d'un intervalle.** Il y a $${e}$ intervalles de $M$ à $N$ : $${fr(...long)} \\div ${e} = ${fr(...pas)}$.\n\n**Abscisse de $P$.** De $${nomB}$ à $P$, on se déplace de $${h}$ ${pl(h, 'intervalle')} vers la ${sens > 0 ? 'droite' : 'gauche'} :\n\n$$${f(v(B))} ${sens > 0 ? '+' : '-'} ${h > 1 ? `${h} \\times ` : ''}${fr(...pas)} = ${f(P)}$$`,
fautes: [
{ a: rep(...faux[0]), m: 'As-tu compté les traits de $M$ à $N$ ? Ce sont les intervalles entre les traits qu\'il faut compter.' },
{ a: rep(...faux[1]), m: 'C\'est la longueur d\'un intervalle. Il reste à partir d\'un point connu et à aller jusqu\'à $P$.' },
{ a: rep(...faux[2]), m: `Les distances sont bonnes, mais pas le sens : regarde si $P$ est à gauche ou à droite de $${nomB}$.` },
{ a: rep(...faux[3]), m: `C'est la distance de $${nomB}$ à $P$. Ajoute-la, ou retire-la, à l'abscisse de $${nomB}$.` },
{ a: [rep(...faux[4]), rep(...faux[5])], m: 'Tu as ajouté ou retiré toute la longueur de $M$ à $N$. Compte les intervalles jusqu\'à $P$.' }
]
});
},
() => {
const [F, [k, K], g] = cherche(() => [pick([[3], [7], [3, 3], [11], [13], [3, 7], [3, 11]]), pick([[1, 1], [1, 1], [3, 3], [6, 3], [7, 7], [14, 7], [15, 3]]), pick([[2, 2], [2, 5], [2, 2, 2], [5], [2, 2, 5], [2]])],
([F, [, K], g]) => { const R = F.reduce((a, b) => a * b, K), D = g.reduce((a, b) => a * b, R); return D > 20 && D < 700 && F.join() !== '3,3' | K !== 3; });
const n = F.reduce((a, b) => a * b), R = n * K, D = g.reduce((a, b) => a * b, R), tous = [...g, ...F, ...(K > 1 ? [K] : [])].sort((a, b) => a - b).join(' \\times '), q = `\\dfrac{${k > 1 ? `${k} \\times ` : ''}n}{${D}}`;
const div = Array.from({ length: n - 1 }, (_, i) => i + 1).filter((x) => n % x === 0).map(String), mult = [...new Set([2, 3, 4, 5, 6, 8, 10, K, D / n])].filter((x) => x > 1).map((x) => String(x * n));
return exo({
title: 'Rendre un quotient décimal', skill: 'Relier nombre décimal et facteurs premiers',
statement: `Quel est le plus petit entier strictement positif $n$ pour lequel $${q}$ est un nombre décimal ?`, answer: String(n),
hint1: 'Décompose le dénominateur en facteurs premiers. Lesquels ne peuvent pas rester après simplification ?', hint2: `$${D} = ${tous}$. Seuls des facteurs $2$ et $5$ peuvent rester en bas.${k > 1 ? ` Le numérateur contient déjà $${k}$.` : ''}`,
solution: `$$${D} = ${tous}$$\n\nUne fraction irréductible est un nombre décimal si son dénominateur n'a que des facteurs $2$ et $5$. Il faut donc simplifier par $${[...F, ...(K > 1 ? [K] : [])].sort((a, b) => a - b).join(' \\times ')}$${K > 1 ? `. Le facteur $${K}$ se simplifie déjà avec $${k}$ : $n$ doit apporter $${F.join(' \\times ')}$` : ''}.\n\nLe plus petit entier qui convient est $n = ${n}$. On vérifie :\n\n$$${k > 1 ? `\\dfrac{${k} \\times ${n}}{${D}}` : frac(n, D)} = ${fr(k * n, D)}${k * n % D ? ` = ${nb(k * n / D)}` : ''}$$`,
fautes: [
{ a: div, m: 'Avec cet entier, il reste au dénominateur un facteur autre que $2$ et $5$, même après simplification.' },
{ a: mult, m: 'Avec cet entier, le quotient est bien décimal. Mais un entier plus petit convient aussi.' },
{ a: String(D / R), m: 'As-tu gardé les facteurs $2$ et $5$ du dénominateur ? Ce sont justement ceux qui ne gênent pas.' }
].filter((f) => ![].concat(f.a).includes(String(n)))
});
},
() => {
const c = pick([2, 3, 5, 6, 7]), t = pick([1, 2, 4, 5, 7]), i = pick([3, 6, 7, 9]), k = rnd(3, 9), m = pick([[7, 2], [9, 4], [8, 5], [11, 2]]);
const X = 'un nombre décimal', Q = 'un nombre rationnel', I = 'un nombre irrationnel';
const V = [
[[`La somme de deux nombres décimaux est ${X}.`, 'Si les deux écritures s\'arrêtent, leur somme s\'arrête aussi.'], [`Le produit de deux nombres décimaux est ${X}.`, 'On multiplie les dénominateurs, par exemple $10 \\times 100 = 1\\,000$ : on obtient encore $10$, $100$, $1\\,000$…']],
[[`La somme de deux nombres rationnels est ${Q}.`, 'Avec un dénominateur commun, on obtient encore un quotient de deux entiers.'], [`Le quotient de deux nombres rationnels non nuls est ${Q}.`, 'On multiplie par l\'inverse : on obtient encore un quotient de deux entiers.'], [`L'inverse d'un nombre rationnel non nul est ${Q}.`, 'L\'inverse de $\\dfrac{a}{b}$ est $\\dfrac{b}{a}$ : c\'est encore un quotient de deux entiers.']],
[[`Le double d'un nombre irrationnel est ${I}.`, 'Si le double était un quotient d\'entiers, sa moitié en serait un aussi.']],
[[`La moitié d'un nombre décimal est ${X}.`, 'Diviser par $2$, c\'est multiplier par $0{,}5$ : l\'écriture s\'arrête encore.']]];
const N = [
[[`Le quotient de deux nombres décimaux non nuls est ${X}.`, `Contre-exemple : $${t} \\div 3 = ${sansFin(t, 3)}$`], [`L'inverse d'un nombre décimal non nul est ${X}.`, `Contre-exemple : l'inverse de $${i}$ est $\\dfrac{1}{${i}}$, qui n'est pas décimal.`], [`Le tiers d'un nombre décimal est ${X}.`, `Contre-exemple : le tiers de $${t}$ est $${frac(t, 3)}$, qui n'est pas décimal.`]],
[['Le quotient de deux entiers non nuls est un entier.', `Contre-exemple : $${m[0]} \\div ${m[1]} = ${nb(m[0] / m[1])}$`]],
[[`La somme de deux nombres irrationnels est ${I}.`, `Contre-exemple : $\\sqrt{${c}} + (-\\sqrt{${c}}) = 0$`]],
[[`Le carré d'un nombre irrationnel est ${I}.`, `Contre-exemple : le carré de $\\sqrt{${c}}$ est $${c}$.`], [`Le produit de deux nombres irrationnels est ${I}.`, `Contre-exemple : $\\sqrt{${c}} \\times \\sqrt{${c}} = ${c}$`]],
[[`La racine carrée d'un entier naturel est ${I}.`, `Contre-exemple : $\\sqrt{${k * k}} = ${k}$`]]];
const v = rnd(1, 3), prop = (l, x) => l.map((g) => { const [t, p] = pick(g); return { t, v: x, p }; });
return multi({
titre: 'Toujours vrai ?', competence: 'Démontrer, ou trouver un contre-exemple',
sujet: 'Une affirmation est vraie si elle l\'est pour **tous** les nombres de la famille. Un seul contre-exemple suffit pour qu\'elle soit fausse.', question: 'Quelles affirmations sont vraies ?',
propositions: [...prop(tire(V, v), true), ...prop(tire(N, 5 - v), false)],
indice: 'Essaie des nombres simples : $1$, $3$, $0{,}5$, $\\dfrac{1}{3}$, $\\sqrt{2}$ et leurs opposés.', indice2: 'Si aucun essai ne contredit l\'affirmation, cherche une raison : que devient l\'écriture $\\dfrac{a}{b}$ ?'
});
}
],
4: [
() => {
const [a, b] = pick([[10, 15], [12, 24], [14, 35], [15, 30], [18, 36], [20, 30], [21, 28], [24, 40], [28, 70], [30, 45], [30, 60], [30, 70], [36, 45], [40, 60], [42, 56], [45, 90]]), t = a * b / (a + b), m = a * b / G.gcd(a, b);
const [un, deux, fait, tout] = pick([['une première imprimante', 'une seconde imprimante', 'tire', 'tous les programmes d\'un spectacle'], ['un premier robot', 'un second robot', 'tond', 'toute la pelouse d\'un stade'], ['une première équipe', 'une seconde équipe', 'installe', 'toutes les chaises d\'une salle']]);
const f = un[2] === 'e', seul = f ? 'seule' : 'seul', le = (x) => x.replace(/^une? /, f ? 'la ' : 'le '), inverse = Math.random() < 0.4, Le = (x) => { const y = le(x); return y[0].toUpperCase() + y.slice(1); };
return exo({
title: 'Défi : à deux, combien de temps ?', skill: 'Ajouter des fractions d\'un même travail',
statement: inverse ? `Ensemble, ${un} et ${deux} ${fait.replace(/e?$/, 'ent')} ${tout} en $${t}$ min. ${f ? 'Seule' : 'Seul'}, ${le(un)} met $${a}$ min.\n\nCombien de minutes met ${le(deux)}, ${f ? 'si elle' : 's\'il'} travaille ${seul} ?`
: `Pour ${{ tire: 'tirer', tond: 'tondre', installe: 'installer' }[fait]} ${tout}, ${un} met $${a}$ min, et ${deux} $${b}$ min. On les fait travailler en même temps, en partageant le travail.\n\nCombien de minutes faut-il alors ?`,
answer: String(inverse ? b : t), hint1: `Quelle fraction du travail ${f ? 'chacune fait-elle' : 'chacun fait-il'} en **une** minute ?`,
hint2: inverse ? `En une minute, ${f ? 'elles' : 'ils'} font ensemble $${frac(1, t)}$ du travail, et ${le(un)} en fait $${frac(1, a)}$.` : `En une minute, ${le(un)} fait $${frac(1, a)}$ du travail, et ${le(deux)} $${frac(1, b)}$.`,
solution: inverse ? `En une minute, ${f ? 'elles' : 'ils'} font ensemble $${frac(1, t)}$ du travail. ${Le(un)} en fait $${frac(1, a)}$. La part ${f ? 'de la' : 'du'} ${deux.replace(/^une? /, '')} est donc :\n\n$$${frac(1, t)} - ${frac(1, a)} = ${frac((a + b) / G.gcd(a, b), m)} - ${frac(m / a, m)} = ${frac(1, b)}$$\n\n${f ? 'Seule, elle' : 'Seul, il'} fait $${frac(1, b)}$ du travail par minute : il lui faut $${b}$ minutes.`
: `En une minute, ${le(un)} fait $${frac(1, a)}$ du travail, et ${le(deux)} $${frac(1, b)}$. Ensemble :\n\n$$${frac(1, a)} + ${frac(1, b)} = ${frac(m / a, m)} + ${frac(m / b, m)} = ${frac(1, t)}$$\n\n${f ? 'Elles' : 'Ils'} font $${frac(1, t)}$ du travail par minute : il faut $${t}$ minutes. C'est moins que chacune des deux durées de départ, comme prévu.`,
fautes: inverse ? [
{ a: String(a - t), m: 'Tu as soustrait les durées. Ce sont les parts du travail faites en une minute qui se soustraient.' },
{ a: [String(a + t), String(2 * t)], m: 'Ce calcul combine des durées. Cherche plutôt quelle part du travail est faite en une minute.' },
{ a: `1/${b}`, m: 'C\'est la part du travail faite en une minute. En combien de minutes tout le travail est-il fait ?' }
] : [
{ a: rep((a + b) / 2), m: 'Tu as pris la moyenne des deux durées. Or, à deux, il faut encore moins de temps que la plus courte des deux.' },
{ a: String(a + b), m: 'Tu as ajouté les durées. Or, à deux, il faut moins de temps que la plus courte des deux.' },
{ a: String(b - a), m: 'Tu as soustrait les durées. Cherche plutôt quelle part du travail est faite en une minute.' },
{ a: `1/${t}`, m: 'C\'est la part du travail faite en une minute. En combien de minutes tout le travail est-il fait ?' }
]
});
},
() => {
const [n, d, bloc, R, r] = cherche(() => {
const d = pick([7, 7, 13, 13, 37, 27, 41]), n = rnd(1, Math.min(d - 1, 30)), l = { 7: 6, 13: 6, 37: 3, 27: 3, 41: 5 }[d], b = String(Math.floor(n * 10 ** l / d)).padStart(l, '0'), R = rnd(40, 400);
return [n, d, b, R, R % l];
}, ([n, d, b, , r]) => irr(n, d) && new Set(b).size > 2 && +b[(r || b.length) - 1] !== r && +b[r % b.length] !== r && b[r % b.length] !== b[(r || b.length) - 1]);
const l = bloc.length, x = bloc[(r || l) - 1], q = Math.floor(R / l);
return exo({
title: 'Défi : une décimale très loin après la virgule', skill: 'Utiliser une écriture à virgule qui se répète',
statement: `Dans l'écriture à virgule de $${frac(n, d)}$, un même groupe de chiffres se répète sans fin. Quel est le ${R}e chiffre après la virgule ?`, answer: x,
hint1: 'Pose la division, ou lis la calculatrice : quel groupe de chiffres se répète, et combien en a-t-il ?', hint2: `Le groupe qui se répète a $${l}$ chiffres. Combien de groupes entiers y a-t-il dans $${R}$ chiffres ? Que reste-t-il ?`,
solution: `$$${frac(n, d)} = 0{,}${bloc}\\,${bloc}\\ldots$$\n\nLe groupe $${bloc}$ a $${l}$ chiffres. On divise $${R}$ par $${l}$ : $${R} = ${q} \\times ${l}${r ? ` + ${r}` : ''}$.\n\n${r ? `Après $${q}$ groupes entiers, il faut encore avancer de $${r}$ ${pl(r, 'chiffre')} dans le groupe` : `Il y a exactement $${q}$ groupes : on tombe sur le dernier chiffre du groupe`}. Le ${R}e chiffre est $${x}$.`,
fautes: [
{ a: bloc[r % l], m: r ? 'As-tu décalé d\'un rang ? Le premier chiffre du groupe a le rang $1$, pas $0$.' : 'La division tombe juste : le dernier groupe est entier. On s\'arrête donc à sa fin, pas au début du suivant.' },
...(r ? [{ a: String(r), m: 'C\'est le reste de la division. Il dit quel rang regarder dans le groupe, pas quel chiffre on y lit.' }] : [])
]
});
},
() => {
const [a, b, c, d] = cherche(() => tire([1, 2, 3, 4, 5, 6, 7, 8, 9], 4).sort((x, y) => x - y), ([a, b, c, d]) => (d * b + c * a) % (a * b) && (a * d + b * c) % (c * d) && (d * c - b * a) % (a * c)), k = rnd(0, 2);
const [bon, tentant] = [[[[d, a], [c, b]], [[c, a], [d, b]]], [[[a, c], [b, d]], [[a, d], [b, c]]], [[[d, a], [b, c]], [[c, a], [b, d]]]][k], s = k === 2 ? -1 : 1, v = ([[x, y], [z, t]]) => [x * t + s * z * y, y * t], S = ([p, q]) => `${frac(...p)} ${s > 0 ? '+' : '-'} ${frac(...q)}`, vaut = (P) => { const [n, m] = v(P), x = Math.round(n / m * 1000) / 1000; return `$${S(P)} = ${fr(n, m)}${n % m ? ` ${x * m === n ? '=' : '\\approx'} ${nb(x)}` : ''}$`; };
return exo({
title: 'Défi : quatre cartes, deux fractions', skill: 'Raisonner sur la taille d\'une fraction',
statement: `On pose les cartes $${a}$, $${b}$, $${c}$ et $${d}$ sur les quatre cases, une par case :\n\n$$\\dfrac{\\square}{\\square} ${s > 0 ? '+' : '-'} \\dfrac{\\square}{\\square}$$\n\nQuel est le ${k === 1 ? 'plus petit' : 'plus grand'} résultat possible ?${IRR}`, answer: rep(...v(bon)),
hint1: 'Une fraction est grande quand son numérateur est grand et son dénominateur petit. Où faut-il mettre les grandes cartes ?',
hint2: [`Les deux plus grandes cartes vont en haut. Il reste à choisir laquelle va au-dessus de $${a}$ : fais les deux essais.`, `Les deux plus petites cartes vont en haut. Il reste à choisir laquelle va au-dessus de $${d}$ : fais les deux essais.`, 'La première fraction doit être la plus grande possible, et la deuxième la plus petite possible.'][k],
solution: `${[`Pour une grande somme, les grandes cartes $${c}$ et $${d}$ vont en haut, les petites en bas.`, `Pour une petite somme, les petites cartes $${a}$ et $${b}$ vont en haut, les grandes en bas.`, 'La première fraction doit être la plus grande possible, et la deuxième la plus petite possible.'][k]} On compare :\n\n• ${vaut(bon)}\n• ${vaut(tentant)}\n\nLe ${k === 1 ? 'plus petit' : 'plus grand'} résultat possible est $${fr(...v(bon))}$.`,
fautes: [
{ a: rep(...v(tentant)), m: k < 2 ? 'Les bonnes cartes sont en haut. Essaie d\'échanger les deux cartes du bas : le résultat change.' : 'Tu es proche du bon placement. Essaie d\'échanger deux cartes, et compare les résultats.' },
{ a: rep(...v(k ? k === 1 ? [[d, a], [c, b]] : [[d, b], [a, c]] : [[a, c], [b, d]])), m: ['C\'est le résultat le plus petit. Mets plutôt les grandes cartes en haut.', 'C\'est le résultat le plus grand. Mets plutôt les petites cartes en haut.', 'La deuxième fraction est bien petite, mais la première peut encore grandir : regarde son dénominateur.'][k] }
]
});
},
() => {
const [[c, d], n] = pick([[[1, 3], 3], [[1, 3], 4], [[1, 3], 5], [[1, 4], 3], [[1, 4], 4], [[2, 5], 3], [[2, 5], 4], [[1, 5], 3], [[3, 5], 4], [[2, 3], 4]]), P = `${c > 1 ? 'les ' : ''}$${frac(c, d)}$`, k = rnd(0, 2), r = (i) => [(d - c) ** i, d ** i], Z = (i) => { const [x, y] = r(i); return [y - x, y]; };
const seuil = pick([[3, 4], [4, 5], [9, 10], [19, 20]].filter(([a, b]) => { let i = 1; while (Z(i)[0] / Z(i)[1] <= a / b) i++; return i > 2 && i < 10 && Math.abs(Z(i - 1)[0] / Z(i - 1)[1] - a / b) > 0.004; })); let N = 1;
while (Z(N)[0] / Z(N)[1] <= seuil[0] / seuil[1]) N++;
const p = c / d, u = 180, dessin = rect(0, 0, u * p, u, { fond: C.bleu, f: 0.35, w: 0 }) + rect(u * p, 0, u * (1 - p), u * p, { fond: C.orange, f: 0.4, w: 0 }) + rect(0, 0, u, u, { w: 2 }) + L(u * p, 0, u * p, u, { w: 1.6 }) + L(u * p, u * p, u, u * p, { w: 1.6 }) + T(u * p / 2, u / 2 + 6, 1, { t: 18 }) + T(u * (1 + p) / 2, u * p / 2 + 6, 2, { t: 18 });
const app = (i) => nb(Math.round(Z(i)[0] / Z(i)[1] * 1000) / 1000), R = frac(d - c, d);
return exo({
title: 'Défi : colorier toujours la même part du reste', skill: 'Enchaîner des fractions du reste',
statement: `On colorie ${P} d'un carré, puis ${P} **de ce qui reste**, et on recommence toujours ainsi. Le dessin montre les deux premières étapes.${fig(`Carré. Étape 1 : une bande bleue, sur ${c}/${d} de la largeur du carré. Étape 2 : une bande orange, sur ${c}/${d} de la hauteur de ce qui reste.`, dessin)}${k > 1 ? `Au bout de combien d'étapes la partie coloriée dépasse-t-elle les $${frac(...seuil)}$ du carré ?` : `Quelle fraction du carré ${k ? '**n\'est pas** coloriée' : 'est coloriée'} après $${n}$ étapes ?${IRR}`}`, answer: k > 1 ? String(N) : k ? rep(...r(n)) : rep(...Z(n)),
hint1: 'Quelle fraction reste-t-il après une étape ? Et après deux ?', hint2: `À chaque étape, il reste $${R}$ de ce qui restait. Après deux étapes, il reste $${R} \\times ${R}$ du carré.`,
solution: `À chaque étape, il reste $1 - ${frac(c, d)} = ${R}$ de ce qui restait. ${k > 1 ? `Après $n$ étapes, il reste $\\left(${R}\\right)^n$ du carré.\n\nLa partie coloriée vaut environ $${app(N - 1)}$ après $${N - 1}$ étapes, et $${app(N)}$ après $${N}$ étapes. Or $${frac(...seuil)} = ${nb(seuil[0] / seuil[1])}$.\n\nElle dépasse les $${frac(...seuil)}$ du carré au bout de $${N}$ étapes.`
                : `Après $${n}$ étapes, il reste $\\left(${R}\\right)^${n} = ${frac(...r(n))}$ du carré${k ? ' : c\'est la partie non coloriée.' : `.\n\nLa partie coloriée est $1 - ${frac(...r(n))} = ${frac(...Z(n))}$ du carré.`}`}`,
fautes: k > 1 ? [
{ a: Array.from({ length: N - 1 }, (_, i) => String(i + 1)), m: `Après ce nombre d'étapes, la partie coloriée n'atteint pas encore les $${frac(...seuil)}$ du carré.` },
{ a: [1, 2, 3].map((i) => String(N + i)), m: `La partie coloriée dépasse les $${frac(...seuil)}$ du carré avant cette étape. Cherche la première étape qui convient.` }
] : [
{ a: rep(...(k ? Z(n) : r(n))), m: k ? 'C\'est la partie coloriée. Relis la question.' : 'C\'est la partie qui n\'est pas coloriée. Relis la question.' },
{ a: [rep(c ** n, d ** n), rep(d ** n - c ** n, d ** n)], m: `Tu as multiplié $${frac(c, d)}$ par lui-même. Or c'est ce qui **reste** qui est multiplié par le même nombre à chaque étape.` },
...(n * c === d ? [] : [{ a: [rep(n * c, d), rep(d - n * c, d)], m: 'Tu as compté la même part à chaque étape. Or chaque étape colorie une part du reste, qui est de plus en plus petit.' }]),
{ a: [n - 1, n + 1].map((i) => rep(...(k ? r(i) : Z(i)))), m: `Recompte les étapes : la première colorie ${P} du carré entier.` }
]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["N1"] = "4f615e";
