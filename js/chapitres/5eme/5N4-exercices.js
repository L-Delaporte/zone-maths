// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/5N1.js, js/familles/5N2.js, js/familles/5N3.js, js/familles/5N4.js, js/familles/5N5.js, js/familles/5G1.js, js/familles/5G2.js, js/familles/5G3.js, js/familles/5G4.js, js/familles/5G5.js, js/familles/5G7.js, js/familles/5G6.js, js/familles/5D1.js, js/familles/5D2.js, js/familles/5P1.js, js/familles/5P2.js, js/familles/5A1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate5N4(tier = 1, mastery = 0) {
return this._h5_run('5N4', tier, mastery);
},
_h5_spec5N4({ M, m, pows }) {
return [
[/Identifier la base/, () => pows[0] ? `Écris ${pows[0]} : le nombre qui se répète est la base.` : null],
[/Identifier l'exposant/, () => pows[0] ? `Écris ${pows[0]} : le nombre de facteurs égaux est l'exposant.` : null],
[/dont le carré est donné/, () => { const n = m(/x\^2 = (\d+)/)[1]; return n ? `Cherche dans la table des carrés un nombre $x$ tel que $x \\times x = ${n}$.` : null; }],
[/Comparer deux puissances|Calcul combiné avec des puissances|Vrai ou Faux|Priorités opératoires : produits/, () => pows.length ? `Commence par écrire les puissances sous forme de produit : ${pows.join(' ; ')}.` : null],
[/Priorités opératoires : parenthèses/, () => { const c = m(/\(([^()]*\^[^()]*)\)/)[1]; return c ? `Commence par la parenthèse : dans $${c.trim()}$, la puissance est prioritaire.` : null; }],
[/Encadrer par deux carrés/, () => {
const X = +(m(/n\^2 < (\d+)/)[1] || 0), n = Math.floor(Math.sqrt(X)), b = n > 10 ? 10 : (n > 5 ? 5 : 0);
return b ? `Ici, essaie un premier carré : $${b}^2 = ${b * b}$ est-il plus petit que $${X}$ ? Monte ensuite d'un entier à la fois jusqu'à dépasser $${X}$.` : null;
}],
[/Calculer un carré/, () => { const k = (M[0] || '').match(/^([\d{},]+)\^\{?2\}?$/); return k ? `Ici, attention : $${M[0]}$ ne veut pas dire $${k[1]} \\times 2$. C'est $${k[1]}$ multiplié par lui-même : pose ce produit.` : null; }],
[/Calcul avec des carrés/, () => { const k = (M[0] || '').match(/(\d+)\^\{?2\}?/); return k ? `Ici, commence par les carrés, qui sont prioritaires : $${k[1]}^2 = ${k[1]} \\times ${k[1]}$. Fais de même pour les autres carrés, puis termine en respectant les priorités.` : null; }]
];
},
_h5_old5N4(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const subType = this.randChoice([
'ecriture_seule_puissance',
'tableau_base_exposant',
'cas_particuliers_0_1',
'calcul_puissance_base',
'carre_cube_vocabulaire'
]);
if (subType === 'ecriture_seule_puissance') {
const cases = [
{ base: '6', count: 4, ans: '6^4', str: '6 \\times 6 \\times 6 \\times 6' },
{ base: '9', count: 5, ans: '9^5', str: '9 \\times 9 \\times 9 \\times 9 \\times 9' },
{ base: '1,5', count: 3, ans: '1,5^3', str: '1{,}5 \\times 1{,}5 \\times 1{,}5' },
{ base: '2', count: 7, ans: '2^7', str: '2 \\times 2 \\times 2 \\times 2 \\times 2 \\times 2 \\times 2' },
{ base: '8', count: 2, ans: '8^2', str: '8 \\times 8' },
{ base: '10', count: 4, ans: '10^4', str: '10 \\times 10 \\times 10 \\times 10' },
{ base: '3', count: 3, ans: '3^3', str: '3 \\times 3 \\times 3' },
{ base: '4', count: 3, ans: '4^3', str: '4 \\times 4 \\times 4' }
];
const item = this.randChoice(cases);
return {
chapterId: '5N4',
tier: 1,
title: "Écrire un produit sous la forme d'une seule puissance",
statement: `Écrire le produit suivant sous la forme d'une seule puissance (saisir par exemple \`7^4\` pour $7^4$) :\n$$P = ${item.str}$$`,
type: "exact",
answer: item.ans,
hint1: `Le facteur $${item.base.replace(',', '{,}')}$ est répété $${item.count}$ fois : la notation s'écrit $${item.base.replace(',', '{,}')}^{${item.count}}$.`,
solution: `Le facteur $${item.base.replace(',', '{,}')}$ apparaît $${item.count}$ fois dans la multiplication, donc :\n$$${item.str} = ${item.ans}$$`
};
} else if (subType === 'tableau_base_exposant') {
const N = (x) => this._h5_n(x), fin = (title, v, statement, hint1, hint2, solution, F) => ({ chapterId: '5N4', tier: t, title, type: 'exact', statement, answer: this._h5_a(v), hint1, hint2, solution, fautes: F.filter(([x], i) => Number.isInteger(Math.round(x * 1e6) / 1e2) && Math.abs(x - v) > 1e-9 && F.findIndex(([y]) => Math.abs(y - x) < 1e-9) === i).map(([x, m]) => ({ a: this._h5_a(x), m })), _v: { k: '5N4.lu', f: 1 } });
const R = (a, b, ex) => this.randInt(a, b, ex), rep = (x, k) => Array(k).fill(x).join(' \\times ');
const n = R(2, 3), a = R(2, 12, [n]), c = R(2, 9, [a]), f = R(0, 5), P = `${a}^{${n}}`, mot = n === 2 ? 'carré' : 'cube';
if (Math.random() < 0.5) return fin("Identifier la base d'une puissance", a,
`${f < 2 ? `Dans l'écriture $${P}$ :` : f === 2 ? `On écrit le produit $${rep(a, n)}$ sous la forme d'une puissance, avec un exposant.` : f === 3 ? `On écrit le ${mot} de $${a}$ sous la forme d'une puissance, avec un exposant.` : `Dans le calcul $${c} ${f === 4 ? '\\times' : '+'} ${P}$, un seul nombre porte un exposant.`}\n**Quelle est la base de cette puissance ?**`,
"Une puissance remplace un produit de facteurs égaux. La base est le facteur qui se répète.",
f < 2 ? "Regarde comment sont écrits les deux nombres : l'un est en petit, en haut. La base est l'autre." : f === 2 ? 'Quel nombre est écrit plusieurs fois dans ce produit ?' : f === 3 ? `Le ${mot} d'un nombre, c'est ce nombre écrit ${n === 2 ? 'deux' : 'trois'} fois comme facteur. Quel nombre se répète ici ?` : "Sans parenthèses, l'exposant ne porte que sur le nombre qu'il touche.",
`Le facteur qui se répète est $${a}$ : $${P} = ${rep(a, n)}$.\nLa base est $${a}$ et l'exposant est $${n}$.`,
[[n, "C'est l'exposant : il compte les facteurs. La base est le facteur qui se répète."], [f > 3 ? c : NaN, "Ce nombre est dans le calcul, mais il ne porte pas d'exposant."], [a ** n, "C'est la valeur de la puissance. On demande seulement sa base."], [f > 3 ? (f === 4 ? c * a : c + a) : NaN, "Il n'y a pas de parenthèses : l'exposant ne porte que sur un seul nombre."], [a * n, 'Tu as multiplié deux nombres. On demande seulement de lire une écriture.']]);
const T = "Identifier l'exposant d'une puissance";
if (f < 2) return fin(T, n, `Dans l'écriture $${P}$ :\n**Quel est l'exposant de cette puissance ?**`,
"L'exposant dit combien de facteurs égaux il y a dans le produit.", 'Regarde comment sont écrits les deux nombres : l\'exposant est écrit en petit, en haut.',
`Dans $${P}$, la base est $${a}$ et l'exposant est $${n}$.`,
[[a, "C'est la base, le nombre qui se répète. L'exposant est écrit en petit, en haut."], [a ** n, "C'est la valeur de cette puissance. On demande seulement de lire l'écriture."], [a * n, "Tu as multiplié les deux nombres. On demande seulement de lire l'écriture."]]);
if (f === 2) return fin(T, n, `On écrit le produit $${rep(a, n)}$ sous la forme d'une puissance de $${a}$.\n**Quel est l'exposant de cette puissance ?**`,
"L'exposant dit combien de facteurs égaux il y a dans le produit.", 'Compte les nombres écrits, et non les signes $\\times$.',
`Le facteur $${a}$ est écrit $${n}$ fois : $${rep(a, n)} = ${P}$.\nL'exposant est $${n}$.`,
[[n - 1, 'Tu as peut-être compté les signes $\\times$. Compte les facteurs.'], [a, "C'est le facteur qui se répète, donc la base. L'exposant dit combien de fois il se répète."], [a ** n, "C'est la valeur du produit. On demande l'exposant de son écriture."]]);
const [p, m] = this.randChoice([[3, 1], [2, 3], [3, 2], [3, 3]].filter((x) => x[0] + x[1] !== a)), E = `${a}^{${p}} \\times ${m > 1 ? `${a}^{${m}}` : a}`;
return fin(T, p + m, `On remplace chaque puissance par un produit dans $${E}$.\n**Combien de fois le facteur $${a}$ est-il alors écrit ?**`,
"L'exposant dit combien de fois le facteur est écrit, pour chaque puissance.", `Écris d'abord $${a}^{${p}}$ comme un produit, puis continue avec la suite du calcul.`,
`$${a}^{${p}} = ${rep(a, p)}$${m > 1 ? ` et $${a}^{${m}} = ${rep(a, m)}$` : ''}.\nEn tout, on écrit $${rep(a, p + m)}$ : le facteur $${a}$ est écrit $${p + m}$ fois.`,
[[p * m, m > 1 ? 'Tu as multiplié les deux exposants. Écris les deux produits à la suite, puis compte.' : `Tu as compté les facteurs de $${a}^{${p}}$. As-tu lu le calcul jusqu'au bout ?`], [p + m - 1, 'Compte les facteurs, et non les signes $\\times$.'], [p, 'Tu as compté les facteurs de la première puissance seulement.'], [a, "C'est le facteur qui se répète. On demande combien de fois il est écrit."]]);
} else if (subType === 'cas_particuliers_0_1') {
const R = (a, b, ex) => this.randInt(a, b, ex), N = (x) => this._h5_n(x), rep = (a, n) => Array(n).fill(a).join(' \\times ');
const forme = R(0, 9), fini = (o) => Object.assign({ chapterId: '5N4', tier: 1, title: "Carrés et cubes à connaître", type: "exact", _v: { k: '5N4.conn' } }, o, { answer: String(o.answer), fautes: o.fautes.filter(([x], i, l) => x !== o.answer && l.findIndex(([y]) => y === x) === i).map(([x, m]) => ({ a: String(x), m })) });
if (forme < 2) {
const a = this.randChoice([0, 1, 10]), n = R(2, 3), v = a ** n;
return fini({
statement: `Calculer la valeur exacte de l'expression suivante :\n$$V = ${a}^${n}$$`, answer: v,
hint1: `Écris le produit : $${a}^${n} = ${rep(a, n)}$.`,
hint2: 'Dans ce produit : si un facteur vaut $0$, le résultat est $0$ ; multiplier par $1$ ne change pas un nombre ; multiplier un entier par $10$ ajoute un zéro à droite.',
solution: `$$${a}^${n} = ${rep(a, n)} = ${N(v)}$$`,
fautes: [[a * n, `C'est $${a} \\times ${n}$. L'exposant $${n}$ n'est pas un facteur : il dit combien de fois écrire le facteur $${a}$.`], [a ** (5 - n), 'Compte les facteurs : un carré en a deux, un cube en a trois.']]
});
}
if (forme < 5) {
const n = R(2, 3), a = n === 2 ? R(1, 12) : this.randChoice([1, 2, 3, 4, 5, 10]), v = a ** n, mot = n === 2 ? 'carré' : 'cube';
return fini({
statement: `**Quel nombre entier positif a pour ${mot} $${N(v)}$ ?**`, answer: a,
hint1: `Un ${mot} est un produit de ${n === 2 ? 'deux' : 'trois'} facteurs égaux. Cherche ce facteur.`,
hint2: `Récite les ${mot}s des premiers entiers, dans l'ordre, jusqu'à rencontrer $${N(v)}$.`,
solution: `On cherche le nombre dont le ${mot} est $${N(v)}$ : $${rep(a, n)} = ${N(v)}$.\nC'est donc $${a}$.`,
fautes: [[v, `C'est le nombre donné dans l'énoncé. On cherche celui qui, écrit ${n === 2 ? 'deux' : 'trois'} fois comme facteur, permet de l'obtenir.`], [v / n, `Tu as divisé par $${n}$. On cherche ${n === 2 ? 'deux' : 'trois'} facteurs égaux, pas ${n === 2 ? 'une moitié' : 'un tiers'}.`]].filter(([x]) => Number.isInteger(x))
});
}
if (forme < 8) {
const n = R(0, 3) ? 2 : 3, a = n === 2 ? R(2, 11) : R(1, 4), x = R(a ** n + 1, (a + 1) ** n - 1), haut = R(0, 1) === 1, v = (a + haut) ** n, mot = n === 2 ? 'carré' : 'cube';
return fini({
statement: `On écrit la liste des ${mot}s des nombres entiers, dans l'ordre.\n**Quel est ${haut ? `le premier ${mot} plus grand que $${x}$` : `le dernier ${mot} plus petit que $${x}$`} ?**`, answer: v,
hint1: `Écris le début de la liste en calculant chaque ${mot} : $1^${n}$, $2^${n}$, $3^${n}$…`,
hint2: `Continue la liste jusqu'à dépasser $${x}$, puis relis la question : cherches-tu un ${mot} plus petit ou plus grand que $${x}$ ?`,
solution: `On calcule deux ${mot}s qui se suivent : $${a}^${n} = ${a ** n}$ et $${a + 1}^${n} = ${(a + 1) ** n}$.\nLe nombre $${x}$ est entre les deux. Le ${mot} cherché est donc $${v}$.`,
fautes: [[a + haut, `Tu as donné un nombre dont on calcule le ${mot}. On demande la valeur d'un ${mot} de la liste.`], [(a + 1 - haut) ** n, `C'est bien un ${mot} de la liste. Compare-le à $${x}$, puis relis la question.`]]
});
}
let a, b; do { a = R(2, 12); b = R(2, 5); } while (a * a === b ** 3 || a === b || Math.abs(a * a - b ** 3) > 60);
const c = a * a, d = b ** 3, v = Math.max(c, d);
return fini({
statement: `Comparer le carré de $${a}$ et le cube de $${b}$.\n**Quelle est la valeur du plus grand des deux ?**`, answer: v,
hint1: 'Écris chaque nombre comme un produit : un carré a deux facteurs, un cube en a trois.',
hint2: `Calcule $${rep(a, 2)}$ et $${rep(b, 3)}$, puis compare les deux résultats.`,
solution: `Le carré de $${a}$ est $${a}^2 = ${c}$. Le cube de $${b}$ est $${b}^3 = ${d}$.\nLe plus grand des deux est $${v}$.`,
fautes: [[Math.min(c, d), 'C\'est la valeur d\'une seule des deux puissances. As-tu bien calculé les deux avant de comparer ?'], [2 * a, `C'est le double de $${a}$. Le carré de $${a}$ est $${a} \\times ${a}$.`], [3 * b, `C'est le triple de $${b}$. Le cube de $${b}$ est $${rep(b, 3)}$.`]]
});
} else if (subType === 'calcul_puissance_base') {
const N = (x) => this._h5_n(x), fin = (title, v, statement, hint1, hint2, solution, F) => ({ chapterId: '5N4', tier: t, title, type: 'exact', statement, answer: this._h5_a(v), hint1, hint2, solution, fautes: F.filter(([x], i) => Number.isInteger(Math.round(x * 1e6) / 1e2) && Math.abs(x - v) > 1e-9 && F.findIndex(([y]) => Math.abs(y - x) < 1e-9) === i).map(([x, m]) => ({ a: this._h5_a(x), m })), _v: { k: '5N4.lu', f: 1 } });
const R = (a, b, ex) => this.randInt(a, b, ex), n = R(0, 2) ? 2 : 3, forme = R(0, 6), f = forme < 3 ? 0 : forme < 5 ? 1 : 2;
const a = n === 2 ? R(3, f === 2 ? 10 : 12, f === 2 ? [4] : []) : this.randChoice(f === 2 ? [2, 3, 4, 5] : [2, 3, 4, 5, 6, 10]), v = a ** n, P = `${a}^{${n}}`, prod = Array(n).fill(a).join(' \\times ');
const T = "Calcul de base d'une puissance", h1 = "L'exposant compte les facteurs égaux : écris la multiplication qui correspond.", h2 = n === 2 ? `Un carré a deux facteurs : écris $${a}$ deux fois.` : `Un cube a trois facteurs : multiplie les deux premiers, puis multiplie le résultat par $${a}$.`;
const FOIS = [a * n, `C'est $${a} \\times ${n}$. L'exposant $${n}$ n'est pas un facteur : il dit combien de fois écrire le facteur $${a}$.`], AUTRE = [a ** (5 - n), 'Compte les facteurs : un carré en a deux, un cube en a trois.'];
if (!f) return fin(T, v, `Calculer la valeur exacte de l'expression suivante :\n$$A = ${P}$$`, h1, h2, `$$${P} = ${prod} = ${N(v)}$$`, [FOIS, AUTRE]);
if (f === 1) return fin(T, v, `Un élève a écrit : « $${P} = ${N(a * n)}$ ». C'est faux.\n**Quelle est la valeur exacte de $${P}$ ?**`, h1, h2, `L'élève a multiplié $${a}$ par l'exposant. Or $${P}$ est un produit de $${n}$ facteurs égaux à $${a}$ :\n$$${P} = ${prod} = ${N(v)}$$`,
[[a * n, "C'est la valeur écrite par l'élève, et elle est fausse. L'exposant compte les facteurs."], AUTRE]);
return fin(T, v - a * n, `**De combien le résultat de $${P}$ dépasse-t-il celui de $${a} \\times ${n}$ ?**`, 'Ces deux calculs sont différents : fais-les séparément, puis compare les résultats.', h2,
`D'une part, $${P} = ${prod} = ${v}$. D'autre part, $${a} \\times ${n} = ${a * n}$.\nL'écart est $${v} - ${a * n} = ${v - a * n}$.`,
[[0, 'Les deux calculs ne donnent pas le même résultat. Écris le premier avec tous ses facteurs.'], [v, "C'est la valeur de la puissance. On demande un écart entre deux résultats."], [a * n, "C'est la valeur du second calcul. On demande un écart entre deux résultats."], [v + a * n, 'Tu as additionné les deux résultats. On demande de combien l\'un dépasse l\'autre.']]);
} else {
const N = (x) => this._h5_n(x), fin = (title, v, statement, hint1, hint2, solution, F) => ({ chapterId: '5N4', tier: t, title, type: 'exact', statement, answer: this._h5_a(v), hint1, hint2, solution, fautes: F.filter(([x], i) => Number.isInteger(Math.round(x * 1e6) / 1e2) && Math.abs(x - v) > 1e-9 && F.findIndex(([y]) => Math.abs(y - x) < 1e-9) === i).map(([x, m]) => ({ a: this._h5_a(x), m })), _v: { k: '5N4.lu', f: 1 } });
const n = this.randInt(0, 2) ? 2 : 3, a = n === 2 ? this.randInt(3, 12) : this.randChoice([2, 3, 4, 5, 6, 10]), f = this.randInt(0, 3), v = a ** n, P = `${a}^{${n}}`, prod = Array(n).fill(a).join(' \\times ');
return fin("Écrire sous forme de puissance puis calculer", v,
`Écrire sous la forme d'une puissance, puis calculer la valeur exacte :\n**${f < 2 ? `Le ${n === 2 ? 'carré' : 'cube'} de $${a}$` : f === 2 ? `$${prod}$` : `Le produit de ${n === 2 ? 'deux' : 'trois'} facteurs égaux à $${a}$`}.**\n*Saisir le résultat du calcul.*`,
'« Le carré » correspond à l\'exposant $2$, « le cube » à l\'exposant $3$ : l\'exposant est le nombre de facteurs égaux.',
f === 2 ? 'Quel nombre se répète ? Combien de fois ? Écris la puissance, puis fais les multiplications de gauche à droite.' : 'Écris d\'abord le produit avec tous ses facteurs, puis multiplie de gauche à droite.',
`**Étape 1** : le facteur $${a}$ se répète $${n}$ fois. On écrit $${P}$.\n**Étape 2** : $${P} = ${prod} = ${N(v)}$.`,
[[a * n, `C'est $${a} \\times ${n}$. L'exposant $${n}$ n'est pas un facteur : il dit combien de fois écrire le facteur $${a}$.`], [a ** (5 - n), 'Compte les facteurs : un carré en a deux, un cube en a trois.']]);
}
} else if (t === 2) {
const subType = this.randChoice([
'carre_1_a_12',
'retrouver_nombre_carre',
'priorite_carre_somme',
'priorite_puiss2_3'
]);
if (subType === 'carre_1_a_12') {
const N = (x) => this._h5_n(x), fin = (title, v, statement, hint1, hint2, solution, F) => ({ chapterId: '5N4', tier: t, title, type: 'exact', statement, answer: this._h5_a(v), hint1, hint2, solution, fautes: F.filter(([x], i) => Number.isInteger(Math.round(x * 1e6) / 1e2) && Math.abs(x - v) > 1e-9 && F.findIndex(([y]) => Math.abs(y - x) < 1e-9) === i).map(([x, m]) => ({ a: this._h5_a(x), m })), _v: { k: '5N4.lu', f: 1 } });
const f = this.randInt(0, 6), a = this.randInt(f < 3 ? 0 : 1, f < 3 ? 12 : 10), T = "Table des carrés de 0 à 12 (à connaître par cœur)", c = (x) => `${x} \\times ${x} = ${x * x}`;
if (f < 3) return fin(T, a * a, `Calculer de tête la valeur exacte du carré de $${a}$ :\n$$C = ${a}^2$$`, 'Le carré d\'un nombre, c\'est ce nombre multiplié par lui-même.', `Pose le produit : $${a} \\times ${a}$. Il est dans les tables de multiplication.`,
`D'après la table des carrés de $0$ à $12$ :\n$$${a}^2 = ${a} \\times ${a} = ${a * a}$$`, [[2 * a, `C'est $${a} \\times 2$, le double de $${a}$. Le carré de $${a}$ est $${a} \\times ${a}$.`], [a ** 3, `C'est le cube de $${a}$, avec trois facteurs. Un carré n'en a que deux.`]]);
if (f < 5) return fin(T, (a + 1) ** 2, `On écrit dans l'ordre les carrés des nombres entiers. En voici trois qui se suivent :\n$$${a * a} \\; ; \\; \\ldots \\; ; \\; ${(a + 2) ** 2}$$\n**Quel carré manque-t-il ?**`, 'Cherche de quels nombres entiers les deux carrés écrits sont les carrés.', `Quel nombre, multiplié par lui-même, donne $${a * a}$ ? Prends ensuite l'entier suivant.`,
`On reconnaît $${c(a)}$ et $${c(a + 2)}$.\nEntre $${a}$ et $${a + 2}$, il y a $${a + 1}$. Le carré manquant est $${c(a + 1)}$.`,
[[(a * a + (a + 2) ** 2) / 2, 'Tu as pris le milieu des deux nombres. Les carrés ne sont pas régulièrement espacés : récite la table.'], [a + 1, 'C\'est le nombre dont il faut calculer le carré. On demande le carré lui-même.'], [a * a + 1, 'Tu as ajouté $1$ au premier nombre. On cherche le carré suivant dans la table.']]);
const b = Math.min(12, a + this.randInt(2, 3)), v = b * b - a * a;
return fin(T, v, `**De combien le carré de $${b}$ dépasse-t-il le carré de $${a}$ ?**`, 'Calcule les deux carrés, puis compare-les.', `Écris les deux produits, $${b} \\times ${b}$ et $${a} \\times ${a}$. Quelle opération donne un écart ?`,
`$${c(b)}$ et $${c(a)}$.\nL'écart est $${b * b} - ${a * a} = ${v}$.`,
[[b - a, 'C\'est l\'écart entre les deux nombres de départ. On demande l\'écart entre leurs carrés.'], [(b - a) ** 2, 'C\'est le carré de l\'écart entre les deux nombres. Calcule d\'abord chaque carré, puis compare.'], [2 * (b - a), 'Tu as comparé les doubles. Le carré d\'un nombre, c\'est ce nombre multiplié par lui-même.'], [b * b, 'C\'est le plus grand des deux carrés. On demande de combien il dépasse l\'autre.'], [b * b + a * a, 'Tu as additionné les deux carrés. On demande un écart.']]);
} else if (subType === 'retrouver_nombre_carre') {
const N = (x) => this._h5_n(x), fin = (title, v, statement, hint1, hint2, solution, F) => ({ chapterId: '5N4', tier: t, title, type: 'exact', statement, answer: this._h5_a(v), hint1, hint2, solution, fautes: F.filter(([x], i) => Number.isInteger(Math.round(x * 1e6) / 1e2) && Math.abs(x - v) > 1e-9 && F.findIndex(([y]) => Math.abs(y - x) < 1e-9) === i).map(([x, m]) => ({ a: this._h5_a(x), m })), _v: { k: '5N4.lu', f: 1 } });
const f = this.randInt(0, 4), a = f < 3 ? this.randChoice([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 20, 30, 50]) : this.randInt(3, 12), c = a * a, T = "Retrouver le nombre positif dont le carré est donné", dix = a % 10 === 0 && a > 10;
const MOITIE = [c / 2, `Tu as divisé $${N(c)}$ par $2$. On cherche un nombre qui, multiplié par lui-même, donne $${N(c)}$.`];
if (f < 3) return fin(T, a, f < 2 ? `Retrouver le nombre positif $x$ dont le carré est $${N(c)}$ :\n$$x^2 = ${N(c)}$$` : `**Quel nombre entier positif faut-il multiplier par lui-même pour obtenir $${N(c)}$ ?**`,
'Parcours mentalement la table des carrés : quel nombre, multiplié par lui-même, donne le nombre de l\'énoncé ?', dix ? `Dans $${N(c)}$, les deux zéros viennent de $10 \\times 10$. Cherche ensuite d'où vient $${N(c / 100)}$.` : `Essaie un entier et compare son carré à $${N(c)}$ : faut-il prendre plus petit ou plus grand ?`,
`Comme $${a} \\times ${a} = ${N(c)}$, le nombre positif cherché est $${a}$.`, [MOITIE, [c / 4, `Tu as divisé $${N(c)}$ par $4$. On cherche deux facteurs égaux dont le produit est $${N(c)}$.`], [dix ? a / 10 : NaN, `Le carré de ce nombre n'a pas de zéros. Compare-le à $${N(c)}$.`], [c, 'C\'est le nombre donné, le carré. On cherche le nombre de départ.']]);
const plus = Math.random() < 0.5, k = this.randInt(1, 8, [c % 10, (c - a) / 2]), R = plus ? c + k : c - k;
return fin(T, a, `On choisit un nombre entier positif. On calcule son carré, puis on ${plus ? 'ajoute' : 'soustrait'} $${k}$. On trouve $${R}$.\n**Quel est le nombre choisi ?**`,
'Remonte le calcul : commence par annuler la dernière opération.', `Avant ${plus ? 'd\'ajouter' : 'de soustraire'} $${k}$, on avait un carré. Lequel ? Cherche ensuite de quel nombre c'est le carré.`,
`Avant ${plus ? 'd\'ajouter' : 'de soustraire'} $${k}$, on avait $${R} ${plus ? '-' : '+'} ${k} = ${c}$.\nOr $${a} \\times ${a} = ${c}$ : le nombre cherché est $${a}$.`,
[[c, 'Tu as bien annulé la dernière opération. Il reste à trouver le nombre dont c\'est le carré.'], MOITIE.map((x, i) => (i ? 'Tu as divisé le carré par $2$. On cherche un nombre qui, multiplié par lui-même, donne ce carré.' : x)), [plus ? R + k : R - k, 'Pour remonter un calcul, on fait l\'opération contraire. Ensuite, il reste un carré à reconnaître.']]);
} else if (subType === 'priorite_carre_somme') {
const a = this.randInt(2, 9);
const b = this.randInt(2, 6);
const ans = a + b * b;
return {
chapterId: '5N4',
tier: 2,
title: "Priorités opératoires avec les puissances : a + b²",
statement: `Calculer la valeur exacte de l'expression suivante :\n$$E = ${a} + ${b}^2$$`,
type: "exact",
answer: String(ans),
hint1: `La puissance est prioritaire sur l'addition : calcule d'abord $${b}^2 = ${b * b}$, puis additionne $${a}$.`,
solution: `1. Puissance prioritaire : $${b}^2 = ${b * b}$.\n2. Somme : $E = ${a} + ${b * b} = ${ans}$.`
};
} else {
const k = this.randInt(2, 5);
const base = this.randInt(2, 5);
const exp = this.randChoice([2, 3]);
const pVal = Math.pow(base, exp);
const ans = k * pVal;
return {
chapterId: '5N4',
tier: 2,
title: "Priorités : produit avec un carré ou un cube",
statement: `Calculer la valeur exacte de l'expression suivante :\n$$P = ${k} \\times ${base}^${exp}$$`,
type: "exact",
answer: String(ans),
hint1: `Attention : la puissance s'applique avant la multiplication ! Calcule d'abord $${base}^${exp} = ${pVal}$, puis multiplie par $${k}$.`,
solution: `$$P = ${k} \\times ${base}^${exp} = ${k} \\times ${pVal} = ${ans}$$`
};
}
} else if (t === 3) {
const subType = this.randChoice([
'comparaison_puissances',
'vrai_faux_puissances',
'calcul_combine_puissances'
]);
if (subType === 'comparaison_puissances') {
const cases = [
{ leftExpr: '2^3', leftVal: 8, rightExpr: '3^2', rightVal: 9, comp: '<' },
{ leftExpr: '4^2', leftVal: 16, rightExpr: '2 \\times 8', rightVal: 16, comp: '=' },
{ leftExpr: '5^2', leftVal: 25, rightExpr: '2 \\times 5', rightVal: 10, comp: '>' },
{ leftExpr: '10^2', leftVal: 100, rightExpr: '100', rightVal: 100, comp: '=' },
{ leftExpr: '6^2', leftVal: 36, rightExpr: '6 \\times 2', rightVal: 12, comp: '>' },
{ leftExpr: '3^3', leftVal: 27, rightExpr: '3 \\times 3', rightVal: 9, comp: '>' },
{ leftExpr: '4^3', leftVal: 64, rightExpr: '8^2', rightVal: 64, comp: '=' },
{ leftExpr: '1^3', leftVal: 1, rightExpr: '1^2', rightVal: 1, comp: '=' }
];
const rn = (a, b) => this.randInt(a, b), F = x => this._h5_n(x);
const cmp = (l, r) => (l < r ? '<' : l > r ? '>' : '=');
const mk = (le, lv, re, rv) => (this.randInt(0, 1)
? { leftExpr: le, leftVal: F(lv), rightExpr: re, rightVal: F(rv), comp: cmp(lv, rv) }
: { leftExpr: re, leftVal: F(rv), rightExpr: le, rightVal: F(lv), comp: cmp(rv, lv) });
const gen = [
() => cases[rn(0, cases.length - 1)],
() => { const a = rn(2, 7), b = rn(2, 7), n = rn(2, 3), m = rn(2, 3); return mk(`${a}^${n}`, a ** n, `${b}^${m}`, b ** m); },
() => { const a = rn(2, 12); return mk(`${a}^2`, a * a, `2 \\times ${a}`, 2 * a); },
() => { const a = rn(2, 6); return mk(`${a}^3`, a ** 3, `3 \\times ${a}`, 3 * a); },
() => { const k = this.randChoice([2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 15]); return mk(`${F(k / 10)}^2`, k * k / 100, F(k / 10), k / 10); },
() => { const n = rn(2, 3), z = n + rn(-1, 1); return mk(`10^${n}`, 10 ** n, F(10 ** z), 10 ** z); },
() => { const a = rn(0, 6); return mk(`${a}^2`, a * a, `${a}^3`, a ** 3); }
];
const item = this.randChoice(gen)();
const correctSymbol = item.comp === '<' ? '$<$' : (item.comp === '>' ? '$>$' : '$=$');
const opts = ['$<$', '$>$', '$=$'];
return {
chapterId: '5N4',
tier: 3,
title: "Comparer deux puissances avec <, > ou =",
statement: `Comparer les deux nombres suivants. Choisir le bon symbole pour compléter :\n$$${item.leftExpr} \\dots ${item.rightExpr}$$`,
type: "mcq",
options: opts,
answer: correctSymbol,
correctIndex: opts.indexOf(correctSymbol),
hint1: `Calcule la valeur de gauche ($${item.leftExpr}$) et la valeur de droite ($${item.rightExpr}$) séparément.`,
solution: `1. Membre de gauche : $${item.leftExpr} = ${item.leftVal}$.\n2. Membre de droite : $${item.rightExpr} = ${item.rightVal}$.\nComme $${item.leftVal} ${item.comp} ${item.rightVal}$, on a : **$${item.leftExpr} ${item.comp} ${item.rightExpr}$**.`
};
} else if (subType === 'vrai_faux_puissances') {
const cases = [
{
aff: "« $2^3 = 6$ »",
ans: "faux",
just: "$2^3 = 2 \\times 2 \\times 2 = 8 \\neq 6$ (on ne multiplie pas la base par l'exposant !)."
},
{
aff: "« $0^2 = 0$ »",
ans: "vrai",
just: "$0^2 = 0 \\times 0 = 0$."
},
{
aff: "« Le carré de 8 est égal au double de 8 »",
ans: "faux",
just: "Le carré de 8 vaut $8^2 = 64$, alors que le double de 8 vaut $2 \\times 8 = 16$. Or $64 \\neq 16$."
},
{
aff: "« $10^3 = 1\\,000$ »",
ans: "vrai",
just: "$10^3 = 10 \\times 10 \\times 10 = 1\\,000$."
},
{
aff: "« $3^2 = 6$ »",
ans: "faux",
just: "$3^2 = 3 \\times 3 = 9 \\neq 6$."
},
{
aff: "« Le cube de 4 vaut 64 »",
ans: "vrai",
just: "$4^3 = 4 \\times 4 \\times 4 = 64$."
}
];
const rn = (a, b) => this.randInt(a, b), F = x => this._h5_n(x);
const vf = (aff, ok, just) => ({ aff, ans: ok ? 'vrai' : 'faux', just });
const gen = [
() => cases[rn(0, cases.length - 1)],
() => { const a = rn(2, 6), n = rn(2, 3), w = this.randInt(0, 1) ? a ** n : a * n;
return vf(`$${a}^${n} = ${F(w)}$`, w === a ** n, `$${a}^${n} = ${Array(n).fill(a).join(' \\times ')} = ${F(a ** n)}$${w === a ** n ? '' : ` et non $${a} \\times ${n} = ${F(a * n)}$`}.`); },
() => { const a = rn(3, 12), w = this.randInt(0, 1) ? a * a : 2 * a;
return vf(`Le carré de ${a} est égal à ${F(w)}`, w === a * a, `Le carré de ${a} vaut $${a}^2 = ${a} \\times ${a} = ${F(a * a)}$${w === a * a ? '' : ` ; $${F(2 * a)}$ est le double de ${a}`}.`); },
() => { const n = rn(2, 3), z = n + this.randChoice([0, 0, -1, 1]);
return vf(`$10^${n} = ${F(10 ** z)}$`, z === n, `$10^${n}$ s'écrit avec un 1 suivi de ${n} zéros : $10^${n} = ${F(10 ** n)}$.`); },
() => { const a = rn(0, 1), e = rn(2, 3), w = this.randChoice([0, 1, e]);
return vf(`$${a}^${e} = ${w}$`, w === a ** e, `$${a}^${e} = ${Array(e).fill(a).join(' \\times ')} = ${a ** e}$.`); },
() => { const a = rn(2, 5), w = this.randInt(0, 1) ? a ** 3 : 3 * a;
return vf(`Le cube de ${a} vaut ${F(w)}`, w === a ** 3, `Le cube de ${a} vaut $${a}^3 = ${a} \\times ${a} \\times ${a} = ${F(a ** 3)}$.`); }
];
const item = this.randChoice(gen)();
const correctText = item.ans === 'vrai' ? 'Vrai' : 'Faux';
const opts = ['Vrai', 'Faux'];
return {
chapterId: '5N4',
tier: 3,
title: "Vrai ou Faux ? (Justification par le calcul)",
statement: `L'affirmation suivante est-elle vraie ou fausse ?\n> **« ${item.aff.replace(/^« | »$/g, '')} »**`,
type: "mcq",
options: opts,
answer: correctText,
correctIndex: opts.indexOf(correctText),
hint1: "Effectue le calcul exact au brouillon avant de répondre.",
solution: `L'affirmation est **${item.ans === 'vrai' ? 'VRAIE' : 'FAUSSE'}**.\n*Justification* : ${item.just}`
};
} else {
const R = (a, b) => this.randInt(a, b), PUIS = (a, n) => a ** n, FOIS = (a, n) => a * n;
let item, ans;
do {
const a = R(2, 6), b = R(3, 10), c = R(2, 4), k = R(2, 6), d = R(1, 12), A = a ** 3, B = b * b, C3 = c ** 3;
item = [
{ expr: `${a}^3 + ${b}^2`, v: (p) => p(a, 3) + p(b, 2), step: `${A} + ${B}` },
{ expr: `${b}^2 - ${a}^3`, v: (p) => p(b, 2) - p(a, 3), step: `${B} - ${A}` },
{ expr: `${a}^3 - ${b}^2`, v: (p) => p(a, 3) - p(b, 2), step: `${A} - ${B}` },
{ expr: `${c}^3 \\times ${k} - ${d}`, v: (p) => p(c, 3) * k - d, step: `${C3} \\times ${k} - ${d} = ${C3 * k} - ${d}` },
{ expr: `${d} + ${k} \\times ${b}^2`, v: (p) => d + k * p(b, 2), step: `${d} + ${k} \\times ${B} = ${d} + ${k * B}` },
{ expr: `${b}^2 + ${c}^3 \\times ${k}`, v: (p) => p(b, 2) + p(c, 3) * k, step: `${B} + ${C3} \\times ${k} = ${B} + ${C3 * k}` },
{ expr: `${b}^2 + ${c}^2 - ${a}^3`, v: (p) => p(b, 2) + p(c, 2) - p(a, 3), step: `${B} + ${c * c} - ${A} = ${B + c * c} - ${A}` }
][R(0, 6)];
ans = item.v(PUIS);
} while (ans < 1 || ans > 300 || ans === item.v(FOIS));
return {
chapterId: '5N4',
tier: 3,
title: "Calcul combiné avec des puissances",
statement: `Calculer la valeur exacte de l'expression suivante :\n$$C = ${item.expr}$$`,
type: "exact",
answer: String(ans),
hint1: "Calcule chaque puissance en priorité, puis effectue les multiplications/additions/soustractions.",
solution: `1. Calcul des puissances, puis des produits s'il y en a : $${item.step}$.\n2. Résultat final : $$C = ${ans}$$`,
_v: { k: '5N4.expr' }
};
}
} else {
const subType = this.randChoice([
'priorite_parentheses_carre',
'priorite_double_produit',
'priorite_quotient_fraction',
'priorite_imbriquee'
]);
if (subType === 'priorite_parentheses_carre') {
const R = (a, b) => this.randInt(a, b), N = (x) => this._h5_n(x);
let item;
do {
const a = R(3, 5), b = R(3, 6), c = R(2, 4), k = R(2, 5), j = R(2, 4), g = R(3, 6), n = R(2, 3), h = R(7, 12), A = a * a, B = b * b, m = A + g;
item = [
() => ({ expr: `(${m} - ${a}^2)^${n} + ${k} \\times ${b}^2`, ans: g ** n + k * B, steps: [`Puissance intérieure : $${a}^2 = ${A}$.`, `Parenthèses : $${m} - ${A} = ${g}$.`, `Puissances : $${g}^${n} = ${g ** n}$ et $${b}^2 = ${B}$.`, `Multiplication : $${k} \\times ${B} = ${k * B}$.`, `Addition finale : $${g ** n} + ${k * B} = ${g ** n + k * B}$.`] }),
() => ({ expr: `(${m} - ${a}^2)^3 - ${k} \\times ${b}^2`, ans: g ** 3 - k * B, steps: [`Puissance intérieure : $${a}^2 = ${A}$.`, `Parenthèses : $${m} - ${A} = ${g}$.`, `Puissances : $${g}^3 = ${g ** 3}$ et $${b}^2 = ${B}$.`, `Multiplication : $${k} \\times ${B} = ${k * B}$.`, `Soustraction finale : $${g ** 3} - ${k * B} = ${g ** 3 - k * B}$.`] }),
() => ({ expr: `${k} \\times (${j} + ${a})^2 - ${b} \\times ${c}^3`, ans: k * (j + a) ** 2 - b * c ** 3, steps: [`Parenthèses : $${j} + ${a} = ${j + a}$.`, `Puissances : $${j + a}^2 = ${(j + a) ** 2}$ et $${c}^3 = ${c ** 3}$.`, `Multiplications : $${k} \\times ${(j + a) ** 2} = ${k * (j + a) ** 2}$ et $${b} \\times ${c ** 3} = ${b * c ** 3}$.`, `Soustraction finale : $${k * (j + a) ** 2} - ${b * c ** 3} = ${k * (j + a) ** 2 - b * c ** 3}$.`] }),
() => ({ expr: `${h}^2 - (${m} - ${a}^2)^2`, ans: h * h - g * g, steps: [`Puissance intérieure : $${a}^2 = ${A}$.`, `Parenthèses : $${m} - ${A} = ${g}$.`, `Puissances : $${h}^2 = ${h * h}$ et $${g}^2 = ${g * g}$.`, `Soustraction finale : $${h * h} - ${g * g} = ${h * h - g * g}$.`] }),
() => ({ expr: `${k} \\times (${c}^3 - ${c ** 3 - g})^2 + ${b}^2`, ans: c ** 3 - g < 1 ? 0 : k * g * g + B, steps: [`Puissance intérieure : $${c}^3 = ${c ** 3}$.`, `Parenthèses : $${c ** 3} - ${c ** 3 - g} = ${g}$.`, `Puissances : $${g}^2 = ${g * g}$ et $${b}^2 = ${B}$.`, `Multiplication : $${k} \\times ${g * g} = ${k * g * g}$.`, `Addition finale : $${k * g * g} + ${B} = ${k * g * g + B}$.`] })
][R(0, 4)]();
} while (item.ans < 1 || item.ans > 400);
return {
chapterId: '5N4',
tier: 4,
title: "Priorités opératoires : parenthèses et puissances",
statement: `Calculer la valeur exacte de l'expression suivante en respectant les priorités opératoires :\n$$A = ${item.expr}$$`,
type: "exact",
answer: String(item.ans),
hint1: "Rappel des priorités : 1) Parenthèses (en calculant les puissances à l'intérieur), 2) Puissances extérieures, 3) Multiplications, 4) Additions/Soustractions.",
solution: `Détail étape par étape :\n${item.steps.map((s, idx) => `${idx + 1}. ${s}`).join('\n')}\n**Résultat final : $A = ${N(item.ans)}$**`,
_v: { k: '5N4.expr' }
};
} else if (subType === 'priorite_double_produit') {
const R = (a, b) => this.randInt(a, b), N = (x) => this._h5_n(x);
let item;
do {
const a = R(2, 5), b = R(3, 9), c = R(2, 5), k = R(2, 7), j = R(2, 5), A = a ** 3, B = b * b, D = c ** 3, moins = R(0, 1) === 1, s = moins ? '-' : '+', op = moins ? 'Soustraction' : 'Addition', r = (x, y) => (moins ? x - y : x + y);
item = [
() => ({ expr: `${k} \\times ${a}^3 ${s} ${j} \\times ${b}^2`, ans: r(k * A, j * B), steps: `1. Puissances prioritaires : $${a}^3 = ${A}$ et $${b}^2 = ${B}$.\n2. Multiplications : $${k} \\times ${A} = ${k * A}$ et $${j} \\times ${B} = ${j * B}$.\n3. ${op} : $${k * A} ${s} ${j * B} = ${N(r(k * A, j * B))}$.` }),
() => ({ expr: `${k} \\times ${b}^2 ${s} ${j} \\times ${a}^3`, ans: r(k * B, j * A), steps: `1. Puissances prioritaires : $${b}^2 = ${B}$ et $${a}^3 = ${A}$.\n2. Multiplications : $${k} \\times ${B} = ${k * B}$ et $${j} \\times ${A} = ${j * A}$.\n3. ${op} : $${k * B} ${s} ${j * A} = ${N(r(k * B, j * A))}$.` }),
() => ({ expr: `${a}^3 \\times ${b}^2 ${s} ${k} \\times ${c}^3`, ans: a === c || A * B > 600 ? 0 : r(A * B, k * D), steps: `1. Puissances prioritaires : $${a}^3 = ${A}$, $${b}^2 = ${B}$ et $${c}^3 = ${D}$.\n2. Multiplications : $${A} \\times ${B} = ${A * B}$ et $${k} \\times ${D} = ${k * D}$.\n3. ${op} : $${A * B} ${s} ${k * D} = ${N(r(A * B, k * D))}$.` }),
() => ({ expr: `10^3 - ${k} \\times ${a}^3`, ans: 1000 - k * A, steps: `1. Puissances prioritaires : $10^3 = 1\\,000$ et $${a}^3 = ${A}$.\n2. Multiplication : $${k} \\times ${A} = ${k * A}$.\n3. Soustraction : $1\\,000 - ${k * A} = ${N(1000 - k * A)}$.` })
][R(0, 3)]();
} while (item.ans < 1 || item.ans > 1000);
return {
chapterId: '5N4',
tier: 4,
title: "Priorités opératoires : produits de puissances",
statement: `Calculer la valeur exacte de l'expression suivante :\n$$B = ${item.expr}$$`,
type: "exact",
answer: String(item.ans),
hint1: "Calcule d'abord TOUTES les puissances, puis effectue les multiplications, et termine par la soustraction ou l'addition.",
solution: `${item.steps}\n**Résultat final : $B = ${N(item.ans)}$**`,
_v: { k: '5N4.expr' }
};
} else if (subType === 'priorite_quotient_fraction') {
const R = (a, b) => this.randInt(a, b), hauts = [], bas = [], par = {};
for (let a = 3; a <= 10; a++) {
for (let b = 2; b < a; b++) hauts.push([`${a}^2 + ${b}^2`, `${a * a} + ${b * b}`, a * a + b * b], [`${a}^2 - ${b}^2`, `${a * a} - ${b * b}`, a * a - b * b]);
const h = R(1, 9); if (h < a * a) hauts.push([`${a}^2 - ${h}`, `${a * a} - ${h}`, a * a - h], [`${a}^2 + ${h}`, `${a * a} + ${h}`, a * a + h]);
if (a < 6) { const c = R(2, 5); hauts.push([`${a}^3 - ${h}`, `${a ** 3} - ${h}`, a ** 3 - h], [`${a}^3 + ${c}^2`, `${a ** 3} + ${c * c}`, a ** 3 + c * c]); }
}
for (let k = 2; k <= 5; k++) for (let c = 2; c <= 4; c++) bas.push([`${k} \\times ${c}^2`, `${k} \\times ${c * c}`, k * c * c], [`${k} \\times ${c + 3}`, '', k * (c + 3)]);
for (let c = 3; c <= 5; c++) { const h = R(1, 6); bas.push([`${c}^2 - ${h}`, `${c * c} - ${h}`, c * c - h]); }
bas.push(['2^3', '', 8], ['3^3', '', 27], ['4^2', '', 16]);
for (const x of hauts) for (const y of bas) { const q = x[2] / y[2]; if (Number.isInteger(q) && q > 1 && q < 13) (par[q] = par[q] || []).push([x, y]); }
const ans = Number(this.randChoice(Object.keys(par))), [x, y] = this.randChoice(par[ans]);
const steps = `$$C = \\frac{${x[0]}}{${y[0]}} = \\frac{${x[1]}}{${y[1] || y[2]}} = \\frac{${x[2]}}{${y[2]}} = ${ans}$$`;
return {
chapterId: '5N4',
tier: 4,
title: "Écriture fractionnaire et puissances",
statement: `Calculer la valeur exacte du quotient suivant :\n$$C = \\frac{${x[0]}}{${y[0]}}$$`,
type: "exact",
answer: String(ans),
hint1: "Le trait de fraction agit comme des parenthèses : calcule en gardant la fraction entière à chaque étape.",
solution: `On calcule tout le numérateur et tout le dénominateur, puis on divise :\n${steps}\n**Résultat final : $C = ${ans}$**`,
_v: { k: '5N4.expr' }
};
} else {
const R = (a, b) => this.randInt(a, b), N = (x) => this._h5_n(x);
let item;
do {
const a = R(4, 11), b = R(3, a - 1), c = R(2, 4), d = R(3, 5), e = R(2, 6), k = R(2, 5), j = R(2, 4), h = R(1, 9), A = a * a, B = b * b, D = c ** 3, E = d * d;
item = [
() => ({ expr: `${100 * (j - 1)} - ${k} \\times (${a}^2 - ${b}^2) + ${j} \\times ${c}^3`, ans: 100 * (j - 1) < k * (A - B) ? 0 : 100 * (j - 1) - k * (A - B) + j * D, steps: `1. Parenthèses : $${a}^2 - ${b}^2 = ${A} - ${B} = ${A - B}$.\n2. Puissance isolée : $${c}^3 = ${D}$.\n3. Multiplications : $${k} \\times ${A - B} = ${k * (A - B)}$ et $${j} \\times ${D} = ${j * D}$.\n4. Calcul de gauche à droite : $${100 * (j - 1)} - ${k * (A - B)} + ${j * D} = ${100 * (j - 1) - k * (A - B)} + ${j * D} = ${100 * (j - 1) - k * (A - B) + j * D}$.` }),
() => ({ expr: `${k} \\times (${b}^2 - ${c}^3) - (${d + 1}^2 - ${d}^2)^2`, ans: B <= D ? 0 : k * (B - D) - (2 * d + 1) ** 2, steps: `1. Première parenthèse : $${b}^2 - ${c}^3 = ${B} - ${D} = ${B - D}$.\n2. Seconde parenthèse : $${d + 1}^2 - ${d}^2 = ${(d + 1) ** 2} - ${E} = ${2 * d + 1}$, puis au carré : $${2 * d + 1}^2 = ${(2 * d + 1) ** 2}$.\n3. Multiplication : $${k} \\times ${B - D} = ${k * (B - D)}$.\n4. Soustraction : $${k * (B - D)} - ${(2 * d + 1) ** 2} = ${k * (B - D) - (2 * d + 1) ** 2}$.` }),
() => ({ expr: `(${b}^2 - ${h}) \\times (${c}^3 - ${d}^2)`, ans: D <= E || B - h < 2 ? 0 : (B - h) * (D - E), steps: `1. Première parenthèse : $${b}^2 - ${h} = ${B} - ${h} = ${B - h}$.\n2. Deuxième parenthèse : $${c}^3 - ${d}^2 = ${D} - ${E} = ${D - E}$.\n3. Multiplication : $${B - h} \\times ${D - E} = ${N((B - h) * (D - E))}$.` }),
() => ({ expr: `${j} \\times (${a}^2 - ${b}^2) - ${k} \\times ${c}^3`, ans: j * (A - B) - k * D, steps: `1. Parenthèses : $${a}^2 - ${b}^2 = ${A} - ${B} = ${A - B}$.\n2. Puissance isolée : $${c}^3 = ${D}$.\n3. Multiplications : $${j} \\times ${A - B} = ${j * (A - B)}$ et $${k} \\times ${D} = ${k * D}$.\n4. Soustraction : $${j * (A - B)} - ${k * D} = ${j * (A - B) - k * D}$.` }),
() => ({ expr: `${k} \\times (${c}^3 + ${h}) - ${j} \\times (${d}^2 + ${e})`, ans: k * (D + h) - j * (E + e), steps: `1. Parenthèses : $${c}^3 + ${h} = ${D} + ${h} = ${D + h}$ et $${d}^2 + ${e} = ${E} + ${e} = ${E + e}$.\n2. Multiplications : $${k} \\times ${D + h} = ${k * (D + h)}$ et $${j} \\times ${E + e} = ${j * (E + e)}$.\n3. Soustraction : $${k * (D + h)} - ${j * (E + e)} = ${k * (D + h) - j * (E + e)}$.` }),
() => ({ expr: `(${a}^2 - ${b}^2) \\div (${c}^3 - ${D - e}) + ${d}^2`, ans: D - e < 1 || (A - B) % e ? 0 : (A - B) / e + E, steps: `1. Parenthèses : $${a}^2 - ${b}^2 = ${A} - ${B} = ${A - B}$ et $${c}^3 - ${D - e} = ${D} - ${D - e} = ${e}$.\n2. Division prioritaire : $${A - B} \\div ${e} = ${(A - B) / e}$.\n3. Puissance : $${d}^2 = ${E}$.\n4. Addition : $${(A - B) / e} + ${E} = ${(A - B) / e + E}$.` })
][R(0, 5)]();
} while (item.ans < 1 || item.ans > 500);
return {
chapterId: '5N4',
tier: 4,
title: "Enchaînement complexe avec puissances et parenthèses",
statement: `Calculer la valeur exacte de l'expression suivante :\n$$D = ${item.expr}$$`,
type: "exact",
answer: String(item.ans),
hint1: "Respecte l'ordre : 1) Parenthèses, 2) Puissances, 3) Multiplications et Divisions, 4) Additions et Soustractions de gauche à droite.",
solution: `${item.steps}\n**Résultat final : $D = ${N(item.ans)}$**`,
_v: { k: '5N4.expr' }
};
}
}
},
_h5_cfg5N4() {
const DEF = "**Définition** : $a^2 = a \\times a$ se lit « $a$ au carré » et $a^3 = a \\times a \\times a$ se lit « $a$ au cube » ; $a$ est la base, le petit nombre écrit en haut à droite est l'exposant.";
const PRI = "**Priorités** : on calcule d'abord les parenthèses, puis les **carrés et les cubes**, puis les multiplications et divisions, enfin les additions et soustractions.";
return {
old: [3, 3, 2, 2],
ban: /seule puissance/,
force1: /Vrai ou Faux/,
h1: [
[/Écrire sous forme de puissance puis calculer/, "« Le carré » correspond à l'exposant 2 et « le cube » à l'exposant 3 : écris la multiplication répétée."],
[/Carrés et cubes à connaître/, "Écris le produit de facteurs égaux, puis calcule-le."],
[/Calcul de base/, "Écris la multiplication répétée correspondant à la puissance, puis calcule-la de proche en proche."],
[/exposant/, "L'exposant est le petit nombre écrit en haut à droite."],
[/base/, "La base est le nombre qui est multiplié par lui-même."],
[/Table des carrés/, "Multiplie le nombre par lui-même (table de multiplication)."],
[/Retrouver le nombre positif/, "Parcours mentalement la table des carrés : quel nombre, multiplié par lui-même, donne le nombre de l'énoncé ?"],
[/produit avec un carré ou un cube/, "Calcule d'abord la puissance, puis effectue la multiplication."],
[/a \+ b²/, "Calcule d'abord le carré, puis effectue l'addition."],
[/Calcul combiné/, "Calcule chaque puissance séparément, puis effectue l'opération qui les relie."],
[/Comparer deux puissances/, "Calcule séparément chacun des deux membres, puis compare les résultats."],
[/Vrai ou Faux/, "Effectue le calcul au brouillon en écrivant la multiplication répétée, puis compare avec l'affirmation."],
[/produits de puissances/, "Calcule d'abord toutes les puissances, puis les multiplications, et termine par l'addition ou la soustraction."],
[/parenthèses et puissances/, "Commence par les parenthèses, élève ensuite au carré, puis calcule les autres puissances avant les multiplications."],
[/Enchaînement complexe/, "Calcule le contenu de chaque parenthèse (puissances d'abord), puis termine en respectant les priorités."],
[/Écriture fractionnaire/, "Calcule séparément le numérateur et le dénominateur, puis divise."]
],
h2: [
[/Retrouver le nombre positif|Table des carrés/, "**Carré d'un nombre** : $a^2 = a \\times a$. Les carrés des entiers jusqu'à douze sont à connaître par cœur (on les retrouve grâce aux tables de multiplication)."],
[/Carrés et cubes à connaître/, "Dans le produit écrit à l'indice 1 : si un facteur vaut $0$, le produit vaut $0$ ; multiplier par $1$ ne change pas un nombre ; multiplier par $10$ ajoute un zéro à droite d'un entier."],
[/Priorités|Calcul combiné|Enchaînement|fractionnaire/, PRI]
],
h2def: [DEF, DEF, DEF, PRI],
f: {
1: ['carre_cube_calc', 'ecrire_carre_cube'],
2: ['ecrire_carre_cube', 'decimal_carre', 'aire_carre', 'cube_volume'],
3: ['carre_ou_cube', 'valeur_litterale', 'somme_carres', 'encadrer_carre', 'decimal_carre'],
4: ['cubes', 'encadrer_carre', 'parentheses_puissance', 'decimal_cube', 'deux_ecritures', 'papl']
}
};
},
_h5_gen5N4(t, fam) {
const R = (a, b, ex) => this.randInt(a, b, ex), N = x => this._h5_n(x);
const DEF = "**Définition** : $a^2 = a \\times a$ (« $a$ au carré ») et $a^3 = a \\times a \\times a$ (« $a$ au cube »).";
const rep = (a, n) => Array(n).fill(a).join(' \\times ');
const virgule2 = k => `Calcule $${k} \\times ${k}$ sans la virgule, puis place la virgule : le résultat a deux chiffres après la virgule.`;
const virgule3 = k => `Calcule $${k} \\times ${k} \\times ${k}$ sans la virgule, puis place la virgule : le résultat a trois chiffres après la virgule.`;
if (fam === 'papl') fam = this.randChoice(['doublement', 'triplement', 'seuil_puissance']);
if (fam === 'carre_cube_calc') {
if (R(0, 2) === 0) {
const f = R(0, 3), a = this.randChoice([[0, 1, 2, 3, 4, 5, 6, 10], [2, 3, 4, 5, 6, 10], [2, 4, 5, 6, 10], [5, 6, 7, 8, 9, 11, 20, 30]][f]), c = N(a * a), v = a ** 3;
return this._h5_q(Object.assign({
title: 'Calculer un cube',
statement: [`Calculer :\n$$${a}^{3}$$`, `**Quel est le cube de $${a}$ ?**`, `Calculer :\n$$${rep(a, 3)}$$`, `On donne $${a}^2 = ${c}$.\n**Calculer $${a}^3$.**`][f],
answer: String(v),
hint1: [`Écris $${a}^{3}$ comme un produit de $3$ facteurs égaux à $${a}$.`, `Écris le cube de $${a}$ comme un produit de $3$ facteurs égaux à $${a}$.`, 'Avance pas à pas : multiplie les deux premiers facteurs, puis multiplie le résultat par le troisième.', `Écris $${a}^2$ et $${a}^3$ comme des produits. Combien de facteurs y a-t-il en plus dans le second ?`][f],
hint2: f === 2 ? 'Le produit des deux premiers facteurs est un carré à connaître par cœur. Il reste une multiplication.' : f === 3 ? `On passe du carré au cube avec un facteur de plus : $${a}^3 = ${a}^2 \\times ${a}$.` : DEF + " Attention : on ne multiplie pas le nombre par l'exposant.",
solution: f === 3 ? `**Étape 1** : $${a}^3 = ${rep(a, 3)} = ${a}^2 \\times ${a}$.\n**Étape 2** : on remplace $${a}^2$ par sa valeur : $${c} \\times ${a} = ${N(v)}$.\n**Conclusion** : $${a}^3 = ${N(v)}$.` : `**Étape 1** : $${a}^{3} = ${rep(a, 3)}$.\n**Étape 2** : de proche en proche : $${a} \\times ${a} = ${c}$, puis $${c} \\times ${a} = ${N(v)}$.\n**Conclusion** : $${a}^{3} = ${N(v)}$.`,
_v: { k: '5N4.cub' }
}, f === 2 ? { fautes: [{ a: String(3 * a), m: 'Tu as additionné les trois nombres. Ici, les signes sont des multiplications.' }, { a: String(a * a), m: 'Tu as multiplié deux facteurs seulement. Combien y en a-t-il ?' }] }
: f === 3 ? { fautes: [{ a: String(3 * a * a), m: `Tu as multiplié $${c}$ par $3$. Dans $${a}^3$, le facteur qui se répète est $${a}$, et non $3$.` }, { a: String(a * a), m: 'C\'est le carré, déjà donné dans l\'énoncé. Un cube a un facteur de plus.' }, { a: String(3 * a), m: `C'est $${a} \\times 3$. L'exposant $3$ n'est pas un facteur : il compte les facteurs.` }, { a: String(a ** 4), m: `Tu as multiplié $${c}$ par lui-même. Combien de facteurs $${a}$ y a-t-il alors ?` }] } : {}));
}
const fin = (title, v, statement, hint1, hint2, solution, F) => ({ chapterId: '5N4', tier: t, title, type: 'exact', statement, answer: this._h5_a(v), hint1, hint2, solution, fautes: F.filter(([x], i) => Number.isInteger(Math.round(x * 1e6) / 1e2) && Math.abs(x - v) > 1e-9 && F.findIndex(([y]) => Math.abs(y - x) < 1e-9) === i).map(([x, m]) => ({ a: this._h5_a(x), m })), _v: { k: '5N4.lu', f: 1 } });
const a = R(0, 3) ? R(0, 12, [2]) : this.randChoice([20, 30, 40, 50, 60, 70, 80, 90, 100]), d = a / 10, v = a * a, dix = a > 12;
return fin('Calculer un carré', v, R(0, 1) ? `Calculer :\n$$${a}^{2}$$` : `**Quel est le carré de $${a}$ ?**`, `Le carré de $${a}$ est un produit de deux facteurs égaux à $${a}$.`,
dix ? `Écris $${a} = ${d} \\times 10$. Dans le carré, le facteur $10$ apparaît deux fois.` : 'Écris le produit, puis cherche-le dans les tables. On ne multiplie pas le nombre par l\'exposant.',
`**Étape 1** : $${a}^{2} = ${a} \\times ${a}$.\n${dix ? `**Étape 2** : $${d} \\times ${d} = ${d * d}$ et $10 \\times 10 = 100$.\n` : ''}**Conclusion** : $${a}^{2} = ${N(v)}$.`,
[[2 * a, `C'est $${a} \\times 2$, le double de $${a}$. Le carré de $${a}$ est $${a} \\times ${a}$.`], [dix ? v / 10 : NaN, 'Chacun des deux facteurs se termine par un zéro. As-tu tenu compte des deux ?'], [a ** 3, `C'est le cube de $${a}$, avec trois facteurs. Un carré n'en a que deux.`]]);
}
if (fam === 'ecrire_carre_cube') {
const cube = R(0, 2) === 0, b = cube ? this.randChoice([2, 3, 4, 5, 6, 10]) : R(2, 12), n = cube ? 3 : 2, v = b ** n, V = N(v);
const mot = cube ? 'cube' : 'carré', f = cube ? this.randChoice([0, 1, 2, 3, 5, 5, 6, 6].concat(t === 2 ? [4] : [])) : R(0, 3);
const [boite, u] = this.randChoice([['Un dé géant', 'dm'], ['Une boîte', 'cm'], ['Une caisse', 'dm']]), faux = cube ? this.randChoice({ 8: [4, 6], 27: [9, 13, 2], 64: [8, 16, 2], 125: [25, 15, 3], 216: [36, 72, 4], 1000: [100, 20, 5] }[v]) : 0;
return this._h5_q({
title: cube ? 'Écrire un nombre comme un cube' : 'Écrire un nombre comme un carré',
statement: [
`Compléter avec le nombre positif $x$ :\n$$${V} = x^{${n}}$$`,
`Le ${mot} d'un nombre entier positif est égal à $${V}$.\n**Quel est ce nombre ?**`,
`Le même nombre positif est caché ${cube ? 'trois' : 'deux'} fois :\n$$${rep('\\ldots', n)} = ${V}$$\n**Quel est ce nombre ?**`,
cube ? `On assemble $${V}$ petits cubes identiques pour former un grand cube plein.\n**Combien y a-t-il de petits cubes le long d'une arête du grand cube ?**` : `On range $${V}$ carreaux carrés identiques pour former un grand carré plein.\n**Combien y a-t-il de carreaux le long d'un côté du grand carré ?**`,
`On multiplie un nombre positif par son carré. On trouve $${V}$.\n**Quel est ce nombre ?**`,
`$${V}$ est le cube d'un nombre entier. Lina propose $${faux}$, mais ce n'est pas le bon nombre.\n**Quel est ce nombre entier ?**`,
`${boite} a la forme d'un cube. Son volume est $${V}$ ${u}³.\n**Quelle est la longueur d'une arête (en ${u}) ?**`
][f],
answer: String(b),
hint1: f ? [`Écris le ${mot} comme un produit de ${cube ? 'trois' : 'deux'} facteurs égaux.`, 'Les facteurs cachés sont tous égaux : essaie le même nombre à chaque place.', cube ? 'Le grand cube a autant de couches que de petits cubes le long d\'une arête. Quel produit donne le nombre total ?' : 'Il y a autant de rangées que de carreaux dans une rangée. Quel produit donne le nombre total ?', 'Le carré d\'un nombre contient déjà deux facteurs égaux. Combien y en a-t-il en tout ?', `Calcule le cube de $${faux}$ et compare-le à $${V}$ : est-il trop grand ou trop petit ?`, 'Toutes les arêtes d\'un cube ont la même longueur. Quel produit donne son volume ?'][f - 1] : `Cherche le nombre positif $x$ tel que $${rep('x', n)} = ${V}$.`,
hint2: cube ? `Essaie des entiers l'un après l'autre : calcule leur cube et compare le résultat à $${V}$.` : `Récite la table des carrés jusqu'à trouver $${V}$.`,
solution: `**Étape 1** : on cherche ${cube ? 'trois' : 'deux'} facteurs égaux : $${rep(b, n)} = ${V}$.\n**Conclusion** : $${V} = ${b}^{${n}}$, donc ${f === 6 ? `une arête mesure $${b}$ ${u}` : f ? `le nombre cherché est $${b}$` : `$x = ${b}$`}.${f === 5 ? `\nLe cube de $${faux}$ est $${N(faux ** 3)}$, trop ${faux > b ? 'grand' : 'petit'}.` : ''}`,
_v: { k: '5N4.base' }
});
}
if (fam === 'decimal_carre' || fam === 'decimal_cube') {
const fin = (title, v, statement, hint1, hint2, solution, F) => ({ chapterId: '5N4', tier: t, title, type: 'exact', statement, answer: this._h5_a(v), hint1, hint2, solution, fautes: F.filter(([x], i) => Number.isInteger(Math.round(x * 1e6) / 1e2) && Math.abs(x - v) > 1e-9 && F.findIndex(([y]) => Math.abs(y - x) < 1e-9) === i).map(([x, m]) => ({ a: this._h5_a(x), m })), _v: { k: '5N4.lu', f: 1 } });
const cube = fam === 'decimal_cube', n = cube ? 3 : 2, f = this.randChoice(cube ? [0, 0, 1, 1, 2, 3] : [0, 0, 0, 1, 1, 2, 2, 3, 3]), mot = cube ? 'cube' : 'carré', zeros = cube ? 'trois' : 'deux';
const k = this.randChoice((cube ? [[1, 2, 3, 4, 5, 6, 9, 11, 12], [7, 8, 9, 11, 12, 13, 14, 15, 21, 25], [2, 3, 4, 5, 6], [1, 2, 3, 4, 5, 6]] : [[1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 15, 25], [11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 25, 31, 35], [2, 3, 4, 5, 6, 7, 8, 9], [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12]])[f]);
const a = k / 10, e = k ** n, v = e / 10 ** n, A = `${N(a)}^${n}`, titre = cube ? "Cube d'un nombre décimal" : "Carré d'un nombre décimal", prod = `$${rep(N(a), n)}$`;
const regle = `chaque facteur a un chiffre après la virgule, donc le produit en a ${zeros}`, sol = `**Étape 1** : $${A} = ${rep(N(a), n)}$.\n**Étape 2** : $${rep(k, n)} = ${N(e)}$ ; ${regle}.\n**Conclusion** : $${A} = ${N(v)}$.`;
if (f === 3) return fin(titre, a, `**Quel nombre décimal positif a pour ${mot} $${N(v)}$ ?**`, `On cherche ${zeros} facteurs égaux dont le produit est $${N(v)}$.`, `Cherche d'abord sans la virgule : quel entier a pour ${mot} $${N(e)}$ ? Place ensuite la virgule dans chaque facteur.`,
`On sait que $${rep(k, n)} = ${N(e)}$.\nLe nombre $${N(v)}$ a ${zeros} chiffres après la virgule : chacun des ${zeros} facteurs en a un.\nLe nombre cherché est donc $${N(a)}$, car ${prod.slice(0, -1)} = ${N(v)}$.`,
[[k, `Calcule le ${mot} de ce nombre : est-il égal à $${N(v)}$ ? Pense à la virgule.`], [a / 10, `Calcule le ${mot} de ce nombre : combien a-t-il de chiffres après la virgule ?`], [v / n, `Tu as divisé par $${n}$. On cherche ${zeros} facteurs égaux, pas ${cube ? 'un tiers' : 'une moitié'}.`]]);
const faux = e / 10 ** (n - 1), fautes = [[a * n, `C'est $${N(a)} \\times ${n}$. L'exposant $${n}$ n'est pas un facteur : il dit combien de fois écrire le facteur $${N(a)}$.`], ...[1, 2, 3].slice(0, n).map((j) => [e / 10 ** (n - j), 'Les chiffres sont bons, mais pas la place de la virgule. Compte les chiffres après la virgule de **tous** les facteurs.']), [a ** (5 - n), 'Compte les facteurs : un carré en a deux, un cube en a trois.']];
return fin(titre, v, [`Calculer :\n$$${A}$$`, `On donne $${k}^${n} = ${N(e)}$.\n**Calculer $${A}$.**`, `Un élève a écrit : « $${A} = ${N(faux)}$ ». La virgule est mal placée.\n**Quelle est la valeur exacte de $${A}$ ?**`][f],
[`Écris le ${mot} de $${N(a)}$ comme un produit de ${zeros} facteurs égaux.`, `Écris $${A}$ comme un produit. Combien de facteurs ont une virgule ?`, `Écris $${A}$ comme un produit, puis compte les chiffres après la virgule dans tous les facteurs.`][f],
f === 1 ? 'Les chiffres du résultat sont déjà connus. Il reste à placer la virgule.' : `Calcule $${rep(k, n)}$ sans la virgule, puis place la virgule : le résultat a ${zeros} chiffres après la virgule.`, sol,
f === 2 ? [[faux, 'C\'est la valeur écrite par l\'élève, et elle est fausse. Compte les chiffres après la virgule de **tous** les facteurs.'], ...fautes] : fautes);
}
if (fam === 'carre_ou_cube') {
const T = { carre: [4, 9, 16, 25, 36, 49, 81, 100, 121, 144], cube: [8, 27, 125, 216, 1000], deux: [64], aucun: [12, 18, 20, 30, 32, 45, 50, 60, 72, 80, 90, 150] };
const n = this.randChoice(T[this.randChoice(['carre', 'carre', 'cube', 'cube', 'aucun', 'aucun', 'deux'])]);
let s = 0; while ((s + 1) ** 2 <= n) s++;
let c = 0; while ((c + 1) ** 3 <= n) c++;
const isC = s * s === n, isK = c ** 3 === n;
const lc = isC ? `$${N(n)} = ${s}^2$ : c'est un carré.` : `$${s}^2 = ${N(s * s)}$ et $${s + 1}^2 = ${N((s + 1) ** 2)}$ : $${N(n)}$ est strictement compris entre deux carrés consécutifs, ce n'est pas le carré d'un entier.`;
const lk = isK ? `$${N(n)} = ${c}^3$ : c'est un cube.` : `$${c}^3 = ${N(c ** 3)}$ et $${c + 1}^3 = ${N((c + 1) ** 3)}$ : $${N(n)}$ est strictement compris entre deux cubes consécutifs, ce n'est pas le cube d'un entier.`;
const O = ['Un carré seulement', 'Un cube seulement', 'À la fois un carré et un cube', 'Ni un carré, ni un cube'];
const good = isC && isK ? O[2] : isC ? O[0] : isK ? O[1] : O[3];
return this._h5_mcq({
title: 'Un carré, un cube, ou les deux ?',
statement: `Le nombre $${N(n)}$ est-il le carré d'un nombre entier, le cube d'un nombre entier, les deux, ou aucun des deux ?`,
hint1: 'Récite la liste des carrés de 0 à 12, puis calcule les cubes de 2, 3, 4, 5, 6 et 10.',
hint2: `Essaie d'écrire $${N(n)}$ comme un produit de deux facteurs égaux, puis comme un produit de trois facteurs égaux.`,
solution: `**Étape 1** : ${lc}\n**Étape 2** : ${lk}\n**Conclusion** : ${good.charAt(0).toLowerCase() + good.slice(1)}.`,
_v: { k: '5N4.ccq', n }
}, good, O.filter(o => o !== good), 4);
}
if (fam === 'valeur_litterale') {
const n = R(0, 2) === 0 ? 3 : 2, a = R(2, 5), x = n === 3 ? R(2, 4) : R(2, 6), p = x ** n, s = R(0, 1) ? 1 : -1;
let c; do { c = R(1, 9); } while (a * p + s * c <= 0);
const v = a * p + s * c, op = s > 0 ? '+' : '-';
return this._h5_q({
title: "Valeur d'une expression avec un carré ou un cube",
statement: `Calculer la valeur de l'expression suivante pour $x = ${x}$ :\n$$A = ${a}x^{${n}} ${op} ${c}$$`,
answer: String(v),
hint1: `Remplace $x$ par $${x}$ : la puissance se calcule avant la multiplication.`,
hint2: `$${x}^{${n}} = ${p}$ : il reste à multiplier par $${a}$, puis à ${s > 0 ? 'ajouter' : 'soustraire'} $${c}$.`,
solution: `**Étape 1** : on remplace $x$ par $${x}$ : $A = ${a} \\times ${x}^{${n}} ${op} ${c}$.\n**Étape 2** : la puissance d'abord : $${x}^{${n}} = ${p}$.\n**Étape 3** : $A = ${a} \\times ${p} ${op} ${c} = ${a * p} ${op} ${c} = ${N(v)}$.\n**Conclusion** : $A = ${N(v)}$.`,
_v: { k: '5N4.litt', a, x, n, c, s }
});
}
if (fam === 'parentheses_puissance') {
const a = R(2, 5), b = R(2, 5), par = R(0, 1) === 1;
let c; do { c = R(1, 9); } while ((par ? (a * b) ** 2 : a * b * b) - c <= 0);
const v = (par ? (a * b) ** 2 : a * b * b) - c;
return this._h5_q({
title: 'Priorités : carré et parenthèses',
statement: `Calculer :\n$$E = ${par ? `(${a} \\times ${b})^2` : `${a} \\times ${b}^2`} - ${c}$$`,
answer: String(v),
hint1: par ? 'Les parenthèses d\'abord : calcule le produit, puis élève le résultat au carré.' : `Le carré d'abord : il ne porte que sur $${b}$, pas sur le produit.`,
hint2: par ? `$${a} \\times ${b} = ${a * b}$ : il reste à élever ce nombre au carré, puis à soustraire $${c}$.` : `$${b}^2 = ${b * b}$ : il reste à multiplier par $${a}$, puis à soustraire $${c}$.`,
solution: par
? `**Étape 1** : parenthèses : $${a} \\times ${b} = ${a * b}$.\n**Étape 2** : carré : $${a * b}^2 = ${N((a * b) ** 2)}$.\n**Étape 3** : $E = ${N((a * b) ** 2)} - ${c} = ${N(v)}$.\n**Conclusion** : $E = ${N(v)}$.`
: `**Étape 1** : carré : $${b}^2 = ${b * b}$.\n**Étape 2** : produit : $${a} \\times ${b * b} = ${a * b * b}$.\n**Étape 3** : $E = ${a * b * b} - ${c} = ${N(v)}$.\n**Conclusion** : $E = ${N(v)}$.`,
_v: { k: '5N4.par', a, b, c, p: par }
});
}
if (fam === 'deux_ecritures') {
const f = R(0, 5), [v, s, c] = this.randChoice([[64, 8, 4], [729, 27, 9], [4096, 64, 16], [1000000, 1000, 100]].slice(0, f === 4 ? 2 : 4)), askY = R(0, 1) === 1, V = N(v), bon = askY ? c : s, L = askY ? 'y' : 'x', donne = N(askY ? s : c);
const n = askY ? 3 : 2, fini = [askY ? 'cube' : 'carré', askY ? 'carré' : 'cube'], prod = askY ? `$${c} \\times ${c} \\times ${c} = ${V}$` : `$${N(s)} \\times ${N(s)} = ${V}$`;
const autre = askY ? `$${N(s)} \\times ${N(s)} = ${V}$` : `$${c} \\times ${c} \\times ${c} = ${V}$`;
return this._h5_q({
title: 'Un nombre à la fois carré et cube',
statement: f < 2 ? (askY ? `Compléter avec le nombre positif $y$ :\n$$${V} = ${N(s)}^2 = y^3$$` : `Compléter avec le nombre positif $x$ :\n$$${V} = x^2 = ${c}^3$$`)
: f < 4 ? `Le ${fini[1]} de $${donne}$ est égal au ${fini[0]} d'un autre nombre entier positif.\n**Quel est ce nombre ?**`
: f === 4 ? `On a $${V}$ petits cubes identiques. ${askY ? 'Posés à plat les uns contre les autres, ils forment un carré plein. On les empile tous pour former un grand cube plein.\n**Combien y a-t-il de petits cubes le long d\'une arête du grand cube ?**' : 'Empilés, ils forment un grand cube plein. On les pose tous à plat, les uns contre les autres, pour former un carré plein.\n**Combien y a-t-il de petits cubes le long d\'un côté du carré ?**'}`
: `L'aire d'un carré (en cm²) et le volume d'un cube (en cm³) s'écrivent avec le même nombre. ${askY ? `Le côté du carré mesure $${donne}$ cm.\n**Combien mesure l'arête du cube (en cm) ?**` : `L'arête du cube mesure $${donne}$ cm.\n**Combien mesure le côté du carré (en cm) ?**`}`,
answer: String(bon),
hint1: f < 2 ? `Cherche le nombre positif $${L}$ tel que $${askY ? 'y \\times y \\times y' : 'x \\times x'} = ${V}$.` : f === 4 ? `Quel nombre, écrit ${askY ? 'trois' : 'deux'} fois comme facteur, donne le nombre total de petits cubes ?` : `Calcule d'abord ce que l'on connaît entièrement : le ${fini[1]} de $${donne}$.`,
hint2: f < 2 ? `Essaie des valeurs de $${L}$ : calcule $${L}^${n}$, puis augmente ou diminue $${L}$ selon le résultat.` : `Essaie des entiers : calcule leur ${fini[0]}, puis prends un nombre plus grand ou plus petit selon le résultat.`,
solution: `**Étape 1** : ${f === 4 ? `il y a $${V}$ petits cubes en tout` : autre}.\n**Étape 2** : on cherche ${askY ? 'trois' : 'deux'} facteurs égaux dont le produit est $${V}$ : ${prod}.\n**Conclusion** : ${f < 2 ? `$${L} = ${N(bon)}$` : f === 5 ? `${askY ? 'l\'arête du cube' : 'le côté du carré'} mesure $${N(bon)}$ cm` : `le nombre cherché est $${N(bon)}$`}.`,
fautes: [[f === 4 ? 0 : askY ? s : c, 'Tu as repris le nombre donné. L\'exposant n\'est pas le même : il faut un autre nombre.'], [v, `C'est la valeur commune du carré et du cube. Cherche le nombre dont elle est le ${fini[0]}.`], [v / n, `Tu as divisé $${V}$ par $${n}$. On cherche un nombre qui, écrit ${askY ? 'trois' : 'deux'} fois comme facteur, donne $${V}$.`], [f === 4 ? (askY ? s : c) : 0, `Avec ce nombre, on obtient le ${fini[1]}, déjà décrit dans l'énoncé. Relis la forme demandée.`]].filter(([x], i, l) => x > 0 && Number.isInteger(x) && x !== bon && l.findIndex(([y]) => y === x) === i).map(([x, m]) => ({ a: String(x), m })),
_v: { k: '5N4.sixte' }
});
}
if (fam === 'aire_carre') {
if (Math.random() < 0.35) {
const fin = (title, v, statement, hint1, hint2, solution, F) => ({ chapterId: '5N4', tier: t, title, type: 'exact', statement, answer: this._h5_a(v), hint1, hint2, solution, fautes: F.filter(([x], i) => Number.isInteger(Math.round(x * 1e6) / 1e2) && Math.abs(x - v) > 1e-9 && F.findIndex(([y]) => Math.abs(y - x) < 1e-9) === i).map(([x, m]) => ({ a: this._h5_a(x), m })), _v: { k: '5N4.lu', f: 1 } });
const [objet, u, K] = this.randChoice([['Un carreau de faïence', 'dm', [8, 11, 12, 15, 25]], ['Une dalle de terrasse', 'm', [3, 4, 5, 6, 7, 8]], ['Un tapis', 'm', [11, 12, 13, 14, 15, 22, 25]], ['Un timbre', 'cm', [21, 22, 25, 32, 35]], ['Un plateau de table', 'm', [7, 8, 9, 11, 12]], ['Un coussin', 'dm', [35, 45]]]);
const k = this.randChoice(K), l = k / 10, A = k * k / 100, tour = R(0, 2) === 0, forme = `${objet} a la forme d'un carré`;
return fin("Aire d'un carré de côté décimal", A, tour ? `${forme}. Son tour mesure $${N(4 * l)}$ ${u}.\n**Quelle est son aire (en ${u}²) ?**` : `${forme} de $${N(l)}$ ${u} de côté.\n**Quelle est son aire (en ${u}²) ?**`,
tour ? 'Pour l\'aire d\'un carré, il faut connaître son côté. Le tour est formé de combien de côtés égaux ?' : 'L\'aire d\'un carré s\'obtient en multipliant le côté par lui-même.',
tour ? 'Partage le tour en quatre parts égales pour trouver le côté. Multiplie ensuite le côté par lui-même.' : virgule2(k),
`${tour ? `Les quatre côtés sont égaux : un côté mesure $${N(4 * l)} \\div 4 = ${N(l)}$ ${u}.\n` : ''}L'aire est $${N(l)}^2 = ${N(l)} \\times ${N(l)}$.\nOr $${k} \\times ${k} = ${N(k * k)}$, et le produit a deux chiffres après la virgule : l'aire est $${N(A)}$ ${u}².`,
[[tour ? l : 4 * l, tour ? 'C\'est la longueur d\'un côté. Il reste à calculer l\'aire.' : 'C\'est la longueur du tour. L\'aire est le produit de deux côtés.'], [2 * l, 'Le carré d\'un nombre n\'est pas son double : multiplie le côté par lui-même.'], [tour ? 16 * A : NaN, 'Tu as pris le tour pour un côté. Cherche d\'abord la longueur d\'un seul côté.'], [k * k / 10, 'Les chiffres sont bons, mais pas la place de la virgule. Compte les chiffres après la virgule des deux facteurs.'], [k * k, 'Les chiffres sont bons, mais pas la place de la virgule. Compte les chiffres après la virgule des deux facteurs.']]);
}
const [objet, u, min, max] = this.randChoice([['Un carreau de faïence carré', 'cm', 5, 12], ['Une photo carrée', 'cm', 6, 12], ['Une feuille carrée', 'cm', 8, 12], ['Une chambre carrée', 'm', 3, 5], ['Un jardin carré', 'm', 6, 12], ['Un potager carré', 'm', 5, 11], ['Une nappe carrée', 'dm', 9, 12], ['Un plateau de jeu carré', 'dm', 3, 6], ['Un massif de fleurs carré', 'm', 3, 6]]), c = R(min, max, [4]);
if (Math.random() < 0.5) return this._h5_q({
title: "Aire d'un carré",
statement: `${objet} a un côté de $${c}$ ${u}.\n**Quelle est son aire (en ${u}²) ?**`,
answer: String(c * c),
hint1: "L'aire d'un carré s'obtient en multipliant le côté par lui-même.",
hint2: "**Aire du carré** : $\\mathcal{A} = c \\times c = c^2$.",
solution: `**Étape 1** : $\\mathcal{A} = ${c}^2 = ${c} \\times ${c}$.\n**Conclusion** : $\\mathcal{A} = ${c * c}$ ${u}².`,
_v: { k: '5N4.sq', c }
});
return this._h5_q({
title: "Côté d'un carré d'aire donnée",
statement: `${objet} a une aire de $${c * c}$ ${u}².\n**Quelle est la longueur de son côté (en ${u}) ?**`,
answer: String(c),
hint1: "Cherche le nombre positif qui, multiplié par lui-même, donne l'aire.",
hint2: "**Aire du carré** : $\\mathcal{A} = c^2$. Les carrés des entiers jusqu'à douze sont à connaître par cœur.",
solution: `**Étape 1** : on cherche $c$ tel que $c^2 = ${c * c}$.\n**Étape 2** : $${c} \\times ${c} = ${c * c}$.\n**Conclusion** : le côté mesure $${c}$ ${u}.`,
_v: { k: '5N4.side', A: c * c }
});
}
if (fam === 'cube_volume') {
if (Math.random() < 0.3) {
const [objet, u, K] = this.randChoice([['Une boîte', 'dm', [7, 8, 9, 11, 12, 13, 14, 15]], ['Un dé en mousse', 'dm', [3, 7, 8, 9, 11, 12, 13]], ['Une caisse', 'm', [4, 7, 8, 9, 11, 12]], ['Un bac à fleurs', 'm', [3, 4, 7]], ['Un aquarium', 'm', [3, 4]]]), k = this.randChoice(K), l = k / 10, V = k * k * k / 1000;
return this._h5_q({
title: "Volume d'un cube d'arête décimale",
statement: `${objet} a la forme d'un cube d'arête $${N(l)}$ ${u}.\n**Quel est son volume (en ${u}³) ?**`,
answer: this._h5_a(V),
hint1: "Le volume d'un cube est le produit de trois facteurs égaux à l'arête.",
hint2: virgule3(k),
solution: `**Étape 1** : $V = ${N(l)}^3 = ${rep(N(l), 3)}$.\n**Étape 2** : $${rep(k, 3)} = ${N(k * k * k)}$ ; chaque facteur a un chiffre après la virgule, donc le produit en a trois.\n**Conclusion** : $V = ${N(V)}$ ${u}³.`,
_v: { k: '5N4.decp', K: k, n: 3 }
});
}
const [objet, u, min, max] = this.randChoice([['Un dé géant en mousse', 'dm', 2, 5], ['Un glaçon', 'cm', 2, 4], ['Un savon', 'cm', 3, 8], ['Un pot de fleurs plein de terre', 'dm', 2, 4], ['Une bougie', 'cm', 5, 10], ['Une caisse de rangement', 'dm', 3, 5], ['Un bloc de béton', 'm', 2, 3]]);
const a = R(min, max, [6]), face = a !== 3 && R(0, 2) === 0, c = a * a, v = c * a;
return this._h5_q(Object.assign({
title: "Volume d'un cube",
statement: face ? `${objet} a la forme d'un cube. L'aire de chacune de ses faces est $${c}$ ${u}².\n**Quel est son volume (en ${u}³) ?**` : `${objet} a la forme d'un cube d'arête $${a}$ ${u}.\n**Quel est son volume (en ${u}³) ?**`,
answer: String(v),
hint1: face ? "Cherche d'abord l'arête du cube : une face est un carré dont tu connais l'aire." : "Le volume d'un cube est le produit de trois facteurs égaux à l'arête.",
hint2: face ? `Quel nombre, multiplié par lui-même, donne $${c}$ ? C'est l'arête. Le volume est le produit de trois arêtes.` : "**Volume du cube** : $V = a \\times a \\times a = a^3$ (« $a$ au cube »).",
solution: face ? `**Étape 1** : l'arête mesure $${a}$ ${u}, car $${a} \\times ${a} = ${c}$.\n**Étape 2** : $V = ${a}^3 = ${rep(a, 3)} = ${N(v)}$.\n**Conclusion** : $V = ${N(v)}$ ${u}³.` : `**Étape 1** : $V = ${a}^3 = ${rep(a, 3)}$.\n**Étape 2** : $${a} \\times ${a} = ${c}$, puis $${c} \\times ${a} = ${N(v)}$.\n**Conclusion** : $V = ${N(v)}$ ${u}³.`,
_v: { k: '5N4.vol' }
}, face ? { fautes: [[c, 'C\'est l\'aire d\'une face, donnée dans l\'énoncé. Le volume compte les cubes unités à l\'intérieur.'], [6 * c, 'C\'est l\'aire des six faces réunies. Cherche plutôt l\'arête du cube.'], [3 * c, 'Tu as multiplié l\'aire d\'une face par $3$. Cherche plutôt l\'arête, puis multiplie trois arêtes entre elles.'], [c * c, 'Tu as multiplié l\'aire par elle-même. L\'arête est un autre nombre : c\'est son carré qui donne l\'aire d\'une face.'], [a, 'C\'est l\'arête du cube. Il reste à calculer le volume.']].filter(([x], i, l) => x !== v && l.findIndex(([y]) => y === x) === i).map(([x, m]) => ({ a: String(x), m })) } : {}));
}
if (fam === 'doublement') {
const n0 = this.randChoice([3, 5, 10, 25, 50]), n = R(3, 6), v = n0 * Math.pow(2, n);
return this._h5_q({
title: 'Pour aller plus loin : doublement',
statement: `Dans une culture, le nombre de bactéries **double toutes les heures**. Au départ, il y en a $${n0}$.\n**Combien y en a-t-il au bout de $${n}$ heures ?**`,
answer: String(v),
hint1: `Chaque heure, on multiplie par 2. Au bout de $${n}$ heures, on a multiplié $${n}$ fois par 2.`,
hint2: "Multiplier $n$ fois de suite par 2 revient à multiplier par $2^n$.",
solution: `**Étape 1** : nombre de bactéries $= ${n0} \\times 2^{${n}}$.\n**Étape 2** : $2^{${n}} = ${Math.pow(2, n)}$.\n**Étape 3** : $${n0} \\times ${Math.pow(2, n)} = ${N(v)}$.\n**Conclusion** : il y a $${N(v)}$ bactéries.`,
_v: { k: '5N4.dbl', n0, n, b: 2 }
});
}
if (fam === 'triplement') {
const [p, n] = this.randChoice([[2, 3], [2, 5], [3, 2], [3, 4], [3, 5], [4, 2], [4, 3], [4, 4], [5, 2], [5, 3], [5, 4]]), v = Math.pow(p, n), jour = ['', '', 'mardi', 'mercredi', 'jeudi', 'vendredi'][n], qui = this.randChoice(['Léo', 'Inès', 'Malik', 'Jeanne']);
return this._h5_q({
title: 'Pour aller plus loin : chaîne de messages',
statement: `Lundi, ${qui} envoie un message à ${p} amis. Mardi, chacun de ces amis l'envoie à ${p} nouvelles personnes, et ainsi de suite chaque jour.\n**Combien de personnes reçoivent le message le ${jour} ?** (le ${jour} seulement)`,
answer: String(v),
hint1: `Compte jour après jour : le nombre de personnes qui reçoivent le message est multiplié par ${p} chaque jour.`,
hint2: `Multiplier plusieurs fois de suite par ${p} s'écrit avec une puissance de ${p} : $${p} \\times ${p} \\times \\dots \\times ${p} = ${p}^n$.`,
solution: `**Étape 1** : lundi : $${p}$ personnes ; chaque jour suivant, on multiplie par ${p}.\n**Étape 2** : le jour demandé est le jour numéro $${n}$, donc $${p}^{${n}} = ${rep(p, n)} = ${v}$.\n**Conclusion** : $${v}$ personnes reçoivent le message ce jour-là.`,
_v: { k: '5N4.dbl', n0: 1, n, b: p }
});
}
if (fam === 'somme_carres') {
let a, b, c; do { a = R(2, 12); b = R(2, 12); c = R(2, 9); } while (a * a + b * b - c * c <= 0);
const v = a * a + b * b - c * c;
return this._h5_q({
title: 'Calcul avec des carrés',
statement: `Calculer :\n$$E = ${a}^2 + ${b}^2 - ${c}^2$$`,
answer: String(v),
hint1: 'Calcule chacun des trois carrés séparément avant d\'additionner et de soustraire.',
hint2: "**Priorités** : les carrés se calculent avant les additions et soustractions ; attention, $a^2 + b^2$ n'est pas égal à $(a + b)^2$.",
solution: `**Étape 1** : $${a}^2 = ${a * a}$, $${b}^2 = ${b * b}$, $${c}^2 = ${c * c}$.\n**Étape 2** : $E = ${a * a} + ${b * b} - ${c * c} = ${v}$.\n**Conclusion** : $E = ${v}$.`,
_v: { k: '5N4.ssq', a, b, c }
});
}
if (fam === 'encadrer_carre') {
const n = t === 3 ? R(3, 8) : R(8, 11), X = R(n * n + 1, (n + 1) * (n + 1) - 1);
return this._h5_q({
title: 'Encadrer par deux carrés consécutifs',
statement: `Trouver l'entier $n$ tel que :\n$$n^2 < ${X} < (n + 1)^2$$`,
answer: String(n),
hint1: `Récite la liste des carrés et cherche les deux carrés consécutifs entre lesquels se trouve $${X}$.`,
hint2: "**Carrés consécutifs** : si $n^2 < X < (n + 1)^2$, alors $X$ est compris entre deux carrés consécutifs. Les carrés des entiers jusqu'à douze sont à connaître par cœur.",
solution: `**Étape 1** : $${n}^2 = ${n * n}$ et $${n + 1}^2 = ${(n + 1) * (n + 1)}$.\n**Étape 2** : $${n * n} < ${X} < ${(n + 1) * (n + 1)}$.\n**Conclusion** : $n = ${n}$.`,
_v: { k: '5N4.enc', X }
});
}
if (fam === 'seuil_puissance') {
const S = this.randChoice([50, 100, 200, 300, 500, 800, 1000, 2000, 3000, 5000]), f = R(0, 2), [mot, quoi] = [['pliages', 'l\'épaisseur'], ['niveaux', 'le score'], ['semaines', 'le nombre de plantes']][f]; let n = 0; while (Math.pow(2, n) <= S) n++;
return this._h5_q({
title: 'Pour aller plus loin : dépasser un seuil',
statement: [`On imagine une immense feuille de papier. Elle est pliée en deux, puis encore en deux, et ainsi de suite : à chaque pliage, l'épaisseur double.\n**Combien de pliages faut-il au minimum pour que l'épaisseur soit plus de $${N(S)}$ fois celle de la feuille ?**`, `Au début d'un jeu vidéo, le score est de $1$ point. Il double à chaque niveau réussi.\n**Combien de niveaux faut-il réussir, au minimum, pour avoir plus de $${N(S)}$ points ?**`, `Une plante d'eau s'installe dans un étang. Le nombre de plantes double chaque semaine. Au départ, il y a une seule plante.\n**Au bout de combien de semaines, au minimum, y a-t-il plus de $${N(S)}$ plantes ?**`][f],
answer: String(n),
hint1: `${f === 0 ? "Après chaque pliage" : f === 1 ? "Après chaque niveau" : "Après chaque semaine"}, on multiplie par 2 : calcule les puissances de 2 successives jusqu'à dépasser $${N(S)}$.`,
hint2: `Après $n$ ${mot}, ${quoi} a été multiplié${f ? "" : "e"} par $2^n$. On cherche le plus petit $n$ tel que $2^n$ dépasse $${N(S)}$.`,
solution: `**Étape 1** : $2^{${n - 1}} = ${N(Math.pow(2, n - 1))}$, ce qui ne dépasse pas $${N(S)}$.\n**Étape 2** : $2^{${n}} = ${N(Math.pow(2, n))}$, qui dépasse $${N(S)}$.\n**Conclusion** : il faut au minimum $${n}$ ${mot}.`,
_v: { k: '5N4.seuil', S }
});
}
const b = this.randChoice([1, 2, 3, 4, 5, 10]), k = R(2, 6), a = b * k;
return this._h5_q({
title: 'Défi : construire un grand cube',
statement: `On veut construire un grand cube plein d'arête $${a}$ cm en empilant de petits cubes d'arête $${b}$ cm.\n**Combien de petits cubes faut-il ?**`,
answer: String(k * k * k),
hint1: `Cherche d'abord combien de petits cubes on aligne sur une arête du grand cube.`,
hint2: "Le grand cube compte autant de « couches » que de petits cubes sur une arête, et chaque couche est un carré : nombre total $= n \\times n \\times n = n^3$.",
solution: `**Étape 1** : sur une arête : $${a} \\div ${b} = ${k}$ petits cubes.\n**Étape 2** : nombre total : $${k}^3 = ${k} \\times ${k} \\times ${k} = ${k * k * k}$.\n**Conclusion** : il faut $${k * k * k}$ petits cubes.`,
_v: { k: '5N4.cubes', a, b }
});
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const calculDe = () => `Voici le calcul ${de(nom())}.`;
const NOMBRE = 'Quel est le résultat juste ?';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_5N4() {
const a = rnd(2, 9), b = rnd(3, 9), cas = Math.random();
if (cas < 0.2) {
const m = rnd(2, 5), c = rnd(2, 9);
return {
type: 'calcul', sujet: 'carré et priorité', intro: calculDe(), fausse: 3,
lignes: [`$${m} \\times ${b}^2 + ${c}$`, `$= ${m} \\times ${b * b} + ${c}$`, `$= ${m} \\times ${b * b + c}$`, `$= ${m * (b * b + c)}$`],
pourquoi: `Le carré est juste. Ensuite, la multiplication passe avant l'addition : on calcule d'abord $${m} \\times ${b * b}$.`,
correction: `$${m * b * b} + ${c} = ${m * b * b + c}$.`,
demande: NOMBRE, reponse: m * b * b + c,
indice: 'Calcule la valeur de chaque ligne, puis compare-la à celle de la ligne 1.', indice2: 'Après les carrés, quelle opération est prioritaire ?'
};
}
if (cas < 0.4) {
const c = rnd(3, 6);
return {
type: 'calcul', sujet: 'carré d\'un nombre', intro: calculDe(), fausse: 3,
lignes: [`$${a} + ${c}^2$`, `$= ${a} + ${c} \\times ${c}$`, `$= ${a} + ${2 * c}$`, `$= ${a + 2 * c}$`],
pourquoi: `$${c} \\times ${c} = ${c * c}$, et non $${2 * c}$, qui est le double de $${c}$.`,
correction: `$${a} + ${c * c} = ${a + c * c}$.`,
demande: NOMBRE, reponse: a + c * c,
indice: 'Calcule la valeur de chaque ligne, puis compare-la à celle de la ligne 1.', indice2: 'Un carré n\'est pas un double.'
};
}
if (cas < 0.6) {
const c = rnd(2, 6);
if (cas < 0.5) {
const s = b + c;
return {
type: 'calcul', sujet: 'carré d\'une somme', intro: calculDe(), fausse: 3,
lignes: [`$(${b} + ${c})^2$`, `$= ${s}^2$`, `$= ${2 * s}$`],
pourquoi: `La parenthèse est bien calculée. Mais $${s}^2$ signifie $${s} \\times ${s}$, et non $${s} \\times 2$.`,
correction: `$${s} \\times ${s} = ${s * s}$.`,
demande: NOMBRE, reponse: s * s,
indice: 'Calcule la valeur de chaque ligne, puis compare-la à celle de la ligne 1.', indice2: 'Un carré n\'est pas un double.'
};
}
return {
type: 'calcul', sujet: 'carré d\'une somme', intro: calculDe(), fausse: 2,
lignes: [`$(${b} + ${c})^2$`, `$= ${b}^2 + ${c}^2$`, `$= ${b * b} + ${c * c}$`, `$= ${b * b + c * c}$`],
pourquoi: 'Ce qui est entre parenthèses se calcule en premier : le carré porte sur toute la somme.',
correction: `$${b + c}^2 = ${(b + c) ** 2}$.`,
demande: NOMBRE, reponse: (b + c) ** 2,
indice: 'Calcule la valeur de chaque ligne, puis compare-la à celle de la ligne 1.', indice2: 'Que calcule-t-on en premier quand il y a des parenthèses ?'
};
}
if (Math.random() < 0.5) {
return {
type: 'calcul', sujet: 'carré d\'un nombre', intro: calculDe(), fausse: 2,
lignes: [`$${a} + ${b}^2$`, `$= ${a} + ${2 * b}$`, `$= ${a + 2 * b}$`],
pourquoi: `$${b}^2$ signifie $${b} \\times ${b}$, et non $${b} \\times 2$.`,
correction: `$${a} + ${b * b} = ${a + b * b}$.`,
demande: NOMBRE, reponse: a + b * b,
indice: 'Que veut dire le petit $2$ ?', indice2: 'Pense à l\'aire d\'un carré.'
};
}
return {
type: 'calcul', sujet: 'carré et priorité', intro: calculDe(), fausse: 2,
lignes: [`$${a} \\times ${b}^2$`, `$= ${a * b}^2$`, `$= ${a * b * a * b}$`],
pourquoi: `Le carré ne porte que sur $${b}$ : la puissance est prioritaire sur la multiplication.`,
correction: `$${a} \\times ${b * b} = ${a * b * b}$.`,
demande: NOMBRE, reponse: a * b * b,
indice: 'Sur quel nombre l\'exposant porte-t-il ?', indice2: 'Écris la puissance comme un produit avant de calculer.'
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = G.atelier.rnd;
const pick = G.atelier.pick;
const cherche = G.atelier.cherche;
const prenom = G.atelier.prenom;
const nb = G.atelier.nb;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const polygone = G.atelierFigures.polygone;
const cercle = G.atelierFigures.cercle;
const cote = G.atelierFigures.cote;
const suite = (n) => Array.from({ length: n }, (_, k) => k);
const rond = (x) => Math.round(x * 1e6) / 1e6;
const jetons = (s) => s.replace(/\{,\}/g, '.').replace(/\\,/g, '').replace(/\\frac\{([^}]*(?:\{\d\}[^}]*)*)\}\{([^}]*(?:\{\d\}[^}]*)*)\}/g, '(($1)÷($2))').replace(/\\times/g, '×').replace(/\\div/g, '÷').replace(/\{|\}/g, '').match(/[\d.]+|[+\-×÷()^]/g) || [];
const PUIS = (a, n) => a ** n, FOIS = (a, n) => a * n;
const lit = (J, { p = PUIS, bloc = false, gauche = false } = {}) => {
let i = 0;
const base = () => { if (J[i] === '(') { i++; const v = somme(); i++; return v; } return Number(J[i++]); };
const facteur = () => { let v = base(); while (J[i] === '^' && !bloc) { i++; v = p(v, Number(J[i++])); } return v; };
const produit = () => { let v = facteur(); while (J[i] === '×' || J[i] === '÷' || (bloc && J[i] === '^')) { const s = J[i++]; v = s === '^' ? p(v, Number(J[i++])) : s === '×' ? v * facteur() : v / facteur(); } return v; };
const terme = () => (gauche ? facteur() : produit());
const somme = () => { let v = terme(); while (gauche ? /[+\-×÷]/.test(J[i] || '') : J[i] === '+' || J[i] === '-') { const s = J[i++], w = terme(); v = s === '+' ? v + w : s === '-' ? v - w : s === '×' ? v * w : v / w; } return v; };
return rond(somme());
};
const juste = (q) => Number(String(q.answer).replace(',', '.'));
const utiles = (q, l) => { const vu = new Set([juste(q)]); return l.filter(({ a }) => Number.isFinite(a) && a >= 0 && Number.isInteger(rond(a * 1e4)) && !vu.has(rond(a)) && vu.add(rond(a))).map(({ a, m }) => ({ a: rep(rond(a)), m })); };
const BLOC = 'C\'est ce qu\'on obtient en élevant tout le produit au carré ou au cube. Sans parenthèses, l\'exposant ne porte que sur le nombre qu\'il touche.';
const formule = (q, texte, plus = []) => {
const f = texte || (q.statement.match(/\$\$([^$]*)\$\$/) || [])[1]; if (!f) return [];
const J = jetons(f.replace(/^[^=]*=/, '')), nu = J.filter((j) => !/[()]/.test(j));
return utiles(q, plus.concat([
{ a: lit(J, { p: FOIS }), m: 'C\'est ce qu\'on obtient en multipliant chaque nombre par son exposant. L\'exposant compte les facteurs : $a^2 = a \\times a$ et $a^3 = a \\times a \\times a$.' },
{ a: lit(J, { bloc: true }), m: BLOC },
{ a: lit(J, { gauche: true }), m: 'Les carrés et les cubes sont bons. Ensuite, les multiplications et les divisions passent avant les additions et les soustractions.' }
], nu.length < J.length ? [{ a: lit(nu), m: /frac/.test(f) ? 'Le trait de fraction regroupe : calcule tout le haut, puis tout le bas, et divise à la fin.' : 'C\'est ce qu\'on obtient sans les parenthèses. Ce qu\'elles contiennent se calcule en premier.' }] : []));
};
const puissance = (q, a, n) => utiles(q, [
{ a: a * n, m: `C'est $${nb(a)} \\times ${n}$. L'exposant $${n}$ n'est pas un facteur : il dit combien de fois écrire le facteur $${nb(a)}$.` },
...(n === 3 ? [{ a: a * a, m: `C'est le carré de $${nb(a)}$, avec deux facteurs seulement. Un cube en a trois.` }] : [{ a: a ** 3, m: `C'est le cube de $${nb(a)}$, avec trois facteurs. Un carré n'en a que deux.` }]),
...(Number.isInteger(a) ? [] : [10, 100].map((k) => ({ a: rond(a ** n * k), m: 'Les chiffres sont bons, mais pas la place de la virgule. Compte les chiffres après la virgule de **tous** les facteurs.' })))
]);
const racine = (q, v, n, autres = []) => utiles(q, [{ a: v / n, m: `Tu as divisé $${nb(v)}$ par $${n}$. On cherche un nombre qui, écrit ${n === 2 ? 'deux' : 'trois'} fois comme facteur, donne $${nb(v)}$.` }].concat(autres));
const faux = (q, f) => q.options.filter((_, i) => i !== q.correctIndex).map((x) => ({ a: x, m: f(x) })).filter((x) => x.m);
const grille = (l, c, u, fond, x = 0, y = 0) => suite(l).map((i) => suite(c).map((j) => rect(x + j * u, y + i * u, u, u, { fond, w: 1.2 })).join('')).join('');
const cube = (n, u, fond = C.bleu) => {
const d = u * 0.42, P = (x, y, z) => [x * u + z * d, y * u - z * d]; let s = '';
suite(n).forEach((i) => suite(n).forEach((j) => {
s += polygone([P(j, i, 0), P(j + 1, i, 0), P(j + 1, i + 1, 0), P(j, i + 1, 0)], { fond, w: 1.2 }) + polygone([P(j, 0, i), P(j + 1, 0, i), P(j + 1, 0, i + 1), P(j, 0, i + 1)], { fond, w: 1.2 }) + polygone([P(n, i, j), P(n, i, j + 1), P(n, i + 1, j + 1), P(n, i + 1, j)], { fond, w: 1.2 });
}));
return s;
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_5N4(q, o) {
if (q.fautes && q._v && q._v.f) return [];
const N = o.nombres(q.statement), s = q.statement, t = q.title;
switch (t) {
case 'Calculer un cube': return q.fautes ? [] : puissance(q, N[0], 3);
case 'Calculer un carré': case 'Calcul de base d\'une puissance': case 'Carré d\'un nombre décimal': case 'Cube d\'un nombre décimal': {
const J = jetons(s.match(/\$\$([^$]*)\$\$/)[1].replace(/^[^=]*=/, '')); return puissance(q, Number(J[0]), Number(J[2]));
}
case 'Carrés et cubes à connaître': return [];
case 'Table des carrés de 0 à 12 (à connaître par cœur)': return puissance(q, N[0], 2);
case 'Écrire sous forme de puissance puis calculer': return puissance(q, N[0], /cube/.test(s) ? 3 : 2);
case 'Identifier la base d\'une puissance': case 'Identifier l\'exposant d\'une puissance': {
const [a, n] = jetons(s.match(/\$([^$]*)\$/)[1]).filter((x) => x !== '^').map(Number), base = /base/.test(t);
return utiles(q, [{ a: base ? n : a, m: base ? 'C\'est l\'exposant, le petit nombre écrit en haut. La base est le nombre que l\'on multiplie par lui-même.' : 'C\'est la base, le nombre que l\'on multiplie par lui-même. L\'exposant est écrit en petit, en haut.' },
{ a: a ** n, m: 'C\'est la valeur de cette puissance. On demande seulement de lire l\'écriture.' }, { a: a * n, m: 'Tu as multiplié les deux nombres. On demande seulement de lire l\'écriture.' }]);
}
case 'Écrire un nombre comme un carré': case 'Retrouver le nombre positif dont le carré est donné': return racine(q, N[0] === 2 ? N[1] : N[0], 2);
case 'Écrire un nombre comme un cube': return /propose/.test(s) ? utiles(q, [{ a: N[1], m: 'C\'est le nombre proposé, et l\'énoncé dit qu\'il ne convient pas. Calcule son cube pour savoir s\'il est trop grand ou trop petit.' }, { a: N[0] / 3, m: `Tu as divisé $${nb(N[0])}$ par $3$. On cherche un nombre qui, écrit trois fois comme facteur, donne $${nb(N[0])}$.` }]) : racine(q, N[0], 3, N[0] === 64 ? [{ a: 8, m: '$8$ est le nombre dont le carré est $64$. Ici, l\'exposant est $3$ : il faut trois facteurs égaux.' }] : []);
case 'Côté d\'un carré d\'aire donnée': return utiles(q, [{ a: N[0] / 4, m: 'Tu as divisé par $4$ : ce serait juste avec le périmètre. Ici, on connaît l\'aire, qui est le côté multiplié par lui-même.' }, { a: N[0] / 2, m: 'Tu as divisé par $2$. L\'aire est le côté multiplié par lui-même, pas le double du côté.' }]);
case 'Aire d\'un carré': case 'Aire d\'un carré de côté décimal': return utiles(q, [{ a: rond(4 * N[0]), m: 'C\'est le périmètre du carré, la longueur de son contour. L\'aire est le produit de deux côtés.' }]).concat(puissance(q, N[0], 2));
case 'Volume d\'un cube': case 'Volume d\'un cube d\'arête décimale': return q.fautes ? [] : puissance(q, N[0], 3).concat(utiles(q, [{ a: rond(6 * N[0] ** 2), m: 'C\'est l\'aire des six faces du cube. Le volume est le produit de trois arêtes.' }]));
case 'Priorités : produit avec un carré ou un cube': { const [k, a, n] = jetons(s.match(/\$\$([^$]*)\$\$/)[1].replace(/^[^=]*=/, '')).filter((x) => /\d/.test(x)).map(Number); return formule(q).concat(utiles(q, [{ a: a ** n, m: `C'est la valeur de $${a}^${n}$, et elle est juste. Il reste à multiplier par $${k}$.` }])); }
case 'Priorités opératoires avec les puissances : a + b²': { const [a, b] = jetons(s.match(/\$\$([^$]*)\$\$/)[1].replace(/^[^=]*=/, '')).filter((x) => /\d/.test(x)).map(Number); return formule(q, '', [{ a: (a + b) ** 2, m: 'Tu as additionné avant d\'élever au carré. Sans parenthèses, le carré ne porte que sur le nombre qu\'il touche.' }]).concat(utiles(q, [{ a: b * b, m: 'Le carré est juste. Il reste une addition à faire.' }])); }
case 'Calcul avec des carrés': { const [a, b, c] = jetons(s.match(/\$\$([^$]*)\$\$/)[1].replace(/^[^=]*=/, '')).filter((x) => /\d/.test(x)).map(Number).filter((_, i) => i % 2 === 0); return formule(q, '', [{ a: (a + b - c) ** 2, m: 'Tu as calculé $' + `${a} + ${b} - ${c}` + '$, puis élevé au carré. Chaque nombre a son propre carré : calcule-les un par un.' }, { a: a * a + b * b, m: 'C\'est la somme des deux premiers carrés. As-tu soustrait le dernier ?' }, { a: a * a + b * b + c * c, m: 'Tu as ajouté les trois carrés. Regarde le dernier signe.' }]); }
case 'Valeur d\'une expression avec un carré ou un cube': {
const x = N[0], [, a, n, g, c] = s.match(/A = (\d+)x\^\{?(\d)\}? ([+-]) (\d+)/); return formule(q, `${a} \\times ${x}^${n} ${g} ${c}`).concat(utiles(q, [{ a: a * x ** n, m: 'La puissance et la multiplication sont justes. Il reste la dernière opération.' }, { a: Number(`${a}${x ** n}`) + (g === '+' ? 1 : -1) * c, m: 'Entre un nombre et une lettre, il y a une multiplication cachée : $' + a + 'x$ signifie $' + a + ' \\times x$.' }]));
}
case 'Encadrer par deux carrés consécutifs': { const n = juste(q), X = N.find((x) => x > 2); return utiles(q, [{ a: n + 1, m: `Le carré de ce nombre dépasse $${X}$. On cherche $n$, le plus petit des deux entiers qui se suivent.` }, { a: n * n, m: 'C\'est le carré de $n$. On demande $n$ lui-même.' }]); }
case 'Un nombre à la fois carré et cube': return [];
case 'Défi : construire un grand cube': { const [A, a] = N, n = A / a; return utiles(q, [{ a: n * n, m: 'C\'est le nombre de petits cubes d\'une seule couche. Combien y a-t-il de couches ?' }, { a: n, m: 'C\'est le nombre de petits cubes alignés sur une arête. Il faut remplir tout le grand cube.' }, { a: 3 * n, m: 'Tu as multiplié par $3$. Un volume est un produit de trois longueurs.' }, { a: 6 * n * n, m: 'Tu as compté les carrés visibles sur les six faces. Il faut aussi les petits cubes de l\'intérieur.' }]); }
case 'Pour aller plus loin : doublement': { const [d, n] = N.filter((x) => x > 2); return utiles(q, [{ a: 2 * d * n, m: 'Tu as multiplié par $2$, puis par le nombre d\'heures. Le nombre de bactéries double **chaque** heure : avance heure par heure.' }, { a: d + 2 * n, m: 'Tu as ajouté $2$ à chaque heure. Doubler, c\'est multiplier par $2$.' }, { a: 2 ** n, m: 'As-tu tenu compte du nombre de bactéries au départ ?' }, { a: d * 2 ** (n - 1), m: 'Compte de nouveau les heures : il y a un doublement par heure.' }]); }
case 'Pour aller plus loin : chaîne de messages': { const v = juste(q), p = N[0], n = Math.round(Math.log(v) / Math.log(p)); return utiles(q, [{ a: p * n, m: `Tu as ajouté $${p}$ personnes chaque jour. Mais **chacun** de ceux qui reçoivent le message l'envoie à $${p}$ personnes.` }, { a: v / p, m: `Compte de nouveau les jours à partir du lundi, où $${p}$ personnes reçoivent le message.` }, { a: (p * v - p) / (p - 1), m: 'C\'est le total depuis lundi. On demande seulement ce jour-là.' }]); }
case 'Pour aller plus loin : dépasser un seuil': { const n = juste(q), S = N[N.length - 1]; return utiles(q, [{ a: S / 2, m: 'Tu as divisé par $2$ une seule fois. Ici, on multiplie par $2$ encore et encore : combien de fois ?' }]).concat([{ a: [String(n - 1), String(n + 1), String(n - 2), String(n + 2)], m: 'Continue la liste $2$, $4$, $8$, $16$… et compte combien de fois tu multiplies par $2$. À quel moment dépasse-t-on le seuil pour la première fois ?' }]); }
case 'Écriture sous la forme d\'un carré ou d\'un cube': return [{ a: '3^6', m: 'Tu as échangé la base et l\'exposant. La base est le nombre qui se répète.' }, { a: '6^2', m: 'Compte les facteurs, pas les signes $\\times$.' }];
case 'Trouver l\'erreur : carré d\'un nombre': case 'Trouver l\'erreur : carré et priorité': case 'Trouver l\'erreur : carré d\'une somme':
return ['1', '2', '3', '4'].filter((x) => x !== q.answer).map((x) => ({ a: x, m: x === '1' ? 'La ligne 1 est le calcul donné. Cherche la première ligne qui n\'a pas la même valeur.' : 'Calcule toi-même la valeur de la ligne 1, puis celle de chaque ligne. Laquelle change la première ?' }));
case 'Corriger l\'erreur : carré d\'un nombre': case 'Corriger l\'erreur : carré et priorité': case 'Corriger l\'erreur : carré d\'une somme':
return utiles(q, [{ a: Number(((s.match(/= ([\d\\,]+)\$\s*\n\nCe travail/) || [])[1] || '').replace(/\\,/g, '') || NaN), m: 'C\'est le résultat du travail proposé, qui contient une erreur. Refais le calcul depuis la ligne 1.' }]);
case 'Un carré, un cube, ou les deux ?': {
const n = N[0], c = Number.isInteger(Math.sqrt(n)), k = Number.isInteger(rond(Math.cbrt(n)));
return faux(q, (x) => (/^Un carré/.test(x) ? (c ? 'Le carré est bon. As-tu essayé les cubes $2^3$, $3^3$, $4^3$, $5^3$ ?' : 'Place ce nombre dans la liste des carrés : tombe-t-il exactement sur l\'un d\'eux ?')
: /^Un cube/.test(x) ? (k ? 'Le cube est bon. As-tu aussi regardé la liste des carrés ?' : 'Essaie $2^3$, $3^3$, $4^3$, $5^3$, $6^3$ : l\'un d\'eux donne-t-il exactement ce nombre ?')
: /^Ni/.test(x) ? 'Cherche encore : essaie deux facteurs égaux, puis trois facteurs égaux.' : 'Il faudrait l\'écrire avec deux facteurs égaux, et aussi avec trois facteurs égaux. As-tu vérifié les deux ?'));
}
case 'Comparer deux puissances avec <, > ou =': case 'Comparaison de deux puissances : 2³ et 3²':
return faux(q, () => 'Écris chaque puissance comme un produit et calcule les deux résultats avant de comparer. L\'exposant compte les facteurs, il ne multiplie pas.');
case 'Vrai ou Faux ? (Justification par le calcul)':
return faux(q, () => 'Calcule séparément chaque côté. Rappel : $a^2 = a \\times a$, et ce qui est entre parenthèses se calcule en premier.');
default: return /mcq/.test(q.type) ? [] : formule(q);
}
},
familles_5N4() {
return {
1: [
() => {
const k = rnd(0, 3), n = k === 2 ? rnd(3, 7, [6]) : k === 3 ? rnd(3, 7) : rnd(3, 9, k ? [] : [4]), r = k === 1 ? rnd(2, 5, [n]) : 2, u = Math.min(28, (k === 3 ? 130 : 190) / n);
const X = { carre: `$${n}^2$`, deux: `$${r} \\times ${n}$`, paire: `$2 \\times ${n}^2$`, cube: `$${n}^3$`, quatre: `$4 \\times ${n}$`, plus: `$${n} + ${r}$`, trois: `$3 \\times ${n}$`, faces: `$6 \\times ${n}^2$` };
const dit = [`Carré formé de ${n} rangées de ${n} carreaux.`, `Rectangle formé de ${r} rangées de ${n} carreaux.`, `Grand cube plein formé de petits cubes, avec ${n} petits cubes le long de chaque arête.`, `Deux carrés identiques, séparés. Chacun est formé de ${n} rangées de ${n} carreaux.`][k];
const L3 = [[X.deux, 'Ce calcul compte seulement deux rangées. Combien y en a-t-il ?'], [X.cube, 'Un cube a trois facteurs égaux. Ici, la figure est plate : compte les rangées et les carreaux d\'une rangée.'], [X.quatre, 'Ce calcul ajoute les quatre côtés. On compte tous les carreaux, ceux de l\'intérieur aussi.']];
const F = [L3, [[X.carre, `Il faudrait $${n}$ rangées de $${n}$ carreaux. Combien y a-t-il de rangées ?`], [X.cube, 'Un cube a trois facteurs égaux. Ici, compte les rangées et les carreaux d\'une rangée.'], [X.plus, `On ajoute $${r}$ carreaux à une rangée. Ici, il y a plusieurs rangées de $${n}$.`]],
[[X.carre, 'Ce calcul compte une seule couche. Combien y a-t-il de couches ?'], [X.trois, 'Ce calcul additionne trois arêtes. Compte les petits cubes d\'une couche, puis les couches.'], [X.faces, 'Ce calcul compte les carrés dessinés sur les six faces, pas les petits cubes de l\'intérieur.']], [[X.carre, 'Ce calcul compte les carreaux d\'un seul carré. Combien y en a-t-il ?'], [X.deux, `Ce calcul compte $2$ rangées de $${n}$ carreaux. Chaque carré a plus d'une rangée.`], [X.cube, 'Un cube a trois facteurs égaux. Ici, compte les carreaux d\'un carré, puis les carrés.']]][k];
const mot = k === 2 ? 'petits cubes' : 'carreaux';
return qcm({
title: 'Quel calcul compte ces carreaux ?', skill: 'Relier une figure à un carré ou à un cube',
statement: `Observer la figure${k === 2 ? ' : ce grand cube est plein' : ''}.${fig(dit, k === 2 ? cube(n, Math.min(30, 120 / n)) : grille(k === 1 ? r : n, n, u, C.bleu) + (k === 3 ? grille(n, n, u, C.bleu, n * u + 16) : ''))}Quel calcul donne le nombre de ${mot} ?`,
bon: [X.carre, X.deux, X.cube, X.paire][k], faux: F, hint1: k === 2 ? 'Compte d\'abord les petits cubes d\'une seule couche.' : k === 3 ? 'Compte d\'abord les carreaux d\'un seul carré.' : 'Compte les rangées, puis les carreaux d\'une rangée.',
hint2: [`Il y a $${n}$ rangées, et chacune compte $${n}$ carreaux.`, `Il y a $${r}$ rangées, et chacune compte $${n}$ carreaux.`, `Une couche contient $${n} \\times ${n}$ petits cubes, et il y a $${n}$ couches.`, `Chaque carré a $${n}$ rangées de $${n}$ carreaux, et il y a deux carrés.`][k],
solution: [`Il y a $${n}$ rangées de $${n}$ carreaux : $${n} \\times ${n} = ${n}^2$. Le calcul $${n}^2$ donne le nombre de carreaux, soit $${n * n}$.`, `Il y a $${r}$ rangées de $${n}$ carreaux. Le calcul $${r} \\times ${n}$ donne le nombre de carreaux, soit $${r * n}$.`, `Il y a $${n}$ couches de $${n} \\times ${n}$ petits cubes : $${n} \\times ${n} \\times ${n} = ${n}^3$. Le calcul $${n}^3$ donne le nombre de petits cubes, soit $${n ** 3}$.`, `Un carré a $${n}$ rangées de $${n}$ carreaux : $${n}^2 = ${n * n}$ carreaux. Il y a deux carrés. Le calcul $2 \\times ${n}^2$ donne le nombre de carreaux, soit $${2 * n * n}$.`][k]
});
},
() => {
const a = rnd(4, 15), k = rnd(0, 3), nom = ['Le double', 'Le carré', 'Le triple', 'Le cube'].map((x) => `${x} de $${a}$`), n = k < 2 ? 2 : 3, add = k % 2 === 0, w = add && rnd(0, 1);
const calcul = w ? `${n} \\times ${a}` : Array(n).fill(a).join(add ? ' + ' : ' \\times ');
const M = [`Le double de $${a}$, c'est deux fois $${a}$ : on ajoute $${a}$ à lui-même.`, `Le carré de $${a}$ est un produit de deux facteurs, tous les deux égaux à $${a}$.`, `Le triple de $${a}$, c'est trois fois $${a}$ : on ajoute trois nombres égaux à $${a}$.`, `Le cube de $${a}$ est un produit de trois facteurs, tous égaux à $${a}$.`];
return qcm({
title: 'Double, carré, triple ou cube ?', skill: 'Connaître le vocabulaire des carrés et des cubes',
statement: `Que calcule-t-on en effectuant $${calcul}$ ?`, bon: nom[k], faux: [0, 1, 2, 3].filter((i) => i !== k).map((i) => [nom[i], M[i] + ' Compare avec le calcul donné.']),
hint1: 'Est-ce une somme de nombres égaux ou un produit de facteurs égaux ?', hint2: 'Combien de fois le nombre est-il répété ? Double et triple parlent d\'additions répétées, carré et cube de multiplications répétées.',
solution: `${M[k]}\n\n$${calcul}$ est donc ${nom[k][0].toLowerCase()}${nom[k].slice(1)}, soit $${nb([2 * a, a * a, 3 * a, a ** 3][k])}$.`
});
},
() => {
const n = rnd(6, 12), u = Math.min(24, 220 / n), [lieu, objet, cache] = pick([['Un mur carré est couvert de', 'carreaux', 'Une affiche'], ['Une terrasse carrée est couverte de', 'dalles', 'Une bâche'], ['Une grande mosaïque carrée est faite de', 'carreaux', 'Un drap']]);
return exo({
title: 'Un carré en partie caché', skill: 'Utiliser un carré pour dénombrer',
statement: `${lieu} ${objet} identiques. ${cache} en cache une partie.${fig(`Carré vu de face. On voit toute la première rangée, de ${n} cases, et toute la première colonne, de ${n} cases. Le reste est caché.`, grille(1, n, u, C.bleu) + suite(n - 1).map((i) => rect(0, (i + 1) * u, u, u, { fond: C.bleu, w: 1.2 })).join('') + rect(u, u, (n - 1) * u, (n - 1) * u, { fond: C.gris, w: 1.5 }) + T((n + 1) * u / 2, (n + 1) * u / 2 + 5, 'caché', { t: 15 }))}Combien y a-t-il de ${objet} **en tout**, en comptant aussi ce qui est caché ?`, answer: String(n * n),
hint1: `Compte les ${objet} de la première rangée. Combien y a-t-il de rangées ?`, hint2: `Il y a $${n}$ rangées de $${n}$ ${objet}.`,
solution: `On compte $${n}$ ${objet} dans la première rangée et $${n}$ rangées : $${n}^2 = ${n} \\times ${n} = ${n * n}$.\n\nIl y a $${n * n}$ ${objet} en tout.`,
fautes: [{ a: String(2 * n - 1), m: `Tu as compté ce que l'on voit. Il faut aussi compter ce qui est caché.` }, { a: String(2 * n), m: 'Tu as ajouté une rangée et une colonne. Compte plutôt combien il y a de rangées, toutes pareilles.' }, { a: [String(4 * n), String(4 * n - 4)], m: 'Tu as compté seulement le tour du carré. Il faut aussi l\'intérieur.' }, { a: String((n - 1) ** 2), m: 'Tu as compté seulement la partie cachée. Il faut ajouter ce que l\'on voit.' }]
});
}
],
2: [
() => {
const p = prenom(), [b, k, mot] = pick([[2, 3, 'deux'], [3, 2, 'trois']]), v = b ** k, h = rnd(3, 9, b === 2 ? [4, 8] : [3]);
return exo({
title: 'Des trous dans un papier plié', skill: 'Reconnaître une multiplication répétée',
statement: `${p.nom} plie une feuille en ${mot} parts égales${k === 3 ? ', puis encore en deux, puis encore en deux' : ', puis encore en trois parts égales'}. Ensuite, ${p.il} perce $${h}$ trous à travers toutes les épaisseurs, loin des plis. Combien de trous compte-t-on dans la feuille dépliée ?`, answer: String(h * v),
hint1: 'Cherche d\'abord combien il y a d\'épaisseurs de papier après chaque pliage.', hint2: `Après le premier pliage, il y a $${b}$ épaisseurs. Au pliage suivant, **chacune** en donne $${b}$.`,
solution: `À chaque pliage, le nombre d'épaisseurs est multiplié par $${b}$ : il y a $${Array(k).fill(b).join(' \\times ')} = ${b}^${k} = ${v}$ épaisseurs.\n\nChaque trou traverse $${v}$ épaisseurs : $${h} \\times ${v} = ${h * v}$.\n\nOn compte $${h * v}$ trous dans la feuille dépliée.`,
fautes: [{ a: String(h * b * k), m: `C'est ce qu'on obtient avec $${b * k}$ épaisseurs. Au deuxième pliage, combien d'épaisseurs chaque épaisseur donne-t-elle ?` }, { a: String(h * b), m: 'C\'est le nombre de trous après un seul pliage. Relis combien de fois la feuille est pliée.' }, { a: String(v), m: 'C\'est le nombre d\'épaisseurs de papier. Combien de trous a-t-on percés dans chacune ?' }].concat(k === 3 ? [{ a: String(h * 4), m: 'C\'est le nombre de trous après deux pliages. Relis combien de fois la feuille est pliée.' }] : [], [{ a: String(h + v), m: 'Tu as additionné. Chaque épaisseur contient tous les trous percés.' }]).filter((x) => x.a !== String(h * v))
});
},
() => {
const [n, k] = cherche(() => [pick([3, 4, 5, 6, 7, 10]), rnd(2, 3)], ([x, y]) => x > 3 || y > 2), [A, B, D, a1, b1, e] = pick([['cartons', 'boîtes', 'crayons', 'carton', 'boîte', 'e'], ['bureaux', 'tiroirs', 'dossiers', 'bureau', 'tiroir', ''], ['classeurs', 'pochettes', 'photos', 'classeur', 'pochette', 'e'], ['cageots', 'sacs', 'oranges', 'cageot', 'sac', '']]);
const u = Math.min(30, 214 / n), X = (i) => u * (i + 0.5), col = [C.bleu, C.orange, C.vert]; let d = '';
suite(3).forEach((l) => { suite(n).forEach((i) => { if (l) d += L(X(0), 52 * (l - 1), X(i), 52 * l, { c: C.gris, w: 1.3 }); }); });
suite(3).forEach((l) => { suite(n).forEach((i) => { d += cercle(X(i), 52 * l, 8, { fond: col[l], f: 1, c: col[l] }); }); d += T(n * u + 12, 52 * l + 5, [A, B, D][l], { a: 'start', c: col[l], g: 700, t: 14 }); });
const v = n ** k, mot = k === 2 ? B : D, de = (x) => (/^o/.test(x) ? `d'${x}` : `de ${x}`), deGras = /^o/.test(mot) ? `d'**${mot}**` : `de **${mot}**`;
return exo({
title: 'Des paquets dans des paquets', skill: 'Reconnaître un carré ou un cube dans une situation',
statement: `Il y a $${n}$ ${A}. Dans chaque ${a1}, il y a $${n}$ ${B}. Dans chaque ${b1}, il y a $${n}$ ${D}. Le schéma détaille **un seul** ${a1} et **un${e ? 'e seule' : ' seul'}** ${b1}.${fig(`Schéma en trois lignes. En haut, ${n} ${A}. Le premier est relié à ${n} ${B}. Au milieu, le premier rond est relié à ${n} ${D}.`, d)}Combien y a-t-il ${deGras} en tout ?`, answer: String(v),
hint1: `Combien y a-t-il ${de(B)} dans les $${n}$ ${A} réunis ?`, hint2: k === 2 ? `Chacun des $${n}$ ${A} contient $${n}$ ${B} : c'est $${n}$ fois $${n}$.` : `Il y a $${n} \\times ${n} = ${n * n}$ ${B}, et $${n}$ ${D} dans chaque ${b1}.`,
solution: k === 2 ? `Il y a $${n}$ ${A}, et $${n}$ ${B} dans chacun : $${n} \\times ${n} = ${n}^2 = ${v}$.\n\nIl y a $${v}$ ${B} en tout.` : `Il y a $${n} \\times ${n} = ${n * n}$ ${B}. Chaque ${b1} contient $${n}$ ${D} : $${n} \\times ${n} \\times ${n} = ${n}^3 = ${nb(v)}$.\n\nIl y a $${nb(v)}$ ${D} en tout.`,
fautes: (k === 2 ? [{ a: String(n ** 3), m: `C'est le nombre ${de(D)}. Relis la question.` }, { a: String(2 * n), m: `Tu as additionné. Chacun des $${n}$ ${A} contient $${n}$ ${B}.` }] : [{ a: String(n * n), m: `C'est le nombre ${de(B)}. Dans chaque ${b1}, il y a encore $${n}$ ${D}.` }, { a: String(n * n * 2), m: 'Tu as pris deux produits au lieu de continuer à multiplier. Avance ligne par ligne.' }, { a: String(n + n * n + n ** 3), m: `Tu as tout ajouté. On demande seulement les ${D}.` }]).concat(n === 3 ? [] : [{ a: String(3 * n), m: 'Tu as additionné ce qui est dessiné. Le schéma ne détaille qu\'une petite partie de la situation.' }])
});
},
() => {
const [a, b] = cherche(() => [rnd(5, 12), rnd(2, 9)], ([x, y]) => x - y > 2 && x - y !== 4 && x !== 2 * y), trou = rnd(0, 1), A = a * a, B = b * b, S = 116, h = S * b / a, v = trou ? A - B : A + B;
const dit = trou ? `Carré bleu de côté ${a} m. À l'intérieur, un carré non colorié de côté ${b} m.` : `Deux carrés bleus posés côte à côte, de côtés ${a} m et ${b} m.`, x0 = (S - h) / 2;
const s = trou ? `<path d="M0 0H${S}V${S}H0Z M${x0} ${x0}V${x0 + h}H${x0 + h}V${x0}Z" fill="${C.bleu}" fill-opacity="0.2" fill-rule="evenodd" stroke="${C.encre}" stroke-width="1.8"/>` + cote([0, S], [S, S], `${a} m`, [S / 2, S / 2]) + (h > 50 ? T(S / 2, x0 + h - 8, `${b} m`) : T(S / 2, x0 + h + 17, `${b} m`))
: rect(0, 0, S, S, { fond: C.bleu }) + rect(S, S - h, h, h, { fond: C.bleu }) + cote([0, S], [S, S], `${a} m`, [S / 2, S / 2]) + cote([S, S], [S + h, S], `${b} m`, [S + h / 2, S / 2]);
const st = trou ? pick([`Une place carrée de côté $${a}$ m contient un bassin carré de côté $${b}$ m. Le reste de la place est pavé. Quelle est l'aire de la **partie pavée**, en m² ?`, `Un jardin carré de côté $${a}$ m contient un potager carré de côté $${b}$ m. Le reste est en herbe. Quelle est l'aire de la **partie en herbe**, en m² ?`])
: pick([`Une terrasse est faite de deux carrés, de côtés $${a}$ m et $${b}$ m. Quelle est l'aire **totale** de la terrasse, en m² ?`, `On sème du gazon sur deux parcelles carrées, de côtés $${a}$ m et $${b}$ m. Quelle est l'aire **totale** à semer, en m² ?`]);
return exo({
title: 'Une figure faite de deux carrés', skill: 'Calculer avec deux carrés',
statement: `${st}${fig(dit, s)}`, answer: String(v),
hint1: 'Calcule séparément l\'aire de chaque carré.', hint2: `Les deux aires sont $${a}^2$ et $${b}^2$, en m². ${trou ? 'Une partie du grand carré est enlevée.' : 'On réunit les deux carrés.'}`,
solution: `Grand carré : $${a}^2 = ${A}$. Petit carré : $${b}^2 = ${B}$.\n\n$${A} ${trou ? '-' : '+'} ${B} = ${v}$ : l'aire cherchée est $${v}$ m².`,
fautes: [{ a: String(trou ? (a - b) ** 2 : (a + b) ** 2), m: `C'est l'aire d'un seul carré, de côté $${trou ? a - b : a + b}$ m. Regarde la figure : est-ce bien sa forme ?` }, { a: String(trou ? A + B : A - B), m: trou ? 'Tu as ajouté les deux aires. Le petit carré est à l\'intérieur du grand.' : 'Tu as soustrait les deux aires. Ici, les deux carrés sont côte à côte.' }, { a: String(A), m: 'C\'est l\'aire du grand carré. Que faut-il faire du petit ?' }, { a: String(trou ? 4 * a - 4 * b : 4 * a + 4 * b), m: 'Tu as utilisé les périmètres. L\'aire d\'un carré est le côté multiplié par lui-même.' }, { a: String(trou ? 2 * a - 2 * b : 2 * a + 2 * b), m: 'Tu as multiplié chaque côté par $2$. Un carré, c\'est le nombre multiplié par lui-même.' }]
});
}
],
3: [
() => {
const i = rnd(0, 4), [n, k] = cherche(() => [rnd(3, 9), rnd(2, 6)], ([x, y]) => x !== y), x = (s) => `$${s}$`;
const D = [
{ s: `On prépare $${k}$ plateaux. Sur chaque plateau, on range $${n}$ rangées de $${n}$ gâteaux. Quel calcul donne le nombre total de gâteaux ?`, b: `${k} \\times ${n}^2`, h: 'Combien de gâteaux y a-t-il sur un seul plateau ?', p: `Un plateau porte $${n}^2$ gâteaux. Il y a $${k}$ plateaux identiques : on multiplie par $${k}$.`,
f: [[`(${k} \\times ${n})^2`, `Avec ces parenthèses, $${k}$ serait aussi élevé au carré. Les rangées d'un plateau ne comptent que $${n}$ gâteaux.`], [`${k} + ${n}^2`, 'Ce calcul ajoute quelques gâteaux à un seul plateau.'], [`${k}^2 \\times ${n}`, 'Le carré porte sur le mauvais nombre. Lequel est à la fois le nombre de rangées et la taille d\'une rangée ?']] },
{ s: `On remplit $${k}$ boîtes cubiques avec de petits cubes. Dans chaque boîte, on aligne $${n}$ petits cubes sur chaque arête. Quel calcul donne le nombre total de petits cubes ?`, b: `${k} \\times ${n}^3`, h: 'Combien de petits cubes y a-t-il dans une seule boîte ?', p: `Une boîte contient $${n}$ couches de $${n} \\times ${n}$ petits cubes, donc $${n}^3$. Il y a $${k}$ boîtes : on multiplie par $${k}$.`,
f: [[`(${k} \\times ${n})^3`, `Avec ces parenthèses, on remplirait une seule boîte géante, avec $${k * n}$ petits cubes par arête.`], [`${k} \\times ${n}^2`, 'Ce calcul ne compte qu\'une couche dans chaque boîte.'], [`${k} + ${n}^3`, 'Ce calcul ajoute quelques petits cubes à une seule boîte.']] },
{ s: `Un carré a un côté de $${n}$ cm. On allonge tous ses côtés de $${k}$ cm pour obtenir un carré plus grand. Quel calcul donne l'aire du **grand** carré, en cm² ?`, b: `(${n} + ${k})^2`, h: 'Quelle est la longueur du côté du grand carré ?', p: `Le côté du grand carré mesure $${n} + ${k}$ cm. On élève toute cette somme au carré : il faut des parenthèses.`,
f: [[`${n}^2 + ${k}^2`, 'Ce calcul donne l\'aire de deux carrés séparés. Fais un dessin : le grand carré contient aussi deux rectangles.'], [`${n}^2 + ${k}`, 'Ce calcul ajoute une longueur à une aire. C\'est le côté qui augmente.'], [`${n} + ${k}^2`, 'Sans parenthèses, le carré ne porte que sur le dernier nombre.']] },
{ s: `Dans une salle, des chaises forment un carré de $${n}$ rangées de $${n}$ chaises. On ajoute $${k}$ chaises contre le mur. Quel calcul donne le nombre total de chaises ?`, b: `${n}^2 + ${k}`, h: 'Combien de chaises forment le carré ?', p: `Le carré compte $${n}^2$ chaises. On en ajoute $${k}$ : l'addition se fait après le carré.`,
f: [[`(${n} + ${k})^2`, `Avec ces parenthèses, il y aurait $${n + k}$ rangées de $${n + k}$ chaises.`], [`${n}^2 + ${k}^2`, 'Les chaises ajoutées ne forment pas un deuxième carré : combien y en a-t-il exactement ?'], [`2 \\times ${n} + ${k}`, `Il n'y a pas $2$ rangées de $${n}$ chaises : relis le nombre de rangées.`]] },
{ s: `Un carreleur pose deux carrés séparés : l'un a $${n}$ rangées de $${n}$ carreaux, l'autre a $${k}$ rangées de $${k}$ carreaux. Quel calcul donne le nombre total de carreaux ?`, b: `${n}^2 + ${k}^2`, h: 'Compte les carreaux de chaque carré séparément.', p: `Le premier carré compte $${n}^2$ carreaux, le deuxième $${k}^2$. On les ajoute.`,
f: [[`(${n} + ${k})^2`, `Ce calcul donne un seul grand carré de $${n + k}$ rangées. Il compte trop de carreaux.`], [`2 \\times ${n} + 2 \\times ${k}`, 'Ce calcul compte deux rangées de chaque sorte. Relis le nombre de rangées de chaque carré.'], [`${n}^2 \\times ${k}^2`, 'On réunit deux quantités de carreaux : quelle opération faut-il ?']] }][i];
return qcm({ title: 'Quelle expression pour cette situation ?', skill: 'Traduire une situation avec un carré ou un cube', statement: D.s, bon: x(D.b), faux: D.f.map(([e, m]) => [x(e), m]), hint1: D.h, hint2: 'L\'exposant ne porte que sur le nombre qu\'il touche. S\'il doit porter sur tout un calcul, il faut des parenthèses.', solution: `${D.p}\n\nLe calcul est ${x(D.b)}.` });
},
() => {
const [n, k] = cherche(() => [rnd(3, 11), rnd(1, 3)], ([x, y]) => x + y <= 12 && x !== y), m = n + k, u = 170 / m, v = m * m - n * n;
return exo({
title: 'Agrandir un carré de carreaux', skill: 'Calculer une différence de deux carrés',
statement: `Une mosaïque carrée a $${n}$ carreaux par côté (en bleu). On veut l'agrandir pour obtenir une mosaïque carrée de $${m}$ carreaux par côté. Combien de carreaux faut-il **ajouter** ?${fig(`Carré de ${m} rangées de ${m} carreaux. Dans un coin, ${n} rangées de ${n} carreaux sont en bleu. Les autres carreaux sont en orange.`, suite(m).map((i) => suite(m).map((j) => rect(j * u, i * u, u, u, { fond: i < n && j < n ? C.bleu : C.orange, w: 1.1 })).join('')).join(''))}`, answer: String(v),
hint1: 'Combien de carreaux y a-t-il avant ? Combien y en aura-t-il après ?', hint2: `Avant, il y a $${n}^2 = ${n * n}$ carreaux. Après, il y en a $${m}^2$.`,
solution: `Après : $${m}^2 = ${m * m}$ carreaux. Avant : $${n}^2 = ${n * n}$ carreaux.\n\n$${m * m} - ${n * n} = ${v}$ : il faut ajouter $${v}$ carreaux.`,
fautes: [{ a: k === 2 ? '4' : [String(k * k), String(2 * k)], m: `Tu es parti de la différence $${m} - ${n}$. Cherche plutôt le nombre de carreaux de chaque mosaïque, puis soustrais.` }, { a: String(2 * k * n), m: 'Regarde le coin où les deux bandes orange se rencontrent : as-tu compté ses carreaux ?' }, { a: String(m * m), m: 'C\'est le nombre total de carreaux de la grande mosaïque. Certains sont déjà posés.' }, { a: String(2 * k * m), m: 'Les carreaux du coin orange sont dans les deux bandes : tu les as comptés deux fois.' }]
});
},
() => {
const [n, X] = cherche(() => { const a = rnd(4, 11); return [a, rnd(a * a + 2, a * a + 2 * a - 1)]; }, ([a, x]) => x - a * a !== a && x - a * a !== a + 1), reste = rnd(0, 1), R = X - n * n, M = (n + 1) ** 2 - X;
const [obj, il, e] = pick([['chaises', 'elles', 'es'], ['jetons', 'ils', 's'], ['photos', 'elles', 'es'], ['pots de fleurs', 'ils', 's']]);
return exo({
title: 'Ranger en carré', skill: 'Placer un nombre entre deux carrés',
statement: `On a $${X}$ ${obj}, à ranger en carré : autant de rangées que d'objets dans une rangée. ${reste ? `On forme le plus grand carré possible. Combien de ${obj} ne sont pas utilisé${e} ?` : `On veut utiliser **tous** les ${obj}. Combien faut-il en ajouter, au minimum, pour former un carré complet ?`}`.replace('**tous** les chaises', '**toutes** les chaises').replace('**tous** les photos', '**toutes** les photos'), answer: String(reste ? R : M),
hint1: `Entre quels carrés qui se suivent le nombre $${X}$ se place-t-il ?`, hint2: reste ? `Le plus grand carré qui ne dépasse pas $${X}$ est $${n}^2 = ${n * n}$.` : `Le premier carré plus grand que $${X}$ est $${n + 1}^2 = ${(n + 1) ** 2}$.`,
solution: `$${n}^2 = ${n * n}$ et $${n + 1}^2 = ${(n + 1) ** 2}$, donc $${n}^2 < ${X} < ${n + 1}^2$.\n\n${reste ? `Le plus grand carré possible a $${n}$ rangées. $${X} - ${n * n} = ${R}$ : il reste $${R}$ ${obj}.` : `Il faut au moins $${n + 1}$ rangées. $${(n + 1) ** 2} - ${X} = ${M}$ : il faut ajouter $${M}$ ${obj}.`}`,
fautes: [{ a: String(reste ? M : R), m: reste ? 'C\'est ce qu\'il faudrait ajouter pour former le carré suivant. On demande ce qui reste.' : `C'est ce qui dépasse du plus grand carré possible. Ici, on veut tout utiliser : il faut un carré plus grand.` }, { a: [String(n), String(n + 1)], m: 'C\'est un nombre de rangées. Relis ce que l\'on demande.' }, { a: [String(n * n), String((n + 1) ** 2)], m: 'C\'est le nombre d\'objets d\'un carré complet. Relis ce que l\'on demande.' }]
});
}
],
4: [
() => {
const f = rnd(0, 2), a = rnd(2, 5), b = rnd(2, 9), x = f === 2 ? rnd(2, 5) : f ? cherche(() => rnd(3, 10), (y) => y + b <= 12) : rnd(3, 12), n = f === 2 ? 3 : 2;
const [E, R, S, F] = f === 1
? [[`Lui ajouter $${b}$.`, 'Élever le résultat au carré.', `Multiplier par $${a}$.`], a * (x + b) ** 2, [`Avant de multiplier par $${a}$, on avait $${a * (x + b) ** 2} \\div ${a} = ${(x + b) ** 2}$.`, `Le nombre positif dont le carré est $${(x + b) ** 2}$ est $${x + b}$.`, `Avant d'ajouter $${b}$, on avait $${x + b} - ${b} = ${x}$.`],
[{ a: String(x + b), m: `C'est le nombre obtenu après la première étape. Il reste à défaire l'addition de $${b}$.` }, { a: String((x + b) ** 2), m: 'C\'est le nombre juste après le carré. Il reste deux étapes à défaire.' }, { a: rep((x + b) ** 2 / 2 - b), m: 'Pour défaire un carré, on ne divise pas par $2$ : on cherche le nombre qui, multiplié par lui-même, donne ce résultat.' }, { a: String(x + 2 * b), m: 'Pour défaire une addition, on soustrait.' }]]
: [[`L'élever au ${n === 2 ? 'carré' : 'cube'}.`, `Multiplier le résultat par $${a}$.`, `Ajouter $${b}$.`], a * x ** n + b, [`Avant d'ajouter $${b}$, on avait $${a * x ** n + b} - ${b} = ${a * x ** n}$.`, `Avant de multiplier par $${a}$, on avait $${a * x ** n} \\div ${a} = ${x ** n}$.`, `Le nombre positif dont le ${n === 2 ? 'carré' : 'cube'} est $${x ** n}$ est $${x}$.`],
[{ a: String(x ** n), m: `C'est le nombre juste après le ${n === 2 ? 'carré' : 'cube'}. Il reste une étape à défaire.` }, { a: rep(x ** n / n), m: `Pour défaire un ${n === 2 ? 'carré' : 'cube'}, on ne divise pas par $${n}$ : on cherche le nombre écrit ${n === 2 ? 'deux' : 'trois'} fois comme facteur.` }, { a: String(a * x ** n), m: 'Tu as défait la dernière étape. Il en reste deux.' }].filter((z) => /^\d+(,\d)?$/.test(z.a))];
return exo({
title: 'Remonter un programme avec un carré ou un cube', skill: 'Retrouver un nombre de départ',
statement: `Voici un programme de calcul.\n\n- Choisir un nombre positif.\n${E.map((z) => `- ${z}`).join('\n')}\n\nOn obtient $${nb(R)}$. Quel nombre a-t-on choisi ?`, answer: String(x),
hint1: 'Pars du résultat et défais les étapes, de la dernière à la première.', hint2: S[0],
solution: `On remonte le programme à partir du résultat.\n\n${S.map((z, i) => `${i + 1}. ${z}`).join('\n')}\n\nLe nombre choisi est $${x}$. On vérifie : $${f === 1 ? `(${x} + ${b})^2 \\times ${a} = ${(x + b) ** 2} \\times ${a} = ${nb(R)}` : `${x}^${n} \\times ${a} + ${b} = ${x ** n} \\times ${a} + ${b} = ${nb(R)}`}$.`,
fautes: F.filter((z, i) => z.a !== String(x) && F.findIndex((y) => y.a === z.a) === i)
});
},
() => {
const som = (v) => [...String(v)].reduce((s, c) => s + Number(c), 0), carres = suite(13).map((i) => i * i);
const [t, A, B, I] = cherche(() => {
const r = rnd(3, 12), v = r * r, i = rnd(0, 4), a = 10 * rnd(1, 11) + 5, b = a + 10 * rnd(4, 8);
const T0 = [[v % 2 ? 'Je suis impair.' : 'Je suis pair.', (z) => z % 2 === v % 2], [v % 3 ? 'Je ne suis pas un multiple de $3$.' : 'Je suis un multiple de $3$.', (z) => (z % 3 === 0) === (v % 3 === 0)], [`La somme de mes chiffres est $${som(v)}$.`, (z) => som(z) === som(v)], [`Mon chiffre des unités est $${v % 10}$.`, (z) => z % 10 === v % 10], [v % 5 ? 'Je ne suis pas un multiple de $5$.' : 'Je suis un multiple de $5$.', (z) => (z % 5 === 0) === (v % 5 === 0)]][i];
return [v, a, b, T0];
}, ([v, a, b, [, f]]) => { const E = carres.filter((c) => c > a && c < b); return b < 165 && E.includes(v) && E.length >= 3 && E.filter(f).length === 1; });
const E = carres.filter((c) => c > A && c < B), autres = E.filter((c) => c !== t), r = Math.sqrt(t);
return exo({
title: 'Le nombre mystère', skill: 'Utiliser la liste des carrés avec d\'autres indices',
statement: `Je suis le carré d'un nombre entier.\n\nJe suis compris entre $${A}$ et $${B}$.\n\n${I[0]}\n\nQuel nombre suis-je ?`, answer: String(t),
hint1: `Écris tous les carrés compris entre $${A}$ et $${B}$.`, hint2: `Il y a $${E.length}$ carrés possibles : utilise le dernier indice pour choisir.`,
solution: `Les carrés compris entre $${A}$ et $${B}$ sont ${E.map((c) => `$${c}$`).join(', ').replace(/, ([^,]*)$/, ' et $1')}.\n\nUn seul convient au dernier indice (« ${I[0].replace(/\.$/, '')} ») : $${t} = ${r}^2$.\n\nLe nombre mystère est $${t}$.`,
fautes: [{ a: autres.map(String), m: 'C\'est bien un carré de la bonne taille. Mais vérifie le dernier indice.' }, { a: String(r), m: 'C\'est le nombre que l\'on élève au carré. On demande le carré lui-même.' }, { a: carres.filter((c) => c > 9 && !E.includes(c) && c !== r).map(String), m: `C'est bien un carré, mais est-il compris entre $${A}$ et $${B}$ ?` }, { a: suite(B - A - 1).map((i) => A + 1 + i).filter((c) => I[1](c) && !carres.includes(c)).map(String), m: 'Ce nombre est entre les deux bornes et convient au dernier indice. Mais est-ce le carré d\'un nombre entier ?' }].filter((z) => z.a.length)
});
},
() => {
const n = rnd(4, 7), i = n - 2, k = rnd(0, 2), p = prenom(), v = [i ** 3, n ** 3 - i ** 3, 6 * i * i][k];
const Q = ['n\'ont **aucune** face peinte', 'ont **au moins une** face peinte', 'ont **exactement une** face peinte'][k], int = `$${n} - 2 = ${i}$`;
return exo({
title: 'Le grand cube peint', skill: 'Dénombrer avec des carrés et des cubes',
statement: `${p.nom} assemble de petits cubes blancs pour former un grand cube plein, avec $${n}$ petits cubes par arête. ${p.il === 'elle' ? 'Elle' : 'Il'} peint les six faces du grand cube, puis le démonte.${fig(`Grand cube formé de petits cubes, avec ${n} petits cubes le long de chaque arête.`, cube(n, 128 / n, C.orange))}Combien de petits cubes ${Q} ?`, answer: String(v),
hint1: ['Imagine qu\'on enlève toute la couche extérieure. Que reste-t-il ?', 'Compte plutôt les petits cubes qui n\'ont aucune face peinte, puis retire-les du total.', 'Sur une face du grand cube, lesquels ne touchent aucune arête ?'][k],
hint2: [`Le bloc intérieur est un cube : on enlève un petit cube à chaque bout, il en reste ${int} par arête.`, `Au total, il y a $${n}^3 = ${n ** 3}$ petits cubes. Le bloc intérieur a ${int} petits cubes par arête.`, `Sur une face, ils forment un carré de ${int} petits cubes de côté.`][k],
solution: [`On enlève la couche peinte : un petit cube à chaque bout d'une arête. Le bloc intérieur est un cube de ${int} petits cubes par arête.\n\n$${i}^3 = ${i ** 3}$ : $${v}$ petits cubes n'ont aucune face peinte.`,
`Au total, il y a $${n}^3 = ${n ** 3}$ petits cubes. Ceux qui n'ont aucune face peinte forment un cube intérieur de ${int} par arête : $${i}^3 = ${i ** 3}$.\n\n$${n ** 3} - ${i ** 3} = ${v}$ : $${v}$ petits cubes ont au moins une face peinte.`,
`Un petit cube a une seule face peinte s'il est sur une face, sans toucher une arête du grand cube. Sur chaque face, ils forment un carré de ${int} de côté : $${i}^2 = ${i * i}$.\n\nIl y a six faces : $6 \\times ${i * i} = ${v}$ petits cubes ont exactement une face peinte.`][k],
fautes: [{ a: String(n ** 3), m: 'C\'est le nombre total de petits cubes. Relis la question.' }, { a: String(6 * n * n), m: 'C\'est le nombre de petits carrés peints. Un petit cube placé au bord en a plusieurs.' }, { a: String(i ** 3), m: 'C\'est le nombre de petits cubes du bloc intérieur, sans peinture. Relis la question.' }, { a: String(n ** 3 - i ** 3), m: 'C\'est le nombre de petits cubes qui ont de la peinture, sur une ou plusieurs faces. Relis la question.' }, { a: String(6 * i * i), m: 'C\'est le nombre de petits cubes peints sur une seule face. Relis la question.' }, { a: String((n - 1) ** 3), m: 'La peinture touche les **deux** bouts de chaque arête, pas un seul.' }, { a: String(i * i), m: 'Tu as calculé un carré : c\'est une seule couche, ou une seule face. Continue le calcul.' }].filter((z, j, l) => z.a !== String(v) && l.findIndex((y) => y.a === z.a) === j)
});
},
() => {
const k = rnd(1, 3), D = cherche(() => rnd(10, 40), (d) => d % 8 !== 0 || k === 0), part = ['', 'la moitié', 'un quart', 'un huitième'][k], c = pick([['Des nénuphars envahissent un étang', 'Chaque jour, la surface couverte **double**', 'jours', 'l\'étang est entièrement couvert', 'jour', 'de l\'étang'], ['Des bactéries se développent dans un bocal', 'Chaque heure, la place occupée **double**', 'heures', 'le bocal est plein', 'heure', 'du bocal'], ['Une algue recouvre la vitre d\'un aquarium', 'Chaque semaine, la surface couverte **double**', 'semaines', 'la vitre est entièrement couverte', 'semaine', 'de la vitre']]);
const v = D - k, F = D / 2 ** k, u = c[2], un = c[4], e = un === 'jour' ? '' : 'e', L0 = suite(k).map((i) => `- ${i ? `$${i + 1}$ ${u} plus tôt` : `un${e} ${un} plus tôt`} : ${['la moitié', 'un quart', 'un huitième'][i]} ;`).join('\n').replace(/ ;$/, '.');
return exo({
title: 'La surface qui double', skill: 'Raisonner sur une quantité qui double',
statement: `${c[0]}. ${c[1]}. Au bout de $${D}$ ${u}, ${c[3]}. Au bout de combien ${/^h/.test(u) ? 'd\'' : 'de '}${u} ${part} ${c[5]} était-${k === 1 ? 'elle' : 'il'} ${c[3].includes('plein') ? 'occupé' : 'couvert'}${k === 1 ? 'e' : ''} ?`, answer: String(v),
hint1: `Pars de la fin et recule d'un${e} ${un} : quelle part était couverte ou occupée ?`, hint2: `Un${e} ${un} avant la fin, c'était la moitié. Et l${e ? 'a précédente' : 'e précédent'} ?`,
solution: `La quantité double, donc on la divise par $2$ chaque fois qu'on recule d'un${e} ${un}.\n\n${L0}\n\n$${D} - ${k} = ${v}$ : c'était au bout de $${v}$ ${u}.`,
fautes: [{ a: Number.isInteger(F) ? String(F) : rep(F), m: `Tu as partagé la durée. Mais la croissance n'est pas régulière : la quantité double d'un${e} ${un} à l'autre.` }, ...(k > 1 ? [{ a: String(D - 2 ** k), m: `Tu as retiré $${2 ** k}$. Recule pas à pas : que devient la part chaque fois que l'on recule d'un${e} ${un} ?` }] : []), { a: [D - 3, D - 2, D - 1].filter((z) => z !== v && (k === 1 || z !== D - 2 ** k)).map(String), m: 'L\'idée de reculer est bonne. Reprends étape par étape, à partir de la fin, en écrivant la part à chaque fois.' }, { a: String(D + 1), m: 'Ce moment vient après la fin. La part demandée est plus petite que le tout : était-ce avant ou après ?' }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["5N4"] = "0fbc98";
