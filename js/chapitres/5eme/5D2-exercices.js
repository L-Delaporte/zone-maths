// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/5N1.js, js/familles/5N2.js, js/familles/5N3.js, js/familles/5N4.js, js/familles/5N5.js, js/familles/5G1.js, js/familles/5G2.js, js/familles/5G3.js, js/familles/5G4.js, js/familles/5G5.js, js/familles/5G7.js, js/familles/5G6.js, js/familles/5D1.js, js/familles/5D2.js, js/familles/5P1.js, js/familles/5P2.js, js/familles/5A1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate5D2(tier = 1, mastery = 0) {
return this._h5_run('5D2', tier, mastery);
},
_h5_spec5D2({ st, m }) {
return [
[/nombre premier/, () => `Écris la liste des numéros, puis barre $1$ (qui n'est pas premier) et tout nombre qui a un diviseur autre que $1$ et lui-même.`],
[/Probabilité en pourcentage (sur|dans)/, () => { const n = m(/soit \$?(\d+)\$? (?:jetons|boules)/)[1]; return n ? `Écris d'abord la probabilité sous forme de fraction de dénominateur $${n}$, puis cherche une fraction égale de dénominateur $100$.` : null; }],
[/Dé à \d+ faces/, () => { const n = m(/à \$?(\d+)\$? faces/)[1]; return n ? `Parmi les $${n}$ faces, écris la liste de celles qui conviennent, puis compte-les.` : null; }],
[/Compter les issues/, () => {
if (/un dé /.test(st)) return "Ici, écris la liste des numéros que le dé peut afficher, du plus petit au plus grand, puis compte-les.";
if (/roue/.test(st)) return "Ici, chaque secteur de la roue donne une issue : deux secteurs différents sont deux issues différentes, même s'ils se ressemblent.";
if (/carton/.test(st)) return "Ici, chaque carton est une issue, même si deux cartons portent la même lettre : compte les cartons lettre par lettre, sans oublier les répétitions.";
return null;
}],
[/Comparer deux probabilités/, () => { const k = m(/contient \$(\d+)\$ boules dont \$(\d+)\$[^$]*\$(\d+)\$ boules dont \$(\d+)\$/); return k[4] ? `Ici, écris la probabilité dans chaque sac sous forme de fraction : $\\dfrac{${k[2]}}{${k[1]}}$ pour le sac A et $\\dfrac{${k[4]}}{${k[3]}}$ pour le sac B. Il te reste à les comparer.` : null; }]
];
},
_h5_pval(s) {
const [a, b] = String(s).split('/').map(Number);
return a / (b || 1);
},
_h5_fr(n, d) {
return `\\frac{${n}}{${d}}`;
},
_h5_old5D2(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const vtype = this.randChoice(['face_unique', 'face_even', 'face_multiple3', 'face_at_least_5', 'card_color']);
if (vtype === 'face_unique') {
const face = this.randInt(1, 6);
const wrongChoice = this.randChoice(["1/5", "5/6", "1/4", "2/3"]);
const opts = this.shuffle(["1/6", "1/3", "1/2", wrongChoice]);
return {
chapterId: '5D2',
tier: 1,
title: "Tirage d'un dé à 6 faces (5ème)",
statement: `On lance un dé équilibré à 6 faces numérotées de 1 à 6.\n**Quelle est la probabilité d'obtenir la face ${face} ?**`,
type: "mcq",
options: opts,
answer: "1/6",
correctIndex: opts.indexOf("1/6"),
hint1: `Il y a 1 seule face avec le nombre ${face} sur un total de 6 faces équiprobables.`,
solution: `Il y a 1 issue favorable sur 6 issues possibles :\n$$P(${face}) = \\frac{1}{6}$$`
};
} else if (vtype === 'face_even') {
const opts = this.shuffle(["1/2", "1/3", "1/6", "2/3"]);
return {
chapterId: '5D2',
tier: 1,
title: "Obtenir un nombre pair (5ème)",
statement: `On lance un dé équilibré à 6 faces numérotées de 1 à 6.\n**Quelle est la probabilité d'obtenir un nombre pair ?**`,
type: "mcq",
options: opts,
answer: "1/2",
correctIndex: opts.indexOf("1/2"),
hint1: "Les faces paires sont {2, 4, 6}, soit 3 faces sur 6.",
solution: `Les issues favorables sont 2, 4 et 6 (3 issues sur 6) :\n$$P(\\text{pair}) = \\frac{3}{6} = \\frac{1}{2}$$`
};
} else if (vtype === 'face_multiple3') {
const opts = this.shuffle(["1/3", "1/2", "1/6", "2/5"]);
return {
chapterId: '5D2',
tier: 1,
title: "Obtenir un multiple de 3 (5ème)",
statement: `On lance un dé équilibré à 6 faces numérotées de 1 à 6.\n**Quelle est la probabilité d'obtenir un multiple de 3 ?**`,
type: "mcq",
options: opts,
answer: "1/3",
correctIndex: opts.indexOf("1/3"),
hint1: "Les multiples de 3 entre 1 et 6 sont 3 et 6 (2 faces sur 6).",
solution: `Les multiples de 3 sont 3 et 6 (soit 2 issues sur 6) :\n$$P = \\frac{2}{6} = \\frac{1}{3}$$`
};
} else if (vtype === 'face_at_least_5') {
const opts = this.shuffle(["1/3", "1/6", "1/2", "2/3"]);
return {
chapterId: '5D2',
tier: 1,
title: "Nombre supérieur ou égal à 5 (5ème)",
statement: `On lance un dé équilibré à 6 faces numérotées de 1 à 6.\n**Quelle est la probabilité d'obtenir un résultat supérieur ou égal à 5 ?**`,
type: "mcq",
options: opts,
answer: "1/3",
correctIndex: opts.indexOf("1/3"),
hint1: "Les résultats possibles supérieurs ou égaux à 5 sont 5 et 6.",
solution: `Les issues favorables sont 5 et 6 (2 issues sur 6) :\n$$P = \\frac{2}{6} = \\frac{1}{3}$$`
};
} else {
const opts = this.shuffle(["1/2", "1/4", "1/8", "1/16"]);
return {
chapterId: '5D2',
tier: 1,
title: "Tirage d'une carte rouge (5ème)",
statement: `Dans un jeu classique de 32 cartes bien mélangé, on tire une carte au hasard.\n**Quelle est la probabilité d'obtenir une carte rouge (Cœur ou Carreau) ?**`,
type: "mcq",
options: opts,
answer: "1/2",
correctIndex: opts.indexOf("1/2"),
hint1: "Un jeu de 32 cartes compte 16 cartes rouges et 16 cartes noires.",
solution: `Il y a 16 cartes rouges sur un total de 32 cartes :\n$$P = \\frac{16}{32} = \\frac{1}{2}$$`
};
}
} else if (t === 2) {
const vtype = this.randChoice(['pct_urn_10', 'pct_urn_20', 'fraction_spinner', 'tokens_primes']);
if (vtype === 'pct_urn_10') {
const n = this.randChoice([10, 25, 50]), r = n === 10 ? this.randInt(2, 8) : this.randInt(3, n - 3);
const v = n - r;
const pct = r * 100 / n;
return {
chapterId: '5D2',
tier: 2,
title: "Probabilité en pourcentage dans une urne (5ème)",
statement: `Une boîte contient $${r}$ boules rouges et $${v}$ boules vertes (soit $${n}$ boules au total).\n**Quelle est la probabilité en pourcentage de tirer une boule rouge ?** *(Indiquer uniquement le nombre)*`,
type: "exact",
answer: String(pct),
hint1: `Quelle fraction des boules est rouge ? Il y a $${n}$ boules en tout.`,
solution: `On multiplie le numérateur et le dénominateur par $${100 / n}$ :\n$$P(\\text{rouge}) = \\frac{${r}}{${n}} = \\frac{${pct}}{100} = ${pct}\\,\\%$$`
};
} else if (vtype === 'pct_urn_20') {
const N = (x) => this._h5_n(x), fin = (title, v, statement, hint1, hint2, solution, F) => ({ chapterId: '5D2', tier: t, title, type: 'exact', statement, answer: this._h5_a(v), hint1, hint2, solution, fautes: F.filter(([x], i) => Number.isInteger(Math.round(x * 1e6) / 1e2) && Math.abs(x - v) > 1e-9 && F.findIndex(([y]) => Math.abs(y - x) < 1e-9) === i).map(([x, m]) => ({ a: this._h5_a(x), m })), _v: { k: '5D2.vingt', f: 1 } });
const [un, noms, C] = this.randChoice([['une boule', 'boules', ['rouge', 'verte', 'jaune']], ['un jeton', 'jetons', ['bleu', 'jaune', 'vert']], ['une perle', 'perles', ['noire', 'blanche', 'dorée']], ['un ticket', 'tickets', ['rose', 'jaune', 'orange']]]), trois = Math.random() < 0.6;
const a = this.randInt(2, trois ? 11 : 17, [10]), b = trois ? this.randInt(1, 18 - a, [a, 20 - 2 * a, (20 - a) / 2]) : 20 - a, c = 20 - a - b, E = trois ? [a, b, c] : [a, b], i = this.randInt(0, E.length - 1), non = Math.random() < 0.35, k = non ? 20 - E[i] : E[i], v = 5 * k;
const S = (x, j) => `$${x}$ ${x > 1 ? noms : noms.slice(0, -1)} ${C[j]}${x > 1 && !/s$/.test(C[j]) ? 's' : ''}`.replace('oranges', 'orange'), l = E.map(S);
return fin('Probabilité en pourcentage sur 20 boules (5ème)', v, `Un sac contient ${l.slice(0, -1).join(', ')} et ${l[l.length - 1]} (soit $20$ ${noms} au total). On tire ${un} au hasard.\n**Quelle est la probabilité, en pourcentage, de tirer ${un} ${non ? `qui n'est pas ${C[i]}` : C[i]} ?** *(Indiquer uniquement le nombre)*`,
`Compte ${/^une/.test(un) ? 'toutes celles' : 'tous ceux'} qui conviennent, puis compare au total.`, 'Écris la probabilité sous forme de fraction de dénominateur $20$, puis cherche une fraction égale de dénominateur $100$.',
`${non ? `Il y a $20 - ${E[i]} = ${k}$ ${noms} qui conviennent.\n` : ''}La probabilité est $\\dfrac{${k}}{20}$. On multiplie le numérateur et le dénominateur par $5$ :\n$$\\dfrac{${k}}{20} = \\dfrac{${v}}{100} = ${v}\\,\\%$$`,
[[100 - v, non ? 'Tu as calculé la probabilité de la couleur citée. L\'énoncé dit « qui n\'est pas ».' : 'C\'est le pourcentage de tout ce qui n\'a pas la couleur demandée. Relis la question.'], [k, 'C\'est le nombre d\'objets qui conviennent sur $20$. Combien y en aurait-il sur $100$ ?'], ...(trois ? E.map((x) => [5 * x, 'C\'est le pourcentage d\'une seule couleur. Relis ce que l\'on demande.']) : []), [10 * k, 'Le nombre d\'objets a été multiplié par un trop grand nombre. Par combien passe-t-on de $20$ à $100$ ?'], [k / 20, 'C\'est bien la probabilité, mais on la demande en pourcentage : écris-la sur $100$.']]);
} else if (vtype === 'fraction_spinner' && Math.random() < 0.8) {
const coul = Math.random() < 0.75, r = this.randInt(1, coul ? 6 : 7), b = coul ? this.randInt(1, 7 - r) : 8 - r, v = 8 - r - b;
const [f, nom, noms] = coul ? this.randChoice([[r, 'rouge', 'rouges'], [b, 'bleu', 'bleus'], [v, 'vert', 'verts']]) : [b, 'perdant', 'perdants'];
const S = (n, s, p) => `$${n}$ ${n > 1 ? p : s}`, [sN, sD] = this.simplifyFraction(f, 8);
return {
chapterId: '5D2',
tier: 2,
title: "Roue de loterie à 8 secteurs (5ème)",
statement: `Une roue de loterie est partagée en $8$ secteurs identiques : ${coul ? `${S(r, 'rouge', 'rouges')}, ${S(b, 'bleu', 'bleus')} et ${S(v, 'vert', 'verts')}` : `${S(r, 'secteur gagnant', 'secteurs gagnants')}, et tous les autres sont perdants`}. On la fait tourner au hasard.\n**Quelle est la probabilité de tomber sur un secteur ${nom} ?**\n*(Donner le résultat sous forme d'une fraction)*`,
type: "exact",
answer: `${sN}/${sD}`,
hint1: "Tous les secteurs ont la même taille. Compte ceux qui conviennent, puis compte tous les secteurs de la roue.",
solution: `${coul ? '' : `Il y a $8 - ${r} = ${b}$ ${b > 1 ? 'secteurs perdants' : 'secteur perdant'}.\n`}Les $8$ secteurs sont identiques, et $${f}$ ${f > 1 ? `sont ${noms}` : `est ${nom}`} :\n$$P = \\frac{${f}}{8}${sD !== 8 ? ` = \\frac{${sN}}{${sD}}` : ''}$$`
};
} else if (vtype === 'fraction_spinner') {
const totalSect = 8;
const win = this.randInt(1, 7);
const [sN, sD] = this.simplifyFraction(win, totalSect);
const ans = sD === 1 ? String(sN) : `${sN}/${sD}`;
return {
chapterId: '5D2',
tier: 2,
title: "Roue de loterie à 8 secteurs (5ème)",
statement: `Une roue de loterie est partagée en $8$ secteurs identiques, dont $${win}$ ${win > 1 ? 'secteurs gagnants' : 'secteur gagnant'}.\n**Quelle est la probabilité de tomber sur un secteur gagnant ?**\n*(Donner le résultat sous forme d'une fraction)*`,
type: "exact",
answer: ans,
hint1: "Compte les secteurs favorables et le nombre total de secteurs : la probabilité est le quotient des deux.",
solution: `Les $8$ secteurs sont identiques, et $${win}$ ${win > 1 ? 'sont gagnants' : 'est gagnant'} :\n$$P = \\frac{${win}}{8}${sD !== 8 ? ` = \\frac{${sN}}{${sD}}` : ''}$$`
};
} else {
const P5 = [2, 3, 5];
const [ev, oui] = this.randChoice([["un nombre premier", x => P5.includes(x)], ["un nombre qui n'est pas premier", x => !P5.includes(x)], ["un nombre premier impair", x => x === 3 || x === 5], ["un nombre impair qui n'est pas premier", x => x === 1]]);
const plus = Array.from({ length: this.randChoice([1, 2, 2]) }, () => this.randInt(1, 5)).sort((x, y) => x - y), jetons = [1, 2, 3, 4, 5].concat(plus), [p, q] = plus;
const favorables = jetons.filter(oui).sort((x, y) => x - y), nbF = favorables.length, [sN, sD] = this.simplifyFraction(nbF, jetons.length);
return {
chapterId: '5D2',
tier: 2,
title: "Tirage d'un nombre premier de 1 à 5 (5ème)",
statement: `Une urne contient 5 jetons numérotés de 1 à 5. On y ajoute ${!q ? `un second jeton numéro $${p}$` : p === q ? `deux autres jetons numéro $${p}$` : `un second jeton numéro $${p}$ et un second jeton numéro $${q}$`}. On tire un jeton au hasard.\n**Quelle est la probabilité de tirer un jeton portant ${ev} ?**\n*(Donner une fraction)*\n\n*Rappel : un nombre premier a exactement deux diviseurs, 1 et lui-même.*`,
type: "exact",
answer: `${sN}/${sD}`,
placeholder: "Ex: 4/9",
hint1: "Pour chaque numéro de 1 à 5, cherche tous ses diviseurs. Lesquels en ont exactement deux ?",
hint2: `Le nombre 1 n'a qu'un seul diviseur : il n'est pas premier. Compte les jetons qui conviennent, sans oublier ${q ? 'les jetons ajoutés' : 'le jeton ajouté'}, puis divise par le nombre total de jetons.`,
solution: `Parmi les numéros de 1 à 5, les nombres premiers sont 2, 3 et 5 (1 n'a qu'un seul diviseur).\n${nbF > 1 ? `Les jetons qui conviennent portent les numéros : ${favorables.join(', ')}, soit $${nbF}$ jetons` : `Un seul jeton convient, celui qui porte le numéro ${favorables[0]}, soit $1$ jeton`} sur $${jetons.length}$.\n$$P = \\frac{${nbF}}{${jetons.length}}${sD !== jetons.length ? ` = \\frac{${sN}}{${sD}}` : ''}$$`,
_v: { k: '5D2.prem' }
};
}
} else {
const vtype = 'faces_gt';
if (vtype === 'faces_gt') {
const facesCount = this.randChoice([8, 10, 12, 20]);
const seuil = this.randInt(2, facesCount - 3);
const avecOu = Math.random() < 0.5, imp = (seuil % 2 === 1) !== avecOu, par = imp ? 'impair' : 'pair', lien = avecOu ? 'ou' : 'et';
const oui = Array.from({ length: facesCount }, (_, i) => i + 1).filter(x => { const a = x % 2 === (imp ? 1 : 0), b = x > seuil; return avecOu ? a || b : a && b; }), nbIssues = oui.length;
const [sN, sD] = this.simplifyFraction(nbIssues, facesCount);
const ansStr = sD === 1 ? `${sN}` : `${sN}/${sD}`;
return {
chapterId: '5D2',
tier: 4,
title: `Défi : Dé à ${facesCount} faces (5ème)`,
statement: `On lance un dé équilibré à $${facesCount}$ faces numérotées de $1$ à $${facesCount}$.\n**Quelle est la probabilité d'obtenir un nombre ${par} ${lien} strictement supérieur à $${seuil}$ ?**\n*(Donner le résultat sous forme d'une fraction)*`,
type: "exact",
answer: ansStr,
hint1: avecOu ? "« Ou » : une seule des deux conditions suffit. Un nombre qui vérifie les deux compte aussi, une seule fois." : "« Et » : il faut les deux conditions à la fois.",
hint2: `Écris d'abord tous les nombres ${par}s de $1$ à $${facesCount}$. ${avecOu ? `Ajoute les nombres strictement supérieurs à $${seuil}$ qui ne sont pas déjà dans ta liste` : `Garde seulement ceux qui sont strictement supérieurs à $${seuil}$`}.`,
solution: `Le dé est équilibré : on suppose que les $${facesCount}$ faces ont la même chance.\n${nbIssues > 1 ? 'Les issues favorables sont' : "L'issue favorable est"} ${oui.map(x => `$${x}$`).join(', ')} : il y en a $${nbIssues}$ sur $${facesCount}$.\n$$P = \\frac{${nbIssues}}{${facesCount}}${sN !== nbIssues ? ` = \\frac{${sN}}{${sD}}` : ''}$$`
};
} else {
const facesCount = 12;
const div = this.randInt(3, 5);
const pas = Math.random() < 0.5, oui = Array.from({ length: facesCount }, (_, i) => i + 1).filter(x => (x % div === 0) !== pas), count = oui.length;
const [sN, sD] = this.simplifyFraction(count, facesCount);
const ansStr = `${sN}/${sD}`;
return {
chapterId: '5D2',
tier: 4,
title: `Défi : Multiple sur un dodécaèdre (5ème)`,
statement: `On lance un dé équilibré à $12$ faces numérotées de $1$ à $12$.\n**Quelle est la probabilité d'obtenir ${pas ? "un nombre qui n'est pas un multiple" : 'un multiple'} de $${div}$ ?**\n*(Donner le résultat sous forme d'une fraction)*`,
type: "exact",
answer: ansStr,
hint1: `Le dé est équilibré : $P = \\dfrac{\\text{nombre d'issues favorables}}{\\text{nombre d'issues possibles}}$. Liste les multiples de $${div}$ inférieurs ou égaux à $12$.`,
hint2: `Écris les multiples de $${div}$ : commence à $${div}$, ajoute $${div}$ à chaque fois, sans dépasser $12$. Compte ensuite ${pas ? 'les autres faces' : 'ces faces'}.`,
solution: `Les faces qui conviennent sont ${oui.map(x => `$${x}$`).join(', ')} : il y en a $${count}$ sur $12$.\n$$P = \\frac{${count}}{12} = \\frac{${sN}}{${sD}}$$`
};
}
}
},
_h5_cfg5D2() {
const EQ = "**Équiprobabilité** : lorsque toutes les issues ont la même chance de se produire, $P(\\text{événement}) = \\dfrac{\\text{nombre d'issues favorables}}{\\text{nombre d'issues possibles}}$.";
return {
old: [0, 2, 0, 0],
h1: [
[/dé à/, "Compte le nombre de faces du dé, puis le nombre de faces qui conviennent."],
[/carte rouge/, "Combien de cartes rouges compte un jeu de 32 cartes ?"],
[/supérieur ou égal/, "Écris la liste des résultats qui conviennent, puis compte-les."],
[/multiple/, "Écris la liste des multiples qui figurent parmi les issues possibles, puis compte-les."],
[/nombre pair/, "Écris la liste des faces paires, puis compte-les."],
[/pourcentage sur/, "Écris la probabilité sous forme de fraction, puis transforme-la en fraction de dénominateur 100."],
[/nombre premier/, "Liste les nombres premiers parmi les numéros (rappel : 1 n'est pas premier)."],
[/pourcentage dans une urne/, "Écris la probabilité sous forme de fraction, puis transforme-la en fraction de dénominateur 100."],
[/Roue de loterie/, "Compte les secteurs gagnants et le nombre total de secteurs, puis simplifie la fraction."],
[/dodécaèdre|Multiple sur/, "Écris la liste des multiples parmi les numéros des faces, puis compte-les."],
[/Dé à # faces|Défi : Dé/, "Compte les issues favorables (les nombres qui conviennent) sur le nombre total de faces."]
],
h2def: [EQ, EQ, EQ, EQ],
f: {
1: ['echelle', 'nb_issues', 'urne_simple', 'de_n', 'de_n', 'cartes', 'certain_impossible'],
2: ['mot_lettres', 'urne_couleurs', 'issues_favorables'],
3: ['de_deux_conditions', 'comparer_urnes', 'roue_restant', 'tombola_perdants', 'pari_compare', 'intervalle_entiers'],
4: ['urne_ajout', 'proba_inverse', 'deux_conditions', 'de_defi', 'dode_defi']
}
};
},
_h5_gen5D2(t, fam) {
const R = (a, b, ex) => this.randInt(a, b, ex), N = x => this._h5_n(x), F = (n, d) => this._h5_fr(n, d);
const FT = (n, d) => { const [a, b] = this.simplifyFraction(n, d); return b === 1 ? String(a) : F(a, b); };
const EQ = "**Équiprobabilité** : lorsque toutes les issues ont la même chance de se produire, $P(\\text{événement}) = \\dfrac{\\text{nombre d'issues favorables}}{\\text{nombre d'issues possibles}}$.";
if (fam === 'echelle') {
const CAT = ['Impossible', 'Peu probable', 'Une chance sur deux', 'Très probable', 'Certain'];
const k = R(0, 4), sac = Math.random() < 0.5;
let ev, fav, tot, ctx;
if (sac) {
tot = k === 2 ? 2 * R(5, 20) : R(10, 40);
const few = R(1, Math.floor(tot / 8));
fav = [0, few, tot / 2, tot - few, tot][k];
const [c1, c2] = this.randChoice([['rouges', 'bleues'], ['vertes', 'jaunes'], ['blanches', 'noires']]);
ctx = fav === 0 ? `Un sac contient $${tot}$ boules ${c2}.` : fav === tot ? `Un sac contient $${tot}$ boules ${c1}.` : `Un sac contient $${fav}$ boule${fav > 1 ? 's' : ''} ${fav > 1 ? c1 : c1.slice(0, -1)} et $${tot - fav}$ boule${tot - fav > 1 ? 's' : ''} ${tot - fav > 1 ? c2 : c2.slice(0, -1)}, indiscernables au toucher.`;
ev = `tirer au hasard une boule ${c1.slice(0, -1)}`;
} else {
tot = k === 1 || k === 3 ? this.randChoice([8, 10, 12, 20]) : this.randChoice([6, 8, 10, 12, 20]);
const f = R(1, tot), s = tot / 2;
ctx = `On lance un dé équilibré à $${tot}$ faces numérotées de 1 à $${tot}$.`;
[ev, fav] = [
this.randChoice([[`obtenir $${tot + R(1, 5)}$`, 0], ['obtenir $0$', 0], [`obtenir un nombre strictement supérieur à $${tot}$`, 0]]),
[`obtenir $${f}$`, 1],
this.randChoice([['obtenir un nombre pair', s], ['obtenir un nombre impair', s], [`obtenir un nombre strictement supérieur à $${s}$`, s], [`obtenir un nombre inférieur ou égal à $${s}$`, s]]),
[`obtenir un nombre différent de $${f}$`, tot - 1],
this.randChoice([[`obtenir un nombre inférieur ou égal à $${tot}$`, tot], ['obtenir un nombre entier', tot]])
][k];
}
const dist = CAT.map((c, i) => [c, Math.abs(i - k) + Math.random() / 2]).filter(x => x[0] !== CAT[k]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
return this._h5_mcq({
title: 'Placer un événement sur l\'échelle des probabilités',
statement: `${ctx}\nOn considère l'événement : « ${ev} ».\n**Où se place-t-il sur l'échelle des probabilités ?**`,
hint1: 'Compare le nombre de cas favorables au nombre total de cas : aucun, peu, la moitié, presque tous, tous ?',
hint2: "**Échelle des probabilités** : de 0 (impossible) à 1 (certain) ; $\\frac{1}{2}$ correspond à « une chance sur deux ». Plus la probabilité est proche de 1, plus l'événement a de chances de se produire.",
solution: `Il y a $${tot}$ issues, supposées équiprobables, dont $${fav}$ réalise${fav > 1 ? 'nt' : ''} l'événement : $P = ${fav === 0 ? '0' : fav === tot ? '1' : `\\dfrac{${fav}}{${tot}}`}$${k === 2 ? ` $= \\dfrac{1}{2}$` : ''}.\n${k === 0 ? 'Aucune issue ne convient : la probabilité est 0' : k === 4 ? 'Toutes les issues conviennent : la probabilité est 1' : k === 2 ? 'La moitié des issues conviennent' : k === 1 ? 'Très peu d\'issues conviennent : la probabilité est proche de 0' : 'Presque toutes les issues conviennent : la probabilité est proche de 1'}.\n**Conclusion** : ${CAT[k].toLowerCase()}.`,
_v: { k: '5D2.ech2', fav, tot }
}, CAT[k], dist.slice(0, 3));
}
if (fam === 'certain_impossible') {
const f = this.randChoice([0, 0, 0, 1, 1, 2, 2]), certain = f === 1, mot = certain ? 'certain' : 'impossible', ECH = "L'**échelle des probabilités** va de $0$ (impossible) à $1$ (certain) : plus un événement a de chances de se réaliser, plus sa probabilité est proche de $1$.";
const fin = (o, rep, L) => this._h5_q(Object.assign(o, { answer: rep, fautes: L.filter(([x], i) => x !== rep && L.findIndex(([y]) => y === x) === i).map(([a, m]) => ({ a, m })), _v: { k: '5D2.cert', f: 1 } }));
const c = this.randChoice([0, 0, 1, 1, 2, 2]), n = this.randChoice([6, 8, 10, 12, 20]), a = c ? R(11, 40) : 1, b = a + n - 1, objet = c ? 'tickets' : 'faces';
const lieu = c ? `Une boîte contient $${n}$ tickets identiques, numérotés de $${a}$ à $${b}$. On tire un ticket au hasard et on lit son numéro.` : `On lance un dé équilibré à $${n}$ faces numérotées de $1$ à $${n}$.`;
const r = R(2, 9), bl = this.randInt(2, 9, [r]), ve = this.randInt(2, 9, [r, bl]), S = (x, s) => `$${x}$ boules ${s}`;
if (f === 0) {
const k = this.randChoice([0, 1, 2, 2]), sac = c === 2, T = sac ? r + bl : n;
const [ev, fav] = this.randChoice(sac
? [[['de tirer une boule verte', 0], ['de tirer une boule qui n\'est ni rouge ni bleue', 0]], [['de tirer une boule rouge ou bleue', T], ['de tirer une boule qui n\'est pas verte', T]], [['de tirer une boule rouge', r], ['de tirer une boule qui n\'est pas rouge', bl]]][k]
: [[[`d'obtenir $${b + R(1, 4)}$`, 0], [`d'obtenir un nombre strictement supérieur à $${b}$`, 0], [`d'obtenir un nombre strictement inférieur à $${a}$`, 0]],
[[`d'obtenir un nombre inférieur ou égal à $${b}$`, n], [`d'obtenir un nombre strictement supérieur à $${a - 1}$`, n], [`d'obtenir un nombre supérieur ou égal à $${a}$`, n]],
[[`d'obtenir un nombre strictement supérieur à $${b - 1}$`, 1], [`d'obtenir un nombre inférieur ou égal à $${a}$`, 1], [`d'obtenir un nombre strictement inférieur à $${b}$`, n - 1], [`d'obtenir un nombre strictement supérieur à $${a}$`, n - 1]]][k]);
const Fr = (x) => this.fracAnswer(x, T), rep = k === 0 ? '0' : k === 1 ? '1' : Fr(fav);
return fin({
title: 'Événement certain ou impossible',
statement: `${sac ? `Un sac contient ${S(r, 'rouges')} et ${S(bl, 'bleues')}, indiscernables au toucher. On tire une boule au hasard.` : lieu}\n**Quelle est la probabilité ${ev} ?** *(Donner un nombre entier ou une fraction.)*`,
hint1: 'Écris la liste des issues qui conviennent : toutes, quelques-unes ou aucune ?', hint2: ECH,
solution: `**Étape 1** : on suppose que les $${T}$ ${sac ? 'boules' : objet} ont ${c === 1 ? 'tous' : 'toutes'} la même chance de sortir.\n**Étape 2** : ${k === 0 ? 'aucune issue ne convient' : k === 1 ? 'toutes les issues conviennent' : `$${fav}$ ${fav > 1 ? 'issues conviennent' : 'issue convient'} sur $${T}$`}.\n**Conclusion** : ${k === 2 ? `$P = ${F(fav, T)}${this.gcd(fav, T) > 1 ? ` = ${FT(fav, T)}` : ''}$. L'événement n'est ni certain ni impossible` : `$P = ${rep}$. L'événement est ${k ? 'certain' : 'impossible'}`}.`
}, rep, [
['0', '$0$, c\'est pour un événement qui ne se réalise **jamais**. Est-ce le cas ici ?'], ['1', '$1$, c\'est pour un événement qui se réalise **toujours**. Est-ce le cas ici ?'],
...(k === 2 ? [[Fr(T - fav), 'C\'est la probabilité de tout ce qui **ne convient pas**. Relis bien l\'événement demandé.']] : []),
[Fr(1), 'C\'est la probabilité d\'une seule issue. Combien d\'issues conviennent ?'], [String(T), `C'est le nombre total ${sac ? 'de boules' : `de ${objet}`}. Une probabilité est toujours comprise entre $0$ et $1$.`],
['1/2', '$\\dfrac{1}{2}$, c\'est une chance sur deux. Écris la liste des issues qui conviennent.']
]);
}
if (c === 2) {
if (bl + ve === r || r + bl === ve) return this._h5_gen5D2(t, fam);
const non = !certain && Math.random() < 0.5, rep = certain ? bl + ve : r + bl;
return fin({
title: `Événement ${mot}`,
statement: `Un sac contient ${S(r, 'rouges')}, ${S(bl, 'bleues')} et ${S(ve, 'vertes')}. On enlève des boules, puis on en tire une au hasard parmi celles qui restent. On veut que l'événement « ${certain ? 'tirer une boule rouge' : non ? 'tirer une boule qui n\'est pas verte' : 'tirer une boule rouge ou bleue'} » soit **${mot}**.\n**Combien de boules faut-il enlever, au minimum ?**`,
hint1: certain ? 'Un événement certain se réalise à chaque fois. Quelles boules pourraient l\'empêcher de se réaliser ?' : 'Un événement impossible ne se réalise jamais. Quelles boules peuvent encore le réaliser ?',
hint2: `Imagine le sac une fois les boules enlevées : il ne doit plus contenir que des boules ${certain ? 'qui réalisent' : 'qui ne réalisent pas'} l'événement.`,
solution: `L'événement est ${mot} si ${certain ? 'toutes les boules du sac sont rouges' : 'le sac ne contient plus aucune boule rouge ni aucune boule bleue'}. Il faut donc enlever les $${certain ? bl : r}$ boules ${certain ? 'bleues' : 'rouges'} et les $${certain ? ve : bl}$ boules ${certain ? 'vertes' : 'bleues'}.\n**Conclusion** : $${certain ? `${bl} + ${ve}` : `${r} + ${bl}`} = ${rep}$ boules.`
}, String(rep), [
[String(certain ? r : ve), 'Ce sont des boules que l\'on peut garder dans le sac. Lesquelles gênent ?'],
[String(r + bl + ve), 'Si l\'on enlève toutes les boules, on ne peut plus rien tirer. Lesquelles peut-on garder ?'],
...(certain ? [bl, ve] : [r, bl]).map((x) => [String(x), `Tu as enlevé une seule couleur. Avec les boules qui restent, l'événement est-il vraiment ${mot} ?`])
]);
}
const haut = !c || Math.random() < 0.5, large = Math.random() < 0.5, bout = haut ? b : a, pas = haut ? 1 : -1, k = large ? bout : bout + pas, court = k - pas;
const dit = `${large === certain ? '' : 'strictement '}${haut === certain ? 'inférieur' : 'supérieur'}${large === certain ? ' ou égal' : ''}`;
return fin({
title: `Événement ${mot}`,
statement: `${lieu}\nL'événement « obtenir un nombre ${dit} à $k$ » est **${mot}**.\n**Quel est le plus ${haut ? 'petit' : 'grand'} nombre entier $k$ possible ?**`,
hint1: `${certain ? 'Tous les numéros doivent réaliser l\'événement' : 'Aucun numéro ne doit réaliser l\'événement'}. Quel est le numéro qui risque le plus de poser problème ?`,
hint2: `Essaie plusieurs valeurs de $k$ proches du plus ${haut ? 'grand' : 'petit'} numéro. Pour chacune, regarde si ce numéro réalise l'événement.`,
solution: `Les numéros vont de $${a}$ à $${b}$. ${certain ? `Tous doivent être ${large ? dit.replace('r ou égal', 'rs ou égaux') : `${dit}s`} à $k$, même $${bout}$` : `Aucun ne doit être ${dit} à $k$, pas même $${bout}$`}.\n• Avec $k = ${court}$, le numéro $${bout}$ ${certain ? 'ne convient pas' : 'convient'} : l'événement n'est pas ${mot}.\n• Avec $k = ${k}$, ${certain ? 'tous les numéros conviennent' : 'aucun numéro ne convient'} : l'événement est ${mot}.\n**Conclusion** : $k = ${k}$.`
}, String(k), [
[String(court), `Avec cette valeur, il y a un numéro qui ${certain ? 'ne réalise pas' : 'réalise encore'} l'événement. Lequel ? Relis « ${dit} ».`],
[String(haut ? a : b), 'Avec cette valeur, regarde les autres numéros un par un. Que devient l\'événement ?'],
[String(k + pas), `L'événement est bien ${mot}, mais on demande le plus ${haut ? 'petit' : 'grand'} nombre entier possible.`],
...(n !== b ? [[String(n), 'C\'est le nombre de tickets. On demande un nombre à comparer aux numéros écrits dessus.']] : [])
]);
}
if (fam === 'de_n') {
const n = this.randChoice([4, 6, 8, 10, 12, 20]), ty = this.randChoice(['face', this.randChoice(['pair', 'impair']), 'multiple', 'sup_eg', 'sup', 'inf_eg', 'inf', 'diff', 'ou']);
const FR = (a, b) => { const [p, q] = this.simplifyFraction(a, b); return q === 1 ? String(p) : `${p}/${q}`; };
let txt, test, near = null, m = 0, s = 0;
if (ty === 'face') { s = R(1, n); txt = `obtenir la face $${s}$`; test = x => x === s; }
else if (ty === 'pair') { txt = 'obtenir un nombre pair'; test = x => x % 2 === 0; }
else if (ty === 'multiple') { m = this.randChoice([3, 4, 5].filter(d => d < n)); txt = `obtenir un multiple de $${m}$`; test = x => x % m === 0; }
else if (ty === 'impair') { txt = 'obtenir un nombre impair'; test = x => x % 2 === 1; }
else if (ty === 'diff') { s = R(1, n); txt = `obtenir un nombre différent de $${s}$`; test = x => x !== s; }
else if (ty === 'ou') { s = R(1, n - 1); m = R(s + 1, n); txt = `obtenir $${s}$ ou $${m}$`; test = x => x === s || x === m; }
else if (ty === 'inf') { s = R(2, n); txt = `obtenir un nombre strictement inférieur à $${s}$`; test = x => x < s; near = FR(s, n); }
else if (ty === 'sup_eg') { s = R(2, n); txt = `obtenir un nombre supérieur ou égal à $${s}$`; test = x => x >= s; near = FR(n - s, n); }
else if (ty === 'sup') { s = R(1, n - 1); txt = `obtenir un nombre strictement supérieur à $${s}$`; test = x => x > s; near = FR(n - s + 1, n); }
else { s = R(1, n - 1); txt = `obtenir un nombre inférieur ou égal à $${s}$`; test = x => x <= s; near = FR(s - 1, n); }
const L = []; for (let x = 1; x <= n; x++) if (test(x)) L.push(x);
const fav = L.length, good = FR(fav, n);
const dist = [fav < n ? FR(fav, n - fav) : null, near, FR(n - fav, n), fav > 1 ? FR(1, n) : FR(1, n - 1), FR(fav + 1, n), FR(fav - 1, n), FR(fav - 2, n), FR(1, n - 1)].filter(d => d && d !== good && this._h5_pval(d) > 0 && this._h5_pval(d) < 1);
return this._h5_mcq({
title: `Lancer d'un dé à ${n} faces`,
statement: `On lance un dé équilibré à $${n}$ faces numérotées de 1 à $${n}$.\n**Quelle est la probabilité d'${txt} ?**`,
hint1: 'Écris la liste des faces qui conviennent, puis compte-les ; le dénominateur est le nombre total de faces.',
hint2: EQ,
solution: `**Étape 1** : le dé est équilibré : on suppose que les $${n}$ faces ont la même chance d'apparaître.\n**Étape 2** : issues favorables : $${L.join(' ; ')}$, soit $${fav}$ issue${fav > 1 ? 's' : ''}${ty === 'sup_eg' || ty === 'inf_eg' ? ` (la valeur $${s}$ est comprise)` : ty === 'sup' || ty === 'inf' ? ` (la valeur $${s}$ est exclue)` : ''}.\n**Étape 3** : $P = ${F(fav, n)}${this.gcd(fav, n) > 1 ? ` = ${FT(fav, n)}` : ''}$.`,
_v: { k: '5D2.de', n, ty, s, m }
}, good, dist);
}
if (fam === 'cartes') {
const n = this.randChoice([32, 52]), FR = (a, b) => { const [p, q] = this.simplifyFraction(a, b); return `${p}/${q}`; };
const coul = this.randChoice([['cœur', 'rouge'], ['carreau', 'rouge'], ['pique', 'noire'], ['trèfle', 'noire']]);
const val = this.randChoice([['as', 'un as'], ['roi', 'un roi'], ['dame', 'une dame'], ['valet', 'un valet']]);
const E = [[`une carte ${coul[1]}`, n / 2, `il y a deux couleurs ${coul[1]}s sur quatre, soit $${n / 2}$ cartes ${coul[1]}s`],
[`un ${coul[0]}`, n / 4, `chacune des quatre couleurs compte $${n / 4}$ cartes`],
[val[1], 4, `il y a ${val[1]} dans chacune des quatre couleurs, soit $4$ cartes`],
['une figure (valet, dame ou roi)', 12, 'il y a $3$ figures dans chacune des quatre couleurs, soit $12$ figures'],
[`${val[1]} ${coul[1] === 'noire' && !val[1].startsWith('une') ? 'noir' : coul[1]}`, 2, `il y a deux couleurs ${coul[1]}s, donc deux cartes de ce type`],
[`${val[1].replace(/^une? /, val[1].startsWith('une') ? 'la ' : 'le ')} de ${coul[0]}`.replace('le as', 'l\'as'), 1, 'il n\'y a qu\'une seule carte de ce type']];
const [ev0, fav0, why] = this.randChoice(E), neg = Math.random() < 0.3;
const ev = neg ? `ne pas obtenir ${ev0}` : `obtenir ${ev0}`, fav = neg ? n - fav0 : fav0, good = FR(fav, n);
const dist = [FR(fav, n - fav), FR(1, n), FR(fav0, n), FR(fav, 32 + 52 - n), FR(1, 4), FR(1, 2), FR(1, 13)].filter(d => d !== good && this._h5_pval(d) < 1);
return this._h5_mcq({
title: `Tirage d'une carte dans un jeu de ${n} cartes`,
statement: `On tire une carte au hasard dans un jeu de $${n}$ cartes bien mélangé. Il y a quatre couleurs : cœur et carreau (rouges), pique et trèfle (noirs). Dans chaque couleur, on trouve ${n === 32 ? 'le 7, le 8, le 9, le 10' : 'les cartes de 2 à 10'}, le valet, la dame, le roi et l'as.\n**Quelle est la probabilité ${neg ? 'de ' : 'd\''}${ev} ?**`,
hint1: neg ? `Compte d'abord les cartes qui correspondent à « ${ev0} » : celles qui conviennent sont toutes les autres.` : 'Compte les cartes qui conviennent dans le jeu, puis divise par le nombre total de cartes.',
hint2: EQ,
solution: `**Étape 1** : le jeu est bien mélangé : on suppose que les $${n}$ cartes ont la même chance d'être tirées.\n**Étape 2** : pour « ${ev0} », ${why}${neg ? ` ; les cartes qui conviennent sont les autres : $${n} - ${fav0} = ${fav}$` : ''}.\n**Étape 3** : $P = ${F(fav, n)}${this.gcd(fav, n) > 1 ? ` = ${F(...this.simplifyFraction(fav, n))}` : ''}$.`,
_v: { k: '5D2.carte', n, ev }
}, good, dist);
}
if (fam === 'nb_issues') {
const v = this.randChoice([0, 1, 2, 2, 3, 3, 4]), a = R(5, 30), m = R(6, 25), b = a + m - 1, n = v ? R(4, 20) : this.randChoice([4, 6, 8, 10, 12, 20]), w = 'MATHEMATIQUES|CHOCOLAT|BIBLIOTHEQUE|ORDINATEUR|CARAVANE|TOBOGGAN|KANGOUROU|PASTEQUE|TROTTINETTE|ARAIGNEE|PAMPLEMOUSSE|MAMMOUTH|SAUTERELLE|CACAHUETE'.split('|')[R(0, 13)];
const [quoi, nb, ce] = this.randChoice([['un jour de la semaine', 7, 'les sept jours, de lundi à dimanche'], ['un mois de l\'année', 12, 'les douze mois, de janvier à décembre'], ['une lettre de l\'alphabet', 26, 'les $26$ lettres, de A à Z'], ['un jour du mois de novembre', 30, 'les $30$ jours du mois'], ['un jour du mois de mars', 31, 'les $31$ jours du mois'], ['une voyelle de l\'alphabet', 6, 'A, E, I, O, U et Y'], ['un chiffre', 10, 'les chiffres de $0$ à $9$']]);
const C = [[`On lance un dé équilibré à $${n}$ faces numérotées de 1 à $${n}$.`, n, `les entiers de 1 à $${n}$`], [`Une roue est partagée en $${n}$ secteurs identiques numérotés. On la fait tourner et on lit le numéro obtenu.`, n, `les $${n}$ secteurs`], [`On tire au hasard une lettre parmi les lettres (avec répétitions) du mot **${w}**, écrites chacune sur un carton.`, w.length, `les $${w.length}$ cartons`], [`Une boîte contient un ticket pour chaque nombre entier de $${a}$ à $${b}$. On tire un ticket au hasard.`, m, `les tickets de $${a}$ à $${b}$, le premier et le dernier compris. Leur nombre est $${b} - ${a} + 1 = ${m}$`], [`On choisit au hasard ${quoi}.`, nb, ce]][v];
return this._h5_q({
title: 'Compter les issues d\'une expérience',
statement: `${C[0]}\n**Combien y a-t-il d'issues possibles ?**`,
answer: String(C[1]),
hint1: v === 2 ? 'Chaque carton est une issue : compte toutes les lettres du mot, même celles qui se répètent.' : v === 3 ? 'Chaque ticket est une issue. Combien y en aurait-il s\'ils étaient numérotés à partir de $1$ ? Lesquels manquent ici ?' : 'Chaque résultat possible de l\'expérience est une issue : compte-les.',
hint2: "**Issue** : résultat possible d'une expérience aléatoire. Un **événement** est un ensemble d'issues.",
solution: `Les issues possibles sont ${C[2]}.\n**Conclusion** : il y a $${C[1]}$ issues.`,
_v: { k: '5D2.iss' }
});
}
if (fam === 'urne_simple' || fam === 'urne_couleurs') {
const r = R(1, 9), b = R(1, 9), v = R(1, 9), tot = r + b + v, not = fam === 'urne_couleurs';
return this._h5_q({
title: not ? 'Urne : probabilité de « ne pas obtenir »' : 'Probabilité dans une urne',
statement: `Un sac contient $${r}$ boule${r > 1 ? 's' : ''} rouge${r > 1 ? 's' : ''}, $${b}$ boule${b > 1 ? 's' : ''} bleue${b > 1 ? 's' : ''} et $${v}$ boule${v > 1 ? 's' : ''} verte${v > 1 ? 's' : ''}, indiscernables au toucher. On tire une boule au hasard.\n**Quelle est la probabilité d'obtenir ${not ? 'une boule qui n\'est pas rouge' : 'une boule bleue'} ?** (fraction, sous la forme $a/b$)`,
answer: this.fracAnswer(not ? b + v : b, tot),
hint1: not ? 'Compte toutes les boules qui ne sont pas rouges, puis le nombre total de boules.' : 'Compte les boules bleues (issues favorables) et le nombre total de boules (issues possibles).',
hint2: EQ,
solution: `**Étape 1** : les boules sont indiscernables au toucher : on suppose qu'elles ont toutes la même chance d'être tirées. Nombre total de boules : $${r} + ${b} + ${v} = ${tot}$.\n**Étape 2** : issues favorables : $${not ? `${b} + ${v} = ${b + v}` : b}$.\n**Étape 3** : $P = ${F(not ? b + v : b, tot)}${this.gcd(not ? b + v : b, tot) > 1 ? ` = ${FT(not ? b + v : b, tot)}` : ''}$.`,
_v: { k: '5D2.urne', r, b, v, not }
});
}
if (fam === 'mot_lettres') {
const w = this.randChoice(['MATHEMATIQUES', 'PROBABILITE', 'COLLEGE', 'GEOMETRIE', 'FRACTION', 'TRIANGLE', 'PARALLELE', 'CROCODILE', 'PARAPLUIE', 'AQUARIUM', 'ORDINATEUR', 'RECTANGLE', 'TROTTINETTE', 'BIBLIOTHEQUE', 'DINOSAURE', 'EQUATION', 'PAPILLON', 'GUITARE', 'CARAVANE', 'ASTRONAUTE', 'MEDITERRANEE', 'KANGOUROU', 'TELESCOPE', 'BANANE', 'ANNIVERSAIRE', 'TOBOGGAN', 'LIBELLULE', 'POMME', 'CHOCOLAT', 'ACCORDEON']);
const nbL = (l) => [...w].filter((c) => c === l).length, X = [...new Set(w)].filter((l) => nbL(l) > 1), g = X.length ? this.randChoice([0, 0, 1, 2, 2]) : R(0, 1), lettre = g === 2 ? this.randChoice(X) : '', dit = ['une voyelle', 'une consonne', `la lettre ${lettre}`][g];
const L = [...w].filter((c) => (g === 2 ? c === lettre : 'AEIOUY'.includes(c) === (g === 0))), k = L.length;
return this._h5_q({
title: 'Probabilité : lettres d\'un mot',
statement: `Chaque lettre du mot **${w}** est écrite sur un carton. On tire un carton au hasard.\n**Quelle est la probabilité d'obtenir ${dit} ?** (fraction, sous la forme $a/b$)`,
answer: this.fracAnswer(k, w.length),
hint1: `Compte le nombre total de cartons (toutes les lettres, même répétées), puis ${g === 2 ? `le nombre de cartons qui portent ${dit}` : `le nombre de ${dit.slice(4)}s`} (${g === 2 ? 'écris le mot et entoure-les' : 'les voyelles sont A, E, I, O, U, Y'}).`,
hint2: EQ,
solution: `**Étape 1** : le mot compte $${w.length}$ lettres, donc $${w.length}$ issues, que l'on suppose équiprobables.\n**Étape 2** : ${g === 2 ? `${dit} est écrite sur $${k}$ cartons` : `${dit.slice(4)}s : ${L.join(', ')}, soit $${k}$ ${k > 1 ? 'issues favorables' : 'issue favorable'}`}.\n**Étape 3** : $P = ${F(k, w.length)}${this.gcd(k, w.length) > 1 ? ` = ${FT(k, w.length)}` : ''}$.`,
_v: { k: '5D2.mot' }
});
}
if (fam === 'issues_favorables') {
const n = this.randChoice([12, 15, 20, 24]), k = this.randChoice([2, 3, 4, 5]), s = R(k, 7);
const fav = []; for (let i = 1; i <= n; i++) if (i % k === 0 && i > s) fav.push(i);
return this._h5_q({
title: 'Lister les issues favorables',
statement: `On tire au hasard un jeton dans une boîte contenant $${n}$ jetons numérotés de 1 à $${n}$.\nOn considère l'événement $A$ : « le numéro est un multiple de $${k}$ **et** il est strictement supérieur à $${s}$ ».\n**Combien d'issues réalisent l'événement $A$ ?**`,
answer: String(fav.length),
hint1: `Liste d'abord les multiples de $${k}$ jusqu'à $${n}$, puis garde seulement ceux qui sont strictement supérieurs à $${s}$.`,
hint2: "Une issue **réalise** un événement si elle vérifie toutes les conditions de cet événement (« et » : les deux conditions à la fois).",
solution: `Issues réalisant $A$ : ${fav.length ? fav.join(', ') : 'aucune'}.\n**Conclusion** : $${fav.length}$ issue${fav.length > 1 ? 's' : ''}.`,
_v: { k: '5D2.fav', n, kk: k, s }
});
}
if (fam === 'roue_restant') {
const n = this.randChoice([8, 10, 12, 16, 20, 24]), r = R(1, Math.floor(n / 2)), b = R(1, n - r - 1), v = n - r - b;
return this._h5_q({
title: 'Roue de loterie : compter les secteurs',
statement: `Une roue de loterie est partagée en $${n}$ secteurs identiques : $${r}$ secteur${r > 1 ? 's' : ''} rouge${r > 1 ? 's' : ''}, $${b}$ secteur${b > 1 ? 's' : ''} bleu${b > 1 ? 's' : ''} et les autres verts. On fait tourner la roue.\n**Quelle est la probabilité d'obtenir un secteur vert ?** (fraction, sous la forme $a/b$)`,
answer: this.fracAnswer(v, n),
hint1: 'Commence par trouver combien de secteurs sont verts, puis écris la fraction : secteurs qui conviennent sur nombre total de secteurs.',
hint2: `Pour obtenir le nombre de secteurs verts, retire du total de $${n}$ les secteurs rouges et les secteurs bleus.`,
solution: `**Étape 1** : les secteurs étant identiques, on suppose que chacun a la même chance d'être obtenu.\n**Étape 2** : secteurs verts : $${n} - ${r} - ${b} = ${v}$.\n**Étape 3** : $P = ${F(v, n)}${this.gcd(v, n) > 1 ? ` = ${FT(v, n)}` : ''}$.`,
_v: { k: '5D2.rest', n, r, b }
});
}
if (fam === 'tombola_perdants') {
const tot = this.randChoice([50, 100, 200, 300, 400, 500, 1000]), pct = this.randChoice([2, 4, 5, 10, 12, 15, 20, 25, 30].filter(p => tot * p % 100 === 0));
const G = tot * pct / 100, L = tot - G, pctForm = Math.random() < 0.4;
return this._h5_q({
title: 'Tombola : compter les billets perdants',
statement: `Une tombola comporte $${N(tot)}$ billets, dont $${N(G)}$ billet${G > 1 ? 's' : ''} gagnant${G > 1 ? 's' : ''} ; les autres sont perdants. On choisit un billet au hasard.\n**Quelle est${pctForm ? ', en pourcentage,' : ''} la probabilité que ce billet soit perdant ?** ${pctForm ? '*(Indiquer uniquement le nombre)*' : '(fraction, sous la forme $a/b$)'}`,
answer: pctForm ? String(100 - pct) : this.fracAnswer(L, tot),
hint1: 'Commence par compter les billets perdants : ce sont tous ceux qui ne sont pas gagnants.',
hint2: `Nombre de billets perdants : le total moins les billets gagnants. ${pctForm ? 'Écris ensuite la fraction obtenue avec le dénominateur $100$.' : 'Écris ensuite la fraction (perdants sur total).'}`,
solution: `**Étape 1** : on suppose que chaque billet a la même chance d'être choisi.\n**Étape 2** : billets perdants : $${N(tot)} - ${N(G)} = ${N(L)}$.\n**Étape 3** : ${pctForm ? `$P = ${F(N(L), N(tot))}${tot === 100 ? '' : ` = ${F(100 - pct, 100)}`}$, soit $${100 - pct}\\,\\%$.` : `$P = ${F(N(L), N(tot))}${this.gcd(L, tot) > 1 ? ` = ${FT(L, tot)}` : ''}$.`}`,
_v: { k: '5D2.tomb', tot, G, pctForm }
});
}
if (fam === 'pari_compare') {
const [p1, p2] = this.randChoice([['Lina', 'Hugo'], ['Inès', 'Malik'], ['Sarah', 'Tom'], ['Emma', 'Yanis']]);
const n = this.randChoice([12, 15, 16, 18, 20, 24]), k = this.randChoice([2, 3, 4, 5]);
const M = []; for (let i = k; i <= n; i += k) M.push(i);
const c1 = M.length; let s;
if (Math.random() < 0.3) s = n - c1; else do { s = R(2, n - 2); } while (n - s === c1);
const c2 = n - s, DEUX = 'Les deux ont autant de chances', res = c1 > c2 ? p1 : c2 > c1 ? p2 : DEUX;
return this._h5_mcq({
title: 'Comparer les chances de deux joueurs',
statement: `On tire au hasard une carte parmi $${n}$ cartes numérotées de 1 à $${n}$.\n${p1} gagne si le numéro est un multiple de $${k}$ ; ${p2} gagne si le numéro est strictement supérieur à $${s}$.\n**Qui a le plus de chances de gagner ?**`,
hint1: 'Pour chacun des deux joueurs, compte les numéros qui le font gagner.',
hint2: `Les deux probabilités ont le même dénominateur $${n}$ : il suffit de comparer les nombres d'issues favorables.`,
solution: `**Étape 1** : on suppose que les $${n}$ cartes ont la même chance d'être tirées.\n**Étape 2** : ${p1} gagne avec $${M.join(' ; ')}$, soit $${c1}$ issues : $P = ${F(c1, n)}$.\n**Étape 3** : ${p2} gagne avec les numéros de $${s + 1}$ à $${n}$, soit $${n} - ${s} = ${c2}$ issues : $P = ${F(c2, n)}$.\n**Conclusion** : ${c1 === c2 ? 'les deux ont autant de chances de gagner' : `${res} a le plus de chances de gagner, car $${Math.max(c1, c2)} > ${Math.min(c1, c2)}$`}.`,
_v: { k: '5D2.pari', n, kk: k, s, p1, p2 }
}, res, [p1, p2, DEUX].filter(x => x !== res), 3);
}
if (fam === 'intervalle_entiers') {
const a = R(3, 15), n = R(10, 24), b = a + n - 1, m = this.randChoice([2, 3, 4, 5].filter(d => n % d));
const L = []; for (let x = a; x <= b; x++) if (x % m === 0) L.push(x);
return this._h5_q({
title: 'Nombre choisi entre deux bornes',
statement: `Un logiciel choisit au hasard un nombre entier compris entre $${a}$ et $${b}$, ces deux nombres inclus. Chaque nombre a la même chance d'être choisi.\n**Quelle est la probabilité d'obtenir un multiple de $${m}$ ?** (fraction, sous la forme $a/b$)`,
answer: this.fracAnswer(L.length, n),
hint1: 'Compte d\'abord tous les nombres possibles (attention : les deux bornes sont incluses), puis liste les multiples.',
hint2: `De $${a}$ à $${b}$ inclus, le nombre d'entiers se calcule par $${b} - ${a} + 1$.`,
solution: `**Étape 1** : nombre d'issues : $${b} - ${a} + 1 = ${n}$ (les deux bornes comptent).\n**Étape 2** : multiples de $${m}$ : $${L.join(' ; ')}$, soit $${L.length}$ issue${L.length > 1 ? 's' : ''} favorable${L.length > 1 ? 's' : ''}.\n**Étape 3** : $P = ${F(L.length, n)}${this.gcd(L.length, n) > 1 ? ` = ${FT(L.length, n)}` : ''}$.`,
_v: { k: '5D2.inter', a, b, m }
});
}
if (fam === 'comparer_urnes') {
const egal = Math.random() < 0.2; let a, n, b, m; do { n = R(5, 15); m = R(5, 15); a = R(1, n - 1); b = R(1, m - 1); } while (n === m || egal !== (a * m === b * n));
const res = a * m > b * n ? 'Le sac A' : a * m < b * n ? 'Le sac B' : 'Les deux sacs donnent la même probabilité';
return this._h5_mcq({
title: 'Comparer deux probabilités',
statement: `Le sac A contient $${n}$ boules dont $${a}$ rouge${a > 1 ? 's' : ''} ; le sac B contient $${m}$ boules dont $${b}$ rouge${b > 1 ? 's' : ''}. Dans chaque sac, les boules sont indiscernables au toucher. On tire au hasard une boule dans l'un des sacs et on veut obtenir une boule rouge.\n**Dans quel sac a-t-on le plus de chances de réussir ?**`,
hint1: 'Ce n\'est pas le nombre de boules rouges qui compte, mais la proportion de boules rouges dans chaque sac : calcule les deux probabilités.',
hint2: EQ + ' Pour comparer deux fractions, on peut les écrire avec le même dénominateur ou calculer leurs écritures décimales.',
solution: `On suppose que, dans chaque sac, toutes les boules ont la même chance d'être tirées.\n**Étape 1** : $P_A = ${F(a, n)} ${Number.isInteger(a * 1000 / n) ? '=' : '\\approx'} ${N(Math.round(a / n * 1000) / 1000)}$ et $P_B = ${F(b, m)} ${Number.isInteger(b * 1000 / m) ? '=' : '\\approx'} ${N(Math.round(b / m * 1000) / 1000)}$.\n**Étape 2** : avec le même dénominateur : $${F(a * m, n * m)}$ et $${F(b * n, n * m)}$.\n**Conclusion** : ${a * m === b * n ? 'les deux sacs donnent la même probabilité' : `on a le plus de chances de réussir avec le sac ${res.slice(-1)}`}.`,
_v: { k: '5D2.cmp', a, n, b, m }
}, res, ['Le sac A', 'Le sac B', 'Les deux sacs donnent la même probabilité'].filter(x => x !== res), 3);
}
if (fam === 'urne_ajout') {
const r = R(2, 8), b = r + R(2, 10), half = Math.random() < 0.6;
const add = half ? b - r : (2 * b - r);
return this._h5_q({
title: 'Défi : combien de boules ajouter ?',
statement: `Un sac contient $${r}$ boules rouges et $${b}$ boules bleues, indiscernables au toucher. Avant de tirer une boule au hasard, on ajoute dans le sac uniquement des boules rouges, du même modèle.\n**Combien faut-il en ajouter pour que la probabilité de tirer une boule rouge soit égale à $${half ? F(1, 2) : F(2, 3)}$ ?**`,
answer: String(add),
hint1: half ? 'Pour avoir une chance sur deux, il faut autant de boules rouges que de boules bleues.' : 'Pour avoir une probabilité de deux tiers, il faut deux fois plus de boules rouges que de boules bleues.',
hint2: EQ,
solution: half ? `On suppose que toutes les boules ont la même chance d'être tirées : la probabilité est la proportion de boules rouges.\n**Étape 1** : il faut autant de rouges que de bleues, soit $${b}$ rouges.\n**Étape 2** : $${b} - ${r} = ${add}$ boules à ajouter.\n**Vérification** : $P = ${F(b, 2 * b)} = ${F(1, 2)}$.` : `On suppose que toutes les boules ont la même chance d'être tirées : la probabilité est la proportion de boules rouges.\n**Étape 1** : il faut deux fois plus de rouges que de bleues : $2 \\times ${b} = ${2 * b}$ rouges.\n**Étape 2** : $${2 * b} - ${r} = ${add}$ boules à ajouter.\n**Vérification** : $P = ${F(2 * b, 3 * b)} = ${F(2, 3)}$.`,
_v: { k: '5D2.add', r, b, half }
});
}
if (fam === 'proba_inverse') {
const d = this.randChoice([3, 4, 5, 6, 8]), a = R(1, d - 1), k = R(2, 6), fav = a * k;
const [na, nd] = this.simplifyFraction(a, d);
return this._h5_q({
title: 'Défi : retrouver le nombre total',
statement: `Un sac contient des jetons jaunes et des jetons noirs, indiscernables au toucher ; on tire un jeton au hasard. Il y a $${fav}$ jetons jaunes, et la probabilité de tirer un jeton jaune est $${F(na, nd)}$.\n**Combien y a-t-il de jetons au total dans le sac ?**`,
answer: String(fav * nd / na),
hint1: `La probabilité indique la proportion de jetons jaunes : $${na}$ ${na > 1 ? 'jetons jaunes' : 'jeton jaune'} pour $${nd}$ jetons. Combien de « paquets » de cette taille y a-t-il ?`,
hint2: EQ + ' Donc nombre total $=$ nombre de jetons jaunes $\\div$ probabilité.',
solution: `On suppose que tous les jetons ont la même chance d'être tirés.\n**Étape 1** : $${F(fav, 'N')} = ${F(na, nd)}$, où $N$ est le nombre total de jetons.\n**Étape 2** : $N = ${fav} \\times ${nd} \\div ${na} = ${fav * nd / na}$.\n**Conclusion** : il y a $${fav * nd / na}$ jetons.`,
_v: { k: '5D2.inv', fav, na, nd }
});
}
if (fam === 'de_deux_conditions') return Object.assign(this._h5_old5D2(4), { title: 'Lancer un dé : deux conditions' });
if (fam === 'de_defi' || fam === 'dode_defi') {
const douze = fam === 'dode_defi', n = douze ? 12 : this.randChoice([8, 10, 12]), X = Array.from({ length: n }, (_, i) => i + 1), liste = L => L.map(x => `$${x}$`).join(', ');
let texte, question, test, naifs = [], ici, calcul, forme = '\n*(Donner le résultat sous forme d\'une fraction)*', reponse = null;
if (!douze) {
const v = this.randChoice(n === 8 ? [1, 1, 1, 2, 3, 3, 4, 4, 4] : [1, 2, 3, 4]), ev = this.randChoice(['pair', 'impair', 'sup', 'sup']), a = v === 1 && ev !== 'sup' ? this.randChoice([3, 5]) : R(v === 1 ? 2 : 3, 5);
if (v === 1) {
const Y = X.map(x => (x % a ? x : 2 * x)), k = R(n / 2 - 1, n - 2), dit = y => (ev === 'sup' ? y > k : y % 2 === (ev === 'pair' ? 0 : 1));
texte = `On lance un dé équilibré à $${n}$ faces numérotées de $1$ à $${n}$. Avant le lancer, on a remplacé chaque multiple de $${a}$ par son double.`;
question = `Quelle est la probabilité d'obtenir un nombre ${ev === 'sup' ? `strictement supérieur à $${k}$` : ev} ?`;
test = x => dit(Y[x - 1]); naifs = [dit];
ici = 'Écris la liste des nombres qui figurent vraiment sur les faces, après le remplacement. Un même nombre peut y figurer deux fois.';
calcul = `**Étape 1** : après le remplacement, les faces portent les nombres ${liste(Y)}.\n**Étape 2** : les faces qui conviennent portent ${liste(Y.filter((y, i) => test(i + 1)))}.`;
} else if (v === 2) {
const c = x => (x % a === 0 ? 'rouge' : x % 2 ? 'bleue' : 'blanche'), voulue = this.randChoice(['bleue', 'blanche']);
texte = `On lance un dé équilibré à $${n}$ faces blanches, numérotées de $1$ à $${n}$. Avant le lancer, on a peint en rouge les faces qui portent un multiple de $${a}$. Ensuite, parmi les faces encore blanches, on a peint en bleu celles qui portent un nombre impair.`;
question = `Quelle est la probabilité d'obtenir une face ${voulue} ?`; test = x => c(x) === voulue; naifs = [x => x % 2 === (voulue === 'bleue' ? 1 : 0), x => c(x) === 'rouge'];
ici = 'Suis les deux étapes dans l\'ordre : écris tous les numéros, puis note la couleur de chaque face.';
calcul = `**Étape 1** : ${X.filter(x => c(x) === 'rouge').length > 1 ? 'les faces rouges sont' : 'la seule face rouge est'} ${liste(X.filter(x => c(x) === 'rouge'))} ; les faces bleues sont ${liste(X.filter(x => c(x) === 'bleue'))} ; les autres restent blanches.\n**Étape 2** : les faces ${voulue}s sont ${liste(X.filter(test))}.`;
} else if (v === 4) {
const [k, m] = this.randChoice([[2, 3], [3, 4], [4, 5], [4, 7], [5, 6], [5, 7], [6, 8], [2, 7]].slice(n === 8 ? 1 : 0)), ni = Math.random() < 0.5;
texte = `On lance un dé équilibré à $${n}$ faces numérotées de $1$ à $${n}$.`;
question = ni ? `Quelle est la probabilité d'obtenir un nombre qui n'est ni un multiple de $${k}$ ni un multiple de $${m}$ ?` : `Quelle est la probabilité d'obtenir un multiple de $${k}$ ou un multiple de $${m}$, mais un seul des deux à la fois ?`;
test = x => (ni ? x % k !== 0 && x % m !== 0 : (x % k === 0) !== (x % m === 0)); naifs = [k, m].map(d => x => (x % d === 0) !== ni);
ici = ni ? 'Écris les numéros de toutes les faces, puis barre ceux qui sont dans l\'une des deux tables.' : 'Écris les deux listes de multiples. Que faut-il faire d\'un numéro présent dans les deux listes ?';
calcul = `**Étape 1** : ${[k, m].map(d => `multiples de $${d}$ : ${liste(X.filter(x => x % d === 0))}`).join(' ; ')}.\n**Étape 2** : ${X.filter(test).length > 1 ? 'les faces qui conviennent sont' : 'la seule face qui convient est'} ${liste(X.filter(test))}.`;
} else {
const inf = Math.random() < 0.5, h = inf ? R(3, n) : this.randChoice(X.slice(0, n - 2).filter(x => x !== n / 2)), f = inf ? h - 1 : n - h, mot = inf ? 'inférieur' : 'supérieur', [p, d] = this.simplifyFraction(f, n);
texte = `On lance un dé équilibré à $${n}$ faces numérotées de $1$ à $${n}$. Un numéro caché est écrit sur une carte. La probabilité d'obtenir un nombre strictement ${mot} au numéro caché est $${F(p, d)}$.`;
question = 'Quel est le numéro caché ?'; forme = ''; reponse = String(h);
ici = `Écris d'abord cette probabilité avec le dénominateur $${n}$ : combien de faces conviennent ?`;
calcul = `**Étape 1** : ${d === n ? `la probabilité est $${F(f, n)}$` : `$${F(p, d)} = ${F(f, n)}$`}, donc $${f}$ faces conviennent.\n**Étape 2** : les $${f}$ ${inf ? 'plus petits' : 'plus grands'} numéros sont ${liste(inf ? X.slice(0, f) : X.slice(n - f))}.\n**Conclusion** : le numéro caché est $${h}$. ${inf ? 'Il est juste au-dessus' : 'Il est juste en dessous'}, et il ne compte pas, car « strictement ${mot} » l'exclut.`;
}
} else {
const v = this.randChoice([1, 2, 3, 5, 5]);
texte = 'On lance un dé équilibré à $12$ faces numérotées de $1$ à $12$.';
if (v < 5) {
let k, m, y;
if (v < 3) { [k, m] = this.randChoice([[2, 6], [4, 6], [3, 6], [2, 4], [6, 9], [2, 10], [4, 10], [6, 10], [6, 4], [10, 15], [2, 8], [6, 8], [3, 12], [4, 12], [9, 12], [8, 12]]); y = x => x * k; }
else { [m, k] = this.randChoice([[5, 3], [5, 4], [5, 8], [5, 9], [5, 3], [5, 8], [7, 2], [7, 4], [7, 5], [7, 9], [8, 4], [8, 5], [8, 7], [9, 6], [9, 8], [10, 8], [10, 9]]); y = x => x + k; }
texte += v < 3 ? ` On multiplie le nombre obtenu par $${k}$.` : ` On ajoute $${k}$ au nombre obtenu.`;
question = `Quelle est la probabilité que le résultat soit un multiple de $${m}$ ?`; test = x => y(x) % m === 0; naifs = [x => x % m === 0];
ici = `Ce n'est pas le nombre obtenu qui doit être un multiple de $${m}$, mais le résultat du calcul. Fais ce calcul pour chaque face.`;
calcul = `**Étape 1** : pour les faces de $1$ à $12$, le calcul donne ${liste(X.map(y))}.\n**Étape 2** : le résultat est un multiple de $${m}$ pour ${X.filter(test).length > 1 ? 'les faces' : 'la face'} ${liste(X.filter(test))}.`;
} else {
const [a, b] = this.randChoice([[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [4, 6], [2, 7], [3, 7], [3, 8], [5, 6], [2, 9], [4, 9]]), ni = Math.random() < 0.5;
question = ni ? `Quelle est la probabilité d'obtenir un nombre qui n'est ni un multiple de $${a}$ ni un multiple de $${b}$ ?` : `Quelle est la probabilité d'obtenir un multiple de $${a}$ ou un multiple de $${b}$, mais un seul des deux à la fois ?`;
test = x => (ni ? x % a !== 0 && x % b !== 0 : (x % a === 0) !== (x % b === 0)); naifs = [a, b].map(d => x => (x % d === 0) !== ni);
ici = ni ? 'Écris les numéros de toutes les faces, puis barre ceux qui sont dans l\'une des deux tables.' : 'Écris les deux listes de multiples. Que faut-il faire d\'un numéro présent dans les deux listes ?';
calcul = `**Étape 1** : les multiples de $${a}$ sont ${liste(X.filter(x => x % a === 0))} ; les multiples de $${b}$ sont ${liste(X.filter(x => x % b === 0))}.\n**Étape 2** : les faces qui conviennent sont ${liste(X.filter(test))}.`;
}
}
const f = reponse ? 0 : X.filter(test).length;
if (!reponse && (f === 0 || f === n || naifs.some(g => X.filter(g).length === f))) return this._h5_gen5D2(t, fam);
return this._h5_q({
title: douze ? 'Défi : Multiple sur un dodécaèdre (5ème)' : `Défi : Dé à ${n} faces (5ème)`,
statement: `${texte}\n**${question}**${forme}`,
answer: reponse || this.fracAnswer(f, n),
hint1: ici,
hint2: reponse ? 'Range les numéros dans l\'ordre et entoure ceux qui conviennent. Où s\'arrête la partie entourée ?' : 'Compte les faces qui conviennent, une par une, puis compare ce nombre au nombre total de faces du dé.',
solution: `On suppose que toutes les faces ont la même chance d'apparaître.\n${calcul}${reponse ? '' : `\n**Conclusion** : $${f}$ ${f > 1 ? 'faces conviennent' : 'face convient'} sur $${n}$, donc $P = ${F(f, n)}${this.gcd(f, n) > 1 ? ` = ${FT(f, n)}` : ''}$.`}`,
_v: { k: '5D2.defi' }
});
}
const ou = Math.random() < 0.5, [une, objs, e] = this.randChoice([['une carte', 'cartes', 'e'], ['un jeton', 'jetons', ''], ['un ticket', 'tickets', ''], ['une boule', 'boules', 'e']]);
const n = this.randChoice([20, 24, 25, 28, 30, 32, 36, 40, 42, 45, 48, 50]), [k1, k2] = this.randChoice([[2, 3], [2, 5], [3, 4], [3, 5], [2, 7], [4, 5], [4, 6], [5, 6], [6, 9], [6, 8], [3, 7], [4, 10], [4, 7], [6, 10]]);
const fav = []; for (let i = 1; i <= n; i++) if (ou ? (i % k1 === 0 || i % k2 === 0) : (i % k1 === 0 && i % k2 === 0)) fav.push(i);
if (!fav.length || fav.length > 24) return this._h5_gen5D2(t, fam);
return this._h5_q({
title: ou ? 'Défi : événement « ou »' : 'Défi : événement « et »',
statement: `On tire au hasard ${une} parmi $${n}$ ${objs} numéroté${e}s de 1 à $${n}$.\n**Quelle est la probabilité que le numéro soit un multiple de $${k1}$ ${ou ? '**ou**' : '**et**'} un multiple de $${k2}$ ?** (fraction, sous la forme $a/b$)`,
answer: this.fracAnswer(fav.length, n),
hint1: ou ? `Liste les multiples de $${k1}$, puis ajoute les multiples de $${k2}$ qui ne sont pas déjà dans la liste.` : `Liste les multiples de $${k1}$ et garde ceux qui sont aussi multiples de $${k2}$.`,
hint2: ou
? `Ici, il y a $${Math.floor(n / k1)}$ multiples de $${k1}$ entre $1$ et $${n}$ ; ajoute les multiples de $${k2}$ qui ne sont pas multiples de $${k1}$ (« ou » : on ne compte pas deux fois un même numéro), puis divise par $${n}$.`
: `Ici, les multiples de $${k1}$ sont $${k1}$, $${2 * k1}$, $${3 * k1}$, … ; garde seulement ceux qui sont aussi multiples de $${k2}$ (« et » : les deux conditions à la fois), puis divise leur nombre par $${n}$.`,
solution: `On suppose que les $${n}$ ${objs} ont la même chance d'être tiré${e}s.\n**Étape 1** : issues favorables : ${fav.join(', ')} ($${fav.length}$ issue${fav.length > 1 ? 's' : ''}).\n**Étape 2** : $P = ${F(fav.length, n)}${this.gcd(fav.length, n) > 1 ? ` = ${FT(fav.length, n)}` : ''}$.\n\n**Rappel de cours :** ${EQ}`,
_v: { k: '5D2.two', n, k1, k2, ou }
});
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const qa = (n, d) => G.fracAnswer(n, d);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_5D2() {
const r = rnd(2, 6), b = rnd(3, 9, [r]), t = r + b, k = rnd(1, 3), favorables = { t: `Il y a $${r}$ boules rouges, donc $${r}$ issues favorables.`, c: `${r} = ${r}` };
const [lignes, pourquoi] = [
[[{ t: 'Il y a $2$ couleurs, donc $2$ issues qui ont la même chance.', c: `2 = ${t}` }, { t: 'Une seule de ces issues convient : rouge.', c: '1 = 1' }, { t: `La probabilité d'obtenir une rouge est $${fr(1, 2)}$.`, c: `1/2 = ${r}/${t}` }],
`Ce sont les boules qui ont la même chance, pas les couleurs. Il y a $${r} + ${b} = ${t}$ boules, donc $${t}$ issues.`],
[[favorables, { t: `Il y a $${b}$ autres boules, donc $${b}$ issues possibles.`, c: `${b} = ${t}` }, { t: `La probabilité d'obtenir une rouge est $${fr(r, b)}$.`, c: `${r}/${b} = ${r}/${t}` }],
`Les boules rouges font aussi partie des issues possibles : $${r} + ${b} = ${t}$.`],
[[favorables, { t: `Il y a $${r} + ${b} = ${t}$ boules, donc $${t}$ issues possibles.`, c: `${r}+${b} = ${t}` }, { t: `La probabilité d'obtenir une rouge est $${fr(t, r)}$.`, c: `${t}/${r} = ${r}/${t}` }],
'La fraction est à l\'envers : ce nombre est plus grand que $1$. On divise le nombre d\'issues favorables par le nombre total d\'issues.']
][k - 1];
return {
type: 'relations', sujet: 'issues possibles', intro: `Une urne contient $${r}$ boules rouges et $${b}$ boules vertes. On en tire une au hasard. ${nom()} cherche la probabilité d'obtenir une rouge.`, fausse: k, lignes, pourquoi,
correction: `Il y a $${r}$ issues favorables sur $${t}$ issues possibles : la probabilité est $${fr(r, t)}${qa(r, t) === `${r}/${t}` ? '' : ` = ${fr(...qa(r, t).split('/'))}`}$.`,
demande: 'Quelle est la probabilité d\'obtenir une rouge ?\n\n*Écrire une fraction irréductible, par exemple 3/4.*', reponse: qa(r, t), cible: `${r}/${t}`,
indice: 'Imagine que tu tires une boule : lesquelles peux-tu obtenir ?', indice2: 'Compte les boules qui conviennent, puis toutes les boules.'
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const R = (v) => Math.round(v * 100) / 100;
const ff = (n, d) => G.formatFraction(n, d);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const qa = (n, d) => G.fracAnswer(n, d);
const INK = 'var(--text-main, #0f172a)';
const BLUE = 'var(--primary, #2563eb)';
const RED = 'var(--fig-rouge, #dc2626)';
const FRACTION = '\n\n*Écrire une fraction irréductible, par exemple 3/4.*';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const sector = (cx, cy, r, a, b, fill, f) => {
const P = (t) => `${R(cx + r * Math.sin(t * Math.PI / 180))} ${R(cy - r * Math.cos(t * Math.PI / 180))}`;
return `<path d="M ${cx} ${cy} L ${P(a)} A ${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${P(b)} Z" fill="${fill}" fill-opacity="${f}" stroke="${INK}" stroke-width="1.6"/>`;
};
const polar = (cx, cy, r, t) => [cx + r * Math.sin(t * Math.PI / 180), cy - r * Math.cos(t * Math.PI / 180)];
const exo = (o) => Object.assign({ type: 'exact' }, o);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
schema_5D2(tier) {
if (tier > 2) return null;
const n = pick([6, 8, 10, 12]), k = rnd(2, n - 2), set = G.shuffle(Array.from({ length: n }, (_, i) => i)).slice(0, k);
let body = '';
for (let i = 0; i < n; i++) {
const g = set.includes(i), [x, y] = polar(110, 100, 60, 360 * (i + 0.5) / n);
body += sector(110, 100, 85, 360 * i / n, 360 * (i + 1) / n, g ? BLUE : 'none', g ? 0.4 : 0) + T(x, y + 5, g ? 'G' : 'P', { s: 14 });
}
const non = tier === 2, f = non ? n - k : k;
return exo({
title: non ? 'Roue équilibrée : probabilité de perdre' : 'Roue équilibrée : probabilité de gagner', skill: 'Calculer une probabilité en comptant des secteurs',
statement: `${svg(220, 205, `Roue partagée en ${n} secteurs égaux : ${Array.from({ length: n }, (_, i) => (set.includes(i) ? 'G' : 'P')).join(' ')}.`, body + `<polygon points="110,8 103,-4 117,-4" fill="${RED}"/>`)}On fait tourner cette roue : tous les secteurs sont égaux. $G$ signifie « gagné » et $P$ « perdu ». Quelle est la probabilité de ${non ? 'perdre' : 'gagner'} ?${FRACTION}`, answer: qa(f, n),
hint1: 'Compte les secteurs qui conviennent, puis tous les secteurs.', hint2: 'Les secteurs ont tous la même probabilité : le nombre total va au dénominateur.',
solution: `Il y a $${n}$ secteurs égaux, dont $${f}$ secteurs $${non ? 'P' : 'G'}$. La probabilité est $${fr(f, n)}$${G.gcd(f, n) > 1 ? ` $= ${ff(f, n)}$` : ''}.`
});
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const txt = (x) => G.formatDecimal(x, { text: true });
const exo = (o) => Object.assign({ type: 'exact' }, o);
const somme = (n) => String(n).split('').reduce((s, c) => s + +c, 0);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_5D2(tier) {
const N = pick([20, 25, 40, 50, 100, 200]), gros = tier > 1 ? pick([200, 400, 500, 1000]) : N;
if (tier === 1) {
const n = rnd(Math.round(N * 0.2), Math.round(N * 0.7)), o = pick([['une punaise', 'elle est tombée'], ['un bouchon', 'il est tombé'], ['un gobelet en carton', 'il est tombé']]);
return exo({
title: 'Fréquence dans une expérience répétée', skill: 'Calculer une fréquence observée',
statement: `On lance $${N}$ fois ${o[0]}. Sur ces lancers, ${o[1]} $${n}$ fois sur le côté. Quelle est la **fréquence** de cette issue ?\n\n*Écrire un nombre décimal.*`,
answer: txt(n / N), hint1: 'La fréquence compare l\'effectif d\'une issue au nombre total de lancers.', hint2: `Calcule $${n} \\div ${N}$.`,
solution: `Fréquence $= \\dfrac{\\text{effectif}}{\\text{effectif total}} = \\dfrac{${n}}{${N}} = ${dec(n / N)}$.\n\nCette fréquence peut changer si l'on recommence $${N}$ lancers : le hasard n'est pas prévisible.`
});
}
if (tier === 2) {
const c = [['rouge', rnd(5, 12)], ['bleu', rnd(5, 12)], ['vert', 0]], t = pick([40, 50]); c[2][1] = t - c[0][1] - c[1][1];
const i = rnd(0, 2);
return exo({
title: 'Compléter un tableau d\'effectifs', skill: 'Organiser les résultats d\'une expérience',
statement: `On fait tourner une roue $${t}$ fois et on note la couleur obtenue. Un effectif a été effacé.\n\n| Couleur | ${c.map((x) => x[0]).join(' | ')} |\n|---|---|---|---|\n| Effectif | ${c.map((x, j) => (j === i ? '?' : `$${x[1]}$`)).join(' | ')} |\n\nQuelle est la fréquence de la couleur « ${c[i][0]} » ?\n\n*Écrire un nombre décimal.*`, answer: txt(c[i][1] / t),
hint1: 'Retrouve d\'abord l\'effectif effacé.', hint2: `La somme des trois effectifs est $${t}$.`,
solution: `Effectif effacé : $${t} - ${c.filter((x, j) => j !== i).map((x) => x[1]).join(' - ')} = ${c[i][1]}$.\n\nFréquence : $\\dfrac{${c[i][1]}}{${t}} = ${dec(c[i][1] / t)}$.`
});
}
if (tier === 3) {
const de = [4, 6, 8, 10, 12, 20], [s, n] = pick([[4, 1], [5, 1], [5, 2], [10, 3], [8, 3], [4, 3], [10, 1], [5, 3], [8, 5], [10, 7], [20, 3], [6, 1], [12, 5], [12, 7], [6, 5], [20, 7]].flatMap((x) => [200, 240, 300, 400, 480, 500, 600, 1000].filter((y) => (y * x[1]) % x[0] === 0).map((y) => [x, y]))), prevu = n * s[1] / s[0], x = s[1] > 1, mil = (v) => String(v).replace(/\B(?=(\d{3})+$)/g, '\\,');
const [texte, quoi, gain] = pick([
[`Une roue équilibrée a $${s[0]}$ secteurs identiques, dont $${s[1]}$ ${x ? 'gagnants' : 'gagnant'}. On la fait tourner $${mil(n)}$ fois.`, 'gagner', 'gains'],
[`Un sac contient $${s[0]}$ billes de même taille, dont $${s[1]}$ ${x ? 'rouges' : 'rouge'}. On tire une bille au hasard, on note sa couleur et on la remet dans le sac. On fait ainsi $${mil(n)}$ tirages.`, 'tirer une bille rouge', 'tirages d\'une bille rouge'],
...(de.includes(s[0]) ? [[`Un dé équilibré a $${s[0]}$ faces, dont $${s[1]}$ ${x ? 'peintes' : 'peinte'} en vert. On le lance $${mil(n)}$ fois.`, 'obtenir une face verte', 'faces vertes']] : [])
]);
return exo({
title: 'Prévoir un effectif à partir d\'une probabilité', skill: 'Relier fréquence et probabilité',
statement: `${texte} Environ combien de fois peut-on s'attendre à ${quoi} ?`, answer: String(prevu),
hint1: 'Sur un grand nombre d\'essais, la fréquence est proche de la probabilité.', hint2: `La probabilité ${/^o/.test(quoi) ? 'd\'' : 'de '}${quoi} est $\\dfrac{${s[1]}}{${s[0]}}$.`,
solution: `La probabilité ${/^o/.test(quoi) ? 'd\'' : 'de '}${quoi} est $\\dfrac{${s[1]}}{${s[0]}}$. Sur $${mil(n)}$ essais, on s'attend à environ $\\dfrac{${s[1]}}{${s[0]}} \\times ${mil(n)} = ${prevu}$ ${gain}.\n\nLe nombre réel sera proche de $${prevu}$, rarement égal.`
});
}
const n = gros;
const total = pick([10, 12, 20]), g = rnd(2, total - 3), freq = (n / total) * g, ecart = pick([-2, -1, 1, 2]) * (n / 100);
const obs = Math.round(freq + ecart);
return exo({
title: 'Défi : estimer le contenu d\'une urne', skill: 'Relier fréquence et probabilité',
statement: `Une urne contient $${total}$ boules, rouges ou noires. On tire une boule au hasard, on note sa couleur et on la remet. Après $${n}$ tirages, on a obtenu $${obs}$ fois une rouge. Quel est le nombre de boules rouges le plus vraisemblable ?`, answer: String(Math.round(obs * total / n)),
hint1: 'Compare la fréquence observée à la proportion de boules rouges.', hint2: `Calcule $\\dfrac{${obs}}{${n}} \\times ${total}$, puis prends l'entier le plus proche.`,
solution: `La fréquence observée est $\\dfrac{${obs}}{${n}}$. Sur un grand nombre de tirages, elle est proche de la proportion de rouges dans l'urne.\n\n$${obs} \\times ${total} \\div ${n} \\approx ${dec(Math.round(obs * total / n * 100) / 100)}$ : l'entier le plus proche est $${Math.round(obs * total / n)}$.\n\nC'est une estimation, pas une certitude.`
});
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
const prenoms = G.atelier.prenoms;
const nb = G.atelier.nb;
const frac = G.atelier.frac;
const fr = G.atelier.fr;
const liste = G.atelier.liste;
const pl = G.atelier.pl;
const rep = G.atelier.rep;
const IRR = G.atelier.IRR;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const ordre = G.atelier.ordre;
const multi = G.atelier.multi;
const tableau = G.atelier.tableau;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const rect = G.atelierFigures.rect;
const point = G.atelierFigures.point;
const polygone = G.atelierFigures.polygone;
const suite = (n) => [...Array(n).keys()];
const quo = (n, d) => (G.gcd(n, d) > 1 ? `${frac(n, d)} = ${fr(n, d)}` : frac(n, d));
const AUTRES = 'C\'est la probabilité de tout ce qui **ne convient pas**. Relis bien l\'événement demandé.';
const RESTE = 'Tu as divisé par le nombre d\'issues qui ne conviennent pas. En bas de la fraction, on compte **toutes** les issues.';
const NOMBRE = 'C\'est un nombre d\'issues favorables. Pour une probabilité, il faut encore le comparer au total des issues.';
const COULEURS = 'As-tu compté les couleurs ? Elles ne sont pas toutes aussi nombreuses : compte plutôt les objets.';
const MOITIE = 'Est-ce une chance sur deux parce qu\'il y a deux résultats possibles ? Compte plutôt les issues favorables et le total.';
const uniques = (F, bonne) => { const vus = [String(bonne)]; return F.map(({ a, m }) => ({ m, a: [].concat(a).map(String).filter((x) => !vus.includes(x) && vus.push(x)) })).filter((l) => l.a.length); };
const COPIE = 'Ce nombre vient du travail à corriger. Trouve la première ligne fausse, puis refais les calculs à partir d\'elle.';
const evenements = (n) => [
['un nombre pair', (x) => x % 2 === 0], ['un nombre impair', (x) => x % 2 === 1],
...[3, 4, 5].map((m) => [`un multiple de $${m}$`, (x) => x % m === 0]),
[`un diviseur de $${n}$`, (x) => n % x === 0],
...suite(n - 4).map((i) => i + 2).flatMap((s) => [
[`un nombre strictement supérieur à $${s}$`, (x) => x > s], [`un nombre supérieur ou égal à $${s}$`, (x) => x >= s],
[`un nombre strictement inférieur à $${s + 1}$`, (x) => x < s + 1], [`un nombre inférieur ou égal à $${s}$`, (x) => x <= s],
[`un nombre pair **et** strictement supérieur à $${s}$`, (x) => x % 2 === 0 && x > s], [`un nombre impair **et** strictement inférieur à $${s + 2}$`, (x) => x % 2 === 1 && x < s + 2]])
].map(([t, f]) => ({ t, n: suite(n).map((i) => i + 1).filter(f) })).filter((e) => e.n.length > 1 && e.n.length < n);
const num = (l) => liste(l.map((x) => `$${x}$`));
const net = (t) => t.split('**').join('');
const choix = (e) => `Obtenir ${net(e.t)}`;
const TEINTE = { rouge: C.rouge, bleu: C.bleu, vert: C.vert, orange: C.orange };
const bord = (r, a) => [r * Math.sin(a * Math.PI / 180), -r * Math.cos(a * Math.PI / 180)];
const roue = (n, parts) => {
let t = 0;
const S = parts.map(([c, k]) => { const de = t, a = 360 * k / n, M = bord(k === 1 ? 62 : 54, de + a / 2); t += a; return polygone([[0, 0], ...suite(6 * k + 1).map((i) => bord(86, de + a * i / (6 * k)))], { fond: TEINTE[c], f: 0.3, w: 1.6 }) + T(M[0], M[1] + 5, c); }).join('');
return fig(`Roue dont le bord est partagé en ${n} parts égales par de petits traits. Dans le sens des aiguilles d'une montre : ${parts.map(([c, k]) => `${c}, ${k} ${pl(k, 'part')}`).join(' ; ')}.`,
S + suite(n).map((i) => { const A = bord(78, 360 * i / n), B = bord(94, 360 * i / n); return L(A[0], A[1], B[0], B[1], { w: 2 }); }).join('') + polygone([[0, -96], [-7, -112], [7, -112]], { fond: C.encre, f: 1, w: 1 }));
};
const EGALES = [
() => { const n = pick([6, 8, 10, 12]); return [`On lance un dé équilibré à $${n}$ faces. Issues : les nombres de $1$ à $${n}$.`, 'Le dé est équilibré, et chaque nombre est écrit sur une seule face.']; },
() => [`On tire un carton parmi les lettres du mot ${pick(['MARDI', 'JUIN', 'TABLE', 'CRAYON', 'NUAGE'])}. Issues : les lettres.`, 'Dans ce mot, chaque lettre est écrite sur un seul carton.'],
() => [`On fait tourner une roue à $${rnd(4, 8)}$ secteurs égaux, chacun d'une couleur différente. Issues : les couleurs.`, 'Chaque couleur occupe un seul secteur, et les secteurs sont égaux.'],
() => { const k = rnd(3, 9); return [`On tire une bille dans un sac de $${k}$ billes rouges et $${k}$ billes bleues. Issues : rouge, bleu.`, 'Il y a autant de billes de chaque couleur.']; },
() => [`On tire au sort un papier parmi ceux des $${rnd(22, 29)}$ élèves d'une classe. Issues : les élèves.`, 'Chaque élève a un seul papier dans la boîte.']
];
const INEGALES = [
() => { const [a, b] = cherche(() => [rnd(2, 9), rnd(2, 9)], ([x, y]) => Math.abs(x - y) > 1); return [`On tire une bille dans un sac de $${a}$ billes rouges et $${b}$ billes bleues. Issues : rouge, bleu.`, `Compte les billes : il y en a $${a}$ d'une couleur et $${b}$ de l'autre. Une couleur sort donc plus souvent.`]; },
() => { const [m, l] = pick([['BANANE', 'le A'], ['CERISE', 'le E'], ['TOMATE', 'le T'], ['ANANAS', 'le A'], ['CAROTTE', 'le T']]); return [`On tire un carton parmi les lettres du mot ${m}. Issues : les lettres.`, `Ce sont les cartons qui ont la même chance. Certaines lettres, comme ${l}, sont écrites sur plusieurs cartons.`]; },
() => { const c = pick(['rouge', 'verte', 'bleue']); return [`On fait tourner une roue dont une moitié est ${c}, un quart est jaune et un quart est noir. Issues : les couleurs.`, 'Les secteurs de cette roue n\'ont pas la même taille : la flèche s\'arrête plus souvent sur le plus grand.']; },
() => { const f = rnd(1, 6); return [`On lance un dé équilibré à $6$ faces. Issues : « $${f}$ », « un autre nombre ».`, `Il y a bien deux issues citées. Mais combien de faces du dé correspondent à « un autre nombre » ?`, `« Un autre nombre » correspond à cinq faces sur six : cette issue sort bien plus souvent que « $${f}$ ».`]; },
() => pick([['On lance un bouchon de bouteille. Issues : « à plat », « sur le côté ».', 'Un bouchon n\'a pas la même forme de tous les côtés. Rien ne permet de supposer que ces deux issues ont la même chance.'], ['On lance une chaussure. Issues : « sur la semelle », « sur le côté », « à l\'envers ».', 'Une chaussure n\'est pas symétrique. Rien ne permet de supposer que ces trois issues ont la même chance.']])
];
const RANGS = [
() => pick(['Obtenir $7$ avec un dé à six faces', 'Tirer une boule verte dans un sac qui n\'a que des boules rouges']),
() => 'Obtenir dix fois de suite $1$ avec un dé équilibré',
() => { const n = pick([20, 25, 30]); return `Tirer la seule boule gagnante d'un sac de $${n}$ boules`; },
() => `Obtenir $${rnd(1, 6)}$ avec un dé équilibré à six faces`,
() => { const [a, n] = pick([[1, 3], [2, 5], [3, 8]]); return `Gagner avec une roue de $${n}$ secteurs égaux, dont $${a}$ ${pl(a, 'gagnant')}`; },
() => 'Obtenir pile avec une pièce équilibrée',
() => { const n = pick([8, 10, 12]); return `Ne pas obtenir $1$ avec un dé équilibré à $${n}$ faces`; },
() => 'Ne pas avoir la bonne combinaison au loto',
() => 'Obtenir un nombre plus petit que $10$ avec un dé à six faces'
];
const erreurs = (q, o) => {
const s = q.statement, N = o.nombres(s.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ')), x = (n, d) => o.fraction(n, d), dec = (v) => o.decimal(v, 6), t = q.title;
const mots = (q.options || []).filter((c, i) => i !== q.correctIndex), val = (c) => { const [, a, b] = c.match(/(\d+)\D+(\d+)/); return a / b; };
if (/^Lancer d'un dé à|^Tirage d'une carte/.test(t)) {
const n = N[0], f = Math.round(val(q.options[q.correctIndex]) * n), de = /dé/.test(t), nom = de ? 'faces' : 'cartes', borne = /strictement|ou égal/.test(s), M = [
[(n - f) / n, `C'est la part des ${nom} qui **ne conviennent pas**. Relis l'événement demandé.`],
[f / (n - f), RESTE],
[1 / n, `C'est la probabilité d'obtenir une ${nom.slice(0, -1)} précise. Combien de ${nom} conviennent ici ?`],
...(borne ? [[(f + 1) / n, 'Écris la liste des faces qui conviennent. « Strictement » : le nombre cité ne compte pas. « Ou égal » : il compte.'], [(f - 1) / n, 'Écris la liste des faces qui conviennent. « Strictement » : le nombre cité ne compte pas. « Ou égal » : il compte.']] : [[(f + 1) / n, `Écris la liste des ${nom} qui conviennent, sans en ajouter, puis recompte-la.`]]),
...(de ? [] : [[f / (84 - n), `Ce résultat correspond à un jeu de $${84 - n}$ cartes. Combien de cartes y a-t-il dans celui-ci ?`], [1 / 4, 'C\'est la part d\'une seule des quatre couleurs : cœur, carreau, pique ou trèfle. Compte les cartes qui conviennent.'], [1 / 2, 'C\'est la part de la moitié du jeu, par exemple des cartes rouges. Compte les cartes qui conviennent.'], [1 / 13, `Compte les cartes qui conviennent parmi les $${n}$ cartes du jeu, puis simplifie la fraction.`]])
];
return mots.map((c) => ({ a: c, m: (M.find((l) => Math.abs(l[0] - val(c)) < 1e-9) || [])[1] || (de && 'Combien de faces conviennent ? Combien de faces le dé a-t-il en tout ? Écris la fraction avec ces deux nombres.') })).filter((l) => l.m);
}
switch (t) {
case 'Placer un événement sur l\'échelle des probabilités': {
const M = { Impossible: '« Impossible » veut dire qu\'aucune issue ne convient. Cherche s\'il y en a au moins une.', Certain: '« Certain » veut dire que toutes les issues conviennent. En vois-tu une qui ne convient pas ?', 'Une chance sur deux': '« Une chance sur deux » veut dire que la moitié des issues conviennent. Compte-les, puis compare au total.', 'Peu probable': '« Peu probable » veut dire que quelques issues conviennent, mais bien moins de la moitié. Compte-les.', 'Très probable': '« Très probable » veut dire que presque toutes les issues conviennent, mais pas toutes. Compte-les.' };
return mots.filter((c) => M[c]).map((c) => ({ a: c, m: M[c] }));
}
case 'Comparer deux probabilités': {
const [n, a, m, b] = N, plus = a > b ? 'Le sac A' : a < b ? 'Le sac B' : '';
return mots.map((c) => ({ a: c, m: /deux/.test(c) ? 'Les deux fractions sont-elles vraiment égales ? Écris-les avec le même dénominateur, ou en écriture décimale.' : c === plus ? 'Ce sac a le plus de boules rouges, mais ce n\'est pas ce nombre qui compte. Compare la **part** de rouges dans chaque sac.' : 'Écris la fraction de boules rouges dans chaque sac, puis compare ces deux fractions avec le même dénominateur.' }));
}
case 'Comparer les chances de deux joueurs':
return mots.map((c) => ({ a: c, m: /deux/.test(c) ? 'Écris la liste des numéros gagnants de chaque joueur. Les deux listes ont-elles vraiment la même longueur ?' : 'Écris la liste des numéros gagnants de chaque joueur, puis compte-les. Attention à « strictement supérieur ».' }));
case 'Compter les issues d\'une expérience': {
const mot = (s.match(/mot \*\*([A-Z]+)\*\*/) || [])[1];
return [mot && { a: String(new Set(mot).size), m: 'As-tu compté chaque lettre une seule fois ? Deux cartons qui portent la même lettre restent deux cartons.' }, /ticket/.test(s) && { a: String(N[1] - N[0]), m: 'C\'est la différence des deux numéros du bout. Essaie avec les tickets de $1$ à $3$ : la différence donne-t-elle le nombre de tickets ?' }, /ticket/.test(s) && { a: String(N[1]), m: 'Les numéros ne commencent pas à $1$. Compte seulement les tickets de la boîte.' }, { a: ['1', x(1, +q.answer)], m: 'On ne demande pas une probabilité, mais le nombre de résultats possibles de l\'expérience.' }].filter(Boolean);
}
case 'Fréquence dans une expérience répétée': {
const [n, e] = N;
return [{ a: String(e), m: 'C\'est l\'effectif : le nombre de fois où l\'issue est arrivée. Divise-le par le nombre total de lancers.' }, { a: dec((n - e) / n), m: 'C\'est la fréquence des autres lancers, ceux où l\'objet n\'est pas tombé sur le côté.' }, ...(n !== 100 ? [{ a: dec(e / 100), m: `Tu as divisé par $100$. Combien de lancers a-t-on faits ici ?` }] : [])];
}
case 'Roue équilibrée : probabilité de gagner': case 'Roue équilibrée : probabilité de perdre': {
const l = s.match(/égaux : ([GP ]+)\./)[1].split(' '), n = l.length, f = l.filter((c) => c === (/perdre/.test(t) ? 'P' : 'G')).length;
return [{ a: '1/2', m: MOITIE }, { a: x(n - f, n), m: `C'est la probabilité de ${/perdre/.test(t) ? 'gagner' : 'perdre'}. Relis la question.` }, { a: x(f, n - f), m: 'Tu as comparé les secteurs $G$ et les secteurs $P$ entre eux. En bas de la fraction, on compte **tous** les secteurs.' }, { a: String(f), m: NOMBRE }, { a: x(1, n), m: 'C\'est la probabilité d\'un seul secteur. Combien de secteurs conviennent ?' }];
}
case 'Probabilité dans une urne': case 'Urne : probabilité de « ne pas obtenir »': {
const [r, b, v] = N, n = r + b + v, non = /ne pas/.test(t), f = non ? b + v : b;
return non ? [{ a: x(r, n), m: 'C\'est la probabilité d\'obtenir une boule rouge. Quelles boules ne sont **pas** rouges ?' }, { a: String(f), m: NOMBRE }, { a: x(f, r), m: RESTE }, { a: [x(b, n), x(v, n)], m: 'Tu n\'as compté qu\'une seule couleur. Deux couleurs conviennent.' }, { a: '2/3', m: COULEURS }]
: [{ a: '1/3', m: COULEURS }, { a: x(b, r + v), m: RESTE }, { a: x(r + v, n), m: AUTRES }, { a: [x(r, n), x(v, n)], m: 'C\'est la probabilité d\'une autre couleur. Relis la couleur demandée.' }, { a: String(b), m: NOMBRE }];
}
case 'Événement certain ou impossible': case 'Événement certain': case 'Événement impossible': case 'Événement certain et impossible': {
const n = N[0];
return [...(String(q.answer) === '1' ? [{ a: '0', m: '$0$, c\'est pour un événement qui ne se réalise **jamais**. Est-ce le cas ici ?' }] : [{ a: '1', m: '$1$, c\'est pour un événement qui se réalise **toujours**. Est-ce le cas ici ?' }]), { a: ['1/2'], m: '$\\dfrac{1}{2}$, c\'est une chance sur deux. Écris la liste des issues qui réalisent l\'événement.' }, ...(n > 2 ? [{ a: x(1, n), m: 'C\'est la probabilité d\'une seule face. Combien de faces réalisent l\'événement ?' }, { a: String(n), m: 'C\'est le nombre de faces du dé. Une probabilité est toujours comprise entre $0$ et $1$.' }] : [])];
}
case 'Compléter un tableau d\'effectifs': {
const n = N[0], E = N.slice(1, 3), v = n - E[0] - E[1];
return [{ a: String(v), m: `C'est l'effectif effacé. Pour la fréquence, divise-le par le nombre total de tours, $${n}$.` }, { a: E.map((e) => dec(e / n)), m: 'C\'est la fréquence d\'une autre couleur. Relis la couleur demandée.' }, { a: dec((n - v) / n), m: 'C\'est la fréquence des deux autres couleurs ensemble. Retrouve d\'abord l\'effectif effacé.' }];
}
case 'Lister les issues favorables': {
const n = N[0], k = +s.match(/multiple de \$(\d+)\$/)[1], u = +s.match(/supérieur à \$(\d+)\$/)[1];
return [...(u % k === 0 ? [{ a: String(Math.floor(n / k) - u / k + 1), m: `Le numéro $${u}$ est-il dans ta liste ? « Strictement supérieur » veut dire plus grand, pas égal.` }] : []), { a: String(Math.floor(n / k)), m: 'Tu as compté tous les multiples. Il faut aussi que la seconde condition soit vraie : « **et** », ce sont les deux à la fois.' }, { a: String(n - u), m: 'Tu as utilisé seulement la seconde condition. Garde aussi la première : le numéro doit être un multiple.' }];
}
case 'Trouver l\'erreur : issues possibles': return [{ a: ['1', '2', '3'], m: 'Reprends chaque ligne dans l\'ordre et refais le raisonnement toi-même. Tout ce qui précède la première ligne fausse doit être juste.' }];
case 'Corriger l\'erreur : issues possibles': {
const [r, b] = N, F = o.fractions(s), [u, v] = F[F.length - 1];
return [{ a: [x(u, v)], m: COPIE }, { a: x(b, r + b), m: 'C\'est la probabilité d\'obtenir une boule verte. On demande une rouge.' }, ...(u * b !== v * r ? [{ a: x(r, b), m: RESTE }] : []), ...(2 * u !== v ? [{ a: '1/2', m: COULEURS }] : [])];
}
case 'Probabilité en pourcentage sur 20 boules (5ème)': case 'Probabilité en pourcentage dans une urne (5ème)': {
const [f, g] = N, n = f + g;
return [{ a: String(100 * g / n), m: 'C\'est le pourcentage de l\'autre couleur. Relis la couleur demandée.' }, { a: String(f), m: 'C\'est le nombre d\'objets qui conviennent. Pour un pourcentage, cherche combien il y en aurait sur $100$.' }, ...(n !== 10 ? [{ a: String(10 * f), m: 'Tu as multiplié par $10$. Par combien faut-il multiplier le nombre total d\'objets pour arriver à $100$ ?' }] : []), { a: [dec(f / n), x(f, n)], m: 'C\'est bien la probabilité, mais on la demande en pourcentage : écris-la sur $100$.' }];
}
case 'Probabilité : lettres d\'un mot': {
const w = s.match(/\*\*([A-Z]+)\*\*/)[1], l = (s.match(/la lettre ([A-Z]) \?/) || [])[1], v = [...w].filter((c) => (l ? c === l : 'AEIOUY'.includes(c) !== /obtenir une consonne/.test(s))), n = w.length, k = v.length, d = new Set(w).size, e = new Set(v).size;
return [{ a: x(n - k, n), m: AUTRES }, { a: x(k, n - k), m: RESTE }, ...(d < n ? [{ a: [x(e, d), x(e, n), x(k, d)], m: 'As-tu compté une lettre répétée une seule fois ? Chaque carton compte, même si deux cartons portent la même lettre.' }] : []), { a: String(k), m: NOMBRE }];
}
case 'Roue de loterie à 8 secteurs (5ème)': {
if (/ : /.test(s)) {
const c = s.match(/un secteur (\S+) \?/)[1], E = N.slice(1, /perdant/.test(c) ? 2 : 4), f = /perdant/.test(c) ? 8 - E[0] : E[{ rouge: 0, bleu: 1, vert: 2 }[c]];
return [...(E.length > 1 ? [{ a: '1/3', m: COULEURS }, { a: E.map((e) => x(e, 8)).filter((e) => e !== x(f, 8)), m: 'C\'est la probabilité d\'une autre couleur. Relis la couleur demandée.' }] : [{ a: '1/2', m: MOITIE }]), { a: x(8 - f, 8), m: AUTRES }, { a: String(f), m: NOMBRE }, { a: x(f, 8 - f), m: RESTE }, { a: '1/8', m: 'C\'est la probabilité d\'un seul secteur. Combien de secteurs conviennent ?' }];
}
const f = N[1];
return [{ a: '1/2', m: MOITIE }, { a: x(8 - f, 8), m: AUTRES }, { a: x(f, 8 - f), m: RESTE }, { a: '1/8', m: 'C\'est la probabilité d\'un seul secteur. Combien de secteurs sont gagnants ?' }];
}
case 'Tirage d\'un nombre premier de 1 à 5 (5ème)': {
const j = [1, 2, 3, 4, 5], bis = [...s.matchAll(/numéro \$(\d)\$/g)].map((m) => +m[1]), P = [2, 3, 5], non = /n'est pas premier/.test(s), imp = /impair/.test(s);
if (/deux autres/.test(s)) bis.push(bis[0]);
j.push(...bis);
const n = j.length, c = (f) => j.filter(f).length, f = c((v) => P.includes(v) !== non && (!imp || v % 2 === 1));
return [...(imp ? [{ a: [x(c((v) => P.includes(v) !== non), n), x(c((v) => v % 2 === 1), n)], m: `Deux conditions à la fois : le numéro doit être impair **et** ${non ? 'ne pas être premier' : 'premier'}. Écris d'abord les diviseurs de chaque numéro.` }] : []), { a: x(c((v) => (P.includes(v) || v === 1) !== non && (!imp || v % 2 === 1)), n), m: 'As-tu compté le $1$ parmi les nombres premiers ? Il n\'a qu\'un seul diviseur, donc il n\'est pas premier.' }, { a: x(n - f, n), m: AUTRES }, { a: [x(f, 5), x([1, 2, 3, 4, 5].filter((v) => P.includes(v) !== non && (!imp || v % 2 === 1)).length, 5)], m: 'Combien y a-t-il de jetons en tout ? Relis ce qu\'on ajoute dans l\'urne.' }, { a: x(f, n - f), m: RESTE }];
}
case 'Nombre choisi entre deux bornes': {
const [a, b] = N, m = +s.match(/multiple de \$(\d+)\$/)[1], n = b - a + 1, f = Math.floor(b / m) - Math.floor((a - 1) / m);
return [{ a: x(1, m), m: `Un nombre sur $${m}$ est un multiple de $${m}$, mais ce n'est exact que sur certains intervalles. Écris la liste et compte.` }, { a: x(f, b - a), m: `Combien y a-t-il de nombres possibles ? En calculant seulement $${b} - ${a}$, on oublie une des deux bornes.` }, { a: [x(f, b), x(Math.floor(b / m), b)], m: `Les nombres possibles commencent à $${a}$, pas à $1$. Compte seulement ceux-là.` }, { a: x(Math.floor(b / m), n), m: `As-tu compté des multiples plus petits que $${a}$ ? Ils ne font pas partie des nombres possibles.` }, { a: String(f), m: NOMBRE }];
}
case 'Tombola : compter les billets perdants': {
const [n, g] = N, p = 100 * g / n;
return /pourcentage/.test(s) ? [{ a: String(p), m: 'C\'est le pourcentage de billets gagnants. On demande les perdants.' }, { a: String(n - g), m: 'C\'est le nombre de billets perdants. Compare-le au nombre total, puis écris le résultat sur $100$.' }] : [{ a: x(g, n), m: 'C\'est la probabilité que le billet soit gagnant. On demande un billet perdant.' }, { a: String(n - g), m: NOMBRE }, { a: [x(g, n - g), x(n - g, g)], m: 'Tu as comparé les gagnants et les perdants entre eux. En bas de la fraction, il faut **tous** les billets.' }];
}
case 'Roue de loterie : compter les secteurs': case 'Compter les issues d\'une roue de loterie': {
const [n, r, b] = N, v = n - r - b;
return [{ a: '1/3', m: COULEURS }, { a: x(r + b, n), m: 'C\'est la probabilité d\'obtenir rouge ou bleu. On demande un secteur vert.' }, { a: [x(r, n), x(b, n)], m: 'C\'est la probabilité d\'une autre couleur. Cherche d\'abord combien de secteurs sont verts.' }, { a: String(v), m: NOMBRE }, { a: x(v, r + b), m: RESTE }];
}
case 'Prévoir un effectif à partir d\'une probabilité': {
const [a, b, n] = N, p = n * b / a;
return [...(b > 1 ? [{ a: dec(n / a), m: `C'est la part d'un seul des $${a}$ cas possibles. Combien de cas conviennent ?` }] : []), { a: dec(n - p), m: 'C\'est le nombre de fois où l\'événement ne se produit pas. Relis ce que l\'on demande.' }, { a: x(b, a), m: 'C\'est la probabilité à chaque essai. On demande un nombre de fois : prends cette part du nombre total d\'essais.' }, { a: dec(n * b), m: 'L\'événement se produirait à chaque essai, ou même plus souvent. Pense à partager le nombre d\'essais en parts égales.' }];
}
case 'Défi : combien de boules ajouter ?': {
const [r, b] = N, deux = /dfrac\{2\}\{3\}|frac\{2\}\{3\}/.test(s), f = deux ? 2 * b : b;
return [{ a: String(f), m: 'C\'est le nombre total de boules rouges qu\'il faut avoir. Combien y en a-t-il déjà dans le sac ?' }, ...(deux ? [{ a: String(b - r), m: 'Avec cet ajout, il y a autant de rouges que de bleues : la probabilité est $\\dfrac{1}{2}$. On veut plus.' }] : []), { a: String(r + b), m: 'C\'est le nombre de boules au départ. Combien de rouges faut-il pour la probabilité voulue ?' }];
}
case 'Défi : retrouver le nombre total': {
const f = N[0], [[a, d]] = o.fractions(s), n = f * d / a;
return [{ a: String(n - f), m: 'C\'est le nombre de jetons noirs. On demande le nombre **total** de jetons.' }, { a: dec(f * a / d), m: 'Tu as pris une fraction des jetons jaunes. Ce sont les jaunes qui sont une fraction du total.' }, ...(a > 1 ? [{ a: String(f * d), m: `Tu as multiplié par $${d}$. Mais $${f}$ jetons, cela représente $${a}$ parts, pas une seule.` }] : []), { a: String(f + d - a), m: 'Tu as ajouté le même nombre en haut et en bas. Pour garder une fraction égale, il faut **multiplier** en haut et en bas.' }];
}
case 'Défi : estimer le contenu d\'une urne': {
const [n, e, r] = N, v = r * n / e;
return [{ a: String(n - Math.round(v)), m: 'C\'est plutôt le nombre de boules noires. On demande les rouges.' }, { a: dec(v), m: 'Le calcul est bon, mais un nombre de boules est un entier : choisis le plus proche.' }, { a: dec(r / e), m: `C'est la fréquence des rouges. Il reste à la rapporter aux $${n}$ boules de l'urne.` }, { a: String(n / 2), m: 'Est-ce la moitié parce qu\'il y a deux couleurs ? Sers-toi du nombre de rouges obtenues.' }];
}
case 'Défi : événement « ou »': case 'Défi : événement « et »': {
const n = N[0], [, a, b] = s.match(/multiple de \$(\d+)\$[\s\S]*multiple de \$(\d+)\$/).map(Number), A = Math.floor(n / a), B = Math.floor(n / b), I = suite(n).filter((i) => (i + 1) % a === 0 && (i + 1) % b === 0).length, ou = /« ou »/.test(t);
return uniques(ou ? [{ a: x(A + B, n), m: 'As-tu compté deux fois les numéros qui sont dans les deux listes ? Chaque numéro compte une seule fois.' }, { a: x(I, n), m: 'Tu as gardé les numéros qui vérifient les deux conditions. Avec « **ou** », une seule suffit.' }, { a: x(A + B - 2 * I, n), m: 'Les numéros qui vérifient les deux conditions conviennent aussi : garde-les, une fois chacun.' }, { a: [x(A, n), x(B, n)], m: 'Tu n\'as compté qu\'une des deux listes de multiples. Avec « ou », les deux listes comptent.' }, { a: String(A + B - I), m: NOMBRE }]
: [{ a: x(A + B - I, n), m: 'Tu as gardé les numéros d\'une liste **ou** de l\'autre. Avec « **et** », il faut les deux conditions à la fois.' }, { a: x(A + B, n), m: 'Tu as ajouté les deux listes. Avec « **et** », on garde seulement les numéros qui sont dans les deux.' }, { a: x(Math.floor(n / (a * b)), n), m: `As-tu cherché les multiples de $${a} \\times ${b}$ ? Des numéros plus petits peuvent aussi être dans les deux listes : écris-les.` }, { a: [x(A, n), x(B, n)], m: 'Tu n\'as utilisé qu\'une des deux conditions. Le numéro doit être un multiple des deux nombres.' }, { a: String(I), m: NOMBRE }], x(ou ? A + B - I : I, n));
}
case 'Défi : Dé à 8 faces (5ème)': case 'Défi : Dé à 10 faces (5ème)': case 'Défi : Dé à 12 faces (5ème)': case 'Défi : Multiple sur un dodécaèdre (5ème)': {
const n = N[0], A = [...s.matchAll(/multiple de \$(\d+)\$/g)].map((m) => +m[1]), c = (h) => suite(n).filter((i) => h(i + 1)).length, r = String(q.answer);
const reste = (f) => [{ a: x(n - f, n), m: AUTRES }, { a: String(f), m: NOMBRE }, { a: x(f, n - f), m: RESTE }, { a: x(1, n), m: 'C\'est la probabilité d\'une seule face. Combien de faces conviennent ?' }];
const f = /\//.test(r) ? Math.round(n * r.split('/')[0] / r.split('/')[1]) : 0;
if (/numéro caché/.test(s)) {
const h = +r, inf = /inférieur au/.test(s), k = inf ? h - 1 : n - h;
return [{ a: String(k), m: 'C\'est le nombre de faces qui conviennent. De quel numéro ces faces sont-elles voisines ?' }, { a: String(inf ? h - 1 : h + 1), m: 'Ce numéro fait partie des faces qui conviennent. « Strictement » veut dire que le numéro caché n\'en fait pas partie.' }, { a: String(n - k), m: 'Tu as retiré les faces qui conviennent du total. Écris tous les numéros du dé dans l\'ordre et entoure ceux qui conviennent.' }];
}
if (/par son double/.test(s)) {
const S = +(s.match(/supérieur à \$(\d+)\$/) || [])[1], ok = (y) => (S ? y > S : y % 2 === (/impair/.test(s) ? 1 : 0));
return [{ a: x(c(ok), n), m: 'C\'est la probabilité avec le dé de départ. Certaines faces ont changé : écris leurs nouveaux nombres.' }, ...reste(f)];
}
if (/peint/.test(s)) return [{ a: x(Math.floor(n / A[0]), n), m: 'C\'est la probabilité d\'obtenir une face rouge. Relis la couleur demandée.' }, { a: x(n / 2, n), m: 'Des faces étaient déjà rouges avant la seconde étape. Elles ne changent plus de couleur : retire-les.' }, ...reste(f)];
if (/multiplie le nombre|au nombre obtenu/.test(s)) return [{ a: x(Math.floor(n / A[0]), n), m: 'Tu as compté les numéros du dé qui sont des multiples. C\'est le résultat du calcul qui doit en être un : fais-le pour chaque face.' }, ...reste(f)];
const [a, b] = A, u = c((v) => v % a === 0 || v % b === 0), d = c((v) => v % a === 0 && v % b === 0);
return [{ a: x(u, n), m: /ni un/.test(s) ? 'Ce sont les faces qui portent un multiple. Relis bien les deux « ni ».' : 'As-tu gardé les numéros qui sont dans les deux listes ? On veut un multiple d\'un seul des deux nombres.' }, ...(d ? [{ a: x(/ni un/.test(s) ? n - u - d : u + d, n), m: 'As-tu compté deux fois les numéros présents dans les deux listes ?' }] : []), { a: [x(Math.floor(n / a), n), x(Math.floor(n / b), n), x(n - Math.floor(n / a), n), x(n - Math.floor(n / b), n)], m: 'Tu n\'as utilisé qu\'une des deux listes de multiples. Écris aussi l\'autre.' }, ...reste(f)];
}
case 'Lancer un dé : deux conditions': {
const n = N[0], u = +s.match(/supérieur à \$(\d+)\$/)[1], par = /pair/.test(s), ou = /pair ou/.test(s), P = (v) => !par || v % 2 === (/impair/.test(s) ? 1 : 0), c = (h) => suite(n).filter((i) => h(i + 1)).length;
const p = c(P), g = n - u, deux = c((v) => P(v) && v > u), f = ou ? p + g - deux : deux;
return [...(par ? [{ a: x(ou ? deux : p + g - deux, n), m: ou ? 'Tu as gardé les numéros qui vérifient les deux conditions. Avec « ou », une seule suffit.' : 'As-tu gardé aussi les numéros qui vérifient une seule des deux conditions ? Avec « et », il faut les deux à la fois.' }, ...(ou ? [{ a: x(p + g, n), m: 'As-tu compté deux fois les numéros qui vérifient les deux conditions ? Chaque face compte une seule fois.' }] : []), { a: [x(p, n), x(g, n)], m: 'As-tu utilisé une seule des deux conditions ? Écris les deux listes de numéros, puis relis le mot qui les relie : « et » ou « ou ».' }] : []),
{ a: x(c((v) => (ou ? P(v) || v >= u : P(v) && v >= u)), n), m: `As-tu compté le $${u}$ ? « Strictement supérieur » veut dire plus grand, pas égal.` }, { a: x(n - f, n), m: AUTRES }, { a: String(f), m: NOMBRE }, { a: x(f, n - f), m: RESTE }, { a: x(1, n), m: 'C\'est la probabilité d\'une seule face. Combien de faces conviennent ?' }];
}
case 'Probabilité d\'une issue avec un dé': return [{ a: '4/6', m: '$4$ est le numéro écrit sur la face, pas le nombre de faces qui conviennent.' }, { a: '1/4', m: '$4$ est le numéro de la face. En bas de la fraction, on compte toutes les faces du dé.' }, { a: '1/2', m: 'Est-ce une chance sur deux, « obtenir 4 ou pas » ? Compte plutôt les faces du dé.' }];
case 'Tirage dans une urne': return [{ a: ['0,3', '0,2'], m: 'C\'est la probabilité d\'une autre couleur. Relis la couleur demandée.' }, { a: '1', m: 'Tu as divisé les verts par les autres jetons. Et $1$ voudrait dire qu\'on tire un vert à coup sûr !' }, { a: '5', m: NOMBRE }];
case 'Défi : Nombre pair sur un dé': return [{ a: '50', m: 'C\'est la probabilité avec le dé de départ. Quelles faces ont changé de parité ?' }, { a: '80', m: 'Tu as ajouté tous les multiples de $3$. Certains étaient déjà pairs, donc déjà comptés.' }, { a: '35', m: 'C\'est le pourcentage de nombres impairs. Relis l\'événement demandé.' }, { a: '13', m: NOMBRE }, { a: ['0,65', '13/20'], m: 'C\'est bien la probabilité, mais on la demande en pourcentage : écris-la sur $100$.' }, { a: '30', m: 'C\'est la part des multiples de $3$. On demande la part de **tous** les nombres pairs, après le remplacement.' }];
}
return null;
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_5D2(q, o) { if (q.fautes && q._v && q._v.f) return []; const F = erreurs(q, o); return F && uniques(F, q.answer); },
familles_5D2() {
return {
1: [
() => {
const non = rnd(1, 3) === 1, [P] = prenoms(1), F = tire(non ? EGALES : INEGALES, 4).map((f) => f()), B = pick(non ? INEGALES.slice(0, 4) : EGALES)();
return qcm({
title: 'Des issues qui ont la même chance', skill: 'Reconnaître une situation d\'équiprobabilité',
statement: `${P.nom} compare quatre expériences. Dans une seule, les issues citées ${non ? '**n\'ont pas** toutes la même chance' : 'ont **toutes la même chance**'} de se produire. Laquelle ?`, bon: B[0], faux: F.map(([t, m]) => [t, non ? `On demande celle où une issue sort plus souvent qu'une autre. ${m}` : m]),
hint1: 'Pour chaque expérience, demande-toi si une issue pourrait sortir plus souvent qu\'une autre.', hint2: 'Compte les faces, les cartons ou les billes qui donnent chaque issue. Regarde aussi la taille des secteurs.',
solution: `Dans cette expérience, ${non ? 'les issues n\'ont pas toutes la même chance' : 'on peut supposer l\'équiprobabilité'}. ${B[2] || B[1]}\n\nDans les autres expériences proposées, ${non ? 'aucune issue n\'est favorisée' : 'certaines issues sont favorisées, ou bien on ne peut rien supposer'}.`
});
},
() => {
const pc = pick([true, false]), [k, n] = cherche(() => { const m = pick([4, 5, 10, 20, 25, 50]); return [rnd(1, m - 1), m]; }, ([a, m]) => 2 * a !== m && 100 * a / m !== a), p = 100 * k / n, c = `$${k}$ ${pl(k, 'chance')} sur $${n}$`;
const t = pick([`Dans un jeu vidéo, un coffre a ${c} de contenir une épée.`, `Dans un sac de billes, on a ${c} de tirer une bille transparente.`, ...(n < 25 ? [`La météo annonce ${c} de pluie pour demain.`] : []), ...(2 * k < n ? [`À la fête du collège, on a ${c} de gagner un lot.`] : [])]);
return exo({
title: 'Écrire des chances en décimal ou en pourcentage', skill: 'Écrire une probabilité sous plusieurs formes',
statement: `${t}\n\nÉcrire cette probabilité ${pc ? '**en pourcentage**.\n\n*Écrire seulement le nombre, sans le signe %.*' : 'sous la forme d\'un **nombre décimal**.'}`, answer: rep(pc ? p : p / 100),
hint1: `« ${k} ${pl(k, 'chance')} sur ${n} », c'est une fraction. Laquelle ?`, hint2: `Écris $${frac(k, n)}$ avec le dénominateur $100$.`,
solution: `« ${k} ${pl(k, 'chance')} sur ${n} » se traduit par une fraction :\n\n$$${frac(k, n)} = ${frac(p, 100)} = ${nb(p / 100)} = ${nb(p)}\\,\\%$$\n\nLa probabilité est donc $${pc ? `${nb(p)}\\,\\%` : nb(p / 100)}$.`,
fautes: pc ? [{ a: String(k), m: `Il y a ${c}. Pour un pourcentage, cherche combien cela ferait **sur $100$**.` }, { a: rep(100 - p), m: 'C\'est la probabilité que cela n\'arrive pas. Relis la question.' }, { a: [rep(k, n), rep(p / 100)], m: 'C\'est bien la probabilité, mais on la demande en pourcentage : écris-la sur $100$.' }, ...(n !== 10 ? [{ a: String(10 * k), m: `Tu as multiplié par $10$. Par combien faut-il multiplier $${n}$ pour arriver à $100$ ?` }] : [])]
: [{ a: [rep(k + n / (n > 9 ? 100 : 10))], m: `« ${k} sur ${n} » n'est pas « ${k} virgule ${n} » : c'est une fraction, donc une division.` }, ...(n !== 10 ? [{ a: rep(k / 10), m: `Tu as divisé par $10$. Il y a ${c} : divise par $${n}$.` }] : []), { a: rep(1 - p / 100), m: 'C\'est la probabilité que cela n\'arrive pas. Relis la question.' }, { a: rep(p), m: 'C\'est la probabilité en pourcentage. En écriture décimale, elle est comprise entre $0$ et $1$.' }]
});
},
() => {
const V = [() => { const d = rnd(5, 12), n = rnd(2, d - 1); return { t: `$${frac(n, d)}$`, v: true, p: `$${n}$ est plus petit que $${d}$ : cette fraction est comprise entre $0$ et $1$.` }; }, () => ({ t: `$0{,}00${rnd(1, 9)}$`, v: true, p: 'Ce nombre est très petit, mais il est compris entre $0$ et $1$.' }), () => { const p = rnd(55, 98); return { t: `$${p}\\,\\%$`, v: true, p: `$${p}\\,\\% = ${nb(p / 100)}$, qui est compris entre $0$ et $1$.` }; }, () => pick([{ t: '$1$', v: true, p: 'C\'est la probabilité d\'un événement certain.' }, { t: '$0$', v: true, p: 'C\'est la probabilité d\'un événement impossible.' }])];
const X = [() => { const d = rnd(3, 9), n = d + rnd(1, 4); return { t: `$${frac(n, d)}$`, v: false, p: `$${n}$ est plus grand que $${d}$ : cette fraction est plus grande que $1$.` }; }, () => ({ t: `$1{,}${rnd(1, 9)}$`, v: false, p: 'Ce nombre est plus grand que $1$.' }), () => { const p = 10 * rnd(11, 25); return { t: `$${p}\\,\\%$`, v: false, p: `$${p}\\,\\%$, c'est plus que $100\\,\\%$ : on dépasse « certain ».` }; }, () => ({ t: `$${rnd(3, 60)}$`, v: false, p: 'Ce nombre est bien plus grand que $1$. En pourcentage, il faudrait écrire le signe %.' })];
const a = rnd(2, 3);
return multi({
titre: 'Des nombres qui peuvent être des probabilités', competence: 'Savoir qu\'une probabilité est comprise entre 0 et 1',
sujet: 'Voici cinq nombres.', question: 'Quels nombres peuvent être une probabilité ?', propositions: melange([...tire(V, a), ...tire(X, 5 - a)].map((f) => f())),
indice: 'Quelle est la plus petite probabilité possible ? Et la plus grande ?', indice2: 'Compare chaque nombre à $0$ et à $1$. Pour un pourcentage, compare à $100\\,\\%$.'
});
}
],
2: [
() => {
const n = pick([8, 10, 12]), P = evenements(n), W = 270;
const [b, F] = cherche(() => { const e = pick(P), k = e.n.length, A = melange(P).filter((y) => y.n.length !== k); return [e, [A.find((y) => Math.abs(y.n.length - k) === 1), A.find((y) => y.n.length === n - k), ...A.slice(0, 3)].filter(Boolean)]; }, ([e, f]) => 2 * e.n.length !== n && new Set(f.map((y) => y.t)).size > 2), k = b.n.length;
return qcm({
title: 'Un événement marqué sur l\'échelle', skill: 'Placer un événement sur l\'échelle des probabilités',
statement: `${fig(`Échelle des probabilités de 0 à 1, partagée en ${n} parts égales. Un point est placé ${k} ${pl(k, 'graduation')} après 0.`, L(0, 0, W, 0, { w: 3 }) + suite(n + 1).map((i) => { const h = i % n ? 6 : 10; return L(W * i / n, -h, W * i / n, h, { w: i % n ? 1.6 : 2.4 }); }).join('') + T(0, 30, '0', { t: 16 }) + T(W, 30, '1', { t: 16 }) + point([W * k / n, 0], C.bleu))}On tire au hasard un jeton parmi $${n}$ jetons numérotés de $1$ à $${n}$. Le point marque la probabilité d'un de ces événements. Lequel ?`,
bon: choix(b), faux: F.map((e) => [choix(e), `Cet événement a $${e.n.length}$ issues favorables. Compte les graduations depuis $0$ jusqu'au point : en trouves-tu $${e.n.length}$ ?`]),
hint1: 'En combien de parts égales l\'échelle est-elle partagée ? Combien de parts y a-t-il entre $0$ et le point ?', hint2: `Le point marque $${frac(k, n)}$. Cherche l'événement qui a $${k}$ issues favorables.`,
solution: `L'échelle est partagée en $${n}$ parts égales. Le point est à la graduation $${k}$ : la probabilité est $${quo(k, n)}$.\n\nIl faut donc $${k}$ jetons favorables sur $${n}$. « ${choix(b)} » est réalisé par ${num(b.n)} : c'est bien $${k}$ jetons.`
});
},
() => {
const n = pick([8, 10, 12]), K = cherche(() => { const a = rnd(1, n - 2), b = rnd(1, n - 2); return [a, b, n - a - b]; }, (l) => Math.min(...l) > 0 && new Set(l).size > 1 && Math.max(...l) < n - 2 && !l.some((v) => 3 * v === n)), H = cherche(() => tire(Object.keys(TEINTE), 3), (h) => K.every((v, j) => v > 1 || h[j].length < 5)), i = cherche(() => rnd(0, 2), (j) => 2 * K[j] !== n), k = K[i];
return exo({
title: 'Roue à secteurs inégaux : compter les parts', skill: 'Calculer une probabilité en se ramenant à des parts égales',
statement: `${roue(n, H.map((c, j) => [c, K[j]]))}On fait tourner cette roue. Les petits traits partagent le bord en **parts égales**. Quelle est la probabilité que la flèche désigne la couleur « ${H[i]} » ?${IRR}`, answer: rep(k, n),
hint1: 'Les secteurs n\'ont pas tous la même taille. Combien y a-t-il de parts égales sur tout le bord ?', hint2: `Il y a $${n}$ parts égales en tout. Compte celles de la couleur « ${H[i]} ».`,
solution: `Le bord est partagé en $${n}$ parts égales : chacune a la même chance d'être désignée.\n\nLa couleur « ${H[i]} » occupe $${k}$ ${pl(k, 'part')} sur $${n}$. La probabilité est $${quo(k, n)}$.`,
fautes: uniques([{ a: '1/3', m: 'Est-ce une chance sur trois à cause des trois couleurs ? Les secteurs n\'ont pas tous la même taille : compte les parts égales, et divise par leur nombre total.' }, { a: rep(k, n - k), m: 'Tu as divisé par les parts des autres couleurs. En bas de la fraction, on compte **toutes** les parts.' }, { a: rep(n - k, n), m: 'C\'est la probabilité des deux autres couleurs ensemble. Relis la couleur demandée.' }, { a: K.filter((v) => v !== k).map((v) => rep(v, n)), m: 'C\'est la probabilité d\'une autre couleur. Relis la couleur demandée.' }, { a: String(k), m: 'C\'est un nombre de parts. Compare-le au nombre total de parts de la roue.' }], rep(k, n))
});
},
() => {
const n = pick([10, 12]), P = evenements(n), ecart = (a, b) => a.n.filter((v) => !b.n.includes(v)).length + b.n.filter((v) => !a.n.includes(v)).length;
const [b, F] = cherche(() => { const e = pick(P), vus = []; const f = melange(P).filter((y) => ecart(y, e) > 0).sort((y, z) => ecart(y, e) - ecart(z, e)).filter((y) => { const c = y.n.join(); if (vus.includes(c)) return false; vus.push(c); return true; }).slice(0, 5); return [e, tire(f, 4)]; }, ([e, f]) => e.n.length > 1 && e.n.length < n - 1 && f.length === 4), m = 2 * n > 20 ? 6 : 5;
return qcm({
title: 'Quel événement est représenté ?', skill: 'Relier un événement et ses issues favorables',
statement: `On tire au hasard une carte parmi $${n}$ cartes numérotées de $1$ à $${n}$. Les issues favorables d'un événement sont en couleur et marquées d'un point.${fig(`Cartes numérotées de 1 à ${n}. Cartes en couleur, marquées d'un point : ${b.n.join(', ')}.`, suite(n).map((i) => { const oui = b.n.includes(i + 1), X = 46 * (i % m), Y = 54 * Math.floor(i / m); return rect(X, Y, 38, 46, { fond: oui ? C.bleu : undefined, f: 0.3, c: oui ? C.bleu : C.gris, w: oui ? 2.6 : 1.4 }) + T(X + 19, Y + 25, i + 1, { t: 17, g: oui ? 700 : 500 }) + (oui ? `<circle cx="${X + 19}" cy="${Y + 37}" r="3.5" fill="${C.bleu}"/>` : ''); }).join(''))}Quel est cet événement ?`,
bon: choix(b), faux: F.map((e) => { const plus = e.n.find((v) => !b.n.includes(v)); return [choix(e), plus ? `Avec cette phrase, la carte $${plus}$ conviendrait aussi. Est-elle en couleur ?` : `Avec cette phrase, la carte $${b.n.find((v) => !e.n.includes(v))}$ ne conviendrait pas. Pourtant, elle est en couleur.`]; }),
hint1: 'Écris la liste des cartes en couleur. Qu\'ont-elles en commun ?', hint2: 'Pour chaque phrase, écris les cartes qui conviennent. La liste doit être exactement celle des cartes en couleur.',
solution: `Les cartes en couleur sont ${num(b.n)}.\n\n« ${choix(b)} » est réalisé par ces cartes, et par aucune autre. Avec les autres phrases, il y a au moins une carte en trop ou une carte oubliée.`
});
},
() => {
const I = cherche(() => tire(suite(9), 5).sort((a, b) => a - b), (l) => l.some((i) => i < 2) && l.some((i) => i > 6) && l.filter((i) => i > 1 && i < 7).length > 1);
const POURQUOI = ['probabilité $0$, c\'est impossible', 'presque $0$, mais c\'est possible', 'une seule boule, donc peu de chances', 'une face sur six', 'moins d\'une chance sur deux', 'une chance sur deux', 'toutes les faces sauf une', 'presque $1$, mais ce n\'est pas certain', 'probabilité $1$, c\'est certain'];
const ex = ordre({
titre: 'Du moins probable au plus probable', competence: 'Placer des événements sur l\'échelle des probabilités', sujet: 'Ranger ces événements **du moins probable au plus probable**.',
etapes: I.map((i) => `${RANGS[i]()}.`), retenir: `Dans l'ordre : ${I.map((i) => POURQUOI[i]).join(' ; ')}.`,
indice: 'Cherche d\'abord s\'il y a un événement impossible ou certain. Place ensuite les autres par rapport à « une chance sur deux ».'
});
return { ...ex, statement: ex.statement.replace(' étapes ?', ' événements ?'), hint2: ex.hint2.split('étape').join('événement') };
}
],
3: [
() => {
const v = rnd(0, 2), non = pick([true, false]), [P] = prenoms(1);
let n, f, t, q, r, k;
if (v === 0) { n = pick([6, 8, 10, 12, 20]); const c = rnd(1, n); f = non ? n - 1 : 1; k = rnd(3, 5, [f, n]); t = `${P.nom} lance un dé équilibré à $${n}$ faces, numérotées de $1$ à $${n}$. Le dé vient de tomber $${k}$ fois de suite sur $${c}$.`; q = `${non ? 'de **ne pas** obtenir' : 'd\'obtenir'} $${c}$ au lancer suivant`; r = non ? `$${n - 1}$ faces sur $${n}$ ne portent pas le numéro $${c}$` : `une seule face sur $${n}$ porte le numéro $${c}$`; }
if (v === 1) { [f, n] = cherche(() => { const m = rnd(5, 12); return [rnd(1, m - 1), m]; }, ([a, m]) => 2 * a !== m); k = rnd(3, 6, [f, n]); t = `Une roue a $${n}$ secteurs égaux : $${f}$ ${pl(f, 'secteur gagnant', 'secteurs gagnants')}, les autres sont perdants. ${P.nom} vient de ${non ? 'gagner' : 'perdre'} $${k}$ fois de suite.`; q = 'de **gagner** au tour suivant'; r = `$${f}$ ${pl(f, 'secteur', 'secteurs')} sur $${n}$ ${pl(f, 'est gagnant', 'sont gagnants')}`; }
if (v === 2) { let b; [f, b] = cherche(() => [rnd(2, 9), rnd(2, 9)], ([x, y]) => x !== y); n = f + b; k = rnd(3, 6, [f, n]); t = `Un sac contient $${f}$ boules rouges et $${b}$ boules noires, indiscernables au toucher. ${P.nom} tire une boule, note sa couleur et la **remet** dans le sac. ${P.il === 'elle' ? 'Elle' : 'Il'} a déjà obtenu $${k}$ fois de suite une boule ${non ? 'noire' : 'rouge'}.`; q = 'd\'obtenir une boule **rouge** au tirage suivant'; r = `$${f}$ boules sur $${n}$ sont rouges`; }
return exo({
title: 'Après une longue série', skill: 'Savoir que le hasard n\'a pas de mémoire',
statement: `${t} Quelle est la probabilité ${q} ?${IRR}`, answer: rep(f, n),
hint1: `Les résultats précédents ont-ils changé ${['le dé', 'la roue', 'le contenu du sac'][v]} ?`, hint2: `Oublie la série : compte ${['les faces', 'les secteurs', 'les boules'][v]} qui conviennent, puis le total.`,
solution: `Les résultats précédents ne changent rien : ${['le dé n\'a pas de mémoire', 'la roue n\'a pas de mémoire', 'on remet la boule à chaque fois, donc le contenu du sac est toujours le même'][v]}.\n\nIci, ${r}. La probabilité est $${quo(f, n)}$, comme à chaque essai.`,
fautes: uniques([{ a: rep(n - f, n), m: AUTRES }, { a: ['0', '1'], m: 'Une longue série n\'oblige pas le hasard à continuer, ni à changer. Le résultat suivant n\'est ni impossible, ni certain.' }, { a: [rep(k, n), rep(1, k)], m: `As-tu utilisé les $${k}$ essais déjà faits ? Ils n'ont aucun effet sur le suivant : compte seulement ce qui convient et le total.` }, { a: rep(f, n - f), m: 'Tu as divisé par ce qui ne convient pas. En bas de la fraction, on compte **toutes** les issues.' }, { a: '1/2', m: 'Avoir deux résultats possibles ne veut pas dire une chance sur deux. Compte ce qui convient et le total.' }], rep(f, n))
});
},
() => {
const [LI, CO, QL, QC] = pick([
[['5e A', '5e B'], ['à pied', 'en bus', 'à vélo'], ['en 5e A', 'en 5e B'], ['vienne à pied', 'vienne en bus', 'vienne à vélo']],
[['demi-pensionnaires', 'externes'], ['chorale', 'théâtre', 'échecs'], ['demi-pensionnaire', 'externe'], ['fasse de la chorale', 'fasse du théâtre', 'fasse des échecs']],
[['5e', '4e'], ['anglais', 'espagnol', 'allemand'], ['en 5e', 'en 4e'], ['ait choisi l\'anglais', 'ait choisi l\'espagnol', 'ait choisi l\'allemand']]
]), quoi = rnd(0, 2), i = rnd(0, 1), j = rnd(0, 2), som = (l) => l.reduce((a, b) => a + b, 0);
const M = cherche(() => suite(2).map(() => suite(3).map(() => rnd(2, 14))), (m) => { const t = som(m.flat()), l = som(m[i]), c = m[0][j] + m[1][j], f = [m[i][j], l, c][quoi]; return [24, 25, 30, 40, 50].includes(t) && 2 * f !== t && l * 2 !== t && new Set(m.flat()).size > 4; });
const n = som(M.flat()), l = som(M[i]), c = M[0][j] + M[1][j], f = [M[i][j], l, c][quoi], ev = [`soit ${QL[i]} et ${QC[j]}`, `soit ${QL[i]}`, QC[j]][quoi], calc = [`$${f}$`, `$${M[i].join(' + ')} = ${f}$`, `$${M[0][j]} + ${M[1][j]} = ${f}$`][quoi];
return exo({
title: 'Un élève tiré au sort dans un tableau', skill: 'Calculer une probabilité à partir d\'un tableau à double entrée',
statement: `Un collège organise une sortie. Ce tableau donne le nombre d'élèves inscrits.${tableau([['', ...CO], ...LI.map((x, a) => [`**${x}**`, ...M[a].map((v) => `$${v}$`)])])}On tire au sort **un élève parmi tous les inscrits**. Quelle est la probabilité que cet élève ${ev} ?${IRR}`, answer: rep(f, n),
hint1: 'Combien y a-t-il d\'élèves en tout ? Quelles cases du tableau conviennent ?', hint2: `Il y a $${n}$ élèves en tout. ${['Une seule case convient', 'Une ligne entière convient', 'Une colonne entière convient'][quoi]}.`,
solution: `Chaque élève a la même chance d'être tiré.\n\n**Total.** $${M.map((x) => x.join(' + ')).join(' + ')} = ${n}$ élèves.\n\n**Élèves qui conviennent.** ${calc}.\n\nLa probabilité est $${quo(f, n)}$.`,
fautes: uniques([...(quoi === 0 ? [{ a: [rep(f, l), rep(f, c)], m: 'Tu as divisé par le total d\'une ligne ou d\'une colonne. Le tirage se fait parmi **tous** les inscrits.' }, { a: [rep(l, n), rep(c, n)], m: 'Tu as utilisé une seule des deux conditions. L\'élève doit vérifier les deux à la fois.' }] : [{ a: (quoi === 1 ? M[i] : [M[0][j], M[1][j]]).map((v) => rep(v, n)), m: 'Tu n\'as pris qu\'une case du tableau. Plusieurs cases conviennent : additionne-les.' }]), { a: rep(f, n - f), m: 'Tu as divisé par le nombre d\'élèves qui ne conviennent pas. En bas de la fraction, on compte **tous** les élèves.' }, { a: String(f), m: 'C\'est un nombre d\'élèves. Compare-le au nombre total d\'inscrits.' }, { a: rep(n - f, n), m: 'C\'est la probabilité que l\'élève ne convienne pas. Relis la question.' }], rep(f, n))
});
},
() => {
const [R, B] = pick([['rouge', 'noire'], ['verte', 'jaune'], ['bleue', 'blanche']]), [r, b, d] = cherche(() => [rnd(3, 9), rnd(3, 9), pick([[1, 0], [0, 1], [1, 1], [2, 0], [0, 2], [2, 1], [1, 2]])], ([x, y, e]) => { const f = x - e[0], n = x + y - e[0] - e[1]; return 2 * f !== n && x !== n - f && 3 * f !== n && f * (x + y) !== x * n && x !== y; }), f = r - d[0], n = r + b - d[0] - d[1], tot = r + b;
const mot = (k, c) => `$${k}$ ${pl(k, 'boule')} ${pl(k, c)}`, tirees = d.map((k, i) => k && mot(k, [R, B][i])).filter(Boolean).join(' et ');
return exo({
title: 'La boule tirée n\'est pas remise', skill: 'Calculer une probabilité quand le contenu du sac change',
statement: `Un sac contient $${r}$ boules ${R}s et $${b}$ boules ${B}s, indiscernables au toucher. On a déjà tiré ${tirees}, **sans ${d[0] + d[1] > 1 ? 'les' : 'la'} remettre** dans le sac. On tire encore une boule au hasard. Quelle est la probabilité qu'elle soit ${R} ?${IRR}`, answer: rep(f, n),
hint1: 'Le sac n\'est plus comme au départ. Que contient-il maintenant ?', hint2: `Il reste $${n}$ boules dans le sac. Combien sont ${R}s ?`,
solution: `**Le sac maintenant.** Il reste $${d[0] ? `${r} - ${d[0]} = ${f}` : f}$ ${pl(f, 'boule')} ${pl(f, R)} et $${d[1] ? `${b} - ${d[1]} = ${b - d[1]}` : b}$ ${pl(b - d[1], 'boule')} ${pl(b - d[1], B)}, soit $${n}$ boules.\n\n**La probabilité.** $${f}$ ${pl(f, 'boule convient', 'boules conviennent')} sur $${n}$ : la probabilité est $${quo(f, n)}$.`,
fautes: uniques([{ a: '1/2', m: 'Avoir deux couleurs ne veut pas dire une chance sur deux. Compte les boules de chaque couleur.' }, { a: rep(r, tot), m: 'C\'était la probabilité avec le sac de départ. Le contenu a changé : recompte les boules qui restent.' }, { a: [...(d[0] ? [rep(f, tot)] : []), ...(d[0] ? [rep(r, n)] : [])], m: 'Tu n\'as changé qu\'un des deux nombres. Recompte les boules qui conviennent **et** le total.' }, { a: rep(n - f, n), m: `C'est la probabilité d'obtenir une boule ${B}. Relis la couleur demandée.` }, { a: rep(f, n - f), m: 'Tu as comparé les deux couleurs entre elles. En bas de la fraction, on compte **toutes** les boules qui restent.' }], rep(f, n))
});
}
],
4: [
() => {
const v = rnd(0, 3), c = v % 3 ? rnd(3, 5) : 3, N = tire([3, 4, 5, 6, 7, 8, 9], c), H = tire(['rouge', 'bleu', 'vert', 'noir', 'blanc'], c), t = N.reduce((x, y) => x + y, 0), i = rnd(0, 2), min = Math.min(...N);
const [but, a, pire, faux] = [
[`au moins un jeton ${H[i]}`, t - N[i] + 1, `on tire d'abord tous les jetons qui ne sont pas ${H[i]}s : il y en a $${N.filter((x, j) => j !== i).join(' + ')} = ${t - N[i]}$`, [[N[i], `C'est le nombre de jetons ${H[i]}s. Compte plutôt ceux des autres couleurs : combien peut-on en tirer avant d'avoir un ${H[i]} ?`], [t - N[i], `Avec ce nombre de jetons, imagine que tu n'aies vraiment pas de chance. Es-tu certain d'avoir un jeton ${H[i]} ?`]]],
['deux jetons **de la même couleur**', c + 1, `les $${c}$ premiers jetons sont tous de couleurs différentes`, [[2, 'Les deux premiers jetons peuvent être de couleurs différentes. Imagine le pire des cas.'], [c, `Il y a $${c}$ couleurs. Avec ce nombre de jetons, peuvent-ils être tous différents ?`], [Math.max(...N) + 1, 'Avec ce nombre de jetons, on est certain, mais ce n\'est pas le minimum. Combien de jetons peuvent être tous de couleurs différentes ?']]],
['trois jetons **de la même couleur**', 2 * c + 1, `on tire deux jetons de chaque couleur, soit $${c} \\times 2 = ${2 * c}$ jetons`, [[3, 'Les trois premiers jetons peuvent être de couleurs différentes. Imagine le pire des cas.'], [c + 1, 'Avec ce nombre de jetons, on est certain d\'en avoir deux pareils, pas trois. Continue le raisonnement.'], [2 * c, 'Avec ce nombre de jetons, on peut en avoir deux de chaque couleur. Est-on certain d\'en avoir trois pareils ?'], [3 * c, 'Combien de jetons peut-on tirer au plus sans en avoir trois pareils ? Compare avec ta réponse.']]],
['au moins un jeton **de chaque couleur**', t - min + 1, `on tire d'abord tous les jetons des deux couleurs les plus nombreuses : il y en a $${N.slice().sort((x, y) => y - x).slice(0, 2).join(' + ')} = ${t - min}$`, [[3, 'Avec trois jetons, on peut avoir trois fois la même couleur. Imagine le pire des cas.'], [t - min, 'Avec ce nombre de jetons, une couleur peut-elle encore manquer ? Imagine que tu n\'aies vraiment pas de chance.'], [N.filter((x) => t - x + 1 !== t - min + 1).map((x) => t - x + 1), 'Ce nombre suffit pour être certain d\'avoir une des couleurs. Mais une autre peut encore manquer.']]]
][v];
return exo({
title: 'Défi : être certain du résultat', skill: 'Raisonner sur un événement certain',
statement: `Une boîte contient ${liste(N.map((x, j) => `$${x}$ jetons ${H[j]}s`))}. On tire des jetons un par un, sans regarder et sans les remettre. Combien de jetons faut-il tirer, au minimum, pour être **certain** d'avoir ${but} ?`, answer: String(a),
hint1: 'Imagine le joueur le plus malchanceux du monde. Combien de jetons peut-il tirer sans réussir ?', hint2: `Dans le pire des cas, ${pire.replace(/ ?: il y en a .*|, soit .*/, '')}. Compte ces jetons. Que se passe-t-il au jeton suivant ?`,
solution: `On imagine le pire des cas : ${pire}. À ce moment-là, on n'a pas encore réussi.\n\nMais le jeton suivant fait réussir à coup sûr. Il faut donc tirer $${a - 1} + 1 = ${a}$ jetons.\n\nAvec moins de jetons, on peut réussir, mais ce n'est pas certain.`,
fautes: uniques([...faux.map(([x, m]) => ({ a: Array.isArray(x) ? x.map(String) : String(x), m })), { a: String(t), m: 'En tirant tous les jetons, on réussit bien sûr. Mais peut-on être certain avec moins de jetons ?' }], a)
});
},
() => {
const n = pick([10, 12]), P = evenements(n), [p, q] = prenoms(2), commun = (a, b) => a.n.filter((v) => b.n.includes(v));
const [A, b, F] = cherche(() => { const a = pick(P), J = P.filter((e) => e.n.length === a.n.length && !commun(a, e).length), S = melange(P.filter((e) => e.n.length === a.n.length && commun(a, e).length && e.n.join() !== a.n.join())), D = melange(P.filter((e) => e.n.length !== a.n.length && Math.abs(e.n.length - a.n.length) < 3)); return [a, J.length ? pick(J) : null, [...S.slice(0, 2), ...D.filter((e) => !commun(a, e).length).slice(0, 1), ...D.slice(0, 1)]]; }, ([, y, f]) => y && f.length > 3 && new Set(f.map((e) => e.t)).size > 3);
return qcm({
title: 'Défi : inventer une règle équitable', skill: 'Construire un jeu équitable',
statement: `On tire au hasard une carte parmi $${n}$ cartes numérotées de $1$ à $${n}$. ${p.nom} gagne si on tire ${A.t}.\n\nOn cherche la règle ${q.de}. Les deux joueurs doivent avoir **la même probabilité** de gagner, et **jamais gagner en même temps**. Quelle règle convient ?`,
bon: `${q.nom} gagne si on tire ${net(b.t)}`, faux: melange(F).map((e) => { const c = commun(A, e); return [`${q.nom} gagne si on tire ${net(e.t)}`, c.length ? `Avec cette règle, qui gagne si on tire la carte $${c[0]}$ ? Relis la seconde condition.` : `Compte les cartes gagnantes de chaque joueur. Cette règle en donne $${e.n.length}$ à ${q.nom} : est-ce autant que pour ${p.nom} ?`]; }),
hint1: `Écris la liste des cartes qui font gagner ${p.nom}.`, hint2: `${p.nom} gagne avec $${A.n.length}$ cartes. Il en faut autant pour ${q.nom}, mais toutes différentes.`,
solution: `**Cartes gagnantes ${p.de}.** ${num(A.n)} : la probabilité est $${quo(A.n.length, n)}$.\n\n**Avec la bonne règle.** ${q.nom} gagne avec ${num(b.n)}. Il y a aussi $${b.n.length}$ cartes, et aucune n'est commune : les deux conditions sont vérifiées.\n\n${A.n.length * 2 < n ? 'Avec les cartes qui restent, personne ne gagne.' : 'Il y a donc un gagnant à chaque tirage.'}`
});
},
() => {
const m = pick([4, 5, 6, 7]), r = rnd(2, 6), k = r * (m - 2), b = r * (m - 1), v = rnd(0, 1), n = m * r, a = v ? b : n, [R, B] = pick([['rouge', 'noire'], ['verte', 'jaune'], ['bleue', 'blanche']]);
return exo({
title: 'Défi : un ajout qui change les chances', skill: 'Retrouver le contenu d\'un sac',
statement: `Un sac contient des boules ${R}s et des boules ${B}s, indiscernables au toucher. On a une chance sur $${m}$ de tirer une boule ${R}.\n\nOn ajoute $${k}$ boules ${R}s. On a maintenant une chance sur $2$ de tirer une boule ${R}.\n\nCombien y avait-il ${v ? `de boules ${B}s` : 'de boules **en tout**'} dans le sac au départ ?`, answer: String(a),
hint1: `Au départ, pour une boule ${R}, combien y a-t-il de boules ${B}s ?`, hint2: `Au départ, il y a $${m - 1}$ fois plus de boules ${B}s que de ${R}s. À la fin, il y en a autant. Combien de « paquets » l'ajout représente-t-il ?`,
solution: `**Au départ.** Une boule sur $${m}$ est ${R} : pour $1$ part de ${R}s, il y a $${m - 1}$ parts de ${B}s.\n\n**À la fin.** Il y a autant de boules ${R}s que de ${B}s, donc $${m - 1}$ parts de ${R}s. On a ajouté $${m - 1} - 1 = ${m - 2}$ parts.\n\n**Une part.** Ces $${m - 2}$ parts font $${k}$ boules, donc une part fait $${k} \\div ${m - 2} = ${r}$ boules.\n\nAu départ, il y avait $${r}$ boules ${R}s et $${m - 1} \\times ${r} = ${b}$ boules ${B}s, soit $${n}$ boules en tout. La réponse est donc $${a}$.\n\n**Vérification.** $${frac(r, n)} = ${fr(1, m)}$, puis $${frac(r + k, n + k)} = ${fr(1, 2)}$.`,
fautes: uniques([{ a: String(r), m: `C'est le nombre de boules ${R}s au départ. Relis ce qui est demandé.` }, { a: String(v ? n : b), m: v ? `C'est le nombre total de boules au départ. On demande les boules ${B}s.` : `C'est le nombre de boules ${B}s. On demande toutes les boules du départ.` }, { a: String(n + k), m: 'C\'est le nombre de boules **après** l\'ajout. On demande le sac de départ.' }, { a: String(k), m: `C'est le nombre de boules ajoutées. Vérifie avec ta réponse : a-t-on une chance sur $${m}$ au départ ?` }, { a: String(k * m), m: `As-tu pris les boules ajoutées pour les boules ${R}s du départ ? Vérifie la seconde information avec ta réponse.` }], a)
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["5D2"] = "0fbc98";
