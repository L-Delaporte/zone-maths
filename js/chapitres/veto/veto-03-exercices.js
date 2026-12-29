// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js, js/vetoGenerators.js, js/complementsVeto.js, js/complementsVetoB.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL1_SUI(tier) {
const more = this._PSA_more('L1SUI', tier);
if (more) return more;
const R = this._L1Q();
const INF = '$\\ell = +\\infty$';
const MINF = '$\\ell = -\\infty$';
const E = (v) => `$\\ell = ${v}$`;
const NOLIM = "La suite n'admet pas de limite";
if (tier === 1) {
const fam = this.randChoice(['rat', 'rat', 'geo']);
if (fam === 'rat') {
const p = this.randChoice([1, 2]);
const q = this.randChoice([1, 2]);
const a = this.randNonZero(-6, 6);
const b = this.randInt(-5, 5);
const c = this.randNonZero(-9, 9);
const d = this.randNonZero(-5, 5);
const e = this.randNonZero(1, 9);
const num = p === 2 ? this.poly([[a, 'n^2'], [b, 'n'], [c, '']]) : this.poly([[a, 'n'], [c, '']]);
const den = q === 2 ? this.poly([[d, 'n^2'], [e, '']]) : this.poly([[d, 'n'], [e, '']]);
let ans; let why;
if (p === q) { ans = E(this.frac(a, d)); why = `les termes de plus haut degré sont de même degré : la limite est le quotient des coefficients dominants $${this.frac(a, d)}$`; }
else if (p < q) { ans = E(0); why = 'le degré du numérateur est strictement inférieur à celui du dénominateur : la limite est $0$'; }
else { ans = a * d > 0 ? INF : MINF; why = `le degré du numérateur est strictement supérieur : $u_n \\sim ${this.coefStr(this.frac(a, d), 'n')}$, d'où la limite ${ans}`; }
return this.makeMcq(
'L1-SUI', 1, "Limite d'une suite rationnelle",
"Lever une forme indéterminée en factorisant par le terme dominant",
`Déterminer la limite $\\ell$ de la suite définie pour $n \\ge 1$ par $u_n = \\dfrac{${num}}{${den}}$.`,
ans,
[
[E(0), "La limite n'est $0$ que si le dénominateur est de degré strictement supérieur. Compare les deux degrés."],
...[INF, MINF].map((x) => [x, p > q ? "Les degrés donnent bien une limite infinie. Vérifie maintenant son signe avec celui des coefficients dominants." : "Une limite infinie demande un numérateur de degré strictement supérieur. Compare les deux degrés."]),
[E(this.frac(a, d)), "C'est le quotient des coefficients dominants : il ne donne la limite que si les deux degrés sont égaux."],
[E(this.frac(c, e)), "C'est le quotient des termes constants, donc la valeur pour $n = 0$. Quels termes l'emportent quand $n$ devient très grand ?"],
[E(a), "Tu as gardé le coefficient dominant du numérateur, sans tenir compte du dénominateur."]
],
"Factorise le numérateur et le dénominateur par leur terme de plus haut degré.",
"Compare les degrés : seul le quotient des termes dominants compte.",
`On factorise par les termes dominants : $u_n = \\dfrac{${p === 2 ? this.coefStr(a, 'n^2') : this.coefStr(a, 'n')}(1 + o(1))}{${q === 2 ? this.coefStr(d, 'n^2') : this.coefStr(d, 'n')}(1 + o(1))}$. Ici ${why}.`
);
}
const qq = this.randChoice([[1, 2], [2, 3], [3, 4], [-1, 2], [-2, 3], [3, 2], [5, 4], [2, 1], [-3, 2], [-2, 1], [4, 5], [-1, 3]]);
const c = this.randNonZero(-5, 5);
const qs = this.frac(qq[0], qq[1]);
const qv = qq[0] / qq[1];
const k = this.randInt(0, 4) ? this.randNonZero(-6, 6) : 0;
const plus = k ? ` et $u_n = ${k} ${c < 0 ? '-' : '+'} ${Math.abs(c) === 1 ? '' : Math.abs(c)}q^n$` : '';
let ans; let why;
if (Math.abs(qv) < 1) { ans = E(k); why = `$|q| = ${this.frac(Math.abs(qq[0]), qq[1])} < 1$ donc $q^n \\to 0$${plus} et $u_n \\to ${k}$`; }
else if (qv > 1) { ans = c > 0 ? INF : MINF; why = `$q = ${qs} > 1$ donc $q^n \\to +\\infty$ ; comme $${c} ${c > 0 ? '>' : '<'} 0$, $u_n \\to ${c > 0 ? '+' : '-'}\\infty$`; }
else { ans = NOLIM; why = `$q = ${qs} \\le -1$ : les termes $q^n$ changent de signe et $|q^n|$ ne tend pas vers $0$, donc $(u_n)$ n'a pas de limite`; }
const co = Math.abs(c) === 1 ? '' : Math.abs(c);
const puissances = 'Écris les premières puissances $q$, $q^2$, $q^3$ : quel est leur signe, et grandissent-elles ? Tiens compte aussi du facteur placé devant.';
const fautes = [
{ a: E(k + c), m: 'C\'est la valeur de $u_0$. Que devient $q^n$ quand $n$ devient très grand ?' },
{ a: E(k), m: 'Cela suppose que $q^n$ tend vers $0$. Compare $|q|$ avec $1$.' },
...(k ? [{ a: E(0), m: 'Relis l\'expression de $u_n$ : vers quoi tend $q^n$, et que devient alors chacun des deux termes ?' }] : []),
{ a: INF, m: puissances }, { a: MINF, m: puissances },
{ a: NOLIM, m: 'Cela n\'arrive que si $q \\le -1$. Compare $q$ avec $-1$ et avec $1$.' }
].filter((f) => f.a !== ans);
return Object.assign(this.makeMcq(
'L1-SUI', 1, "Limite d'une suite géométrique",
"Utiliser le comportement de $q^n$ selon la valeur de $q$",
`Soit la suite définie pour tout $n \\in \\mathbb{N}$ par $u_n = ${k ? `${k} ${c < 0 ? '-' : '+'} ` : c < 0 ? '-' : ''}${co}\\left(${qs}\\right)^n$. Quelle est sa limite $\\ell$ ?`,
ans,
k ? [E(k), INF, MINF, NOLIM, E(k + c), E(0)] : [E(0), INF, MINF, NOLIM, E(c)],
`${k ? 'Cherche d\'abord la limite de $q^n$. ' : ''}Distingue les cas $|q| < 1$, $q > 1$ et $q \\le -1$.`,
"Le signe du facteur constant compte lorsque $q > 1$.",
`On a ${why}.`
), { fautes });
}
if (tier === 2) {
const fam = this.randChoice(['eps1', 'eps2', 'conj']);
if (fam === 'eps1') {
const L = this.randInt(-5, 5);
const b = this.randInt(1, 9);
const k = this.randInt(1, 3);
const N = b * 10 ** k + 1;
const eps = this.dec(10 ** -k);
const un = `${L === 0 ? '' : L + ' + '}\\frac{${b}}{n}`;
return this.makeMcq(
'L1-SUI', 2, "Définition $\\varepsilon$-$N$ de la limite",
"Déterminer un rang explicite à partir duquel $|u_n - \\ell| < \\varepsilon$",
`Soit $u_n = ${un}$ pour $n \\ge 1$, qui converge vers $\\ell = ${L}$. Pour $\\varepsilon = ${eps}$, quel est le plus petit entier $N$ tel que pour tout $n \\ge N$, $|u_n - \\ell| < \\varepsilon$ ?`,
`$N = ${N}$`,
[
[`$N = ${N - 1}$`, `Calcule $\\frac{${b}}{n}$ pour ce rang : tu trouves exactement $\\varepsilon$. L'inégalité demandée est-elle large ou stricte ?`],
[`$N = ${N + 1}$`, "Ce rang convient, mais on demande le plus petit. Teste des entiers plus petits."],
[`$N = ${10 ** k}$`, `C'est la solution de $\\frac{1}{n} = \\varepsilon$. Ici, l'écart à la limite est $\\frac{${b}}{n}$.`],
[`$N = ${b * 10 ** (k + 1)}$`, "Ce rang convient, mais il est beaucoup trop grand. Recompte les zéros de $\\frac{1}{\\varepsilon}$."]
],
`$|u_n - \\ell| = \\frac{${b}}{n}$ : résous l'inégalité $\\frac{${b}}{n} < ${eps}$.`,
"Attention à l'inégalité stricte : le cas d'égalité est exclu.",
`$|u_n ${L >= 0 ? '- ' + L : '+ ' + (-L)}| = \\frac{${b}}{n} < ${eps} \\iff n > \\frac{${b}}{${eps}} = ${N - 1}$. Le plus petit entier convenable est donc $N = ${N}$ (pour $n = ${N - 1}$ on a égalité, ce qui ne convient pas).`
);
}
if (fam === 'eps2') {
const a = this.randInt(1, 6);
let b = this.randInt(-6, 9);
if (b === a) b = a + 3;
const m = this.randChoice([10, 100, 1000, 20, 50]);
const K = Math.abs(b - a) * m;
return this.makeMcq(
'L1-SUI', 2, "Rang explicite de convergence",
"Majorer $|u_n - \\ell|$ et en déduire un rang",
`Soit $u_n = \\dfrac{${this.poly([[a, 'n'], [b, '']])}}{n + 1}$ pour $n \\in \\mathbb{N}$. Elle converge vers $\\ell = ${a}$. Quel est le plus petit entier $N$ tel que pour tout $n \\ge N$, $|u_n - \\ell| < \\frac{1}{${m}}$ ?`,
`$N = ${K}$`,
[
[`$N = ${K + 1}$`, "Ce rang convient, mais ce n'est pas le plus petit. L'inégalité obtenue porte sur $n + 1$, pas sur $n$."],
[`$N = ${K - 1}$`, `Pour ce rang, l'écart à la limite est exactement $\\frac{1}{${m}}$. L'inégalité demandée est-elle large ou stricte ?`],
[`$N = ${m}$`, `Cela suppose que l'écart à la limite est de la forme $\\frac{1}{n}$ ou $\\frac{1}{n + 1}$. Réduis $u_n - ${a}$ au même dénominateur.`],
[`$N = ${Math.abs(b) * m}$`, `Le terme constant du numérateur change quand on calcule $u_n - ${a}$. Réduis au même dénominateur.`]
],
`Écris $u_n - ${a}$ sous la forme d'une seule fraction.`,
`$u_n - ${a} = \\frac{${b - a}}{n + 1}$.`,
`$|u_n - ${a}| = \\frac{${Math.abs(b - a)}}{n + 1} < \\frac{1}{${m}} \\iff n + 1 > ${K} \\iff n \\ge ${K}$. Donc $N = ${K}$.`
);
}
const a = this.randNonZero(-8, 8);
const c = this.randInt(0, 9);
const inside = this.poly([[1, 'n^2'], [a, 'n'], [c, '']]);
return this.makeMcq(
'L1-SUI', 2, "Forme indéterminée et quantité conjuguée",
"Lever une indétermination $\\infty - \\infty$ par la quantité conjuguée",
`Déterminer la limite $\\ell$ de $u_n = \\sqrt{${inside}} - n$.`,
E(this.frac(a, 2)),
[E(0), INF, E(a), E(this.frac(a + c, 2)), E(this.frac(c, 2)), E(this.frac(-a, 2))],
"Multiplie et divise par la quantité conjuguée $\\sqrt{\\dots} + n$.",
`On obtient $u_n = \\dfrac{${this.poly([[a, 'n'], [c, '']])}}{\\sqrt{${inside}} + n}$.`,
`$u_n = \\dfrac{(${inside}) - n^2}{\\sqrt{${inside}} + n} = \\dfrac{${this.poly([[a, 'n'], [c, '']])}}{n\\left(\\sqrt{1 ${a > 0 ? '+' : '-'} \\frac{${Math.abs(a)}}{n}${c ? ' + \\frac{' + c + '}{n^2}' : ''}} + 1\\right)} \\to ${this.frac(a, 2)}$.`
);
}
if (tier === 3) {
const fam = this.randChoice(['arith_geo', 'arith_geo', 'sqrt']);
if (fam === 'arith_geo') {
const aq = this.randChoice([[1, 2], [1, 3], [2, 3], [-1, 2], [3, 4], [-1, 3], [1, 4], [-2, 3]]);
const b = this.randNonZero(-9, 9);
const u0 = this.randInt(-5, 5);
const a = R.Q(aq[0], aq[1]);
const L = R.mul(R.Q(b), R.Q(aq[1], aq[1] - aq[0]));
const as = R.s(a);
const rec = `${this.coefStr(as, 'u_n')} ${b > 0 ? '+' : '-'} ${Math.abs(b)}`;
return this.makeMcq(
'L1-SUI', 3, "Suite arithmético-géométrique",
"Déterminer le point fixe et étudier la convergence",
`Soit $(u_n)$ définie par $u_0 = ${u0}$ et $u_{n+1} = ${rec}$. Vers quelle limite $\\ell$ converge-t-elle ?`,
E(R.s(L)),
[
[E(b), "Cela revient à oublier le terme en $u_n$. Si $u_n$ tend vers $\\ell$, vers quoi tend $u_{n+1}$ ?"],
[E(R.s(R.mul(R.Q(b), R.Q(aq[1], aq[1] + aq[0])))), `Reprends l'équation du point fixe : en faisant passer $${as}\\ell$ dans l'autre membre, as-tu changé son signe ?`],
[E(u0), "C'est le premier terme $u_0$. Une limite doit vérifier la relation de récurrence : remplace $u_n$ et $u_{n+1}$ par $\\ell$."],
[E(R.s(R.neg(L))), "Remplace $u_n$ par cette valeur dans la relation : $u_{n+1}$ garde-t-il la même valeur ? Vérifie les signes."],
[E(0), "Remplace $u_n$ par $0$ dans la relation : obtiens-tu $u_{n+1} = 0$ ? La limite doit être un point fixe."]
],
"Cherche le réel $\\ell$ tel que $\\ell = a\\ell + b$ (point fixe).",
"Montre que $v_n = u_n - \\ell$ est géométrique de raison $a$ avec $|a| < 1$.",
`Le point fixe vérifie $\\ell = ${as}\\ell ${b > 0 ? '+' : '-'} ${Math.abs(b)}$, soit $\\ell = ${R.s(L)}$. Alors $v_n = u_n - \\ell$ vérifie $v_{n+1} = ${as} v_n$ : elle est géométrique de raison $${as}$, avec $|${as}| < 1$, donc $v_n \\to 0$ et $u_n \\to ${R.s(L)}$ (quel que soit $u_0$).`
);
}
const m = this.randInt(2, 7);
const a = m * m - m;
return this.makeMcq(
'L1-SUI', 3, "Suite récurrente $u_{n+1} = f(u_n)$",
"Utiliser monotonie, majoration et point fixe",
`Soit $u_0 = 0$ et $u_{n+1} = \\sqrt{${a} + u_n}$. On admet que $(u_n)$ est croissante et majorée. Quelle est sa limite $\\ell$ ?`,
E(m),
[E(`\\sqrt{${a}}`), E(m - 1), E(m + 1), E(a)],
"La limite $\\ell$ est un point fixe de $f : x \\mapsto \\sqrt{" + a + " + x}$ (continuité de $f$).",
`Résous $\\ell^2 - \\ell - ${a} = 0$ avec $\\ell \\ge 0$.`,
`Par le théorème de la limite monotone, $(u_n)$ converge vers $\\ell \\ge 0$ et, $f$ étant continue, $\\ell = \\sqrt{${a} + \\ell}$, soit $\\ell^2 - \\ell - ${a} = 0 \\iff (\\ell - ${m})(\\ell + ${m - 1}) = 0$. Comme $\\ell \\ge 0$, $\\ell = ${m}$.`
);
}
const fam = this.randChoice(['cos', 'alt', 'alt']);
if (fam === 'cos') {
const p = this.randChoice([2, 3, 4, 6]);
const sets = {
2: ['-1, 1', '1'],
3: ['-\\frac{1}{2}, 1', '-1, 1'],
4: ['-1, 0, 1', '0, 1'],
6: ['-1, -\\frac{1}{2}, \\frac{1}{2}, 1', '-\\frac{1}{2}, \\frac{1}{2}']
};
const ans = `$\\{${sets[p][0]}\\}$`;
const arg = { 2: 'n\\pi', 3: '\\frac{2n\\pi}{3}', 4: '\\frac{n\\pi}{2}', 6: '\\frac{n\\pi}{3}' }[p];
const vals = { 2: ['1', '-1'], 3: ['1', '-\\frac{1}{2}', '-\\frac{1}{2}'], 4: ['1', '0', '-1', '0'], 6: ['1', '\\frac{1}{2}', '-\\frac{1}{2}', '-1', '-\\frac{1}{2}', '\\frac{1}{2}'] }[p];
const rs = vals.map((_, r) => r).join(', ');
const table = vals.map((v, r) => `$u_{${p}n${r ? ` + ${r}` : ''}} = ${v}$`).join(', ');
const dis = [
[`$\\{${sets[p][1]}\\}$`, { 2: "C'est la limite de la sous-suite des indices pairs. Que font les termes d'indice impair ?", 3: "Calcule $u_0$, $u_1$ et $u_2$ : la suite prend-elle la valeur $-1$ ?" }[p]
|| `Calcule les ${p === 4 ? 'quatre' : 'six'} premiers termes : au moins une valeur, prise une infinité de fois, a été oubliée.`],
['$[-1 ; 1]$', "C'est l'ensemble des valeurs de la fonction cosinus. Cette suite périodique prend-elle toutes ces valeurs ?"],
['$\\{0\\}$', "Calcule les premiers termes de la suite : quelles valeurs reviennent une infinité de fois ?"],
["$\\emptyset$ (la suite n'a pas de limite)", "Une suite sans limite peut avoir des valeurs d'adhérence : ce sont les limites de ses sous-suites. Cette suite est bornée : que dit le théorème de Bolzano-Weierstrass ?"]
];
if (p !== 2) dis.push(['$\\{1\\}$', `C'est la valeur des termes dont l'indice est un multiple de $${p}$. Étudie aussi les autres sous-suites.`]);
return this.makeMcq(
'L1-SUI', 4, "Valeurs d'adhérence d'une suite périodique",
"Déterminer l'ensemble des valeurs d'adhérence à l'aide de sous-suites",
`Quel est l'ensemble des valeurs d'adhérence de la suite $u_n = \\cos\\left(${arg}\\right)$ ?`,
ans,
dis,
`La suite est périodique de période ${p} : étudie les sous-suites $(u_{${p}n + r})$ pour $r \\in \\{${rs}\\}$.`,
"Chaque sous-suite $(u_{" + p + "n + r})$ est constante ; ses valeurs sont exactement les valeurs d'adhérence.",
`Pour $r \\in \\{${rs}\\}$, la sous-suite $(u_{${p}n + r})$ est constante : ${table}. Les valeurs d'adhérence sont donc exactement les valeurs prises : ${ans}. La suite, bornée, n'a pas de limite mais possède des sous-suites convergentes (Bolzano-Weierstrass).`
);
}
const a = this.randInt(1, 6);
const c = this.randInt(1, 4);
let b;
do { b = this.randNonZero(-5, 5); } while (Math.abs(b) === a * c);
const which = this.randChoice(['sup', 'inf', 'adh']);
const num = this.poly([[a, 'n'], [b, '']]);
const stmtBase = `Soit $u_n = (-1)^n \\dfrac{${num}}{n + ${c}}$.`;
if (which === 'adh') {
return this.makeMcq(
'L1-SUI', 4, "Sous-suites paires et impaires",
"Utiliser les sous-suites $(u_{2n})$ et $(u_{2n+1})$",
`${stmtBase} Quel est l'ensemble de ses valeurs d'adhérence ?`,
`$\\{-${a}, ${a}\\}$`,
[
[`$\\{${a}\\}$`, "C'est la limite des termes d'indice pair. Que devient $(u_{2n+1})$ ?"],
['$\\{0\\}$', "Le facteur $(-1)^n$ ne fait pas tendre la suite vers $0$. Quelle est la limite de $|u_n|$ ?"],
[`$[-${a} ; ${a}]$`, "Une valeur d'adhérence est la limite d'une sous-suite. Les termes s'approchent-ils vraiment de tous les réels de cet intervalle ?"],
[`$\\{${this.frac(-b, c)}, ${this.frac(b, c)}\\}$`, "Tu as gardé le quotient des termes constants. Quels termes l'emportent quand $n$ devient très grand ?"]
],
"Étudie séparément $(u_{2n})$ et $(u_{2n+1})$.",
`$\\frac{${num}}{n + ${c}} \\to ${a}$.`,
`$u_{2n} \\to ${a}$ et $u_{2n+1} \\to -${a}$. Toute sous-suite convergente a une infinité d'indices pairs ou impairs, donc les valeurs d'adhérence sont exactement $-${a}$ et $${a}$ : la suite diverge.`
);
}
const isSup = which === 'sup';
return this.makeMcq(
'L1-SUI', 4, isSup ? 'Limite supérieure d\'une suite' : 'Limite inférieure d\'une suite',
"Calculer $\\limsup$ et $\\liminf$ à partir des sous-suites",
`${stmtBase} Que vaut $${isSup ? '\\limsup' : '\\liminf'}\\limits_{n \\to +\\infty} u_n$ ?`,
`$${isSup ? a : -a}$`,
[`$${isSup ? -a : a}$`, '$0$', `$${isSup ? '+' : '-'}\\infty$`, `$${this.frac(b, c)}$`],
isSup
? "La limite supérieure d'une suite bornée est sa plus grande valeur d'adhérence."
: "La limite inférieure d'une suite bornée est sa plus petite valeur d'adhérence.",
"Les valeurs d'adhérence sont les limites de $(u_{2n})$ et $(u_{2n+1})$.",
`$u_{2n} \\to ${a}$ et $u_{2n+1} \\to -${a}$ : l'ensemble des valeurs d'adhérence est $\\{-${a}, ${a}\\}$, donc $${isSup ? '\\limsup' : '\\liminf'} u_n = ${isSup ? a : -a}$.`
);
},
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
gen_capes_09(t) {
if (this._cp_static()) return null;
const C = 'capes-09';
if (t === 1 && this.randInt(0, 1)) {
const len = this.randInt(2, 3);
const P10 = 10 ** len;
let bn; let block;
do { bn = this.randInt(1, P10 - 2); block = String(bn).padStart(len, '0'); } while (new Set(block).size === 1);
return this.makeExact(C, 1, 'Écriture décimale périodique et série géométrique',
'Sommer une série géométrique pour obtenir une fraction',
`Écrire $x = 0{,}\\overline{${block}}$ (bloc de chiffres répété indéfiniment) sous la forme d'une fraction irréductible.`,
this._cp_q(bn, P10 - 1),
`$x = \\sum_{k \\ge 1} \\frac{${bn}}{10^{${len}k}}$ : c'est une série géométrique.`,
`Sa raison est $\\frac{1}{${P10}}$ et son premier terme $${this.frac(bn, P10)}$.`,
`$x = ${this.frac(bn, P10)} \\times \\frac{1}{1 - \\frac{1}{${P10}}} = ${this.frac(bn, P10 - 1)}$.`,
{ instruction: 'Saisir une fraction irréductible, par exemple 7/33.' });
}
if (t === 1) {
const q = this.randInt(2, 9); let p = this.randNonZero(-q + 1, q - 1);
while (this.gcd(p, q) !== 1) p = this.randNonZero(-q + 1, q - 1);
const c = this.randNonZero(-5, 5); const n0 = this.randInt(0, 2);
const num = c * p ** n0 * q; const den = q ** n0 * (q - p);
return this.makeExact(C, 1, 'Somme d\'une série géométrique',
'Calculer la somme d\'une série géométrique convergente',
`Calculer $\\displaystyle \\sum_{n=${n0}}^{+\\infty} ${c === 1 ? '' : c === -1 ? '-' : c}\\left(${this.frac(p, q)}\\right)^n$.`,
this._cp_q(num, den),
`La raison $${this.frac(p, q)}$ est de valeur absolue $< 1$ : la série converge.`,
'$\\sum_{n \\ge n_0} x^n = \\frac{x^{n_0}}{1 - x}$.',
`$\\sum_{n \\ge ${n0}} x^n = \\frac{${this.pow('x', n0)}}{1 - x}$ avec $x = ${this.frac(p, q)}$ : la somme vaut $${this.paren(c)} \\times \\frac{${this.frac(p ** n0, q ** n0)}}{${this.frac(q - p, q)}} = ${this.frac(num, den)}$.`);
}
if (t === 2 && this.randInt(0, 1)) {
const k2 = this.randInt(1, 7);
const p2 = this.randInt(1, 5);
const q2 = this.randInt(1, 5);
return this.makeExact(C, 2, 'Seuil de convergence d\'une série à termes positifs',
'Déterminer la nature d\'une série par équivalent et comparaison aux séries de Riemann',
`Déterminer le plus petit entier naturel $\\alpha$ pour lequel la série de terme général $u_n = \\frac{${this.pow('n', k2)} + ${p2}}{n^{\\alpha} + ${q2}}$, $n \\ge 1$, converge.`,
String(k2 + 2),
'Les termes sont positifs : cherche un équivalent de $u_n$ quand $n \\to +\\infty$, en traitant à part le cas $\\alpha = 0$.',
`Pour $\\alpha > 0$, $u_n$ est équivalent à $n^{${k2} - \\alpha}$ ; compare aux séries de Riemann.`,
`Pour $\\alpha = 0$, $u_n = \\frac{${this.pow('n', k2)} + ${p2}}{${1 + q2}} \\to +\\infty$ et la série diverge. Pour $\\alpha > 0$, $u_n > 0$ est équivalent à $\\frac{1}{n^{\\alpha - ${k2}}}$ : la série converge si et seulement si $\\alpha - ${k2} > 1$, soit $\\alpha > ${k2 + 1}$. Le plus petit entier convenable est $${k2 + 2}$.`,
{ instruction: 'Saisir un nombre entier.' });
}
if (t === 2) {
const k = this.randInt(1, 8); const c = this.randInt(1, 15); const n0 = 1;
let hn = 0; let hd = 1;
for (let j = n0; j < n0 + k; j++) { hn = hn * j + hd; hd *= j; const g = this.gcd(hn, hd); hn /= g; hd /= g; }
const hs = n0 === 1 ? `\\sum_{n=1}^{${k}} \\frac{1}{n}` : `\\sum_{n=${n0}}^{${n0 + k - 1}} \\frac{1}{n}`;
return this.makeExact(C, 2, 'Série télescopique',
'Calculer la somme d\'une série par télescopage',
`Calculer $\\displaystyle \\sum_{n=${n0}}^{+\\infty} \\frac{${c}}{n(n + ${k})}$.`,
this._cp_q(c * hn, k * hd),
`Décompose en éléments simples : $\\frac{1}{n(n + ${k})} = ${k === 1 ? '' : this.frac(1, k)}\\left(\\frac{1}{n} - \\frac{1}{n + ${k}}\\right)$.`,
k === 1 ? `Dans la somme partielle, seul le premier terme $\\frac{1}{n}$ (pour $n = ${n0}$) subsiste.` : `Dans la somme partielle, seuls les $${k}$ premiers termes $\\frac{1}{n}$ (de $n = ${n0}$ à $n = ${n0 + k - 1}$) subsistent.`,
`$\\sum_{n=${n0}}^{N} \\left(\\frac{1}{n} - \\frac{1}{n + ${k}}\\right) = ${hs} - \\sum_{n=N+1}^{N+${k}} \\frac{1}{n} \\to ${this.frac(hn, hd)}$. D'où la somme $${this.frac(c, k)} \\times ${this.frac(hn, hd)} = ${this.frac(c * hn, k * hd)}$.`);
}
if (t === 3 && this.randInt(0, 1)) {
let m1; let m2;
do { m1 = this.randInt(2, 9); m2 = this.randInt(2, 9); } while (m1 === m2);
const s1 = this.randChoice([1, -1]);
const s2 = this.randChoice([1, -1]);
const u = this.frac(s1, m1);
const v = this.frac(s2, m2);
const num = m1 * m2;
const den = (m1 - s1) * (m2 - s2);
return this.makeExact(C, 3, 'Produit de Cauchy de deux séries géométriques',
'Reconnaître et sommer un produit de Cauchy de séries absolument convergentes',
`Pour $n \\in \\mathbb{N}$, on pose $c_n = \\sum_{k=0}^{n} a^k b^{n-k}$ avec $a = ${u}$ et $b = ${v}$. Calculer $\\sum_{n=0}^{+\\infty} c_n$.`,
this._cp_q(num, den),
'$(c_n)$ est le produit de Cauchy des séries $\\sum a^n$ et $\\sum b^n$, qui convergent absolument car $|a| < 1$ et $|b| < 1$.',
`On a $\\sum_{n \\ge 0} a^n = ${this.frac(m1, m1 - s1)}$.`,
`Les deux séries géométriques convergent absolument, donc leur produit de Cauchy converge et sa somme est le produit des sommes : $\\sum_{n \\ge 0} c_n = \\frac{1}{1 - a} \\times \\frac{1}{1 - b} = ${this.frac(m1, m1 - s1)} \\times ${this.frac(m2, m2 - s2)} = ${this.frac(num, den)}$.`);
}
if (t === 3) {
const p = this.randChoice([1, 2, 3]);
const k = this.randChoice(p === 1 ? [2, 3] : p === 2 ? [2, 3, 4] : [3, 4, 6]);
const c = this.randInt(1, 5);
const a = this.randChoice([1, 2, 5]);
const target = (c * 10 ** k) / a;
let N = 0;
while ((N + 1) ** p < target) N++;
const np = p === 1 ? 'n' : `n^{${p}}`;
const Np = p === 1 ? '(N+1)' : `(N+1)^{${p}}`;
const eps = a === 1 ? `10^{-${k}}` : `${a} \\times 10^{-${k}}`;
const term = `\\frac{${c === 1 ? '' : c}(-1)^{n+1}}{${np}}`;
return this.makeExact(C, 3, 'Reste d\'une série alternée',
'Majorer le reste d\'une série alternée (critère spécial)',
`On approche $S = \\sum_{n=1}^{+\\infty} ${term}$ par $S_N = \\sum_{n=1}^{N} ${term}$. Quel est le plus petit entier $N$ pour lequel la majoration du critère spécial des séries alternées garantit $|S - S_N| \\le ${eps}$ ?`,
String(N),
'Le critère spécial majore le reste par la valeur absolue du premier terme négligé.',
`Il faut $\\frac{${c}}{${Np}} \\le ${eps}$.`,
`La suite $\\left(\\frac{${c}}{${np}}\\right)$ décroît vers $0$, donc $|S - S_N| \\le \\frac{${c}}{${Np}}$. La condition équivaut à $${Np} \\ge ${target}$, d'où $N + 1 \\ge ${N + 1}$ (car $${p === 1 ? N : `${N}^{${p}}`} < ${target} \\le ${p === 1 ? N + 1 : `${N + 1}^{${p}}`}$), soit $N = ${N}$.`,
{ instruction: 'Saisir un nombre entier.' });
}
if (this.randInt(0, 1)) {
const m4 = this.randInt(2, 9);
const co4 = this.randInt(1, 5);
const weighted = this.randInt(0, 1) === 1;
const nu = weighted ? co4 * m4 * m4 : co4 * m4;
const de = weighted ? (m4 - 1) ** 3 : (m4 - 1) ** 2;
const top = weighted ? (co4 === 1 ? 'p' : `${co4}p`) : `${co4}`;
return this.makeExact(C, 4, 'Somme double et famille sommable',
'Sommer une famille positive par paquets',
`Calculer la somme de la famille positive $\\left(\\frac{${top}}{${m4}^q}\\right)$ indexée par les couples d'entiers $(p, q)$ vérifiant $1 \\le p \\le q$.`,
this._cp_q(nu, de),
'La famille étant à termes positifs, on peut sommer par paquets dans l\'ordre de son choix : somme d\'abord en $p$, à $q$ fixé.',
weighted ? 'À $q$ fixé, $\\sum_{p=1}^{q} p = \\frac{q(q+1)}{2}$.' : 'À $q$ fixé, le terme ne dépend pas de $p$ et il y a $q$ valeurs de $p$.',
weighted
? `En sommant à $q$ fixé, la somme vaut $${co4 === 1 ? '' : `${co4}`}\\sum_{q \\ge 1} \\frac{q(q+1)}{2}x^q$ avec $x = ${this.frac(1, m4)}$. En dérivant deux fois la série géométrique, $\\sum_{q \\ge 1} \\frac{q(q+1)}{2}x^q = \\frac{x}{(1-x)^3}$, d'où la somme $${this.frac(nu, de)}$.`
: `En sommant à $q$ fixé, la somme vaut $${co4 === 1 ? '' : `${co4}`}\\sum_{q \\ge 1} q\\,x^q$ avec $x = ${this.frac(1, m4)}$. Or $\\sum_{q \\ge 1} q\\,x^q = \\frac{x}{(1-x)^2}$, d'où la somme $${this.frac(nu, de)}$.`);
}
const m = this.randInt(2, 6); const sq = this.randInt(0, 1) === 1; const c4 = this.randInt(1, 5);
const num = c4 * (sq ? m * (m + 1) : m); const den = sq ? (m - 1) ** 3 : (m - 1) ** 2;
return this.makeExact(C, 4, 'Séries dérivées de la série géométrique',
'Dériver terme à terme une série entière dans son disque de convergence',
`Calculer $\\displaystyle \\sum_{n=1}^{+\\infty} \\frac{${c4 === 1 ? '' : c4}n${sq ? '^2' : ''}}{${m}^n}$.`,
this._cp_q(num, den),
'$\\sum_{n \\ge 0} x^n = \\frac{1}{1 - x}$ pour $|x| < 1$ ; dérive puis multiplie par $x$.',
sq ? '$\\sum n^2x^n = \\frac{x(1 + x)}{(1 - x)^3}$.' : '$\\sum nx^n = \\frac{x}{(1 - x)^2}$.',
`Dans le disque de convergence, $\\sum_{n\\ge1} nx^n = \\frac{x}{(1-x)^2}$${sq ? ' et, en dérivant de nouveau, $\\sum_{n\\ge1} n^2x^n = \\frac{x(1+x)}{(1-x)^3}$' : ''}. Avec $x = ${this.frac(1, m)}$ et le facteur $${c4}$ : $${this.frac(num, den)}$.`);
},
_L1SUI_psa(tier) {
return { 1: { p: 0.34, f: [this._PSA_suiEnc] }, 3: { p: 0.34, f: [this._PSA_suiRec2] } }[tier] || null;
},
_PSA_suiEnc() {
const a = this.randNonZero(-6, 6), c = this.randInt(1, 5), b = this.randInt(1, 5), d = this.randInt(1, 6);
const osc = this.randChoice(['\\cos n', '\\sin n', '(-1)^n', '\\cos(n^2)']);
const s = Math.random() < 0.5 ? '+' : '-';
const den = `${this.coefStr(c, 'n')} + ${d}`;
return this.makeExact('L1-SUI', 1, 'Théorème d\'encadrement', 'Utiliser le théorème des gendarmes',
`Soit $(u_n)_{n \\geq 1}$ la suite définie par $u_n = \\dfrac{${this.coefStr(a, 'n')} ${s} ${this.coefStr(b, osc)}}{${den}}$.\n**Déterminer la limite de $(u_n)$.**`,
this._L1in([a, c]),
`Encadre le terme oscillant : $-${b} \\leq ${this.coefStr(b, osc)} \\leq ${b}$, puis encadre $u_n$ par deux suites ayant la même limite.`,
`Comme $${den} > 0$, tu obtiens $\\dfrac{${this.coefStr(a, 'n')} - ${b}}{${den}} \\leq u_n \\leq \\dfrac{${this.coefStr(a, 'n')} + ${b}}{${den}}$ pour tout $n \\geq 1$.`,
`Les deux suites qui encadrent $u_n$ tendent vers $${this.frac(a, c)}$ (quotient des termes de plus haut degré). Par le théorème d'encadrement, $\\lim u_n = ${this.frac(a, c)}$.`,
{ instruction: 'Saisir la limite, sous forme de fraction irréductible si besoin.' });
},
_PSA_suiRec2() {
const roots = [-3, -2, -1, 1, 2, 3, 4];
let r1, r2;
do { r1 = this.randChoice(roots); r2 = this.randChoice(roots); } while (r1 >= r2);
const la = this.randNonZero(-3, 3), mu = this.randNonZero(-3, 3);
const S = r1 + r2, P = r1 * r2, u0 = la + mu, u1 = la * r1 + mu * r2;
return this.makeExact('L1-SUI', 3, 'Suite récurrente linéaire d\'ordre 2', 'Expliciter une suite récurrente linéaire d\'ordre 2',
`Soit $(u_n)$ la suite définie par $u_0 = ${u0}$, $u_1 = ${u1}$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+2} = ${this.poly([[S, 'u_{n+1}'], [-P, 'u_n']])}$. On note $r_1 < r_2$ les racines de son équation caractéristique ; il existe deux réels $\\lambda$ et $\\mu$ tels que $u_n = \\lambda r_1^n + \\mu r_2^n$ pour tout $n$.\n**Déterminer $(\\lambda ; \\mu)$.**`,
`(${la};${mu})`,
'Écris l\'équation caractéristique $r^2 = ar + b$ associée à $u_{n+2} = a u_{n+1} + b u_n$, trouve ses racines, puis utilise $u_0$ et $u_1$.',
`L'équation caractéristique $${this.poly([[1, 'r^2'], [-S, 'r'], [P, '']])} = 0$ a pour racines $r_1 = ${r1}$ et $r_2 = ${r2}$. Écris alors les conditions données par $u_0$ et $u_1$.`,
`Avec $r_1 = ${r1}$ et $r_2 = ${r2}$ : $\\lambda + \\mu = ${u0}$ et $${this.poly([[r1, '\\lambda'], [r2, '\\mu']])} = ${u1}$. La résolution donne $\\lambda = ${la}$ et $\\mu = ${mu}$, d'où $u_n = ${la < 0 ? '-' : ''}${Math.abs(la) === 1 ? '' : `${Math.abs(la)} \\times `}${this.paren(r1)}^n ${mu < 0 ? '-' : '+'} ${Math.abs(mu) === 1 ? '' : `${Math.abs(mu)} \\times `}${this.paren(r2)}^n$.`,
{ instruction: 'Saisir le couple (λ;μ), par exemple (2;-1).' });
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
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_xa(ex, ...args) {
const q = this.makeMcq(...args);
if (ex === 'keep') q.keepMcq = true;
else if (ex) {
const v = this.numValue(`$${String(ex[0]).replace(/^(-?\d+)\/(\d+)$/, '\\frac{$1}{$2}').replace(',', '{,}')}$`);
const clash = v !== null && (q.options || []).some((o) => {
if (o === q.answer) return false;
const r = window.MathsGenUtils.texToInput(o);
const ov = r ? this.numValue(`$${r.input.replace(/^(-?\d+)\/(\d+)$/, '\\frac{$1}{$2}').replace(',', '{,}')}$`) : null;
return ov !== null && Math.abs(ov - v) < 1e-4;
});
if (!clash || ex[3]) {
q.exactAnswer = ex[0];
if (ex[1]) q.exactInstruction = ex[1];
if (ex[2] && ex[2].length) q.acceptedAnswers = ex[2];
if (ex[3]) q.exactAnswerType = ex[3];
}
}
return q;
},
_TA_lim(q, lhs) {
const w = (o) => (/^\$[^$]*\$$/.test(o) ? `$${lhs} = ${o.slice(1, -1).replace(/\\frac/g, '\\dfrac')}$` : o);
const opts = q.options.map(w);
q.options = opts;
q.choices = opts;
q.answer = w(q.answer);
q.correctIndex = opts.indexOf(q.answer);
return q;
},
gen_TA2(tier) {
const xq = this._lyX('TA2', tier, [4, 2, 3, 2][tier - 1]); if (xq) return xq;
return this._TA_lim(this._TA2(tier), '\\lim u_n');
},
_TA2(tier) {
const T = 'TA2';
const PI = '$+\\infty$';
const MI = '$-\\infty$';
const inf = (s) => (s > 0 ? PI : MI);
if (tier === 1) {
const f = this.randInt(1, 4);
if (f === 4) {
const FI = 'Forme indéterminée : on ne peut pas conclure';
const kind = this.randInt(1, 4);
const A = this.randNonZero(-6, 6);
const B = kind === 3 ? Math.sign(A) * this.randInt(1, 9) : this.randNonZero(-9, 9);
const C = this.randInt(1, 5);
const x = this.randChoice(['n', 'n^2', '\\sqrt{n}']);
const small = `\\frac{${Math.abs(B)}}{${x}}`;
const head = `${A} ${B < 0 ? '-' : '+'} ${small}`;
const g = this.randChoice(['n', 'n^2', 'n^3', '\\sqrt{n}']);
const title = "Limite par opérations sur les limites";
const skill = 'Appliquer les règles de somme, de produit et de quotient';
const h1 = 'Cherche séparément la limite de chaque terme ou de chaque facteur, puis applique la règle d\'opération qui convient (tableaux du cours sur les opérations).';
if (kind === 1) {
const s = this.randChoice([1, -1]);
const expr = `${this.coefStr(s * C, g)} ${this.formatSign(A)} ${B < 0 ? '-' : '+'} ${small}`;
const sg = s > 0 ? '+' : '-';
return this.makeMcq(T, 1, title, skill,
`Déterminer la limite de la suite définie pour tout $n \\ge 1$ par $u_n = ${expr}$.`,
inf(s),
[inf(-s), `$${A}$`, '$0$', FI],
h1,
`$${this.coefStr(s * C, g)} \\to ${sg}\\infty$ et $${small} \\to 0$.`,
`$\\lim \\left(${this.coefStr(s * C, g)}\\right) = ${sg}\\infty$ et $\\lim ${small} = 0$ ; le terme $${A}$ est constant. Par somme d'une limite infinie et de limites finies, $\\lim u_n = ${sg}\\infty$.`
);
}
if (kind === 2) {
const s = this.randChoice([1, -1]);
const D = this.randInt(-9, 9);
const second = this.poly([[s * C, g], [D, '']]);
const sg = s > 0 ? '+' : '-';
const res = A * s > 0 ? '+' : '-';
return this.makeMcq(T, 1, title, skill,
`Déterminer la limite de la suite définie pour tout $n \\ge 1$ par $u_n = \\left(${head}\\right)\\left(${second}\\right)$.`,
inf(A * s),
[inf(-A * s), `$${A}$`, '$0$', FI],
h1,
`Le premier facteur tend vers $${A}$ (car $${small} \\to 0$) et le second vers $${sg}\\infty$.`,
`$\\lim \\left(${head}\\right) = ${A}$ par somme, et $\\lim \\left(${second}\\right) = ${sg}\\infty$. Par produit d'une limite finie non nulle (ici ${A > 0 ? 'positive' : 'négative'}) et d'une limite infinie, avec la règle des signes, $\\lim u_n = ${res}\\infty$.`
);
}
if (kind === 3) {
const K = this.randNonZero(-9, 9);
const lim = this.frac(K * Math.sign(A), Math.abs(A));
return this.makeMcq(T, 1, title, skill,
`Déterminer la limite de la suite définie pour tout $n \\ge 1$ par $u_n = \\frac{${K}}{${head}}$.`,
`$${lim}$`,
[`$${K}$`, '$0$', `$${this.frac(A * Math.sign(K), Math.abs(K))}$`, PI, FI],
h1,
`Le numérateur est constant égal à $${K}$ ; le dénominateur tend vers $${A}$ car $${small} \\to 0$.`,
`$\\lim \\left(${head}\\right) = ${A}$ par somme, et $${A} \\neq 0$. Par quotient de limites finies, $\\lim u_n = ${Math.abs(A) === 1 || lim === `\\frac{${K}}{${A}}` ? '' : A < 0 ? `${K} \\div (${A}) = ` : `\\frac{${K}}{${A}} = `}${lim}$.`
);
}
const D = this.randInt(1, 9);
const den = this.poly([[C, g], [D, '']]);
const E = Math.random() < 0.2 ? 0 : this.randNonZero(-9, 9);
const quo = `\\frac{${head}}{${den}}`;
return this._xa(Math.random() < 0.6 ? 'keep' : null, T, 1, title, skill,
`Déterminer la limite de la suite définie pour tout $n \\ge 1$ par $u_n = ${E ? `${E} + ` : ''}${quo}$.`,
`$${E}$`,
E ? ['$0$', `$${E + A}$`, `$${this.frac(E * C + A, C)}$`, PI, FI] : [`$${A}$`, `$${this.frac(A, C)}$`, PI, MI, FI],
h1,
`Le numérateur tend vers $${A}$ et le dénominateur vers $+\\infty$.`,
`$\\lim \\left(${head}\\right) = ${A}$ par somme, et $\\lim \\left(${den}\\right) = +\\infty$. Par quotient d'une limite finie par une limite infinie, $\\lim ${quo} = 0$. ${E ? `Par somme, $\\lim u_n = ${E}$.` : 'Donc $\\lim u_n = 0$.'}`
);
}
if (f === 1) {
const a = this.randNonZero(-6, 6);
const c = ((Math.abs(a) + this.randInt(0, 4)) % 6) + 1;
const b = this.randInt(-7, 7);
const d = this.randInt(1, 7);
const lim = this.frac(a, c);
return this.makeMcq(T, 1, "Limite d'un quotient de polynômes en $n$",
'Lever une indétermination en factorisant par le terme de plus haut degré',
`Déterminer la limite de la suite définie pour tout $n \\in \\mathbb{N}$ par $u_n = \\frac{${this.poly([[a, 'n'], [b, '']])}}{${this.poly([[c, 'n'], [d, '']])}}$.`,
`$${lim}$`,
[`$${this.frac(b, d)}$`, '$0$', inf(a), `$${this.frac(c, a)}$`, `$${a}$`],
'Factorise numérateur et dénominateur par $n$.',
`Pour $n \\ge 1$ : $u_n = \\frac{${a} ${this.formatSign(b)}/n}{${c} ${this.formatSign(d)}/n}$.`.replace(/ \+ 0\/n| - 0\/n/g, ''),
`Pour $n \\ge 1$, $u_n = \\frac{n(${this.poly([[a, ''], [`\\frac{${Math.abs(b)}}{n}`, '']]).replace('+ \\frac', b < 0 ? '- \\frac' : '+ \\frac')})}{n(${this.poly([[c, ''], [`\\frac{${d}}{n}`, '']])})}$. Les termes en $\\frac{1}{n}$ tendent vers $0$, donc $\\lim u_n = ${lim}$.`.replace(/ [+-] \\frac\{0\}\{n\}/, '')
);
}
if (f === 2) {
const Q = this.randChoice([['0{,}5', 0.5], ['0{,}2', 0.2], ['0{,}9', 0.9], ['-0{,}5', -0.5], ['\\frac{1}{3}', 1 / 3], ['\\frac{2}{3}', 2 / 3], ['-\\frac{3}{4}', -0.75], ['2', 2], ['3', 3], ['1{,}5', 1.5]]);
const k = this.randNonZero(-5, 5);
const L = this.randInt(-6, 6);
const head = (k === 1 ? '' : k === -1 ? '-' : `${k} \\times `) + `\\left(${Q[0]}\\right)^{n}`;
const expr = L === 0 ? head : `${head} ${this.formatSign(L)}`;
const conv = Math.abs(Q[1]) < 1;
const ans = conv ? `$${L}$` : inf(k);
return this.makeMcq(T, 1, "Limite d'une suite géométrique",
'Utiliser la limite de $q^n$ selon la valeur de $q$',
`Déterminer la limite de la suite définie pour tout $n \\in \\mathbb{N}$ par $u_n = ${expr}$.`,
ans,
['$0$', PI, MI, `$${L + k}$`, `$${k}$`, "La suite n'a pas de limite"].filter((x) => x !== ans),
'Si $-1 < q < 1$, $q^n \\to 0$ ; si $q > 1$, $q^n \\to +\\infty$.',
`Ici $q = ${Q[0]}$.`,
conv ? `Comme $-1 < ${Q[0]} < 1$, $\\left(${Q[0]}\\right)^{n} \\to 0$, donc $\\lim u_n = ${L}$.`
: `Comme $${Q[0]} > 1$, $\\left(${Q[0]}\\right)^{n} \\to +\\infty$ ; le coefficient $${k}$ étant ${k > 0 ? 'positif' : 'négatif'}, $\\lim u_n = ${k > 0 ? '+' : '-'}\\infty$.`
);
}
if (Math.random() < 0.6) {
const p = this.randInt(1, 3); const s = this.randInt(1, 6); const e = this.randInt(-9, 9);
const w = Math.random() < 0.6 ? -s : this.randNonZero(-9, 9);
const lin = p * (s + w); const cst = s * w + e;
const u = `(${this.poly([[p, 'n'], [s, '']])})(${this.poly([[p, 'n'], [w, '']])}) - ${this.coefStr(p * p, 'n^2')}${e ? ' ' + this.formatSign(e) : ''}`;
const red = this.poly([[lin, 'n'], [cst, '']]);
return this._xa('keep', T, 1, "Limite d'une suite polynomiale",
'Réduire une expression, puis utiliser le terme de plus haut degré',
`Déterminer la limite de la suite définie par $u_n = ${u}$.`,
lin ? inf(lin) : `$${cst}$`,
lin ? [inf(-lin), `$${cst}$`, lin === cst ? '$0$' : `$${lin}$`] : [PI, MI, `$${e}$`],
'Avant de chercher la limite, développe et réduis : quel est le terme de plus haut degré ?',
`Développe $(${this.poly([[p, 'n'], [s, '']])})(${this.poly([[p, 'n'], [w, '']])})$, puis regroupe les termes en $n^2$ et les termes en $n$.`,
`Le produit vaut $${this.poly([[p * p, 'n^2'], [lin, 'n'], [s * w, '']])}$. Les termes en $n^2$ se compensent : $u_n = ${red}$ pour tout $n$. ${lin ? `Le coefficient de $n$ est ${lin > 0 ? 'positif' : 'négatif'}, donc $\\lim u_n = ${lin > 0 ? '+' : '-'}\\infty$.` : `La suite est constante, donc $\\lim u_n = ${cst}$.`}`
);
}
const a = this.randNonZero(-5, 5);
const b = this.randInt(-9, 9);
const c = this.randInt(-9, 9);
const deg = this.randChoice([2, 3]);
const expr = this.poly([[a, `n^${deg}`], [b, 'n'], [c, '']]);
return this.makeMcq(T, 1, "Limite d'une suite polynomiale",
'Utiliser le terme de plus haut degré',
`Déterminer la limite de la suite définie par $u_n = ${expr}$.`,
inf(a),
[inf(-a), '$0$', `$${c}$`, `$${a}$`],
'Une suite polynomiale en $n$ a la limite de son terme de plus haut degré.',
`Factorise par $n^${deg}$.`,
`$u_n = n^${deg}\\left(${this.poly([[a, ''], [b ? (b < 0 ? '-' : '') + `\\frac{${Math.abs(b)}}{n^${deg - 1}}` : 0, ''], [c ? (c < 0 ? '-' : '') + `\\frac{${Math.abs(c)}}{n^${deg}}` : 0, '']])}\\right)$ et la parenthèse tend vers $${a}$, donc $\\lim u_n = ${a > 0 ? '+' : '-'}\\infty$.`.replace('n^1}', 'n}')
);
}
if (tier === 2) {
const f = this.randInt(1, 3);
if (f === 1) {
const L = this.randInt(-5, 5);
const a = this.randInt(1, 6);
const b = this.randInt(1, 6);
const lo = this.poly([[L, ''], [`-\\frac{${a}}{n}`, '']]);
const hi = this.poly([[L, ''], [`\\frac{${b}}{n^2}`, '']]);
return this.makeMcq(T, 2, 'Théorème des gendarmes',
"Déterminer une limite par encadrement",
`Soit une suite $(u_n)$ telle que, pour tout $n \\ge 1$, $${lo} \\le u_n \\le ${hi}$. Quelle est la limite de $(u_n)$ ?`,
`$${L}$`,
[`$${L - a}$`, `$${L + b}$`, '$0$', PI, "On ne peut pas conclure"],
'Cherche les limites des deux suites qui encadrent $u_n$.',
`$\\frac{${a}}{n} \\to 0$ et $\\frac{${b}}{n^2} \\to 0$.`,
`Les deux suites encadrantes tendent vers $${L}$. D'après le théorème des gendarmes, $(u_n)$ converge et $\\lim u_n = ${L}$.`
);
}
if (f === 2) {
const a = this.randNonZero(-6, 6);
const b = this.randInt(1, 6);
const osc = this.randChoice(['\\cos(n)', '\\sin(n)', '(-1)^n']);
const lim = this.frac(a, b);
return this.makeMcq(T, 2, 'Théorème des gendarmes',
'Encadrer un terme oscillant borné',
`Soit $(u_n)$ définie pour tout $n \\ge 1$ par $u_n = \\frac{${this.coefStr(a, 'n')} + ${osc}}{${this.coefStr(b, 'n')}}$. Quelle est sa limite ?`,
`$${lim}$`,
['$0$', `$${this.frac(a + 1, b)}$`, `$${this.frac(b, a)}$`, PI, "La suite n'a pas de limite"],
`Encadre $${osc}$ entre $-1$ et $1$.`,
`Pour $n \\ge 1$ : $\\frac{${this.coefStr(a, 'n')} - 1}{${this.coefStr(b, 'n')}} \\le u_n \\le \\frac{${this.coefStr(a, 'n')} + 1}{${this.coefStr(b, 'n')}}$.`,
`Les deux suites encadrantes valent $${lim} \\mp \\frac{1}{${this.coefStr(b, 'n')}}$ et tendent vers $${lim}$. Par le théorème des gendarmes, $\\lim u_n = ${lim}$.`
);
}
const a = this.randInt(1, 6);
const b = this.randInt(-9, 9);
const up = Math.random() < 0.5;
const conclut = Math.random() < 0.68;
const cr = conclut ? up : !up;
const rhs = this.poly([[cr ? a : -a, this.randChoice(['n', 'n^2', '\\sqrt{n}'])], [b, '']]);
const NON = 'On ne peut pas conclure';
const op = up ? '\\ge' : '\\le'; const L = cr ? '+\\infty' : '-\\infty';
return this.makeMcq(T, 2, 'Théorème de comparaison',
'Savoir quand une comparaison donne une limite infinie',
`Soit une suite $(u_n)$ telle que, pour tout $n \\in \\mathbb{N}$, $u_n ${op} ${rhs}$. Que peut-on dire de la limite de $(u_n)$ ?`,
conclut ? inf(cr ? 1 : -1) : NON,
conclut ? [inf(cr ? -1 : 1), NON, this.randChoice(['$0$', `$${b}$`])] : [PI, MI, this.randChoice(['$0$', `$${b}$`])],
`Quelle est la limite de $${rhs}$ ? Les termes $u_n$ sont-ils au-dessus ou au-dessous de cette suite ?`,
'Être au-dessus d\'une suite qui tend vers $+\\infty$ oblige à tendre vers $+\\infty$ ; être au-dessous d\'une suite qui tend vers $-\\infty$ oblige à tendre vers $-\\infty$. Es-tu dans l\'un de ces deux cas ?',
conclut ? `$\\lim (${rhs}) = ${L}$ et $u_n ${op} ${rhs}$ pour tout $n$ : par comparaison, $\\lim u_n = ${L}$.`
: `$\\lim (${rhs}) = ${L}$, mais les termes $u_n$ sont ${up ? 'au-dessus' : 'au-dessous'} de cette suite : l'inégalité n'impose rien. Par exemple, la suite de terme général $${rhs}$ vérifie l'inégalité et tend vers $${L}$ ; la suite constante égale à $${up ? 10 : -10}$ la vérifie aussi et tend vers $${up ? 10 : -10}$. On ne peut pas conclure.`
);
}
if (tier === 3) {
const f = this.randInt(1, 3);
if (f === 1) {
const p = this.randInt(1, 3);
const a = this.randNonZero(-9, 9);
const lim = this.frac(a, 2 * p);
return this.makeMcq(T, 3, 'Forme indéterminée et quantité conjuguée',
'Lever une indétermination « $\\infty - \\infty$ » avec la quantité conjuguée',
`Déterminer la limite de $u_n = \\sqrt{${this.poly([[p * p, 'n^2'], [a, 'n']])}} - ${this.coefStr(p, 'n')}$ (définie pour $n$ assez grand).`,
`$${lim}$`,
['$0$', PI, `$${this.frac(a, p)}$`, `$${a}$`, `$${this.frac(a, 4 * p)}$`],
'Multiplie et divise par la quantité conjuguée.',
`$u_n = \\frac{${this.coefStr(a, 'n')}}{\\sqrt{${this.poly([[p * p, 'n^2'], [a, 'n']])}} + ${this.coefStr(p, 'n')}}$.`,
`Avec la quantité conjuguée, $u_n = \\frac{${this.coefStr(a, 'n')}}{\\sqrt{${this.poly([[p * p, 'n^2'], [a, 'n']])}} + ${this.coefStr(p, 'n')}} = \\frac{${a}}{\\sqrt{${this.poly([[p * p, ''], [`\\frac{${Math.abs(a)}}{n}`, '']]).replace('+ \\frac', a < 0 ? '- \\frac' : '+ \\frac')}} + ${p}}$, qui tend vers $${lim}$.`.replace('\\frac{-', '-\\frac{')
);
}
if (f === 2) {
const a = this.randInt(3, 7);
const b = this.randInt(2, a - 1);
const p = this.randInt(1, 5);
const q = ((p + this.randInt(0, 3)) % 5) + 1;
const c = q + this.randInt(1, 4);
const t = (k, base) => (k === 1 ? `${base}^{n}` : `${k} \\times ${base}^{n}`);
const lim = this.frac(p, q);
return this.makeMcq(T, 3, 'Quotient de suites géométriques',
'Factoriser par la puissance dominante',
`Déterminer la limite de $u_n = \\frac{${t(p, a)} + ${b}^{n}}{${t(q, a)} + ${c}}$.`,
`$${lim}$`,
['$0$', PI, `$${this.frac(p + 1, q)}$`, `$${this.frac(q, p)}$`, '$1$'],
`Factorise numérateur et dénominateur par $${a}^{n}$.`,
`$\\left(${this.frac(b, a)}\\right)^{n} \\to 0$ et $\\frac{${c}}{${a}^{n}} \\to 0$.`,
`$u_n = \\frac{${p} + \\left(${this.frac(b, a)}\\right)^{n}}{${q} + \\frac{${c}}{${a}^{n}}}$ et comme $0 < ${this.frac(b, a)} < 1$, $\\lim u_n = ${lim}$.`
);
}
if (Math.random() < 0.42) {
const p = this.randInt(1, 5); const m = this.randInt(1, 6); let r = this.randNonZero(-9, 9);
if (r === p * m) r = -r;
const v = r - p * m; const s = this.randChoice([1, -1]);
const quo = `\\frac{${this.poly([[p, 'n^2'], [r, 'n']])}}{n + ${m}}`; const pn = this.coefStr(p, 'n');
return this._xa('keep', T, 3, 'Forme indéterminée « $\\infty - \\infty$ »',
'Lever une indétermination en réduisant au même dénominateur',
`Déterminer la limite de $u_n = ${s > 0 ? `${quo} - ${pn}` : `${pn} - ${quo}`}$.`,
`$${s * v}$`,
[PI, MI, this.randChoice(['$0$', `$${s * r}$`])],
'Les deux termes ont pour limite $+\\infty$, et on les soustrait : transforme l\'écriture avant de conclure.',
`Réduis au même dénominateur : $${pn} = \\frac{${this.poly([[p, 'n^2'], [p * m, 'n']])}}{n + ${m}}$.`,
`Au même dénominateur, les termes en $n^2$ se compensent : $u_n = \\frac{${this.coefStr(s * v, 'n')}}{n + ${m}}$. Pour $n \\ge 1$, on divise en haut et en bas par $n$ : $u_n = \\frac{${s * v}}{1 + \\frac{${m}}{n}}$. Le dénominateur tend vers $1$, donc $\\lim u_n = ${s * v}$.`
);
}
const a = this.randNonZero(-5, 5);
const b = this.randInt(1, 9) * (a > 0 ? 1 : -1);
const c = this.randInt(-9, 9);
return this.makeMcq(T, 3, 'Forme indéterminée « $\\infty - \\infty$ »',
'Lever une indétermination en factorisant par le terme dominant',
`Déterminer la limite de $u_n = ${this.poly([[a, 'n^3'], [-b, 'n^2'], [c, 'n']])}$.`,
inf(a),
[inf(-a), '$0$', `$${a - b}$`, 'Forme indéterminée : la suite n\'a pas de limite'],
'Les termes ont des limites de signes contraires : factorise par $n^3$.',
`$u_n = n^3\\left(${this.poly([[a, ''], [(b > 0 ? '-' : '') + `\\frac{${Math.abs(b)}}{n}`, ''], [c ? (c < 0 ? '-' : '') + `\\frac{${Math.abs(c)}}{n^2}` : 0, '']])}\\right)$.`,
`Pour $n \\geq 1$, on factorise : $u_n = n^3\\left(${this.poly([[a, ''], [(b > 0 ? '-' : '') + `\\frac{${Math.abs(b)}}{n}`, ''], [c ? (c < 0 ? '-' : '') + `\\frac{${Math.abs(c)}}{n^2}` : 0, '']])}\\right)$. La parenthèse tend vers $${a}$ et $n^3 \\to +\\infty$, donc $\\lim u_n = ${a > 0 ? '+' : '-'}\\infty$.`
);
}
if (Math.random() < 0.6) {
const [p, s] = this.randChoice([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5]]);
const t = this.randNonZero(-3, 3);
const L = s * t;
const r = t * (s - p);
let u0 = this.randInt(-5, 5);
if (u0 === L) u0 = L + 1;
const q = `\\frac{${p}}{${s}}`;
return this.makeMcq(T, 4, 'Suite arithmético-géométrique',
'Utiliser une suite auxiliaire géométrique pour obtenir une limite',
`Soit $(u_n)$ définie par $u_0 = ${u0}$ et $u_{n+1} = ${this.poly([[q, 'u_n'], [r, '']])}$. On pose $v_n = u_n ${this.formatSign(-L)}$. Sachant que $(v_n)$ est géométrique, quelle est la limite de $(u_n)$ ?`,
`$${L}$`,
[`$${r}$`, '$0$', `$${this.frac(r * s, s + p)}$`, `$${u0}$`, PI],
'Le point fixe $\\ell$ vérifie $\\ell = ' + this.poly([[q, '\\ell'], [r, '']]) + '$.',
`$(v_n)$ est géométrique de raison $${q}$, avec $-1 < ${q} < 1$.`,
`$v_{n+1} = u_{n+1} ${this.formatSign(-L)} = ${q}(u_n ${this.formatSign(-L)}) = ${q}v_n$. Comme $0 < ${q} < 1$, $v_n \\to 0$ donc $u_n = v_n ${this.formatSign(L)} \\to ${L}$.`
);
}
const a = this.randInt(1, 5);
const L = this.randInt(a + 2, a + 6);
const b = L * L - a * L;
const other = a - L;
return this.makeMcq(T, 4, 'Limite d\'une suite récurrente $u_{n+1} = f(u_n)$',
'Utiliser la continuité de $f$ pour déterminer la limite (point fixe)',
`Soit $(u_n)$ définie par $u_0 = 0$ et $u_{n+1} = \\sqrt{${this.poly([[a, 'u_n'], [b, '']])}}$. On admet que $(u_n)$ est croissante et majorée, donc convergente vers un réel $\\ell \\ge 0$. Que vaut $\\ell$ ?`,
`$${L}$`,
[`$${other}$`, `$${b}$`, `$\\sqrt{${b}}$`, `$${L + 1}$`],
`Par continuité, $\\ell = \\sqrt{${this.poly([[a, '\\ell'], [b, '']])}}$.`,
`Élève au carré : $\\ell^2 - ${this.coefStr(a, '\\ell')} - ${b} = 0$, puis garde la solution positive.`,
`$\\ell^2 = ${this.poly([[a, '\\ell'], [b, '']])}$ donne $(\\ell - ${L})(\\ell ${this.formatSign(-other)}) = 0$, soit $\\ell = ${L}$ ou $\\ell = ${other}$. Comme $\\ell \\ge 0$, $\\ell = ${L}$.`
);
},
_xTA2cmp(tier) {
const a = this.randInt(2, 7); const b = this.randInt(a, 9) * this.randChoice([-1, 1]); const A = this.randChoice([100, 150, 200, 250, 300, 500, 1000]);
const N = Math.max(0, Math.ceil((A - b) / a));
const m = this.poly([[a, 'n'], [b, '']]);
return this.makeExact('TA2', tier, 'Théorème de comparaison : rang d\'un seuil',
'Utiliser une minoration pour dépasser un seuil et conclure par comparaison',
`Une suite $(u_n)$ vérifie, pour tout entier naturel $n$, $u_n \\ge ${m}$. Quel est le plus petit entier $N$ tel que $${m} \\ge ${A}$ pour tout entier $n \\ge N$ (ce qui garantit $u_n \\ge ${A}$) ?`,
String(N),
'Résous l\'inéquation $an + b \\ge A$ d\'inconnue $n$, puis prends le plus petit entier qui convient.',
`Elle équivaut à $${a}n \\ge ${A - b}$.`,
`$${m} \\ge ${A} \\iff ${a}n \\ge ${A - b} \\iff n \\ge ${this.frac(A - b, a)}$, et $n \\mapsto ${m}$ est croissante : le plus petit entier qui convient est $N = ${N}$. Par comparaison, comme $\\lim (${m}) = +\\infty$, on a aussi $\\lim u_n = +\\infty$.`,
{ instruction: 'Saisir un nombre entier.' });
},
_xTA2geo(tier) {
const [p, r] = this.randChoice([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [-1, 2], [-1, 3], [-2, 3], [1, 5], [2, 5]]);
const a = this.randInt(2, 9);
const q = this.frac(p, r); const qP = p < 0 ? `\\left(${q}\\right)` : q;
return this.makeExact('TA2', tier, 'Limite d\'une somme géométrique',
'Calculer la limite de la somme des termes d\'une suite géométrique',
`Pour tout entier naturel $n$, on pose $S_n = \\sum_{k=0}^{n} ${a}\\left(${q}\\right)^k$. Déterminer $\\lim\\limits_{n \\to +\\infty} S_n$.`,
this._Tq(a * r, r - p),
'$S_n$ est la somme des $n + 1$ premiers termes d\'une suite géométrique : $S_n = a\\,\\frac{1 - q^{n+1}}{1 - q}$. Utilise ensuite la limite de $q^{n+1}$.',
`Ici $-1 < ${q} < 1$, donc $\\left(${q}\\right)^{n+1}$ tend vers $0$.`,
`$S_n = ${a} \\times \\frac{1 - ${qP}^{n+1}}{1 - ${qP}}$. Comme $-1 < ${q} < 1$, $${qP}^{n+1} \\to 0$, donc $\\lim S_n = \\frac{${a}}{1 - ${qP}} = \\frac{${a}}{${this.frac(r - p, r)}} = ${this.frac(a * r, r - p)}$.`,
{ instruction: this._XQ });
}
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
TA2: { 2: ['_xTA2cmp'], 4: ['_xTA2geo'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const R = (a, b) => U.randInt(a, b);
const pick = (arr) => U.randChoice(arr);
const D = (x, d = 4) => U.dec(x, d);
function Q(chapterId, tier, title, skill, statement, answer, distractors, h1, h2, sol, exact, instruction) {
const q = U.makeMcq(chapterId, tier, title, skill, statement, answer, distractors, h1, h2, sol);
if (exact === null) q.keepMcq = true;
else if (exact !== undefined) {
q.exactAnswer = exact;
if (instruction) q.exactInstruction = instruction;
}
return U.applyExactPolicy(q, tier);
}
const DEDICATED = {};
function gcd(a, b) { return b ? gcd(b, a % b) : Math.abs(a); }
function fracTex(p, q) { const g = gcd(p, q); return q / g === 1 ? String(p / g) : `\\dfrac{${p / g}}{${q / g}}`; }
function fracInput(p, q) { const g = gcd(p, q); return q / g === 1 ? String(p / g) : `${p / g}/${q / g}`; }
function natureSerieReference(t, id) {
const d = pick([0, 1, 1, 2, 2, 3]);
const a = R(d === 0 ? 1 : 0, 3);
const b = a + d, c = R(1, 6);
const pw = (e) => (e === 1 ? 'n' : `n^{${e}}`);
const numer = a === 0 ? '1' : pw(a);
const eq = d === 0 ? '1' : `\\frac{1}{${pw(d)}}`;
const conv = `Converge : $u_n \\sim ${eq}$, à comparer à $\\sum \\frac{1}{n^{2}}$`;
const div = `Diverge : $u_n \\sim ${eq}$, à comparer à $\\sum \\frac{1}{n}$`;
const gross = 'Diverge grossièrement : $u_n$ ne tend pas vers $0$';
const fake = 'Converge car $u_n \\to 0$';
const answer = d === 0 ? gross : d === 1 ? div : conv;
const distractors = d === 0 ? [conv, fake, 'Diverge car $u_n \\to 0$ et la série harmonique diverge']
: d === 1 ? [conv, gross, fake] : [div, gross, fake];
const equiv = `$u_n \\sim ${a === 0 ? eq : `\\frac{${numer}}{${pw(b)}} = ${eq}`}$, terme positif.`;
const sol = d === 0 ? '$u_n \\to 1 \\neq 0$ : la série diverge grossièrement.'
: d === 1 ? `${equiv} La série harmonique $\\sum \\frac{1}{n}$ diverge, donc $\\sum u_n$ diverge (comparaison par équivalents).`
: d === 2 ? `${equiv} La série $\\sum \\frac{1}{n^{2}}$ converge, donc $\\sum u_n$ converge (comparaison par équivalents).`
: `${equiv} Pour $n \\geq 1$, $\\frac{1}{n^{3}} \\leq \\frac{1}{n^{2}}$ et $\\sum \\frac{1}{n^{2}}$ converge : $\\sum \\frac{1}{n^{3}}$ converge par comparaison, donc $\\sum u_n$ converge (comparaison par équivalents).`;
return Q(id, t, 'Nature d\'une série à termes positifs', 'Comparer à une série de référence par équivalent',
`Quelle est la nature de la série $\\sum_{n \\geq 1} u_n$ avec $u_n = \\frac{${numer}}{${pw(b)} + ${c}}$ ?`,
answer, distractors,
'Cherche un équivalent simple de $u_n$ quand $n \\to +\\infty$.',
'Deux séries à termes positifs de termes généraux équivalents ont même nature : compare aux séries de référence $\\sum \\frac{1}{n^{2}}$ (convergente) et $\\sum \\frac{1}{n}$ (divergente).',
sol, null);
}
function limitesPairsImpairs(t, id) {
const a = R(1, 6), c = R(1, 5);
let b; do { b = R(-6, 6); } while (b === 0 || b === a * c);
const frac = `\\dfrac{${U.poly([[a, 'n'], [b, '']])}}{n + ${c}}`;
const v = pick(['simple', 'decale']);
const k = v === 'decale' ? R(1, 5) : 0;
const pair = Math.random() < 0.5;
const lim = k + (pair ? a : -a), autre = k + (pair ? -a : a);
const u = `${k ? `${k} + ` : ''}(-1)^{n}\\,${frac}`;
return Q(id, t, 'Limites des termes pairs et des termes impairs', 'Étudier $(u_{2n})$ et $(u_{2n+1})$ pour montrer qu\'une suite diverge',
`Soit $u_n = ${u}$. Quelle est la limite de la suite $(${pair ? 'u_{2n}' : 'u_{2n+1}'})$ ? En déduire que $(u_n)$ n'a pas de limite.`,
`$${lim}$`, [autre, k, 0, lim + 1, lim - 1].filter((x) => x !== lim).map((x) => `$${x}$`),
`Le signe $(-1)^{n}$ ne dépend que de la parité de $n$ : que vaut-il quand on remplace $n$ par $${pair ? '2n' : '2n + 1'}$ ?`,
`$${frac} \\to ${a}$ quand $n \\to +\\infty$.`,
`$${frac} \\to ${a}$. Pour les rangs pairs, $(-1)^{2n} = 1$, donc $u_{2n} \\to ${k + a}$. Pour les rangs impairs, $(-1)^{2n+1} = -1$, donc $u_{2n+1} \\to ${k - a}$. Si $(u_n)$ avait une limite, $(u_{2n})$ et $(u_{2n+1})$ auraient cette même limite. Or $${k + a} \\neq ${k - a}$ : $(u_n)$ n'a pas de limite.`,
String(lim));
}
function telescopique(t, id) {
const p = t <= 2 ? R(1, 2) : R(2, 3), c = R(1, 6);
const H = [0, 1, 3, 11][p], K = [1, 1, 2, 6][p];
const num = c * H, den = p * K;
const dec = `\\dfrac{1}{n(n + ${p})} = ${p === 1 ? '' : `\\dfrac{1}{${p}}\\left(`}\\dfrac{1}{n} - \\dfrac{1}{n + ${p}}${p === 1 ? '' : '\\right)'}`;
const debut = ['', '1', '1 + \\dfrac{1}{2}', '1 + \\dfrac{1}{2} + \\dfrac{1}{3}'][p];
const fin = ['', '\\dfrac{1}{N + 1}', '\\dfrac{1}{N + 1} - \\dfrac{1}{N + 2}', '\\dfrac{1}{N + 1} - \\dfrac{1}{N + 2} - \\dfrac{1}{N + 3}'][p];
const coef = fracTex(c, p);
return Q(id, t, 'Somme d\'une série télescopique', 'Calculer une somme partielle télescopique, puis sa limite',
`Vérifier que, pour tout $n \\geq 1$, $${dec}$, puis calculer $\\displaystyle\\sum_{n=1}^{+\\infty} \\dfrac{${c}}{n(n + ${p})}$.`,
`$${fracTex(num, den)}$`,
[`$${fracTex(c, p)}$`, `$${fracTex(num * p, den)}$`, `$${fracTex(c, p + 1)}$`, `$${fracTex(num, den * 2)}$`],
'Calcule la somme partielle jusqu\'au rang $N$ : presque tous les termes se simplifient.',
`Dans la somme partielle, il reste ${p === 1 ? 'le premier terme' : `les $${p}$ premiers termes`} $\\dfrac{1}{n}$ et ${p === 1 ? 'le dernier terme' : `les $${p}$ derniers termes`} $\\dfrac{1}{n + ${p}}$.`,
`Pour $N \\geq ${p}$ : $\\displaystyle\\sum_{n=1}^{N} \\left(\\dfrac{1}{n} - \\dfrac{1}{n + ${p}}\\right) = ${debut} - ${fin}$, qui tend vers $${fracTex(H, K)}$. La série converge et sa somme vaut $${coef === '1' || H === K ? '' : `${coef} \\times ${fracTex(H, K)} = `}${fracTex(num, den)}$.`,
fracInput(num, den));
}
function remplacer(q, de, vers) {
['statement', 'answer', 'hint1', 'hint2', 'solution'].forEach((k) => { if (typeof q[k] === 'string') q[k] = q[k].replace(de, vers); });
['options', 'choices'].forEach((k) => { if (Array.isArray(q[k])) q[k] = q[k].map((o) => (typeof o === 'string' ? o.replace(de, vers) : o)); });
const conv = (x) => (typeof x === 'string' ? x.replace(de, vers) : x);
if (q.fautes) q.fautes = q.fautes.map((x) => ({ ...x, a: conv(x.a), m: conv(x.m) }));
return q;
}
const RETOUCHES = {
'veto-03': {
'Série $\\sum n^2 x^n$': (q) => {
q.skill = 'Utiliser les séries géométriques dérivées du cours';
q.hint1 = 'Pour $|x| < 1$, le cours donne $\\sum_{n \\ge 1} n x^{n-1} = \\frac{1}{(1 - x)^2}$ et $\\sum_{n \\ge 2} n(n - 1) x^{n-2} = \\frac{2}{(1 - x)^3}$.';
q.hint2 = 'Écris $n^2 = n(n - 1) + n$ : $\\sum_{n \\ge 1} n^2x^n = x^2\\sum_{n \\ge 2} n(n - 1)x^{n-2} + x\\sum_{n \\ge 1} nx^{n-1}$, puis remplace $x$ par sa valeur.';
q.solution = 'D\'après le cours, avec $n^2 = n(n - 1) + n$ : $\\sum_{n \\ge 1} n^2x^n = \\frac{2x^2}{(1 - x)^3} + \\frac{x}{(1 - x)^2} = \\frac{x(1 + x)}{(1 - x)^3}$ pour $|x| < 1$. ' + q.solution;
return q;
},
'Série dérivée d\'une série géométrique': (q) => {
q.skill = 'Utiliser la série géométrique dérivée $\\sum n x^{n-1}$ du cours';
q.hint1 = 'Pour $|x| < 1$, le cours donne la somme de la série géométrique dérivée $\\sum_{n \\geq 1} n x^{n-1}$ : fais-la apparaître.';
return q;
},
'Séries dérivées de la série géométrique': (q) => {
q.skill = 'Utiliser les séries géométriques dérivées du cours';
q.hint1 = 'Pour $|x| < 1$, le cours donne $\\sum_{n \\ge 1} n x^{n-1} = \\frac{1}{(1 - x)^2}$ et $\\sum_{n \\ge 2} n(n - 1) x^{n-2} = \\frac{2}{(1 - x)^3}$ : fais apparaître ces sommes, puis multiplie par une puissance de $x$.';
remplacer(q, '$\\sum n^2x^n = \\frac{x(1 + x)}{(1 - x)^3}$.', 'Écris $n^2 = n(n - 1) + n$ : $\\sum_{n \\ge 1} n^2x^n = x^2\\sum_{n \\ge 2} n(n - 1)x^{n-2} + x\\sum_{n \\ge 1} nx^{n-1}$.');
remplacer(q, 'Dans le disque de convergence, ', 'Pour $|x| < 1$, d\'après le cours, ');
return remplacer(q, ' et, en dérivant de nouveau, $\\sum_{n\\ge1} n^2x^n = \\frac{x(1+x)}{(1-x)^3}$', ' et, avec $n^2 = n(n - 1) + n$, $\\sum_{n\\ge1} n^2x^n = \\frac{2x^2}{(1-x)^3} + \\frac{x}{(1-x)^2} = \\frac{x(1+x)}{(1-x)^3}$');
}
}
};
function sansChi(q) {
const DET = '\\det(A - \\lambda I_2)';
const enLambda = (c) => c.replace(/(\\[A-Za-z]+)|X(?![A-Za-z])/g, (m, cmd) => (cmd ? m : '\\lambda '));
const math = (s) => s.replace(/\$([^$]*)\$/g, (m, c) => {
if (/^X\^2[^$]*= 0$/.test(c)) return `$${enLambda(c)}$`;
if (!/\\chi_A/.test(c) || c === '\\chi_A') return m;
const r = enLambda(c.replace(/\\chi_A\(X\) = \\det\(XI_2 - A\)/g, DET).replace(/\\chi_A\(X\)/g, DET));
return `$${r}$`;
});
const texte = (s) => (typeof s !== 'string' ? s : math(s)
.replace(/\$\\chi_A\$/g, `le polynôme $${DET}$`)
.replace(/Polynôme caractéristique/g, `Polynôme $${DET}$`)
.replace(/le polynôme caractéristique/g, `le polynôme $${DET}$`)
.replace(/polynôme caractéristique/g, `polynôme $${DET}$`)
.replace(/ de le polynôme /g, ' du polynôme '));
const message = (m) => {
if (typeof m !== 'string') return m;
const r = texte(m.replace('développer $\\det(XI_2 - A)$, où les coefficients diagonaux deviennent $X - a_{11}$ et $X - a_{22}$', `développer $${DET}$, où les coefficients diagonaux deviennent $a_{11} - \\lambda$ et $a_{22} - \\lambda$`)
.replace('dans $\\det(XI_2 - A)$, les coefficients diagonaux de $A$ sont retranchés de $X$', 'le terme en $\\lambda$ vient du produit $(a_{11} - \\lambda)(a_{22} - \\lambda)$')
.replace('$c = \\chi_A(0) = \\det(-A)$, et la matrice est de taille $2$', 'c\'est la valeur du polynôme pour $\\lambda = 0$')
.replace('le terme constant du polynôme caractéristique est $\\det(-A)$, pour une matrice de taille $2$', 'c\'est la valeur du polynôme pour $\\lambda = 0$')
.replace(/(à|avec|sont) la trace(?![a-z])/g, '$1 la somme des coefficients diagonaux'));
return /\\operatorname\{tr\}|\\mathrm\{Tr\}/.test(r) ? `${r} Ici, $\\mathrm{Tr}(A)$ désigne la somme des coefficients diagonaux de $A$.` : r;
};
['title', 'skill', 'statement', 'answer', 'hint1', 'hint2', 'solution'].forEach((k) => { q[k] = texte(q[k]); });
['options', 'choices'].forEach((k) => { if (Array.isArray(q[k])) q[k] = q[k].map(texte); });
if (q.fautes) q.fautes = q.fautes.map((x) => ({ ...x, a: texte(x.a), m: message(x.m) }));
remplacer(q, '(trace et déterminant)', `: ce sont les racines du polynôme $${DET}$`);
remplacer(q, /\\operatorname\{tr\}/g, '\\mathrm{Tr}');
['hint1', 'hint2'].filter((k) => /\\mathrm\{Tr\}/.test(q[k])).slice(0, 1).forEach((k) => { q[k] += ' Ici, $\\mathrm{Tr}(A)$ désigne la somme des coefficients diagonaux de $A$.'; });
if (!/\\det\(A - \\lambda I_2\)/.test(q.statement)) q.statement = `On rappelle que $\\lambda$ est valeur propre de $A$ si et seulement si $${DET} = 0$.\n` + q.statement;
return q;
}
if (RETOUCHES['veto-09']) ['Polynôme caractéristique d\'une matrice 2x2', 'Polynôme caractéristique d\'une matrice 2×2', 'Valeurs propres d\'une matrice 2×2',
'Valeurs propres d\'une matrice 2x2', 'Spectre d\'un polynôme en A',
'Critère de diagonalisabilité'].forEach((t) => { RETOUCHES['veto-09'][t] = sansChi; });
const REMPLACES = {
'veto-03': { 'Nature d\'une série à termes positifs': natureSerieReference, 'Sous-suites paires et impaires': limitesPairsImpairs, 'Série télescopique': telescopique }
};
const SOURCES = {
'veto-03': { sup: ['L1-SUI', 'L2-SER', 'capes-09'], lyc: ['TA2'] }
};
const EXCLUDED = {};
const AUTORISES = {
'veto-03': [
'Définition $\\varepsilon$-$N$ de la limite', 'Écriture décimale périodique et série géométrique',
'Forme indéterminée « $\\infty - \\infty$ »', 'Forme indéterminée et quantité conjuguée', 'Limite d\'une suite géométrique',
'Limite d\'une suite rationnelle', 'Quotient de suites géométriques', 'Rang explicite de convergence', 'Série $\\sum n^2 x^n$',
'Série dérivée d\'une série géométrique', 'Séries dérivées de la série géométrique', 'Série télescopique', 'Série télescopique d\'ordre 2',
'Série télescopique simple', 'Somme d\'une série géométrique', 'Sous-suites paires et impaires', 'Suite arithmético-géométrique',
'Suite récurrente $u_{n+1} = f(u_n)$', 'Suite récurrente linéaire d\'ordre 2', 'Théorème de comparaison', 'Théorème des gendarmes'
]
};
const TITRES = {
'Valeurs propres d\'une matrice 2x2': 'Valeurs propres d\'une matrice 2×2',
'Valeur propre associée à un vecteur': 'Valeur propre associée à un vecteur propre',
'Dimension d\'un sous-espace de polynômes $\\mathbb{R}_n[X]$': 'Dimension d\'un sous-espace de polynômes',
'Application de dérivation concrète sur $\\mathbb{R}_2[X]$': 'Application de dérivation sur $\\mathbb{R}_2[X]$',
'Calcul concret de l\'image d\'un vecteur par une application linéaire': 'Image d\'un vecteur par une application linéaire',
'Détection concrète de non-linéarité': 'Reconnaître une application non linéaire',
'Théorème du rang appliqué à un exemple concret': 'Théorème du rang sur un exemple',
'Inverse d\'une matrice triangulaire unipotente 3x3': 'Inverse d\'une matrice triangulaire de diagonale 1',
'Puissance n-ième d\'une matrice triangulaire unipotente': 'Puissance n-ième d\'une matrice triangulaire',
'Théorème du cardinal : Famille de 4 vecteurs dans $\\mathbb{R}^3$': 'Famille de quatre vecteurs dans $\\mathbb{R}^3$'
};
function harmoniser(q) {
q.title = (TITRES[q.title] || q.title).replace(/^Polynôme \$\\det\(A - \\lambda I_2\)\$ d'une matrice 2x2$/, 'Polynôme $\\det(A - \\lambda I_2)$ d\'une matrice 2×2')
.replace(/\b([23])x([23])\b/g, '$1×$2')
.replace(/^Caractérisation d'un SEV : (.)/, (m, c) => `Sous-espace vectoriel ou non : ${c.toLowerCase()}`);
remplacer(q, /\{\}\^t\s?([A-Z])(?![A-Za-z])/g, '$1^{T}');
remplacer(q, /(^|[^A-Za-zÀ-ÿ$\\{])(DOIT|TOUJOURS|JAMAIS|PAS|FINIE|FINI|UNIQUEMENT)(?![A-Za-zÀ-ÿ])/g, (m, a, w) => a + w.toLowerCase());
remplacer(q, ' stricte (nilpotente)', ', de diagonale nulle');
remplacer(q, ', d\'où la nilpotence', '');
remplacer(q, /la matrice est nilpotente d'indice \d+ et triangulaire supérieure stricte/, 'la matrice est triangulaire supérieure, de diagonale nulle');
remplacer(q, 'le noyau de la forme linéaire', 'le noyau de l\'application linéaire');
remplacer(q, ' (point d\'inflexion)', '');
if (typeof q.skill === 'string') q.skill = q.skill.replace('avec matrice nilpotente', 'où une puissance de $N$ est nulle').replace('Décomposer en éléments simples', 'Écrire le terme général comme une différence');
if (typeof q.solution === 'string') q.solution = q.solution.replace(/ Attention : (?:pour estimer la variance d'une population, on divise par \$n - 1\$ et non par \$n\$|l'estimateur sans biais divise par \$n - 1\$)\./, '');
return q;
}
const AUTORISES_SET = {};
Object.keys(AUTORISES).forEach((c) => { AUTORISES_SET[c] = new Set(AUTORISES[c]); });
const DEDICATED_TIERS = {};
const DED_WEIGHT = {};
const STATIC_SHARE = { 1: 0.15, 2: 0.2, 3: 0.35, 4: 0.5 };
const api = {
VETO_SOURCES: Object.assign({}, window.MathsGenerators.VETO_SOURCES, SOURCES),
_vetoGenerate(chapterId, tier) {
const t = Math.min(4, Math.max(1, parseInt(tier, 10) || 1));
if (Math.random() < (STATIC_SHARE[t] || 0)) return null;
const src = SOURCES[chapterId] || {};
const AG = window.MathsAdvancedGenerators;
const SD = window.MathsGenerators.SANTE_DEDICATED || {};
const pool = [];
if (DEDICATED[chapterId] && (!DEDICATED_TIERS[chapterId] || DEDICATED_TIERS[chapterId].includes(t))) {
const poids = DED_WEIGHT[chapterId] || 2;
for (let i = 0; i < poids; i++) pool.push(['ded', () => DEDICATED[chapterId](t, chapterId)]);
}
if (AG) {
(src.sup || []).forEach((s) => pool.push(['sup', () => AG.generate(s, t)]));
if (t <= 2) (src.lyc || []).forEach((s) => pool.push(['lyc', () => AG.generate(s, t + 1)]));
}
(src.sante || []).filter((s) => SD[s]).forEach((s) => pool.push(['ded', () => SD[s](Math.min(4, t + 1), chapterId)]));
if (!pool.length) return null;
const exclu = EXCLUDED[chapterId];
let kind, q = null;
for (let essai = 0; essai < 40; essai++) {
const [k, fn] = pick(pool);
kind = k;
try {
q = fn();
} catch (e) {
q = null;
}
if (!q || !q.statement) return null;
const remplace = REMPLACES[chapterId] && REMPLACES[chapterId][q.title];
if (remplace) {
q = remplace(t, chapterId);
kind = 'ded';
break;
}
if ((k === 'sup' || k === 'lyc') && AUTORISES_SET[chapterId] && !AUTORISES_SET[chapterId].has(q.title)) {
q = null;
continue;
}
if (!exclu || !exclu.test([q.title, q.skill, q.statement, q.hint1, q.hint2, q.solution].concat(q.options || []).join(' '))) break;
q = null;
}
if (!q) return null;
const retouche = kind !== 'ded' && RETOUCHES[chapterId] && RETOUCHES[chapterId][q.title];
if (retouche) q = retouche(q);
harmoniser(q);
q.chapterId = chapterId;
q.tier = t;
q.id = `${chapterId}-${kind}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
return q;
}
};
Object.keys(SOURCES).forEach((id) => {
api['generate' + id] = function (tier) {
return api._vetoGenerate(id, tier);
};
});
Object.assign(window.MathsGenerators, api);
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const r = String.raw;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const exo = (o) => Object.assign({ type: 'exact' }, o);
const tire = (tier, familles) => (familles[tier] ? bornes(pick(familles[tier])(tier)) : null);
const borne1 = (s) => (typeof s === 'string' ? s.replace(/(_(?:\{[^{}]*\}|\w))\^(?:\{1\}|1(?!\d))/g, '$1^{{1}}').replace(/\bC\^1\b/g, 'C^{{1}}') : s);
const bornes = (q) => {
for (const k of ['statement', 'solution', 'hint1', 'hint2']) q[k] = borne1(q[k]);
if (q.options) q.options = q.options.map(borne1);
return q;
};
const fr = (n, d) => G.formatFraction(n, d).replace('\\frac', '\\dfrac');
const qa = (n, d) => G.fracAnswer(n, d);
const nb = (v) => { const x = G.roundNum(v, 8); return Number.isInteger(x) ? G.formatThousands(x) : G.formatDecimal(x); };
const par = (x) => (x < 0 ? `(${nb(x)})` : nb(x));
const pm = (x) => (x < 0 ? `- ${nb(-x)}` : `+ ${nb(x)}`);
const co = (a) => G.formatCoef(a);
const suite = (n, f = (i) => i) => [...Array(n).keys()].map(f);
const IRR = '\n\n*Écrire un entier ou une fraction irréductible, par exemple 3/4.*';
const COUPLE = '\n\n*Écrire un couple, par exemple (3 ; -2).*';
const code = (lignes) => '\n\n```python\n' + lignes.join('\n') + '\n```\n\n';
const juger = (o) => {
const k = rnd(1, 3), carte = (v) => ([t, p]) => ({ t, v, p });
return G._multiQuestion({
titre: o.titre, competence: o.competence, sujet: o.sujet, indice: o.indice, indice2: o.indice2,
propositions: G.shuffle(o.vrais).slice(0, k).map(carte(true)).concat(G.shuffle(o.faux).slice(0, 4 - k).map(carte(false)))
});
};
const preuve = (o) => G._orderQuestion(Object.assign({}, o, { titre: 'Ordonner une preuve : ' + o.titre }));
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--fig-rouge, #dc2626)';
const R2 = (v) => Math.round(v * 100) / 100;
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R2(w)} ${R2(h)}" width="${R2(w)}" height="${R2(h)}" style="width:100%; max-width:${R2(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const dot = (x, y, c = INK, k = 4) => `<circle cx="${R2(x)}" cy="${R2(y)}" r="${k}" fill="${c}"/>`;
const trace = (pts, c = BLUE, w = 2.6) => `<polyline points="${pts.map(([x, y]) => `${R2(x)},${R2(y)}`).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
const repere = (xmin, xmax, ymin, ymax, u = 34, v = u) => {
const X = (x) => 34 + (x - xmin) * u, Y = (y) => 16 + (ymax - y) * v, x0 = Math.min(Math.max(0, xmin), xmax), y0 = Math.min(Math.max(0, ymin), ymax);
let b = '';
for (let x = xmin; x <= xmax; x++) b += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: 0.5 }) + (x ? T(X(x), Y(y0) + 16, String(x).replace('-', '−'), { s: 12, w: 500, c: SOFT }) : '');
for (let y = ymin; y <= ymax; y++) b += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: 0.5 }) + (y ? T(X(x0) - 7, Y(y) + 4, String(y).replace('-', '−'), { s: 12, w: 500, c: SOFT, a: 'end' }) : '');
b += L(X(xmin), Y(y0), X(xmax), Y(y0), { w: 1.8 }) + L(X(x0), Y(ymin), X(x0), Y(ymax), { w: 1.8 });
return { X, Y, b, w: X(xmax) + 18, h: Y(ymin) + 26 };
};
const pointFixe03 = () => {
const [n, d] = pick([[1, 2], [1, 3], [2, 3], [3, 4], [1, 4], [4, 5], [3, 5], [-1, 2], [-1, 3], [2, 1], [3, 1], [-2, 1]]), l = rnd(-8, 12, [0]) * (d === 1 ? 1 : pick([1, 2])), b = l * (d - n) / d;
const [bn, bd] = G.simplifyFraction(l * (d - n), d);
return exo({
title: 'Suite constante solution', skill: 'Trouver le point fixe d\'une relation de récurrence',
statement: r`On considère la relation $u_{n+1} = ${fr(n, d)}u_n ${bn < 0 ? '-' : '+'} ${fr(Math.abs(bn), bd)}$. **Pour quelle valeur de $u_0$ la suite $(u_n)$ est-elle constante ?**${IRR}`, answer: String(l), placeholder: 'Un nombre',
hint1: r`Si la suite est constante, égale à $\ell$, que devient la relation ?`, hint2: r`Résous $\ell = ${fr(n, d)}\ell ${bn < 0 ? '-' : '+'} ${fr(Math.abs(bn), bd)}$.`,
solution: r`La suite est constante, égale à $\ell$, si et seulement si $\ell = ${fr(n, d)}\ell ${bn < 0 ? '-' : '+'} ${fr(Math.abs(bn), bd)}$.

On regroupe : $\left(1 ${n < 0 ? '+' : '-'} ${fr(Math.abs(n), d)}\right)\ell = ${fr(bn, bd)}$, soit $${fr(d - n, d)}\ell = ${fr(bn, bd)}$, donc $\ell = ${l}$.

C'est ce nombre $\ell$ que l'on retranche pour obtenir une suite géométrique $v_n = u_n - \ell$.`.replace(r`$-1\ell`, r`$-\ell`)
});
};
const rec03 = (a, b) => `u_{n+2} = ${a ? `${co(a)}u_{n+1} ${b < 0 ? '-' : '+'} ${co(Math.abs(b))}u_n` : `${co(b)}u_n`}`;
const racines03 = () => { let p, q; do { p = rnd(-4, 5, [0]); q = rnd(-4, 5, [0]); } while (p >= q); return [p, q]; };
const caracteristique03 = () => {
const [p, q] = racines03(), a = p + q, b = -p * q;
return exo({
title: 'Racines de l\'équation caractéristique', skill: 'Écrire et résoudre l\'équation caractéristique',
statement: r`On cherche les suites **géométriques** qui vérifient $${rec03(a, b)}$ pour tout $n$. Leur raison $r$ est racine de l'équation caractéristique.

**Donne le couple des deux raisons possibles, la plus petite d'abord.**${COUPLE}`, answer: `(${p} ; ${q})`, placeholder: '(r₁ ; r₂)',
hint1: r`Remplace $u_n$ par $r^n$, puis simplifie par $r^n$.`, hint2: r`On obtient $r^2 = ${a ? `${co(a)}r ${pm(b)}` : b}$. Tu peux chercher deux nombres de somme $${a}$ et de produit $${-b}$.`,
solution: r`L'équation caractéristique est $r^2 ${a ? `${a > 0 ? '-' : '+'} ${co(Math.abs(a))}r ` : ''}${pm(-b)} = 0$.

Son discriminant est $${a * a} ${pm(4 * b)} = ${(q - p) ** 2} = ${q - p}^2$, donc ses racines sont $\dfrac{${a} - ${q - p}}{2} = ${p}$ et $\dfrac{${a} + ${q - p}}{2} = ${q}$.

**Contrôle.** Leur somme est $${a}$ et leur produit $${-b}$.`
});
};
const equivalent03 = () => {
let a, b, p, q; do { p = rnd(1, 4); q = rnd(1, 4); a = rnd(2, 12); b = rnd(2, 12); } while (a % b || p === q); const c = a / b, e = p - q, u = rnd(1, 9), v = rnd(1, 9), s = pick([1, -1]) * a;
const N = `${s}n^${p} ${pm(u)}`.replace('n^1 ', 'n '), D = `${b}n^${q} ${pm(v)}`.replace('n^1 ', 'n ');
return exo({
title: 'Équivalent d\'un quotient', skill: 'Garder les termes dominants',
statement: r`Quand $n \to +\infty$, $\dfrac{${N}}{${D}}$ est équivalent à $c\,n^p$, avec $c$ et $p$ entiers relatifs.

**Donne le couple $(c ; p)$.**${COUPLE}`, answer: `(${s / b} ; ${e})`, placeholder: '(c ; p)',
hint1: r`Un polynôme en $n$ est équivalent à son terme de plus haut degré.`, hint2: r`On peut diviser des équivalents. Un exposant négatif est possible : $\dfrac{1}{n^2} = n^{-2}$.`,
solution: r`Le numérateur est équivalent à $${s}n^{${p}}$ et le dénominateur à $${b}n^{${q}}$.

On divise les équivalents : $\dfrac{${s}n^{${p}}}{${b}n^{${q}}} = ${s / b}\,n^{${p} - ${q}} = ${s / b}\,n^{${e}}$. Donc $(c ; p) = (${s / b} ; ${e})$.

**Conséquence.** La suite ${e < 0 ? 'tend vers $0$' : `tend vers $${s > 0 ? '+' : '-'}\\infty$`}.`.replace(/n\^\{1\}/g, 'n')
});
};
const escalier03 = (tier) => {
let f, u, k; do { f = suite(7, () => rnd(0, 6)); u = [rnd(0, 6)]; k = tier === 1 ? 2 : 3; for (let i = 0; i < k; i++) u.push(f[u[i]]); } while (new Set(u).size < k + 1);
const g = repere(0, 6, 0, 6, 36), fig = svg(g.w, g.h, `Repère quadrillé. Droite d'équation y = x en pointillés. Courbe de f : ligne brisée joignant les points ${f.map((y, x) => `(${x} ; ${y})`).join(', ')}`, g.b + L(g.X(0), g.Y(0), g.X(6), g.Y(6), { c: SOFT, d: '6 5', w: 1.6 }) + trace(f.map((y, x) => [g.X(x), g.Y(y)])) + f.map((y, x) => dot(g.X(x), g.Y(y), BLUE, 3.5)).join(''));
return exo({
title: 'Lire les termes d\'une suite sur une courbe', skill: 'Construire les termes de u_{n+1} = f(u_n)',
statement: r`La courbe (ligne brisée) est celle de la fonction $f$. La droite en pointillés a pour équation $y = x$.${fig}La suite $(u_n)$ vérifie $u_0 = ${u[0]}$ et $u_{n+1} = f(u_n)$. **Lis la valeur de $u_{${k}}$.**`, answer: String(u[k]), placeholder: 'Un entier',
hint1: r`Place $u_0 = ${u[0]}$ sur l'axe des abscisses et lis son image : c'est $u_1$.`, hint2: r`$u_1$ est lu sur l'axe des ordonnées. La droite $y = x$ permet de le reporter en abscisse, puis on recommence.`,
solution: r`On lit les images l'une après l'autre :

${suite(k, (i) => r`• $u_{${i + 1}} = f(u_{${i}}) = f(${u[i]}) = ${u[i + 1]}$`).join(' ;\n')}.

Sur la figure, on monte de l'axe à la courbe, puis on va à la droite $y = x$ : l'ordonnée devient la nouvelle abscisse.`
});
};
const seuil03 = () => {
const cas = pick([[2, 1], [2, -1], [3, -2], [2, 3], [3, 1]]), [a, b] = cas, u0 = rnd(2, 5), u = [u0], k = rnd(3, 5); while (u.length <= k) u.push(a * u[u.length - 1] + b);
const M = rnd(u[k - 1] + 1, u[k]), quoi = pick(['n', 'u']);
return exo({
title: 'Programme : chercher un seuil', skill: 'Exécuter une boucle while',
statement: `On définit la fonction suivante.${code(['def seuil(M):', `    u = ${u0}`, '    n = 0', '    while u < M:', `        u = ${a} * u ${b < 0 ? '-' : '+'} ${Math.abs(b)}`, '        n = n + 1', `    return ${quoi}`])}**Que renvoie \`seuil(${M})\` ?**`, answer: String(quoi === 'n' ? k : u[k]), placeholder: 'Un entier',
hint1: 'Écris les valeurs successives de u et de n dans un tableau, ligne par ligne.', hint2: `La boucle s'arrête dès que u atteint ou dépasse ${M}. La fonction renvoie ${quoi === 'n' ? 'le rang n, pas la valeur de u' : 'la valeur de u, pas le rang n'}.`,
solution: r`Les valeurs successives sont :

${u.map((x, i) => r`• $n = ${i}$ : $u = ${x}$, ${x < M ? r`$${x} < ${M}$, on continue` : r`$${x} \ge ${M}$, on s'arrête`}`).join(' ;\n')}.

La fonction renvoie ${quoi} : c'est $${quoi === 'n' ? k : u[k]}$. ${quoi === 'n' ? r`C'est le plus petit rang $n$ tel que $u_n \ge ${M}$.` : r`C'est le premier terme de la suite supérieur ou égal à $${M}$.`}`
});
};
const ECHELLE03 = [[r`\ln n`, 'logarithme'], [r`(\ln n)^3`, 'logarithme au cube'], [r`\sqrt{n}`, 'puissance'], ['n', 'puissance'], ['n^2', 'puissance'], ['n^5', 'puissance'], ['1{,}1^n', 'géométrique'], ['2^n', 'géométrique'], ['5^n', 'géométrique'], ['n!', 'factorielle']];
const croissances03 = () => {
const ix = G.shuffle(suite(10)).slice(0, 4).sort((a, b) => a - b), aff = G.shuffle(ix), lettres = 'ABCD', rep = ix.map((i) => lettres[aff.indexOf(i)]);
if (ix[3] < 6 || ix[0] > 5) return croissances03();
return exo({
title: 'Ranger des suites selon leur croissance', skill: 'Utiliser les croissances comparées',
statement: r`Ces quatre suites tendent vers $+\infty$.

${aff.map((i, k) => `**${lettres[k]}.** $${ECHELLE03[i][0]}$`).join('\n\n')}

**Quel est leur ordre, de la plus lente à la plus rapide ?** Une suite est plus lente qu'une autre si leur quotient tend vers $0$.

*Écrire les 4 lettres dans l'ordre, par exemple DBAC.*`, answer: rep.join(''), acceptedAnswers: [' ', ', ', ',', '-', ' ; ', ';', '<', ' < '].map((s) => rep.join(s)), placeholder: '4 lettres',
hint1: r`Classe d'abord les suites par famille : logarithmes, puissances de $n$, suites géométriques, factorielle.`, hint2: r`Entre deux suites géométriques, la plus grande raison l'emporte. Entre deux puissances de $n$, c'est le plus grand exposant.`,
solution: r`Du plus lent au plus rapide : logarithmes, puissances de $n$, suites géométriques de raison supérieure à $1$, factorielle.

L'ordre est donc $${ix.map((i) => ECHELLE03[i][0]).join(r`$, puis $`)}$, soit **${rep.join('')}**.

L'exposant ne change rien entre deux familles : même $n^5$ finit par être négligeable devant $1{,}1^n$.`
});
};
const constantes03 = () => {
const [p, q] = racines03(), a = p + q, b = -p * q, l = rnd(-4, 5, [0]), m = rnd(-4, 5, [0]), u0 = l + m, u1 = l * p + m * q;
return exo({
title: 'Constantes d\'une récurrence d\'ordre 2', skill: 'Utiliser les deux premiers termes',
statement: r`Une suite vérifie $${rec03(a, b)}$, avec $u_0 = ${u0}$ et $u_1 = ${u1}$. Son terme général s'écrit $u_n = \lambda ${par(p)}^n + \mu ${par(q)}^n$.

**Donne le couple $(\lambda ; \mu)$.**${COUPLE}`.replace(r`\lambda 1^n`, r`\lambda`).replace(r`\mu 1^n`, r`\mu`).replace(/\\(lambda|mu) (\d)/g, String.raw`\$1 \times $2`), answer: `(${l} ; ${m})`, placeholder: '(λ ; μ)',
hint1: r`Écris l'égalité pour $n = 0$, puis pour $n = 1$ : tu obtiens un système.`, hint2: r`$\lambda + \mu = ${u0}$ et $${co(p)}\lambda ${q < 0 ? '-' : '+'} ${co(Math.abs(q))}\mu = ${u1}$.`,
solution: r`Pour $n = 0$ : $\lambda + \mu = ${u0}$. Pour $n = 1$ : $${co(p)}\lambda ${q < 0 ? '-' : '+'} ${co(Math.abs(q))}\mu = ${u1}$.

On retranche $${p}$ fois la première égalité à la seconde : $${co(q - p)}\mu = ${u1} ${pm(-p * u0)} = ${u1 - p * u0}$, donc $\mu = ${m}$ puis $\lambda = ${l}$.

**Contrôle.** $u_2 = ${a ? `${a} \\times ${par(u1)} ${pm(b)} \\times ${par(u0)} = ` : `${b} \\times ${par(u0)} = `}${a * u1 + b * u0}$ et la formule donne $${l} \times ${p * p} ${pm(m)} \times ${q * q} = ${l * p * p + m * q * q}$.`.replace(r`${u1} + 0 =`, `${u1} =`)
});
};
const limitePointsFixes03 = (tier) => {
const p = rnd(1, 5), q = rnd(p + 2, p + 6), K = pick([p + q, p + q + 1, 2 * (p + q)].filter((k) => k >= p + q)), zone = tier === 3 ? pick([0, 1]) : pick([0, 1, 2]);
const u0 = zone === 0 ? rnd(0, p - 1) : zone === 1 ? rnd(p + 1, q - 1) : rnd(q + 1, q + 4), inf = zone === 2, [c1n, c1d] = G.simplifyFraction(K - p - q, K), [c0n, c0d] = G.simplifyFraction(p * q, K);
const F = `${fr(1, K)}x^2 ${c1n ? `+ ${fr(c1n, c1d)}x ` : ''}+ ${fr(c0n, c0d)}`;
return exo({
title: 'Étude guidée : quelle limite ?', skill: 'Étudier une suite u_{n+1} = f(u_n) avec deux points fixes',
statement: r`Soit $f(x) = ${F}$. On admet que $f$ est croissante sur $[0 ; +\infty[$, que ses points fixes sont $${p}$ et $${q}$, et que $f(x) - x = \dfrac{(x - ${p})(x - ${q})}{${K}}$.

La suite $(u_n)$ vérifie $u_0 = ${u0}$ et $u_{n+1} = f(u_n)$. **Quelle est sa limite ?**

*Écrire un nombre, ou +∞.*`, answer: inf ? '+∞' : String(p), placeholder: 'Un nombre ou +∞',
hint1: r`Place $u_0$ par rapport aux deux points fixes. Quel est le signe de $f(x) - x$ dans cette zone ?`, hint2: r`${inf ? r`Si la suite convergeait, sa limite serait un point fixe. Compare avec $u_0$.` : r`Montre par récurrence que la suite reste dans l'intervalle, qu'elle est monotone, puis que sa limite est un point fixe.`}`,
solution: [r`**Intervalle.** $f$ est croissante, $f(${p}) = ${p}$ et $f(0) = ${fr(c0n, c0d)} \ge 0$ : par récurrence, $0 \le u_n \le ${p}$.

**Monotonie.** Pour $0 \le x \le ${p}$, $f(x) - x \ge 0$ (les deux facteurs sont négatifs) : la suite est croissante.

**Limite.** Croissante et majorée, elle converge. $f$ est continue, donc la limite est un point fixe de $[0 ; ${p}]$ : c'est $${p}$.`,
r`**Intervalle.** $f$ est croissante, $f(${p}) = ${p}$ et $f(${q}) = ${q}$ : par récurrence, $${p} \le u_n \le ${q}$.

**Monotonie.** Pour $${p} \le x \le ${q}$, $f(x) - x \le 0$ : la suite est décroissante, donc $u_n \le u_0 = ${u0} < ${q}$.

**Limite.** Décroissante et minorée, elle converge vers un point fixe inférieur ou égal à $${u0}$ : c'est $${p}$, pas $${q}$.`,
r`**Monotonie.** Pour $x > ${q}$, $f(x) - x > 0$. Comme $f$ est croissante et $f(${q}) = ${q}$, tous les termes restent supérieurs à $${q}$ : la suite est croissante.

**Par l'absurde.** Si elle convergeait, sa limite serait un point fixe supérieur ou égal à $u_0 = ${u0}$. Il n'y en a pas, car les points fixes sont $${p}$ et $${q}$.

Croissante et non convergente, la suite n'est pas majorée : elle tend vers $+\infty$.`][zone]
});
};
const rangGaranti03 = () => {
const [k, base] = pick([[r`\dfrac{1}{2}`, 2], [r`\dfrac{1}{3}`, 3], [r`\dfrac{1}{5}`, 5], [r`\dfrac{1}{10}`, 10], [r`\dfrac{1}{4}`, 4]]), e = pick([2, 3, 4, 6]), c = pick([1, 1, 2, 5]), M = c * 10 ** e; let n = 0; while (base ** n < M) n++;
const aide = { 2: r`$2^{10} = 1\,024$`, 3: r`$3^5 = 243$ et $3^7 = 2\,187$`, 5: r`$5^4 = 625$ et $5^5 = 3\,125$`, 10: r`les puissances de $10$`, 4: r`$4^5 = 1\,024$` }[base];
return exo({
title: 'Rang garanti par une majoration', skill: 'Exploiter une vitesse de convergence',
statement: r`Avec l'inégalité des accroissements finis, on a montré que, pour tout $n$, $|u_n - \ell| \le ${c === 1 ? '' : c}\left(${k}\right)^n$.

**Quel est le plus petit entier $n$ pour lequel cette majoration garantit $|u_n - \ell| \le 10^{-${e}}$ ?**`, answer: String(n), placeholder: 'Un entier',
hint1: r`Transforme l'inégalité pour comparer une puissance de $${base}$ à $${nb(M)}$.`, hint2: r`Sans calculatrice, pars de ${aide}.`,
solution: r`On cherche le plus petit $n$ tel que $\dfrac{${c}}{${base}^n} \le \dfrac{1}{10^{${e}}}$, c'est-à-dire $${base}^n \ge ${nb(M)}$.

$${n === 2 ? base : `${base}^{${n - 1}} = ${nb(base ** (n - 1))}`} < ${nb(M)}$ et $${base}^{${n}} = ${nb(base ** n)} \ge ${nb(M)}$. La réponse est $n = ${n}$.

C'est une garantie : la suite peut être assez proche de $\ell$ plus tôt.`
});
};
const serieExpo03 = (tier) => {
const x = rnd(2, 5), a = rnd(1, 4), b = rnd(-3, 5, [0]), carre = tier === 4, K = carre ? a * (x * x + x) + b : a * x + b, t = carre ? `${co(a)}n^2 ${pm(b)}` : `${co(a)}n ${pm(b)}`;
return exo({
title: 'Somme d\'une série exponentielle', skill: 'Se ramener à la série exponentielle',
statement: r`La somme $\displaystyle S = \sum_{n=0}^{+\infty} (${t})\,\dfrac{${x}^n}{n!}$ s'écrit $S = K e^{${x}}$, avec $K$ entier.

**Donne $K$.**`, answer: String(K), placeholder: 'Un entier',
hint1: carre ? r`Sépare la somme. Pour le terme en $n^2$, écris $n^2 = n(n - 1) + n$.` : r`Sépare la somme en deux séries convergentes.`, hint2: r`Pour $n \ge 1$, $n\,\dfrac{x^n}{n!} = x\,\dfrac{x^{n-1}}{(n-1)!}$ : après un changement d'indice, on retrouve $x e^x$.${carre ? r` De même, $\displaystyle\sum n(n-1)\dfrac{x^n}{n!} = x^2e^x$.` : ''}`,
solution: r`On sait que $\displaystyle\sum_{n=0}^{+\infty} \dfrac{x^n}{n!} = e^x$ pour tout réel $x$. Ici, $x = ${x}$.

• $\displaystyle\sum_{n=0}^{+\infty} n\,\dfrac{${x}^n}{n!} = ${x}\sum_{n=1}^{+\infty} \dfrac{${x}^{n-1}}{(n-1)!} = ${x}e^{${x}}$.${carre ? r`
• $\displaystyle\sum_{n=0}^{+\infty} n(n-1)\,\dfrac{${x}^n}{n!} = ${x}^2\sum_{n=2}^{+\infty} \dfrac{${x}^{n-2}}{(n-2)!} = ${x * x}e^{${x}}$.
• Comme $n^2 = n(n-1) + n$, $\displaystyle\sum_{n=0}^{+\infty} n^2\,\dfrac{${x}^n}{n!} = (${x * x} + ${x})e^{${x}} = ${x * x + x}e^{${x}}$.` : ''}

Par linéarité, $S = \left(${a === 1 ? '' : a + r` \times `}${carre ? x * x + x : x} ${pm(b)}\right)e^{${x}} = ${K}e^{${x}}$, donc $K = ${K}$.`
});
};
const VRAI03 = [
[r`Toute suite croissante et majorée converge.`, r`C'est le théorème de la limite monotone.`],
[r`Si $(u_{2n})$ et $(u_{2n+1})$ convergent vers le même réel $\ell$, alors $(u_n)$ converge vers $\ell$.`, r`Tous les rangs sont pairs ou impairs : c'est la propriété du cours.`],
[r`Si la série $\sum u_n$ converge, alors $u_n \to 0$.`, r`$u_n = S_n - S_{n-1}$, et ces deux sommes partielles ont la même limite.`],
[r`Si $|u_n| \le \dfrac{1}{n^2}$ pour tout $n \ge 1$, alors la série $\sum u_n$ converge.`, r`Par comparaison, $\sum |u_n|$ converge. La convergence absolue entraîne la convergence.`],
[r`Si $u_n \ge 0$, $v_n > 0$ et $u_n \sim v_n$, alors les séries $\sum u_n$ et $\sum v_n$ sont de même nature.`, r`C'est le critère d'équivalence, valable pour des termes positifs.`],
[r`Si $0 \le u_n \le v_n$ pour tout $n$ et si $v_n \to 0$, alors $u_n \to 0$.`, r`C'est le théorème des gendarmes, avec la suite nulle à gauche.`]
];
const FAUX03 = [
[r`Si $u_n \to 0$, alors la série $\sum u_n$ converge.`, r`$\dfrac{1}{n} \to 0$, mais la série harmonique $\sum \dfrac{1}{n}$ diverge.`],
[r`Une suite croissante et majorée par $5$ converge vers $5$.`, r`Elle converge vers un réel inférieur ou égal à $5$. Par exemple, $2 - \dfrac{1}{n} \to 2$.`],
[r`Si $u_{n+1} - u_n \to 0$, alors $(u_n)$ converge.`, r`Pour $u_n = \ln n$, $u_{n+1} - u_n = \ln\left(1 + \frac{1}{n}\right) \to 0$, mais $u_n \to +\infty$.`],
[r`Si $u_n \sim v_n$, alors $u_n - v_n \to 0$.`, r`$n^2 + n \sim n^2$, mais la différence est $n$, qui tend vers $+\infty$.`],
[r`Toute suite bornée converge.`, r`$(-1)^n$ reste entre $-1$ et $1$ et n'a pas de limite.`],
[r`Si $u_n < v_n$ pour tout $n$ et si les deux suites convergent, alors $\lim u_n < \lim v_n$.`, r`À la limite, l'inégalité devient large : $0 < \dfrac{1}{n}$ pour $n \ge 1$, et les deux limites valent $0$.`]
];
const juger03 = () => juger({
titre: 'Suites et séries : juger des affirmations', competence: 'Distinguer un théorème de sa réciproque', sujet: r`$(u_n)$ et $(v_n)$ sont des suites réelles.`,
vrais: VRAI03, faux: FAUX03, indice: 'Pour chaque affirmation, cherche une suite simple qui la mettrait en défaut.', indice2: r`Essaie $\dfrac{1}{n}$, $\ln n$, $(-1)^n$ et $n^2 + n$.`
});
const ordre03 = () => pick([
() => preuve({
titre: 'un encadrement par récurrence', sujet: r`La suite $(u_n)$ vérifie $u_0 = 0$ et $u_{n+1} = \sqrt{u_n + 2}$. On veut démontrer que $0 \le u_n \le 2$ pour tout $n$, en commençant par l'initialisation.`,
etapes: [
r`**Initialisation.** $u_0 = 0$ est bien compris entre $0$ et $2$.`,
r`**Hérédité.** On fixe un entier $n$ tel que $0 \le u_n \le 2$.`,
r`On ajoute $2$ à chaque membre de cet encadrement : $2 \le u_n + 2 \le 4$.`,
r`La fonction racine carrée est croissante, donc $\sqrt 2 \le \sqrt{u_n + 2} \le 2$.`,
r`Comme $\sqrt 2 \ge 0$, on obtient $0 \le u_{n+1} \le 2$ : la propriété est vraie au rang suivant. Elle est donc vraie pour tout $n$ par récurrence.`
],
retenir: r`Pour $u_{n+1} = f(u_n)$, on applique les opérations de $f$ une par une à l'encadrement de $u_n$.`
}),
() => preuve({
titre: 'le terme d\'une série convergente', sujet: r`On note $S_n$ les sommes partielles de la série $\sum u_n$. On veut démontrer que si la série converge, alors $u_n \to 0$.`,
etapes: [
r`On suppose que la série converge : $S_n$ tend vers un réel $S$.`,
r`La suite décalée $(S_{n-1})$ tend alors vers ce même réel $S$.`,
r`Or, pour $n \ge 1$, $u_n = S_n - S_{n-1}$ : le terme $u_n$ est la différence de ces deux suites convergentes.`,
r`En passant à la limite dans cette différence, $u_n \to S - S = 0$.`
],
retenir: r`On utilise surtout la contraposée : si $u_n$ ne tend pas vers $0$, la série diverge.`
}),
() => preuve({
titre: 'la divergence de la série harmonique', sujet: r`On note $H_n = 1 + \dfrac{1}{2} + \dots + \dfrac{1}{n}$. On veut démontrer que la série harmonique diverge.`,
etapes: [
r`On suppose, par l'absurde, que $H_n$ tend vers un réel $H$.`,
r`Alors $H_{2n}$ tend aussi vers $H$, donc la différence $H_{2n} - H_n$ tend vers $0$.`,
r`Or cette différence est égale à $\dfrac{1}{n+1} + \dots + \dfrac{1}{2n}$. Elle comporte $n$ termes, tous supérieurs ou égaux à $\dfrac{1}{2n}$.`,
r`Ces $n$ termes ont donc une somme supérieure ou égale à $n \times \dfrac{1}{2n} = \dfrac{1}{2}$.`,
r`En passant à la limite dans l'inégalité $H_{2n} - H_n \ge \dfrac{1}{2}$, on obtient $0 \ge \dfrac{1}{2}$ : c'est absurde.`
],
retenir: r`Le terme $\dfrac{1}{n}$ tend vers $0$, et pourtant la série diverge : la condition $u_n \to 0$ est nécessaire, pas suffisante.`
})
])();
const erreurSuite03 = () => {
const [n, d] = pick([[1, 2], [1, 3], [2, 3], [3, 4], [1, 4]]), l = d * rnd(1, 5), b = l * (d - n) / d, u0 = l + rnd(-5, 6, [0, -l]), faux = pick([1, 3, 4]), l1 = faux === 1 ? -l : l, v0 = faux === 3 ? u0 : u0 - l1, q = r`\left(${fr(n, d)}\right)^n`;
return G._errorQuestion({
sujet: 'suite arithmético-géométrique', competence: 'Contrôler les étapes d\'une méthode',
intro: r`La suite $(u_n)$ vérifie $u_0 = ${u0}$ et $u_{n+1} = ${fr(n, d)}u_n + ${b}$. Un étudiant cherche $u_n$.`,
lignes: [r`L'équation $\ell = ${fr(n, d)}\ell + ${b}$ a pour solution $\ell = ${l1}$.`, r`La suite $v_n = u_n - \ell$ est géométrique de raison $${fr(n, d)}$.`, r`Son premier terme est $v_0 = ${v0}$.`, r`Donc, pour tout $n$, $u_n = ${v0} \times ${q} ${faux === 4 ? pm(-l1) : pm(l1)}$.`],
fausse: faux, pourquoi: { 1: r`$${fr(d - n, d)}\ell = ${b}$ donne $\ell = ${l}$, et non $${-l}$.`, 3: r`$v_0 = u_0 - \ell = ${u0} - ${l} = ${u0 - l}$ : il ne faut pas oublier de retrancher $\ell$.`, 4: r`$u_n = v_n + \ell$ : on **ajoute** $\ell = ${l}$ pour revenir à $u_n$.` }[faux],
correction: r`$\ell = ${l}$, $v_0 = ${u0 - l}$, donc $u_n = ${u0 - l} \times ${q} + ${l}$. Pour $n = 0$, on retrouve bien $${u0}$.`,
indice: r`Contrôle la dernière formule avec $n = 0$, puis remonte.`, indice2: r`$v_n = u_n - \ell$, donc $v_0 = u_0 - \ell$ et $u_n = v_n + \ell$.`
}, 'veto-03', 3);
};
const auxiliaire03 = () => {
const c = rnd(1, 4), a = rnd(1, 5), n = pick([5, 10, 20, 50, 100]), u0 = r`${c === 1 ? '1' : fr(1, c)}`;
return exo({
title: 'Suite auxiliaire inverse', skill: 'Transformer une suite homographique en suite arithmétique',
statement: r`Dans une population, la fréquence d'un gène évolue selon $u_{n+1} = \dfrac{u_n}{1 + ${co(a)}u_n}$, avec $u_0 = ${u0}$. On admet que $u_n > 0$ pour tout $n$.

**Calcule $u_{${n}}$.**${IRR}`, answer: qa(1, c + a * n), placeholder: 'Fraction irréductible',
hint1: r`Pose $v_n = \dfrac{1}{u_n}$ et calcule $v_{n+1}$.`, hint2: r`$v_{n+1} = \dfrac{1 + ${co(a)}u_n}{u_n} = v_n + ${a}$ : la suite $(v_n)$ est arithmétique.`,
solution: r`On pose $v_n = \dfrac{1}{u_n}$, possible car $u_n > 0$. Alors $v_{n+1} = \dfrac{1 + ${co(a)}u_n}{u_n} = \dfrac{1}{u_n} + ${a} = v_n + ${a}$.

$(v_n)$ est arithmétique de raison $${a}$ et de premier terme $v_0 = ${c}$, donc $v_n = ${c} + ${co(a)}n$ et $u_n = \dfrac{1}{${c} + ${co(a)}n}$.

$u_{${n}} = \dfrac{1}{${c} + ${a * n}} = ${fr(1, c + a * n)}$. La fréquence tend vers $0$, mais lentement.`
});
};
const bevertonHolt03 = () => {
const R = rnd(2, 6), M = pick([10, 20, 50, 100, 200]), K = M * (R - 1);
return exo({
title: 'Modèle de Beverton-Holt : effectif limite', skill: 'Étudier une suite avec v_n = 1/u_n',
statement: r`L'effectif $N_n$ d'une population de poissons, l'année $n$, vérifie $N_{n+1} = \dfrac{${R}N_n}{1 + \dfrac{N_n}{${M}}}$, avec $N_0 > 0$.

On pose $v_n = \dfrac{1}{N_n}$. **Vers quel nombre la suite $(N_n)$ tend-elle ?**`, answer: String(K), placeholder: 'Un entier',
hint1: r`Exprime $v_{n+1}$ en fonction de $v_n$ : tu obtiens une suite arithmético-géométrique.`, hint2: r`$v_{n+1} = \dfrac{1}{${R}}v_n + \dfrac{1}{${R * M}}$. Cherche sa limite, puis reviens à $N_n$.`,
solution: r`$v_{n+1} = \dfrac{1 + N_n/${M}}{${R}N_n} = \dfrac{1}{${R}}v_n + \dfrac{1}{${R * M}}$ : c'est une suite arithmético-géométrique de raison $\dfrac{1}{${R}}$, comprise entre $-1$ et $1$.

Sa limite vérifie $\ell = \dfrac{1}{${R}}\ell + \dfrac{1}{${R * M}}$. On multiplie par $${R * M}$ : $${R * M}\ell = ${M}\ell + 1$, donc $\ell = \dfrac{1}{${K}}$.

Comme $\ell \neq 0$, $N_n = \dfrac{1}{v_n} \to ${K}$. **Contrôle.** $\dfrac{${R} \times ${K}}{1 + ${K}/${M}} = \dfrac{${R * K}}{${R}} = ${K}$ : c'est bien un effectif d'équilibre.`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_veto-03'(tier) {
return tire(tier, { 1: [pointFixe03, caracteristique03, equivalent03, escalier03], 2: [seuil03, croissances03, constantes03, escalier03, juger03], 3: [limitePointsFixes03, rangGaranti03, serieExpo03, juger03, ordre03, erreurSuite03], 4: [auxiliaire03, bevertonHolt03, serieExpo03, ordre03, limitePointsFixes03] });
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["veto-03"] = "2dfd20";
