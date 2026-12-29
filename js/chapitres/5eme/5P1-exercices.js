// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/5N1.js, js/familles/5N2.js, js/familles/5N3.js, js/familles/5N4.js, js/familles/5N5.js, js/familles/5G1.js, js/familles/5G2.js, js/familles/5G3.js, js/familles/5G4.js, js/familles/5G5.js, js/familles/5G7.js, js/familles/5G6.js, js/familles/5D1.js, js/familles/5D2.js, js/familles/5P1.js, js/familles/5P2.js, js/familles/5A1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate5P1(tier = 1, mastery = 0) {
return this._h5_run('5P1', tier, mastery);
},
_h5_spec5P1({ st, sol, m, rows }) {
return [
[/^Coefficient de proportionnalité/, () => rows.length >= 2 ? `Choisis une colonne : le coefficient est le nombre par lequel on multiplie $${rows[0][0]}$ pour obtenir $${rows[1][0]}$.` : null],
[/Reconnaître un tableau de proportionnalité/, () => rows.length >= 2 ? `Calcule le quotient dans la première colonne : $\\frac{${rows[1][0]}}{${rows[0][0]}}$, puis fais de même dans la seconde.` : null],
[/Calculer une valeur dans un tableau/, () => { const k = m(/vaut \$([\d{},]+)\$/)[1]; return rows.length >= 2 && k ? `Dans la colonne du point d'interrogation, la première ligne vaut $${rows[0][1]}$ : applique-lui le coefficient $${k}$.` : null; }],
[/Retrouver la valeur de départ/, () => { const k = m(/vaut \$([\d{},]+)\$/)[1]; return rows.length >= 2 && k ? `Cherche le nombre qui, multiplié par $${k}$, donne $${rows[1][1]}$.` : null; }],
[/Quatrième proportionnelle dans un tableau/, () => { const f = m(/\$(\d+)\\text\{ kg\}\$ de [^$]*\$(\d+)\$ €/); return f[0] ? `Commence par le prix d'un kilogramme : $${f[2]} \\div ${f[1]}$.` : null; }],
[/Consommation de carburant/, () => { const d = [...st.matchAll(/\$(\d+)\\text\{ km\}\$/g)].map(x => x[1]); return d.length >= 2 ? `Compare les distances : pose $${d[1]} \\div ${d[0]}$ pour savoir combien de fois le trajet contient $${d[0]}$ km.` : null; }],
[/Prix soldé après une réduction/, () => { const f = m(/\$(\d+)\$ €[\s\S]*?\$(\d+)\\?%\$/); return f[0] ? `Calcule d'abord la remise : $\\frac{${f[2]}}{100} \\times ${f[1]}$ euros.` : null; }],
[/Pourcentage simple/, () => { const k = sol.match(/\$(\d+) \\times \\dfrac\{(\d+)\}\{100\}/); return k ? `Ici, tu cherches $${k[2]}\\,\\%$ de $${k[1]}$ : écris le calcul $${k[1]} \\times \\dfrac{${k[2]}}{100}$, puis cherche comment le faire de tête.` : null; }],
[/Compléter un tableau de proportionnalité/, () => {
const tb = st.split('\n').filter(l => /^\|(?!\s*:?-)/.test(l)).map(l => l.split('|').slice(2, -1).map(c => c.replace(/\$/g, '').trim()));
if (tb.length < 2) return null;
const j = tb[0].findIndex((v, i) => v !== '?' && v !== '0' && tb[1][i] && tb[1][i] !== '?');
if (j < 0) return null;
const fin = tb[0].includes('?') ? "Dans la colonne du point d'interrogation, tu connais le nombre du bas : fais l'opération inverse." : "Fais de même dans la colonne du point d'interrogation.";
return `Ici, prends une colonne complète : pour passer de $${tb[0][j]}$ à $${tb[1][j]}$, on multiplie par le même nombre que dans toutes les colonnes, soit $${tb[1][j]} \\div ${tb[0][j]}$. ${fin}`;
}]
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
_h5_old5P1(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const subType = this.randChoice(['coeff', 'line2', 'line1', 'is_prop']);
const ctx = this.randChoice([
{ l1: 'Masse de cerises (kg)', l2: 'Prix (€)', coef: '€ par kg', intro: 'Le prix payé est proportionnel à la masse de cerises achetée.' },
{ l1: 'Nombre de classeurs', l2: 'Prix (€)', coef: '€ par classeur', intro: 'Le prix payé est proportionnel au nombre de classeurs achetés.' },
{ l1: 'Nombre de places de cinéma', l2: 'Prix (€)', coef: '€ par place', intro: 'Le prix payé est proportionnel au nombre de places achetées.' },
{ l1: 'Nombre de paquets', l2: 'Nombre de biscuits', coef: 'biscuits par paquet', intro: 'Tous les paquets contiennent le même nombre de biscuits.' },
{ l1: 'Durée (min)', l2: "Volume d'eau (L)", coef: 'L par minute', intro: "Un robinet coule avec un débit constant : le volume d'eau recueilli est proportionnel à la durée." },
{ l1: "Durée d'impression (min)", l2: 'Nombre de pages', coef: 'pages par minute', intro: 'Une imprimante imprime toujours au même rythme.' },
{ l1: 'Volume de peinture (L)', l2: 'Surface peinte (m²)', coef: 'm² par litre', intro: 'La surface peinte est proportionnelle au volume de peinture utilisé.' }
]);
const table = (c, xs, ys) => `| ${c.l1} | ${xs.map(v => `$${v}$`).join(' | ')} |\n|:-:|${xs.map(() => ':-:').join('|')}|\n| ${c.l2} | ${ys.map(v => `$${v}$`).join(' | ')} |`;
if (subType === 'coeff') {
const k = this.randInt(3, 9);
const x = this.randInt(2, 7);
const x2 = this.randInt(2, 9, [x]);
const xa = Math.min(x, x2), xb = Math.max(x, x2);
const ya = xa * k, yb = xb * k;
return {
chapterId: '5P1',
tier: 1,
title: "Coefficient de proportionnalité",
statement: `${ctx.intro}\n\n${table(ctx, [xa, xb], [ya, yb])}\n\n**Quel est le coefficient de proportionnalité pour passer de la première ligne à la deuxième (en ${ctx.coef}) ?**`,
type: "exact",
answer: String(k),
hint1: "Le coefficient est le nombre par lequel on multiplie une valeur de la première ligne pour obtenir la valeur de la deuxième ligne, dans la même colonne.",
hint2: `Prends la première colonne et cherche le nombre manquant : $${xa} \\times \\dots = ${ya}$.`,
solution: `Dans la première colonne : $${ya} \\div ${xa} = ${k}$.\nOn vérifie avec la deuxième colonne : $${yb} \\div ${xb} = ${k}$.\n**Conclusion** : le coefficient de proportionnalité vaut $${k}$ ${ctx.coef}.`
};
} else if (subType === 'line2') {
const k = this.randInt(3, 8);
const x = this.randInt(4, 9);
const x0 = this.randInt(1, 3);
const y = x * k;
return {
chapterId: '5P1',
tier: 1,
title: "Calculer une valeur dans un tableau de proportionnalité",
statement: `${ctx.intro} Le coefficient de proportionnalité vaut $${k}$ ${ctx.coef}.\n\n${table(ctx, [x0, x], [x0 * k, '?'])}\n\n**Quel nombre doit remplacer le point d'interrogation ?**`,
type: "exact",
answer: String(y),
hint1: "Le coefficient indique par quel nombre multiplier une valeur de la première ligne pour obtenir la valeur correspondante de la deuxième ligne.",
hint2: `Applique-le à la colonne incomplète : $${x} \\times \\dots$.`,
solution: `On multiplie la valeur de la première ligne par le coefficient :\n$$${x} \\times ${k} = ${y}$$\n**Conclusion** : il faut écrire $${y}$ à la place du point d'interrogation.`
};
} else if (subType === 'line1') {
const k = this.randInt(3, 8);
const x = this.randInt(3, 8);
const x0 = this.randInt(1, 2);
const y = x * k;
return {
chapterId: '5P1',
tier: 1,
title: "Retrouver la valeur de départ dans un tableau",
statement: `${ctx.intro} Le coefficient de proportionnalité vaut $${k}$ ${ctx.coef}.\n\n${table(ctx, [x0, '?'], [x0 * k, y])}\n\n**Quel nombre doit remplacer le point d'interrogation ?**`,
type: "exact",
answer: String(x),
hint1: "Pour remonter de la deuxième ligne à la première, effectue l'opération inverse de la multiplication.",
hint2: `Cherche le nombre manquant : $\\dots \\times ${k} = ${y}$.`,
solution: `On divise la valeur de la deuxième ligne par le coefficient :\n$$${y} \\div ${k} = ${x}$$\n**Conclusion** : il faut écrire $${x}$ à la place du point d'interrogation.`
};
} else {
const rel = this.randChoice([
{ l1: 'Masse de cerises (kg)', l2: 'Prix (€)', intro: 'Sur un marché, un vendeur affiche les prix suivants pour des cerises.' },
{ l1: 'Nombre de classeurs', l2: 'Prix (€)', intro: 'Une papeterie affiche les prix suivants pour des classeurs.' },
{ l1: 'Nombre de places', l2: 'Prix (€)', intro: 'Un cinéma affiche les tarifs suivants.' },
{ l1: 'Durée (min)', l2: "Volume d'eau (L)", intro: "On a relevé le volume d'eau recueilli sous un robinet." },
{ l1: 'Durée (min)', l2: 'Nombre de pages imprimées', intro: 'On a relevé le nombre de pages imprimées par une imprimante.' }
]);
const k = this.randInt(3, 6);
const n1 = this.randInt(2, 5);
const n2 = this.randInt(3, 7, [n1]);
const isProp = Math.random() > 0.5;
const m2 = isProp ? n2 * k : n2 * k + this.randChoice([-2, -1, 1, 2]);
const m1 = n1 * k;
const [a, b, c, d] = n1 < n2 ? [n1, m1, n2, m2] : [n2, m2, n1, m1];
const actualProp = a * d === b * c;
const correctOpt = actualProp ? "Oui, c'est un tableau de proportionnalité" : "Non, ce n'est pas un tableau de proportionnalité";
const opts = ["Oui, c'est un tableau de proportionnalité", "Non, ce n'est pas un tableau de proportionnalité"];
return {
chapterId: '5P1',
tier: 1,
title: "Reconnaître un tableau de proportionnalité",
statement: `${rel.intro}\n\n${table(rel, [a, c], [b, d])}\n\n**Ce tableau est-il un tableau de proportionnalité ?**`,
type: "mcq",
options: opts,
answer: correctOpt,
correctIndex: opts.indexOf(correctOpt),
hint1: "Calcule, dans chaque colonne, le quotient du nombre de la deuxième ligne par celui de la première, puis compare les résultats.",
hint2: `Commence par la première colonne : $${b} \\div ${a}$. Fais de même avec la deuxième colonne.`,
solution: `Calcul des quotients :\n$$\\frac{${b}}{${a}} ${this.eqOrApprox(b, a)} \\quad \\text{et} \\quad \\frac{${d}}{${c}} ${this.eqOrApprox(d, c)}$$\nComme ces quotients ${actualProp ? 'sont égaux' : 'ne sont pas égaux'}, **il ${actualProp ? "s'agit bien" : "ne s'agit pas"} d'un tableau de proportionnalité**.`
};
}
} else if (t === 2) {
const subType = this.randChoice(['apples', 'recipe', 'fuel', 'scale']);
if (subType === 'apples') {
const a = this.randInt(2, 5);
const b = this.randInt(4, 9) * a;
const c = this.randInt(3, 8, [a]);
const d = (b * c) / a;
return {
chapterId: '5P1',
tier: 2,
title: "Quatrième proportionnelle dans un tableau",
statement: `Le prix de $${a}\\text{ kg}$ de cerises est de $${b}$ €.\n**Quel est le prix de $${c}\\text{ kg}$ de ces mêmes cerises ?**`,
type: "exact",
answer: String(d),
hint1: "Calcule d'abord le prix d'un kilogramme, puis celui de la quantité demandée.",
hint2: `Le prix d'un kilogramme s'obtient par $${b} \\div ${a}$. Il reste à multiplier ce prix par $${c}$.`,
solution: `**Étape 1** : prix d'un kilogramme : $${b} \\div ${a} = ${b / a}$ €.\n**Étape 2** : prix de $${c}\\text{ kg}$ : $${c} \\times ${b / a} = ${d}$ €.\n**Conclusion** : $${c}\\text{ kg}$ de ces cerises coûtent $${d}$ €.`
};
} else if (subType === 'recipe') {
const N = (x) => this._h5_n(x), fin = (title, v, statement, hint1, hint2, solution, F) => ({ chapterId: '5P1', tier: t, title, type: 'exact', statement, answer: this._h5_a(v), hint1, hint2, solution, fautes: F.filter(([x], i) => Number.isInteger(Math.round(x * 1e6) / 1e2) && Math.abs(x - v) > 1e-9 && F.findIndex(([y]) => Math.abs(y - x) < 1e-9) === i).map(([x, m]) => ({ a: this._h5_a(x), m })), _v: { k: '5P1.lu', f: 1 } });
const [plat, ing, u, Q] = this.randChoice([['des crêpes', 'de farine', 'g', [60, 65, 70, 75]], ['des crêpes', 'de lait', 'mL', [120, 125, 150]], ['une soupe', 'de carottes', 'g', [125, 150, 200]], ['un riz au lait', 'de lait', 'mL', [150, 200, 250]], ['une mousse au chocolat', 'de chocolat', 'g', [30, 35, 40, 45]], ['une salade de fruits', 'de fraises', 'g', [80, 100, 120]], ['un plat de pâtes', 'de pâtes', 'g', [80, 90, 110]], ['un gâteau', 'de farine', 'g', [30, 40, 50]]]);
const q1 = this.randChoice(Q), p1 = this.randChoice([4, 6, 8]), p2 = this.randInt(3, 12, [p1]), g1 = q1 * p1, g2 = q1 * p2, inv = this.randInt(0, 3) === 0, T = "Adaptation d'une recette (Proportionnalité)";
const debut = `Pour préparer ${plat} pour $${p1}$ personnes, il faut $${N(g1)}$ ${u} ${ing}.`, un = `Pour une personne, il faut $${N(g1)} \\div ${p1} = ${q1}$ ${u} ${ing}.\n`;
if (inv) return fin(T, p2, `${debut} On utilise $${N(g2)}$ ${u} ${ing}, en gardant les mêmes proportions.\n**Pour combien de personnes prépare-t-on cette recette ?**`, 'Commence par la quantité pour une seule personne.', `Calcule la quantité pour une personne, puis cherche combien de fois elle est contenue dans $${N(g2)}$ ${u}.`,
`${un}Or $${N(g2)} \\div ${q1} = ${p2}$ : la recette est préparée pour $${p2}$ personnes.`, [[q1, 'C\'est la quantité pour une personne. On demande un nombre de personnes.'], [p1, 'C\'est le nombre de personnes de la recette de départ. La quantité utilisée a changé.'], [p1 + (g2 - g1), 'Tu as ajouté la même quantité aux deux grandeurs. Ici, on multiplie ou on divise les deux par le même nombre.']]);
return fin(T, g2, `${debut}\n**Quelle quantité ${ing} (en ${u}) faut-il pour $${p2}$ personnes ?**`, 'Commence par la quantité pour une seule personne.', `La quantité pour une personne s'obtient par $${N(g1)} \\div ${p1}$. Il reste à passer à $${p2}$ personnes.`,
`${un}Pour $${p2}$ personnes : $${q1} \\times ${p2} = ${N(g2)}$ ${u}.`, [[q1, 'C\'est la quantité pour une seule personne. Il reste à multiplier par le nombre de personnes demandé.'], [g1 + p2 - p1, 'Tu as ajouté ou retiré des personnes à une quantité. Chaque personne compte pour une part entière.'], [g1 * p2, `Tu as multiplié $${N(g1)}$ par $${p2}$, mais $${N(g1)}$ ${u} suffisent déjà pour $${p1}$ personnes.`], [p2 > p1 ? g1 + q1 : g1 - q1, 'As-tu bien compté toutes les personnes en plus ou en moins ? Chacune compte pour une part.']]);
} else if (subType === 'fuel') {
const N = (x) => this._h5_n(x), fin = (title, v, statement, hint1, hint2, solution, F) => ({ chapterId: '5P1', tier: t, title, type: 'exact', statement, answer: this._h5_a(v), hint1, hint2, solution, fautes: F.filter(([x], i) => Number.isInteger(Math.round(x * 1e6) / 1e2) && Math.abs(x - v) > 1e-9 && F.findIndex(([y]) => Math.abs(y - x) < 1e-9) === i).map(([x, m]) => ({ a: this._h5_a(x), m })), _v: { k: '5P1.lu', f: 1 } });
const [qui, u, quoi, C, L] = this.randChoice([['Une voiture', 'L', 'd\'essence', [4.5, 5, 5.5, 6, 6.5, 7, 8], [50, 150, 200, 250, 300, 350, 400, 450, 600]], ['Une voiture', 'L', 'd\'essence', [4.5, 5, 5.5, 6, 6.5, 7, 8], [50, 150, 200, 250, 300, 350, 400, 450, 600]], ['Un camion', 'L', 'de gazole', [26, 28, 30, 32], [50, 150, 250, 300, 400, 500, 600]], ['Une moto', 'L', 'd\'essence', [4, 5, 6], [50, 150, 200, 250, 300]], ['Une voiture électrique', 'kWh', 'd\'électricité', [14, 15, 16, 18], [50, 150, 200, 250, 300]]]);
const c = this.randChoice(C), inv = this.randInt(0, 2) === 0, D = this.randChoice(inv ? L.slice(1) : L), v = c * D / 100, k = D / 100, T = 'Consommation de carburant', debut = `${qui} consomme en moyenne $${N(c)}$ ${u} ${quoi} pour $100$ km.`;
if (inv) return fin(T, D, `${debut} ${qui === 'Un camion' ? 'Il' : 'Elle'} a consommé $${N(v)}$ ${u} depuis le départ.\n**Combien de kilomètres ${qui === 'Un camion' ? 'a-t-il' : 'a-t-elle'} parcourus ?**`, `Combien de fois $${N(c)}$ ${u} y a-t-il dans la quantité consommée ?`, `Calcule $${N(v)} \\div ${N(c)}$ : c'est le nombre de fois $100$ km parcourus.`,
`La quantité consommée est $${N(v)} \\div ${N(c)} = ${N(k)}$ fois celle qui correspond à $100$ km.\nLa distance est donc $${N(k)} \\times 100 = ${D}$ km.`, [[k, `C'est le nombre de fois $${N(c)}$ ${u}. Combien de kilomètres cela fait-il ?`], [v * 100, `Tu as compté $100$ km pour chaque ${u === 'L' ? 'litre' : 'kWh'}. Relis la consommation moyenne.`], [100 + v - c, 'Tu as ajouté le même nombre aux deux grandeurs. Ici, on les multiplie ou on les divise par le même nombre.']]);
return fin(T, v, `${debut}\n**Quelle quantité ${quoi} (en ${u}) faut-il pour un trajet de $${D}$ km ?**`, 'Cherche par combien il faut multiplier $100$ km pour obtenir la distance du trajet. La consommation est multipliée par le même nombre.', `Le trajet représente $${D} \\div 100 = ${N(k)}$ fois $100$ km. Que devient alors la consommation ?`,
`Le trajet représente $${D} \\div 100 = ${N(k)}$ fois $100$ km.\nLa consommation est proportionnelle à la distance : $${N(c)} \\times ${N(k)} = ${N(v)}$ ${u}.`, [[c * D, `$${N(c)}$ ${u}, c'est pour $100$ km, pas pour $1$ km. Combien de fois $100$ km le trajet contient-il ?`], [c + D - 100, 'Tu as ajouté des kilomètres à une consommation. Ici, on multiplie les deux grandeurs par le même nombre.'], [c, 'C\'est la consommation pour $100$ km. Le trajet n\'a pas cette longueur.'], [k, 'C\'est le nombre de fois $100$ km. Il reste à trouver la quantité consommée.'], [k > 1 ? v - c : NaN, 'C\'est ce qu\'il faut au-delà de $100$ km. Compte aussi les $100$ premiers kilomètres.']]);
} else {
const { lieu, ech } = this.randChoice([
{ lieu: "d'une maison", ech: 2 },
{ lieu: "d'un jardin", ech: 2 },
{ lieu: "d'un gymnase", ech: 5 },
{ lieu: "d'un parc", ech: 5 },
{ lieu: "d'un stade", ech: 10 },
{ lieu: "d'un quartier", ech: 10 }
]);
const cm = this.randInt(3, 8);
const distM = cm * ech;
return {
chapterId: '5P1',
tier: 2,
title: "Lecture d'un plan à l'échelle",
statement: `Sur le plan ${lieu}, $1\\text{ cm}$ représente $${ech}\\text{ mètres}$ dans la réalité.\n**Quelle distance réelle en mètres est représentée par une longueur de $${cm}\\text{ cm}$ sur le plan ?**`,
type: "exact",
answer: String(distM),
hint1: "Chaque centimètre du plan représente la même distance réelle : la distance réelle est proportionnelle à la longueur mesurée sur le plan.",
hint2: `Ici, $${cm}$ cm sur le plan représentent $${cm}$ fois la distance représentée par $1$ cm : pose cette multiplication.`,
solution: `$$D_{\\text{réelle}} = ${cm} \\times ${ech} = ${distM}\\text{ m}$$`
};
}
} else if (t === 3) {
const subType = this.randChoice(['pct_quantity', 'pct_discount', 'find_pct', 'pct_increase']);
if (subType === 'pct_quantity') {
let total, p, q2, ins, val;
do {
total = this.randChoice([200, 300, 400, 500, 600, 800]);
p = this.randChoice([10, 20, 25, 30, 40, 50]);
q2 = this.randChoice([10, 20, 25, 50]);
ins = (total * p) / 100;
val = (ins * q2) / 100;
} while (!Number.isInteger(ins) || !Number.isInteger(val) || val < 2);
const sport = this.randChoice(['le handball', 'le basket-ball', 'le badminton', "l'escalade"]);
return {
chapterId: '5P1',
tier: 3,
title: "Pourcentage d'une partie d'un effectif",
statement: `Un collège compte $${total}$ élèves. $${p}\\%$ des élèves sont inscrits à l'association sportive, et $${q2}\\%$ des inscrits pratiquent ${sport}.\n**Combien d'élèves du collège pratiquent ${sport} à l'association sportive ?**`,
type: "exact",
answer: String(val),
hint1: "Calcule d'abord le nombre d'inscrits à l'association sportive (un pourcentage de l'effectif du collège), puis prends le second pourcentage de ce nombre d'inscrits, et non de l'effectif du collège.",
hint2: `Ici, le nombre d'inscrits est $${total} \\times \\frac{${p}}{100}$. Il restera à en prendre $${q2}\\%$.`,
solution: `**Étape 1** : nombre d'inscrits à l'association sportive :\n$$${total} \\times \\frac{${p}}{100} = ${ins}\\text{ élèves}$$\n**Étape 2** : parmi eux, $${q2}\\%$ pratiquent ${sport} :\n$$${ins} \\times \\frac{${q2}}{100} = ${val}\\text{ élèves}$$\n**Conclusion** : $${val}$ élèves pratiquent ${sport} à l'association sportive.`
};
} else if (subType === 'pct_discount') {
const p = this.randChoice([10, 20, 30, 50]);
const prix = this.randChoice([40, 60, 80, 120]);
const remise = (prix * p) / 100;
const nouveauPrix = prix - remise;
return {
chapterId: '5P1',
tier: 3,
title: "Prix soldé après une réduction en pourcentage",
statement: `Un manteau coûte initialement $${prix}$ €. Pendant les soldes, il bénéficie d'une réduction de $${p}\\%$.\n**Quel est le nouveau prix soldé du manteau en euros ?**`,
type: "exact",
answer: String(nouveauPrix),
hint1: "Calcule d'abord le montant de la remise (un pourcentage du prix initial), puis retire-le du prix initial.",
hint2: `Ici, la remise vaut $\\frac{${p}}{100} \\times ${prix}$ €. Il restera à la retirer de $${prix}$ €.`,
solution: `1. Remise : $${prix} \\times \\frac{${p}}{100} = ${remise}$ €.\n2. Nouveau prix :\n$$P = ${prix} - ${remise} = ${nouveauPrix}\\text{ euros}$$`
};
} else if (subType === 'find_pct') {
const items = [
{ num: 12, total: 24, pct: 50 },
{ num: 15, total: 60, pct: 25 },
{ num: 8, total: 40, pct: 20 },
{ num: 6, total: 60, pct: 10 },
{ num: 30, total: 120, pct: 25 },
{ num: 45, total: 90, pct: 50 },
{ num: 18, total: 40, pct: 45 },
{ num: 21, total: 60, pct: 35 },
{ num: 24, total: 80, pct: 30 },
{ num: 48, total: 120, pct: 40 },
{ num: 36, total: 60, pct: 60 },
{ num: 35, total: 50, pct: 70 },
{ num: 9, total: 75, pct: 12 },
{ num: 44, total: 80, pct: 55 },
{ num: 68, total: 80, pct: 85 }
];
const item = this.randChoice(items);
return {
chapterId: '5P1',
tier: 3,
title: "Calculer un pourcentage",
statement: `Dans un club de sport comptant $${item.total}$ adhérents, $${item.num}$ pratiquent l'athlétisme.\n**Quel est le pourcentage d'adhérents pratiquant l'athlétisme ?** (Saisir uniquement le nombre, par exemple 5)`,
type: "exact",
answer: String(item.pct),
hint1: "Calcule la proportion (effectif concerné divisé par l'effectif total), puis exprime-la en pourcentage, c'est-à-dire sur 100.",
hint2: `Ici, la proportion est $\\frac{${item.num}}{${item.total}}$ ; cherche une fraction égale de dénominateur $100$.`,
solution: `$$\\frac{${item.num}}{${item.total}} \\times 100 = ${item.pct}$$\n$${item.pct}\\,\\%$ des adhérents pratiquent l'athlétisme.`
};
} else {
const N = (x) => this._h5_n(x), fin = (title, v, statement, hint1, hint2, solution, F) => ({ chapterId: '5P1', tier: t, title, type: 'exact', statement, answer: this._h5_a(v), hint1, hint2, solution, fautes: F.filter(([x], i) => Number.isInteger(Math.round(x * 1e6) / 1e2) && Math.abs(x - v) > 1e-9 && F.findIndex(([y]) => Math.abs(y - x) < 1e-9) === i).map(([x, m]) => ({ a: this._h5_a(x), m })), _v: { k: '5P1.lu', f: 1 } });
const [L, T, dit, quest, u] = this.randChoice([
[[60, 80, 120, 140, 160, 200, 240, 300], [5, 10, 15, 20, 25], (P) => `Un abonnement coûte $${P}$ € par an. Son tarif augmente`, 'Quel est le nouveau tarif de l\'abonnement (en €) ?', '€'],
[[20, 40, 60, 80], [5, 10, 20, 25, 50], (P) => `Un billet de train coûte $${P}$ €. Pendant les vacances, son prix augmente`, 'Combien coûte-t-il alors (en €) ?', '€'],
[[800, 1200, 1600, 2400, 3000], [5, 10, 15, 20, 25], (P) => `Un village comptait $${N(P)}$ habitants. En dix ans, sa population a augmenté`, 'Combien d\'habitants compte-t-il maintenant ?', 'habitants'],
[[4, 6, 8, 10, 12], [10, 25, 50], (P) => `Un chiot pesait $${P}$ kg. En un mois, sa masse a augmenté`, 'Combien pèse-t-il maintenant (en kg) ?', 'kg'],
[[40, 60, 80, 120, 160], [5, 10, 15, 20, 25, 30], (P) => `Un club comptait $${P}$ adhérents. Cette année, ce nombre a augmenté`, 'Combien d\'adhérents le club compte-t-il maintenant ?', 'adhérents']
]), P = this.randChoice(L), p = this.randChoice(T), v = P * p / 100;
return fin('Calcul après une hausse en pourcentage', P + v, `${dit(P)} de $${p}\\,\\%$.\n**${quest}**`, 'Calcule d\'abord l\'augmentation : c\'est un pourcentage de la valeur de départ. Il restera une opération.', `Ici, l'augmentation vaut $\\frac{${p}}{100} \\times ${N(P)}$. Que faut-il en faire ensuite ?`,
`L'augmentation est $${N(P)} \\times \\frac{${p}}{100} = ${N(v)}$ ${u}.\nOn l'ajoute à la valeur de départ : $${N(P)} + ${N(v)} = ${N(P + v)}$ ${u}.`,
[[v, 'C\'est seulement l\'augmentation. Il reste à trouver la nouvelle valeur.'], [P + p, 'Tu as ajouté le pourcentage directement. C\'est une partie de la valeur de départ : calcule-la d\'abord.'], [P - v, 'Tu as retiré l\'augmentation. Après une hausse, la valeur est plus grande.'], [P + v / 10, 'Vérifie le calcul du pourcentage : la virgule est décalée.'], [P + 10 * v, 'Vérifie le calcul du pourcentage : la virgule est décalée.']]);
}
} else {
const denom = this.randChoice([10000, 20000, 25000, 50000, 100000, 200000]);
let cm, km;
do {
cm = this.randChoice([2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 15, 16, 18, 20, 2.5, 3.5, 4.5, 7.5]);
km = this.roundNum(cm * denom / 100000);
} while (Math.round(km * 100) / 100 !== km || km < 0.5);
const fd = (x) => this.formatDecimal(x);
const T = (x) => this.formatThousands(x);
const realCm = this.roundNum(cm * denom);
const scaleTex = `1 / ${T(denom)}`;
const lieux = this.randChoice(['deux refuges', 'deux villages', 'deux phares', 'deux sommets', 'deux lacs']);
if (Math.random() < 0.4) {
return {
chapterId: '5P1',
tier: 4,
title: "Défi : Distance sur la carte à partir d'une distance réelle",
statement: `Une carte est à l'échelle $${scaleTex}$. Sur le terrain, ${lieux} sont distants de $${fd(km)}\\text{ km}$.\n\n**Quelle distance (en cm) les sépare sur la carte ?**`,
type: "exact",
answer: String(cm),
hint1: "Exprime la distance réelle dans la même unité que la carte (en centimètres), puis utilise l'échelle : une distance sur la carte est obtenue en divisant la distance réelle par le dénominateur de l'échelle.",
hint2: `Ici, $${fd(km)}\\text{ km} = ${fd(km)} \\times 100\\,000\\text{ cm}$. Il restera à diviser par $${T(denom)}$.`,
solution: `1. Distance réelle en centimètres :\n$$${fd(km)} \\times 100\\,000 = ${T(realCm)}\\text{ cm}$$\n2. Distance sur la carte :\n$$d = \\frac{${T(realCm)}}{${T(denom)}} = ${fd(cm)}\\text{ cm}$$`
};
}
return {
chapterId: '5P1',
tier: 4,
title: "Défi : Calcul de distance réelle à partir d'une échelle",
statement: `Sur une carte de randonnée à l'échelle $${scaleTex}$, la distance mesurée à la règle entre ${lieux} est de $d = ${fd(cm)}\\text{ cm}$.\n\n**Quelle est la distance réelle sur le terrain en kilomètres (km) ?**`,
type: "exact",
answer: String(km),
hint1: "Utilise l'échelle pour obtenir la distance réelle dans l'unité de la carte (en centimètres), puis convertis-la en kilomètres.",
hint2: `Ici, la distance réelle en centimètres est $${fd(cm)} \\times ${T(denom)}$. Il restera à convertir : $1\\text{ km} = 100\\,000\\text{ cm}$.`,
solution: `1. Distance en centimètres :\n$$D = ${fd(cm)} \\times ${T(denom)} = ${T(realCm)}\\text{ cm}$$\n2. Conversion en kilomètres :\n$$D = \\frac{${T(realCm)}}{100\\,000} = ${fd(km)}\\text{ km}$$`
};
}
},
_h5_cfg5P1() {
const PROP = "**Proportionnalité** : deux grandeurs sont proportionnelles lorsqu'on obtient les valeurs de l'une en multipliant celles de l'autre par un même nombre, le **coefficient de proportionnalité** (les quotients sont tous égaux).";
const PCT = "**Pourcentage** : prendre $t\\,\\%$ d'une quantité $Q$, c'est calculer $Q \\times \\dfrac{t}{100}$. Une baisse de $t\\,\\%$ : on retire ce montant ; une hausse : on l'ajoute.";
const ECH = "**Échelle** : sur un plan à l'échelle $\\frac{1}{n}$, les distances réelles sont $n$ fois plus grandes que sur le plan (exprimées dans la même unité).";
return {
old: [3, 2, 2, 1],
h1: [
[/valeur de départ/, "Pour remonter de la deuxième ligne à la première, effectue l'opération inverse de la multiplication."],
[/Calculer une valeur dans un tableau/, "Multiplie la valeur de la première ligne par le coefficient."],
[/Reconnaître un tableau/, "Calcule le quotient de chaque nombre de la deuxième ligne par le nombre correspondant de la première, puis compare."],
[/Coefficient de proportionnalité/, "Divise le nombre de la deuxième ligne par celui de la première."],
[/carburant/, "Cherche par combien il faut multiplier la distance de référence pour obtenir la distance du trajet."],
[/plan à l'échelle/, "Chaque centimètre du plan représente la même distance réelle : multiplie."],
[/Quatrième proportionnelle/, "Calcule d'abord le prix d'un kilogramme, puis celui de la quantité demandée."],
[/recette/, "Calcule d'abord la quantité pour une personne."],
[/pourcentage d'une quantité/, "Prendre un pourcentage, c'est multiplier par une fraction de dénominateur 100."],
[/Calculer un pourcentage/, "Calcule la proportion (partie sur total), puis exprime-la sur 100."],
[/réduction/, "Calcule le montant de la remise, puis retire-le du prix de départ."],
[/hausse/, "Calcule le montant de l'augmentation, puis ajoute-le au tarif de départ."],
[/Distance sur la carte/, "Convertis la distance réelle en centimètres, puis divise par le dénominateur de l'échelle."],
[/distance réelle/, "Multiplie la distance sur la carte par le dénominateur de l'échelle, puis convertis en kilomètres."]
],
h2: [
[/pourcentage|réduction|hausse/, PCT],
[/échelle|carte/, ECH]
],
h2def: [PROP, PROP, PCT, ECH],
f: {
1: ['prix_unitaire'],
2: ['tableau_lineaire', 'pourcentage_simple', 'coef_decimal'],
3: ['reconnaitre', 'graphique_lecture', 'tableau_lineaire', 'nuage_plausible'],
4: ['echelle_trouver', 'pourcentage_evolution', 'graphique_coef']
}
};
},
_h5_gen5P1(t, fam) {
const R = (a, b, ex) => this.randInt(a, b, ex), N = x => this._h5_n(x);
const PROP = "**Proportionnalité** : les valeurs d'une grandeur s'obtiennent en multipliant celles de l'autre par un même nombre (le coefficient). On peut aussi additionner deux colonnes ou multiplier une colonne par un nombre.";
const PCT = "**Pourcentage** : prendre $t\\,\\%$ d'une quantité $Q$, c'est calculer $Q \\times \\dfrac{t}{100}$.";
if (fam === 'prix_unitaire') {
const p = R(3, 25) / (Math.random() < 0.5 ? 1 : 2), n = R(3, 9), m = this.randInt(2, 12, [n]);
return this._h5_q({
title: 'Passage à l\'unité',
statement: `$${n}$ livres au même prix coûtent $${N(p * n)}$ €.\n**Combien coûtent $${m}$ de ces livres (en €) ?**`,
answer: this._h5_a(p * m),
hint1: 'Calcule d\'abord le prix d\'un seul livre.',
hint2: "**Passage à l'unité** : quand deux grandeurs sont proportionnelles, on calcule la valeur pour 1, puis on multiplie.",
solution: `**Étape 1** : prix d'un livre : $${N(p * n)} \\div ${n} = ${N(p)}$ €.\n**Étape 2** : $${m} \\times ${N(p)} = ${N(p * m)}$ €.\n**Conclusion** : $${m}$ livres coûtent $${N(p * m)}$ €.`,
_v: { k: '5P1.unit', p, m }
});
}
if (fam === 'tableau_lineaire') {
const k = R(3, 9) / 2, a = 2 * R(1, 5), b = 2 * this.randInt(1, 6, [a / 2]), c = this.randChoice([a + b, 2 * a, a + 2 * b].filter(v => v !== b));
const tab = `| Quantité (kg) | $${a}$ | $${b}$ | $${c}$ |\n|:-:|:-:|:-:|:-:|\n| Prix (€) | $${N(a * k)}$ | $${N(b * k)}$ | $?$ |`;
return this._h5_q({
title: 'Compléter un tableau de proportionnalité',
statement: `Le prix payé est proportionnel à la masse achetée.\n\n${tab}\n\n**Quel nombre doit remplacer le point d'interrogation ?**`,
answer: this._h5_a(c * k),
hint1: `Observe comment $${c}$ s'obtient à partir de $${a}$ et de $${b}$ (somme ? double ?), ou calcule le prix d'un kilogramme.`,
hint2: PROP,
solution: `**Méthode 1** (linéarité) : ${c === a + b ? `$${c} = ${a} + ${b}$, donc le prix est $${N(a * k)} + ${N(b * k)}$` : c === 2 * a ? `$${c} = 2 \\times ${a}$, donc le prix est $2 \\times ${N(a * k)}$` : `$${c} = ${a} + 2 \\times ${b}$, donc le prix est $${N(a * k)} + 2 \\times ${N(b * k)}$`} $= ${N(c * k)}$.\n**Méthode 2** (coefficient) : $${N(a * k)} \\div ${a} = ${N(k)}$ € par kg, et $${c} \\times ${N(k)} = ${N(c * k)}$.\n**Conclusion** : $${N(c * k)}$ €.`,
_v: { k: '5P1.lin', a, ka: a * k, c }
});
}
if (fam === 'pourcentage_simple') {
const t = this.randChoice([10, 20, 25, 50, 75]), Q = R(2, 30) * 20;
return this._h5_q({
title: 'Pourcentage simple (calcul mental)',
statement: `Dans un collège de $${Q}$ élèves, $${t}$ % sont demi-pensionnaires.\n**Combien d'élèves sont demi-pensionnaires ?**`,
answer: this._h5_a(Q * t / 100),
hint1: t === 50 ? 'Prendre la moitié.' : t === 25 ? 'Prendre le quart.' : t === 75 ? 'Prendre trois quarts : le quart, puis trois fois le quart.' : t === 10 ? 'Prendre le dixième.' : 'Prendre le dixième, puis le doubler.',
hint2: PCT,
solution: `$${Q} \\times \\dfrac{${t}}{100} = ${N(Q * t / 100)}$.\n**Conclusion** : $${N(Q * t / 100)}$ élèves sont demi-pensionnaires.`,
_v: { k: '5P1.pct', Q, t }
});
}
if (fam === 'coef_decimal') {
const k = this.randChoice([1.5, 2.5, 0.5, 1.2, 0.8]), x = R(2, 20) * 2, y = this.randInt(2, 20, [x / 2]) * 2;
const [but, base] = k > 1 ? ['farine', 'sucre'] : ['sucre', 'farine'];
return this._h5_q({
title: 'Coefficient de proportionnalité décimal',
statement: `Dans une recette, la masse de ${but} (en g) est proportionnelle à la masse de ${base} : pour $${x * 10}$ g de ${base}, il faut $${N(x * 10 * k)}$ g de ${but}.\n**Quelle masse de ${but} (en g) faut-il pour $${y * 10}$ g de ${base} ?**`,
answer: this._h5_a(y * 10 * k),
hint1: `Calcule le coefficient de proportionnalité (${but} ÷ ${base}), puis applique-le.`,
hint2: "**Coefficient de proportionnalité** : quotient d'une grandeur par l'autre ; il peut être un nombre décimal.",
solution: `**Étape 1** : coefficient : $${N(x * 10 * k)} \\div ${x * 10} = ${N(k)}$.\n**Étape 2** : $${y * 10} \\times ${N(k)} = ${N(y * 10 * k)}$.\n**Conclusion** : il faut $${N(y * 10 * k)}$ g de ${but}.`,
_v: { k: '5P1.coef', x: x * 10, sx: x * 10 * k, y: y * 10 }
});
}
if (fam === 'reconnaitre') {
const k = R(3, 9) / 2, xs = [R(2, 5), R(6, 9), R(10, 14)], prop = Math.random() < 0.5;
const ys = xs.map((x, i) => (!prop && i === 2 ? x * k + this.randChoice([-1, 1]) : x * k));
const tab = `| Durée (h) | ${xs.map(x => `$${x}$`).join(' | ')} |\n|:-:|:-:|:-:|:-:|\n| Prix (€) | ${ys.map(y => `$${N(y)}$`).join(' | ')} |`;
const good = prop ? `Oui, car les quotients prix ÷ durée sont tous égaux à ${this._h5_a(k)}` : 'Non, car les quotients prix ÷ durée ne sont pas tous égaux';
return this._h5_mcq({
title: 'Reconnaître la proportionnalité par les quotients',
statement: `Un parking affiche les tarifs suivants :\n\n${tab}\n\n**Le prix est-il proportionnel à la durée ?**`,
hint1: 'Calcule, pour chaque colonne, le quotient du prix par la durée, puis compare les résultats.',
hint2: `**Reconnaître la proportionnalité** : un tableau est de proportionnalité si et seulement si tous les quotients (2e ligne ÷ 1re ligne) sont égaux. Ici, commence par la première colonne : $${N(ys[0])} \\div ${xs[0]}$.`,
solution: `Quotients : ${xs.map((x, i) => `$${N(ys[i])} \\div ${x} ${Math.abs(ys[i] / x * 100 - Math.round(ys[i] / x * 100)) < 1e-9 ? '=' : '\\approx'} ${N(Math.round(ys[i] / x * 100) / 100)}$`).join(' ; ')}.\n**Conclusion** : ${good.toLowerCase()}.`,
_v: { k: '5P1.rec', xs, ys }
}, good, [prop ? 'Non, car les quotients prix ÷ durée ne sont pas tous égaux' : `Oui, car les quotients prix ÷ durée sont tous égaux à ${this._h5_a(k)}`, 'Oui, car le prix augmente quand la durée augmente', "Non, car il faudrait ajouter le même nombre à chaque durée pour obtenir le prix"]);
}
if (fam === 'nuage_plausible') {
const cas = this.randChoice(['origine', 'decale', 'courbe']);
const CTX = {
origine: [
{ d: "la masse de différents blocs d'un même matériau en fonction de leur volume", x: 'Volume (dm³)', y: 'Masse (kg)' },
{ d: "la distance parcourue par un robot roulant à vitesse constante en fonction de la durée", x: 'Durée (s)', y: 'Distance (m)' },
{ d: "la hauteur d'eau dans un récipient cylindrique vide au départ en fonction du volume versé", x: 'Volume versé (L)', y: "Hauteur d'eau (cm)" }
],
decale: [
{ d: "la longueur d'un ressort en fonction de la masse accrochée", x: 'Masse accrochée (kg)', y: 'Longueur (cm)', e: 'la longueur du ressort à vide' },
{ d: "la hauteur d'eau dans un bassin déjà en partie rempli en fonction de la durée de remplissage", x: 'Durée (min)', y: "Hauteur d'eau (cm)", e: "la hauteur d'eau présente au départ" }
],
courbe: [
{ d: "l'aire de plusieurs carrés en fonction de la longueur de leur côté", x: 'Côté (cm)', y: 'Aire (cm²)', a: 1, yMax: 100, gy: 10 },
{ d: "la distance de freinage d'un vélo en fonction de sa vitesse", x: 'Vitesse (m/s)', y: 'Distance (m)', a: 0.1, yMax: 10, gy: 1 }
]
}[cas];
const c = this.randChoice(CTX);
let xs;
do { xs = this.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, 6).sort((p, q) => p - q); } while (xs[0] > 3 || xs[5] < 8);
const bruit = u => this.randChoice([-0.3, -0.15, 0, 0.15, 0.3]) * u;
const k = R(2, 5), kd = R(1, 3), b = kd * R(4, 6);
let pts, yMax, gy;
if (cas === 'origine') { yMax = k * 10; gy = k; pts = xs.map(x => [x, Math.max(0.1, k * x + bruit(k))]); }
else if (cas === 'decale') { yMax = kd * 16; gy = kd * 2; pts = xs.map(x => [x, b + kd * x + bruit(kd)]); }
else { yMax = c.yMax; gy = c.gy; pts = xs.map(x => [x, Math.max(c.a * x * x * (1 + bruit(0.15)), 0.05)]); }
pts = pts.map(([x, y]) => [x, Math.min(y, yMax)]);
const fig = this._h5_curve(pts, 1, gy, c.x, c.y, 10, yMax, true);
const OK = "Oui : les points sont pratiquement alignés avec l'origine du repère";
const DEC = "Non : les points sont pratiquement alignés, mais sur une droite qui ne passe pas par l'origine";
const PAS = 'Non : les points ne sont pas alignés';
const FAUX = "Oui : il suffit que les deux grandeurs augmentent en même temps";
const good = { origine: OK, decale: DEC, courbe: PAS }[cas];
const sol = {
origine: `Les points sont pratiquement alignés (les petits écarts s'expliquent par la précision des mesures) et la droite qui les approche passe par l'origine du repère.\n**Conclusion** : il est plausible que ces deux grandeurs soient proportionnelles.`,
decale: `Les points sont pratiquement alignés, mais la droite qui les approche coupe l'axe vertical nettement au-dessus de $0$, vers $${N(b)}$ : c'est ${c.e || ''}.\n**Conclusion** : ces deux grandeurs ne sont pas proportionnelles.`,
courbe: `Les points ne sont pas alignés : ils dessinent une courbe qui monte de plus en plus vite.\n**Conclusion** : ces deux grandeurs ne sont pas proportionnelles.`
}[cas];
return this._h5_mcq({
title: 'Nuage de points : la proportionnalité est-elle plausible ?',
statement: `On a mesuré ${c.d}. Chaque point du nuage ci-dessous représente une mesure.\n**Ces mesures permettent-elles de penser que les deux grandeurs sont proportionnelles ?**\n${fig}`,
hint1: "Regarde d'abord si les points sont à peu près alignés, puis si la droite qui les approche passe par l'origine du repère.",
hint2: `Pose ta règle sur les points d'abscisses $${xs[0]}$ et $${xs[5]}$ : les autres points sont-ils tout près de la règle ? Si oui, prolonge-la jusqu'à l'axe vertical et regarde où elle le coupe.`,
solution: sol,
_v: { k: '5P1.nuage', cas, xs, kk: cas === 'origine' ? k : kd, b: cas === 'decale' ? b : 0, c: c.x }
}, good, [OK, DEC, PAS, FAUX].filter(o => o !== good));
}
if (fam === 'graphique_lecture' || fam === 'graphique_coef') {
const k = this.randChoice([2, 3, 4, 5, 6, 8]), xMax = 10, x = R(2, 9), xo = R(12, 30);
const fig = this._h5_curve([[0, 0], [xMax, k * xMax]], 1, k, 'Volume (L)', 'Prix (€)', xMax, k * xMax);
if (fam === 'graphique_lecture') return this._h5_q({
title: 'Lire un graphique de proportionnalité',
statement: `Le graphique représente le prix d'un jus de fruits en fonction de son volume.\n**Quel est le prix (en €) de $${x}$ L de ce jus ?**\n${fig}`,
answer: String(k * x),
hint1: 'Place-toi sur l\'axe horizontal à la valeur du volume, monte jusqu\'à la droite, puis lis la valeur sur l\'axe vertical.',
hint2: `**Graphique et proportionnalité** : deux grandeurs sont proportionnelles lorsque leur représentation graphique est une **droite passant par l'origine**. Ici, cherche le point de cette droite d'abscisse $${x}$ et lis son ordonnée.`,
solution: `En partant de $${x}$ sur l'axe des volumes, on rejoint la droite puis on lit $${k * x}$ sur l'axe des prix.\n**Conclusion** : $${x}$ L coûtent $${k * x}$ €.`,
_v: { k: '5P1.gr', kk: k, x }
});
return this._h5_q({
title: 'Défi : au-delà du graphique',
statement: `Le graphique représente le prix d'un jus de fruits en fonction de son volume.\n**Quel est le prix (en €) de $${xo}$ L de ce jus ?** (la valeur n'est pas lisible directement)\n${fig}`,
answer: String(k * xo),
hint1: 'La droite passe par l\'origine : la situation est proportionnelle. Lis un point de la droite pour trouver le coefficient de proportionnalité.',
hint2: "**Graphique et proportionnalité** : une droite passant par l'origine représente une situation de proportionnalité ; le coefficient est le quotient « ordonnée ÷ abscisse » d'un point de la droite.",
solution: `**Étape 1** : la droite passe par l'origine et par le point $(${xMax} ; ${k * xMax})$ : coefficient $= ${k * xMax} \\div ${xMax} = ${k}$ € par litre.\n**Étape 2** : $${xo} \\times ${k} = ${k * xo}$.\n**Conclusion** : $${xo}$ L coûtent $${k * xo}$ €.`,
_v: { k: '5P1.gr', kk: k, x: xo }
});
}
if (fam === 'echelle_trouver') {
const n = this.randChoice([1000, 2000, 5000, 10000, 25000, 50000, 100000]), d = R(2, 15), D = d * n;
return this._h5_q({
title: 'Défi : retrouver l\'échelle',
statement: `${D < 200000 ? 'Sur un plan, deux arbres' : 'Sur une carte, deux villages'} sont distants de $${d}$ cm. En réalité, ils sont distants de $${N(D / 100000)}$ km.\nL'échelle ${D < 200000 ? 'du plan' : 'de la carte'} s'écrit $\\frac{1}{n}$. **Quelle est la valeur de $n$ ?**`,
answer: String(n),
hint1: 'Exprime la distance réelle en centimètres, puis cherche combien de fois elle contient la distance sur la carte.',
hint2: "**Échelle** $=\\dfrac{\\text{distance sur la carte}}{\\text{distance réelle}}$, les deux distances étant exprimées **dans la même unité**. $1\\text{ km} = 100\\,000\\text{ cm}$.",
solution: `**Étape 1** : $${N(D / 100000)}\\text{ km} = ${N(D)}\\text{ cm}$.\n**Étape 2** : $\\dfrac{${d}}{${N(D)}} = \\dfrac{1}{${N(n)}}$ (car $${N(D)} \\div ${d} = ${N(n)}$).\n**Conclusion** : $n = ${N(n)}$.`,
_v: { k: '5P1.ech', d, D }
});
}
if (fam === 'pourcentage_evolution') {
const P0 = this.randChoice([20, 30, 40, 50, 60, 70, 80, 90, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200]), t = this.randChoice([10, 15, 20, 25, 30, 40]), down = Math.random() < 0.6, P1 = P0 * (down ? 100 - t : 100 + t) / 100;
return this._h5_q({
title: 'Défi : retrouver un pourcentage',
statement: `Le prix d'un article passe de $${P0}$ € à $${N(P1)}$ €.\n**De quel pourcentage a-t-il ${down ? 'baissé' : 'augmenté'} ?** (donner le nombre)`,
answer: String(t),
hint1: `Calcule d'abord la variation du prix en euros, puis exprime-la en proportion du prix de départ.`,
hint2: "**Pourcentage d'évolution** : $t = \\dfrac{\\text{variation}}{\\text{valeur de départ}} \\times 100$.",
solution: `**Étape 1** : variation : $${down ? `${P0} - ${N(P1)}` : `${N(P1)} - ${P0}`} = ${N(Math.abs(P1 - P0))}$ €.\n**Étape 2** : $\\dfrac{${N(Math.abs(P1 - P0))}}{${P0}} \\times 100 = ${t}$.\n**Conclusion** : le prix a ${down ? 'baissé' : 'augmenté'} de $${t}$ %.`,
_v: { k: '5P1.evo', P0, P1 }
});
}
return this._h5_gen5P1(t, 'prix_unitaire');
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
erreur_5P1() {
const k = pick([1.5, 2.5, 3, 4]), a = 2 * rnd(1, 4), d = 2 * rnd(1, 3), b = a + d, cas = Math.random();
if (cas < 0.3) {
const m = pick(a === 2 ? [3, 4, 5] : [2, 3]), u = k * 10, g = a * u, c = a * m;
return {
type: 'relations', sujet: 'coefficient de proportionnalité', intro: `Une recette pour $${a}$ personnes demande $${dec(g)}$ g de sucre. ${nom()} l'adapte pour $${c}$ personnes.`, fausse: 1,
lignes: [{ t: `De $${a}$ à $${c}$ personnes, on multiplie par $${c - a}$.`, c: `${a}*${c - a} = ${c}` }, { t: `On calcule $${dec(g)} \\times ${c - a} = ${dec(g * (c - a))}$.`, c: `${g}*${c - a} = ${g * (c - a)}` }, { t: `Il faut $${dec(g * (c - a))}$ g de sucre.`, c: `${g * (c - a)} = ${g * m}` }],
pourquoi: `$${c - a}$ est le nombre de personnes **en plus**. Or $${c} \\div ${a} = ${m}$ : on multiplie par $${m}$.`,
correction: `$${dec(g)} \\times ${m} = ${dec(g * m)}$ g.`,
demande: `Combien de grammes de sucre faut-il pour $${c}$ personnes ?`, reponse: g * m, cible: `${c}*${u}`,
indice: 'Vérifie chaque calcul, et ce qu\'il représente.', indice2: `Par quel nombre faut-il multiplier $${a}$ pour obtenir $${c}$ ?`
};
}
if (cas < 0.65) {
const e = pick([2, 3, 4, 5].filter((x) => x !== a)), u = k * 10, g = a * u, c = a + e;
return {
type: 'relations', sujet: 'coefficient de proportionnalité', intro: `Une recette pour $${a}$ personnes demande $${dec(g)}$ g de sucre. ${nom()} l'adapte pour $${c}$ personnes.`, fausse: 3,
lignes: [{ t: `Pour une personne, il faut $${dec(g)} \\div ${a} = ${dec(u)}$ g.`, c: `${g}/${a} = ${u}` }, { t: `Pour les $${e}$ personnes de plus, il faut $${e} \\times ${dec(u)} = ${dec(e * u)}$ g.`, c: `${e}*${u} = ${e * u}` }, { t: `En tout, il faut $${dec(e * u)}$ g de sucre.`, c: `${e * u} = ${c * u}` }],
pourquoi: `$${dec(e * u)}$ g, c'est seulement pour les $${e}$ personnes de plus. Il faut aussi compter les $${a}$ premières.`,
correction: `$${dec(g)} + ${dec(e * u)} = ${dec(c * u)}$ g.`,
demande: `Combien de grammes de sucre faut-il pour $${c}$ personnes ?`, reponse: c * u, cible: `${c}*${u}`,
indice: 'Demande-toi pour combien de personnes chaque quantité est calculée.', indice2: 'Les quantités sont proportionnelles au nombre de personnes.'
};
}
return {
type: 'relations', sujet: 'coefficient de proportionnalité', intro: `Une recette pour $${a}$ personnes demande $${dec(a * k * 10)}$ g de sucre. ${nom()} l'adapte pour $${b}$ personnes.`, fausse: 2,
lignes: [{ t: `Il y a $${d}$ personnes de plus.`, c: `${b}-${a} = ${d}` }, { t: `Il faut donc $${d}$ g de sucre de plus.`, c: `${d} = ${d * k * 10}` }, { t: `Il faut $${dec(a * k * 10 + d)}$ g de sucre.`, c: `${a * k * 10 + d} = ${b * k * 10}` }],
pourquoi: `Chaque personne en plus demande sa **part** de sucre, $${dec(a * k * 10)} \\div ${a} = ${dec(k * 10)}$ g.`,
correction: `$${b} \\times ${dec(k * 10)} = ${dec(b * k * 10)}$ g.`,
demande: `Combien de grammes de sucre faut-il pour $${b}$ personnes ?`, reponse: b * k * 10, cible: `${b}*${k * 10}`,
indice: 'Quelle quantité faut-il pour une personne ?', indice2: 'Les quantités sont proportionnelles au nombre de personnes.'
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
const prenoms = G.atelier.prenoms;
const nb = G.atelier.nb;
const frac = G.atelier.frac;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const tableau = G.atelier.tableau;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const repere = G.atelierFigures.repere;
const bande = G.atelierFigures.bande;
const net = (x) => Math.round(x * 1e6) / 1e6;
const eur = (x) => (Number.isInteger(net(x)) ? nb(net(x)) : nb(Math.trunc(net(x))) + '{,}' + net(x).toFixed(2).split('.')[1]);
const deux = (x) => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;
const AJOUT = 'Tu as ajouté le même écart aux deux grandeurs. Quand elles sont proportionnelles, on multiplie : « deux fois plus » d\'un côté donne « deux fois plus » de l\'autre.';
const regle = (haut, bas, h, b) => {
const u = 264 / (h.length - 1), dire = (l) => l.map((t) => (t === '' ? 'sans nombre' : t)).join(' ; '); let s = '';
h.forEach((t, i) => { s += L(i * u, 8, i * u, 26, { c: C.gris, w: 1.2, d: '3 3' }); });
[[0, h, -12, haut, -34, C.bleu], [34, b, 24, bas, 82, C.orange]].forEach(([y, l, dy, titre, ty, c]) => {
s += L(-6, y, 276, y, { w: 2, c }) + T(-6, ty, titre, { a: 'start', t: 13, c });
l.forEach((t, i) => { s += L(i * u, y - 6, i * u, y + 6, { w: 1.8, c }) + (t === '' ? '' : T(i * u, y + dy, t, { t: t === '?' ? 17 : 14, g: t === '?' ? 700 : 400 })); });
});
return fig(`Double règle, graduations régulières qui se correspondent. En haut, ${haut} : ${dire(h)}. En bas, ${bas} : ${dire(b)}.`, s);
};
const PROP = [
['le nombre de tickets et le prix payé, tous les tickets étant au même prix', 'Deux fois plus de tickets coûtent deux fois plus cher.'],
['la durée et la distance parcourue, à vitesse constante', 'En deux fois plus de temps, on va deux fois plus loin.'],
['le côté d\'un carré et son périmètre', 'Le périmètre s\'obtient toujours en multipliant le côté par le même nombre.'],
['le nombre de crêpes et la masse de farine, avec une même recette', 'Deux fois plus de crêpes demandent deux fois plus de farine.'],
['une longueur sur un plan et la longueur réelle', 'Une longueur deux fois plus grande sur le plan est deux fois plus grande en réalité.'],
['la durée et le volume d\'eau versé par un robinet au débit constant', 'En deux fois plus de temps, il coule deux fois plus d\'eau.'],
['le nombre de vélos et le nombre de roues', 'Chaque vélo apporte le même nombre de roues.'],
['le nombre de pièces de 2 € et leur masse totale', 'Chaque pièce ajoute la même masse, en partant de zéro.']
];
const NON = [
['l\'âge d\'un enfant et sa taille', 'À dix ans, on ne mesure pas deux fois plus qu\'à cinq ans.'],
['la distance et le prix en taxi, avec une prise en charge à payer au départ', 'La somme payée au départ reste la même, quelle que soit la distance.'],
['le côté d\'un carré et son aire', 'Essaie avec des côtés de $2$ cm et de $4$ cm : l\'aire est-elle seulement doublée ?'],
['le nombre d\'entrées et le prix total, avec une carte de membre à acheter', 'La carte se paie une seule fois : le double d\'entrées ne coûte pas le double.'],
['l\'âge d\'une personne et sa pointure', 'La pointure ne double pas quand l\'âge double, et elle finit par ne plus changer.'],
['l\'heure de la journée et la température dehors', 'La température monte, puis redescend : elle n\'est pas toujours multipliée par un même nombre.'],
['la durée depuis l\'allumage et la hauteur d\'une bougie', 'Quand la durée double, la hauteur de la bougie diminue : elle ne double pas.'],
['le volume d\'eau dans un seau et la masse du seau plein d\'eau, seau compris', 'Même vide, le seau a une masse : on ne part pas de zéro.']
];
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_5P1(q, o) {
if (q.fautes && q._v && q._v.f) return [];
const S = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]*>/g, ''), N = o.nombres(S), d = (x) => o.decimal(net(x), 4), rep0 = Number(String(q.answer).replace(',', '.'));
switch (q.title) {
case 'Calculer une valeur dans un tableau de proportionnalité': {
const [k, x0, x, y0] = N;
return [{ a: d(y0), m: 'C\'est la valeur de l\'autre colonne. Utilise le nombre écrit au-dessus du point d\'interrogation.' }, { a: d(y0 + x - x0), m: AJOUT }, { a: d(x + k), m: 'Tu as ajouté le coefficient. Un coefficient se multiplie.' }];
}
case 'Retrouver la valeur de départ dans un tableau': {
const [k, x0, y0, y] = N;
return [{ a: d(y * k), m: 'Tu as multiplié par le coefficient. Ici, on remonte de la deuxième ligne à la première : c\'est l\'opération inverse.' }, { a: d(x0 + y - y0), m: AJOUT }, { a: d(y - k), m: 'Tu as soustrait le coefficient. Le contraire de « multiplier », c\'est « diviser ».' }];
}
case 'Coefficient de proportionnalité': {
const n = N.length / 2, [x, y] = [N[0], N[n]];
return [{ a: N.slice(0, n).map((v, i) => d(N[n + i] - v)), m: 'Tu as calculé une différence. Le coefficient est le nombre par lequel on **multiplie** la première ligne.' }, { a: d(x * y), m: 'Tu as multiplié les deux nombres de la colonne. Cherche plutôt : premier nombre fois combien donne le second ?' }, { a: o.fraction(x, y), m: 'Tu as divisé dans l\'autre sens. On passe de la première ligne à la deuxième.' }];
}
case 'Passage à l\'unité': case 'Quatrième proportionnelle dans un tableau': case 'Quatrième proportionnelle': case 'Adaptation d\'une recette (Proportionnalité)': {
const [n, t, m] = N;
return [{ a: d(t / n), m: 'C\'est la valeur pour une seule unité. Il reste à multiplier par la quantité demandée.' }, { a: d(t + m - n), m: AJOUT }, { a: d(t * m), m: `Tu as multiplié $${nb(t)}$ par $${m}$, mais $${nb(t)}$ correspond déjà à $${n}$ unités. Cherche d'abord la valeur pour une seule.` }];
}
case 'Coefficient de proportionnalité décimal': {
const [x, y, z] = N;
return [{ a: d(y + z - x), m: AJOUT }, { a: o.decimal(z * x / y, 2), m: 'Tu as utilisé le coefficient à l\'envers. Quel ingrédient connais-tu, et lequel cherches-tu ?' }, { a: d(y / x), m: 'C\'est le coefficient. Il reste à l\'appliquer à la quantité demandée.' }];
}
case 'Compléter un tableau de proportionnalité': {
const [a, b, c, u, v] = N;
return [...(c === a + b ? [] : [{ a: d(u + v), m: 'C\'est la somme des deux prix. La somme des deux masses donne-t-elle bien la masse demandée ?' }]), ...(c === 2 * b ? [] : [{ a: d(2 * v), m: 'C\'est le double du deuxième prix. Le double de la deuxième masse donne-t-il bien la masse demandée ?' }]), { a: d(u / a), m: 'C\'est le prix d\'un kilogramme. Il reste à multiplier par la masse demandée.' }, { a: [d(u + c - a), d(v + c - b)], m: AJOUT }];
}
case 'Pourcentage simple (calcul mental)': case 'Calcul d\'un pourcentage d\'une quantité': {
const [Q, t] = N;
return [...(Q === 100 ? [] : [{ a: d(t), m: 'Un pourcentage n\'est pas un nombre d\'élèves : c\'est un nombre d\'élèves **pour cent** élèves.' }]), ...(t === 50 ? [] : [{ a: d(Q - Q * t / 100), m: 'C\'est le nombre des autres élèves. Relis la question.' }]), { a: d(Q - t), m: 'Tu as soustrait le pourcentage. Un pourcentage est une partie de l\'effectif : on multiplie, puis on divise par cent.' }, ...(t === 10 ? [] : [{ a: o.decimal(Q / t, 2), m: 'Tu as divisé par le pourcentage. On divise par cent, puis on multiplie par le pourcentage.' }])];
}
case 'Consommation de carburant': {
const [c, , D] = N;
return [{ a: d(c + D - 100), m: AJOUT }, { a: d(c * D), m: `$${c}$ L, c'est pour $100$ km, pas pour $1$ km. Combien de fois $100$ km le trajet contient-il ?` }, ...(D === 200 ? [] : [{ a: d(c * D / 100 - c), m: 'C\'est ce que consomme la partie du trajet au-delà de $100$ km. Compte aussi les $100$ premiers kilomètres.' }]), { a: d(c), m: 'C\'est la consommation pour $100$ km. Le trajet est plus long.' }];
}
case 'Lecture d\'un plan à l\'échelle': {
const [, e, c] = N;
return [{ a: d(e + c), m: 'Tu as additionné. Chaque centimètre du plan représente la même distance : on la compte plusieurs fois.' }, { a: [d(c / e), o.fraction(c, e)], m: 'Tu as divisé. En réalité, la distance est plus grande que sur le plan.' }, { a: d(c * e * 100), m: 'C\'est la distance en centimètres. On la demande en mètres.' }];
}
case 'Trouver l\'erreur : coefficient de proportionnalité':
return [{ a: ['1', '2', '3'].filter((x) => x !== String(q.answer)), m: 'Refais toi-même le calcul de chaque ligne, depuis la première. On cherche la première qui ne dit pas la vérité.' }];
case 'Corriger l\'erreur : coefficient de proportionnalité': {
const [a, g, b] = N;
return [{ a: d(N[N.length - 2]), m: 'C\'est le résultat du travail qui contient l\'erreur. Cherche d\'abord la masse de sucre pour une personne.' }, { a: d(g / a), m: 'C\'est la part d\'une seule personne. Il reste à multiplier.' }, { a: d(g * b), m: `Tu as multiplié $${nb(g)}$ g par $${b}$, mais $${nb(g)}$ g suffisent déjà pour $${a}$ personnes.` }];
}
case 'Calculer un pourcentage': {
const [t, n] = N;
return [{ a: d(n / t), m: 'La proportion est juste, sous forme décimale. Pour un pourcentage, écris-la avec un dénominateur $100$.' }, { a: d(n), m: 'C\'est le nombre d\'adhérents, pas le pourcentage : le club n\'a pas exactement $100$ adhérents.' }, ...(t === 2 * n ? [] : [{ a: d(100 - n / t * 100), m: 'C\'est le pourcentage des autres adhérents. Relis la question.' }]), ...(t === 10 * n ? [] : [{ a: o.decimal(t / n, 2), m: 'Tu as divisé le total par la partie. C\'est la partie que l\'on compare au total.' }])];
}
case 'Calcul après une hausse en pourcentage': case 'Prix soldé après une réduction en pourcentage': {
const [P, p] = N, s = /hausse/.test(q.title) ? 1 : -1, v = P * p / 100;
return [...(p === 50 && s < 0 ? [] : [{ a: d(v), m: 'C\'est seulement le montant du changement. Il reste à trouver le nouveau prix.' }]), ...(P === 100 ? [] : [{ a: d(P + s * p), m: 'Tu as ajouté ou retiré le pourcentage comme si c\'étaient des euros. C\'est une partie du prix : calcule-la d\'abord.' }]), ...(p === 50 && s > 0 ? [] : [{ a: d(P - s * v), m: s > 0 ? 'Tu as retiré le montant. Le tarif augmente : le nouveau prix est plus grand.' : 'Tu as ajouté le montant. Une réduction fait baisser le prix.' }])];
}
case 'Pourcentage d\'une partie d\'un effectif': {
const [t, p, r] = N;
return [{ a: d(t * p / 100), m: 'C\'est le nombre d\'inscrits à l\'association sportive. Il faut encore en prendre une partie.' }, { a: d(t * r / 100), m: 'Tu as calculé le deuxième pourcentage sur tout le collège. Il porte seulement sur les inscrits.' }, { a: d(t * (p + r) / 100), m: 'Tu as additionné les deux pourcentages. Ils ne portent pas sur la même quantité.' }];
}
case 'Lire un graphique de proportionnalité': {
const x = N[0], k = rep0 / x;
return [{ a: d(x), m: 'C\'est la valeur de départ, sur l\'axe horizontal. Monte jusqu\'à la droite, puis lis sur l\'axe vertical.' }, { a: d(k), m: 'C\'est la valeur pour $1$ L. On la demande pour un autre volume.' }, { a: x > 2 ? [d(rep0 + k), d(rep0 - k)] : d(rep0 + k), m: 'Tu es à une graduation près. Suis bien les lignes du quadrillage avec le doigt.' }];
}
case 'Défi : au-delà du graphique': {
const x = N[0], k = rep0 / x;
return [{ a: d(k), m: 'C\'est la valeur pour $1$ L, donc le coefficient. Il reste à l\'utiliser.' }, { a: d(10 * k), m: 'C\'est la plus grande valeur du graphique, pour $10$ L. Le volume demandé est plus grand.' }, { a: d(10 * k + x - 10), m: AJOUT }, { a: d(x), m: 'C\'est le volume donné dans l\'énoncé. Cherche d\'abord la valeur pour $1$ L.' }];
}
case 'Reconnaître un tableau de proportionnalité':
return [{ a: /^Oui/, m: 'Deux lignes qui augmentent ensemble ne suffisent pas. Refais les deux divisions, une par colonne, et compare les résultats.' }, { a: /^Non/, m: 'Refais les deux divisions, une par colonne : on compare les quotients, pas les écarts entre les nombres.' }];
case 'Reconnaître la proportionnalité par les quotients':
return [{ a: /augmente/, m: 'Le prix d\'un taxi augmente aussi avec la distance, sans être proportionnel. Ce sont les quotients qui décident.' }, { a: /ajouter/, m: 'Dans une situation de proportionnalité, on multiplie toujours par le même nombre. On n\'ajoute pas.' }, { a: /^Oui, car les quotients/, m: 'Calcule les trois quotients, sans oublier la dernière colonne.' }, { a: /ne sont pas tous égaux/, m: 'Refais les trois divisions, prix ÷ durée, avec soin.' }];
case 'Nuage de points : la proportionnalité est-elle plausible ?':
return [{ a: /en même temps/, m: 'Augmenter ensemble ne suffit pas. Regarde si les points sont presque alignés, et avec quel point du repère.' }, { a: /qui ne passe pas/, m: 'Vérifie deux choses avec une règle : les points sont-ils presque alignés ? Et où leur droite coupe-t-elle l\'axe vertical ?' }, { a: /ne sont pas alignés/, m: 'Pose une règle sur les points. Avec des mesures, un petit écart est normal : on cherche s\'ils sont presque alignés.' }, { a: /^Oui : les points/, m: 'Prolonge le nuage vers la gauche, jusqu\'à l\'axe vertical. Vérifie aussi avec une règle que les points ne dessinent pas une courbe.' }];
case 'Défi : Calcul de distance réelle à partir d\'une échelle': case 'Défi : Calcul de distance réelle sur carte à l\'échelle': {
const [, n, c] = N, D = n * c;
return [{ a: d(D), m: 'C\'est la distance réelle en centimètres. Il reste à la convertir en kilomètres.' }, { a: d(D / 100), m: 'C\'est la distance réelle en mètres. Il reste à la convertir en kilomètres.' }, { a: [d(D / 1000), d(D / 10000), d(D / 1e6)], m: 'Le calcul avec l\'échelle semble juste, mais pas la conversion : $1$ km $= 1\\,000$ m et $1$ m $= 100$ cm.' }, { a: [o.decimal(n / c, 3), o.decimal(n / c / 1e5, 3)], m: 'Tu as divisé. De la carte à la réalité, les longueurs sont multipliées.' }];
}
case 'Défi : Distance sur la carte à partir d\'une distance réelle': {
const [, n, k] = N;
return [{ a: d(k * 1e5), m: 'C\'est la distance réelle en centimètres. Il reste à utiliser l\'échelle.' }, { a: [d(rep0 / 10), d(rep0 / 100), d(rep0 * 10)], m: 'L\'idée est bonne, mais vérifie la conversion : passe des kilomètres aux mètres, puis des mètres aux centimètres.' }, { a: d(k * n), m: 'Tu as multiplié. De la réalité à la carte, les longueurs sont divisées.' }];
}
case 'Défi : retrouver l\'échelle': {
const [c, D] = N;
return [{ a: d(D * 1e5), m: 'C\'est la distance réelle en centimètres. Combien de centimètres réels un seul centimètre de la carte représente-t-il ?' }, { a: [d(rep0 / 10), d(rep0 / 100), ...(c === 10 ? [] : [d(rep0 * 10)])], m: 'L\'idée est bonne, mais vérifie la conversion : passe des kilomètres aux mètres, puis des mètres aux centimètres.' }, { a: o.decimal(D / c, 6), m: 'Les deux distances ne sont pas dans la même unité. Convertis d\'abord les kilomètres en centimètres.' }];
}
case 'Défi : retrouver un pourcentage': {
const [P, Q] = N, v = Math.abs(P - Q);
return [{ a: d(v), m: 'C\'est la variation en euros. Il faut la comparer au prix de départ.' }, { a: [o.decimal(v / Q * 100, 0), o.decimal(v / Q * 100, 1), o.decimal(v / Q * 100, 2)], m: 'Tu as comparé la variation au nouveau prix. On la compare toujours au prix de départ.' }, { a: d(Q / P * 100), m: 'C\'est le nouveau prix, en pourcentage de l\'ancien. On demande seulement la variation.' }, { a: d(v / P), m: 'La proportion est juste, sous forme décimale. Écris-la en pourcentage.' }];
}
default: return [];
}
},
familles_5P1() {
return {
1: [
() => {
const X = pick([
['Au marché, le prix des cerises est proportionnel à la masse.', 'Masse (kg)', 'Prix (€)', [1, 2], [5, 6, 7, 8, 9]],
['Le volume d\'eau versé par ce robinet est proportionnel à la durée.', 'Durée (min)', 'Volume (L)', [2, 3, 5], [7, 8, 9, 12]],
['La surface peinte est proportionnelle au volume de peinture.', 'Volume (L)', 'Surface (m²)', [1, 2, 3], [8, 9, 11, 12]],
['Le prix du tissu est proportionnel à la longueur.', 'Longueur (m)', 'Prix (€)', [1, 2, 4], [6, 7, 9, 11]],
['Pour un concert, le prix payé est proportionnel au nombre de places.', 'Places', 'Prix (€)', [2, 3], [12, 14, 15, 18]]
]);
const a = pick(X[3]), b = a * pick(X[4]), n = rnd(4, 5), [i, j] = cherche(() => [rnd(1, n), rnd(1, n)], ([x, y]) => x !== y && x + y > 3);
const h = Array.from({ length: n + 1 }, (_, k) => String(a * k)), bas = h.map((_, k) => (k === 0 ? '0' : k === i ? String(b * i) : k === j ? '?' : ''));
return exo({
title: 'Lire une double règle', skill: 'Calculer une valeur manquante par linéarité',
statement: `${X[0]} Sur cette double règle, chaque valeur du haut correspond à la valeur juste en dessous.${regle(X[1], X[2], h, bas)}Quel nombre faut-il écrire à la place du point d'interrogation ?`, answer: String(b * j),
hint1: 'En bas, tous les intervalles entre deux graduations ont la même valeur. Laquelle ?',
hint2: i === 1 ? `Sous $${a}$, on lit $${b}$. Sous $${a * j}$, c'est $${j}$ fois plus.` : `De $0$ à $${b * i}$, on avance de $${i}$ intervalles : chacun vaut $${b * i} \\div ${i}$.`,
solution: `${i === 1 ? `Un intervalle vaut $${b}$.` : `De $0$ à $${b * i}$, on avance de $${i}$ intervalles. Chacun vaut $${b * i} \\div ${i} = ${b}$.`}\n\nLe point d'interrogation est au bout de $${j}$ ${j > 1 ? 'intervalles' : 'intervalle'} : $${j} \\times ${b} = ${b * j}$.`,
fautes: [{ a: [rep(b * i + a * (j - i)), rep(b * i + (j - i))], m: 'As-tu avancé en bas du même écart qu\'en haut, ou de $1$ par graduation ? En bas, un intervalle a une autre valeur : cherche-la d\'abord.' },
{ a: [rep(b * (j + 1)), rep(b * (j - 1))], m: 'Tu es à une graduation près. Compte les intervalles à partir de $0$.' },
{ a: String(a * j), m: 'C\'est le nombre de la règle du haut. On cherche celui de la règle du bas.' }]
});
},
() => {
const n = pick([4, 5, 5, 10, 10, 20, 20]), m = cherche(() => rnd(1, n - 1), (x) => 2 * x !== n), v = 100 / n;
const [cols, u, haut] = n === 20 ? [10, 28, 28] : [n, 280 / n, 36]; let s = '';
for (let i = 0; i < n; i++) s += rect((i % cols) * u, Math.floor(i / cols) * haut, u, haut, { fond: i < m ? C.bleu : undefined, f: 0.5, w: 1.4 });
const barre = n < 20, F = fig(`${barre ? 'Barre partagée' : 'Rectangle partagé'} en ${n} cases égales, dont ${m} ${m > 1 ? 'coloriées' : 'coloriée'} en bleu.`, s);
const t = barre ? pick([['Cette barre montre l\'avancement d\'un téléchargement.', 'Quel pourcentage est déjà téléchargé (en bleu) ?'], ['Cette barre montre l\'énergie d\'un personnage dans un jeu.', 'Quel pourcentage d\'énergie lui reste-t-il (en bleu) ?'], ['Cette barre montre la charge d\'une tablette.', 'Quel est son pourcentage de charge (en bleu) ?']]) : pick([['Un potager est partagé en parcelles de même taille. Les parcelles bleues sont plantées.', 'Quel pourcentage du potager est planté ?'], ['Un mur est couvert de carreaux de même taille.', 'Quel pourcentage des carreaux est bleu ?']]);
return exo({
title: 'Un pourcentage sur une figure', skill: 'Comprendre ce que veut dire « pour cent »',
statement: `${t[0]}${F}${t[1]}`, answer: String(m * v), placeholder: 'Nombre, sans le signe %',
hint1: 'La figure entière représente $100\\,\\%$. Que représente une seule case ?', hint2: `Il y a $${n}$ cases égales : chacune représente $100 \\div ${n} = ${v}$, donc $${v}\\,\\%$.`,
solution: `La figure entière représente $100\\,\\%$. Elle a $${n}$ cases égales : une case représente $${v}\\,\\%$.\n\n${m > 1 ? `Il y a $${m}$ cases bleues : $${m} \\times ${v} = ${m * v}$` : 'Il y a une seule case bleue'}, soit $${m * v}\\,\\%$.`,
fautes: [{ a: String(m), m: 'Tu as compté les cases bleues. Une case ne vaut pas $1\\,\\%$ : combien de cases font $100\\,\\%$ ?' },
{ a: String(100 - m * v), m: 'C\'est le pourcentage de ce qui n\'est pas bleu. Relis la question.' },
...(n >= 10 ? [] : [{ a: String(n), m: 'C\'est le nombre total de cases. Ensemble, elles représentent $100\\,\\%$.' }]),
...(n === 10 || m * v === 10 ? [] : [{ a: String(m * 10), m: 'Tu as compté $10\\,\\%$ par case. Cela marche avec dix cases : compte celles de la figure.' }])]
});
},
() => {
const p = prenom(), oui = Math.random() < 0.5, [bons, autres] = oui ? [PROP, NON] : [NON, PROP], b = pick(bons), F = tire(autres, 3), maj = (s) => s[0].toUpperCase() + s.slice(1);
return qcm({
title: 'Proportionnel ou non ?', skill: 'Reconnaître une situation de proportionnalité',
statement: `${p.nom} cherche deux grandeurs qui ${oui ? 'sont' : '**ne sont pas**'} proportionnelles. Quelle proposition convient ?`,
bon: maj(b[0]), faux: F.map(([s, m]) => [maj(s), `${m} ${oui ? 'Cette situation n\'est pas proportionnelle.' : 'Cette situation est proportionnelle.'}`]),
hint1: 'Teste chaque proposition : si la première grandeur double, la deuxième double-t-elle toujours ?', hint2: 'Méfie-toi des sommes payées une seule fois, et des grandeurs qui ne partent pas de zéro.',
solution: `${b[1]}\n\nCes deux grandeurs ${oui ? 'sont donc proportionnelles' : 'ne sont donc pas proportionnelles'} : ${b[0]}.`
});
}
],
2: [
() => {
const g = rnd(1, 3), p = prenom();
if (g === 1) {
const [obj, prix] = pick([['stylos', [1.5, 2, 2.5]], ['livres de poche', [6, 7, 8]], ['balles', [2, 3, 4]], ['plants de tomates', [1.5, 2, 3]], ['places de manège', [2.5, 3, 4]]]), k = pick(prix), [a, c] = cherche(() => [rnd(4, 9), rnd(3, 14)], ([x, y]) => x !== y && x * k !== y && Number.isInteger(x * k)), B = a * k;
return qcm({
title: 'Quel calcul donne la réponse ?', skill: 'Choisir un calcul sans l\'effectuer',
statement: `Le prix est proportionnel à la quantité : $${a}$ ${obj} coûtent $${B}$ €. Quel calcul donne le prix, en euros, de $${c}$ ${obj} ?`,
bon: `$${B} \\div ${a} \\times ${c}$`,
faux: melange([[`$${B} ${c > a ? '+' : '-'} ${Math.abs(c - a)}$`, `Il y a bien $${Math.abs(c - a)}$ ${Math.abs(c - a) > 1 ? 'objets' : 'objet'} ${c > a ? 'de plus' : 'de moins'}, mais un objet ne coûte pas $1$ €. On ne mélange pas des objets et des euros.`],
[`$${B} \\times ${c}$`, `Ce calcul compte $${B}$ € pour chaque objet. Or $${B}$ €, c'est le prix de $${a}$ objets.`],
[`$${B} \\div ${c} \\times ${a}$`, `Le prix d'un seul objet s'obtient avec les $${a}$ objets qui coûtent $${B}$ €. Ici, les deux quantités sont échangées.`],
[`$${a} \\div ${B} \\times ${c}$`, 'La division est à l\'envers : elle donne un nombre d\'objets pour $1$ €, pas un prix.']]),
hint1: 'Quel calcul donne d\'abord le prix d\'un seul objet ?', hint2: 'On partage le prix total entre les objets, puis on multiplie par la quantité demandée.',
solution: `Un seul objet coûte $${B} \\div ${a}$ €. On multiplie ensuite par $${c}$ : $${B} \\div ${a} \\times ${c}$.\n\nOn trouve $${eur(c * k)}$ €.`
});
}
if (g === 2) {
const P = pick([30, 40, 60, 80, 120, 150]), t = cherche(() => pick([10, 15, 20, 25, 30, 40]), (x) => x < P), hausse = Math.random() < 0.4, s = hausse ? '+' : '-', part = `\\dfrac{${t}}{100} \\times ${P}`;
return qcm({
title: 'Quel calcul donne la réponse ?', skill: 'Choisir un calcul sans l\'effectuer',
statement: `${hausse ? `L'abonnement ${p.de} à la salle de sport coûte` : `${p.nom} repère une veste à`} $${P}$ €. Son prix ${hausse ? 'augmente' : 'baisse'} de $${t}\\,\\%$. Quel calcul donne le nouveau prix, en euros ?`,
bon: `$${P} ${s} ${part}$`,
faux: melange([[`$${P} ${s} ${t}$`, `$${t}\\,\\%$ ne veut pas dire $${t}$ €. C'est une partie du prix, à calculer d'abord.`],
[`$${part}$`, `Ce calcul donne seulement le montant de la ${hausse ? 'hausse' : 'baisse'}. On demande le nouveau prix.`],
[`$${P} ${hausse ? '-' : '+'} ${part}$`, `Le montant est bien calculé, mais le prix ${hausse ? 'augmente' : 'baisse'} : dans quel sens faut-il aller ?`],
[`$${P} ${s} ${P} \\div ${t}$`, `Diviser par $${t}$ ne donne pas $${t}\\,\\%$. Pour cent veut dire « pour $100$ ».`]].filter((x, i) => i < 3 || net(P / t) !== net(P * t / 100))),
hint1: `Écris d'abord le calcul qui donne $${t}\\,\\%$ de $${P}$ €.`, hint2: `Le nouveau prix est-il plus grand ou plus petit que $${P}$ € ?`,
solution: `La ${hausse ? 'hausse' : 'baisse'} vaut $${part}$. On ${hausse ? 'l\'ajoute au' : 'la retire du'} prix de départ : $${P} ${s} ${part}$.\n\nLe nouveau prix est $${eur(P * (1 + (hausse ? t : -t) / 100))}$ €.`
});
}
const [f, h] = cherche(() => [rnd(7, 24), rnd(7, 24)], ([x, y]) => x !== y), [A, B, lieu] = pick([['filles', 'garçons', 'Un club de judo'], ['débutants', 'confirmés', 'Un cours d\'échecs'], ['collégiens', 'lycéens', 'Une chorale']]);
return qcm({
title: 'Quel calcul donne la réponse ?', skill: 'Choisir un calcul sans l\'effectuer',
statement: `${lieu} compte $${f}$ ${A} et $${h}$ ${B}. ${p.nom} veut le pourcentage de **${A}**. Quelle fraction faut-il écrire en pourcentage ?`,
bon: `$${frac(f, f + h)}$`,
faux: melange([[`$${frac(f, h)}$`, `Cette fraction compare les ${A} aux ${B}. Un pourcentage compare une partie au total.`], [`$${frac(h, f + h)}$`, `Le total est bon, mais la partie ne l'est pas : on veut les ${A}.`], [`$${frac(f, 100)}$`, `Le groupe ne compte pas $100$ personnes. Quel est son effectif total ?`], [`$${frac(h, f)}$`, `Cette fraction compare les ${B} aux ${A}. Un pourcentage compare une partie au total.`]]),
hint1: 'Un pourcentage compare une partie au total. Combien sont-ils en tout ?', hint2: `En tout, il y a $${f} + ${h}$ personnes.`,
solution: `En tout, il y a $${f} + ${h} = ${f + h}$ personnes, dont $${f}$ ${A}. La proportion est $${frac(f, f + h)}$.`
});
},
() => {
const net4 = (x, z) => x >= 3 && x * 100 % z === 0 && x * 100 / z !== z && 2 * x !== z && Math.round(x / (z - x) * 100) !== z;
const t = pick([20, 20, 25, 25, 30]), v = cherche(() => { const l = [rnd(2, 13), rnd(2, 9), rnd(2, 8)]; return l.concat(t - l[0] - l[1] - l[2]); }, (l) => l[3] >= 1 && l[3] < 12 && new Set(l).size === 4 && l.some((x) => net4(x, t)));
const l = melange(v), P = prenoms(4), i = cherche(() => rnd(0, 3), (k) => net4(l[k], t)), r = l[i] * 100 / t;
return exo({
title: 'L\'élection des délégués', skill: 'Exprimer une proportion en pourcentage',
statement: `Pour élire les délégués, chaque élève de la classe a voté pour un seul candidat. Voici les résultats.\n\n${tableau([['Candidat', ...P.map((p) => p.nom)], ['Voix', ...l.map(String)]])}\n\nQuel pourcentage des voix ${P[i].nom} a-t-${P[i].il} obtenu ?`, answer: String(r), placeholder: 'Nombre, sans le signe %',
hint1: 'Un pourcentage compare une partie au total. Combien y a-t-il de voix en tout ?', hint2: `En tout, il y a $${t}$ voix. Écris la proportion, puis une fraction égale de dénominateur $100$.`,
solution: `En tout, il y a $${l.join(' + ')} = ${t}$ voix. ${P[i].nom} en a $${l[i]}$ :\n$$\\frac{${l[i]}}{${t}} = ${nb(net(l[i] / t))} = \\frac{${r}}{100}$$\n${P[i].nom} a obtenu $${r}\\,\\%$ des voix.`,
fautes: [{ a: String(l[i]), m: 'C\'est le nombre de voix, pas un pourcentage : la classe ne compte pas $100$ élèves.' }, { a: [rep(Math.round(l[i] / (t - l[i]) * 100)), rep(Math.round(l[i] / (t - l[i]) * 1000) / 10)], m: 'Tu as comparé avec les voix des autres candidats. Le total compte toutes les voix.' },
{ a: rep(net(l[i] / t)), m: 'La proportion est juste, sous forme décimale. Il reste à l\'écrire en pourcentage.' }, { a: String(100 - r), m: 'C\'est le pourcentage de tous les autres candidats réunis.' }, { a: String(t), m: 'C\'est le nombre total de voix. Compare-lui le nombre de voix du candidat.' }]
});
},
() => {
const [qui, V] = pick([['Un train', [2, 2.4, 2.5, 3]], ['Une voiture sur l\'autoroute', [1.8, 2]], ['Un cycliste', [0.3, 0.4]], ['Un bateau', [0.4, 0.5, 0.6]], ['Une coureuse', [0.2]]]);
const v = pick(V), t0 = pick([10, 15, 20, 30]), d0 = net(v * t0), dist = Math.random() < 0.5, h = (t) => (t < 60 ? `${t} min` : t === 60 ? '1 h' : `1 h ${t - 60} min`), dur = (t) => (t < 60 ? `$${t}$ min` : `$1$ h $${t - 60}$ min`);
if (dist) {
const t = pick([70, 75, 80, 90, 100, 105, 110]), D = net(v * t);
return exo({
title: 'À vitesse constante', skill: 'Utiliser une vitesse constante',
statement: `${qui} roule`.replace(/(Un bateau) roule/, '$1 avance').replace(/(Une coureuse) roule/, '$1 court') + ` à vitesse constante et parcourt $${nb(d0)}$ km en $${t0}$ min. Quelle distance, en km, ${/^Une/.test(qui) ? 'parcourt-elle' : 'parcourt-il'} en ${dur(t)} ?`, answer: rep(D),
hint1: 'À vitesse constante, la distance est proportionnelle à la durée. Écris les deux durées en minutes.', hint2: `$1$ h $${t - 60}$ min, c'est $60 + ${t - 60} = ${t}$ min. Combien de kilomètres en $5$ ou $10$ min ?`,
solution: `$1$ h $${t - 60}$ min $= ${t}$ min.\n\nEn $${t0}$ min : $${nb(d0)}$ km. En $1$ min : $${nb(d0)} \\div ${t0} = ${nb(v)}$ km.\n\nEn $${t}$ min : $${t} \\times ${nb(v)} = ${nb(D)}$ km.`,
fautes: [{ a: rep(net(v * (100 + t - 60))), m: 'As-tu compté une heure comme cent minutes ? Une heure en compte soixante.' }, { a: rep(net(v * 60)), m: 'C\'est la distance parcourue en une heure. Compte aussi les minutes en plus.' }, { a: rep(net(v * (t - 60))), m: 'Tu as compté seulement les minutes. Il y a aussi une heure entière.' }, { a: rep(net(d0 + t - t0)), m: AJOUT }, { a: rep(v), m: 'C\'est la distance parcourue en une minute.' }]
});
}
const t = cherche(() => 5 * rnd(3, 11), (x) => x !== t0 && x !== 2 * t0 && 2 * x !== t0 && deux(10 * v * x / 10) && Number.isInteger(net(v * x * 2))), D = net(v * t);
return exo({
title: 'À vitesse constante', skill: 'Utiliser une vitesse constante',
statement: `${qui} roule`.replace(/(Un bateau) roule/, '$1 avance').replace(/(Une coureuse) roule/, '$1 court') + ` à vitesse constante et parcourt $${nb(d0)}$ km en $${t0}$ min. En combien de minutes ${/^Une/.test(qui) ? 'parcourt-elle' : 'parcourt-il'} $${nb(D)}$ km ?`, answer: rep(t),
hint1: 'À vitesse constante, la durée est proportionnelle à la distance. Quelle distance est parcourue en une minute ?', hint2: `En $1$ min : $${nb(d0)} \\div ${t0} = ${nb(v)}$ km. Combien de fois cette distance dans $${nb(D)}$ km ?`,
solution: `En $1$ min, la distance est $${nb(d0)} \\div ${t0} = ${nb(v)}$ km.\n\nPour $${nb(D)}$ km, il faut $${nb(D)} \\div ${nb(v)} = ${t}$ min.`,
fautes: [{ a: rep(net(t0 + D - d0)), m: AJOUT }, { a: rep(net(D * v)), m: 'Tu as multiplié la distance par la distance d\'une minute. Cherche plutôt combien de fois elle y est contenue.' }, { a: rep(net(t + t0)), m: 'As-tu ajouté la durée de l\'énoncé ? On compte à partir du départ.' }, { a: rep(Math.abs(t - t0)), m: 'C\'est l\'écart entre les deux durées. On demande la durée totale du trajet.' }, { a: String(t0), m: `C'est la durée pour $${nb(d0)}$ km. La distance demandée est différente.` }]
});
}
],
3: [
() => {
const [de, axeX, K, u] = pick([['Le prix des cerises, en euros, est proportionnel à la masse, en kg.', 'Masse (kg)', [5, 6, 8], 'kg'], ['Le prix des tours de manège, en euros, est proportionnel à leur nombre.', 'Nombre de tours', [2, 3], 'tours'], ['Le prix d\'une barque, en euros, est proportionnel à la durée, en heures.', 'Durée (h)', [8, 10, 12], 'h'], ['Le prix d\'un ruban, en euros, est proportionnel à la longueur, en mètres.', 'Longueur (m)', [2, 3, 4], 'm']]);
const k = pick(K), [x, e] = cherche(() => [rnd(2, 6), pick([-2, -1, 1, 2])], ([w, z]) => w !== k && w + z >= 2 && w + z <= 7 && k * (w + z) !== w), y = k * (x + e), p = prenom(), l = [1, 2, 3, 4, 5, 6];
const F = repere({ x: [0, 7], y: [0, 7 * k], pasX: 1, pasY: k, points: l.map((z) => [z, z === x ? y : k * z, '', C.bleu]), plus: ({ X, Y }) => T(-4, Y(7 * k) - 20, 'Prix (€)', { a: 'start', t: 12 }) + T(X(7), Y(0) + 34, axeX, { a: 'end', t: 12 }), dit: `Repère, ${axeX} en abscisse et prix en euros en ordonnée. Points ${l.map((z) => `(${z} ; ${z === x ? y : k * z})`).join(', ')}.` });
return exo({
title: 'Le point mal placé', skill: 'Reconnaître la proportionnalité sur un graphique',
statement: `${de} ${p.nom} a placé six points, mais un seul est mal placé : son prix est faux.${F}Quel est le **bon prix**, en euros, pour ce point ?`, answer: String(k * x),
hint1: 'Dans une situation de proportionnalité, tous les points sont alignés avec l\'origine. Lequel n\'est pas aligné avec les autres ?', hint2: `Lis un point bien placé pour trouver le prix pour $1$, puis multiplie.`,
solution: `Tous les points sont alignés avec l'origine, sauf celui d'abscisse $${x}$.\n\nPour les autres, le prix pour $1$ est $${k}$ €. Le bon prix pour $${x}$ est donc $${x} \\times ${k} = ${k * x}$ €.`,
fautes: [{ a: String(y), m: 'Tu as bien trouvé le point, mais tu as lu le prix faux. Où devrait-il être pour s\'aligner avec les autres ?' }, { a: String(x), m: 'C\'est l\'abscisse du point mal placé. On demande un prix : lis l\'axe vertical.' }, { a: String(k), m: 'C\'est le prix pour $1$. Il reste à calculer celui du point mal placé.' }]
});
},
() => {
const [w, h] = pick([[10, 15], [9, 12], [12, 16], [12, 18], [8, 12], [15, 20], [15, 10], [16, 12], [20, 15], [18, 12], [12, 9]]), m = cherche(() => pick([1.5, 2, 2.5, 3]), (z) => Number.isInteger(w * z) && Number.isInteger(h * z)), W = w * m, H = h * m, larg = Math.random() < 0.5;
const e = Math.min(205 / (w + W), 150 / H), x0 = w * e + 14, t = (v) => `${v} cm`;
const boite = (x, a, b, s1, s2) => rect(x, (H - b) * e, a * e, b * e, { fond: C.bleu }) + T(x + a * e / 2, H * e + 19, s1, { t: 13 }) + (x ? T(x + a * e + 8, (H - b / 2) * e + 5, s2, { a: 'start', t: 13 }) : T(-8, (H - b / 2) * e + 5, s2, { a: 'end', t: 13 }));
const F = fig(`Deux rectangles. La photo mesure ${w} cm de large et ${h} cm de haut. L'agrandissement mesure ${larg ? '? de large et ' + H + ' cm de haut' : W + ' cm de large et ? de haut'}.`, boite(0, w, h, t(w), t(h)) + boite(x0 + 10, W, H, larg ? '?' : t(W), larg ? t(H) : '?'));
const [cn, ci, cg] = larg ? [H, h, w] : [W, w, h], [n1, n2] = larg ? ['hauteur', 'largeur'] : ['largeur', 'hauteur'];
return exo({
title: 'Agrandir une photo sans la déformer', skill: 'Reconnaître un agrandissement',
statement: `On agrandit une photo sans la déformer : ses dimensions restent proportionnelles.${F}Quelle est la **${n2}** de l'agrandissement, en cm ?`, answer: rep(cg * m),
hint1: `Compare les deux ${n1}s : par combien la ${n1} est-elle multipliée ?`, hint2: `$${cn} \\div ${ci} = ${nb(m)}$ : toutes les longueurs sont multipliées par ce nombre.`,
solution: `La ${n1} passe de $${ci}$ cm à $${cn}$ cm : elle est multipliée par $${cn} \\div ${ci} = ${nb(m)}$.\n\nLa ${n2} est multipliée par le même nombre : $${cg} \\times ${nb(m)} = ${cg * m}$ cm.`,
fautes: [{ a: rep(cg + cn - ci), m: 'Tu as ajouté le même nombre de centimètres aux deux dimensions : la photo serait déformée. Pour agrandir, on multiplie.' }, { a: rep(net(cn * ci / cg)), m: 'As-tu relié les bonnes dimensions ? Compare une largeur avec une largeur, une hauteur avec une hauteur.' }, { a: rep(m), m: 'C\'est le nombre par lequel on multiplie les longueurs. Il reste à l\'utiliser.' }, { a: rep(cg), m: `C'est la ${n2} de la photo de départ. Elle change aussi.` }]
});
},
() => {
const mode = rnd(1, 3), un = (l, f) => { const z = f(...l); return l.filter((a) => a === z).length === 1 ? l.indexOf(z) : -1; };
const M = cherche(() => [0, 1, 2].map(() => { const s = rnd(2, 6), c = pick([2, 2.5, 3, 3.5, 4, 5]); return [s, s * c, c]; }), (l) => {
const [S, E, K] = [0, 1, 2].map((i) => l.map((z) => z[i])), g = un(K, Math.min), a = un(S, Math.max), b = un(E, Math.min);
return E.every(Number.isInteger) && new Set(K).size === 3 && a >= 0 && b >= 0 && (mode === 1 ? g !== a && g !== b : mode === 2 ? g === b && g !== a : g === a && g !== b);
});
const P = prenoms(3), K = M.map((z) => z[2]), g = K.indexOf(Math.min(...K)), [prod, eau, mot] = pick([['Sirop (verres)', 'Eau (verres)', 'sirop'], ['Concentré (bouchons)', 'Eau (bouchons)', 'concentré']]), un1 = mot === 'sirop' ? 'verre' : 'bouchon';
return qcm({
title: 'Le mélange le plus sucré', skill: 'Comparer des proportions',
statement: `${P[0].nom}, ${P[1].nom} et ${P[2].nom} préparent une boisson avec le même ${mot} sucré et de l'eau.\n\n${tableau([['', ...P.map((p) => p.nom)], [prod, ...M.map((z) => String(z[0]))], [eau, ...M.map((z) => String(z[1]))]])}\n\nQuelle boisson est la plus sucrée ?`,
bon: `Celle ${P[g].de}`,
faux: [0, 1, 2].filter((i) => i !== g).map((i) => [`Celle ${P[i].de}`, `Dans cette boisson, il y a $${M[i][1]} \\div ${M[i][0]} = ${nb(K[i])}$ ${un1}s d'eau pour **un** ${un1} de ${mot}. Fais le même calcul pour les autres.`]).concat([['Elles sont toutes aussi sucrées', `Compare la quantité d'eau pour **un** seul ${un1} de ${mot} : elle n'est pas la même partout.`]]),
hint1: `Ni le ${mot} seul, ni l'eau seule ne suffisent : compare l'eau pour un même nombre de ${un1}s de ${mot}.`, hint2: `Pour chaque boisson, calcule le nombre de ${un1}s d'eau pour un seul ${un1} de ${mot}.`,
solution: `On calcule l'eau pour **un** ${un1} de ${mot}.\n\n${P.map((p, i) => `- ${p.nom} : $${M[i][1]} \\div ${M[i][0]} = ${nb(K[i])}$`).join('\n')}\n\nLa boisson la plus sucrée a le moins d'eau pour un ${un1} de ${mot} : c'est celle ${P[g].de}.`
});
},
() => {
const v = () => Math.random() < 0.5, [a, b] = cherche(() => [pick([10, 20, 30, 40, 60]), pick([25, 50, 70, 80, 90])], ([x, y]) => x !== y), Q = 20 * rnd(3, 15), R0 = 10 * rnd(4, 19), [n, t] = pick([[12, 40], [18, 60], [14, 20], [9, 25], [16, 50], [30, 40]]), P = pick([40, 60, 80, 100, 200]), s = pick([10, 20, 30]);
const X = [
(z) => [`$${a}\\,\\%$ de $${b}$ est ${z ? 'égal à' : 'plus grand que'} $${b}\\,\\%$ de $${a}$.`, `Les deux calculs donnent $${a} \\times ${b} \\div 100 = ${nb(a * b / 100)}$.`],
(z) => [`$5\\,\\%$ de $${Q}$ est ${z ? 'la moitié de' : 'plus grand que'} $10\\,\\%$ de $${Q}$.`, `$10\\,\\%$ de $${Q}$ font $${Q / 10}$, et $5\\,\\%$ font $${nb(Q / 20)}$, deux fois moins.`],
(z) => [`$10\\,\\%$ de $${R0}$ est égal à $${z ? R0 / 10 : R0 - 10}$.`, `$10\\,\\%$, c'est le dixième : $${R0} \\div 10 = ${R0 / 10}$.`],
(z) => [`$${n}$ élèves sur $${t}$, c'est $${z ? n * 100 / t : n}\\,\\%$ des élèves.`, `$${n} \\div ${t} = ${nb(n / t)}$, soit $${n * 100 / t}\\,\\%$.`],
(z) => [`Un prix de $${P}$ € baisse de $50\\,\\%$, puis encore de $50\\,\\%$ : on paie $${z ? P / 4 : 0}$ €.`, `Après la première baisse, on paie $${P / 2}$ €. La deuxième porte sur $${P / 2}$ € : on paie $${P / 4}$ €.`],
(z) => [`Un prix baisse de $${s}\\,\\%$, puis augmente de $${s}\\,\\%$ : ${z ? 'il est plus bas qu\'au départ' : 'il revient au prix de départ'}.`, `La hausse porte sur un prix plus petit : elle ne rend pas tout ce que la baisse a retiré.`]
];
const l = cherche(() => tire(X, 5).map((f) => { const z = v(), [x, y] = f(z); return { t: x, v: z, p: y }; }), (r) => { const c = r.filter((x) => x.v).length; return c >= 1 && c <= 4; });
return multi({
titre: 'Des affirmations sur les pourcentages', competence: 'Comprendre un pourcentage', sujet: 'Juger chaque affirmation, avec un calcul si nécessaire.', propositions: l,
indice: 'Un pourcentage porte toujours sur une quantité. Cherche laquelle.', indice2: 'Pars de $10\\,\\%$, le dixième. Pour deux changements de suite, essaie avec un prix de $100$ €.'
});
}
],
4: [
() => {
const [p, r] = pick([[10, 10], [20, 20], [30, 30], [40, 40], [20, 20], [10, 10], [20, 30], [40, 30], [30, 20], [10, 20], [10, 30]]), baisse = Math.random() < 0.5, i = baisse ? -1 : 1;
const P = cherche(() => 10 * rnd(4, 40), (x) => Number.isInteger(net(x * p / 100)) && deux(x * (1 + i * p / 100) * r / 100) && x <= 300), A = net(P * (1 + i * p / 100)), v = net(A * r / 100), F = net(A - i * v), obj = pick(['Une paire de rollers', 'Une trottinette', 'Un casque audio', 'Un sac à dos de randonnée', 'Une montre de sport']), g = /^Une/.test(obj) ? 'elle' : 'il';
return exo({
title: 'Une hausse et une baisse qui se suivent', skill: 'Enchaîner deux pourcentages',
statement: `${obj} coûte $${P}$ €. Son prix ${baisse ? 'baisse' : 'augmente'} de $${p}\\,\\%$. Un mois plus tard, le nouveau prix ${baisse ? 'augmente' : 'baisse'} de $${r}\\,\\%$. Combien coûte-t-${g} à la fin, en euros ?`, answer: rep(F),
hint1: 'Calcule d\'abord le prix après le premier changement. Sur quel prix porte le deuxième pourcentage ?', hint2: `Après le premier changement, le prix est $${nb(A)}$ €. Le deuxième pourcentage se calcule sur ce prix.`,
solution: `**Premier changement.** $${p}\\,\\%$ de $${P}$ € font $${nb(P * p / 100)}$ €. Le prix devient $${P} ${baisse ? '-' : '+'} ${nb(P * p / 100)} = ${nb(A)}$ €.\n\n**Deuxième changement.** $${r}\\,\\%$ de $${nb(A)}$ € font $${eur(v)}$ €. Le prix devient $${nb(A)} ${baisse ? '+' : '-'} ${eur(v)} = ${eur(F)}$ €.${p === r ? `\n\nOn ne retrouve pas $${P}$ € : les deux pourcentages ne portent pas sur le même prix.` : ''}`,
fautes: [p === r ? { a: String(P), m: 'C\'est le prix de départ. Les deux changements ne se compensent pas : le deuxième pourcentage se calcule sur le nouveau prix.' } : { a: rep(net(P * (1 + i * (p - r) / 100))), m: 'Tu as calculé les deux pourcentages sur le prix de départ. Le deuxième porte sur le nouveau prix.' },
{ a: rep(A), m: 'C\'est le prix après le premier changement. Il en reste un.' }, { a: rep(v), m: 'C\'est le montant du deuxième changement. On demande le prix final.' }, { a: rep(net(A + i * v)), m: `Le deuxième montant est juste, mais relis l'énoncé : le prix ${baisse ? 'augmente' : 'baisse'} la deuxième fois.` }]
});
},
() => {
const [p, P] = cherche(() => [pick([10, 20, 25, 30, 40, 60]), 5 * rnd(4, 40)], ([x, y]) => Number.isInteger(y * (100 - x) / 100) && y !== x && y !== 100), N = P * (100 - p) / 100, q0 = p === 25 ? 25 : 10, n = (100 - p) / q0, obj = pick(P < 60 ? ['Un jeu de société', 'Une lampe de bureau', 'Un ballon de basket', 'Un sweat'] : ['Un blouson', 'Une raquette de tennis', 'Une enceinte', 'Un sac de voyage']), un = q0 === 25 ? 25 : 10, k = 100 / un;
const F = bande([{ v: 100 - p, t: `${N} €`, c: C.bleu }, { v: p, t: `${p} %`, c: C.orange }], { total: '100 % : prix de départ', l: 270, dit: `Bande qui représente le prix de départ, 100 %. Une partie de ${100 - p} % vaut ${N} euros, l'autre, ${p} %, est la remise.` });
return exo({
title: 'Retrouver le prix avant la remise', skill: 'Remonter un pourcentage',
statement: `${obj} coûte $${N}$ € après une remise de $${p}\\,\\%$. Quel était son prix avant la remise, en euros ?`, answer: String(P),
hint1: 'La remise se calcule sur le prix de départ, qu\'on ne connaît pas. Quel pourcentage de ce prix paie-t-on ?', hint2: `On paie $100\\,\\% - ${p}\\,\\% = ${100 - p}\\,\\%$ du prix de départ. Cherche ce que valent $${un}\\,\\%$.`,
solution: `On paie $100\\,\\% - ${p}\\,\\% = ${100 - p}\\,\\%$ du prix de départ.${F}\n\n$${100 - p}\\,\\%$ font $${N}$ €, donc $${un}\\,\\%$ font $${N} \\div ${n} = ${eur(N / n)}$ €.\n\n$100\\,\\%$ font $${k} \\times ${eur(N / n)} = ${P}$ €.\n\nOn vérifie : $${p}\\,\\%$ de $${P}$ € font $${eur(P * p / 100)}$ €, et $${P} - ${eur(P * p / 100)} = ${N}$.`,
fautes: [{ a: rep(net(N * (100 + p) / 100)), m: 'Tu as calculé le pourcentage sur le prix soldé. La remise a été calculée sur le prix de départ, plus grand.' }, { a: String(N + p), m: `Tu as ajouté $${p}$ €. $${p}\\,\\%$ ne veut pas dire $${p}$ €.` }, { a: rep(net(N * (100 - p) / 100)), m: 'Tu as enlevé la remise une deuxième fois. Le prix de départ est plus grand que le prix payé.' }, { a: rep(net(P * p / 100)), m: 'C\'est le montant de la remise. On demande le prix de départ.' }, { a: rep(net(N * p / 100)), m: 'Tu as pris ce pourcentage du prix payé. On demande le prix de départ, plus grand que le prix payé.' }]
});
},
() => {
const [lieu, un, plein, carte] = pick([['À la patinoire', 'séance', [6, 7, 8, 9], [12, 15, 18, 20, 25, 28, 30]], ['À la piscine', 'entrée', [4, 5, 6], [10, 12, 15, 18, 20, 25]], ['À la salle d\'escalade', 'séance', [10, 11, 12, 13], [25, 30, 35, 40, 45, 50]], ['Au cinéma', 'séance', [8, 9, 10, 11], [15, 18, 20, 25, 30, 35]]]);
const propre = (x, y, z) => { const n0 = Math.floor(z / (x - y)) + 1, v = [n0 - 1, n0, n0 + 1], u = [Math.ceil(z / x), Math.floor(z / x)]; return !v.includes(x - y) && !v.includes(u[0]) && !u.includes(x - y) && Math.ceil(z / y) !== n0; };
const [a, b, c] = cherche(() => { const x = pick(plein); return [x, rnd(2, x - 2), pick(carte)]; }, ([x, y, z]) => z % (x - y) !== 0 && y >= x * 0.4 && z / (x - y) > 3 && z / (x - y) < 16 && propre(x, y, z)), de = un === 'entrée' ? 'd\'entrées' : 'de séances', n = Math.floor(c / (a - b)) + 1, p = prenom();
return exo({
title: 'À partir de combien de fois la carte est-elle avantageuse ?', skill: 'Comparer deux tarifs',
statement: `${lieu}, il y a deux tarifs.\n\n- Sans carte : $${a}$ € par ${un}.\n- Avec une carte à $${c}$ €, valable un an : $${b}$ € par ${un}.\n\nÀ partir de combien ${de} dans l'année ${p.nom} paie-t-${p.il} moins cher avec la carte ?`, answer: String(n),
hint1: `Combien d'euros la carte fait-elle gagner à chaque ${un} ?`, hint2: `Elle fait gagner $${a} - ${b} = ${a - b}$ € par ${un}. Il faut gagner plus de $${c}$ € pour rembourser la carte.`,
solution: `À chaque ${un}, la carte fait gagner $${a} - ${b} = ${a - b}$ €. Il faut gagner plus que les $${c}$ € de la carte.\n\n- Pour $${n - 1}$ ${un}s : $${n - 1} \\times ${a - b} = ${(n - 1) * (a - b)}$ €, c'est moins que $${c}$ €.\n- Pour $${n}$ ${un}s : $${n} \\times ${a - b} = ${n * (a - b)}$ €, c'est plus que $${c}$ €.\n\nOn vérifie pour $${n}$ ${un}s : $${n} \\times ${a} = ${n * a}$ € sans carte, et $${c} + ${n} \\times ${b} = ${c + n * b}$ € avec la carte.`,
fautes: [{ a: String(n - 1), m: 'Calcule les deux prix pour ce nombre : le tarif avec la carte est-il déjà le plus bas ?' }, { a: [rep(Math.round(c / (a - b) * 100) / 100), rep(Math.round(c / (a - b) * 10) / 10)], m: `L'idée est bonne, mais on ne fait qu'un nombre entier ${de}. Teste les deux entiers voisins.` },
{ a: [String(Math.ceil(c / a)), String(Math.floor(c / a))], m: `Tu as cherché combien ${de} sans carte on paie avec $${c}$ €. Avec la carte, chaque ${un} se paie encore.` }, { a: String(a - b), m: `C'est ce que la carte fait gagner, en euros, à chaque ${un}.` }, { a: String(n + 1), m: 'Pour ce nombre, la carte est avantageuse. Est-ce vraiment la première fois ? Compare aussi les deux prix pour des nombres plus petits.' }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["5P1"] = "0fbc98";
