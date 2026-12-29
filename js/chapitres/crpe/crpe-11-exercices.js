// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/generators6e.js, js/crpeGenerators.js, js/complementsCrpe.js, js/complementsCrpeB.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generateAlgo(tier = 1, mastery = 0) {
return this._h3a_run('Algo', tier, mastery, {
1: ['L', 'var1', 'move1', 'cond1'],
2: ['L', 'poly2', 'syr2'],
3: ['L', 'loop3', 'cnt3', 'fib3'],
4: ['L', 'while4', 'prog4', 'cmp4']
});
},
generate5A1(tier = 1, mastery = 0) {
return this._h5_run('5A1', tier, mastery);
},
generate4A1(tier = 1, mastery = 0) {
return this._h4_run('4A1', tier, mastery);
},
_h4_cfg4A1() {
const VAR = 'Une variable contient une valeur ; « mettre [V] à … » remplace cette valeur, « ajouter … à [V] » l\'augmente. Les instructions s\'exécutent dans l\'ordre, de haut en bas.';
const SI = 'Instruction « si … alors … sinon … » : si la condition est vraie, seul le bloc « alors » est exécuté ; sinon, seul le bloc « sinon ».';
return {
bw: [2, 2, 2, 2],
h2: VAR,
patch: [
[/Programme de calcul Scratch avec variables/, { h1: 'Suis les instructions dans l\'ordre en notant la valeur des variables après chaque ligne.', h2: `${VAR} Ici, la multiplication est faite avant l'ajout car elle est écrite avant dans le script.` }],
[/Affectation d'une variable/, { h1: 'La variable a une valeur de départ, puis l\'instruction « ajouter » modifie cette valeur.', h2: VAR }],
[/Test conditionnel Si/, { h1: 'Compare la valeur de la variable au nombre de la condition : la condition est-elle vraie ou fausse ?', h2: SI }],
[/nombre relatif/, { h1: 'Exécute les deux instructions dans l\'ordre, en commençant par la multiplication. Regarde bien le signe du nombre choisi.', h2: `${VAR} Règle des signes : le produit de deux nombres de signes contraires est négatif.` }],
[/Retrouver le nombre de départ/, { h1: 'Remonte le script en partant du résultat : chaque instruction est remplacée par l\'opération inverse, dans l\'ordre inverse.', h2: 'L\'opération inverse de « multiplier par $k$ » est « diviser par $k$ » ; celle de « ajouter $a$ » est « soustraire $a$ ».' }],
[/variable et condition/, { h1: 'Teste la condition avec la valeur donnée, puis effectue uniquement le calcul de la branche correspondante.', h2: SI }],
[/mise au carré/, { h1: 'Exécute les instructions dans l\'ordre : la mise au carré porte sur la nouvelle valeur de x.', h2: `${VAR} Mettre au carré : $x \\times x$.` }],
[/Boucle répéter jusqu'à/, { h1: 'Note la valeur du compteur après chaque tour et arrête-toi dès que la condition devient vraie.', h2: 'Boucle « répéter jusqu\'à ce que condition » : la condition est testée avant chaque tour ; dès qu\'elle est vraie, la boucle s\'arrête.' }]
]
};
},
_h4_base4A1(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
if (Math.random() < 0.5) {
const x = this.randInt(2, 24);
const m = this.randInt(2, 9);
const a = this.randInt(3, 35);
const res = x * m + a;
return {
chapterId: '4A1',
tier: 1,
title: "Programme de calcul Scratch avec variables (4ème)",
statement: `On donne le script Scratch suivant :\n\`\`\`text\nquand drapeau cliqué\ndemander [Choisir un nombre] et attendre\nmettre [N] à réponse\nmettre [R] à (N * ${m})\nmettre [R] à (R + ${a})\ndire (R)\n\`\`\`\n**Si le nombre entré au départ est $${x}$, quel résultat affiche le lutin ?**`,
type: "exact",
answer: String(res),
hint1: `Évalue les variables dans l'ordre : d'abord $N = ${x}$, puis $R = ${x} \\times ${m}$, puis ajoute $${a}$.`,
hint2: `Étape 1 : $${x} \\times ${m} = ${x * m}$. Étape 2 : $${x * m} + ${a} = ${res}$.`,
solution: `$$R = (${x} \\times ${m}) + ${a} = ${x * m} + ${a} = ${res}$$`
};
}
const init = this.randInt(5, 60);
const add = this.randInt(4, 35);
return {
chapterId: '4A1',
tier: 1,
title: "Affectation d'une variable dans Scratch (4ème)",
statement: `Un script contient : « mettre V à ${init} », puis « ajouter ${add} à V ».\n**Quelle est la valeur finale de la variable V ?**`,
type: "exact",
answer: String(init + add),
hint1: `La variable commence à ${init} et augmente de ${add}.`,
hint2: `Calcul simple : $${init} + ${add} = ${init + add}$.`,
solution: `$$V = ${init} + ${add} = ${init + add}$$`
};
} else if (t === 2) {
if (Math.random() < 0.5) {
const x = this.randChoice([-24, -18, -13, -9, -5, -2, 2, 3, 7, 11, 16, 23]);
const a = this.randInt(2, 12);
const b = this.randInt(3, 35);
const res = (x * a) - b;
return {
chapterId: '4A1',
tier: 2,
title: "Programme de calcul Scratch avec un nombre relatif (4ème)",
statement: `Un script Scratch contient :\n\`\`\`text\nquand drapeau cliqué\ndemander [Choisir un nombre] et attendre\nmettre [X] à réponse\nmettre [Résultat] à (X * ${a})\nmettre [Résultat] à (Résultat - ${b})\ndire (Résultat)\n\`\`\`\n**Si l'on choisit le nombre relatif $${x}$ au départ, quel est le résultat final ?**`,
type: "exact",
answer: String(res),
hint1: `Multiplie d'abord $${x}$ par $${a}$ (attention à la règle des signes !), puis soustrais $${b}$.`,
hint2: `Étape 1 : $${x} \\times ${a} = ${x * a}$. Étape 2 : $${x * a} - ${b} = ${res}$.`,
solution: `$$(${x} \\times ${a}) - ${b} = ${x * a} - ${b} = ${res}$$`
};
}
const limit = this.randInt(8, 45);
const n = this.randInt(3, limit + 18);
const thenValue = this.randInt(12, 90);
const autre = this.randInt(2, 55), elseValue = autre === thenValue ? autre + 1 : autre;
const result = n > limit ? thenValue : elseValue;
return {
chapterId: '4A1',
tier: 2,
title: "Test conditionnel Si / Sinon dans Scratch (4ème)",
statement: `Bloc Scratch : « Si N > ${limit} alors mettre R à ${thenValue} sinon mettre R à ${elseValue} ».\nSi la variable N vaut $${n}$, quelle sera la valeur de R ?`,
type: "exact",
answer: String(result),
hint1: `Teste la condition $${n} > ${limit}$, puis choisis la valeur de R dans la branche exécutée.`,
hint2: `Comme $${n} ${n > limit ? '>' : '\\le'} ${limit}$, c'est la branche « ${n > limit ? 'alors' : 'sinon'} » qui s'exécute.`,
solution: `Comme $${n} ${n > limit ? '>' : '\\le'} ${limit}$, la branche ${n > limit ? '« alors »' : '« sinon »'} s'exécute et $R = ${result}$.`
};
} else if (t === 3) {
if (Math.random() < 0.5) {
const start = this.randChoice([-18, -11, -7, -4, -2, 2, 3, 6, 9, 14, 21]);
const a = this.randInt(2, 9);
const b = this.randInt(2, 30);
const finalVal = (start + b) * a;
return {
chapterId: '4A1',
tier: 3,
title: "Retrouver le nombre de départ avec Scratch (4ème)",
statement: `On considère ce script Scratch :\n\`\`\`text\nquand drapeau cliqué\ndemander [Choisir un nombre] et attendre\nmettre [x] à réponse\nmettre [x] à (x + ${b})\nmettre [x] à (x * ${a})\ndire (x)\n\`\`\`\nLe lutin annonce le résultat final : **$${finalVal}$**.\n**Quel nombre $x$ avait été choisi au départ ?**`,
type: "exact",
answer: String(start),
hint1: `Remonte les étapes à l'envers : commence par diviser $${finalVal}$ par $${a}$, puis soustrais $${b}$.`,
hint2: `$(${finalVal} \\div ${a}) - ${b} = ${finalVal / a} - ${b} = ${start}$.`,
solution: `En remontant à l'envers : on divise d'abord par $${a}$ ($${finalVal} \\div ${a} = ${finalVal / a}$), puis on soustrait $${b}$ ($${finalVal / a} - ${b} = ${start}$). Le nombre de départ était bien **$${start}$**.`
};
}
const x = this.randInt(-18, 28);
const threshold = this.randInt(-8, 14);
const multiplier = this.randInt(2, 9);
const increment = this.randInt(6, 35);
const result = x > threshold ? multiplier * x : x + increment;
return {
chapterId: '4A1',
tier: 3,
title: "Programme avec variable et condition (4ème)",
statement: `Un script demande un nombre $x$. Si $x > ${threshold}$, il affiche $${multiplier} \\times x$, sinon il affiche $x + ${increment}$.\nPour $x = ${x}$, qu'affiche le lutin ?`,
type: "exact",
answer: String(result),
hint1: `Teste la condition $${x} > ${threshold}$ pour déterminer la branche à suivre.`,
hint2: x > threshold ? `La condition est vraie : calcule $${multiplier} \\times ${x} = ${result}$.` : `La condition est fausse : calcule $${x} + ${increment} = ${result}$.`,
solution: `La condition $${x} > ${threshold}$ est ${x > threshold ? 'vraie' : 'fausse'} ; le lutin affiche ${x > threshold ? `$${multiplier} \\times ${x < 0 ? `(${x})` : x} = ${result}$` : `$${x} + ${increment} = ${result}$`}.`
};
} else {
if (Math.random() < 0.5) {
const x = this.randInt(2, 28);
const a = this.randInt(1, 18);
const res = (x + a) * (x + a);
return {
chapterId: '4A1',
tier: 4,
title: "Défi Scratch : Programme avec mise au carré (4ème)",
statement: `Script Scratch :\n\`\`\`text\nquand drapeau cliqué\ndemander [Choisir un nombre] et attendre\nmettre [x] à réponse\nmettre [x] à (x + ${a})\nmettre [x] à (x * x)\ndire (x)\n\`\`\`\n**Si le nombre choisi au départ est $${x}$, quel résultat affiche le lutin ?**`,
type: "exact",
answer: String(res),
hint1: `Calcule d'abord $(x + ${a})$ avec $x = ${x}$, puis élève ce résultat au carré.`,
hint2: `$${x} + ${a} = ${x + a}$, puis $(${x + a})^2 = ${res}$.`,
solution: `Étape 1 : $${x} + ${a} = ${x + a}$. Étape 2 : $(${x + a})^2 = ${res}$.`
};
}
const pas = this.randInt(3, 16);
const seuil = this.randInt(18, 95);
let val = 0;
while (!(val > seuil)) {
val += pas;
}
return {
chapterId: '4A1',
tier: 4,
title: "Pour aller plus loin : Boucle répéter jusqu'à dans Scratch (4ème)",
statement: `**Pour aller plus loin** (boucle « répéter jusqu'à ce que », travaillée en 3e).\nCompteur démarre à 0. Script : « répéter jusqu'à ce que Compteur > ${seuil} : ajouter ${pas} à Compteur ».\nQuelle est la valeur finale de Compteur ?`,
type: "exact",
answer: String(val),
hint1: "La boucle s'arrête dès que Compteur dépasse strictement " + seuil + ".",
hint2: `À chaque tour, on ajoute ${pas} au compteur jusqu'à dépasser ${seuil}.`,
solution: `Compteur augmente de ${pas} en ${pas} jusqu'à dépasser ${seuil} : valeur finale = ${val}.`
};
}
},
_h4_fams4A1(t) {
const Q = o => this._h4_Q('4A1', t, o);
const code = lines => `\n\`\`\`text\n${lines.join('\n')}\n\`\`\`\n`;
const VAR = 'Une **variable** est une « boîte » qui contient une valeur. L\'instruction « mettre [V] à … » remplace son contenu ; « ajouter … à [V] » augmente son contenu. Les instructions s\'exécutent dans l\'ordre, de haut en bas.';
const SI = 'Instruction conditionnelle « si … alors … sinon … » : on teste la condition ; si elle est vraie, seules les instructions du bloc « alors » s\'exécutent, sinon seules celles du bloc « sinon ».';
const BOUCLE = 'Boucle « répéter $n$ fois » : les instructions du bloc sont exécutées $n$ fois de suite.';
const JUSQUA = 'Boucle « répéter jusqu\'à ce que condition » : la condition est testée avant chaque tour ; dès qu\'elle est vraie, on sort de la boucle.';
const PAL = '**Pour aller plus loin** (boucle « répéter jusqu\'à ce que », travaillée en 3e).\n';
const TOUCHES = ['espace', 'flèche droite', 'flèche gauche', 'flèche haut', 'flèche bas', 'a', 'j', 'p'];
const chapeauT = k => `quand la touche [${k}] est pressée`;
const CLIC = 'quand ce lutin est cliqué', DRAPEAU = 'quand drapeau cliqué';
const bl = s => '`' + s + '`';
const melange = blocs => {
const ord = this.shuffle(blocs.map((_, i) => i)), L = {};
ord.forEach((b, pos) => { L[b] = 'ABCDEFGH'[pos]; });
return { L, liste: ord.map((b, pos) => `Bloc ${'ABCDEFGH'[pos]} : ${blocs[b]}`) };
};
const T = {
1: [
() => {
const a = this.randInt(2, 15), b = this.randInt(2, 9), c = this.randInt(2, 5);
const B = a + b, A2 = B * c;
return Q({
title: 'Suivre des affectations successives',
statement: `On exécute le script suivant :${code(['quand drapeau cliqué', `mettre [A] à ${a}`, `mettre [B] à (A + ${b})`, `mettre [A] à (B * ${c})`, 'dire (A)'])}**Quelle valeur le lutin dit-il ?**`,
answer: String(A2),
hint1: 'Fais un tableau avec une colonne par variable et note leur contenu après chaque instruction : attention, la dernière affectation remplace l\'ancienne valeur de A.',
hint2: VAR,
solution: `| Instruction | A | B |\n|---|---|---|\n| mettre A à ${a} | ${a} | — |\n| mettre B à A + ${b} | ${a} | ${B} |\n| mettre A à B * ${c} | ${A2} | ${B} |\n\n**Conclusion :** le lutin dit $${A2}$ (l'ancienne valeur $${a}$ de A a été remplacée).`,
_v: { k: '4A1.affect', a, b, c }
});
},
() => {
const L = this.randInt(5, 30), n = this.randInt(1, 40), p = this.randInt(2, 9), m = this.randInt(2, 9);
const r = n > L ? n - p : n + m;
return Q({
title: 'Exécuter une instruction conditionnelle',
statement: `On exécute le script suivant avec la réponse $${n}$ :${code(['quand drapeau cliqué', 'demander [Choisis un nombre] et attendre', 'mettre [N] à réponse', `si (N > ${L}) alors`, `    mettre [N] à (N - ${p})`, 'sinon', `    mettre [N] à (N + ${m})`, 'dire (N)'])}**Quelle valeur le lutin dit-il ?**`,
answer: String(r),
hint1: `Commence par décider si la condition « $N > ${L}$ » est vraie ou fausse pour $N = ${n}$ ; une seule des deux branches est exécutée.`,
hint2: SI,
solution: `La condition $${n} > ${L}$ est **${n > L ? 'vraie' : 'fausse'}** : on exécute la branche « ${n > L ? 'alors' : 'sinon'} ».\n$$N = ${n} ${n > L ? `- ${p}` : `+ ${m}`} = ${r}$$\n**Conclusion :** le lutin dit $${r}$.`,
_v: { k: '4A1.si', L, n, p, m }
});
},
() => {
const m = this.randInt(2, 9), a = this.randInt(2, 9), mulFirst = this.randChoice([true, false]);
const blocs = ['demander [Choisis un nombre] et attendre', 'mettre [N] à réponse', `mettre [N] à (N * ${m})`, `ajouter ${a} à [N]`, 'dire (N)'];
const { L, liste } = melange(blocs);
const seq = s => s.map(i => L[i]).join(', ');
const [c1, c2] = mulFirst ? [2, 3] : [3, 2];
const consigne = mulFirst ? `multiplie ce nombre par $${m}$, ajoute $${a}$ au résultat` : `ajoute $${a}$ à ce nombre, multiplie le résultat par $${m}$`;
return this._h4_mcq('4A1', t, {
title: 'Remettre des blocs dans l\'ordre',
statement: `Léa veut un script qui demande un nombre, ${consigne}, puis dit le résultat. Ses blocs sont mélangés :${code(liste)}**Dans quel ordre faut-il les placer sous le bloc « quand drapeau cliqué » ?**`,
hint1: 'Cherche d\'abord le bloc qui doit venir en premier : le bloc « réponse » n\'a de valeur qu\'une fois la question posée. Suis ensuite la consigne dans l\'ordre.',
hint2: `Le bloc ${L[0]} vient en premier et le bloc ${L[4]} en dernier. Il reste à placer les calculs dans l'ordre de la consigne.`,
solution: `Le script correct est :${code([DRAPEAU, ...[0, 1, c1, c2, 4].map(i => blocs[i])])}On pose d'abord la question (bloc ${L[0]}), puis on range la réponse dans N (bloc ${L[1]}). Les calculs se font dans l'ordre de la consigne (blocs ${L[c1]} puis ${L[c2]}). Le lutin ne dit le résultat qu'à la fin (bloc ${L[4]}).\n**Conclusion :** l'ordre est ${seq([0, 1, c1, c2, 4])}.`,
_v: { k: '4A1.ordre', L, mulFirst }
}, seq([0, 1, c1, c2, 4]), [seq([0, 1, c2, c1, 4]), seq([1, 0, c1, c2, 4]), seq([0, 1, 4, c1, c2])]);
},
() => {
const s0 = this.randInt(3, 20), a = this.randInt(2, 15), k = this.randInt(2, 5), g = this.randChoice(['add', 'mul', 'set']);
const cible = g === 'add' ? s0 + a : g === 'mul' ? s0 * k : s0 + this.randInt(2, 20);
const [good, ...bad] = g === 'add'
? [`ajouter ${a} à [score]`, `mettre [score] à ${a}`, `ajouter ${cible} à [score]`, `mettre [score] à (score - ${a})`]
: g === 'mul'
? [`mettre [score] à (score * ${k})`, `ajouter ${k} à [score]`, `mettre [score] à ${k}`, `ajouter ${cible} à [score]`]
: [`mettre [score] à ${cible}`, `ajouter ${cible} à [score]`, `mettre [score] à (score + ${cible})`, `mettre [score] à (score - ${cible})`];
const bilan = g === 'add' ? `$${s0} + ${a} = ${cible}$` : g === 'mul' ? `$${s0} \\times ${k} = ${cible}$` : `$${cible}$, quelle que soit la valeur précédente`;
return this._h4_mcq('4A1', t, {
title: 'Compléter un script avec le bon bloc',
statement: `On veut que le lutin dise $${cible}$. Il manque un bloc dans ce script :${code([DRAPEAU, `mettre [score] à ${s0}`, '???', 'dire (score)'])}**Quel bloc faut-il mettre à la place de « ??? » ?**`,
hint1: 'Note la valeur de score juste avant le bloc manquant, puis celle qu\'elle doit avoir juste après : quelle instruction fait passer de l\'une à l\'autre ?',
hint2: `score vaut $${s0}$ et doit valoir $${cible}$. Rappel : « mettre … à » remplace la valeur, alors que « ajouter … à » l'augmente.`,
solution: `Avant le bloc manquant, score vaut $${s0}$. Avec ${bl(good)}, score vaut ${bilan}, ce qui est la valeur voulue.\n**Conclusion :** il faut choisir ce bloc.`,
_v: { k: '4A1.bloc', s0, cible, opts: [good, ...bad] }
}, good, bad);
}
],
2: [
() => {
const x = this.randInt(5, 60);
const r = x % 2 === 0 ? x / 2 : 3 * x + 1;
return Q({
title: 'Condition avec un reste (pair ou impair)',
statement: `On exécute ce script avec la réponse $${x}$ :${code(['quand drapeau cliqué', 'demander [Choisis un entier] et attendre', 'mettre [x] à réponse', 'si ((x modulo 2) = 0) alors', '    mettre [x] à (x / 2)', 'sinon', '    mettre [x] à ((3 * x) + 1)', 'dire (x)'])}**Quelle valeur le lutin dit-il ?** (« x modulo 2 » est le reste de la division euclidienne de x par 2.)`,
answer: String(r),
hint1: `Calcule le reste de la division de $${x}$ par 2 : la condition teste si ce reste est nul, c'est-à-dire si le nombre est pair.`,
hint2: SI,
solution: `Le reste de la division de $${x}$ par 2 est $${x % 2}$, donc la condition est **${x % 2 === 0 ? 'vraie' : 'fausse'}** (${x} est ${x % 2 === 0 ? 'pair' : 'impair'}).\n$$x = ${x % 2 === 0 ? `${x} \\div 2` : `3 \\times ${x} + 1`} = ${r}$$\n**Conclusion :** le lutin dit $${r}$.`,
_v: { k: '4A1.mod', x }
});
},
() => {
const s0 = this.randInt(0, 20), a = this.randInt(2, 12), n = this.randInt(3, 9);
return Q({
title: 'Boucle « répéter n fois » et variable',
statement: `On exécute le script suivant :${code(['quand drapeau cliqué', `mettre [S] à ${s0}`, `répéter ${n} fois`, `    ajouter ${a} à [S]`, 'dire (S)'])}**Quelle valeur le lutin dit-il ?**`,
answer: String(s0 + n * a),
hint1: `La variable part de $${s0}$ et l'instruction de la boucle est exécutée $${n}$ fois : de combien augmente S au total ?`,
hint2: `${BOUCLE} ${VAR}`,
solution: `S vaut $${s0}$ au départ, puis augmente de $${a}$ à chacun des $${n}$ tours.\n$$S = ${s0} + ${n} \\times ${a} = ${s0 + n * a}$$\n**Conclusion :** le lutin dit $${s0 + n * a}$.`,
_v: { k: '4A1.rep', s0, a, n }
});
},
() => {
const ks = this.shuffle(TOUCHES).slice(0, 2), ev = this.randChoice(['t', 't', 't', 'l', 'd']);
const act = this.randChoice(['dise « Bonjour ! »', 'avance de $10$ pas', 'ajoute $1$ à la variable score', 'change de costume']);
const moment = ev === 't' ? `chaque fois qu'on appuie sur la touche « ${ks[0]} »` : ev === 'l' ? 'chaque fois qu\'on clique sur lui' : 'au lancement du programme, quand on clique sur le drapeau vert';
const good = ev === 't' ? chapeauT(ks[0]) : ev === 'l' ? CLIC : DRAPEAU;
const bad = ev === 't' ? [chapeauT(ks[1]), CLIC, DRAPEAU] : ev === 'l' ? [DRAPEAU, chapeauT(ks[0]), chapeauT(ks[1])] : [CLIC, chapeauT(ks[0]), chapeauT(ks[1])];
return this._h4_mcq('4A1', t, {
title: 'Choisir l\'événement qui lance un script',
statement: `On veut que le lutin ${act} ${moment}.\n**Quel bloc faut-il placer tout en haut du script ?**`,
hint1: 'Repère dans la consigne l\'action qui doit lancer le script : c\'est elle qui détermine le bloc placé tout en haut.',
hint2: ev === 't' ? 'Ici, le script démarre avec un appui sur une touche : le bloc doit nommer exactement cette touche.' : ev === 'l' ? 'Ici, le script démarre quand on agit avec la souris sur le lutin lui-même.' : 'Ici, le script démarre au tout début du programme, avant toute action sur le clavier ou sur le lutin.',
solution: `Le script doit démarrer ${ev === 'l' ? 'chaque fois qu\'on clique sur le lutin' : moment}. Le bloc qui correspond est ${bl(good)}.\nLes autres blocs lanceraient le script à un autre moment.\n**Conclusion :** il faut placer ce bloc en haut du script.`,
_v: { k: '4A1.chapeau', ev, key: ks[0] }
}, good, bad);
},
() => {
const [kA, kB] = this.shuffle(TOUCHES).slice(0, 2);
const s0 = this.randInt(0, 12), g = this.randInt(2, 9), p = this.randInt(1, 5), mode = this.randChoice(['reset', 'moins']), n = this.randInt(5, 8);
let seq, vals;
do {
seq = Array.from({ length: n }, () => this.randChoice(['A', 'A', 'B']));
vals = [s0];
seq.forEach(c => { const v = vals[vals.length - 1]; vals.push(c === 'A' ? v + g : mode === 'reset' ? 0 : v - p); });
} while (!seq.includes('B') || [s0, vals[1]].some(v => Math.abs(v) === Math.abs(vals[n])));
const nom = c => (c === 'A' ? kA : kB);
return Q({
title: 'Scripts déclenchés par des touches',
statement: `Un lutin possède ces trois scripts :${code([DRAPEAU, `mettre [score] à ${s0}`, '', chapeauT(kA), `ajouter ${g} à [score]`, '', chapeauT(kB), mode === 'reset' ? 'mettre [score] à 0' : `ajouter -${p} à [score]`])}On clique sur le drapeau vert, puis on appuie successivement sur les touches : ${seq.map(c => `« ${nom(c)} »`).join(', ')}.\n**Quelle est la valeur finale de score ?**`,
answer: String(vals[n]),
hint1: 'Chaque appui sur une touche lance une fois le script de cette touche. Note la valeur de score après chaque appui.',
hint2: `Le drapeau met score à $${s0}$. Après le premier appui (« ${nom(seq[0])} »), score vaut $${vals[1]}$.`,
solution: `| Action | score |\n|---|---|\n| Drapeau | $${s0}$ |\n${seq.map((c, i) => `| « ${nom(c)} » | $${vals[i + 1]}$ |`).join('\n')}\n\n**Conclusion :** la valeur finale de score est $${vals[n]}$.`,
_v: { k: '4A1.clavier', s0, g, p, mode, seq }
});
},
() => {
const L = this.randInt(8, 25), mode = this.randChoice(['gt', 'lt', 'eq']);
const desc = { gt: 'strictement supérieur à', lt: 'strictement inférieur à', eq: 'égal à' }[mode];
const [good, ...bad] = mode === 'gt' ? [`N > ${L}`, `N < ${L}`, `N = ${L}`, `N > ${L - 1}`]
: mode === 'lt' ? [`N < ${L}`, `N > ${L}`, `N = ${L}`, `N < ${L + 1}`]
: [`N = ${L}`, `N > ${L}`, `N < ${L}`, `N > ${L - 1}`];
const attendu = x => (mode === 'gt' ? x > L : mode === 'lt' ? x < L : x === L);
return this._h4_mcq('4A1', t, {
title: 'Compléter une condition',
statement: `Le lutin doit dire « Oui » si le nombre choisi est ${desc} $${L}$, et « Non » sinon. Il manque la condition :${code([DRAPEAU, 'demander [Choisis un nombre] et attendre', 'mettre [N] à réponse', 'si (???) alors', '    dire [Oui]', 'sinon', '    dire [Non]'])}**Quelle condition faut-il écrire à la place de « ??? » ?**`,
hint1: 'Teste chaque condition avec un nombre plus petit que le seuil, avec le seuil lui-même, puis avec un nombre plus grand.',
hint2: mode === 'eq' ? `Si le nombre choisi vaut exactement $${L}$, la condition doit être vraie ; pour tout autre nombre, elle doit être fausse.` : `Si le nombre choisi vaut exactement $${L}$, le lutin doit dire « Non » : la condition doit donc être fausse dans ce cas.`,
solution: `On regarde ce que le lutin doit dire pour trois nombres :\n\n| Nombre choisi | Le lutin doit dire |\n|---|---|\n${[L - 1, L, L + 1].map(x => `| $${x}$ | ${attendu(x) ? 'Oui' : 'Non'} |`).join('\n')}\n\nSeule la condition ${bl(good)} est vraie exactement pour les nombres qui doivent donner « Oui ».\n**Conclusion :** il faut écrire cette condition.`,
_v: { k: '4A1.cond', L, mode, opts: [good, ...bad] }
}, good, bad);
}
],
3: [
() => {
const n = this.randInt(4, 7), d = this.randInt(0, 5), p = this.randInt(1, 4), V = Array.from({ length: n }, (_, k) => d + p * (k + 1));
const S = V.reduce((u, v) => u + v, 0);
return Q({
title: 'Boucle avec deux variables',
statement: `On exécute le script suivant :${code(['quand drapeau cliqué', `mettre [i] à ${d}`, 'mettre [S] à 0', `répéter ${n} fois`, `    ajouter ${p} à [i]`, '    ajouter i à [S]', 'dire (S)'])}**Quelle valeur le lutin dit-il ?**`,
answer: String(S),
hint1: `Fais un tableau des valeurs de i et de S à la fin de chaque tour de boucle : au premier tour, i devient ${d + p}, puis on l'ajoute à S.`,
hint2: `${BOUCLE} Dans une boucle, une variable peut servir de compteur (i) et une autre d'accumulateur (S).`,
solution: `À chaque tour, i augmente de ${p}, puis on ajoute sa nouvelle valeur à S : S reçoit successivement $${V.join('$, $')}$.\n$$S = ${V.join(' + ')} = ${S}$$\n**Conclusion :** le lutin dit $${S}$.`,
_v: { k: '4A1.somme', n, d, p }
});
},
() => {
const k = this.randInt(2, 5), a = this.randInt(2, 9), N = this.randInt(2, 15);
const expected = (N + a) * k, got = N + a * k;
return Q({
title: 'Déboguer un programme de calcul',
statement: `Léo veut un script qui calcule « le ${k === 2 ? 'double' : k === 3 ? 'triple' : k === 4 ? 'quadruple' : 'quintuple'} de la somme du nombre choisi et de $${a}$ ». Il écrit :${code(['quand drapeau cliqué', 'demander [Choisis un nombre] et attendre', `mettre [R] à (réponse + (${a} * ${k}))`, 'dire (R)'])}Le script ne donne pas le bon résultat.\n**Pour la réponse $${N}$, de combien le résultat affiché est-il inférieur au résultat attendu ?**`,
answer: String(expected - got),
hint1: 'Regarde comment les blocs sont emboîtés : dans Scratch, le bloc le plus à l\'intérieur est calculé en premier. Calcule ce que le script dit réellement, puis le résultat attendu, et compare.',
hint2: 'Dans le script de Léo, le produit est à l\'intérieur du bloc d\'addition : il est donc calculé en premier. Pour multiplier une somme, c\'est le bloc d\'addition qu\'il faut placer à l\'intérieur du bloc de multiplication, ce qui correspond à $(a + b) \\times k$.',
solution: `Dans Scratch, l'ordre des calculs est donné par l'emboîtement des blocs : le bloc le plus à l'intérieur est calculé en premier.\n**Étape 1 (script de Léo).** Le produit est à l'intérieur de l'addition : $${N} + (${a} \\times ${k}) = ${N} + ${a * k} = ${got}$.\n**Étape 2 (résultat attendu).** $(${N} + ${a}) \\times ${k} = ${N + a} \\times ${k} = ${expected}$.\n**Étape 3.** $${expected} - ${got} = ${expected - got}$.\n**Correction du bug :** il faut emboîter l'addition dans la multiplication : ${bl(`mettre [R] à ((réponse + ${a}) * ${k})`)}.\n**Conclusion :** le résultat affiché est inférieur de $${expected - got}$.`,
_v: { k: '4A1.bug', N, a, k2: k }
});
},
() => {
const n = this.randChoice([3, 5, 6, 8, 9, 10, 12]), c = this.randChoice([40, 50, 60, 80, 100]), ext = 360 / n, inter = 180 - ext;
const ev = this.randChoice([DRAPEAU, chapeauT('espace'), CLIC]);
return this._h4_mcq('4A1', t, {
title: 'Compléter un script de tracé',
statement: `Ce script doit tracer un polygone régulier à $${n}$ côtés, mais il y manque une valeur :${code([ev, 'stylo en position d\'écriture', `répéter ${n} fois`, `    avancer de ${c} pas`, '    tourner à droite de ??? degrés'])}**Quel nombre faut-il écrire à la place de « ??? » ?**`,
hint1: 'En parcourant tout le polygone, le lutin effectue exactement un tour complet sur lui-même.',
hint2: `Il tourne $${n}$ fois du même angle, et la somme de ces rotations vaut $360^\\circ$. Attention : ce n'est pas l'angle intérieur du polygone.`,
solution: `À chaque sommet, le lutin tourne de l'angle extérieur du polygone, et ses $${n}$ rotations font un tour complet :\n$$360 \\div ${n} = ${ext}$$\nL'angle intérieur vaut $180 - ${ext} = ${inter}$ degrés, mais ce n'est pas de cet angle que tourne le lutin.\n**Conclusion :** il faut écrire $${ext}$.`,
_v: { k: '4A1.angle', n }
}, String(ext), [String(inter), '360', '180']);
},
() => {
const sc = this.randChoice(['init', 'emboit', 'cond', 'angle']), nom = this.randChoice(['Noé', 'Inès', 'Théo', 'Lina']);
let statement, good, bad, h2, sol, v;
if (sc === 'init') {
const n = this.randInt(3, 9), a = n + this.randInt(1, 6);
statement = `${nom} veut que le lutin dise le produit $${n} \\times ${a}$, c'est-à-dire $${n * a}$. Voici le script écrit :${code([DRAPEAU, `répéter ${n} fois`, '    mettre [S] à 0', `    ajouter ${a} à [S]`, 'dire (S)'])}Le lutin dit $${a}$.`;
good = 'Placer le bloc « mettre [S] à 0 » avant la boucle';
bad = [`Remplacer « ajouter ${a} à [S] » par « mettre [S] à ${a} »`, 'Placer le bloc « dire (S) » dans la boucle', `Remplacer « répéter ${n} fois » par « répéter ${a} fois »`];
h2 = 'Regarde la valeur de S juste avant l\'ajout, à chaque tour : ce qui a été accumulé aux tours précédents est-il conservé ?';
sol = `À chaque tour, le bloc ${bl('mettre [S] à 0')} efface ce qui a été accumulé : S ne dépasse jamais $${a}$. Il faut initialiser S une seule fois, avant la boucle :${code([DRAPEAU, 'mettre [S] à 0', `répéter ${n} fois`, `    ajouter ${a} à [S]`, 'dire (S)'])}Le lutin dit alors $${n} \\times ${a} = ${n * a}$.`;
v = { n, a };
} else if (sc === 'emboit') {
const k = this.randInt(2, 5), a = this.randChoice([2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== k));
statement = `${nom} veut un script qui calcule le ${k === 2 ? 'double' : k === 3 ? 'triple' : k === 4 ? 'quadruple' : 'quintuple'} de la somme du nombre choisi et de $${a}$. Voici le script écrit :${code([DRAPEAU, 'demander [Choisis un nombre] et attendre', `mettre [R] à (réponse + (${a} * ${k}))`, 'dire (R)'])}Le résultat n'est pas le bon.`;
good = `Écrire « mettre [R] à ((réponse + ${a}) * ${k}) »`;
bad = [`Écrire « mettre [R] à ((réponse + ${k}) * ${a}) »`, `Écrire « mettre [R] à ((réponse * ${a}) + ${k}) »`, `Écrire « mettre [R] à (réponse + (${k} * ${a})) »`];
h2 = 'Dans Scratch, le bloc le plus à l\'intérieur est calculé en premier. D\'après la consigne, quelle opération doit être effectuée en premier ?';
sol = `D'après la consigne, il faut d'abord calculer la somme, puis la multiplier : le bloc d'addition doit se trouver à l'intérieur du bloc de multiplication. Dans le script écrit, c'est le produit qui est à l'intérieur.${code([`mettre [R] à ((réponse + ${a}) * ${k})`])}`;
v = { k2: k, a };
} else if (sc === 'cond') {
const L = this.randInt(8, 25);
statement = `${nom} veut que le lutin dise « Gagné » si le nombre choisi est strictement supérieur à $${L}$, et « Perdu » sinon. Voici le script écrit :${code([DRAPEAU, 'demander [Choisis un nombre] et attendre', 'mettre [N] à réponse', `si (N < ${L}) alors`, '    dire [Gagné]', 'sinon', '    dire [Perdu]'])}Le lutin ne dit pas ce qui est attendu.`;
good = `Remplacer la condition par (N > ${L})`;
bad = [`Remplacer la condition par (N = ${L})`, `Remplacer la condition par (N < ${L + 1})`, 'Placer le bloc « mettre [N] à réponse » avant le bloc « demander »'];
h2 = `Teste le script avec un nombre plus grand que $${L}$ : le lutin dit-il ce qu'il faut ?`;
sol = `Le lutin doit dire « Gagné » pour les nombres strictement supérieurs à $${L}$ : c'est cette comparaison qu'il faut tester.`;
v = { L };
} else {
const n = this.randChoice([5, 6, 8, 9, 10, 12]), c = this.randChoice([40, 50, 60, 80]), ext = 360 / n, inter = 180 - ext;
statement = `${nom} veut tracer un polygone régulier à $${n}$ côtés. Voici le script écrit :${code([DRAPEAU, 'stylo en position d\'écriture', `répéter ${n} fois`, `    avancer de ${c} pas`, `    tourner à droite de ${inter} degrés`])}Le dessin obtenu n'est pas le polygone voulu.`;
good = `Remplacer ${inter} par ${ext}`;
bad = [`Remplacer ${inter} par 360`, `Remplacer « répéter ${n} fois » par « répéter ${2 * n} fois »`, `Remplacer « avancer de ${c} pas » par « avancer de ${2 * c} pas »`];
h2 = `Les $${n}$ rotations du lutin doivent faire, à elles toutes, un tour complet.`;
sol = `À chaque sommet, le lutin doit tourner de l'angle extérieur du polygone, soit $360 \\div ${n} = ${ext}$ degrés. ${nom} a utilisé l'angle intérieur, qui vaut $180 - ${ext} = ${inter}$ degrés.`;
v = { inter, ext };
}
return this._h4_mcq('4A1', t, {
title: 'Corriger un script',
statement: `${statement}\n**Quelle correction faut-il faire ?**`,
hint1: 'Exécute le script sur un exemple, repère ce qui ne va pas, puis cherche la modification qui donne exactement ce que demande la consigne.',
hint2: h2,
solution: `${sol}\n**Conclusion :** la bonne correction est celle-ci : ${good.charAt(0).toLowerCase()}${good.slice(1)}.`,
_v: Object.assign({ k: '4A1.corrige', sc }, v)
}, good, bad);
},
() => {
const B = this.randChoice([20, 24, 30, 36, 40, 50]), d = this.randInt(Math.ceil(B / 3), Math.ceil(B / 2)), x0 = this.randInt(-5, 5), n = this.randInt(6, 9);
let seq, vals, butee;
do {
seq = Array.from({ length: n }, () => this.randChoice(['D', 'G']));
vals = [x0]; butee = 0;
seq.forEach(c => {
let v = vals[vals.length - 1] + (c === 'D' ? d : -d);
if (v > B) { v = B; butee++; } else if (v < -B) { v = -B; butee++; }
vals.push(v);
});
} while (butee === 0 || Math.abs(vals[n]) === Math.abs(vals[1]));
const nom = c => (c === 'D' ? 'flèche droite' : 'flèche gauche');
return Q({
title: 'Déplacement au clavier avec une limite',
statement: `Un lutin se déplace sur une ligne ; sa position est rangée dans la variable pos. Il possède ces trois scripts :${code([DRAPEAU, `mettre [pos] à ${x0}`, '', chapeauT('flèche droite'), `ajouter ${d} à [pos]`, `si (pos > ${B}) alors`, `    mettre [pos] à ${B}`, '', chapeauT('flèche gauche'), `ajouter -${d} à [pos]`, `si (pos < -${B}) alors`, `    mettre [pos] à -${B}`])}On clique sur le drapeau vert, puis on appuie successivement sur : ${seq.map(c => `« ${nom(c)} »`).join(', ')}.\n**Quelle est la valeur finale de pos ?**`,
answer: String(vals[n]),
hint1: 'Chaque appui lance une fois le script de la touche. Note pos après chaque appui, sans oublier le test qui suit le déplacement.',
hint2: `Si pos dépasse $${B}$, ou passe sous $-${B}$, elle est ramenée à cette limite. Après le premier appui, pos vaut $${vals[1]}$.`,
solution: `| Action | pos |\n|---|---|\n| Drapeau | $${x0}$ |\n${seq.map((c, i) => `| « ${nom(c)} » | $${vals[i + 1]}$${Math.abs(vals[i] + (c === 'D' ? d : -d)) > B ? ' (limite)' : ''} |`).join('\n')}\n\n**Conclusion :** la valeur finale de pos est $${vals[n]}$.`,
_v: { k: '4A1.butee', x0, d, B, seq }
});
},
() => {
const k = this.randInt(2, 4), c = this.randInt(5, 15), a = this.randInt(1, 5), b = this.randInt(6, 12);
const mult = Array.from({ length: c }, (_, i) => i + 1).filter(i => i % k === 0), S = mult.length * b + (c - mult.length) * a;
return Q({
title: 'Compter les clics sur un lutin',
statement: `Un lutin possède ces deux scripts :${code([DRAPEAU, 'mettre [clics] à 0', 'mettre [score] à 0', '', CLIC, 'ajouter 1 à [clics]', `si ((clics modulo ${k}) = 0) alors`, `    ajouter ${b} à [score]`, 'sinon', `    ajouter ${a} à [score]`])}On clique sur le drapeau vert, puis on clique $${c}$ fois sur le lutin.\n**Quelle est la valeur finale de score ?** (« clics modulo ${k} » est le reste de la division euclidienne de clics par $${k}$.)`,
answer: String(S),
hint1: 'Chaque clic lance le script une fois. Repère les numéros de clic pour lesquels la condition est vraie.',
hint2: `La condition est vraie quand clics est un multiple de $${k}$ : compte les multiples de $${k}$ entre $1$ et $${c}$.`,
solution: `Les clics dont le numéro est un multiple de $${k}$ sont : $${mult.join('$, $')}$, soit $${mult.length}$ clic${mult.length > 1 ? 's' : ''} qui rapporte${mult.length > 1 ? 'nt' : ''} $${b}$${mult.length > 1 ? ' chacun' : ''}. Les $${c - mult.length}$ autres rapportent $${a}$ chacun.\n$$\\text{score} = ${mult.length} \\times ${b} + ${c - mult.length} \\times ${a} = ${S}$$\n**Conclusion :** la valeur finale de score est $${S}$.`,
_v: { k: '4A1.clics', k2: k, c, a, b }
});
}
],
4: [
() => {
const x0 = this.randInt(1, 6), m = this.randChoice([2, 3]), L = this.randInt(30, 400);
let x = x0, c = 0; const seq = [x0]; while (!(x > L)) { x *= m; c++; seq.push(x); }
const ask = this.randChoice(['x', 'c']);
return Q({
title: 'Pour aller plus loin : boucle « répéter jusqu\'à ce que »',
statement: `${PAL}On exécute le script suivant :${code(['quand drapeau cliqué', `mettre [x] à ${x0}`, 'mettre [tours] à 0', `répéter jusqu'à ce que (x > ${L})`, `    mettre [x] à (x * ${m})`, '    ajouter 1 à [tours]', ask === 'x' ? 'dire (x)' : 'dire (tours)'])}**Quelle valeur le lutin dit-il ?**`,
answer: String(ask === 'x' ? x : c),
hint1: `Écris la suite des valeurs de x tour après tour (multiplication par $${m}$) et arrête-toi dès que x dépasse $${L}$${ask === 'c' ? ' ; compte les tours effectués' : ''}.`,
hint2: JUSQUA,
solution: `Valeurs successives de x : $${seq.join(' \\to ')}$.\nLa condition « x > ${L} » devient vraie pour x = $${x}$, après $${c}$ tour${c > 1 ? 's' : ''}.\n**Conclusion :** le lutin dit $${ask === 'x' ? x : c}$.`,
_v: { k: '4A1.jusqua', x0, m, L, ask }
});
},
() => {
const ages = Array.from({ length: 4 }, () => this.randChoice([this.randInt(4, 11), this.randInt(12, 64), this.randInt(65, 80)]));
const [pe, pr, ps] = [this.randInt(4, 6), this.randInt(8, 11), this.randInt(6, 7)];
const price = a => (a < 12 ? pe : a >= 65 ? ps : pr);
const tot = ages.reduce((s, a) => s + price(a), 0);
return Q({
title: 'Défi : conditions imbriquées',
statement: `Un cinéma calcule le prix d'une place avec ce script :${code(['demander [Âge ?] et attendre', 'mettre [âge] à réponse', 'si (âge < 12) alors', `    mettre [prix] à ${pe}`, 'sinon', '    si (âge > 64) alors', `        mettre [prix] à ${ps}`, '    sinon', `        mettre [prix] à ${pr}`])}Une famille compte quatre personnes âgées de $${ages.join('$, $')}$ ans.\n**Quel est le prix total (en €) payé par la famille ?**`,
answer: String(tot),
hint1: 'Exécute le script une fois par personne : teste d\'abord la première condition, et seulement si elle est fausse, teste la seconde.',
hint2: `${SI} Quand un « si » est placé dans le « sinon » d'un autre, il n'est testé que si la première condition est fausse.`,
solution: `${ages.map(a => `- $${a}$ ans : ${a < 12 ? `$${a} < 12$` : a > 64 ? `$${a} \\geq 12$ et $${a} > 64$` : `$${a} \\geq 12$ et $${a} \\leq 64$`}, prix $${price(a)}$ €`).join('\n')}\nTotal : $${ages.map(price).join(' + ')} = ${tot}$.\n**Conclusion :** la famille paie $${tot}$ €.`,
_v: { k: '4A1.cinema', ages, pe, pr, ps }
});
},
() => {
const sc = this.randChoice(['somme', 'pas', 'prod']), pas = sc === 'pas' ? this.randChoice([2, 3, 5]) : 1, n = sc === 'prod' ? this.randInt(4, 6) : this.randInt(4, 10);
const blocs = sc === 'prod'
? ['mettre [P] à 1', 'mettre [i] à 0', `répéter ${n} fois`, 'ajouter 1 à [i]', 'mettre [P] à (P * i)', 'dire (P)']
: ['mettre [S] à 0', 'mettre [i] à 0', `répéter ${n} fois`, `ajouter ${pas} à [i]`, 'ajouter i à [S]', 'dire (S)'];
const { L, liste } = melange(blocs);
const s = (av, dans, ap) => [...av.map(i => L[i]), `${L[2]} [${dans.map(i => L[i]).join(', ')}]`, ...ap.map(i => L[i])].join(', ');
const good = s([0, 1], [3, 4], [5]);
const calcul = sc === 'somme' ? `$1 + 2 + \\dots + ${n}$` : sc === 'pas' ? `$${pas} + ${2 * pas} + \\dots + ${n * pas}$` : `$1 \\times 2 \\times \\dots \\times ${n}$`;
return this._h4_mcq('4A1', t, {
title: 'Défi : remettre un script avec boucle dans l\'ordre',
statement: `Un script doit calculer ${calcul}, puis dire le résultat. Ses blocs sont mélangés :${code(liste)}Dans les propositions, les crochets contiennent les blocs placés à l'intérieur de la boucle.\n**Quelle proposition donne un script correct, sous le bloc « quand drapeau cliqué » ?**`,
hint1: 'Repère ce qui ne doit être fait qu\'une seule fois (avant ou après la boucle) et ce qui doit être répété. Les variables reçoivent leur valeur de départ avant la boucle.',
hint2: `Les blocs ${L[0]} et ${L[1]} se placent avant la boucle ${L[2]}. Exécute le premier tour à la main pour décider de l'ordre des deux blocs répétés.`,
solution: `Le script correct est :${code([DRAPEAU, blocs[0], blocs[1], blocs[2], `    ${blocs[3]}`, `    ${blocs[4]}`, blocs[5]])}Les initialisations (blocs ${L[0]} et ${L[1]}) ne se font qu'une fois, avant la boucle. À chaque tour, on change d'abord la valeur de i (bloc ${L[3]}), puis on l'utilise (bloc ${L[4]}). Le lutin ne dit le résultat qu'après la boucle (bloc ${L[5]}).\n**Conclusion :** la bonne proposition est ${good}.`,
_v: { k: '4A1.ordreB', L }
}, good, [s([0, 1], [4, 3], [5]), s([0], [1, 3, 4], [5]), s([0, 1], [3], [4, 5])]);
},
() => {
const clic = this.randChoice([true, false]), key = this.randChoice(TOUCHES), g = this.randInt(2, 9), L = this.randInt(10, 40);
const ev = clic ? CLIC : chapeauT(key), autre = clic ? chapeauT(key) : CLIC, ajout = `ajouter ${g} à [score]`;
const init = [DRAPEAU, 'mettre [score] à 0', ''];
const corps = (e, op, cmp) => [e, op, `si (score ${cmp} ${L}) alors`, '    dire [Gagné !]'];
const V = {
bon: [...init, ...corps(ev, ajout, '>')],
raz: corps(ev, 'mettre [score] à 0', '>').slice(0, 2).concat([ajout, `si (score > ${L}) alors`, '    dire [Gagné !]']),
met: [...init, ...corps(ev, `mettre [score] à ${g}`, '>')],
inv: [...init, ...corps(ev, ajout, '<')],
aut: [...init, ...corps(autre, ajout, '>')]
};
const faux = this.shuffle(['raz', 'met', 'inv', 'aut']).slice(0, 3), ord = this.shuffle(['bon', ...faux]);
const lettre = id => '1234'[ord.indexOf(id)];
const lignes = ord.flatMap((id, i) => [`--- Programme ${'1234'[i]} ---`, ...V[id], '']).slice(0, -1);
const pourquoi = {
raz: 'score est remis à $0$ à chaque déclenchement : il ne peut pas s\'accumuler',
met: 'score reçoit toujours la même valeur au lieu d\'augmenter',
inv: `la condition est inversée : le lutin dit « Gagné ! » tant que score est inférieur à $${L}$`,
aut: 'l\'augmentation n\'est pas lancée par le bon événement'
};
return this._h4_mcq('4A1', t, {
title: 'Défi : choisir le programme correct',
statement: `On veut programmer ce jeu : au lancement, score vaut $0$ ; à chaque ${clic ? 'clic sur le lutin' : `appui sur la touche « ${key} »`}, score augmente de $${g}$ ; quand score dépasse strictement $${L}$, le lutin dit « Gagné ! ».${code(lignes)}**Quel programme réalise exactement ce jeu ?**`,
hint1: 'Vérifie pour chaque programme : la valeur de départ, l\'événement qui lance l\'augmentation, le bloc qui augmente score, puis la condition de victoire.',
hint2: `Après deux déclenchements, score doit valoir $${2 * g}$, et le lutin ne doit rien dire tant que score n'a pas dépassé $${L}$.`,
solution: `${faux.map(id => `- Programme ${lettre(id)} : ${pourquoi[id]}.`).join('\n')}\n- Programme ${lettre('bon')} : score est initialisé une seule fois, augmente de $${g}$ à chaque déclenchement, et la condition est la bonne.\n\n**Conclusion :** il faut choisir le programme ${lettre('bon')}.`,
_v: { k: '4A1.script', bon: lettre('bon') }
}, `Programme ${lettre('bon')}`, ord.filter(id => id !== 'bon').map(id => `Programme ${lettre(id)}`));
},
() => {
const x0 = this.randInt(0, 10), p = this.randInt(2, 9), L = this.randInt(20, 80), ev = this.randChoice([chapeauT('espace'), CLIC, DRAPEAU]);
const n = Math.floor((L - x0) / p) + 1;
return Q({
title: 'Défi : compléter une boucle pour gagner',
statement: `Il manque le nombre de répétitions dans ce script :${code([ev, `mettre [x] à ${x0}`, 'répéter ??? fois', `    ajouter ${p} à [x]`, `si (x > ${L}) alors`, '    dire [Gagné !]', 'sinon', '    dire [Perdu !]'])}**Quel est le plus petit nombre entier à écrire à la place de « ??? » pour que le lutin dise « Gagné ! » ?**`,
answer: String(n),
hint1: 'Après la boucle, x vaut sa valeur de départ augmentée autant de fois que la boucle a tourné : cherche à partir de quand cette valeur dépasse strictement le seuil.',
hint2: `Chaque tour ajoute $${p}$ à x. Attention : x doit dépasser strictement $${L}$ ; si x tombe exactement sur $${L}$, le lutin dit encore « Perdu ! ».`,
solution: `Après $n$ tours, x vaut $${x0} + n \\times ${p}$. On cherche le plus petit entier $n$ tel que $${x0} + n \\times ${p} > ${L}$.\n- Avec $${n - 1}$ tours : x vaut $${x0} + ${n - 1} \\times ${p} = ${x0 + (n - 1) * p}$, qui ne dépasse pas $${L}$ : le lutin dit « Perdu ! ».\n- Avec $${n}$ tours : x vaut $${x0} + ${n} \\times ${p} = ${x0 + n * p}$, qui dépasse $${L}$ : le lutin dit « Gagné ! ».\n\n**Conclusion :** il faut écrire $${n}$.`,
_v: { k: '4A1.seuil', x0, p, L }
});
}
]
};
return T[t];
},
_h3a_Algo_var1(t) {
const a0 = this.randInt(2, 9), k = this.randInt(1, 9), m = this.randInt(2, 5);
const b1 = a0 + k, a1 = b1 * m, out = this.randChoice(['a', 'b']);
const lines = ['quand drapeau vert pressé', `mettre [a] à ${a0}`, `mettre [b] à (a + ${k})`, `mettre [a] à (b * ${m})`, `dire (${out})`];
const v = out === 'a' ? a1 : b1;
return {
title: 'Scratch : suivre les valeurs des variables',
statement: `On exécute le script suivant :\n${this.renderScratch(lines)}\n**Quel nombre le lutin dit-il à la fin ?**`,
answer: `${v}`,
hint1: 'Exécute le script ligne par ligne en notant, après chaque instruction, la valeur de a et la valeur de b dans un tableau.',
hint2: out === 'a' ? `Après la 2e instruction, b vaut $${b1}$. La 3e instruction remplace l'ancienne valeur de a en utilisant cette valeur de b.` : `b n'est calculé qu'une seule fois, à partir de la valeur de a à cet instant : a vaut alors $${a0}$. L'instruction suivante modifie a, mais pas b.`,
solution: `Après la 1re instruction : a = ${a0}.\nAprès la 2e : b = ${a0} + ${k} = ${b1}.\nAprès la 3e : a = ${b1} × ${m} = ${a1} (b vaut toujours ${b1}).\n**Conclusion** : le lutin dit ${v}.`,
_v: { k: '3Algo.var1', a0, k2: k, m, out }
};
},
_h3a_Algo_move1(t) {
const n = this.randInt(3, 8), L = this.randChoice([20, 25, 30, 40, 50, 60, 75]);
const ang = this.randChoice([90, 60, 120, 45]);
const lines = ['quand drapeau vert pressé', `répéter ${n} fois`, `    avancer de ${L}`, `    tourner de ${ang} degrés`];
return {
title: 'Scratch : boucle « répéter » et déplacement',
statement: `Le lutin exécute le script suivant :\n${this.renderScratch(lines)}\n**Quelle distance totale (en pas) le lutin parcourt-il ?**`,
answer: `${n * L}`,
hint1: 'Compte combien de fois le bloc intérieur est exécuté, et la distance parcourue à chaque passage. Les rotations ne font pas avancer le lutin.',
hint2: `Après 1 passage : $${L}$ pas ; après 2 passages : $${2 * L}$ pas. La boucle compte ${n} passages.`,
solution: `La boucle est exécutée ${n} fois ; à chaque passage, le lutin avance de ${L} pas.\nDistance : $${n} \\times ${L} = ${n * L}$ pas.\n**Conclusion** : ${n * L} pas.`,
_v: { k: '3Algo.move', n, L }
};
},
_h3a_Algo_poly2(t) {
const n = this.randChoice([3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20]);
const names = { 3: 'un triangle équilatéral', 4: 'un carré', 5: 'un pentagone régulier', 6: 'un hexagone régulier', 8: 'un octogone régulier', 9: 'un ennéagone régulier', 10: 'un décagone régulier', 12: 'un dodécagone régulier', 15: 'un polygone régulier à $15$ côtés', 18: 'un polygone régulier à $18$ côtés', 20: 'un polygone régulier à $20$ côtés' };
const lines = ['quand drapeau vert pressé', `répéter ${n} fois`, `    avancer de ${this.randChoice([20, 30, 40, 50])}`, '    tourner de ? degrés'];
return {
title: 'Scratch : tracer un polygone régulier',
statement: `On veut que le lutin trace ${names[n]} à l'aide du script ci-dessous (le stylo est en position d'écriture).\n${this.renderScratch(lines)}\n**Par quel nombre de degrés faut-il remplacer le point d'interrogation ?**`,
answer: `${360 / n}`,
hint1: `Après avoir tracé les ${n} côtés, le lutin doit avoir fait exactement un tour complet sur lui-même.`,
hint2: "Rappel : pour tracer un polygone régulier à $n$ côtés, le lutin tourne $n$ fois du même angle ; ces rotations font un tour complet, soit 360°.\n" + this._scratchPolyFig(n) + "\nÀ chaque sommet, le lutin tourne du même angle (en rouge) ; toutes ces rotations mises bout à bout font un tour complet.",
solution: `Le lutin tourne ${n} fois du même angle et doit faire un tour complet : $360 \\div ${n} = ${360 / n}$.\n**Conclusion** : il faut tourner de ${360 / n} degrés.`,
_v: { k: '3Algo.poly', n }
};
},
_h3a_Algo_syr2(t) {
let n0 = this.randInt(3, 40);
const k = this.randInt(3, 4);
const seq = [n0];
for (let i = 0; i < k; i++) { const n = seq[seq.length - 1]; seq.push(n % 2 === 0 ? n / 2 : 3 * n + 1); }
const lines = ['quand drapeau vert pressé', `mettre [n] à ${n0}`, `répéter ${k} fois`, '    si ((n modulo 2) = 0) alors', '        mettre [n] à (n / 2)', '    sinon', '        mettre [n] à ((3 * n) + 1)', 'dire (n)'];
return {
title: 'Scratch : boucle et instruction conditionnelle',
statement: `On exécute le script suivant (« n modulo 2 » donne le reste de la division euclidienne de n par 2 : il vaut 0 quand n est pair) :\n${this.renderScratch(lines)}\n**Quel nombre le lutin dit-il à la fin ?**`,
answer: `${seq[k]}`,
hint1: `La boucle tourne ${k} fois. À chaque passage, teste d'abord si la valeur actuelle de n est paire, puis applique la bonne instruction. Note les valeurs successives.`,
hint2: "Rappel : dans « si … sinon … », une seule des deux branches est exécutée ; la condition est testée avec la valeur actuelle de la variable.",
solution: `Valeurs successives de n : ${seq.join(' → ')}.\n**Conclusion** : le lutin dit ${seq[k]}.`,
_v: { k: '3Algo.syr', n0, k2: k }
};
},
_h3a_Algo_loop3(t) {
const n0 = this.randInt(1, 4), d = this.randInt(2, 5), k = this.randInt(4, 7);
let s = 0, n = n0;
const tr = [];
for (let i = 0; i < k; i++) { s += n; n += d; tr.push(`s = ${s}, n = ${n}`); }
const lines = ['quand drapeau vert pressé', 'mettre [s] à 0', `mettre [n] à ${n0}`, `répéter ${k} fois`, '    ajouter n à [s]', `    ajouter ${d} à [n]`, 'dire (s)'];
return {
title: 'Scratch : boucle avec deux variables',
statement: `On exécute le script suivant :\n${this.renderScratch(lines)}\n**Quel nombre le lutin dit-il à la fin ?**`,
answer: `${s}`,
hint1: `Construis un tableau avec une ligne par passage dans la boucle (${k} passages) et note les valeurs de s et de n après chaque passage. Attention à l'ordre des deux instructions.`,
hint2: `Après le 1er passage : s = $${n0}$ et n = $${n0 + d}$. Au 2e passage, on ajoute d'abord n à s, puis $${d}$ à n.`,
solution: `Après chaque passage : ${tr.join(' ; ')}.\n**Conclusion** : le lutin dit ${s}.`,
_v: { k: '3Algo.loop', n0, d, k2: k }
};
},
_h3a_Algo_while4(t) {
const N = this.randInt(20, 120);
let s = 0, n = 0;
while (s < N) { n++; s += n; }
const M = N - 1;
const lines = ['quand drapeau vert pressé', 'mettre [s] à 0', 'mettre [n] à 0', `répéter jusqu'à ce que (s > ${M})`, '    ajouter 1 à [n]', '    ajouter n à [s]', 'dire (n)'];
return {
title: 'Défi : boucle « répéter jusqu\'à ce que »',
statement: `On exécute le script suivant :\n${this.renderScratch(lines)}\n**Quel nombre le lutin dit-il à la fin ?**`,
answer: `${n}`,
hint1: `Note dans un tableau les valeurs de n et de s après chaque passage, et arrête-toi dès que s est strictement supérieur à ${M}.`,
hint2: "Rappel : la condition d'une boucle « répéter jusqu'à ce que » est testée avant chaque passage ; dès qu'elle est vraie, on sort de la boucle et on exécute la suite du script.",
solution: `s prend successivement les valeurs 1, 3, 6, 10… (somme $1 + 2 + \\ldots + n$).\nPour n = ${n - 1}, s = ${s - n} : la condition « s > ${M} » est fausse, la boucle continue. Pour n = ${n}, s = ${s} : la condition « s > ${M} » est vraie, la boucle s'arrête.\n**Conclusion** : le lutin dit ${n}.`,
_v: { k: '3Algo.while', N }
};
},
_h3a_Algo_prog4(t) {
const a = this.randInt(2, 9), x0 = this.randInt(-10, 15, [0]);
const R = 2 * a * x0 + a * a;
const lines = ['quand drapeau vert pressé', 'demander [Choisis un nombre] et attendre', 'mettre [x] à réponse', `mettre [y] à (x + ${a})`, 'mettre [y] à (y * y)', 'dire (y - (x * x))'];
return {
title: 'Défi : programme Scratch et équation',
statement: `On considère le script suivant :\n${this.renderScratch(lines)}\n**Quel nombre faut-il choisir au départ pour que le lutin dise $${R}$ ?**`,
answer: `${x0}`,
hint1: 'Note $x$ le nombre choisi : écris l\'expression calculée par le script en fonction de $x$, développe-la, puis résous l\'équation obtenue.',
hint2: "Rappel : $(x + a)^2 = (x + a)(x + a)$, à développer par double distributivité ; pour résoudre $mx + p = q$, on soustrait $p$ puis on divise par $m$.",
solution: `Le script calcule $(x + ${a})(x + ${a}) - x^2 = x^2 + ${a}x + ${a}x + ${a * a} - x^2 = ${2 * a}x + ${a * a}$.\n$$${2 * a}x + ${a * a} = ${R} \\iff ${2 * a}x = ${R - a * a} \\iff x = ${x0}$$\n**Conclusion** : il faut choisir $${x0}$.`,
_v: { k: '3Algo.prog4', a, R }
};
},
_h3a_Algo_cond1(t) {
const k = this.randInt(-5, 10), a = this.randInt(2, 6), b = this.randInt(2, 15);
const cmp = this.randChoice(['>', '<']);
const x = Math.random() < 0.25 ? k : this.randInt(-10, 15);
const ok = cmp === '>' ? x > k : x < k;
const v = ok ? x * a : x - b;
const lines = ['quand drapeau vert pressé', 'demander [Choisis un nombre] et attendre', `si (réponse ${cmp} ${k}) alors`, `    dire (réponse * ${a})`, 'sinon', `    dire (réponse - ${b})`];
return {
title: 'Scratch : tester la condition avec le nombre choisi',
statement: `On exécute le script suivant et on répond $${x}$ à la question posée :\n${this.renderScratch(lines)}\n**Quel nombre le lutin dit-il ?**`,
answer: `${v}`,
hint1: 'Compare d\'abord le nombre choisi au nombre écrit dans la condition : si la condition est vraie, seul le premier bloc « dire » est exécuté ; sinon, seul le second.',
hint2: cmp === '>' ? 'Rappel : « > » signifie « strictement supérieur » : un nombre égal à celui de la condition ne la vérifie pas. Attention aux nombres négatifs : le plus grand est celui qui est le plus proche de zéro.' : 'Rappel : « < » signifie « strictement inférieur » : un nombre égal à celui de la condition ne la vérifie pas. Attention aux nombres négatifs : le plus petit est celui qui est le plus éloigné de zéro.',
solution: `On répond $${x}$. La condition « réponse ${cmp} ${k} » est ${ok ? 'vraie' : 'fausse'}${x === k ? ` (les deux nombres sont égaux)` : ''}, donc le lutin exécute ${ok ? 'le bloc placé sous « si … alors »' : 'le bloc placé sous « sinon »'} :\n$$${ok ? `${this._h3a_p(x)} \\times ${a}` : `${this._h3a_p(x)} - ${b}`} = ${v}$$\n**Conclusion** : le lutin dit ${v}.`,
_v: { k: '3Algo.cond1', x, k2: k, a, b, cmp }
};
},
_h3a_Algo_cnt3(t) {
const K = this.randInt(10, 30), d = this.randInt(2, 7);
const mode = this.randChoice(['count', 'sum']);
const m = Math.floor(K / d);
const mult = []; for (let i = 1; i <= m; i++) mult.push(i * d);
const v = mode === 'count' ? m : mult.reduce((s, x) => s + x, 0);
const lines = ['quand drapeau vert pressé', 'mettre [c] à 0', 'mettre [n] à 0', `répéter ${K} fois`, '    ajouter 1 à [n]', `    si ((n modulo ${d}) = 0) alors`, mode === 'count' ? '        ajouter 1 à [c]' : '        ajouter n à [c]', 'dire (c)'];
return {
title: 'Scratch : un test « si » à l\'intérieur d\'une boucle',
statement: `On exécute le script suivant (« n modulo ${d} » donne le reste de la division euclidienne de n par ${d}) :\n${this.renderScratch(lines)}\n**Quel nombre le lutin dit-il à la fin ?**`,
answer: `${v}`,
hint1: 'À chaque passage, n augmente de 1 avant le test : n prend donc les valeurs 1, 2, 3… jusqu\'au nombre de répétitions. Repère les valeurs de n pour lesquelles la condition est vraie.',
hint2: mode === 'count' ? 'Rappel : le reste de la division de n par un entier vaut 0 exactement quand n est un multiple de cet entier. Ici, c compte combien de fois la condition est vraie.' : 'Rappel : le reste de la division de n par un entier vaut 0 exactement quand n est un multiple de cet entier. Ici, c additionne les valeurs de n pour lesquelles la condition est vraie.',
solution: `n prend les valeurs 1, 2, …, ${K}. La condition est vraie quand n est un multiple de ${d} : ${mult.join(', ')}.\n${mode === 'count' ? `Il y en a ${m}, donc c est augmenté ${m} fois de 1.` : `c reçoit la somme de ces multiples : $${mult.join(' + ')} = ${v}$.`}\n**Conclusion** : le lutin dit ${v}.`,
_v: { k: '3Algo.cnt3', K, d, mode }
};
},
_h3a_Algo_fib3(t) {
const a0 = this.randInt(1, 6), b0 = this.randInt(1, 6), k = this.randInt(3, 5);
const op = this.randChoice(['+', '-']);
let a = a0, b = b0;
const tr = [];
for (let i = 0; i < k; i++) { const c = op === '+' ? a + b : a - b; a = b; b = c; tr.push(`après le passage ${i + 1} : a = ${a}, b = ${b}`); }
const lines = ['quand drapeau vert pressé', `mettre [a] à ${a0}`, `mettre [b] à ${b0}`, `répéter ${k} fois`, `    mettre [c] à (a ${op} b)`, '    mettre [a] à b', '    mettre [b] à c', 'dire (b)'];
return {
title: 'Scratch : trois variables dans une boucle',
statement: `On exécute le script suivant :\n${this.renderScratch(lines)}\n**Quel nombre le lutin dit-il à la fin ?**`,
answer: `${b}`,
hint1: 'Fais un tableau avec une colonne par variable (a, b et c) et une ligne par passage dans la boucle ; à chaque passage, exécute les trois instructions dans l\'ordre, avec les valeurs du moment.',
hint2: 'Rappel : « mettre [a] à b » copie la valeur actuelle de b dans a, et l\'ancienne valeur de a est perdue. C\'est pourquoi le résultat du calcul est d\'abord rangé dans c, avant de modifier a et b.',
solution: `Au départ : a = ${a0}, b = ${b0}.\nÀ chaque passage : c = a ${op === '+' ? '+' : '−'} b, puis a prend l'ancienne valeur de b, puis b prend la valeur de c.\n${tr.map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' ;\n')}.\n**Conclusion** : le lutin dit ${b}.`,
_v: { k: '3Algo.fib3', a0, b0, k2: k, op }
};
},
_h3a_Algo_cmp4(t) {
let A0, d, B0, n0;
do {
A0 = this.randInt(10, 40); d = this.randInt(4, 15); B0 = this.randInt(1, 3);
n0 = 0; while (B0 * Math.pow(2, n0) <= A0 + n0 * d) n0++;
} while (n0 < 3 || n0 > 8);
const s1 = ['quand drapeau vert pressé', 'demander [Combien de répétitions ?] et attendre', `mettre [s] à ${A0}`, 'répéter (réponse) fois', `    ajouter ${d} à [s]`, 'dire (s)'];
const s2 = ['quand drapeau vert pressé', 'demander [Combien de répétitions ?] et attendre', `mettre [s] à ${B0}`, 'répéter (réponse) fois', '    mettre [s] à (s * 2)', 'dire (s)'];
const row = n => `Pour $n = ${n}$ : script 1 : $${A0} + ${n} \\times ${d} = ${A0 + n * d}$, script 2 : $${B0} \\times 2^{${n}} = ${B0 * Math.pow(2, n)}$`;
return {
title: 'Défi : comparer deux scripts Scratch',
statement: `Voici deux scripts. Dans chacun, on répond à la question par le même nombre entier positif $n$.\n**Script 1**\n${this.renderScratch(s1)}\n**Script 2**\n${this.renderScratch(s2)}\n**Quel est le plus petit nombre $n$ à saisir pour que le script 2 dise un nombre strictement plus grand que le script 1 ?**`,
answer: `${n0}`,
hint1: 'Exprime le nombre dit par chaque script en fonction du nombre saisi : le premier ajoute toujours la même quantité à chaque passage, le second double la valeur à chaque passage. Compare ensuite les deux résultats pour des valeurs successives du nombre saisi.',
hint2: 'Rappel : une quantité qui double à chaque étape finit toujours par dépasser une quantité qui augmente du même nombre à chaque étape, même si elle part de plus bas.',
solution: `Le script 1 dit $${A0} + ${d}n$ et le script 2 dit $${B0} \\times 2^n$.\n${row(n0 - 1)} : le script 2 n'a pas encore dépassé le script 1 ;\n${row(n0)} : le script 2 dit un nombre plus grand.\nEnsuite, le script 2 augmente plus vite (il double), il reste donc devant.\n**Conclusion** : le plus petit nombre à saisir est ${n0}.`,
_v: { k: '3Algo.cmp4', A0, d, B0 }
};
},
_h3a_origAlgo(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
if (Math.random() < 0.5) {
const x = this.randInt(2, 8);
const m = this.randInt(2, 5);
const a = this.randInt(3, 9);
const res = x * m + a;
const scratchHtml = this.renderScratch([
"quand drapeau vert pressé",
"demander [Choisir un nombre] et attendre",
"mettre [x] à réponse",
`mettre [x] à (x * ${m})`,
`mettre [x] à (x + ${a})`,
"dire (x)"
]);
return {
chapterId: 'Algo',
tier: 1,
title: "Programme de calcul Scratch",
statement: `On considère le script Scratch suivant :\n${scratchHtml}\n**Si le nombre choisi au départ est $${x}$, quel résultat affiche le lutin ?**`,
type: 'exact',
answer: String(res),
hint1: `Applique les instructions dans l'ordre : d'abord multiplier $${x}$ par $${m}$, puis ajouter $${a}$.`,
h2: `Après le premier bloc de calcul, $x$ vaut $${x} \\times ${m} = ${x * m}$. Applique maintenant le bloc suivant à ce résultat.`,
solution: `$$(${x} \\times ${m}) + ${a} = ${x * m} + ${a} = ${res}$$`
};
}
const n = this.randInt(3, 6);
const step = this.randInt(10, 30);
const total = n * step;
const scratchHtml = this.renderScratch([
"quand drapeau vert pressé",
"mettre [X] à 0",
`répéter ${n} fois`,
`    ajouter ${step} à [X]`
]);
return {
chapterId: 'Algo',
tier: 1,
title: "Boucle de répétition (Scratch)",
statement: `On considère le script suivant :\n${scratchHtml}\n**Quelle sera la valeur finale de la variable $X$ à la fin du script ?**`,
type: 'exact',
answer: String(total),
hint1: `La variable $X$ part de $0$. À chaque passage dans la boucle, elle augmente de $${step}$. Combien y a-t-il de passages ?`,
h2: `Après le 1er passage, $X = ${step}$ ; après le 2e, $X = ${2 * step}$. Le bloc est exécuté ${n} fois au total.`,
solution: `$$X = ${n} \\times ${step} = ${total}$$`
};
} else if (t === 2) {
if (Math.random() < 0.5) {
const x = this.randChoice([-5, -4, -3, -2, 3, 4, 5]);
const a = this.randInt(2, 6);
const b = this.randInt(2, 5);
const res = (x - a) * b;
const scratchHtml = this.renderScratch([
"quand drapeau vert pressé",
"demander [Choisir un nombre] et attendre",
"mettre [x] à réponse",
`mettre [x] à (x - ${a})`,
`mettre [x] à (x * ${b})`,
"dire (x)"
]);
return {
chapterId: 'Algo',
tier: 2,
title: "Programme de calcul Scratch avec des nombres relatifs",
statement: `On considère le script Scratch suivant :\n${scratchHtml}\n**Si le nombre choisi est $${x}$, quel résultat affiche le lutin ?**`,
type: 'exact',
answer: String(res),
hint1: `Calcule d'abord l'opération $(x - ${a})$ avec $x = ${x}$, puis multiplie le résultat par $${b}$.`,
h2: `Après le premier bloc de calcul, $x$ vaut $${x} - ${a} = ${x - a}$. Applique maintenant le bloc suivant, en faisant attention à la règle des signes.`,
solution: `$$(${x} - ${a}) \\times ${b} = ${x - a < 0 ? `(${x - a})` : x - a} \\times ${b} = ${res}$$`
};
}
const vInitial = this.randInt(5, 25);
const threshold = 15;
const isGreater = vInitial > threshold;
const finalVal = isGreater ? vInitial * 2 : vInitial + 10;
return {
chapterId: 'Algo',
tier: 2,
title: "Scratch : instruction « si … alors … sinon »",
statement: `On exécute le script suivant :\n${this.renderScratch(['quand drapeau vert pressé', `mettre [A] à ${vInitial}`, `si (A > ${threshold}) alors`, '    mettre [A] à (A * 2)', 'sinon', '    mettre [A] à (A + 10)', 'dire (A)'])}\n**Quel nombre le lutin dit-il à la fin ?**`,
type: 'exact',
answer: String(finalVal),
hint1: `Teste la condition : est-ce que $${vInitial} > ${threshold}$ ? Si oui, calcule $${vInitial} \\times 2$, sinon calcule $${vInitial} + 10$.`,
h2: `$${vInitial} ${isGreater ? '>' : '\\le'} ${threshold}$ : la condition est ${isGreater ? 'vraie' : 'fausse'}, seule la branche « ${isGreater ? 'alors' : 'sinon'} » est exécutée.`,
solution: `Comme $${vInitial} ${isGreater ? '>' : '\\le'} ${threshold}$, c'est la branche **${isGreater ? 'ALORS' : 'SINON'}** qui s'exécute :\n$$A = ${isGreater ? `${vInitial} \\times 2 = ${finalVal}` : `${vInitial} + 10 = ${finalVal}`}$$`
};
} else if (t === 3) {
if (Math.random() < 0.5) {
const start = this.randInt(2, 9);
const m = this.randInt(2, 4);
const a = this.randInt(3, 10);
const finalVal = start * m + a;
const scratchHtml = this.renderScratch([
"quand drapeau vert pressé",
"demander [Choisir un nombre] et attendre",
"mettre [x] à réponse",
`mettre [x] à (x * ${m})`,
`mettre [x] à (x + ${a})`,
"dire (x)"
]);
return {
chapterId: 'Algo',
tier: 3,
title: "Scratch : retrouver le nombre de départ",
statement: `On considère le script Scratch suivant :\n${scratchHtml}\nÀ la fin du programme, **le lutin annonce $${finalVal}$**.\n**Quel nombre de départ avait été choisi ?**`,
type: 'exact',
answer: String(start),
hint1: `Remonte le programme de calcul à l'envers : effectue les opérations inverses dans l'ordre chronologique inverse.`,
h2: `Le dernier bloc de calcul ajoute $${a}$ : juste avant lui, $x$ valait $${finalVal} - ${a} = ${finalVal - a}$. Remonte maintenant le bloc précédent.`,
solution: `On remonte les étapes à l'envers ou on résout l'équation :\n$$${m}x + ${a} = ${finalVal} \\iff ${m}x = ${finalVal} - ${a} = ${finalVal - a} \\iff x = \\frac{${finalVal - a}}{${m}} = ${start}$$\nLe nombre de départ choisi était donc **$${start}$**.`
};
}
let mult, iters, dep, val;
do { mult = this.randChoice([2, 2, 2, 3, 3, 4, 5, 6, 10]); iters = this.randInt(2, 7); dep = Math.random() < 0.4 ? 1 : this.randInt(2, 9); val = dep * mult ** iters; } while (val > 20000 || mult ** iters === iters ** mult);
const sorte = this.randChoice(['dire', 'dire', 'passages', 'contexte']), suite = Array.from({ length: iters + 1 }, (_, i) => dep * mult ** i), base = { chapterId: 'Algo', tier: 3, title: "Boucle et calcul de puissances (Scratch)", type: 'exact' };
const script = (n) => this.renderScratch(['quand drapeau vert pressé', `mettre [x] à ${dep}`, `répéter ${n} fois`, `    mettre [x] à (x * ${mult})`, 'dire (x)']);
if (sorte === 'passages') return Object.assign(base, {
statement: `On exécute le script suivant, où $n$ est un nombre entier :\n${script('n')}\nLe lutin dit $${val}$.\n**Quelle est la valeur de $n$ ?**`, answer: String(iters),
hint1: `Fais comme le lutin : écris les valeurs de $x$ l'une après l'autre, à partir de $${dep}$. Arrête-toi à $${val}$.`,
h2: `Après le 1er passage, $x = ${suite[1]}$ ; après le 2e, $x = ${suite[2]}$. Combien de passages faut-il pour arriver à $${val}$ ?`,
solution: `On écrit la valeur de $x$ au départ, puis après chaque passage : $${suite.join('$ ; $')}$.\nOn arrive à $${val}$ après ${iters} multiplications par $${mult}$ : $${dep} \\times ${mult}^{${iters}} = ${val}$.\nDonc $n = ${iters}$.`,
fautes: this._h3b_fautes(iters, [[iters + 1, `As-tu compté la valeur de départ ? Avant le premier passage, $x$ vaut déjà $${dep}$.`], [iters - 1, `Vérifie : après $${iters - 1}$ passages, combien vaut $x$ ?`], [val / dep / mult, `À chaque passage, $x$ est **multiplié** par $${mult}$ : il ne grandit pas toujours de la même quantité.`], [val / mult, `Tu as divisé une seule fois. Combien de fois faut-il diviser par $${mult}$ pour revenir à $${dep}$ ?`]])
});
const [avant, question] = sorte === 'contexte' ? this.randChoice([
[`Le script suivant simule une culture de bactéries : le nombre $x$ de milliers de bactéries est multiplié par $${mult}$ toutes les trois heures. Un passage dans la boucle représente trois heures.`, 'Combien de milliers de bactéries le lutin annonce-t-il à la fin ?'],
[`Le script suivant simule un message partagé en chaîne : le nombre $x$ de nouvelles personnes qui le reçoivent est multiplié par $${mult}$ à chaque étape. Un passage dans la boucle représente une étape.`, 'Combien de nouvelles personnes le lutin annonce-t-il à la fin ?']
]) : ['On exécute le script suivant :', 'Quel nombre le lutin dit-il à la fin ?'];
return Object.assign(base, {
statement: `${avant}\n${script(iters)}\n**${question}**`,
answer: String(val),
hint1: `La boucle s'exécute $${iters}$ fois. À chaque passage, la variable $x$ est multipliée par $${mult}$. Écris ses valeurs l'une après l'autre, à partir de $${dep}$.`,
h2: `Après le 1er passage, $x = ${dep} \\times ${mult} = ${suite[1]}$. La boucle compte ${iters} passages.`,
solution: `La variable $x$ vaut $${dep}$ au départ, puis elle est multipliée $${iters}$ fois par $${mult}$ :\n$$x = ${dep} \\times \\underbrace{${mult} \\times \\dots \\times ${mult}}_{${iters}\\text{ fois}} = ${dep} \\times ${mult}^{${iters}} = ${val}$$`,
fautes: this._h3b_fautes(val, [[dep * mult * iters, `À chaque passage, $x$ est **multiplié** par $${mult}$. Écris les valeurs de $x$ l'une après l'autre, à partir de $${dep}$.`], [val / mult, `As-tu fait un passage de moins ? La boucle est exécutée ${iters} fois.`], [val * mult, `As-tu fait un passage de trop ? La boucle est exécutée ${iters} fois.`], [val / dep, `Quelle valeur le script donne-t-il à $x$ avant la boucle ? Ce n'est pas $1$.`], [dep * iters ** mult, `Tu as échangé les deux nombres : on multiplie ${iters} fois par $${mult}$.`], [(dep * mult) ** iters, `Seul $${mult}$ est répété dans la boucle. La valeur de départ ne compte qu'une fois.`], [suite[1], 'Tu as fait un seul passage. La boucle recommence avec la nouvelle valeur de $x$.'], [dep + mult * iters, `Le bloc de la boucle multiplie $x$ par $${mult}$ : il n'ajoute pas $${mult}$.`]])
});
} else {
if (Math.random() < 0.5) {
let xSol, a1, a2, b1, b2;
do {
xSol = this.randInt(2, 9);
a1 = this.randInt(3, 8);
a2 = this.randInt(2, a1 - 1);
b1 = this.randInt(1, 9);
b2 = (a1 - a2) * xSol - b1;
} while (b2 < 1);
return {
chapterId: 'Algo',
tier: 4,
title: "Défi : deux scripts Scratch qui donnent le même résultat",
statement: `Voici deux scripts. Dans chacun, on répond à la question par le même nombre $x$.\n**Script A**\n${this.renderScratch(['quand drapeau vert pressé', 'demander [Choisis un nombre] et attendre', 'mettre [x] à réponse', `dire ((x * ${a1}) - ${b1})`])}\n**Script B**\n${this.renderScratch(['quand drapeau vert pressé', 'demander [Choisis un nombre] et attendre', 'mettre [x] à réponse', `dire ((x * ${a2}) + ${b2})`])}\n**Quel nombre $x$ faut-il choisir pour que les deux lutins disent le même nombre ?**`,
type: 'exact',
answer: String(xSol),
hint1: `Écris, en fonction de $x$, le nombre dit par chaque script, puis cherche $x$ pour que les deux expressions soient égales.`,
h2: `Le script A dit $${a1}x - ${b1}$ et le script B dit $${a2}x + ${b2}$ : résous l'équation $${a1}x - ${b1} = ${a2}x + ${b2}$.`,
solution: `On résout l'équation de comparaison :\n$$${a1}x - ${b1} = ${a2}x + ${b2} \\iff ${a1 - a2}x = ${b2 + b1}${a1 - a2 === 1 ? '' : ` \\iff x = \\frac{${b2 + b1}}{${a1 - a2}} = ${xSol}`}$$\nPour $x = ${xSol}$, les deux programmes affichent tous les deux le résultat $${a1 * xSol - b1}$.`
};
}
const startA = this.randInt(2, 5);
const multA = 2;
const target = this.randChoice([20, 50, 100, 150, 300, 500]);
let aCur = startA;
let bCur = 0;
while (!(aCur > target)) {
aCur *= multA;
bCur += 1;
}
return {
chapterId: 'Algo',
tier: 4,
title: "Défi : boucle « répéter jusqu'à ce que » à deux variables",
statement: `On exécute le script suivant :\n${this.renderScratch(['quand drapeau vert pressé', `mettre [A] à ${startA}`, 'mettre [B] à 0', `répéter jusqu'à ce que (A > ${target})`, '    mettre [A] à (A * 2)', '    ajouter 1 à [B]', 'dire (B)'])}\n**Quel nombre le lutin dit-il à la fin ?**`,
type: 'exact',
answer: String(bCur),
hint1: `Fais un tableau des valeurs de $A$ et $B$ après chaque tour de boucle, jusqu'à ce que $A > ${target}$.`,
h2: `Après le 1er tour, $A = ${startA * 2}$ et $B = 1$. Continue : à chaque tour, $A$ est multiplié par 2 et $B$ augmente de 1.`,
solution: `Tableau d'exécution pas à pas :\n- Début : $A = ${startA}$, $B = 0$\n${(() => {
          let str = "";
          let aTmp = startA;
          let bTmp = 0;
          while (!(aTmp > target)) {
            aTmp *= 2;
            bTmp += 1;
            str += `- Tour ${bTmp} : $A = ${aTmp}$, $B = ${bTmp}$ (condition $A > ${target}$ : ${aTmp > target ? 'vraie' : 'fausse'})\n`;
          }
          return str;
        })()}\nLa boucle s'arrête dès que la condition $A > ${target}$ est vraie. Le lutin dit donc :\n$$B = ${bCur}$$`
};
}
},
_h5_spec5A1({ sol, m }) {
return [
[/Programme de calcul Scratch/, () => { const c = (sol.match(/\$\$([^$=]+) =/) || [])[1]; return c ? `Remplace « réponse » par le nombre choisi : le lutin calcule $${c.trim()}$.` : null; }],
[/Distance totale dans une boucle/, () => { const p = m(/avancer de (\d+) pas/)[1]; return p ? `À chaque répétition, le lutin avance de $${p}$ pas : écris le produit à effectuer avec le nombre de répétitions.` : null; }],
[/Retrouver le nombre de départ dans Scratch/, () => { const c = (sol.match(/\(\$(\d+ - \d+) = /) || [])[1]; return c ? `Commence par annuler la dernière opération : $${c}$. Il restera à annuler la multiplication.` : null; }],
[/Reconnaissance de figure/, () => 'Le lutin trace un côté à chaque répétition : compte les répétitions pour connaître le nombre de côtés, puis cherche le nom du polygone régulier qui a ce nombre de côtés.']
];
},
_h5_old5A1(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
if (Math.random() < 0.5) {
const x = this.randInt(2, 9);
const a = this.randInt(3, 8);
const scratchHtml = this.renderScratch([
"quand drapeau cliqué",
"demander [Choisir un nombre] et attendre",
`dire (réponse + ${a})`
]);
return {
chapterId: '5A1',
tier: 1,
title: "Programme de calcul Scratch",
statement: `Un lutin exécute le script suivant :\n${scratchHtml}\n**Si le nombre entré au départ est $${x}$, quel nombre affiche le lutin ?**`,
type: "exact",
answer: String(x + a),
hint1: `Le script ajoute $${a}$ au nombre de départ : $${x} + ${a}$.`,
hint2: `Calcul simple : $${x} + ${a} = ${x + a}$.`,
solution: `$$${x} + ${a} = ${x + a}$$`
};
}
const polys = [
{ name: "un carré", reps: 4, angle: 90 },
{ name: "un triangle équilatéral", reps: 3, angle: 120 },
{ name: "un hexagone régulier", reps: 6, angle: 60 },
{ name: "un octogone régulier", reps: 8, angle: 45 }
];
const p = this.randChoice(polys);
const step = this.randChoice([30, 40, 50, 60, 70, 80]);
const forme = this.randInt(1, 3), k = forme === 2 ? this.randInt(2, p.reps - 1) : this.randInt(1, p.reps - 1), fait = k * p.angle;
const passages = k === 1 ? '$1$ passage' : `$${k}$ passages`;
const res = forme === 1 ? p.angle : forme === 2 ? fait : 360 - fait;
return {
chapterId: '5A1',
tier: 1,
title: `Angle pour tracer ${p.name} dans Scratch`,
statement: `Le stylo du lutin est en position d'écriture. On veut tracer ${p.name} avec le script suivant :\n${this.renderScratch(['quand drapeau cliqué', `répéter ${p.reps} fois`, `    avancer de ${step}`, '    tourner de ? degrés'])}\n${forme === 1 ? "**Par quel angle, en degrés, faut-il remplacer le point d'interrogation ?**" : forme === 2 ? `**Après ${passages} dans la boucle, de combien de degrés le lutin a-t-il tourné en tout ?**` : `**Après ${passages} dans la boucle, de combien de degrés le lutin doit-il encore tourner, en tout, pour finir la figure ?**`}`,
type: "exact",
answer: String(res),
hint1: `La somme des angles extérieurs pour un tour complet est de 360°. Divise 360 par le nombre de côtés (${p.reps}).`,
hint2: `Calcul : $\\frac{360^\\circ}{${p.reps}} = ${p.angle}^\\circ$.`,
solution: `Le lutin fait un tour complet en $${p.reps}$ rotations égales. À chaque passage, il tourne de :\n$$\\frac{360^\\circ}{${p.reps}} = ${p.angle}^\\circ$$${forme === 1 ? '' : forme === 2 ? `\n\nAprès ${passages} : $${k} \\times ${p.angle} = ${fait}$ degrés.` : `\n\nIl lui reste $${p.reps - k}$ ${p.reps - k > 1 ? 'passages' : 'passage'} : $${p.reps - k} \\times ${p.angle} = ${360 - fait}$ degrés.`}`
};
} else if (t === 2) {
if (Math.random() < 1 / 3) {
const allPolys = [
{ name: "Un hexagone régulier", reps: 6, angle: 60 },
{ name: "Un octogone régulier", reps: 8, angle: 45 },
{ name: "Un pentagone régulier", reps: 5, angle: 72 },
{ name: "Un carré", reps: 4, angle: 90 },
{ name: "Un triangle équilatéral", reps: 3, angle: 120 }
];
const p = this.randChoice(allPolys);
const step = this.randChoice([30, 40, 50, 70]);
const otherNames = allPolys.filter(x => x.name !== p.name).map(x => x.name);
const shuffledOthers = this.shuffle(otherNames).slice(0, 3);
const opts = this.shuffle([p.name, ...shuffledOthers]);
return {
chapterId: '5A1',
tier: 2,
title: "Reconnaissance de figure Scratch",
statement: `Le stylo du lutin est en position d'écriture. On exécute le script suivant :\n${this.renderScratch(['quand drapeau cliqué', `répéter ${p.reps} fois`, `    avancer de ${step}`, `    tourner de ${p.angle} degrés`])}\n**Quel polygone régulier le lutin trace-t-il ?**`,
type: "mcq",
options: opts,
answer: p.name,
correctIndex: opts.indexOf(p.name),
hint1: `La boucle comporte ${p.reps} répétitions et tourne de ${p.angle}° (${p.reps} × ${p.angle}° = 360°).`,
hint2: 'Chaque répétition trace un côté : compte les côtés de la figure, puis cherche le nom du polygone régulier qui en a autant.',
solution: `$${p.reps}$ répétitions d'angle $${p.angle}°$ font un tour complet : ${p.reps} × ${p.angle}° = 360°. La figure fermée a $${p.reps}$ côtés égaux.\n**Conclusion** : ${p.name[0].toLowerCase()}${p.name.slice(1)}.`
};
}
if (Math.random() < 0.5) {
const x = this.randInt(2, 8);
const a = this.randInt(3, 6);
const b = this.randInt(2, 9);
const scratchHtml = this.renderScratch([
"quand drapeau cliqué",
"demander [Choisir un nombre] et attendre",
`dire ((réponse * ${a}) + ${b})`
]);
return {
chapterId: '5A1',
tier: 2,
title: "Programme de calcul à 2 étapes Scratch",
statement: `Un lutin exécute le script suivant :\n${scratchHtml}\n**Si l'on choisit le nombre $${x}$ au départ, quel est le résultat final affiché ?**`,
type: "exact",
answer: String(x * a + b),
hint1: `Effectue d'abord la multiplication par $${a}$, puis ajoute $${b}$.`,
hint2: `Étape 1 : $${x} \\times ${a} = ${x * a}$. Étape 2 : $${x * a} + ${b} = ${x * a + b}$.`,
solution: `$$(${x} \\times ${a}) + ${b} = ${x * a} + ${b} = ${x * a + b}$$`
};
}
const reps = this.randInt(4, 8);
const pas = this.randChoice([10, 15, 20, 25]);
const total = reps * pas;
return {
chapterId: '5A1',
tier: 2,
title: "Distance totale dans une boucle Scratch",
statement: `Un lutin exécute le script suivant :\n${this.renderScratch(['quand drapeau cliqué', `répéter ${reps} fois`, `    avancer de ${pas}`])}\n**Quelle distance totale, en pas, a-t-il parcourue ?**`,
type: "exact",
answer: String(total),
hint1: `Multiplie le nombre de répétitions par le nombre de pas : $${reps} \\times ${pas}$.`,
hint2: `Calcul : $${reps} \\times ${pas} = ${total}$.`,
solution: `$$${reps} \\times ${pas} = ${total}\\text{ pas}$$`
};
} else if (t === 3) {
if (Math.random() < 0.5) {
const start = this.randInt(2, 9);
const a = this.randInt(2, 4);
const b = this.randInt(3, 10);
const finalVal = start * a + b;
const scratchHtml = this.renderScratch([
"quand drapeau cliqué",
"demander [Choisir un nombre] et attendre",
`dire ((réponse * ${a}) + ${b})`
]);
return {
chapterId: '5A1',
tier: 3,
title: "Retrouver le nombre de départ dans Scratch",
statement: `Un lutin exécute le script suivant :\n${scratchHtml}\nÀ la fin, **le lutin annonce $${finalVal}$**.\n**Quel nombre de départ avait été choisi ?**`,
type: "exact",
answer: String(start),
hint1: `Remonte les opérations à l'envers : commence par soustraire $${b}$ à $${finalVal}$, puis divise par $${a}$.`,
hint2: `$(${finalVal} - ${b}) \\div ${a} = ${finalVal - b} \\div ${a} = ${start}$.`,
solution: `À l'envers : on soustrait $${b}$ ($${finalVal} - ${b} = ${finalVal - b}$), puis on divise par $${a}$ ($${finalVal - b} \\div ${a} = ${start}$).`
};
}
const polys = [
{ name: "pentagone régulier (5 côtés)", n: 5, angle: 72 },
{ name: "décagone régulier (10 côtés)", n: 10, angle: 36 },
{ name: "octogone régulier (8 côtés)", n: 8, angle: 45 },
{ name: "hexagone régulier (6 côtés)", n: 6, angle: 60 }
];
const p = this.randChoice(polys);
return {
chapterId: '5A1',
tier: 3,
title: `Angle de rotation pour un ${p.name}`,
statement: `Pour faire tracer un ${p.name} dans Scratch avec une boucle répéter ${p.n} fois, de quel angle extérieur en degrés doit-on tourner à chaque étape ?`,
type: "exact",
answer: String(p.angle),
hint1: `Tour complet : 360° divisé par ${p.n} côtés.`,
hint2: `Calcul : $\\frac{360^\\circ}{${p.n}} = ${p.angle}^\\circ$.`,
solution: `$$\\text{Angle} = \\frac{360^\\circ}{${p.n}} = ${p.angle}^\\circ$$`
};
} else {
const x = this.randInt(3, 9);
const add = this.randInt(1, 9);
const res = x * x + add;
const scratchHtml = this.renderScratch([
"quand drapeau cliqué",
"demander [Choisir un nombre] et attendre",
`dire ((réponse * réponse) + ${add})`
]);
return {
chapterId: '5A1',
tier: 4,
title: "Défi Scratch : programme avec le carré",
statement: `Soit le script Scratch :\n${scratchHtml}\n**Si le nombre de départ est $${x}$, quel résultat affiche le lutin ?**`,
type: "exact",
answer: String(res),
hint1: `Calcule le carré du nombre de départ ($${x} \\times ${x}$), puis ajoute $${add}$.`,
hint2: `$${x}^2 + ${add} = ${x * x} + ${add} = ${res}$.`,
solution: `$$${x} \\times ${x} + ${add} = ${x * x} + ${add} = ${res}$$`
};
}
},
_scratchPolyFig(n = 5) {
n = Math.max(3, Math.min(20, Math.round(+n) || 5));
const NAMES = { 3: 'un triangle équilatéral', 4: 'un carré', 5: 'un pentagone régulier', 6: 'un hexagone régulier', 7: 'un heptagone régulier', 8: 'un octogone régulier', 9: 'un ennéagone régulier', 10: 'un décagone régulier', 12: 'un dodécagone régulier' };
const ext = 2 * Math.PI / n, u = (a) => [Math.cos(a), Math.sin(a)];
const pts = [[0, 0]];
for (let k = 0; k < n - 1; k++) { const [x, y] = pts[k], [c, d] = u(Math.PI + k * ext); pts.push([x + c, y + d]); }
const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
const minx = Math.min(...xs), miny = Math.min(...ys), bw = Math.max(...xs) - minx, bh = Math.max(...ys) - miny;
const k = Math.min(190 / bw, 160 / bh), e = Math.min(40, 0.45 * k), r = Math.min(26, 0.28 * k), a = Math.min(6, 0.16 * k);
const left = e + 74, top = e + 8, right = e + 62, bottom = e + (n > 6 ? 26 : 8);
const W = bw * k + left + right, H = bh * k + top + bottom;
const P = pts.map(([x, y]) => [(x - minx) * k + left, (y - miny) * k + top]);
const f = (v) => (Math.round(v * 10) / 10).toFixed(1);
const pt = ([x, y]) => `${f(x)},${f(y)}`;
const add = ([x, y], t, m) => { const [c, d] = u(t); return [x + c * m, y + d * m]; };
const tri = (tip, t) => { const base = add(tip, t, -a * 1.6); return [tip, add(base, t + Math.PI / 2, a), add(base, t - Math.PI / 2, a)].map(pt).join(' '); };
let svg = `<polygon points="${P.map(pt).join(' ')}" fill="rgba(59,130,246,0.06)" stroke="var(--text-main, #334155)" stroke-width="2.2" stroke-linejoin="round"/>`;
for (let i = 0; i < n; i++) {
const h = Math.PI + i * ext, A = P[i], B = P[(i + 1) % n];
if (n <= 8 || i === 0) svg += `<polygon points="${tri(add([(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], h, a), h)}" fill="var(--primary, #2563eb)"/>`;
const E = add(B, h, e), S = add(B, h, r), T = add(B, h + ext, r);
svg += `<line x1="${f(B[0])}" y1="${f(B[1])}" x2="${f(E[0])}" y2="${f(E[1])}" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 3"/>`;
svg += `<path d="M${pt(S)} A${f(r)} ${f(r)} 0 0 1 ${pt(T)}" fill="none" stroke="#ef4444" stroke-width="${n > 10 ? 2 : 3}"/>`;
svg += `<polygon points="${tri(add(T, h + ext + Math.PI / 2, a * 0.8), h + ext + Math.PI / 2)}" fill="#ef4444"/>`;
}
const lbl = add(P[1], Math.PI, e + 4);
svg += `<circle cx="${f(P[0][0])}" cy="${f(P[0][1])}" r="4.5" fill="#16a34a"/>`;
svg += `<text x="${f(P[0][0] + (n > 6 ? 4 : 9))}" y="${f(P[0][1] + (n > 6 ? 22 : -9))}" text-anchor="start" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#16a34a">départ</text>`;
svg += `<text x="${f(lbl[0])}" y="${f(lbl[1] + 5)}" text-anchor="end" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#ef4444">rotation</text>`;
const name = NAMES[n] || `un polygone régulier à ${n} côtés`;
return `<div class="geo-figure-wrapper" style="text-align:center; margin:12px 0;"><svg class="geo-svg-figure" viewBox="0 0 ${f(W)} ${f(H)}" width="${Math.round(W)}" height="${Math.round(H)}" style="max-width:${Math.round(W)}px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Le lutin trace ${name} : à chaque sommet, il tourne du même angle.">${svg}</svg></div>`;
},
_scratchPolyN(q, hide) {
const txt = `${q.title || ''} ${String(q.statement || '').replace(/<[^>]*>/g, ' ')}`;
const NAMES = [[/triangle/i, 3], [/carré/i, 4], [/pentagone/i, 5], [/hexagone/i, 6], [/heptagone/i, 7], [/octogone/i, 8], [/ennéagone/i, 9], [/dodécagone/i, 12], [/décagone/i, 10]];
const rep = /répéter\s*\$?(\d+)\$?\s*fois/.exec(txt);
const byName = NAMES.find(([re]) => re.test(txt));
const n = rep ? +rep[1] : byName ? byName[1] : 5;
return hide ? (n === 5 ? 6 : 5) : n;
},
_h5_cfg5A1() {
const SEQ = "**Programme de calcul en blocs** : le bloc « réponse » contient le nombre saisi ; dans un calcul imbriqué, le bloc le plus à l'intérieur est calculé en premier.";
const POLY = (q) => "**Polygone régulier dans Scratch** : pour tracer un polygone régulier à $n$ côtés, le lutin tourne $n$ fois d'un même angle et fait un tour complet ; l'angle de rotation vaut donc $360° \\div n$.\n" + this._scratchPolyFig(this._scratchPolyN(q, /Reconnaissance/.test(q.title || ''))) + "\nÀ chaque sommet, le lutin tourne du même angle (en rouge) ; toutes ces rotations mises bout à bout font un tour complet.";
return {
old: [3, 2, 1, 1],
forceH2: true,
force1: /./,
ban: /^Angle de rotation pour un/,
h1: [
[/Programme de calcul à 2 étapes/, "Commence par le bloc le plus à l'intérieur, puis effectue le calcul qui l'entoure."],
[/Programme de calcul/, "Remplace la réponse par le nombre de départ, puis applique l'instruction de calcul."],
[/Angle pour tracer/, q => { const m = /tracer (.+?) dans/.exec(q.title); return `Pour tracer ${m ? m[1] : 'ce polygone'}, le lutin doit faire un tour complet en tournant autant de fois que la figure a de côtés.`; }],
[/Distance totale/, "Le lutin avance de la même distance à chaque répétition."],
[/Retrouver le nombre de départ/, "Remonte les calculs, du bloc le plus à l'extérieur vers le plus à l'intérieur, avec les opérations inverses."],
[/Angle de rotation pour un/, q => { const m = /pour un (.+?) \(/.exec(q.title); return `Pour un ${m ? m[1] : 'polygone régulier'}, un tour complet est partagé en autant d'angles égaux que la figure a de côtés.`; }],
[/programme avec le carré/, "« réponse » apparaît deux fois dans le bloc. Remplace-la les deux fois, puis commence par le bloc le plus à l'intérieur."],
[/Reconnaissance de figure/, "Compte le nombre de répétitions et vérifie que les rotations font un tour complet."]
],
h2: [
[/Angle|figure/, POLY],
[/Distance/, "**Boucle « répéter »** : les blocs placés à l'intérieur sont exécutés autant de fois que le nombre indiqué."]
],
h2def: [SEQ, SEQ, SEQ, SEQ],
f: {
1: ['ordre_instructions', 'boucle_simple'],
2: ['perimetre_dessin', 'nb_repetitions', 'apres_boucle'],
3: ['formule_blocs', 'erreur_script', 'perimetre_angle'],
4: ['deux_figures', 'escalier', 'formule_inverse']
}
};
},
_h5_gen5A1(t, fam) {
const R = (a, b, ex) => this.randInt(a, b, ex);
const LOOP = "**Boucle « répéter $n$ fois »** : les blocs placés à l'intérieur de la boucle sont exécutés $n$ fois de suite, dans l'ordre.";
const POLY = (n) => "**Polygone régulier dans Scratch** : pour tracer un polygone régulier à $n$ côtés, le lutin avance et tourne $n$ fois du même angle ; il fait un tour complet, donc l'angle de rotation vaut $360° \\div n$.\n" + this._scratchPolyFig(n) + "\nÀ chaque sommet, le lutin tourne du même angle (en rouge) ; toutes ces rotations mises bout à bout font un tour complet.";
const FORM = "**Programme de calcul en blocs** : le bloc « réponse » contient le nombre saisi ; dans un calcul imbriqué, le bloc le plus à l'intérieur est calculé en premier.";
const APL = '**Pour aller plus loin** (notion étudiée en 4e).';
if (fam === 'variable_modifiee') fam = this.randChoice(['boucle_compteur', 'boucle_mult', 'boucle_somme']);
if (fam === 'ordre_instructions') {
const ang = R(3, 17) * 10;
const ask = this.randChoice(['Nombre de pas ?', 'Combien de pas ?', 'Longueur du trait ?']);
const msg = this.randChoice(['Terminé !', 'Fini !', 'Voilà !', "J'ai fini !"]);
const txt = { ask: `demander [${ask}] et attendre`, pen: "stylo en position d'écriture", move: 'avancer de (réponse)', turn: `tourner de ${ang} degrés`, say: `dire [${msg}]` };
const L = {};
this.shuffle(['A', 'B', 'C', 'D', 'E']).forEach((k, i) => { L[Object.keys(txt)[i]] = k; });
const blocs = Object.fromEntries(Object.keys(txt).map((r) => [L[r], txt[r]]).sort(([a], [b]) => a.localeCompare(b)));
const seq = (...roles) => roles.map((r) => L[r]).join(', ');
const good = seq('ask', 'pen', 'move', 'turn', 'say');
return this._h5_mcq({
title: 'Ordonner les instructions d\'un script',
statement: `On veut écrire un script qui **demande une longueur**, **baisse le stylo**, **trace un trait de cette longueur**, **tourne de $${ang}$ degrés**, puis annonce que c'est fini. On dispose des blocs :\n${Object.entries(blocs).map(([k, v]) => `- **${k}** : « ${v} »`).join('\n')}\n**Dans quel ordre faut-il les placer sous le drapeau vert ?**`,
hint1: 'Le bloc « réponse » ne contient le nombre saisi qu\'une fois la question posée, et le stylo doit être baissé avant de tracer.',
hint2: "**Séquence d'instructions** : les blocs s'exécutent de haut en bas, dans l'ordre de l'énoncé ; le premier bloc à placer est donc celui qui pose la question.",
solution: `On pose d'abord la question (**${L.ask}**), on baisse le stylo (**${L.pen}**), on trace le trait de la longueur saisie (**${L.move}**), on tourne de $${ang}$ degrés (**${L.turn}**), puis on annonce la fin (**${L.say}**).\n**Conclusion** : l'ordre est ${good}. (Inverser ${L.move} et ${L.turn} ferait tourner le lutin avant de tracer : le trait ne partirait pas dans la même direction.)`,
_v: { k: '5A1.ord', blocs }
}, good, [seq('ask', 'pen', 'turn', 'move', 'say'), seq('move', 'ask', 'pen', 'turn', 'say'), seq('ask', 'move', 'pen', 'turn', 'say')]);
}
if (fam === 'boucle_simple') {
const n = R(3, 9), isDist = R(0, 1) === 1;
const u = isDist ? R(4, 10) * 5 : R(2, 5);
const html = this.renderScratch(['quand drapeau vert pressé', `répéter ${n} fois`, isDist ? `    avancer de ${u}` : `    attendre ${u} secondes`]);
const res = n * u;
return this._h5_q({
title: 'Prévoir l\'effet d\'une boucle',
statement: `On exécute le script suivant :\n${html}\n**${isDist ? 'De combien de pas le lutin a-t-il avancé au total ?' : 'Combien de secondes ce script dure-t-il au total ?'}**`,
answer: String(res),
hint1: 'Repère combien de fois le bloc placé dans la boucle est exécuté, et ce qu\'il fait à chaque passage.',
hint2: LOOP + (isDist ? ` Ici, à chaque passage, le lutin avance de $${u}$ pas.` : ` Ici, chaque passage dure $${u}$ secondes.`),
solution: `Le bloc placé dans la boucle est exécuté $${n}$ fois : $${n} \\times ${u} = ${res}$.\n**Conclusion** : ${isDist ? `le lutin a avancé de $${res}$ pas` : `le script dure $${res}$ secondes`}.`,
_v: { k: '5A1.simple', n, u }
});
}
if (fam === 'apres_boucle') {
const n = R(3, 8), L = R(2, 9) * 5;
let M = R(1, 9) * 10;
if (M === L) M += 10;
const html = this.renderScratch(['quand drapeau vert pressé', `répéter ${n} fois`, `    avancer de ${L}`, `avancer de ${M}`]);
const res = n * L + M;
return this._h5_q({
title: 'Instruction placée après une boucle',
statement: `On exécute le script suivant :\n${html}\n**De combien de pas le lutin a-t-il avancé au total ?**`,
answer: String(res),
hint1: 'Regarde bien quel bloc « avancer » est à l\'intérieur de la boucle et lequel est placé en dessous.',
hint2: LOOP + ` Ici, la boucle fait avancer le lutin de $${n} \\times ${L}$ pas ; le dernier bloc, placé après la boucle, n'est exécuté qu'une fois.`,
solution: `**Étape 1** : dans la boucle, le lutin avance de $${n} \\times ${L} = ${n * L}$ pas.\n**Étape 2** : le bloc placé après la boucle n'est exécuté qu'une seule fois : $${M}$ pas de plus.\n**Étape 3** : $${n * L} + ${M} = ${res}$.\n**Conclusion** : le lutin a avancé de $${res}$ pas.`,
_v: { k: '5A1.apres', n, L, M }
});
}
if (fam === 'formule_blocs') {
const a = R(2, 9);
let b = R(2, 9);
if (b === a) b = b === 9 ? 2 : b + 1;
const form = R(1, 4);
const V = {
1: { bloc: `((réponse + ${a}) * ${b})`, first: `x + ${a}`, then: `multiplié par $${b}$`, ok: `$(x + ${a}) \\times ${b}$`, bad: [`$x + ${a} \\times ${b}$`, `$x \\times ${b} + ${a}$`, `$(x + ${b}) \\times ${a}$`] },
2: { bloc: `((réponse * ${b}) + ${a})`, first: `x \\times ${b}`, then: `augmenté de $${a}$`, ok: `$x \\times ${b} + ${a}$`, bad: [`$(x + ${a}) \\times ${b}$`, `$x \\times (${b} + ${a})$`, `$x \\times ${a} + ${b}$`] },
3: { bloc: `((réponse - ${a}) * ${b})`, first: `x - ${a}`, then: `multiplié par $${b}$`, ok: `$(x - ${a}) \\times ${b}$`, bad: [`$x - ${a} \\times ${b}$`, `$x \\times ${b} - ${a}$`, `$(x - ${b}) \\times ${a}$`] },
4: { bloc: `((réponse * ${b}) - ${a})`, first: `x \\times ${b}`, then: `diminué de $${a}$`, ok: `$x \\times ${b} - ${a}$`, bad: [`$(x - ${a}) \\times ${b}$`, `$${a} - x \\times ${b}$`, `$x \\times ${a} - ${b}$`] }
}[form];
const html = this.renderScratch(['quand drapeau vert pressé', 'demander [Choisir un nombre] et attendre', `dire ${V.bloc}`]);
return this._h5_mcq({
title: 'Du script à l\'expression',
statement: `On exécute le script suivant :\n${html}\nOn note $x$ le nombre saisi.\n**Quelle expression donne le nombre dit par le lutin ?**`,
hint1: 'Repère le bloc le plus à l\'intérieur : c\'est le calcul effectué en premier.',
hint2: FORM + ` Ici, le premier calcul est $${V.first}$.`,
solution: `Le bloc le plus à l'intérieur donne $${V.first}$. Ce résultat est ensuite ${V.then}.\n**Conclusion** : le lutin dit ${V.ok}.`,
_v: { k: '5A1.frm', form, a, b }
}, V.ok, V.bad);
}
if (fam === 'formule_inverse') {
const x = R(2, 12), form = R(1, 2), a = R(2, 9), b = R(2, 6);
const c = form === 1 ? R(1, Math.min(15, (x + a) * b - 1)) : R(2, 5);
const F = form === 1 ? (x + a) * b - c : (x * b + a) * c;
const html = this.renderScratch(['quand drapeau vert pressé', 'demander [Choisir un nombre] et attendre', form === 1 ? `dire (((réponse + ${a}) * ${b}) - ${c})` : `dire (((réponse * ${b}) + ${a}) * ${c})`]);
const s1 = form === 1 ? F + c : F / c, s2 = form === 1 ? s1 / b : s1 - a;
return this._h5_q({
title: 'Défi : retrouver le nombre saisi',
statement: `Un lutin exécute le script suivant :\n${html}\nÀ la fin, **le lutin dit $${F}$**.\n**Quel nombre a été saisi ?**`,
answer: String(x),
hint1: 'Pars du résultat et remonte les calculs, du bloc le plus à l\'extérieur vers le plus à l\'intérieur, avec les opérations inverses.',
hint2: FORM + (form === 1 ? ` Le dernier calcul effectué retire $${c}$ : commence donc par ajouter $${c}$ au nombre dit.` : ` Le dernier calcul effectué multiplie par $${c}$ : commence donc par diviser le nombre dit par $${c}$.`),
solution: form === 1
? `On remonte les calculs avec les opérations inverses :\n$${F} + ${c} = ${s1}$, puis $${s1} \\div ${b} = ${s2}$, puis $${s2} - ${a} = ${x}$.\n**Conclusion** : le nombre saisi est $${x}$.`
: `On remonte les calculs avec les opérations inverses :\n$${F} \\div ${c} = ${s1}$, puis $${s1} - ${a} = ${s2}$, puis $${s2} \\div ${b} = ${x}$.\n**Conclusion** : le nombre saisi est $${x}$.`,
_v: { k: '5A1.inv', form, F, a, b, c }
});
}
if (fam === 'boucle_compteur') {
const x0 = R(1, 20), n = R(3, 9), k = R(2, 12);
const html = this.renderScratch(['quand drapeau vert pressé', `mettre [X] à ${x0}`, `répéter ${n} fois`, `    ajouter ${k} à [X]`, 'dire (X)']);
return this._h5_q({
title: 'Pour aller plus loin : variable modifiée dans une boucle',
statement: `${APL} On exécute le script suivant :\n${html}\n**Quelle valeur le lutin affiche-t-il ?**`,
answer: String(x0 + n * k),
hint1: 'Suis l\'évolution de la variable tour de boucle après tour de boucle (tu peux faire un tableau).',
hint2: LOOP + ' « ajouter $k$ à [X] » augmente la valeur de X de $k$.',
solution: `**Étape 1** : au départ, $X = ${x0}$.\n**Étape 2** : la boucle ajoute $${k}$ à $X$, $${n}$ fois : $${n} \\times ${k} = ${n * k}$.\n**Étape 3** : $X = ${x0} + ${n * k} = ${x0 + n * k}$.\n**Conclusion** : le lutin affiche $${x0 + n * k}$.`,
_v: { k: '5A1.cnt', x0, n, kk: k }
});
}
if (fam === 'perimetre_angle') {
const n = this.randChoice([3, 4, 5, 6, 8, 9, 10, 12]), L = R(2, Math.min(12, Math.floor(84 / n))) * 10, a = 360 / n;
return this._h5_q({
title: 'Polygone qui se referme : longueur tracée',
statement: `Stylo baissé, un lutin répète « avancer de ${L}, tourner de $${a}$ degrés » jusqu'à ce que la figure se referme exactement pour la première fois.\n**Quelle longueur totale (en pas) le lutin a-t-il tracée ?**`,
answer: String(n * L),
hint1: "Trouve d'abord le nombre de côtés de la figure à partir de l'angle de rotation, puis pense à la longueur de chaque côté.",
hint2: `Au total, le lutin tourne de $360°$ : pose $360 \\div ${a}$ pour obtenir le nombre de côtés ; chacun mesure $${L}$ pas.`,
solution: `**Étape 1** : le lutin fait un tour complet, donc il tourne $360 \\div ${a} = ${n}$ fois : la figure a $${n}$ côtés.\n**Étape 2** : $${n} \\times ${L} = ${n * L}$ pas.\n**Conclusion** : le lutin a tracé $${n * L}$ pas.`,
_v: { k: '5A1.pa', n, L }
});
}
if (fam === 'deux_figures') {
const NS = [3, 4, 5, 6, 8], n1 = this.randChoice(NS), n2 = this.randChoice(NS.filter(x => x !== n1)), L1 = R(2, 8) * 10, L2 = R(2, 8) * 10;
const html = this.renderScratch(['quand drapeau vert pressé', `répéter ${n1} fois`, `    avancer de ${L1}`, `    tourner de ${360 / n1} degrés`, `répéter ${n2} fois`, `    avancer de ${L2}`, `    tourner de ${360 / n2} degrés`]);
return this._h5_q({
title: 'Défi : deux polygones à la suite',
statement: `Le stylo du lutin est en position d'écriture. On exécute le script :\n${html}\n**Quelle distance totale (en pas) le lutin parcourt-il, stylo baissé ?** (Un segment parcouru deux fois compte deux fois.)`,
answer: String(n1 * L1 + n2 * L2),
hint1: "Traite les deux boucles l'une après l'autre : chacune trace son propre polygone.",
hint2: LOOP + ` Ici, la première boucle trace $${n1} \\times ${L1}$ pas ; calcule de même pour la seconde, puis ajoute.`,
solution: `**Étape 1** : pendant la première boucle, le lutin parcourt $${n1} \\times ${L1} = ${n1 * L1}$ pas.\n**Étape 2** : pendant la seconde boucle, il parcourt $${n2} \\times ${L2} = ${n2 * L2}$ pas.\n**Étape 3** : $${n1 * L1} + ${n2 * L2} = ${n1 * L1 + n2 * L2}$.\n**Conclusion** : le lutin parcourt $${n1 * L1 + n2 * L2}$ pas. (Les deux polygones partent du même point dans la même direction : leurs premiers côtés se superposent en partie, mais la question porte sur la distance parcourue.)`,
_v: { k: '5A1.2f', n1, n2, L1, L2 }
});
}
if (fam === 'perimetre_dessin') {
const n = this.randChoice([3, 4, 5, 6, 8, 10]), L = R(2, Math.min(12, Math.floor(84 / n))) * 10;
const lines = ['quand drapeau vert pressé', `répéter ${n} fois`, `    avancer de ${L}`, `    tourner de ${360 / n} degrés`];
return this._h5_q({
title: 'Longueur totale tracée par le lutin',
statement: `Le stylo du lutin est en position d'écriture. On exécute le script :\n${this.renderScratch(lines)}\n**Quelle longueur totale (en pas) le lutin a-t-il tracée ?**`,
answer: String(n * L),
hint1: 'Compte combien de fois le bloc « avancer » est exécuté, et de combien de pas à chaque fois.',
hint2: LOOP + ` Ici, à chaque passage, le lutin trace $${L}$ pas.`,
solution: `Le bloc « avancer de $${L}$ » est exécuté $${n}$ fois : $${n} \\times ${L} = ${n * L}$ pas.\n**Conclusion** : $${n * L}$ pas.`,
_v: { k: '5A1.per', n, L }
});
}
if (fam === 'nb_repetitions') {
const n = this.randChoice([3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20]), a = 360 / n;
return this._h5_q({
title: 'Nombre de côtés d\'après l\'angle de rotation',
statement: `Un lutin trace un polygone régulier avec le script : « répéter $n$ fois : avancer de ${R(2, 4) * 10}, tourner de $${a}$ degrés ».\n**Quelle doit être la valeur de $n$ pour que la figure se referme exactement ?**`,
answer: String(n),
hint1: 'Au total, le lutin doit tourner d\'un tour complet : combien de rotations de cet angle faut-il ?',
hint2: POLY(n === 5 ? 6 : 5) + ` Ici, chaque rotation vaut $${a}°$.`,
solution: `Le lutin doit tourner de $360°$ au total : $360 \\div ${a} = ${n}$.\n**Conclusion** : $n = ${n}$ (polygone régulier à $${n}$ côtés).`,
_v: { k: '5A1.rep', a }
});
}
if (fam === 'boucle_mult') {
const x0 = R(1, 5), n = R(3, 6), m = this.randChoice([2, 3]);
const html = this.renderScratch(['quand drapeau vert pressé', `mettre [X] à ${x0}`, `répéter ${n} fois`, `    mettre [X] à (X * ${m})`, 'dire (X)']);
return this._h5_q({
title: 'Pour aller plus loin : boucle et multiplications successives',
statement: `${APL} On exécute le script suivant :\n${html}\n**Quelle valeur le lutin affiche-t-il ?**`,
answer: String(x0 * Math.pow(m, n)),
hint1: 'À chaque tour, la nouvelle valeur de X est calculée à partir de l\'ancienne : fais un tableau tour par tour.',
hint2: LOOP + ' « mettre [X] à (X * m) » remplace X par son produit par $m$.',
solution: `Valeurs successives de $X$ : $${Array.from({ length: n + 1 }, (_, i) => x0 * Math.pow(m, i)).join(' \\to ')}$.\nAutrement dit $X = ${x0} \\times ${m}^{${n}}$.\n**Conclusion** : le lutin affiche $${x0 * Math.pow(m, n)}$.`,
_v: { k: '5A1.mul', x0, n, m }
});
}
if (fam === 'erreur_script') {
const n = this.randChoice([3, 5, 6, 8]), wrong = this.randChoice([60, 90, 120, 45].filter(x => x !== 360 / n && x !== 180 - 360 / n));
const L = R(3, 6) * 10, nom = this.randChoice(['Noé', 'Inès', 'Adam', 'Jade', 'Malo', 'Lina']);
const NM = { 3: 'un triangle équilatéral', 5: 'un pentagone régulier', 6: 'un hexagone régulier', 8: 'un octogone régulier' };
return this._h5_mcq({
title: 'Corriger un script de dessin',
statement: `Pour tracer ${NM[n]}, ${nom} écrit : « répéter $${n}$ fois : avancer de ${L}, tourner de $${wrong}$ degrés ». La figure ne se referme pas correctement.\n**Quelle correction faut-il faire ?**`,
hint1: 'Combien de degrés le lutin tourne-t-il au total avec ce script ? Combien devrait-il tourner pour revenir à son point de départ dans la bonne direction ?',
hint2: POLY(n) + ` Ici, le polygone a $${n}$ côtés.`,
solution: `Avec ce script, le lutin tourne au total de $${n} \\times ${wrong} = ${n * wrong}°$ au lieu de $360°$.\nIl faut tourner de $360 \\div ${n} = ${360 / n}°$ à chaque fois.\n**Conclusion** : remplacer $${wrong}$ par $${360 / n}$.`,
_v: { k: '5A1.err', n, wrong }
}, `Remplacer ${wrong} par ${360 / n}`, [`Remplacer ${wrong} par ${180 - 360 / n}`, `Répéter ${n + 1} fois au lieu de ${n}`, `Remplacer « avancer de ${L} » par « avancer de ${L * n} »`]);
}
if (fam === 'boucle_somme') {
const n = R(4, 10);
const html = this.renderScratch(['quand drapeau vert pressé', 'mettre [i] à 0', 'mettre [S] à 0', `répéter ${n} fois`, '    ajouter 1 à [i]', '    ajouter (i) à [S]', 'dire (S)']);
return this._h5_q({
title: 'Pour aller plus loin : boucle avec deux variables',
statement: `${APL} On exécute le script suivant :\n${html}\n**Quelle valeur le lutin affiche-t-il ?**`,
answer: String(n * (n + 1) / 2),
hint1: 'Fais un tableau avec une ligne par tour de boucle : valeur de i, puis valeur de S après l\'ajout.',
hint2: LOOP + " L'ordre des blocs dans la boucle compte : ici, i augmente avant d'être ajouté à S.",
solution: `À chaque tour, $i$ prend les valeurs $1, 2, \\dots, ${n}$ et on les ajoute à $S$ :\n$S = ${Array.from({ length: n }, (_, i) => i + 1).join(' + ')} = ${n * (n + 1) / 2}$.\n**Conclusion** : le lutin affiche $${n * (n + 1) / 2}$.`,
_v: { k: '5A1.sum', n }
});
}
const n = R(3, 8), h = R(2, Math.min(6, Math.floor(34 / n))) * 10, l = R(2, Math.min(6, Math.floor(46 / n))) * 10;
const html = this.renderScratch(['quand drapeau vert pressé', `répéter ${n} fois`, `    avancer de ${h}`, '    tourner de 90 degrés', `    avancer de ${l}`, '    tourner à gauche de 90 degrés']);
return this._h5_q({
title: 'Défi : prévoir un dessin (escalier)',
statement: `Le lutin, stylo baissé, est orienté vers le haut. On exécute le script :\n${html}\n(« tourner ↻ » fait tourner dans le sens des aiguilles d'une montre, « tourner ↺ » dans l'autre sens.)\n**Quelle longueur totale (en pas) le lutin a-t-il tracée ?**`,
answer: String(n * (h + l)),
hint1: 'Décris le dessin obtenu après un tour de boucle (une « marche »), puis compte les marches.',
hint2: LOOP + ' Seuls les blocs « avancer » tracent un trait ; les rotations ne changent que la direction.',
solution: `Un tour de boucle trace une marche : $${h}$ pas vers le haut puis $${l}$ pas vers la droite, soit $${h + l}$ pas.\nLa boucle est répétée $${n}$ fois : $${n} \\times ${h + l} = ${n * (h + l)}$ pas.\n**Conclusion** : $${n * (h + l)}$ pas (le dessin est un escalier de $${n}$ marches).`,
_v: { k: '5A1.esc', n, h, l }
});
}
});
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6Fgrid(start, target) {
const n = 8, s = 26, x0 = 30, yTop = 12;
const W = x0 + n * s + 12, H = yTop + n * s + 30;
let inner = '';
for (let i = 0; i <= n; i++) {
inner += `<line x1="${x0 + i * s}" y1="${yTop}" x2="${x0 + i * s}" y2="${yTop + n * s}" stroke="var(--border-color, #94a3b8)" stroke-width="1"/>`;
inner += `<line x1="${x0}" y1="${yTop + i * s}" x2="${x0 + n * s}" y2="${yTop + i * s}" stroke="var(--border-color, #94a3b8)" stroke-width="1"/>`;
}
for (let i = 0; i < n; i++) {
inner += this._6svgText(x0 + i * s + s / 2, yTop + n * s + 18, 'ABCDEFGH'[i], { size: 11, weight: '700' });
inner += this._6svgText(x0 - 10, yTop + (n - 1 - i) * s + s / 2 + 4, String(i + 1), { size: 11, weight: '700' });
}
const cell = (p, color, label) => {
const cx = x0 + (p[0] - 1) * s + s / 2, cy = yTop + (n - p[1]) * s + s / 2;
return `<circle cx="${cx}" cy="${cy}" r="9" fill="${color}" fill-opacity="0.85"/>` + this._6svgText(cx, cy + 4, label, { size: 10, fill: '#ffffff', weight: '800' });
};
inner += cell(start, '#7c3aed', 'R');
if (target) inner += cell(target, '#15803d', 'T');
const nomCase = (p) => 'ABCDEFGH'[p[0] - 1] + p[1];
return this._6svg(W, H, inner, 260).replace('<svg ', `<svg role="img" aria-label="Quadrillage : colonnes A à H, lignes 1 à 8 de bas en haut. Le robot R est en ${nomCase(start)}.${target ? ` La case à atteindre, T, est ${nomCase(target)}.` : ''}" `);
},
_6Fcell(p) {
return 'ABCDEFGH'[p[0] - 1] + p[1];
},
_6FDIRS: {
D: { dx: 1, dy: 0, txt: 'vers la droite', arrow: '→' },
G: { dx: -1, dy: 0, txt: 'vers la gauche', arrow: '←' },
H: { dx: 0, dy: 1, txt: 'vers le haut', arrow: '↑' },
B: { dx: 0, dy: -1, txt: 'vers le bas', arrow: '↓' }
},
_6Frun(start, moves, reps = 1) {
let [c, r] = start;
for (let k = 0; k < reps; k++) {
for (const [d, nb] of moves) {
c += this._6FDIRS[d].dx * nb;
r += this._6FDIRS[d].dy * nb;
if (c < 1 || c > 8 || r < 1 || r > 8) return null;
}
}
return [c, r];
},
_6FmoveTxt(m) {
const d = this._6FDIRS[m[0]];
return `${m[1]} case${m[1] > 1 ? 's' : ''} ${d.txt} (${d.arrow})`;
},
_6FrandomProg(nMoves, maxStep, reps = 1) {
for (let tries = 0; tries < 200; tries++) {
const start = [this.randInt(1, 8), this.randInt(1, 8)];
const moves = [];
let last = null;
for (let i = 0; i < nMoves; i++) {
let d;
do { d = this.randChoice(['D', 'G', 'H', 'B']); } while (d === last);
last = d;
moves.push([d, this.randInt(1, maxStep)]);
}
const end = this._6Frun(start, moves, reps);
if (end && (end[0] !== start[0] || end[1] !== start[1])) return { start, moves, end };
}
return { start: [2, 2], moves: [['D', 2], ['H', 3]], end: [4, 5] };
},
_6FcellDistractors(start, moves, reps, end) {
const swapV = moves.map(([d, n]) => [d === 'H' ? 'B' : d === 'B' ? 'H' : d, n]);
const swapH = moves.map(([d, n]) => [d === 'D' ? 'G' : d === 'G' ? 'D' : d, n]);
const cands = [];
const add = p => { if (p && p[0] >= 1 && p[0] <= 8 && p[1] >= 1 && p[1] <= 8) cands.push(this._6Fcell(p)); };
const run = (mv, rp) => {
let [c, r] = start;
for (let k = 0; k < rp; k++) for (const [d, n] of mv) { c += this._6FDIRS[d].dx * n; r += this._6FDIRS[d].dy * n; }
return [c, r];
};
add(run(swapV, reps));
add(run(swapH, reps));
if (reps > 1) add(run(moves, 1));
add([end[0] + 1, end[1]]);
add([end[0], end[1] - 1]);
add([end[0] - 1, end[1] + 1]);
add([end[1], end[0]]);
return this.shuffle(cands.filter(c => c !== this._6Fcell(end)));
},
_6Ftrace(start, moves, reps = 1) {
let [c, r] = start;
const tours = [];
for (let k = 0; k < reps; k++) {
const cells = [this._6Fcell([c, r])];
for (const [d, nb] of moves) {
c += this._6FDIRS[d].dx * nb;
r += this._6FDIRS[d].dy * nb;
cells.push(this._6Fcell([c, r]));
}
tours.push(cells.join(' → '));
}
return tours;
},
_6Fcarte([o, a]) {
return o === '+' ? `ajouter $${a}$` : o === '-' ? `retirer $${a}$` : `multiplier par $${a}$`;
},
_6FlisteCartes(ops) {
return ops.map((op, i) => `${i + 1}. carte « ${this._6Fcarte(op)} »`).join('\n');
},
_6FexecCartes(x, ops) {
const sym = o => (o === '*' ? '\\times' : o);
let v = x;
const calculs = ops.map(([o, a]) => {
const nv = o === '+' ? v + a : o === '-' ? v - a : v * a;
const tex = `${v} ${sym(o)} ${a} = ${nv}`;
v = nv;
return tex;
});
return {
out: v,
calculs,
premier: `${x} ${sym(ops[0][0])} ${ops[0][1]}`,
etapes: calculs.map((c, i) => `Carte ${i + 1} (« ${this._6Fcarte(ops[i])} ») : $${c}$.`).join('\n')
};
},
_6FtireCartes(n, xMax = 15) {
for (let tries = 0; tries < 200; tries++) {
const x = this.randInt(2, xMax);
const ops = this.shuffle([['+', this.randInt(2, 12)], ['*', this.randInt(2, 6)], ['-', this.randInt(1, 9)]]).slice(0, n);
let v = x, ok = true;
for (const [o, a] of ops) {
v = o === '+' ? v + a : o === '-' ? v - a : v * a;
if (v <= 0) { ok = false; break; }
}
if (ok) return { x, ops };
}
return { x: 5, ops: [['+', 3], ['*', 2]] };
},
generate6A1(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const base = (title, extra) => Object.assign({ chapterId: '6A1', tier: t, title: t === 4 ? `Défi : ${title}` : title, skill: 'Modéliser' }, extra);
const gridIntro = (start) => `Un robot R se déplace sur le quadrillage ci-dessous (colonnes A à H, lignes 1 à 8). Il part de la case **${this._6Fcell(start)}**.\n${this._6Fgrid(start)}`;
const progList = (moves) => moves.map(m => `- avancer de ${this._6FmoveTxt(m)}`).join('\n');
if (t === 1) {
const sub = this.randChoice(['case', 'calc', 'pas']);
if (sub === 'case') {
const { start, moves, end } = this._6FrandomProg(this.randInt(2, 3), 4);
const q = base("Exécuter une séquence d'instructions", {
statement: `${gridIntro(start)}\nIl exécute dans l'ordre les instructions suivantes :\n\n${progList(moves)}\n\n**Sur quelle case arrive-t-il ?**`,
hint1: "Exécute les instructions une par une, dans l'ordre, en suivant le robot avec ton doigt.",
hint2: "Droite/gauche : on change de colonne (lettre). Haut/bas : on change de ligne (numéro).",
solution: `On suit le trajet en notant la case atteinte après chaque instruction : ${this._6Ftrace(start, moves)[0]}.\nLe robot arrive en **${this._6Fcell(end)}**.`,
_v: { k: '6A1.case', start, moves, reps: 1 }
});
return this._6mcq(q, this._6Fcell(end), this._6FcellDistractors(start, moves, 1, end));
}
if (sub === 'calc') {
const { x, ops } = this._6FtireCartes(2);
const r = this._6FexecCartes(x, ops);
return base("Programme de calcul à cartes", {
statement: `Un programme de calcul s'écrit avec des cartes, à appliquer dans l'ordre :\n\n${this._6FlisteCartes(ops)}\n\nOn donne le nombre $${x}$ en **entrée**. **Quel nombre obtient-on en sortie ?**`,
type: 'exact', answer: String(r.out), placeholder: 'Ex : 12',
hint1: "Applique les cartes dans l'ordre : le nombre obtenu avec une carte est le nombre de départ de la carte suivante.",
hint2: `Commence par calculer $${r.premier}$.`,
solution: `L'entrée est $${x}$.\n${r.etapes}\nLa sortie est **$${r.out}$**.`,
_v: { k: '6A1.calc', x, ops }
});
}
const { start, moves } = this._6FrandomProg(this.randInt(3, 4), 4);
const total = moves.reduce((s, m) => s + m[1], 0);
return base("Compter les déplacements", {
statement: `${gridIntro(start)}\nIl exécute les instructions :\n\n${progList(moves)}\n\n**Combien de cases le robot a-t-il parcourues au total ?**`,
type: 'exact', answer: String(total), placeholder: 'Ex : 9',
hint1: "Additionne les nombres de cases de chaque instruction.",
hint2: "Le sens du déplacement ne change pas le nombre de cases parcourues.",
solution: `$$${moves.map(m => m[1]).join(' + ')} = ${total}$$\nLe robot a parcouru $${total}$ cases.`,
_v: { k: '6A1.pas', moves }
});
}
if (t === 2) {
const sub = this.randChoice(['repete', 'poly', 'score']);
if (sub === 'repete') {
const reps = this.randInt(2, 3);
const { start, moves, end } = this._6FrandomProg(2, 2, reps);
const q = base("Répéter une séquence (boucle)", {
statement: `${gridIntro(start)}\nIl exécute le programme suivant :\n\n**Répéter ${reps} fois :**\n${progList(moves)}\n\n**Sur quelle case arrive-t-il ?**`,
hint1: `Les deux instructions sont exécutées ${reps} fois de suite, dans l'ordre.`,
hint2: "Tu peux calculer le déplacement d'une seule répétition puis le multiplier.",
solution: `On note la case atteinte après chaque instruction.\n${this._6Ftrace(start, moves, reps).map((tr, i) => `Répétition ${i + 1} : ${tr}.`).join('\n')}\nAprès ${reps} répétitions, le robot arrive en **${this._6Fcell(end)}**.`,
_v: { k: '6A1.case', start, moves, reps }
});
return this._6mcq(q, this._6Fcell(end), this._6FcellDistractors(start, moves, reps, end));
}
if (sub === 'poly') {
const P = this.randChoice([[3, 120, 'un triangle équilatéral'], [4, 90, 'un carré'], [5, 72, 'un pentagone régulier'], [6, 60, 'un hexagone régulier'], [8, 45, 'un octogone régulier']]);
const d = this.randChoice([20, 25, 30, 40, 45, 50, 60, 75, 80, 100].filter((x) => P[0] * x < 600));
const html = this.renderScratch([
'quand drapeau cliqué',
'stylo en position d\'écriture',
`répéter ${P[0]} fois`,
`    avancer de ${d} pas`,
`    tourner droite de ${P[1]} degrés`
]);
return base("Figure tracée par une boucle", {
statement: `Le lutin exécute le script suivant et trace ${P[2]}.\n${html}\n**Quelle est la longueur totale (en pas) du tracé ?**`,
type: 'exact', answer: String(P[0] * d), placeholder: 'Ex : 160',
hint1: `Le bloc « avancer de ${d} pas » est exécuté ${P[0]} fois.`,
hint2: "Une boucle « répéter n fois » exécute n fois les blocs qu'elle contient.",
solution: `$$${P[0]} \\times ${d} = ${P[0] * d}$$\nLe tracé mesure $${P[0] * d}$ pas.`,
_v: { k: '6A1.poly', n: P[0], d }
});
}
const s0 = this.randInt(1, 20), k = this.randInt(3, 10), a = this.randInt(2, 15);
return base("Répéter une carte (boucle)", {
statement: `Un programme de calcul reçoit le nombre $${s0}$ en **entrée**. Il exécute :\n\n**Répéter ${k} fois :**\n- carte « ajouter $${a}$ »\n\n**Quel nombre obtient-on en sortie ?**`,
type: 'exact', answer: String(s0 + k * a), placeholder: 'Ex : 50',
hint1: `La boucle applique la carte $${k}$ fois de suite : à chaque passage, on ajoute $${a}$ au nombre obtenu au passage précédent.`,
hint2: `Commence par calculer $${s0} + ${a}$ : c'est le nombre obtenu après le premier passage.`,
solution: `**Étape 1.** La boucle applique $${k}$ fois la carte : elle ajoute en tout $${k} \\times ${a} = ${k * a}$.\n**Étape 2.** On part de l'entrée : $${s0} + ${k * a} = ${s0 + k * a}$.\nLa sortie est **$${s0 + k * a}$**.`,
_v: { k: '6A1.score', s0, n: k, a }
});
}
if (t === 3) {
const sub = this.randChoice(['depart', 'calc2', 'nbRep']);
if (sub === 'depart') {
const { start, moves, end } = this._6FrandomProg(3, 3);
let cur = end.slice();
const retour = moves.slice().reverse().map(m => {
const dir = this._6FDIRS[m[0]];
const prev = [cur[0] - dir.dx * m[1], cur[1] - dir.dy * m[1]];
const txt = `on annule « ${this._6FmoveTxt(m)} » : de ${this._6Fcell(cur)} on revient en ${this._6Fcell(prev)}`;
cur = prev;
return txt;
});
const q = base("Retrouver la case de départ", {
statement: `Un robot se déplace sur un quadrillage (colonnes A à H, lignes 1 à 8, la ligne 1 étant en bas). Il exécute les instructions :\n\n${progList(moves)}\n\nIl arrive sur la case **${this._6Fcell(end)}**. **De quelle case est-il parti ?**`,
hint1: "Remonte le programme à l'envers : pars de la case d'arrivée et effectue les déplacements inverses, en commençant par la dernière instruction.",
hint2: "L'inverse de « droite » est « gauche », l'inverse de « haut » est « bas ».",
solution: `On remonte le programme depuis ${this._6Fcell(end)}, en commençant par la dernière instruction : ${retour.join(' ; ')}.\nLa case de départ est **${this._6Fcell(start)}**.`,
_v: { k: '6A1.depart', end, moves }
});
const inv = moves.map(([d, n]) => [d, -n]);
const wrong = this._6FcellDistractors(end, inv, 1, start).filter(c => c !== this._6Fcell(end));
return this._6mcq(q, this._6Fcell(start), [...wrong, this._6Fcell(end)]);
}
if (sub === 'calc2') {
const { x, ops } = this._6FtireCartes(this.randChoice([2, 3]), 12);
const r = this._6FexecCartes(x, ops);
return base("Programme de calcul à plusieurs cartes", {
statement: `Un programme de calcul s'écrit avec plusieurs cartes, à appliquer dans l'ordre :\n\n${this._6FlisteCartes(ops)}\n\nOn donne le nombre $${x}$ en **entrée**. **Quel nombre obtient-on en sortie ?**`,
type: 'exact', answer: String(r.out), placeholder: 'Ex : 30',
hint1: "Les cartes s'appliquent de haut en bas : chaque calcul part du nombre que la carte précédente vient de donner.",
hint2: `Commence par calculer $${r.premier}$, puis applique la carte suivante à ce résultat.`,
solution: `L'entrée est $${x}$.\n${r.etapes}\nLa sortie est **$${r.out}$**.`,
_v: { k: '6A1.calc', x, ops }
});
}
const [d, k] = this.randChoice([[1, 4], [1, 5], [1, 6], [1, 7], [2, 2], [2, 3], [2, 3], [3, 2]]);
const horiz = Math.random() < 0.5;
let start, target;
if (horiz) { const c = this.randInt(1, 8 - k * d); const r = this.randInt(1, 8); start = [c, r]; target = [c + k * d, r]; }
else { const r = this.randInt(1, 8 - k * d); const c = this.randInt(1, 8); start = [c, r]; target = [c, r + k * d]; }
const dirTxt = horiz ? 'vers la droite (→)' : 'vers le haut (↑)';
return base("Combien de répétitions ?", {
statement: `Un robot part de la case **${this._6Fcell(start)}** et doit atteindre la case **${this._6Fcell(target)}**.\n${this._6Fgrid(start, target)}\nOn utilise le programme « **répéter ? fois : avancer de ${d} case${d > 1 ? 's' : ''} ${dirTxt}** ».\n**Par quel nombre faut-il remplacer le « ? » ?**`,
type: 'exact', answer: String(k), placeholder: 'Ex : 3',
hint1: "Compte le nombre de cases qui séparent le départ de l'arrivée.",
hint2: `Divise cette distance par $${d}$.`,
solution: `Distance à parcourir : $${k * d}$ case${k * d > 1 ? 's' : ''}. $${k * d} \\div ${d} = ${k}$ : il faut répéter $${k}$ fois.`,
_v: { k: '6A1.nbRep', start, target, d }
});
}
const sub = this.randChoice(['condition', 'angle', 'imbrique', 'choixProg']);
if (sub === 'condition') {
const s = this.randInt(5, 30), a = this.randInt(2, 9), b = this.randInt(2, 6);
const x = this.randInt(1, 40);
const mode = this.randChoice(['sup', 'inf']);
const cond = mode === 'sup' ? x > s : x < s;
const res = cond ? x * b : x + a;
const html = this.renderScratch([
'quand drapeau cliqué',
'demander [Choisis un nombre] et attendre',
'mettre [N] à (réponse)',
`si (N ${mode === 'sup' ? '>' : '<'} ${s}) alors`,
`    mettre [N] à (N * ${b})`,
'sinon',
`    ajouter ${a} à [N]`,
'dire (N)'
]);
return base("Instruction conditionnelle (Scratch)", {
statement: `**Pour aller plus loin** (au-delà du programme de 6e) : ce script utilise une **variable** N et une **instruction conditionnelle** « si … alors … sinon », qui n'exécute qu'une des deux parties selon que la condition est vraie ou fausse.\nOn exécute le script suivant :\n${html}\n**Si l'on répond $${x}$, quel nombre le lutin dit-il ?**`,
type: 'exact', answer: String(res), placeholder: 'Ex : 24',
hint1: `Teste d'abord la condition : $${x}$ est-il strictement ${mode === 'sup' ? 'supérieur' : 'inférieur'} à $${s}$ ?`,
hint2: "Dans un bloc « si … alors … sinon », une seule des deux parties est exécutée : celle du « alors » si la condition est vraie, celle du « sinon » si elle est fausse.",
solution: cond
? `N vaut $${x}$ : la condition est vraie, donc on exécute la partie « alors » et N devient $${x} \\times ${b} = ${res}$.\nLe lutin dit $${res}$.`
: `N vaut $${x}$ : la condition est fausse, donc on exécute la partie « sinon » et N devient $${x} + ${a} = ${res}$.\nLe lutin dit $${res}$.`,
_v: { k: '6A1.condition', x, s, a, b, mode }
});
}
if (sub === 'angle') {
const P = this.randChoice([[3, 'un triangle équilatéral'], [4, 'un carré'], [5, 'un pentagone régulier'], [6, 'un hexagone régulier'], [8, 'un octogone régulier'], [9, 'un ennéagone régulier'], [10, 'un décagone régulier'], [12, 'un dodécagone régulier']]);
const d = this.randChoice([30, 40, 50, 60, 80].filter((x) => P[0] * x <= 540));
const html = this.renderScratch([
'quand drapeau cliqué',
`répéter ${P[0]} fois`,
`    avancer de ${d} pas`,
'    tourner droite de ? degrés'
]);
return base("Angle de rotation pour un polygone régulier", {
statement: `**Pour aller plus loin** (au-delà du programme de 6e).\nOn veut que le lutin trace ${P[1]} (${P[0]} côtés) avec le script :\n${html}\n**Par quel angle (en degrés) faut-il remplacer le « ? » ?**`,
type: 'exact', answer: String(360 / P[0]), placeholder: 'Ex : 90',
hint1: "Après avoir tracé toute la figure, le lutin a fait un tour complet sur lui-même : $360^\\circ$.",
hint2: `Ce tour complet est partagé en $${P[0]}$ rotations égales.`,
solution: `**Étape 1.** Pour tracer la figure fermée, le lutin effectue $${P[0]}$ rotations identiques et revient dans sa direction de départ : il a tourné d'un tour complet, soit $360^\\circ$.\n**Étape 2.** $360^\\circ \\div ${P[0]} = ${360 / P[0]}^\\circ$.\nIl faut remplacer « ? » par **$${360 / P[0]}$**.`,
_v: { k: '6A1.angle', n: P[0] }
});
}
if (sub === 'imbrique') {
const k1 = this.randInt(2, 5), k2 = this.randInt(2, 4), d = this.randChoice([5, 10, 15, 20, 25]), e = this.randInt(0, 1) ? this.randChoice([10, 20, 30]) : 0;
const total = k1 * (k2 * d + e);
const html = this.renderScratch([
'quand drapeau cliqué',
`répéter ${k1} fois`,
`    répéter ${k2} fois`,
`        avancer de ${d} pas`,
...(e ? [`    avancer de ${e} pas`] : []),
'    tourner droite de 90 degrés'
]);
return base("Boucles imbriquées (Scratch)", {
statement: `**Pour aller plus loin** (au-delà du programme de 6e) : une boucle est placée dans une autre boucle.\nLe lutin exécute le script suivant :\n${html}\n**Combien de pas le lutin a-t-il parcourus au total ?**`,
type: 'exact', answer: String(total), placeholder: 'Ex : 120',
hint1: `Calcule d'abord la distance parcourue pendant UNE répétition de la grande boucle.`,
hint2: 'Dans des boucles imbriquées, la boucle intérieure est exécutée en entier à chaque tour de la boucle extérieure.',
solution: `Une répétition de la grande boucle : $${k2} \\times ${d}${e ? ` + ${e}` : ''} = ${k2 * d + e}$ pas.\n$$${k1} \\times ${k2 * d + e} = ${total}$$`,
_v: { k: '6A1.imbrique', k1, k2, d, e }
});
}
let start, target, good;
for (let tries = 0; tries < 100; tries++) {
const reps = this.randInt(2, 3);
const pr = this._6FrandomProg(2, 2, reps);
start = pr.start; target = pr.end; good = { moves: pr.moves, reps };
if (Math.abs(target[0] - start[0]) + Math.abs(target[1] - start[1]) >= 3) break;
}
const fmt = p => `Répéter ${p.reps} fois : ${p.moves.map(([d, n]) => `${n} ${this._6FDIRS[d].arrow}`).join(' puis ')}`;
const variants = [];
const opp = { D: 'G', G: 'D', H: 'B', B: 'H' };
variants.push({ moves: good.moves.map(([d, n]) => [opp[d], n]), reps: good.reps });
variants.push({ moves: good.moves, reps: good.reps + 1 });
variants.push({ moves: [good.moves[0], [opp[good.moves[1][0]], good.moves[1][1]]], reps: good.reps });
variants.push({ moves: [[good.moves[0][0], good.moves[0][1] + 1], good.moves[1]], reps: good.reps });
variants.push({ moves: good.moves.map(([d, n]) => [d === 'D' || d === 'G' ? (d === 'D' ? 'H' : 'B') : (d === 'H' ? 'D' : 'G'), n]), reps: good.reps });
const key = p => { const e = this._6Frun(start, p.moves, p.reps); return e ? this._6Fcell(e) : 'hors'; };
const goodKey = this._6Fcell(target);
const progs = [good, ...variants.filter(p => key(p) !== goodKey)];
const correct = fmt(good);
const opts = progs.slice(1).map(fmt);
const q = base("Choisir le bon programme", {
statement: `Un robot part de la case **${this._6Fcell(start)}** et doit arriver sur la case **${this._6Fcell(target)}** (T).\n${this._6Fgrid(start, target)}\n**Quel programme convient ?** (→ droite, ← gauche, ↑ haut, ↓ bas ; les nombres sont des cases)`,
hint1: "Teste chaque programme en simulant les déplacements sur le quadrillage.",
hint2: "Calcule le déplacement total horizontal et vertical de chaque programme.",
solution: `Le programme « ${correct} » amène bien le robot de ${this._6Fcell(start)} à ${goodKey}. On note la case atteinte après chaque instruction.\n${this._6Ftrace(start, good.moves, good.reps).map((tr, i) => `Répétition ${i + 1} : ${tr}.`).join('\n')}\nLes autres programmes arrivent sur une autre case ou font sortir le robot du quadrillage.`,
_v: { k: '6A1.choixProg', start, target, progs: [good, ...variants].map(p => ({ moves: p.moves, reps: p.reps, label: fmt(p) })) }
});
return this._6mcq(q, correct, opts);
}
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6A1'];
const REG = G._6X_reg = G._6X_reg || {};
for (const id of IDS6) {
delete REG[id];
const orig = G['generate' + id];
if (typeof orig !== 'function') continue;
G['generate' + id] = function (tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const s = REG[id] && REG[id][t];
if (!s || !s.fams.length) return orig.call(this, t, mastery);
const r = Math.random() * (s.w + s.fams.length);
if (r >= s.w) {
const q = s.fams[Math.floor(r - s.w)].call(this, mastery);
if (q) return q;
}
for (let i = 0; i < 40; i++) {
const q = orig.call(this, t, mastery);
if (!q || !q._v || !s.drop.has(q._v.k)) return q;
}
return s.fams[Math.floor(Math.random() * s.fams.length)].call(this, mastery);
};
}
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenerators._6X_add) return;
const G = window.MathsGenerators;
G._6X_origWeight('6A1', 1, 3);
G._6X_origWeight('6A1', 2, 3);
G._6X_origWeight('6A1', 3, 3);
G._6X_origWeight('6A1', 4, 4);
G._6X_add('6A1', 1, function () {
let start, m1, m2, target;
for (;;) {
start = [this.randInt(1, 8), this.randInt(1, 8)];
const d1 = this.randChoice(['D', 'G', 'H', 'B']);
const d2 = this.randChoice(d1 === 'D' || d1 === 'G' ? ['H', 'B'] : ['D', 'G']);
m1 = [d1, this.randInt(2, 5)]; m2 = [d2, this.randInt(1, 4)];
target = this._6Frun(start, [m1, m2]);
if (target) break;
}
const ask = this.randInt(0, 1);
const shown = [m1, m2].map((m, i) => (i === ask ? `avancer de **?** cases ${this._6FDIRS[m[0]].txt} (${this._6FDIRS[m[0]].arrow})` : `avancer de ${this._6FmoveTxt(m)}`));
const mm = ask === 0 ? m1 : m2;
return this._6A_q('6A1', 1, 'Modéliser', {
title: 'Compléter un programme de déplacement',
statement: `Un robot R doit aller de la case **${this._6Fcell(start)}** à la case **${this._6Fcell(target)}** (T).\n${this._6Fgrid(start, target)}\nOn lui donne le programme :\n\n1. ${shown[0]}\n2. ${shown[1]}\n\n**Par quel nombre faut-il remplacer le « ? » ?**`,
type: 'exact', answer: String(mm[1]), placeholder: 'Ex : 3',
hint1: `L'instruction à compléter est un déplacement ${mm[0] === 'D' || mm[0] === 'G' ? 'horizontal : compare les colonnes (lettres)' : 'vertical : compare les lignes (numéros)'} du départ et de l'arrivée.`,
hint2: 'Un déplacement vers la droite ou la gauche change seulement la colonne ; un déplacement vers le haut ou le bas change seulement la ligne.',
solution: `**Étape 1.** Départ ${this._6Fcell(start)}, arrivée ${this._6Fcell(target)}.\n**Étape 2.** ${mm[0] === 'D' || mm[0] === 'G' ? `De la colonne ${'ABCDEFGH'[start[0] - 1]} à la colonne ${'ABCDEFGH'[target[0] - 1]}` : `De la ligne ${start[1]} à la ligne ${target[1]}`}, il y a $${mm[1]}$ case${mm[1] > 1 ? 's' : ''}.\nIl faut remplacer « ? » par **$${mm[1]}$**.`,
_v: { k: '6A1.completer', start, target, moves: [m1, m2], ask }
});
});
G._6X_add('6A1', 2, function () {
let pr, idx, wrong, reached;
for (let tries = 0; tries < 200; tries++) {
pr = this._6FrandomProg(3, 4);
idx = this.randInt(0, 2);
const [d, n] = pr.moves[idx];
const cands = [n + 1, n - 1, n + 2].filter(v => v >= 1 && v <= 6);
wrong = this.randChoice(cands);
const mv = pr.moves.map((m, i) => (i === idx ? [d, wrong] : m));
reached = this._6Frun(pr.start, mv);
if (reached) break;
}
const { start, moves, end } = pr;
const list = moves.map((m, i) => `${i + 1}. avancer de ${this._6FmoveTxt(i === idx ? [m[0], wrong] : m)}`).join('\n');
return this._6A_q('6A1', 2, 'Modéliser', {
title: 'Déboguer un programme',
statement: `Lina veut que son robot aille de la case **${this._6Fcell(start)}** à la case **${this._6Fcell(end)}** (T).\n${this._6Fgrid(start, end)}\nElle a écrit le programme :\n\n${list}\n\nEn le testant, le robot arrive en **${this._6Fcell(reached)}** au lieu de ${this._6Fcell(end)}. Seul le **nombre de cases de l'instruction ${idx + 1}** est faux.\n**Quel nombre faut-il écrire dans l'instruction ${idx + 1} ?**`,
type: 'exact', answer: String(moves[idx][1]), placeholder: 'Ex : 2',
hint1: 'Compare la case atteinte et la case visée : de combien de cases le robot s\'est-il trompé, et dans quelle direction ?',
hint2: 'Déboguer un programme, c\'est l\'exécuter pas à pas pour repérer l\'instruction qui ne produit pas l\'effet voulu, puis la corriger.',
solution: `**Étape 1.** On suit le programme écrit par Lina : ${this._6Ftrace(start, moves.map((m, i) => (i === idx ? [m[0], wrong] : m)))[0]}. Le robot arrive en ${this._6Fcell(reached)} au lieu de ${this._6Fcell(end)} : l'écart vient de l'instruction ${idx + 1} (« ${this._6FmoveTxt([moves[idx][0], wrong])} »).\n**Étape 2.** ${wrong > moves[idx][1] ? `Il est allé ${wrong - moves[idx][1]} case${wrong - moves[idx][1] > 1 ? 's' : ''} trop loin` : `Il lui manque ${moves[idx][1] - wrong} case${moves[idx][1] - wrong > 1 ? 's' : ''}`} ${this._6FDIRS[moves[idx][0]].txt} : $${wrong} ${wrong > moves[idx][1] ? '-' : '+'} ${Math.abs(wrong - moves[idx][1])} = ${moves[idx][1]}$.\nIl faut écrire **$${moves[idx][1]}$** dans l'instruction ${idx + 1}.`,
_v: { k: '6A1.bug', start, end, moves: moves.map((m, i) => (i === idx ? [m[0], null] : m)), idx }
});
});
G._6X_add('6A1', 3, function () {
const mode = this.randChoice(['double', 'mixte', 'alterne']);
let x, k, ops, hint2;
if (mode === 'double') {
x = this.randInt(1, 6); k = this.randInt(3, 5); ops = [['*', 2]];
hint2 = `Premier passage : calcule $${x} \\times 2$. Le passage suivant repart de ce résultat.`;
} else if (mode === 'mixte') {
const a = this.randInt(1, 4);
x = this.randInt(1, 5); k = this.randInt(2, 4); ops = [['+', a], ['*', 2]];
hint2 = `Premier passage : calcule $${x} + ${a}$, puis multiplie le résultat par $2$.`;
} else {
const b = this.randInt(1, 6), a = b + this.randInt(1, 5);
x = this.randInt(2, 12); k = this.randInt(3, 6); ops = [['+', a], ['-', b]];
hint2 = `À chaque passage, on ajoute $${a}$ puis on retire $${b}$ : cherche de combien le nombre augmente en un passage.`;
}
let n = x;
const tours = [];
for (let i = 0; i < k; i++) {
const r = this._6FexecCartes(n, ops);
tours.push(`Passage ${i + 1} : ${r.calculs.map(c => `$${c}$`).join(' ; puis ')}.`);
n = r.out;
}
return this._6A_q('6A1', 3, 'Modéliser', {
title: 'Répéter une séquence de cartes',
statement: `Un programme de calcul reçoit le nombre $${x}$ en **entrée**. Il exécute :\n\n**Répéter ${k} fois :**\n${ops.map(op => `- carte « ${this._6Fcarte(op)} »`).join('\n')}\n\n**Quel nombre obtient-on en sortie ?**`,
type: 'exact', answer: String(n), placeholder: 'Ex : 48',
hint1: 'Note le nombre obtenu à la fin de chaque passage dans la boucle : c\'est le nombre de départ du passage suivant.',
hint2,
solution: `**Étape 1.** On exécute la boucle passage par passage.\n${tours.join('\n')}\n**Étape 2.** Après le dernier passage, la sortie est **$${n}$**.`,
_v: { k: '6A1.boucleCartes', x, ops, n: k }
});
});
G._6X_add('6A1', 4, function () {
const mode = this.randChoice(['double', 'somme', 'mixte']);
let lines, ans, sol, v;
if (mode === 'double') {
const x = this.randInt(1, 6), k = this.randInt(3, 5);
lines = ['quand drapeau cliqué', `mettre [N] à ${x}`, `répéter ${k} fois`, '    mettre [N] à (N * 2)', 'dire (N)'];
const seq = [x]; for (let i = 0; i < k; i++) seq.push(seq[i] * 2);
ans = seq[k];
sol = `Valeurs successives de N : ${seq.map(s => `$${s}$`).join(' → ')}.`;
v = { mode, x, n: k };
} else if (mode === 'somme') {
const k = this.randInt(4, 8);
lines = ['quand drapeau cliqué', 'mettre [S] à 0', 'mettre [C] à 1', `répéter ${k} fois`, '    ajouter (C) à [S]', '    ajouter 1 à [C]', 'dire (S)'];
ans = (k * (k + 1)) / 2;
sol = `C prend les valeurs $1, 2, …, ${k}$ et chacune est ajoutée à S : $S = ${Array.from({ length: k }, (_, i) => i + 1).join(' + ')} = ${ans}$.`;
v = { mode, n: k };
} else {
const x = this.randInt(1, 5), a = this.randInt(1, 4), k = this.randInt(2, 4);
lines = ['quand drapeau cliqué', `mettre [N] à ${x}`, `répéter ${k} fois`, `    ajouter ${a} à [N]`, '    mettre [N] à (N * 2)', 'dire (N)'];
const seq = [x]; let n = x;
const st = [];
for (let i = 0; i < k; i++) { st.push(`$(${n} + ${a}) \\times 2 = ${(n + a) * 2}$`); n = (n + a) * 2; seq.push(n); }
ans = n;
sol = `À chaque tour : ${st.join(' ; ')}.`;
v = { mode, x, a, n: k };
}
return this._6A_q('6A1', 4, 'Modéliser', {
title: 'Variable modifiée dans une boucle',
statement: `**Pour aller plus loin** : une **variable** garde un nombre en mémoire, et ce nombre peut changer pendant le programme.\nOn exécute le script suivant :\n${this.renderScratch(lines)}\n**Quel nombre le lutin dit-il à la fin ?**`,
type: 'exact', answer: String(ans), placeholder: 'Ex : 48',
hint1: 'Fais un tableau avec une ligne par tour de boucle et note la valeur de chaque variable à la fin du tour.',
hint2: 'Une variable garde sa valeur d\'un tour de boucle au suivant : chaque instruction utilise la valeur la plus récente.',
solution: `**Étape 1.** On exécute la boucle tour par tour.\n${sol}\n**Étape 2.** À la fin de la boucle, le lutin dit **$${ans}$**.`,
_v: Object.assign({ k: '6A1.boucleVar' }, v)
});
});
G._6X_add('6A1', 4, function () {
const x = this.randInt(2, 15);
const pool = this.shuffle([['+', this.randInt(2, 12)], ['*', this.randInt(2, 5)], ['-', this.randInt(1, 9)]]).slice(0, this.randChoice([2, 3]));
let v = x; const fw = [];
for (const [o, a] of pool) { const nv = o === '+' ? v + a : o === '-' ? v - a : v * a; fw.push([v, o, a, nv]); v = nv; }
if (fw.some(s => s[3] <= 0)) return null;
const res = v;
const sym = o => (o === '*' ? '\\times' : o);
const inv = { '+': '-', '-': '+', '*': '\\div' };
const back = fw.slice().reverse().map(([a0, o, a, nv]) => `$${nv} ${inv[o]} ${a} = ${a0}$`);
return this._6A_q('6A1', 4, 'Raisonner', {
title: 'Retrouver le nombre en entrée',
statement: `Un programme de calcul s'écrit avec des cartes, à appliquer dans l'ordre :\n\n${this._6FlisteCartes(pool)}\n\nLe nombre obtenu en **sortie** est $${res}$. **Quel nombre a-t-on donné en entrée ?**`,
type: 'exact', answer: String(x), placeholder: 'Ex : 7',
hint1: 'Remonte le programme à l\'envers : pars de la sortie et défais les cartes en commençant par la dernière.',
hint2: 'Pour défaire « ajouter » on retire, pour défaire « retirer » on ajoute, pour défaire « multiplier » on divise.',
solution: `**Étape 1.** On remonte les cartes de la dernière à la première : ${back.join(' ; puis ')}.\n**Étape 2 (vérification).** ${fw.map(([a0, o, a, nv]) => `$${a0} ${sym(o)} ${a} = ${nv}$`).join(' ; ')}.\nLe nombre donné en entrée est **$${x}$**.`,
_v: { k: '6A1.inverse', ops: pool, res }
});
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const SOURCES = {
'crpe-11': ['6A1', '5A1', '4A1', 'Algo']
};
const STATIC_SHARE = { 1: 0.1, 2: 0.15, 3: 0.4, 4: 0.55 };
const TITLE_FIXES = [
[/^Pour aller plus loin\s*:\s*/, ''],
[/^Défi,\s*pour aller plus loin\s*:\s*/, 'Défi : '],
[/\s*\(pour aller plus loin\)/gi, ''],
[/^Complément \(utile en seconde\)\s*:\s*/, ''],
[/^Défi\s+(?:[3-6](?:ème|e)|Seconde|seconde)\s*:\s*/, 'Défi : '],
[/^Problème type [Bb]revet\s*:\s*/, 'Problème en plusieurs étapes : '],
[/^Défi type [Bb]revet\s*:\s*/, 'Défi : '],
[/\s*\((?:[3-6](?:ème|e)|[Bb]revet|[Ss]econde)\)/g, ''],
[/\s+type [Bb]revet\b/g, ''],
[/\s+(?:en|de) [3-6](?:ème|e)\b/g, '']
];
const upperFirst = s => s.replace(/^([a-zàâçéèêëîïôûù])/, c => c.toUpperCase());
const adaptTitle = s => upperFirst(TITLE_FIXES.reduce((acc, [re, by]) => acc.replace(re, by), String(s)).trim());
const adaptStatement = s => {
const out = String(s)
.replace(/^\*\*Pour aller plus loin — Complément \(utile en seconde\)\.\*\*\s*/, '')
.replace(/^\*\*Pour aller plus loin\*\*\s*(?:\([^()]*\))?\s*(?:[.:]\s*)?/, '');
return out === s ? s : upperFirst(out);
};
const adaptText = s => String(s)
.replace(/\*\*Pour aller plus loin\*\*\s*(?:\([^()]*\))?\s*:\s*([a-zàâçéèêëîïôûù])/g, (m, c) => c.toUpperCase())
.replace(/\(relation démontrée dans le cours, rubrique « Pour aller plus loin »\)/g, '(conséquence du théorème de Pythagore dans le triangle rectangle)')
.replace(/Formule directe de Seconde\s*:/g, 'Formule directe :');
const VOUS_ER = ('abaisse additionne affiche ajoute analyse applique arrête arrange associe barre calcule cherche colorie commence compare '
+ 'compte confronte considère continue contrôle coche cumule décale décide découpe décompose démontre dessine détermine '
+ 'développe distribue divise échange écarte effectue élimine encadre enlève essaie estime étudie évalue examine exécute exprime '
+ 'factorise ferme garde identifie imagine indique interprète inverse isole justifie laisse liste marque mesure mime multiplie nomme note '
+ 'observe oublie ouvre partage passe pense place plie pose précise procède raisonne ramène range rappelle rapporte rassemble recompte '
+ 'recopie recommence recule regarde regroupe relève remarque remonte remplace renverse repère répète reporte représente respecte '
+ 'retire retourne retrouve sépare simplifie situe souligne superpose supprime tape termine teste trace transforme travaille traite '
+ 'trie trouve utilise vérifie appelle avance cite complète déplace déroule donne double entoure explique forme cache monte montre '
+ 'parle prolonge prouve récite tourne visualise amène élève classe occupe demande dresse aide concentre').split(' ');
const VOUS = { rappelle: 'rappelez', appelle: 'appelez', essaie: 'essayez', élève: 'élevez' };
VOUS_ER.forEach(v => { if (!VOUS[v]) VOUS[v] = v.replace(/è([a-z]+)e$/, (m, c) => (/^(?:enl|rel|ram|am)/.test(v) ? 'e' : 'é') + c + 'e') + 'z'; });
('fais faites|refais refaites|défais défaites|dis dites|écris écrivez|réécris réécrivez|décris décrivez|inscris inscrivez|lis lisez|relis relisez|'
+ 'choisis choisissez|convertis convertissez|remplis remplissez|réfléchis réfléchissez|rétablis rétablissez|arrondis arrondissez|agrandis agrandissez|'
+ 'définis définissez|établis établissez|réunis réunissez|finis finissez|traduis traduisez|réduis réduisez|déduis déduisez|construis construisez|'
+ 'reconstruis reconstruisez|soustrais soustrayez|reconnais reconnaissez|résous résolvez|mets mettez|suis suivez|parcours parcourez|rends rendez|'
+ 'descends descendez|réponds répondez|confonds confondez|étends étendez|prends prenez|reprends reprenez|pars partez|repars repartez|souviens souvenez|retiens retenez|'
+ 'reviens revenez|obtiens obtenez|sers servez|vois voyez|rabats rabattez|joins joignez|conclus concluez').split('|').forEach(p => { const [a, b] = p.split(' '); VOUS[a] = b; });
const VOUS_NOM = /^(?:note|compte|trace|place|range|marque|liste|double|forme|mesure|remarque|partage|échange|passe|pose|monte|garde|barre|tape|coche|cache|estime|rabats|suis|recule|élève|classe|demande|aide|contrôle)$/;
const VOUS_DET = /^(?:[ -](?:l[ae]s?|une?|vos|votre|t(?:on|a|es|oi)|chaque|cet?|cett?e|ces|combien|que|tous|toutes?|sur|dans|deux|trois|à|au|aux|en|entre|bien|par|jusqu'au|jusqu'à|de combien|pos|ceux|celui|celles?|direction|d'abord|ensuite|[a-zéèê]+ment|ainsi|comme|plutôt|son|sa|ses|leurs?)(?![a-zà-ÿ])| (?:l'|«|\(|\u0001|\d|[A-Z]\b))/;
const vousVerb = (verb, after, strict) => {
const low = verb.toLowerCase(), out = Object.prototype.hasOwnProperty.call(VOUS, low) ? VOUS[low] : null;
if (!out || /^-tu/.test(after) || (/^\s*:/.test(after) && VOUS_NOM.test(low)) || ((strict || VOUS_NOM.test(low)) && !VOUS_DET.test(after))) return null;
if (low === 'note' && /^ (?:\d|\u0001\d+\u0002(?! (?:l[ae]s? |l'|une? )))/.test(after)) return null;
return verb[0] === low[0] ? out : out[0].toUpperCase() + out.slice(1);
};
const vousTu = v => {
const known = { as: 'avez', es: 'êtes', peux: 'pouvez', veux: 'voulez', dois: 'devez', sais: 'savez', vas: 'allez', connais: 'connaissez', arrives: 'arrivez', lis: 'lisez', saurais: 'sauriez' };
if (Object.prototype.hasOwnProperty.call(known, v)) return known[v];
if (Object.prototype.hasOwnProperty.call(VOUS, v)) return VOUS[v];
const er = v.replace(/s$/, '');
return Object.prototype.hasOwnProperty.call(VOUS, er) ? VOUS[er] : null;
};
const LETTRE = 'A-Za-zÀ-ÖØ-öø-ÿ';
const vouvoie = s => {
const kept = [];
const masked = String(s).replace(/<svg[\s\S]*?<\/svg>|```[\s\S]*?```|\$\$[\s\S]*?\$\$|\$[^$]*\$|`[^`]*`|<[^>]+>/g, m => { kept.push(m); return '\u0001' + (kept.length - 1) + '\u0002'; });
let lost = false;
const out = masked.split(/((?:[.!?…]+(?=[\s*]|$)|\n)[\s*•)]*)/).map((part, i) => {
if (i % 2) return part;
let imp = false;
let t = part.replace(new RegExp(`^([\\s*•(–—-]*(?:(?:Puis|Ensuite|Enfin|D'abord|ou|et|Étape \\d+|Astuce|Méthode|Conseil|Rappel)\\s*(?:\\*\\*)?\\s*[,:]?\\s+(?:\\*\\*)?)?)((?:N[e'] ?)?)([${LETTRE}]+)`), (m, pre, neg, verb, pos, all) => {
const v = vousVerb(verb, all.slice(pos + m.length));
if (!v) return m;
imp = true;
return pre + neg + v;
});
const next = new RegExp(`((?:\\b(?:puis|et|ou|sinon|donc|ensuite|enfin|alors|d'abord),? (?:ne |n')?|[,;:»)] ?(?:\\*\\*)?(?:(?:puis|et|ou|sinon|donc|ensuite|enfin|alors|d'abord) )?(?:ne |n')?))([${LETTRE}]+)`, 'g');
const opened = imp || new RegExp('^[\\s*•(]*(?:Pour|Si|Quand|Avant|Après|Puis|Ensuite|Enfin|D\'abord|Dans|Avec|Au|À|Sur|Sous|Ici|Une fois|Lorsque)(?=[\\s,])').test(t);
t = t.replace(next, (m, pre, verb, pos, all) => {
if (verb[0] !== verb[0].toLowerCase()) { const w = /:/.test(pre) && vousVerb(verb, all.slice(pos + m.length)); return w ? pre + w : m; }
if (!(imp || /[:;]|donc/.test(pre) || (opened && /^,/.test(pre)))) return m;
const v = vousVerb(verb, all.slice(pos + m.length), !imp);
if (!v) return m;
imp = true;
return pre + v;
});
return t
.replace(new RegExp(`([${LETTRE}]+)-toi(?![${LETTRE}])`, 'g'), (m, verb) => { const v = VOUS[verb.toLowerCase()]; if (!v) { if (!/ez$/.test(verb)) lost = true; return m; } return (verb[0] === verb[0].toLowerCase() ? v : v[0].toUpperCase() + v.slice(1)) + '-vous'; })
.replace(new RegExp(`(^|[^${LETTRE}'-])([Tt])u ((?:ne |n'|le |la |les |l'|en |y )*)((?:t'|te )?(?:en )?)(« )?([${LETTRE}]+)`, 'g'), (m, a, T, neg, refl, guil, verb) => {
const v = vousTu(verb);
if (!v) { lost = true; return m; }
return `${a}${T === 'T' ? 'V' : 'v'}ous ${neg}${refl ? 'vous ' + refl.replace(/^(?:t'|te )/, '') : ''}${guil || ''}${v}`;
})
.replace(new RegExp(`([${LETTRE}]+)-tu(?![${LETTRE}])`, 'g'), (m, verb) => { const v = vousTu(verb.toLowerCase()); if (!v) { lost = true; return m; } return (verb[0] === verb[0].toLowerCase() ? v : v[0].toUpperCase() + v.slice(1)) + '-vous'; })
.replace(new RegExp(`(^|[^${LETTRE}'])(ton|ta|tes|te|toi|Ton|Ta|Tes)(?![${LETTRE}'\u2019])`, 'g'), (m, a, w) => a + { ton: 'votre', ta: 'votre', tes: 'vos', te: 'vous', toi: 'vous', Ton: 'Votre', Ta: 'Votre', Tes: 'Vos' }[w])
.replace(new RegExp(`(^|[^${LETTRE}'-])t'(?=[aeiouyhéèê])`, 'g'), '$1vous ');
}).join('');
return lost ? String(s) : out.replace(/\u0001(\d+)\u0002/g, (m, i) => kept[Number(i)]);
};
const api = {
CRPE_SOURCES: Object.assign({}, window.MathsGenerators.CRPE_SOURCES, SOURCES),
_crpeFromCollege(chapterId, tier, mastery) {
const t = Math.min(4, Math.max(1, parseInt(tier, 10) || 1));
if (Math.random() < (STATIC_SHARE[t] || 0)) return null;
const sources = (SOURCES[chapterId] || []).filter(s => typeof this['generate' + s] === 'function');
if (!sources.length) return null;
const src = sources[Math.floor(Math.random() * sources.length)];
const srcTier = t < 4 && Math.random() < 0.5 ? t + 1 : t;
let q = null;
try {
q = this['generate' + src](srcTier, mastery);
} catch (e) {
q = null;
}
if (!q || !q.statement) return null;
if (q.title) q.title = adaptTitle(q.title);
q.statement = vouvoie(adaptStatement(q.statement));
['hint1', 'hint2', 'solution'].forEach(k => { if (typeof q[k] === 'string') q[k] = vouvoie(adaptText(q[k])); });
q.chapterId = chapterId;
q.tier = t;
q.id = `${chapterId}-${src}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
return q;
}
};
Object.keys(SOURCES).forEach(id => {
api['generate' + id] = function (tier, mastery) {
return api._crpeFromCollege.call(this, id, tier, mastery);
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
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const net = (x) => +Number(x).toFixed(8);
const nb = (x) => { const [e, d] = String(net(Math.abs(x))).split('.'); return (x < 0 ? '-' : '') + G.formatThousands(+e) + (d ? `{,}${d}` : ''); };
const rep = (x) => String(net(x)).replace('.', ',');
const fig = (x) => rep(x).replace('-', '−');
const par = (n) => (n < 0 ? `(${nb(n)})` : nb(n));
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])(tier) : null);
const accent = String.fromCharCode(96);
const cellule = (s) => accent + s + accent;
const scratch = (s) => '\n\n' + accent.repeat(3) + 'scratch\n' + s + '\n' + accent.repeat(3) + '\n\n';
const C = { t: 'var(--text-main, #0f172a)', m: 'var(--text-muted, #64748b)', b: 'var(--fig-bleu, #2563eb)', r: 'var(--fig-rouge, #dc2626)', v: 'var(--fig-vert, #047857)', o: 'var(--fig-orange, #b45309)' };
const f1 = (x) => +x.toFixed(1);
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round">${body}</g></svg>\n\n`;
const ln = (x1, y1, x2, y2, c = C.t, w = 1.8, dash = '') => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const tx = (x, y, s, c = C.t, a = 'middle', z = 14) => `<text x="${f1(x)}" y="${f1(y)}" fill="${c}" text-anchor="${a}" font-size="${z}" font-weight="700">${s}</text>`;
const arc = (S, A, B, R, c, lab, k = 1.75) => {
const u = Math.atan2(A[1] - S[1], A[0] - S[0]); let d = Math.atan2(B[1] - S[1], B[0] - S[0]) - u; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
const p = (t, q) => [S[0] + q * Math.cos(t), S[1] + q * Math.sin(t)], a = p(u, R), b = p(u + d, R), m = p(u + d / 2, R * k);
return `<path d="M ${f1(a[0])} ${f1(a[1])} A ${R} ${R} 0 0 ${d > 0 ? 1 : 0} ${f1(b[0])} ${f1(b[1])}" fill="none" stroke="${c}" stroke-width="1.8"/>` + tx(m[0], m[1] + 5, lab, c, 'middle', 13);
};
const droit = (S, A, B, k = 10) => { const u = (P) => { const n = Math.hypot(P[0] - S[0], P[1] - S[1]); return [(P[0] - S[0]) / n * k, (P[1] - S[1]) / n * k]; }, a = u(A), b = u(B); return `<polyline points="${[[S[0] + a[0], S[1] + a[1]], [S[0] + a[0] + b[0], S[1] + a[1] + b[1]], [S[0] + b[0], S[1] + b[1]]].map((p) => p.map(f1).join(',')).join(' ')}" fill="none" stroke="${C.r}" stroke-width="1.5"/>`; };
const analyser = (sujets) => G._crpeAnalyser(sujets);
const prevoir = (sujets) => G._crpePrevoir(sujets);
const ordonner = (o) => G._crpeOrdonner(o);
const tour = () => {
let al, d, h; do { al = rnd(20, 38); d = 5 * rnd(3, 16); h = d * Math.tan(al * Math.PI / 180) / (1 - Math.tan(al * Math.PI / 180)); } while (Math.abs(h % 1 - 0.5) < 0.06 || h > 120 || h < 8);
const t = Math.tan(al * Math.PI / 180), H = 110, X = 296, B = [X - H, 130], A = [X - H / t < 18 ? 18 : X - H / t, 130], S = [X, 20], P = [X, 130], v = Math.round(h);
return exo({
title: 'Hauteur d\'une tour vue sous deux angles', skill: 'Mettre en équation un problème de trigonométrie', statement: `Depuis le point $A$, on voit le sommet $S$ d'une tour sous un angle de $${al}°$. On avance de $${d}$ m vers la tour, jusqu'au point $B$ : on le voit alors sous un angle de $45°$. La figure n'est pas à l'échelle.${svg(330, 158, `Tour verticale PS, avec P à son pied. Les points A, B et P sont alignés sur le sol. L’angle PAS mesure ${al} degrés, l’angle PBS mesure 45 degrés, et AB mesure ${d} m.`, ln(8, 130, 320, 130, C.m) + ln(...P, ...S, C.r, 3) + ln(...A, ...S, C.b) + ln(...B, ...S, C.b) + droit(P, S, A, 9) + arc(A, P, S, 26, C.b, `${al}°`, 1.7) + arc(B, P, S, 20, C.b, '45°', 1.8) + tx(A[0], 148, 'A') + tx(B[0], 148, 'B') + tx(P[0], 148, 'P') + tx(S[0] + 11, 22, 'S') + tx((A[0] + B[0]) / 2, 148, `${d} m`, C.t, 'middle', 13))}**Quelle est la hauteur de la tour, arrondie au mètre ?**`,
answer: String(v), placeholder: 'En mètres, arrondie à l\'unité', hint1: r`Que peut-on dire du triangle $PBS$ ? Comparez $PB$ et $PS$.`, hint2: r`Notez $h$ la hauteur. Alors $PA = ${d} + h$, et $\tan(${al}°) = \dfrac{h}{${d} + h}$.`,
solution: r`Le triangle $PBS$ est rectangle en $P$ avec un angle de $45°$ : il est isocèle, donc $PB = PS = h$.

Dans le triangle $PAS$, rectangle en $P$ : $\tan(${al}°) = \dfrac{h}{${d} + h}$, donc $h = (${d} + h)\tan(${al}°)$.

On isole $h$ : $h(1 - \tan(${al}°)) = ${d}\tan(${al}°)$, donc $h = \dfrac{${d}\tan(${al}°)}{1 - \tan(${al}°)} \approx ${v}$ m.`
});
};
const ELEVE_11 = [
{
consigne: 'On demande le nombre affiché à la fin d\'un script.', texte: true, tirer: () => [rnd(2, 9), rnd(3, 6), rnd(2, 9)], montre: ([a, k, b]) => r`mettre $s$ à $${a}$ ; répéter $${k}$ fois « ajouter $${b}$ à $s$ » ; dire $s$`,
juste: { f: ([a, k, b]) => a + k * b, t: 'La valeur de départ est conservée, puis on ajoute autant de fois que le nombre de passages.' },
regles: [
{ t: 'Il exécute une seule fois le contenu de la boucle.', f: ([a, , b]) => a + b, o: 'Il lit le script comme une suite d\'instructions simples. On lui fait mimer le script avec des jetons.' },
{ t: 'Il oublie la valeur de départ.', f: ([, k, b]) => k * b, o: 'Il ne regarde que la boucle. Un tableau de suivi commence toujours par la ligne « avant la boucle ».' },
{ t: 'Il ajoute les deux nombres, puis multiplie par le nombre de passages.', f: ([a, k, b]) => (a + b) * k, o: 'Il répète aussi la première instruction. On observe le décalage : elle est placée avant la boucle, pas dedans.' },
{ t: 'Il fait un passage de moins que prévu.', f: ([a, k, b]) => a + (k - 1) * b, o: 'Il compte la valeur de départ comme un premier passage. On numérote les passages dans le tableau de suivi.' }
], piste: 'Dressez le tableau de suivi, puis cherchez quelle ligne l\'élève a lue ou sautée.'
},
{
consigne: 'Un script fait tracer au lutin un polygone régulier. On demande de combien de degrés le lutin doit tourner à chaque sommet.', texte: true, tirer: () => pick([3, 5, 6, 9, 10, 12, 15, 18, 20]), montre: (n) => r`polygone régulier à $${n}$ côtés`,
juste: { f: (n) => 360 / n, t: 'En faisant le tour de la figure, le lutin tourne en tout de 360 degrés.' },
regles: [
{ t: 'Il donne l\'angle entre deux côtés de la figure.', f: (n) => 180 - 360 / n, o: 'Il pense à l\'angle qu\'il voit dans la figure, et non au virage du lutin. On lui fait parcourir la figure à pied.' },
{ t: 'Il divise 180 degrés par le nombre de côtés.', f: (n) => 180 / n, o: 'Il se souvient de la somme des angles du triangle. On lui demande dans quelle direction le lutin regarde à la fin.' },
{ t: 'Il donne la somme des angles du polygone.', f: (n) => 180 * (n - 2), o: 'Il connaît une formule, mais elle répond à une autre question. On revient au mouvement du lutin.' },
{ t: 'Il répond toujours un tour complet.', f: () => 360, o: 'Il sait que le lutin fait un tour en tout, mais oublie de le partager entre les sommets.' }
], piste: r`Calculez $360 \div n$, l'angle intérieur, puis cherchez le lien avec ses réponses.`
}
];
const PREUVES_11 = [
() => { const n = rnd(4, 12), q = pick(['une fête de l\'école', 'une sortie', 'la bibliothèque']); return {
titre: 'Ordonner un programme : partager une dépense', code: true, sujet: r`Pour ${q}, deux classes partagent à égalité le prix de $${n}$ articles. Un script demande les prix l'un après l'autre, puis affiche une seule fois la part d'une classe. La variable $t$ contient le total, puis la part.`,
etapes: ['mettre t à (0)', `répéter ${n} fois`, '    demander [Prix ?] et attendre', '    ajouter (réponse) à t', 'mettre t à (t / 2)', 'dire (t)'],
retenir: 'Ce qui est fait une seule fois est placé avant ou après la boucle : la mise à zéro avant, le partage et l\'affichage après.' }; },
() => { const a = rnd(2, 9), k = rnd(4, 9); return {
titre: 'Ordonner un programme : une somme de doubles', code: true, sujet: r`Un script calcule la somme de $${k + 1}$ nombres. Le premier est $${a}$, et chacun des suivants est le double du précédent : $${a} + ${2 * a} + ${4 * a} + \ldots$ La variable $n$ contient le dernier nombre calculé et $s$ la somme.`,
etapes: [`mettre n à (${a})`, 'mettre s à (n)', `répéter ${k} fois`, '    mettre n à (2 * n)', '    ajouter (n) à s', 'dire (s)'],
retenir: 'La somme contient déjà le premier nombre avant la boucle. Il faut donc doubler avant d\'ajouter, sinon ce premier nombre serait compté deux fois.' }; },
() => { const m = pick(['bonjour', 'merci', 'bravo', 'au revoir']), k = pick([2, 3, 5, 10]); return {
titre: 'Ordonner un programme : multiple ou non', code: true, sujet: r`Un script demande un nombre et dit s'il est multiple de $${k}$. Il termine toujours par « ${m} ».`,
etapes: ['demander [Un nombre ?] et attendre', `si ((reste de (réponse) divisé par (${k})) = 0) alors`, '    dire [multiple]', 'sinon', '    dire [non multiple]', `dire [${m}]`],
retenir: 'Le mot « sinon » est aligné avec « si ». La dernière instruction n\'est pas décalée : elle est exécutée dans tous les cas.' }; }
];
const cmp = (op, a, b) => ({ '<': a < b, '>': a > b, '=': a === b })[op];
const conditionComposee = () => {
const [v, a, b, p, q] = [rnd(1, 30), rnd(5, 14), rnd(16, 26), rnd(2, 9), rnd(10, 40)], [lie, o1, o2] = pick([['et', '>', '<'], ['ou', '<', '>']]), A = cmp(o1, v, a), B = cmp(o2, v, b), T = lie === 'et' ? A && B : A || B, n = T ? v * p : v + q, vf = (x) => (x ? 'vraie' : 'fausse');
return exo({
title: 'Condition composée avec « et » ou « ou »', skill: 'Évaluer une condition composée', statement: `Voici un script.${scratch(`mettre n à (${v})\nsi ((n ${o1} ${a}) ${lie} (n ${o2} ${b})) alors\n    mettre n à (${p} * n)\nsinon\n    ajouter (${q}) à n\ndire (n)`)}**Quel nombre le lutin affiche-t-il ?**`, answer: String(n), placeholder: 'Un entier',
hint1: r`Pour $n = ${v}$, dites si chacune des deux petites conditions est vraie ou fausse.`, hint2: lie === 'et' ? 'Avec « et », il faut que les deux soient vraies.' : 'Avec « ou », il suffit qu\'une des deux soit vraie.',
solution: r`Pour $n = ${v}$, « $n ${o1} ${a}$ » est ${vf(A)} et « $n ${o2} ${b}$ » est ${vf(B)}. Avec « ${lie} », la condition est donc ${vf(T)}.

Le lutin exécute ${T ? r`le premier bloc : $${p} \times ${v} = ${n}$` : r`le bloc « sinon » : $${v} + ${q} = ${n}$`}. Il affiche $${n}$.`
});
};
const echange = () => {
const a = rnd(2, 20), b = rnd(2, 20, [a]), m = rnd(0, 2), k = rnd(2, 5), code = [`mettre c à (a)\nmettre a à (b)\nmettre b à (c)`, `mettre a à (b)\nmettre b à (a)`, `mettre a à (a + b)\nmettre b à (a - b)`][m], fin = [[b, a], [b, b], [a + b, a]][m], i = rnd(0, 1), res = i ? fin[1] : fin[0];
return exo({
title: 'Suivre l\'échange de deux variables', skill: 'Distinguer ancienne et nouvelle valeur', statement: `Voici un script.${scratch(`mettre a à (${a})\nmettre b à (${b})\n${code}\ndire (${k} * ${i ? 'b' : 'a'})`)}**Quel nombre le lutin affiche-t-il ?**`, answer: String(k * res), placeholder: 'Un entier',
hint1: 'Dressez un tableau avec une ligne par instruction et une colonne par variable.', hint2: 'Quand on écrit « mettre a à … », l\'ancienne valeur de $a$ est perdue.',
solution: [r`$c$ garde la valeur $${a}$, puis $a$ prend la valeur $${b}$ et $b$ prend la valeur $${a}$ : les deux valeurs sont échangées.`, r`$a$ prend la valeur $${b}$. L'ancienne valeur $${a}$ est perdue : à la ligne suivante, $b$ reçoit la nouvelle valeur de $a$, donc $${b}$. L'échange n'a pas eu lieu, il fallait une troisième variable.`, r`$a$ prend la valeur $${a} + ${b} = ${a + b}$. Puis $b$ prend la valeur $${a + b} - ${b} = ${a}$.`][m] + r`

À la fin, $${i ? 'b' : 'a'} = ${res}$. Le lutin affiche $${k} \times ${res} = ${k * res}$.`
});
};
const passages = (tier) => {
let a, p, L, x, k, c; do { a = rnd(1, 12); p = rnd(3, 9); L = tier === 1 ? rnd(20, 60) : rnd(80, 900); x = a; k = 0; c = tier === 1 ? null : [pick([2, 3]), rnd(1, 9)]; while (x <= L && k < 60) { x = tier === 1 ? x + p : x * c[0] + c[1]; k++; } } while (k < 3 || k > 12);
const l = []; for (let y = a, i = 0; i <= k; i++) { l.push(y); y = tier === 1 ? y + p : y * c[0] + c[1]; }
const inv = tier > 1 && rnd(0, 1);
return exo({
title: tier === 1 ? 'Combien de passages dans la boucle ?' : 'Boucle « jusqu\'à ce que » : passages et valeur finale', skill: 'Suivre une boucle conditionnelle', statement: `Voici un script.${scratch(`mettre n à (${a})\nrépéter jusqu'à ce que (n > ${L})\n    ${tier === 1 ? `ajouter (${p}) à n` : `mettre n à ((${c[0]} * n) + ${c[1]})`}\ndire (n)`)}**${inv ? 'Quel nombre le lutin affiche-t-il ?' : 'Combien de passages la boucle fait-elle ?'}**`, answer: String(inv ? x : k), placeholder: 'Un entier',
hint1: r`Écrivez les valeurs successives de $n$ et comptez les passages, pas les valeurs.`, hint2: r`On s'arrête dès que $n$ dépasse strictement $${L}$. Après le premier passage, $n = ${l[1]}$.`,
solution: r`Valeurs successives de $n$ : $${l[0]}$ au départ, puis $${l.slice(1).map(nb).join('$, $')}$.

La boucle s'arrête quand $n = ${nb(x)}$, car $${nb(x)} > ${L}$. ${inv ? r`Le lutin affiche $${nb(x)}$, après $${k}$ passages.` : r`Il y a eu $${k}$ passages : la valeur de départ n'en est pas un.`}`
});
};
const tableauSuivi = () => {
const a = rnd(1, 6), d = rnd(1, 4), k = rnd(4, 5), m = rnd(0, 1), lig = [[a, 0]]; for (let i = 0; i < k; i++) { const [n, s] = lig[i]; lig.push(m ? [n + d, s + n + d] : [n + d, s + n]); }
const L = rnd(2, k), j = rnd(0, 1) ? 1 : (L > 2 ? 0 : 1), res = lig[L][j];
return exo({
title: 'Compléter un tableau de suivi', skill: 'Suivre deux variables dans une boucle', statement: `Voici un script, puis son tableau de suivi.${scratch(`mettre n à (${a})\nmettre s à (0)\nrépéter ${k} fois\n    ${m ? `ajouter (${d}) à n\n    ajouter (n) à s` : `ajouter (n) à s\n    ajouter (${d}) à n`}`)}\n\n| Moment | $n$ | $s$ |\n|:---|:---:|:---:|\n${lig.slice(0, L + 1).map(([n, s], i) => `| ${i ? `Après le passage ${i}` : 'Avant la boucle'} | ${i === L ? (j ? '…' : '**?**') : `$${n}$`} | ${i === L ? (j ? '**?**' : '…') : i > 1 ? '…' : `$${s}$`} |`).join('\n')}\n\n**Quel nombre faut-il écrire à la place du point d'interrogation ?**`, answer: String(res), placeholder: 'Un entier',
hint1: 'Complétez le tableau ligne par ligne, sans sauter d\'étape.', hint2: m ? r`Dans la boucle, $n$ change **avant** d'être ajouté à $s$.` : r`Dans la boucle, on ajoute à $s$ la valeur de $n$ **avant** qu'elle change.`,
solution: r`${m ? r`À chaque passage, $n$ augmente de $${d}$, puis cette nouvelle valeur est ajoutée à $s$.` : r`À chaque passage, la valeur actuelle de $n$ est ajoutée à $s$, puis $n$ augmente de $${d}$.`}

| Moment | $n$ | $s$ |
|:---|:---:|:---:|
${lig.slice(0, L + 1).map(([n, s], i) => `| ${i ? `Après le passage ${i}` : 'Avant la boucle'} | $${n}$ | $${s}$ |`).join('\n')}

Le nombre cherché est $${res}$.`
});
};
const compterCondition = () => {
let a, b, t, l; const N = pick([20, 30, 40]); do { a = rnd(4, N / 2); b = rnd(N / 2 + 1, N - 3); t = rnd(0, 2); l = Array.from({ length: N }, (_, i) => i + 1).filter((n) => [n > a && n < b, n < a || n > b, n > a && n % 2 === 0][t]); } while (l.length < 4 || l.length > N - 3);
const c = [`(n > ${a}) et (n < ${b})`, `(n < ${a}) ou (n > ${b})`, `(n > ${a}) et ((reste de (n) divisé par (2)) = 0)`][t];
return exo({
title: 'Compter les nombres qui vérifient une condition', skill: 'Interpréter une condition composée', statement: r`On teste la condition suivante pour tous les entiers $n$ de $1$ à $${N}$ :

${cellule(c)}

**Pour combien de ces entiers la condition est-elle vraie ?**`, answer: String(l.length), placeholder: 'Un entier', hint1: 'Placez les entiers sur une droite et coloriez ceux qui conviennent.', hint2: ['Avec « et », on garde les nombres qui conviennent aux deux conditions. Les bornes sont exclues.', 'Avec « ou », on garde les nombres qui conviennent à au moins une condition. Les bornes sont exclues.', 'Un reste nul dans la division par 2 veut dire que le nombre est pair.'][t],
solution: [r`Il faut $n > ${a}$ et $n < ${b}$ : les entiers de $${a + 1}$ à $${b - 1}$. Il y en a $${b - 1} - ${a + 1} + 1 = ${l.length}$.`, r`Les entiers plus petits que $${a}$ vont de $1$ à $${a - 1}$ : il y en a $${a - 1}$. Ceux qui dépassent $${b}$ vont de $${b + 1}$ à $${N}$ : il y en a $${N - b}$. En tout : $${l.length}$.`, r`Il faut un nombre pair, strictement supérieur à $${a}$ : de $${l[0]}$ à $${l[l.length - 1]}$, de $2$ en $2$. Il y en a $${l.length}$.`][t]
});
};
const negation = () => {
const a = rnd(3, 12), b = a + rnd(5, 20), m = rnd(0, 1), F = (o1, l, o2) => `(n ${o1} ${a}) ${l} (n ${o2} ${b})`, dep = m ? F('<', 'ou', '>') : F('>', 'et', '<');
const o = m ? [F('≥', 'et', '≤'), F('>', 'et', '<'), F('≥', 'ou', '≤'), F('>', 'ou', '<')] : [F('≤', 'ou', '≥'), F('<', 'ou', '>'), F('≤', 'et', '≥'), F('<', 'et', '>')];
return qcm({
title: 'Écrire le contraire d\'une condition', skill: 'Nier une condition composée', statement: r`Un élève a écrit « si ${cellule(dep)} alors ». Pour traiter les autres cas, il cherche la condition contraire, vraie exactement quand la première est fausse.

**Quelle condition convient ?**`, options: o.map(cellule),
explanations: ['', r`Testez $n = ${a}$ : la première condition est fausse, et celle-ci est fausse aussi. Que devient la borne quand on prend le contraire ?`,
...['Que devient ce mot', 'Que deviennent ce mot et les bornes'].map((q) => m ? r`Testez $n = ${b + 1}$ : la première condition est vraie, et celle-ci aussi, à cause du mot « ou ». ${q} dans le contraire ?` : r`Testez $n = ${a - 1}$ : la première condition est fausse, et celle-ci aussi, à cause du mot « et ». ${q} dans le contraire ?`)], hint1: r`Testez les nombres $${a}$ et $${b}$, puis un nombre entre les deux et un nombre au-delà.`, hint2: 'Le contraire de « A et B » est « non A ou non B ». Le contraire de « A ou B » est « non A et non B ».',
solution: `La condition ${cellule(o[0])} convient. Le contraire d'une condition avec « ${m ? 'ou' : 'et'} » s'écrit avec « ${m ? 'et' : 'ou'} », et le contraire de « $>$ » est « $\\leq$ », celui de « $<$ » est « $\\geq$ ».\n\n**Contrôle.** Pour $n = ${a}$, la première condition est fausse : son contraire doit être vrai. C'est ce qui élimine ${cellule(o[1])}. Quant à ${cellule(o[2])} et ${cellule(o[3])}, elles sont ${m ? 'vraies pour tous les nombres' : 'fausses pour tous les nombres'}.`
});
};
const jugerScript = () => {
const a = rnd(1, 5), p = rnd(2, 4), L = rnd(12, 30), S = [], N = []; let n = a, s = 0, k = 0; while (n <= L) { S.push(s); N.push(n); s += n; n += p; k++; } const m = N[N.length - 1];
const P = [
[r`La boucle fait $${k}$ passages.`, true, r`$n$ prend successivement les valeurs $${N.join('$, $')}$ : il y a $${k}$ passages.`], [r`La boucle fait $${k + 1}$ passages.`, false, r`Il y a $${k}$ passages : la valeur $n = ${n}$ arrête la boucle.`],
[r`À la fin, $n$ vaut $${n}$.`, true, r`$n$ vaut $${m}$ au début du dernier passage, puis on lui ajoute $${p}$.`], [r`À la fin, $n$ vaut $${L}$.`, n === L, r`$n$ vaut $${n}$ à la fin : la première valeur qui dépasse $${L}$.`],
[r`Le lutin affiche $${s}$.`, true, r`$${N.join(' + ')} = ${s}$.`], [r`Le lutin affiche $${s + n}$.`, false, r`La valeur $${n}$ n'est pas ajoutée, car la boucle s'est arrêtée : il affiche $${s}$.`],
[r`Si l'on remplace $${L}$ par $${n - 1}$, le lutin affiche le même nombre.`, true, r`La boucle s'arrête toujours à $n = ${n}$, puisque $${m} \leq ${n - 1}$ et $${n} > ${n - 1}$.`], [r`Si l'on échange les deux instructions de la boucle, le lutin affiche le même nombre.`, false, r`On ajouterait à $s$ les valeurs $${N.slice(1).concat(n).join('$, $')}$ : la somme serait plus grande.`]
].filter(([t]) => !(t.includes('Si l\'on remplace') && n - 1 === L)).map(([t, v, q]) => ({ t, v, p: q }));
let ch; do { ch = G.shuffle(P.slice()).slice(0, 4); } while (!ch.some((x) => x.v) || ch.every((x) => x.v));
return G._multiQuestion({
titre: 'Juger des affirmations sur un script', competence: 'Analyser le déroulement d\'un script', sujet: `Voici un script.${scratch(`mettre n à (${a})\nmettre s à (0)\nrépéter jusqu'à ce que (n > ${L})\n    ajouter (n) à s\n    ajouter (${p}) à n\ndire (s)`)}`, propositions: ch,
indice: r`Dressez le tableau de suivi de $n$ et de $s$, jusqu'à l'arrêt de la boucle.`, indice2: r`Au premier passage, $s$ devient $${a}$ et $n$ devient $${a + p}$.`
});
};
const entree = () => {
let k, a, b, x, v; do { k = rnd(2, 4); a = rnd(2, 3); b = rnd(1, 9); x = rnd(1, 9); v = x; for (let i = 0; i < k; i++) v = a * v + b; } while (v > 2000);
const rem = [v]; for (let i = 0; i < k; i++) rem.push((rem[i] - b) / a);
return exo({
title: 'Retrouver le nombre de départ d\'un script', skill: 'Remonter un algorithme', statement: `Voici un script.${scratch(`demander [Choisir un nombre] et attendre\nmettre n à (réponse)\nrépéter ${k} fois\n    mettre n à ((${a} * n) + ${b})\ndire (n)`)}Le lutin a affiché $${nb(v)}$. **Quel nombre avait été choisi ?**`, answer: String(x), placeholder: 'Un entier',
hint1: 'Remontez le script à partir de la fin, passage par passage.', hint2: r`Pour annuler un passage, on soustrait $${b}$, puis on divise par $${a}$.`,
solution: r`Un passage multiplie par $${a}$ puis ajoute $${b}$. On l'annule avec les opérations contraires, dans l'ordre inverse : soustraire $${b}$, puis diviser par $${a}$.

En remontant les $${k}$ passages : $${rem.map(nb).join('$, puis $')}$. Le nombre choisi est $${x}$.`
});
};
const euclide = () => {
let a, b, l, d; do { d = rnd(2, 9); a = d * rnd(3, 14); b = d * rnd(3, 14); l = [[a, b]]; let [u, v] = [a, b]; while (u !== v && l.length < 30) { if (u > v) u -= v; else v -= u; l.push([u, v]); } } while (a === b || l.length < 4 || l.length > 9); const g = l[l.length - 1][0], k = l.length - 1, q = rnd(0, 1);
return exo({
title: 'Soustractions successives', skill: 'Exécuter un algorithme avec boucle et condition', statement: `Voici un script.${scratch(`mettre a à (${a})\nmettre b à (${b})\nmettre c à (0)\nrépéter jusqu'à ce que (a = b)\n    si (a > b) alors\n        mettre a à (a - b)\n    sinon\n        mettre b à (b - a)\n    ajouter (1) à c\ndire (${q ? 'a' : 'c'})`)}**Quel nombre le lutin affiche-t-il ?**`, answer: String(q ? g : k), placeholder: 'Un entier',
hint1: r`Écrivez les couples $(a ; b)$ successifs. À chaque passage, un seul des deux nombres change.`, hint2: r`Après le premier passage, on a $(a ; b) = (${l[1].join(' ; ')})$.`,
solution: r`Couples successifs : $${l.map((c) => `(${c.join(' ; ')})`).join('$, $')}$. La boucle s'arrête quand les deux nombres sont égaux, après $${k}$ passages.

Le lutin affiche $${q ? g : k}$.

**À retenir.** Un diviseur commun de $a$ et $b$ divise aussi leur différence : cet algorithme trouve le plus grand diviseur commun, ici $${g}$.`
});
};
const syracuse = () => {
let n, l; do { n = rnd(5, 60); l = [n]; while (l[l.length - 1] !== 1) { const x = l[l.length - 1]; l.push(x % 2 ? 3 * x + 1 : x / 2); } } while (l.length < 6 || l.length > 14); const q = rnd(0, 1), M = Math.max(...l);
return exo({
title: 'Pair ou impair : suivre un script jusqu\'à 1', skill: 'Suivre une boucle avec une condition', statement: `Voici un script.${scratch(`mettre n à (${n})\nmettre c à (0)\n${q ? `mettre m à (${n})\n` : ''}répéter jusqu'à ce que (n = 1)\n    si ((reste de (n) divisé par (2)) = 0) alors\n        mettre n à (n / 2)\n    sinon\n        mettre n à ((3 * n) + 1)\n${q ? '    si (n > m) alors\n        mettre m à (n)\n' : ''}    ajouter (1) à c\ndire (${q ? 'm' : 'c'})`)}**Quel nombre le lutin affiche-t-il ?**`, answer: String(q ? M : l.length - 1), placeholder: 'Un entier',
hint1: r`Écrivez toutes les valeurs de $n$, jusqu'à $1$.`, hint2: q ? r`La variable $m$ garde la plus grande valeur prise par $n$.` : r`La variable $c$ compte les passages dans la boucle : la valeur de départ n'est pas comptée.`,
solution: r`Valeurs de $n$ : $${l.join('$, $')}$.

${q ? r`$m$ est remplacé chaque fois que $n$ le dépasse : à la fin, il contient la plus grande valeur, $${M}$.` : r`Il y a $${l.length - 1}$ passages dans la boucle : $c$ vaut $${l.length - 1}$.`} C'est ce qu'affiche le lutin.`
});
};
const compteurBoucle = () => {
let N, a, b, l; do { N = rnd(30, 80); a = pick([2, 3, 4, 5]); b = pick([3, 5, 7, 10].filter((x) => x % a)); l = rnd(0, 1); } while (b < a); const n1 = Math.floor(N / a), n2 = Math.floor(N / b), m = a * b / pgcd(a, b), n12 = Math.floor(N / m), v = l ? n1 + n2 - n12 : n12, re = (k) => `((reste de (n) divisé par (${k})) = 0)`;
if (v < 1) return compteurBoucle();
return exo({
title: 'Compter avec une boucle et une condition composée', skill: 'Traduire un script en problème d\'arithmétique', statement: `Voici un script.${scratch(`mettre n à (1)\nmettre c à (0)\nrépéter ${N} fois\n    si (${re(a)} ${l ? 'ou' : 'et'} ${re(b)}) alors\n        ajouter (1) à c\n    ajouter (1) à n\ndire (c)`)}**Quel nombre le lutin affiche-t-il ?**`, answer: String(v), placeholder: 'Un entier',
hint1: r`Quelles sont les valeurs prises par $n$ dans la boucle ? Que veut dire « le reste est $0$ » ?`, hint2: l ? r`Comptez les multiples de $${a}$, puis ceux de $${b}$. Certains sont comptés deux fois.` : r`Un nombre multiple de $${a}$ et de $${b}$ est un multiple de $${m}$.`,
solution: r`Dans la boucle, $n$ prend les valeurs de $1$ à $${N}$. Le compteur $c$ augmente quand $n$ est un multiple de $${a}$ ${l ? 'ou' : 'et'} de $${b}$.

${l ? r`De $1$ à $${N}$, il y a $${n1}$ multiples de $${a}$ et $${n2}$ multiples de $${b}$. Les multiples de $${m}$, au nombre de $${n12}$, sont dans les deux listes : on ne les compte qu'une fois. On obtient $${n1} + ${n2} - ${n12} = ${v}$.` : r`Ce sont les multiples de $${m}$. Or $${N} = ${m} \times ${n12}${N % m ? ` + ${N % m}` : ''}$ : il y en a $${v}$.`} Le lutin affiche $${v}$.`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_crpe-11'(tier) {
return tire(tier, {
1: [conditionComposee, echange, passages], 2: [passages, tableauSuivi, compterCondition, () => prevoir(ELEVE_11)],
3: [negation, jugerScript, () => analyser(ELEVE_11), () => ordonner(pick(PREUVES_11)())], 4: [entree, euclide, syracuse, compteurBoucle]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["crpe-11"] = "af9d8d";
