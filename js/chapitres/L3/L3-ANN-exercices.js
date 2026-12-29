// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL3.js, js/complementsL3b.js, js/complementsL3c.js, js/complementsL3d.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL3_ANN(tier) {
const more = this._L23_more('L3ANN', tier);
if (more) return more;
const C = 'L3-ANN';
if (tier === 1) {
let n;
let a;
do { n = this.randInt(7, 60); a = this.randInt(2, n - 1); } while (this.gcd(a, n) !== 1 || (a * a) % n === 1);
let inv = 1;
while ((a * inv) % n !== 1) inv++;
return this._L23_mcq(C, 1, 'Inverse modulaire dans $\\mathbb{Z}/n\\mathbb{Z}$',
"Calculer l'inverse d'une classe inversible par l'algorithme d'Euclide",
`Déterminer l'inverse de $\\bar{${a}}$ dans l'anneau $\\mathbb{Z}/${n}\\mathbb{Z}$ (représentant choisi dans $\\{0, \\dots, ${n - 1}\\}$).`,
`$\\bar{${inv}}$`,
[`$\\bar{${n - inv}}$`, `$\\bar{${a}}$`, `$\\bar{${(inv + 1) % n}}$`, `$\\bar{${n - a}}$`, `$\\bar{${(inv + n - 1) % n}}$`],
`$\\bar{${a}}$ est inversible car $${a} \\wedge ${n} = 1$.`,
`Cherche une relation de Bézout $${a}u + ${n}v = 1$.`,
`On vérifie : $${a} \\times ${inv} = ${a * inv} = ${Math.floor((a * inv) / n)} \\times ${n} + 1$, donc $\\bar{${a}} \\cdot \\bar{${inv}} = \\bar{1}$ dans $\\mathbb{Z}/${n}\\mathbb{Z}$.`,
String(inv), `Saisir le représentant de l'inverse compris entre 0 et ${n - 1}.`);
}
if (tier === 2) {
let n;
do { n = this.randInt(8, 72); } while (this._L3factor(n).length === 1 && this._L3factor(n)[0][1] === 1);
const phi = this._L3phi(n);
if (Math.random() < 0.5) {
const ans = n - phi - 1;
return this.makeMcq(C, 2, 'Diviseurs de zéro dans $\\mathbb{Z}/n\\mathbb{Z}$',
'Distinguer inversibles et diviseurs de zéro dans un anneau fini',
`Combien l'anneau $\\mathbb{Z}/${n}\\mathbb{Z}$ possède-t-il de diviseurs de zéro non nuls ?`,
`$${ans}$`,
[
[`$${phi}$`, `C'est $\\varphi(${n})$, le nombre d'éléments inversibles. Un élément inversible peut-il être un diviseur de zéro ?`],
[`$${n - phi}$`, "C'est le nombre d'éléments non inversibles, classe de $0$ comprise. Relire la question."],
[`$${n - 1}$`, "C'est le nombre de tous les éléments non nuls. Certains d'entre eux sont inversibles."],
[`$${this._L3divisors(n).length - 2}$`, `Ce sont les diviseurs de $${n}$ autres que $1$ et $${n}$ qui ont été comptés. D'autres classes, non premières avec $${n}$, conviennent aussi.`]
],
'Dans un anneau fini, un élément non nul est soit inversible, soit diviseur de zéro.',
`Les inversibles de $\\mathbb{Z}/${n}\\mathbb{Z}$ sont au nombre de $\\varphi(${n})$.`,
`Dans $\\mathbb{Z}/${n}\\mathbb{Z}$, $\\bar{k} \\neq \\bar{0}$ est inversible si $k \\wedge ${n} = 1$ et diviseur de zéro sinon. Avec $${n} = ${this._L3factorTex(n)}$, on a $\\varphi(${n}) = ${phi}$, d'où $${n} - 1 - ${phi} = ${ans}$ diviseurs de zéro non nuls.`);
}
const ans = this._L3divisors(n).length;
return this.makeMcq(C, 2, 'Idéaux de $\\mathbb{Z}/n\\mathbb{Z}$',
'Décrire les idéaux d\'un quotient de $\\mathbb{Z}$',
`Combien l'anneau $\\mathbb{Z}/${n}\\mathbb{Z}$ possède-t-il d'idéaux ?`,
`$${ans}$`,
[`$${phi}$`, `$${ans - 2}$`, `$${n}$`, `$${this._L3factor(n).length}$`, `$${ans + 1}$`],
'Les idéaux de $\\mathbb{Z}/n\\mathbb{Z}$ correspondent aux idéaux de $\\mathbb{Z}$ contenant $n\\mathbb{Z}$.',
'$d\\mathbb{Z} \\supset n\\mathbb{Z}$ si et seulement si $d$ divise $n$.',
`Les idéaux de $\\mathbb{Z}/${n}\\mathbb{Z}$ sont les $d\\mathbb{Z}/${n}\\mathbb{Z}$ avec $d \\mid ${n}$ (y compris l'idéal nul et l'anneau entier). Les diviseurs de $${n}$ sont $${this._L3divisors(n).join(', ')}$ : il y a $${ans}$ idéaux.`);
}
if (tier === 3) {
const nc = this.randInt(1, 2);
const roots = this.pickDistinct([-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5], nc + 3);
const common = roots.slice(0, nc);
const pr = roots[nc];
const qr = roots.slice(nc + 1);
const P = this.polyX(this._L3expand([...common, pr]), 'X');
const Q = this.polyX(this._L3expand([...common, ...qr]), 'X');
const g = this.polyX(this._L3expand(common), 'X');
const cands = [
this.polyX(this._L3expand(common.map((r) => -r)), 'X'),
this.polyX(this._L3expand([...common, pr]), 'X'),
this.polyX(this._L3expand([...common, qr[0]]), 'X'),
'1',
this.polyX(this._L3expand([pr]), 'X')
].map((s) => `$${s}$`);
return this.makeMcq(C, 3, 'PGCD de deux polynômes',
'Calculer un PGCD dans $\\mathbb{Q}[X]$ (Euclide ou racines communes)',
`Dans $\\mathbb{Q}[X]$, déterminer le PGCD unitaire de $P = ${P}$ et $Q = ${Q}$.`,
`$P \\wedge Q = ${g}$`,
cands.map((x, i) => [x.replace(/^\$/, '$P \\wedge Q = '), [
'Vérifier les signes : une racine commune $r$ donne le facteur $X - r$, et non $X + r$.',
`C'est $P$ tout entier. Il s'annule en $${pr}$ : est-ce aussi le cas de $Q$ ?`,
`Ce polynôme s'annule en $${qr[0]}$, qui est racine de $Q$. Est-ce aussi une racine de $P$ ?`,
'Un PGCD égal à $1$ signifie que $P$ et $Q$ n\'ont aucune racine commune. Chercher les racines entières de $P$, puis les tester dans $Q$.',
`Ce facteur divise $P$, mais le nombre $${pr}$ est-il racine de $Q$ ?`
][i]]),
'Cherche les racines rationnelles de $P$ parmi les diviseurs de son terme constant.',
'Le PGCD unitaire est le produit des $(X - r)$ pour les racines communes (simples ici).',
`On factorise : $P = ${[...common, pr].map((r) => `(${this.polyX([1, -r], 'X')})`).join('')}$ et $Q = ${[...common, ...qr].map((r) => `(${this.polyX([1, -r], 'X')})`).join('')}$. Les racines communes sont $${common.join(', ')}$, donc $P \\wedge Q = ${g}$.`);
}
if (Math.random() < 0.6) {
const q = this.randChoice([4, 5, 7, 8, 9, 11, 13, 16, 17, 19, 23, 25, 27, 29, 31, 32, 37, 41, 49, 64]);
const ans = this._L3phi(q - 1);
return this.makeMcq(C, 4, 'Générateurs du groupe multiplicatif d\'un corps fini',
'Utiliser la cyclicité de $\\mathbb{F}_q^{\\times}$',
`Combien le groupe multiplicatif $\\mathbb{F}_{${q}}^{\\times}$ du corps fini à $${q}$ éléments possède-t-il de générateurs ?`,
`$${ans}$`,
[q - 1, q - 2, this._L3phi(q), Math.floor((q - 1) / 2), ans + 1, ans - 1, 2 * ans].map((v) => `$${v}$`),
'Le groupe multiplicatif d\'un corps fini est cyclique.',
`$\\mathbb{F}_{${q}}^{\\times}$ est cyclique d'ordre $${q - 1}$.`,
`$\\mathbb{F}_{${q}}^{\\times}$ est cyclique d'ordre ${this._L3factorTex(q - 1) === String(q - 1) ? `$${q - 1}$, nombre premier` : `$${q - 1} = ${this._L3factorTex(q - 1)}$`} ; un groupe cyclique d'ordre $m$ a $\\varphi(m)$ générateurs, soit ici $\\varphi(${q - 1}) = ${ans}$.`);
}
const p = this.randChoice([2, 3, 5, 7, 11, 13, 17, 19]);
const ans = (p * p - p) / 2;
return this.makeMcq(C, 4, 'Polynômes irréductibles de degré 2 sur $\\mathbb{F}_p$',
'Dénombrer les polynômes unitaires irréductibles de degré 2',
`Combien existe-t-il de polynômes unitaires irréductibles de degré $2$ dans $\\mathbb{F}_{${p}}[X]$ ?`,
`$${ans}$`,
[p * p, p * p - p, (p * p + p) / 2, p, p - 1, ans + 1, 2 * p].map((v) => `$${v}$`),
'Un polynôme unitaire de degré 2 est réductible si et seulement s\'il a une racine dans $\\mathbb{F}_p$.',
'Compte les polynômes $(X - a)(X - b)$ : avec $a = b$ ou avec $\\{a, b\\}$ paire.',
`Il y a $${p}^2 = ${p * p}$ polynômes unitaires de degré $2$. Les réductibles sont les $(X - a)(X - b)$ : $${p}$ avec $a = b$ et $\\binom{${p}}{2} = ${(p * (p - 1)) / 2}$ avec $a \\neq b$, soit $${(p * (p + 1)) / 2}$. Il reste $${p * p} - ${(p * (p + 1)) / 2} = ${ans}$ irréductible${ans > 1 ? 's' : ''}.`);
},
_L3phi(n) {
let r = n;
for (const [p] of this._L3factor(n)) r = r / p * (p - 1);
return r;
},
_L3expand(roots) {
let c = [1];
for (const r of roots) {
const nc = new Array(c.length + 1).fill(0);
for (let i = 0; i < c.length; i++) {
nc[i] += c[i];
nc[i + 1] -= r * c[i];
}
c = nc;
}
return c;
},
_L3ANN_fams(tier) {
return { 1: [this._L3ANN_units, this._L3ANN_fermat], 2: [this._L3ANN_nilp], 3: [this._L3ANN_ideals, this._L3ANN_crt], 4: [this._L3ANN_quotUnits] }[tier];
},
_L3ANN_crt() {
let m, n;
do { m = this.randInt(3, 12); n = this.randInt(4, 15); } while (m === n || this.gcd(m, n) !== 1 || m * n > 150);
const a = this.randInt(1, m - 1), b = this.randInt(1, n - 1);
let u = 1;
while ((u * m) % n !== 1) u++;
const v = (1 - u * m) / n;
const N = m * n, e1 = v * n, e2 = u * m;
const mod = (z) => ((z % N) + N) % N;
const raw = a * e1 + b * e2;
const x = mod(raw);
if (x % m !== a || x % n !== b || [u, v, e1].includes(x)) return this._L3ANN_crt();
const T = (z) => `$x = ${z}$`;
const dist = [mod(b * e1 + a * e2), mod(a * n + b * m), mod(x + m), mod(x + n), mod(a + b), mod(a * b)];
return this.makeMcq('L3-ANN', 3, 'Système de congruences et théorème des restes chinois',
'Résoudre un système de congruences à modules premiers entre eux',
`Déterminer l'unique entier $x \\in \\{0, \\dots, ${N - 1}\\}$ tel que $x \\equiv ${a} \\pmod{${m}}$ et $x \\equiv ${b} \\pmod{${n}}$.`,
T(x),
dist.filter((z) => z !== x).map(T),
`Comme $${m} \\wedge ${n} = 1$, le théorème des restes chinois donne une unique solution modulo $${N}$ : cherche une relation de Bézout $${m}u + ${n}v = 1$.`,
`Avec $u = ${u}$ et $v = ${v}$, l'entier $${n}v = ${e1}$ est congru à $1$ modulo $${m}$ et à $0$ modulo $${n}$ ; construis de même un entier congru à $0$ modulo $${m}$ et à $1$ modulo $${n}$.`,
`Relation de Bézout : $${u} \\times ${m} + ${this.paren(v)} \\times ${n} = 1$. On pose $e_1 = ${this.paren(v)} \\times ${n} = ${e1}$, qui vérifie $e_1 \\equiv 1 \\pmod{${m}}$ et $e_1 \\equiv 0 \\pmod{${n}}$, et $e_2 = ${u} \\times ${m} = ${e2}$, qui vérifie $e_2 \\equiv 0 \\pmod{${m}}$ et $e_2 \\equiv 1 \\pmod{${n}}$. Alors $x \\equiv ${a === 1 ? '' : a}e_1 + ${b === 1 ? '' : b}e_2 = ${raw === x ? `${x} \\pmod{${N}}` : `${raw} \\equiv ${x} \\pmod{${N}}`}$. Vérification : $${x} = ${(x - a) / m} \\times ${m} + ${a}$ et $${x} = ${(x - b) / n} \\times ${n} + ${b}$.`
);
},
_L3ANN_units() {
const n = this.randChoice([12, 15, 16, 18, 20, 21, 24, 25, 27, 28, 30, 35, 36, 40, 45]);
const ph = this._L3phi(n);
return this.makeMcq('L3-ANN', 1, 'Nombre d\'inversibles de $\\mathbb{Z}/n\\mathbb{Z}$',
'Utiliser l\'indicatrice d\'Euler',
`Combien l'anneau $\\mathbb{Z}/${n}\\mathbb{Z}$ possède-t-il d'éléments inversibles ?`,
`$${ph}$`,
[n - 1, n / 2, ph + 2, n - ph].filter((x) => x !== ph && Number.isInteger(x)).map((x) => `$${x}$`),
'$\\overline{a}$ est inversible dans $\\mathbb{Z}/n\\mathbb{Z}$ si et seulement si $a \\wedge n = 1$.',
'$\\varphi(n) = n \\prod_{p \\mid n} \\left(1 - \\frac{1}{p}\\right)$.',
`$${n} = ${this._L3factorTex(n)}$, donc $\\varphi(${n}) = ${n}${this._L3factor(n).map(([p]) => ` \\times \\left(1 - \\frac{1}{${p}}\\right)`).join('')} = ${ph}$.`
);
},
_L3ANN_ideals() {
let a, b;
do { a = this.randInt(4, 40); b = this.randInt(4, 40); } while (a === b || this.gcd(a, b) === 1 || this.gcd(a, b) === Math.min(a, b));
const g = this.gcd(a, b), l = a * b / g;
const T = (u, v) => `$(d ; m) = ${this._L23_tup([u, v])}$`;
return this._L23_mcq('L3-ANN', 3, 'Somme et intersection d\'idéaux de $\\mathbb{Z}$',
'Utiliser le caractère principal de $\\mathbb{Z}$',
`Dans l'anneau principal $\\mathbb{Z}$, on écrit $${a}\\mathbb{Z} + ${b}\\mathbb{Z} = d\\mathbb{Z}$ et $${a}\\mathbb{Z} \\cap ${b}\\mathbb{Z} = m\\mathbb{Z}$ avec $d, m > 0$. Donner $(d ; m)$.`,
T(g, l), [T(l, g), T(g, a * b), T(a + b, l), T(1, l)].filter((x) => x !== T(g, l)),
'$a\\mathbb{Z} + b\\mathbb{Z}$ est le plus petit idéal contenant $a$ et $b$ (Bézout).',
'$a\\mathbb{Z} \\cap b\\mathbb{Z}$ est l\'ensemble des multiples communs à $a$ et $b$.',
`$d = ${a} \\wedge ${b} = ${g}$ et $m = \\mathrm{ppcm}(${a}, ${b}) = \\frac{${a} \\times ${b}}{${g}} = ${l}$.`,
`(${g};${l})`, 'Saisir (d;m).'
);
},
_L3ANN_fermat() {
let p, a, e, r;
do { p = this.randChoice([7, 11, 13, 17, 19, 23]); a = this.randInt(2, p - 2); e = this.randInt(40, 400); r = e % (p - 1); } while (r < 2);
let v = 1; for (let i = 0; i < r; i++) v = (v * a) % p;
const qt = (e - r) / (p - 1);
return this.makeExact('L3-ANN', 1, 'Reste d\'une puissance modulo un nombre premier',
'Utiliser le petit théorème de Fermat dans $\\mathbb{Z}/p\\mathbb{Z}$',
`Déterminer le reste de la division euclidienne de $${a}^{${e}}$ par $${p}$.`,
String(v),
`Petit théorème de Fermat : comme $${p}$ est premier et ne divise pas $${a}$, $${a}^{${p - 1}} \\equiv 1 \\pmod{${p}}$.`,
`Divise l'exposant par $${p - 1}$ : $${e} = ${p - 1} \\times ${qt} + ${r}$, donc $${a}^{${e}} \\equiv ${a}^{${r}} \\pmod{${p}}$.`,
`$${a}^{${e}} = ${qt === 1 ? `${a}^{${p - 1}}` : `\\left(${a}^{${p - 1}}\\right)^{${qt}}`} \\times ${a}^{${r}} \\equiv ${a}^{${r}} \\pmod{${p}}$, et $${a}^{${r}} \\equiv ${v} \\pmod{${p}}$. Le reste cherché est $${v}$.`,
{ instruction: 'Saisir un nombre entier.' }
);
},
_L3ANN_nilp() {
const n = this.randChoice([12, 18, 20, 24, 27, 28, 32, 36, 40, 44, 45, 48, 50, 54, 63, 72, 75, 80, 98, 100]);
const F = this._L3factor(n), rad = F.reduce((s, [p]) => s * p, 1), ans = n / rad;
return this.makeExact('L3-ANN', 2, 'Éléments nilpotents de $\\mathbb{Z}/n\\mathbb{Z}$',
'Caractériser les nilpotents de $\\mathbb{Z}/n\\mathbb{Z}$',
`Combien l'anneau $\\mathbb{Z}/${n}\\mathbb{Z}$ possède-t-il d'éléments nilpotents (en comptant $\\bar{0}$) ?`,
String(ans),
`$\\bar{a}$ est nilpotent si et seulement si $${n}$ divise une puissance $a^k$, c'est-à-dire si et seulement si chaque facteur premier de $${n}$ divise $a$.`,
`Décompose $${n} = ${this._L3factorTex(n)}$ : $a$ doit être un multiple du produit des facteurs premiers distincts de $${n}$.`,
`$${n} = ${this._L3factorTex(n)}$, donc $\\bar{a}$ est nilpotent si et seulement si $${F.length > 1 ? F.map(([p]) => p).join(' \\times ') + ' = ' : ''}${rad}$ divise $a$. Dans $\\{0, \\dots, ${n - 1}\\}$, il y a $\\frac{${n}}{${rad}} = ${ans}$ multiples de $${rad}$ : l'anneau possède $${ans}$ nilpotents.`
);
},
_L3ANN_quotUnits() {
const p = this.randChoice([3, 5, 7]);
const kind = this.randInt(0, 2);
const md = (x) => ((x % p) + p) % p;
let b, c, r1, r2;
if (kind === 0) { do { r1 = this.randInt(0, p - 1); r2 = this.randInt(0, p - 1); } while (r1 === r2); b = md(-(r1 + r2)); c = md(r1 * r2); }
else if (kind === 1) { r1 = this.randInt(0, p - 1); b = md(-2 * r1); c = md(r1 * r1); }
else { for (;;) { b = this.randInt(0, p - 1); c = this.randInt(1, p - 1); let root = false; for (let x = 0; x < p; x++) if (md(x * x + b * x + c) === 0) root = true; if (!root) break; } }
const P = this.poly([[1, 'X^2'], [b, 'X'], [c, '']]);
const Fp = `\\mathbb{F}_{${p}}`;
const ans = kind === 0 ? (p - 1) ** 2 : kind === 1 ? p * (p - 1) : p * p - 1;
const rt = (r) => (r === 0 ? 'X' : `X - ${r}`);
const h2 = kind === 0
? `Ici $P = (${rt(r1)})(${rt(r2)})$ a deux racines distinctes : par le lemme chinois, $${Fp}[X]/(P) \\simeq ${Fp} \\times ${Fp}$.`
: kind === 1
? `Ici $P = (${rt(r1)})^2$ : un polynôme $Q$ est inversible modulo $P$ si et seulement si $Q \\wedge P = 1$, c'est-à-dire si et seulement si $Q(${r1}) \\neq 0$.`
: `$P$ n'a aucune racine dans $${Fp}$ (essaie les ${p} valeurs) ; étant de degré $2$, il est irréductible et le quotient est un corps.`;
const sol = kind === 0
? `$P = (${rt(r1)})(${rt(r2)})$ avec $${r1} \\neq ${r2}$, donc $${Fp}[X]/(P) \\simeq ${Fp} \\times ${Fp}$ (lemme chinois). Les inversibles sont les couples de composantes non nulles : $(${p} - 1)^2 = ${ans}$.`
: kind === 1
? `$P = (${rt(r1)})^2$. Tout élément du quotient s'écrit $u + v${r1 === 0 ? 'X' : `(X - ${r1})`}$ avec $u, v \\in ${Fp}$ ; il est inversible si et seulement si $u \\neq 0$. Il y a $${p - 1}$ choix de $u$ et $${p}$ choix de $v$, soit $${p} \\times ${p - 1} = ${ans}$ inversibles.`
: `$P$ n'a pas de racine dans $${Fp}$ et il est de degré $2$, donc il est irréductible : $${Fp}[X]/(P)$ est un corps à $${p}^2 = ${p * p}$ éléments, dont $${p * p} - 1 = ${ans}$ sont inversibles.`;
return this.makeExact('L3-ANN', 4, 'Inversibles d\'un quotient $\\mathbb{F}_p[X]/(P)$',
'Décrire un anneau quotient de $\\mathbb{F}_p[X]$ selon la factorisation de $P$',
`Dans $${Fp}[X]$, on pose $P = ${P}$. Combien l'anneau quotient $${Fp}[X]/(P)$ possède-t-il d'éléments inversibles ?`,
String(ans),
`Commence par chercher les racines de $P$ dans $${Fp}$ : la factorisation de $P$ décrit la structure du quotient (produit d'anneaux, élément nilpotent ou corps).`,
h2, sol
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
const ff = (n, d = 1) => G.formatFraction(n, d);
const qa = (n, d = 1) => G.fracAnswer(n, d);
const dec = (x) => String(Math.round(x * 1e6) / 1e6).replace('.', '{,}');
const vec = (l) => `(${l.join(' ; ')})`;
const rep = (l) => `(${l.join(';')})`;
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const premier = (n) => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
const diviseurs = (n) => suite(1, n).filter((d) => n % d === 0);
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
const ZZ = (n) => r`\mathbb{Z}/${n}\mathbb{Z}`;
const compose = (s, t) => t.map((x) => s[x - 1]);
const facteurs = (n) => { const out = []; for (let p = 2; n > 1; p++) { let a = 0; while (n % p === 0) { n /= p; a++; } if (a) out.push([p, a]); } return out; };
const poly = (c, x = 'X') => lin(c, c.map((_, i) => { const d = c.length - 1 - i; return d > 1 ? `${x}^${d}` : d ? x : ''; }));
const val = (c, x) => c.reduce((s, k) => s * x + k, 0);
const FF = (p) => r`\mathbb{F}_{${p}}`;
const racinesMod = (c, p) => suite(0, p - 1).filter((x) => mod(val(c, x), p) === 0);
const racinesFp = () => {
const p = pick([5, 7, 11]); let c;
do c = [1, rnd(0, p - 1), rnd(0, p - 1), rnd(1, p - 1)]; while (c.filter((x) => x).length < 3 || (racinesMod(c, p).length === 0 && Math.random() < 0.6));
const R = racinesMod(c, p);
return exo({
title: 'Racines d\'un polynôme dans un corps fini', skill: 'Calculer dans Z/pZ',
statement: r`Dans $${FF(p)} = ${ZZ(p)}$, soit $P = ${poly(c)}$.

**Combien de racines distinctes $P$ possède-t-il dans $${FF(p)}$ ?**`,
answer: String(R.length), placeholder: 'Un entier',
hint1: r`Le corps n'a que $${p}$ éléments : on peut les essayer tous, en réduisant modulo $${p}$ à chaque étape.`, hint2: r`Pour aller plus vite, prends des représentants petits : $${suite(-(p - 1) / 2, (p - 1) / 2).join(', ')}$. Un polynôme de degré $3$ a au plus $3$ racines dans un corps.`,
solution: r`On calcule $P(x)$ modulo $${p}$ pour chaque $x$ de $${FF(p)}$ :

| $x$ | ${suite(0, p - 1).map((x) => `$${x}$`).join(' | ')} |
|${'---|'.repeat(p + 1)}
| $P(x)$ | ${suite(0, p - 1).map((x) => `$${mod(val(c, x), p)}$`).join(' | ')} |

${R.length ? r`La valeur $0$ apparaît pour $x = ${R.join(', ')}$ : il y a $${R.length}$ racine${s_(R.length)}. Donc $P$ n'est pas irréductible dans $${FF(p)}[X]$.` : r`La valeur $0$ n'apparaît jamais : il y a $0$ racine. Comme $P$ est de degré $3$, il est irréductible dans $${FF(p)}[X]$.`}`
});
};
const cardinauxCorps = () => {
const pp = [4, 8, 9, 16, 25, 27, 32, 49, 64, 81, 121, 125, 13, 17, 23, 29], non = [6, 10, 12, 15, 18, 20, 21, 24, 28, 33, 35, 36, 45, 50, 51, 57, 63, 72, 91, 100];
const fac = (n) => facteurs(n).map(([p, a]) => (a > 1 ? `${p}^{${a}}` : p)).join(r` \times `);
return juger({
titre: 'Cardinaux possibles d\'un corps fini', competence: 'Reconnaître une puissance d\'un nombre premier', sujet: 'Les propositions justes sont celles pour lesquelles un tel corps **existe**.',
vrai: melange(pp).slice(0, 4).map((n) => propo(r`Un corps à $${n}$ éléments.`, true, premier(n) ? r`$${n}$ est premier : c'est $${ZZ(n)}$.` : r`$${n} = ${fac(n)}$ est une puissance d'un nombre premier.`)),
faux: melange(non).slice(0, 4).map((n) => propo(r`Un corps à $${n}$ éléments.`, false, r`$${n} = ${fac(n)}$ a deux facteurs premiers différents : ce n'est pas une puissance d'un nombre premier.`)),
indice: 'Décompose chaque entier en facteurs premiers.', indice2: r`Il existe un corps à $q$ éléments si et seulement si $q = p^n$, avec $p$ premier et $n \ge 1$.`
});
};
const calculQuotient = () => {
let u, v, a, b, c, d;
do { u = rnd(-3, 3); v = rnd(-5, 5); a = rnd(-4, 4); b = rnd(-3, 3); c = rnd(-4, 4); d = rnd(-3, 3); } while (!v || !a || !b || !c || !d || (b === d && a === c));
const f = (p, q) => lin([p, q], ['', 'x']), A = a * c + b * d * v, B = a * d + b * c + b * d * u;
return exo({
title: 'Multiplier dans un quotient de Q[X]', skill: 'Calculer dans un anneau quotient',
statement: r`Dans l'anneau $\mathbb{Q}[X]/(${poly([1, -u, -v])})$, on note $x$ la classe de $X$.

**Écrire le produit $(${f(a, b)})(${f(c, d)})$ sous la forme $\alpha + \beta x$, avec $\alpha, \beta \in \mathbb{Q}$.**

*Écrire le couple $(\alpha ; \beta)$.*`,
answer: rep([A, B]), placeholder: '(α ; β)',
hint1: r`Développe comme d'habitude, puis remplace $x^2$. Que vaut-il dans ce quotient ?`, hint2: r`$${poly([1, -u, -v], 'x')} = 0$, donc $x^2 = ${lin([u, v], ['x', ''])}$.`,
solution: r`Dans le quotient, la classe de $${poly([1, -u, -v])}$ est nulle : $x^2 = ${lin([u, v], ['x', ''])}$.

On développe : $(${f(a, b)})(${f(c, d)}) = ${lin([a * c, a * d + b * c, b * d], ['', 'x', 'x^2'])}$.

On remplace $x^2$ : le terme $${lin([b * d], ['x^2'])}$ devient $${lin([b * d * u, b * d * v], ['x', ''])}$.

Le produit vaut donc $${f(A, B)}$ : $(\alpha ; \beta) = ${vec([A, B])}$.`
});
};
const divisionGauss = () => {
let b1, b2, q1, q2, s1, s2, n, e, f;
do {
b1 = rnd(-4, 4); b2 = rnd(-4, 4); q1 = rnd(-3, 4); q2 = rnd(-3, 4); s1 = rnd(-3, 3); s2 = rnd(-3, 3); n = b1 * b1 + b2 * b2;
e = s1 * b1 + s2 * b2; f = s2 * b1 - s1 * b2;
} while (!b1 || !b2 || !q1 || !q2 || (!s1 && !s2) || n < 5 || 2 * Math.abs(e) >= n || 2 * Math.abs(f) >= n);
const a1 = b1 * q1 - b2 * q2 + s1, a2 = b1 * q2 + b2 * q1 + s2, z = (x, y) => lin([x, y], ['', 'i']), N = s1 * s1 + s2 * s2;
if (!a1 || !a2) return divisionGauss();
return exo({
title: 'Division euclidienne des entiers de Gauss', skill: 'Diviser dans un anneau euclidien',
statement: r`Dans $\mathbb{Z}[i]$, on divise $a = ${z(a1, a2)}$ par $b = ${z(b1, b2)}$. On prend pour quotient $q = u + iv$, où $u$ et $v$ sont les entiers les plus proches des parties réelle et imaginaire de $\dfrac{a}{b}$. Le reste est $s = a - bq$.

**Donner $u$, $v$ et $N(s)$, avec $N(x + iy) = x^2 + y^2$.**

*Écrire le triplet $(u ; v ; N(s))$.*`,
answer: rep([q1, q2, N]), placeholder: '(u ; v ; N(s))',
hint1: r`Calcule $\dfrac{a}{b}$ dans $\mathbb{C}$, en multipliant en haut et en bas par le conjugué de $b$.`, hint2: r`$\dfrac{a}{b} = \dfrac{a\,\overline{b}}{N(b)}$, avec $N(b) = ${n}$. Arrondis chaque partie à l'entier le plus proche.`,
solution: r`**Quotient dans $\mathbb{C}$.** $\dfrac{a}{b} = \dfrac{(${z(a1, a2)})(${z(b1, -b2)})}{${n}} = \dfrac{${z(a1 * b1 + a2 * b2, a2 * b1 - a1 * b2)}}{${n}}$.

**Arrondi.** $\dfrac{${a1 * b1 + a2 * b2}}{${n}} \approx ${dec(Math.round((a1 * b1 + a2 * b2) / n * 100) / 100)}$ et $\dfrac{${a2 * b1 - a1 * b2}}{${n}} \approx ${dec(Math.round((a2 * b1 - a1 * b2) / n * 100) / 100)}$. Donc $u = ${q1}$ et $v = ${q2}$.

**Reste.** $bq = (${z(b1, b2)})(${z(q1, q2)}) = ${z(a1 - s1, a2 - s2)}$, donc $s = a - bq = ${z(s1, s2)}$ et $N(s) = ${N}$.

**Contrôle.** $N(s) = ${N} < N(b) = ${n}$ : c'est bien une division euclidienne pour le stathme $N$.`
});
};
const PREMIERS = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];
const eisensteinOk = (c, p) => c[0] % p !== 0 && c.slice(1).every((x) => x % p === 0) && c[c.length - 1] % (p * p) !== 0;
const eisenstein = () => {
let p, n, c, q;
do {
p = pick([2, 3, 5, 7]); q = pick([2, 3, 5, 7].filter((x) => x !== p)); n = rnd(3, 5);
c = [pick([1, 1, 2, 3]), ...suite(1, n - 1).map(() => (Math.random() < 0.4 ? 0 : p * pick([1, 2, 3, 4, -1, -2, -3]))), pick([1, -1]) * p * pick([q, q * q])];
} while (c.filter((x) => x).length < 4 || PREMIERS.filter((x) => eisensteinOk(c, x)).length !== 1 || !eisensteinOk(c, p));
const a0 = Math.abs(c[n]), autres = facteurs(a0).map((x) => x[0]).filter((x) => x !== p);
const raison = (x) => (c[0] % x === 0 ? `il divise le coefficient dominant $${c[0]}$` : c.slice(1).some((y) => y % x) ? `il ne divise pas le coefficient $${c.slice(1).find((y) => y % x)}$` : `son carré divise $${a0}$`);
return exo({
title: 'Choisir le nombre premier du critère d\'Eisenstein', skill: 'Vérifier les trois conditions d\'un critère',
statement: r`Soit $P = ${poly(c)}$.

**Pour quel nombre premier $p$ le critère d'Eisenstein montre-t-il que $P$ est irréductible dans $\mathbb{Q}[X]$ ?**`,
answer: String(p), placeholder: 'Un nombre premier',
hint1: r`$p$ doit diviser le coefficient constant, $${c[n]}$ : il n'y a que quelques candidats.`, hint2: r`Trois conditions : $p$ ne divise pas le coefficient dominant, $p$ divise tous les autres coefficients, $p^2$ ne divise pas le coefficient constant.`,
solution: r`Les candidats sont les diviseurs premiers de $${c[n]}$ : $${facteurs(a0).map((x) => x[0]).join(', ')}$.

**$p = ${p}$ convient.** Il ne divise pas $${c[0]}$, il divise tous les autres coefficients ($${c.slice(1).filter((x) => x).join(', ')}$, et les coefficients nuls), et $${p}^2 = ${p * p}$ ne divise pas $${c[n]}$.

${autres.map((x) => `**$p = ${x}$ ne convient pas** : ${raison(x)}.`).join('\n\n')}`
});
};
const racineRationnelle = () => {
let u, v, b, c;
do { v = rnd(2, 4); u = pick([1, -1]) * rnd(1, 5); b = rnd(-3, 3); c = rnd(-4, 5); } while (pgcd(u, v) > 1 || !c || (b * b - 4 * c >= 0 && Number.isInteger(Math.sqrt(b * b - 4 * c))));
const P = [v, v * b - u, v * c - u * b, -u * c], D = b * b - 4 * c;
return exo({
title: 'Racine rationnelle d\'un polynôme à coefficients entiers', skill: 'Chercher une racine dans Q',
statement: r`Le polynôme $P = ${poly(P)}$ possède une seule racine rationnelle.

**Laquelle ?**

*Écrire une fraction irréductible, par exemple -7/9.*`,
answer: qa(u, v), placeholder: 'Une fraction',
hint1: 'Il n\'y a qu\'un nombre fini de candidats : quels sont les numérateurs et les dénominateurs possibles ?', hint2: r`Si $\dfrac{a}{b}$ (irréductible) est racine, alors $a$ divise $${P[3]}$ et $b$ divise $${P[0]}$.`,
solution: r`Si la fraction irréductible $\dfrac{a}{b}$ est racine, $a$ divise $${P[3]}$ et $b$ divise $${P[0]}$. Les candidats sont donc les fractions $\pm\dfrac{a}{b}$ avec $a \in \{${diviseurs(Math.abs(P[3])).join(', ')}\}$ et $b \in \{${diviseurs(P[0]).join(', ')}\}$.

En les essayant, on trouve $P\left(${ff(u, v)}\right) = 0$.

**Vérification.** On factorise : $P = (${poly([v, -u])})(${poly([1, b, c])})$. Le discriminant du second facteur est $${D}$, qui n'est pas le carré d'un rationnel : ce facteur n'a pas de racine rationnelle. La seule est donc $${ff(u, v)}$.

En particulier, $P$ n'est pas irréductible dans $\mathbb{Q}[X]$.`
});
};
const idealDeuxGenerateurs = () => {
let n, a, c, v, k;
do { n = rnd(3, 11); a = rnd(-3, 4); c = [1, rnd(-4, 4), rnd(-4, 4), rnd(-6, 6)]; v = val(c, a); k = mod(-v, n); } while (!a || !k || c.filter((x) => x).length < 3);
return exo({
title: 'Appartenir à un idéal engendré par deux éléments', skill: 'Décrire un idéal comme un noyau',
statement: r`Dans $\mathbb{Z}[X]$, soit $I = (${n}, \; X ${pm(-a)})$ l'idéal engendré par $${n}$ et $X ${pm(-a)}$, et $P = ${poly(c)}$.

**Quel est le plus petit entier $k \ge 0$ tel que $P + k \in I$ ?**`,
answer: String(k), placeholder: `Un entier entre 0 et ${n - 1}`,
hint1: r`Cherche un morphisme de $\mathbb{Z}[X]$ vers $${ZZ(n)}$ dont le noyau est $I$.`, hint2: r`$Q \in I$ si et seulement si $Q(${a})$ est un multiple de $${n}$.`,
solution: r`**Décrire $I$.** On divise $Q$ par $X ${pm(-a)}$, ce qui est possible dans $\mathbb{Z}[X]$ car le coefficient dominant est $1$ : $Q = (X ${pm(-a)})S + Q(${a})$. Donc $Q \in I$ si et seulement si l'entier $Q(${a})$ est dans $I$, c'est-à-dire s'il est un multiple de $${n}$. Autrement dit, $I$ est le noyau de $Q \mapsto \overline{Q(${a})}$, de $\mathbb{Z}[X]$ dans $${ZZ(n)}$.

**Appliquer.** $P(${a}) = ${v}$. On cherche $k$ tel que $${n}$ divise $${v} + k$. Le plus petit entier positif est $k = ${k}$, car $${v} + ${k} = ${v + k} = ${n} \times ${par((v + k) / n)}$.`
});
};
const mulMod = (p, P, a, b) => {
const n = P.length - 1, c = Array(2 * n - 1).fill(0);
a.forEach((x, i) => b.forEach((y, j) => { c[i + j] = mod(c[i + j] + x * y, p); }));
for (let k = c.length - 1; k >= n; k--) { const t = c[k]; for (let j = 0; j <= n; j++) c[k - n + j] = mod(c[k - n + j] - t * P[n - j], p); }
return c.slice(0, n);
};
const inverseCorpsFini = () => {
const p = pick([3, 5, 7]); let u, v, a, b;
do { u = rnd(0, p - 1); v = rnd(1, p - 1); a = rnd(1, p - 1); b = rnd(1, p - 1); } while (racinesMod([1, u, v], p).length);
const inv = suite(0, p - 1).flatMap((x) => suite(0, p - 1).map((y) => [x, y])).find((y) => String(mulMod(p, [1, u, v], [a, b], y)) === '1,0');
const ib = suite(1, p - 1).find((k) => mod(k * b, p) === 1), ro = mod(-a * ib, p);
const q1 = ib, q0 = mod((u - a * ib) * ib, p), R = mod(ro * ro + u * ro + v, p), iR = suite(1, p - 1).find((k) => mod(k * R, p) === 1);
const el = (x, y) => lin([y, x], ['x', '']);
return exo({
title: 'Inverse dans un corps fini', skill: 'Inverser une classe avec une relation de Bézout',
statement: r`$P = ${poly([1, u, v])}$ est irréductible dans $${FF(p)}[X]$. Dans le corps $K = ${FF(p)}[X]/(P)$, on note $x$ la classe de $X$.

**Écrire l'inverse de $${el(a, b)}$ sous la forme $\alpha + \beta x$, avec $\alpha$ et $\beta$ entiers entre $0$ et $${p - 1}$.**

*Écrire le couple $(\alpha ; \beta)$.*`,
answer: rep(inv), placeholder: '(α ; β)',
hint1: r`Divise $P$ par $${poly([b, a])}$ dans $${FF(p)}[X]$ : le reste est une constante non nulle.`, hint2: r`Si $P = (${poly([b, a])})Q + c$, alors dans $K$ : $(${el(a, b)})Q(x) = -c$. Il reste à multiplier par l'inverse de $-c$ modulo $${p}$.`,
solution: r`**Division.** Dans $${FF(p)}[X]$ : $${poly([1, u, v])} = (${poly([b, a])})${q0 || q1 > 1 ? `(${poly([q1, q0])})` : 'X'} + ${R}$.

**Dans $K$**, $P$ est nul : $(${el(a, b)})${q0 || q1 > 1 ? `(${el(q0, q1)})` : 'x'} = -${R} = ${p - R}$.

**Inverse.** L'inverse de $${p - R}$ modulo $${p}$ est $${mod(-iR, p)}$, car $${p - R} \times ${mod(-iR, p)} = ${(p - R) * mod(-iR, p)}$. On multiplie : l'inverse cherché est $${mod(-iR, p) === 1 ? '' : mod(-iR, p)}${mod(-iR, p) === 1 ? el(q0, q1) : q0 ? `(${el(q0, q1)}) = ${el(inv[0], inv[1])}` : q1 > 1 ? r` \times ${q1}x = ${el(inv[0], inv[1])}` : 'x'}$.

Donc $(\alpha ; \beta) = ${vec(inv)}$.

**Autre méthode.** On pose $(${el(a, b)})(\alpha + \beta x) = 1$, on remplace $x^2$, et on résout un système de deux équations dans $${FF(p)}$.`
});
};
const parametreCorps = () => {
const titre = { title: 'Paramètre pour que le quotient soit un corps', skill: 'Relier irréductibilité et corps quotient' };
const enonce = (p, debut) => r`Pour $c \in ${FF(p)}$, soit $P_c = ${debut} + c$ dans $${FF(p)}[X]$.

**Pour combien de valeurs de $c$ l'anneau $${FF(p)}[X]/(P_c)$ est-il un corps ?**`;
if (Math.random() < 0.45) {
const p = pick([3, 5, 7, 11, 13]), u = rnd(0, p - 1), N = (p - 1) / 2, D = suite(0, p - 1).map((c) => mod(u * u - 4 * c, p)), carres = [...new Set(suite(0, p - 1).map((x) => (x * x) % p))].sort((x, y) => x - y), bons = suite(0, p - 1).filter((c) => !carres.includes(D[c]));
return exo(Object.assign({}, titre, {
statement: enonce(p, poly([1, u, 0])), answer: String(N), placeholder: 'Un entier',
hint1: r`Le quotient est un corps si et seulement si $P_c$ est irréductible. Comment le tester en degré $2$ ?`, hint2: r`$2$ est inversible modulo $${p}$ : $P_c$ a une racine si et seulement si son discriminant $${u ? `${mod(u * u, p)} - 4c` : '-4c'}$ est un carré dans $${FF(p)}$.`,
solution: r`$${FF(p)}[X]$ est principal : le quotient est un corps si et seulement si $P_c$ est irréductible. En degré $2$, cela revient à dire que $P_c$ n'a pas de racine dans $${FF(p)}$, donc que son discriminant n'est pas un carré.

Le discriminant est $\Delta = ${u ? `${mod(u * u, p)} - 4c` : '-4c'}$. Quand $c$ parcourt $${FF(p)}$, $\Delta$ prend chaque valeur une seule fois, car $4$ est inversible. Les carrés de $${FF(p)}$ sont $${carres.join(', ')}$. Il reste $${p} - ${carres.length} = ${N}$ valeur${s_(N)} de $\Delta$ sans racine carrée, donc $${N}$ valeur${s_(N)} de $c$ : $c ${N > 1 ? r`\in \{${bons.join(', ')}\}` : `= ${bons[0]}`}$. ${N > 1 ? 'Chaque quotient est alors' : 'Le quotient est alors'} un corps à $${p}^2 = ${p ** 2}$ éléments.`
}));
}
const vise = pick([0, 1, 2, 4]), cas = [];
[3, 5, 7].forEach((q) => suite(0, q - 1).forEach((a) => suite(0, q - 1).forEach((b) => { if (q - new Set(suite(0, q - 1).map((x) => mod(-(x ** 3 + a * x * x + b * x), q))).size === vise) cas.push([q, a, b]); })));
const [p, w, v] = pick(cas);
const im = suite(0, p - 1).map((x) => mod(-(x ** 3 + w * x * x + v * x), p)), S = [...new Set(im)].sort((x, y) => x - y), N = p - S.length;
return exo(Object.assign({}, titre, {
statement: enonce(p, poly([1, w, v, 0])), answer: String(N), placeholder: 'Un entier',
hint1: r`Le quotient est un corps si et seulement si $P_c$ est irréductible. Comment le tester en degré $3$ ?`, hint2: r`$P_c$ a une racine si et seulement si $c$ est une valeur prise par $x \mapsto -(${poly([1, w, v, 0], 'x')})$ sur $${FF(p)}$.`,
solution: r`$${FF(p)}[X]$ est principal : le quotient est un corps si et seulement si $P_c$ est irréductible. Comme $P_c$ est de degré $3$, cela revient à dire qu'il n'a pas de racine dans $${FF(p)}$.

$x$ est racine de $P_c$ si et seulement si $c = -(${poly([1, w, v, 0], 'x')})$. On calcule ces valeurs modulo $${p}$ :

| $x$ | ${suite(0, p - 1).map((x) => `$${x}$`).join(' | ')} |
|${'---|'.repeat(p + 1)}
| $c$ | ${im.map((x) => `$${x}$`).join(' | ')} |

${N ? r`Les valeurs $c \in \{${S.join(', ')}\}$ donnent une racine. Il reste $${N}$ valeur${s_(N)} : $c ${N > 1 ? r`\in \{${suite(0, p - 1).filter((x) => !S.includes(x)).join(', ')}\}` : `= ${suite(0, p - 1).find((x) => !S.includes(x))}`}$. ${N > 1 ? 'Chaque quotient est alors' : 'Le quotient est alors'} un corps à $${p}^3 = ${p ** 3}$ éléments.` : r`Toutes les valeurs de $${FF(p)}$ apparaissent : quel que soit $c$, $P_c$ a une racine. Le quotient n'est donc jamais un corps, et la réponse est $0$.`}`
}));
};
const idealMaximal = () => {
const p = pick([5, 7, 11, 13, 17, 19]), m = pick([6, 9, 15, 21, 25]), a = rnd(1, 5), k = pick([2, 3, 5, 6, 7]), c = rnd(2, 5), q = pick([3, 5, 7]), t = rnd(1, q - 1), t2 = rnd(1, q - 1), b = pick([2, 3, 5]);
const carre = suite(1, q - 1).find((x) => (x * x + t) % q === 0), carre2 = suite(1, q - 1).find((x) => (x * x + t2) % q === 0);
const V = [
propo(r`$${p}\mathbb{Z}$ dans $\mathbb{Z}$.`, true, r`$${p}$ est premier : $${ZZ(p)}$ est un corps.`),
propo(r`$(X^2 + ${a})$ dans $\mathbb{R}[X]$.`, true, r`$X^2 + ${a}$ n'a pas de racine réelle : il est irréductible, et le quotient est un corps (isomorphe à $\mathbb{C}$).`),
propo(r`$(X^2 - ${k})$ dans $\mathbb{Q}[X]$.`, true, r`$\sqrt{${k}}$ est irrationnel : $X^2 - ${k}$ est irréductible dans $\mathbb{Q}[X]$, et le quotient est isomorphe à $\mathbb{Q}(\sqrt{${k}})$.`),
propo(r`$(${b}, X)$ dans $\mathbb{Z}[X]$.`, true, r`Le quotient est isomorphe à $${ZZ(b)}$, qui est un corps.`),
propo(r`$(X - ${c})$ dans $\mathbb{Q}[X]$.`, true, r`Par $P \mapsto P(${c})$, le quotient est isomorphe à $\mathbb{Q}$, qui est un corps.`)
], F = [
propo(r`$${m}\mathbb{Z}$ dans $\mathbb{Z}$.`, false, r`$${ZZ(m)}$ n'est pas intègre, car $${m}$ n'est pas premier. L'idéal n'est même pas premier.`),
propo(r`$(X - ${c})$ dans $\mathbb{Z}[X]$.`, false, r`Par $P \mapsto P(${c})$, le quotient est isomorphe à $\mathbb{Z}$ : intègre, mais pas un corps. L'idéal est premier sans être maximal.`),
propo(r`$(X^2 - ${a * a})$ dans $\mathbb{Q}[X]$.`, false, r`$X^2 - ${a * a} = (X - ${a})(X + ${a})$ : le quotient n'est pas intègre.`),
propo(r`$(X)$ dans $\mathbb{R}[X, Y]$.`, false, r`Le quotient est isomorphe à $\mathbb{R}[Y]$ : intègre, mais pas un corps. L'idéal est premier sans être maximal.`),
propo(r`$\{0\}$ dans $\mathbb{Z}$.`, false, r`Le quotient est $\mathbb{Z}$ : intègre, mais pas un corps.`)
];
(carre ? F : V).push(propo(r`$(X^2 + ${t})$ dans $${FF(q)}[X]$.`, !carre, carre ? r`$${carre}^2 + ${t} = ${carre * carre + t}$ est un multiple de $${q}$ : $${carre}$ est une racine, et le polynôme n'est pas irréductible.` : r`Aucun carré de $${FF(q)}$ ne vaut $-${t}$ : le polynôme n'a pas de racine, il est irréductible.`));
if (t2 !== t) (carre2 ? F : V).push(propo(r`$(X^2 + ${t2})$ dans $${FF(q)}[X]$.`, !carre2, carre2 ? r`$${carre2}^2 + ${t2} = ${carre2 * carre2 + t2}$ est un multiple de $${q}$ : $${carre2}$ est une racine.` : r`Aucun carré de $${FF(q)}$ ne vaut $-${t2}$ : le polynôme est irréductible.`));
return juger({
titre: 'Reconnaître les idéaux maximaux', competence: 'Lire un idéal sur l\'anneau quotient', sujet: 'Les propositions justes sont celles où l\'idéal est **maximal** dans l\'anneau indiqué.', vrai: V, faux: F,
indice: 'Cherche à quel anneau connu le quotient est isomorphe.', indice2: r`$I$ est maximal si et seulement si $A/I$ est un corps. Dans $\mathbb{K}[X]$, avec $\mathbb{K}$ un corps, $(P)$ est maximal si et seulement si $P$ est irréductible.`
});
};
const degreExtension = () => {
const [a, b, c] = melange([2, 3, 5, 7, 11]), k = rnd(2, 3), s = (x) => r`\sqrt{${x}}`, t = (x) => r`\sqrt[3]{${x}}`;
const base = r`$[\mathbb{Q}(${s(a)}) : \mathbb{Q}] = 2$, car $X^2 - ${a}$ est irréductible dans $\mathbb{Q}[X]$.`;
const second = r`$${s(b)} \notin \mathbb{Q}(${s(a)})$ : si $${s(b)} = u + v${s(a)}$ avec $u, v$ rationnels, en élevant au carré on trouve $uv = 0$, donc $${b}$ ou $${a * b}$ serait le carré d'un rationnel.`;
const cube = (x, L0, d) => r`$${t(x)}$ est de degré $3$ sur $\mathbb{Q}$ (critère d'Eisenstein avec $p = ${x}$). Le degré cherché est donc un multiple de $3$ et de $${d}$, et il vaut au plus $3 \times ${d}$.`;
const [gen, D, raisons] = pick([
[[s(a), s(b)], 4, [base, second, r`Le degré est donc $2 \times 2 = 4$.`]],
[[s(a), s(b), s(a * b)], 4, [base, second, r`Le troisième nombre n'apporte rien : $${s(a * b)} = ${s(a)}\,${s(b)}$ est déjà dans $\mathbb{Q}(${s(a)}, ${s(b)})$. Le degré est $4$.`]],
[[s(a), s(a * k * k)], 2, [base, r`$${s(a * k * k)} = ${k}${s(a)}$ est déjà dans $\mathbb{Q}(${s(a)})$ : le degré reste $2$.`]],
[[s(a), t(b)], 6, [base, cube(b, '', 2), r`Le degré est donc $6$.`]],
[[s(a), s(b), t(c)], 12, [base, second + r` Donc $[\mathbb{Q}(${s(a)}, ${s(b)}) : \mathbb{Q}] = 4$.`, cube(c, '', 4), r`Le degré est donc $12$.`]],
[[t(a), t(a * a)], 3, [r`$${t(a)}$ est de degré $3$ sur $\mathbb{Q}$ : $X^3 - ${a}$ est irréductible par le critère d'Eisenstein avec $p = ${a}$.`, r`$${t(a * a)} = (${t(a)})^2$ est déjà dans $\mathbb{Q}(${t(a)})$ : le degré reste $3$.`]]
]);
return exo({
title: 'Degré d\'une extension engendrée par des racines', skill: 'Utiliser la multiplicativité des degrés',
statement: r`Soit $K = \mathbb{Q}(${gen.join(', ')})$.

**Quel est le degré $[K : \mathbb{Q}]$ ?**`,
answer: String(D), placeholder: 'Un entier',
hint1: 'Ajoute les nombres un par un. À chaque étape, demande-toi si le nouveau nombre était déjà dans le corps.', hint2: r`Multiplicativité des degrés : $[M : \mathbb{Q}] = [M : L] \times [L : \mathbb{Q}]$.`,
solution: raisons.join('\n\n')
});
};
const ANN_VRAI = [
propo(r`Tout corps fini a pour cardinal une puissance d'un nombre premier.`, true, r`C'est un espace vectoriel de dimension finie sur $\mathbb{F}_p$, où $p$ est sa caractéristique.`),
propo(r`Dans un anneau principal, tout idéal premier non nul est maximal.`, true, r`Il est engendré par un élément irréductible $p$. Un idéal $(d)$ qui contient $(p)$ vérifie $d \mid p$ : $d$ est inversible ou associé à $p$.`),
propo(r`Un anneau intègre qui n'a qu'un nombre fini d'éléments est un corps.`, true, r`Si $a \neq 0$, l'application $x \mapsto ax$ est injective, donc surjective : il existe $x$ tel que $ax = 1$.`),
propo(r`Un polynôme de degré $3$ de $\mathbb{Q}[X]$ sans racine rationnelle est irréductible dans $\mathbb{Q}[X]$.`, true, r`S'il était réductible, il aurait un facteur de degré $1$, donc une racine.`),
propo(r`Un morphisme d'anneaux de source un corps, à valeurs dans un anneau non nul, est injectif.`, true, r`Son noyau est un idéal du corps. Ce n'est pas le corps entier, car $f(1) = 1 \neq 0$ : c'est donc $\{0\}$.`),
propo(r`Le groupe multiplicatif d'un corps fini est cyclique.`, true, r`C'est un résultat du cours : il existe un élément dont les puissances donnent tous les éléments non nuls.`)
], ANN_FAUX = [
propo(r`Un polynôme de $\mathbb{Q}[X]$ sans racine rationnelle est irréductible dans $\mathbb{Q}[X]$.`, false, r`$(X^2 + 1)^2$ n'a pas de racine rationnelle. L'argument des racines ne vaut qu'en degré $2$ ou $3$.`),
propo(r`Si $A$ est principal, alors $A[X]$ est principal.`, false, r`$\mathbb{Z}$ est principal, mais $\mathbb{Z}[X]$ ne l'est pas : l'idéal $(2, X)$ n'est pas engendré par un seul élément.`),
propo(r`Le corps $\mathbb{F}_9$ est isomorphe à $\mathbb{Z}/9\mathbb{Z}$.`, false, r`$\mathbb{Z}/9\mathbb{Z}$ n'est pas intègre : $\bar{3} \times \bar{3} = \bar{0}$.`),
propo(r`Dans un anneau intègre, tout élément irréductible est premier.`, false, r`Dans $\mathbb{Z}[i\sqrt{5}]$, $2$ est irréductible et divise $(1 + i\sqrt{5})(1 - i\sqrt{5}) = 6$, sans diviser aucun des deux facteurs.`),
propo(r`Si le critère d'Eisenstein ne s'applique avec aucun nombre premier, le polynôme est réductible.`, false, r`Le critère donne une condition suffisante. $X^2 + 1$ est irréductible dans $\mathbb{Q}[X]$, alors qu'aucun $p$ ne convient.`),
propo(r`Tout sous-anneau d'un corps est un corps.`, false, r`$\mathbb{Z}$ est un sous-anneau de $\mathbb{Q}$.`)
];
const jugerAnn = () => juger({
titre: 'Anneaux et corps : juger des affirmations', competence: 'Distinguer les propriétés d\'un anneau', sujet: 'Les anneaux sont commutatifs et unitaires.', vrai: ANN_VRAI, faux: ANN_FAUX,
indice: r`Garde sous la main quelques exemples : $\mathbb{Z}$, $\mathbb{Z}[X]$, $\mathbb{Z}/9\mathbb{Z}$, $\mathbb{Z}[i\sqrt{5}]$.`, indice2: r`Euclidien $\Rightarrow$ principal $\Rightarrow$ factoriel $\Rightarrow$ intègre, et aucune réciproque n'est vraie.`
});
const ordreAnnA = () => pick([
() => preuve('un anneau intègre fini est un corps', r`Soit $A$ un anneau intègre qui a un nombre fini d'éléments. On veut démontrer que $A$ est un corps.`, [
r`Soit $a \in A$, avec $a \neq 0$. On considère l'application $m : x \mapsto ax$, de $A$ dans $A$.`,
r`On étudie l'injectivité de $m$ : si $ax = ay$, alors $a(x - y) = 0$. Comme $A$ est intègre et $a \neq 0$, on a $x = y$.`,
r`Cette application injective va d'un ensemble fini dans lui-même : elle est donc surjective.`,
r`En particulier, $1$ est atteint : il existe $b \in A$ tel que $ab = 1$. Donc $a$ est inversible.`
], r`« Fini » sert à passer de l'injectivité à la surjectivité. Pour $\mathbb{Z}$, qui est infini, $x \mapsto 2x$ est injective mais pas surjective.`),
() => preuve('un élément premier est irréductible', r`Soit $A$ un anneau intègre et $p \in A$ un élément premier. On veut démontrer que $p$ est irréductible.`, [
r`On suppose que $p = ab$ avec $a, b \in A$. En particulier, $p$ divise le produit $ab$.`,
r`Comme $p$ est premier, il divise l'un de ces deux facteurs. Quitte à échanger leurs noms, $p \mid a$.`,
r`On écrit donc $a = pc$ avec $c \in A$, et l'on remplace dans l'égalité de départ : $p = pcb$.`,
r`On obtient $p(1 - cb) = 0$. Comme $A$ est intègre et $p \neq 0$, on a $cb = 1$.`,
r`Donc $b$ est inversible : dans toute écriture $p = ab$, l'un des facteurs est inversible.`
], r`La réciproque est fausse en général, mais vraie dans un anneau factoriel.`),
() => preuve('un anneau euclidien est principal', r`Soit $A$ un anneau euclidien de stathme $v$, et $I$ un idéal non nul de $A$. On veut démontrer que $I$ est engendré par un seul élément.`, [
r`Les stathmes des éléments non nuls de $I$ sont des entiers naturels : on choisit $b \in I$, non nul, de stathme minimal.`,
r`Soit $a \in I$ quelconque. On effectue la division euclidienne par cet élément : $a = bq + s$, avec $s = 0$ ou $v(s) < v(b)$.`,
r`Le reste $s = a - bq$ est dans $I$, car $a$ et $b$ y sont.`,
r`Si ce reste n'était pas nul, on aurait un élément non nul de $I$ de stathme plus petit que $v(b)$ : c'est impossible.`,
r`Donc $s = 0$ et $a \in (b)$. Ainsi $I \subset (b)$, et l'inclusion contraire est évidente.`
], r`C'est la même preuve que pour les sous-groupes de $\mathbb{Z}$.`)
])();
const ordreAnnB = () => pick([
() => preuve('critère d\'Eisenstein', r`Soit $P = a_nX^n + \dots + a_0 \in \mathbb{Z}[X]$, avec $n \ge 1$, et $p$ un nombre premier qui divise $a_0, \dots, a_{n-1}$, mais pas $a_n$. On suppose que $p^2$ ne divise pas $a_0$. On veut démontrer que $P$ est irréductible dans $\mathbb{Q}[X]$.`, [
r`On suppose le contraire : $P = QR$ avec $Q$ et $R$ de degrés $k, l \ge 1$. D'après le lemme de Gauss, on peut les choisir dans $\mathbb{Z}[X]$.`,
r`On réduit cette égalité modulo $p$ : $\bar{Q}\,\bar{R} = \bar{a}_nX^n$ dans $\mathbb{F}_p[X]$, avec $\bar{a}_n \neq \bar{0}$.`,
r`Les seuls diviseurs d'un tel monôme sont des monômes. Donc $\bar{Q} = \bar{c}X^k$ et $\bar{R} = \bar{d}X^l$.`,
r`Comme $k, l \ge 1$, ces deux polynômes réduits s'annulent en $0$ : $p$ divise les coefficients constants $Q(0)$ et $R(0)$.`,
r`Alors $p^2$ divise leur produit $Q(0)R(0) = a_0$ : c'est la contradiction cherchée.`
], r`Chaque hypothèse sert une fois : $p \nmid a_n$ à la réduction, $p \mid a_i$ pour obtenir un monôme, $p^2 \nmid a_0$ à la fin.`),
() => preuve('le quotient par un irréductible est un corps', r`Soit $A$ un anneau principal et $p \in A$ un élément irréductible. On veut démontrer que $A/(p)$ est un corps.`, [
r`$p$ n'est pas inversible, donc $A/(p)$ n'est pas réduit à $\{\bar{0}\}$. Soit $\bar{a}$ un élément non nul de $A/(p)$ : $p$ ne divise pas $a$.`,
r`On considère l'idéal $(a) + (p)$. Comme $A$ est principal, il s'écrit $(d)$, et $d$ divise à la fois $a$ et $p$.`,
r`$p$ est irréductible et $d \mid p$ : $d$ est inversible ou associé à $p$. Le second cas est exclu, car $p$ diviserait alors $a$.`,
r`Donc $d$ est inversible, et $(a) + (p) = A$. Il existe ainsi $u, w \in A$ tels que $au + pw = 1$.`,
r`On passe cette relation dans le quotient : $\bar{a}\,\bar{u} = \bar{1}$. Donc $\bar{a}$ est inversible.`
], r`C'est ce théorème qui donne les corps finis $\mathbb{F}_p[X]/(P)$. La preuve fournit aussi le calcul de l'inverse.`),
() => preuve('racine carrée de 2 et racine cubique de 2', r`Soit $\alpha = \sqrt[3]{2}$. On veut démontrer que $\sqrt{2}$ n'appartient pas à $\mathbb{Q}(\alpha)$.`, [
r`$X^3 - 2$ est irréductible dans $\mathbb{Q}[X]$, par le critère d'Eisenstein avec $p = 2$.`,
r`C'est donc le polynôme minimal de $\alpha$ : $[\mathbb{Q}(\alpha) : \mathbb{Q}] = 3$.`,
r`Ce degré étant connu, on suppose par l'absurde que $\sqrt{2} \in \mathbb{Q}(\alpha)$. Alors $\mathbb{Q} \subset \mathbb{Q}(\sqrt{2}) \subset \mathbb{Q}(\alpha)$.`,
r`La multiplicativité des degrés, appliquée à ces trois corps, montre que $[\mathbb{Q}(\sqrt{2}) : \mathbb{Q}] = 2$ divise $3$.`,
r`C'est faux : $\sqrt{2} \notin \mathbb{Q}(\alpha)$.`
], r`Comparer des degrés évite tout calcul avec des racines.`)
])();
const ANN_ERREURS = [
{ intro: r`Un étudiant étudie $P = X^4 + X^2 + 1$ dans $\mathbb{Q}[X]$.`,
l: [r`Une racine rationnelle de $P$ ne peut être que $1$ ou $-1$.`, r`$P(1) = P(-1) = 3$, donc $P$ n'a pas de racine rationnelle.`, r`Comme il n'a pas de racine dans $\mathbb{Q}$, $P$ est irréductible dans $\mathbb{Q}[X]$.`, r`Donc $\mathbb{Q}[X]/(P)$ est un corps.`],
f: 3, p: r`L'argument des racines ne vaut que pour les degrés $2$ et $3$. En degré $4$, le polynôme peut être un produit de deux facteurs de degré $2$.`, c: r`$P = (X^2 + 1)^2 - X^2 = (X^2 + X + 1)(X^2 - X + 1)$ : $P$ est réductible, et le quotient n'est pas intègre.`,
i: r`Quels sont les degrés possibles des facteurs d'un polynôme de degré $4$ ?`, i2: r`Écris $X^4 + X^2 + 1 = (X^2 + 1)^2 - X^2$.` },
{ intro: r`Un étudiant étudie $P = X^3 + 2X^2 + 4X + 8$ dans $\mathbb{Q}[X]$.`,
l: [r`$2$ divise les coefficients $2$, $4$ et $8$, mais pas le coefficient dominant $1$.`, r`Le critère d'Eisenstein s'applique donc avec $p = 2$.`, r`Donc $P$ est irréductible dans $\mathbb{Q}[X]$.`, r`En particulier, $P$ n'a pas de racine rationnelle.`],
f: 2, p: r`Le critère a une troisième condition : $p^2$ ne doit pas diviser le coefficient constant. Or $4$ divise $8$.`, c: r`$P = X^2(X + 2) + 4(X + 2) = (X + 2)(X^2 + 4)$ : $P$ est réductible, et $-2$ est racine.`,
i: r`Récite les trois conditions du critère d'Eisenstein.`, i2: r`Regarde de près le coefficient constant.` },
{ intro: r`Un étudiant étudie $P = 2X^3 + 3X^2 + 3X + 1$ dans $\mathbb{Q}[X]$, en réduisant modulo $2$.`,
l: [r`Modulo $2$, on obtient $\bar{P} = X^2 + X + 1$.`, r`$\bar{P}(0) = \bar{P}(1) = 1$, donc $\bar{P}$ est irréductible dans $\mathbb{F}_2[X]$.`, r`Par réduction modulo $2$, $P$ est donc irréductible dans $\mathbb{Q}[X]$.`],
f: 3, p: r`Pour appliquer la réduction modulo $p$, il faut que $p$ ne divise pas le coefficient dominant. Ici, $2$ divise $2$, et le degré a baissé.`, c: r`$-\dfrac{1}{2}$ est racine : $P = (2X + 1)(X^2 + X + 1)$ est réductible.`,
i: r`Compare le degré de $P$ et celui de $\bar{P}$.`, i2: r`Quelle condition porte sur le coefficient dominant dans le critère de réduction ?` },
{ intro: r`Un étudiant calcule le degré de $K = \mathbb{Q}(\sqrt{2}, \sqrt{8})$ sur $\mathbb{Q}$.`,
l: [r`$X^2 - 2$ est irréductible dans $\mathbb{Q}[X]$, donc $[\mathbb{Q}(\sqrt{2}) : \mathbb{Q}] = 2$.`, r`$X^2 - 8$ est irréductible dans $\mathbb{Q}[X]$, donc $[\mathbb{Q}(\sqrt{8}) : \mathbb{Q}] = 2$.`, r`$X^2 - 8$ est donc aussi le polynôme minimal de $\sqrt{8}$ sur $\mathbb{Q}(\sqrt{2})$ : $[K : \mathbb{Q}(\sqrt{2})] = 2$.`, r`Par multiplicativité des degrés, $[K : \mathbb{Q}] = 2 \times 2 = 4$.`],
f: 3, p: r`Un polynôme irréductible sur $\mathbb{Q}$ peut avoir une racine dans un corps plus grand. Ici, $\sqrt{8} = 2\sqrt{2}$ est déjà dans $\mathbb{Q}(\sqrt{2})$.`, c: r`$K = \mathbb{Q}(\sqrt{2})$ et $[K : \mathbb{Q}] = 2$.`,
i: r`« Irréductible » dépend du corps des coefficients.`, i2: r`Simplifie $\sqrt{8}$.` },
{ intro: r`Un étudiant décrit un corps à $9$ éléments.`,
l: [r`$9 = 3^2$ est une puissance d'un nombre premier : il existe un corps à $9$ éléments.`, r`Ce corps est $\mathbb{Z}/9\mathbb{Z}$.`, r`Ses éléments non nuls forment un groupe d'ordre $8$ pour la multiplication.`, r`Ce groupe est cyclique.`],
f: 2, p: r`Dans $\mathbb{Z}/9\mathbb{Z}$, $\bar{3} \times \bar{3} = \bar{0}$ : cet anneau n'est même pas intègre.`, c: r`On prend un polynôme irréductible de degré $2$ sur $\mathbb{F}_3$, par exemple $X^2 + 1$ : $\mathbb{F}_3[X]/(X^2 + 1)$ est un corps à $9$ éléments.`,
i: r`Que vaut $\bar{3} \times \bar{3}$ dans $\mathbb{Z}/9\mathbb{Z}$ ?`, i2: r`$\mathbb{Z}/n\mathbb{Z}$ est un corps si et seulement si $n$ est premier.` },
{ intro: r`Un étudiant étudie l'idéal $I = (X)$ de $\mathbb{Z}[X]$.`,
l: [r`L'application $P \mapsto P(0)$ est un morphisme surjectif de $\mathbb{Z}[X]$ sur $\mathbb{Z}$, de noyau $I$.`, r`Donc $\mathbb{Z}[X]/I \simeq \mathbb{Z}$, qui est intègre : $I$ est premier.`, r`$I$ est premier et non nul, donc il est maximal.`, r`Le quotient $\mathbb{Z}[X]/I$ est donc un corps.`],
f: 3, p: r`« Premier non nul entraîne maximal » est vrai dans un anneau principal. Or $\mathbb{Z}[X]$ n'est pas principal.`, c: r`$\mathbb{Z}$ n'est pas un corps, donc $I$ n'est pas maximal. On a d'ailleurs $(X) \subsetneq (2, X) \subsetneq \mathbb{Z}[X]$.`,
i: r`$\mathbb{Z}$ est-il un corps ?`, i2: r`Dans quel type d'anneau un idéal premier non nul est-il toujours maximal ?` }
];
const erreurAnn = () => erreur('irréductibilité et quotients', 'Vérifier les hypothèses d\'un critère', pick(ANN_ERREURS));
const ordreCorpsFini = () => {
const [p, P] = pick([[3, [1, 0, 1]], [3, [1, 1, 2]], [3, [1, 2, 2]], [5, [1, 0, 2]], [5, [1, 1, 1]], [5, [1, 0, 3]], [5, [1, 1, 2]], [2, [1, 0, 0, 1, 1]], [2, [1, 1, 1, 1, 1]], [2, [1, 1, 0, 0, 1]]]), n = P.length - 1, q = p ** n;
let e; do e = suite(1, n).map(() => rnd(0, p - 1)); while (e.slice(1).every((x) => !x));
const un = [1, ...Array(n - 1).fill(0)], D = diviseurs(q - 1), el = (l) => lin(l.slice().reverse(), l.map((_, i) => { const d = l.length - 1 - i; return d > 1 ? `x^${d}` : d ? 'x' : ''; }));
const pow = []; let t = un; for (let k = 1; k < q; k++) { t = mulMod(p, P, t, e); pow[k] = t; }
const o = D.find((d) => String(pow[d]) === String(un)), av = D.filter((d) => d < o && d > 1);
return exo({
title: 'Ordre d\'un élément dans un corps fini', skill: 'Calculer un ordre dans le groupe multiplicatif',
statement: r`$P = ${poly(P)}$ est irréductible dans $${FF(p)}[X]$. Dans le corps $K = ${FF(p)}[X]/(P)$, on note $x$ la classe de $X$.

**Quel est l'ordre de $g = ${el(e)}$ dans le groupe multiplicatif $K^{\times}$ ?**`,
answer: String(o), placeholder: 'Un entier',
hint1: r`Quel est le cardinal de $K^{\times}$ ? L'ordre de $g$ divise ce nombre.`, hint2: r`$|K^{\times}| = ${p}^${n} - 1 = ${q - 1}$. Calcule $g^d$ pour les diviseurs $d$ de $${q - 1}$, dans l'ordre croissant, avec $${poly(P, 'x')} = 0$.`,
solution: r`$K$ a $${p}^${n} = ${q}$ éléments, donc $|K^{\times}| = ${q - 1}$. L'ordre de $g$ est l'un des diviseurs de $${q - 1}$ : $${D.join(', ')}$.

On calcule en remplaçant $x^${n}$ par $${el(P.slice(1).reverse().map((c) => mod(-c, p)))}$, et en réduisant modulo $${p}$. On a $g \neq 1$, puis :

${av.map((d) => `$g^{${d}} = ${el(pow[d])}$`).concat(`$g^{${o}} = 1$`).join(', ')}.

L'ordre de $g$ est donc $${o}$. ${o === q - 1 ? r`C'est l'ordre du groupe : $g$ engendre $K^{\times}$.` : r`L'élément $g$ n'engendre pas $K^{\times}$.`}`
});
};
const polynomeMinimal = () => {
let a, b; const sq = (n) => Number.isInteger(Math.sqrt(n));
do { a = rnd(2, 13); b = rnd(2, 13); } while (a >= b || sq(a) || sq(b) || sq(a * b));
const m = pick([1, -1]), sg = m > 0 ? '+' : '-', R = [-2 * (a + b), (a - b) ** 2];
return exo({
title: 'Polynôme minimal d\'une somme de racines carrées', skill: 'Trouver un polynôme minimal et son degré',
statement: r`Le polynôme minimal sur $\mathbb{Q}$ de $\alpha = \sqrt{${b}} ${sg} \sqrt{${a}}$ s'écrit $X^4 + pX^2 + q$.

**Donner $p$ et $q$.**

*Écrire le couple $(p ; q)$.*`,
answer: rep(R), placeholder: '(p ; q)',
hint1: r`Calcule $\alpha^2$, isole le terme qui contient une racine carrée, puis élève encore au carré.`, hint2: r`$\alpha^2 = ${a + b} ${sg} 2\sqrt{${a * b}}$, donc $(\alpha^2 - ${a + b})^2 = 4 \times ${a * b}$.`,
solution: r`**Une équation.** $\alpha^2 = ${b} + ${a} ${sg} 2\sqrt{${a * b}}$, donc $\alpha^2 - ${a + b} = ${m > 0 ? '' : '-'}2\sqrt{${a * b}}$. On élève au carré : $(\alpha^2 - ${a + b})^2 = ${4 * a * b}$.

En développant, $\alpha$ est racine de $${poly([1, 0, R[0], 0, R[1]])}$, car $${a + b}^2 - ${4 * a * b} = ${R[1]}$.

**C'est le polynôme minimal.** Il faut voir que $\alpha$ est de degré $4$. $\mathbb{Q}(\sqrt{${a}}, \sqrt{${b}})$ est de degré $4$, car $${a}$, $${b}$ et $${a * b}$ ne sont pas des carrés. Or $\alpha \times (\sqrt{${b}} ${m > 0 ? '-' : '+'} \sqrt{${a}}) = ${b - a}$ : ce second nombre est donc dans $\mathbb{Q}(\alpha)$. Par somme et différence, $\sqrt{${a}}$ et $\sqrt{${b}}$ y sont aussi, et $\mathbb{Q}(\alpha) = \mathbb{Q}(\sqrt{${a}}, \sqrt{${b}})$.

Donc $(p ; q) = ${vec(R)}$.`
});
};
const chinoisPolynomes = () => {
let a, m, k, u, v;
do { a = rnd(-3, 3); m = rnd(1, 4); k = rnd(-3, 3); u = rnd(-4, 4); v = rnd(-5, 5); } while (!a || !k || !u || !v || !(v + k * m));
const n = a * a + m, R = u * a + v + k * n, P = [k, u, v + k * m];
return exo({
title: 'Restes chinois pour des polynômes', skill: 'Reconstruire un polynôme à partir de deux restes',
statement: r`Soit $P \in \mathbb{Q}[X]$ l'unique polynôme de degré au plus $2$ dont le reste dans la division par $X ${pm(-a)}$ est $${R}$, et dont le reste dans la division par $X^2 + ${m}$ est $${poly([u, v])}$.

**Donner les coefficients de $P = \alpha X^2 + \beta X + \gamma$.**

*Écrire le triplet $(\alpha ; \beta ; \gamma)$.*`,
answer: rep(P), placeholder: '(α ; β ; γ)',
hint1: r`Traduis d'abord la seconde condition : que vaut $P - (${poly([u, v])})$ ?`, hint2: r`$P = ${poly([u, v])} + k(X^2 + ${m})$ avec $k$ constant, pour respecter le degré. L'autre condition s'écrit $P(${a}) = ${R}$.`,
solution: r`$X^2 + ${m}$ et $X ${pm(-a)}$ sont premiers entre eux : le théorème des restes chinois donne l'existence et l'unicité.

**Seconde condition.** $P = ${poly([u, v])} + k(X^2 + ${m})$, où $k$ est une constante car $P$ est de degré au plus $2$.

**Première condition.** Le reste dans la division par $X ${pm(-a)}$ est $P(${a})$. Donc $${lin([n, u * a + v], ['k', ''])} = ${R}$, d'où $k = ${k}$.

**Conclusion.** $P = ${poly([u, v])} ${k < 0 ? '-' : '+'} ${Math.abs(k) === 1 ? '' : Math.abs(k)}(X^2 + ${m}) = ${poly(P)}$.

**Contrôle.** $P(${a}) = ${val(P, a)}$.`
});
};
const quotientGauss = () => {
let a, b, N, k;
do { a = rnd(1, 7); b = rnd(1, 7) * pick([1, -1]); N = a * a + b * b; } while (pgcd(a, Math.abs(b)) > 1 || Math.abs(b) < 2);
k = suite(0, N - 1).find((x) => mod(a + b * x, N) === 0);
const sb = Math.abs(b) === 1 ? '' : Math.abs(b), P = premier(N), inv = suite(1, N).find((x) => mod(b * x, N) === 1);
return exo({
title: 'Quotient de l\'anneau des entiers de Gauss', skill: 'Identifier un anneau quotient',
statement: r`Soit $z = ${lin([a, b], ['', 'i'])}$. On admet que $\mathbb{Z}[i]/(z)$ est isomorphe à $${ZZ('N')}$, avec $N = |z|^2$.

**Donner $N$, puis l'entier $k$, avec $0 \le k < N$, tel que la classe de $i$ corresponde à $\bar{k}$.**

*Écrire le couple $(N ; k)$.*`,
answer: rep([N, k]), placeholder: '(N ; k)',
hint1: r`Dans le quotient, la classe de $z$ est nulle. Quelle équation $\bar{k}$ doit-il vérifier ?`, hint2: r`$${a} ${b < 0 ? '-' : '+'} ${sb}k \equiv 0 \pmod{N}$. Cherche l'inverse de $${b}$ modulo $N$.`,
solution: r`$N = ${a}^2 + ${par(b)}^2 = ${N}$.

Dans le quotient, $z = 0$, donc $${a} ${b < 0 ? '-' : '+'} ${sb}k \equiv 0 \pmod{${N}}$, c'est-à-dire $${b === 1 ? '' : b === -1 ? '-' : b}k \equiv ${-a} \pmod{${N}}$.

L'inverse de $${b}$ modulo $${N}$ est $${inv}$, car $${par(b)} \times ${inv} = ${b * inv} = ${N} \times ${par((b * inv - 1) / N)} + 1$. Donc $k \equiv ${-a} \times ${inv} = ${-a * inv} \equiv ${k} \pmod{${N}}$.

**Contrôle.** $i^2 = -1$ impose $k^2 \equiv -1$ : on a bien $${k}^2 + 1 = ${k * k + 1} = ${N} \times ${(k * k + 1) / N}$.

${P ? r`$${N}$ est premier : le quotient est un corps, et $z$ est irréductible dans $\mathbb{Z}[i]$.` : r`$${N}$ n'est pas premier : le quotient n'est pas un corps, et $z$ n'est pas irréductible dans $\mathbb{Z}[i]$.`}`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_L3-ANN'(tier) {
return tire(tier, {
1: [racinesFp, cardinauxCorps, calculQuotient],
2: [divisionGauss, eisenstein, racineRationnelle, idealDeuxGenerateurs],
3: [inverseCorpsFini, parametreCorps, idealMaximal, degreExtension, jugerAnn, ordreAnnA, erreurAnn],
4: [ordreCorpsFini, polynomeMinimal, chinoisPolynomes, quotientGauss, ordreAnnB]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["L3-ANN"] = "5b0c22";
