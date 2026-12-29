// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL2.js, js/complementsL2b.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL2_SER(tier) {
const more = this._L23_more('L2SER', tier);
if (more) return more;
const rq = () => {
let p, r;
do { r = this.randInt(2, 9); p = this.randNonZero(-(r - 1), r - 1); } while (this.gcd(p, r) !== 1);
return [p, r];
};
const qs = (p, r) => `\\left(${this.frac(p, r)}\\right)`;
if (tier === 1) {
const [p, r] = rq();
const k = this.randInt(0, 2);
const num = p ** k * r;
const den = r ** k * (r - p);
return this.makeMcq('L2-SER', 1, 'Somme d\'une série géométrique',
'Calculer $\\sum_{n \\geq k} q^n$ pour $|q| < 1$',
`Calculer $S = \\sum_{n=${k}}^{+\\infty} ${qs(p, r)}^n$.`,
`$S = ${this.frac(num, den)}$`,
[
[this.frac(r, r - p), `C'est la somme prise à partir de $n = 0$. Ici, le premier indice est $${k}$.`],
[this.frac(r, r + p), "C'est la valeur de $\\frac{1}{1 + q}$. Vérifie le signe au dénominateur, et le premier terme de la somme."],
[this.frac(p, r - p), `C'est la somme prise à partir de $n = 1$. Ici, le premier indice est $${k}$.`],
[this.frac(p ** (k + 1) * r, r ** (k + 1) * (r - p)), `Le premier terme de cette somme serait $q^{${k + 1}}$. Quel est le premier terme de $S$ ?`],
[this.frac(-num, den), "Vérifie le signe de $1 - q$ : avec $|q| < 1$, il est toujours positif."]
].map(([x, m]) => [`$S = ${x}$`, m]),
'La raison $q$ de cette série géométrique vérifie $|q| < 1$ : elle converge.',
'$\\sum_{n=k}^{+\\infty} q^n = \\frac{q^k}{1 - q}$.',
`$S = \\frac{${k === 0 ? '1' : k === 1 ? qs(p, r) : `${qs(p, r)}^{${k}}`}}{1 - ${qs(p, r)}} = \\frac{${this.frac(p ** k, r ** k)}}{${this.frac(r - p, r)}} = ${this.frac(num, den)}$.`
);
}
if (tier === 2) {
const a = this.randInt(0, 3);
const b = this.randInt(Math.max(a, 1), a + 3);
const c = this.randInt(1, 6);
const d = b - a;
const numer = a === 0 ? '1' : this.pow('n', a);
const eq = d === 0 ? '1' : `\\frac{1}{${this.pow('n', d)}}`;
const S = {
conv: `Converge : $u_n \\sim ${eq}$, série de Riemann d'exposant $> 1$`,
div: d === 0 ? 'Converge car la suite $(u_n)$ a une limite finie' : `Diverge : $u_n \\sim ${eq}$, série de Riemann d'exposant $\\leq 1$`,
gross: 'Diverge grossièrement : $u_n$ ne tend pas vers $0$',
fake: 'Converge car $u_n \\to 0$'
};
const kind = d >= 2 ? 'conv' : d === 1 ? 'div' : 'gross';
return this.makeMcq('L2-SER', 2, 'Nature d\'une série à termes positifs',
'Comparer à une série de Riemann par équivalent',
`Quelle est la nature de la série $\\sum_{n \\geq 1} u_n$ avec $u_n = \\frac{${numer}}{${this.pow('n', b)} + ${c}}$ ?`,
S[kind], Object.keys(S).filter((k) => k !== kind).map((k) => [S[k], {
conv: d === 0 ? 'Avec cet équivalent, le terme général ne tend pas vers $0$ : la série peut-elle converger ?' : 'L\'équivalent est juste. Quel est l\'exposant de $n$ ? Le comparer avec $1$.',
div: d === 0 ? 'Une limite finie de $(u_n)$ ne suffit pas pour la série : combien doit valoir cette limite ?' : 'L\'équivalent est juste. Quel est l\'exposant de $n$ ? Le comparer avec $1$.',
gross: 'Le degré du dénominateur dépasse celui du numérateur : quelle est la limite de $u_n$ ?',
fake: d === 0 ? 'Calculer la limite de $u_n$ : est-ce bien $0$ ? Et même un terme général qui tend vers $0$ ne suffirait pas.' : 'Un terme général qui tend vers $0$ ne suffit pas : la série de terme général $\\frac{1}{n}$ diverge.'
}[k]]),
'Cherche un équivalent simple de $u_n$ quand $n \\to +\\infty$.',
'$\\sum \\frac{1}{n^{\\alpha}}$ converge si et seulement si $\\alpha > 1$ (et les séries à termes positifs équivalents ont même nature).',
d === 0
? `$u_n \\to 1 \\neq 0$ : la série diverge grossièrement.`
: `$u_n \\sim ${a === 0 ? eq : `\\frac{${numer}}{${this.pow('n', b)}} = ${eq}`}$, terme positif. Exposant $${d} ${d > 1 ? '> 1$ : la série converge' : '\\leq 1$ : la série diverge'} (comparaison par équivalents).`
);
}
if (tier === 3) {
const k = this.randInt(1, 8);
const a = this.randInt(1, 6);
let hn = 0, hd = 1;
for (let i = 1; i <= k; i++) { hn = hn * i + hd; hd = hd * i; const g = this.gcd(hn, hd); hn /= g; hd /= g; }
const num = a * hn;
const den = k * hd;
const term = `\\frac{${a}}{n(n + ${k})}`;
return this.makeMcq('L2-SER', 3, 'Série télescopique',
'Décomposer en éléments simples puis télescoper',
`Calculer $S = \\sum_{n=1}^{+\\infty} ${term}$.`,
`$S = ${this.frac(num, den)}$`,
[this.frac(a, k), this.frac(a, k * (k + 1)), this.frac(num, hd), this.frac(a * (hn * (k + 1) - hd), den * (k + 1)), this.frac(num * 2, den)].map((x) => `$S = ${x}$`),
`$\\frac{1}{n(n + ${k})} = ${k === 1 ? '' : this.frac(1, k)}\\left(\\frac{1}{n} - \\frac{1}{n + ${k}}\\right)$.`,
`Les termes se compensent : il ne reste que ${k === 1 ? '$1$' : k === 2 ? '$1 + \\frac{1}{2}$' : k === 3 ? '$1 + \\frac{1}{2} + \\frac{1}{3}$' : `$1 + \\frac{1}{2} + \\dots + \\frac{1}{${k}}$`}.`,
`$\\sum_{n=1}^{N} \\left(\\frac{1}{n} - \\frac{1}{n + ${k}}\\right) = ${k === 1 ? '1 - \\frac{1}{N + 1} \\to 1$' : `\\left(${k === 2 ? '1 + \\frac{1}{2}' : k === 3 ? '1 + \\frac{1}{2} + \\frac{1}{3}' : `1 + \\frac{1}{2} + \\dots + \\frac{1}{${k}}`}\\right) - \\sum_{j=N+1}^{N+${k}} \\frac{1}{j}$. La dernière somme a $${k}$ termes qui tendent vers $0$, donc la somme partielle tend vers $${k === 2 ? '1 + \\frac{1}{2}' : k === 3 ? '1 + \\frac{1}{2} + \\frac{1}{3}' : `1 + \\frac{1}{2} + \\dots + \\frac{1}{${k}}`} = ${this.frac(hn, hd)}$`}. Donc $S = ${a !== k ? `${this.frac(a, k)} \\times ${this.frac(hn, hd)} = ` : ''}${this.frac(num, den)}$.`
);
}
const [p, r] = rq();
const fam = this.randChoice(['n', 'n1']);
const num = fam === 'n' ? p * r : r * r;
const den = (r - p) ** 2;
const ans = this.frac(num, den);
return this.makeMcq('L2-SER', 4, 'Série dérivée d\'une série géométrique',
'Dériver terme à terme $\\sum x^n$ sur $]-1 ; 1[$',
fam === 'n' ? `Calculer $S = \\sum_{n=1}^{+\\infty} n ${qs(p, r)}^n$.` : `Calculer $S = \\sum_{n=0}^{+\\infty} (n + 1) ${qs(p, r)}^n$.`,
`$S = ${ans}$`,
[this.frac(r, r - p), this.frac(p * r, r - p), this.frac(num, (r - p) * r), this.frac(fam === 'n' ? r * r : p * r, den), this.frac(-num, den)].map((x) => `$S = ${x}$`),
'Pour $|x| < 1$ : $\\sum_{n \\geq 0} x^n = \\frac{1}{1 - x}$, que l\'on peut dériver terme à terme.',
'$\\sum_{n \\geq 1} n x^{n-1} = \\frac{1}{(1 - x)^2}$.',
fam === 'n'
? `$\\sum_{n \\geq 1} n x^n = \\frac{x}{(1 - x)^2}$ ; avec $x = ${this.frac(p, r)}$ : $S = \\frac{${this.frac(p, r)}}{${qs(r - p, r)}^2} = ${ans}$.`
: `$\\sum_{n \\geq 0} (n + 1) x^n = \\frac{1}{(1 - x)^2}$ ; avec $x = ${this.frac(p, r)}$ : $S = \\frac{1}{${qs(r - p, r)}^2} = ${ans}$.`
);
},
_L2SER_fams(tier) {
return {
1: [this._L2SER_tele1, this._L2SER_alembert],
2: [this._L2SER_altBound, this._L2SER_cauchy],
3: [this._L2SER_cauchyProd, this._L2SER_altRank],
4: [this._L2SER_tele3, this._L2SER_n2q]
}[tier];
},
_L2SER_tele1() {
const a = this.randInt(1, 9), b = this.randInt(0, 5), p = this.randInt(1, 4);
const term = `\\frac{${a}}{n + ${b}} - \\frac{${a}}{n + ${b + 1}}`.replace('n + 0', 'n');
return this.makeMcq('L2-SER', 1, 'Série télescopique simple',
'Calculer la somme d\'une série télescopique',
`Calculer $S = \\sum_{n=${p}}^{+\\infty} \\left(${term}\\right)$.`,
`$S = ${this.frac(a, p + b)}$`,
[[this.frac(a, p + b + 1), 'C\'est le second terme de la première différence : il se simplifie avec la différence suivante.'], [String(a), 'Le numérateur est juste, mais à l\'indice de départ, le dénominateur n\'est pas égal à $1$.'], [this.frac(a, p + b - 1 || 1), 'L\'indice est décalé d\'une unité : que vaut le premier dénominateur pour l\'indice de départ de la somme ?'], ['0', 'Le terme général tend vers $0$, mais pas la somme : tous ses termes sont strictement positifs.'], [this.frac(-a, p + b), 'Tous les termes de la série sont strictement positifs : la somme ne peut pas être négative.']].map(([x, m]) => [`$S = ${x}$`, m]),
`Les sommes partielles se simplifient : écris $S_N$ pour quelques valeurs de $N$.`,
'Pour une série télescopique $\\sum (u_n - u_{n+1})$ avec $u_n \\to 0$, la somme vaut le premier terme $u_{n_0}$.',
`Avec $u_n = \\frac{${a}}{n + ${b}}$ (qui tend vers $0$) : $S_N = \\sum_{n=${p}}^{N} (u_n - u_{n+1}) = u_{${p}} - u_{N+1} \\to u_{${p}}$, donc $S = ${this.frac(a, p + b)}$.`.replace(/n \+ 0/g, 'n')
);
},
_L2SER_alembert() {
const kind = this.randChoice(['geo', 'fact']);
if (kind === 'geo') {
let c, d;
do { c = this.randInt(1, 7); d = this.randInt(2, 9); } while (c === d || this.gcd(c, d) !== 1);
const k = this.randInt(1, 3);
const L = this.frac(c, d);
return this.makeMcq('L2-SER', 1, 'Règle de d\'Alembert',
'Calculer la limite du rapport $\\frac{u_{n+1}}{u_n}$',
`Soit $u_n = ${this.pow('n', k)} \\left(${this.frac(c, d)}\\right)^n$. Calculer $\\ell = \\lim_{n \\to +\\infty} \\frac{u_{n+1}}{u_n}$.`,
`$\\ell = ${L}$`,
[[this.frac(d, c), 'Le quotient est inversé : dans $\\frac{u_{n+1}}{u_n}$, c\'est le terme suivant qui est au numérateur.'], ['1', `C'est la limite du seul facteur polynomial $${k === 1 ? '\\frac{n + 1}{n}' : `\\left(\\frac{n + 1}{n}\\right)^${k}`}$ : le facteur géométrique a été oublié.`], ['0', 'On cherche la limite d\'un quotient, pas celle de $u_n$ : d\'un terme au suivant, par quoi le facteur géométrique est-il multiplié ?'], [this.frac(c * (k + 1), d), 'Quand $n$ devient grand, $\\frac{n + 1}{n}$ s\'approche de $1$ : une puissance de ce quotient ne fait pas apparaître un nouveau facteur.']].map(([x, m]) => [`$\\ell = ${x}$`, m]),
`Écris $\\frac{u_{n+1}}{u_n}$ en séparant le facteur polynomial et le facteur géométrique.`,
'$\\left(\\frac{n + 1}{n}\\right)^k \\to 1$ quand $n \\to +\\infty$.',
`$\\frac{u_{n+1}}{u_n} = \\left(\\frac{n + 1}{n}\\right)^{${k}} \\times ${this.frac(c, d)} \\to ${L}$. Comme $\\ell ${c < d ? '< 1' : '> 1'}$, la série $\\sum u_n$ ${c < d ? 'converge' : 'diverge'} (règle de d'Alembert).`.replace('^{1}', '')
);
}
const c = this.randInt(2, 9), k = this.randInt(1, 2);
return this.makeMcq('L2-SER', 1, 'Règle de d\'Alembert',
'Calculer la limite du rapport $\\frac{u_{n+1}}{u_n}$',
`Soit $u_n = \\frac{${this.pow(String(c), 'n')}}{${k === 1 ? 'n!' : '(2n)!'}}$. Calculer $\\ell = \\lim_{n \\to +\\infty} \\frac{u_{n+1}}{u_n}$.`,
'$\\ell = 0$',
[[String(c), 'C\'est le facteur apporté par la puissance. La factorielle du dénominateur change elle aussi d\'un terme au suivant.'], ['1', 'Une limite égale à $1$ demanderait que la puissance et la factorielle se compensent : simplifier d\'abord le quotient des factorielles.'], [this.frac(1, c), 'Le quotient des puissances est inversé, et la factorielle du dénominateur a été oubliée.'], [this.frac(c, 2), 'Le quotient des factorielles ne tend pas vers une constante non nulle : l\'écrire en fonction de $n$, puis faire tendre $n$ vers $+\\infty$.']].map(([x, m]) => [`$\\ell = ${x}$`, m]),
`Simplifie $\\frac{${k === 1 ? '(n + 1)!' : '(2n + 2)!'}}{${k === 1 ? 'n!' : '(2n)!'}}$.`,
'Le numérosur reste constant alors que le dénominateur tend vers $+\\infty$.'.replace('numérosur', 'numérateur'),
`$\\frac{u_{n+1}}{u_n} = \\frac{${c}}{${k === 1 ? 'n + 1' : '(2n + 1)(2n + 2)'}} \\to 0 < 1$ : la série $\\sum u_n$ converge (règle de d'Alembert).`
);
},
_L2SER_altBound() {
const a = this.randInt(1, 3), b = this.randInt(0, 4), N = this.randInt(3, 12);
const den = `${this.coefStr(a, 'n')}${b ? ` + ${b}` : ''}`;
const nxt = a * (N + 1) + b;
return this._L23_mcq('L2-SER', 2, 'Série alternée : majoration du reste',
'Appliquer le critère spécial des séries alternées',
`Soit $S = \\sum_{n=0}^{+\\infty} \\frac{(-1)^n}{${den}${b === 0 ? ' + 1' : ''}}$ et $R_{${N}} = \\sum_{n=${N + 1}}^{+\\infty} \\frac{(-1)^n}{${den}${b === 0 ? ' + 1' : ''}}$ son reste d'ordre $${N}$. Donner le majorant de $|R_{${N}}|$ fourni par le critère spécial des séries alternées.`,
`$|R_{${N}}| \\leq ${this.frac(1, nxt + (b === 0 ? 1 : 0))}$`,
[[this.frac(1, a * N + b + (b === 0 ? 1 : 0)), 'C\'est la valeur absolue du dernier terme de la somme partielle : le reste commence au terme suivant.'], [this.frac(1, a * (N + 2) + b + (b === 0 ? 1 : 0)), 'C\'est la valeur absolue du deuxième terme du reste : le critère fait intervenir le premier terme négligé.'], [this.frac(1, N + 1), 'Ce dénominateur est l\'indice du premier terme négligé : il faut le remplacer dans l\'expression complète du terme général.'], [this.frac(2, nxt + (b === 0 ? 1 : 0)), 'Le facteur $2$ est de trop : les termes du reste se compensent en partie, un seul terme suffit à le majorer.']].map(([x, m]) => [`$|R_{${N}}| \\leq ${x}$`, m]),
'La suite $\\left(\\frac{1}{an + b}\\right)$ est décroissante et tend vers $0$ : le critère spécial s\'applique.',
'Le reste est majoré en valeur absolue par la valeur absolue de son premier terme.',
`Le premier terme du reste est obtenu pour $n = ${N + 1}$ : $|R_{${N}}| \\leq \\frac{1}{${a === 1 ? '' : a + ' \\times '}${N + 1}${b === 0 ? ' + 1' : ` + ${b}`}} = ${this.frac(1, nxt + (b === 0 ? 1 : 0))}$, et $R_{${N}}$ est du signe de $(-1)^{${N + 1}}$.`,
`1/${nxt + (b === 0 ? 1 : 0)}`, 'Saisir le majorant sous forme de fraction.'
);
},
_L2SER_cauchy() {
let a, b, c, d;
do { a = this.randInt(1, 6); c = this.randInt(1, 6); b = this.randInt(-3, 4); d = this.randInt(1, 5); } while (a === c || this.gcd(a, c) !== 1);
const L = this.frac(a, c);
return this.makeMcq('L2-SER', 2, 'Règle de Cauchy',
'Calculer la limite de $\\sqrt[n]{u_n}$',
`Soit $u_n = \\left(\\frac{${this.poly([[a, 'n'], [b, '']])}}{${this.poly([[c, 'n'], [d, '']])}}\\right)^n$ pour $n \\geq 1$. Calculer $\\ell = \\lim_{n \\to +\\infty} \\sqrt[n]{u_n}$.`,
`$\\ell = ${L}$`,
[this.frac(c, a), '1', '0', this.frac(a + b, c + d)].map((x) => `$\\ell = ${x}$`),
'Pour $n$ assez grand, $u_n > 0$ et $\\sqrt[n]{u_n}$ est la fraction entre parenthèses.',
'Une fraction rationnelle en $n$ tend vers le quotient des coefficients dominants.',
`$\\sqrt[n]{u_n} = \\frac{${this.poly([[a, 'n'], [b, '']])}}{${this.poly([[c, 'n'], [d, '']])}} \\to ${L}$. Comme $\\ell ${a < c ? '< 1' : '> 1'}$, la série $\\sum u_n$ ${a < c ? 'converge' : 'diverge grossièrement'} (règle de Cauchy).`
);
},
_L2SER_cauchyProd() {
const pick = () => { let p, r; do { r = this.randInt(2, 5); p = this.randNonZero(-(r - 1), r - 1); } while (this.gcd(p, r) !== 1); return [p, r]; };
let A, B;
do { A = pick(); B = pick(); } while (A[0] * B[1] === A[1] * B[0]);
const num = A[1] * B[1], den = (A[1] - A[0]) * (B[1] - B[0]);
const fa = this.frac(A[0], A[1]), fb = this.frac(B[0], B[1]);
return this.makeMcq('L2-SER', 3, 'Produit de Cauchy de deux séries géométriques',
'Calculer la somme d\'un produit de Cauchy de séries absolument convergentes',
`On pose $c_n = \\sum_{k=0}^{n} \\left(${fa}\\right)^k \\left(${fb}\\right)^{n-k}$. Calculer $S = \\sum_{n=0}^{+\\infty} c_n$.`,
`$S = ${this.frac(num, den)}$`,
[this.frac(A[1], A[1] - A[0]), this.frac(A[1] * (B[1] - B[0]) + B[1] * (A[1] - A[0]), den), this.frac(num, den * 2), this.frac(-num, den)].map((x) => `$S = ${x}$`),
'$(c_n)$ est le produit de Cauchy de deux séries géométriques.',
'Les deux séries géométriques convergent absolument : la somme du produit de Cauchy est le produit des sommes.',
`$\\sum \\left(${fa}\\right)^n = \\frac{1}{1 - \\left(${fa}\\right)} = ${this.frac(A[1], A[1] - A[0])}$ et $\\sum \\left(${fb}\\right)^n = ${this.frac(B[1], B[1] - B[0])}$, donc $S = ${this.frac(A[1], A[1] - A[0])} \\times ${this.frac(B[1], B[1] - B[0])} = ${this.frac(num, den)}$.`
);
},
_L2SER_altRank() {
const a = this.randInt(1, 4), b = this.randInt(1, 6);
const M = this.randChoice([50, 100, 200, 500, 1000]);
const N = Math.max(0, Math.ceil((M - b) / a) - 1);
return this.makeMcq('L2-SER', 3, 'Série alternée : rang garantissant une précision',
'Utiliser la majoration du reste d\'une série alternée',
`Soit $S = \\sum_{n=0}^{+\\infty} \\frac{(-1)^n}{${this.poly([[a, 'n'], [b, '']])}}$ et $S_N$ sa somme partielle d'indice $N$. Quel est le plus petit entier $N$ pour lequel le critère spécial des séries alternées garantit $|S - S_N| \\leq ${this.frac(1, M)}$ ?`,
`$N = ${N}$`,
[[N + 1, 'Cette valeur convient, mais ce n\'est pas la plus petite : le premier terme négligé est celui d\'indice $N + 1$, et non $N$.'], [N - 1, 'Pour cette valeur, le premier terme négligé est encore plus grand que la précision demandée.'], [M, 'C\'est l\'inverse de la précision : le dénominateur du premier terme négligé n\'est pas $N$ lui-même.'], [Math.ceil(M / a), 'La constante du dénominateur et le décalage d\'indice sont oubliés : le premier terme négligé est celui d\'indice $N + 1$.']].filter(([x]) => x >= 0 && x !== N).map(([x, m]) => [`$N = ${x}$`, m]),
'$|S - S_N| = |R_N|$ est majoré par le premier terme négligé.',
`Cherche le plus petit $N$ tel que $\\frac{1}{${this.poly([[a, '(N + 1)'], [b, '']])}} \\leq ${this.frac(1, M)}$.`,
`$|R_N| \\leq \\frac{1}{${this.poly([[a, '(N + 1)'], [b, '']])}}$, qui est $\\leq ${this.frac(1, M)}$ si et seulement si $${this.poly([[a, '(N + 1)'], [b, '']])} \\geq ${M}$, soit $N \\geq ${this.frac(M - b, a)} - 1$. Le plus petit entier convenable est $N = ${N}$.`
);
},
_L2SER_tele3() {
const a = this.randInt(0, 4), c = this.randChoice([1, 3, 4, 5, 6]);
const ans = this.frac(c, 2 * (a + 1) * (a + 2));
const f = (k) => (a + k === 0 ? 'n' : `n + ${a + k}`);
return this.makeMcq('L2-SER', 4, 'Série télescopique d\'ordre 2',
'Décomposer en éléments simples et télescoper',
`Calculer $S = \\sum_{n=1}^{+\\infty} \\frac{${c}}{(${f(0)})(${f(1)})(${f(2)})}$.`.replace('(n)', 'n'),
`$S = ${ans}$`,
[this.frac(c, (a + 1) * (a + 2)), this.frac(c, (a + 1) * (a + 2) * (a + 3)), this.frac(c, 4 * (a + 1) * (a + 2)), this.frac(c, 2 * (a + 1))].map((x) => `$S = ${x}$`),
`Écris $\\frac{1}{(${f(0)})(${f(1)})(${f(2)})}$ comme la moitié de $\\frac{1}{(${f(0)})(${f(1)})} - \\frac{1}{(${f(1)})(${f(2)})}$.`.replace('(n)', 'n').replace('(n)', 'n'),
'C\'est une différence $v_n - v_{n+1}$ : la somme vaut $\\frac{1}{2} v_1$.',
`Avec $v_n = \\frac{1}{(${f(0)})(${f(1)})}$ : $S = ${this.frac(c, 2)} \\sum_{n \\geq 1} (v_n - v_{n+1}) = ${this.frac(c, 2)} v_1 = \\frac{${c}}{2 \\times ${a + 1} \\times ${a + 2}} = ${ans}$.`.replace('(n)', 'n')
);
},
_L2SER_n2q() {
let p, r;
do { r = this.randInt(2, 5); p = this.randNonZero(-(r - 1), r - 1); } while (this.gcd(p, r) !== 1);
const num = p * (r + p) * r, den = (r - p) ** 3;
const x = this.frac(p, r);
return this.makeMcq('L2-SER', 4, 'Série $\\sum n^2 x^n$',
'Dériver deux fois la série géométrique',
`Calculer $S = \\sum_{n=1}^{+\\infty} n^2 \\left(${x}\\right)^n$.`,
`$S = ${this.frac(num, den)}$`,
[this.frac(p * r, (r - p) ** 2), this.frac(p * r * r, den), this.frac(num, (r - p) ** 2 * r), this.frac(2 * p * r * r, den)].map((y) => `$S = ${y}$`),
'Pour $|x| < 1$, $\\sum_{n \\geq 1} n x^n = \\frac{x}{(1 - x)^2}$ ; dérive et multiplie par $x$.',
'$\\sum_{n \\geq 1} n^2 x^n = \\frac{x(1 + x)}{(1 - x)^3}$.',
`Avec $x = ${x}$ : $1 + x = ${this.frac(r + p, r)}$ et $1 - x = ${this.frac(r - p, r)}$, donc $S = \\frac{${x} \\times ${this.frac(r + p, r)}}{\\left(${this.frac(r - p, r)}\\right)^3} = ${this.frac(num, den)}$.`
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
const pm = (n) => (n < 0 ? `- ${-n}` : `+ ${n}`);
const lin = (c, v) => {
let s = '';
c.forEach((k, i) => {
if (!k) return;
const a = Math.abs(k), t = (a === 1 && v[i] ? '' : a) + v[i];
s += s ? (k < 0 ? ' - ' : ' + ') + t : (k < 0 ? '-' : '') + t;
});
return s || '0';
};
const co = (k) => (k === 1 ? '' : k === -1 ? '-' : `${k}`);
const sim = (n, d = 1) => G.simplifyFraction(n, d);
const plus = (a, b) => sim(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
const fois = (a, b) => sim(a[0] * b[0], a[1] * b[1]);
const moins = (a, b) => plus(a, [-b[0], b[1]]);
const divi = (a, b) => sim(a[0] * b[1], a[1] * b[0]);
const val = (a) => a[0] / a[1];
const ff = (n, d = 1) => G.formatFraction(n, d);
const qa = (n, d = 1) => G.fracAnswer(n, d);
const fq = (a) => ff(a[0], a[1]);
const rq = (a) => qa(a[0], a[1]);
const pf = (a) => (a[0] < 0 ? `- ${ff(-a[0], a[1])}` : `+ ${fq(a)}`);
const parf = (a) => (a[0] < 0 ? r`\left(${fq(a)}\right)` : fq(a));
const cf = (a) => (a[1] === 1 ? co(a[0]) : fq(a));
const vec = (l) => `(${l.join(', ')})`;
const rep = (l) => `(${l.join(';')})`;
const pui = (x, n) => (n === 0 ? '' : n === 1 ? x : n < 10 ? `${x}^${n}` : `${x}^{${n}}`);
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const BORNE = /(\\(?:i?int|sum)_(?:\{(?:[^{}]|\{[^{}]*\})*\}|[^\\{}]|\\[a-z]+)|\\right\]_(?:\{[^{}]*\}|[^\\{}])|\\big\]_(?:\{[^{}]*\}|[^\\{}])|\\mathcal\{C\})\^(?:1(?!\d)|\{1\})/g;
const aere = (x) => x.replace(BORNE, (m, a) => a + '^{\\,1}');
const tire = (tier, familles) => {
if (!familles[tier]) return null;
const q = pick(familles[tier])();
['statement', 'solution', 'hint1', 'hint2'].forEach((k) => { if (q[k]) q[k] = aere(q[k]); });
if (q.options) { q.options = q.options.map(aere); if (q.type === 'mcq') q.answer = aere(q.answer); }
return q;
};
const propo = (t, v, p) => ({ t, v, p });
const juger = (o) => {
const k = rnd(1, 3);
return G._multiQuestion({
titre: o.titre, competence: o.competence, sujet: o.sujet, indice: o.indice, indice2: o.indice2,
propositions: melange(o.vrai).slice(0, k).concat(melange(o.faux).slice(0, 4 - k))
});
};
const preuve = (titre, sujet, etapes, retenir, indice) => G._orderQuestion({ titre: 'Ordonner une preuve : ' + titre, sujet, etapes, retenir, indice, competence: 'Organiser une démonstration' });
const manque = (banque, indice, indice2) => {
const b = pick(banque);
return qcm({
title: 'Hypothèse manquante', skill: 'Repérer l\'hypothèse dont dépend un théorème',
statement: `**On sait :** ${b.s}\n\n**On voudrait conclure :** ${b.c}\n\nIl manque une hypothèse. **Laquelle permet de conclure ?**`,
options: b.h, explanations: b.f && ['', ...b.f], hint1: indice, hint2: b.i || indice2, solution: `L'hypothèse à ajouter est : ${b.h[0]}\n\n${b.p}`
});
};
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--fig-bleu, #2563eb)', RED = 'var(--fig-rouge, #dc2626)';
const R2 = (v) => Math.round(v * 100) / 100;
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R2(w)} ${R2(h)}" width="${R2(w)}" height="${R2(h)}" style="width:100%; max-width:${R2(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const dot = (x, y, c = INK) => `<circle cx="${R2(x)}" cy="${R2(y)}" r="4" fill="${c}"/>`;
const aire = (pts, c = BLUE) => `<polygon points="${pts.map((p) => p.map(R2).join(',')).join(' ')}" fill="${c}" fill-opacity="0.16" stroke="none"/>`;
const trace = (pts, c = BLUE, w = 2.4, d = '') => `<polyline points="${pts.map((p) => p.map(R2).join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
const plan = (xmin, xmax, ymin, ymax, u, uy = u) => {
const gx = 26, gy = 16, X = (x) => gx + (x - xmin) * u, Y = (y) => gy + (ymax - y) * uy;
let body = '';
for (let x = xmin; x <= xmax; x++) body += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: x ? 0.35 : 1.6 });
for (let y = ymin; y <= ymax; y++) body += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: y ? 0.35 : 1.6 });
for (let x = xmin; x <= xmax; x++) if (x) body += T(X(x), Y(0) + 13, x, { s: 11, w: 500 });
for (let y = ymin; y <= ymax; y++) if (y) body += T(X(0) - 6, Y(y) + 4, y, { s: 11, w: 500, a: 'end' });
return { X, Y, w: gx + 14 + (xmax - xmin) * u, h: gy * 2 + (ymax - ymin) * uy, body };
};
const serPartielles = () => {
const a = rnd(1, 6), c = rnd(1, 4), b = rnd(-5, 9, [a * c]), k = rnd(2, 6), D = a * c - b, u = sim(D, (k + c) * (k + c - 1));
const Sk = sim(a * k + b, k + c), S1 = sim(a * (k - 1) + b, k - 1 + c);
return exo({
title: 'Retrouver un terme et la somme avec les sommes partielles', skill: 'Passer des sommes partielles au terme général et à la somme',
statement: r`Les sommes partielles d'une série $\sum_{n \ge 0} u_n$ sont, pour tout $n \in \mathbb{N}$ :
$$S_n = \frac{${lin([a, b], ['n', ''])}}{n + ${c}}.$$

**Donner le terme $u_{${k}}$ et la somme $S$ de la série.**

*Écrire le couple $(u_{${k}} ; S)$, avec des entiers ou des fractions irréductibles.*`,
answer: rep([rq(u), a]), placeholder: 'Ex. : (1/20 ; 3)',
hint1: r`$S_{${k}}$ contient un terme de plus que $S_{${k - 1}}$ : lequel ?`, hint2: r`Pour $n \ge 1$, $u_n = S_n - S_{n-1}$. La somme de la série est la limite de $(S_n)$.`,
solution: r`**Le terme.** $u_{${k}} = S_{${k}} - S_{${k - 1}} = ${fq(Sk)} - ${parf(S1)} = ${fq(u)}$.

**La somme.** Par définition, $S = \lim S_n$. En divisant le numérateur et le dénominateur par $n$, on trouve $S = ${a}$.

Attention : c'est $(S_n)$ qui tend vers $${a}$. Le terme général $u_n$ tend vers $0$, comme pour toute série convergente.`
});
};
const serResteGeo = () => {
const q = pick([[1, 2], [-1, 2], [1, 3], [-1, 3], [2, 3], [1, 4], [-1, 4], [3, 4], [1, 5], [-2, 3]]), A = rnd(1, 6), N = rnd(1, 3);
let u = [A, 1]; for (let i = 0; i <= N; i++) u = fois(u, q);
const R = divi(u, moins([1, 1], q)), t = r`${A > 1 ? r`${A} \times ` : ''}\left(${fq(q)}\right)^n`;
return exo({
title: 'Reste d\'une série géométrique', skill: 'Calculer l\'erreur commise en s\'arrêtant à une somme partielle',
statement: r`Soit $S = \sum_{n=0}^{+\infty} ${t}$. On remplace $S$ par la somme partielle $S_{${N}} = \sum_{n=0}^{${N}} ${t}$.

**Calculer le reste $R_{${N}} = S - S_{${N}}$.**

*Écrire un entier ou une fraction irréductible.*`,
answer: rq(R), placeholder: 'Ex. : 3/8',
hint1: r`Écris $R_{${N}}$ comme une somme : quel est son premier terme ?`, hint2: r`Une série géométrique de premier terme $a$ et de raison $q$, avec $|q| < 1$, a pour somme $\frac{a}{1 - q}$.`,
solution: r`Le reste commence au premier terme négligé, celui d'indice $${N + 1}$ :
$$R_{${N}} = \sum_{n=${N + 1}}^{+\infty} ${t}.$$

C'est une série géométrique de raison $q = ${fq(q)}$ (elle converge car $|q| < 1$) et de premier terme $${fq(u)}$. Donc
$$R_{${N}} = \frac{\text{premier terme}}{1 - q} = ${fq(u)} \times ${fq(divi([1, 1], moins([1, 1], q)))} = ${fq(R)}.$$`
});
};
const serLambda = () => {
const a = rnd(-5, 7, [0]), c = rnd(2, 6), b = rnd(-6, 8, [0]), d = rnd(1, 7), l = sim(a, c);
if (b * c === a * d) return serLambda();
return exo({
title: 'Condition nécessaire de convergence : trouver la constante', skill: 'Utiliser la condition nécessaire $u_n \\to 0$',
statement: r`Pour $n \in \mathbb{N}$, on pose $u_n = \frac{${lin([a, b], ['n^2', ''])}}{${lin([c, d], ['n^2', ''])}} - \lambda$, où $\lambda$ est un réel.

**Pour quelle valeur de $\lambda$ la série $\sum u_n$ converge-t-elle ?**`,
answer: rq(l), placeholder: 'Entier ou fraction',
hint1: 'Quelle est la limite du terme général ? Que doit-elle valoir si la série converge ?', hint2: r`Si $\sum u_n$ converge, alors $u_n \to 0$. Pour un quotient de polynômes, la limite se lit sur les termes de plus haut degré.`,
solution: r`**Condition nécessaire.** Le quotient tend vers $${fq(l)}$, donc $u_n \to ${fq(l)} - \lambda$. Si la série converge, cette limite est nulle : $\lambda = ${fq(l)}$.

**Vérification.** Cette condition ne suffit pas en général : il faut encore étudier la série. Pour $\lambda = ${fq(l)}$, on réduit au même dénominateur :
$$u_n = \frac{${lin([a, b], ['n^2', ''])}}{${lin([c, d], ['n^2', ''])}} ${pf([-l[0], l[1]])} = \frac{K}{${lin([c, d], ['n^2', ''])}}, \quad K = ${fq(moins([b, 1], sim(a * d, c)))}.$$
Donc $u_n = O\left(\frac{1}{n^2}\right)$ et la série converge.`
});
};
const serGraphique = () => {
let S;
do { S = [rnd(-1, 3)]; for (let i = 1; i < 6; i++) S.push(S[i - 1] + rnd(-3, 3, [0])); } while (Math.min(...S) < -2 || Math.max(...S) > 6);
const k = rnd(2, 5), P = plan(0, 5, Math.min(0, ...S) - 1, Math.max(...S) + 1, 46, 26);
const fig = svg(P.w, P.h, `Nuage de points. En abscisse, l'entier n ; en ordonnée, la somme partielle d'indice n. Points : ${S.map((s, n) => vec([n, s])).join(', ')}.`,
P.body + trace(S.map((s, n) => [P.X(n), P.Y(s)]), SOFT, 1.2, '4 4') + S.map((s, n) => dot(P.X(n), P.Y(s), BLUE)).join('') + T(P.X(5) - 5, P.Y(0) - 7, 'n', { s: 13 }));
return exo({
title: 'Lire un terme sur le graphique des sommes partielles', skill: 'Distinguer le terme général et la somme partielle',
statement: r`Le graphique donne les premières sommes partielles $S_n = u_0 + u_1 + \dots + u_n$ d'une série $\sum u_n$ : $n$ est en abscisse et $S_n$ en ordonnée.${fig}**Que valent $u_0$ et $u_{${k}}$ ?**

*Écrire le couple $(u_0 ; u_{${k}})$.*`,
answer: rep([S[0], S[k] - S[k - 1]]), placeholder: 'Ex. : (2 ; -1)',
hint1: 'L\'ordonnée d\'un point est une somme de termes, pas un terme. Quel point donne directement $u_0$ ?', hint2: r`$u_{${k}} = S_{${k}} - S_{${k - 1}}$ : c'est la différence de hauteur entre deux points voisins.`,
solution: r`$S_0 = u_0$ : le premier point donne $u_0 = ${S[0]}$.

On lit $S_{${k - 1}} = ${S[k - 1]}$ et $S_{${k}} = ${S[k]}$. Donc $u_{${k}} = S_{${k}} - S_{${k - 1}} = ${S[k]} - ${par(S[k - 1])} = ${S[k] - S[k - 1]}$.

Quand le graphique ${S[k] > S[k - 1] ? 'monte, le terme ajouté est positif' : 'descend, le terme ajouté est négatif'}.`
});
};
const serExp = () => {
const x = pick([2, 3, -1, -2, 4, -3]), a = rnd(-4, 5, [0]), b = rnd(-6, 7, [0, -a * x]), k = a * x + b, X = par(x);
return exo({
title: 'Série exponentielle avec un facteur', skill: 'Ramener une somme à la série exponentielle',
statement: r`La somme suivante est un multiple entier de $e^{${x}}$ :
$$\sum_{n=0}^{+\infty} \frac{(${lin([a, b], ['n', ''])}) \times ${X}^n}{n!} = k\,e^{${x}}.$$

**Que vaut l'entier $k$ ?**`,
answer: String(k), placeholder: 'Un entier',
hint1: 'Sépare la somme en deux : une partie avec le facteur $n$, une partie sans.', hint2: r`Pour $n \ge 1$, $\frac{n}{n!} = \frac{1}{(n-1)!}$. Décale ensuite l'indice.`,
solution: r`Les deux séries convergent absolument (règle de d'Alembert), on peut donc séparer.

• $\sum_{n \ge 0} \frac{${X}^n}{n!} = e^{${x}}$.

• Dans $\sum_{n \ge 0} \frac{n \times ${X}^n}{n!}$, le terme $n = 0$ est nul. Pour $n \ge 1$, $\frac{n}{n!} = \frac{1}{(n - 1)!}$. Avec $m = n - 1$, la somme vaut $${x} \times \sum_{m \ge 0} \frac{${X}^m}{m!} = ${co(x)}e^{${x}}$.

Au total : $k = ${a} \times ${X} ${pm(b)} = ${k}$.`
});
};
const serComplexe = () => {
let u, v, m; do { u = rnd(-1, 2); v = pick([1, -1, 2, -2]); m = rnd(2, 5); } while (u * u + v * v >= m * m || G.gcd(G.gcd(u, v), m) > 1);
const p = m - u, D = p * p + v * v, re = sim(m * p, D), im = sim(m * v, D), vi = `${co(Math.abs(v))}i`, s = v < 0 ? '-' : '+', o = v < 0 ? '+' : '-';
return exo({
title: 'Série géométrique complexe', skill: 'Calculer une somme géométrique de raison complexe',
statement: r`Soit $z = \frac{${u ? `${u} ${s} ${vi}` : `${co(v)}i`}}{${m}}$. **Calculer $S = \sum_{n=0}^{+\infty} z^n$.**

*Écrire la partie réelle et la partie imaginaire de $S$ sous la forme $(\text{Re} ; \text{Im})$, avec des entiers ou des fractions irréductibles.*`,
answer: rep([rq(re), rq(im)]), placeholder: 'Ex. : (4/5 ; 2/5)',
hint1: 'Vérifie d\'abord que le module de la raison est strictement inférieur à $1$.', hint2: r`$S = \frac{1}{1 - z}$. Multiplie ensuite en haut et en bas par le conjugué du dénominateur.`,
solution: r`**Convergence.** $|z| = \frac{\sqrt{${u * u + v * v}}}{${m}} < 1$ : la série géométrique converge, et $S = \frac{1}{1 - z}$.

**Calcul.** $1 - z = \frac{${p} ${o} ${vi}}{${m}}$, donc
$$S = \frac{${m}}{${p} ${o} ${vi}} = \frac{${m}(${p} ${s} ${vi})}{${p}^2 + ${Math.abs(v)}^2} = ${fq(re)} ${pf(im)}\,i.$$`
});
};
const serExposant = () => {
const s = pick([[1, 2, r`\sqrt{n}`], [3, 2, r`n\sqrt{n}`], [1, 1, 'n'], [2, 1, 'n^2'], [5, 2, r`n^2\sqrt{n}`], [3, 1, 'n^3']]), a = rnd(1, 5), b = rnd(1, 9), c = rnd(1, 4), d = rnd(1, 9);
const k = Math.floor(s[0] / s[1] + 1) + 1, e = (j) => fq(sim(j * s[1] - s[0], s[1]));
return exo({
title: 'Plus petit exposant entier qui fait converger', skill: 'Comparer une série positive à une série de Riemann',
statement: r`Pour quelles valeurs de l'entier $k \ge 1$ la série de terme général $u_n = \frac{${co(a)}${s[2]} + ${b}}{${co(c)}n^k + ${d}}$ converge-t-elle ?

**Donner la plus petite.**`,
answer: String(k), placeholder: 'Un entier',
hint1: 'Les termes sont positifs : cherche un équivalent simple de $u_n$.', hint2: r`Une série de Riemann $\sum \frac{1}{n^\alpha}$ converge si et seulement si $\alpha > 1$.`,
solution: r`Quand $n \to +\infty$, $u_n \sim ${ff(a, c)} \times \frac{${s[2]}}{n^k} = ${ff(a, c)} \times \frac{1}{n^\alpha}$, avec $\alpha = k - ${ff(s[0], s[1])}$.

Les termes sont positifs : la série est de même nature que $\sum \frac{1}{n^\alpha}$. Elle converge si et seulement si $\alpha > 1$, c'est-à-dire $k > ${ff(s[0] + s[1], s[1])}$.

Le plus petit entier qui convient est $k = ${k}$ : alors $\alpha = ${e(k)} > 1$. Pour $k = ${k - 1}$, $\alpha = ${e(k - 1)}$ et la série diverge.`
});
};
const serDalembert = () => {
const a = rnd(2, 7), p = rnd(2, 5), k = rnd(1, 6), b = rnd(2, 5);
const oui = melange([
propo(r`$\sum \frac{${a}^n}{n!}$`, true, r`Le quotient vaut $\frac{${a}}{n + 1} \to 0 < 1$ : la série converge.`),
propo(r`$\sum \frac{n^{${p}}}{${b}^n}$`, true, r`Le quotient vaut $\frac{1}{${b}}\left(\frac{n + 1}{n}\right)^{${p}} \to \frac{1}{${b}} < 1$ : la série converge.`),
propo(r`$\sum \frac{n!}{${a}^n}$`, true, r`Le quotient vaut $\frac{n + 1}{${a}} \to +\infty$ : la série diverge.`),
propo(r`$\sum \frac{${b}^n}{n^{${p}}}$`, true, r`Le quotient tend vers $${b} > 1$ : la série diverge.`),
propo(r`$\sum \frac{n + ${k}}{${a}^n}$`, true, r`Le quotient tend vers $\frac{1}{${a}} < 1$ : la série converge.`)
]), non = melange([
propo(r`$\sum \frac{1}{n^{${p}}}$`, false, r`Le quotient tend vers $1$ : la règle ne dit rien. C'est une série de Riemann, d'exposant $${p} > 1$ : elle converge.`),
propo(r`$\sum \frac{n + ${k}}{n^3 + ${a}}$`, false, r`Le quotient tend vers $1$ : la règle ne dit rien. On conclut avec l'équivalent $\frac{1}{n^2}$.`),
propo(r`$\sum \frac{1}{\sqrt{n + ${k}}}$`, false, r`Le quotient tend vers $1$ : la règle ne dit rien. On conclut avec l'équivalent $\frac{1}{\sqrt{n}}$.`),
propo(r`$\sum \frac{\ln(n)}{n^{${p}}}$`, false, r`Le quotient tend vers $1$ : la règle ne dit rien. On compare à une série de Riemann.`),
propo(r`$\sum \frac{1}{n(n + ${k})}$`, false, r`Le quotient tend vers $1$ : la règle ne dit rien. On conclut avec l'équivalent $\frac{1}{n^2}$.`)
]), j = rnd(1, 3);
return G._multiQuestion({
titre: 'La règle de d\'Alembert suffit-elle ?', competence: 'Choisir un critère de convergence',
sujet: 'Pour quelles séries la règle de d\'Alembert permet-elle de conclure, que la série converge ou qu\'elle diverge ?',
propositions: oui.slice(0, j).concat(non.slice(0, 4 - j)),
indice: r`Cherche la limite du quotient $\frac{u_{n+1}}{u_n}$. Pour quelle valeur de cette limite la règle ne dit-elle rien ?`,
indice2: 'La règle est adaptée aux puissances $a^n$ et aux factorielles. Avec des puissances de $n$ seules, le quotient tend vers $1$.'
});
};
const serSemi = () => {
const k = rnd(1, 6), a = rnd(2, 5), s1 = pick([[1, 2], [1, 3], [2, 3], [3, 4]]), s2 = pick([[3, 2], [4, 3], [5, 3], [5, 4]]);
const oui = melange([
propo(r`$\sum \frac{(-1)^n}{n^{${ff(...s1)}}}$`, true, r`Elle converge (critère spécial), mais $\sum \frac{1}{n^{${ff(...s1)}}}$ diverge, car $${ff(...s1)} \le 1$.`),
propo(r`$\sum \frac{(-1)^n}{n + ${k}}$`, true, r`Elle converge (critère spécial), mais $\sum \frac{1}{n + ${k}}$ diverge, car $\frac{1}{n + ${k}} \sim \frac{1}{n}$.`),
propo(r`$\sum \frac{(-1)^n}{\ln(n)}$`, true, r`Elle converge (critère spécial), mais $\sum \frac{1}{\ln(n)}$ diverge, car $\frac{1}{\ln(n)} \ge \frac{1}{n}$.`),
propo(r`$\sum \frac{(-1)^n}{\sqrt{n} + ${k}}$`, true, r`Elle converge (critère spécial), mais $\sum \frac{1}{\sqrt{n} + ${k}}$ diverge, car son terme est équivalent à $\frac{1}{\sqrt{n}}$.`)
]), non = melange([
propo(r`$\sum \frac{(-1)^n}{n^{${ff(...s2)}}}$`, false, r`Elle converge **absolument** : $\sum \frac{1}{n^{${ff(...s2)}}}$ converge, car $${ff(...s2)} > 1$.`),
propo(r`$\sum \frac{(-1)^n\,n}{n + ${k}}$`, false, r`Elle **diverge** : le terme général ne tend pas vers $0$, sa valeur absolue tend vers $1$.`),
propo(r`$\sum \frac{(-1)^n}{${a}^n}$`, false, r`Elle converge **absolument** : c'est une série géométrique de raison $-\frac{1}{${a}}$.`),
propo(r`$\sum \frac{(-1)^n}{n^2 + ${k}}$`, false, r`Elle converge **absolument**, car $\frac{1}{n^2 + ${k}} \le \frac{1}{n^2}$.`)
]), j = rnd(1, 3);
return G._multiQuestion({
titre: 'Repérer les séries semi-convergentes', competence: 'Distinguer convergence absolue et semi-convergence',
sujet: r`Voici quatre séries, étudiées à partir du rang $n = 2$. Lesquelles sont **semi-convergentes** ?`,
propositions: oui.slice(0, j).concat(non.slice(0, 4 - j)),
indice: r`Commence par $\sum |u_n|$ : si cette série converge, la série n'est pas semi-convergente.`,
indice2: 'Semi-convergente signifie : convergente, mais pas absolument convergente. Vérifie donc aussi que la série converge.'
});
};
const serDL = () => {
const c = rnd(1, 5), cn = r`\frac{${c}}{n}`, K = c * c;
const [e, ord, eq] = pick([
[r`1 - \cos\left(${cn}\right)`, [2, 1], r`\frac{${K}}{2n^2}`],
[r`${cn} - \sin\left(${cn}\right)`, [3, 1], r`\frac{${c ** 3}}{6n^3}`],
[r`${cn} - \ln\left(1 + ${cn}\right)`, [2, 1], r`\frac{${K}}{2n^2}`],
[r`e^{${c}/n} - 1 - ${cn}`, [2, 1], r`\frac{${K}}{2n^2}`],
[r`\sqrt{n + ${c}} - \sqrt{n}`, [1, 2], r`\frac{${c}}{2\sqrt{n}}`],
[r`\sqrt{n^2 + ${c}} - n`, [1, 1], r`\frac{${c}}{2n}`],
[r`e^{${c}/n} - 1`, [1, 1], cn],
[r`1 - \cos\left(\frac{${c}}{\sqrt{n}}\right)`, [1, 1], r`\frac{${K}}{2n}`],
[r`\ln\left(1 + \frac{${c}}{n^2}\right)`, [2, 1], r`\frac{${c}}{n^2}`]
]);
const m = sim(ord[0] - ord[1], ord[1]);
return exo({
title: 'Exposant limite par un développement limité', skill: 'Trouver un équivalent, puis comparer à une série de Riemann',
statement: r`Soit $\alpha \in \mathbb{R}$. Pour $n \ge 1$, on pose $u_n = n^\alpha \left(${e}\right)$.

La série $\sum u_n$ converge si et seulement si $\alpha < m$. **Que vaut $m$ ?**`,
answer: rq(m), placeholder: 'Entier ou fraction',
hint1: r`Cherche un équivalent de la parenthèse quand $n \to +\infty$, avec un développement limité.`, hint2: r`La parenthèse est équivalente à $${eq}$. Rappel : $\sum \frac{1}{n^\beta}$ converge si et seulement si $\beta > 1$.`,
solution: r`Par développement limité, la parenthèse est équivalente à $${eq}$. Elle est donc positive à partir d'un certain rang, et le critère d'équivalence s'applique.

$u_n$ est équivalent à une constante strictement positive fois $\frac{1}{n^{\beta}}$, avec $\beta = ${fq(ord)} - \alpha$.

La série converge si et seulement si $\beta > 1$, c'est-à-dire $\alpha < ${fq(ord)} - 1 = ${fq(m)}$.`
});
};
const serEncadrer = () => {
const p = rnd(2, 4), N = rnd(2, p === 2 ? 12 : p === 3 ? 9 : 5), A = [1, (p - 1) * (N + 1) ** (p - 1)], B = [1, (p - 1) * N ** (p - 1)];
const den = (x) => (p === 2 ? `${x}` : `${p - 1} \\times ${x}^${p - 1}`), prim = p === 2 ? r`-\frac{1}{t}` : r`-\frac{1}{${p - 1}t^${p - 1}}`;
return exo({
title: 'Encadrer un reste par deux intégrales', skill: 'Encadrer le reste d\'une série de Riemann',
statement: r`Soit $R = \sum_{k=${N + 1}}^{+\infty} \frac{1}{k^{${p}}}$. La fonction $t \mapsto \frac{1}{t^{${p}}}$ est décroissante, donc
$$\int_{${N + 1}}^{+\infty} \frac{dt}{t^{${p}}} \le R \le \int_{${N}}^{+\infty} \frac{dt}{t^{${p}}}.$$

**Calculer ces deux bornes, la plus petite d'abord.**

*Écrire un couple de fractions.*`,
answer: rep([rq(A), rq(B)]), placeholder: 'Ex. : (1/8 ; 1/7)',
hint1: r`Cherche une primitive de $t \mapsto t^{-${p}}$, puis sa limite en $+\infty$.`, hint2: r`Pour $a > 0$, $\int_{a}^{+\infty} \frac{dt}{t^{${p}}} = \frac{1}{${p === 2 ? 'a' : `${p - 1}\\,a^${p - 1}`}}$.`,
solution: r`Une primitive de $\frac{1}{t^{${p}}}$ est $${prim}$, qui tend vers $0$ en $+\infty$. Donc
$$\int_{${N + 1}}^{+\infty} \frac{dt}{t^{${p}}} = ${p === 2 ? '' : r`\frac{1}{${den(N + 1)}} = `}${fq(A)}, \quad \int_{${N}}^{+\infty} \frac{dt}{t^{${p}}} = ${p === 2 ? '' : r`\frac{1}{${den(N)}} = `}${fq(B)}.$$

**D'où vient l'encadrement ?** Sur $[k ; k + 1]$, $\frac{1}{t^{${p}}} \le \frac{1}{k^{${p}}}$, et sur $[k - 1 ; k]$, $\frac{1}{k^{${p}}} \le \frac{1}{t^{${p}}}$. On intègre, puis on additionne pour $k \ge ${N + 1}$.

On obtient ainsi une valeur approchée du reste avec une erreur connue : l'écart entre les deux bornes est $${fq(moins(B, A))}$.`
});
};
const serErreur = () => {
const k = rnd(2, 9), H = Array(k).fill(0).reduce((s, _, i) => plus(s, [1, i + 1]), [0, 1]);
const spec = pick([
() => ({
intro: r`Un étudiant étudie la série de terme général $u_n = \frac{(-1)^n}{\sqrt{n}} + \frac{${k}}{n}$, pour $n \ge 1$.`,
lignes: [r`$\frac{${k}}{n}$ est négligeable devant $\frac{1}{\sqrt{n}}$, donc $u_n \sim \frac{(-1)^n}{\sqrt{n}}$.`, r`$\sum \frac{(-1)^n}{\sqrt{n}}$ converge, d'après le critère spécial des séries alternées.`, r`Les deux termes généraux sont équivalents, donc $\sum u_n$ converge aussi.`],
fausse: 3, pourquoi: r`Le critère d'équivalence demande des termes de **signe constant**. Ici, $\frac{(-1)^n}{\sqrt{n}}$ change de signe.`,
correction: r`$\sum \frac{(-1)^n}{\sqrt{n}}$ converge et $\sum \frac{${k}}{n}$ diverge. La somme d'une série convergente et d'une série divergente diverge : $\sum u_n$ **diverge**.`
}),
() => ({
intro: r`Un étudiant étudie la série de terme général $u_n = \frac{1}{n + ${k}}$.`,
lignes: [r`Pour tout $n$, $\frac{u_{n+1}}{u_n} = \frac{n + ${k}}{n + ${k + 1}}$.`, r`Ce quotient est strictement inférieur à $1$ pour tout $n$.`, r`D'après la règle de d'Alembert, la série converge.`],
fausse: 3, pourquoi: r`La règle porte sur la **limite** du quotient, qui vaut ici $1$ : dans ce cas, elle ne dit rien.`,
correction: r`$u_n \sim \frac{1}{n}$ avec des termes positifs, donc $\sum u_n$ **diverge** comme la série harmonique.`
}),
() => ({
intro: r`Un étudiant calcule $S = \sum_{n=1}^{+\infty} \frac{${k}}{n(n + ${k})}$.`,
lignes: [r`Pour $n \ge 1$, $\frac{${k}}{n(n + ${k})} = \frac{1}{n} - \frac{1}{n + ${k}}$.`, r`Donc $S = \sum_{n=1}^{+\infty} \frac{1}{n} - \sum_{n=1}^{+\infty} \frac{1}{n + ${k}}$.`, r`Après simplification, il reste $S = 1 + \dots + \frac{1}{${k}} = ${fq(H)}$.`],
fausse: 2, pourquoi: r`On ne peut séparer que des séries **convergentes**. Ici, les deux séries divergent : la différence n'a pas de sens.`,
correction: r`On travaille sur la somme partielle, qui est finie. Pour $N \ge ${k}$, $S_N = \left(1 + \dots + \frac{1}{${k}}\right) - \left(\frac{1}{N + 1} + \dots + \frac{1}{N + ${k}}\right)$. La seconde parenthèse tend vers $0$, donc $S = ${fq(H)}$. Le résultat était juste, mais pas le raisonnement.`
}),
() => ({
intro: r`Un étudiant étudie la série de terme général $u_n = \frac{1}{${k}\sqrt{n}}$, pour $n \ge 1$.`,
lignes: [r`Quand $n \to +\infty$, $u_n \to 0$.`, r`Le terme général tend vers $0$, donc la série $\sum u_n$ converge.`, r`Ses sommes partielles sont donc majorées.`],
fausse: 2, pourquoi: r`La condition $u_n \to 0$ est **nécessaire**, mais elle ne suffit pas.`,
correction: r`$\sum \frac{1}{\sqrt{n}}$ est une série de Riemann d'exposant $\frac{1}{2} \le 1$ : elle diverge. Multipliée par $\frac{1}{${k}}$, elle **diverge** encore.`
}),
() => ({
intro: r`Un étudiant étudie la série $\sum (-1)^n a_n$, avec $a_n = \frac{1}{\sqrt{n}} + \frac{(-1)^n}{${k}n}$, pour $n \ge 1$.`,
lignes: [r`Pour $n \ge 1$, $a_n > 0$, et $a_n \to 0$.`, r`La suite $\left(\frac{1}{\sqrt{n}}\right)$ est décroissante, donc la suite $(a_n)$ est décroissante.`, r`Le critère spécial des séries alternées s'applique : la série converge.`],
fausse: 2, pourquoi: r`Le terme $\frac{(-1)^n}{${k}n}$ change de signe : il rompt la décroissance pour $n$ grand. Il faut étudier $a_{n+1} - a_n$ avant d'appliquer le critère.`,
correction: r`On sépare : $(-1)^n a_n = \frac{(-1)^n}{\sqrt{n}} + \frac{1}{${k}n}$. La première série converge, la seconde diverge : la série étudiée **diverge**.`
}),
() => ({
intro: r`Un étudiant étudie la série de terme général $u_n = \frac{(-1)^n}{n + ${k}}$.`,
lignes: [r`$|u_n| = \frac{1}{n + ${k}} \to 0$, donc la série converge absolument.`, r`Une série absolument convergente est convergente.`, r`Donc $\sum u_n$ converge.`],
fausse: 1, pourquoi: r`$\frac{1}{n + ${k}} \sim \frac{1}{n}$ : la série $\sum |u_n|$ diverge. Un terme général qui tend vers $0$ ne suffit pas.`,
correction: r`La suite $\left(\frac{1}{n + ${k}}\right)$ décroît vers $0$ : d'après le critère spécial, $\sum u_n$ converge. Elle est **semi-convergente**. La conclusion de l'étudiant était juste, mais pas sa justification.`
})
])();
return G._errorQuestion(Object.assign({ sujet: 'nature d\'une série', competence: 'Vérifier les hypothèses d\'un critère', indice: 'Pour chaque théorème utilisé, récite ses hypothèses et vérifie-les une par une.', indice2: 'Une conclusion juste peut reposer sur un argument faux : c\'est l\'argument qu\'il faut contrôler.' }, spec), 'L2-SER', 3);
};
const serManque = () => manque([
{ s: r`$u_n \sim v_n$ et $\sum v_n$ converge.`, c: r`$\sum u_n$ converge.`, h: [r`$v_n$ garde un signe constant à partir d'un certain rang.`, r`$v_n \to 0$.`, r`La suite $(u_n)$ est bornée.`, r`$u_n \neq 0$ pour tout $n$.`],
f: [
r`C'est déjà vrai, puisque $\sum v_n$ converge : cela n'apporte rien.`,
r`$v_n \to 0$ et $u_n \sim v_n$, donc $u_n \to 0$ : la suite est déjà bornée, cela n'apporte rien.`,
r`Pour $n \ge 2$, $u_n = \frac{(-1)^n}{\sqrt{n}} + \frac{1}{n}$ n'est jamais nul et $u_n \sim \frac{(-1)^n}{\sqrt{n}}$, mais $\sum u_n$ diverge.`
], p: r`Le critère d'équivalence compare des séries de signe constant.

Les autres hypothèses ne suffisent pas : pour $n \ge 2$, $v_n = \frac{(-1)^n}{\sqrt{n}}$ et $u_n = \frac{(-1)^n}{\sqrt{n}} + \frac{1}{n}$ les vérifient toutes. Pourtant, $\sum v_n$ converge et $\sum u_n$ diverge.` },
{ s: r`$a_n \ge 0$ pour tout $n$ et $a_n \to 0$.`, c: r`$\sum (-1)^n a_n$ converge.`, h: [r`La suite $(a_n)$ est décroissante.`, r`La suite $(a_n)$ est bornée.`, r`$a_n \sim \frac{1}{\sqrt{n}}$.`, r`$a_n \le \frac{2}{\sqrt{n}}$ pour tout $n \ge 1$.`],
f: [
r`Une suite qui tend vers $0$ est déjà bornée : cela n'apporte rien.`,
r`Un équivalent ne donne pas les variations : $a_n = \frac{1}{\sqrt{n}} + \frac{(-1)^n}{n}$ a cet équivalent, et $\sum (-1)^na_n$ diverge.`,
r`Une majoration ne donne pas les variations : $a_n = \frac{1}{\sqrt{n}} + \frac{(-1)^n}{n}$ la vérifie, et $\sum (-1)^na_n$ diverge.`
], p: r`C'est le critère spécial des séries alternées : décroissance et limite nulle.

Les autres hypothèses ne suffisent pas : $a_n = \frac{1}{\sqrt{n}} + \frac{(-1)^n}{n}$ les vérifie toutes, mais $\sum (-1)^n a_n = \sum \left(\frac{(-1)^n}{\sqrt{n}} + \frac{1}{n}\right)$ diverge.` },
{ s: r`$u_n > 0$ et $\frac{u_{n+1}}{u_n} < 1$ pour tout $n$.`, c: r`$\sum u_n$ converge.`, h: [r`Il existe $q < 1$ tel que $\frac{u_{n+1}}{u_n} \le q$ pour tout $n$.`, r`La suite $(u_n)$ est décroissante.`, r`$u_n \to 0$.`, r`$\frac{u_{n+1}}{u_n}$ a une limite finie.`],
f: [
r`C'est déjà vrai, puisque le quotient est inférieur à $1$ et $u_n > 0$ : cela n'apporte rien.`,
r`C'est nécessaire, mais pas suffisant : $\frac{1}{n + 1}$ tend vers $0$ et sa série diverge.`,
r`Cette limite peut être égale à $1$ : pour $u_n = \frac{1}{n + 1}$, le quotient tend vers $1$ et la série diverge.`
], p: r`Avec un tel $q$, on a $u_n \le u_0\,q^n$ : on compare à une série géométrique convergente.

Les autres hypothèses ne suffisent pas : $u_n = \frac{1}{n + 1}$ les vérifie toutes, et sa série diverge. Le quotient reste sous $1$, mais il s'en approche autant qu'on veut.` },
{ s: r`$f$ est continue et positive sur $[1 ; +\infty[$, et $\int_1^{+\infty} f(t)\, dt$ converge.`, c: r`$\sum f(n)$ converge.`, h: [r`$f$ est décroissante.`, r`$f$ est bornée.`, r`$f(n) \to 0$ quand l'entier $n$ tend vers $+\infty$.`, r`$f$ est de classe $\mathcal{C}^1$.`],
f: [
r`Une fonction bornée peut avoir des pics de plus en plus étroits autour des entiers : l'intégrale converge, et $\sum f(n)$ diverge.`,
r`Avec $f(n) = \frac{1}{n}$ et des pics très étroits autour des entiers, $f(n) \to 0$, l'intégrale converge et $\sum f(n)$ diverge.`,
r`Des pics étroits peuvent être lisses : la régularité de $f$ ne relie pas $f(n)$ à l'aire sous la courbe.`
], p: r`La comparaison série-intégrale demande une fonction **décroissante** : c'est ce qui permet d'encadrer $f(n)$ par deux intégrales.

Les autres hypothèses ne suffisent pas. On prend une fonction nulle, sauf un pic lisse autour de chaque entier $n$, de hauteur $\frac{1}{n}$ et de largeur $\frac{1}{2^n}$. Son intégrale converge, mais $\sum f(n) = \sum \frac{1}{n}$ diverge.` },
{ s: r`$\sum u_n$ et $\sum v_n$ sont deux séries réelles convergentes.`, c: r`$\sum u_n v_n$ converge.`, h: [r`$u_n \ge 0$ et $v_n \ge 0$ pour tout $n$.`, r`$u_n \to 0$ et $v_n \to 0$.`, r`$|u_n| \le 1$ et $|v_n| \le 1$ pour tout $n$.`, r`$u_n = v_n$ pour tout $n$.`],
f: [
r`C'est déjà vrai, puisque les deux séries convergent : cela n'apporte rien.`,
r`Avec $u_n = v_n = \frac{(-1)^n}{\sqrt{n}}$, les termes sont bien entre $-1$ et $1$, mais $\sum u_nv_n = \sum \frac{1}{n}$.`,
r`Avec $u_n = v_n = \frac{(-1)^n}{\sqrt{n}}$, $\sum u_n$ converge, mais $\sum u_n^2 = \sum \frac{1}{n}$ diverge.`
], p: r`Si les termes sont positifs, $v_n \le 1$ à partir d'un certain rang (car $v_n \to 0$), donc $0 \le u_n v_n \le u_n$ : on conclut par comparaison.

Les autres hypothèses ne suffisent pas : pour $n \ge 1$, $u_n = v_n = \frac{(-1)^n}{\sqrt{n}}$ les vérifient toutes, mais $\sum u_n v_n = \sum \frac{1}{n}$ diverge.` },
{ s: r`$\sum u_n$ est une série réelle convergente.`, c: r`On peut additionner ses termes dans n'importe quel ordre sans changer la somme.`, h: [r`$\sum |u_n|$ converge.`, r`La suite $(|u_n|)$ est décroissante.`, r`Les sommes partielles sont bornées.`, r`$u_n \to 0$.`],
f: [
r`$\sum \frac{(-1)^{n-1}}{n}$ a des termes décroissants en valeur absolue, et changer l'ordre peut pourtant changer sa somme.`,
r`Les sommes partielles d'une série convergente sont toujours bornées : cela n'apporte rien.`,
r`Le terme général d'une série convergente tend toujours vers $0$ : cela n'apporte rien.`
], p: r`La convergence absolue rend la famille $(u_n)$ sommable : l'ordre n'a plus d'importance.

Les autres hypothèses ne suffisent pas : la série $\sum \frac{(-1)^{n-1}}{n}$ les vérifie toutes, et on peut changer sa somme en changeant l'ordre de ses termes.` }
], 'Quel théorème donne cette conclusion ? Récite ses hypothèses et compare avec ce qu\'on sait.', r`Élimine les hypothèses déjà vraies. Pense ensuite aux contre-exemples habituels : $\frac{1}{n}$ et $\frac{(-1)^n}{\sqrt{n}}$.`);
const SER_VRAI = [
propo(r`Si $\sum u_n$ converge et si $\sum v_n$ diverge, alors $\sum (u_n + v_n)$ diverge.`, true, r`Sinon, $\sum v_n = \sum \big((u_n + v_n) - u_n\big)$ serait la différence de deux séries convergentes.`),
propo(r`Si $\sum |u_n|$ converge, alors $\sum u_n^2$ converge.`, true, r`$u_n \to 0$, donc $|u_n| \le 1$ à partir d'un certain rang, et alors $u_n^2 \le |u_n|$.`),
propo(r`Si $u_n \ge 0$ et si les sommes partielles sont majorées, alors $\sum u_n$ converge.`, true, r`La suite $(S_n)$ est croissante et majorée, donc elle converge.`),
propo(r`Si $n^2 u_n \to 0$, alors $\sum u_n$ converge.`, true, r`Alors $|u_n| \le \frac{1}{n^2}$ à partir d'un certain rang : la série converge absolument.`),
propo(r`Modifier les $1\,000$ premiers termes ne change pas la nature de $\sum u_n$.`, true, r`Les sommes partielles sont seulement décalées d'une constante. La somme change, pas la nature.`),
propo(r`Si $u_n \ge 0$ et si $\sum u_n$ converge, alors $\sum \frac{u_n}{1 + u_n}$ converge.`, true, r`$0 \le \frac{u_n}{1 + u_n} \le u_n$ : on conclut par comparaison.`)
], SER_FAUX = [
propo(r`Si $u_n \to 0$, alors $\sum u_n$ converge.`, false, r`Contre-exemple : $\sum \frac{1}{n}$.`),
propo(r`Si $\sum u_n$ et $\sum v_n$ divergent, alors $\sum (u_n + v_n)$ diverge.`, false, r`Contre-exemple : $u_n = 1$ et $v_n = -1$.`),
propo(r`Si $\sum u_n$ converge, alors $\sum u_n^2$ converge.`, false, r`Contre-exemple : $u_n = \frac{(-1)^n}{\sqrt{n}}$, dont le carré est $\frac{1}{n}$.`),
propo(r`Si $n u_n \to 0$, alors $\sum u_n$ converge.`, false, r`Contre-exemple : $u_n = \frac{1}{n \ln(n)}$ pour $n \ge 2$ (comparer à $\int \frac{dt}{t \ln t}$).`),
propo(r`Si $u_n > 0$ et si $\sum u_n$ converge, alors $\frac{u_{n+1}}{u_n}$ a une limite strictement inférieure à $1$.`, false, r`Contre-exemple : $u_n = \frac{1}{n^2}$, dont le quotient tend vers $1$.`),
propo(r`Si $u_n \le v_n$ pour tout $n$ et si $\sum v_n$ converge, alors $\sum u_n$ converge.`, false, r`Il manque $u_n \ge 0$. Contre-exemple : $u_n = -1$ et $v_n = 0$.`)
];
const serJuger = () => juger({
titre: 'Séries : juger des affirmations', competence: 'Tester une affirmation sur des séries de référence', sujet: r`Soient $(u_n)$ et $(v_n)$ deux suites **réelles**. Attention : elles ne sont pas toujours positives.`,
vrai: SER_VRAI, faux: SER_FAUX, indice: r`Teste chaque affirmation sur $\frac{1}{n}$, $\frac{1}{n^2}$, $\frac{(-1)^n}{\sqrt{n}}$ et sur des suites constantes.`, indice2: r`Un seul contre-exemple suffit pour rejeter une affirmation. Les théorèmes de comparaison demandent des termes positifs.`
});
const serOrdre = () => pick([
() => preuve('divergence de la série harmonique', r`On note $S_n = 1 + \frac{1}{2} + \dots + \frac{1}{n}$. On veut démontrer que la série $\sum \frac{1}{n}$ diverge.`, [
r`On suppose, par l'absurde, que la série converge : $S_n \to S$, avec $S$ réel.`,
r`La suite extraite $(S_{2n})$ tend alors aussi vers $S$, donc $S_{2n} - S_n \to 0$.`,
r`Or cette différence s'écrit $S_{2n} - S_n = \frac{1}{n + 1} + \frac{1}{n + 2} + \dots + \frac{1}{2n}$.`,
r`Chacun des $n$ termes de cette dernière somme est au moins égal à $\frac{1}{2n}$, donc $S_{2n} - S_n \ge \frac{1}{2}$.`,
r`Une quantité toujours supérieure à $\frac{1}{2}$ ne peut pas tendre vers $0$ : c'est la contradiction cherchée.`
], r`Pour montrer qu'une série diverge, on peut montrer qu'un paquet de termes consécutifs ne devient jamais petit.`),
() => preuve('une série absolument convergente converge', r`Soit $\sum u_n$ une série réelle telle que $\sum |u_n|$ converge. On veut démontrer que $\sum u_n$ converge.`, [
r`On sépare les signes : on pose $u_n^+ = \max(u_n, 0)$ et $u_n^- = \max(-u_n, 0)$.`,
r`Ces deux nombres sont positifs et inférieurs ou égaux à $|u_n|$.`,
r`Par comparaison avec $\sum |u_n|$, cet encadrement montre que $\sum u_n^+$ et $\sum u_n^-$ convergent.`,
r`Enfin, $u_n = u_n^{+} - u_n^{-}$ : la série $\sum u_n$ est la différence de deux séries convergentes, donc elle converge.`
], r`On se ramène à des termes positifs, les seuls pour lesquels on dispose des théorèmes de comparaison.`),
() => preuve('critère spécial des séries alternées', r`Soit $(a_n)$ une suite décroissante de limite nulle et $S_n = \sum_{k=0}^{n} (-1)^k a_k$. On veut démontrer que $(S_n)$ converge.`, [
r`On regarde d'abord les indices pairs : $S_{2n+2} - S_{2n} = a_{2n+2} - a_{2n+1} \le 0$, donc $(S_{2n})$ est décroissante.`,
r`De même, pour les indices impairs, $S_{2n+3} - S_{2n+1} = a_{2n+2} - a_{2n+3} \ge 0$, donc $(S_{2n+1})$ est croissante.`,
r`L'écart entre ces deux suites extraites est $S_{2n} - S_{2n+1} = a_{2n+1}$, qui tend vers $0$.`,
r`Une suite croissante, une suite décroissante, un écart qui tend vers $0$ : elles sont adjacentes et ont la même limite $S$.`,
r`Les indices pairs et impairs couvrent tous les entiers, donc la suite $(S_n)$ tout entière tend vers $S$.`
], r`La décroissance donne la monotonie des deux suites extraites, la limite nulle donne leur écart : les deux hypothèses servent.`),
() => preuve('règle de d\'Alembert, cas d\'une limite inférieure à 1', r`Soit $u_n > 0$ tel que $\frac{u_{n+1}}{u_n} \to \ell$, avec $\ell < 1$. On veut démontrer que $\sum u_n$ converge.`, [
r`On choisit un réel $q$ tel que $\ell < q < 1$.`,
r`Comme le quotient tend vers $\ell < q$, il existe un rang $N$ à partir duquel $\frac{u_{n+1}}{u_n} \le q$.`,
r`On multiplie ces inégalités de l'indice $N$ à l'indice $n - 1$ : $u_n \le u_N\,q^{n-N}$ pour $n \ge N$.`,
r`Ce majorant est le terme général d'une série géométrique de raison $q \in {]0 ; 1[}$, donc convergente.`,
r`Par comparaison de séries à termes positifs, $\sum u_n$ converge.`
], r`L'idée est de placer un réel $q$ entre $\ell$ et $1$ : c'est impossible quand $\ell = 1$, et la règle ne dit alors rien.`)
])();
const serCoefs = () => {
const [p, q] = pick([[1, 2], [2, 3], [2, 4], [3, 4], [3, 6], [4, 6], [4, 5], [1, 2]]), c = rnd(1, 3), a = -c * q / (q - p), b = c * p / (q - p), ln = Math.random() < 0.5;
const f = (s) => (ln ? r`\ln(${s})` : r`\sqrt{${s}}`), s0 = lin([1, 1], ['a', 'b']), s1 = lin([p, q], ['a', 'b']);
return exo({
title: 'Trouver les coefficients qui font converger', skill: 'Annuler les premiers termes d\'un développement asymptotique',
statement: r`Soient $a$ et $b$ deux réels. Pour $n \ge 1$, on pose
$$u_n = ${co(c)}${f('n')} + a\,${f(`n + ${p}`)} + b\,${f(`n + ${q}`)}.$$

**Pour quel couple $(a ; b)$ la série $\sum u_n$ converge-t-elle ?**`,
answer: rep([a, b]), placeholder: 'Ex. : (2 ; -3)',
hint1: r`Développe $${f(`n + ${p}`)}$ et $${f(`n + ${q}`)}$ quand $n \to +\infty$, en faisant apparaître $${f('n')}$.`,
hint2: ln ? r`$\ln(n + p) = \ln(n) + \frac{p}{n} + O\left(\frac{1}{n^2}\right)$. Quels termes empêchent la convergence ?` : r`$\sqrt{n + p} = \sqrt{n} + \frac{p}{2\sqrt{n}} + O\left(\frac{1}{n^{3/2}}\right)$. Quels termes empêchent la convergence ?`,
solution: r`On développe :
$$u_n = (${c} + ${s0})\,${f('n')} + ${ln ? r`\frac{${s1}}{n} + O\left(\frac{1}{n^2}\right)` : r`\frac{${s1}}{2\sqrt{n}} + O\left(\frac{1}{n^{3/2}}\right)`}.$$

• Si $${c} + ${s0} \neq 0$, $u_n$ ne tend pas vers $0$ : la série diverge.

• Si $${c} + ${s0} = 0$ et $${s1} \neq 0$, $u_n$ est équivalent à une constante fois $${ln ? r`\frac{1}{n}` : r`\frac{1}{\sqrt{n}}`}$ : la série diverge.

• Si les deux expressions sont nulles, $u_n = ${ln ? r`O\left(\frac{1}{n^2}\right)` : r`O\left(\frac{1}{n^{3/2}}\right)`}$ : la série converge.

On résout $${s0} = -${c}$ et $${s1} = 0$ : $a = ${a}$ et $b = ${b}$.`
});
};
const serEquivReste = () => {
const a = rnd(1, 6), b = rnd(1, 9), c = rnd(1, 4), d = rnd(1, 9), K = sim(a, c), k = K[0] === K[1] ? '' : r`${fq(K)} \times `;
if (Math.random() < 0.55) {
const p = rnd(3, 5), C = sim(a, c * (p - 2)), be = p - 2, I = r`\frac{1}{${p === 3 ? 'n' : `${be}n^${be}`}}`;
return exo({
title: 'Équivalent d\'un reste ou d\'une somme partielle', skill: 'Additionner des équivalents positifs',
statement: r`Soit $u_n = \frac{${lin([a, b], ['n', ''])}}{${lin([c, d], [`n^${p}`, ''])}}$ et $R_n = \sum_{k=n+1}^{+\infty} u_k$. On cherche un équivalent du reste, de la forme $R_n \sim \frac{C}{n^\beta}$.

**Donner le couple $(C ; \beta)$.**`,
answer: rep([rq(C), be]), placeholder: 'Ex. : (3/2 ; 1)',
hint1: 'Trouve d\'abord un équivalent simple de $u_n$. La série est positive et convergente.', hint2: r`Les restes de deux séries positives convergentes à termes équivalents sont équivalents. Compare ensuite $\sum_{k > n} \frac{1}{k^{${p - 1}}}$ à $\int_n^{+\infty} \frac{dt}{t^{${p - 1}}}$.`,
solution: r`$u_n \sim ${k}\frac{1}{n^${p - 1}}$, terme positif d'une série convergente. Les restes sont donc équivalents : $R_n \sim ${k}\sum_{k=n+1}^{+\infty} \frac{1}{k^${p - 1}}$.

Par comparaison avec une intégrale, $\sum_{k=n+1}^{+\infty} \frac{1}{k^${p - 1}} \sim \int_n^{+\infty} \frac{dt}{t^${p - 1}} = ${I}$.

Donc $R_n \sim ${k}${I}$, soit $C = ${fq(C)}$ et $\beta = ${be}$.`
});
}
const p = rnd(1, 4), C = sim(a, c * p);
return exo({
title: 'Équivalent d\'un reste ou d\'une somme partielle', skill: 'Additionner des équivalents positifs',
statement: r`Soit $u_n = \frac{${lin([a, b], [pui('n', p), ''])}}{${lin([c, d], ['n', ''])}}$ et $S_n = \sum_{k=1}^{n} u_k$. La série diverge. On cherche un équivalent de la forme $S_n \sim C\,n^\beta$.

**Donner le couple $(C ; \beta)$.**`,
answer: rep([rq(C), p]), placeholder: 'Ex. : (3/2 ; 1)',
hint1: 'Trouve d\'abord un équivalent simple de $u_n$. La série est positive et divergente.', hint2: r`Les sommes partielles de deux séries positives divergentes à termes équivalents sont équivalentes. Compare ensuite à l'intégrale, sur $[0 ; n]$, d'une puissance de $t$.`,
solution: r`$u_n \sim ${p === 1 ? fq(K) : `${k}${pui('n', p - 1)}`}$, terme positif d'une série divergente. Les sommes partielles sont donc équivalentes : $S_n \sim ${k}\sum_{k=1}^{n} ${p === 1 ? '1' : pui('k', p - 1)}$.

${p === 1 ? r`Cette dernière somme vaut exactement $n$.` : r`Par comparaison avec une intégrale, $\sum_{k=1}^{n} ${pui('k', p - 1)} \sim \int_0^n ${pui('t', p - 1)}\, dt = \frac{${pui('n', p)}}{${p}}$.`}

Donc $C = ${fq(C)}$ et $\beta = ${p}$.`
});
};
const serCorriger = () => {
const kind = rnd(0, 2), a = rnd(1, 5), b = rnd(-4, 4, [0]), c = rnd(1, 4), S = r`\frac{(-1)^n}{\sqrt{n}}`, sb = b < 0 ? '-' : '+', cb = co(Math.abs(b));
const l = kind === 0 ? sim(a * b) : kind === 1 ? sim(c * c, 2) : sim(-c * c, 2), n0 = kind === 0 ? b * b + 1 : c * c + 1, pr = kind === 0 ? a : c;
const u = [r`\frac{${co(a)}(-1)^n}{\sqrt{n} ${sb} ${cb}(-1)^n}`, r`\ln\left(1 + \frac{${co(c)}(-1)^n}{\sqrt{n}}\right)`, r`e^{${co(c)}(-1)^n/\sqrt{n}} - 1`][kind];
const ux = [r`\frac{${co(a)}x}{1 ${sb} ${cb}x}`, r`\ln(1 + ${co(c)}x)`, r`e^{${co(c)}x} - 1`][kind], s = l[0] > 0 ? '-' : '+', m = [Math.abs(l[0]), l[1]], t2 = fq([-l[0], l[1]]);
return exo({
title: 'Rendre convergente une série alternée perturbée', skill: 'Développer le terme général jusqu\'à un terme de signe constant',
statement: r`Pour $n \ge ${n0}$, on pose $u_n = ${u}$.

La série $\sum u_n$ diverge, mais il existe une valeur du réel $\lambda$ pour laquelle $\sum \left(u_n + \frac{\lambda}{n}\right)$ converge. **Que vaut $\lambda$ ?**`,
answer: rq(l), placeholder: 'Entier ou fraction',
hint1: r`Pose $x = \frac{(-1)^n}{\sqrt{n}}$ et écris un développement limité de $u_n$ à l'ordre $2$ en $x$.`, hint2: [r`Divise en haut et en bas par $\sqrt{n}$, puis utilise $\frac{1}{1 + h} = 1 - h + O(h^2)$.`, r`$\ln(1 + h) = h - \frac{h^2}{2} + O(h^3)$.`, r`$e^h - 1 = h + \frac{h^2}{2} + O(h^3)$.`][kind] + r` Remarque que $x^2 = \frac{1}{n}$ a un signe constant.`,
solution: r`Avec $x = ${S}$, on a $x^2 = \frac{1}{n}$ et $|x|^3 = \frac{1}{n^{3/2}}$. On développe à l'ordre $2$ :
$$u_n = ${ux} = ${co(pr)}x ${s} ${cf(m)}x^2 + O(x^3).$$

En remplaçant $x$ : $u_n = ${pr === 1 ? S : r`${pr}\,${S}`} ${s} ${m[0] === 1 && m[1] === 1 ? r`\frac{1}{n}` : r`\frac{${m[0]}}{${m[1] === 1 ? '' : m[1]}n}`} + O\left(\frac{1}{n^{3/2}}\right)$.

• $\sum ${S}$ converge (critère spécial) ;

• la série du reste converge absolument ($\frac{3}{2} > 1$) ;

• le terme en $\frac{1}{n}$, de coefficient $${t2}$, fait diverger $\sum u_n$.

Avec $\frac{\lambda}{n}$ en plus, ce coefficient devient $${t2} + \lambda$. La série converge si et seulement s'il est nul : $\lambda = ${fq(l)}$.`
});
};
const serDouble = () => {
let x, y; do { x = pick([[1, 2], [1, 3], [2, 1], [3, 1], [3, 2], [2, 3], [-1, 2], [1, 4]]); y = pick([[1, 2], [1, 3], [1, 4], [1, 5], [2, 5], [2, 3]]); } while (Math.abs(val(x) * val(y)) >= 1 || (x[0] === y[0] && x[1] === y[1]));
const xy = fois(x, y), i = divi([1, 1], moins([1, 1], y)), S = divi(i, moins([1, 1], xy)), P = (a) => (a[1] === 1 ? `${a[0]}` : r`\left(${fq(a)}\right)`);
return exo({
title: 'Somme double sur un domaine triangulaire', skill: 'Calculer une somme double par sommations successives',
statement: r`Calculer $S = \sum_{p=0}^{+\infty} \left(\sum_{q=p}^{+\infty} ${P(x)}^p ${x[1] === 1 ? r`\times ` : ''}${P(y)}^q\right)$.

*Attention : la somme intérieure commence à $q = p$. Écrire une fraction irréductible ou un entier.*`,
answer: rq(S), placeholder: 'Entier ou fraction',
hint1: r`Fixe $p$ et calcule d'abord la somme intérieure : c'est une série géométrique dont le premier terme dépend de $p$.`, hint2: r`$\sum_{q=p}^{+\infty} y^q = \frac{y^p}{1 - y}$ pour $|y| < 1$.`,
solution: r`**Somme intérieure.** Pour $p$ fixé, $\sum_{q=p}^{+\infty} ${P(y)}^q = \frac{1}{1 - ${fq(y)}} \times ${P(y)}^p = ${fq(i)} \times ${P(y)}^p$.

**Somme extérieure.** On obtient une nouvelle série géométrique, de raison $${parf(x)} \times ${fq(y)} = ${fq(xy)}$, de valeur absolue strictement inférieure à $1$ :
$$S = ${fq(i)} \times \frac{1}{1 ${pf([-xy[0], xy[1]])}} = ${fq(S)}.$$

**Remarque.** La famille est sommable, car le même calcul avec des valeurs absolues donne un résultat fini. On aurait donc pu sommer d'abord sur $p$, de $0$ à $q$.`
});
};
const lisse = (v) => {
const n = v.length, d = v.slice(1).map((x, i) => x - v[i]), t = v.map((_, i) => (i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i])));
const out = [];
for (let i = 0; i < n - 1; i++) for (let j = 0; j < 12; j++) { const s = j / 12, s2 = s * s, s3 = s2 * s; out.push([i + s, v[i] * (2 * s3 - 3 * s2 + 1) + t[i] * (s3 - 2 * s2 + s) + v[i + 1] * (3 * s2 - 2 * s3) + t[i + 1] * (s3 - s2)]); }
out.push([n - 1, v[n - 1]]); return out;
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_L2-SER'(tier) {
return tire(tier, {
1: [serPartielles, serResteGeo, serLambda, serGraphique],
2: [serExp, serComplexe, serExposant, serDalembert, serSemi],
3: [serDL, serEncadrer, serErreur, serManque, serJuger, serOrdre],
4: [serCoefs, serEquivReste, serCorriger, serDouble, serOrdre]
});
}
});
const autresLignes = (fausse) => [1, 2, 3, 4, 5, 6].filter((i) => i !== fausse).map((i) => ({ a: String(i), m: 'Reprends les lignes dans l\'ordre, depuis le début. Pour chacune, cherche la règle ou le théorème qui la justifie, puis vérifie toutes ses hypothèses.' }));
const erreur = (sujet, competence, banque, indice, indice2) => {
const e = pick(banque)(), j = rnd(0, Math.max(0, Math.min(e.k - 1, e.l.length - 2)));
return Object.assign(G._errorQuestion({ sujet, competence, intro: j ? `${e.i}\n\n**Déjà vérifié, sans erreur.** ${e.l.slice(0, j).join(' ')}` : e.i, lignes: e.l.slice(j), fausse: e.k - j, pourquoi: e.p, correction: e.c, indice: e.h || indice, indice2: e.h2 || indice2 }), { fautes: autresLignes(e.k - j) });
};
const domaine = (S, label, extra = null) => {
const xs = S.map((p) => p[0]), ys = S.map((p) => p[1]), P = plan(Math.min(0, ...xs) - 1, Math.max(0, ...xs) + 1, Math.min(0, ...ys) - 1, Math.max(0, ...ys) + 1, 34), M = S.map(([x, y]) => [P.X(x), P.Y(y)]);
return svg(P.w, P.h, label, P.body + aire(M) + trace(M.concat([M[0]])) + M.map(([x, y]) => dot(x, y, BLUE)).join('') + (extra ? extra(P) : ''));
};
const somme = (l) => l.reduce((a, b) => a + b, 0);
})();
(window.MathsChapitres = window.MathsChapitres || {})["L2-SER"] = "9b4ae3";
