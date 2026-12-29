// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js, js/complementsSanteB.js, js/complementsSanteC.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
gen_2S2(tier) {
const xq = this._lyX('2S2', tier, [2, 2, 2, 1][tier - 1]);
if (xq) return xq;
const P = (x) => this.dec(x / 100, 2);
if (tier === 1) {
if (Math.random() < 0.5) {
const p = this.randInt(1, 99);
if (p === 50) return this.gen_2S2(1);
return this.makeMcq('2S2', 1, 'Événement contraire',
'Appliquer $P(\\bar{A}) = 1 - P(A)$',
`Soit $A$ un événement tel que $P(A) = ${P(p)}$. Calculer $P(\\bar{A})$.`,
`$P(\\bar{A}) = ${P(100 - p)}$`,
[`$P(\\bar{A}) = ${P(p)}$`, `$P(\\bar{A}) = -${P(p)}$`, `$P(\\bar{A}) = ${P(100 - p + 10 > 100 ? 100 - p - 10 : 100 - p + 10)}$`, `$P(\\bar{A}) = ${this.dec(1 / (p / 100), 2)}$`],
'Un événement et son contraire ont des probabilités de somme 1.',
`$P(\\bar{A}) = 1 - ${P(p)}$.`,
`$P(\\bar{A}) = 1 - P(A) = 1 - ${P(p)} = ${P(100 - p)}$.`
);
}
const r = this.randInt(1, 12);
const b = this.randInt(1, 12);
const v = this.randInt(0, 8);
const tot = r + b + v;
const col = this.randChoice(['rouge', 'bleue']);
const k = col === 'rouge' ? r : b;
return this.makeMcq('2S2', 1, 'Équiprobabilité',
'Calculer une probabilité dans une situation d\'équiprobabilité',
`Une urne contient ${r} boule${r > 1 ? 's' : ''} rouge${r > 1 ? 's' : ''}${v ? ',' : ' et'} ${b} boule${b > 1 ? 's' : ''} bleue${b > 1 ? 's' : ''}${v ? ` et ${v} boule${v > 1 ? 's' : ''} verte${v > 1 ? 's' : ''}` : ''}, indiscernables au toucher. On tire une boule au hasard. Quelle est la probabilité qu'elle soit ${col} ?`,
`$${this.frac(k, tot)}$`,
[`$${this.frac(k, tot - k || 1)}$`, `$${this.frac(tot - k, tot)}$`, `$${this.frac(1, tot)}$`, `$${this.frac(k + 1, tot + 1)}$`, `$${this.frac(k, tot + 1)}$`, `$${this.frac(k, 2 * tot)}$`].filter((o) => !/^\$-?\d+\$$/.test(o)),
'En situation d\'équiprobabilité : $P(A) = \\frac{\\text{nombre d\'issues favorables}}{\\text{nombre total d\'issues}}$.',
`Il y a ${tot} boules au total.`,
`$P = \\frac{${k}}{${tot}}${this.frac(k, tot) === `\\frac{${k}}{${tot}}` ? '' : ` = ${this.frac(k, tot)}`}$.`.replace(`\\frac{${k}}{${tot}} = `, this.frac(k, tot) === `\\frac{${k}}{${tot}}` ? `\\frac{${k}}{${tot}}` : `${k} \\div ${tot} = `)
);
}
if (tier === 2) {
const pa = this.randInt(10, 70);
const pb = this.randInt(10, 70);
const pab = this.randInt(1, Math.min(pa, pb) - 1);
if (pa + pb - pab > 100) return this.gen_2S2(2);
const pu = pa + pb - pab;
if (Math.random() < 0.5) {
return this.makeMcq('2S2', 2, 'Probabilité d\'une réunion',
'Calculer $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$',
`On donne $P(A) = ${P(pa)}$, $P(B) = ${P(pb)}$ et $P(A \\cap B) = ${P(pab)}$. Calculer $P(A \\cup B)$.`,
`$P(A \\cup B) = ${P(pu)}$`,
[`$P(A \\cup B) = ${P(pa + pb)}$`, `$P(A \\cup B) = ${P(pa + pb + pab)}$`, `$P(A \\cup B) = ${P(Math.abs(pa - pb) + pab)}$`, `$P(A \\cup B) = ${P(pab)}$`].filter((s) => !s.includes('= 1{,}') && !/= [2-9]/.test(s)),
'Formule : $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.',
'On retire l\'intersection pour ne pas la compter deux fois.',
`$P(A \\cup B) = ${P(pa)} + ${P(pb)} - ${P(pab)} = ${P(pu)}$.`
);
}
return this.makeMcq('2S2', 2, 'Probabilité d\'une intersection',
'Utiliser la formule de la réunion pour trouver $P(A \\cap B)$',
`On donne $P(A) = ${P(pa)}$, $P(B) = ${P(pb)}$ et $P(A \\cup B) = ${P(pu)}$. Calculer $P(A \\cap B)$.`,
`$P(A \\cap B) = ${P(pab)}$`,
[`$P(A \\cap B) = ${P(pa + pb + pu > 100 ? Math.abs(pu - pa) : pa + pb - pu + 5)}$`, `$P(A \\cap B) = ${P(Math.round(pa * pb / 100))}$`, `$P(A \\cap B) = ${P(Math.abs(pu - pb) === pab ? pab + 3 : Math.abs(pu - pb))}$`, `$P(A \\cap B) = ${P(pab + 10)}$`],
'Écris $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$ et isole $P(A \\cap B)$.',
'$P(A \\cap B) = P(A) + P(B) - P(A \\cup B)$.',
`$P(A \\cap B) = ${P(pa)} + ${P(pb)} - ${P(pu)} = ${P(pab)}$.`
);
}
if (tier === 3) {
const n = this.randChoice([6, 8, 10, 12, 20]);
const m = this.randChoice([2, 3, 4, 5]);
const k = this.randInt(2, n - 1);
const A = [];
const B = [];
for (let i = 1; i <= n; i++) { if (i % m === 0) A.push(i); if (i >= k) B.push(i); }
const inter = A.filter((x) => B.includes(x)).length;
if (inter === A.length || A.length * B.length === inter * n) return this.gen_2S2(3);
if (inter === A.length || A.length * B.length === inter * n) return this.gen_2S2(3);
if (inter === A.length || A.length * B.length === inter * n) return this.gen_2S2(3);
const union = A.length + B.length - inter;
const ask = this.randInt(0, 1);
const num = ask ? union : inter;
const lab = ask ? 'A \\cup B' : 'A \\cap B';
return this.makeMcq('2S2', 3, ask ? 'Réunion d\'événements' : 'Intersection d\'événements',
'Décrire des événements par leurs issues et dénombrer',
`On lance un dé équilibré à ${n} faces numérotées de 1 à ${n}. On note $A$ : « obtenir un multiple de ${m} » et $B$ : « obtenir un nombre supérieur ou égal à ${k} ». Calculer $P(${lab})$.`,
`$P(${lab}) = ${this.frac(num, n)}$`,
[`$P(${lab}) = ${this.frac(ask ? A.length + B.length : inter + 1, n)}$`, `$P(${lab}) = ${this.frac(ask ? inter : union, n)}$`, `$P(${lab}) = ${this.frac(A.length * B.length, n * n)}$`, `$P(${lab}) = ${this.frac(num + 1, n)}$`, `$P(${lab}) = ${this.frac(A.length, n)}$`, `$P(${lab}) = ${this.frac(B.length, n)}$`, `$P(${lab}) = ${this.frac(Math.max(num - 1, 1), n)}$`],
ask
? 'Écris la liste des issues de $A$ et de $B$, puis regroupe-les sans compter deux fois les issues communes.'
: 'Écris la liste des issues de $A$ et de $B$, puis garde seulement celles qui sont dans les deux listes.',
`$A = \\{${A.join(' ; ')}\\}$ et $B = \\{${B.join(' ; ')}\\}$.`,
`$${lab} = \\{${(ask ? [...new Set([...A, ...B])].sort((x, y) => x - y) : A.filter((x) => B.includes(x))).join(' ; ')}\\}$ contient ${num} issue${num > 1 ? 's' : ''} sur ${n} équiprobables, donc $P(${lab}) = ${this.frac(num, n)}$.`.replace('\\{\\}', '\\emptyset')
);
}
const r = this.randInt(2, 7);
const b = this.randInt(2, 7);
const T = r + b;
const remise = Math.random() < 0.5;
const eff = { R: r, B: b };
const nom = { R: 'rouge', B: 'bleue' };
const autre = { R: 'B', B: 'R' };
const suite = (c1, c2, avec) => (avec || c1 !== c2 ? eff[c2] : eff[c2] - 1);
const d2 = remise ? T : T - 1;
const altD2 = remise ? T - 1 : T;
const den = T * d2;
const altDen = T * altD2;
const opt = (a, c) => (a > 0 && a < c ? `$${this.frac(a, c)}$` : null);
const titre = 'Arbre à deux épreuves';
const skill = 'Calculer une probabilité avec un arbre (tirages successifs)';
const urne = `Une urne contient ${r} boules rouges et ${b} boules bleues. On tire successivement deux boules ${remise ? 'avec remise' : 'sans remise'}.`;
const rappel = remise ? 'Avec remise, la composition de l\'urne ne change pas au second tirage.' : 'Sans remise, il reste une boule de moins au second tirage.';
const kind = this.randInt(0, 2);
const c1 = this.randChoice(['R', 'B']);
const c2 = this.randChoice(['R', 'B']);
const k1 = eff[c1];
const k2 = suite(c1, c2, remise);
const altK2 = suite(c1, c2, !remise);
if (kind === 2) {
const brut = `\\frac{${k2}}{${d2}}`;
const reduit = this.frac(k2, d2);
const compo = remise
? `La première boule est remise : l'urne contient de nouveau ${T} boules, dont ${k2} ${nom[c2]}${k2 > 1 ? 's' : ''}.`
: `Une fois la boule ${nom[c1]} retirée, il reste ${d2} boules, dont ${k2} ${nom[c2]}${k2 > 1 ? 's' : ''}.`;
return this.makeMcq('2S2', 4, titre, skill,
`${urne} Sachant que la première boule tirée est ${nom[c1]}, quelle est la probabilité que la seconde soit ${nom[c2]} ?`,
`$${reduit}$`,
[opt(k1 * k2, den), opt(altK2, altD2), opt(k1, T), opt(d2 - k2, d2), opt(k2, den)],
'Le premier tirage est connu : lis la probabilité portée par la branche correspondante du second niveau de l\'arbre.',
rappel,
`${compo} Cette probabilité est portée par la branche du second niveau : $P = ${brut === reduit ? reduit : `${brut} = ${reduit}`}$.`
);
}
if (kind === 1) {
const kc = suite(c1, c1, remise);
const numC = k1 * kc;
const altNumC = k1 * suite(c1, c1, !remise);
const numT = den - numC;
return this.makeMcq('2S2', 4, titre, skill,
`${urne} Quelle est la probabilité d'obtenir au moins une boule ${nom[autre[c1]]} ?`,
`$${this.frac(numT, den)}$`,
[opt(numC, den), opt(altDen - altNumC, altDen), opt(numT + 1, den), opt(eff[autre[c1]], T), opt(numT - 1, den)],
'Pour « au moins une », passe par l\'événement contraire : il est réalisé par un seul chemin de l\'arbre.',
`L'événement contraire est « obtenir deux boules ${nom[c1]}s ». ${rappel}`,
`L'événement contraire est « obtenir deux boules ${nom[c1]}s », réalisé par un seul chemin : $P = 1 - ${this.frac(k1, T)} \\times ${this.frac(kc, d2)} = 1 - ${this.frac(numC, den)} = ${this.frac(numT, den)}$.`
);
}
const num = k1 * k2;
const lab = c1 === c2 ? `obtenir deux boules ${nom[c1]}s` : `obtenir une boule ${nom[c1]} au premier tirage, puis une boule ${nom[c2]} au second`;
return this.makeMcq('2S2', 4, titre, skill,
`${urne} Quelle est la probabilité d'${lab} ?`,
`$${this.frac(num, den)}$`,
[opt(k1 * altK2, altDen), opt(k1 * d2 + k2 * T, den), opt(k1, T), opt(k2, d2), opt(den - num, den), opt(num + 1, den)],
'Sur un chemin de l\'arbre, on multiplie les probabilités portées par les branches.',
rappel,
`Sur le chemin « ${nom[c1]} puis ${nom[c2]} » : $P = ${this.frac(k1, T)} \\times ${this.frac(k2, d2)} = ${this.frac(num, den)}$.`
);
},
_XDEC: 'Saisir la valeur exacte (nombre décimal), par exemple 0,35.',
_x1S1arb(tier) {
const a = this.randInt(2, 18) * 5; const b = this.randInt(2, 18) * 5; const c = this.randInt(2, 18) * 5;
const ask = this.randInt(0, 2);
const p = (x) => this.dec(x / 100);
const lab = ['P(\\overline{A})', 'P_A(\\overline{B})', 'P_{\\overline{A}}(\\overline{B})'][ask];
const v = [100 - a, 100 - b, 100 - c][ask];
const vus = [a, b, c].slice(0, ask + 1);
if (vus.includes(v) || new Set(vus).size < vus.length) return this._x1S1arb(tier);
const rule = ['$P(\\overline{A}) = 1 - P(A)$', '$P_A(\\overline{B}) = 1 - P_A(B)$ : les deux branches issues de $A$ ont une somme égale à $1$', '$P_{\\overline{A}}(\\overline{B}) = 1 - P_{\\overline{A}}(B)$ : les deux branches issues de $\\overline{A}$ ont une somme égale à $1$'][ask];
const given = [`$P(A) = ${p(a)}$`, `$P(A) = ${p(a)}$ et $P_A(B) = ${p(b)}$`, `$P(A) = ${p(a)}$, $P_A(B) = ${p(b)}$ et $P_{\\overline{A}}(B) = ${p(c)}$`][ask];
const base = [a, b, c][ask];
return this.makeExact('1S1', tier, 'Compléter un arbre pondéré',
'Utiliser les règles de construction d\'un arbre pondéré',
`Dans un arbre pondéré, le premier niveau porte les événements $A$ et $\\overline{A}$, le second les événements $B$ et $\\overline{B}$. On sait que ${given}. Calculer $${lab}$.`,
this._xd(v / 100),
'La somme des probabilités portées par les branches issues d\'un même nœud est égale à $1$.',
rule + '.',
`${rule}, donc $${lab} = 1 - ${p(base)} = ${p(v)}$.`,
{ instruction: this._XDEC });
},
_x1S1ret(tier) {
const a = this.randInt(2, 8); const b = this.randInt(1, 9); const c = this.randInt(1, 9);
if (a === 5 || b === c || c === 5 || b + c === 10) return this._x1S1ret(tier);
const PB = a * b + (10 - a) * c;
const d = (x, k) => this.dec(x, k);
return this.makeExact('1S1', tier, 'Retrouver une probabilité conditionnelle',
'Utiliser la formule des probabilités totales',
`$A$ et $B$ sont deux événements tels que $P(A) = ${d(a / 10)}$, $P_A(B) = ${d(b / 10)}$ et $P(B) = ${d(PB / 100)}$. Calculer $P_{\\overline{A}}(B)$.`,
this._xd(c / 10),
'Écris la formule des probabilités totales $P(B) = P(A)P_A(B) + P(\\overline{A})P_{\\overline{A}}(B)$ et résous l\'équation obtenue.',
`$${d(PB / 100)} = ${d(a / 10)} \\times ${d(b / 10)} + ${d(1 - a / 10)} \\times P_{\\overline{A}}(B)$.`,
`D'après la formule des probabilités totales, $${d(PB / 100)} = ${d(a / 10)} \\times ${d(b / 10)} + ${d((10 - a) / 10)} \\times P_{\\overline{A}}(B) = ${d(a * b / 100)} + ${d((10 - a) / 10)} \\times P_{\\overline{A}}(B)$. Donc $P_{\\overline{A}}(B) = \\frac{${d((PB - a * b) / 100)}}{${d((10 - a) / 10)}} = ${d(c / 10)}$.`,
{ instruction: this._XDEC });
},
_x1S1tot3(tier) {
let p;
do { p = [this.randInt(2, 6) * 10, this.randInt(2, 6) * 10]; p.push(100 - p[0] - p[1]); } while (p[2] < 10);
const q = [this.randInt(1, 8), this.randInt(1, 8), this.randInt(1, 8)];
const S = p[0] * q[0] + p[1] * q[1] + p[2] * q[2];
if (3 * S === 100 * (q[0] + q[1] + q[2])) return this._x1S1tot3(tier);
const d = (x) => this.dec(x, 4);
return this.makeExact('1S1', tier, 'Probabilités totales avec trois événements',
'Utiliser une partition en trois événements et la formule des probabilités totales',
`Une usine fabrique des pièces sur trois machines : la machine 1 produit $${p[0]}\\,\\%$ des pièces, la machine 2 en produit $${p[1]}\\,\\%$ et la machine 3 le reste. Les proportions de pièces défectueuses sont respectivement $${q[0]}\\,\\%$, $${q[1]}\\,\\%$ et $${q[2]}\\,\\%$. On choisit une pièce au hasard et on note $D$ l'événement « la pièce est défectueuse ». Calculer $P(D)$.`,
this._xd(S / 10000, 4),
'Les événements $M_1$, $M_2$, $M_3$ (« la pièce vient de la machine 1, 2, 3 ») forment une partition : applique la formule des probabilités totales.',
`$P(D) = P(M_1)P_{M_1}(D) + P(M_2)P_{M_2}(D) + P(M_3)P_{M_3}(D)$ avec $P(M_3) = ${d(p[2] / 100)}$.`,
`$P(D) = ${d(p[0] / 100)} \\times ${d(q[0] / 100)} + ${d(p[1] / 100)} \\times ${d(q[1] / 100)} + ${d(p[2] / 100)} \\times ${d(q[2] / 100)} = ${d(p[0] * q[0] / 10000)} + ${d(p[1] * q[1] / 10000)} + ${d(p[2] * q[2] / 10000)} = ${d(S / 10000)}$.`,
{ instruction: this._XDEC });
},
_xf(n, d = 1) {
if (d < 0) { n = -n; d = -d; }
const g = this.gcd(Math.abs(n), d) || 1;
n /= g; d /= g;
return d === 1 ? String(n) : `${n}/${d}`;
},
_xtab(head, rows) {
const line = (r) => `| ${r.join(' | ')} |`;
return `\n\n${line(head)}\n|${head.map(() => ':---:').join('|')}|\n${rows.map(line).join('\n')}\n\n`;
},
_x2S2loi() {
const k = this.randInt(3, 5);
let ps;
do {
ps = Array.from({ length: k - 1 }, () => this.randInt(1, 40));
} while (ps.reduce((s, x) => s + x, 0) >= 95);
const last = 100 - ps.reduce((s, x) => s + x, 0);
const issues = ['A', 'B', 'C', 'D', 'E'].slice(0, k).map((x) => `$${x}$`);
const rows = [['Issue', ...issues], ['Probabilité', ...ps.map((p) => `$${this.dec(p / 100)}$`), '$p$']];
return this.makeExact('2S2', 1, 'Probabilité d\'une issue manquante',
'Savoir que la somme des probabilités des issues vaut 1',
`Une expérience aléatoire a ${k} issues dont les probabilités sont données dans le tableau :${this._xtab(rows[0], [rows[1].slice(1)].map((r) => [rows[1][0], ...r]))}Calculer $p$.`,
this._xd(last / 100),
'La somme des probabilités de toutes les issues vaut 1.',
`Additionne les probabilités connues, puis complète jusqu'à 1.`,
`$p = 1 - (${ps.map((x) => this.dec(x / 100)).join(' + ')}) = 1 - ${this.dec((100 - last) / 100)} = ${this.dec(last / 100)}$.`,
{ instruction: 'Saisir un nombre décimal, par exemple 0,15.' });
},
_x2S2tc(tier) {
const ctx = this.randChoice([
['élèves d\'un lycée', 'demi-pensionnaire', 'externe', 'fille', 'garçon', 'F', 'D'],
['salariés d\'une entreprise', 'cadre', 'non cadre', 'femme', 'homme', 'F', 'C'],
['clients d\'un magasin', 'ayant la carte de fidélité', 'sans carte', 'ayant acheté en ligne', 'ayant acheté en boutique', 'L', 'C']]);
const a = this.randInt(10, 90); const b = this.randInt(10, 90);
const c = this.randInt(10, 90); const d = this.randInt(10, 90);
const N = a + b + c + d;
const rows = [[`**${ctx[3]}**`, `$${a}$`, `$${b}$`, `$${a + b}$`], [`**${ctx[4]}**`, `$${c}$`, `$${d}$`, `$${c + d}$`], ['**Total**', `$${a + c}$`, `$${b + d}$`, `$${N}$`]];
const Ev1 = ctx[5]; const Ev2 = ctx[6];
if (tier >= 3) {
const vide = '$\\ldots$';
const incomplet = [[`**${ctx[3]}**`, `$${a}$`, vide, `$${a + b}$`], [`**${ctx[4]}**`, vide, vide, vide], ['**Total**', `$${a + c}$`, vide, `$${N}$`]];
const surLigne = Math.random() < 0.5;
const cond = surLigne ? Ev1 : Ev2;
const cible = surLigne ? Ev2 : Ev1;
const num3 = surLigne ? c : b;
const den3 = surLigne ? c + d : b + d;
const lab3 = `P_{\\overline{${cond}}}(${cible})`;
const g3 = this.frac(num3, den3) === `\\frac{${num3}}{${den3}}` ? '' : ` = ${this.frac(num3, den3)}`;
return this.makeExact('2S2', tier, 'Tableau croisé à compléter',
'Compléter un tableau croisé et calculer une probabilité conditionnelle',
`On a interrogé des ${ctx[0]}. Certaines cases du tableau ne sont pas remplies :${this._xtab(['', ctx[1], ctx[2], 'Total'], incomplet)}On choisit une personne au hasard. On note $${Ev1}$ : « ${ctx[3]} » et $${Ev2}$ : « ${ctx[1]} ». Calculer $${lab3}$.`,
this._xf(num3, den3),
'Complète d\'abord le tableau à l\'aide des totaux de lignes et de colonnes, puis repère la ligne ou la colonne de l\'événement qui conditionne : c\'est un événement contraire.',
surLigne ? `La ligne « ${ctx[4]} » contient $${N} - ${a + b} = ${c + d}$ personnes.` : `La colonne « ${ctx[2]} » contient $${N} - ${a + c} = ${b + d}$ personnes.`,
surLigne
? `La ligne « ${ctx[4]} » contient $${N} - ${a + b} = ${c + d}$ personnes, dont $${a + c} - ${a} = ${c}$ dans la colonne « ${ctx[1]} ». Donc $${lab3} = \\dfrac{${c}}{${c + d}}${g3}$.`
: `La colonne « ${ctx[2]} » contient $${N} - ${a + c} = ${b + d}$ personnes, dont $${a + b} - ${a} = ${b}$ dans la ligne « ${ctx[3]} ». Donc $${lab3} = \\dfrac{${b}}{${b + d}}${g3}$.`,
{ instruction: 'Saisir une fraction irréductible, par exemple 7/12.' });
}
const ask = this.randInt(0, 2);
let lab; let num; let den; let expl;
if (ask === 0) { lab = `P(${Ev1} \\cap ${Ev2})`; num = a; den = N; expl = `Il y a $${a}$ individus à la fois « ${ctx[3]} » et « ${ctx[1]} » sur $${N}$.`; }
else if (ask === 1) { lab = `P_{${Ev1}}(${Ev2})`; num = a; den = a + b; expl = `Parmi les $${a + b}$ individus « ${ctx[3]} », $${a}$ sont « ${ctx[1]} ».`; }
else { lab = `P_{${Ev2}}(${Ev1})`; num = a; den = a + c; expl = `Parmi les $${a + c}$ individus « ${ctx[1]} », $${a}$ sont « ${ctx[3]} ».`; }
return this.makeExact('2S2', tier, 'Tableau croisé et probabilité conditionnelle',
'Calculer une probabilité (conditionnelle) à partir d\'un tableau croisé d\'effectifs',
`On a interrogé des ${ctx[0]} :${this._xtab(['', ctx[1], ctx[2], 'Total'], rows)}On choisit une personne au hasard. On note $${Ev1}$ : « ${ctx[3]} » et $${Ev2}$ : « ${ctx[1]} ». Calculer $${lab}$.`,
this._xf(num, den),
ask === 0 ? 'Une intersection correspond à une case du tableau, rapportée à l\'effectif total.' : `$P_A(B) = \\dfrac{\\text{Card}(A \\cap B)}{\\text{Card}(A)}$ : on se restreint à la sous-population $${ask === 1 ? Ev1 : Ev2}$.`,
ask === 0 ? 'Repère la case à l\'intersection de la ligne et de la colonne.' : `Repère l'effectif total de la ${ask === 1 ? 'ligne' : 'colonne'} correspondant à l'événement qui conditionne.`,
`${expl} Donc $${lab} = \\dfrac{${num}}{${den}}${this.frac(num, den) === `\\frac{${num}}{${den}}` ? '' : ` = ${this.frac(num, den)}`}$.`,
{ instruction: 'Saisir une fraction irréductible, par exemple 7/12.' });
},
_x2S2arb() {
const pA = this.randInt(1, 9) / 10;
const pBA = this.randInt(1, 19) / 20;
const pBnA = this.randInt(1, 19) / 20;
const ask = this.randInt(0, 1);
if (pA === 0.5 || pBA === pBnA || (ask ? pBnA : pBA) === 0.5) return this._x2S2arb();
const res = ask === 0 ? pA * pBA : (1 - pA) * pBnA;
return this.makeExact('2S2', 3, 'Arbre pondéré : probabilité d\'un chemin',
'Multiplier les probabilités le long d\'un chemin d\'un arbre pondéré',
`On donne $P(A) = ${this.dec(pA)}$, $P_A(B) = ${this.dec(pBA)}$ et $P_{\\bar{A}}(B) = ${this.dec(pBnA)}$. Calculer $P(${ask === 0 ? 'A' : '\\bar{A}'} \\cap B)$.`,
this._xd(res, 6),
'La probabilité d\'un chemin est le produit des probabilités portées par ses branches.',
ask === 0 ? '$P(A \\cap B) = P(A) \\times P_A(B)$.' : `Commence par $P(\\bar{A}) = 1 - ${this.dec(pA)}$.`,
ask === 0 ? `$P(A \\cap B) = P(A) \\times P_A(B) = ${this.dec(pA)} \\times ${this.dec(pBA)} = ${this.dec(res, 6)}$.` : `$P(\\bar{A}) = 1 - ${this.dec(pA)} = ${this.dec(1 - pA)}$, puis $P(\\bar{A} \\cap B) = P(\\bar{A}) \\times P_{\\bar{A}}(B) = ${this.dec(1 - pA)} \\times ${this.dec(pBnA)} = ${this.dec(res, 6)}$.`,
{ instruction: 'Saisir un nombre décimal, par exemple 0,225.' });
},
_x2S2tp() {
const N = 10000;
const prev = this.randChoice([1, 2, 4, 5, 8, 10]);
const se = this.randChoice([80, 90, 95, 98]);
const sp = this.randChoice([90, 95, 98, 99]);
const M = (N * prev) / 100;
const VP = (M * se) / 100;
const FP = ((N - M) * (100 - sp)) / 100;
const FN = M - VP;
const VN = N - M - FP;
const ask = this.randInt(0, 2);
const negatif = ask === 2;
const num = ask === 0 ? VP : ask === 1 ? FP : FN;
const den = negatif ? FN + VN : VP + FP;
const reduite = this.frac(num, den);
const egalite = reduite === `\\frac{${num}}{${den}}` ? '' : ` = ${reduite}`;
const sol = negatif
? `Malades : $${M}$, dont $${FN}$ testés négatifs (faux négatifs). Non malades : $${N - M}$, dont $${VN}$ testés négatifs. Total des négatifs : $${den}$. Donc $P_{\\bar{T}}(M) = \\dfrac{${num}}{${den}}${egalite}$.`
: `Malades : $${M}$, dont $${VP}$ testés positifs. Non malades : $${N - M}$, dont $${FP}$ testés positifs (faux positifs). Total des positifs : $${den}$. Donc $P_{T}(${ask === 0 ? 'M' : '\\bar{M}'}) = \\dfrac{${num}}{${den}}${egalite}$${ask === 0 ? ` $\\approx ${this.dec(num / den, 3)}$ : à ne pas confondre avec la sensibilité $P_M(T) = ${this.dec(se / 100)}$` : ''}.`;
return this.makeExact('2S2', 4, negatif ? 'Test de dépistage : faux négatifs' : 'Test de dépistage : faux positifs',
'Distinguer $P_A(B)$ et $P_B(A)$ dans une situation de dépistage',
`Une maladie touche $${prev}\\,\\%$ d'une population. Un test est positif chez $${se}\\,\\%$ des malades (sensibilité) et négatif chez $${sp}\\,\\%$ des non-malades (spécificité). On note $M$ l'événement « la personne est malade » et $T$ l'événement « le test est positif ». Sur un échantillon de $10\\,000$ personnes représentatif, on choisit au hasard une personne dont le test est ${negatif ? 'négatif' : 'positif'}. Quelle est la probabilité qu'elle ${ask === 0 ? 'soit malade' : ask === 1 ? 'ne soit pas malade (faux positif)' : 'soit malade (faux négatif)'} ?`,
this._xf(num, den),
negatif
? 'Construis le tableau croisé des effectifs (malades / non malades, test positif / négatif), puis lis la colonne des tests négatifs.'
: 'Construis le tableau croisé des effectifs (malades / non malades, test positif / négatif), puis lis la colonne des tests positifs.',
negatif ? 'On cherche une probabilité sachant « test négatif » : on se restreint aux personnes testées négatives.' : 'On cherche une probabilité sachant « test positif » : on se restreint aux personnes testées positives.',
sol,
{ instruction: 'Saisir une fraction irréductible, par exemple 19/68.' });
},
_TS3_fact(n) { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; },
_TS3_A(n, k) { let r = 1; for (let i = 0; i < k; i++) r *= n - i; return r; },
_TS3_C(n, k) {
if (k < 0 || k > n) return 0;
let r = 1;
for (let i = 1; i <= k; i++) r = r * (n - k + i) / i;
return Math.round(r);
},
_TS3_n(v) { return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,'); },
_TS3_mcq(tier, title, skill, statement, val, wrongs, h1, h2, sol) {
const F = (x) => `$N = ${this._TS3_n(x)}$`;
const ws = [...new Set(wrongs.filter((w) => Number.isInteger(w) && w > 0 && w !== val))].map(F);
const q = this.makeMcq('TS3', tier, title, skill, statement, F(val), ws, h1, h2, sol);
if (q) q.exactInstruction = 'Saisir un nombre entier.';
return q;
},
gen_TS3(tier) {
const fa = (n) => this._TS3_fact(n);
const A = (n, k) => this._TS3_A(n, k);
const C = (n, k) => this._TS3_C(n, k);
const N = (v) => this._TS3_n(v);
const pw = (n, k) => n ** k;
const sg = (i, t) => (i > 1 ? t : { as: 'as', rois: 'roi', figures: 'figure', 'cœurs': 'cœur', piques: 'pique', 'boules rouges': 'boule rouge' }[t]);
if (tier === 1) {
const fam = this.randInt(0, 3);
if (fam === 0) {
const n = this.randInt(2, 10);
const k = this.randInt(2, 5);
if (n === k || (n === 2 && k === 4) || (n === 4 && k === 2)) return this.gen_TS3(1);
const ctx = this.randChoice([
`Avec un alphabet de ${n} lettres, on forme des mots de ${k} lettres (ayant un sens ou non), une même lettre pouvant être répétée.`,
`Un cadenas possède des molettes portant chacune ${n} symboles ; il comporte ${k} molettes, et un code est la liste des symboles affichés (répétitions possibles).`,
`Chaque question d'un QCM propose ${n} réponses dont on coche exactement une ; le QCM comporte ${k} questions et l'on s'intéresse aux grilles de réponses possibles.`
]);
return this._TS3_mcq(1, 'Listes avec répétition (k-uplets)', 'Dénombrer des $k$-uplets : $n^k$',
`${ctx} Déterminer le nombre $N$ de possibilités.`,
pw(n, k), [pw(k, n), A(n, k), C(n, k), n * k, pw(n, k - 1)],
'Chaque position se choisit indépendamment des autres, parmi les mêmes possibilités.',
`Il y a ${n} choix pour chacune des ${k} positions : principe multiplicatif.`,
`On dénombre des ${k}-uplets d'un ensemble à ${n} éléments : $N = ${n}^{${k}} = ${N(pw(n, k))}$.`);
}
if (fam === 1) {
const n = this.randInt(4, 9);
const ctx = this.randChoice([
`De combien de façons peut-on ranger ${n} livres distincts côte à côte sur une étagère ?`,
`${n} élèves passent un oral l'un après l'autre. Combien d'ordres de passage sont possibles ?`,
`${n} personnes s'assoient sur ${n} chaises alignées. Combien de placements sont possibles ?`,
`${n} coureurs franchissent la ligne d'arrivée l'un après l'autre, sans ex æquo. Combien d'ordres d'arrivée sont possibles ?`,
`${n} morceaux différents sont au programme d'un concert, chacun étant joué une seule fois. Combien d'ordres de passage sont possibles ?`,
`On accroche ${n} tableaux différents en ligne sur un mur. Combien de dispositions sont possibles ?`
]);
return this._TS3_mcq(1, 'Permutations', 'Dénombrer les permutations : $n!$',
`${ctx} On note $N$ ce nombre.`,
fa(n), [pw(n, n), fa(n - 1), n * (n - 1), fa(n + 1), pw(n, 2)],
'On ordonne tous les éléments : c\'est une permutation.',
`$N = ${n}! = ${Array.from({ length: n }, (_, i) => n - i).join(' \\times ')}$.`,
`Il y a ${n} choix pour la première place, ${n - 1} pour la deuxième, etc. : $N = ${n}! = ${N(fa(n))}$.`);
}
if (fam === 2) {
const n = this.randInt(6, 20);
const k = this.randInt(2, 4);
const ctx = this.randChoice([
`Une association de ${n} membres élit un bureau de ${k} personnes occupant des postes tous différents.`,
`Une course oppose ${n} concurrents ; on s'intéresse au classement des ${k} premiers (sans ex æquo).`,
`Parmi ${n} candidats, un jury attribue ${k} prix différents (premier prix, deuxième prix, etc.), chaque candidat recevant au plus un prix.`
]);
return this._TS3_mcq(1, 'Arrangements', 'Dénombrer des arrangements : $\\frac{n!}{(n-k)!}$',
`${ctx} Déterminer le nombre $N$ de résultats possibles.`,
A(n, k), [C(n, k), pw(n, k), n * k, A(n, k - 1), A(n, k + 1)],
'L\'ordre compte et il n\'y a pas de répétition : c\'est un arrangement.',
`$N = ${Array.from({ length: k }, (_, i) => n - i).join(' \\times ')}$.`,
`On choisit successivement ${k} personnes distinctes parmi ${n}, l'ordre comptant : $N = \\frac{${n}!}{${n - k}!} = ${Array.from({ length: k }, (_, i) => n - i).join(' \\times ')} = ${N(A(n, k))}$.`);
}
const n = this.randInt(8, 35);
const k = this.randInt(2, 4);
const ctx = this.randChoice([
`Une classe de ${n} élèves désigne ${k} représentants, sans distinction de rôle.`,
`Un restaurant propose ${n} desserts ; un menu dégustation en comporte ${k} différents (l'ordre de service n'importe pas).`,
`Dans un sac de ${n} jetons tous différents, on prend une poignée de ${k} jetons.`
]);
return this._TS3_mcq(1, 'Combinaisons', 'Dénombrer des combinaisons : $\\binom{n}{k}$',
`${ctx} Déterminer le nombre $N$ de choix possibles.`,
C(n, k), [A(n, k), pw(n, k), n * k, C(n, k - 1), C(n, k + 1)],
'L\'ordre ne compte pas et il n\'y a pas de répétition : c\'est une combinaison.',
`$N = \\binom{${n}}{${k}} = \\frac{${Array.from({ length: k }, (_, i) => n - i).join(' \\times ')}}{${k}!}$.`,
`On choisit une partie à ${k} éléments d'un ensemble à ${n} éléments : $N = \\binom{${n}}{${k}} = \\frac{${Array.from({ length: k }, (_, i) => n - i).join(' \\times ')}}{${Array.from({ length: k }, (_, i) => k - i).join(' \\times ')}} = ${N(C(n, k))}$.`);
}
if (tier === 2) {
const fam = this.randInt(0, 3);
if (fam === 0) {
const word = this.randChoice(['CUBE', 'AIRE', 'TETE', 'COCO', 'SENS', 'RARE', 'MATHS', 'CHIEN', 'PIANO', 'FLEUR', 'CARRE', 'POMME', 'LYCEE', 'ANANAS', 'ERREUR', 'RADAR', 'KAYAK', 'TENTE', 'CACAO', 'ELEVE', 'NONNE', 'NOMBRE', 'JARDIN', 'VOLUME', 'TOMATE', 'CERISE', 'SOLEIL', 'TENNIS', 'BANANE', 'CALCUL', 'CERCLE', 'SUCCES', 'FENETRE', 'ELEMENT', 'ASSASSIN', 'TARTARE', 'COCOTTE', 'COLLEGE', 'MEMOIRE', 'NAVETTE', 'ALGEBRE', 'VECTEUR', 'TABLEAU', 'DIVISION', 'THEOREME', 'PAPILLON', 'PARABOLE', 'FRACTION']);
const cnt = {};
for (const ch of word) cnt[ch] = (cnt[ch] || 0) + 1;
const reps = Object.entries(cnt).filter(([, m]) => m > 1);
const den = reps.reduce((p, [, m]) => p * fa(m), 1);
const val = fa(word.length) / den;
const denTex = reps.map(([, m]) => `${m}!`).join(' \\times ');
const sol = reps.length
? `Le mot a ${word.length} lettres ; ${reps.map(([c, m]) => `la lettre ${c} apparaît ${m} fois`).join(', ')}. Permuter des lettres identiques ne change pas le mot, d'où $N = \\frac{${word.length}!}{${denTex}} = \\frac{${N(fa(word.length))}}{${den}} = ${N(val)}$.`
: `Les ${word.length} lettres sont distinctes : $N = ${word.length}! = ${N(val)}$.`;
return this._TS3_mcq(2, 'Anagrammes', 'Dénombrer les permutations d\'un mot',
`Déterminer le nombre $N$ d'anagrammes (ayant un sens ou non, le mot lui-même compris) du mot « ${word} ».`,
val, [fa(word.length), pw(word.length, word.length), fa(word.length - 1), val * 2, fa(Object.keys(cnt).length)],
'Commence par compter les permutations des lettres comme si elles étaient toutes distinctes.',
'Divise ensuite par le nombre de façons de permuter entre elles les lettres répétées.',
sol);
}
if (fam === 1) {
const n = this.randInt(5, 12);
const k = this.randInt(2, 4);
const mode = this.randInt(0, 2);
const val = mode === 0 ? pw(n, k) : mode === 1 ? A(n, k) : C(n, k);
const how = ['successivement et avec remise', 'successivement et sans remise', 'simultanément'][mode];
const what = mode === 2 ? 'tirages (ensembles de boules) possibles' : 'tirages (listes ordonnées de numéros) possibles';
const sol = mode === 0 ? `Avec remise, chaque tirage offre ${n} possibilités : $N = ${n}^{${k}} = ${N(val)}$ ($${k}$-uplets).`
: mode === 1 ? `Sans remise et dans l'ordre : arrangements, $N = ${Array.from({ length: k }, (_, i) => n - i).join(' \\times ')} = ${N(val)}$.`
: `Simultanément, l'ordre ne compte pas : $N = \\binom{${n}}{${k}} = ${N(val)}$.`;
return this._TS3_mcq(2, 'Tirages dans une urne', 'Choisir le bon modèle de dénombrement',
`Une urne contient ${n} boules numérotées de 1 à ${n}. On tire ${how} ${k} boules. Déterminer le nombre $N$ de ${what}.`,
val, [pw(n, k), A(n, k), C(n, k), pw(k, n), n * k],
'Demande-toi si l\'ordre compte et si les répétitions sont possibles.',
'Avec remise : $n^k$ ; sans remise et ordonné : $\\frac{n!}{(n-k)!}$ ; simultané : $\\binom{n}{k}$.',
sol);
}
if (fam === 2) {
const n = this.randInt(5, 14);
const k = this.randInt(1, n - 2);
const a = C(n, k); const b = C(n, k + 1);
return this._TS3_mcq(2, 'Relation de Pascal', 'Utiliser $\\binom{n}{k} + \\binom{n}{k+1} = \\binom{n+1}{k+1}$',
`On donne $\\binom{${n}}{${k}} = ${N(a)}$ et $\\binom{${n}}{${k + 1}} = ${N(b)}$. Déterminer $N = \\binom{${n + 1}}{${k + 1}}$.`,
a + b, [a * b, Math.abs(b - a), C(n + 1, k), 2 * b, a + b + 1],
'Pense au triangle de Pascal : chaque coefficient est la somme des deux coefficients situés au-dessus.',
`$\\binom{${n + 1}}{${k + 1}} = \\binom{${n}}{${k}} + \\binom{${n}}{${k + 1}}$.`,
`Par la relation de Pascal, $N = ${N(a)} + ${N(b)} = ${N(a + b)}$.`);
}
const n = this.randInt(3, 12);
const mode = this.randInt(0, 2);
const k = this.randInt(2, n - 1);
const val = mode === 0 ? pw(2, n) : mode === 1 ? pw(2, n) - 1 : C(n, k);
const what = mode === 0 ? 'parties de $E$ (y compris l\'ensemble vide et $E$ lui-même)' : mode === 1 ? 'parties non vides de $E$' : `parties de $E$ à ${k} éléments`;
return this._TS3_mcq(2, 'Parties d\'un ensemble', 'Dénombrer les parties d\'un ensemble fini',
`Un ensemble $E$ possède ${n} éléments. Déterminer le nombre $N$ de ${what}.`,
val, [pw(2, n), pw(2, n) - 1, ...(mode === 2 ? [A(n, k), n * k] : [pw(2, n - 1)]), pw(n, 2), 2 * n, fa(n)],
'Pour former une partie, chaque élément est soit pris, soit laissé.',
mode === 2 ? 'Une partie à $k$ éléments est une combinaison.' : `Il y a $2^{${n}}$ parties au total.`,
mode === 0 ? `Chaque élément est pris ou non : $N = 2^{${n}} = ${N(val)}$.` : mode === 1 ? `Il y a $2^{${n}} = ${N(val + 1)}$ parties, dont une seule est vide : $N = ${N(val)}$.` : `$N = \\binom{${n}}{${k}} = ${N(val)}$.`);
}
if (tier === 3) {
const fam = this.randInt(0, 3);
if (fam === 0) {
const k = this.randInt(3, 5);
const f = this.randInt(k, 12); const g = this.randInt(k + 1, 12);
const mode = this.randInt(0, 2);
let val; let what; let sol;
if (mode === 0) {
const i = this.randInt(1, Math.min(k - 1, f));
val = C(f, i) * C(g, k - i);
what = `exactement ${i} fille${i > 1 ? 's' : ''}`;
sol = `On choisit les ${i} fille${i > 1 ? 's' : ''} parmi ${f} puis les ${k - i} garçon${k - i > 1 ? 's' : ''} parmi ${g} : $N = \\binom{${f}}{${i}} \\times \\binom{${g}}{${k - i}} = ${C(f, i)} \\times ${C(g, k - i)} = ${N(val)}$.`;
} else if (mode === 1) {
val = C(f + g, k) - C(g, k);
what = 'au moins une fille';
sol = `On passe par le contraire « aucune fille » : $N = \\binom{${f + g}}{${k}} - \\binom{${g}}{${k}} = ${N(C(f + g, k))} - ${N(C(g, k))} = ${N(val)}$.`;
} else {
val = C(g, k) + f * C(g, k - 1);
what = 'au plus une fille';
sol = `Aucune fille : $\\binom{${g}}{${k}} = ${N(C(g, k))}$ ; exactement une fille : $${f} \\times \\binom{${g}}{${k - 1}} = ${N(f * C(g, k - 1))}$. Cas disjoints : $N = ${N(val)}$.`;
}
return this._TS3_mcq(3, 'Délégation avec contrainte', 'Combiner principe multiplicatif, additif et complémentaire',
`Un groupe est formé de ${f} filles et ${g} garçons. On choisit une délégation de ${k} personnes (sans rôle particulier). Déterminer le nombre $N$ de délégations comprenant ${what}.`,
val, [C(f + g, k), C(f + g, k) - C(g, k), C(g, k) + f * C(g, k - 1), C(f, 1) * C(g, k - 1), A(f + g, k), C(f, 2) * C(g, k - 2) || 0],
'Découpe le problème : choix des filles, puis choix des garçons.',
mode === 1 ? 'Le contraire de « au moins une fille » est « aucune fille ».' : 'Utilise le principe multiplicatif pour chaque cas, puis additionne les cas disjoints.',
sol);
}
if (fam === 1) {
const deck = this.randChoice([[32, 4, 'as'], [52, 4, 'rois'], [32, 8, 'cœurs'], [52, 13, 'piques'], [32, 12, 'figures'], [52, 12, 'figures']]);
const [D, a, type] = deck;
const k = this.randInt(3, 5);
const i = this.randInt(1, Math.min(3, k - 1));
const val = C(a, i) * C(D - a, k - i);
return this._TS3_mcq(3, 'Mains de cartes', 'Dénombrer des mains avec une condition',
`Un jeu de ${D} cartes contient ${a} ${type}. On tire simultanément ${k} cartes. Déterminer le nombre $N$ de mains contenant exactement ${i} ${sg(i, type)}.`,
val, [C(D, k), C(a, i), C(a, i) + C(D - a, k - i), C(a, i) * C(D, k - i), A(a, i) * A(D - a, k - i), C(a, i) * C(D - a, k)],
'Une main est une partie de l\'ensemble des cartes : l\'ordre ne compte pas.',
`Choisis ${i} ${sg(i, type)} parmi ${a}, puis ${k - i > 1 ? `les ${k - i} autres cartes` : 'la dernière carte'} parmi les ${D - a} restantes.`,
`$N = \\binom{${a}}{${i}} \\times \\binom{${D - a}}{${k - i}} = ${N(C(a, i))} \\times ${N(C(D - a, k - i))} = ${N(val)}$.`);
}
if (fam === 2) {
const l = this.randInt(1, 3), c = this.randInt(1, 4), dl = l > 1 && Math.random() < 0.5, dc = c > 1 && Math.random() < 0.5;
const [u, u2] = dl ? [A(26, l), pw(26, l)] : [pw(26, l), A(26, l)], [w, w2] = dc ? [A(10, c), pw(10, c)] : [pw(10, c), A(10, c)], val = u * w;
const tex = (b, n, d) => (n < 2 ? String(b) : d ? Array.from({ length: n }, (_, i) => b - i).join(' \\times ') : `${b}^{${n}}`);
const regle = dl && dc ? 'Les lettres sont deux à deux distinctes, les chiffres aussi. ' : dl ? `Les lettres sont deux à deux distinctes${c > 1 ? ', les chiffres peuvent se répéter' : ''}. ` : dc ? `Les chiffres sont deux à deux distincts${l > 1 ? ', les lettres peuvent se répéter' : ''}. ` : l + c > 2 ? 'Les répétitions sont autorisées. ' : '';
const [sujet, quoi] = this.randChoice([['Un identifiant', 'd\'identifiants'], ['Un code d\'accès', 'de codes'], ['Un mot de passe', 'de mots de passe']]);
return this._TS3_mcq(3, 'Codes mixtes', 'Appliquer le principe multiplicatif à des codes',
`${sujet} est formé de ${l} lettre${l > 1 ? 's' : ''} (choisie${l > 1 ? 's' : ''} dans l'alphabet de 26 lettres) suivie${l > 1 ? 's' : ''} de ${c} chiffre${c > 1 ? 's' : ''} (de 0 à 9). ${regle}Déterminer le nombre $N$ ${quoi} possibles.`,
val, [u2 * w, u * w2, u2 * w2, u + w, u * (dc ? A(9, c) : pw(9, c)), C(26, l) * w, pw(36, l + c)],
'Les choix des lettres et des chiffres sont successifs : on multiplie.',
dl || dc ? `Quand ${dl && dc ? 'les lettres ou les chiffres' : dl ? 'les lettres' : 'les chiffres'} sont distincts, il reste une possibilité de moins à chaque choix.`.replace(/(les lettres) sont distincts/, '$1 sont distinctes') : 'Chaque position offre 26 (lettre) ou 10 (chiffre) possibilités.',
`$N = ${tex(26, l, dl)} \\times ${tex(10, c, dc)} = ${N(val)}$.`);
}
const ev = this.randInt(0, 6), k = this.randInt(ev > 3 ? 3 : 2, ev > 1 ? 5 : 6), c = this.randInt(1, 9), t = 9 * pw(10, k - 1), e = (b, n) => (n > 1 ? `${b}^{${n}}` : String(b));
const [cond, val, faux, h2, calc] = [
['(sans autre contrainte)', t, [9 * A(9, k - 1), A(10, k), pw(10, k), pw(9, k)], 'Le premier chiffre : 9 choix ; chacun des autres : 10 choix.', `9 \\times ${e(10, k - 1)}`],
['dont les chiffres sont deux à deux distincts', 9 * A(9, k - 1), [t, pw(10, k), A(9, k), pw(9, k), A(10, k)], 'Le premier chiffre : 9 choix ; ensuite il reste 9, puis 8, … chiffres disponibles.', `9 \\times ${Array.from({ length: k - 1 }, (_, i) => 9 - i).join(' \\times ')}`],
[`qui ne contiennent pas le chiffre ${c}`, 8 * pw(9, k - 1), [pw(9, k), t, t - pw(9, k - 1), pw(8, k)], `Deux chiffres sont interdits à la première place, et un seul ensuite.`, `8 \\times ${e(9, k - 1)}`],
[`qui contiennent au moins une fois le chiffre ${c}`, t - 8 * pw(9, k - 1), [8 * pw(9, k - 1), pw(10, k) - pw(9, k), k * pw(10, k - 1), t], `Compte plutôt les entiers à ${k} chiffres qui ne contiennent jamais le chiffre ${c}.`, `9 \\times ${e(10, k - 1)} - 8 \\times ${e(9, k - 1)} = ${N(t)} - ${N(8 * pw(9, k - 1))}`],
['dont tous les chiffres sont pairs', 4 * pw(5, k - 1), [pw(5, k), t / 2, pw(4, k), 5 * pw(10, k - 1)], 'Parmi les chiffres pairs, 0, 2, 4, 6 et 8, lesquels peuvent être en première place ?', `4 \\times ${e(5, k - 1)}`],
['qui sont pairs', t / 2, [4 * pw(5, k - 1), 5 * pw(10, k - 1), t, 5 * pw(9, k - 1)], 'La parité ne dépend que du dernier chiffre. Combien de choix à la première place, à la dernière, et entre les deux ?', `9 \\times ${e(10, k - 2)} \\times 5`],
['qui sont des multiples de 5', t / 5, [t / 10, 2 * pw(10, k - 1), t, t / 2], 'Un multiple de 5 se termine par 0 ou par 5. Combien de choix à la première place, à la dernière, et entre les deux ?', `9 \\times ${e(10, k - 2)} \\times 2`]
][ev];
return this._TS3_mcq(3, 'Nombres entiers et chiffres', 'Dénombrer avec une contrainte sur la première position',
`On considère les entiers naturels qui s'écrivent avec exactement ${k} chiffres (le premier chiffre n'est donc pas 0). Déterminer le nombre $N$ de ces entiers ${cond}.`,
val, faux,
'Traite d\'abord le premier chiffre, qui ne peut pas être 0.',
h2,
`$N = ${calc} = ${N(val)}$.`);
}
const fam = this.randInt(0, 4);
if (fam === 0) {
const deck = this.randChoice([[32, 4, 'as'], [52, 4, 'rois'], [32, 8, 'cœurs'], [52, 13, 'piques'], [10, 4, 'boules rouges'], [12, 5, 'boules rouges']]);
const [D, a, type] = deck;
const k = this.randInt(2, 4);
const i = this.randInt(1, Math.min(2, k));
const fav = C(a, i) * C(D - a, k - i); const tot = C(D, k);
const Fr = (x, y) => `$${this.frac(x, y)}$`;
return this.makeMcq('TS3', 4, 'Probabilité par dénombrement', 'Calculer une probabilité dans une situation d\'équiprobabilité',
`Un ${D <= 12 ? 'sac' : 'jeu'} de ${D} ${D <= 12 ? 'boules' : 'cartes'} contient ${a} ${type}. On tire simultanément et au hasard ${k} ${D <= 12 ? 'boules' : 'cartes'}. Quelle est la probabilité d'obtenir exactement ${i} ${sg(i, type)} ?`,
Fr(fav, tot),
[[C(a, i), tot], [a, D], [fav, A(D, k)], [C(D - a, k), tot], [tot - fav, tot], [i, k]].filter(([x, y]) => x > 0 && x < y).map(([x, y]) => Fr(x, y)),
'Équiprobabilité : $P = \\frac{\\text{nombre de cas favorables}}{\\text{nombre de cas possibles}}$.',
`Cas possibles : $\\binom{${D}}{${k}} = ${N(tot)}$.`,
`Cas possibles : $\\binom{${D}}{${k}} = ${N(tot)}$. Cas favorables : $\\binom{${a}}{${i}} \\times \\binom{${D - a}}{${k - i}} = ${N(fav)}$. Donc $P = \\frac{${N(fav)}}{${N(tot)}}${this.gcd(fav, tot) > 1 ? ' = ' + this.frac(fav, tot) : ''}$.`);
}
if (fam === 1) {
const a = this.randInt(2, 7); const b = this.randInt(2, 7);
return this._TS3_mcq(4, 'Chemins dans un quadrillage', 'Modéliser un chemin par une combinaison',
`Dans un repère, on va du point $O(0 ; 0)$ au point $B(${a} ; ${b})$ en se déplaçant uniquement d'une unité vers la droite ou d'une unité vers le haut. Déterminer le nombre $N$ de chemins possibles.`,
C(a + b, a), [pw(2, a + b), a * b, A(a + b, a), fa(a + b), C(a + b, a) * 2],
`Un chemin compte ${a + b} pas au total, dont ${a} vers la droite.`,
`Un chemin est déterminé par le choix des positions des ${a} pas vers la droite parmi les ${a + b} pas.`,
`$N = \\binom{${a + b}}{${a}} = ${N(C(a + b, a))}$.`);
}
if (fam === 2) {
const n = this.randInt(5, 30);
const diag = Math.random() < 0.5;
const val = diag ? n * (n - 3) / 2 : C(n, 2);
return this._TS3_mcq(4, diag ? 'Diagonales d\'un polygone' : 'Poignées de main', 'Modéliser par des paires (combinaisons de 2 éléments)',
diag ? `Un polygone convexe possède ${n} sommets. Déterminer le nombre $N$ de ses diagonales.`
: `Lors d'une réunion de ${n} personnes, chacune serre une fois la main de chacune des autres. Déterminer le nombre $N$ de poignées de main échangées.`,
val, [C(n, 2), n * (n - 3) / 2, n * (n - 1), n * n, C(n, 2) + n],
diag ? 'Un segment joignant deux sommets correspond à une paire de sommets, sans ordre.' : 'Une poignée de main correspond à une paire de personnes, sans ordre.',
diag ? `Parmi les $\\binom{${n}}{2}$ segments joignant deux sommets, ${n} sont des côtés.` : `Il s'agit de $\\binom{${n}}{2}$.`,
diag ? `$N = \\binom{${n}}{2} - ${n} = ${C(n, 2)} - ${n} = ${val}$.` : `$N = \\binom{${n}}{2} = \\frac{${n} \\times ${n - 1}}{2} = ${val}$.`);
}
if (fam === 3) {
const obj = this.randInt(0, 2), n = this.randChoice([[4, 6, 6, 8, 10, 12], [5, 6, 8, 10, 12], [5, 7, 8, 9, 10]][obj]);
const k = this.randInt(2, n < 6 ? 3 : 4), contr = Math.random() < 0.5;
const dis = A(n, k); const tot = pw(n, k), fav = contr ? tot - dis : dis, P = Array.from({ length: k }, (_, i) => n - i).join(' \\times ');
const Fr = (x, y) => `$${this.frac(x, y)}$`;
return this.makeMcq('TS3', 4, 'Probabilité et listes', 'Comparer arrangements et $k$-uplets',
`${[`On lance ${k} fois un dé équilibré à ${n} faces numérotées de 1 à ${n}`, `On fait tourner ${k} fois une roue partagée en ${n} secteurs égaux, numérotés de 1 à ${n},`, `On tire ${k} fois une boule, en la remettant à chaque fois, dans une urne de ${n} boules numérotées de 1 à ${n}`][obj]} et on note la liste des résultats. Quelle est la probabilité ${!contr ? k === 2 ? 'que les deux résultats soient distincts' : `que les ${k} résultats soient deux à deux distincts` : k === 2 ? 'que les deux résultats soient identiques' : `qu'au moins deux des ${k} résultats soient identiques`} ?`,
Fr(fav, tot),
[Fr(C(n, k), tot), Fr(tot - fav, tot), ...(contr && k > 2 ? [Fr(n, tot)] : []), Fr(fav, tot * 2), Fr(1, fa(k)), Fr(n - k, n)],
`Il y a $${n}^{${k}}$ listes équiprobables.`,
contr ? `L'événement contraire est « les résultats sont deux à deux distincts ». Il correspond à $${P}$ listes.` : `Les listes sans répétition sont des arrangements : $${P}$.`,
contr ? `Le contraire est « les résultats sont deux à deux distincts », de probabilité $\\frac{${P}}{${n}^{${k}}}$.\n\nDonc $P = 1 - \\frac{${P}}{${n}^{${k}}} = \\frac{${tot} - ${dis}}{${tot}} = \\frac{${fav}}{${tot}}${this.gcd(fav, tot) > 1 ? ` = ${this.frac(fav, tot)}` : ''}$.`
: `$P = \\frac{${P}}{${n}^{${k}}} = \\frac{${fav}}{${tot}}${this.gcd(fav, tot) > 1 ? ` = ${this.frac(fav, tot)}` : ''}$.`);
}
const forme = this.randInt(0, 5), n = this.randInt(4, forme < 2 ? 14 : 10);
const val = pw(2, n) - 1 - n;
if (forme === 1) {
return this._TS3_mcq(4, 'Parties d\'au moins deux éléments', 'Utiliser $\\sum \\binom{n}{k} = 2^n$',
`Un ensemble $E$ possède exactement $${N(val)}$ parties comportant au moins deux éléments. Déterminer le nombre $N$ d'éléments de $E$.`,
n, [n + 1, n - 1, n + 2, n - 2],
'Si $E$ a $n$ éléments, exprime en fonction de $n$ le nombre de parties qui ont au moins deux éléments.',
`Il y a $2^n - 1 - n$ parties d'au moins deux éléments. Cherche une puissance de $2$ un peu plus grande que $${N(val)}$.`,
`Un ensemble à $n$ éléments a $2^n$ parties, dont $1$ à 0 élément et $n$ à 1 élément. Il en reste $2^n - 1 - n$ : ce nombre augmente avec $n$.\n\nOr $2^{${n}} - 1 - ${n} = ${N(pw(2, n))} - ${n + 1} = ${N(val)}$, donc $N = ${n}$.`);
}
return this._TS3_mcq(4, 'Parties d\'au moins deux éléments', 'Utiliser $\\sum \\binom{n}{k} = 2^n$',
['', '', `Un glacier propose ${n} parfums de sorbet. Une coupe « découverte » mélange au moins deux parfums, tous différents. Déterminer le nombre $N$ de coupes possibles, sans tenir compte de l'ordre des parfums.`,
`Un club compte ${n} bénévoles. Pour tenir le stand, il faut former une équipe d'au moins deux personnes. Déterminer le nombre $N$ d'équipes possibles.`,
`Une table de mixage possède ${n} pistes, que l'on active ou non. Déterminer le nombre $N$ de réglages où au moins deux pistes sont actives.`,
`Un atelier dispose de ${n} pigments. Une teinte est définie par les pigments mélangés, à parts égales, et il en faut au moins deux. Déterminer le nombre $N$ de mélanges possibles.`][forme] || `Un ensemble $E$ possède ${n} éléments. Déterminer le nombre $N$ de parties de $E$ comportant au moins deux éléments.`,
val, [pw(2, n), pw(2, n) - 1, pw(2, n) - n, C(n, 2), pw(2, n) - 2],
`${forme ? 'Un choix, sans ordre, est une partie d\'un ensemble. ' : ''}Compte toutes les parties, puis retire celles qui ont 0 ou 1 élément.`,
`Il y a $2^{${n}}$ parties, dont $\\binom{${n}}{0} = 1$ à 0 élément et $\\binom{${n}}{1} = ${n}$ à 1 élément.`,
`$N = 2^{${n}} - 1 - ${n} = ${N(pw(2, n))} - ${n + 1} = ${N(val)}$.`);
},
_1re_p(c) {
return this.dec(c / 100);
},
_x1S1bern(tier) {
const n = tier >= 4 ? this.randInt(3, 4) : this.randInt(2, 3);
const p = this.randChoice([0.1, 0.2, 0.3, 0.4, 0.6, 0.7, 0.8, 0.9]);
const ask = this.randInt(0, 2);
const C = (m, k) => { let r = 1; for (let i = 0; i < k; i++) r = r * (m - i) / (i + 1); return r; };
let k; let res; let lab; let sol;
if (ask === 0) { k = n; res = p ** n; lab = `obtenir ${n} succès`; sol = `Un seul chemin de l'arbre : $P = ${this.dec(p)}^{${n}} = ${this.dec(res, 6)}$.`; }
else if (ask === 1) { k = 0; res = 1 - (1 - p) ** n; lab = 'obtenir au moins un succès'; sol = `L'événement contraire est « aucun succès », de probabilité $${this.dec(1 - p)}^{${n}} = ${this.dec((1 - p) ** n, 6)}$. Donc $P = 1 - ${this.dec((1 - p) ** n, 6)} = ${this.dec(res, 6)}$.`; }
else { k = this.randInt(1, n - 1); res = C(n, k) * p ** k * (1 - p) ** (n - k); lab = `obtenir exactement ${k} succès`; sol = `Dans l'arbre, $${C(n, k)}$ chemins comportent exactement ${k} succès ; chacun a pour probabilité $${this.dec(p)}^{${k}} \\times ${this.dec(1 - p)}^{${n - k}}$. Donc $P = ${C(n, k)} \\times ${this.dec(p ** k, 6)} \\times ${this.dec((1 - p) ** (n - k), 6)} = ${this.dec(res, 6)}$.`; }
return this.makeExact('1S1', tier, 'Répétition d\'épreuves de Bernoulli',
'Représenter par un arbre la répétition d\'épreuves de Bernoulli indépendantes',
`On répète $${n}$ fois, de façon indépendante, une épreuve de Bernoulli dont la probabilité de succès est $${this.dec(p)}$. Calculer la probabilité d'${lab}.`,
this._xd(res, 6),
`Construis l'arbre à $${n}$ niveaux : chaque branche « succès » porte $${this.dec(p)}$, chaque branche « échec » porte $${this.dec(1 - p)}$.`,
ask === 1 ? 'Passe par l\'événement contraire.' : 'Multiplie les probabilités le long d\'un chemin, puis additionne les chemins favorables.',
sol,
{ instruction: 'Saisir la valeur exacte (nombre décimal), par exemple 0,384.' });
},
gen_1S1(tier) {
const xq = this._lyX('1S1', tier, [2, 1, 2, 2][tier - 1]);
if (xq) return xq;
const p = (c) => this._1re_p(c);
if (tier === 1) {
const pa = this.randInt(2, 8) * 10;
const pab = this.randInt(1, 9) * 10;
if (pa === 50 || pab === 50) return this.gen_1S1(1);
const inter = pa * pab / 100;
const inv = this.randInt(0, 1) === 1;
const P = (x) => this.dec(x / 100);
if (!inv) {
return this.makeMcq('1S1', 1, 'Calcul d\'une probabilité conditionnelle',
"Appliquer $P_A(B) = \\frac{P(A \\cap B)}{P(A)}$",
`On donne $P(A) = ${P(pa)}$ et $P(A \\cap B) = ${P(inter)}$. Calculer $P_A(B)$.`,
`$P_A(B) = ${P(pab)}$`,
[`$P_A(B) = ${P(pa * inter / 100)}$`, `$P_A(B) = ${P(100 - pab)}$`, `$P_A(B) = ${P(pa - inter)}$`, `$P_A(B) = ${P(pa + inter > 100 ? 100 - inter : pa + inter)}$`],
"$P_A(B) = \\frac{P(A \\cap B)}{P(A)}$.",
`Divise $${P(inter)}$ par $${P(pa)}$.`,
`$P_A(B) = \\frac{${P(inter)}}{${P(pa)}} = ${P(pab)}$.`
);
}
return this.makeMcq('1S1', 1, 'Probabilité d\'une intersection',
"Appliquer $P(A \\cap B) = P(A) \\times P_A(B)$",
`On donne $P(A) = ${P(pa)}$ et $P_A(B) = ${P(pab)}$. Calculer $P(A \\cap B)$.`,
`$P(A \\cap B) = ${P(inter)}$`,
[`$P(A \\cap B) = ${P(pa + pab > 100 ? Math.abs(pa - pab) : pa + pab)}$`, `$P(A \\cap B) = ${P(Math.round(pab * 100 / pa) > 100 ? 100 - inter / 2 : Math.round(pab * 100 / pa))}$`, `$P(A \\cap B) = ${P(pab)}$`, `$P(A \\cap B) = ${P((100 - pa) * pab / 100)}$`],
"$P(A \\cap B) = P(A) \\times P_A(B)$.",
`Multiplie $${P(pa)}$ par $${P(pab)}$.`,
`$P(A \\cap B) = ${P(pa)} \\times ${P(pab)} = ${P(inter)}$.`
);
}
if (tier === 2) {
const pa = this.randInt(1, 9) * 10;
const b1 = this.randInt(1, 19) * 5;
const b2 = this.randInt(1, 19) * 5;
const pb = (pa * b1 + (100 - pa) * b2) / 100;
if (pa === 50 || b1 === b2 || pb === 50) return this.gen_1S1(2);
const P = (x) => this.dec(x / 100);
return this.makeMcq('1S1', 2, 'Formule des probabilités totales',
"Appliquer $P(B) = P(A) P_A(B) + P(\\overline{A}) P_{\\overline{A}}(B)$",
`On donne $P(A) = ${P(pa)}$, $P_A(B) = ${P(b1)}$ et $P_{\\overline{A}}(B) = ${P(b2)}$. Calculer $P(B)$.`,
`$P(B) = ${P(pb)}$`,
[`$P(B) = ${P((b1 + b2) / 2)}$`, `$P(B) = ${P(pa * b1 / 100)}$`, `$P(B) = ${P((pa * b1 + pa * b2) / 100)}$`, `$P(B) = ${P((pa * b2 + (100 - pa) * b1) / 100)}$`, `$P(B) = ${P(b1 * b2 / 100)}$`],
"$A$ et $\\overline{A}$ forment une partition de l'univers : utilise un arbre pondéré.",
"Calcule $P(\\overline{A}) = 1 - P(A)$, puis additionne les produits des probabilités le long des deux chemins menant à $B$.",
`$P(B) = ${P(pa)} \\times ${P(b1)} + ${P(100 - pa)} \\times ${P(b2)} = ${P(pa * b1 / 100)} + ${P((100 - pa) * b2 / 100)} = ${P(pb)}$.`
);
}
if (tier === 3) {
const P = (x) => this.dec(x / 100);
if (this.randInt(0, 1) === 0) {
const pa = this.randInt(1, 9) * 10;
const pb = this.randInt(1, 9) * 10;
const indep = this.randInt(0, 1) === 1;
let inter = pa * pb / 100;
if (!indep) {
const lo = Math.max(1, pa + pb - 100); const hi = Math.min(pa, pb);
inter = this.randChoice([-10, -5, 5, 10].map((s) => inter + s).filter((v) => v >= lo && v <= hi));
}
const yes = `Oui, car $P(A) \\times P(B) = ${P(pa * pb / 100)} = P(A \\cap B)$`;
const no = `Non, car $P(A) \\times P(B) = ${P(pa * pb / 100)} \\neq P(A \\cap B)$`;
return this.makeMcq('1S1', 3, 'Indépendance de deux événements',
"Comparer $P(A \\cap B)$ et $P(A) \\times P(B)$",
`On donne $P(A) = ${P(pa)}$, $P(B) = ${P(pb)}$ et $P(A \\cap B) = ${P(inter)}$. Les événements $A$ et $B$ sont-ils indépendants ?`,
indep ? yes : no,
[indep ? no : yes, 'Non, car $P(A \\cap B) \\neq 0$', 'Oui, car $P(A \\cap B) \\neq 0$', 'On ne peut pas conclure sans $P(A \\cup B)$'],
"$A$ et $B$ sont indépendants si et seulement si $P(A \\cap B) = P(A) \\times P(B)$.",
`Calcule $${P(pa)} \\times ${P(pb)}$.`,
`$P(A) \\times P(B) = ${P(pa)} \\times ${P(pb)} = ${P(pa * pb / 100)}$ ${indep ? '$=$' : '$\\neq$'} $P(A \\cap B) = ${P(inter)}$ : les événements ${indep ? 'sont' : 'ne sont pas'} indépendants.`
);
}
const pa = this.randInt(1, 9) * 10;
const pb = this.randInt(1, 9) * 10;
if (pa + pb === 100) return this.gen_1S1(3);
const u = pa + pb - pa * pb / 100;
return this.makeMcq('1S1', 3, 'Réunion de deux événements indépendants',
"Utiliser $P(A \\cup B) = P(A) + P(B) - P(A)P(B)$ si $A$ et $B$ sont indépendants",
`$A$ et $B$ sont deux événements indépendants avec $P(A) = ${P(pa)}$ et $P(B) = ${P(pb)}$. Calculer $P(A \\cup B)$.`,
`$P(A \\cup B) = ${P(u)}$`,
[`$P(A \\cup B) = ${P(pa * pb / 100)}$`, `$P(A \\cup B) = ${P(pa + pb > 100 ? pa + pb - 100 : pa + pb)}$`, `$P(A \\cup B) = ${P(100 - pa * pb / 100)}$`, `$P(A \\cup B) = ${P(u - pa * pb / 100 > 0 ? u - pa * pb / 100 : u / 2)}$`],
"$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.",
"Par indépendance, $P(A \\cap B) = P(A) \\times P(B)$.",
`$P(A \\cap B) = ${P(pa)} \\times ${P(pb)} = ${P(pa * pb / 100)}$, donc $P(A \\cup B) = ${P(pa)} + ${P(pb)} - ${P(pa * pb / 100)} = ${P(u)}$.`
);
}
if (this.randInt(0, 1) === 0) {
const pa = this.randInt(1, 9) * 10;
const b1 = this.randInt(1, 19) * 5;
const b2 = this.randInt(1, 19) * 5;
const num = pa * b1;
const den = pa * b1 + (100 - pa) * b2;
const v = num / den;
if (pa === 50 || b1 === b2 || 2 * num === den || [pa, b1].includes(Math.round(100 * v))) return this.gen_1S1(4);
const exact = this.isDecimal(v, 2);
const sym = exact ? '=' : '\\approx';
const P = (x) => this.dec(x / 100);
const r2 = (x) => this.dec(Math.round(x * 100) / 100);
return this.makeMcq('1S1', 4, 'Inversion du conditionnement (Bayes)',
"Calculer $P_B(A) = \\frac{P(A \\cap B)}{P(B)}$",
`On donne $P(A) = ${P(pa)}$, $P_A(B) = ${P(b1)}$ et $P_{\\overline{A}}(B) = ${P(b2)}$. Calculer $P_B(A)$ (arrondie au centième).`,
`$P_B(A) ${sym} ${r2(v)}$`,
[`$P_B(A) ${sym} ${r2(b1 / 100)}$`, `$P_B(A) ${sym} ${r2(num / 10000)}$`, `$P_B(A) ${sym} ${r2(1 - v)}$`, `$P_B(A) ${sym} ${r2(den / 10000)}$`, `$P_B(A) ${sym} ${r2(Math.min(0.99, v + 0.1))}$`],
"Calcule d'abord $P(A \\cap B)$ puis $P(B)$ par la formule des probabilités totales.",
"$P(A \\cap B) = P(A) \\times P_A(B)$ et $P(B) = P(A \\cap B) + P(\\overline{A}) \\times P_{\\overline{A}}(B)$.",
`$P(A \\cap B) = ${this.dec(num / 10000)}$ et $P(B) = ${this.dec(num / 10000)} + ${P(100 - pa)} \\times ${P(b2)} = ${this.dec(den / 10000)}$. Donc $P_B(A) = \\frac{${this.dec(num / 10000)}}{${this.dec(den / 10000)}} ${sym} ${r2(v)}$.`
);
}
const nAB = this.randInt(5, 60); const nAnB = this.randInt(5, 60); const nnAB = this.randInt(5, 60); const nnAnB = this.randInt(5, 60);
const ask = this.randInt(0, 2);
const N = nAB + nAnB + nnAB + nnAnB;
const cases = [
['P_B(A)', nAB, nAB + nnAB, `parmi les $${nAB + nnAB}$ individus de $B$, $${nAB}$ sont dans $A$`],
['P_A(B)', nAB, nAB + nAnB, `parmi les $${nAB + nAnB}$ individus de $A$, $${nAB}$ sont dans $B$`],
['P_{\\overline{B}}(A)', nAnB, nAnB + nnAnB, `parmi les $${nAnB + nnAnB}$ individus de $\\overline{B}$, $${nAnB}$ sont dans $A$`]
];
const [lab, n, d, why] = cases[ask];
return this.makeMcq('1S1', 4, 'Probabilité conditionnelle et tableau d\'effectifs',
"Restreindre l'univers à l'événement conditionnant",
`Dans une population de $${N}$ personnes, on note $A$ et $B$ deux caractères. Effectifs : $${nAB}$ ont $A$ et $B$, $${nAnB}$ ont $A$ sans $B$, $${nnAB}$ ont $B$ sans $A$, et $${nnAnB}$ n'ont ni $A$ ni $B$. On choisit une personne au hasard. Calculer $${lab}$.`,
`$${lab} = ${this.frac(n, d)}$`,
[`$${lab} = ${this.frac(n, N)}$`, `$${lab} = ${this.frac(n, N - d === 0 ? 1 : N - d)}$`, `$${lab} = ${this.frac(d - n, d)}$`, `$${lab} = ${this.frac(d, N)}$`, `$${lab} = ${this.frac(n, d + 1)}$`, `$${lab} = ${this.frac(n + 1, d + 1)}$`],
"On restreint l'univers aux individus vérifiant la condition.",
"Divise l'effectif de l'intersection par l'effectif de l'événement conditionnant.",
`${why.charAt(0).toUpperCase() + why.slice(1)}, donc $${lab} = ${this.frac(n, d)}$.`
);
}
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'2S2': { 1: ['_x2S2loi'], 2: ['_x2S2tc'], 3: ['_x2S2arb', '_x2S2tc'], 4: ['_x2S2tp'] },
'1S1': { 1: ['_x1S1arb'], 2: ['_x1S1ret', '_x1S1tot3'], 3: ['_x1S1bern'], 4: ['_x1S1bern'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const R = (a, b) => U.randInt(a, b);
const pick = (arr) => U.randChoice(arr);
const rd = (x, d = 6) => U.round(x, d);
const inp = (x, d = 6) => String(rd(x, d));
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
const DEDICATED = {
'sante-08'(t, id) {
const fam = t === 1 ? pick(['inter', 'branche']) : t === 2 ? pick(['tot', 'tot', 'totneg', 'inter']) : t === 3 ? pick(['vpp', 'vpp', 'tot', 'totneg', 'vpn']) : pick(['vpp', 'vpn']);
let p, se, sp;
do {
p = pick([0.01, 0.02, 0.05, 0.1, 0.2]); se = pick([0.9, 0.95, 0.98, 0.99]); sp = pick([0.9, 0.95, 0.97, 0.99]);
} while (fam === 'vpn' && (1 - p) * sp / (p * (1 - se) + (1 - p) * sp) >= 0.9985);
const pt = p * se + (1 - p) * (1 - sp);
const intro = `Une maladie touche $${D(100 * p)}\\,\\%$ d'une population. Un test est positif chez $${D(100 * se)}\\,\\%$ des malades et négatif chez $${D(100 * sp)}\\,\\%$ des non-malades.`;
const opts6 = (ans, cands) => {
const out = [];
cands.forEach((v) => { const str = `$${D(v, 6)}$`; if (v > 0 && v < 1 && str !== `$${D(ans, 6)}$` && !out.includes(str)) out.push(str); });
return out.slice(0, 3);
};
if (fam === 'branche') {
const kind = pick(['fn', 'fp', 'nm']);
const v = kind === 'fn' ? rd(1 - se) : kind === 'fp' ? rd(1 - sp) : rd(1 - p);
const lab = kind === 'fn' ? 'P_M(\\overline{T})' : kind === 'fp' ? 'P_{\\overline{M}}(T)' : 'P(\\overline{M})';
const q = kind === 'fn' ? 'qu\'une personne malade ait un test négatif' : kind === 'fp' ? 'qu\'une personne non malade ait un test positif' : 'qu\'une personne choisie au hasard ne soit pas malade';
return Q(id, t, kind === 'nm' ? 'Lire l\'arbre : personne non malade' : kind === 'fn' ? 'Lire l\'arbre : faux négatif chez un malade' : 'Lire l\'arbre : faux positif chez un non-malade', 'Lire et compléter un arbre pondéré',
`${intro} On représente la situation par un arbre pondéré, avec $M$ : « la personne est malade » et $T$ : « le test est positif ». Quelle est la probabilité ${q} ?`,
`$${D(v, 6)}$`, kind === 'fn' ? opts6(v, [se, p * (1 - se), 1 - sp, sp, (1 - p) * (1 - se), p * se]) : kind === 'fp' ? opts6(v, [sp, (1 - p) * (1 - sp), 1 - se, se, p * (1 - sp), (1 - p) * sp]) : opts6(v, [p, (1 - p) * sp, sp, se, (1 - p) * (1 - sp), p * se]),
'Sur un arbre pondéré, les probabilités des branches issues d\'un même nœud ont pour somme $1$.',
kind === 'nm' ? `La première branche porte $P(M) = ${D(p)}$.` : kind === 'fn' ? `Après le nœud $M$, la branche $T$ porte $P_M(T) = ${D(se)}$.` : `Après le nœud $\\overline{M}$, la branche $\\overline{T}$ porte $P_{\\overline{M}}(\\overline{T}) = ${D(sp)}$.`,
kind === 'nm' ? `$P(\\overline{M}) = 1 - ${D(p)} = ${D(v, 6)}$.`
: kind === 'fn' ? `$${lab} = 1 - P_M(T) = 1 - ${D(se)} = ${D(v, 6)}$ : c'est une probabilité conditionnelle (sachant que la personne est malade), à ne pas confondre avec $P(M \\cap \\overline{T})$.`
: `$${lab} = 1 - P_{\\overline{M}}(\\overline{T}) = 1 - ${D(sp)} = ${D(v, 6)}$ : c'est une probabilité conditionnelle (sachant que la personne n'est pas malade), à ne pas confondre avec $P(\\overline{M} \\cap T)$.`,
inp(v, 6));
}
if (fam === 'inter') {
const sick = Math.random() < 0.5, v = sick ? p * se : (1 - p) * (1 - sp);
return Q(id, t, sick ? 'Malade et test positif' : 'Non malade et test positif', 'Calculer la probabilité d\'une intersection sur un arbre',
`${intro} On choisit une personne au hasard. Quelle est la probabilité qu'elle soit ${sick ? 'malade' : 'non malade'} et que son test soit positif ? Donner la valeur exacte.`,
`$${D(v, 6)}$`, sick ? opts6(v, [se, p * (1 - se), p * (1 - sp), (1 - p) * se, p]) : opts6(v, [1 - sp, (1 - p) * sp, p * (1 - sp), (1 - p) * (1 - se), 1 - p]),
'Sur l\'arbre pondéré, la probabilité d\'un chemin est le produit des probabilités de ses branches.',
sick ? `Le chemin passe par $M$ (probabilité $${D(p)}$), puis par $T$ sachant $M$ (probabilité $${D(se)}$).`
: `Le chemin passe par $\\overline{M}$ (probabilité $${D(rd(1 - p))}$), puis par $T$ sachant $\\overline{M}$ (probabilité $1 - ${D(sp)} = ${D(rd(1 - sp))}$).`,
sick ? `$P(M \\cap T) = ${D(p)} \\times ${D(se)} = ${D(v, 6)}$.` : `$P(\\overline{M} \\cap T) = ${D(rd(1 - p))} \\times ${D(rd(1 - sp))} = ${D(v, 6)}$ : ce sont les faux positifs.`,
inp(v, 6));
}
if (fam === 'totneg') {
const pn = p * (1 - se) + (1 - p) * sp;
return Q(id, t, 'Probabilité d\'un test négatif', 'Utiliser la formule des probabilités totales',
`${intro} On teste une personne au hasard. Quelle est la probabilité que le test soit négatif ? Donner la valeur exacte.`,
`$${D(pn, 6)}$`, opts6(pn, [(1 - p) * sp, sp, 1 - pn, p * (1 - se), p * se + (1 - p) * (1 - se)]),
'Distinguer deux cas : la personne est malade ou ne l\'est pas (arbre pondéré).',
`$P(\\overline{T}) = P(M)\\,P_M(\\overline{T}) + P(\\overline{M})\\,P_{\\overline{M}}(\\overline{T})$, avec $P_M(\\overline{T}) = 1 - ${D(se)}$.`,
`$P(\\overline{T}) = ${D(p)} \\times ${D(rd(1 - se))} + ${D(rd(1 - p))} \\times ${D(sp)} = ${D(pn, 6)}$ (on peut vérifier que $P(T) + P(\\overline{T}) = 1$).`, inp(pn, 6));
}
if (fam === 'vpn') {
const pn = p * (1 - se) + (1 - p) * sp, vpn = (1 - p) * sp / pn;
const F3 = (x) => rd(x, 3).toFixed(3).replace('.', '{,}');
return Q(id, t, 'Valeur prédictive négative', 'Inverser un conditionnement (formule de Bayes)',
`${intro} Le test d'une personne est négatif. Quelle est la probabilité qu'elle ne soit pas malade ? Arrondir au millième.`,
`$${F3(vpn)}$`, optsMil(vpn, [sp, (1 - p) * sp, 1 - vpn, pn], 0.002),
'On cherche $P_{\\overline{T}}(\\overline{M})$, et non $P_{\\overline{M}}(\\overline{T})$.',
`$P_{\\overline{T}}(\\overline{M}) = \\dfrac{P(\\overline{M} \\cap \\overline{T})}{P(\\overline{T})}$, avec $P(\\overline{T}) = ${D(p)} \\times ${D(rd(1 - se))} + ${D(rd(1 - p))} \\times ${D(sp)}$.`,
`$P(\\overline{M} \\cap \\overline{T}) = ${D((1 - p) * sp, 6)}$ et $P(\\overline{T}) = ${D(pn, 6)}$, donc $P_{\\overline{T}}(\\overline{M}) \\approx ${F3(vpn)}$.${p <= 0.05 ? ' Quand la maladie est rare, un test négatif est très rassurant.' : ''}`, inp(vpn, 3));
}
if (fam === 'tot') {
return Q(id, t, 'Probabilité d\'un test positif', 'Utiliser la formule des probabilités totales',
`Une maladie touche $${D(100 * p)}\\,\\%$ d'une population. Un test est positif chez $${D(100 * se)}\\,\\%$ des malades et négatif chez $${D(100 * sp)}\\,\\%$ des non-malades. On teste une personne au hasard. Quelle est la probabilité que le test soit positif ? Donner la valeur exacte.`,
`$${D(pt, 6)}$`, [`$${D(p * se, 6)}$`, `$${D(se * sp, 6)}$`, `$${D(p * se + (1 - p) * sp, 6)}$`],
'Distinguer deux cas : la personne est malade ou ne l\'est pas (arbre pondéré).',
`$P(T) = P(M)\\,P_M(T) + P(\\overline{M})\\,P_{\\overline{M}}(T)$, avec $P_{\\overline{M}}(T) = 1 - ${D(sp)}$.`,
`$P(T) = ${D(p)} \\times ${D(se)} + ${D(1 - p)} \\times ${D(1 - sp)} = ${D(pt, 6)}$.`, inp(pt, 6));
}
const vpp = p * se / pt;
return Q(id, t, 'Valeur prédictive positive', 'Inverser un conditionnement (formule de Bayes)',
`Une maladie touche $${D(100 * p)}\\,\\%$ d'une population. Un test est positif chez $${D(100 * se)}\\,\\%$ des malades et négatif chez $${D(100 * sp)}\\,\\%$ des non-malades. Le test d'une personne est positif. Quelle est la probabilité qu'elle soit malade ? Arrondir au centième.`,
`$${D(vpp, 2)}$`, [se, p * se, 1 - vpp, se / (se + 1 - sp), vpp > 0.5 ? vpp - 0.1 : vpp + 0.1].map((v) => `$${D(v, 2)}$`)
.filter((str, i, arr) => str !== `$${D(vpp, 2)}$` && str !== '$0$' && str !== '$1$' && arr.indexOf(str) === i).slice(0, 3),
'On cherche $P_T(M)$, et non $P_M(T)$.',
`$P_T(M) = \\dfrac{P(M \\cap T)}{P(T)}$, avec $P(T) = ${D(p)} \\times ${D(se)} + ${D(1 - p)} \\times ${D(1 - sp)}$.`,
`$P(M \\cap T) = ${D(p * se, 6)}$ et $P(T) = ${D(pt, 6)}$, donc $P_T(M) = \\dfrac{${D(p * se, 6)}}{${D(pt, 6)}} \\approx ${D(vpp, 2)}$.${vpp < 0.5 ? ' Quand la maladie est rare, une part importante des tests positifs sont des faux positifs.' : ''}`, inp(vpp, 2));
}
};
DEDICATED['pass-02'] = function (t, id) {
if (Math.random() < 0.5) return denombSante(t, id);
const q = DEDICATED['sante-08'](Math.min(4, t + 1), id);
if (q) { q.tier = t; q.chapterId = id; }
return q;
};
const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
const Cnk = (n, k) => (k < 0 || k > n ? 0 : Math.round(fact(n) / (fact(k) * fact(n - k))));
const Ank = (n, k) => Math.round(fact(n) / fact(n - k));
const NB = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
const gcdI = (a, b) => (b ? gcdI(b, a % b) : Math.abs(a) || 1);
const FR = (a, b) => {
const g = gcdI(a, b), n = a / g, d = b / g;
return d === 1 ? [String(n), String(n)] : [`\\dfrac{${n}}{${d}}`, `${n}/${d}`];
};
const distinct = (ans, list) => list.filter((v, i) => Number.isFinite(v) && Math.abs(v - ans) > 1e-9 && list.findIndex((w) => Math.abs(w - v) < 1e-9) === i);
function optsMil(ans, cands, minGap, repli) {
const f3 = (x) => rd(x, 3).toFixed(3).replace('.', '{,}');
const out = [], seen = new Set([f3(ans)]);
const add = (v, m) => {
if (out.length >= 3 || !Number.isFinite(v)) return;
const r = rd(v, 3), str = f3(v);
if (r > 0 && r < 1 && Math.abs(r - rd(ans, 3)) >= minGap - 1e-9 && !seen.has(str)) { seen.add(str); out.push(m ? [`$${str}$`, m] : `$${str}$`); }
};
cands.forEach((c) => (Array.isArray(c) ? add(c[0], c[1]) : add(c)));
[0.05, -0.05, 0.1, -0.1, 0.02, -0.02, 0.2, -0.2].forEach((d) => add(ans + d, repli));
return out;
}
function denombSante(t, id) {
const fam = t === 1 ? pick(['perm', 'adn', 'comb']) : t === 2 ? pick(['comb', 'arr', 'adn', 'perm'])
: pick(['comb', 'arr', 'aumoins', 'aumoins', 'tubes', 'tubes']);
if (fam === 'perm') {
const n = R(4, 8), N = fact(n);
return Q(id, t, 'Ordre de passage', 'Dénombrer des permutations',
`$${n}$ patients attendent leur consultation. Combien d'ordres de passage différents le médecin peut-il choisir ?`,
`$${NB(N)}$`, distinct(N, [fact(n - 1), n * n, n * (n + 1) / 2]).map((v) => `$${NB(v)}$`),
`Un ordre de passage est une permutation des $${n}$ patients.`,
`Il y a $${n}$ choix pour le premier patient, puis $${n - 1}$ pour le deuxième, et ainsi de suite.`,
`$${n}! = ${Array.from({ length: n }, (_, i) => n - i).join(' \\times ')} = ${NB(N)}$ ordres de passage.`, String(N));
}
if (fam === 'adn') {
const k = R(3, 7), N = 4 ** k;
return Q(id, t, 'Séquences d\'ADN', 'Dénombrer des listes (p-uplets)',
`Une séquence d'ADN est une suite de nucléotides, chacun portant l'une des quatre bases A, C, G ou T. Combien de séquences différentes de $${k}$ nucléotides existe-t-il ?`,
`$${NB(N)}$`, distinct(N, [4 * k, k ** 4, 4 ** (k - 1), Cnk(k + 3, 3)]).slice(0, 3).map((v) => `$${NB(v)}$`),
'Chaque position de la séquence se choisit indépendamment des autres, et une même base peut se répéter.',
`Il y a $4$ choix pour chacune des $${k}$ positions.`,
`On compte les $${k}$-uplets de l'ensemble $\\{A, C, G, T\\}$ : $4^{${k}} = ${NB(N)}$ séquences${k === 3 ? ' (ce sont les $64$ codons du code génétique)' : ''}.`, String(N));
}
if (fam === 'comb') {
const n = R(8, 15), k = R(2, 4), N = Cnk(n, k);
return Q(id, t, 'Groupe de patients', 'Dénombrer des combinaisons',
`Pour un essai clinique, on doit choisir $${k}$ patients parmi $${n}$ volontaires, sans tenir compte de l'ordre du choix. Combien de groupes différents peut-on former ?`,
`$${NB(N)}$`, distinct(N, [Ank(n, k), n * k, Cnk(n, k - 1), n ** k]).slice(0, 3).map((v) => `$${NB(v)}$`),
`Un groupe est une partie à $${k}$ éléments d'un ensemble à $${n}$ éléments : l'ordre ne compte pas.`,
`Calculer $\\dbinom{${n}}{${k}} = \\dfrac{${n}!}{${k}!\\,${n - k}!}$.`,
`$\\dbinom{${n}}{${k}} = \\dfrac{${Array.from({ length: k }, (_, i) => n - i).join(' \\times ')}}{${Array.from({ length: k }, (_, i) => k - i).join(' \\times ')}} = ${NB(N)}$ groupes.`, String(N));
}
if (fam === 'arr') {
const n = R(6, 12), k = pick([2, 3]), N = Ank(n, k);
return Q(id, t, 'Tableau de garde', 'Dénombrer des arrangements',
`Un service hospitalier compte $${n}$ internes. On désigne un interne de garde le samedi, un autre le dimanche${k === 3 ? ' et un troisième le lundi' : ''}, ${k === 3 ? 'les trois' : 'les deux'} internes étant différents. Combien de tableaux de garde sont possibles ?`,
`$${NB(N)}$`, distinct(N, [Cnk(n, k), n ** k, n * k]).map((v) => `$${NB(v)}$`),
`L'ordre compte (samedi, dimanche${k === 3 ? ', lundi' : ''}) et un interne ne peut pas être choisi deux fois : c'est un arrangement.`,
`Il y a $${n}$ choix pour le samedi, puis $${n - 1}$ pour le dimanche${k === 3 ? `, puis $${n - 2}$ pour le lundi` : ''}.`,
`$A_{${n}}^{${k}} = ${Array.from({ length: k }, (_, i) => n - i).join(' \\times ')} = ${NB(N)}$ tableaux de garde.`, String(N));
}
if (fam === 'aumoins') {
const m = R(2, 5), i = R(4, 8), k = pick([2, 3]);
const tot = Cnk(m + i, k), sans = Cnk(i, k), N = tot - sans;
return Q(id, t, 'Au moins un médecin', 'Dénombrer en passant par le complémentaire',
`Une équipe de $${k}$ soignants est choisie parmi $${m}$ médecins et $${i}$ infirmiers (l'ordre ne compte pas). Combien d'équipes comportent au moins un médecin ?`,
`$${NB(N)}$`, distinct(N, [tot, sans, m * Cnk(m + i - 1, k - 1)]).map((v) => `$${NB(v)}$`),
'Compter toutes les équipes, puis retirer celles qui ne comportent aucun médecin.',
`Il y a $\\dbinom{${m + i}}{${k}}$ équipes en tout et $\\dbinom{${i}}{${k}}$ équipes formées uniquement d'infirmiers.`,
`$\\dbinom{${m + i}}{${k}} - \\dbinom{${i}}{${k}} = ${tot} - ${sans} = ${N}$ équipes.`, String(N));
}
const n = R(8, 15), c = R(2, 4), tot = Cnk(n, 2);
const aucun = Math.random() < 0.5;
const fav = aucun ? Cnk(n - c, 2) : c * (n - c);
const [ansT, ansI] = FR(fav, tot);
const alt = aucun ? [[(n - c) ** 2, n * n], [c * (n - c), tot], [tot - fav, tot]] : [[c * (n - c), n * n], [c, n], [tot - fav, tot]];
const dis = alt.filter(([a, b]) => Math.abs(a / b - fav / tot) > 1e-9).map(([a, b]) => `$${FR(a, b)[0]}$`);
return Q(id, t, 'Tubes contaminés', 'Calculer une probabilité par dénombrement',
`Un lot de $${n}$ tubes de prélèvement contient $${c}$ tubes contaminés. On prélève simultanément et au hasard $2$ tubes. Quelle est la probabilité ${aucun ? 'qu\'aucun des deux tubes ne soit contaminé' : 'qu\'un seul des deux tubes soit contaminé'} ? Donner le résultat sous forme de fraction irréductible.`,
`$${ansT}$`, dis,
`Les $\\dbinom{${n}}{2}$ tirages possibles sont équiprobables : compter les tirages favorables.`,
aucun ? `Les tirages favorables sont les paires choisies parmi les $${n - c}$ tubes sains.` : `Un tirage favorable associe un des $${c}$ tubes contaminés à un des $${n - c}$ tubes sains.`,
`$\\dbinom{${n}}{2} = ${tot}$ tirages possibles et ${aucun ? `$\\dbinom{${n - c}}{2} = ${fav}$` : `$${c} \\times ${n - c} = ${fav}$`} tirages favorables, donc $p = \\dfrac{${fav}}{${tot}} = ${ansT}$.`, ansI,
'Saisir la fraction irréductible, par exemple 7/15.');
}
const THEMES = {};
const LYC_EXCLUDE = {
'sante-08': /[Uu]rne|dé équilibré|[Uu]sine|machines|magasin|lycée|élèves|spectateurs|clients|€/,
'pass-02': /[Uu]sine|machines|magasin|lycée|spectateurs|clients|cartes|la main|restaurant|élèves|jetons|alphabet|anagramme|chaises|livres|identifiant|cadenas|QCM|dé équilibré|[Uu]rne|course|jury|association|filles|polygone|pièce|boules|entiers naturels|menu/
};
const LYC_ONLY = {};
function lyceeDraw(chapterId, t, lycee) {
const L = window.MathsLyceeGenerators, theme = L && THEMES[chapterId];
const saved = {};
if (theme) Object.keys(theme).forEach((k) => { saved[k] = L[k]; L[k] = theme[k]; });
try {
for (let essai = 0; essai < 30; essai++) {
const src = pick(lycee);
const srcTier = t >= 3 && Math.random() < 0.5 ? Math.min(4, t + 1) : t;
let q = null;
try {
q = window.MathsAdvancedGenerators.generate(src, srcTier);
} catch (e) {
q = null;
}
if (!q || !q.statement) continue;
const txt = `${q.title || ''} ${q.statement}`;
const ex = LYC_EXCLUDE[chapterId], only = (LYC_ONLY[chapterId] || {})[src];
if ((ex && ex.test(txt)) || (only && !only.test(txt))) continue;
return q;
}
return null;
} finally {
if (theme) Object.keys(saved).forEach((k) => { L[k] = saved[k]; });
}
}
const SOURCES = {
'sante-08': ['1S1', '2S2'],
'pass-02': ['TS3', '1S1']
};
const STATIC_SHARE = { 1: 0.15, 2: 0.2, 3: 0.4, 4: 0.55 };
const api = {
SANTE_SOURCES: Object.assign({}, window.MathsGenerators.SANTE_SOURCES, SOURCES),
SANTE_DEDICATED: Object.assign({}, window.MathsGenerators.SANTE_DEDICATED, DEDICATED),
_santeGenerate(chapterId, tier) {
const t = Math.min(4, Math.max(1, parseInt(tier, 10) || 1));
if (Math.random() < (STATIC_SHARE[t] || 0)) return null;
const lycee = (SOURCES[chapterId] || []).filter(() => window.MathsAdvancedGenerators);
const ded = DEDICATED[chapterId];
let useDed = ded && (!lycee.length || Math.random() < 0.67);
let q = null;
try {
if (useDed) q = ded(t, chapterId);
else if (lycee.length) {
q = lyceeDraw(chapterId, t, lycee);
if (!q && ded) { useDed = true; q = ded(t, chapterId); }
}
} catch (e) {
q = null;
}
if (!q || !q.statement) return null;
q.chapterId = chapterId;
q.tier = t;
q.id = `${chapterId}-${useDed ? 'ded' : 'lyc'}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
return q;
}
};
Object.keys(SOURCES).forEach((id) => {
api['generate' + id] = function (tier) {
return api._santeGenerate(id, tier);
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
const melange = (list) => G.shuffle(list);
const arr = (x, d = 0) => G.roundNum(Math.sign(x) * Math.round(Math.abs(x) * 10 ** d + 1e-7) / 10 ** d, 8);
const nb = (v) => { const x = G.roundNum(v, 8), [e, f] = String(Math.abs(x)).split('.'); return (x < 0 ? '-' : '') + e.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,') + (f ? `{,}${f}` : ''); };
const txt = (x) => String(G.roundNum(x, 8)).replace('.', ',');
const eg = (x, d = 2) => (Math.abs(arr(x, d) - x) < 1e-9 ? '= ' : r`\approx `) + nb(arr(x, d));
const ARR = ['à l\'unité', 'au dixième', 'au centième', 'au millième'];
const s = (n) => (n >= 2 ? 's' : '');
const ex = (title, skill, statement, answer, hint1, hint2, solution, plus) => Object.assign({ type: 'exact', title, skill, statement, answer: typeof answer === 'number' ? txt(answer) : answer, placeholder: 'Un nombre', hint1, hint2, solution }, plus);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])(tier) : null);
const P = (t, v, p) => ({ t, v, p });
const Ct = (dire, juste, faux, p) => { const f = faux.filter((x) => x !== juste), v = !f.length || Math.random() < 0.5; return { t: dire(v ? juste : pick(f)), v, p }; };
const C = (dire, juste, faux, p) => Ct(dire, nb(juste), faux.filter(Number.isFinite).map(nb), p);
const juger = (titre, competence, sujet, faire, indice, indice2, n = 5) => {
let l, i = 0;
do l = melange(faire()).slice(0, n); while (++i < 60 && (!l.some((x) => x.v) || l.every((x) => x.v)));
return G._multiQuestion({ titre, competence, sujet, propositions: l, indice, indice2 });
};
const travail = (o) => {
const calc = (err) => o.etapes.reduce((v, e, i) => v.concat(i === err ? e.faux(v) : e.juste(v)), []), fin = (err) => calc(err).pop();
const ks = o.etapes.map((e, i) => (e.faux ? i : -1)).filter((i) => i >= 0), utiles = ks.filter((i) => txt(fin(i)) !== txt(fin(-1)));
if (!utiles.length) o.corriger = false;
const k = pick(o.corriger ? utiles : ks);
const dits = calc(k), bons = calc(-1), der = bons[bons.length - 1];
return Object.assign({
type: 'exact', title: `${o.corriger ? 'Corriger' : 'Trouver'} l'erreur : ${o.sujet}`, skill: 'Repérer et corriger une erreur',
statement: `${o.intro}\n\n${o.etapes.map((e, i) => `**Ligne ${i + 1}** : ${e.dire(dits, i === k)}`).join('\n\n')}\n\n${o.corriger ? `Une des lignes est fausse. ${o.corriger}` : 'Une des lignes est fausse, et les suivantes utilisent son résultat. Quelle est la **première ligne fausse** ?\n\n*Écrire seulement son numéro.*'}`,
hint1: o.indice, hint2: o.indice2,
solution: `La première ligne fausse est la **ligne ${k + 1}**. ${o.etapes[k].pourquoi}\n\n**Calcul corrigé.**\n\n${o.etapes.map((e, i) => `• ${e.dire(bons, false)}`).join('\n\n')}${o.controle ? `\n\n**Contrôle.** ${o.controle}` : ''}`
}, o.corriger ? { answer: txt(der), placeholder: 'Le résultat juste' } : { answer: String(k + 1), acceptedAnswers: [`ligne ${k + 1}`], placeholder: 'Numéro de la ligne' });
};
const R1 = (v) => Math.round(v * 10) / 10;
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLEU = 'var(--fig-bleu, #2563eb)', ROUGE = 'var(--fig-rouge, #dc2626)';
const T = (x, y, t, o = {}) => `<text x="${R1(x)}" y="${R1(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 13}" fill="${o.c || INK}">${t}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R1(x1)}" y1="${R1(y1)}" x2="${R1(x2)}" y2="${R1(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 1.5}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const clair = (x, d) => Math.abs(Math.abs(x) * 10 ** d % 1 - 0.5) > 0.03;
const calc = (d) => `\n\n*Calculatrice utile. Arrondir ${ARR[d]}.*`;
const tableau = (a, la, b, lb) => `| ${la} | ${a.map((x) => `$${x}$`).join(' | ')} |\n|${' --- |'.repeat(a.length + 1)}\n| ${lb} | ${b.map((x) => `$${x}$`).join(' | ')} |`;
const comb = (n, k) => { let x = 1; for (let i = 1; i <= k; i++) x = x * (n - k + i) / i; return Math.round(x); };
const pgcd = (a, b) => (b ? pgcd(b, a % b) : a);
const frac = (a, b) => { const d = pgcd(a, b); return { t: `${a / d}/${b / d}`, l: `\\dfrac{${a / d}}{${b / d}}` }; };
const FI = '\n\n*Donner une fraction irréductible.*';
const questionnaire = () => {
const k = rnd(3, 7), m = pick([2, 3, 4, 5]); if (m ** k > 5000) return questionnaire();
const [q, a] = pick([[`Une fiche de surveillance comporte $${k}$ rubriques. Pour chacune, on coche une seule des $${m}$ cases proposées.`, 'fiches remplies différentes'], [`Un code de service est une suite de $${k}$ signes, chacun choisi parmi $${m}$ symboles ; les répétitions sont permises.`, 'codes différents'], [`On note dans l'ordre l'évolution de $${k}$ patients distincts, chacun étant classé dans une des $${m}$ catégories prévues.`, 'relevés différents']]);
return ex('Nombre de résultats possibles', 'Appliquer le principe multiplicatif', `${q}\n\n**Combien y a-t-il de ${a} ?**`, m ** k,
`Combien de choix y a-t-il à chaque étape ?`, `Les choix se répètent $${k}$ fois : on multiplie, on n'additionne pas.`,
`Il y a $${m}$ choix à chacune des $${k}$ étapes : $${Array(k).fill(m).join(' \\times ')} = ${m}^{${k}} = ${nb(m ** k)}$.\n\n$${k} \\times ${m} = ${k * m}$ compterait les cases, pas les résultats. $${k}^{${m}}$ inverserait le rôle des étapes et des choix.`, { placeholder: 'Un entier' });
};
const tabCond = () => {
let a, b, c, d, q, num, den; do { [a, b, c, d] = [rnd(2, 18) * 5, rnd(2, 18) * 5, rnd(2, 18) * 5, rnd(2, 18) * 5]; q = rnd(0, 3); [num, den] = [[a, a + b], [a, a + c], [d, b + d], [c, c + d]][q]; } while (arr(num / den, 2) !== G.roundNum(num / den, 8) || num / den === 0.5);
const [E, F, L1, L2, C1, C2] = pick([['F', 'B', 'Fumeurs', 'Non-fumeurs', 'BPCO', 'Pas de BPCO'], ['V', 'G', 'Vaccinés', 'Non vaccinés', 'Grippe', 'Pas de grippe'], ['D', 'R', 'Diabétiques', 'Non diabétiques', 'Rétinopathie', 'Pas de rétinopathie']]);
const not = [`P(${F} \\mid ${E})`, `P(${E} \\mid ${F})`, `P(\\bar{${E}} \\mid \\bar{${F}})`, `P(${F} \\mid \\bar{${E}})`][q];
return ex('Lire la barre du conditionnement', 'Calculer une probabilité conditionnelle sur un tableau', `On choisit au hasard l'une des $${a + b + c + d}$ personnes d'une enquête.\n\n| | ${C1} | ${C2} |\n| --- | --- | --- |\n| ${L1} | $${a}$ | $${b}$ |\n| ${L2} | $${c}$ | $${d}$ |\n\n$${E}$ : « elle est dans la ligne ${L1} » ; $${F}$ : « elle est dans la colonne ${C1} ».\n\n**Calcule $${not}$.**\n\n*Répondre par un nombre décimal.*`, num / den,
'Ce qui est écrit après la barre est la condition : elle fixe le groupe dans lequel on se place.', 'Le dénominateur est l\'effectif de la condition, pas l\'effectif total.',
`La condition désigne $${den}$ personnes. Parmi elles, $${num}$ conviennent.\n\n$${not} = \\dfrac{${num}}{${den}} = ${nb(num / den)}$.\n\nEn inversant la condition, on obtiendrait un autre nombre : $P(A \\mid B)$ et $P(B \\mid A)$ sont en général différentes.`, { placeholder: 'Un nombre décimal' });
};
const niLunNiLautre = () => {
let a, b, i; do { a = 5 * rnd(3, 12); b = 5 * rnd(2, 10); i = rnd(2, Math.min(a, b) - 1); } while (a + b - i > 92 || a === b || arr(a * b / 100, 4) === i);
const [A, B] = pick([['ont une hypertension', 'ont un diabète'], ['prennent un traitement au long cours', 'ont une allergie connue'], ['toussent', 'ont de la fièvre']]), inv = Math.random() < 0.4, n = 100 - (a + b - i);
return inv ? ex('Les deux à la fois', 'Exploiter la formule de la réunion', `Dans un service, $${a}$ % des patients ${A}, $${b}$ % ${B} et $${n}$ % ne présentent ni l'un ni l'autre.\n\n**Quel pourcentage de patients présente les deux à la fois ?**`, i,
'Quel pourcentage présente au moins un des deux ?', '$P(A \\cap B) = P(A) + P(B) - P(A \\cup B)$.', `Au moins un des deux : $100 - ${n} = ${100 - n}$ %.\n\nLes deux : $${a} + ${b} - ${100 - n} = ${i}$ %.\n\nMultiplier $${nb(a / 100)}$ par $${nb(b / 100)}$ supposerait les deux événements indépendants : rien ne le dit ici.`)
: ex('Ni l\'un ni l\'autre', 'Utiliser la réunion et l\'événement contraire', `Dans un service, $${a}$ % des patients ${A}, $${b}$ % ${B} et $${i}$ % présentent les deux.\n\n**Quel pourcentage de patients ne présente ni l'un ni l'autre ?**`, n,
'Le contraire de « ni l\'un ni l\'autre » est « au moins un des deux ».', '$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$ ; prends ensuite le complément à $100$ %.', `Au moins un : $${a} + ${b} - ${i} = ${a + b - i}$ %.\n\nNi l'un ni l'autre : $100 - ${a + b - i} = ${n}$ %.\n\nSans retrancher $${i}$ %, on compterait deux fois les patients qui présentent les deux.`);
};
const jugerCroise = () => {
let a, b, c, d, N; do { [a, b, c, d] = [10 * rnd(1, 9), 10 * rnd(2, 16), 10 * rnd(1, 9), 10 * rnd(2, 16)]; N = a + b + c + d; } while (!clair(a / (a + b), 2) || !clair(a / (a + c), 2) || !clair((a + b + c) / N, 2) || !clair(a / N, 2) || arr(a / (a + b), 2) === arr(a / (a + c), 2) || a * N === (a + b) * (a + c));
const d2 = (x) => arr(x, 2);
return juger('Tableau croisé : juger des probabilités', 'Lire un tableau croisé', `On choisit au hasard l'un des $${N}$ patients d'un registre. $F$ : « il fume » ; $M$ : « il a une maladie respiratoire ». Calculatrice utile.\n\n| | $M$ | $\\bar{M}$ |\n| --- | --- | --- |\n| $F$ | $${a}$ | $${b}$ |\n| $\\bar{F}$ | $${c}$ | $${d}$ |`,
() => [
C((y) => `$P(M \\mid F) \\approx ${y}$`, d2(a / (a + b)), [d2(a / (a + c)), d2(a / N)], `$\\dfrac{${a}}{${a + b}} ${eg(a / (a + b), 2)}$ : on divise par le nombre de fumeurs.`),
C((y) => `$P(F \\mid M) \\approx ${y}$`, d2(a / (a + c)), [d2(a / (a + b)), d2(c / (a + c))], `$\\dfrac{${a}}{${a + c}} ${eg(a / (a + c), 2)}$ : on divise par le nombre de malades.`),
C((y) => `$P(F \\cup M) \\approx ${y}$`, d2((a + b + c) / N), [d2((2 * a + b + c) / N), d2(a / N)], `$\\dfrac{${a} + ${b} + ${c}}{${N}} ${eg((a + b + c) / N, 2)}$ : on compte une seule fois les patients qui ont les deux.`),
P('$F$ et $M$ sont indépendants.', false, `$P(M \\mid F) = \\dfrac{${a}}{${a + b}}$ et $P(M) = \\dfrac{${a + c}}{${N}}$ sont différentes.`),
P('La maladie est plus fréquente chez les fumeurs que chez les non-fumeurs.', a / (a + b) > c / (c + d), `$\\dfrac{${a}}{${a + b}} ${eg(a / (a + b), 2)}$ contre $\\dfrac{${c}}{${c + d}} ${eg(c / (c + d), 2)}$.`),
P('$F$ et $M$ sont incompatibles.', false, `$${a}$ patients présentent les deux à la fois.`)
], 'Pour chaque proposition, écris d\'abord le dénominateur.', '$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}$ ; indépendance : $P(A \\mid B) = P(A)$.', 4);
};
const troisServices = () => {
let p, t, v; do { p = pick([[50, 30, 20], [40, 35, 25], [60, 25, 15], [45, 35, 20], [50, 40, 10]]); t = [rnd(1, 9), rnd(2, 15), rnd(4, 20)]; v = (p[0] * t[0] + p[1] * t[1] + p[2] * t[2]) / 100; } while (new Set(t).size < 3 || arr(v, 2) !== G.roundNum(v, 8));
const noms = pick([['médecine', 'chirurgie', 'réanimation'], ['cardiologie', 'pneumologie', 'gériatrie']]);
return ex('Risque moyen sur trois services', 'Appliquer la formule des probabilités totales', `Un hôpital reçoit $${p[0]}$ % de ses patients en ${noms[0]}, $${p[1]}$ % en ${noms[1]} et $${p[2]}$ % en ${noms[2]}. Le taux d'infection y est respectivement de $${t[0]}$ %, $${t[1]}$ % et $${t[2]}$ %.\n\n**Quel pourcentage de l'ensemble des patients contracte une infection ?**\n\n*Donner la valeur exacte.*`, v,
'Les trois services n\'accueillent pas le même nombre de patients.', 'Pondère chaque taux par la part des patients du service, puis additionne.',
`$${p.map((x, i) => `${nb(x / 100)} \\times ${t[i]}`).join(' + ')} = ${p.map((x, i) => nb(x * t[i] / 100)).join(' + ')} = ${nb(v)}$ %.\n\nLa moyenne simple des trois taux, $${nb(arr((t[0] + t[1] + t[2]) / 3, 2))}$ % environ, ne tiendrait pas compte de la taille des services.`);
};
const comite = () => {
const a = rnd(4, 9), b = rnd(3, 8), k = rnd(3, 5), i = rnd(1, k - 1);
if (i > a || k - i > b) return comite();
const [x, y, z] = pick([['médecins', 'infirmiers', 'une équipe d\'astreinte'], ['femmes', 'hommes', 'un comité d\'éthique'], ['patients traités', 'patients sous placebo', 'un échantillon à examiner']]);
return ex('Composer un groupe avec une contrainte', 'Combiner deux choix', `On choisit ${z} de $${k}$ personnes parmi $${a}$ ${x} et $${b}$ ${y}. L'ordre ne compte pas.\n\n**Combien de groupes comportent exactement $${i}$ ${x} ?**`, comb(a, i) * comb(b, k - i),
`Choisis d'abord les ${x}, puis complète.`, `$\\dbinom{${a}}{${i}}$ choix pour les ${x}, et $\\dbinom{${b}}{${k - i}}$ pour les ${y} : on multiplie.`,
`$${i}$ parmi $${a}$ : $\\dbinom{${a}}{${i}} = ${comb(a, i)}$. $${k - i}$ parmi $${b}$ : $\\dbinom{${b}}{${k - i}} = ${comb(b, k - i)}$.\n\n$${comb(a, i)} \\times ${comb(b, k - i)} = ${nb(comb(a, i) * comb(b, k - i))}$ groupes.\n\nOn multiplie, car chaque choix de la première partie se combine avec chaque choix de la seconde.`, { placeholder: 'Un entier' });
};
const jugerBayes = () => {
let p, a, b, t, v; do { p = pick([10, 20, 25, 30, 40]) / 100; a = pick([5, 10, 15, 20]) / 100; b = pick([25, 30, 40, 50, 60]) / 100; t = p * a + (1 - p) * b; v = p * a / t; } while (!clair(v, 2) || !clair((1 - p) * b / t, 2) || !clair(1 - v, 2));
const T = arr(t, 6), pc = (x) => nb(arr(x * 100, 4));
return juger('Vaccin et maladie : juger des probabilités', 'Exploiter un arbre pondéré', `Dans une population, $${pc(p)}$ % des personnes sont vaccinées ($V$). La maladie ($M$) touche $${pc(a)}$ % des vaccinés et $${pc(b)}$ % des non-vaccinés. Calculatrice utile.`,
() => [
C((y) => `$P(V \\cap M) = ${y}$`, arr(p * a, 6), [a, arr(p + a, 6)], `$${nb(p)} \\times ${nb(a)} = ${nb(arr(p * a, 6))}$.`),
C((y) => `$P(M) = ${y}$`, T, [arr(a + b, 6), arr((a + b) / 2, 6)], `$${nb(p)} \\times ${nb(a)} + ${nb(1 - p)} \\times ${nb(b)} = ${nb(T)}$.`),
C((y) => `$P(V \\mid M) \\approx ${y}$`, arr(v, 2), [a, arr((1 - p) * b / t, 2)], `$\\dfrac{${nb(arr(p * a, 6))}}{${nb(T)}} \\approx ${nb(arr(v, 2))}$.`),
C((y) => `Le risque de maladie est divisé par $${y}$ chez les vaccinés.`, arr(b / a, 2), [arr((1 - p) * b / (p * a), 2), arr(1 / p, 2)], `$\\dfrac{${nb(b)}}{${nb(a)}} = ${nb(arr(b / a, 2))}$ : on compare les deux risques, pas les nombres de malades.`),
P('$P(M \\mid V)$ et $P(V \\mid M)$ désignent la même probabilité.', false, 'La première est un risque chez les vaccinés ; la seconde, la part des vaccinés parmi les malades.'),
P('Si toute la population était vaccinée, tous les malades seraient vaccinés : cela ne prouverait pas que le vaccin est inutile.', true, 'La part des vaccinés parmi les malades dépend de la couverture vaccinale, pas seulement de l\'efficacité.')
].filter((x) => !/divisé par/.test(x.t) || arr(b / a, 2) === G.roundNum(b / a, 8)), 'Dessine l\'arbre : vacciné ou non, puis malade ou non.', 'Probabilités totales pour $P(M)$, puis $P(V \\mid M) = \\dfrac{P(V \\cap M)}{P(M)}$.');
};
const ordreInversion = () => {
const p = pick([0.1, 0.2, 0.3, 0.4]), a = pick([0.5, 0.6, 0.8]), b = pick([0.05, 0.1, 0.2]), x = arr(p * a, 6), t = arr(x + (1 - p) * b, 6);
if (Math.random() < 0.5) return G._orderQuestion({
titre: 'Démontrer la formule de Bayes', competence: 'Ordonner une démonstration', sujet: 'On suppose $P(A) > 0$, $P(\\bar{A}) > 0$ et $P(B) > 0$. On veut exprimer $P(A \\mid B)$ à l\'aide de $P(B \\mid A)$, $P(B \\mid \\bar{A})$ et $P(A)$.',
etapes: ['Par définition, $P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}$.', 'La même définition, appliquée à $P(B \\mid A)$, permet de transformer le numérateur : $P(A \\cap B) = P(B \\mid A)\\,P(A)$.', 'Le numérateur étant transformé, on passe au dénominateur : on découpe $B$ selon $A$ et $\\bar{A}$ : $P(B) = P(A \\cap B) + P(\\bar{A} \\cap B)$.', 'On écrit ces deux termes comme des produits : $P(B) = P(B \\mid A)\\,P(A) + P(B \\mid \\bar{A})\\,P(\\bar{A})$.', 'On remplace le numérateur et le dénominateur : $P(A \\mid B) = \\dfrac{P(B \\mid A)\\,P(A)}{P(B \\mid A)\\,P(A) + P(B \\mid \\bar{A})\\,P(\\bar{A})}$.'],
retenir: 'Le numérateur est l\'un des deux termes du dénominateur.', indice: 'On part de la définition ; on traite le numérateur, puis le dénominateur en deux temps.'
});
return G._orderQuestion({
titre: 'Rédiger une inversion de conditionnement', competence: 'Ordonner un raisonnement', sujet: `$${nb(p * 100)}$ % des patients d'un service sont porteurs d'une bactérie ($B$). La fièvre ($F$) touche $${nb(a * 100)}$ % des porteurs et $${nb(b * 100)}$ % des non-porteurs. Un patient a de la fièvre : on cherche la probabilité qu'il soit porteur.`,
etapes: [`On traduit les données : $P(B) = ${nb(p)}$, $P(F \\mid B) = ${nb(a)}$ et $P(F \\mid \\bar{B}) = ${nb(b)}$.`, `On calcule la probabilité de chaque chemin qui mène à $F$ : $P(B \\cap F) = ${nb(x)}$ et $P(\\bar{B} \\cap F) = ${nb(arr(t - x, 6))}$.`, `On les additionne pour obtenir la probabilité de la fièvre : $P(F) = ${nb(t)}$.`, `On divise le chemin des porteurs par ce total : $P(B \\mid F) = \\dfrac{${nb(x)}}{${nb(t)}} \\approx ${nb(arr(x / t, 2))}$.`, `On compare à $P(B) = ${nb(p)}$ : la fièvre rend le portage plus probable.`],
retenir: 'Le résultat remplace la probabilité de départ une fois l\'information connue.', indice: 'La comparaison avec la probabilité de départ se fait à la fin.'
});
};
const chaineInversion = () => {
let N, p, a, b, m, v; do { N = 1000; p = pick([10, 20, 30, 40]); a = pick([10, 20, 30, 50, 60]); b = pick([5, 10, 15, 20, 40]); m = 10 * p; v = m * a / 100 / (m * a / 100 + (N - m) * b / 100); } while (a === b || (N - m) * b % 100 || !clair(v, 2) || !clair(m * a / 100 / m, 2) || !clair(m * a / 100 / N, 2) || !clair(1000 * a / (1000 * a + (N - m) * b), 2));
const x = m * a / 100, y = (N - m) * b / 100;
return travail({
sujet: 'inverser un conditionnement', corriger: Math.random() < 0.5 && '**Quelle est la bonne probabilité, arrondie au centième ?**',
intro: `Sur $1\\,000$ patients, $${p}$ % ont un diabète. Une infection urinaire touche $${a}$ % des diabétiques et $${b}$ % des autres. On cherche la probabilité qu'un patient **qui a une infection** soit diabétique.`,
etapes: [
{ juste: () => x, faux: () => a * 10, dire: (w, f) => `diabétiques avec une infection : $${nb(a / 100)} \\times ${f ? '1\\,000' : m} = ${w[0]}$`, pourquoi: `$${a}$ % s'applique aux patients **diabétiques** : ils sont $${m}$, et non $1\\,000$.` },
{ juste: () => y, faux: () => b * 10, dire: (w, f) => (f ? `autres patients avec une infection : $${nb(b / 100)} \\times 1\\,000 = ${w[1]}$` : `autres patients avec une infection : $${nb(b / 100)} \\times ${N - m} = ${w[1]}$`), pourquoi: `$${b}$ % s'applique aux patients **non diabétiques** : ils sont $${N - m}$, et non $1\\,000$.` },
{ juste: (w) => w[0] + w[1], faux: () => m, dire: (w, f) => (f ? `on divise par le nombre de diabétiques : $${w[2]}$` : `total des infections : $${w[0]} + ${w[1]} = ${w[2]}$`), pourquoi: 'On sait que le patient a une infection : on se place parmi **toutes les infections**, pas parmi les diabétiques.' },
{ juste: (w) => arr(w[0] / w[2], 2), faux: (w) => arr(w[0] / N, 2), dire: (w, f) => (f ? `probabilité cherchée : $${w[0]} \\div 1\\,000 ${eg(w[0] / N, 2)}$` : `probabilité cherchée : $${w[0]} \\div ${w[2]} ${eg(w[0] / w[2], 2)}$`), pourquoi: 'Ce quotient est la probabilité d\'être diabétique **et** infecté. On sait déjà que le patient a une infection : on divise par le nombre total d\'infections, et non par le nombre de patients.' }
],
indice: 'À chaque ligne : à quel groupe de patients s\'applique ce pourcentage ou ce quotient ?', indice2: '$P(D \\mid I) = \\dfrac{\\text{diabétiques infectés}}{\\text{total des infectés}}$.',
controle: `$P(I \\mid D) = ${nb(a / 100)}$, une autre question, donne un autre nombre.`
});
};
const conseilGen = () => {
const n = pick([10, 15, 20, 25, 30, 40, 50]), f = frac(2, 3 * n * 4), cas = Math.random() < 0.6;
if (cas) return ex('Conseil génétique : frère d\'un malade', 'Conditionner par une information clinique', `Une maladie est autosomique récessive. Les deux parents de Léo sont porteurs sains ; Léo a une sœur malade, mais lui est en bonne santé. Sa compagne vient d'une population où une personne sur $${n}$ est porteuse saine.\n\n**Quelle est la probabilité que leur premier enfant soit malade ?**${FI}`, f.t,
'Léo n\'est pas malade : parmi les quatre génotypes possibles à sa naissance, lesquels restent ?', 'Un enfant sain de deux porteurs est porteur avec une probabilité de $\\dfrac{2}{3}$, et non $\\dfrac{1}{2}$.',
`Génotypes équiprobables à la naissance de Léo : un malade, deux porteurs, un non porteur. Il est sain : il reste trois cas, dont deux porteurs, donc $P(\\text{Léo porteur}) = \\dfrac{2}{3}$.\n\nSa compagne est porteuse avec une probabilité de $\\dfrac{1}{${n}}$. Deux porteurs ont un enfant malade avec une probabilité de $\\dfrac{1}{4}$.\n\n$\\dfrac{2}{3} \\times \\dfrac{1}{${n}} \\times \\dfrac{1}{4} = ${f.l}$.`, { placeholder: 'a/b' });
const k = rnd(2, 4), g = frac(3 ** k, 4 ** k);
return ex('Conseil génétique : aucun enfant malade', 'Répéter une épreuve indépendante', `Deux parents sont porteurs sains d'une maladie autosomique récessive.\n\n**Quelle est la probabilité qu'aucun de leurs $${k}$ enfants ne soit malade ?**${FI}`, g.t,
'Pour un enfant, quelle est la probabilité de ne pas être malade ?', 'Les naissances sont indépendantes : on multiplie.',
`Un enfant de deux porteurs est malade avec une probabilité de $\\dfrac{1}{4}$, donc sain avec une probabilité de $\\dfrac{3}{4}$.\n\nPour $${k}$ enfants : $\\left(\\dfrac{3}{4}\\right)^{${k}} = ${g.l} ${eg(0.75 ** k, 2)}$.\n\nAvoir déjà un enfant malade ne protège pas les suivants : le risque reste de $\\dfrac{1}{4}$ à chaque naissance.`, { placeholder: 'a/b' });
};
const jugerGenet = () => {
const k = rnd(2, 4), v = 1 - 0.75 ** k; if (!clair(v, 2)) return jugerGenet();
return juger('Transmission récessive : juger des probabilités', 'Raisonner sur un arbre génétique', `Deux parents en bonne santé sont porteurs sains d'une maladie autosomique récessive. Ils veulent $${k}$ enfants. Les valeurs approchées sont données au centième.`,
() => [
C((y) => `La probabilité qu'au moins un des $${k}$ enfants soit malade est d'environ $${y}$.`, arr(v, 2), [arr(k / 4, 2), arr(0.25 ** k, 2), arr(1 - v, 2)], `$1 - \\left(\\dfrac{3}{4}\\right)^{${k}} \\approx ${nb(arr(v, 2))}$.`),
P('Un enfant en bonne santé de ce couple est porteur sain avec une probabilité de $\\dfrac{2}{3}$.', true, 'Sur les trois génotypes sains équiprobables, deux sont porteurs.'),
P('Un enfant en bonne santé de ce couple est porteur sain avec une probabilité de $\\dfrac{1}{2}$.', false, 'C\'est la probabilité à la naissance. Savoir que l\'enfant est sain élimine un cas sur quatre : il reste $\\dfrac{2}{3}$.'),
P('Si le premier enfant est malade, le deuxième a moins de risque de l\'être.', false, 'Les naissances sont indépendantes : le risque reste de $\\dfrac{1}{4}$.'),
P('Le risque pour un enfant à naître est de $\\dfrac{1}{4}$, que ce soit une fille ou un garçon.', true, 'Le gène est porté par un chromosome non sexuel.'),
P('Si un seul des deux parents était porteur, aucun enfant ne pourrait être malade.', true, 'L\'autre parent transmet toujours un allèle normal.'),
P('Si un des deux parents était malade et l\'autre porteur sain, le risque serait de $\\dfrac{1}{4}$.', false, 'Le parent malade transmet toujours l\'allèle ; l\'autre, une fois sur deux : le risque serait de $\\dfrac{1}{2}$.')
], 'Écris les quatre combinaisons équiprobables d\'allèles transmis.', 'Deux porteurs : $\\dfrac{1}{4}$ malade, $\\dfrac{1}{2}$ porteur sain, $\\dfrac{1}{4}$ non porteur, à chaque naissance.');
};
const porteurs = () => {
const n = pick([20, 25, 30, 40, 50, 60, 100]), v = 2 * (1 / n) * (1 - 1 / n) * 100;
if (!clair(v, 1)) return porteurs();
return ex('Fréquence des porteurs sains', 'Utiliser un modèle de population', `Une maladie autosomique récessive touche une naissance sur $${nb(n * n)}$. Chaque personne reçoit deux allèles, tirés indépendamment ; on note $q$ la fréquence de l'allèle responsable.\n\n**Quel pourcentage de la population est porteur sain (un seul allèle responsable) ?**${calc(1)}`, arr(v, 1),
'Être malade, c\'est recevoir deux fois l\'allèle responsable : que vaut $q^{2}$ ?', 'Porteur sain : l\'allèle vient du père ou de la mère, donc $2q(1 - q)$.',
`$q^{2} = \\dfrac{1}{${nb(n * n)}}$, donc $q = \\dfrac{1}{${n}}$.\n\nPorteurs sains : $2q(1 - q) = 2 \\times \\dfrac{1}{${n}} \\times \\dfrac{${n - 1}}{${n}} ${eg(v / 100, 4)}$, soit environ $${nb(arr(v, 1))}$ %.\n\nLa maladie est rare, mais les porteurs sains ne le sont pas : environ une personne sur $${nb(arr(100 / v))}$.`);
};
const merePorteuse = () => {
const k = rnd(1, 5), a = pick([[1, 2], [1, 4], [2, 3]]), [u, w] = [a[0], (a[1] - a[0]) * 2 ** k], f = frac(u, u + w);
return ex('Une information qui rassure', 'Réviser une probabilité', `Une maladie est portée par le chromosome X. Compte tenu de sa famille, une femme a une probabilité de $\\dfrac{${a[0]}}{${a[1]}}$ d'être porteuse. Si elle l'est, chacun de ses fils est malade avec une probabilité de $\\dfrac{1}{2}$ ; sinon, aucun ne l'est. ${k === 1 ? 'Son fils est' : `Ses $${k}$ fils sont`} en bonne santé.\n\n**Quelle est maintenant la probabilité qu'elle soit porteuse ?**${FI}`, f.t,
`Quelle est la probabilité d'observer ${k === 1 ? 'un fils sain' : `$${k}$ fils sains`} si elle est porteuse ? Et si elle ne l'est pas ?`, 'Compare les deux chemins de l\'arbre qui mènent à l\'observation, puis applique la formule de Bayes.',
`Porteuse et ${k === 1 ? 'fils sain' : `$${k}$ fils sains`} : $\\dfrac{${a[0]}}{${a[1]}} \\times ${k === 1 ? '\\dfrac{1}{2}' : `\\left(\\dfrac{1}{2}\\right)^{${k}}`} = ${frac(a[0], a[1] * 2 ** k).l}$.\n\nNon porteuse et ${k === 1 ? 'fils sain' : 'fils sains'} : $${frac(a[1] - a[0], a[1]).l}$.\n\n$P(\\text{porteuse} \\mid \\text{observation}) = \\dfrac{${u}/${a[1] * 2 ** k}}{${u}/${a[1] * 2 ** k} + ${w}/${a[1] * 2 ** k}} = ${f.l}$.\n\nChaque fils sain diminue la probabilité, sans jamais l'annuler.`, { placeholder: 'a/b' });
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_pass-02'(tier) {
return tire(tier, { 1: [questionnaire, tabCond, niLunNiLautre], 2: [jugerCroise, troisServices, comite], 3: [jugerBayes, ordreInversion, chaineInversion, chaineInversion, conseilGen], 4: [conseilGen, jugerGenet, porteurs, merePorteuse] });
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["pass-02"] = "b33a1a";
