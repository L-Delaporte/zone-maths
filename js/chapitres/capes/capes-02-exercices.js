// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsCapes.js, js/complementsCapesB.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
_cp_mat2(l1, l2) {
for (let k = 0; k < 200; k++) {
const a = this.randInt(-5, 6);
const d = l1 + l2 - a;
const bc = a * d - l1 * l2;
const divs = [];
for (let b = -6; b <= 6; b++) if (b !== 0 && bc % b === 0 && Math.abs(bc / b) <= 9) divs.push(b);
if (!divs.length) continue;
const b = this.randChoice(divs);
const c = bc / b;
if (c === 0 && Math.random() < 0.7) continue;
return [a, b, c, d];
}
return [l1, 1, 0, l2];
},
_cp_pm(M) {
return `\\begin{pmatrix} ${M[0]} & ${M[1]} \\\\ ${M[2]} & ${M[3]} \\end{pmatrix}`;
},
gen_capes_02(t) {
if (this._cp_static()) return null;
const C = 'capes-02';
let l1 = this.randInt(-5, 5);
let l2 = this.randInt(-5, 6);
if (l1 === l2) l2 = l1 + this.randInt(1, 3);
if (l1 > l2) [l1, l2] = [l2, l1];
const M = this._cp_mat2(l1, l2);
const [a, b, c, d] = M;
const tr = a + d; const det = a * d - b * c;
if (t === 1) {
const v1 = this.randInt(0, 2);
if (v1 === 1) {
return this.makeExact(C, 1, 'Polynôme caractéristique d\'une matrice 2×2',
'Exprimer le polynôme caractéristique à l\'aide de la trace et du déterminant',
`Soit $A = ${this._cp_pm(M)}$. On écrit $\\chi_A(X) = X^2 + pX + q$. Donner $(p ; q)$.`,
`(${-tr};${det})`,
'$\\chi_A(X) = \\det(XI_2 - A) = X^2 - \\operatorname{tr}(A)X + \\det(A)$.',
`Ici $\\operatorname{tr}(A) = ${tr}$ ; il reste à calculer $\\det(A)$.`,
`$\\operatorname{tr}(A) = ${d === 0 ? '' : `${a} ${d < 0 ? '-' : '+'} ${Math.abs(d)} = `}${tr}$ et $\\det(A) = ${this.paren(a)} \\times ${this.paren(d)} - ${this.paren(b)} \\times ${this.paren(c)} = ${det}$, donc $\\chi_A(X) = ${this.polyX([1, -tr, det], 'X')}$, c'est-à-dire $p = ${-tr}$ et $q = ${det}$.`,
{ instruction: 'Saisir le couple (p ; q), par exemple (-1;-6).' });
}
if (v1 === 2) {
const l3 = this.randInt(-4, 5);
const sp = [l1, l2, l3].sort((x, y) => x - y);
const s = l1 + l2 + l3;
const pr = l1 * l2 * l3;
return this.makeExact(C, 1, 'Trace et déterminant d\'une matrice diagonalisable',
'Relier la trace et le déterminant aux valeurs propres',
`Soit $A \\in \\mathcal{M}_3(\\mathbb{R})$ une matrice diagonalisable dont les valeurs propres, comptées avec leur multiplicité, sont $${sp[0]}$, $${sp[1]}$ et $${sp[2]}$. Donner $(\\operatorname{tr}(A) ; \\det(A))$.`,
`(${s};${pr})`,
'$A$ est semblable à la matrice diagonale de ses valeurs propres ; la trace et le déterminant sont invariants par similitude.',
`La trace est la somme des valeurs propres : ici $\\operatorname{tr}(A) = ${s}$.`,
`$A = PDP^{-1}$ avec $D = \\operatorname{diag}(${sp.join(', ')})$, donc $\\operatorname{tr}(A) = \\operatorname{tr}(D) = ${s}$ et $\\det(A) = \\det(D) = ${this.paren(sp[0])} \\times ${this.paren(sp[1])} \\times ${this.paren(sp[2])} = ${pr}$.`,
{ instruction: 'Saisir le couple (trace ; déterminant), par exemple (2;-6).' });
}
return this.makeExact(C, 1, 'Valeurs propres d\'une matrice 2×2',
'Calculer le polynôme caractéristique et les valeurs propres',
`Déterminer les valeurs propres $\\lambda_1 < \\lambda_2$ de $A = ${this._cp_pm(M)}$.`,
`(${l1};${l2})`,
'$\\chi_A(X) = X^2 - \\operatorname{tr}(A)X + \\det(A)$.',
`Ici $\\operatorname{tr}(A) = ${tr}$ et $\\det(A) = ${det}$.`,
`$\\chi_A(X) = ${this.polyX([1, -tr, det], 'X')}$, de racines $${l1}$ et $${l2}$ (somme $${tr}$, produit $${det}$). Deux valeurs propres distinctes en dimension $2$ : $A$ est diagonalisable.`,
{ instruction: 'Saisir le couple (lambda1 ; lambda2) dans l\'ordre croissant, par exemple (-2;3).' });
}
if (t === 2) {
const v2 = this.randInt(0, 2);
if (v2 === 1) {
const lam = this.randChoice([l1, l2]);
const y0 = lam - a;
return this.makeExact(C, 2, 'Valeur propre associée à un vecteur',
'Reconnaître un vecteur propre et sa valeur propre',
`Soit $A = ${this._cp_pm(M)}$ et $X = \\begin{pmatrix} ${b} \\\\ ${y0} \\end{pmatrix}$. Vérifier que $X$ est un vecteur propre de $A$ et donner la valeur propre associée.`,
String(lam),
'Calcule $AX$ et compare le résultat à $X$.',
`La première composante de $AX$ est $${this.paren(a)} \\times ${this.paren(b)} + ${this.paren(b)} \\times ${this.paren(y0)}$.`,
`$AX = \\begin{pmatrix} ${b * lam} \\\\ ${y0 * lam} \\end{pmatrix} = ${this.paren(lam)} \\times \\begin{pmatrix} ${b} \\\\ ${y0} \\end{pmatrix}$ : le vecteur $X$, non nul, est donc un vecteur propre de $A$ associé à la valeur propre $${lam}$.`);
}
if (v2 === 2) {
const al = this.randNonZero(-3, 3);
const be = this.randInt(-4, 4);
const pv = (x) => x * x + al * x + be;
const m1 = pv(l1);
const m2 = pv(l2);
const mn = Math.min(m1, m2);
const mx = Math.max(m1, m2);
const rest = this.poly([[al, 'A'], [be, 'I_2']]).replace(/^(?=[^-])/, '+ ').replace(/^-/, '- ');
return this.makeExact(C, 2, 'Spectre d\'un polynôme de matrice',
'Utiliser que $P(\\lambda)$ est valeur propre de $P(A)$',
`Soit $A = ${this._cp_pm(M)}$, dont les valeurs propres sont $${l1}$ et $${l2}$. On pose $B = A^2 ${rest}$. Donner les valeurs propres $\\mu_1 \\le \\mu_2$ de $B$.`,
`(${mn};${mx})`,
'Si $AX = \\lambda X$, alors $P(A)X = P(\\lambda)X$ pour tout polynôme $P$.',
`Pour $\\lambda = ${l1}$, on trouve $\\mu = ${m1}$.`,
`$A$ a deux valeurs propres distinctes, elle est donc diagonalisable : dans une base de vecteurs propres, $B = P(A)$ est diagonale, de coefficients $P(\\lambda)$, avec $P(X) = ${this.polyX([1, al, be], 'X')}$. Ainsi $P(${l1}) = ${m1}$ et $P(${l2}) = ${m2}$, d'où $(\\mu_1 ; \\mu_2) = (${mn} ; ${mx})$.`,
{ instruction: 'Saisir le couple (mu1 ; mu2) dans l\'ordre croissant, par exemple (-1;5).' });
}
return this.makeExact(C, 2, 'Vecteur propre d\'une matrice 2×2',
'Déterminer un sous-espace propre',
`La matrice $A = ${this._cp_pm(M)}$ admet la valeur propre $${l1}$. Déterminer le réel $y$ tel que $\\begin{pmatrix} 1 \\\\ y \\end{pmatrix}$ soit un vecteur propre associé.`,
this._cp_q(l1 - a, b),
'Résous $(A - \\lambda I_2)X = 0$.',
`La première ligne donne $${this.poly([[a, ''], [b, 'y']])} = ${l1}$.`,
`$AX = \\lambda X$ avec $\\lambda = ${l1}$ et $X = \\begin{pmatrix} 1 \\\\ y \\end{pmatrix}$ : la première ligne donne $${this.poly([[a, ''], [b, 'y']])} = ${l1}$, d'où $y = ${this.frac(l1 - a, b)}$ ; ${c === 0 && d === l1 ? `la seconde ligne de $A - \\lambda I_2$ est nulle : elle n'impose aucune condition sur $y$ (le système est de rang $1$).` : `la seconde, $${this.poly([[c, ''], [d, 'y']])} = ${this.poly([[l1, 'y']])}$, est alors automatiquement vérifiée (le système est de rang $1$).`}`);
}
if (t === 3) {
const n = this.randInt(3, 5);
if (this.randInt(0, 1)) {
const v = l1 ** n + l2 ** n;
return this.makeExact(C, 3, 'Trace d\'une puissance de matrice',
'Utiliser la diagonalisation pour calculer $A^n$',
`Soit $A = ${this._cp_pm(M)}$. Calculer $\\operatorname{tr}(A^{${n}})$.`,
String(v),
'$A$ est semblable à une matrice diagonale, et la trace est un invariant de similitude.',
`Commence par les valeurs propres de $A$ (trace $${tr}$, déterminant $${det}$).`,
`Les valeurs propres de $A$ sont $${l1}$ et $${l2}$ ; $A = PDP^{-1}$ donne $A^{${n}} = PD^{${n}}P^{-1}$, donc $\\operatorname{tr}(A^{${n}}) = ${this.paren(l1)}^{${n}} + ${this.paren(l2)}^{${n}} = ${v}$.`);
}
const al = tr * tr - det; const be = -tr * det;
return this.makeExact(C, 3, 'Polynôme annulateur et puissances',
'Utiliser le théorème de Cayley-Hamilton',
`Soit $A = ${this._cp_pm(M)}$. D'après le théorème de Cayley-Hamilton, on peut écrire $A^3 = \\alpha A + \\beta I_2$. Donner $(\\alpha ; \\beta)$.`,
`(${al};${be})`,
'$\\chi_A(A) = A^2 - \\operatorname{tr}(A)A + \\det(A)I_2 = 0$.',
`Ici $A^2 = ${this.poly([[tr, 'A'], [-det, 'I_2']])}$ ; multiplie par $A$ puis remplace de nouveau $A^2$.`,
`$A^2 = ${this.poly([[tr, 'A'], [-det, 'I_2']])}$, donc $A^3 = A \\cdot A^2 = ${this.poly([[tr, 'A^2'], [-det, 'A']])}$ ; en remplaçant $A^2$, on obtient $A^3 = ${this.poly([[al, 'A'], [be, 'I_2']])}$. D'où $\\alpha = ${al}$ et $\\beta = ${be}$.`,
{ instruction: 'Saisir le couple (alpha ; beta), par exemple (7;-6).' });
}
const v4 = this.randInt(0, 2);
if (v4 === 1) {
const lam1 = this.randInt(-3, 4);
let mu1 = this.randInt(-3, 4);
if (mu1 === lam1) mu1 = lam1 + 2;
const x1 = this.randNonZero(-3, 3);
const y1 = this.randNonZero(-3, 3);
const delta = mu1 - lam1;
return this.makeExact(C, 4, 'Paramètre et diagonalisabilité',
'Déterminer un paramètre à l\'aide du critère de diagonalisabilité',
`Soit $t \\in \\mathbb{R}$ et $A = \\begin{pmatrix} ${lam1} & ${x1} & ${y1} \\\\ 0 & ${mu1} & t \\\\ 0 & 0 & ${lam1} \\end{pmatrix}$. Déterminer l'unique valeur de $t$ pour laquelle $A$ est diagonalisable.`,
this._cp_q(y1 * delta, x1),
`$A$ est triangulaire : $${lam1}$ est valeur propre double et $${mu1}$ valeur propre simple. $A$ est donc diagonalisable si et seulement si $\\dim E_{${lam1}}(A) = 2$.`,
`Écris $A - \\lambda I_3$ pour $\\lambda = ${lam1}$ et cherche $t$ pour que ses deux premières lignes soient proportionnelles.`,
`Pour $\\lambda = ${lam1}$ : $A - \\lambda I_3 = \\begin{pmatrix} 0 & ${x1} & ${y1} \\\\ 0 & ${delta} & t \\\\ 0 & 0 & 0 \\end{pmatrix}$. Comme $\\dim E_{\\lambda}(A) = 3 - \\operatorname{rg}(A - \\lambda I_3)$, $A$ est diagonalisable si et seulement si ce rang vaut $1$, c'est-à-dire si les lignes $(${x1} ; ${y1})$ et $(${delta} ; t)$ sont proportionnelles : $${x1 === 1 ? '' : x1 === -1 ? '-' : x1}t = ${this.paren(y1)} \\times ${this.paren(delta)}$. D'où $t = ${this.frac(y1 * delta, x1)}$.`);
}
if (v4 === 2) {
const lam2 = this.randInt(-3, 4);
const mu2 = this.randChoice([lam2, this.randInt(-3, 4), this.randInt(-3, 4)]);
const s2 = this.randChoice([0, this.randNonZero(-3, 3), this.randNonZero(-3, 3)]);
const sep = mu2 !== lam2;
const deg = (s2 !== 0 ? 2 : 1) + (sep ? 1 : 0);
const fx = (v) => (v === 0 ? 'X' : v > 0 ? `(X - ${v})` : `(X + ${-v})`);
const piB = s2 !== 0 ? `${fx(lam2)}^2` : fx(lam2);
const piA = piB + (sep ? ` ${fx(mu2)}` : '');
const Bt = `\\begin{pmatrix} ${lam2} & ${s2} \\\\ 0 & ${lam2} \\end{pmatrix}`;
return this.makeExact(C, 4, 'Degré du polynôme minimal',
'Déterminer un polynôme minimal à l\'aide d\'une décomposition par blocs',
`Soit $A = \\begin{pmatrix} ${lam2} & ${s2} & 0 \\\\ 0 & ${lam2} & 0 \\\\ 0 & 0 & ${mu2} \\end{pmatrix}$. Quel est le degré du polynôme minimal $\\pi_A$ de $A$ ?`,
String(deg),
'Les racines de $\\pi_A$ sont exactement les valeurs propres de $A$ ; $A$ étant diagonale par blocs, $\\pi_A$ est le ppcm des polynômes minimaux de ses blocs.',
`Étudie le bloc $B = ${Bt}$ : compare $B - \\lambda I_2$ à la matrice nulle pour $\\lambda = ${lam2}$.`,
`Le bloc $B = ${Bt}$ a pour polynôme minimal $${piB}$ ${s2 !== 0 ? `: $B - \\lambda I_2$ (avec $\\lambda = ${lam2}$) est non nulle et de carré nul` : `: $B$ est une matrice scalaire`}. Le bloc $(${mu2})$ a pour polynôme minimal $${fx(mu2)}$. Le polynôme $\\pi_A$ est le ppcm de ces deux polynômes : $\\pi_A = ${piA}$, de degré $${deg}$.`,
{ instruction: 'Saisir un nombre entier.' });
}
const lam = this.randInt(-3, 4);
let mu = this.randInt(-3, 4);
if (mu === lam) mu = lam + 2;
const dim = this.randInt(1, 3);
const n = dim === 3 ? 4 : this.randInt(3, 4);
const k = n - 1;
const rank = n - dim;
const nz = () => this.randNonZero(-3, 3);
const bloc = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (j === k ? (i === k ? mu - lam : this.randInt(-3, 3)) : 0)));
if (k === 2 && dim === 1) bloc[0][1] = nz();
if (k === 3 && dim === 1) { bloc[0][1] = nz(); bloc[1][2] = nz(); bloc[0][2] = this.randInt(-3, 3); }
if (k === 3 && dim === 2) this.randChoice([() => { bloc[0][1] = nz(); bloc[0][2] = this.randInt(-3, 3); }, () => { bloc[0][2] = nz(); bloc[1][2] = this.randInt(-3, 3); }, () => { bloc[1][2] = nz(); }])();
const tex = (X) => '\\begin{pmatrix} ' + X.map((l) => l.join(' & ')).join(' \\\\ ') + ' \\end{pmatrix}';
const ml = lam === 0 ? 'A' : `A ${lam > 0 ? '-' : '+'} ${Math.abs(lam) === 1 ? '' : Math.abs(lam)}I_${n}`;
const debut = rank === 1 ? `les ${k === 2 ? 'deux' : 'trois'} premières colonnes sont nulles`
: rank === 2 ? `les ${k === 2 ? 'deux' : 'trois'} premières colonnes ne sont pas toutes nulles, mais elles sont proportionnelles à une même colonne`
: 'la première colonne est nulle, et les deux suivantes ne sont pas proportionnelles';
const col = rank === 1 ? 'La dernière colonne n\'est pas nulle.' : 'La dernière colonne est la seule dont le dernier coefficient n\'est pas nul : elle n\'est pas combinaison linéaire des autres.';
return this.makeExact(C, 4, 'Dimension d\'un sous-espace propre',
'Utiliser le théorème du rang pour étudier la diagonalisabilité',
`Soit $A = ${tex(bloc.map((l, i) => l.map((x, j) => (i === j ? (i === k ? mu : lam) : x))))}$. Quelle est la dimension du sous-espace propre $E_{${lam}}(A) = \\operatorname{Ker}(${ml})$ ?`,
String(dim),
`Théorème du rang : $\\dim \\operatorname{Ker}(A - \\lambda I_${n}) = ${n} - \\operatorname{rg}(A - \\lambda I_${n})$.`,
`Écris $${ml}$ et compte ses colonnes indépendantes. La diagonale de $A$ ne suffit pas pour répondre.`,
`$${ml} = ${tex(bloc)}$ : ${debut}. ${col} Le rang vaut donc $${rank}$, et $\\dim E_{${lam}}(A) = ${n} - ${rank} = ${dim}$.\n\nL'autre valeur propre, $${mu}$, a un sous-espace propre de dimension $1$. La somme des dimensions vaut $${dim} + 1 = ${dim + 1}$ : ${dim + 1 === n ? `c'est la taille de la matrice, donc $A$ est diagonalisable.` : `elle est inférieure à $${n}$, donc $A$ n'est pas diagonalisable.`}`,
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
const ft = (a, b = 1) => { const [p, q] = red(a, b); return q === 1 ? String(p) : `${p}/${q}`; };
const lin = (T) => {
let s = '';
for (const [c, v] of T) { if (!c) continue; const a = Math.abs(c), t = v ? (a === 1 ? v : nb(a) + v) : nb(a); s += s ? (c < 0 ? ' - ' : ' + ') + t : (c < 0 ? '-' : '') + t; }
return s || '0';
};
const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;
const cpl = (l) => `(${l.join(' ; ')})`;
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
const col = (v) => mat(v.map((x) => [x]));
const diago = (max = 14) => {
for (;;) {
const a = rnd(-3, 4, [0]), b = rnd(-3, 4, [0, a]), p = rnd(-2, 2), q = rnd(-2, 2), w = p * q + 1, A = [[a * w - b * p * q, q * (b - a)], [p * w * (a - b), b * w - a * p * q]];
if (w && A.flat().every((x) => x && Math.abs(x) <= max)) return { a, b, u: [1, p], v: [q, w], A };
}
};
const redSomme = () => {
const s = rnd(-6, 9), A = [0, 1, 2].map(() => { const x = rnd(-5, 6), y = rnd(-5, 6); return [x, y, s - x - y]; });
return exo({
title: 'Valeur propre visible sur les lignes', skill: 'Reconnaître un vecteur propre sans calculer le polynôme caractéristique',
statement: r`Soit $A = ${mat(A)}$. Le vecteur $X = ${col([1, 1, 1])}$ est un vecteur propre de $A$.

**Pour quelle valeur propre ?**`,
answer: String(s), placeholder: 'Un entier',
hint1: 'Calculer le produit $AX$.', hint2: 'Chaque coefficient de $AX$ est la somme des coefficients d\'une ligne de $A$.',
solution: r`Chaque coefficient de $AX$ est la somme d'une ligne de $A$. Les trois sommes valent $${s}$, donc $AX = ${s ? `${lin([[s, 'X']])}` : '0'}$.

Comme $X \neq 0$, $${s}$ est une valeur propre de $A$.${s ? '' : ' La matrice $A$ n\'est donc pas inversible.'}`
});
};
const redCombi = () => {
const d = diago(9), c1 = rnd(-3, 3, [0]), c2 = rnd(-3, 3, [0]), w = [0, 1].map((i) => c1 * d.a * d.u[i] + c2 * d.b * d.v[i]);
return exo({
title: 'Image d\'une combinaison de vecteurs propres', skill: 'Utiliser la linéarité sur des vecteurs propres',
statement: r`Une matrice $A$ vérifie $AU = ${lin([[d.a, 'U']])}$ et $AV = ${lin([[d.b, 'V']])}$, avec $U = ${col(d.u)}$ et $V = ${col(d.v)}$.

**Calculer $A(${lin([[c1, 'U'], [c2, 'V']])})$ sans chercher la matrice $A$.** Donner ses deux coefficients dans un couple.`,
answer: rep(w), placeholder: '(x ; y)',
hint1: r`Développer : $A(${lin([[c1, 'U'], [c2, 'V']])}) = ${lin([[c1, 'AU'], [c2, 'AV']])}$.`, hint2: 'Remplacer ensuite $AU$ et $AV$ par leurs valeurs, puis calculer avec les coordonnées.',
solution: r`Par linéarité, $A(${lin([[c1, 'U'], [c2, 'V']])}) = ${lin([[c1, 'AU'], [c2, 'AV']])} = ${lin([[c1 * d.a, 'U'], [c2 * d.b, 'V']])}$.

On calcule : $${lin([[c1 * d.a, 'U'], [c2 * d.b, 'V']])} = ${col(w)}$.

Le couple cherché est $${cpl(w)}$.`
});
};
const redTrace = () => {
let A, l; do { l = [rnd(-4, 5), rnd(-4, 5), rnd(-4, 5)]; const p = rnd(-2, 2, [0]), q = rnd(-2, 2, [0]), P = [[1, p, 0], [0, 1, q], [0, 0, 1]], Q = [[1, -p, p * q], [0, 1, -q], [0, 0, 1]], R = [[1, 0, 0], [1, 1, 0], [0, 1, 1]], S = [[1, 0, 0], [-1, 1, 0], [1, -1, 1]]; A = fois(fois(fois(R, P), [[l[0], 0, 0], [0, l[1], 0], [0, 0, l[2]]]), fois(Q, S)); } while (A.flat().some((x) => Math.abs(x) > 25) || !A[1][1] || !A[2][2]);
const t = l[0] + l[1] + l[2];
return exo({
title: 'Troisième valeur propre', skill: 'Utiliser la trace',
statement: r`La matrice $A = ${mat(A)}$ a pour polynôme caractéristique $(X - \lambda)(X - \mu)(X - \nu)$. Un calcul a déjà donné $\lambda = ${l[0]}$ et $\mu = ${l[1]}$.

**Que vaut $\nu$ ?**`,
answer: String(l[2]), placeholder: 'Un entier',
hint1: 'Aucun déterminant n\'est nécessaire.', hint2: 'La trace est la somme des valeurs propres, comptées avec leur multiplicité.',
solution: r`Les coefficients diagonaux ont pour somme $${par(A[0][0])} + ${par(A[1][1])} + ${par(A[2][2])} = ${t}$ : c'est la trace.

La trace est aussi $\lambda + \mu + \nu$. Donc $\nu = ${t} - ${par(l[0])} - ${par(l[1])} = ${l[2]}$.`
});
};
const redInverse = () => {
const a = rnd(-6, 6, [0]), q = pick([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6]), sx = [1, q], sy = [-a, q];
return exo({
title: 'Inverse tiré d\'un polynôme annulateur', skill: 'Calculer un inverse sans système linéaire',
statement: r`Une matrice carrée $A$, qui n'est pas de la forme $\lambda I$, vérifie $${lin([[1, 'A^2'], [-a, 'A'], [-q, 'I']])} = 0$.

Alors $A$ est inversible et $A^{-1} = xA + yI$. **Donner le couple $(x ; y)$.**

*Entiers ou fractions irréductibles.*`,
answer: rep([ft(...sx), ft(...sy)]), placeholder: '(x ; y)',
hint1: 'Isoler le terme en $I$, puis factoriser par $A$ dans l\'autre membre.', hint2: r`Si $A \times B = I$, alors $A$ est inversible et $B = A^{-1}$.`,
solution: r`On isole $I$ : $${lin([[1, 'A^2'], [-a, 'A']])} = ${lin([[q, 'I']])}$, donc $A(${lin([[1, 'A'], [-a, 'I']])}) = ${lin([[q, 'I']])}$.

${q === 1 ? '' : r`On divise par $${q}$ : $A \times \left[${q === -1 ? '-' : fr(1, q)}(${lin([[1, 'A'], [-a, 'I']])})\right] = I$.

`}Donc $A^{-1} = ${q === 1 ? lin([[1, 'A'], [-a, 'I']]) : `${q === -1 ? '-' : fr(1, q)}(${lin([[1, 'A'], [-a, 'I']])})`}$ et $(x ; y) = \left(${fr(...sx)} ; ${fr(...sy)}\right)$.`
});
};
const redSymetrie = () => {
const n = rnd(4, 11), p = rnd(1, n - 1), m = n - p, sym = Math.random() < 0.5, k = rnd(2, 5);
return sym ? exo({
title: 'Dimensions des sous-espaces propres d\'une symétrie', skill: 'Relier trace et dimensions',
statement: r`Une matrice $S \in \mathcal{M}_{${n}}(\mathbb{R})$ vérifie $S^2 = I$ et $\mathrm{tr}(S) = ${p - m}$.

**Donner le couple $(\dim \ker(S - I) ; \dim \ker(S + I))$.**`,
answer: rep([p, m]), placeholder: '(… ; …)',
hint1: 'Trouver un polynôme annulateur scindé à racines simples : $S$ est alors diagonalisable.', hint2: 'La somme des deux dimensions est la taille de la matrice ; la trace donne leur différence.',
solution: r`$X^2 - 1 = (X - 1)(X + 1)$ annule $S$ et ses racines sont simples : $S$ est diagonalisable, et ses valeurs propres sont parmi $1$ et $-1$.

Avec $p = \dim \ker(S - I)$ et $q = \dim \ker(S + I)$ : $p + q = ${n}$ et $\mathrm{tr}(S) = p - q = ${p - m}$.

On trouve $p = ${p}$ et $q = ${m}$.`
}) : exo({
title: 'Dimensions des sous-espaces propres d\'une symétrie', skill: 'Relier trace et dimensions',
statement: r`Une matrice $A \in \mathcal{M}_{${n}}(\mathbb{R})$ vérifie $A^2 = ${k * k}I$ et $\mathrm{tr}(A) = ${k * (p - m)}$.

**Donner le couple $(\dim \ker(A - ${k}I) ; \dim \ker(A + ${k}I))$.**`,
answer: rep([p, m]), placeholder: '(… ; …)',
hint1: 'Trouver un polynôme annulateur scindé à racines simples : $A$ est alors diagonalisable.', hint2: 'La somme des deux dimensions est la taille de la matrice ; la trace donne une deuxième équation.',
solution: r`$X^2 - ${k * k} = (X - ${k})(X + ${k})$ annule $A$ et ses racines sont simples : $A$ est diagonalisable, et ses valeurs propres sont parmi $${k}$ et $-${k}$.

Avec $p = \dim \ker(A - ${k}I)$ et $q = \dim \ker(A + ${k}I)$ : $p + q = ${n}$ et $\mathrm{tr}(A) = ${k}p - ${k}q = ${k * (p - m)}$, donc $p - q = ${p - m}$.

On trouve $p = ${p}$ et $q = ${m}$.`
});
};
const redCritique = () => {
const a = rnd(-4, 5, [0]), b = rnd(-4, 5, [0, a]), bad = rnd(1, 4), p = bad === 4 && Math.random() < 0.5 ? 0 : rnd(-3, 4, [0]), q = rnd(-3, 4), s = rnd(-3, 4), A = [[a, p, q], [0, a, s], [0, 0, b]], sc = bad === 1 ? -1 : 1;
const X = (x, e = '') => `(${lin([[1, 'X'], [-x * sc, '']])})${e}`, d = p ? 1 : 2, diag = !p, a2 = a * sc, b2 = b * sc;
const M = mat([[0, p, q], [0, 0, s], [0, 0, b - a]]), rg = p ? 2 : 1;
const last = [r`On conclut avec les dimensions : $1 + 1 < 3$, donc $A$ n'est pas diagonalisable.`, null,
r`On conclut : $2 + 1 = 3$, donc $A$ est diagonalisable.`][bad === 3 ? 2 : 0];
const e3 = bad === 1 ? r`On étudie la multiplicité : $${a2}$ est racine double et $${b2}$ racine simple.` : bad === 3 ? r`Comme $${a}$ est racine double de $\chi_A$, on a $\dim \ker(A ${pm(-a)}I) = 2$.` : r`$A ${pm(-a)}I = ${M}$ est de rang $${rg}$, donc $\dim \ker(A ${pm(-a)}I) = ${d}$.`;
const e4 = bad === 1 ? r`Il reste à comparer les dimensions des sous-espaces propres à ces multiplicités.` : bad === 4 ? (p ? r`Le polynôme $\chi_A$ est scindé sur $\mathbb{R}$, donc $A$ est diagonalisable.` : r`Une valeur propre est double, donc $A$ n'est pas diagonalisable.`) : last;
return critique({
titre: 'diagonalisabilité', enonce: r`Dire si $A = ${mat(A)}$ est diagonalisable dans $\mathcal{M}_3(\mathbb{R})$.`,
etapes: [r`$A$ est triangulaire, donc $\chi_A(X) = ${X(a, '^2')}${X(b)}$.`, bad === 2 ? r`Le spectre est $\{${a2} ; ${b2}\}$. Il a moins de $3$ éléments, donc on sait déjà que $A$ n'est pas diagonalisable.` : r`Les valeurs propres de $A$ sont donc $${a2}$ et $${b2}$.`, e3, e4],
fausse: bad,
pourquoi: [r`Les racines de $\chi_A$ sont les coefficients diagonaux $${a}$ et $${b}$ : les facteurs sont $(X ${pm(-a)})$ et $(X ${pm(-b)})$.`,
r`Avoir $n$ valeurs propres distinctes est une condition **suffisante**, pas nécessaire. La matrice $2I$, par exemple, est diagonalisable avec une seule valeur propre.`,
r`La dimension d'un sous-espace propre est seulement **inférieure ou égale** à la multiplicité de la racine. Il faut calculer le rang de $A ${pm(-a)}I$.`,
p ? r`« Scindé » ne suffit pas : il faut aussi que chaque sous-espace propre ait pour dimension la multiplicité de la racine. Ici $\dim \ker(A ${pm(-a)}I) = 1 < 2$.` : r`Une racine double n'empêche pas la diagonalisabilité, si le sous-espace propre est de dimension $2$. C'est le cas ici.`][bad - 1],
correction: r`$\chi_A(X) = (X ${pm(-a)})^2(X ${pm(-b)})$. La matrice $A ${pm(-a)}I = ${M}$ est de rang $${rg}$, donc $\dim \ker(A ${pm(-a)}I) = ${d}$ et la multiplicité est $2$. ${diag ? 'La somme des dimensions est $2 + 1 = 3$ : $A$ **est** diagonalisable.' : 'La somme des dimensions est $1 + 1 < 3$ : $A$ **n\'est pas** diagonalisable.'}`,
indice: 'Lire chaque étape séparément : est-elle justifiée par un théorème exact ?', indice2: r`$A$ est diagonalisable si et seulement si $\chi_A$ est scindé **et** chaque sous-espace propre a pour dimension la multiplicité de la racine.`
});
};
const redPuissance = () => {
const d = diago(9), n = rnd(3, 5), c1 = rnd(-2, 2, [0]), c2 = rnd(-2, 2, [0]), X = [0, 1].map((i) => c1 * d.u[i] + c2 * d.v[i]), Y = [0, 1].map((i) => c1 * d.a ** n * d.u[i] + c2 * d.b ** n * d.v[i]);
if (Y.some((y) => Math.abs(y) > 4000)) return redPuissance();
return exo({
title: 'Puissance d\'une matrice appliquée à un vecteur', skill: 'Choisir une base de vecteurs propres',
statement: r`Soit $A = ${mat(d.A)}$ et $X = ${col(X)}$. Les vecteurs $U = ${col(d.u)}$ et $V = ${col(d.v)}$ sont des vecteurs propres de $A$.

**Calculer $A^${n}X$.** Donner ses deux coefficients dans un couple.`,
answer: rep(Y), placeholder: '(x ; y)',
hint1: 'Décomposer $X$ sur la base $(U, V)$ au lieu de calculer la puissance de la matrice.', hint2: r`Trouver les deux valeurs propres avec $AU$ et $AV$. Puis $A^${n}U = \lambda^${n}U$ et $A^${n}V = \mu^${n}V$.`,
solution: r`$AU = ${lin([[d.a, 'U']])}$ et $AV = ${lin([[d.b, 'V']])}$ : les valeurs propres sont $${d.a}$ et $${d.b}$.

On cherche $X = \alpha U + \beta V$. On trouve $X = ${lin([[c1, 'U'], [c2, 'V']])}$.

Donc $A^${n}X = ${c1 === 1 ? '' : r`${par(c1)} \times `}${par(d.a)}^${n}U + ${c2 === 1 ? '' : r`${par(c2)} \times `}${par(d.b)}^${n}V = ${lin([[c1 * d.a ** n, 'U'], [c2 * d.b ** n, 'V']])} = ${col(Y)}$.`
});
};
const redSuites = () => {
const d = diago(12), c1 = rnd(-3, 3, [0]), c2 = d.v[0] ? rnd(-3, 3, [0]) : 1, [x, y] = [0, 1].map((i) => c1 * d.u[i] + c2 * d.v[i]), pw = (k) => `${par(k)}^n`;
if (!d.v[0] || d.a === 1 || d.b === 1) return redSuites();
return exo({
title: 'Deux suites couplées', skill: 'Traduire un problème de suites par une matrice',
statement: r`Les suites $(u_n)$ et $(v_n)$ vérifient $u_0 = ${x}$, $v_0 = ${y}$ et, pour tout $n \in \mathbb{N}$ :
$$\begin{cases} u_{n+1} = ${lin([[d.A[0][0], 'u_n'], [d.A[0][1], 'v_n']])} \\ v_{n+1} = ${lin([[d.A[1][0], 'u_n'], [d.A[1][1], 'v_n']])} \end{cases}$$

On admet que $u_n = \alpha \times ${pw(d.a)} + \beta \times ${pw(d.b)}$. **Donner le couple $(\alpha ; \beta)$.**`,
answer: rep([c1, c2 * d.v[0]]), placeholder: '(α ; β)',
hint1: 'Calculer $u_1$, puis écrire l\'égalité donnée pour $n = 0$ et pour $n = 1$.', hint2: r`On obtient $\alpha + \beta = u_0$ et $${lin([[d.a, r`\alpha`], [d.b, r`\beta`]])} = u_1$.`,
solution: r`La matrice du système est $${mat(d.A)}$. Sa trace est $${d.a + d.b}$ et son déterminant $${d.a * d.b}$ : ses valeurs propres sont $${d.a}$ et $${d.b}$, ce qui explique la forme donnée.

$u_1 = ${par(d.A[0][0])} \times ${par(x)} + ${par(d.A[0][1])} \times ${par(y)} = ${d.A[0][0] * x + d.A[0][1] * y}$.

On résout $\alpha + \beta = ${x}$ et $${lin([[d.a, r`\alpha`], [d.b, r`\beta`]])} = ${d.A[0][0] * x + d.A[0][1] * y}$ : $\alpha = ${c1}$ et $\beta = ${c2 * d.v[0]}$.`
});
};
const redRetrouver = () => {
const d = diago(12);
return exo({
title: 'Matrice retrouvée à partir de ses éléments propres', skill: 'Reconstruire une matrice diagonalisable',
statement: r`On cherche $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ telle que $U = ${col(d.u)}$ soit vecteur propre pour la valeur propre $${d.a}$, et $V = ${col(d.v)}$ pour la valeur propre $${d.b}$.

**Donner la matrice $A$, sous la forme $(a ; b ; c ; d)$.**`,
answer: rep(d.A.flat()), placeholder: '(a ; b ; c ; d)',
hint1: r`Traduire $AU = ${lin([[d.a, 'U']])}$ et $AV = ${lin([[d.b, 'V']])}$ ligne par ligne.`, hint2: r`On peut aussi écrire $A = PDP^{-1}$, où les colonnes de $P$ sont $U$ et $V$.`,
solution: r`Avec $P = ${mat([[d.u[0], d.v[0]], [d.u[1], d.v[1]]])}$, de déterminant $1$, on a $P^{-1} = ${mat([[d.v[1], -d.v[0] + 0], [-d.u[1] + 0, d.u[0]]])}$.

$A = P${mat([[d.a, 0], [0, d.b]])}P^{-1} = ${mat([[d.u[0] * d.a, d.v[0] * d.b], [d.u[1] * d.a, d.v[1] * d.b]].map((l) => l.map((x) => x + 0)))}P^{-1} = ${mat(d.A)}$.

Contrôle : la trace vaut bien $${d.a} + ${par(d.b)} = ${d.a + d.b}$.`
});
};
const redCommutant = () => {
const k = rnd(2, 4), dims = Array.from({ length: k }, () => rnd(1, k === 4 ? 3 : 4)), n = dims.reduce((a, b) => a + b, 0), l = melange([-3, -2, -1, 0, 1, 2, 3, 4]).slice(0, k), s = dims.reduce((a, b) => a + b * b, 0);
const f = l.map((x, i) => `${x ? `(${lin([[1, 'X'], [-x, '']])})` : 'X'}${dims[i] > 1 ? `^${dims[i]}` : ''}`).join('');
return exo({
title: 'Dimension du commutant', skill: 'Utiliser la stabilité des sous-espaces propres',
statement: r`Soit $A \in \mathcal{M}_{${n}}(\mathbb{R})$ une matrice **diagonalisable**, de polynôme caractéristique $${f}$.

**Quelle est la dimension de l'espace des matrices $M$ telles que $AM = MA$ ?**`,
answer: String(s), placeholder: 'Un entier',
hint1: r`Si $M$ commute avec $A$, chaque sous-espace propre de $A$ est stable par $M$.`, hint2: r`Dans une base de vecteurs propres, $M$ est diagonale par blocs. Chaque bloc de taille $d$ est quelconque : il apporte $d^2$ paramètres.`,
solution: r`$A$ est diagonalisable, donc les sous-espaces propres ont pour dimensions les multiplicités : $${dims.join(' ; ')}$.

$M$ commute avec $A$ si et seulement si $M$ laisse stable chaque sous-espace propre : dans une base adaptée, $M$ est diagonale par blocs, avec des blocs quelconques de ces tailles.

La dimension est $${dims.map((x) => `${x}^2`).join(' + ')} = ${s}$.`
});
};
const redManque = () => manque([
{ s: r`Le polynôme caractéristique de $A \in \mathcal{M}_n(\mathbb{R})$ est scindé sur $\mathbb{R}$.`, c: r`$A$ est diagonalisable.`, h: [r`Les racines de $\chi_A$ sont simples.`, r`Les racines de $\chi_A$ sont non nulles.`, r`$A$ est inversible.`, r`Les racines de $\chi_A$ sont positives.`],
f: [
r`$\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ a un polynôme scindé dont la racine n'est pas nulle, et elle n'est pas diagonalisable.`,
r`$\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ est inversible, de polynôme scindé, et elle n'est pas diagonalisable : être inversible ne dit rien des sous-espaces propres.`,
r`Le signe des valeurs propres ne donne pas la dimension des sous-espaces propres : testez $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$.`
],
p: r`$n$ valeurs propres distinctes donnent $n$ droites propres en somme directe. Sinon, $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ est inversible, avec un polynôme scindé à racines strictement positives, et n'est pas diagonalisable.` },
{ s: r`Toutes les valeurs propres complexes de $A \in \mathcal{M}_n(\mathbb{R})$ sont réelles.`, c: r`$A$ est diagonalisable dans une base orthonormée.`, h: [r`$A$ est symétrique.`, r`$A$ est inversible.`, r`$A$ est triangulaire.`, r`Les valeurs propres de $A$ sont distinctes.`],
f: [
r`$\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ est inversible, avec une valeur propre réelle, et elle n'est même pas diagonalisable.`,
r`Une matrice triangulaire n'est pas toujours diagonalisable : testez $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$.`,
r`$A$ est alors diagonalisable, mais pas forcément dans une base orthonormée : cherchez les vecteurs propres de $\begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$.`
],
p: r`C'est le théorème spectral. Des valeurs propres distinctes donnent une base de vecteurs propres, mais pas orthogonale en général : $\begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$.` },
{ s: r`$u$ et $v$ sont deux endomorphismes de $E$, et $F$ est un sous-espace propre de $u$.`, c: r`$F$ est stable par $v$.`, h: [r`$u$ et $v$ commutent.`, r`$u$ et $v$ sont diagonalisables.`, r`$v$ est bijectif.`, r`$u$ et $v$ ont les mêmes valeurs propres.`],
f: [
r`Dans le plan, prenez deux symétries orthogonales d'axes différents, ni confondus ni perpendiculaires : chacune est diagonalisable, et déplace les axes de l'autre.`,
r`Une rotation d'angle $\frac{\pi}{2}$ est bijective et ne laisse stable aucune droite du plan.`,
r`Deux symétries orthogonales du plan ont les mêmes valeurs propres, $1$ et $-1$, mais leurs axes peuvent être différents.`
],
p: r`Si $u(x) = \lambda x$, alors $u(v(x)) = v(u(x)) = \lambda v(x)$, donc $v(x) \in F$. Sans commutation, une rotation d'angle $\frac{\pi}{2}$ ne laisse stable aucune droite du plan.` },
{ s: r`Le polynôme $P$ annule l'endomorphisme $u$ d'un espace de dimension finie.`, c: r`$u$ est diagonalisable.`, h: [r`$P$ est scindé à racines simples.`, r`$P$ est scindé.`, r`$P$ est de degré $\dim E$.`, r`$P$ n'a pas $0$ pour racine.`],
f: [
r`Scindé ne suffit pas : $(X - 1)^2$ annule $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, qui n'est pas diagonalisable.`,
r`Le degré ne compte pas : $(X - 1)^2$, de degré $2$, annule $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, qui n'est pas diagonalisable.`,
r`Cela rend seulement $u$ bijectif. $(X - 1)^2$ n'a pas $0$ pour racine et annule $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, qui n'est pas diagonalisable.`
],
p: r`Le lemme des noyaux donne alors $E$ comme somme directe de sous-espaces propres. « Scindé » ne suffit pas : $(X - 1)^2$ annule $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, qui n'est pas diagonalisable.` }
], 'Chercher une matrice $2 \\times 2$ pour laquelle la conclusion est fausse.', r`Penser à $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ : quelles propositions vérifie-t-elle ?`);
const redRefuter = () => refuter([
{ a: 'Deux matrices carrées qui ont le même polynôme caractéristique sont semblables.', o: [r`$\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$ et $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$ et $\begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$ et $\begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$ et $\begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$`],
f: [
r`Ces deux matrices sont semblables : on échange les deux vecteurs de base. Elles ne contredisent donc rien.`,
r`Leurs polynômes caractéristiques sont $(X - 1)^2$ et $(X - 2)^2$ : l'hypothèse n'est pas vérifiée.`,
r`Ces deux matrices ont deux valeurs propres distinctes, $1$ et $2$ : toutes deux sont semblables à la même matrice diagonale.`
],
p: r`Ces deux matrices ont pour polynôme caractéristique $(X - 1)^2$, mais $P^{-1}IP = I$ : la matrice $I$ n'est semblable qu'à elle-même. Les autres paires sont formées de matrices semblables, ou de polynômes différents.` },
{ a: 'Toute matrice diagonalisable est inversible.', o: [r`$\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix}$`],
f: [
r`Cette matrice n'est pas inversible, mais elle n'est pas diagonalisable non plus : l'hypothèse n'est pas vérifiée.`,
r`Cette matrice n'est pas diagonalisable : l'hypothèse n'est pas vérifiée. Elle est d'ailleurs inversible.`,
r`Cette matrice est diagonale et inversible : elle illustre l'affirmation au lieu de la contredire.`
],
p: r`Elle est diagonale, donc diagonalisable, et son déterminant est nul. $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ n'est pas inversible non plus, mais elle n'est pas diagonalisable : elle ne contredit rien.` },
{ a: 'Toute matrice inversible est diagonalisable.', o: [r`$\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$`],
f: [
r`Cette matrice n'est pas diagonalisable, mais elle n'est pas inversible non plus : l'hypothèse n'est pas vérifiée.`,
r`Cette matrice a deux valeurs propres distinctes, $1$ et $2$ : elle est diagonalisable.`,
r`Cette matrice n'est pas inversible, et elle est diagonale : elle ne vérifie pas l'hypothèse.`
],
p: r`Son déterminant vaut $1$. Sa seule valeur propre est $1$, et le sous-espace propre est de dimension $1$ : elle n'est pas diagonalisable. Un contre-exemple doit vérifier l'hypothèse, donc être inversible.` },
{ a: 'Toute matrice réelle a au moins une valeur propre réelle.', o: [r`$\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} -1 & 0 \\ 0 & -1 \end{pmatrix}$`],
f: [
r`Cette matrice est symétrique réelle : ses valeurs propres, $1$ et $-1$, sont réelles.`,
r`Cette matrice a $0$ pour valeur propre, qui est un réel. Elle n'est pas diagonalisable, mais ce n'est pas la question.`,
r`Cette matrice est diagonale : ses valeurs propres se lisent sur la diagonale, et elles sont réelles.`
],
p: r`Son polynôme caractéristique est $X^2 + 1$, sans racine réelle : c'est la rotation d'angle $\frac{\pi}{2}$. En dimension impaire, l'affirmation est vraie.` },
{ a: 'La somme de deux matrices diagonalisables est diagonalisable.', o: [r`$\begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$ et $\begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$ et $\begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$ et $\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$`],
f: [
r`Ces deux matrices sont diagonales, et leur somme aussi : elles vérifient l'affirmation.`,
r`La première matrice n'est pas diagonalisable : l'hypothèse n'est pas vérifiée.`,
r`Ces deux matrices sont symétriques réelles, et leur somme aussi : elle est donc diagonalisable.`
],
p: r`Chacune a deux valeurs propres distinctes, $1$ et $2$, donc est diagonalisable. Leur somme $\begin{pmatrix} 3 & 1 \\ 0 & 3 \end{pmatrix}$ ne l'est pas.` }
], 'Un contre-exemple doit vérifier toutes les hypothèses de l\'affirmation, et pas sa conclusion.', 'Éliminer d\'abord les exemples qui ne vérifient pas l\'hypothèse.');
const redJuger = (n) => juger({
titre: 'Réduction : juger des affirmations', sujet: r`$A$ et $B$ sont deux matrices quelconques de $\mathcal{M}_n(\mathbb{R})$, avec $n \ge 2$.`,
indice: r`Tester chaque affirmation sur des matrices $2 \times 2$ simples, avant de chercher une preuve.`, indice2: r`La trace est linéaire, mais ce n'est pas un morphisme pour le produit. Une condition suffisante n'est pas toujours nécessaire.`
}, [
[r`$\mathrm{tr}(AB) = \mathrm{tr}(BA)$.`, r`Les deux nombres sont égaux à la somme de tous les $a_{ij}b_{ji}$.`],
[r`$A$ et $A^{\top}$ ont le même polynôme caractéristique.`, r`$\det(XI - A^{\top}) = \det((XI - A)^{\top}) = \det(XI - A)$.`],
[r`Si $A^2 = A$, alors $A$ est diagonalisable.`, r`$X^2 - X = X(X - 1)$ annule $A$ et il est scindé à racines simples.`],
[r`Si $0$ n'est pas valeur propre de $A$, alors $A$ est inversible.`, r`$\ker A = \{0\}$ : en dimension finie, cela suffit.`],
[r`Si $AB = BA$, chaque sous-espace propre de $A$ est stable par $B$.`, r`Si $AX = \lambda X$, alors $A(BX) = BAX = \lambda BX$.`],
[r`Si $A$ est symétrique, elle est diagonalisable.`, r`C'est le théorème spectral, pour une matrice symétrique **réelle**.`]
], [
[r`$\mathrm{tr}(AB) = \mathrm{tr}(A)\,\mathrm{tr}(B)$.`, r`Faux avec $A = B = I$ : $n \neq n^2$ dès que $n \ge 2$.`],
[r`Si $A$ est diagonalisable, elle a $n$ valeurs propres distinctes.`, r`La matrice $I$ est diagonale et n'a qu'une valeur propre. La réciproque, elle, est vraie.`],
[r`Si $\lambda$ est valeur propre de $A$ et $\mu$ de $B$, alors $\lambda + \mu$ est valeur propre de $A + B$.`, r`Faux avec les matrices diagonales de diagonales $(1 ; 0)$ et $(0 ; 1)$ : $1 + 1 = 2$, mais leur somme est $I$.`],
[r`Si $A^2 = 0$, alors $A$ est diagonalisable.`, r`Faux si $A \neq 0$ : sa seule valeur propre est $0$, et la seule matrice diagonalisable de spectre $\{0\}$ est la matrice nulle.`],
[r`Si $A$ est triangulaire, elle est diagonalisable.`, r`Faux avec $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$. En revanche, ses valeurs propres se lisent sur la diagonale.`],
[r`Si $AB = 0$, alors $A = 0$ ou $B = 0$.`, r`Faux avec les matrices diagonales de diagonales $(1 ; 0)$ et $(0 ; 1)$.`]
], n);
const redOrdre = () => pick([
() => preuve('deux sous-espaces propres', r`Soit $u$ un endomorphisme de $E$, et $\lambda \neq \mu$ deux valeurs propres de $u$. On veut démontrer que $\ker(u - \lambda\,\mathrm{id})$ et $\ker(u - \mu\,\mathrm{id})$ sont en somme directe.`, [
r`Soit $x$ un vecteur commun aux deux noyaux.`, r`On écrit ce que cela signifie : $u(x) = \lambda x$ et $u(x) = \mu x$.`, r`On compare ces deux expressions de $u(x)$ : $(\lambda - \mu)x = 0$.`, r`Comme $\lambda - \mu \neq 0$, cette égalité donne $x = 0$.`, r`Le seul vecteur commun est donc $0$ : l'intersection est $\{0\}$ et la somme est directe.`
], r`Pour **deux** sous-espaces, une intersection réduite à $\{0\}$ suffit. Pour trois ou plus, il faut un raisonnement par récurrence.`),
() => preuve('sous-espace propre stable', r`Soit $u$ et $v$ deux endomorphismes de $E$ qui commutent, et $\lambda$ une valeur propre de $u$. On veut démontrer que $F = \ker(u - \lambda\,\mathrm{id})$ est stable par $v$.`, [
r`Soit $x \in F$. Par définition, $u(x) = \lambda x$.`, r`On calcule l'image de $v(x)$ par $u$ : comme $u$ et $v$ commutent, $u(v(x)) = v(u(x))$.`, r`On remplace $u(x)$ par $\lambda x$ dans cette égalité : $u(v(x)) = v(\lambda x)$.`, r`Par linéarité de $v$, on obtient $u(v(x)) = \lambda v(x)$.`, r`Cette dernière égalité dit que $v(x) \in F$ : $F$ est stable par $v$.`
], 'Pour montrer qu\'un sous-espace est stable, on part d\'un élément quelconque de ce sous-espace et on montre que son image y reste.'),
() => preuve('vecteurs propres d\'une matrice symétrique', r`Soit $A$ une matrice symétrique réelle, $AX = \lambda X$ et $AY = \mu Y$ avec $\lambda \neq \mu$. On veut démontrer que $X$ et $Y$ sont orthogonaux.`, [
r`On part du nombre $s = (AX)^{\top}Y$.`, r`D'une part, $AX = \lambda X$ donne $s = \lambda X^{\top}Y$.`, r`D'autre part, $s = X^{\top}A^{\top}Y$, et $A^{\top} = A$ : $s = X^{\top}AY = \mu X^{\top}Y$.`, r`On égale ces deux expressions de $s$ : $(\lambda - \mu)X^{\top}Y = 0$.`, r`Comme $\lambda \neq \mu$, on conclut que $X^{\top}Y = 0$ : les deux vecteurs sont orthogonaux.`
], 'On calcule le même nombre de deux façons. La symétrie de $A$ ne sert qu\'une fois, pour remplacer $A^{\\top}$ par $A$.'),
() => preuve('multiplicité et dimension', r`Soit $u$ un endomorphisme de $E$, avec $\dim E = n$, et $\lambda$ une valeur propre, de multiplicité $m$ dans $\chi_u$. On pose $d = \dim \ker(u - \lambda\,\mathrm{id})$. On veut démontrer que $d \le m$.`, [
r`On choisit une base $(e_1, \ldots, e_d)$ du sous-espace propre.`, r`On complète cette famille libre en une base $\mathcal{B}$ de $E$.`, r`Dans la base $\mathcal{B}$, la matrice de $u$ est $\begin{pmatrix} \lambda I_d & B \\ 0 & C \end{pmatrix}$.`, r`On calcule le polynôme caractéristique de cette matrice par blocs : $\chi_u(X) = (X - \lambda)^d\,\chi_C(X)$.`, r`Donc $(X - \lambda)^d$ divise $\chi_u$, ce qui signifie que $d \le m$.`
], 'La base incomplète, puis un déterminant triangulaire par blocs. L\'inégalité peut être stricte : c\'est ce qui empêche certaines matrices d\'être diagonalisables.')
])();
const rotation = () => {
for (;;) {
const [a, b, c, d] = [rnd(0, 3), rnd(-2, 2), rnd(-2, 2), rnd(-2, 2)], N = a * a + b * b + c * c + d * d, M = [[a * a + b * b - c * c - d * d, 2 * (b * c - a * d), 2 * (b * d + a * c)], [2 * (b * c + a * d), a * a - b * b + c * c - d * d, 2 * (c * d - a * b)], [2 * (b * d - a * c), 2 * (c * d + a * b), a * a - b * b - c * c + d * d]], g = M.flat().reduce(pgcd, N);
if (N / g < 3 || N / g > 15 || [b, c, d].filter((x) => x).length < 2) continue;
return { N: N / g, M: M.map((l) => l.map((x) => x / g + 0)) };
}
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_capes-02'(tier) {
return tire(tier, {
1: [redSomme, redCombi, redTrace],
2: [redInverse, redSymetrie, redCritique, redRefuter],
3: [redPuissance, redCritique, redManque, redRefuter, () => redJuger(4), redOrdre],
4: [redSuites, redRetrouver, redCommutant, () => redJuger(5), redOrdre]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["capes-02"] = "4a2ea8";
