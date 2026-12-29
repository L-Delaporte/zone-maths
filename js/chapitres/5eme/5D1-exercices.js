// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/5N1.js, js/familles/5N2.js, js/familles/5N3.js, js/familles/5N4.js, js/familles/5N5.js, js/familles/5G1.js, js/familles/5G2.js, js/familles/5G3.js, js/familles/5G4.js, js/familles/5G5.js, js/familles/5G7.js, js/familles/5G6.js, js/familles/5D1.js, js/familles/5D2.js, js/familles/5P1.js, js/familles/5P2.js, js/familles/5A1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate5D1(tier = 1, mastery = 0) {
return this._h5_run('5D1', tier, mastery);
},
_h5_spec5D1({ st, m }) {
return [
[/Lecture d'un effectif maximal/, () => { const n = [...st.matchAll(/ : \$(\d+)\$/g)].map(x => `$${x[1]}$`); return n.length >= 2 ? `Compare un à un les effectifs de la liste : ${n.join(', ')}, et retiens le plus grand.` : null; }],
[/Retrouver un effectif manquant/, () => { const n = [...st.matchAll(/\$(\d+)\$/g)].map(x => x[1]); return n.length >= 3 ? `Additionne d'abord les effectifs connus : $${n.slice(1).join(' + ')}$, puis compare à l'effectif total.` : null; }],
[/Fréquence sous forme de fraction/, () => { const n = [...st.matchAll(/\$(\d+)\$/g)].map(x => +x[1]); return n.length >= 2 ? `Repère les deux nombres utiles : l'effectif du groupe, $${Math.min(n[0], n[1])}$, et l'effectif total, $${Math.max(n[0], n[1])}$. Lequel va au numérateur ?` : null; }],
[/Lire un diagramme en barres/, () => { const c = m(/catégorie « ([^»]+?) »/)[1]; return c ? `Ici, repère la barre « ${c} » et suis son sommet horizontalement jusqu'à l'axe des effectifs ; regarde d'abord de combien on avance à chaque graduation.` : null; }],
[/Repérer un maximum sur un graphique/, () => /\*\*(En quelle|Quel jour|Quel mois|À quel|Quelle heure)/.test(st) ? "Ici, repère le point le plus haut, puis descends verticalement jusqu'à l'axe horizontal : c'est cette graduation qu'il faut donner, pas la hauteur du point." : null],
[/Choisir une représentation/, () => { const d = m(/pour \*\*([^*]+)\*\*/)[1]; return d ? `Ici, le but est de ${d}. Ces catégories forment-elles ensemble un total ? Une date ou une durée est-elle en jeu ?` : null; }],
[/Tableur : choisir la bonne formule/, () => { const c = m(/saisir en ([A-Z]\d+) \?/)[1]; return c ? `Ici, la formule va dans la cellule ${c} : repère les cellules qui contiennent les valeurs (pas les titres), vérifie que ${c} n'est pas dans la plage, puis regarde si la formule fait bien le calcul demandé.` : null; }]
];
},
_h5_bars(cats, vals, g, yLabel = 'Effectif', y0 = 0) {
const maxV = Math.ceil(Math.max(...vals) / g) * g, H = 150, top = 20, left = 40, bw = 36, gap = 22;
const W = left + cats.length * (bw + gap) + 10, Y = v => top + H - ((v - y0) / (maxV - y0)) * H;
let s = '';
for (let v = y0; v <= maxV; v += g) s += this._h5_ln(left, Y(v), W - 5, Y(v), { stroke: 'var(--border-color, #cbd5e1)', w: 0.7 }) + this._h5_tx(left - 6, Y(v) + 4, String(v), { anchor: 'end', size: 10, weight: 500 });
s += this._h5_ln(left, top - 5, left, top + H, { w: 1.5 }) + this._h5_ln(left, top + H, W - 5, top + H, { w: 1.5 });
cats.forEach((c, i) => {
const x = left + gap / 2 + i * (bw + gap);
s += `<rect x="${x}" y="${Y(vals[i]).toFixed(1)}" width="${bw}" height="${(top + H - Y(vals[i])).toFixed(1)}" fill="#60a5fa" stroke="#1d4ed8" stroke-width="1"/>`;
s += this._h5_tx(x + bw / 2, top + H + 16, c, { size: 10, weight: 500 });
});
s += this._h5_tx(6, 12, yLabel, { anchor: 'start', size: 10 });
return this._h5_svg(W, top + H + 26, s, Math.min(360, W * 1.4)).replace('<svg ', `<svg role="img" aria-label="Diagramme en barres, ${yLabel}. Axe vertical gradué de ${g} en ${g} à partir de ${y0}. ${cats.map((c, i) => `${c} : ${vals[i]}`).join(' ; ')}." `);
},
_h5_serie(xs, ys, g, y0, yMax, xLab, yLab) {
const L = 46, T = 22, Wp = 276, Hp = 160, X = i => L + (i + 0.5) * Wp / xs.length, Y = y => T + Hp - ((y - y0) / (yMax - y0)) * Hp;
const grid = { stroke: 'var(--border-color, #cbd5e1)', w: 0.7 };
let s = '';
for (let y = y0; y <= yMax + 1e-9; y += g) s += this._h5_ln(L, Y(y), L + Wp, Y(y), grid) + this._h5_tx(L - 5, Y(y) + 4, this._h5_a(y), { anchor: 'end', size: 10, weight: 500 });
xs.forEach((c, i) => { s += this._h5_ln(X(i), T, X(i), T + Hp, grid) + this._h5_tx(X(i), T + Hp + 14, c, { size: 10, weight: 500 }); });
s += this._h5_ln(L, T + Hp, L + Wp + 8, T + Hp, { w: 1.6 }) + this._h5_ln(L, T + Hp, L, T - 6, { w: 1.6 });
s += `<polyline points="${ys.map((y, i) => `${X(i).toFixed(1)},${Y(y).toFixed(1)}`).join(' ')}" fill="none" stroke="#2563eb" stroke-width="2"/>`;
ys.forEach((y, i) => { s += `<circle cx="${X(i).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="3.5" fill="#2563eb"/>`; });
s += this._h5_tx(L + Wp + 8, T + Hp + 28, xLab, { anchor: 'end', size: 10 }) + this._h5_tx(4, 12, yLab, { anchor: 'start', size: 10 });
return this._h5_svg(L + Wp + 14, T + Hp + 34, s, 360).replace('<svg ', `<svg role="img" aria-label="Graphique cartésien, ${yLab}. Axe vertical gradué de ${this._h5_a(g)} en ${this._h5_a(g)}. ${xs.map((c, i) => `${c} : ${this._h5_a(ys[i])}`).join(' ; ')}." `);
},
_h5_old5D1(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const subType = this.randChoice(['total_sum', 'missing_count', 'mode_max']);
if (subType === 'total_sum') {
const e1 = this.randInt(4, 9);
const e2 = this.randInt(5, 11);
const e3 = this.randInt(3, 8);
const total = e1 + e2 + e3;
return {
chapterId: '5D1',
tier: 1,
title: "Calcul de l'effectif total",
statement: `Dans un club de sport, il y a $${e1}$ benjamins, $${e2}$ minimes et $${e3}$ cadets.\n**Quel est l'effectif total d'adhérents de ce club ?**`,
type: "exact",
answer: String(total),
hint1: "L'effectif total est la somme de tous les effectifs.",
solution: `$$N_{\\text{total}} = ${e1} + ${e2} + ${e3} = ${total}$$`
};
} else if (subType === 'missing_count') {
const total = this.randChoice([25, 28, 30, 32]);
const e1 = this.randInt(7, 10);
const e2 = this.randInt(8, 12);
const e3 = total - e1 - e2;
return {
chapterId: '5D1',
tier: 1,
title: "Retrouver un effectif manquant",
statement: `Dans une classe de $${total}$ élèves, $${e1}$ étudient l'espagnol, $${e2}$ étudient l'allemand et le reste étudie l'italien.\n**Combien d'élèves étudient l'italien ?**`,
type: "exact",
answer: String(e3),
hint1: "L'effectif total réunit les trois groupes. Lesquels connais-tu déjà ?",
solution: `$$N_{\\text{italien}} = ${total} - (${e1} + ${e2}) = ${total} - ${e1 + e2} = ${e3}$$`
};
} else {
const sports = ["Football", "Basketball", "Natation", "Tennis"];
const counts = this.shuffle([this.randInt(6, 9), this.randInt(10, 14), this.randInt(4, 7), this.randInt(2, 5)]);
const maxIdx = counts.indexOf(Math.max(...counts));
const maxSport = sports[maxIdx];
return {
chapterId: '5D1',
tier: 1,
title: "Lecture d'un effectif maximal",
statement: `Voici la répartition des élèves selon leur sport favori :\n- Football : $${counts[0]}$\n- Basketball : $${counts[1]}$\n- Natation : $${counts[2]}$\n- Tennis : $${counts[3]}$\n\n**Quel est l'effectif du sport le plus pratiqué ?**`,
type: "exact",
answer: String(counts[maxIdx]),
hint1: "L'effectif d'un sport est le nombre d'élèves qui l'ont choisi. Quel sport a été choisi le plus souvent ?",
solution: `Le plus grand effectif de la liste est $${counts[maxIdx]}$ : c'est celui du sport « ${maxSport} ».`
};
}
} else if (t === 2) {
const subType = this.randChoice(['freq_fraction', 'freq_decimal', 'find_count']);
if (subType === 'freq_fraction') {
const eff = this.randInt(3, 8);
const total = this.randChoice([10, 20, 25]);
const [sN, sD] = this.simplifyFraction(eff, total);
return {
chapterId: '5D1',
tier: 2,
title: "Fréquence sous forme de fraction",
statement: `Sur un effectif total de $${total}$ élèves, $${eff}$ ont choisi l'espagnol comme langue vivante.\n**Quelle est la fréquence de ce groupe ?** (Donner le résultat sous forme de fraction)`,
type: "exact",
answer: `${sN}/${sD}`,
placeholder: "Ex: 2/5",
hint1: "Formule : $\\text{Fréquence} = \\frac{\\text{effectif}}{\\text{effectif total}}$.",
solution: `$$\\text{Fréquence} = \\frac{${eff}}{${total}} = ${this.formatFraction(eff, total)}$$`
};
} else if (subType === 'freq_decimal') {
const total = this.randChoice([10, 20, 25, 40, 50]), eff = total / 5 * this.randInt(1, 2) + this.randChoice([0, total / 10 === Math.floor(total / 10) ? total / 10 : 1]);
const item = { eff, total, dec: this._h5_a(eff / total) };
return {
chapterId: '5D1',
tier: 2,
title: "Fréquence sous forme d'écriture décimale",
statement: `Dans un groupe de $${item.total}$ personnes, $${item.eff}$ ont les yeux bleus.\n**Donner la fréquence de ce caractère sous forme décimale.**`,
type: "exact",
answer: item.dec,
hint1: `Calcule le quotient décimal : $${item.eff} \\div ${item.total}$.`,
solution: `$$\\text{Fréquence} = \\frac{${item.eff}}{${item.total}} = ${item.eff} \\div ${item.total} = ${item.dec.replace(',', '{,}')}$$`
};
} else {
const N = (x) => this._h5_n(x), fin = (title, v, statement, hint1, hint2, solution, F) => ({ chapterId: '5D1', tier: t, title, type: 'exact', statement, answer: this._h5_a(v), hint1, hint2, solution, fautes: F.filter(([x], i) => Number.isInteger(Math.round(x * 1e6) / 1e2) && Math.abs(x - v) > 1e-9 && F.findIndex(([y]) => Math.abs(y - x) < 1e-9) === i).map(([x, m]) => ({ a: this._h5_a(x), m })), _v: { k: '5D1.lu', f: 1 } });
const [L, G, gens, tout] = this.randChoice([
[[20, 25, 30], ['demi-pensionnaires', 'élèves qui viennent à pied', 'élèves qui ont un animal'], 'une classe de $§$ élèves', 'élèves'],
[[40, 60, 80, 120], ['adhérents de moins de $15$ ans', 'nouveaux adhérents'], 'un club de $§$ adhérents', 'adhérents'],
[[200, 300, 400, 500], ['personnes qui trient leurs déchets', 'personnes qui lisent tous les jours', 'personnes qui font du vélo'], 'un sondage auprès de $§$ personnes', 'personnes'],
[[60, 80, 120, 160, 200], ['voitures électriques', 'voitures grises'], 'un parking où sont garées $§$ voitures', 'voitures']
]), nom = this.randChoice(G);
const autres = this.randInt(0, 2) === 0; let n, q1; do { n = this.randChoice(L); q1 = this.randChoice(/électriques|nouveaux/.test(nom) ? [0.05, 0.1, 0.15, 0.2, 0.25] : [0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.55, 0.6, 0.65, 0.7, 0.75]); } while (Math.abs(n * q1 - Math.round(n * q1)) > 1e-9 || n === 100 || (autres && Math.abs(n * (1 - q1) - 100 * q1) < 1e-9));
const e = Math.round(n * q1), v = autres ? n - e : e;
return fin("Retrouver un effectif à partir d'une fréquence", v, `Dans ${gens.replace('§', n)}, la fréquence des ${nom} est $${N(q1)}$.\n**Quel est ${autres ? `le nombre des autres ${tout}` : `l'effectif des ${nom}`} ?**`,
`Une fréquence est une partie du total. ${autres ? 'Trouve d\'abord l\'effectif du groupe dont on donne la fréquence.' : 'Quelle opération permet de prendre une partie d\'un nombre ?'}`, autres ? `L'effectif de ce groupe est $${n} \\times ${N(q1)}$. Compare-le ensuite au total.` : `Une fréquence de $${N(q1)}$, c'est $${N(100 * q1)}$ sur $100$. Combien cela fait-il sur $${n}$ ?`,
`L'effectif des ${nom} est $${n} \\times ${N(q1)} = ${e}$.${autres ? `\nLes autres sont $${n} - ${e} = ${v}$.` : ''}`,
[[n - v, autres ? 'C\'est l\'effectif du groupe dont on donne la fréquence. On demande tous les autres.' : 'C\'est l\'effectif de tous les autres. Relis la question.'], [Math.round(n / q1 * 100) / 100, 'Tu as divisé par la fréquence, et le résultat dépasse l\'effectif total. Prendre une partie d\'un nombre, c\'est multiplier.'], [100 * q1, 'C\'est la fréquence en pourcentage. On demande un effectif.'], [n * q1 / 10, 'La virgule est mal placée : refais la multiplication.'], [n * q1 * 10, 'La virgule est mal placée : refais la multiplication.']]);
}
} else if (t === 3) {
const subType = this.randChoice(['pct_table', 'missing_pct']);
if (subType === 'pct_table') {
const eff = this.randChoice([3, 5, 6, 8, 12]);
const total = this.randChoice([20, 25, 50]);
const pct = (eff / total) * 100;
return {
chapterId: '5D1',
tier: 3,
title: "Fréquence exprimée en pourcentage",
statement: `Dans une classe de $${total}$ élèves, $${eff}$ portent des lunettes.\n**Quel est le pourcentage d'élèves portant des lunettes ?** (Saisir uniquement le nombre, par exemple 25)`,
type: "exact",
answer: String(pct),
hint1: 'Quelle fraction de la classe porte des lunettes ? Écris-la, puis transforme-la en pourcentage.',
solution: `$$\\frac{${eff}}{${total}} \\times 100 = ${pct}$$\n$${pct}\\,\\%$ des élèves portent des lunettes.`
};
} else {
let p1, p2, p3;
do { p1 = 5 * this.randInt(2, 9); p2 = 5 * this.randInt(2, 9); p3 = 100 - p1 - p2; } while (p1 === p2 || p1 === p3 || p2 === p3);
return {
chapterId: '5D1',
tier: 3,
title: "Pourcentage complémentaire d'une série",
statement: `Dans une enquête, les personnes interrogées ont voté pour trois options :\n- Option A : $${p1}\\%$\n- Option B : $${p2}\\%$\n- Option C : le reste\n\n**Quel est le pourcentage de personnes ayant choisi l'option C ?** (Saisir uniquement le nombre, par exemple 12)`,
type: "exact",
answer: String(p3),
hint1: `La somme de tous les pourcentages d'une population vaut toujours $100\\%$. Soustrais $${p1}$ et $${p2}$ à 100.`,
solution: `$$\\text{Option C} = 100\\% - (${p1}\\% + ${p2}\\%) = 100\\% - ${p1 + p2}\\% = ${p3}\\%$$`
};
}
} else {
let tot, eff;
do {
tot = this.randChoice([12, 15, 18, 20, 24, 30, 36, 40, 45, 60, 72, 90, 120]);
eff = this.randInt(2, Math.floor(tot * 0.6));
} while ((360 * eff) % tot !== 0);
const deg = (360 * eff) / tot;
const [groupe, pop] = this.randChoice([
['qui viennent à vélo', 'élèves'], ['qui viennent en bus', 'élèves'], ['qui viennent à pied', 'élèves'],
['qui pratiquent le football', 'adhérents'], ['qui ont choisi l\'option théâtre', 'élèves'], ['qui préfèrent le chocolat noir', 'personnes interrogées']
]);
if (Math.random() < 0.4) {
return {
chapterId: '5D1',
tier: 4,
title: "Défi : Effectif à partir d'un angle de diagramme circulaire",
statement: `Un diagramme circulaire représente la répartition de $${tot}$ ${pop}. Le secteur correspondant au groupe de ceux ${groupe} a un angle de $${deg}^\\circ$.\n\n**Combien ${/^[aeiouéè]/i.test(pop) ? "d'" : 'de '}${pop} compte ce groupe ?**`,
type: "exact",
answer: String(eff),
hint1: `Le disque complet ($360^\\circ$) représente les $${tot}$ ${pop}. Quelle fraction du disque ce secteur occupe-t-il ?`,
solution: `Par proportionnalité avec les $360^\\circ$ du disque complet :\n$$\\text{Effectif} = \\frac{${deg}}{360} \\times ${tot} = ${eff}$$`
};
}
return {
chapterId: '5D1',
tier: 4,
title: "Défi : Angle dans un diagramme circulaire (Proportionnalité à 360°)",
statement: `Pour représenter la répartition de $${tot}$ ${pop} dans un diagramme circulaire, on s'intéresse au groupe des $${eff}$ ${pop} ${groupe}.\n\n**Quelle doit être la mesure en degrés de l'angle du secteur circulaire représentant ce groupe ?**`,
type: "exact",
answer: String(deg),
hint1: `Le disque complet représente $360^\\circ$ pour les $${tot}$ ${pop}. Quelle fraction de ces ${pop} ce groupe représente-t-il ?`,
solution: `Par proportionnalité avec les $360^\\circ$ du cercle complet :\n$$\\text{Angle} = \\frac{${eff}}{${tot}} \\times 360^\\circ = ${deg}^\\circ$$`
};
}
},
_h5_cfg5D1() {
const EFF = "**Effectifs** : l'effectif d'une valeur est le nombre de fois où elle apparaît ; l'effectif total est la somme de tous les effectifs.";
const FREQ = "**Fréquence** : $f = \\dfrac{\\text{effectif}}{\\text{effectif total}}$ ; elle peut s'écrire en fraction, en écriture décimale ou en pourcentage (en multipliant par 100). La somme des fréquences vaut 1 (ou 100 %).";
const CIRC = "**Diagramme circulaire** : les angles des secteurs sont proportionnels aux effectifs ; le disque entier ($360°$) représente l'effectif total.";
return {
old: [2, 2, 2, 2],
h1: [
[/effectif manquant/, "Additionne les effectifs connus, puis retire ce total de l'effectif total."],
[/effectif maximal/, "Repère la plus grande valeur parmi les effectifs donnés."],
[/effectif total/, "Additionne tous les effectifs."],
[/écriture décimale/, "Divise l'effectif par l'effectif total."],
[/à partir d'une fréquence/, "Multiplie l'effectif total par la fréquence."],
[/forme de fraction/, "Écris la fraction effectif sur effectif total, puis simplifie-la si possible."],
[/en pourcentage/, "Calcule la fréquence, puis multiplie par 100."],
[/complémentaire/, "La somme de tous les pourcentages vaut 100 % : retire les pourcentages connus."],
[/Effectif à partir d'un angle/, "Le disque entier correspond à l'effectif total : utilise la proportionnalité entre angle et effectif."],
[/Angle dans un diagramme/, "Le disque entier correspond à l'effectif total : utilise la proportionnalité entre effectif et angle."]
],
h2: [
[/Fréquence|pourcentage|Pourcentage/, FREQ],
[/diagramme circulaire|Angle dans/, CIRC]
],
h2def: [EFF, FREQ, FREQ, CIRC],
f: {
1: ['lire_barres', 'lire_cartesien'],
2: ['moyenne_simple', 'lire_barres_total', 'choisir_rep', 'cartesien_ecart', 'tableur_formule'],
3: ['moyenne_contexte', 'freq_barres', 'freq_manquante', 'cartesien_evolution', 'tableur_valeur', 'trompeur'],
4: ['note_manquante', 'moyenne_decalage', 'trompeur', 'moyenne_ponderee']
}
};
},
_h5_gen5D1(t, fam) {
const R = (a, b, ex) => this.randInt(a, b, ex), N = x => this._h5_n(x);
const MOY = "**Moyenne** d'une série : somme de toutes les valeurs divisée par le nombre de valeurs.";
const MOYP = MOY + " Avec des effectifs : Moyenne $= \\dfrac{\\text{somme des (valeur × effectif)}}{\\text{effectif total}}$.";
const Cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const FREQ = "**Fréquence** : $f = \\dfrac{\\text{effectif}}{\\text{effectif total}}$ ; en pourcentage : $f \\times 100$.";
const ctxs = [
{ q: 'Sport préféré des élèves de 5e', cats: ['Foot', 'Basket', 'Danse', 'Judo', 'Tennis'] },
{ q: 'Moyen de transport pour venir au collège', cats: ['Bus', 'Vélo', 'Pied', 'Voiture'] },
{ q: 'Fruit préféré', cats: ['Pomme', 'Fraise', 'Kiwi', 'Banane', 'Poire'] }
];
if (fam === 'lire_barres' || fam === 'lire_barres_total' || fam === 'freq_barres') {
const c = this.randChoice(ctxs), g = this.randChoice([1, 2, 5]);
const vals = c.cats.map(() => R(1, 8) * g);
const tot = vals.reduce((a, b) => a + b, 0), k = R(0, c.cats.length - 1);
const fig = this._h5_bars(c.cats, vals, g);
if (fam === 'lire_barres') return this._h5_q({
title: 'Lire un diagramme en barres',
statement: `Le diagramme ci-dessous donne les réponses à l'enquête « ${c.q} ».\n**Quel est l'effectif de la catégorie « ${c.cats[k]} » ?**\n${fig}`,
answer: String(vals[k]),
hint1: 'Repère le haut de la barre, puis lis la valeur correspondante sur l\'axe vertical (attention à la graduation).',
hint2: "**Diagramme en barres** : la hauteur de chaque barre est égale (ou proportionnelle) à l'effectif de la catégorie.",
solution: `Le haut de la barre « ${c.cats[k]} » est au niveau de $${vals[k]}$ sur l'axe des effectifs.\n**Conclusion** : l'effectif est $${vals[k]}$.`,
_v: { k: '5D1.bar', vals, i: k, m: 'eff' }
});
if (fam === 'lire_barres_total') return this._h5_q({
title: 'Effectif total à partir d\'un diagramme',
statement: `Le diagramme ci-dessous donne les réponses à l'enquête « ${c.q} ».\n**Combien de personnes ont répondu à l'enquête ?**\n${fig}`,
answer: String(tot),
hint1: 'Lis l\'effectif de chaque barre, puis additionne-les tous.',
hint2: "**Effectif total** : c'est la somme des effectifs de toutes les catégories.",
solution: `Effectifs lus : ${vals.join(' ; ')}.\nEffectif total : $${vals.join(' + ')} = ${tot}$.`,
_v: { k: '5D1.bar', vals, i: k, m: 'tot' }
});
return this._h5_q({
title: 'Fréquence lue sur un diagramme',
statement: `Le diagramme ci-dessous donne les réponses à l'enquête « ${c.q} ».\n**Quelle est la fréquence de la catégorie « ${c.cats[k]} », en pourcentage (arrondi à l'unité) ?**\n${fig}`,
answer: String(Math.round(100 * vals[k] / tot)),
hint1: 'Il te faut l\'effectif de la catégorie et l\'effectif total (somme de toutes les barres).',
hint2: FREQ,
solution: `**Étape 1** : effectif de « ${c.cats[k]} » : $${vals[k]}$ ; effectif total : $${vals.join(' + ')} = ${tot}$.\n**Étape 2** : $f = \\dfrac{${vals[k]}}{${tot}} \\times 100 ${(100 * vals[k]) % tot === 0 ? '=' : '\\approx'} ${Math.round(100 * vals[k] / tot)}$.\n**Conclusion** : ${(100 * vals[k]) % tot === 0 ? '' : 'environ '}$${Math.round(100 * vals[k] / tot)}$ %.`,
_v: { k: '5D1.bar', vals, i: k, m: 'pct' }
});
}
if (fam === 'moyenne_simple') {
const n = R(4, 6); let L; do { L = Array.from({ length: n }, () => R(5, 20)); } while (L.reduce((a, b) => a + b, 0) % n !== 0 && Math.random() < 0.6);
const s = L.reduce((a, b) => a + b, 0), m = s / n, ok = Math.abs(m * 10 - Math.round(m * 10)) < 1e-9;
return this._h5_q({
title: 'Calculer une moyenne',
statement: `Voici les notes (sur 20) obtenues par Lina à ses ${n} derniers contrôles : $${L.join(' \\; ; \\; ')}$.\n**Quelle est sa moyenne${ok ? '' : ' (arrondie au dixième)'} ?**`,
answer: this._h5_a(Math.round(m * 10) / 10),
hint1: 'Additionne toutes les notes, puis divise par le nombre de notes.',
hint2: MOY,
solution: `**Étape 1** : somme : $${L.join(' + ')} = ${s}$.\n**Étape 2** : $${s} \\div ${n} ${ok ? '=' : '\\approx'} ${N(Math.round(m * 10) / 10)}$.\n**Conclusion** : la moyenne est ${ok ? '' : 'environ '}$${N(Math.round(m * 10) / 10)}$.`,
_v: { k: '5D1.moy', L }
});
}
if (fam === 'moyenne_contexte') {
const c = this.randChoice([
{ d: n => `la durée, en minutes, du trajet de Sacha pour venir au collège pendant $${n}$ jours`, lo: 8, hi: 35, u: 'minutes' },
{ d: n => `les précipitations, en mm, relevées par une station météo pendant $${n}$ jours`, lo: 0, hi: 18, u: 'mm', z: true },
{ d: n => `le nombre de spectateurs à $${n}$ séances de cinéma`, lo: 35, hi: 180, u: 'spectateurs' },
{ d: n => `la distance, en km, parcourue à vélo par Inès pendant $${n}$ jours`, lo: 15, hi: 120, tenth: true, u: 'km' },
{ d: n => `le prix, en euros, d'un même livre dans $${n}$ librairies`, lo: 120, hi: 240, tenth: true, u: 'euros' },
{ d: n => `la masse, en kg, de $${n}$ colis`, lo: 12, hi: 95, tenth: true, u: 'kg' }
]);
const sc = c.tenth ? 10 : 1, n = c.tenth ? R(4, 5) : R(6, 8);
let I, Si;
do { I = Array.from({ length: n }, () => R(c.lo, c.hi)); Si = I.reduce((a, b) => a + b, 0); } while (Math.abs((Si * 10 / sc / n) % 1 - 0.5) < 1e-9 && c.tenth);
const L = I.map(v => v / sc), S = Si / sc, ok = (Si * 10 / sc) % n === 0, rm = Math.round(Si * 10 / sc / n) / 10;
return this._h5_q({
title: 'Calculer une moyenne en contexte',
statement: `Voici ${c.d(n)} : $${L.map(N).join(' \\; ; \\; ')}$.\n**Quelle est la moyenne de cette série${ok ? '' : ' (arrondie au dixième)'} ?**`,
answer: this._h5_a(rm),
hint1: `Additionne toutes les valeurs, puis divise par le nombre de valeurs${c.z ? ' (une valeur égale à $0$ compte aussi)' : ''}.`,
hint2: `Il y a $${n}$ valeurs : la somme sera divisée par $${n}$. Le résultat garde l'unité des valeurs.`,
solution: `**Étape 1** : somme : $${L.map(N).join(' + ')} = ${N(S)}$.\n**Étape 2** : $${N(S)} \\div ${n} ${ok ? '=' : '\\approx'} ${N(rm)}$.\n**Conclusion** : la moyenne est ${ok ? '' : 'environ '}$${N(rm)}$ ${c.u}.`,
_v: { k: '5D1.moy', L }
});
}
if (fam === 'lire_cartesien' || fam === 'cartesien_ecart' || fam === 'cartesien_evolution') {
const HE = ['8 h', '10 h', '12 h', '14 h', '16 h', '18 h'], SE = ['S1', 'S2', 'S3', 'S4', 'S5', 'S6'], AN = ['2015', '2017', '2019', '2021', '2023', '2025'], JO = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'], MO = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin'];
const c = this.randChoice([
{ d: "la température relevée dans un jardin au cours d'une journée", xs: HE, bt: HE, at: HE.map(s => `à ${s}`), xl: 'Heure', yl: 'Température (°C)', g: 2, lo: 3, hi: 12, u: '°C',
q: a => `Quelle température, en °C, a été relevée ${a} ?`, qm: 'À quel moment la température a-t-elle été la plus élevée ?', e: (a, b) => `Quel est l'écart de température, en °C, entre ${a} et ${b} ?`, h: 'Quelle a été la plus forte hausse de température, en °C, entre deux relevés consécutifs ?' },
{ d: "la hauteur d'une plante, mesurée chaque semaine", xs: SE, bt: SE.map(s => `la semaine ${s.slice(1)}`), at: SE.map(s => `en semaine ${s.slice(1)}`), xl: 'Semaine', yl: 'Hauteur (cm)', g: 5, mono: true, u: 'cm',
q: a => `Quelle était la hauteur de la plante, en cm, ${a} ?`, e: (a, b) => `De combien de centimètres la plante a-t-elle grandi entre ${a} et ${b} ?`, h: 'Quelle a été la plus forte croissance de la plante, en cm, entre deux semaines consécutives ?' },
{ d: "le nombre de visiteurs d'un musée, mois après mois", xs: ['Janv.', 'Févr.', 'Mars', 'Avril', 'Mai', 'Juin'], bt: MO, at: MO.map(s => `en ${s}`), xl: 'Mois', yl: 'Visiteurs', g: 50, lo: 2, hi: 12, u: 'visiteurs',
q: a => `Combien de visiteurs le musée a-t-il reçus ${a} ?`, qm: 'Quel mois le musée a-t-il reçu le plus de visiteurs ?', e: (a, b) => `Quel est l'écart du nombre de visiteurs entre ${a} et ${b} ?`, h: "Quelle a été la plus forte hausse du nombre de visiteurs d'un mois au suivant ?" },
{ d: "la hauteur d'eau d'un bassin, mesurée chaque jour", xs: ['Lun.', 'Mar.', 'Mer.', 'Jeu.', 'Ven.', 'Sam.'], bt: JO, at: JO, xl: 'Jour', yl: 'Hauteur (cm)', g: 10, lo: 2, hi: 10, u: 'cm',
q: a => `Quelle était la hauteur d'eau du bassin, en cm, ${a} ?`, qm: "Quel jour la hauteur d'eau a-t-elle été la plus élevée ?", e: (a, b) => `Quel est l'écart de hauteur d'eau, en cm, entre ${a} et ${b} ?`, h: "Quelle a été la plus forte hausse de la hauteur d'eau, en cm, d'un jour au lendemain ?" },
{ d: "le nombre d'habitants d'un village", xs: AN, bt: AN, at: AN.map(s => `en ${s}`), xl: 'Année', yl: 'Habitants', g: 100, lo: 3, hi: 12, u: 'habitants',
q: a => `Combien d'habitants le village comptait-il ${a} ?`, qm: "En quelle année le village comptait-il le plus d'habitants ?", e: (a, b) => `Quel est l'écart du nombre d'habitants entre ${a} et ${b} ?`, h: "Quelle a été la plus forte hausse du nombre d'habitants entre deux relevés consécutifs ?" }
]);
const n = c.xs.length, g = c.g;
let ys;
do {
if (c.mono) { ys = [R(1, 3) * g]; for (let i = 1; i < n; i++) ys.push(ys[i - 1] + R(0, 3) * g); } else {
const jour = c.xs === HE, k = R(2, 4), e = c.xs === AN ? 2 : 3;
ys = [jour ? R(c.lo, 7) : R(c.lo, c.hi)];
while (ys.length < n) ys.push(Math.min(c.hi, Math.max(c.lo, ys[ys.length - 1] + (jour ? (ys.length <= k ? R(0, 3) : -R(0, 3)) : R(-e, e)))));
ys = ys.map((y) => y * g);
}
} while (ys.filter(y => y === Math.max(...ys)).length !== 1 || ys.slice(1).every((y, i) => y <= ys[i]));
const yMax = Math.max(...ys), rises = ys.slice(1).map((y, i) => y - ys[i]), best = Math.max(...rises);
const fig = this._h5_serie(c.xs, ys, g, 0, Math.ceil(yMax / g) * g, c.xl, c.yl);
const Q = ask => `Le graphique cartésien ci-dessous représente ${c.d}.\n**${ask}**\n${fig}`;
const unit = v => `$${N(v)}$ ${c.u}`;
if (fam === 'lire_cartesien') {
if (!c.mono && Math.random() < 0.35) {
const kM = ys.indexOf(yMax), others = this.shuffle([...Array(n).keys()].filter(i => i !== kM)).slice(0, 3);
return this._h5_mcq({
title: 'Repérer un maximum sur un graphique cartésien',
statement: Q(c.qm),
hint1: 'Cherche le point le plus haut du graphique.',
hint2: "**Graphique cartésien** : chaque point associe une valeur de l'axe horizontal à une valeur de l'axe vertical. Descends du point le plus haut jusqu'à l'axe horizontal.",
solution: `Le point le plus haut du graphique se trouve au-dessus de « ${c.xs[kM]} », au niveau de ${unit(yMax)}.\n**Conclusion** : ${c.at[kM]}.`,
_v: { k: '5D1.car', ys, at: c.at, m: 'max' }
}, Cap(c.at[kM]), others.map(i => Cap(c.at[i])));
}
const k = R(0, n - 1);
return this._h5_q({
title: 'Lire un graphique cartésien',
statement: Q(c.q(c.at[k])),
answer: String(ys[k]),
hint1: "Repère le moment demandé sur l'axe horizontal, monte jusqu'au point du graphique, puis lis sa valeur sur l'axe vertical.",
hint2: `**Graphique cartésien** : chaque point associe une valeur de l'axe horizontal à une valeur de l'axe vertical. Ici, l'axe vertical est gradué de $${g}$ en $${g}$.`,
solution: `Au-dessus de « ${c.xs[k]} », le point du graphique est au niveau de $${N(ys[k])}$ sur l'axe vertical.\n**Conclusion** : la valeur cherchée est ${unit(ys[k])}.`,
_v: { k: '5D1.car', ys, i: k, m: 'val' }
});
}
if (fam === 'cartesien_ecart') {
let i, j;
do { i = R(0, n - 2); j = R(i + 1, n - 1); } while (ys[i] === ys[j]);
const a = ys[i], b = ys[j], dif = Math.abs(a - b);
return this._h5_q({
title: 'Comparer deux valeurs sur un graphique cartésien',
statement: Q(c.e(c.bt[i], c.bt[j])),
answer: String(dif),
hint1: 'Lis les deux valeurs sur le graphique, puis soustrais la plus petite de la plus grande.',
hint2: `Commence par lire la valeur ${c.at[i]} sur l'axe vertical, puis fais de même ${c.at[j]}.`,
solution: `${Cap(c.at[i])}, on lit ${unit(a)} ; ${c.at[j]}, on lit ${unit(b)}.\nÉcart : $${N(Math.max(a, b))} - ${N(Math.min(a, b))} = ${N(dif)}$.\n**Conclusion** : l'écart est de ${unit(dif)}.`,
_v: { k: '5D1.car', ys, i, j, m: 'ecart' }
});
}
const uniq = rises.filter(x => x === best).length === 1;
const mode = this.randChoice(uniq ? ['hausse', 'periode', 'moyenne'] : ['hausse', 'moyenne']);
const De = s => (/^[aeiouéè]/i.test(s) ? `d'${s}` : `de ${s}`);
const detail = rises.map((d, i) => d > 0 ? `${De(c.bt[i])} à ${c.bt[i + 1]} : $${N(ys[i + 1])} - ${N(ys[i])} = ${N(d)}$` : null).filter(Boolean).join(' ; ');
if (mode === 'hausse') return this._h5_q({
title: 'Évolution lue sur un graphique cartésien',
statement: Q(c.h),
answer: String(best),
hint1: "Pour chaque intervalle où le graphique monte, calcule la différence entre la valeur d'arrivée et la valeur de départ, puis garde la plus grande.",
hint2: `Il y a $${n - 1}$ intervalles entre deux relevés consécutifs : ne retiens que ceux où la valeur augmente.`,
solution: `Hausses entre relevés consécutifs : ${detail}.\n**Conclusion** : la plus forte hausse est de ${unit(best)}.`,
_v: { k: '5D1.car', ys, m: 'hausse' }
});
if (mode === 'periode') {
const iB = rises.indexOf(best), lab = i => `Entre ${c.bt[i]} et ${c.bt[i + 1]}`;
return this._h5_mcq({
title: 'Repérer la plus forte hausse sur un graphique cartésien',
statement: Q('Entre quels relevés consécutifs la hausse est-elle la plus forte ?'),
hint1: "Le segment qui monte le plus raide correspond à la plus forte hausse : vérifie-le en calculant les écarts entre relevés consécutifs.",
hint2: `Il y a $${n - 1}$ intervalles à examiner ; seuls ceux où la valeur augmente sont candidats.`,
solution: `Hausses entre relevés consécutifs : ${detail}.\n**Conclusion** : la plus forte hausse (${unit(best)}) a lieu entre ${c.bt[iB]} et ${c.bt[iB + 1]}.`,
_v: { k: '5D1.car', ys, bt: c.bt, m: 'periode' }
}, lab(iB), this.shuffle([...Array(n - 1).keys()].filter(i => i !== iB)).slice(0, 3).map(lab));
}
const s = ys.reduce((a, b) => a + b, 0), m = s / n, ok = Math.abs(m * 10 - Math.round(m * 10)) < 1e-9, rm = Math.round(m * 10) / 10;
return this._h5_q({
title: 'Moyenne de valeurs lues sur un graphique',
statement: Q(`Quelle est la moyenne des $${n}$ valeurs représentées${ok ? '' : ' (arrondie au dixième)'} ?`),
answer: this._h5_a(rm),
hint1: 'Lis toutes les valeurs sur le graphique, additionne-les, puis divise par le nombre de relevés.',
hint2: MOY,
solution: `**Étape 1** : valeurs lues : $${ys.map(N).join(' \\; ; \\; ')}$.\n**Étape 2** : somme : $${ys.map(N).join(' + ')} = ${N(s)}$.\n**Étape 3** : $${N(s)} \\div ${n} ${ok ? '=' : '\\approx'} ${N(rm)}$.\n**Conclusion** : la moyenne est ${ok ? '' : 'environ '}${unit(rm)}.`,
_v: { k: '5D1.moy', L: ys }
});
}
if (fam === 'choisir_rep') {
const kinds = [
{ o: 'Un diagramme circulaire', why: "Il s'agit de montrer des **parts d'un tout** : le disque entier représente le total, et chaque secteur représente une part.", L: [
"montrer quelle part du budget d'un club est consacrée au matériel, aux transports, aux licences et aux repas",
'montrer la part de chaque activité (sommeil, collège, loisirs, repas) dans une journée complète',
"montrer la part de chaque type de déchet (papier, plastique, verre, déchets alimentaires) dans la poubelle d'un collège",
"montrer comment les élèves d'un collège se répartissent entre externes et demi-pensionnaires",
"montrer la part de chaque source d'énergie dans l'électricité produite par un pays",
"montrer la répartition des votes entre les candidats à l'élection des délégués" ] },
{ o: 'Un diagramme en barres', why: "Il s'agit de **comparer** des catégories entre elles : les hauteurs des barres se comparent d'un seul coup d'œil.", L: [
'comparer le nombre de livres empruntés au CDI par chaque classe de 5e',
'comparer la hauteur de cinq monuments célèbres',
'comparer le nombre de médailles remportées par quatre pays',
"comparer le nombre d'habitants de cinq villes",
"comparer le prix d'un même vélo dans quatre magasins",
"comparer les points marqués par chaque joueur d'une équipe lors d'un match" ] },
{ o: 'Un graphique cartésien', why: "Il s'agit de suivre une **évolution** au cours du temps : chaque point correspond à un instant, et la ligne fait apparaître les hausses et les baisses.", L: [
"suivre l'évolution de la température extérieure, heure par heure, au cours d'une journée",
"suivre l'évolution de la taille d'un enfant, année après année, de sa naissance à ses dix ans",
"montrer l'évolution du nombre d'habitants d'une commune depuis l'an 2000",
"suivre l'évolution de la hauteur d'une rivière, jour après jour, pendant un mois",
"montrer l'évolution du nombre de visiteurs d'un musée, mois après mois",
"suivre l'évolution du prix d'un ticket de bus depuis dix ans" ] }
];
const k = this.randChoice(kinds), goal = this.randChoice(k.L);
return this._h5_mcq({
title: 'Choisir une représentation',
statement: `On dispose de données et on veut les représenter pour **${goal}**.\n**Quelle représentation est la plus adaptée ?**`,
hint1: "Demande-toi ce que l'on veut voir : des parts d'un tout, une comparaison entre catégories, ou une évolution au cours du temps ?",
hint2: "**Choisir une représentation** : le diagramme circulaire convient aux parts d'un tout, le diagramme en barres à la comparaison de catégories, le graphique cartésien au suivi d'une évolution.",
solution: `${k.why}\n**Conclusion** : la représentation la plus adaptée est ${k.o.charAt(0).toLowerCase() + k.o.slice(1)}.`,
_v: { k: '5D1.rep', goal }
}, k.o, kinds.filter(x => x !== k).map(x => x.o));
}
if (fam === 'tableur_formule' || fam === 'tableur_valeur') {
const c = this.randChoice([
{ t: 'le nombre de tickets de tombola vendus par classe', a: 'Classe', l: 'Tickets', cats: ['5e A', '5e B', '5e C', '5e D', '5e E'], lo: 8, hi: 40, fq: true },
{ t: 'le nombre de livres empruntés au CDI chaque jour', a: 'Jour', l: 'Livres', cats: ['Lundi', 'Mardi', 'Jeudi', 'Vendredi'], lo: 5, hi: 30, fq: true },
{ t: "le nombre d'élèves inscrits à chaque atelier", a: 'Atelier', l: 'Inscrits', cats: ['Théâtre', 'Échecs', 'Chorale', 'Robotique', 'Jardin'], lo: 6, hi: 30, fq: true },
{ t: 'les réponses à un sondage sur le fruit préféré', a: 'Fruit', l: 'Effectif', cats: ['Pomme', 'Fraise', 'Kiwi', 'Poire'], lo: 4, hi: 25, fq: true },
{ t: 'les points marqués par une équipe à chaque match', a: 'Match', l: 'Points', cats: ['M1', 'M2', 'M3', 'M4', 'M5'], lo: 10, hi: 60 },
{ t: 'la distance parcourue à vélo chaque semaine, en km', a: 'Semaine', l: 'Distance', cats: ['S1', 'S2', 'S3', 'S4', 'S5'], lo: 12, hi: 45 }
]);
const m = this.randChoice(c.a === 'Fruit' ? ['somme', 'freq'] : c.fq ? ['somme', 'moyenne', 'freq'] : ['somme', 'moyenne']);
const n = (fam === 'tableur_valeur' && m !== 'somme') ? (c.cats.length >= 5 ? R(4, 5) : 4) : R(3, c.cats.length);
const col = i => String.fromCharCode(66 + i), T = col(n), r2 = `${col(0)}2:${col(n - 1)}2`, j = R(0, n - 1), cj = col(j);
const cats = c.cats.slice(0, n);
let vals = Array.from({ length: n }, () => R(c.lo, c.hi));
if (fam === 'tableur_valeur' && m === 'freq') {
const Tot = this.randChoice([20, 25, 50]);
do { vals = Array.from({ length: n - 1 }, () => R(1, Math.floor(2 * Tot / n))); vals.push(Tot - vals.reduce((a, b) => a + b, 0)); } while (vals[n - 1] < 1);
}
const tot = vals.reduce((a, b) => a + b, 0);
const sheet = rows => {
const L = ['A', ...Array.from({ length: rows[0].length - 1 }, (_, i) => col(i))];
return `| | ${L.join(' | ')} |\n|:-:|${L.map(() => ':-:').join('|')}|\n${rows.map((r, i) => `| ${i + 1} | ${r.join(' | ')} |`).join('\n')}`;
};
const head = [c.a, ...cats, m === 'moyenne' ? 'Moyenne' : 'Total'];
if (fam === 'tableur_formule') {
const rows = m === 'freq' ? [head, [c.l, ...vals, tot], ['Fréquence', ...cats.map((_, i) => i === j ? '?' : ''), '']] : [head, [c.l, ...vals, '?']];
const cell = m === 'freq' ? `${cj}3` : `${T}2`;
const what = m === 'somme' ? 'le total' : m === 'moyenne' ? 'la moyenne de ces valeurs' : `la fréquence de « ${cats[j]} »`;
const sansPar = '=' + Array.from({ length: n }, (_, i) => `${col(i)}2`).join('+') + `/${n}`, alt = m === 'moyenne' ? R(0, 1) : 0;
const good = m === 'somme' ? `=SOMME(${r2})` : m === 'moyenne' ? (alt ? `=SOMME(${r2})/${n}` : `=MOYENNE(${r2})`) : `=${cj}2/${T}2`;
const bad = m === 'somme' ? [`=${col(0)}2+${col(n - 1)}2`, `=MOYENNE(${r2})`, `=SOMME(${col(0)}1:${col(n - 1)}1)`]
: m === 'moyenne' ? [`=SOMME(${r2})`, sansPar, `=SOMME(${r2})*${n}`]
: [`=${T}2/${cj}2`, `=${cj}2*${T}2`, `=${cj}2+${T}2`];
const H1 = { somme: "Le total s'obtient en additionnant **toutes** les cellules de la ligne des données.", moyenne: 'La moyenne est la somme des valeurs divisée par leur nombre : la division doit porter sur toute la somme.', freq: "La fréquence est l'effectif divisé par l'effectif total : repère les cellules qui contiennent ces deux nombres." };
const H2 = { somme: "**Tableur** : une plage de cellules s'écrit « première cellule : dernière cellule », et la fonction SOMME additionne son contenu.", moyenne: "**Tableur** : SOMME additionne les cellules d'une plage et MOYENNE en calcule la moyenne. Dans un calcul, la division passe avant l'addition, comme sur papier.", freq: `**Tableur** : dans une formule, le signe / désigne la division. Attention au sens : ${cj}2 contient l'effectif de « ${cats[j]} » et ${T}2 l'effectif total.` };
const expl = { somme: `La fonction SOMME additionne toutes les cellules de la plage ${r2} (les données sont en ligne 2).`, moyenne: alt ? `La somme des $${n}$ valeurs est donnée par SOMME(${r2}), puis on la divise par $${n}$.` : `La fonction MOYENNE calcule directement la moyenne des cellules de la plage ${r2}.`, freq: `Fréquence $=$ effectif $\\div$ effectif total : on divise ${cj}2 par ${T}2.` };
return this._h5_mcq({
title: 'Tableur : choisir la bonne formule',
statement: `Une feuille de tableur contient ${c.t}. La cellule ${cell} doit afficher ${what}.\n\n${sheet(rows)}\n\n**Quelle formule faut-il saisir en ${cell} ?**`,
hint1: H1[m],
hint2: H2[m],
solution: `${expl[m]}\n**Conclusion** : on saisit \`${good}\`.`,
_v: { k: '5D1.tf', m, alt, n, j }
}, good, bad);
}
const f = m === 'somme' ? `=SOMME(${r2})` : m === 'moyenne' ? `=MOYENNE(${r2})` : `=${cj}2/${T}2`;
const cell = m === 'freq' ? `${cj}3` : `${T}2`;
const rows = m === 'freq' ? [head, [c.l, ...vals, tot], ['Fréquence', ...cats.map((_, i) => i === j ? '?' : ''), '']] : [head, [c.l, ...vals, '?']];
const res = m === 'somme' ? tot : m === 'moyenne' ? tot / n : vals[j] / tot;
const H1 = { somme: 'La fonction SOMME additionne le contenu de toutes les cellules de la plage indiquée.', moyenne: 'La fonction MOYENNE additionne le contenu des cellules de la plage, puis divise par le nombre de cellules.', freq: 'Le signe / indique une division : remplace le nom de chaque cellule par son contenu.' };
const H2 = { somme: `La plage contient les $${n}$ cellules de ${col(0)}2 à ${col(n - 1)}2.`, moyenne: `La plage contient $${n}$ cellules : leur somme sera divisée par $${n}$.`, freq: `${cj}2 contient l'effectif de « ${cats[j]} », et ${T}2 l'effectif total.` };
const sol = m === 'somme' ? `La formule additionne les cellules de la plage ${r2} : $${vals.join(' + ')} = ${tot}$.`
: m === 'moyenne' ? `La formule calcule la moyenne des cellules de la plage ${r2}.\n**Étape 1** : somme : $${vals.join(' + ')} = ${tot}$.\n**Étape 2** : $${tot} \\div ${n} = ${N(res)}$.`
: `La formule divise le contenu de ${cj}2 par celui de ${T}2 : $${vals[j]} \\div ${tot} = ${N(res)}$.`;
return this._h5_q({
title: "Tableur : prévoir le résultat d'une formule",
statement: `Une feuille de tableur contient ${c.t}.\n\n${sheet(rows)}\n\nOn saisit en ${cell} la formule \`${f}\`.\n**Quel nombre s'affiche alors dans la cellule ${cell} ?**`,
answer: this._h5_a(res),
hint1: H1[m],
hint2: H2[m],
solution: `${sol}\n**Conclusion** : la cellule ${cell} affiche $${N(res)}$.`,
_v: { k: '5D1.tv', m, L: vals, j }
});
}
if (fam === 'moyenne_decalage') {
const c = this.randChoice([
{ d: (n, m) => `Un professeur a corrigé $${n}$ copies : la moyenne des notes est de $${m}$ sur $20$.`, a: (s, d) => s > 0 ? `Il ajoute $${d}$ point${d > 1 ? 's' : ''} à chaque copie, et aucune note ne dépasse alors $20$.` : `À cause d'une erreur de barème, il retire $${d}$ point${d > 1 ? 's' : ''} à chaque copie.`, w: 'la nouvelle moyenne des notes', u: '' },
{ d: (n, m) => `Sur $${n}$ jours, la température moyenne relevée par une station est de $${m}$ °C.`, a: (s, d) => s > 0 ? `On découvre que le thermomètre affichait $${d}$ °C de moins que la température réelle.` : `On découvre que le thermomètre affichait $${d}$ °C de plus que la température réelle.`, w: 'la température moyenne réelle', u: ' °C' },
{ d: (n, m) => `Lors d'une course, $${n}$ coureurs ont réalisé un temps moyen de $${m}$ minutes.`, a: (s, d) => s > 0 ? `Une erreur de chronomètre oblige à ajouter $${d}$ minute${d > 1 ? 's' : ''} à chaque temps.` : `Une erreur de chronomètre oblige à retirer $${d}$ minute${d > 1 ? 's' : ''} à chaque temps.`, w: 'le nouveau temps moyen', u: ' minutes' }
]);
const n = R(20, 30), m = R(20, 30) / 2, d = R(1, 3), s = this.randChoice([1, -1]), nv = m + s * d;
return this._h5_q({
title: 'Défi : effet d\'un décalage sur la moyenne',
statement: `${c.d(n, N(m))} ${c.a(s, d)}\n**${c.w.startsWith('le ') ? 'Quel' : 'Quelle'} est ${c.w} ?**`,
answer: this._h5_a(nv),
hint1: 'Imagine que la même quantité soit ajoutée (ou retirée) à chaque valeur : de combien la somme change-t-elle ?',
hint2: `Si chacune des $${n}$ valeurs change de la même quantité, la somme change de $${n}$ fois cette quantité.`,
solution: `**Étape 1** : somme des valeurs avant la correction : $${N(m)} \\times ${n} = ${N(m * n)}$.\n**Étape 2** : la somme change de $${n} \\times ${d} = ${n * d}$ : elle devient $${N(m * n)} ${s > 0 ? '+' : '-'} ${n * d} = ${N(m * n + s * n * d)}$.\n**Étape 3** : $${N(m * n + s * n * d)} \\div ${n} = ${N(nv)}$.\n**Conclusion** : la moyenne ${s > 0 ? 'augmente' : 'diminue'} de la même quantité que chaque valeur, elle vaut $${N(nv)}$${c.u}.`,
_v: { k: '5D1.dec', m, s, d }
});
}
if (fam === 'trompeur') {
if (Math.random() < 0.7) {
const c = this.randChoice([
{ a: 'Marque A', b: 'Marque B', v: 'vend', dp: "d'articles", u: 'articles', yl: 'Articles vendus' },
{ a: 'Ville A', b: 'Ville B', v: 'compte', dp: "d'habitants", u: 'habitants', yl: 'Habitants' },
{ a: 'Club A', b: 'Club B', v: 'compte', dp: "d'adhérents", u: 'adhérents', yl: 'Adhérents' },
{ a: 'Site A', b: 'Site B', v: 'reçoit', dp: 'de visites', u: 'visites', yl: 'Visites' },
{ a: 'Magasin A', b: 'Magasin B', v: 'accueille', dp: 'de clients', u: 'clients', yl: 'Clients' }
]);
const g = this.randChoice([5, 10, 20, 50]), a = R(1, 2), k = R(2, 4), y0 = g * R(10, 40), A = y0 + g * a, B = y0 + g * a * k, d = B - A;
const fig = this._h5_bars([c.a, c.b], [A, B], g, c.yl, y0);
return this._h5_mcq({
title: 'Lecture critique : un diagramme trompeur',
statement: `Une affiche présente ce diagramme et affirme : « ${c.b} ${c.v} ${k} fois plus ${c.dp} que ${c.a} ! »\n**En lisant attentivement le diagramme, que peut-on répondre ?**\n${fig}`,
hint1: "Regarde où commence la graduation de l'axe vertical : les hauteurs des barres sont-elles proportionnelles aux valeurs ?",
hint2: "Lis les deux valeurs sur l'axe vertical et compare-les par le calcul, plutôt que de comparer les hauteurs des barres.",
solution: `L'axe vertical commence à $${N(y0)}$ et non à $0$ : les hauteurs des barres ne sont donc pas proportionnelles aux valeurs.\nValeurs lues : ${c.a} : $${N(A)}$ ; ${c.b} : $${N(B)}$. Écart : $${N(B)} - ${N(A)} = ${N(d)}$.\nOr $${k} \\times ${N(A)} = ${N(k * A)}$ : pour avoir ${k} fois plus ${c.dp}, ${c.b} devrait atteindre $${N(k * A)}$, et on lit seulement $${N(B)}$.\n**Conclusion** : l'affirmation est fausse, ${c.b} n'a que $${N(d)}$ ${c.u} de plus que ${c.a}.`,
_v: { k: '5D1.tr', a: c.a, b: c.b, u: c.u, y0, g, h: a, r: k }
}, `C'est faux : ${c.b} n'a que ${d} ${c.u} de plus que ${c.a}, car l'axe vertical ne part pas de 0.`, [
`C'est vrai : la barre de ${c.b} est ${k} fois plus haute que celle de ${c.a}.`,
`C'est vrai : ${c.b} a ${d} ${c.u} de plus que ${c.a}, donc ${k} fois plus.`,
`C'est faux : ${c.a} a plus ${c.dp} que ${c.b}.`
]);
}
const c = this.randChoice([
{ t: 'le sport préféré des élèves', cats: ['Football', 'Natation', 'Danse'] },
{ t: 'le moyen de transport des élèves', cats: ['Bus', 'Vélo', 'Marche'] },
{ t: 'les dépenses d\'un club', cats: ['Matériel', 'Transport', 'Repas'] },
{ t: 'le genre de film préféré', cats: ['Comédie', 'Action', 'Animation'] }
]);
const p1 = 5 * R(3, 8), p2 = 5 * R(3, 8), rest = 100 - p1 - p2, juste = Math.random() < 0.35, p3 = juste ? rest : rest + 5 * R(2, 4), S = p1 + p2 + p3;
const good = juste ? 'Aucune erreur : la somme des pourcentages vaut bien 100 %.' : `Il y a une erreur : la somme des pourcentages vaut ${S} %, pas 100 %.`;
const bad = juste ? ['Il y a une erreur : la somme des pourcentages dépasse 100 %.', 'Il y a une erreur : les trois pourcentages devraient être égaux.', 'Il y a une erreur : un diagramme circulaire ne peut pas afficher de pourcentages.']
: ['Aucune erreur : chaque pourcentage est inférieur à 100 %.', 'Aucune erreur : la somme des pourcentages vaut bien 100 %.', 'Il y a une erreur : un diagramme circulaire ne peut pas afficher de pourcentages.'];
return this._h5_mcq({
title: 'Lecture critique : un diagramme circulaire',
statement: `La légende d'un diagramme circulaire sur ${c.t} indique : ${c.cats[0]} $${p1}$ %, ${c.cats[1]} $${p2}$ %, ${c.cats[2]} $${p3}$ %.\n**Que peut-on dire de ce diagramme ?**`,
hint1: 'Que vaut toujours la somme des pourcentages qui représentent les parts d\'un tout ?',
hint2: 'Additionne les pourcentages de la légende, puis compare le résultat au total attendu pour le disque entier.',
solution: `Somme des pourcentages : $${p1} + ${p2} + ${p3} = ${S}$ %.\nUn disque entier représente $100$ % de l'effectif : ${juste ? "c'est bien le cas ici, le diagramme est cohérent" : 'ce diagramme contient donc une erreur'}.\n**Conclusion** : ${juste ? 'aucune erreur sur les pourcentages' : "il y a une erreur, la somme n'est pas égale à $100$ %"}.`,
_v: { k: '5D1.tp', p: [p1, p2, p3] }
}, good, bad);
}
if (fam === 'moyenne_ponderee' && Math.random() < 0.5) {
const vals = this.shuffle([8, 10, 12, 14, 15, 16, 18]).slice(0, 4).sort((a, b) => a - b), eff = vals.map(() => R(1, 9));
const n = eff.reduce((a, b) => a + b, 0), s = vals.reduce((a, v, i) => a + v * eff[i], 0), m = s / n, ok = Math.abs(m * 10 - Math.round(m * 10)) < 1e-9;
const tab = `| Note | ${vals.map(v => `$${v}$`).join(' | ')} |\n|:-:|${vals.map(() => ':-:').join('|')}|\n| Effectif | ${eff.map(v => `$${v}$`).join(' | ')} |`;
return this._h5_q({
title: 'Pour aller plus loin : moyenne avec des effectifs',
statement: `**Pour aller plus loin** (moyenne pondérée, étudiée en 4e). Voici les notes (sur 20) obtenues par un groupe d'élèves :\n\n${tab}\n\n**Quelle est la moyenne du groupe${ok ? '' : ' (arrondie au dixième)'} ?**`,
answer: this._h5_a(Math.round(m * 10) / 10),
hint1: 'Multiplie chaque note par son effectif, additionne ces produits, puis divise par l\'effectif total (et non par le nombre de colonnes).',
hint2: MOYP,
solution: `**Étape 1** : somme des produits : $${vals.map((v, i) => `${v} \\times ${eff[i]}`).join(' + ')} = ${s}$.\n**Étape 2** : effectif total : $${eff.join(' + ')} = ${n}$.\n**Étape 3** : $${s} \\div ${n} ${ok ? '=' : '\\approx'} ${N(Math.round(m * 10) / 10)}$.\n**Conclusion** : la moyenne est ${ok ? '' : 'environ '}$${N(Math.round(m * 10) / 10)}$.`,
_v: { k: '5D1.moyE', vals, eff }
});
}
if (fam === 'freq_manquante') {
const p = [R(1, 6) * 5, R(1, 6) * 5, R(1, 5) * 5]; const rest = 100 - p.reduce((a, b) => a + b, 0);
const n = this.randChoice([20, 40, 60, 80, 200]);
return this._h5_q({
title: 'Fréquence manquante puis effectif',
statement: `Dans une enquête auprès de $${n}$ élèves sur leur activité du mercredi, les fréquences sont : sport $${p[0]}$ %, musique $${p[1]}$ %, lecture $${p[2]}$ %, et le reste a choisi « jeux vidéo ».\n**Combien d'élèves ont choisi « jeux vidéo » ?**`,
answer: this._h5_a(n * rest / 100),
hint1: 'Trouve d\'abord la fréquence (en %) de la catégorie manquante, puis applique-la à l\'effectif total.',
hint2: "La somme des fréquences vaut $100$ %. **Effectif** $=$ fréquence $\\times$ effectif total.",
solution: `**Étape 1** : fréquence « jeux vidéo » : $100 - ${p[0]} - ${p[1]} - ${p[2]} = ${rest}$ %.\n**Étape 2** : $${n} \\times \\dfrac{${rest}}{100} = ${N(n * rest / 100)}$.\n**Conclusion** : $${N(n * rest / 100)}$ élèves.`,
_v: { k: '5D1.fm', p, n }
});
}
if (fam === 'note_manquante') {
const n = R(3, 5); let L, x, m;
do { L = Array.from({ length: n }, () => R(6, 18)); m = R(10, 15); x = m * (n + 1) - L.reduce((a, b) => a + b, 0); } while (x < 0 || x > 20);
return this._h5_q({
title: 'Défi : quelle note pour atteindre une moyenne ?',
statement: `Hugo a obtenu les notes (sur 20) : $${L.join(' \\; ; \\; ')}$. Il lui reste un contrôle.\n**Quelle note doit-il obtenir pour avoir exactement $${m}$ de moyenne sur l'ensemble de ses ${n + 1} notes ?**`,
answer: String(x),
hint1: 'Quelle doit être la somme de toutes les notes pour que la moyenne soit celle demandée ? Compare avec la somme des notes déjà obtenues.',
hint2: MOY + " Donc somme des valeurs $=$ moyenne $\\times$ nombre de valeurs.",
solution: `**Étape 1** : somme nécessaire : $${m} \\times ${n + 1} = ${m * (n + 1)}$.\n**Étape 2** : somme actuelle : $${L.join(' + ')} = ${L.reduce((a, b) => a + b, 0)}$.\n**Étape 3** : note manquante : $${m * (n + 1)} - ${L.reduce((a, b) => a + b, 0)} = ${x}$.\n**Conclusion** : il doit obtenir $${x}$.`,
_v: { k: '5D1.nm', L, m }
});
}
let n1, n2, m1, m2;
do { n1 = R(10, 16); n2 = R(10, 16); m1 = R(18, 30) / 2; m2 = R(18, 30) / 2; } while (n1 === n2 || m1 === m2);
const M = (n1 * m1 + n2 * m2) / (n1 + n2);
return this._h5_q({
title: 'Pour aller plus loin : moyenne de deux groupes',
statement: `**Pour aller plus loin** (moyenne pondérée, étudiée en 4e). Dans un contrôle, les $${n1}$ filles d'une classe ont obtenu $${N(m1)}$ de moyenne et les $${n2}$ garçons $${N(m2)}$ de moyenne.\n**Quelle est la moyenne de la classe entière, arrondie au dixième ?**`,
answer: this._h5_a(Math.round(M * 10) / 10),
hint1: 'Attention : la moyenne de la classe n\'est pas forcément la moyenne des deux moyennes. Retrouve d\'abord la somme des notes de chaque groupe.',
hint2: MOYP + " Somme des notes d'un groupe $=$ moyenne $\\times$ effectif.",
solution: `**Étape 1** : somme des notes des filles : $${n1} \\times ${N(m1)} = ${N(n1 * m1)}$ ; des garçons : $${n2} \\times ${N(m2)} = ${N(n2 * m2)}$.\n**Étape 2** : somme totale : $${N(n1 * m1 + n2 * m2)}$ pour $${n1 + n2}$ élèves.\n**Étape 3** : $${N(n1 * m1 + n2 * m2)} \\div ${n1 + n2} ${Math.abs(M * 10 - Math.round(M * 10)) < 1e-9 ? '=' : '\\approx'} ${N(Math.round(M * 10) / 10)}$.\n**Conclusion** : la moyenne de la classe est ${Math.abs(M * 10 - Math.round(M * 10)) < 1e-9 ? '' : 'environ '}$${N(Math.round(M * 10) / 10)}$.`,
_v: { k: '5D1.mg', n1, n2, m1, m2 }
});
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_5D1() {
const fausse = rnd(1, 3);
let M, S, a, b, c;
do { M = fausse === 2 ? 3 * rnd(2, 4) : rnd(5, 14); S = 4 * M; a = rnd(4, 19); b = rnd(4, 19); c = S - a - b; } while (c > 20 || c < 1 || (fausse === 1 && Math.floor(((a % 10) + (b % 10) + (c % 10)) / 10) !== 1));
const F = fausse === 3 ? M + pick([-1, 1]) * rnd(1, 2) : M, s = fausse === 1 ? S - 10 : S;
return {
type: 'relations', sujet: 'moyenne avec un zéro', intro: `Quatre notes sur $20$ : $${a}$ ; $0$ ; $${b}$ et $${c}$. ${nom()} calcule leur moyenne.`, fausse,
lignes: [`$${a} + 0 + ${b} + ${c} = ${s}$`,
fausse === 2 ? { t: 'Zéro ne change pas la somme, donc on divise par $3$.', c: '3 = 4' } : { t: 'Il y a quatre notes, donc on divise par $4$.', c: '4 = 4' },
fausse === 2 ? { t: `La moyenne est $${S} \\div 3 = ${S / 3}$.`, c: `${S / 3} = ${M}` } : { t: `La moyenne est $${s} \\div 4 = ${dec(fausse === 3 ? F : s / 4)}$.`, c: `${fausse === 3 ? F : s / 4} = ${M}` }],
pourquoi: [`L'addition est fausse : $${a} + ${b} + ${c} = ${S}$. Une retenue a été oubliée.`, 'Le zéro ne change pas la somme, mais c\'est une note : il compte dans l\'**effectif**, qui est $4$.', `La division est fausse : $4 \\times ${F} = ${4 * F}$, et non $${S}$.`][fausse - 1],
correction: `${fausse === 1 ? `$${a} + 0 + ${b} + ${c} = ${S}$. ` : ''}La moyenne est $${S} \\div 4 = ${M}$.`,
demande: 'Quelle est la moyenne ?', reponse: M, cible: `${S}/4`,
indice: 'Refais chaque calcul, et compte les notes.', indice2: 'La moyenne est la note qu\'on aurait si toutes étaient égales, avec le même total et le même nombre de notes.'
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
const tire = G.atelier.tire;
const cherche = G.atelier.cherche;
const prenom = G.atelier.prenom;
const nb = G.atelier.nb;
const txt = G.atelier.txt;
const frac = G.atelier.frac;
const liste = G.atelier.liste;
const pl = G.atelier.pl;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const tableau = G.atelier.tableau;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const barres = G.atelierFigures.barres;
const rect = G.atelierFigures.rect;
const polygone = G.atelierFigures.polygone;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const som = (l) => l.reduce((s, x) => s + x, 0), moy = (l) => som(l) / l.length;
const parts = (n, r) => { const c = [0, ...tire(Array.from({ length: n - 1 }, (_, i) => i + 1), r - 1).sort((a, b) => a - b), n]; return c.slice(1).map((x, i) => x - c[i]); };
const COUL = [C.bleu, C.orange, C.vert, C.violet, C.rouge];
const pt = (deg, R) => [R * Math.sin(deg * Math.PI / 180), -R * Math.cos(deg * Math.PI / 180)];
const disque = (P, o) => {
let a = 0, s = ''; const noms = [];
P.forEach(([n, d], i) => {
const N = Math.max(3, Math.ceil(d / 5));
s += polygone([[0, 0], ...Array.from({ length: N + 1 }, (_, k) => pt(a + d * k / N, 78))], { fond: COUL[i], f: 0.3, c: COUL[i], w: 1.8 });
const m = a + d / 2, [x, y] = pt(m, 90), cote = Math.abs(x) < 16 ? 'middle' : x > 0 ? 'start' : 'end';
noms.push(T(x, y + (cote === 'middle' ? (y > 0 ? 12 : -2) : 5), n, { t: 14, a: cote, g: 700 }));
if (o.angles) { const [u, v] = pt(m, 52); noms.push(T(u, v + 5, `${d}°`, { t: 13 })); }
a += d;
});
if (o.parts) for (let k = 0; k < o.parts; k++) { const [x, y] = pt(360 * k / o.parts, 78); s += L(0, 0, x, y, { c: C.encre, w: 1 }); }
return fig(o.dit, s + noms.join(''));
};
const tours = (noms, v) => fig(`Tours de cubes. ${noms.map((n, i) => `${n} : ${v[i]} ${pl(v[i], 'cube')}`).join(' ; ')}.`,
v.map((h, i) => Array.from({ length: h }, (_, k) => rect(12 + 60 * i, -20 * (k + 1), 36, 20, { fond: C.bleu, f: 0.35, w: 1.2 })).join('') + T(30 + 60 * i, 18, noms[i], { t: 13 })).join('') + L(0, 0, 60 * v.length, 0, { w: 2 }));
const sansFig = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ');
const att = (t, k) => (t.match(new RegExp(` ${k}="([^"]*)"`)) || ['', ''])[1];
const lire = (q) => {
const textes = [...q.statement.matchAll(/<text([^>]*)>([^<]*)<\/text>/g)].map((m) => [att(m[1], 'text-anchor'), +att(m[1], 'y'), m[2]]);
const g = textes.filter((t) => t[0] === 'end' && /^\d+$/.test(t[2])), [a, b] = [g[0], g[1]];
if (!a || !b) return { v: [], noms: [], pas: 1 };
const val = (y) => Math.round((+a[2] + (y + 4 - a[1]) * (b[2] - a[2]) / (b[1] - a[1])) * 2 / (b[2] - a[2])) * (b[2] - a[2]) / 2;
const rects = [...q.statement.matchAll(/<rect([^>]*)\/>/g)].map((m) => val(+att(m[1], 'y'))), pts = [...q.statement.matchAll(/<circle([^>]*)\/>/g)].map((m) => val(+att(m[1], 'cy')));
const bas = textes.filter((t) => t[0] === 'middle');
return { v: rects.length ? rects : pts, noms: bas.map((t) => t[2]), pas: b[2] - a[2] };
};
const RELEVES = [['8 h', '10 h', '12 h', '14 h', '16 h', '18 h'], [1, 2, 3, 4, 5, 6].map((k) => `semaine ${k}`), ['janvier', 'février', 'mars', 'avril', 'mai', 'juin'], ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'], ['2015', '2017', '2019', '2021', '2023', '2025']];
const cites = (s) => { const f = (s.match(/\*\*([^*]*)\*\*/) || ['', ''])[1], l = RELEVES.find((r) => r.some((x) => f.includes(x))) || []; return l.map((x, i) => (new RegExp(`(^|[^\\d])${x}([^\\da-zé]|$)`).test(f) ? i : -1)).filter((i) => i >= 0); };
const net = (l, juste) => {
const vu = new Set([String(juste).replace(/\s/g, '')]);
return l.map((f) => (f.a instanceof RegExp ? f : { a: [].concat(f.a).map(String).filter((x) => /\d/.test(x) && !vu.has(x) && vu.add(x)), m: f.m })).filter((f) => f.a instanceof RegExp || f.a.length);
};
const SOMME = 'C\'est la somme de toutes les valeurs. Pour une moyenne, il reste à la partager en parts égales.';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_5D1(q, o) {
if (q.fautes && q._v && q._v.f) return [];
const s = sansFig(q), N = o.nombres(s), t = q.title, D = (x, k = 2) => o.decimal(x, k), juste = Number(String(q.answer || '').replace(',', '.'));
const M = (x) => [D(x, 1), D(x, 2), D(x, 3)], PAS = (f) => (f.pas === juste ? '' : ` Sur l'axe vertical, on avance de $${f.pas}$ en $${f.pas}$.`);
const moyenne = (l) => {
const S = som(l), n = l.length, nul = l.filter((x) => x === 0).length, tri = l.slice().sort((a, b) => a - b), mil = (tri[Math.floor((n - 1) / 2)] + tri[Math.floor(n / 2)]) / 2;
return [
{ a: D(S), m: SOMME },
...(nul ? [{ a: M(S / (n - nul)), m: 'Tu n\'as pas compté les valeurs égales à $0$. Elles ne changent pas la somme, mais elles comptent dans le nombre de valeurs.' }] : []),
{ a: [...M(S / (n - 1)), ...M(S / (n + 1))], m: 'As-tu bien compté les valeurs ? La somme se divise par le nombre de valeurs de la liste.' },
{ a: M((tri[0] + tri[n - 1]) / 2), m: 'C\'est le milieu entre la plus petite et la plus grande valeur. La moyenne tient compte de toutes les valeurs.' },
{ a: M(mil), m: 'C\'est ce qu\'on trouve au milieu de la liste rangée. Pour la moyenne, on additionne toutes les valeurs, puis on partage.' }
];
};
const toutes = () => {
switch (t) {
case 'Lire un diagramme en barres': case 'Lire un graphique cartésien': {
const f = lire(q), b = /barres/.test(t);
return [
...f.v.map((v, i) => ({ a: D(v), m: b ? `C'est la hauteur d'une autre barre, « ${f.noms[i]} ». Relis le nom demandé, sous l'axe horizontal.` : `C'est la valeur d'un autre point${String(f.noms[i]).includes(D(juste)) ? '' : `, celui de « ${f.noms[i]} »`}. Pars du bon relevé sur l'axe horizontal.` })),
{ a: D(juste / f.pas), m: `Tu as compté les graduations. Chacune vaut plus que $1$.${PAS(f)}` },
...(b ? [{ a: D(som(f.v)), m: 'C\'est l\'effectif total. On demande l\'effectif d\'une seule catégorie.' }] : [])
];
}
case 'Retrouver un effectif manquant':
return [{ a: D(N[1] + N[2]), m: 'C\'est l\'effectif des deux langues déjà connues. On cherche ceux qui restent.' }, { a: [D(N[0] - N[1]), D(N[0] - N[2])], m: 'Tu n\'as retiré qu\'un seul des deux groupes connus de l\'effectif total.' }, { a: D(som(N.slice(0, 3))), m: 'Tu as tout additionné. L\'effectif total contient déjà les trois groupes.' }];
case 'Calcul de l\'effectif total':
return [{ a: [D(N[0] + N[1]), D(N[1] + N[2]), D(N[0] + N[2])], m: 'Tu as réuni seulement deux des trois groupes. L\'effectif total les compte tous.' }, { a: N.slice(0, 3).map((x) => D(x)), m: 'C\'est l\'effectif d\'un seul groupe. L\'effectif total réunit tous les groupes.' }];
case 'Lecture d\'un effectif maximal':
return [{ a: D(som(N)), m: 'C\'est l\'effectif total. On demande l\'effectif d\'un seul sport, le plus pratiqué.' }, { a: N.map((x) => D(x)), m: 'C\'est l\'effectif d\'un autre sport. Compare-le à tous les autres nombres de la liste.' }];
case 'Repérer un maximum sur un graphique cartésien':
return [{ a: /./, m: 'À ce relevé, le point n\'est pas le plus haut du graphique. Compare la hauteur de tous les points.' }];
case 'Comparer deux valeurs sur un graphique cartésien': {
const f = lire(q), [i, j] = cites(s), x = f.v[i], y = f.v[j];
return x === undefined || y === undefined ? [] : [{ a: [D(x), D(y)], m: 'C\'est l\'une des deux valeurs lues sur le graphique. Un écart se calcule avec les deux.' }, { a: D(x + y), m: 'Tu as additionné les deux valeurs. Un écart est une différence.' }, { a: D(juste / f.pas), m: `Tu as compté les graduations entre les deux points. Chacune vaut plus que $1$.${PAS(f)}` }];
}
case 'Évolution lue sur un graphique cartésien': {
const f = lire(q), d = f.v.slice(1).map((y, i) => y - f.v[i]), hausses = d.filter((x) => x > 0), baisses = d.filter((x) => x < 0).map((x) => -x);
return [
{ a: hausses.map((x) => D(x)), m: 'C\'est bien une hausse entre deux relevés qui se suivent, mais il y en a une plus forte.' },
{ a: baisses.map((x) => D(x)), m: 'C\'est ce qu\'on trouve pour une baisse. On cherche seulement les endroits où la ligne monte.' },
{ a: D(Math.max(...f.v) - Math.min(...f.v)), m: 'C\'est l\'écart entre le point le plus haut et le point le plus bas. On demande deux relevés qui se suivent.' },
{ a: f.v.map((x) => D(x)), m: 'C\'est une valeur lue sur le graphique. Une hausse est une différence entre deux valeurs.' },
{ a: D(juste / f.pas), m: `Tu as compté les graduations. Chacune vaut plus que $1$.${PAS(f)}` }
];
}
case 'Repérer la plus forte hausse sur un graphique cartésien':
return [{ a: /./, m: 'Entre ces deux relevés, la ligne baisse, reste au même niveau, ou monte moins fort qu\'ailleurs. Calcule chaque différence de hauteur.' }];
case 'Moyenne de valeurs lues sur un graphique': return moyenne(lire(q).v);
case 'Calculer une moyenne': case 'Calculer une moyenne en contexte': {
const l = (s.match(/\$([^$]*;[^$]*)\$/) || ['', ''])[1].split('\\;').map((x) => x.replace(/[{}\s]/g, '').replace(',', '.')).filter((x) => /\d/.test(x)).map(Number);
return moyenne(l);
}
case 'Moyenne d\'une liste de valeurs': return moyenne(N);
case 'Trouver l\'erreur : moyenne avec un zéro':
return [{ a: ['1', '2', '3'], m: 'Refais le calcul de cette ligne. Est-elle juste ? Ou l\'erreur vient-elle d\'une ligne placée avant ?' }];
case 'Corriger l\'erreur : moyenne avec un zéro': {
const fin = o.nombres(s.split(/\*\*Ligne \d\*\*/).pop().split('\n')[0]).pop();
return [{ a: D(fin), m: 'C\'est le résultat du travail proposé, et il contient une erreur. Vérifie les lignes l\'une après l\'autre.' }, { a: D(som(N.slice(1, 5))), m: SOMME }];
}
case 'Effectif total à partir d\'un diagramme': {
const f = lire(q), S = som(f.v);
return [{ a: f.v.map((x) => D(S - x)), m: 'As-tu oublié une barre ? L\'effectif total réunit toutes les catégories du diagramme.' }, { a: D(f.v.length), m: 'C\'est le nombre de catégories. Chaque barre représente plusieurs réponses : lis sa hauteur.' }, { a: D(Math.max(...f.v)), m: 'C\'est la hauteur de la plus grande barre. L\'effectif total réunit toutes les barres.' }, { a: D(S / f.pas), m: `Tu as compté les graduations. Chacune vaut plus que $1$.${PAS(f)}` }];
}
case 'Choisir une représentation':
return [{ a: /circulaire/, m: 'Un diagramme circulaire montre les parts d\'un tout. Ici, est-ce la part de chacun dans un total qu\'on veut montrer ?' }, { a: /barres/, m: 'Un diagramme en barres sert à comparer des catégories. Ici, que veut-on faire voir : un classement, des parts, une évolution ?' }, { a: /cartésien/, m: 'Un graphique cartésien montre comment une grandeur change, souvent au fil du temps. Est-ce le cas ici ?' }].filter((x) => !x.a.test((q.options || [])[q.correctIndex]));
case 'Fréquence sous forme de fraction': case 'Fréquence sous forme d\'écriture décimale': {
const [T0, e] = N, x = (a, b) => (/fraction/.test(t) ? o.fraction(a, b) : D(a / b, 3));
return [{ a: x(T0, e), m: 'Tu as divisé l\'effectif total par l\'effectif du groupe. Une fréquence ne dépasse jamais $1$ : c\'est la division dans l\'autre sens.' },
{ a: x(e, T0 - e), m: 'Tu as comparé ce groupe au reste. Une fréquence compare le groupe à l\'effectif **total**.' },
{ a: x(T0 - e, T0), m: 'C\'est la fréquence de ceux qui ne sont pas dans ce groupe. Relis la question.' },
{ a: D(100 * e / T0), m: 'As-tu donné un pourcentage ? On demande une autre écriture de la fréquence, comprise entre $0$ et $1$.' }, { a: D(e), m: 'C\'est l\'effectif du groupe. Une fréquence compare cet effectif à l\'effectif total.' }];
}
case 'Retrouver un effectif à partir d\'une fréquence':
return [{ a: D(N[0] - juste), m: 'C\'est le nombre d\'élèves qui ne sont pas demi-pensionnaires. Relis la question.' }, { a: D(N[0] / N[1], 1), m: 'Tu as divisé par la fréquence, et le résultat dépasse l\'effectif de la classe. Prendre une part d\'un nombre, c\'est multiplier.' }, { a: D(100 * N[1]), m: 'C\'est la fréquence en pourcentage. On demande un nombre d\'élèves.' }];
case 'Fréquence exprimée en pourcentage': case 'Fréquence en pourcentage':
return [{ a: D(N[1] / N[0], 3), m: 'C\'est la fréquence sous forme décimale. On la demande en pourcentage : combien pour $100$ ?' }, { a: D(100 - juste), m: 'C\'est le pourcentage de ceux qui ne portent pas de lunettes. Relis la question.' }, { a: D(N[1]), m: 'C\'est l\'effectif. Le pourcentage dit combien ils seraient si la classe avait $100$ élèves.' }, { a: D(100 * N[1] / (N[0] - N[1]), 0), m: 'Tu as comparé ce groupe au reste de la classe. On le compare à la classe entière.' }, { a: D(N[0] / N[1]), m: 'Tu as divisé dans l\'autre sens. On divise l\'effectif du groupe par l\'effectif total.' }];
case 'Lecture critique : un diagramme trompeur':
return [{ a: /^(C'est vrai : la barre|Oui, car la barre)/, m: 'Regarde où commence l\'axe vertical. S\'il ne part pas de $0$, les hauteurs des barres ne sont pas proportionnelles aux valeurs.' }, { a: /^(C'est vrai|Oui)/, m: 'Avoir plus ne veut pas dire avoir plusieurs fois plus. Multiplie la plus petite valeur et compare le résultat à l\'autre valeur.' }, { a: /^(C'est faux|Non)/, m: 'Relis les deux valeurs : laquelle est la plus grande ?' }];
case 'Lecture critique : un diagramme circulaire':
return [{ a: /égaux/, m: 'Dans un diagramme circulaire, les secteurs peuvent avoir des tailles différentes. C\'est leur total qui est fixé.' }, { a: /ne peut pas/, m: 'Un diagramme circulaire peut très bien afficher des pourcentages : ce sont les parts du disque.' }, { a: /dépasse/, m: 'Additionne les trois pourcentages de la légende : dépasses-tu vraiment $100\\,\\%$ ?' }, { a: /^Aucune erreur : la somme/, m: 'As-tu fait l\'addition des trois pourcentages ? Compare le résultat au disque entier.' }, { a: /inférieur/, m: 'Chaque part est bien plus petite que le disque entier, mais il faut aussi regarder toutes les parts réunies.' }];
case 'Fréquence manquante puis effectif': {
const [n, a, b, c] = N, reste = 100 - a - b - c;
return [{ a: D(reste), m: 'C\'est la fréquence, en pourcentage. On demande un nombre d\'élèves.' }, { a: D(n * (a + b + c) / 100), m: 'C\'est l\'effectif des trois autres activités réunies. Relis la question.' }, { a: D(n - a - b - c), m: 'Tu as retiré des pourcentages à un nombre d\'élèves. Cherche d\'abord le pourcentage qui manque pour faire $100\\,\\%$.' }, { a: [a, b, c].map((x) => D(n * x / 100)), m: 'C\'est l\'effectif d\'une autre activité. Relis la question.' }];
}
case 'Tableur : choisir la bonne formule': case 'Tableur : calculer une moyenne': {
const m = /fréquence de/.test(s) ? 'f' : /le total/.test(s) ? 's' : 'm';
return m === 's' ? [{ a: /MOYENNE/, m: 'Cette formule calcule la moyenne des valeurs. On veut leur total.' }, { a: /SOMME\(B1/, m: 'Cette plage est sur la ligne $1$, celle des titres. Repère la ligne des nombres.' }, { a: /\+/, m: 'Cette formule n\'additionne que deux cellules. Le total réunit toutes les valeurs.' }]
: m === 'm' ? [{ a: /\*/, m: 'Le signe * est une multiplication. Une moyenne est un partage : avec quelle opération partage-t-on ?' }, { a: /^=B2\+/, m: 'Dans un calcul, la division passe avant l\'addition : ici, seule la dernière cellule est divisée.' }, { a: /^=SOMME\([^)]*\)$/, m: 'Cette formule donne seulement la somme. Pour une moyenne, il reste un partage à faire.' }]
: [{ a: /\*/, m: 'Le signe * est une multiplication. Une fréquence est un quotient.' }, { a: /\+/, m: 'Une fréquence n\'est pas une somme : elle compare un effectif à l\'effectif total.' }, { a: /\//, m: 'Cette formule divise l\'effectif total par l\'effectif : le résultat dépasserait $1$.' }];
}
case 'Tableur : prévoir le résultat d\'une formule': {
const l = o.nombres(s.split('\n').find((x) => /^\| 2 \|/.test(x)) || '').slice(1), f = (s.match(/`=([^`]*)`/) || ['', ''])[1];
if (/^MOYENNE/.test(f)) return moyenne(l);
if (/^SOMME/.test(f)) return [{ a: D(moy(l)), m: 'C\'est la moyenne des cellules. La fonction SOMME les additionne, sans partager.' }, { a: l.map((x) => D(som(l) - x)), m: 'As-tu oublié une cellule ? La plage contient toutes les cellules, de la première à la dernière.' }];
const T0 = l[l.length - 1], e = l[f.charCodeAt(0) - 66];
return [{ a: D(100 * e / T0), m: 'C\'est la fréquence en pourcentage. La formule fait seulement une division : elle affiche un nombre décimal.' }, { a: D(T0 / e, 3), m: 'Tu as divisé dans l\'autre sens. La formule divise la première cellule écrite par la deuxième.' }, { a: D(e), m: 'C\'est le contenu d\'une seule cellule. La formule en utilise deux.' }];
}
case 'Fréquence lue sur un diagramme': {
const f = lire(q), k = f.noms.indexOf((s.match(/catégorie « ([^»]*) »/) || ['', ''])[1]), S = som(f.v), e = f.v[k];
return e === undefined ? [] : [{ a: D(e), m: 'C\'est l\'effectif lu sur le diagramme. Il reste à le comparer à l\'effectif total.' }, { a: [D(e / S, 2), D(e / S, 3)], m: 'C\'est la fréquence sous forme décimale. On la demande en pourcentage.' }, { a: D(100 * e / (S - e), 0), m: 'Tu as comparé cette barre aux autres réunies. L\'effectif total compte aussi cette barre.' }, { a: D(100 * (S - e) / S, 0), m: 'C\'est la fréquence de toutes les autres catégories réunies.' }, { a: D(100 * e / Math.max(...f.v), 0), m: 'Tu as comparé cette barre à la plus haute. On la compare à l\'effectif total.' }, { a: D(S), m: 'C\'est l\'effectif total. Il reste à calculer la part de la catégorie demandée.' }];
}
case 'Pourcentage complémentaire d\'une série':
return [{ a: D(N[0] + N[1]), m: 'C\'est la part des options A et B réunies. On cherche ce qui reste pour faire $100\\,\\%$.' }, { a: [D(100 - N[0]), D(100 - N[1])], m: 'Tu n\'as retiré qu\'une seule des deux options connues.' }];
case 'Défi : Effectif à partir d\'un angle de diagramme circulaire': {
const [n, d] = N;
return [{ a: D(n - juste), m: 'C\'est l\'effectif de tous les autres. Relis la question.' }, { a: D(d), m: 'C\'est l\'angle du secteur, en degrés. On demande un effectif.' }, { a: D(360 / n), m: 'C\'est l\'angle qui correspond à une seule personne. Combien de fois tient-il dans le secteur ?' }, { a: D(n * d / 100), m: 'Le disque entier mesure $360$ degrés, et non $100$. Compare l\'angle à $360$.' }, { a: D(360 / d), m: 'Tu as cherché combien de fois ce secteur tient dans le disque. Il reste à partager l\'effectif total par ce nombre.' }, { a: D(100 * d / 360), m: 'C\'est la fréquence en pourcentage. On demande un effectif.' }];
}
case 'Défi : Angle dans un diagramme circulaire': case 'Défi : Angle dans un diagramme circulaire (Proportionnalité à 360°)': {
const [n, e] = N;
return [{ a: D(360 - juste), m: 'C\'est l\'angle de tout le reste du disque. On demande le secteur de ce groupe.' }, { a: D(100 * e / n), m: 'C\'est la fréquence en pourcentage. Le disque entier mesure $360$ degrés.' }, { a: D(360 / n), m: 'C\'est l\'angle pour une seule personne. Le groupe en compte davantage.' }, { a: D(360 / e), m: 'Tu as partagé le disque entre les seules personnes de ce groupe. Le disque représente toutes les personnes.' }, { a: D(180 * e / n), m: 'Tu as pris un demi-disque. Toutes les personnes réunies occupent le disque entier, soit $360$ degrés.' }];
}
case 'Défi : effet d\'un décalage sur la moyenne': {
const [n, m] = N, d = Math.abs(juste - m);
return [{ a: D(2 * m - juste), m: 'Le décalage est le bon, mais dans l\'autre sens. Les vraies valeurs sont-elles plus grandes ou plus petites ?' }, { a: D(m), m: 'C\'est l\'ancienne moyenne. Toutes les valeurs changent, donc la somme aussi.' }, { a: [D(m + d / n), D(m - d / n)], m: 'Le changement touche chaque valeur, pas une seule. La somme change donc autant de fois qu\'il y a de valeurs.' }];
}
case 'Défi : quelle note pour atteindre une moyenne ?': {
const l = (s.match(/: \$([^$]*)\$/) || ['', ''])[1].split('\\;').filter((x) => /\d/.test(x)).map(Number), S = som(l), m = (juste + S) / (l.length + 1);
return [{ a: D(m), m: 'C\'est la moyenne voulue. La note cherchée dépend aussi des notes déjà obtenues.' }, { a: M(2 * m - S / l.length), m: 'Tu as fait comme s\'il n\'y avait que deux notes : la moyenne actuelle et la nouvelle. Reviens à la somme de toutes les notes.' }, { a: M(S / l.length), m: 'C\'est la moyenne actuelle. On cherche la note du dernier contrôle.' }, { a: D(m * (l.length + 1)), m: 'C\'est la somme qu\'il faut atteindre. Une partie des points est déjà obtenue.' }, { a: D(Math.abs(m * l.length - S)), m: 'Compte aussi le dernier contrôle dans le nombre de notes.' }];
}
case 'Pour aller plus loin : moyenne avec des effectifs': {
const [v, e] = s.split('\n').filter((x) => /^\|.*\d/.test(x)).map((x) => o.nombres(x)), S = som(v.map((x, i) => x * e[i]));
return [{ a: M(moy(v)), m: 'Tu as fait la moyenne des quatre notes sans regarder les effectifs. Une note obtenue par plusieurs élèves compte plusieurs fois.' }, { a: M(S / v.length), m: 'Tu as divisé par le nombre de colonnes. On divise par le nombre d\'élèves.' }, { a: D(S), m: 'C\'est la somme de toutes les notes. Il reste à la partager entre tous les élèves.' }, { a: M(moy(e)), m: 'C\'est la moyenne des effectifs. On demande celle des notes.' }];
}
case 'Pour aller plus loin : moyenne de deux groupes': {
const [n1, m1, n2, m2] = N.filter((x) => x !== 4 || !/4e/.test(s)).slice(-4);
return [{ a: M((m1 + m2) / 2), m: 'C\'est la moyenne des deux moyennes. Les deux groupes n\'ont pas le même effectif : le plus nombreux compte davantage.' }, { a: M((n1 * m2 + n2 * m1) / (n1 + n2)), m: 'Tu as échangé les effectifs des deux groupes : chaque moyenne se multiplie par l\'effectif de son groupe.' }, { a: D(n1 * m1 + n2 * m2), m: 'C\'est la somme de toutes les notes. Il reste à la partager entre tous les élèves.' }];
}
default: return [];
}
};
return net(toutes(), q.options ? '' : q.answer);
},
familles_5D1() {
return {
1: [
() => {
const n = rnd(3, 5), v = cherche(() => Array.from({ length: n }, () => rnd(1, 8)), (l) => som(l) % n === 0 && moy(l) !== (Math.max(...l) + Math.min(...l)) / 2 && moy(l) !== n && new Set(l).size > 2), m = moy(v);
const noms = tire(['Inès', 'Tom', 'Lila', 'Marc', 'Zoé', 'Paul', 'Aya', 'Hugo'], n), h = Math.max(...v);
return exo({
title: 'Égaliser des tours de cubes', skill: 'Comprendre la moyenne comme un partage équitable',
statement: `Chaque enfant a construit une tour avec des cubes.${tours(noms, v)}Ils déplacent des cubes pour que toutes les tours aient la même hauteur, sans en ajouter ni en enlever. Combien de cubes y aura-t-il dans chaque tour ?`, answer: String(m),
hint1: 'Imagine que tous les cubes sont réunis, puis partagés en parts égales.', hint2: `Il y a $${som(v)}$ cubes en tout, pour $${n}$ tours.`,
solution: `On réunit tous les cubes : $${v.join(' + ')} = ${som(v)}$.\n\nOn les partage entre les $${n}$ tours : $${som(v)} \\div ${n} = ${m}$.\n\nChaque tour aura $${m}$ cubes. C'est la **moyenne** des hauteurs.`,
fautes: [{ a: String(som(v)), m: 'C\'est le nombre total de cubes. Il reste à les partager entre toutes les tours.' }, { a: rep((h + Math.min(...v)) / 2), m: 'C\'est le milieu entre la plus petite tour et la plus grande. Les autres tours comptent aussi.' }, { a: String(h), m: 'C\'est la hauteur de la plus grande tour. Elle doit donner des cubes aux plus petites.' }, { a: String(Math.min(...v)), m: 'C\'est la hauteur de la plus petite tour. Elle doit recevoir des cubes.' }]
});
},
() => {
const [quoi, mots] = pick([['le temps qu\'il a fait chaque jour', ['soleil', 'nuages', 'pluie', 'brouillard']], ['la couleur des voitures qui passent devant le collège', ['gris', 'noir', 'rouge', 'blanc']], ['le parfum de chaque glace vendue', ['vanille', 'fraise', 'citron', 'menthe']], ['l\'instrument de chaque élève d\'une école de musique', ['piano', 'violon', 'flûte', 'guitare']], ['le genre de chaque livre emprunté', ['roman', 'BD', 'manga', 'conte']]]);
const e = cherche(() => mots.map(() => rnd(1, 7)), (l) => som(l) >= 13 && som(l) <= 18 && Math.max(...l) > 3), k = pick(e.map((x, i) => i).filter((i) => e[i] > 2)), l = melange(mots.flatMap((m, i) => Array(e[i]).fill(m)));
const p = prenom(), autres = e.filter((x) => x !== e[k]);
return exo({
title: 'Compter dans une liste de réponses', skill: 'Organiser des données brutes',
statement: `${p.nom} note ${quoi} :\n\n${l.join(', ')}.\n\nQuel est l'effectif de la valeur « ${mots[k]} » ?`, answer: String(e[k]),
hint1: 'L\'effectif d\'une valeur est le nombre de fois où elle apparaît.', hint2: `Parcours la liste une seule fois, mot par mot, et trace un bâton à chaque « ${mots[k]} ».`,
solution: `On compte chaque valeur.\n\n${tableau([['Valeur', ...mots], ['Effectif', ...e.map(String)]])}\n\nOn contrôle : $${e.join(' + ')} = ${l.length}$, le nombre de réponses de la liste.\n\nL'effectif de « ${mots[k]} » est $${e[k]}$.`,
fautes: [{ a: String(l.length), m: 'C\'est l\'effectif total : toutes les réponses de la liste. On demande une seule valeur.' }, { a: autres.map(String), m: `Dans cette liste, une autre valeur apparaît ce nombre de fois. Recompte seulement les « ${mots[k]} », en cochant chaque mot.` }]
});
},
() => {
const n = pick([10, 10, 10, 5, 20]), [quoi, noms] = pick([['Le sport préféré des élèves d\'un collège', ['Foot', 'Danse', 'Judo', 'Tennis']], ['Les goûters vendus à la fête du collège', ['Crêpe', 'Gaufre', 'Fruit', 'Glace']], ['Les livres d\'une bibliothèque', ['Roman', 'BD', 'Conte', 'Album']]]);
const r = n === 5 ? 3 : 4, u = 100 / n, [p, k] = cherche(() => [parts(n, r), rnd(0, r - 1)], ([l, i]) => Math.min(...l) >= n / 10 && Math.max(...l) < n * 0.65 && new Set(l).size > 1 && 2 * l[i] !== n && l[i] !== u);
return exo({
title: 'Une part lue sur un disque partagé', skill: 'Lire une fréquence sur un diagramme circulaire',
statement: `${quoi} :${disque(p.map((x, i) => [noms[i], 360 * x / n]), { parts: n, dit: `Diagramme circulaire. Le disque est partagé en ${n} parts égales. ${p.map((x, i) => `${noms[i]} : ${x} ${pl(x, 'part')}`).join(' ; ')}.` })}Le disque est partagé en $${n}$ parts égales. Quelle est la fréquence de « ${noms[k]} », en % ?`, answer: String(p[k] * u),
hint1: 'Le disque entier représente $100\\,\\%$. Quel pourcentage représente une seule part ?', hint2: `Une part représente $100 \\div ${n} = ${u}$, donc $${u}\\,\\%$. Compte les parts de « ${noms[k]} ».`,
solution: `Le disque entier représente $100\\,\\%$. Il est partagé en $${n}$ parts égales : une part représente $${u}\\,\\%$.\n\n« ${noms[k]} » occupe $${p[k]}$ ${pl(p[k], 'part')} : $${p[k]} \\times ${u} = ${p[k] * u}$. La fréquence est $${p[k] * u}\\,\\%$.`,
fautes: [{ a: String(p[k]), m: 'C\'est le nombre de parts de ce secteur. Quel pourcentage du disque représente chaque part ?' }, ...(p[k] > 1 ? [{ a: String(u), m: 'C\'est le pourcentage d\'une seule part. Combien de parts ce secteur occupe-t-il ?' }] : []), { a: String(100 - p[k] * u), m: 'C\'est la fréquence de tous les autres secteurs réunis. Relis le nom demandé.' }, { a: String(360 * p[k] / n), m: 'C\'est l\'angle du secteur, en degrés. Pour un pourcentage, le disque entier vaut $100$.' }, { a: rep(p[k] / n), m: 'C\'est la fréquence sous forme décimale. On la demande en pourcentage.' }]
});
}
],
2: [
() => {
const F = [[4, 2, 1, 1], [3, 3, 1, 1], [2, 2, 3, 1], [4, 1, 1, 2], [2, 4, 1, 1], [1, 2, 2, 3], [3, 2, 1, 2], [2, 1, 4, 1], [1, 4, 2, 1], [1, 3, 1, 3], [2, 3, 1, 2]];
const [f, ...reste] = tire(F, 5), k = rnd(2, 6), [quoi, noms] = pick([['Le moyen de transport des élèves', ['Bus', 'Vélo', 'Marche', 'Voiture']], ['Les adhérents d\'un club de sport', ['Judo', 'Danse', 'Foot', 'Tennis']], ['Les arbres d\'un parc', ['Chêne', 'Érable', 'Pin', 'Tilleul']]]);
const ecrit = (l) => noms.map((n, i) => `${n}\u00a0: ${l[i] * k}`).join('\u00a0; '), part = (x) => ['', 'un huitième', 'un quart', 'trois huitièmes', 'la moitié'][x];
return qcm({
title: 'Quels effectifs pour ce diagramme circulaire', skill: 'Passer d\'un diagramme circulaire à des effectifs',
statement: `${quoi} :${disque(f.map((x, i) => [noms[i], 45 * x]), { dit: `Diagramme circulaire. ${f.map((x, i) => `${noms[i]} : ${45 * x}°`).join(' ; ')}.` })}Quels effectifs ont donné ce diagramme ?`,
bon: ecrit(f),
faux: reste.map((l) => { const i = pick([0, 1, 2, 3].filter((j) => l[j] !== f[j])); return [ecrit(l), `Avec ces effectifs, « ${noms[i]} » occuperait ${part(l[i])} du disque. Regarde la taille de son secteur.`]; }),
hint1: 'Compare les secteurs : lesquels sont égaux ? Lequel est le plus grand ? Les effectifs se rangent dans le même ordre.', hint2: `L'effectif total est $${8 * k}$ dans chaque proposition. La moitié du disque représente $${4 * k}$, un quart représente $${2 * k}$.`,
solution: `Le disque entier représente $${8 * k}$. L'effectif d'un secteur est proportionnel à son angle.\n\n${noms.map((n, i) => `• « ${n} » occupe ${part(f[i])} du disque : $${f[i] * k}$.`).join('\n')}`
});
},
() => {
const [noms, tot, quoi] = pick([[['la 5e A', 'la 5e B'], [20, 25, 30], 'viennent au collège à vélo'], [['la 5e C', 'la 5e D'], [20, 25, 30], 'jouent d\'un instrument'], [['le club de judo', 'le club de tennis'], [40, 50, 60, 80], 'ont moins de 12 ans'], [['la chorale', 'l\'atelier théâtre'], [20, 25, 40, 50], 'sont en 5e']]);
const piege = Math.random() < 0.7, [n1, n2, e1, e2] = cherche(() => [pick(tot), pick(tot), rnd(4, 40), rnd(4, 40)], ([a, b, x, y]) => { const p = 100 * x / a, r = 100 * y / b; return a !== b && p % 1 === 0 && r % 1 === 0 && p >= 15 && r >= 15 && p <= 70 && r <= 70 && Math.abs(p - r) >= 4 && x !== y && (x > y) !== (p > r) === piege; });
const [p1, p2] = [100 * e1 / n1, 100 * e2 / n2], un = p1 > p2, bon = Math.max(p1, p2), autre = Math.min(p1, p2), Maj = (x) => x[0].toUpperCase() + x.slice(1), mots = /5e [AC]/.test(noms[0]) ? 'élèves' : 'membres';
return exo({
title: 'Deux groupes : où la part est-elle la plus grande', skill: 'Comparer deux groupes avec des fréquences',
statement: `${Maj(noms[0])} compte $${n1}$ ${mots}, dont $${e1}$ ${quoi}. ${Maj(noms[1])} compte $${n2}$ ${mots}, dont $${e2}$ ${quoi}.\n\nCalculer la fréquence de ces ${mots} dans chaque groupe. Quelle est la **plus grande** des deux, en % ?`, answer: String(bon),
hint1: 'Les deux groupes n\'ont pas la même taille : on ne compare pas les effectifs, mais les parts.', hint2: `Pour ${noms[0]}, calcule $${frac(e1, n1)}$, puis écris le résultat en pourcentage. Fais de même pour ${noms[1]}.`,
solution: `Pour ${noms[0]} : $${frac(e1, n1)} = ${nb(e1 / n1)} = ${p1}\\,\\%$.\n\nPour ${noms[1]} : $${frac(e2, n2)} = ${nb(e2 / n2)} = ${p2}\\,\\%$.\n\nLa plus grande fréquence est $${bon}\\,\\%$, pour ${noms[un ? 0 : 1]}.${piege ? ` Pourtant, ces ${mots} sont plus nombreux dans l'autre groupe.` : ''}`,
fautes: [{ a: String(autre), m: 'C\'est la fréquence dans l\'autre groupe. Compare les deux fréquences, et non les deux effectifs.' }, { a: [String(e1), String(e2)], m: 'C\'est un effectif. On demande une fréquence en pourcentage : combien pour $100$ ?' }, { a: rep(bon / 100), m: 'C\'est la fréquence sous forme décimale. On la demande en pourcentage.' }, { a: String(p1 + p2), m: 'Tu as additionné les deux fréquences. On demande seulement la plus grande.' }]
});
},
() => {
const [quoi, a, b, u] = pick([['Durée des trajets de Noé cette semaine, en minutes', 12, 38, 'min'], ['Points marqués par Assia à ses derniers matchs', 4, 27, 'points'], ['Températures relevées à midi, en °C', 9, 24, '°C'], ['Longueur des truites pêchées, en cm', 21, 46, 'cm'], ['Nombre de pages lues chaque jour par Élise', 8, 45, 'pages']]);
const v = cherche(() => Array.from({ length: 5 }, () => rnd(a, b)), (l) => new Set(l).size === 5 && Math.max(...l) - Math.min(...l) >= 8 && Math.abs(moy(l) - Math.max(...l)) > 2 && Math.abs(moy(l) - Math.min(...l)) > 2), m = moy(v), lo = Math.min(...v), hi = Math.max(...v), E = (x) => `${txt(x)} ${u}`;
const HAUT = 'C\'est plus que la plus grande valeur de la liste. Un partage équitable ne peut pas donner plus que cela.', BAS = 'C\'est moins que la plus petite valeur de la liste. Un partage équitable ne peut pas donner moins que cela.';
const bas = lo - rnd(1, 3) + 0.4, haut = hi + rnd(1, 4) - 0.4;
return qcm({
title: 'Quel nombre peut être la moyenne', skill: 'Contrôler une moyenne sans la calculer',
statement: `${quoi} : $${v.join(' \\; ; \\; ')}$.\n\nSans poser l'addition, trouver le seul nombre qui peut être la moyenne de cette liste.`,
bon: E(m), faux: melange([[E(bas), BAS], [E(haut), HAUT], [E(hi), 'C\'est la plus grande valeur. Toutes les autres sont plus petites : la moyenne ne peut pas atteindre ce nombre.'], [E(lo), 'C\'est la plus petite valeur. Toutes les autres sont plus grandes : la moyenne dépasse ce nombre.'], [E(som(v)), 'C\'est beaucoup trop grand pour une moyenne : ce nombre ressemble plutôt à la somme.']]),
hint1: 'Entre quelles valeurs de la liste la moyenne est-elle forcément comprise ?', hint2: `La plus petite valeur est $${lo}$ et la plus grande est $${hi}$.`,
solution: `La moyenne est comprise entre la plus petite valeur, $${lo}$, et la plus grande, $${hi}$. Elle ne peut pas être égale à l'une des deux, car les valeurs ne sont pas toutes égales.\n\nUn seul nombre convient : ${E(m)}. On vérifie : $${som(v)} \\div 5 = ${nb(m)}$.`
});
}
],
3: [
() => {
const [f, tot] = pick([[(e, p) => `Dans un club, $${e}$ adhérents sont mineurs. Ils représentent $${p}\\,\\%$ des adhérents. Combien le club a-t-il d'adhérents ?`, [40, 240]], [(e, p) => `Au collège, $${e}$ élèves viennent en bus. Ils représentent $${p}\\,\\%$ des élèves. Combien d'élèves y a-t-il dans ce collège ?`, [300, 800]], [(e, p) => `Dans une bibliothèque, $${e}$ livres sont des bandes dessinées. Elles représentent $${p}\\,\\%$ des livres. Combien de livres y a-t-il dans cette bibliothèque ?`, [400, 3000]], [(e, p) => `À un concert, $${e}$ spectateurs sont venus en train. Ils représentent $${p}\\,\\%$ des spectateurs. Combien de spectateurs y a-t-il à ce concert ?`, [200, 1500]]]);
const p = pick([5, 10, 15, 20, 30, 40, 60]), n = cherche(() => 20 * rnd(tot[0] / 20, tot[1] / 20), (x) => x * p % 100 === 0 && x !== 100), e = n * p / 100, d = p % 10 ? 5 : 10;
return exo({
title: 'Retrouver l\'effectif total', skill: 'Utiliser une fréquence pour retrouver le total',
statement: f(nb(e), p), answer: String(n),
hint1: 'L\'effectif total correspond à $100\\,\\%$. Doit-il être plus grand ou plus petit que l\'effectif donné ?', hint2: p === d ? `$${p}\\,\\%$ correspondent à $${nb(e)}$. Combien de fois $${p}\\,\\%$ dans $100\\,\\%$ ?` : `$${p}\\,\\%$ correspondent à $${nb(e)}$. Cherche d'abord à combien correspondent $${d}\\,\\%$.`,
solution: `${p === d ? `$${p}\\,\\%$ du total correspondent à $${nb(e)}$.` : `$${p}\\,\\%$ du total correspondent à $${nb(e)}$, donc $${d}\\,\\%$ correspondent à $${nb(e)} \\div ${p / d} = ${nb(e * d / p)}$.`}\n\n$100\\,\\%$, c'est $${100 / d}$ fois plus : $${nb(e * d / p)} \\times ${100 / d} = ${nb(n)}$.\n\nL'effectif total est $${nb(n)}$. On vérifie : $${nb(n)} \\times ${nb(p / 100)} = ${nb(e)}$.`,
fautes: [{ a: rep(Math.round(e * p) / 100), m: `Tu as pris $${p}\\,\\%$ de l'effectif donné. Or cet effectif est déjà une partie : le total est plus grand.` }, { a: rep(n - e), m: 'C\'est l\'effectif de tous les autres. L\'effectif total réunit les deux groupes.' }, { a: rep(e * d / p), m: `C'est ce que représentent $${d}\\,\\%$. Continue jusqu'à $100\\,\\%$.` }, { a: rep(e + 100 - p), m: 'Tu as ajouté des pourcentages à un effectif. Cherche plutôt à combien de personnes ou d\'objets correspondent $100\\,\\%$.' }, { a: String(100 * e), m: 'Tu as multiplié par $100$ comme si l\'effectif donné représentait $1\\,\\%$ du total.' }].filter((x, i) => i !== 2 || p !== d)
});
},
() => {
const [quoi, noms] = pick([['le petit-déjeuner', ['Céréales', 'Pain', 'Fruit', 'Rien']], ['la saison préférée', ['Printemps', 'Été', 'Automne', 'Hiver']], ['le genre de film préféré', ['Comédie', 'Action', 'Animation', 'Horreur']], ['la durée de sommeil', ['7 h', '8 h', '9 h', '10 h']]]);
const N = pick([20, 25, 40, 50]), g = N === 40 ? 2 : 1, e = cherche(() => parts(N / g, 4).map((x) => g * x), (l) => new Set(l).size === 4 && Math.min(...l) > 1 && Math.max(...l) <= N / 2), P = e.map((x) => 100 * x / N);
const [k, faux] = cherche(() => { const i = rnd(0, 3); return [i, pick([e[i], e[i], 100 - P[i], P[i] + 10, P[i] - 10, P[i] + 100 / N * 2])]; }, ([i, f]) => { const x = Math.abs(f - P[i]); return f > 0 && f <= 90 && x >= 4 && !P.includes(f) && !P.includes(x) && x !== f && x !== e[i]; }), vu = P.map((x, i) => (i === k ? faux : x)), S = som(vu);
return exo({
title: 'Contrôler un tableau de fréquences', skill: 'Repérer et corriger une fréquence fausse',
statement: `Une enquête auprès de $${N}$ élèves porte sur ${quoi}. Dans ce tableau, **une seule fréquence est fausse**.\n\n${tableau([['', ...noms], ['Effectif', ...e.map((x) => `$${x}$`)], ['Fréquence', ...vu.map((x) => `$${x}\\,\\%$`)]])}\n\nPar quel nombre faut-il la remplacer ? *Écrire le nombre sans le signe %.*`, answer: String(P[k]),
hint1: 'Que doit valoir la somme des quatre fréquences ? Calcule-la.', hint2: `La somme affichée est $${S}\\,\\%$ au lieu de $100\\,\\%$. Recalcule chaque fréquence : l'effectif divisé par $${N}$.`,
solution: `La somme des fréquences affichées est $${S}\\,\\%$ : il y a bien une erreur. On recalcule chaque fréquence.\n\n${noms.map((n, i) => `• ${n} : $${frac(e[i], N)} = ${P[i]}\\,\\%$${i === k ? `, et non $${faux}\\,\\%$` : ''}.`).join('\n')}\n\nIl faut remplacer $${faux}$ par $${P[k]}$. La somme vaut alors $100\\,\\%$.`,
fautes: [{ a: String(faux), m: 'C\'est la fréquence fausse. On demande le nombre qui doit la remplacer.' }, { a: String(Math.abs(100 - S)), m: 'C\'est l\'écart entre la somme affichée et $100$. Il reste à corriger la fréquence fausse avec cet écart.' }, { a: String(S), m: 'C\'est la somme des fréquences affichées. Elle montre qu\'il y a une erreur : cherche maintenant où elle est.' }, { a: P.filter((x, i) => i !== k).map(String), m: 'Cette fréquence est déjà dans le tableau, et elle est juste. Recalcule les autres.' }, ...(e[k] === faux || P.includes(e[k]) ? [] : [{ a: String(e[k]), m: 'C\'est un effectif. On demande une fréquence en pourcentage.' }])]
});
},
() => {
const [axe, noms, qui, un] = pick([['Nombre d\'élèves', ['Échecs', 'Chorale', 'Théâtre', 'Robots'], 'élèves inscrits à un atelier', 'élève'], ['Nombre de livres', ['Roman', 'BD', 'Manga', 'Conte'], 'livres empruntés', 'livre'], ['Nombre de visiteurs', ['Lions', 'Singes', 'Ours', 'Loups'], 'visiteurs qui ont voté pour un animal du zoo', 'visiteur']]);
const [N, u, pas] = pick([[20, 1, 2], [40, 2, 4], [50, 5, 5], [80, 4, 8]]), v = cherche(() => parts(N / u, 4).map((x) => u * x), (l) => new Set(l).size === 4 && Math.max(...l) <= 0.65 * N), [a, b, c, d] = melange([0, 1, 2, 3]), P = (i) => 100 * v[i] / N, nm = (i) => `« ${noms[i]} »`;
const grand = v.indexOf(Math.max(...v)), h = [0, 1].map(() => Math.random() < 0.5), ec = Math.abs(v[a] - v[b]), [x, y] = v[a] > v[b] ? [a, b] : [b, a], fauxEc = ec + pick([-1, 1]) * u, [i, j] = v[c] > v[d] ? [c, d] : [d, c];
const T0 = [
() => (h[0] ? { t: `Il y a $${N}$ ${qui}.`, v: true, p: `Les quatre barres réunies donnent $${v.join(' + ')} = ${N}$.` } : { t: `Il y a $${N + pick([-2, 2]) * u}$ ${qui}.`, v: false, p: `Les quatre barres réunies donnent $${v.join(' + ')} = ${N}$.` }),
() => (v[i] === 2 * v[j] || v[i] === 3 * v[j] ? { t: `L'effectif de ${nm(i)} est ${v[i] === 2 * v[j] ? 'le double' : 'le triple'} de celui de ${nm(j)}.`, v: true, p: `$${v[i]} = ${v[i] / v[j]} \\times ${v[j]}$.` } : { t: `L'effectif de ${nm(i)} est le double de celui de ${nm(j)}.`, v: false, p: `Le double de $${v[j]}$ est $${2 * v[j]}$, et on lit $${v[i]}$.` }),
() => ({ t: `${nm(grand)} réunit plus de la moitié des ${un}s.`, v: 2 * v[grand] > N, p: `La moitié de $${N}$ est $${N / 2}$, et la barre ${nm(grand)} est à $${v[grand]}$.` }),
() => ({ t: `${nm(x)} compte $${h[1] || fauxEc <= 0 ? ec : fauxEc}$ ${pl(h[1] || fauxEc <= 0 ? ec : fauxEc, un)} de plus que ${nm(y)}.`, v: h[1] || fauxEc <= 0, p: `L'écart est $${v[x]} - ${v[y]} = ${ec}$.` }),
() => { const f = pick([P(d), v[d], P(d) + 10]); return { t: `La fréquence de ${nm(d)} est $${f}\\,\\%$.`, v: f === P(d), p: `La fréquence est $${frac(v[d], N)} = ${P(d)}\\,\\%$.` }; }
];
const choix = cherche(() => tire(T0, 4).map((f) => f()), (l) => l.some((z) => z.v) && l.some((z) => !z.v));
return multi({
titre: 'Vrai ou faux sur un diagramme en barres', competence: 'Interpréter un diagramme en barres',
sujet: `Ce diagramme représente les ${qui}.${barres({ noms, valeurs: v, pas, axe })}`, propositions: choix,
indice: 'Commence par lire l\'effectif de chaque barre sur l\'axe vertical, puis calcule l\'effectif total.', indice2: `Les effectifs, de gauche à droite : $${v.join('$, $')}$.`
});
}
],
4: [
() => {
const [quoi, noms, un, des] = pick([['les langues apprises dans un club', ['Anglais', 'Espagnol', 'Italien', 'Chinois'], 'personne', 'personnes'], ['les médailles d\'une équipe', ['Or', 'Argent', 'Bronze'], 'médaille', 'médailles'], ['les arbres d\'un verger', ['Pommier', 'Poirier', 'Prunier', 'Cerisier'], 'arbre', 'arbres']]);
const r = noms.length, w = pick([3, 4, 5, 6, 8, 9, 10, 12]), e = cherche(() => parts(360 / w, r), (l) => l.every((x) => x * w >= 36 && x * w <= 190) && new Set(l).size === r), total = Math.random() < 0.35, [a, b] = cherche(() => tire(noms.map((_, i) => i), 2), ([i, j]) => e[i] !== w && (total || e[j] !== w));
const A = e.map((x) => x * w), rq = total ? 360 / w : e[b], angle = total ? 360 : A[b], dif = e[a] + angle - A[a];
return exo({
title: 'Un secteur connu pour trouver les autres', skill: 'Utiliser la proportionnalité entre angles et effectifs',
statement: `Ce diagramme circulaire représente ${quoi}.${disque(noms.map((n, i) => [n, A[i]]), { angles: true, dit: `Diagramme circulaire. ${noms.map((n, i) => `${n} : ${A[i]}°`).join(' ; ')}.` })}Le secteur « ${noms[a]} » représente $${e[a]}$ ${pl(e[a], un, des)}. ${total ? `Combien ${/^[aeiou]/.test(des) ? 'd\'' : 'de '}${des} y a-t-il **en tout** ?` : `Combien ${/^[aeiou]/.test(des) ? 'd\'' : 'de '}${des} le secteur « ${noms[b]} » représente-t-il ?`}`, answer: String(rq),
hint1: 'Les angles sont proportionnels aux effectifs. Quel angle correspond à un effectif de $1$ ?', hint2: `$${e[a]}$ ${pl(e[a], un, des)} pour $${A[a]}$ degrés : un effectif de $1$ occupe $${A[a]} \\div ${e[a]} = ${w}$ degrés.`,
solution: `Le secteur « ${noms[a]} » mesure $${A[a]}$ degrés pour un effectif de $${e[a]}$. Un effectif de $1$ occupe donc $${A[a]} \\div ${e[a]} = ${w}$ degrés.\n\n${total ? 'Le disque entier mesure $360$ degrés' : `Le secteur « ${noms[b]} » mesure $${A[b]}$ degrés`} : $${angle} \\div ${w} = ${rq}$.\n\nIl y a $${rq}$ ${pl(rq, un, des)}${total ? ' en tout' : ` pour « ${noms[b]} »`}.`,
fautes: [...(dif > 0 ? [{ a: String(dif), m: 'Tu as ajouté ou retiré la différence des angles. Un degré ne correspond pas à un effectif de $1$ : pense à la proportionnalité.' }] : []), { a: String(w), m: 'C\'est l\'angle, en degrés, qui correspond à un effectif de $1$. Combien de fois tient-il dans l\'angle étudié ?' }, { a: String(angle), m: 'C\'est un angle, en degrés. On demande un effectif.' }, { a: String(e[a]), m: 'C\'est l\'effectif déjà donné. Il sert à trouver l\'angle qui correspond à un effectif de $1$.' }, ...(total ? [{ a: String(360 / w - e[a]), m: 'C\'est l\'effectif de tous les autres secteurs. On demande tout le disque.' }] : [{ a: String(360 / w), m: 'C\'est l\'effectif total, pour tout le disque. On demande un seul secteur.' }])]
});
},
() => {
const p = prenom(), [f, a, b, lo, hi, u] = pick([
[(n, m, x) => `${p.nom} a marqué en moyenne $${m}$ points par match pendant $${n}$ matchs. Au match suivant, ${p.il} marque $${x}$ points. Quelle est sa nouvelle moyenne de points par match ?`, 8, 18, 2, 34, 'points'],
[(n, m, x) => `Pendant $${n}$ jours, ${p.nom} a mis en moyenne $${m}$ minutes pour venir au collège. Le jour suivant, ${x > m ? 'le bus est bloqué' : 'il y a peu de circulation'} et le trajet dure $${x}$ minutes. Quelle est la nouvelle durée moyenne du trajet, en minutes ?`, 15, 25, 10, 60, 'minutes'],
[(n, m, x) => `Un musée a reçu en moyenne $${m}$ visiteurs par jour pendant $${n}$ jours. Le jour suivant, il en reçoit $${x}$. Quel est le nouveau nombre moyen de visiteurs par jour ?`, 60, 120, 20, 400, 'visiteurs']]);
const [n, m, x] = cherche(() => [rnd(3, 9), rnd(a, b), rnd(lo, hi)], ([k, y, z]) => (k * y + z) % (k + 1) === 0 && Math.abs(z - y) >= 2 * (k + 1) && (y + z) * k !== 2 * (k * y + z)), r = (n * m + x) / (n + 1);
return exo({
title: 'Une valeur de plus dans une moyenne', skill: 'Recalculer une moyenne à partir de la somme',
statement: f(n, m, x), answer: String(r),
hint1: 'La moyenne ne suffit pas : retrouve d\'abord la somme de toutes les premières valeurs.', hint2: `La somme des $${n}$ premières valeurs est $${m} \\times ${n} = ${m * n}$. Ajoute la nouvelle, puis compte combien il y a de valeurs.`,
solution: `**La somme des $${n}$ premières valeurs.** $${m} \\times ${n} = ${m * n}$.\n\n**La nouvelle somme.** $${m * n} + ${x} = ${m * n + x}$, pour $${n + 1}$ valeurs.\n\n**La nouvelle moyenne.** $${m * n + x} \\div ${n + 1} = ${r}$, donc $${r}$ ${u}.\n\nElle est plus proche de $${m}$ que de $${x}$ : l'ancienne moyenne résume $${n}$ valeurs, et $${x}$ n'en est qu'une.`,
fautes: [{ a: rep((m + x) / 2), m: `Tu as fait la moyenne de deux nombres. Mais $${m}$ résume déjà $${n}$ valeurs : il pèse plus lourd que la nouvelle.` }, { a: [rep(Math.round((m * n + x) / n * 10) / 10), rep(Math.round((m * n + x) / n * 100) / 100)], m: 'Ta somme est juste, mais il y a une valeur de plus qu\'au départ. Par combien faut-il diviser ?' }, { a: String(m * n + x), m: 'C\'est la somme de toutes les valeurs. Il reste à la partager.' }, { a: [rep(Math.round((m + x) / (n + 1) * 10) / 10), rep(Math.round((m + x) / (n + 1) * 100) / 100)], m: `Tu as ajouté la moyenne et la nouvelle valeur. Il faut la somme des $${n}$ premières valeurs, pas leur moyenne.` }]
});
},
() => {
const [A, B, quoi, tailles] = pick([['un collège', 'un lycée', 'élèves viennent en bus', [200, 300, 400, 500, 600, 800]], ['un premier village', 'un village voisin', 'habitants trient leurs déchets', [100, 200, 300, 400, 600, 900]], ['la première séance d\'un film', 'la deuxième séance', 'spectateurs ont moins de 18 ans', [50, 100, 150, 200, 250, 300]]]), mot = quoi.split(' ')[0];
const [n1, n2, p1, p2] = cherche(() => [pick(tailles), pick(tailles), 5 * rnd(4, 16), 5 * rnd(4, 16)], ([a, b, p, r]) => a !== b && Math.abs(p - r) >= 15 && a * p % 100 === 0 && b * r % 100 === 0 && (a * p + b * r) % (a + b) === 0 && Math.max(a, b) <= 5 * Math.min(a, b) && ![p, r, (p + r) / 2, (a * p + b * r) / (a + b)].includes(Math.abs(p - r))), e1 = n1 * p1 / 100, e2 = n2 * p2 / 100, N = n1 + n2, r = 100 * (e1 + e2) / N, Dans = (x) => (/séance/.test(x) ? `À ${x}` : `Dans ${x}`);
return exo({
title: 'Réunir deux groupes : la fréquence du tout', skill: 'Calculer une fréquence sur deux groupes réunis',
statement: `${Dans(A)}, il y a $${n1}$ ${mot} : $${p1}\\,\\%$ ${quoi.slice(mot.length + 1)}. ${Dans(B)}, il y a $${n2}$ ${mot} : $${p2}\\,\\%$ ${quoi.slice(mot.length + 1)}.\n\nOn réunit les deux groupes. Quelle est, en %, la fréquence de ces ${mot} dans l'ensemble ?`, answer: String(r),
hint1: 'Une fréquence se calcule avec deux effectifs. Trouve d\'abord combien de personnes sont concernées dans chaque groupe.', hint2: `Dans le premier groupe : $${n1} \\times ${nb(p1 / 100)} = ${e1}$. Fais de même pour le deuxième, puis cherche l'effectif total.`,
solution: `On calcule les effectifs.\n\n• Premier groupe : $${n1} \\times ${nb(p1 / 100)} = ${e1}$.\n• Deuxième groupe : $${n2} \\times ${nb(p2 / 100)} = ${e2}$.\n\nEnsemble, cela fait $${e1 + e2}$ personnes sur $${nb(N)}$ :\n\n$$\\frac{${e1 + e2}}{${nb(N)}} = ${nb(r / 100)} = ${r}\\,\\%$$\n\nLa fréquence est $${r}\\,\\%$. Elle est plus proche de $${n1 > n2 ? p1 : p2}\\,\\%$, la fréquence du groupe le plus nombreux.`,
fautes: [{ a: rep((p1 + p2) / 2), m: 'C\'est le milieu des deux pourcentages. Il conviendrait si les deux groupes avaient le même effectif.' }, { a: String(p1 + p2), m: 'Les pourcentages de deux groupes différents ne s\'additionnent pas : ils ne portent pas sur le même total.' }, { a: String(e1 + e2), m: 'C\'est le nombre de personnes concernées dans les deux groupes réunis. Il reste à le comparer à l\'effectif total.' }, { a: [String(p1), String(p2)], m: 'C\'est la fréquence dans un seul des deux groupes.' }, { a: rep(Math.abs(p1 - p2)), m: 'Tu as soustrait les deux pourcentages. On cherche la part des personnes concernées dans l\'ensemble.' }, { a: rep(r / 100), m: 'C\'est la fréquence sous forme décimale. On la demande en pourcentage.' }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["5D1"] = "0fbc98";
