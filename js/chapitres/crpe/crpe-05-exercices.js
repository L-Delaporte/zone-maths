// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/generators6e.js, js/crpeGenerators.js, js/complementsCrpe.js, js/complementsCrpeB.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate4P1(tier = 1, mastery = 0) {
return this._h4_run('4P1', tier, mastery);
},
generate5P1(tier = 1, mastery = 0) {
return this._h5_run('5P1', tier, mastery);
},
_h4_svgCurve(pts, xs, ys, xLabel = 'x', yLabel = 'y') {
const W = 300, H = 210, ml = 34, mb = 24, mt = 10, mr = 14;
const X = x => ml + (x - xs.min) / (xs.max - xs.min) * (W - ml - mr);
const Y = y => H - mb - (y - ys.min) / (ys.max - ys.min) * (H - mb - mt);
const fmt = v => String(v).replace('.', ',');
let s = `<svg viewBox="0 0 ${W} ${H}" width="320" style="max-width:100%;display:block;margin:0.5rem auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Représentation graphique">`;
for (let x = xs.min; x <= xs.max + 1e-9; x += xs.step) s += `<line x1="${X(x)}" y1="${Y(ys.min)}" x2="${X(x)}" y2="${Y(ys.max)}" stroke="#e2e8f0"/><text x="${X(x)}" y="${H - 8}" font-size="10" text-anchor="middle" fill="#475569">${fmt(+x.toFixed(4))}</text>`;
for (let y = ys.min; y <= ys.max + 1e-9; y += ys.step) s += `<line x1="${X(xs.min)}" y1="${Y(y)}" x2="${X(xs.max)}" y2="${Y(y)}" stroke="#e2e8f0"/><text x="${ml - 4}" y="${Y(y) + 3}" font-size="10" text-anchor="end" fill="#475569">${fmt(+y.toFixed(4))}</text>`;
s += `<line x1="${X(xs.min)}" y1="${Y(ys.min)}" x2="${X(xs.max)}" y2="${Y(ys.min)}" stroke="#334155" stroke-width="1.4"/><line x1="${X(xs.min)}" y1="${Y(ys.min)}" x2="${X(xs.min)}" y2="${Y(ys.max)}" stroke="#334155" stroke-width="1.4"/>`;
if (xs.min < 0 && xs.max > 0) s += `<line x1="${X(0)}" y1="${Y(ys.min)}" x2="${X(0)}" y2="${Y(ys.max)}" stroke="#334155" stroke-width="1.2"/>`;
if (ys.min < 0 && ys.max > 0) s += `<line x1="${X(xs.min)}" y1="${Y(0)}" x2="${X(xs.max)}" y2="${Y(0)}" stroke="#334155" stroke-width="1.2"/>`;
s += `<polyline points="${pts.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')}" fill="none" stroke="#2563eb" stroke-width="2.4"/>`;
s += `<text x="${W - 4}" y="${Y(ys.min) - 4}" font-size="11" text-anchor="end" fill="#0f172a">${xLabel}</text><text x="${ml + 4}" y="${mt + 8}" font-size="11" fill="#0f172a">${yLabel}</text>`;
return s + '</svg>';
},
_h4_cfg4P1() {
const PROP = 'Dans une situation de proportionnalité, on passe d\'une grandeur à l\'autre en multipliant toujours par le même nombre (coefficient de proportionnalité) ; on peut aussi utiliser le passage à l\'unité.';
const PCT = 'Prendre $t\\,\\%$ d\'une quantité $Q$, c\'est calculer $\\frac{t}{100} \\times Q$.';
const VIT = 'Vitesse moyenne : $v = \\frac{d}{t}$, donc $d = v \\times t$ et $t = \\frac{d}{v}$ ; la durée doit être exprimée dans l\'unité de la vitesse (en heures pour des km/h).';
return {
bw: [3, 2, 2.5, 1],
h2: PROP,
patch: [
[/Quatrième proportionnelle/, { h1: 'Cherche par quel nombre on multiplie la première valeur pour obtenir celle qui lui correspond, puis applique ce même nombre.', h2: PROP }],
[/recette de cuisine/, { h1: 'Passe par la quantité nécessaire pour une seule personne, puis multiplie.', h2: PROP }],
[/Prix proportionnel/, { h1: 'Calcule le prix d\'un kilogramme (prix unitaire), puis multiplie par la masse voulue.', h2: PROP }],
[/montant d'une réduction/, { h1: 'La réduction est un pourcentage du prix de départ : traduis « $p$ % de » par une multiplication.', h2: PCT }],
[/Prix final après réduction/, { h1: 'Calcule le montant de la réduction, puis retire-le du prix de départ.', h2: PCT }],
[/Montant d'une augmentation/, { h1: 'L\'augmentation est un pourcentage du loyer de départ : traduis « $p$ % de » par une multiplication.', h2: PCT }],
[/Calculer un pourcentage/, { h1: 'Écris la proportion sous forme de fraction (partie sur total), puis exprime-la sur 100.', h2: 'Pourcentage $= \\frac{\\text{partie}}{\\text{total}} \\times 100$.' }],
[/Vitesse moyenne sur un trajet de \d+h/, { h1: 'Convertis la durée en heures décimales (une demi-heure, c\'est 0,5 h), puis divise la distance par la durée.', h2: VIT }],
[/Vitesse moyenne sur un trajet de \d+ min/, { h1: 'La vitesse est demandée en km/h : convertis d\'abord les minutes en fraction d\'heure (division par 60).', h2: VIT }],
[/Distance parcourue/, { h1: 'Convertis la durée en heures décimales, puis multiplie par la vitesse.', h2: VIT }],
[/Durée d'un trajet/, { h1: 'Calcule la durée en heures (distance divisée par vitesse), puis convertis-la en minutes.', h2: `${VIT} Et $1\\text{ h} = 60\\text{ min}$.` }],
[/Vitesse moyenne sur deux étapes/, { h1: 'La vitesse moyenne n\'est pas la moyenne des deux vitesses : calcule la durée de chaque tronçon, puis divise la distance totale par la durée totale.', h2: VIT }]
]
};
},
_h4_base4P1(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const subType = this.randChoice(['tableau', 'recette', 'prix_kg']);
if (subType === 'tableau') {
const a = this.randInt(2, 6);
const mult = this.randInt(3, 7);
const b = a * mult;
const c = this.randInt(3, 8, [a]);
const d = c * mult;
return {
chapterId: '4P1',
tier: 1,
title: "Quatrième proportionnelle",
statement: `Dans un tableau de proportionnalité :\n$${a}$ correspond à $${b}$.\n**Quelle valeur correspond à $${c}$ ?**`,
type: "exact",
answer: String(d),
hint1: `Le coefficient de proportionnalité est $\\frac{${b}}{${a}} = ${mult}$. Multiplie $${c}$ par ce coefficient.`,
solution: `$$x = \\frac{${b} \\times ${c}}{${a}} = ${d}$$`
};
} else if (subType === 'recette') {
const [plat, ingr, u, parPers] = this.randChoice([
['un gâteau au yaourt', 'de farine', 'g', [40, 45, 50, 60]], ['une mousse au chocolat', 'de chocolat', 'g', [30, 40, 50]], ['un riz au lait', 'de lait', 'mL', [200, 225, 250]], ['une soupe', 'de pommes de terre', 'g', [100, 120, 150]],
['un taboulé', 'de semoule', 'g', [50, 60, 75]], ['des crêpes', 'de lait', 'mL', [120, 125, 150]], ['un crumble', 'de pommes', 'g', [150, 175, 200]], ['un risotto', 'de riz', 'g', [70, 75, 80]]]);
const p = this.randChoice([2, 4, 5, 6, 8]), c = this.randChoice([3, 6, 7, 9, 10, 12, 14, 15].filter((x) => x !== p && x < 5 * p)), q = this.randChoice(parPers), Q0 = p * q, Q1 = c * q, inv = Math.random() < 0.4, fT = (x) => this.formatThousands(x);
const ans = inv ? c : Q1;
return this._h4_Q('4P1', 1, {
title: "Proportionnalité dans une recette de cuisine",
statement: `Pour préparer ${plat} pour $${p}$ personnes, il faut $${fT(Q0)}$ ${u} ${ingr}. ${inv ? `On dispose de $${fT(Q1)}$ ${u} ${ingr}, et on garde les mêmes proportions.\n**Pour combien de personnes peut-on cuisiner ?**` : `On garde les mêmes proportions.\n**Quelle quantité ${ingr} faut-il pour $${c}$ personnes, en ${u} ?**`}`,
answer: String(ans),
hint1: inv ? 'Quelle quantité faut-il pour une seule personne ? Combien de fois cette quantité est-elle contenue dans ce dont on dispose ?' : 'Passe par la quantité nécessaire pour une seule personne, puis multiplie.',
hint2: `Pour une personne : $${fT(Q0)} \\div ${p}$.`,
solution: `**Pour une personne.** $${fT(Q0)} \\div ${p} = ${q}$ ${u}.\n${inv ? `**Nombre de personnes.** $${fT(Q1)} \\div ${q} = ${c}$.\n**Conclusion :** on peut cuisiner pour $${c}$ personnes.` : `**Pour $${c}$ personnes.** $${q} \\times ${c} = ${fT(Q1)}$ ${u}.\n**Conclusion :** il faut $${fT(Q1)}$ ${u} ${ingr}.`}`,
fautes: [{ a: q, m: `C'est la quantité pour une seule personne. Il reste une étape.` }, ...(inv ? [{ a: this.roundNum(Q1 / p, 2), m: `Tu as divisé la quantité disponible par $${p}$. Cherche plutôt ce qu'il faut pour une seule personne.` }, { a: this.roundNum(p * Q0 / Q1, 2), m: 'Le quotient est à l\'envers : avec plus d\'ingrédients, peut-on cuisiner pour plus ou pour moins de personnes ?' }]
: [{ a: Q0 + c - p, m: 'Tu as ajouté le même nombre aux deux grandeurs. Dans une situation de proportionnalité, on **multiplie** par un même nombre.' }, { a: this.roundNum(Q0 * p / c, 2), m: 'Le quotient est à l\'envers : s\'il y a plus de personnes, faut-il plus ou moins d\'ingrédients ?' }, { a: Q0 * c, m: `La quantité donnée correspond déjà à $${p}$ personnes, et non à une seule. Il manque une division.` }])].filter((x, i, l) => x.a > 0 && x.a !== ans && l.findIndex((y) => y.a === x.a) === i),
_v: { k: '4P1.recette' }
});
} else {
const kg = this.randInt(3, 7);
const prixUnitaire = this.randInt(2, 6);
const total = kg * prixUnitaire;
const targetKg = this.randInt(8, 15);
const targetPrix = targetKg * prixUnitaire;
return {
chapterId: '4P1',
tier: 1,
title: "Prix proportionnel à la quantité",
statement: `$${kg}\\text{ kg}$ de pommes coûtent $${total}$ €.\n**Combien coûtent $${targetKg}\\text{ kg}$ de ces mêmes pommes en euros ?**`,
type: "exact",
answer: String(targetPrix),
hint1: `Prix au kilo : $\\frac{${total}}{${kg}} = ${prixUnitaire}$ €/kg. Multiplie par $${targetKg}$.`,
solution: `Prix au kilo : $${total} \\div ${kg} = ${prixUnitaire}$ €/kg.\nPrix pour $${targetKg}\\text{ kg}$ : $${targetKg} \\times ${prixUnitaire} = ${targetPrix}$ €.`
};
}
} else if (t === 2) {
const subType = this.randChoice(['remise_euros', 'prix_apres_remise', 'augmentation', 'trouver_pct']);
if (subType === 'remise_euros') {
const p = this.randChoice([10, 15, 20, 25, 30, 40, 50]);
const prix = this.randChoice([60, 80, 120, 140, 160, 200]);
const remise = (prix * p) / 100;
return {
chapterId: '4P1',
tier: 2,
title: "Calcul du montant d'une réduction",
statement: `Un article coûte $${prix}$ €. Le magasin offre une remise de $${p}\\%$.\n**Quel est le montant de la remise en euros ?**`,
type: "exact",
answer: String(remise),
hint1: `Calcule $\\frac{${p}}{100} \\times ${prix}$.`,
solution: `$$\\text{Remise} = ${prix} \\times \\frac{${p}}{100} = ${remise}\\text{ euros}$$`
};
} else if (subType === 'prix_apres_remise') {
const p = this.randChoice([10, 20, 30, 40]);
const prix = this.randChoice([40, 60, 80, 120, 140, 160, 180, 220]);
const remise = (prix * p) / 100;
const prixFinal = prix - remise;
return {
chapterId: '4P1',
tier: 2,
title: "Prix final après réduction",
statement: `Une veste affichée à $${prix}$ € bénéficie d'une réduction de $${p}\\%$.\n**Quel est son nouveau prix en euros après réduction ?**`,
type: "exact",
answer: String(prixFinal),
hint1: `Montant de la réduction : $\\frac{${p}}{100} \\times ${prix} = ${remise}$ €. Nouveau prix = $${prix} - ${remise}$.`,
solution: `$$\\text{Réduction} = ${prix} \\times \\frac{${p}}{100} = ${remise}\\text{ euros}$$\n$$\\text{Prix final} = ${prix} - ${remise} = ${prixFinal}\\text{ euros}$$`
};
} else if (subType === 'augmentation') {
const p = this.randChoice([2, 3, 4, 5, 6, 8]);
const loyer = this.randChoice([400, 500, 600, 700, 800, 900]);
const hausse = (loyer * p) / 100;
return {
chapterId: '4P1',
tier: 2,
title: "Montant d'une augmentation en pourcentage",
statement: `Un loyer de $${loyer}$ € augmente de $${p}\\%$.\n**Quel est le montant de l'augmentation en euros ?**`,
type: "exact",
answer: String(hausse),
hint1: `Calcule $\\frac{${p}}{100} \\times ${loyer}$.`,
solution: `$$\\text{Augmentation} = ${loyer} \\times \\frac{${p}}{100} = ${hausse}\\text{ euros}$$`
};
} else {
const classe = Math.random() < 0.7;
const total = classe ? this.randChoice([20, 25, 30]) : this.randChoice([300, 400, 500, 600, 800]);
const pct = total === 25 ? this.randChoice([12, 16, 20, 24, 28, 32, 36, 40, 48, 60])
: total === 30 ? this.randChoice([10, 20, 30, 40, 50, 60, 70])
: this.randChoice([10, 15, 20, 25, 30, 35, 40, 45, 55, 60, 65, 70]);
const count = (total * pct) / 100;
return {
chapterId: '4P1',
tier: 2,
title: "Calculer un pourcentage",
statement: `Dans ${classe ? 'une classe' : 'un collège'} de $${total}$ élèves, $${count}$ élèves sont demi-pensionnaires.\n**Quel est le pourcentage d'élèves demi-pensionnaires ?**`,
type: "exact",
answer: String(pct),
hint1: `Formule : $\\frac{${count}}{${total}} \\times 100$.`,
solution: `$$\\frac{${count}}{${total}} \\times 100 = ${pct}$$\nIl y a donc $${pct}\\,\\%$ d'élèves demi-pensionnaires.`
};
}
} else if (t === 3) {
const subType = this.randChoice(['vitesse_1h30', 'vitesse_45min', 'distance_trajet', 'duree_minutes']);
if (subType === 'vitesse_1h30') {
const speed = this.randChoice([50, 56, 60, 64, 70, 72, 76, 80, 84, 88, 90, 94, 96, 100, 104, 110]);
const dist = speed * 1.5;
return {
chapterId: '4P1',
tier: 3,
title: "Vitesse moyenne sur un trajet de 1h30",
statement: `Un automobiliste parcourt une distance de $d = ${dist}\\text{ km}$ en une durée de $1\\text{ h } 30\\text{ min}$.\n**Quelle est sa vitesse moyenne en km/h ?**`,
type: "exact",
answer: String(speed),
hint1: "Convertis la durée en heures décimales : $1\\text{ h } 30\\text{ min} = 1{,}5\\text{ h}$. Formule : $v = d / t$.",
solution: `$$t = 1{,}5\\text{ h}$$\n$$v = \\frac{d}{t} = \\frac{${dist}}{1{,}5} = ${speed}\\text{ km/h}$$`
};
} else if (subType === 'vitesse_45min') {
const speed = this.randChoice([40, 48, 60, 64, 72, 80, 88, 92, 96, 100, 104, 112, 120, 128, 140, 160]);
const dist = (speed * 45) / 60;
return {
chapterId: '4P1',
tier: 3,
title: "Vitesse moyenne sur un trajet de 45 minutes",
statement: `Un train effectue un trajet de $d = ${dist}\\text{ km}$ en une durée de $45\\text{ minutes}$.\n**Quelle est sa vitesse moyenne en km/h ?**`,
type: "exact",
answer: String(speed),
hint1: "$45\\text{ min} = \\frac{45}{60}\\text{ h} = 0{,}75\\text{ h}$. Formule : $v = \\frac{d}{t}$.",
solution: `$$t = 0{,}75\\text{ h}$$\n$$v = \\frac{${dist}}{0{,}75} = ${speed}\\text{ km/h}$$`
};
} else if (subType === 'distance_trajet') {
const speed = this.randChoice([50, 60, 64, 70, 76, 80, 84, 88, 90, 96, 100, 104, 110]);
const dureeH = 2.5;
const dist = speed * dureeH;
return {
chapterId: '4P1',
tier: 3,
title: "Distance parcourue connaissant vitesse et durée",
statement: `Une voiture roule à une vitesse constante de $${speed}\\text{ km/h}$ pendant $2\\text{ h } 30\\text{ min}$.\n**Quelle distance parcourt-elle en km ?**`,
type: "exact",
answer: String(dist),
hint1: "Convertis la durée en heures : $2\\text{ h } 30\\text{ min} = 2{,}5\\text{ h}$. Formule : $d = v \\times t$.",
solution: `$$d = ${speed} \\times 2{,}5 = ${dist}\\text{ km}$$`
};
} else {
const speed = this.randChoice([30, 45, 60, 75, 90, 120]);
const minutes = this.randChoice([10, 12, 15, 20, 30, 36, 40, 45, 48, 50]);
const dist = (speed * minutes) / 60;
return {
chapterId: '4P1',
tier: 3,
title: "Durée d'un trajet en minutes",
statement: `Un motard roule à une vitesse moyenne de $${speed}\\text{ km/h}$ et parcourt une distance de $${this.formatDecimal(dist)}\\text{ km}$.\n**Combien de minutes a duré son trajet ?**`,
type: "exact",
answer: String(minutes),
hint1: `Temps en heures : $t = \\frac{d}{v} = \\frac{${this.formatDecimal(dist)}}{${speed}}\\text{ h}$. Multiplie par 60 pour obtenir les minutes.`,
solution: `$$t = \\frac{${this.formatDecimal(dist)}}{${speed}}\\text{ h} = \\frac{${this.formatDecimal(dist)}}{${speed}} \\times 60\\text{ min} = \\frac{${this.formatDecimal(dist)} \\times 60}{${speed}}\\text{ min} = ${minutes}\\text{ minutes}$$`
};
}
} else {
const who = this.randChoice([
{ name: 'Un cycliste', vmin: 10, vmax: 35, dmax: 60 },
{ name: 'Un automobiliste', vmin: 40, vmax: 130, dmax: 300 },
{ name: 'Un motard', vmin: 30, vmax: 110, dmax: 200 },
{ name: 'Un coureur à pied', vmin: 6, vmax: 18, dmax: 15 }
]);
let d, v1, v2, t1, t2, vMoy;
do {
t1 = this.randChoice([0.5, 1, 1.5, 2, 2.5, 3]);
t2 = this.randChoice([0.5, 1, 1.5, 2, 2.5, 3, 4]);
v1 = this.randInt(who.vmin, who.vmax);
d = v1 * t1;
v2 = d / t2;
vMoy = this.roundNum((2 * d) / (t1 + t2));
} while (t1 === t2 || !Number.isInteger(d) || d > who.dmax || !Number.isInteger(v2) || v2 < who.vmin || v2 > who.vmax || Math.round(vMoy * 10) / 10 !== vMoy);
const fd = (x) => this.formatDecimal(x);
const tt = this.roundNum(t1 + t2);
return {
chapterId: '4P1',
tier: 4,
title: "Défi : Vitesse moyenne sur deux étapes (Le piège de la moyenne)",
statement: `${who.name} parcourt un trajet de $${2 * d}\\text{ km}$ en deux tronçons égaux :\n- Il parcourt les premiers $${d}\\text{ km}$ à la vitesse de $${v1}\\text{ km/h}$.\n- Il parcourt les $${d}\\text{ km}$ restants à la vitesse de $${v2}\\text{ km/h}$.\n\n**Quelle est sa vitesse moyenne sur l'ensemble des $${2 * d}\\text{ km}$ en km/h ?**`,
type: "exact",
answer: String(vMoy),
hint1: `Attention : la vitesse moyenne n'est PAS la moyenne de $${v1}$ et $${v2}$ !\nCalcule le temps passé sur chaque tronçon : $t_1 = \\frac{${d}}{${v1}} = ${fd(t1)}\\text{ h}$ et $t_2 = \\frac{${d}}{${v2}} = ${fd(t2)}\\text{ h}$. Puis applique $v = \\frac{d_{\\text{total}}}{t_{\\text{total}}}$.`,
solution: `1. Durée du premier tronçon :\n$$t_1 = \\frac{${d}\\text{ km}}{${v1}\\text{ km/h}} = ${fd(t1)}\\text{ h}$$\n2. Durée du second tronçon :\n$$t_2 = \\frac{${d}\\text{ km}}{${v2}\\text{ km/h}} = ${fd(t2)}\\text{ h}$$\n3. Durée totale : $t_{\\text{total}} = ${fd(t1)} + ${fd(t2)} = ${fd(tt)}\\text{ h}$.\n4. Vitesse moyenne globale :\n$$v_{\\text{moy}} = \\frac{${2 * d}\\text{ km}}{${fd(tt)}\\text{ h}} = ${fd(vMoy)}\\text{ km/h}$$`
};
}
},
_h4_fams4P1(t) {
const Q = o => this._h4_Q('4P1', t, o);
const fd = v => this.formatDecimal(v);
const COEF = 'Augmenter une quantité de $t\\,\\%$ revient à la multiplier par $1 + \\frac{t}{100}$ ; la diminuer de $t\\,\\%$ revient à la multiplier par $1 - \\frac{t}{100}$. Ce nombre est le **coefficient multiplicateur**.';
const RATIO = 'Partager une quantité selon le ratio $a : b$ (ou $a : b : c$), c\'est la partager en $a + b$ (ou $a + b + c$) parts égales et en attribuer $a$ à la première personne, $b$ à la deuxième, etc.';
const QUOT = 'Une grandeur quotient s\'obtient en divisant deux grandeurs : vitesse $= \\frac{\\text{distance}}{\\text{durée}}$, débit $= \\frac{\\text{volume}}{\\text{durée}}$, prix unitaire $= \\frac{\\text{prix}}{\\text{quantité}}$. On garde les unités : km/h, L/min, €/kg…';
const MVC = 'Masse volumique $= \\frac{\\text{masse}}{\\text{volume}}$ (en g/cm³) et concentration $= \\frac{\\text{masse dissoute}}{\\text{volume de solution}}$ (en g/L) : ce sont des grandeurs quotients.';
const names = [['Alice', 'Bruno'], ['Chloé', 'Dylan'], ['Emma', 'Farid'], ['Inès', 'Jules']];
const PAL = '**Pour aller plus loin** (notion étudiée en 3e).\n';
const M = (o, good, bad) => this._h4_mcq('4P1', t, o, good, bad);
const th = n => this.formatThousands(n);
const TAB_OUI = 'Oui : on multiplie toujours par le même nombre pour passer de la première ligne à la deuxième.';
const TAB_AJOUT = 'Non : on ajoute toujours le même nombre, et les quotients ne sont pas égaux.';
const TAB_NON = 'Non : les quotients ne sont pas tous égaux, et on n\'ajoute pas non plus toujours le même nombre.';
const GRA_OUI = 'Oui : les points sont alignés avec l\'origine du repère.';
const GRA_DROITE = 'Non : les points sont alignés, mais la droite ne passe pas par l\'origine.';
const GRA_NON = 'Non : les points ne sont pas alignés.';
const T = {
1: [
() => {
const [l1, l2] = this.randChoice([['Masse (kg)', 'Prix (en euros)'], ['Durée (h)', 'Distance (km)'], ['Longueur (m)', 'Prix (en euros)'], ['Durée (min)', 'Volume (L)']]);
const x = this.shuffle([2, 3, 4, 5, 6, 8, 10, 12]).slice(0, 3).sort((u, v) => u - v);
const k = this.randInt(2, 9), b = this.randInt(1, 9), e = this.randChoice([-1, 1]);
const j = this.randChoice([1, 2]), o = 3 - j;
const kind = this.randChoice(['prop', 'ajout', 'rompu']);
const y = kind === 'prop' ? x.map(v => k * v) : kind === 'ajout' ? x.map(v => v + b) : x.map((v, i) => k * v + (i === j ? e : 0));
const good = kind === 'prop' ? TAB_OUI : kind === 'ajout' ? TAB_AJOUT : TAB_NON;
const q0 = `\\frac{${y[0]}}{${x[0]}}`, q1 = `\\frac{${y[1]}}{${x[1]}}`, q2 = `\\frac{${y[2]}}{${x[2]}}`, qo = `\\frac{${y[o]}}{${x[o]}}`;
const fin = kind === 'prop' ? `**Conclusion :** c'est un tableau de proportionnalité, de coefficient $${k}$.` : '**Conclusion :** ce n\'est pas un tableau de proportionnalité.';
const sol = kind === 'prop'
? `Pour chaque colonne, on calcule le quotient de la deuxième ligne par la première : $${q0} = ${k}$, $${q1} = ${k}$ et $${q2} = ${k}$.\nCes quotients sont tous égaux à $${k}$ : on multiplie toujours par ce nombre.`
: kind === 'ajout'
? `On compare les colonnes : $${x[0]} + ${b} = ${y[0]}$, $${x[1]} + ${b} = ${y[1]}$ et $${x[2]} + ${b} = ${y[2]}$ : on ajoute toujours $${b}$.\nLes quotients ne sont pas égaux : les produits en croix $${y[0]} \\times ${x[1]} = ${y[0] * x[1]}$ et $${y[1]} \\times ${x[0]} = ${y[1] * x[0]}$ sont différents.`
: `$${q0} = ${k}$ et $${qo} = ${k}$, mais $${k} \\times ${x[j]} = ${k * x[j]}$ alors que le tableau donne $${y[j]}$ : les quotients ne sont pas tous égaux.\nOn n'ajoute pas non plus toujours le même nombre : $${y[0]} - ${x[0]} = ${y[0] - x[0]}$ et $${y[o]} - ${x[o]} = ${y[o] - x[o]}$.`;
return M({
title: 'Reconnaître un tableau de proportionnalité',
statement: `Voici un tableau de valeurs :\n$$\\begin{array}{|c|c|c|c|} \\hline \\text{${l1}} & ${x[0]} & ${x[1]} & ${x[2]} \\\\ \\hline \\text{${l2}} & ${y[0]} & ${y[1]} & ${y[2]} \\\\ \\hline \\end{array}$$\n**Ce tableau est-il un tableau de proportionnalité ?**`,
hint1: 'Pour chaque colonne, calcule le quotient du nombre de la deuxième ligne par celui de la première, puis compare ces quotients.',
hint2: `Les quotients à comparer sont $${q0}$, $${q1}$ et $${q2}$. S'ils ne sont pas tous égaux, regarde aussi la différence entre les deux lignes, colonne par colonne.`,
solution: `${sol}\n${fin}`,
_v: { k: '4P1.tableau', x, y }
}, good, [TAB_OUI, TAB_AJOUT, TAB_NON].filter(s => s !== good));
},
() => {
const [xl, yl, dsc, sxs, sys, kmin, kmax] = this.randChoice([
['masse (kg)', 'prix (€)', 'le prix de pommes vendues en vrac en fonction de leur masse', [1, 2], [2, 5, 10], 1, 6],
['durée (h)', 'distance (km)', 'la distance parcourue par un randonneur en fonction de la durée de marche', [1], [2, 5], 3, 6],
['volume (L)', 'prix (€)', 'le prix d\'une huile d\'olive vendue en vrac en fonction du volume acheté', [1, 2], [5, 10], 5, 15],
['durée (min)', 'volume (L)', 'le volume d\'eau dans un réservoir en fonction de la durée de remplissage', [1, 2, 5], [2, 5, 10], 1, 20],
['longueur (m)', 'prix (€)', 'le prix d\'un ruban en fonction de sa longueur', [1, 2, 5], [2, 5, 10], 0.5, 3]
]);
const kind = this.randChoice(['prop', 'droite', 'courbe']);
let nx, ny, sx, sy, pts, y0 = 0;
for (;;) {
nx = this.randChoice([5, 6, 8]); ny = this.randChoice([5, 6, 8]); sx = this.randChoice(sxs); sy = this.randChoice(sys);
const okK = (dy) => dy / (nx * sx) >= kmin && dy / (nx * sx) <= kmax;
const okLoc = (pente) => pente >= kmin / 2 && pente <= 2 * kmax;
if (kind === 'prop') {
const js = []; for (let j = 2; j <= ny; j++) if (okK(j * sy)) js.push(j);
if (!js.length) continue;
pts = [[0, 0], [nx * sx, this.randChoice(js) * sy]];
} else if (kind === 'droite') {
const g = this.randInt(1, Math.floor(ny / 2));
const js = []; for (let j = g + 1; j <= ny; j++) if (okK((j - g) * sy)) js.push(j);
if (!js.length) continue;
y0 = g * sy;
pts = [[0, y0], [nx * sx, this.randChoice(js) * sy]];
} else {
if (!okK(ny * sy)) continue;
const forme = this.randChoice(['convexe', 'concave', 'brisee']);
if (forme === 'brisee') {
const coudes = [];
for (let m = 1; m < nx; m++) for (let a = 1; a < ny; a++) {
if (Math.abs(a * nx - ny * m) >= nx && okLoc((a * sy) / (m * sx)) && okLoc(((ny - a) * sy) / ((nx - m) * sx))) coudes.push([m, a]);
}
if (!coudes.length) continue;
const [m, a] = this.randChoice(coudes);
pts = [[0, 0], [m * sx, a * sy], [nx * sx, ny * sy]];
} else {
const al = this.randChoice([0.6, 0.7]);
const f = t => (forme === 'convexe' ? (1 - al) * t + al * t * t : (1 + al) * t - al * t * t);
pts = [];
for (let i = 0; i <= nx; i++) pts.push([i * sx, this.roundNum(ny * sy * f(i / nx), 4)]);
if (!pts.slice(1).every((p, i) => okLoc((p[1] - pts[i][1]) / sx))) continue;
}
}
break;
}
const xs = { min: 0, max: nx * sx, step: sx }, ys = { min: 0, max: ny * sy, step: sy };
const good = kind === 'prop' ? GRA_OUI : kind === 'droite' ? GRA_DROITE : GRA_NON;
const sol = kind === 'prop'
? 'La ligne tracée est une droite, donc les points sont alignés, et cette droite passe par l\'origine du repère.\n**Conclusion :** ce graphique traduit une situation de proportionnalité.'
: kind === 'droite'
? `La ligne tracée est bien une droite, mais elle coupe l'axe vertical à la graduation $${y0}$ et non en $0$ : elle ne passe pas par l'origine du repère.\n**Conclusion :** ce graphique ne traduit pas une situation de proportionnalité.`
: 'La ligne tracée part de l\'origine du repère, mais ce n\'est pas une droite : les points ne sont pas alignés.\n**Conclusion :** ce graphique ne traduit pas une situation de proportionnalité.';
return M({
title: 'Reconnaître graphiquement la proportionnalité',
statement: `Le graphique donne ${dsc}.\n${this._h4_svgCurve(pts, xs, ys, xl, yl)}\n**Ce graphique traduit-il une situation de proportionnalité ?**`,
hint1: 'Une situation de proportionnalité est représentée par des points alignés avec l\'origine du repère : vérifie les deux conditions, la ligne droite et le passage par l\'origine.',
hint2: `Pour la valeur $0$ de l'axe horizontal, la ligne tracée se trouve à la graduation $${y0}$ de l'axe vertical. Regarde maintenant si cette ligne est droite.`,
solution: sol,
_v: { k: '4P1.graphe', pts }
}, good, [GRA_OUI, GRA_DROITE, GRA_NON].filter(s => s !== good));
},
() => {
const a = this.randInt(1, 5), b = this.randInt(1, 6, [a]), u = this.randInt(2, 15), tot = (a + b) * u;
const [n1, n2] = this.randChoice(names); const who = a === 1 ? 1 : b === 1 ? 0 : this.randChoice([0, 1]);
return Q({
title: 'Partage selon un ratio',
statement: `${n1} et ${n2} se partagent $${tot}$ € dans le ratio $${a} : ${b}$ (${n1} reçoit $${a}$ part${a > 1 ? 's' : ''} quand ${n2} en reçoit $${b}$).\n**Combien d'euros reçoit ${who ? n2 : n1} ?**`,
answer: String((who ? b : a) * u),
hint1: 'Commence par compter le nombre total de parts, puis calcule la valeur d\'une part.',
hint2: RATIO,
solution: `**Étape 1 (nombre de parts).** $${a} + ${b} = ${a + b}$ parts.\n**Étape 2 (valeur d'une part).** $${tot} \\div ${a + b} = ${u}$ €.\n**Étape 3.** ${who ? n2 : n1} reçoit $${who ? b : a} \\times ${u} = ${(who ? b : a) * u}$ €.\n**Conclusion :** ${who ? n2 : n1} reçoit $${(who ? b : a) * u}$ €.`,
_v: { k: '4P1.ratio', parts: [a, b], tot, i: who }
});
}
],
2: [
() => {
if (Math.random() < 0.35) {
const p = this.randChoice([5, 10, 12, 15, 20, 25, 30, 40, 3, 8, 50, 2]); const up = Math.random() < 0.5;
const c = this.roundNum(1 + (up ? p : -p) / 100);
return Q({
title: 'Pour aller plus loin : coefficient multiplicateur d\'une évolution',
statement: `${PAL}${up ? 'Augmenter' : 'Diminuer'} un prix de $${p}$ % revient à le multiplier par quel nombre ? (écriture décimale)`,
answer: String(c),
hint1: `Le nouveau prix est l'ancien prix ${up ? 'plus' : 'moins'} $${p}$ % de l'ancien prix : factorise par l'ancien prix.`,
hint2: COEF,
solution: `Nouveau prix $= P ${up ? '+' : '-'} \\frac{${p}}{100} \\times P = P \\times \\left(1 ${up ? '+' : '-'} ${fd(p / 100)}\\right) = P \\times ${fd(c)}$.\n**Conclusion :** le coefficient multiplicateur est $${fd(c)}$.`,
_v: { k: '4P1.coef', p, up }
});
}
const p = this.randChoice([5, 10, 15, 20, 25, 30, 40, 12, 8]); const up = Math.random() < 0.5;
const P = this.randInt(2, 40) * 10; const c = this.roundNum(1 + (up ? p : -p) / 100); const v = this.roundNum(P * c);
const obj = this.randChoice(['un vélo', 'un abonnement', 'une console', 'un manteau', 'un loyer mensuel']);
return Q({
title: 'Pour aller plus loin : appliquer une évolution avec le coefficient multiplicateur',
statement: `${PAL}Le prix d'${obj}, qui était de $${P}$ €, ${up ? 'augmente' : 'baisse'} de $${p}$ %.\n**Quel est le nouveau prix (en €) ?** (Utiliser le coefficient multiplicateur.)`,
answer: String(v),
hint1: `Détermine d'abord le coefficient multiplicateur associé à ${up ? 'une hausse' : 'une baisse'} de $${p}$ %, puis multiplie l'ancien prix par ce coefficient.`,
hint2: COEF,
solution: `**Étape 1 (coefficient).** $1 ${up ? '+' : '-'} \\frac{${p}}{100} = ${fd(c)}$.\n**Étape 2 (nouveau prix).** $${P} \\times ${fd(c)} = ${fd(v)}$.\n**Conclusion :** le nouveau prix est $${fd(v)}$ €.`,
_v: { k: '4P1.applique', P, p, up }
});
},
() => {
const a = this.randInt(1, 4), b = this.randInt(2, 5), c = this.randInt(2, 6), u = this.randInt(3, 20), tot = (a + b + c) * u;
const i = this.randInt(a === 1 ? 1 : 0, 2);
const what = this.randChoice([['un ciment', 'kg', ['de ciment', 'de sable', 'de gravier'], 'de mortier'], ['une boisson', 'cL', ['de sirop', 'de jus', 'd\'eau gazeuse'], 'de cocktail'], ['un engrais', 'g', ['d\'azote', 'de phosphore', 'de potassium'], 'd\'engrais']]);
return Q({
title: 'Ratio à trois termes',
statement: `Pour préparer $${tot}$ ${what[1]} ${what[3]}, on mélange les ingrédients dans le ratio $${a} : ${b} : ${c}$ (respectivement ${what[2].join(', ')}).\n**Quelle quantité (en ${what[1]}) ${what[2][i]} faut-il ?**`,
answer: String([a, b, c][i] * u),
hint1: 'Additionne les trois nombres du ratio pour connaître le nombre de parts, puis cherche ce que vaut une part.',
hint2: RATIO,
solution: `**Étape 1.** Nombre de parts : $${a} + ${b} + ${c} = ${a + b + c}$.\n**Étape 2.** Une part vaut $${tot} \\div ${a + b + c} = ${u}$ ${what[1]}.\n**Étape 3.** Il faut $${[a, b, c][i]} \\times ${u} = ${[a, b, c][i] * u}$ ${what[1]} ${what[2][i]}.`,
_v: { k: '4P1.ratio', parts: [a, b, c], tot, i }
});
},
() => {
const [xl, yl, dsc, xu, yu, ks, sxs, ext] = this.randChoice([
['masse (kg)', 'prix (€)', 'le prix de pommes vendues en vrac en fonction de leur masse', 'kg', '€', [2, 3, 4, 5], [1], 9],
['durée (h)', 'distance (km)', 'la distance parcourue par un randonneur en fonction de la durée de marche', 'h', 'km', [3, 4, 5], [1], 2],
['longueur (m)', 'prix (€)', 'le prix d\'un ruban en fonction de sa longueur', 'm', '€', [2, 3, 4, 5], [1, 2], 9],
['durée (min)', 'volume (L)', 'le volume d\'eau versé par un robinet en fonction de la durée', 'min', 'L', [6, 8, 10, 12], [5, 10], 9]
]);
const k = this.randChoice(ks), sx = this.randChoice(sxs), n = this.randChoice([5, 6]);
const sy = k * sx, x0 = sx * this.randInt(n + 1, n + ext), y = k * x0;
const pts = [[0, 0], [n * sx, n * sy]];
return Q({
title: 'Exploiter un graphique de proportionnalité',
statement: `Le graphique donne ${dsc}. C'est une situation de proportionnalité.\n${this._h4_svgCurve(pts, { min: 0, max: n * sx, step: sx }, { min: 0, max: n * sy, step: sy }, xl, yl)}\n**Calculer la valeur (en ${yu}) qui correspond à $${x0}$ ${xu}.**`,
answer: String(y),
hint1: 'Lis sur la droite un couple de valeurs facile à repérer (un point à l\'intersection de deux lignes du quadrillage), puis utilise la proportionnalité.',
hint2: `Sur la droite, on lit le couple ($${sx}$ ${xu} ; $${sy}$ ${yu}). Déduis-en le coefficient de proportionnalité, puis applique-le à la valeur demandée.`,
solution: `On lit sur le graphique le couple ($${sx}$ ${xu} ; $${sy}$ ${yu}).\nCoefficient de proportionnalité : $${sy} \\div ${sx} = ${k}$.\nValeur cherchée : $${x0} \\times ${k} = ${th(y)}$.\n**Conclusion :** la valeur cherchée est $${th(y)}$ ${yu}.`,
_v: { k: '4P1.grapheCoef', pts, x0 }
});
},
() => {
const [obj, un] = this.randChoice([['de tissu', 'm'], ['de peinture', 'L'], ['de cerises', 'kg'], ['de ruban', 'm'], ['de gravier', 'kg']]);
const a = this.randChoice([2, 4, 6, 8, 10]), u = this.randChoice([1.5, 2.5, 3.5, 4.5, 5.5, 7.5]), b = a * u;
const c = this.randInt(3, 15, [a]), v = this.roundNum(c * u);
return Q({
title: 'Quatrième proportionnelle : choisir sa procédure',
statement: `$${a}$ ${un} ${obj} coûtent $${b}$ €. Le prix est proportionnel à la quantité.\n**Combien coûtent $${c}$ ${un} ${obj} (en €) ?**`,
answer: String(v),
hint1: 'Plusieurs procédures conviennent : passage à l\'unité, coefficient de proportionnalité, linéarité ou produit en croix. Choisis la plus simple pour ces nombres.',
hint2: `Par le passage à l'unité : $1$ ${un} coûte $${b} \\div ${a} = ${fd(u)}$ €. Il reste à multiplier par la quantité voulue.`,
solution: `**Passage à l'unité.** $1$ ${un} coûte $${b} \\div ${a} = ${fd(u)}$ €, donc $${c}$ ${un} coûtent $${c} \\times ${fd(u)} = ${fd(v)}$ €.\n**Vérification par le produit en croix.** $\\frac{${b} \\times ${c}}{${a}} = ${fd(v)}$.\n**Conclusion :** cela coûte $${fd(v)}$ €.`,
_v: { k: '4P1.quatrieme', a, b, c }
});
}
],
3: [
() => {
const p1 = this.randChoice([10, 20, 25, 30, 50]), p2 = this.randChoice([10, 20, 25, 40]);
const P = this.randInt(2, 20) * 20;
const c1 = 1 + p1 / 100, c2 = 1 - p2 / 100, v = this.roundNum(P * c1 * c2);
return Q({
title: 'Pour aller plus loin : deux évolutions successives',
statement: `${PAL}Un article coûte $${P}$ €. Son prix augmente de $${p1}$ %, puis le nouveau prix baisse de $${p2}$ %.\n**Quel est le prix final (en €) ?**`,
answer: String(v),
hint1: 'Chaque évolution correspond à une multiplication par un coefficient : applique-les l\'une après l\'autre (la baisse porte sur le prix déjà augmenté).',
hint2: `${COEF} Deux évolutions successives : on multiplie par les deux coefficients (on n'additionne pas les pourcentages).`,
solution: `**Étape 1 (hausse).** Coefficient $1 + \\frac{${p1}}{100} = ${fd(c1)}$ : $${P} \\times ${fd(c1)} = ${fd(this.roundNum(P * c1))}$ €.\n**Étape 2 (baisse).** Coefficient $1 - \\frac{${p2}}{100} = ${fd(c2)}$ : $${fd(this.roundNum(P * c1))} \\times ${fd(c2)} = ${fd(v)}$ €.\n**Conclusion :** le prix final est $${fd(v)}$ € ${v === P ? '(identique au prix initial)' : v > P ? '(plus élevé que le prix initial)' : '(plus bas que le prix initial : une hausse puis une baisse ne se compensent pas)'}.`,
_v: { k: '4P1.succ', P, p1, p2 }
});
},
() => {
const P = this.randInt(4, 40) * 5; const p = this.randChoice([10, 20, 30, 40, 5, 15, 25, 60]); const up = Math.random() < 0.5;
const N = this.roundNum(P * (1 + (up ? p : -p) / 100));
return Q({
title: 'Pour aller plus loin : retrouver un pourcentage d\'évolution',
statement: `${PAL}Un abonnement passe de $${P}$ € à $${fd(N)}$ €.\n**De quel pourcentage a-t-il ${up ? 'augmenté' : 'diminué'} ?** (réponse en %)`,
answer: String(p),
hint1: 'Calcule le coefficient multiplicateur (nouveau prix divisé par ancien prix), puis compare-le à 1.',
hint2: `${COEF} Donc $\\text{coefficient} = \\frac{\\text{nouvelle valeur}}{\\text{ancienne valeur}}$.`,
solution: `**Étape 1 (coefficient).** $\\frac{${fd(N)}}{${P}} = ${fd(this.roundNum(N / P))}$.\n**Étape 2.** $${fd(this.roundNum(N / P))} = 1 ${up ? '+' : '-'} ${fd(p / 100)}$, et $${fd(p / 100)} = \\frac{${p}}{100}$.\n**Conclusion :** l'abonnement a ${up ? 'augmenté' : 'diminué'} de $${p}$ %.`,
_v: { k: '4P1.taux', P, N }
});
},
() => {
const d = this.randChoice([4, 5, 6, 8, 10, 12, 15]), m = this.randInt(2, 6), V = d * this.randInt(8, 30);
const rv = d * m;
return Q({
title: 'Grandeur quotient : débit',
statement: `Un robinet remplit un bac de $${rv}$ L en $${m}$ minutes, avec un débit constant.\n**Combien de minutes faut-il pour remplir une cuve de $${V}$ L ?**`,
answer: String(V / d),
hint1: 'Calcule d\'abord le débit du robinet (en litres par minute), puis le temps nécessaire pour la cuve.',
hint2: QUOT,
solution: `**Étape 1 (débit).** $\\frac{${rv}\\text{ L}}{${m}\\text{ min}} = ${d}$ L/min.\n**Étape 2 (durée).** $${V} \\div ${d} = ${V / d}$ min.\n**Conclusion :** il faut $${V / d}$ minutes.`,
_v: { k: '4P1.debit', rv, m, V }
});
},
() => {
if (Math.random() < 0.6) {
const [app, P] = this.randChoice([['Un radiateur', 1000], ['Un radiateur', 1500], ['Un radiateur', 2000], ['Un four', 2500], ['Un chauffe-eau', 3000], ['Un ordinateur portable', 50], ['Une lampe', 20], ['Une lampe', 60]]);
const h = this.randChoice([2, 3, 4, 5, 6, 8, 10]), kW = this.roundNum(P / 1000), E = this.roundNum(P * h / 1000);
return Q({
title: 'Grandeur produit : énergie',
statement: `${app} de puissance $${th(P)}$ W fonctionne pendant $${h}$ h.\n**Quelle énergie cet appareil consomme-t-il, en kWh ?**`,
answer: String(E),
hint1: 'L\'énergie est une grandeur produit : énergie = puissance × durée. Exprime la puissance en kilowatts et la durée en heures.',
hint2: `$${th(P)}$ W $= ${fd(kW)}$ kW. Il reste à multiplier cette puissance par la durée.`,
solution: `**Étape 1 (conversion).** $${th(P)}$ W $= ${fd(kW)}$ kW.\n**Étape 2 (produit).** $${fd(kW)} \\times ${h} = ${fd(E)}$.\n**Conclusion :** cet appareil consomme $${fd(E)}$ kWh.`,
_v: { k: '4P1.energie', P, h }
});
}
const n = this.randInt(30, 60), d = this.randChoice([20, 30, 40, 50, 60, 80, 100, 120, 150]);
return Q({
title: 'Grandeur produit : trafic',
statement: `Un autocar transporte $${n}$ passagers sur un trajet de $${d}$ km. Le trafic se mesure en passagers-kilomètres (nombre de passagers multiplié par le nombre de kilomètres parcourus).\n**Quel est le trafic assuré pour ce trajet, en passagers-kilomètres ?**`,
answer: String(n * d),
hint1: 'Le trafic est une grandeur produit : multiplie le nombre de passagers par la distance parcourue.',
hint2: `Il s'agit de calculer le produit de $${n}$ par $${d}$ : tu peux calculer $${n} \\times ${d / 10}$, puis multiplier le résultat par $10$.`,
solution: `**Produit.** $${n} \\times ${d} = ${th(n * d)}$.\n**Conclusion :** le trafic est de $${th(n * d)}$ passagers-kilomètres.`,
_v: { k: '4P1.produit', a: n, b: d }
});
},
() => {
const c = this.randChoice([5, 10, 15, 20, 25, 30, 35, 40, 50]);
if (this.randChoice([true, false])) {
const V = this.randChoice([0.5, 1.5, 2, 2.5, 3, 4, 5, 6]), m = this.roundNum(c * V);
return Q({
title: 'Concentration : masse à dissoudre',
statement: `Une eau salée a une concentration en sel de $${c}$ g/L.\n**Quelle masse de sel (en g) contiennent $${fd(V)}$ L de cette eau salée ?**`,
answer: String(m),
hint1: 'La masse dissoute est proportionnelle au volume de solution : masse = concentration × volume.',
hint2: `Chaque litre de solution contient $${c}$ g de sel. Il reste à multiplier par le nombre de litres.`,
solution: `**Produit.** masse $= ${c} \\times ${fd(V)} = ${fd(m)}$ g.\n**Conclusion :** la solution contient $${fd(m)}$ g de sel.`,
_v: { k: '4P1.produit', a: c, b: V }
});
}
const V = this.randChoice([2, 3, 4, 5, 6, 8, 12]), m = c * V;
return Q({
title: 'Concentration : volume de solution',
statement: `On dispose de $${m}$ g de sucre, et l'on prépare une boisson sucrée de concentration $${c}$ g/L en utilisant tout ce sucre.\n**Quel volume de boisson (en L) obtient-on ?**`,
answer: String(V),
hint1: 'Concentration = masse ÷ volume, donc volume = masse ÷ concentration.',
hint2: `On cherche combien de fois $${c}$ g de sucre, la quantité contenue dans un litre, entrent dans $${m}$ g.`,
solution: `**Quotient.** volume $= \\frac{${m}}{${c}} = ${V}$ L.\n**Conclusion :** on obtient $${V}$ L de boisson.`,
_v: { k: '4P1.quotient', a: m, b: c }
});
},
() => {
const form = this.randChoice(['mv', 'masse', 'conc']);
if (form === 'conc') {
const c = this.randChoice([5, 10, 15, 20, 25, 30, 35]), V = this.randChoice([2, 4, 5, 8, 10]), m = c * V;
return Q({
title: 'Grandeur quotient : concentration',
statement: `On prépare $${V}$ L d'eau salée en dissolvant $${m}$ g de sel.\n**Quelle est la concentration en sel de cette solution (en g/L) ?**`,
answer: String(c),
hint1: 'La concentration est le quotient de la masse dissoute par le volume de la solution.',
hint2: MVC,
solution: `**Quotient.** $\\frac{${m}\\text{ g}}{${V}\\text{ L}} = ${c}$ g/L.\n**Conclusion :** la concentration est de $${c}$ g/L.`,
_v: { k: '4P1.quotient', a: m, b: V }
});
}
const [mat, rho, nom] = this.randChoice([['d\'aluminium', 2.7, 'L\'aluminium'], ['de fer', 7.8, 'Le fer'], ['de cuivre', 8.9, 'Le cuivre'], ['de glace', 0.9, 'La glace'], ['de verre', 2.5, 'Le verre'], ['de béton', 2.4, 'Le béton'], ['de plomb', 11.3, 'Le plomb'], ['d\'argent', 10.5, 'L\'argent']]);
const V = this.randChoice([10, 20, 30, 50, 100]), m = this.roundNum(rho * V);
if (form === 'mv') {
return Q({
title: 'Grandeur quotient : masse volumique',
statement: `Un bloc ${mat} a une masse de $${fd(m)}$ g pour un volume de $${V}$ cm³.\n**Quelle est sa masse volumique (en g/cm³) ?**`,
answer: String(rho),
hint1: 'La masse volumique est le quotient de la masse par le volume.',
hint2: MVC,
solution: `**Quotient.** $\\frac{${fd(m)}\\text{ g}}{${V}\\text{ cm}^3} = ${fd(rho)}$ g/cm³.\n**Conclusion :** la masse volumique est de $${fd(rho)}$ g/cm³.`,
_v: { k: '4P1.quotient', a: m, b: V }
});
}
return Q({
title: 'Grandeur quotient : calculer une masse',
statement: `${nom} a une masse volumique de $${fd(rho)}$ g/cm³.\n**Quelle est la masse (en g) d'un bloc ${mat} de volume $${V}$ cm³ ?**`,
answer: String(m),
hint1: 'Si masse volumique = masse ÷ volume, alors masse = masse volumique × volume.',
hint2: MVC,
solution: `**Produit.** $${fd(rho)} \\times ${V} = ${fd(m)}$.\n**Conclusion :** le bloc a une masse de $${fd(m)}$ g.`,
_v: { k: '4P1.produit', a: rho, b: V }
});
},
() => {
const q1 = this.randChoice([25, 50, 75, 100, 150, 200, 250, 500]), q2 = this.randChoice([3, 6, 9, 12, 15, 18, 30, 36, 60]);
if (Math.random() < 0.5) {
const r = this.roundNum(q1 * 60 / 1000);
return Q({
title: 'Conversion composée : débit',
statement: `Une pompe a un débit de $${q1}$ L/min.\n**Exprimer ce débit en m³/h.** (On rappelle que $1$ m³ $= 1\\,000$ L.)`,
answer: String(r),
hint1: 'Convertis chaque unité séparément : calcule le volume versé en une heure, en litres, puis exprime-le en m³.',
hint2: `En une heure, soit $60$ minutes, la pompe verse $${q1} \\times 60 = ${th(q1 * 60)}$ L. Il reste à convertir ces litres en m³.`,
solution: `**Étape 1 (durée).** En $60$ minutes : $${q1} \\times 60 = ${th(q1 * 60)}$ L.\n**Étape 2 (volume).** $${th(q1 * 60)}$ L $= ${fd(r)}$ m³.\n**Conclusion :** le débit est de $${fd(r)}$ m³/h.`,
_v: { k: '4P1.debitConv', q: q1, dir: 0 }
});
}
const r = q2 * 1000 / 60;
return Q({
title: 'Conversion composée : débit',
statement: `Une pompe a un débit de $${q2}$ m³/h.\n**Exprimer ce débit en L/min.** (On rappelle que $1$ m³ $= 1\\,000$ L.)`,
answer: String(r),
hint1: 'Convertis chaque unité séparément : le volume en litres, puis la durée en minutes.',
hint2: `$${q2}$ m³ $= ${th(q2 * 1000)}$ L, versés en $60$ minutes. Il reste à diviser par le nombre de minutes.`,
solution: `**Étape 1 (volume).** $${q2}$ m³ $= ${th(q2 * 1000)}$ L, versés en une heure.\n**Étape 2 (durée).** $${th(q2 * 1000)} \\div 60 = ${th(r)}$.\n**Conclusion :** le débit est de $${th(r)}$ L/min.`,
_v: { k: '4P1.debitConv', q: q2, dir: 1 }
});
},
() => {
const R = this.randChoice([10, 20, 30, 40, 50, 60]), Is = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8];
const I1 = this.randChoice(Is), I2 = this.randChoice(Is.filter(x => x !== I1)), U1 = this.roundNum(R * I1), U2 = this.roundNum(R * I2);
const intro = 'Aux bornes d\'un conducteur ohmique, la tension $U$ (en volts) est proportionnelle à l\'intensité $I$ (en ampères) : $U = R \\times I$, où la résistance $R$ est fixée.';
if (Math.random() < 0.5) {
return Q({
title: 'Loi d\'Ohm : une formule de proportionnalité',
statement: `${intro}\nOn mesure $U = ${U1}$ V pour $I = ${fd(I1)}$ A.\n**Quelle est la tension (en V) pour une intensité de $${fd(I2)}$ A ?**`,
answer: String(U2),
hint1: 'La résistance $R$ est le coefficient de proportionnalité entre $I$ et $U$ : calcule-la, puis applique la formule à la nouvelle intensité.',
hint2: `$R = \\frac{U}{I} = \\frac{${U1}}{${fd(I1)}} = ${R}$. Il reste à multiplier $R$ par la nouvelle intensité.`,
solution: `**Étape 1 (coefficient).** $R = \\frac{${U1}}{${fd(I1)}} = ${R}$.\n**Étape 2.** $U = ${R} \\times ${fd(I2)} = ${U2}$.\n**Conclusion :** la tension est de $${U2}$ V.`,
_v: { k: '4P1.ohm', U: U1, I: I1, I2 }
});
}
return Q({
title: 'Loi d\'Ohm : calculer une résistance',
statement: `${intro}\nOn mesure $U = ${U1}$ V pour $I = ${fd(I1)}$ A.\n**Quelle est la valeur de la résistance $R$ (en ohms) ?**`,
answer: String(R),
hint1: 'Dans $U = R \\times I$, la résistance $R$ est le coefficient de proportionnalité : elle s\'obtient par un quotient.',
hint2: `$R = \\frac{U}{I}$, avec $U$ en volts et $I$ en ampères. Remplace par les valeurs mesurées.`,
solution: `**Quotient.** $R = \\frac{U}{I} = \\frac{${U1}}{${fd(I1)}} = ${R}$.\n**Conclusion :** la résistance vaut $${R}$ ohms.`,
_v: { k: '4P1.quotient', a: U1, b: I1 }
});
},
() => {
const c = this.randChoice([0.1, 0.15, 0.2, 0.25, 0.5]), a = this.randChoice([20, 30, 40, 60, 80]), b = this.randChoice([50, 70, 90, 100, 120, 150]);
const l = this.roundNum(a * c), m = this.roundNum(b * c);
return Q({
title: 'Longueur d\'un arc : une relation de proportionnalité',
statement: `La longueur d'un arc de cercle est proportionnelle à l'angle au centre qui l'intercepte. Sur un même cercle, un arc d'angle au centre $${a}^\\circ$ mesure $${fd(l)}$ cm.\n**Quelle est la longueur (en cm) d'un arc d'angle au centre $${b}^\\circ$ ?**`,
answer: String(m),
hint1: 'Cherche la longueur de l\'arc qui correspond à un degré, ou utilise un produit en croix.',
hint2: `Pour un degré : $\\frac{${fd(l)}}{${a}} = ${fd(c)}$ cm. Il reste à multiplier par le nouvel angle.`,
solution: `**Étape 1 (un degré).** $\\frac{${fd(l)}}{${a}} = ${fd(c)}$ cm.\n**Étape 2.** $${b} \\times ${fd(c)} = ${fd(m)}$.\n**Conclusion :** l'arc mesure $${fd(m)}$ cm.`,
_v: { k: '4P1.arc', a, l, b }
});
}
],
4: [
() => {
const p = this.randChoice([10, 20, 25, 30, 40, 15, 35]); const P0 = this.randInt(2, 30) * 20; const P = this.roundNum(P0 * (1 - p / 100));
return Q({
title: 'Pour aller plus loin : retrouver le prix avant réduction',
statement: `${PAL}Pendant les soldes, un article est vendu $${fd(P)}$ € après une réduction de $${p}$ %.\n**Quel était son prix avant la réduction (en €) ?**`,
answer: String(P0),
hint1: 'Le prix soldé est le prix initial multiplié par un coefficient : pour remonter au prix initial, il faut faire l\'opération inverse.',
hint2: `${COEF} Si $\\text{nouveau} = \\text{ancien} \\times c$, alors $\\text{ancien} = \\frac{\\text{nouveau}}{c}$. Attention : ajouter $${p}$ % au prix soldé ne redonne pas le prix initial.`,
solution: `**Étape 1 (coefficient).** $1 - \\frac{${p}}{100} = ${fd(1 - p / 100)}$.\n**Étape 2.** $\\text{Prix initial} \\times ${fd(1 - p / 100)} = ${fd(P)}$, donc $\\text{Prix initial} = \\frac{${fd(P)}}{${fd(1 - p / 100)}} = ${P0}$.\n**Conclusion :** l'article coûtait $${P0}$ €.`,
_v: { k: '4P1.avant', P, p }
});
},
() => {
const a = this.randInt(1, 5), b = this.randInt(2, 7, [a]), u = this.randInt(3, 20);
const [n1, n2] = this.randChoice(names);
return Q({
title: 'Défi : ratio et quantité totale',
statement: `Un gain est partagé entre ${n1} et ${n2} dans le ratio $${a} : ${b}$. ${n2} reçoit $${b * u}$ €.\n**Quel était le montant total du gain (en €) ?**`,
answer: String((a + b) * u),
hint1: `La part de ${n2} correspond à $${b}$ parts : déduis-en la valeur d'une part, puis le nombre total de parts.`,
hint2: RATIO,
solution: `**Étape 1 (une part).** $${b * u} \\div ${b} = ${u}$ €.\n**Étape 2 (nombre de parts).** $${a} + ${b} = ${a + b}$.\n**Étape 3 (total).** $${a + b} \\times ${u} = ${(a + b) * u}$ €.\n**Conclusion :** le gain total était de $${(a + b) * u}$ € (dont $${a * u}$ € pour ${n1}).`,
_v: { k: '4P1.ratioTot', a, b, part: b * u }
});
},
() => {
const [qui, vit] = this.randChoice([['Un cycliste roule', [18, 27, 36]], ['Une voiture roule', [45, 72, 90, 108, 126]], ['Un train à grande vitesse roule', [252, 270, 288, 306]], ['Un guépard court', [81, 90, 99]], ['Un sprinteur court', [27, 36]], ['Un avion de ligne vole', [810, 864, 900]], ['Un faucon en piqué vole', [234, 270, 288]], ['Un cargo avance', [27, 36]], ['Un lièvre court', [54, 63]], ['Un train de marchandises roule', [81, 99, 108]], ['Un hélicoptère vole', [198, 216, 234]], ['Une trottinette électrique roule', [9, 18]]]);
const v = this.randChoice(vit), m = v / 3.6, ms = this.roundNum(m, 4), forme = this.randInt(0, 2), t = this.randInt(2, 9), d = this.roundNum(ms * t, 4), fT = (x) => this.formatThousands(x);
const ans = forme === 0 ? ms : forme === 1 ? v : d, net = (x) => this.roundNum(x, 2);
return Q({
title: 'Défi : convertir une vitesse',
statement: forme === 1 ? `${qui} à $${fd(ms)}$ mètres par seconde (m/s).\n**Quelle est cette vitesse en kilomètres par heure (km/h) ?**` : `${qui} à $${v}$ km/h.\n${forme ? `**À cette vitesse, quelle distance est parcourue en $${t}$ secondes, en mètres ?**` : '**Quelle est cette vitesse en mètres par seconde (m/s) ?**'}`,
answer: String(ans),
hint1: forme === 1 ? 'Convertis séparément : la distance parcourue en une heure (en mètres), puis cette distance en kilomètres.' : `Convertis séparément : la distance parcourue en une heure (en mètres), puis le nombre de secondes dans une heure.${forme ? ' Combien de mètres sont parcourus en une seconde ?' : ''}`,
hint2: `${QUOT} Conversions : $1\\text{ km} = 1\\,000\\text{ m}$ et $1\\text{ h} = 3\\,600\\text{ s}$.`,
solution: forme === 1 ? `**Étape 1.** Une heure dure $3\\,600$ s. En une heure, la distance parcourue est $${fd(ms)} \\times 3\\,600 = ${fT(v * 1000)}$ m.\n**Étape 2.** $${fT(v * 1000)}$ m $= ${v}$ km.\n**Conclusion :** la vitesse est de $${v}$ km/h.`
: `**Étape 1.** En une heure, la distance parcourue est $${v}$ km, soit $${fT(v * 1000)}$ m.\n**Étape 2.** Une heure dure $3\\,600$ s : en une seconde, la distance est $\\frac{${fT(v * 1000)}}{3\\,600} = ${fd(ms)}$ m.\n${forme ? `**Étape 3.** En $${t}$ secondes : $${fd(ms)} \\times ${t} = ${fd(d)}$ m.\n**Conclusion :** la distance parcourue est de $${fd(d)}$ m.` : `**Conclusion :** $${v}$ km/h $= ${fd(ms)}$ m/s.`}`,
fautes: (forme === 1 ? [{ a: net(ms * 3600), m: 'C\'est la distance en **mètres** parcourue en une heure. Il reste à la convertir en kilomètres.' }, { a: net(ms / 3.6), m: 'La conversion est à l\'envers : en une heure, on parcourt bien plus de chemin qu\'en une seconde.' }, { a: net(ms * 60), m: 'C\'est la distance en mètres parcourue en une **minute**. Combien de secondes y a-t-il dans une heure ?' }, { a: net(ms * 60 / 1000), m: 'C\'est la distance en kilomètres parcourue en une **minute**. On demande celle parcourue en une heure.' }]
: [...(forme ? [{ a: ms, m: 'C\'est la distance parcourue en une seule seconde. Relis la durée donnée dans la question.' }, { a: v * t, m: 'Tu as multiplié des kilomètres par heure par des secondes. Convertis d\'abord la vitesse en mètres par seconde.' }] : []), { a: v * 1000, m: 'C\'est la distance en mètres parcourue en une **heure**. Il reste à trouver celle parcourue en une seconde.' }, { a: net(v * 1000 / 60), m: 'C\'est la distance en mètres parcourue en une **minute**. Une heure a $3\\,600$ secondes.' }, { a: net(v * 3.6), m: 'La conversion est à l\'envers : en une seconde, on parcourt bien moins de chemin qu\'en une heure.' }]).filter((x, i, l) => x.a !== ans && l.findIndex((y) => y.a === x.a) === i),
_v: { k: '4P1.conv' }
});
},
() => {
const q = this.randChoice([0.02, 0.04, 0.05, 0.06, 0.08, 0.1, 0.15, 0.25, 0.3, 0.35, 0.5, 0.7, 0.8, 1.2, 1.5, 2, 2.5, 3, 4.5]);
const Ls = Math.round(q * 1000), Lm = Ls * 60;
return Q({
title: 'Défi : conversion composée d\'un débit',
statement: `Le débit d'un cours d'eau est de $${fd(q)}$ m³/s.\n**Exprimer ce débit en L/min.** (On rappelle que $1$ m³ $= 1\\,000$ L.)`,
answer: String(Lm),
hint1: 'Convertis chaque unité séparément : le volume en litres, puis la durée en minutes.',
hint2: `$${fd(q)}$ m³ $= ${th(Ls)}$ L, donc le cours d'eau débite $${th(Ls)}$ L par seconde. Il reste à compter les litres débités en une minute.`,
solution: `**Étape 1 (volume).** $${fd(q)}$ m³ $= ${th(Ls)}$ L : le débit est de $${th(Ls)}$ L/s.\n**Étape 2 (durée).** Une minute dure $60$ s : $${th(Ls)} \\times 60 = ${th(Lm)}$.\n**Conclusion :** le débit est de $${th(Lm)}$ L/min.`,
_v: { k: '4P1.m3s', q }
});
},
() => {
if (Math.random() < 0.5) {
const P = this.randChoice([500, 1000, 1500, 2000]), h = this.randChoice([2, 3, 4, 5, 6]), n = this.randChoice([10, 20, 30]), c = this.randChoice([0.15, 0.2, 0.25]);
const kW = this.roundNum(P / 1000), E = this.roundNum(kW * h * n), C = this.roundNum(E * c);
return Q({
title: 'Défi : énergie consommée et coût',
statement: `Un radiateur de puissance $${th(P)}$ W fonctionne $${h}$ h par jour pendant $${n}$ jours. Le kilowattheure coûte $${fd(c)}$ €.\n**Quel est le coût de ce chauffage (en €) ?**`,
answer: String(C),
hint1: 'Calcule la durée totale en heures, puis l\'énergie en kWh (puissance en kW multipliée par durée en heures), puis le coût.',
hint2: `Durée totale : $${h} \\times ${n} = ${h * n}$ h. Puissance : $${fd(kW)}$ kW. Calcule l'énergie, puis multiplie-la par le prix du kilowattheure.`,
solution: `**Étape 1 (durée).** $${h} \\times ${n} = ${h * n}$ h.\n**Étape 2 (énergie).** $${th(P)}$ W $= ${fd(kW)}$ kW et $${fd(kW)} \\times ${h * n} = ${fd(E)}$ : l'énergie consommée est de $${fd(E)}$ kWh.\n**Étape 3 (coût).** $${fd(E)} \\times ${fd(c)} = ${fd(C)}$.\n**Conclusion :** le chauffage coûte $${fd(C)}$ €.`,
_v: { k: '4P1.energieCout', P, h, n, c }
});
}
const n1 = this.randInt(30, 55), d1 = this.randChoice([40, 60, 80, 100]), n2 = this.randInt(20, 50), d2 = this.randChoice([30, 50, 70, 90]);
const A = n1 * d1, B = n2 * d2;
return Q({
title: 'Défi : trafic sur deux trajets',
statement: `Un autocar effectue deux trajets dans la journée : $${n1}$ passagers sur $${d1}$ km, puis $${n2}$ passagers sur $${d2}$ km. Le trafic se mesure en passagers-kilomètres (nombre de passagers multiplié par le nombre de kilomètres parcourus).\n**Quel est le trafic total de la journée, en passagers-kilomètres ?**`,
answer: String(A + B),
hint1: 'Calcule le trafic de chaque trajet (passagers multipliés par kilomètres), puis additionne les deux résultats.',
hint2: `Premier trajet : $${n1} \\times ${d1} = ${th(A)}$ passagers-kilomètres. Calcule le second de la même façon, puis additionne.`,
solution: `**Étape 1.** Premier trajet : $${n1} \\times ${d1} = ${th(A)}$ passagers-kilomètres.\n**Étape 2.** Second trajet : $${n2} \\times ${d2} = ${th(B)}$ passagers-kilomètres.\n**Étape 3.** $${th(A)} + ${th(B)} = ${th(A + B)}$.\n**Conclusion :** le trafic total est de $${th(A + B)}$ passagers-kilomètres.`,
_v: { k: '4P1.traficTot', n1, d1, n2, d2 }
});
},
() => {
const P = this.randChoice([36, 72, 90, 108, 120, 144, 180]);
const a = this.randChoice([20, 30, 40, 45, 60, 90, 100, 120, 135, 150].filter(x => Number.isInteger(P * x / 180)));
const l = this.roundNum(P * a / 360);
return Q({
title: 'Défi : longueur d\'un arc de cercle',
statement: `Un cercle a une longueur de $${P}$ cm. La longueur d'un arc est proportionnelle à son angle au centre, et un tour complet correspond à $360^\\circ$.\n**Quelle est la longueur (en cm) d'un arc d'angle au centre $${a}^\\circ$ ?**`,
answer: String(l),
hint1: 'Un tour complet, c\'est $360^\\circ$ et la longueur du cercle : place ces valeurs dans un tableau de proportionnalité.',
hint2: `La longueur pour un degré est $\\frac{${P}}{360}$ cm. Il reste à multiplier par l'angle donné.`,
solution: `**Proportionnalité.** $\\ell = \\frac{${a}}{360} \\times ${P} = ${fd(l)}$.\n**Conclusion :** l'arc mesure $${fd(l)}$ cm.`,
_v: { k: '4P1.arcPer', P, a }
});
}
]
};
return T[t];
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
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6qB(ch, t, o) {
const q = Object.assign({ chapterId: ch, tier: t, skill: 'Calculer' }, o);
if (q.type === 'exact' && !q.placeholder) q.placeholder = 'Ex : 12';
return q;
},
_6eurTexB(x) {
const v = this._6r(x);
return Number.isInteger(v) ? this._6tex(v) : v.toFixed(2).replace('.', '{,}');
},
generate6P1(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const mk = (o) => this._6qB('6P1', t, Object.assign({ skill: 'Résoudre' }, o));
const items = [['crêpes', 'crêpe', 2, 4, 15, 38], ['cahiers', 'cahier', 2, 5, 15, 45], ['stylos', 'stylo', 2, 4, 5, 35], ['tickets de bus', 'ticket', 2, 3, 12, 25], ['brioches', 'brioche', 2, 5, 15, 45], ['places de cinéma', 'place', 7, 12, 65, 120], ['pots de peinture', 'pot', 9, 25, 85, 240]];
const scaleBar = (R) => {
const trait = 'stroke="var(--text-main, #334155)" stroke-width="3"';
return this._6svg(170, 60, `<line x1="35" y1="30" x2="135" y2="30" ${trait}/><line x1="35" y1="23" x2="35" y2="37" ${trait}/><line x1="135" y1="23" x2="135" y2="37" ${trait}/>` +
this._6svgText(85, 20, '1 cm', { size: 13 }) + this._6svgText(85, 52, `${R} m`, { size: 13 }), 190).replace('<svg ', `<svg role="img" aria-label="Échelle graphique : un segment de 1 cm représente ${R} m." `);
};
const table = (h1, h2, r1, r2) => `$$\\begin{array}{|l|${r1.map(() => 'c').join('|')}|}\\hline \\text{${h1}} & ${r1.join(' & ')} \\\\ \\hline \\text{${h2}} & ${r2.join(' & ')} \\\\ \\hline \\end{array}$$`;
if (t === 1) {
const sub = this.randChoice(['mult_lin', 'is_prop', 'recipe']);
if (sub === 'mult_lin') {
const [pl, , pMin, pMax] = this.randChoice(items);
const n = this.randInt(2, 6), k = this.randInt(2, 5), price = this.randInt(pMin, pMax);
const P = n * price;
return mk({
title: 'Linéarité multiplicative',
statement: `$${n}$ ${pl} coûtent $${P}$ €. Le prix est proportionnel au nombre d'articles.\n**Combien coûtent $${n * k}$ ${pl} ?**`,
type: 'exact', answer: String(P * k),
hint1: `$${n * k}$, c'est $${k}$ fois $${n}$.`,
hint2: `Le prix est donc multiplié par $${k}$.`,
solution: `$${n * k} = ${n} \\times ${k}$, donc le prix est $${P} \\times ${k} = ${P * k}$ €.`,
_v: { k: '6P1.lin', n, P, m: n * k }
});
}
if (sub === 'is_prop') {
const coef = this.randInt(2, 12);
const xs = this.shuffle([1, 2, 3, 4, 5, 6, 8, 10]).slice(0, 3).sort((a, b) => a - b);
const isP = Math.random() < 0.5;
const ys = xs.map(x => x * coef);
if (!isP) { const i = this.randInt(0, 2); ys[i] += this.randChoice(ys[i] > 2 ? [-2, -1, 1, 2, 3] : [-1, 1, 2, 3]); }
const prop = ys.every((y, i) => y * xs[0] === ys[0] * xs[i]);
const q = mk({
title: 'Reconnaître un tableau de proportionnalité',
statement: `Ce tableau est-il un tableau de proportionnalité ?\n${table("Nombre d'articles", 'Prix (€)', xs, ys)}`,
hint1: 'Dans un tableau de proportionnalité, on passe de la première ligne à la seconde en multipliant toujours par le même nombre.',
hint2: `Calcule $${ys[0]} \\div ${xs[0]}$, $${ys[1]} \\div ${xs[1]}$ et $${ys[2]} \\div ${xs[2]}$.`,
solution: prop ? `On multiplie toujours par $${coef}$ : c'est un tableau de proportionnalité.` : `Les quotients ne sont pas tous égaux (on ne multiplie pas toujours par le même nombre) : ce n'est pas un tableau de proportionnalité.`,
skill: 'Raisonner',
_v: { k: '6P1.isprop', xs, ys }
});
return this._6mcq(q, prop ? 'Oui' : 'Non', ['Oui', 'Non']);
}
const ing = this.randChoice([['farine', 'g'], ['sucre', 'g'], ['lait', 'mL'], ['beurre', 'g'], ['chocolat', 'g']]);
const p = this.randChoice([2, 3, 4, 5, 6]), qty = p * 5 * this.randInt(3, 8);
const f = this.randChoice([2, 3, 4]);
const half = Math.random() < 0.35 && p % 2 === 0;
const p2 = half ? p / 2 : p * f;
return mk({
title: 'Adapter une recette',
statement: `Pour $${p}$ personnes, une recette demande $${qty}$ ${ing[1]} de ${ing[0]}.\n**Quelle quantité de ${ing[0]} faut-il pour $${p2}$ ${p2 > 1 ? 'personnes' : 'personne'} ?** (en ${ing[1]})`,
type: 'exact', answer: String(qty * p2 / p),
hint1: 'Les quantités sont proportionnelles au nombre de personnes.',
hint2: 'Rappel : dans une situation de proportionnalité, si l\'on multiplie (ou divise) une quantité par un nombre, l\'autre est multipliée (ou divisée) par le même nombre.',
solution: half ? `Étape 1 : $${p2} = ${p} \\div 2$ : il y a deux fois moins de personnes.\nÉtape 2 : $${qty} \\div 2 = ${qty / 2}$.\nIl faut $${qty / 2}$ ${ing[1]} de ${ing[0]}.` : `Étape 1 : $${p2} = ${p} \\times ${f}$ : il y a $${f}$ fois plus de personnes.\nÉtape 2 : $${qty} \\times ${f} = ${qty * f}$.\nIl faut $${qty * f}$ ${ing[1]} de ${ing[0]}.`,
_v: { k: '6P1.lin', n: p, P: qty, m: p2 }
});
}
if (t === 2) {
const sub = this.randChoice(['unit', 'additive', 'percent', 'coef']);
if (sub === 'unit') {
const [pl, , , , uMin, uMax] = this.randChoice(items);
const n = this.randInt(2, 9), u = this.randInt(uMin, uMax) / 10;
let m; do { m = this.randInt(2, 12); } while (m % n === 0 || n % m === 0);
const P = this._6r(n * u);
return mk({
title: 'Passage à l\'unité',
statement: `$${n}$ ${pl} coûtent $${this._6eurTexB(P)}$ €. Le prix est proportionnel au nombre d'articles.\n**Combien coûtent $${m}$ ${pl} ?**`,
type: 'exact', answer: this._6ans(u * m), placeholder: 'Ex : 7,2',
hint1: 'Calcule d\'abord le prix d\'un seul article.',
hint2: 'Rappel : passage à l\'unité : on divise le prix total par le nombre d\'articles pour obtenir le prix d\'un article.',
solution: `Prix d'un article : $${this._6eurTexB(P)} \\div ${n} = ${this._6eurTexB(u)}$ €.\nPrix de $${m}$ articles : $${this._6eurTexB(u)} \\times ${m} = ${this._6eurTexB(u * m)}$ €.`,
_v: { k: '6P1.lin', n, P, m }
});
}
if (sub === 'additive') {
const unit = this.randChoice([['Durée (min)', 'Distance (m)', [60, 70, 75, 80, 90, 100, 150, 200]], ['Masse (kg)', 'Prix (€)', [2, 3, 4, 5, 6]], ['Nombre de pages', 'Temps (min)', [2, 3, 4, 5, 6, 8, 10, 12, 15]]]);
const c = this.randChoice(unit[2]);
const a = this.randInt(2, 9);
let b; do { b = this.randInt(2, 9); } while (b === a);
const tx = v => this._6tex(v);
const combos = [
[a + b, `${a} + ${b}`, `${tx(a * c)} + ${tx(b * c)}`],
[2 * a + b, `2 \\times ${a} + ${b}`, `2 \\times ${tx(a * c)} + ${tx(b * c)}`],
[a + 2 * b, `${a} + 2 \\times ${b}`, `${tx(a * c)} + 2 \\times ${tx(b * c)}`]
];
if (b > a && b - a !== a) combos.push([b - a, `${b} - ${a}`, `${tx(b * c)} - ${tx(a * c)}`]);
const [cible, ex, ey] = this.randChoice(combos);
return mk({
title: 'Linéarité : combiner deux colonnes',
statement: `Ce tableau est un tableau de proportionnalité. Compléter la case vide.\n${table(unit[0], unit[1], [a, b, cible], [tx(a * c), tx(b * c), '\\square'])}`,
type: 'exact', answer: String(cible * c),
hint1: 'Cherche comment obtenir le nombre de la case du haut à partir des deux autres nombres de la première ligne (somme, double, différence) : dans un tableau de proportionnalité, on fait le même calcul sur la deuxième ligne.',
hint2: `Ici, $${cible} = ${ex}$.`,
solution: `Comme $${cible} = ${ex}$, la valeur cherchée est $${ey} = ${tx(cible * c)}$.`,
_v: { k: '6P1.lin2', a, b, c, cible }
});
}
if (sub === 'percent') {
const p = this.randChoice([10, 20, 25, 50, 75, 5, 30]);
const N = this.randInt(2, 60) * 20;
return mk({
title: 'Appliquer un pourcentage',
statement: `Calculer $${p} \\, \\%$ de $${N}$.`,
type: 'exact', answer: this._6ans(N * p / 100),
hint1: p === 50 ? 'Pense à une fraction simple : la moitié.' : (p === 25 ? 'Pense à une fraction simple : le quart.' : (p === 10 ? 'Pense à une fraction simple : le dixième.' : `Calcule d'abord dix pour cent (ou un pour cent) de $${N}$, puis adapte.`)),
hint2: `Rappel : prendre $${p} \\, \\%$ d'un nombre, c'est le multiplier par ${p} puis le diviser par cent.`,
solution: `Étape 1 : $${p} \\, \\% = \\frac{${p}}{100}$.\nÉtape 2 : $$\\frac{${p}}{100} \\times ${N} = \\frac{${p} \\times ${N}}{100} = ${this._6tex(N * p / 100)}$$\nDonc $${p} \\, \\%$ de $${N}$ vaut $${this._6tex(N * p / 100)}$.`,
skill: 'Calculer',
_v: { k: '6P1.percent', p, N }
});
}
const eur = x => this._6eurTexB(x), num = x => this._6tex(x);
const entiers = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const cx = this.randChoice([
{ h1: 'Nombre de cahiers', h2: 'Prix (€)', ks: [1.5, 2, 2.5, 3, 3.5, 4, 4.5], fmt: eur,
intro: 'Le prix payé est proportionnel au nombre de cahiers achetés.', sens: v => `un cahier coûte $${eur(v)}$ €` },
{ h1: 'Masse de pommes (kg)', h2: 'Prix (€)', ks: [1.5, 2, 2.5, 3, 3.5], fmt: eur,
intro: 'Le prix payé est proportionnel à la masse de pommes achetée.', sens: v => `un kilogramme de pommes coûte $${eur(v)}$ €` },
{ h1: 'Nombre de sachets', h2: 'Nombre de bonbons', ks: entiers(6, 15), fmt: num,
intro: 'Tous les sachets contiennent le même nombre de bonbons.', sens: v => `chaque sachet contient $${num(v)}$ bonbons` },
{ h1: 'Durée de marche (h)', h2: 'Distance (km)', ks: [3, 3.5, 4, 4.5, 5], fmt: num, xs: [2, 3, 4, 5, 6],
intro: 'Une randonneuse marche à vitesse constante.', sens: v => `la randonneuse parcourt $${num(v)}$ km en une heure` },
{ h1: "Durée d'impression (min)", h2: 'Nombre de pages', ks: entiers(4, 15), fmt: num,
intro: 'Une imprimante imprime toujours au même rythme.', sens: v => `l'imprimante imprime $${num(v)}$ pages par minute` },
{ h1: 'Durée (min)', h2: "Volume d'eau (L)", ks: entiers(6, 15), fmt: num,
intro: 'Un robinet coule toujours avec le même débit.', sens: v => `le robinet débite $${num(v)}$ L d'eau par minute` },
{ h1: 'Nombre de boîtes', h2: "Nombre d'œufs", ks: [6, 12], fmt: num,
intro: "Toutes les boîtes contiennent le même nombre d'œufs.", sens: v => `chaque boîte contient $${num(v)}$ œufs` },
{ h1: 'Nombre de tours de piste', h2: 'Distance (m)', ks: [200, 250, 300, 400], fmt: num,
intro: 'Un coureur fait plusieurs tours de la même piste.', sens: v => `un tour de piste mesure $${num(v)}$ m` }
]);
const k = this.randChoice(cx.ks);
const xs = this.shuffle(cx.xs || [2, 3, 4, 5, 6, 8, 10]).slice(0, 3).sort((a, b) => a - b);
return mk({
title: 'Coefficient de proportionnalité',
statement: `${cx.intro} Ce tableau est un tableau de proportionnalité.\n${table(cx.h1, cx.h2, xs, xs.map(x => cx.fmt(x * k)))}\n**Par quel nombre multiplie-t-on chaque valeur de la première ligne pour obtenir la valeur correspondante de la seconde ?**`,
type: 'exact', answer: this._6ans(k), placeholder: 'Ex : 2,5',
hint1: 'Divise un nombre de la deuxième ligne par le nombre correspondant de la première ligne.',
hint2: `Dans la première colonne : $${xs[0]} \\times \\square = ${cx.fmt(xs[0] * k)}$.`,
solution: `$${cx.fmt(xs[0] * k)} \\div ${xs[0]} = ${this._6tex(k)}$ : le coefficient de proportionnalité est $${this._6tex(k)}$.\nAutrement dit, ${cx.sens(k)}.`,
skill: 'Calculer',
_v: { k: '6P1.coef', x: xs[0], y: this._6r(xs[0] * k) }
});
}
if (t === 3) {
const sub = this.randChoice(['scale', 'scale_rev', 'fourth', 'discount']);
if (sub === 'scale') {
const R = this.randChoice([2, 5, 10, 20, 50, 100, 250, 500]);
const d = this.randInt(2, 15);
const real_m = d * R;
const doc = R <= 20 ? 'plan' : 'carte';
const le = doc === 'plan' ? 'le plan' : 'la carte';
return mk({
title: 'Utiliser une échelle',
statement: `Sur ${doc === 'plan' ? 'un plan' : 'une carte'}, l'échelle graphique indique que $1$ cm représente $${R}$ m.\n${scaleBar(R)}Deux points sont distants de $${d}$ cm sur ${le}.\n**Quelle est la distance réelle, en mètres ?**`,
type: 'exact', answer: this._6ans(real_m),
hint1: `Chaque centimètre sur ${le} représente la même longueur réelle : c'est une situation de proportionnalité.`,
hint2: `$${d}$ cm, c'est $${d}$ fois $1$ cm : la distance réelle est donc $${d}$ fois plus grande que $${R}$ m.`,
solution: `$1$ cm représente $${R}$ m, donc $${d}$ cm représentent $${d} \\times ${R}$ m $= ${this._6tex(real_m)}$ m.`,
_v: { k: '6P1.scale', d, E: R * 100 }
});
}
if (sub === 'scale_rev') {
const R = this.randChoice([10, 20, 50, 100, 200, 500, 1000]);
const d = this.randInt(2, 20);
const real_m = d * R;
const plan = R <= 50;
const le = plan ? 'le plan' : 'la carte';
const objets = plan ? 'Deux bâtiments' : (real_m >= 2000 ? 'Deux villages' : 'Deux carrefours');
return mk({
title: 'Échelle : du réel au plan',
statement: `Sur ${plan ? 'un plan' : 'une carte'}, l'échelle graphique indique que $1$ cm représente $${this._6tex(R)}$ m.\n${scaleBar(this._6txt(R))}${objets} sont à $${this._6tex(real_m)}$ m l'un de l'autre.\n**Quelle distance les sépare sur ${le}, en centimètres ?**`,
type: 'exact', answer: String(d),
hint1: `Les longueurs sur ${le} et les longueurs réelles sont proportionnelles : compare la distance réelle à la longueur représentée par $1$ cm.`,
hint2: `On cherche par quel nombre multiplier $${this._6tex(R)}$ m pour obtenir $${this._6tex(real_m)}$ m.`,
solution: `$1$ cm représente $${this._6tex(R)}$ m, et $${this._6tex(real_m)} \\div ${this._6tex(R)} = ${d}$.\nLa distance sur ${le} est donc $${d}$ cm.`,
_v: { k: '6P1.scalerev', real_m, E: R * 100 }
});
}
if (sub === 'fourth') {
const s = this.randChoice([
{ uMin: 6, uMax: 20, x1s: [2, 3, 4, 5, 6, 8], x2Max: 20, txt: (A, x, y) => [`Un robinet remplit $${A}$ L en $${x}$ minutes.`, `Combien de litres remplit-il en $${y}$ minutes ?`] },
{ uMin: 4, uMax: 9, x1s: [2, 3, 4, 5, 6, 8], x2Max: 20, txt: (A, x, y) => [`Un tracteur consomme $${A}$ L de carburant en $${x}$ heures de travail.`, `Combien de litres consomme-t-il en $${y}$ heures ?`] },
{ uMin: 12, uMax: 20, x1s: [2, 3, 4, 5], x2Max: 7, txt: (A, x, y) => [`Un cycliste roulant à vitesse constante parcourt $${A}$ km en $${x}$ heures.`, `Quelle distance parcourt-il en $${y}$ heures ?`] },
{ uMin: 2, uMax: 5, x1s: [2, 3, 4, 5, 6, 8], x2Max: 9, txt: (A, x, y) => [`$${x}$ kg de pommes coûtent $${A}$ €.`, `Combien coûtent $${y}$ kg de ces pommes ?`] }
]);
const x1 = this.randChoice(s.x1s), u = this.randInt(s.uMin, s.uMax);
let x2; do { x2 = this.randInt(3, s.x2Max); } while (x2 % x1 === 0 || x1 % x2 === 0);
const ctx = s.txt(x1 * u, x1, x2);
return mk({
title: 'Calculer une valeur manquante',
statement: `${ctx[0]} On suppose que c'est une situation de proportionnalité.\n**${ctx[1]}**`,
type: 'exact', answer: String(u * x2),
hint1: 'Utilise le passage à l\'unité : calcule la quantité correspondant à $1$.',
hint2: 'Rappel : dans une situation de proportionnalité, on peut calculer la valeur correspondant à 1, puis multiplier.',
solution: `Pour $1$ : $${x1 * u} \\div ${x1} = ${u}$. Pour $${x2}$ : $${u} \\times ${x2} = ${u * x2}$.`,
_v: { k: '6P1.lin', n: x1, P: x1 * u, m: x2 }
});
}
const p = this.randChoice([10, 20, 25, 50, 30, 15]);
const [obj, nMin, nMax] = this.randChoice([['un vélo', 5, 30], ['un manteau', 3, 10], ['une console', 10, 25], ['un sac à dos', 1, 5], ['une paire de chaussures', 2, 8]]);
const N = this.randInt(nMin, nMax) * 20;
const final = N - N * p / 100;
return mk({
title: 'Réduction en pourcentage',
statement: `${obj.charAt(0).toUpperCase() + obj.slice(1)} coûte $${N}$ €. Pendant les soldes, son prix baisse de $${p} \\, \\%$.\n**Quel est son nouveau prix, en euros ?**`,
type: 'exact', answer: this._6ans(final),
hint1: `Calcule d'abord le montant de la réduction : $${p} \\, \\%$ de $${N}$.`,
hint2: `Rappel : nouveau prix = prix de départ − réduction ; prendre $${p} \\, \\%$ d'un nombre, c'est le multiplier par $\\frac{${p}}{100}$.`,
solution: `Réduction : $\\frac{${p}}{100} \\times ${N} = ${this._6tex(N * p / 100)}$ €.\nNouveau prix : $${N} - ${this._6tex(N * p / 100)} = ${this._6tex(final)}$ €.`,
_hintLeakOk: final === 100,
_v: { k: '6P1.discount', p, N }
});
}
const sub = this.randChoice(['scale_find', 'which_prop', 'offers', 'recipe_dec']);
if (sub === 'scale_find') {
const R = this.randChoice([0.5, 1, 2, 2.5, 5, 10, 20, 50, 100]);
const d = this.randInt(2, 12);
const real_m = this._6r(d * R);
return mk({
title: 'Défi : déterminer une échelle',
statement: `L'échelle graphique d'un plan a été effacée. On sait seulement qu'une longueur réelle de $${this._6tex(real_m)}$ m est représentée par $${d}$ cm sur ce plan.\n**Pour refaire l'échelle graphique, quelle longueur réelle, en mètres, faut-il écrire en face de $1$ cm ?**`,
type: 'exact', answer: this._6ans(R), placeholder: 'Ex : 2,5',
hint1: 'Les longueurs sur le plan et les longueurs réelles sont proportionnelles : passe par la longueur réelle représentée par $1$ cm.',
hint2: `$${d}$ cm représentent $${this._6tex(real_m)}$ m : partage cette longueur réelle en $${d}$ parts égales.`,
solution: `$${this._6tex(real_m)} \\div ${d} = ${this._6tex(R)}$ : $1$ cm sur le plan représente $${this._6tex(R)}$ m.`,
_v: { k: '6P1.scaleunit', d, real_m }
});
}
if (sub === 'which_prop') {
const a = this.randInt(2, 9), b = this.randInt(10, 15), c = this.randInt(2, 9);
const props = [
`Le prix payé pour des baguettes à $${this._6eurTexB(a / 10 + 1)}$ € l'une et le nombre de baguettes achetées.`,
`Le périmètre d'un carré et la longueur de son côté.`,
`La distance parcourue à la vitesse constante de $${b * 5}$ km/h et la durée du trajet.`,
`La masse totale de plusieurs sacs de riz identiques et le nombre de sacs.`,
`La quantité de farine et le nombre de crêpes, en suivant toujours la même recette.`,
`Le nombre de tickets de bus achetés au tarif unique de $${this._6eurTexB(c / 10 + 1)}$ € et le prix payé.`,
`Le nombre de tours de piste de $${b * 20}$ m effectués et la distance parcourue.`,
`La quantité d'essence achetée à prix fixe par litre et le prix payé.`
];
const nonProps = [
`La taille d'un enfant et son âge.`,
`L'aire d'un carré et la longueur de son côté.`,
`Le prix d'un taxi avec une prise en charge de $${a}$ € puis $${this._6eurTexB(c / 10 + 1)}$ € par km, et la distance parcourue.`,
`La température extérieure et l'heure de la journée.`,
`Le nombre de buts marqués par une équipe et le nombre de matchs joués.`,
`La masse d'une personne et sa taille.`,
`Le prix d'un abonnement de $${b}$ € par mois plus $${a}$ € par séance, et le nombre de séances.`,
`La pointure d'un élève et son âge.`,
`Le prix mensuel d'un forfait téléphonique illimité à $${b}$ € et le nombre d'appels passés dans le mois.`
];
const neg = Math.random() < 0.3;
const nom = this.randChoice(['Léa', 'Hugo', 'Inès', 'Noah', 'Jade', 'Adam', 'Chloé', 'Rayan', 'Lina', 'Tom']);
const intro = this.randChoice(['', 'Dans chaque situation, on étudie deux grandeurs.\n', 'Pour chaque situation, demande-toi si doubler une grandeur double l\'autre.\n',
`Pour un exposé, ${nom} a relevé quatre situations où deux grandeurs varient ensemble.\n`, `${nom} doit classer des situations en deux groupes : proportionnalité ou non.\n`]);
const correct = this.randChoice(neg ? nonProps : props);
const q = mk({
title: 'Défi : reconnaître la proportionnalité',
statement: intro + (neg ? 'Parmi ces situations, laquelle **ne relève pas** de la proportionnalité ?' : this.randChoice(['Parmi ces situations, laquelle relève de la **proportionnalité** ?', 'Dans laquelle de ces situations les deux grandeurs sont-elles **proportionnelles** ?'])),
hint1: 'Deux grandeurs sont proportionnelles si l\'on passe de l\'une à l\'autre en multipliant toujours par le même nombre.',
hint2: 'Si l\'on double l\'une, l\'autre doit doubler aussi.',
solution: neg
? `La situation non proportionnelle est : ${correct}\nDoubler une des grandeurs ne double pas l'autre. Dans les autres situations, on passe d'une grandeur à l'autre en multipliant toujours par le même nombre.`
: `La situation proportionnelle est : ${correct}\nDans les autres situations, doubler une grandeur ne double pas l'autre.`,
skill: 'Raisonner',
_v: { k: '6P1.which', correct }
});
return this._6mcq(q, correct, this.shuffle(neg ? props : nonProps).slice(0, 3));
}
if (sub === 'offers') {
const n1 = this.randChoice([2, 3, 4, 5]), n2 = this.randChoice([6, 8, 10, 12]);
const [prod, uMin, uMax] = this.randChoice([['yaourts', 3, 9], ['briques de jus', 6, 18], ['boîtes de thon', 12, 35], ['paquets de mouchoirs', 5, 20]]);
const u1 = this.randInt(uMin, uMax) / 10;
let u2 = this.randInt(uMin, uMax) / 10;
if (Math.random() < 0.2) u2 = u1;
const P1 = this._6r(n1 * u1), P2 = this._6r(n2 * u2);
const correct = u1 < u2 ? 'Offre A' : (u1 > u2 ? 'Offre B' : 'Les deux offres se valent');
const q = mk({
title: 'Défi : comparer deux offres',
statement: `Au supermarché :\n• **Offre A** : $${n1}$ ${prod} pour $${this._6eurTexB(P1)}$ € ;\n• **Offre B** : $${n2}$ ${prod} pour $${this._6eurTexB(P2)}$ €.\n**Quelle offre est la plus avantageuse ?**`,
hint1: 'Calcule le prix d\'un article dans chaque offre.',
hint2: 'Rappel : pour comparer deux offres, on compare les prix pour une même quantité, par exemple le prix d\'un seul article.',
solution: `Offre A : $${this._6eurTexB(P1)} \\div ${n1} = ${this._6eurTexB(u1)}$ € l'article. Offre B : $${this._6eurTexB(P2)} \\div ${n2} = ${this._6eurTexB(u2)}$ € l'article.\nRéponse : ${correct}.`,
skill: 'Raisonner',
_v: { k: '6P1.offers', n1, P1, n2, P2 }
});
return this._6mcq(q, correct, ['Offre A', 'Offre B', 'Les deux offres se valent']);
}
const p = this.randChoice([4, 6, 8]);
const g = this.randChoice([25, 30, 40, 50, 60, 75]), bb = this.randChoice([10, 15, 20, 25]);
let nF, nB;
do { nF = this.randInt(5, 15); nB = this.randInt(5, 15); } while (nF === nB || nF === p || nB === p);
const FA = g * nF, BA = bb * nB, rep = Math.min(nF, nB);
return mk({
title: 'Défi : recette et ingrédient limitant',
statement: `Pour $${p}$ personnes, une recette demande $${this._6tex(p * g)}$ g de farine et $${this._6tex(p * bb)}$ g de beurre. Les quantités sont proportionnelles au nombre de personnes.\nIl reste $${this._6tex(FA)}$ g de farine et $${this._6tex(BA)}$ g de beurre.\n**Pour combien de personnes au maximum peut-on préparer la recette ?**`,
type: 'exact', answer: String(rep), placeholder: 'Ex : 9',
hint1: 'Calcule la quantité de chaque ingrédient pour une seule personne, puis le nombre de personnes que permet chaque stock : c\'est l\'ingrédient qui manque en premier qui fixe le maximum.',
hint2: `Ici, pour une personne il faut $${this._6tex(p * g)} \\div ${p}$ g de farine et $${this._6tex(p * bb)} \\div ${p}$ g de beurre.`,
solution: `Pour $1$ personne : $${this._6tex(p * g)} \\div ${p} = ${g}$ g de farine et $${this._6tex(p * bb)} \\div ${p} = ${bb}$ g de beurre.\nFarine : $${this._6tex(FA)} \\div ${g} = ${nF}$ personnes. Beurre : $${this._6tex(BA)} \\div ${bb} = ${nB}$ personnes.\nC'est ${nF < nB ? 'la farine' : 'le beurre'} qui limite : on peut préparer la recette pour $${rep}$ personnes au maximum.`,
skill: 'Raisonner',
_v: { k: '6P1.limit', p, F: p * g, B: p * bb, FA, BA }
});
}
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6P1'];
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
const F = (n, d) => `\\frac{${n}}{${d}}`;
const mk = (id, t, o) => {
const q = Object.assign({ chapterId: id, tier: t, skill: 'Calculer' }, o);
if (t === 4 && q.title && !/^Défi/.test(q.title)) q.title = `Défi : ${q.title}`;
if (q.type === 'exact' && !q.placeholder) q.placeholder = 'Ex : 12';
return q;
};
const dur = m => { const h = Math.floor(m / 60), r = m % 60; return h ? (r ? `${h} h ${r} min` : `${h} h`) : `${r} min`; };
const table = (h1, h2, r1, r2) => `$$\\begin{array}{|l|${r1.map(() => 'c').join('|')}|}\\hline \\text{${h1}} & ${r1.join(' & ')} \\\\ \\hline \\text{${h2}} & ${r2.join(' & ')} \\\\ \\hline \\end{array}$$`;
G._6X_origWeight('6P1', 1, 3);
G._6X_add('6P1', 1, function () {
const k = this.randInt(2, 9);
const xs = this.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 10]).slice(0, 3).sort((a, b) => a - b);
const ys = xs.map(x => x * k);
const i = this.randInt(1, 2), row = Math.random() < 0.7 ? 'y' : 'x';
const ctx = this.randChoice([['Nombre de paquets', 'Nombre de biscuits'], ['Nombre de tours de piste', 'Distance (hm)'], ['Nombre de boîtes', 'Nombre d\'œufs'], ['Nombre de tickets', 'Prix (€)']]);
const r1 = xs.map((x, j) => (row === 'x' && j === i ? '\\square' : x));
const r2 = ys.map((y, j) => (row === 'y' && j === i ? '\\square' : y));
const j0 = i === 1 ? 0 : 1;
const ans = row === 'y' ? ys[i] : xs[i];
return mk('6P1', 1, {
title: 'Compléter un tableau de proportionnalité',
statement: `Ce tableau est un tableau de proportionnalité. **Quel nombre faut-il écrire dans la case ?**\n${table(ctx[0], ctx[1], r1, r2)}`,
type: 'exact', answer: String(ans),
hint1: 'Utilise une colonne complète pour trouver par quel nombre on multiplie la première ligne.',
hint2: 'Dans un tableau de proportionnalité, on passe de la première ligne à la deuxième en multipliant toujours par le même nombre : le coefficient de proportionnalité.',
solution: `Étape 1 : dans la colonne complète, $${ys[j0]} \\div ${xs[j0]} = ${k}$ : le coefficient de proportionnalité est $${k}$.\nÉtape 2 : ${row === 'y' ? `$${xs[i]} \\times ${k} = ${ys[i]}$` : `on cherche le nombre qui, multiplié par $${k}$, donne $${ys[i]}$ : $${ys[i]} \\div ${k} = ${xs[i]}$`}.\nLe nombre manquant est $${ans}$.`,
skill: 'Calculer',
_v: { k: '6P1.tab', r1: r1.map(v => (v === '\\square' ? null : v)), r2: r2.map(v => (v === '\\square' ? null : v)) }
});
});
G._6X_add('6P1', 1, function () {
const p = this.randChoice([10, 25, 50]);
const pas = p === 25 ? 4 : (p === 50 ? 2 : 10);
const [obj, pMax] = this.randChoice([['Un pull', 60], ['Un jeu de société', 60], ['Une lampe', 80], ['Un ballon', 40], ['Un livre', 30]]);
const N = pas * this.randInt(Math.ceil(8 / pas), Math.floor(pMax / pas));
const how = p === 50 ? 'la moitié' : (p === 25 ? 'le quart' : 'le dixième');
const div = p === 50 ? 2 : (p === 25 ? 4 : 10);
return mk('6P1', 1, {
title: 'Pourcentage simple',
statement: `${obj} coûte $${N}$ €. Le magasin accorde une réduction de $${p} \\, \\%$.\n**Quel est le montant de la réduction, en euros ?**`,
type: 'exact', answer: String(N / div),
hint1: `$${p} \\, \\%$ correspond à une fraction simple du prix : laquelle ?`,
hint2: `Rappel : $${p} \\, \\% = ${F(p, 100)}$ ; un pourcentage est une fraction de dénominateur cent, que l'on peut souvent simplifier.`,
solution: `Étape 1 : $${p} \\, \\% = ${F(p, 100)}$, c'est ${how}.\nÉtape 2 : $${N} \\div ${div} = ${N / div}$.\nLa réduction est de $${N / div}$ €.`,
_v: { k: '6P1.pctsimple', p, N }
});
});
G._6X_add('6P1', 1, function () {
const it = this.randChoice([['cahiers', 'cahiers', 2, 5], ['sandwichs', 'sandwichs', 4, 8], ['tickets de bus', 'tickets', 2, 3], ['places de musée', 'places', 6, 12]]);
const u = this.randInt(it[2], it[3]), a = this.randInt(2, 5);
let b; do { b = this.randInt(2, 7); } while (b === a);
return mk('6P1', 1, {
title: 'Linéarité additive',
statement: `Le prix est proportionnel au nombre d'articles.\n• $${a}$ ${it[0]} coûtent $${a * u}$ €.\n• $${b}$ ${it[0]} coûtent $${b * u}$ €.\n**Combien coûtent $${a + b}$ ${it[1]} ?**`,
type: 'exact', answer: String((a + b) * u),
hint1: `Remarque que $${a + b} = ${a} + ${b}$.`,
hint2: 'Dans une situation de proportionnalité, à la somme de deux quantités correspond la somme des prix.',
solution: `Étape 1 : $${a + b}$ ${it[1]}, c'est $${a}$ ${it[1]} et $${b}$ ${it[1]}.\nÉtape 2 : le prix est donc $${a * u} + ${b * u} = ${(a + b) * u}$ €.\n$${a + b}$ ${it[1]} coûtent $${(a + b) * u}$ €.`,
skill: 'Résoudre',
_v: { k: '6P1.addlin', a, A: a * u, b, B: b * u }
});
});
G._6X_add('6P1', 1, function () {
const c = this.randChoice([
{ a: 'places de concert', b: '€', min: 12, max: 30, txt: 'Le prix payé est proportionnel au nombre de places achetées.', g: 'Le prix' },
{ a: 'cahiers', b: '€', min: 2, max: 5, txt: 'Le prix payé est proportionnel au nombre de cahiers achetés.', g: 'Le prix' },
{ a: 'kg de pommes', b: '€', min: 2, max: 5, txt: 'Le prix payé est proportionnel à la masse de pommes achetée.', g: 'Le prix' },
{ a: 'sachets', b: 'bonbons', min: 6, max: 15, txt: 'Tous les sachets contiennent le même nombre de bonbons.', g: 'Le nombre de bonbons' },
{ a: 'h de marche', b: 'km', min: 3, max: 5, txt: 'Une randonneuse marche à vitesse constante.', g: 'La distance', e: 'e' },
{ a: 'min', b: 'L d\'eau', min: 6, max: 15, txt: 'Un robinet coule toujours avec le même débit.', g: 'Le volume d\'eau' }
]);
const u = this.randInt(c.min, c.max), n = this.randInt(2, 5), k = this.randInt(2, 5);
const inverse = Math.random() < 0.35;
const n1 = inverse ? n * k : n, n2 = inverse ? n : n * k, v1 = n1 * u, v2 = n2 * u;
const fleche = Math.random() < 0.5;
const note = (x, y) => (fleche ? `$${x}$ ${c.a} $\\longrightarrow$ $${y}$ ${c.b}` : `($${x}$ ${c.a} ; $${y}$ ${c.b})`);
return mk('6P1', 1, {
title: fleche ? 'Compléter une notation avec une flèche' : 'Compléter une notation avec des parenthèses',
statement: `${c.txt} On a noté :\n${note(n1, v1)}.\n**Quel nombre faut-il écrire à la place du carré ?** ${note(n2, '\\square')}.`,
type: 'exact', answer: String(v2), placeholder: 'Ex : 45',
hint1: inverse ? `Compare d'abord les valeurs de la première grandeur : $${n1}$, c'est combien de fois $${n2}$ ?` : `Compare d'abord les valeurs de la première grandeur : $${n2}$, c'est combien de fois $${n1}$ ?`,
hint2: `${c.g} est ${inverse ? 'divisé' : 'multiplié'}${c.e || ''} par ce même nombre.`,
solution: inverse
? `$${n2} = ${n1} \\div ${k}$ : on divise par $${k}$, donc on divise aussi la seconde grandeur par $${k}$ : $${v1} \\div ${k} = ${v2}$.\nOn peut écrire : ${note(n2, v2)}.`
: `$${n2} = ${n1} \\times ${k}$ : on multiplie par $${k}$, donc on multiplie aussi la seconde grandeur par $${k}$ : $${v1} \\times ${k} = ${v2}$.\nOn peut écrire : ${note(n2, v2)}.`,
skill: 'Représenter',
_v: { k: '6P1.lin', n: n1, P: v1, m: n2 }
});
});
G._6X_origWeight('6P1', 2, 4);
G._6X_add('6P1', 2, function () {
const ctx = this.randChoice([['Une classe compte', 'élèves', 'sont demi-pensionnaires', 'd\'élèves demi-pensionnaires', [20, 25]], ['Un collège compte', 'élèves', 'sont demi-pensionnaires', 'd\'élèves demi-pensionnaires', [200, 300, 400, 500]], ['Une salle de concert contient', 'places', 'sont occupées', 'de places occupées', [200, 300, 400, 500]], ['Un verger compte', 'arbres', 'sont des pommiers', 'de pommiers', [20, 25, 50, 200, 300]]]);
const N = this.randChoice(ctx[4]);
let p; do { p = this.randChoice([10, 20, 25, 30, 40, 50, 60, 75, 80, 90]); } while ((N * p) % 100 !== 0);
const M = N * p / 100;
return mk('6P1', 2, {
title: 'Exprimer une proportion en pourcentage',
statement: `${ctx[0]} $${N}$ ${ctx[1]}, dont $${M}$ ${ctx[2]}.\n**Quel est le pourcentage ${ctx[3]} ?** (donner le nombre seul, sans le symbole %)`,
type: 'exact', answer: String(p), placeholder: 'Ex : 35',
hint1: `Cherche combien cela représenterait sur $100$ ${ctx[1]} (et non sur $${N}$).`,
hint2: 'Un pourcentage est une proportion exprimée sur 100 : $p \\, \\%$ signifie $p$ sur $100$.',
solution: `Étape 1 : la proportion est $${F(M, N)}$.\nÉtape 2 : on cherche une fraction égale de dénominateur $100$ : ${N > 100 ? `$${F(M, N)} = ${F(`${M} \\div ${N / 100}`, `${N} \\div ${N / 100}`)}` : `$${F(M, N)} = ${F(`${M} \\times ${100 / N}`, `${N} \\times ${100 / N}`)}`} = ${F(p, 100)}$.\nLe pourcentage est $${p} \\, \\%$.`,
skill: 'Calculer',
_v: { k: '6P1.pctfind', N, M }
});
});
G._6X_origWeight('6P1', 3, 4);
G._6X_add('6P1', 3, function () {
const p = this.randChoice([5, 10, 15, 20, 25, 50]);
const [obj, nMin, nMax] = this.randChoice([['de l\'abonnement de transport', 2, 12], ['de la cotisation au club de sport', 3, 15], ['du loyer d\'un garage', 3, 8], ['de l\'abonnement à la médiathèque', 1, 3]]);
const N = this.randInt(nMin, nMax) * 20;
const inc = N * p / 100;
return mk('6P1', 3, {
title: 'Augmentation en pourcentage',
statement: `Le prix ${obj}, qui était de $${N}$ €, augmente de $${p} \\, \\%$.\n**Quel est le nouveau prix, en euros ?**`,
type: 'exact', answer: this._6ans(N + inc), placeholder: 'Ex : 46',
hint1: 'Calcule d\'abord le montant de l\'augmentation, puis ajoute-le au prix de départ.',
hint2: `Rappel : prendre $${p} \\, \\%$ d'un nombre, c'est le multiplier par $${p}$ puis diviser le résultat par cent.`,
solution: `Étape 1 : augmentation : $${F(p, 100)} \\times ${N} = ${this._6tex(inc)}$ €.\nÉtape 2 : nouveau prix : $${N} + ${this._6tex(inc)} = ${this._6tex(N + inc)}$ €.\nLe nouveau prix est $${this._6tex(N + inc)}$ €.`,
_v: { k: '6P1.pctinc', p, N }
});
});
G._6X_add('6P1', 3, function () {
const p = this.randChoice([2, 4, 6]), g = this.randChoice([25, 30, 40, 50, 60, 75]);
let n2; do { n2 = this.randInt(3, 15); } while (n2 === p || n2 % p === 0);
const q = p * g, Q = n2 * g;
const ing = this.randChoice(['farine', 'sucre', 'riz', 'chocolat']);
return mk('6P1', 3, {
title: 'Recette : nombre de personnes',
statement: `Une recette pour $${p}$ personnes demande $${q}$ g de ${ing}. On utilise $${this._6tex(Q)}$ g de ${ing} en respectant les proportions.\n**Pour combien de personnes prépare-t-on la recette ?**`,
type: 'exact', answer: String(n2), placeholder: 'Ex : 9',
hint1: 'Calcule d\'abord la masse nécessaire pour une seule personne.',
hint2: 'Passage à l\'unité : dans une situation de proportionnalité, on calcule d\'abord la valeur correspondant à 1.',
solution: `Étape 1 : pour $1$ personne : $${q} \\div ${p} = ${g}$ g de ${ing}.\nÉtape 2 : nombre de personnes : $${this._6tex(Q)} \\div ${g} = ${n2}$.\nOn prépare la recette pour $${n2}$ personnes.`,
_v: { k: '6P1.recipeinv', p, q, Q }
});
});
G._6X_origWeight('6P1', 4, 4);
G._6X_add('6P1', 4, function () {
const base = this.randChoice([10, 15, 20]);
const [veh, verbe, il, vMin, vMax] = this.randChoice([['Un train', 'roule', 'il', 90, 180], ['Un car', 'roule', 'il', 60, 90], ['Une voiture', 'roule', 'elle', 60, 120], ['Un bateau', 'navigue', 'il', 15, 45]]);
const dd = this.randInt(Math.ceil(vMin * base / 60), Math.floor(vMax * base / 60));
const i = this.randInt(2, 4);
let j; do { j = this.randInt(4, 10); } while (j === i || j % i === 0);
const m1 = base * i, m2 = base * j;
return mk('6P1', 4, {
title: 'Vitesse constante et durées',
statement: `${veh} ${verbe} à vitesse constante. ${il === 'il' ? 'Il' : 'Elle'} parcourt $${dd * i}$ km en ${dur(m1)}.\n**Quelle distance parcourt-${il} en ${dur(m2)}, en km ?**`,
type: 'exact', answer: String(dd * j), placeholder: 'Ex : 105',
hint1: 'Convertis les deux durées en minutes, puis cherche une durée « simple » contenue un nombre entier de fois dans chacune.',
hint2: 'À vitesse constante, la distance parcourue est proportionnelle à la durée du trajet.',
solution: `Étape 1 : exprimées en minutes, les deux durées sont $${m1}$ min et $${m2}$ min.\nÉtape 2 : en $${base}$ min, ${il} parcourt $${dd * i} \\div ${i} = ${dd}$ km (car $${m1} = ${i} \\times ${base}$).\nÉtape 3 : $${m2} = ${j} \\times ${base}$, donc ${il} parcourt $${j} \\times ${dd} = ${dd * j}$ km.\nEn ${dur(m2)}, ${il} parcourt $${dd * j}$ km.`,
skill: 'Résoudre',
_v: { k: '6P1.speed', D: dd * i, m1, m2 }
});
});
G._6X_add('6P1', 4, function () {
const step = { 20: 5, 25: 4, 50: 2 };
let n1, n2, p1, p2, a1, a2;
do {
n1 = this.randChoice([20, 25, 50]); n2 = this.randChoice([20, 25, 50]);
p1 = step[n1] * this.randInt(Math.ceil(20 / step[n1]), Math.floor(90 / step[n1]));
p2 = step[n2] * this.randInt(Math.ceil(20 / step[n2]), Math.floor(90 / step[n2]));
a1 = n1 * p1 / 100; a2 = n2 * p2 / 100;
} while (p1 === p2 || n1 === n2 || (a1 > a2) === (p1 > p2) && Math.random() < 0.6);
return mk('6P1', 4, {
title: 'Comparer deux proportions',
statement: `Dans le club A, $${a1}$ adhérents sur $${n1}$ participent à un tournoi. Dans le club B, ce sont $${a2}$ adhérents sur $${n2}$.\n**Quel est le plus grand des deux pourcentages d'adhérents participant à un tournoi ?** (donner le nombre seul)`,
type: 'exact', answer: String(Math.max(p1, p2)), placeholder: 'Ex : 64',
hint1: 'Les effectifs des clubs sont différents : compare des proportions, pas des nombres d\'adhérents. Exprime chacune sur 100.',
hint2: 'Un pourcentage est une fraction de dénominateur 100 ; on obtient une fraction égale en multipliant numérateur et dénominateur par un même nombre.',
solution: `Étape 1 : club A : $${F(a1, n1)} = ${F(`${a1} \\times ${100 / n1}`, `${n1} \\times ${100 / n1}`)} = ${F(p1, 100)}$, soit $${p1} \\, \\%$.\nÉtape 2 : club B : $${F(a2, n2)} = ${F(`${a2} \\times ${100 / n2}`, `${n2} \\times ${100 / n2}`)} = ${F(p2, 100)}$, soit $${p2} \\, \\%$.\nLe plus grand pourcentage est $${Math.max(p1, p2)} \\, \\%$ (club ${p1 > p2 ? 'A' : 'B'})${a1 !== a2 && (a1 > a2) !== (p1 > p2) ? ', alors que ce club compte moins de participants' : ''}.`,
skill: 'Raisonner',
_v: { k: '6P1.pctcmp', a1, n1, a2, n2 }
});
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const SOURCES = {
'crpe-05': ['6P1', '5P1', '4P1']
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
const par = (n) => (n < 0 ? `(${nb(n)})` : nb(n));
const frac = (a, b) => r`\dfrac{${a}}{${b}}`;
const fracRep = (a, b) => { const g = pgcd(a, b); return b / g === 1 ? `${a / g}` : `${a / g}/${b / g}`; };
const fracTex = (a, b) => { const g = pgcd(a, b); return b / g === 1 ? `${a / g}` : frac(a / g, b / g); };
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])(tier) : null);
const C = { t: 'var(--text-main, #0f172a)', m: 'var(--text-muted, #64748b)', b: 'var(--fig-bleu, #2563eb)', r: 'var(--fig-rouge, #dc2626)', v: 'var(--fig-vert, #047857)', o: 'var(--fig-orange, #b45309)' };
const f1 = (x) => +x.toFixed(1);
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round">${body}</g></svg>\n\n`;
const ln = (x1, y1, x2, y2, c = C.t, w = 1.8, dash = '') => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const tx = (x, y, s, c = C.t, a = 'middle', z = 14) => `<text x="${f1(x)}" y="${f1(y)}" fill="${c}" text-anchor="${a}" font-size="${z}" font-weight="700">${s}</text>`;
const casEleve = (sujets) => {
const s = pick(sujets), regle = pick(s.regles), voir = s.affiche || ((v) => nb(v)), calcul = (d) => (s.texte ? s.montre(d) : `$${s.montre(d)}$`), p = [];
for (let k = 0; k < 20000 && p.length < 3; k++) {
const d = s.tirer(), v = [...s.regles.map((x) => x.f(d)), s.juste.f(d)];
if (v.some((x) => typeof x === 'number' && (!Number.isFinite(x) || Math.abs(x - +x.toFixed(4)) > 1e-9 || (!s.decimal && Math.abs(x - Math.round(x)) > 1e-9)))) continue;
if (new Set(v.map(voir)).size < v.length || (s.valide && !s.valide(d)) || p.some((q) => s.montre(q) === s.montre(d))) continue;
p.push(d);
}
if (p.length < 3) throw new Error('règle fausse : données introuvables');
const lignes = p.slice(0, 2).map((d) => `- ${calcul(d)} : il répond **$${voir(regle.f(d))}$**.`).join('\n');
return { s, regle, voir, p, lignes, calcul };
};
const analyser = (sujets) => {
const { s, regle, voir, p, lignes, calcul } = casEleve(sujets), autres = s.regles.filter((x) => x !== regle);
return qcm({
title: 'Trouver la règle fausse d\'un élève', skill: 'Analyser l\'erreur d\'un élève à partir de ses réponses',
statement: `${s.consigne} Voici deux réponses du même élève.\n\n${lignes}\n\n**Quelle règle fausse explique ses deux réponses ?**`,
options: [regle.t, ...autres.map((x) => x.t)],
explanations: ['', ...autres.map((x) => `Avec cette règle, l'élève aurait répondu $${voir(x.f(p[0]))}$, puis $${voir(x.f(p[1]))}$. Comparez avec ses réponses : $${voir(regle.f(p[0]))}$ et $${voir(regle.f(p[1]))}$.`)],
hint1: 'Cherchez d\'abord la réponse juste, puis essayez chaque règle sur le premier calcul.', hint2: s.piste,
solution: `**La règle de l'élève.** ${regle.t} Sur les deux calculs, elle donne bien $${voir(regle.f(p[0]))}$ puis $${voir(regle.f(p[1]))}$. Les autres règles donnent d'autres nombres.\n\n**Réponses justes.** ${p.slice(0, 2).map((d) => `${calcul(d)} : $${voir(s.juste.f(d))}$`).join(' ; ')}. ${s.juste.t}\n\n**D'où vient l'erreur, que proposer ?** ${regle.o}`
});
};
const prevoir = (sujets) => {
const { s, regle, voir, p, lignes, calcul } = casEleve(sujets), v = regle.f(p[2]);
return exo({
title: 'Prévoir la réponse d\'un élève qui se trompe', skill: 'Reproduire une erreur d\'élève pour la comprendre',
statement: `${s.consigne} Un élève applique toujours la même règle, qui est fausse.\n\n${lignes}\n\n**Que répondra-t-il pour ${s.texte ? 'le cas suivant' : calcul(p[2])} ?**${s.texte ? `\n\n- ${calcul(p[2])}` : ''}${s.note ? `\n\n*${s.note}*` : ''}`,
answer: s.saisie ? s.saisie(v) : rep(v), placeholder: 'La réponse de l\'élève', ...(s.plus || {}),
hint1: 'Ne donnez pas la réponse juste : cherchez comment l\'élève a obtenu ses deux réponses.', hint2: s.piste,
solution: `**La règle de l'élève.** ${regle.t}\n\nPour ${s.texte ? 'le dernier cas' : calcul(p[2])}, elle donne $${voir(v)}$. La réponse juste est $${voir(s.juste.f(p[2]))}$. ${s.juste.t}\n\n**D'où vient l'erreur, que proposer ?** ${regle.o}`
});
};
const juger = (b, tier) => {
const n = tier === 4 ? 5 : 4, k = rnd(1, n - 1), prop = (v) => ([t, p]) => ({ t, v, p });
return G._multiQuestion({
titre: b.titre, competence: 'Juger une affirmation et le justifier', sujet: b.sujet,
propositions: G.shuffle(b.vrais.slice()).slice(0, k).map(prop(true)).concat(G.shuffle(b.faux.slice()).slice(0, n - k).map(prop(false))),
indice: b.indice || 'Pour chaque affirmation, cherchez un contre-exemple. Un seul suffit pour montrer qu\'elle est fausse.', indice2: b.indice2
});
};
const procedures = (o) => {
const k = rnd(1, Math.min(3, o.justes.length));
return G._multiQuestion({
titre: o.titre, competence: 'Comparer des procédures de calcul', sujet: o.sujet,
propositions: G.shuffle(o.justes.slice()).slice(0, k).map(([t, p]) => ({ t, v: true, p })).concat(G.shuffle(o.fausses.slice()).slice(0, 4 - k).map(([t, p]) => ({ t, v: false, p }))),
indice: o.indice, indice2: o.indice2
});
};
const ordonner = (o) => G._orderQuestion(Object.assign({ indice: 'Cherchez d\'abord l\'étape qui ne s\'appuie sur aucune autre : c\'est le point de départ.' }, o));
const lin = ([, b, c]) => `${b}n + ${c}`;
const ELEVE_05 = [
{
consigne: 'Une recette d\'omelette est donnée pour un certain nombre de personnes. On demande combien d\'œufs il faut pour un autre nombre de personnes.', tirer: () => { const b = pick([2, 4, 5, 6]), k = rnd(2, 4); return [rnd(2, 5) * pick([1, 2]), b, b * k]; }, texte: true, montre: ([a, b, c]) => r`$${a}$ œufs pour $${b}$ personnes ; pour $${c}$ personnes`,
juste: { f: ([a, b, c]) => a * c / b, t: 'Le nombre d\'œufs est multiplié par le même nombre que le nombre de personnes.' },
regles: [
{ t: 'Il ajoute aux œufs l\'écart entre les deux nombres de personnes.', f: ([a, b, c]) => a + c - b, o: 'C\'est le modèle additif : il conserve l\'écart au lieu du rapport. On lui demande : « Et pour deux groupes comme le premier ? »' },
{ t: 'Il multiplie le nombre d\'œufs par le nouveau nombre de personnes.', f: ([a, , c]) => a * c, o: 'Il lit « tant d\'œufs par personne ». On lui fait chercher la quantité pour une seule personne.' },
{ t: 'Il ajoute le nombre d\'œufs et le nouveau nombre de personnes.', f: ([a, , c]) => a + c, o: 'Il combine les nombres de l\'énoncé sans se représenter la situation. Un tableau à deux lignes l\'aide à les ranger.' },
{ t: 'Il répond l\'écart entre les deux nombres de personnes.', f: ([, b, c]) => c - b, o: 'Il calcule le nombre de personnes en plus et oublie les œufs. On lui fait relire la question.' }
], piste: 'Par combien le nombre de personnes est-il multiplié ? De combien augmente-t-il ?'
},
{
consigne: 'On demande le prix d\'un article après une hausse.', tirer: () => [20 * rnd(2, 20), pick([5, 10, 15, 20, 30, 40])], texte: true, montre: ([p, t]) => r`un article à $${p}$ €, hausse de $${t}\,\%$`,
juste: { f: ([p, t]) => p * (1 + t / 100), t: 'La hausse est un pourcentage du prix, que l\'on ajoute au prix.' },
regles: [
{ t: 'Il ajoute au prix le nombre écrit devant le signe %.', f: ([p, t]) => p + t, o: 'Il lit le pourcentage comme une somme en euros. On lui fait comparer 10 % de 50 € et 10 % de 500 €.' },
{ t: 'Il donne seulement le montant de la hausse.', f: ([p, t]) => p * t / 100, o: 'Le calcul du pourcentage est juste, mais il oublie d\'ajouter la hausse. Le nouveau prix devrait être plus grand que l\'ancien.' },
{ t: 'Il retire la hausse au lieu de l\'ajouter.', f: ([p, t]) => p * (1 - t / 100), o: 'Il confond hausse et baisse. Un contrôle suffit : après une hausse, le prix est plus grand.' },
{ t: 'Il calcule des dixièmes du prix au lieu de centièmes, puis les ajoute.', f: ([p, t]) => p * (1 + t / 10), o: 'Il se trompe sur le sens de « pour cent ». On lui fait écrire le pourcentage avec le dénominateur 100.' }
], piste: 'Calculez d\'abord le montant exact de la hausse.'
}
];
const AFFIRM_05 = {
titre: 'Proportionnalité et pourcentages : juger des affirmations', sujet: 'Les prix et les distances sont non nuls.', indice2: r`Prenez un prix de $100$ €, un trajet de $60$ km, un carré de $1$ cm puis de $2$ cm.`,
vrais: [
[r`Augmenter un prix de $100\,\%$, c'est le doubler.`, r`Le coefficient est $1 + \frac{100}{100} = 2$.`],
[r`Deux baisses successives de $10\,\%$ reviennent à une baisse de $19\,\%$.`, r`$0{,}9 \times 0{,}9 = 0{,}81$, soit une baisse de $19\,\%$.`],
[r`Une hausse de $25\,\%$ suivie d'une baisse de $20\,\%$ ramène au prix de départ.`, r`$1{,}25 \times 0{,}8 = 1$.`],
[r`$20\,\%$ de $50$ est égal à $50\,\%$ de $20$.`, r`Les deux valent $\frac{20 \times 50}{100} = 10$.`],
[r`Le périmètre d'un carré est proportionnel à la longueur de son côté.`, r`Le périmètre est toujours $4$ fois le côté.`],
[r`Si l'on roule une heure à $40$ km/h, puis une heure à $60$ km/h, la vitesse moyenne est $50$ km/h.`, r`On parcourt $100$ km en $2$ h. Les deux durées sont égales.`]
],
faux: [
[r`Une hausse de $10\,\%$ suivie d'une baisse de $10\,\%$ ramène au prix de départ.`, r`$1{,}1 \times 0{,}9 = 0{,}99$ : il reste une baisse de $1\,\%$.`],
[r`L'aire d'un carré est proportionnelle à la longueur de son côté.`, r`Si le côté double, l'aire est multipliée par $4$.`],
[r`Si l'on fait un aller à $40$ km/h et le retour à $60$ km/h, la vitesse moyenne est $50$ km/h.`, r`On roule plus longtemps à $40$ km/h. Pour $120$ km : $3$ h et $2$ h, soit $240 \div 5 = 48$ km/h.`],
[r`Deux baisses successives de $50\,\%$ rendent l'article gratuit.`, r`$0{,}5 \times 0{,}5 = 0{,}25$ : il reste un quart du prix.`],
[r`Si les filles et les garçons sont dans le ratio $2 : 3$, les filles forment les $\frac{2}{3}$ de la classe.`, r`Il y a $2 + 3 = 5$ parts : les filles forment les $\frac{2}{5}$ de la classe.`],
[r`Une durée de $1{,}3$ h vaut $1$ h $30$ min.`, r`$0{,}3$ h $= 0{,}3 \times 60 = 18$ min.`]
]
};
const PREUVES_05 = [
{
titre: 'Ordonner une preuve : vitesse moyenne d\'un aller-retour', sujet: r`Un cycliste fait l'aller à $20$ km/h et le retour, par le même chemin, à $30$ km/h. On veut démontrer que sa vitesse moyenne est $24$ km/h, quelle que soit la distance.`,
etapes: [
r`On note $d$ la longueur de l'aller, en kilomètres.`,
r`Le trajet aller dure $\frac{d}{20}$ heures et le retour $\frac{d}{30}$ heures.`,
r`On additionne ces deux durées : $\frac{3d}{60} + \frac{2d}{60} = \frac{d}{12}$ heures.`,
r`On divise la distance totale, $2d$, par cette durée totale : $2d \times \frac{12}{d} = 24$.`,
r`La lettre $d$ a disparu du résultat : la vitesse moyenne est toujours $24$ km/h.`
],
retenir: r`Une vitesse moyenne est une distance totale divisée par une durée totale. Ce n'est pas la moyenne des vitesses.`
},
{
titre: 'Ordonner une preuve : hausse puis baisse du même pourcentage', sujet: r`On veut démontrer qu'une hausse de $20\,\%$ suivie d'une baisse de $20\,\%$ revient à une baisse de $4\,\%$.`,
etapes: [
r`On note $P$ le prix de départ.`,
r`Après la hausse de $20\,\%$, le prix est $1{,}2 \times P$.`,
r`La baisse de $20\,\%$ s'applique à ce nouveau prix : il devient $0{,}8 \times 1{,}2 \times P$.`,
r`On calcule le produit des deux coefficients : $0{,}8 \times 1{,}2 = 0{,}96$.`,
r`Le prix final est donc $0{,}96 \times P$, soit une baisse de $4\,\%$.`
],
retenir: r`Le second pourcentage ne porte pas sur le même prix que le premier : c'est pour cela que les deux ne se compensent pas.`
},
{
titre: 'Ordonner une preuve : échanger pourcentage et nombre', sujet: r`On veut démontrer que $a\,\%$ de $b$ est toujours égal à $b\,\%$ de $a$, pour calculer facilement $18\,\%$ de $50$.`,
etapes: [
r`Par définition d'un pourcentage, $a\,\%$ de $b$ est égal à $\frac{a}{100} \times b$.`,
r`On regroupe en une seule fraction : $\frac{a \times b}{100}$.`,
r`L'ordre des facteurs du numérateur ne compte pas : cette fraction est aussi $\frac{b \times a}{100}$.`,
r`On reconnaît $\frac{b}{100} \times a$, c'est-à-dire $b\,\%$ de $a$.`,
r`On applique ce résultat : $18\,\%$ de $50$ est égal à $50\,\%$ de $18$, soit $9$.`
],
retenir: r`Cette égalité est une astuce de calcul mental : $4\,\%$ de $75$, c'est $75\,\%$ de $4$, soit $3$.`
}
];
const doubleDroite = () => {
const pas = pick([2, 3, 4, 5]), u = pick([1.5, 2.5, 1.2, 0.8, 3, 1.6, 0.5, 4]), n = 6, k = rnd(1, 3), c = rnd(k + 1, n), [g, ug, h, uh] = pick([['Masse', 'kg', 'Prix', '€'], ['Volume d’essence', 'L', 'Prix', '€'], ['Durée', 'min', 'Volume d’eau', 'L']]);
const X = (i) => 40 + i * 47, haut = (i) => nb(i * pas).replace('{,}', ','), val = (i) => nb(net(i * pas * u)).replace('{,}', ',');
const fig = svg(350, 118, `Deux droites graduées régulières, l’une sous l’autre. En haut, ${g.toLowerCase()} (${ug}) : 0, ${Array.from({ length: n }, (_, i) => haut(i + 1)).join(', ')}. En bas, ${h.toLowerCase()} (${uh}) : 0 sous 0, ${val(k)} sous ${haut(k)}, et un point d’interrogation sous ${haut(c)}.`,
tx(14, 16, `${g} (${ug})`, C.b, 'start', 13) + ln(40, 42, 336, 42, C.b, 2.2) + Array.from({ length: n + 1 }, (_, i) => ln(X(i), 36, X(i), 48, C.b) + tx(X(i), 31, haut(i), C.t, 'middle', 13) + ln(X(i), 50, X(i), 70, C.m, 0.9, '3 3') + ln(X(i), 72, X(i), 84, C.o)).join('') + ln(40, 78, 336, 78, C.o, 2.2)
+ tx(X(0), 99, '0', C.t, 'middle', 13) + tx(X(k), 99, val(k), C.t, 'middle', 13) + tx(X(c), 99, '?', C.r, 'middle', 16) + tx(14, 114, `${h} (${uh})`, C.o, 'start', 13));
return exo({
title: 'Lire une double droite graduée', skill: 'Trouver une quatrième proportionnelle sur un schéma',
statement: `Les deux grandeurs sont proportionnelles. Les deux droites sont graduées régulièrement.${fig}**Quel nombre faut-il écrire à la place du point d'interrogation ?**`, answer: rep(c * pas * u), placeholder: 'Un nombre',
hint1: 'Combien vaut un intervalle sur la droite du bas ?', hint2: `Le nombre ${val(k)} est au bout de ${k} intervalle${k > 1 ? 's' : ''}, le point d'interrogation au bout de ${c}.`,
solution: r`Sur la droite du bas, $${k}$ intervalle${k > 1 ? 's représentent' : ' représente'} $${nb(k * pas * u)}$ : un intervalle vaut $${nb(pas * u)}$.

Le point d'interrogation est au bout de $${c}$ intervalles : $${c} \times ${nb(pas * u)} = ${nb(c * pas * u)}$.

**Autre procédure.** Le coefficient de proportionnalité est $${nb(k * pas * u)} \div ${k * pas} = ${nb(u)}$, et $${c * pas} \times ${nb(u)} = ${nb(c * pas * u)}$.`
});
};
const quotient = () => {
const [f, u, v] = pick([
() => { const s = pick([4, 5, 8, 12, 15, 20, 25]), d = rnd(45, 480); return [r`Une commune de $${s}$ km² compte $${nb(s * d)}$ habitants. **Quelle est sa densité de population, en habitants par kilomètre carré ?**`, r`On divise le nombre d'habitants par l'aire : $${nb(s * d)} \div ${s} = ${d}$ habitants par km².`, d]; },
() => { const s = pick([4, 5, 8, 12, 16]), d = pick([6.5, 7, 7.5, 8, 5.5, 9]); return [r`Un champ de $${s}$ hectares a produit $${nb(s * d)}$ tonnes de blé. **Quel est son rendement, en tonnes par hectare ?**`, r`On divise la masse récoltée par l'aire du champ : $${nb(s * d)} \div ${s} = ${nb(d)}$ t/ha.`, d]; },
() => { const s = pick([3, 4, 5, 6]), d = rnd(85, 190); return [r`Un élève lit un texte de $${nb(s * d)}$ mots en $${s}$ minutes. **Quelle est sa vitesse de lecture, en mots par minute ?**`, r`On divise le nombre de mots par la durée : $${nb(s * d)} \div ${s} = ${d}$ mots par minute.`, d]; }
])();
return exo({
title: 'Calculer une grandeur quotient', skill: 'Lire une unité composée', statement: f, answer: rep(v), placeholder: 'Un nombre',
hint1: 'Le mot « par » de l\'unité indique une division.', hint2: 'L\'unité écrite avant « par » se met au numérateur, celle écrite après au dénominateur.',
solution: `${u}\n\nC'est une grandeur quotient : elle dit combien il y en a pour **une** unité de la grandeur écrite après « par ».`
});
};
const ratioFraction = () => {
let a, b; do { a = rnd(1, 9); b = rnd(1, 9); } while (a === b || pgcd(a, b) > 1);
const [q, x, y] = pick([['Dans une chorale, le nombre d\'adultes et le nombre d\'enfants sont dans le ratio', 'adultes', 'enfants'], ['Une peinture est un mélange de bleu et de jaune dans le ratio', 'bleu', 'jaune'], ['Un sirop dilué contient du sirop et de l\'eau dans le ratio', 'sirop', 'eau']]), i = rnd(0, 1);
return exo({
title: 'Du ratio à la fraction du total', skill: 'Relier ratio et fraction', statement: r`${q} $${a} : ${b}$.

**Quelle fraction du total représente la part « ${i ? y : x} » ?**`, answer: fracRep(i ? b : a, a + b), placeholder: 'Ex. : 2/7',
hint1: 'En combien de parts égales le total est-il partagé ?', hint2: r`Le ratio $${a} : ${b}$ veut dire : $${a}$ part${a > 1 ? 's' : ''} pour l'un, $${b}$ pour l'autre.`,
solution: r`Le total contient $${a} + ${b} = ${a + b}$ parts égales. La part « ${i ? y : x} » en prend $${i ? b : a}$ : c'est $${frac(i ? b : a, a + b)}$ du total.

**Attention.** $${frac(i ? b : a, i ? a : b)}$ compare les deux parts entre elles, et non une part au total.`
});
};
const trajet = (tier) => {
const v1 = pick([40, 60, 80, 100]), v2 = pick([40, 60, 80, 120].filter((x) => x !== v1)), t = [1, 1.5, 2], a = pick([1, 2]), p = pick([0.5, 1]), b = pick([1, 1.5]);
const P = [[0, 0], [a, v1 * a], [a + p, v1 * a], [a + p + b, v1 * a + v2 * b]], T = P[3][0], D = P[3][1], X = (x) => 46 + x * 280 / T, Y = (y) => 170 - y * 140 / D, h = (x) => `${Math.floor(x)} h${x % 1 ? ' 30' : ''}`, k = pick([0, 2]);
if (tier > 2 && Math.abs(D / T - Math.round(D / T * 10) / 10) > 1e-9) return trajet(tier);
const gr = Array.from({ length: Math.round(T * 2) }, (_, i) => (i + 1) / 2).map((x) => ln(X(x), 170, X(x), 26, C.m, 0.5) + (x % 1 ? '' : tx(X(x), 186, x, C.t, 'middle', 12))).join('') + [...new Set([P[1][1], D])].map((y) => ln(46, Y(y), 330, Y(y), C.m, 0.7, '4 4') + tx(41, Y(y) + 4.5, y, C.t, 'end', 12)).join('');
const fig = svg(345, 206, `Distance parcourue en fonction du temps, ligne brisée. Points : ${P.map(([x, y]) => `(${h(x)} ; ${y} km)`).join(', ')}.`,
gr + ln(46, 170, 338, 170) + ln(46, 170, 46, 14) + `<polyline points="${P.map(([x, y]) => `${f1(X(x))},${f1(Y(y))}`).join(' ')}" fill="none" stroke="${C.b}" stroke-width="2.6"/>` + tx(338, 202, 'durée (h)', C.t, 'end', 12) + tx(50, 14, 'distance (km)', C.t, 'start', 12));
const res = tier > 2 ? D / T : k ? v2 : v1, dd = tier > 2 ? D : k ? D - P[2][1] : P[1][1], dt = tier > 2 ? T : P[k + 1][0] - P[k][0];
return exo({
title: tier > 2 ? 'Vitesse moyenne sur un graphique avec arrêt' : 'Lire une vitesse sur un graphique', skill: 'Calculer une vitesse à partir d\'un graphique distance-temps',
statement: `Le graphique représente la distance parcourue par une voiture en fonction du temps.${fig}${tier > 2 ? '**Quelle est la vitesse moyenne sur l\'ensemble du trajet, arrêt compris ?**' : `**Quelle est la vitesse de la voiture ${k ? 'après l\'arrêt' : 'avant l\'arrêt'} ?**`} *(en km/h)*`, answer: rep(res), placeholder: 'En km/h',
hint1: 'Repérez les points de départ et d\'arrivée de la partie étudiée.', hint2: 'Vitesse : distance parcourue divisée par durée. Une heure et demie vaut $1{,}5$ h.',
solution: r`${tier > 2 ? 'Sur tout le trajet' : k ? 'Après l\'arrêt' : 'Avant l\'arrêt'}, la voiture parcourt $${nb(dd)}$ km en $${nb(dt)}$ h : $${nb(dd)} \div ${nb(dt)} = ${nb(res)}$ km/h.

${tier > 2 ? r`**Attention.** Ce n'est pas la moyenne de $${v1}$ et $${v2}$ km/h : les durées sont différentes, et l'arrêt compte dans la durée totale.` : 'Pendant l\'arrêt, la distance ne change pas : la ligne est horizontale.'}`
});
};
const proceduresPrix = () => {
const a = pick([4, 5, 6, 8]), c = a + rnd(2, 7), u = pick([1.5, 2.5, 1.2, 0.5, 2, 3]), p = net(a * u), [o] = pick([['cahiers'], ['stylos'], ['kilogrammes de pommes'], ['tubes de colle']]), v = net(c * u);
return procedures({
titre: 'Quatrième proportionnelle : comparer des procédures', sujet: r`$${a}$ ${o} coûtent $${nb(p)}$ €. Des élèves cherchent le prix de $${c}$ ${o}, au même tarif.`,
justes: [[r`$${nb(p)} \div ${a} \times ${c}$`, 'Passage par l\'unité : prix d\'un seul, puis multiplication.'], [r`$${nb(p)} \times ${c} \div ${a}$`, 'Produit en croix.'], [r`$${nb(p)} + ${nb(p)} \div ${a} \times ${c - a}$`, r`Le prix de $${a}$, plus le prix des $${c - a}$ qui manquent : linéarité additive.`]],
fausses: [[r`$${nb(p)} + ${c - a}$`, r`Modèle additif : il ajoute $${c - a}$ € parce qu'il y a $${c - a}$ ${o} de plus. Un seul ne coûte pas $1$ €.`], [r`$${nb(p)} \times ${c}$`, r`$${nb(p)}$ € est le prix de $${a}$, et non d'un seul.`], [r`$${nb(p)} \times ${a} \div ${c}$`, 'Les deux quantités sont échangées : le prix diminuerait.'], [r`$${a} \times ${c} \div ${nb(p)}$`, 'Ce calcul mélange les grandeurs : le résultat n\'est pas un prix.']].filter(([t]) => { const x = t.includes('\\div ' + nb(p) + '$') ? a * c / p : t.includes(`+ ${c - a}$`) ? p + c - a : null; return x === null || Math.abs(x - v) > 1e-9; }),
indice: 'Que représente chaque nombre intermédiaire ? Un prix, une quantité, un prix pour un seul ?', indice2: r`Un seul coûte $${nb(u)}$ €. Calculez chaque proposition et comparez à $${nb(v)}$.`
});
};
const travailPartage = () => {
let n, j, m; do { n = rnd(2, 9); j = rnd(3, 12); m = rnd(2, 12); } while (n === m || n * j % m || n * j / m > 40 || n * j / m < 2);
const [s, u, q] = pick([['peintres repeignent une école', 'jours', 'peintres'], ['agents préparent une salle des fêtes', 'heures', 'agents'], ['imprimantes identiques impriment tous les livrets', 'minutes', 'imprimantes']]);
return exo({
title: 'Travail partagé : une grandeur produit', skill: 'Distinguer proportionnalité et produit constant',
statement: r`$${n}$ ${s} en $${j}$ ${u}. Le rythme de travail est toujours le même.

**Quelle serait la durée, en ${u}, avec $${m}$ ${q} ?**`, answer: String(n * j / m), placeholder: `Nombre de ${u}`,
hint1: `Quelle serait la durée, en ${u}, pour un seul travailleur ou une seule machine ?`, hint2: r`Le produit « nombre $\times$ durée » ne change pas : c'est la quantité de travail.`,
solution: r`La quantité de travail est une grandeur produit : $${n} \times ${j} = ${n * j}$. Il faudrait donc $${n * j}$ ${u} à un seul travailleur, ou à une seule machine.

Avec $${m}$ ${q}, la durée est $${n * j} \div ${m} = ${n * j / m}$ ${u}.

**Attention.** Ce n'est pas une situation de proportionnalité : plus le nombre augmente, plus la durée diminue.`
});
};
const croisement = () => {
let v, w, t; do { v = pick([12, 15, 16, 18, 20, 24]); w = pick([12, 14, 15, 18, 20, 21, 25, 30]); t = 5 * rnd(4, 24); } while (v === w || t === 60 || !Number.isInteger((v + w) * t / 60));
const d = (v + w) * t / 60, km = (x) => (Math.abs(x * 100 - Math.round(x * 100)) < 1e-9 ? '' : 'environ ') + `$${nb(+x.toFixed(2))}$ km`;
return exo({
title: 'Deux cyclistes à la rencontre l\'un de l\'autre', skill: 'Additionner des vitesses pour résoudre un problème',
statement: r`Deux villages sont distants de $${d}$ km. Au même moment, une cycliste part du premier à $${v}$ km/h et un cycliste part du second à $${w}$ km/h, sur la même route, l'un vers l'autre.

**Au bout de combien de minutes se rencontrent-ils ?**`, answer: String(t), placeholder: 'En minutes',
hint1: 'De combien de kilomètres se rapprochent-ils en une heure ?', hint2: r`Ils se rapprochent de $${v} + ${w} = ${v + w}$ km par heure.`,
solution: r`En une heure, ils parcourent à eux deux $${v} + ${w} = ${v + w}$ km. Ils se rencontrent quand ils ont parcouru à eux deux $${d}$ km.

La durée est $${frac(d, v + w)}$ h, soit $${frac(d, v + w)} \times 60 = ${t}$ minutes.

**Contrôle.** En $${t}$ min, ils parcourent ${km(v * t / 60)} et ${km(w * t / 60)}, soit $${d}$ km en tout.`
});
};
const melange = () => {
let a, b, c, d, k, x; do { a = rnd(1, 5); b = rnd(1, 5); c = rnd(1, 5); d = rnd(1, 7); k = rnd(1, 6); x = a * k * d / c - b * k; } while (pgcd(a, b) > 1 || pgcd(c, d) > 1 || a === b || a * k % c || !(x > 0) || x > 30);
return exo({
title: 'Corriger un mélange', skill: 'Modifier un ratio en gardant une quantité fixe',
statement: r`Un pot contient $${(a + b) * k}$ L de peinture verte : du bleu et du jaune dans le ratio $${a} : ${b}$. On veut une autre nuance, avec du bleu et du jaune dans le ratio $${c} : ${d}$.

**Combien de litres de jaune faut-il ajouter ?**`, answer: rep(x), placeholder: 'En litres',
hint1: 'Combien y a-t-il de litres de bleu et de litres de jaune au départ ?', hint2: 'La quantité de bleu ne change pas : partez d\'elle pour calculer la nouvelle quantité de jaune.',
solution: r`Au départ, une part vaut $${(a + b) * k} \div ${a + b} = ${k}$ L : il y a $${a * k}$ L de bleu et $${b * k}$ L de jaune.

Dans la nouvelle nuance, les $${a * k}$ L de bleu représentent $${c}$ part${c > 1 ? 's' : ''} : une part vaut $${a * k / c}$ L. Il faut donc $${d} \times ${a * k / c} = ${a * k * d / c}$ L de jaune.

On ajoute $${a * k * d / c} - ${b * k} = ${x}$ L de jaune.`
});
};
const vitesseVisee = () => {
let v, m, w; do { v = 5 * rnd(6, 20); m = 5 * rnd(6, 24); w = 1 / (2 / m - 1 / v); } while (v === m || !(w > 0) || w > 100 || Math.abs(w - Math.round(w)) > 1e-9);
w = Math.round(w); const d = [60, 120, 180, 240, 360].find((x) => x % v === 0 && x % w === 0 && 2 * x % m === 0) || v * w / pgcd(v, w);
if (d > 720) return vitesseVisee();
return exo({
title: 'Atteindre une vitesse moyenne', skill: 'Raisonner sur la durée totale d\'un trajet',
statement: r`Un car fait l'aller entre deux villes distantes de $${d}$ km à la vitesse moyenne de $${v}$ km/h.

**À quelle vitesse moyenne doit-il faire le retour, par la même route, pour que la vitesse moyenne de l'aller-retour soit de $${m}$ km/h ?**`, answer: String(w), placeholder: 'En km/h',
hint1: r`Combien de temps doit durer l'aller-retour, à $${m}$ km/h de moyenne ?`, hint2: 'Retirez la durée de l\'aller : il reste la durée du retour.',
solution: r`L'aller-retour mesure $${2 * d}$ km. À $${m}$ km/h de moyenne, il dure $${frac(2 * d, m)}$ h. L'aller a duré $${frac(d, v)}$ h.

Le retour doit donc durer $${frac(2 * d, m)} - ${frac(d, v)} = ${fracTex(Math.round(d / w * 3600), 3600)}$ h, pour $${d}$ km : la vitesse est $${w}$ km/h.

**Attention.** La moyenne de $${v}$ et $${w}$ n'est pas $${m}$ : une vitesse moyenne n'est pas la moyenne des vitesses quand les distances sont égales.`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_crpe-05'(tier) {
return tire(tier, {
1: [doubleDroite, quotient, ratioFraction], 2: [trajet, proceduresPrix, () => prevoir(ELEVE_05)],
3: [() => analyser(ELEVE_05), () => juger(AFFIRM_05, 3), () => ordonner(pick(PREUVES_05)), travailPartage, trajet, proceduresPrix], 4: [croisement, melange, vitesseVisee, () => juger(AFFIRM_05, 4), () => ordonner(pick(PREUVES_05))]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["crpe-05"] = "af9d8d";
