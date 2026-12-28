// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures2nde.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementsLycee.js, js/familles/2N1.js, js/familles/2N2.js, js/familles/2N3.js, js/familles/2N4.js, js/familles/2N5.js, js/familles/2A1.js, js/familles/2A2.js, js/familles/2A3.js, js/familles/2G1.js, js/familles/2G2.js, js/familles/2G3.js, js/familles/2S1.js, js/familles/2S2.js, js/familles/2S3.js, js/familles/2S4.js : ne pas modifier.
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
}
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'2S2': { 1: ['_x2S2loi'], 2: ['_x2S2tc'], 3: ['_x2S2arb', '_x2S2tc'], 4: ['_x2S2tp'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
'use strict';
const L = window.MathsLyceeGenerators;
if (!L) return;
const reg = (ch, tier, name) => {
const t = (L._LYX[ch] = L._LYX[ch] || {});
const list = (t[tier] = t[tier] || []);
if (!list.includes(name)) list.push(name);
};
const RED = 'var(--fig-rouge, #dc2626)';
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_g2Ev(e, ch) {
if (!e.bar) return e.e;
return ch === '1S1' ? `\\overline{${e.e}}` : `\\bar{${e.e}}`;
},
_g2EvSvg(e, x, y, col) {
let s = this._figT(x, y + 5, e.e, { size: 15, weight: 700, fill: col });
if (e.bar) s += this._figL(x - 5.5, y - 9, x + 5.5, y - 9, col, 1.4);
return s;
},
_g2PrSvg(txt, x, y) {
if (txt === '?') return this._figT(x, y + 5, '?', { size: 15, weight: 700, fill: RED });
const m = txt.match(/^(\d+)\/(\d+)$/);
if (!m) return this._figT(x, y + 4.5, txt, { size: 13 });
const w = Math.max(m[1].length, m[2].length) * 7 + 4;
return this._figT(x, y - 3, m[1], { size: 12 }) + this._figL(x - w / 2, y + 1, x + w / 2, y + 1, this._FIG_INK, 1) + this._figT(x, y + 13, m[2], { size: 12 });
},
_g2Tree(lv1, lv2) {
const W = 340;
const fr = lv2.some((b) => b.some((e) => /\//.test(e.p))) || lv1.some((e) => /\//.test(e.p));
const gap = fr ? 40 : 34;
const sep = fr ? 18 : 6;
const nLeaves = lv2.reduce((s, b) => s + b.length, 0);
const H = nLeaves * gap + (lv2.length - 1) * sep + 12;
const r = (v) => Math.round(v * 10) / 10;
const x0 = 14;
const x1 = 160;
const x2 = 312;
let k = 0;
const nodes = lv2.map((b, g) => {
const ys = b.map(() => 6 + gap / 2 + gap * k++ + g * sep);
return { y: (ys[0] + ys[ys.length - 1]) / 2, ys };
});
const y0 = (nodes[0].y + nodes[nodes.length - 1].y) / 2;
const ink = this._FIG_INK;
let s = `<circle cx="${x0}" cy="${r(y0)}" r="3" fill="${ink}"/>`;
const weight = (xa, ya, xb, yb, txt) => {
const len = Math.hypot(xb - xa, yb - ya);
let nx = (yb - ya) / len;
let ny = -(xb - xa) / len;
if (yb > ya) { nx = -nx; ny = -ny; }
const off = /\//.test(txt) ? 17 : 11;
const mx = (xa + xb) / 2;
const my = (ya + yb) / 2;
return this._g2PrSvg(txt, r(mx + nx * off), r(my + ny * off));
};
lv1.forEach((e, i) => {
const n = nodes[i];
s += this._figL(x0 + 3, r(y0), x1 - 13, r(n.y), ink, 1.4);
s += weight(x0 + 3, y0, x1 - 13, n.y, e.p);
s += this._g2EvSvg(e, x1, r(n.y), ink);
lv2[i].forEach((f, j) => {
const y = n.ys[j];
s += this._figL(x1 + 12, r(n.y), x2 - 13, r(y), ink, 1.4);
s += weight(x1 + 12, n.y, x2 - 13, y, f.p);
s += this._g2EvSvg(f, x2, r(y), ink);
});
});
const nm = (e) => (e.bar ? `non ${e.e}` : e.e);
const label = `Arbre pondéré. Branches issues de la racine : ${lv1.map((e) => `${nm(e)} (${e.p})`).join(', ')}. ${lv1.map((e, i) => `Branches issues de ${nm(e)} : ${lv2[i].map((f) => `${nm(f)} (${f.p})`).join(', ')}`).join('. ')}.`;
return this._figWrap(W, H, s, label, 340);
},
_g2Pair(step = 5) {
const a = this.randInt(1, 100 / step - 1) * step;
return [a, 100 - a];
},
_g2TreeData(three, names = ['A', 'B']) {
let first;
if (three) {
let c;
do { c = [this.randInt(2, 6) * 10, this.randInt(1, 5) * 10]; c.push(100 - c[0] - c[1]); } while (c[2] < 10);
first = c.map((v, i) => ({ e: ['A', 'B', 'C'][i], bar: false, c: v }));
} else {
const [a, na] = this._g2Pair(this.randChoice([5, 10]));
first = [{ e: names[0], bar: false, c: a }, { e: names[0], bar: true, c: na }];
}
const S = three ? 'E' : names[1];
const second = first.map(() => { const [b, nb] = this._g2Pair(this.randChoice([5, 10])); return [{ e: S, bar: false, c: b }, { e: S, bar: true, c: nb }]; });
return { lv1: first, lv2: second, S };
},
_g2TreeFig(T, hide = []) {
const h = (lv, i, j) => hide.some((t) => t[0] === lv && t[1] === i && (lv === 1 || t[2] === j));
const txt = (c) => this.decText(c / 100);
return this._g2Tree(T.lv1.map((e, i) => ({ e: e.e, bar: e.bar, p: h(1, i) ? '?' : txt(e.c) })),
T.lv2.map((b, i) => b.map((f, j) => ({ e: f.e, bar: f.bar, p: h(2, i, j) ? '?' : txt(f.c) }))));
},
_g2S2br(tier) {
const three = Math.random() < 0.3;
const T = this._g2TreeData(three);
const lvl = Math.random() < 0.4 ? 1 : 2;
const i = this.randInt(0, T.lv1.length - 1);
const j = this.randInt(0, 1);
const sibs = lvl === 1 ? T.lv1.filter((_, k) => k !== i) : [T.lv2[i][1 - j]];
const v = lvl === 1 ? T.lv1[i].c : T.lv2[i][j].c;
const D = (c) => this.dec(c / 100);
if (T.lv1.some((e, k) => (lvl !== 1 || k !== i) && e.c === v) || T.lv2.some((l, k) => l.some((e, m) => (lvl !== 2 || k !== i || m !== j) && e.c === v))) return this._g2S2br(tier);
const from = lvl === 1 ? 'du point de départ' : `du nœud $${this._g2Ev(T.lv1[i], '2S2')}$`;
return this.makeExact('2S2', tier, 'Branche manquante d\'un arbre pondéré',
'Utiliser la règle des nœuds d\'un arbre pondéré',
`Une expérience aléatoire à deux épreuves est représentée par l'arbre pondéré ci-dessous.\n${this._g2TreeFig(T, [[lvl, i, j]])}Quelle probabilité doit-on inscrire sur la branche marquée d'un point d'interrogation ?`,
this._xd(v / 100),
'La somme des probabilités portées par les branches issues d\'un même nœud est égale à $1$.',
`Repère les autres branches issues ${from} et calcule ce qu'il manque pour atteindre $1$.`,
`Les branches issues ${from} portent des probabilités de somme $1$, donc la probabilité cherchée vaut $1 - ${sibs.map((s) => D(s.c)).join(' - ')} = ${D(v)}$.`,
{ instruction: this._XDEC });
},
_g2S2ch(tier) {
const T = this._g2TreeData(false);
const i = this.randInt(0, 1);
const j = this.randInt(0, 1);
const hide = Math.random() < 0.5 ? [[2, i, j]] : Math.random() < 0.5 ? [[1, i]] : [];
const a = T.lv1[i];
const b = T.lv2[i][j];
const D = (c) => this.dec(c / 100);
const ev = `${this._g2Ev(a, '2S2')} \\cap ${this._g2Ev(b, '2S2')}`;
if (a.c === 50 || b.c === 50 || T.lv2[1 - i][j].c === b.c) return this._g2S2ch(tier);
const res = a.c * b.c;
const miss = hide.length ? (hide[0][0] === 1 ? a : b) : null;
const pre = miss ? `La branche marquée « ? » se complète d'abord : $1 - ${D(100 - miss.c)} = ${D(miss.c)}$. ` : '';
return this.makeExact('2S2', tier, 'Probabilité d\'un chemin lue sur un arbre',
'Multiplier les probabilités le long d\'un chemin',
`Une expérience aléatoire à deux épreuves est représentée par l'arbre pondéré ci-dessous.\n${this._g2TreeFig(T, hide)}Calculer $P(${ev})$.`,
this._xd(res / 10000),
'La probabilité d\'une issue est le produit des probabilités portées par les branches du chemin qui y mène.',
`Suis le chemin qui passe par $${this._g2Ev(a, '2S2')}$ puis par $${this._g2Ev(b, '2S2')}$${miss ? ', après avoir complété la branche manquante (somme égale à $1$ en chaque nœud)' : ''}.`,
`${pre}Le chemin menant à $${ev}$ porte les probabilités $${D(a.c)}$ et $${D(b.c)}$, donc $P(${ev}) = ${D(a.c)} \\times ${D(b.c)} = ${this.dec(res / 10000)}$.`,
{ instruction: this._XDEC });
},
_g2S2tot(tier) {
const three = Math.random() < 0.35;
const T = this._g2TreeData(three);
const bar = Math.random() < 0.35;
const j = bar ? 1 : 0;
const S = { e: T.S, bar };
const Stex = this._g2Ev(S, '2S2');
const k = this.randInt(0, T.lv1.length - 1);
const hide = Math.random() < 0.4 ? [[2, k, j]] : [];
const D = (c) => this.dec(c / 100);
const terms = T.lv1.map((e, i) => [e, T.lv2[i][j]]);
const tot = terms.reduce((s, [e, f]) => s + e.c * f.c, 0);
const pre = hide.length ? `On complète d'abord la branche marquée « ? », issue de $${this._g2Ev(T.lv1[k], '2S2')}$ : $1 - ${D(T.lv2[k][1 - j].c)} = ${D(T.lv2[k][j].c)}$. ` : '';
return this.makeExact('2S2', tier, 'Probabilité d\'un événement lue sur un arbre',
'Additionner les probabilités des chemins qui réalisent un événement',
`Une expérience aléatoire à deux épreuves est représentée par l'arbre pondéré ci-dessous.\n${this._g2TreeFig(T, hide)}**Pour aller plus loin.** Calculer $P(${Stex})$.`,
this._xd(tot / 10000),
`L'événement $${Stex}$ est réalisé par plusieurs chemins : sa probabilité est la somme des probabilités de ces chemins.`,
`Il y a ${T.lv1.length === 3 ? 'trois' : 'deux'} chemins qui mènent à $${Stex}$ ; calcule la probabilité de chacun (produit le long des branches), puis additionne.`,
`${pre}Les chemins menant à $${Stex}$ donnent $P(${Stex}) = ${terms.map(([e, f]) => `${D(e.c)} \\times ${D(f.c)}`).join(' + ')} = ${terms.map(([e, f]) => this.dec(e.c * f.c / 10000)).join(' + ')} = ${this.dec(tot / 10000)}$.`,
{ instruction: this._XDEC });
}
});
reg('2S2', 2, '_g2S2br');
reg('2S2', 3, '_g2S2ch');
reg('2S2', 4, '_g2S2tot');
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const ff = (n, d) => G.formatFraction(n, d);
const qa = (n, d) => G.fracAnswer(n, d);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const FRACTION = '\n\n*Écrire un entier ou une fraction irréductible, par exemple 3/4.*';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_2S2() {
const forme = rnd(1, 3);
let f, fe, ge;
do { f = rnd(10, 18); fe = rnd(3, 8); ge = rnd(3, 14); } while (ge === f - fe || ge === fe || (forme === 2 && f >= fe + ge));
const e = fe + ge, haut = forme === 2 ? f : fe, bas = forme === 1 ? f + ge : forme === 2 ? e : f;
return {
type: 'relations', sujet: 'probabilité conditionnelle', intro: `Un club compte $${f}$ filles, dont $${fe}$ font de l'escalade, et des garçons, dont $${ge}$ font de l'escalade. On choisit au hasard une personne **qui fait de l'escalade**. ${nom()} cherche la probabilité $p$ que ce soit une fille.`, fausse: forme, v: { p: fe / e },
lignes: [
{ t: `$${forme === 1 ? f : fe} + ${ge} = ${forme === 1 ? f + ge : e}$ personnes font de l'escalade.`, c: `${fe}+${ge} = ${forme === 1 ? f + ge : e}` },
{ t: `Parmi elles, il y a $${haut}$ filles.`, c: `${haut} = ${fe}` },
{ t: `La probabilité est $p = ${fr(haut, bas)}$.`, c: `p = ${haut}/${bas}` }],
pourquoi: [`Les $${f}$ filles ne font pas toutes de l'escalade. Les personnes qui en font sont $${fe} + ${ge} = ${e}$.`, `$${f}$ est le nombre de filles du club. Parmi les $${e}$ personnes qui font de l'escalade, il y a seulement $${fe}$ filles.`, `$${fr(fe, f)}$ est la probabilité qu'une **fille** fasse de l'escalade. Ici, on choisit parmi les $${e}$ personnes qui en font.`][forme - 1],
correction: `$p = ${fr(fe, e)}$${G.gcd(fe, e) > 1 ? ` $= ${ff(fe, e)}$` : ''}.`,
demande: `Combien vaut $p$ ?${FRACTION}`, reponse: qa(fe, e), cible: 'p',
indice: 'Parmi qui choisit-on ? Ce nombre va au dénominateur.', indice2: 'Remplis un tableau croisé, puis compare chaque ligne du travail avec lui.'
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const pick = (list) => G.randChoice(list);
const R = (v) => Math.round(v * 100) / 100;
const ff = (n, d) => G.formatFraction(n, d);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const qa = (n, d) => G.fracAnswer(n, d);
const INK = 'var(--text-main, #0f172a)';
const SOFT = 'var(--text-muted, #64748b)';
const BLUE = 'var(--primary, #2563eb)';
const RED = 'var(--fig-rouge, #dc2626)';
const FRACTION = '\n\n*Écrire une fraction irréductible, par exemple 3/4.*';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const rect = (x, y, w, h, fill = 'none', o = {}) => `<rect x="${R(x)}" y="${R(y)}" width="${R(w)}" height="${R(h)}" fill="${fill}" fill-opacity="${o.f || 0.18}" stroke="${o.c || INK}" stroke-width="${o.w || 1.6}"/>`;
const exo = (o) => Object.assign({ type: 'exact' }, o);
const CONTEXTES = [
{ gens: 'personnes', A: 'malades', nA: 'non malades', B: 'test positif', nB: 'test négatif', intro: 'On fait passer un test de dépistage à', q: 'dont le test est positif', cible: 'soit malade', a: [40, 50, 80, 100], pa: [80, 90], pb: [5, 10, 20] },
{ gens: 'messages', A: 'indésirables', nA: 'normaux', B: 'bloqués', nB: 'non bloqués', intro: 'Un filtre examine', q: 'bloqué par le filtre', cible: 'soit indésirable', a: [200, 300, 400], pa: [80, 90, 95], pb: [5, 10] },
{ gens: 'pièces', A: 'défectueuses', nA: 'conformes', B: 'rejetées', nB: 'acceptées', intro: 'Une machine contrôle', q: 'rejetée', cible: 'soit défectueuse', a: [50, 100, 150], pa: [80, 90], pb: [2, 4, 10] }
];
const un = { personnes: 'une personne', messages: 'un message', pièces: 'une pièce' };
const arbreEffectifs = (chapitre, palier) => {
const c = pick(CONTEXTES), N = 1000, a = pick(c.a), b = N - a, x = a * pick(c.pa) / 100, y = b * pick(c.pb) / 100;
if (!Number.isInteger(x) || !Number.isInteger(y)) return arbreEffectifs(chapitre, palier);
const cache = palier === 1 ? pick(['a', 'x', 'y']) : '';
const val = { N, a, b, x, x2: a - x, y, y2: b - y };
const S = (k) => (k === cache ? '?' : String(val[k]));
const box = (cx, cy, n, s, c2) => rect(cx - 50, cy - 17, 100, 38, c2, { f: 0.12 }) + T(cx, cy, n, { s: 15 }) + T(cx, cy + 15, s, { s: 11.5, w: 500 });
const Lk = (x1, y1, x2, y2) => L(x1, y1 + 21, x2, y2 - 17, { c: SOFT, w: 1.6 });
const fig = svg(460, 210, `Arbre d'effectifs. Total : ${N} ${c.gens}. ${c.A} : ${S('a')} ; ${c.nA} : ${S('b')}. Parmi les ${c.A}, ${c.B} : ${S('x')} ; ${c.nB} : ${S('x2')}. Parmi les ${c.nA}, ${c.B} : ${S('y')} ; ${c.nB} : ${S('y2')}.`,
Lk(230, 28, 120, 100) + Lk(230, 28, 340, 100) + Lk(120, 100, 64, 178) + Lk(120, 100, 176, 178) + Lk(340, 100, 284, 178) + Lk(340, 100, 396, 178)
+ box(230, 28, String(N), c.gens, SOFT) + box(120, 100, S('a'), c.A, BLUE) + box(340, 100, S('b'), c.nA, SOFT)
+ box(64, 178, S('x'), c.B, RED) + box(176, 178, S('x2'), c.nB, SOFT) + box(284, 178, S('y'), c.B, RED) + box(396, 178, S('y2'), c.nB, SOFT));
const intro = `${c.intro} $1\\,000$ ${c.gens}. Voici la répartition :${fig}`;
if (palier === 1) {
const ou = { a: [`le total $1\\,000$ et l'effectif $${b}$`, `$1\\,000 - ${b} = ${a}$`], x: [`l'effectif $${a}$ et la case voisine $${a - x}$`, `$${a} - ${a - x} = ${x}$`], y: [`l'effectif $${b}$ et la case voisine $${b - y}$`, `$${b} - ${b - y} = ${y}$`] }[cache];
return exo({
title: 'Compléter un arbre d\'effectifs', skill: 'Organiser des effectifs dans un arbre', statement: `${intro}Quel effectif doit remplacer le point d'interrogation ?`, answer: String(val[cache]),
hint1: 'Chaque case se partage entre les deux cases placées en dessous.', hint2: 'La somme des deux cases du bas donne la case du haut.',
solution: `On utilise ${ou[0]} : ${ou[1]}.`
});
}
return exo({
title: 'Probabilité conditionnelle sur un arbre d\'effectifs', skill: 'Calculer une probabilité conditionnelle à partir d\'effectifs',
statement: `${intro}On choisit au hasard ${un[c.gens]} ${c.q}. Quelle est la probabilité qu'${c.gens === 'messages' ? 'il' : 'elle'} ${c.cible} ?${FRACTION}`, answer: qa(x, x + y),
hint1: `On choisit seulement parmi les ${c.gens} de la catégorie « ${c.B} ». Où sont-${c.gens === 'messages' ? 'ils' : 'elles'} dans l'arbre ?`, hint2: `Additionne les deux cases « ${c.B} » : ce total va au dénominateur.`,
solution: `Catégorie « ${c.B} » : $${x} + ${y} = ${x + y}$ ${c.gens}.\n\nParmi ${c.gens === 'messages' ? 'eux' : 'elles'}, $${x}$ sont ${c.A}.\n\nLa probabilité est $${fr(x, x + y)}$${G.gcd(x, x + y) > 1 ? ` $= ${ff(x, x + y)}$` : ''}, soit environ $${Math.round(100 * x / (x + y))}\\,\\%$. Elle dépend beaucoup du nombre de ${c.nA}, bien plus grand que celui des ${c.A}.`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
schema_2S2(tier) { return tier > 3 ? null : arbreEffectifs('2S2', tier); }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = G.atelier.rnd;
const pick = G.atelier.pick;
const melange = G.atelier.melange;
const cherche = G.atelier.cherche;
const prenom = G.atelier.prenom;
const nb = G.atelier.nb;
const fr = G.atelier.fr;
const frac = G.atelier.frac;
const rep = G.atelier.rep;
const pl = G.atelier.pl;
const IRR = G.atelier.IRR;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const tableau = G.atelier.tableau;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const cercle = G.atelierFigures.cercle;
const T = G.atelierFigures.T;
const arbre = G.atelierTableaux.arbre;
const ar = (x) => Math.round(x * 1e6) / 1e6, dec = (x) => nb(ar(x)), dr = (x) => rep(ar(x));
const irr = (n, d) => `$${frac(n, d)}$${G.gcd(n, d) > 1 ? ` $= ${fr(n, d)}$` : ''}`;
const DECIMAL = '\n\n*Écrire un nombre décimal, sans arrondir.*';
const tous = (l) => new Set(l.map(ar)).size === l.length;
const maj = (s) => s[0].toUpperCase() + s.slice(1);
const uniq = (l) => { const vu = new Set(); return l.map((f) => ({ a: [].concat(f.a).filter((x) => !vu.has(x) && vu.add(x)), m: f.m })).filter((f) => f.a.length); };
const exo = (q) => G.atelier.exo(Object.assign(q, { fautes: uniq(q.fautes) }));
const pc = ([a, b]) => (a < 10 ? rnd(a, b) : 5 * rnd(a / 5, b / 5));
const PHRASES = [
{ un: 'un élève', t: 'élèves', X: 'I', Y: 'S', ix: 'est interne', sx: 'soit interne', gx: 'élèves internes', nx: 'ne soit pas interne', iy: 'fait du sport', sy: 'fasse du sport', gy: 'élèves qui font du sport', ny: 'ne fasse pas de sport' },
{ un: 'un client', t: 'clients', X: 'F', Y: 'L', ix: 'a la carte de fidélité', sx: 'ait la carte de fidélité', gx: 'clients qui ont la carte de fidélité', nx: 'n\'ait pas la carte de fidélité', iy: 'commande en ligne', sy: 'commande en ligne', gy: 'clients qui commandent en ligne', ny: 'ne commande pas en ligne' },
{ un: 'un spectateur', t: 'spectateurs', X: 'J', Y: 'M', ix: 'a moins de 18 ans', sx: 'ait moins de 18 ans', gx: 'spectateurs de moins de 18 ans', nx: 'ait 18 ans ou plus', iy: 'mange du pop-corn', sy: 'mange du pop-corn', gy: 'spectateurs qui mangent du pop-corn', ny: 'ne mange pas de pop-corn' },
{ un: 'un habitant', t: 'habitants', X: 'V', Y: 'T', ix: 'possède un vélo', sx: 'possède un vélo', gx: 'habitants qui possèdent un vélo', nx: 'ne possède pas de vélo', iy: 'prend le tram', sy: 'prenne le tram', gy: 'habitants qui prennent le tram', ny: 'ne prenne pas le tram' }];
const VENNS = [
{ q: 'Une école de musique a interrogé ses adhérents', un: 'un adhérent', X: 'G', Y: 'T', nx: 'Guitare', ny: 'Trompette', ix: 'joue de la guitare', iy: 'joue de la trompette', dx: 'de la guitare', dy: 'de la trompette', v: 'joue', n: 'ne joue ni de la guitare, ni de la trompette' },
{ q: 'Un lycée a relevé les langues étudiées par ses élèves de Seconde, en plus de l\'anglais', un: 'un élève', X: 'E', Y: 'L', nx: 'Espagnol', ny: 'Latin', ix: 'étudie l\'espagnol', iy: 'étudie le latin', dx: 'l\'espagnol', dy: 'le latin', v: 'étudie', n: 'n\'étudie ni l\'espagnol, ni le latin' },
{ q: 'On a demandé à des habitants comment ils se déplacent', un: 'un habitant', X: 'V', Y: 'T', nx: 'Vélo', ny: 'Tram', ix: 'utilise le vélo', iy: 'utilise le tram', dx: 'le vélo', dy: 'le tram', v: 'utilise', n: 'n\'utilise ni le vélo, ni le tram' }];
const venn = (c, a, i, b, o) => fig(`Diagramme de Venn : deux disques qui se coupent dans un rectangle. ${c.nx} seulement : ${a}. Dans les deux disques : ${i}. ${c.ny} seulement : ${b}. Hors des deux disques : ${o}.`,
rect(0, 0, 300, 166, { w: 1.6 }) + cercle(112, 94, 58, { fond: C.bleu, f: 0.16, c: C.bleu, w: 2 }) + cercle(186, 94, 58, { fond: C.orange, f: 0.16, c: C.orange, w: 2 })
+ T(82, 26, c.nx, { t: 14, g: 700, c: C.bleu }) + T(216, 26, c.ny, { t: 14, g: 700, c: C.orange }) + [[86, 99, a], [149, 99, i], [212, 99, b], [274, 152, o]].map(([x, y, n]) => T(x, y, n, { t: 16, g: 700 })).join(''));
const ETAPES = [
{ q: 'Une voyageuse a noté la météo et l\'horaire de son train pendant deux cents jours.', tous: 'tous les jours', X: 'M', Y: 'R', x: 'jours de mauvais temps', nx: 'jours de beau temps', y: 'jours de retard', ny: 'jours sans retard', p: [20, 45], u: [25, 45], v: [5, 9] },
{ q: 'Un joueur analyse ses parties de jeu vidéo.', tous: 'toutes les parties', X: 'F', Y: 'G', x: 'parties en mode facile', nx: 'parties en mode difficile', y: 'parties gagnées', ny: 'parties perdues', p: [35, 80], u: [55, 90], v: [15, 45] },
{ q: 'Une boutique analyse ses commandes.', tous: 'toutes les commandes', X: 'L', Y: 'R', x: 'commandes en ligne', nx: 'commandes en magasin', y: 'commandes remboursées', ny: 'commandes non remboursées', p: [40, 85], u: [10, 25], v: [2, 8] },
{ q: 'Un zoo observe ses visiteurs.', tous: 'tous les visiteurs', X: 'E', Y: 'T', x: 'enfants', nx: 'adultes', y: 'visiteurs qui prennent le petit train', ny: 'visiteurs qui restent à pied', p: [30, 60], u: [55, 85], v: [15, 40] }];
const def = (c) => `On en choisit ${/^tous/.test(c.tous) ? 'un' : 'une'} au hasard. Sur l'arbre, $${c.X}$ correspond aux ${c.x} et $${c.Y}$ aux ${c.y}.`;
const b2 = (x) => String(x / 100).replace('.', ',');
const CROISES = [
{ q: 'Une ville a organisé un vote sur une nouvelle ligne de tram', pop: 'votants', un: 'un votant', X: 'J', Y: 'F', l: ['Moins de 30 ans', '30 ans ou plus'], c: ['Pour', 'Contre'], gx: 'votants de moins de 30 ans', gn: 'votants de 30 ans ou plus', gy: 'votants favorables au tram', ax: 'ont moins de 30 ans', ay: 'sont favorables au tram', dx: 'il a moins de 30 ans', dy: 'il est favorable au tram' },
{ q: 'Un magasin a interrogé ses clients', pop: 'clients', un: 'un client', X: 'L', Y: 'S', l: ['Livrés', 'En magasin'], c: ['Satisfaits', 'Déçus'], gx: 'clients livrés', gn: 'clients servis en magasin', gy: 'clients satisfaits', ax: 'ont été livrés', ay: 'sont satisfaits', dx: 'il a été livré', dy: 'il est satisfait' },
{ q: 'Une salle d\'escalade a suivi ses adhérents pendant un an', pop: 'adhérents', un: 'un adhérent', X: 'R', Y: 'E', l: ['Débutants', 'Confirmés'], c: ['Blessés', 'Non blessés'], gx: 'débutants', gn: 'grimpeurs confirmés', gy: 'adhérents blessés', ax: 'sont débutants', ay: 'se sont blessés', dx: 'il est débutant', dy: 'il s\'est blessé', rare: 1 }];
const croise = (c, [a, b, e, d]) => tableau([['', ...c.c, 'Total'], [`**${c.l[0]}**`, a, b, a + b].map((x, i) => (i ? `$${x}$` : x)), [`**${c.l[1]}**`, e, d, e + d].map((x, i) => (i ? `$${x}$` : x)), ['**Total**', a + e, b + d, a + b + e + d].map((x, i) => (i ? `$${x}$` : x))]);
const cases = (c) => (c.rare ? [rnd(4, 18), rnd(30, 90), rnd(4, 18), rnd(30, 90)] : [0, 0, 0, 0].map(() => rnd(12, 95)));
const sansFig = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ');
const lab = (q) => (q.statement.match(/aria-label="([^"]*)"/) || ['', ''])[1];
const val = (s) => Number(String(s).replace(/\\,|[$\s]/g, '').replace(/\{,\}/g, '.').replace(',', '.'));
const lignes = (q) => q.statement.split('\n').filter((l) => /^\s*\|.*\$/.test(l) && !/-{3}/.test(l)).map((l) => l.split('|').slice(1, -1).map((x) => x.trim()));
const lireArbre = (q) => {
const s = lab(q), prob = (t) => [...t.matchAll(/(non [A-Z]|[A-Z]) \(([\d,?]+)\)/g)].map((m) => [m[1], m[2] === '?' ? null : val(m[2])]), comble = (l) => l.map(([n, p]) => [n, p === null ? ar(1 - l.reduce((t, x) => t + (x[1] || 0), 0)) : p]);
const niveaux = s.split('Branches issues de ').slice(1).map((t) => [t.match(/^(la racine|non [A-Z]|[A-Z])/)[1], prob(t)]);
return { brut: niveaux.flatMap(([, l]) => l.map((x) => x[1])).filter((x) => x !== null), r: comble(niveaux[0][1]), s: Object.fromEntries(niveaux.slice(1).map(([n, l]) => [n, Object.fromEntries(comble(l))])) };
};
const nomEv = (s) => (/bar|overline/.test(s) ? `non ${s.match(/[A-Z]/)[0]}` : s.match(/[A-Z]/)[0]);
const AUTRE = 'Vérifie ta réponse avec l\'égalité $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$ : remplace chaque terme par sa valeur. Les deux membres doivent être égaux.';
const PARMI = 'Tu as divisé par l\'effectif total. Ici, on choisit seulement dans un groupe : c\'est l\'effectif de ce groupe qui va au dénominateur.';
const SENS = 'Tu as inversé les deux événements. Le groupe déjà connu est en indice : c\'est son effectif qui va au dénominateur.';
const NEG = 'Une probabilité est toujours comprise entre $0$ et $1$ : un nombre négatif est impossible.';
const relire = (q, o) => {
const F = (a, b) => (b > 0 && a >= 0 ? [o.fraction(a, b)] : []), D = (x) => o.decimal(x, 6), txt = sansFig(q), N = o.nombres(txt), garde = (l) => l.filter((f) => [].concat(f.a).length);
switch (q.title) {
case 'Équiprobabilité': {
const [r, b, v = 0] = N, t = r + b + v, k = /soit rouge/.test(txt) ? r : b;
return [
{ a: F(k, t - k), m: 'Tu as divisé par le nombre des autres boules. Au dénominateur, on met **toutes** les boules, y compris celles de la couleur cherchée.' },
{ a: F(t - k, t), m: 'C\'est la probabilité de l\'événement contraire : tirer une autre couleur. Relis la couleur demandée.' },
{ a: F(1, t), m: 'C\'est la probabilité de tirer une boule précise. Combien de boules ont la couleur demandée ?' },
{ a: F(1, v ? 3 : 2), m: 'Tu as compté les couleurs, et non les boules. Les couleurs n\'ont pas la même probabilité : ce sont les boules qui sont équiprobables.' },
{ a: /./, m: 'Compte les boules de la couleur demandée, puis toutes les boules de l\'urne. La probabilité est le premier nombre divisé par le second.' }
];
}
case 'Événement contraire': {
if (/deux lancers/.test(txt)) return [
{ a: '1/36', m: 'C\'est la probabilité d\'obtenir deux fois $6$. « Au moins une fois » comprend aussi les cas avec un seul $6$.' },
{ a: '25/36', m: 'C\'est la probabilité de n\'obtenir aucun $6$. Que faut-il faire pour passer à l\'événement contraire ?' },
{ a: '1/3', m: 'Tu as additionné $\\frac{1}{6} + \\frac{1}{6}$. Le cas où les deux dés donnent $6$ est alors compté deux fois.' }];
const p = N[0];
return [
{ a: D(-p), m: NEG },
{ a: D(p), m: 'Tu as recopié $P(A)$. L\'événement contraire se réalise quand $A$ ne se réalise pas : leurs deux probabilités ont une somme connue.' },
{ a: /./, m: 'Ajoute ta réponse à $P(A)$ : la somme des probabilités de deux événements contraires doit valoir exactement $1$.' }];
}
case 'Probabilité d\'une issue manquante': {
const l = lignes(q).pop().slice(1).filter((x) => /\d/.test(x)).map(val), s = ar(l.reduce((x, y) => x + y, 0));
return [
{ a: D(s), m: 'C\'est la somme des probabilités déjà connues. Il reste à voir ce qui manque pour atteindre $1$.' },
{ a: [o.fraction(1, l.length + 1), D(1 / (l.length + 1))], m: 'Tu as fait comme si les issues étaient équiprobables. Le tableau montre que ce n\'est pas le cas.' },
{ a: D(s / l.length), m: 'Tu as calculé la moyenne des probabilités connues. C\'est la somme de toutes les probabilités, $p$ compris, qui est connue.' }];
}
case 'Compléter un arbre d\'effectifs': {
const n = [...lab(q).matchAll(/: (\d+|\?)/g)].slice(1).map((m) => (m[1] === '?' ? null : +m[1])), t = 1000, [x, y, a, b, c, d] = n, i = n.indexOf(null);
const [mere, soeur] = [[t, y], [t, x], [x, b], [x, a], [y, d], [y, c]][i];
return garde([
{ a: i > 1 ? [String(t - soeur)] : [], m: 'Tu es parti de l\'effectif total. La case cherchée est issue d\'une autre case, placée juste au-dessus : c\'est elle qui se partage en deux.' },
{ a: String(mere + soeur), m: 'Tu as additionné la case du haut et sa voisine. La case du haut contient déjà les deux cases placées en dessous.' },
{ a: [String(mere / 2)], m: 'Le partage ne se fait pas toujours en deux parts égales. Utilise la case voisine, dont l\'effectif est donné.' },
{ a: n.filter((k) => k !== null).map(String), m: 'Cet effectif est déjà écrit ailleurs dans l\'arbre. Repère la case du dessus et la case voisine de « ? », puis complète.' }]);
}
case 'Branche manquante d\'un arbre pondéré': {
const A = lireArbre(q), l = lab(q).split('Branches issues de ').filter((s) => !s.includes('?')).flatMap((s) => [...s.matchAll(/\(([\d,]+)\)/g)].map((m) => m[1]));
return [
{ a: A.brut.map(D), m: 'Cette probabilité est déjà écrite sur une autre branche. Regarde les branches qui partent du même nœud que « ? » : quelle doit être leur somme ?' },
{ a: l.map((x) => D(1 - val(x))), m: 'Tu as complété à $1$ avec une branche d\'un autre nœud. On n\'additionne que les branches qui partent du même point que « ? ».' },
{ a: [D(1 / 2), D(1 / 3)], m: 'Les branches d\'un nœud ne sont pas forcément équiprobables. Utilise les probabilités déjà écrites à côté.' }];
}
case 'Formule de la réunion de probabilités': case 'Probabilité d\'une réunion': case 'Probabilité d\'une intersection': {
const [a, b, c] = N.slice(0, 3), U = !/intersection/.test(q.title), P = D(a * b);
return U ? [
{ a: D(a + b), m: 'Tu as additionné $P(A)$ et $P(B)$ : les issues communes à $A$ et $B$ sont comptées deux fois.' },
{ a: D(a + b + c), m: 'Tu as ajouté l\'intersection. Elle est déjà comptée dans $P(A)$ et aussi dans $P(B)$ : il faut l\'enlever une fois.' },
{ a: D(c), m: 'Tu as recopié $P(A \\cap B)$, la probabilité que les deux se réalisent. Ici, on veut au moins l\'un des deux.' },
{ a: [P], m: 'Tu as multiplié $P(A)$ par $P(B)$. Pour une réunion, on additionne, puis on corrige ce qui a été compté deux fois.' },
{ a: D(a + b - 2 * c), m: 'Tu as retiré deux fois l\'intersection. Une issue commune doit rester comptée une fois.' },
{ a: /./, m: AUTRE }] : [
{ a: D(a + b), m: 'Tu as additionné $P(A)$ et $P(B)$. Compare cette somme avec $P(A \\cup B)$ : d\'où vient la différence ?' },
{ a: [P, D(Math.round(a * b * 100) / 100)], m: 'Tu as multiplié $P(A)$ par $P(B)$. Rien ne permet de le faire ici : utilise la formule de la réunion.' },
{ a: D(c - a), m: 'C\'est la probabilité que $B$ se réalise sans $A$. On cherche celle de $A$ et $B$ à la fois.' },
{ a: D(c - b), m: 'C\'est la probabilité que $A$ se réalise sans $B$. On cherche celle de $A$ et $B$ à la fois.' },
{ a: D(1 - c), m: 'C\'est la probabilité que ni $A$ ni $B$ ne se réalise. Relis le symbole $\\cap$.' },
{ a: /./, m: AUTRE }];
}
case 'Réunion d\'événements dans un club': return [
{ a: '0,2', m: 'C\'est la probabilité de pratiquer les deux sports. On cherche les membres qui n\'en pratiquent aucun.' },
{ a: '0,3', m: 'C\'est la probabilité de faire de la natation sans tennis. On cherche les membres qui ne font ni l\'un ni l\'autre.' },
{ a: '0,4', m: 'C\'est la probabilité de ne pas faire de tennis. Parmi ces membres, certains font de la natation.' }];
case 'Tableau croisé et probabilité conditionnelle': case 'Tableau croisé à compléter': case 'Probabilité conditionnelle dans un tableau croisé': {
const redige = /300/.test(txt) && /théâtre/.test(txt), t = lignes(q).slice(-3).map((l) => l.slice(1).map((x) => (/\d/.test(x) ? val(x) : null)));
const n = t[2][2], a = t[0][0], sx = t[0][2], sy = t[2][0], b = sx - a, c = sy - a, d = n - sx - c, nx = n - sx, ny = n - sy, vis = (q.statement.split('Calculer').pop().match(/P(_\{[^(]*\}|_[A-Z])?\(/) || ['', ''])[1] || '';
if (/overline/.test(vis)) {
const L = /\{F\}|\{L\}/.test(vis), k = L ? c : b, g = L ? nx : ny;
return [
{ a: F(k, L ? sy : sx), m: SENS }, { a: F(k, n), m: PARMI },
{ a: F(a, L ? sx : sy), m: 'Tu as oublié la barre : l\'indice est un événement **contraire**. Change de ligne ou de colonne dans le tableau.' },
{ a: F(d, g), m: 'Le groupe est le bon, mais pas la case : relis l\'événement écrit entre les parenthèses.' },
{ a: F(g, n), m: 'C\'est la probabilité du groupe lui-même. On choisit déjà dans ce groupe : quelle part de ses membres convient ?' }];
}
const [L, inter] = redige ? [true, false] : [/\{?[FL]\}?$/.test(vis.replace(/[{}_]/g, '')), !vis], tot = inter ? n : L ? sx : sy;
return inter ? [
{ a: [...F(a, sx), ...F(a, sy)], m: 'Tu as divisé par le total d\'une ligne ou d\'une colonne. Ici, il n\'y a pas d\'indice : on choisit parmi toutes les personnes.' },
{ a: F(sx + sy - a, n), m: 'C\'est la probabilité de la réunion, « l\'un ou l\'autre ». Le symbole $\\cap$ se lit « et ».' },
{ a: [...F(sx, n), ...F(sy, n)], m: 'C\'est la probabilité d\'un seul des deux événements. On cherche les personnes qui réalisent les deux à la fois.' }] : [
{ a: F(a, L ? sy : sx), m: SENS }, { a: F(a, n), m: PARMI },
{ a: F(tot - a, tot), m: 'Le groupe est le bon, mais pas la case : relis l\'événement écrit entre les parenthèses.' },
{ a: F(tot, n), m: 'C\'est la probabilité du groupe lui-même. On choisit déjà dans ce groupe : quelle part de ses membres convient ?' },
{ a: F(a, tot - a), m: 'Tu as divisé une case par la case voisine. Au dénominateur, il faut le total du groupe.' }];
}
case 'Probabilité conditionnelle sur un arbre d\'effectifs': {
const [x, , a, b, c, d] = [...lab(q).matchAll(/: (\d+)/g)].map((m) => +m[1]).slice(1);
return [
{ a: F(a, x), m: 'Tu es resté sur une seule branche de l\'arbre. Relis dans quelle catégorie on choisit : elle apparaît à deux endroits en bas de l\'arbre.' },
{ a: F(a, 1000), m: PARMI },
{ a: F(c, a + c), m: 'Le dénominateur est le bon, mais tu as pris l\'autre case de cette catégorie. Relis la fin de la question.' },
{ a: [...F(a, c), ...F(c, a)], m: 'Tu as divisé une case par l\'autre. Au dénominateur, il faut le total de la catégorie dans laquelle on choisit.' },
{ a: F(a + c, 1000), m: 'C\'est la probabilité de tomber dans cette catégorie. On y est déjà : quelle part de ses membres convient ?' },
{ a: F(b, b + d), m: 'Tu as pris l\'autre catégorie du bas de l\'arbre. Relis dans laquelle on choisit.' }];
}
case 'Trouver l\'erreur : probabilité conditionnelle':
return [{ a: /./, m: 'Pour chaque ligne, demande-toi de quel groupe elle parle : les filles, ou les personnes qui font de l\'escalade ? Compare avec l\'énoncé.' }];
case 'Corriger l\'erreur : probabilité conditionnelle': {
const [f, a, g] = N;
return [
{ a: F(a, f), m: 'C\'est la probabilité qu\'une fille fasse de l\'escalade. Ici, on choisit parmi les personnes qui font de l\'escalade.' },
{ a: F(g, a + g), m: 'C\'est la probabilité que la personne choisie soit un garçon. On demande une fille.' },
{ a: F(a, f + g), m: 'Ton dénominateur compte des filles qui ne font pas d\'escalade. Garde seulement les personnes parmi lesquelles on choisit.' },
{ a: F(f, a + g), m: 'Ton numérateur compte des filles qui ne font pas d\'escalade. Garde seulement les filles parmi lesquelles on choisit.' },
{ a: [...F(a, g), ...F(g, a)], m: 'Tu as comparé les filles aux garçons. Au dénominateur, il faut toutes les personnes qui font de l\'escalade.' }];
}
case 'Probabilité d\'un chemin lue sur un arbre': case 'Arbre pondéré : probabilité d\'un chemin': {
const ev = q.statement.split('Calculer').pop().split('\\cap'); let p, u, w, z;
if (/lue/.test(q.title)) { const A = lireArbre(q), x = nomEv(ev[0].slice(ev[0].indexOf('('))), y = nomEv(ev[1]); p = Object.fromEntries(A.r)[x]; u = A.s[x][y]; w = A.s[Object.keys(A.s).find((k) => k !== x)][y]; z = ar(1 - u); } else { const bar = /bar/.test(ev[0]); p = bar ? 1 - N[0] : N[0]; u = bar ? N[2] : N[1]; w = bar ? N[1] : N[2]; z = ar(1 - u); }
return [
{ a: D(u), m: 'Tu as lu seulement la dernière branche. C\'est une probabilité conditionnelle : elle suppose le début du chemin déjà réalisé.' },
{ a: D(p), m: 'Tu as lu seulement la première branche. Le chemin en comporte deux : il faut utiliser les deux probabilités.' },
{ a: D(p + u), m: 'Tu as additionné les deux branches. Le long d\'un chemin, on multiplie les probabilités.' },
{ a: D((1 - p) * u), m: 'La première branche n\'est pas la bonne : vérifie si le premier événement porte une barre.' },
{ a: [D(p * w), D((1 - p) * w)], m: 'La seconde branche doit partir du premier événement du chemin. Tu as pris celle de l\'autre nœud.' },
{ a: D(p * z), m: 'La dernière branche n\'est pas la bonne : vérifie si le second événement porte une barre.' }];
}
case 'Intersection d\'événements': case 'Réunion d\'événements': {
const [n] = N, m = o.nombres(txt.split('multiple de')[1])[0], k = o.nombres(txt.split('égal à')[1])[0], tout = Array.from({ length: n }, (_, i) => i + 1), A = tout.filter((x) => x % m === 0), B = tout.filter((x) => x >= k), i = A.filter((x) => x >= k).length, U = /Réunion/.test(q.title), u = A.length + B.length - i;
return [
...(U ? [{ a: F(A.length + B.length, n), m: 'Tu as ajouté le nombre d\'issues de $A$ et celui de $B$ : les issues communes sont comptées deux fois.' }, { a: F(i, n), m: 'C\'est la probabilité de l\'intersection. Le symbole $\\cup$ se lit « ou » : au moins l\'un des deux événements.' }]
: [{ a: F(u, n), m: 'C\'est la probabilité de la réunion. Le symbole $\\cap$ se lit « et » : l\'issue doit être dans les deux listes.' }, { a: F(A.length * B.length, n * n), m: 'Tu as multiplié $P(A)$ par $P(B)$. Écris plutôt les deux listes et repère les issues communes.' }]),
{ a: F(A.length, n), m: 'C\'est la probabilité de $A$ seul. Il faut aussi tenir compte de $B$.' }, { a: F(B.length, n), m: 'C\'est la probabilité de $B$ seul. Il faut aussi tenir compte de $A$.' },
{ a: /./, m: `Écris la liste des issues de $A$ et celle de $B$, de $1$ à $${n}$, puis compte à nouveau. Le nombre $${k}$ est-il dans la liste de $B$ ?` }];
}
case 'Probabilité d\'un événement lue sur un arbre': {
const A = lireArbre(q), y = nomEv(q.statement.split('Calculer').pop().match(/\((.*?)\)/)[1]), ch = A.r.map(([x, p]) => [p, A.s[x][y]]), s = ch.reduce((t, [p, u]) => t + p * u, 0);
return [
{ a: ch.map(([p, u]) => D(p * u)), m: 'C\'est la probabilité d\'un seul chemin. L\'événement est réalisé par d\'autres chemins : ajoute leurs probabilités.' },
{ a: D(1 - s), m: 'C\'est la probabilité de l\'événement contraire. Vérifie la fin de chaque chemin que tu as suivi.' },
{ a: D(ch.reduce((t, [, u]) => t + u, 0)), m: 'Tu as additionné les dernières branches. Multiplie d\'abord chacune par la branche qui la précède.' },
{ a: D(ch.reduce((t, [, u]) => t + u, 0) / ch.length), m: 'Tu as fait la moyenne des dernières branches. Les premières branches n\'ont pas toutes la même probabilité : il faut en tenir compte.' }];
}
case 'Arbre à deux épreuves': {
const [r, b] = N, t = r + b, R = /avec remise/.test(txt), e = { rouge: r, bleue: b }, coul = [...txt.split('Quelle').pop().split('Sachant').pop().matchAll(/(rouge|bleue)/g)].map((m) => m[1]), t2 = R ? t : t - 1, k = (c, d, av) => (av || c !== d ? e[d] : e[d] - 1);
const OUBLI = R ? 'Tu as enlevé la première boule. Avec remise, on la remet dans l\'urne avant le second tirage.' : 'Tu as laissé la première boule dans l\'urne. Sans remise, il y a une boule de moins au second tirage.', a2 = R ? t - 1 : t;
if (/Sachant/.test(txt)) {
const [c, d] = [txt.match(/tirée est (rouge|bleue)/)[1], txt.match(/seconde soit (rouge|bleue)/)[1]], x = k(c, d, R);
return [
{ a: F(e[c] * x, t * t2), m: 'Tu as multiplié par la probabilité du premier tirage. Ce tirage est déjà connu : seule la seconde branche compte.' },
{ a: F(k(c, d, !R), a2), m: OUBLI }, { a: F(e[c], t), m: 'C\'est la probabilité du premier tirage. Il est déjà fait : on s\'intéresse au second.' },
{ a: F(t2 - x, t2), m: 'C\'est la probabilité de tirer l\'autre couleur au second tirage. Relis la question.' },
{ a: /./, m: 'Fais la liste des boules présentes dans l\'urne juste avant le second tirage : combien en tout, et combien de la couleur demandée ?' }];
}
if (/au moins une/.test(txt)) {
const d = coul[0], c = d === 'rouge' ? 'bleue' : 'rouge', x = e[c] * k(c, c, R);
return [
{ a: F(x, t * t2), m: 'C\'est la probabilité de l\'événement contraire : aucune boule de la couleur voulue. Il reste une étape.' },
{ a: F(t * a2 - e[c] * k(c, c, !R), t * a2), m: OUBLI }, { a: F(e[d], t), m: 'C\'est la probabilité au premier tirage seulement. La couleur voulue peut aussi sortir au second.' },
{ a: F(e[d] * k(d, d, R), t * t2), m: 'C\'est la probabilité d\'obtenir deux fois cette couleur. « Au moins une » comprend aussi les tirages qui n\'en donnent qu\'une.' },
{ a: /./, m: 'Reprends par l\'événement contraire : écris les deux branches du chemin qui n\'a aucune boule de la couleur voulue, puis multiplie-les.' }];
}
const deux = /obtenir deux/.test(txt), c = coul[0], d = deux ? c : coul[1], x = k(c, d, R);
return [
{ a: F(e[c] * k(c, d, !R), t * a2), m: OUBLI }, { a: F(e[c] * t2 + x * t, t * t2), m: 'Tu as additionné les deux branches. Le long d\'un chemin, on multiplie les probabilités.' },
{ a: F(e[c], t), m: 'C\'est la probabilité du premier tirage seulement. Il faut continuer le chemin jusqu\'au second.' }, { a: F(x, t2), m: 'C\'est la seconde branche seule. Il faut aussi tenir compte du premier tirage.' },
{ a: F(t * t2 - e[c] * x, t * t2), m: 'C\'est la probabilité de l\'événement contraire. Relis la question.' },
{ a: /./, m: 'Écris les deux branches du chemin demandé, en comptant les boules présentes avant chaque tirage. Multiplie ensuite les deux fractions.' }];
}
case 'Test de dépistage : faux positifs': case 'Test de dépistage : faux négatifs': {
const [p, se, sp] = N, M = 100 * p, S = 10000 - M, vp = M * se / 100, fp = S * (100 - sp) / 100, fn = M - vp, vn = S - fp, neg = /négatifs/.test(q.title), sain = /ne soit pas malade/.test(txt), k = neg ? fn : sain ? fp : vp, g = neg ? fn + vn : vp + fp;
return [
{ a: F(g - k, g), m: 'Le dénominateur est le bon, mais tu as compté l\'autre groupe de personnes. Relis la fin de la question.' },
{ a: F(k, sain ? S : M), m: `Tu as divisé par le nombre de ${sain ? 'non-malades' : 'malades'}. On choisit parmi les personnes dont on connaît le résultat du test.` },
{ a: F(k, 10000), m: 'Tu as divisé par $10\\,000$. On ne choisit pas parmi toute la population : le résultat du test est déjà connu.' },
{ a: F(g, 10000), m: 'C\'est la probabilité d\'obtenir ce résultat au test. Il est déjà connu : on cherche si la personne est malade ou non.' },
{ a: F(M, 10000), m: 'C\'est la part de malades dans toute la population. Le résultat du test apporte une information : il faut l\'utiliser.' }];
}
case 'Inverser une probabilité conditionnelle': return [
{ a: '0,3', m: 'C\'est $P(A \\cap B)$. Il reste à diviser par la probabilité de l\'événement déjà connu.' },
{ a: '0,75', m: 'C\'est $P_A(B)$, déjà donné dans l\'énoncé. On demande $P_B(A)$ : l\'événement connu n\'est plus le même.' },
{ a: '0,2', m: 'Tu as multiplié $P(A)$ par $P(B)$. Rien ne permet de le faire : calcule d\'abord $P(A \\cap B)$ avec $P_A(B)$.' }];
case 'Événements incompatibles et partition': return [
{ a: /emptyset/, m: 'C\'est bien la définition de deux événements incompatibles. Mais avec ces probabilités, est-ce possible ? Calcule alors $P(A \\cup B)$.' },
{ a: /100/, m: 'Le nombre d\'issues ne change rien : la probabilité d\'un événement ne peut jamais dépasser $1$. Calcule $P(A \\cup B)$ dans ce cas.' },
{ a: /savoir/, m: 'On peut conclure. Suppose les événements incompatibles et calcule $P(A \\cup B)$ : que remarques-tu ?' }];
}
return [];
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_2S2(q, o) { return uniq(relire(q, o)); },
familles_2S2() {
return {
1: [
() => {
let c = pick(PHRASES); if (rnd(0, 1)) c = { un: c.un, t: c.t, X: c.Y, Y: c.X, ix: c.iy, sx: c.sy, gx: c.gy, nx: c.ny, iy: c.ix, sy: c.sx, gy: c.gx, ny: c.nx };
const { X, Y } = c, k = pick([0, 0, 1, 1, 2, 3, 4]);
const N = { xy: `$P_{${X}}(${Y})$`, yx: `$P_{${Y}}(${X})$`, et: `$P(${X} \\cap ${Y})$`, ou: `$P(${X} \\cup ${Y})$`, y: `$P(${Y})$`, ne: `$P(\\overline{${X}} \\cap ${Y})$`, nc: `$P_{\\overline{${X}}}(${Y})$`, nu: `$P(\\overline{${X} \\cap ${Y}})$` };
const M = {
xy: `Cette notation suppose que l'on connaît déjà $${X}$, écrit en indice. Est-ce bien ce que dit la phrase ?`, yx: `Cette notation suppose que l'on connaît déjà $${Y}$, écrit en indice. Est-ce bien ce que dit la phrase ?`,
et: `Le symbole $\\cap$ se lit « et » : on choisit parmi tous les ${c.t}, et les deux événements se réalisent. Compare avec la phrase.`, ou: 'Le symbole $\\cup$ se lit « ou » : un seul des deux événements suffit. Compare avec la phrase.',
y: `Cette notation ne parle pas du tout de $${X}$. La phrase utilise pourtant les deux événements.`, nc: `L'indice indique ce que l'on sait déjà. Ici, on choisit parmi tous les ${c.t}, sans rien savoir.`,
nu: 'La barre couvre toute l\'intersection : cela veut dire « pas les deux à la fois ». Ici, sur quel événement porte le contraire ?'
};
const [phrase, bon, faux, pourquoi] = [
[`On choisit ${c.un} au hasard **parmi les ${c.gx}**. On cherche la probabilité qu'il ${c.sy}.`, 'xy', ['yx', 'et', 'y'], `On choisit parmi les ${c.gx} : $${X}$ est connu, il s'écrit en indice.`],
[`On choisit ${c.un} au hasard, et on apprend qu'il ${c.ix}. On cherche la probabilité qu'il ${c.sy}.`, 'xy', ['yx', 'et', 'y'], `On sait que $${X}$ est réalisé : il s'écrit en indice.`],
[`On choisit ${c.un} au hasard. On cherche la probabilité qu'il ${c.sx} et qu'il ${c.sy}.`, 'et', ['xy', 'ou', 'yx'], `On ne sait rien d'avance, et les deux événements doivent se réaliser : c'est une intersection.`],
[`On choisit ${c.un} au hasard. On cherche la probabilité qu'il ${c.sx} ou qu'il ${c.sy}.`, 'ou', ['et', 'xy', 'yx'], 'Au moins un des deux événements doit se réaliser : c\'est une réunion.'],
[`On choisit ${c.un} au hasard. On cherche la probabilité qu'il ${c.sy} et qu'il ${c.nx}.`, 'ne', ['nc', 'et', 'nu'], `On ne sait rien d'avance. $${Y}$ doit se réaliser, et $${X}$ non : c'est l'intersection de $${Y}$ et du contraire de $${X}$.`]][k];
return qcm({
title: 'De la phrase à la notation', skill: 'Traduire une phrase avec $\\cap$, $\\cup$ et $P_A(B)$',
statement: `On note $${X}$ : « il ${c.ix} » et $${Y}$ : « il ${c.iy} ».\n\n${phrase}\n\nQuelle notation convient ?`, bon: N[bon], faux: faux.map((f) => [N[f], M[f]]),
hint1: 'Avant de tirer au sort, connaît-on déjà quelque chose sur la personne choisie ?', hint2: 'Ce que l\'on sait s\'écrit en indice. Sans indice, on choisit parmi tout le monde ; « et » se note $\\cap$, « ou » se note $\\cup$.',
solution: `${pourquoi}\n\nLa probabilité cherchée est ${N[bon]}.`
});
},
() => {
const c = pick(VENNS), k = rnd(0, 4);
const [a, i, b, o] = cherche(() => [rnd(6, 24), rnd(3, 14), rnd(6, 24), rnd(5, 30)], ([x, y, z, t]) => { const n = x + y + z + t; return new Set([x, y, z, t, x + y, z + y, x + y + z, x + z, n - x, n - x - y]).size === 10; }), n = a + i + b + o;
const Q = [
[`$${c.X}$ : « il ${c.ix} »`, `P(${c.X})`, a + i, `Le disque « ${c.nx} » contient $${a} + ${i} = ${a + i}$ personnes`],
[`$${c.X}$ : « il ${c.ix} » et $${c.Y}$ : « il ${c.iy} »`, `P(${c.X} \\cap ${c.Y})`, i, `La partie commune aux deux disques contient $${i}$ personnes`],
[`$${c.X}$ : « il ${c.ix} » et $${c.Y}$ : « il ${c.iy} »`, `P(${c.X} \\cup ${c.Y})`, a + i + b, `Les deux disques réunis contiennent $${a} + ${i} + ${b} = ${a + i + b}$ personnes`],
[`$${c.X}$ : « il ${c.ix} » et $${c.Y}$ : « il ${c.iy} »`, `P(${c.X} \\cap \\overline{${c.Y}})`, a, `Dans le disque « ${c.nx} », mais hors du disque « ${c.ny} », il y a $${a}$ personnes`],
[`$N$ : « il ${c.n} »`, 'P(N)', o, `Hors des deux disques, il y a $${o}$ personnes`]][k];
const M = [[a, k ? `Tu as compté ceux qui sont dans le disque « ${c.nx} », mais pas dans l'autre. Relis l'événement demandé.` : `Tu as compté ceux qui sont dans le disque « ${c.nx} » seulement. La partie commune fait aussi partie de ce disque.`], [i, 'C\'est la partie commune : les personnes qui sont dans les deux disques à la fois. Relis l\'événement demandé.'],
[a + i, `Tu as compté tout le disque « ${c.nx} », et lui seul. Relis l'événement, puis cherche sur le dessin toutes les personnes qui le réalisent.`], [a + b, 'Tu as additionné les deux parties extérieures des disques. Que fais-tu de la partie commune ?'], [a + i + b, 'Tu as compté tous ceux qui sont dans au moins un des deux disques. Relis l\'événement demandé.'], [n - a - i, `Tu as compté ceux qui ne sont pas dans le disque « ${c.nx} ». Relis l'événement demandé.`]];
return exo({
title: 'Lire un diagramme de Venn', skill: 'Lire une intersection, une réunion ou un contraire sur un diagramme',
statement: `${c.q}. Les nombres sont des effectifs.${venn(c, a, i, b, o)}On choisit ${c.un} au hasard. On note ${Q[0]}. Calculer $${Q[1]}$.${IRR}`, answer: rep(Q[2], n),
hint1: 'Quelle partie du dessin correspond à cet événement ?', hint2: `Il y a $${n}$ personnes en tout, y compris celles qui sont hors des disques.`,
solution: `${Q[3]}.\n\nIl y a $${a} + ${i} + ${b} + ${o} = ${n}$ personnes en tout.\n\nLa probabilité est ${irr(Q[2], n)}.`,
fautes: [...(k === 4 ? [] : [{ a: rep(Q[2], a + i + b), m: 'Ton dénominateur oublie les personnes placées hors des deux disques. On choisit parmi tout le monde.' }]), ...M.filter(([x]) => x !== Q[2]).map(([x, m]) => ({ a: rep(x, n), m }))]
});
},
() => {
const c = pick(ETAPES), nv = pick([1, 2, 2]);
const t = cherche(() => { const p = pc(c.p), u = pc(c.u), v = pc(c.v), i = rnd(0, 1), j = rnd(0, 1), px = i ? 100 - p : p, y = [u, v][i], k = nv === 1 ? px : (j ? 100 - y : y); return { p, u, v, i, j, k }; }, ({ p, u, v, i, j, k }) => {
if ([p, 100 - p, u, 100 - u, v, 100 - v].filter((x) => x === k).length !== 1) return false;
const X = [p, 100 - p], cond = (a, b) => (b ? 100 - [u, v][a] : [u, v][a]), et = X[i] * cond(i, j) / 100, y = X[0] * cond(0, j) / 100 + X[1] * cond(1, j) / 100;
return [et, y, 100 * et / y, nv === 1 ? cond(i, j) : X[i]].every((x) => Math.abs(x - k) > 2.5);
});
const { p, u, v, i, j, k } = t, gx = [c.x, c.nx][i], gy = [c.y, c.ny][j], hx = [c.nx, c.x][i], hy = [c.ny, c.y][j];
const S = { cond: `Parmi les ${gx}, $${k}\\,\\%$ sont des ${gy}.`, inv: `Parmi les ${gy}, $${k}\\,\\%$ sont des ${gx}.`, et: `$${k}\\,\\%$ de ${c.tous} sont à la fois des ${gx} et des ${gy}.`, y: `$${k}\\,\\%$ de ${c.tous} sont des ${gy}.`, x: `$${k}\\,\\%$ de ${c.tous} sont des ${gx}.`, nx: `$${k}\\,\\%$ de ${c.tous} sont des ${hx}.`, nc: `Parmi les ${gx}, $${k}\\,\\%$ sont des ${hy}.` };
const DEB = 'Regarde le nœud d\'où part la branche. Ce que l\'on sait déjà à cet endroit vient après « parmi ».', FIN = 'Suis la branche jusqu\'à son extrémité : quel événement y est écrit ?', TT = 'Cette phrase porte sur l\'ensemble de départ. La branche part-elle du tout début de l\'arbre ?', ET = '« À la fois » décrit un chemin entier : c\'est le produit de deux branches, et non un nombre écrit sur une seule.';
return qcm({
title: 'Ce que dit un nombre sur l\'arbre', skill: 'Interpréter les pondérations d\'un arbre',
statement: `${c.q} ${def(c)}${arbre([{ nom: c.X, p: b2(p), suites: [{ nom: c.Y, p: b2(u) }, { nom: `!${c.Y}`, p: b2(100 - u) }] }, { nom: `!${c.X}`, p: b2(100 - p), suites: [{ nom: c.Y, p: b2(v) }, { nom: `!${c.Y}`, p: b2(100 - v) }] }])}Que signifie le nombre $${dec(k / 100)}$ ?`,
bon: nv === 1 ? S.x : S.cond, faux: nv === 1 ? melange([[S.inv, DEB], [S.cond, DEB], [S.nx, FIN], [S.et, ET]]) : [[S.inv, DEB], ...melange([[S.et, ET], [S.y, TT], [S.nc, FIN]])],
hint1: 'De quel nœud cette branche part-elle ? Et où arrive-t-elle ?', hint2: 'Une branche qui part du début concerne tout l\'ensemble. Une branche qui part d\'un autre nœud concerne seulement le groupe écrit sur ce nœud.',
solution: nv === 1 ? `Cette branche part du début de l'arbre et arrive sur les ${gx} : elle porte leur part dans l'ensemble.\n\n${S.x}` : `Cette branche part du nœud des ${gx} et arrive sur les ${gy} : elle porte une probabilité conditionnelle.\n\n${S.cond}`
});
},
() => {
const K = pick([
{ q: 'Voici un modèle pour le nombre de buts d\'une équipe pendant un match.', h: 'Buts', v: [0, 1, 2, 3, 4], ordre: [1, 0, 2, 3, 4], e: ['de marquer', 'but', 'buts'] },
{ q: 'Un dé truqué suit la loi de probabilité ci-dessous.', h: 'Face', v: [1, 2, 3, 4, 5, 6], ordre: null, e: ['d\'obtenir'] },
{ q: 'Une roue de loterie est partagée en secteurs inégaux. Voici la loi du gain, en euros.', h: 'Gain', v: [0, 1, 2, 5, 10], ordre: [0, 1, 2, 3, 4], e: ['de gagner', 'euro', 'euros'] }]);
const n = K.v.length, k = K.v[rnd(1, n - 2)], sens = rnd(0, 1), dans = K.v.map((x) => (sens ? x <= k : x >= k));
const l = cherche(() => { const w = Array.from({ length: n }, () => rnd(1, 9)), s = w.reduce((x, y) => x + y, 0), r = w.map((x) => Math.round(x / s * 20) * 5); if (!K.ordre) return r; r.sort((x, y) => y - x); return K.ordre.map((j) => r[j]); },
(r) => { const s = r.reduce((x, y) => x + y, 0), S = (f) => r.reduce((t, x, i) => t + (f(K.v[i], i) ? x : 0), 0), b = S((_, i) => dans[i]); return s === 100 && r.every((x) => x >= 5) && new Set(r).size >= 3 && b !== 50 && b !== Math.round(100 * dans.filter(Boolean).length / n) && S((x) => x === k) !== 100 - b && S((x) => (sens ? x >= k : x <= k)) !== b && ![S((x) => (sens ? x < k : x > k)), S((x) => x === k), 100 - b, S((x) => (sens ? x >= k : x <= k))].includes(ar(100 * dans.filter(Boolean).length / n)); });
const S = (f) => l.reduce((t, x, i) => t + (f(K.v[i], i) ? x : 0), 0), b = S((_, i) => dans[i]), ok = l.filter((_, i) => dans[i]), mot = sens ? 'au plus' : 'au moins', u = K.e[1] ? ` ${pl(k, K.e[1], K.e[2])}` : '';
return exo({
title: 'Calculer avec une loi donnée', skill: 'Additionner les probabilités des issues d\'un événement',
statement: `${K.q}${tableau([[K.h, ...K.v.map((x) => `$${x}$`)], ['Probabilité', ...l.map((x) => `$${dec(x / 100)}$`)]])}Quelle est la probabilité ${K.e[0]} **${mot}** $${k}$${u} ?`, answer: dr(b / 100),
hint1: 'Quelles issues réalisent cet événement ?', hint2: `Les issues sont ${K.v.filter((_, i) => dans[i]).map((x) => `$${x}$`).join(', ').replace(/, ([^,]*)$/, ' et $1')} : additionne leurs probabilités.`,
solution: `« ${maj(mot)} $${k}$ » est réalisé par ${K.v.filter((_, i) => dans[i]).map((x) => `$${x}$`).join(', ').replace(/, ([^,]*)$/, ' et $1')}.\n\nOn additionne : $${ok.map((x) => dec(x / 100)).join(' + ')} = ${dec(b / 100)}$.`,
fautes: [
{ a: dr(S((x) => (sens ? x < k : x > k)) / 100), m: `« ${maj(mot)} $${k}$ » comprend aussi la valeur $${k}$ : tu l'as laissée de côté.` },
{ a: dr(S((x) => x === k) / 100), m: `C'est la probabilité d'avoir exactement $${k}$. D'autres issues réalisent l'événement.` },
{ a: [dr((100 - b) / 100), dr(S((x) => (sens ? x >= k : x <= k)) / 100)], m: `Tu as pris le mauvais côté du tableau. « ${maj(mot)} $${k}$ » veut dire « $${k}$ ou ${sens ? 'moins' : 'plus'} ».` },
{ a: rep(dans.filter(Boolean).length, n), m: 'Tu as compté les issues. Elles n\'ont pas toutes la même probabilité : il faut additionner leurs probabilités.' }]
});
}
],
2: [
() => {
const f = pick([4, 6, 6, 8]), l = [...Array(f * f).keys()].map((i) => [Math.floor(i / f) + 1, i % f + 1]);
const EV = { ecart: [(a, b) => Math.abs(a - b), 'l\'écart entre les deux nombres'], max: [Math.max, 'le plus grand des deux nombres'], min: [Math.min, 'le plus petit des deux nombres'], prod: [(a, b) => a * b, 'le produit des deux nombres'] };
const cp = (z) => [z.length, z.filter(([a, b]) => a <= b).length], V = (x, s) => new Set(s.map((z) => EV[x][0](...z))).size;
const [e, k, ok, sup] = cherche(() => { const x = pick(Object.keys(EV)), y = pick(l), s = rnd(0, 2) === 0, u = EV[x][0](...y); return [x, u, l.filter((z) => (s ? EV[x][0](...z) >= u : EV[x][0](...z) === u)), s]; }, ([x, , z]) => { const [n, d] = cp(z), t = f * f; return n >= 2 && n < 0.6 * t && n < 20 && n !== d && tous([n / t, d / t, V(x, z) / V(x, l), n / (2 * f), d / (2 * f), d / (f * (f + 1) / 2)]); });
const [n, nd] = cp(ok);
return exo({
title: 'Deux dés et un tableau', skill: 'Dénombrer avec un tableau à double entrée',
statement: `On lance un dé rouge et un dé bleu, équilibrés, à $${f}$ faces numérotées de $1$ à $${f}$. Quelle est la probabilité que **${EV[e][1]} soit ${sup ? 'au moins ' : ''}égal à $${k}$** ?${IRR}`, answer: rep(n, f * f),
hint1: 'Imagine un tableau : le dé rouge en lignes, le dé bleu en colonnes. Combien a-t-il de cases ?', hint2: `Il y a $${f} \\times ${f} = ${f * f}$ cases équiprobables. Écris tous les couples (rouge ; bleu) qui conviennent.`,
solution: `Le tableau a $${f * f}$ cases équiprobables.\n\nLes couples qui conviennent sont ${ok.map(([a, b]) => `$(${a} ; ${b})$`).join(', ')} : il y en a $${n}$.\n\nLa probabilité est ${irr(n, f * f)}.`,
fautes: [
{ a: rep(nd, f * f), m: 'Tu as sans doute compté une seule fois des couples comme (rouge $1$ ; bleu $2$) et (rouge $2$ ; bleu $1$). Ce sont deux cases différentes du tableau.' },
{ a: rep(V(e, ok), V(e, l)), m: 'Tu as compté les valeurs possibles comme si elles étaient équiprobables. Ce sont les cases du tableau qui le sont.' },
{ a: [rep(n, 2 * f), rep(nd, 2 * f)], m: `Le nombre d'issues n'est pas $${f} + ${f}$ : chaque face du dé rouge peut être associée à chaque face du dé bleu.` },
{ a: rep(1, f * f), m: 'C\'est la probabilité d\'une seule case du tableau. Plusieurs cases conviennent ici.' },
{ a: rep(nd, f * (f + 1) / 2), m: 'Tu as regroupé les couples comme $1$ et $2$, puis $2$ et $1$. Les cas restants ne sont plus équiprobables : un double est deux fois plus rare.' }]
});
},
() => {
const c = pick([
{ q: (s, t) => `À une élection, $${s}\\,\\%$ des inscrits ont voté. Parmi les votants, $${t}\\,\\%$ ont choisi la liste de ${prenom().nom}.`, a: [45, 80], b: [22, 48], un: 'un inscrit', ev: ['ait voté pour cette liste', 'ait voté, mais sans choisir cette liste'], X: ['V', 'il a voté'], Y: ['L', 'il a choisi cette liste'], n: 'votants', t: 'inscrits' },
{ q: (s, t) => `Dans un lycée, $${s}\\,\\%$ des élèves mangent à la cantine. Parmi eux, $${t}\\,\\%$ prennent le menu végétarien aujourd'hui.`, a: [55, 85], b: [12, 36], un: 'un élève du lycée', ev: ['mange à la cantine et prenne le menu végétarien', 'mange à la cantine, mais sans prendre le menu végétarien'], X: ['M', 'il mange à la cantine'], Y: ['V', 'il prend le menu végétarien'], n: 'élèves de la cantine', t: 'élèves' },
{ q: (s, t) => `$${s}\\,\\%$ des abonnés d'une plateforme ont commencé une nouvelle série. Parmi eux, $${t}\\,\\%$ l'ont regardée jusqu'au bout.`, a: [15, 60], b: [32, 68], un: 'un abonné', ev: ['ait regardé la série jusqu\'au bout', 'ait commencé la série sans la finir'], X: ['S', 'il a commencé la série'], Y: ['F', 'il l\'a finie'], n: 'abonnés qui ont commencé', t: 'abonnés' }]);
const j = rnd(0, 1), [s, t] = cherche(() => [pc(c.a), 2 * rnd(c.b[0] / 2, c.b[1] / 2)], ([x, y]) => x !== 50 && y !== 50 && x !== y && x + y !== 100), u = j ? 100 - t : t, Y = j ? `\\overline{${c.Y[0]}}` : c.Y[0];
return exo({
title: 'Une part d\'une part', skill: 'Calculer la probabilité d\'un chemin dans une situation',
statement: `${c.q(s, t)}\n\nOn choisit ${c.un} au hasard. Quelle est la probabilité qu'il ${c.ev[j]} ?${DECIMAL}`, answer: dr(s * u / 1e4),
hint1: 'Les deux pourcentages ne portent pas sur le même groupe. Dessine un arbre à deux niveaux.', hint2: `Note $${c.X[0]}$ : « ${c.X[1]} » et $${c.Y[0]}$ : « ${c.Y[1]} ». La première branche porte $P(${c.X[0]}) = ${dec(s / 100)}$. ${j ? 'La seconde se trouve en complétant à $1$.' : 'La seconde porte une probabilité sachant la première.'}`,
solution: `On note $${c.X[0]}$ : « ${c.X[1]} » et $${c.Y[0]}$ : « ${c.Y[1]} ».\n\n$P(${c.X[0]}) = ${dec(s / 100)}$${j ? '.\n\nPuis ' : ' et '}$P_{${c.X[0]}}(${Y}) = ${j ? `1 - ${dec(t / 100)} = ` : ''}${dec(u / 100)}$.\n\nOn multiplie le long du chemin :\n$$P(${c.X[0]} \\cap ${Y}) = ${dec(s / 100)} \\times ${dec(u / 100)} = ${dec(s * u / 1e4)}$$\nCela fait $${dec(s * u / 100)}\\,\\%$ de tous les ${c.t}, alors que cela fait $${u}\\,\\%$ des ${c.n}.`,
fautes: [
{ a: [dr(u / 100), String(u)], m: `C'est la part parmi les ${c.n}. On choisit ici parmi tous les ${c.t}.` },
...(j ? [{ a: dr(t / 100), m: `Tu as recopié un pourcentage de l'énoncé. Il porte sur une partie des ${c.t}, et ne décrit pas l'événement demandé.` }] : []),
{ a: dr(s * (100 - u) / 1e4), m: 'Tu as bien multiplié deux branches, mais la seconde n\'est pas celle du chemin demandé. Relis la question.' },
{ a: dr((s + u) / 100), m: 'Tu as additionné les deux pourcentages. Le second est une part du premier groupe : on multiplie.' },
{ a: dr(Math.abs(s - u) / 100), m: 'Tu as soustrait les deux pourcentages. Le second est une part du premier groupe : on multiplie.' },
{ a: dr(s / 100), m: `C'est la part des ${c.n}. Seule une partie d'entre eux réalise l'événement demandé.` },
{ a: String(ar(s * u / 100)).replace('.', ','), m: 'Le calcul est bon, mais tu l\'as exprimé en pourcentage. Une probabilité est comprise entre $0$ et $1$.' }]
});
},
() => {
const c = pick(CROISES), { X, Y } = c;
const E = cherche(() => cases(c), ([a, b, e, d]) => { const n = a + b + e + d; return new Set([a, b, e, d, a + b, a + e, e + d, b + d]).size === 8 && Math.abs(a + b - a - e) > 8 && n % 10 === 0; }), [a, b, e, d] = E, x = a + b, y = a + e, n = x + e + d;
const P = [
[`P(${X} \\cap ${Y})`, a, n, x, `on choisit parmi les $${n}$ ${c.pop}, et $${a}$ réalisent les deux événements`],
[`P_{${X}}(${Y})`, a, x, y, `l'indice est $${X}$ : on choisit parmi les $${x}$ ${c.gx}, dont $${a}$ réalisent $${Y}$`],
[`P_{${Y}}(${X})`, a, y, x, `l'indice est $${Y}$ : on choisit parmi les $${y}$ ${c.gy}, dont $${a}$ réalisent $${X}$`],
[`P(${Y})`, y, n, x, `sans indice, on choisit parmi les $${n}$ ${c.pop} : $${y}$ réalisent $${Y}$`],
[`P_{\\overline{${X}}}(${Y})`, e, e + d, n, `l'indice est le contraire de $${X}$ : on choisit parmi les $${e + d}$ ${c.gn}, dont $${e}$ réalisent $${Y}$`]];
const props = cherche(() => melange(P).slice(0, 4).map((p) => [p, rnd(0, 1)]), (l) => { const v = l.filter((z) => z[1]).length; return v > 0 && v < 4 && l.every(([p, z]) => z || p[1] < p[3]); });
return multi({
titre: 'Quel total au dénominateur ?', competence: 'Lire des probabilités dans un tableau croisé',
sujet: `${c.q}.${croise(c, E)}On choisit ${c.un} au hasard. On note $${X}$ : « ${c.dx} » et $${Y}$ : « ${c.dy} ».`, question: 'Quelles sont les égalités justes ?',
propositions: props.map(([p, v]) => ({ t: `$${p[0]} = ${frac(p[1], v ? p[2] : p[3])}$`, v: !!v, p: `${maj(p[4])}. ${v ? '' : `La bonne valeur est $${frac(p[1], p[2])}$.`}`.trim() })),
indice: 'Pour chaque égalité, demande-toi parmi qui on choisit.', indice2: 'Avec un indice, on divise par le total de la ligne ou de la colonne correspondante. Sans indice, on divise par l\'effectif total.'
});
}
],
3: [
() => {
const c = pick(ETAPES), premier = rnd(0, 2) === 0, j = premier ? 0 : rnd(0, 1);
const [p, u] = cherche(() => [pc(c.p), pc(c.u)], ([x, y]) => x !== 50 && y !== 50 && x !== y && x + y !== 100), w = j ? 100 - u : u, ch = p * w / 1e4, Y = j ? `\\overline{${c.Y}}` : c.Y, rp = premier ? p : w, don = premier ? w : p;
const s2 = [{ nom: c.Y }, { nom: `!${c.Y}` }]; s2[j].p = premier ? b2(w) : '?';
return exo({
title: 'Retrouver une branche avec un chemin', skill: 'Utiliser $P(A \\cap B) = P(A) \\times P_A(B)$ dans les deux sens',
statement: `${c.q} ${def(c)}${arbre([{ nom: c.X, p: premier ? '?' : b2(p), suites: s2 }, { nom: `!${c.X}`, suites: [{ nom: c.Y }, { nom: `!${c.Y}` }] }])}On sait aussi que $P(${c.X} \\cap ${Y}) = ${dec(ch)}$. Quel nombre remplace le point d'interrogation ?${DECIMAL}`, answer: dr(rp / 100),
hint1: 'À quelle partie de l\'arbre correspond la probabilité donnée dans la dernière phrase : une branche ou un chemin entier ?', hint2: `Le produit des deux branches du chemin vaut $${dec(ch)}$, et l'une des deux est $${dec(don / 100)}$.`,
solution: `Le chemin qui passe par $${c.X}$ puis par $${Y}$ a pour probabilité le produit de ses deux branches.\n\nOn cherche donc le nombre qui, multiplié par $${dec(don / 100)}$, donne $${dec(ch)}$ :\n$$${dec(ch)} \\div ${dec(don / 100)} = ${dec(rp / 100)}$$\nLe nombre cherché est $${premier ? `P(${c.X})` : `P_{${c.X}}(${Y})`} = ${dec(rp / 100)}$.`,
fautes: [
{ a: dr(ch * don / 100), m: 'Tu as multiplié les deux nombres donnés. Le premier est déjà le résultat d\'un produit : il faut faire l\'opération inverse.' },
{ a: dr(ch), m: 'C\'est la probabilité du chemin entier. On cherche une seule de ses deux branches.' },
{ a: dr(don / 100 - ch), m: 'Tu as soustrait. La probabilité d\'un chemin est un produit, et non une somme.' },
{ a: dr(1 - don / 100), m: 'La règle « somme égale à $1$ » s\'applique aux branches d\'un même nœud. Ici, les deux branches se suivent.' },
{ a: dr(1 - rp / 100), m: 'C\'est la probabilité de l\'autre branche issue du même nœud. Regarde bien où est placé le point d\'interrogation.' },
{ a: dr(1 - ch), m: 'Tu as calculé la probabilité que ce chemin ne se réalise pas. On cherche une seule de ses branches.' }]
});
},
() => {
const c = pick([
{ q: (n) => `Un sondage porte sur $${n}$ foyers.`, a: 'ont un chien', b: 'ont un chat', n: 'n\'ont ni chien ni chat', un: 'un foyer', gx: 'ceux qui ont un chien', s: 'ait aussi un chat', X: 'D', Y: 'H', r: [0.2, 0.4, 0.25, 0.45] },
{ q: (n) => `Un club propose tennis et natation à ses $${n}$ membres.`, a: 'jouent au tennis', b: 'font de la natation', n: 'ne pratiquent aucun de ces deux sports', un: 'un membre', gx: 'ceux qui jouent au tennis', s: 'fasse aussi de la natation', X: 'T', Y: 'N', r: [0.3, 0.6, 0.3, 0.6] },
{ q: (n) => `On interroge $${n}$ lycéens sur leurs soirées de la semaine dernière.`, a: 'ont regardé une série', b: 'ont joué à un jeu vidéo', n: 'n\'ont fait ni l\'un ni l\'autre', un: 'un lycéen', gx: 'ceux qui ont regardé une série', s: 'ait aussi joué à un jeu vidéo', X: 'S', Y: 'J', r: [0.4, 0.7, 0.35, 0.65] }]);
const [n, a, b, i] = cherche(() => { const N = 10 * rnd(8, 30), R = (x, y) => Math.round(N * (x + Math.random() * (y - x))); const x = R(c.r[0], c.r[1]), y = R(c.r[2], c.r[3]); return [N, x, y, rnd(4, Math.min(x, y) - 4)]; }, ([N, x, y, z]) => { const o = N - x - y + z; return o >= 8 && z / x > 0.12 && z / x < 0.85 && o < 0.55 * N && x !== y && 2 * z !== x && tous([z / x, z / y, z / N, y / N, (y - z) / x, o / N, (x - z) / x, (x + y - z) / N]); }), o = n - a - b + i;
return exo({
title: 'Une information cachée', skill: 'Retrouver une intersection, puis calculer une probabilité conditionnelle',
statement: `${c.q(n)} $${a}$ ${c.a}, $${b}$ ${c.b} et $${o}$ ${c.n}.\n\nOn choisit ${c.un} au hasard parmi ${c.gx}. Quelle est la probabilité qu'il ${c.s} ?${IRR}`, answer: rep(i, a),
hint1: `Il manque un nombre : combien réalisent les deux à la fois ? Un diagramme ou un tableau aide.`, hint2: `Au moins l'un des deux : $${n} - ${o} = ${n - o}$. Compare avec $${a} + ${b}$.`,
solution: `Au moins l'un des deux : $${n} - ${o} = ${n - o}$.\n\nOr $${a} + ${b} = ${a + b}$ : ceux qui réalisent les deux sont comptés deux fois. Il y en a $${a + b} - ${n - o} = ${i}$.\n\nOn choisit parmi $${a}$, dont $${i}$ conviennent : la probabilité est ${irr(i, a)}.`,
fautes: [
{ a: rep(i, n), m: 'Tu as trouvé combien réalisent les deux, mais tu as divisé par l\'effectif total. Relis parmi qui on choisit.' },
{ a: rep(i, b), m: SENS },
{ a: rep(i, n - o), m: 'Tu as divisé par le nombre de ceux qui réalisent au moins l\'un des deux. Relis parmi qui on choisit.' },
{ a: rep(b, n), m: 'Tu as utilisé un effectif de toute la population. On choisit seulement dans un groupe : combien y conviennent ?' },
{ a: b < a ? rep(b, a) : [], m: 'Ton numérateur compte des réponses venant de tout le monde. Seuls ceux qui réalisent les deux à la fois conviennent.' },
{ a: rep(a - i, a), m: 'C\'est la probabilité de l\'événement contraire, dans le bon groupe. Relis la fin de la question.' }]
});
},
() => {
const c = pick(CROISES), k = c.rare ? pick([0, 1, 1]) : rnd(0, 2);
const E = cherche(() => cases(c), ([a, b, e, d]) => { const n = a + b + e + d, v = [100 * a / (a + b), 100 * a / (a + e), 100 * a / n, 100 * e / (e + d), 100 * (a + e) / n]; return Number.isInteger(v[k]) && v.every((z, i) => i === k || Math.abs(z - v[k]) >= 4) && a + b !== a + e; }), [a, b, e, d] = E, n = a + b + e + d;
const v = [100 * a / (a + b), 100 * a / (a + e), 100 * a / n][k], pct = `$${v}\\,\\%$`;
const TT = [`${pct} des ${c.gx} ${c.ay}`, `${pct} des ${c.gy} ${c.ax}`, `${pct} des ${c.pop} ${c.ax} et ${c.ay}`, `${pct} des ${c.gn} ${c.ay}`, `${pct} des ${c.pop} ${c.ay}`].map((s) => `« ${s} »`);
const g = [c.gx, c.gy, c.pop, c.gn, c.pop], M = g.map((x) => `Dans ce titre, le groupe de départ est « les ${x} ». Cherche son effectif dans le tableau, puis calcule la part annoncée.`);
const calc = [[a, a + b], [a, a + e], [a, n]][k];
return qcm({
title: 'Un pourcentage, quatre titres de journal', skill: 'Distinguer $P_A(B)$, $P_B(A)$ et $P(A \\cap B)$',
statement: `${c.q} :${croise(c, E)}Quatre titres utilisent le même nombre. Un seul est exact : lequel ?`, bon: TT[k], faux: [...[0, 1, 2].filter((i) => i !== k), ...melange([3, 4])].map((i) => [TT[i], M[i]]),
hint1: 'Dans chaque titre, le groupe de départ vient juste après « % des ».', hint2: 'Pour chaque titre, le total du groupe de départ va au dénominateur. Calcule les quatre pourcentages.',
solution: `Dans le titre exact, on part des ${g[k]} : il y en a $${calc[1]}$. Parmi eux, $${calc[0]}$ conviennent.\n\n$${frac(...calc)} = ${dec(v / 100)} = ${v}\\,\\%$.\n\nLe titre exact est ${TT[k]}. Dans les autres, le groupe de départ ou l'effectif compté n'est pas le même.`
});
}
],
4: [
() => {
const [r, v] = cherche(() => [rnd(3, 8), rnd(2, 10)], ([x, y]) => x !== y && x + y >= 6), t = r + v, n = r * (r - 1), d = t * (t - 1);
const f1 = [...Array(40).keys()].filter((x) => x > 0 && r * d === n * (r + x)).map(String);
return exo({
title: 'Combien de boules vertes ?', skill: 'Retrouver la composition d\'une urne à partir d\'une probabilité',
statement: `Une urne contient $${r}$ boules rouges et des boules vertes, indiscernables au toucher. On tire deux boules, l'une après l'autre, **sans remise**. La probabilité d'obtenir deux rouges est $${fr(n, d)}$.\n\nCombien y a-t-il de boules **vertes** ?`, answer: String(v),
hint1: 'Note $n$ le nombre total de boules. Quelles fractions écris-tu sur les deux branches du chemin « rouge puis rouge » ?', hint2: `La probabilité est $\\dfrac{${r}}{n} \\times \\dfrac{${r - 1}}{n - 1}$. Essaie plusieurs valeurs entières de $n$.`,
solution: `On note $n$ le nombre total de boules. Le chemin « rouge puis rouge » a pour probabilité\n$$\\frac{${r}}{n} \\times \\frac{${r - 1}}{n - 1} = \\frac{${n}}{n(n - 1)}$$\nElle vaut $${fr(n, d)}$, donc $n(n - 1) = ${n} \\div ${fr(n, d)} = ${d}$.\n\nOn cherche deux entiers qui se suivent et dont le produit est $${d}$ : $${t} \\times ${t - 1} = ${d}$, donc $n = ${t}$.\n\nIl y a $${t} - ${r} = ${v}$ ${pl(v, 'boule verte', 'boules vertes')}.`,
fautes: [
{ a: String(t), m: 'C\'est le nombre total de boules. On demande seulement les vertes.' },
{ a: String(d), m: 'C\'est le produit $n(n - 1)$, où $n$ est le nombre total de boules. Quels sont ces deux entiers qui se suivent ?' },
{ a: String(t - 1), m: 'C\'est le nombre de boules qui restent après le premier tirage. On demande les vertes.' },
{ a: String(r), m: 'C\'est le nombre de boules rouges, déjà donné. On demande les vertes.' },
...(f1.length ? [{ a: f1, m: 'Avec cette urne, c\'est la probabilité d\'**une** rouge en un seul tirage qui convient. Il y a deux tirages.' }] : [])]
});
},
() => {
const c = pick([
{ q: (p, a, b, d) => `${p.nom} passe un examen, avec trois essais au plus. La probabilité de réussir est $${a}$ au premier essai. En cas d'échec, elle est de $${b}$ au deuxième, puis de $${d}$ au troisième.`, u: [[40, 60], [50, 70], [60, 80]], k: ['réussisse l\'examen', 'réussisse au **troisième** essai'] },
{ q: (p, a, b, d) => `${p.nom} tente d'attraper une peluche avec une pince, et s'arrête dès que c'est réussi. La probabilité de réussir est $${a}$ au premier essai. En cas d'échec, elle est de $${b}$ au deuxième, puis de $${d}$ au troisième et dernier essai.`, u: [[10, 25], [15, 35], [20, 45]], k: ['attrape la peluche', 'attrape la peluche au **troisième** essai'] },
{ q: (p, a, b, d) => `${p.nom} doit franchir une barre en saut en hauteur, avec trois essais au plus. La probabilité de réussir est $${a}$ au premier essai. En cas d'échec, elle est de $${b}$ au deuxième, puis de $${d}$ au troisième.`, u: [[50, 80], [40, 65], [25, 50]], k: ['franchisse la barre', 'franchisse la barre au **troisième** essai'] }]);
const p = prenom(), j = pick([0, 0, 1]), S = ([a, b, d]) => (j ? (1 - a) * (1 - b) * d : 1 - (1 - a) * (1 - b) * (1 - d));
const l = cherche(() => c.u.map((x) => pc(x) / 100), (x) => new Set(x).size === 3 && Math.abs(S(x) - x[0] * x[1] * x[2]) > 1e-6 && Math.abs(S(x) - (1 - x[0]) * (1 - x[1]) * (1 - x[2])) > 1e-6 && !x.includes(0.5) && x.every((y) => Math.abs(y * 10 - Math.round(y * 10)) < 1e-9 || x.filter((z) => Math.abs(z * 10 - Math.round(z * 10)) > 1e-9).length < 2)), [a, b, d] = l, R = S(l), e = l.map((x) => ar(1 - x));
return exo({
title: 'Réussir en trois essais au plus', skill: 'Utiliser un arbre à trois épreuves et l\'événement contraire',
statement: `${c.q(p, ...l.map(dec))}\n\nQuelle est la probabilité ${p.que} ${c.k[j]} ?${DECIMAL}`, answer: dr(R),
hint1: j ? 'Quel est le seul chemin de l\'arbre qui mène à une réussite au troisième essai ?' : 'Combien de chemins de l\'arbre mènent à une réussite ? Et combien à un échec complet ?',
hint2: j ? 'Il faut échouer, échouer encore, puis réussir : écris les trois branches de ce chemin.' : `L'événement contraire est « échouer trois fois » : un seul chemin. Sa première branche porte $1 - ${dec(a)} = ${dec(e[0])}$.`,
solution: j ? `Réussir au troisième essai, c'est échouer deux fois, puis réussir : un seul chemin de l'arbre.\n\n$$${dec(e[0])} \\times ${dec(e[1])} \\times ${dec(d)} = ${dec(R)}$$\nLa probabilité est $${dec(R)}$.` : `L'événement contraire est « échouer aux trois essais ». Il correspond à un seul chemin.\n\n$$${dec(e[0])} \\times ${dec(e[1])} \\times ${dec(e[2])} = ${dec(1 - R)}$$\nLa probabilité cherchée est $1 - ${dec(1 - R)} = ${dec(R)}$.`,
fautes: [
...(j ? [{ a: dr(d), m: 'C\'est une probabilité conditionnelle : elle suppose deux échecs déjà obtenus. Il faut tenir compte de ces deux échecs.' }, { a: dr(1 - e[0] * e[1] * e[2]), m: 'C\'est la probabilité de réussir à l\'un des trois essais. On demande une réussite au troisième exactement.' }]
: [{ a: dr(e[0] * e[1] * d), m: 'C\'est la probabilité de réussir seulement au troisième essai. On peut aussi réussir avant.' }]),
{ a: dr(e[0] * e[1] * e[2]), m: 'C\'est la probabilité d\'échouer trois fois. Relis la question.' },
{ a: dr(a * b * d), m: 'Tu as multiplié trois probabilités de réussite. Or on ne tente un nouvel essai qu\'après un échec : quelles branches forment les chemins ?' },
{ a: dr(a + b + d), m: 'Tu as additionné les trois probabilités. Celles du deuxième et du troisième essai supposent des échecs avant : ce sont des branches à multiplier.' },
{ a: dr(1 - e[0] * e[1]), m: 'Tu t\'es arrêté au deuxième essai. Il y en a un troisième.' },
{ a: dr(e[0] * d), m: 'Il manque un essai dans ton chemin. Avant le troisième essai, il y a deux échecs.' }]
});
},
() => {
const l = [...Array(36).keys()].map((i) => [Math.floor(i / 6) + 1, i % 6 + 1]);
const cond = () => pick([() => { const s = rnd(5, 9); return [`a + b >= ${s}`, (a, b) => a + b >= s, `la somme vaut au moins $${s}$`]; }, () => { const s = rnd(5, 9); return [`a + b <= ${s}`, (a, b) => a + b <= s, `la somme vaut au plus $${s}$`]; }, () => { const s = pick([5, 6, 8, 9, 10, 12, 15, 16]); return [`a * b >= ${s}`, (a, b) => a * b >= s, `le produit vaut au moins $${s}$`]; }, () => ['a > b', (a, b) => a > b, 'le premier dé dépasse le second'], () => ['a != b', (a, b) => a !== b, 'les deux dés sont différents']])();
const test = () => pick([() => { const k = rnd(1, 6); return [`b == ${k}`, (a, b) => b === k, `le second dé vaut $${k}$`]; }, () => { const k = rnd(2, 6); return [`a >= ${k}`, (a) => a >= k, `le premier dé vaut au moins $${k}$`]; }, () => ['a == b', (a, b) => a === b, 'les deux dés sont égaux'], () => { const k = rnd(4, 10); return [`a + b == ${k}`, (a, b) => a + b === k, `la somme vaut $${k}$`]; }])();
const [A, B, n, k, y] = cherche(() => { const x = cond(), z = test(), N = l.filter((q) => x[1](...q)); return [x, z, N.length, N.filter((q) => z[1](...q)).length, l.filter((q) => z[1](...q)).length]; }, ([, , N, K, Z]) => K > 0 && K < N && (!['2/15', '1/5'].includes(rep(K, N)) || !rnd(0, 2)) && N !== 18 && 2 * K !== N && tous([K / N, K / 36, K / Z, N / 36, Z / 36, (N - K) / N]));
return exo({
title: 'La probabilité estimée par un programme', skill: 'Reconnaître une fréquence conditionnelle dans un programme',
statement: `L'instruction randint(1, 6) simule un dé équilibré.${programme(['from random import randint', 'n = 0', 'k = 0', 'for i in range(100000):', '    a = randint(1, 6)', '    b = randint(1, 6)', `    if ${A[0]}:`, '        n = n + 1', `        if ${B[0]}:`, '            k = k + 1', 'print(k / n)'], 'python')}Le nombre affiché estime une probabilité. Quelle est la valeur **exacte** de cette probabilité ?${IRR}`, answer: rep(k, n),
hint1: 'Dans quels cas la variable n augmente-t-elle ? Et la variable k ?', hint2: `La variable n compte les essais où ${A[2]}. La variable k compte ceux, **parmi eux**, où ${B[2]}.`,
solution: `La variable n compte les essais où ${A[2]}. La variable k compte ceux, parmi eux, où ${B[2]}. Le programme estime donc une probabilité **conditionnelle**.\n\nSur les $36$ couples équiprobables, $${n}$ réalisent la première condition. Parmi eux, $${k}$ ${pl(k, 'réalise', 'réalisent')} aussi la seconde.\n\nLa probabilité est ${irr(k, n)}.`,
fautes: [
{ a: rep(k, 36), m: 'Tu as divisé par les $36$ couples. Le programme divise par n, qui ne compte que certains essais.' },
{ a: rep(y, 36), m: 'Tu n\'as utilisé que la seconde condition. Elle est testée seulement quand la première est vérifiée.' },
{ a: rep(n, 36), m: 'C\'est la probabilité de la première condition. Le programme calcule k / n : que compte k ?' },
{ a: rep(k, y), m: SENS },
{ a: rep(n - k, n), m: 'Le dénominateur est le bon, mais tu as compté les couples qui ne vérifient pas la seconde condition.' }]
});
},
() => {
const c = pick([
{ q: 'Dans une ville, on choisit une personne au hasard.', X: 'V', Y: 'T', x: 'elle possède un vélo', y: 'elle prend le tram', n: 'elle ne possède pas de vélo et ne prend pas le tram' },
{ q: 'Dans un lycée, on choisit un élève au hasard.', X: 'M', Y: 'S', x: 'il mange à la cantine', y: 'il fait du sport en club', n: 'il ne mange pas à la cantine et ne fait pas de sport en club' },
{ q: 'On choisit au hasard un abonné d\'une plateforme de vidéos.', X: 'S', Y: 'F', x: 'il regarde des séries', y: 'il regarde des films', n: 'il ne regarde ni série ni film' }]), k = rnd(0, 2), g = k === 0 || (k === 1 && rnd(0, 1));
const [a, b] = cherche(() => (g ? [rnd(52, 88), rnd(52, 88)] : [rnd(12, 52), rnd(12, 52)]), ([x, y]) => Math.abs(x - y) > 3 && (g ? x + y > 108 : x + y < 92) && tous([x, y, 100 - x, 100 - y, Math.abs(100 - x - y), x * y / 100, (100 - x) * (100 - y) / 100])), m = Math.max(a, b), s = a + b, R = [s - 100, 100 - m, 100 - s][k], Z = m === a ? c.X : c.Y;
const Q = [`$P(${c.X} \\cap ${c.Y})$`, '$P(N)$', '$P(N)$'][k], mot = ['plus petite', 'plus grande', 'plus petite'][k];
return exo({
title: 'La valeur extrême d\'une probabilité', skill: 'Encadrer une probabilité quand une donnée manque',
statement: `${c.q} On note $${c.X}$ : « ${c.x} » et $${c.Y}$ : « ${c.y} ».${k ? ` On note aussi $N$ : « ${c.n} ».` : ''}\n\nOn sait seulement que $P(${c.X}) = ${dec(a / 100)}$ et $P(${c.Y}) = ${dec(b / 100)}$. Quelle est la **${mot}** valeur possible de ${Q} ?${DECIMAL}`, answer: dr(R / 100),
hint1: `${k ? `$N$ est le contraire de $${c.X} \\cup ${c.Y}$. ` : ''}Quelles valeurs $P(${c.X} \\cup ${c.Y})$ peut-elle prendre ? Dessine deux disques, plus ou moins superposés.`,
hint2: ['Une probabilité ne dépasse jamais $1$ : que devient la formule de la réunion quand $P(' + c.X + ' \\cup ' + c.Y + ') = 1$ ?', `La réunion contient au moins $${c.X}$, et au moins $${c.Y}$. Quand est-elle la plus petite possible ?`, `La réunion est la plus grande possible quand $${c.X}$ et $${c.Y}$ sont incompatibles.`][k],
solution: [`$P(${c.X} \\cap ${c.Y}) = P(${c.X}) + P(${c.Y}) - P(${c.X} \\cup ${c.Y})$.\n\nCette probabilité est la plus petite quand la réunion est la plus grande. Or $P(${c.X} \\cup ${c.Y})$ ne dépasse pas $1$.\n\nLa plus petite valeur est donc $${dec(a / 100)} + ${dec(b / 100)} - 1 = ${dec(R / 100)}$ : elle est atteinte quand toute la population réalise au moins l'un des deux événements.`,
`$P(N) = 1 - P(${c.X} \\cup ${c.Y})$ : elle est la plus grande quand la réunion est la plus petite.\n\nOr la réunion contient $${Z}$, donc $P(${c.X} \\cup ${c.Y}) \\ge ${dec(m / 100)}$. L'égalité a lieu quand l'un des événements est contenu dans l'autre.\n\nLa plus grande valeur est $1 - ${dec(m / 100)} = ${dec(R / 100)}$.`,
`$P(N) = 1 - P(${c.X} \\cup ${c.Y})$ : elle est la plus petite quand la réunion est la plus grande.\n\nC'est le cas quand $${c.X}$ et $${c.Y}$ sont incompatibles : $P(${c.X} \\cup ${c.Y}) = ${dec(a / 100)} + ${dec(b / 100)} = ${dec(s / 100)}$.\n\nLa plus petite valeur est $1 - ${dec(s / 100)} = ${dec(R / 100)}$.`][k],
fautes: [
{ a: [dr(a * b / 1e4), dr((100 - a) * (100 - b) / 1e4)], m: 'Tu as multiplié deux probabilités. Rien ne dit comment les deux événements se recoupent : c\'est justement ce qui peut varier.' },
...(k === 0 ? [{ a: '0', m: 'Avec $0$, les événements seraient incompatibles, et la réunion aurait pour probabilité la somme des deux. Calcule cette somme.' }, { a: dr(Math.min(a, b) / 100), m: 'Tu as pris la plus petite des deux données. C\'est ce qui arrive quand un événement est contenu dans l\'autre : le recouvrement est alors total.' }, { a: dr(Math.abs(100 - m) / 100), m: 'Tu as utilisé une seule des deux données. La valeur cherchée dépend de $P(' + c.X + ')$ et de $P(' + c.Y + ')$.' }]
: k === 1 ? [{ a: dr((100 - Math.min(a, b)) / 100), m: 'Avec cette valeur, la réunion serait plus petite que l\'un des deux événements. C\'est impossible : elle les contient tous les deux.' }, ...(s < 100 ? [{ a: dr((100 - s) / 100), m: 'C\'est ce qu\'on obtient quand les événements sont incompatibles. Peut-on faire mieux en les superposant ?' }] : []), { a: [dr(a / 100), dr(b / 100)], m: 'Tu as recopié une des deux données. Or $N$ est le contraire de la réunion : quelle opération permet de passer au contraire ?' }, { a: '1', m: `Avec $P(N) = 1$, ni $${c.X}$ ni $${c.Y}$ ne pourrait se réaliser. Or leurs probabilités ne sont pas nulles.` }]
: [{ a: '0', m: `Avec $P(N) = 0$, la réunion aurait pour probabilité $1$. Compare avec $P(${c.X}) + P(${c.Y})$ : est-ce possible ?` }, { a: [dr((100 - a) / 100), dr((100 - b) / 100)], m: 'Tu as utilisé une seule des deux données. La réunion peut être plus grande que chacun des deux événements.' }]),
{ a: dr(s / 100), m: k === 1 ? 'Tu as additionné les deux probabilités. Pour que $P(N)$ soit la plus grande possible, faut-il une réunion grande ou petite ?' : 'Tu as additionné les deux probabilités. Que représente cette somme pour la réunion ? Il reste une étape.' }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["2S2"] = "e264e4";
