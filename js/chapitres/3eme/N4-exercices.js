// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/N1.js, js/familles/N2.js, js/familles/N2bis.js, js/familles/N3.js, js/familles/N4.js, js/familles/N5.js, js/familles/G0.js, js/familles/G1.js, js/familles/G2.js, js/familles/G2bis.js, js/familles/G3.js, js/familles/G4.js, js/familles/G5.js, js/familles/G6.js, js/familles/G7.js, js/familles/Org1.js, js/familles/Org2.js, js/familles/Org3.js, js/familles/Org4.js, js/familles/Algo.js, js/familles/3T1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generateN4(tier = 1, mastery = 0) {
return this._h3a_run('N4', tier, mastery, {
1: [[2, 'L'], 'check1', 'model1', 'sq1'],
2: ['L', 'lin2', 'pn2', 'model2'],
3: ['L', 'frac3', 'pn3', 'model3'],
4: ['L', 'sq4', 'dev4', 'geo4']
});
},
_h3a_m(k, xs, lead = true) {
if (k === 1) return lead ? xs.replace(/^\((.*)\)$/, '$1') : xs;
if (k === -1) return lead ? `-${xs}` : `(-${xs})`;
return `${this.formatDecimal(k)} \\times ${xs}`;
},
_h3a_N4_check1(t) {
const title = "Tester si un nombre est solution d'une équation", p = (x) => this._h3a_p(x), forme = this.randChoice(['oui', 'oui', 'lequel', 'efface', 'efface']);
const H2 = "Rappel : un nombre est solution d'une équation si, en remplaçant l'inconnue par ce nombre, l'égalité est vraie (les deux membres ont la même valeur).";
if (forme === 'efface') {
const devant = Math.random() < 0.5, x0 = this.randChoice(devant ? [2, 3, 4, 5, 6, 7, 8] : [-6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8]);
let m, k;
do { m = devant ? this.randInt(-12, 12, [0]) : this.randInt(2, 9); k = devant ? this.randInt(2, 9) : this.randInt(-15, 15, [0]); } while (k === x0 || k === Math.abs(m) || (devant && k * x0 + m === k));
const c = devant ? k * x0 + m : m * x0 + k, s = m > 0 ? '+' : '-', u = Math.abs(m);
const essai = devant ? `Multiplie ton nombre par $${p(x0)}$, puis ${m > 0 ? 'ajoute' : 'soustrais'} $${u}$. Obtiens-tu $${c}$ ?` : `Ajoute ton nombre à $${m * x0}$, la valeur de $${m}x$. Obtiens-tu $${c}$ ?`;
const faux = [[x0, 'C\'est la solution donnée. On demande le nombre effacé.']].concat(devant ? [[c - m, `C'est la valeur de $k \\times ${p(x0)}$. Il reste à trouver $k$.`], [(c + m) / x0, essai], [c - m - x0, essai]]
: [[m * x0, `C'est la valeur de $${m}x$. Il reste à trouver ce qu'on lui ajoute pour obtenir $${c}$.`], [c - m, `Le nombre $${m}$ multiplie $x$ : commence par calculer $${m} \\times ${p(x0)}$.`], [c + m * x0, essai]]);
return {
title,
statement: `Dans l'équation $${devant ? `kx ${s} ${u}` : `${m}x + k`} = ${c}$, la lettre $k$ remplace un nombre effacé. On sait que $${x0}$ est solution de cette équation.\n**Quel est le nombre $k$ ?**`,
answer: `${k}`,
hint1: 'Que veut dire « ce nombre est solution de l\'équation » ? Remplace $x$ par ce nombre.',
hint2: devant ? `L'égalité devient $k \\times ${p(x0)} ${s} ${u} = ${c}$. Défais d'abord la dernière opération.` : `L'égalité devient $${m} \\times ${p(x0)} + k = ${c}$. Calcule d'abord le produit.`,
solution: `$${x0}$ est solution : l'égalité est vraie quand on remplace $x$ par $${x0}$.\n` + (devant ? `$$\\begin{aligned} k \\times ${p(x0)} ${s} ${u} &= ${c} \\\\ k \\times ${p(x0)} &= ${c} ${m > 0 ? '-' : '+'} ${u} = ${c - m} \\\\ k &= \\dfrac{${c - m}}{${x0}} = ${k} \\end{aligned}$$`
: `$$\\begin{aligned} ${m} \\times ${p(x0)} + k &= ${c} \\\\ ${m * x0} + k &= ${c} \\\\ k &= ${c} - ${p(m * x0)} = ${k} \\end{aligned}$$`) + `\n**Conclusion** : le nombre effacé est $${k}$.`,
fautes: faux.filter(([a], i) => Number.isInteger(a) && a !== k && faux.findIndex((f) => f[0] === a) === i).map(([a, m]) => ({ a: String(a), m })),
_v: { k: '3N4.checkb', forme }
};
}
let a, b, c, d, x0;
do { a = this.randInt(2, 7); c = this.randInt(1, 6, [a]); x0 = this.randInt(-6, 9, [0]); b = this.randInt(-10, 10, [0]); d = (a - c) * x0 + b; } while (d === 0);
const eq = `${this.formatPoly([a, b])} = ${this.formatPoly([c, d])}`, G1 = (x) => a * x + b, D1 = (x) => c * x + d;
const membres = (x) => `$${a} \\times ${p(x)} ${b > 0 ? '+' : '-'} ${Math.abs(b)} = ${G1(x)}$ et $${this._h3a_m(c, p(x))} ${d > 0 ? '+' : '-'} ${Math.abs(d)} = ${D1(x)}$`;
if (forme === 'lequel') {
const rang = this.randInt(0, 3), L = [x0];
while (L.length <= rang) L.unshift(L[0] - this.randInt(1, 2));
while (L.length < 4) L.push(L[L.length - 1] + this.randInt(1, 2));
if (Math.random() < 0.5) { if (rang && x0 > 0) L[0] = Math.min(L[0], -x0); if (rang < 3 && x0 < 0) L[3] = Math.max(L[3], -x0); }
return {
title,
statement: `Parmi les nombres ${L.map((x) => `$${x}$`).join(' ; ')}, un seul est solution de l'équation $${eq}$.\n**Lequel ?**`,
answer: `${x0}`,
hint1: 'Choisis un des nombres proposés et remplace $x$ par ce nombre dans chacun des deux membres. Puis recommence avec un autre.',
hint2: H2,
solution: `On teste chaque nombre : membre de gauche, puis membre de droite.\n${L.map((x) => `• Pour $x = ${x}$ : ${membres(x)}.`).join('\n')}\n**Conclusion** : les deux membres sont égaux pour $x = ${x0}$ seulement. La solution est $${x0}$.`,
fautes: L.filter((x) => x !== x0).map((x) => ({ a: String(x), m: `Pour $x = ${x}$, le membre de gauche vaut $${G1(x)}$ et celui de droite $${D1(x)}$. Que doit-on obtenir avec une solution ?` })),
_v: { k: '3N4.checkb', forme }
};
}
const test = Math.random() < 0.5 ? x0 : x0 + this.randChoice([1, -1, 2]);
const L = G1(test), R = D1(test);
return {
title,
statement: `Le nombre $${test}$ est-il solution de l'équation $${eq}$ ?\nRépondre par oui ou non.`,
answer: L === R ? 'oui' : 'non',
placeholder: 'oui ou non',
hint1: `Remplace $x$ par $${test}$ dans chacun des deux membres, séparément, puis compare les deux résultats.`,
hint2: H2,
solution: `**Membre de gauche** : $${a} \\times ${p(test)} ${b > 0 ? '+' : '-'} ${Math.abs(b)} = ${L}$.\n**Membre de droite** : $${c === 1 ? '' : `${c} \\times `}${p(test)} ${d >= 0 ? '+' : '-'} ${Math.abs(d)} = ${R}$.\n**Conclusion** : ${L === R ? `les deux membres sont égaux : **oui**, $${test}$ est solution.` : `$${L} \\neq ${R}$ : **non**, $${test}$ n'est pas solution.`}`,
_v: { k: '3N4.check', a, b, c, d, x: test }
};
},
_h3a_N4_model1(t) {
const a = this.randInt(2, 9), b = this.randInt(1, 20), x0 = this.randInt(2, 15);
const s = this.randChoice([1, -1]);
const c = a * x0 + s * b;
return {
title: 'Mettre en équation : nombre mystère',
statement: `Je pense à un nombre. Je le multiplie par ${a}, puis ${s > 0 ? `j'ajoute ${b}` : `je soustrais ${b}`} au résultat. J'obtiens ${c}.\n**Quel est mon nombre ?**`,
answer: `${x0}`,
hint1: `Appelle $x$ le nombre cherché et traduis les phrases par une équation, puis résous-la.`,
hint2: "Rappel : pour résoudre $ax + b = c$, on soustrait $b$ aux deux membres puis on divise les deux membres par $a$ (non nul).",
solution: `**Mise en équation** : $${this.formatPoly([a, s * b])} = ${c}$.\n**Résolution** : $${a}x = ${c} ${s > 0 ? '-' : '+'} ${b} = ${a * x0}$, donc $x = \\dfrac{${a * x0}}{${a}} = ${x0}$.\n**Vérification** : $${a} \\times ${x0} ${s > 0 ? '+' : '-'} ${b} = ${c}$.\n**Conclusion** : le nombre est ${x0}.`,
_v: { k: '3N4.lin', a, b: s * b, c: 0, d: c }
};
},
_h3a_N4_sq1(t) {
const title = 'Nombre de solutions de $x^2 = a$', forme = this.randChoice(['combien', 'combien', 'combien', 'autre', 'laquelle']);
const H2 = "Rappel : si $a > 0$, $x^2 = a$ a deux solutions $\\sqrt{a}$ et $-\\sqrt{a}$ ; si $a = 0$, une seule ($x = 0$) ; si $a < 0$, aucune, car un carré est toujours positif ou nul.";
const CARRES = [4, 9, 16, 25, 36, 49, 64, 81, 100, 7, 13, 121, 3, 20], fd = (x) => this.formatDecimal(x);
if (forme === 'autre') {
const r = this.randChoice([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 0.5, 1.5, 2.5, 0.3]) * this.randChoice([1, -1]), k = Math.round(r * r * 100) / 100;
return {
title,
statement: `Le nombre $${fd(r)}$ est une solution de l'équation $x^2 = ${fd(k)}$.\n**Quelle est l'autre solution ?**`,
answer: `${-r}`.replace('.', ','),
hint1: `Cherche un autre nombre qui a le même carré que $${fd(r)}$.`,
hint2: 'Le produit de deux nombres de même signe est positif : pense aux nombres des deux signes.',
solution: `Deux nombres opposés ont le même carré : $${this._h3a_p(r)}^2 = ${fd(k)}$ et $${this._h3a_p(-r)}^2 = ${fd(k)}$.\n**Conclusion** : l'autre solution est $${fd(-r)}$.`,
fautes: [{ a: fd(r).replace('{,}', ','), m: 'C\'est la solution déjà donnée. On en cherche une autre, qui a le même carré.' }, { a: fd(k).replace('{,}', ','), m: 'C\'est le carré des solutions. On cherche un nombre dont le carré vaut cela.' }],
_v: { k: '3N4.sqb', forme }
};
}
if (forme === 'laquelle') {
const n = this.randChoice([0, 0, 1, 2, 2]), m = this.randInt(2, 9), e = this.randInt(2, 9), c = () => this.randChoice(CARRES);
const [c1, c2] = this.shuffle(CARRES), q = this.randInt(2, 6), u = this.randInt(2, 9);
const E = {
0: this.shuffle([[`x^2 = -${c()}`, 'Un carré n\'est jamais négatif, donc cette équation n\'a pas de solution.'], [`x^2 + ${m + e} = ${m}`, `En isolant $x^2$, on obtient $x^2 = -${e}$. Un carré n'est jamais négatif, donc il n'y a pas de solution.`]]),
1: this.shuffle([[this.randChoice(['x^2 = 0', `x^2 + ${m} = ${m}`, `x^2 - ${m} = -${m}`]), 'Cette équation revient à $x^2 = 0$. Seul $0$ a pour carré $0$, donc elle a une seule solution.'], [`${q}x = -${q * u}`, `Ici, $x$ n'est pas au carré. On divise par $${q}$, et on trouve une seule solution.`]]),
2: [[`x^2 = ${c1}`, `Comme $${c1}$ est positif, deux nombres opposés l'ont pour carré. Cette équation a deux solutions.`], [`x^2 - ${m} = ${c2}`, `En isolant $x^2$, on obtient $x^2 = ${c2 + m}$, un nombre positif. Cette équation a deux solutions.`]]
};
const [bon, donnee] = E[n], autres = this.shuffle([0, 1, 2].filter((i) => i !== n).map((i) => E[i])), faux = [autres[0][0], autres[1][0], this.randChoice([autres[0][1], autres[1][1]])];
return this._h3a_mcq({
title,
statement: `**Laquelle de ces équations a le même nombre de solutions que l'équation $${donnee[0]}$ ?**`,
hint1: 'Combien de solutions l\'équation de l\'énoncé a-t-elle ? Compte ensuite celles des équations proposées : isole $x^2$ s\'il le faut, puis regarde le nombre obtenu en face.',
hint2: H2,
solution: `**L'équation de l'énoncé.** ${donnee[1]}\n**Les équations proposées.**\n${[bon, ...faux].map(([x, y]) => `• $${x}$ : ${y[0].toLowerCase()}${y.slice(1)}`).join('\n')}\n**Conclusion** : c'est l'équation $${bon[0]}$.`,
fautes: faux.map(([x, y]) => ({ a: `$${x}$`, m: y })),
_v: { k: '3N4.sqb', forme, n }
}, `$${bon[0]}$`, faux.map(([x]) => `$${x}$`));
}
const kind = this.randChoice(['pos', 'zero', 'neg']);
const k = kind === 'pos' ? this.randChoice(CARRES) : kind === 'zero' ? 0 : -this.randInt(1, 30);
const n = kind === 'pos' ? 2 : kind === 'zero' ? 1 : 0;
const r = Math.sqrt(Math.abs(k)), m = Math.random() < (kind === 'zero' ? 0.1 : 0.5) ? 0 : this.randInt(-12, 12, [0, -k]);
return {
title,
statement: `Combien de solutions l'équation $${m ? `x^2 ${m > 0 ? '+' : '-'} ${Math.abs(m)} = ${k + m}` : Math.random() < 0.7 ? `x^2 = ${k}` : `${k} = x^2`}$ admet-elle ?`,
answer: `${n}`,
hint1: `${m ? 'Isole d\'abord $x^2$, puis regarde' : 'Regarde'} le signe du nombre auquel $x^2$ doit être égal : un carré peut-il être négatif ?`,
hint2: H2,
solution: (m ? `On isole $x^2$ : $x^2 = ${k + m} ${m > 0 ? '-' : '+'} ${Math.abs(m)} = ${k}$.\n` : '') + (kind === 'pos' ? `$${k} > 0$, donc l'équation a deux solutions : $${Number.isInteger(r) ? r : `\\sqrt{${k}}`}$ et $${Number.isInteger(r) ? -r : `-\\sqrt{${k}}`}$.\n**Conclusion** : 2 solutions.`
: kind === 'zero' ? `$x^2 = 0$ seulement pour $x = 0$.\n**Conclusion** : 1 solution.`
: `Un carré est toujours positif ou nul, il ne peut pas être égal à $${k}$.\n**Conclusion** : 0 solution.`),
_v: { k: '3N4.sq1', k2: k }
};
},
_h3a_N4_lin2(t) {
let a, c;
do { a = this.randInt(-9, 9, [0]); c = this.randInt(-9, 9, [0]); } while (a === c);
const x0 = this.randInt(-9, 9), b = this.randInt(-15, 15, [0]);
const d = (a - c) * x0 + b;
return {
title: 'Équation $ax + b = cx + d$ avec des relatifs',
statement: `Résoudre l'équation : $$${this.formatPoly([a, b])} = ${this.formatPoly([c, d])}$$`,
answer: `${x0}`,
hint1: `Regroupe les termes en $x$ dans un membre (en soustrayant $${this.formatCoef(c)}x$ aux deux membres) et les nombres dans l'autre.`,
hint2: "Rappel : on obtient une équation équivalente en ajoutant ou soustrayant un même terme aux deux membres, ou en divisant les deux membres par un même nombre non nul.",
solution: `**Étape 1** : $${this.formatPoly([a, 0])} - ${c < 0 ? `(${this.formatPoly([c, 0])})` : this.formatPoly([c, 0])} = ${d} - ${this._h3a_p(b)}$, soit $${this.formatPoly([a - c, 0])} = ${d - b}$.${a - c === 1 ? '' : `\n**Étape 2** : $x = \\dfrac{${d - b}}{${a - c}} = ${x0}$.`}\n**Conclusion** : la solution est $${x0}$.`,
_v: { k: '3N4.lin', a, b, c, d }
};
},
_h3a_N4_pn2(t) {
const p = this.randInt(-9, 9, [0]), q = this.randInt(-9, 9, [0, p]);
const lo = Math.min(p, q), hi = Math.max(p, q);
return {
title: 'Équation produit nul (niveau 1)',
statement: `Résoudre l'équation $$(${this.formatPoly([1, -p])})(${this.formatPoly([1, -q])}) = 0$$ **Donner les deux solutions sous la forme $(x_1 ; x_2)$ avec $x_1 < x_2$.**`,
answer: `(${lo};${hi})`,
placeholder: 'Ex : (-3;5)',
hint1: 'Un produit n\'est nul que si l\'un de ses facteurs est nul : écris deux petites équations, une pour chaque parenthèse.',
hint2: "Rappel : $A \\times B = 0 \\iff A = 0$ ou $B = 0$.",
solution: `$${this.formatPoly([1, -p])} = 0$ ou $${this.formatPoly([1, -q])} = 0$, soit $x = ${p}$ ou $x = ${q}$.\n**Conclusion** : les solutions sont $${lo}$ et $${hi}$.`,
_v: { k: '3N4.pn', r: [[p, 1], [q, 1]], ask: 'both' }
};
},
_h3a_N4_model2(t) {
if (Math.random() < 0.5) {
const w = this.randInt(3, 25), a = this.randInt(2, 12);
const P = 2 * (w + w + a);
return {
title: 'Mettre en équation : périmètre d\'un rectangle',
statement: `La longueur d'un rectangle dépasse sa largeur de ${a} cm. Son périmètre est de ${P} cm.\n**Quelle est la largeur du rectangle (en cm) ?**`,
answer: `${w}`,
hint1: 'Appelle $x$ la largeur, exprime la longueur en fonction de $x$, puis écris le périmètre en fonction de $x$.',
hint2: "Rappel : périmètre d'un rectangle $= 2 \\times (\\text{longueur} + \\text{largeur})$.",
solution: `Largeur $x$, longueur $x + ${a}$.\n$$2(x + x + ${a}) = ${P} \\iff 4x + ${2 * a} = ${P} \\iff 4x = ${P - 2 * a} \\iff x = ${w}$$\n**Vérification** : $2 \\times (${w} + ${w + a}) = ${P}$.\n**Conclusion** : la largeur mesure ${w} cm.`,
_v: { k: '3N4.lin', a: 4, b: 2 * a, c: 0, d: P }
};
}
const y = this.randInt(5, 15), a = this.randInt(22, 38);
const S = 2 * y + a;
return {
title: 'Mettre en équation : âges',
statement: `Un père a ${a} ans de plus que sa fille. La somme de leurs âges est ${S} ans.\n**Quel est l'âge de la fille ?**`,
answer: `${y}`,
hint1: "Appelle $x$ l'âge de la fille, exprime celui du père en fonction de $x$, puis traduis la somme par une équation.",
hint2: "Rappel : pour résoudre $ax + b = c$, on soustrait $b$ aux deux membres puis on divise par $a$.",
solution: `Fille : $x$ ans ; père : $x + ${a}$ ans.\n$$x + x + ${a} = ${S} \\iff 2x = ${S - a} \\iff x = ${y}$$\n**Conclusion** : la fille a ${y} ans.`,
_v: { k: '3N4.lin', a: 2, b: a, c: 0, d: S }
};
},
_h3a_N4_frac3(t) {
let a, c, m, n;
do { m = this.randInt(2, 6); n = this.randInt(2, 6, [m]); a = this.randInt(1, 5); c = this.randInt(1, 5); } while (a * n === c * m);
const x0 = this.randInt(-8, 10), v = this.randInt(-5, 6);
const b = m * v - a * x0, d = n * v - c * x0;
const A = a * n - c * m, B = m * d - n * b;
return {
title: 'Équation avec des quotients',
statement: `Résoudre l'équation : $$\\dfrac{${this.formatPoly([a, b])}}{${m}} = \\dfrac{${this.formatPoly([c, d])}}{${n}}$$`,
answer: `${x0}`,
hint1: `Multiplie les deux membres par un multiple commun de ${m} et ${n} (par exemple leur produit) pour supprimer les dénominateurs.`,
hint2: "Rappel : si $\\dfrac{A}{m} = \\dfrac{B}{n}$ (avec $m, n \\neq 0$), alors $nA = mB$ (égalité des produits en croix).",
solution: `**Étape 1 — Produits en croix** : $${n}(${this.formatPoly([a, b])}) = ${m}(${this.formatPoly([c, d])})$.\n**Étape 2 — Développer** : $${this.formatPoly([a * n, b * n])} = ${this.formatPoly([c * m, d * m])}$.\n**Étape 3 — Regrouper** : $${this.formatPoly([A, 0])} = ${B}$${A === 1 ? '' : `, donc $x = \\dfrac{${B}}{${A}} = ${x0}$`}.\n**Conclusion** : la solution est $${x0}$.`,
_v: { k: '3N4.frac', a, b, m, c, d, n }
};
},
_h3a_N4_pn3(t) {
let a, b, c, d;
do {
a = this.randInt(2, 7); b = this.randInt(-9, 9, [0]); c = this.randInt(1, 5); d = this.randInt(-9, 9, [0]);
} while (b * c === a * d);
const r1 = [-b, a], r2 = [-d, c];
const [lo, hi] = r1[0] / r1[1] < r2[0] / r2[1] ? [r1, r2] : [r2, r1];
return {
title: 'Équation produit nul (coefficients quelconques)',
statement: `Résoudre l'équation $$(${this.formatPoly([a, b])})(${this.formatPoly([c, d])}) = 0$$ **Donner les deux solutions sous la forme $(x_1 ; x_2)$ avec $x_1 < x_2$** (fractions irréductibles si besoin).`,
answer: `(${this.fracAnswer(lo[0], lo[1])};${this.fracAnswer(hi[0], hi[1])})`,
placeholder: 'Ex : (-7/6;2)',
hint1: 'Applique la propriété du produit nul : écris une équation du premier degré pour chaque facteur, résous-les, puis range les deux solutions dans l\'ordre croissant.',
hint2: "Rappel : $A \\times B = 0 \\iff A = 0$ ou $B = 0$ ; l'équation $ax + b = 0$ (avec $a \\neq 0$) a pour solution $x = -\\dfrac{b}{a}$.",
solution: `$${this.formatPoly([a, b])} = 0 \\iff x = ${this._h3a_fr(-b, a)}$ ; $${this.formatPoly([c, d])} = 0 \\iff x = ${this._h3a_fr(-d, c)}$.\n**Conclusion** : les solutions, rangées dans l'ordre croissant, sont $${this._h3a_fr(lo[0], lo[1])}$ et $${this._h3a_fr(hi[0], hi[1])}$.`,
_v: { k: '3N4.pn', r: [r1, r2], ask: 'both' }
};
},
_h3a_N4_model3(t) {
const pA = this.randChoice([3, 4, 5, 6, 8]), pB = pA + this.randChoice([2, 3, 4, 5]), n0 = this.randInt(6, 25);
const ab = (pB - pA) * n0;
const ctx = this.randChoice([['une piscine', 'entrées', "d'entrées"], ['un cinéma', 'séances', 'de séances'], ['une salle d\'escalade', 'séances', 'de séances']]);
return {
title: 'Problème : comparer deux tarifs',
statement: `Pour ${ctx[0]}, deux tarifs sont proposés :\n- **Tarif A** : abonnement annuel de ${ab} €, puis ${pA} € par ${ctx[1].slice(0, -1)} ;\n- **Tarif B** : ${pB} € par ${ctx[1].slice(0, -1)}, sans abonnement.\n**Pour combien ${ctx[2]} les deux tarifs coûtent-ils exactement le même prix ?**`,
answer: `${n0}`,
hint1: `Appelle $x$ le nombre ${ctx[2]}, exprime le prix payé avec chaque tarif en fonction de $x$, puis écris que les deux prix sont égaux.`,
hint2: "Rappel : pour résoudre $ax + b = cx$, on regroupe les termes en $x$ dans un même membre : $(a - c)x = -b$.",
solution: `Tarif A : $${pA}x + ${ab}$ ; tarif B : $${pB}x$.\n$$${pA}x + ${ab} = ${pB}x \\iff ${ab} = ${pB - pA}x \\iff x = \\dfrac{${ab}}{${pB - pA}} = ${n0}$$\n**Conclusion** : les deux tarifs sont égaux pour ${n0} ${ctx[1]}.`,
_v: { k: '3N4.lin', a: pA, b: ab, c: pB, d: 0 }
};
},
_h3a_N4_sq4(t) {
const a = this.randInt(1, 4), b = this.randInt(-9, 9, [0]), c = this.randInt(1, 9);
const r1 = [c - b, a], r2 = [-c - b, a];
return {
title: 'Défi : équation $(ax + b)^2 = k$',
statement: `Résoudre l'équation $$(${this.formatPoly([a, b])})^2 = ${c * c}$$ **Donner les deux solutions sous la forme $(x_1 ; x_2)$ avec $x_1 < x_2$** (fractions irréductibles si besoin).`,
answer: `(${this.fracAnswer(r2[0], r2[1])};${this.fracAnswer(r1[0], r1[1])})`,
placeholder: 'Ex : (-3/2;5/2)',
hint1: `Pose $X = ${this.formatPoly([a, b])}$ : l'équation devient $X^2 = ${c * c}$. Trouve les deux valeurs possibles de $X$, puis celles de $x$.`,
hint2: "Rappel : si $k > 0$, $X^2 = k \\iff X = \\sqrt{k}$ ou $X = -\\sqrt{k}$.",
solution: `$$${this.formatPoly([a, b])} = ${c} \\quad \\text{ou} \\quad ${this.formatPoly([a, b])} = -${c}$$\nDonc $x = ${this._h3a_fr(r1[0], r1[1])}$ ou $x = ${this._h3a_fr(r2[0], r2[1])}$.\n**Conclusion** : les solutions, rangées dans l'ordre croissant, sont $${this._h3a_fr(r2[0], r2[1])}$ et $${this._h3a_fr(r1[0], r1[1])}$.`,
_v: { k: '3N4.pn', r: [r1, r2], ask: 'both' }
};
},
_h3a_N4_dev4(t) {
let a, b, c;
do { a = this.randInt(-9, 9, [0]); b = this.randInt(-9, 9, [0]); c = this.randInt(-9, 9, [0]); } while (2 * a - b - c === 0 || (b * c - a * a) === 0);
const N = b * c - a * a, D = 2 * a - b - c;
return {
title: 'Défi : équation qui se ramène au premier degré',
statement: `Résoudre l'équation $$(${this.formatPoly([1, a])})^2 = (${this.formatPoly([1, b])})(${this.formatPoly([1, c])})$$ (solution sous forme d'entier ou de fraction irréductible)`,
answer: this.fracAnswer(N, D),
placeholder: 'Ex : -7/3',
hint1: 'Développe les deux membres : les termes en $x^2$ se simplifient et il reste une équation du premier degré.',
hint2: "Rappel : $(x + a)^2 = (x + a)(x + a)$, que l'on développe par double distributivité, comme $(x + b)(x + c) = x^2 + cx + bx + bc$.",
solution: `**Étape 1** : $${this.formatPoly([1, 2 * a, a * a])} = ${this.formatPoly([1, b + c, b * c])}$.\n**Étape 2** : on soustrait $x^2$ : $${this.formatPoly([2 * a, a * a])} = ${this.formatPoly([b + c, b * c])}$, puis $${this.formatPoly([D, 0])} = ${N}$.${D === 1 ? '' : `\n**Étape 3** : $x = \\dfrac{${N}}{${D}} = ${this._h3a_fr(N, D)}$.`}\n**Conclusion** : $x = ${this._h3a_fr(N, D)}$.`,
_v: { k: '3N4.dev', a, b, c }
};
},
_h3a_N4_geo4(t) {
let x0, b, p, q;
do { x0 = this.randInt(1, 12); b = this.randInt(2, 9); p = Math.random() < 0.4 ? 0 : this.randInt(1, 6); q = (x0 + b) ** 2 / (x0 + p) - x0; } while (p >= b || !Number.isInteger(q) || q > 30);
const [R, C, u] = this.randChoice([['Un rectangle', 'Un carré', 'cm', 99], ['Un potager rectangulaire', 'Un potager carré', 'm', 25], ['Une affiche rectangulaire', 'Une affiche carrée', 'dm', 14], ['Une terrasse rectangulaire', 'Une terrasse carrée', 'm', 18]].filter((o) => o[3] > 90 || x0 + q <= o[3] && x0 + p >= 3));
const P = p ? `(x + ${p})` : 'x', s = p + q, k = s - 2 * b, r = b * b - p * q, gauche = p ? `x^2 + ${s}x + ${p * q}` : `x^2 + ${q}x`, F = (n, d) => this.fracAnswer(n, d);
return {
title: 'Défi : deux figures de même aire',
statement: `${R} a pour dimensions $${P}$ ${u} et $(x + ${q})$ ${u}. ${C} a pour côté $(x + ${b})$ ${u}, avec $x > 0$.\n**Pour quelle valeur de $x$ (en ${u}) ces deux figures ont-elles la même aire ?**`,
answer: `${x0}`,
hint1: 'Écris l\'aire de chaque figure en fonction de $x$, pose l\'égalité, développe : les $x^2$ se simplifient.',
hint2: "Rappel : aire d'un rectangle $= L \\times \\ell$ ; aire d'un carré $= c^2$ ; $(x + b)^2 = (x + b)(x + b)$, à développer par double distributivité.",
solution: `Les aires sont égales quand $${p ? P : 'x'}(x + ${q}) = (x + ${b})^2$.\n**On développe** : $${gauche} = x^2 + ${2 * b}x + ${b * b}$.\n**On enlève $x^2$ aux deux membres** : $${s}x${p ? ` + ${p * q}` : ''} = ${2 * b}x + ${b * b}$, donc $${k === 1 ? '' : k}x = ${r}$${k === 1 ? '' : ` et $x = ${x0}$`}.\n**Vérification** : $${x0 + p} \\times ${x0 + q} = ${(x0 + p) * (x0 + q)}$ et $${x0 + b}^2 = ${(x0 + b) * (x0 + b)}$.\n**Conclusion** : $x = ${x0}$ ${u}.`,
fautes: this._h3b_fautes(`${x0}`, [[F(r, s), `As-tu développé $(x + ${b})^2$ en entier ? Écris $(x + ${b})(x + ${b})$, puis utilise la double distributivité.`], [`${x0 + b}`, 'C\'est le côté du carré. On demande la valeur de $x$.'], [`${x0 + p}`, 'C\'est une dimension du rectangle. On demande la valeur de $x$.'], [`${x0 + q}`, 'C\'est une dimension du rectangle. On demande la valeur de $x$.'], [`${r}`, `Il reste une étape : combien de fois $x$ y a-t-il encore dans ton équation ?`], ...(p ? [[F(b * b, k), 'As-tu oublié un produit en développant l\'aire du rectangle ? La double distributivité en donne quatre.']] : [])]),
_v: { k: '3N4.geo', p, q, b }
};
},
_h3a_origN4(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const subType = this.randChoice(['ax_eq_b', 'x_plus_a', 'x_minus_a', 'minus_x', 'a_minus_x']);
if (subType === 'ax_eq_b') {
const a = this.randInt(2, 12);
const xSol = this.randInt(-12, 15, [0, a, -a]);
const b = a * xSol;
return {
chapterId: 'N4',
tier: 1,
title: "Équation linéaire élémentaire $ax = b$",
statement: `Résoudre l'équation :\n$$${a}x = ${b}$$\nQuelle est la valeur de $x$ ?`,
type: 'exact',
answer: String(xSol),
hint1: `Divise les deux membres par ${a}.`,
solution: `$$${a}x = ${b} \\implies x = \\frac{${b}}{${a}} = ${xSol}$$`
};
} else if (subType === 'x_plus_a') {
const a = this.randInt(2, 25);
const b = this.randInt(-15, 30);
const xSol = b - a;
return {
chapterId: 'N4',
tier: 1,
title: "Équation élémentaire $x + a = b$",
statement: `Résoudre l'équation :\n$$x + ${a} = ${b}$$`,
type: 'exact',
answer: String(xSol),
hint1: `Soustrais $${a}$ des deux côtés de l'égalité : $x = ${b} - ${a}$.`,
solution: `$$x + ${a} = ${b} \\implies x = ${b} - ${a} = ${xSol}$$`
};
} else if (subType === 'x_minus_a') {
const a = this.randInt(2, 25);
const b = this.randInt(-15, 30);
const xSol = b + a;
return {
chapterId: 'N4',
tier: 1,
title: "Équation élémentaire $x - a = b$",
statement: `Résoudre l'équation :\n$$x - ${a} = ${b}$$`,
type: 'exact',
answer: String(xSol),
hint1: `Ajoute $${a}$ des deux côtés de l'égalité : $x = ${b} + ${a}$.`,
solution: `$$x - ${a} = ${b} \\implies x = ${b} + ${a} = ${xSol}$$`
};
} else if (subType === 'minus_x') {
const a = this.randInt(-20, 25, [0]);
const xSol = -a;
return {
chapterId: 'N4',
tier: 1,
title: "Équation avec opposé $-x = a$",
statement: `Résoudre l'équation :\n$$-x = ${a}$$`,
type: 'exact',
answer: String(xSol),
hint1: "Multiplie ou divise par $-1$ pour trouver $x$.",
solution: `$$-x = ${a} \\implies x = -(${a}) = ${xSol}$$`
};
} else {
const a = this.randInt(5, 30);
const b = this.randInt(-10, a - 1);
const xSol = a - b;
return {
chapterId: 'N4',
tier: 1,
title: "Équation élémentaire $a - x = b$",
statement: `Résoudre l'équation :\n$$${a} - x = ${b}$$`,
type: 'exact',
answer: String(xSol),
hint1: `Isole $-x = ${b} - ${a} = ${b - a}$, donc $x = ${a} - ${b}$.`,
solution: `$$${a} - x = ${b} \\implies -x = ${b} - ${a} = ${b - a} \\implies x = ${xSol}$$`
};
}
} else if (t === 2) {
const subType = this.randChoice(['ax_plus_c', 'ax_minus_c', 'c_minus_ax', 'x_square', 'x_div_a']);
if (subType === 'ax_plus_c') {
const a = this.randInt(2, 9);
const xSol = this.randInt(-6, 12, [0]);
const c = this.randInt(1, 20);
const b = a * xSol + c;
return {
chapterId: 'N4',
tier: 2,
title: "Équation du type $ax + c = b$",
statement: `Résoudre l'équation :\n$$${a}x + ${c} = ${b}$$`,
type: 'exact',
answer: String(xSol),
hint1: `Isole $${a}x$ en soustrayant $${c}$ de chaque côté : $${a}x = ${b} - ${c}$.`,
solution: `$$${a}x + ${c} = ${b} \\implies ${a}x = ${b - c} \\implies x = \\frac{${b - c}}{${a}} = ${xSol}$$`
};
} else if (subType === 'ax_minus_c') {
const a = this.randInt(2, 9);
const xSol = this.randInt(-8, 12, [0]);
const c = this.randInt(2, 20);
const b = a * xSol - c;
return {
chapterId: 'N4',
tier: 2,
title: "Équation du type $ax - c = b$",
statement: `Résoudre l'équation :\n$$${a}x - ${c} = ${b}$$`,
type: 'exact',
answer: String(xSol),
hint1: `Ajoute $${c}$ des deux côtés : $${a}x = ${b} + ${c}$. Puis divise par $${a}$.`,
solution: `$$${a}x - ${c} = ${b} \\implies ${a}x = ${b + c} \\implies x = \\frac{${b + c}}{${a}} = ${xSol}$$`
};
} else if (subType === 'c_minus_ax') {
const a = this.randInt(2, 8);
const xSol = this.randInt(-6, 10, [0]);
const c = this.randInt(10, 40);
const b = c - a * xSol;
return {
chapterId: 'N4',
tier: 2,
title: "Équation du type $c - ax = b$",
statement: `Résoudre l'équation :\n$$${c} - ${a}x = ${b}$$`,
type: 'exact',
answer: String(xSol),
hint1: `Isole $-${a}x = ${b} - ${c} = ${b - c}$, puis divise par $-${a}$.`,
solution: `$$-${a}x = ${b} - ${c} = ${b - c} \\implies x = \\frac{${b - c}}{-${a}} = ${xSol}$$`
};
} else if (subType === 'x_square') {
const r = this.randInt(2, 20);
const sq = r * r;
return {
chapterId: 'N4',
tier: 2,
title: "Solution positive de l'équation $x^2 = a$",
statement: `On considère l'équation $x^2 = ${sq}$.\n**Quelle est sa solution positive ?**`,
type: 'exact',
answer: String(r),
hint1: `Les solutions de $x^2 = k$ ($k > 0$) sont $\\sqrt{k}$ et $-\\sqrt{k}$.`,
solution: `$$x^2 = ${sq} \\implies x = \\sqrt{${sq}} = ${r} \\quad \\text{(ou } x = -${r}\\text{)}$$\nLa solution positive est **${r}**.`
};
} else {
const a = this.randInt(2, 8);
const step = this.randInt(-6, 12, [0]);
const xSol = step * a;
const b = this.randInt(1, 15);
const c = step + b;
return {
chapterId: 'N4',
tier: 2,
title: "Équation avec quotient $\\frac{x}{a} + b = c$",
statement: `Résoudre l'équation :\n$$\\frac{x}{${a}} + ${b} = ${c}$$`,
type: 'exact',
answer: String(xSol),
hint1: `Isole $\\frac{x}{${a}} = ${c} - ${b} = ${c - b}$, puis multiplie par $${a}$.`,
solution: `$$\\frac{x}{${a}} = ${c} - ${b} = ${c - b} \\implies x = ${c - b} \\times ${a} = ${xSol}$$`
};
}
} else if (t === 3) {
const subType = this.randChoice(['prod_nul_simple', 'prod_nul_coeff', 'two_sides_std', 'two_sides_neg']);
if (subType === 'prod_nul_simple') {
const u = this.randInt(1, 15);
const v = this.randInt(1, 15, [u]);
return {
chapterId: 'N4',
tier: 3,
title: "Équation produit nul $(x - a)(x + b) = 0$",
statement: `Quelles sont les solutions de l'équation :\n$$(x - ${u})(x + ${v}) = 0$$`,
type: 'mcq',
options: [
`$x = ${u}$ et $x = -${v}$`,
`$x = -${u}$ et $x = ${v}$`,
`$x = ${u}$ et $x = ${v}$`,
`Seulement $x = ${u}$`
],
correctIndex: 0,
explanations: [
`Exact ! Un produit est nul si et seulement si l'un au moins de ses facteurs est nul.`,
`Attention aux signes : pour résoudre $x - ${u} = 0$, on ajoute $${u}$ aux deux membres.`,
`Vérifie avec le second facteur : que vaut $x + ${v}$ quand on remplace $x$ par $${v}$ ? Il faut trouver $0$.`,
`Il y a un second facteur, $x + ${v}$ : il peut lui aussi être nul.`
],
hint1: `Résous séparément $x - ${u} = 0$ et $x + ${v} = 0$.`,
solution: `$$x - ${u} = 0 \\implies x = ${u} \\quad \\text{ou} \\quad x + ${v} = 0 \\implies x = -${v}$$`
};
} else if (subType === 'prod_nul_coeff') {
const a = this.randInt(2, 7);
const b = this.randInt(1, 15);
const c = this.randInt(1, 15);
const [sN, sD] = this.simplifyFraction(b, a);
const fracStr = this.formatFraction(sN, sD);
return {
chapterId: 'N4',
tier: 3,
title: "Équation produit nul $(ax - b)(x + c) = 0$",
statement: `Quelles sont les solutions de l'équation :\n$$(${a}x - ${b})(x + ${c}) = 0$$`,
type: 'mcq',
options: [
`$x = ${fracStr}$ et $x = -${c}$`,
`$x = -${fracStr}$ et $x = ${c}$`,
`$x = ${b}$ et $x = -${c}$`,
`$x = 0$ et $x = -${c}$`
],
correctIndex: 0,
hint1: `Équation produit nul : $${a}x - ${b} = 0 \\implies x = \\frac{${b}}{${a}}$ ou $x + ${c} = 0 \\implies x = -${c}$.`,
solution: `$$${a}x - ${b} = 0 \\implies x = ${fracStr} \\quad \\text{ou} \\quad x + ${c} = 0 \\implies x = -${c}$$`
};
} else if (subType === 'two_sides_std') {
const a = this.randInt(4, 12);
const c = this.randInt(1, a - 1);
let xSol, d, b;
do {
xSol = this.randInt(-8, 12);
d = this.randInt(1, 20);
b = d - (a - c) * xSol;
} while (b === 0);
return {
chapterId: 'N4',
tier: 3,
title: "Équation avec $x$ des deux côtés",
statement: `Résoudre l'équation :\n$$${this.formatPoly([a, b])} = ${c}x + ${d}$$`,
type: 'exact',
answer: String(xSol),
_hintLeakOk: xSol === c,
hint1: `Regroupe les termes en $x$ à gauche (en soustrayant $${c}x$) et les constantes à droite.`,
solution: `$$${a}x - ${c}x = ${d} ${this.formatSigned(-b)} \\implies ${a - c}x = ${d - b}${a - c === 1 ? '' : ` \\implies x = \\frac{${d - b}}{${a - c}} = ${xSol}`}$$`
};
} else {
const c = this.randInt(5, 14);
const a = this.randInt(2, c - 1);
let xSol, d, b;
do {
xSol = this.randInt(-8, 10);
d = this.randInt(1, 20);
b = (c - a) * xSol + d;
} while (b === 0);
return {
chapterId: 'N4',
tier: 3,
title: "Équation avec l'inconnue des deux côtés (terme en $x$ négatif)",
statement: `Résoudre l'équation :\n$$${this.formatPoly([a, b])} = ${c}x + ${d}$$`,
type: 'exact',
answer: String(xSol),
hint1: `Regroupe les $x$ à gauche : $${a}x - ${c}x = ${a - c}x$, et les nombres à droite : $${d} ${this.formatSigned(-b)}$.`,
solution: `$$${a}x - ${c}x = ${d} ${this.formatSigned(-b)} \\implies ${a - c}x = ${d - b}${a - c === 1 ? '' : ` \\implies x = \\frac{${d - b}}{${a - c}} = ${xSol}`}$$`
};
}
} else {
const a = this.randInt(2, 6);
const b = this.randInt(1, 9);
const c = this.randInt(3, 8);
const d = this.randInt(1, 7);
const e = this.randInt(1, c - 1);
const f = this.randInt(d + 1, d + 8);
const cPrime = c - e;
const dPrime = d - f;
const [sN1, sD1] = this.simplifyFraction(-b, a);
const sol1Str = this.formatFraction(sN1, sD1);
const [sN2, sD2] = this.simplifyFraction(f - d, c - e);
const sol2Str = this.formatFraction(sN2, sD2);
return {
chapterId: 'N4',
tier: 4,
title: "Défi Seconde : Équation avec factorisation préalable",
statement: `Résoudre l'équation :\n$$(${a}x + ${b})(${c}x + ${d}) - (${a}x + ${b})(${e}x + ${f}) = 0$$`,
type: 'mcq',
options: [
`$x = ${sol1Str}$ et $x = ${sol2Str}$`,
`$x = ${this.formatFraction(b, a)}$ et $x = ${sol2Str}$`,
`$x = ${sol1Str}$ uniquement`,
`$x = 0$ et $x = ${sol2Str}$`
],
correctIndex: 0,
explanations: [
`Magistral ! On factorise d'abord par le facteur commun $(${a}x+${b})$, ce qui donne une équation produit-nul à deux solutions.`,
`Attention au signe : que vaut $${a}x + ${b}$ quand on remplace $x$ par $${this.formatFraction(b, a)}$ ? Il faut trouver $0$.`,
`Après la factorisation, il y a un second facteur : il peut lui aussi être nul.`,
`Remplace $x$ par $0$ dans l'équation de départ : les deux membres sont-ils égaux ?`
],
hint1: `Ne développe surtout pas ! Factorise par le facteur commun $(${a}x + ${b})$ pour te ramener à une équation produit nul.`,
solution: `1. Factorisation par $(${a}x + ${b})$ :\n$$(${a}x + ${b})[(${c}x + ${d}) - (${e}x + ${f})] = 0$$\n$$(${a}x + ${b})[${this.formatPoly([c - e, d - f])}] = 0$$\n2. Résolution du produit nul :\n$$${a}x + ${b} = 0 \\implies x = ${sol1Str} \\quad \\text{ou} \\quad ${this.formatPoly([c - e, d - f])} = 0 \\implies x = ${sol2Str}$$`
};
}
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const pm = (n) => (n < 0 ? `- ${-n}` : `+ ${n}`);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_N4() {
const x = rnd(2, 9), k = rnd(2, 6), b = rnd(2, 9), d = b - k * x;
if (Math.random() < 0.5) {
const c = rnd(2, 5), long = Math.random() < 0.5, eq = long ? `$${c}x + ${b} = ${G.formatPoly(c + k, d)}$` : `$-${k}x + ${b} = ${d}$`;
return {
type: 'relations', sujet: 'dernière étape d\'une équation', intro: `${nom()} résout l'équation ${eq}.`, fausse: long ? 4 : 3, v: { x },
lignes: [...(long ? [eq] : []), `$-${k}x + ${b} = ${d}$`, `$-${k}x = ${d - b}$`, `$x = ${d - b} + ${k}$`, `$x = ${d - b + k}$`],
pourquoi: `$-${k}x$ est un **produit** : on divise les deux membres par $-${k}$.`,
correction: `$x = ${fr(d - b, -k)} = ${x}$.`,
demande: 'Quelle est la solution de l\'équation ?', reponse: x, cible: 'x',
indice: 'Quelle opération relie $-' + k + '$ et $x$ ?', indice2: 'Vérifie la solution trouvée dans l\'équation de départ.'
};
}
const c = rnd(2, 5), m = rnd(2, 4), n = -x, K = k + c, B = K * m, s = k * n + B, kx = G.formatPoly(k, 0), dev = Math.random() < 0.5, p = dev ? m : B;
if (s === 0) return this.erreur_N4();
const eq = `$${K}(x + ${m}) = ${c}x ${pm(s)}$`;
return {
type: 'relations', sujet: 'équation avec parenthèses', intro: `${nom()} résout l'équation ${eq}.`, fausse: dev ? 2 : 3, v: { x: n },
lignes: [eq, `$${K}x + ${p} = ${c}x ${pm(s)}$`, `$${kx} = ${s} ${dev ? '-' : '+'} ${p}$`, `$${kx} = ${dev ? s - p : s + p}$`],
pourquoi: dev ? `Le nombre $${K}$ multiplie **chaque** terme de la parenthèse : $${K}(x + ${m}) = ${K}x + ${B}$.` : `Pour faire disparaître $+${B}$ à gauche, on **soustrait** $${B}$ aux deux membres.`,
correction: `$${K}x + ${B} = ${c}x ${pm(s)}$, donc $${kx} = ${s} - ${B} = ${s - B}$ et $x = ${n}$.`,
demande: 'Quelle est la solution de l\'équation ?', reponse: n, cible: 'x',
indice: 'Compare chaque ligne avec la précédente : un développement, puis une opération faite aux deux membres.', indice2: dev ? `Que donne $${K}(x + ${m})$ quand on développe ?` : 'Un terme ajouté se supprime par une soustraction.'
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const sg = (n) => (n < 0 ? `- ${-n}` : `+ ${n}`);
const comparer = (o) => ({
type: 'exact', title: 'Comparer deux méthodes', skill: 'Choisir une méthode adaptée',
statement: `${o.sujet} Léa et Tom trouvent le même résultat par deux méthodes justes.\n\n**Méthode de Léa.** ${o.lea}\n\n**Méthode de Tom.** ${o.tom}\n\n**Quel nombre se cache derrière $\\square$ ?**${o.format ? `\n\n*${o.format}*` : ''}`,
answer: o.answer, hint1: o.indice1, hint2: o.indice2,
solution: `${o.solution}\n\n**Quelle méthode choisir ?** ${o.choix}`
});
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
methode_N4(tier) {
if (tier > 3) return null;
const a = rnd(1, 9), b = rnd(1, 9, [a]), u = a + b, v = a - b;
return comparer({
sujet: `On résout l'équation $(x - ${a})^2 = ${b * b}$.`,
lea: `Elle écrit $(x - ${a})^2 - ${b}^2 = 0$ et factorise : $(x - ${u})(x ${sg(-v)}) = 0$. Les solutions sont $${v}$ et $${u}$.`,
tom: `Il cherche les nombres dont le carré est $${b * b}$ : $x - ${a} = \\square$ ou $x - ${a} = ${b}$. Il trouve les mêmes solutions.`,
answer: String(-b), indice1: `Deux nombres ont pour carré $${b * b}$ : lesquels ?`, indice2: 'Un nombre et son opposé ont le même carré.',
solution: `$${b}^2 = ${b * b}$ et $(${-b})^2 = ${b * b}$ : le nombre caché est $${-b}$. On obtient $${a} - ${b} = ${v}$ et $${a} + ${b} = ${u}$.`,
choix: 'La méthode de Tom est plus courte, mais on y oublie souvent la solution qui vient du nombre négatif. La factorisation fait apparaître les deux solutions sans risque d\'oubli.'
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
const prenom = G.atelier.prenom;
const prenoms = G.atelier.prenoms;
const nb = G.atelier.nb;
const plus = G.atelier.plus;
const poly = G.atelier.poly;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const C = G.atelierFigures.C;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const rect = G.atelierFigures.rect;
const polygone = G.atelierFigures.polygone;
const point = G.atelierFigures.point;
const fleche = G.atelierFigures.fleche;
const nom = G.atelierFigures.nom;
const cote = G.atelierFigures.cote;
const droit = G.atelierFigures.droit;
const angle = G.atelierFigures.angle;
const code = G.atelierFigures.code;
const fig = G.atelierFigures.fig;
const maj = (s) => s[0].toUpperCase() + s.slice(1);
const membre = (s) => { let a = 0, b = 0; for (const [, g, n, x] of s.replace(/\s/g, '').matchAll(/([+-]?)(\d*)(x?)/g)) if (n || x) { const v = (g === '-' ? -1 : 1) * (n ? +n : 1); if (x) a += v; else b += v; } return [a, b]; };
const valeur = (f) => { const [u, v = 1] = String(f).split('/'); return u / v; };
const erreurs = (juste, l) => { const vus = new Set([String(juste)]); return l.filter((f) => f && !vus.has(String(f.a)) && vus.add(String(f.a))); };
const schema = (description, lignes, largeur, total) => {
const u = largeur / Math.max(...lignes.map((l) => l.parts.reduce((s, p) => s + p[0], 0))), x0 = lignes[0].nom ? 58 : 0; let s = '';
lignes.forEach((l, i) => {
let x = x0; const y = 38 * i;
if (l.nom) s += T(0, y + 19, l.nom, { a: 'start' });
for (const [v, t] of l.parts) { const c = /x/.test(t) ? C.bleu : C.orange; s += rect(x, y, v * u, 28, { fond: c, f: 0.2, c, w: 1.6 }) + T(x + v * u / 2, y + 19, t, { t: 15 }); x += v * u; }
});
if (total) { const X = x0 + largeur + 14, bas = 38 * lignes.length - 10, g = { c: C.gris }; s += L(X, 0, X, bas, g) + L(X - 6, 0, X, 0, g) + L(X - 6, bas, X, bas, g) + T(X + 9, bas / 2 + 5, total, { a: 'start' }); }
return fig(description, s);
};
const PROBLEMES = [
() => { const p = prenom(), c = rnd(2, 4), s = rnd(2, 5, [c]), d = rnd(1, 2, [c, s]), x = rnd(1, 3), t = c * (x + d) + s * x; return [`${p.nom} achète $${c}$ cahiers et $${s}$ stylos pour $${t}$ €. Un cahier coûte $${d}$ € de plus qu'un stylo. Quel est le prix de chaque article ?`, 'le prix d\'un stylo, en euros', 'les stylos', [['le nombre de stylos achetés', `$${s}$`], ['le prix total, en euros', `$${t}$ €`]], `Un cahier coûte alors $x + ${d}$ €, et l'équation est $${c}(x + ${d}) + ${s}x = ${t}$.`]; },
() => { const g = rnd(18, 45), d = 2 * rnd(2, 9), n = 2 * g + d; return [`Un club compte $${n}$ adhérents. Il y a $${d}$ filles de plus que de garçons. Combien y a-t-il de filles ?`, 'le nombre de garçons', 'les garçons', [['le nombre d\'adhérents', `$${n}$`], ['le nombre de filles en plus', `$${d}$`]], `Il y a alors $x + ${d}$ filles, et l'équation est $x + (x + ${d}) = ${n}$.`]; },
() => { const x = rnd(4, 15), d = rnd(2, 6), n = 2 * x + d; return [`On coupe une corde de $${n}$ m en deux morceaux. L'un mesure $${d}$ m de plus que l'autre. Quelle est la longueur de chaque morceau ?`, 'la longueur du petit morceau, en mètres', 'le petit morceau', [['la longueur de la corde, en mètres', `$${n}$ m`], ['l\'écart entre les deux morceaux, en mètres', `$${d}$ m`]], `L'autre morceau mesure alors $x + ${d}$ m, et l'équation est $x + (x + ${d}) = ${n}$.`]; },
() => { const n = rnd(12, 30), x = rnd(4, n - 4); return [`Une tirelire contient $${n}$ pièces, de $1$ € ou de $2$ €. Elles valent $${n + x}$ € en tout. Combien y a-t-il de pièces de $2$ € ?`, 'le nombre de pièces de $2$ €', 'les pièces de $2$ €', [['le nombre total de pièces', `$${n}$`], ['la somme totale, en euros', `$${n + x}$ €`]], `Il y a alors $${n} - x$ pièces de $1$ €, et l'équation est $2x + (${n} - x) = ${n + x}$.`]; },
() => { const p = prenom(), x = rnd(5, 14), d = rnd(2, 6), n = 2 * x + d; return [`${p.nom} a $${d}$ ans de plus que sa sœur. La somme de leurs âges est $${n}$ ans. Quels sont leurs âges ?`, 'l\'âge de la sœur, en années', 'la sœur', [['l\'écart entre les deux âges, en années', `$${d}$ ans`], ['la somme des deux âges, en années', `$${n}$ ans`]], `${p.nom} a alors $x + ${d}$ ans, et l'équation est $x + (x + ${d}) = ${n}$.`]; },
() => { const x = rnd(4, 15), d = rnd(2, 9), n = 4 * x + 2 * d; return [`Le périmètre d'un rectangle est $${n}$ cm. Sa longueur mesure $${d}$ cm de plus que sa largeur. Quelles sont ses dimensions ?`, 'la largeur du rectangle, en centimètres', 'le rectangle', [['le périmètre du rectangle, en centimètres', `$${n}$ cm`], ['l\'écart entre la longueur et la largeur, en centimètres', `$${d}$ cm`]], `La longueur est alors $x + ${d}$, et l'équation est $2(x + x + ${d}) = ${n}$.`]; },
() => { const x = rnd(9, 16), a = rnd(2, 6, [3]), b = rnd(1, 5, [3, a]), n = 3 * x + a - b; return [`Une randonnée de $${n}$ km dure trois jours. Le deuxième jour, on marche $${a}$ km de plus que le premier. Le troisième jour, on marche $${b}$ km de moins que le premier. Quelle distance parcourt-on chaque jour ?`, 'la distance du premier jour, en kilomètres', 'le premier jour', [['la distance totale, en kilomètres', `$${n}$ km`], ['le nombre de jours', '$3$']], `Les autres jours, on marche $x + ${a}$, puis $x - ${b}$. L'équation est $x + (x + ${a}) + (x - ${b}) = ${n}$.`]; },
() => { const n = rnd(12, 40), x = rnd(5, n - 4), t = 4 * x + 2 * (n - x); return [`Sur un parking, il y a $${n}$ véhicules, des voitures et des motos. Ils ont $${t}$ roues en tout. Combien y a-t-il de voitures ?`, 'le nombre de voitures', 'les voitures', [['le nombre de véhicules', `$${n}$`], ['le nombre de roues', `$${t}$`]], `Il y a alors $${n} - x$ motos, et l'équation est $4x + 2(${n} - x) = ${t}$.`]; }
];
const QUANTITES = [
() => {
const [texte, un, autre, part, a, b] = pick([
[(n) => `Un sac contient $${n}$ billes, rouges ou bleues.`, 'le nombre de billes rouges', 'le nombre de billes bleues', 'les billes rouges', 25, 60], [(n) => `Une chorale compte $${n}$ personnes, des adultes et des enfants.`, 'le nombre d\'adultes', 'le nombre d\'enfants', 'les adultes', 30, 75],
[(n) => `Un livre a $${n}$ pages.`, 'le nombre de pages déjà lues', 'le nombre de pages qui restent à lire', 'les pages déjà lues', 90, 280], [(n) => `Un fleuriste a $${n}$ fleurs, des roses et des tulipes.`, 'le nombre de roses', 'le nombre de tulipes', 'les roses', 40, 90]
]), n = rnd(a, b);
return [`${texte(n)} On note $x$ ${un}. Exprimer ${autre} en fonction de $x$.`, `${n}-x`, [{ a: `x-${n}`, m: `Tu as enlevé le total à $x$. C'est l'inverse : on part du total, et on enlève ${part}.` }, { a: `x+${n}`, m: `Le total comprend déjà ${part} : on ne les ajoute pas.` }], `${n} - 10`,
`On part du total, $${n}$, et on enlève ${part}. ${maj(autre)} est $${n} - x$.`];
},
() => {
const p = prenom(), d = rnd(2, 8), [texte, un, autre, grand] = pick([
[`Un abonnement adulte coûte $${d}$ € de plus qu'un abonnement enfant.`, 'le prix de l\'abonnement adulte, en euros', 'le prix de l\'abonnement enfant', 'l\'abonnement adulte'], [`${p.nom} a $${d}$ ans de plus que sa petite sœur.`, `l'âge ${p.de}`, 'l\'âge de sa sœur', p.nom],
[`Le sentier des crêtes mesure $${d}$ km de plus que le sentier du lac.`, 'la longueur du sentier des crêtes, en kilomètres', 'la longueur du sentier du lac', 'le sentier des crêtes'], [`Une valise pleine pèse $${d}$ kg de plus que la même valise vide.`, 'la masse de la valise pleine, en kilogrammes', 'la masse de la valise vide', 'la valise pleine']
]);
return [`${texte} On note $x$ ${un}. Exprimer ${autre} en fonction de $x$.`, `x-${d}`, [{ a: `x+${d}`, m: `« De plus » concerne ${grand}, et $x$ est déjà cette valeur, la plus grande. L'autre est donc plus petite que $x$.` }, { a: `${d}-x`, m: 'Tu as inversé la soustraction : on part de $x$, et on enlève l\'écart.' }], `10 - ${d}`,
`$x$ est la plus grande des deux valeurs. L'autre vaut $${d}$ de moins : ${autre} est $x - ${d}$.`];
},
() => {
const [texte, un, autre, a, b] = pick([
[(u, v) => `Un plombier demande $${u}$ € de déplacement, puis $${v}$ € par heure de travail.`, 'le nombre d\'heures de travail', 'le prix à payer, en euros', rnd(20, 45), rnd(46, 65)], [(u, v) => `Un taxi demande $${u}$ € au départ, puis $${v}$ € par kilomètre.`, 'le nombre de kilomètres', 'le prix de la course, en euros', rnd(4, 8), rnd(2, 3)],
[(u, v) => `Une plante mesure $${u}$ cm. Elle grandit de $${v}$ cm par semaine.`, 'le nombre de semaines écoulées', 'la hauteur de la plante, en centimètres', rnd(9, 25), rnd(2, 7)], [(u, v) => `Une cuve contient $${u}$ L d'eau. On y verse $${v}$ L par minute.`, 'le nombre de minutes écoulées', 'la quantité d\'eau, en litres', 10 * rnd(3, 9), rnd(6, 20)]
]);
return [`${texte(a, b)} On note $x$ ${un}. Exprimer ${autre}, en fonction de $x$.`, `${b}x+${a}`, [{ a: `${a + b}x`, m: `Tu as réuni $${a}$ et $${b}$. Or $${a}$ ne compte qu'une fois : ce nombre ne se multiplie pas par $x$.` }, { a: `${a}x+${b}`, m: 'Tu as échangé les deux nombres. Lequel des deux se répète, et compte donc $x$ fois ?' }, { a: `${b}x`, m: `Tu as oublié la valeur de départ, $${a}$, qui s'ajoute une fois.` }], `10 \\times ${b} + ${a}`,
`La valeur $${b}$ compte $x$ fois, soit $${b}x$. La valeur $${a}$ compte une seule fois. ${maj(autre)}, est $${b}x + ${a}$.`];
},
() => {
const d = rnd(2, 6), n = rnd(3, 6, [d]), [un, autre, autres] = pick([['un stylo', 'Un cahier', 'cahiers'], ['une place enfant', 'Une place adulte', 'places adultes'], ['un café', 'Un petit-déjeuner', 'petits-déjeuners'], ['un ticket de bus', 'Un ticket de train', 'tickets de train']]);
return [`On note $x$ le prix d'${un}, en euros. ${autre} coûte $${d}$ € de plus. Exprimer le prix de $${n}$ ${autres}, en euros, en fonction de $x$.`, `${n}x+${n * d}`, [{ a: `${n}x+${d}`, m: `Tu n'as compté l'écart de $${d}$ € qu'une fois. ${autre} coûte $${d}$ € de plus, et on en achète $${n}$.` }, { a: `x+${d}`, m: `C'est le prix d'un seul article. On demande le prix de $${n}$ ${autres}.` }, { a: `x+${n * d}`, m: `Tu as bien compté $${n}$ fois l'écart, mais une seule fois le prix $x$.` }], `${n} \\times (10 + ${d})`,
`${autre} coûte $x + ${d}$ €. On multiplie par $${n}$, avec des parenthèses : $${n}(x + ${d}) = ${n}x + ${n * d}$.`];
},
() => {
const n = rnd(2, 4), s = n * (n - 1) / 2, l = [...Array(n).keys()];
return [`On note $x$ un nombre entier. Exprimer, en fonction de $x$, la somme de cet entier et ${['de l\'entier suivant', 'des deux entiers suivants', 'des trois entiers suivants'][n - 2]}.`, `${n}x+${s}`, [{ a: `${n}x`, m: `Tu as ajouté $${n}$ fois le même nombre. Après l'entier $x$ vient l'entier $x + 1$.` }, { a: n > 2 ? `${n}x+${n - 1}` : 'x+1', m: n > 2 ? 'Tu as sans doute répété $x + 1$. Après $x + 1$ vient $x + 2$.' : 'C\'est seulement l\'entier qui suit $x$. On demande la somme des deux.' }], l.map((k) => 10 + k).join(' + '),
`Les nombres sont ${l.slice(0, -1).map((k) => (k ? `$x + ${k}$` : '$x$')).join(', ')} et $x + ${n - 1}$. Il y a $${n}$ fois $x$, et $${l.slice(1).join(' + ')}${n > 2 ? ` = ${s}` : ''}$ en plus. La somme est $${n}x + ${s}$.`];
}
];
const TRADUCTIONS = [
() => {
const x = rnd(8, 15), d = rnd(2, 5), a = rnd(2, 3, [d]), e = rnd(2, 5, [a, d]), t = a * x + e * (x - d);
return [`On note $x$ le prix d'une entrée adulte au musée, en euros. Un enfant paie $${d}$ € de moins qu'un adulte. Un groupe de $${a}$ adultes et $${e}$ enfants paie $${t}$ € en tout.`, `${a}x + ${e}(x - ${d}) = ${t}`, [
[`${a}x + ${e}x - ${d} = ${t}`, `Dans ton équation, la réduction de $${d}$ € n'est comptée qu'une fois. Combien d'enfants y ont droit ?`], [`${a}x + ${e}(x + ${d}) = ${t}`, 'Avec ton équation, un enfant paierait plus cher qu\'un adulte. Relis l\'énoncé.'],
[`x + (x - ${d}) = ${t}`, 'C\'est le prix payé par un adulte et un enfant. Combien sont-ils dans le groupe ?'], [`${a + e}(x - ${d}) = ${t}`, 'Avec ton équation, les adultes auraient aussi la réduction. Quel est le prix d\'une entrée adulte ?']
], `Un enfant paie $x - ${d}$ €. Combien paient les $${e}$ enfants ensemble ?`, `Un enfant paie $x - ${d}$ €, donc les $${e}$ enfants paient $${e}(x - ${d})$ €. Les $${a}$ adultes paient $${a}x$ €.\n\nLe prix total s'écrit donc $${a}x + ${e}(x - ${d})$. C'est aussi $${t}$ €.`, x];
},
() => {
const s = pick([1, -1]), a = rnd(2, 9), k = rnd(3, 6, [a]), x = rnd(2, 9) + (s < 0 ? a : 0), c = k * (x + s * a), op = s > 0 ? '+' : '-';
return [`On choisit un nombre $x$. On lui ${s > 0 ? 'ajoute' : 'soustrait'} $${a}$, puis on multiplie le résultat par $${k}$. On obtient $${c}$.`, `${k}(x ${op} ${a}) = ${c}`, [
[`${k}x ${op} ${a} = ${c}`, `Dans ton équation, on multiplie $x$ en premier. Dans l'énoncé, c'est le **résultat** de ${s > 0 ? 'l\'addition' : 'la soustraction'} qui est multiplié.`], [`x ${op} ${a} \\times ${k} = ${c}`, `La multiplication est prioritaire : dans ton équation, seul $${a}$ est multiplié par $${k}$.`],
[`${k}(x ${op} ${c}) = ${a}`, `Tu as échangé $${a}$ et le résultat du programme, $${c}$.`]
], `Après la première étape, on a $x ${op} ${a}$. C'est ce résultat, tout entier, qu'on multiplie.`, `Après la première étape, on a $x ${op} ${a}$. On multiplie ce résultat par $${k}$, donc on écrit des parenthèses : $${k}(x ${op} ${a})$.\n\nLe résultat du programme est aussi $${c}$.`, x];
},
() => {
const p = prenom(), k = rnd(2, 3), x = k === 2 ? rnd(8, 16) : rnd(6, 12), n = (k - 1) * x, mot = k === 2 ? 'le double' : 'le triple';
return [`${p.nom} a aujourd'hui $x$ ans. Dans $${n}$ ans, ${p.il} aura ${mot} de son âge actuel.`, `x + ${n} = ${k}x`, [
[`${k}(x + ${n}) = x`, `Dans ton équation, c'est l'âge actuel qui vaut ${mot} de l'autre. Lequel des deux âges est le plus grand ?`], [`x + ${n} = ${k}`, `À droite, il faut écrire un âge : ${mot} de $x$, et pas seulement $${k}$.`], [`${k}x + ${n} = x`, `Dans ton équation, on ajoute $${n}$ ans ${k === 2 ? 'au double' : 'au triple'} de l'âge actuel. Écris plutôt l'âge dans $${n}$ ans de deux façons.`]
], `Dans $${n}$ ans, ${p.nom} aura $x + ${n}$ ans. À quoi ce nombre est-il égal ?`, `Dans $${n}$ ans, ${p.nom} aura $x + ${n}$ ans. D'après l'énoncé, cet âge est ${mot} de l'âge actuel, soit $${k}x$.`, x];
},
() => {
const x = rnd(3, 12), d = rnd(2, 9), t = 4 * x + 2 * d;
return [`La largeur d'un rectangle est $x$ cm. Sa longueur mesure $${d}$ cm de plus. Son périmètre est $${t}$ cm.`, `2(x + x + ${d}) = ${t}`, [
[`x + x + ${d} = ${t}`, 'C\'est une largeur et une longueur, soit la moitié du tour du rectangle.'], [`x(x + ${d}) = ${t}`, 'Largeur fois longueur, c\'est l\'aire. L\'énoncé donne le périmètre.'], [`2x + x + ${d} = ${t}`, 'Dans ton équation, il y a deux largeurs, mais une seule longueur. Fais le tour du rectangle.']
], `La longueur est $x + ${d}$. Combien de côtés faut-il ajouter pour faire le tour ?`, `La longueur est $x + ${d}$. Une largeur et une longueur mesurent ensemble $x + x + ${d}$.\n\nLe périmètre est le double, soit $2(x + x + ${d})$. C'est aussi $${t}$ cm.`, x];
},
() => {
const a = rnd(1, 2), b = pick([0.15, 0.2, 0.25, 0.3]), e = pick([0.05, 0.1]), c = +(b + e).toFixed(2), x = Math.round(a / e), prix = (v) => v.toFixed(2).replace('.', '{,}');
return [`Avec la trottinette verte, on paie $${a}$ € pour la débloquer, puis $${prix(b)}$ € par minute. Avec la trottinette bleue, on paie $${prix(c)}$ € par minute, et rien d'autre. Pour un trajet de $x$ minutes, les deux prix sont égaux.`, `${a} + ${nb(b)}x = ${nb(c)}x`, [
[`${a} + ${nb(b)}x = ${nb(c)}`, 'À droite, c\'est le prix d\'une seule minute avec la bleue. Combien de minutes dure le trajet ?'], [`${nb(+(a + b).toFixed(2))}x = ${nb(c)}x`, `Avec ton équation, on paierait le déblocage, $${a}$ €, à chaque minute. On ne le paie qu'une fois.`], [`${a}x + ${nb(b)} = ${nb(c)}x`, 'Tu as échangé deux nombres. Lequel est payé une seule fois, au début du trajet ?']
], `Avec la verte, le trajet coûte $${a} + ${nb(b)}x$. Et avec la bleue ?`, `Avec la verte, le trajet coûte $${a} + ${nb(b)}x$ : $${a}$ € une fois, et $${prix(b)}$ € pour chaque minute. Avec la bleue, il coûte $${nb(c)}x$.\n\nCes deux prix sont égaux.`, x];
},
() => {
const [p, r] = prenoms(2), x = rnd(12, 30), d = rnd(2, 9), t = 2 * x - d;
return [`${p.nom} et ${r.nom} ont $${t}$ cartes en tout. ${r.nom} en a $${d}$ de moins ${p.que}. On note $x$ le nombre de cartes ${p.de}.`, `x + (x - ${d}) = ${t}`, [
[`x + (x + ${d}) = ${t}`, `Avec ton équation, ${r.nom} aurait plus de cartes ${p.que}. Relis l'énoncé.`], [`x - ${d} = ${t}`, `C'est seulement le nombre de cartes ${r.de}. Or $${t}$ est le nombre total de cartes.`], [`x + ${d} = ${t}`, `Avec ton équation, ${r.nom} aurait $${d}$ cartes. Or $${d}$ est l'écart entre les deux enfants.`]
], `${r.nom} a $x - ${d}$ cartes. À quoi la somme des deux nombres est-elle égale ?`, `${p.nom} a $x$ cartes et ${r.nom} en a $x - ${d}$. Ensemble, cela fait $x + (x - ${d})$ cartes. C'est aussi $${t}$.`, x];
}
];
const brut = (a, b) => `${a === 1 ? '' : a}x${b ? ` ${b < 0 ? '−' : '+'} ${Math.abs(b)}` : ''}`;
const isole = (a, b, c, d) => { const [k, n] = a > c ? [a - c, d - b] : [c - a, b - d]; return `${k === 1 ? '' : `$${k}x = ${nb(n)}$, donc `}$x = ${n / k}$`; };
const CACHEES = [
() => {
const [a, c, x, b] = cherche(() => [rnd(2, 5), rnd(1, 4), rnd(2, 9), rnd(-9, 9)], ([u, v, y, w]) => u > v && w && u * y + w > 6 && u * y + w - v * y && Math.abs(u * y + w - v * y) < 30), d = a * x + b - c * x, [h, i] = melange([[a, b], [c, d]]), juste = a * x + b;
return { figure: fig(`Rectangle ABCD. AB : ${brut(...h)}. DC : ${brut(...i)}.`, rect(0, 0, 220, 84, { fond: C.bleu, f: 0.12, c: C.bleu, w: 2.2 }) + droit([0, 0], [220, 0], [0, 84]) + droit([220, 84], [220, 0], [0, 84]) + T(110, -9, brut(...h)) + T(110, 102, brut(...i)) + T(-11, -3, 'A', { g: 700 }) + T(231, -3, 'B', { g: 700 }) + T(231, 98, 'C', { g: 700 }) + T(-11, 98, 'D', { g: 700 })),
intro: '$ABCD$ est un rectangle. Les longueurs sont en centimètres.', demande: 'Calculer la longueur $AB$, en cm.', x, juste, indice: 'Quelle propriété des côtés d\'un rectangle peut-on utiliser ?', equation: `${poly(h)} = ${poly(i)}`, pourquoi: 'Les côtés opposés d\'un rectangle ont la même longueur, donc $AB = DC$.', suite: isole(...h, ...i), fin: `$AB = ${h[0] === 1 ? x : `${h[0]} \\times ${x}`} ${plus(h[1])} = ${juste}$ cm. On vérifie : $DC = ${i[0] === 1 ? x : `${i[0]} \\times ${x}`} ${plus(i[1])} = ${juste}$ cm`, plusieurs: [] };
},
() => {
const [a, c, x, b] = cherche(() => [rnd(2, 5), rnd(1, 4), rnd(2, 9), rnd(-9, 9)], ([u, v, y, w]) => u > v && w && u * y + w > 6 && u * y + w - v * y && Math.abs(u * y + w - v * y) < 30), d = a * x + b - c * x, [h, i] = melange([[a, b], [c, d]]), juste = a * x + b, A = [110, 0], B = [20, 128], D = [200, 128];
return { figure: fig(`Triangle ABC. AB : ${brut(...h)}. AC : ${brut(...i)}. Codage : AB = AC.`, polygone([A, B, D], { fond: C.bleu, f: 0.12, c: C.bleu, w: 2.2 }) + code(A, B, 2) + code(A, D, 2) + cote(A, B, brut(...h), D) + cote(A, D, brut(...i), B) + nom(A, 'A', [110, 90]) + nom(B, 'B', [110, 60]) + nom(D, 'C', [110, 60])),
intro: 'Les longueurs sont en centimètres.', demande: 'Calculer la longueur $AB$, en cm.', x, juste, indice: 'Que veulent dire les petits traits rouges sur la figure ?', equation: `${poly(h)} = ${poly(i)}`, pourquoi: 'Le codage indique que $AB = AC$ : le triangle est isocèle en $A$.', suite: isole(...h, ...i), fin: `$AB = ${h[0] === 1 ? x : `${h[0]} \\times ${x}`} ${plus(h[1])} = ${juste}$ cm. On vérifie : $AC = ${i[0] === 1 ? x : `${i[0]} \\times ${x}`} ${plus(i[1])} = ${juste}$ cm`, plusieurs: [] };
},
() => {
const R = Math.PI / 180, [l, x] = cherche(() => { const m = pick([[[1, 0], [2, 0], [1, 5 * rnd(2, 10)]], [[1, 0], [3, 0], [1, 5 * rnd(2, 8)]], [[1, 0], [1, 5 * rnd(2, 6)], [1, 5 * rnd(7, 12)]], [[1, 0], [2, 0], [2, 5 * rnd(2, 8)]], [[1, 0], [2, 0], [3, 0]]]), n = m.reduce((r, p) => r + p[0], 0); return [melange(m), (180 - m.reduce((r, p) => r + p[1], 0)) / n]; }, ([m, y]) => { const v = m.map(([p, q]) => p * y + q), H = 210 * Math.sin(v[0] * R) * Math.sin(v[1] * R) / Math.sin(v[2] * R); return y % 1 === 0 && v.every((w) => w > 27 && w < 106) && H > 80 && H < 190; });
const v = l.map(([p, q]) => p * x + q), k = pick([0, 1, 2].filter((j) => l[j][0] > 1 || l[j][1])), H = 210 * Math.sin(v[0] * R) * Math.sin(v[1] * R) / Math.sin(v[2] * R), A = [0, H], B = [210, H], D = [H / Math.tan(v[0] * R), 0], S = [[A, B, D], [B, A, D], [D, A, B]], n = l.reduce((r, p) => r + p[0], 0), c = l.reduce((r, p) => r + p[1], 0), juste = v[k], e = poly(l[k]), autre = (360 - c) / n;
return { figure: fig(`Triangle ABC. Angle A : ${brut(...l[0])}. Angle B : ${brut(...l[1])}. Angle C : ${brut(...l[2])}.`, polygone([A, B, D], { fond: C.bleu, f: 0.12, c: C.bleu, w: 2.2 }) + S.map((q, j) => angle(...q, brut(...l[j]), { r: 26 })).join('') + ['A', 'B', 'C'].map((t, j) => nom(S[j][0], t, [(A[0] + B[0] + D[0]) / 3, 2 * H / 3])).join('')),
intro: 'Les angles du triangle sont en degrés.', demande: `Calculer la mesure de l'angle $\\widehat{${'ABC'[k]}}$, en degrés.`, x, juste, indice: 'Que sait-on de la somme des trois angles d\'un triangle ?', equation: `${l.map((p) => (p[1] ? `(${poly(p)})` : poly(p))).join(' + ')} = 180`, pourquoi: 'La somme des angles d\'un triangle est égale à $180^\\circ$.', suite: `$${n}x${c ? ` + ${c} = 180$, donc $${n}x = ${180 - c}$ et ` : ' = 180$, donc '}$x = ${x}$`, fin: `$\\widehat{${'ABC'[k]}} = ${l[k][0] > 1 ? `${l[k][0]} \\times ` : ''}${x}${l[k][1] ? ` + ${l[k][1]}` : ''} = ${juste}^\\circ$. On vérifie : $${v.join(' + ')} = 180$`,
plusieurs: [autre % 1 ? null : { a: String(l[k][0] * autre + l[k][1]), m: 'Tu as pris $360^\\circ$ : c\'est la somme des angles d\'un quadrilatère, pas d\'un triangle.' }] };
},
() => {
const [a, c, x, b, d] = cherche(() => [rnd(1, 4), rnd(1, 4), rnd(2, 9), rnd(1, 9), rnd(-5, 9)], ([u, v, y, w, z]) => u !== v && z && w !== z && v * y + z > 4 && u * y + w !== v * y + z), n = a * x + b + c * x + d, k = rnd(0, 1), [p, q] = [[a, b], [c, d]], z = k ? q : p, juste = z[0] * x + z[1], u = 260 / n, m = (a * x + b) * u, egal = (d - b) / (a - c);
return { figure: fig(`Segment [AB] de longueur ${n}. M est entre A et B. AM : ${brut(...p)}. MB : ${brut(...q)}.`, L(0, 0, 260, 0, { w: 2.4 }) + [0, m, 260].map((y) => L(y, -7, y, 7)).join('') + T(m / 2, -12, brut(...p)) + T((m + 260) / 2, -12, brut(...q)) + T(0, 24, 'A', { g: 700 }) + T(m, 24, 'M', { g: 700 }) + T(260, 24, 'B', { g: 700 }) + fleche([112, 38], [2, 38], { c: C.gris, w: 1.5 }) + fleche([148, 38], [258, 38], { c: C.gris, w: 1.5 }) + T(130, 43, String(n))),
intro: 'Le point $M$ est sur le segment $[AB]$. Les longueurs sont en centimètres.', demande: `Calculer la longueur $${k ? 'MB' : 'AM'}$, en cm.`, x, juste, indice: 'Comment trouver la longueur $AB$ avec celles des deux morceaux ?', equation: `(${poly(p)}) + (${poly(q)}) = ${n}`, pourquoi: '$M$ est sur le segment $[AB]$, donc $AM + MB = AB$.', suite: `$${poly([a + c, b + d])} = ${n}$, donc ${b + d ? `$${a + c}x = ${n - b - d}$ et ` : ''}$x = ${x}$`, fin: `$${k ? 'MB' : 'AM'} = ${z[0] > 1 ? `${z[0]} \\times ` : ''}${x} ${plus(z[1])} = ${juste}$ cm. On vérifie : $${a * x + b} + ${c * x + d} = ${n}$`,
plusieurs: [egal > 0 && egal % 1 === 0 ? { a: String(a * egal + b), m: 'Tu as écrit $AM = MB$. Rien ne dit que $M$ est au milieu du segment.' } : null, { a: String(n - juste), m: `C'est la longueur de l'autre morceau, $${k ? 'AM' : 'MB'}$. Relis la question.` }] };
}
];
const EVOLUTIONS = [
() => { const [t, u, w, v] = cherche(() => [rnd(2, 6), rnd(2, 5), rnd(1, 4), rnd(3, 9)], ([i, j, k, l]) => j > k && l !== i), a = v + u * t, b = v + w * t; return { t, v, A: [a, -u], B: [b, -w], texte: `Deux bougies sont allumées en même temps. La bleue mesure $${a}$ cm et perd $${u}$ cm par heure. La rouge mesure $${b}$ cm et perd $${w}$ cm par heure.`, duree: 'Au bout de combien d\'heures ont-elles la même hauteur ?', valeur: 'Au moment où elles ont la même hauteur, combien mesure chaque bougie, en centimètres ?', unite: 'heures', u: 'cm', quoi: 'la hauteur commune', dit: ['la bougie bleue mesure', 'la rouge mesure'] }; },
() => { const [t, u, w, v] = cherche(() => [rnd(4, 12), 5 * rnd(2, 6), 5 * rnd(1, 4), 10 * rnd(8, 20)], ([i, j, k, l]) => l - k * i >= 20 && j !== k), a = v + u * t, b = v - w * t; return { t, v, A: [a, -u], B: [b, w], texte: `La cuve A contient $${a}$ L d'eau, et on en retire $${u}$ L par minute. Au même moment, la cuve B contient $${b}$ L d'eau, et on y verse $${w}$ L par minute.`, duree: 'Au bout de combien de minutes contiennent-elles autant d\'eau ?', valeur: 'Au moment où elles contiennent autant d\'eau, combien de litres y a-t-il dans chaque cuve ?', unite: 'minutes', u: 'L', quoi: 'la quantité d\'eau commune', dit: ['la cuve A contient', 'la cuve B contient'] }; },
() => { const [p, r] = prenoms(2), [t, u, w, v] = cherche(() => [rnd(4, 12), rnd(6, 12), rnd(2, 5), rnd(80, 180)], ([i, j, , l]) => l - j * i >= 10), a = v - u * t, b = v - w * t, eux = p.il === 'elle' && r.il === 'elle' ? 'elles' : 'ils'; return { t, v, A: [a, u], B: [b, w], texte: `${p.nom} a $${a}$ € et met de côté $${u}$ € par semaine. ${r.nom} a $${b}$ € et met de côté $${w}$ € par semaine.`, duree: `Au bout de combien de semaines auront-${eux} la même somme ?`, valeur: 'Au moment où les deux sommes seront égales, à combien d\'euros s\'élèveront-elles ?', unite: 'semaines', u: '€', quoi: 'la somme commune', dit: [`${p.nom} a`, `${r.nom} a`] }; },
() => { const [t, u, w, v] = cherche(() => [rnd(4, 11), 10 * rnd(8, 16), 10 * rnd(8, 16), 50 * rnd(26, 38)], ([i, j, k, l]) => l - k * i >= 400 && j !== k), a = v + u * t, b = v - w * t; return { t, v, A: [a, -u], B: [b, w], texte: `Une cabine de téléphérique part du sommet, à $${nb(a)}$ m d'altitude, et descend de $${u}$ m par minute. Au même moment, une autre part de la vallée, à $${nb(b)}$ m, et monte de $${w}$ m par minute.`, duree: 'Au bout de combien de minutes se croisent-elles ?', valeur: 'À quelle altitude, en mètres, se croisent-elles ?', unite: 'minutes', u: 'm', quoi: 'l\'altitude commune', dit: ['l\'altitude de la première est', 'celle de la seconde est'] }; }
];
const VERDICTS = { juste: 'Elle est juste, et toutes les solutions sont trouvées.', incomplete: 'Elle est incomplète : ce qui est trouvé convient, mais il manque une solution.', fausse: 'Elle est fausse : au moins un nombre trouvé n\'est pas solution.' };
const COPIES = [
() => { const a = rnd(2, 12); return [`x^2 = ${a}x`, ['Je divise les deux membres par $x$.', `J'obtiens $x = ${a}$. La solution est $${a}$.`], 'incomplete', 0, a, `$${a}$ est bien solution. Mais $0$ aussi : $0^2 = 0$ et $${a} \\times 0 = 0$. On n'a pas le droit de diviser par $x$, car $x$ peut valoir $0$.\n\nIl fallait écrire $x^2 - ${a}x = 0$, puis $x(x - ${a}) = 0$ : les solutions sont $0$ et $${a}$.`]; },
() => { const k = rnd(3, 12); return [`x^2 = ${k * k}`, [`Je sais que $${k}^2 = ${k * k}$.`, `La solution est $${k}$.`], 'incomplete', -k, k, `$${k}$ est bien solution. Mais $-${k}$ aussi, car $(-${k})^2 = ${k * k}$. Deux nombres opposés ont le même carré : les solutions sont $-${k}$ et $${k}$.`]; },
() => { const a = rnd(2, 9); return [`x(x + ${a}) = 0`, ['Je divise les deux membres par $x$.', `J'obtiens $x + ${a} = 0$. La solution est $-${a}$.`], 'incomplete', 0, -a, `$-${a}$ est bien solution. Mais $0$ aussi : $0 \\times (0 + ${a}) = 0$. On n'a pas le droit de diviser par $x$, car $x$ peut valoir $0$.\n\nC'est un produit nul : soit $x = 0$, soit $x + ${a} = 0$. Les solutions sont $-${a}$ et $0$.`]; },
() => { const [a, b, c] = cherche(() => [rnd(1, 7), rnd(1, 7), rnd(2, 12)], ([u, v, w]) => u !== v && w !== u + v + 1 && w !== v); return [`(x - ${a})(x + ${b}) = ${c}`, [`Soit $x - ${a} = ${c}$, soit $x + ${b} = ${c}$.`, `Les solutions sont $${a + c}$ et $${c - b}$.`], 'fausse', a + c, null, `On teste $${a + c}$ dans le premier membre :\n$$(${a + c} - ${a})(${a + c} + ${b}) = ${c} \\times ${a + b + c} = ${c * (a + b + c)}$$\n\nLe second membre est $${c}$ : ce nombre n'est pas solution.\n\nLa propriété du produit nul demande un second membre égal à $0$.`]; },
() => { const [a, b] = tire([2, 3, 4, 5, 6, 7, 8, 9], 2); return [`(x - ${a})(x + ${b}) = 0`, ['Un produit est nul si et seulement si l\'un au moins de ses facteurs est nul.', `Les solutions sont $${a}$ et $${b}$.`], 'fausse', b, null, `On teste $${b}$ dans le premier membre :\n$$(${b} - ${a})(${b} + ${b}) = ${b - a} \\times ${2 * b} = ${(b - a) * 2 * b}$$\n\nLe second membre est $0$ : ce nombre n'est pas solution.\n\n$x + ${b} = 0$ donne $x = -${b}$ : les solutions sont $-${b}$ et $${a}$.`]; },
() => { const k = rnd(2, 12); return [`x^2 = -${k * k}`, [`Je sais que $${k}^2 = ${k * k}$.`, `Les solutions sont $-${k}$ et $${k}$.`], 'fausse', -k, null, `On teste $-${k}$. On trouve $(-${k})^2 = ${k * k}$, et non $-${k * k}$. Ce nombre n'est pas solution, et $${k}$ non plus.\n\nUn carré n'est jamais négatif : l'équation n'a aucune solution.`]; },
() => { const a = rnd(2, 9), k = rnd(2, 4), b = k * rnd(1, 5); return [`(x - ${a})(${k}x + ${b}) = 0`, ['Un produit est nul si et seulement si l\'un au moins de ses facteurs est nul.', `Soit $x - ${a} = 0$, soit $${k}x + ${b} = 0$.`, `Les solutions sont $${a}$ et $-${b / k}$.`], 'juste', a, 'Un produit de deux facteurs est nul dans deux cas seulement, et les deux sont étudiés.', `$x - ${a} = 0$ donne $x = ${a}$. $${k}x + ${b} = 0$ donne $${k}x = -${b}$, donc $x = -${b / k}$.\n\nChaque facteur a été étudié : il n'y a pas d'autre solution.`]; },
() => { const a = rnd(2, 12); return [`(x + ${a})^2 = 0`, ['Le seul nombre dont le carré est $0$, c\'est $0$.', `Donc $x + ${a} = 0$. La solution est $-${a}$.`], 'juste', -a, 'Un carré est nul dans un seul cas : quand le nombre élevé au carré est nul.', `$(x + ${a})^2 = (x + ${a})(x + ${a})$ : les deux facteurs sont les mêmes. Ils sont nuls ensemble, pour $x = -${a}$.\n\nIl n'y a donc qu'une solution.`]; },
() => { const k = rnd(2, 12); return [`x^2 + ${k * k} = 0`, [`L'équation s'écrit $x^2 = -${k * k}$.`, 'Un carré n\'est jamais négatif : il n\'y a pas de solution.'], 'juste', null, 'Un carré n\'est jamais négatif : aucun nombre, positif ou négatif, ne peut convenir.', `On soustrait $${k * k}$ aux deux membres : $x^2 = -${k * k}$. Or le carré d'un nombre est toujours positif ou nul.\n\nL'équation n'a donc aucune solution, et la copie le dit.`]; }
];
const anciennes = (q, o) => {
const s = q.statement, n = o.nombres(s), t = q.title, F = (a, b) => o.fraction(a, b), duo = (u, v) => `(${[u, v].sort((x, y) => valeur(x) - valeur(y)).join(';')})`;
switch (t) {
case 'Mettre en équation : nombre mystère': {
const [a, b] = n, c = +s.match(/obtiens (-?\d+)/)[1], g = /ajoute/.test(s) ? 1 : -1;
return [{ a: F(c + g * b, a), m: 'Pour défaire la dernière opération du programme, il faut faire l\'opération contraire. Tu as refait la même.' }, { a: String(c - g * b), m: `C'est le résultat juste après la multiplication. Il reste à défaire « multiplier par $${a}$ ».` },
{ a: String(a * c + g * b), m: `Tu as appliqué le programme à $${c}$. Or $${c}$ est le résultat final, pas le nombre de départ.` }, { a: F(c - g * a * b, a), m: 'On remonte le programme en partant de la fin : on défait d\'abord la dernière opération, puis la multiplication.' }];
}
case 'Tester si un nombre est solution d\'une équation': return q.fautes ? [] : [{ a: q.answer === 'oui' ? 'non' : 'oui', m: `Remplace $x$ par $${n[0]}$ dans chaque membre, avec des parenthèses si le nombre est négatif. Trouves-tu deux fois le même résultat ?` }];
case 'Nombre de solutions de $x^2 = a$': {
if (q.fautes) return [];
const a = { 2: 1, 1: 0, 0: -1 }[q.answer], SIGNE = 'Isole $x^2$ s\'il le faut, puis regarde le nombre obtenu en face. Un carré peut-il être égal à ce nombre ?';
if (/x\^2 [+-]/.test(q.statement)) return ['0', '1', '2'].filter((u) => u !== q.answer).map((u) => ({ a: u, m: 'Isole d\'abord $x^2$, en faisant la même opération dans les deux membres. Combien de nombres ont pour carré le résultat obtenu ?' }));
return a > 0 ? [{ a: '1', m: 'Pense aussi aux nombres négatifs : que peut-on dire des carrés de deux nombres opposés ?' }, { a: '0', m: 'Un nombre positif est toujours le carré de quelque chose, même si ce n\'est pas le carré d\'un entier.' }]
: a ? ['1', '2'].map((u) => ({ a: u, m: SIGNE })) : [{ a: '2', m: 'D\'habitude, on trouve un nombre et son opposé. Mais quel est l\'opposé de zéro ?' }, { a: '0', m: 'Cherche un nombre qui, multiplié par lui-même, donne zéro.' }];
}
case 'Équation avec opposé $-x = a$': return [{ a: String(n[n.length - 1]), m: 'Ce nombre est la valeur de $-x$, l\'opposé de $x$. On demande celle de $x$.' }];
case 'Équation avec quotient $\\frac{x}{a} + b = c$': {
const [, a, g, b, c] = s.match(/\{x\}\{(\d+)\} ([+-]) (\d+) = (-?\d+)/), B = +(g + b);
return [{ a: String(a * (+c + B)), m: 'Pour isoler le quotient, on fait l\'opération contraire dans les deux membres. Vérifie ce premier calcul.' }, { a: String(c - B), m: `C'est la valeur de $\\frac{x}{${a}}$. Il reste à trouver $x$.` },
{ a: F(c - B, +a), m: `$\\frac{x}{${a}}$, c'est $x$ divisé par $${a}$. Pour retrouver $x$, on fait l'opération contraire.` }, { a: String(a * c - B), m: `En multipliant les deux membres par $${a}$, il faut multiplier **tous** les termes, pas seulement le quotient.` }];
}
case 'Mettre en équation : âges': { const [a, S] = n; return [{ a: F(S + a, 2), m: 'C\'est l\'âge du père. On demande celui de la fille.' }, { a: String(S - a), m: 'C\'est le double de l\'âge de la fille : une fois l\'écart enlevé, il reste deux âges égaux.' }, { a: F(S, 2), m: 'Tu as partagé la somme en deux parts égales. Or les deux âges sont différents.' }]; }
case 'Mettre en équation : périmètre d\'un rectangle': {
const [a, P] = n;
return [{ a: F(P + 2 * a, 4), m: 'C\'est la longueur du rectangle. On demande sa largeur.' }, { a: F(P - a, 2), m: 'Tu as compté une seule largeur et une seule longueur. Fais le tour complet du rectangle.' }, { a: F(P - a, 4), m: 'Le rectangle a deux longueurs : combien de fois faut-il compter l\'écart avec la largeur ?' }, { a: F(P, 4), m: 'Tu as partagé le périmètre en quatre côtés égaux. Ce serait vrai pour un carré.' }];
}
case 'Solution positive de l\'équation $x^2 = a$': { const a = n[n.length - 1]; return [{ a: String(-Math.sqrt(a)), m: 'Ce nombre est bien solution de l\'équation, mais l\'énoncé demande la solution positive.' }, { a: F(a, 2), m: `Tu as pris la moitié de $${a}$. Cherche plutôt un nombre qui, multiplié par lui-même, donne $${a}$.` }]; }
case 'Équation produit nul (niveau 1)': {
const [a, b] = [...s.matchAll(/x ([+-]) (\d+)/g)].map((m) => +(m[1] + m[2]));
return a + b ? [{ a: duo(a, b), m: `Vérifie avec un facteur : que vaut $x ${plus(a)}$ quand on remplace $x$ par $${a}$ ? Il faut trouver $0$.` }] : [];
}
case 'Équation produit nul (coefficients quelconques)': {
const [[a, b], [c, d]] = [...s.matchAll(/\(([^()]*x[^()]*)\)/g)].map((m) => membre(m[1])), k = [...new Set([a, c])].filter((u) => u !== 1);
return b && d ? [{ a: duo(-b, -d), m: `Il reste une division : tu as trouvé ${k.length > 1 ? 'les valeurs' : 'la valeur'} de ${k.map((u) => `$${u}x$`).join(' et de ')}, pas celle${k.length > 1 ? 's' : ''} de $x$.` }, { a: duo(F(-a, b), F(-c, d)), m: 'Tu as inversé les deux quotients : on divise par le nombre qui multiplie $x$.' },
{ a: duo(F(b, a), F(d, c)), m: 'Remplace $x$ par un de tes nombres dans l\'équation de départ : un des facteurs doit valoir $0$. Revois les signes.' }] : [];
}
case 'Équation avec des quotients': {
const [[g, m], [h, p]] = [...s.matchAll(/frac\{([^{}]*)\}\{(\d+)\}/g)].map((u) => [membre(u[1]), +u[2]]), f = (a, b, c, d) => (a === c ? null : F(d - b, a - c));
return [{ a: f(g[0], g[1], h[0], h[1]), m: 'Tu as supprimé les dénominateurs, mais ils sont différents. Multiplie d\'abord les deux membres par un même nombre.' }, { a: f(m * g[0], m * g[1], p * h[0], p * h[1]), m: 'Dans un produit en croix, chaque numérateur est multiplié par le dénominateur de l\'**autre** membre.' },
{ a: f(p * g[0], g[1], m * h[0], h[1]), m: 'Quand on multiplie un numérateur, on multiplie tous ses termes. Écris-le entre parenthèses.' }];
}
case 'Problème : comparer deux tarifs': { const [a, p, r] = n, u = /entrée/.test(s) ? 'entrée' : 'séance'; return [{ a: F(a * r, r - p), m: `C'est le prix à payer quand les deux tarifs sont égaux. On demande le nombre ${u === 'entrée' ? 'd\'' : 'de '}${u}s.` }, { a: F(a, r + p), m: `Les deux prix d'une ${u} s'ajoutent dans ton calcul. Écris plutôt le prix de $x$ ${u}s avec chaque tarif.` }, { a: F(a, r), m: `Avec le tarif A, on paie aussi chaque ${u}, en plus de l'abonnement.` }, { a: F(a, p), m: `Tu n'as utilisé que le tarif A. Écris aussi le prix de $x$ ${u}s avec le tarif B.` }]; }
case 'Équation produit nul $(ax - b)(x + c) = 0$': {
const [a, , c] = n;
return [{ a: /^x = 0 /, m: 'Remplace $x$ par $0$ : aucun des deux facteurs ne vaut $0$.' }, { a: /^x = -/, m: `Vérifie avec le second facteur : que vaut $x + ${c}$ quand on remplace $x$ par $${c}$ ? Il faut trouver $0$.` }, { a: /^x = \d+ et/, m: `Le premier nombre est la valeur de $${a}x$, pas celle de $x$ : il reste une division.` }];
}
case 'Comparer deux méthodes': { const [a, b] = [n[0], Math.sqrt(n[2])]; return [{ a: String(b), m: 'Cette valeur est déjà écrite dans la seconde équation. Quel autre nombre a le même carré ?' }, { a: String(a - b), m: `C'est une solution de l'équation. Ici, on cherche la valeur de $x - ${a}$.` }]; }
case 'Trouver l\'erreur : équation avec parenthèses': case 'Trouver l\'erreur : dernière étape d\'une équation': {
const juste = s.match(/\*\*Ligne/g).map((_, i) => i + 1).filter((i) => i !== +q.answer);
return juste.map((i) => ({ a: String(i), m: i === 1 ? 'Cette ligne recopie l\'équation, sans rien changer. Compare plutôt chaque ligne avec la précédente.' : i > +q.answer ? 'Le calcul fait sur cette ligne est juste : elle découle bien de la précédente. L\'erreur est donc plus haut.'
: /dernière/.test(t) ? 'Sur cette ligne, la même opération est bien faite aux deux membres. Continue ta lecture.' : 'Sur cette ligne, la parenthèse est bien développée. Continue ta lecture.' }));
}
case 'Défi : équation qui se ramène au premier degré': { const [a, b, c] = [...s.matchAll(/x ([+-]) (\d+)/g)].map((m) => +(m[1] + m[2])); return b + c ? [{ a: F(a * a - b * c, b + c), m: `As-tu développé $(x ${plus(a)})^2$ en entier ? Écris $(x ${plus(a)})(x ${plus(a)})$, puis utilise la double distributivité.` }] : []; }
case 'Défi : équation $(ax + b)^2 = k$': { const [, e, k] = s.match(/\((.*?)\)\^2 = (\d+)/), [a, b] = membre(e), r = Math.sqrt(k); return [[r - b, a], [-r - b, a]].map(([u, v]) => ({ a: duo(F(u, v), F(-u, v)), m: `Ce sont les deux valeurs de $${e}$ qui sont opposées, pas les deux valeurs de $x$.` })); }
case 'Défi : deux figures de même aire': { const [A, B] = [...s.matchAll(/\(x \+ (\d+)\)/g)].map((m) => +m[1]); return [{ a: F(B * B, A), m: `As-tu développé $(x + ${B})^2$ en entier ? Écris $(x + ${B})(x + ${B})$, puis utilise la double distributivité.` }, { a: F(B * (A - B), A - 2 * B), m: 'C\'est le côté du carré. On demande la valeur de $x$.' }]; }
}
const par = s.match(/(\d+)\(x \+ (\d+)\)/), e = /quation|Corriger/.test(t) && !q.options && s.replace(/(\d+)\(x \+ (\d+)\)/g, (_, u, v) => `${u}x + ${u * v}`).match(/\$([-+\dx ]*x[-+\dx ]*)=([-+\dx ]*)\$/);
if (!e) return [];
const [a, b] = membre(e[1]), [c, d] = membre(e[2]), k = a - c, r = d - b, kx = poly([k, 0]), f = (u, v) => (v ? F(u, v) : null), dit = (u, avec, sans) => (Math.abs(u) === Math.abs(valeur(q.answer)) ? sans : avec);
if (!k) return [];
return [
par ? { a: f(d - par[2], k), m: `Dans $${par[0]}$, le nombre $${par[1]}$ multiplie **chaque** terme de la parenthèse. Reprends le développement.` } : null,
b ? { a: k < 0 ? [f(d + b, k), f(d + b, -k)] : f(d + b, k), m: dit(b, b > 0 ? `Pour enlever $+ ${b}$ du premier membre, on **soustrait** $${b}$ aux deux membres.` : `Pour enlever $- ${-b}$ du premier membre, on **ajoute** $${-b}$ aux deux membres.`, 'Pour enlever le nombre seul du premier membre, on fait l\'opération contraire dans les deux membres.') } : null,
c ? { a: f(r, a + c), m: 'Le terme en $x$ de droite est passé à gauche sans changer de signe. Pour l\'enlever à droite, on fait l\'opération contraire dans les deux membres.' } : null,
k === -1 ? { a: String(r), m: 'C\'est la valeur de $-x$, l\'opposé de $x$. Il reste une étape.' } : k !== 1 ? { a: String(r), m: 'C\'est la valeur de tout le terme en $x$, pas celle de $x$ : il reste une division.' } : null,
k !== 1 && k !== -1 ? { a: String(r - k), m: dit(k, `$${kx}$ est un produit. Pour retrouver $x$, on divise par $${k}$ : on ne fait ni addition ni soustraction.`, 'Le terme en $x$ est un produit. Pour retrouver $x$, on divise par le nombre qui le multiplie.') } : null,
k < -1 ? { a: F(r, -k), m: dit(k, `C'est $${kx}$ qui est connu : on divise par $${k}$, et pas par $${-k}$.`, 'Le nombre qui multiplie $x$ est négatif : on divise par ce nombre, avec son signe.') } : null, !b && !c && k > 1 ? { a: String(d * k), m: `$${kx}$, c'est $${k}$ fois $x$. Pour retrouver $x$, on fait l'opération contraire de la multiplication.` } : null
];
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_N4(q, o) {
if (q.fautes && /deux figures de même aire/.test(q.title)) return [];
const v = (f) => [].concat(f.a).map((a) => (/^[-\d/]+$/.test(a) ? valeur(a) : String(a))), l = anciennes(q, o).filter((f) => f && f.a && !v(f).includes(v({ a: q.answer })[0]));
return l.filter((f) => !l.some((g) => g.m !== f.m && v(g).some((a) => v(f).includes(a))));
},
familles_N4() {
return {
1: [
() => {
const [texte, bon, objet, connus, suite] = pick(PROBLEMES)();
return qcm({
title: 'Choisir l\'inconnue d\'un problème', skill: 'Choisir l\'inconnue', statement: `${texte}\n\nOn veut résoudre ce problème avec une équation. Par quelle phrase commencer ?`,
bon: `On note $x$ ${bon}.`, faux: [[`On note $x$ ${objet}.`, `$x$ doit désigner un nombre. « ${maj(objet)} », est-ce un prix, une longueur, un âge, une quantité ? Il faut le dire.`], ...connus.map(([s, v]) => [`On note $x$ ${s}.`, `L'énoncé donne déjà ce nombre : ${v}. L'inconnue est un nombre qu'on cherche.`])],
hint1: 'Une lettre désigne un **nombre**, et un nombre qu\'on ne connaît pas encore.', hint2: 'Écarte ce qui n\'est pas un nombre, puis les nombres écrits dans l\'énoncé.',
solution: `$x$ doit être un nombre, et « ${objet} » n'en est pas un. ${maj(connus.map((c) => c[0].replace(/, en .*/, '')).join(' et '))} sont déjà donnés : ${connus.map((c) => c[1]).join(' et ')}.\n\nOn note donc $x$ ${bon}. ${suite}`
});
},
() => {
const [texte, juste, fautes, dix, corrige] = pick(QUANTITES)();
return exo({
title: 'Écrire une quantité avec la lettre $x$', skill: 'Exprimer une quantité en fonction de x', placeholder: 'Une expression avec x', answerType: 'developpement',
statement: `${texte}\n\n*Écrire une expression développée et réduite.*`, answer: juste,
hint1: 'Remplace d\'abord $x$ par un nombre facile, comme $10$. Quel calcul fais-tu ?', hint2: `Si $x$ valait $10$, on calculerait $${dix}$. Garde le même calcul, avec $x$.`,
solution: corrige, fautes: erreurs(juste, fautes)
});
},
() => {
const deux = rnd(0, 1), [k, b, x] = cherche(() => [rnd(2, 4), rnd(2, 12), rnd(2, 12)], ([i, j, v]) => j !== v && (!deux || (i > 2 && `${i} ${j} ${v}` !== '3 2 4')) && Math.min(j, v) * 300 / (i * v + j) >= 22), t = k * x + b, bas = deux ? t - x : t, n = k - deux;
const l = [Array(k).fill([x, 'x']).concat([[b, String(b)]]), (deux ? [[x, 'x']] : []).concat([[bas, String(bas)]])], dit = (p) => (p.length > 1 ? `${p.slice(0, -1).map((y) => y[1]).join(', ')} et ${p[p.length - 1][1]}` : p[0][1]);
return exo({
title: 'Lire une équation sur deux barres', skill: 'Résoudre une équation avec un schéma en barres', placeholder: 'Un nombre',
statement: `Les deux barres ont la même longueur.${schema(`Deux barres de même longueur. En haut : ${dit(l[0])}. En bas : ${dit(l[1])}.`, l.map((parts) => ({ parts })), 300)}Trouver la valeur de $x$.`, answer: String(x),
hint1: 'Enlève aux deux barres ce qu\'elles ont en commun : elles restent de même longueur.', hint2: `${deux ? `En enlevant $x$ à chaque barre, on obtient $${n}x + ${b} = ${bas}$.` : `La figure dit que $${k}x + ${b} = ${t}$.`} Enlève ensuite $${b}$ à chaque barre.`,
solution: `Les barres ont la même longueur, donc $${k}x + ${b} = ${deux ? `x + ${bas}` : t}$.\n\n${deux ? `On enlève $x$ à chaque barre, il reste $${n}x + ${b} = ${bas}$.\n\n` : ''}On enlève $${b}$ à chaque barre, il reste $${n}x = ${bas - b}$.\n\nOn partage en $${n}$ parts égales, donc $x = ${x}$. On vérifie : en haut, $${k} \\times ${x} + ${b} = ${t}$${deux ? ` ; en bas, $${x} + ${bas} = ${t}$` : ''}.`,
fautes: erreurs(x, [
deux && { a: rep(bas - b, k), m: 'Il y a aussi un $x$ sur la barre du bas. Enlève un $x$ à chaque barre avant de partager.' },
{ a: String(bas - b), m: `C'est la longueur de plusieurs morceaux $x$ réunis. Combien y en a-t-il ? Combien mesure un seul ?` },
{ a: rep(bas, n), m: `Tu as partagé avant d'enlever le morceau de longueur $${b}$. Enlève-le d'abord aux deux barres.` },
{ a: rep(bas + b, n), m: `Tu as ajouté $${b}$. Pour ne garder que des $x$, on enlève $${b}$ aux deux barres.` }
])
});
}
],
2: [
() => {
const [texte, bon, faux, indice, corrige, x] = pick(TRADUCTIONS)();
return qcm({
title: 'Quelle équation traduit ce problème ?', skill: 'Mettre un problème en équation', statement: `${texte}\n\nQuelle équation traduit ce problème ?`,
bon: `$${bon}$`, faux: melange(faux).map(([e, m]) => [`$${e}$`, m]), hint1: 'Quelle quantité de l\'énoncé peut-on écrire de deux façons ?', hint2: indice,
solution: `${corrige}\n\nL'équation est $${bon}$. Sa solution est $x = ${x}$.`
});
},
() => {
const P = prenoms(3), [i, texte, unite, question] = pick([[0, (t) => `se partagent $${t}$ €.`, ' €', (p) => `Combien d'euros reçoit ${p.nom} ?`], [1, (t) => `ont ramassé $${t}$ coquillages en tout.`, '', (p) => `Combien de coquillages ${p.nom} a-t-${p.il} ramassés ?`], [2, (t) => `ont lu $${t}$ pages en tout.`, '', (p) => `Combien de pages ${p.nom} a-t-${p.il} lues ?`], [3, (t) => `ont marqué $${t}$ points en tout.`, '', (p) => `Combien de points ${p.nom} a-t-${p.il} marqués ?`]]);
const [m, x, k] = cherche(() => [pick([[[1, 0], [2, 0], [1, 1]], [[1, 0], [1, 1], [1, 1]], [[1, 0], [3, 0], [1, 1]], [[1, 0], [2, 0], [2, 1]], [[1, 0], [2, 1], [1, 1]]]), rnd(6, i ? 20 : 30), [0, rnd(3, 9), rnd(3, 12)]], ([l, v, c]) => c[1] !== c[2] && c.slice(1).every((j) => j !== v) && 200 * Math.min(...l.map((p, j) => (p[1] ? c[j] : 99))) / Math.max(...l.map((p, j) => p[0] * v + p[1] * c[j])) >= 21);
const l = melange(m.map(([a, b], j) => [a, b * k[j]])).map(([a, b], j) => ({ p: P[j], a, b, v: a * x + b, expr: b ? `${a > 1 ? a : ''}x + ${b}` : `${a > 1 ? a : ''}x` })), n = l.reduce((r, y) => r + y.a, 0), c = l.reduce((r, y) => r + y.b, 0), t = n * x + c;
const qui = pick(l.filter((y) => y.a > 1 || y.b)), noms = P.map((p) => p.nom), dit = (y) => [...Array(y.a).fill('x'), ...(y.b ? [y.b] : [])].join(' et ');
return exo({
title: 'Un partage à lire sur un schéma', skill: 'Écrire et résoudre l\'équation d\'un partage', placeholder: 'Un nombre',
statement: `${noms[0]}, ${noms[1]} et ${noms[2]} ${texte(t)}${schema(`Schéma en barres. ${l.map((y) => `${y.p.nom} : ${dit(y)}`).join(' ; ')}. Les trois lignes réunies : ${t}${unite}.`, l.map((y) => ({ nom: y.p.nom, parts: [...Array(y.a).fill([x, 'x']), ...(y.b ? [[y.b, String(y.b)]] : [])] })), 200, `${t}${unite}`)}${question(qui.p)}`, answer: String(qui.v),
hint1: 'Écris la somme des trois lignes avec $x$. À quel nombre est-elle égale ?', hint2: `Les trois lignes réunies donnent $${n}x + ${c} = ${t}$. Trouve $x$, puis relis la question.`,
solution: `On réunit les trois lignes, puis on réduit :\n$$${l.map((y) => (y.b ? `(${y.expr})` : y.expr)).join(' + ')} = ${t}$$\n$$${n}x + ${c} = ${t}$$\n\nDonc $${n}x = ${t - c}$ et $x = ${x}$.\n\nLa ligne ${qui.p.de} vaut $${qui.expr}$, soit $${qui.a > 1 ? `${qui.a} \\times ` : ''}${x}${qui.b ? ` + ${qui.b}` : ''} = ${qui.v}$. On vérifie le total : $${l.map((y) => y.v).join(' + ')} = ${t}$.`,
fautes: erreurs(qui.v, [
{ a: String(x), m: `C'est la valeur d'un morceau $x$. Relis la question, puis regarde toute la ligne ${qui.p.de}.` },
...l.filter((y) => y !== qui).map((y) => ({ a: String(y.v), m: `C'est la réponse pour ${y.p.nom}. Relis la question.` })),
{ a: String(t - c), m: 'C\'est la valeur de tous les morceaux $x$ réunis. Combien y en a-t-il ?' },
t % n ? null : { a: String(qui.a * t / n + qui.b), m: 'Tu as partagé le total avant d\'enlever les nombres connus. Enlève-les d\'abord.' }
])
});
},
() => {
const [a, b, c, d] = tire([1, 2, 3, 4, 5, 6, 7, 8, 9], 4), k = rnd(2, 5), f = (m, p) => `(${poly([m, p])})`;
const oui = [[`${f(1, -a)}${f(1, b)} = 0`, 'C\'est un produit de deux facteurs, égal à $0$.'], [`${f(k, c)}${f(1, -d)} = 0`, 'C\'est un produit de deux facteurs, égal à $0$.'], [`${k}x${f(1, -c)} = 0`, `C'est un produit, de facteurs $${k}x$ et $${poly([1, -c])}$, égal à $0$.`], [`${f(1, d)}^2 = 0`, `Un carré est un produit : $${f(1, d)}${f(1, d)}$. Il est égal à $0$.`], [`0 = ${f(1, -b)}${f(k, a)}`, 'Le produit est à droite, et l\'autre membre est bien $0$.']];
const non = [[`${f(1, -b)}${f(1, c)} = ${a + 4}`, `Le produit vaut $${a + 4}$, et non $0$.`], [`${f(1, -c)} + ${f(k, a)} = 0`, 'C\'est une somme, pas un produit.'], [`x^2 - ${d * d} = 0`, 'C\'est une différence. Il faut d\'abord la factoriser.'], [`${f(1, a)}${f(1, -d)} + ${b} = 0`, `Le membre de gauche est une somme : on ajoute $${b}$ au produit.`], [`x^2 + ${c}x = 0`, 'C\'est une somme. Il faut d\'abord factoriser par $x$.'], [`${f(1, d)}${f(1, -a)} = x`, 'Le second membre est $x$, et non $0$.']], n = rnd(1, 3);
return multi({
titre: 'Produit nul : tout de suite, ou pas encore ?', competence: 'Reconnaître une équation produit nul',
sujet: 'Pour résoudre certaines de ces équations, on peut utiliser **tout de suite** la propriété du produit nul, sans rien transformer.', question: 'Quelles équations sont dans ce cas ?',
propositions: tire(oui, n).map(([t, p]) => ({ t: `$${t}$`, v: true, p })).concat(tire(non, 4 - n).map(([t, p]) => ({ t: `$${t}$`, v: false, p }))),
indice: 'Deux choses à regarder : un des membres est-il $0$ ? L\'autre est-il un produit ?', indice2: 'Pour savoir si un membre est un produit, cherche la dernière opération à faire.'
});
},
() => {
const coef = rnd(0, 1), [a, c, x, b, d] = cherche(() => { const y = rnd(2, 8) * pick([1, 1, -1]), p = rnd(2, 7), r = rnd(1, 6), e = rnd(-9, 12); return [p, r, y, coef ? e : (r - p) * y + e, coef ? (p - r) * y + e : e]; }, ([p, r, , u, v]) => p !== r && u && v && Math.abs(v) < 31 && Math.abs(u) < 31 && (coef || u > 0));
const eq = coef ? `\\square\\,x ${plus(b)} = ${poly([c, d])}` : `${a}x + \\square = ${poly([c, d])}`, X = x < 0 ? `(${x})` : x, droite = c * x + d, juste = coef ? a : b;
return exo({
title: 'Un nombre effacé dans une équation', skill: 'Utiliser le sens du mot « solution »', placeholder: 'Un nombre',
statement: `Le nombre $${x}$ est solution de cette équation, mais une tache cache un autre nombre :\n\n$$${eq}$$\n\nQuel nombre est caché ?`, answer: String(juste),
hint1: 'Que veut dire « être solution d\'une équation » ?', hint2: `Remplace $x$ par $${x}$ : à droite, on trouve $${droite}$. À gauche, on doit trouver le même nombre.`,
solution: `$${x}$ est solution : l'égalité est vraie quand on remplace $x$ par $${x}$.\n\nÀ droite, on trouve $${c === 1 ? x : `${c} \\times ${X}`} ${plus(d)} = ${droite}$.\n\n${coef ? `À gauche, il faut donc $\\square \\times ${X} ${plus(b)} = ${droite}$, soit $\\square \\times ${X} = ${droite - b}$. On divise par $${x}$ : le nombre caché est $${a}$.` : `À gauche, $${a} \\times ${X} = ${a * x}$. Il faut donc $${a * x} + \\square = ${droite}$ : le nombre caché est $${b}$.`}`,
fautes: erreurs(juste, coef ? [
{ a: String(droite - b), m: `C'est la valeur du nombre caché **multiplié** par $${x}$. Il reste une division.` }, { a: String(droite), m: 'C\'est la valeur du membre de droite. Le membre de gauche doit lui être égal.' }, (droite + b) % x ? null : { a: String((droite + b) / x), m: `Tu t'es trompé de sens avec $${b}$ : pour l'enlever, on fait l'opération contraire.` }
] : [
{ a: String(droite), m: `C'est la valeur du membre de droite. À gauche, il y a aussi $${a}x$ : combien vaut-il ?` }, { a: String(droite + a * x), m: `Tu as ajouté les deux valeurs. Cherche plutôt le nombre à ajouter à $${a} \\times ${X}$ pour trouver le membre de droite.` }, { a: String(a * x), m: `C'est la valeur de $${a}x$. Que faut-il lui ajouter pour trouver le membre de droite ?` }
])
});
}
],
3: [
() => {
const c = pick(CACHEES)();
return exo({
title: 'Une équation cachée dans une figure', skill: 'Mettre une figure en équation', placeholder: 'Un nombre',
statement: `${c.intro}${c.figure}${c.demande}`, answer: String(c.juste), hint1: c.indice, hint2: `L'équation est $${c.equation}$. Quand tu connais $x$, relis la question.`,
solution: `${c.pourquoi} On résout l'équation :\n$$${c.equation}$$\n\nOn trouve ${c.suite}.\n\nIl reste à calculer ${c.fin}.`,
fautes: erreurs(c.juste, [{ a: String(c.x), m: 'C\'est la valeur de $x$. Relis la question : il reste un calcul à faire.' }, ...c.plusieurs])
});
},
() => {
const e = pick(EVOLUTIONS)(), combien = rnd(1, 5) > 2, juste = combien ? e.v : e.t, [a, p] = e.A, [b, r] = e.B, f = ([d, m]) => `${nb(d)} ${plus(m).replace(/ 1$/, ' ')}x`.replace(/  /, ' '), au = ([d, m]) => `${nb(d)} ${Math.abs(m) === 1 ? plus(m * e.t) : `${plus(m)} \\times ${e.t}`} = ${nb(e.v)}`, meme = p * r > 0, faux = Math.abs(a - b) / (meme ? Math.abs(p) + Math.abs(r) : Math.abs(Math.abs(p) - Math.abs(r)));
return exo({
title: 'Deux quantités qui deviennent égales', skill: 'Modéliser une situation par une équation', placeholder: 'Un nombre',
statement: `${e.texte}\n\n${combien ? e.valeur : e.duree}`, answer: rep(juste),
hint1: `Appelle $x$ la durée. Écris chaque quantité au bout de $x$ ${e.unite}.`, hint2: `Au bout de $x$ ${e.unite}, ${e.dit[0]} $${f(e.A)}$ ${e.u}. Fais de même pour l'autre, puis écris l'égalité.`,
solution: `On note $x$ la durée, en ${e.unite}. Au bout de $x$ ${e.unite}, ${e.dit[0]} $${f(e.A)}$ ${e.u}, et ${e.dit[1]} $${f(e.B)}$ ${e.u}.\n\nOn résout l'équation :\n$$${f(e.A)} = ${f(e.B)}$$\n\nOn trouve ${isole(p, a, r, b)}. On vérifie :\n$$${au(e.A)}$$\n$$${au(e.B)}$$\n\n${combien ? `${maj(e.quoi)} est $${nb(e.v)}$ ${e.u}.` : `Les deux quantités sont égales au bout de $${e.t}$ ${e.unite}.`}`,
fautes: erreurs(rep(juste), [
combien ? { a: rep(e.t), m: `C'est la durée, en ${e.unite}. Relis la question : on demande ${e.quoi}.` } : { a: rep(e.v), m: `C'est ${e.quoi}. Relis la question : on demande la durée.` },
Number.isInteger(faux) ? { a: rep(combien ? a + p * faux : faux), m: meme ? 'Les deux quantités varient dans le même sens : leur écart change de la différence des deux variations, pas de leur somme.' : 'L\'une diminue et l\'autre augmente : leur écart change de la somme des deux variations, pas de leur différence.' } : null
])
});
},
() => {
const n = pick([1, 2, 4]), [W, H, x] = cherche(() => [rnd(12, 40), rnd(10, 30), rnd(2, 12)], ([w, h, c]) => w > h && w < 2.4 * h && 2 * c <= (n === 4 ? h - 2 : w - 2) && c <= h - 2 && c * Math.min(250 / w, 150 / h) >= 24), S = W * H - n * x * x, k = Math.min(250 / W, 150 / H), w = W * k, h = H * k, c = x * k;
const objet = pick(['une plaque de métal', 'une feuille de carton', 'un morceau de tissu']), coins = [[0, 0], [w - c, h - c], [w - c, 0], [0, h - c]].slice(0, n), D = { fond: C.fond, f: 1, c: C.bleu, w: 1.8, d: '5 4' };
return exo({
title: 'Le côté d\'un carré découpé', skill: 'Se ramener à une équation x² = a', placeholder: 'Un nombre',
statement: `Dans ${objet} rectangulaire de $${W}$ cm sur $${H}$ cm, on découpe ${n === 1 ? 'un carré' : `$${n}$ carrés`} de côté $x$ cm. L'aire qui reste est $${nb(S)}$ cm².${fig(`Rectangle de ${W} cm sur ${H} cm. ${n === 1 ? 'Dans un coin, un carré de côté x est découpé' : `Dans ${n === 2 ? 'deux' : 'les quatre'} coins, des carrés de côté x sont découpés`}, en pointillés.`, rect(0, 0, w, h, { fond: C.orange, f: 0.18 }) + coins.map(([u, v]) => rect(u, v, c, c, D) + T(u + c / 2, v + c / 2 + 5, 'x', { c: C.bleu, t: 15 })).join('') + T(w / 2, h + 19, `${W} cm`) + T(-9, h / 2 + 5, `${H} cm`, { a: 'end' }))}Calculer $x$.`, answer: String(x),
hint1: `Écris l'aire qui reste de deux façons : avec $x$, et avec le nombre donné.`, hint2: `L'aire du rectangle est $${nb(W * H)}$ cm². L'équation est $${nb(W * H)} - ${n === 1 ? '' : n}x^2 = ${nb(S)}$.`,
solution: `L'aire du rectangle est $${W} \\times ${H} = ${nb(W * H)}$ cm². On enlève ${n === 1 ? 'un carré d\'aire' : `$${n}$ carrés d'aire`} $x^2$.\n\nOn écrit l'équation $${nb(W * H)} - ${n === 1 ? '' : n}x^2 = ${nb(S)}$, donc $${n === 1 ? '' : n}x^2 = ${n * x * x}$${n === 1 ? '' : ` et $x^2 = ${x * x}$`}.\n\nLes nombres dont le carré est $${x * x}$ sont $-${x}$ et $${x}$. Une longueur est positive, donc $x = ${x}$.`,
fautes: erreurs(x, [
{ a: [String(-x), `-${x};${x}`], m: 'Le nombre négatif est bien solution de l\'équation, mais une longueur est toujours positive.' }, { a: String(x * x), m: 'C\'est $x^2$, l\'aire d\'un carré découpé. Quel nombre positif a ce carré ?' },
n > 1 ? { a: String(n * x * x), m: 'C\'est l\'aire de tous les carrés découpés réunis. Quelle est l\'aire d\'un seul ?' } : null, n === 4 ? { a: String(2 * x), m: 'Tu as sans doute oublié de compter les quatre carrés : divise leur aire totale par $4$ avant de chercher le côté.' } : null, { a: rep(x * x, 2), m: 'Tu as divisé par $2$. Cherche plutôt un nombre qui, multiplié par lui-même, donne l\'aire du carré.' }
])
});
},
() => {
const [eq, lignes, v, test, autre, corrige] = pick(COPIES)(), p = prenom();
const mot = v === 'incomplete' ? { juste: `Teste $${test}$ dans l'équation de départ. L'égalité est-elle vraie ?`, fausse: `Teste $${autre}$ dans l'équation de départ : l'égalité est vraie, donc ce nombre est solution.` }
: v === 'fausse' ? { juste: `Teste $${test}$ dans l'équation de départ. Les deux membres sont-ils égaux ?`, incomplete: `Avant de chercher une autre solution, teste $${test}$ dans l'équation de départ.` }
: { incomplete: autre, fausse: test === null ? 'La copie ne propose aucun nombre. Demande-toi plutôt si un carré peut être négatif.' : `Teste $${test}$ dans l'équation de départ : l'égalité est vraie, donc ce nombre est solution.` };
return qcm({
title: 'Que penser de cette résolution ?', skill: 'Contrôler les solutions d\'une équation', statement: `${p.nom} résout l'équation $${eq}$. Voici sa copie :\n\n${lignes.map((l) => `• ${l}`).join('\n')}\n\nQue penser de cette résolution ?`,
bon: VERDICTS[v], faux: Object.entries(mot).map(([k, m]) => [VERDICTS[k], m]), hint1: 'Teste chaque nombre trouvé dans l\'équation de départ. Ensuite, demande-toi s\'il peut y en avoir d\'autres.',
hint2: v === 'juste' ? 'Relis chaque ligne : la propriété citée est-elle vraie ? Tous les cas sont-ils étudiés ?' : `Que se passe-t-il si on remplace $x$ par $${test}$ dans l'équation de départ ?`, solution: `${VERDICTS[v]}\n\n${corrige}`
});
}
],
4: [
() => {
const s = pick([1, -1]), k = rnd(1, 3), a = rnd(2, 12, s > 0 ? [k] : []), z = k - s * a, kx = k === 1 ? 'x' : `${k}x`, e = poly([1, s * a]), Z = z < 0 ? `(${z})` : z, duo = (y) => (y ? [0, y].sort((u, v) => u - v).join(';') : '0');
const [dit, court] = [['égal au nombre de départ', 'le nombre de départ'], ['égal au double du nombre de départ', 'le double du nombre de départ'], ['égal au triple du nombre de départ', 'le triple du nombre de départ']][k - 1];
return exo({
title: 'Défi : les nombres de départ d\'un programme', skill: 'Se ramener à une équation produit nul', placeholder: 'Des nombres séparés par ;',
statement: `Voici un programme de calcul.\n\n• Choisir un nombre.\n• ${s > 0 ? 'Lui ajouter' : 'Lui soustraire'} $${a}$.\n• Multiplier le résultat par le nombre de départ.\n\nPour quels nombres de départ le résultat final est-il **${dit}** ? Les donner tous, dans l'ordre croissant.`,
answer: duo(z), acceptedAnswers: [duo(z).split(';').reverse().join(';')], hint1: 'Appelle $x$ le nombre de départ. Que vaut le résultat final ?', hint2: `L'équation est $x(${e}) = ${kx}$. Que faut-il dans un des membres pour utiliser la propriété du produit nul ?`,
solution: `On note $x$ le nombre de départ. Le résultat final est $x(${e})$. On résout $x(${e}) = ${kx}$.\n\nOn soustrait $${kx}$ aux deux membres, puis on factorise par $x$ :\n$$x(${e}) - ${kx} = 0$$\n$$x(${e} - ${k}) = 0$$\n$$x(${poly([1, -z])}) = 0$$\n\nUn produit est nul si et seulement si l'un au moins de ses facteurs est nul : soit $x = 0$, soit $${poly([1, -z])} = 0$, donc $x = ${z}$.\n\nOn vérifie avec $${z}$ : le résultat final est $${z} \\times (${z} ${plus(s * a)}) = ${z * k}$, et ${court} est aussi $${z * k}$. Avec $0$, les deux valent $0$.`,
fautes: erreurs(duo(z), [
{ a: String(z), m: 'Ce nombre convient, mais il en manque un. As-tu divisé les deux membres par $x$ ? On n\'en a le droit que si $x$ n\'est pas nul.' }, { a: '0', m: 'Ce nombre convient, mais il en manque un. Regarde l\'autre facteur du produit.' },
{ a: duo(-s * a), m: `Pour ces deux nombres, le résultat final est $0$. L'énoncé demande qu'il soit ${dit}.` }, -s * a - k ? { a: duo(-s * a - k), m: `Erreur de signe : pour avoir $0$ à droite, on soustrait $${kx}$ aux deux membres, on ne l'ajoute pas.` } : null,
{ a: duo(-z), m: 'Erreur de signe à la fin : un des deux nombres ne convient pas. Fais fonctionner le programme avec chacun.' }
])
});
},
() => {
const k = pick([0, 0, 3, 4, 5]), x = k ? rnd(2, 9) : rnd(3, 15), a = k ? (k - 1) * x : rnd(2, 6), S = 2 * a * x + a * a, p = 150 * x / (x + a), eq = k ? `(x + ${a})^2 = ${k * k}x^2` : `(x + ${a})^2 = x^2 + ${S}`;
return exo({
title: 'Défi : un carré agrandi', skill: 'Traduire une comparaison d\'aires', placeholder: 'Un nombre',
statement: `On augmente de $${a}$ cm le côté d'un carré. Son aire ${k ? `est alors multipliée par $${k * k}$` : `augmente alors de $${S}$ cm²`}.${fig(`Un carré bleu de côté x dans le coin d'un grand carré. Le côté du grand carré mesure ${a} cm de plus.`, rect(0, 0, 150, 150, { fond: C.orange, f: 0.16, c: C.orange, w: 1.8 }) + rect(0, 150 - p, p, p, { fond: C.fond, f: 1 }) + rect(0, 150 - p, p, p, { fond: C.bleu, f: 0.2, c: C.bleu, w: 2 }) + T(p / 2, 170, 'x', { c: C.bleu, t: 16 }) + T(p + (150 - p) / 2 + 4, 170, `${a} cm`, { c: C.orange }))}Calculer le côté du carré de départ, en cm.`, answer: String(x),
hint1: 'Appelle $x$ le côté du carré de départ. Quelle est l\'aire du grand carré ?', hint2: k ? `L'équation est $${eq}$. Or $${k * k}x^2 = (${k}x)^2$ : mets tout dans un membre, puis factorise.` : `L'équation est $${eq}$. Développe le premier membre.`,
solution: `On note $x$ le côté du carré de départ, en cm. Celui du grand carré est $x + ${a}$. On résout $${eq}$.\n\n${k ? `Le second membre est le carré de $${k}x$. On écrit une différence de deux carrés, puis on factorise :\n$$(x + ${a})^2 - (${k}x)^2 = 0$$\n$$(x + ${a} - ${k}x)(x + ${a} + ${k}x) = 0$$\n$$(${a} - ${k - 1}x)(${a} + ${k + 1}x) = 0$$\n\nLe premier facteur est nul pour $x = ${x}$. Le second l'est pour un nombre négatif, impossible pour une longueur.` : `On développe, puis on soustrait $x^2$ aux deux membres :\n$$x^2 + ${2 * a}x + ${a * a} = x^2 + ${S}$$\n$$${2 * a}x + ${a * a} = ${S}$$\n\nDonc $${2 * a}x = ${S - a * a}$ et $x = ${x}$.`}\n\nLe côté mesure $${x}$ cm. On vérifie : l'aire passe de $${x}^2 = ${x * x}$ cm² à $${x + a}^2 = ${nb((x + a) ** 2)}$ cm², et $${k ? `${k * k} \\times ${x * x}` : `${x * x} + ${S}`} = ${nb((x + a) ** 2)}$.${k ? `\n\n**Plus court :** dans un agrandissement, si l'aire est multipliée par $${k * k}$, le côté est multiplié par $${k}$. Donc $x + ${a} = ${k}x$.` : ''}`,
fautes: erreurs(x, [
{ a: String(x + a), m: 'C\'est le côté du **grand** carré. On demande celui du carré de départ.' }, k ? { a: rep(x, k + 1), m: `Quand l'aire est multipliée par $${k * k}$, le côté ne l'est pas : un carré de côté $${k * k}x$ a une aire bien plus grande que $${k * k}x^2$.` } : { a: rep(S, 2 * a), m: 'Tu as compté les deux rectangles autour du carré bleu. Il y a aussi un petit carré orange, dans le coin.' },
k ? { a: String(x * x), m: 'C\'est l\'aire du carré de départ. On demande son côté.' } : { a: String(2 * x), m: `Dans la partie orange, il y a **deux** rectangles de côtés $x$ et $${a}$. Tu n'en as compté qu'un.` }
])
});
},
() => {
const [a, b, D, x] = cherche(() => { const u = rnd(2, 12), v = rnd(2, 12), d = rnd(6, 20); return [u, v, d, (d * d + v * v - u * u) / (2 * d)]; }, ([u, v, d, y]) => u !== v && ![u, v, u + v].includes(d) && y !== u && y !== v && 2 * y % 1 === 0 && y >= 2 && d - y >= 2), u = Math.min(230 / D, 110 / Math.max(a, b)), A = [0, 0], B = [D * u, 0], E = [0, -a * u], F = [D * u, -b * u], M = [x * u, 0], g = { c: C.gris, w: 1.5 }, X = nb(x), Y = nb(D - x);
return exo({
title: 'Défi : deux câbles de même longueur', skill: 'Utiliser le théorème de Pythagore dans une équation', placeholder: 'Un nombre',
statement: `Deux poteaux verticaux sont plantés à $${D}$ m l'un de l'autre, sur un sol horizontal. Un piquet $M$ est placé au sol, entre les deux. Les câbles $[MC]$ et $[MD]$ ont la même longueur.${fig(`Poteau vertical AC de ${a} m et poteau vertical BD de ${b} m. A et B sont au sol, avec AB = ${D} m. M est entre A et B. Codage : MC = MD.`, L(-14, 0, D * u + 14, 0, g) + L(...A, ...E, { w: 4 }) + L(...B, ...F, { w: 4 }) + L(...M, ...E, { c: C.bleu }) + L(...M, ...F, { c: C.bleu }) + code(M, E, 2) + code(M, F, 2) + droit(A, [40, 0], E) + droit(B, [0, 0], F) + point(M) + T(-10, -a * u / 2 + 5, `${a} m`, { a: 'end' }) + T(D * u + 10, -b * u / 2 + 5, `${b} m`, { a: 'start' }) + [['A', A[0], 19], ['M', M[0], 19], ['B', B[0], 19], ['C', 0, -a * u - 8], ['D', D * u, -b * u - 8]].map(([t, h, v]) => T(h, v, t, { g: 700 })).join('') + fleche([D * u / 2 - 22, 36], [2, 36], g) + fleche([D * u / 2 + 22, 36], [D * u - 2, 36], g) + T(D * u / 2, 41, `${D} m`))}Calculer la distance $AM$, en m.`,
answer: X, hint1: 'Appelle $x$ la distance $AM$. Quelle est alors la distance $MB$ ?', hint2: `Dans le triangle $AMC$, rectangle en $A$ : $MC^2 = x^2 + ${a * a}$. Écris de même $MD^2$, avec $${D} - x$.`,
solution: `On note $x$ la distance $AM$, en m. Alors $MB = ${D} - x$.\n\nLes triangles $AMC$ et $BMD$ sont rectangles en $A$ et en $B$. D'après le théorème de Pythagore :\n$$MC^2 = x^2 + ${a * a}$$\n$$MD^2 = (${D} - x)^2 + ${b * b}$$\n\nComme $MC = MD$, ces deux carrés sont égaux. On écrit l'équation, puis on développe :\n$$x^2 + ${a * a} = (${D} - x)^2 + ${b * b}$$\n$$x^2 + ${a * a} = ${D * D} - ${2 * D}x + x^2 + ${b * b}$$\n\nOn soustrait $x^2$ aux deux membres, puis on ajoute $${2 * D}x$. On obtient $${2 * D}x + ${a * a} = ${D * D + b * b}$, donc $${2 * D}x = ${D * D + b * b - a * a}$ et $x = ${X}$.\n\nLe piquet est à $${X}$ m du point $A$. On vérifie : $${X}^2 + ${a * a} = ${nb(x * x + a * a)}$ et $${Y}^2 + ${b * b} = ${nb(x * x + a * a)}$.`,
fautes: erreurs(X, [
{ a: rep(D, 2), m: 'Tu as placé le piquet au milieu. Comme les poteaux n\'ont pas la même hauteur, les câbles n\'auraient pas la même longueur.' }, { a: Y, m: 'C\'est la distance $MB$, jusqu\'à l\'autre poteau. On demande $AM$.' },
D + b - a > 0 ? { a: rep(D + b - a, 2), m: 'La longueur d\'un câble n\'est pas la somme des deux autres côtés du triangle. Utilise le théorème de Pythagore.' } : null
])
});
},
() => {
const p = prenom(), n = rnd(4, 14), r = rnd(2, 2 * n - 1), m = 2 * n + 1 - r, N = n * n + r;
return exo({
title: 'Défi : des jetons rangés en carré', skill: 'Choisir l\'inconnue d\'un problème', placeholder: 'Un nombre',
statement: `${p.nom} range ses jetons en carré : il y a autant de lignes que de colonnes. Il reste alors $${r}$ jetons.\n\n${maj(p.il)} recommence avec une ligne et une colonne de plus. Cette fois, il manque $${m}$ jetons pour finir le carré.\n\nCombien de jetons ${p.nom} a-t-${p.il} ?`, answer: String(N),
hint1: 'Le nombre de jetons n\'est pas la meilleure inconnue. Appelle plutôt $x$ le nombre de lignes du premier carré.', hint2: `Le nombre de jetons est $x^2 + ${r}$. C'est aussi $(x + 1)^2 - ${m}$.`,
solution: `On note $x$ le nombre de lignes du premier carré. Le nombre de jetons s'écrit de deux façons : $x^2 + ${r}$ avec le premier carré, et $(x + 1)^2 - ${m}$ avec le second.\n\nOn écrit l'équation, puis on développe :\n$$x^2 + ${r} = (x + 1)^2 - ${m}$$\n$$x^2 + ${r} = x^2 + 2x + 1 - ${m}$$\n\nOn soustrait $x^2$ aux deux membres. Il reste $${r} = 2x + 1 - ${m}$, donc $2x = ${2 * n}$ et $x = ${n}$.\n\n${p.nom} a $${n}^2 + ${r} = ${N}$ jetons. On vérifie : $${n + 1}^2 - ${m} = ${N}$.`,
fautes: erreurs(N, [
{ a: String(n), m: 'C\'est le nombre de lignes du premier carré. Relis la question : on demande le nombre de jetons.' }, { a: String(n * n), m: 'Ce sont les jetons du premier carré. Il en restait quelques-uns à côté.' }, { a: String((n + 1) ** 2), m: 'C\'est le nombre de jetons du second carré, s\'il était complet. Or il en manque.' },
{ a: String(r + m), m: 'C\'est le nombre de jetons à ajouter pour passer du premier carré au second. Sers-t\'en pour trouver le nombre de lignes.' }
])
});
},
() => {
const [h, c] = cherche(() => [rnd(2, 6), rnd(5, 20)], ([u, v]) => u / (v + 2 * u) > 0.11), x = c + 2 * h, V = h * c * c, u = 160 / x, k = h * u, f = 160 - k, d = { c: C.gris, w: 1.5, d: '5 4' }, q = { fond: C.fond, f: 1, c: C.gris, w: 1.5 };
return exo({
title: 'Défi : une boîte sans couvercle', skill: 'Se ramener à une équation x² = a', placeholder: 'Un nombre',
statement: `Dans une feuille de carton carrée, on découpe à chaque coin un carré de $${h}$ cm de côté. On plie le long des pointillés : on obtient une boîte sans couvercle, de volume $${nb(V)}$ cm³.${fig(`Feuille carrée, de côté inconnu. À chaque coin, un carré de ${h} cm de côté est découpé. Des pointillés entourent le fond de la boîte.`, rect(0, 0, 160, 160, { c: C.gris, w: 1.2 }) + polygone([[k, 0], [f, 0], [f, k], [160, k], [160, f], [f, f], [f, 160], [k, 160], [k, f], [0, f], [0, k], [k, k]], { fond: C.orange, f: 0.2, c: C.orange, w: 2 }) + rect(k, k, f - k, f - k, { c: C.orange, w: 1.6, d: '5 4' }) + T(k / 2, -8, `${h} cm`) + fleche([68, 178], [2, 178], { c: C.gris, w: 1.5 }) + fleche([92, 178], [158, 178], { c: C.gris, w: 1.5 }) + T(80, 183, '?'))}Calculer le côté de la feuille, en cm.`, answer: String(x),
hint1: 'Appelle $x$ le côté de la feuille. Quelles sont les trois dimensions de la boîte ?', hint2: `La hauteur de la boîte est $${h}$ cm. Son fond est un carré de côté $x - ${2 * h}$.`,
solution: `On note $x$ le côté de la feuille, en cm. La boîte a pour hauteur $${h}$ cm. Son fond est un carré de côté $x - ${2 * h}$, car on enlève $${h}$ cm à chaque bout.\n\nOn résout $${h}(x - ${2 * h})^2 = ${nb(V)}$. On divise par $${h}$, ce qui donne $(x - ${2 * h})^2 = ${c * c}$.\n\nLes nombres dont le carré est $${c * c}$ sont $-${c}$ et $${c}$. Le côté du fond est positif, donc $x - ${2 * h} = ${c}$ et $x = ${x}$.\n\nLa feuille mesure $${x}$ cm de côté. On vérifie : $${c} \\times ${c} \\times ${h} = ${nb(V)}$.`,
fautes: erreurs(x, [
{ a: String(c), m: 'C\'est le côté du **fond** de la boîte. On demande celui de la feuille.' }, { a: String(c + h), m: `Regarde un côté de la feuille : un carré est découpé à **chaque** bout. Combien de fois faut-il compter $${h}$ cm ?` },
{ a: String(c * c), m: 'C\'est l\'aire du fond de la boîte. On demande une longueur, le côté de la feuille.' }, c > 2 * h ? { a: String(c - 2 * h), m: 'Le fond est plus petit que la feuille. Tu as enlevé les découpes au lieu de les ajouter.' } : null
])
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["N4"] = "4f615e";
