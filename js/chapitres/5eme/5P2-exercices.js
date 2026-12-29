// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/5N1.js, js/familles/5N2.js, js/familles/5N3.js, js/familles/5N4.js, js/familles/5N5.js, js/familles/5G1.js, js/familles/5G2.js, js/familles/5G3.js, js/familles/5G4.js, js/familles/5G5.js, js/familles/5G7.js, js/familles/5G6.js, js/familles/5D1.js, js/familles/5D2.js, js/familles/5P1.js, js/familles/5P2.js, js/familles/5A1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate5P2(tier = 1, mastery = 0) {
return this._h5_run('5P2', tier, mastery);
},
_h5_spec5P2({ sol, m }) {
return [
[/Vitesse en \d+ minutes/, () => { const f = m(/en (\d+) minutes/)[1]; return f ? `Cherche combien de fois $${f}$ minutes sont contenues dans une heure : la distance est multipliée par ce nombre.` : null; }],
[/Point à placer pour tracer/, () => { const k = sol.match(/Pour \$([a-zA-Z]) = ([^$]+)\$/); return k ? `Ici, cherche dans le tableau la colonne où $${k[1]} = ${k[2]}$ : ce nombre donne l'abscisse du point, et celui écrit juste en dessous donne son ordonnée.` : null; }]
];
},
_h5_curve(pts, gx, gy, xLab, yLab, xMax, yMax, nuage = false) {
const L = 46, T = 16, Wp = 270, Hp = 170, X = x => L + (x / xMax) * Wp, Y = y => T + Hp - (y / yMax) * Hp;
let s = '';
for (let x = 0; x <= xMax + 1e-9; x += gx) s += this._h5_ln(X(x), T, X(x), T + Hp, { stroke: 'var(--border-color, #cbd5e1)', w: 0.7 }) + this._h5_tx(X(x), T + Hp + 14, this._h5_a(x), { size: 10, weight: 500 });
for (let y = 0; y <= yMax + 1e-9; y += gy) s += this._h5_ln(L, Y(y), L + Wp, Y(y), { stroke: 'var(--border-color, #cbd5e1)', w: 0.7 }) + this._h5_tx(L - 5, Y(y) + 4, this._h5_a(y), { anchor: 'end', size: 10, weight: 500 });
s += this._h5_ln(L, T + Hp, L + Wp + 8, T + Hp, { w: 1.6 }) + this._h5_ln(L, T + Hp, L, T - 6, { w: 1.6 });
if (nuage) s += pts.map(p => `<circle cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="3.5" fill="#2563eb"/>`).join('');
else s += `<polyline points="${pts.map(p => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' ')}" fill="none" stroke="#2563eb" stroke-width="2.2"/>`;
s += this._h5_tx(L + Wp + 4, T + Hp + 30, xLab, { anchor: 'end', size: 12 }) + this._h5_tx(4, 10, yLab, { anchor: 'start', size: 12 });
return this._h5_svg(L + Wp + 14, T + Hp + 36, s, 360).replace('<svg ', `<svg role="img" aria-label="Graphique, ${xLab} en abscisse, ${yLab} en ordonnée. ${nuage ? 'Points' : 'Ligne qui joint les points'} ${pts.map((p) => `(${this._h5_a(Math.round(p[0] * 10) / 10)} ; ${this._h5_a(Math.round(p[1] * 10) / 10)})`).join(', ')}." `);
},
_h5_old5P2(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const vtype = this.randChoice(['dist_vt', 'speed_dt', 'time_dv', 'fuel_calc']);
if (vtype === 'dist_vt') {
const v = this.randChoice([30, 40, 50, 60, 70, 80, 90, 110]);
const temps = this.randInt(2, 5);
const dist = v * temps;
return {
chapterId: '5P2',
tier: 1,
title: "Calcul de distance (5ème)",
statement: `Un véhicule roule à la vitesse constante de $v = ${v}\\text{ km/h}$.\n**Quelle distance parcourt-il en $${temps}\\text{ heures}$ en km ?**`,
type: "exact",
answer: String(dist),
hint1: "Formule fondamentale : $d = v \\times t$.",
solution: `$$d = ${v} \\times ${temps} = ${dist}\\text{ km}$$`
};
} else if (vtype === 'speed_dt') {
const speed = this.randChoice([45, 55, 60, 75, 80, 90]);
const temps = this.randInt(2, 4);
const dist = speed * temps;
return {
chapterId: '5P2',
tier: 1,
title: "Calcul de vitesse moyenne (5ème)",
statement: `Un motard parcourt une distance de $${dist}\\text{ km}$ en une durée de $${temps}\\text{ heures}$.\n**Quelle est sa vitesse moyenne en km/h ?**`,
type: "exact",
answer: String(speed),
hint1: "Formule : $v = \\frac{d}{t}$.",
solution: `$$v = \\frac{${dist}}{${temps}} = ${speed}\\text{ km/h}$$`
};
} else if (vtype === 'time_dv') {
const v = this.randChoice([40, 50, 60, 80, 100]);
const temps = this.randInt(2, 5);
const dist = v * temps;
return {
chapterId: '5P2',
tier: 1,
title: "Calcul de durée de trajet (5ème)",
statement: `Un camion roule à une vitesse moyenne de $${v}\\text{ km/h}$ pour effectuer un trajet de $${dist}\\text{ km}$.\n**Combien d'heures dure ce trajet ?**`,
type: "exact",
answer: String(temps),
hint1: "Formule : $t = \\frac{d}{v}$.",
solution: `$$t = \\frac{${dist}}{${v}} = ${temps}\\text{ h}$$`
};
} else {
const conso = this.randChoice([5, 6, 7, 8]);
const k = this.randChoice([2, 3, 4, 5]);
const dist = k * 100;
const ans = conso * k;
return {
chapterId: '5P2',
tier: 1,
title: "Consommation proportionnelle de carburant (5ème)",
statement: `Une voiture consomme en moyenne $${conso}\\text{ litres}$ d'essence pour $100\\text{ km}$.\n**Combien de litres consommera-t-elle pour parcourir $${dist}\\text{ km}$ ?**`,
type: "exact",
answer: String(ans),
hint1: `$${dist}\\text{ km}$ correspond à $${k} \\times 100\\text{ km}$. Multiplie la consommation par $${k}$.`,
solution: `$$\\text{Consommation} = ${conso} \\times \\frac{${dist}}{100} = ${conso} \\times ${k} = ${ans}\\text{ litres}$$`
};
}
} else if (t === 2) {
const vtype = this.randChoice(['perim_rect', 'area_rect', 'perim_square', 'tank_flow']);
if (vtype === 'perim_rect') {
const qc = (title, statement, bon, faux, hint1, hint2, solution) => { const options = this.shuffle([bon, ...faux.map(([x]) => x)]); return { chapterId: '5P2', tier: 2, title, type: 'mcq', statement, options, answer: bon, correctIndex: options.indexOf(bon), hint1, hint2, solution, fautes: faux.map(([a, m]) => ({ a, m })), _v: { k: '5P2.lit', f: 1 } }; };
const f = this.randInt(0, 5), T = 'Périmètre en fonction de la longueur (5ème)', TOUR = 'Le périmètre est le tour du rectangle : écris les quatre côtés à la suite.';
const [objet, u] = this.randChoice([['Un rectangle', 'cm'], ['Un potager rectangulaire', 'm'], ['Un enclos rectangulaire', 'm'], ['Une nappe rectangulaire', 'dm']]), l = this.randInt(u === 'dm' ? 8 : 3, 15);
if (f < 3) return qc(T, `${objet} a une largeur fixe de $${l}$ ${u} et une longueur variable, notée $x$ (en ${u}).\n**Quelle expression donne son périmètre en fonction de $x$ ?**`, `$2x + ${2 * l}$`,
[[`$${l}x$`, 'C\'est longueur fois largeur : une aire. Le périmètre est la somme des quatre côtés.'], [`$x + ${2 * l}$`, 'Combien de côtés mesurent $x$ ? Fais un dessin et écris une longueur sur chaque côté.'], [`$2x + ${l}$`, `Combien de côtés mesurent $${l}$ ${u} ? Fais un dessin et écris une longueur sur chaque côté.`]],
TOUR, `Fais un dessin : deux côtés mesurent $x$. Et les deux autres ?`, `On additionne les quatre côtés : $x + ${l} + x + ${l}$.\nIl y a deux fois $x$ et deux fois $${l}$ : le périmètre est $2x + ${2 * l}$.`);
const b = this.randInt(2, 9);
if (f < 5) return qc(T, `La longueur d'${objet.replace(/^U/, 'u')} mesure $${b}$ ${u} de plus que sa largeur. On note $x$ la largeur (en ${u}).\n**Quelle expression donne son périmètre en fonction de $x$ ?**`, `$4x + ${2 * b}$`,
[[`$4x + ${b}$`, 'Combien de côtés mesurent $x$ plus quelque chose ? Écris les quatre longueurs, puis additionne.'], [`$2x + ${b}$`, 'C\'est une largeur plus une longueur : la moitié du tour seulement.'], [`$4x + ${4 * b}$`, 'As-tu ajouté ce nombre aux quatre côtés ? Seules les longueurs sont plus grandes.']],
TOUR, `La largeur mesure $x$ et la longueur mesure $x + ${b}$. Écris maintenant les quatre côtés.`, `La largeur est $x$ et la longueur est $x + ${b}$. On additionne les quatre côtés :\n$$x + x + ${b} + x + x + ${b} = 4x + ${2 * b}$$`);
return qc(T, `${objet} a une longueur variable, notée $x$ (en ${u}). Son périmètre (en ${u}) est donné par l'expression $2x + ${2 * l}$.\n**Quelle est sa largeur (en ${u}) ?**`, `$${l}$`,
[[`$${2 * l}$`, 'Ce nombre correspond aux deux largeurs ensemble.'], ['$2x$', 'Cette partie de l\'expression correspond aux deux longueurs.'], [`$x + ${l}$`, 'C\'est la somme d\'une longueur et d\'une largeur : la moitié du tour.']],
TOUR, `Dans $2x + ${2 * l}$, la partie $2x$ vient des deux longueurs. D'où vient l'autre partie ?`, `Les deux longueurs font $2x$. Les deux largeurs font donc $${2 * l}$ ${u}.\nUne largeur mesure $${2 * l} \\div 2 = ${l}$ ${u}.`);
} else if (vtype === 'area_rect') {
const qc = (title, statement, bon, faux, hint1, hint2, solution) => { const options = this.shuffle([bon, ...faux.map(([x]) => x)]); return { chapterId: '5P2', tier: 2, title, type: 'mcq', statement, options, answer: bon, correctIndex: options.indexOf(bon), hint1, hint2, solution, fautes: faux.map(([a, m]) => ({ a, m })), _v: { k: '5P2.lit', f: 1 } }; };
const f = this.randInt(0, 5), a = this.randInt(3, 15), b = this.randInt(2, 9, [a]), T = 'Aire en fonction de la longueur (5ème)';
const [objet, u] = this.randChoice([['Un rectangle', 'cm'], ['Un potager rectangulaire', 'm'], ['Une bande de tissu rectangulaire', 'dm'], ['Un couloir rectangulaire', 'm']]), l = u === 'm' && /couloir/.test(objet) ? this.randInt(2, 4) : a;
if (f < 3) return qc(T, `${objet} a une largeur fixe de $${l}$ ${u} et une longueur variable, notée $x$ (en ${u}).\n**Quelle expression donne son aire (en ${u}²) en fonction de $x$ ?**`, `$${l}x$`,
[[`$2x + ${2 * l}$`, 'C\'est le périmètre du rectangle, le tour. L\'aire mesure la surface.'], [`$x + ${l}$`, 'Tu as additionné la longueur et la largeur. Quelle opération donne l\'aire d\'un rectangle ?'], [`$${l}x^2$`, 'Un seul côté mesure $x$ : ce nombre n\'est pas multiplié par lui-même.']],
'Quelle opération donne l\'aire d\'un rectangle ?', `Écris le calcul pour une longueur de $10$ ${u}, puis remplace $10$ par $x$.`, `L'aire d'un rectangle est le produit de la longueur par la largeur : $x \\times ${l} = ${l}x$.`);
if (f < 5) return qc(T, `Deux parcelles rectangulaires ont la même longueur, notée $x$ (en m). L'une a une largeur de $${a}$ m, l'autre une largeur de $${b}$ m.\n**Quelle expression donne leur aire totale (en m²) en fonction de $x$ ?**`, `$${a + b}x$`,
[[`$${a * b}x$`, 'Tu as multiplié les deux largeurs. Calcule l\'aire de chaque parcelle, puis additionne.'], [`$${a}x + ${b}$`, 'Tu as calculé l\'aire de la première parcelle, puis ajouté une largeur. Quelle est l\'aire de la seconde ?'], [`$x + ${a + b}$`, 'Tu as additionné des longueurs. Chaque aire est un produit.']],
'Écris l\'aire de chaque parcelle, puis pense à l\'aire totale.', 'Imagine les deux parcelles côte à côte, le long du côté de longueur $x$ : quel rectangle obtient-on ?', `Les aires sont $${a}x$ et $${b}x$. L'aire totale est $${a}x + ${b}x = ${a + b}x$.\nCôte à côte, les deux parcelles forment un rectangle de largeur $${a} + ${b} = ${a + b}$ m.`);
return qc(T, `${objet} a une longueur variable, notée $x$ (en ${u}). Son aire (en ${u}²) est donnée par l'expression $${l}x$.\n**Quelle est sa largeur (en ${u}) ?**`, `$${l}$`,
[[`$${l}x$`, 'C\'est l\'aire elle-même. La largeur est un seul côté du rectangle.'], ['$x$', 'C\'est la longueur, déjà nommée $x$ dans l\'énoncé. On demande l\'autre côté.'], [`$${2 * l}$`, 'Multiplie $x$ par ce nombre : retrouves-tu l\'aire donnée dans l\'énoncé ?']],
'L\'aire est le produit de la longueur par la largeur. Quel est l\'autre facteur ?', `Écris $${l}x$ avec le signe $\\times$, puis repère la longueur.`, `L'aire est $${l}x = ${l} \\times x$. La longueur est $x$, donc la largeur est l'autre facteur : $${l}$ ${u}.`);
} else if (vtype === 'perim_square') {
const isTri = Math.random() > 0.5;
const shape = isTri ? "triangle équilatéral" : "carré";
const nSides = isTri ? 3 : 4;
const sorte = this.randInt(0, 5);
if (sorte > 1) {
const tri = isTri ? 'triangle équilatéral' : 'carré', m = this.randInt(1, 7), c = m > 1 ? `${m}x` : 'x', b = this.randInt(2, 9), g = this.randInt(2, 7), P = nSides * g;
const objet = this.randChoice([['Un massif de fleurs', 'la longueur (en m) de la bordure qui en fait le tour', 'm'], ['Un foulard', 'la longueur (en cm) du galon cousu tout autour', 'cm'], ['Un cadre en bois', 'la longueur totale (en cm) de ses côtés', 'cm']]);
const [enonce, bon, faux, indice, corrige, indice2] = sorte === 2 ? [
`${objet[0]} a la forme d'un ${tri}. Chaque côté mesure $${c}$ (en ${objet[2]}), où $x$ est une longueur variable.\n**Quelle expression donne ${objet[1]} ?**`, `$${nSides * m}x$`,
[[`$${c} + ${nSides}$`, 'Tu as ajouté le nombre de côtés à une longueur. Additionne plutôt les longueurs de tous les côtés.'], [`$${2 * nSides * m}x$`, 'Compte les côtés de la figure, puis additionne leurs longueurs une par une.'], [`$${m > 1 ? Math.pow(m, nSides) : ''}x^${nSides}$`, 'Tu as multiplié des côtés entre eux. Un tour est une somme de longueurs.']],
'Cette longueur est le périmètre de la figure : combien y a-t-il de côtés égaux ?', `C'est le périmètre du ${tri}, qui a $${nSides}$ côtés de $${c}$ ${objet[2]} :\n$$${nSides} \\times ${c} = ${nSides * m}x$$`,
`Écris l'addition des ${nSides} longueurs. Combien y a-t-il de $x$ en tout ?`
] : sorte < 5 ? [
`Chaque côté d'un ${tri} mesure $x + ${b}$, où $x$ est une longueur variable.\n**Quelle est l'expression de son périmètre en fonction de $x$ ?**`, `$${nSides}x + ${nSides * b}$`,
[[`$${nSides}x + ${b}$`, `Tu as compté $x$ pour chaque côté, mais $${b}$ une seule fois. Écris la longueur de chaque côté, puis additionne.`], [`$x + ${nSides * b}$`, `Tu as compté $${b}$ pour chaque côté, mais $x$ une seule fois. Écris la longueur de chaque côté, puis additionne.`], [`$${nSides * b}x$`, `Tu as multiplié $x$ par $${b}$. Or chaque côté mesure $x$ plus $${b}$.`]],
`Écris la somme des ${nSides} côtés, sans rien calculer : $(x + ${b})$ apparaît une fois par côté.`, `On additionne les ${nSides} côtés, égaux à $x + ${b}$. Il y a ${nSides} fois $x$, et ${nSides} fois $${b}$ :\n$$P = ${nSides}x + ${nSides * b}$$`,
'Dans cette somme, compte les $x$ ensemble, puis additionne les nombres ensemble.'
] : [
`Le périmètre d'un ${tri} est égal à $${P}x$, où $x$ est une longueur variable.\n**Quelle est l'expression de la longueur d'un côté ?**`, `$${g}x$`,
[[`$${nSides * P}x$`, 'Tu as multiplié le périmètre. Un côté est plus court que le tour complet.'], [`$${P - nSides}x$`, `Tu as retiré $${nSides}$. Les côtés se partagent le périmètre en parts égales.`], [`$${P}x - ${nSides}$`, 'Tu as retiré le nombre de côtés du périmètre. Les côtés se partagent le périmètre en parts égales.']],
'Les côtés sont tous égaux : ils se partagent le périmètre.', `Le périmètre est la somme de $${nSides}$ côtés égaux, donc on le partage en $${nSides}$. Comme $${nSides} \\times ${g}x = ${P}x$, un côté mesure $${g}x$.`,
`Quelle longueur, additionnée ${nSides} fois, donne $${P}x$ ?`
];
const choix = this.shuffle([bon, ...faux.map(([x]) => x)]);
return { chapterId: '5P2', tier: 2, title: `Périmètre d'un ${shape} (5ème)`, statement: enonce, type: "mcq", options: choix, answer: bon, correctIndex: choix.indexOf(bon), hint1: indice, hint2: indice2, solution: corrige, fautes: faux.map(([a, m]) => ({ a, m })), _v: { k: '5P2.tour' } };
}
const k = this.randInt(1, 6), cote = k > 1 ? `${k}x` : 'x', correct = `$${nSides * k}x$`;
const opts = this.shuffle([correct, `$${cote} + ${nSides}$`, `$${2 * nSides * k}x$`, `$${k > 1 ? Math.pow(k, nSides) : ''}x^${nSides}$`]);
return {
chapterId: '5P2',
tier: 2,
title: `Périmètre d'un ${shape} (5ème)`,
statement: `On considère un ${shape} dont chaque côté mesure $${cote}$, où $x$ est une longueur variable.\n**Quelle est l'expression littérale de son périmètre en fonction de $x$ ?**`,
type: "mcq",
options: opts,
answer: correct,
correctIndex: opts.indexOf(correct),
hint1: `Le ${shape} possède ${nSides} côtés de même longueur, $${cote}$.`,
solution: `Les ${nSides} côtés mesurent $${cote}$ :\n$$P = ${nSides} \\times ${cote} = ${nSides * k}x$$`
};
} else {
const qc = (title, statement, bon, faux, hint1, hint2, solution) => { const options = this.shuffle([bon, ...faux.map(([x]) => x)]); return { chapterId: '5P2', tier: 2, title, type: 'mcq', statement, options, answer: bon, correctIndex: options.indexOf(bon), hint1, hint2, solution, fautes: faux.map(([a, m]) => ({ a, m })), _v: { k: '5P2.lit', f: 1 } }; };
const f = this.randInt(0, 4), d = this.randInt(3, 15), T = "Volume d'eau écoulé en fonction du temps (5ème)", lieu = this.randChoice(['un bac', 'une cuve', 'un petit bassin', 'une citerne']), Q = 'Quelle formule donne le volume d\'eau';
const debit = 'Le volume qui coule est proportionnel au temps : chaque minute apporte la même quantité.';
if (f < 2) return qc(T, `Un robinet remplit ${lieu}, vide au départ, à un débit régulier de $${d}$ L par minute.\n**${Q} $V$ (en L) écoulé au bout de $t$ minutes ?**`, `$V = ${d}t$`,
[[`$V = t + ${d}$`, 'Tu as additionné des minutes et des litres. Le même volume coule à chaque minute.'], [`$V = ${2 * d}t$`, 'Essaie avec $t = 1$ : quel volume a coulé au bout d\'une minute ?'], [`$V = \\dfrac{${d}}{t}$`, 'Avec cette formule, le volume diminue quand le temps passe. Or le robinet coule toujours.']],
debit, 'Calcule le volume au bout de $2$ minutes, puis de $3$ minutes. Quel calcul fais-tu à chaque fois ?', `À chaque minute, il coule $${d}$ L. En $t$ minutes, il coule $${d} \\times t$ L.\nLa formule est $V = ${d}t$.`);
const v0 = f === 4 ? 10 * d * this.randInt(3, 6) : 5 * this.randInt(4, 16);
if (f < 4) return qc(T, `Il y a déjà $${v0}$ L d'eau dans ${lieu}. On ouvre un robinet, qui ajoute $${d}$ L par minute.\n**${Q} $V$ (en L) présent au bout de $t$ minutes ?**`, `$V = ${d}t + ${v0}$`,
[[`$V = ${d}t$`, 'C\'est seulement l\'eau ajoutée par le robinet. Combien y en avait-il au départ ?'], [`$V = ${v0}t + ${d}$`, 'Essaie avec $t = 0$ : trouves-tu le volume de départ ?'], [`$V = ${d + v0}t$`, 'Avec cette formule, l\'eau du départ serait ajoutée à chaque minute. Essaie avec $t = 0$.']],
'Qu\'est-ce qui change avec le temps ? Qu\'est-ce qui est là dès le départ ?', `Calcule le volume au bout de $2$ minutes, sans oublier les $${v0}$ L du départ. Remplace ensuite $2$ par $t$.`, `En $t$ minutes, le robinet ajoute $${d}t$ L. Il y avait déjà $${v0}$ L.\nLa formule est $V = ${d}t + ${v0}$.`);
return qc(T, `Il y a $${v0}$ L d'eau dans ${lieu}. On ouvre la vidange : il s'écoule $${d}$ L par minute.\n**${Q} $V$ (en L) qui reste au bout de $t$ minutes, tant qu'il reste de l'eau ?**`, `$V = ${v0} - ${d}t$`,
[[`$V = ${v0} + ${d}t$`, 'Avec cette formule, le volume augmente. Or on vide le récipient.'], [`$V = ${d}t$`, 'C\'est le volume d\'eau déjà parti. On demande celui qui reste.'], [`$V = ${v0 - d}t$`, 'Essaie avec $t = 0$ : trouves-tu le volume de départ ?']],
'Quel volume est déjà parti au bout de $t$ minutes ?', `Calcule ce qui reste au bout de $2$ minutes, en partant de $${v0}$ L. Remplace ensuite $2$ par $t$.`, `En $t$ minutes, il s'écoule $${d}t$ L. On les retire des $${v0}$ L du départ.\nLa formule est $V = ${v0} - ${d}t$.`);
}
} else if (t === 3) {
const vtype = this.randChoice(['fixed_daily', 'taxi_fare', 'annual_sub']);
if (vtype === 'fixed_daily') {
const fixe = this.randInt(15, 35);
const taux = this.randInt(8, 20);
const j = this.randInt(2, 6);
const total = fixe + taux * j;
return {
chapterId: '5P2',
tier: 3,
title: "Calcul d'un coût avec forfait fixe (5ème)",
statement: `Une location de matériel coûte un forfait fixe de $${fixe}$ € plus $${taux}$ € par jour d'utilisation.\n**Quel est le coût total en euros pour $${j}\\text{ jours}$ ?**`,
type: "exact",
answer: String(total),
hint1: "Quel prix paie-t-on une seule fois ? Quel prix paie-t-on pour chaque jour ?",
solution: `$$\\text{Coût} = ${fixe} + ${taux} \\times ${j} = ${fixe} + ${taux * j} = ${total}\\text{ euros}$$`
};
} else if (vtype === 'taxi_fare') {
const priseEnCharge = this.randInt(4, 8);
const prixKm = 2;
const km = this.randInt(10, 30);
const total = priseEnCharge + prixKm * km;
return {
chapterId: '5P2',
tier: 3,
title: "Course de taxi (5ème)",
statement: `Un taxi facture une prise en charge forfaitaire de $${priseEnCharge}$ € puis $${prixKm}$ € par kilomètre parcouru.\n**Quel est le montant total de la course pour un trajet de $${km}\\text{ km}$ ?**`,
type: "exact",
answer: String(total),
hint1: "Quel prix paie-t-on une seule fois ? Quel prix paie-t-on pour chaque kilomètre ?",
solution: `$$\\text{Total} = ${priseEnCharge} + (${prixKm} \\times ${km}) = ${priseEnCharge} + ${prixKm * km} = ${total}\\text{ euros}$$`
};
} else {
const abonnement = this.randChoice([20, 30, 40]);
const prixSeance = this.randInt(4, 7);
const nbSeances = this.randInt(5, 12);
const total = abonnement + prixSeance * nbSeances;
return {
chapterId: '5P2',
tier: 3,
title: "Abonnement et tarif réduit (5ème)",
statement: `Une carte d'abonnement au cinéma coûte $${abonnement}$ € par an. Avec cette carte, la place ne coûte que $${prixSeance}$ € par séance.\n**Combien dépense un abonné qui assiste à $${nbSeances}\\text{ séances}$ dans l'année ?**`,
type: "exact",
answer: String(total),
hint1: "Quel prix paie-t-on une seule fois ? Quel prix paie-t-on pour chaque séance ?",
solution: `$$\\text{Total} = ${abonnement} + (${prixSeance} \\times ${nbSeances}) = ${abonnement} + ${prixSeance * nbSeances} = ${total}\\text{ euros}$$`
};
}
} else {
const vtype = this.randChoice(['min_30', 'min_15', 'min_45', 'h_1_5']);
if (vtype === 'min_30') {
const dist = this.randInt(35, 95);
const v = dist * 2;
return {
chapterId: '5P2',
tier: 4,
title: "Défi : Vitesse en 30 minutes (5ème)",
statement: `Un train parcourt $${dist}\\text{ km}$ en 30 minutes.\n**Quelle est sa vitesse moyenne en km/h ?**`,
type: "exact",
answer: String(v),
hint1: "30 minutes correspondent à 0,5 heure (la moitié d'une heure). En 1 heure entière, il parcourt le double.",
solution: `$$v = \\frac{${dist}}{0{,}5} = ${dist} \\times 2 = ${v}\\text{ km/h}$$`
};
} else if (vtype === 'min_15') {
const dist = this.randInt(12, 32);
const v = dist * 4;
return {
chapterId: '5P2',
tier: 4,
title: "Défi : Vitesse en 15 minutes (5ème)",
statement: `Un automobiliste parcourt $${dist}\\text{ km}$ en 15 minutes.\n**Quelle est sa vitesse moyenne en km/h ?**`,
type: "exact",
answer: String(v),
hint1: "15 minutes correspondent à un quart d'heure (0,25 h). En 1 heure (4 quarts d'heure), il parcourt 4 fois plus.",
solution: `$$v = ${dist} \\times 4 = ${v}\\text{ km/h}\\quad\\left(\\text{ou } \\frac{${dist}}{0{,}25} = ${v}\\right)$$`
};
} else if (vtype === 'min_45') {
const k = this.randInt(9, 24);
const dist = 3 * k;
const v = 4 * k;
return {
chapterId: '5P2',
tier: 4,
title: "Défi : Vitesse en 45 minutes (5ème)",
statement: `Un car parcourt $${dist}\\text{ km}$ en 45 minutes.\n**Quelle est sa vitesse moyenne en km/h ?**`,
type: "exact",
answer: String(v),
hint1: "45 minutes = 3/4 d'heure = 0,75 heure. $v = d / t$.",
solution: `$$v = \\frac{${dist}}{0{,}75} = \\frac{${dist} \\times 4}{3} = ${v}\\text{ km/h}$$`
};
} else {
const v = 2 * this.randInt(32, 55);
const dist = v * 1.5;
return {
chapterId: '5P2',
tier: 4,
title: "Défi : Distance en 1 heure 30 minutes (5ème)",
statement: `Une voiture roule à $${v}\\text{ km/h}$ pendant 1 heure et 30 minutes.\n**Quelle distance a-t-elle parcourue en km ?**`,
type: "exact",
answer: String(dist),
hint1: `Quelle fraction d'une heure représentent 30 minutes ? Écris d'abord toute la durée en heures.`,
solution: `$$d = ${v} \\times 1{,}5 = ${dist}\\text{ km}$$`
};
}
}
},
_h5_cfg5P2() {
const VIT = "**Vitesse moyenne** : $v = \\dfrac{d}{t}$, donc $d = v \\times t$ et $t = \\dfrac{d}{v}$ (avec des unités cohérentes : km, h, km/h).";
const FCT = "**Grandeur en fonction d'une autre** : une formule permet de calculer la valeur d'une grandeur (par exemple un prix ou une aire) pour chaque valeur de l'autre grandeur (le nombre d'articles, une longueur…).";
return {
old: [2, 2, 2, 1],
h1: [
[/vitesse moyenne/, "La vitesse moyenne est la distance parcourue en une heure : divise la distance par la durée."],
[/Consommation proportionnelle/, "Cherche combien de fois la distance de référence est contenue dans le trajet."],
[/Calcul de distance/, "En une heure, le véhicule parcourt une distance égale à sa vitesse : multiplie par le nombre d'heures."],
[/durée de trajet/, "Cherche combien d'heures il faut pour parcourir la distance, à raison de la vitesse donnée par heure."],
[/Périmètre en fonction de la longueur/, "Écris le périmètre comme la somme des quatre côtés, puis réduis l'expression."],
[/triangle équilatéral/, "Le triangle équilatéral a trois côtés de même longueur."],
[/Aire en fonction/, "L'aire d'un rectangle est le produit de sa longueur par sa largeur."],
[/Périmètre d'un carré/, "Le carré a quatre côtés de même longueur."],
[/Volume d'eau/, "Chaque minute, le volume augmente du débit : multiplie le débit par le nombre de minutes."],
[/Abonnement/, "Ajoute le prix de l'abonnement au prix de toutes les séances."],
[/taxi/, "Ajoute la prise en charge au prix des kilomètres parcourus."],
[/forfait fixe/, "Ajoute le forfait au prix de tous les jours d'utilisation."],
[/Vitesse en/, "Convertis la durée en heures (fraction ou décimal), puis divise la distance par cette durée."],
[/Distance en/, "Convertis la durée en heures décimales, puis multiplie par la vitesse."]
],
h2: [
[/Consommation/, "**Proportionnalité** : quand la distance est multipliée par un nombre, la consommation est multipliée par ce même nombre."],
[/[Vv]itesse|distance|durée|Distance/, VIT]
],
h2def: [FCT, FCT, FCT, VIT],
f: {
1: ['tableau_formule', 'lire_tableau'],
2: ['lire_courbe', 'formule_ctx', 'point_tableau', 'courbe_max'],
3: ['lire_courbe_antecedent', 'comparer_tarifs', 'tableau_formule'],
4: ['seuil_tarifs', 'nuage_prevision', 'formule_trouver']
}
};
},
_h5_gen5P2(t, fam) {
const R = (a, b, ex) => this.randInt(a, b, ex), N = x => this._h5_n(x);
const FCT = "**Grandeur en fonction d'une autre** : à chaque valeur de la première grandeur correspond une seule valeur de la seconde, calculée par une formule ou lue dans un tableau ou sur un graphique.";
const GR = "**Lecture graphique** : un point de la courbe a pour abscisse une valeur de la grandeur en abscisse (axe horizontal) et pour ordonnée la valeur correspondante de l'autre grandeur (axe vertical).";
if (fam === 'tableau_formule') {
const a = R(2, 9), b = R(1, 15), xs = [1, 2, 3, 4, 5].map(x => x * (t >= 3 ? 2 : 1)), k = R(0, 4), x = xs[k];
const tab = `| $x$ | ${xs.map((v, i) => (i === k ? `$${v}$` : `$${v}$`)).join(' | ')} |\n|:-:|${xs.map(() => ':-:').join('|')}|\n| $y$ | ${xs.map((v, i) => (i === k ? '$?$' : `$${a * v + b}$`)).join(' | ')} |`;
return this._h5_q({
title: 'Compléter un tableau de valeurs',
statement: `La grandeur $y$ est donnée en fonction de $x$ par la formule $y = ${a}x + ${b}$.\n\n${tab}\n\n**Quelle valeur doit remplacer le point d'interrogation ?**`,
answer: String(a * x + b),
hint1: `Remplace $x$ par la valeur de la colonne incomplète dans la formule.`,
hint2: FCT + ' Ici, on remplace $x$ par sa valeur dans la formule (en rétablissant le signe ×).',
solution: `Pour $x = ${x}$ : $y = ${a} \\times ${x} + ${b} = ${a * x} + ${b} = ${a * x + b}$.`,
_v: { k: '5P2.f', a, b, x }
});
}
if (fam === 'lire_tableau') {
const h = [8, 10, 12, 14, 16, 18], T0 = R(3, 13), T = [0, R(1, 3), R(4, 6), R(7, 9), R(5, 8), R(1, 5)].map(v => v + T0), k = R(0, 5), inv = Math.random() < 0.4 && new Set(T).size === 6;
const tab = `| Heure (h) | ${h.map(v => `$${v}$`).join(' | ')} |\n|:-:|${h.map(() => ':-:').join('|')}|\n| Température (°C) | ${T.map(v => `$${v}$`).join(' | ')} |`;
return this._h5_q({
title: inv ? "Lire l'heure pour une température donnée" : 'Lire la température pour une heure donnée',
statement: `Le tableau donne la température relevée au cours d'une journée.\n\n${tab}\n\n${inv ? `**À quelle heure la température était-elle de $${T[k]}$ °C ?**` : `**Quelle était la température à $${h[k]}$ h ?**`}`,
answer: String(inv ? h[k] : T[k]),
hint1: inv ? 'Cherche la valeur de température dans la deuxième ligne, puis lis l\'heure au-dessus.' : 'Cherche l\'heure dans la première ligne, puis lis la température juste en dessous.',
hint2: inv ? `**Tableau de valeurs** : chaque colonne associe une heure à une température. Ici, repère la colonne où figure $${T[k]}$ °C.` : `**Tableau de valeurs** : chaque colonne associe une heure à une température. Ici, repère la colonne de $${h[k]}$ h.`,
solution: inv ? `Dans la ligne des températures, $${T[k]}$ °C est sous $${h[k]}$ h.\n**Conclusion** : à $${h[k]}$ h.` : `Dans la colonne de $${h[k]}$ h, on lit $${T[k]}$ °C.\n**Conclusion** : $${T[k]}$ °C.`,
_v: { k: '5P2.tab', h, T, kk: k, inv }
});
}
const mkCurve = () => { const pts = [], haut = fam === 'courbe_max' ? R(3, 10) : 7; let y = R(2, 6) * 2; for (let x = 0; x <= 12; x++) { pts.push([x, y]); y = Math.max(0, Math.min(24, y + this.randChoice([-2, 0, 2, 2, 4]) * (x < haut ? 1 : -1))); } return pts; };
if (fam === 'lire_courbe' || fam === 'lire_courbe_antecedent' || fam === 'courbe_max') {
let pts = mkCurve();
if (fam === 'courbe_max') {
const top = c => Math.max(...c.map(q => q[1]));
while (pts.filter(p => p[1] === top(pts)).length !== 1 || pts[0][1] === top(pts)) pts = mkCurve();
}
const fig = this._h5_curve(pts, 1, 2, 'Durée (h)', 'Température (°C)', 12, 24);
if (fam === 'lire_courbe') {
const x = R(1, 11);
return this._h5_q({
title: 'Lire la température pour une durée donnée',
statement: `On relève la température dans une serre pendant une demi-journée. La courbe la donne en fonction de la durée écoulée.\n**Quelle est la température au bout de $${x}$ h ?**\n${fig}`,
answer: String(pts[x][1]),
hint1: 'Pars de la durée sur l\'axe horizontal, monte verticalement jusqu\'à la courbe, puis va horizontalement jusqu\'à l\'axe vertical.',
hint2: GR + ` Ici, cherche le point de la courbe d'abscisse $${x}$ et lis son ordonnée (une graduation verticale vaut $2$ °C).`,
solution: `Le point de la courbe d'abscisse $${x}$ a pour ordonnée $${pts[x][1]}$.\n**Conclusion** : la température est de $${pts[x][1]}$ °C au bout de $${x}$ h.`,
_v: { k: '5P2.img', pts, x }
});
}
if (fam === 'lire_courbe_antecedent') {
const cand = pts.filter((p, i) => pts.filter(q => q[1] === p[1]).length === 1 && i > 0);
if (!cand.length) return this._h5_gen5P2(t, 'tableau_formule');
const p = this.randChoice(cand);
return this._h5_q({
title: 'Lire la durée pour une température donnée',
statement: `On relève la température dans une serre pendant une demi-journée. La courbe la donne en fonction de la durée écoulée.\n**Au bout de combien d'heures la température vaut-elle $${p[1]}$ °C ?** (une seule réponse possible)\n${fig}`,
answer: String(p[0]),
hint1: 'Pars cette fois de la température sur l\'axe vertical, va horizontalement jusqu\'à la courbe, puis descends jusqu\'à l\'axe horizontal.',
hint2: GR + ` Ici, cherche le point de la courbe d'ordonnée $${p[1]}$ et lis son abscisse.`,
solution: `La droite horizontale d'ordonnée $${p[1]}$ coupe la courbe au point d'abscisse $${p[0]}$.\n**Conclusion** : au bout de $${p[0]}$ h.`,
_v: { k: '5P2.ant', pts, y: p[1] }
});
}
const M = Math.max(...pts.map(q => q[1])), xm = pts.find(q => q[1] === M)[0];
return this._h5_q({
title: 'Maximum sur un graphique',
statement: `On relève la température dans une serre pendant une demi-journée. La courbe la donne en fonction de la durée écoulée.\n**Au bout de combien d'heures la température est-elle la plus élevée ?**\n${fig}`,
answer: String(xm),
hint1: 'Repère le point le plus haut de la courbe, puis lis son abscisse (et non son ordonnée).',
hint2: GR + " Le maximum correspond au point le plus haut de la courbe : ici, c'est son abscisse qui répond à la question (une graduation horizontale vaut $1$ h).",
solution: `Le point le plus haut de la courbe a pour ordonnée $${M}$ (température maximale) et pour abscisse $${xm}$.\n**Conclusion** : au bout de $${xm}$ h.`,
_v: { k: '5P2.max', pts }
});
}
if (fam === 'nuage_prevision') {
const k = R(2, 8), N2 = R(12, 25), ctx = this.randChoice([
{ d: 'la distance parcourue par un robot en fonction de la durée', x: 'Durée (s)', y: 'Distance (m)', q: (n) => `quelle distance (en m) peut-on prévoir au bout de $${n}$ s`, u: 'm', px: 's' },
{ d: "l'allongement d'un ressort en fonction de la masse accrochée", x: 'Masse accrochée (kg)', y: 'Allongement (mm)', q: (n) => `quel allongement (en mm) peut-on prévoir pour une masse de $${n}$ kg`, u: 'mm', px: 'kg' }
]);
let xs;
do { xs = this.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 5).sort((p, q) => p - q); } while (!xs.slice(1, 4).some(x => x >= 3 && x <= 8));
const io = this.randChoice([1, 2, 3].filter(i => xs[i] >= 3 && xs[i] <= 8)), sg = this.randChoice([-2, 2]);
const pts = xs.map((x, i) => [x, k * x + (i === io ? sg * k : 0)]);
const ref = this.randChoice(xs.filter((x, i) => i !== io));
const fig = this._h5_curve(pts, 1, k, ctx.x, ctx.y, 10, k * 10, true);
return this._h5_q({
title: 'Nuage de points : prévoir une valeur',
statement: `On a mesuré ${ctx.d}. Chaque point du nuage ci-dessous représente une mesure ; l'un d'eux est manifestement une erreur de mesure.\n**En écartant ce point, ${ctx.q(N2)} ?**\n${fig}`,
answer: String(k * N2),
hint1: "Repère le point qui s'écarte des autres et ne t'en sers pas : les autres sont alignés avec l'origine, la situation est donc proportionnelle.",
hint2: `Lis les coordonnées du point d'abscisse $${ref}$, qui est bien aligné avec les autres : divise son ordonnée par $${ref}$ pour obtenir le coefficient de proportionnalité, puis utilise-le pour $${N2}$.`,
solution: `**Étape 1** : le point d'abscisse $${xs[io]}$ s'écarte nettement de la droite formée par les autres : on ne le prend pas en compte.\n**Étape 2** : les autres points sont alignés avec l'origine. Le point $(${ref} ; ${k * ref})$ donne le coefficient $${k * ref} \\div ${ref} = ${k}$.\n**Étape 3** : $${N2} \\times ${k} = ${k * N2}$.\n**Conclusion** : on peut prévoir $${k * N2}$ ${ctx.u}.`,
_v: { k: '5P2.nuage', kk: k, xs, io, sg, N2 }
});
}
if (fam === 'formule_ctx') {
const p = R(3, 9) / 2, f = R(2, 10), n = R(2, 12);
return this._h5_q({
title: 'Calculer avec une formule « en fonction de »',
statement: `Le prix $P$ (en €) d'une commande de $n$ photos est donné en fonction de $n$ par : $P = ${N(p)} \\times n + ${f}$ (frais d'envoi compris).\n**Quel est le prix (en €) de $${n}$ photos ?**`,
answer: this._h5_a(p * n + f),
hint1: 'Remplace $n$ par le nombre de photos dans la formule, puis calcule en respectant les priorités.',
hint2: FCT,
solution: `$P = ${N(p)} \\times ${n} + ${f} = ${N(p * n)} + ${f} = ${N(p * n + f)}$.\n**Conclusion** : $${n}$ photos coûtent $${N(p * n + f)}$ €.`,
_v: { k: '5P2.ctx', p, f, n }
});
}
if (fam === 'point_tableau') {
const a = R(3, 8), xs = [0, 1, 2, 3, 4], ys = xs.map(x => a * x), k = R(1, 4);
const tab = `| Côté $c$ (cm) | ${xs.map(v => `$${v}$`).join(' | ')} |\n|:-:|${xs.map(() => ':-:').join('|')}|\n| Périmètre (cm) | ${ys.map(v => `$${v}$`).join(' | ')} |`;
return this._h5_q({
title: 'Point à placer pour tracer une courbe',
statement: `Le tableau donne le périmètre d'un polygone régulier en fonction de la longueur $c$ de son côté.\n\n${tab}\n\nOn représente le périmètre en fonction du côté dans un repère (côté en abscisse, périmètre en ordonnée).\n**Quelles sont les coordonnées du point associé à la colonne $c = ${xs[k]}$ ?** (sous la forme $(x;y)$)`,
answer: `(${xs[k]};${ys[k]})`,
hint1: 'Chaque colonne du tableau donne un point : la valeur de la première ligne est l\'abscisse, celle de la seconde l\'ordonnée.',
hint2: "**Représentation graphique** : pour représenter une grandeur en fonction d'une autre, on place les points de coordonnées (valeur de la grandeur en abscisse ; valeur correspondante en ordonnée), puis on les relie si cela a du sens.",
solution: `Pour $c = ${xs[k]}$, le périmètre vaut $${ys[k]}$ : on place le point de coordonnées $(${xs[k]} ; ${ys[k]})$.`,
_v: { k: '5P2.pt', x: xs[k], y: ys[k] }
});
}
if (fam === 'comparer_tarifs') {
const pA = R(6, 10), fB = R(10, 40), pB = R(2, pA - 2), n = R(2, 15);
const A = pA * n, B = fB + pB * n;
return this._h5_q({
title: 'Comparer deux tarifs',
statement: `Une piscine propose deux tarifs :\n- **tarif A** : $${pA}$ € l'entrée ;\n- **tarif B** : abonnement de $${fB}$ € puis $${pB}$ € l'entrée.\nLéa compte aller $${n}$ fois à la piscine. **Quelle somme (en €) économise-t-elle en choisissant le tarif le plus avantageux ?** (0 si les deux tarifs sont égaux)`,
answer: String(Math.abs(A - B)),
hint1: 'Calcule le prix payé avec chacun des deux tarifs pour ce nombre d\'entrées, puis compare.',
hint2: "Tarif A : le prix d'une entrée multiplié par le nombre d'entrées. Tarif B : même calcul, puis on ajoute l'abonnement, payé une seule fois.",
solution: `**Étape 1** : tarif A : $${pA} \\times ${n} = ${A}$ €.\n**Étape 2** : tarif B : $${fB} + ${pB} \\times ${n} = ${B}$ €.\n**Conclusion** : ${A === B ? 'les deux tarifs sont égaux : aucune économie' : `le tarif ${A < B ? 'A' : 'B'} est le plus avantageux ; elle économise $${Math.abs(A - B)}$ €`}.`,
_v: { k: '5P2.cmp', pA, fB, pB, n }
});
}
if (fam === 'seuil_tarifs') {
const pA = R(6, 10), pB = R(2, pA - 2), fB = R(10, 50); let n = 1; while (fB + pB * n >= pA * n) n++;
return this._h5_q({
title: 'Défi : à partir de combien ?',
statement: `Un cinéma propose : **tarif A** : $${pA}$ € la séance ; **tarif B** : carte annuelle de $${fB}$ € puis $${pB}$ € la séance.\n**À partir de combien de séances le tarif B devient-il strictement moins cher que le tarif A ?**`,
answer: String(n),
hint1: 'Construis un tableau de valeurs des deux prix en fonction du nombre de séances, ou compare l\'écart gagné à chaque séance avec le prix de la carte.',
hint2: "À chaque séance, le tarif B fait économiser la différence entre les deux prix. Combien de séances faut-il pour que ces économies dépassent le prix de la carte ?",
solution: `**Étape 1** : à chaque séance, le tarif B fait économiser $${pA} - ${pB} = ${pA - pB}$ € par rapport au tarif A.\n**Étape 2** : il faut que ces économies dépassent strictement le prix de la carte ($${fB}$ €) : $${pA - pB} \\times ${n - 1} = ${(pA - pB) * (n - 1)}$ ne suffit pas, $${pA - pB} \\times ${n} = ${(pA - pB) * n}$ convient.\n**Vérification** : pour $${n}$ séances, A $= ${pA * n}$ € et B $= ${fB + pB * n}$ €.\n**Conclusion** : à partir de $${n}$ séances.`,
_v: { k: '5P2.seuil', pA, pB, fB }
});
}
const a = R(2, 9), b = R(3, 30), x1 = R(1, 4), x2 = x1 + R(1, 4);
return this._h5_q({
title: 'Défi : retrouver la part fixe',
statement: `Le prix $P$ (en €) d'une location de vélo est de la forme $P = a \\times h + b$, où $h$ est la durée en heures, $a$ le prix d'une heure et $b$ une part fixe.\nPour $${x1}$ h on paie $${a * x1 + b}$ €, et pour $${x2}$ h on paie $${a * x2 + b}$ €.\n**Quelle est la part fixe $b$ (en €) ?**`,
answer: String(b),
hint1: 'La différence entre les deux prix ne vient que des heures supplémentaires : déduis-en le prix d\'une heure.',
hint2: FCT + " Ici, quand $h$ augmente de 1, le prix augmente toujours de $a$.",
solution: `**Étape 1** : $${x2 - x1}$ ${x2 - x1 > 1 ? 'heures de plus coûtent' : 'heure de plus coûte'} $${a * x2 + b} - ${a * x1 + b} = ${a * (x2 - x1)}$ €, donc $a = ${a * (x2 - x1)} \\div ${x2 - x1} = ${a}$.\n**Étape 2** : $${a * x1 + b} = ${a} \\times ${x1} + b$, donc $b = ${a * x1 + b} - ${a * x1} = ${b}$.\n**Conclusion** : la part fixe est de $${b}$ €.`,
_v: { k: '5P2.b', x1, y1: a * x1 + b, x2, y2: a * x2 + b }
});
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
erreur_5P2() {
const a = rnd(2, 6), b = rnd(2, 9), c = rnd(3, 9), p = a * c, k = pick([0, 1, 2, 2, 3, 3]), d = pick([-1, 1, 10]);
const [fausse, l, pourquoi] = [
[2, [`$P = ${a}${c} + ${b}$`, `$P = ${a * 10 + c + b}$`], `$${a}h$ veut dire $${a} \\times h$ : il faut écrire $${a} \\times ${c}$.`],
[2, [`$P = ${a} + ${c} + ${b}$`, `$P = ${a + c} + ${b}$`, `$P = ${a + c + b}$`], `$${a}h$ veut dire $${a} \\times h$ : entre $${a}$ et $${c}$, le signe est $\\times$, et non $+$.`],
[3, [`$P = ${a} \\times ${c} + ${b}$`, `$P = ${a} \\times ${c + b}$`, `$P = ${a * (c + b)}$`], 'La multiplication passe avant l\'addition : il n\'y a pas de parenthèses.'],
[4, [`$P = ${a} \\times ${c} + ${b}$`, `$P = ${p} + ${b}$`, `$P = ${p + b + d}$`], `L'addition est mal calculée : $${p} + ${b} = ${p + b}$.`]][k];
return {
type: 'relations', sujet: 'remplacer une lettre', intro: `Le prix $P$ d'une location, en euros, dépend du nombre $h$ d'heures : $P = ${a}h + ${b}$. ${nom()} calcule $P$ pour $h = ${c}$.`, fausse, v: { P: p + b, h: c },
lignes: [`$P = ${a}h + ${b}$`, ...l],
pourquoi,
correction: `$P = ${a} \\times ${c} + ${b} = ${p} + ${b} = ${p + b}$.`,
demande: 'Combien vaut $P$, en euros ?', reponse: p + b, cible: 'P',
indice: 'Fais le calcul toi-même, une étape par ligne, puis compare avec le travail.', indice2: 'Contrôle trois choses : le signe entre le nombre et la lettre, l\'ordre des opérations, les résultats.'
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
const nb = G.atelier.nb;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const ligne = G.atelierFigures.ligne;
const polygone = G.atelierFigures.polygone;
const rect = G.atelierFigures.rect;
const cercle = G.atelierFigures.cercle;
const point = G.atelierFigures.point;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const distincts = (l) => new Set(l.map((x) => Math.round(x * 1000))).size === l.length;
const graphe = (titre, { pts, px, mx, py, my, ax, ay, l = 270, h = 150 }) => {
const X = (x) => l * x / mx, Y = (y) => -h * y / my; let s = '';
for (let x = 0; x <= mx; x += px) s += L(X(x), 0, X(x), -h, { c: C.gris, w: x ? 0.5 : 2 }) + T(X(x), 18, x, { t: 13 });
for (let y = 0; y <= my; y += py) s += L(0, Y(y), l, Y(y), { c: C.gris, w: y ? 0.5 : 2 }) + (y ? T(-7, Y(y) + 5, y, { t: 13, a: 'end' }) : '');
s += ligne(pts.map(([x, y]) => [X(x), Y(y)]), { c: C.bleu, w: 2.6 }) + pts.map(([x, y]) => point([X(x), Y(y)], C.bleu)).join('');
return '\n\n' + fig(`${titre} Ligne brisée qui passe par ${pts.map(([x, y]) => `(${x} ; ${y})`).join(', ')}.`, s + T(-20, -h - 14, ay, { t: 13, a: 'start' }) + T(l, 38, ax, { t: 13, a: 'end' })) + '\n\n';
};
const velo = (d, t) => d * 60 / t >= 9 && d * 60 / t <= 24;
const trajet = () => cherche(() => { const a = 5 * rnd(2, 4), p = 5 * rnd(1, 4), b = 5 * rnd(2, 4), u = rnd(2, 6), v = rnd(2, 6); return { a, p, b, u, v }; }, ({ a, p, b, u, v }) => velo(u, a) && velo(v, b) && a + p + b <= 50 && u + v <= 9 && p !== a);
const dessinTrajet = ({ a, p, b, u, v }) => graphe('Distance à la maison, en kilomètres, selon le temps en minutes.', { pts: [[0, 0], [a, u], [a + p, u], [a + p + b, u + v]], px: 5, mx: a + p + b, py: 1, my: u + v, ax: 'Temps (min)', ay: 'Distance à la maison (km)' });
const anciensPoints = (s, n, m) => {
const lu = /<polyline points="([^"]*)"/.exec(s);
const l = lu ? lu[1].split(' ').map((c) => c.split(',').map(Number)) : [...s.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)"/g)].map((c) => [+c[1], +c[2]]);
return l.map(([x, y]) => [Math.round((x - 46) / 270 * n), Math.round((186 - y) / 170 * m)]);
};
const fautes = (q, o) => {
const s = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' '), N = o.nombres(s), [a, b, c] = N, d = (x) => o.decimal(x, 3), juste = Number(String(q.answer).replace(',', '.'));
const horaire = (v, m) => [
{ a: d(v * m), m: 'Tu as multiplié la distance par les minutes. Cherche plutôt la distance parcourue en une heure entière.' },
{ a: d(v / m), m: 'C\'est la distance parcourue en une minute. Combien de fois faut-il la compter pour faire une heure ?' },
{ a: d(v), m: 'C\'est la distance donnée, parcourue en moins d\'une heure. En une heure entière, on va plus loin.' },
{ a: [d(v * 100 / m), o.decimal(v * 100 / m, 1), o.decimal(v * 100 / m, 2)], m: `Tu as écrit $${m}$ minutes comme $0{,}${m}$ heure. Une heure compte soixante minutes : quelle fraction de l'heure est-ce ?` },
{ a: d(v * m / 60), m: 'Tu as multiplié la distance par la durée en heures. Une vitesse est une distance divisée par une durée.' }];
const forfait = (f, p, n, quoi) => [
{ a: d((f + p) * n), m: `Tu as compté la part fixe $${n}$ fois. On la paie une seule fois, quel que soit le nombre ${quoi}.` },
{ a: d(p * n), m: 'Ce prix ne contient pas la part fixe. Que paie-t-on aussi, une seule fois ?' },
{ a: d(f * n + p), m: 'Tu as échangé les deux prix : relis lequel est payé une seule fois.' },
{ a: d(f + p + n), m: 'Tu as tout additionné. Le prix à l\'unité se multiplie par la quantité.' }];
switch (q.title) {
case 'Compléter un tableau de valeurs': {
const [, u, v] = /y = (\d+)x \+ (\d+)/.exec(s).map(Number), lig = s.split('\n').filter((l) => /^\|/.test(l)).map((l) => l.split('|').map((k) => k.replace(/[$\s]/g, ''))), x = +lig[0][lig[2].indexOf('?')];
return [{ a: `${Number(`${u}${x}`) + v}`, m: `Tu as écrit $${u}$ et $${x}$ côte à côte. $${u}x$ veut dire $${u} \\times x$.` },
{ a: `${u * x}`, m: 'C\'est le résultat de la multiplication. La formule demande encore une addition.' },
{ a: `${u * (x + v)}`, m: 'Tu as commencé par l\'addition. Sans parenthèses, la multiplication passe avant.' },
{ a: `${u + x + v}`, m: `Entre $${u}$ et $x$, le signe sous-entendu est $\\times$, pas $+$.` }];
}
case 'Lire la température pour une heure donnée': {
const h = N[N.length - 1], T1 = N.slice(-7, -1);
return [{ a: `${h}`, m: 'C\'est l\'heure donnée dans la question. On cherche la température écrite dans la même colonne.' }, { a: T1.filter((x) => x !== juste).map(String), m: 'Cette température est bien dans le tableau, mais dans une autre colonne. Repère d\'abord l\'heure, en haut.' }];
}
case 'Lire l\'heure pour une température donnée':
return [{ a: `${N[N.length - 1]}`, m: 'C\'est la température donnée dans la question. On cherche l\'heure, écrite sur la première ligne.' }, { a: N.slice(0, 6).filter((x) => x !== juste).map(String), m: 'Cette heure est dans le tableau, mais la température écrite en dessous n\'est pas celle demandée.' }];
case 'Calcul de distance (5ème)': case 'Calcul de distance à vitesse constante':
return [{ a: d(a / b), m: 'Tu as divisé la vitesse par la durée. En roulant plusieurs heures, on fait plus de chemin qu\'en une heure.' }, { a: d(a + b), m: 'Tu as additionné des km/h et des heures. À chaque heure, le véhicule refait la même distance.' }, { a: d(a), m: 'C\'est la distance parcourue en une seule heure. Le trajet dure plus longtemps.' }];
case 'Calcul de vitesse moyenne (5ème)':
return [{ a: d(a * b), m: 'Tu as multiplié. La vitesse est la distance parcourue en une seule heure : elle est plus petite que la distance totale.' }, { a: d(a - b), m: 'Tu as soustrait des heures à des kilomètres. Partage plutôt la distance en heures égales.' }, { a: d(a), m: 'C\'est la distance de tout le trajet. On cherche celle qui est parcourue en une heure.' }];
case 'Calcul de durée de trajet (5ème)':
return [{ a: d(a * b), m: 'Tu as multiplié la distance par la vitesse. Cherche combien de fois la distance d\'une heure tient dans le trajet.' }, { a: d(b - a), m: 'C\'est la distance qui reste après une heure de route. On demande une durée, en heures.' }];
case 'Consommation proportionnelle de carburant (5ème)':
return [{ a: d(a * c), m: `Tu as compté $${a}$ litres pour chaque kilomètre. Cette quantité suffit pour $100$ km.` }, { a: d(c / 100), m: 'C\'est le nombre de fois $100$ km dans le trajet. Combien de litres faut-il à chaque fois ?' }, { a: d(a), m: 'C\'est la quantité pour $100$ km. Le trajet est plus long.' }];
case 'Lire la température pour une durée donnée': {
const x = /au bout de \$(\d+)\$ h/.exec(s)[1];
return [{ a: `${x}`, m: 'C\'est la durée donnée dans la question. La température se lit sur l\'axe vertical.' }, { a: d(juste / 2), m: 'As-tu compté les graduations ? Sur l\'axe vertical, elles ne vont pas de $1$ en $1$ : lis les nombres écrits.' }];
}
case 'Lire la durée pour une température donnée':
return [{ a: /vaut-elle \$(\d+)\$/.exec(s)[1], m: 'C\'est la température donnée dans la question. La durée se lit sur l\'axe horizontal.' }];
case 'Maximum sur un graphique':
return [{ a: `${2 * Math.max(...anciensPoints(q.statement, 12, 12).map((p) => p[1]))}`, m: 'C\'est la température la plus élevée, lue sur l\'axe vertical. On demande la durée : descends jusqu\'à l\'axe horizontal.' }];
case 'Calculer avec une formule « en fonction de »': {
const [p, f, n] = N;
return [{ a: d(p * (n + f)), m: 'Tu as commencé par l\'addition. Sans parenthèses, la multiplication passe avant.' }, { a: d(p * n), m: 'C\'est le prix des photos seules. La formule ajoute encore les frais d\'envoi.' }, { a: d((p + f) * n), m: 'Tu as compté les frais d\'envoi pour chaque photo. Ils sont payés une seule fois.' }, { a: d(p + n + f), m: 'Tu as additionné tous les nombres. Le prix d\'une photo se multiplie par le nombre de photos.' }];
}
case 'Trouver l\'erreur : remplacer une lettre':
return [{ a: ['1', '2', '3', '4'].filter((x) => +x !== juste), m: 'Refais ce calcul toi-même, ligne par ligne, avec tous les signes $\\times$ écrits. À quel endroit ton résultat est-il différent ?' }];
case 'Corriger l\'erreur : remplacer une lettre': {
const f = /P = (\d+)h \+ (\d+)/.exec(s), h = /h = (\d+)/.exec(s);
return [{ a: `${(s.match(/P = \d+\$/g) || ['']).pop().replace(/\D/g, '')}`, m: 'C\'est le résultat écrit dans le travail, qui est faux. Repars de la formule et refais chaque ligne.' }]
.concat(f && h ? [{ a: `${f[1] * h[1]}`, m: 'C\'est le résultat de la multiplication. La formule demande encore une addition.' }] : []);
}
case 'Point à placer pour tracer une courbe': {
const l = N.slice(-11), x = l[l.length - 1];
return [{ a: [0, 1, 2, 3, 4].filter((i) => i !== x).map((i) => `(${i};${l[5 + i]})`), m: 'Ce point est bien sur le graphique, mais il vient d\'une autre colonne du tableau.' }];
}
case 'Aire en fonction de la longueur (5ème)':
return [{ a: /^2x \+/, m: 'C\'est le périmètre du rectangle, le tour. L\'aire mesure la surface.' }, { a: /\^/, m: 'Un seul côté mesure $x$. L\'autre a une longueur fixe : $x$ n\'est pas multiplié par lui-même.' }, { a: /^x \+/, m: 'Tu as additionné la longueur et la largeur. Quelle opération donne l\'aire d\'un rectangle ?' }];
case 'Périmètre en fonction de la longueur (5ème)': case 'Périmètre d\'un rectangle en fonction de sa longueur':
return [{ a: /^\d+[xL]$/, m: s.includes(' x') || q.options.some((t) => t === `$${2 * a}x$`) ? 'Ce choix n\'a qu\'un terme en $x$ : la largeur, elle, ne dépend pas de $x$.' : 'C\'est longueur fois largeur : une aire. Le périmètre est la somme des quatre côtés.' }, { a: /^[xL] \+/, m: 'Il manque une longueur : un rectangle a deux côtés de cette longueur.' }, { a: /^2[xL] \+/, m: 'Il manque une largeur : un rectangle a deux largeurs et deux longueurs.' }];
case 'Volume d\'eau écoulé en fonction du temps (5ème)':
return [{ a: /\+/, m: 'Tu as additionné des litres par minute et des minutes. Le même volume coule à chaque minute.' }, { a: /frac/, m: 'Avec cette formule, le volume diminue quand le temps passe. Or le robinet coule toujours.' }, { a: /^\d+t$/, m: 'Essaie avec $t = 1$ : quel volume a coulé au bout d\'une minute ?' }];
case 'Périmètre d\'un carré (5ème)': case 'Périmètre d\'un triangle équilatéral (5ème)':
if (q.fautes) return [];
return [{ a: /\^/, m: 'Tu as multiplié des côtés entre eux. Un périmètre est une somme de longueurs.' }, { a: /\+/, m: 'Tu as ajouté le nombre de côtés à une longueur. Additionne plutôt les longueurs de tous les côtés.' }, { a: /x$/, m: 'Compte les côtés de la figure, puis additionne leurs longueurs une par une.' }];
case 'Comparer deux tarifs': {
const [p, f, r, n] = N, A = p * n, B = f + r * n;
return [{ a: [d(A), d(B)], m: 'C\'est le prix payé avec l\'un des deux tarifs. On demande la différence entre les deux prix.' }, { a: d(Math.abs(p - r) * n), m: 'Tu as oublié l\'abonnement. Il est payé une fois, avec le tarif B.' }, { a: d(Math.abs((f + r) * n - A)), m: 'Tu as compté l\'abonnement à chaque entrée. Il est payé une seule fois.' }];
}
case 'Course de taxi (5ème)': return forfait(a, b, c, 'de kilomètres');
case 'Abonnement et tarif réduit (5ème)': return forfait(a, b, c, 'de séances');
case 'Calcul d\'un coût avec forfait fixe (5ème)': return forfait(a, b, c, 'de jours');
case 'Tarif avec partie fixe et variable': return forfait(a, b, c, 'd\'heures');
case 'Nuage de points : prévoir une valeur': {
const n = N[N.length - 1], k = juste / n, P = anciensPoints(q.statement, 10, 10).find(([x, y]) => x !== y);
return P ? [{ a: [d(n * k * P[1] / P[0]), o.decimal(n * k * P[1] / P[0], 1), o.decimal(n * k * P[1] / P[0], 0)], m: 'Tu t\'es servi du point isolé, celui qui n\'est pas aligné avec les autres. Prends-en un autre.' }, { a: d(k), m: 'C\'est la valeur pour une seule unité de la grandeur horizontale. Il reste une multiplication à faire.' }] : [];
}
case 'Défi : à partir de combien ?': {
const [p, f, r] = N;
return [{ a: String(Math.floor(f / (p - r))), m: 'Calcule les deux prix pour ce nombre de séances : le tarif B est-il strictement moins cher ?' }, { a: [String(Math.ceil(f / p)), String(Math.floor(f / p))], m: 'As-tu comparé la carte au seul tarif A ? Avec la carte, chaque séance reste payante : compte ce qu\'on économise à chaque séance.' }, { a: String(p - r), m: 'C\'est l\'économie faite à chaque séance, en euros. Combien en faut-il pour rembourser la carte ?' }];
}
case 'Défi : retrouver la part fixe': {
const [x1, y1, x2, y2] = N.slice(-4), h = (y2 - y1) / (x2 - x1);
return [{ a: d(h), m: 'C\'est le prix d\'une heure. Il reste à trouver ce qu\'on paie en plus des heures.' }, { a: [d(y1 - x1), d(y1 - h)], m: 'As-tu enlevé un nombre d\'heures, ou le prix d\'une seule heure ? Il faut enlever le prix de toutes les heures.' }]
.concat(x2 - x1 > 1 ? [{ a: d(y2 - y1), m: 'C\'est le prix des heures supplémentaires. Sers-t\'en pour trouver le prix d\'une heure.' }] : [], x1 > 1 ? [{ a: d(h * x1), m: 'C\'est le prix des heures seules. La part fixe est ce qui reste quand on les enlève du prix payé.' }] : []);
}
case 'Défi : Distance en 1 heure 30 minutes (5ème)':
return [{ a: d(a * 1.3), m: '$1$ h $30$ min ne font pas $1{,}3$ h : quelle fraction d\'une heure représentent $30$ minutes ?' }, { a: d(a), m: 'C\'est la distance parcourue en une heure. Il reste $30$ minutes de route.' }, { a: d(a / 2), m: 'C\'est la distance parcourue pendant les $30$ minutes. Compte aussi l\'heure entière.' }, { a: d(a + 30), m: 'Tu as ajouté des minutes à des kilomètres. Quelle distance fait-on en une demi-heure ?' }, { a: d(a * 90), m: 'Tu as multiplié par des minutes. La vitesse est en km par heure : convertis la durée en heures.' }];
case 'Défi : Vitesse en 30 minutes (5ème)': case 'Défi : Vitesse en 15 minutes (5ème)': case 'Défi : Vitesse en 45 minutes (5ème)': case 'Défi : Vitesse moyenne avec conversion':
return horaire(a, b);
default: return [];
}
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_5P2(q, o) {
if (q.fautes && q._v && q._v.f) return [];
const vus = new Set([String(q.answer).replace('.', ',')]);
return fautes(q, o).map(({ a, m }) => ({ m, a: a instanceof RegExp ? a : [...new Set([].concat(a))].filter((x) => !vus.has(x) && vus.add(x)) })).filter(({ a }) => a instanceof RegExp || a.length);
},
familles_5P2() {
return {
1: [
() => {
const [t, y, dx, x, dy] = pick([
['Une station météo relève la température toutes les heures, du matin au soir.', 'la température', 'de l\'heure', 'l\'heure', 'de la température'],
['Un capteur mesure la hauteur d\'eau dans un port, à marée montante puis descendante.', 'la hauteur d\'eau', 'de l\'heure', 'l\'heure', 'de la hauteur d\'eau'],
['On filme un ballon lancé en l\'air. Sur chaque image, on mesure sa hauteur.', 'la hauteur du ballon', 'du temps', 'le temps', 'de la hauteur du ballon'],
['À l\'entrée d\'un musée, une affiche indique le prix du billet pour chaque âge. Plusieurs âges ont le même prix.', 'le prix du billet', 'de l\'âge', 'l\'âge', 'du prix du billet'],
['Pour envoyer un colis, on le pèse. Une affiche indique ensuite le prix, le même pour tous les colis de $1$ à $2$ kg.', 'le prix de l\'envoi', 'de la masse', 'la masse', 'du prix de l\'envoi'],
['Une montre enregistre le rythme cardiaque d\'une coureuse pendant son entraînement.', 'le rythme cardiaque', 'du temps', 'le temps', 'du rythme cardiaque'],
['Un magasin compte les clients présents à chaque heure de la journée.', 'le nombre de clients', 'de l\'heure', 'l\'heure', 'du nombre de clients'],
['Un compteur enregistre la vitesse d\'un cycliste pendant toute sa sortie.', 'la vitesse', 'du temps', 'le temps', 'de la vitesse'],
['Un parking affiche le nombre de voitures garées, à chaque heure de la journée.', 'le nombre de voitures', 'de l\'heure', 'l\'heure', 'du nombre de voitures'],
['Un avion décolle, vole, puis se pose. On suit son altitude pendant tout le vol.', 'l\'altitude', 'du temps', 'le temps', 'de l\'altitude'],
['Une montre suit une promeneuse, partie de chez elle et revenue chez elle. On connaît sa distance à la maison à chaque instant.', 'la distance à la maison', 'du temps', 'le temps', 'de la distance à la maison'],
['Un téléphone note son niveau de batterie pendant une semaine, avec plusieurs recharges.', 'le niveau de la batterie', 'du temps', 'le temps', 'du niveau de la batterie'],
['Une salle de sport affiche le prix d\'une séance selon l\'âge : un prix pour les moins de $18$ ans, un autre pour les adultes.', 'le prix d\'une séance', 'de l\'âge', 'l\'âge', 'du prix d\'une séance'],
['Un calendrier indique, pour chaque date, le temps qui s\'écoule entre le lever et le coucher du soleil.', 'la durée du jour', 'de la date', 'la date', 'de la durée du jour'],
['Une webcam compte les skieurs présents sur une piste, toutes les dix minutes.', 'le nombre de skieurs', 'de l\'heure', 'l\'heure', 'du nombre de skieurs'],
['Un capteur mesure le bruit dans une cantine, avant, pendant et après le repas.', 'le niveau de bruit', 'de l\'heure', 'l\'heure', 'du niveau de bruit'],
['Un manège tourne. On suit la hauteur d\'une nacelle au-dessus du sol pendant plusieurs tours.', 'la hauteur de la nacelle', 'du temps', 'le temps', 'de la hauteur de la nacelle'],
['On chauffe de l\'eau, puis on la laisse refroidir. Un thermomètre enregistre sa température.', 'la température de l\'eau', 'du temps', 'le temps', 'de la température de l\'eau'],
['Un relevé indique, pour chaque date de l\'année, l\'épaisseur de neige au sommet d\'une montagne.', 'l\'épaisseur de neige', 'de la date', 'la date', 'de l\'épaisseur de neige'],
['Un bus roule en ville et s\'arrête souvent. Un appareil enregistre sa vitesse.', 'la vitesse du bus', 'du temps', 'le temps', 'de la vitesse du bus'],
['Un club de judo range ses adhérents en catégories. Plusieurs âges sont dans la même catégorie, au même tarif.', 'le tarif', 'de l\'âge', 'l\'âge', 'du tarif'],
['Un transporteur pèse chaque valise. Le supplément à payer est le même de $20$ à $25$ kg.', 'le supplément à payer', 'de la masse', 'la masse', 'du supplément à payer'],
['Une bibliothèque note, pour chaque date, le nombre de livres empruntés.', 'le nombre de livres empruntés', 'de la date', 'la date', 'du nombre de livres empruntés'],
['Une notice indique la dose d\'un sirop, la même pour tous les enfants de $10$ à $15$ kg.', 'la dose de sirop', 'de la masse', 'la masse', 'de la dose de sirop'],
['Un sous-marin plonge, remonte un peu, puis plonge encore. On enregistre sa profondeur.', 'la profondeur', 'du temps', 'le temps', 'de la profondeur']]);
const M = (z) => z[0].toUpperCase() + z.slice(1);
return qcm({
title: 'Quelle grandeur dépend de l\'autre ?', skill: 'Employer l\'expression « en fonction de »',
statement: `${t}\n\nQuelle phrase décrit cette situation ?`,
bon: `${M(y)} est donnée en fonction ${dx}.`.replace(/^(Le [^.]*?) est donnée/, '$1 est donné'),
faux: [[`${M(x)} est donnée en fonction ${dy}.`.replace(/^(Le [^.]*?|L'âge) est donnée/, '$1 est donné'), 'Cette phrase veut dire qu\'on choisit la deuxième grandeur citée, puis qu\'on en déduit la première. Est-ce toujours possible ici ?'],
[`Il y a proportionnalité entre ${x} et ${y}.`, 'Dépendre ne veut pas dire être proportionnel. Ici, on ne multiplie pas toujours par le même nombre.'],
[`Il n'y a aucun lien entre ${x} et ${y}.`, 'Il y a un lien : si on connaît l\'une des deux grandeurs, on peut trouver l\'autre dans le relevé ou sur l\'affiche.']],
hint1: 'Laquelle des deux grandeurs connaît-on d\'abord ? Laquelle en déduit-on ?', hint2: `Une même valeur ${dy} peut-elle correspondre à plusieurs valeurs ${dx} ?`,
solution: `On connaît d'abord ${x}, puis on lit ${y}. Dans l'autre sens, cela ne marche pas : une même valeur ${dy} peut revenir plusieurs fois.\n\n${M(y)} dépend donc ${dx}.`
});
},
() => {
const k = rnd(0, 2), g = cherche(trajet, ({ a, p, b, u, v }) => distincts([a, p, a + p, a + p + b, u, u + v])), { a, p, b, u, v } = g, P = prenom();
const V = [
{ d: 'Combien de minutes l\'arrêt dure-t-il ?', r: p, h: `L'arrêt commence à $${a}$ min. Quand finit-il ?`, c: `La ligne est horizontale de $${a}$ min à $${a + p}$ min. L'arrêt dure $${a + p} - ${a} = ${p}$ minutes.`, f: [{ a: String(a), m: 'C\'est le moment où l\'arrêt commence. On demande combien de temps il dure.' }, { a: String(a + p), m: 'C\'est le moment où l\'arrêt se termine. On demande combien de temps il dure.' }, { a: String(a + p + b), m: 'C\'est la durée de toute la sortie. On demande seulement celle de l\'arrêt.' }, { a: String(u), m: 'C\'est une distance, lue sur l\'axe vertical. Le temps se lit sur l\'axe horizontal.' }] },
{ d: 'À combien de kilomètres de la maison l\'arrêt a-t-il lieu ?', r: u, h: 'Pars de la partie horizontale et va à gauche, jusqu\'à l\'axe vertical.', c: `La partie horizontale est à la hauteur $${u}$ : l'arrêt a lieu à $${u}$ km de la maison.`, f: [{ a: String(u + v), m: 'C\'est la distance à la fin du trajet. L\'arrêt a lieu avant.' }, { a: [String(a), String(a + p), String(p)], m: 'C\'est un temps, en minutes. Une distance se lit sur l\'axe vertical.' }] },
{ d: 'Combien de minutes après le départ de la maison le vélo repart-il ?', r: a + p, h: 'Où se termine la partie horizontale ? Descends de ce point jusqu\'à l\'axe horizontal.', c: `La partie horizontale se termine à $${a + p}$ min : le trajet reprend $${a + p}$ minutes après le départ.`, f: [{ a: String(a), m: 'C\'est le moment où l\'arrêt commence. On cherche celui où il se termine.' }, { a: String(p), m: 'C\'est la durée de l\'arrêt. Ici, on compte depuis le départ de la maison.' }, { a: String(a + p + b), m: 'C\'est la fin du trajet. On cherche la fin de l\'arrêt.' }] }][k];
return exo({
title: 'Un arrêt sur le graphique d\'un trajet', skill: 'Lire le graphique d\'un trajet',
statement: `${P.nom} part de sa maison à vélo et s'arrête une fois en route.${dessinTrajet(g)}${V.d}`, answer: String(V.r),
hint1: 'Pendant un arrêt, la distance à la maison ne change pas. À quoi cela ressemble-t-il sur le graphique ?', hint2: V.h, solution: V.c, fautes: V.f
});
},
() => {
const [qui, va, v, t] = cherche(() => pick([['Un randonneur', 'marche', rnd(3, 5), rnd(2, 6)], ['Une cycliste', 'roule', rnd(14, 24), rnd(2, 5)], ['Un car', 'roule', 5 * rnd(12, 18), rnd(2, 7)], ['Un train', 'roule', 10 * rnd(11, 25), rnd(2, 5)], ['Un voilier', 'navigue', rnd(8, 15), rnd(3, 9)], ['Une montgolfière', 'avance', rnd(10, 25), rnd(2, 4)]]), (z) => z[2] !== z[3]), D = v * t, k = rnd(0, 2), E = (x, op, y) => `$${x} ${op} ${y}$`;
const V = [
[`${qui} ${va} à $${v}$ km/h pendant $${t}$ h. Quel calcul donne la distance parcourue, en km ?`, [v, '\\times', t], [[[v, '\\div', t], 'En plusieurs heures, on parcourt plus de kilomètres qu\'en une seule. Une division donnerait moins.'], [[v, '+', t], 'On n\'additionne pas des km/h et des heures. À chaque heure, la même distance se répète.'], [[v, '-', t], 'On ne soustrait pas des heures à des km/h. À chaque heure, la même distance se répète.']], `En $1$ h, la distance est $${v}$ km. En $${t}$ h, elle est $${t}$ fois plus grande`],
[`${qui} ${va} pendant $${t}$ h et parcourt $${D}$ km. Quel calcul donne la vitesse moyenne, en km/h ?`, [D, '\\div', t], [[[D, '\\times', t], 'La vitesse est la distance d\'une seule heure : elle est plus petite que la distance totale.'], [[t, '\\div', D], 'Ce calcul donne un nombre plus petit que $1$. En une heure, on fait ici bien plus d\'un kilomètre.'], [[D, '-', t], 'On ne soustrait pas des heures à des kilomètres. Partage la distance en heures égales.']], `On partage $${D}$ km en $${t}$ heures égales`],
[`${qui} ${va} à $${v}$ km/h et parcourt $${D}$ km. Quel calcul donne la durée du trajet, en heures ?`, [D, '\\div', v], [[[D, '\\times', v], 'Le résultat serait énorme. Cherche combien de fois la distance d\'une heure tient dans le trajet.'], [[v, '\\div', D], 'Ce calcul donne moins d\'une heure. Or le trajet est plus long que la distance parcourue en une heure.'], [[D, '-', v], 'Ce calcul donne la distance qui reste après une heure, pas une durée.']], `On cherche combien de fois $${v}$ km tiennent dans $${D}$ km`]][k];
return qcm({
title: 'Quel calcul pour ce trajet ?', skill: 'Choisir la relation entre distance, durée et vitesse', statement: V[0], bon: E(...V[1]), faux: V[2].map(([e, m]) => [E(...e), m]),
hint1: 'Une vitesse en km/h dit combien de kilomètres on parcourt en une heure.', hint2: ['En deux heures, la distance double. Et ici ?', 'On connaît la distance de tout le trajet. On cherche celle d\'une seule heure.', 'On connaît la distance d\'une heure. Combien de fois faut-il la compter ?'][k],
solution: `${V[3]} : le calcul est ${E(...V[1])}.\n\nLe résultat est $${[D, v, t][k]}$ ${['km', 'km/h', 'h'][k]}.`
});
}
],
2: [
() => {
const h = rnd(1, 5), m = pick([6, 12, 15, 18, 24, 30, 36, 42, 45, 48, 54]), [ou, verbe] = pick([['Un trajet en car', 'dure'], ['Une randonnée', 'dure'], ['Un vol en avion', 'dure'], ['Une sortie à vélo', 'dure'], ['Une traversée en bateau', 'dure']]), D = m / 60;
if (rnd(0, 1)) return exo({
title: 'Convertir une durée avant de calculer', skill: 'Écrire une durée en heures décimales',
statement: `${ou} ${verbe} $${h}$ h $${m}$ min. Pour calculer la vitesse en km/h, il faut écrire cette durée **en heures**, avec un nombre décimal. Quel est ce nombre ?`, answer: rep(h + D),
hint1: 'Quelle fraction d\'une heure les minutes représentent-elles ? Une heure contient $60$ minutes.', hint2: `Calcule $${m} \\div 60$, puis ajoute les heures entières.`,
solution: `$${m} \\div 60 = ${nb(D)}$ : les $${m}$ minutes représentent $${nb(D)}$ h.\n\nLa durée est donc $${h} + ${nb(D)} = ${nb(h + D)}$ h.`,
fautes: [{ a: `${h},${String(m).padStart(2, '0')}`, m: 'Tu as écrit les minutes après la virgule. Une heure contient $60$ minutes, et non $100$.' }, { a: rep(D), m: 'C\'est la conversion des minutes seules. Il reste à ajouter les heures entières.' }, { a: rep(h * 60 + m), m: 'C\'est la durée en minutes. On demande une durée en heures.' }]
});
return exo({
title: 'Convertir une durée avant de calculer', skill: 'Lire une durée en heures décimales',
statement: `Une calculatrice donne $${nb(h + D)}$ h pour la durée d'un trajet. Cela fait $${h}$ h et combien de minutes ?`, answer: String(m),
hint1: `Les chiffres après la virgule ne sont pas des minutes : c'est une partie d'heure, $${nb(D)}$ h.`, hint2: `Une heure contient $60$ minutes. Prends-en $${nb(D)}$ fois.`,
solution: `La partie décimale représente $${nb(D)}$ h.\n\n$${nb(D)} \\times 60 = ${m}$ : le trajet dure $${h}$ h $${m}$ min.`,
fautes: [{ a: [...new Set([String(Math.round(D * 100)), String(D).slice(2)])], m: 'Tu as lu les chiffres après la virgule comme des minutes. Une heure contient $60$ minutes, et non $100$.' }, { a: String(h * 60 + m), m: 'C\'est toute la durée en minutes. Les heures entières sont déjà comptées à part.' }]
});
},
() => {
const P = prenom(), g = cherche(trajet, ({ a, b, u, v }) => velo(u, b) && Math.max(u / a, v / b) > 1.5 * Math.min(u / a, v / b)), { a, p, b, u, v } = g, vite = u / a > v / b, I = P.il === 'elle' ? 'Elle' : 'Il';
const H = {
A: ['s\'éloigne, s\'arrête, puis s\'éloigne encore', 'monte une côte, roule sur du plat, puis monte encore', [[0, 0], [a, u], [a + p, u], [a + p + b, u + v]], 'Il faudrait une ligne qui monte, une partie horizontale, puis une ligne qui monte encore.'],
B: ['s\'éloigne, s\'arrête, puis rentre à la maison', 'monte une côte, roule sur du plat, puis descend', [[0, 0], [a, u], [a + p, u], [a + p + b, 0]], 'Il faudrait une ligne qui monte, une partie horizontale, puis une ligne qui descend jusqu\'à zéro.'],
C: ['s\'éloigne, puis rentre à la maison sans s\'arrêter', 'monte une côte, puis descend de l\'autre côté', [[0, 0], [a, u], [a + b, 0]], 'Il faudrait une ligne qui monte, puis qui descend aussitôt jusqu\'à zéro.'],
D: vite ? ['s\'éloigne vite, puis plus lentement, sans s\'arrêter', 'monte une côte raide, puis une côte plus douce', [[0, 0], [a, u], [a + b, u + v]], 'Il faudrait une ligne qui monte sans arrêt, d\'abord raide, puis moins raide.'] : ['s\'éloigne lentement, puis plus vite, sans s\'arrêter', 'monte une côte douce, puis une côte plus raide', [[0, 0], [a, u], [a + b, u + v]], 'Il faudrait une ligne qui monte sans arrêt, d\'abord peu raide, puis plus raide.'],
F: ['part d\'un autre lieu, s\'arrête en route, puis rentre à la maison', 'descend une côte, roule sur du plat, puis descend encore', [[0, u + v], [a, v], [a + p, v], [a + p + b, 0]], 'Il faudrait une ligne qui commence en haut et descend jusqu\'à zéro, avec une partie horizontale.']
}, k = pick(Object.keys(H)), [bon, relief, pts] = H[k], mx = pts[pts.length - 1][0], my = Math.max(...pts.map((q) => q[1]));
return qcm({
title: 'Raconter une sortie à vélo', skill: 'Interpréter le graphique d\'un trajet',
statement: `${P.nom} fait du vélo. Le graphique donne sa distance à la maison en fonction du temps.${graphe('Distance à la maison, en kilomètres, selon le temps en minutes.', { pts, px: 5, mx, py: 1, my, ax: 'Temps (min)', ay: 'Distance à la maison (km)' })}Que peut-on affirmer d'après ce graphique ?`,
bon: `${I} ${bon}.`, faux: [[`${I} ${relief}.`, 'Le graphique n\'est pas un dessin de la route. Que mesure l\'axe vertical ? Une distance à la maison, pas une altitude.'], ...melange(Object.keys(H).filter((z) => z !== k)).map((z) => [`${I} ${H[z][0]}.`, H[z][3]])],
hint1: 'Lis d\'abord ce que mesure l\'axe vertical. Que veut dire une ligne qui monte ?', hint2: 'Monter : la distance à la maison augmente. Horizontal : elle ne change pas. Descendre : elle diminue.',
solution: `L'axe vertical donne la distance à la maison. Une ligne qui monte montre un éloignement, une ligne horizontale un arrêt, une ligne qui descend un retour.\n\nMorceau par morceau, on lit : ${P.il} ${bon}. Le graphique ne dit rien des côtes de la route.`
});
},
() => {
const [ctx, z] = pick([
[{ t: 'Marée', i: 'Voici la hauteur d\'eau dans un port, à partir de minuit.', q: (S) => `Un bateau a besoin d'au moins $${S}$ m d'eau pour sortir. Pendant combien d'heures peut-il sortir ?`, ax: 'Heure (h)', ay: 'Hauteur d\'eau (m)', px: 1, py: 1, u: 'h', n: 'heures' }, () => { const S = rnd(3, 4), M = S + rnd(1, 3), a = rnd(2, 4), c = rnd(8, 10); return [[0, rnd(1, 2)], [a, S], [6, M], [c, S], [12, rnd(1, 2)]]; }],
[{ t: 'Four', i: 'Voici la température d\'un four, à partir de l\'allumage.', q: (S) => `Un plat cuit seulement si la température est d'au moins $${S}$ °C. Pendant combien de minutes peut-il cuire ?`, ax: 'Temps (min)', ay: 'Température (°C)', px: 5, py: 20, u: 'min', n: 'minutes' }, () => { const S = 20 * rnd(5, 8), M = S + 20 * rnd(1, 2), a = 5 * rnd(1, 2), b = a + 5, c = b + 5 * rnd(2, 5), e = c + 5 * rnd(1, 2); return [[0, 20], [a, S], [b, M], [c, M], [e, S], [e + 10, S - 40]]; }],
[{ t: 'Piscine', i: 'Voici le nombre de personnes dans une piscine, à partir de l\'ouverture.', q: (S) => `Il faut un deuxième surveillant dès qu'il y a au moins $${S}$ personnes. Pendant combien d'heures faut-il deux surveillants ?`, ax: 'Temps depuis l\'ouverture (h)', ay: 'Nombre de personnes', px: 1, py: 10, u: 'h', n: 'heures' }, () => { const S = 10 * rnd(4, 6), M = S + 10 * rnd(1, 3), a = rnd(1, 3), b = a + rnd(1, 2), c = b + rnd(0, 2), e = c + rnd(1, 2); return [[0, 0], [a, S], [b, M], ...(c > b ? [[c, M]] : []), [e, S], [e + 2, 10]]; }]
]), pts = cherche(z, (P) => { const x1 = P[1][0], x2 = P[P.length - 2][0]; const M = Math.max(...P.map((p) => p[1])), H = P.filter((p) => p[1] === M); return distincts([x1, x2, x2 - x1, P[P.length - 1][0], M, ...(H.length > 1 ? [H[1][0] - H[0][0]] : [])]); });
const S = pts[1][1], x1 = pts[1][0], x2 = pts[pts.length - 2][0], M = Math.max(...pts.map((p) => p[1])), fin = pts[pts.length - 1][0], haut = pts.filter((p) => p[1] === M);
return exo({
title: 'Combien de temps au-dessus d\'une valeur ?', skill: 'Exploiter un graphique',
statement: `${ctx.i}${graphe(`${ctx.t}. ${ctx.ay} selon : ${ctx.ax}.`, { pts, px: ctx.px, mx: fin, py: ctx.py, my: M, ax: ctx.ax, ay: ctx.ay })}${ctx.q(S)}`, answer: String(x2 - x1),
hint1: `Suis la ligne horizontale de graduation $${S}$. Où rencontre-t-elle la courbe ?`, hint2: `La courbe est à la hauteur $${S}$ deux fois. Lis les deux instants, puis calcule la durée entre les deux.`,
solution: `La courbe est à la hauteur $${S}$ à $${x1}$ ${ctx.u}, puis à $${x2}$ ${ctx.u}. Entre les deux, elle est au-dessus.\n\n$${x2} - ${x1} = ${x2 - x1}$ : cela dure $${x2 - x1}$ ${ctx.n}.`,
fautes: [{ a: String(x1), m: 'C\'est l\'instant où la valeur est atteinte pour la première fois. On demande une durée, entre deux instants.' }, { a: String(x2), m: 'C\'est l\'instant où la courbe repasse sous la valeur. À partir de quand était-elle au-dessus ?' }, { a: String(fin), m: 'C\'est la durée de tout le graphique. La courbe n\'est pas toujours assez haute.' }, { a: String(M), m: 'C\'est la plus grande valeur, lue sur l\'axe vertical. Une durée se lit sur l\'axe horizontal.' }]
.concat(haut.length > 1 ? [{ a: String(haut[1][0] - haut[0][0]), m: 'Tu as compté seulement la partie horizontale, tout en haut. La courbe est déjà assez haute avant, et encore après.' }] : [])
});
}
],
3: [
() => {
const sorte = rnd(0, 6), tables = sorte < 3, de = (m) => (/^[ah]/.test(m) ? `d'${m}` : `de ${m}`); let a, b, dit, s = '', texte, un, h2;
if (tables) {
const p = rnd(1, 4), e = rnd(1, 3), w = 22 * Math.max(p, 2) + 4, H = e > 2 ? 60 : 44; a = 2 * p; b = 2 * e;
for (let i = 0; i < 3; i++) { s += rect(i * w, 0, w, H, { fond: C.orange, f: 0.2, w: 1.6 }); for (let j = 0; j < p; j++) for (const y of [-11, H + 11]) s += cercle(i * w + w * (j + 0.5) / p, y, 7, { fond: C.bleu, f: 0.5, c: C.bleu, w: 1.2 }); }
for (const x of [-11, 3 * w + 11]) for (let j = 0; j < e; j++) s += cercle(x, H * (j + 0.5) / e, 7, { fond: C.bleu, f: 0.5, c: C.bleu, w: 1.2 });
dit = `Trois tables bout à bout, vues de dessus. Chaque table a ${p} ${p > 1 ? 'chaises' : 'chaise'} en haut et ${p} en bas. À chaque extrémité de la rangée, il y a ${e} ${e > 1 ? 'chaises' : 'chaise'}.`;
texte = 'On met des tables bout à bout et on place les chaises comme sur la figure, dessinée pour $3$ tables.'; un = ['chaises', 'tables', 'table'];
h2 = `Chaque table apporte $${a}$ chaises, en haut et en bas. Et aux deux extrémités de la rangée ?`;
} else if (sorte > 4) {
const k = pick([3, 4, 5, 6]), u = 56, nom = ['triangles', 'carrés', 'pentagones', 'hexagones'][k - 3], m = (P, Q) => ligne([P, Q], { c: C.orange, w: 3.5 }) + cercle(P[0], P[1], 3, { fond: C.rouge, f: 1, c: C.rouge, w: 1 }); a = k - 1; b = 1;
const coins = k === 3 ? (i) => [[i * u / 2, i % 2 ? 0 : u * 0.87], [(i + 1) * u / 2, i % 2 ? u * 0.87 : 0], [(i + 2) * u / 2, i % 2 ? 0 : u * 0.87]] : k === 4 ? (i) => [[i * u, 0], [i * u, u], [i * u + u, u], [i * u + u, 0]] : k === 5 ? (i) => [[i * u, 20], [i * u, 70], [i * u + u, 70], [i * u + u, 20], [i * u + u / 2, 0]] : (i) => [[i * u, 18], [i * u, 62], [i * u + u / 2, 80], [i * u + u, 62], [i * u + u, 18], [i * u + u / 2, 0]];
const cles = new Set(); for (let i = 0; i < 3; i++) { const P = coins(i); P.forEach((A, j) => { const Q = P[(j + 1) % k], c = [A, Q].map(String).sort().join('|'); if (!cles.has(c)) { cles.add(c); s += m(A, Q) + m(Q, A); } }); }
dit = `Trois ${nom} en ligne, faits avec des allumettes. Chaque figure a ${k} côtés et partage un côté avec la suivante.`;
texte = `On fait des ${nom} en ligne avec des allumettes. La figure montre $3$ ${nom}.`; un = ['allumettes', nom, 'figure'];
h2 = `Un nouveau côté est déjà posé : il est commun avec la figure d'avant. Combien d'allumettes faut-il ajouter ?`;
} else {
const k = rnd(2, 6), w = 72, H = 74; a = k + 1; b = 1;
for (let i = 0; i < 3; i++) for (let j = 0; j < k; j++) s += rect(i * w + 5, 8 + (H - 22) * j / (k - 1), w - 10, 8, { fond: C.orange, f: 0.35, w: 1.2 });
for (let i = 0; i < 4; i++) s += rect(i * w - 5, 0, 10, H, { fond: C.bleu, f: 0.5, w: 1.4 });
dit = `Clôture de trois parties. Il y a quatre poteaux verticaux. Entre deux poteaux voisins, il y a ${k} planches horizontales.`;
texte = 'On construit une clôture avec des poteaux et des planches. La figure montre une clôture de $3$ parties.'; un = ['pièces de bois', 'parties', 'partie'];
h2 = `Chaque partie apporte $${k}$ planches et un poteau, à droite. Quel poteau n'est pas encore compté ?`;
}
const N = (n) => a * n + b;
return exo({
title: 'Écrire la formule d\'un assemblage', skill: 'Produire une formule en fonction de n',
statement: `${texte}${fig(dit, s)}Exprimer le nombre ${de(un[0])}${un[1] === 'parties' ? ' (poteaux et planches)' : ''} **en fonction du nombre $n$ ${de(un[1])}**.\n\n*Écrire une expression avec la lettre n, par exemple 7n+9.*`, answer: `${a}n+${b}`, answerType: 'developpement',
hint1: `Qu'est-ce qui s'ajoute à chaque nouvelle ${un[2]} ? Qu'est-ce qui n'est compté qu'une fois ?`, hint2: h2,
solution: `Chaque ${un[2]} apporte $${a}$ ${un[0]} : pour $n$ ${un[1]}, cela fait $${a}n$.\n\n${tables ? `Aux extrémités de la rangée, il y a toujours $${b}$ chaises` : un[2] === 'figure' ? 'Il reste la première allumette, qui n\'est commune à aucune autre figure avant elle' : 'Il reste le premier poteau, tout à gauche'}. Le nombre ${de(un[0])} est donc $${a}n + ${b}$.\n\nOn vérifie avec la figure : pour $n = 3$, $${a} \\times 3 + ${b} = ${N(3)}$.`,
fautes: [{ a: `${a + b}n`, m: tables ? 'Ta formule marche pour une seule table. Quand on en ajoute une, les chaises des extrémités sont-elles en plus ?' : un[2] === 'figure' ? 'Ta formule marche pour une seule figure. Deux figures voisines ont une allumette en commun.' : 'Ta formule marche pour une seule partie. Deux parties voisines ont un poteau en commun.' }, { a: `${a}n`, m: 'Tu as bien ce qui se répète. Teste ta formule avec la figure : il manque ce qui n\'est compté qu\'une fois.' }, { a: [`n+${a + b}`, `n+${a}`], m: 'Teste ta formule avec la figure, pour $n = 3$. Ce qui se répète à chaque fois se multiplie par $n$.' }, { a: String(N(3)), m: 'C\'est le nombre pour la figure dessinée. On demande une formule qui marche pour n\'importe quel nombre $n$.' }, { a: tables ? `${a + b}n-${b}` : `${a + b}n-1`, m: 'Teste ta formule avec la figure, pour $n = 3$ : trouves-tu ce que tu comptes ?' }]
.filter((f) => ![].concat(f.a).includes(`${a}n+${b}`))
});
},
() => {
const V = (d, t) => d * 60 / t, g = cherche(trajet, ({ a, p, b, u, v }) => distincts([V(u, a), V(v, b), V(u + v, a + p + b), V(u + v, a + b), V(u + v, b), V(v, a + p + b), V(u, a + p), u, v, a, b]) && Number.isInteger(V(u, a)) && Number.isInteger(V(v, b))), { a, p, b, u, v } = g, P = prenom(), ap = rnd(0, 2) > 0;
const [d, t] = ap ? [v, b] : [u, a], r = V(d, t), arr = (x) => rep(Math.round(x * 10) / 10);
return exo({
title: 'Vitesse sur une partie du trajet', skill: 'Calculer une vitesse à partir d\'un graphique',
statement: `${P.nom} part de sa maison à vélo, s'arrête une fois, puis repart.${dessinTrajet(g)}Quelle est sa vitesse ${ap ? '**après** l\'arrêt' : '**avant** l\'arrêt'}, en km/h ?`, answer: String(r),
hint1: `Repère la partie du graphique ${ap ? 'située après' : 'située avant'} la ligne horizontale. Quelle distance a-t-on parcourue ? En combien de minutes ?`, hint2: `Cette partie dure $${t}$ minutes. Combien de fois $${t}$ minutes y a-t-il dans une heure ?`,
solution: `${ap ? `Après l'arrêt, le temps passe de $${a + p}$ à $${a + p + b}$ min et la distance de $${u}$ à $${u + v}$ km.` : 'La première partie du trajet commence à la maison.'} On parcourt $${d}$ km en $${t}$ min.\n\n${Number.isInteger(60 / t) ? `Dans une heure, il y a $${60 / t}$ fois $${t}$ minutes : $${60 / t} \\times ${d} = ${r}$.` : `$${t}$ min font $${nb(t / 60)}$ h, et $${d} \\div ${nb(t / 60)} = ${r}$.`}\n\nLa vitesse est de $${r}$ km/h.`,
fautes: [{ a: rep(V(ap ? u : v, ap ? a : b)), m: `C'est la vitesse de l'autre partie du trajet. Relis la question : avant ou après l'arrêt ?` }]
.concat(ap ? [{ a: rep(V(u + v, b)), m: 'Tu as pris la distance depuis la maison. Compte seulement les kilomètres faits après l\'arrêt.' }, { a: arr(V(v, a + p + b)), m: 'Tu as compté le temps depuis le départ. Compte seulement les minutes après l\'arrêt.' }] : [{ a: arr(V(u, a + p)), m: 'Tu as compté aussi la durée de l\'arrêt. Quand la ligne devient-elle horizontale ?' }],
[{ a: arr(V(u + v, a + p + b)), m: 'C\'est la vitesse moyenne de tout le trajet, arrêt compris. On demande une seule partie.' }, { a: String(d), m: `Ce sont les kilomètres parcourus en quelques minutes. Combien en ferait-on en une heure entière ?` }])
});
},
() => {
const F = {
eL: ['étroit en bas, large en haut', [1, 3], 'l\'eau monterait vite, puis lentement'], Le: ['large en bas, étroit en haut', [3, 1], 'l\'eau monterait lentement, puis vite'], m: ['de la même largeur partout', [2], 'l\'eau monterait toujours à la même vitesse'],
LeL: ['étroit au milieu, large en bas et en haut', [3, 1, 3], 'l\'eau monterait lentement, puis vite, puis lentement'], eLe: ['large au milieu, étroit en bas et en haut', [1, 3, 1], 'l\'eau monterait vite, puis lentement, puis vite']
}, k = pick(Object.keys(F)), [bon, W] = F[k], nom = pick(['un vase', 'un flacon', 'un pot', 'un pichet', 'une carafe', 'un bocal']), n = W.length, h = 130 / n, tot = W.reduce((x, y) => x + y, 0), l = 200;
const G1 = W.reduce((P, w) => [...P, [P[P.length - 1][0] + l * w / tot, P[P.length - 1][1] - h]], [[0, 0]]), mot = { 1: 'raide', 2: 'droit jusqu\'en haut', 3: 'peu raide' };
const g = fig(`Hauteur d'eau selon le temps. ${n > 1 ? `Ligne brisée de ${n} morceaux, dans l'ordre : ${W.map((w) => mot[w]).join(', ')}.` : 'Un seul segment, droit, de l\'origine jusqu\'en haut.'}`,
L(0, 0, l + 30, 0, { w: 2 }) + L(0, 0, 0, -150, { w: 2 }) + ligne(G1, { c: C.bleu, w: 2.8 }) + G1.slice(1).map((q) => point(q, C.bleu)).join('') + T(l + 30, 20, 'Temps', { t: 13, a: 'end' }) + T(-10, -160, 'Hauteur d\'eau', { t: 13, a: 'start' }));
const D = W.map((w) => 18 * w), droite = [], gauche = []; W.forEach((w, i) => { droite.push([60 + D[i], -i * 90 / n], [60 + D[i], -(i + 1) * 90 / n]); gauche.unshift([60 - D[i], -(i + 1) * 90 / n], [60 - D[i], -i * 90 / n]); });
return qcm({
title: 'Reconnaître un récipient à son graphique', skill: 'Relier un graphique à une situation',
statement: `On remplit ${nom} avec un robinet qui coule toujours au même débit. Voici la hauteur d'eau en fonction du temps.${g}Quelle est la forme de ce récipient ?`,
bon: `Il est ${bon}.`, faux: melange(Object.keys(F).filter((z) => z !== k)).map((z) => [`Il est ${F[z][0]}.`, `Avec cette forme, ${F[z][2]}. Est-ce ce que montre le graphique, lu de gauche à droite ?`]),
hint1: 'Dans une partie étroite, il faut peu d\'eau pour faire monter le niveau. Monte-t-il vite ou lentement ?', hint2: 'Sur le graphique, une ligne raide montre une hauteur qui augmente vite. Lis-le de gauche à droite : le bas du récipient se remplit en premier.',
solution: `${n > 1 ? `De gauche à droite, la ligne est : ${W.map((w) => mot[w]).join(', puis ')}. Une ligne raide correspond à une partie étroite, une ligne peu raide à une partie large.` : 'La ligne est un seul segment : la hauteur augmente toujours à la même vitesse. La largeur ne change donc pas.'}\n\nLe récipient est ${bon}.${fig(`Récipient ${bon}.`, polygone([...droite, ...gauche], { fond: C.bleu, f: 0.18, w: 2 }))}`
});
}
],
4: [
() => {
const P = prenom(), [verbe, vs] = pick([['marche', [4, 5, 6]], ['court', [8, 9, 10, 12]]]);
const [v, w, z] = cherche(() => [pick(vs), rnd(12, 25), 5 * rnd(2, 9)], ([x, y, m]) => { const t = x * m / (y - x); return y > x && Number.isInteger(t) && t % 3 === 0 && x * m % 15 === 0 && t >= 6 && t <= 60 && distincts([t, m, t + m, x * m / y]); }), t = v * z / (w - v), A = v * z / 60, D = w * t / 60;
return exo({
title: 'Rattraper quelqu\'un parti plus tôt', skill: 'Résoudre un problème de vitesse',
statement: `${P.nom} ${verbe} sur une piste à $${v}$ km/h. Un cycliste part du même endroit, dans le même sens, $${z}$ minutes plus tard. Il roule à $${w}$ km/h.\n\nPendant combien de minutes roule-t-il avant de rattraper ${P.nom} ?`, answer: String(t),
hint1: `Quand le cycliste part, quelle est l'avance ${P.de}, en km ? Comment cette avance change-t-elle ensuite ?`, hint2: `L'avance est de $${nb(A)}$ km. En une heure, elle diminuerait de $${w} - ${v} = ${w - v}$ km.`,
solution: `• En $60$ min, ${P.nom} fait $${v}$ km. En $${z}$ min, cela fait $${v} \\times ${z} \\div 60 = ${nb(A)}$ km : c'est son avance.\n• En une heure, l'avance diminue de $${w} - ${v} = ${w - v}$ km.\n• Il faut donc $${nb(A)} \\div ${w - v} = ${nb(t / 60)}$ h, soit $${nb(t / 60)} \\times 60 = ${t}$ minutes.\n\nOn vérifie : le cycliste a fait $${w} \\times ${nb(t / 60)} = ${nb(D)}$ km, et ${P.nom} $${nb(A)} + ${v} \\times ${nb(t / 60)} = ${nb(D)}$ km.`,
fautes: [{ a: String(t + z), m: 'Tu as compté depuis le premier départ. On demande seulement la durée pendant laquelle le cycliste roule.' }, { a: rep(Math.round(v * z / w * 10) / 10), m: `C'est la durée pour refaire le chemin ${P.de} au moment du départ. Mais pendant ce temps, ${P.nom} avance encore.` }, { a: String(z), m: 'C\'est le temps entre les deux départs. Cherche plutôt à quelle vitesse l\'avance diminue.' }, { a: rep(Math.round(v * z / (w + v) * 10) / 10), m: 'As-tu additionné les deux vitesses ? Ils vont dans le même sens : l\'avance diminue de la différence des vitesses.' }]
});
},
() => {
const [x, y, qui, va] = pick([[10, 15], [15, 30], [20, 30], [24, 12], [30, 20], [18, 9], [12, 20], [15, 10]].map((c) => [...c, 'Un cycliste', 'roule']).concat([[60, 90], [90, 60], [60, 40], [40, 60], [90, 45], [50, 75], [80, 40], [60, 30]].map((c) => [...c, 'Un car', 'roule']), [[3, 6], [6, 3], [2, 6]].map((c) => [...c, 'Une randonneuse', 'marche']))), m = (() => { let k = Math.max(x, y); while (k % x || k % y) k += Math.max(x, y); return k; })();
const D = cherche(() => m * rnd(1, 6) / 2, (d) => { const T = d / x + d / y; return Number.isInteger(d) && T <= 9 && T >= 1.5 && distincts([2 * d / T, d / T, T, (x + y) / 2, d, x + y]); }), T = D / x + D / y, r = 2 * D / T, plus = Math.min(x, y);
return exo({
title: 'Vitesse moyenne sur un aller-retour', skill: 'Calculer une vitesse moyenne',
statement: `${qui} fait un aller-retour. Le lieu d'arrivée est à $${D}$ km. À l'aller, ${qui.startsWith('Une') ? 'elle' : 'il'} ${va} à $${x}$ km/h. Au retour, par la même route, à $${y}$ km/h.\n\nQuelle est sa vitesse moyenne sur l'ensemble du trajet, en km/h ?`, answer: rep(r),
hint1: 'Passe-t-on autant de temps à l\'aller qu\'au retour ? Cherche la distance totale et la durée totale.', hint2: `L'aller dure $${D} \\div ${x} = ${nb(D / x)}$ h. Calcule aussi la durée du retour.`,
solution: `• Aller : $${D} \\div ${x} = ${nb(D / x)}$ h. Retour : $${D} \\div ${y} = ${nb(D / y)}$ h.\n• Durée totale : $${nb(D / x)} + ${nb(D / y)} = ${nb(T)}$ h.\n• Distance totale : $2 \\times ${D} = ${2 * D}$ km.\n\n$${2 * D} \\div ${nb(T)} = ${nb(r)}$ : la vitesse moyenne est de $${nb(r)}$ km/h.\n\nCe n'est pas le milieu entre $${x}$ et $${y}$, car on passe plus de temps à $${plus}$ km/h.`,
fautes: [{ a: rep((x + y) / 2), m: 'Tu as fait la moyenne des deux vitesses. Mais on passe plus de temps à la vitesse la plus lente. Divise la distance totale par la durée totale.' }, { a: rep(D / T), m: 'La durée totale est juste, mais la distance ne compte que l\'aller. On fait aussi le retour.' }, { a: rep(T), m: 'C\'est la durée totale, en heures. Il reste à trouver combien de kilomètres sont faits en une heure, en moyenne.' }, { a: rep(x + y), m: 'Tu as additionné les deux vitesses. Le trajet se fait à une vitesse, puis à l\'autre, jamais aux deux ensemble.' }]
});
},
() => {
const c = pick([
{ t: 'On allume une bougie. Elle brûle régulièrement.', f: (x, y) => `Au bout de $${x}$ h, elle mesure $${y}$ cm.`, q: 'Au bout de combien d\'heures, depuis l\'allumage, sera-t-elle entièrement consumée ?', u: 'cm', h: 'h', a: () => rnd(2, 3), T: () => rnd(6, 10), g: 'la hauteur', z: 'consumée' },
{ t: 'On ouvre le robinet d\'une citerne. Elle se vide régulièrement.', f: (x, y) => `Au bout de $${x}$ min, elle contient $${y}$ L.`, q: 'Au bout de combien de minutes, depuis l\'ouverture, sera-t-elle vide ?', u: 'L', h: 'min', a: () => rnd(6, 20), T: () => rnd(12, 40), g: 'le volume', z: 'vide' },
{ t: 'Un drone décolle. Sa batterie se vide régulièrement.', f: (x, y) => `Au bout de $${x}$ min, elle est à $${y}$ %.`, q: 'Au bout de combien de minutes, depuis le décollage, serait-elle à $0$ % ?', u: 'points', h: 'min', a: () => rnd(3, 5), T: () => rnd(14, 24), g: 'le niveau', z: 'à $0$ %' }]);
const [a, F, x, y] = cherche(() => { const T = c.T(); return [c.a(), T, rnd(1, T - 5), rnd(3, T - 2)]; }, ([k, T, m, n]) => n - m >= 2 && (c.u !== 'points' || (k * T <= 100 && k * T >= 80)) && distincts([T, T - n, T - m, k, n - m, k * (n - m)]) && k * (T - n) !== n);
const [Y1, Y2] = [a * (F - x), a * (F - y)], M = c.g[0].toUpperCase() + c.g.slice(1);
return exo({
title: 'Prévoir la fin d\'une baisse régulière', skill: 'Résoudre un problème avec deux grandeurs',
statement: `${c.t} ${c.f(x, Y1)} ${c.f(y, Y2)}\n\n${c.q}`, answer: String(F),
hint1: `De combien ${c.g} a-t-${c.g.startsWith('la') ? 'elle' : 'il'} diminué entre les deux mesures ? En combien de temps ?`, hint2: `En $${y - x}$ ${c.h}, la baisse est de $${Y1} - ${Y2} = ${Y1 - Y2}$ ${c.u}. Cherche la baisse pour $1$ ${c.h}.`,
solution: `• Entre les deux mesures : $${y} - ${x} = ${y - x}$ ${c.h}, et une baisse de $${Y1} - ${Y2} = ${Y1 - Y2}$ ${c.u}.\n• En $1$ ${c.h} : $${Y1 - Y2} \\div ${y - x} = ${a}$ ${c.u}.\n• Il reste $${Y2}$ ${c.u === 'points' ? '%' : c.u} à la deuxième mesure : $${Y2} \\div ${a} = ${F - y}$ ${c.h} de plus.\n\n$${y} + ${F - y} = ${F}$ : elle sera ${c.z} au bout de $${F}$ ${c.h}.`,
fautes: [{ a: String(F - y), m: 'C\'est le temps qui reste après la deuxième mesure. On demande le temps depuis le début.' }, { a: String(F - x), m: 'C\'est le temps compté depuis la première mesure. On demande le temps depuis le début.' }, { a: String(a), m: `C'est la baisse pour $1$ ${c.h}. Sers-t'en pour savoir quand il ne restera rien.` }, { a: rep(Math.round(Y2 / (Y1 - Y2) * 10) / 10), m: `Tu as divisé par la baisse entre les deux mesures. Elle s'est faite en plusieurs ${c.h === 'h' ? 'heures' : 'minutes'}, pas en une seule.` }, { a: String(a * F), m: `C'est la valeur au tout début. On demande au bout de combien de temps il ne reste rien.` }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["5P2"] = "0fbc98";
