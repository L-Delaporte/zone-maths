// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/agregGenAlgebre.js, js/agregGenGroupes.js, js/agregGenArithmetique.js, js/agregGenGeometrie.js, js/agregGenSeries.js, js/agregGenEspaces.js, js/agregGenAnalyse.js, js/agregGenProbas.js, js/agregGenNumerique.js, js/agregGenOraux.js, js/agregGenerators.js : ne pas modifier.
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
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const r = String.raw;
const R = (a, b) => U.randInt(a, b);
const NZ = (a, b) => U.randNonZero(a, b);
const pick = (arr) => U.randChoice(arr);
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
'agreg-10'(t, id) {
const fam = {
telescopique() {
const a = R(0, 4), d = R(1, 3), c = R(1, 6);
const f = (k) => (k === 0 ? 'n' : `(n + ${k})`);
let num = 0, den = 1;
for (let j = 1; j <= d; j++) { num = num * (a + j) + den; den *= a + j; }
const v = rat(c * num, d * den);
const list = Array.from({ length: d }, (_, j) => (a + j + 1 === 1 ? '1' : r`\frac{1}{${a + j + 1}}`)).join(' + ');
return ask(id, t, 'Somme d\'une série télescopique', 'Calculer la somme d\'une série',
r`Calculez $\displaystyle\sum_{n=1}^{+\infty}\frac{${c}}{${f(a)}${f(a + d)}}$.`,
`$${v.tex}$`, [`$${U.frac(c, a + 1)}$`, `$${U.frac(c * num, den)}$`, `$${U.frac(c, d)}$`, `$${U.frac(c * num + d * den, d * den)}$`],
r`Décomposez le terme général en éléments simples.`,
r`${d === 1 ? 'La somme partielle est télescopique : seuls le premier et le dernier terme subsistent.' : `Dans la somme partielle, il reste les $${d}$ premiers termes d'une suite et les $${d}$ derniers de l'autre.`}`,
r`$\frac{${c}}{${f(a)}${f(a + d)}} = ${d === 1 ? (c === 1 ? '' : c) : U.frac(c, d) === '1' ? '' : U.frac(c, d)}\Big(\frac{1}{n${a ? ` + ${a}` : ''}} - \frac{1}{n + ${a + d}}\Big)$. Par télescopage, la somme vaut $${U.frac(c, d) === '1' ? '' : `${U.frac(c, d)}`}\Big(${list}\Big) = ${v.tex}$.`, v.input);
},
adherence() {
const q = R(2, 9);
let p = R(1, 7);
while (U.gcd(p, q) !== 1) p = R(1, 7);
const trig = pick(['cos', 'sin']), b = NZ(-5, 5);
const N = p % 2 === 0 ? q : 2 * q;
const v = trig === 'cos' ? Math.floor(N / 2) + 1 : N % 2 === 1 ? N : N % 4 === 0 ? N / 2 + 1 : N / 2;
const arg = r`\frac{${p === 1 ? '' : p}n\pi}{${q}}`;
return ask(id, t, 'Nombre de valeurs d\'adhérence', 'Déterminer des valeurs d\'adhérence',
r`Pour $n \geq 1$, soit $u_n = ${`\\${trig}`}\Big(${arg}\Big) ${b < 0 ? '-' : '+'} \frac{${Math.abs(b)}}{n}$. Combien la suite $(u_n)$ a-t-elle de valeurs d'adhérence ?`,
`$${v}$`, [[`$${N}$`, r`C'est la période. Au cours d'une période, certaines valeurs sont prises plusieurs fois.`],
[`$${q}$`, r`C'est le dénominateur de l'angle, et non le nombre de valeurs prises : cherchez la période, puis les symétries.`],
[`$${2 * q}$`, r`Au bout de $${2 * q}$ termes, l'angle a fait un nombre entier de tours, mais certaines valeurs ont été prises plusieurs fois.`],
['$1$', r`Une suite bornée qui a une seule valeur d'adhérence converge. Est-ce le cas de celle-ci ?`],
[`$${v + 1}$`, r`Le terme $\frac{${Math.abs(b)}}{n}$ tend vers $0$ : il n'ajoute pas de valeur d'adhérence.`],
[`$${Math.max(1, v - 1)}$`, r`Il manque une valeur : dressez la liste sur une période entière, sans oublier $0$, $1$ et $-1$ quand ils sont atteints.`]],
r`Le second terme tend vers $0$ : il ne change pas les valeurs d'adhérence.`,
r`La suite $${`\\${trig}`}\big(${arg}\big)$ est périodique, de période $${N}$ : comptez ses valeurs distinctes, sans oublier les symétries.`,
r`La suite $v_n = ${`\\${trig}`}\big(${arg}\big)$ est périodique de période $${N}$, et $u_n - v_n \to 0$ : les valeurs d'adhérence de $(u_n)$ sont les valeurs prises par $(v_n)$. Quand $n$ varie, $${arg}$ parcourt, à $2\pi$ près, les angles $\frac{2k\pi}{${N}}$ pour $0 \leq k < ${N}$. ${trig === 'cos' ? r`Deux angles opposés ont le même cosinus, et ce sont les seules coïncidences` : r`Deux angles de somme $\pi$ ont le même sinus, et ce sont les seules coïncidences`} : il y a $${v}$ valeurs distinctes.`, v);
},
recurrenceLineaire() {
const [a, b] = pick([[1, 2], [-1, 2], [1, 3], [-1, 3], [2, 3], [-2, 3], [1, 4], [-1, 4], [3, 4], [-3, 4], [1, 5], [2, 5]]);
const u0 = R(-5, 5);
let u1 = R(-5, 5);
while (u1 === u0) u1 = R(-5, 5);
const v = rat(b * u1 - a * u0, b - a);
const rel = U.poly([[U.frac(a + b, b), 'u_{n+1}'], [U.frac(-a, b), 'u_n']]);
return ask(id, t, 'Limite d\'une récurrence linéaire d\'ordre deux', 'Étudier une suite récurrente',
r`Soit $(u_n)$ définie par $u_0 = ${u0}$, $u_1 = ${u1}$ et $u_{n+2} = ${rel}$ pour tout $n \in \mathbb{N}$. Calculez la limite de $(u_n)$.`,
`$${v.tex}$`, [[`$${U.frac(b * u1 + a * u0, b + a || 1)}$`, r`Reprenez le signe de la seconde racine caractéristique : le produit des deux racines vaut $${U.frac(a, b)}$.`],
[`$${U.frac(b * u0 - a * u1, b - a)}$`, r`Vous avez échangé les rôles de $u_0$ et de $u_1$ dans la quantité $u_{n+1} - \lambda u_n$, où $\lambda$ est la seconde racine.`],
[`$${U.frac(u0 + u1, 2)}$`, r`La limite n'est pas la moyenne des deux premiers termes : cherchez une quantité conservée par la récurrence.`],
[`$${u1}$`, r`Calculez $u_2$ : la suite n'est pas constante à partir du rang $1$.`]],
r`Écrivez l'équation caractéristique : l'une de ses racines est évidente.`,
r`Les racines sont $1$ et $${U.frac(a, b)}$, donc $u_n = \alpha + \beta\big(${U.frac(a, b)}\big)^n$ : la limite est $\alpha$.`,
r`Le polynôme caractéristique a pour racines $1$ et $${U.frac(a, b)}$, donc $u_n = \alpha + \beta\big(${U.frac(a, b)}\big)^n$ et $u_n \to \alpha$. La quantité $u_{n+1} ${a > 0 ? '-' : '+'} ${U.frac(Math.abs(a), b)}u_n$ est constante : elle vaut $${U.frac(b * u1 - a * u0, b)}$ pour $n = 0$ et tend vers $${U.frac(b - a, b)}\alpha$. Donc $\alpha = ${v.tex}$.`, v.input);
},
richardson() {
const p = R(1, 3), N = pick([5, 10, 20, 50]);
const l = R(-40, 60) / 10, e = NZ(-9, 9) / 100, m = 2 ** p;
const x1 = l + m * e, x2 = l + e;
const D = (x) => U.dec(x, 4);
return ask(id, t, 'Extrapolation de Richardson', 'Accélérer une convergence',
r`Une suite vérifie $x_n = \ell + \dfrac{a}{${p === 1 ? 'n' : `n^${p}`}} + o\Big(\dfrac{1}{${p === 1 ? 'n' : `n^${p}`}}\Big)$, avec $a$ et $\ell$ inconnus. On a calculé $x_{${N}} = ${D(x1)}$ et $x_{${2 * N}} = ${D(x2)}$. Quelle valeur approchée de $\ell$ obtient-on par la combinaison de $x_{${N}}$ et $x_{${2 * N}}$ qui élimine le terme en $a$ ?`,
`$${D(l)}$`, [`$${D(2 * x2 - x1 === l ? l + 0.1 : 2 * x2 - x1)}$`, `$${D((x1 + x2) / 2)}$`, `$${D(l - e)}$`, `$${D(l + 0.1)}$`],
r`Quand on double $n$, par combien le terme $\frac{a}{${p === 1 ? 'n' : `n^${p}`}}$ est-il divisé ?`,
r`Formez $${m}x_{2n} - x_n$, puis divisez par le bon entier.`,
r`${m === 2 ? r`$2x_{2n} - x_n = \ell + o\big(\frac1n\big)$` : r`$${m}x_{2n} - x_n = ${m - 1}\ell + o\big(\frac{1}{n^${p}}\big)$`}, donc on calcule $${m === 2 ? r`2 \times ${U.paren(D(x2))} - ${U.paren(D(x1))}` : r`\frac{${m} \times ${U.paren(D(x2))} - ${U.paren(D(x1))}}{${m - 1}}`} = ${D(l)}$.`,
U.decText(l, 4), 'Saisir un entier ou un nombre décimal (virgule décimale).');
},
puissance() {
const a = NZ(-3, 3), b = R(1, 4), d = R(-3, 4);
const v = rat(2 * a * d - a * a * b, 2);
const ex = U.poly([[b, 'n'], [d, '']]);
return ask(id, t, 'Développement asymptotique d\'une puissance', 'Obtenir un développement asymptotique',
r`On écrit $\Big(1 ${a < 0 ? '-' : '+'} \dfrac{${Math.abs(a)}}{n}\Big)^{${ex}} = e^{${a * b}}\Big(1 + \dfrac cn + o\Big(\dfrac1n\Big)\Big)$ quand $n \to +\infty$. Calculez $c$.`,
`$${v.tex}$`, [[`$${U.frac(-a * a * b, 2)}$`, r`Le terme constant de l'exposant contribue lui aussi, multiplié par le terme en $\frac1n$ du logarithme.`],
[`$${U.frac(2 * a * d + a * a * b, 2)}$`, r`Reprenez le signe du terme d'ordre $2$ dans le développement de $\ln(1 + u)$.`],
[`$${a * d}$`, r`Le développement du logarithme doit aller jusqu'au terme en $\frac{1}{n^2}$, car on le multiplie ensuite par un terme en $n$.`],
[`$${a * d - a * a * b}$`, r`Reprenez le coefficient de $u^2$ dans le développement de $\ln(1 + u)$ : est-ce bien $-1$ ?`]],
r`Prenez le logarithme et développez-le jusqu'au terme en $\frac1n$ inclus.`,
r`$\ln\big(1 ${a < 0 ? '-' : '+'} \frac{${Math.abs(a)}}{n}\big) = ${a < 0 ? '-' : ''}\frac{${Math.abs(a)}}{n} - \frac{${a * a}}{2n^2} + o\big(\frac{1}{n^2}\big)$ : multipliez par $${ex}$.`,
r`Le logarithme vaut $(${ex})\Big(${a < 0 ? '-' : ''}\frac{${Math.abs(a)}}{n} - \frac{${a * a}}{2n^2} + o\big(\frac{1}{n^2}\big)\Big) = ${a * b} + \frac cn + o\big(\frac1n\big)$, avec $c = ${d} \times ${U.paren(a)} - ${b} \times \frac{${a * a}}{2} = ${v.tex}$. On prend l'exponentielle : $e^{c/n + o(1/n)} = 1 + \frac cn + o\big(\frac1n\big)$.`, v.input);
},
equivalentRecurrence() {
const c = R(2, 6), k = R(2, 4);
const T = pick([
{ f: r`\sin(u_n)`, a: [1, 6], p: 2 }, { f: r`\ln(1 + u_n)`, a: [1, 2], p: 1 }, { f: r`1 - e^{-u_n}`, a: [1, 2], p: 1 },
{ f: r`u_n e^{-${c}u_n}`, a: [c, 1], p: 1 }, { f: r`u_n e^{-${c}u_n^2}`, a: [c, 1], p: 2 },
{ f: r`\frac{u_n}{\sqrt{1 + ${c}u_n^2}}`, a: [c, 2], p: 2 }, { f: r`u_n\cos(${c}u_n)`, a: [c * c, 2], p: 2 },
{ f: r`u_n - ${c}u_n^{${k}}`, a: [c, 1], p: k - 1 }, { f: r`\frac{1}{${c}}\ln(1 + ${c}u_n)`, a: [c, 2], p: 1 },
{ f: r`\frac{1}{${c}}\sin(${c}u_n)`, a: [c * c, 6], p: 2 }, { f: r`\frac{1}{${c}}\arctan(${c}u_n)`, a: [c * c, 3], p: 2 }
]);
const [n, d] = T.a, p = T.p, v = rat(d, n * p);
const pw = p === 1 ? 'u_n' : `u_n^${p}`;
const A = U.frac(n, d);
return ask(id, t, 'Équivalent d\'une suite récurrente', 'Étudier une suite récurrente à convergence lente',
r`Soit $u_{n+1} = ${T.f}$, avec $u_0 > 0$ assez petit pour que la suite reste strictement positive et tende vers $0$. Calculez $\displaystyle\lim_{n \to +\infty}n\,${pw}$.`,
`$${v.tex}$`, [`$${U.frac(d, n)}$`, `$${U.frac(n * p, d)}$`, `$${U.frac(n, d)}$`, `$${U.frac(d, n * (p + 1))}$`],
r`Développez $u_{n+1}$ en fonction de $u_n$ jusqu'au premier terme non linéaire.`,
r`Étudiez $\frac{1}{u_{n+1}${p > 1 ? `^${p}` : ''}} - \frac{1}{${pw}}$ : cette différence a une limite finie non nulle.`,
r`On a $u_{n+1} = u_n - ${A === '1' ? '' : A}u_n^${p + 1} + o(u_n^${p + 1})$. Donc $\frac{1}{u_{n+1}${p > 1 ? `^${p}` : ''}} - \frac{1}{${pw}} \to ${p === 1 ? A : r`${p} \times ${A} = ${U.frac(n * p, d)}`}$. D'après le théorème de Cesàro, $\frac{1}{${pw}} \sim ${U.frac(n * p, d) === '1' ? '' : U.frac(n * p, d)}n$, et la limite cherchée est $${v.tex}$.`, v.input);
},
reste() {
const al = R(1, 6), be = R(1, 5), ga = R(1, 5), de = R(1, 5);
if (Math.random() < 0.5) {
const deg = R(3, 5), e = deg - 2, v = rat(al, ga * e);
return ask(id, t, 'Équivalent d\'un reste ou d\'une somme partielle', 'Sommer des relations de comparaison',
r`Calculez $\displaystyle\lim_{n \to +\infty}${e === 1 ? 'n' : `n^${e}`}\sum_{k=n+1}^{+\infty}\frac{${U.poly([[al, 'k'], [be, '']])}}{${U.poly([[ga, `k^${deg}`], [de, '']])}}$.`,
`$${v.tex}$`, [`$${U.frac(al, ga)}$`, `$${U.frac(al, ga * (e + 1))}$`, `$${U.frac(al * e, ga)}$`, '$0$'],
r`Trouvez un équivalent simple du terme général, puis sommez les équivalents.`,
r`Pour $s > 1$, $\sum_{k > n}\frac{1}{k^s} \sim \frac{1}{(s - 1)n^{s-1}}$.`,
r`Le terme général est positif et équivalent à $${U.frac(al, ga) === '1' ? '' : `${U.frac(al, ga)} \\times `}\frac{1}{k^${deg - 1}}$, terme général d'une série convergente : les restes sont équivalents. Or $\sum_{k > n}\frac{1}{k^${deg - 1}} \sim \frac{1}{${e === 1 ? 'n' : `${e}n^${e}`}}$. La limite est $${v.tex}$.`, v.input);
}
const m = R(1, 3), v = rat(al, ga * (m + 1));
return ask(id, t, 'Équivalent d\'un reste ou d\'une somme partielle', 'Sommer des relations de comparaison',
r`Calculez $\displaystyle\lim_{n \to +\infty}\frac{1}{n^${m + 1}}\sum_{k=1}^n\frac{${U.poly([[al, `k^${m + 1}`], [be, '']])}}{${U.poly([[ga, 'k'], [de, '']])}}$.`,
`$${v.tex}$`, [`$${U.frac(al, ga)}$`, `$${U.frac(al, ga * (m + 2))}$`, `$${U.frac(al * (m + 1), ga)}$`, '$0$'],
r`Trouvez un équivalent simple du terme général, puis sommez les équivalents.`,
r`$\sum_{k=1}^nk^{${m}} \sim \frac{n^${m + 1}}{${m + 1}}$, par comparaison à une intégrale.`,
r`Le terme général est positif et équivalent à $${U.frac(al, ga) === '1' ? '' : U.frac(al, ga)}k${m > 1 ? `^${m}` : ''}$, terme général d'une série divergente : les sommes partielles sont équivalentes. Or $\sum_{k=1}^nk${m > 1 ? `^${m}` : ''} \sim \frac{n^${m + 1}}{${m + 1}}$. La limite est $${v.tex}$.`, v.input);
},
implicite() {
const m = t >= 4 ? R(3, 4) : R(2, 3), a = NZ(-6, 6), b = t >= 4 || m === 2 ? R(-6, 6) : 0;
const v = rat(a * a * (m - 1) - 2 * m * b, 2 * m * m);
const mon = (k) => (k === 0 ? '' : k === 1 ? 'x' : `x^${k}`);
const P = U.poly([[1, mon(m)], [a, mon(m - 1)], [b, mon(m - 2)]]);
const s = U.frac(-a, m);
const coef = m === 2 ? 'le terme constant' : `le coefficient de $${m === 3 ? 'n' : `n^${m - 2}`}$`;
const start = `n ${a > 0 ? '-' : '+'} ${U.frac(Math.abs(a), m)}`;
return ask(id, t, 'Développement d\'une suite définie implicitement', 'Étudier une suite implicite',
r`Pour $n$ assez grand, soit $x_n$ la plus grande solution réelle de l'équation $${P} = n^${m}$. On montre que $x_n = ${start} + \dfrac cn + o\Big(\dfrac1n\Big)$. Calculez $c$.`,
`$${v.tex}$`, [`$${U.frac(-v.n, v.d)}$`, `$${U.frac(a * a, m * m)}$`, `$${U.frac(-b, m)}$`, `$${U.frac(v.n + v.d, v.d)}$`],
r`Remplacez $x$ par $${start} + \frac cn$ dans l'équation et identifiez.`,
r`Posez $s = ${s}$. Les termes en $n^${m}$ et en $${m === 2 ? 'n' : `n^${m - 1}`}$ se compensent ; écrivez que ${coef} est nul.`,
r`Avec $s = ${s}$ et $x_n = n + s + \frac cn + o\big(\frac1n\big)$, ${coef} dans $${P}$ est $${m}c + \binom{${m}}{2}s^2 ${a > 0 ? '+' : '-'} ${m - 1 === 1 ? Math.abs(a) : `${m - 1} \\times ${Math.abs(a)}`}s${b ? ` ${U.formatSign(b)}` : ''}$, et il doit être nul. Donc $c = ${v.tex}$.`, v.input);
},
rearrangement() {
const p = R(1, 7);
let q = R(1, 7);
while (q === p) q = R(1, 7);
const v = rat(4 * p, q);
return ask(id, t, 'Série harmonique alternée réarrangée', 'Étudier une série semi-convergente',
r`On réordonne la série $\displaystyle\sum_{n \geq 1}\frac{(-1)^{n-1}}{n}$ en prenant alternativement $${p}$ ${p > 1 ? 'termes positifs' : 'terme positif'}, puis $${q}$ ${q > 1 ? 'termes négatifs' : 'terme négatif'}, dans leur ordre naturel. La série obtenue converge et sa somme s'écrit $\dfrac12\ln a$. Calculez $a$.`,
`$${v.tex}$`, [[`$${U.frac(4 * q, p)}$`, r`Prendre davantage de termes positifs par paquet doit augmenter la somme : votre résultat varie-t-il dans ce sens ?`],
['$4$', r`Cela donne $\ln 2$, la somme dans l'ordre habituel. Une série semi-convergente peut changer de somme quand on la réordonne.`],
...[[2 * p, q], [p, q], [16 * p, q]].map(([x, y]) => [`$${U.frac(x, y)}$`, r`Contrôlez votre formule quand il y a autant de termes positifs que de négatifs par paquet : on doit retrouver $\ln 2$.`])],
r`Exprimez la somme des $${p + q}N$ premiers termes avec $H_n = \sum_{k=1}^n\frac1k$.`,
r`$\sum_{k=1}^m\frac{1}{2k-1} = H_{2m} - \frac12H_m$ et $H_n = \ln n + \gamma + o(1)$.`,
r`La somme des $${p + q}N$ premiers termes est $H_{${2 * p}N} - \frac12H_{${p === 1 ? '' : p}N} - \frac12H_{${q === 1 ? '' : q}N}$, qui tend vers $\ln ${2 * p} - \frac12\ln ${p} - \frac12\ln ${q} = \frac12\ln\frac{${2 * p}^2}{${p} \times ${q}}$. Donc $a = ${v.tex}$. Le terme général tend vers $0$, donc toute la suite des sommes partielles a cette limite.`, v.input);
}
};
const byTier = {
1: ['telescopique', 'adherence', 'recurrenceLineaire', 'richardson'],
2: ['puissance', 'equivalentRecurrence', 'reste', 'richardson', 'recurrenceLineaire'],
3: ['implicite', 'equivalentRecurrence', 'reste', 'rearrangement'],
4: ['implicite', 'rearrangement', 'equivalentRecurrence', 'puissance']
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
'agreg-10': ['L2-SER']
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
(window.MathsChapitres = window.MathsChapitres || {})["agreg-10"] = "a050aa";
