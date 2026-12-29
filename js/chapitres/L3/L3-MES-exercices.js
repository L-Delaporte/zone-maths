// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL3.js, js/complementsL3b.js, js/complementsL3c.js, js/complementsL3d.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL3_MES(tier) {
const more = this._L23_more('L3MES', tier);
if (more) return more;
const C = 'L3-MES';
if (tier === 1) {
const s1 = this.randInt(-4, 3);
const e1 = s1 + this.randInt(1, 5);
const s2 = this.randInt(s1, e1 + 3);
const e2 = s2 + this.randInt(1, 4);
const g = this.randInt(-6, 10);
const extra = this.randChoice([`\\{${g}\\}`, `(\\mathbb{Q} \\cap [${e2} ; ${e2 + 5}])`, '\\mathbb{N}', `\\left\\{\\frac{1}{n} : n \\geq 1\\right\\}`]);
const lo = Math.max(s1, s2);
const hi = Math.min(e1, e2);
const inter = Math.max(0, hi - lo);
const ans = (e1 - s1) + (e2 - s2) - inter;
const brk = () => (Math.random() < 0.5 ? '[' : ']');
const brk2 = () => (Math.random() < 0.5 ? ']' : '[');
return this.makeMcq(C, 1, 'Mesure de Lebesgue d\'une réunion d\'intervalles',
'Utiliser la mesure des intervalles et la nullité des parties dénombrables',
`Calculer la mesure de Lebesgue de $A = ${brk()}${s1} ; ${e1}${brk2()} \\cup ${brk()}${s2} ; ${e2}${brk2()} \\cup ${extra}$.`,
`$\\lambda(A) = ${ans}$`,
[[(e1 - s1) + (e2 - s2), 'Les deux longueurs ont été ajoutées, mais les intervalles se recouvrent : la partie commune est comptée deux fois.'], extra.includes('Q') ? [ans + 5, 'Les rationnels d\'un segment n\'ont pas la mesure du segment : ils forment une partie dénombrable.'] : [ans + 1, 'La troisième partie a été comptée pour une longueur $1$ : quelle est la mesure d\'une partie finie ou dénombrable ?'], inter > 0 ? [ans - inter, 'La partie commune aux deux intervalles a été retirée deux fois : elle doit être comptée une fois.'] : [e2 - s1, `C'est la longueur de $[${s1} ; ${e2}]$ : l'espace entre les deux intervalles ne fait pas partie de $A$.`], ['+\\infty', extra === '\\mathbb{N}' ? '$\\mathbb{N}$ est infini, mais dénombrable : quelle est la mesure d\'une réunion dénombrable de points ?' : '$A$ est une partie bornée de $\\mathbb{R}$ : sa mesure est donc finie.'], [e1 - s1, 'Seul le premier intervalle a été compté : le second apporte-t-il des points nouveaux ?']].map(([v, m]) => [`$\\lambda(A) = ${v}$`, m]),
'Une partie dénombrable est de mesure nulle ; les bornes d\'un intervalle ne comptent pas.',
inter > 0
? `Les deux intervalles se recouvrent entre $${lo}$ et $${hi}$ : utilise $\\lambda(I \\cup J) = \\lambda(I) + \\lambda(J) - \\lambda(I \\cap J)$.`
: 'Les deux intervalles sont disjoints (au plus un point commun) : leurs longueurs s\'ajoutent.',
`La partie $${extra}$ est dénombrable donc négligeable. Les deux intervalles ont pour longueurs $${e1 - s1}$ et $${e2 - s2}$, et leur intersection a pour longueur $${inter}$. Donc $\\lambda(A) = ${e1 - s1} + ${e2 - s2}${inter ? ` - ${inter}` : ''} = ${ans}$.`);
}
if (tier === 2) {
const al = this.randNonZero(-5, 6);
const be = this.randNonZero(-5, 6);
const ga = this.randNonZero(-9, 9);
const p = this.randInt(-3, 3);
const q = p + this.randInt(1, 4);
const r = this.randInt(-3, 4);
const s = r + this.randInt(1, 4);
const ind = (I) => `\\mathbf{1}_{${I}}`;
const f = this.poly([[al, ind(`[${p} ; ${q}]`)], [be, ind(`[${r} ; ${s}]`)], [ga, ind('\\mathbb{Q}')]]);
const ans = al * (q - p) + be * (s - r);
return this.makeMcq(C, 2, 'Intégrale de Lebesgue d\'une fonction étagée',
'Intégrer une fonction simple, négliger les ensembles de mesure nulle',
`Calculer $\\int_{\\mathbb{R}} f \\, d\\lambda$ pour $f = ${f}$.`,
`$${ans}$`,
[ans + ga, al + be, ans - be, al * (q - p) - be * (s - r), '+\\infty'].map((v) => `$${v}$`),
'$\\int \\mathbf{1}_A \\, d\\lambda = \\lambda(A)$, et l\'intégrale est linéaire.',
'$\\lambda(\\mathbb{Q}) = 0$.',
`Par linéarité, $\\int f\\,d\\lambda = ${this.paren(al)} \\times ${q - p} + ${this.paren(be)} \\times ${s - r} + ${this.paren(ga)} \\times \\lambda(\\mathbb{Q}) = ${ans}$ car $\\mathbb{Q}$ est négligeable.`);
}
if (tier === 3) {
const A = this.randInt(1, 3);
const B = this.randInt(1, 3);
const p = this.randInt(0, 3);
const q = this.randInt(1, 3);
const mon = [p === 0 ? '' : p === 1 ? 'x' : `x^${p}`, q === 1 ? 'y' : `y^${q}`].join(' ').trim();
if (Math.random() < 0.5) {
const ans = this.frac(A ** (p + 1) * B ** (q + 1), (p + 1) * (q + 1));
return this.makeMcq(C, 3, 'Théorème de Fubini sur un pavé',
'Séparer les variables sur un produit de segments',
`Calculer $I = \\iint_{[0 ; ${A}] \\times [0 ; ${B}]} ${mon} \\, dx \\, dy$.`,
`$I = ${ans}$`,
[this.frac(A ** p * B ** q, (p + 1) * (q + 1)), this.frac(A ** (p + 1) * B ** (q + 1), 1), this.frac(A ** (p + 1) * B ** (q + 1), (p + 1) * (q + 1) * 2), this.frac(A ** (q + 1) * B ** (p + 1), (p + 1) * (q + 1)), this.frac(A ** (p + 2) * B ** (q + 2), (p + 2) * (q + 2)), this.frac(A ** p * B ** q, 1), this.frac(A ** (p + 1) * B ** (q + 1), p + q + 2), this.frac(A ** (p + 1) * B ** (q + 1), 2 * (p + 1) * (q + 1) + 1)].map((w) => `$I = ${w}$`),
'La fonction est continue positive sur un pavé : Fubini-Tonelli s\'applique.',
'L\'intégrale double d\'un produit $g(x)h(y)$ sur un pavé est le produit des intégrales.',
`$\\iint = \\left(\\int_0^{${A}} ${p === 0 ? '' : `${mon.split(' ')[0]}\\,`}dx\\right)\\left(\\int_0^{${B}} ${q === 1 ? 'y' : `y^${q}`}\\,dy\\right) = ${this.frac(A ** (p + 1), p + 1)} \\times ${this.frac(B ** (q + 1), q + 1)} = ${ans}$.`);
}
const ans = this.frac(A ** (p + q + 2), (q + 1) * (p + q + 2));
return this.makeMcq(C, 3, 'Théorème de Fubini sur un triangle',
'Intégrer sur un domaine non rectangulaire avec Fubini',
`Calculer $I = \\iint_{T} ${mon} \\, dx \\, dy$ où $T = \\{(x, y) : 0 \\le y \\le x \\le ${A}\\}$.`,
`$I = ${ans}$`,
[this.frac(A ** (p + 1) * A ** (q + 1), (p + 1) * (q + 1)), this.frac(A ** (p + q + 2), (p + 1) * (p + q + 2)), this.frac(A ** (p + q + 1), (q + 1) * (p + q + 1)), this.frac(A ** (p + q + 2), (p + q + 2)), this.frac(A ** (p + q + 2), (p + 1) * (q + 1)), this.frac(A ** (p + q + 3), (q + 1) * (p + q + 3))].map((w) => `$I = ${w}$`),
`Pour $x$ fixé dans $[0 ; ${A}]$, $y$ varie dans $[0 ; x]$.`,
`Calcule d'abord $\\int_0^x ${q === 1 ? 'y' : `y^${q}`}\\,dy = \\frac{x^{${q + 1}}}{${q + 1}}$.`,
`Par Fubini, $I = \\int_0^{${A}} \\left(\\int_0^{x} ${mon}\\,dy\\right) dx = \\int_0^{${A}} \\frac{x^{${p + q + 1}}}{${q + 1}}\\,dx = ${[A === 1 ? `\\frac{1}{${(q + 1) * (p + q + 2)}}` : `\\frac{${A}^{${p + q + 2}}}{${(q + 1) * (p + q + 2)}}`, ans].filter((s, i, arr) => i === 0 || s !== arr[i - 1]).join(' = ')}$.`);
}
const a = this.randInt(1, 6);
const fam = this.randInt(0, 4);
const ea = a === 1 ? 'e^{-x}' : `e^{-${a}x}`;
if (fam === 3) {
const c = this.randInt(2, 9);
const k = this.randInt(1, 4);
const escape = Math.random() < 0.5;
const fn = escape ? `${c}\\,\\mathbf{1}_{[n ; n + ${k}]}` : `${c}n\\,\\mathbf{1}_{]0 ; \\frac{1}{n}]}`;
const val = escape ? c * k : c;
return this.makeMcq(C, 4, 'Convergence dominée : hypothèse en défaut',
'Vérifier l\'hypothèse de domination avant d\'échanger limite et intégrale',
`Pour $n \\geq 1$, on pose $f_n = ${fn}$ sur $\\mathbb{R}$. La suite $(f_n)$ converge simplement vers $0$. Calculer $L = \\lim\\limits_{n \\to +\\infty} \\int_{\\mathbb{R}} f_n \\, d\\lambda$.`,
`$L = ${val}$`,
['0', '+\\infty', escape ? String(c) : String(2 * c), escape ? String(k) : '1'].map((w) => `$L = ${w}$`),
'Avant d\'appliquer la convergence dominée, cherche une fonction intégrable $g$ indépendante de $n$ telle que $|f_n| \\le g$ ; sinon, calcule directement $\\int f_n \\, d\\lambda$.',
escape
? `Ici $\\int f_n \\, d\\lambda = ${c} \\times \\lambda([n ; n + ${k}])$ pour tout $n$ ; la « bosse » part à l'infini.`
: `Ici $\\int f_n \\, d\\lambda = ${c}n \\times \\lambda(]0 ; \\frac{1}{n}])$ pour tout $n$ ; la « bosse » se concentre en $0$.`,
escape
? `Pour tout $n$, $\\int f_n \\, d\\lambda = ${c} \\times ${k} = ${val}$, donc $L = ${val}$, alors que $\\int \\lim f_n \\, d\\lambda = 0$. Il n'y a pas de domination intégrable : $\\sup_n f_n = ${c}$ sur $[1 ; +\\infty[$, qui n'est pas intégrable. Le lemme de Fatou donne seulement $0 \\le \\liminf \\int f_n$.`
: `Pour tout $n$, $\\int f_n \\, d\\lambda = ${c}n \\times \\frac{1}{n} = ${c}$, donc $L = ${c}$, alors que $\\int \\lim f_n \\, d\\lambda = 0$. Il n'y a pas de domination intégrable : $\\sup_n f_n(x) \\geq ${c % 2 === 0 ? `\\frac{${c / 2}}{x}` : `\\frac{${c}}{2x}`}$ sur $]0 ; 1]$, qui n'est pas intégrable au voisinage de $0$. Le lemme de Fatou donne seulement $0 \\le \\liminf \\int f_n$.`);
}
if (fam === 4) {
const al = this.randInt(1, 4), be = al + this.randInt(1, 4);
const M = this.randInt(1, 3), Lg = M + this.randInt(1, 4);
const left = al * M, right = Math.min(al * Lg, be * M);
const T = (x, y) => `$\\int \\liminf f_n \\, d\\lambda = ${x}$ et $\\liminf \\int f_n \\, d\\lambda = ${y}$`;
const cand = [[right, left, 'Les deux valeurs sont interverties : le lemme de Fatou donne $\\int \\liminf f_n \\le \\liminf \\int f_n$.'], [left, left, 'La première valeur est juste. Pour la seconde, calculer $\\int f_n$ pour $n$ pair, puis pour $n$ impair : l\'inégalité de Fatou peut être stricte.'], [right, right, `La seconde valeur est juste. Pour la première, regarder les points de $]${M} ; ${Lg}]$ : $f_n$ y est nulle une fois sur deux.`], [0, right, `La seconde valeur est juste, mais $\\liminf f_n$ n'est pas nulle : sur $[0 ; ${M}]$, $f_n$ alterne entre deux valeurs strictement positives.`], [left, Math.max(al * Lg, be * M), 'La première valeur est juste. La limite inférieure est la plus petite des valeurs prises une infinité de fois, pas la plus grande.'], [al * Lg, be * M, 'Ce sont les intégrales de $f_n$ pour $n$ pair et pour $n$ impair : aucune limite inférieure n\'a encore été prise.']]
.filter(([x, y]) => !(x === left && y === right));
const seen = new Set();
const dist = cand.filter(([x, y]) => { const key = `${x}|${y}`; if (seen.has(key)) return false; seen.add(key); return true; }).map(([x, y, msg]) => [T(x, y), msg]);
return this.makeMcq(C, 4, 'Lemme de Fatou',
'Comparer l\'intégrale de la limite inférieure et la limite inférieure des intégrales',
`On pose $f_n = ${al === 1 ? '' : `${al}\\,`}\\mathbf{1}_{[0 ; ${Lg}]}$ si $n$ est pair et $f_n = ${be}\\,\\mathbf{1}_{[0 ; ${M}]}$ si $n$ est impair. Calculer $\\int_{\\mathbb{R}} \\liminf f_n \\, d\\lambda$ et $\\liminf \\int_{\\mathbb{R}} f_n \\, d\\lambda$.`,
T(left, right),
dist,
'Calcule $\\liminf f_n(x)$ point par point : c\'est le minimum des deux valeurs prises une infinité de fois.',
`Sur $[0 ; ${M}]$, $f_n(x)$ vaut alternativement $${al}$ et $${be}$ ; sur $]${M} ; ${Lg}]$, alternativement $${al}$ et $0$.`,
`$\\liminf f_n = ${al === 1 ? '' : `${al}\\,`}\\mathbf{1}_{[0 ; ${M}]}$, donc $\\int \\liminf f_n \\, d\\lambda = ${al} \\times ${M} = ${left}$. Les intégrales valent alternativement $${al} \\times ${Lg} = ${al * Lg}$ et $${be} \\times ${M} = ${be * M}$, donc $\\liminf \\int f_n \\, d\\lambda = ${right}$. On retrouve le lemme de Fatou, $${left} \\le ${right}$, avec ici une inégalité stricte.`);
}
let I;
let ans;
let wrong;
let sol;
let h2;
if (fam === 0) {
I = `\\int_0^{+\\infty} n \\sin\\left(\\frac{x}{n}\\right) ${ea} \\, dx`;
ans = this.frac(1, a * a); wrong = [[this.frac(1, a), `C'est l'intégrale de $${ea}$ seule : la limite de $n \\sin\\left(\\frac{x}{n}\\right)$ quand $n \\to +\\infty$, à $x$ fixé, a été oubliée.`], ['0', '$\\sin\\left(\\frac{x}{n}\\right)$ tend bien vers $0$, mais il est multiplié par $n$ : penser à $\\sin u \\sim u$ en $0$.'], [this.frac(2, a ** 3), `C'est l'intégrale de $x^2${ea}$ : revoir la limite de $n \\sin\\left(\\frac{x}{n}\\right)$ à $x$ fixé.`], ['+\\infty', '$n$ tend vers $+\\infty$, mais $\\sin\\left(\\frac{x}{n}\\right)$ tend vers $0$ : le produit reste majoré par $x$.'], ['1', `Le coefficient $${a}$ de l'exponentielle doit intervenir : ici, il a disparu du résultat.`]];
h2 = `Utilise $|\\sin u| \\le |u|$ : $\\left|n \\sin\\left(\\frac{x}{n}\\right) ${ea}\\right| \\le x${ea}$, fonction intégrable sur $[0 ; +\\infty[$.`;
sol = `Pour tout $x \\geq 0$, $n\\sin\\left(\\frac{x}{n}\\right) \\to x$ et $|n\\sin(x/n)\\, ${ea}| \\le x${ea}$, intégrable. Par convergence dominée, la limite vaut $\\int_0^{+\\infty} x${ea}\\,dx = ${ans}$.`;
} else if (fam === 1) {
const k = this.randInt(1, 3);
const xk = k === 1 ? 'x' : `x^${k}`;
I = `\\int_0^{+\\infty} \\frac{n ${xk}}{n + x} ${ea} \\, dx`;
ans = this.frac(this._L3fact(k), a ** (k + 1)); wrong = [[this.frac(this._L3fact(k), a ** k), `Il manque un facteur $\\frac{1}{${a}}$ : chaque intégration de l'exponentielle en fournit un, y compris la toute dernière.`], [this.frac(1, a ** (k + 1)), `Les intégrations par parties dérivent $${xk}$ : les facteurs qui en sortent ont été oubliés.`], ['0', '$\\frac{n}{n + x}$ ne tend pas vers $0$ : $x$ est fixé, et c\'est $n$ qui tend vers $+\\infty$, au numérateur comme au dénominateur.'], this.frac(k, a ** (k + 1)) === ans ? [this.frac(this._L3fact(k + 1), a ** (k + 1)), `Dériver $${xk}$ jusqu'à une constante ne donne que $${k}$ facteur${k > 1 ? 's' : ''} : ici, il y en a un de trop.`] : [this.frac(k, a ** (k + 1)), `Dériver $${xk}$ jusqu'à une constante fait sortir un facteur à chaque étape, pas seulement $${k}$.`], [this.frac(1, a), `C'est l'intégrale de $${ea}$ seule : le facteur $${xk}$ a disparu.`], ['+\\infty', `$${xk}$ tend vers $+\\infty$, mais l'exponentielle l'emporte : la fonction limite est intégrable sur $[0 ; +\\infty[$.`], [this.frac(this._L3fact(k), a ** (k + 2)), `Il y a un facteur $\\frac{1}{${a}}$ de trop : compter les intégrations successives de l'exponentielle.`]];
h2 = `Pour $x \\geq 0$, $0 \\le \\frac{n}{n + x} \\le 1$ : l'intégrande est dominé par $${xk}${ea}$, intégrable sur $[0 ; +\\infty[$.`;
sol = `$\\frac{n}{n + x} \\to 1$ en croissant, avec $0 \\le \\frac{n}{n + x} \\le 1$ ; domination par $${xk}${ea}$, intégrable. La limite vaut $\\int_0^{+\\infty} ${xk}${ea}\\,dx = \\frac{${k}!}{${a}^{${k + 1}}} = ${ans}$.`;
} else {
I = `\\int_0^{+\\infty} \\frac{${ea}}{1 + \\frac{x^2}{n}} \\, dx`;
ans = this.frac(1, a); wrong = [[this.frac(1, a * a), `C'est l'intégrale de $x${ea}$ : à $x$ fixé, vers quoi tend $1 + \\frac{x^2}{n}$ ?`], ['0', 'Le dénominateur ne tend pas vers $+\\infty$ : à $x$ fixé, que devient $\\frac{x^2}{n}$ quand $n \\to +\\infty$ ?'], [String(a), `Une primitive de $${ea}$ s'obtient en divisant par $-${a}$, pas en multipliant.`], ['+\\infty', `La fonction intégrée est majorée par $${ea}$, qui est intégrable sur $[0 ; +\\infty[$ : la limite est donc finie.`], [this.frac(2, a), 'D\'où viendrait le facteur $2$ ? À $x$ fixé, vers quoi tend $1 + \\frac{x^2}{n}$ ?']];
h2 = `Comme $1 + \\frac{x^2}{n} \\geq 1$, l'intégrande est dominé par $${ea}$, intégrable sur $[0 ; +\\infty[$.`;
sol = `L'intégrande tend vers $${ea}$ et est dominé par $${ea}$, intégrable. Par convergence dominée, la limite vaut $\\int_0^{+\\infty} ${ea}\\,dx = ${ans}$.`;
}
return this.makeMcq(C, 4, 'Théorème de convergence dominée',
'Calculer une limite d\'intégrales par convergence dominée',
`Calculer $L = \\lim\\limits_{n \\to +\\infty} ${I}$.`,
`$L = ${ans}$`,
wrong.map(([w, m]) => [`$L = ${w}$`, m]),
'Cherche la limite simple de l\'intégrande, puis une domination indépendante de $n$.',
h2,
sol);
},
_L3MES_poly() {
let r1, r2, m, M, ans;
do {
r1 = this.randInt(-6, 4); r2 = r1 + this.randInt(2, 7); m = this.randInt(-6, 3); M = m + this.randInt(3, 8);
ans = Math.min(r2, M) - Math.max(r1, m);
} while (ans <= 0 || ans === r2 - r1 || ans === M - m || r1 * r2 === 0);
const P = this.poly([[1, 'x^2'], [-(r1 + r2), 'x'], [r1 * r2, '']]);
return this.makeExact('L3-MES', 1, 'Mesure d\'un ensemble défini par une inégalité',
'Calculer la mesure de Lebesgue d\'une intersection d\'intervalles',
`Calculer la mesure de Lebesgue de $A = \\{x \\in [${m} ; ${M}] : ${P} \\leq 0\\}$.`,
String(ans),
'Un trinôme de coefficient dominant positif est négatif ou nul exactement entre ses racines.',
`Factorise $${P}$ : cherche deux entiers de somme $${r1 + r2}$ et de produit $${r1 * r2}$.`,
`$${P} = (x ${r1 < 0 ? '+' : '-'} ${Math.abs(r1)})(x ${r2 < 0 ? '+' : '-'} ${Math.abs(r2)})$ est négatif ou nul sur $[${r1} ; ${r2}]$. Donc $A = [${m} ; ${M}] \\cap [${r1} ; ${r2}] = [${Math.max(r1, m)} ; ${Math.min(r2, M)}]$ et $\\lambda(A) = ${Math.max(r1, m) === 0 ? ans : `${Math.min(r2, M)} - ${this.paren(Math.max(r1, m))} = ${ans}`}$.`
);
},
_L3MES_fams(tier) {
return { 1: [this._L3MES_union, this._L3MES_poly], 2: [this._L3MES_holder, this._L3MES_markov], 3: [this._L3MES_lp] }[tier];
},
_L3MES_markov() {
const c = this.randInt(3, 9), a = this.randInt(1, 5);
const t = this.randInt(2, c - 1);
const I = this.frac(2 * c, a);
const ans = this.frac(2 * c, a * t);
const T = (x) => `$${x}$`;
const aStr = a === 1 ? '' : String(a);
return this.makeMcq('L3-MES', 2, 'Inégalité de Markov',
'Majorer la mesure d\'un ensemble de niveau par l\'inégalité de Markov',
`Soit $f(x) = ${c}\\,e^{-${aStr}|x|}$ sur $\\mathbb{R}$. L'inégalité de Markov majore $\\lambda(\\{f \\geq ${t}\\})$ par $M = \\frac{1}{${t}} \\int_{\\mathbb{R}} f \\, d\\lambda$. Que vaut ce majorant $M$ ?`,
T(`M = ${ans}`),
[this.frac(c, a * t), I, this.frac(2 * c, a * t * t), this.frac(2 * c * t, a)].filter((x) => x !== ans).map((x) => T(`M = ${x}`)),
'Pour $f$ mesurable positive et $t > 0$ : $\\lambda(\\{f \\geq t\\}) \\le \\frac{1}{t} \\int f \\, d\\lambda$.',
`Calcule d'abord $\\int_{\\mathbb{R}} ${c}\\,e^{-${aStr}|x|} \\, dx = 2 \\int_0^{+\\infty} ${c}\\,e^{-${aStr}x} \\, dx$.`,
`$\\int_{\\mathbb{R}} f \\, d\\lambda = 2 \\times ${this.frac(c, a)} = ${I}$, donc $\\lambda(\\{f \\geq ${t}\\}) \\le \\frac{1}{${t}} \\times ${I} = ${ans}$. (La valeur exacte est $${this.frac(2, a) === '1' ? '' : this.frac(2, a)}\\ln\\left(${this.frac(c, t)}\\right)$, plus petite : Markov ne donne qu'une majoration.)`
);
},
_L3MES_union() {
let p, q;
do { q = this.randInt(2, 5); p = this.randInt(1, q - 1); } while (this.gcd(p, q) !== 1);
const ans = this.frac(q, q - p);
return this.makeMcq('L3-MES', 1, 'Mesure d\'une réunion dénombrable disjointe',
'Utiliser la $\\sigma$-additivité de la mesure de Lebesgue',
`Calculer la mesure de Lebesgue de $A = \\bigcup_{n \\geq 0} \\left[n ; n + \\left(${this.frac(p, q)}\\right)^n\\right[$.`,
`$\\lambda(A) = ${ans}$`,
[[this.frac(p, q - p), 'L\'union commence à $n = 0$ : la longueur du premier intervalle est oubliée.'], ['1', 'C\'est la longueur du premier intervalle seulement : les suivants s\'y ajoutent.'], [this.frac(q, p), 'C\'est l\'inverse de la raison : la somme d\'une série géométrique de raison $r$ fait intervenir $1 - r$.'], [this.frac(q * q, (q - p) * (q + p)), 'La raison a été élevée au carré : relire la longueur de chaque intervalle.'], [p * 2 === q ? '+\\infty' : null, 'L\'ensemble n\'est pas borné, mais la série des longueurs converge : sa mesure est finie.']].filter(([x]) => x !== null && x !== ans).map(([x, m]) => [`$\\lambda(A) = ${x}$`, m]),
`Les intervalles $\\left[n ; n + \\left(${this.frac(p, q)}\\right)^n\\right[$ sont deux à deux disjoints car $\\left(${this.frac(p, q)}\\right)^n \\leq 1$.`,
`$\\sigma$-additivité : $\\lambda(A) = \\sum_{n \\geq 0} \\left(${this.frac(p, q)}\\right)^n$, série géométrique de raison $${this.frac(p, q)}$.`,
`$\\lambda(A) = \\sum_{n \\geq 0} \\left(${this.frac(p, q)}\\right)^n = \\frac{1}{1 - ${this.frac(p, q)}} = ${ans}$.`
);
},
_L3MES_holder() {
let a, b;
do { a = this.randInt(3, 9); b = this.randInt(1, a - 1); } while (this.gcd(a, b) !== 1 || a / b <= 1);
const p = this.frac(a, b), qv = this.frac(a, a - b);
return this.makeMcq('L3-MES', 2, 'Exposant conjugué (inégalité de Hölder)',
'Déterminer $q$ tel que $\\frac{1}{p} + \\frac{1}{q} = 1$',
`On applique l'inégalité de Hölder $\\|fg\\|_1 \\leq \\|f\\|_p \\|g\\|_q$ avec $p = ${p}$. Quelle est la valeur de l'exposant conjugué $q$ ?`,
`$q = ${qv}$`,
[[this.frac(b, a), 'C\'est $\\frac{1}{p}$, et non l\'exposant conjugué de $p$.'], [this.frac(a - b, a), 'C\'est $\\frac{1}{q}$ : il reste à en prendre l\'inverse.'], [this.frac(a, a + b), 'Erreur de signe : $\\frac{1}{p}$ a été ajouté à $1$ au lieu d\'être retranché.'], [this.frac(2 * a, a - b), 'Avec cette valeur, la somme $\\frac{1}{p} + \\frac{1}{q}$ est strictement inférieure à $1$.']].filter(([x]) => x !== qv).map(([x, m]) => [`$q = ${x}$`, m]),
'$p$ et $q$ sont conjugués lorsque $\\frac{1}{p} + \\frac{1}{q} = 1$.',
'$\\frac{1}{q} = 1 - \\frac{1}{p}$, d\'où $q = \\frac{p}{p - 1}$.',
`$\\frac{1}{q} = 1 - ${this.frac(b, a)} = ${this.frac(a - b, a)}$, donc $q = ${qv}$.`
);
},
_L3MES_lp() {
const a = this.randInt(1, 4), p = this.randInt(2, 4), c = this.randInt(1, 3);
const ans = this.frac(c ** p, a * p + 1);
return this.makeMcq('L3-MES', 3, 'Norme $L^p$ d\'une fonction puissance',
'Calculer $\\|f\\|_p^p = \\int |f|^p \\, d\\lambda$',
`Sur $[0 ; 1]$ muni de la mesure de Lebesgue, soit $f(x) = ${this.coefStr(c, this.pow('x', a))}$. Calculer $\\|f\\|_{${p}}^{${p}} = \\int_0^1 |f(x)|^{${p}} \\, dx$.`,
`$\\|f\\|_{${p}}^{${p}} = ${ans}$`,
[[this.frac(c, a + 1), 'C\'est l\'intégrale de $|f|$ : la puissance $p$ de la norme n\'a pas été prise en compte.'], [this.frac(c ** p, a + p + 1), 'Les exposants ont été ajoutés : dans une puissance de puissance, ils se multiplient.'], [this.frac(c ** p, a * p), 'Le dénominateur est l\'exposant de la fonction intégrée, au lieu de celui de sa primitive.'], [this.frac(c * p, a * p + 1), 'Le coefficient de $f$ a été multiplié par $p$ au lieu d\'être élevé à la puissance $p$.'], [this.frac(c, a * p + 1), 'Le coefficient de $f$ doit lui aussi être élevé à la puissance $p$.']].filter(([x]) => x !== ans).map(([x, m]) => [`$\\|f\\|_{${p}}^{${p}} = ${x}$`, m]),
`$|f(x)|^{${p}} = ${this.coefStr(c ** p, this.pow('x', a * p))}$.`,
'$\\int_0^1 x^m \\, dx = \\frac{1}{m + 1}$.',
`$\\int_0^1 ${this.coefStr(c ** p, this.pow('x', a * p))} \\, dx = ${ans}$.`
);
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const r = String.raw;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const melange = (list) => G.shuffle(list);
const par = (n) => (n < 0 ? `(${n})` : `${n}`);
const lin = (c, v) => {
let s = '';
c.forEach((k, i) => {
if (!k) return;
const a = Math.abs(k), t = (a === 1 && v[i] ? '' : a) + v[i];
s += s ? (k < 0 ? ' - ' : ' + ') + t : (k < 0 ? '-' : '') + t;
});
return s || '0';
};
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const ff = (n, d = 1) => G.formatFraction(n, d);
const qa = (n, d = 1) => G.fracAnswer(n, d);
const pw = (x, k) => (k === 1 ? x : `${x}^{${k}}`);
const dt = (x) => G.formatDecimal(x, { text: true });
const fact = (n) => (n < 2 ? 1 : n * fact(n - 1));
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const propo = (t, v, p) => ({ t, v, p });
const juger = (o) => {
const k = rnd(1, 3);
return G._multiQuestion({
titre: o.titre, competence: o.competence, sujet: o.sujet, indice: o.indice, indice2: o.indice2,
propositions: melange(o.vrai).slice(0, k).concat(melange(o.faux).slice(0, 4 - k))
});
};
const preuve = (titre, sujet, etapes, retenir, indice) => G._orderQuestion({ titre: 'Ordonner une preuve : ' + titre, sujet, etapes, retenir: retenir[0].toUpperCase() + retenir.slice(1), indice, competence: 'Organiser une démonstration' });
const REEL = '*Entier, décimal ou fraction irréductible.*';
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--fig-bleu, #2563eb)', RED = 'var(--fig-rouge, #dc2626)', GREEN = 'var(--fig-vert, #15803d)';
const R2 = (v) => Math.round(v * 100) / 100;
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R2(w)} ${R2(h)}" width="${R2(w)}" height="${R2(h)}" style="width:100%; max-width:${R2(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const dot = (x, y, c = INK, k = 4) => `<circle cx="${R2(x)}" cy="${R2(y)}" r="${k}" fill="${c}"/>`;
const vide = (x, y, c = INK) => `<circle cx="${R2(x)}" cy="${R2(y)}" r="4" fill="var(--bg-card, #ffffff)" stroke="${c}" stroke-width="2"/>`;
const ligne = (pts, c, d) => `<polyline points="${pts.map((p) => `${R2(p[0])},${R2(p[1])}`).join(' ')}" fill="none" stroke="${c}" stroke-width="2.6"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
const plan = (xmin, xmax, ymin, ymax, u, v = u, bord = 0) => {
const gx = 24, gy = 18, X = (x) => gx + (x - xmin) * u, Y = (y) => gy + (ymax - y) * v;
let body = '';
for (let x = xmin; x <= xmax; x++) body += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: x ? 0.4 : 1.5 }) + (x ? T(X(x), Y(0) + 14, x, { s: 11, w: 500 }) : '');
for (let y = ymin; y <= ymax; y++) body += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: y ? 0.4 : 1.5 }) + (y ? T(X(bord) - 5, Y(y) + 4, y, { s: 11, w: 500, a: 'end' }) : '');
return { X, Y, w: gx * 2 + (xmax - xmin) * u, h: gy * 2 + (ymax - ymin) * v, body };
};
const points = (l) => l.map((p) => `(${p.join(', ')})`).join(', ');
const cx = (a, b) => (b ? (a ? `${a} ${b < 0 ? '-' : '+'} ` : b < 0 ? '-' : '') + (Math.abs(b) === 1 ? 'i' : `${Math.abs(b)}i`) : `${a}`);
const mesMonotone = () => {
if (Math.random() < 0.5) {
const [p, q] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [1, 5]]), [u, v] = pick([[1, 1], [1, 2], [1, 3], [2, 3], [3, 4]]), k = rnd(0, 1);
const num = u * p ** k * q, den = v * q ** k * (q - p), c = u === v ? '' : ff(u, v);
return exo({
title: 'Mesure d\'une réunion dénombrable d\'intervalles', skill: 'Utiliser la sigma-additivité de la mesure de Lebesgue',
statement: r`On note $\lambda$ la mesure de Lebesgue. Pour tout entier $n \ge ${k}$, on pose $I_n = \left[n\, ;\, n + ${c}${c ? r`\times ` : ''}\left(${ff(p, q)}\right)^n\right[$.

**Calculer $\lambda\left(\displaystyle\bigcup_{n \ge ${k}} I_n\right)$.**

${REEL}`,
answer: qa(num, den), placeholder: 'Ex. : 9/4',
hint1: r`Les intervalles $I_n$ peuvent-ils se couper ? Compare leur longueur à $1$.`, hint2: r`La mesure d'une réunion dénombrable d'ensembles deux à deux disjoints est la somme des mesures. Ici, c'est une série géométrique.`,
solution: r`La longueur de $I_n$ est au plus $1$, donc $I_n \subset [n ; n + 1[$ : ces intervalles sont deux à deux disjoints.

Par $\sigma$-additivité,
$$\lambda\left(\bigcup_{n \ge ${k}} I_n\right) = \sum_{n \ge ${k}} ${c}${c ? r`\times ` : ''}\left(${ff(p, q)}\right)^n = ${c}${c ? r`\times ` : ''}\dfrac{${k ? ff(p, q) : 1}}{1 - ${ff(p, q)}} = ${ff(num, den)}.$$

La réunion n'est pas bornée, mais sa mesure est finie.`
});
}
const a = rnd(-6, 4), b = a + rnd(4, 9), c = rnd(1, 3), p = rnd(1, 4), q = rnd(1, 4), croit = Math.random() < 0.5, d = b + 5;
const L1 = croit ? [c * a, p] : [c * a, -p], L2 = croit ? [c * b, -q] : [c * b, q], f = (l) => r`\dfrac{${lin(l, ['n', ''])}}{${c === 1 ? 'n' : `${c}n`}}`;
return exo({
title: 'Mesure d\'une limite monotone d\'ensembles', skill: 'Utiliser la continuité monotone d\'une mesure',
statement: r`On note $\lambda$ la mesure de Lebesgue. Pour $n \ge 3$, on pose
$$A_n = ${croit ? r`\left[${f(L1)}\, ;\, ${f(L2)}\right]` : r`\left]${f(L1)}\, ;\, ${f(L2)}\right[`} \cup \left[${d}\, ;\, ${d + 1} ${croit ? '-' : '+'} \dfrac{1}{n}\right].$$

**Calculer $\lambda\left(\displaystyle\big${croit ? 'cup' : 'cap'}_{n \ge 3} A_n\right)$.**`,
answer: String(b - a + 1), placeholder: 'Un nombre',
hint1: r`La suite $(A_n)$ est-elle croissante ou décroissante pour l'inclusion ? Réécris les bornes avec $\frac{1}{n}$.`, hint2: croit ? r`Pour une suite croissante, $\lambda\left(\bigcup A_n\right) = \lim \lambda(A_n)$.` : r`Pour une suite décroissante, $\lambda\left(\bigcap A_n\right) = \lim \lambda(A_n)$, à condition que l'un des $A_n$ soit de mesure finie.`,
solution: r`Les bornes s'écrivent $${a} ${croit ? '+' : '-'} ${ff(p, c)}\times\dfrac{1}{n}$ et $${b} ${croit ? '-' : '+'} ${ff(q, c)}\times\dfrac{1}{n}$ : quand $n$ augmente, $A_n$ ${croit ? 'grandit' : 'diminue'}. La suite est ${croit ? 'croissante' : 'décroissante, et $\\lambda(A_3) < +\\infty$'}.

Par continuité ${croit ? 'croissante' : 'décroissante'} de la mesure, on passe à la limite :
$$\lambda\left(\big${croit ? 'cup' : 'cap'}_{n \ge 3} A_n\right) = \lim_{n \to +\infty} \lambda(A_n) = (${b} - ${par(a)}) + 1 = ${b - a + 1}.$$

${croit ? 'Que les bornes limites soient atteintes ou non ne change rien : un point est de mesure nulle.' : r`L'hypothèse de mesure finie est indispensable : $[n ; +\infty[$ décroît vers l'ensemble vide, avec une mesure toujours infinie.`}`
});
};
const mesTribu = () => {
const n = rnd(5, 9), E = Array.from({ length: n }, (_, i) => i + 1); let P, sig, at;
do { P = Array.from({ length: rnd(2, 3) }, () => E.filter(() => Math.random() < 0.45)); sig = E.map((x) => P.map((A) => +A.includes(x)).join('')); at = [...new Set(sig)]; } while (P.some((A) => A.length < 1 || A.length === n) || new Set(P.map(String)).size < P.length || at.length < 3);
const nom = ['A', 'B', 'C'], atomes = at.map((s) => E.filter((x, i) => sig[i] === s)), ens = (l) => r`\{${l.join(' , ')}\}`;
return exo({
title: 'Compter les éléments d\'une tribu engendrée', skill: 'Trouver les atomes d\'une tribu finie',
statement: r`Sur $E = \{1 , 2 , \dots , ${n}\}$, on considère ${P.map((A, i) => `$${nom[i]} = ${ens(A)}$`).join(P.length === 2 ? ' et ' : ', ').replace(/, (\$C)/, ' et $1')}.

**Combien d'éléments contient la tribu engendrée par ${P.map((A, i) => `$${nom[i]}$`).join(P.length === 2 ? ' et ' : ', ').replace(/, (\$C)/, ' et $1')} ?**`,
answer: String(2 ** atomes.length), placeholder: 'Un entier',
hint1: r`Regroupe les éléments de $E$ que ces ensembles ne permettent pas de distinguer.`, hint2: r`Ces groupes forment une partition de $E$. Un élément de la tribu est une réunion quelconque de ces groupes.`,
solution: r`Deux éléments de $E$ sont dans le même groupe s'ils appartiennent exactement aux mêmes ensembles parmi ${P.map((A, i) => `$${nom[i]}$`).join(', ')}. On obtient la partition
$$${atomes.map(ens).join(r`,\quad `)}.$$

Il y a $${atomes.length}$ groupes, appelés atomes. La tribu engendrée est formée de toutes les réunions d'atomes, y compris la réunion vide : elle contient $2^{${atomes.length}} = ${2 ** atomes.length}$ éléments.

C'est bien plus que ${P.length === 2 ? '$4$ ensembles' : 'les ensembles de départ'} : il faut aussi les complémentaires, les réunions et les intersections.`
});
};
const mesPresque = () => {
const a = rnd(1, 4), p = rnd(0, 4), q = rnd(1, 6), m = rnd(1, 3), c = rnd(2, 9), P = lin([p || q, p ? q : 0], [pw('x', m), '']), k = p || q, d = p ? q : 0;
const num = k * a ** (m + 1) + d * a * (m + 1), den = m + 1, spe = pick([r`x \in \mathbb{Q}`, r`x \in \mathbb{Q}`, r`x \text{ est décimal}`, r`x \text{ est de la forme } \frac{k}{2^j},\ k, j \in \mathbb{N}`]);
return exo({
title: 'Intégrer une fonction modifiée sur un ensemble négligeable', skill: 'Négliger un ensemble de mesure nulle',
statement: r`Sur $[0 ; ${a}]$, on définit
$$f(x) = \begin{cases} ${c} & \text{si } ${spe} \\ ${P} & \text{sinon} \end{cases}$$

**Calculer l'intégrale de Lebesgue $\displaystyle\int_{[0 ; ${a}]} f\,d\lambda$.**

${REEL}`,
answer: qa(num, den), placeholder: 'Ex. : 14/3',
hint1: r`Quelle est la mesure de l'ensemble des $x$ de la première ligne ?`, hint2: r`Un ensemble dénombrable est négligeable, et deux fonctions égales presque partout ont la même intégrale.`,
solution: r`Les $x$ de la première ligne forment un ensemble dénombrable, contenu dans $\mathbb{Q}$ : il est négligeable. Donc $f$ est égale presque partout à $x \mapsto ${P}$, qui est continue.

$$\int_{[0 ; ${a}]} f\,d\lambda = \int_0^{\,${a}} ${d ? `\\left(${P}\\right)` : P}\,dx = ${ff(num, den)}.$$

La valeur $${c}$ ne joue aucun rôle. Cette fonction n'est pas intégrable au sens de Riemann : elle est discontinue presque partout.`
});
};
const mesExposants = () => {
const f1 = () => { let a, b; do { a = rnd(1, 7); b = rnd(1, 6); } while (pgcd(a, b) > 1 || a / b > 4); return [a, b]; }, t = rnd(0, 2), X = ([a, b]) => (b === 1 ? (a === 1 ? 'x' : `x^{${a}}`) : `x^{${a}/${b}}`);
let [a, b] = [f1(), f1()]; while (t === 2 && a[0] * b[1] === b[0] * a[1]) b = f1(); if (a[0] * b[1] > b[0] * a[1]) [a, b] = [b, a];
const F = [r`\dfrac{1}{${X(a)}}`, r`\dfrac{1}{${X(a)}}`, r`\dfrac{1}{${X(a)} + ${X(b)}}`][t], I = [r`\left]0 ; 1\right]`, r`\left[1 ; +\infty\right[`, r`\left]0 ; +\infty\right[`][t], inv = ([p, q]) => [q, p];
const ans = [`]0;${qa(...inv(a))}[`, `]${qa(...inv(a))};+∞[`, `]${qa(...inv(b))};${qa(...inv(a))}[`][t], tex = [r`\left]0 ; ${ff(...inv(a))}\right[`, r`\left]${ff(...inv(a))} ; +\infty\right[`, r`\left]${ff(...inv(b))} ; ${ff(...inv(a))}\right[`][t];
return exo({
title: 'Exposants d\'intégrabilité', skill: 'Trouver les puissances intégrables d\'une fonction',
statement: r`Soit $f(x) = ${F}$ sur $${I}$.

**Pour quels réels $p > 0$ la fonction $f^p$ est-elle intégrable sur cet intervalle ?**

*Écrire un intervalle, avec des entiers ou des fractions irréductibles, par exemple ]0 ; 2/3[ ou ]2 ; +∞[ (on peut écrire +inf).*`,
answer: ans, placeholder: ']… ; …[',
hint1: r`Où est le problème : près de $0$, près de $+\infty$, ou aux deux endroits ? Donne un équivalent de $f^p$.`, hint2: r`$\dfrac{1}{x^s}$ est intégrable près de $0$ si et seulement si $s < 1$, et près de $+\infty$ si et seulement si $s > 1$.`,
solution: [r`Sur $]0 ; 1]$, le seul problème est en $0$. $f(x)^p = \dfrac{1}{x^s}$ avec $s = ${a[0] === a[1] ? '' : ff(...a) + r`\,`}p$.

C'est intégrable si et seulement si $s < 1$, donc $p < ${ff(...inv(a))}$.`, r`Sur $[1 ; +\infty[$, le seul problème est en $+\infty$. $f(x)^p = \dfrac{1}{x^s}$ avec $s = ${a[0] === a[1] ? '' : ff(...a) + r`\,`}p$.

C'est intégrable si et seulement si $s > 1$, donc $p > ${ff(...inv(a))}$.`, r`**En $0$.** La plus petite puissance domine : $f(x)^p \sim \dfrac{1}{x^s}$ avec $s = ${a[0] === a[1] ? '' : ff(...a) + r`\,`}p$. Il faut $s < 1$, donc $p < ${ff(...inv(a))}$.

**En $+\infty$.** La plus grande puissance domine : $f(x)^p \sim \dfrac{1}{x^s}$ avec $s = ${b[0] === b[1] ? '' : ff(...b) + r`\,`}p$. Il faut $s > 1$, donc $p > ${ff(...inv(b))}$.`][t] + r`

L'ensemble cherché est $${tex}$. ${t === 2 ? r`Sur $]0 ; +\infty[$, appartenir à $L^p$ n'entraîne rien pour les exposants plus petits ni plus grands.` : t ? r`Près de $+\infty$, augmenter $p$ aide, car $f \le 1$.` : r`Près de $0$, diminuer $p$ aide, car $f \ge 1$.`}`
});
};
const mesDomination = () => {
const a = rnd(2, 6), q = r`1 + ${a}x^2`, R = r`[0 ; +\infty[`;
const [f, E, ok, ko, why, mess] = pick([
[r`n\sin\left(\dfrac{x}{n}\right)e^{-${a}x}`, R, r`x\,e^{-${a}x}`, [r`e^{-${a}x}`, r`n\,e^{-${a}x}`, 'x'], r`$|\sin u| \le |u|$ donne $\left|n\sin\frac{x}{n}\right| \le x$. La fonction $e^{-${a}x}$ est trop petite pour $x > 1$, $n\,e^{-${a}x}$ dépend de $n$, et $x$ n'est pas intégrable.`,
[r`Pour $x > 1$, $f_n(x)$ tend vers $x\,e^{-${a}x}$, qui est plus grand que $e^{-${a}x}$ : cette fonction est trop petite.`, r`Cette fonction dépend de $n$ : il faut une seule fonction $g$, la même pour toutes les $f_n$.`, r`Elle majore bien les $f_n$, mais $\int_0^{+\infty} x\,dx = +\infty$ : elle n'est pas intégrable.`]],
[r`\dfrac{\cos(nx)}{${q}}`, R, r`\dfrac{1}{${q}}`, [r`\dfrac{|\cos(nx)|}{${q}}`, '1', r`\dfrac{1}{1 + ${a}x}`], r`$|\cos(nx)| \le 1$ suffit. Le majorant $\frac{|\cos(nx)|}{${q}}$ dépend de $n$, et les deux autres ne sont pas intégrables sur $[0 ; +\infty[$.`,
[r`Cette fonction dépend de $n$ : il faut une seule fonction $g$, la même pour toutes les $f_n$.`, r`La constante $1$ majore bien les $f_n$, mais elle n'est pas intégrable sur $[0 ; +\infty[$.`, r`En $+\infty$, elle se comporte comme $\frac{1}{${a}x}$ : elle n'est pas intégrable sur $[0 ; +\infty[$.`]],
[r`\dfrac{x^n}{${a} + x}`, '[0 ; 1]', r`\dfrac{1}{${a}}`, ['0', r`\dfrac{x^n}{${a}}`, r`\dfrac{1}{x}`], r`$x^n \le 1$ et $${a} + x \ge ${a}$. Une constante est intégrable sur un segment. La limite $0$ ne majore pas $f_n$, $\frac{x^n}{${a}}$ dépend de $n$, et $\frac{1}{x}$ n'est pas intégrable en $0$.`,
[r`$0$ est la limite des $f_n(x)$ pour $x < 1$, mais $f_n(x) > 0$ dès que $x > 0$ : elle ne les majore pas.`, r`Cette fonction dépend de $n$ : il faut une seule fonction $g$, la même pour toutes les $f_n$.`, r`Elle majore bien les $f_n$, mais elle n'est pas intégrable près de $0$.`]],
[r`\left(1 + \dfrac{x}{n}\right)^n e^{-${a}x}`, R, a === 2 ? 'e^{-x}' : `e^{-${a - 1}x}`, [`e^{-${a}x}`, 'e^{x}', r`(1 + x)^n e^{-${a}x}`], r`$\left(1 + \frac{x}{n}\right)^n \le e^x$, d'où $f_n(x) \le e^{-${a === 2 ? '' : a - 1}x}$. La fonction $e^{-${a}x}$ est plus petite que $f_n$, $e^x$ n'est pas intégrable, et la dernière dépend de $n$.`,
[r`Le facteur $\left(1 + \frac{x}{n}\right)^n$ est plus grand que $1$ pour $x > 0$ : cette fonction est plus petite que $f_n$.`, r`Elle majore bien les $f_n$, mais elle tend vers $+\infty$ : elle n'est pas intégrable sur $[0 ; +\infty[$.`, r`Cette fonction dépend de $n$ : il faut une seule fonction $g$, la même pour toutes les $f_n$.`]],
[r`\dfrac{nx}{(1 + nx)(${q})}`, R, r`\dfrac{1}{${q}}`, [r`\dfrac{nx}{${q}}`, '1', r`\dfrac{x}{${q}}`], r`$0 \le \frac{nx}{1 + nx} \le 1$. Le majorant $\frac{nx}{${q}}$ dépend de $n$, $1$ n'est pas intégrable. La fonction $\frac{x}{${q}}$ est équivalente à $\frac{1}{${a}x}$ en $+\infty$ : elle n'est pas intégrable, et elle est trop petite près de $0$.`,
[r`Cette fonction dépend de $n$ : il faut une seule fonction $g$, la même pour toutes les $f_n$.`, r`La constante $1$ majore bien les $f_n$, mais elle n'est pas intégrable sur $[0 ; +\infty[$.`, r`En $+\infty$, elle se comporte comme $\frac{1}{${a}x}$ : elle n'est pas intégrable sur $[0 ; +\infty[$.`]],
[r`\dfrac{1}{x^2 + ${a} + \sin(nx)}`, R, r`\dfrac{1}{x^2 + ${a - 1}}`, [r`\dfrac{1}{x^2 + ${a}}`, r`\dfrac{1}{x^2 + ${a + 1}}`, '1'], r`$\sin(nx) \ge -1$, donc le dénominateur est au moins $x^2 + ${a - 1}$. Les deux autres fractions sont trop petites quand $\sin(nx) < 0$, et $1$ n'est pas intégrable.`,
[r`Quand $\sin(nx) < 0$, le dénominateur de $f_n(x)$ est plus petit que $x^2 + ${a}$ : la fraction $f_n(x)$ est alors plus grande que celle-ci.`, r`Le dénominateur de $f_n(x)$ est toujours au plus $x^2 + ${a + 1}$ : cette fraction minore les $f_n$, elle ne les majore pas.`, r`La constante $1$ n'est pas intégrable sur $[0 ; +\infty[$.`]],
[r`\dfrac{e^{-x^2/n}}{${a} + x^2}`, R, r`\dfrac{1}{${a} + x^2}`, [`e^{-x^2}`, r`\dfrac{1}{${a} + x}`, r`\dfrac{e^{-x^2/n}}{${a}}`], r`$e^{-x^2/n} \le 1$. La fonction $e^{-x^2}$ devient plus petite que $f_n$ quand $n$ est grand, $\frac{1}{${a} + x}$ n'est pas intégrable, et la dernière dépend de $n$.`,
[r`Pour $x$ fixé, $f_n(x)$ tend vers $\frac{1}{${a} + x^2}$, qui dépasse $e^{-x^2}$ quand $x$ est grand : cette fonction est trop petite.`, r`En $+\infty$, elle se comporte comme $\frac{1}{x}$ : elle n'est pas intégrable sur $[0 ; +\infty[$.`, r`Cette fonction dépend de $n$ : il faut une seule fonction $g$, la même pour toutes les $f_n$.`]]
]);
return qcm({
title: 'Trouver une fonction dominante', skill: 'Vérifier l\'hypothèse de domination',
statement: r`Pour $n \ge 1$, on pose $f_n(x) = ${f}$ sur $${E}$. On veut appliquer le théorème de convergence dominée.

**Quelle fonction $g$ peut servir de fonction dominante ?**`,
options: [ok, ...ko].map((g) => `$g(x) = ${g}$`), explanations: ['', ...mess],
hint1: r`Une bonne fonction $g$ remplit trois conditions. Lesquelles ?`, hint2: r`$|f_n(x)| \le g(x)$ pour tout $n$ et presque tout $x$, $g$ ne dépend pas de $n$, et $g$ est intégrable sur $${E}$.`,
solution: r`$g(x) = ${ok}$ convient : elle majore $|f_n|$ pour tout $n$, elle ne dépend pas de $n$, et elle est intégrable sur $${E}$.

${why}`
});
};
const mesSerie = () => {
const k = rnd(1, 4), c = rnd(1, 6), m = rnd(1, 4), d = rnd(0, 5), car = Math.random() < 0.4, xk = pw('x', k), xk2 = `x^{${k === 1 ? 'n' : `${k}n`}}`, P = lin([c, d], [pw('x', m), '']);
const pr = d ? `\\left(${P}\\right)` : P;
let num = c * (d ? 1 : 1), den = m + 1; num = c + d * (m + 1);
if (car) { const n2 = c * (m + k + 1 - (m + 1)), d2 = (m + 1) * (m + k + 1), n3 = d * k, d3 = k + 1; num = n2 * d3 + n3 * d2; den = d2 * d3; }
const g = pgcd(num, den); num /= g; den /= g;
return exo({
title: 'Échanger une série et une intégrale', skill: 'Utiliser le théorème de Tonelli pour une série',
statement: r`Calculer $S = \displaystyle\sum_{n \ge 0} \int_0^{\,1} ${pr}\left(1 - ${xk}\right)${car ? '^2' : ''}${xk2}\,dx$.

${REEL}`,
answer: qa(num, den), placeholder: 'Ex. : 11/6',
hint1: r`Calculer chaque intégrale séparément serait long. Que devient la somme si tu la fais **avant** l'intégrale ?`, hint2: r`Toutes les fonctions sont positives sur $[0 ; 1]$ : on peut échanger sans autre vérification. Ensuite, c'est une série géométrique.`,
solution: r`Sur $[0 ; 1]$, tous les termes sont positifs et mesurables : le théorème de Tonelli permet d'échanger la somme et l'intégrale.
$$S = \int_0^{\,1} ${pr}\left(1 - ${xk}\right)${car ? '^2' : ''} \sum_{n \ge 0} ${xk2}\,dx.$$

Pour $0 \le x < 1$, $\displaystyle\sum_{n \ge 0} ${xk2} = \dfrac{1}{1 - ${xk}}$. Le point $x = 1$ est négligeable. Un facteur $1 - ${xk}$ se simplifie :
$$S = \int_0^{\,1} ${car ? `${pr}\\left(1 - ${xk}\\right)` : pr}\,dx =${ff(num, den)}.$$

${car ? 'La positivité suffit : il est inutile d\'étudier la convergence de la série de fonctions.' : r`La convergence n'est pas normale près de $1$ : c'est la positivité qui rend l'échange possible.`}`
});
};
const mesNiveau = () => {
let f, c, tot, l; do { f = Array.from({ length: 7 }, () => rnd(0, 6)); c = rnd(1, 4); l = []; for (let i = 0; i < 6; i++) { const [a, b] = [f[i], f[i + 1]], h = Math.max(a, b), m = Math.min(a, b); l.push(h <= c ? [0, 1] : m >= c ? [1, 1] : [h - c, h - m]); } tot = l.reduce(([n, d], [a, b]) => { const g = pgcd(n * b + a * d, d * b); return [(n * b + a * d) / g, d * b / g]; }, [0, 1]); } while (l.filter(([a, b]) => a && a < b).length < 2 || tot[1] === 1 || tot[1] > 20 || f.some((y, i) => i && y === c && f[i - 1] === c));
const P = plan(0, 6, 0, 6, 44, 32), A = f.map((y, x) => [x, y]);
const fig = svg(P.w, P.h, `Quadrillage d'unité 1. La courbe de f, bleue, est la ligne brisée qui joint les points ${points(A)}. Droite horizontale rouge en pointillés d'équation y = ${c}.`, P.body + ligne(A.map(([x, y]) => [P.X(x), P.Y(y)]), BLUE) + L(P.X(0), P.Y(c), P.X(6), P.Y(c), { c: RED, d: '7 4' }) + A.map(([x, y]) => dot(P.X(x), P.Y(y), BLUE, 3)).join(''));
return exo({
title: 'Mesure d\'un ensemble de niveau', skill: 'Lire la mesure d\'un ensemble sur un graphique',
statement: r`Voici la courbe d'une fonction $f$, affine par morceaux sur $[0 ; 6]$.${fig}**Calculer $\lambda\left(\{f > ${c}\}\right)$, la mesure de Lebesgue de l'ensemble des $x$ tels que $f(x) > ${c}$.**

${REEL}`,
answer: qa(...tot), placeholder: 'Ex. : 19/6',
hint1: r`Repère les parties de la courbe situées au-dessus de la droite rouge. Que mesures-tu : une hauteur, une aire ou une longueur sur l'axe des abscisses ?`, hint2: r`Sur chaque segment, la courbe est une droite : la longueur cherchée s'obtient par proportionnalité.`,
solution: r`On découpe $[0 ; 6]$ en intervalles de longueur $1$ et on calcule, sur chacun, la longueur de la partie où $f > ${c}$ :

${l.map(([a, b], i) => r`• sur $[${i} ; ${i + 1}]$, $f$ va de $${f[i]}$ à $${f[i + 1]}$ : ${a === 0 ? 'longueur $0$' : a === b ? 'longueur $1$' : r`longueur $\dfrac{${Math.max(f[i], f[i + 1])} - ${c}}{${Math.max(f[i], f[i + 1])} - ${Math.min(f[i], f[i + 1])}} = ${ff(a, b)}$`}`).join(' ;\n\n')}.

La mesure totale est $\lambda(\{f > ${c}\}) = ${l.filter(([a]) => a).map((x) => ff(...x)).join(' + ')} = ${ff(...tot)}$.

L'intégrale de Lebesgue se construit ainsi, par les hauteurs : $\displaystyle\int f\,d\lambda = \int_0^{+\infty} \lambda(\{f > t\})\,dt$.`
});
};
const mesTheoreme = () => {
const M = r`Le théorème de convergence monotone`, D = r`Le théorème de convergence dominée`, F = r`Le lemme de Fatou`, T = r`Le théorème de Tonelli`, B = r`Le théorème de Fubini`, k = rnd(2, 6);
const [q, ok, why] = pick([
[r`On pose $f_n(x) = \min\left(n, \dfrac{${k}}{x}\right)$ sur $]0 ; 1]$. On veut montrer que $\displaystyle\int_0^{\,1} f_n(x)\,dx \to +\infty$.`, M, r`La suite $(f_n)$ est positive et croissante, et sa limite $\frac{${k}}{x}$ a une intégrale infinie. Aucune fonction intégrable ne peut dominer les $f_n$.`],
[r`On veut la limite de $\displaystyle\int_0^{+\infty} \dfrac{n\sin(x/n)}{x(1 + ${k}x^2)}\,dx$.`, D, r`$\left|\frac{n\sin(x/n)}{x}\right| \le 1$, donc $\frac{1}{1 + ${k}x^2}$ domine toutes les fonctions. Elles changent de signe et la suite n'est pas monotone.`],
[r`$f$ est mesurable et **positive** sur $\mathbb{R}^2$. On ne sait pas si elle est intégrable. On veut intégrer d'abord en $y$, puis en $x$, au lieu de l'inverse.`, T, r`Pour une fonction positive, l'échange est toujours permis, même si la valeur commune est $+\infty$.`],
[r`$f$ est mesurable sur $\mathbb{R}^2$ et change de signe. On a vérifié que $\displaystyle\iint |f| = ${k}$. On veut intégrer $f$ d'abord en $y$, puis en $x$, au lieu de l'inverse.`, B, r`La fonction change de signe, mais $|f|$ a une intégrale finie : $f$ est intégrable, et l'échange est permis.`],
[r`Les $f_n$ sont mesurables et positives, $f_n \to f$ presque partout, et $\displaystyle\int f_n \le ${k}$ pour tout $n$. On ne sait rien de plus. On veut montrer que $\displaystyle\int f \le ${k}$.`, F, r`Sans monotonie ni domination, on n'a que l'inégalité $\int \liminf f_n \le \liminf \int f_n$. Elle suffit ici.`],
[r`Les $f_n$ sont mesurables et positives, $f_n \to f$ presque partout, et $\displaystyle\int f_n \to 0$. On ne sait rien de plus. On veut montrer que $f = 0$ presque partout.`, F, r`On obtient $0 \le \int f \le \liminf \int f_n = 0$, donc $f = 0$ presque partout.`],
[r`$f$ est mesurable et positive sur $\mathbb{R}$. On ne sait pas si elle est intégrable. On veut montrer que $\displaystyle\int_{-n}^n f \to \int_{\mathbb{R}} f$.`, M, r`Les fonctions $f\mathbf{1}_{[-n ; n]}$ sont positives et croissent vers $f$. La limite peut être $+\infty$, donc aucune domination n'est garantie.`],
[r`$f$ est **intégrable** sur $\mathbb{R}$ et change de signe. On veut montrer que $\displaystyle\int_{-${k}n}^{${k}n} f \to \int_{\mathbb{R}} f$.`, D, r`$|f\mathbf{1}_{[-${k}n ; ${k}n]}| \le |f|$, qui est intégrable. La monotonie n'est pas garantie, car $f$ change de signe.`],
[r`Soit $F(t) = \displaystyle\int_{\mathbb{R}} e^{-${k}x^2}\cos(tx)\,dx$. On veut montrer que $F$ est continue.`, D, r`Pour toute suite $t_n \to t$, les fonctions $e^{-${k}x^2}\cos(t_nx)$ convergent simplement et sont dominées par $e^{-${k}x^2}$.`],
[r`$f$ est mesurable et positive sur $\mathbb{R}$. On veut montrer que $\displaystyle\int_{\mathbb{R}} f\,d\lambda = \int_0^{+\infty} \lambda(\{f > t\})\,dt$.`, T, r`On écrit $f(x) = \int_0^{+\infty} \mathbf{1}_{\{t < f(x)\}}\,dt$, puis on échange l'ordre des deux intégrales de cette fonction positive de $(x, t)$.`]
]);
const autres = { [T]: [M, D, F], [B]: [M, D, F], [M]: [D, T, B] }[ok] || [M, D, F, T].filter((x) => x !== ok);
return qcm({
title: 'Choisir le théorème qui s\'applique', skill: 'Choisir le bon théorème de passage à la limite ou d\'échange',
statement: q + '\n\n**Quel résultat permet de conclure directement ?**',
options: [ok, ...autres],
explanations: ['', ...autres.map((x) => ({
[M]: r`Ce théorème demande une suite croissante de fonctions positives. L'énoncé en fournit-il une ?`,
[D]: r`Ce théorème demande une suite de fonctions et une même fonction intégrable qui les majore toutes en valeur absolue. Laquelle prendrais-tu ?`,
[F]: r`Ce lemme demande des fonctions positives et ne donne qu'une inégalité entre une intégrale et une limite inférieure. Est-ce suffisant ici ?`,
[T]: r`Ce théorème échange l'ordre de deux intégrales pour une fonction positive de deux variables. Y a-t-il ici deux intégrales à échanger ?`,
[B]: r`Ce théorème échange l'ordre de deux intégrales pour une fonction intégrable de deux variables. Y a-t-il ici deux intégrales à échanger ?`
})[x])],
hint1: r`Relève les hypothèses : signe, monotonie, majoration, intégrabilité. Laquelle est donnée ? Laquelle manque ?`, hint2: r`Croissance et positivité : convergence monotone. Majorant intégrable : convergence dominée. Positivité seule : Fatou pour une suite, Tonelli pour deux variables.`,
solution: `**${ok}.** ${why}`
});
};
const mesEchange = () => {
const a = rnd(1, 4), k = rnd(1, 4), c = rnd(1, 4), t = rnd(0, 1);
const s = c + a ** (t ? 3 : 2), num = k * (s - c), den = (t ? 3 : 2) * c * s, g = t ? r`\dfrac{y}{(${c} + y^3)^2}` : r`\dfrac{1}{(${c} + y^2)^2}`, y0 = k === 1 ? 'x' : r`x/${k}`;
return exo({
title: 'Changer l\'ordre d\'intégration', skill: 'Décrire un domaine dans l\'autre ordre',
statement: r`Calculer $I = \displaystyle\int_0^{\,${k * a}} \left(\int_{${y0}}^{\,${a}} ${g}\,dy\right) dx$.

${REEL}`,
answer: qa(num, den), placeholder: 'Ex. : 3/20',
hint1: r`L'intégrale intérieure n'est pas simple à calculer. Dessine le domaine des $(x, y)$ et décris-le en choisissant $y$ d'abord.`, hint2: r`Le domaine est aussi l'ensemble des $(x, y)$ tels que $0 \le y \le ${a}$ et $0 \le x \le ${k === 1 ? 'y' : `${k}y`}$.`,
solution: r`La fonction est positive : le théorème de Tonelli permet de changer l'ordre.

Le domaine est défini par $0 \le x \le ${k * a}$ et $${k === 1 ? 'x' : r`\dfrac{x}{${k}}`} \le y \le ${a}$. C'est aussi $0 \le y \le ${a}$ et $0 \le x \le ${k === 1 ? 'y' : `${k}y`}$. Donc
$$I = \int_0^{\,${a}} ${g} \left(\int_0^{\,${k === 1 ? 'y' : `${k}y`}} dx\right) dy = \int_0^{\,${a}} ${k === 1 ? '' : `${k} \\times `}${t ? r`\dfrac{y^2}{(${c} + y^3)^2}` : r`\dfrac{y}{(${c} + y^2)^2}`}\,dy.$$

Cette fois, on voit une primitive : $-${ff(k, t ? 3 : 2) === '1' ? '' : ff(k, t ? 3 : 2) + r`\times `}\dfrac{1}{${c} + y^${t ? 3 : 2}}$. Donc
$$I = ${ff(k, t ? 3 : 2) === '1' ? '' : ff(k, t ? 3 : 2)}\left(${ff(1, c)} - ${ff(1, s)}\right) = ${ff(num, den)}.$$`
});
};
const mesConcentration = () => {
let a, b; do { a = rnd(1, 5); b = rnd(2, 9); } while (b <= a); const h = rnd(1, 5);
return exo({
title: 'Bosse qui se concentre : convergence dans Lᵖ', skill: 'Comparer convergence presque partout et convergence dans Lᵖ',
statement: r`Pour $n \ge 1$, on pose $f_n(x) = ${h === 1 ? '' : h}${pw('n', a)}\,\mathbf{1}_{]0 ; n^{-${b}}[}(x)$ sur $]0 ; 1[$. La suite $(f_n)$ tend vers $0$ en tout point.

**Pour quels réels $p \ge 1$ a-t-on $\|f_n\|_p \to 0$ ?**

*Écrire un intervalle, avec des entiers ou des fractions irréductibles, par exemple [1 ; 3/2[.*`,
answer: `[1;${qa(b, a)}[`, placeholder: '[1 ; …[',
hint1: r`Calcule $\|f_n\|_p^p$ : c'est l'intégrale d'une fonction qui ne prend qu'une valeur non nulle.`, hint2: r`$\displaystyle\int_0^{\,1} |f_n|^p = (\text{hauteur})^p \times (\text{largeur})$. Regarde le signe de l'exposant de $n$.`,
solution: r`$f_n$ vaut $${h === 1 ? '' : h}${pw('n', a)}$ sur un intervalle de longueur $n^{-${b}}$, et $0$ ailleurs. Donc
$$\|f_n\|_p^p = ${h === 1 ? '' : `${h}^p \\times `}n^{${a === 1 ? '' : a}p} \times n^{-${b}} = ${h === 1 ? '' : `${h}^p\\,`}n^{${a === 1 ? '' : a}p - ${b}}.$$

Cette quantité tend vers $0$ si et seulement si $${a === 1 ? '' : a}p < ${b}$, soit $p < ${ff(b, a)}$. Avec $p \ge 1$, on obtient $\left[1 ; ${ff(b, a)}\right[$.

La convergence en tout point ne suffit donc pas. Pour $p \ge ${ff(b, a)}$, le théorème de convergence dominée ne peut pas s'appliquer à $|f_n|^p$ : aucune fonction intégrable ne les domine toutes.`
});
};
const mesErreur = () => {
const k = rnd(2, 7), banque = [
{ intro: r`Un étudiant étudie $f_n(x) = \dfrac{${k}n}{1 + n^2x^2}$ sur $[0 ; 1]$, pour $n \ge 1$.`, fausse: 1,
lignes: [r`Pour tout $x \in [0 ; 1]$, $f_n(x) \to 0$.`, r`$\displaystyle\int_0^{\,1} f_n(x)\,dx = ${k}\arctan(n)$, qui tend vers $${k % 2 ? r`\dfrac{${k}\pi}{2}` : `${k === 2 ? '' : k / 2}\\pi`}$.`, r`S'il existait une fonction intégrable $g$ avec $|f_n| \le g$ pour tout $n$, la limite serait $0$.`, r`Aucune fonction intégrable ne domine donc toutes les $f_n$.`],
pourquoi: r`Au point $0$, $f_n(0) = ${k}n \to +\infty$.`, correction: r`$f_n(x) \to 0$ pour tout $x \in ]0 ; 1]$, donc seulement **presque partout** sur $[0 ; 1]$. Cela suffit pour le théorème de convergence dominée, et la suite du raisonnement est correcte.` },
{ intro: r`Une étudiante étudie $f(x) = \dfrac{\sin(${k}x)}{x}$ sur $]0 ; +\infty[$.`, fausse: 1,
lignes: [r`Pour $x \ge 1$, $|f(x)| \le \dfrac{1}{x}$, qui est intégrable sur $[1 ; +\infty[$.`, r`Pour tout $x > 0$, $|\sin(${k}x)| \le ${k}x$, donc $|f| \le ${k}$ sur $]0 ; 1]$, qui est de mesure finie.`, r`$f$ est intégrable sur $]0 ; 1]$ et sur $[1 ; +\infty[$, donc $f \in L^{\,1}(]0 ; +\infty[)$.`],
pourquoi: r`$\displaystyle\int_1^A \frac{1}{x}\,dx = \ln A \to +\infty$ : $x \mapsto \frac{1}{x}$ n'est pas intégrable sur $[1 ; +\infty[$.`, correction: r`$\displaystyle\int_1^{+\infty} |f| = +\infty$, donc $f \notin L^{\,1}(]0 ; +\infty[)$. Seule la limite de $\displaystyle\int_0^A f$ quand $A \to +\infty$ existe : l'intégrale est semi-convergente.` },
{ intro: r`Un étudiant étudie $g(x) = \dfrac{${k}}{\sqrt{x}}$ sur $]0 ; 1]$.`, fausse: 1,
lignes: [r`$g$ est positive et n'est pas bornée sur $]0 ; 1]$, donc $g \notin L^{\,1}(]0 ; 1])$.`, r`$g^2(x) = \dfrac{${k * k}}{x}$, et $\displaystyle\int_0^{\,1} \dfrac{${k * k}}{x}\,dx = +\infty$, donc $g \notin L^2(]0 ; 1])$.`, r`$g$ n'est donc ni dans $L^{\,1}(]0 ; 1])$, ni dans $L^2(]0 ; 1])$.`],
pourquoi: r`Une fonction non bornée peut être intégrable.`, correction: r`$\displaystyle\int_0^{\,1} \frac{${k}}{\sqrt{x}}\,dx = ${2 * k}$, donc $g \in L^{\,1}(]0 ; 1])$. En revanche, $g \notin L^2(]0 ; 1])$.` },
{ intro: r`Une étudiante étudie $F(t) = \displaystyle\int_0^{+\infty} \dfrac{${k}e^{-tx}}{1 + x}\,dx$ pour $t > 0$.`, fausse: 2,
lignes: [r`Pour $t > 0$ et $x \ge 0$, $0 \le \dfrac{${k}e^{-tx}}{1 + x} \le ${k}e^{-tx}$, donc $F(t)$ est bien définie.`, r`Pour tout $t > 0$, on a aussi $\dfrac{${k}e^{-tx}}{1 + x} \le \dfrac{${k}}{1 + x}$, qui est intégrable sur $[0 ; +\infty[$ et ne dépend pas de $t$.`, r`Par convergence dominée, $F$ est donc continue sur $]0 ; +\infty[$.`, r`De même, $F(t)$ a une limite finie quand $t$ tend vers $0$.`],
pourquoi: r`$\displaystyle\int_0^A \frac{${k}}{1 + x}\,dx = ${k}\ln(1 + A) \to +\infty$ : ce majorant n'est pas intégrable.`, correction: r`Pour $t \ge a$, avec $a > 0$ fixé, on domine par $${k}e^{-ax}$. $F$ est donc continue sur $]0 ; +\infty[$, mais $F(t) \to +\infty$ quand $t \to 0$, par convergence monotone.` },
{ intro: r`Un étudiant pose $f_n = ${k}\left(\mathbf{1}_{[n ; n + 1[} - \mathbf{1}_{[n + 1 ; n + 2[}\right)$ sur $\mathbb{R}$, pour $n \ge 0$, et cherche à intégrer $\sum f_n$.`, fausse: 2,
lignes: [r`Pour tout $n$, $\displaystyle\int f_n = ${k} - ${k} = 0$, donc $\displaystyle\sum_{n \ge 0} \int f_n = 0$.`, r`La série $\sum f_n$ converge en tout point, donc on peut échanger la somme et l'intégrale : $\displaystyle\int \sum_{n \ge 0} f_n = 0$.`, r`Les termes se simplifient : $\displaystyle\sum_{n \ge 0} f_n = ${k}\,\mathbf{1}_{[0 ; 1[}$.`, r`On obtient $\displaystyle\int_0^{\,1} ${k}\,dx = 0$.`],
pourquoi: r`La convergence en tout point ne suffit pas. Il faut par exemple des fonctions positives, ou $\displaystyle\sum \int |f_n| < +\infty$.`, correction: r`Ici, $\displaystyle\int |f_n| = ${2 * k}$ pour tout $n$ : la série des intégrales des valeurs absolues diverge. L'intégrale de la somme vaut $${k}$, et la somme des intégrales vaut $0$.` },
{ intro: r`Une étudiante étudie $f = ${k}\,\mathbf{1}_{\mathbb{Q}}$ sur $[0 ; 1]$.`, fausse: 4,
lignes: [r`$\mathbb{Q}$ est dénombrable, donc $\lambda(\mathbb{Q}) = 0$ et $f = 0$ presque partout.`, r`$f$ est donc intégrable au sens de Lebesgue, et $\displaystyle\int_{[0 ; 1]} f\,d\lambda = 0$.`, r`Tout intervalle non vide et non réduit à un point contient des rationnels et des irrationnels.`, r`Comme $f$ est égale presque partout à une fonction continue, $f$ est continue presque partout.`],
pourquoi: r`« Égale presque partout à une fonction continue » n'entraîne pas « continue presque partout ».`, correction: r`D'après la ligne $3$, $f$ n'est continue en **aucun** point. Elle n'est donc pas intégrable au sens de Riemann, alors qu'elle l'est au sens de Lebesgue.` },
{ intro: r`Un étudiant étudie $f_n(x) = ${k}x^n$ sur $[0 ; 1]$, pour $n \ge 1$.`, fausse: 4,
lignes: [r`$f_n(x) \to 0$ pour tout $x \in [0 ; 1[$, donc $f_n \to 0$ presque partout.`, r`$0 \le f_n \le ${k}$, et cette constante est intégrable sur $[0 ; 1]$.`, r`Par convergence dominée, $\displaystyle\int_0^{\,1} f_n(x)\,dx \to 0$.`, r`Le théorème donne aussi la convergence uniforme : $\displaystyle\sup_{[0 ; 1[} |f_n| \to 0$.`],
pourquoi: r`Le théorème de convergence dominée donne une convergence des **intégrales**, pas une convergence uniforme.`, correction: r`$\displaystyle\int_0^{\,1} f_n(x)\,dx = \frac{${k}}{n + 1} \to 0$, mais $\displaystyle\sup_{[0 ; 1[} |f_n| = ${k}$ pour tout $n$ : la convergence n'est pas uniforme sur $[0 ; 1[$.` },
{ intro: r`Un étudiant cherche la limite de $I_n = \displaystyle\int_0^{\,1} f_n(x)\,dx$, où $f_n = ${k}n\,\mathbf{1}_{]0 ; 1/n[}$.`, fausse: 2,
lignes: [r`Pour tout $x \in ]0 ; 1]$, $f_n(x) = 0$ dès que $n \ge \dfrac{1}{x}$, donc $f_n(x) \to 0$.`, r`Pour tout $n$, $|f_n| \le ${k}n$, et une constante est intégrable sur $[0 ; 1]$ : les $f_n$ sont dominées.`, r`Le théorème de convergence dominée s'applique donc.`, r`On en déduit $I_n \to 0$.`],
pourquoi: r`Le majorant $${k}n$ dépend de $n$ : ce n'est pas une fonction dominante.`, correction: r`On calcule directement $I_n = ${k}n \times \frac{1}{n} = ${k}$ pour tout $n$. La limite est $${k}$, et aucune fonction intégrable ne domine les $f_n$.` },
{ intro: r`Une étudiante cherche la limite de $I_n = \displaystyle\int_{\mathbb{R}} f_n\,d\lambda$, où $f_n = ${k}\,\mathbf{1}_{[n ; +\infty[}$.`, fausse: 3,
lignes: [r`Pour tout $x$, $f_n(x) = 0$ dès que $n > x$, donc $f_n \to 0$ en tout point.`, r`Les $f_n$ sont positives, et la suite $(f_n)$ est décroissante.`, r`La suite est monotone, donc le théorème de convergence monotone donne $I_n \to \displaystyle\int 0\,d\lambda$.`, r`La limite cherchée est donc $0$.`],
pourquoi: r`Le théorème de convergence monotone demande une suite **croissante** de fonctions positives. Pour une suite décroissante, il faut en plus que l'une des intégrales soit finie.`, correction: r`Ici, $I_n = +\infty$ pour tout $n$ : la suite ne tend pas vers $0$.` },
{ intro: r`Un étudiant étudie un ouvert $U$ de $\mathbb{R}$ qui contient tous les rationnels.`, fausse: 4,
lignes: [r`On range les rationnels en une suite $(r_n)_{n \ge 1}$ et on pose $U = \displaystyle\bigcup_{n \ge 1} \left]r_n - \frac{1}{${k}^n} ; r_n + \frac{1}{${k}^n}\right[$.`, r`$U$ est une réunion d'intervalles ouverts : c'est un ouvert, donc un ensemble mesurable.`, r`$U$ contient tous les rationnels : il est dense dans $\mathbb{R}$.`, r`Un ouvert dense remplit presque tout $\mathbb{R}$, donc $\lambda(U) = +\infty$.`],
pourquoi: r`La densité ne dit rien sur la mesure.`, correction: r`Par sous-additivité, $\lambda(U) \le \displaystyle\sum_{n \ge 1} \frac{2}{${k}^n} = ${ff(2, k - 1)}$ : cet ouvert dense a une mesure finie.` },
{ intro: r`Une étudiante calcule $J = \displaystyle\int_0^{\,1}\left(\int_0^{\,1} ${k}\,\dfrac{x^2 - y^2}{(x^2 + y^2)^2}\,dy\right)dx$.`, fausse: 3,
lignes: [r`Pour $x > 0$, $y \mapsto \dfrac{y}{x^2 + y^2}$ a pour dérivée $\dfrac{x^2 - y^2}{(x^2 + y^2)^2}$.`, r`L'intégrale intérieure vaut donc $\dfrac{${k}}{1 + x^2}$, et $J = ${k} \times \dfrac{\pi}{4}$.`, r`D'après le théorème de Fubini, intégrer d'abord en $x$, puis en $y$, donne la même valeur $J$.`, r`Or échanger les rôles de $x$ et $y$ change le signe de la fonction : cette autre intégrale vaut donc aussi $-J$, et $J = 0$.`],
pourquoi: r`Le théorème de Fubini demande que la fonction soit intégrable sur $]0 ; 1[^2$, ce qui n'a pas été vérifié.`, correction: r`Les deux intégrales itérées valent $${k}\frac{\pi}{4}$ et $-${k}\frac{\pi}{4}$ : elles sont différentes. Cela prouve que la fonction n'est pas intégrable sur le carré.` },
{ intro: r`Un étudiant étudie $f(x) = \dfrac{${k}}{1 + |x|}$ sur $\mathbb{R}$.`, fausse: 3,
lignes: [r`$f$ est continue, donc mesurable, et elle est bornée par $${k}$.`, r`$\displaystyle\int_{\mathbb{R}} f^2 = 2\int_0^{+\infty} \dfrac{${k * k}}{(1 + x)^2}\,dx = ${2 * k * k}$, donc $f \in L^2(\mathbb{R})$.`, r`On sait que $L^2 \subset L^{\,1}$, donc $f$ est intégrable sur $\mathbb{R}$.`, r`$f$ est donc à la fois dans $L^{\,1}(\mathbb{R})$ et dans $L^2(\mathbb{R})$.`],
pourquoi: r`L'inclusion $L^2 \subset L^{\,1}$ n'est vraie que sur un ensemble de mesure **finie**.`, correction: r`$\int_0^A \frac{${k}}{1 + x}\,dx = ${k}\ln(1 + A) \to +\infty$ : $f$ n'est pas intégrable sur $\mathbb{R}$, bien qu'elle soit dans $L^2(\mathbb{R})$.` }
], fausse = pick([1, 2, 3, 4]), b = pick(banque.filter((x) => x.fausse === fausse));
return G._errorQuestion(Object.assign({ sujet: 'hypothèses des théorèmes d\'intégration', competence: 'Contrôler les hypothèses d\'un théorème d\'intégration', indice: 'Pour chaque ligne, nomme le théorème utilisé et vérifie chacune de ses hypothèses.', indice2: 'À surveiller : un majorant intégrable qui ne dépend pas de $n$, le sens de la monotonie, une mesure finie, l\'intégrabilité, et ce que le théorème affirme exactement.' }, b), 'L3-MES', 3);
};
const mesJuger = () => juger({
titre: 'Mesure et intégrale : juger des affirmations', competence: 'Connaître les contre-exemples de la théorie de la mesure',
sujet: r`Les ensembles et les fonctions sont mesurables. On note $\lambda$ la mesure de Lebesgue sur $\mathbb{R}$.`,
indice: r`Teste chaque affirmation sur des fonctions indicatrices d'intervalles qui se déplacent, se resserrent ou s'étalent.`,
vrai: [
propo(r`Toute partie dénombrable de $\mathbb{R}$ est négligeable.`, 1, r`C'est une réunion dénombrable de points, chacun de mesure nulle.`),
propo(r`Si $f \ge 0$ et $\int f\,d\lambda = 0$, alors $f = 0$ presque partout.`, 1, r`D'après l'inégalité de Markov, chaque ensemble $\{f \ge \frac{1}{n}\}$ est négligeable, et leur réunion est $\{f > 0\}$.`),
propo(r`Si $f$ est intégrable, alors $f$ est finie presque partout.`, 1, r`$\lambda(\{|f| = +\infty\}) \le \frac{1}{n}\int |f|$ pour tout $n$.`),
propo(r`$L^2([0 ; 1]) \subset L^{\,1}([0 ; 1])$.`, 1, r`Par l'inégalité de Cauchy-Schwarz, $\int_0^{\,1} |f| \le \|f\|_2 \times \|1\|_2 = \|f\|_2$.`),
propo(r`Si $\sum \int |f_n|\,d\lambda$ converge, alors $\sum f_n(x)$ converge pour presque tout $x$.`, 1, r`$\int \sum |f_n| = \sum \int |f_n| < +\infty$, donc $\sum |f_n(x)|$ est finie presque partout.`),
propo(r`Si $(f_n)$ est positive et croissante vers $f$, alors $\int f_n \to \int f$, même si $\int f = +\infty$.`, 1, r`C'est le théorème de convergence monotone, qui ne demande aucune intégrabilité.`)
],
faux: [
propo(r`Un ouvert dense de $\mathbb{R}$ est de mesure infinie.`, 0, r`En entourant le $n$-ième rationnel d'un intervalle de longueur $\frac{\varepsilon}{2^n}$, on obtient un ouvert dense de mesure au plus $\varepsilon$.`),
propo(r`$L^2(\mathbb{R}) \subset L^{\,1}(\mathbb{R})$.`, 0, r`$\frac{1}{1 + |x|}$ est dans $L^2(\mathbb{R})$, mais pas dans $L^{\,1}(\mathbb{R})$.`),
propo(r`Si $f_n \ge 0$ et $f_n \to 0$ presque partout, alors $\int f_n \to 0$.`, 0, r`$n\mathbf{1}_{]0 ; 1/n[}$ tend vers $0$ partout, mais son intégrale vaut toujours $1$.`),
propo(r`Si $f$ est continue et intégrable sur $\mathbb{R}$, alors $f(x) \to 0$ quand $x \to +\infty$.`, 0, r`Des pics de hauteur $1$ en chaque entier $n$, de largeur $\frac{1}{2^n}$, donnent une fonction intégrable sans limite.`),
propo(r`Si $\int |f_n|\,d\lambda \to 0$, alors $f_n \to 0$ presque partout.`, 0, r`Des indicatrices d'intervalles de plus en plus courts, qui balaient $[0 ; 1]$ sans fin, ne convergent en aucun point de $[0 ; 1]$. Seule une suite extraite converge presque partout.`),
propo(r`Toute partie négligeable de $\mathbb{R}$ est dénombrable.`, 0, r`L'ensemble de Cantor est négligeable et non dénombrable.`)
]
});
const mesOrdre = () => pick([
() => preuve('lemme de Fatou', r`Les $f_n$ sont mesurables et positives. On admet le théorème de convergence monotone et on veut montrer que $\int \liminf f_n \le \liminf \int f_n$.`, [
r`On pose $g_n = \inf_{k \ge n} f_k$. Ces fonctions sont mesurables et positives, et la suite $(g_n)$ est croissante.`,
r`La limite de cette suite $(g_n)$ est, par définition, $\liminf f_n$.`,
r`Le théorème de convergence monotone donne donc $\int \liminf f_n = \lim \int g_n$.`,
r`Pour majorer cette limite, on remarque que $g_n \le f_n$, d'où $\int g_n \le \int f_n$, puis $\lim \int g_n \le \liminf \int f_n$.`,
r`On enchaîne l'égalité et cette dernière inégalité : c'est le résultat.`
], r`l'infimum à partir du rang $n$ fabrique une suite croissante, à laquelle la convergence monotone s'applique.`),
() => preuve('convergence dominée à partir du lemme de Fatou', r`Les $f_n$ et $f$ sont mesurables, $f_n \to f$ presque partout et $|f_n| \le g$ presque partout, avec $g$ intégrable. On veut montrer que $\int f_n \to \int f$.`, [
r`En passant à la limite dans $|f_n| \le g$, on obtient $|f| \le g$ presque partout : $f$ est intégrable.`,
r`Par inégalité triangulaire, $|f_n - f| \le |f_n| + |f| \le 2g$ : les fonctions $h_n = 2g - |f_n - f|$ sont positives presque partout.`,
r`On applique le lemme de Fatou à ces fonctions $h_n$, qui tendent vers $2g$ : $\int 2g \le \liminf \int h_n = \int 2g - \limsup \int |f_n - f|$.`,
r`Comme $\int 2g$ est finie, on peut la retrancher des deux côtés : $\limsup \int |f_n - f| \le 0$.`,
r`Donc $\int |f_n - f| \to 0$, et $\left|\int f_n - \int f\right| \le \int |f_n - f|$ permet de conclure.`
], r`la fonction dominante sert deux fois : elle rend $h_n$ positive, et son intégrale finie peut être simplifiée.`),
() => preuve('un ensemble dénombrable est négligeable', r`$D = \{x_1, x_2, x_3, \dots\}$ est une partie dénombrable de $\mathbb{R}$. On veut montrer que $\lambda(D) = 0$, sans utiliser la mesure d'un point.`, [
r`Soit $\varepsilon > 0$. Pour chaque $n \ge 1$, on choisit un intervalle ouvert $I_n$ de longueur $\frac{\varepsilon}{2^n}$ qui contient $x_n$.`,
r`La réunion de ces intervalles contient $D$, donc $\lambda(D) \le \lambda\left(\bigcup_{n \ge 1} I_n\right)$.`,
r`Par sous-additivité, cette dernière mesure est au plus $\sum_{n \ge 1} \frac{\varepsilon}{2^n} = \varepsilon$.`,
r`Ainsi $0 \le \lambda(D) \le \varepsilon$ pour tout $\varepsilon > 0$, donc $\lambda(D) = 0$.`
], r`une infinité de petites longueurs peut avoir une somme aussi petite que l'on veut.`),
() => preuve('une fonction positive d\'intégrale nulle', r`$f$ est mesurable et positive, avec $\int f\,d\lambda = 0$. On veut montrer que $f = 0$ presque partout.`, [
r`Pour $n \ge 1$, on pose $A_n = \left\{f \ge \frac{1}{n}\right\}$. L'inégalité de Markov donne $\lambda(A_n) \le n\int f\,d\lambda$.`,
r`Comme $\int f\,d\lambda = 0$, chacun de ces ensembles $A_n$ est négligeable.`,
r`La réunion de ces ensembles négligeables est donc négligeable, car elle est dénombrable.`,
r`Or cette réunion est $\{f > 0\}$ : si $f(x) > 0$, alors $f(x) \ge \frac{1}{n}$ pour $n$ assez grand.`,
r`Donc $\lambda(\{f > 0\}) = 0$, c'est-à-dire $f = 0$ presque partout.`
], r`on découpe une condition stricte, $f > 0$, en une infinité dénombrable de conditions larges.`)
])();
const mesChangement = () => {
const a = rnd(1, 5), k = rnd(0, 3), b = rnd(2, 9), c = rnd(1, 5), [g, g0, maj] = pick([[r`\dfrac{${b}}{1 + ${c === 1 ? '' : c}x^2}`, b, r`${b}`], [r`\dfrac{${b} + x}{1 + x}`, b, r`${Math.max(b, 1)}`], [r`${b}\cos(${c === 1 ? '' : c}x)`, b, r`${b}`], [r`\dfrac{${b}}{${c} + x}`, [b, c], ff(b, c)]]);
const [p, q] = Array.isArray(g0) ? g0 : [g0, 1], num = fact(k) * p, den = a ** (k + 1) * q, ex = `e^{-${a === 1 ? '' : a}nx}`, eu = `e^{-${a === 1 ? '' : a}u}`;
return exo({
title: 'Changer de variable avant de dominer', skill: 'Rendre une suite de fonctions dominée',
statement: r`On pose $g(x) = ${g}$ et, pour $n \ge 1$,
$$I_n = ${pw('n', k + 1)}\int_0^{+\infty} ${k ? pw('x', k) + r`\,` : ''}${ex}\,g(x)\,dx.$$

**Calculer $\lim\limits_{n \to +\infty} I_n$.**

${REEL}`,
answer: qa(num, den), placeholder: 'Ex. : 5/4',
hint1: r`Sous cette forme, les fonctions se concentrent près de $0$ et ne sont pas dominées. Quel changement de variable fait disparaître $n$ de l'exponentielle ?`, hint2: r`Pose $u = nx$. Il reste $g\left(\frac{u}{n}\right)$, qui tend vers $g(0)$, et $g$ est bornée.`,
solution: r`**Changement de variable.** Avec $u = nx$, $dx = \dfrac{du}{n}$${k ? r` et $${pw('x', k)} = \dfrac{${pw('u', k)}}{${pw('n', k)}}$` : ''} : toutes les puissances de $n$ se simplifient.
$$I_n = \int_0^{+\infty} ${k ? pw('u', k) + r`\,` : ''}${eu}\,g\left(\frac{u}{n}\right)du.$$

**Convergence dominée.** À $u$ fixé, $g\left(\frac{u}{n}\right) \to g(0) = ${ff(p, q)}$, car $g$ est continue. De plus $|g| \le ${maj}$ sur $[0 ; +\infty[$, donc la fonction sous l'intégrale est dominée par $${maj === '1' ? '' : maj + r`\,`}${k ? pw('u', k) + r`\,` : ''}${eu}$, intégrable et indépendante de $n$.

**Limite.** $$\lim_{n \to +\infty} I_n = ${ff(p, q)}\int_0^{+\infty} ${k ? pw('u', k) + r`\,` : ''}${eu}\,du = ${ff(p, q)} \times ${k ? r`\dfrac{${k}!}{${a}^{${k + 1}}}`.replace(/\{1\^\{\d\}\}/, '{1}') : ff(1, a)} = ${ff(num, den)}.$$`
});
};
const mesFrullani = () => {
let a, b, c; do { a = rnd(1, 9); b = rnd(2, 12); c = rnd(1, 3); } while (b <= a || pgcd(a, b) > 1 && Math.random() < 0.7 || (b / a) ** c > 60);
const e = (k) => `e^{-${k === 1 ? '' : k}x}`;
return exo({
title: 'Écrire l\'intégrande comme une intégrale', skill: 'Calculer une intégrale avec le théorème de Tonelli',
statement: r`On veut calculer $I = \displaystyle\int_0^{+\infty} ${c === 1 ? '' : c + r`\times `}\dfrac{${e(a)} - ${e(b)}}{x}\,dx$.

1. Écrire $\dfrac{${e(a)} - ${e(b)}}{x}$ comme une intégrale par rapport à un paramètre $t \in [${a} ; ${b}]$.
2. Échanger les deux intégrales, puis conclure.

Le résultat s'écrit $I = \ln(q)$ avec $q$ rationnel. **Donner $q$.**

${REEL}`,
answer: qa(b ** c, a ** c), placeholder: 'Ex. : 9/4',
hint1: r`Quelle est la dérivée de $t \mapsto e^{-tx}$ ?`, hint2: r`$\displaystyle\int_{${a}}^{${b}} e^{-tx}\,dt = \dfrac{${e(a)} - ${e(b)}}{x}$ pour $x > 0$.`,
solution: r`**1.** À $x > 0$ fixé, $\displaystyle\int_{${a}}^{${b}} e^{-tx}\,dt = \left[-\dfrac{e^{-tx}}{x}\right]_{${a}}^{${b}} = \dfrac{${e(a)} - ${e(b)}}{x}$.

**2.** La fonction $(x, t) \mapsto e^{-tx}$ est positive : le théorème de Tonelli permet l'échange.
$$I = ${c === 1 ? '' : c}\int_{${a}}^{${b}}\left(\int_0^{+\infty} e^{-tx}\,dx\right)dt = ${c === 1 ? '' : c}\int_{${a}}^{${b}} \dfrac{dt}{t} = ${c === 1 ? '' : c}\ln\left(${ff(b, a)}\right).$$

${c === 1 ? '' : r`Or $${c}\ln\left(${ff(b, a)}\right) = \ln\left(\left(${ff(b, a)}\right)^{${c}}\right)$. `}Donc $q = ${ff(b ** c, a ** c)}$.

Séparer les deux exponentielles dès le départ serait une faute : chacune des intégrales diverge en $0$.`
});
};
const mesPolaires = () => {
const k = rnd(2, 4), a = rnd(1, 5), c = rnd(1, 6), t = rnd(0, 2), [D, ang, angT, f] = [[r`\mathbb{R}^2`, [2, 1], r`[0 ; 2\pi]`, 1], [r`\{(x, y) : x \ge 0,\ y \ge 0\}`, [1, 2], r`\left[0 ; \frac{\pi}{2}\right]`, 4], [r`\{(x, y) : y \ge 0\}`, [1, 1], r`[0 ; \pi]`, 2]][t], num = c, den = f * (k - 1) * a ** (k - 1);
return exo({
title: 'Intégrale double en coordonnées polaires', skill: 'Calculer une intégrale double de fonction positive',
statement: r`On note $D = ${D}$ et
$$I = \iint_D \dfrac{${c}}{(${a} + x^2 + y^2)^{${k}}}\,dx\,dy.$$

Le résultat s'écrit $I = q\,\pi$ avec $q$ rationnel. **Donner $q$.**

${REEL}`,
answer: qa(num, den), placeholder: 'Ex. : 3/8',
hint1: r`La fonction ne dépend que de la distance à l'origine. Quel changement de variables s'impose ?`, hint2: r`$dx\,dy = r\,dr\,d\theta$, avec $r > 0$ et $\theta \in ${angT}$. Le facteur $r$ donne une primitive immédiate.`,
solution: r`La fonction est positive : l'intégrale a un sens dans $[0 ; +\infty]$. En coordonnées polaires, $\theta$ décrit $${angT}$ et $r$ décrit $]0 ; +\infty[$. D'après le théorème de Tonelli,
$$I = ${ang[0] === ang[1] ? r`\pi` : ang[0] === 2 ? r`2\pi` : r`\frac{\pi}{2}`} \times \int_0^{+\infty} \dfrac{${c === 1 ? '' : c}r}{(${a} + r^2)^{${k}}}\,dr.$$

Une primitive de $\dfrac{r}{(${a} + r^2)^{${k}}}$ est $-\dfrac{1}{${2 * (k - 1)}(${a} + r^2)${k === 2 ? '' : `^{${k - 1}}`}}$. L'intégrale de cette fraction vaut donc $${ff(1, 2 * (k - 1) * a ** (k - 1))}$.

$$I = ${ang[0] === ang[1] ? r`\pi` : ang[0] === 2 ? r`2\pi` : r`\frac{\pi}{2}`} \times ${c === 1 ? '' : `${c} \\times `}${ff(1, 2 * (k - 1) * a ** (k - 1))} = ${ff(num, den) === '1' ? '' : ff(num, den) + r`\,`}\pi.$$

L'intégrale est finie car l'exposant $${k}$ est strictement supérieur à $1$.`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_L3-MES'(tier) {
return tire(tier, {
1: [mesMonotone, mesTribu, mesPresque],
2: [mesExposants, mesDomination, mesSerie, mesNiveau],
3: [mesTheoreme, mesEchange, mesConcentration, mesErreur, mesJuger, mesOrdre],
4: [mesChangement, mesFrullani, mesPolaires, mesOrdre]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["L3-MES"] = "5b0c22";
