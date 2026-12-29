// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures2nde.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementsLycee.js, js/familles/2N1.js, js/familles/2N2.js, js/familles/2N3.js, js/familles/2N4.js, js/familles/2N5.js, js/familles/2A1.js, js/familles/2A2.js, js/familles/2A3.js, js/familles/2G1.js, js/familles/2G2.js, js/familles/2G3.js, js/familles/2S1.js, js/familles/2S2.js, js/familles/2S3.js, js/familles/2S4.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_2nd_factorTex(n) {
const parts = [];
let m = n;
for (let p = 2; p * p <= m; p++) {
let e = 0;
while (m % p === 0) { m /= p; e++; }
if (e) parts.push(e === 1 ? `${p}` : `${p}^${e}`);
}
if (m > 1) parts.push(`${m}`);
return parts.join(' \\times ');
},
gen_2N1(tier) {
const xq = this._lyX('2N1', tier, [1, 2, 0, 0][tier - 1]);
if (xq) return xq;
const t4 = tier === 4 ? Math.random() : 1;
if (t4 < 0.62) return this[this.randChoice(['_x2N1rac', '_x2N1tiers', '_x2N1somme', '_x2N1imp'])]();
if (t4 < 0.69) return this._x2N1lots();
const NN = '$\\mathbb{N}$';
const ZZ = '$\\mathbb{Z}$';
const DD = '$\\mathbb{D}$';
const QQ = '$\\mathbb{Q}$';
const RQ = '$\\mathbb{R} \\setminus \\mathbb{Q}$';
if (tier === 1) {
const fam = Math.random();
if (fam < 0.25) return this._x2N1app();
if (fam < 0.5) return this._x2N1ops();
const kind = this.randInt(0, 6);
let expr;
let simp;
let ans;
let exp;
if (kind === 0) {
const q = this.randInt(2, 9);
const r = this.randInt(2, 12);
expr = `${q * r} \\div ${q}`;
simp = `${r}`;
ans = NN;
exp = `$${q * r} \\div ${q} = ${r}$ est un entier naturel.`;
} else if (kind === 1) {
const q = this.randInt(2, 9);
const r = this.randInt(2, 12);
expr = `-${q * r} \\div ${q}`;
simp = `-${r}`;
ans = ZZ;
exp = `$-${q * r} \\div ${q} = -${r}$ est un entier relatif négatif, donc pas un entier naturel.`;
} else if (kind === 2) {
const d = this.randChoice([4, 8, 20, 25, 40, 16, 50]);
let n = this.randInt(1, 3 * d);
while (this.gcd(n, d) !== 1 || n % d === 0) n = this.randInt(1, 3 * d);
const sign = this.randChoice([1, -1]);
expr = (sign < 0 ? '-' : '') + `\\frac{${n}}{${d}}`;
simp = this.dec(sign * n / d);
ans = DD;
exp = `$${expr} = ${simp}$ s'écrit avec un nombre fini de chiffres après la virgule : c'est un décimal non entier.`;
} else if (kind === 3) {
const d = this.randChoice([3, 6, 7, 9, 11, 12, 15]);
let n = this.randInt(1, 3 * d);
while (this.gcd(n, d) !== 1 || n % d === 0) n = this.randInt(1, 3 * d);
expr = `\\frac{${n}}{${d}}`;
simp = `\\frac{${n}}{${d}}`;
ans = QQ;
let rest = n % d;
let digs = '';
for (let i = 0; i < 6; i += 1) {
rest *= 10;
digs += String(Math.floor(rest / d));
rest %= d;
}
exp = `La division de $${n}$ par $${d}$ ne s'arrête jamais (les mêmes restes reviennent) : $\\frac{${n}}{${d}} = ${Math.floor(n / d)}{,}${digs}\\dots$ a une écriture décimale illimitée et périodique. C'est un rationnel non décimal.`;
} else if (kind === 4) {
const r = this.randInt(2, 15);
expr = `\\sqrt{${r * r}}`;
simp = `${r}`;
ans = NN;
exp = `$\\sqrt{${r * r}} = ${r}$ car $${r}^2 = ${r * r}$ : c'est un entier naturel.`;
} else if (kind === 5) {
const r = this.randInt(2, 12);
expr = `-\\sqrt{${r * r}}`;
simp = `-${r}`;
ans = ZZ;
exp = `$-\\sqrt{${r * r}} = -${r}$ est un entier relatif négatif.`;
} else {
let n = this.randInt(2, 60);
while (Number.isInteger(Math.sqrt(n))) n = this.randInt(2, 60);
expr = `\\sqrt{${n}}`;
simp = `\\sqrt{${n}}`;
ans = RQ;
exp = `$${n}$ n'est pas un carré parfait, donc $\\sqrt{${n}}$ est irrationnel.`;
}
return this.makeMcq('2N1', 1, 'Plus petit ensemble de nombres',
'Identifier le plus petit ensemble auquel appartient un réel',
`Quel est le plus petit ensemble de nombres auquel appartient $A = ${expr}$ ?`,
ans, [NN, ZZ, DD, QQ, RQ].filter((s) => s !== ans),
"Simplifie d'abord le nombre sous sa forme la plus simple.",
'Rappelle-toi la chaîne des inclusions : $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{D} \\subset \\mathbb{Q} \\subset \\mathbb{R}$.',
`On a $A = ${simp}$. ${exp} Le plus petit ensemble est donc ${ans}.`
);
}
if (tier === 2) {
const b = this.randChoice([2, 3, 5, 6, 7, 10, 11, 13]);
if (Math.random() < 0.55) {
const a = this.randInt(2, 9);
const N = a * a * b;
return this._xa([`(${a};${b})`, 'Écrire le résultat sous la forme $a\\sqrt{b}$ et le saisir, par exemple 3√2 (touche √ ou « sqrt »), ou saisir le couple (a ; b), par exemple (3;2).', [this._xsq(a, b)]], '2N1', 2, 'Simplification de radicaux',
'Extraire les carrés parfaits d\'une racine carrée',
`Écrire sous la forme $a\\sqrt{b}$ (avec $a$ et $b$ entiers, $b$ le plus petit possible) : $\\sqrt{${N}}$.`,
`$${a}\\sqrt{${b}}$`,
[`$${2 * a}\\sqrt{${b}}$`, `$${b}\\sqrt{${a}}$`, `$${a * a}\\sqrt{${b}}$`, `$${a + 1}\\sqrt{${b}}$`, `$${b}\\sqrt{${a * a}}$`],
`Cherche le plus grand carré parfait qui divise ${N}.`,
`Remarque que $${N} = ${a * a} \\times ${b} = ${a}^2 \\times ${b}$.`,
`$\\sqrt{${N}} = \\sqrt{${a}^2 \\times ${b}} = \\sqrt{${a}^2} \\times \\sqrt{${b}} = ${a}\\sqrt{${b}}$.`
);
}
const p = this.randInt(1, 5);
let q = this.randInt(2, 6);
while (q === p) q = this.randInt(2, 6);
const sg = this.randChoice([1, -1]);
const r = p + sg * q;
const res = r === 0 ? '0' : (r === 1 ? `\\sqrt{${b}}` : r === -1 ? `-\\sqrt{${b}}` : `${r}\\sqrt{${b}}`);
const t1 = p === 1 ? `\\sqrt{${b}}` : `\\sqrt{${p * p * b}}`;
const t2 = `\\sqrt{${q * q * b}}`;
const s1 = p === 1 ? `\\sqrt{${b}}` : `${p}\\sqrt{${b}}`;
const wrong = (k) => (k === 1 ? `$\\sqrt{${b}}$` : k === -1 ? `$-\\sqrt{${b}}$` : k === 0 ? null : `$${k}\\sqrt{${b}}$`);
return this._xa([String(r), `Le résultat s'écrit $a\\sqrt{${b}}$ : saisir l'entier relatif $a$, ou directement $a\\sqrt{${b}}$ (touche √ ou « sqrt »).`, [this._xsq(r, b)]], '2N1', 2, 'Somme de radicaux',
'Simplifier puis réduire une somme de racines carrées',
`Écrire sous la forme $a\\sqrt{${b}}$ : $B = ${t1} ${sg > 0 ? '+' : '-'} ${t2}$.`,
`$${res}$`,
[`$\\sqrt{${p * p * b + sg * q * q * b > 0 ? p * p * b + sg * q * q * b : q * q * b - p * p * b}}$`, wrong(p * q), wrong(r + 1), wrong(r - 1), wrong(-r)],
'Simplifie chaque racine séparément avant d\'additionner.',
`$${t2} = \\sqrt{${q * q} \\times ${b}} = ${q}\\sqrt{${b}}$.`,
`$${t2} = \\sqrt{${q * q} \\times ${b}} = ${q}\\sqrt{${b}}$, donc $B = ${s1} ${sg > 0 ? '+' : '-'} ${q}\\sqrt{${b}} = (${p} ${sg > 0 ? '+' : '-'} ${q})\\sqrt{${b}} = ${res}$. Attention : $\\sqrt{a} + \\sqrt{b} \\neq \\sqrt{a + b}$ en général.`
);
}
if (tier === 3 || (tier === 4 && t4 < 0.73)) {
const decDens = [8, 16, 20, 25, 32, 40, 50, 80, 125];
const nonDecDens = [6, 12, 14, 15, 21, 24, 30, 35, 18, 22, 28, 45];
const irr = (d) => {
let n = this.randInt(1, 2 * d);
while (this.gcd(n, d) !== 1) n = this.randInt(1, 2 * d);
return n;
};
const findNot = Math.random() < 0.4;
const goodPool = findNot ? nonDecDens : decDens;
const badPool = findNot ? decDens : nonDecDens;
const dg = this.randChoice(goodPool);
const ng = irr(dg);
const bads = this.pickDistinct(badPool, 3).map((d) => [irr(d), d]);
const fr = (n, d) => `$\\frac{${n}}{${d}}$`;
const descr = (d) => `$${d} = ${this._2nd_factorTex(d)}$`;
const badTxt = bads.slice(0, 3).map(([, d]) => descr(d)).join(', ');
const sol = findNot
? `Toutes les fractions proposées sont irréductibles. Le dénominateur ${descr(dg)} contient un facteur premier autre que 2 et 5, donc $\\frac{${ng}}{${dg}}$ n'est pas décimal. Les autres dénominateurs (${badTxt}) ne contiennent que des facteurs 2 et 5.`
: `Toutes les fractions proposées sont irréductibles. Le dénominateur ${descr(dg)} ne contient que les facteurs premiers 2 et 5, donc $\\frac{${ng}}{${dg}} = ${this.dec(ng / dg, 6)}$ est décimal. Les autres dénominateurs (${badTxt}) contiennent un facteur premier différent de 2 et de 5.`;
return this.makeMcq('2N1', tier, 'Caractérisation des nombres décimaux',
'Reconnaître un décimal par les facteurs premiers du dénominateur',
findNot
? '**Pour aller plus loin** : laquelle des fractions irréductibles suivantes n\'est PAS un nombre décimal ?'
: '**Pour aller plus loin** : laquelle des fractions irréductibles suivantes est un nombre décimal ?',
fr(ng, dg), bads.map(([n, d]) => fr(n, d)),
'Une fraction irréductible est décimale si et seulement si son dénominateur n\'a pas d\'autres facteurs premiers que 2 et 5.',
'Décompose chaque dénominateur en produit de facteurs premiers.',
sol
);
}
if (t4 < 0.78) {
const primes = [2, 3, 5, 7, 11];
let n = 1;
const exps = {};
const k = this.randInt(3, 5);
for (let i = 0; i < k; i++) {
const p = this.randChoice(primes.slice(0, 4));
n *= p;
exps[p] = (exps[p] || 0) + 1;
}
if (n < 30) { n *= 3; exps[3] = (exps[3] || 0) + 1; }
const correct = `$${this._2nd_factorTex(n)}$`;
const ps = Object.keys(exps).map(Number).sort((a, b) => a - b);
const alt = (f) => '$' + ps.map((p) => { const e = f(p); return e === 1 ? `${p}` : `${p}^${e}`; }).join(' \\times ') + '$';
const d1 = alt((p) => exps[p] + (p === ps[0] ? 1 : 0));
const d2 = alt((p) => (exps[p] > 1 && p === ps[ps.length - 1] ? exps[p] - 1 : exps[p] + (p === ps[ps.length - 1] ? 1 : 0)));
const d3 = ps.length > 1 ? alt((p) => exps[ps[ps.length - 1 - ps.indexOf(p)]]) : `$${ps[0] * ps[0]}^${exps[ps[0]]}$`;
const d4 = alt((p) => (p === ps[0] && exps[p] > 1 ? exps[p] - 1 : exps[p] + 2 * (p === ps[0] ? 1 : 0)));
return this._xa([`(${exps[2] || 0};${exps[3] || 0};${exps[5] || 0};${exps[7] || 0})`, 'Écrire la décomposition sous la forme $2^a \\times 3^b \\times 5^c \\times 7^d$ (exposants éventuellement nuls) et saisir (a ; b ; c ; d).'], '2N1', 4, 'Décomposition en facteurs premiers',
'Décomposer un entier en produit de facteurs premiers',
`*Pour aller plus loin (rappel du collège).* Quelle est la décomposition en produit de facteurs premiers de $${n}$ ?`,
correct, [d1, d2, d3, d4],
'Divise successivement par 2, puis 3, puis 5, puis 7… tant que c\'est possible.',
'Vérifie en recalculant le produit obtenu.',
`Par divisions successives : $${n} = ${this._2nd_factorTex(n)}$.`
);
}
const common = this.randChoice([6, 10, 12, 14, 15, 18, 21, 30]);
let a = this.randInt(2, 13);
let b = this.randInt(2, 13);
while (this.gcd(a, b) !== 1 || a === b) { a = this.randInt(2, 13); b = this.randInt(2, 13); }
const A = a * common;
const B = b * common;
const p0 = [2, 3, 5, 7].find((p) => common % p === 0);
return this.makeMcq('2N1', 4, 'Fraction irréductible',
'Simplifier une fraction en divisant par des diviseurs communs',
`Écrire la fraction suivante sous forme irréductible : $\\frac{${A}}{${B}} = \\ldots$`,
`$\\frac{${a}}{${b}}$`,
[`$${this.frac(b, a)}$`, `$${this.frac(2 * a, b)}$`, `$${this.frac(a + 1, b)}$`, `$${this.frac(a, b + 1)}$`, `$${this.frac(a, 2 * b)}$`, `$${this.frac(A, b)}$`, `$${this.frac(a + b, b)}$`, `$${this.frac(a, a + b)}$`, `$${this.frac(a * b, a + b)}$`].filter((o) => !/^\$-?\d+\$$/.test(o)),
'Cherche un diviseur commun au numérateur et au dénominateur (critères de divisibilité par $2$, $3$, $5$…), divise les deux par ce nombre, et recommence jusqu\'à ce qu\'ils n\'aient plus de diviseur commun autre que $1$.',
`$${A}$ et $${B}$ sont tous les deux divisibles par $${p0}$ : $\\frac{${A}}{${B}} = \\frac{${A / p0}}{${B / p0}} = \\ldots$ : continue avec un autre diviseur commun.`,
`Le plus grand diviseur commun est $${common}$ : $${A} = ${common} \\times ${a}$ et $${B} = ${common} \\times ${b}$, donc $\\frac{${A}}{${B}} = \\frac{${a}}{${b}}$, irréductible car ${a} et ${b} n'ont pas de diviseur commun autre que 1.`
);
},
_xsq(k, m) {
if (m === 1 || k === 0) return String(k);
return `${k === 1 ? '' : k === -1 ? '-' : k}√${m}`;
},
_x2N1nb(lv) {
if (lv === 0 || lv === 1) {
const k = this.randInt(2, 15);
const s = lv === 1 ? '-' : '';
if (Math.random() < 0.5) return { tex: `${s}${k}`, lv, val: `${s}${k}` };
return { tex: `${s}\\sqrt{${k * k}}`, lv, val: `${s}${k}` };
}
if (lv === 2 || lv === 3) {
const d = lv === 2 ? this.randChoice([4, 5, 8, 20, 25]) : this.randChoice([3, 6, 7, 9, 11]);
let n = this.randInt(1, 2 * d);
while (this.gcd(n, d) !== 1) n = this.randInt(1, 2 * d);
const s = Math.random() < 0.4 ? '-' : '';
if (lv === 2) return { tex: `${s}\\frac{${n}}{${d}}`, lv, val: `${s}${this.dec(n / d)}` };
return { tex: `${s}\\frac{${n}}{${d}}`, lv, val: null };
}
if (Math.random() < 0.2) return { tex: '\\pi', lv: 4, val: null };
let m = this.randInt(2, 50);
while (Number.isInteger(Math.sqrt(m))) m = this.randInt(2, 50);
return { tex: `\\sqrt{${m}}`, lv: 4, val: null };
},
_x2N1app() {
const S = ['\\mathbb{N}', '\\mathbb{Z}', '\\mathbb{D}', '\\mathbb{Q}', '\\mathbb{R}', '\\mathbb{R} \\setminus \\mathbb{Q}'];
const nom = ['un entier naturel', 'un entier relatif négatif', 'un décimal non entier', 'un rationnel non décimal', 'un irrationnel'];
const l1 = this.randInt(0, 4);
let l2 = this.randInt(0, 4);
while (l2 === l1) l2 = this.randInt(0, 4);
const xs = [this._x2N1nb(l1), this._x2N1nb(l2)];
const inS = (x, s) => (s === 5 ? x.lv === 4 : x.lv <= s);
const st = [];
xs.forEach((x, i) => {
[0, 1, 2, 3, 5].forEach((s) => {
const v = inS(x, s);
st.push({ txt: `$${x.tex} \\in ${S[s]}$`, ok: v, key: `${i}-${s}`, kind: 'app' });
st.push({ txt: `$${x.tex} \\notin ${S[s]}$`, ok: !v, key: `${i}-${s}`, kind: 'napp' });
});
});
for (let a = 0; a <= 5; a += 1) {
for (let b = 0; b <= 5; b += 1) {
if (a === b) continue;
let v;
if (a === 5) v = b === 4;
else if (b === 5) v = false;
else v = a <= b;
st.push({ txt: `$${S[a]} \\subset ${S[b]}$`, ok: v, key: `i${a}-${b}`, kind: 'inc' });
}
}
const kinds = ['app', 'napp', 'inc'].filter((k) => st.some((e) => e.ok && e.kind === k));
const kd = this.randChoice(kinds);
const good = this.randChoice(st.filter((e) => e.ok && e.kind === kd));
const faux = st.filter((e) => !e.ok && e.key !== good.key);
const pool = [
...this.shuffleArray(faux.filter((e) => e.kind !== 'inc')).slice(0, 2),
...this.shuffleArray(faux.filter((e) => e.kind === 'inc')),
...this.shuffleArray(faux.filter((e) => e.kind !== 'inc')).slice(2)
];
const bad = [];
pool.forEach((e) => {
if (bad.length < 3 && !bad.some((f) => f.key === e.key || f.txt === e.txt)) bad.push(e);
});
const desc = xs.map((x) => {
const eg = x.val !== null && x.val !== x.tex ? ` = ${x.val}` : '';
const sm = x.lv === 4 ? `il appartient à $${S[5]}$ et à $${S[4]}$, mais pas à $${S[3]}$` : `son plus petit ensemble est $${S[x.lv]}$`;
return `$${x.tex}${eg}$ est ${nom[x.lv]} : ${sm}.`;
}).join(' ');
return this.makeMcq('2N1', 1, 'Appartenance et inclusion',
'Utiliser les symboles $\\in$, $\\notin$ et $\\subset$ avec les ensembles de nombres',
`On s'intéresse aux nombres $${xs[0].tex}$ et $${xs[1].tex}$ et aux ensembles de nombres. Parmi les affirmations suivantes, laquelle est vraie ?`,
good.txt, bad.map((e) => e.txt),
'Pour chaque nombre, cherche le plus petit ensemble auquel il appartient ; pour une inclusion, demande-toi si tout élément du premier ensemble est dans le second.',
'Un nombre appartient à son plus petit ensemble et à tous ceux qui le contiennent : $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{D} \\subset \\mathbb{Q} \\subset \\mathbb{R}$ ; $\\mathbb{R} \\setminus \\mathbb{Q}$ ne contient que les irrationnels.',
`${desc} Avec la chaîne $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{D} \\subset \\mathbb{Q} \\subset \\mathbb{R}$, et sachant que $\\mathbb{R} \\setminus \\mathbb{Q}$ contient exactement les irrationnels, la seule affirmation vraie est ${good.txt}.`
);
},
_x2N1ops() {
const S = ['\\mathbb{N}', '\\mathbb{Z}', '\\mathbb{D}', '\\mathbb{Q}', '\\mathbb{R}', '\\mathbb{R} \\setminus \\mathbb{Q}', '\\varnothing'];
const cas = [];
for (let a = 0; a <= 4; a += 1) {
for (let b = a + 1; b <= 4; b += 1) {
cas.push([a, b, '\\cap', a, `$${S[a]} \\subset ${S[b]}$ : les éléments communs sont ceux de $${S[a]}$`]);
cas.push([a, b, '\\cup', b, `$${S[a]} \\subset ${S[b]}$ : la réunion est le plus grand des deux ensembles, $${S[b]}$`]);
}
}
for (let a = 0; a <= 3; a += 1) {
cas.push([a, 5, '\\cap', 6, a === 3
? `$${S[5]}$ ne contient aucun rationnel : aucun élément commun avec $\\mathbb{Q}$`
: `$${S[a]} \\subset \\mathbb{Q}$ et $${S[5]}$ ne contient aucun rationnel : aucun élément commun`]);
}
cas.push([3, 5, '\\cup', 4, 'tout réel est soit rationnel, soit irrationnel']);
cas.push([4, 5, '\\cap', 5, `$${S[5]} \\subset \\mathbb{R}$ : les éléments communs sont les irrationnels`]);
const [a, b, op, r, why] = this.randChoice(cas);
const [p, q] = Math.random() < 0.5 ? [a, b] : [b, a];
const T = (i) => (i === 5 ? `(${S[5]})` : S[i]);
const expr = `${T(p)} ${op} ${T(q)}`;
const dis = this.shuffleArray([0, 1, 2, 3, 4, 5, 6].filter((i) => i !== r));
const other = r === a ? b : (r === b ? a : null);
const pick = other !== null ? [other, ...dis.filter((i) => i !== other)] : dis;
const opNom = op === '\\cap' ? 'intersection' : 'réunion';
return this.makeMcq('2N1', 1, 'Intersection et réunion d\'ensembles de nombres',
'Déterminer l\'intersection ou la réunion de deux ensembles de nombres',
`À quel ensemble est égal $${expr}$ ?`,
`$${S[r]}$`, pick.slice(0, 3).map((i) => `$${S[i]}$`),
`L'intersection $A \\cap B$ contient les éléments communs à $A$ et à $B$ ; la réunion $A \\cup B$ contient les éléments de $A$ ou de $B$.`,
`Ici il s'agit d'une ${opNom} : situe les deux ensembles l'un par rapport à l'autre avec la chaîne $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{D} \\subset \\mathbb{Q} \\subset \\mathbb{R}$${b === 5 ? `, sachant que $${S[5]}$ contient exactement les irrationnels` : ''}.`,
`${why.charAt(0).toUpperCase()}${why.slice(1)}. Donc $${expr} = ${S[r]}$.`
);
},
_x2N1mult() {
const a = this.randInt(3, 19);
let b = this.randInt(40, 500);
while (b % a === 0) b = this.randInt(40, 500);
const q = Math.floor(b / a);
const r = b - a * q;
return this.makeExact('2N1', 1, 'Plus grand multiple inférieur à un entier',
'Utiliser la division euclidienne pour trouver un multiple',
`Quel est le plus grand multiple de $${a}$ inférieur ou égal à $${b}$ ?`,
String(a * q),
'Un multiple de $a$ s\'écrit $k \\times a$ avec $k$ entier.',
`Effectue la division euclidienne de $${b}$ par $${a}$ et garde le quotient entier.`,
`Division euclidienne : $${b} = ${a} \\times ${q} + ${r}$ avec $0 \\le ${r} < ${a}$. Le multiple suivant, $${a} \\times ${q + 1} = ${a * (q + 1)}$, dépasse $${b}$. Le plus grand multiple de $${a}$ inférieur ou égal à $${b}$ est donc $${a} \\times ${q} = ${a * q}$.`,
{ instruction: 'Saisir un nombre entier.' });
},
_x2N1enc() {
const d = this.randChoice([3, 6, 7, 9, 11, 12, 13]);
let n = this.randInt(d + 1, 9 * d);
while (this.gcd(n, d) !== 1) n = this.randInt(d + 1, 9 * d);
const k = this.randChoice([1, 2]);
const A = Math.floor((n * 10 ** k) / d);
const a = A / 10 ** k;
const b = (A + 1) / 10 ** k;
const fr = `\\frac{${n}}{${d}}`;
const amp = k === 1 ? '0{,}1' : '0{,}01';
return this.makeExact('2N1', 1, 'Encadrement décimal d\'un rationnel',
'Encadrer un réel par deux décimaux d\'amplitude donnée',
`On encadre $${fr}$ par deux décimaux d'amplitude $${amp}$ : $a \\le ${fr} < a + ${amp}$, où $a$ s'écrit avec ${k === 1 ? 'un chiffre' : 'deux chiffres'} après la virgule. Donner $a$.`,
this._xd(a),
'Calcule l\'écriture décimale du quotient (division posée).',
`Garde ${k === 1 ? 'un chiffre' : 'deux chiffres'} après la virgule, sans arrondir : c'est une troncature.`,
`$${fr} = ${this.dec(n / d, 6)}\\ldots$ (écriture décimale illimitée). Donc $${this.dec(a)} \\le ${fr} < ${this.dec(b)}$ et $a = ${this.dec(a)}$.`,
{ instruction: 'Saisir un nombre décimal, par exemple 2,35.' });
},
_x2N1pow() {
const base = this.randChoice([2, 3, 5, 10]);
const kind = this.randInt(0, 1);
const P = (e) => (e === 1 ? String(base) : `${base}^{${e}}`);
let st; let n; let h2; let sol;
if (kind === 0) {
const a = this.randNonZero(-6, 9);
const b = this.randNonZero(-6, 9);
const c = this.randNonZero(-6, 9);
n = a + b - c;
st = `\\dfrac{${base}^{${a}} \\times ${base}^{${b}}}{${base}^{${c}}}`;
h2 = `Calcule l'exposant $${a} + ${this.paren(b)} - ${this.paren(c)}$.`;
sol = `$A = \\dfrac{${P(a + b)}}{${P(c)}} = ${base}^{${a + b} - ${this.paren(c)}} = ${base}^{${n}}$, donc $n = ${n}$.`;
} else {
const a = this.randNonZero(-4, 5);
const b = this.randInt(2, 4);
const c = this.randNonZero(-6, 6);
n = a * b + c;
st = `\\left(${base}^{${a}}\\right)^{${b}} \\times ${base}^{${c}}`;
h2 = `Calcule l'exposant $${a} \\times ${b} + ${this.paren(c)}$.`;
sol = `$A = ${P(a * b)} \\times ${P(c)} = ${base}^{${a * b} + ${this.paren(c)}} = ${base}^{${n}}$, donc $n = ${n}$.`;
}
return this.makeExact('2N1', 2, 'Calcul sur les puissances',
'Appliquer les règles de calcul sur les puissances entières relatives',
`Écrire $A = ${st}$ sous la forme $${base}^n$, avec $n$ entier relatif. Donner $n$.`,
String(n),
kind === 0 ? '$a^m \\times a^p = a^{m + p}$ et $\\dfrac{a^m}{a^p} = a^{m - p}$.' : '$(a^m)^p = a^{m \\times p}$ et $a^m \\times a^p = a^{m + p}$.',
h2, sol, { instruction: 'Saisir l\'entier relatif $n$.' });
},
_x2N1dec() {
const i = this.randInt(0, 4);
const j = this.randInt(0, 3);
const d = 2 ** i * 5 ** j;
if ([1, 2, 4, 5, 10, 100, 1000].includes(d)) return this._x2N1dec();
let n = this.randInt(1, 4 * d);
while (this.gcd(n, d) !== 1 || n % d === 0) n = this.randInt(1, 4 * d);
const k = Math.max(i, j);
const mult = 10 ** k / d;
return this.makeExact('2N1', 3, 'Écriture décimale d\'un nombre décimal',
'Passer d\'une écriture fractionnaire à l\'écriture décimale',
`Donner l'écriture décimale du nombre $\\dfrac{${n}}{${d}}$.`,
this._xd(n / d, 6),
'Cherche une fraction égale dont le dénominateur est une puissance de 10.',
`Multiplie le numérateur et le dénominateur par $${mult}$ pour obtenir le dénominateur $${10 ** k}$.`,
`$\\dfrac{${n}}{${d}} = \\dfrac{${n} \\times ${mult}}{${d} \\times ${mult}} = \\dfrac{${n * mult}}{${10 ** k}} = ${this.dec(n / d, 6)}$ : c'est un nombre décimal.`,
{ instruction: 'Saisir l\'écriture décimale, par exemple 0,375.' });
},
_x2N1par() {
const k = this.randInt(3, 40);
const n = 2 * k + 1;
const m = 2 * k * k + 2 * k;
return this.makeExact('2N1', 3, 'Carré d\'un nombre impair',
'Démontrer que le carré d\'un nombre impair est impair',
`Un entier impair s'écrit $n = 2k + 1$ avec $k$ entier ; alors $n^2 = 2m + 1$ avec $m = 2k^2 + 2k$ entier, ce qui prouve que $n^2$ est impair. Pour $n = ${n}$, que vaut $m$ ?`,
String(m),
`Commence par trouver $k$ tel que $${n} = 2k + 1$.`,
'$n^2 = (2k + 1)^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$.',
`$${n} = 2 \\times ${k} + 1$, donc $k = ${k}$ et $m = 2 \\times ${k}^2 + 2 \\times ${k} = ${m}$. Vérification : $${n}^2 = ${n * n} = 2 \\times ${m} + 1$.`,
{ instruction: 'Saisir un nombre entier.' });
},
_x2N1rac() {
const SK = 'Comprendre le raisonnement par l\'absurde';
const T2 = 'Irrationalité de $\\sqrt{2}$';
const kind = this.randChoice(['r', 'r', 'r', 'r', 'hyp', 'pair', 'sub', 'fin', 'irred', 'calc', 'carre', 'T3', 'T3', 'T3']);
const [L1, L2] = this.randChoice([['p', 'q'], ['a', 'b'], ['m', 'n']]);
const z = (s) => s.replace(/\$[^$]*\$/g, (f) => f.replace(/\\[a-z]+|[pq]/g, (c) => (c === 'p' ? L1 : c === 'q' ? L2 : c)));
const T2q = (enonce, bon, faux, h1, h2, sol) => {
const q = this._xa('keep', '2N1', 4, T2, SK, z(enonce), z(bon), faux.map((f) => z(f[0])), z(h1), z(h2), z(sol));
q.fautes = faux.map(([a, m]) => ({ a: z(a), m: z(m) }));
return q;
};
const RIEN = 'Relis l\'égalité obtenue, puis l\'hypothèse faite au départ sur la fraction : on peut conclure.';
if (kind === 'r') {
const n = this.randInt(2, 12);
const [x, iso, faux, op, dit] = this.randChoice([
[`${n} + \\sqrt{2}`, `r - ${n}`, [`r + ${n}`, `${n} - r`, `\\frac{r}{${n}}`], `On soustrait $${n}$ aux deux membres.`, 'Une différence de deux rationnels'],
[`\\sqrt{2} - ${n}`, `r + ${n}`, [`r - ${n}`, `${n} - r`, `${n}r`], `On ajoute $${n}$ aux deux membres.`, 'Une somme de deux rationnels'],
[`${n} - \\sqrt{2}`, `${n} - r`, [`r - ${n}`, `r + ${n}`, `\\frac{r}{${n}}`], `On ajoute $\\sqrt{2}$ aux deux membres, puis on soustrait $r$.`, 'Une différence de deux rationnels'],
[`${n}\\sqrt{2}`, `\\frac{r}{${n}}`, [`r - ${n}`, `${n}r`, `\\frac{${n}}{r}`], `On divise les deux membres par $${n}$.`, 'Le quotient d\'un rationnel par un entier non nul'],
[`\\frac{\\sqrt{2}}{${n}}`, `${n}r`, [`\\frac{r}{${n}}`, `r + ${n}`, `\\frac{${n}}{r}`], `On multiplie les deux membres par $${n}$.`, 'Le produit de deux rationnels']
]);
return T2q(`On sait que $\\sqrt{2}$ est irrationnel. On veut démontrer par l'absurde que $${x}$ est irrationnel aussi : on suppose que $${x} = r$, avec $r$ rationnel. Quelle égalité, déduite de cette hypothèse, mène à une contradiction ?`,
`$\\sqrt{2} = ${iso}$`, faux.map((e) => [`$\\sqrt{2} = ${e}$`, `Cette égalité ne découle pas de l'hypothèse. Pars de $${x} = r$, et effectue la même opération sur les deux membres.`]),
'On sait quelque chose de $\\sqrt{2}$ : isole ce nombre dans l\'égalité supposée.', 'Quelle opération, faite sur les deux membres, laisse $\\sqrt{2}$ seul d\'un côté ?',
`$${x} = r$. ${op} On obtient $\\sqrt{2} = ${iso}$. ${dit} est un rationnel : $\\sqrt{2}$ serait donc rationnel, ce qui est faux. La supposition est fausse : $${x}$ est irrationnel.`);
}
if (kind === 'hyp') {
return T2q('On veut démontrer par l\'absurde que $\\sqrt{2}$ n\'est pas un nombre rationnel. Quelle hypothèse prend-on comme point de départ ?',
'$\\sqrt{2} = \\frac{p}{q}$, avec $p$ et $q$ entiers, $q > 0$ et la fraction $\\frac{p}{q}$ irréductible.',
[
['$\\sqrt{2} = \\frac{p}{q}$, avec $p$ et $q$ entiers tous deux pairs.', 'C\'est ce qu\'on trouvera à la fin. Au départ, on choisit une fraction qu\'on ne peut plus simplifier.'],
['$\\sqrt{2}$ n\'est pas le quotient de deux entiers.', 'C\'est ce qu\'on veut démontrer. Pour raisonner par l\'absurde, on suppose le contraire.'],
['$\\sqrt{2} = 1{,}414$ exactement.', 'Le contraire de « irrationnel » ne donne aucune valeur précise. De plus, $1{,}414^2$ ne vaut pas exactement $2$.'],
['$\\sqrt{2}$ est un nombre réel positif.', 'C\'est vrai, mais cela ne contredit pas ce qu\'on veut démontrer.']
],
'Raisonner par l\'absurde, c\'est supposer le contraire de ce que l\'on veut démontrer.',
'Le contraire de « irrationnel » est « rationnel » : comment écrit-on un nombre rationnel ?',
'On suppose le contraire de ce que l\'on veut démontrer : $\\sqrt{2}$ est rationnel. Il s\'écrit alors $\\frac{p}{q}$, avec $p$ entier et $q$ entier strictement positif, et on peut choisir cette fraction irréductible.');
}
if (kind === 'pair') {
return T2q('Dans la démonstration de l\'irrationalité de $\\sqrt{2}$, on a obtenu $p^2 = 2q^2$, avec $\\frac{p}{q}$ irréductible. Que déduit-on pour $p$, et pour quelle raison ?',
'$p$ est pair : si $p$ était impair, son carré serait impair, or $p^2$ est pair.',
[
['$p$ est pair, car $p^2 = 2q^2$ donne $p = 2q$.', 'Le carré ne se « retire » pas ainsi : il faudrait aussi prendre la racine carrée du coefficient $2$.'],
['$p$ est impair, car $2q^2$ est pair.', 'Que peut-on dire du carré d\'un nombre impair ? Compare avec la parité de $2q^2$.'],
['$p$ est pair, car tout carré d\'entier est pair.', 'Teste cette phrase sur de petits carrés : $1$, $4$, $25$, $49$. Elle est fausse.'],
['On ne peut rien déduire sur la parité de $p$.', RIEN]
],
'$p^2$ est le double de l\'entier $q^2$ : quelle est sa parité ?',
'Utilise la propriété du cours : le carré d\'un nombre impair est impair.',
'$p^2 = 2q^2$ est pair. Or le carré d\'un nombre impair est impair ; par contraposée, si $p^2$ est pair, alors $p$ est pair. Donc $p$ est pair.');
}
if (kind === 'sub') {
const SUB = 'Refais la substitution : le carré porte sur tout le produit $2k$. Simplifie ensuite les deux membres par le même nombre.';
return T2q('Dans la démonstration de l\'irrationalité de $\\sqrt{2}$, on a $p^2 = 2q^2$ et on a montré que $p$ est pair : on pose $p = 2k$, avec $k$ entier. À quelle égalité aboutit-on ?',
'$q^2 = 2k^2$',
[['$q^2 = 4k^2$', SUB], ['$q = 2k$', SUB], ['$q^2 = k^2$', SUB], ['$2q^2 = k^2$', SUB]],
'Remplace $p$ par $2k$ dans l\'égalité $p^2 = 2q^2$.',
'Développe $(2k)^2$, puis divise les deux membres par le même nombre.',
'$(2k)^2 = 2q^2 \\iff 4k^2 = 2q^2 \\iff q^2 = 2k^2$. Donc $q^2$ est pair, et $q$ est pair pour la même raison que $p$.');
}
if (kind === 'fin') {
return T2q('Dans la démonstration de l\'irrationalité de $\\sqrt{2}$, on a montré que $p$ est pair puis, à partir de $q^2 = 2k^2$, que $q$ est pair. Quelle contradiction termine la démonstration ?',
'$p$ et $q$ sont tous deux pairs, ce qui contredit l\'irréductibilité de $\\frac{p}{q}$.',
[
['$p$ et $q$ sont égaux, donc $\\sqrt{2} = 1$.', 'Deux nombres pairs ne sont pas forcément égaux : pense à $4$ et à $10$.'],
['$q$ est nul, ce qui est interdit.', 'Être pair ne veut pas dire être nul. Reviens à l\'hypothèse faite sur la fraction.'],
['$p^2 = 2q^2$ est impossible car $2q^2$ n\'est jamais pair.', 'Un nombre de la forme $2 \\times$ (entier) est toujours pair. Cette égalité, seule, ne contredit rien.'],
['$p$ est pair et $q$ est impair, ce qui est impossible.', 'Relis ce qu\'on vient de démontrer sur la parité de $q$.']
],
'Repère l\'hypothèse faite au tout début sur la fraction $\\frac{p}{q}$.',
'Si $p$ et $q$ sont pairs, par quel entier peut-on simplifier $\\frac{p}{q}$ ?',
'$p$ et $q$ sont tous deux pairs : la fraction $\\frac{p}{q}$ serait simplifiable par $2$, ce qui contredit son irréductibilité. Donc $\\sqrt{2}$ est irrationnel.');
}
if (kind === 'irred') {
return T2q('Pour démontrer par l\'absurde que $\\sqrt{2}$ est irrationnel, on suppose que $\\sqrt{2} = \\frac{p}{q}$, avec $\\frac{p}{q}$ **irréductible**. À quoi sert ce dernier mot dans la démonstration ?',
'À obtenir une contradiction quand on aura montré que $p$ et $q$ sont pairs.',
[
['À garantir que $\\frac{p}{q}$ est un nombre rationnel.', 'Une fraction d\'entiers qu\'on peut simplifier, comme $\\frac{4}{6}$, est aussi un nombre rationnel.'],
['À garantir que $p$ et $q$ sont tous deux impairs.', 'La fraction $\\frac{2}{3}$ est irréductible. Ses deux termes sont-ils impairs ?'],
['À pouvoir élever au carré les deux membres.', 'On peut élever au carré les deux membres de n\'importe quelle égalité.'],
['À garantir que $\\frac{p}{q}$ est positif.', 'La fraction $\\frac{-2}{3}$ est irréductible, et pourtant négative.']
],
'Va au bout de la démonstration : quelle phrase la termine ?',
'Une fraction irréductible ne se simplifie plus. Quelle propriété commune ses deux termes ne peuvent-ils pas avoir ?',
'La démonstration établit que $p$ et $q$ sont tous deux pairs : la fraction se simplifierait par $2$. Cela contredit le mot « irréductible » : sans lui, il n\'y aurait pas de contradiction.');
}
if (kind === 'calc') {
const N = this.randInt(4, 9), t = '414213562'.slice(0, N);
return T2q(`Une calculatrice affiche $\\sqrt{2} = 1{,}${t}$. Que peut-on en conclure sur la nature du nombre $\\sqrt{2}$ ?`,
'Rien : l\'écran ne montre qu\'une valeur approchée.',
[
['$\\sqrt{2}$ est décimal, car il a un nombre fini de chiffres.', 'C\'est l\'écran qui a un nombre fini de chiffres. Le carré du nombre affiché vaut-il exactement $2$ ?'],
['$\\sqrt{2}$ est rationnel, car on peut l\'écrire sous forme de fraction.', 'La fraction obtenue avec les chiffres de l\'écran est-elle exactement égale à $\\sqrt{2}$ ? Pense à son carré.'],
['$\\sqrt{2}$ est irrationnel, car les chiffres affichés ne se répètent pas.', 'Quelques chiffres ne prouvent rien : une répétition peut commencer beaucoup plus loin.']
],
'L\'écran affiche-t-il la valeur exacte de $\\sqrt{2}$ ?', 'Le carré d\'un nombre décimal dont le dernier chiffre est non nul a encore des chiffres après la virgule : peut-il être égal à $2$ ?',
`Le nombre affiché a pour dernier chiffre $${t[N - 1]}$, et son carré se termine par $${(+t[N - 1]) ** 2 % 10}$ après la virgule : ce carré n'est pas égal à $2$. L'écran donne donc une valeur approchée, qui ne dit rien sur la nature de $\\sqrt{2}$. Seule une démonstration prouve qu'il est irrationnel.`);
}
if (kind === 'carre') {
const r = this.randInt(2, 7), n = r * r;
return T2q(`On essaie d'adapter la démonstration de l'irrationalité de $\\sqrt{2}$ au nombre $\\sqrt{${n}}$. Elle doit échouer, puisque $\\sqrt{${n}} = ${r}$. Quelle affirmation est fausse ?`,
`Si $p^2$ est un multiple de $${n}$, alors $p$ est un multiple de $${n}$.`,
[
[`On peut écrire $\\sqrt{${n}} = \\frac{p}{q}$, avec $\\frac{p}{q}$ irréductible.`, `Cette phrase est vraie : $${r} = \\frac{${r}}{1}$, et cette fraction est irréductible.`],
[`Si $\\sqrt{${n}} = \\frac{p}{q}$, alors $p^2 = ${n}q^2$.`, 'Cette phrase est vraie : on élève au carré, puis on multiplie les deux membres par $q^2$.'],
[`Si $p^2 = ${n}q^2$, alors $p^2$ est un multiple de $${n}$.`, `Cette phrase est vraie : $q^2$ est un entier, donc $${n}q^2$ est un multiple de $${n}$.`]
],
`Teste chaque phrase avec $p = ${r}$ et $q = 1$.`, `Le carré de $${r}$ est-il un multiple de $${n}$ ? Et $${r}$ lui-même ?`,
`Avec $p = ${r}$ : $p^2 = ${n}$ est un multiple de $${n}$, mais $${r}$ n'est pas un multiple de $${n}$. Cette étape, vraie pour $2$, est fausse pour $${n}$ : la démonstration ne s'adapte pas.`);
}
const etape = this.randInt(0, 3), T3 = 'Irrationalité de $\\sqrt{3}$', D3 = 'On adapte la démonstration à $\\sqrt{3}$ : on suppose par l\'absurde que $\\sqrt{3} = \\frac{a}{b}$, avec $\\frac{a}{b}$ irréductible, ce qui donne $a^2 = 3b^2$.';
if (etape === 1) {
return this._xa('keep', '2N1', 4, T3, SK,
`${D3} On a démontré que $a$ est un multiple de $3$ : $a = 3k$, avec $k$ entier. Quelle égalité obtient-on ?`,
'$b^2 = 3k^2$', ['$b^2 = k^2$', '$b^2 = 9k^2$', '$b = 3k$', '$3b^2 = 3k^2$'],
'Remplace $a$ par $3k$ dans $a^2 = 3b^2$.', 'Combien vaut $(3k)^2$ ?',
'$(3k)^2 = 3b^2$ s\'écrit $9k^2 = 3b^2$. On divise les deux membres par $3$ : $b^2 = 3k^2$. Donc $b^2$ est un multiple de $3$, et $b$ aussi.');
}
if (etape === 2) {
return this._xa('keep', '2N1', 4, T3, SK,
`${D3} On a démontré que $a$ et $b$ sont tous deux des multiples de $3$. Comment conclure ?`,
'La fraction $\\frac{a}{b}$ serait simplifiable par $3$ : c\'est une contradiction, donc $\\sqrt{3}$ est irrationnel.',
['Les nombres $a$ et $b$ sont égaux, donc $\\sqrt{3} = 1$.', 'La fraction $\\frac{a}{b}$ se simplifie par $3$ : on recommence avec une autre fraction.', 'Le nombre $\\sqrt{3}$ est un multiple de $3$.', 'On ne peut rien en déduire.'],
'Relis ce que l\'on a supposé au départ sur la fraction $\\frac{a}{b}$.', 'Par quel entier pourrait-on simplifier $\\frac{a}{b}$ ?',
'Si $a$ et $b$ sont des multiples de $3$, la fraction $\\frac{a}{b}$ se simplifie par $3$. Or on l\'a choisie irréductible : c\'est une contradiction. La supposition de départ est fausse : $\\sqrt{3}$ est irrationnel.');
}
if (etape === 3) {
const r = this.randInt(1, 2);
return this._xa('keep', '2N1', 4, T3, SK,
`${D3} Pour démontrer que $a$ est un multiple de $3$, on étudie les autres cas. Si $a = 3k + ${r}$, avec $k$ entier, à quoi $a^2$ est-il égal ?`,
r === 1 ? '$3(3k^2 + 2k) + 1$' : '$3(3k^2 + 4k + 1) + 1$',
r === 1 ? ['$3(3k^2) + 1$', '$3(3k^2 + 2k + 1)$', '$3(k^2 + 2k) + 1$', '$3(3k^2 + k) + 1$'] : ['$3(3k^2 + 1) + 1$', '$3(3k^2 + 4k + 1)$', '$3(3k^2 + 4k) + 2$', '$3(3k^2 + 2k + 1) + 1$'],
`Développe $(3k + ${r})^2$ avec une identité remarquable.`, 'Mets ensuite $3$ en facteur dans tous les termes possibles.',
`$(3k + ${r})^2 = 9k^2 + ${6 * r}k + ${r * r} = ${r === 1 ? '3(3k^2 + 2k) + 1' : '3(3k^2 + 4k + 1) + 1'}$. Le reste de la division de $a^2$ par $3$ est $1$ : $a^2$ n'est pas un multiple de $3$. Or $a^2 = 3b^2$ en est un : ce cas est impossible.`);
}
return this._xa('keep', '2N1', 4, 'Irrationalité de $\\sqrt{3}$', SK,
'On adapte la démonstration à $\\sqrt{3}$ : on suppose par l\'absurde que $\\sqrt{3} = \\frac{a}{b}$, avec $\\frac{a}{b}$ irréductible, ce qui donne $a^2 = 3b^2$. Pourquoi $a$ est-il un multiple de $3$ ?',
'Si $a$ n\'était pas multiple de $3$, il s\'écrirait $3k + 1$ ou $3k + 2$ et $a^2$ ne serait pas multiple de $3$.',
[
'$a^2 = 3b^2$ donne $a = 3b$.',
'Tout carré d\'entier est un multiple de $3$.',
'$3$ divise $b^2$, donc $3$ divise $a$.',
'Un entier est toujours un multiple de $2$ ou de $3$.'
],
'Reprends l\'idée utilisée pour $\\sqrt{2}$ : raisonne par contraposée, en distinguant les restes possibles dans la division par $3$.',
'Développe $(3k + 1)^2$ et regarde son reste dans la division par $3$.',
'$a^2 = 3b^2$ est un multiple de $3$. Si $a$ n\'était pas multiple de $3$, on aurait $a = 3k + 1$ ou $a = 3k + 2$, avec $k$ entier. Alors $a^2 = 9k^2 + 6k + 1 = 3(3k^2 + 2k) + 1$, ou $a^2 = 9k^2 + 12k + 4 = 3(3k^2 + 4k + 1) + 1$ : dans les deux cas, le reste de la division par $3$ vaut $1$, donc $a^2$ n\'est pas un multiple de $3$, ce qui est exclu. Ainsi, $a$ est un multiple de $3$.');
},
_x2N1tiers() {
const k = this.randChoice([1, 2, 4, 5, 7, 8]);
const D = this.randChoice([3, 3, 9]);
const fr = `\\frac{${k}}{${D}}`;
const kt = k === 1 ? '10^n' : `${k} \\times 10^n`;
const T = 'Un quotient qui n\'est pas décimal';
const SK = 'Démontrer par l\'absurde qu\'un rationnel n\'est pas décimal';
if (this.randInt(0, 1) === 0) {
return this._xa('keep', '2N1', 4, T, SK,
`On veut démontrer que $${fr}$ n'est pas un nombre décimal. On suppose par l'absurde qu'il existe un entier $a$ et un entier naturel $n$ tels que $${fr} = \\frac{a}{10^n}$. Quelle égalité entre entiers obtient-on en multipliant les deux membres par $${D} \\times 10^n$ ?`,
`$${kt} = ${D}a$`,
[
`$${kt} = a$`,
`$${D * k} \\times 10^n = a$`,
`$${k} = ${D}a \\times 10^n$`,
`$${D * k} = a \\times 10^n$`
],
`Multiplie chaque membre par $${D} \\times 10^n$ et simplifie.`,
`Dans le membre de gauche, le facteur $${D}$ se simplifie avec le dénominateur.`,
`En multipliant par $${D} \\times 10^n$ : $${fr} \\times ${D} \\times 10^n = ${kt}$ et $\\frac{a}{10^n} \\times ${D} \\times 10^n = ${D}a$. On obtient $${kt} = ${D}a$ : l'entier $${kt}$ serait donc un multiple de $${D}$.`);
}
return this._xa('keep', '2N1', 4, T, SK,
`On suppose par l'absurde que $${fr} = \\frac{a}{10^n}$, avec $a$ entier et $n$ entier naturel, et on obtient l'égalité $${kt} = ${D}a$. Pourquoi est-ce impossible ?`,
`$${kt}$ s'écrit avec le chiffre $${k}$ suivi de $n$ zéros : la somme de ses chiffres vaut $${k}$, qui n'est pas un multiple de $${D}$, alors que $${D}a$ est un multiple de $${D}$.`,
[
`$${D}a$ est toujours pair, alors que $${kt}$ est toujours impair.`,
'$a$ est nécessairement nul, ce qui est interdit.',
`$10^n$ est toujours un multiple de $${D}$.`,
'L\'entier $n$ devrait être négatif, ce qui est interdit.'
],
`Rappelle le critère de divisibilité par $${D}$ : il porte sur la somme des chiffres.`,
`Écris $${kt}$ en chiffres pour une petite valeur de $n$ et observe ses chiffres.`,
`$${kt}$ s'écrit avec le chiffre $${k}$ suivi de $n$ zéros : la somme de ses chiffres vaut $${k}$, qui n'est pas un multiple de $${D}$, donc $${kt}$ n'est pas un multiple de $${D}$. Or $${D}a$ en est un : contradiction. Donc $${fr}$ n'est pas un nombre décimal.`);
},
_x2N1somme() {
const a = this.randInt(3, 13);
if (this.randInt(0, 2) === 0) {
const plus = this.randInt(0, 1) === 1, o = plus ? '+' : '-', mot = plus ? 'somme' : 'différence';
return this._xa('keep', '2N1', 4, 'Rédiger une démonstration sur les multiples',
'Démontrer une propriété sur les multiples',
`Laquelle de ces rédactions démontre que la ${mot} de deux multiples de $${a}$ est un multiple de $${a}$ ?`,
`Soient $m = ${a}k$ et $m' = ${a}k'$, avec $k$ et $k'$ entiers. Alors $m ${o} m' = ${a}k ${o} ${a}k' = ${a}(k ${o} k')$, et $k ${o} k'$ est un entier.`,
[
`$${5 * a} ${o} ${2 * a} = ${(plus ? 7 : 3) * a} = ${plus ? 7 : 3} \\times ${a}$ : la propriété est vérifiée sur cet exemple, donc elle est vraie.`,
`Soient $m = ${a}k$ et $m' = ${a}k$, avec $k$ entier. Alors $m ${o} m' = ${plus ? `${2 * a}k` : '0'}$ est un multiple de $${a}$.`,
`Soient $m = ${a}k$ et $m' = ${a}k'$, avec $k$ et $k'$ entiers. Alors $m ${o} m' = ${a}(k \\times k')$, et $k \\times k'$ est un entier.`,
`Le nombre $m ${o} m'$ est un multiple de $${a}$ parce que $m$ et $m'$ en sont.`
],
'Une démonstration doit traiter tous les cas : un exemple ne suffit pas.',
'Les deux multiples n\'ont aucune raison d\'avoir le même coefficient : note-les avec deux lettres différentes.',
`On note $m = ${a}k$ et $m' = ${a}k'$, avec deux entiers $k$ et $k'$ éventuellement différents. Alors $m ${o} m' = ${a}k ${o} ${a}k' = ${a}(k ${o} k')$, et $k ${o} k'$ est un entier : $m ${o} m'$ est un multiple de $${a}$. Un exemple ne prouve rien, et un raisonnement qui suppose $m = m'$ ne traite pas le cas général.`);
}
const three = this.randInt(0, 1) === 1;
const ks = this.pickDistinct([3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19], three ? 3 : 2);
const ms = ks.map((k) => k * a);
const K = ks.reduce((s, k) => s + k, 0);
const sum = ms.join(' + ');
const list = three ? `$${ms[0]}$, $${ms[1]}$ et $${ms[2]}$ sont trois multiples` : `$${ms[0]}$ et $${ms[1]}$ sont deux multiples`;
const dec = ms.map((m, i) => `$${m} = ${ks[i]} \\times ${a}$`).join(three ? ', ' : ' et ');
return this.makeExact('2N1', 4, 'Somme de multiples',
'Utiliser la propriété de la somme de multiples',
`${list} de $${a}$. D'après la propriété du cours, leur somme est un multiple de $${a}$ : déterminer l'entier $K$ tel que $${sum} = K \\times ${a}$.`,
String(K),
`Écris chaque nombre sous la forme $k \\times ${a}$.`,
`Par exemple, $${ms[0]} = ${ks[0]} \\times ${a}$. Regroupe ensuite les coefficients.`,
`${dec}, donc $${sum} = (${ks.join(' + ')}) \\times ${a} = ${K} \\times ${a}$. Ainsi, $K = ${K}$.`,
{ instruction: 'Saisir un nombre entier.' });
},
_x2N1imp() {
const kind = this.randInt(0, 3);
if (kind === 3) {
const n0 = 2 * this.randInt(2, 12) + 1;
if (this.randInt(0, 2) > 0) {
const s = this.randChoice([-1, 3, 7]), N = `n^2 ${s < 0 ? '- 1' : `+ ${s}`}`, q = (1 + s) / 4, f = `k^2 + k${q ? ` + ${q}` : ''}`, c = 1 + s, v = n0 * n0 + s, dev = `4k^2 + 4k${c ? ` + ${c}` : ''}`, sans = `k^2${q ? ` + ${q}` : ''}`;
return this._xa('keep', '2N1', 4, 'Rédiger une démonstration sur le carré d\'un impair',
'Démontrer une propriété du carré d\'un nombre impair',
`Laquelle de ces rédactions démontre que, si $n$ est impair, alors $${N}$ est un multiple de $4$ ?`,
`Soit $n$ impair : il existe un entier $k$ tel que $n = 2k + 1$. Alors $${N} = ${dev} = 4(${f})$, et $${f}$ est un entier.`,
[
`Pour $n = ${n0}$, on trouve $${N} = ${v} = 4 \\times ${v / 4}$ : la propriété est vérifiée sur cet exemple, donc elle est vraie.`,
`Soit $n$ impair : il existe un entier $k$ tel que $n = 2k + 1$. Alors $${N} = 4k^2${c ? ` + ${c}` : ''}${q ? ` = 4(${sans})` : ''}$, et $${sans}$ est un entier.`,
`Soit $n = 2k$, avec $k$ entier. Alors $n^2 = 4k^2$ est un multiple de $4$, donc $${N}$ aussi.`,
`Si $n$ est impair, alors $n^2$ est impair. Donc $${N}$ est pair, donc c'est un multiple de $4$.`
],
'Une démonstration doit traiter tous les entiers impairs : un exemple ne suffit pas.',
'Développe $(2k + 1)^2$ avec une identité remarquable, puis mets $4$ en facteur.',
`Un entier impair $n$ s'écrit $2k + 1$, avec $k$ entier. Alors $n^2 = 4k^2 + 4k + 1$ et $${N} = ${dev} = 4(${f})$. Comme $${f}$ est un entier, $${N}$ est un multiple de $4$. Un exemple ne prouve rien, il ne faut pas oublier le double produit $4k$, et un nombre pair n'est pas toujours un multiple de $4$ : c'est le cas de $6$.`);
}
return this._xa('keep', '2N1', 4, 'Rédiger une démonstration sur le carré d\'un impair',
'Démontrer que le carré d\'un nombre impair est impair',
'Laquelle de ces rédactions démontre que le carré d\'un nombre impair est impair ?',
'Soit $n$ impair : il existe un entier $k$ tel que $n = 2k + 1$. Alors $n^2 = (2k + 1)^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$, et $2k^2 + 2k$ est un entier.',
[
`$${n0}^2 = ${n0 * n0}$ est impair : la propriété est vérifiée sur cet exemple, donc elle est vraie.`,
'Soit $n$ impair : il existe un entier $k$ tel que $n = 2k + 1$. Alors $n^2 = 4k^2 + 1 = 2 \\times 2k^2 + 1$, et $2k^2$ est un entier.',
'Soit $n = 2k$, avec $k$ entier. Alors $n^2 = 4k^2 = 2(2k^2)$, et $2k^2$ est un entier.',
'On sait que si $n^2$ est impair, alors $n$ est impair ; donc le carré d\'un nombre impair est impair.'
],
'Une démonstration doit traiter tous les entiers impairs : un exemple ne suffit pas.',
'Développe $(2k + 1)^2$ avec une identité remarquable, puis regarde si tu peux mettre $2$ en facteur dans certains termes.',
'Un entier impair $n$ s\'écrit $2k + 1$, avec $k$ entier. Alors $n^2 = (2k + 1)^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$, et $2k^2 + 2k$ est un entier : $n^2$ est impair. Un exemple ne prouve rien, le double produit $4k$ ne doit pas être oublié, et « si $n^2$ est impair, alors $n$ est impair » est la réciproque : elle ne démontre pas la propriété.');
}
if (kind === 2) {
const [P, Q, nonQ, nonP] = this.randChoice([
['$n$ est impair', '$n^2$ est impair', '$n^2$ est pair', '$n$ est pair'],
['$n$ est pair', '$n^2$ est pair', '$n^2$ est impair', '$n$ est impair'],
['$n$ est un multiple de $4$', '$n$ est pair', '$n$ est impair', '$n$ n\'est pas un multiple de $4$'],
['$n$ est un multiple de $6$', '$n$ est un multiple de $3$', '$n$ n\'est pas un multiple de $3$', '$n$ n\'est pas un multiple de $6$']
]);
return this._xa('keep', '2N1', 4, 'Contraposée d\'une implication',
'Formuler la contraposée d\'une implication',
`Soit $n$ un entier. Quelle est la contraposée de l'implication « si ${P}, alors ${Q} » ?`,
`Si ${nonQ}, alors ${nonP}.`,
[`Si ${Q}, alors ${P}.`, `Si ${nonP}, alors ${nonQ}.`, `Si ${P}, alors ${nonQ}.`, `Si ${nonQ}, alors ${P}.`],
'La contraposée de « si $A$, alors $B$ » est « si non $B$, alors non $A$ ».',
`Commence par écrire la négation de « ${Q} ».`,
`La contraposée de « si $A$, alors $B$ » est « si non $B$, alors non $A$ ». Ici, la négation de « ${Q} » est « ${nonQ} » et celle de « ${P} » est « ${nonP} » : on obtient « si ${nonQ}, alors ${nonP} ». Elle ne se confond pas avec la réciproque « si ${Q}, alors ${P} ».`);
}
const k = this.randInt(1, 25);
const kp = this.randInt(1, 25);
const n = 2 * k + 1;
const np = 2 * kp + 1;
if (kind === 0) {
const K = 2 * k * kp + k + kp;
return this.makeExact('2N1', 4, 'Produit de deux entiers impairs',
'Démontrer qu\'un produit d\'impairs est impair',
`Si $n = 2k + 1$ et $n' = 2k' + 1$ avec $k$ et $k'$ entiers, alors $n \\times n' = 2K + 1$ avec $K = 2kk' + k + k'$ entier, ce qui prouve que le produit est impair. Pour $n = ${n}$ et $n' = ${np}$, que vaut $K$ ?`,
String(K),
'Commence par trouver $k$ et $k\'$ à partir de $n$ et $n\'$.',
`$${n} = 2 \\times ${k} + 1$, donc $k = ${k}$.`,
`$k = ${k}$ et $k' = ${kp}$, donc $K = 2 \\times ${k} \\times ${kp} + ${k} + ${kp} = ${K}$. Vérification : $${n} \\times ${np} = ${n * np} = 2 \\times ${K} + 1$.`,
{ instruction: 'Saisir un nombre entier.' });
}
const K = k + kp + 1;
return this.makeExact('2N1', 4, 'Somme de deux entiers impairs',
'Démontrer que la somme de deux impairs est paire',
`Si $a = 2k + 1$ et $b = 2k' + 1$ avec $k$ et $k'$ entiers, alors $a + b = 2K$ avec $K = k + k' + 1$ entier, ce qui prouve que la somme est paire. Pour $a = ${n}$ et $b = ${np}$, que vaut $K$ ?`,
String(K),
'Commence par trouver $k$ et $k\'$ à partir de $a$ et $b$.',
`$${n} = 2 \\times ${k} + 1$, donc $k = ${k}$.`,
`$k = ${k}$ et $k' = ${kp}$, donc $K = ${k} + ${kp} + 1 = ${K}$. Vérification : $${n} + ${np} = ${n + np} = 2 \\times ${K}$.`,
{ instruction: 'Saisir un nombre entier.' });
},
_x2N1lots() {
const g = this.randChoice([6, 8, 9, 10, 12, 14, 15, 18, 21, 24]);
let a = this.randInt(2, 11);
let b = this.randInt(2, 11);
while (this.gcd(a, b) !== 1 || a === b) { a = this.randInt(2, 11); b = this.randInt(2, 11); }
const A = g * a;
const B = g * b;
const ctx = this.randChoice([['roses', 'tulipes', 'bouquets', 'toutes les'], ['stylos', 'cahiers', 'lots', 'tous les'], ['croissants', 'pains au chocolat', 'plateaux', 'tous les']]);
return this.makeExact('2N1', 4, 'Problème de partage (plus grand diviseur commun)',
'Modéliser un problème à l\'aide des diviseurs communs',
`On dispose de $${A}$ ${ctx[0]} et $${B}$ ${ctx[1]}. On veut composer le plus grand nombre possible de ${ctx[2]} identiques en utilisant ${ctx[3]} ${ctx[0]} et ${ctx[3]} ${ctx[1]}. Combien de ${ctx[2]} peut-on composer ?`,
String(g),
`Le nombre de ${ctx[2]} doit diviser à la fois $${A}$ et $${B}$.`,
`Les diviseurs de $${Math.min(A, B)}$ sont : $${Array.from({ length: Math.min(A, B) }, (_, i) => i + 1).filter((d) => Math.min(A, B) % d === 0).join(' ; ')}$. Cherche le plus grand d'entre eux qui divise aussi $${Math.max(A, B)}$.`,
`$${A} = ${g} \\times ${a}$ et $${B} = ${g} \\times ${b}$, et $${a}$ et $${b}$ n'ont pas de diviseur commun autre que $1$ : le plus grand diviseur commun de $${A}$ et $${B}$ est $${g}$. On compose $${g}$ ${ctx[2]}, chacun avec $${a}$ ${ctx[0]} et $${b}$ ${ctx[1]}.`,
{ instruction: 'Saisir un nombre entier.' });
},
_x2N1card() {
const N = this.randInt(20, 60);
let a = this.randInt(2, 7);
let b = this.randInt(2, 9);
while (b === a || this.lcm(a, b) > N) { a = this.randInt(2, 7); b = this.randInt(2, 9); }
if (a > b) [a, b] = [b, a];
const l = this.lcm(a, b);
const ca = Math.floor(N / a); const cb = Math.floor(N / b); const ci = Math.floor(N / l);
const askU = Math.random() < 0.5;
return this.makeExact('2N1', 3, askU ? 'Cardinal d\'une réunion' : 'Cardinal d\'une intersection',
'Dénombrer les multiples d\'un entier dans un ensemble fini',
`On note $E$ l'ensemble des entiers de $1$ à $${N}$, $A$ l'ensemble des multiples de $${a}$ de $E$ et $B$ celui des multiples de $${b}$ de $E$. Déterminer $\\text{Card}(A ${askU ? '\\cup' : '\\cap'} B)$.`,
String(askU ? ca + cb - ci : ci),
askU ? 'Utilise la formule $\\text{Card}(A \\cup B) = \\text{Card}(A) + \\text{Card}(B) - \\text{Card}(A \\cap B)$ : les éléments communs à $A$ et $B$ ne doivent être comptés qu\'une fois.'
: `Un entier est dans $A \\cap B$ s'il est multiple à la fois de $${a}$ et de $${b}$, c'est-à-dire multiple de leur plus petit multiple commun.`,
askU ? `Ici $\\text{Card}(A) = ${ca}$ et $\\text{Card}(B) = ${cb}$ ; les éléments de $A \\cap B$ sont les multiples communs de $${a}$ et $${b}$, donc les multiples de $${l}$.`
: `Le plus petit multiple commun de $${a}$ et $${b}$ est $${l}$ : compte ses multiples entre $1$ et $${N}$.`,
`$\\text{Card}(A) = ${ca}$ et $\\text{Card}(B) = ${cb}$ (quotients entiers de $${N}$ par $${a}$ et $${b}$). Les éléments de $A \\cap B$ sont les multiples de $${l}$ : il y en a $${ci}$.${askU ? ` Donc $\\text{Card}(A \\cup B) = ${ca} + ${cb} - ${ci} = ${ca + cb - ci}$.` : ''}`,
{ instruction: 'Saisir un nombre entier.' });
}
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'2N1': { 1: ['_x2N1mult', '_x2N1enc'], 2: ['_x2N1pow'], 3: ['_x2N1dec', '_x2N1par', '_x2N1card'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const txt = (x) => G.formatDecimal(x, { text: true });
const r4 = (x) => Math.round(x * 1e4) / 1e4;
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_2N1() {
if (Math.random() < 0.5) {
const c = pick([1, 3, 5, 7]), r = (c * c - 1) / 2, fin = r ? ` + ${r}` : '', cas = pick([0, 0, 0, 1, 1, 1, 1, 1, 2, 2, 3]), cn = c === 1 ? 'n' : `${c}n`, m = (c - 1) / 2;
const produit = `$A = (2n + ${c})(2n + ${c})$`, distribue = `$A = 2n(2n + ${c}) + ${c === 1 ? '(2n + 1)' : `${c}(2n + ${c})`}$`, final = (d, p) => ({ t: `$A = 2(${p}) + 1$, donc $A$ est impair.`, c: `${d} = 2(${p}) + 1` });
return {
type: 'relations', sujet: 'carré d\'un nombre impair', intro: `Soit $n$ un entier et $A = (2n + ${c})^2$, le carré d'un nombre impair. ${nom()} veut montrer que $A$ est impair.`, fausse: [2, 3, 2, 4][cas],
v: { xs: [-3, 1, 2, 5], lettre: 'n', dyn: (n) => ({ A: (2 * n + c) ** 2 }) },
lignes: [
[produit, `$A = 4n^2 + ${c * c}$`, final(`4n^2 + ${c * c}`, `2n^2${fin}`)],
[produit, distribue, `$A = 4n^2 + ${c * c}$`, final(`4n^2 + ${c * c}`, `2n^2${fin}`)],
[produit, `$A = 2n(2n + ${c}) + ${c}$`, `$A = 4n^2 + ${2 * c}n + ${c}$`, final(`4n^2 + ${2 * c}n + ${c}`, `2n^2 + ${cn}${m ? ` + ${m}` : ''}`)],
[produit, distribue, `$A = 4n^2 + ${4 * c}n + ${c * c}$`, final(`4n^2 + ${4 * c}n + ${c * c}`, `2n^2 + ${4 * c}n${fin}`)]
][cas],
pourquoi: `${['Le carré d\'une somme contient un double produit : $(a + b)^2 = a^2 + 2ab + b^2$.', 'En développant et en réduisant la ligne 2, on trouve aussi un terme en $n$, qui a disparu ici.', `Le second terme de la première parenthèse, $${c}$, doit multiplier toute la seconde parenthèse.`, `Quand on met $2$ en facteur, chaque terme est divisé par $2$ : $${4 * c}n = 2 \\times ${2 * c}n$.`][cas]} La conclusion est vraie, mais cette démonstration ne la prouve pas.`,
correction: `$A = 4n^2 + ${4 * c}n + ${c * c} = 2(2n^2 + ${2 * c}n${fin}) + 1$ : ce nombre est bien impair.`,
demande: 'Quelle est l\'expression développée et réduite de $A$ ?', reponse: cas === 3 ? undefined : `4n^2 + ${4 * c}n + ${c * c}`, cible: cas === 3 ? undefined : 'A', plus: { answerType: 'developpement', placeholder: 'Par exemple 3n^2 + 7n + 2' },
indice: 'Teste chaque ligne avec $n = 1$.', indice2: 'Développe le produit de la première ligne : combien de termes obtiens-tu ?'
};
}
const q = rnd(1, 9), r = rnd(1, 2), n = 3 * q + r, ch = r === 1 ? '33' : '67', cas = rnd(0, 2);
return {
type: 'relations', sujet: 'nombre rationnel ou décimal', intro: `${nom()} veut montrer que $${fr(n, 3)}$ est un nombre décimal.`, fausse: [3, 2, 4][cas],
lignes: [...(cas === 1 ? [] : [`$${n} = 3 \\times ${q} + ${r}$`]), `$${fr(n, 3)} = ${q} + ${fr(r, 3)}$`, ...(cas === 2 ? [`$${fr(r, 3)} \\approx 0{,}${ch}$`] : []), `$${fr(n, 3)} = ${q}{,}${ch}$`, { t: `$${q}{,}${ch} = ${fr(`${q}${ch}`, 100)}$, donc $${fr(n, 3)}$ est décimal.`, c: `${n}/3 = ${q}${ch}/100` }],
pourquoi: `$${q}{,}${ch}$ est une valeur **approchée** : $3 \\times ${q}{,}${ch} = ${dec(3 * (q + +ch / 100))}$, et non $${n}$.`,
correction: `$${fr(n, 3)} \\approx ${q}{,}${ch}$. Ce nombre est rationnel, mais il n'est pas décimal : son écriture décimale ne s'arrête jamais.`,
demande: `Pour la trouver, on contrôle l'égalité $${fr(n, 3)} = ${q}{,}${ch}$. Combien vaut $3 \\times ${q}{,}${ch}$ ?`, reponse: txt(r4(3 * (q + ch / 100))), cible: `3*${q}.${ch}`,
indice: 'Multiplie chaque résultat par $3$.', indice2: 'Distingue le signe $=$ et le signe $\\approx$.'
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const p = (n) => (n < 0 ? `(${n})` : `${n}`);
const ordre = (o) => {
const n = o.etapes.length, place = [...Array(n).keys()];
do { for (let i = n - 1; i > 0; i--) { const j = rnd(0, i); [place[i], place[j]] = [place[j], place[i]]; } } while (place.every((x, i) => x === i) || place.every((x, i) => x === n - 1 - i));
const L = 'ABCDEF', rep = o.etapes.map((e, i) => L[place.indexOf(i)]);
const bloc = (e) => (o.code ? `\`${e.replace(/^ +/, (s) => '····'.repeat(s.length / 4))}\`` : e);
return {
type: 'exact', title: o.code ? 'Remettre un programme dans l\'ordre' : `Remettre ${o.redaction ? 'une rédaction' : 'une démonstration'} dans l'ordre`,
skill: o.code ? 'Reconstituer un algorithme' : 'Organiser un raisonnement',
statement: `${o.sujet}\n\n${place.map((e, i) => `**${L[i]}.** ${bloc(o.etapes[e])}`).join('\n\n')}\n\n${o.code ? 'Les points au début d\'une ligne marquent son décalage vers la droite. ' : ''}**Dans quel ordre faut-il placer ces ${n} ${o.code ? 'lignes' : 'étapes'} ?**\n\n*Écrire les ${n} lettres à la suite, par exemple ${L.slice(0, n).split('').reverse().join('')}.*`,
answer: rep.join(''), acceptedAnswers: [' ', ', ', ',', '-', ' - ', ';', ' ; '].map((s) => rep.join(s)), placeholder: `${n} lettres`,
hint1: o.indice || 'Cherche d\'abord l\'étape qui ne s\'appuie sur aucune autre : c\'est le point de départ.',
hint2: `L'étape **${rep[0]}** vient en premier et l'étape **${rep[n - 1]}** en dernier.`,
solution: `L'ordre est **${rep.join('')}**.\n\n${o.etapes.map((e, i) => `**${rep[i]}.** ${bloc(e)}`).join('\n\n')}\n\n**À retenir.** ${o.retenir}`
};
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
methode_2N1(tier) {
if (tier < 2 || tier > 3) return null;
if (tier === 2) {
return ordre({
sujet: 'On veut démontrer que le carré d\'un entier impair est impair. Les étapes sont mélangées.',
etapes: ['Soit $n$ un entier impair.', 'Par définition, il existe un entier $k$ tel que $n = 2k + 1$.', 'On élève au carré : $n^2 = (2k + 1)^2 = 4k^2 + 4k + 1$.', 'On met $2$ en facteur dans les deux premiers termes : $n^2 = 2(2k^2 + 2k) + 1$.', '$2k^2 + 2k$ est un entier, donc $n^2$ est impair.'],
retenir: 'On traduit la définition par une égalité, on calcule, puis on reconnaît la définition dans le résultat.'
});
}
return ordre({
sujet: 'On veut démontrer par l\'absurde que $\\sqrt{2}$ est irrationnel. Les étapes sont mélangées.',
etapes: ['On suppose que $\\sqrt{2} = \\frac{p}{q}$, où $\\frac{p}{q}$ est une fraction irréductible d\'entiers positifs.', 'En élevant au carré, on obtient $p^2 = 2q^2$ : $p^2$ est pair.', 'Le carré de $p$ est pair, donc $p$ est pair : $p = 2k$ avec $k$ entier.', 'On remplace $p$ par $2k$ : $4k^2 = 2q^2$, donc $q^2 = 2k^2$.', '$q^2$ est donc pair, et $q$ est pair lui aussi.', '$p$ et $q$ sont tous deux pairs : la fraction n\'est pas irréductible, ce qui est contradictoire.'],
indice: 'Une démonstration par l\'absurde commence par supposer le contraire de ce que l\'on veut démontrer.',
retenir: 'La contradiction porte sur le mot « irréductible » : sans lui, la démonstration ne prouve rien.'
});
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const melange = (list) => G.shuffle(list);
const R = (v) => Math.round(v * 100) / 100;
const nb = (v) => { const x = G.roundNum(v, 8); return Number.isInteger(x) ? G.formatThousands(x) : G.formatDecimal(x); };
const txt = (x) => G.formatDecimal(G.roundNum(x, 8), { text: true });
const suite = (n, f = (i) => i) => [...Array(n).keys()].map(f);
const ligne = (list) => list.map((x) => `$${nb(x)}$`).join(' ; ');
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--fig-rouge, #dc2626)';
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_2N1(tier) {
const contreMultiples = () => {
const a = pick([2, 3, 4, 5, 6, 7]), m = pick([2, 3, 4]), b = a * m, k = pick([5, 7, 11, 13]), c = a * k;
const bons = melange([2, 3, 4, 5, 6].map((j) => b * j)).slice(0, 2), hors = pick(suite(60, (x) => x + 9).filter((x) => x % a));
return exo({
title: 'Trouver un contre-exemple', skill: 'Montrer qu\'une affirmation générale est fausse',
statement: `On considère l'affirmation : « Tout multiple de $${a}$ est un multiple de $${b}$. »\n\nParmi les entiers ${ligne(melange([c, ...bons, hors]))}, un seul est un contre-exemple. Lequel ?`, answer: String(c),
hint1: `Un contre-exemple vérifie la condition « être un multiple de $${a}$ », mais pas la conclusion.`, hint2: `Écarte les nombres qui ne sont pas des multiples de $${a}$, puis ceux qui sont des multiples de $${b}$.`,
solution: `$${c} = ${a} \\times ${k}$ est un multiple de $${a}$, mais $${c} = ${b} \\times ${Math.floor(c / b)} + ${c % b}$ n'est pas un multiple de $${b}$ : c'est le contre-exemple, et l'affirmation est fausse.\n\n$${bons[0]}$ et $${bons[1]}$ sont des multiples de $${b}$ : ils sont d'accord avec l'affirmation. $${hors}$ n'est pas un multiple de $${a}$ : l'affirmation ne dit rien de lui.`
});
};
const contreReels = () => {
const k = rnd(2, 6), j = rnd(1, 5), m = rnd(2, 6), d = rnd(1, 9) / 10;
const cas = pick([
{ p: 'Pour tout réel $x$, $x^2 \\geqslant x$.', c: d, a: [-rnd(1, 5), pick([0, 1]), rnd(2, 6)], s: `Pour $x = ${nb(d)}$ : $x^2 = ${nb(d * d)}$, qui est strictement inférieur à $${nb(d)}$.` },
{ p: `Pour tout réel $x$, si $x^2 > ${k * k}$, alors $x > ${k}$.`, c: -(k + j), a: [k + rnd(1, 5), rnd(1, k - 1), -rnd(1, k - 1)], s: `Pour $x = ${-(k + j)}$ : $x^2 = ${(k + j) ** 2}$ est bien strictement supérieur à $${k * k}$, mais $${-(k + j)}$ n'est pas supérieur à $${k}$.` },
{ p: `Pour tout réel $x$, si $x < ${k}$, alors $x^2 < ${k * k}$.`, c: -(k + j), a: [k + rnd(1, 5), rnd(1, k - 1), -rnd(1, k - 1)], s: `Pour $x = ${-(k + j)}$ : on a bien $${-(k + j)} < ${k}$, mais $x^2 = ${(k + j) ** 2}$ n'est pas inférieur à $${k * k}$.` },
{ p: `Pour tout réel $x$, $${m}x \\geqslant x$.`, c: -j, a: [0, rnd(1, 4), rnd(5, 9)], s: `Pour $x = ${-j}$ : $${m}x = ${-m * j}$, qui est strictement inférieur à $${-j}$.` }
]);
return exo({
title: 'Trouver un contre-exemple', skill: 'Montrer qu\'une affirmation générale est fausse',
statement: `On considère l'affirmation : « ${cas.p} »\n\nParmi les réels ${ligne(melange([cas.c, ...cas.a]))}, un seul est un contre-exemple. Lequel ?`, answer: txt(cas.c),
hint1: / si /.test(cas.p) ? 'Un contre-exemple vérifie la condition placée après « si », mais pas la conclusion placée après « alors ».' : 'Un contre-exemple est une valeur de $x$ pour laquelle l\'inégalité est fausse.', hint2: 'Teste les quatre nombres un par un, en faisant attention aux signes.',
solution: `${cas.s} C'est le contre-exemple, et l'affirmation est fausse.\n\nLes trois autres nombres ne la contredisent pas.`
});
};
const contrePremier = () => {
const premier = (n) => suite(Math.floor(Math.sqrt(n)) - 1, (i) => i + 2).every((f) => n % f);
let a, b, n;
const cible = pick([2, 2, 3, 3, 4]);
do { a = 2 * rnd(2, 15); b = pick([3, 5, 7, 11, 13, 17, 19, 23]); n = 0; while (premier(a * n + b)) n++; } while (G.gcd(a, b) > 1 || n !== cible);
const v = a * n + b; let f = 2; while (v % f) f++;
return exo({
title: 'Plus petit contre-exemple', skill: 'Infirmer une conjecture par un contre-exemple',
statement: `**Pour aller plus loin** : on considère la conjecture : « Pour tout entier naturel $n$, le nombre $${a}n + ${b}$ est un nombre premier. »\n\nQuel est le plus petit entier naturel $n$ qui est un contre-exemple ?`, answer: String(n),
hint1: 'Calcule les premières valeurs, à partir de $n = 0$, et teste si chacune est un nombre premier.', hint2: 'Pour chaque valeur, cherche un diviseur parmi $3$, $5$, $7$, $11$…',
solution: `${suite(n, (i) => `Pour $n = ${i}$ : on obtient $${a * i + b}$, qui est premier.`).join('\n\n')}\n\nPour $n = ${n}$ : on obtient $${v} = ${f} \\times ${v / f}$, qui n'est pas premier.\n\nLe plus petit contre-exemple est donc $n = ${n}$, et la conjecture est fausse.`
});
};
const NON = { '<': '\\geqslant', '>': '\\leqslant', '\\leqslant': '>', '\\geqslant': '<' }, FAUX = { '<': '>', '>': '<', '\\leqslant': '\\geqslant', '\\geqslant': '\\leqslant' };
const negationSimple = () => {
const op = pick(Object.keys(NON)), a = rnd(-9, 9, [0]), large = /slant/.test(op);
return qcm({
title: 'Négation d\'une proposition', skill: 'Formuler la négation d\'une proposition simple',
statement: `Soit $x$ un réel. Quelle est la négation de la proposition « $x ${op} ${a}$ » ?`,
options: [`$x ${NON[op]} ${a}$`, `$x ${FAUX[op]} ${a}$`, `$x ${op} ${-a}$`, `$x = ${a}$`],
hint1: 'La négation est vraie exactement quand la proposition est fausse.', hint2: `Regarde le cas $x = ${a}$ : la proposition est-elle vraie ou fausse pour cette valeur ?`,
solution: `La proposition est fausse exactement lorsque $x ${NON[op]} ${a}$ : c'est sa négation.\n\nLe nombre $${a}$ lui-même rend la proposition « $x ${op} ${a}$ » ${large ? 'vraie' : 'fausse'} : il ${large ? 'ne vérifie donc pas' : 'vérifie donc'} la négation.`
});
};
const negationDouble = () => {
const a = rnd(-6, 3), b = a + rnd(3, 8), et = Math.random() < 0.5;
const [o1, o2] = et ? [pick(['>', '\\geqslant']), pick(['<', '\\leqslant'])] : [pick(['<', '\\leqslant']), pick(['>', '\\geqslant'])], [m, w] = et ? ['et', 'ou'] : ['ou', 'et'];
return qcm({
title: 'Négation d\'une proposition', skill: 'Formuler la négation de « A et B » ou de « A ou B »',
statement: `Soit $x$ un réel. Quelle est la négation de la proposition « $x ${o1} ${a}$ ${m} $x ${o2} ${b}$ » ?`,
options: [`$x ${NON[o1]} ${a}$ ${w} $x ${NON[o2]} ${b}$`, `$x ${NON[o1]} ${a}$ ${m} $x ${NON[o2]} ${b}$`, `$x ${FAUX[o1]} ${a}$ ${w} $x ${FAUX[o2]} ${b}$`, `$x ${NON[o1]} ${a}$ ${w} $x ${o2} ${b}$`],
hint1: `Que devient le mot « ${m} » dans la négation d'une proposition de la forme « $A$ ${m} $B$ » ?`, hint2: 'Prends ensuite la négation de chacune des deux inégalités, en distinguant inégalité large et inégalité stricte.',
solution: `La négation de « $A$ ${m} $B$ » est « non $A$ ${w} non $B$ ».\n\nLa négation de « $x ${o1} ${a}$ » est « $x ${NON[o1]} ${a}$ », et celle de « $x ${o2} ${b}$ » est « $x ${NON[o2]} ${b}$ ».\n\nLa négation cherchée est donc « $x ${NON[o1]} ${a}$ ${w} $x ${NON[o2]} ${b}$ ».`
});
};
const reciproque = () => {
const k = rnd(2, 12), j = rnd(2, 9), m = pick([2, 3, 5]), RE = 'Soit $x$ un réel. ';
const [cadre, P, Q, vraie, raison] = pick([
[RE, `$x = ${k}$`, `$x^2 = ${k * k}$`, false, `le nombre $${-k}$ a pour carré $${k * k}$, mais il est différent de $${k}$`],
[RE, `$x > ${k + j}$`, `$x > ${k}$`, false, `le nombre $${k + 1}$ est strictement supérieur à $${k}$, mais pas à $${k + j}$`],
[RE, `$x < ${k}$`, `$x < ${k + j}$`, false, `le nombre $${k}$ est strictement inférieur à $${k + j}$, mais pas à $${k}$`],
[RE, `$x = ${k}$`, `$x + ${j} = ${k + j}$`, true, `si $x + ${j} = ${k + j}$, on retire $${j}$ aux deux membres et l'on trouve $x = ${k}$`],
[RE, `$x > ${k}$`, `$${j}x > ${k * j}$`, true, `si $${j}x > ${k * j}$, on divise les deux membres par $${j}$, qui est strictement positif, et l'on trouve $x > ${k}$`],
['Soit $n$ un entier. ', `$n$ est un multiple de $${j * m}$`, `$n$ est un multiple de $${m}$`, false, `le nombre $${m}$ est un multiple de $${m}$, mais pas de $${j * m}$`],
['Soit $ABCD$ un quadrilatère. ', '$ABCD$ est un carré', '$ABCD$ est un rectangle', false, 'un rectangle de longueur $3$ cm et de largeur $2$ cm n\'est pas un carré'],
['Soit $ABCD$ un quadrilatère. ', '$ABCD$ est un losange', '$ABCD$ est un parallélogramme', false, 'un parallélogramme dont deux côtés consécutifs mesurent $2$ cm et $3$ cm n\'est pas un losange'],
['Soient $A$, $B$ et $I$ trois points, avec $A$ et $B$ distincts. ', '$I$ est le milieu de $[AB]$', '$IA = IB$', false, 'si $IAB$ est un triangle équilatéral, on a $IA = IB$, mais $I$ n\'est pas le milieu de $[AB]$'],
['Soit $ABC$ un triangle. ', '$ABC$ est rectangle en $A$', '$BC^2 = AB^2 + AC^2$', true, 'c\'est la réciproque du théorème de Pythagore']
]);
const rec = `si ${Q}, alors ${P}`;
return qcm({
title: 'Réciproque d\'une implication', skill: 'Énoncer une réciproque et dire si elle est vraie',
statement: `${cadre}L'implication « si ${P}, alors ${Q} » est vraie.\n\nQue peut-on dire de sa réciproque ?`,
options: [`La réciproque est « ${rec} » ; elle est ${vraie ? 'vraie' : 'fausse'}.`, `La réciproque est « ${rec} » ; elle est ${vraie ? 'fausse' : 'vraie'}.`,
`La réciproque est « si on n'a pas (${Q}), alors on n'a pas (${P}) » ; elle est vraie.`, `La réciproque est « si on n'a pas (${P}), alors on n'a pas (${Q}) » ; elle est ${vraie ? 'fausse' : 'vraie'}.`],
hint1: 'La réciproque de « si $P$, alors $Q$ » s\'obtient en échangeant $P$ et $Q$.', hint2: 'Pour savoir si la réciproque est vraie, cherche d\'abord un contre-exemple.',
solution: `La réciproque est « ${rec} ».\n\nElle est ${vraie ? 'vraie' : 'fausse'} : ${raison}.\n\nQuand une implication est vraie, sa réciproque peut être vraie ou fausse : il faut l'étudier à part.`
});
};
const convertir = () => {
const [de, vers, f, fait] = pick([['m²', 'cm²', 10000, '$1$ m² vaut $10\\,000$ cm²'], ['cm²', 'm²', 1 / 10000, '$1$ m² vaut $10\\,000$ cm²'], ['cm³', 'L', 1 / 1000, '$1$ L, c\'est-à-dire $1$ dm³, vaut $1\\,000$ cm³'], ['L', 'cm³', 1000, '$1$ L, c\'est-à-dire $1$ dm³, vaut $1\\,000$ cm³'], ['m³', 'L', 1000, '$1$ m³ vaut $1\\,000$ L'], ['L', 'm³', 1 / 1000, '$1$ m³ vaut $1\\,000$ L']]);
const x = f > 1 ? pick([rnd(2, 40) / 10, rnd(2, 95) / 100]) : (f === 1 / 10000 ? rnd(2, 95) * 100 : rnd(2, 95) * 50), y = G.roundNum(x * f, 6), k = f > 1 ? f : Math.round(1 / f);
return exo({
title: 'Convertir une unité d\'aire ou de volume', skill: 'Convertir des unités d\'aire et de volume',
statement: `Convertir $${nb(x)}$ ${de} en ${vers}.`, answer: txt(y),
hint1: /²/.test(de) ? 'Un carré de $1$ m de côté est un carré de $100$ cm de côté : combien contient-il de carrés de $1$ cm de côté ?' : /m³/.test(de + vers) && !/cm³/.test(de + vers) ? 'Un litre est le volume d\'un cube de $1$ dm de côté. Combien faut-il de ces cubes pour remplir un cube de $1$ m de côté ?' : 'Un litre est le volume d\'un cube de $1$ dm de côté, c\'est-à-dire de $10$ cm de côté.',
hint2: `L'unité « ${vers} » est plus ${f > 1 ? 'petite' : 'grande'} que l'unité « ${de} » : le nombre cherché est plus ${f > 1 ? 'grand' : 'petit'}.`,
solution: `On sait que ${fait}. On ${f > 1 ? 'multiplie' : 'divise'} donc par $${nb(k)}$.\n\n$${nb(x)} ${f > 1 ? '\\times' : '\\div'} ${nb(k)} = ${nb(y)}$ : on trouve $${nb(y)}$ ${vers}.`
});
};
const vitesse = () => {
const v = pick([2.5, 5, 7.5, 10, 12.5, 15, 20, 25, 30, 35, 40, 50, 60, 70]), h = v * 3.6, versMs = Math.random() < 0.5;
const qui = v <= 5 ? 'Un coureur' : v <= 12.5 ? 'Un cycliste' : v <= 35 ? 'Une voiture' : 'Un train';
return exo({
title: 'Convertir une vitesse', skill: 'Passer des km/h aux m/s et inversement',
statement: `${qui} se déplace à la vitesse de $${nb(versMs ? h : v)}$ ${versMs ? 'km/h' : 'm/s'}. Quelle est cette vitesse, en ${versMs ? 'm/s' : 'km/h'} ?`, answer: txt(versMs ? v : h),
hint1: versMs ? 'Quelle distance, en mètres, est parcourue en une heure ? Combien y a-t-il de secondes dans une heure ?' : 'Quelle distance, en mètres, est parcourue en une heure, c\'est-à-dire en $3\\,600$ secondes ?', hint2: versMs ? 'Divise le nombre de mètres par $3\\,600$.' : 'Convertis ensuite cette distance en kilomètres.',
solution: versMs ? `En une heure, c'est-à-dire en $3\\,600$ s, la distance parcourue est $${nb(h)}$ km, soit $${nb(h * 1000)}$ m.\n\n$${nb(h * 1000)} \\div 3\\,600 = ${nb(v)}$ : la vitesse est $${nb(v)}$ m/s.`
: `En une heure, c'est-à-dire en $3\\,600$ s, la distance parcourue en mètres est $${nb(v)} \\times 3\\,600 = ${nb(v * 3600)}$, soit $${nb(h)}$ km.\n\nLa vitesse est donc $${nb(h)}$ km/h.`
});
};
const probleme = () => {
if (Math.random() < 0.5) {
const v = pick([5, 7.5, 10, 15, 20, 25, 30]), t = rnd(2, 12) * 4;
return exo({
title: 'Problème de conversion', skill: 'Résoudre un problème avec des conversions d\'unités',
statement: `Un véhicule roule à la vitesse constante de $${nb(v * 3.6)}$ km/h. Quelle distance, en mètres, parcourt-il en $${t}$ secondes ?`, answer: txt(v * t),
hint1: 'La durée est en secondes et la distance demandée en mètres : dans quelle unité faut-il exprimer la vitesse ?', hint2: 'Pour passer des km/h aux m/s, on divise par $3{,}6$.',
solution: `On convertit la vitesse : $${nb(v * 3.6)} \\div 3{,}6 = ${nb(v)}$, soit $${nb(v)}$ m/s.\n\nEn $${t}$ s, le véhicule parcourt en mètres $${nb(v)} \\times ${t} = ${nb(v * t)}$.`
});
}
const a = rnd(5, 9) * 10, b = rnd(2, 4) * 10, h = rnd(2, 5) * 10, V = a * b * h;
return exo({
title: 'Problème de conversion', skill: 'Résoudre un problème avec des conversions d\'unités',
statement: `Un aquarium a la forme d'un pavé droit de dimensions $${a}$ cm, $${b}$ cm et $${h}$ cm. Quelle est sa contenance, en litres ?`, answer: txt(V / 1000),
hint1: 'Calcule d\'abord le volume du pavé droit, dans l\'unité donnée par les dimensions.', hint2: 'Convertis ensuite : un litre est le volume d\'un cube de $10$ cm de côté.',
solution: `Le volume, en cm³, est $${a} \\times ${b} \\times ${h} = ${nb(V)}$.\n\nOr $1$ L vaut $1\\,000$ cm³ : $${nb(V)} \\div 1\\,000 = ${nb(V / 1000)}$. La contenance est $${nb(V / 1000)}$ L.`
});
};
return tire(tier, { 1: [contreMultiples, convertir], 2: [contreReels, negationSimple, vitesse], 3: [negationDouble, reciproque, probleme], 4: [contrePremier] });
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
const txt = G.atelier.txt;
const frac = G.atelier.frac;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const ordre = G.atelier.ordre;
const multi = G.atelier.multi;
const tableau = G.atelier.tableau;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const droite = G.atelierFigures.droite;
const rect = G.atelierFigures.rect;
const ellipse = G.atelierFigures.ellipse;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const point = G.atelierFigures.point;
const S = ['N', 'Z', 'D', 'Q', 'R'], BB = (k) => `$\\mathbb{${S[k]}}$`;
const COUL = { N: C.bleu, Z: C.violet, D: C.vert, Q: C.orange, R: C.rouge };
const carre = (n) => Number.isInteger(Math.sqrt(n));
const pgcd = (a, b) => G.gcd(a, b);
const rac = (k, d) => `${k === 1 ? '' : k}√${d}`, racT = (k, d) => `${k === 1 ? '' : k}\\sqrt{${d}}`;
const nums = (s) => (String(s).replace(/\\,/g, '').replace(/\{,\}/g, '.').match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
const NOMBRES = {
0: () => { const k = rnd(2, 12), m = rnd(2, 6); return pick([[`√${k * k}`, `\\sqrt{${k * k}}`, `$\\sqrt{${k * k}} = ${k}$, un entier naturel`], [`${k * m}/${m}`, frac(k * m, m), `$${frac(k * m, m)} = ${k}$, un entier naturel`]]); },
1: () => { const k = rnd(2, 12), m = rnd(2, 6); return pick([[`-√${k * k}`, `-\\sqrt{${k * k}}`, `$-\\sqrt{${k * k}} = -${k}$, un entier négatif`], [`-${k * m}/${m}`, `-${frac(k * m, m)}`, `$-${frac(k * m, m)} = -${k}$, un entier négatif`]]); },
2: () => { const [n, d] = pick([[3, 4], [7, 5], [9, 2], [11, 4], [5, 8], [13, 10], [6, 5], [17, 20]]), s = pick(['', '-']); return pick([[`${s}${n}/${d}`, `${s}${frac(n, d)}`, `$${s}${frac(n, d)} = ${s}${nb(n / d)}$ : l'écriture décimale s'arrête`], [`${s}${txt(n / d)}`, `${s}${nb(n / d)}`, `$${s}${nb(n / d)}$ a une écriture décimale qui s'arrête`]]); },
3: () => { const [n, d] = pick([[1, 3], [5, 6], [2, 7], [4, 9], [7, 3], [8, 11], [10, 7], [7, 6]]), s = pick(['', '-']); return [`${s}${n}/${d}`, `${s}${frac(n, d)}`, `la division de $${n}$ par $${d}$ ne s'arrête jamais : ce nombre est rationnel, mais pas décimal`]; },
4: () => { const m = cherche(() => rnd(2, 40), (x) => !carre(x)); return pick([['π', '\\pi', '$\\pi$ est irrationnel'], [`√${m}`, `\\sqrt{${m}}`, `$${m}$ n'est pas le carré d'un entier : $\\sqrt{${m}}$ est irrationnel`], [`-√${m}`, `-\\sqrt{${m}}`, `$${m}$ n'est pas le carré d'un entier : $-\\sqrt{${m}}$ est irrationnel`]]); }
};
const cadres = (contenu) => fig(`Cinq cadres emboîtés, du plus grand au plus petit : R, Q, D, Z, N. ${[4, 3, 2, 1, 0].map((k) => `Dans ${S[k]}${k ? `, hors de ${S[k - 1]}` : ''} : ${contenu[k].join(' et ')}`).join('. ')}.`,
[4, 3, 2, 1, 0].map((e, i) => rect(12 * i, 8 * i, 324 - 24 * i, 236 - 48 * i, { c: COUL[S[e]], fond: COUL[S[e]], f: 0.06 })
+ T(20 + 12 * i, 224 - 40 * i, S[e], { c: COUL[S[e]], g: 700 }) + T(168, 224 - 40 * i, contenu[e][0], { t: 15 })).join(''));
const PROGS = [
() => { const a = rnd(6, 19), b = cherche(() => rnd(60, 200), (x) => x % a > 1); return { code: ['def mystere(a, b):', '    return (b // a) * a'], appel: `mystere(${a}, ${b})`, r: b - b % a,
h1: 'Que calcule `b // a` ? Commence par la parenthèse.', h2: `Le quotient de $${b}$ par $${a}$ est $${Math.floor(b / a)}$.`,
s: `\`b // a\` est le quotient de la division euclidienne de $${b}$ par $${a}$ : $${b} = ${a} \\times ${Math.floor(b / a)} + ${b % a}$, donc c'est $${Math.floor(b / a)}$.\n\nLa fonction renvoie $${Math.floor(b / a)} \\times ${a} = ${b - b % a}$ : c'est le plus grand multiple de $${a}$ inférieur ou égal à $${b}$.`,
f: [{ a: String(b), m: 'On ne retrouve pas toujours le nombre de départ : `//` donne le quotient **entier**, sans le reste.' }, { a: String(Math.floor(b / a)), m: 'C\'est la valeur de la parenthèse. Il reste une multiplication à faire.' }, { a: String(b % a), m: 'C\'est le reste de la division, que donnerait `%`. Le signe `//` donne le quotient.' }] }; },
() => { const a = rnd(6, 19), b = cherche(() => rnd(60, 200), (x) => x % a > 1); return { code: ['def mystere(a, n):', '    while n % a != 0:', '        n = n + 1', '    return n'], appel: `mystere(${a}, ${b})`, r: b - b % a + a,
h1: 'La boucle s\'arrête quand `n % a` vaut $0$. Que peut-on dire alors de `n` ?', h2: `$${b} = ${a} \\times ${Math.floor(b / a)} + ${b % a}$ : \`n\` augmente de $1$ à chaque tour.`,
s: `La boucle ajoute $1$ à \`n\` tant que \`n\` n'est pas un multiple de $${a}$.\n\n$${b} = ${a} \\times ${Math.floor(b / a)} + ${b % a}$, donc le premier multiple de $${a}$ rencontré est $${a} \\times ${Math.floor(b / a) + 1} = ${b - b % a + a}$.`,
f: [{ a: String(b - b % a), m: `C'est bien un multiple de $${a}$, mais \`n\` part de $${b}$ et ne fait qu'augmenter.` }, { a: String(a - b % a), m: 'C\'est le nombre de tours de boucle. La fonction renvoie la valeur finale de `n`.' }, { a: '0', m: 'C\'est la valeur finale de `n % a`. La fonction renvoie `n`.' }] }; },
() => { const n = pick([12, 16, 18, 20, 24, 28, 30, 32, 36, 40, 42, 45]), D = Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0); return { code: ['def mystere(n):', '    c = 0', '    for d in range(1, n + 1):', '        if n % d == 0:', '            c = c + 1', '    return c'], appel: `mystere(${n})`, r: D.length,
h1: 'Quand `n % d` vaut $0$, que représente `d` pour `n` ?', h2: `\`c\` compte les diviseurs de $${n}$. Cherche-les deux par deux : $1$ et $${n}$, $${D[1]}$ et $${n / D[1]}$…`,
s: `\`n % d == 0\` veut dire que \`d\` est un diviseur de $${n}$ : la fonction compte les diviseurs.\n\nLes diviseurs de $${n}$ sont ${D.map((d) => `$${d}$`).join(', ')} : il y en a $${D.length}$.`,
f: [{ a: String(D.length - 2), m: 'Relis `range(1, n + 1)` : quelle est la première valeur de `d` ? Et la dernière ?' }, { a: String(n), m: 'C\'est le nombre de tours de boucle. `c` n\'augmente que si la condition est vraie.' }, { a: String(D.reduce((x, y) => x + y, 0)), m: '`c` augmente de $1$ à chaque diviseur : il les compte, il ne les additionne pas.' }] }; },
() => { const [p, q] = cherche(() => [pick([3, 5, 7, 11]), pick([5, 7, 11, 13, 17])], ([x, y]) => x < y && x * y > 30), n = p * q; return { code: ['def mystere(n):', '    d = 2', '    while n % d != 0:', '        d = d + 1', '    return d'], appel: `mystere(${n})`, r: p,
h1: 'La boucle s\'arrête dès que `n % d` vaut $0$. Que représente alors `d` ?', h2: `Essaie de diviser $${n}$ par $2$, puis $3$, puis $4$…`,
s: `\`d\` part de $2$ et augmente jusqu'au premier diviseur de $${n}$.\n\n$${n} = ${p} \\times ${q}$, et aucun entier de $2$ à $${p - 1}$ ne divise $${n}$ : la fonction renvoie $${p}$.`,
f: [{ a: String(q), m: 'Ce nombre est bien un diviseur, mais la boucle s\'arrête au premier diviseur rencontré.' }, { a: '1', m: '`d` part de $2$ : la valeur $1$ n\'est jamais essayée.' }, { a: String(p - 2), m: 'C\'est le nombre de tours de boucle. La fonction renvoie la valeur finale de `d`.' }] }; }
];
const SOMMES = () => {
const m = pick([4, 5, 6, 7, 8, 9]);
return pick([
['trois entiers consécutifs', ['n', 'n + 1', 'n + 2'], 3, 3, 3], ['cinq entiers consécutifs', ['n', 'n + 1', 'n + 2', 'n + 3', 'n + 4'], 5, 10, 5],
['trois nombres pairs consécutifs', ['2n', '2n + 2', '2n + 4'], 6, 6, 6], ['quatre nombres pairs consécutifs', ['2n', '2n + 2', '2n + 4', '2n + 6'], 8, 12, 4],
['trois nombres impairs consécutifs', ['2n + 1', '2n + 3', '2n + 5'], 6, 9, 3], ['quatre nombres impairs consécutifs', ['2n + 1', '2n + 3', '2n + 5', '2n + 7'], 8, 16, 8],
[`trois multiples consécutifs de $${m}$`, [`${m}n`, `${m}n + ${m}`, `${m}n + ${2 * m}`], 3 * m, 3 * m, 3 * m],
[`un multiple de $${m}$ et deux fois le multiple de $${m}$ qui le suit`, [`${m}n`, `2(${m}n + ${m})`], 3 * m, 2 * m, m]
]);
};
const uniques = (l) => { const vu = new Set(); return l.map((e) => ({ m: e.m, a: [].concat(e.a).filter((x) => !vu.has(x) && vu.add(x)) })).filter((e) => e.a.length); };
const COD = (t) => String(t).replace(/[$\s]/g, '');
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_2N1(q, o) {
if (q.fautes && /^Irrationalité de \$\\sqrt\{2\}/.test(q.title)) return [];
const s = String(q.statement).replace(/<svg[\s\S]*?<\/svg>/g, ''), N = nums(s), d = (x, k = 6) => o.decimal(x, k), faux = (q.options || []).filter((_, i) => i !== q.correctIndex);
switch (q.title) {
case 'Plus grand multiple inférieur à un entier': {
const [a, b] = N, k = Math.floor(b / a);
return [{ a: String(k), m: `C'est le quotient de $${b}$ par $${a}$. On demande le multiple : il reste une multiplication à faire.` }, { a: String(b % a), m: 'C\'est le reste de la division. Que faut-il en faire pour obtenir un multiple ?' },
{ a: String((k + 1) * a), m: `C'est un multiple de $${a}$, mais il dépasse $${b}$.` }, { a: String(b), m: `$${b}$ n'est pas un multiple de $${a}$ : la division laisse un reste.` },
{ a: Array.from({ length: Math.min(k - 1, 8) }, (_, i) => String((k - 1 - i) * a)), m: `C'est bien un multiple de $${a}$ inférieur à $${b}$. Mais y en a-t-il un plus grand ?` }];
}
case 'Encadrement décimal d\'un rationnel': {
const [[n, e]] = o.fractions(s), k = /0\{,\}01/.test(s) ? 2 : 1, x = n / e, cut = (j) => Math.floor(x * 10 ** j + 1e-9) / 10 ** j;
return [{ a: d(cut(k) + 1 / 10 ** k), m: `Ce nombre est plus grand que la fraction. $a$ est la borne du bas : on coupe l'écriture décimale, sans arrondir.` },
{ a: d(cut(3 - k)), m: `Relis l'amplitude : combien de chiffres après la virgule faut-il garder ?` }, { a: d(cut(0)), m: 'C\'est la partie entière. L\'encadrement demandé est plus précis.' }];
}
case 'Plus petit ensemble de nombres': case 'Ensemble d\'appartenance': {
const rang = (t) => (/setminus/.test(t) ? 5 : S.findIndex((k) => t.includes(`{${k}}`))), j = rang(q.options[q.correctIndex]);
return faux.map((t) => { const r = rang(t); return { a: t, m: j >= 4 ? 'Tous les nombres de cet ensemble sont des quotients de deux entiers. Le nombre sous la racine est-il le carré d\'un entier ?' : r === 5 ? 'C\'est l\'ensemble des irrationnels. Or ce nombre est égal à un quotient de deux entiers.' : r > j ? 'Ce nombre est bien dans cet ensemble, mais un ensemble plus petit le contient aussi. Simplifie-le d\'abord.' : 'Ce nombre n\'est pas dans cet ensemble. Calcule-le, puis regarde son signe et ses chiffres après la virgule.' }; });
}
case 'Convertir une unité d\'aire ou de volume': {
const [, x0, de, vers] = s.match(/Convertir \$([^$]*)\$ (\S+) en (\S+)\./), [x] = nums(x0), aire = /²/.test(de), f = aire ? 1e4 : 1e3, gr = de === 'm²' || de === 'm³' || (de === 'L' && vers === 'cm³');
return [{ a: d(gr ? x / f : x * f, 9), m: 'Le nombre de zéros est bon, mais pas l\'opération : vers une unité plus petite, on multiplie ; vers une unité plus grande, on divise.' },
{ a: [10, 100].concat(aire ? 1e3 : 1e4).map((k) => d(gr ? x * k : x / k, 9)), m: aire ? 'Dans un carré de $1$ m de côté, compte les carrés de $1$ cm de côté : $100$ rangées de combien ?' : 'Dans un cube, on compte dans trois directions : $10 \\times 10 \\times 10$ petits cubes si l\'arête est $10$ fois plus grande.' }];
}
case 'Appartenance et inclusion':
return [{ a: /\\notin/, m: 'Cette phrase dit que le nombre n\'est pas dans l\'ensemble. Un nombre est dans son plus petit ensemble et dans tous ceux qui le contiennent.' },
{ a: /\\subset/, m: 'Le premier ensemble devrait être entièrement dans le second. Cherche un nombre du premier qui n\'est pas dans le second.' },
{ a: /\\in(?![a-z])/, m: 'Simplifie d\'abord ce nombre, puis cherche son plus petit ensemble : est-il vraiment dans celui-ci ?' }];
case 'Intersection et réunion d\'ensembles de nombres': {
const inter = /\\cap/.test(s);
return [{ a: /varnothing/, m: inter ? 'Ces deux ensembles ont des éléments communs : cherche un nombre qui est dans les deux.' : 'Une réunion contient tous les éléments des deux ensembles : elle n\'est pas vide.' },
{ a: /./, m: inter ? 'L\'intersection est formée des nombres qui sont dans les deux ensembles à la fois. Ici, il y en a trop, ou il en manque.' : 'La réunion est formée de tous les nombres des deux ensembles, et d\'aucun autre.' }];
}
case 'Trouver un contre-exemple': {
const [aff, liste] = s.split(/Parmi les /);
if (/multiple/.test(aff)) {
const [a, b] = nums(aff);
return nums(liste).map((x) => ({ a: String(x), m: x % a ? `$${x}$ n'est pas un multiple de $${a}$ : l'affirmation ne dit rien de lui.` : `$${x}$ est un multiple de $${a}$ et aussi de $${b}$ : il est d'accord avec l'affirmation.` }));
}
const cond = /alors/.test(aff) ? (/si \$x\^2 >/.test(aff) ? (x) => x * x > nums(aff)[1] : (x) => x < nums(aff)[0]) : () => true;
return nums(liste).map((x) => ({ a: d(x), m: cond(x) ? 'Remplace $x$ par ce nombre : l\'inégalité annoncée est vraie. Il est donc d\'accord avec l\'affirmation.' : 'Ce nombre ne vérifie pas la condition placée après « si » : l\'affirmation ne dit rien de lui.' }));
}
case 'Calcul sur les puissances': {
const E = [...s.matchAll(/\^\{(-?\d+)\}/g)].map((m) => Number(m[1])), [a, b, c] = E;
if (/dfrac/.test(s)) return [{ a: String(a + b + c), m: 'Tu as additionné les trois exposants. Pour diviser deux puissances, on soustrait l\'exposant du dénominateur.' }, { a: String(a * b - c), m: 'Au numérateur, tu as multiplié les exposants. Pour un produit de puissances d\'un même nombre, on les additionne.' }, { a: String(a + b), m: 'C\'est l\'exposant du numérateur seul. Il reste à diviser par le dénominateur.' }];
return [{ a: String(a + b + c), m: 'Tu as additionné tous les exposants. Pour une puissance de puissance, on multiplie les deux exposants.' }, ...(c === 1 ? [] : [{ a: String(a * b * c), m: 'Tu as multiplié tous les exposants. Pour un produit de puissances d\'un même nombre, on additionne.' }]), { a: String(a * b), m: 'C\'est l\'exposant de la parenthèse élevée à la puissance. Il reste un produit à faire.' }];
}
case 'Simplification de radicaux': {
const n = Number(s.match(/\\sqrt\{(\d+)\}\$\./)[1]); let a = 1; for (let k = 2; k * k <= n; k++) if (n % (k * k) === 0) a = k;
const b = n / (a * a), P = (x, y) => [`(${x};${y})`, rac(x, y)], part = []; for (let k = 2; k < a; k++) if (n % (k * k) === 0) part.push(...P(k, n / (k * k)));
return [{ a: P(a * a, b), m: 'Le carré parfait est bien trouvé, mais il sort de la racine en perdant son carré : $\\sqrt{k^2} = k$.' }, { a: part, m: 'Ce résultat est égal au nombre de départ, mais il reste un carré parfait sous la racine : continue.' }, { a: P(b, a), m: 'Tu as échangé les deux nombres. Celui qui sort de la racine est celui dont on a le carré.' }].filter((e) => e.a.length).concat(q.options ? [{ a: /./, m: `Contrôle ce choix en l'élevant au carré : retrouve-t-on $${n}$ ?` }] : []);
}
case 'Somme de radicaux': {
const R = [...s.split('$B =')[1].matchAll(/\\sqrt\{(\d+)\}/g)].map((m) => Number(m[1])), b = Number(s.match(/a\\sqrt\{(\d+)\}/)[1]), [p, r] = R.map((x) => Math.round(Math.sqrt(x / b))), g = / - \\sqrt/.test(s) ? -1 : 1, P = (k) => [String(k), k < 0 ? `-${rac(-k, b)}` : rac(k, b)];
return uniques([{ a: P(p + g * r * r).concat(P(p * p + g * r * r)).filter((x) => !P(p * r).includes(x)), m: g < 0 && Math.abs(p - r) === 1 ? 'Contrôle deux choses : $\\sqrt{k^2} = k$ quand un carré parfait sort de la racine, puis le signe entre les deux racines.' : 'Tu as gardé le carré parfait tel quel. Quand il sort de la racine, on écrit sa racine carrée : $\\sqrt{k^2} = k$.' }, { a: P(p - g * r), m: 'Les deux racines sont bien simplifiées. Relis le signe entre les deux.' }, { a: P(p * r), m: 'Tu as multiplié les deux coefficients. Ici, on ajoute ou on retranche, comme dans $3x + 2x$.' }, { a: `√${R[0] + g * R[1]}`, m: 'Tu as réuni les deux nombres sous une seule racine. La racine d\'une somme n\'est pas la somme des racines.' }]).concat(q.options ? [{ a: /./, m: 'Compare une valeur approchée de $B$ et une de ce choix. Puis reprends : on simplifie chaque racine avant de réduire.' }] : []);
}
case 'Trouver l\'erreur : nombre rationnel ou décimal': case 'Trouver l\'erreur : carré d\'un nombre impair':
return [{ a: ['1', '2', '3', '4', '5'], m: 'On cherche la première ligne fausse. Reprends depuis le début et contrôle chaque égalité : ses deux membres sont-ils exactement égaux ?' }];
case 'Convertir une vitesse': {
const [x] = N, ms = /en m\/s/.test(s);
return [{ a: d(ms ? x * 3.6 : x / 3.6, 2), m: 'Le nombre $3{,}6$ est le bon, mais pas l\'opération. En une heure, on parcourt beaucoup plus de mètres qu\'en une seconde.' }, { a: [ms ? x * 1000 / 60 : x * 60 / 1000, ms ? x / 60 : x * 60].map((v) => d(v, 2)), m: 'Une heure compte $60 \\times 60 = 3\\,600$ secondes, et non $60$.' }];
}
case 'Problème de conversion':
if (/roule/.test(s)) { const [v, t] = N; return [{ a: d(v * t), m: 'Tu as multiplié des km/h par des secondes. Convertis d\'abord la vitesse en m/s.' }, { a: d(v / 3.6, 2), m: 'C\'est la vitesse en m/s. Il reste à trouver la distance parcourue.' }]; }
return [{ a: d(N[0] * N[1] * N[2]), m: 'C\'est le volume en cm³. Il reste à le convertir en litres.' }, { a: [10, 100, 1e4, 1e6].map((k) => d(N[0] * N[1] * N[2] / k)), m: 'Le volume est juste, mais pas la conversion : un litre est un cube de $10$ cm d\'arête.' }];
case 'Négation d\'une proposition': {
const mot = / et \$/.test(s) ? ' et ' : / ou \$/.test(s) ? ' ou ' : '';
if (mot) return [...faux.filter((t) => t.includes(mot)).map((t) => ({ a: t, m: 'Regarde le mot qui relie les deux inégalités : dans une négation, « et » et « ou » s\'échangent.' })), { a: /./, m: 'Prends la négation de chaque inégalité séparément : le contraire de $<$ est $\\geqslant$, celui de $\\leqslant$ est $>$.' }];
return [{ a: /=/, m: 'Une proposition et sa négation se partagent tous les réels. Une seule valeur de $x$ ne suffit pas.' }, ...faux.filter((t) => nums(t)[0] !== N[0]).map((t) => ({ a: t, m: 'Prendre la négation change le symbole, pas le nombre.' })), { a: /./, m: `Essaie $x = ${N[0]}$ : la proposition et sa négation ne peuvent être ni vraies ensemble, ni fausses ensemble.` }];
}
case 'Écriture décimale d\'un nombre décimal': {
const [[n, e]] = o.fractions(s), x = n / e;
return [{ a: `${n},${e}`, m: 'Le trait de fraction n\'est pas une virgule : c\'est une division.' }, { a: d(e / n, 3), m: `Tu as divisé $${e}$ par $${n}$. Le numérateur est divisé par le dénominateur.` }, { a: [1, 2].map((k) => d(Math.floor(x * 10 ** k) / 10 ** k)), m: 'Ta division est bien commencée, mais il reste des chiffres : on demande l\'écriture exacte.' }];
}
case 'Carré d\'un nombre impair': {
const n = Number(s.match(/n = (\d+)\$/)[1]), k = (n - 1) / 2;
return [{ a: String(k), m: 'C\'est la valeur de $k$. Il reste à calculer $m = 2k^2 + 2k$.' }, { a: String(2 * k * k + k), m: 'As-tu oublié un facteur $2$ ? $m = 2k^2 + 2k$ : les deux termes ont le facteur $2$.' }, { a: String(2 * k * k), m: 'C\'est seulement $2k^2$. Il reste à ajouter $2k$.' }, { a: [String(n * n), String(n * n - 1)], m: 'On demande $m$, avec $n^2 = 2m + 1$ : il reste une opération à faire.' }];
}
case 'Cardinal d\'une intersection': case 'Cardinal d\'une réunion': {
const [, M, a, b] = s.match(/à \$(\d+)\$.*multiples de \$(\d+)\$.*multiples de \$(\d+)\$/).map(Number), ppcm = a * b / pgcd(a, b), [x, y, i] = [a, b, ppcm].map((k) => Math.floor(M / k));
if (/réunion/.test(q.title)) return [{ a: String(x + y), m: 'Les multiples communs aux deux nombres sont comptés deux fois : il faut les retirer une fois.' }, { a: String(i), m: 'C\'est le cardinal de $A \\cap B$. Pour une réunion, on compte les éléments de l\'un **ou** de l\'autre.' }, { a: [x + y - 2 * i].filter((z) => z !== x && z !== y).map(String), m: 'Tu as retiré les éléments communs deux fois. Ils appartiennent à la réunion : on les compte une fois.' }, { a: [String(x), String(y)], m: 'Tu n\'as compté les éléments que d\'un des deux ensembles.' }].filter((z) => z.a.length);
return [{ a: String(x + y - i), m: 'C\'est le cardinal de $A \\cup B$. Pour une intersection, on compte les éléments qui sont dans $A$ **et** dans $B$.' }, { a: String(x + y), m: 'Tu as additionné les deux cardinaux. On cherche les éléments communs.' }, { a: [String(x), String(y)], m: 'C\'est le nombre d\'éléments d\'un seul des deux ensembles.' }, { a: String(Math.floor(M / (a * b))), m: `Tu as compté les multiples de $${a * b}$. Existe-t-il un multiple commun plus petit ?` }];
}
case 'Réciproque d\'une implication':
return [{ a: /n'a pas/, m: 'La réciproque échange les deux parties de la phrase, sans prendre leur négation.' }, { a: /./, m: 'L\'échange est bien fait. Pour savoir si la phrase est vraie, cherche un cas qui vérifie la condition mais pas la conclusion.' }];
case 'Fraction irréductible': {
const [[n, e]] = o.fractions(s);
return [{ a: o.fraction(e, n), m: 'Tu as échangé le numérateur et le dénominateur.' }, { a: o.fraction(n - e, e), m: 'Pour simplifier, on divise le numérateur et le dénominateur par un même nombre. On ne soustrait pas.' }, ...faux.map((x) => { const [[u, v]] = o.fractions(x); return { a: x, m: u * e === v * n ? 'Cette fraction est bien égale à celle de l\'énoncé, mais on peut encore la simplifier.' : 'Compare les produits en croix : cette fraction n\'est pas égale à celle de l\'énoncé.' }; })];
}
case 'Décomposition en facteurs premiers':
return q.options ? [{ a: /./, m: 'Calcule ce produit : retrouves-tu le nombre de l\'énoncé ?' }] : [];
case 'Plus petit contre-exemple': {
const [a, b] = nums(s.match(/nombre \$([^$]*)\$/)[1]), r = Number(q.answer), pr = (x) => { for (let k = 2; k * k <= x; k++) if (x % k === 0) return false; return x > 1; }, I = Array.from({ length: 41 }, (_, i) => i);
return [{ a: I.filter((i) => pr(a * i + b)).map(String), m: 'Pour cette valeur de $n$, le nombre obtenu est premier : ce n\'est pas un contre-exemple.' }, { a: I.filter((i) => i > r && !pr(a * i + b)).map(String), m: 'C\'est bien un contre-exemple, mais ce n\'est pas le plus petit.' }];
}
case 'Un quotient qui n\'est pas décimal':
return [{ a: /impair/, m: 'Essaie quelques valeurs : la parité de ces deux nombres dépend de $a$ et de $n$.' }, { a: /nul/, m: 'Rien n\'oblige $a$ à être nul : si $a = 0$, la fraction serait nulle.' }, { a: /toujours/, m: 'Essaie $10$ ou $100$ : applique le critère de divisibilité, avec la somme des chiffres.' }, { a: /négatif/, m: '$n$ est un entier naturel par hypothèse. L\'impossibilité vient des deux membres de l\'égalité.' },
{ a: /a ?\\times 10/, m: 'Simplifie chaque membre séparément : $10^n$ disparaît du côté où il est au dénominateur.' }, { a: /10\^n ?= ?a$/, m: 'Multiplie bien les **deux** membres, puis simplifie chacun d\'eux. Où passe le dénominateur de la fraction ?' }];
case 'Somme de multiples': {
const M = nums(s.split('.')[0]), a = M.pop(), t = M.reduce((x, y) => x + y, 0);
return [{ a: String(t), m: 'C\'est la somme. On demande $K$ : combien de fois le multiple commun y est-il contenu ?' }, { a: String(a * t), m: 'Tu as multiplié la somme. Pour trouver $K$, on divise.' }, { a: M.map((x) => String((t - x) / a)), m: 'As-tu oublié l\'un des nombres de la somme ?' }];
}
case 'Problème de partage (plus grand diviseur commun)': {
const [a, b] = N, g = pgcd(a, b);
return uniques([{ a: Array.from({ length: g }, (_, i) => i + 1).filter((k) => k > 1 && k < g && g % k === 0).map(String), m: 'Ce partage est possible sans reste, mais on peut en faire davantage.' }, { a: String((a + b) / g), m: 'C\'est le nombre d\'objets réunis à chaque fois. La question porte sur le nombre de parts identiques.' }, { a: [String(a / g), String(b / g)], m: 'C\'est le nombre d\'objets d\'une seule sorte dans chaque part. Relis la question.' }]);
}
case 'Irrationalité de $\\sqrt{2}$': case 'Irrationalité et parité': case 'Irrationalité de $\\sqrt{3}$':
return [{ a: /tous deux pairs/, m: 'C\'est ce qu\'on trouvera à la fin. Au départ, on choisit une fraction qu\'on ne peut plus simplifier.' }, { a: /n'est pas le quotient/, m: 'C\'est ce qu\'on veut démontrer. Pour raisonner par l\'absurde, on suppose le contraire.' }, { a: /exactement/, m: 'Une valeur approchée ne sert à rien ici : $1{,}414^2$ ne vaut pas exactement $2$.' }, { a: /réel positif/, m: 'C\'est vrai, mais cela ne contredit pas ce qu\'on veut démontrer.' },
{ a: /n'est jamais pair/, m: 'Un nombre de la forme $2 \\times$ (entier) est toujours pair. Cette égalité, seule, ne contredit rien.' }, { a: /multiple de 4/, m: 'Essaie $p = 6$ : son carré est pair, et pourtant $6$ n\'est pas un multiple de $4$.' }, { a: /p = 2q|a = 3b/, m: 'Le carré ne se « retire » pas ainsi : il faudrait aussi prendre la racine carrée du coefficient.' }, { a: /[Tt]out carré/, m: 'Teste cette phrase sur de petits carrés : $1$, $4$, $25$, $49$. Elle est fausse.' }, { a: /ne peut rien|recommence/, m: 'On peut conclure. Relis l\'égalité obtenue et l\'hypothèse de départ : la fraction est irréductible.' }, { a: /3\(/, m: 'Développe le carré avec soin, puis compare terme à terme avec ce choix.' }, { a: /est un multiple de 3/, m: '$\\sqrt{3}$ est compris entre $1$ et $2$ : ce n\'est même pas un entier.' }, { a: /impair/, m: 'Relis la parité de chaque nombre : un nombre de la forme $2 \\times$ (entier) est pair.' },
{ a: /sont égaux/, m: 'Deux nombres pairs, ou multiples d\'un même nombre, ne sont pas forcément égaux.' }, { a: /est nul|est premier/, m: 'Rien dans la démonstration ne permet de le dire. Reviens à l\'hypothèse faite sur la fraction.' }, { a: /divise \$?b\^2/, m: 'L\'égalité donne une information sur $a^2$, pas sur $b^2$. Reprends-la dans l\'autre sens.' }, { a: /toujours un multiple/, m: 'Essaie avec $5$ ou $7$ : ce n\'est pas vrai.' }, { a: /=/, m: 'Refais la substitution : le carré porte sur tout le produit, coefficient compris. Simplifie ensuite les deux membres par le même nombre.' }];
case 'Produit de deux entiers impairs': case 'Somme de deux entiers impairs': {
const [x, y] = nums(s.split('Pour ')[1]), a = (x - 1) / 2, b = (y - 1) / 2;
if (/Produit/.test(q.title)) return [{ a: [String(x * y), String(x * y - 1)], m: 'On demande $K$, avec $n \\times n\' = 2K + 1$ : il reste une opération à faire.' }, { a: String(a * b + a + b), m: 'As-tu oublié un facteur $2$ ? $K = 2kk\' + k + k\'$.' }, { a: String(2 * a * b), m: 'C\'est seulement $2kk\'$. Il reste à ajouter $k$ et $k\'$.' }];
return [{ a: String(x + y), m: 'C\'est la somme. On demande $K$, avec $a + b = 2K$.' }, { a: String(a + b), m: 'C\'est $k + k\'$. Relis l\'expression de $K$ : il manque un terme.' }];
}
case 'Caractérisation des nombres décimaux': case 'Nombres décimaux et fractions': {
const non = /n'est PAS/.test(s);
return [{ a: /./, m: non ? 'Décompose ce dénominateur : il n\'a que les facteurs premiers $2$ et $5$. Cette fraction est donc décimale.' : 'Décompose ce dénominateur : il a un facteur premier autre que $2$ et $5$. La division ne s\'arrête jamais.' }];
}
case 'Contraposée d\'une implication': {
const [, P, Q] = s.match(/« si (.*), alors (.*) »/), lu = (t) => t.match(/^Si (.*), alors (.*)\.$/);
return faux.map((t) => { const [, u, v] = lu(t); return { a: t, m: u === Q && v === P ? 'C\'est la réciproque : les deux parties sont échangées, mais sans leur négation.' : u === P ? 'Cette phrase garde l\'ordre de départ. Dans la contraposée, on échange les deux parties.' : v === P ? 'La première partie est bien niée. Il faut aussi prendre la négation de la seconde.' : 'Les deux négations sont là, mais il faut aussi échanger les deux parties.' }; });
}
case 'Rédiger une démonstration sur les multiples':
return [{ a: /exemple/, m: 'Un exemple ne démontre rien : il reste une infinité d\'autres cas.' }, { a: /parce que/, m: 'Cette phrase répète la propriété sans la démontrer. Il faut partir de la définition d\'un multiple.' }, { a: /avec \$?k\$? entier/, m: 'Avec une seule lettre, les deux multiples sont égaux. On ne traite pas tous les cas.' }, { a: /./, m: 'Vérifie le calcul en développant la dernière expression : retrouve-t-on bien celle de départ ?' }];
case 'Rédiger une démonstration sur le carré d\'un impair':
return [{ a: /exemple/, m: 'Un exemple ne démontre rien : il reste une infinité d\'autres nombres impairs.' }, { a: /On sait que si \$?n\^2\$? est impair/, m: 'Cette phrase part de $n^2$ impair : c\'est la réciproque de la propriété. Ici, on doit partir de $n$ impair.' }, { a: /On sait que/, m: 'Cette phrase est la contraposée de la propriété. On ne peut pas s\'en servir pour la démontrer.' }, { a: /pair, donc/, m: 'Un nombre pair n\'est pas toujours un multiple de $4$ : essaie avec $6$ ou $10$.' }, { a: /n = 2k\$?,/, m: 'Un nombre de la forme $2k$ est pair. Comment s\'écrit un nombre impair ?' }, { a: /./, m: 'Développe le carré avec soin : une identité remarquable a trois termes. N\'en manque-t-il pas un ?' }];
case 'Simplification de racines carrées':
return [{ a: '$3\\sqrt{12}$', m: 'C\'est égal, mais $12$ contient encore le carré parfait $4$ : on peut simplifier davantage.' }, { a: /18/, m: 'Le carré parfait $36$ sort de la racine en devenant $\\sqrt{36}$. Combien vaut ce nombre ?' }, { a: /36/, m: 'Le carré parfait est bien repéré, mais il sort de la racine en perdant son carré.' }];
default: return [];
}
},
familles_2N1() {
return {
1: [
() => {
const [vrai, mis] = pick([[0, 4], [0, 3], [0, 2], [1, 4], [1, 3], [2, 3], [3, 2], [4, 3], [4, 2], [1, 0], [3, 4]]), J = [0, 1, 2, 3, 4].map((k) => NOMBRES[k]());
const intrus = cherche(NOMBRES[vrai], (x) => !J.some((y) => y[0].replace(/^-/, '') === x[0].replace(/^-/, ''))), contenu = J.map((x) => [x[0]]);
contenu[mis] = [intrus[0]];
const autres = melange(J.filter((_, k) => k !== mis));
return qcm({
title: 'L\'intrus du schéma des ensembles', skill: 'Classer un nombre dans le plus petit ensemble qui le contient',
statement: `Chaque nombre doit être écrit dans le plus petit ensemble qui le contient.${cadres(contenu)}Un seul nombre est mal placé. Lequel ?`,
bon: `$${intrus[1]}$`, faux: autres.map((x) => [`$${x[1]}$`, `Ce nombre est bien placé : ${x[2]}.`]),
hint1: 'Simplifie chaque nombre, puis cherche le plus petit ensemble qui le contient.', hint2: 'Une racine carrée peut être un entier. Une fraction peut être un entier ou un décimal.',
solution: `L'intrus est $${intrus[1]}$. En effet, ${intrus[2]}.\n\nSon plus petit ensemble est ${BB(vrai)}, et non ${BB(mis)}.`
});
},
() => {
const k = rnd(2, 6), M = Array.from({ length: 2 * k }, (_, i) => k * k + 1 + i), dix = (n) => Math.floor(Math.sqrt(n) * 10), m = cherche(() => pick(M), (n) => Math.abs(Math.sqrt(n) * 10 - Math.round(Math.sqrt(n) * 10)) > 0.12), x = Math.sqrt(m), a = Math.floor(x * 10) / 10, b = Math.round(a * 10 + 1) / 10;
const voisins = melange(M.filter((n) => dix(n) !== dix(m))).slice(0, 2), t = Math.abs(x - a) < 0.05 ? a : b;
const piege = [`$\\sqrt{${nb(t)}}$`, `Le point est près de $${nb(t)}$, mais son abscisse n'est pas la racine carrée de $${nb(t)}$. Compare plutôt des carrés.`];
return qcm({
title: 'Un réel sur une droite graduée', skill: 'Reconnaître un irrationnel par un encadrement',
statement: `Le point $A$ a pour abscisse l'un des nombres proposés.${droite({ min: k, max: k + 1, pas: 0.5, sous: 5, points: [[x, 'A']], dit: `Droite graduée de ${k} à ${k + 1}, de dixième en dixième. Le point A est entre ${txt(a)} et ${txt(b)}.` })}Quelle est l'abscisse de $A$ ?`,
bon: `$\\sqrt{${m}}$`, faux: [piege, ...voisins.map((n) => [`$\\sqrt{${n}}$`, `Lis les deux graduations qui entourent $A$ et calcule leurs carrés : $${n}$ n'est pas entre ces deux carrés.`])],
hint1: 'Entre quelles graduations se trouve $A$ ? Calcule le carré de ces deux nombres.', hint2: `$${nb(a)}^2 = ${nb(Math.round(a * a * 100) / 100)}$ et $${nb(b)}^2 = ${nb(Math.round(b * b * 100) / 100)}$.`,
solution: `Une petite graduation vaut $0{,}1$ : l'abscisse de $A$ est comprise entre $${nb(a)}$ et $${nb(b)}$.\n\nOr $${nb(a)}^2 = ${nb(Math.round(a * a * 100) / 100)}$ et $${nb(b)}^2 = ${nb(Math.round(b * b * 100) / 100)}$. Le nombre $${m}$ est entre ces deux carrés, donc $${nb(a)} < \\sqrt{${m}} < ${nb(b)}$ : l'abscisse de $A$ est $\\sqrt{${m}}$.`
});
},
() => {
const v = rnd(0, 4), CLES = [['deux', 'sauf', 'i', 'tout'], ['u', 'sauf', 'A', 'tout'], ['seul', 'u', 'i', 'nonA'], ['b', 'h', 'A', 'seul', 'tout'], ['u', 'nonA', 'i', 'tout']][v];
const [a, c, b, h] = cherche(() => [rnd(2, 4), rnd(1, 3), rnd(2, 4), rnd(1, 4)], ([x, y, z, t]) => { const V = { u: x + y + z, i: y, sauf: x + z, deux: x + 2 * y + z, seul: x, A: x + y, b: z, h: t, nonA: z + t, tout: x + y + z + t }; return new Set([V[['u', 'i', 'A', 'nonA', 'h'][v]], ...CLES.map((k) => V[k])]).size === CLES.length + 1; });
const E = melange(Array.from({ length: a + b + c + h }, (_, i) => i + 1)), zone = [E.slice(0, a), E.slice(a, a + c), E.slice(a + c, a + b + c), E.slice(a + b + c)].map((l) => l.sort((x, y) => x - y));
const P = [[[62, 80], [96, 62], [96, 100], [78, 118]], [[160, 62], [160, 88], [160, 114]], [[258, 80], [224, 62], [224, 100], [242, 118]], [[26, 150], [296, 150], [26, 46], [296, 46]]];
const dessin = rect(0, 0, 322, 168, { c: C.gris }) + ellipse(118, 86, 80, 58, { c: C.bleu, fond: C.bleu, f: 0.12 }) + ellipse(202, 86, 80, 58, { c: C.orange, fond: C.orange, f: 0.12 }) + T(16, 20, 'E', { c: C.gris, g: 700 }) + T(58, 32, 'A', { c: C.bleu, g: 700 }) + T(262, 32, 'B', { c: C.orange, g: 700 }) + zone.map((l, i) => l.map((n, j) => T(P[i][j][0], P[i][j][1] + 5, n, { t: 15 })).join('')).join('');
const dit = `Un cadre E contient deux ovales A et B qui se croisent. Dans A seulement : ${zone[0].join(', ')}. Dans A et dans B : ${zone[1].join(', ')}. Dans B seulement : ${zone[2].join(', ')}. En dehors de A et de B : ${zone[3].join(', ')}.`;
const [X, r, sens, l] = [['A \\cup B', a + b + c, 'les éléments de $A$ ou de $B$, partie commune comprise', [0, 1, 2]], ['A \\cap B', c, 'les éléments qui sont à la fois dans $A$ et dans $B$', [1]], ['A', a + c, 'tous les éléments de $A$, y compris ceux qui sont aussi dans $B$', [0, 1]], ['\\overline{A}', b + h, 'les éléments de $E$ qui ne sont pas dans $A$', [2, 3]], ['\\overline{A \\cup B}', h, 'les éléments de $E$ qui ne sont ni dans $A$ ni dans $B$', [3]]][v];
const M = { u: [a + b + c, 'C\'est le cardinal de $A \\cup B$. Relis le symbole.'], i: [c, 'C\'est le nombre d\'éléments de la partie commune, $A \\cap B$. Relis la question.'], sauf: [a + b, 'Tu n\'as pas compté la partie commune : ses éléments sont dans $A$ **et** dans $B$.'], deux: [a + b + 2 * c, 'Les éléments de la partie commune sont comptés deux fois.'], seul: [a, 'Tu as compté les éléments qui sont seulement dans $A$. Ceux de la partie commune sont aussi dans $A$.'], A: [a + c, 'C\'est le cardinal de $A$. La barre désigne les éléments de $E$ qui n\'y sont pas.'], b: [b, 'As-tu regardé en dehors des deux ovales ? Il y a là aussi des éléments de $E$.'], h: [h, 'Les éléments qui sont seulement dans $B$ ne sont pas dans $A$ : il faut aussi les compter.'], nonA: [b + h, 'Tu as compté les éléments qui ne sont pas dans $A$. Certains sont dans $B$.'], tout: [a + b + c + h, 'C\'est le nombre d\'éléments de $E$ en entier.'] };
return exo({
title: 'Lire un diagramme d\'ensembles', skill: 'Utiliser la réunion, l\'intersection et le complémentaire',
statement: `$A$ et $B$ sont deux sous-ensembles de l'ensemble $E$.${fig(dit, dessin)}Déterminer $\\text{Card}(${X})$, le nombre d'éléments de $${X}$.`, answer: String(r),
hint1: 'Traduis d\'abord le symbole en mots : « et », « ou », « pas dans ».', hint2: `Compte ${sens}.`,
solution: `$${X}$ contient ${sens}.\n\n$$${X} = \\{${l.flatMap((i) => zone[i]).sort((x, y) => x - y).join(' ; ')}\\}$$\n\nDonc $\\text{Card}(${X}) = ${r}$.`,
fautes: CLES.map((k) => ({ a: String(M[k][0]), m: k === 'A' && v === 1 ? 'C\'est le cardinal de $A$ entier. Ses éléments sont-ils tous dans $B$ ?' : M[k][1] }))
});
}
],
2: [
() => {
const [n, e] = pick([[5, 8], [3, 16], [7, 16], [9, 40], [11, 8], [13, 40], [7, 8]]), k = pick([11, 12, 13, 14, 15, 16]), m = pick([2, 3, 5, 6, 7, 10]), [u, w] = pick([[2, 3], [5, 6], [4, 9], [5, 7], [7, 9]]), long = Math.random() < 0.5, p = long ? 9 : 2, ap = (x, j) => nb(Number(x.toFixed(j)));
const V = [[`$\\dfrac{${n}}{${e}} = ${nb(n / e)}$`, ''], [`$\\sqrt{${nb(k * k / 100)}} = ${nb(k / 10)}$`], [`$(\\sqrt{${m}})^2 = ${m}$`], [`$\\dfrac{${u * 7}}{${w * 7}} = \\dfrac{${u}}{${w}}$`]];
V[0][1] = `La division s'arrête : $${nb(n / e)} \\times ${e} = ${n}$.`; V[1][1] = `$${nb(k / 10)}$ est positif et $${nb(k / 10)}^2 = ${nb(k * k / 100)}$.`; V[2][1] = 'C\'est la définition de la racine carrée.'; V[3][1] = 'On a divisé le numérateur et le dénominateur par $7$.';
const F = [[`$\\sqrt{${m}} = ${ap(Math.sqrt(m), p)}$`, `$\\sqrt{${m}}$ est irrationnel : aucune écriture décimale qui s'arrête ne lui est égale.`], [`$\\dfrac{${u}}{${w}} = ${ap(u / w, p)}$`, `La division de $${u}$ par $${w}$ ne s'arrête pas : le nombre décimal est une valeur approchée.`], [`$\\pi = ${pick(['3{,}14', '3{,}1416', '\\dfrac{22}{7}'])}$`, '$\\pi$ est irrationnel : il n\'est égal à aucun nombre décimal, ni à aucune fraction.']];
const j = rnd(1, 3), P = [...tire(V, 4 - j), ...tire(F, j)].map(([t, pq], i) => ({ t, v: i < 4 - j, p: pq }));
return multi({ titre: 'Valeur exacte ou valeur approchée', competence: 'Distinguer une égalité d\'une valeur approchée', sujet: 'Certaines de ces écritures sont fausses : il faudrait remplacer « $=$ » par « $\\approx$ ».', question: 'Quelles égalités sont exactes ?', propositions: P, indice: 'Un nombre irrationnel peut-il être égal à un nombre décimal ? Et une fraction ?', indice2: 'Pour contrôler une fraction, multiplie le nombre décimal par le dénominateur. Pour une racine carrée, élève au carré.' });
},
() => {
const p = pick(PROGS)();
return exo({
title: 'Lire une fonction Python sur les multiples', skill: 'Comprendre un algorithme sur les multiples et les diviseurs',
statement: `Voici une fonction Python. On rappelle que \`a % b\` est le reste et \`a // b\` le quotient de la division euclidienne de \`a\` par \`b\`.${programme(p.code, 'python')}Quelle valeur l'appel \`${p.appel}\` renvoie-t-il ?`, answer: String(p.r), hint1: p.h1, hint2: p.h2, solution: p.s, fautes: p.f
});
},
() => {
const n = cherche(() => rnd(6, 95), (x) => { const r = Math.sqrt(x) * 10 % 10; return !carre(x) && r > 1 && r < 9; }), a = Math.floor(Math.sqrt(n) * 10), k0 = a - rnd(0, 3), I = [0, 1, 2, 3, 4].map((i) => k0 + i), cc = (k) => nb(Math.round(k * k) / 100);
const [quoi, u] = pick([['Un potager carré', 'm'], ['Un carreau carré', 'cm'], ...(n > 40 ? [['Un tapis carré', 'dm'], ['Une cour carrée', 'm']] : [])]);
return exo({
title: 'Encadrer une racine carrée avec un tableau', skill: 'Encadrer un réel par deux décimaux d\'amplitude donnée',
statement: `${quoi} a une aire de $${n}$ ${u}². On cherche la longueur $c$ de son côté, en ${u}.${tableau([['$x$', '$x^2$'], ...I.map((k) => [`$${nb(k / 10)}$`, `$${cc(k)}$`])])}Le nombre $a$ a un seul chiffre après la virgule et $a \\leqslant c < a + 0{,}1$. Combien vaut $a$ ?`, answer: txt(a / 10),
hint1: `Quelle égalité relie $c$ et $${n}$ ?`, hint2: `Entre quels carrés du tableau se trouve $${n}$ ?`,
solution: `Le côté vérifie $c^2 = ${n}$, donc $c = \\sqrt{${n}}$.\n\nDans le tableau, $${cc(a)} \\leqslant ${n} < ${cc(a + 1)}$. Des nombres positifs sont rangés comme leurs carrés, donc $${nb(a / 10)} \\leqslant \\sqrt{${n}} < ${nb((a + 1) / 10)}$ et $a = ${nb(a / 10)}$.`,
fautes: [{ a: txt((a + 1) / 10), m: `Le carré de ce nombre dépasse déjà $${n}$. Or $a$ ne doit pas dépasser $c$.` }, { a: I.filter((k) => k !== a && k !== a + 1).map((k) => txt(k / 10)), m: `Compare $${n}$ aux nombres de la colonne $x^2$ : entre lesquels se trouve-t-il ?` }, { a: [cc(a), cc(a + 1)].map((x) => x.replace('{,}', ',')), m: 'Ce nombre est une aire, lue dans la colonne $x^2$. On cherche une longueur.' }, { a: txt(n / 4), m: 'Tu as divisé l\'aire par $4$. L\'aire d\'un carré est le carré de son côté.' }]
});
}
],
3: [
() => {
const [nom, T0, c, k, f] = SOMMES(), i = c / f, j = k / f, dev = `${c}n + ${k}`, fac = `${f}(${i === 1 ? '' : i}n + ${j})`;
return exo({
title: 'Un multiple caché dans une somme', skill: 'Démontrer avec le calcul littéral et les multiples',
statement: `Soit $n$ un entier. On additionne ${nom} : ${T0.map((t) => `$${t}$`).join(', ').replace(/, ([^,]*)$/, ' et $1')}.\n\nÉcrire la somme sous la forme d'un produit, avec le plus grand nombre entier possible en facteur.`, answer: COD(fac), answerType: 'factorisation', placeholder: 'Par exemple 7(n+3)',
hint1: 'Réduis d\'abord la somme : regroupe les termes en $n$, puis les nombres.', hint2: `La somme réduite est $${dev}$. ${c === k ? 'Quel facteur commun vois-tu ?' : `Par quel nombre peut-on diviser à la fois $${c}$ et $${k}$ ?`}`,
solution: `La somme réduite est $${dev}$.\n\n${c === k ? `Les deux termes ont $${f}$ en facteur :` : `Le plus grand diviseur commun de $${c}$ et $${k}$ est $${f}$ :`}\n$$${dev} = ${fac}$$\n\nComme $${i === 1 ? '' : i}n + ${j}$ est un entier, cette somme est toujours un multiple de $${f}$.`,
fautes: [...(k !== j ? [{ a: `${f}(${i === 1 ? '' : i}n+${k})`, m: `Développe ton résultat : le nombre $${k}$ doit lui aussi être divisé par le facteur.` }] : []), { a: `${c}n`, m: 'Tu as additionné les termes en $n$, mais les nombres ont disparu.' }, { a: `${c + k}n`, m: `$${c}n$ et $${k}$ ne s'additionnent pas : l'un contient $n$, l'autre non.` }]
});
},
() => {
const e = pick([2, 3, 5, 6, 7]), [a, b] = cherche(() => [rnd(2, 5), rnd(2, 5)], ([x, y]) => x !== y && Math.max(x, y) / Math.min(x, y) <= 2.1), [A, B] = [a * a * e, b * b * e], som = Math.random() < 0.6, r = som ? a + b : Math.abs(a - b), g = Math.max(a, b), u = Math.min(270 / (a + b), 34);
const x1 = a * u, x2 = (a + b) * u, y0 = g * u, petit = Math.min(a, b);
const s = rect(0, y0 - a * u, a * u, a * u, { fond: C.bleu, f: 0.14, c: C.bleu }) + rect(x1, y0 - b * u, b * u, b * u, { fond: C.orange, f: 0.14, c: C.orange }) + T(a * u / 2, y0 - a * u / 2 + 5, `${A} cm²`, { t: 13 }) + T(x1 + b * u / 2, y0 - b * u / 2 + 5, `${B} cm²`, { t: 13 })
+ (som ? point([0, y0]) + point([x2, y0]) + T(-2, y0 + 20, 'M', { g: 700 }) + T(x2 + 2, y0 + 20, 'P', { g: 700 }) + L(10, y0 + 15, x2 - 10, y0 + 15, { c: C.rouge, w: 1.6, d: '5 4' })
: point([x1, y0 - petit * u]) + point([x1, y0 - g * u]) + T(x1, y0 - g * u - 9, 'P', { g: 700 }) + T(x1 + (a > b ? 14 : -14), y0 - petit * u - 7, 'M', { g: 700 }) + L(x1, y0 - petit * u, x1, y0 - g * u, { c: C.rouge, w: 3 }));
const dit = `Deux carrés posés côte à côte sur une même ligne. Aire du carré de gauche : ${A} cm². Aire du carré de droite : ${B} cm². ${som ? 'M est le coin en bas à gauche du premier carré, P le coin en bas à droite du second : le segment MP longe les deux carrés.' : 'M est un sommet du petit carré, P un sommet du grand, juste au-dessus sur la même verticale : MP est la hauteur dont le grand carré dépasse le petit.'}`;
const op = som ? '+' : '-', [U, V, ku, kv] = som ? [A, B, a, b] : [g * g * e, petit * petit * e, g, petit], P = (k) => rac(k, e);
return exo({
title: 'Deux carrés côte à côte', skill: 'Réduire une somme de racines carrées dans un problème',
statement: `Les aires de ces deux carrés sont écrites à l'intérieur.${fig(dit, s)}Quelle est la longueur exacte $MP$, en cm ?\n\n*Donner la forme $a\\sqrt{b}$ la plus simple, par exemple 4√11.*`, answer: P(r),
hint1: 'Comment trouve-t-on le côté d\'un carré quand on connaît son aire ?', hint2: `$MP = \\sqrt{${U}} ${op} \\sqrt{${V}}$ : simplifie chaque racine avant de réduire.`,
solution: `Le côté d'un carré est la racine carrée de son aire : les côtés mesurent $\\sqrt{${A}}$ cm et $\\sqrt{${B}}$ cm.\n\n$$\\begin{aligned} MP &= \\sqrt{${U}} ${op} \\sqrt{${V}} \\\\ &= ${racT(ku, e)} ${op} ${racT(kv, e)} \\\\ &= ${racT(r, e)} \\end{aligned}$$\n\nLa longueur $MP$ est $${racT(r, e)}$ cm.`,
fautes: uniques([{ a: [`√${U + (som ? V : -V)}`, d2(U + (som ? V : -V))], m: `Tu as ${som ? 'additionné' : 'soustrait'} les aires sous une seule racine. On calcule d'abord chaque côté, car $\\sqrt{a ${op} b}$ n'est pas égal à $\\sqrt{a} ${op} \\sqrt{b}$.` }, { a: P(ku * ku + (som ? 1 : -1) * kv * kv), m: !som && ku - kv === 1 ? 'Contrôle deux choses : $\\sqrt{k^2} = k$ quand un carré parfait sort de la racine, puis l\'opération à faire entre les deux côtés.' : 'Les carrés parfaits sont bien trouvés, mais ils sortent de la racine en perdant leur carré.' }, { a: String(U + (som ? V : -V)), m: 'Tu as calculé avec les aires, en cm². On demande une longueur.' }, { a: P(som ? Math.abs(a - b) : a + b), m: 'Les deux racines sont bien simplifiées. Regarde sur la figure s\'il faut ajouter ou retrancher les côtés.' }, { a: P(a * b), m: 'Tu as multiplié les coefficients. On réduit comme avec des $x$ : seuls les coefficients s\'ajoutent ou se retranchent.' }])
});
function d2(x) { const [k, m] = (() => { let z = 1; for (let i = 2; i * i <= x; i++) if (x % (i * i) === 0) z = i; return [z, x / (z * z)]; })(); return m === 1 ? String(k) : rac(k, m); }
},
() => {
const V = [['La somme de deux nombres décimaux est toujours un nombre décimal.', 'On les écrit avec le même dénominateur $10^n$ : la somme est encore de la forme $\\dfrac{a}{10^n}$.'], ['Le produit de deux nombres rationnels est toujours un nombre rationnel.', '$\\dfrac{a}{b} \\times \\dfrac{c}{d} = \\dfrac{ac}{bd}$ est un quotient de deux entiers.'], ['La différence de deux entiers relatifs est toujours un entier relatif.', 'Soustraire un entier, c\'est ajouter son opposé, qui est aussi un entier.'], ['La somme d\'un nombre rationnel et d\'un nombre irrationnel est toujours un nombre irrationnel.', 'Sinon, l\'irrationnel serait la différence de deux rationnels, donc un rationnel.'], ['L\'inverse d\'un nombre rationnel non nul est toujours un nombre rationnel.', 'L\'inverse de $\\dfrac{a}{b}$ est $\\dfrac{b}{a}$, encore un quotient de deux entiers.']];
const F = [pick([['Le quotient de deux entiers non nuls est toujours un nombre décimal.', 'Contre-exemple : $\\dfrac{5}{6} = 0{,}8333\\ldots$'], ['L\'inverse d\'un nombre décimal non nul est toujours un nombre décimal.', 'Contre-exemple : $3$ est décimal, mais son inverse $\\dfrac{1}{3}$ ne l\'est pas.']]), ['La différence de deux entiers naturels est toujours un entier naturel.', 'Contre-exemple : $2 - 5 = -3$.'], pick([['Le produit de deux nombres irrationnels est toujours un nombre irrationnel.', 'Contre-exemple : $\\sqrt{2} \\times \\sqrt{8} = \\sqrt{16} = 4$.'], ['Le carré d\'un nombre irrationnel est toujours un nombre irrationnel.', 'Contre-exemple : $(\\sqrt{5})^2 = 5$.']]), ['La moyenne de deux nombres entiers est toujours un nombre entier.', 'Contre-exemple : la moyenne de $1$ et de $2$ est $1{,}5$.'], ['La racine carrée d\'un entier naturel est toujours un nombre irrationnel.', 'Contre-exemple : $\\sqrt{9} = 3$.']];
const j = rnd(1, 3), P = [...tire(V, 4 - j), ...tire(F, j)].map(([t, p], i) => ({ t, v: i < 4 - j, p }));
return multi({ titre: 'Rester dans le même ensemble', competence: 'Démontrer une propriété ou trouver un contre-exemple', sujet: 'Une affirmation avec « toujours » est vraie si elle est vraie dans **tous** les cas.', question: 'Quelles affirmations sont vraies ?', propositions: P, indice: 'Cherche un contre-exemple avec des nombres simples. Si tu n\'en trouves pas, essaie de démontrer.', indice2: 'Pense aux nombres négatifs, à $\\dfrac{1}{3}$ et aux racines carrées comme $\\sqrt{2}$, $\\sqrt{4}$ ou $\\sqrt{8}$.' });
},
() => {
const v = rnd(0, 2), e = v === 2 ? 3 : 2, [m, n] = v === 2 ? cherche(() => { const x = rnd(3, 9); return [x, x ** 3 + rnd(5, 3 * x * x - 5)]; }, () => true) : cherche(() => { const x = rnd(12, 45); return [x, x * x + rnd(4, 2 * x - 4)]; }, () => true);
const code = v === 1 ? ['k = 0', `while k ** 2 < ${n}:`, '    k = k + 1', 'print(k)'] : ['k = 0', `while (k + 1) ** ${e} <= ${n}:`, '    k = k + 1', 'print(k)'], r = v === 1 ? m + 1 : m, w = (x) => x ** e;
return exo({
title: 'Un balayage en Python', skill: 'Lire un encadrement par balayage',
statement: `Voici un programme Python.${programme(code, 'python')}Quel nombre s'affiche ?`, answer: String(r),
hint1: 'À quelle condition la boucle s\'arrête-t-elle ? Inutile d\'écrire tous les tours.', hint2: v === 1 ? `Cherche le premier entier dont le carré atteint ou dépasse $${n}$.` : `Cherche le plus grand entier dont le ${e === 2 ? 'carré' : 'cube'} ne dépasse pas $${n}$.`,
solution: `${v === 1 ? `La boucle continue tant que le carré de \`k\` est strictement plus petit que $${n}$ : elle s'arrête au premier entier qui atteint ou dépasse cette valeur.` : `La boucle avance tant que le ${e === 2 ? 'carré' : 'cube'} de l'entier suivant ne dépasse pas $${n}$ : \`k\` s'arrête juste avant de dépasser.`}\n\n$${m}^${e} = ${nb(w(m))}$ et $${m + 1}^${e} = ${nb(w(m + 1))}$ : le programme affiche $${r}$.${e === 2 ? `\n\nOn en déduit $${m} < \\sqrt{${n}} < ${m + 1}$.` : ''}`,
fautes: [{ a: String(v === 1 ? m : m + 1), m: v === 1 ? `Avec \`k\` $= ${m}$, la condition est encore vraie : la boucle fait un tour de plus.` : `Pour arriver à cette valeur, il faudrait que son ${e === 2 ? 'carré' : 'cube'} ne dépasse pas $${n}$. Calcule-le.` }, { a: [String(n), String(w(m)), String(w(m + 1))], m: 'Le programme affiche `k`, et non la valeur à laquelle on compare sa puissance.' }, { a: [String(Math.floor(n / e)), String(Math.ceil(n / e))], m: '`**` est une puissance, pas une multiplication.' }]
});
}
],
4: [
() => {
const chif = (x) => String(x).split('').reduce((s, c) => s + Number(c), 0);
const D = cherche(() => {
const a = pick([7, 8, 9, 11, 12, 13]), b = pick([4, 5, 6, 9, 10]), r = rnd(1, b - 1), lo = pick([100, 200, 300, 400, 500, 600, 700, 800]), hi = lo + 99, s = rnd(5, 17), T3 = pick([['La somme de ses chiffres est $S$.', (x) => chif(x) === s], ['Il est impair.', (x) => x % 2 === 1], ['Il n\'est pas divisible par $3$.', (x) => x % 3 !== 0], ['Il est divisible par $3$.', (x) => x % 3 === 0]]);
const c = [(x) => x % a === 0, (x) => x % b === r, T3[1]], tous = Array.from({ length: 100 }, (_, i) => lo + i), ok = (l) => tous.filter((x) => l.every((g) => g(x)));
return { a, b, r, lo, hi, s, t: T3[0].replace('S', s), c, ok, sol: ok(c) };
}, (x) => x.sol.length === 1 && [0, 1, 2].every((i) => x.ok(x.c.filter((_, j) => j !== i)).length > 1) && x.ok([x.c[0], x.c[1]]).length <= 5);
const { a, b, r, lo, hi, t, c, ok, sol: [n] } = D, sauf = (i) => ok(c.filter((_, j) => j !== i)).filter((x) => x !== n), deux = ok([c[0], c[1]]);
return exo({
title: 'Le nombre du cadenas', skill: 'Combiner des informations sur les multiples et les restes',
statement: `Le code d'un cadenas est un entier compris entre $${lo}$ et $${hi}$.\n\n- C'est un multiple de $${a}$.\n- Le reste de sa division euclidienne par $${b}$ est $${r}$.\n- ${t}\n\nQuel est ce code ?`, answer: String(n),
hint1: `Commence par la condition qui laisse le moins de nombres : écris les multiples de $${a}$ à partir de $${Math.ceil(lo / a) * a}$.`, hint2: `Garde ceux qui ont pour reste $${r}$ dans la division par $${b}$${b === 10 ? ' : regarde leur dernier chiffre' : b === 5 ? ' : regarde leur dernier chiffre' : ''}, puis utilise la dernière condition.`,
solution: `On écrit les multiples de $${a}$ compris entre $${lo}$ et $${hi}$, et on garde ceux dont le reste dans la division par $${b}$ est $${r}$ : ${deux.map((x) => `$${x}$`).join(', ')}.\n\nLa dernière condition n'en laisse qu'un : le code est $${n}$. On vérifie : $${n} = ${a} \\times ${n / a}$ et $${n} = ${b} \\times ${Math.floor(n / b)} + ${r}$.`,
fautes: [{ a: sauf(2).map(String), m: 'Les deux premières conditions sont vérifiées, mais pas la dernière.' }, { a: sauf(0).map(String), m: `Ce nombre n'est pas un multiple de $${a}$ : pose la division.` }, { a: sauf(1).map(String), m: `Calcule le reste de la division de ce nombre par $${b}$ : ce n'est pas $${r}$.` }].filter((f) => f.a.length)
});
},
() => {
const [d, lg] = pick([[7, 6], [7, 6], [13, 6], [37, 3], [27, 3], [41, 5]]), k = cherche(() => rnd(1, d - 1), (x) => pgcd(x, d) === 1), per = String(Math.round(k * (10 ** lg - 1) / d)).padStart(lg, '0'), som = Math.random() < 0.4;
const s = per.split('').reduce((x, y) => x + Number(y), 0), R = som ? pick([30, 60, 90, 120]) : cherche(() => rnd(40, 400), (x) => { const i = x % lg, z = per[(i + lg - 1) % lg]; return i > 0 && per[i] !== z && per[(i + lg - 2) % lg] !== z; }), t = Math.floor(R / lg), i = R % lg;
const ec = `0{,}${per.replace(/(...)(?=.)/g, '$1\\,')}\\,${per.replace(/(...)(?=.)/g, '$1\\,')}\\ldots`, deb = `Quand on divise $${k}$ par $${d}$, les mêmes chiffres reviennent sans fin :\n\n$$\\frac{${k}}{${d}} = ${ec}$$\n\n`;
return exo({
title: 'Un chiffre très loin après la virgule', skill: 'Utiliser la période d\'un nombre rationnel',
statement: som ? `${deb}Quelle est la somme des $${R}$ premiers chiffres après la virgule ?` : `${deb}Quel est le $${R}$ᵉ chiffre après la virgule ?`, answer: som ? String(R / lg * s) : per[(i + lg - 1) % lg],
hint1: 'Quel est le plus petit groupe de chiffres qui se répète ? Combien a-t-il de chiffres ?', hint2: som ? `Combien de groupes de $${lg}$ chiffres y a-t-il dans $${R}$ chiffres ?` : `Le groupe a $${lg}$ chiffres : fais la division euclidienne de $${R}$ par $${lg}$.`,
solution: som ? `Le groupe $${per}$, de $${lg}$ chiffres, se répète. $${R} \\div ${lg} = ${R / lg}$ : on additionne $${R / lg}$ groupes entiers.\n\nLa somme des chiffres d'un groupe est $${per.split('').filter((x) => x !== '0').join(' + ')} = ${s}$.\n\nLa somme cherchée est $${R / lg} \\times ${s} = ${R / lg * s}$.`
: `Le groupe $${per}$, de $${lg}$ chiffres, se répète.\n\n$${R} = ${lg} \\times ${t} + ${i}$ : après $${t}$ groupes entiers, il faut encore avancer de $${i}$ ${i > 1 ? 'chiffres' : 'chiffre'}.\n\nLe chiffre cherché est donc à la place $${i}$ dans le groupe : c'est $${per[(i + lg - 1) % lg]}$.`,
fautes: som ? [{ a: String(s), m: 'C\'est la somme des chiffres d\'un seul groupe. Combien de fois ce groupe apparaît-il ?' }, { a: String(R * s), m: `Tu as multiplié par le nombre de chiffres. Compte plutôt les groupes de $${lg}$ chiffres.` }, { a: String(R / lg), m: 'C\'est le nombre de groupes. Il reste à additionner leurs chiffres.' }]
: [{ a: String(R), m: 'C\'est le rang du chiffre. On demande le chiffre écrit à cette place.' }, { a: [...new Set(per)].filter((x) => x !== per[(i + lg - 1) % lg]), m: `Ce chiffre est bien dans le groupe, mais pas à la bonne place. Fais la division euclidienne de $${R}$ par la longueur du groupe : que dit le reste ?` }]
});
},
() => {
const m = rnd(3, 12, [5]), p = pick([7, 11, 13, 17]), v = rnd(0, 3);
const [sujet, etapes, retenir] = [
[`On sait que $\\sqrt{2}$ est irrationnel. On veut démontrer que $N = ${m} + \\sqrt{2}$ est irrationnel aussi.`, [`On suppose que $N$ est égal à un nombre rationnel $r$ : $${m} + \\sqrt{2} = r$.`, `On isole la racine carrée : $\\sqrt{2} = r - ${m}$.`, 'Le membre de droite de cette égalité est la différence de deux rationnels : il est rationnel.', 'Le membre de gauche, $\\sqrt{2}$, est donc rationnel lui aussi.', 'C\'est contraire à ce que l\'on sait : la supposition de départ est fausse.'], 'On se ramène à un résultat déjà démontré, ici l\'irrationalité de $\\sqrt{2}$.'],
[`On sait que $\\sqrt{2}$ est irrationnel. On veut démontrer que $N = ${m}\\sqrt{2}$ est irrationnel aussi.`, [`On suppose que $N$ est égal à un nombre rationnel $r$ : $${m}\\sqrt{2} = r$.`, `On isole la racine carrée : $\\sqrt{2} = \\dfrac{r}{${m}}$.`, 'Le membre de droite de cette égalité est le quotient de deux rationnels : il est rationnel.', 'Le membre de gauche, $\\sqrt{2}$, est donc rationnel lui aussi.', 'C\'est contraire à ce que l\'on sait : la supposition de départ est fausse.'], 'On se ramène à un résultat déjà démontré, ici l\'irrationalité de $\\sqrt{2}$.'],
[`On veut démontrer que $\\dfrac{1}{${p}}$ n'est pas un nombre décimal.`, [`On suppose que $\\dfrac{1}{${p}} = \\dfrac{a}{10^n}$, avec $a$ entier et $n$ entier naturel.`, `On multiplie les deux membres par $${p} \\times 10^n$ : $10^n = ${p}a$.`, `D'après cette égalité, $10^n$ est un multiple de $${p}$ : le nombre premier $${p}$ figure donc dans sa décomposition.`, 'Or ce nombre premier n\'y figure pas : cette décomposition ne contient que $2$ et $5$.', `C'est une contradiction : $\\dfrac{1}{${p}}$ n'est pas décimal.`], 'Les seuls facteurs premiers de $10^n$ sont $2$ et $5$ : c\'est ce qui bloque.'],
['Soit $n$ un entier dont le carré est pair. On veut démontrer par l\'absurde que $n$ est pair.', ['On suppose que $n$ est impair.', 'Alors il existe un entier $k$ tel que $n = 2k + 1$.', 'On élève cette égalité au carré : $n^2 = 4k^2 + 4k + 1$.', 'On met $2$ en facteur dans les deux premiers termes : $n^2 = 2(2k^2 + 2k) + 1$.', 'Donc $n^2$ est impair, ce qui contredit l\'énoncé : $n$ est pair.'], 'On suppose le contraire de la conclusion, jamais le contraire de l\'énoncé.']
][v];
return ordre({ titre: 'Un raisonnement par l\'absurde à reconstituer', competence: 'Raisonner par l\'absurde', sujet: `${sujet} Les étapes sont mélangées.`, etapes, retenir, redaction: true, indice: 'Un raisonnement par l\'absurde commence par supposer le contraire de ce qu\'on veut démontrer.' });
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["2N1"] = "722aea";
