// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL1.js, js/complementsL1b.js, js/complementsL1c.js : ne pas modifier.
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
const point = (X, Y, x, y, color = ROUGE) => `<circle cx="${X(x)}" cy="${Y(y)}" r="3.6" fill="${color}"/>`;
const vir = (x) => String(+x.toFixed(6)).replace('.', ',');
const dominantSUI = () => {
const a = rnd(2, 9), c = rnd(2, 9, [a]), q = rnd(2, 5), k = rnd(2, 4), b = rnd(1, 9), d = rnd(1, 9);
const n1 = `n^${k}`, p = `${q}^n`, bn = lin([[b, n1]]);
if (rnd(0, 1)) return exo({
title: 'Limite par le terme dominant', skill: 'Utiliser les croissances comparées',
statement: r`Soit $u_n = \dfrac{${a} \times ${p} + ${bn}}{${c} \times ${p} - ${lin([[d, 'n']])}}$.

**Quelle est la limite de $(u_n)$ ?**

*Donner un entier ou une fraction irréductible.*`,
answer: ft(a, c), placeholder: 'Ex. : 3/4',
hint1: 'Cherche le terme le plus fort au numérateur, puis au dénominateur.', hint2: r`Une suite géométrique de raison $${q} > 1$ l'emporte sur toute puissance de $n$ : mets $${p}$ en facteur en haut et en bas.`,
solution: r`On met $${p}$ en facteur : $u_n = \dfrac{${a} + ${b === 1 ? '' : b}\frac{${n1}}{${p}}}{${c} - ${d === 1 ? '' : d}\frac{n}{${p}}}$.

Par croissances comparées, $\frac{${n1}}{${p}} \to 0$ et $\frac{n}{${p}} \to 0$. Donc $u_n \to ${fr(a, c)}$.`
});
const [bas, regle] = pick([['n!', r`la factorielle l'emporte sur les suites géométriques`], [`${q + 1}^n`, r`la suite géométrique de plus grande raison l'emporte`]]);
return exo({
title: 'Limite par le terme dominant', skill: 'Utiliser les croissances comparées',
statement: r`Soit $u_n = ${c} + \dfrac{${a} \times ${p} + ${bn}}{${bas}}$.

**Quelle est la limite de $(u_n)$ ?**

*Donner un entier.*`,
answer: String(c), placeholder: 'Un entier',
hint1: 'Étudie séparément la limite de la fraction.', hint2: r`Compare $${p}$ et $${bas}$ : ${regle}.`,
solution: r`On coupe la fraction en deux : $\dfrac{${a} \times ${p}}{${bas}}$ et $\dfrac{${bn}}{${bas}}$.

Par croissances comparées, $${p} = o(${bas})$ et $${n1} = o(${bas})$ : les deux morceaux tendent vers $0$. Donc $u_n \to ${c}$.`
});
};
const rangSUI = (bande) => {
const l = rnd(2, 3), e = pick([0.5, 1]), N = rnd(5, 11), s = pick([1, -1]), U = [];
for (let n = 0; n <= 15; n++) {
if (n === N - 1) U.push(l + s * e * 1.5);
else if (n < N) U.push(pick([l + e / 2, l - e / 2, l + 1.5 * e, l - 1.5 * e, l + 1.75, l - 1.75]));
else U.push(l + (n - N < 3 ? pick([1, 0.5]) : 0.5) * e * (n % 2 ? 1 : -1));
}
U[N - 2] = l + pick([0.5, -0.5]) * e;
const fig = repere({
x: [0, 15], y: [0, 5], ux: 24, uy: 38, titre: `Points (n ; u_n) d'une suite : ${U.map((u, n) => `(${n} ; ${vir(u)})`).join(', ')}.${bande ? ` Bande horizontale entre ${vir(l - e)} et ${vir(l + e)}.` : ''}`,
corps: (X, Y) => (bande ? `<rect x="${X(0)}" y="${Y(l + e)}" width="${X(15) - X(0)}" height="${Y(l - e) - Y(l + e)}" fill="${VERT}" fill-opacity="0.15"/>` : '') + `<line x1="${X(0)}" y1="${Y(l)}" x2="${X(15)}" y2="${Y(l)}" stroke="${VERT}" stroke-width="1.4" stroke-dasharray="5 4"/>` + U.map((u, n) => point(X, Y, n, u, BLEU)).join('')
});
return exo({
title: 'Lire un rang N sur un graphique', skill: 'Comprendre la définition de la limite avec ε',
statement: r`Les points de coordonnées $(n, u_n)$ sont placés pour $0 \le n \le 15$. On sait que $(u_n)$ converge vers $\ell = ${l}$ (trait pointillé) et que $|u_n - ${l}| \le ${nb(e)}$ pour tout $n \ge 15$.

${fig}

On prend $\varepsilon = ${nb(e)}$${bande ? ' (la bande colorée)' : ''}. **Quel est le plus petit entier $N$ tel que $|u_n - ${l}| \le ${nb(e)}$ pour tout $n \ge N$ ?**`,
answer: String(N), placeholder: 'Un entier',
hint1: bande ? 'Cherche le dernier point situé hors de la bande.' : r`Repère la bande des points dont l'ordonnée est comprise entre $${nb(l - e)}$ et $${nb(l + e)}$.`, hint2: r`Il faut que **tous** les points soient dans la bande à partir du rang $N$. Un point dans la bande suivi d'un point dehors ne suffit pas.`,
solution: r`La condition s'écrit $${nb(l - e)} \le u_n \le ${nb(l + e)}$.

Le dernier point hors de cette bande a pour abscisse $${N - 1}$ (son ordonnée est $${nb(U[N - 1])}$). Ensuite, tous les points sont dans la bande.

Donc $N = ${N}$. Les points précédents qui sont dans la bande ne changent rien : la condition doit être vraie pour **tout** $n \ge N$.`
});
};
const rangBandeSUI = () => rangSUI(true), rangSansBandeSUI = () => rangSUI(false);
const SUI_BANQUE = [
[r`Toute suite convergente est bornée.`, true, r`Avec $\varepsilon = 1$, les termes sont bornés à partir d'un certain rang $N$, et il n'y a qu'un nombre fini de termes avant.`],
[r`Toute suite croissante et majorée converge.`, true, r`C'est le théorème de la limite monotone.`],
[r`Si $u_{2n} \to 4$ et $u_{2n+1} \to 4$, alors $u_n \to 4$.`, true, r`Tout entier est pair ou impair : ces deux suites extraites contiennent tous les termes.`],
[r`Si $u_n \to 3$, alors $u_n > 2$ à partir d'un certain rang.`, true, r`On prend $\varepsilon = \frac{1}{2}$ : à partir d'un certain rang, $u_n \ge 2{,}5$.`],
[r`Si $|u_n| \to 0$, alors $u_n \to 0$.`, true, r`$-|u_n| \le u_n \le |u_n|$ : on conclut par encadrement.`],
[r`Une suite croissante et non majorée tend vers $+\infty$.`, true, r`Pour tout $A$, un terme dépasse $A$, et tous les suivants aussi.`],
[r`Toute suite bornée converge.`, false, r`$u_n = (-1)^n$ est bornée et diverge.`],
[r`Si $u_{n+1} - u_n \to 0$, alors $(u_n)$ converge.`, false, r`$u_n = \sqrt{n}$ tend vers $+\infty$, et pourtant $\sqrt{n + 1} - \sqrt{n} \to 0$.`],
[r`Si $u_n > 0$ pour tout $n$ et si $u_n \to \ell$, alors $\ell > 0$.`, false, r`$\frac{1}{n + 1} > 0$ tend vers $0$ : une inégalité stricte devient large à la limite.`],
[r`Si $(|u_n|)$ converge, alors $(u_n)$ converge.`, false, r`Pour $u_n = (-1)^n$, $|u_n| = 1$ converge, mais $(u_n)$ diverge.`],
[r`Une suite croissante et majorée par $5$ a pour limite $5$.`, false, r`$1 - \frac{1}{n + 1}$ est croissante et majorée par $5$, mais tend vers $1$.`],
[r`Si $u_nv_n \to 0$, alors $u_n \to 0$ ou $v_n \to 0$.`, false, r`On prend $u_n = 1 + (-1)^n$ et $v_n = 1 - (-1)^n$ : le produit est nul, mais aucune des deux suites ne converge.`],
[r`Une suite qui tend vers $+\infty$ est croissante à partir d'un certain rang.`, false, r`$n + 2(-1)^n$ tend vers $+\infty$, mais passe de $2k + 2$ (rang $2k$) à $2k - 1$ (rang suivant).`]
];
const jugerSUI = () => juger({
titre: 'Limites de suites : juger des affirmations', competence: 'Connaître les théorèmes de convergence et leurs limites', sujet: r`$(u_n)$ et $(v_n)$ sont des suites réelles, $\ell$ est un réel.`,
indice: 'Teste chaque affirmation sur des suites très simples avant de la croire vraie.', indice2: r`Pense à $(-1)^n$, à $\sqrt{n}$ et à $\frac{1}{n + 1}$.`
}, SUI_BANQUE);
const SUI_TEMOINS = [
[r`u_n = (-1)^n`, 1, 0, 1, 0, 0, 0, 0, r`Elle est bornée, prend les valeurs $1$ et $-1$, et diverge.`],
[r`u_n = \dfrac{1}{n + 1}`, 1, 1, 1, 1, 0, 1, 1, r`Elle est strictement positive et tend vers $0$.`],
[r`u_n = \dfrac{1}{2^n}`, 1, 1, 1, 1, 0, 1, 1, r`Elle est strictement positive et tend vers $0$.`],
[r`u_n = \sqrt{n + 1}`, 0, 0, 0, 1, 1, 1, 0, r`Elle tend vers $+\infty$, mais l'écart entre deux termes voisins tend vers $0$.`],
[r`u_n = \ln(n + 2)`, 0, 0, 0, 1, 1, 1, 0, r`Elle tend vers $+\infty$, mais l'écart entre deux termes voisins tend vers $0$.`],
[r`u_n = n + 1`, 0, 0, 0, 0, 1, 1, 0, r`Elle tend vers $+\infty$ et ses termes voisins sont à distance $1$.`],
[r`u_n = (-1)^n n`, 0, 0, 0, 0, 0, 0, 0, r`Elle n'est ni majorée ni minorée et n'a pas de limite.`],
[r`u_n = \cos\left(\dfrac{n\pi}{2}\right)`, 1, 0, 0, 0, 0, 0, 0, r`Elle prend les valeurs $1$, $0$, $-1$, $0$ en boucle ; $|u_n|$ vaut $1$ ou $0$.`],
[r`u_n = 2 + \dfrac{1}{n + 1}`, 1, 1, 1, 1, 0, 1, 0, r`Elle converge vers $2$.`],
[r`u_n = 1 + n + (-1)^n n`, 0, 0, 0, 0, 0, 1, 0, r`Elle vaut $2n + 1$ si $n$ est pair et $1$ si $n$ est impair : elle est non majorée et sans limite.`],
[r`u_n = (-1)^n\left(1 + \dfrac{1}{n + 1}\right)`, 1, 0, 1, 0, 0, 0, 0, r`$|u_n| \to 1$, mais $u_{2n} \to 1$ et $u_{2n+1} \to -1$.`]
];
const SUI_ENONCES = [
['Toute suite bornée converge.', (s) => s[1] && !s[2], 'une suite bornée qui diverge'],
[r`Si $u_{n+1} - u_n \to 0$, alors $(u_n)$ converge.`, (s) => s[4] && !s[2], r`une suite divergente telle que $u_{n+1} - u_n \to 0$`],
[r`Toute suite positive et non majorée tend vers $+\infty$.`, (s) => s[6] && !s[1] && !s[5], r`une suite positive, non majorée, qui ne tend pas vers $+\infty$`],
[r`Si $(|u_n|)$ converge, alors $(u_n)$ converge.`, (s) => s[3] && !s[2], r`une suite divergente telle que $(|u_n|)$ converge`],
['Toute suite convergente à termes strictement positifs a une limite strictement positive.', (s) => s[6] && s[7], r`une suite à termes strictement positifs de limite $0$`]
];
const contreExempleSUI = () => {
const [enonce, test, but] = pick(SUI_ENONCES), bons = G.shuffle(SUI_TEMOINS.filter(test)), autres = G.shuffle(SUI_TEMOINS.filter((s) => !test(s))), k = Math.min(bons.length, rnd(1, 2));
return G._multiQuestion({
titre: 'Reconnaître un contre-exemple : suites', competence: 'Réfuter une affirmation générale', sujet: r`On considère l'affirmation **fausse** : « ${enonce} »

Parmi les suites suivantes, définies pour $n \in \mathbb{N}$, on cherche celles qui en sont des **contre-exemples**. Une proposition est juste si la suite est un contre-exemple.`,
propositions: bons.slice(0, k).concat(autres.slice(0, 4 - k)).map((s) => ({ t: `$${s[0]}$`, v: !!test(s), p: s[8] })),
indice: 'Un contre-exemple vérifie toutes les hypothèses, mais pas la conclusion.', indice2: `On cherche donc ${but}.`
});
};
const equivalentSUI = () => {
const a = rnd(2, 9), b = rnd(2, 7), k = rnd(2, 4);
const [u, C, al, etapes] = pick([
() => [r`\sqrt{n + ${a}} - \sqrt{n}`, [a, 2], [-1, 2], r`On multiplie par la quantité conjuguée : $u_n = \dfrac{${a}}{\sqrt{n + ${a}} + \sqrt{n}}$. Le dénominateur est équivalent à $2\sqrt{n}$, donc $u_n \sim \dfrac{${a}}{2\sqrt{n}}$.`],
() => [r`n^${k} \sin\left(\dfrac{${a}}{n}\right)`, [a, 1], [k - 1, 1], r`$\dfrac{${a}}{n} \to 0$, donc $\sin\left(\dfrac{${a}}{n}\right) \sim \dfrac{${a}}{n}$. On multiplie par $n^${k}$ : $u_n \sim ${k === 2 ? `${a}n` : `${a}n^${k - 1}`}$.`],
() => [r`\dfrac{1}{n} - \dfrac{1}{n + ${a}}`, [a, 1], [-2, 1], r`On réduit au même dénominateur : $u_n = \dfrac{${a}}{n(n + ${a})}$. Comme $n + ${a} \sim n$, $u_n \sim \dfrac{${a}}{n^2}$.`],
() => [r`1 - \cos\left(\dfrac{${a}}{n}\right)`, [a * a, 2], [-2, 1], r`$\dfrac{${a}}{n} \to 0$ et $1 - \cos x \sim \dfrac{x^2}{2}$ quand $x \to 0$. Donc $u_n \sim \dfrac{1}{2} \times \dfrac{${a * a}}{n^2}$.`],
() => [r`(${b}n^2 + n)\ln\left(1 + \dfrac{${a}}{n}\right)`, [a * b, 1], [1, 1], r`$${b}n^2 + n \sim ${b}n^2$ et $\ln\left(1 + \dfrac{${a}}{n}\right) \sim \dfrac{${a}}{n}$. On multiplie les deux équivalents : $u_n \sim ${a * b}n$.`],
() => [r`\sqrt{${b * b}n^2 + ${a}n}\left(e^{\frac{${a}}{n}} - 1\right)`, [a * b, 1], [0, 1], r`$\sqrt{${b * b}n^2 + ${a}n} \sim ${b}n$ et $e^{\frac{${a}}{n}} - 1 \sim \dfrac{${a}}{n}$. Le produit est équivalent à $${b}n \times \dfrac{${a}}{n} = ${a * b}$ : la suite tend vers $${a * b}$.`]
])();
return exo({
title: 'Équivalent de la forme C × n^α', skill: 'Trouver un équivalent simple',
statement: r`Soit $u_n = ${u}$ pour $n \ge 1$. On peut écrire $u_n \sim C\,n^{\alpha}$, avec $C$ et $\alpha$ réels et $C \neq 0$.

**Donner le couple $(C, \alpha)$.**

*Écrire $(C ; \alpha)$, avec des entiers ou des fractions, par exemple (5/3 ; -3).*`,
answer: `(${ft(...C)} ; ${ft(...al)})`, placeholder: '(C ; α)',
hint1: 'Transforme l\'expression pour n\'avoir que des produits ou des quotients, sans différence.', hint2: r`Équivalents utiles quand $x \to 0$ : $\sin x \sim x$, $\ln(1 + x) \sim x$, $e^x - 1 \sim x$, $1 - \cos x \sim \frac{x^2}{2}$. Pour une différence de racines, utilise la quantité conjuguée.`,
solution: r`${etapes}

Donc $C = ${fr(...C)}$ et $\alpha = ${fr(...al)}$.`
});
};
const telescopeSUI = () => {
const p = rnd(1, 3), c = p * rnd(1, 4) + pick([0, 0, 1]), m = p === 1 ? rnd(1, 5) : 1;
const H = Array.from({ length: p }, (_, i) => m + i).reduce(([x, y], v) => [x * v + y, y * v], [0, 1]), K = red(c, p);
const facteur = K[0] === 1 && K[1] === 1 ? '' : fr(c, p), reste = Array.from({ length: p }, (_, i) => (m + i === 1 ? '1' : r`\dfrac{1}{${m + i}}`)).join(' + ');
return exo({
title: 'Limite d\'une somme télescopique', skill: 'Calculer une somme par télescopage',
statement: r`Pour $n \ge ${m}$, on pose $S_n = \displaystyle\sum_{k=${m}}^{n} \dfrac{${c}}{k(k + ${p})}$.

**Quelle est la limite de $(S_n)$ ?**

*Donner un entier ou une fraction irréductible.*`,
answer: ft(c * H[0], p * H[1]), placeholder: 'Ex. : 3/4',
hint1: r`Écris $\dfrac{1}{k(k + ${p})}$ avec $\dfrac{1}{k}$ et $\dfrac{1}{k + ${p}}$.`, hint2: r`$\dfrac{1}{k} - \dfrac{1}{k + ${p}} = \dfrac{${p}}{k(k + ${p})}$. Écris les premiers termes de la somme pour voir ce qui se détruit.`,
solution: r`$\dfrac{1}{k} - \dfrac{1}{k + ${p}} = \dfrac{${p}}{k(k + ${p})}$, donc $\dfrac{${c}}{k(k + ${p})} = ${facteur}\left(\dfrac{1}{k} - \dfrac{1}{k + ${p}}\right)$.

Dans la somme, tout se détruit sauf ${p === 1 ? 'le premier terme positif et le dernier terme négatif' : `les ${p} premiers termes positifs et les ${p} derniers termes négatifs`}. ${p === 1 ? 'Ce dernier tend' : 'Ces derniers tendent'} vers $0$.

La limite est donc $${facteur}\left(${reste}\right) = ${fr(c * H[0], p * H[1])}$.`.replace(/= \\left\(1\\right\) = /, '= ')
});
};
const majorationSUI = () => {
const l = rnd(-3, 5), f = pick([r`\cos n`, r`\sin n`, '(-1)^n']), cas = pick(['n', 'n^2', r`\sqrt{n}`, '2^n']), e = cas === 'n^2' ? 0.01 : pick([0.1, 0.01]);
const C = cas === 'n^2' ? pick([4, 9, 25, 36]) : cas === r`\sqrt{n}` ? rnd(2, 5) : rnd(2, 9), Q = Math.round(C / e);
const N = { n: Q, 'n^2': Math.round(Math.sqrt(Q)), [r`\sqrt{n}`]: Q * Q, '2^n': Math.ceil(Math.log2(Q) - 1e-9) }[cas];
const res = { n: `n \\ge ${nb(Q)}`, 'n^2': r`n^2 \ge ${nb(Q)} \iff n \ge ${N}`, [r`\sqrt{n}`]: r`\sqrt{n} \ge ${nb(Q)} \iff n \ge ${nb(N)}`, '2^n': `2^n \\ge ${nb(Q)}` }[cas], abs = f === '(-1)^n' ? '=' : r`\le`;
return exo({
title: 'Trouver un rang N à partir de ε', skill: 'Majorer |uₙ − ℓ|, puis résoudre une inéquation',
statement: r`Soit $u_n = ${l ? `${l} + ` : ''}\dfrac{${f === '(-1)^n' ? `${C}(-1)^n` : C + f}}{${cas}}$ pour $n \ge 1$. On note $\ell = ${l}$ sa limite.

Majore $|u_n - \ell|$ par une expression simple $g(n)$, qui ne contient plus $${f}$. **Quel est le plus petit entier $N \ge 1$ tel que $g(N) \le ${nb(e)}$ ?**`,
answer: String(N), placeholder: 'Un entier',
hint1: r`Calcule $|u_n - \ell|$, puis utilise $|${f}| ${abs} 1$.`, hint2: r`On obtient $g(n) = \dfrac{${C}}{${cas}}$. Il reste à résoudre $\dfrac{${C}}{${cas}} \le ${nb(e)}$.`,
solution: r`$|u_n - \ell| = \dfrac{${C}|${f}|}{${cas}} \le \dfrac{${C}}{${cas}}$, car $|${f}| ${abs} 1$. On pose donc $g(n) = \dfrac{${C}}{${cas}}$.

$\dfrac{${C}}{${cas}} \le ${nb(e)} \iff ${res}$.${cas === '2^n' ? r` Or $2^{${N - 1}} = ${nb(2 ** (N - 1))}$ et $2^{${N}} = ${nb(2 ** N)}$.` : ''}

Donc $N = ${nb(N)}$. Comme $g$ est décroissante, $|u_n - \ell| \le ${nb(e)}$ pour **tout** $n \ge ${nb(N)}$ : c'est ce que demande la définition.`
});
};
const doubleSUI = () => {
const p = pick([2, 3, -2, 5, -1, 4]), la = rnd(-4, 5, [0]), mu = rnd(-3, 4, [0]), u1 = (la + mu) * p, u2 = (la + 2 * mu) * p * p;
return exo({
title: 'Récurrence d\'ordre 2 à racine double', skill: 'Résoudre une récurrence linéaire d\'ordre 2',
statement: r`Soit $(u_n)$ la suite telle que $u_0 = ${la}$, $u_1 = ${u1}$ et, pour tout $n \in \mathbb{N}$, $u_{n+2} = ${lin([[2 * p, 'u_{n+1}'], [-p * p, 'u_n']])}$.

On peut écrire $u_n = (\lambda + \mu n)\,\rho^n$. **Donner le couple $(\lambda, \mu)$.**

*Écrire $(\lambda ; \mu)$.*`,
answer: `(${la} ; ${mu})`, placeholder: '(λ ; μ)',
hint1: r`Écris l'équation caractéristique et calcule son discriminant.`, hint2: r`La racine double est $\rho = ${p}$. Utilise ensuite $u_0 = \lambda$ et $u_1 = (\lambda + \mu)\rho$.`,
solution: r`L'équation caractéristique est $${lin([[1, r`\rho^2`], [-2 * p, r`\rho`], [p * p, '']])} = 0$, c'est-à-dire $(\rho ${pm(-p)})^2 = 0$. Elle a une racine double : $\rho = ${p}$.

$u_0 = \lambda$, donc $\lambda = ${la}$. $u_1 = (\lambda + \mu) \times ${par(p)} = ${u1}$ donne $\lambda + \mu = ${la + mu}$, donc $\mu = ${mu}$.

**Contrôle.** La relation de récurrence donne $u_2 = ${2 * p * u1 - p * p * la}$, et la formule donne $(\lambda + 2\mu)\rho^2 = ${par(la + 2 * mu)} \times ${p * p} = ${u2}$.`
});
};
const contracteSUI = () => {
const [k1, k2] = pick([[1, 2], [1, 3], [1, 4], [1, 5], [2, 3], [3, 4]]), kt = fr(k1, k2), L = rnd(1, 3), p = rnd(2, 4), a = rnd(0, 4), eps = 10 ** -p, fL = L === 1 ? '' : r`${L} \times `;
let n = 0; while (L * (k1 / k2) ** n > eps * (1 + 1e-12)) n++;
return exo({
title: 'Nombre d\'itérations pour une précision', skill: 'Utiliser l\'inégalité d\'une fonction contractante',
statement: r`$f$ est dérivable sur $I = [${a} ; ${a + L}]$, $f(I) \subset I$ et $|f'(x)| \le ${kt}$ pour tout $x \in I$. $f$ a un point fixe $\ell \in I$. On choisit $u_0 \in I$ et on pose $u_{n+1} = f(u_n)$.

L'inégalité des accroissements finis donne une majoration de $|u_n - \ell|$ en fonction de $n$ et de $|u_0 - \ell|$. De plus, $|u_0 - \ell| \le ${L}$. **Quel est le plus petit entier $n$ pour lequel ces deux majorations garantissent $|u_n - \ell| \le 10^{-${p}}$ ?**`,
answer: String(n), placeholder: 'Un entier',
hint1: r`Montre par récurrence que $|u_n - \ell| \le k^n|u_0 - \ell|$. Que vaut $k$ ?`, hint2: r`Il faut résoudre $${fL}\left(${kt}\right)^n \le 10^{-${p}}$. Essaie des valeurs de $n$, ou utilise $\ln$.`,
solution: r`D'après l'inégalité des accroissements finis, $|u_{n+1} - \ell| = |f(u_n) - f(\ell)| \le ${kt}|u_n - \ell|$. Par récurrence, $|u_n - \ell| \le \left(${kt}\right)^n|u_0 - \ell| \le ${fL}\left(${kt}\right)^n$.

On veut $${fL}\left(${kt}\right)^n \le 10^{-${p}}$, c'est-à-dire $\left(${fr(k2, k1)}\right)^n \ge ${nb(L * 10 ** p)}$, soit $n \ge \dfrac{\ln(${nb(L * 10 ** p)})}{\ln\left(${fr(k2, k1)}\right)} \approx ${nb(Math.round(Math.log(L * 10 ** p) / Math.log(k2 / k1) * 100) / 100)}$.

Le plus petit entier est $n = ${n}$.`
});
};
const SUI_OUTILS = {
enc: 'Un encadrement', mono: 'Le théorème de la limite monotone', ext: 'Deux suites extraites de limites différentes', equi: 'Un équivalent usuel', adj: 'Le théorème des suites adjacentes'
};
const SUI_MESS = {
enc: r`Un encadrement demande deux suites de même limite, l'une plus petite que $u_n$, l'autre plus grande. Les connais-tu ici ?`,
mono: r`Ce théorème demande une suite croissante ou décroissante, et il ne donne pas la valeur de la limite. Suffit-il ici ?`,
ext: r`Deux limites différentes prouvent qu'une suite n'a pas de limite. Est-ce ce que l'on demande ici ?`,
equi: r`Un équivalent usuel sert à lever une forme indéterminée, avec un logarithme, un sinus ou une exponentielle, par exemple. Y en a-t-il une ici ?`,
adj: r`Ce théorème demande deux suites, l'une croissante, l'autre décroissante, dont la différence tend vers $0$. Quelle serait la seconde suite ici ?`
};
const outilSUI = () => {
const a = rnd(2, 9), b = rnd(2, 5);
const [q, bon, faux, why] = pick([
[r`trouver la limite de $u_n = \dfrac{\cos(${a}n)}{n^2 + ${b}}$`, 'enc', ['mono', 'ext', 'equi'], r`$\cos(${a}n)$ n'a pas de limite, mais $-1 \le \cos(${a}n) \le 1$. Donc $|u_n| \le \dfrac{1}{n^2 + ${b}} \to 0$ et $u_n \to 0$.`],
[r`trouver la limite de $u_n = \dfrac{\lfloor ${a}\sqrt{2}\,n \rfloor}{n}$`, 'enc', ['mono', 'ext', 'adj'], r`L'encadrement $x - 1 < \lfloor x \rfloor \le x$ donne, après division par $n$, $${a}\sqrt{2} - \dfrac{1}{n} < u_n \le ${a}\sqrt{2}$. Donc $u_n \to ${a}\sqrt{2}$.`],
[r`montrer que $u_n = \displaystyle\sum_{k=1}^{n} \dfrac{1}{k^2 + ${a}}$ converge, sans calculer sa limite`, 'mono', ['ext', 'adj', 'enc'], r`On ajoute des termes positifs : $(u_n)$ est croissante. De plus, $u_n \le \displaystyle\sum_{k=1}^{n} \dfrac{1}{k^2} \le 2$ : elle est majorée, donc elle converge.`],
[r`montrer que $u_n = \displaystyle\sum_{k=0}^{n} \dfrac{1}{${b}^k + 1}$ converge, sans calculer sa limite`, 'mono', ['ext', 'adj', 'enc'], r`On ajoute des termes positifs : $(u_n)$ est croissante. Elle est majorée par la somme géométrique $\displaystyle\sum_{k=0}^{n} \dfrac{1}{${b}^k} \le ${fr(b, b - 1)}$.`],
[r`montrer que $u_n = (-1)^n\dfrac{n}{n + ${a}}$ diverge`, 'ext', ['mono', 'enc', 'equi'], r`$u_{2n} \to 1$ et $u_{2n+1} \to -1$. Si $(u_n)$ convergeait, ces deux limites seraient égales.`],
[r`montrer que $u_n = \cos\left(\dfrac{2n\pi}{${b}}\right)$ diverge`, 'ext', ['mono', 'enc', 'adj'], r`$u_{${b}n} = \cos(2n\pi) = 1$ et $u_{${b}n + 1} = \cos\left(\dfrac{2\pi}{${b}}\right) \neq 1$ : deux suites extraites ont des limites différentes.`],
[r`trouver la limite de $u_n = n\ln\left(1 + \dfrac{${a}}{n}\right)$`, 'equi', ['mono', 'ext', 'adj'], r`$\dfrac{${a}}{n} \to 0$, donc $\ln\left(1 + \dfrac{${a}}{n}\right) \sim \dfrac{${a}}{n}$ et $u_n \sim ${a}$ : c'est un équivalent usuel. La limite est $${a}$.`],
[r`trouver la limite de $u_n = n^2\left(1 - \cos\dfrac{${a}}{n}\right)$`, 'equi', ['mono', 'ext', 'adj'], r`On utilise l'équivalent $1 - \cos x \sim \dfrac{x^2}{2}$ quand $x \to 0$. Donc $u_n \sim n^2 \times \dfrac{${a * a}}{2n^2}$ : la limite est $${fr(a * a, 2)}$.`]
]);
return qcm({
title: 'Choisir le bon outil pour une suite', skill: 'Choisir un théorème adapté',
statement: r`On veut ${q}.

**Quel est l'outil le plus direct ?**`,
hint1: 'Regarde la forme de la suite : terme qui oscille, somme de termes positifs, forme indéterminée…', hint2: r`Demande-toi ce que l'on doit prouver : une limite connue, une convergence sans connaître la limite, ou une divergence.`, solution: why
}, SUI_OUTILS[bon], faux.map((f) => SUI_OUTILS[f]), faux.map((f) => SUI_MESS[f]));
};
const erreurSUI = () => {
const a = rnd(2, 9);
return fautive(Object.assign({ titre: 'Trouver l\'erreur : limites et équivalents', competence: 'Repérer un calcul interdit avec les limites' }, pick([
() => ({
intro: r`On cherche la limite de $u_n = \sqrt{n^2 + ${2 * a}n} - n$.`, lignes: [r`$n^2 + ${2 * a}n \sim n^2$, donc $\sqrt{n^2 + ${2 * a}n} \sim n$.`, r`On en déduit que $\sqrt{n^2 + ${2 * a}n} - n$ tend vers $0$.`, r`La limite de $(u_n)$ est donc $0$.`], fausse: 2,
indice: 'Vérifie chaque ligne avec une grande valeur de $n$.', indice2: 'A-t-on le droit d\'additionner ou de soustraire des équivalents ?', pourquoi: r`On ne soustrait pas des équivalents : deux suites équivalentes peuvent avoir une différence qui ne tend pas vers $0$.`, correction: r`$u_n = \dfrac{${2 * a}n}{\sqrt{n^2 + ${2 * a}n} + n}$. Le dénominateur est équivalent à $2n$, donc $u_n \to ${a}$.`
}),
() => ({
intro: r`On cherche la limite de $u_n = \left(1 + \dfrac{${a}}{n}\right)^n$.`, lignes: [r`$u_n > 0$ et $\ln(u_n) = n\ln\left(1 + \dfrac{${a}}{n}\right)$.`, r`$\ln\left(1 + \dfrac{${a}}{n}\right) \sim \dfrac{${a}}{n}$.`, r`Donc $\ln(u_n) \to ${a}$.`, r`Donc $u_n \to ${a}$.`], fausse: 4,
indice: 'Relis à quoi se rapporte chaque limite.', indice2: r`Une fois la limite de $\ln(u_n)$ trouvée, comment revient-on à $u_n$ ?`, pourquoi: r`C'est $\ln(u_n)$ qui tend vers $${a}$, pas $u_n$.`, correction: r`L'exponentielle est continue, donc $u_n = e^{\ln(u_n)} \to e^{${a}}$.`
}),
() => ({
intro: r`On compare $e^{n + ${a}}$ et $e^n$.`, lignes: [r`$\dfrac{n + ${a}}{n} \to 1$.`, r`Donc $n + ${a} \sim n$.`, r`En appliquant l'exponentielle, $e^{n + ${a}} \sim e^n$.`], fausse: 3,
indice: r`Calcule directement le quotient $\dfrac{e^{n + ${a}}}{e^n}$.`, indice2: 'On ne compose pas des équivalents avec une fonction.', pourquoi: r`$\dfrac{e^{n + ${a}}}{e^n} = e^{${a}} \neq 1$ : les suites ne sont pas équivalentes.`, correction: r`On a seulement $e^{n + ${a}} = e^{${a}} \times e^n$. Pour que $e^{u_n} \sim e^{v_n}$, il faut $u_n - v_n \to 0$.`
}),
() => ({
intro: r`Soit $u_n = ${a} - \dfrac{1}{n + 1}$. On note $\ell$ sa limite.`, lignes: [r`Pour tout $n \in \mathbb{N}$, $u_n < ${a}$.`, r`$(u_n)$ est croissante et majorée par $${a}$, donc elle converge.`, r`En passant à la limite dans $u_n < ${a}$, on obtient $\ell < ${a}$.`], fausse: 3,
indice: r`Calcule $\ell$ directement.`, indice2: 'Que devient une inégalité stricte quand on passe à la limite ?', pourquoi: r`Une inégalité stricte devient **large** à la limite : on obtient seulement $\ell \le ${a}$.`, correction: r`$\dfrac{1}{n + 1} \to 0$, donc $\ell = ${a}$ : l'égalité est bien possible.`
}),
() => ({
intro: r`Soit $u_0 = ${a}$ et $u_{n+1} = u_n^2$ pour tout $n \in \mathbb{N}$.`, lignes: [r`$f(x) = x^2$ est continue sur $\mathbb{R}$.`, r`Si $(u_n)$ converge vers $\ell$, alors $\ell = \ell^2$.`, r`Les seules limites réelles possibles sont donc $0$ et $1$.`, r`Donc $(u_n)$ converge vers $0$ ou vers $1$.`], fausse: 4,
indice: 'Calcule les premiers termes de la suite.', indice2: r`Résoudre $f(\ell) = \ell$ donne les limites **possibles**. Que faut-il prouver avant ?`, pourquoi: r`On n'a jamais prouvé que la suite converge.`, correction: r`$u_n \ge ${a}$ pour tout $n$, et la suite est croissante. Si elle convergeait, sa limite serait au moins $${a}$ : impossible. Donc $u_n \to +\infty$.`
}),
() => ({
intro: r`On veut un équivalent de $u_n = \sin\left(\dfrac{1}{n}\right) - \dfrac{1}{n} + \dfrac{${a}}{n^2}$.`, lignes: [r`$\sin\left(\dfrac{1}{n}\right) \sim \dfrac{1}{n}$, car $\dfrac{1}{n} \to 0$.`, r`Donc $\sin\left(\dfrac{1}{n}\right) - \dfrac{1}{n} \sim 0$.`, r`Donc $u_n \sim \dfrac{${a}}{n^2}$.`], fausse: 2,
indice: 'Relis la définition de « équivalent ».', indice2: r`Que voudrait dire « $v_n \sim 0$ » ?`, pourquoi: r`On n'écrit jamais $v_n \sim 0$ : cela voudrait dire que $v_n$ est nul à partir d'un certain rang, ce qui est faux ici.`, correction: r`$\sin x = x - \dfrac{x^3}{6} + o(x^3)$, donc $\sin\left(\dfrac{1}{n}\right) - \dfrac{1}{n} = O\left(\dfrac{1}{n^3}\right)$. C'est négligeable devant $\dfrac{${a}}{n^2}$ : le résultat final est juste, mais pas sa justification.`
})
])()));
};
const ordreSUI = () => pick([
() => G._orderQuestion({
titre: 'Ordonner une preuve : une suite convergente est bornée', sujet: r`On veut démontrer que toute suite convergente est bornée.`,
etapes: [r`Soit $(u_n)$ une suite convergente et $\ell$ sa limite. On choisit $\varepsilon = 1$ dans la définition.`, r`Il existe donc un rang $N$ tel que $|u_n - \ell| \le 1$ pour tout $n \ge N$.`, r`Avec l'inégalité triangulaire, cela donne $|u_n| \le |\ell| + 1$ pour ces entiers $n \ge N$.`, r`Il reste à traiter les termes d'indice $n < N$. Ils sont en nombre fini : on note $M$ le plus grand des nombres $|u_0|, \dots, |u_{N-1}|, |\ell| + 1$.`, r`Alors $|u_n| \le M$ pour tout $n \in \mathbb{N}$ : la suite est bornée.`],
retenir: r`La définition ne donne des informations qu'à partir d'un rang $N$. Les premiers termes se traitent à part, car ils sont en nombre fini.`
}),
() => G._orderQuestion({
titre: 'Ordonner une preuve : limite monotone', sujet: r`On veut démontrer qu'une suite $(u_n)$ croissante et majorée converge.`,
etapes: [r`L'ensemble $\{u_n \mid n \in \mathbb{N}\}$ est non vide et majoré.`, r`Il a donc une borne supérieure. On la note $\ell$.`, r`Soit $\varepsilon > 0$. Comme $\ell$ est le plus petit des majorants, $\ell - \varepsilon$ n'est pas un majorant.`, r`Il existe donc un entier $N$ tel que $u_N > \ell - \varepsilon$.`, r`Pour tout $n \ge N$, la croissance donne $\ell - \varepsilon < u_N \le u_n \le \ell$.`, r`Ainsi $|u_n - \ell| \le \varepsilon$ pour tout $n \ge N$ : la suite converge vers $\ell$.`],
retenir: r`La borne supérieure fournit **un** terme proche de $\ell$ ; la croissance y maintient tous les suivants.`
}),
() => G._orderQuestion({
titre: 'Ordonner une preuve : suites adjacentes', sujet: r`$(u_n)$ est croissante, $(v_n)$ est décroissante et $v_n - u_n \to 0$. On veut démontrer que les deux suites ont la même limite.`,
etapes: [r`La suite $w_n = v_n - u_n$ est décroissante et tend vers $0$, donc $w_n \ge 0$ pour tout $n$.`, r`On en déduit $u_0 \le u_n \le v_n \le v_0$ pour tout $n$.`, r`D'après cet encadrement, $(u_n)$ est majorée par $v_0$ et $(v_n)$ est minorée par $u_0$.`, r`Par le théorème de la limite monotone, elles convergent. On note $\ell$ et $\ell'$ leurs limites.`, r`Alors $\ell' - \ell = \lim (v_n - u_n) = 0$, donc $\ell = \ell'$.`],
retenir: r`On prouve d'abord que les deux suites convergent. C'est seulement ensuite qu'on a le droit d'écrire $\ell' - \ell = \lim(v_n - u_n)$.`
}),
() => G._orderQuestion({
titre: 'Ordonner une preuve : moyennes de Cesàro', sujet: r`On suppose que $u_n \to 0$ et on pose $v_n = \dfrac{u_1 + \dots + u_n}{n}$. On veut démontrer que $v_n \to 0$.`,
etapes: [r`Soit $\varepsilon > 0$. Il existe $N$ tel que $|u_k| \le \dfrac{\varepsilon}{2}$ pour tout $k > N$.`, r`Pour $n > N$, on coupe la somme à ce rang : $|v_n| \le \dfrac{|u_1| + \dots + |u_N|}{n} + \dfrac{|u_{N+1}| + \dots + |u_n|}{n}$.`, r`Dans le second morceau, chaque $|u_k|$ est au plus $\dfrac{\varepsilon}{2}$ : ce morceau est au plus $\dfrac{n - N}{n} \times \dfrac{\varepsilon}{2} \le \dfrac{\varepsilon}{2}$.`, r`L'autre morceau s'écrit $\dfrac{C}{n}$ avec $C$ fixe : il est aussi au plus $\dfrac{\varepsilon}{2}$ dès que $n$ dépasse un certain rang $N'$.`, r`Pour $n > \max(N, N')$, on additionne les deux majorations : $|v_n| \le \varepsilon$. Donc $v_n \to 0$.`],
retenir: r`On coupe la somme en deux : un nombre fixe de termes, écrasés par la division par $n$, et des termes tous petits.`
})
])();
const complexesSUI = () => {
const [a, b, m, c, rac] = pick([[1, -1, 3, -1, r`e^{\pm i\frac{\pi}{3}}`], [-1, -1, 3, 1, r`e^{\pm i\frac{2\pi}{3}}`], [2, -2, 4, -4, r`\sqrt{2}\,e^{\pm i\frac{\pi}{4}}`], [2, -4, 3, -8, r`2e^{\pm i\frac{\pi}{3}}`], [-2, -2, 4, -4, r`\sqrt{2}\,e^{\pm i\frac{3\pi}{4}}`], [-2, -4, 3, 8, r`2e^{\pm i\frac{2\pi}{3}}`]]);
const u0 = rnd(1, 5), u1 = rnd(-4, 5, [0]), j = rnd(0, 1), t = Math.abs(c) === 1 ? rnd(20, 700) : rnd(2, 4), N = m * t + j, uj = j ? u1 : u0, res = c ** t * uj;
return exo({
title: 'Récurrence d\'ordre 2 à racines complexes', skill: 'Exploiter la forme exponentielle des racines caractéristiques',
statement: r`Soit $(u_n)$ la suite réelle telle que $u_0 = ${u0}$, $u_1 = ${u1}$ et, pour tout $n \in \mathbb{N}$, $u_{n+2} = ${lin([[a, 'u_{n+1}'], [b, 'u_n']])}$.

**Que vaut $u_{${N}}$ ?**

*Donner un entier.*`,
answer: String(res), placeholder: 'Un entier',
hint1: r`Résous l'équation caractéristique dans $\mathbb{C}$ et écris ses racines sous forme exponentielle.`, hint2: r`Les racines sont $${rac}$. Calcule leur puissance $${m}$-ième : la suite vérifie une relation simple entre $u_{n+${m}}$ et $u_n$.`,
solution: r`L'équation $${lin([[1, r`\rho^2`], [-a, r`\rho`], [-b, '']])} = 0$ a pour racines $${rac}$.

Leur puissance $${m}$-ième est la même : $\rho^{${m}} = ${c}$. Or $u_n$ est une combinaison des deux suites $(\rho^n)$, donc $u_{n+${m}} = ${lin([[c, 'u_n']])}$ pour tout $n$.

$${N} = ${m} \times ${t}${j ? ' + 1' : ''}$, donc $u_{${N}} = ${par(c)}^{${t}}\,u_${j} = ${nb(c ** t)} \times ${par(uj)} = ${nb(res)}$.`
});
};
const cesaroSUI = () => {
const a = rnd(1, 9), c = rnd(2, 7, [a]), b = rnd(1, 9), d = rnd(1, 9), s = pick([1, -1]);
if (rnd(0, 1)) return exo({
title: 'Limite par les moyennes de Cesàro', skill: 'Appliquer le théorème de Cesàro à une suite d\'accroissements',
statement: r`Une suite $(u_n)$ vérifie $u_0 = ${d}$ et, pour tout $n \in \mathbb{N}$, $u_{n+1} - u_n = \dfrac{${lin([[s * a, 'n'], [b, '']])}}{${lin([[c, 'n'], [d, '']])}}$.

**Quelle est la limite de $\left(\dfrac{u_n}{n}\right)$ ?**

*Donner un entier ou une fraction irréductible.*`,
answer: ft(s * a, c), placeholder: 'Ex. : 3/4',
hint1: r`Écris $u_n - u_0$ comme une somme d'accroissements.`, hint2: r`$\dfrac{u_n - u_0}{n}$ est la moyenne des $n$ premiers accroissements : utilise le théorème de Cesàro.`,
solution: r`Les accroissements tendent vers $${fr(s * a, c)}$.

Par télescopage, $\dfrac{u_n - u_0}{n} = \dfrac{1}{n}\displaystyle\sum_{k=0}^{n-1} (u_{k+1} - u_k)$. C'est la moyenne de $n$ termes d'une suite qui tend vers $${fr(s * a, c)}$. D'après le théorème de Cesàro, elle tend vers la même limite.

Comme $\dfrac{u_0}{n} \to 0$, on obtient $\dfrac{u_n}{n} \to ${fr(s * a, c)}$.`
});
return exo({
title: 'Limite d\'une racine n-ième', skill: 'Appliquer le théorème de Cesàro à un logarithme',
statement: r`Une suite $(u_n)$ de réels strictement positifs vérifie, pour tout $n \in \mathbb{N}$, $\dfrac{u_{n+1}}{u_n} = \dfrac{${lin([[a, 'n'], [b, '']])}}{${lin([[c, 'n'], [d, '']])}}$.

**Quelle est la limite de $\left(\sqrt[n]{u_n}\right)$ ?**

*Donner un entier ou une fraction irréductible.*`,
answer: ft(a, c), placeholder: 'Ex. : 3/4',
hint1: r`Pose $v_n = \ln(u_n)$ et étudie $v_{n+1} - v_n$.`, hint2: r`$\ln\left(\sqrt[n]{u_n}\right) = \dfrac{v_n}{n}$ : le théorème de Cesàro donne sa limite.`,
solution: r`On pose $v_n = \ln(u_n)$. Alors $v_{n+1} - v_n = \ln\left(\dfrac{u_{n+1}}{u_n}\right) \to \ln\left(${fr(a, c)}\right)$.

D'après le théorème de Cesàro appliqué à ces accroissements, $\dfrac{v_n}{n} \to \ln\left(${fr(a, c)}\right)$.

Or $\sqrt[n]{u_n} = e^{v_n/n}$, et l'exponentielle est continue. Donc $\sqrt[n]{u_n} \to ${fr(a, c)}$.`
});
};
const parametreSUI = () => {
const c = rnd(1, 4), b = rnd(-3, 5, [0]), a = rnd(-6, 9, [0, b]), k = c * (a - b), cn = lin([[c, 'n']]), fc = c === 1 ? '' : `${c}`, dif = r`a ${pm(-b)}`;
return exo({
title: 'Retrouver un paramètre à partir d\'une limite', skill: 'Lever une forme indéterminée 1^∞',
statement: r`Soit $a$ un réel. Pour $n$ assez grand, on pose $u_n = \left(\dfrac{n + a}{n ${pm(b)}}\right)^{${cn}}$. On sait que $(u_n)$ converge vers $e^{${k}}$.

**Quelle est la valeur de $a$ ?**`,
answer: String(a), placeholder: 'Un entier',
hint1: r`Écris la fraction sous la forme $1 + \dfrac{\cdots}{n ${pm(b)}}$, puis passe au logarithme.`, hint2: r`$\ln(1 + x) \sim x$ quand $x \to 0$. Exprime la limite de $\ln(u_n)$ en fonction de $a$.`,
solution: r`$\dfrac{n + a}{n ${pm(b)}} = 1 + \dfrac{${dif}}{n ${pm(b)}}$. Si $a = ${b}$, la suite est constante, égale à $1$ : cela ne convient pas.

Si $a \neq ${b}$, $\ln(u_n) \sim ${cn} \times \dfrac{${dif}}{n ${pm(b)}}$, donc $\ln(u_n) \to ${fc ? `${fc}(${dif})` : dif}$ et $u_n \to e^{${fc ? `${fc}(${dif})` : dif}}$.

On veut $${fc ? `${fc}(${dif})` : dif} = ${k}$. Donc $${dif} = ${a - b}$, et $a = ${a}$.`
});
};
const comparerSUI = () => {
const a = rnd(2, 9), b = rnd(2, 5), q = rnd(2, 5);
return juger({
titre: 'Équivalents et négligeabilité : juger des affirmations', competence: 'Comparer des suites', sujet: r`Les relations suivantes sont écrites quand $n \to +\infty$.`,
indice: r`Pour $\sim$, calcule la limite du quotient : elle doit valoir $1$. Pour $o$, elle doit valoir $0$.`, indice2: r`Attention aux constantes : $${a}n$ et $n$ ne sont pas équivalentes.`
}, [
[r`$n^2 + ${a}n \sim n^2$`, true, r`Le quotient vaut $1 + \frac{${a}}{n} \to 1$.`],
[r`$\ln(n + ${a}) \sim \ln(n)$`, true, r`$\ln(n + ${a}) = \ln(n) + \ln\left(1 + \frac{${a}}{n}\right)$, et le second terme tend vers $0$ : il est négligeable devant $\ln(n)$.`],
[r`$n^{${10 * a}} = o(${q}^n)$`, true, r`Une suite géométrique de raison $${q} > 1$ l'emporte sur toute puissance de $n$.`],
[r`$${q * 2}^n = o(n!)$`, true, r`La factorielle l'emporte sur toutes les suites géométriques.`],
[r`$\sqrt{n^2 + ${a}} - n \sim \frac{${a}}{2n}$`, true, r`$\sqrt{n^2 + ${a}} - n = \frac{${a}}{\sqrt{n^2 + ${a}} + n}$ et le dénominateur est équivalent à $2n$.`],
[r`$e^{n + ${a}} \sim e^n$`, false, r`Le quotient vaut $e^{${a}} \neq 1$.`],
[r`$\ln(n^${b}) \sim \ln(n)$`, false, r`$\ln(n^${b}) = ${b}\ln(n)$ : le quotient vaut $${b}$.`],
[r`$n! = o(${q * 5}^n)$`, false, r`C'est le contraire : la factorielle l'emporte.`],
[r`$\left(1 + \frac{${a}}{n}\right)^n \sim 1$`, false, r`Cette suite tend vers $e^{${a}}$, pas vers $1$.`],
[r`$(n + ${a})^2 - n^2 \sim ${a * a}$`, false, r`$(n + ${a})^2 - n^2 = ${2 * a}n + ${a * a} \sim ${2 * a}n$.`],
[r`$\ln(n) = o(1)$`, false, r`Être négligeable devant $1$, c'est tendre vers $0$. Or $\ln(n) \to +\infty$.`]
]);
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_L1-SUI'(tier) {
return tire(tier, {
1: [dominantSUI, rangBandeSUI, jugerSUI, contreExempleSUI],
2: [rangSansBandeSUI, equivalentSUI, telescopeSUI, majorationSUI, ordreSUI],
3: [majorationSUI, doubleSUI, contracteSUI, outilSUI, erreurSUI, comparerSUI, ordreSUI, contreExempleSUI],
4: [complexesSUI, cesaroSUI, parametreSUI, ordreSUI, comparerSUI]
});
}
});
const D = r`\displaystyle\int`;
const borne = (b) => (b === 1 ? r`{\,1}` : `{${b}}`);
})();
(window.MathsChapitres = window.MathsChapitres || {})["L1-SUI"] = "93d97c";
