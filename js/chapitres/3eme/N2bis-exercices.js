// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/N1.js, js/familles/N2.js, js/familles/N2bis.js, js/familles/N3.js, js/familles/N4.js, js/familles/N5.js, js/familles/G0.js, js/familles/G1.js, js/familles/G2.js, js/familles/G2bis.js, js/familles/G3.js, js/familles/G4.js, js/familles/G5.js, js/familles/G6.js, js/familles/G7.js, js/familles/Org1.js, js/familles/Org2.js, js/familles/Org3.js, js/familles/Org4.js, js/familles/Algo.js, js/familles/3T1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generateN2bis(tier = 1, mastery = 0) {
return this._h3a_run('N2bis', tier, mastery, {
1: ['L', 'fill1', 'gcd1', 'check1', 'mono2'],
2: ['L', 'sq2', 'mental2', 'inv2'],
3: ['L', 'whole3', 'fac3', 'diff3', 'hid3'],
4: ['L', 'solve4', 'brevet4', 'hidden4']
});
},
_h3a_N2bis_fill1(t) {
let k, a, b;
do { k = this.randInt(2, 9) * (this.randInt(1, 3) === 1 ? -1 : 1); a = this.randInt(1, 9); b = this.randInt(-9, 9, [0]); } while (this.gcd(a, Math.abs(b)) !== 1);
const E = this.formatPoly([k * a, k * b]), R = this.formatPoly([a, b]);
return {
title: k > 0 ? 'Factoriser par un nombre donné' : 'Factoriser par un nombre négatif',
statement: `Factoriser l'expression $${E}$ en mettant $${k}$ en facteur.\n**Écrire la forme factorisée.**`,
answer: `${k}(${R})`.replace(/\s+/g, ''),
answerType: 'factorisation',
hint1: `Écris chaque terme comme un produit $${k} \\times \\ldots$ : divise chacun des deux termes par $${k}$${k < 0 ? ', en faisant attention aux signes' : ''}.`,
hint2: "Rappel : factoriser, c'est utiliser $k(a + b) = ka + kb$ « de droite à gauche ». Le signe de chaque terme fait partie de ce qu'on met dans la parenthèse.",
solution: `$${this.formatCoef(k * a)}x = ${this._h3a_p(k)} \\times ${this.formatCoef(a)}x$ et $${k * b} = ${this._h3a_p(k)} \\times ${this._h3a_p(b)}$, donc $$${E} = ${k}(${R})$$\n**Vérification** : en développant $${k}(${R})$ on retrouve l'expression de départ.`,
_v: { k: '3N2bis.fill1', k2: k, a, b }
};
},
_h3a_N2bis_gcd1(t) {
let k, a, b;
do { k = this.randInt(2, 12); a = this.randInt(2, 9); b = this.randInt(2, 11); } while (this.gcd(a, b) !== 1);
const s = this.randChoice([1, -1]);
const E = this.formatPoly([k * a, s * k * b]), R = this.formatPoly([a, s * b]);
return {
title: 'Factoriser au maximum par un nombre',
statement: `Factoriser **au maximum** l'expression $${E}$.\n**Écrire la forme factorisée.**`,
answer: `${k}(${R})`.replace(/\s+/g, ''),
answerType: 'factorisation',
hint1: 'Liste les diviseurs du coefficient de $x$ et ceux du terme constant (sans tenir compte du signe), puis mets en facteur le plus grand diviseur commun.',
hint2: "Rappel : factoriser au maximum par un nombre, c'est mettre en facteur le plus grand diviseur commun des coefficients ; dans la parenthèse, les coefficients restants n'ont plus de diviseur commun autre que 1.",
solution: `$${k * a} = ${k} \\times ${a}$ et $${k * b} = ${k} \\times ${b}$, avec ${a} et ${b} sans diviseur commun autre que 1.\n**Conclusion** : $$${E} = ${k}(${R})$$`,
_v: { k: '3N2bis.gcd1', m: k * a, n: k * b, s }
};
},
_h3a_N2bis_check1(t) {
let k, a, b;
do { k = this.randInt(2, 9); a = this.randInt(1, 6); b = this.randInt(2, 9); } while (this.gcd(a, b) !== 1);
const s = this.randChoice([1, -1]);
const left = this.formatPoly([k * a, s * k * b]);
const err = this.randChoice([0, 0, 0, 1, 2, 3]);
let right, ok, why;
if (err === 0) { right = `${k}(${this.formatPoly([a, s * b])})`; ok = true; why = `En développant : $${k} \\times ${this.formatCoef(a)}x = ${this.formatCoef(k * a)}x$ et $${k} \\times ${this._h3a_p(s * b)} = ${s * k * b}$ : on retrouve bien l'expression.`; }
else if (err === 1) { right = `${k}(${this.formatPoly([a, s * k * b])})`; ok = false; why = `En développant $${right}$, on obtient $${this.formatPoly([k * a, s * k * k * b])}$ et non $${left}$ : le terme constant n'a pas été divisé par $${k}$.`; }
else if (err === 2) { right = `${k}(${this.formatPoly([a, -s * b])})`; ok = false; why = `En développant $${right}$, on obtient $${this.formatPoly([k * a, -s * k * b])}$ : il y a une erreur de signe.`; }
else { right = `${k}(${this.formatPoly([a, s * b])}) + ${k}`; ok = false; why = `En développant $${right}$, on obtient $${this.formatPoly([k * a, s * k * b + k])}$ et non $${left}$ ; de plus, ce n'est pas un produit.`; }
return {
title: 'Vrai ou faux : contrôler une factorisation',
statement: `Un élève affirme que, pour tout nombre $x$ :\n$$${left} = ${right}$$\n**Sa factorisation est-elle correcte ?** Répondre par vrai ou faux.`,
answer: ok ? 'vrai' : 'faux',
placeholder: 'vrai ou faux',
hint1: 'Pour contrôler une factorisation, développe le membre de droite et compare avec le membre de gauche. Vérifie aussi que le résultat est bien un produit.',
hint2: "Rappel : une factorisation transforme une somme en produit ; on la vérifie toujours en redéveloppant : $k(a + b) = ka + kb$.",
solution: `${why}\n**Conclusion** : ${ok ? '**vrai**, la factorisation est correcte.' : `**faux**. La bonne factorisation est $${left} = ${k}(${this.formatPoly([a, s * b])})$.`}`,
_v: { k: '3N2bis.check1', err }
};
},
_h3a_N2bis_sq2(t) {
let m, p;
do { m = this.randInt(1, 9); p = this.randInt(1, 12); } while (this.gcd(m, p) !== 1);
const fc = this.formatCoef(m);
const lhs = `${m * m === 1 ? '' : m * m}x^2 - ${p * p}`;
return {
title: 'Factoriser une différence de deux carrés',
statement: `Factoriser complètement l'expression $${lhs}$.\n**Écrire la forme factorisée.**`,
answer: `(${fc}x-${p})(${fc}x+${p})`,
answerType: 'factorisation',
hint1: `Écris chacun des deux termes $${m * m === 1 ? '' : m * m}x^2$ et $${p * p}$ comme le carré d'une expression.`,
hint2: "Rappel : $a^2 - b^2 = (a - b)(a + b)$.",
solution: `$${m * m === 1 ? '' : m * m}x^2 = (${fc}x)^2$ et $${p * p} = ${p}^2$, donc $$${lhs} = (${fc}x - ${p})(${fc}x + ${p})$$`,
_v: { k: '3N2bis.sq2', m, p }
};
},
_h3a_N2bis_mental2(t) {
const s = this.randChoice([20, 40, 60, 80, 100, 120, 200]);
const d = this.randInt(1, 9);
const a = s / 2 + d, b = s / 2 - d;
return {
title: 'Calcul astucieux par factorisation',
statement: `Sans calculatrice, en factorisant, calculer :\n$$${a}^2 - ${b}^2$$`,
answer: `${a * a - b * b}`,
hint1: `Ne calcule pas les deux carrés : factorise d'abord $${a}^2 - ${b}^2$ en un produit de deux facteurs simples.`,
hint2: "Rappel : $a^2 - b^2 = (a - b)(a + b)$.",
solution: `$$${a}^2 - ${b}^2 = (${a} - ${b})(${a} + ${b}) = ${a - b} \\times ${a + b} = ${this.formatThousands(a * a - b * b)}$$\n**Conclusion** : le résultat est $${this.formatThousands(a * a - b * b)}$.`,
_v: { k: '3N2bis.mental', a, b }
};
},
_h3a_N2bis_mono2(t) {
let k, a, b;
do { k = this.randInt(2, 9); a = this.randInt(1, 7); b = this.randInt(1, 9); } while (this.gcd(a, b) !== 1);
const s = this.randChoice([1, -1]);
const e = `${this.formatCoef(k * a)}x^2 ${s > 0 ? '+' : '-'} ${k * b}x`;
const R = this.formatPoly([a, s * b]);
return {
title: 'Factoriser au maximum par $kx$',
statement: `Factoriser **au maximum** l'expression $${e}$.\n**Écrire la forme factorisée.**`,
answer: `${k}x(${R})`.replace(/\s+/g, ''),
answerType: 'factorisation',
hint1: 'Le facteur commun contient la lettre $x$ (présente dans les deux termes) et le plus grand diviseur commun des deux coefficients.',
hint2: "Rappel : $x^2 = x \\times x$ ; pour factoriser au maximum, on met en facteur le plus grand diviseur commun des coefficients et la plus grande puissance de $x$ commune.",
solution: `$${this.formatCoef(k * a)}x^2 = ${k}x \\times ${this.formatCoef(a)}x$ et $${k * b}x = ${k}x \\times ${b}$, donc $$${e} = ${k}x(${R})$$`,
_v: { k: '3N2bis.mono2', m: k * a, n: k * b, s }
};
},
_h3a_N2bis_inv2(t) {
let m, p;
do { m = this.randInt(1, 9); p = this.randInt(2, 12); } while (this.gcd(m, p) !== 1);
const fc = this.formatCoef(m);
const lhs = `${p * p} - ${m * m === 1 ? '' : m * m}x^2`;
return {
title: 'Différence de carrés : le carré en $x$ est soustrait',
statement: `Factoriser complètement l'expression :\n$$K = ${lhs}$$\n**Écrire la forme factorisée.**`,
answer: `(${p}-${fc}x)(${p}+${fc}x)`,
answerType: 'factorisation',
hint1: `Ici c'est le terme en $x^2$ qui est soustrait : écris $${p * p}$ et $${m * m === 1 ? '' : m * m}x^2$ comme des carrés, en gardant leur ordre.`,
hint2: "Rappel : $a^2 - b^2 = (a - b)(a + b)$ ; ici $a$ est le nombre et $b$ le terme en $x$. Attention : $b^2 - a^2$ n'est pas égal à $a^2 - b^2$.",
solution: `$${p * p} = ${p}^2$ et $${m * m === 1 ? '' : m * m}x^2 = (${fc}x)^2$, donc $$K = ${p}^2 - (${fc}x)^2 = (${p} - ${fc}x)(${p} + ${fc}x)$$\nAttention : $(${fc}x - ${p})(${fc}x + ${p}) = ${m * m === 1 ? '' : m * m}x^2 - ${p * p}$ est l'opposé de $K$.`,
_v: { k: '3N2bis.inv2', m, p }
};
},
_h3a_N2bis_fac3(t) {
let a, b, c, d, e, f, s, m, p;
do {
a = this.randInt(1, 5); b = this.randInt(-9, 9, [0]); c = this.randInt(1, 6); d = this.randInt(-9, 9, [0]); e = this.randInt(1, 6); f = this.randInt(-9, 9, [0]);
s = this.randChoice([1, -1]);
m = c + s * e; p = d + s * f;
} while (this.gcd(a, Math.abs(b)) !== 1 || m <= 0 || p === 0 || this.gcd(m, Math.abs(p)) !== 1 || (c === e && d === f));
const F = `(${this.formatPoly([a, b])})`, G = `(${this.formatPoly([c, d])})`, H = `(${this.formatPoly([e, f])})`;
const pos = this.randInt(0, 3);
const T1 = pos & 1 ? `${G}${F}` : `${F}${G}`, T2 = pos & 2 ? `${H}${F}` : `${F}${H}`;
return {
title: s > 0 ? 'Facteur commun parenthèse (somme)' : 'Facteur commun parenthèse (différence)',
statement: `Factoriser complètement l'expression :\n$$E = ${T1} ${s > 0 ? '+' : '-'} ${T2}$$\n**Écrire la forme factorisée.**`,
answer: `${F}(${this.formatPoly([m, p])})`.replace(/\s+/g, ''),
answerType: 'factorisation',
hint1: (pos ? `Le facteur commun $${F}$ n'est pas toujours écrit en premier : repère-le dans chaque terme. ` : '') + (s > 0 ? `Mets $${F}$ en facteur, puis réduis ce qui reste entre crochets.` : `Mets $${F}$ en facteur ; attention, le signe « − » change tous les signes de la seconde parenthèse dans le crochet.`),
hint2: "Rappel : $k \\times A + k \\times B = k(A + B)$ et $k \\times A - k \\times B = k(A - B)$, même quand $k$ est une parenthèse, et quel que soit l'ordre des facteurs ($A \\times k = k \\times A$).",
solution: `**Étape 1** : $$E = ${F}\\left[${G} ${s > 0 ? '+' : '-'} ${H}\\right]$$\n**Étape 2** : $$E = ${F}(${this.formatPoly([c, d])} ${s * e > 0 ? '+' : '-'} ${this.formatPoly([e, s * f]).replace(/^-/, '')})$$ donc $$E = ${F}(${this.formatPoly([m, p])})$$`,
_v: { k: '3N2bis.fac3', a, b, c, d, e: s * e, f: s * f }
};
},
_h3a_N2bis_diff3(t) {
const a = this.randInt(-9, 9, [0]), b = this.randInt(1, 9, [Math.abs(a)]);
const p = a - b, q = a + b;
const A = this.formatPoly([1, a]);
return {
title: 'Différence de carrés avec une parenthèse',
statement: `Factoriser complètement l'expression :\n$$F = (${A})^2 - ${b * b}$$\n**Écrire la forme factorisée (réduire chaque facteur).**`,
answer: `(${this.formatPoly([1, p])})(${this.formatPoly([1, q])})`.replace(/\s+/g, ''),
answerType: 'factorisation',
hint1: `Écris $${b * b}$ comme un carré : $F$ est alors de la forme $A^2 - B^2$ avec $A = ${A}$.`,
hint2: "Rappel : $A^2 - B^2 = (A - B)(A + B)$, où $A$ peut être une expression entière entre parenthèses.",
solution: `$${b * b} = ${b}^2$ donc $$F = \\left[(${A}) - ${b}\\right]\\left[(${A}) + ${b}\\right] = (${this.formatPoly([1, p])})(${this.formatPoly([1, q])})$$`,
_v: { k: '3N2bis.diff3', a, b }
};
},
_h3a_N2bis_hid3(t) {
let a, b, c, d, s;
do {
a = this.randInt(1, 5); b = this.randInt(-9, 9, [0]); c = this.randInt(2, 6); d = this.randInt(-9, 9, [0, 1, -1]);
s = this.randChoice([1, -1]);
} while (this.gcd(a, Math.abs(b)) !== 1 || this.gcd(c, Math.abs(d + s)) !== 1);
const F = `(${this.formatPoly([a, b])})`, G = `(${this.formatPoly([c, d])})`;
const p = d + s;
const lay = s > 0 ? this.randInt(0, 2) : this.randInt(0, 1);
const expr = lay === 2 ? `${F} + ${F}${G}` : `${lay === 1 ? G + F : F + G} ${s > 0 ? '+' : '-'} ${F}`;
const step = lay === 2 ? `${F} \\times 1 + ${F}${G} = ${F}\\left[1 + ${this.formatPoly([c, d])}\\right]` : `${lay === 1 ? G + F : F + G} ${s > 0 ? '+' : '-'} ${F} \\times 1 = ${F}\\left[${this.formatPoly([c, d])} ${s > 0 ? '+' : '-'} 1\\right]`;
return {
title: 'Facteur commun : le « 1 » caché',
statement: `Factoriser complètement l'expression :\n$$G = ${expr}$$\n**Écrire la forme factorisée.**`,
answer: `${F}(${this.formatPoly([c, p])})`.replace(/\s+/g, ''),
answerType: 'factorisation',
hint1: `Le terme réduit à $${F}$ peut s'écrire $${F} \\times 1$ : mets $${F}$ en facteur.`,
hint2: "Rappel : $k \\times A + k = k \\times A + k \\times 1 = k(A + 1)$. Ne fais pas « disparaître » le terme qui ne contient que le facteur commun.",
solution: `$$G = ${step} = ${F}(${this.formatPoly([c, p])})$$`,
_v: { k: '3N2bis.hid', a, b, c, d, s }
};
},
_h3a_N2bis_whole3(t) {
const kind = this.randChoice(['sum', 'diff', 'one', 'sq']);
let a, b, c, d, e, f, s, sqFirst, U, W, m, p;
do {
a = this.randInt(1, 5); b = this.randInt(-9, 9, [0]);
c = this.randInt(1, 6); d = this.randInt(-9, 9, [0]); e = this.randInt(1, 6); f = this.randInt(-9, 9, [0]);
s = kind === 'sum' ? 1 : kind === 'diff' ? -1 : this.randChoice([1, -1]);
sqFirst = this.randChoice([true, false]);
if (kind === 'sum' || kind === 'diff') { U = [c, d]; W = [e, f]; }
else if (kind === 'one') { U = [c, d]; W = [0, 1]; }
else { U = sqFirst ? [a, b] : [c, d]; W = sqFirst ? [c, d] : [a, b]; }
m = U[0] + s * W[0]; p = U[1] + s * W[1];
} while (this.gcd(a, Math.abs(b)) !== 1 || m <= 0 || p === 0 || this.gcd(m, Math.abs(p)) !== 1 || (U[0] === W[0] && U[1] === W[1]) || (c === a && d === b));
const fp = x => this.formatPoly(x);
const F = `(${fp([a, b])})`, G = `(${fp([c, d])})`, H = `(${fp([e, f])})`;
const op = s > 0 ? '+' : '-';
const side = (X) => (this.randChoice([true, false]) ? `${F}${X}` : `${X}${F}`);
let expr;
if (kind === 'sum' || kind === 'diff') expr = `${side(G)} ${op} ${side(H)}`;
else if (kind === 'one') expr = `${side(G)} ${op} ${F}`;
else expr = sqFirst ? `${F}^2 ${op} ${side(G)}` : `${side(G)} ${op} ${F}^2`;
const R = [m, p];
const left = kind === 'sq' ? (sqFirst ? `${F}` : `${G}`) : `${G}`;
const right = kind === 'one' ? '1' : kind === 'sq' ? (sqFirst ? `${G}` : `${F}`) : `${H}`;
return {
title: 'Factoriser complètement (forme non donnée)',
statement: `Factoriser complètement l'expression :\n$$E = ${expr}$$\n**Écrire la forme factorisée de $E$.**`,
answer: `${F}(${fp(R)})`.replace(/\s+/g, ''),
answerType: 'factorisation',
hint1: `Repère la parenthèse présente dans les deux termes (elle n'est pas forcément écrite en premier), mets-la en facteur, puis réduis ce qui reste dans le crochet.`,
hint2: kind === 'one' ? "Rappel : $k \\times A - k = k \\times A - k \\times 1 = k(A - 1)$ : le terme qui ne contient que le facteur commun laisse un « 1 » dans le crochet."
: kind === 'sq' ? "Rappel : $k^2 = k \\times k$, donc $k^2 + k \\times A = k(k + A)$ : il reste une copie du facteur commun dans le crochet."
: "Rappel : $k \\times A + k \\times B = k(A + B)$ et $k \\times A - k \\times B = k(A - B)$ ; le « − » devant la seconde parenthèse change tous ses signes.",
solution: `**Étape 1** : $${F}$ est le facteur commun${kind === 'sq' ? ` (car $${F}^2 = ${F}${F}$)` : kind === 'one' ? ` (car $${F} = ${F} \\times 1$)` : ''}, donc $$E = ${F}\\left[${left} ${op} ${right}\\right]$$\n**Étape 2** : on réduit le crochet : $$E = ${F}(${fp(R)})$$\n**Conclusion** : $E = ${F}(${fp(R)})$. La parenthèse $(${fp(R)})$ ne peut plus être factorisée par un nombre : la factorisation est complète.`,
_v: { k: '3N2bis.whole3', kind, a, b, c, d, e, f, s, sqFirst }
};
},
_h3a_N2bis_solve4(t) {
let a, b, c, d;
do { a = this.randInt(2, 6); c = this.randInt(1, 5); b = this.randInt(-9, 9, [0]); d = this.randInt(-9, 9, [0]); } while (a === c || (b - d) === 0 || (b + d) === 0 || b * c === a * d);
const s1 = [-(b - d), a - c], s2 = [-(b + d), a + c];
const v1 = s1[0] / s1[1], v2 = s2[0] / s2[1];
const big = v1 >= v2 ? s1 : s2, small = v1 >= v2 ? s2 : s1;
return {
title: 'Défi : factoriser pour résoudre',
statement: `On considère $E = (${this.formatPoly([a, b])})^2 - (${this.formatPoly([c, d])})^2$.\nEn factorisant $E$, résoudre l'équation $E = 0$. **Donner la plus grande des deux solutions** (sous forme irréductible).`,
answer: this.fracAnswer(big[0], big[1]),
placeholder: 'Ex : -3/4',
hint1: `$E$ est de la forme $A^2 - B^2$ avec $A = ${this.formatPoly([a, b])}$ et $B = ${this.formatPoly([c, d])}$ : factorise, réduis chaque crochet, puis applique la propriété du produit nul.`,
hint2: `Avec $A^2 - B^2 = (A - B)(A + B)$ : $E = \\left[(${this.formatPoly([a, b])}) - (${this.formatPoly([c, d])})\\right]\\left[(${this.formatPoly([a, b])}) + (${this.formatPoly([c, d])})\\right]$. Réduis chaque crochet (attention au signe $-$ devant la deuxième parenthèse), puis écris que l'un des deux facteurs est nul.`,
solution: `**Étape 1 — Factorisation** : $$E = \\left[(${this.formatPoly([a, b])}) - (${this.formatPoly([c, d])})\\right]\\left[(${this.formatPoly([a, b])}) + (${this.formatPoly([c, d])})\\right] = (${this.formatPoly([a - c, b - d])})(${this.formatPoly([a + c, b + d])})$$\n${[[a - c, b - d], [a + c, b + d]].some(([u, v]) => this.gcd(Math.abs(u), Math.abs(v)) > 1) ? "On pourrait encore mettre un nombre en facteur. Ce n'est pas utile pour résoudre l'équation : ce nombre n'est pas nul.\n" : ''}**Étape 2 — Produit nul** : $${this.formatPoly([a - c, b - d])} = 0$ ou $${this.formatPoly([a + c, b + d])} = 0$, soit $x = ${this._h3a_fr(s1[0], s1[1])}$ ou $x = ${this._h3a_fr(s2[0], s2[1])}$.\n**Conclusion** : la plus grande solution est $${this._h3a_fr(big[0], big[1])}$ (l'autre est $${this._h3a_fr(small[0], small[1])}$).`,
_v: { k: '3N2bis.solve4', a, b, c, d }
};
},
_h3a_N2bis_brevet4(t) {
let a, b, c, d, s, sqFirst, m, p;
do {
a = this.randInt(1, 5); b = this.randInt(-9, 9, [0]); c = this.randInt(1, 5); d = this.randInt(-9, 9, [0]);
s = this.randChoice([1, -1]); sqFirst = this.randChoice([true, false]);
m = sqFirst ? a + s * c : c + s * a; p = sqFirst ? b + s * d : d + s * b;
} while (this.gcd(a, Math.abs(b)) !== 1 || m === 0 || m * b === a * p || (a === c && b === d) || this.gcd(Math.abs(m), Math.abs(p)) !== 1);
const fp = x => this.formatPoly(x);
const F = `(${fp([a, b])})`, G = `(${fp([c, d])})`;
const op = s > 0 ? '+' : '-';
const GF = this.randChoice([true, false]) ? `${F}${G}` : `${G}${F}`;
const expr = sqFirst ? `${F}^2 ${op} ${GF}` : `${GF} ${op} ${F}^2`;
const k = sqFirst ? 1 : s, l = sqFirst ? s : 1;
const dev = [k * a * a + l * a * c, k * 2 * a * b + l * (a * d + b * c), k * b * b + l * b * d];
const r1 = [-b, a], r2 = [-p, m];
const lo = r1[0] / r1[1] <= r2[0] / r2[1] ? r1 : r2, hi = lo === r1 ? r2 : r1;
const ans = `(${this.fracAnswer(lo[0], lo[1])};${this.fracAnswer(hi[0], hi[1])})`;
return {
title: 'Défi : développer, factoriser, résoudre',
statement: `On considère $E = ${expr}$.\n**Résoudre l'équation $E = 0$. Donner les deux solutions sous la forme $(x_1 ; x_2)$ avec $x_1 < x_2$** (fractions irréductibles si besoin).`,
answer: ans,
placeholder: 'Ex : (-3/4;2)',
hint1: `Pour résoudre $E = 0$, la forme factorisée est la plus utile : mets $${F}$ en facteur, réduis le crochet, puis applique la propriété du produit nul.`,
hint2: "Rappel : $k^2 = k \\times k$, donc $k^2 + k \\times A = k(k + A)$ ; un produit est nul si et seulement si l'un au moins de ses facteurs est nul.",
solution: `**1. Développement** : $E = ${fp(dev)}$.\n**2. Factorisation** : $${F}$ est un facteur commun (car $${F}^2 = ${F}${F}$) : $$E = ${F}\\left[${sqFirst ? `${fp([a, b])} ${op} (${fp([c, d])})` : `${fp([c, d])} ${op} (${fp([a, b])})`}\\right] = ${F}(${fp([m, p])})$$\n**3. Produit nul** : $${fp([a, b])} = 0$ ou $${fp([m, p])} = 0$, soit $x = ${this._h3a_fr(r1[0], r1[1])}$ ou $x = ${this._h3a_fr(r2[0], r2[1])}$.\n**Conclusion** : les solutions sont $${this._h3a_fr(lo[0], lo[1])}$ et $${this._h3a_fr(hi[0], hi[1])}$.`,
_v: { k: '3N2bis.brevet4', a, b, c, d, s, sqFirst }
};
},
_h3a_N2bis_hidden4(t) {
let a, c, d, s;
do { a = this.randInt(1, 9); c = this.randInt(1, 5); d = this.randInt(-9, 9, [0]); s = this.randChoice([1, -1]); }
while (d === s * a);
const m = 1 + c, p = -s * a + d;
const g = this.gcd(m, Math.abs(p));
const X = `(${this.formatPoly([1, s * a])})`, R = this.formatPoly([m, p]), Rg = this.formatPoly([m / g, p / g]);
const fin = g > 1 ? `${g}${X}(${Rg})` : `${X}(${R})`;
return {
title: 'Défi : facteur commun caché dans $a^2 - b^2$',
statement: `On considère $H = x^2 - ${a * a} + ${X}(${this.formatPoly([c, d])})$.\nFactoriser **complètement** $H$. **Écrire la forme factorisée.**`,
answer: fin.replace(/\s+/g, ''),
answerType: 'factorisation',
hint1: `Commence par factoriser $x^2 - ${a * a}$ : un facteur commun avec le second terme apparaît. À la fin, vérifie qu'aucun facteur ne peut encore être factorisé.`,
hint2: "Rappel : $a^2 - b^2 = (a - b)(a + b)$, puis $k \\times A + k \\times B = k(A + B)$.",
solution: `**Étape 1** : $x^2 - ${a * a} = (x - ${a})(x + ${a})$.\n**Étape 2** : $$H = ${X}(${this.formatPoly([1, -s * a])}) + ${X}(${this.formatPoly([c, d])}) = ${X}\\left[${this.formatPoly([1, -s * a])} + ${this.formatPoly([c, d])}\\right]$$\n**Étape 3** : $H = ${X}(${R})$` + (g > 1 ? `, et $${R} = ${g}(${Rg})$.\n**Conclusion** : $$H = ${fin}$$` : `.\n**Conclusion** : la parenthèse $(${R})$ ne peut plus être factorisée, donc $$H = ${fin}$$`),
_v: { k: '3N2bis.hidden4', a, s, c, d }
};
},
_h3a_origN2bis(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const subType = this.randChoice(['facteur_k', 'facteur_x', 'facteur_kx', 'piege_un']);
if (subType === 'facteur_k') {
const k = this.randInt(2, 12);
const a = this.randInt(2, 9);
let b = this.randInt(1, 15);
while (this.gcd(a, b) > 1) { b = this.randInt(1, 15); }
const sign = this.randChoice(['+', '-']);
const term1 = k * a;
const term2 = k * b;
const correctStr = `$${k}(${a}x ${sign} ${b})$`;
const oppSign = sign === '+' ? '-' : '+';
return {
chapterId: 'N2bis',
tier: 1,
title: "Facteur commun numérique évident",
statement: `Factoriser complètement l'expression :\n$$A = ${term1}x ${sign} ${term2}$$`,
type: 'mcq',
options: [
correctStr,
`$${k}(${a}x ${oppSign} ${b})$`,
`$${k}x(${a} ${sign} ${b})$`,
`$${k}(${term1}x ${sign} ${term2})$`
],
correctIndex: 0,
explanations: [
`Exact ! $${k}$ est le plus grand diviseur commun : $${term1}x = ${k} \\times ${a}x$ et $${term2} = ${k} \\times ${b}$.`,
`Attention au signe dans la parenthèse : l'expression de départ a un signe « ${sign} ».`,
`Le second terme ($${term2}$) ne contient pas de $x$, on ne peut pas factoriser par $x$.`,
`Attention, il faut diviser chaque terme par le facteur commun $${k}$.`
],
hint1: `Trouve le plus grand nombre qui divise à la fois le coefficient de $${term1}x$ et le nombre $${term2}$.`,
hint2: `$${term1} = ${k} \\times ${a}$ et $${term2} = ${k} \\times ${b}$. Mets $${k}$ en facteur.`,
solution: `$$A = ${k} \\times ${a}x ${sign} ${k} \\times ${b} = ${k}(${a}x ${sign} ${b})$$`
};
} else if (subType === 'facteur_x') {
const a = this.randInt(2, 12);
let b = this.randInt(1, 18);
while (this.gcd(a, b) > 1) { b = this.randInt(1, 18); }
const sign = this.randChoice(['+', '-']);
const oppSign = sign === '+' ? '-' : '+';
const correctStr = `$x(${a}x ${sign} ${b})$`;
return {
chapterId: 'N2bis',
tier: 1,
title: "Facteur commun la lettre x",
statement: `Factoriser complètement l'expression :\n$$B = ${a}x^2 ${sign} ${b}x$$`,
type: 'mcq',
options: [
correctStr,
`$x(${a}x ${oppSign} ${b})$`,
`$x^2(${a} ${sign} ${b})$`,
`$${a}x(x ${sign} ${b})$`
],
correctIndex: 0,
explanations: [
`Parfait ! La lettre $x$ est commune aux deux termes : $${a}x^2 = x \\times ${a}x$ et $${b}x = x \\times ${b}$.`,
`Attention au signe, il doit être respecté.`,
`Le second terme n'a pas de $x^2$, on ne peut factoriser que par $x$.`,
`$${a}$ ne divise pas forcément $${b}$.`
],
hint1: "Chaque terme contient au moins la lettre $x$. Mets $x$ devant une parenthèse.",
hint2: `$${a}x^2 = x \\times ${a}x$ et $${b}x = x \\times ${b}$.`,
solution: `$$B = x \\times ${a}x ${sign} x \\times ${b} = x(${a}x ${sign} ${b})$$`
};
} else if (subType === 'facteur_kx') {
const k = this.randInt(2, 9);
const a = this.randInt(2, 7);
let b = this.randInt(1, 12);
while (this.gcd(a, b) > 1) { b = this.randInt(1, 12); }
const sign = this.randChoice(['+', '-']);
const term1 = k * a;
const term2 = k * b;
const correctStr = `$${k}x(${a}x ${sign} ${b})$`;
return {
chapterId: 'N2bis',
tier: 1,
title: "Facteur commun monôme kx",
statement: `Factoriser complètement l'expression :\n$$C = ${term1}x^2 ${sign} ${term2}x$$`,
type: 'mcq',
options: [
correctStr,
`$${k}(${a}x^2 ${sign} ${b}x)$`,
`$x(${term1}x ${sign} ${term2})$`,
`$${k}x^2(${a} ${sign} ${b})$`
],
correctIndex: 0,
explanations: [
`Brillant ! $${k}x$ est le facteur commun maximal : $${term1}x^2 = ${k}x \\times ${a}x$ et $${term2}x = ${k}x \\times ${b}$.`,
`On peut encore factoriser par $x$ ! La factorisation n'est pas maximale.`,
`On peut encore factoriser par $${k}$ ! Il faut extraire le plus grand facteur commun.`,
`Le second terme n'est pas en $x^2$, on ne peut pas sortir $x^2$.`
],
hint1: `Cherche à la fois le plus grand diviseur commun des coefficients de $${term1}x^2$ et de $${term2}x$, et la lettre $x$ commune aux deux termes.`,
hint2: `Le facteur commun maximal est $${k}x$.`,
solution: `$$C = ${k}x \\times ${a}x ${sign} ${k}x \\times ${b} = ${k}x(${a}x ${sign} ${b})$$`
};
} else {
const a = this.randInt(2, 15);
const sign = this.randChoice(['+', '-']);
const oppSign = sign === '+' ? '-' : '+';
const correctStr = `$${a}(x ${sign} 1)$`;
return {
chapterId: 'N2bis',
tier: 1,
title: "Piège fondamental : ne pas oublier le 1",
statement: `Factoriser complètement l'expression :\n$$D = ${a}x ${sign} ${a}$$`,
type: 'mcq',
options: [
correctStr,
`$${a}x$`,
`$${a}(x ${sign} ${a})$`,
`$${a}(x ${oppSign} 1)$`
],
correctIndex: 0,
explanations: [
`Excellent ! $${a} = ${a} \\times 1$. Lorsqu'on factorise par $${a}$, il reste le terme $+1$ ou $-1$.`,
`Erreur classique : si on remplace $${a}$ par rien, on perd un terme ! En redéveloppant $${a}x$, on ne retrouve pas l'expression initiale.`,
`En développant, on obtiendrait $${a}x ${sign} ${a * a}$ : il faut diviser chaque terme par $${a}$, et $${a} \\div ${a} = 1$.`,
`Attention au signe intérieur.`
],
hint1: `Rappelle-toi que $${a} = ${a} \\times 1$. Ne fais pas disparaître le deuxième terme !`,
solution: `$$D = ${a} \\times x ${sign} ${a} \\times 1 = ${a}(x ${sign} 1)$$`
};
}
} else if (t === 2) {
const subType = this.randChoice(['carre_x', 'carre_ax', 'carre_inv']);
if (subType === 'carre_x') {
const b = this.randInt(2, 16), x = this.randChoice(['x', 'x', 'x', 'y', 't', 'a']);
const b2 = b * b, envers = Math.random() < 0.3;
const correctStr = `$(${x} - ${b})(${x} + ${b})$`;
return {
chapterId: 'N2bis',
tier: 2,
title: "Identité remarquable : différence de deux carrés $x^2 - b^2$",
statement: `Factoriser complètement l'expression :\n$$E = ${envers ? `-${b2} + ${x}^2` : `${x}^2 - ${b2}`}$$`,
type: 'mcq',
options: [
correctStr,
`$(${x} - ${b})^2$`,
`$(${x} + ${b})^2$`,
`$(${x} - ${b2})(${x} + ${b2})$`
],
correctIndex: 0,
explanations: [
`Parfait ! $${x}^2 - ${b2} = ${x}^2 - ${b}^2 = (${x} - ${b})(${x} + ${b})$.`,
`Attention, $(${x}-${b})^2 = ${x}^2 - ${2*b}${x} + ${b2}$, il y aurait un double produit !`,
`Attention, $(${x}+${b})^2 = ${x}^2 + ${2*b}${x} + ${b2}$.`,
`Il faut prendre la racine carrée de $${b2}$, qui est $${b}$.`
],
hint1: envers ? `Écris d'abord le terme positif : $E = ${x}^2 - ${b2}$. Ce sont deux carrés que l'on soustrait : quel nombre a pour carré $${b2}$ ?` : `Ce sont deux carrés que l'on soustrait. Le premier est le carré de $${x}$ : quel nombre a pour carré $${b2}$ ?`,
solution: `$$E = ${x}^2 - ${b}^2 = (${x} - ${b})(${x} + ${b})$$`
};
} else if (subType === 'carre_ax') {
const a = this.randInt(2, 9);
let b = this.randInt(2, 15);
while (this.gcd(a, b) > 1) { b = this.randInt(2, 15); }
const a2 = a * a;
const b2 = b * b;
const correctStr = `$(${a}x - ${b})(${a}x + ${b})$`;
return {
chapterId: 'N2bis',
tier: 2,
title: "Différence de deux carrés avec coefficient $(ax)^2 - b^2$",
statement: `Factoriser complètement l'expression :\n$$F = ${a2}x^2 - ${b2}$$`,
type: 'mcq',
options: [
correctStr,
`$(${a}x - ${b})^2$`,
`$(${a2}x - ${b})(${a2}x + ${b})$`,
`$(${a}x - ${b2})(${a}x + ${b2})$`
],
correctIndex: 0,
explanations: [
`Exact ! $${a2}x^2 = (${a}x)^2$ et $${b2} = ${b}^2$. D'où $a^2 - b^2 = (${a}x - ${b})(${a}x + ${b})$.`,
`Attention, ce n'est pas un carré parfait (pas de double produit ici).`,
`Attention : la racine carrée de $${a2}x^2$ est $${a}x$, et non $${a2}x$.`,
`N'oublie pas de prendre la racine carrée de $${b2}$ qui vaut $${b}$.`
],
hint1: `Écris chaque terme sous la forme d'un carré : $${a2}x^2 = (${a}x)^2$ et $${b2} = ${b}^2$.`,
solution: `$$F = (${a}x)^2 - ${b}^2 = (${a}x - ${b})(${a}x + ${b})$$`
};
} else {
const a = this.randInt(2, 9);
let b = this.randInt(2, 15);
while (this.gcd(a, b) > 1) { b = this.randInt(2, 15); }
const a2 = a * a;
const b2 = b * b;
const correctStr = `$(${b} - ${a}x)(${b} + ${a}x)$`;
return {
chapterId: 'N2bis',
tier: 2,
title: "Différence de carrés inversée $b^2 - (ax)^2$",
statement: `Factoriser complètement l'expression :\n$$G = ${b2} - ${a2}x^2$$`,
type: 'mcq',
options: [
correctStr,
`$(${a}x - ${b})(${a}x + ${b})$`,
`$(${b} - ${a}x)^2$`,
`$(${b2} - ${a}x)(${b2} + ${a}x)$`
],
correctIndex: 0,
explanations: [
`Bravo ! Le premier terme est $${b2} = ${b}^2$ et le second est $(${a}x)^2$. On respecte l'ordre : $(${b} - ${a}x)(${b} + ${a}x)$.`,
`Attention à l'ordre des termes : $b^2 - a^2 = (b-a)(b+a)$, ce n'est pas $(a-b)(a+b)$.`,
`Attention au double produit qui n'existe pas ici.`,
`La racine de $${b2}$ est $${b}$.`
],
hint1: `Applique $u^2 - v^2 = (u - v)(u + v)$ avec $u = ${b}$ et $v = ${a}x$.`,
solution: `$$G = ${b}^2 - (${a}x)^2 = (${b} - ${a}x)(${b} + ${a}x)$$`
};
}
} else if (t === 3) {
let a, b;
do { a = this.randInt(1, 6); b = this.randInt(1, 9); } while (this.gcd(a, b) !== 1);
const signB = this.randChoice(['+', '-']);
const bVal = signB === '+' ? b : -b;
const commonStr = `${a === 1 ? '' : a}x ${signB} ${b}`;
const bad = (m, p) => p === 0 || this.gcd(Math.abs(m), Math.abs(p)) !== 1;
const op = this.randChoice(['plus', 'moins', 'carre']);
if (op === 'plus') {
const c = this.randInt(1, 6);
const d = this.randInt(1, 9);
const signD = this.randChoice(['+', '-']);
const dVal = signD === '+' ? d : -d;
const e = this.randInt(1, 6);
const f = this.randInt(1, 9);
const signF = this.randChoice(['+', '-']);
const fVal = signF === '+' ? f : -f;
const sumCoeffX = c + e;
const sumConst = dVal + fVal;
if (bad(sumCoeffX, sumConst) || (c === e && dVal === fVal)) return this._h3a_origN2bis(tier, mastery);
const reducedP2 = `${this.formatPoly([sumCoeffX, sumConst])}`;
const correctStr = `$(${commonStr})(${reducedP2})$`;
return {
chapterId: 'N2bis',
tier: 3,
title: "Facteur commun parenthèse avec addition",
statement: `Factoriser complètement l'expression :\n$$H = (${commonStr})(${c === 1 ? '' : c}x ${signD} ${d}) + (${commonStr})(${e === 1 ? '' : e}x ${signF} ${f})$$`,
type: 'mcq',
options: [
correctStr,
`$(${commonStr})^2(${reducedP2})$`,
`$(${commonStr})(${this.formatPoly([c + e, dVal - fVal])})$`,
`$(${commonStr})(${this.formatPoly([Math.abs(c - e) || c + e + 1, sumConst])})$`
],
correctIndex: 0,
explanations: [
`Brillant ! $(${commonStr})$ est le facteur commun. On rassemble dans les crochets : $[ (${c}x ${signD} ${d}) + (${e}x ${signF} ${f}) ] = (${reducedP2})$.`,
`Attention, le facteur commun $(${commonStr})$ n'est pas au carré lorsqu'on le met en facteur.`,
`Attention au calcul des constantes dans les crochets : $${dVal} + (${fVal}) = ${sumConst}$.`,
`Attention au calcul des termes en $x$ : $${c}x + ${e}x = ${sumCoeffX}x$.`
],
hint1: `Souligne le bloc commun $(${commonStr})$ présent dans les deux termes, puis ouvre un grand crochet.`,
hint2: `Rassemble : $(${commonStr}) [ (${c === 1 ? '' : c}x ${signD} ${d}) + (${e === 1 ? '' : e}x ${signF} ${f}) ]$, puis réduis l'intérieur.`,
solution: `$$H = (${commonStr}) [ (${c === 1 ? '' : c}x ${signD} ${d}) + (${e === 1 ? '' : e}x ${signF} ${f}) ]$$\n$$H = (${commonStr}) (${c === 1 ? '' : c}x + ${this.formatPoly([e, dVal])} ${this.formatSigned(fVal)}) = (${commonStr})(${reducedP2})$$`
};
} else if (op === 'moins') {
const c = this.randInt(3, 7);
const d = this.randInt(1, 9);
const signD = this.randChoice(['+', '-']);
const dVal = signD === '+' ? d : -d;
const e = this.randInt(1, c - 1);
const f = this.randInt(1, 9);
const signF = this.randChoice(['+', '-']);
const fVal = signF === '+' ? f : -f;
const diffCoeffX = c - e;
const diffConst = dVal - fVal;
if (bad(diffCoeffX, diffConst) || dVal + fVal === diffConst) return this._h3a_origN2bis(tier, mastery);
const reducedP2 = `${this.formatPoly([diffCoeffX, diffConst])}`;
const correctStr = `$(${commonStr})(${reducedP2})$`;
const wrongConst = dVal + fVal;
const wrongP2 = `${this.formatPoly([diffCoeffX, wrongConst])}`;
return {
chapterId: 'N2bis',
tier: 3,
title: "Facteur commun parenthèse avec soustraction",
statement: `Factoriser complètement l'expression :\n$$I = (${commonStr})(${c}x ${signD} ${d}) - (${commonStr})(${e === 1 ? '' : e}x ${signF} ${f})$$`,
type: 'mcq',
options: [
correctStr,
`$(${commonStr})(${wrongP2})$`,
`$(${commonStr})^2(${reducedP2})$`,
`$(${commonStr})(${this.formatPoly([c + e, diffConst])})$`
],
correctIndex: 0,
explanations: [
`Parfait ! Le signe moins devant la seconde parenthèse inverse tous ses signes à l'intérieur des crochets : $- (${e === 1 ? '' : e}x ${signF} ${f}) = -${e === 1 ? '' : e}x ${signF === '+' ? '-' : '+'} ${f}$.`,
`Piège classique du signe moins : $- (${e === 1 ? '' : e}x ${signF} ${f})$ change aussi le signe de la constante !`,
`On ne met pas le facteur commun au carré.`,
`Attention : on soustrait $${e}x$ de $${c}x$, on ne les additionne pas.`
],
hint1: `Mets $(${commonStr})$ en facteur : $(${commonStr}) [ (${c}x ${signD} ${d}) - (${e === 1 ? '' : e}x ${signF} ${f}) ]$.`,
hint2: `Attention au signe « - » devant la parenthèse intérieure : il change TOUS les signes intérieurs.`,
solution: `$$I = (${commonStr}) [ (${c}x ${signD} ${d}) - (${e === 1 ? '' : e}x ${signF} ${f}) ]$$\n$$I = (${commonStr}) (${c}x ${signD} ${d} - ${e === 1 ? '' : e}x ${signF === '+' ? '-' : '+'} ${f}) = (${commonStr})(${reducedP2})$$`
};
} else {
const c = this.randInt(1, 6);
const d = this.randInt(1, 9);
const signD = this.randChoice(['+', '-']);
const dVal = signD === '+' ? d : -d;
const sumCoeffX = a + c;
const sumConst = bVal + dVal;
if (bad(sumCoeffX, sumConst) || (c === a && dVal === bVal) || bVal - dVal === sumConst) return this._h3a_origN2bis(tier, mastery);
const reducedP2 = `${this.formatPoly([sumCoeffX, sumConst])}`;
const correctStr = `$(${commonStr})(${reducedP2})$`;
return {
chapterId: 'N2bis',
tier: 3,
title: "Facteur commun issu d'un carré $(ax+b)^2$",
statement: `Factoriser complètement l'expression :\n$$J = (${commonStr})^2 + (${commonStr})(${c === 1 ? '' : c}x ${signD} ${d})$$`,
type: 'mcq',
options: [
correctStr,
`$(${commonStr})(${c === 1 ? '' : c}x ${signD} ${d})$`,
`$(${commonStr})^2(1 + ${c === 1 ? '' : c}x ${signD} ${d})$`,
`$(${commonStr})(${this.formatPoly([a + c, bVal - dVal])})$`
],
correctIndex: 0,
explanations: [
`Bravo ! $(${commonStr})^2 = (${commonStr})(${commonStr})$. En factorisant par $(${commonStr})$, il reste $(${commonStr}) + (${c === 1 ? '' : c}x ${signD} ${d}) = (${reducedP2})$.`,
`Attention, il reste aussi une parenthèse $(${commonStr})$ issue du carré !`,
`On ne met pas le facteur au carré en factorisant.`,
`Attention à l'addition des constantes : $${bVal} + (${dVal}) = ${sumConst}$.`
],
hint1: `Écris d'abord $(${commonStr})^2$ sous la forme $(${commonStr})(${commonStr})$.`,
solution: `$$J = (${commonStr}) [ (${commonStr}) + (${c === 1 ? '' : c}x ${signD} ${d}) ] = (${commonStr})(${reducedP2})$$`
};
}
} else {
const subType = this.randChoice(['carre_moins_const', 'carre_moins_carre']);
if (subType === 'carre_moins_const') {
const a = this.randInt(2, 7);
const b = this.randInt(1, 9);
const signB = this.randChoice(['+', '-']);
const bVal = signB === '+' ? b : -b;
const c = this.randInt(2, 12);
const c2 = c * c;
const part1Const = bVal - c;
const part2Const = bVal + c;
if (this.gcd(a, Math.abs(part1Const)) !== 1 || this.gcd(a, Math.abs(part2Const)) !== 1) return this._h3a_origN2bis(tier, mastery);
const part1Str = `${this.formatPoly([a, part1Const])}`;
const part2Str = `${this.formatPoly([a, part2Const])}`;
const correctStr = `$(${part1Str})(${part2Str})$`;
return {
chapterId: 'N2bis',
tier: 4,
title: "Défi Seconde : Différence de carrés $(ax+b)^2 - c^2$",
statement: `Factoriser complètement l'expression :\n$$K = (${a}x ${signB} ${b})^2 - ${c2}$$`,
type: 'mcq',
options: [
correctStr,
`$(${this.formatPoly([a, bVal - c2])})(${this.formatPoly([a, bVal + c2])})$`,
`$(${this.formatPoly([a, bVal - c])})^2$`,
`$${this.formatPoly([a * a, 2 * a * bVal, bVal * bVal - c2])}$`
],
correctIndex: 0,
explanations: [
`Brillant ! Forme $u^2 - v^2 = (u - v)(u + v)$ avec $u = (${a}x ${signB} ${b})$ et $v = ${c}$ (car $${c2} = ${c}^2$).`,
`Attention, $${c2} = ${c}^2$, c'est $${c}$ qu'il faut retrancher et ajouter, pas $${c2}$.`,
`Ce n'est pas un carré d'une différence.`,
`C'est la forme développée, pas la forme factorisée !`
],
hint1: `Reconnais la forme $u^2 - v^2 = (u - v)(u + v)$ avec $u = (${a}x ${signB} ${b})$ et $v = ${c}$.`,
hint2: `Écris : $[ (${a}x ${signB} ${b}) - ${c} ][ (${a}x ${signB} ${b}) + ${c} ]$, puis calcule les constantes.`,
solution: `$$K = (${a}x ${signB} ${b})^2 - ${c}^2 = [ (${a}x ${signB} ${b}) - ${c} ][ (${a}x ${signB} ${b}) + ${c} ] = (${part1Str})(${part2Str})$$`
};
} else {
const a = this.randInt(3, 8);
const b = this.randInt(1, 9);
const signB = this.randChoice(['+', '-']);
const bVal = signB === '+' ? b : -b;
const c = this.randInt(1, a - 1);
const d = this.randInt(1, 9);
const signD = this.randChoice(['+', '-']);
const dVal = signD === '+' ? d : -d;
const part1X = a - c;
const part1Const = bVal - dVal;
const part2X = a + c;
const part2Const = bVal + dVal;
if (part1Const === 0 || part2Const === 0 || this.gcd(part1X, Math.abs(part1Const)) !== 1 || this.gcd(part2X, Math.abs(part2Const)) !== 1) return this._h3a_origN2bis(tier, mastery);
const part1Str = `${this.formatPoly([part1X, part1Const])}`;
const part2Str = `${this.formatPoly([part2X, part2Const])}`;
const correctStr = `$(${part1Str})(${part2Str})$`;
const wrongPart1Const = bVal + dVal;
const wrongPart1Str = `${this.formatPoly([part1X, wrongPart1Const])}`;
return {
chapterId: 'N2bis',
tier: 4,
title: "Défi Seconde : Différence de deux carrés $(ax+b)^2 - (cx+d)^2$",
statement: `Factoriser complètement l'expression :\n$$L = (${a}x ${signB} ${b})^2 - (${c === 1 ? '' : c}x ${signD} ${d})^2$$`,
type: 'mcq',
options: [
correctStr,
`$(${wrongPart1Str})(${part2Str})$`,
`$(${part1Str})^2$`,
`$${this.formatPoly([a * a - c * c, 0, bVal * bVal - dVal * dVal])}$`
],
correctIndex: 0,
explanations: [
`Exceptionnel ! $u^2 - v^2 = (u - v)(u + v)$ avec $u = (${a}x ${signB} ${b})$ et $v = (${c === 1 ? '' : c}x ${signD} ${d})$. Attention à bien inverser les signes dans $u - v$ !`,
`Piège du signe moins dans $u - v$ : $- (${c === 1 ? '' : c}x ${signD} ${d}) = -${c === 1 ? '' : c}x ${signD === '+' ? '-' : '+'} ${d}$.`,
`Ce n'est pas un carré parfait.`,
`Attention, $(u-v)(u+v)$ ne se résume pas à soustraire les termes au carré sans double produit.`
],
hint1: `Applique $u^2 - v^2 = (u - v)(u + v)$ avec $u = ${a}x ${signB} ${b}$ et $v = ${c === 1 ? '' : c}x ${signD} ${d}$.`,
hint2: "Fais très attention aux parenthèses dans les crochets : $[ u - v ][ u + v ]$.",
solution: `1. Formule : $u^2 - v^2 = (u - v)(u + v)$.\n2. Mise en crochets :\n$$L = [ (${a}x ${signB} ${b}) - (${c === 1 ? '' : c}x ${signD} ${d}) ][ (${a}x ${signB} ${b}) + (${c === 1 ? '' : c}x ${signD} ${d}) ]$$\n3. Suppression des parenthèses intérieures :\n$$L = (${a}x ${signB} ${b} - ${c === 1 ? '' : c}x ${signD === '+' ? '-' : '+'} ${d})(${a}x ${signB} ${b} + ${c === 1 ? '' : c}x ${signD} ${d})$$\n4. Réduction finale :\n$$L = (${part1Str})(${part2Str})$$`
};
}
}
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const pm = (n) => (n < 0 ? `- ${-n}` : `+ ${n}`);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_N2bis() {
const fausse = rnd(2, 4), a = rnd(1, 7), b = fausse === 2 ? 2 * rnd(2, 4) : rnd(3, 9), c = rnd(1, 9, fausse === 4 ? [a - b] : [a, b, b - a]);
const F = `(x + ${a})`, D = `(2x + ${b})`, k = [b - 1, b - c, b + c][fausse - 2], juste = `${F}(${fausse === 2 ? 2 : ''}x ${pm(k)})`;
return {
type: 'calcul', sujet: 'factoriser avec un signe moins', intro: `Voici la factorisation ${de(nom())}.`, fausse,
lignes: {
2: [`$${F}${D} - ${F}$`, `$= ${F}\\big[${D} - 0\\big]$`, `$= ${F}${D}$`],
3: [`$${F}${D} - ${F}(x + ${c})$`, `$= ${F}\\big[${D} - (x + ${c})\\big]$`, `$= ${F}(2x + ${b} - x + ${c})$`, `$= ${F}(x + ${b + c})$`],
4: [`$${F}${D} - ${F}(x - ${c})$`, `$= ${F}\\big[${D} - (x - ${c})\\big]$`, `$= ${F}(2x + ${b} - x + ${c})$`, `$= ${F} \\times ${2 + b + c}$`]
}[fausse],
pourquoi: {
2: `Le second terme est $${F} \\times 1$. Quand on met $${F}$ devant le crochet, il reste $1$, et non $0$.`,
3: `Le signe $-$ change **tous** les signes de la parenthèse : $-(x + ${c}) = -x - ${c}$.`,
4: '$2x - x$ n\'est pas égal à $2$ : quand on enlève un $x$ à deux $x$, il reste un $x$.'
}[fausse],
correction: `$${{ 2: `${F}\\big[${D} - 1\\big]`, 3: `${F}(2x + ${b} - x - ${c})`, 4: `${F}(2x + ${b} - x + ${c})` }[fausse]} = ${juste}$.`,
demande: 'Quelle est la forme factorisée juste ?', reponse: juste.replace(/ /g, ''), plus: { answerType: 'factorisation', placeholder: 'Par exemple (x + 2)(x - 5)' },
indice: 'Teste les lignes avec $x = 0$.', indice2: 'Contrôle trois points : ce qui reste de chaque terme dans le crochet, les signes, puis la réduction.'
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = G.atelier.rnd;
const pick = G.atelier.pick;
const tire = G.atelier.tire;
const cherche = G.atelier.cherche;
const nb = G.atelier.nb;
const poly = G.atelier.poly;
const repPoly = G.atelier.repPoly;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const ordre = G.atelier.ordre;
const C = G.atelierFigures.C;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const rect = G.atelierFigures.rect;
const polygone = G.atelierFigures.polygone;
const cercle = G.atelierFigures.cercle;
const point = G.atelierFigures.point;
const droit = G.atelierFigures.droit;
const fig = G.atelierFigures.fig;
const BLEU = { fond: C.bleu, f: 0.2, w: 1.8 }, ORANGE = { fond: C.orange, f: 0.25, w: 1.8 }, OTE = { c: C.gris, w: 1.6, d: '5 4' };
const gros = (x, y, s, o) => T(x, y + 6, s, Object.assign({ t: 17 }, o));
const mesure = (x1, y1, x2, y2) => { const o = { c: C.gris, w: 1.6 }, h = y1 === y2 ? 5 : 0, v = 5 - h; return L(x1, y1, x2, y2, o) + L(x1 - v, y1 - h, x1 + v, y1 + h, o) + L(x2 - v, y2 - h, x2 + v, y2 + h, o); };
const signes = (f) => f.replace(/\\[a-z]+/g, 'x').replace(/[\s{}^$]/g, '').length;
const tenir = (s) => s.replace(/\$\$[^$]+\$\$|\$[^$]+\$/g, (f) => (f[1] === '$' || signes(f) < 14 ? f : `$${f.slice(1, -1).split(' = ').map((m) => (signes(m) < 22 ? `{${m}}` : m.replace(/\([^()]*\)(\^2)?/g, '{$&}').replace(/\[[^[\]]*\]/g, '{$&}'))).join(' = ')}$`));
const exo = (q) => G.atelier.exo(Object.assign(q, { hint1: tenir(q.hint1), hint2: tenir(q.hint2), solution: tenir(q.solution) }));
const suite = (...l) => `\n\n$$\\begin{aligned} & ${l.join(' \\\\ & = ')} \\end{aligned}$$\n\n`;
const plusieurs = (o, vraies, fausses, erreurs = []) => {
const q = multi(Object.assign(o, { propositions: [[vraies, true], [fausses, false]].flatMap(([l, v]) => l.map(([t, p]) => ({ t: t.includes('$') ? t : `$${t}$`, v, p: tenir(p) }))) }));
const lues = [...q.statement.matchAll(/\*\*([A-E])\.\*\* ([^\n]*)/g)].map((m) => [m[1], m[2], q.answer.includes(m[1])]);
q.fautes = erreurs.map(([garde, m]) => ({ a: lues.filter(([, t, v]) => garde(t, v)).map((x) => x[0]).join(''), m })).filter((f, i, l) => f.a && f.a !== q.answer && l.findIndex((g) => g.a === f.a) === i);
return q;
};
const avec = (forme, m) => [(t, v) => v || forme.test(t), m];
const CHAQUE = 'Regarde le signe $-$ placé devant la parenthèse : il change le signe de **tous** ses termes, pas seulement du premier.';
const DEUX = 'Tu as pris le carré de la différence. $a^2 - b^2$ n\'est pas égal à $(a - b)^2$ : c\'est un produit de deux facteurs **différents**, $a - b$ et $a + b$.';
const RESTE = 'Le carré est un produit de deux facteurs égaux. Quand l\'un est mis devant, l\'autre reste dans le crochet : il ne devient pas $1$.';
const racine = (n) => n > 1 && `Le carré de $${n}$ n'est pas $${n}$. Cherche le nombre positif qui a pour carré $${n}$.`;
const lin = (t) => { const m = t.replace(/\s/g, '').match(/^(-?\d*)x([+-]\d+)?$/); return [m[1] === '-' ? -1 : +(m[1] || 1), +(m[2] || 0)]; };
const prod = (...l) => l.map((f) => `(${repPoly(f)})`).join('');
const paire = (o, f, g) => `(${[f, g].sort((u, v) => v[1] / v[0] - u[1] / u[0]).map(([a, b]) => o.fraction(-b, a)).join(';')})`;
const cote = (t) => { const l = [...t.replace(/(\([^)]*\))\^2/, '$1$1').matchAll(/\(([^)]*)\)/g)].map((m) => lin(m[1])); return l.length > 1 ? l : [...l, [0, 1]]; };
const P = '\\((-?\\d*x(?: [+-] \\d+)?)\\)', TERME = `(${P}(?:\\^2|${P})?)`.replace(/\((-)/g, '(?:$1');
const forme = (t) => new RegExp(`^${t.replace(/[\^+]/g, '\\$&').replace(/P/g, P).replace(/N/g, '(\\d+)')}$`);
const REGLES = [
[/^-?\d*x [+-] \d+$|^\d*x\^2 [+-] \d*x$/, (m, q) => {
const l = q.answer.match(/^(-?\d*)(x?)\((\d*)x([+-]\d+)\)$/); if (!l) return [];
const [, K, X, A, B] = l, k = +(K || 1), a = +(A || 1), b = +B, e = (u, v) => `${K}${X}${prod([u, v])}`;
const divise = (n) => k !== 1 && `Développe ton résultat : le ${n} terme ne convient pas. Il faut diviser **chaque** terme par $${K}${X}$.`;
return [[e(a, k * b), divise('second')], [e(k * a, b), k > 0 && divise('premier')],
[k < 0 && e(a, -b), 'Quand on met un nombre négatif en facteur, **tous** les signes changent dans la parenthèse. Contrôle en développant.'],
[b * b === 1 && `${K}${X}(${repPoly([a, 0])})`, `Le second terme a disparu. Quand on met $${K}${X}$ en facteur dans $${K}${X}$, que reste-t-il ? Contrôle en développant.`],
[X && a + b && `${K}x(${a}${B})`, 'Développe ton résultat : il ne contient pas de $x^2$. Comme $x^2 = x \\times x$, il doit rester un $x$ dans la parenthèse.'],
[X && a + b && `${K}x(${repPoly([a, 0])}${b > 0 ? '+' : ''}${repPoly([b, 0])})`, 'Développe ton résultat : tous ses termes sont en $x^2$. Dans l\'énoncé, l\'un des deux termes ne contient qu\'un seul $x$.']];
}],
[/^(\d*)x\^2 - (\d+)$|^(\d+) - (\d*)x\^2$/, ([, m1, n1, n2, m2]) => {
const M = +(m1 || m2 || 1), N = +(n1 || n2), m = Math.sqrt(M), p = Math.sqrt(N), d = (u, v, inverse) => { const l = [repPoly([u, 0]), v]; if (!n1 !== !!inverse) l.reverse(); return `(${l.join('-')})(${l.join('+')})`; };
const coef = `$(${M}x)^2$ n'est pas égal à $${M}x^2$ : le nombre $${M}$ est aussi élevé au carré. Quelle expression a pour carré $${M}x^2$ ?`;
return [[`${prod([m, -p])}^2`, DEUX], [`${prod([m, p])}^2`, 'Tu as écrit un carré. Développe-le : il donne un terme en $x$, alors qu\'il n\'y en a pas dans l\'expression de départ.'],
[d(m, p, true), 'Développe ton produit : tu trouves l\'opposé de l\'expression. Dans $(a - b)(a + b)$, c\'est le carré de $b$ qui est soustrait.'],
[M > 1 && d(M, p), coef], [M > 1 && d(M, N), coef], [d(m, N), racine(N)]];
}],
[forme('N^2 - N^2'), ([, u, v]) => {
const a = +u, b = +v, un = 'Tu as trouvé un seul des deux facteurs. $a^2 - b^2$ est le produit de $a - b$ par $a + b$.';
return [[String((a - b) ** 2), DEUX], [String(a - b), un], [String(a + b), un], [String(2 * a - 2 * b), `Tu as multiplié chaque nombre par $2$. Le carré de $${a}$, c'est $${a} \\times ${a}$.`], [String(a * a + b * b), 'Tu as ajouté les deux carrés. Relis le signe qui les sépare.']];
}],
[forme('P^2 - N'), ([, f, n]) => {
const [a, b] = lin(f), c = Math.sqrt(n);
return [[`${prod([a, b - c])}^2`, DEUX], [prod([a, b - n], [a, +n + b]), racine(+n)], [prod([a, -c], [a, c]), `C'est toute la parenthèse qui est au carré. Dans $a - b$ et $a + b$, la lettre $a$ remplace donc $${f}$ en entier.`]];
}],
[forme('P^2 - P^2'), ([, f, g], q, o) => {
const [a, b] = lin(f), [c, d] = lin(g), R = [a - c, b - d], S = [a + c, b + d], faux = [a - c, b + d], [u, v] = [R, S].map((z) => o.fraction(-z[1], z[0]));
return /solution/.test(q.statement) ? [[u === q.answer ? v : u, 'C\'est bien une solution de l\'équation, mais pas la plus grande. L\'autre facteur s\'annule pour une autre valeur de $x$.'], [o.fraction(-faux[1], faux[0]), CHAQUE]]
: [[prod(faux, S), CHAQUE], [`${prod(R)}^2`, DEUX]];
}],
[forme('x^2 - N + PP'), ([, n, f, g]) => {
const F = lin(f), [c, d] = lin(g);
return [[prod(F, [c + 1, d + F[1]]), `$x^2 - ${n}$ est le produit de deux parenthèses différentes. Quand $${f}$ est mis en facteur, c'est l'autre qui reste.`], [prod(F, [c, d]), `Ton résultat ne tient pas compte de $x^2 - ${n}$. Commence par factoriser cette différence de deux carrés.`]];
}],
[new RegExp(`^${TERME} ([+-]) ${TERME}$`), ([, g, signe, h], q, o) => {
const U = cote(g), V = cote(h), F = U.find((u) => V.some((v) => v.join() === u.join())); if (!F) return [];
const autre = (l) => l[l.findIndex((u) => u.join() === F.join()) ? 0 : 1], G1 = autre(U), H = autre(V), s = signe === '-' ? -1 : 1, seul = [G1, H].findIndex((u) => !u[0]), deux = s < 0 && seul < 0, pair = /solutions/.test(q.statement);
const ajout = (u, v, e = s) => [u[0] + e * v[0], u[1] + e * v[1]], R = ajout(G1, H);
const faux = [[deux && [R[0], G1[1] + H[1]], CHAQUE], [seul >= 0 && [G1, H][1 - seul], `Le terme $${poly(F)}$, écrit tout seul, a disparu. C'est ce terme multiplié par $1$ : que reste-t-il quand il est mis en facteur ?`],
[/\^2/.test(g) && ajout([0, 1], H), RESTE], [/\^2/.test(h) && ajout(G1, [0, 1]), RESTE], [deux && ajout(G1, H, 1), 'Tu as ajouté ce qui reste des deux termes. Dans l\'énoncé, le second terme est soustrait : dans le crochet aussi.']].map(([r, t]) => [r && r[0] && (pair ? paire(o, F, r) : prod(F, r)), t]);
return pair ? faux : [...faux, [s < 0 && H[0] === 1 && G1[0] > 1 && G1[0] + R[1] > 1 && `${G1[0] + R[1]}${prod(F)}`, `Dans le crochet, $${G1[0]}x - x$ n'est pas égal à $${G1[0]}$ : quand on enlève un $x$, il en reste encore.`],
[prod(F, F, R), 'Le facteur commun ne s\'écrit qu\'une fois devant le crochet : $3 \\times 5 + 3 \\times 2 = 3 \\times (5 + 2)$.'],
...[G1[1] - H[1], H[1] - G1[1], -G1[1] - H[1]].filter((c) => !deux || c !== G1[1] + H[1]).map((c) => [prod(F, [R[0], c]), 'Le terme en $x$ du crochet est juste. Reprends le calcul des nombres sans $x$, avec leurs signes.'])];
}]
];
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_N2bis(q, o) {
if (q.fautes || q.options || /^[A-F]+$/.test(q.answer) || !/factoris|résou/i.test(q.statement)) return [];
if (/^Vrai ou faux/.test(q.title)) return [{ a: q.answer === 'vrai' ? 'faux' : 'vrai', m: 'Développe le membre de droite, puis compare-le au membre de gauche : le terme en $x$, le nombre et les signes doivent être les mêmes.' }];
if (/^Trouver l'erreur/.test(q.title)) {
const bon = +q.answer, avant = 'Cette ligne est juste : son résultat est le même qu\'à la ligne précédente. Continue la lecture.', apres = 'Cette ligne est fausse, mais elle réduit bien la précédente. On cherche la **première** ligne fausse : remonte dans le calcul.';
return [1, 2, 3, 4].filter((n) => n !== bon && q.statement.includes(`Ligne ${n}*`)).map((n) => ({ a: String(n), m: n === 1 ? 'La ligne 1 est l\'expression à factoriser : c\'est le point de départ, elle ne contient encore aucun calcul.' : n < bon ? avant : apres }));
}
const e = (q.statement.match(/(?:\$\$(?:[A-Z] = )?|l'expression \$(?:[A-Z] = )?|On considère \$[A-Z] = |Ligne 1\*\* : \$)([^$]+)\$/) || ['', ''])[1].trim();
for (const [forme, regle] of REGLES) {
const m = e.match(forme); if (!m) continue;
const l = regle(m, q, o).filter(([a, t]) => a && t).map(([a, t]) => ({ a, m: t })), pareil = (a, b) => window.MathsFautes.isSame(a, b, q);
return l.filter((f) => !pareil(f.a, q.answer) && l.every((g) => g.m === f.m || !pareil(f.a, g.a)));
}
return [];
},
familles_N2bis() {
return {
1: [
() => {
const [a, b, c, d, k] = tire([2, 3, 4, 5, 6, 7, 8, 9], 5), n = rnd(1, 3);
const produits = [
[`${k}(x + ${a})`, `La dernière opération est une multiplication : $${k}$ fois la parenthèse.`],
[`x(x - ${b})`, `La dernière opération est une multiplication : $x$ fois la parenthèse.`],
[`(x + ${c})(x - ${d})`, 'La dernière opération multiplie les deux parenthèses.'],
[`(x + ${b})^2`, `Un carré est un produit : c'est $(x + ${b})(x + ${b})$.`],
[`(x - ${a}) \\times ${k}`, `La dernière opération est une multiplication : la parenthèse fois $${k}$.`]
];
const sommes = [
[`${k}(x + ${a}) + ${c}`, `La dernière opération ajoute $${c}$ : c'est une somme.`],
[`x(x - ${b}) - ${d}`, `La dernière opération soustrait $${d}$ : c'est une différence.`],
[`${c} + ${k}(x - ${d})`, 'La multiplication est prioritaire, l\'addition se fait en dernier : c\'est une somme.'],
[`(x + ${a}) + (x - ${d})`, 'La dernière opération ajoute les deux parenthèses : c\'est une somme.'],
[`x^2 + ${b}x`, `La dernière opération ajoute $x^2$ et $${b}x$ : c'est une somme.`],
[`(x + ${c})^2 - ${a}`, `La dernière opération soustrait $${a}$ : c'est une différence.`]
];
return plusieurs({
titre: 'Somme ou produit ?', competence: 'Reconnaître une forme factorisée', sujet: 'Une expression est factorisée quand elle est écrite comme un **produit**.', question: 'Quelles expressions sont des produits ?',
indice: 'Imagine le calcul avec un nombre à la place de $x$. Quelle opération ferais-tu en **dernier** ?',
indice2: `Il y a ${['un seul produit', 'deux produits', 'trois produits'][n - 1]}. Des parenthèses ne suffisent pas : elles peuvent être ajoutées, ou suivies d'une addition.`
}, tire(produits, n), tire(sommes, 4 - n), [
[(t) => /\(/.test(t), 'Tu as gardé toutes les expressions qui ont des parenthèses. Cela ne suffit pas : regarde quelle opération se fait en dernier.'],
[(t, v) => v && !/\^2\$/.test(t), 'Tout ce que tu as gardé est juste, mais il manque un produit. Un carré, c\'est un nombre multiplié par lui-même.'],
...[/\) \+ \d/, /^\$x\(.*\) - \d/, /^\$\d \+/, /\^2 - /].map((f) => avec(f, 'L\'un de tes choix contient un produit, mais aussi un nombre ajouté ou soustrait. Quelle opération se fait en dernier ?')),
avec(/\) \+ \(/, 'Dans l\'un de tes choix, les deux parenthèses sont ajoutées, et non multipliées : regarde le signe écrit entre elles.'),
avec(/^\$x\^2 \+/, 'Dans l\'un de tes choix, les deux termes sont des produits, mais on les ajoute. Quelle opération se fait en dernier ?')
]);
},
() => {
const enX = rnd(1, 3) === 1, k = rnd(3, 9), [a, b] = cherche(() => [rnd(1, 6), rnd(2, 9)], ([u, v]) => G.gcd(u, v) === 1);
const ax = a === 1 ? 'x' : `${a}x`, h = enX ? 'x' : String(k), A = enX ? `${ax}^2` : `${k * a}x`, B = enX ? `${b}x` : String(k * b), dit = (s) => s.replace('^2', '²');
const figure = fig(`Rectangle de hauteur ${h} cm, partagé en deux morceaux. Aire du morceau bleu : ${dit(A)} cm². Aire du morceau orange : ${dit(B)} cm². Largeur totale : inconnue.`,
rect(0, 0, 146, 78, BLEU) + rect(146, 0, 104, 78, ORANGE) + gros(73, 39, `${dit(A)} cm²`) + gros(198, 39, `${dit(B)} cm²`) + gros(-8, 39, `${h} cm`, { a: 'end' }) + mesure(0, 94, 250, 94) + gros(125, 112, '?'));
return exo({
title: 'La largeur cachée d\'un rectangle', skill: 'Factoriser pour retrouver une longueur', answerType: 'developpement', answer: `${ax}+${b}`, placeholder: 'Ex. : 4x+7',
statement: `L'aire de chaque morceau est écrite à l'intérieur.${figure}**Quelle est la largeur totale du rectangle, en cm ?** Écrire une expression en fonction de $x$.`,
hint1: 'Cherche la largeur de chaque morceau : par quoi faut-il multiplier la hauteur pour trouver son aire ?',
hint2: `Morceau bleu : $${h} \\times ${ax} = ${A}$, sa largeur est donc $${ax}$ cm. Fais de même avec le morceau orange.`,
solution: `L'aire de chaque morceau est le produit de la hauteur par sa largeur.\n\n- Morceau bleu : $${A} = ${h} \\times ${ax}$. Sa largeur est $${ax}$.\n- Morceau orange : $${B} = ${h} \\times ${b}$. Sa largeur est $${b}$.\n\nLa largeur totale est **$${ax} + ${b}$** (en cm).\n\n**L'aire du grand rectangle a donc deux écritures** : $${A} + ${B} = ${h}(${ax} + ${b})$. On a factorisé.`,
fautes: [
{ a: `${A}+${B}`, m: 'Cette expression est l\'aire totale. On cherche la largeur : l\'aire est le produit de la hauteur par la largeur.' },
{ a: enX ? `${ax}^2+${b}` : [`${ax}+${k * b}`, `${k * a}x+${b}`], m: 'Tu as cherché la largeur d\'un seul morceau, et gardé l\'aire de l\'autre. La hauteur est la même pour les deux morceaux.' },
{ a: `${a + b}x`, m: `${enX ? 'Vérifie la largeur du morceau orange. Ensuite, un' : 'Un'} terme en $x$ et un nombre ne se regroupent pas en un seul terme : la somme des deux largeurs reste une somme.` }
]
});
},
() => {
const k = cherche(() => rnd(12, 98), (n) => n % 10 > 0), N = pick([10, 100, 100, 100, 1000]), b = cherche(() => rnd(2, 48), (n) => n % 10 > 0 && n !== k && 100 - n !== k), cas = rnd(0, 3);
const [calcul, detail, parenthese, fautes] = [
() => [`${k} \\times ${nb(N - 1)} + ${k}`, `${k} \\times ${nb(N - 1)} + ${k} \\times 1`, `(${nb(N - 1)} + 1)`, [
[k * (N - 1), 'Tu as calculé le premier terme seulement : il reste un terme à ajouter.'],
[k * (N - 1 + k), `Le second terme s'écrit $${k} \\times 1$ : dans la parenthèse, il laisse $1$, et non $${k}$.`]]],
() => [`${k} \\times ${nb(N + 1)} - ${k}`, `${k} \\times ${nb(N + 1)} - ${k} \\times 1`, `(${nb(N + 1)} - 1)`, [
[k * (N + 1), 'Tu as calculé le premier terme seulement : il reste un terme à soustraire.'],
[N + 1, `Tu as retiré le facteur $${k}$ au lieu de soustraire un terme. Écris le second terme sous la forme $${k} \\times 1$.`]]],
() => [`${k} \\times ${100 - b} + ${k} \\times ${b}`, null, `(${100 - b} + ${b})`, [
[2 * k * 100, `Tu as ajouté aussi les deux facteurs $${k}$. Le facteur commun s'écrit une seule fois devant la parenthèse.`],
[k * k * 100, `Tu as multiplié les deux facteurs $${k}$ entre eux. Le facteur commun s'écrit une seule fois devant la parenthèse.`]]],
() => [`${k} \\times ${100 + b} - ${k} \\times ${b}`, null, `(${100 + b} - ${b})`, [
[k * (100 + 2 * b), 'Entre les deux produits, il y a une soustraction : dans la parenthèse aussi.'],
[100, `Le facteur commun $${k}$ ne disparaît pas : il reste devant la parenthèse.`]]]
][cas]();
const resultat = k * (cas < 2 ? N : 100);
return exo({
title: 'Calculer de tête avec un facteur commun', skill: 'Factoriser pour calculer', answer: String(resultat), placeholder: 'Un nombre',
statement: `Calculer **de tête**, sans poser d'opération :\n\n$$${calcul}$$`,
hint1: 'Un même nombre est un facteur des deux termes. Écris-le devant une parenthèse, et regarde ce qui reste.',
hint2: `${cas < 2 ? `Le second terme est $${k}$, soit $${k} \\times 1$. ` : ''}Le calcul devient $${k} \\times ${parenthese}$.`,
solution: `Le facteur commun est $${k}$${cas < 2 ? `, car $${k} = ${k} \\times 1$` : ''}.${suite(calcul, ...(detail ? [detail] : []), `${k} \\times ${parenthese}`, `${k} \\times ${nb(cas < 2 ? N : 100)}`, nb(resultat))}Le résultat est **$${nb(resultat)}$**. Factoriser donne ici une multiplication facile.`,
fautes: fautes.map(([a, m]) => ({ a: String(a), m }))
});
}
],
2: [
() => {
const [a, b, c, d, e] = tire([2, 3, 4, 5, 6, 7, 8, 9], 5), m = rnd(2, 5), p = cherche(() => rnd(2, 9), (u) => G.gcd(u, m) === 1), n = rnd(1, 3);
const oui = [
[`x^2 - ${a * a}`, `C'est le carré de $x$ moins le carré de $${a}$ : on obtient $(x - ${a})(x + ${a})$.`],
[`${b * b} - x^2`, `C'est le carré de $${b}$ moins le carré de $x$ : on obtient $(${b} - x)(${b} + x)$.`],
[`${m * m}x^2 - ${p * p}`, `$${m * m}x^2 = (${m}x)^2$ et $${p * p} = ${p}^2$ : on obtient $(${m}x - ${p})(${m}x + ${p})$.`],
[`(x + ${c})^2 - ${d * d}`, `C'est le carré de $x + ${c}$ moins le carré de $${d}$ : on obtient $(${poly([1, c - d])})(x + ${c + d})$.`],
[`-${e * e} + x^2`, `C'est aussi $x^2 - ${e * e}$ : on obtient $(x - ${e})(x + ${e})$.`],
[`1 - ${m * m}x^2`, `$1 = 1^2$ et $${m * m}x^2 = (${m}x)^2$ : on obtient $(1 - ${m}x)(1 + ${m}x)$.`]
];
const non = [
[`x^2 + ${c * c}`, `C'est une **somme** de deux carrés, pas une différence.`],
[`x^2 - ${d * d}x`, `$${d * d}$ est un carré, mais $${d * d}x$ n'en est pas un. Ici, on factorise avec le facteur commun $x$.`],
[`(x - ${b})^2`, 'C\'est le carré d\'une différence, et non une différence de deux carrés.'],
[`-x^2 - ${e * e}`, `Les deux carrés ont le même signe : c'est l'opposé de la somme $x^2 + ${e * e}$.`]
];
return plusieurs({
titre: 'Différence de deux carrés, ou non ?', competence: 'Reconnaître une différence de deux carrés', sujet: 'On veut factoriser avec cette égalité :\n\n$$a^2 - b^2 = (a - b)(a + b)$$', question: 'Quelles expressions sont des différences de deux carrés ?',
indice: 'Il faut deux carrés, et un signe $-$ entre les deux. L\'ordre des termes peut changer.',
indice2: `Il faut garder $${n}$ expression${n > 1 ? 's' : ''}. Pour chaque terme, demande-toi : c'est le carré de quoi ?`
}, tire(oui, n), tire(non, 4 - n), [
avec(/^\$x\^2 \+/, 'Parmi tes choix, il y a une **somme** de deux carrés. L\'égalité ne sert que pour une différence.'),
avec(/^\$\(x - \d+\)\^2\$$/, 'Tu as gardé le carré d\'une différence. Compare $(5 - 2)^2 = 9$ et $5^2 - 2^2 = 21$ : ce ne sont pas les mêmes calculs.'),
avec(/\dx\$$/, 'Dans l\'un de tes choix, un terme contient $x$ sans exposant : son nombre est un carré, mais pas le terme entier.'),
avec(/^\$-x/, 'Dans l\'un de tes choix, les deux carrés sont soustraits : chacun a un signe moins devant lui. Dans une différence, un seul est soustrait.'),
[(t, v) => v && !/^\$-/.test(t), 'Tes choix sont justes, mais il en manque un. L\'ordre des termes peut changer : $-4 + y^2 = y^2 - 4$.']
]);
},
() => {
const b = rnd(2, 9), cas = rnd(0, 3), X = 124, B = 38;
const [dit, dessin, pourquoi] = [
() => [`Un carré de côté x. Dans un coin, un carré de côté ${b} est enlevé. La partie bleue est tout ce qui reste.`,
rect(X - B, X - B, B, B, OTE) + polygone([[0, 0], [X, 0], [X, X - B], [X - B, X - B], [X - B, X], [0, X]], BLEU) + gros(X + 15, X - B / 2, b) + gros(X - B / 2, X + 14, b),
`On enlève un carré de côté $${b}$ à un carré de côté $x$. L'aire bleue est $x^2 - ${b * b}$. C'est une différence de deux carrés : $x^2 - ${b * b} = (x - ${b})(x + ${b})$.`],
() => [`Un carré de côté x. À droite et en bas, on enlève une bande de largeur ${b}. La partie bleue est le carré qui reste.`,
rect(0, 0, X, X, OTE) + rect(0, 0, X - B, X - B, BLEU) + gros(X + 15, X - B / 2, b) + gros(X - B / 2, X + 14, b),
`La partie bleue est un carré. Son côté est $x - ${b}$, donc son aire est $(x - ${b})(x - ${b}) = (x - ${b})^2$.`],
() => [`Un carré de côté x. À droite, on enlève une bande de largeur ${b}, sur toute la hauteur. La partie bleue est le rectangle qui reste.`,
rect(0, 0, X, X, OTE) + rect(0, 0, X - B, X, BLEU) + gros(X - B / 2, X + 14, b),
`La partie bleue est un rectangle. Sa hauteur est $x$ et sa largeur $x - ${b}$, donc son aire est $x(x - ${b})$.`],
() => [`Un carré de côté x, prolongé à droite par une bande de largeur ${b}, sur toute la hauteur. La partie bleue est le rectangle entier.`,
rect(0, 0, X + B, X, BLEU) + L(X, 0, X, X, { c: C.gris, w: 1.6, d: '5 4' }) + gros(X + B / 2, X + 14, b),
`La partie bleue est un rectangle. Sa hauteur est $x$ et sa largeur $x + ${b}$, donc son aire est $x(x + ${b})$.`]
][cas]();
const choix = [
[`$(x - ${b})(x + ${b})$`, `$(x - ${b})(x + ${b})$ se développe en $x^2 - ${b * b}$ : c'est un carré de côté $x$ auquel on enlève un petit carré de côté $${b}$.`],
[`$(x - ${b})^2$`, `$(x - ${b})^2$ est l'aire d'un carré de côté $x - ${b}$. La partie bleue n'est pas ce carré.`],
[`$x(x - ${b})$`, `$x(x - ${b})$ est l'aire d'un rectangle de côtés $x$ et $x - ${b}$. La partie bleue n'est pas ce rectangle.`],
[`$x(x + ${b})$`, `$x(x + ${b})$ est l'aire d'un rectangle de côtés $x$ et $x + ${b}$. La partie bleue n'est pas ce rectangle.`]
];
return qcm({
title: 'Quelle écriture pour l\'aire bleue ?', skill: 'Associer une aire et une expression factorisée', bon: choix[cas][0], faux: choix.filter((c, i) => i !== cas),
statement: `Les longueurs sont en cm. En pointillés : ${cas === 3 ? 'le bord du carré de départ' : 'ce qui est enlevé'}.${fig(dit, mesure(0, -10, X, -10) + gros(X / 2, -25, 'x') + mesure(-10, 0, -10, X) + gros(-24, X / 2, 'x') + dessin)}Quelle expression donne l'aire de la partie bleue, en cm² ?`,
hint1: 'Écris d\'abord cette aire à ta façon : un seul rectangle, ou un carré moins un autre morceau ?',
hint2: ['Aire du grand carré moins aire du petit carré : quelle propriété permet de factoriser cette différence ?', `La partie bleue est un carré. Calcule son côté à partir de $x$ et de $${b}$.`, `La partie bleue est un rectangle de hauteur $x$. Calcule sa largeur à partir de $x$ et de $${b}$.`, `La partie bleue est un rectangle de hauteur $x$. Calcule sa largeur à partir de $x$ et de $${b}$.`][cas],
solution: tenir(`${pourquoi}\n\nLa bonne expression est **${choix[cas][0]}**.`)
});
},
() => {
const carre = rnd(0, 1), k = rnd(2, 5);
let A, etapes, retenir;
if (carre) {
const [a, b] = cherche(() => [rnd(1, 9), rnd(2, 9)], ([u, v]) => (v - u) % 2 === 0 && u !== v && u % 2 === 1), m = (b - a) / 2, p = (a + b) / 2, f = (u) => `x ${u < 0 ? '-' : '+'} ${Math.abs(u)}`;
A = `(2x + ${a})^2 - ${b * b}`;
etapes = [`Comme $${b * b} = ${b}^2$, on reconnaît $a^2 - b^2$, avec $a = 2x + ${a}$ et $b = ${b}$.`, `$A = [(2x + ${a}) - ${b}][(2x + ${a}) + ${b}]$`, `$A = (${poly([2, -2 * m])})(2x + ${2 * p})$`, `$A = 2(${f(-m)}) \\times 2(${f(p)})$`, `$A = 4(${f(-m)})(${f(p)})$`];
retenir = 'Une différence de deux carrés donne deux parenthèses. On regarde encore chacune d\'elles : elle peut cacher un facteur commun.';
} else {
const [a, c, m, e, g] = cherche(() => [rnd(2, 9), rnd(1, 4), rnd(1, 9), rnd(1, 9), rnd(1, 7)], ([t, u, v, w, z]) => w === k * z - v && z !== t && G.gcd(u + k, v) === 1 && u + k < 9 && w !== v);
A = `(x + ${a})(${poly([c + k, m])}) - (x + ${a})(${poly([c, -e])})`;
etapes = [`$x + ${a}$ est un facteur des deux termes : on l'écrit devant un crochet.`, `$A = (x + ${a})[(${poly([c + k, m])}) - (${poly([c, -e])})]$`, `$A = (x + ${a})[${poly([c + k, m])} - ${poly([c, 0])} + ${e}]$`, `$A = (x + ${a})(${k}x + ${k * g})$`, `$A = ${k}(x + ${a})(x + ${g})$`];
retenir = 'Après un signe $-$, on garde la parenthèse dans un crochet. On change ses signes à la ligne suivante.';
}
return ordre({
titre: 'Remettre dans l\'ordre une factorisation', competence: 'Organiser une factorisation complète', redaction: true,
sujet: `Voici, dans le désordre, les étapes de la factorisation complète de $A$.\n\n$$${carre ? `A = ${A}` : `\\begin{aligned} A = {} & ${A.replace(' - (x', ' \\\\ & - (x')} \\end{aligned}`}$$`, etapes: etapes.map(tenir), retenir,
indice: carre ? 'Commence par reconnaître les deux carrés. Termine par la forme qui a un seul nombre devant.' : 'Commence par repérer le facteur commun. Termine par la forme qui a un nombre devant et deux parenthèses simples.'
});
}
],
3: [
() => {
const N = pick([50, 100, 100, 100, 1000]), cas = rnd(0, 2), [h, m] = cherche(() => [rnd(-6, 6, [0]), rnd(2, 9)], ([u, v]) => v !== Math.abs(u) && (u + [0, v, -v][cas]) % 10 !== 0);
const x0 = N + h + [0, m, -m][cas], autre = N + [0, 2 * m, -2 * m][cas], f = (u) => (u < 0 ? `(${nb(x0)} - ${-u})` : `(${nb(x0)} + ${u})`);
const developpee = poly([1, -2 * h, h * h - m * m]), carre = `(${poly([1, -h])})^2 - ${m * m}`, produit = `(${poly([1, -h - m])})(${poly([1, m - h])})`;
const ronde = [-h, -h - m, m - h][cas], calcul = [`${f(-h)}^2 - ${m * m}`, `${f(-h - m)}${f(m - h)}`, `${f(-h - m)}${f(m - h)}`][cas], resultat = cas ? N * autre : N * N - m * m;
return exo({
title: 'Choisir l\'écriture la plus pratique', skill: 'Choisir entre forme développée et forme factorisée', answer: String(resultat), placeholder: 'Un nombre',
statement: `Voici trois écritures de la même expression $A$. Elles sont égales pour tous les nombres $x$.\n\n$$\\begin{aligned} A &= ${developpee} \\\\ A &= ${carre} \\\\ A &= ${produit} \\end{aligned}$$\n\n**Calculer $A$ pour $x = ${nb(x0)}$**, sans calculatrice, avec l'écriture la plus pratique.`,
hint1: `Remplace $x$ par $${nb(x0)}$ dans chaque parenthèse. L'une d'elles devient un nombre très simple.`,
hint2: `$${nb(x0)} ${ronde < 0 ? '-' : '+'} ${Math.abs(ronde)} = ${nb(N)}$ : choisis l'écriture qui contient $${poly([1, ronde])}$.`,
solution: `On cherche l'écriture où une parenthèse devient un nombre rond.\n\n$${nb(x0)} ${ronde < 0 ? '-' : '+'} ${Math.abs(ronde)} = ${nb(N)}$, on choisit donc $A = ${cas ? produit : carre}$ :${suite(calcul, ...(cas ? [cas === 1 ? `${nb(N)} \\times ${nb(autre)}` : `${nb(autre)} \\times ${nb(N)}`] : [`${nb(N)}^2 - ${m * m}`, `${nb(N * N)} - ${m * m}`]), nb(resultat))}Pour $x = ${nb(x0)}$, on a **$A = ${nb(resultat)}$**.\n\nAvec la première écriture, il faudrait calculer $${nb(x0)}^2$ : c'est plus long.`,
fautes: cas ? [
{ a: String(N + autre), m: 'Tu as ajouté les valeurs des deux parenthèses. Entre deux parenthèses qui se suivent, il y a une multiplication.' },
{ a: String(N * N), m: `Tu as pris $${nb(N)}$ pour les deux parenthèses. Elles sont différentes : calcule aussi la valeur de l'autre.` }
] : [
{ a: String(N * N), m: `Tu as calculé le carré de la parenthèse. L'écriture choisie n'est pas finie : il reste $${m * m}$ à soustraire.` },
{ a: String((N - m) ** 2), m: `Tu as soustrait $${m}$ avant d'élever au carré. Ici, on calcule d'abord le carré de la parenthèse, puis on soustrait $${m * m}$.` }
]
});
},
() => {
const cas = rnd(0, 2), u = ['cm', 'm', 'mm'][cas], [e, r] = cherche(() => (cas === 1 ? [rnd(2, 5), rnd(6, 28)] : [rnd(2, 20), rnd(5, 60)]), ([x, y]) => y >= 1.2 * x && ((2 * y + x) % 10 === 0 || (cas === 1 && x < 4 && y < 16)));
const R = r + e, N = R * R - r * r, q = Math.max(44, Math.min(64, 80 * r / R)), w = 80 * Math.SQRT1_2;
const figure = fig(`Deux cercles de même centre. Rayon du petit cercle : ${r} ${u}. ${cas === 1 ? 'Largeur de la partie bleue' : 'Rayon du grand cercle'} : ${cas === 1 ? e : R} ${u}. La partie comprise entre les deux cercles est bleue.`,
cercle(0, 0, 80, { fond: C.bleu, f: 0.25, w: 1.8 }) + cercle(0, 0, q, { fond: C.fond, f: 1, w: 1.8 }) + L(0, 0, -q, 0) + gros(-q / 2, -14, `${r} ${u}`, { t: 14 })
+ (cas === 1 ? L(q, 0, 80, 0, { c: C.rouge, w: 3 }) + gros(88, 0, `${e} ${u}`, { a: 'start', c: C.rouge }) : L(0, 0, w, -w, { c: C.rouge }) + gros(w + 6, -w - 4, `${R} ${u}`, { a: 'start', c: C.rouge })) + point([0, 0]));
return exo({
title: 'L\'aire entre deux cercles', skill: 'Factoriser pour calculer une aire', answer: `${N}π`, placeholder: 'Ex. : 12π',
statement: `${[`La zone bleue d'une cible est comprise entre deux cercles de même centre, de rayons $${R}$ cm et $${r}$ cm.`, `Une allée de $${e}$ m de large, en bleu, fait le tour d'un bassin rond de rayon $${r}$ m.`, `Une rondelle en métal, en bleu, est un disque de rayon $${R}$ mm. Son trou a pour rayon $${r}$ mm et le même centre.`][cas]}${figure}**Calculer l'aire de la partie bleue, en ${u}², sans calculatrice.**\n\n*Donner la valeur exacte, avec $\\pi$.*`,
hint1: `${cas === 1 ? 'Commence par le rayon du grand cercle. Écris ensuite' : 'Écris'} l'aire bleue comme une différence de deux aires. Quel est le facteur commun ?`,
hint2: `L'aire est $\\pi \\times ${R}^2 - \\pi \\times ${r}^2 = \\pi(${R}^2 - ${r}^2)$. Dans la parenthèse, reconnais une différence de deux carrés.`,
solution: `${cas === 1 ? `Le grand cercle a pour rayon $${r} + ${e} = ${R}$ m. ` : ''}L'aire bleue est l'aire du grand disque moins celle du petit :${suite(`\\pi \\times ${R}^2 - \\pi \\times ${r}^2`, `\\pi(${R}^2 - ${r}^2)`, `\\pi(${R} - ${r})(${R} + ${r})`, `\\pi \\times ${e} \\times ${R + r}`, `${nb(N)}\\pi`)}L'aire de la partie bleue est **$${nb(N)}\\pi$ ${u}²**.\n\nOn a factorisé deux fois : avec le facteur commun $\\pi$, puis avec la différence de deux carrés.`,
fautes: [
{ a: `${e * e}π`, m: cas === 1 ? `C'est l'aire d'un disque de rayon $${e}$ m. Or $${e}$ m est la largeur de l'allée : son aire est la différence des aires de deux disques.` : 'Tu as soustrait les deux rayons, puis élevé le résultat au carré. Chaque rayon s\'élève d\'abord au carré : la différence vient après.' },
...(cas === 1 ? [{ a: `${Math.abs(r * r - e * e)}π`, m: `$${e}$ m est la largeur de l'allée, pas un rayon. Cherche le rayon du grand cercle, celui qui entoure l'allée.` }] : []),
{ a: `${R * R + r * r}π`, m: 'Tu as ajouté les aires des deux disques. Le petit disque ne fait pas partie de la zone bleue : on l\'enlève.' },
{ a: String(N), m: 'Tu as bien trouvé la différence des deux carrés, mais l\'aire d\'un disque de rayon $r$ est $\\pi r^2$ : que devient $\\pi$ ?' }
]
});
},
() => {
const [a, b, c] = tire([2, 3, 4, 5, 6, 7, 8, 9], 3), [k, l] = tire([2, 3, 5, 7], 2), m = rnd(2, 5), [s, t] = cherche(() => [rnd(2, 5), rnd(2, 9)], ([y, z]) => G.gcd(y, z) === 1), n = rnd(1, 3);
const finies = [
[`${k}(x - ${a})(x + ${a})`, `Ni $x - ${a}$ ni $x + ${a}$ ne se factorise.`],
[`(${m}x + 1)(x - ${b})`, `Les termes de $${m}x + 1$ n'ont pas de facteur commun, ceux de $x - ${b}$ non plus.`],
[`${l}x(${s}x - ${t})`, `Les termes de $${s}x - ${t}$ n'ont pas de facteur commun.`],
[`(x + ${c})^2`, `C'est $(x + ${c})(x + ${c})$, et $x + ${c}$ ne se factorise pas.`],
[`${k}(${s}x + ${t})`, `Les termes de $${s}x + ${t}$ n'ont pas de facteur commun.`]
];
const aFinir = [
[`(${k}x + ${k * a})(x - ${b})`, `$${k}x + ${k * a} = ${k}(x + ${a})$ : on peut écrire $${k}(x + ${a})(x - ${b})$.`],
[`${l}(x^2 - ${c * c})`, `$x^2 - ${c * c}$ est une différence de deux carrés : on peut écrire $${l}(x - ${c})(x + ${c})$.`],
[`x(${k * s}x - ${k * t})`, `Dans la parenthèse, $${k}$ est encore commun : on peut écrire $${k}x(${s}x - ${t})$.`],
[`${k}(${l * s}x + ${l * t})`, `Dans la parenthèse, $${l}$ est encore commun : on peut écrire $${k * l}(${s}x + ${t})$.`],
[`${l}(x^2 + ${b}x)`, `Dans la parenthèse, $x$ est encore commun : on peut écrire $${l}x(x + ${b})$.`]
];
return plusieurs({
titre: 'Factorisation terminée ?', competence: 'Aller au bout d\'une factorisation', sujet: 'Toutes ces expressions sont des produits. Mais une factorisation est **complète** seulement quand aucune parenthèse ne se factorise encore.', question: 'Quelles factorisations sont complètes ?',
indice: 'Regarde chaque parenthèse toute seule : ses termes ont-ils un facteur commun ? Est-ce une différence de deux carrés ?',
indice2: `Il y a $${n}$ factorisation${n > 1 ? 's complètes' : ' complète'}. Un facteur commun peut être un nombre ou $x$.`
}, tire(finies, n), tire(aFinir, 4 - n), [
avec(/x\^2 - /, 'Dans l\'un de tes choix, la parenthèse contient $x^2$ moins un nombre au carré. Quelle propriété s\'applique ?'),
avec(/x\^2 \+ /, 'Dans l\'un de tes choix, les deux termes de la parenthèse contiennent $x$ : un facteur commun n\'est pas toujours un nombre.'),
...[/^\$\(\d/, /^\$x\(/, /^\$\d\(\d/].map((f) => avec(f, 'Dans l\'un de tes choix, une parenthèse a deux termes divisibles par un même nombre : ce facteur commun peut encore être mis devant.')),
[(x, v) => v && !/\)\^2\$/.test(x), 'Tes choix sont justes, mais il en manque un. Un carré est un produit de deux parenthèses égales : se factorisent-elles encore ?'],
[() => true, 'Tu as tout gardé. Ce sont bien des produits, mais au moins une parenthèse se factorise encore : cherche un facteur commun à ses termes.']
]);
}
],
4: [
() => {
const p = rnd(5, 10), m = rnd(1, 40), n = m + 2 * p - 1, S = p * (n + m);
return exo({
title: 'Défi : une longue suite de carrés', skill: 'Factoriser pour simplifier un long calcul', answer: String(S), placeholder: 'Un nombre',
statement: `Dans ce calcul, les signes $-$ et $+$ alternent, et les nombres diminuent de $1$ en $1$.\n\n$$\\begin{aligned} S = {} & ${n}^2 - ${n - 1}^2 + ${n - 2}^2 - ${n - 3}^2 \\\\ & + \\dots + ${m + 1}^2 - ${m}^2 \\end{aligned}$$\n\n**Calculer $S$, sans calculer les carrés.**`,
hint1: `Groupe les termes deux par deux : $${n}^2 - ${n - 1}^2$, puis $${n - 2}^2 - ${n - 3}^2$. Factorise chaque différence : que vaut le premier facteur ?`,
hint2: `$${n}^2 - ${n - 1}^2 = (${n} - ${n - 1})(${n} + ${n - 1}) = ${n} + ${n - 1}$. Il reste à additionner tous les entiers de $${m}$ à $${n}$.`,
solution: `**Chaque différence se factorise.**\n\n- $${n}^2 - ${n - 1}^2 = (${n} - ${n - 1})(${n} + ${n - 1}) = ${n} + ${n - 1}$\n- $${n - 2}^2 - ${n - 3}^2 = ${n - 2} + ${n - 3}$, et ainsi de suite jusqu'à $${m + 1} + ${m}$.\n\n$S$ est donc la somme des $${2 * p}$ entiers de $${m}$ à $${n}$.\n\n**On ajoute le plus grand et le plus petit, puis les deux suivants.**\n\n- $${n} + ${m} = ${n + m}$\n- $${n - 1} + ${m + 1} = ${n + m}$, et ainsi de suite.\n\nIl y a $${p}$ groupes, et chacun vaut $${n + m}$ : $S = ${p} \\times ${n + m} = ${S}$.\n\nLe calcul donne **$S = ${S}$**.`,
fautes: [
{ a: String(p), m: 'Dans chaque différence, le facteur $a - b$ vaut bien $1$. Mais il est multiplié par l\'autre facteur, $a + b$.' },
{ a: String(n * n - m * m), m: 'Tu as gardé seulement le premier et le dernier carré. Les autres ne s\'annulent pas : ils sont tous différents.' },
{ a: String(2 * S), m: `Pour additionner ces $${2 * p}$ entiers, on les groupe deux par deux. Compte bien le nombre de groupes.` }
]
});
},
() => {
const p = pick([11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97, 101, 103, 107, 109, 113]), a = (p + 1) / 2, b = a - 1;
return exo({
title: 'Défi : un nombre premier, différence de deux carrés', skill: 'Utiliser une factorisation avec des entiers', answer: `(${a};${b})`, placeholder: '(a ; b)',
statement: `Le nombre $${p}$ est premier : ses seuls diviseurs positifs sont $1$ et $${p}$.\n\nTrouver les deux entiers positifs $a$ et $b$ tels que :\n\n$$a^2 - b^2 = ${p}$$\n\n*Répondre sous la forme (a ; b).*`,
hint1: 'Factorise $a^2 - b^2$. Les deux facteurs sont des entiers : que sait-on de leur produit ?',
hint2: `$(a - b)(a + b) = ${p}$, et le seul produit possible est $1 \\times ${p}$. Quel facteur est le plus petit ?`,
solution: `On factorise : $(a - b)(a + b) = ${p}$. Les deux facteurs sont des entiers positifs, et $${p}$ est premier. Le seul produit possible est $1 \\times ${p}$.\n\nComme $a - b$ est plus petit que $a + b$, on a $a - b = 1$ et $a + b = ${p}$.\n\n- $a - b = 1$ : les deux nombres se suivent, $a = b + 1$.\n- $a + b = ${p}$ devient $2b + 1 = ${p}$, donc $b = ${b}$ et $a = ${a}$.\n\nLa réponse est **(${a} ; ${b})**.\n\n**Contrôle** : $${a}^2 - ${b}^2 = ${nb(a * a)} - ${nb(b * b)} = ${p}$.`,
fautes: [
{ a: `(${p};1)`, m: `$${p}$ et $1$ sont les deux facteurs, c'est-à-dire $a + b$ et $a - b$. Il reste à trouver $a$ et $b$.` },
{ a: `(${p - 1};1)`, m: `La somme de tes deux nombres est bien $${p}$. Mais la différence $a - b$ doit valoir $1$.` },
{ a: `(${b};${a})`, m: 'Le carré de $a$ doit être le plus grand des deux, puisque la différence $a^2 - b^2$ est positive.' }
]
});
},
() => {
const [H, d] = cherche(() => [rnd(5, 24), rnd(2, 18)], ([u, v]) => v >= 0.3 * u && v <= 0.7 * u && (50 * v * v) % u === 0), diff = d * d / H, h = (H - diff) / 2, p = H - h;
const quoi = pick(H > 15 ? ['Un arbre', 'Un mât'] : ['Un bambou', 'Un mât', 'Un poteau']), k = Math.min(165 / H, 215 / d), D = d * k, Y = h * k;
const figure = fig(`Une tige verticale de ${H} m est cassée. La partie qui reste debout est marquée d'un point d'interrogation. La partie penchée relie le haut de cette partie au sol. Au sol, la distance entre le pied et la pointe est ${d} m. En pointillés, la tige avant la casse.`,
L(-34, 0, D + 26, 0, { c: C.gris, w: 1.6 }) + L(0, -Y, 0, -H * k, { c: C.gris, w: 2, d: '5 4' }) + L(0, 0, 0, -Y, { c: C.bleu, w: 4 }) + L(0, -Y, D, 0, { c: C.orange, w: 4 }) + droit([0, 0], [0, -Y], [D, 0])
+ mesure(-14, 0, -14, -H * k) + gros(-22, -H * k / 2, `${H} m`, { a: 'end' }) + gros(15, -Y / 2, '?', { c: C.bleu, h: 1 }) + mesure(0, 14, D, 14) + gros(D / 2, 32, `${d} m`));
return exo({
title: 'Défi : cassé par le vent', skill: 'Factoriser avec le théorème de Pythagore', answer: G.formatDecimal(h, { text: true }), placeholder: 'Un nombre',
statement: `${quoi} vertical de $${H}$ m est cassé par le vent. La partie du haut n'est pas détachée : sa pointe touche le sol, à $${d}$ m du pied.${figure}**À quelle hauteur est-il cassé, en m ?**`,
hint1: 'Note $h$ la partie debout et $p$ la partie penchée. Écris deux égalités : leur somme, puis le théorème de Pythagore.',
hint2: `$p + h = ${H}$ et $p^2 - h^2 = ${d}^2$. Factorise $p^2 - h^2$ : l'un des deux facteurs est déjà connu.`,
solution: `On note $h$ la partie debout et $p$ la partie penchée, en m. À elles deux, elles mesurent $${H}$ m : $p + h = ${H}$.\n\nLe triangle est rectangle, et $p$ est l'hypoténuse. D'après le théorème de Pythagore, $p^2 = h^2 + ${d}^2$, donc $p^2 - h^2 = ${d * d}$.\n\n**On factorise** : $(p - h)(p + h) = ${d * d}$. Or $p + h = ${H}$, donc $p - h = ${d * d} \\div ${H} = ${nb(diff)}$.\n\nLa somme des deux longueurs est $${H}$, leur différence est $${nb(diff)}$. On enlève la différence à la somme : il reste deux fois $h$. Donc $h = (${H} - ${nb(diff)}) \\div 2 = ${nb(h)}$.\n\nLa cassure est à **$${nb(h)}$ m** du sol.\n\n**Contrôle** : $p = ${nb(p)}$, et $${nb(h)}^2 + ${d}^2 = ${nb(+(h * h + d * d).toFixed(6))} = ${nb(p)}^2$.`,
fautes: [
{ a: G.formatDecimal(p, { text: true }), m: 'Tu as trouvé la longueur de la partie penchée. On demande la hauteur de la partie restée debout.' },
{ a: G.formatDecimal(diff, { text: true }), m: 'Tu as trouvé la différence entre les deux parties. Avec leur somme et leur différence, on peut trouver chacune.' },
{ a: String(H - d), m: `Les $${d}$ m sont mesurés au sol : ce n'est pas la longueur de la partie penchée. Celle-ci est l'hypoténuse d'un triangle rectangle.` }
]
});
},
() => {
const [a, b, c] = tire([2, 3, 4, 5, 6, 7, 8, 9], 3), [k, l] = tire([3, 5, 7, 9], 2), j = rnd(1, 4), m = rnd(2, 5), n = rnd(1, 3);
const vraies = [
[`$(n + ${k})^2 - n^2$ est un multiple de $${k}$.`, `$(n + ${k})^2 - n^2 = [(n + ${k}) - n][(n + ${k}) + n] = ${k}(2n + ${k})$.`],
[`$n^2 + ${a}n$ est un multiple de $n + ${a}$.`, `$n^2 + ${a}n = n(n + ${a})$.`],
['$n^2 + n$ est un nombre pair.', '$n^2 + n = n(n + 1)$. De deux entiers qui se suivent, l\'un est pair : leur produit est pair.'],
[`$${m * m}n^2 - 1$ est un multiple de $${m}n + 1$.`, `$${m * m}n^2 - 1 = (${m}n)^2 - 1^2 = (${m}n - 1)(${m}n + 1)$.`],
[`$(n + ${2 * j})^2 - n^2$ est un multiple de $${4 * j}$.`, `$(n + ${2 * j})^2 - n^2 = ${2 * j}(2n + ${2 * j}) = ${4 * j}(n + ${j})$.`]
];
const fausses = [
[`$(n + ${l})^2 - n^2$ est un multiple de $${2 * l}$.`, `Pour $n = 1$, on trouve $${(1 + l) ** 2} - 1 = ${l * l + 2 * l}$, qui n'est pas un multiple de $${2 * l}$.`],
[`$n^2 + ${b}n$ est un multiple de $${b}$.`, `Pour $n = 1$, on trouve $1 + ${b} = ${1 + b}$, qui n'est pas un multiple de $${b}$.`],
[`$n^2 + ${c}$ est un multiple de $n + ${c}$.`, `C'est vrai pour $n = 1$, mais pas pour $n = 2$ : $4 + ${c} = ${4 + c}$ n'est pas un multiple de $2 + ${c} = ${2 + c}$.`],
['$4n^2 - 1$ est un nombre premier.', '$4n^2 - 1 = (2n - 1)(2n + 1)$. Pour $n = 1$, on trouve $3$, qui est premier. Mais pour $n = 2$, on trouve $3 \\times 5 = 15$.']
];
return plusieurs({
titre: 'Défi : toujours un multiple ?', competence: 'Démontrer avec une factorisation, trouver un contre-exemple', sujet: '$n$ désigne un entier positif. On cherche ce qui est vrai **pour tous** les entiers $n$.', question: 'Quelles affirmations sont toujours vraies ?',
indice: 'Essaie $n = 1$, puis $n = 2$ : un seul échec suffit pour écarter une affirmation. Pour celles qui résistent, factorise.',
indice2: `Il faut garder $${n}$ affirmation${n > 1 ? 's' : ''}. Un multiple se voit dans une forme factorisée : $15n + 20 = 5(3n + 4)$ est un multiple de $5$.`
}, tire(vraies, n), tire(fausses, 4 - n), [
...[/premier|n\^2 \+ \d+\$/, /premier/, /n\^2 \+ \d+\$/].map((f) => avec(f, 'Un essai réussi avec $n = 1$ ne prouve rien. Reprends chacun de tes choix avec $n = 2$ et $n = 3$.')),
[(t, v) => v && !/pair/.test(t), 'Tes choix sont justes, mais il en manque un. Factorise $n^2 + n$, puis essaie plusieurs valeurs : que remarques-tu ?'],
avec(/^\$\(/, 'L\'un de tes choix est faux dès $n = 1$. Remplace $n$ par $1$ dans chaque expression, et calcule vraiment.'),
avec(/^\$n\^2 \+ \d+n\$ est un multiple de \$\d/, 'Dans l\'un de tes choix, un terme est toujours un multiple du nombre proposé, mais $n^2$ ne l\'est pas toujours. Vérifie avec $n = 1$.')
]);
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["N2bis"] = "4f615e";
