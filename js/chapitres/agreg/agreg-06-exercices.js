// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/agregGenAlgebre.js, js/agregGenGroupes.js, js/agregGenArithmetique.js, js/agregGenGeometrie.js, js/agregGenSeries.js, js/agregGenEspaces.js, js/agregGenAnalyse.js, js/agregGenProbas.js, js/agregGenNumerique.js, js/agregGenOraux.js, js/agregGenerators.js : ne pas modifier.
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const r = String.raw;
const R = (a, b) => U.randInt(a, b);
const NZ = (a, b) => U.randNonZero(a, b);
const pick = (arr) => U.randChoice(arr);
const factorize = (n) => {
const out = [];
for (let p = 2; p * p <= n; p++) {
let v = 0;
while (n % p === 0) { n /= p; v++; }
if (v) out.push([p, v]);
}
if (n > 1) out.push([n, 1]);
return out;
};
const phi = (n) => factorize(n).reduce((x, [p, v]) => x * Math.pow(p, v - 1) * (p - 1), 1);
const divisors = (n) => { const out = []; for (let d = 1; d <= n; d++) if (n % d === 0) out.push(d); return out; };
const mulPoly = (A, B) => { const C = Array(A.length + B.length - 1).fill(0); A.forEach((x, i) => B.forEach((y, j) => { C[i + j] += x * y; })); return C; };
const evalPoly = (A, x) => A.reduce((s, c) => s * x + c, 0);
const lin = (a) => (a === 0 ? 'X' : `(X ${U.formatSign(-a)})`);
const ratio = (n, d) => { const g = U.gcd(n, d) * (d < 0 ? -1 : 1); return d / g === 1 ? `${n / g}` : `${n / g}/${d / g}`; };
function ask(id, t, title, skill, statement, answer, distractors, h1, h2, sol, exact, instruction) {
const q = U.makeMcq(id, t, title, skill, statement, answer, distractors, h1, h2, sol);
if (exact === null) q.keepMcq = true;
else if (exact !== undefined) {
q.exactAnswer = String(exact);
if (instruction) q.exactInstruction = instruction;
else if (typeof exact === 'number') q.exactInstruction = 'Saisir un nombre entier.';
}
return U.applyExactPolicy(q, t);
}
function cyclotomic(n) {
let P = [1].concat(Array(n - 1).fill(0), [-1]);
divisors(n).filter((d) => d < n).forEach((d) => {
const D = cyclotomic(d), Qt = [];
P = P.slice();
while (P.length >= D.length) {
const c = P[0];
Qt.push(c);
D.forEach((x, i) => { P[i] -= c * x; });
P.shift();
}
P = Qt;
});
return P;
}
const DEDICATED = {
'agreg-06'(t, id) {
const fam = {
newton() {
const s1 = R(-3, 3), s2 = NZ(-5, 5), s3 = NZ(-5, 5);
const k = { 1: R(2, 3), 2: R(3, 4), 3: R(4, 5), 4: R(5, 6) }[t];
const s = [3, s1, s1 * s1 - 2 * s2];
for (let i = 3; i <= k; i++) s.push(s1 * s[i - 1] - s2 * s[i - 2] + s3 * s[i - 3]);
const v = s[k];
const avec = (e2, e3, s0) => { const z = [s0, s1, s1 * s1 - 2 * e2]; for (let i = 3; i <= k; i++) z.push(s1 * z[i - 1] - e2 * z[i - 2] + e3 * z[i - 3]); return `$${z[k]}$`; };
return ask(id, t, 'Somme de puissances des racines', 'Exprimer une fonction symétrique des racines',
r`Soit $x_1, x_2, x_3$ les racines complexes, répétées selon leur multiplicité, de $P = ${U.polyX([1, -s1, s2, -s3], 'X')}$. Calculez $x_1^{${k}} + x_2^{${k}} + x_3^{${k}}$.`,
`$${v}$`, [[`$${Math.pow(s1, k)}$`, r`C'est $(x_1 + x_2 + x_3)^{${k}}$ : la puissance d'une somme n'est pas la somme des puissances.`],
[avec(-s2, s3, 3), r`Reprenez le signe devant $\sigma_2$ : $x_1^2 + x_2^2 + x_3^2 = \sigma_1^2 - 2\sigma_2$, et ce signe revient dans la récurrence.`],
[avec(s2, -s3, 3), r`Reprenez le signe de $\sigma_3$ : pour un polynôme unitaire de degré $3$, le terme constant est $-x_1x_2x_3$.`],
[avec(s2, s3, 1), r`Dans la récurrence, la somme des puissances d'exposant $0$ compte les racines : combien y en a-t-il ?`],
[`$${-v}$`, r`Reprenez les signes : le coefficient de $X^2$ est $-(x_1 + x_2 + x_3)$ et le terme constant est $-x_1x_2x_3$.`]],
r`Lisez les fonctions symétriques élémentaires sur les coefficients, en faisant attention aux signes.`,
r`$\sigma_1 = ${s1}$, $\sigma_2 = ${s2}$, $\sigma_3 = ${s3}$. ${k === 2 ? r`Développez $\sigma_1^2$.` : r`Sommez les égalités $x_i^{m} = \sigma_1x_i^{m-1} - \sigma_2x_i^{m-2} + \sigma_3x_i^{m-3}$.`}`,
r`$\sigma_1 = ${s1}$, $\sigma_2 = ${s2}$, $\sigma_3 = ${s3}$. Notons $s_m$ la somme des puissances $m$-ièmes : $s_0 = 3$, $s_1 = ${s1}$, $s_2 = \sigma_1^2 - 2\sigma_2 = ${s[2]}$${k > 2 ? r`, puis $s_m = \sigma_1s_{m-1} - \sigma_2s_{m-2} + \sigma_3s_{m-3}$ pour $m \geq 3$, d'où ${s.slice(3).map((x, i) => `$s_${i + 3} = ${x}$`).join(', ')}` : ''}. La réponse est $${v}$.`, v);
},
multiplicite() {
const a = pick([-2, -1, 1, 2]), m = R(1, 4);
let Q;
do { Q = Math.random() < 0.5 ? [1, R(-3, 3)] : [1, R(-2, 2), R(-3, 3)]; } while (evalPoly(Q, a) === 0);
let P = Q;
for (let i = 0; i < m; i++) P = mulPoly(P, [1, -a]);
return ask(id, t, 'Multiplicité d\'une racine donnée', 'Déterminer un ordre de multiplicité',
r`Quel est l'ordre de multiplicité de la racine $${a}$ du polynôme $P = ${U.polyX(P, 'X')}$ ?`,
`$${m}$`, ['$1$', '$2$', '$3$', '$4$', '$5$'],
r`Évaluez $P$ et ses dérivées successives en $${a}$, ou divisez plusieurs fois par $${lin(a).replace(/^\(|\)$/g, '')}$.`,
r`Avec l'algorithme de Horner, on enchaîne facilement les divisions par $${lin(a).replace(/^\(|\)$/g, '')}$ jusqu'à obtenir un reste non nul.`,
r`En divisant ${m === 1 ? 'une' : `$${m}$`} fois par $${lin(a).replace(/^\(|\)$/g, '')}$, on trouve $P = ${m === 1 ? lin(a) : `${lin(a)}^{${m}}`}Q$ avec $Q = ${U.polyX(Q, 'X')}$, et $Q(${a}) = ${evalPoly(Q, a)} \neq 0$. La multiplicité est $${m}$.`, m);
},
elementsSimples() {
const [a, b, c] = U.pickDistinct([-3, -2, -1, 0, 1, 2, 3], 3);
let u, w;
do { u = NZ(-4, 4); w = R(-5, 5); } while ([a, b, c].some((x) => u * x + w === 0));
const num = u * a + w, den = (a - b) * (a - c);
const pole = a === 0 ? 'X' : `X ${U.formatSign(-a)}`;
const others = [b, c].map((x) => U.paren(a - x)).join(r` \times `);
return ask(id, t, 'Coefficient d\'un élément simple', 'Décomposer une fraction rationnelle',
r`On décompose $F = \dfrac{${U.polyX([u, w], 'X')}}{${[a, b, c].slice().sort((x, y) => x - y).map(lin).join('')}}$ en éléments simples sur $\mathbb{Q}$. Quel est le coefficient de $\dfrac{1}{${pole}}$ ?`,
`$${U.frac(num, den)}$`, [`$${U.frac(-num, den)}$`, `$${num}$`, `$${U.frac(num, (a - b) * (c - a))}$`, `$${U.frac(den, num)}$`, `$${U.frac(num + den, den)}$`],
r`Le pôle $${a}$ est simple : que se passe-t-il si l'on multiplie $F$ par $${pole}$ ?`,
r`Après multiplication par $${pole}$, on remplace $X$ par $${a}$.`,
r`On multiplie $F$ par $${pole}$, puis on évalue en $${a}$ : le numérateur vaut $${num}$ et les deux facteurs restants valent $${a - b}$ et $${a - c}$. Le coefficient est $\dfrac{${num}}{${others}} = ${U.frac(num, den)}$.`, ratio(num, den));
},
facteursXn() {
const plus = t >= 3;
const n = plus ? R(4, 48) : R(6, 64);
const divs = plus ? divisors(2 * n).filter((d) => n % d !== 0) : divisors(n);
const v = divs.length;
return ask(id, t, 'Nombre de facteurs irréductibles sur les rationnels', 'Utiliser les polynômes cyclotomiques',
r`Combien de facteurs irréductibles unitaires la décomposition de $X^{${n}} ${plus ? '+' : '-'} 1$ dans $\mathbb{Q}[X]$ comporte-t-elle ?`,
`$${v}$`, [[`$${n}$`, r`C'est le degré, donc le nombre de facteurs sur $\mathbb{C}$. Sur $\mathbb{Q}$, plusieurs racines se regroupent dans un même facteur.`],
[`$${phi(n)}$`, r`C'est $\varphi(${n})$, le degré du polynôme cyclotomique $\Phi_{${n}}$ : un degré, et non un nombre de facteurs.`],
plus ? [`$${divisors(2 * n).length}$`, r`C'est le nombre de facteurs de $X^{${2 * n}} - 1$ : tous ne divisent pas $X^{${n}} + 1$.`] : [`$${v - 1}$`, r`Il manque un facteur : avez-vous compté tous les diviseurs de $${n}$, y compris $1$ et $${n}$ ?`],
plus ? [`$${divisors(n).length}$`, r`C'est le nombre de facteurs de $X^{${n}} - 1$, et non de $X^{${n}} + 1$.`] : ['$2$', r`La factorisation par $X - 1$ donne deux facteurs, mais le second se décompose encore.`],
[`$${plus ? Math.ceil(n / 2) : Math.floor(n / 2) + 1}$`, r`C'est le nombre de facteurs sur $\mathbb{R}$. Les trinômes obtenus sont-ils tous à coefficients rationnels ?`]],
plus ? r`$X^{${n}} + 1 = \dfrac{X^{${2 * n}} - 1}{X^{${n}} - 1}$.` : r`Classez les racines de $X^{${n}} - 1$ selon leur ordre.`,
plus ? r`On obtient le produit des $\Phi_d$ pour $d$ divisant $${2 * n}$ mais ne divisant pas $${n}$.` : r`$X^{${n}} - 1 = \prod_{d \mid ${n}}\Phi_d$ et chaque $\Phi_d$ est irréductible sur $\mathbb{Q}$.`,
r`${plus ? r`$X^{${n}} + 1 = \frac{X^{${2 * n}} - 1}{X^{${n}} - 1}$ est le produit des $\Phi_d$ pour $d$ divisant $${2 * n}$ sans diviser $${n}$` : r`$X^{${n}} - 1$ est le produit des $\Phi_d$ pour $d$ divisant $${n}$`}, et ces polynômes sont irréductibles et distincts. Ici $d \in \{${divs.join(' ; ')}\}$ : il y a $${v}$ facteur${v > 1 ? 's' : ''}.`, v);
},
valeurCyclotomique() {
let n, a, P, v;
do { n = pick([3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 15, 16, 18, 20, 24]); a = pick([-3, -2, -1, 1, 2, 3, 4, 5, 10]); P = cyclotomic(n); v = evalPoly(P, a); } while (Math.abs(v) > 20000);
return ask(id, t, 'Valeur d\'un polynôme cyclotomique', 'Utiliser les polynômes cyclotomiques',
r`Calculez $\Phi_{${n}}(${a})$, où $\Phi_{${n}}$ désigne le polynôme cyclotomique d'indice $${n}$.`,
`$${v}$`, [`$${v + 2}$`, `$${Math.abs(a) < 2 ? 0 : v - a}$`, `$${evalPoly(P, -a)}$`, `$${v + n}$`],
r`Déterminez d'abord $\Phi_{${n}}$ : son degré est $\varphi(${n}) = ${phi(n)}$.`,
r`Utilisez $X^{${n}} - 1 = \prod_{d \mid ${n}}\Phi_d$, ou une réduction du type $\Phi_{np}(X) = \Phi_n(X^p)$ quand $p$ divise $n$.`,
r`En divisant $X^{${n}} - 1$ par le produit des $\Phi_d$ pour $d$ diviseur strict de $${n}$, on trouve $\Phi_{${n}} = ${U.polyX(P, 'X')}$. Donc $\Phi_{${n}}(${a}) = ${v}$.`, v);
},
eisenstein() {
const primes = [2, 3, 5, 7, 11, 13];
const works = (P, p) => P[0] % p !== 0 && P.slice(1).every((c) => c % p === 0) && P[P.length - 1] % (p * p) !== 0;
let P, p;
do {
p = pick([2, 3, 5, 7]);
const deg = R(3, 5);
const lead = pick([1, 1, 2, 3, 4, 5, 9]);
P = [lead].concat(Array.from({ length: deg - 1 }, () => p * R(-4, 4)), [p * NZ(-15, 15)]);
} while (P.slice(1, -1).filter((c) => c).length < 2 || primes.filter((x) => works(P, x)).length !== 1 || !works(P, p));
return ask(id, t, 'Nombre premier du critère d\'Eisenstein', 'Montrer qu\'un polynôme est irréductible sur Q',
r`Pour quel nombre premier $p$ le critère d'Eisenstein s'applique-t-il directement au polynôme $P = ${U.polyX(P, 'X')}$ ?`,
`$${p}$`, primes.filter((x) => x !== p).map((x) => `$${x}$`),
r`Le nombre $p$ divise tous les coefficients sauf le coefficient dominant.`,
r`Vérifiez aussi que $p^2$ ne divise pas le terme constant $${P[P.length - 1]}$.`,
r`$p = ${p}$ ne divise pas le coefficient dominant $${P[0]}$, divise tous les autres coefficients, et $${p * p}$ ne divise pas $${P[P.length - 1]}$. Aucun autre nombre premier ne remplit ces trois conditions. Le polynôme est donc irréductible sur $\mathbb{Q}$, avec $p = ${p}$.`, p);
},
discriminant() {
const p = NZ(-9, 9), q = NZ(-9, 9);
const v = -4 * p * p * p - 27 * q * q;
return ask(id, t, 'Discriminant d\'un polynôme de degré trois', 'Exprimer une fonction symétrique des racines',
r`Le discriminant d'un polynôme unitaire de degré $3$, de racines complexes $x_1, x_2, x_3$, est $\Delta = (x_1 - x_2)^2(x_1 - x_3)^2(x_2 - x_3)^2$. Calculez celui de $${U.polyX([1, 0, p, q], 'X')}$.`,
`$${v}$`, [`$${-v}$`, `$${4 * p * p * p - 27 * q * q}$`, `$${-4 * p * p * p + 27 * q * q}$`, `$${p * p - 4 * q}$`],
r`Pour $P = (X - x_1)(X - x_2)(X - x_3)$, on a $P'(x_1) = (x_1 - x_2)(x_1 - x_3)$.`,
r`$\Delta = -P'(x_1)P'(x_2)P'(x_3)$, ce qui mène à la formule $-4p^3 - 27q^2$ pour $X^3 + pX + q$.`,
r`Pour $X^3 + pX + q$, $\Delta = -P'(x_1)P'(x_2)P'(x_3) = -4p^3 - 27q^2$. Avec $p = ${p}$ et $q = ${q}$ : $-4 \times ${U.paren(p * p * p)} - 27 \times ${q * q} = ${v}$. ${v > 0 ? 'Il est strictement positif : les trois racines sont réelles et distinctes.' : v < 0 ? 'Il est strictement négatif : une seule racine est réelle.' : 'Il est nul : il y a une racine multiple.'}`, v);
},
racinesReelles() {
const v = pick([1, 2, 3]), titre = 'Nombre de racines réelles d\'un polynôme de degré trois', but = 'Localiser les racines d\'un polynôme';
const question = (P) => r`Combien le polynôme $${U.polyX(P, 'X')}$ a-t-il de racines réelles **distinctes** ?`;
const choix = ['$0$', '$1$', '$2$', '$3$'];
if (v !== 2 && Math.random() < 0.4) {
let p, q, D;
do { p = R(-14, 4); q = NZ(-20, 20); D = -4 * p * p * p - 27 * q * q; } while (D === 0 || p === 0 || (D > 0) !== (v === 3));
return ask(id, t, titre, but, question([1, 0, p, q]), `$${v}$`, choix,
r`Étudiez les variations, ou le signe du discriminant.`,
p > 0 ? r`La dérivée $3X^2 + ${p}$ ne s'annule pas sur $\mathbb{R}$.` : r`Le discriminant de $X^3 + pX + q$ est $-4p^3 - 27q^2$.`,
r`$\Delta = -4 \times ${U.paren(p)}^3 - 27 \times ${U.paren(q)}^2 = ${D}$. ${D > 0 ? r`Comme $\Delta > 0$, les racines sont réelles et distinctes : il y en a $3$.` : r`Comme $\Delta < 0$, deux racines sont complexes conjuguées non réelles : il y a $1$ racine réelle.`}`, v);
}
let a, b, c, P, A, B;
do {
a = R(-4, 3); b = R(a + 1, 4); c = R(-40, 40);
const Q = [1, -3 * (a + b) / 2, 3 * a * b, 0];
if ((a + b) % 2) { A = NaN; continue; }
if (v === 2) c = -evalPoly(Q, pick([a, b]));
P = [1, Q[1], Q[2], c]; A = evalPoly(P, a); B = evalPoly(P, b);
} while (Number.isNaN(A) || (A * B === 0 ? 2 : A * B < 0 ? 3 : 1) !== v || Math.abs(c) > 60);
const der = a === 0 || b !== 0 ? `${lin(a)}${lin(b)}` : `${lin(b)}${lin(a)}`;
return ask(id, t, titre, but, question(P), `$${v}$`, choix,
r`Étudiez les variations de la fonction polynôme associée.`,
r`La dérivée est $3${der}$. Comparez à $0$ les valeurs du polynôme en $${a}$ et en $${b}$.`,
r`Notons $P$ ce polynôme. $P' = 3${der}$ : $P$ croît sur $]-\infty ; ${a}]$, décroît sur $[${a} ; ${b}]$, puis croît sur $[${b} ; +\infty[$. Le maximum local est $P(${a}) = ${A}$ et le minimum local est $P(${b}) = ${B}$. ${v === 3 ? r`Le premier est strictement positif et le second strictement négatif : $P$ s'annule une fois sur chacun des trois intervalles, il a $3$ racines réelles distinctes.` : v === 1 ? r`Ils sont non nuls et de même signe : $P$ ne s'annule que sur ${A > 0 ? 'le premier' : 'le dernier'} intervalle, il a une seule racine réelle.` : r`$P$ et $P'$ s'annulent en $${A === 0 ? a : b}$, qui est donc une racine double. $P$ a une autre racine, simple : il a $2$ racines réelles distinctes.`}`, v);
},
resultant() {
let a, b, P;
do {
a = R(-3, 3); b = R(-3, 3);
P = Math.random() < 0.5 ? [1, R(-3, 3), NZ(-5, 5)] : [1, R(-2, 2), R(-3, 3), NZ(-4, 4)];
} while (a >= b || Math.abs(evalPoly(P, a) * evalPoly(P, b)) > 900);
const pa = evalPoly(P, a), pb = evalPoly(P, b), v = pa * pb;
return ask(id, t, 'Calcul d\'un résultant', 'Utiliser le résultant',
r`Calculez le résultant (déterminant de la matrice de Sylvester) des polynômes $P = ${U.polyX(P, 'X')}$ et $Q = ${U.polyX([1, -a - b, a * b], 'X')}$.`,
`$${v}$`, [`$${v === 0 ? 1 : 0}$`, `$${-v || 2}$`, `$${pa + pb}$`, `$${v + pa}$`, `$${v + 1}$`],
r`Le résultant s'exprime à l'aide des valeurs de l'un des polynômes en les racines de l'autre.`,
r`$Q$ a deux racines entières. Comme $Q$ est unitaire de degré pair, le résultant est le produit des valeurs de $P$ en ces racines.`,
r`$Q = ${lin(a)}${lin(b)}$ est unitaire de degré $2$ : le résultant est $P(${a})P(${b}) = ${U.paren(pa)} \times ${U.paren(pb)} = ${v}$. ${v === 0 ? 'Il est nul : les deux polynômes ont une racine commune.' : 'Il est non nul : les deux polynômes sont premiers entre eux.'}`, v);
}
};
const byTier = {
1: ['newton', 'multiplicite', 'elementsSimples', 'facteursXn'],
2: ['newton', 'elementsSimples', 'valeurCyclotomique', 'eisenstein'],
3: ['discriminant', 'racinesReelles', 'valeurCyclotomique', 'resultant'],
4: ['resultant', 'racinesReelles', 'newton', 'facteursXn']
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
'agreg-06': []
};
const EXTERNE = new Set([
'Valeur d\'un polynôme cyclotomique', 'Nombre de facteurs irréductibles sur les rationnels', 'Nombre premier du critère d\'Eisenstein', 'Calcul d\'un résultant',
'Composantes connexes d\'une partie de la droite', 'Convolution de deux fonctions en escalier', 'Exposants de convergence dans Lᵖ',
'Localiser un spectre avec les disques', 'Conditionnement pour la norme infinie', 'Dernier pivot d\'une factorisation LU',
'Facteur de convergence de la puissance inverse', 'Gauss-Seidel pour une matrice tridiagonale',
'Degré d\'une extension de corps', 'Exposant d\'un groupe quotient'
]);
const SKIPPED = {};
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
(window.MathsChapitres = window.MathsChapitres || {})["agreg-06"] = "a050aa";
