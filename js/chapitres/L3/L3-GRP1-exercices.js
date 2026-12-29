// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL3.js, js/complementsL3b.js, js/complementsL3c.js, js/complementsL3d.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
_mcqMots(m, ...args) {
const q = this.makeMcq(...args), dits = (q.fautes || []).map((f) => f.a);
const reste = q.options.filter((o, i) => i !== q.correctIndex && !dits.includes(o));
if (reste.length) q.fautes = [...(q.fautes || []), ...reste.map((a) => ({ a, m }))];
return q;
},
generateL3_GRP1(tier) {
const more = this._L23_more('L3GRP1', tier);
if (more) return more;
const C = 'L3-GRP1';
if (tier === 1) {
const n = this.randInt(6, 40);
const k = this.randInt(2, n - 1);
const g = this.gcd(k, n);
const ord = n / g;
return this._mcqMots(`Multiplie $\\bar{${k}}$ par cet entier : obtiens-tu $\\bar{0}$ ? Est-ce le plus petit entier strictement positif qui convient ?`, C, 1, "Ordre d'un élément de $\\mathbb{Z}/n\\mathbb{Z}$",
"Calculer l'ordre d'une classe dans un groupe cyclique",
`Dans le groupe additif $(\\mathbb{Z}/${n}\\mathbb{Z}, +)$, quel est l'ordre de la classe $\\bar{${k}}$ ?`,
`$${ord}$`,
[
[`$${g}$`, `C'est $k \\wedge n$, avec $k = ${k}$. Quel est le plus petit entier $m \\geq 1$ tel que $m\\,\\bar{${k}} = \\bar{0}$ ?`],
[`$${n}$`, `On a bien $${n}\\,\\bar{${k}} = \\bar{0}$, mais un entier strictement positif plus petit convient déjà.`],
[`$${k}$`, `C'est le représentant de la classe, pas son ordre. Quel est le plus petit entier $m \\geq 1$ tel que $m\\,\\bar{${k}} = \\bar{0}$ ?`],
[`$${n - k}$`, `C'est un représentant de l'opposé de $\\bar{${k}}$, pas son ordre.`],
[`$${2 * ord}$`, `Multiplier $\\bar{${k}}$ par cet entier donne bien $\\bar{0}$, mais un entier strictement positif plus petit convient déjà.`]
],
"L'ordre de $\\bar{k}$ est le plus petit entier $m \\geq 1$ tel que $n$ divise $mk$.",
`Calcule $${k} \\wedge ${n}$.`,
`L'ordre de $\\bar{k}$ dans $\\mathbb{Z}/n\\mathbb{Z}$ vaut $\\dfrac{n}{k \\wedge n}$. Ici $${k} \\wedge ${n} = ${g}$, donc l'ordre de $\\bar{${k}}$ est $${n} / ${g} = ${ord}$.`);
}
if (tier === 2) {
if (Math.random() < 0.5) {
const n = this.randInt(8, 60);
const phi = this._L3phi(n);
return this.makeMcq(C, 2, "Générateurs d'un groupe cyclique",
"Dénombrer les générateurs de $\\mathbb{Z}/n\\mathbb{Z}$ avec l'indicatrice d'Euler",
`Combien le groupe cyclique $(\\mathbb{Z}/${n}\\mathbb{Z}, +)$ possède-t-il de générateurs ?`,
`$${phi}$`,
[[`$${n - 1}$`, `Tous les éléments non nuls ont été comptés : un diviseur de $${n}$ autre que $1$ engendre-t-il le groupe entier ?`], [`$${n - phi}$`, 'C\'est le nombre d\'éléments qui n\'engendrent pas le groupe : il reste à passer au complémentaire.'], [`$${this._L3divisors(n).length}$`, 'C\'est le nombre de diviseurs, donc de sous-groupes du groupe cyclique, et non de générateurs.'], [`$${Math.floor(n / 2)}$`, n % 2 ? `Un élément sur deux : d'où viendrait cette proportion, alors que $${n}$ est impair ? Écarter plutôt les multiples de ses facteurs premiers.` : `Seules les classes paires ont été écartées : les autres facteurs premiers de $${n}$ comptent aussi.`], [`$${phi / 2}$`, 'Un générateur et son opposé ont été comptés une seule fois : ils engendrent le même groupe, mais ce sont deux éléments différents.']],
"La classe $\\bar{k}$ engendre $\\mathbb{Z}/n\\mathbb{Z}$ si et seulement si $k \\wedge n = 1$.",
`Décompose $${n}$ en facteurs premiers et utilise $\\varphi(n) = n \\prod_{p \\mid n} \\left(1 - \\frac{1}{p}\\right)$.`,
`Les générateurs sont les $\\bar{k}$ avec $k \\wedge ${n} = 1$. Leur nombre est $\\varphi(${n})$ ; comme ${this._L3factorTex(n) === String(n) ? `$${n}$ est premier` : `$${n} = ${this._L3factorTex(n)}$`}, on obtient $\\varphi(${n}) = ${phi}$.`);
}
const N = this.randChoice([12, 18, 20, 24, 28, 30, 36, 40, 42, 45, 48, 50, 54, 56, 60, 63, 72, 84, 90, 100]);
const divs = this._L3divisors(N).filter((d) => d > 1 && d < N);
const d = this.randChoice(divs);
const non = this.shuffleArray([...Array(N - 2).keys()].map((i) => i + 2).filter((x) => N % x !== 0)).slice(0, 3);
return this.makeMcq(C, 2, 'Théorème de Lagrange et sous-groupes d\'un groupe cyclique',
"Utiliser Lagrange et la structure des sous-groupes de $\\mathbb{Z}/n\\mathbb{Z}$",
`Soit $G$ un groupe cyclique d'ordre $${N}$. Lequel des entiers suivants est l'ordre d'un sous-groupe de $G$ ?`,
`$${d}$`,
non.map((x) => [`$${x}$`, `D'après le théorème de Lagrange, l'ordre d'un sous-groupe divise $${N}$ : la division de $${N}$ par $${x}$ tombe-t-elle juste ?`]),
"D'après le théorème de Lagrange, l'ordre d'un sous-groupe divise l'ordre du groupe.",
"Dans un groupe cyclique d'ordre $n$, il existe exactement un sous-groupe d'ordre $d$ pour chaque diviseur $d$ de $n$.",
`Par Lagrange, l'ordre d'un sous-groupe divise $${N}$ : seul $${d}$ convient parmi les propositions. Réciproquement, $G$ étant cyclique, il possède un (unique) sous-groupe d'ordre $${d}$.`);
}
if (tier === 3) {
let n;
let cycles;
do {
n = this.randInt(6, 10);
const perm = this.shuffleArray([...Array(n).keys()].map((i) => i + 1));
const seen = new Set();
cycles = [];
for (let i = 1; i <= n; i++) {
if (seen.has(i)) continue;
const cyc = [];
let j = i;
while (!seen.has(j)) { seen.add(j); cyc.push(j); j = perm[j - 1]; }
if (cyc.length > 1) cycles.push(cyc);
}
} while (cycles.length < 2);
const lens = cycles.map((c) => c.length);
const lcmAll = lens.reduce((a, b) => this.lcm(a, b), 1);
const sum = lens.reduce((a, b) => a + b, 0);
const prod = lens.reduce((a, b) => a * b, 1);
const sig = lens.reduce((s, l) => s * ((l - 1) % 2 ? -1 : 1), 1);
const sigmaTex = cycles.map((c) => '(' + c.join('\\;') + ')').join('');
return this.makeMcq(C, 3, "Ordre d'une permutation",
'Décomposer en cycles disjoints et utiliser le PPCM des longueurs',
`Dans le groupe symétrique $\\mathfrak{S}_{${n}}$, on considère $\\sigma = ${sigmaTex}$ (produit de cycles à supports disjoints). Quel est l'ordre de $\\sigma$ ?`,
`$${lcmAll}$`,
[[`$${sum}$`, 'Les longueurs des cycles ne s\'ajoutent pas : l\'ordre est le plus petit $k \\geq 1$ pour lequel chaque cycle, élevé à la puissance $k$, donne l\'identité.'], [`$${prod}$`, 'Cette puissance de $\\sigma$ est bien l\'identité, mais une plus petite convient déjà : les longueurs ont un facteur commun.'], [`$${Math.max(...lens)}$`, 'Cette puissance ramène le plus long cycle à l\'identité, mais pas tous les autres : vérifier avec un cycle plus court.'], [`$${n}$`, `C'est le nombre d'éléments sur lesquels $\\sigma$ agit, pas son ordre : regarder la longueur de chaque cycle.`], [`$${this._L3fact(n)}$`, `C'est l'ordre du groupe $\\mathfrak{S}_{${n}}$ tout entier, et non celui de l'élément $\\sigma$.`]],
"Des cycles à supports disjoints commutent.",
"L'ordre d'un $\\ell$-cycle est $\\ell$ ; l'ordre d'un produit de cycles disjoints est le PPCM des longueurs.",
`Les longueurs des cycles sont $${lens.join(', ')}$. L'ordre de $\\sigma$ est donc $\\operatorname{ppcm}(${lens.join(', ')}) = ${lcmAll}$. (Au passage, sa signature vaut $\\varepsilon(\\sigma) = ${sig}$.)`);
}
if (Math.random() < 0.5) {
const n = this.randChoice([12, 18, 20, 24, 30, 36, 40, 42, 48, 60, 72, 84, 90]);
const d = this.randChoice(this._L3divisors(n).filter((x) => x > 2 && x < n));
const ans = this._L3phi(d);
return this.makeMcq(C, 4, "Éléments d'ordre donné dans un groupe cyclique",
'Dénombrer les éléments d\'un ordre fixé dans $\\mathbb{Z}/n\\mathbb{Z}$',
`Combien d'éléments d'ordre exactement $${d}$ le groupe $(\\mathbb{Z}/${n}\\mathbb{Z}, +)$ contient-il ?`,
`$${ans}$`,
[`$${d}$`, `$${n / d}$`, `$${this._L3phi(n)}$`, `$${d - 1}$`, `$${2 * ans}$`, '$1$', `$${d + 1}$`, `$${ans + 1}$`, `$${n}$`],
`Les éléments d'ordre divisant $${d}$ forment l'unique sous-groupe d'ordre $${d}$, cyclique.`,
"Dans un groupe cyclique d'ordre $d$, il y a $\\varphi(d)$ générateurs.",
`Comme $${d}$ divise $${n}$, les éléments d'ordre $${d}$ sont exactement les générateurs de l'unique sous-groupe d'ordre $${d}$ (engendré par $\\bar{${n / d}}$), isomorphe à $\\mathbb{Z}/${d}\\mathbb{Z}$. Il y en a $\\varphi(${d}) = ${ans}$.`);
}
const m = this.randInt(4, 18);
const nn = this.randInt(4, 18);
const a = this.randInt(1, m - 1);
const b = this.randInt(1, nn - 1);
const oa = m / this.gcd(a, m);
const ob = nn / this.gcd(b, nn);
const ans = this.lcm(oa, ob);
return this.makeMcq(C, 4, "Ordre d'un élément d'un produit direct",
'Utiliser le PPCM des ordres des composantes',
`Dans le groupe produit $\\mathbb{Z}/${m}\\mathbb{Z} \\times \\mathbb{Z}/${nn}\\mathbb{Z}$, quel est l'ordre de l'élément $(\\bar{${a}}, \\bar{${b}})$ ?`,
`$${ans}$`,
[`$${oa * ob}$`, `$${m * nn}$`, `$${oa + ob}$`, `$${this.lcm(m, nn)}$`, `$${Math.max(oa, ob)}$`, `$${2 * ans}$`, `$${ans + 1}$`, `$${this.gcd(oa, ob)}$`],
"L'ordre de $(x, y)$ est le plus petit $k \\geq 1$ tel que $kx = 0$ et $ky = 0$.",
"Calcule séparément l'ordre de chaque composante.",
`L'ordre de $\\bar{${a}}$ dans $\\mathbb{Z}/${m}\\mathbb{Z}$ est $${m} / (${a} \\wedge ${m}) = ${oa}$ et celui de $\\bar{${b}}$ dans $\\mathbb{Z}/${nn}\\mathbb{Z}$ est $${nn} / (${b} \\wedge ${nn}) = ${ob}$. L'ordre du couple est $\\operatorname{ppcm}(${oa}, ${ob}) = ${ans}$.`);
},
_L3phi(n) {
let r = n;
for (const [p] of this._L3factor(n)) r = r / p * (p - 1);
return r;
},
_L3GRP1_fams(tier) {
return { 1: [this._L3GRP1_quot, this._L3GRP1_subgrp], 2: [this._L3GRP1_ordMult], 3: [this._L3GRP1_kerIm, this._L3GRP1_morph], 4: [this._L3GRP1_prodTors] }[tier];
},
_L3GRP1_quot() {
const n = this.randChoice([12, 15, 18, 20, 24, 30, 36, 40, 42, 45, 48, 60]);
let a;
do { a = this.randInt(2, n - 1); } while (this.gcd(a, n) === 1);
const g = this.gcd(a, n);
return this.makeMcq('L3-GRP1', 1, 'Ordre d\'un groupe quotient cyclique',
'Construire un groupe quotient et calculer son ordre',
`Dans $G = \\mathbb{Z}/${n}\\mathbb{Z}$, soit $H = \\langle \\overline{${a}} \\rangle$. Quel est l'ordre du groupe quotient $G/H$ ?`,
`$|G/H| = ${g}$`,
[n / g, a, n - a, n / a > 1 && Number.isInteger(n / a) ? a : g + 1].filter((x) => x !== g).map((x) => `$|G/H| = ${x}$`),
`$H$ est engendré par $\\overline{${a}}$ : son ordre est l'ordre de $\\overline{${a}}$ dans $\\mathbb{Z}/${n}\\mathbb{Z}$.`,
'L\'ordre de $\\overline{a}$ dans $\\mathbb{Z}/n\\mathbb{Z}$ vaut $\\frac{n}{a \\wedge n}$ ; puis Lagrange : $|G/H| = \\frac{|G|}{|H|}$.',
`$${a} \\wedge ${n} = ${g}$, donc $|H| = ${n / g}$ et $|G/H| = \\frac{${n}}{${n / g}} = ${g}$ (en fait $H = \\langle \\overline{${g}} \\rangle$ et $G/H \\simeq \\mathbb{Z}/${g}\\mathbb{Z}$).`
);
},
_L3GRP1_kerIm() {
let n, m, k;
do { n = this.randChoice([6, 8, 9, 10, 12, 15, 18, 20, 24]); m = this.randChoice([4, 6, 8, 9, 10, 12, 15]); k = this.randInt(1, m - 1); } while ((k * n) % m !== 0 || m === n);
const im = m / this.gcd(k, m);
const ker = n / im;
const ask = this.randChoice(['ker', 'im']);
const ans = ask === 'ker' ? ker : im;
const lab = ask === 'ker' ? '|\\ker f|' : '|\\mathrm{Im} f|';
return this.makeMcq('L3-GRP1', 3, 'Premier théorème d\'isomorphisme',
'Appliquer $G/\\ker f \\simeq \\mathrm{Im} f$',
`Le morphisme $f : \\mathbb{Z}/${n}\\mathbb{Z} \\to \\mathbb{Z}/${m}\\mathbb{Z}$, $\\overline{x} \\mapsto \\overline{${this.coefStr(k, 'x')}}$ est bien défini (car $${m}$ divise $${k} \\times ${n}$). Calculer $${lab}$.`,
`$${lab} = ${ans}$`,
[ask === 'ker' ? im : ker, this.gcd(k, m), n, m].filter((x) => x !== ans).map((x) => `$${lab} = ${x}$`),
'$\\mathrm{Im} f$ est le sous-groupe du groupe d\'arrivée engendré par $f(\\overline{1})$, et le premier théorème d\'isomorphisme donne $|\\ker f| \\times |\\mathrm{Im} f| = |G|$.',
'Dans $\\mathbb{Z}/q\\mathbb{Z}$, la classe $\\overline{a}$ est d\'ordre $\\frac{q}{a \\wedge q}$ : applique-le à $f(\\overline{1})$, puis déduis l\'autre cardinal du produit.',
`$\\mathrm{Im} f = \\langle \\overline{${k}} \\rangle$ est d'ordre $\\frac{${m}}{${k} \\wedge ${m}} = ${im}$, et $|\\ker f| = \\frac{${n}}{${im}} = ${ker}$.`
);
},
_L3GRP1_subgrp() {
const n = this.randChoice([12, 18, 20, 24, 28, 30, 36, 40, 42, 44, 45, 48, 50, 52, 54, 56, 60, 63, 72, 75, 80, 84, 90, 96, 100]);
const F = this._L3factor(n);
const ans = F.reduce((s, [, e]) => s * (e + 1), 1);
return this.makeExact('L3-GRP1', 1, 'Nombre de sous-groupes de $\\mathbb{Z}/n\\mathbb{Z}$',
'Décrire les sous-groupes d\'un groupe cyclique',
`Combien le groupe cyclique $(\\mathbb{Z}/${n}\\mathbb{Z}, +)$ possède-t-il de sous-groupes (en comptant $\\{\\bar{0}\\}$ et le groupe tout entier) ?`,
String(ans),
'Dans un groupe cyclique d\'ordre $n$, il existe exactement un sous-groupe d\'ordre $d$ pour chaque diviseur positif $d$ de $n$.',
`Tu dois donc compter les diviseurs positifs de $${n} = ${this._L3factorTex(n)}$ : un diviseur s'obtient en choisissant l'exposant de chaque facteur premier.`,
`Les sous-groupes de $\\mathbb{Z}/${n}\\mathbb{Z}$ sont les $\\langle \\overline{${n}/d} \\rangle$, d'ordre $d$, pour $d$ diviseur de $${n}$. Comme $${n} = ${this._L3factorTex(n)}$, le nombre de diviseurs est $${F.map(([, e]) => `(${e} + 1)`).join(' \\times ')} = ${ans}$ : il y a $${ans}$ sous-groupes.`
);
},
_L3GRP1_ordMult() {
let n, a, k, pw;
for (;;) {
n = this.randChoice([7, 9, 11, 13, 14, 15, 17, 18, 19, 20, 21, 22, 26, 27]);
a = this.randInt(2, n - 2);
if (this.gcd(a, n) !== 1) continue;
pw = [a]; while (pw[pw.length - 1] !== 1) pw.push((pw[pw.length - 1] * a) % n);
k = pw.length;
if (k >= 3) break;
}
const phi = this._L3phi(n);
const P = (i) => (i === 0 ? String(a) : `${a}^{${i + 1}}`);
return this.makeExact('L3-GRP1', 2, 'Ordre d\'un élément de $(\\mathbb{Z}/n\\mathbb{Z})^\\times$',
'Calculer l\'ordre d\'un élément dans un groupe multiplicatif fini',
`Dans le groupe multiplicatif $(\\mathbb{Z}/${n}\\mathbb{Z})^\\times$, déterminer l'ordre de la classe $\\bar{${a}}$.`,
String(k),
`L'ordre de $\\bar{${a}}$ est le plus petit entier $k \\geq 1$ tel que $${a}^k \\equiv 1 \\pmod{${n}}$ ; d'après le théorème de Lagrange, il divise $\\varphi(${n}) = ${phi}$.`,
`Calcule les puissances successives modulo $${n}$ en réduisant à chaque étape : $${a}^2 \\equiv ${pw[1]} \\pmod{${n}}$, puis continue.`,
`Modulo $${n}$ : $${pw.map((v, i) => `${P(i)} \\equiv ${v}`).join(', \\ ')}$. La première puissance congrue à $1$ est $${P(k - 1)}$, donc $\\bar{${a}}$ est d'ordre $${k}$ (et $${k}$ divise bien $${phi}$).`
);
},
_L3GRP1_morph() {
let m, n, g;
do { m = this.randInt(4, 40); n = this.randInt(4, 40); g = this.gcd(m, n); } while (m === n || g < 2 || g === m || g === n);
return this.makeExact('L3-GRP1', 3, 'Morphismes entre groupes cycliques',
'Déterminer un morphisme de groupes cycliques par l\'image d\'un générateur',
`Combien existe-t-il de morphismes de groupes de $(\\mathbb{Z}/${m}\\mathbb{Z}, +)$ dans $(\\mathbb{Z}/${n}\\mathbb{Z}, +)$ ?`,
String(g),
`Un morphisme $f$ est déterminé par $y = f(\\bar{1})$, et une valeur $y \\in \\mathbb{Z}/${n}\\mathbb{Z}$ convient si et seulement si $${m}\\,y = \\bar{0}$ (car $\\bar{1}$ est d'ordre $${m}$).`,
`Il s'agit donc de compter les solutions de $${m}\\,y \\equiv 0 \\pmod{${n}}$ dans $\\mathbb{Z}/${n}\\mathbb{Z}$ ; commence par calculer $${m} \\wedge ${n}$.`,
`Comme $${m} \\wedge ${n} = ${g}$, $${m}\\,y \\equiv 0 \\pmod{${n}}$ équivaut à $${n / g} \\mid ${m / g}\\,y$, soit $${n / g} \\mid y$ (car $${m / g} \\wedge ${n / g} = 1$). Les solutions sont les multiples de $${n / g}$ modulo $${n}$ : il y en a $${g}$, donc $${g}$ morphismes.`
);
},
_L3GRP1_prodTors() {
let m, n, k, g1, g2;
do { m = this.randInt(4, 30); n = this.randInt(4, 30); k = this.randInt(2, 12); g1 = this.gcd(k, m); g2 = this.gcd(k, n); } while (m === n || g1 < 2 || g2 < 2 || g1 * g2 === m * n);
return this.makeExact('L3-GRP1', 4, 'Éléments d\'ordre divisant $k$ dans un produit',
'Résoudre $kx = 0$ composante par composante dans un produit de groupes cycliques',
`Dans le groupe $G = \\mathbb{Z}/${m}\\mathbb{Z} \\times \\mathbb{Z}/${n}\\mathbb{Z}$, combien d'éléments $x$ vérifient $${k}x = 0$ (c'est-à-dire ont un ordre divisant $${k}$) ?`,
String(g1 * g2),
`$${k}(a, b) = (\\bar{0}, \\bar{0})$ si et seulement si $${k}a = \\bar{0}$ dans $\\mathbb{Z}/${m}\\mathbb{Z}$ et $${k}b = \\bar{0}$ dans $\\mathbb{Z}/${n}\\mathbb{Z}$ : on compte séparément les deux composantes.`,
`Dans $\\mathbb{Z}/${m}\\mathbb{Z}$, l'équation $${k}a = \\bar{0}$ a exactement $${k} \\wedge ${m} = ${g1}$ solutions (les multiples de $${m / g1}$). Fais de même dans $\\mathbb{Z}/${n}\\mathbb{Z}$.`,
`$${k}a = \\bar{0}$ dans $\\mathbb{Z}/${m}\\mathbb{Z}$ a $${k} \\wedge ${m} = ${g1}$ solutions et $${k}b = \\bar{0}$ dans $\\mathbb{Z}/${n}\\mathbb{Z}$ en a $${k} \\wedge ${n} = ${g2}$. Il y a donc $${g1} \\times ${g2} = ${g1 * g2}$ éléments de $G$ d'ordre divisant $${k}$.`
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
const suite = (a, b) => [...Array(b - a + 1)].map((_, i) => a + i);
const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;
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
const rep = (l) => `(${l.join(';')})`;
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const ppcm = (a, b) => a * b / pgcd(a, b);
const premier = (n) => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
const diviseurs = (n) => suite(1, n).filter((d) => n % d === 0);
const phi = (n) => suite(1, n).filter((k) => pgcd(k, n) === 1).length;
const mod = (a, n) => ((a % n) + n) % n;
const s_ = (n) => (n > 1 ? 's' : '');
const exo = (o) => Object.assign({ type: 'exact' }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const propo = (t, v, p) => ({ t, v, p });
const juger = (o) => {
const k = rnd(1, 3);
return G._multiQuestion({
titre: o.titre, competence: o.competence, sujet: o.sujet, indice: o.indice, indice2: o.indice2,
propositions: melange(o.vrai).slice(0, k).concat(melange(o.faux).slice(0, 4 - k))
});
};
const preuve = (titre, sujet, etapes, retenir, indice) => G._orderQuestion({ titre: 'Ordonner une preuve : ' + titre, sujet, etapes, retenir, indice, competence: 'Organiser une démonstration' });
const erreur = (sujet, competence, b) => G._errorQuestion({ sujet, competence, intro: b.intro, lignes: b.l, fausse: b.f, pourquoi: b.p, correction: b.c, indice: b.i, indice2: b.i2 });
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--fig-bleu, #2563eb)', RED = 'var(--fig-rouge, #dc2626)';
const R2 = (v) => Math.round(v * 100) / 100;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const cycles = (s) => { const vu = new Set(), out = []; s.forEach((_, i) => { if (vu.has(i)) return; const c = []; for (let j = i; !vu.has(j); j = s[j] - 1) { vu.add(j); c.push(j + 1); } if (c.length > 1) out.push(c); }); return out; };
const cyc = (list) => (list.length ? list.map((c) => `(${c.join(r`\,`)})`).join('') : r`\text{id}`);
const deCycles = (n, list) => { const s = suite(1, n); list.forEach((c) => c.forEach((x, i) => { s[x - 1] = c[(i + 1) % c.length]; })); return s; };
const deuxLignes = (s) => mat([suite(1, s.length), s]);
const ordreDe = (s) => cycles(s).reduce((m, c) => ppcm(m, c.length), 1);
const signe = (s) => (cycles(s).reduce((m, c) => m + c.length - 1, 0) % 2 ? -1 : 1);
const cl = (k) => (String(k).length > 1 ? r`\overline{${k}}` : r`\bar{${k}}`);
const ZZ = (n) => r`\mathbb{Z}/${n}\mathbb{Z}`;
const permAlea = (n) => melange(suite(1, n));
const lireCycle = (s) => cycles(s).map((c) => `$${c.concat(c[0]).join(r` \to `)}$`).join(', puis ');
const permOrdreSigne = () => {
const n = rnd(6, 8); let s;
do s = permAlea(n); while (cycles(s).length < 2 || ordreDe(s) > 15);
const c = cycles(s), o = ordreDe(s), e = signe(s), pairs = c.filter((x) => x.length % 2 === 0).length;
return exo({
title: 'Ordre et signature d\'une permutation donnée par ses images', skill: 'Décomposer une permutation en cycles disjoints',
statement: r`Soit $\sigma = ${deuxLignes(s)}$ dans $\mathfrak{S}_{${n}}$.

**Donner l'ordre $m$ et la signature $\varepsilon$ de $\sigma$.**

*Écrire le couple $(m ; \varepsilon)$, par exemple (6 ; -1).*`,
answer: rep([o, e]), placeholder: '(m ; ε)',
hint1: r`Pars de $1$ et suis les images jusqu'à revenir à $1$ : tu obtiens un premier cycle. Recommence avec un nombre qui n'y figure pas.`, hint2: r`Pour des cycles disjoints, l'ordre est le PPCM des longueurs, et un cycle de longueur $k$ a pour signature $(-1)^{k-1}$.`,
solution: r`**Cycles.** On suit les images : ${lireCycle(s)}. Donc $\sigma = ${cyc(c)}$.

**Ordre.** Les cycles sont disjoints : $m = \text{ppcm}(${c.map((x) => x.length).join(', ')}) = ${o}$.

**Signature.** Un cycle de longueur paire a pour signature $-1$, un cycle de longueur impaire $1$. Il y a ici ${pairs} cycle${s_(pairs)} de longueur paire, donc $\varepsilon = ${e}$.`
});
};
const classeQuotient = () => {
let n, d, g, a;
do { n = pick([12, 15, 16, 18, 20, 24, 28, 30, 36, 40, 42]); g = rnd(4, n - 2); d = pgcd(g, n); a = rnd(5, n - 1); } while (d < 3 || d === g || a <= d || a % d === 0 || n / d < 3);
return exo({
title: 'Classes modulo un sous-groupe', skill: 'Décrire les classes d\'un quotient de Z/nZ',
statement: r`Dans $G = ${ZZ(n)}$, soit $H$ le sous-groupe engendré par $${cl(g)}$.

**Donner l'indice $i = [G : H]$ et le plus petit entier $k \ge 0$ tel que $\bar{k}$ soit dans la classe $${cl(a)} + H$.**

*Écrire le couple $(i ; k)$.*`,
answer: rep([d, a % d]), placeholder: '(i ; k)',
hint1: r`Cherche un générateur plus simple de $H$ : c'est le PGCD de $${g}$ et de $${n}$ qui compte.`, hint2: r`Si $H = \langle \bar{d} \rangle$ avec $d$ diviseur de $${n}$, deux entiers sont dans la même classe si et seulement s'ils ont le même reste modulo $d$.`,
solution: r`**Le sous-groupe.** $${g} \wedge ${n} = ${d}$. Donc $H = \langle ${cl(d)} \rangle$ : ce sont les classes des multiples de $${d}$. Il a $\dfrac{${n}}{${d}} = ${n / d}$ éléments.

**L'indice.** Par le théorème de Lagrange, $i = \dfrac{${n}}{${n / d}} = ${d}$.

**Le représentant.** $\bar{k} \in ${cl(a)} + H$ si et seulement si $k - ${a}$ est un multiple de $${d}$. Or $${a} = ${d} \times ${Math.floor(a / d)} + ${a % d}$, donc $k = ${a % d}$.`
});
};
const estSousGroupe = (n, l) => l.includes(0) && l.every((a) => l.every((b) => l.includes(mod(a - b, n))));
const sousGroupesZn = () => {
const n = pick([12, 16, 18, 20, 24, 30]), D = diviseurs(n).filter((d) => d > 1 && d < n && n / d <= 6);
const ens = (l) => r`\{${l.map(cl).join(', ')}\}`, mult = (d) => suite(0, n / d - 1).map((k) => k * d);
const bons = melange(D).slice(0, rnd(1, Math.min(3, D.length))).map(mult);
const faux = [];
while (faux.length + bons.length < 4) {
const d = pick(D), a = rnd(2, n - 1), m = mult(d);
const l = pick([m.slice(1), m.map((x) => x + rnd(1, d - 1)), suite(0, rnd(2, 5)), [0, a, n - a].sort((x, y) => x - y), suite(0, Math.floor((n - 1) / 5)).map((k) => 5 * k), m.concat(pick(suite(1, n - 1).filter((x) => x % d))).sort((x, y) => x - y)]);
if (new Set(l).size < l.length || l.length < 2 || l.length > 7 || l.some((x) => x >= n) || estSousGroupe(n, l) || faux.concat(bons).some((x) => String(x) === String(l))) continue;
faux.push(l);
}
const raison = (l) => {
if (!l.includes(0)) return r`Il ne contient pas le neutre $\bar{0}$.`;
for (const a of l) for (const b of l) if (!l.includes((a + b) % n)) return r`Il n'est pas stable : $${cl(a)} + ${cl(b)} = ${cl((a + b) % n)}$ n'y est pas.`;
return '';
};
return G._multiQuestion({
titre: 'Reconnaître les sous-groupes de Z/nZ', competence: 'Appliquer la définition d\'un sous-groupe',
sujet: r`On travaille dans le groupe additif $${ZZ(n)}$. Les propositions justes sont celles qui donnent un **sous-groupe**.`,
propositions: bons.map((l) => propo(`$${ens(l)}$`, true, r`C'est l'ensemble des multiples de $${cl(l[1])}$, c'est-à-dire $\langle ${cl(l[1])} \rangle$.`)).concat(faux.map((l) => propo(`$${ens(l)}$`, false, raison(l)))),
indice: r`Vérifie dans l'ordre : le neutre $\bar{0}$ est-il présent ? La somme de deux éléments reste-t-elle dans la partie ?`, indice2: r`Les sous-groupes de $${ZZ(n)}$ sont les ensembles de multiples de $\bar{d}$, avec $d$ diviseur de $${n}$.`
});
};
const ordreClasse = () => {
let n, d, x;
do { n = pick([24, 30, 36, 40, 48, 60, 72, 84, 90]); d = pick(diviseurs(n).filter((k) => k >= 6 && k < n)); x = rnd(2, n - 1); } while (pgcd(x, d) === 1 || x % d === 0);
const e = pgcd(x, d), o = d / e, og = n / pgcd(x, n);
return exo({
title: 'Ordre d\'une classe dans un quotient', skill: 'Calculer un ordre dans G/H',
statement: r`Soit $G = ${ZZ(n)}$ et $H = \langle ${cl(d)} \rangle$.

**Quel est l'ordre de la classe $${cl(x)} + H$ dans le groupe quotient $G/H$ ?**`,
answer: String(o), placeholder: 'Un entier',
hint1: r`Le neutre de $G/H$ est la classe $H$. À quelle condition sur $m$ a-t-on $m\,${cl(x)} \in H$ ?`, hint2: r`$m\,${cl(x)} \in H$ équivaut à $${d} \mid ${x}m$. Utilise ensuite le PGCD de $${x}$ et de $${d}$.`,
solution: r`On cherche le plus petit $m \ge 1$ tel que $m(${cl(x)} + H) = H$, c'est-à-dire $m\,${cl(x)} \in H$.

$H$ est formé des classes des multiples de $${d}$, car $${d}$ divise $${n}$. La condition est donc $${d} \mid ${x}m$.

Or $${x} \wedge ${d} = ${e}$. On divise par $${e}$ : $${o} \mid ${lin([x / e], ['m'])}$, avec $${x / e} \wedge ${o} = 1$. Par le lemme de Gauss, $${o} \mid m$. L'ordre est donc $${o}$.

**Contrôle.** $${o}$ divise bien $|G/H| = ${d}$. Attention : dans $G$, l'ordre de $${cl(x)}$ est $${og}$${og === o ? ' aussi, mais ce n\'est pas toujours le cas' : ', qui est un multiple de cet ordre'}.`
});
};
const compose = (s, t) => t.map((x) => s[x - 1]);
const produitCycles = () => {
const n = rnd(5, 7); let a, b, p;
do {
a = melange(suite(1, n)).slice(0, rnd(2, 4)); b = melange(suite(1, n)).slice(0, rnd(3, 4));
p = compose(deCycles(n, [a]), deCycles(n, [b]));
} while (!a.some((x) => b.includes(x)) || !cycles(p).length || ordreDe(p) === ppcm(a.length, b.length));
const c = cycles(p), o = ordreDe(p), ta = deCycles(n, [a]), tb = deCycles(n, [b]), x = c[0][0];
return exo({
title: 'Ordre d\'un produit de cycles non disjoints', skill: 'Ramener un produit à des cycles disjoints',
statement: r`Dans $\mathfrak{S}_{${n}}$, soit $\sigma = ${cyc([a])}${cyc([b])}$. Le produit se lit de droite à gauche.

**Quel est l'ordre de $\sigma$ ?**`,
answer: String(o), placeholder: 'Un entier',
hint1: 'Les deux cycles ont un élément commun : le PPCM de leurs longueurs ne donne pas l\'ordre.', hint2: r`Calcule l'image de chaque nombre : d'abord par $${cyc([b])}$, puis par $${cyc([a])}$. Écris ensuite $\sigma$ avec des cycles disjoints.`,
solution: r`On calcule les images, en commençant par le cycle de droite. Par exemple, $${x} \mapsto ${tb[x - 1]}$ par $${cyc([b])}$, puis $${tb[x - 1]} \mapsto ${ta[tb[x - 1] - 1]}$ par $${cyc([a])}$. Donc $\sigma(${x}) = ${p[x - 1]}$.

En continuant : $\sigma = ${deuxLignes(p)} = ${cyc(c)}$.

Les cycles sont maintenant disjoints : l'ordre est ${c.length > 1 ? `le PPCM de leurs longueurs, c'est-à-dire $${o}$` : `la longueur du cycle, c'est-à-dire $${o}$`}.

Le PPCM des longueurs de départ, $${ppcm(a.length, b.length)}$, aurait donné un résultat faux.`
});
};
const resteEuler = () => {
let n, a, k, f;
do { n = pick([9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 25, 26, 28, 30]); a = rnd(2, 13); f = phi(n); k = rnd(40, 300); } while (pgcd(a, n) > 1 || a >= n || k % f < 2 || k % f > 4);
const s = k % f, v = a ** s, R = v % n;
return exo({
title: 'Reste d\'une puissance avec le théorème d\'Euler', skill: 'Réduire un exposant modulo φ(n)',
statement: r`**Quel est le reste de la division euclidienne de $${a}^{${k}}$ par $${n}$ ?**

*L'entier $${n}$ n'est pas premier : c'est le théorème d'Euler qu'il faut utiliser.*`,
answer: String(R), placeholder: `Un entier entre 0 et ${n - 1}`,
hint1: r`$${a}$ et $${n}$ sont premiers entre eux. Combien y a-t-il d'éléments inversibles dans $${ZZ(n)}$ ?`, hint2: r`$${a}^{\varphi(${n})} \equiv 1 \pmod{${n}}$. Divise l'exposant $${k}$ par $\varphi(${n})$.`,
solution: r`$${a} \wedge ${n} = 1$ : la classe de $${a}$ est dans le groupe des inversibles de $${ZZ(n)}$, d'ordre $\varphi(${n}) = ${f}$. Donc $${a}^{${f}} \equiv 1 \pmod{${n}}$.

On divise l'exposant : $${k} = ${f} \times ${Math.floor(k / f)} + ${s}$. Donc $${a}^{${k}} \equiv ${a}^{${s}} \pmod{${n}}$.

$${a}^{${s}} = ${v}${v >= n ? ` = ${n} \\times ${Math.floor(v / n)} + ${R}` : ''}$ : le reste est $${R}$.`
});
};
const indiceEngendre = () => {
let n, a, l, f;
for (;;) {
n = pick([7, 9, 11, 13, 15, 16, 17, 19, 20, 21, 24, 28]); a = rnd(2, n - 2); f = phi(n);
if (pgcd(a, n) > 1) continue;
l = [1]; for (let x = a; x !== 1; x = x * a % n) l.push(x);
if (l.length > 1 && l.length < 7 && f / l.length > 1) break;
}
return exo({
title: 'Indice d\'un sous-groupe engendré', skill: 'Appliquer le théorème de Lagrange aux inversibles de Z/nZ',
statement: r`Soit $G = (${ZZ(n)})^{\times}$ le groupe multiplicatif des inversibles de $${ZZ(n)}$, et $H = \langle ${cl(a)} \rangle$.

**Quel est l'indice $[G : H]$ ?**`,
answer: String(f / l.length), placeholder: 'Un entier',
hint1: r`Calcule les puissances successives de $${a}$ modulo $${n}$ jusqu'à retrouver $1$.`, hint2: r`$|G| = \varphi(${n})$, et l'indice est $\dfrac{|G|}{|H|}$.`,
solution: r`**Ordre de $G$.** $|G| = \varphi(${n}) = ${f}$.

**Ordre de $H$.** Les puissances de $${a}$ modulo $${n}$ sont $${l.join(', ')}$, puis on retrouve $1$. Donc $|H| = ${l.length}$.

**Indice.** Par le théorème de Lagrange, $[G : H] = \dfrac{${f}}{${l.length}} = ${f / l.length}$. En particulier, $${cl(a)}$ n'engendre pas $G$.`
});
};
const DISTINGUES = [
[r`\mathfrak{S}_3`, r`\langle (1\,2\,3) \rangle`, true, r`Il est d'indice $2$ : c'est $\mathfrak{A}_3$, le noyau de la signature.`],
[r`\mathfrak{S}_4`, r`\langle (1\,2)(3\,4), \; (1\,3)(2\,4) \rangle`, true, r`Il est formé de l'identité et des trois doubles transpositions. La conjugaison conserve les longueurs des cycles : elle permute ces trois éléments.`],
[r`\mathfrak{A}_4`, r`\langle (1\,2)(3\,4), \; (1\,3)(2\,4) \rangle`, true, r`Il contient toutes les doubles transpositions, et la conjugaison envoie une double transposition sur une double transposition.`],
[r`\langle (1\,2\,3\,4), \; (1\,3) \rangle`, r`\langle (1\,2\,3\,4) \rangle`, true, r`Le grand groupe a $8$ éléments (ce sont les isométries d'un carré) et le petit $4$ : un sous-groupe d'indice $2$ est distingué.`],
[r`\langle (1\,2\,3\,4\,5\,6) \rangle`, r`\langle (1\,3\,5)(2\,4\,6) \rangle`, true, r`Le grand groupe est cyclique, donc abélien : tous ses sous-groupes sont distingués.`],
[r`\langle (1\,2\,3\,4), \; (1\,3) \rangle`, r`\langle (1\,3)(2\,4) \rangle`, true, r`$(1\,3)(2\,4)$ commute avec les deux générateurs du groupe : il est dans le centre.`],
[r`\mathfrak{S}_3`, r`\langle (1\,2) \rangle`, false, r`$(1\,3)(1\,2)(1\,3)^{-1} = (2\,3)$ n'est pas dans le sous-groupe.`],
[r`\mathfrak{S}_4`, r`\langle (1\,2\,3) \rangle`, false, r`En conjuguant par $(3\,4)$, on obtient $(1\,2\,4)$, qui n'est pas dans le sous-groupe.`],
[r`\mathfrak{A}_4`, r`\langle (1\,2\,3) \rangle`, false, r`En conjuguant $(1\,2\,3)$ par $(1\,2)(3\,4)$, on obtient $(2\,1\,4)$, qui n'est pas dans le sous-groupe.`],
[r`\mathfrak{A}_4`, r`\langle (1\,2)(3\,4) \rangle`, false, r`En conjuguant $(1\,2)(3\,4)$ par $(1\,2\,3)$, on obtient $(2\,3)(1\,4)$, qui n'est pas dans le sous-groupe.`],
[r`\mathfrak{S}_4`, r`\langle (1\,2\,3\,4) \rangle`, false, r`En conjuguant par $(1\,2)$, on obtient $(2\,1\,3\,4)$, qui n'est pas une puissance de $(1\,2\,3\,4)$.`],
[r`\langle (1\,2\,3\,4), \; (1\,3) \rangle`, r`\langle (1\,3) \rangle`, false, r`En conjuguant $(1\,3)$ par $(1\,2\,3\,4)$, on obtient $(2\,4)$, qui n'est pas dans le sous-groupe.`]
];
const distingues = () => {
const v = DISTINGUES.map(([g, h, ok, p]) => propo(r`$${h}$ dans $${g}$.`, ok, p));
return juger({
titre: 'Reconnaître les sous-groupes distingués', competence: 'Tester si un sous-groupe est distingué',
sujet: 'Chaque proposition donne un sous-groupe, puis le groupe dans lequel on le considère. Les propositions justes sont celles où le sous-groupe est **distingué**.',
vrai: v.filter((x) => x.v), faux: v.filter((x) => !x.v),
indice: r`Conjugue un générateur du sous-groupe par un élément bien choisi du groupe : $\tau\,(a\,b\,c)\,\tau^{-1} = (\tau(a)\,\tau(b)\,\tau(c))$.`, indice2: r`Trois raccourcis : le groupe est abélien ; l'indice vaut $2$ ; le sous-groupe contient tous les éléments d'un même type.`
});
};
const ZxZ = (a, b) => r`${ZZ(a)} \times ${ZZ(b)}`, U = (n) => r`(${ZZ(n)})^{\times}`;
const isomorphes = () => {
let a, b, c, d; const p = pick([5, 7, 11, 13]), m = rnd(3, 9);
do { a = rnd(2, 9); b = rnd(2, 9); } while (pgcd(a, b) > 1);
do { c = rnd(2, 10); d = rnd(2, 10); } while (pgcd(c, d) === 1);
const V = [
propo(r`$${ZxZ(a, b)} \simeq ${ZZ(a * b)}$`, true, r`$${a} \wedge ${b} = 1$ : c'est le théorème chinois.`),
propo(r`$${U(p)} \simeq ${ZZ(p - 1)}$`, true, r`$${p}$ est premier : le groupe des inversibles est cyclique d'ordre $${p - 1}$.`),
propo(r`$${U(8)} \simeq ${ZxZ(2, 2)}$`, true, r`Il a $4$ éléments, et $3^2$, $5^2$, $7^2$ sont congrus à $1$ modulo $8$ : tous les éléments autres que le neutre sont d'ordre $2$.`),
propo(r`$\mathbb{U}_{${m}} \simeq ${ZZ(m)}$`, true, r`Le groupe des racines $${m}$-ièmes de l'unité est cyclique d'ordre $${m}$, engendré par $e^{2i\pi/${m}}$.`),
propo(r`$${U(10)} \simeq ${ZZ(4)}$`, true, r`Ses éléments sont $1, 3, 7, 9$, et $3$ est d'ordre $4$ modulo $10$.`)
], F = [
propo(r`$${ZxZ(c, d)} \simeq ${ZZ(c * d)}$`, false, r`Tout élément $x$ du produit vérifie $${ppcm(c, d)}x = 0$ : aucun n'est d'ordre $${c * d}$.`),
propo(r`$\mathfrak{S}_3 \simeq ${ZZ(6)}$`, false, r`$\mathfrak{S}_3$ n'est pas abélien.`),
propo(r`$${U(8)} \simeq ${ZZ(4)}$`, false, r`$3^2$, $5^2$ et $7^2$ sont congrus à $1$ modulo $8$ : il n'y a aucun élément d'ordre $4$.`),
propo(r`$\mathfrak{A}_4 \simeq ${ZxZ(2, 6)}$`, false, r`Les deux groupes ont $12$ éléments, mais $\mathfrak{A}_4$ n'est pas abélien.`),
propo(r`$${ZxZ(4, 4)} \simeq ${ZxZ(2, 8)}$`, false, r`Le second contient un élément d'ordre $8$. Le premier n'en contient pas : tout élément y vérifie $4x = 0$.`),
propo(r`$${U(12)} \simeq ${ZZ(4)}$`, false, r`$5^2$, $7^2$ et $11^2$ sont congrus à $1$ modulo $12$ : il n'y a aucun élément d'ordre $4$.`)
];
return juger({
titre: 'Groupes isomorphes ou non', competence: 'Comparer deux groupes de même ordre', sujet: r`Les groupes $${ZZ('n')}$ et leurs produits sont munis de l'addition ; $${U('n')}$ et $\mathbb{U}_n$ sont munis de la multiplication.`,
vrai: V, faux: F, indice: r`Un isomorphisme conserve l'ordre des éléments : cherche un ordre présent dans un groupe et absent de l'autre.`, indice2: r`$${ZxZ('a', 'b')}$ est cyclique si et seulement si $a \wedge b = 1$.`
});
};
const GRP1_VRAI = [
propo(r`Si $f : G \to G'$ est un morphisme et si $G$ est fini, alors $|\text{Im}(f)|$ divise $|G|$.`, true, r`$|G| = |\text{Ker}(f)| \times |\text{Im}(f)|$ par le premier théorème d'isomorphisme.`),
propo(r`Tout sous-groupe d'un groupe cyclique est cyclique.`, true, r`C'est le cas dans $${ZZ('n')}$, dont les sous-groupes sont les $\langle \overline{n/d} \rangle$, et tout groupe cyclique d'ordre $n$ lui est isomorphe.`),
propo(r`Si $x^2 = e$ pour tout $x \in G$, alors $G$ est abélien.`, true, r`$(xy)^2 = e$ donne $xy = (xy)^{-1} = y^{-1}x^{-1} = yx$.`),
propo(r`L'image réciproque d'un sous-groupe distingué par un morphisme est distinguée.`, true, r`C'est le noyau de $\pi \circ f$, où $\pi$ est la projection sur le quotient.`),
propo(r`Le centre $Z(G)$ est un sous-groupe distingué de $G$.`, true, r`Si $z \in Z(G)$, alors $gzg^{-1} = z$ pour tout $g$.`),
propo(r`Si $|G| = 77$, tout sous-groupe de $G$ différent de $G$ est cyclique.`, true, r`Son ordre divise $77$ et n'est pas $77$ : il vaut $1$, $7$ ou $11$. Un groupe d'ordre premier est cyclique.`)
];
const GRP1_FAUX = [
propo(r`Si $G$ est fini et si $d$ divise $|G|$, alors $G$ possède un sous-groupe d'ordre $d$.`, false, r`$\mathfrak{A}_4$, d'ordre $12$, n'a pas de sous-groupe d'ordre $6$.`),
propo(r`La réunion de deux sous-groupes de $G$ est un sous-groupe de $G$.`, false, r`Dans $\mathbb{Z}$, $2\mathbb{Z} \cup 3\mathbb{Z}$ contient $2$ et $3$, mais pas leur somme $5$.`),
propo(r`Si $x$ est d'ordre $a$ et $y$ d'ordre $b$, alors $xy$ est d'ordre $\text{ppcm}(a, b)$.`, false, r`Dans $\mathfrak{S}_3$, $(1\,2)$ et $(1\,3)$ sont d'ordre $2$, et leur produit est d'ordre $3$.`),
propo(r`Si $K$ est distingué dans $H$ et $H$ distingué dans $G$, alors $K$ est distingué dans $G$.`, false, r`Dans $\mathfrak{A}_4$, soit $H$ le groupe formé de l'identité et des doubles transpositions. $K = \langle (1\,2)(3\,4) \rangle$ est distingué dans $H$, qui est abélien, et $H$ l'est dans $\mathfrak{A}_4$. Mais $K$ ne l'est pas dans $\mathfrak{A}_4$.`),
propo(r`L'image directe d'un sous-groupe distingué par un morphisme est toujours distinguée.`, false, r`C'est vrai si le morphisme est surjectif. Sinon, l'inclusion de $\langle (1\,2) \rangle$ dans $\mathfrak{S}_3$ donne un contre-exemple.`),
propo(r`Un groupe dont tous les sous-groupes, sauf lui-même, sont cycliques est cyclique.`, false, r`Les sous-groupes de $\mathfrak{S}_3$ autres que lui-même sont d'ordre $1$, $2$ ou $3$, donc cycliques. $\mathfrak{S}_3$ ne l'est pas.`)
];
const jugerGrp1 = () => juger({
titre: 'Groupes et quotients : juger des affirmations', competence: 'Distinguer un théorème de sa fausse réciproque', sujet: r`Soit $G$ un groupe quelconque.`,
vrai: GRP1_VRAI, faux: GRP1_FAUX, indice: r`Teste chaque affirmation sur $\mathfrak{S}_3$, $\mathfrak{A}_4$ et $\mathbb{Z}$ avant de la croire.`, indice2: r`Le théorème de Lagrange ne va que dans un sens, et beaucoup de formules sur les ordres demandent que les éléments commutent.`
});
const ordreGrp1 = () => pick([
() => preuve('un groupe d\'ordre premier est cyclique', r`Soit $G$ un groupe d'ordre $p$, avec $p$ premier. On veut démontrer que $G$ est cyclique.`, [
r`Comme $p \ge 2$, il existe un élément $g \in G$ différent de $e$.`,
r`On considère le sous-groupe $\langle g \rangle$ engendré par cet élément. D'après le théorème de Lagrange, son ordre divise $p$.`,
r`Or $p$ est premier : cet ordre vaut $1$ ou $p$. Il n'est pas égal à $1$, car $\langle g \rangle$ contient $e$ et $g$.`,
r`Donc $\langle g \rangle$ a $p$ éléments : c'est $G$ tout entier, et $G$ est cyclique.`
], r`N'importe quel élément différent de $e$ engendre un groupe d'ordre premier.`),
() => preuve('un groupe dont tous les carrés valent e est abélien', r`Soit $G$ un groupe tel que $x^2 = e$ pour tout $x \in G$. On veut démontrer que $G$ est abélien.`, [
r`Soit $x \in G$. L'égalité $x^2 = e$ signifie $x^{-1} = x$ : chaque élément est son propre inverse.`,
r`Soient $x, y \in G$. On applique cette remarque au produit $xy$ : $xy = (xy)^{-1}$.`,
r`L'inverse d'un produit s'écrit dans l'ordre inverse. L'égalité précédente devient $xy = y^{-1}x^{-1}$.`,
r`Chacun de ces deux inverses se simplifie, toujours grâce à la remarque : $y^{-1}x^{-1} = yx$. Donc $xy = yx$.`
], r`L'hypothèse porte sur tous les éléments : on l'utilise pour $x$, pour $y$ et pour $xy$.`),
() => preuve('un groupe est abélien si G/Z(G) est cyclique', r`Soit $G$ un groupe et $Z$ son centre. On suppose que $G/Z$ est cyclique et on veut démontrer que $G$ est abélien.`, [
r`Soit $aZ$ un générateur du groupe cyclique $G/Z$, avec $a \in G$.`,
r`Soit $x \in G$. Sa classe est une puissance de ce générateur : $xZ = a^kZ$ pour un entier $k$.`,
r`On revient à $G$ : il existe $z \in Z$ tel que $x = a^kz$. De même, tout $y \in G$ s'écrit $y = a^lz'$ avec $z' \in Z$.`,
r`On multiplie ces deux écritures. Comme $z$ et $z'$ commutent avec tout, $xy = a^kz\,a^lz' = a^{k+l}zz'$.`,
r`Cette dernière expression ne change pas si l'on échange les rôles de $x$ et de $y$. Donc $xy = yx$ : $G$ est abélien.`
], r`Le quotient $G/Z(G)$ n'est donc jamais cyclique, sauf s'il est réduit à un élément. C'est l'argument clé pour les groupes d'ordre $p^2$.`),
() => preuve('un sous-groupe d\'indice 2 est distingué', r`Soit $H$ un sous-groupe d'indice $2$ de $G$, $h \in H$ et $g \in G$. On veut démontrer que $ghg^{-1} \in H$. C'est clair si $g \in H$ : on suppose $g \notin H$.`, [
r`Il n'y a que deux classes à gauche, et $g \notin H$ : ce sont $H$ et $gH$, et elles forment une partition de $G$.`,
r`On raisonne par l'absurde : si $ghg^{-1} \notin H$, alors cette partition donne $ghg^{-1} \in gH$.`,
r`Il existe donc $k \in H$ tel que $ghg^{-1} = gk$.`,
r`On simplifie par $g$ à gauche dans cette égalité : $hg^{-1} = k$, donc $g = k^{-1}h$.`,
r`Ainsi $g$ est un produit d'éléments de $H$, donc $g \in H$ : c'est la contradiction cherchée.`
], r`Tout repose sur le fait qu'il n'y a que deux classes. Pour l'indice $3$, le résultat est faux : $\langle (1\,2) \rangle$ dans $\mathfrak{S}_3$.`)
])();
const GRP1_ERREURS = [
{ intro: r`Dans $\mathfrak{S}_3$, un étudiant cherche l'ordre de $xy$, avec $x = (1\,2)$ et $y = (1\,3)$.`,
l: [r`$x$ et $y$ sont des transpositions, donc $x^2 = \text{id}$ et $y^2 = \text{id}$.`, r`Donc $(xy)^2 = x^2y^2 = \text{id}$.`, r`L'ordre de $xy$ divise donc $2$.`, r`Comme $x \neq y$, on a $xy \neq \text{id}$. L'ordre de $xy$ est $2$.`],
f: 2, p: r`$(xy)^2 = xyxy$. On ne peut l'écrire $x^2y^2$ que si $x$ et $y$ commutent, ce qui n'est pas le cas ici.`, c: r`On calcule directement $xy = (1\,2)(1\,3) = (1\,3\,2)$ : c'est un cycle de longueur $3$, donc $xy$ est d'ordre $3$.`,
i: r`Cherche une ligne qui utilise une propriété vraie seulement dans un groupe abélien.`, i2: r`Écris $(xy)^2$ sans rien regrouper : $xyxy$.` },
{ intro: r`Soit $H = \{\text{id}, (1\,2)\}$ dans $G = \mathfrak{S}_3$. Un étudiant étudie le quotient.`,
l: [r`$|G| = 6$ et $|H| = 2$, donc il y a $3$ classes à gauche modulo $H$.`, r`L'opération $(xH)(yH) = xyH$ fait de $G/H$ un groupe d'ordre $3$.`, r`$3$ est premier, donc $G/H$ est cyclique.`, r`Donc $G/H \simeq \mathbb{Z}/3\mathbb{Z}$.`],
f: 2, p: r`Cette opération n'est bien définie que si $H$ est distingué. Or $(1\,3)(1\,2)(1\,3)^{-1} = (2\,3) \notin H$.`, c: r`L'ensemble $G/H$ a bien $3$ éléments, mais ce n'est pas un groupe pour cette opération. Le sous-groupe $\mathfrak{A}_3$, lui, est distingué, et $\mathfrak{S}_3/\mathfrak{A}_3 \simeq \mathbb{Z}/2\mathbb{Z}$.`,
i: r`Compter les classes et les multiplier sont deux choses différentes.`, i2: r`À quelle condition sur $H$ peut-on multiplier les classes ?` },
{ intro: r`Un étudiant étudie le groupe $\mathfrak{A}_4$ des permutations de signature $1$ de $\{1, 2, 3, 4\}$.`,
l: [r`$|\mathfrak{A}_4| = \dfrac{4!}{2} = 12$.`, r`L'entier $6$ divise $12$.`, r`D'après le théorème de Lagrange, $\mathfrak{A}_4$ possède donc un sous-groupe $H$ d'ordre $6$.`, r`Ce sous-groupe est d'indice $2$, donc il est distingué dans $\mathfrak{A}_4$.`],
f: 3, p: r`Le théorème de Lagrange dit que l'ordre d'un sous-groupe divise l'ordre du groupe. Il ne dit pas que chaque diviseur est l'ordre d'un sous-groupe.`, c: r`$\mathfrak{A}_4$ n'a aucun sous-groupe d'ordre $6$. S'il en avait un, $H$, il serait distingué d'indice $2$ : dans le quotient, tout carré serait neutre, donc $H$ contiendrait tous les carrés. Or les $8$ cycles de longueur $3$ sont des carrés, car $c = (c^2)^2$ : c'est trop pour $H$.`,
i: r`Relis l'énoncé exact du théorème de Lagrange.`, i2: r`Dans quel sens va l'implication : du sous-groupe vers le diviseur, ou l'inverse ?` },
{ intro: r`Un étudiant cherche un morphisme injectif de $\mathbb{Z}/6\mathbb{Z}$ dans $\mathbb{Z}/8\mathbb{Z}$.`,
l: [r`Un morphisme de source $\mathbb{Z}/6\mathbb{Z}$ est entièrement déterminé par l'image de $\bar{1}$.`, r`En posant $f(\bar{1}) = \bar{1}$, on définit donc un morphisme $f(\bar{k}) = \bar{k}$ de $\mathbb{Z}/6\mathbb{Z}$ dans $\mathbb{Z}/8\mathbb{Z}$.`, r`Si $f(\bar{k}) = \bar{0}$ avec $0 \le k \le 5$, alors $k = 0$.`, r`Le noyau de $f$ est réduit au neutre, donc $f$ est injectif.`],
f: 2, p: r`Il faut que l'image de $\bar{1}$ vérifie $6f(\bar{1}) = \bar{0}$. Or $6 \times \bar{1} = \bar{6} \neq \bar{0}$ dans $\mathbb{Z}/8\mathbb{Z}$ : $f$ n'est pas bien définie.`, c: r`Un tel morphisme n'existe pas : l'image d'un morphisme injectif serait un sous-groupe d'ordre $6$ de $\mathbb{Z}/8\mathbb{Z}$, et $6$ ne divise pas $8$.`,
i: r`$\bar{0} = \bar{6}$ dans $\mathbb{Z}/6\mathbb{Z}$. Les deux écritures donnent-elles la même image ?`, i2: r`Une application définie sur un quotient doit donner le même résultat pour tous les représentants.` }
];
const erreurGrp1 = () => erreur('raisonnement sur un groupe', 'Repérer l\'argument faux dans une étude de groupe', pick(GRP1_ERREURS));
const sousCycliques = () => {
let a, b, d, N; const divisant = (k) => pgcd(a, k) * pgcd(b, k);
do {
a = pick([4, 6, 8, 9, 10, 12, 15, 18, 20]); b = pick([2, 3, 4, 5, 6, 8, 9, 10, 12]); d = pick([2, 3, 4, 5, 6, 9, 10]); N = 0;
suite(1, a).forEach((x) => suite(1, b).forEach((y) => { if (ppcm(a / pgcd(x, a), b / pgcd(y, b)) === d) N++; }));
} while (N / phi(d) < 2);
const D = diviseurs(d).filter((k) => k < d);
return exo({
title: 'Sous-groupes cycliques d\'un produit', skill: 'Compter des sous-groupes à partir des ordres des éléments',
statement: r`**Combien le groupe $G = ${ZxZ(a, b)}$ possède-t-il de sous-groupes cycliques d'ordre $${d}$ ?**`,
answer: String(N / phi(d)), placeholder: 'Un entier',
hint1: r`Compte d'abord les éléments d'ordre $${d}$ dans $G$.`, hint2: r`Un sous-groupe cyclique d'ordre $${d}$ contient exactement $\varphi(${d})$ éléments d'ordre $${d}$.`,
solution: r`**Éléments d'ordre $${d}$.** L'équation $kx = 0$ a $k \wedge n$ solutions dans $${ZZ('n')}$. Le nombre d'éléments de $G$ dont l'ordre divise $${d}$ est donc $(${d} \wedge ${a})(${d} \wedge ${b}) = ${pgcd(a, d)} \times ${pgcd(b, d)} = ${divisant(d)}$.

On retire ceux dont l'ordre est un diviseur de $${d}$ plus petit que $${d}$ (${D.length > 1 ? 'ordres' : 'ordre'} $${D.join(', ')}$) : il y en a $${divisant(d) - N}$. Il reste $${N}$ éléments d'ordre $${d}$.

**Regrouper.** Chaque sous-groupe cyclique d'ordre $${d}$ contient $\varphi(${d}) = ${phi(d)}$ générateur${s_(phi(d))}, et un élément d'ordre $${d}$ n'engendre qu'un seul sous-groupe. Il y en a donc $\dfrac{${N}}{${phi(d)}} = ${N / phi(d)}$.`
});
};
const quotientZ2 = () => {
const a = rnd(2, 6), d = rnd(3, 9), b = rnd(1, d - 1), q = d / pgcd(b, d);
return exo({
title: 'Quotient de Z² par deux vecteurs', skill: 'Décrire un quotient et calculer un ordre',
statement: r`Dans le groupe additif $\mathbb{Z}^2$, soit $H$ le sous-groupe engendré par $u = (${a} ; ${b})$ et $v = (0 ; ${d})$.

**Donner l'ordre $N$ du groupe quotient $\mathbb{Z}^2/H$, puis l'ordre $m$ de la classe de $(1 ; 0)$ dans ce quotient.**

*Écrire le couple $(N ; m)$.*`,
answer: rep([a * d, a * q]), placeholder: '(N ; m)',
hint1: r`En ajoutant des multiples de $u$, on peut ramener la première coordonnée entre $0$ et $${a - 1}$. Que permet ensuite $v$ ?`, hint2: r`$m$ est le plus petit entier strictement positif tel que $(m ; 0) = ku + lv$ avec $k, l$ entiers.`,
solution: r`**Ordre du quotient.** Soit $(x ; y) \in \mathbb{Z}^2$. En retranchant un multiple de $u$, on ramène $x$ entre $0$ et $${a - 1}$. En retranchant ensuite un multiple de $v$, on ramène $y$ entre $0$ et $${d - 1}$ sans changer $x$. Ce représentant est unique, donc $N = ${a} \times ${d} = ${a * d}$.

**Ordre de $(1 ; 0)$.** $(m ; 0) = ku + lv$ équivaut à $m = ${a}k$ et $${lin([b, d], ['k', 'l'])} = 0$. La seconde égalité a une solution entière $l$ si et seulement si $${d}$ divise $${lin([b], ['k'])}$${b === 1 ? '' : `, c'est-à-dire si $${q}$ divise $k$`}.

Le plus petit $k \ge 1$ est $${q}$, donc $m = ${a} \times ${q} = ${a * q}$.

**Contrôle.** $${a * q}$ divise bien $${a * d}$.${q === d ? ' Ici, $m = N$ : le quotient est cyclique, engendré par la classe de $(1 ; 0)$.' : ''}`
});
};
const centreDerive = () => {
let n, a, l;
for (;;) {
n = rnd(5, 21); a = rnd(2, n - 1); if (pgcd(a, n) > 1) continue;
l = [1]; for (let x = a; x !== 1; x = x * a % n) l.push(x);
if (l.length < 7) break;
}
const g = pgcd(a - 1, n), ab = lin([a - 1], ['b']);
return exo({
title: 'Centre et groupe dérivé d\'un groupe d\'applications affines', skill: 'Calculer un centre et un groupe dérivé',
statement: r`Soit $G$ le groupe, pour la composition, des bijections de $${ZZ(n)}$ de la forme $x \mapsto cx + b$, avec $b \in ${ZZ(n)}$ quelconque et $c \in \{${l.join(', ')}\}$ : ce sont les puissances de $${a}$ modulo $${n}$.

**Donner l'ordre du centre $Z(G)$ et l'ordre du groupe dérivé $D(G)$.**

*Écrire le couple $(|Z(G)| ; |D(G)|)$.*`,
answer: rep([g, n / g]), placeholder: '(|Z| ; |D|)',
hint1: r`Note $t_b : x \mapsto x + b$ et $h : x \mapsto ${a}x$. Calcule $h \circ t_b \circ h^{-1}$, puis le commutateur de $h$ et de $t_b$.`, hint2: r`On trouve que $[h, t_b]$ est la translation de vecteur $${ab}$. Pour quels $b$ a-t-on $${ab} = 0$ modulo $${n}$ ?`,
solution: r`Soit $t_b : x \mapsto x + b$ et $h : x \mapsto ${a}x$. Ces applications engendrent $G$, et $h\,t_b\,h^{-1} = t_{${a}b}$.

**Centre.** Une application $x \mapsto cx + b$ qui commute avec $t_1$ vérifie $c = 1$ : le centre ne contient que des translations. $t_b$ commute avec $h$ si et seulement si $${a}b = b$, soit $${ab} = 0$ modulo $${n}$. Cette équation a $${a - 1} \wedge ${n} = ${g}$ solution${s_(g)}. Donc $|Z(G)| = ${g}$.

**Groupe dérivé.** $[h, t_b]$ est la translation de vecteur $${ab}$. On obtient ainsi toutes les translations dont le vecteur est un multiple de $${g}$ modulo $${n}$. Elles forment un sous-groupe distingué $N$, d'ordre $\dfrac{${n}}{${g}} = ${n / g}$. Dans $G/N$, la classe de $h$ commute avec celles des translations : le quotient est abélien, donc $D(G) \subset N$, et finalement $D(G) = N$.

Donc $|D(G)| = ${n / g}$.${l.length === 2 && a === n - 1 ? ` Ce groupe est isomorphe au groupe des isométries d'un polygone régulier à $${n}$ côtés.` : ''}`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_L3-GRP1'(tier) {
return tire(tier, {
1: [permOrdreSigne, classeQuotient, sousGroupesZn],
2: [ordreClasse, produitCycles, resteEuler, indiceEngendre],
3: [distingues, isomorphes, jugerGrp1, ordreGrp1, erreurGrp1],
4: [sousCycliques, quotientZ2, centreDerive, ordreGrp1]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["L3-GRP1"] = "5b0c22";
