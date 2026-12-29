// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures1ere.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/lyceeFigures2nde.js, js/complementsLycee.js, js/familles/1A1.js, js/familles/1A2.js, js/familles/1A3.js, js/familles/1A4.js, js/familles/1A5.js, js/familles/1A6.js, js/familles/1G1.js, js/familles/1G2.js, js/familles/1G3.js, js/familles/1S1.js, js/familles/1S2.js, js/familles/1S3.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_x1A5rang(tier) {
const a = this.randInt(2, 7) * this.randChoice([-1, 1]); const b = this.randInt(-20, 20); const n = this.randInt(5, 40);
const v = a * n + b;
const un = this.polyX([a, b], 'n');
return this.makeExact('1A5', tier, 'Rang d\'un terme d\'une suite explicite',
'Exploiter la définition explicite d\'une suite',
`La suite $(u_n)$ est définie pour tout entier naturel $n$ par $u_n = ${un}$. Pour quel entier $n$ a-t-on $u_n = ${v}$ ?`,
String(n),
'Résous l\'équation $u_n = ' + v + '$ d\'inconnue $n$, puis vérifie que la solution est un entier naturel.',
`$${un} = ${v}$ équivaut à $${a}n = ${v - b}$.`,
`$${un} = ${v} \\iff ${a}n = ${b === 0 ? v : `${v} ${b > 0 ? '-' : '+'} ${Math.abs(b)} = ${v - b}`} \\iff n = \\frac{${a < 0 ? b - v : v - b}}{${Math.abs(a)}} = ${n}$. C'est bien un entier naturel : $u_{${n}} = ${v}$.`,
{ instruction: 'Saisir un nombre entier.' });
},
_x1A5som(tier) {
const a = this.randNonZero(-2, 2); const b = this.randInt(-5, 5); const c = this.randInt(-6, 6);
const p = this.randInt(3, 4);
const u = (n) => a * n * n + b * n + c;
const vals = Array.from({ length: p + 1 }, (_, n) => u(n));
const S = vals.reduce((s, x) => s + x, 0);
const un = this.polyX([a, b, c], 'n') || '0';
return this.makeExact('1A5', tier, 'Somme des premiers termes d\'une suite',
'Calculer des termes d\'une suite définie explicitement',
`La suite $(u_n)$ est définie pour tout entier naturel $n$ par $u_n = ${un}$. Calculer $u_0 + u_1 + \\dots + u_{${p}}$.`,
String(S),
'Calcule chaque terme en remplaçant $n$ par $0$, $1$, $2$… puis additionne-les.',
`$u_0 = ${vals[0]}$ et $u_1 = ${vals[1]}$.`,
`${vals.map((x, n) => `$u_{${n}} = ${x}$`).join(', ')}. Donc $u_0 + \\dots + u_{${p}} = ${vals.filter((x) => x !== 0).map((x, i) => (i === 0 ? String(x) : this.paren(x))).join(' + ') || '0'} = ${S}$.`,
{ instruction: 'Saisir un nombre entier.' });
},
_x1A5prec(tier) {
const a = this.randChoice([2, 3, -2, 4, -3]); const b = this.randNonZero(-6, 6); const u0 = this.randInt(-5, 5);
const u1 = a * u0 + b; const u2 = a * u1 + b;
const rec = this.poly([[a, 'u_n'], [b, '']]);
return this.makeExact('1A5', tier, 'Retrouver un terme précédent',
'Exploiter une relation de récurrence',
`La suite $(u_n)$ vérifie $u_{n+1} = ${rec}$ pour tout entier naturel $n$, et $u_2 = ${u2}$. Calculer $u_0$.`,
String(u0),
'Utilise la relation avec $n = 1$ pour obtenir une équation d\'inconnue $u_1$, puis avec $n = 0$ pour trouver $u_0$.',
`$u_2 = ${this.poly([[a, 'u_1'], [b, '']])}$, donc $u_1 = ${a < 0 ? `\\frac{${b} - ${this.paren(u2)}}{${-a}}` : `\\frac{${u2} ${b > 0 ? '-' : '+'} ${Math.abs(b)}}{${a}}`} = ${u1}$.`,
`Avec $n = 1$ : $${u2} = ${this.poly([[a, 'u_1'], [b, '']])}$, donc $u_1 = \\frac{${a < 0 ? b - u2 : u2 - b}}{${Math.abs(a)}} = ${u1}$. Avec $n = 0$ : $${u1} = ${this.poly([[a, 'u_0'], [b, '']])}$, donc $u_0 = \\frac{${a < 0 ? b - u1 : u1 - b}}{${Math.abs(a)}} = ${u0}$.`,
{ instruction: 'Saisir un nombre entier.' });
},
_x1A5min(tier) {
const b = this.randInt(5, 16); const c = this.randInt(-10, 30);
const n0 = Math.floor(b / 2);
const m = n0 * n0 - b * n0 + c;
const un = this.polyX([1, -b, c], 'n');
const two = b % 2 === 1;
return this.makeExact('1A5', tier, 'Plus petit terme d\'une suite',
'Étudier le sens de variation d\'une suite à l\'aide de $u_{n+1} - u_n$',
`La suite $(u_n)$ est définie pour tout entier naturel $n$ par $u_n = ${un}$. Déterminer la plus petite valeur prise par les termes de la suite.`,
String(m),
'Étudie le signe de $u_{n+1} - u_n$ pour savoir quand la suite décroît, puis quand elle croît.',
`$u_{n+1} - u_n = (n + 1)^2 - ${b}(n + 1) - n^2 + ${b}n = 2n + 1 - ${b} = 2n - ${b - 1}$.`,
`$u_{n+1} - u_n = 2n - ${b - 1}$. ${two ? `Cette différence est strictement négative pour $n < ${n0}$, nulle pour $n = ${n0}$ et strictement positive pour $n > ${n0}$ : la suite décroît jusqu'au rang $${n0}$, puis $u_{${n0 + 1}} = u_{${n0}}$, puis elle croît.` : `Cette différence est strictement négative pour $n \\le ${n0 - 1}$ et strictement positive pour $n \\ge ${n0}$ : la suite décroît jusqu'au rang $${n0}$, puis elle croît.`} Le plus petit terme est $u_{${n0}} = ${n0}^2 - ${b} \\times ${n0}${c === 0 ? '' : ` ${c < 0 ? '-' : '+'} ${Math.abs(c)}`} = ${m}$.`,
{ instruction: 'Saisir un nombre entier.' });
},
_x1A5var() {
const k = this.randInt(4, 15);
const c = this.randInt(-5, 5);
const n0 = Math.ceil((k - 1) / 2);
return this.makeExact('1A5', 3, 'Rang à partir duquel une suite croît',
'Étudier le sens de variation d\'une suite par le signe de $u_{n+1} - u_n$',
`Soit $u_n = ${this.polyX([1, -k, c], 'n')}$ pour tout $n \\in \\mathbb{N}$. À partir de quel rang $n_0$ a-t-on $u_{n+1} \\ge u_n$ pour tout $n \\ge n_0$ ? Donner le plus petit $n_0$.`,
String(n0),
'Calcule $u_{n+1} - u_n$ en fonction de $n$.',
'$(n + 1)^2 - n^2 = 2n + 1$.',
`$u_{n+1} - u_n = 2n + 1 - ${k} = ${this.polyX([2, 1 - k], 'n')}$, positif ou nul si et seulement si $n \\ge ${this.frac(k - 1, 2)}$. Le plus petit entier qui convient est $n_0 = ${n0}$.`,
{ instruction: 'Saisir un nombre entier.' });
},
_x1A5lim(tier = 2) {
const k = this.randInt(-9, 9);
const c = this.randInt(1, 9);
const p = this.randInt(1, 3);
const sg = this.randChoice([1, -1]);
const den = p === 1 ? 'n + 1' : `n^${p} + 1`;
const fr = `\\dfrac{${c}}{${den}}`;
const uTex = k === 0 ? `${sg > 0 ? '' : '-'}${fr}` : `${k} ${sg > 0 ? '+' : '-'} ${fr}`;
if (tier !== 4) {
return this.makeExact('1A5', tier, 'Conjecturer une limite',
'Conjecturer la limite éventuelle d\'une suite',
`Soit $u_n = ${uTex}$ pour tout $n \\in \\mathbb{N}$. En calculant des termes de rang élevé, conjecturer la limite de $(u_n)$.`,
String(k),
'Repère la partie de $u_n$ qui dépend de $n$ et cherche ce qu\'elle devient quand $n$ devient très grand.',
`Ici, que devient $${fr}$ quand $n$ devient très grand ? Calcule par exemple $u_{100}$ et $u_{1000}$.`,
`Quand $n$ devient grand, le dénominateur devient très grand, donc $${fr}$ se rapproche de $0$ : par exemple $u_{${[1000, 100, 20][p - 1]}} \\approx ${this.dec(k + sg * c / ([1000, 100, 20][p - 1] ** p + 1), 6)}$. On conjecture que $(u_n)$ tend vers $${k}$.`,
{ instruction: 'Saisir la valeur de la limite.' });
}
const m = this.randChoice([2, 3]);
const N = c * 10 ** m;
let n0 = 0;
while (n0 ** p < N) n0++;
const T = (v) => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
const pw = (v) => (p === 1 ? `${v}` : `${v}^${p}`);
const enc = p === 1 ? '' : ` Or $${pw(n0 - 1)} = ${T((n0 - 1) ** p)} < ${T(N)}$ et $${pw(n0)} = ${T(n0 ** p)} \\ge ${T(N)}$.`;
return this.makeExact('1A5', 4, 'Défi : limite conjecturée et seuil',
'Conjecturer une limite puis déterminer un rang à partir duquel les termes en sont proches',
`Soit $u_n = ${uTex}$ pour tout $n \\in \\mathbb{N}$.\n1. Conjecturer la limite $\\ell$ de la suite $(u_n)$.\n2. Déterminer le plus petit entier $n_0$ tel que, pour tout $n \\ge n_0$, $|u_n - \\ell| < 10^{-${m}}$.`,
`(${k};${n0})`,
'Conjecture d\'abord la limite en regardant ce que devient la fraction quand $n$ devient très grand. Écris ensuite l\'écart $|u_n - \\ell|$ et résous l\'inégalité « écart $< 10^{-' + m + '}$ » dans les entiers.',
`Ici, $|u_n - \\ell| = ${fr}$ : l'inégalité à résoudre est $${fr} < 10^{-${m}}$, c'est-à-dire $${den} > ${T(N)}$.`,
`1. Quand $n$ devient grand, $${fr}$ se rapproche de $0$ : on conjecture $\\ell = ${k}$.\n2. Pour tout $n$, $|u_n - ${this.paren(k)}| = ${fr}$, et $${fr} < 10^{-${m}} \\iff ${den} > ${c} \\times 10^{${m}} = ${T(N)} \\iff ${pw('n')} \\ge ${T(N)}$ ($n$ entier).${enc} Comme la fraction diminue quand $n$ augmente, l'inégalité reste vraie pour tout $n \\ge ${T(n0)}$ : $n_0 = ${T(n0)}$.`,
{ instruction: 'Saisir (ℓ ; n0), par exemple (2;150).' });
},
gen_1A5(tier) {
const xq = this._lyX('1A5', tier, [3, 2, 3, 2][tier - 1]);
if (xq) return xq;
const pr = (c, f) => (c === 1 ? String(f) : c === -1 ? `-${f}` : `${c} \\times ${f}`);
const tr = (c, f) => (c === 0 ? '' : ` ${c > 0 ? '+' : '-'} ${Math.abs(c) === 1 ? f : `${Math.abs(c)} \\times ${f}`}`);
if (tier === 1) {
const fam = this.randInt(0, 2);
const k = this.randInt(2, 6);
if (fam === 0) {
const a = this.randNonZero(-3, 3);
const b = this.randInt(-6, 6);
const c = this.randInt(-9, 9);
const v = a * k * k + b * k + c;
return this.makeMcq('1A5', 1, 'Calcul d\'un terme d\'une suite explicite',
"Remplacer $n$ par sa valeur dans $u_n = f(n)$",
`Soit la suite définie pour tout $n \\in \\mathbb{N}$ par $u_n = ${this.polyX([a, b, c], 'n')}$. Calculer $u_{${k}}$.`,
`$u_{${k}} = ${v}$`,
[`$u_{${k}} = ${a * (k - 1) ** 2 + b * (k - 1) + c}$`, `$u_{${k}} = ${a * (k + 1) ** 2 + b * (k + 1) + c}$`, `$u_{${k}} = ${2 * a * k + b * k + c}$`, `$u_{${k}} = ${v + 1}$`],
"Remplace $n$ par l'indice demandé.",
`Calcule $${pr(a, `${k}^2`)}${tr(b, k)}${this._1re_sg(c)}$ en respectant les priorités.`,
`$u_{${k}} = ${pr(a, k * k)}${tr(b, k)}${this._1re_sg(c)} = ${v}$.`
);
}
if (fam === 1) {
const a = this.randNonZero(-4, 5);
const b = this.randInt(-6, 6);
const c = this.randInt(1, 4);
const vs = this.frac(a * k + b, k + c);
return this.makeMcq('1A5', 1, 'Calcul d\'un terme d\'une suite explicite',
"Remplacer $n$ par sa valeur dans $u_n = f(n)$",
`Soit la suite définie pour tout $n \\in \\mathbb{N}$ par $u_n = \\frac{${this.polyX([a, b], 'n')}}{n + ${c}}$. Calculer $u_{${k}}$.`,
`$u_{${k}} = ${vs}$`,
[`$u_{${k}} = ${this.frac(a * (k + 1) + b, k + 1 + c)}$`, `$u_{${k}} = ${this.frac(a * k + b, k)}$`, `$u_{${k}} = ${this.frac(a * k - b, k + c)}$`, `$u_{${k}} = ${this.frac(a * (k - 1) + b, k - 1 + c)}$`],
"Remplace $n$ par l'indice demandé et simplifie la fraction.",
`$u_{${k}} = \\frac{${pr(a, k)}${this._1re_sg(b)}}{${k} + ${c}}$.`,
(() => {
const num = a * k + b, den = k + c;
const raw = num === 0 ? '0' : `${num < 0 ? '-' : ''}\\frac{${Math.abs(num)}}{${den}}`;
return `$u_{${k}} = \\frac{${pr(a, k)}${this._1re_sg(b)}}{${k} + ${c}} = ${raw}${raw === vs ? '' : ` = ${vs}`}$.`;
})()
);
}
const c = this.randNonZero(-3, 5);
const q = this.randChoice([2, 3]);
const b = this.randInt(-5, 5);
const v = c * q ** k + b;
return this.makeMcq('1A5', 1, 'Calcul d\'un terme d\'une suite explicite',
"Remplacer $n$ par sa valeur dans $u_n = f(n)$",
`Soit la suite définie pour tout $n \\in \\mathbb{N}$ par $u_n = ${c === 1 ? '' : c === -1 ? '-' : c + ' \\times '}${q}^n${this._1re_sg(b)}$. Calculer $u_{${k}}$.`,
`$u_{${k}} = ${v}$`,
[`$u_{${k}} = ${c * q * k + b}$`, `$u_{${k}} = ${(c * q) ** k + b}$`, `$u_{${k}} = ${c * q ** (k - 1) + b}$`, `$u_{${k}} = ${c * q ** (k + 1) + b}$`],
"Remplace $n$ par l'indice demandé ; la puissance est prioritaire sur la multiplication.",
c === 1 && b === 0 ? `$${q}^${k}$ est le produit de $${k}$ facteurs égaux à $${q}$.` : `$${q}^${k} = ${q ** k}$.`,
`$u_{${k}} = ${[`${pr(c, `${q}^${k}`)}${this._1re_sg(b)}`, `${pr(c, q ** k)}${this._1re_sg(b)}`, String(v)].filter((s, i, arr) => i === 0 || s !== arr[i - 1]).join(' = ')}$.`
);
}
if (tier === 2) {
const fam = this.randInt(0, 1);
if (fam === 0) {
const a = this.randChoice([2, 3, -1, -2, 2]);
const b = this.randNonZero(-5, 5);
const u0 = this.randInt(-4, 5);
const N = this.randInt(2, 3);
const t = [u0];
for (let i = 0; i < N; i++) t.push(a * t[i] + b);
const rec = this.poly([[a, 'u_n'], [b, '']]);
return this.makeMcq('1A5', 2, 'Suite définie par récurrence',
"Calculer les termes de proche en proche",
`Soit la suite définie par $u_0 = ${u0}$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+1} = ${rec}$. Calculer $u_${N}$.`,
`$u_${N} = ${t[N]}$`,
[`$u_${N} = ${t[N - 1]}$`, `$u_${N} = ${a * N * u0 + b}$`, `$u_${N} = ${a * t[N - 1] - b}$`, `$u_${N} = ${t[N] + a}$`, `$u_${N} = ${a ** N * u0 + b}$`],
"Calcule d'abord $u_1$, puis utilise-le pour obtenir le terme suivant.",
`Commence par $u_1 = ${a === -1 ? (u0 === 0 ? '0' : `-${this.paren(u0)}`) : `${a} \\times ${this.paren(u0)}`} ${this.formatSign(b)}$.`,
t.slice(1).map((v, i) => `$u_${i + 1} = ${a === -1 ? (t[i] === 0 ? '0' : `-${this.paren(t[i])}`) : `${a} \\times ${this.paren(t[i])}`} ${this.formatSign(b)} = ${v}$`).join(', ') + '.'
);
}
const u0 = this.randInt(-3, 5);
const c = this.randInt(-3, 3);
const N = this.randInt(3, 4);
const t = [u0];
for (let i = 0; i < N; i++) t.push(t[i] + 2 * i + c);
const rec = this.poly([[1, 'u_n'], [2, 'n'], [c, '']]);
return this.makeMcq('1A5', 2, 'Suite récurrente dépendant de $n$',
"Calculer les termes de proche en proche",
`Soit la suite définie par $u_0 = ${u0}$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+1} = ${rec}$. Calculer $u_${N}$.`,
`$u_${N} = ${t[N]}$`,
[`$u_${N} = ${t[N - 1]}$`, `$u_${N} = ${t[N] + 2}$`, `$u_${N} = ${u0 + N * c}$`, `$u_${N} = ${t[N] - 2 * N}$`],
"Attention : à chaque étape, $n$ prend la valeur de l'indice du terme précédent.",
`$u_1 = u_0 + 2 \\times 0 ${this.formatSign(c)} = ${t[1]}$.`.replace(' + 0 =', ' ='),
t.slice(1).map((v, i) => `$u_${i + 1} = ${t[i]} + 2 \\times ${i} ${this.formatSign(c)} = ${v}$`.replace(' + 0 =', ' =')).join(', ') + '.'
);
}
if (tier === 3) {
const fam = this.randInt(0, 2);
if (fam === 0) {
const a = this.randNonZero(-3, 3);
const b = this.randInt(-6, 6);
const c = this.randInt(-5, 5);
const ans = this.polyX([2 * a, a + b], 'n');
return this._xa([this.polyPlain([2 * a, a + b], 'n'), 'Écrire $u_{n+1} - u_n$ sous forme développée et réduite.', null, 'developpement'], '1A5', 3, 'Différence de deux termes consécutifs',
"Calculer $u_{n+1} - u_n$",
`Soit $u_n = ${this.polyX([a, b, c], 'n')}$ pour tout $n \\in \\mathbb{N}$. Exprimer $u_{n+1} - u_n$ en fonction de $n$.`,
`$u_{n+1} - u_n = ${ans}$`,
[`$u_{n+1} - u_n = ${this.polyX([2 * a, b], 'n')}$`, `$u_{n+1} - u_n = ${this.polyX([a, a + b], 'n')}$`, `$u_{n+1} - u_n = ${this.polyX([2 * a, a + b + c], 'n')}$`, `$u_{n+1} - u_n = ${this.polyX([2 * a, b - a], 'n')}$`],
"Écris $u_{n+1}$ en remplaçant $n$ par $n + 1$, puis développe.",
"$(n + 1)^2 = n^2 + 2n + 1$.",
`$u_{n+1} = ${a === 1 ? '' : a === -1 ? '-' : a}(n + 1)^2${b === 0 ? '' : ` ${b > 0 ? '+' : '-'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}(n + 1)`}${c === 0 ? '' : ` ${this.formatSign(c)}`}$ ; après développement et soustraction, $u_{n+1} - u_n = ${a === 1 ? '' : a === -1 ? '-' : a}(2n + 1)${b === 0 ? '' : ` ${this.formatSign(b)}`} = ${ans}$.`
);
}
if (fam === 1) {
if (Math.random() < 0.75) {
const SV = ['Strictement croissante', 'Strictement décroissante', 'Constante', 'Ni croissante ni décroissante'];
const cas = this.randChoice([0, 0, 0, 1, 1, 1, 2, 2, 3, 3, 3, 3]);
let u0 = this.randInt(-5, 6); let rec; let pourquoi; let aide = 'Calcule $u_{n+1} - u_n$ : le terme $u_n$ s\'élimine. Étudie ensuite le signe de l\'expression obtenue.';
const signe = cas === 1 ? '-' : '+';
if (cas < 2) {
const c = this.randInt(1, 9); const m = this.randInt(1, 6);
if (Math.random() < 0.5) { rec = `u_n ${signe} ${this.coefStr(m, 'n')} ${signe} ${c}`; pourquoi = `$u_{n+1} - u_n = ${cas ? '-' : ''}${this.coefStr(m, 'n')} ${signe} ${c}$. Comme $n \\geqslant 0$, cette différence est strictement ${cas ? 'négative' : 'positive'}`; }
else { rec = `u_n ${signe} (n - ${m})^2 ${signe} ${c}`; pourquoi = `$u_{n+1} - u_n = ${cas ? '-' : ''}(n - ${m})^2 ${signe} ${c}$. Or $(n - ${m})^2 \\geqslant 0$, donc cette différence est ${cas ? `inférieure ou égale à $-${c}$ : elle est strictement négative` : `supérieure ou égale à $${c}$ : elle est strictement positive`}`; }
pourquoi = `Pour tout $n \\in \\mathbb{N}$, ${pourquoi}. La suite est donc ${SV[cas].toLowerCase()}.`;
} else if (cas === 2) {
const m = this.randInt(2, 6); u0 = this.randNonZero(-5, 6);
rec = `${m}u_n ${u0 > 0 ? '-' : '+'} ${Math.abs((m - 1) * u0)}`; aide = 'Calcule $u_1$, puis $u_2$. Que devient le calcul pour les termes suivants ?';
pourquoi = `$u_1 = ${m} \\times ${u0 < 0 ? `(${u0})` : u0} ${u0 > 0 ? '-' : '+'} ${Math.abs((m - 1) * u0)} = ${u0}$ : on retrouve $u_0$. Si un terme est égal à $${u0}$, le même calcul montre que le suivant l'est aussi. Tous les termes sont donc égaux à $${u0}$ : la suite est constante.`;
} else if (Math.random() < 0.65) {
const m = this.randInt(1, 5); const c = m * this.randInt(1, 5) + this.randInt(0, m - 1); const haut = Math.random() < 0.5; const s = Math.floor(c / m) + 1;
rec = haut ? `u_n + ${this.coefStr(m, 'n')} - ${c}` : `u_n - ${this.coefStr(m, 'n')} + ${c}`;
const D = (n) => (haut ? m * n - c : c - m * n);
pourquoi = `$u_{n+1} - u_n = ${haut ? `${this.coefStr(m, 'n')} - ${c}` : `-${this.coefStr(m, 'n')} + ${c}`}$. Cette différence change de signe : elle vaut $${D(0)}$ pour $n = 0$ et $${D(s)}$ pour $n = ${s}$.\n\nDonc ${haut ? `$u_1 < u_0$ et $u_{${s + 1}} > u_{${s}}$` : `$u_1 > u_0$ et $u_{${s + 1}} < u_{${s}}$`} : la suite n'est ni croissante ni décroissante.`;
} else {
let c; do { u0 = this.randInt(-5, 6); c = this.randInt(1, 9); } while (!u0 || u0 === c || 2 * u0 === c);
rec = `${c} - u_n`; const v = c - u0; aide = 'Calcule $u_1$, $u_2$ et $u_3$, puis compare-les.';
pourquoi = `$u_1 = ${c} - ${u0 < 0 ? `(${u0})` : u0} = ${v}$ et $u_2 = ${c} - ${v < 0 ? `(${v})` : v} = ${u0}$. Donc $u_1 ${v > u0 ? '>' : '<'} u_0$ et $u_2 ${v > u0 ? '<' : '>'} u_1$ : la suite n'est ni croissante ni décroissante.`;
}
return this._Tx(this.makeMcq('1A5', 3, 'Sens de variation d\'une suite récurrente',
"Étudier le signe de $u_{n+1} - u_n$",
`Soit $(u_n)$ définie par $u_0 = ${u0}$ et $u_{n+1} = ${rec}$ pour tout $n \\in \\mathbb{N}$. Quel est le sens de variation de $(u_n)$ ?`,
SV[cas], SV.filter((x) => x !== SV[cas]),
'Compare deux termes consécutifs, pour tout entier naturel $n$ et pas seulement pour les premiers.',
aide, pourquoi
), SV[cas].toLowerCase(), 'Saisir « strictement croissante », « strictement décroissante », « constante » ou « ni croissante ni décroissante ».', [['croissante'], ['décroissante'], ['la suite est constante'], ['non monotone', 'ni croissante, ni décroissante']][cas]);
}
const sgn = this.randChoice([1, -1]);
const k = this.randInt(1, 5);
const c = this.randInt(1, 6);
const add = sgn > 0 ? `${this.coefStr(k, 'n^2')} + ${c}` : `\\frac{${c}}{n + ${k}}`;
const rec = sgn > 0 ? `u_n + ${add}` : `u_n - ${add}`;
const ans = sgn > 0 ? 'Strictement croissante' : 'Strictement décroissante';
const u0 = this.randInt(-5, 5);
return this._Tx(this.makeMcq('1A5', 3, 'Sens de variation d\'une suite récurrente',
"Étudier le signe de $u_{n+1} - u_n$",
`Soit $(u_n)$ définie par $u_0 = ${u0}$ et $u_{n+1} = ${rec}$ pour tout $n \\in \\mathbb{N}$. Quel est le sens de variation de $(u_n)$ ?`,
ans,
[sgn > 0 ? 'Strictement décroissante' : 'Strictement croissante', 'Constante', 'Ni croissante ni décroissante', 'Cela dépend de la valeur de $u_0$'],
"Calcule $u_{n+1} - u_n$ et étudie son signe.",
`$u_{n+1} - u_n = ${sgn > 0 ? add : '-' + add}$.`,
`Pour tout $n \\in \\mathbb{N}$, $u_{n+1} - u_n = ${sgn > 0 ? add : '-' + add}$, qui est strictement ${sgn > 0 ? 'positif' : 'négatif'}. La suite est donc ${ans.toLowerCase()}, quelle que soit la valeur de $u_0$.`
), ans.toLowerCase(), 'Saisir « strictement croissante », « strictement décroissante », « constante » ou « ni croissante ni décroissante ».', [sgn > 0 ? 'croissante' : 'décroissante']);
}
if (Math.random() < 0.8) {
const SV = ['Strictement croissante', 'Strictement décroissante', 'Constante', 'Ni croissante ni décroissante'];
const cas = this.randChoice([0, 0, 0, 1, 1, 1, 2, 2, 3, 3, 3]); const c = this.randInt(2, 9);
let ex; let quo; let pourquoi;
const [a, k] = this.randChoice([[2, 2], [2, 3], [2, 4], [2, 5], [3, 1], [3, 2], [3, 4], [4, 1], [4, 3], [5, 1], [5, 2]]);
const [x, y] = this.randChoice([[2, 3], [3, 4], [2, 5], [3, 5], [4, 7], [5, 6]]);
const deux = Math.random() < 0.65;
const pos = `$${a}(n + ${k}) - (n + ${k + 1}) = ${this.coefStr(a - 1, 'n')} + ${a * k - k - 1}$, qui est strictement positif`;
if (cas === 0) {
if (!deux) { ex = `\\frac{${c} \\times ${y}^n}{${x}^n}`; quo = `\\frac{${y}}{${x}}`; pourquoi = `$${y} > ${x}$`; }
else if (Math.random() < 0.5) { ex = `\\frac{${a}^n}{n + ${k}}`; quo = `\\frac{${a}(n + ${k})}{n + ${k + 1}}`; pourquoi = `le numérateur moins le dénominateur vaut ${pos}`; }
else { ex = `(n + ${k}) \\times ${a}^n`; quo = `\\frac{${a}(n + ${k + 1})}{n + ${k}}`; pourquoi = `$n + ${k + 1} > n + ${k}$ et $${a} > 1$`; }
} else if (cas === 1) {
if (deux) { ex = `\\frac{n + ${k}}{${a}^n}`; quo = `\\frac{n + ${k + 1}}{${a}(n + ${k})}`; pourquoi = `le dénominateur moins le numérateur vaut ${pos}`; } else { ex = `\\frac{${c} \\times ${x}^n}{${y}^n}`; quo = `\\frac{${x}}{${y}}`; pourquoi = `$${x} < ${y}$`; }
} else if (cas === 2) {
if (Math.random() < 0.5) { const b = this.randInt(2, 5); ex = `\\frac{${c} \\times ${b}^{2n}}{${b * b}^n}`; quo = `\\frac{${b}^2}{${b * b}}`; }
else { const [u, v] = this.randChoice([[2, 0.5], [4, 0.25], [5, 0.2], [1.25, 0.8], [2.5, 0.4]]); ex = `${c} \\times ${this.dec(u)}^n \\times ${this.dec(v)}^n`; quo = `${this.dec(u)} \\times ${this.dec(v)}`; }
}
if (cas < 3) {
pourquoi = `Pour tout $n \\in \\mathbb{N}$, $u_n > 0$ et $\\frac{u_{n+1}}{u_n} = ${quo}${cas === 2 ? ' = 1' : ''}$.\n\n${cas === 2 ? `Donc $u_{n+1} = u_n$ pour tout $n$ : la suite est constante. Tous ses termes sont égaux à $u_0 = ${c}$.` : `Ce quotient est strictement ${cas ? 'inférieur' : 'supérieur'} à $1$, car ${pourquoi}. Donc $u_{n+1} ${cas ? '<' : '>'} u_n$ : la suite est ${SV[cas].toLowerCase()}.`}`;
} else {
const [q, h] = this.randChoice([[0.9, 1], [0.9, 2], [0.9, 3], [0.9, 4], [0.9, 5], [0.9, 6], [0.8, 1], [0.8, 2], [0.75, 1], [0.95, 3], [0.95, 5], [0.95, 8]]), M = 60, U = (n) => (n + h) * q ** n;
let n = 0; while (n < M && U(n + 1) >= U(n) * (1 - 1e-12)) n++;
const r = (m) => `\\frac{u_{${m + 1}}}{u_{${m}}} = \\frac{${this.dec(q)} \\times ${m + h + 1}}{${m + h}}`;
ex = `(n + ${h}) \\times ${this.dec(q)}^n`;
pourquoi = `Pour tout $n \\in \\mathbb{N}$, $u_n > 0$ et $\\frac{u_{n+1}}{u_n} = \\frac{${this.dec(q)}(n + ${h + 1})}{n + ${h}}$. Ce quotient n'est pas toujours du même côté de $1$.\n\n• Pour $n = 0$ : $${r(0)} = \\frac{${this.dec(Math.round(q * (h + 1) * 1e6) / 1e6)}}{${h}} > 1$, donc $u_1 > u_0$.\n\n• Pour $n = ${n}$ : $${r(n)} = \\frac{${this.dec(Math.round(q * (n + h + 1) * 1e6) / 1e6)}}{${n + h}} < 1$, donc $u_{${n + 1}} < u_{${n}}$.\n\nLa suite n'est ni croissante ni décroissante.`;
}
return this._Tx(this.makeMcq('1A5', 3, 'Sens de variation par le quotient',
"Comparer $\\frac{u_{n+1}}{u_n}$ à 1 pour une suite à termes strictement positifs",
`Soit $u_n = ${ex}$ pour tout $n \\in \\mathbb{N}$. Quel est le sens de variation de $(u_n)$ ?`,
SV[cas], SV.filter((z) => z !== SV[cas]),
'Les termes sont strictement positifs : écris $\\frac{u_{n+1}}{u_n}$, simplifie, puis compare à $1$.',
'Pour simplifier, utilise $a^{n+1} = a^n \\times a$. Le quotient obtenu dépend-il de $n$ ? Si oui, essaie aussi de grandes valeurs de $n$.',
pourquoi
), SV[cas].toLowerCase(), 'Saisir « strictement croissante », « strictement décroissante », « constante » ou « ni croissante ni décroissante ».', [['croissante'], ['décroissante'], ['la suite est constante'], ['non monotone', 'ni croissante, ni décroissante']][cas]);
}
const c = this.randInt(1, 9);
const q = this.randChoice([2, 3, 5, 0.5, 0.8, 0.9, 1.5, 0.25]);
const ans = q > 1 ? 'Strictement croissante' : 'Strictement décroissante';
return this._Tx(this.makeMcq('1A5', 3, 'Sens de variation par le quotient',
"Comparer $\\frac{u_{n+1}}{u_n}$ à 1 pour une suite à termes strictement positifs",
`Soit $u_n = ${c === 1 ? '' : `${c} \\times `}${this.dec(q)}^n$ pour tout $n \\in \\mathbb{N}$. Quel est le sens de variation de $(u_n)$ ?`,
ans,
[q > 1 ? 'Strictement décroissante' : 'Strictement croissante', 'Constante', 'Ni croissante ni décroissante'],
"Les termes sont strictement positifs : compare $\\frac{u_{n+1}}{u_n}$ à 1.",
`$\\frac{u_{n+1}}{u_n} = ${this.dec(q)}$.`,
`Pour tout $n$, $u_n > 0$ et $\\frac{u_{n+1}}{u_n} = ${this.dec(q)} ${q > 1 ? '>' : '<'} 1$, donc $u_{n+1} ${q > 1 ? '>' : '<'} u_n$ : la suite est ${ans.toLowerCase()}.`
), ans.toLowerCase(), 'Saisir « strictement croissante », « strictement décroissante », « constante » ou « ni croissante ni décroissante ».', [q > 1 ? 'croissante' : 'décroissante']);
}
const fam = this.randInt(0, 1);
if (fam === 0) {
const u0 = this.randInt(1, 9);
const q = this.randChoice([2, 3]);
const S = this.randInt(50, 5000);
let n = 0;
while (u0 * q ** n <= S) n++;
return this.makeMcq('1A5', 4, 'Recherche d\'un seuil',
"Déterminer le plus petit rang $n$ tel que $u_n > S$",
`Soit $u_n = ${u0 === 1 ? '' : `${u0} \\times `}${q}^n$ pour tout $n \\in \\mathbb{N}$. Quel est le plus petit entier $n$ tel que $u_n > ${S}$ ?`,
`$n = ${n}$`,
[`$n = ${n - 1}$`, `$n = ${n + 1}$`, `$n = ${n + 2}$`, `$n = ${Math.max(0, n - 2)}$`],
"Calcule les termes successifs (ou utilise un algorithme de seuil).",
`Par exemple, $u_{${n - 2}} = ${u0 * q ** (n - 2)}$. Continue jusqu'à dépasser le seuil.`,
`$u_{${n - 1}} = ${u0 * q ** (n - 1)} \\le ${S}$ et $u_{${n}} = ${u0 * q ** n} > ${S}$. La suite étant croissante, le plus petit rang est $n = ${n}$.`
);
}
if (fam === 1) {
const u0 = this.randInt(100, 300);
const r = this.randInt(3, 9);
const S = this.randInt(0, u0 - 10);
let n = 0;
while (u0 - r * n >= S) n++;
return this.makeMcq('1A5', 4, 'Recherche d\'un seuil',
"Déterminer le plus petit rang $n$ tel que $u_n < S$",
`Soit $u_n = ${u0} - ${r}n$ pour tout $n \\in \\mathbb{N}$. Quel est le plus petit entier $n$ tel que $u_n < ${S}$ ?`,
`$n = ${n}$`,
[`$n = ${n - 1}$`, `$n = ${n + 1}$`, `$n = ${n + 2}$`, `$n = ${Math.floor((u0 - S) / r) - 1 === n ? n - 2 : Math.floor((u0 - S) / r) - 1}$`],
"Résous l'inéquation $u_n < S$ dans $\\mathbb{N}$.",
`$${u0} - ${r}n < ${S} \\iff n > ${this.frac(u0 - S, r)}$.`,
`$${u0} - ${r}n < ${S} \\iff ${r}n > ${u0 - S} \\iff n > ${this.frac(u0 - S, r)}$. Le plus petit entier qui convient est $n = ${n}$ (vérification : $u_{${n}} = ${u0 - r * n}$ et $u_{${n - 1}} = ${u0 - r * (n - 1)}$).`
);
}
return null;
}
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'1A5': { 1: ['_x1A5rang', '_x1A5som'], 2: ['_x1A5lim', '_x1A5prec'], 3: ['_x1A5var'], 4: ['_x1A5lim', '_x1A5min'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
'use strict';
const L = window.MathsLyceeGenerators;
if (!L) return;
const reg = (ch, tier, name) => {
const t = (L._LYX[ch] = L._LYX[ch] || {});
(t[tier] = t[tier] || []).push(name);
};
const pt = (x, y) => `(${x} ; ${y})`;
const par = (v) => (v < 0 ? `(${v})` : String(v));
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_g1A5walk(N) {
for (;;) {
const ks = [this.randInt(-3, 6)];
for (let i = 1; i < N; i++) ks.push(ks[i - 1] + this.randChoice([-3, -2, -1, 1, 2, 3]));
if (ks.every((k) => k >= -4 && k <= 9)) return ks;
}
},
_g1A5lec() {
const step = this.randChoice([1, 1, 2, 5]);
const ks = this._g1A5walk(7);
const vals = ks.map((k) => k * step);
const fig = this._g1Nuage(vals, step);
const once = vals.map((v, n) => n).filter((n) => vals.filter((v) => v === vals[n]).length === 1 && n > 0);
if (once.length && Math.random() < 0.4) {
const n = this.randChoice(once);
return this.makeExact('1A5', 1, 'Lire un terme sur un nuage de points',
'Lire graphiquement les termes d\'une suite',
`On a représenté ci-dessous les premiers termes d'une suite $(u_n)$ par un nuage de points (axe des ordonnées gradué de $${step}$ en $${step}$).\n${fig}Parmi les termes représentés, pour quel rang $n$ a-t-on $u_n = ${vals[n]}$ ?`,
String(n),
'Le point de rang $n$ a pour coordonnées $(n ; u_n)$ : son abscisse est le rang, son ordonnée la valeur du terme.',
`Cherche le point d'ordonnée $${vals[n]}$, puis lis son abscisse.`,
`Le seul point du nuage d'ordonnée $${vals[n]}$ est le point $${pt(n, vals[n])}$. Donc $u_{${n}} = ${vals[n]}$ : l'entier cherché est $n = ${n}$.`,
{ instruction: 'Saisir un nombre entier.' });
}
const n = this.randInt(1, 6);
return this.makeExact('1A5', 1, 'Lire un terme sur un nuage de points',
'Lire graphiquement les termes d\'une suite',
`On a représenté ci-dessous les premiers termes d'une suite $(u_n)$ par un nuage de points (axe des ordonnées gradué de $${step}$ en $${step}$).\n${fig}Lire la valeur de $u_{${n}}$.`,
String(vals[n]),
'Le point de rang $n$ a pour coordonnées $(n ; u_n)$ : son abscisse est le rang, son ordonnée la valeur du terme.',
`Repère le point d'abscisse $${n}$ (attention, le premier point est celui de rang $0$), puis lis son ordonnée.`,
`Le point d'abscisse $${n}$ est $${pt(n, vals[n])}$, donc $u_{${n}} = ${vals[n]}$.`,
{ instruction: 'Saisir un nombre entier.' });
},
_g1A5sens() {
const kind = this.randChoice(['inc', 'dec', 'V', 'A']);
const N = 7;
const step = this.randChoice([1, 2, 5]);
let ks;
let r = this.randInt(2, 4);
for (;;) {
const d = () => this.randChoice([1, 1, 2, 3]);
ks = [this.randInt(-3, 6)];
for (let i = 1; i < N; i++) {
const upNow = kind === 'inc' || (kind === 'V' && i > r) || (kind === 'A' && i <= r);
ks.push(ks[i - 1] + (upNow ? d() : -d()));
}
if (ks.every((k) => k >= -4 && k <= 10) && Math.max(...ks) - Math.min(...ks) <= 12) break;
}
const vals = ks.map((k) => k * step);
const fig = this._g1Nuage(vals, step);
const S = {
inc: 'La suite $(u_n)$ semble croissante.',
dec: 'La suite $(u_n)$ semble décroissante.',
V: `La suite $(u_n)$ semble décroissante jusqu'au rang $${r}$, puis croissante.`,
A: `La suite $(u_n)$ semble croissante jusqu'au rang $${r}$, puis décroissante.`
};
const good = S[kind];
const sol = {
inc: `Chaque point est plus haut que le précédent : $u_0 < u_1 < \\dots < u_{${N - 1}}$. La suite semble donc croissante.`,
dec: `Chaque point est plus bas que le précédent : $u_0 > u_1 > \\dots > u_{${N - 1}}$. La suite semble donc décroissante.`,
V: `Les points descendent de $u_0 = ${vals[0]}$ jusqu'à $u_{${r}} = ${vals[r]}$, puis remontent : $u_{${r}} < u_{${r + 1}} < \\dots$. La suite semble donc décroissante jusqu'au rang $${r}$, puis croissante.`,
A: `Les points montent de $u_0 = ${vals[0]}$ jusqu'à $u_{${r}} = ${vals[r]}$, puis redescendent : $u_{${r}} > u_{${r + 1}} > \\dots$. La suite semble donc croissante jusqu'au rang $${r}$, puis décroissante.`
}[kind];
return this._xa('keep', '1A5', 3, 'Sens de variation lu sur un nuage de points',
'Conjecturer le sens de variation d\'une suite à partir de sa représentation graphique',
`On a représenté ci-dessous les termes $u_0$ à $u_{${N - 1}}$ d'une suite $(u_n)$ (axe des ordonnées gradué de $${step}$ en $${step}$).\n${fig}Au vu de ces termes, quelle affirmation est exacte ?`,
good, Object.keys(S).filter((key) => key !== kind).map((key) => S[key]),
'Une suite est croissante si chaque terme est supérieur ou égal au précédent : $u_{n+1} \\ge u_n$.',
'Compare la hauteur de chaque point à celle du point précédent, en parcourant le nuage de gauche à droite.',
sol);
}
});
function fig(self, vals, step) { return self._g1Nuage(vals, step); }
reg('1A5', 1, '_g1A5lec');
reg('1A5', 3, '_g1A5sens');
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1A5() {
const f = rnd(2, 4), a = rnd(2, 6), b = rnd(1, 9);
const dev = f === 2 ? `${a}n^2 + ${b + 1}` : f === 3 ? `${a}n^2 + ${a + b}` : `${a}n^2 + ${2 * a}n + ${a + b}`;
return {
type: 'relations', sujet: 'terme suivant d\'une suite', intro: `Soit $u_n = ${a}n^2 + ${b}$ pour tout entier naturel $n$. ${nom()} étudie le sens de variation de la suite.`, fausse: f,
v: { xs: [0, 1, 2, 3, 7], lettre: 'n', dyn: (n) => ({ u_n: a * n * n + b, 'u_{n+1}': a * (n + 1) ** 2 + b }) },
lignes: [`$u_n = ${a}n^2 + ${b}$`, f === 2 ? `$u_{n+1} = ${a}n^2 + ${b} + 1$` : `$u_{n+1} = ${a}(n + 1)^2 + ${b}$`, `$u_{n+1} = ${dev}$`, `$u_{n+1} - u_n = ${f === 2 ? 1 : f === 3 ? a : `${2 * a}n + ${a + 2 * b}`}$`],
pourquoi: f === 2 ? '$u_{n+1}$ est le terme de rang $n + 1$ : on remplace $n$ par $n + 1$ **dans la formule**. Ce n\'est pas $u_n + 1$.'
: f === 3 ? 'Le carré d\'une somme contient un double produit : $(n + 1)^2 = n^2 + 2n + 1$.' : `On soustrait $u_n$ **entier** : le signe $-$ change aussi le signe de $${b}$, donc les constantes s'éliminent.`,
correction: `$u_{n+1} = ${a}(n + 1)^2 + ${b} = ${a}n^2 + ${2 * a}n + ${a + b}$, donc $u_{n+1} - u_n = ${2 * a}n + ${a}$. Cette différence est strictement positive : la suite est strictement croissante.`,
demande: 'Combien vaut $u_2 - u_1$ ?', reponse: 3 * a, cible: String(3 * a),
indice: 'Calcule $u_1$ et $u_2$ avec la formule de $u_n$, puis compare avec ce que donne chaque ligne pour $n = 1$.', indice2: 'Trois calculs à contrôler : le remplacement de $n$ par $n + 1$, le développement du carré, la soustraction.'
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const R = (v) => Math.round(v * 100) / 100;
const nb = (v) => { const x = G.roundNum(v, 8); return Number.isInteger(x) ? G.formatThousands(x) : G.formatDecimal(x); };
const suite = (n, f = (i) => i) => [...Array(n).keys()].map(f);
const ligne = (list) => list.map((x) => `$${nb(x)}$`).join(' ; ');
const exo = (o) => Object.assign({ type: 'exact' }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--fig-rouge, #dc2626)';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R(w)} ${R(h)}" width="${R(w)}" height="${R(h)}" style="width:100%; max-width:${R(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const dot = (x, y, r = 3.6, c = INK) => `<circle cx="${R(x)}" cy="${R(y)}" r="${r}" fill="${c}"/>`;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_1A5(tier) {
const pts = (liste) => liste.map(([x, y]) => dot(x, y, 4)).join('');
const traits = (liste) => liste.map(([a, b, c, d]) => L(a, b, c, d, { w: 2.6 })).join('') + liste.map(([a, b, c, d]) => dot(a, b, 2.2, RED) + dot(c, d, 2.2, RED)).join('');
const E = 15;
const grille = (f) => (n, x, y) => pts(f(n).map(([i, j]) => [x + E * i, y - E * j]));
const lineaires = () => {
const b = rnd(3, 6), seuls = (e) => (e ? `, avec ${e === 1 ? 'un point isolé' : 'deux points isolés'} à côté` : '');
return [
...suite(2, () => rnd(5, 7)).map((m) => ({ u: 'points', q: [0, 3, m], quoi: `une base de ${m} points et trois colonnes de même hauteur`, w: () => E * (m - 1), dessin: grille((n) => suite(m, (i) => [i, 0]).concat(suite(n, (j) => [0, 2, 4].map((i) => [i, j + 1])).flat())) })),
{ u: 'allumettes', q: [0, 3, 1], quoi: 'des carrés accolés en ligne', w: (n) => 26 * n, dessin: (n, x, y) => traits(suite(n + 1, (i) => [x + 26 * i, y, x + 26 * i, y - 26]).concat(suite(n, (i) => [x + 26 * i, y, x + 26 * i + 26, y]), suite(n, (i) => [x + 26 * i, y - 26, x + 26 * i + 26, y - 26]))) },
{ u: 'allumettes', q: [0, 2, 1], quoi: 'des triangles accolés en ligne', w: (n) => 15 * (n + 1), dessin: (n, x, y) => { const S = suite(n + 2, (i) => [x + 15 * i, i % 2 ? y - 26 : y]); return traits(suite(n + 1, (i) => [...S[i], ...S[i + 1]]).concat(suite(n, (i) => [...S[i], ...S[i + 2]]))); } },
{ u: 'allumettes', q: [0, 5, 1], quoi: 'des hexagones accolés en ligne', w: (n) => 26 * n, dessin: (n, x, y) => traits(suite(n, (i) => { const g = x + 26 * i, d = g + 26, m = g + 13; return [[g, y - 7.5, g, y - 22.5], [g, y - 7.5, m, y], [m, y, d, y - 7.5], [g, y - 22.5, m, y - 30], [m, y - 30, d, y - 22.5]]; }).flat().concat([[x + 26 * n, y - 7.5, x + 26 * n, y - 22.5]])) },
{ u: 'points', q: [0, b, 1], quoi: `une étoile à ${b} branches autour d'un point central`, w: (n) => 2 * 13 * n, dessin: (n, x, y) => pts([[x + 13 * n, y - 13 * n]].concat(suite(b, (k) => suite(n, (i) => { const t = 2 * Math.PI * k / b; return [x + 13 * n + 13 * (i + 1) * Math.sin(t), y - 13 * n - 13 * (i + 1) * Math.cos(t)]; })).flat())) },
{ u: 'points', q: [0, 4, 0], quoi: 'le contour d\'un carré', w: (n) => E * n, dessin: (n, x, y) => pts(suite(n + 1, (i) => suite(n + 1, (j) => [i, j])).flat().filter(([i, j]) => i % n === 0 || j % n === 0).map(([i, j]) => [x + E * i, y - E * j])) },
...suite(4, () => { const p = rnd(2, 4), c = rnd(1, 3), e = rnd(0, 2); return { u: 'points', q: [0, p, p * c + e], quoi: `${['deux', 'trois', 'quatre'][p - 2]} rangées de points de même longueur${seuls(e)}`, w: (n) => E * (n + c - 1) + (e ? 24 : 0), dessin: grille((n) => suite(p, (j) => suite(n + c, (i) => [i, j])).flat().concat(suite(e, (j) => [n + c - 1 + 1.6, j]))) }; }),
{ u: 'points', q: [0, 2, 1], quoi: 'deux branches de même longueur, à angle droit', w: (n) => E * n, dessin: grille((n) => suite(n + 1, (i) => [i, 0]).concat(suite(n, (j) => [0, j + 1]))) },
...[rnd(3, 5)].map((m) => ({ u: 'points', q: [0, 2, m], quoi: `une base de ${m} points et deux colonnes de même hauteur`, w: () => E * (m - 1), dessin: grille((n) => suite(m, (i) => [i, 0]).concat(suite(n, (j) => [[0, j + 1], [m - 1, j + 1]]).flat())) })),
{ u: 'points', q: [0, 3, 0], quoi: 'le contour d\'un triangle', w: (n) => E * n, dessin: grille((n) => suite(n + 1, (i) => [i, 0]).concat(suite(n, (j) => [0, j + 1]), suite(n - 1, (i) => [i + 1, n - 1 - i]))) },
{ u: 'points', q: [0, 2, 6], quoi: 'le contour d\'un rectangle de trois points de haut', w: (n) => E * (n + 1), dessin: grille((n) => suite(n + 2, (i) => [[i, 0], [i, 2]]).flat().concat([[0, 1], [n + 1, 1]])) },
{ u: 'points', q: [0, 4, 4], quoi: 'le contour d\'un carré', w: (n) => E * (n + 1), dessin: grille((n) => suite(n + 2, (i) => suite(n + 2, (j) => [i, j])).flat().filter(([i, j]) => i % (n + 1) === 0 || j % (n + 1) === 0)) },
{ u: 'allumettes', q: [0, 5, 1], quoi: 'des maisons accolées en ligne, chacune formée d\'un carré et d\'un toit', w: (n) => 26 * n, dessin: (n, x, y) => traits(suite(n + 1, (i) => [x + 26 * i, y, x + 26 * i, y - 26]).concat(suite(n, (i) => { const g = x + 26 * i; return [[g, y, g + 26, y], [g, y - 26, g + 26, y - 26], [g, y - 26, g + 13, y - 46], [g + 13, y - 46, g + 26, y - 26]]; }).flat())) },
{ u: 'allumettes', q: [0, 5, 2], quoi: 'deux lignes de carrés, l\'une sur l\'autre', w: (n) => 24 * n, dessin: (n, x, y) => traits(suite(n + 1, (i) => [0, 1].map((j) => [x + 24 * i, y - 24 * j, x + 24 * i, y - 24 * j - 24])).flat().concat(suite(n, (i) => [0, 1, 2].map((j) => [x + 24 * i, y - 24 * j, x + 24 * i + 24, y - 24 * j])).flat())) }
];
};
const quadratiques = [
{ u: 'points', q: [0.5, 0.5, 0], quoi: 'un triangle, avec une rangée de plus à chaque étape', w: (n) => E * (n - 1), dessin: (n, x, y) => pts(suite(n, (i) => suite(i + 1, (j) => [x + E * j, y - E * (n - 1 - i)])).flat()), pas: 'On ajoute une rangée, qui compte un point de plus que la précédente : l\'étape $n + 1$ a une rangée de $n + 1$ points de plus.', d: [1, 1] },
...suite(9, () => {
const [a, k, b] = pick([[0, 1, 1], [0, 1, 2], [0, 1, 3], [1, 1, 1], [1, 1, 2], [1, 1, 3], [2, 1, 1], [2, 1, 2], [2, 1, 3], [0, 1, 4], [1, 1, 4], [0, 2, 0], [0, 2, 1], [1, 2, 0], [1, 2, 1], [2, 2, 0], [2, 2, 1]]), e = b > 2 || (k === 2 && b) ? 0 : rnd(0, 2), plus = (c, t) => (t ? `${c} + ${t}` : c), kn = k === 1 ? 'n' : '2n';
const li = plus('n', a), co = plus(kn, b), carre = k === 1 && a === b, forme = carre ? 'un carré' : 'un rectangle', nom = `${forme} de points${e ? `, avec ${e === 1 ? 'un point isolé' : 'deux points isolés'} à côté` : ''}`;
return {
u: 'points', a, k, b, e, q: [k, b + a * k, a * b + e], d: [2 * k, k + b + a * k], quoi: `${nom} ; ${[1, 2, 3].map((n) => `${n + a} ${n + a > 1 ? 'lignes' : 'ligne'} et ${k * n + b} colonnes à l'étape ${n}`).join(', ')}`,
w: (n) => E * (k * n + b - 1) + (e ? 24 : 0), dessin: grille((n) => suite(n + a, (j) => suite(k * n + b, (i) => [i, j])).flat().concat(suite(e, (j) => [k * n + b - 1 + 1.6, j]))),
lignes: `L'étape $n$ est formée ${carre ? 'd\'un carré' : 'd\'un rectangle'} de $${li}$ lignes et $${co}$ colonnes${e ? `, et de $${e}$ ${e > 1 ? 'points isolés' : 'point isolé'}` : ''}`,
produit: `${carre ? `(${li})^2` : `${a ? `(${li})` : 'n'}${b ? `(${co})` : ` \\times ${co}`}`}${e ? ` + ${e}` : ''}`,
pas: `Pour passer de l'étape $n$ à l'étape $n + 1$, on ajoute ${k === 1 ? 'une colonne' : 'deux colonnes'} de $${li}$ points, puis une ligne de $${plus(kn, k + b)}$ points.`
};
})
];
const de = (m) => (m.u === 'points' ? 'de points' : 'd\'allumettes'), combien = (m, n) => `${U(m, n)} ${U(m, n) > 1 ? m.u : 'point'}`;
const U = (m, n) => m.q[0] * n * n + m.q[1] * n + m.q[2];
const expr = (c) => G.formatPoly(c).replace(/x/g, 'n');
const pose = (m) => {
const base = 92; let x = 24, body = '';
[1, 2, 3].forEach((n) => { const w = Math.max(m.w(n), 48); body += m.dessin(n, x + (w - m.w(n)) / 2, base) + T(x + w / 2, base + 26, `Étape ${n}`, { s: 12.5 }); x += w + 34; });
return `On construit un motif avec des ${m.u}. Voici les trois premières étapes ; la construction se poursuit de la même façon.${svg(x - 10, 128, `Motif formé ${de(m)} : ${m.quoi}. Étape 1 : ${combien(m, 1)} ; étape 2 : ${combien(m, 2)} ; étape 3 : ${combien(m, 3)}.`, body)}On note $u_n$ le nombre ${de(m)} de l'étape $n$, pour tout entier $n \\geqslant 1$.`;
};
const debut = (m) => `On compte $u_1 = ${U(m, 1)}$, $u_2 = ${U(m, 2)}$ et $u_3 = ${U(m, 3)}$.`;
const terme = () => {
const lin = Math.random() < 0.6, m = pick(lin ? lineaires() : quadratiques), k = lin ? rnd(5, 9) : rnd(4, 6);
return exo({
title: 'Suite issue d\'un motif : calculer un terme', skill: 'Modéliser un motif géométrique par une suite', statement: `${pose(m)}\n\nCalculer $u_{${k}}$.`, answer: String(U(m, k)),
hint1: `Combien ${de(m)} ajoute-t-on pour passer d'une étape à la suivante ?`, hint2: `Continue les ajouts, étape après étape, jusqu'à l'étape $${k}$.`,
solution: `${debut(m)}\n\n${lin ? `À chaque étape, on ajoute $${m.q[1]}$ ${m.u}. De l'étape $3$ à l'étape $${k}$, on fait $${k - 3}$ ajouts : $${U(m, 3)} + ${k - 3} \\times ${m.q[1]} = ${U(m, k)}$.`
            : `${m.pas}\n\n${suite(k - 3, (i) => `$${U(m, i + 3)} + ${U(m, i + 4) - U(m, i + 3)} = ${U(m, i + 4)}$ à l'étape $${i + 4}$`).join(', puis ')}.`}\n\nDonc $u_{${k}} = ${U(m, k)}$.`
});
};
const raison = () => {
const m = pick(lineaires());
return exo({
title: 'Suite issue d\'un motif : relation de récurrence', skill: 'Établir une relation de récurrence à partir d\'un motif', statement: `${pose(m)}\n\nLa suite $(u_n)$ vérifie une relation de récurrence de la forme $u_{n+1} = u_n + r$. Quelle est la valeur de $r$ ?`, answer: String(m.q[1]),
hint1: 'Compare l\'étape $1$ et l\'étape $2$ : que faut-il ajouter ?', hint2: 'Vérifie que l\'ajout est le même entre l\'étape $2$ et l\'étape $3$.',
solution: `${debut(m)}\n\n$${U(m, 2)} - ${U(m, 1)} = ${m.q[1]}$ et $${U(m, 3)} - ${U(m, 2)} = ${m.q[1]}$ : on ajoute toujours $${m.q[1]}$ ${m.u}.\n\nLa relation est $u_{n+1} = u_n + ${m.q[1]}$, donc $r = ${m.q[1]}$.`
});
};
const ajout = () => {
const m = pick(quadratiques), k = rnd(4, 12), a = U(m, k + 1) - U(m, k);
return exo({
title: 'Suite issue d\'un motif : relation de récurrence', skill: 'Établir une relation de récurrence à partir d\'un motif', statement: `${pose(m)}\n\nCombien de points faut-il ajouter pour passer de l'étape $${k}$ à l'étape $${k + 1}$ ?`, answer: String(a),
hint1: 'Le nombre de points ajoutés change à chaque étape. Regarde où se placent les nouveaux points.', hint2: 'Compte les ajouts entre les étapes dessinées, puis exprime-les en fonction du numéro de l\'étape.',
solution: `${m.pas} On ajoute donc $${expr(m.d)}$ points.\n\nPour $n = ${k}$, on ajoute $${m.d[0] === 1 ? k : `${m.d[0]} \\times ${k}`} + ${m.d[1]} = ${a}$ points.`
});
};
const recurrence = () => {
const m = pick(quadratiques);
if (Math.random() < 0.5) {
const [x, y] = m.d;
return exo({
title: 'Suite issue d\'un motif : relation de récurrence', skill: 'Établir une relation de récurrence à partir d\'un motif', answerType: 'developpement', statement: `${pose(m)}\n\nPour tout entier $n \\geqslant 2$, on a $u_n = u_{n-1} + g(n)$. Exprimer $g(n)$ en fonction de $n$.\n\n*Écrire une expression développée et réduite.*`, answer: expr([x, y - x]),
hint1: 'Le nombre $g(n)$ est ce qu\'on ajoute pour obtenir l\'étape $n$ à partir de l\'étape précédente. Regarde où se placent les nouveaux points.', hint2: 'Exprime en fonction de $n$ le nombre de points ajoutés pour arriver à l\'étape $n$, puis contrôle avec $n = 2$.',
solution: `${m.pas} On ajoute donc $${expr(m.d)}$ points.\n\nIci, on passe de l'étape $n - 1$ à l'étape $n$ : on remplace $n$ par $n - 1$, et $${x === 1 ? '' : x}(n - 1) + ${y} = ${expr([x, y - x])}$. Donc $u_n = u_{n-1} + ${expr([x, y - x])}$.\n\nContrôle avec la figure. ${debut(m)} De l'étape $1$ à l'étape $2$, on ajoute $${U(m, 2)} - ${U(m, 1)} = ${x + y}$ points, ce qui correspond à $n = 2$.`
});
}
return exo({
title: 'Suite issue d\'un motif : relation de récurrence', skill: 'Établir une relation de récurrence à partir d\'un motif', answerType: 'developpement', statement: `${pose(m)}\n\nPour tout entier $n \\geqslant 1$, on a $u_{n+1} = u_n + f(n)$. Exprimer $f(n)$ en fonction de $n$.\n\n*Écrire une expression développée et réduite.*`, answer: expr(m.d),
hint1: 'Le nombre de points ajoutés change à chaque étape. Regarde où se placent les nouveaux points.', hint2: 'Exprime en fonction de $n$ le nombre de points ajoutés pour passer de l\'étape $n$ à l\'étape $n + 1$, puis contrôle avec $n = 1$.',
solution: `${m.pas}\n\nOn ajoute donc $${expr(m.d)}$ points : $u_{n+1} = u_n + ${expr(m.d)}$.\n\nContrôle avec la figure. ${debut(m)} De l'étape $1$ à l'étape $2$, on ajoute $${U(m, 2)} - ${U(m, 1)} = ${m.d[0] + m.d[1]}$ points, ce qui correspond à $n = 1$.`
});
};
const explicite = () => {
const quad = tier === 4, m = quad ? pick(quadratiques.slice(1)) : pick(lineaires()), r = m.q[1], reste = m.q[2];
return exo({
title: 'Suite issue d\'un motif : formule explicite', skill: 'Trouver une formule explicite à partir d\'un motif', answerType: 'developpement', statement: `${pose(m)}\n\nExprimer $u_n$ en fonction de $n$.\n\n*Écrire une expression développée et réduite.*`, answer: expr(m.q),
hint1: quad ? `Combien l'étape $n$ a-t-elle de lignes ? Et de colonnes ?${m.e ? ' Compte à part ce qui est isolé.' : ''}` : `Combien ${de(m)} ajoute-t-on à chaque étape ? Ce nombre est le coefficient de $n$.`, hint2: 'Contrôle la formule avec les trois étapes dessinées.',
solution: quad ? `${m.lignes} : $u_n = ${m.produit} = ${expr(m.q)}$.\n\nContrôle : pour $n = 3$, on obtient $${3 + m.a} \\times ${3 * m.k + m.b}${m.e ? ` + ${m.e}` : ''} = ${U(m, 3)}$, ce qui correspond à l'étape $3$.`
: `${debut(m)} À chaque étape, on ajoute $${r}$ ${m.u}.\n\nDe l'étape $1$ à l'étape $n$, on fait $n - 1$ ajouts : $u_n = ${U(m, 1)} + ${r}(n - 1) = ${expr(m.q)}$.\n\nContrôle : pour $n = 3$, on obtient $${r} \\times 3${reste ? ` + ${reste}` : ''} = ${U(m, 3)}$.`
});
};
const plusGrande = () => {
const m = pick(lineaires()), n = rnd(12, 40), r = m.q[1], c = m.q[2], N = U(m, n) + rnd(1, r - 1);
return exo({
title: 'Suite issue d\'un motif : plus grande étape', skill: 'Utiliser une formule explicite pour chercher un rang', statement: `${pose(m)}\n\nOn dispose de $${N}$ ${m.u}. Quel est le numéro de la plus grande étape que l'on peut construire ?`, answer: String(n),
hint1: 'Exprime d\'abord $u_n$ en fonction de $n$.', hint2: `Cherche le plus grand entier $n$ tel que $u_n \\leqslant ${N}$.`,
solution: `${debut(m)} À chaque étape, on ajoute $${r}$ ${m.u}, donc $u_n = ${expr(m.q)}$.\n\nOn résout $${expr(m.q)} \\leqslant ${N}$, soit ${c ? `$${r}n \\leqslant ${N - c}$, c'est-à-dire ` : ''}$n \\leqslant \\dfrac{${N - c}}{${r}}$, et $\\dfrac{${N - c}}{${r}} ${10 * (N - c) % r ? '\\approx' : '='} ${nb(Math.round((N - c) / r * 10) / 10)}$.\n\nLe plus grand entier qui convient est $${n}$ : l'étape $${n}$ demande $${U(m, n)}$ ${m.u}, et l'étape $${n + 1}$ en demanderait $${U(m, n + 1)}$.`
});
};
const PAIRES = [
['Dans une réunion, chaque personne serre une fois la main de chacune des autres.', 'poignées de main', 'personnes', 'personne', 'serre la main de'],
['Dans un tournoi, chaque équipe rencontre une fois chacune des autres.', 'matchs', 'équipes', 'équipe', 'rencontre'],
['Sur un archipel, une ligne de ferry relie directement chaque île à chacune des autres.', 'lignes', 'îles', 'île', 'est reliée à'],
['Dans un réseau, un câble relie directement chaque machine à chacune des autres.', 'câbles', 'machines', 'machine', 'est reliée à'],
['Dans un tournoi d\'échecs, chaque joueur affronte une fois chacun des autres.', 'parties', 'joueurs', 'joueur', 'affronte']
];
const paires = () => {
const [cadre, quoi, qui, un, fait] = pick(PAIRES), k = rnd(5, 15), masculin = un === 'joueur', p = k * (k - 1) / 2;
const pas = `Quand ${masculin ? 'un nouveau' : 'une nouvelle'} ${un} s'ajoute à $n$ ${qui}, ${masculin ? 'il' : 'elle'} ${fait} chacun${masculin ? '' : 'e'} des $n$ autres : $p_{n+1} = p_n + n$, avec $p_1 = 0$.`;
if (tier === 2) return exo({
title: 'Suite issue d\'un dénombrement', skill: 'Établir une relation de récurrence par un dénombrement', statement: `${cadre} On note $p_n$ le nombre de ${quoi} pour $n$ ${qui}.\n\nCombien de ${quoi} y a-t-il de plus avec $${k + 1}$ ${qui} qu'avec $${k}$ ${qui} ?`, answer: String(k),
hint1: `Imagine ${masculin ? 'un nouveau' : 'une nouvelle'} ${un} qui arrive dans le groupe.`, hint2: `Compte seulement les ${quoi} qui concernent ${masculin ? 'ce nouveau' : 'cette nouvelle'} ${un}.`,
solution: `${pas}\n\nIci, $n = ${k}$ : il y a $${k}$ ${quoi} de plus.`
});
if (tier === 4) return exo({
title: 'Suite issue d\'un dénombrement', skill: 'Utiliser une formule explicite obtenue par un dénombrement', statement: `${cadre} On note $p_n$ le nombre de ${quoi} pour $n$ ${qui}. On compte en tout $${p}$ ${quoi}.\n\nCombien y a-t-il d${/^[éeî]/.test(qui) ? '\'' : 'e '}${qui} ?`, answer: String(k),
hint1: `Avec combien d'autres ${qui} chaque ${un} est-${masculin ? 'il' : 'elle'} en relation ? Chaque paire est comptée une seule fois.`, hint2: 'Exprime $p_n$ en fonction de $n$, puis résous une équation du second degré, ou procède par essais.',
solution: `Chaque ${un} est en relation avec $n - 1$ autres, et chaque paire est comptée deux fois : $p_n = \\dfrac{n(n - 1)}{2}$.\n\nOn cherche $n$ tel que $n(n - 1) = 2 \\times ${p} = ${2 * p}$. Or $${k} \\times ${k - 1} = ${2 * p}$, et $n^2 - n - ${2 * p} = 0$ a une seule solution positive.\n\nIl y a donc $${k}$ ${qui}.`
});
return exo({
title: 'Suite issue d\'un dénombrement', skill: 'Calculer un terme d\'une suite définie par un dénombrement', statement: `${cadre} On note $p_n$ le nombre de ${quoi} pour $n$ ${qui}.\n\nCalculer $p_{${k}}$.`, answer: String(p),
hint1: `Commence par de petits nombres : $2$ ${qui}, puis $3$ ${qui}…`, hint2: `Quand ${masculin ? 'un nouveau' : 'une nouvelle'} ${un} s'ajoute à $n$ ${qui}, il y a $n$ ${quoi} de plus.`,
solution: `${pas}\n\nOn additionne les ajouts : $${suite(k - 1, (i) => i + 1).join(' + ')} = ${p}$.\n\nOn retrouve la formule explicite $p_n = \\dfrac{n(n - 1)}{2}$ : pour $n = ${k}$, $\\dfrac{${k} \\times ${k - 1}}{2} = ${p}$.`
});
};
return tire(tier, { 1: [terme], 2: [raison, ajout, paires], 3: [recurrence, explicite, explicite, paires], 4: [explicite, plusGrande, plusGrande, paires] });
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
const plus = G.atelier.plus;
const par = G.atelier.par;
const poly = G.atelier.poly;
const rep = G.atelier.rep;
const repPoly = G.atelier.repPoly;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const tableau = G.atelier.tableau;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const repere = G.atelierFigures.repere;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const lire = (t, v = 'n') => {
const c = [0, 0, 0];
for (const m of String(t).replace(/[\s$]/g, '').match(/[+-]?[^+-]+/g) || []) {
const i = m.indexOf(v), d = i < 0 ? 2 : m.slice(i + v.length) === '^2' ? 0 : 1, k = i < 0 ? m : m.slice(0, i);
c[d] += k === '' || k === '+' ? 1 : k === '-' ? -1 : Number(k);
}
return c;
};
const val = ([a, b, c], n) => a * n * n + b * n + c;
const termes = (u0, f, N) => { const t = [u0]; for (let i = 0; i < N; i++) t.push(f(t[i], i)); return t; };
const lu = (t) => {
const s = t.replace(/[\s$]/g, '').split('=').pop(), f = s.match(/^(-?)\\d?frac\{(-?\d+)\}\{(\d+)\}$/);
return f ? (f[1] ? -1 : 1) * f[2] / f[3] : Number(s);
};
const uniques = (l) => l.filter(([v], i) => l.findIndex(([w]) => Math.abs(w - v) < 1e-9) === i);
const listes = (q, m0) => ((l) => (q.options ? l.map(([v, m]) => { const t = q.options.find((x) => Math.abs(lu(x) - v) < 1e-9); return t && { a: t, m }; }).filter(Boolean)
: l.map(([v, m]) => ({ a: v || '0', m }))))(uniques(m0.filter(([v]) => Number.isFinite(v))));
const affiche = (q, r) => { const m = q.statement.match(r); return m ? m.slice(1) : []; };
const maj = (t) => `${t[0].toUpperCase()}${t.slice(1)}.`;
const legende = (q) => ((q.statement.match(/aria-label="([^"]*)"/) || [])[1] || '').replace(/−/g, '-');
const motif = (q) => { const [a, b, c] = [...legende(q).matchAll(/[Éé]tape \d : (\d+)/g)].map((m) => +m[1]), s = c - 2 * b + a; return { a, r: b - a, s, U: (n) => a + (n - 1) * (b - a) + s * (n - 1) * (n - 2) / 2 }; };
const sens = (t) => (/^\s*(strictement )?décroissante/i.test(t) ? 'dé' : '');
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_1A5(q, o) {
const s = q.statement;
switch (q.title) {
case 'Calcul d\'un terme d\'une suite explicite': {
const [f, k0] = affiche(q, /par \$u_n = (.*?)\$\. Calculer \$u_\{?(\d+)/), k = +k0, r = f.match(/^\\frac\{(.*)\}\{n \+ (\d+)\}$/), g = f.match(/^(?:(-?\d+) \\times |(-))?(\d)\^n(.*)$/);
const rang = (u) => [[u(k - 1), `C'est la valeur obtenue pour $n = ${k - 1}$. Relis l'indice du terme demandé.`], [u(k + 1), `C'est la valeur obtenue pour $n = ${k + 1}$. Relis l'indice du terme demandé.`]];
if (r) {
const [, a, b] = lire(r[1]), c = +r[2];
return listes(q, [[(a * k + b) / k, 'Au dénominateur aussi, il faut remplacer $n$ et garder l\'addition.'], [(a * k - b) / (k + c), 'Reprends le numérateur : vérifie le signe du terme sans $n$.'], ...rang((n) => (a * n + b) / (n + c))]);
}
if (g) {
const c = g[1] ? +g[1] : g[2] ? -1 : 1, b = g[4] ? Number(g[4].replace(/\s/g, '')) : 0, p = +g[3];
return listes(q, [[c * p * k + b, `Tu as multiplié $${p}$ par $${k}$. L'exposant $${k}$ compte des facteurs : $${p}^${k}$ est un produit de $${k}$ facteurs $${p}$.`], [(c * p) ** k + b, 'Tu as multiplié avant de calculer la puissance. Ici, l\'exposant ne porte que sur le nombre écrit juste devant lui.'], ...rang((n) => c * p ** n + b)]);
}
const [a, b, c] = lire(f), v = val([a, b, c], k);
return listes(q, [[2 * a * k + b * k + c, `Tu as remplacé le carré par un double. $${k}^2$, c'est $${k} \\times ${k}$.`], [(a * k) ** 2 + b * k + c, 'Le carré ne porte que sur $n$ : calcule le carré d\'abord, puis multiplie par le coefficient.'], [-a * k * k + b * k + c, 'Reprends le signe du terme en $n^2$ : le carré ne porte pas sur le signe écrit devant.'], [a * k * k + c, 'Il manque le terme en $n$ : chaque $n$ de la formule doit être remplacé.'], ...rang((n) => val([a, b, c], n)), [v + 1, 'Reprends la dernière addition, terme par terme.']]);
}
case 'Lire un terme sur un nuage de points': {
const P = [...legende(q).matchAll(/\((\d+) ; (-?[\d,]+)\)/g)].map((m) => [+m[1], Number(m[2].replace(',', '.'))]), [v] = affiche(q, /a-t-on \$u_n = (-?\d+)\$/), [k] = affiche(q, /valeur de \$u_\{?(\d+)/);
const l = v !== undefined ? [[+v, 'C\'est la valeur du terme, donnée dans l\'énoncé. On demande le rang : il se lit sur l\'axe horizontal.'], ...P.filter(([n]) => n === +v).map(([, u]) => [u, `Tu as lu la hauteur du point d'abscisse $${v}$. Ici, $${v}$ est une hauteur : pars de l'axe vertical.`]), ...P.map(([n]) => [n, `Contrôle ce rang : à quelle hauteur se trouve son point ? Compare avec $${v}$.`])]
: [[+k, 'C\'est le rang, donné dans l\'énoncé. On demande la hauteur du point qui a cette abscisse.'], ...P.filter(([, u]) => u === +k).map(([n]) => [n, `Tu as cherché le point de hauteur $${k}$. Ici, $${k}$ est le rang : pars de l'axe horizontal.`]), ...P.map(([, u]) => [u, `Tu as lu la hauteur d'un autre point. Pars de l'abscisse $${k}$, puis vérifie la graduation verticale.`])];
return listes(q, l.filter(([x]) => x !== Number(q.answer)));
}
case 'Rang d\'un terme d\'une suite explicite': {
const [f, v0] = affiche(q, /par \$u_n = (.*?)\$\. Pour quel entier \$n\$ a-t-on \$u_n = (-?\d+)/), [, a, b] = lire(f), v = +v0;
return listes(q, [[v, 'C\'est le terme, donné dans l\'énoncé. On demande son rang, c\'est-à-dire la valeur de $n$.'], [a * v + b, `Tu as remplacé $n$ par $${v}$. Mais $${v}$ est la valeur de $u_n$ : pose une équation d'inconnue $n$.`], [(v + b) / a, 'Pour isoler le terme en $n$, on fait l\'opération contraire sur la constante, des deux côtés de l\'égalité.'], [v - b, 'Tu as trouvé la valeur du terme en $n$. Il reste une division pour obtenir $n$.']]);
}
case 'Somme des premiers termes d\'une suite': {
const [f, p0] = affiche(q, /par \$u_n = (.*?)\$\. Calculer .*\+ u_\{(\d+)\}/), c = lire(f), p = +p0, t = termes(0, () => 0, p).map((_, n) => val(c, n)), S = t.reduce((x, y) => x + y, 0);
return listes(q, [[t[p], `C'est $u_{${p}}$, le dernier terme. On demande la somme de tous les termes depuis $u_0$.`], [S - t[0], 'As-tu compté $u_0$ ? La somme commence au rang $0$.'], [S - t[p], `As-tu compté $u_{${p}}$ ? La somme va jusqu'à ce terme compris.`]]);
}
case 'Suite issue d\'un motif : calculer un terme': {
const M = motif(q), [k0] = affiche(q, /Calculer \$u_\{?(\d+)/), k = +k0, m = 'Tu n\'es pas à la bonne étape. Numérote les étapes en partant de l\'étape $3$, qui est dessinée.';
return listes(q, [[M.a * k, 'Tu as multiplié l\'étape $1$ par le numéro demandé. Contrôle cette idée sur l\'étape $2$ : elle ne donne pas toujours le bon compte.'], [M.U(3) + k * (M.r + M.s), 'Combien d\'étapes y a-t-il entre l\'étape $3$ et l\'étape demandée ? On n\'ajoute qu\'une fois par passage.'], [M.U(3) + (k - 3) * (M.r + M.s), 'Tu as ajouté chaque fois le même nombre. Entre les étapes dessinées, l\'ajout est-il constant ?'], [M.U(k - 1), m], [M.U(k + 1), m]]);
}
case 'Conjecturer une limite': {
const [k0, sg, c0] = affiche(q, /u_n = (-?\d+)? ?([+-]?) ?\\dfrac\{(\d+)\}/), k = +(k0 || 0), c = (sg === '-' ? -1 : 1) * c0;
return [...(k ? [{ a: '0', m: 'C\'est ce que devient la fraction seule. N\'oublie pas l\'autre partie de $u_n$.' }] : []), { a: k + c || '0', m: 'C\'est la valeur de $u_0$. Une limite se devine avec des rangs élevés : essaie $n = 100$, puis $n = 1\\,000$.' }, { a: c, m: 'C\'est le numérateur. Quand $n$ devient grand, le dénominateur aussi : que devient alors la fraction ?' }, { a: ['+∞', '∞', '-∞'], m: 'Le dénominateur devient très grand, pas la fraction. Calcule $u_{100}$ pour le voir.' }];
}
case 'Retrouver un terme précédent': {
const [f, v] = affiche(q, /u_\{n\+1\} = (.*?)\$.*?u_2 = (-?\d+)/), [, a, b] = lire(f, 'u_n'), u2 = +v, u1 = (u2 - b) / a;
return listes(q, [[u1, 'C\'est $u_1$. Il reste à remonter encore d\'un rang avec la même méthode.'], [a * u2 + b, 'Tu as calculé le terme suivant, $u_3$. Ici, on remonte : $u_2$ est le résultat, et $u_1$ l\'inconnue.'], [a * (a * u2 + b) + b, 'Tu as avancé de deux rangs. Il faut remonter : $u_2$ est le résultat, et $u_1$ l\'inconnue.'], [(u2 / a - b) / a - b, 'Tu as divisé avant d\'enlever la constante. On défait les opérations dans l\'ordre inverse.']]);
}
case 'Suite définie par récurrence': {
const [u, f, n0] = affiche(q, /u_0 = (-?\d+)\$.*?u_\{n\+1\} = (.*?)\$\. Calculer \$u_\{?(\d)/), [, a, b] = lire(f, 'u_n'), N = +n0, u0 = +u, t = termes(u0, (x) => a * x + b, N + 1);
return listes(q, [[t[N - 1], `C'est $u_${N - 1}$. Applique encore une fois la relation.`], [t[N + 1], `C'est $u_${N + 1}$ : écris le rang devant chaque résultat pour savoir où t'arrêter.`], [a * N + b, `Tu as remplacé $u_n$ par $${N}$. Mais $${N}$ est un rang : la relation s'applique au terme précédent.`], [a ** N * u0 + b, 'La constante intervient à **chaque** étape, pas seulement à la dernière.'], [a * N * u0 + b, 'Répéter une multiplication, ce n\'est pas multiplier par le nombre d\'étapes. Calcule les termes un par un.'], [a * t[N - 1] - b, 'Au dernier calcul, vérifie le signe de la constante.'], [t[N] + a, `Reprends le calcul de $u_${N}$ à partir de $u_${N - 1}$, opération par opération.`]]);
}
case 'Suite récurrente dépendant de $n$': {
const [u, f, n0] = affiche(q, /u_0 = (-?\d+)\$.*?u_\{n\+1\} = u_n(.*?)\$\. Calculer \$u_\{?(\d)/), c = lire(f)[2], N = +n0, u0 = +u, t = termes(u0, (x, i) => x + 2 * i + c, N);
return listes(q, [[t[N - 1], `C'est $u_${N - 1}$. Applique encore une fois la relation.`], [t[N] + 2 * N, 'Tu as pris $n = 1$ pour calculer $u_1$. Dans la relation, $n$ est le rang du terme **de départ** : on commence avec $n = 0$.'], [u0 + N * c, 'Contrôle le terme $2n$ : l\'as-tu ajouté à chaque étape, avec une valeur de $n$ qui change ?'], [u0 + N * (2 * N + c), `Tu as gardé $n = ${N}$ à toutes les étapes. Il vaut $0$, puis $1$, puis $2$…`], [t[N] + 2, 'Écris la valeur de $n$ à chaque ligne : $0$ pour calculer $u_1$, puis $1$ pour $u_2$.'], [t[N] - 2 * N, 'Écris la valeur de $n$ à chaque ligne : $0$ pour calculer $u_1$, puis $1$ pour $u_2$.']]);
}
case 'Suite issue d\'un dénombrement': {
const [a] = affiche(q, /de plus avec \$(\d+)\$/), [n0] = affiche(q, /Calculer \$p_\{?(\d+)/), [t0] = affiche(q, /en tout \$(\d+)\$/);
if (a) return listes(q, [[+a, 'C\'est l\'effectif total du nouveau groupe. Le nouvel élément n\'est pas en relation avec lui-même.'], [a * (a - 1) / 2, 'C\'est le total pour le nouveau groupe. On demande seulement ce qui s\'ajoute.'], [1, 'Le groupe ne gagne qu\'un élément, mais celui-ci est en relation avec tous les autres.']]);
if (n0) { const n = +n0; return listes(q, [[n * (n - 1), 'Tu as compté chaque paire deux fois : « A avec B » et « B avec A » forment la même paire.'], [n * n, 'Aucun élément du groupe n\'est en relation avec lui-même, et chaque paire ne compte qu\'une fois.'], [n * (n + 1) / 2, 'Le premier du groupe n\'apporte aucune relation nouvelle. Vérifie ta formule avec un groupe de deux.'], [n - 1, 'C\'est le nombre de relations d\'un seul élément du groupe. On demande le total.']]); }
return listes(q, [[+t0, 'C\'est le total, donné dans l\'énoncé. On demande l\'effectif du groupe.'], [2 * t0, 'Tu as doublé le total : c\'est un début. Ce nombre est un produit de deux entiers qui se suivent.'], [t0 / 2, 'Chaque relation concerne deux éléments du groupe, mais chacun en a plusieurs. Essaie avec un petit groupe.']]);
}
case 'Suite issue d\'un motif : relation de récurrence': {
const M = motif(q), [k] = affiche(q, /passer de l'étape \$(\d+)\$/);
if (/g\(n\)/.test(s)) return [{ a: repPoly([M.s, M.r - M.s], 'n'), m: 'C\'est ce qu\'on ajoute **après** l\'étape $n$. Ici, $g(n)$ sert à arriver à l\'étape $n$ : contrôle avec $n = 2$.' }, { a: String(M.r), m: 'C\'est l\'ajout entre les étapes $1$ et $2$. Il change ensuite : la réponse dépend de $n$.' }, { a: repPoly([M.s, M.r], 'n'), m: 'Contrôle avec $n = 2$ : ta formule doit donner l\'ajout entre les étapes $1$ et $2$.' }];
if (/f\(n\)/.test(s)) return [{ a: repPoly([M.s, M.r - M.s - M.s], 'n'), m: 'Contrôle avec $n = 1$ : ta formule doit donner l\'ajout entre les étapes $1$ et $2$.' }, { a: repPoly([M.s, M.r], 'n'), m: 'Contrôle avec $n = 1$ : ta formule doit donner l\'ajout entre les étapes $1$ et $2$.' }, { a: repPoly(M.s === 1 ? ['1/2', '1/2', 0] : [M.s / 2, M.r - 3 * M.s / 2, M.a - M.r + M.s], 'n'), m: 'C\'est le nombre total de points de l\'étape $n$. On demande seulement les points ajoutés.' }, { a: String(M.r), m: 'C\'est l\'ajout entre les étapes $1$ et $2$. Il change ensuite : la réponse dépend de $n$.' }];
if (k) return listes(q, [[M.U(+k + 1), 'C\'est le nombre total de points de la nouvelle étape. On demande seulement ce qu\'on ajoute.'], [M.r, 'C\'est l\'ajout entre les étapes $1$ et $2$. Regarde s\'il reste le même ensuite.'], [M.r + M.s * (k - 2), 'As-tu décalé d\'une étape ? Écris les ajouts dans l\'ordre, avec les deux numéros d\'étape.']]);
return listes(q, [[M.a, 'C\'est le nombre d\'objets de l\'étape $1$. On cherche ce qu\'on ajoute pour passer à l\'étape suivante.'], [M.U(2), 'C\'est le nombre d\'objets de l\'étape $2$. On cherche ce qu\'on ajoute d\'une étape à la suivante.'], [M.r === 2 ? NaN : 2, 'Regarde la différence entre deux étapes voisines, pas leur rapport.']]);
}
case 'Suite issue d\'un motif : formule explicite': {
const M = motif(q);
return M.s ? [{ a: 'n^2', m: 'Contrôle avec l\'étape $2$ : combien y a-t-il de lignes, combien de colonnes, et y a-t-il des points à part ?' }, { a: repPoly([M.r, M.a - M.r], 'n'), m: 'C\'est une formule qui augmente toujours du même nombre. Contrôle-la avec l\'étape $3$.' }, { a: repPoly([M.s, M.r - M.s], 'n'), m: 'C\'est le nombre de points ajoutés pour passer à l\'étape suivante, pas le nombre total.' }]
: [{ a: repPoly([M.r, M.a], 'n'), m: 'Contrôle avec $n = 1$ : ta formule ajoute déjà une fois, alors qu\'on est à l\'étape de départ.' }, { a: [repPoly([1, M.r], 'n'), `u_n+${M.r}`], m: 'Tu as traduit « on ajoute à chaque étape ». C\'est la récurrence : ici, on veut le total d\'après le numéro $n$.' }, { a: repPoly([M.a, 0], 'n'), m: 'Tu as multiplié l\'étape $1$ par $n$. Contrôle cette formule avec l\'étape $2$.' }];
}
case 'Suite issue d\'un motif : plus grande étape': {
const M = motif(q), [N] = affiche(q, /On dispose de \$(\d+)\$/), n = Number(q.answer);
return listes(q, [[M.U(n), 'C\'est le nombre d\'objets utilisés. On demande le numéro de l\'étape.'], [Math.floor(N / M.r), 'As-tu tenu compte des objets du départ ? Reprends la formule de $u_n$, puis contrôle ton étape.'], [n + 1, `Calcule le nombre d'objets de cette étape : la réserve de $${N}$ suffit-elle ?`], [n - 1, 'Cette étape est possible. Essaie aussi la suivante avant de conclure.']]);
}
case 'Différence de deux termes consécutifs': {
const [f] = affiche(q, /Soit \$u_n = (.*?)\$ pour/), [a, b, c] = lire(f);
const l = [[[0, 1], 'Ta différence ne dépend pas de $n$. As-tu calculé $u_n + 1 - u_n$ ? Le terme $u_{n+1}$ s\'obtient en remplaçant $n$ par $n + 1$ dans la formule.'], [[2 * a, b], 'Le développement de $(n + 1)^2$ a trois termes. Le dernier, $1$, est aussi multiplié par le coefficient de $n^2$.'], [[a, a + b], 'Le double produit de $(n + 1)^2$ est $2n$, et non $n$.'], [[0, a + b], 'Le développement de $(n + 1)^2$ contient un double produit. Il ne vaut pas $n^2 + 1$.'],
[[2 * a, a + b + c], 'La constante est la même dans $u_{n+1}$ et dans $u_n$ : elle disparaît dans la différence.'], [[2 * a, b - a], 'Reprends les signes : dans $(n + 1)^2 = n^2 + 2n + 1$, le $1$ garde le signe du coefficient de $n^2$.'], [[2 * a, a], 'Dans $u_{n+1}$, le terme en $n$ devient aussi un terme en $n + 1$ : il laisse une constante dans la différence.'], [[2 * a + 2 * b, a + b + 2 * c], 'Mets $u_n$ entre parenthèses : le signe $-$ change le signe de **tous** ses termes.']];
return q.options ? q.options.map((t) => { const [, u, v] = lire(t.split('= ').pop()), e = l.find(([p]) => p[0] === u && p[1] === v); return e && { a: t, m: e[1] }; }).filter(Boolean) : l.map(([p, m]) => ({ a: repPoly(p, 'n'), m }));
}
case 'Rang à partir duquel une suite croît': {
const k = -lire(affiche(q, /Soit \$u_n = (.*?)\$ pour/)[0])[1], n0 = Number(q.answer);
return listes(q, [[k / 2, 'C\'est là que la fonction change de sens, pour un réel $x$. Pour la suite, résous $u_{n+1} - u_n \\geqslant 0$ avec $n$ entier.'], [(k - 1) / 2, 'Ta résolution est bien partie, mais un rang est un entier. Quel est le plus petit qui convient ?'], [n0 - 1, 'Contrôle ce rang : calcule les termes de part et d\'autre. La suite augmente-t-elle déjà ?'], [k - 1, 'Il manque une division : la différence contient $2n$, pas $n$.'], [n0 + 1, 'La suite augmente bien à ce rang. Existe-t-il un rang plus petit qui convient ?']]);
}
case 'Sens de variation d\'une suite récurrente': case 'Sens de variation par le quotient': {
const quo = /quotient/.test(q.title), V = ['strictement croissante', 'strictement décroissante', 'constante', 'ni croissante ni décroissante'], juste = String(q.options ? q.options[q.correctIndex] : q.answer).toLowerCase(), n = V.indexOf(juste);
const deux = quo ? 'Écris le quotient $\\dfrac{u_{n+1}}{u_n}$ : est-il plus grand que $1$, plus petit que $1$ ou égal à $1$ ? Vérifie pour de petits et de grands rangs.' : 'Étudie le signe de $u_{n+1} - u_n$ pour **tous** les rangs $n$, et pas seulement pour les premiers.';
const M = [deux, deux, 'Une suite est constante si tous ses termes sont égaux. Compare $u_0$ et $u_1$.', quo ? 'Pour ce choix, il faut un rang où la suite augmente et un rang où elle diminue. Le quotient passe-t-il vraiment d\'un côté à l\'autre de $1$ ?' : 'Pour ce choix, il faut un rang où la suite augmente et un rang où elle diminue. En trouves-tu un de chaque sorte ?'];
return V.map((v, i) => i !== n && { a: [v, v[0].toUpperCase() + v.slice(1), ...(i < 2 ? [v.replace('strictement ', '')] : [])], m: M[i] }).filter(Boolean).concat(!(q.options || []).includes('Cela dépend de la valeur de $u_0$') ? [] : { a: 'Cela dépend de la valeur de $u_0$', m: 'Calcule $u_{n+1} - u_n$ : $u_n$ s\'élimine. Cette différence contient-elle encore $u_0$ ?' });
}
case 'Sens de variation lu sur un nuage de points': {
const P = [...legende(q).matchAll(/\((\d+) ; (-?[\d,]+)\)/g)].map((m) => Number(m[2].replace(',', '.'))), monte = P[1] > P[0];
return q.options.map((t) => ({ a: t, m: /semble croissante/.test(t) !== monte ? 'Regarde le début du nuage : compare la hauteur des deux premiers points, de gauche à droite.' : 'Le début correspond. Suis maintenant le nuage jusqu\'au dernier point, en comparant chaque point au précédent.' }));
}
case 'Recherche d\'un seuil': {
const [f, sg, S0] = affiche(q, /Soit \$u_n = (.*?)\$ pour.*?u_n ([<>]) (-?\d+)/), g = f.match(/^(?:(\d+) \\times )?(\d)\^n$/), h = f.match(/^(\d+) - (\d+)n$/), S = +S0, n = q.options ? lu(q.options[q.correctIndex]) : Number(q.answer);
const u = g ? (x) => (g[1] || 1) * g[2] ** x : (x) => h[1] - h[2] * x, proche = (x) => [x, `Calcule $u_{${x}}$ et compare-le à $${S}$. Fais de même avec le rang précédent.`];
return listes(q, [...(g ? [[Math.ceil(S / (g[1] || 1) / g[2]), `Tu as divisé par $${g[2]}$ une seule fois. $${g[2]}^n$ est un produit de $n$ facteurs : essaie les rangs l'un après l'autre.`]] : []), [u(n), 'C\'est la valeur d\'un terme. On demande le rang $n$.'], proche(n - 1), proche(n + 1), proche(n + 2), ...(n > 2 ? [proche(n - 2)] : []), ...(n > 3 ? [proche(n - 3)] : [])]);
}
case 'Plus petit terme d\'une suite': {
const [, B, c] = lire(affiche(q, /par \$u_n = (.*?)\$/)[0]), b = -B, n = Math.floor(b / 2), m = 'C\'est un rang. On demande la valeur du plus petit terme : calcule $u_n$ pour ce rang.';
return listes(q, [[n, m], [b % 2 ? n + 1 : n, m], [c - b * b / 4, 'C\'est le minimum de la fonction. Il est atteint pour un nombre qui n\'est pas entier : la suite n\'a pas de terme à cet endroit.'], [c, 'C\'est $u_0$. La suite commence-t-elle par augmenter ou par diminuer ? Compare $u_0$ et $u_1$.'], [val([1, B, c], n - 1), 'Le terme suivant est encore plus petit : étudie le signe de $u_{n+1} - u_n$.'], [n * n + c, 'Il manque le terme en $n$ dans ton calcul du terme.']]);
}
case 'Trouver l\'erreur : terme suivant d\'une suite':
return [{ a: ['1', '2', '3', '4'], m: 'Remplace $n$ par $0$, puis par $1$, dans chaque ligne, en commençant par la première. Laquelle cesse d\'être vraie ?' }];
case 'Corriger l\'erreur : terme suivant d\'une suite': {
const l = [...s.matchAll(/u_\{n\+1\} - u_n = ([^$]*)\$/g)].pop();
return l ? [{ a: val(lire(l[1]), /u_2 - u_1/.test(s) ? 1 : 0) || '0', m: 'C\'est ce que donne la dernière ligne du travail, qui contient une erreur. Calcule les deux termes avec la formule de $u_n$.' }] : [];
}
case 'Sens de variation d\'une suite':
return [{ a: 'Strictement décroissante', m: 'Calcule $u_1$ et $u_2$ : le deuxième est-il plus petit ? Le terme en $n^2$ finit par l\'emporter.' }, { a: 'Constante', m: 'Une suite est constante si tous ses termes sont égaux. Compare $u_1$ et $u_2$.' }, { a: 'Non monotone', m: 'Développe $u_{n+1} - u_n$, puis cherche son signe pour $n \\geqslant 1$. Change-t-il ?' }];
case 'Calculer les termes d\'une suite définie par récurrence':
return [{ a: '$8$', m: 'C\'est $u_2$. Il reste une étape : applique encore la relation.' }, { a: '$3$', m: 'C\'est $u_1$. Il reste deux étapes : applique la relation à ce terme, puis au suivant.' }, { a: '$15$', m: 'Reprends terme par terme : écris $u_1$, puis $u_2$, puis $u_3$. Chaque terme s\'obtient en élevant le précédent au carré.' }];
case 'Sens de variation par le quotient de deux termes consécutifs':
return [{ a: /est décroissante$/, m: 'Un seul facteur décroît. L\'autre, $3^n$, augmente beaucoup : il faut étudier la suite entière.' }, { a: /< 1/, m: 'Calcule ce quotient pour $n = 1$ : on obtient $\\frac{3}{2}$. Est-il plus petit que $1$ ?' }, { a: /^Ni/, m: 'Calcule $u_1$, $u_2$ et $u_3$, puis compare le quotient à $1$ pour tout $n \\geqslant 1$.' }];
case 'Suite récurrente et suite auxiliaire':
return [{ a: /v_n \+ 3/, m: 'Calcule $v_0$, $v_1$ et $v_2$ : ajoute-t-on toujours $3$ ? Remplace $u_{n+1}$ par son expression dans $u_{n+1} - 6$.' }, { a: /= 3/, m: 'Calcule $v_0$ et $v_1$ : le deuxième est-il le triple du premier ? Remplace $u_{n+1}$ par son expression dans $u_{n+1} - 6$.' }, { a: /pas de limite/, m: 'Les termes de $(v_n)$ sont divisés par $2$ à chaque rang. De quel nombre $u_n = v_n + 6$ se rapproche-t-il ?' }];
case 'Sens de variation par disjonction des cas':
return [{ a: /^Pour tout/, m: 'Le facteur $(-1)^n$ change de signe d\'un rang au suivant : il ne disparaît pas dans la différence.' }, { a: /= 8 ; si/, m: 'Contrôle avec $n = 0$, qui est pair : $u_0 = 3$ et $u_1 = -1$.' }, { a: /car 8 > 4/, m: 'Une suite croissante ne baisse jamais. Ici, une différence sur deux est négative.' }];
case 'Raisonnement par l\'absurde sur une suite':
return [{ a: /^On a/, m: 'Trois termes ne renseignent pas sur tous les autres : ce n\'est pas une preuve.' }, { a: /^Supposons que la suite n'a pas/, m: 'Un raisonnement par l\'absurde suppose le **contraire** de ce qu\'on veut démontrer.' }, { a: /est décroissante à partir/, m: 'Une seule inégalité entre deux termes ne donne pas le sens de variation à partir du rang $p$. Où est la contradiction ?' }];
default: return [];
}
},
familles_1A5() {
const COUPLES = [
['Dans une forêt, on coupe chaque année {p} des arbres, puis on en plante {k}.', 'd\'arbres', 'année', 'ans', [4, 5, 8, 10], [200, 400, 600, 800], -1],
['Chaque année, {p} des adhérents d\'une médiathèque la quittent, puis {k} personnes s\'inscrivent.', 'd\'adhérents', 'année', 'ans', [10, 20, 25, 40], [120, 160, 200, 240, 300], -1],
['Chaque semaine, {p} des vélos en libre-service d\'une ville partent en réparation, puis {k} vélos réparés reviennent.', 'de vélos', 'semaine', 'semaines', [5, 10, 20], [40, 60, 80, 100], -1],
['Dans un étang, le nombre de poissons augmente de {p} chaque année, puis on en pêche {k}.', 'de poissons', 'année', 'ans', [10, 20, 25, 40], [100, 160, 200, 240], 1]
];
const dit = (c, p, k) => c[0].replace('{p}', `$${p}\\,\\%$`).replace('{k}', `$${nb(k)}$`);
return {
1: [
() => {
const n = rnd(1, 3);
const F = { 'u_{n+1}': (t) => t[n + 1], 'u_n + 1': (t) => t[n] + 1, 'u_{n-1}': (t) => t[n - 1], 'u_n - 1': (t) => t[n] - 1, 'u_{2n}': (t) => t[2 * n], '2u_n': (t) => 2 * t[n] };
const E = pick([['u_{n+1}', 'u_n + 1'], ['u_n + 1', 'u_{n+1}'], ['u_{n-1}', 'u_n - 1'], ['u_n - 1', 'u_{n-1}'], ['u_{2n}', '2u_n'], ['2u_n', 'u_{2n}']]), [q, faux] = E, indice = /\{/.test(q);
const u = cherche(() => tire(Array.from({ length: 52 }, (_, i) => i + 8), 7), (t) => { const l = [F[q](t), F[faux](t), t[n], n]; return new Set(l).size === 4 && (q !== 'u_{2n}' || n > 1 || t[2] !== t[1] + 1); });
const calcul = { 'u_{n+1}': `n + 1 = ${n + 1}`, 'u_{n-1}': `n - 1 = ${n - 1}`, 'u_{2n}': `2n = ${2 * n}` }[q];
return exo({
title: 'Changer de rang ou changer de valeur', skill: 'Distinguer le rang et la valeur d\'un terme',
statement: `Voici les premiers termes d'une suite $(u_n)$.${tableau([['$n$', ...u.map((_, i) => `$${i}$`)], ['$u_n$', ...u.map((x) => `$${x}$`)]])}Pour $n = ${n}$, que vaut $${q}$ ?`, answer: String(F[q](u)),
hint1: 'Regarde où se trouve l\'opération : dans l\'indice, ou à côté de $u_n$ ?', hint2: indice ? `L'opération est dans l'indice : elle donne le rang $${calcul}$.` : `L'opération est à côté de $u_n$ : lis d'abord $u_{${n}}$, puis calcule.`,
solution: indice ? `L'opération est **dans l'indice** : elle change le rang. Pour $n = ${n}$, on a $${calcul}$.\n\nDans le tableau, on lit $u_{${calcul.split('= ')[1]}} = ${F[q](u)}$.` : `L'opération est **à côté** de $u_n$ : elle change la valeur du terme. On lit $u_{${n}} = ${u[n]}$.\n\nDonc $${q.replace('u_n', q[0] === '2' ? ` \\times ${u[n]}` : u[n])} = ${F[q](u)}$.`,
fautes: [{ a: String(F[faux](u)), m: indice ? 'Tu as fait l\'opération sur la valeur du terme. Ici, elle est dans l\'indice : elle change le rang.' : 'Tu as changé de rang. Ici, l\'opération est à côté de $u_n$ : elle porte sur la valeur du terme.' },
{ a: String(u[n]), m: `C'est $u_{${n}}$, le terme de rang $${n}$. Il reste à tenir compte de l'opération écrite.` }, { a: [String(n), String(n + 1), String(n - 1), String(2 * n)], m: 'Tu as peut-être donné un rang. On demande un terme : il se lit sur la deuxième ligne du tableau.' }]
});
},
() => {
const t = pick([0, 1, 1, 2, 2, 3, 3]), R = (d) => `$u_{n+1} = ${d}$`;
let phrase, quoi, duree, bon, faux, pourquoi;
if (t === 0) {
const [ph, de, d, k] = pick([['Une médiathèque achète $K$ livres chaque année, et n\'en retire aucun.', 'de livres', 'ans', rnd(8, 30) * 25], ['Un coureur allonge sa séance de $K$ minutes chaque semaine.', 'de minutes d\'une séance', 'semaines', rnd(3, 6)], ['Un immeuble en construction gagne $K$ étages chaque mois.', 'd\'étages', 'mois', rnd(2, 4)]]);
[phrase, quoi, duree] = [ph.replace('$K$', `$${k}$`), de, d]; bon = R(`u_n + ${k}`);
faux = [[R(`${k}u_n`), 'Tu as multiplié. Ici, on ajoute toujours la même quantité.'], [R(`u_n + ${k}n`), 'Avec cette relation, l\'ajout serait de plus en plus grand. L\'énoncé dit qu\'il est toujours le même.'], [R(`${nb(1 + k / 100)}u_n`), 'Ce serait une augmentation en pourcentage. L\'énoncé donne un nombre, sans le signe %.'], [R(`n + ${k}`), 'Tu es parti du rang $n$. On ajoute à la quantité précédente, $u_n$.']];
pourquoi = `On ajoute $${k}$ au terme précédent.`;
} else if (t < 3) {
const s = t === 1 ? 1 : -1, [ph, de, d, p] = pick(s > 0 ? [['Le loyer d\'un logement augmente de P chaque année.', 'le loyer en euros', 'ans', rnd(2, 4)], ['Le nombre d\'abonnés d\'une chaîne de vidéos augmente de P chaque mois.', 'le nombre d\'abonnés', 'mois', rnd(5, 18, [10])]] : [['La valeur d\'une voiture baisse de P chaque année.', 'sa valeur en euros', 'ans', rnd(11, 19)], ['La fréquentation d\'un cinéma baisse de P chaque année.', 'le nombre annuel de spectateurs', 'ans', rnd(3, 9)]]);
[phrase, quoi, duree] = [ph.replace('P', `$${p}\\,\\%$`), de, d]; bon = R(`${nb(Math.round(100 + s * p) / 100)}u_n`);
faux = [[R(`u_n ${plus(s * p)}`), `Tu as traité $${p}\\,\\%$ comme $${p}$ unités. Un pourcentage de $u_n$ se calcule avec une multiplication.`], [R(`${nb(p / 100)}u_n`), `Cette relation ne garde que les $${p}\\,\\%$. Où est passé le reste de $u_n$ ?`], [R(`${nb(Math.round(100 - s * p) / 100)}u_n`), 'Regarde si la quantité augmente ou diminue : le coefficient est-il plus grand ou plus petit que $1$ ?'], [R(`u_n ${s > 0 ? '+' : '-'} ${nb(p / 100)}`), `$${p}\\,\\%$ de $u_n$, c'est une multiplication par $u_n$, pas un nombre fixe.`]];
pourquoi = `${s > 0 ? 'Augmenter' : 'Baisser'} de $${p}\\,\\%$, c'est multiplier par $1 ${s > 0 ? '+' : '-'} ${nb(p / 100)} = ${nb(Math.round(100 + s * p) / 100)}$.`;
} else {
const c = pick(COUPLES), p = pick(c[4]), k = pick(c[5]), s = c[6], q = nb((100 + s * p) / 100), g = (x) => `${x} ${s < 0 ? '+' : '-'} ${k}`;
[phrase, quoi, duree] = [dit(c, p, k), `le nombre ${c[1]}`, c[3]]; bon = R(g(`${q}u_n`));
faux = [[R(`${q}(u_n ${s < 0 ? '+' : '-'} ${k})`), 'Relis l\'ordre des deux événements : le pourcentage s\'applique avant l\'autre changement.'], [R(g(`${nb(p / 100)}u_n`)), `Tu as gardé seulement les $${p}\\,\\%$. Quelle part de $u_n$ y a-t-il après cette évolution ?`], [R(`u_n ${plus(s * (p - k))}`), `Tu as compté $${p}\\,\\%$ comme $${p}$ unités. Un pourcentage de $u_n$ se calcule avec une multiplication.`], [R(`${q}u_n ${s < 0 ? '-' : '+'} ${k}`), `Relis ce que représente $${k}$ : ce nombre s'ajoute-t-il, ou se retire-t-il ?`]];
pourquoi = `${s < 0 ? 'Retirer' : 'Ajouter'} $${p}\\,\\%$, c'est multiplier par $${q}$. Ensuite, on ${s < 0 ? 'ajoute' : 'retire'} $${k}$.`;
}
const nom = /^(le|sa|la) /.test(quoi) ? quoi : `le nombre ${quoi}`;
return qcm({
title: 'Traduire une évolution par une relation', skill: 'Modéliser une évolution par une relation de récurrence',
statement: `${phrase} On note $u_n$ ${nom} au bout de $n$ ${duree}. Quelle relation traduit cette évolution ?`, bon, faux: melange(faux),
hint1: 'Comment calcule-t-on la nouvelle valeur à partir de la précédente : avec une addition, une multiplication, ou les deux ?', hint2: 'Essaie avec $u_n = 1\\,000$ : calcule la valeur suivante à la main, puis avec chaque relation.',
solution: `${pourquoi}\n\nLa relation est ${bon}.`
});
},
() => {
const [quoi, deb] = pick([['la population d\'un village', 2005], ['le nombre de visiteurs d\'un musée', 2003], ['la récolte d\'un verger', 2008], ['la surface d\'un glacier', 1990], ['le nombre de licenciés d\'un club', 2001]]), A = deb + rnd(0, 9), d = rnd(0, 1), k = rnd(6, Math.min(15, 2025 - A)), inverse = Math.random() < 0.5, n = k + d;
const debut = `On note $u_{${d}}$ ${quoi} en $${A}$, $u_{${d + 1}}$ celle de $${A + 1}$, et ainsi de suite, année après année.`.replace(/celle/, /^le nombre/.test(quoi) ? 'celui' : 'celle');
const essai = `Vérifie ta règle sur le début : le rang $${d}$ correspond à $${A}$, et le rang $${d + 1}$ à $${A + 1}$.`;
return exo({
title: 'Relier un rang à une année', skill: 'Interpréter le rang d\'un terme dans une situation',
statement: inverse ? `${debut}\n\nÀ quelle année correspond $u_{${n}}$ ?` : `${debut}\n\nQuel est le rang du terme qui correspond à $${A + k}$ ?`, answer: String(inverse ? A + k : n),
hint1: 'Quel est le rang du premier terme ? De combien le rang augmente-t-il chaque année ?', hint2: inverse ? `Du rang $${d}$ au rang $${n}$, combien d'années passent ?` : `De $${A}$ à $${A + k}$, il passe $${k}$ ans.`,
solution: inverse ? `Du rang $${d}$ au rang $${n}$, on avance de $${k}$ rangs, donc de $${k}$ ans.\n\n$${A} + ${k} = ${A + k}$ : le terme $u_{${n}}$ correspond à l'année $${A + k}$.` : `De $${A}$ à $${A + k}$, on avance de $${k}$ ans, donc de $${k}$ rangs.\n\nLe premier terme est $u_{${d}}$ : le rang cherché est $${d} + ${k} = ${n}$.`,
fautes: inverse ? [{ a: [String(A + k + 1), String(A + k - 1)], m: essai }, { a: String(n), m: 'C\'est le rang, déjà écrit dans l\'énoncé. On demande une année.' }]
: [{ a: [String(n + 1), String(n - 1)], m: essai }, { a: [String(A + k), String(A)], m: 'C\'est une année. Le rang est le numéro du terme, écrit en indice.' }]
});
}
],
2: [
() => {
const carre = Math.random() < 0.65, cible = pick(['n + 1', 'n + 1', 'n - 1', '2n', 'n + 2']), d = { 'n + 1': 1, 'n - 1': -1, 'n + 2': 2 }[cible] || 0;
const de = ([a, b, c]) => (d ? [a, 2 * a * d + b, a * d * d + b * d + c] : [4 * a, 2 * b, c]);
const voisin = ([a, b, c]) => (d ? [a, b, c + d] : [2 * a, 2 * b, 2 * c]);
const oubli = ([a, b, c]) => (!carre ? (d ? [0, b, c + b * d * 2] : [0, 2 * b, c * 2 + 1]) : d ? [a, b, a * d * d + b * d + c] : [2 * a, 2 * b, c]), signe = ([a, b, c]) => (d === -1 ? [a, b - 2 * a, c - b - a] : [a, b + 2 * a * d, a * d * d + c]);
const f = cherche(() => [carre ? pick([1, 1, 2, 3, -1, -2]) : 0, rnd(-6, 7, [0]), rnd(-9, 9, [0])], (p) => [voisin, ...(carre ? [oubli, ...(d ? [signe] : [])] : [])].every((g, i, l) => l.concat(de).filter((h) => String(h(p)) === String(g(p))).length === 1));
const ecrit = (p) => repPoly(carre ? p : p.slice(1), 'n'), tex = (p) => poly(carre ? p : p.slice(1), 'n'), ind = cible.replace(/ /g, ''), [a, b, c] = f;
const pose = `${a ? `${a === 1 ? '' : a === -1 ? '-' : a}(${cible})^2 ` : ''}${a ? plus(b).replace(/(^[+-] )1$/, '$1') : b === 1 ? '' : b === -1 ? '-' : b}(${cible}) ${plus(c)}`;
const M = d ? [`Tu as ${d > 0 ? 'ajouté' : 'retiré'} $${Math.abs(d)}$ au terme. Ici, c'est le rang qui change : remplace $n$ par $${cible}$ dans la formule.`, `Reprends le carré : $(${cible})^2$ n'est pas égal à $n^2 + ${d * d}$. Il y a un double produit.`, d === -1 ? 'Le carré de $-1$ est $1$, et non $-1$ : reprends le développement de $(n - 1)^2$.' : `Le terme en $n$ est aussi concerné : il devient un terme en $${cible}$.`]
: ['Tu as doublé le terme. Ici, c\'est le rang qui double : remplace $n$ par $2n$ dans la formule.', 'Dans $(2n)^2$, le $2$ est aussi au carré.', ''];
return exo({
title: 'Exprimer un autre terme en fonction de $n$', skill: 'Remplacer le rang dans une formule explicite', answerType: 'developpement',
statement: `Soit $u_n = ${tex(f)}$ pour tout entier naturel $n$. Exprimer $u_{${ind}}$ en fonction de $n$${d < 0 ? ', pour $n \\geqslant 1$' : ''}.\n\n*Écrire une expression développée et réduite.*`, answer: ecrit(de(f)),
hint1: 'Le terme demandé a un autre rang. Par quoi faut-il remplacer $n$ dans la formule ?', hint2: `Écris $${cible}$ entre parenthèses à la place de chaque $n$.`,
solution: `On remplace chaque $n$ par $${cible}$, entre parenthèses, puis on développe :\n\n$$\\begin{aligned} u_{${ind}} &= ${pose} \\\\ &= ${tex(de(f))} \\end{aligned}$$`,
fautes: [{ a: ecrit(voisin(f)), m: M[0] }, ...(carre ? [{ a: ecrit(oubli(f)), m: M[1] }, ...(d ? [{ a: ecrit(signe(f)), m: M[2] }] : [])] : [])]
});
},
() => {
const [l, p, u0, f, t, max, k] = cherche(() => {
const [m, e, n] = pick([[0.5, -8, 3], [0.5, -8, 2], [0.5, 8, 3], [0.5, 8, 2], [0.5, -4, 2], [0.5, 4, 2], [-0.5, -8, 3], [-0.5, 8, 3], [-0.5, -8, 2], [-0.5, 8, 2], [-0.5, -4, 2], [-0.5, 4, 2], [2, 1, 2], [2, 1, 3], [2, -1, 2]]), y = rnd(1, 11), g = (x) => y + m * (x - y), T4 = termes(y + e, g, n + 1);
return [y, m, y + e, g, T4, Math.max(...T4.slice(0, n + 1), 8) + 1, n];
}, ([, , , g, v, M, n]) => M < 15 && v.slice(0, n + 1).every((x) => x >= 0) && !v.includes(g(n)) && v[n] !== n);
return exo({
title: 'Continuer l\'escalier d\'une suite récurrente', skill: 'Représenter graphiquement une suite récurrente',
statement: `Une suite vérifie $u_{n+1} = f(u_n)$ pour tout entier naturel $n$, avec $u_0 = ${u0}$. La fonction $f$ est représentée par la droite $(d)$. Le début du tracé, en pointillés, donne $u_1$.${repere({
                x: [0, max], y: [0, max], pasX: 1, pasY: 1, l: 285, norme: true, courbes: [{ f, c: C.bleu }, { f: (x) => x, c: C.vert }],
                plus: ({ X, Y }) => L(X(u0), Y(0), X(u0), Y(t[1]), { c: C.orange, w: 2.6, d: '5 4' }) + L(X(u0), Y(t[1]), X(t[1]), Y(t[1]), { c: C.orange, w: 2.6, d: '5 4' })
                  + [['(d)', f, (x) => x, C.bleu, 9], ['y = x', (x) => x, f, C.vert, 18]].map(([nom, g, h, c, w], i, l) => { // nom placé le long de sa droite, là où il est le plus loin des autres traits
                    const u = X(1) - X(0), m = g(1) - g(0), n = Math.hypot(1, m), loin = (x, y, z) => Math.abs(y - z(x)) / Math.hypot(1, z(1) - z(0)), D = (w * Math.abs(m) + 8) / n / u + 0.35;
                    const seg = (x, y) => Math.min(Math.hypot((x - u0) * u, Math.max(0, y - t[1]) * u), Math.hypot(Math.max(0, Math.min(u0, t[1]) - x, x - Math.max(u0, t[1])) * u, (y - t[1]) * u)) - w;
                    const [, x, y] = Array.from({ length: 8 * max }, (_, i) => i / 4).map((z) => { const e = z >= max ? -1 : 1, x0 = z % max, X0 = x0 - e * D * m / n, Y0 = g(x0) + e * D / n; return [X0 < w / u + 0.6 || X0 > max - w / u || Y0 < 0.8 || Y0 > max - 0.4 || (i && Math.hypot(X0 - l[0].x, Y0 - l[0].y) * u < 36) ? -9 : Math.min(loin(X0, Y0, h) * u - w, seg(X0, Y0), 26) + x0 / 9, X0, Y0]; }).sort((p1, p2) => p2[0] - p1[0])[0];
                    Object.assign(l[i], { x, y });
                    return T(X(x), Y(y) + 5, nom, { c, h: 1 });
                  }).join(''),
                dit: `Repère gradué de 1 en 1. La droite (d) passe par les points (${l} ; ${l}) et (${u0} ; ${t[1]}). La droite d'équation y = x est aussi tracée. En pointillés : on part de ${u0} sur l'axe des abscisses, on va verticalement jusqu'à (d), puis horizontalement jusqu'à la droite y = x, au point (${t[1]} ; ${t[1]}).`
              })}Déterminer $u_{${k}}$ par lecture graphique.\n\n*Saisir un nombre entier.*`, answer: String(t[k]),
hint1: 'Chaque terme se place comme $u_1$ : une fois verticalement vers $(d)$, une fois horizontalement vers la droite $y = x$.', hint2: `Repars du point $(${t[1]} ; ${t[1]})$ : va verticalement jusqu'à $(d)$, et lis la hauteur atteinte.`,
solution: `On lit $u_1 = f(${u0}) = ${t[1]}$ sur le tracé donné.\n\nÀ partir de l'abscisse $${t[1]}$, on rejoint $(d)$ à la hauteur $${t[2]}$ : $u_2 = f(${t[1]}) = ${t[2]}$.${k === 3 ? `\n\nÀ partir de l'abscisse $${t[2]}$, on rejoint $(d)$ à la hauteur $${t[3]}$ : $u_3 = f(${t[2]}) = ${t[3]}$.` : ''}`,
fautes: [{ a: String(t[1]), m: 'C\'est $u_1$, déjà donné par les pointillés. Continue le tracé à partir de ce terme.' }, { a: String(t[k + 1]), m: `Compte les passages : un déplacement vertical vers $(d)$ donne $u_1$, le suivant $u_2$, et ainsi de suite.` }, ...(k === 3 ? [{ a: String(t[2]), m: 'C\'est $u_2$. Il reste un passage à faire.' }] : []),
{ a: rep(f(k)), m: `Tu as lu l'image de $${k}$. Mais $${k}$ est un rang : il faut partir du terme précédent.` }, { a: String(u0), m: 'C\'est $u_0$, le point de départ. Chaque passage par $(d)$ donne le terme suivant.' }]
});
},
() => {
if (Math.random() < 0.35) {
const d = rnd(0, 1), k = rnd(8, 24), a = pick([2, 3, 4]), b = rnd(1, 9), u0 = rnd(2, 5);
return exo({
title: 'Suivre une boucle for', skill: 'Calculer un terme avec un programme Python',
statement: `La suite $(u_n)$ est définie par $u_{${d}} = ${u0}$ et $u_{n+1} = ${a}u_n + ${b}$. Ce programme doit afficher $u_{${k}}$, mais un nombre a été effacé dans la parenthèse de « range ».${programme([`u = ${u0}`, 'for i in range(...):', `    u = ${a} * u + ${b}`, 'print(u)'], 'python')}Quel nombre faut-il écrire à la place des points ?`, answer: String(k - d),
hint1: 'Avant la boucle, quel terme la variable u contient-elle ?', hint2: `Un tour de boucle fait avancer d'un rang. On part de $u_{${d}}$.`,
solution: `Avant la boucle, u contient $u_{${d}}$. Chaque tour fait avancer d'un rang.\n\nPour aller du rang $${d}$ au rang $${k}$, il faut $${k} - ${d} = ${k - d}$ tours : on écrit range(${k - d}).`,
fautes: [{ a: [String(k - d + 1), String(k - d - 1)], m: `Compte les tours sur un exemple : après un tour, u contient $u_{${d + 1}}$. Après deux tours, $u_{${d + 2}}$.` }, { a: String(u0), m: 'C\'est la valeur du premier terme. On cherche un nombre de tours de boucle.' }]
});
}
const N = rnd(3, 4), genre = rnd(0, 1), [u0, a, b] = cherche(() => [rnd(1, 6), genre ? pick([2, 3, 4]) : pick([2, 2, 3, -2]), rnd(-4, 5, [0])], ([u, x, y]) => { const t = termes(u, genre ? (v, i) => v + x * i + y : (v) => x * v + y, N + 1); return new Set(t.slice(1)).size === N + 1 && Math.abs(t[N]) < 400; });
const F = genre ? (v, i) => v + a * i + b : (v) => a * v + b, t = termes(u0, F, N + 1), k = b > 0 ? `+ ${b}` : `- ${-b}`;
return exo({
title: 'Suivre une boucle for', skill: 'Calculer un terme avec un programme Python',
statement: `On exécute ce programme.${programme([`u = ${u0}`, `for i in range(${N}):`, genre ? `    u = u + ${a} * i ${k}` : `    u = ${a} * u ${k}`, 'print(u)'], 'python')}Quel nombre s'affiche ?`, answer: String(t[N]),
hint1: `Combien de fois la ligne décalée est-elle exécutée ? ${genre ? 'Quelles valeurs i prend-il ?' : 'Note la valeur de u après chaque tour.'}`, hint2: genre ? `i vaut $0$, puis $1$, et s'arrête à $${N - 1}$. Après le premier tour, u vaut $${t[1]}$.` : `La boucle fait $${N}$ tours. Après le premier, u vaut $${t[1]}$.`,
solution: `La boucle fait $${N}$ tours${genre ? `, avec i égal à ${Array.from({ length: N }, (_, i) => `$${i}$`).join(', ')}` : ''}.${tableau([['Tour', ...t.slice(1, N + 1).map((_, i) => `$${i + 1}$`)], ['u', ...t.slice(1, N + 1).map((x) => `$${x}$`)]])}Le programme affiche $${t[N]}$.`,
fautes: [{ a: String(t[N - 1]), m: `Combien de tours as-tu faits ? range(${N}) donne $${N}$ valeurs, à partir de $0$.` }, { a: String(t[N + 1]), m: `Combien de tours as-tu faits ? range(${N}) donne $${N}$ valeurs, à partir de $0$.` }, { a: String(t[1]), m: 'C\'est la valeur de u après un seul tour. La ligne décalée est répétée.' },
genre ? { a: String(t[N] + a * N), m: 'Tu as commencé avec i égal à $1$. En Python, range commence à $0$.' } : { a: String(a ** N * u0 + b), m: 'La multiplication **et** l\'addition sont répétées à chaque tour.' }]
});
}
],
3: [
() => {
const k = rnd(2, 6), a = rnd(2, 7), m = rnd(2, 5), z = rnd(3, 9), c = pick([0.4, 0.5, 0.8, 0.9]), h = pick([1.2, 1.5, 2, 3]), T0 = 'pour tout entier naturel $n$';
const S = [
[[`Si $u_{n+1} - u_n = n + ${a}$ ${T0}, alors la suite est strictement croissante.`, 'cette différence est strictement positive, car $n \\geqslant 0$'], [`Si $u_{n+1} - u_n = n - ${k}$ ${T0}, alors la suite est strictement croissante.`, `pour $n = 0$, la différence vaut $-${k}$ : la suite commence par baisser`]],
[['Si $u_2 < u_1$, alors la suite n\'est pas croissante.', 'une suite croissante ne baisse jamais, et une seule baisse suffit pour le contredire'], ['Si $u_0 < u_1 < u_2$, alors la suite est croissante.', 'elle peut baisser ensuite : trois termes ne renseignent pas sur les autres']],
[[`Si tous les termes sont strictement positifs et si $\\dfrac{u_{n+1}}{u_n} = ${nb(h)}$ ${T0}, alors la suite est strictement croissante.`, 'le quotient est supérieur à $1$ et les termes sont strictement positifs'], [`Si tous les termes sont non nuls et si $\\dfrac{u_{n+1}}{u_n} = ${nb(h)}$ ${T0}, alors la suite est strictement croissante.`, `avec $u_0 = -1$, on obtient $u_1 = ${nb(-h)}$, qui est plus petit`]],
[['Si $f$ est croissante sur $[0 ; +\\infty[$, alors la suite définie par $u_n = f(n)$ est croissante.', 'comme $n < n + 1$, on a $f(n) \\leqslant f(n + 1)$'], ['Si $f$ est croissante sur $[0 ; +\\infty[$, alors toute suite de termes positifs telle que $u_{n+1} = f(u_n)$ est croissante.', 'avec $f(x) = 0{,}5x$ et $u_0 = 1$, les termes diminuent']],
[['Il existe des suites qui ne sont ni croissantes ni décroissantes.', 'par exemple, la suite de terme général $(-1)^n$'], ['Une suite qui n\'est pas croissante est décroissante.', 'une suite peut monter, puis descendre']],
[[`Si $u_{n+1} = u_n - ${z}$ ${T0}, alors la suite est strictement décroissante, quel que soit $u_0$.`, `la différence vaut $-${z}$, un nombre strictement négatif`], [`Si $u_{n+1} = ${nb(c)}u_n$ ${T0}, alors la suite est strictement décroissante, quel que soit $u_0$.`, `avec $u_0 = -1$, on obtient $u_1 = ${nb(-c)}$, qui est plus grand`]],
[[`Si $u_{n+1} - u_n = 2n - ${2 * m}$ ${T0}, alors la suite est croissante à partir du rang $${m}$.`, `pour $n \\geqslant ${m}$, on a $2n - ${2 * m} \\geqslant 0$`], [`Si $u_{n+1} - u_n = 2n - ${2 * m}$ ${T0}, alors la suite est croissante à partir du rang $${m - 1}$.`, `pour $n = ${m - 1}$, la différence vaut $-2$ : le terme suivant est plus petit`]]
];
const v = cherche(() => Array.from({ length: 5 }, () => Math.random() < 0.5), (l) => { const n = l.filter(Boolean).length; return n > 0 && n < 5; });
return multi({
titre: 'Conclusions à juger sur le sens de variation', competence: 'Raisonner sur le sens de variation d\'une suite', sujet: 'Soit $(u_n)$ une suite.', question: 'Quelles affirmations sont vraies ?',
propositions: tire(S, 5).map((x, i) => ({ t: x[v[i] ? 0 : 1][0], v: v[i], p: maj(x[v[i] ? 0 : 1][1]) })),
indice: 'Pour chaque affirmation, cherche un contre-exemple : une suite qui vérifie la condition, mais pas la conclusion.', indice2: 'Une condition sur quelques termes ne dit rien des autres. Avec un quotient, pense aux termes négatifs.'
});
},
() => {
const monte = Math.random() < 0.55, strict = Math.random() < 0.5, r = rnd(3, 5);
const [u0, a, b, t] = cherche(() => { const u = monte ? rnd(2, 9) : rnd(12, 30) * 5, x = monte ? pick([2, 3]) : 1, y = monte ? rnd(-3, 6, [0]) : -rnd(4, 17); return [u, x, y, termes(u, (v) => x * v + y, r + 2)]; }, ([u, x, y, l]) => (monte ? l[1] > u : l[r + 1] > 5) && l[r] !== u && l[r] < 1000);
const S = t[r], op = monte ? (strict ? '>' : '\\geqslant') : strict ? '<' : '\\leqslant', W = (o) => `while u ${o} ${S}:`;
const bon = monte ? (strict ? '<=' : '<') : strict ? '>=' : '>', limite = monte ? (strict ? '<' : '<=') : strict ? '>' : '>=', contre = monte ? (strict ? '>' : '>=') : strict ? '<' : '<=';
return qcm({
title: 'Condition d\'une boucle de seuil', skill: 'Écrire un algorithme de recherche de seuil',
statement: `La suite $(u_n)$ est définie par $u_0 = ${u0}$ et $u_{n+1} = ${poly([a, b], 'u_n')}$. Elle est strictement ${monte ? 'croissante' : 'décroissante'}. Le programme doit afficher le plus petit entier $n$ tel que $u_n ${op} ${S}$.${programme([`u = ${u0}`, 'n = 0', 'while ... :', `    u = ${a === 1 ? 'u' : `${a} * u`} ${b > 0 ? '+' : '-'} ${Math.abs(b)}`, '    n = n + 1', 'print(n)'], 'python')}Quelle est la bonne troisième ligne ?`,
bon: W(bon), faux: melange([[W(limite), `Que se passe-t-il quand u vaut exactement $${S}$ ? Regarde si la boucle doit continuer ou s'arrêter.`], [W(contre), 'C\'est la condition cherchée. La boucle, elle, tourne **tant que** le but n\'est pas atteint. Ici, elle ne démarrerait même pas.'], [`while n < ${S}:`, 'La boucle compare le rang au seuil. C\'est le terme, dans la variable u, qu\'il faut surveiller.']]),
hint1: '« while » veut dire « tant que ». La boucle doit-elle continuer quand le but est atteint, ou quand il ne l\'est pas encore ?', hint2: `Le terme $u_{${r}}$ vaut exactement $${S}$. Vérifie-t-il $u_n ${op} ${S}$ ?`,
solution: `La boucle continue tant que $u_n ${op} ${S}$ est **faux**. La bonne ligne est « ${W(bon)} ».\n\nContrôle : $u_{${r - 1}} = ${t[r - 1]}$, $u_{${r}} = ${S}$ et $u_{${r + 1}} = ${t[r + 1]}$. ${strict ? `Au rang $${r}$, le terme est égal à $${S}$ : il faut continuer, et le programme affiche $${r + 1}$.` : `Au rang $${r}$, le terme est égal à $${S}$ : le but est atteint, et le programme affiche $${r}$.`}`
});
},
() => {
const [a, b, u0] = cherche(() => [pick([2, 3, 4, 5, -2, -3]), rnd(-9, 9, [0]), rnd(-4, 7, [0])], ([x, y, u]) => { const v = x * u + y; return v !== u && v !== 0 && x !== y && !(v % u === 0 && v / u === x) && v - u !== y; }), [, u1, u2] = termes(u0, (x) => a * x + b, 2);
const eq = (x, y) => `${y} = a \\times ${par(x)} + b`;
return exo({
title: 'Retrouver une relation de récurrence', skill: 'Déterminer une relation de récurrence à partir de termes',
statement: `Une suite vérifie $u_{n+1} = au_n + b$ pour tout entier naturel $n$, où $a$ et $b$ sont deux nombres fixes. On sait que $u_0 = ${u0}$, $u_1 = ${u1}$ et $u_2 = ${u2}$. Déterminer $a$ et $b$.\n\n*Saisir (a ; b), par exemple (6 ; -11).*`, answer: `(${a};${b})`,
hint1: 'Écris la relation pour $n = 0$, puis pour $n = 1$. Combien d\'inconnues reste-t-il ?', hint2: `On obtient $${eq(u0, u1)}$ et $${eq(u1, u2)}$. Soustrais ces deux égalités pour éliminer $b$.`,
solution: `Avec $n = 0$, puis $n = 1$, on obtient deux équations :\n\n$$\\begin{aligned} ${eq(u0, u1).replace(' =', ' &=')} \\\\ ${eq(u1, u2).replace(' =', ' &=')} \\end{aligned}$$\n\nOn soustrait la première de la deuxième pour éliminer $b$ : $${u2 - u1} = a \\times ${par(u1 - u0)}$, donc $a = ${a}$.\n\nLa première équation donne ensuite $b$ :\n\n$$b = ${u1} - ${par(a)} \\times ${par(u0)} = ${b}$$`,
fautes: [{ a: `(1;${u1 - u0})`, m: `Cette relation donne bien $u_1$, mais donne-t-elle $u_2 = ${u2}$ ? Il faut vérifier les **deux** égalités.` }, ...(u1 % u0 === 0 ? [{ a: `(${u1 / u0};0)`, m: `Cette relation donne bien $u_1$, mais donne-t-elle $u_2 = ${u2}$ ? Il faut vérifier les **deux** égalités.` }] : []), { a: `(${b};${a})`, m: 'As-tu échangé les deux nombres ? On écrit $a$, le coefficient de $u_n$, en premier.' }]
});
}
],
4: [
() => {
const [c, p, k] = cherche(() => { const x = pick(COUPLES); return [x, pick(x[4]), pick(x[5])]; }, ([, x, y]) => (100 * y) % x === 0 && x !== 50), s = c[6], N = 100 * k / p, q = nb((100 + s * p) / 100), g = s < 0 ? '+' : '-';
return exo({
title: 'Une quantité qui reste stable', skill: 'Chercher le premier terme qui rend une suite constante',
statement: `${dit(c, p, k)}\n\nLe gestionnaire voudrait que le nombre ${c[1]} soit le même d'une ${c[2]} à l'autre. Quel doit être ce nombre au départ ?`, answer: String(N),
hint1: 'Note $u_n$ la quantité à l\'étape $n$. Quelle égalité entre $u_{n+1}$ et $u_n$ traduit « rester le même » ?', hint2: `La relation est $u_{n+1} = ${q}u_n ${g} ${k}$. Cherche $x$ tel que $x = ${q}x ${g} ${k}$.`,
solution: `Soit $u_n$ le nombre ${c[1]} au bout de $n$ ${c[3]}. On a $u_{n+1} = ${q}u_n ${g} ${k}$ pour tout $n$.\n\nLa quantité reste la même si $u_1 = u_0$. On résout $x = ${q}x ${g} ${k}$, c'est-à-dire $${nb(p / 100)}x = ${k}$, donc $x = ${nb(N)}$.\n\nContrôle : $${p}\\,\\%$ de $${nb(N)}$ font $${k}$. Ce qu'on ajoute compense exactement ce qu'on retire.`,
fautes: [{ a: [100 * k / (100 + s * p)], m: `Tu as résolu $${q}x = ${k}$. Il faut que la quantité soit la même avant et après : l'inconnue apparaît des deux côtés.` }, { a: String(k), m: `C'est la quantité ${s < 0 ? 'ajoutée' : 'retirée'} à chaque étape. Que se passerait-il en partant de ce nombre ?` }, { a: [k * p / 100], m: `Le pourcentage ne porte pas sur $${k}$ : il porte sur la quantité totale, qui est l'inconnue.` }]
});
},
() => {
const [q, k] = cherche(() => [pick([0.7, 0.78, 0.82, 0.83, 0.85, 0.86, 0.87, 0.88, 0.89, 0.91, 0.93, 0.94]), rnd(1, 4)], ([x, y]) => x / (1 - x) - y > 1.1), lim = q / (1 - q), n0 = Math.ceil(lim - k), Q = nb(q), z = Math.round(100 * (1 - q)) / 100, droite = Math.round((q - k * z) * 1e4) / 1e4;
const reste = droite / z, S = Math.round((q * (k + 1) - k) * 1e4) / 1e4;
return exo({
title: 'Rang du plus grand terme', skill: 'Utiliser le quotient de deux termes consécutifs',
statement: `Soit $u_n = (n + ${k}) \\times ${Q}^n$ pour tout entier naturel $n$. La suite augmente d'abord, puis diminue. Pour quel rang $n$ le terme $u_n$ est-il le plus grand ?\n\n*Saisir un nombre entier.*`, answer: String(n0),
hint1: 'Les termes sont strictement positifs, et la formule contient une puissance : quelle méthode compare le mieux deux termes qui se suivent ?', hint2: `$\\dfrac{u_{n+1}}{u_n} = \\dfrac{${Q}(n + ${k + 1})}{n + ${k}}$. Pour quels entiers $n$ ce quotient est-il supérieur à $1$ ?`,
solution: `Les termes sont strictement positifs. On calcule le quotient :\n\n$$\\frac{u_{n+1}}{u_n} = \\frac{(n + ${k + 1}) \\times ${Q}^{n+1}}{(n + ${k}) \\times ${Q}^n} = \\frac{${Q}(n + ${k + 1})}{n + ${k}}$$\n\nIl est supérieur à $1$ quand $${Q}(n + ${k + 1}) > n + ${k}$, c'est-à-dire $${nb(S)} > ${nb(z)}n$, soit $n < \\dfrac{${nb(S)}}{${nb(z)}}$. Ce quotient vaut environ $${nb(Math.round(reste * 100) / 100)}$.\n\nPour $n \\leqslant ${n0 - 1}$, on a donc $u_{n+1} > u_n$, et le dernier de ces passages mène à $u_{${n0}}$. À partir du rang $${n0}$, les termes diminuent. Le plus grand terme est $u_{${n0}}$.`,
fautes: [{ a: String(n0 - 1), m: 'À ce rang, compare $u_{n+1}$ et $u_n$ : le terme suivant est-il plus grand ou plus petit ?' }, { a: String(n0 + 1), m: 'À ce rang, compare $u_n$ avec le terme précédent : lequel est le plus grand ?' }, ...(k > 1 ? [{ a: String(Math.ceil(lim)), m: `C'est le rang obtenu pour $n \\times ${Q}^n$. As-tu gardé le nombre $${k}$ du facteur $n + ${k}$ ?` }] : []), { a: '0', m: 'La puissance diminue, mais l\'autre facteur augmente. Compare $u_0$ et $u_1$.' }]
});
},
() => {
const P = pick([[1, 2], [1, 2], [1, 3], [1, 2, 3]]), n = rnd(P.length > 2 ? 6 : P[1] === 3 ? 7 : 5, P.length > 2 ? 8 : 9), u = [1];
for (let i = 1; i <= n + 1; i++) u.push(P.reduce((x, p) => x + (i >= p ? u[i - p] : 0), 0));
const sauts = P.length > 2 ? '$1$, $2$ ou $3$' : `$1$ ou $${P[1]}$`, m = P[P.length - 1];
const pet = m === 2 ? '$u_3 = 3$ : $1 + 1 + 1$, $1 + 2$ et $2 + 1$' : P.length > 2 ? '$u_3 = 4$ : $1 + 1 + 1$, $1 + 2$, $2 + 1$ et $3$' : '$u_4 = 3$ : $1 + 1 + 1 + 1$, $1 + 3$ et $3 + 1$';
const [decor, objet, dernier] = pick([[`On monte un escalier de $n$ marches. À chaque pas, on monte ${sauts} marches.`, 'façons de monter', 'dernier pas'], [`On remplit une bande de $n$ cases avec des briques de longueur ${sauts}, sans trou.`, 'façons de remplir la bande', 'dernière brique'], [`Un rythme de musique dure $n$ temps. Il est formé de notes de ${sauts} temps.`, 'rythmes possibles', 'dernière note']]);
const rel = P.map((p) => `u_{n-${p}}`).join(' + '), av = dernier[7] === ' ' && dernier.startsWith('dernier ') ? `le ${dernier}` : `la ${dernier}`;
return exo({
title: 'Compter avec une récurrence', skill: 'Trouver une relation de récurrence dans un dénombrement',
statement: `${decor} On note $u_n$ le nombre de ${objet}. L'ordre compte : par exemple, ${pet}.\n\nCalculer $u_{${n}}$.`, answer: String(u[n]),
hint1: `Regarde ${av} : quelles longueurs peut-${/^le/.test(av) ? 'il' : 'elle'} avoir ? Dans chaque cas, que reste-t-il à compter ?`, hint2: `On obtient $u_n = ${rel}$ pour $n \\geqslant ${m + 1}$. Pars des premiers termes, puis avance.`,
solution: `On classe selon la longueur ${av.replace(/^le /, 'du ').replace(/^la /, 'de la ')} : ${sauts}. Il y a ${P.map((p) => `$u_{n-${p}}$`).join(P.length > 2 ? ', ' : ' et ')} façons, dans cet ordre, de compléter ce qui précède. Donc $u_n = ${rel}$ pour $n \\geqslant ${m + 1}$.${tableau([['$n$', ...u.slice(1, n + 1).map((_, i) => `$${i + 1}$`)], ['$u_n$', ...u.slice(1, n + 1).map((x) => `$${x}$`)]])}Les $${m}$ premiers termes se comptent à la main. On trouve $u_{${n}} = ${u[n]}$.`,
fautes: [{ a: [String(u[n - 1]), String(u[n + 1])], m: 'Es-tu au bon rang ? Écris le numéro du terme au-dessus de chaque résultat.' }, { a: [String(2 ** (n - 1)), String(2 ** n)], m: 'Tu as doublé à chaque étape. Vérifie cette idée sur un petit cas, en écrivant toutes les possibilités.' }, ...(u[n - 1] === n ? [] : [{ a: String(n), m: 'Tu as peut-être supposé que $u_n = n$. Vérifie sur les premiers cas, en écrivant toutes les possibilités, dans tous les ordres.' }])]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["1A5"] = "816ee0";
