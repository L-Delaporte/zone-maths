// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsCapes.js, js/complementsCapesB.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
_cp_perm(n) {
let p;
do { p = this.shuffleArray([...Array(n).keys()].map((i) => i + 1)); } while (p.every((x, i) => x === i + 1));
return p;
},
_cp_cycles(p) {
const seen = new Set(); const out = [];
for (let i = 1; i <= p.length; i++) {
if (seen.has(i)) continue;
const c = [];
let j = i;
while (!seen.has(j)) { seen.add(j); c.push(j); j = p[j - 1]; }
if (c.length > 1) out.push(c);
}
return out;
},
_cp_two(p) {
return `\\begin{pmatrix} ${p.map((_, i) => i + 1).join(' & ')} \\\\ ${p.join(' & ')} \\end{pmatrix}`;
},
gen_capes_07(t) {
if (this._cp_static()) return null;
const C = 'capes-07';
if (t === 1 && this.randInt(0, 1)) {
const n1 = this.randInt(4, 7);
const s1 = this._cp_perm(n1);
const t1 = this._cp_perm(n1);
const k1 = this.randInt(1, n1);
const mid = t1[k1 - 1];
const im = s1[mid - 1];
return this.makeExact(C, 1, 'Image par une composée de permutations',
'Composer deux permutations',
`Dans $\\mathcal{S}_{${n1}}$, on considère $\\sigma = ${this._cp_two(s1)}$ et $\\tau = ${this._cp_two(t1)}$. Déterminer $(\\sigma \\circ \\tau)(${k1})$.`,
String(im),
'$(\\sigma \\circ \\tau)(k) = \\sigma(\\tau(k))$ : on applique d\'abord $\\tau$, puis $\\sigma$.',
`La permutation $\\tau$ envoie $${k1}$ sur $${mid}$.`,
`$\\tau(${k1}) = ${mid}$ et $\\sigma(${mid}) = ${im}$, donc $(\\sigma \\circ \\tau)(${k1}) = ${im}$.`,
{ instruction: 'Saisir un nombre entier.' });
}
if (t === 2 && Math.random() < 0.3) {
const n = this.randInt(3, 24); const k = this.randInt(1, n - 1);
const refl = this.randInt(0, 3) === 0;
const g = this.gcd(n, k); const ord = refl ? 2 : n / g;
const elt = `${this.pow('r', k)}${refl ? 's' : ''}`;
return this.makeExact(C, 2, 'Ordre d\'un élément du groupe diédral',
'Calculer l\'ordre d\'une isométrie d\'un polygone régulier',
`Dans le groupe diédral $D_{${n}}$ des isométries d'un polygone régulier à $${n}$ côtés, d'ordre $${2 * n}$, on note $r$ la rotation d'angle $\\frac{2\\pi}{${n}}$ et $s$ une symétrie axiale. Quel est l'ordre de $${elt}$ ?`,
String(ord),
refl ? `Calcule le carré de $${elt}$ en utilisant $srs = r^{-1}$.` : 'L\'ordre de $r^k$ est le plus petit entier $m \\ge 1$ tel que $n$ divise $km$.',
refl ? 'On a $sr^ks = r^{-k}$ pour tout entier $k$.' : `Ici $\\operatorname{pgcd}(${n}, ${k}) = ${g}$.`,
refl
? `$(${elt})^2 = ${this.pow('r', k)}\\left(s${this.pow('r', k)}s\\right) = ${this.pow('r', k)}r^{-${k}} = \\mathrm{id}$, et $${elt} \\ne \\mathrm{id}$ car c'est une symétrie axiale : l'ordre vaut $2$.`
: `$${elt}$ a pour ordre $\\frac{n}{\\operatorname{pgcd}(n, k)} = \\frac{${n}}{${g}} = ${ord}$.`,
{ instruction: 'Saisir un nombre entier.' });
}
if (t === 1 || t === 2) {
const n = this.randInt(5, 8);
const p = this._cp_perm(n);
const cyc = this._cp_cycles(p);
const cycTex = cyc.map((c) => `(${c.join('\\;')})`).join('');
if (t === 1) {
const ord = cyc.reduce((l, c) => this.lcm(l, c.length), 1);
return this.makeExact(C, 1, 'Ordre d\'une permutation',
'Décomposer en cycles à supports disjoints',
`Dans $\\mathcal{S}_{${n}}$, quel est l'ordre de $\\sigma = ${this._cp_two(p)}$ ?`,
String(ord),
'Décompose $\\sigma$ en cycles à supports disjoints.',
'L\'ordre est le PPCM des longueurs des cycles.',
cyc.length === 1
? `$\\sigma = ${cycTex}$ est un cycle de longueur $${ord}$ : son ordre est $${ord}$.`
: `$\\sigma = ${cycTex}$ (cycles de longueurs $${cyc.map((c) => c.length).join(', ')}$), qui commutent : l'ordre est $\\operatorname{ppcm}(${cyc.map((c) => c.length).join(', ')}) = ${ord}$.`,
{ instruction: 'Saisir un nombre entier.' });
}
const sgn = cyc.reduce((s, c) => s * (c.length % 2 ? 1 : -1), 1);
let inv = 0;
for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (p[i] > p[j]) inv++;
if (this.randInt(0, 1)) {
return this.makeExact(C, 2, 'Nombre d\'inversions d\'une permutation',
'Calculer la signature par le nombre d\'inversions',
`Dans $\\mathcal{S}_{${n}}$, combien d'inversions (couples $i < j$ tels que $\\sigma(i) > \\sigma(j)$) possède $\\sigma = ${this._cp_two(p)}$ ?`,
String(inv),
'Pour chaque position $i$, compte les valeurs plus petites situées à sa droite dans la seconde ligne.',
'$\\varepsilon(\\sigma) = (-1)^{N}$ où $N$ est le nombre d\'inversions : contrôle avec les cycles.',
`En parcourant la seconde ligne $${p.join(', ')}$ : ${p.map((x, i) => p.slice(i + 1).filter((y) => y < x).length).join(' + ')} $= ${inv}$ inversions. Contrôle : $\\sigma = ${cycTex}$ donne $\\varepsilon(\\sigma) = ${sgn} = ${this.pow('(-1)', inv)}$.`,
{ instruction: 'Saisir un nombre entier.' });
}
return this.makeExact(C, 2, 'Signature d\'une permutation',
'Calculer une signature à partir de la décomposition en cycles',
`Dans $\\mathcal{S}_{${n}}$, quelle est la signature $\\varepsilon(\\sigma)$ de $\\sigma = ${this._cp_two(p)}$ ?`,
String(sgn),
'Un cycle de longueur $k$ a pour signature $(-1)^{k-1}$.',
'Décompose $\\sigma$ en cycles à supports disjoints, puis multiplie les signatures.',
`$\\sigma = ${cycTex}$, d'où $\\varepsilon(\\sigma) = ${cyc.map((c) => this.pow('(-1)', c.length - 1)).join(' \\times ')} = ${sgn}$.`,
{ instruction: 'Saisir 1 ou -1.' });
}
if (t === 3) {
if (Math.random() < 0.3) {
if (this.randInt(0, 1) === 1) {
const n = this.randInt(3, 24);
const v = n % 2 ? n : n + 1;
return this.makeExact(C, 3, 'Éléments d\'ordre 2 du groupe diédral',
'Dénombrer les éléments d\'ordre 2 du groupe d\'isométries d\'un polygone',
`Combien le groupe diédral $D_{${n}}$ des isométries d'un polygone régulier à $${n}$ côtés contient-il d'éléments d'ordre $2$ ?`,
String(v),
'Sépare les symétries axiales et les rotations.',
'Une rotation de centre le centre du polygone est d\'ordre $2$ seulement si son angle vaut $\\pi$.',
`Les $${n}$ symétries axiales sont d'ordre $2$. Une rotation d'angle $\\pi$ appartient à $D_{${n}}$ si et seulement si $${n}$ est pair. ${n % 2 ? `Ici $${n}$ est impair` : `Ici $${n}$ est pair`}, donc il y a $${v}$ éléments d'ordre $2$.`,
{ instruction: 'Saisir un nombre entier.' });
}
const n = this.randInt(3, 12);
const axial = this.randInt(0, 1) === 1;
const tr = axial ? Math.floor((n - 1) / 2) : n - 1;
const sg = tr % 2 ? -1 : 1;
return this.makeExact(C, 3, 'Action d\'une isométrie sur les sommets d\'un polygone',
'Relier isométries d\'un polygone et permutations de ses sommets',
`On numérote de $1$ à $${n}$, dans le sens direct, les sommets d'un polygone régulier à $${n}$ côtés. Quelle est la signature de la permutation des sommets induite par ${axial ? 'la symétrie axiale dont l\'axe passe par le sommet $1$' : `la rotation d'angle $\\frac{2\\pi}{${n}}$ autour du centre`} ?`,
String(sg),
axial ? 'Décompose cette permutation en transpositions : les sommets symétriques par rapport à l\'axe sont échangés.' : 'La permutation induite est un cycle de longueur $n$.',
axial ? 'Compte les sommets situés sur l\'axe, selon la parité de $n$.' : 'Un cycle de longueur $k$ a pour signature $(-1)^{k-1}$.',
axial
? `L'axe passe par ${n % 2 ? 'le seul sommet $1$' : 'deux sommets opposés'}. Les $${n % 2 ? n - 1 : n - 2}$ autres sommets sont échangés${tr === 1 ? '' : ' par paires'} : ${tr === 1 ? 'la permutation est une transposition, de signature $-1$' : `la permutation est un produit de $${tr}$ transpositions à supports disjoints, de signature $${this.pow('(-1)', tr)} = ${sg}$`}.`
: `La permutation induite est le cycle $(${n <= 4 ? Array.from({ length: n }, (_, i) => i + 1).join('\\;') : `1\\;2\\;\\cdots\\;${n}`})$ de longueur $${n}$, de signature $${this.pow('(-1)', n - 1)} = ${sg}$.`,
{ instruction: 'Saisir 1 ou -1.' });
}
if (Math.random() < 0.35) {
if (this.randInt(0, 1) === 1) {
const n = this.randInt(5, 8);
const sg = this._cp_perm(n);
const ta = this._cp_perm(n);
const cycS = this._cp_cycles(sg);
const sTex = cycS.map((c) => `(${c.join('\\;')})`).join('');
const rTex = cycS.map((c) => `(${c.map((x) => ta[x - 1]).join('\\;')})`).join('');
const k = this.randInt(1, n);
const j = ta.indexOf(k) + 1;
const m = sg[j - 1];
const ans = ta[m - 1];
return this.makeExact(C, 3, 'Conjugaison dans le groupe symétrique',
'Calculer un conjugué $\\tau\\sigma\\tau^{-1}$ en renommant les éléments des cycles',
`Dans $\\mathcal{S}_{${n}}$, on considère $\\sigma = ${sTex}$ (décomposition en cycles à supports disjoints) et $\\tau = ${this._cp_two(ta)}$. Déterminer $(\\tau \\circ \\sigma \\circ \\tau^{-1})(${k})$.`,
String(ans),
'Si $\\sigma = (a_1\\; a_2\\; \\cdots\\; a_p)\\cdots$, alors $\\tau\\sigma\\tau^{-1} = (\\tau(a_1)\\; \\tau(a_2)\\; \\cdots\\; \\tau(a_p))\\cdots$ : on remplace chaque élément des cycles par son image par $\\tau$. On peut aussi calculer directement $\\tau(\\sigma(\\tau^{-1}(k)))$.',
`Commence par l'antécédent de $${k}$ par $\\tau$ : $\\tau(${j}) = ${k}$.`,
`$\\tau^{-1}(${k}) = ${j}$, $\\sigma(${j}) = ${m}$ et $\\tau(${m}) = ${ans}$, donc $(\\tau \\circ \\sigma \\circ \\tau^{-1})(${k}) = ${ans}$. Contrôle par renommage : $\\tau\\sigma\\tau^{-1} = ${rTex}$, qui a le même type cyclique que $\\sigma$ ; c'est le sens direct de la caractérisation des classes de conjugaison de $\\mathcal{S}_n$.`,
{ instruction: 'Saisir un nombre entier.' });
}
const p = this.randChoice([2, 3]);
const n = this.randInt(4, 8);
const J = Math.floor(n / p);
const terms = [];
for (let j = 1; j <= J; j++) terms.push(this._cp_fact(n) / (p ** j * this._cp_fact(j) * this._cp_fact(n - p * j)));
const tot = terms.reduce((x, y) => x + y, 0);
return this.makeExact(C, 3, 'Nombre d\'éléments d\'ordre donné',
'Relier l\'ordre d\'une permutation à son type cyclique',
`Combien d'éléments d'ordre $${p}$ le groupe $\\mathcal{S}_{${n}}$ contient-il ?`,
String(tot),
`L'ordre d'une permutation est le PPCM des longueurs de ses cycles. Comme $${p}$ est premier, une permutation est d'ordre $${p}$ si et seulement si elle est produit de $j \\ge 1$ cycles de longueur $${p}$ à supports disjoints.`,
J === 1
? `Ici seul $j = 1$ est possible : compte les cycles de longueur $${p}$, en divisant le nombre de suites de $${p}$ éléments distincts par les $${p}$ écritures d'un même cycle.`
: `Ici ${J === 2 ? '$j = 1$ ou $j = 2$' : `$j$ varie de $1$ à $${J}$`}. Pour $j = 1$, il y a $${terms[0]}$ ${p === 2 ? 'transpositions' : 'cycles de longueur $3$'}.`,
`Le nombre de produits de $j$ cycles disjoints de longueur $${p}$ dans $\\mathcal{S}_{${n}}$ est $\\frac{${n}!}{${p}^{j}\\,j!\\,(${n} - ${p}j)!}$ : on range les éléments, puis on divise par les $${p}$ écritures de chaque cycle, par l'ordre des $j$ cycles et par l'ordre des points fixes. ${J === 1 ? `Ici seul $j = 1$ est possible, d'où $${tot}$ éléments.` : `Pour ${J === 2 ? '$j = 1$ et $j = 2$' : `$j = 1, \\dots, ${J}$`}, on obtient $${terms.join(' + ')} = ${tot}$ éléments.`}`,
{ instruction: 'Saisir un nombre entier.' });
}
if (Math.random() < 0.3) {
const [l1, l2] = this.randChoice([[2, 2], [2, 2], [3, 2], [3, 2], [3, 3], [4, 2]]);
const n = this.randInt(l1 + l2, 9); const fx = n - l1 - l2;
const den = l1 * l2 * (l1 === l2 ? 2 : 1) * this._cp_fact(fx);
const v = this._cp_fact(n) / den;
return this.makeExact(C, 3, 'Cardinal d\'un type de cycles',
'Dénombrer les permutations d\'un type cyclique donné',
`Combien d'éléments de $\\mathcal{S}_{${n}}$ sont des produits de deux cycles à supports disjoints de longueurs $${l1}, ${l2}$ (les autres points étant fixes) ?`,
String(v),
'Choisis le support de chaque cycle, puis son ordre circulaire.',
l1 === l2 ? 'Les deux cycles ont la même longueur : l\'ordre dans lequel on les choisit ne compte pas, divise par $2$.' : 'Un cycle de longueur $k$ sur un support fixé peut s\'écrire de $(k - 1)!$ façons.',
`On choisit le support du cycle de longueur $${l1}$ ($\\binom{${n}}{${l1}}$ choix, puis $${this._cp_fact(l1 - 1)}$ cycle${l1 > 2 ? 's' : ''}), puis celui du cycle de longueur $${l2}$ parmi les $${n - l1}$ restants ($\\binom{${n - l1}}{${l2}}$ choix, puis $${this._cp_fact(l2 - 1)}$ cycle${l2 > 2 ? 's' : ''})${l1 === l2 ? ', et on divise par $2$ car les deux cycles jouent le même rôle' : ''}. Au total, $\\frac{${n}!}{${l1} \\times ${l2}${l1 === l2 ? ' \\times 2' : ''}${fx > 1 ? ` \\times ${fx}!` : ''}} = ${v}$.`,
{ instruction: 'Saisir un nombre entier.' });
}
const n = this.randInt(4, 9);
const k = this.randInt(2, n);
const v = this._cp_fact(n) / (this._cp_fact(n - k) * k);
return this.makeExact(C, 3, 'Dénombrement des cycles',
'Dénombrer les permutations d\'un type cyclique donné',
`Combien le groupe $\\mathcal{S}_{${n}}$ contient-il de cycles de longueur $${k}$ ?`,
String(v),
`Choisis les $${k}$ éléments du support, puis l'ordre circulaire.`,
`Il y a $\\binom{${n}}{${k}}$ supports et $(${k} - 1)!$ cycles par support.`,
`$\\binom{${n}}{${k}} \\times (${k} - 1)! = ${this._cp_fact(n) / (this._cp_fact(k) * this._cp_fact(n - k))} \\times ${this._cp_fact(k - 1)} = ${v}$ : un même cycle s'écrit de $${k}$ façons, d'où aussi la formule $\\frac{${n}!}{(${n} - ${k})! \\times ${k}}$.`,
{ instruction: 'Saisir un nombre entier.' });
}
if (Math.random() < 0.3) {
const n = this.randInt(3, 24);
if (this.randInt(0, 2) === 0) {
const v = n % 2 ? 1 : 2;
return this.makeExact(C, 4, 'Centre du groupe diédral',
'Déterminer le centre d\'un groupe de transformations',
`Quel est le cardinal du centre du groupe diédral $D_{${n}}$ des isométries d'un polygone régulier à $${n}$ côtés ?`,
String(v),
'Un élément central commute en particulier avec $r$ et avec $s$.',
'$r^k$ commute avec $s$ si et seulement si $r^{2k} = \\mathrm{id}$.',
`Aucune symétrie axiale n'est centrale : $r(r^js)r^{-1} = r^{j+2}s \\ne r^js$ car $r^2 \\ne \\mathrm{id}$. Une rotation $r^k$ est centrale si et seulement si $r^{2k} = \\mathrm{id}$, soit $${n}$ divise $2k$. ${n % 2 ? `Ici $${n}$ est impair, donc seul $k = 0$ convient.` : `Ici $${n}$ est pair, donc $k = 0$ et $k = ${n / 2}$ conviennent.`} Le centre a $${v}$ élément${v > 1 ? 's' : ''}.`,
{ instruction: 'Saisir un nombre entier.' });
}
const rot = n % 2 ? (n + 1) / 2 : n / 2 + 1;
const axes = n % 2 ? 1 : 2;
const v = rot + axes;
return this.makeExact(C, 4, 'Classes de conjugaison du groupe diédral',
'Déterminer les classes de conjugaison d\'un groupe de transformations',
`Combien le groupe diédral $D_{${n}}$ des isométries d'un polygone régulier à $${n}$ côtés possède-t-il de classes de conjugaison ?`,
String(v),
'La classe de $r^k$ est $\\{r^k, r^{-k}\\}$.',
'Pour une symétrie, $r^i(r^js)r^{-i} = r^{j+2i}s$ et $s(r^js)s = r^{-j}s$ : regarde la parité de $j$ selon celle de $n$.',
`Rotations : ${n % 2 ? `$\\{\\mathrm{id}\\}$ et $\\frac{${n} - 1}{2} = ${(n - 1) / 2}$ paire${n > 3 ? 's' : ''} $\\{r^k, r^{-k}\\}$` : `$\\{\\mathrm{id}\\}$, $\\{r^{${n / 2}}\\}$ et $\\frac{${n} - 2}{2} = ${(n - 2) / 2}$ paire${n > 4 ? 's' : ''} $\\{r^k, r^{-k}\\}$`}, soit $${rot}$ classes. Symétries : ${n % 2 ? 'comme $n$ est impair, $j + 2i$ prend toutes les valeurs modulo $n$, d\'où une seule classe' : 'comme $n$ est pair, la parité de $j$ est conservée, d\'où deux classes'}. Au total, $${v}$ classes.`,
{ instruction: 'Saisir un nombre entier.' });
}
const n = this.randInt(5, 9);
let tp;
do {
tp = []; let rest = n;
while (rest >= 2 && (tp.length < 2 || Math.random() < 0.5)) { const l = this.randInt(2, Math.min(rest, 5)); tp.push(l); rest -= l; }
} while (tp.length < 2);
tp.sort((x, y) => y - x);
const cnt = {};
tp.forEach((l) => { cnt[l] = (cnt[l] || 0) + 1; });
const fixed = n - tp.reduce((a, b) => a + b, 0);
let den = this._cp_fact(fixed);
for (const [l, m] of Object.entries(cnt)) den *= (+l) ** m * this._cp_fact(m);
const v = this._cp_fact(n) / den;
const typeTex = tp.map((l) => `${l}`).join(', ');
const perm = this.shuffleArray([...Array(n).keys()].map((i) => i + 1));
let pos = 0;
const sigTex = tp.map((l) => { const c = perm.slice(pos, pos + l); pos += l; return `(${c.join('\\;')})`; }).join('');
const concrete = Math.random() < 0.6;
const fixTxt = fixed ? ` et $${fixed}$ point${fixed > 1 ? 's' : ''} fixe${fixed > 1 ? 's' : ''}` : '';
const denTex = `${Object.entries(cnt).map(([l, m]) => `${l}^{${m}} \\times ${m}!`).join(' \\times ')}${fixed > 1 ? ` \\times ${fixed}!` : ''}`;
return this.makeExact(C, 4, 'Cardinal d\'une classe de conjugaison',
'Utiliser la caractérisation des classes de conjugaison de $\\mathcal{S}_n$ par le type cyclique',
concrete
? `Dans $\\mathcal{S}_{${n}}$, soit $\\sigma = ${sigTex}$, produit de cycles à supports disjoints de longueurs $${typeTex}$. Combien d'éléments sont conjugués à $\\sigma$ ?`
: `Dans $\\mathcal{S}_{${n}}$, combien d'éléments sont conjugués à un produit de cycles à supports disjoints de longueurs $${typeTex}$ (les autres points étant fixes) ?`,
String(v),
'Deux permutations sont conjuguées si et seulement si elles ont le même type cyclique.',
`Formule : $\\frac{n!}{\\prod_k k^{m_k}\\,m_k!}$, où $m_k$ est le nombre de cycles de longueur $k$ (les points fixes comptent comme cycles de longueur $1$).`,
`${concrete ? `$\\sigma$ a des cycles de longueurs $${typeTex}$${fixTxt}. ` : ''}La classe est formée des permutations de même type cyclique. Son cardinal vaut $\\frac{${n}!}{${Object.entries(cnt).map(([l, m]) => `${l}^{${m}} \\times ${m}!`).join(' \\times ')}${fixed > 1 ? ` \\times ${fixed}!` : ''}} = \\frac{${this._cp_fact(n)}}{${den}} = ${v}$ (on divise par les rotations de chaque cycle et les permutations des cycles de même longueur).`,
{ instruction: 'Saisir un nombre entier.' });
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const r = String.raw;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const melange = (list) => G.shuffle(list.slice());
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const nb = (x) => { const [e, d] = String(Math.abs(+x.toFixed(9))).split('.'); return `${x < 0 ? '-' : ''}${e.length > 4 ? e.replace(/\B(?=(\d{3})+$)/g, '\\,') : e}${d ? `{,}${d}` : ''}`; };
const par = (n) => (n < 0 ? `(${nb(n)})` : nb(n));
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const juger = (o, vrai, faux, n = 4) => {
const k = rnd(1, 3);
return G._multiQuestion({
titre: o.titre, competence: o.competence || 'Juger une affirmation et savoir la justifier', sujet: o.sujet, indice: o.indice, indice2: o.indice2,
propositions: melange(vrai).slice(0, k).map(([t, p]) => ({ t, v: true, p })).concat(melange(faux).slice(0, n - k).map(([t, p]) => ({ t, v: false, p })))
});
};
const preuve = (titre, sujet, etapes, retenir, indice) => G._orderQuestion({ titre: 'Ordonner une preuve : ' + titre, sujet, etapes, retenir, indice, competence: 'Organiser une démonstration' });
const manque = (banque, indice, indice2) => {
const b = pick(banque);
return qcm({
title: 'Hypothèse manquante', skill: 'Énoncer les hypothèses exactes d\'un théorème',
statement: `**On sait :** ${b.s}\n\n**On voudrait conclure :** ${b.c}\n\n**Quelle hypothèse suffit-il d'ajouter pour pouvoir conclure ?**`,
options: b.h, explanations: b.f && ['', ...b.f], hint1: indice, hint2: indice2, solution: `L'hypothèse à ajouter est : ${b.h[0]}\n\n${b.p}`
});
};
const refuter = (banque, indice, indice2) => {
const b = pick(banque);
return qcm({
title: 'Choisir un contre-exemple', skill: 'Réfuter une affirmation par un contre-exemple',
statement: `Un étudiant affirme : « ${b.a} »\n\nC'est faux. **Quel exemple le prouve ?**`,
options: b.o, explanations: b.f && ['', ...b.f], hint1: indice, hint2: indice2, solution: `Le contre-exemple est : ${b.o[0]}\n\n${b.p}`
});
};
const critique = (o) => exo(Object.assign({
title: `${o.juste ? 'Rectifier' : 'Critiquer'} une solution : ${o.titre}`, skill: o.juste ? 'Corriger une solution fausse' : 'Repérer la première étape fausse d\'une solution',
statement: `**Énoncé.** ${o.enonce}\n\n**Solution proposée par un étudiant.**\n\n${o.etapes.map((e, i) => `**Étape ${i + 1}.** ${e}`).join('\n\n')}\n\n${o.juste ? `Cette solution contient une erreur. ${o.juste.demande}` : 'Cette solution contient une erreur. **Quelle est la première étape fausse ?**\n\n*Écrire seulement son numéro.*'}`,
hint1: o.indice, hint2: o.indice2,
solution: `La première étape fausse est l'**étape ${o.fausse}**. ${o.pourquoi}\n\n**Solution correcte.** ${o.correction}`
}, o.juste ? { answer: o.juste.answer, placeholder: o.juste.placeholder } : { answer: String(o.fausse), acceptedAnswers: [`étape ${o.fausse}`], placeholder: 'Numéro de l\'étape' }));
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--fig-bleu, #2563eb)', RED = 'var(--fig-rouge, #dc2626)', GREEN = 'var(--fig-vert, #15803d)';
const R2 = (v) => Math.round(v * 100) / 100;
const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const plan = (xmin, xmax, ymin, ymax, u, gx = 16, gy = 14) => {
const X = (x) => gx + (x - xmin) * u, Y = (y) => gy + (ymax - y) * u;
let body = '';
for (let x = xmin; x <= xmax; x++) body += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: x ? 0.4 : 1.5 });
for (let y = ymin; y <= ymax; y++) body += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: y ? 0.4 : 1.5 });
body += T(X(1), Y(0) + 13, '1', { s: 11, w: 500 }) + T(X(0) - 7, Y(1) + 4, '1', { s: 11, w: 500 });
return { X, Y, w: gx * 2 + (xmax - xmin) * u, h: gy * 2 + (ymax - ymin) * u, body };
};
const fois = (A, B) => A.map((l) => B[0].map((_, j) => l.reduce((s, x, k) => s + x * B[k][j], 0)));
const rotation = () => {
for (;;) {
const [a, b, c, d] = [rnd(0, 3), rnd(-2, 2), rnd(-2, 2), rnd(-2, 2)], N = a * a + b * b + c * c + d * d, M = [[a * a + b * b - c * c - d * d, 2 * (b * c - a * d), 2 * (b * d + a * c)], [2 * (b * c + a * d), a * a - b * b + c * c - d * d, 2 * (c * d - a * b)], [2 * (b * d - a * c), 2 * (c * d + a * b), a * a - b * b - c * c + d * d]], g = M.flat().reduce(pgcd, N);
if (N / g < 3 || N / g > 15 || [b, c, d].filter((x) => x).length < 2) continue;
return { N: N / g, M: M.map((l) => l.map((x) => x / g + 0)) };
}
};
const divis = (n) => Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0);
const cyc = (l) => `(${l.join(r`\ `)})`;
const grpPuissance = () => {
const k = pick([6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 24, 28, 30, 36]), m = rnd(2, 2 * k - 1, [k]), g = pgcd(k, m);
if (g === 1 && Math.random() < 0.8) return grpPuissance();
return exo({
title: 'Ordre d\'une puissance', skill: 'Calculer l\'ordre d\'un élément',
statement: r`Dans un groupe $G$, l'élément $x$ est d'ordre $${k}$.

**Quel est l'ordre de $x^{${m}}$ ?**`,
answer: String(k / g), placeholder: 'Un entier', hint1: r`Chercher le plus petit entier $n \ge 1$ tel que $(x^{${m}})^n = e$.`, hint2: r`$(x^{${m}})^n = e$ si et seulement si $${k}$ divise $${m}n$. Simplifier par le pgcd de $${k}$ et $${m}$.`,
solution: r`$(x^{${m}})^n = x^{${m}n}$ vaut $e$ si et seulement si $${k}$ divise $${m}n$.

$${k} \wedge ${m} = ${g}$. ${g === 1 ? r`Les deux nombres sont premiers entre eux : par le théorème de Gauss, $${k}$ divise $n$.` : r`En divisant par $${g}$ : $${k / g}$ divise $${m / g}n$, avec $${k / g}$ et $${m / g}$ premiers entre eux. Par le théorème de Gauss, $${k / g}$ divise $n$.`}

Le plus petit $n \ge 1$ qui convient est $${k / g}$.`
});
};
const grpGrande = () => {
const l = rnd(4, 7), c = melange(Array.from({ length: l }, (_, i) => i + 1)), N = rnd(50, 2500), i = rnd(0, l - 1), q = N % l;
if (!q) return grpGrande();
return exo({
title: 'Grande puissance d\'un cycle', skill: 'Utiliser l\'ordre d\'un cycle',
statement: r`Soit $\sigma = ${cyc(c)}$, cycle de longueur $${l}$.

**Que vaut $\sigma^{${N}}(${c[i]})$ ?**`,
answer: String(c[(i + q) % l]), placeholder: 'Un entier', hint1: r`Remplacer l'exposant par un nombre plus petit.`, hint2: r`Un cycle de longueur $${l}$ est d'ordre $${l}$ : seul compte le reste de $${N}$ dans la division par $${l}$.`,
solution: r`$\sigma$ est d'ordre $${l}$, et $${N} = ${l} \times ${(N - q) / l} + ${q}$. Donc $\sigma^{${N}} = ${q === 1 ? r`\sigma` : r`\sigma^{${q}}`}$.

On avance de $${q}$ ${q > 1 ? 'places' : 'place'} dans le cycle à partir de $${c[i]}$ : on arrive à $${c[(i + q) % l]}$.`
});
};
const grpTranspos = () => {
const n = rnd(7, 9), P = melange(Array.from({ length: n }, (_, i) => i + 1)), k = rnd(2, 3); let L; do L = Array.from({ length: k }, () => rnd(2, 5)); while (L.reduce((a, b) => a + b) > n);
let p = 0; const C = L.map((x) => { const c = P.slice(p, p + x); p += x; return c; }), s = L.reduce((a, b) => a + b - 1, 0);
return exo({
title: 'Décomposer en transpositions', skill: 'Écrire un cycle comme produit de transpositions',
statement: r`Dans $\mathcal{S}_{${n}}$, soit $\sigma = ${C.map(cyc).join('')}$, écrite en cycles disjoints. On décompose **chaque cycle** avec la formule $(a_1\ a_2\ \ldots\ a_p) = (a_1\ a_2)(a_2\ a_3)\cdots(a_{p-1}\ a_p)$.

**Combien de transpositions obtient-on au total ?**`,
answer: String(s), placeholder: 'Un entier', hint1: 'Compter les transpositions obtenues pour chaque cycle, puis les ajouter.', hint2: r`Un cycle de longueur $p$ donne $p - 1$ transpositions.`,
solution: r`Un cycle de longueur $p$ donne $p - 1$ transpositions. Les longueurs sont $${L.join(' ; ')}$.

On obtient $${L.map((x) => x - 1).join(' + ')} = ${s}$ transpositions.

Ce nombre donne la signature : $\varepsilon(\sigma) = (-1)^{${s}} = ${s % 2 ? '-1' : '1'}$. Une autre décomposition peut avoir plus de transpositions, mais toujours la même parité.`
});
};
const grpTable = () => {
const n = pick([5, 7, 8, 9]), U = n === 5 ? [1, 2, 3, 4] : n === 7 ? [1, 2, 3, 4, 5, 6] : n === 8 ? [1, 3, 5, 7] : [1, 2, 4, 5, 7, 8], a = pick(U.slice(1)), b = pick(U), x = U.find((t) => a * t % n === b);
return exo({
title: 'Résoudre une équation dans un groupe', skill: 'Utiliser l\'inverse dans un groupe',
statement: r`Les éléments inversibles de $\mathbb{Z}/${n}\mathbb{Z}$ forment un groupe multiplicatif : $\{${U.map((t) => r`\overline{${t}}`).join(' ; ')}\}$.

**Quel élément $\overline{x}$ de ce groupe vérifie $\overline{${a}} \times \overline{x} = \overline{${b}}$ ?** Donner l'entier $x$ de la liste.`,
answer: String(x), placeholder: 'Un entier', hint1: r`Chercher d'abord l'inverse de $\overline{${a}}$ dans ce groupe.`, hint2: r`On multiplie les deux membres par cet inverse : $\overline{x} = \overline{${a}}^{-1} \times \overline{${b}}$.`,
solution: r`$${a} \times ${U.find((t) => a * t % n === 1)} = ${a * U.find((t) => a * t % n === 1)} \equiv 1 \pmod{${n}}$, donc l'inverse de $\overline{${a}}$ est $\overline{${U.find((t) => a * t % n === 1)}}$.

$\overline{x} = \overline{${U.find((t) => a * t % n === 1)}} \times \overline{${b}} = \overline{${U.find((t) => a * t % n === 1) * b}} = \overline{${x}}$.

Dans un groupe, une telle équation a toujours une solution et une seule : chaque élément apparaît une fois dans chaque ligne de la table.`
});
};
const grpNbOrdre = () => {
const n = pick([12, 15, 16, 18, 20, 21, 24, 28, 30, 36, 40, 42, 45, 60]), d = pick(divis(n).filter((t) => t > 2)), s = Array.from({ length: d }, (_, i) => i + 1).filter((i) => pgcd(i, d) === 1);
return exo({
title: 'Nombre d\'éléments d\'ordre donné', skill: 'Décrire un groupe cyclique',
statement: r`**Combien le groupe $(\mathbb{Z}/${n}\mathbb{Z}, +)$ a-t-il d'éléments d'ordre $${d}$ ?**`,
answer: String(s.length), placeholder: 'Un entier', hint1: r`$${d}$ divise $${n}$ : ces éléments sont tous dans le sous-groupe engendré par $\overline{${n / d}}$.`, hint2: r`Un groupe cyclique d'ordre $d$ a $\varphi(d)$ générateurs.`,
solution: r`$\mathbb{Z}/${n}\mathbb{Z}$ est cyclique et $${d}$ divise $${n}$. Il a un seul sous-groupe d'ordre $${d}$, engendré par $\overline{${n / d}}$.

Les éléments d'ordre $${d}$ sont les générateurs de ce sous-groupe : les classes de $k \times ${n / d}$ avec $1 \le k \le ${d}$ et $k \wedge ${d} = 1$.

Leur nombre est $\varphi(${d}) = ${s.length}$.`
});
};
const grpCritique = (juste) => {
const P = melange([1, 2, 3, 4, 5, 6, 7, 8]), p = rnd(2, 4), q = rnd(2, 5), c1 = P.slice(0, p), c2 = [P[p - 1], ...P.slice(p, p + q - 1)], m = p + q - 1, L = p * q / pgcd(p, q);
if (L === m) return grpCritique(juste);
const bad = juste === true ? 2 : rnd(1, 2), prod = P.slice(0, m), ep = (t) => (t % 2 ? '1' : '-1');
return critique({
titre: 'ordre et signature d\'un produit de cycles', enonce: r`Dans $\mathcal{S}_{8}$, soit $\sigma = ${cyc(c1)}${cyc(c2)}$. Calculer la signature et l'ordre de $\sigma$.`,
etapes: [r`Les deux cycles ont pour longueurs $${p}$ et $${q}$ : ils sont d'ordre $${p}$ et $${q}$.`,
bad === 1 ? r`La signature d'un cycle de longueur $p$ est $(-1)^p$. Donc $\varepsilon(\sigma) = (${p % 2 ? -1 : 1}) \times (${q % 2 ? -1 : 1}) = ${(p + q) % 2 ? -1 : 1}$.` : r`La signature est un morphisme. Donc $\varepsilon(\sigma) = (${ep(p)}) \times (${ep(q)}) = ${(p + q) % 2 ? -1 : 1}$.`,
bad === 2 ? r`L'ordre d'un produit de cycles est le ppcm des longueurs.` : r`Les cycles ne sont pas disjoints. On calcule leur composée : $\sigma = ${cyc(prod)}$.`,
bad === 2 ? r`Donc $\sigma$ est d'ordre $${p} \vee ${q} = ${L}$.` : r`Donc $\sigma$ est un cycle de longueur $${m}$, et son ordre est $${m}$.`],
fausse: bad === 1 ? 2 : 3,
pourquoi: bad === 1 ? r`Un cycle de longueur $p$ est un produit de $p - 1$ transpositions : sa signature est $(-1)^{p-1}$. Le résultat final est juste, car les deux erreurs de signe se compensent, mais la règle énoncée est fausse.` : r`Cette règle demande des cycles **disjoints**. Ici, les deux cycles contiennent $${P[p - 1]}$ : ils ne commutent pas.`,
correction: r`$\varepsilon(\sigma) = (-1)^{p - 1}(-1)^{q - 1}$ avec $p = ${p}$ et $q = ${q}$, soit $${(p + q) % 2 ? -1 : 1}$. En suivant les images (on applique d'abord le cycle de droite), on trouve $\sigma = ${cyc(prod)}$ : c'est un cycle de longueur $${m}$, d'ordre $${m}$.`,
indice: 'Regarder si les deux cycles ont un élément commun, et contrôler chaque règle sur une transposition.', indice2: r`Pour des cycles **disjoints**, l'ordre est le ppcm des longueurs. Sinon, il faut d'abord écrire $\sigma$ en cycles disjoints.`,
juste: juste === true ? { demande: r`**Quel est l'ordre de $\sigma$ ?**`, answer: String(m), placeholder: 'Un entier' } : null
});
};
const grpRectifier = () => grpCritique(true);
const grpMorphismes = () => {
const n = rnd(4, 30), m = rnd(4, 30, [n]), g = pgcd(n, m);
if (g === 1 && Math.random() < 0.8) return grpMorphismes();
return exo({
title: 'Nombre de morphismes entre groupes cycliques', skill: 'Déterminer un morphisme par l\'image d\'un générateur',
statement: r`**Combien y a-t-il de morphismes de groupes de $(\mathbb{Z}/${n}\mathbb{Z}, +)$ dans $(\mathbb{Z}/${m}\mathbb{Z}, +)$ ?**`,
answer: String(g), placeholder: 'Un entier', hint1: r`Un morphisme est déterminé par l'image $\overline{a}$ du générateur $\overline{1}$. Quelle condition doit-elle vérifier ?`, hint2: r`Il faut $${n}\,\overline{a} = \overline{0}$ dans $\mathbb{Z}/${m}\mathbb{Z}$, c'est-à-dire que $${m}$ divise $${n}a$.`,
solution: r`Un morphisme $f$ est déterminé par $f(\overline{1}) = \overline{a}$. Comme $${n}\,\overline{1} = \overline{0}$, il faut $${n}\,\overline{a} = \overline{0}$ dans $\mathbb{Z}/${m}\mathbb{Z}$. Cette condition est aussi suffisante : $f$ est alors bien défini.

$${m}$ divise $${n}a$ équivaut à : ${g === 1 ? r`$${m}$ divise $a$` : r`$${m / g}$ divise $a$`}, car $${n} \wedge ${m} = ${g}$.

Parmi les $${m}$ classes, il y en a $${g}$. On retrouve le pgcd de $${n}$ et $${m}$${g === 1 ? ' : seul le morphisme nul convient' : ''}.`
});
};
const grpSousGroupes = () => {
const n = pick([12, 16, 18, 20, 24, 28, 30, 32, 36, 40, 42, 45, 48, 50, 54, 60, 72]), D = divis(n);
return exo({
title: 'Nombre de sous-groupes d\'un groupe cyclique', skill: 'Décrire les sous-groupes d\'un groupe cyclique',
statement: r`Soit $G$ un groupe cyclique d'ordre $${n}$.

**Combien $G$ a-t-il de sous-groupes, $\{e\}$ et $G$ compris ?**`,
answer: String(D.length), placeholder: 'Un entier', hint1: 'Le théorème de Lagrange limite les ordres possibles.', hint2: r`Dans un groupe **cyclique** d'ordre $n$, il y a exactement un sous-groupe pour chaque diviseur de $n$.`,
solution: r`D'après le théorème de Lagrange, l'ordre d'un sous-groupe divise $${n}$.

Comme $G$ est cyclique, il a exactement un sous-groupe d'ordre $d$ pour chaque diviseur $d$ de $${n}$ : celui qu'engendre $x^{${n}/d}$, où $x$ est un générateur.

Les diviseurs de $${n}$ sont $${D.join(' ; ')}$ : il y a $${D.length}$ sous-groupes.`
});
};
const grpRetrouver = () => {
for (;;) {
const n = rnd(8, 60), a = rnd(2, 12), b = rnd(2, 15, [a]), u = n / pgcd(n, a), v = n / pgcd(n, b), S = Array.from({ length: 900 }, (_, i) => i + 1).filter((k) => k / pgcd(k, a) === u && k / pgcd(k, b) === v);
if (S.length !== 1 || u === n || v === n) continue;
const A = divis(a).filter((g) => u * g / pgcd(u * g, a) === u).map((g) => u * g), B = divis(b).filter((g) => v * g / pgcd(v * g, b) === v).map((g) => v * g);
return exo({
title: 'Ordre retrouvé à partir de deux puissances', skill: 'Raisonner sur les ordres',
statement: r`Dans un groupe, $x$ est un élément d'ordre fini. On sait que $x^{${a}}$ est d'ordre $${u}$ et que $x^{${b}}$ est d'ordre $${v}$.

**Quel est l'ordre de $x$ ?**`,
answer: String(n), placeholder: 'Un entier', hint1: r`Si $x$ est d'ordre $n$, alors $x^k$ est d'ordre $\frac{n}{n \wedge k}$.`, hint2: r`La première information laisse seulement quelques valeurs possibles : $n = ${u}d$, où $d$ divise $${a}$. Les tester avec la seconde.`,
solution: r`Soit $n$ l'ordre de $x$. L'ordre de $x^k$ est $\frac{n}{n \wedge k}$.

• $x^{${a}}$ est d'ordre $${u}$ : $n = ${u}d$ avec $d = n \wedge ${a}$, diviseur de $${a}$. Valeurs possibles : $${A.join(' ; ')}$.

• $x^{${b}}$ est d'ordre $${v}$ : de même, valeurs possibles : $${B.join(' ; ')}$.

La seule valeur commune est $n = ${n}$.`
});
}
};
const grpColliers = () => {
const p = pick([3, 5, 7, 4]), k = rnd(2, p === 7 ? 3 : p === 5 ? 4 : 6), tot = p === 4 ? (k ** 4 + k ** 2 + 2 * k) / 4 : (k ** p + (p - 1) * k) / p;
return exo({
title: 'Compter des colliers à rotation près', skill: 'Compter les orbites d\'une action de groupe',
statement: r`Un collier est formé de $${p}$ perles régulièrement espacées sur un cercle, chacune d'une couleur choisie parmi $${k}$. Deux colliers sont identiques si une rotation transforme l'un en l'autre.

On admet que le nombre de colliers différents est $\frac{1}{${p}}\sum_{r} F(r)$ : on ajoute, pour chacune des $${p}$ rotations $r$, le nombre $F(r)$ de coloriages qu'elle laisse inchangés.

**Combien y a-t-il de colliers différents ?**`,
answer: String(tot), placeholder: 'Un entier', hint1: r`L'identité laisse inchangés les $${k}^${p}$ coloriages. Étudier ensuite chaque autre rotation.`, hint2: r`Un coloriage est inchangé par $r$ si la couleur est constante sur chaque cycle de $r$ : $F(r) = ${k}^{c}$, où $c$ est le nombre de cycles de $r$ sur les perles.`,
solution: p === 4 ? r`Il y a $4$ rotations.

• L'identité laisse inchangés $${k}^4 = ${k ** 4}$ coloriages.

• Le demi-tour forme $2$ cycles de deux perles opposées : $${k}^2 = ${k * k}$ coloriages.

• Les deux quarts de tour forment un seul cycle : $${k}$ coloriages chacun.

Le nombre de colliers est $\frac{${k ** 4} + ${k * k} + 2 \times ${k}}{4} = ${tot}$.` : r`Il y a $${p}$ rotations.

• L'identité laisse inchangés $${k}^${p} = ${nb(k ** p)}$ coloriages.

• Le nombre $${p}$ est premier : chacune des $${p - 1}$ autres rotations forme un seul cycle de $${p}$ perles. Elle laisse inchangés les $${k}$ coloriages d'une seule couleur.

Le nombre de colliers est $\frac{${nb(k ** p)} + ${p - 1} \times ${k}}{${p}} = ${tot}$.`
});
};
const grpManque = () => manque([
{ s: r`$G$ est un groupe, $x$ et $y$ sont deux éléments de $G$.`, c: r`$(xy)^n = x^ny^n$ pour tout $n \in \mathbb{N}$.`, h: [r`$x$ et $y$ commutent.`, r`$x$ et $y$ ont le même ordre.`, r`$G$ est fini.`, r`$x$ est d'ordre $2$.`],
f: [
r`Dans $\mathcal{S}_3$, les transpositions $(1\ 2)$ et $(2\ 3)$ ont le même ordre, et pourtant $(xy)^2 \neq x^2y^2$.`,
r`$\mathcal{S}_3$ est fini. Avec $x = (1\ 2)$ et $y = (2\ 3)$, $x^2y^2 = e$, alors que $xy$ est d'ordre $3$.`,
r`Avec $x = (1\ 2)$, d'ordre $2$, et $y = (2\ 3)$, $x^2y^2 = e$, alors que $xy$ est d'ordre $3$.`
],
p: r`Si $xy = yx$, on réordonne les facteurs. Dans $\mathcal{S}_3$, qui est fini, $x = (1\ 2)$ et $y = (2\ 3)$ ont le même ordre $2$, mais $(xy)^2 \neq x^2y^2 = e$, car $xy$ est un cycle de longueur $3$.` },
{ s: r`$H$ est une partie non vide d'un groupe $G$, stable par la loi de $G$.`, c: r`$H$ est un sous-groupe de $G$.`, h: [r`$H$ est finie.`, r`$G$ est commutatif.`, r`$H$ contient l'élément neutre.`, r`$G$ n'est pas fini.`],
f: [
r`$\mathbb{N}$ dans $(\mathbb{Z}, +)$ est stable et le groupe est commutatif, mais $1$ n'a pas d'opposé dans $\mathbb{N}$.`,
r`Il reste à garantir les inverses : $\mathbb{N}$ dans $(\mathbb{Z}, +)$ est stable et contient $0$, sans être un sous-groupe.`,
r`$\mathbb{Z}$ n'est pas fini, et $\mathbb{N}$ y est stable sans être un sous-groupe. Sur quoi doit porter la condition pour faire apparaître les inverses ?`
],
p: r`Si $H$ est finie et $x \in H$, les puissances de $x$ se répètent, donc une puissance de $x$ est égale à $x^{-1}$. Sinon, $\mathbb{N}$ dans $(\mathbb{Z}, +)$ est stable et contient $0$, mais n'est pas un sous-groupe.` },
{ s: r`$x$ et $y$ commutent, sont d'ordres $m$ et $n$.`, c: r`$xy$ est d'ordre $mn$.`, h: [r`$m$ et $n$ sont premiers entre eux.`, r`$m$ et $n$ sont différents.`, r`$x$ et $y$ sont différents.`, r`$m$ et $n$ sont premiers.`],
f: [
r`Dans $\mathbb{Z}/4\mathbb{Z}$, $\overline{1}$ est d'ordre $4$ et $\overline{2}$ d'ordre $2$, mais leur somme est d'ordre $4$, et non $8$.`,
r`Avec $x$ d'ordre $5$ et $y = x^{-1}$, on a $x \neq y$, mais $xy = e$ est d'ordre $1$.`,
r`Avec $x$ d'ordre $5$ et $y = x^{-1}$, les deux ordres sont le nombre premier $5$, mais $xy = e$.`
],
p: r`Avec $y = x^{-1}$, on a $xy = e$, d'ordre $1$. Si $x$ est d'ordre $5$, les ordres $m = n = 5$ sont des nombres premiers, et $x \neq y$. Des ordres différents ne suffisent pas non plus : dans $\mathbb{Z}/4\mathbb{Z}$, $\overline{1}$ est d'ordre $4$, $\overline{2}$ d'ordre $2$, et leur somme est d'ordre $4$.` },
{ s: r`$G$ est un groupe fini d'ordre $n$.`, c: r`Pour tout diviseur $d$ de $n$, $G$ a un sous-groupe d'ordre $d$.`, h: [r`$G$ est cyclique.`, r`$n$ est pair.`, r`$d$ est différent de $1$ et de $n$.`, r`$G$ n'est pas commutatif.`],
f: [
r`$\mathcal{A}_4$ est d'ordre $12$, un nombre pair, et il n'a pas de sous-groupe d'ordre $6$.`,
r`Les cas $d = 1$ et $d = n$ sont évidents, mais les autres posent problème : $\mathcal{A}_4$, d'ordre $12$, n'a pas de sous-groupe d'ordre $6$.`,
r`$\mathcal{A}_4$ n'est pas commutatif, et il n'a pas de sous-groupe d'ordre $6$ alors que $6$ divise $12$.`
],
p: r`Le théorème de Lagrange dit seulement que l'ordre d'un sous-groupe **divise** $n$. Sa réciproque est fausse en général : $\mathcal{A}_4$, d'ordre $12$, n'a pas de sous-groupe d'ordre $6$.` }
], 'Tester la conclusion dans un petit groupe : $\\mathcal{S}_3$, $\\mathbb{Z}/4\\mathbb{Z}$, ou $\\mathbb{Z}$.', 'Deux transpositions de $\\mathcal{S}_3$, ou un élément et son inverse, sont de bons candidats.');
const grpRefuter = () => refuter([
{ a: 'Tous les groupes à quatre éléments sont isomorphes.', o: [r`$\mathbb{Z}/4\mathbb{Z}$ et $\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}$`, r`$\mathbb{Z}/4\mathbb{Z}$ et les rotations du plan qui conservent un carré`, r`$\mathbb{Z}/4\mathbb{Z}$ et les racines quatrièmes de l'unité`, r`$\mathbb{Z}/4\mathbb{Z}$ et $\mathbb{Z}/3\mathbb{Z}$`],
f: [
r`Ces rotations sont les puissances de la rotation d'angle $\frac{\pi}{2}$ : ce groupe est cyclique, isomorphe au premier.`,
r`Les racines quatrièmes de l'unité sont les puissances de $i$ : ce groupe est cyclique, isomorphe au premier.`,
r`$\mathbb{Z}/3\mathbb{Z}$ n'a que trois éléments : l'hypothèse n'est pas vérifiée.`
],
p: r`Le premier a un élément d'ordre $4$. Dans le second, tout élément $x$ vérifie $2x = 0$. Les rotations du carré et les racines quatrièmes de l'unité forment, eux, des groupes cycliques d'ordre $4$.` },
{ a: 'Un groupe dont tous les sous-groupes stricts sont commutatifs est commutatif.', o: [r`$\mathcal{S}_3$`, r`$\mathcal{S}_4$`, r`$\mathbb{Z}/6\mathbb{Z}$`, r`$\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}$`],
f: [
r`$\mathcal{S}_4$ n'est pas commutatif, mais il a des sous-groupes stricts qui ne le sont pas non plus : l'hypothèse n'est pas vérifiée.`,
r`Ce groupe est commutatif : il vérifie l'affirmation au lieu de la contredire.`,
r`Ce groupe est commutatif, même s'il n'est pas cyclique : il vérifie l'affirmation.`
],
p: r`Par le théorème de Lagrange, un sous-groupe strict de $\mathcal{S}_3$ a $1$, $2$ ou $3$ éléments : il est cyclique, donc commutatif. Pourtant $\mathcal{S}_3$ ne l'est pas. $\mathcal{S}_4$ ne convient pas : il contient une copie de $\mathcal{S}_3$.` },
{ a: 'Le produit de deux éléments d\'ordre 2 est d\'ordre 2 ou 1.', o: [r`$(1\ 2)$ et $(2\ 3)$ dans $\mathcal{S}_3$`, r`$(1\ 2)$ et $(3\ 4)$ dans $\mathcal{S}_4$`, r`$(1\ 2)$ et $(1\ 2)$ dans $\mathcal{S}_3$`, r`$(1\ 2\ 3)$ et $(1\ 2)$ dans $\mathcal{S}_3$`],
f: [
r`Ces deux transpositions n'ont aucun élément commun, elles commutent : leur produit est d'ordre $2$.`,
r`Le produit d'une transposition par elle-même est l'identité, d'ordre $1$ : l'affirmation est vérifiée.`,
r`$(1\ 2\ 3)$ est d'ordre $3$ : l'hypothèse demande deux éléments d'ordre $2$.`
],
p: r`$(1\ 2)(2\ 3) = (1\ 2\ 3)$ est d'ordre $3$. Pour $(1\ 2)$ et $(3\ 4)$, qui commutent, le produit est d'ordre $2$. Enfin, $(1\ 2\ 3)$ n'est pas d'ordre $2$ : l'hypothèse n'est pas vérifiée.` },
{ a: 'La réunion de deux sous-groupes est un sous-groupe.', o: [r`$2\mathbb{Z}$ et $3\mathbb{Z}$ dans $(\mathbb{Z}, +)$`, r`$2\mathbb{Z}$ et $4\mathbb{Z}$ dans $(\mathbb{Z}, +)$`, r`$\{0\}$ et $5\mathbb{Z}$ dans $(\mathbb{Z}, +)$`, r`$\mathbb{Z}$ et $3\mathbb{Z}$ dans $(\mathbb{Z}, +)$`],
f: [
r`$4\mathbb{Z}$ est contenu dans $2\mathbb{Z}$ : la réunion est $2\mathbb{Z}$, qui est un sous-groupe.`,
r`La réunion est $5\mathbb{Z}$, qui est un sous-groupe. Il faut deux sous-groupes dont aucun ne contient l'autre.`,
r`$3\mathbb{Z}$ est contenu dans $\mathbb{Z}$ : la réunion est $\mathbb{Z}$ tout entier, qui est un sous-groupe.`
],
p: r`$2$ et $3$ sont dans la réunion, mais $2 + 3 = 5$ n'y est pas. Dans les autres exemples, l'un des sous-groupes contient l'autre : la réunion est le plus grand des deux.` }
], 'Vérifier l\'hypothèse de l\'affirmation sur chaque exemple.', 'Calculer ensuite l\'ordre des éléments, ou chercher deux éléments dont le produit sort de l\'ensemble.');
const grpJuger = (n) => juger({
titre: 'Groupes : juger des affirmations', sujet: r`$G$ est un groupe fini d'ordre $n$, d'élément neutre $e$.`,
indice: r`Tester sur $\mathcal{S}_3$ et sur $\mathbb{Z}/n\mathbb{Z}$.`, indice2: r`Le théorème de Lagrange donne une condition nécessaire sur l'ordre d'un sous-groupe, pas une condition suffisante.`
}, [
[r`$x^n = e$ pour tout $x \in G$.`, r`L'ordre de $x$ divise $n$, d'après le théorème de Lagrange.`],
[r`Si $n$ est premier, alors $G$ est cyclique.`, r`Tout élément différent de $e$ a un ordre qui divise $n$ et n'est pas $1$ : son ordre est $n$, et il engendre $G$.`],
[r`$x$ et $x^{-1}$ ont le même ordre.`, r`$(x^{-1})^k = (x^k)^{-1}$ : l'un vaut $e$ si et seulement si l'autre vaut $e$.`],
[r`$(xy)^{-1} = y^{-1}x^{-1}$ pour tous $x, y \in G$.`, r`$xyy^{-1}x^{-1} = e$. L'ordre des facteurs s'inverse.`],
[r`L'intersection de deux sous-groupes de $G$ est un sous-groupe de $G$.`, r`Elle contient $e$ et elle est stable par produit et par inverse.`],
[r`$xy$ et $yx$ ont le même ordre.`, r`$yx = x^{-1}(xy)x$ : ces deux éléments sont conjugués.`]
], [
[r`Si $d$ divise $n$, alors $G$ a un élément d'ordre $d$.`, r`Faux avec $d = n$ si $G$ n'est pas cyclique : $\mathcal{S}_3$ n'a aucun élément d'ordre $6$.`],
[r`Si tous les éléments de $G$ sont d'ordre au plus $3$, alors $G$ est commutatif.`, r`Faux : dans $\mathcal{S}_3$, les ordres sont $1$, $2$ et $3$.`],
[r`$(xy)^2 = x^2y^2$ pour tous $x, y \in G$.`, r`Cette égalité équivaut à $xy = yx$ : elle est fausse si $G$ n'est pas commutatif.`],
[r`L'ordre de $xy$ est toujours le ppcm des ordres de $x$ et de $y$.`, r`Dans $\mathcal{S}_3$, $(1\ 2)(2\ 3)$ est d'ordre $3$, alors que les deux facteurs sont d'ordre $2$.`],
[r`Un cycle de longueur $4$ est une permutation paire.`, r`Il est produit de $3$ transpositions : sa signature est $-1$.`],
[r`Si $H$ est un sous-groupe de $G$ et si $xy \in H$, alors $x \in H$ et $y \in H$.`, r`Avec $x \notin H$ et $y = x^{-1}$, on a $xy = e \in H$.`]
], n);
const grpOrdre = () => pick([
() => preuve('noyau et injectivité', r`Soit $f : G \to G'$ un morphisme de groupes, avec $\ker f = \{e\}$. On veut démontrer que $f$ est injectif.`, [
r`Soit $x$ et $y$ deux éléments de $G$ tels que $f(x) = f(y)$.`, r`On multiplie cette égalité à droite par $f(y)^{-1}$ : $f(x)f(y)^{-1} = e'$.`, r`Comme $f$ est un morphisme, le membre de gauche est $f(xy^{-1})$, donc $f(xy^{-1}) = e'$.`, r`Cela signifie que $xy^{-1} \in \ker f = \{e\}$.`, r`Donc $xy^{-1} = e$, c'est-à-dire $x = y$ : $f$ est injectif.`
], 'On transforme une égalité entre deux images en une appartenance au noyau.'),
() => preuve('théorème de Lagrange', r`Soit $H$ un sous-groupe d'un groupe fini $G$. On veut démontrer que l'ordre de $H$ divise l'ordre de $G$.`, [
r`On définit sur $G$ la relation : $x \sim y$ si $x^{-1}y \in H$. Comme $H$ est un sous-groupe, c'est une relation d'équivalence.`, r`La classe de $x$ pour cette relation est l'ensemble $xH = \{xh \mid h \in H\}$.`, r`L'application $h \mapsto xh$ est une bijection de $H$ sur $xH$, donc cette classe a autant d'éléments que $H$.`, r`Les classes d'équivalence forment une partition de $G$ : si elles sont $k$, toutes de même cardinal, alors $|G| = k|H|$.`, r`Cette dernière égalité montre que $|H|$ divise $|G|$.`
], 'La preuve repose sur deux faits : les classes forment une partition, et elles ont toutes le même nombre d\'éléments.'),
() => preuve('sous-groupes de Z', r`Soit $H$ un sous-groupe de $(\mathbb{Z}, +)$, différent de $\{0\}$. On veut démontrer qu'il existe $n \ge 1$ tel que $H = n\mathbb{Z}$.`, [
r`$H$ contient un entier non nul et son opposé, donc au moins un entier strictement positif. On note $n$ le plus petit d'entre eux.`, r`Tous les multiples de cet entier $n$ sont dans $H$, car $H$ est stable par addition et par passage à l'opposé : $n\mathbb{Z} \subset H$.`, r`Pour l'inclusion inverse, soit $a \in H$. On écrit la division euclidienne $a = nq + r$ avec $0 \le r < n$.`, r`Alors $r = a - nq$ est dans $H$, comme différence de deux éléments de $H$.`, r`Or $r < n$, et $n$ est le plus petit élément strictement positif de $H$ : donc $r = 0$, et $a \in n\mathbb{Z}$.`
], 'Une division euclidienne, et la minimalité de $n$ appliquée au reste : c\'est un raisonnement à retenir en arithmétique.'),
() => preuve('signature d\'une transposition', r`On admet que la signature $\varepsilon : \mathcal{S}_n \to \{-1 ; 1\}$ est un morphisme et que $\varepsilon((1\ 2)) = -1$. Soit $\tau = (a\ b)$ une transposition quelconque. On veut démontrer que $\varepsilon(\tau) = -1$.`, [
r`On choisit une permutation $\sigma \in \mathcal{S}_n$ telle que $\sigma(1) = a$ et $\sigma(2) = b$.`, r`On vérifie que $\sigma\,(1\ 2)\,\sigma^{-1}$ échange $a$ et $b$ et fixe tous les autres éléments : c'est $\tau$.`, r`On applique $\varepsilon$ à cette égalité. Comme $\varepsilon$ est un morphisme, $\varepsilon(\tau) = \varepsilon(\sigma) \times \varepsilon((1\ 2)) \times \varepsilon(\sigma)^{-1}$.`, r`Dans $\{-1 ; 1\}$, la multiplication est commutative : les facteurs $\varepsilon(\sigma)$ et $\varepsilon(\sigma)^{-1}$ se simplifient.`, r`Il reste $\varepsilon(\tau) = \varepsilon((1\ 2)) = -1$.`
], r`Deux permutations conjuguées ont la même signature. Conjuguer un cycle revient à renommer ses éléments.`)
])();
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_capes-07'(tier) {
return tire(tier, {
1: [grpPuissance, grpGrande, grpTranspos],
2: [grpTable, grpNbOrdre, grpCritique, grpRefuter],
3: [grpMorphismes, grpSousGroupes, grpCritique, grpManque, grpRefuter, () => grpJuger(4), grpOrdre],
4: [grpRetrouver, grpColliers, grpRectifier, () => grpJuger(5), grpOrdre]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["capes-07"] = "4a2ea8";
