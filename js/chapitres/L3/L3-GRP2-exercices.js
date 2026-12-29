// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL3.js, js/complementsL3b.js, js/complementsL3c.js, js/complementsL3d.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL3_GRP2(tier) {
const more = this._L23_more('L3GRP2', tier);
if (more) return more;
const C = 'L3-GRP2';
if (tier === 1) {
const G = this.randChoice([12, 16, 18, 20, 24, 30, 36, 40, 48, 60, 72, 96, 120]);
const st = this.randChoice(this._L3divisors(G).filter((d) => d > 1 && d < G));
const orb = G / st;
if (Math.random() < 0.5) {
return this.makeMcq(C, 1, 'Relation orbite-stabilisateur : cardinal d\'une orbite',
"Calculer le cardinal d'une orbite à partir de l'ordre du stabilisateur",
`Un groupe fini $G$ d'ordre $${G}$ agit sur un ensemble $X$. Le stabilisateur $G_x$ d'un point $x \\in X$ est d'ordre $${st}$. Quel est le cardinal de l'orbite $\\mathcal{O}_x$ ?`,
`$${orb}$`,
[`$${st}$`, `$${G - st}$`, `$${G}$`, `$${G * st}$`, `$1$`],
'Relation orbite-stabilisateur : $|\\mathcal{O}_x| = [G : G_x]$.',
`Calcule $\\frac{|G|}{|G_x|}$.`,
`D'après la relation orbite-stabilisateur, $|\\mathcal{O}_x| = [G : G_x] = \\dfrac{|G|}{|G_x|} = ${G} / ${st} = ${orb}$.`);
}
return this.makeMcq(C, 1, 'Relation orbite-stabilisateur : ordre du stabilisateur',
"Calculer l'ordre d'un stabilisateur à partir du cardinal de l'orbite",
`Un groupe fini $G$ d'ordre $${G}$ agit sur un ensemble $X$, et l'orbite d'un point $x$ compte $${orb}$ éléments. Quel est l'ordre du stabilisateur $G_x$ ?`,
`$${st}$`,
[`$${orb}$`, `$${G - orb}$`, `$${G}$`, `$${G * orb}$`, `$1$`],
'Relation orbite-stabilisateur : $|G| = |\\mathcal{O}_x| \\times |G_x|$.',
`Calcule $\\frac{|G|}{|\\mathcal{O}_x|}$.`,
`D'après la relation orbite-stabilisateur, $|G_x| = \\dfrac{|G|}{|\\mathcal{O}_x|} = ${G} / ${orb} = ${st}$.`);
}
if (tier === 2) {
const n = this.randInt(4, 8);
const k = this.randInt(2, n);
const f = (x) => this._L3fact(x);
const ans = f(n) / (f(n - k) * k);
return this.makeMcq(C, 2, 'Dénombrement de cycles dans le groupe symétrique',
'Compter les $k$-cycles de $\\mathfrak{S}_n$',
`Combien le groupe symétrique $\\mathfrak{S}_{${n}}$ contient-il de ${k}-cycles ?`,
`$${ans}$`,
[`$${f(n) / (f(k) * f(n - k))}$`, `$${f(n) / f(n - k)}$`, `$${f(k - 1)}$`, `$${f(n) / k}$`, `$${f(n)}$`, `$${2 * ans}$`, `$${n * k}$`, `$${ans + n}$`],
`Choisis d'abord le support du cycle ($\\binom{${n}}{${k}}$ possibilités).`,
`Sur un support fixé de $${k}$ éléments, compte les ordres cycliques possibles : il y en a $(${k} - 1)!$.`,
`Un ${k}-cycle est déterminé par son support ($\\binom{${n}}{${k}} = ${f(n) / (f(k) * f(n - k))}$ choix) et par l'ordre cyclique de ses éléments ($(${k} - 1)! = ${f(k - 1)}$ choix). Il y a donc $${f(n) / (f(k) * f(n - k))} \\times ${f(k - 1)} = ${ans}$ cycles de longueur $${k}$ dans $\\mathfrak{S}_{${n}}$.`);
}
if (tier === 3) {
let p;
let a;
let m;
let N;
do {
p = this.randChoice([2, 3, 5, 7]);
a = this.randInt(1, 3);
m = this.randInt(2, 40);
N = p ** a * m;
} while (m % p === 0 || N > 1000 || N < 12);
const dm = this._L3divisors(m);
const ans = dm.filter((d) => d % p === 1 % p);
const fmt = (s) => `$n_{${p}} \\in \\{${[...new Set(s)].sort((x, y) => x - y).join(', ')}\\}$`;
const cands = [[fmt(dm), `Ce sont tous les diviseurs de $${m}$ : la condition de congruence modulo $${p}$ n'a pas été utilisée.`], [fmt([1]), `La valeur $1$ est toujours possible, mais elle n'est pas la seule ici : tester chaque diviseur de $${m}$ modulo $${p}$.`], [fmt([...ans, p]), `$n_{${p}}$ doit être congru à $1$ modulo $${p}$ : est-ce le cas de $${p}$ ?`], [fmt([1, p + 1]), m % (p + 1) ? `$${p + 1}$ est bien congru à $1$ modulo $${p}$, mais est-ce un diviseur de $${m}$ ?` : `Ces deux valeurs conviennent, mais la liste est incomplète : tester tous les diviseurs de $${m}$.`], [fmt([1, m]), m % p === 1 ? `Ces deux valeurs conviennent, mais la liste est incomplète : tester tous les diviseurs de $${m}$.` : `$${m}$ se divise bien lui-même, mais est-il congru à $1$ modulo $${p}$ ?`], [fmt(this._L3divisors(N).filter((d) => d % p === 0 || d === 1)), `Des multiples de $${p}$ figurent dans cette liste : peuvent-ils être congrus à $1$ modulo $${p}$ ?`]];
if (ans.length > 1) cands.push([fmt(ans.slice(0, -1)), `Ces valeurs conviennent, mais la liste est incomplète : tester tous les diviseurs de $${m}$, jusqu'au plus grand.`]);
return this.makeMcq(C, 3, 'Théorèmes de Sylow : nombre de $p$-Sylow',
'Appliquer les congruences et divisibilités de Sylow',
`Soit $G$ un groupe d'ordre $${N} = ${this._L3factorTex(N)}$. D'après les théorèmes de Sylow, quelles sont les valeurs possibles du nombre $n_{${p}}$ de ${p}-sous-groupes de Sylow de $G$ ?`,
fmt(ans),
cands,
`Écris $|G| = ${p}^{${a}} \\times ${m}$ avec $${p}$ ne divisant pas $${m}$.`,
`On a $n_{${p}} \\equiv 1 \\pmod{${p}}$ et $n_{${p}}$ divise $${m}$.`,
`Ici $|G| = ${this.pow(String(p), a)} \\times ${m}$. Les théorèmes de Sylow imposent $n_{${p}} \\mid ${m}$ et $n_{${p}} \\equiv 1 \\pmod{${p}}$. Les diviseurs de $${m}$ sont $${dm.join(', ')}$ ; ceux congrus à $1$ modulo $${p}$ sont $${ans.join(', ')}$. ${ans.length === 1 ? `Donc $n_{${p}} = 1$ : le ${p}-Sylow est distingué dans $G$.` : ''}`);
}
if (Math.random() < 0.5) {
const p = this.randChoice([5, 7, 11]);
const k = this.randInt(1, 4);
const Xc = this.randInt(p + 1, 120);
const r = Xc % p;
const others = [...Array(p).keys()].filter((x) => x !== r);
return this.makeMcq(C, 4, 'Action d\'un $p$-groupe : points fixes modulo $p$',
'Utiliser la formule des classes pour un $p$-groupe',
`Un groupe $G$ d'ordre $${p}^{${k}}$ agit sur un ensemble fini $X$ de cardinal $${Xc}$. On note $X^G$ l'ensemble des points fixes. Quel est le reste de la division euclidienne de $|X^G|$ par $${p}$ ?`,
`$${r}$`,
[...this.shuffleArray(others).slice(0, 3).map((x) => `$${x}$`), `$${Xc}$`],
'Les orbites non réduites à un point ont un cardinal qui divise $|G|$ et est différent de $1$.',
`Chaque orbite non triviale a donc un cardinal multiple de $${p}$.`,
`$X$ est réunion disjointe des orbites. Une orbite a pour cardinal un diviseur de $${p}^{${k}}$ : c'est $1$ (point fixe) ou un multiple de $${p}$. Donc $|X| \\equiv |X^G| \\pmod{${p}}$, soit $|X^G| \\equiv ${Xc} \\equiv ${r} \\pmod{${p}}$.${r !== 0 ? ' En particulier, l\'action possède au moins un point fixe.' : ''}`);
}
const pairs = [[3, 5], [3, 11], [5, 7], [3, 17], [5, 29], [7, 11], [5, 13], [3, 23], [5, 17], [7, 13], [11, 13], [3, 29], [5, 19], [7, 17], [11, 17], [13, 17], [5, 23], [7, 19]];
const [p, q] = this.randChoice(pairs);
if (Math.random() < 0.5) {
const cas = this.randChoice(['un', 'un', 'libre', 'libre', 'libre', 'non', 'non', 'non', 'commutatif', 'grand']);
const [a, b] = cas === 'un' || (cas === 'grand' && Math.random() < 0.5) ? [p, q]
: this.randChoice([[2, 5], [2, 7], [2, 11], [2, 13], [3, 7], [3, 13], [3, 19], [3, 31], [5, 11], [5, 31], [7, 29], [11, 23]]);
const s = cas === 'grand' ? b : a, m = cas === 'grand' ? a : b;
const un = `$n_{${s}} = 1$`, tous = `$n_{${s}} = ${m}$`, deux = `$n_{${s}} = 1$ ou $n_{${s}} = ${m}$ : les deux cas existent`;
const juste = cas === 'libre' ? deux : cas === 'non' ? tous : un;
const cong = `Par Sylow, $n_{${s}}$ divise $${m}$ et $n_{${s}} \\equiv 1 \\pmod{${s}}$. `;
const direct = `Si $n_{${a}} = 1$, les deux Sylow sont distingués (on a toujours $n_{${b}} = 1$), et $G$ est leur produit direct, donc cyclique`;
const raison = {
un: `Or $${m} \\equiv ${m % s} \\pmod{${s}}$, donc $n_{${s}} = 1$ : le sous-groupe d'ordre $${s}$ est unique, donc distingué.`,
grand: `Or $1 < ${m} < ${s}$, donc $${m} \\not\\equiv 1 \\pmod{${s}}$ et $n_{${s}} = 1$ : le sous-groupe d'ordre $${s}$ est unique, donc distingué.`,
libre: `Or $${m} \\equiv 1 \\pmod{${s}}$ : Sylow autorise $1$ et $${m}$. Les deux cas existent : $n_{${s}} = 1$ pour $\\mathbb{Z}/${a * b}\\mathbb{Z}$, et $n_{${s}} = ${m}$ pour ${s === 2 ? `le groupe diédral d'ordre $${a * b}$` : `un produit semi-direct non commutatif $\\mathbb{Z}/${b}\\mathbb{Z} \\rtimes \\mathbb{Z}/${a}\\mathbb{Z}$, qui existe car $${a}$ divise $${b - 1}$`}.`,
non: `Or $${m} \\equiv 1 \\pmod{${s}}$ : Sylow autorise $1$ et $${m}$. ${direct}. Comme $G$ n'est pas commutatif, $n_{${s}} = ${m}$.`,
commutatif: `Or $${m} \\equiv 1 \\pmod{${s}}$ : Sylow autorise $1$ et $${m}$. Mais les Sylow sont conjugués et, dans un groupe commutatif, un sous-groupe n'a pas d'autre conjugué que lui-même : $n_{${s}} = 1$.`
}[cas];
const q4 = this.makeMcq(C, 4, 'Sylow : groupes d\'ordre $pq$',
'Exploiter les conditions de Sylow et la structure du groupe',
`Soit $G$ un groupe d'ordre $${a * b} = ${a} \\times ${b}$${cas === 'non' ? ', **non commutatif**' : cas === 'commutatif' ? ', **commutatif**' : ''}. On note $n_{${s}}$ le nombre de sous-groupes d'ordre $${s}$ de $G$. Que peut-on affirmer ?`,
juste, [[un, cas === 'non' ? `Si ce nombre valait $1$, $G$ serait produit direct de ses deux sous-groupes de Sylow, tous deux cycliques : que dit l'énoncé ?` : `$1$ est possible, mais une autre valeur vérifie aussi les conditions de Sylow : calculer $${m}$ modulo $${s}$.`], [tous, cas === 'libre' ? `Cette valeur est possible, mais rien ne l'impose : penser au groupe $\\mathbb{Z}/${a * b}\\mathbb{Z}$.` : cas === 'commutatif' ? `Cette valeur vérifie les conditions de Sylow, mais les Sylow sont conjugués : que devient un conjugué dans un groupe commutatif ?` : `$${m}$ se divise bien lui-même, mais est-il congru à $1$ modulo $${s}$ ?`], [deux, cas === 'non' || cas === 'commutatif' ? `Les conditions de Sylow autorisent ces deux valeurs, mais l'énoncé en dit plus sur $G$ : l'une des deux devient impossible.` : `Pour que les deux valeurs soient possibles, il faudrait $${m}$ congru à $1$ modulo $${s}$ : est-ce le cas ?`], [`$n_{${s}} = ${s + 1}$`, `$${s + 1}$ est bien congru à $1$ modulo $${s}$, mais $n_{${s}}$ doit aussi diviser $${m}$.`]].filter(([x]) => x !== juste),
`$n_{${s}}$ divise $${m}$ et $n_{${s}} \\equiv 1 \\pmod{${s}}$.`,
`Cherche toutes les valeurs que ces deux conditions autorisent. S'il en reste plusieurs : regarde ce que l'énoncé dit de $G$. Cherche un exemple pour chaque valeur.`,
cong + raison);
q4.keepMcq = true;
return q4;
}
return this.makeMcq(C, 4, 'Sylow : classification des groupes d\'ordre $pq$',
'Conclure à la cyclicité par les théorèmes de Sylow',
`Soit $G$ un groupe d'ordre $${p * q} = ${p} \\times ${q}$. À quel groupe $G$ est-il nécessairement isomorphe ?`,
`$\\mathbb{Z}/${p * q}\\mathbb{Z}$`,
[[`$\\mathbb{Z}/${p}\\mathbb{Z} \\times \\mathbb{Z}/${p}\\mathbb{Z}$`, `Ce groupe est d'ordre $${p}^2$ : comparer avec l'ordre de $G$.`], [`$D_{${(p * q) / 2 === Math.floor((p * q) / 2) ? (p * q) / 2 : q}}$`, `Le groupe des isométries d'un polygone régulier est d'ordre pair (il contient des réflexions) : est-ce le cas de $G$ ?`], [`$\\mathfrak{S}_{${p}}$`, `$\\mathfrak{S}_{${p}}$ est d'ordre $${p}!$, un nombre pair : comparer avec l'ordre de $G$.`], [`$\\mathbb{Z}/${q}\\mathbb{Z}$`, `Ce groupe est d'ordre $${q}$ : c'est l'ordre d'un sous-groupe de Sylow de $G$, pas celui de $G$.`]],
`Compte les ${p}-Sylow et les ${q}-Sylow.`,
'Deux sous-groupes distingués d\'intersection triviale dont le produit des ordres vaut $|G|$ donnent un produit direct.',
`On a $n_{${q}} \\mid ${p}$ et $n_{${q}} \\equiv 1 \\pmod{${q}}$, donc $n_{${q}} = 1$ ; et $n_{${p}} \\mid ${q}$ avec $n_{${p}} \\equiv 1 \\pmod{${p}}$ et $${q} \\not\\equiv 1 \\pmod{${p}}$, donc $n_{${p}} = 1$. Les deux Sylow $P$ et $Q$ sont distingués, $P \\cap Q = \\{e\\}$, donc $G \\simeq P \\times Q \\simeq \\mathbb{Z}/${p}\\mathbb{Z} \\times \\mathbb{Z}/${q}\\mathbb{Z} \\simeq \\mathbb{Z}/${p * q}\\mathbb{Z}$ (lemme chinois).`);
},
_L3GRP2_fams(tier) {
return { 1: [this._L3GRP2_dihedral], 2: [this._L3GRP2_sign, this._L3GRP2_dihColor], 3: [this._L3GRP2_sylCard, this._L3GRP2_sylElts] }[tier];
},
_L3GRP2_dihedral() {
const n = this.randInt(5, 12);
if (Math.random() < 0.6) {
const k = this.randInt(2, n - 1);
const g = this.gcd(n, k);
const ord = n / g;
return this.makeMcq('L3-GRP2', 1, 'Ordre d\'une rotation du groupe diédral',
'Calculer l\'ordre de $r^k$ dans $D_n$',
`Dans le groupe diédral $D_{${n}}$, formé des isométries d'un polygone régulier à $${n}$ côtés, $r$ désigne la rotation d'angle $\\frac{2\\pi}{${n}}$. Quel est l'ordre de l'élément $r^{${k}}$ ?`,
`$${ord}$`,
[n, k, g, 2, 2 * n, ord * 2, ord + 1].map((v) => `$${v}$`),
'$r$ est d\'ordre $n$ dans $D_n$, et dans un groupe cyclique l\'ordre de $r^k$ est $\\frac{n}{n \\wedge k}$.',
`Calcule d'abord $${n} \\wedge ${k}$.`,
`$${n} \\wedge ${k} = ${g}$, donc $r^{${k}}$ est d'ordre $\\frac{${n}}{${g}} = ${ord}$.`);
}
const ans = n % 2 ? n : n + 1;
return this.makeMcq('L3-GRP2', 1, 'Éléments d\'ordre 2 du groupe diédral',
'Dénombrer les réflexions et les rotations d\'ordre 2 de $D_n$',
`Combien d'éléments d'ordre $2$ le groupe diédral $D_{${n}}$, formé des isométries d'un polygone régulier à $${n}$ côtés, contient-il ?`,
`$${ans}$`,
[n % 2 ? n + 1 : n, n - 1, 2 * n, 1, 2, Math.floor(n / 2)].map((v) => `$${v}$`),
'Les éléments de $D_n$ sont les $n$ rotations $r^k$ et les $n$ réflexions $r^k s$.',
'Les réflexions sont d\'ordre $2$ ; une rotation $r^k$ non triviale l\'est seulement si $2k \\equiv 0 \\pmod n$.',
`Les $${n}$ réflexions sont d'ordre $2$. ${n % 2 ? `Comme $${n}$ est impair, aucune rotation non triviale n'est d'ordre $2$` : `Comme $${n}$ est pair, seule la rotation $r^{${n / 2}}$, symétrie centrale, est d'ordre $2$ parmi les rotations`}. Il y a donc $${ans}$ éléments d'ordre $2$.`);
},
_L3GRP2_dihColor() {
const n = this.randInt(3, 6);
const c = this.randInt(2, 5);
let fixRot = 0;
for (let k = 0; k < n; k++) fixRot += c ** this.gcd(n, k);
const fixRef = n % 2 ? n * c ** ((n + 1) / 2) : (n / 2) * c ** (n / 2 + 1) + (n / 2) * c ** (n / 2);
const ans = (fixRot + fixRef) / (2 * n);
const nom = { 3: 'triangle équilatéral', 4: 'carré', 5: 'pentagone régulier', 6: 'hexagone régulier' }[n];
return this._L23_mcq('L3-GRP2', 2, 'Coloriages d\'un polygone à isométrie près',
'Appliquer la formule de Burnside au groupe diédral',
`On colorie les sommets d'un ${nom} avec $${c}$ couleurs, sans obligation d'utiliser toutes les couleurs. Combien y a-t-il de coloriages à isométrie du polygone près ?`,
`$${ans}$`,
[c ** n, fixRot / n, Math.floor(c ** n / (2 * n)), fixRef / n, ans + 1, ans + 2].map((v) => `$${v}$`),
'Le nombre cherché est le nombre d\'orbites de l\'action de $D_n$ sur les coloriages : utilise la formule de Burnside.',
`$D_{${n}}$ a $${2 * n}$ éléments. Un élément qui a $\\ell$ cycles sur les sommets fixe $${c}^\\ell$ coloriages.`,
`Rotations : $\\sum_{k=0}^{${n - 1}} ${c}^{${n} \\wedge k} = ${fixRot}$. Réflexions : ${n % 2 ? `chacune des $${n}$ a $${(n + 1) / 2}$ cycles, soit $${fixRef}$ coloriages fixes au total` : `$${n / 2}$ réflexions à $${n / 2 + 1}$ cycles et $${n / 2}$ à $${n / 2}$ cycles, soit $${fixRef}$ coloriages fixes au total`}. Burnside donne $\\frac{${fixRot} + ${fixRef}}{${2 * n}} = ${ans}$.`,
String(ans), 'Saisir un nombre entier.');
},
_L3GRP2_sign() {
const n = this.randInt(5, 7);
const s = this.shuffleArray(Array.from({ length: n }, (_, i) => i + 1));
let inv = 0;
for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (s[i] > s[j]) inv++;
const eps = inv % 2 ? -1 : 1;
const cyc = [], seen = new Set();
for (let i = 1; i <= n; i++) {
if (seen.has(i)) continue;
const c = [];
for (let j = i; !seen.has(j); j = s[j - 1]) { seen.add(j); c.push(j); }
if (c.length > 1) cyc.push(c);
}
const methode = cyc.length
? `En suivant les images de chaque élément, $\\sigma = ${cyc.map((c) => `(${c.join('\\,')})`).join('')}$. Un cycle de longueur $\\ell$ a pour signature $(-1)^{\\ell - 1}$, et $\\varepsilon$ est un morphisme : $\\varepsilon(\\sigma) = ${cyc.map((c) => `(-1)^{${c.length} - 1}`).join(' \\times ')} = ${eps}$.`
: `Chaque élément est fixe : $\\sigma = \\mathrm{id}$, donc $\\varepsilon(\\sigma) = 1$.`;
return this.makeMcq('L3-GRP2', 2, 'Signature d\'une permutation',
'Décomposer en cycles disjoints et calculer la signature',
`Calculer la signature $\\varepsilon(\\sigma)$ de la permutation $\\sigma = \\begin{pmatrix} ${Array.from({ length: n }, (_, i) => i + 1).join(' & ')} \\\\ ${s.join(' & ')} \\end{pmatrix}$ de $\\mathfrak{S}_{${n}}$.`,
`$\\varepsilon(\\sigma) = ${eps}$`,
[[`$\\varepsilon(\\sigma) = ${-eps}$`, 'Contrôler la décomposition en cycles : un cycle de longueur paire a pour signature $-1$, un cycle de longueur impaire a pour signature $1$.'], ['$\\varepsilon(\\sigma) = 0$', 'La signature est un morphisme de $\\mathfrak{S}_n$ dans $\\{-1 ; 1\\}$ : elle ne prend que ces deux valeurs.'], [`$\\varepsilon(\\sigma) = ${inv}$`, 'C\'est le nombre d\'inversions de $\\sigma$ : seule sa parité intervient dans la signature.']],
'Décompose $\\sigma$ en produit de cycles à supports disjoints.',
'Un cycle de longueur $\\ell$ a pour signature $(-1)^{\\ell - 1}$ ; on peut aussi compter les inversions.',
`${methode} Vérification : $\\sigma$ présente $${inv}$ inversion${inv > 1 ? 's' : ''} (couples $i < j$ avec $\\sigma(i) > \\sigma(j)$), ${inv === 1 ? `et une transposition a pour signature $-1$` : `et $(-1)^{${inv}} = ${eps}$`}.`
);
},
_L3GRP2_sylCard() {
const p = this.randChoice([2, 3, 5]);
const e = this.randInt(1, p === 2 ? 4 : 2);
const m = this.randChoice([3, 5, 7, 11, 13, 15, 21].filter((x) => x % p !== 0));
const n = p ** e * m;
return this.makeMcq('L3-GRP2', 3, 'Ordre d\'un $p$-sous-groupe de Sylow',
'Identifier l\'ordre des $p$-Sylow à partir de la factorisation de $|G|$',
`Soit $G$ un groupe d'ordre $${n}$. Quel est l'ordre d'un $${p}$-sous-groupe de Sylow de $G$ ?`,
`$${p ** e}$`,
[p, p ** (e + 1), m, n / p].filter((x) => x !== p ** e).map((x) => `$${x}$`),
`Factorise $${n}$ et isole la plus grande puissance de $${p}$ qui le divise.`,
'Un $p$-Sylow de $G$ est un sous-groupe d\'ordre $p^{\\alpha}$ où $|G| = p^{\\alpha} m$ avec $p \\nmid m$.',
`$${n} = ${this.pow(String(p), e)} \\times ${m}$ avec $${p} \\nmid ${m}$ : les $${p}$-Sylow sont d'ordre $${p ** e}$ (ils existent par le premier théorème de Sylow).`
);
},
_L3GRP2_sylElts() {
const [p, N, np] = this.randChoice([
[3, 12, 4], [3, 24, 4], [3, 21, 7], [3, 39, 13], [3, 42, 7], [3, 48, 4], [3, 57, 19], [3, 60, 10], [3, 84, 7],
[3, 93, 31], [3, 111, 37], [3, 120, 10], [3, 120, 4], [3, 168, 28],
[5, 55, 11], [5, 60, 6], [5, 110, 11], [5, 120, 6], [5, 155, 31], [5, 205, 41],
[7, 56, 8], [7, 168, 8], [7, 203, 29]
]);
const m = N / p, ans = np * (p - 1);
return this.makeExact('L3-GRP2', 3, 'Sylow : nombre d\'éléments d\'ordre $p$',
'Dénombrer des éléments à l\'aide des sous-groupes de Sylow',
`Soit $G$ un groupe d'ordre $${N} = ${p} \\times ${m}$. On suppose que $G$ possède exactement $${np}$ sous-groupes de Sylow d'ordre $${p}$ (une telle situation est réalisée par au moins un groupe). Combien $G$ possède-t-il d'éléments d'ordre $${p}$ ?`,
String(ans),
`Un élément d'ordre $${p}$ engendre un sous-groupe d'ordre $${p}$, qui est un $${p}$-Sylow puisque $${p}^2$ ne divise pas $${N}$.`,
`Deux $${p}$-Sylow distincts sont d'ordre premier : leur intersection est réduite à $\\{e\\}$. Chacun contient $${p - 1}$ éléments d'ordre $${p}$.`,
`Chaque élément d'ordre $${p}$ appartient à un unique $${p}$-Sylow, et chacun des $${np}$ Sylow contient $${p - 1}$ éléments d'ordre $${p}$ (tous ses éléments sauf $e$). D'où $${np} \\times ${p - 1} = ${ans}$ éléments d'ordre $${p}$. (Compatibilité : $${np} \\equiv 1 \\pmod{${p}}$ et $${np} \\mid ${m}$.)`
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
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R2(w)} ${R2(h)}" width="${R2(w)}" height="${R2(h)}" style="width:100%; max-width:${R2(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const cycles = (s) => { const vu = new Set(), out = []; s.forEach((_, i) => { if (vu.has(i)) return; const c = []; for (let j = i; !vu.has(j); j = s[j] - 1) { vu.add(j); c.push(j + 1); } if (c.length > 1) out.push(c); }); return out; };
const cyc = (list) => (list.length ? list.map((c) => `(${c.join(r`\,`)})`).join('') : r`\text{id}`);
const deuxLignes = (s) => mat([suite(1, s.length), s]);
const ordreDe = (s) => cycles(s).reduce((m, c) => ppcm(m, c.length), 1);
const signe = (s) => (cycles(s).reduce((m, c) => m + c.length - 1, 0) % 2 ? -1 : 1);
const cl = (k) => (String(k).length > 1 ? r`\overline{${k}}` : r`\bar{${k}}`);
const ZZ = (n) => r`\mathbb{Z}/${n}\mathbb{Z}`;
const permAlea = (n) => melange(suite(1, n));
const compose = (s, t) => t.map((x) => s[x - 1]);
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
const fact = (n) => (n < 2 ? 1 : n * fact(n - 1));
const binom = (n, k) => (k < 0 || k > n ? 0 : Math.round(fact(n) / fact(k) / fact(n - k)));
const orbitesPerm = () => {
const n = rnd(7, 9); let s;
do s = permAlea(n); while (cycles(s).length < 2 || cycles(s).length > 3 || ordreDe(s) > 20);
const c = cycles(s), fixes = suite(1, n).filter((x) => s[x - 1] === x), k = pick(pick(c)), o = c.find((x) => x.includes(k)), N = c.length + fixes.length;
return exo({
title: 'Orbites d\'un groupe engendré par une permutation', skill: 'Déterminer des orbites',
statement: r`Soit $\sigma = ${deuxLignes(s)}$. Le groupe $G = \langle \sigma \rangle$ agit sur $\{1, \dots, ${n}\}$ par $g \cdot k = g(k)$.

**Donner le nombre $N$ d'orbites, puis le cardinal $c$ de l'orbite de $${k}$.**

*Écrire le couple $(N ; c)$.*`,
answer: rep([N, o.length]), placeholder: '(N ; c)',
hint1: r`L'orbite de $${k}$ est formée de tous les nombres obtenus en appliquant $\sigma$ plusieurs fois à $${k}$.`, hint2: 'Les orbites sont les supports des cycles de la décomposition, sans oublier les points fixes, qui forment chacun une orbite.',
solution: r`On décompose : $\sigma = ${cyc(c)}$. Appliquer les puissances de $\sigma$ à un point, c'est parcourir le cycle qui le contient. Les orbites sont donc les supports des cycles.

**Nombre d'orbites.** Il y a $${c.length}$ cycles${fixes.length ? ` et $${fixes.length}$ point${s_(fixes.length)} fixe${s_(fixes.length)} ($${fixes.join(', ')}$), qui ${fixes.length > 1 ? 'forment chacun' : 'forme à lui seul'} une orbite` : ' et aucun point fixe'}. Donc $N = ${N}$.

**Orbite de $${k}$.** C'est $\{${o.slice().sort((x, y) => x - y).join(', ')}\}$ : $c = ${o.length}$.

**Contrôle.** Les orbites forment une partition : la somme de leurs cardinaux vaut $${c.map((x) => x.length).concat(fixes.map(() => 1)).join(' + ')} = ${n}$.`
});
};
const orbiteMult = () => {
let n, a, x, l, o;
for (;;) {
n = pick([10, 12, 14, 15, 18, 20, 21, 24, 26, 28, 30]); a = rnd(2, n - 2); x = rnd(2, n - 1);
if (pgcd(a, n) > 1 || pgcd(x, n) === 1) continue;
l = [1]; for (let y = a; y !== 1; y = y * a % n) l.push(y);
o = [x]; for (let y = x * a % n; y !== x; y = y * a % n) o.push(y);
if (l.length < 7 && l.length > 2 && o.length < l.length) break;
}
return exo({
title: 'Orbite et stabilisateur pour une multiplication', skill: 'Calculer une orbite et un stabilisateur',
statement: r`Le groupe $G = \langle ${cl(a)} \rangle$, sous-groupe de $${U(n)}$, agit sur $${ZZ(n)}$ par multiplication : $g \cdot x = gx$.

**Pour $x = ${cl(x)}$, donner le cardinal de l'orbite $\mathcal{O}_x$ et l'ordre du stabilisateur $G_x$.**

*Écrire le couple $(|\mathcal{O}_x| ; |G_x|)$.*`,
answer: rep([o.length, l.length / o.length]), placeholder: '(|O| ; |G|)',
hint1: r`Multiplie $${x}$ par $${a}$ modulo $${n}$, encore et encore, jusqu'à retrouver $${x}$.`, hint2: r`Une fois l'orbite et l'ordre de $G$ connus, utilise $|G| = |\mathcal{O}_x| \times |G_x|$.`,
solution: r`**Le groupe.** Les puissances de $${a}$ modulo $${n}$ sont $${l.join(', ')}$ : $|G| = ${l.length}$.

**L'orbite.** En partant de $${x}$ et en multipliant par $${a}$, on obtient $${o.join(', ')}$, puis on retrouve $${x}$. Donc $|\mathcal{O}_x| = ${o.length}$.

**Le stabilisateur.** $|G_x| = \dfrac{${l.length}}{${o.length}} = ${l.length / o.length}$.${o.length === 1 ? ` Le point $${cl(x)}$ est fixe : son stabilisateur est $G$.` : ` On le vérifie : les éléments $g$ de $G$ tels que $${x}g = ${x}$ modulo $${n}$ sont $${l.filter((g) => g * x % n === x).sort((p, q) => p - q).join(', ')}$.`}`
});
};
const ACTIONS_VRAI = [
propo(r`Sur $X = G$ : $\; g \cdot x = gx$.`, true, r`C'est l'action par translation : $g(hx) = (gh)x$.`),
propo(r`Sur $X = G$ : $\; g \cdot x = xg^{-1}$.`, true, r`$g \cdot (h \cdot x) = xh^{-1}g^{-1} = x(gh)^{-1}$.`),
propo(r`Sur $X = G$ : $\; g \cdot x = gxg^{-1}$.`, true, r`C'est l'action par conjugaison : $g(hxh^{-1})g^{-1} = (gh)x(gh)^{-1}$.`),
propo(r`Sur $X = G$ : $\; g \cdot x = x$.`, true, r`C'est l'action triviale : les deux axiomes sont évidents.`),
propo(r`Sur l'ensemble $X$ des fonctions $f : G \to \mathbb{R}$ : $\; (g \cdot f)(x) = f(xg)$.`, true, r`$(g \cdot (h \cdot f))(x) = (h \cdot f)(xg) = f(xgh) = ((gh) \cdot f)(x)$.`),
propo(r`Sur l'ensemble $X$ des fonctions $f : G \to \mathbb{R}$ : $\; (g \cdot f)(x) = f(g^{-1}x)$.`, true, r`$(g \cdot (h \cdot f))(x) = (h \cdot f)(g^{-1}x) = f(h^{-1}g^{-1}x) = f((gh)^{-1}x)$.`)
], ACTIONS_FAUX = [
propo(r`Sur $X = G$ : $\; g \cdot x = xg$.`, false, r`$g \cdot (h \cdot x) = xhg$, alors que $(gh) \cdot x = xgh$ : l'ordre est renversé, et $G$ n'est pas abélien.`),
propo(r`Sur $X = G$ : $\; g \cdot x = g^{-1}xg$.`, false, r`$g \cdot (h \cdot x) = (hg)^{-1}x(hg)$ : on obtient l'action de $hg$ au lieu de celle de $gh$. Avec $g = (1\,2)$, $h = (1\,3)$ et $x = (1\,2)$, les résultats sont différents.`),
propo(r`Sur $X = G$ : $\; g \cdot x = g^{-1}x$.`, false, r`$g \cdot (h \cdot x) = g^{-1}h^{-1}x = (hg)^{-1}x$, qui n'est pas $(gh)^{-1}x$ en général.`),
propo(r`Sur $X = G$ : $\; g \cdot x = gxg$.`, false, r`$g \cdot (h \cdot x) = ghxhg$, alors que $(gh) \cdot x = ghxgh$.`),
propo(r`Sur $X = G$ : $\; g \cdot x = g^2x$.`, false, r`$g \cdot (h \cdot x) = g^2h^2x$, alors que $(gh) \cdot x = (gh)^2x$ : ces éléments sont différents pour $g = (1\,2)$ et $h = (1\,3)$.`),
propo(r`Sur l'ensemble $X$ des fonctions $f : G \to \mathbb{R}$ : $\; (g \cdot f)(x) = f(gx)$.`, false, r`$(g \cdot (h \cdot f))(x) = (h \cdot f)(gx) = f(hgx)$, alors qu'il faudrait $f(ghx)$.`)
];
const reconnaitreActions = () => juger({
titre: 'Reconnaître une action de groupe', competence: 'Vérifier les axiomes d\'une action',
sujet: r`Soit $G = \mathfrak{S}_3$. Les propositions justes sont celles qui définissent une **action** de $G$ sur l'ensemble $X$.`, vrai: ACTIONS_VRAI, faux: ACTIONS_FAUX,
indice: r`L'axiome $e \cdot x = x$ est presque toujours vérifié : c'est l'autre axiome qu'il faut tester.`, indice2: r`Calcule séparément $g \cdot (h \cdot x)$ et $(gh) \cdot x$, puis compare l'ordre dans lequel $g$ et $h$ apparaissent.`
});
const orbitesFixes = () => {
const m = pick([4, 6, 8, 9, 10]), D = diviseurs(m); let a, n, N;
do { a = D.map((d) => (d === 1 ? rnd(0, 4) : rnd(0, 2))); n = D.reduce((t, d, i) => t + d * a[i], 0); N = a.reduce((t, x) => t + x, 0); } while (a.filter((x) => x).length < 2 || n > 30 || n < 6);
const fix = suite(0, m - 1).map((k) => D.reduce((t, d, i) => t + (k % d === 0 ? d * a[i] : 0), 0)), S = fix.reduce((t, x) => t + x, 0);
return exo({
title: 'Compter les orbites à partir des points fixes', skill: 'Appliquer la formule de Burnside',
statement: r`Un groupe cyclique $G = \{e, \sigma, \dots, \sigma^{${m - 1}}\}$ d'ordre $${m}$ agit sur un ensemble $X$ à $${n}$ éléments. Voici le nombre de points de $X$ fixés par chaque élément du groupe.

| $k$ | ${suite(0, m - 1).map((k) => `$${k}$`).join(' | ')} |
|${'---|'.repeat(m + 1)}
| points fixes de $\sigma^k$ | ${fix.map((x) => `$${x}$`).join(' | ')} |

**Combien y a-t-il d'orbites ?**`,
answer: String(N), placeholder: 'Un entier',
hint1: r`La ligne du tableau donne $|\text{Fix}(g)|$ pour chacun des $${m}$ éléments du groupe.`, hint2: r`Formule de Burnside : $N = \dfrac{1}{|G|} \displaystyle\sum_{g \in G} |\text{Fix}(g)|$.`,
solution: r`Par la formule de Burnside, le nombre d'orbites est la moyenne du nombre de points fixes${fix.includes(0) ? ' (on n\'écrit pas les termes nuls)' : ''} :

$N = \dfrac{1}{${m}}(${fix.filter((x) => x).join(' + ')}) = \dfrac{${S}}{${m}} = ${N}$.

**Contrôle.** Le résultat est bien un entier. Diviser $|X|$ par $|G|$ donnerait $\dfrac{${n}}{${m}}$, ce qui n'a de sens que si toutes les orbites ont $${m}$ éléments.`
});
};
const TYPES = [[4, [2, 1, 1]], [4, [2, 2]], [4, [3, 1]], [5, [2, 2, 1]], [5, [3, 2]], [5, [3, 1, 1]], [5, [2, 1, 1, 1]], [5, [4, 1]], [6, [2, 2, 1, 1]], [6, [2, 2, 2]], [6, [3, 3]], [6, [4, 2]], [6, [3, 2, 1]], [6, [4, 1, 1]], [6, [3, 1, 1, 1]], [6, [5, 1]]];
const classeCentralisateur = () => {
const [n, t] = pick(TYPES), l = melange(suite(1, n)); let i = 0;
const c = t.filter((k) => k > 1).map((k) => { const x = l.slice(i, i + k); i += k; const j = x.indexOf(Math.min(...x)); return x.slice(j).concat(x.slice(0, j)); });
const mult = [...new Set(t)].map((k) => [k, t.filter((x) => x === k).length]), z = mult.reduce((p, [k, m]) => p * k ** m * fact(m), 1);
return exo({
title: 'Classe de conjugaison et centralisateur d\'une permutation', skill: 'Compter une classe de conjugaison',
statement: r`Dans $\mathfrak{S}_{${n}}$, soit $\sigma = ${cyc(c)}$.

**Donner le cardinal $c$ de la classe de conjugaison de $\sigma$, puis l'ordre $z$ de son centralisateur** (le sous-groupe des permutations qui commutent avec $\sigma$).

*Écrire le couple $(c ; z)$.*`,
answer: rep([fact(n) / z, z]), placeholder: '(c ; z)',
hint1: r`La classe de $\sigma$ est formée de toutes les permutations qui ont les mêmes longueurs de cycles. L'une des deux réponses donne l'autre par la relation orbite-stabilisateur.`, hint2: r`Le centralisateur est d'ordre $\displaystyle\prod_k k^{m_k}\,m_k!$, où $m_k$ est le nombre de cycles de longueur $k$ (les points fixes comptent pour $k = 1$).`,
solution: r`$\mathfrak{S}_{${n}}$ agit sur lui-même par conjugaison. L'orbite de $\sigma$ est sa classe, et son stabilisateur est le centralisateur : $c \times z = ${n}! = ${fact(n)}$.

**Longueurs des cycles** (points fixes compris) : $${t.join(', ')}$.

**Centralisateur.** $\tau\sigma\tau^{-1} = \sigma$ signifie que $\tau$ transforme chaque cycle de $\sigma$ en un cycle de $\sigma$ de même longueur. On compte les choix : ${mult.map(([k, m]) => (k === 1 ? `$${m}! = ${fact(m)}$ pour ${m > 1 ? `les $${m}$ points fixes` : 'le point fixe'}` : `$${k}${m > 1 ? `^{${m}}` : ''}${m > 1 ? ` \\times ${m}! = ${k ** m * fact(m)}` : ''}$ pour ${m > 1 ? `les $${m}$ cycles` : 'le cycle'} de longueur $${k}$`)).join(', ')}. Donc $z = ${z}$.

**Classe.** $c = \dfrac{${fact(n)}}{${z}} = ${fact(n) / z}$.`
});
};
const bande = () => {
const n = rnd(3, 7), k = n > 5 ? rnd(2, 3) : rnd(2, 5), h = Math.ceil(n / 2), N = (k ** n + k ** h) / 2, u = 40;
const fig = svg(n * u + 20, u + 34, `Bande de ${n} cases carrées alignées, numérotées de 1 à ${n} ; le milieu de la bande est marqué par un trait vertical`,
suite(0, n - 1).map((i) => `<rect x="${10 + i * u}" y="17" width="${u}" height="${u}" fill="none" stroke="${INK}" stroke-width="2"/>` + T(10 + (i + 0.5) * u, 17 + u / 2 + 5, String(i + 1), { w: 500, c: SOFT })).join('') + L(10 + n * u / 2, 4, 10 + n * u / 2, u + 30, { c: RED, d: '5 4' }));
return exo({
title: 'Colorier une bande à demi-tour près', skill: 'Compter des configurations à symétrie près',
statement: r`Chaque case de cette bande reçoit une couleur parmi $${k}$. Deux bandes que l'on échange par un demi-tour sont considérées comme identiques.${fig}**Combien y a-t-il de bandes différentes ?**

*On n'est pas obligé d'utiliser toutes les couleurs.*`,
answer: String(N), placeholder: 'Un entier',
hint1: 'Le groupe qui agit n\'a que deux éléments : l\'identité et le demi-tour. Combien de coloriages chacun laisse-t-il inchangés ?', hint2: r`Un coloriage est inchangé par le demi-tour si les cases symétriques ont la même couleur : on ne choisit librement que $${h}$ couleurs.`,
solution: r`Le groupe est $G = \{\text{id}, d\}$, où $d$ est le demi-tour.

**Points fixes de l'identité.** Tous les coloriages : $${k}^{${n}} = ${k ** n}$.

**Points fixes de $d$.** La case $i$ doit avoir la même couleur que la case $${n + 1} - i$.${n % 2 ? ` La case du milieu est sa propre symétrique.` : ''} On choisit donc $${h}$ couleurs : $${k}^{${h}} = ${k ** h}$ coloriages.

**Formule de Burnside.** $N = \dfrac{${k ** n} + ${k ** h}}{2} = ${N}$.

Diviser $${k ** n}$ par $2$ serait faux : un coloriage symétrique est seul dans son orbite.`
});
};
const calculDiedral = () => {
const n = rnd(5, 12), deux = Math.random() < 0.5, a = rnd(1, n - 1), b = rnd(2, n - 1), c = rnd(1, n - 1);
const ra = (k) => (k === 1 ? 'r' : `r^{${k}}`), e = deux ? mod(a - b + c, n) : mod(a - b, n), brut = deux ? `${a} - ${b} + ${c}` : `${a} - ${b}`;
return exo({
title: 'Calculer dans le groupe diédral', skill: 'Utiliser la relation srs⁻¹ = r⁻¹',
statement: r`Dans le groupe diédral $D_{${n}}$, $r$ est la rotation d'angle $\dfrac{2\pi}{${n}}$ et $s$ une réflexion.

**Le produit $g = ${ra(a)}\,s\,${ra(b)}\,s${deux ? `\\,${ra(c)}` : ''}$ est une rotation $r^k$. Donner l'entier $k$ compris entre $0$ et $${n - 1}$.**`,
answer: String(e), placeholder: `Un entier entre 0 et ${n - 1}`,
hint1: r`Commence par simplifier $s\,${ra(b)}\,s$.`, hint2: r`$s^2 = \text{Id}$ et $srs = r^{-1}$, donc $sr^bs = r^{-b}$. On termine modulo $${n}$, car $r^{${n}} = \text{Id}$.`,
solution: r`Comme $s^2 = \text{Id}$, $s\,r^{${b}}\,s = (srs)^{${b}} = (r^{-1})^{${b}} = r^{-${b}}$.

Donc $g = ${ra(a)}\,r^{-${b}}${deux ? `\\,${ra(c)}` : ''} = r^{${brut}} = r^{${deux ? a - b + c : a - b}}$.

L'exposant se lit modulo $${n}$, car $r^{${n}} = \text{Id}$ : $k = ${e}$.

**Contrôle.** Le produit contient deux réflexions : il conserve l'orientation, c'est bien une rotation.`
});
};
const PLATON = [['tétraèdre', 4, 3, 4, 6, 3, 'triangulaires'], ['cube', 6, 4, 8, 12, 3, 'carrées'], ['octaèdre', 8, 3, 6, 12, 4, 'triangulaires'], ['dodécaèdre', 12, 5, 20, 30, 3, 'pentagonales'], ['icosaèdre', 20, 3, 12, 30, 5, 'triangulaires']];
const rotationsSolide = () => {
const [nom, F, c, S, A, , adj] = pick(PLATON), [quoi, nb] = pick([['d\'un sommet', S], ['d\'une arête (conservée globalement)', A]]), g = F * c;
return exo({
title: 'Compter les rotations d\'un solide régulier', skill: 'Appliquer la relation orbite-stabilisateur deux fois',
statement: r`Un ${nom}${nom === 'cube' ? '' : ' régulier'} a $${F}$ faces ${adj}, $${S}$ sommets et $${A}$ arêtes. Le groupe $G$ des rotations de l'espace qui le conservent agit transitivement sur ses faces, sur ses sommets et sur ses arêtes.

**Donner l'ordre de $G$, puis l'ordre $t$ du stabilisateur ${quoi}.**

*Écrire le couple $(|G| ; t)$.*`,
answer: rep([g, g / nb]), placeholder: '(|G| ; t)',
hint1: r`Commence par les faces : quelles rotations conservent une face donnée ?`, hint2: r`Le stabilisateur d'une face est formé des $${c}$ rotations autour de l'axe qui passe par son centre. Utilise ensuite $|G| = |\mathcal{O}_x| \times |G_x|$ avec les faces, puis avec ${quoi.startsWith('d\'un s') ? 'les sommets' : 'les arêtes'}.`,
solution: r`**Action sur les faces.** L'orbite d'une face a $${F}$ éléments, car l'action est transitive. Une rotation qui conserve une face tourne autour de l'axe passant par son centre : il y en a $${c}$, identité comprise. Donc $|G| = ${F} \times ${c} = ${g}$.

**Action sur les ${nb === S ? 'sommets' : 'arêtes'}.** L'orbite a $${nb}$ éléments, donc $t = \dfrac{${g}}{${nb}} = ${g / nb}$.

**Contrôle.** ${nb === S ? r`Autour d'un sommet se rejoignent $${g / nb}$ faces : on retrouve les $${g / nb}$ rotations d'axe passant par ce sommet.` : r`Ce stabilisateur est formé de l'identité et du demi-tour dont l'axe passe par le milieu de l'arête.`}`
});
};
const classesDiedral = () => {
const n = rnd(5, 24), pair = n % 2 === 0, N = pair ? n / 2 + 3 : (n + 3) / 2;
return exo({
title: 'Classes de conjugaison du groupe diédral', skill: 'Étudier la conjugaison dans un groupe concret',
statement: r`**Combien le groupe diédral $D_{${n}}$, formé des $${2 * n}$ isométries d'un polygone régulier à $${n}$ côtés, a-t-il de classes de conjugaison ?**`,
answer: String(N), placeholder: 'Un entier',
hint1: r`Traite séparément les rotations $r^k$ et les réflexions $r^ks$. Conjugue chacune par $r$, puis par $s$.`, hint2: r`$s\,r^k\,s^{-1} = r^{-k}$ et $r\,(r^ks)\,r^{-1} = r^{k+2}s$. La parité de $${n}$ compte.`,
solution: r`**Rotations.** $r^k$ commute avec $r$, et $s\,r^k\,s^{-1} = r^{-k}$. La classe de $r^k$ est donc $\{r^k, r^{-k}\}$. ${pair ? r`Elle est réduite à un élément pour $k = 0$ et pour $k = ${n / 2}$. Les $${n - 2}$ autres rotations se groupent par deux : cela fait $2 + ${(n - 2) / 2} = ${(n + 2) / 2}$ classes.` : r`Elle est réduite à un élément pour $k = 0$ seulement, car $${n}$ est impair. Les $${n - 1}$ autres rotations se groupent par deux : cela fait $1 + ${(n - 1) / 2} = ${(n + 1) / 2}$ classes.`}

**Réflexions.** $r\,(r^ks)\,r^{-1} = r^{k+2}s$ : la conjugaison ajoute $2$ à l'exposant, modulo $${n}$. ${pair ? r`Comme $${n}$ est pair, la parité de $k$ est conservée : il y a $2$ classes. Ce sont les réflexions d'axe passant par deux sommets, et celles d'axe passant par deux milieux de côtés.` : r`Comme $${n}$ est impair, on atteint ainsi tous les exposants : il y a une seule classe.`}

**Total.** $${pair ? (n + 2) / 2 : (n + 1) / 2} + ${pair ? 2 : 1} = ${N}$.`
});
};
const facteurs = (n) => { const out = []; for (let p = 2; n > 1; p++) { let a = 0; while (n % p === 0) { n /= p; a++; } if (a) out.push([p, a]); } return out; };
const nSylow = (N, p) => { let m = N; while (m % p === 0) m /= p; return diviseurs(m).filter((k) => k % p === 1); };
const sylowDistingue = () => {
const tous = []; [15, 20, 21, 28, 30, 33, 35, 36, 39, 40, 42, 44, 45, 48, 52, 54, 55, 56, 57, 60, 63, 66, 70, 75, 76, 78, 80, 84, 88, 90, 99, 100].forEach((N) => facteurs(N).forEach(([p, a]) => tous.push([N, p, a, nSylow(N, p)])));
const pr = ([N, p, a, l]) => { const q = p ** a; return propo(r`$|G| = ${N}$ et $p = ${p}$.`, l.length === 1, r`$${N} = ${a > 1 ? `${p}^{${a}}` : p} \times ${N / q}$. ${l.length === 1 ? 'Le seul diviseur' : 'Les diviseurs'} de $${N / q}$ congru${s_(l.length)} à $1$ modulo $${p}$ ${l.length === 1 ? 'est' : 'sont'} $${l.join(', ')}$${l.length === 1 ? ` : $n_{${p}} = 1$` : r` : on ne peut pas conclure que $n_{${p}} = 1$ avec ces deux seules conditions`}.`); };
return juger({
titre: 'Quand Sylow impose un sous-groupe distingué', competence: 'Exploiter les deux conditions sur le nombre de p-Sylow',
sujet: r`$G$ est un groupe quelconque d'ordre donné. Les propositions justes sont celles où les deux conditions du théorème de Sylow sur $n_p$ suffisent à montrer que $G$ a un **unique $p$-Sylow**.`,
vrai: melange(tous.filter((x) => x[3].length === 1)).slice(0, 4).map(pr), faux: melange(tous.filter((x) => x[3].length > 1)).slice(0, 4).map(pr),
indice: r`Écris $|G| = p^\alpha m$ avec $m$ non divisible par $p$, puis dresse la liste des diviseurs de $m$.`, indice2: r`$n_p$ divise $m$ et $n_p \equiv 1 \pmod p$. Le seul candidat est-il $1$ ?`
});
};
const sylowSym = () => {
const [n, p] = pick([[4, 3], [5, 3], [5, 5], [6, 5], [7, 5], [8, 5], [7, 7], [8, 7], [9, 7]]), c = binom(n, p) * fact(p - 1), N = c / (p - 1);
return exo({
title: 'Nombre de p-Sylow d\'un groupe symétrique', skill: 'Compter des sous-groupes de Sylow à partir des éléments',
statement: r`**Combien $\mathfrak{S}_{${n}}$ possède-t-il de $${p}$-sous-groupes de Sylow ?**

*On rappelle que $${n}! = ${fact(n)}$.*`,
answer: String(N), placeholder: 'Un entier',
hint1: r`Quelle est la plus grande puissance de $${p}$ qui divise $${n}!$ ? Quels sont alors les éléments d'un $${p}$-Sylow ?`, hint2: r`Un $${p}$-Sylow est ici engendré par un cycle de longueur $${p}$. Compte ces cycles, puis divise par le nombre de générateurs de chaque sous-groupe.`,
solution: r`**Ordre d'un $${p}$-Sylow.** Entre $1$ et $${n}$, seul $${p}$ est un multiple de $${p}$ : $${n}!$ est divisible par $${p}$, mais pas par $${p}^2$. Un $${p}$-Sylow est donc d'ordre $${p}$, cyclique.

**Éléments d'ordre $${p}$.** Ce sont les cycles de longueur $${p}$ (deux cycles disjoints demanderaient $${2 * p}$ nombres). On choisit le support, puis l'ordre circulaire : $\dbinom{${n}}{${p}} \times ${p - 1}! = ${binom(n, p)} \times ${fact(p - 1)} = ${c}$.

**Regrouper.** Chaque sous-groupe contient $${p - 1}$ de ces cycles, et deux sous-groupes distincts d'ordre premier n'ont que l'identité en commun. Donc $n_{${p}} = \dfrac{${c}}{${p - 1}} = ${N}$.

**Contrôle.** $${N} = ${p} \times ${(N - 1) / p} + 1$ : on a bien $n_{${p}} \equiv 1 \pmod{${p}}$.`
});
};
const GRP2_VRAI = [
propo(r`Si $G$ est d'ordre $49$ et agit sur un ensemble à $10$ éléments, l'action a au moins un point fixe.`, true, r`Les orbites ont $1$, $7$ ou $49$ éléments. $10$ n'est pas un multiple de $7$ : il y a une orbite à un élément.`),
propo(r`Si $x$ et $y$ sont dans la même orbite, leurs stabilisateurs ont le même ordre.`, true, r`Si $y = g \cdot x$, alors $G_y = g\,G_x\,g^{-1}$.`),
propo(r`Tout groupe d'ordre $p^2$, avec $p$ premier, est abélien.`, true, r`Son centre n'est pas réduit à $e$. S'il était d'ordre $p$, $G/Z(G)$ serait cyclique et $G$ serait abélien : contradiction.`),
propo(r`Un $p$-Sylow de $G$ est distingué si et seulement s'il est le seul $p$-Sylow.`, true, r`Les $p$-Sylow sont les conjugués de l'un d'eux.`),
propo(r`Dans $\mathfrak{S}_n$, deux permutations sont conjuguées si et seulement si elles ont les mêmes longueurs de cycles.`, true, r`$\tau\,(a_1 \cdots a_k)\,\tau^{-1} = (\tau(a_1) \cdots \tau(a_k))$ : on peut toujours choisir $\tau$ qui fait correspondre les cycles.`),
propo(r`Si $p$ est premier et divise $|G|$, alors $G$ a un élément d'ordre $p$.`, true, r`C'est le théorème de Cauchy, qui se déduit de l'existence d'un $p$-Sylow.`)
], GRP2_FAUX = [
propo(r`Un groupe d'ordre $15$ peut agir transitivement sur un ensemble à $6$ éléments.`, false, r`Il n'y aurait qu'une orbite, de cardinal $6$. Or $6$ ne divise pas $15$.`),
propo(r`Deux points d'une même orbite ont toujours le même stabilisateur.`, false, r`Ils sont conjugués, mais pas égaux en général : dans $\mathfrak{S}_3$, le stabilisateur de $1$ est $\langle (2\,3) \rangle$ et celui de $2$ est $\langle (1\,3) \rangle$.`),
propo(r`Si $G$ et $X$ sont finis, le nombre d'orbites est $\dfrac{|X|}{|G|}$.`, false, r`C'est vrai seulement si tous les stabilisateurs sont réduits à $e$. En général, il faut la formule de Burnside.`),
propo(r`Un groupe d'ordre $24$ a un unique sous-groupe d'ordre $8$.`, false, r`$\mathfrak{S}_4$ en a trois, tous isomorphes à $D_4$.`),
propo(r`Un groupe d'ordre $p^3$, avec $p$ premier, est toujours abélien.`, false, r`$D_4$, d'ordre $8 = 2^3$, ne l'est pas.`),
propo(r`Deux permutations de $\mathfrak{A}_n$ qui ont les mêmes longueurs de cycles sont toujours conjuguées dans $\mathfrak{A}_n$.`, false, r`Dans $\mathfrak{A}_3$, qui est abélien, $(1\,2\,3)$ et $(1\,3\,2)$ ne sont pas conjuguées.`)
];
const jugerGrp2 = () => juger({
titre: 'Actions et Sylow : juger des affirmations', competence: 'Vérifier les hypothèses d\'un théorème sur les actions', sujet: r`$G$ désigne un groupe fini.`, vrai: GRP2_VRAI, faux: GRP2_FAUX,
indice: r`Teste chaque affirmation sur $\mathfrak{S}_3$, sur $\mathfrak{S}_4$ ou sur $D_4$.`, indice2: r`Le cardinal d'une orbite divise $|G|$, et $|G| = |\mathcal{O}_x| \times |G_x|$ : ces deux faits tranchent plusieurs cas.`
});
const ordreGrp2A = () => pick([
() => preuve('théorème de Cayley', r`Soit $G$ un groupe d'ordre $n$. On veut démontrer que $G$ est isomorphe à un sous-groupe de $\mathfrak{S}_n$.`, [
r`Pour $g \in G$, on note $\rho_g : x \mapsto gx$. C'est une bijection de $G$, de réciproque $\rho_{g^{-1}}$.`,
r`L'application $\rho : g \mapsto \rho_g$ est donc à valeurs dans le groupe $\mathfrak{S}(G)$ des bijections de $G$. C'est un morphisme, car $\rho_g \circ \rho_h = \rho_{gh}$.`,
r`On cherche le noyau de ce morphisme : si $\rho_g = \text{id}$, alors $\rho_g(e) = e$, c'est-à-dire $g = e$.`,
r`Le noyau est donc réduit à $e$ : $\rho$ est injectif, et $G$ est isomorphe à $\text{Im}(\rho)$.`,
r`Enfin, en numérotant les $n$ éléments de $G$, on identifie $\mathfrak{S}(G)$ à $\mathfrak{S}_n$ : cette image devient un sous-groupe de $\mathfrak{S}_n$.`
], r`Une action est un morphisme vers un groupe de permutations. Ici, l'action par translation est fidèle.`),
() => preuve('relation orbite-stabilisateur', r`Un groupe fini $G$ agit sur $X$, et $x \in X$. On veut démontrer que $|G| = |\mathcal{O}_x| \times |G_x|$.`, [
r`Soient $g, h \in G$. L'égalité $g \cdot x = h \cdot x$ équivaut à $(h^{-1}g) \cdot x = x$.`,
r`Cette condition signifie $h^{-1}g \in G_x$, c'est-à-dire $gG_x = hG_x$.`,
r`Par cette équivalence, $gG_x \mapsto g \cdot x$ est bien définie et injective, de $G/G_x$ dans $\mathcal{O}_x$.`,
r`Cette application est aussi surjective, par définition de l'orbite : c'est une bijection.`,
r`Donc $|\mathcal{O}_x| = [G : G_x]$, et le théorème de Lagrange donne le résultat.`
], r`« Bien définie » et « injective » sont les deux sens d'une même équivalence : on les démontre en une fois.`),
() => preuve('stabilisateurs de deux points d\'une même orbite', r`Un groupe $G$ agit sur $X$. Soient $x \in X$, $g \in G$ et $y = g \cdot x$. On veut démontrer que $G_y = g\,G_x\,g^{-1}$.`, [
r`Soit $h \in G$. Par définition, $h \in G_y$ signifie $h \cdot (g \cdot x) = g \cdot x$.`,
r`On fait agir $g^{-1}$ sur les deux membres de cette égalité : elle équivaut à $(g^{-1}hg) \cdot x = x$.`,
r`Cette nouvelle égalité signifie que $k = g^{-1}hg$ est dans $G_x$.`,
r`Or $h = gkg^{-1}$. Donc $h \in G_y$ équivaut à $h \in g\,G_x\,g^{-1}$.`
], r`Les stabilisateurs d'une même orbite sont conjugués : ils ont le même ordre, sans être égaux en général.`)
])();
const ordreGrp2B = () => pick([
() => preuve('le centre d\'un p-groupe n\'est pas réduit au neutre', r`Soit $G$ un groupe d'ordre $p^\alpha$, avec $p$ premier et $\alpha \ge 1$. On veut démontrer que $Z(G) \neq \{e\}$.`, [
r`On fait agir $G$ sur lui-même par conjugaison : $g \cdot x = gxg^{-1}$. Les orbites sont les classes de conjugaison.`,
r`L'orbite de $x$ est réduite à $\{x\}$ si et seulement si $gx = xg$ pour tout $g$, c'est-à-dire si $x \in Z(G)$.`,
r`Les autres orbites ont un cardinal strictement supérieur à $1$ qui divise $p^\alpha$ : ce cardinal est un multiple de $p$.`,
r`On additionne les cardinaux de toutes ces orbites : $p^\alpha = |Z(G)| + (\text{un multiple de } p)$.`,
r`D'après cette égalité, $p$ divise $|Z(G)|$. Comme $e \in Z(G)$, ce cardinal n'est pas nul : il vaut au moins $p$.`
], r`C'est l'équation aux classes, lue modulo $p$.`),
() => preuve('formule de Burnside', r`Un groupe fini $G$ agit sur un ensemble fini $X$. On veut démontrer que le nombre d'orbites est $\dfrac{1}{|G|} \displaystyle\sum_{g \in G} |\text{Fix}(g)|$.`, [
r`On compte les couples $(g ; x)$ de $G \times X$ tels que $g \cdot x = x$. En les classant selon $g$, on en trouve $\displaystyle\sum_{g} |\text{Fix}(g)|$.`,
r`On compte ces mêmes couples en les classant selon $x$ : on en trouve $\displaystyle\sum_{x} |G_x|$. Les deux sommes sont donc égales.`,
r`Dans cette seconde somme, on remplace $|G_x|$ par $\dfrac{|G|}{|\mathcal{O}_x|}$ : elle vaut $|G| \displaystyle\sum_{x} \dfrac{1}{|\mathcal{O}_x|}$.`,
r`On regroupe les termes de cette dernière somme par orbite : une orbite $\mathcal{O}$ apporte $|\mathcal{O}| \times \dfrac{1}{|\mathcal{O}|} = 1$.`,
r`Il reste $|G|$ fois le nombre d'orbites. On divise par $|G|$.`
], r`Compter de deux façons le même ensemble de couples : c'est l'idée de la preuve.`),
() => preuve('tout groupe d\'ordre p² est abélien', r`Soit $G$ un groupe d'ordre $p^2$, avec $p$ premier, et $Z$ son centre. On veut démontrer que $G$ est abélien.`, [
r`$G$ est un $p$-groupe, donc $Z \neq \{e\}$.`,
r`D'après le théorème de Lagrange, $|Z|$ divise $p^2$. Comme $|Z| \neq 1$, il ne reste que $|Z| = p$ ou $|Z| = p^2$.`,
r`On suppose que le premier de ces deux cas se produit : alors $G/Z$ est d'ordre $p$, donc cyclique.`,
r`Un groupe dont le quotient par le centre est cyclique est abélien. On aurait alors $Z = G$, d'ordre $p^2$ : ce cas est donc impossible.`,
r`Il ne reste que l'autre cas, $|Z| = p^2$ : $Z = G$, et $G$ est abélien.`
], r`Le résultat s'arrête à $p^2$ : $D_4$ est d'ordre $2^3$ et n'est pas abélien.`),
() => preuve('tout groupe d\'ordre 15 est cyclique', r`Soit $G$ un groupe d'ordre $15$. On veut démontrer que $G$ est cyclique.`, [
r`Les théorèmes de Sylow donnent $n_3 \mid 5$ avec $n_3 \equiv 1 \pmod 3$, et $n_5 \mid 3$ avec $n_5 \equiv 1 \pmod 5$. Donc $n_3 = n_5 = 1$.`,
r`Le $3$-Sylow $P$ et le $5$-Sylow $Q$ sont donc distingués. De plus, $P \cap Q = \{e\}$, car son ordre divise $3$ et $5$.`,
r`Soient $x \in P$ et $y \in Q$. Comme ces deux sous-groupes sont distingués, $xyx^{-1}y^{-1}$ est à la fois dans $P$ et dans $Q$.`,
r`Ce commutateur est donc égal à $e$ : $xy = yx$.`,
r`On choisit $x$ d'ordre $3$ et $y$ d'ordre $5$. Comme ils commutent et que $3 \wedge 5 = 1$, $xy$ est d'ordre $15$ : il engendre $G$.`
], r`La même preuve vaut pour l'ordre $pq$, avec $p < q$ premiers et $q \not\equiv 1 \pmod p$.`)
])();
const GRP2_ERREURS = [
{ intro: r`Un étudiant compte les coloriages des $4$ sommets d'un carré avec $2$ couleurs, à rotation près.`,
l: [r`Il y a $2^4 = 16$ coloriages en tout.`, r`Le groupe des rotations du carré a $4$ éléments.`, r`Chaque orbite contient donc $4$ coloriages.`, r`Le nombre d'orbites est $\dfrac{16}{4} = 4$.`],
f: 3, p: r`Le cardinal d'une orbite divise $4$, mais il peut être plus petit : le coloriage d'une seule couleur est seul dans son orbite.`, c: r`Par la formule de Burnside, l'identité fixe $16$ coloriages, le demi-tour $4$ et chacun des quarts de tour $2$. Le nombre d'orbites est $\dfrac{16 + 4 + 2 + 2}{4} = 6$.`,
i: r`Pense au coloriage dont tous les sommets ont la même couleur.`, i2: r`Quand peut-on dire que toutes les orbites ont autant d'éléments que le groupe ?` },
{ intro: r`Soit $G$ un groupe d'ordre $12$ qui possède trois $2$-Sylow. Un étudiant compte leurs éléments.`,
l: [r`$12 = 2^2 \times 3$, donc chaque $2$-Sylow a $4$ éléments.`, r`Chaque $2$-Sylow contient $3$ éléments différents de $e$.`, r`Deux $2$-Sylow distincts n'ont que $e$ en commun.`, r`Leur réunion a donc $1 + 3 \times 3 = 10$ éléments.`],
f: 3, p: r`Cet argument vaut pour des sous-groupes d'ordre premier. Ici, l'intersection peut être d'ordre $2$.`, c: r`Dans $D_6$, d'ordre $12$, les trois $2$-Sylow contiennent tous le demi-tour $r^3$. Leur réunion a $1 + 1 + 3 \times 2 = 8$ éléments.`,
i: r`Quel est l'ordre possible de l'intersection de deux sous-groupes d'ordre $4$ ?`, i2: r`Le raisonnement « ordre premier, donc intersection réduite à $e$ » s'applique-t-il à l'ordre $4$ ?` },
{ intro: r`Un étudiant veut décrire tous les groupes $G$ d'ordre $21$.`,
l: [r`$n_7$ divise $3$ et $n_7 \equiv 1 \pmod 7$, donc $n_7 = 1$.`, r`$n_3$ divise $7$ et $n_3 \equiv 1 \pmod 3$. Comme $7$ est premier, $n_3 = 1$.`, r`Les deux Sylow sont donc distingués, et leur intersection est $\{e\}$.`, r`Donc $G \simeq \mathbb{Z}/3\mathbb{Z} \times \mathbb{Z}/7\mathbb{Z} \simeq \mathbb{Z}/21\mathbb{Z}$.`],
f: 2, p: r`Les diviseurs de $7$ sont $1$ et $7$, et $7 = 3 \times 2 + 1$ est congru à $1$ modulo $3$. On a donc $n_3 = 1$ ou $n_3 = 7$.`, c: r`Il existe un groupe d'ordre $21$ avec $n_3 = 7$ : celui des applications $x \mapsto cx + b$ de $\mathbb{Z}/7\mathbb{Z}$, avec $c \in \{1, 2, 4\}$. Il n'est pas abélien.`,
i: r`Vérifie les deux conditions de Sylow pour chaque diviseur.`, i2: r`$7$ est-il congru à $1$ modulo $3$ ?` },
{ intro: r`Un étudiant étudie l'action de $\mathfrak{S}_4$ sur $\{1, 2, 3, 4\}$. On note $G_k$ le stabilisateur de $k$.`,
l: [r`L'action est transitive : l'orbite de $1$ a $4$ éléments.`, r`Donc $|G_1| = \dfrac{24}{4} = 6$.`, r`Les stabilisateurs $G_1$, $G_2$, $G_3$ et $G_4$ sont conjugués.`, r`Ils sont donc égaux : une permutation qui fixe $1$ fixe aussi $2$, $3$ et $4$.`],
f: 4, p: r`Des sous-groupes conjugués ont le même ordre. Mais tous les conjugués d'un sous-groupe ne sont égaux que si ce sous-groupe est distingué.`, c: r`$G_1$ est formé des permutations de $\{2, 3, 4\}$. Par exemple, $(2\,3)$ est dans $G_1$, mais pas dans $G_2$.`,
i: r`Teste la conclusion sur la transposition $(2\,3)$.`, i2: r`Que veut dire « conjugués » ? À quelle condition un sous-groupe est-il égal à tous ses conjugués ?` }
];
const erreurGrp2 = () => erreur('actions de groupes et Sylow', 'Repérer l\'argument faux dans un dénombrement', pick(GRP2_ERREURS));
const colliers = () => {
const n = rnd(6, 10), k = rnd(2, Math.floor(n / 2)), D = diviseurs(pgcd(n, k)), rot = D.map((d) => [d, phi(d), binom(n / d, k / d)]), R = rot.reduce((t, x) => t + x[1] * x[2], 0);
const pair = n % 2 === 0, m = n / 2;
const som = pair ? (k % 2 ? 2 * binom(m - 1, (k - 1) / 2) : binom(m, k / 2)) : binom((n - 1) / 2, Math.floor(k / 2)), mil = k % 2 ? 0 : binom(m, k / 2);
const S = pair ? m * (som + mil) : n * som, N = (R + S) / (2 * n);
return exo({
title: 'Colliers de perles de deux couleurs', skill: 'Compter les orbites sous l\'action du groupe diédral',
statement: r`Un collier circulaire porte $${n}$ perles régulièrement espacées : $${k}$ rouges et $${n - k}$ bleues. Deux colliers sont identiques si l'on passe de l'un à l'autre par une rotation ou par un retournement.

**Combien de colliers différents peut-on fabriquer ?**`,
answer: String(N), placeholder: 'Un entier',
hint1: r`Le groupe est $D_{${n}}$, d'ordre $${2 * n}$, et l'ensemble $X$ a $\dbinom{${n}}{${k}}$ éléments. Pour chaque isométrie, il faut compter les colliers qu'elle laisse inchangés.`, hint2: r`Un collier est inchangé par une isométrie si les perles d'un même cycle ont la même couleur : on répartit les $${k}$ perles rouges par cycles entiers.`,
solution: r`On applique la formule de Burnside avec $G = D_{${n}}$, d'ordre $${2 * n}$.

**Rotations.** Une rotation d'ordre $d$ répartit les perles en $\dfrac{${n}}{d}$ cycles de longueur $d$. Il faut que $d$ divise $${k}$. ${rot.map(([d, f, b]) => (d === 1 ? r`L'identité fixe $\dbinom{${n}}{${k}} = ${b}$ colliers.` : r`${f > 1 ? `Les $${f}$ rotations` : 'La rotation'} d'ordre $${d}$ fixe${f > 1 ? 'nt chacune' : ''} $\dbinom{${n / d}}{${k / d}} = ${b}$ collier${s_(b)}.`)).join(' ')} Total : $${R}$.

**Réflexions.** ${pair ? r`Pour les $${m}$ réflexions dont l'axe passe par deux perles, il reste $${m - 1}$ paires de perles symétriques. ${k % 2 ? r`$${k}$ est impair : une seule des deux perles de l'axe est rouge ($2$ choix), et l'on choisit $${(k - 1) / 2}$ paire${s_((k - 1) / 2)} : $2 \times \dbinom{${m - 1}}{${(k - 1) / 2}} = ${som}$ colliers.` : r`$${k}$ est pair : les deux perles de l'axe ont la même couleur, ce qui donne $\dbinom{${m - 1}}{${k / 2}} + \dbinom{${m - 1}}{${k / 2 - 1}} = ${som}$ colliers.`} Pour les $${m}$ réflexions dont l'axe ne passe par aucune perle, il y a $${m}$ paires : ${k % 2 ? r`$${k}$ étant impair, aucun collier n'est fixe.` : r`on choisit $${k / 2}$ paire${s_(k / 2)} rouge${s_(k / 2)}, soit $\dbinom{${m}}{${k / 2}} = ${mil}$ colliers.`}` : r`$${n}$ est impair : l'axe de chacune des $${n}$ réflexions passe par une seule perle, et il reste $${(n - 1) / 2}$ paires de perles symétriques. ${k % 2 ? 'La perle de l\'axe est rouge' : 'La perle de l\'axe est bleue'}, car $${k}$ est ${k % 2 ? 'impair' : 'pair'}. On choisit $${Math.floor(k / 2)}$ paire${s_(Math.floor(k / 2))} rouge${s_(Math.floor(k / 2))} : $\dbinom{${(n - 1) / 2}}{${Math.floor(k / 2)}} = ${som}$ colliers.`} Total : $${S}$.

**Conclusion.** $N = \dfrac{${R} + ${S}}{${2 * n}} = ${N}$.`
});
};
const groupeP3 = () => {
const p = pick([2, 3, 5, 7, 11, 13]), N = p * p + p - 1;
return exo({
title: 'Groupe non abélien d\'ordre p³', skill: 'Exploiter l\'équation aux classes',
statement: r`Soit $G$ un groupe **non abélien** d'ordre $${p ** 3} = ${p}^3$. On admet que tout élément $x$ hors du centre a un centralisateur d'ordre $${p * p}$.

**Donner l'ordre $z$ du centre $Z(G)$, puis le nombre $c$ de classes de conjugaison de $G$.**

*Écrire le couple $(z ; c)$.*`,
answer: rep([p, N]), placeholder: '(z ; c)',
hint1: r`$|Z(G)|$ divise $${p ** 3}$ et n'est pas égal à $1$. Élimine ensuite les valeurs impossibles grâce au quotient $G/Z(G)$.`, hint2: r`Si $G/Z(G)$ est cyclique, $G$ est abélien. Pour les classes, chaque élément central est seul dans la sienne, et les autres classes ont $\dfrac{${p ** 3}}{${p * p}}$ éléments.`,
solution: r`**Centre.** $G$ est un $${p}$-groupe : $|Z(G)|$ vaut $${p}$, $${p * p}$ ou $${p ** 3}$. La valeur $${p ** 3}$ est exclue, car $G$ n'est pas abélien. Si $|Z(G)| = ${p * p}$, alors $G/Z(G)$ est d'ordre $${p}$, donc cyclique, et $G$ serait abélien : exclu. Donc $z = ${p}$.

**Classes.** Les $${p}$ éléments du centre donnent $${p}$ classes à un élément. Pour les autres, la relation orbite-stabilisateur donne une classe de cardinal $\dfrac{${p ** 3}}{${p * p}} = ${p}$. Il y en a $\dfrac{${p ** 3} - ${p}}{${p}} = ${p * p - 1}$.

**Total.** $c = ${p} + ${p * p - 1} = ${N}$.${p === 2 ? ' C\'est bien ce que l\'on trouve pour $D_4$.' : ''}`
});
};
const SOLIDES = [
['les $6$ faces d\'un cube', 6, 24, [[1, 6, 'l\'identité'], [6, 3, 'les quarts de tour autour des axes des faces'], [3, 4, 'les demi-tours autour des axes des faces'], [8, 2, 'les tiers de tour autour des diagonales'], [6, 3, 'les demi-tours autour des axes des arêtes']], [2, 3, 4, 5]],
['les $8$ sommets d\'un cube', 8, 24, [[1, 8, 'l\'identité'], [6, 2, 'les quarts de tour autour des axes des faces'], [3, 4, 'les demi-tours autour des axes des faces'], [8, 4, 'les tiers de tour autour des diagonales'], [6, 4, 'les demi-tours autour des axes des arêtes']], [2, 3]],
['les $4$ faces d\'un tétraèdre régulier', 4, 12, [[1, 4, 'l\'identité'], [8, 2, 'les tiers de tour autour des hauteurs'], [3, 2, 'les demi-tours autour des axes des arêtes']], [2, 3, 4, 5, 6]],
['les $6$ arêtes d\'un tétraèdre régulier', 6, 12, [[1, 6, 'l\'identité'], [8, 2, 'les tiers de tour autour des hauteurs'], [3, 4, 'les demi-tours autour des axes des arêtes']], [2, 3, 4]]
];
const coloriagesSolide = () => {
const [quoi, n, g, cls, ks] = pick(SOLIDES), k = pick(ks), S = cls.reduce((t, [m, c]) => t + m * k ** c, 0), nom = quoi.replace(/^les \$\d+\$ (\S+) .*/, '$1');
return exo({
title: 'Colorier un solide à rotation près', skill: 'Appliquer la formule de Burnside dans l\'espace',
statement: r`On colorie ${quoi} avec $${k}$ couleurs au plus. Deux coloriages sont identiques si une rotation de l'espace qui conserve le solide envoie l'un sur l'autre. Le groupe de ces rotations a $${g}$ éléments.

**Combien y a-t-il de coloriages différents ?**`,
answer: String(S / g), placeholder: 'Un entier',
hint1: r`Range les $${g}$ rotations par type d'axe et d'angle, puis compte pour chaque type le nombre de cycles sur les ${nom}.`, hint2: r`Une rotation qui a $c$ cycles sur les ${nom} fixe $${k}^c$ coloriages.`,
solution: r`Une rotation fixe un coloriage si les ${nom} d'un même cycle ont la même couleur : avec $c$ cycles, il y a $${k}^c$ coloriages fixes.

| rotations | nombre | cycles | coloriages fixes |
|---|---|---|---|
${cls.map(([m, c, d]) => `| ${d} | $${m}$ | $${c}$ | $${k}^{${c}} = ${k ** c}$ |`).join('\n')}

Par la formule de Burnside : $N = \dfrac{1}{${g}}(${cls.map(([m, c]) => (m > 1 ? `${m} \\times ${k ** c}` : k ** c)).join(' + ')}) = \dfrac{${S}}{${g}} = ${S / g}$.`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_L3-GRP2'(tier) {
return tire(tier, {
1: [orbitesPerm, orbiteMult, reconnaitreActions, orbitesFixes],
2: [classeCentralisateur, bande, calculDiedral, rotationsSolide],
3: [classesDiedral, sylowDistingue, sylowSym, jugerGrp2, ordreGrp2A, erreurGrp2],
4: [colliers, groupeP3, coloriagesSolide, ordreGrp2B]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["L3-GRP2"] = "5b0c22";
