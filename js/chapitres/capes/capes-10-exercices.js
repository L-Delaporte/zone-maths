// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsCapes.js, js/complementsCapesB.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
gen_capes_10(t) {
if (this._cp_static()) return null;
const C = 'capes-10';
const primes = [5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];
const inv = (a, m) => { for (let x = 1; x < m; x++) if ((a * x) % m === 1) return x; return null; };
if (t === 1 && this.randInt(0, 1)) {
let ps; let es; let n;
do {
ps = this.pickDistinct([2, 3, 5, 7], this.randInt(2, 3)).sort((u, v) => u - v);
es = ps.map(() => this.randInt(1, 3));
n = ps.reduce((r, p, i) => r * p ** es[i], 1);
} while (n > 2000);
const cnt = es.reduce((r, e) => r * (e + 1), 1);
return this.makeExact(C, 1, 'Nombre de diviseurs d\'un entier',
'Exploiter la décomposition en facteurs premiers',
`Combien l'entier $${n}$ possède-t-il de diviseurs positifs ?`,
String(cnt),
'Décompose l\'entier en produit de facteurs premiers.',
'Si $n = \\prod p_i^{\\alpha_i}$, un diviseur positif est un produit $\\prod p_i^{\\beta_i}$ avec $0 \\le \\beta_i \\le \\alpha_i$ : compte les choix pour chaque exposant.',
`$${n} = ${ps.map((p, i) => this.pow(String(p), es[i])).join(' \\times ')}$. Un diviseur positif est déterminé par le choix des exposants : il y en a $${es.map((e) => e + 1).join(' \\times ')} = ${cnt}$.`,
{ instruction: 'Saisir un nombre entier.' });
}
if (t === 1) {
const g = this.randChoice([2, 3, 4, 5, 6, 7, 8, 9, 12, 15]);
let a; let b;
do { a = g * this.randInt(4, 40); b = g * this.randInt(4, 40); } while (a === b);
const G = this.gcd(a, b);
const steps = [];
let x = Math.max(a, b); let y = Math.min(a, b);
while (y) { steps.push(x % y ? `${x} = ${Math.floor(x / y)} \\times ${y} + ${x % y}` : `${x} = ${Math.floor(x / y)} \\times ${y}`); [x, y] = [y, x % y]; }
return this.makeExact(C, 1, 'PGCD par l\'algorithme d\'Euclide',
'Mettre en œuvre l\'algorithme d\'Euclide',
`Calculer $\\operatorname{pgcd}(${a}, ${b})$.`,
String(G),
'Algorithme d\'Euclide : $\\operatorname{pgcd}(a, b) = \\operatorname{pgcd}(b, r)$ où $r$ est le reste de la division de $a$ par $b$.',
'Le PGCD est le dernier reste non nul.',
`Divisions successives : $${steps.join('$ ; $')}$. Le dernier reste non nul est $${G}$.`,
{ instruction: 'Saisir un nombre entier.' });
}
if (t === 2 && this.randInt(0, 1)) {
const p2 = this.randChoice([5, 7, 11, 13, 17, 19, 23]);
const a2 = this.randInt(2, p2 - 1);
let N2;
do { N2 = this.randInt(50, 500); } while (N2 % (p2 - 1) === 0);
const r2 = N2 % (p2 - 1);
let val = 1;
for (let i = 0; i < r2; i++) val = (val * a2) % p2;
return this.makeExact(C, 2, 'Reste d\'une puissance et petit théorème de Fermat',
'Réduire un exposant à l\'aide du petit théorème de Fermat',
`Déterminer le reste de la division euclidienne de $${a2}^{${N2}}$ par $${p2}$.`,
String(val),
`$${p2}$ est premier et ne divise pas $${a2}$ : d'après le petit théorème de Fermat, $${a2}^{${p2 - 1}} \\equiv 1 \\pmod{${p2}}$.`,
`Effectue la division euclidienne de l'exposant : $${N2} = ${Math.floor(N2 / (p2 - 1))} \\times ${p2 - 1} + ${r2}$.`,
`$${N2} = ${Math.floor(N2 / (p2 - 1))} \\times ${p2 - 1} + ${r2}$, donc $${a2}^{${N2}} \\equiv \\left(${a2}^{${p2 - 1}}\\right)^{${Math.floor(N2 / (p2 - 1))}} \\times ${a2}^{${r2}} \\equiv ${a2}^{${r2}} \\equiv ${val} \\pmod{${p2}}$. Comme $0 \\le ${val} \\lt ${p2}$, le reste est $${val}$.`,
{ instruction: 'Saisir un nombre entier.' });
}
if (t === 2) {
const p = this.randChoice(primes); const a = this.randInt(2, p - 1);
const x = inv(a, p);
return this.makeExact(C, 2, 'Inverse modulaire',
'Déterminer un inverse modulo $p$ (Bézout ou Fermat)',
`Déterminer l'inverse de $${a}$ dans $\\mathbb{Z}/${p}\\mathbb{Z}$, c'est-à-dire l'unique $x \\in \\{1, \\dots, ${p - 1}\\}$ tel que $${a}x \\equiv 1 \\pmod{${p}}$.`,
String(x),
`$${p}$ est premier et ne divise pas $${a}$ : une relation de Bézout $${a}u + ${p}v = 1$ existe.`,
'Applique l\'algorithme d\'Euclide étendu (ou teste les multiples de $' + a + '$).',
`$${a} \\times ${x} = ${a * x} = ${Math.floor(a * x / p)} \\times ${p} + 1$, donc $${a} \\times ${x} \\equiv 1 \\pmod{${p}}$ : l'inverse est $${x}$.`,
{ instruction: 'Saisir un nombre entier.' });
}
if (t === 3) {
if (this.randInt(0, 1)) {
let m1 = this.randInt(3, 11); let m2 = this.randInt(3, 13);
while (this.gcd(m1, m2) !== 1 || m1 === m2) { m1 = this.randInt(3, 11); m2 = this.randInt(3, 13); }
const r1 = this.randInt(0, m1 - 1); const r2 = this.randInt(0, m2 - 1);
let x = 0;
while (x % m1 !== r1 || x % m2 !== r2) x++;
return this.makeExact(C, 3, 'Théorème des restes chinois',
'Résoudre un système de congruences',
`Déterminer le plus petit entier naturel $x$ tel que $x \\equiv ${r1} \\pmod{${m1}}$ et $x \\equiv ${r2} \\pmod{${m2}}$.`,
String(x),
`$${m1}$ et $${m2}$ sont premiers entre eux : la solution est unique modulo $${m1 * m2}$.`,
`Écris $x = ${r1} + ${m1}k$ et résous la congruence obtenue modulo $${m2}$.`,
`Les solutions sont les $x \\equiv ${x} \\pmod{${m1 * m2}}$ : en effet $${r1 ? `${x} = ${Math.floor(x / m1)} \\times ${m1} + ${r1}` : `${x} = ${Math.floor(x / m1)} \\times ${m1}`}$ et $${r2 ? `${x} = ${Math.floor(x / m2)} \\times ${m2} + ${r2}` : `${x} = ${Math.floor(x / m2)} \\times ${m2}`}$. Le plus petit entier naturel est $${x}$.`,
{ instruction: 'Saisir un nombre entier.' });
}
const ps = this.pickDistinct([2, 3, 5, 7, 11], 2).sort((u, v) => u - v);
const e1 = this.randInt(1, 3); const e2 = this.randInt(1, 2);
const n = ps[0] ** e1 * ps[1] ** e2;
const phi = ps[0] ** (e1 - 1) * (ps[0] - 1) * ps[1] ** (e2 - 1) * (ps[1] - 1);
return this.makeExact(C, 3, 'Indicatrice d\'Euler',
'Calculer $\\varphi(n)$ à partir de la décomposition en facteurs premiers',
`Calculer $\\varphi(${n})$, nombre d'entiers de $\\{1, \\dots, ${n}\\}$ premiers avec $${n}$.`,
String(phi),
`Décompose $${n}$ en facteurs premiers.`,
'$\\varphi(p^k) = p^{k-1}(p - 1)$ et $\\varphi$ est multiplicative.',
`$${n} = ${this.pow(String(ps[0]), e1)} \\times ${this.pow(String(ps[1]), e2)}$, donc $\\varphi(${n}) = \\varphi(${ps[0] ** e1})\\,\\varphi(${ps[1] ** e2}) = ${ps[0] ** (e1 - 1) * (ps[0] - 1)} \\times ${ps[1] ** (e2 - 1) * (ps[1] - 1)} = ${phi}$.`,
{ instruction: 'Saisir un nombre entier.' });
}
if (this.randInt(0, 1)) {
let a4; let b4; let c4; let x4; let y4;
do {
a4 = this.randInt(3, 13); b4 = this.randInt(3, 13); c4 = this.randInt(30, 200);
x4 = 0;
if (this.gcd(a4, b4) !== 1 || a4 === b4) { x4 = -1; continue; }
while ((c4 - a4 * x4) % b4 !== 0) x4++;
y4 = (c4 - a4 * x4) / b4;
} while (x4 < 0 || y4 < 0);
const K = Math.floor(y4 / a4);
return this.makeExact(C, 4, 'Solutions positives d\'une équation diophantienne',
'Dénombrer les solutions naturelles à partir de la solution générale',
`Combien l'équation $${a4}x + ${b4}y = ${c4}$ admet-elle de solutions $(x ; y) \\in \\mathbb{N}^2$ ?`,
String(K + 1),
`Comme $\\operatorname{pgcd}(${a4}, ${b4}) = 1$, à partir d'une solution particulière $(x_0 ; y_0)$, les solutions entières sont $x = x_0 + ${b4}k$, $y = y_0 - ${a4}k$, $k \\in \\mathbb{Z}$.`,
`Une solution particulière est $(${x4} ; ${y4})$ ; traduis $x \\ge 0$ et $y \\ge 0$ sur $k$.`,
`Une solution particulière est $(${x4} ; ${y4})$, car $${a4} \\times ${x4} + ${b4} \\times ${y4} = ${c4}$. Les solutions entières sont $x = ${x4} + ${b4}k$ et $y = ${y4} - ${a4}k$ (théorème de Gauss). Comme $${x4} \\lt ${b4}$, $x \\ge 0$ équivaut à $k \\ge 0$ ; et $y \\ge 0$ équivaut à $k \\le ${y4 % a4 === 0 ? K : `${this.frac(y4, a4)}$, soit $k \\le ${K}`}$. Il y a donc $${K + 1}$ solution${K + 1 > 1 ? 's' : ''}.`,
{ instruction: 'Saisir un nombre entier.' });
}
let p; let q; let e; let phi;
do {
[p, q] = this.pickDistinct([5, 7, 11, 13, 17, 19, 23], 2);
phi = (p - 1) * (q - 1);
e = this.randChoice([3, 5, 7, 11, 13, 17]);
} while (this.gcd(e, phi) !== 1 || e >= phi);
const d = inv(e, phi);
return this.makeExact(C, 4, 'Clé privée RSA',
'Calculer l\'exposant de déchiffrement RSA',
`Dans le cryptosystème RSA, on prend $p = ${p}$, $q = ${q}$ (donc $n = ${p * q}$) et l'exposant public $e = ${e}$. Déterminer l'exposant privé $d \\in \\{1, \\dots, \\varphi(n) - 1\\}$ tel que $ed \\equiv 1 \\pmod{\\varphi(n)}$.`,
String(d),
'$\\varphi(n) = (p - 1)(q - 1)$.',
`$\\varphi(n) = ${phi}$ ; cherche l'inverse de $${e}$ modulo $${phi}$ (Euclide étendu).`,
`$\\varphi(n) = ${p - 1} \\times ${q - 1} = ${phi}$ et $${e} \\times ${d} = ${e * d} = ${Math.floor(e * d / phi)} \\times ${phi} + 1$, donc $d = ${d}$. Le déchiffrement $c \\mapsto c^{d} \\bmod ${p * q}$ inverse le chiffrement $m \\mapsto m^{${e}} \\bmod ${p * q}$ (petit théorème de Fermat et restes chinois).`,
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
const pm = (n) => (n < 0 ? `- ${nb(-n)}` : `+ ${nb(n)}`);
const red = (a, b) => { const g = pgcd(a, b) * (b < 0 ? -1 : 1); return [a / g + 0, b / g]; };
const fr = (a, b = 1) => { const [p, q] = red(a, b); return q === 1 ? nb(p) : r`${p < 0 ? '-' : ''}\frac{${nb(Math.abs(p))}}{${nb(q)}}`; };
const lin = (T) => {
let s = '';
for (const [c, v] of T) { if (!c) continue; const a = Math.abs(c), t = v ? (a === 1 ? v : nb(a) + v) : nb(a); s += s ? (c < 0 ? ' - ' : ' + ') + t : (c < 0 ? '-' : '') + t; }
return s || '0';
};
const rep = (l) => `(${l.join(';')})`;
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
const prevoir = (o) => exo({
title: `Prévoir une erreur d'élève : ${o.titre}`, skill: 'Comprendre une procédure d\'élève',
statement: `${o.contexte}\n\n${o.copies.map((c) => `• ${c}`).join('\n\n')}\n\nIl fait toujours la même erreur. **${o.demande}**${o.note ? `\n\n*${o.note}*` : ''}`,
answer: o.answer, placeholder: o.placeholder || 'Ce que l\'élève écrirait',
hint1: 'Refaire les calculs de l\'élève pour trouver la règle qu\'il applique, au lieu de chercher tout de suite le bon résultat.', hint2: o.indice,
solution: `**La règle de l'élève.** ${o.regle}\n\n**Ce qu'il répondrait.** ${o.calcul}\n\n**Le bon résultat.** ${o.juste}\n\n**Pour l'aider.** ${o.aide}`
});
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--fig-bleu, #2563eb)', RED = 'var(--fig-rouge, #dc2626)', GREEN = 'var(--fig-vert, #15803d)';
const R2 = (v) => Math.round(v * 100) / 100;
const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const ppcm = (a, b) => a * b / pgcd(a, b);
const premiersDe = (n) => { const f = []; for (let p = 2; p <= n; p++) if (n % p === 0) { let e = 0; while (n % p === 0) { n /= p; e++; } f.push([p, e]); } return f; };
const divis = (n) => Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0);
const reduit = (a, b) => (a === b ? String(b) : r`${a} \equiv ${b}`);
const ecrire = (F) => F.map(([p, e]) => (e === 1 ? String(p) : `${p}^${e > 9 ? `{${e}}` : e}`)).join(r` \times `);
const ariDivision = () => {
const b = rnd(5, 23), q = -rnd(2, 19), rr = rnd(1, b - 1), a = b * q + rr;
return exo({
title: 'Division euclidienne d\'un entier négatif', skill: 'Respecter la condition sur le reste',
statement: r`**Donner le couple (quotient ; reste) de la division euclidienne de $${a}$ par $${b}$.**`,
answer: rep([q, rr]), placeholder: '(q ; r)', hint1: r`Le reste d'une division euclidienne n'est jamais négatif.`, hint2: r`On cherche $q$ et $r$ tels que $${a} = ${b}q + r$ avec $0 \le r < ${b}$. Chercher le plus grand multiple de $${b}$ inférieur ou égal à $${a}$.`,
solution: r`Le plus grand multiple de $${b}$ inférieur ou égal à $${a}$ est $${b} \times (${q}) = ${b * q}$.

Donc $${a} = ${b} \times (${q}) + ${rr}$, avec $0 \le ${rr} < ${b}$ : le quotient est $${q}$ et le reste $${rr}$.

L'écriture $${a} = ${b} \times (${q + 1}) - ${b - rr}$ est juste, mais ce n'est pas une division euclidienne.`
});
};
const ariPpcm = () => {
const g = rnd(2, 15), x = rnd(2, 9), y = rnd(2, 9, [x]);
if (pgcd(x, y) !== 1) return ariPpcm();
const a = g * x, b = g * y;
return exo({
title: 'Ppcm obtenu avec le pgcd', skill: 'Relier pgcd et ppcm',
statement: r`L'algorithme d'Euclide a donné $${a} \wedge ${b} = ${g}$.

**En déduire $${a} \vee ${b}$.**`,
answer: String(g * x * y), placeholder: 'Un entier', hint1: 'Il n\'est pas nécessaire de décomposer les deux nombres.', hint2: r`Pour $a, b \ge 1$ : $(a \wedge b)(a \vee b) = ab$.`,
solution: r`$(a \wedge b)(a \vee b) = ab$, donc $${a} \vee ${b} = \frac{${a} \times ${b}}{${g}} = ${a} \times ${y} = ${nb(g * x * y)}$.

Contrôle : $${nb(g * x * y)} = ${a} \times ${y} = ${b} \times ${x}$ est bien un multiple des deux nombres.`
});
};
const ariChiffre = () => {
const d = pick([9, 11]), n = 5, c = Array.from({ length: n }, (_, i) => rnd(i ? 0 : 1, 9)), i = rnd(1, 3), P = c.map((_, k) => (d === 9 ? 1 : (n - 1 - k) % 2 ? -1 : 1)), S = c.reduce((s, x, k) => s + (k === i ? 0 : x * P[k]), 0), sol = Array.from({ length: 10 }, (_, x) => x).filter((x) => (S + P[i] * x) % d === 0);
if (sol.length !== 1 || i === 1 && c[0] === 1) return ariChiffre();
const t = c.map((x, k) => (k === i ? 'x' : x)).join('');
return exo({
title: 'Chiffre effacé et divisibilité', skill: 'Démontrer et utiliser un critère de divisibilité',
statement: r`Le nombre de cinq chiffres $\overline{${t}}$, où $x$ est un chiffre effacé, est divisible par $${d}$.

**Que vaut $x$ ?**`,
answer: String(sol[0]), placeholder: 'Un chiffre', hint1: r`Écrire le nombre avec des puissances de $10$ et raisonner modulo $${d}$.`, hint2: d === 9 ? r`$10 \equiv 1 \pmod{9}$ : un entier est congru à la somme de ses chiffres.` : r`$10 \equiv -1 \pmod{11}$ : un entier est congru à la somme **alternée** de ses chiffres, en partant de la droite avec le signe $+$.`,
solution: r`${d === 9 ? r`$10 \equiv 1 \pmod{9}$, donc $10^k \equiv 1 \pmod{9}$ : le nombre est congru à la somme de ses chiffres, $${S} + x$.` : r`$10 \equiv -1 \pmod{11}$, donc $10^k \equiv (-1)^k \pmod{11}$ : le nombre est congru à la somme alternée de ses chiffres, $${P[i] < 0 ? `${S} - x` : `${S} + x`}$.`}

Il faut $${P[i] < 0 ? `${S} - x` : `${S} + x`} \equiv 0 \pmod{${d}}$ avec $0 \le x \le 9$. La seule solution est $x = ${sol[0]}$.`
});
};
const ariLegendre = () => {
const p = pick([2, 3, 5, 7]), n = rnd(p === 7 ? 30 : 20, 130), T = []; for (let q = p; q <= n; q *= p) T.push([q, Math.floor(n / q)]);
const s = T.reduce((a, t) => a + t[1], 0);
return exo({
title: 'Exposant d\'un nombre premier dans une factorielle', skill: 'Compter des multiples',
statement: r`**Quel est l'exposant de $${p}$ dans la décomposition de $${n}!$ en facteurs premiers ?**`,
answer: String(s), placeholder: 'Un entier', hint1: r`Compter les multiples de $${p}$ entre $1$ et $${n}$, puis ceux qui apportent un facteur de plus.`, hint2: r`Les multiples de $${p}$ apportent chacun un facteur $${p}$, les multiples de $${p * p}$ un facteur supplémentaire, etc.`,
solution: r`Entre $1$ et $${n}$ : ${T.map(([q, k]) => r`$${k}$ ${k > 1 ? 'multiples' : 'multiple'} de $${q}$`).join(', ')}.

Chaque multiple de $${p}$ apporte un facteur $${p}$, chaque multiple de $${p * p}$ un de plus, et ainsi de suite. L'exposant est $${T.map((t) => t[1]).join(' + ')} = ${s}$.${p === 5 ? r` C'est aussi le nombre de zéros à la fin de $${n}!$, car le facteur $2$ est plus fréquent que le facteur $5$.` : ''}`
});
};
const ariEleve = () => {
const L = [[4, 6], [6, 9], [4, 10], [6, 8], [6, 10], [9, 12], [8, 12], [10, 15], [6, 15], [12, 18], [14, 21], [10, 25]], [A, B, C] = melange(L);
return prevoir({
titre: 'divisible par deux nombres', contexte: 'Voici deux affirmations écrites par un élève.', copies: [`Un nombre divisible par $${A[0]}$ et par $${A[1]}$ est divisible par $${A[0] * A[1]}$.`, `Un nombre divisible par $${B[0]}$ et par $${B[1]}$ est divisible par $${B[0] * B[1]}$.`],
demande: r`Quel nombre écrirait-il pour « divisible par $${C[0]}$ et par $${C[1]}$ » ?`, answer: String(C[0] * C[1]), placeholder: 'Un entier', indice: r`Chercher un nombre divisible par $${A[0]}$ et par $${A[1]}$, mais pas par $${A[0] * A[1]}$.`,
regle: r`Il multiplie les deux nombres. Cette règle est vraie seulement s'ils sont premiers entre eux, d'après une conséquence du théorème de Gauss. Contre-exemple : $${ppcm(...A)}$ est divisible par $${A[0]}$ et par $${A[1]}$, mais pas par $${A[0] * A[1]}$.`,
calcul: r`$${C[0]} \times ${C[1]} = ${C[0] * C[1]}$.`, juste: r`Les multiples communs de $${C[0]}$ et $${C[1]}$ sont les multiples de leur ppcm, $${ppcm(...C)}$.`,
aide: r`Lui faire écrire la liste des multiples communs de $${C[0]}$ et $${C[1]}$ : elle commence à $${ppcm(...C)}$. Comparer ensuite avec $2$ et $3$, premiers entre eux, pour lesquels sa règle est juste.`
});
};
const ariCritique = (juste) => {
const g = rnd(2, 5), a1 = rnd(2, 7), n1 = rnd(3, 11), x0 = rnd(1, n1 - 1);
if (pgcd(a1, n1) !== 1 || pgcd(g, n1) === n1) return ariCritique(juste);
const n = g * n1, a = g * a1, b1 = a1 * x0 % n1, b = g * b1, inv = Array.from({ length: n1 }, (_, i) => i).find((i) => i * a1 % n1 === 1), bad = juste === true ? 2 : rnd(1, 3);
if (!b1 || inv < 2 || b1 % a1 === 0 || bad === 3 && inv * b1 % n1 === (inv + b1) % n1 || pgcd(a1, n) !== 1 && bad === 2 && juste !== true) return ariCritique(juste);
const M = bad === 2 ? n : n1, i2 = bad === 2 ? Array.from({ length: n }, (_, i) => i).find((i) => i * a1 % n === 1) : inv;
if (i2 === undefined) return ariCritique(juste);
const xs = i2 * b1 % M, sols = Array.from({ length: g }, (_, k) => x0 + k * n1);
return critique({
titre: 'équation de congruence', enonce: r`Résoudre dans $\mathbb{Z}$ l'équation $${a}x \equiv ${b} \pmod{${n}}$.`,
etapes: [bad === 1 ? r`$${a}$ n'est pas premier avec $${n}$, donc $${a}$ n'a pas d'inverse modulo $${n}$ : l'équation n'a pas de solution.` : r`$${a} \wedge ${n} = ${g}$ divise $${b}$ : l'équation a des solutions.`,
bad === 1 ? r`On contrôle ce résultat avec $x = 0$ : $0 \equiv ${b} \pmod{${n}}$ est faux.` : r`On divise par $${g}$ : l'équation équivaut à $${a1}x \equiv ${b1} \pmod{${M}}$.`,
bad === 1 ? r`L'ensemble des solutions est donc vide.` : bad === 3 ? r`Comme $${a1} \times ${inv} \equiv 1 \pmod{${n1}}$, on ajoute $${inv}$ aux deux membres : $x \equiv ${reduit(b1 + inv, (b1 + inv) % n1)} \pmod{${n1}}$.` : r`Comme $${a1} \times ${i2} \equiv 1 \pmod{${M}}$, on multiplie par $${i2}$ : $x \equiv ${reduit(i2 * b1, xs)} \pmod{${M}}$.`],
fausse: bad,
pourquoi: [r`L'absence d'inverse ne prouve pas l'absence de solution. La bonne condition est : $${a} \wedge ${n} = ${g}$ divise $${b}$. Elle est vérifiée, et $x = ${x0}$ est solution : $${a} \times ${x0} = ${a * x0} \equiv ${b} \pmod{${n}}$.`,
r`$${a}x \equiv ${b} \pmod{${n}}$ signifie $${a}x - ${b} = ${n}k$. En divisant par $${g}$, on divise **aussi le module** : $${a1}x - ${b1} = ${n1}k$.`,
r`Pour isoler $x$, on **multiplie** les deux membres par l'inverse de $${a1}$. Ajouter $${inv}$ ne fait pas disparaître le coefficient.`][bad - 1],
correction: r`$${a} \wedge ${n} = ${g}$ divise $${b}$, et l'équation équivaut à $${a1}x \equiv ${b1} \pmod{${n1}}$. L'inverse de $${a1}$ modulo $${n1}$ est $${inv}$, donc $x \equiv ${reduit(inv * b1, x0)} \pmod{${n1}}$. Entre $0$ et $${n - 1}$, il y a $${g}$ solutions : $${sols.join(' ; ')}$.`,
indice: r`Remplacer $x$ par une valeur proposée, ou par quelques petites valeurs, pour contrôler le résultat.`, indice2: r`Une congruence modulo $n$ est une égalité $ax - b = nk$ : la traduire ainsi avant de simplifier.`,
juste: juste === true ? { demande: r`**Quel est le plus petit entier positif solution de l'équation ?**`, answer: String(x0), placeholder: 'Un entier' } : null
});
};
const ariRectifier = () => ariCritique(true);
const ariPgcdParam = () => {
const a = rnd(2, 7), c = rnd(2, 7, [a]), b = rnd(1, 9), d = rnd(1, 9), D = Math.abs(a * d - b * c);
if (![5, 7, 11, 13, 17, 19, 23].includes(D) || pgcd(a, D) !== 1 || pgcd(c, D) !== 1) return ariPgcdParam();
const n = Array.from({ length: D }, (_, i) => i).find((i) => (a * i + b) % D === 0), inv = Array.from({ length: D }, (_, i) => i).find((i) => a * i % D === 1);
if (n < 2) return ariPgcdParam();
const s = a * d - b * c > 0 ? 1 : -1, u = lin([[s * a, `(${lin([[c, 'n'], [d, '']])})`], [-s * c, `(${lin([[a, 'n'], [b, '']])})`]]);
return exo({
title: 'Pgcd de deux expressions', skill: 'Éliminer la variable par combinaison linéaire',
statement: r`Pour $n \in \mathbb{N}$, on pose $d_n = (${lin([[a, 'n'], [b, '']])}) \wedge (${lin([[c, 'n'], [d, '']])})$.

**Quel est le plus petit entier naturel $n$ pour lequel $d_n > 1$ ?**`,
answer: String(n), placeholder: 'Un entier', hint1: r`Un diviseur commun divise toute combinaison des deux nombres : en trouver une qui ne dépend pas de $n$.`, hint2: r`Calculer $${u}$.`,
solution: r`$d_n$ divise $${u} = ${D}$. Ce nombre est premier, donc $d_n$ vaut $1$ ou $${D}$.

$d_n = ${D}$ si et seulement si $${D}$ divise $${lin([[a, 'n'], [b, '']])}$ (alors $${D}$ divise aussi l'autre nombre, car $${D} \wedge ${a} = 1$).

$${lin([[a, 'n']])} \equiv ${-b} \pmod{${D}}$. L'inverse de $${a}$ est $${inv}$, donc $n \equiv ${-b * inv} \equiv ${n} \pmod{${D}}$.

Le plus petit entier naturel est $${n}$ : on obtient $${a * n + b} \wedge ${c * n + d} = ${D}$.`
});
};
const ariCouples = () => {
const P = melange([2, 3, 5, 7]), k = rnd(2, 3), g = rnd(2, 9); let F; do F = P.slice(0, k).map((p) => [p, rnd(1, p === 2 ? 3 : p === 3 ? 2 : 1)]); while (F.reduce((a, [p, e]) => a * p ** e, 1) > 300);
F.sort((x, y) => x[0] - y[0]); const m = F.reduce((a, [p, e]) => a * p ** e, 1);
return exo({
title: 'Couples de pgcd et de ppcm donnés', skill: 'Se ramener à des entiers premiers entre eux',
statement: r`**Combien y a-t-il de couples $(a, b)$ d'entiers strictement positifs tels que $a \wedge b = ${g}$ et $a \vee b = ${nb(g * m)}$ ?**

*Les couples $(a, b)$ et $(b, a)$ comptent séparément.*`,
answer: String(2 ** k), placeholder: 'Un entier', hint1: r`Écrire $a = ${g}a'$ et $b = ${g}b'$, avec $a'$ et $b'$ premiers entre eux.`, hint2: r`On obtient $a'b' = ${m}$. Chaque facteur premier de $${m}$ va entièrement dans $a'$ ou entièrement dans $b'$.`,
solution: r`$a = ${g}a'$ et $b = ${g}b'$ avec $a' \wedge b' = 1$. Alors $a \vee b = ${g}a'b'$, donc $a'b' = \frac{${nb(g * m)}}{${g}} = ${m}$.

$${m} = ${ecrire(F)}$. Comme $a'$ et $b'$ sont premiers entre eux, chaque puissance de nombre premier est tout entière dans $a'$ ou dans $b'$.

Il y a $2$ choix pour chacun des $${k}$ nombres premiers, donc $2^${k} = ${2 ** k}$ couples.`
});
};
const ariFermat = () => {
const k = pick([3, 5, 7, 9, 11, 13, 17, 19, 21, 23, 25, 29, 31]), P = []; for (let p = 2; p <= k; p++) if (premiersDe(p).length === 1 && premiersDe(p)[0][1] === 1 && (k - 1) % (p - 1) === 0) P.push(p);
const N = P.reduce((a, b) => a * b, 1);
return exo({
title: 'Diviseurs premiers communs à une famille d\'entiers', skill: 'Utiliser le petit théorème de Fermat',
statement: r`On considère les nombres $n^{${k}} - n$, pour tous les entiers $n$.

**Quel est le plus grand nombre premier qui les divise tous ?**`,
answer: String(P[P.length - 1]), placeholder: 'Un nombre premier', hint1: r`Factoriser $n^{${k}} - n = n(n^{${k - 1}} - 1)$, puis chercher une condition sur $p$ pour que $n^{${k - 1}} \equiv 1 \pmod{p}$ dès que $p$ ne divise pas $n$.`, hint2: r`Petit théorème de Fermat : si $p$ est premier et ne divise pas $n$, alors $n^{p-1} \equiv 1 \pmod{p}$. Chercher les $p$ premiers tels que $p - 1$ divise $${k - 1}$.`,
solution: r`Soit $p$ premier. Si $p - 1$ divise $${k - 1}$, alors $n^{${k - 1}} \equiv 1 \pmod{p}$ pour tout $n$ non divisible par $p$, et $p$ divise $n^{${k}} - n$ dans tous les cas.

Réciproquement, on admet que le groupe multiplicatif de $\mathbb{Z}/p\mathbb{Z}$ a un élément d'ordre $p - 1$ : la condition est donc nécessaire.

Les diviseurs $d$ de $${k - 1}$ sont $${divis(k - 1).join(' ; ')}$. Parmi les nombres $d + 1$, ceux qui sont premiers sont $${P.join(' ; ')}$. Le plus grand est $${P[P.length - 1]}$.${k === 3 ? '' : r` Tous les nombres $n^{${k}} - n$ sont même divisibles par leur produit, $${nb(N)}$.`}`
});
};
const ariManque = () => manque([
{ s: r`$a$, $b$ et $c$ sont des entiers, et $a$ divise $bc$.`, c: r`$a$ divise $c$.`, h: [r`$a$ et $b$ sont premiers entre eux.`, r`$a$ ne divise pas $b$.`, r`$b$ et $c$ sont premiers entre eux.`, r`$a$ est inférieur à $c$.`],
f: [
r`$6$ divise $4 \times 9$ et ne divise pas $4$, mais $6$ ne divise pas $9$ : ses facteurs se partagent entre $4$ et $9$.`,
r`$4$ et $9$ sont premiers entre eux et $6$ divise $4 \times 9$, mais $6$ ne divise pas $9$. C'est de $a$ qu'il faut parler.`,
r`$6$ divise $4 \times 9$ et $6 < 9$, mais $6$ ne divise pas $9$ : la taille des nombres ne suffit pas.`
],
p: r`C'est le théorème de Gauss. $6$ divise $4 \times 9$, ne divise pas $4$, $4$ et $9$ sont premiers entre eux et $6 < 9$, mais $6$ ne divise pas $9$.` },
{ s: r`$a$ est un entier et $n$ un entier supérieur ou égal à $2$.`, c: r`$a^{n-1} \equiv 1 \pmod{n}$.`, h: [r`$n$ est premier et ne divise pas $a$.`, r`$n$ est premier.`, r`$a$ et $n$ sont premiers entre eux.`, r`$n$ est impair et ne divise pas $a$.`],
f: [
r`Il reste un cas à exclure : si $n$ divise $a$, alors $a^{n-1} \equiv 0 \pmod{n}$.`,
r`Avec $a = 2$ et $n = 9$, premiers entre eux, $2^8 = 256 \equiv 4 \pmod{9}$. Quelle propriété manque-t-il à $n$ ?`,
r`Avec $a = 2$ et $n = 9$, impair, $2^8 = 256 \equiv 4 \pmod{9}$ : être impair ne suffit pas.`
],
p: r`C'est le petit théorème de Fermat. Si $n$ est premier et divise $a$, alors $a^{n-1} \equiv 0$. Si $n = 9$ et $a = 2$, premiers entre eux, $2^8 = 256 \equiv 4 \pmod{9}$.` },
{ s: r`$m$ et $n$ divisent tous les deux l'entier $N$.`, c: r`$mn$ divise $N$.`, h: [r`$m$ et $n$ sont premiers entre eux.`, r`$m$ et $n$ sont distincts.`, r`$mn \le N$.`, r`$N$ est pair.`],
f: [
r`$4$ et $6$ sont distincts et divisent $36$, mais $24$ ne divise pas $36$.`,
r`$4$ et $6$ divisent $36$ et $24 \le 36$, mais $24$ ne divise pas $36$ : comparer les tailles ne suffit pas.`,
r`$4$ et $6$ divisent $36$, qui est pair, mais $24$ ne divise pas $36$. C'est de $m$ et de $n$ qu'il faut parler.`
],
p: r`$4$ et $6$ divisent $36$, sont distincts, $24 \le 36$ et $36$ est pair, mais $24$ ne divise pas $36$.` },
{ s: r`$ax \equiv ay \pmod{n}$, avec $n \ge 2$.`, c: r`$x \equiv y \pmod{n}$.`, h: [r`$a$ et $n$ sont premiers entre eux.`, r`$a \not\equiv 0 \pmod{n}$.`, r`$a$ est premier.`, r`$x$ et $y$ sont premiers entre eux.`],
f: [
r`Modulo $6$, $2$ n'est pas nul et $2 \times 1 \equiv 2 \times 4$, mais $1 \not\equiv 4$.`,
r`$2$ est premier et $2 \times 1 \equiv 2 \times 4 \pmod{6}$, mais $1 \not\equiv 4 \pmod{6}$.`,
r`$1$ et $4$ sont premiers entre eux et $2 \times 1 \equiv 2 \times 4 \pmod{6}$, mais $1 \not\equiv 4 \pmod{6}$. La condition doit porter sur $a$.`
],
p: r`$n$ divise $a(x - y)$ : le théorème de Gauss conclut si $a \wedge n = 1$. Sinon, $2 \times 1 \equiv 2 \times 4 \pmod{6}$, avec $2$ premier et non nul modulo $6$, et $1$ et $4$ premiers entre eux, mais $1 \not\equiv 4 \pmod{6}$.` },
{ s: r`$a$, $b$ et $d$ sont des entiers strictement positifs, et il existe des entiers $u$ et $v$ tels que $au + bv = d$.`, c: r`$a \wedge b = d$.`, h: [r`$d$ divise $a$ et $b$.`, r`$d$ est inférieur à $a$ et à $b$.`, r`$u$ et $v$ sont premiers entre eux.`, r`$d$ est différent de $1$.`],
f: [
r`$5 \times (-1) + 7 \times 1 = 2$, avec $2 < 5$ et $2 < 7$, mais $5 \wedge 7 = 1$.`,
r`$5 \times (-1) + 7 \times 1 = 2$, et $-1$ et $1$ sont premiers entre eux, mais $5 \wedge 7 = 1$.`,
r`$5 \times (-1) + 7 \times 1 = 2$, avec $d = 2 \neq 1$, mais $5 \wedge 7 = 1$. Pour $d = 1$, le résultat est justement toujours vrai.`
],
p: r`$au + bv = d$ prouve seulement que $a \wedge b$ divise $d$. Par exemple $5 \times (-1) + 7 \times 1 = 2$, avec $2 < 5$, et $-1$ et $1$ sont premiers entre eux ; pourtant $5 \wedge 7 = 1$. Pour $d = 1$, l'hypothèse est automatique : c'est le théorème de Bézout.` }
], 'Chercher un contre-exemple avec de petits nombres non premiers entre eux.', r`Essayer avec $4$ et $6$, ou modulo $6$ et modulo $9$.`);
const ariRefuter = () => refuter([
{ a: 'Si n divise un produit ab, alors n divise a ou n divise b.', o: [r`$n = 6$, $a = 4$, $b = 9$`, r`$n = 5$, $a = 10$, $b = 3$`, r`$n = 6$, $a = 12$, $b = 5$`, r`$n = 7$, $a = 2$, $b = 3$`],
f: [
r`$5$ divise $30$, et il divise aussi $10$ : cet exemple vérifie l'affirmation.`,
r`$6$ divise $60$, et il divise aussi $12$ : cet exemple vérifie l'affirmation.`,
r`$7$ ne divise pas $2 \times 3 = 6$ : l'hypothèse n'est pas vérifiée.`
],
p: r`$6$ divise $36$, mais ni $4$ ni $9$. Pour $n = 7$, le produit $6$ n'est pas divisible par $7$. L'affirmation est vraie si $n$ est premier (lemme d'Euclide).` },
{ a: 'Pour tout entier naturel n, le nombre n² + n + 11 est premier.', o: [r`$n = 10$`, r`$n = 4$`, r`$n = 9$`, r`$n = 1$`],
f: [
r`$4^2 + 4 + 11 = 31$, qui est premier : cet exemple vérifie l'affirmation.`,
r`$9^2 + 9 + 11 = 101$, qui est premier : cet exemple vérifie l'affirmation.`,
r`$1^2 + 1 + 11 = 13$, qui est premier : cet exemple vérifie l'affirmation.`
],
p: r`$10^2 + 10 + 11 = 121 = 11^2$. Pour $n = 1$, $4$ et $9$, on trouve $13$, $31$ et $101$, qui sont premiers. Des vérifications, même nombreuses, ne prouvent pas « pour tout ».` },
{ a: 'Si a et n sont deux entiers non nuls tels que n ne divise pas a, alors a est inversible modulo n.', o: [r`$a = 4$ et $n = 6$`, r`$a = 5$ et $n = 6$`, r`$a = 12$ et $n = 6$`, r`$a = 3$ et $n = 7$`],
f: [
r`$5 \times 5 = 25 \equiv 1 \pmod{6}$ : $5$ est inversible, l'affirmation est vérifiée.`,
r`$6$ divise $12$ : l'hypothèse n'est pas vérifiée.`,
r`$3 \times 5 = 15 \equiv 1 \pmod{7}$ : $3$ est inversible, l'affirmation est vérifiée.`
],
p: r`$4 \wedge 6 = 2 \neq 1$ : les multiples de $4$ sont pairs et ne sont jamais congrus à $1$ modulo $6$. Pour $a = 12$, $6$ divise $a$ : l'hypothèse n'est pas vérifiée.` },
{ a: 'Le produit de deux nombres premiers, augmenté de 1, est premier.', o: [r`$3$ et $5$`, r`$2$ et $3$`, r`$2$ et $5$`, r`$2$ et $11$`],
f: [
r`$2 \times 3 + 1 = 7$, qui est premier : cet exemple vérifie l'affirmation.`,
r`$2 \times 5 + 1 = 11$, qui est premier : cet exemple vérifie l'affirmation.`,
r`$2 \times 11 + 1 = 23$, qui est premier : cet exemple vérifie l'affirmation.`
],
p: r`$3 \times 5 + 1 = 16$ n'est pas premier. $2 \times 3 + 1 = 7$, $2 \times 5 + 1 = 11$ et $2 \times 11 + 1 = 23$ le sont.` }
], 'Calculer sur chaque exemple, sans chercher de théorie.', 'Un contre-exemple vérifie l\'hypothèse et pas la conclusion.');
const ariJuger = (n) => juger({
titre: 'Arithmétique : juger des affirmations', sujet: r`$a$, $b$, $c$ et $n$ sont des entiers strictement positifs, avec $n \ge 2$.`,
indice: r`Tester chaque affirmation avec de petits nombres, en particulier avec $4$ et $6$.`, indice2: r`Gauss et Fermat ont chacun une hypothèse. Sans elle, un contre-exemple existe.`
}, [
[r`Si $a \equiv b \pmod{n}$, alors $a^2 \equiv b^2 \pmod{n}$.`, r`On multiplie la congruence par elle-même.`],
[r`$a \wedge b = a \wedge (b + 5a)$.`, r`Les diviseurs communs sont les mêmes : c'est le principe de l'algorithme d'Euclide.`],
[r`Si $a \wedge b = 1$ et $a \wedge c = 1$, alors $a \wedge bc = 1$.`, r`On multiplie les deux relations de Bézout, ou on raisonne sur un facteur premier commun.`],
[r`Si $p$ est premier, alors $a^p \equiv a \pmod{p}$ pour tout $a$.`, r`C'est la forme du petit théorème de Fermat qui ne demande aucune hypothèse sur $a$.`],
[r`Un entier supérieur à $1$ et non premier a un diviseur premier inférieur ou égal à sa racine carrée.`, r`Si $N = uv$ avec $u \le v$, alors $u^2 \le N$, et tout facteur premier de $u$ convient.`],
[r`Si $a \wedge b = d$, alors $\frac{a}{d}$ et $\frac{b}{d}$ sont premiers entre eux.`, r`On divise la relation de Bézout $au + bv = d$ par $d$.`]
], [
[r`Si $ab \equiv 0 \pmod{n}$, alors $a \equiv 0$ ou $b \equiv 0 \pmod{n}$.`, r`Faux modulo $6$ : $2 \times 3 \equiv 0$. C'est vrai si $n$ est premier.`],
[r`$a^{n-1} \equiv 1 \pmod{n}$ dès que $a \wedge n = 1$.`, r`Il faut que $n$ soit premier : $2^8 \equiv 4 \pmod{9}$.`],
[r`Si $a^2 \equiv b^2 \pmod{n}$, alors $a \equiv b$ ou $a \equiv -b \pmod{n}$.`, r`Faux modulo $8$ : $1^2 \equiv 3^2$, alors que $3 \not\equiv \pm 1$.`],
[r`$a \vee b = ab$.`, r`Faux dès que $a$ et $b$ ont un diviseur commun autre que $1$ : $4 \vee 6 = 12$.`],
[r`Si $a$ divise $b + c$, alors $a$ divise $b$ et $a$ divise $c$.`, r`Faux : $5$ divise $2 + 3$.`],
[r`Si $au + bv = 6$ avec $u, v \in \mathbb{Z}$, alors $a \wedge b = 6$.`, r`On sait seulement que $a \wedge b$ **divise** $6$ : $6 \times 1 + 5 \times 0 = 6$ et $6 \wedge 5 = 1$.`]
], n);
const ariOrdre = () => pick([
() => preuve('infinité des nombres premiers', r`On veut démontrer, par l'absurde, qu'il y a une infinité de nombres premiers.`, [
r`Supposons que la liste $p_1, p_2, \ldots, p_k$ contienne **tous** les nombres premiers.`, r`On pose $N = p_1p_2 \cdots p_k + 1$. C'est un entier supérieur à $1$.`, r`Cet entier $N$ a au moins un diviseur premier $p$, comme tout entier supérieur à $1$.`, r`D'après la supposition, $p$ est l'un des nombres $p_i$ : il divise donc le produit $p_1p_2 \cdots p_k$.`, r`Comme $p$ divise ce produit et $N$, il divise leur différence, qui vaut $1$. C'est absurde.`
], r`$N$ lui-même n'est pas toujours premier : $2 \times 3 \times 5 \times 7 \times 11 \times 13 + 1 = 59 \times 509$. On utilise seulement un de ses diviseurs premiers.`),
() => preuve('théorème de Gauss', r`Soit $a$, $b$, $c$ des entiers tels que $a$ divise $bc$ et $a \wedge b = 1$. On veut démontrer que $a$ divise $c$.`, [
r`Comme $a \wedge b = 1$, le théorème de Bézout donne deux entiers $u$ et $v$ tels que $au + bv = 1$.`, r`On multiplie cette égalité par $c$ : $acu + bcv = c$.`, r`Dans cette somme, le premier terme est divisible par $a$ de façon évidente.`, r`Le second terme l'est aussi, car $a$ divise $bc$ par hypothèse.`, r`$a$ divise les deux termes, donc il divise leur somme, qui est $c$.`
], 'La relation de Bézout est l\'outil à penser dès que l\'hypothèse est « premiers entre eux ».'),
() => preuve('lemme d\'Euclide', r`Soit $p$ un nombre premier et $a$, $b$ des entiers tels que $p$ divise $ab$. On veut démontrer que $p$ divise $a$ ou $p$ divise $b$.`, [
r`Si $p$ divise $a$, il n'y a rien à démontrer. On suppose donc que $p$ ne divise pas $a$.`, r`Soit $d = p \wedge a$. Comme $d$ divise $p$, qui est premier, $d$ vaut $1$ ou $p$.`, r`Le cas $d = p$ est exclu, car $p$ ne divise pas $a$. Donc $p \wedge a = 1$.`, r`$p$ divise $ab$ et il est premier avec $a$ : par le théorème de Gauss, $p$ divise $b$.`
], 'Pour démontrer « A ou B », on suppose que A est faux et on démontre B.'),
() => preuve('éléments inversibles modulo n', r`Soit $n \ge 2$ et $a \in \mathbb{Z}$. On veut démontrer que $a$ est inversible modulo $n$ si et seulement si $a \wedge n = 1$.`, [
r`Supposons $a$ inversible : il existe $b$ tel que $ab \equiv 1 \pmod{n}$.`, r`Cette congruence signifie qu'il existe $k \in \mathbb{Z}$ tel que $ab - nk = 1$.`, r`C'est une relation de Bézout entre $a$ et $n$, donc $a \wedge n = 1$. Le sens direct est démontré.`, r`Réciproquement, supposons $a \wedge n = 1$. Le théorème de Bézout donne $u$ et $v$ tels que $au + nv = 1$.`, r`En réduisant cette dernière égalité modulo $n$, on obtient $au \equiv 1 \pmod{n}$ : $u$ est un inverse de $a$.`
], 'L\'algorithme d\'Euclide étendu fournit $u$ : la preuve donne aussi la méthode de calcul de l\'inverse.')
])();
const plus = (l) => l.map((x, i) => (i ? (x < 0 ? ` + (${nb(x)})` : ` + ${nb(x)}`) : nb(x))).join('');
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_capes-10'(tier) {
return tire(tier, {
1: [ariDivision, ariPpcm, ariChiffre],
2: [ariLegendre, ariEleve, ariCritique, ariRefuter],
3: [ariPgcdParam, ariCritique, ariManque, ariRefuter, () => ariJuger(4), ariOrdre],
4: [ariCouples, ariFermat, ariRectifier, () => ariJuger(5), ariOrdre]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["capes-10"] = "4a2ea8";
