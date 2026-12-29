// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/N1.js, js/familles/N2.js, js/familles/N2bis.js, js/familles/N3.js, js/familles/N4.js, js/familles/N5.js, js/familles/G0.js, js/familles/G1.js, js/familles/G2.js, js/familles/G2bis.js, js/familles/G3.js, js/familles/G4.js, js/familles/G5.js, js/familles/G6.js, js/familles/G7.js, js/familles/Org1.js, js/familles/Org2.js, js/familles/Org3.js, js/familles/Org4.js, js/familles/Algo.js, js/familles/3T1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generateAlgo(tier = 1, mastery = 0) {
return this._h3a_run('Algo', tier, mastery, {
1: ['L', 'var1', 'move1', 'cond1'],
2: ['L', 'poly2', 'syr2'],
3: ['L', 'loop3', 'cnt3', 'fib3'],
4: ['L', 'while4', 'prog4', 'cmp4']
});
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
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_Algo() {
const fausse = rnd(1, 3), cas = fausse === 1 ? 'somme' : pick(fausse === 2 ? ['angle', 'demi', 'virages'] : ['angle', 'retour']), trois = rnd(0, fausse === 1 ? 5 : 1) > 0;
const n = pick({ demi: [3, 5, 6, 9, 10, 12], virages: [5, 6, 9, 10] }[cas] || [3, 5, 6, 8, 9, 10, 12]), pas = pick([30, 40, 50, 60].filter((c) => c * n <= 540));
const nomPoly = { 3: 'triangle équilatéral', 5: 'pentagone régulier', 6: 'hexagone régulier', 8: 'octogone régulier', 10: 'décagone régulier' }[n] || `polygone régulier à $${n}$ côtés`;
const i = 180 - 360 / n, S = 180 * (n - 2), a = 360 / n, tourne = (x, calcul = '') => ({ t: `À chaque sommet, le lutin doit donc tourner de $${calcul}${x}^\\circ$.`, c: `${x} = 360/${n}` });
const fois = { t: `Le lutin tourne $${n}$ fois, toujours du même angle.`, c: `${n} = ${n}` }, tour = { t: 'Quand le tracé se referme, le lutin a fait un tour complet, soit $360^\\circ$.', c: '360 = 360' }, angles = { t: `Les angles de ce polygone mesurent $${i}^\\circ$.`, c: `180-360/${n} = ${i}` };
const partage = `Le lutin tourne $${n}$ fois du même angle, et $360 \\div ${n} = ${a}$. À chaque sommet, il tourne de $${a}^\\circ$.`;
const [lignes, pourquoi, correction] = {
somme: [[{ t: `En tout, le lutin tourne de la somme des angles du polygone, soit $${S}^\\circ$.`, c: `${S} = 360` }, tourne(i, `${S} \\div ${n} = `), ...(trois ? [{ t: `Dans la boucle, il faut écrire « tourner de $${i}$ degrés ».`, c: `${i} = 360/${n}` }] : [])],
'Quand le tracé se referme, le lutin a fait un seul tour complet : il a tourné de $360^\\circ$ en tout, quel que soit le polygone.', partage],
angle: [[...(fausse === 3 ? [fois] : []), angles, tourne(i), ...(fausse === 2 && trois ? [{ t: `En tout, il tourne de $${n} \\times ${i} = ${S}^\\circ$.`, c: `${S} = 360` }] : [])],
'Le lutin tourne de l\'angle **extérieur** : celui dont il dévie par rapport à sa ligne droite.', `Il tourne de $180 - ${i} = ${a}^\\circ$. On vérifie : après un tour complet, $${n} \\times ${a} = 360^\\circ$.`],
demi: [[fois, { t: 'Quand le tracé se referme, le lutin a fait un demi-tour, soit $180^\\circ$.', c: '180 = 360' }, tourne(180 / n, `180 \\div ${n} = `)],
'Quand le tracé se referme, le lutin regarde de nouveau dans la direction de départ : il a fait un tour complet, soit $360^\\circ$.', partage],
virages: [[tour, { t: `Le lutin tourne $${n - 1}$ fois, car il ne tourne pas au point de départ.`, c: `${n - 1} = ${n}` }, tourne(360 / (n - 1), `360 \\div ${n - 1} = `)],
`Le bloc « tourner » est dans la boucle : il est exécuté à chaque passage, donc $${n}$ fois.`, partage],
retour: [[tour, { t: `On partage ce total entre les $${n}$ sommets, en calculant $360 \\div ${n}$.`, c: `360/${n} = ${a}` }, tourne(i, `180 - 360 \\div ${n} = `)],
`Le quotient $360 \\div ${n} = ${a}$ est déjà l'angle dont le lutin tourne. En le soustrayant de $180$, on trouve l'angle entre deux côtés du polygone.`, partage]
}[cas];
return {
type: 'relations', sujet: 'tracer un polygone', intro: `${nom()} écrit un script Scratch pour tracer un ${nomPoly} : répéter $${n}$ fois « avancer de $${pas}$ » et « tourner de … degrés ».`, fausse,
lignes, pourquoi, correction,
demande: 'De combien de degrés le lutin doit-il tourner à chaque sommet ?', reponse: a, cible: `360/${n}`,
indice: 'Mets-toi à la place du lutin et marche le long du polygone.', indice2: 'Refais le trajet côté après côté : combien de fois tourne-t-il, et de combien de degrés en tout ?'
};
}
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
const poly = G.atelier.poly;
const rep = G.atelier.rep;
const repPoly = G.atelier.repPoly;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const ordre = G.atelier.ordre;
const multi = G.atelier.multi;
const tableau = G.atelier.tableau;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const ligne = G.atelierFigures.ligne;
const polygone = G.atelierFigures.polygone;
const T = G.atelierFigures.T;
const rect = G.atelierFigures.rect;
const cercle = G.atelierFigures.cercle;
const fleche = G.atelierFigures.fleche;
const angle = G.atelierFigures.angle;
const scratch = (...l) => programme(l.flat(), 'scratch');
const lire = (s) => s.replace(/<span><<\/span>/g, '‹').replace(/<svg[\s\S]*?<\/svg>|<[^>]*>/g, ' ').replace(/[*$]/g, '').replace(/\s+/g, ' ');
const MOTS = { a: (v) => `avancer de ${v} pas`, g: (v) => `tourner à gauche de ${v} degrés`, d: (v) => `tourner à droite de ${v} degrés` };
const blocs = (P) => P.flatMap(([k, v]) => (MOTS[k] ? MOTS[k](v) : [`répéter ${k} fois`, ...blocs(v).map((l) => `    ${l}`)]));
const trace = (P, E = { x: 0, y: 0, t: 0, p: [[0, 0]] }) => {
for (const [k, v] of P) {
if (k === 'a') { E.x += v * Math.cos(E.t); E.y += v * Math.sin(E.t); E.p.push([E.x, E.y]); } else if (MOTS[k]) E.t += (k === 'g' ? v : -v) * Math.PI / 180; else for (let i = 0; i < k; i++) trace(v, E);
}
return E.p;
};
const boucle = (n, ...corps) => [[n, corps]];
const AUTRE = { g: 'd', d: 'g' }, COTE = { g: 'gauche', d: 'droite' };
const bornes = (p) => [0, 1].flatMap((i) => { const v = p.map((q) => q[i]); return [Math.min(...v), Math.max(...v)]; });
const lu = (p) => p.map((q) => `(${q.map(Math.round).join(' ; ')})`).join(', ');
const depart = (P) => cercle(P[0], P[1], 5, { fond: C.rouge, f: 1, c: C.rouge, w: 1 });
const cadrer = (p, l, h) => { const [a, b, c, d] = bornes(p), u = Math.min(l / (b - a || 1), h / (d - c || 1)); return (q) => [(q[0] - a) * u, (d - q[1]) * u]; };
const mesurer = (p, dit, large, haut) => {
const M = cadrer(p, 230, 130), [, b, c] = bornes(p), [x, y] = M([b, c]), o = { c: C.gris, w: 1.5 }, double = (A, B) => fleche(A, B, o) + fleche(B, A, o);
return fig(dit, ligne(p.map(M), { c: C.bleu, w: 3 }) + depart(M(p[0])) + (large ? double([0, y + 20], [x, y + 20]) + T(x / 2, y + 40, `${large} pas`) : '') + (haut ? double([x + 18, 0], [x + 18, y]) + T(x + 28, y / 2 + 5, `${haut} pas`, { a: 'start' }) : ''));
};
const vignettes = (l, noms) => {
const B = l.map(bornes), u = Math.min(110 / Math.max(...B.map((b) => b[1] - b[0])), 74 / Math.max(...B.map((b) => b[3] - b[2])));
return fig(`${noms ? 'Deux' : 'Quatre'} tracés, sommet par sommet, à partir du départ. ${l.map((p, i) => `${noms ? noms[i].replace('t', 'T') : `Tracé ${i + 1}`} : ${lu(p)}`).join('. ')}.`, l.map((p, i) => {
const x = 164 * (i % 2), y = 112 * (i >> 1), [a, b, c, d] = B[i], M = p.map((q) => [x + 90 + (q[0] - (a + b) / 2) * u, y + 52 - (q[1] - (c + d) / 2) * u]);
return rect(x, y, 156, 104, { c: C.gris, w: 1 }) + (noms ? T(x + 78, y + 121, noms[i]) : T(x + 14, y + 21, i + 1, { g: 700, t: 15 })) + ligne(M, { c: C.bleu, w: 3 }) + depart(M[0]);
}).join(''));
};
const SENS = [[90, 'vers la droite', [1, 0]], [180, 'vers le bas', [0, -1]], [-90, 'vers la gauche', [-1, 0]], [0, 'vers le haut', [0, 1]]];
const va = ([x, y], n, [i, j]) => [x + n * i, y + n * j], cpl = ([x, y]) => `(${x}\\,;\\,${y})`;
const scene = (P, k, trajet) => {
const M = ([x, y]) => [1.25 * x, -1.25 * y], gris = { c: C.gris, w: 0.5 }, trait = (A, B, o) => fleche(M(A), M(B), o), bleu = { c: C.bleu, w: 3 }, nombre = { t: 12, c: C.gris };
let s = '';
for (let v = -100; v <= 100; v += 20) {
s += ligne([M([v, -80]), M([v, 80])], gris) + (v * v < 1e4 ? ligne([M([-100, v]), M([100, v])], gris) : '');
if (v % 40 === 0) s += T(1.25 * v, 118, v, nombre) + T(-132, 4 - 1.25 * v, v, { ...nombre, a: 'end' });
}
s += trait([-100, 0], [111, 0], { w: 1.6 }) + trait([0, -80], [0, 91], { w: 1.6 }) + T(136, -9, 'x', nombre) + T(12, -105, 'y', nombre);
return fig(`Quadrillage de la scène, un carreau pour 20 pas. Le lutin est au point (${P.join(' ; ')}) et regarde ${k[1]}.${trajet ? ` Il va jusqu'à (${trajet[0].join(' ; ')}), puis jusqu'à (${trajet[1].join(' ; ')}).` : ''}`, s + (trajet ? trait(P, trajet[0], bleu) + trait(trajet[0], trajet[1], bleu) : trait(P, va(P, 24, k[2]), { c: C.rouge, w: 3 })) + depart(M(P)));
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_Algo(q, o) {
if (q.fautes && /^Boucle et calcul/.test(q.title)) return [];
const t = lire(q.statement), n = (re) => (t.match(re) || []).slice(1).map((x) => (/^-?\d+$/.test(x) ? +x : x)), vus = new Set([String(q.answer)]);
const L = (...l) => l.map(([a, m]) => ({ a: typeof a === 'number' ? o.decimal(a) : a, m })).filter(({ a }) => !/NaN|Infinity|undefined/.test(a) && !vus.has(a) && vus.add(a));
const MOINS = (k) => `C'est ce qu'on obtient avec un passage de moins. La boucle est exécutée $${k}$ fois.`, PLUS = (k) => `C'est ce qu'on obtient avec un passage de trop. La boucle est exécutée $${k}$ fois.`, RESTE = 'Un des blocs de calcul n\'a pas été exécuté. Exécute-les tous, de haut en bas, avant le bloc « dire ».';
const AVANT = (v) => `Calcule la valeur de $${v}$ un passage plus tôt. La condition est-elle déjà vraie ? Si oui, la boucle s'arrête là.`, TOTAL = 'C\'est le total de toutes les rotations. Le lutin le partage également entre tous les sommets.', DEUX = 'Tu as exécuté les deux branches. Une seule est exécutée, selon que la condition est vraie ou fausse.';
switch (q.title) {
case 'Scratch : suivre les valeurs des variables': {
const [a, k, m, v] = n(/mettre a à (\d+) mettre b à a \+ (\d+) mettre a à b × (\d+) dire (\w)/), b = a + k;
return v === 'a' ? L([b, 'C\'est la valeur de $b$. Le lutin dit $a$, qui change encore au troisième bloc.'], [a * m, 'Tu as multiplié la valeur de départ de $a$. Le troisième bloc multiplie $b$, calculé juste avant.'], [a + k * m, `$b$ vaut $${a} + ${k}$ : c'est tout ce résultat qui est multiplié par $${m}$.`], [a, 'C\'est la valeur de départ de $a$. Le troisième bloc l\'a remplacée par une autre.'])
: L([b * m, 'C\'est la valeur finale de $a$. Le lutin dit $b$ : relis le dernier bloc.'], [b * m + k, 'Tu as recalculé $b$ avec la nouvelle valeur de $a$. $b$ garde la valeur reçue au deuxième bloc.'], [a, 'C\'est la valeur de départ de $a$. Le lutin dit $b$, calculé au deuxième bloc.'], [k, `Le deuxième bloc met dans $b$ la valeur de $a$ **plus** $${k}$, et pas seulement $${k}$.`]);
}
case 'Scratch : boucle « répéter » et déplacement': {
const [k, l, a] = n(/répéter (\d+) fois avancer de (\d+) pas tourner \S+ de (\d+)/);
return L([l, 'Tu as compté un seul passage. Le bloc « avancer » est exécuté à chaque passage dans la boucle.'], [k * (l + a), 'Tu as ajouté les degrés aux pas. Tourner change la direction du lutin, mais ne le fait pas avancer.'], [k * a, 'C\'est l\'angle total des rotations, en degrés. On demande la distance parcourue, en pas.'], [k + l, 'Tu as additionné le nombre de passages et le nombre de pas. À chaque passage, le lutin avance de nouveau.'], [(k - 1) * l, MOINS(k)], [(k + 1) * l, PLUS(k)]);
}
case 'Scratch : tester la condition avec le nombre choisi': {
const [x, s, lim, m, b] = n(/on répond (-?\d+) .*si réponse ([‹>]) (-?\d+) alors dire réponse × (\d+) sinon dire réponse - (\d+)/), vrai = s === '>' ? x > lim : x < lim;
return L([vrai ? x - b : x * m, x === lim ? 'Un nombre n\'est ni plus grand ni plus petit que lui-même : ici, la condition est fausse.' : 'Tu as exécuté l\'autre bloc « dire ». Remplace « réponse » par le nombre choisi : la condition est-elle vraie ?'], [x * m - b, DEUX], [x, 'C\'est le nombre choisi. Le lutin dit le résultat d\'un calcul fait avec ce nombre.'], [vrai ? x + m : x + b, 'Relis le signe d\'opération dans le bloc « dire » qui est exécuté.']);
}
case 'Boucle de répétition (Scratch)': {
const [k, p] = n(/répéter (\d+) fois ajouter (\d+) à X/);
return L([p, 'Tu as compté un seul passage. Le bloc « ajouter » est exécuté à chaque passage dans la boucle.'], [k + p, 'Tu as additionné le nombre de passages et le nombre ajouté. À chaque passage, $X$ augmente de nouveau.'], [(k - 1) * p, MOINS(k)], [(k + 1) * p, PLUS(k)]);
}
case 'Programme de calcul Scratch': {
const [m, a, x] = n(/à x × (\d+) mettre x à x \+ (\d+) dire x .*départ est (-?\d+)/);
return L([(x + a) * m, 'Tu as ajouté avant de multiplier. Les blocs s\'exécutent dans l\'ordre, de haut en bas.'], [x * m, RESTE], [x + a, `Tu as oublié le bloc qui multiplie $x$ par $${m}$.`], [x + m + a, `Tu as ajouté $${m}$ au lieu de multiplier par $${m}$. Relis le signe dans le bloc.`], [x, 'C\'est le nombre choisi au départ. Exécute les deux blocs de calcul avec ce nombre.']);
}
case 'Scratch : Valeur d\'une variable':
return L([10, 'Il reste un bloc à exécuter. La valeur de $x$ change encore une fois.'], [13, 'Tu as doublé seulement $3$. Le dernier bloc multiplie toute la valeur de $x$, déjà augmentée de $3$.'], [17, 'Tu as multiplié avant d\'ajouter. Les blocs s\'exécutent dans l\'ordre, de haut en bas.'], [14, 'Tu as oublié le deuxième bloc, qui ajoute $3$ à $x$ avant la multiplication.'], [12, 'Tu as ajouté $2$ à la fin. Le dernier bloc multiplie $x$ par $2$.']);
case 'Scratch : boucle et instruction conditionnelle': {
const [x, k] = n(/mettre n à (\d+) répéter (\d+) fois si/), f = (y) => (y % 2 ? 3 * y + 1 : y / 2), it = (g, j) => { let y = x; for (let i = 0; i < j; i++) y = g(y); return y; };
return L([it(f, k - 1), MOINS(k)], [it(f, k + 1), PLUS(k)], [it((y) => (y % 2 ? 3 * y + 1 : 3 * y / 2 + 1), k), DEUX], [f(x), 'Tu as fait un seul passage. La boucle recommence avec la nouvelle valeur de $n$.'], [x, 'C\'est la valeur de départ. Elle change à chaque passage dans la boucle.']);
}
case 'Programme de calcul Scratch avec des nombres relatifs': {
const [a, b, x] = n(/à x - (\d+) mettre x à x × (\d+) dire x .*choisi est (-?\d+)/), ORDRE = `Les blocs s'exécutent dans l'ordre : on enlève d'abord $${a}$, puis on multiplie **tout** le résultat par $${b}$.`;
return L([x - a * b, ORDRE], [x * b - a, ORDRE], [x - a, RESTE], [(x + a) * b, `Le premier bloc **enlève** $${a}$. Relis le signe.`]);
}
case 'Scratch : tracer un polygone régulier': case 'Corriger l\'erreur : tracer un polygone': case 'Scratch : Tracé d\'un polygone régulier (Brevet)': {
const [k] = n(/répéter (\d+) fois/);
return L([180 - 360 / k, 'C\'est l\'angle entre deux côtés du polygone. Le lutin, lui, tourne à partir de la direction dans laquelle il regarde : en tout, il fait un tour complet.'], [180 / k, 'Tu as partagé $180^\\circ$, un demi-tour. Quand le tracé se referme, le lutin a fait un tour complet.'], [360, TOTAL], [180 * (k - 2), 'C\'est la somme des angles du polygone. On cherche de combien le lutin tourne à un seul sommet.'], [k, 'C\'est le nombre de côtés. On cherche un angle, en degrés.'], [360 / (k - 1), 'Le bloc « tourner » est dans la boucle. Combien de fois est-il exécuté ?']);
}
case 'Trouver l\'erreur : tracer un polygone': {
const r = +q.answer, dit = (l) => (/angles de ce polygone/.test(l) ? 'Cette ligne parle de l\'angle entre deux côtés. Est-ce le même que l\'angle dont le lutin tourne ?' : /toujours du même angle/.test(l) ? 'Le bloc « tourner » est dans la boucle : combien de fois est-il exécuté ?' : /tour complet/.test(l) ? 'À la fin du tracé, dans quelle direction le lutin regarde-t-il ? Qu\'a-t-il donc fait depuis le départ ?' : /On partage/.test(l) ? 'Que représente ce quotient pour le lutin : l\'angle entre deux côtés, ou l\'angle dont il tourne ?' : 'Refais le raisonnement toi-même : combien de fois le lutin tourne-t-il, et de combien en tout ? Compare avec chaque ligne, dans l\'ordre.');
return L(...[...q.statement.matchAll(/\*\*Ligne (\d)\*\* : ([^\n]+)/g)].filter((l) => +l[1] !== r).map((l) => [+l[1], dit(l[2])]));
}
case 'Scratch : instruction « si … alors … sinon »': {
const [a, lim, m, p] = n(/mettre A à (\d+) si A > (\d+) alors mettre A à A × (\d+) sinon mettre A à A \+ (\d+)/), vrai = a > lim;
return L([vrai ? a + p : a * m, a === lim ? 'Un nombre n\'est pas plus grand que lui-même : ici, la condition est fausse.' : 'Tu as exécuté l\'autre branche. Teste la condition avec la valeur de départ de $A$ : est-elle vraie ?'], [a * m + p, DEUX], [a, 'C\'est la valeur de départ. Une des deux branches la modifie avant le bloc « dire ».']);
}
case 'Scratch : Bloc personnalisé':
return L([65, 'Tu as compté un seul côté de chaque carré. Dans le bloc « carré », la boucle est exécutée $4$ fois.'], [100, 'Tu as compté seulement le premier carré. Le bloc est utilisé une deuxième fois, avec une autre valeur de $c$.'], [160, 'Tu as compté seulement le deuxième carré. Le bloc est utilisé une première fois, avec une autre valeur de $c$.'], [2225, 'Tu as calculé des aires. On demande la distance parcourue, donc les périmètres.'], [130, 'Tu as compté deux côtés par carré. Dans le bloc « carré », la boucle est exécutée $4$ fois.']);
case 'Scratch : Position du lutin':
return L([0, 'C\'est l\'abscisse du lutin à la fin. L\'ordonnée se lit sur l\'axe vertical.'], [120, 'C\'est la distance parcourue. On demande une coordonnée du point d\'arrivée.'], [-40, 'Le lutin tourne vers la gauche : quand il regarde vers la droite, sa gauche est vers le haut.'], [80, 'Un seul des trois déplacements se fait vers le haut. Fais un dessin, passage après passage.']);
case 'Scratch : trois variables dans une boucle': {
const [a, b, k, s] = n(/mettre a à (\d+) mettre b à (\d+) répéter (\d+) fois mettre c à a ([+-]) b/), op = (x, y) => (s === '+' ? x + y : x - y), it = (j, faux) => { let [x, y] = [a, b]; for (let i = 0; i < j; i++) [x, y] = faux ? [y, op(y, y)] : [y, op(x, y)]; return y; };
return L([it(k - 1), 'C\'est la dernière valeur de $a$, et la valeur de $b$ un passage plus tôt. Le lutin dit la dernière valeur de $b$.'], [op(a, b), 'C\'est la valeur de $b$ après un seul passage. La boucle recommence avec les nouvelles valeurs.'], [it(k + 1), PLUS(k)], [it(k, true), 'Tu as changé $a$ avant de calculer $c$. Dans la boucle, les blocs s\'exécutent de haut en bas.']);
}
case 'Scratch : boucle avec deux variables': {
const [a, k, d] = n(/mettre n à (\d+) répéter (\d+) fois ajouter n à s ajouter (\d+) à n/), S = k * a + d * k * (k - 1) / 2, fin = a + k * d;
return L([S + k * d, 'Tu as augmenté $n$ avant de l\'ajouter à $s$. Dans la boucle, les blocs s\'exécutent de haut en bas.'], [fin, 'C\'est la valeur finale de $n$. Le lutin dit $s$ : relis le dernier bloc.'], [S - fin + d, MOINS(k)], [S + fin, PLUS(k)], [k * a, `Tu as ajouté $${a}$ à chaque passage. La valeur de $n$ augmente dans la boucle.`]);
}
case 'Scratch : un test « si » à l\'intérieur d\'une boucle': {
const [k, d, u] = n(/répéter (\d+) fois ajouter 1 à n si n modulo (\d+) = 0 alors ajouter (\w+) à c/), m = Math.floor(k / d), S = d * m * (m + 1) / 2, LISTE = `$n$ vaut $1$ au premier test et $${k}$ au dernier. Écris les multiples de $${d}$ compris entre ces deux nombres, puis compte-les.`;
return u === 1 ? L([k - m, 'C\'est le nombre de passages où la condition est fausse. $c$ augmente quand elle est vraie.'], [S, 'Tu as additionné les multiples. Ici, $c$ augmente seulement de $1$ quand la condition est vraie : il les compte.'], [m + 1, LISTE], [k, `La boucle est exécutée $${k}$ fois, mais $c$ augmente seulement quand la condition est vraie.`], [m - 1, LISTE])
: L([m, 'Tu as compté les multiples. Ici, on ajoute $n$ à $c$ : il faut additionner ces multiples.'], [k * (k + 1) / 2, 'Tu as additionné toutes les valeurs de $n$. On les ajoute seulement quand la condition est vraie.'], [d * m, 'C\'est la dernière valeur ajoutée à $c$. Les valeurs précédentes comptent aussi.'], [S - d * m, `Il manque le dernier multiple. $n$ prend toutes les valeurs de $1$ à $${k}$.`], [S + d * (m + 1), `Tu as ajouté un multiple de trop. $n$ s'arrête à $${k}$.`]);
}
case 'Scratch : retrouver le nombre de départ': {
const [m, a, f] = n(/à x × (\d+) mettre x à x \+ (\d+) dire x .*annonce (-?\d+)/);
return L([f - a, `Il reste un bloc à remonter : celui qui multiplie par $${m}$.`], [m * f + a, 'Tu as exécuté le script avec le résultat. Il faut faire le chemin inverse, du dernier bloc au premier.'], [o.fraction(f + a, m), `Le dernier bloc ajoute $${a}$. Pour remonter, fais l'opération contraire.`], [o.fraction(f - a * m, m), 'Tu as divisé avant de soustraire. Pour remonter, on commence par le dernier bloc.'], [m * (f - a), `Le script multiplie par $${m}$. Pour remonter, fais l'opération contraire.`]);
}
case 'Boucle et calcul de puissances (Scratch)': {
const [k, m] = n(/répéter (\d+) fois mettre x à x × (\d+)/);
return L([m * k, `À chaque passage, $x$ est **multiplié** par $${m}$. Écris les valeurs de $x$ l'une après l'autre, à partir de $1$.`], [m ** (k - 1), MOINS(k)], [m ** (k + 1), PLUS(k)], [k ** m, `Tu as échangé les deux nombres : on multiplie $${k}$ fois par $${m}$.`], [m, 'Tu as fait un seul passage. La boucle recommence avec la nouvelle valeur de $x$.']);
}
case 'Scratch : Messages et scripts en parallèle':
return L([100, 'Tu as compté les $5$ passages. Le lutin dit « Stop ! » avant la fin de la boucle : place les instants sur une ligne du temps.'], [60, 'Tu as compté une avancée de trop. Le message part à $3$ s, pas à $0$ s, et le lutin attend $2$ s entre deux avancées.'], [20, 'Tu as oublié une avancée. Le lutin avance dès qu\'il reçoit le message, puis toutes les $2$ s.'], [120, 'Le lutin n\'avance pas à chaque seconde. Repère à quels instants le bloc « avancer » est exécuté.']);
case 'Défi : programme Scratch et équation': {
const [a, R] = n(/mettre y à x \+ (\d+) .*dise (-?\d+)/);
return L([o.fraction(R - a * a, a), `Dans $(x + ${a})^2$, il y a **deux** termes $${a}x$ : regroupe-les.`], [o.fraction(R + a * a, 2 * a), `Pour isoler le terme en $x$, on soustrait $${a * a}$ aux deux membres.`], [o.fraction(R - a, 2 * a), `Développe $(x + ${a})(x + ${a})$ : le nombre seul est un produit, pas $${a}$.`], [R - a * a, 'Tu as trouvé la valeur du terme en $x$. Il reste à diviser par le nombre qui multiplie $x$.']);
}
case 'Défi : boucle « répéter jusqu\'à ce que »': {
const [M] = n(/ce que s > (\d+)/); let k = 0; while (k * (k + 1) / 2 <= M) k++;
return L([k - 1, `Pour cette valeur de $n$, $s$ ne dépasse pas encore $${M}$ : la boucle continue.`], [k + 1, AVANT('s')], [k * (k + 1) / 2, 'C\'est la valeur finale de $s$. Le lutin dit $n$ : relis le dernier bloc.'], [M + 1, 'Tu as ajouté $1$ à $s$ à chaque passage. On ajoute $n$, qui augmente à chaque passage.']);
}
case 'Défi : comparer deux scripts Scratch': {
const [A, d, B] = n(/mettre s à (\d+) répéter réponse fois ajouter (\d+) à s .*mettre s à (\d+) répéter réponse fois mettre s à s × 2/); let k = 0; while (B * 2 ** k <= A + d * k) k++;
return L([k - 1, 'Pour ce nombre, le script 2 ne dit pas un nombre plus grand. Calcule les deux résultats.'], [k + 1, 'Le script 2 dit bien un nombre plus grand, mais ce n\'est pas le plus petit nombre possible. Teste des nombres plus petits.'], [B * 2 ** k, 'C\'est le nombre dit par le script 2. On demande le nombre à saisir.']);
}
case 'Défi : boucle « répéter jusqu\'à ce que » à deux variables': {
const [A, M, m] = n(/mettre A à (\d+) .*ce que A > (\d+) mettre A à A × (\d+)/); let k = 0; while (A * m ** k <= M) k++;
return L([k - 1, `Après ce nombre de passages, $A$ ne dépasse pas encore $${M}$ : la boucle continue.`], [k + 1, AVANT('A')], [A * m ** k, 'C\'est la valeur finale de $A$. Le lutin dit $B$ : relis le dernier bloc.']);
}
case 'Défi : deux scripts Scratch qui donnent le même résultat': {
const [a, b, c, d] = n(/dire x × (\d+) - (\d+) .*dire x × (\d+) \+ (\d+)/);
return L([o.fraction(d - b, a - c), `Pour faire passer $-${b}$ de l'autre côté, on ajoute $${b}$ aux deux membres.`], [o.fraction(b + d, a + c), `Pour regrouper les $x$, on soustrait $${c}x$ aux deux membres.`], [o.fraction(d - b, a + c), 'Vérifie les signes quand tu regroupes les $x$ d\'un côté et les nombres de l\'autre.'], [b + d, `Il reste à diviser par le nombre qui multiplie $x$, une fois les $x$ regroupés.`], [a * (b + d) / (a - c) - b, 'C\'est le nombre dit par les deux lutins. On demande le nombre à choisir au départ.']);
}
case 'Défi Scratch : Valeur finale d\'une variable':
return L([19, MOINS(4)], [67, PLUS(4)], [7, 'Tu as fait un seul passage. La boucle recommence avec la nouvelle valeur de $x$.'], [-10, 'Tu as soustrait $3$ avant de multiplier. Dans chaque passage, on double d\'abord $x$, puis on enlève $3$.']);
default: return [];
}
},
familles_Algo() {
return {
1: [
() => {
const s = pick(['g', 'd']), t = AUTRE[s], c = 10 * rnd(4, 7), [a, b] = cherche(() => [10 * rnd(2, 6), 10 * rnd(2, 6)], ([x, y]) => Math.abs(x - y) > 10);
const SENS_FAUX = 'Ce tracé tourne de l\'autre côté. Mets-toi à la place du lutin : sa gauche est aussi la tienne.', ECHANGE = `Les deux longueurs sont échangées. Le premier trait, vers la droite, mesure $${a}$ pas.`;
const tour = (n, x, y = s) => boucle(n, ['a', c], [y, x]), zigzag = (n) => trace(boucle(n, ['a', c], [s, 90], ['a', c], [t, 90])).slice(0, n + 1);
const [bon, faux, dit] = pick([
() => {
const [n, x] = pick([[3, 90], [4, 90], [3, 120], [4, 60], [5, 60], [6, 60]]), ferme = n * x === 360, m = ferme || n === 5 ? n - 1 : n + 1;
return [tour(n, x), [[trace(tour(n, x, t)), SENS_FAUX], [trace(tour(m, x)), `Compte les traits de ce tracé : il ${m < n ? 'en manque un' : 'y en a un de trop'}. La boucle en trace un par passage.`],
x === 90 ? [zigzag(n), 'Ce tracé tourne une fois à gauche, une fois à droite. Ici, le lutin tourne toujours du même côté.'] : [trace(tour(n, 180 - x)), `Ce tracé tourne de $${180 - x}^\\circ$ à chaque sommet. L'angle du bloc se compte à partir de la ligne droite, pas entre les deux traits.`]],
`$${n}$ passages, un trait à chaque fois : le tracé a $${n}$ traits de $${c}$ pas. En tout, le lutin tourne de $${n} \\times ${x} = ${n * x}^\\circ$ : ${ferme ? 'il fait un tour complet et le tracé se referme' : 'ce n\'est pas un tour complet, le tracé reste ouvert'}.`];
},
() => {
const n = rnd(3, 4), P = (k, x, y, u, v) => boucle(k, ['a', x], [u, 90], ['a', y], [v, 90]);
return [P(n, a, b, s, t), melange([[trace(P(n, a, b, t, s)), SENS_FAUX], [trace(P(n, b, a, s, t)), ECHANGE], [trace(P(n - 1, a, b, s, t)), 'Compte les marches : il en manque une. Chaque passage dans la boucle en trace une.'], [trace(P(n, a, b, s, s)), 'Ce tracé tourne toujours du même côté. Ici, les deux rotations de la boucle vont dans des sens opposés.']]),
`Les deux rotations se compensent : après chaque passage, le lutin regarde de nouveau vers la droite. Chaque passage trace donc une marche, longue de $${a}$ pas et haute de $${b}$ pas. Il y en a $${n}$.`];
},
() => {
const P = (k, x, y, u, v) => boucle(k, ['a', x], [u, 90], ['a', y], [v, 90]);
return [P(2, a, b, s, s), melange([[trace(P(2, a, b, t, t)), SENS_FAUX], [trace(P(2, b, a, s, s)), ECHANGE], [trace(P(2, a, b, s, t)), 'Ce tracé tourne une fois à gauche, une fois à droite. Ici, le lutin tourne toujours du même côté.'], [trace(P(1, a, b, s, s)), 'Ce tracé montre un seul passage. La boucle est exécutée deux fois : elle trace quatre traits.']]),
`Chaque passage trace un trait de $${a}$ pas, puis un trait de $${b}$ pas, à angle droit. Après deux passages, le lutin a tourné de $4 \\times 90 = 360^\\circ$ : il a fermé un rectangle.`];
}
])();
const L = melange([[trace(bon), ''], ...faux.slice(0, 3)]), i = L.findIndex((x) => !x[1]);
return qcm({
title: 'Quel tracé pour ce script ?', skill: 'Prévoir ce que trace une boucle',
statement: `Le lutin regarde vers la droite. Le stylo est en position d'écriture.${scratch(blocs(bon))}Quel tracé obtient-on ? Le gros point marque le départ.${vignettes(L.map((x) => x[0]))}`,
bon: `le tracé ${i + 1}`, faux: L.map(([, m], k) => [`le tracé ${k + 1}`, m]).filter((x) => x[1]),
hint1: 'Mets ton crayon sur le départ et exécute les blocs un par un. De quel côté part le deuxième trait ?',
hint2: `Le premier trait va vers la droite. Le lutin tourne ensuite vers sa ${COTE[s]} : le deuxième trait ${s === 'g' ? 'monte' : 'descend'}.`,
solution: `${dit} Le premier trait va vers la droite, puis le lutin tourne à ${COTE[s]}.\n\nC'est le **tracé ${i + 1}**.`
});
},
() => {
const [P, i, s, a, b] = cherche(() => [[20 * rnd(-4, 4), 20 * rnd(-3, 3)], rnd(0, 3), pick(['g', 'd']), 20 * rnd(2, 5), 20 * rnd(1, 4)], ([p, k, t, x, y]) => {
const u = SENS[k][2], v = SENS[(k + (t === 'd' ? 1 : 3)) % 4][2], m = va(p, x, u), f = va(m, y, v), l = [f, va(m, -y, v), va(va([0, 0], x, u), y, v), va(m, y, u), m, va(p, y, v)];
return x !== y && Math.abs(p[0]) > 20 && Math.abs(p[1]) > 20 && Math.abs(f[0]) <= 100 && Math.abs(f[1]) <= 80 && f[0] !== f[1] && f[0] && f[1] && new Set(l.map(String)).size === 6;
});
const k = SENS[i], n = SENS[(i + (s === 'd' ? 1 : 3)) % 4], M = va(P, a, k[2]), F = va(M, b, n[2]), code = (q) => `(${q.join(';')})`;
return exo({
title: 'Où arrive le lutin ?', skill: 'Suivre un déplacement sur la scène',
statement: `Le lutin part du point $${cpl(P)}$. Il est orienté à $${k[0]}$, c'est-à-dire ${k[1]}.${scratch(blocs([['a', a], [s, 90], ['a', b]]))}Sur la figure, un carreau représente $20$ pas. Quelles sont les coordonnées du lutin à la fin ?\n\n*Écrire un couple, par exemple (15;25).*${scene(P, k)}`,
answer: code(F),
hint1: 'Suis le trajet avec le doigt sur le quadrillage. Dans quelle direction regarde le lutin après avoir tourné ?',
hint2: `Il avance d'abord ${k[1]}, jusqu'au point $${cpl(M)}$. Puis il tourne vers sa ${COTE[s]} : il regarde alors ${n[1]}.`,
solution: `Le lutin avance de $${a}$ pas ${k[1]} : il arrive en $${cpl(M)}$. Il tourne à ${COTE[s]} : il regarde ${n[1]}. Il avance de $${b}$ pas.${scene(P, k, [M, F])}Il arrive au point $${cpl(F)}$.`,
fautes: [
{ a: code(va(M, -b, n[2])), m: `Tu as tourné de l'autre côté. Quand le lutin regarde ${k[1]}, cherche où est sa ${COTE[s]} : tourne la feuille si besoin.` },
{ a: code(va(va([0, 0], a, k[2]), b, n[2])), m: 'Tu es parti du centre de la scène. Le lutin commence au point donné dans l\'énoncé : ajoute les déplacements à ses coordonnées.' },
{ a: code(va(M, b, k[2])), m: 'Tu as continué tout droit. Après « tourner », le lutin avance dans une nouvelle direction.' },
{ a: code(M), m: 'Tu t\'es arrêté avant la fin : il reste une rotation et un déplacement.' },
{ a: code(va(P, b, n[2])), m: 'Tu n\'as gardé que le dernier déplacement. Le premier compte aussi.' }
]
});
},
() => {
const m = (x) => `−${x}`, [contexte, v, phrase, type, a] = pick([
() => { const x = 5 * rnd(1, 10); return pick([['Dans un jeu, la variable « score » compte les points.', 'score', `Le joueur ramasse une pièce : il gagne $${x}$ points.`, '+', x], ['Dans un jeu, la variable « score » compte les points.', 'score', `Le joueur touche un piège : il perd $${x}$ points.`, '-', x]]); },
() => { const x = rnd(3, 6); return ['Dans un jeu, la variable « vies » compte les vies.', 'vies', `Une nouvelle partie commence : le joueur a $${x}$ vies.`, '=', x]; },
() => { const x = rnd(2, 3); return ['Dans un jeu, la variable « score » compte les points.', 'score', `Le joueur trouve un trésor : son score est ${x === 2 ? 'doublé' : 'triplé'}.`, '*', x]; },
() => { const x = rnd(2, 5), y = rnd(15, 18); return pick([['La variable « t » contient la température d\'une maison, en degrés.', 't', `On la baisse de $${x}$ degrés.`, '-', x], ['La variable « t » contient la température d\'une maison, en degrés.', 't', `On l'augmente de $${x}$ degrés.`, '+', x], ['La variable « t » contient la température d\'une maison, en degrés.', 't', `La nuit, on la règle sur $${y}$ degrés.`, '=', y]]); },
() => { const x = rnd(2, 6); return pick([['La variable « places » compte les places libres d\'un parking.', 'places', `$${x}$ voitures arrivent et se garent.`, '-', x], ['La variable « places » compte les places libres d\'un parking.', 'places', `$${x}$ voitures quittent le parking.`, '+', x]]); },
() => { const x = pick([2, 4, 5]); return ['La variable « prix » contient le prix d\'un article.', 'prix', `Pendant les soldes, ce prix est divisé par $${x}$.`, '/', x]; }
])();
const EFFACE = 'Ce bloc efface l\'ancienne valeur. Ici, la nouvelle valeur dépend de l\'ancienne.', INVERSE = 'Ce bloc fait varier la valeur dans l\'autre sens. Relis la phrase : la variable augmente-t-elle ou diminue-t-elle ?';
const [bon, faux, pourquoi] = {
'+': () => [`ajouter ${a} à ${v}`, [[`mettre ${v} à ${a}`, EFFACE], [`ajouter ${m(a)} à ${v}`, INVERSE], [`mettre ${v} à ${v} × ${a}`, `Ce bloc multiplie la valeur par $${a}$. Ici, elle augmente de $${a}$.`]], `La valeur augmente de $${a}$ : on **ajoute** $${a}$ à l'ancienne valeur.`],
'-': () => [`ajouter ${m(a)} à ${v}`, [[`ajouter ${a} à ${v}`, INVERSE], [`mettre ${v} à ${m(a)}`, EFFACE], [`mettre ${v} à ${a} − ${v}`, `Ce bloc calcule $${a}$ moins l'ancienne valeur : la soustraction est à l'envers.`]], `La valeur diminue de $${a}$ : on **ajoute** $-${a}$ à l'ancienne valeur.`],
'=': () => [`mettre ${v} à ${a}`, [[`ajouter ${a} à ${v}`, `Ce bloc garde l'ancienne valeur et l'augmente. Ici, on veut $${a}$, quelle que soit la valeur d'avant.`], [`ajouter ${m(a)} à ${v}`, 'Ce bloc diminue l\'ancienne valeur. Ici, la nouvelle valeur ne dépend pas de l\'ancienne.'], [`mettre ${v} à ${v} + ${a}`, 'Ce bloc fait un calcul avec l\'ancienne valeur. Ici, la nouvelle valeur n\'en dépend pas.']], `La nouvelle valeur est $${a}$, quelle que soit l'ancienne : on **remplace** la valeur.`],
'*': () => [`mettre ${v} à ${v} × ${a}`, [[`ajouter ${a} à ${v}`, `Ce bloc augmente la valeur de $${a}$ seulement. ${a === 2 ? 'Doubler, c\'est' : 'Tripler, c\'est'} multiplier.`], [`mettre ${v} à ${a}`, EFFACE], [`ajouter ${v} × ${a} à ${v}`, `Ce bloc garde l'ancienne valeur et lui ajoute encore $${a}$ fois cette valeur : c'est trop.`]], `${a === 2 ? 'Doubler' : 'Tripler'}, c'est multiplier par $${a}$ : on calcule avec l'ancienne valeur, puis on la remplace.`],
'/': () => [`mettre ${v} à ${v} ÷ ${a}`, [[`ajouter ${m(a)} à ${v}`, `Ce bloc enlève $${a}$ à la valeur. Diviser et soustraire sont deux opérations différentes.`], [`mettre ${v} à ${a}`, EFFACE], [`mettre ${v} à ${a} ÷ ${v}`, `Ce bloc divise $${a}$ par l'ancienne valeur : la division est à l'envers.`]], `On divise l'ancienne valeur par $${a}$, puis on la remplace.`]
}[type]();
return qcm({
title: 'Quel bloc pour cette phrase ?', skill: 'Choisir entre « mettre » et « ajouter »',
statement: `${contexte} ${phrase}\n\n**Quel bloc faut-il utiliser ?**`, bon, faux,
hint1: 'La nouvelle valeur dépend-elle de l\'ancienne ? Si oui, on ajoute, ou on fait un calcul avec l\'ancienne valeur.',
hint2: `Essaie chaque bloc avec une valeur de départ, par exemple ${v} $= 20$. Lequel donne ce que dit la phrase ?`,
solution: `${pourquoi}\n\nLe bloc est « ${bon} ».`
});
},
() => {
const [m, a, p, k] = pick([() => ['+', rnd(6, 15), rnd(4, 12), rnd(3, 5)], () => ['-', rnd(80, 99), rnd(6, 12), rnd(3, 5)], () => ['*', rnd(2, 5), 2, rnd(3, 5)], () => ['*', rnd(1, 4), 3, rnd(2, 4)]].map((f) => () => cherche(f, (x) => x[1] !== x[3])))();
const suivante = { '+': (x) => x + p, '-': (x) => x - p, '*': (x) => x * p }[m], V = [a]; while (V.length <= k) V.push(suivante(V[V.length - 1]));
const pres = V[k - 1], loin = V[k], signe = m === '-' ? '<' : '>', lim = rnd(1, 3) === 1 ? pres : rnd(Math.min(pres, loin + 1), Math.max(pres, loin - 1)), test = (x) => (m === '-' ? x < lim : x > lim);
const compte = pick([true, false]), cond = `« n\u00a0${signe}\u00a0${lim} »`, reponse = compte ? k : loin;
return exo({
title: 'Quand la boucle s\'arrête-t-elle ?', skill: 'Exécuter une boucle « répéter jusqu\'à ce que »',
statement: `On exécute ce script.${scratch(`mettre [n] à ${a}`, `répéter jusqu'à ce que (n ${signe} ${lim})`, `    ${m === '*' ? `mettre [n] à (n * ${p})` : `ajouter ${m === '-' ? -p : p} à [n]`}`, compte ? [] : 'dire (n)')}${compte ? '**Combien de fois** le bloc placé dans la boucle est-il exécuté ?' : 'Quel nombre le lutin dit-il ?'}`,
answer: rep(reponse),
hint1: `Avant chaque passage, on teste ${cond}. Faux : on fait un passage de plus. Vrai : on sort de la boucle.`,
hint2: `Écris les valeurs de $n$ à la suite : $${V.slice(0, 3).join('$, $')}$… Pour chacune, note si ${cond} est vrai ou faux.`,
solution: `On teste ${cond} avant chaque passage.${tableau([['Passages faits', '$n$', cond], ...V.map((x, i) => [i, `$${x}$`, test(x) ? '**vrai**' : 'faux'])])}${lim === pres ? `Quand $n$ vaut $${lim}$, « ${lim} ${signe} ${lim} » est faux : la boucle continue.\n\n` : ''}${compte ? `Le bloc est exécuté $${k}$ fois.` : `Le lutin dit $${loin}$.`}`,
fautes: compte ? [
{ a: rep(k - 1), m: `Après ce nombre de passages, $n$ vaut $${pres}$. Teste ${cond} avec cette valeur : la boucle est-elle finie ?` },
{ a: rep(k + 1), m: 'Compte les passages, pas les tests : quand la condition est vraie, on sort de la boucle sans exécuter le bloc.' },
{ a: rep(loin), m: 'C\'est la valeur de $n$ à la fin. On demande le nombre de passages dans la boucle.' },
{ a: '0', m: 'La boucle est exécutée tant que la condition est **fausse**. Est-elle vraie dès le départ ?' }
] : [
{ a: rep(pres), m: `Pour cette valeur, ${cond} est encore faux : la boucle continue.` },
{ a: rep(suivante(loin)), m: 'Tu as fait un passage de trop. On teste la condition avant chaque passage, et on sort dès qu\'elle est vraie.' },
{ a: rep(a), m: 'C\'est la valeur de départ. « Répéter jusqu\'à ce que » : on répète tant que la condition est **fausse**.' },
lim !== pres && { a: rep(lim), m: `$${lim}$ est la limite écrite dans la condition. Calcule les valeurs que prend vraiment $n$.` },
{ a: rep(k), m: 'C\'est le nombre de passages. On demande la valeur de $n$ à la fin.' }
].filter(Boolean)
});
}
],
2: [
() => {
const [lignes, dits, m, p, fautes] = cherche(() => {
const b = rnd(2, 6), a = rnd(2, 9, [b]), c = rnd(1, 12), RESTE = (s) => `Il reste un bloc : le lutin ${s} avant de parler.`;
return pick([
() => [[`mettre [r] à (réponse + ${a})`, `mettre [r] à (r * ${b})`, `mettre [r] à (r - ${c})`], [`x + ${a}`, `${b}(x + ${a}) = ${b}x + ${a * b}`, `${b}x + ${a * b} - ${c}`], b, a * b - c, [
[1, a * b - c, `Tu as multiplié seulement $${a}$. Au deuxième bloc, c'est tout $r$ qui est multiplié, donc $x + ${a}$ : écris des parenthèses.`],
[b, a - c, `Tu as multiplié $x$ par $${b}$, mais pas $${a}$. Dans $${b}(x + ${a})$, on multiplie les deux termes.`],
[b, a * b, RESTE(`enlève encore $${c}$`)], [b, a * b + c, `Le dernier bloc **enlève** $${c}$. Relis le signe.`]]],
() => [[`mettre [r] à (réponse - ${a})`, `mettre [r] à (r * ${b})`, `mettre [r] à (r + ${c})`], [`x - ${a}`, `${b}(x - ${a}) = ${b}x - ${a * b}`, `${b}x - ${a * b} + ${c}`], b, c - a * b, [
[1, c - a * b, `Tu as multiplié seulement $${a}$. Au deuxième bloc, c'est tout $r$ qui est multiplié, donc $x - ${a}$ : écris des parenthèses.`],
[b, c - a, `Tu as multiplié $x$ par $${b}$, mais pas $${a}$. Dans $${b}(x - ${a})$, on multiplie les deux termes.`],
[b, -a * b, RESTE(`ajoute encore $${c}$`)], [b, a * b + c, `Dans $${b}(x - ${a})$, le produit $${b} \\times ${a}$ est précédé du signe moins.`]]],
() => [[`mettre [r] à (réponse * ${b})`, `mettre [r] à (r - ${a})`, 'mettre [r] à (r + réponse)'], [`${b}x`, `${b}x - ${a}`, `${b}x - ${a} + x`], b + 1, -a, [
[2 * b, -2 * a, 'Au dernier bloc, on ajoute « réponse », c\'est-à-dire $x$. Tu as ajouté $r$ une deuxième fois.'],
[b, -a, RESTE('ajoute encore « réponse », c\'est-à-dire $x$,')], [b, 1 - a, `Au dernier bloc, on ajoute $x$, pas $1$ : regroupe $${b}x$ et $x$.`], [b + 1, a, `Le deuxième bloc **enlève** $${a}$. Relis le signe.`]]],
() => [[`mettre [a] à (réponse + ${a})`, `mettre [b] à (réponse * ${b})`, 'mettre [r] à (a + b)'], [`x + ${a}`, `${b}x`, `x + ${a} + ${b}x`], b + 1, a, [
[b + 1, a * (b + 1), 'Au deuxième bloc, on multiplie « réponse », c\'est-à-dire $x$. Tu as multiplié $a$.'],
[b, a, `Il manque un $x$ : $a$ contient $x + ${a}$ et $b$ contient $${b}x$. Regroupe les deux.`], [2, a + b, `$b$ contient $${b}x$, pas $x + ${b}$ : le deuxième bloc multiplie.`]]]
])();
}, (t) => t[3] && new Set([[t[2], t[3]], ...t[4]].map((e) => e.slice(0, 2).join())).size === t[4].length + 1 && t[4].every((e) => e[1]) && !t[1][1].replace(/[()]/g, '').startsWith(`${poly([t[2], t[3]])} `));
const nom = (l) => l.match(/\[(.)\]/)[1], fin = `$${poly([m, p])}$`, t = rnd(2, 5);
return exo({
title: 'Traduire un script par une expression', skill: 'Écrire un programme de calcul avec une lettre', answerType: 'developpement',
statement: `Voici un programme de calcul.${scratch('demander [Choisis un nombre] et attendre', lignes, 'dire (r)')}On note $x$ le nombre saisi. Quelle expression, **développée et réduite**, donne le nombre dit par le lutin ?\n\n*Écrire par exemple 3x-4.*`,
answer: repPoly([m, p]),
hint1: '« réponse » contient le nombre saisi : remplace-la par $x$. Écris ensuite ce que contient chaque variable, bloc après bloc.',
hint2: `Après le premier bloc, $${nom(lignes[0])}$ contient $${dits[0]}$. Que contient $${nom(lignes[1])}$ après le deuxième bloc ?`,
solution: `On suit les blocs, avec $x$ à la place de « réponse ».\n\n${lignes.map((l, i) => `- $${nom(l)}$ contient $${dits[i]}$${i < 2 ? ' ;' : `, c'est-à-dire ${fin}.`}`).join('\n')}\n\nLe lutin dit ${fin}.\n\n*Vérification avec $x = ${t}$* : le script donne $${m * t + p}$ et l'expression aussi, car $${m} \\times ${t} ${p < 0 ? '-' : '+'} ${Math.abs(p)} = ${m * t + p}$.`,
fautes: fautes.map(([u, v, msg]) => ({ a: repPoly([u, v]), m: msg }))
});
},
() => {
const c = (s) => `\`${s}\``, JAMAIS = 'Cette condition est toujours fausse', VRAIE = 'Cette condition est toujours vraie';
const [texte, bon, faux, dit] = pick([
() => {
const d = rnd(11, 14), f = pick([17, 18, 21, 25]);
return [`Une salle de sport propose un tarif réduit aux jeunes de $${d}$ à $${f}$ ans, $${d}$ ans et $${f}$ ans compris. La variable « a » contient l'âge du client, un nombre entier. Le script doit afficher « Tarif réduit ».`, `(a > ${d - 1}) et (a < ${f + 1})`, [
[`(a > ${d}) et (a < ${f})`, `Teste un client de $${d}$ ans : « ${d} > ${d} » est faux. Cette condition oublie les deux âges limites.`],
[`(a > ${d - 1}) ou (a < ${f + 1})`, `Teste un client de $80$ ans : « 80 > ${d - 1} » est vrai. Avec « ou », une seule comparaison vraie suffit.`],
[`(a < ${d}) ou (a > ${f})`, 'C\'est le contraire : cette condition est vraie pour les clients qui paient le plein tarif.']],
`L'âge doit vérifier les deux comparaisons à la fois : on relie par « et ». Un client de $${d}$ ans y a droit : on écrit « a > ${d - 1} », et non « a > ${d} ». De même, « a < ${f + 1} » accepte $${f}$ ans.`];
},
() => {
const d = pick([4, 5, 6, 12]), f = pick([60, 62, 65, 70]);
return [`L'entrée d'un musée est gratuite pour les moins de $${d}$ ans et pour les plus de $${f}$ ans. La variable « a » contient l'âge du visiteur. Le script doit afficher « Entrée gratuite ».`, `(a < ${d}) ou (a > ${f})`, [
[`(a < ${d}) et (a > ${f})`, `${JAMAIS} : personne n'a à la fois moins de $${d}$ ans et plus de $${f}$ ans.`],
[`(a > ${d}) et (a < ${f})`, 'C\'est le contraire : cette condition est vraie pour des visiteurs qui paient.'],
[`(a > ${d}) ou (a < ${f})`, `${VRAIE}. Teste un visiteur de $30$ ans : il ne paierait pas.`]],
`L'entrée est gratuite dans un cas **ou** dans l'autre. Le mot « et » de la phrase réunit deux groupes de personnes, mais une même personne n'est jamais dans les deux.`];
},
() => {
const d = rnd(16, 19), f = rnd(24, 28);
return [`Dans une serre, la température doit rester entre $${d}$ et $${f}$ degrés. La variable « t » contient la température. Une alarme doit sonner dès qu'elle est trop basse ou trop haute.`, `(t < ${d}) ou (t > ${f})`, [
[`(t < ${d}) et (t > ${f})`, `${JAMAIS} : une température n'est pas à la fois inférieure à $${d}$ et supérieure à $${f}$. L'alarme ne sonnerait jamais.`],
[`(t > ${d}) et (t < ${f})`, 'C\'est le contraire : l\'alarme sonnerait quand tout va bien.'],
[`(t > ${d}) ou (t < ${f})`, `${VRAIE}. Teste $20$ degrés : l'alarme sonnerait alors que tout va bien.`]],
'L\'alarme sonne dans un cas **ou** dans l\'autre. Une seule des deux comparaisons peut être vraie à la fois.'];
},
() => {
const [debut, v, k, fin] = pick([() => ['Pour monter dans un manège, il faut mesurer au moins', 't', pick([110, 120, 130, 140]), 'cm. La variable « t » contient la taille du visiteur. Le script doit afficher « Bienvenue ».'], () => ['Un magasin offre la livraison à partir de', 'p', pick([30, 40, 50, 60]), '€ d\'achats. La variable « p » contient le prix à payer, en euros. Le script doit afficher « Livraison offerte ».']])();
return [`${debut} $${k}$ ${fin}`, `non (${v} < ${k})`, [
[`${v} > ${k}`, `Teste $${v} = ${k}$ : « ${k} > ${k} » est faux. La limite $${k}$ doit être acceptée.`],
[`${v} < ${k}`, 'C\'est le contraire : cette condition est vraie quand la limite n\'est pas atteinte.'],
[`non (${v} > ${k})`, `Teste $${v} = ${k - 10}$ : « ${k - 10} > ${k} » est faux, donc son contraire est vrai. Pourtant, la limite n'est pas atteinte.`]],
`On veut $${v}$ supérieur **ou égal** à $${k}$. Ce bloc n'existe pas dans Scratch : on écrit le contraire de « ${v} < ${k} », avec « non ».`];
},
() => {
const [k, debut, fin] = pick([() => [pick([6, 10, 12]), 'On range des œufs dans des boîtes de', '« Toutes les boîtes sont pleines »'], () => [pick([4, 6, 8]), 'On colle des photos dans un album, par pages de', '« Toutes les pages sont complètes »'], () => [pick([5, 6, 7]), 'On répartit des joueurs en équipes de', '« Toutes les équipes sont complètes »']])();
return [`${debut} $${k}$. La variable « n » contient leur nombre. Le script doit afficher ${fin} quand c'est vrai.`, `(n modulo ${k}) = 0`, [
[`(n ÷ ${k}) = 0`, `Teste $n = ${2 * k}$ : $${2 * k} \\div ${k} = 2$, et non $0$. C'est le **reste** de la division qui doit être nul.`],
[`(n modulo ${k}) = ${k}`, `${JAMAIS} : dans une division par $${k}$, le reste est toujours plus petit que $${k}$.`],
[`n = ${k}`, `Teste $n = ${2 * k}$ : tout est complet, mais cette condition est fausse.`]],
`Tout est complet quand $n$ est un multiple de $${k}$. « n modulo ${k} » donne le reste de la division de $n$ par $${k}$ : il doit être nul.`];
}
])();
return qcm({
title: 'Quelle condition écrire ?', skill: 'Traduire une règle par une condition',
statement: `${texte}\n\n**Quelle condition faut-il placer dans le bloc « si … alors » ?**`,
bon: c(bon), faux: faux.map(([x, msg]) => [c(x), msg]),
hint1: 'Choisis deux ou trois valeurs, dont les valeurs limites, et cherche ce que le script doit faire pour chacune.',
hint2: 'Remplace ensuite la variable par ces valeurs dans chaque condition : est-elle vraie quand il le faut, et fausse sinon ?',
solution: `${dit}\n\nIl faut écrire :\n\n${c(bon)}`
});
},
() => {
const p = prenom(), n = rnd(3, 5), [dessin, script, x, h1, h2, dit, fautes] = pick([
() => {
const [l, h] = cherche(() => [10 * rnd(2, 5), 10 * rnd(1, 4)], ([u, v]) => u > v && u !== n * v), large = pick([true, false]), v = large ? l : h, tot = n * v, mot = large ? 'largeur' : 'hauteur';
return [mesurer(trace(boucle(n, ['a', l], ['g', 90], ['a', h], ['d', 90])), `Escalier de ${n} marches identiques, qui monte vers la droite. ${large ? 'Largeur' : 'Hauteur'} totale : ${tot} pas.`, large ? tot : 0, large ? 0 : tot),
blocs(boucle(n, ['a', large ? '(?)' : l], ['g', 90], ['a', large ? h : '(?)'], ['d', 90])), v,
`Que trace le lutin à chaque passage dans la boucle ? Compare avec la ${mot} indiquée sur la figure.`, `Les $${n}$ marches sont identiques et leur ${mot} totale est $${tot}$ pas.`,
`Chaque passage dans la boucle trace une marche. Les $${n}$ marches identiques ont une ${mot} totale de $${tot}$ pas : $${tot} \\div ${n} = ${v}$.`,
[[tot, `C'est la ${mot} de tout l'escalier. Le bloc trace une seule marche.`], [large ? h : l, `C'est la ${large ? 'hauteur' : 'largeur'} d'une marche, déjà écrite dans le script. On cherche l'autre dimension.`], [tot * n, `Tu as multiplié. La ${mot} totale est partagée entre les $${n}$ marches.`]]];
},
() => {
const k = Math.min(n, 4), [a, b] = cherche(() => [10 * rnd(1, 4), 10 * rnd(1, 4)], ([u, v]) => u !== v && k * (u + v) <= 240), h = pick([20, 30]), W = k * (a + b);
return [mesurer(trace(boucle(k, ['a', a], ['g', 90], ['a', h], ['d', 90], ['a', b], ['d', 90], ['a', h], ['g', 90])), `Frise de ${k} motifs identiques. Un motif : un trait vers la droite, un trait vers le haut, un trait vers la droite, un trait vers le bas. Largeur totale : ${W} pas.`, W, 0),
blocs(boucle(k, ['a', a], ['g', 90], ['a', h], ['d', 90], ['a', '(?)'], ['d', 90], ['a', h], ['g', 90])), b,
'Quelle est la largeur d\'un seul motif ? Repère ensuite, dans le script, les blocs qui font avancer vers la droite.', `Un motif mesure $${W} \\div ${k} = ${a + b}$ pas de large. Dans un motif, le lutin avance deux fois vers la droite.`,
`Les $${k}$ motifs identiques mesurent $${W}$ pas en tout : un motif mesure $${W} \\div ${k} = ${a + b}$ pas de large.\n\nDans un motif, le lutin avance deux fois vers la droite : de $${a}$ pas, puis du nombre cherché. $${a + b} - ${a} = ${b}$.`,
[[a + b, `C'est la largeur d'un motif entier. Le motif contient aussi le premier trait, de $${a}$ pas.`], [W, 'C\'est la largeur de toute la frise. Le bloc trace un seul trait.'], [W - a, `Tu as enlevé $${a}$ à la largeur totale. Cherche d'abord la largeur d'un seul motif.`]]];
},
() => {
const b = pick([100, 110, 120, 130, 140, 50, 60, 70]), a = 180 - b, [c, d] = [10 * rnd(9, 12), 10 * rnd(5, 7)], P = trace(boucle(2, ['a', c], ['g', a], ['a', d], ['g', b])), M = cadrer(P, 200, 130), Q = P.map(M);
return [fig(`Parallélogramme. Le lutin part vers la droite. Au deuxième sommet, l'angle du parallélogramme mesure ${b} degrés.`, polygone(Q.slice(0, 4), { c: C.bleu, w: 3 }) + angle(Q[1], Q[0], Q[2], `${b}°`, { r: 20 }) + depart(Q[0])),
blocs(boucle(2, ['a', c], ['g', '(?)'], ['a', d], ['g', b])), a,
'Imagine le lutin au deuxième sommet : il regarde encore vers la droite. De combien doit-il tourner pour suivre le côté suivant ?', `L'angle marqué, $${b}^\\circ$, est entre les deux côtés. S'il continuait tout droit, le lutin ferait un angle plat, de $180^\\circ$.`,
`Au deuxième sommet, le lutin regarde encore vers la droite. L'angle marqué et l'angle de rotation forment ensemble un angle plat : $180 - ${b} = ${a}$.\n\n*Vérification* : en deux passages, il tourne de $2 \\times (${a} + ${b}) = 360^\\circ$, un tour complet.`,
[[b, 'C\'est l\'angle entre les deux côtés. Le lutin tourne à partir de la direction dans laquelle il regarde, donc de ce qui manque pour aller jusqu\'à $180^\\circ$.'], [90, 'Un parallélogramme n\'a pas toujours des angles droits. Lis l\'angle marqué sur la figure.'], [360 - b, `Tu as calculé ce qui manque pour un tour complet. Entre deux côtés qui se suivent, c'est l'angle plat, $180^\\circ$, qui compte.`]]];
},
() => {
const k = pick([5, 6, 8, 9, 10, 12]), a = 360 / k, compte = pick([true, false]), l = 10 * rnd(5, 8), R = trace(boucle(k, ['a', l], ['a', -l], ['g', a])).filter((_, i) => i % 2), M = cadrer([...R, [0, 0]], 130, 130), O = M([0, 0]), BRANCHES = 'Compte de nouveau les branches de la figure : chaque passage dans la boucle en trace une seule.';
return [`${fig(`Étoile de ${k} branches de même longueur, régulièrement réparties autour du centre.`, R.map((q) => ligne([O, M(q)], { c: C.bleu, w: 3 })).join('') + depart(O))}Le lutin fait un seul tour sur lui-même.\n\n`,
blocs([[compte ? '(?)' : k, [['a', l], ['a', `(${-l})`], ['g', compte ? a : '(?)']]]]), compte ? k : a,
'De combien de degrés le lutin tourne-t-il en tout, s\'il fait un tour complet ?', compte ? `Un tour complet mesure $360^\\circ$ et le lutin tourne de $${a}^\\circ$ à chaque passage.` : `Le lutin tourne $${k}$ fois du même angle, pour faire $360^\\circ$ en tout.`,
`« Avancer de $${-l}$ pas » fait revenir le lutin au centre. Il tourne à chaque passage, et en tout d'un tour complet : $360 \\div ${compte ? a : k} = ${compte ? k : a}$.`,
compte ? [[180 / a, 'Tu as partagé $180^\\circ$, un demi-tour. Un tour complet mesure $360^\\circ$.'], [k - 1, BRANCHES], [k + 1, BRANCHES], [2 * k, 'Tu as compté deux passages par branche. L\'aller et le retour sont dans le même passage.']]
: [[180 / k, 'Tu as partagé $180^\\circ$, un demi-tour. Un tour complet mesure $360^\\circ$.'], [180 - a, `Tu as pensé à l'angle d'un polygone. Ici, les $${k}$ rotations se partagent un tour complet.`], [k, 'C\'est le nombre de branches. On cherche un angle.']]];
}
])();
return exo({
title: 'Compléter le script d\'un tracé', skill: 'Trouver la valeur qui donne la figure voulue',
statement: `${p.nom} veut obtenir ce tracé. Le lutin part du gros point et regarde vers la droite.${dessin}Voici son script, avec une valeur effacée.${scratch(script)}Quel nombre faut-il écrire à la place de « ? » ?`,
answer: rep(x), hint1: h1, hint2: h2, solution: `${dit}\n\nIl faut écrire $${x}$.`,
fautes: fautes.filter((f) => Number.isInteger(f[0]) && f[0] !== x).map(([a, m]) => ({ a: rep(a), m }))
});
},
() => {
const [sujet, etapes, retenir] = pick([
() => {
const a = rnd(2, 9), b = rnd(2, 4), fois = ['le double', 'le triple', 'le quadruple'][b - 2], somme = pick([true, false]), S = [`ajouter ${a} à r`, `mettre r à r × ${b}`];
return [`Le lutin demande un nombre, puis il dit ${fois} ${somme ? `de la somme du nombre choisi et de $${a}$` : `du nombre choisi, augmenté de $${a}$`}.`, ['demander un nombre et attendre', 'mettre r à réponse', ...(somme ? S : S.reverse()), 'dire r'], `On lit d'abord la réponse. ${somme ? `On veut ${fois} d'une somme : on ajoute donc avant de multiplier.` : `C'est ${fois} qui est augmenté : on multiplie donc avant d'ajouter.`}`];
},
() => { const k = rnd(6, 12); return [`Le lutin dit les dix premiers multiples de $${k}$ non nuls : $${k}$, $${2 * k}$, $${3 * k}$, et ainsi de suite jusqu'à $${10 * k}$. Au départ, la variable $n$ contient une valeur inconnue.`, ['mettre n à 1', 'répéter 10 fois', `    dire n × ${k}`, '    ajouter 1 à n'], `La variable reçoit sa valeur de départ avant la boucle. Dans la boucle, on parle avant de passer au nombre suivant : sinon, le premier nombre dit serait $${2 * k}$.`]; },
() => { const [n, a, b] = [rnd(5, 9), 10 * rnd(2, 4), 10]; return [`Le lutin trace une ligne de $${n}$ tirets de $${a}$ pas, séparés par des espaces de $${b}$ pas. Au départ, le stylo est relevé et le premier tiret commence là où se trouve le lutin.`, [`répéter ${n} fois`, '    stylo en position d\'écriture', `    avancer de ${a} pas`, '    relever le stylo', `    avancer de ${b} pas`], 'Le stylo se pose avant le tiret et se relève avant l\'espace. L\'ordre des blocs dans la boucle change le dessin.']; },
() => { const n = rnd(4, 8); return [`Le lutin demande $${n}$ notes, l'une après l'autre, puis il dit leur moyenne. Au départ, la variable $s$ contient une valeur inconnue.`, ['mettre s à 0', `répéter ${n} fois`, '    demander une note et attendre', '    ajouter réponse à s', `dire s ÷ ${n}`], `La somme part de $0$ avant la boucle. On la divise par $${n}$ une seule fois, après la boucle, quand toutes les notes sont ajoutées.`]; }
])();
return ordre({
titre: 'Remettre un script dans l\'ordre', competence: 'Reconstituer un script', code: true, sujet: `${sujet}\n\nLes blocs du script ont été mélangés.`, etapes, retenir,
indice: 'Quel bloc ne dépend d\'aucun autre ? Cherche ensuite ce que chaque bloc a besoin de connaître avant d\'être exécuté.'
});
}
],
3: [
() => {
const p = prenom(), a = rnd(2, 9), r = rnd(2, 4), k = rnd(4, 8), D = (i) => a + (i - 1) * r, S = (u, v) => { let s = 0; for (let i = u; i <= v; i++) s += D(i); return s; }, T1 = S(1, k), T2 = S(2, k + 1);
const [debut, u, periode, quoi] = pick([[`${p.nom} court $${a}$ km la première semaine, puis chaque semaine $${r}$ km de plus que la semaine précédente`, 'km', 'semaine', 'la distance courue'], [`${p.nom} met $${a}$ € dans une tirelire la première semaine, puis chaque semaine $${r}$ € de plus que la semaine précédente`, '€', 'semaine', 'la somme versée'], [`${p.nom} lit $${a}$ pages le premier jour, puis chaque jour $${r}$ pages de plus que la veille`, 'pages', 'jour', 'le nombre de pages lues']]);
const POS = ['juste avant la boucle', 'dans la boucle, au début', 'dans la boucle, à la fin', 'juste après la boucle'], N = (x) => `Le lutin dirait $${x}$.`, tous = 'Le lutin parlerait à chaque passage : il dirait plusieurs nombres, et pas seulement le total.';
const [i, bloc, dit, faux] = pick([
[0, 'mettre [t] à 0', 'Le total doit partir de $0$, une seule fois : ce bloc se place avant la boucle.', [, `Le total repartirait de $0$ à chaque passage. ${N(D(k))} C'est seulement la valeur de ${periode === 'jour' ? 'la dernière journée' : 'la dernière semaine'}.`, `Le total serait effacé à la fin de chaque passage. ${N(0)}`, `Le total serait effacé juste avant d'être annoncé. ${N(0)}`]],
[1, 'ajouter (d) à [t]', `Il faut ajouter à chaque passage, donc dans la boucle. Au premier passage, $d$ vaut $${a}$ : on l'ajoute **avant** de l'augmenter.`, [`Une seule valeur serait ajoutée, la première. ${N(a)}`, , `$d$ augmenterait avant d'être ajouté : on commencerait par $${a + r}$ au lieu de $${a}$. ${N(T2)}`, `Une seule valeur serait ajoutée, après toutes les augmentations. ${N(D(k + 1))}`]],
[2, `ajouter ${r} à [d]`, `La valeur de $d$ change à chaque passage, donc dans la boucle. Le premier passage doit compter $${a}$ : on augmente $d$ **après** l'avoir ajouté.`, [`$d$ augmenterait une seule fois, avant la boucle : tous les passages compteraient $${a + r}$. ${N(k * (a + r))}`, `$d$ augmenterait avant d'être ajouté : on commencerait par $${a + r}$ au lieu de $${a}$. ${N(T2)}`, , `$d$ garderait la même valeur pendant toute la boucle : tous les passages compteraient $${a}$. ${N(k * a)}`]],
[3, 'dire (t)', 'Le total est connu seulement quand tous les passages sont faits : ce bloc se place après la boucle.', [`Rien n'est encore ajouté au total. ${N(0)}`, tous, tous]]
]);
const script = (place) => { const l = [`mettre [d] à ${a}`]; if (place !== 0) l.push('mettre [t] à 0'); l.push(`répéter ${k} fois`); if (place !== 1) l.push('    ajouter (d) à [t]'); if (place !== 2) l.push(`    ajouter ${r} à [d]`); if (place !== 3) l.push('dire (t)'); return l; };
return qcm({
title: 'Où placer ce bloc ?', skill: 'Choisir la place d\'un bloc par rapport à une boucle',
statement: `${debut}. Le script doit dire **une seule fois** le total après $${k}$ ${periode}s. La variable « d » contient ${quoi} pendant ${periode === 'jour' ? 'la journée' : 'la semaine'}, « t » contient le total. Au départ, leurs valeurs sont inconnues.${scratch(script(i))}Il manque ce bloc :${scratch(bloc)}Où faut-il le placer ?`,
bon: POS[i], faux: POS.map((x, j) => [x, faux[j]]).filter((x, j) => j !== i),
hint1: 'Ce bloc doit-il être exécuté une seule fois, ou à chaque passage dans la boucle ?',
hint2: `Teste chaque place avec deux passages au lieu de $${k}$ : le lutin doit dire $${a} + ${a + r} = ${2 * a + r}$.`,
solution: `${dit}${scratch(script())}Le lutin dit $${Array.from({ length: k }, (_, j) => D(j + 1)).join(' + ')} = ${T1}$ : le total est de $${T1}$ ${u}.\n\nLe bloc se place ${POS[i]}.`
});
},
() => {
const p = prenom(), c = 10 * rnd(4, 8), tours = (x, y) => `remplacer ${x} degrés par ${y} degrés`, fois = (x, y) => `remplacer ${x} fois par ${y} fois`, DROIT = 'Le lutin tracerait encore une ligne droite.';
const [voulu, P, V, bon, faux, dit] = pick([
() => {
const [n, nom] = pick([[3, 'un triangle équilatéral'], [5, 'un pentagone régulier'], [6, 'un hexagone régulier'], [8, 'un octogone régulier']]), t = 360 / n, i = 180 - t;
return [`${nom} de côté $${c}$ pas`, boucle(n, ['a', c], ['g', i]), boucle(n, ['a', c], ['g', t]), tours(i, t), [
[fois(n, 2 * n), 'Répéter davantage ne change pas la rotation à chaque sommet. C\'est elle qui donne la forme du tracé.'], [tours(i, 90), 'Avec $90^\\circ$ à chaque sommet, le lutin suivrait les côtés d\'un carré.'], [`remplacer ${c} pas par ${c / 2} pas`, 'Changer cette longueur réduit le tracé, mais sa forme reste la même.']],
`$${i}^\\circ$ est l'angle entre deux côtés. Le lutin, lui, tourne à partir de sa direction. En $${n}$ passages, il doit faire un tour complet : $360 \\div ${n} = ${t}$.`];
},
() => {
const [n, nom] = pick([[3, 'un triangle équilatéral'], [4, 'un carré'], [6, 'un hexagone régulier']]), t = 360 / n;
return [`${nom} de côté $${c}$ pas`, [[n, [['a', c]]], ['g', t]], boucle(n, ['a', c], ['g', t]), 'placer le bloc « tourner » dans la boucle', melange([
['placer le bloc « tourner » avant la boucle', `La seule rotation se ferait avant le départ. ${DROIT}`], [tours(t, 360), `Ce bloc est exécuté après la boucle : son angle ne change pas ce qui est déjà tracé. ${DROIT}`], [fois(n, 1), 'Le lutin tracerait un seul côté.'], [fois(n, 2 * n), `Le trait serait deux fois plus long. ${DROIT}`]]),
`Le bloc « tourner » est après la boucle : il est exécuté une seule fois, quand les $${n}$ traits sont déjà faits, l'un au bout de l'autre. Il faut tourner **à chaque passage**.`];
},
() => {
const n = rnd(3, 4), h = 10 * rnd(2, 3), ENCORE = 'Le lutin tournerait encore deux fois du même côté';
return [`un escalier de $${n}$ marches`, boucle(n, ['a', c], ['g', 90], ['a', h], ['g', 90]), boucle(n, ['a', c], ['g', 90], ['a', h], ['d', 90]), 'remplacer le deuxième « à gauche » par « à droite »', melange([
['remplacer les deux « à gauche » par « à droite »', `${ENCORE} : il tracerait un rectangle, vers le bas.`], ['remplacer le premier « à gauche » par « à droite »', 'Le premier virage se ferait vers le bas : l\'escalier descendrait.'], [fois(n, 2 * n), `${ENCORE} : il repasserait sur le même rectangle.`], [`échanger ${c} pas et ${h} pas`, `${ENCORE} : il tracerait un rectangle, dans l'autre sens.`]]),
'Le lutin tourne toujours à gauche : il revient en arrière et trace un rectangle. Pour repartir vers la droite après chaque marche, il doit tourner une fois à gauche, une fois **à droite**.'];
}
])();
const lie = (s) => s.replace(/«[^»]*»/g, (x) => x.replace(/ /g, '\u00a0'));
return qcm({
title: 'Corriger un script d\'après son tracé', skill: 'Trouver l\'erreur d\'un script grâce au dessin obtenu',
statement: `${p.nom} voulait tracer ${voulu}. Le lutin part du gros point et regarde vers la droite.${scratch(blocs(P))}${vignettes([trace(V), trace(P)], ['tracé voulu', 'tracé obtenu'])}Une seule modification suffit. Laquelle ?`,
bon: lie(bon), faux: faux.map(([x, m]) => [lie(x), m]),
hint1: 'Compare les deux tracés : à partir de quel trait sont-ils différents ? Quel bloc est exécuté juste avant ce trait ?',
hint2: 'Essaie chaque modification avec un crayon : exécute les trois ou quatre premiers blocs du script modifié.',
solution: `${dit}\n\nIl faut ${lie(bon)}.${scratch(blocs(V))}`
});
},
() => {
const dent = pick([true, false]), nom = dent ? 'dent' : 'créneau', tous = pick([true, false]), large = pick([true, false]), k = rnd(2, 5, dent ? [] : [large ? 2 : 4]);
const [p, q] = cherche(() => [10 * rnd(1, 4), 10 * rnd(1, 4)], ([a, b]) => a !== b && (dent || (a !== k * b && b * (k - 2) !== k * a)));
const motif = (c) => (dent ? [['g', 60], ['a', c], ['d', 120], ['a', c], ['g', 60]] : [['g', 90], ['a', c], ['d', 90], ['a', c], ['d', 90], ['a', c], ['g', 90], ['a', c]]);
const [w, l] = dent ? [1, 2] : [2, 4], m = large ? w : l, autre = large ? l : w, S = tous ? k * (p + q) : p + k * q, x = S * m, appel = (c) => `${nom} (${c})`, cite = (c) => `« ${nom}\u00a0(${c}) »`;
const frise = trace(tous ? boucle(k, ...motif(p), ...motif(q)) : [...motif(p), ...boucle(k, ...motif(q))]), M = cadrer(frise, 270, 60);
const un = dent && !large ? 'Le lutin avance de $c$ pas deux fois : il monte, puis il redescend.' : dent ? 'Les deux traits et la base forment un triangle qui a un angle de $60^\\circ$ entre deux côtés égaux : il est équilatéral. La base mesure donc $c$.' : 'Le lutin avance de $c$ pas quatre fois : vers le haut, vers la droite, vers le bas, vers la droite.';
const f = [[S * autre, large ? 'C\'est la longueur du trait. On demande seulement le déplacement vers la droite, entre le départ et l\'arrivée.' : 'C\'est la largeur de la frise. Le lutin parcourt plus de chemin : il suit tous les traits.'],
...(tous ? [[(p + q) * m, `Tu as compté un seul passage dans la boucle. Elle est exécutée $${k}$ fois.`], [(k * p + q) * m, 'Les deux motifs sont dans la boucle : ils sont répétés tous les deux.']] : [[k * (p + q) * m, `${cite(p)} est avant la boucle : il n'est exécuté qu'une fois.`], [k * q * m, `Tu as oublié ${cite(p)}, exécuté avant la boucle.`]]),
...(!dent ? [[S, large ? 'Dans un créneau, le lutin avance deux fois vers la droite.' : 'Dans un créneau, le lutin avance quatre fois de $c$ pas.']] : [])];
return exo({
title: 'Une frise avec un bloc personnalisé', skill: 'Utiliser un bloc personnalisé avec un paramètre',
statement: `Le lutin regarde vers la droite. On définit un bloc.${scratch(`définir ${nom} (c)`, blocs(motif('(c)')))}Puis on exécute ce script.${scratch(tous ? [`répéter ${k} fois`, `    ${appel(p)}`, `    ${appel(q)}`] : [appel(p), `répéter ${k} fois`, `    ${appel(q)}`])}${large ? 'De combien de pas le lutin s\'est-il déplacé **vers la droite** entre le départ et l\'arrivée ?' : 'Combien de pas le lutin a-t-il parcourus **en tout** ?'}`,
answer: rep(x),
hint1: `Dessine le motif ${cite(p)} bloc après bloc, avec $c = ${p}$. ${large ? 'De combien le lutin se déplace-t-il vers la droite ?' : 'Combien de pas le lutin parcourt-il ?'}`,
hint2: `Pour un motif, ${large ? 'le déplacement vers la droite est' : 'le trajet mesure'} ${m === 1 ? '$c$' : `$${m}c$`}. Combien de fois chaque motif est-il exécuté ?`,
solution: `${un}${fig(`Frise tracée : ${tous ? `${k} fois une ${nom} de ${p} puis une ${nom} de ${q}` : `une ${nom} de ${p}, puis ${k} fois une ${nom} de ${q}`}.`.replace(/une créneau/g, 'un créneau'), ligne(frise.map(M), { c: C.bleu, w: 3 }) + depart(M(frise[0])))}${large ? 'Déplacement vers la droite' : 'Trajet'} pour un motif : ${m === 1 ? '$c$' : `$${m}c$`}, donc $${m * p}$ pas pour ${cite(p)} et $${m * q}$ pas pour ${cite(q)}.\n\n${tous ? `Les deux motifs sont répétés $${k}$ fois : $${k} \\times (${m * p} + ${m * q}) = ${x}$.` : `Le premier motif est exécuté une fois, l'autre $${k}$ fois : $${m * p} + ${k} \\times ${m * q} = ${x}$.`}\n\nLe lutin ${large ? 's\'est déplacé de' : 'a parcouru'} $${x}$ pas${large ? ' vers la droite' : ''}.`,
fautes: f.filter((e, i) => e[0] !== x && f.findIndex((g) => g[0] === e[0]) === i).map(([a, msg]) => ({ a: rep(a), m: msg }))
});
},
() => {
const oui = () => pick([true, false]), T = 'Que peut-on dire de ce script ?';
return cherche(() => (pick([true, false]) ? () => {
const a = rnd(2, 5), lim = rnd(4, 8), s = a * lim, b = rnd(3, 12), f = (x) => (a * x > s ? a * x - b : a * x), bas = rnd(2, lim - 1), haut = lim + rnd(1, 4), [v1, v2, v3] = [oui(), oui(), oui()], pareil = b % a === 0;
return multi({
titre: T, competence: 'Vérifier des affirmations sur un script',
sujet: `Voici un script.${scratch('demander [Choisis un entier positif] et attendre', `mettre [r] à (réponse * ${a})`, `si (r > ${s}) alors`, `    mettre [r] à (r - ${b})`, 'dire (r)')}`,
propositions: [
{ t: `Si on saisit $${bas}$, le lutin dit $${v1 ? a * bas : a * bas - b}$.`, v: v1, p: `$${bas} \\times ${a} = ${a * bas}$ et « ${a * bas} > ${s} » est faux : on n'enlève rien. Le lutin dit $${a * bas}$.` },
{ t: `Si on saisit $${haut}$, le lutin dit $${v2 ? f(haut) : a * haut}$.`, v: v2, p: `$${haut} \\times ${a} = ${a * haut}$ et « ${a * haut} > ${s} » est vrai : on enlève $${b}$. Le lutin dit $${f(haut)}$.` },
{ t: `Si on saisit $${lim}$, le bloc placé dans le « si » ${v3 ? 'n\'est pas' : 'est'} exécuté.`, v: v3, p: `$${lim} \\times ${a} = ${s}$ et « ${s} > ${s} » est faux : un nombre n'est pas plus grand que lui-même. Le bloc n'est pas exécuté.` },
{ t: 'Deux nombres différents peuvent donner le même résultat.', v: pareil, p: pareil ? `Par exemple, avec $${lim}$, le lutin dit $${s}$. Avec $${lim + b / a}$, il dit $${a * lim + b} - ${b} = ${s}$.` : `Sans soustraction, le lutin dit un multiple de $${a}$. Avec la soustraction, ce n'est jamais un multiple de $${a}$, car $${b}$ n'en est pas un. Et dans chaque cas, deux nombres différents donnent deux résultats différents.` }
],
indice: 'Exécute le script pour chaque nombre cité. La condition est-elle vraie ou fausse ?', indice2: `Écris « réponse », puis $r$, puis le résultat du test « r > ${s} ». Deux nombres placés de part et d'autre de la limite peuvent-ils donner le même résultat ?`
});
} : () => {
const [n, t] = pick([[6, 60], [8, 45], [5, 72], [10, 36], [9, 40], [12, 30], [3, 120], [5, 60], [3, 60], [6, 45], [7, 45], [4, 72], [8, 36]]), c = 10 * rnd(2, 6), N = 360 / t, clos = n === N, [v1, v2, v3] = [oui(), oui(), oui()], court = pick([(n - 1) * c, n * t]);
return multi({
titre: T, competence: 'Vérifier des affirmations sur un script',
sujet: `Le stylo est en position d'écriture.${scratch(blocs(boucle(n, ['a', c], ['g', t])))}`,
propositions: [
{ t: 'À la fin, le lutin est revenu à son point de départ.', v: clos, p: clos ? `En $${n}$ passages, il tourne de $${n} \\times ${t} = 360^\\circ$ : il fait un tour complet et le tracé se referme.` : `En $${n}$ passages, il tourne de $${n} \\times ${t} = ${n * t}^\\circ$ : il n'a pas fait un tour complet, le tracé reste ouvert.` },
{ t: `Le lutin parcourt $${v1 ? n * c : court === n * c ? n * c + c : court}$ pas en tout.`, v: v1, p: `Il avance de $${c}$ pas à chacun des $${n}$ passages : $${n} \\times ${c} = ${n * c}$ pas.` },
{ t: `Deux côtés qui se suivent forment un angle de $${v2 ? 180 - t : t}^\\circ$.`, v: v2, p: `Le lutin tourne de $${t}^\\circ$ à partir de sa direction. L'angle entre les deux côtés est ce qui reste jusqu'à l'angle plat : $180 - ${t} = ${180 - t}^\\circ$.` },
{ t: `Il faut $${v3 ? N : N + pick([-1, 1])}$ passages pour que le tracé se referme.`, v: v3, p: `Le lutin doit faire un tour complet, et il tourne de $${t}^\\circ$ à chaque passage : il faut $360 \\div ${t} = ${N}$ passages.` }
],
indice: 'Fais un dessin à main levée, avec les deux ou trois premiers passages. De combien le lutin tourne-t-il en tout ?', indice2: `Il tourne $${n}$ fois de $${t}^\\circ$. Compare le total avec $360^\\circ$.`
});
})(), (e) => e.answer && e.answer.length < 4);
}
],
4: [
() => {
const b = rnd(2, 6), a = rnd(2, 9, [b]), v = 2 * rnd(3, 8), R = (s) => `mettre [r] à (${s})`;
const [lignes, promesse, x, etats, fin, fautes] = pick([
() => [[R(`réponse + ${a}`), R(`r * ${b}`), R('r - ?'), R(`r / ${b}`)], 'le nombre saisi', a * b, [`x + ${a}`, `${b}(x + ${a}) = ${b}x + ${a * b}`], `Pour retrouver $x$ en divisant par $${b}$, il faut $${b}x$. On doit donc enlever $${a * b}$.`, [
[a, `Tu as enlevé seulement $${a}$. Le deuxième bloc multiplie aussi ce nombre par $${b}$.`], [a + b, `Développe $${b}(x + ${a})$ : quel nombre s'ajoute à $${b}x$ ?`], [b, `$${b}$ est le nombre qui multiplie. Écris ce que contient $r$ juste avant le bloc à compléter.`]]],
() => [[R(`réponse + ${a}`), R(`r * ${b}`), R('r - ?')], ['le double du nombre saisi', 'le triple du nombre saisi', 'le quadruple du nombre saisi', 'le nombre saisi multiplié par cinq', 'le nombre saisi multiplié par six'][b - 2], a * b, [`x + ${a}`, `${b}(x + ${a}) = ${b}x + ${a * b}`], `Il doit rester $${b}x$ : il faut enlever $${a * b}$.`, [
[a, `Tu as enlevé seulement $${a}$. Le deuxième bloc multiplie aussi ce nombre par $${b}$.`], [a + b, `Développe $${b}(x + ${a})$ : quel nombre s'ajoute à $${b}x$ ?`], [b, `$${b}$ est le nombre qui multiplie. Écris ce que contient $r$ juste avant le bloc à compléter.`]]],
() => [[R(`réponse * ${b}`), R('r + ?'), R(`r / ${b}`), R('r - réponse')], `$${a}$`, a * b, [`${b}x`, `${b}x + n`, `(${b}x + n) \\div ${b} = x + n \\div ${b}`, `x + n \\div ${b} - x = n \\div ${b}`], `Le lutin dit toujours $n \\div ${b}$. Il faut $n \\div ${b} = ${a}$, donc $n = ${a} \\times ${b} = ${a * b}$.`, [
[a, `Ce nombre est ensuite divisé par $${b}$. Que faut-il ajouter pour obtenir $${a}$ après la division ?`], [a + b, `Le nombre ajouté est ensuite **divisé** par $${b}$. L'opération contraire n'est pas une addition.`]]],
() => [[R(`réponse + ${v / 2}`), R('r * r'), R('r - réponse * réponse'), R('r - ?'), R('r / réponse')], `$${v}$`, v * v / 4, [`x + ${v / 2}`, `(x + ${v / 2})^2 = x^2 + ${v}x + ${v * v / 4}`, `${v}x + ${v * v / 4}`], `En divisant par $x$, on veut toujours obtenir $${v}$ : il faut $${v}x$ juste avant. On doit donc enlever $${v * v / 4}$.`, [
[v, `Regarde le développement de $(x + ${v / 2})^2$ : $${v}$ multiplie $x$. Quel nombre reste seul ?`], [v / 2, `Développe $(x + ${v / 2})(x + ${v / 2})$ : le nombre seul est un produit.`]]]
])();
const carre = lignes.length === 5, noms = etats.map((e) => `$${e}$`);
return exo({
title: 'Défi : le tour de magie', skill: 'Choisir une valeur pour que le résultat soit toujours prévisible',
statement: `Le lutin annonce : « Je dirai toujours ${promesse}${/\$/.test(promesse) ? `, quel que soit le nombre ${carre ? 'non nul ' : ''}saisi` : ''}. »${scratch('demander [Pense à un nombre] et attendre', lignes, 'dire (r)')}Quel nombre faut-il écrire à la place de « ? » pour que ce soit toujours vrai ?`,
answer: rep(x),
hint1: 'Un essai ne suffit pas : le tour doit marcher pour tous les nombres. Note $x$ le nombre saisi et suis les blocs.',
hint2: `Après les deux premiers blocs, $r$ contient ${noms[1]}${/n$/.test(etats[1]) ? ', où $n$ est le nombre cherché' : ''}. Que doit contenir $r$ à la fin ?`,
solution: `On note $x$ le nombre saisi${/n$/.test(etats[1]) ? ' et $n$ le nombre cherché' : ''}. $r$ contient successivement :\n\n${noms.map((e, i) => `- ${e}${i < noms.length - 1 ? ' ;' : '.'}`).join('\n')}\n\n${fin}\n\nIl faut écrire $${x}$.`,
fautes: fautes.filter((f, i) => f[0] !== x && fautes.findIndex((g) => g[0] === f[0]) === i).map(([n, m]) => ({ a: rep(n), m }))
});
},
() => {
const k = pick([8, 10, 12, 16, 20]), a = pick([5, 10, 20]), r = pick([5, 10]), der = a + (k - 1) * r, S = k * (a + der) / 2, P = []; let x = 0, y = 0;
for (let i = 0; i < k; i++) { P.push([x, y]); const d = [[1, 0], [0, 1], [-1, 0], [0, -1]][i % 4]; x += d[0] * (a + i * r); y += d[1] * (a + i * r); } P.push([x, y]);
const M = cadrer(P, 170, 170);
return exo({
title: 'Défi : la longueur d\'une spirale', skill: 'Calculer une somme produite par une boucle',
statement: `Ce script trace une spirale. Au départ, le lutin est au gros point et regarde vers la droite.${scratch(`mettre [c] à ${a}`, `répéter ${k} fois`, '    avancer de (c) pas', '    tourner à gauche de 90 degrés', `    ajouter ${r} à [c]`)}${fig(`Spirale à angles droits, formée de ${k} segments de plus en plus longs.`, ligne(P.map(M), { c: C.bleu, w: 2.6 }) + depart(M(P[0])))}Quelle est la longueur totale de la spirale, en pas ?`,
answer: rep(S),
hint1: 'Écris la longueur des premiers segments, puis celle du dernier. Attention : $c$ augmente **après** chaque segment.',
hint2: `Les longueurs vont de $${a}$ à $${der}$. Regroupe la plus courte et la plus longue, puis les deux suivantes : que remarques-tu ?`,
solution: `Le premier segment mesure $${a}$ pas. La variable augmente de $${r}$ après chaque segment, donc $${k - 1}$ fois avant le dernier : il mesure $${a} + ${k - 1} \\times ${r} = ${der}$ pas.\n\nLa longueur totale est $${a} + ${a + r} + ${a + 2 * r} + \\ldots + ${der}$. On regroupe le premier et le dernier, le deuxième et l'avant-dernier, et ainsi de suite : $${a} + ${der} = ${a + der}$, $${a + r} + ${der - r} = ${a + der}$… Les $${k}$ segments forment $${k / 2}$ paires, et chacune mesure $${a + der}$ pas.\n\n$${k / 2} \\times ${a + der} = ${S}$. La spirale mesure $${S}$ pas.`,
fautes: [
{ a: rep(S + k * r), m: `Tu as commencé à $${a + r}$. Au premier passage, le lutin avance avant l'augmentation : le premier segment mesure $${a}$ pas.` },
{ a: rep(S + der + r), m: `Tu as compté un segment de trop. Après le dernier passage, $c$ vaut $${der + r}$, mais le lutin n'avance plus.` },
{ a: rep(S - der), m: 'Il manque le dernier segment. Compte les passages : la boucle en trace un à chaque fois.' },
{ a: rep(der), m: 'C\'est la longueur du dernier segment. On demande la longueur de toute la spirale.' },
{ a: rep(k * a), m: 'Tu as gardé la même longueur à chaque passage. La variable $c$ augmente dans la boucle.' },
{ a: rep(k * der), m: `Seul le dernier segment mesure $${der}$ pas. Les autres sont plus courts.` },
{ a: rep(k * (a + der)), m: `Tu as compté $${k}$ paires. Combien de paires forme-t-on avec $${k}$ segments ?` }
].filter((f, i, l) => f.a !== rep(S) && l.findIndex((g) => g.a === f.a) === i)
});
},
() => {
const [A, u, v, t] = cherche(() => [-10 * rnd(12, 22), 5 * rnd(3, 9), pick([-1, 1]) * 5 * rnd(1, 7), rnd(4, 10)], ([a, b, c, d]) => { const m = a + b * d, e = m - c * d; return c < b && m !== 0 && Math.abs(m) <= 220 && e <= 220 && e - a >= 100 && (e - a) % b && e % 10 === 0 && Math.abs(m) !== d && m !== (a + e) / 2; });
const B = A + (u - v) * t, X = A + u * t, face = v < 0, temps = pick([true, false]), px = (n) => (n + 240) * 0.62, lutin = (n, c, nom, s) => cercle(px(n), 0, 6, { fond: c, f: 1, c, w: 1 }) + fleche([px(n), -22], [px(n) + s * 40, -22], { c, w: 3 }) + T(px(n), -34, nom, { c, g: 700 }) + T(px(n), 26, n < 0 ? `−${-n}` : n);
const SOURIS = 'Pendant que le chat avance, la souris se déplace aussi. Tiens compte des deux scripts.', sc = (x, d) => scratch('quand drapeau cliqué', `aller à x : (${x}) y : (0)`, 'répéter indéfiniment', '    attendre (1) seconde', `    ajouter (${d}) à x`), w = `${v < 0 ? '-' : '+'} ${Math.abs(v)}`;
return exo({
title: 'Défi : deux lutins à la rencontre', skill: 'Mettre en équation deux scripts exécutés en parallèle',
statement: `Voici le script du chat.${sc(A, u)}Voici le script de la souris.${sc(B, v)}${fig(`Axe des abscisses de la scène. Le chat part de ${A} et va vers la droite. La souris part de ${B} et va vers la ${face ? 'gauche' : 'droite'}.`, fleche([px(-240), 0], [px(240) + 14, 0], { w: 1.8 }) + lutin(A, C.bleu, 'chat', 1) + lutin(B, C.rouge, 'souris', face ? -1 : 1))}On clique sur le drapeau vert. ${temps ? 'Au bout de combien de secondes le chat et la souris sont-ils au même endroit ?' : 'À quelle abscisse le chat rejoint-il la souris ?'}`,
answer: rep(temps ? t : X),
hint1: 'Ici, x est l\'abscisse du lutin. Où est chaque lutin après une seconde ? après deux secondes ? Écris ensuite son abscisse après $t$ secondes.',
hint2: `Après $t$ secondes, le chat est à l'abscisse $${A} + ${u}t$. Écris de même celle de la souris, puis une équation.`,
solution: `Après $t$ secondes, le chat est à l'abscisse $${A} + ${u}t$ et la souris à l'abscisse $${B} ${w}t$.\n\nIls sont au même endroit quand $${A} + ${u}t = ${B} ${w}t$, c'est-à-dire $${u - v}t = ${B - A}$, donc $t = ${t}$.\n\nL'abscisse est alors $${A} + ${u} \\times ${t} = ${X}$.\n\n*Vérification* pour la souris : $${B} ${w} \\times ${t} = ${X}$.\n\n${temps ? `Ils sont au même endroit au bout de $${t}$ secondes.` : `Le chat rejoint la souris à l'abscisse $${X}$.`}`,
fautes: (temps ? [
[X, 'C\'est l\'abscisse de la rencontre. On demande le nombre de secondes.'], [(B - A) / u, SOURIS], [(B - A) / Math.abs(u + v), face ? 'Ils vont l\'un vers l\'autre : à chaque seconde, l\'écart diminue des deux déplacements.' : 'Ils vont dans le même sens : à chaque seconde, l\'écart diminue seulement de la différence des deux déplacements.'], [Math.floor((B - A) / u), SOURIS]
] : [
[t, 'C\'est le nombre de secondes. Calcule ensuite l\'abscisse des lutins à ce moment-là.'], [u * t, 'C\'est la distance parcourue par le chat. Tiens compte de l\'abscisse de son point de départ.'], [(A + B) / 2, 'Tu as pris le milieu. Les deux lutins ne se déplacent pas à la même vitesse.'], [B, 'La souris ne reste pas à sa place : elle se déplace en même temps que le chat.'], [-X, 'Vérifie le signe : l\'abscisse est négative à gauche du centre de la scène, positive à droite.']
]).filter((f, i, l) => Number.isInteger(+(100 * f[0]).toFixed(6)) && f[0] !== (temps ? t : X) && l.findIndex((g) => g[0] === f[0]) === i).map(([n, m]) => ({ a: rep(n), m }))
});
},
() => {
const trois = rnd(1, 5) < 3, m = trois ? 3 : 1, [x, k] = cherche(() => [rnd(1, 25), rnd(3, 20)], ([u, d]) => { const n = m * u + d, c = n % 26, E = [u, d - c, (m * c + d) % 26, ...(trois ? [3 * u, c + d] : [])]; return n >= 26 && c && c !== u && c !== d && new Set(E).size === E.length; }), c = (m * x + k) % 26, q = (m * x + k - c) / 26, L = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', e = trois ? `3x + ${k}` : `x + ${k}`;
const essais = Array.from({ length: Math.floor((25 * m + k) / 26) + 1 }, (_, i) => c + 26 * i).filter((n) => n >= k);
return exo({
title: 'Défi : décoder un message', skill: 'Remonter un calcul de reste',
statement: `Pour coder une lettre, on prend son numéro : $0$ pour A, $1$ pour B, et ainsi de suite jusqu'à $25$ pour Z. Ce script transforme le numéro.${scratch('demander [Numéro de la lettre ?] et attendre', `mettre [c] à ((${trois ? 'réponse * 3' : 'réponse'} + ${k}) modulo 26)`, 'dire (c)')}« modulo $26$ » donne le reste de la division euclidienne par $26$.\n\nLe lutin dit $${c}$. Quel numéro avait-on saisi ?`,
answer: rep(x),
hint1: `Le lutin dit un reste. Quels nombres ont pour reste $${c}$ dans la division par $26$ ?`,
hint2: `$${e}$ ${trois ? `est l'un des nombres $${c}$, $${c + 26}$, $${c + 52}$, etc` : `vaut $${c}$ ou $${c + 26}$`}. Le numéro saisi est un entier compris entre $0$ et $25$.`,
solution: `On note $x$ le numéro saisi. Le reste de $${e}$ dans la division par $26$ est $${c}$, donc $${e}$ est l'un des nombres $${c}$, $${c + 26}$, $${c + 52}$, etc.\n\n${trois ? `$3x$ vaut alors ${G.atelier.liste(essais.map((n) => `$${n - k}$`), 'ou')}${essais.length > 1 ? `. Seul $${3 * x}$ est un multiple de $3$ qui donne un numéro entre $0$ et $25$` : ''} : $x = ${3 * x} \\div 3 = ${x}$.` : `$x = ${c} - ${k}$ serait négatif. On prend donc $x = ${c + 26} - ${k} = ${x}$.`}\n\n*Vérification* : $${m > 1 ? `3 \\times ${x}` : x} + ${k} = ${m * x + k}$ et $${m * x + k} = 26 \\times ${q} + ${c}$.\n\nLe numéro saisi était $${x}$ : c'est la lettre ${L[x]}.`,
fautes: [
[c - k, trois ? null : 'Un numéro n\'est jamais négatif. Avant de prendre le reste, le nombre dépassait $26$.'], [k - c, 'Tu as soustrait à l\'envers. Le nombre calculé avant le reste est égal au reste, augmenté d\'un multiple de $26$.'], [(m * c + k) % 26, 'Tu as codé le nombre une deuxième fois. Il faut faire le chemin inverse.'], [c + k, 'Pour remonter le calcul, il faut soustraire, pas ajouter.'], ...(trois ? [[m * x, 'Il reste à diviser par $3$ : le script multiplie d\'abord le numéro par $3$.']] : [])
].filter((f, i, l) => f[1] && f[0] !== x && l.findIndex((g) => g[0] === f[0]) === i).map(([a, msg]) => ({ a: rep(a), m: msg }))
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["Algo"] = "4f615e";
