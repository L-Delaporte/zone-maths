// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/4N2.js, js/familles/4N1.js, js/familles/4N3.js, js/familles/4N4.js, js/familles/4N5.js, js/familles/4G1.js, js/familles/4G2.js, js/familles/4G3.js, js/familles/4G4.js, js/familles/4D1.js, js/familles/4D2.js, js/familles/4P1.js, js/familles/4P2.js, js/familles/4A1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate4P1(tier = 1, mastery = 0) {
return this._h4_run('4P1', tier, mastery);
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
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const txt = (x) => G.formatDecimal(x, { text: true });
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_4P1() {
if (Math.random() < 0.5) {
const a = rnd(2, 4), b = rnd(3, 7, [a]), part = a * b * rnd(1, 3), T = (a + b) * part, sorteR = rnd(1, 3), pt = Math.min(a, b), gd = Math.max(a, b);
if (sorteR > 1) {
const n = sorteR === 2 ? a * b : a + b, fin = sorteR === 2 ? pt : gd;
return {
type: 'relations', sujet: 'partager selon un ratio', intro: `Deux amis se partagent $${T}$ € dans le ratio $${a} : ${b}$. ${nom()} calcule la plus petite des deux sommes.`, fausse: sorteR === 2 ? 1 : 3, v: { x: pt * part },
lignes: [sorteR === 2 ? { t: `Le ratio $${a} : ${b}$ correspond à $${a} \\times ${b} = ${a * b}$ parts égales.`, c: `${a}*${b} = ${a + b}` } : { t: `Le ratio $${a} : ${b}$ correspond à $${a} + ${b} = ${a + b}$ parts égales.`, c: `${a}+${b} = ${a + b}` }, { t: `Une part vaut $${T} \\div ${n} = ${T / n}$ €.`, c: `${T}/${n} = ${part}` }, { t: `La plus petite somme est $${fin} \\times ${T / n} = ${fin * T / n}$ €.`, c: `x = ${fin}*${T}/${n}` }],
pourquoi: sorteR === 2 ? `On réunit les parts des deux amis : elles s'ajoutent, il y en a $${a + b}$.` : `La plus petite somme correspond au plus petit nombre de parts : $${pt}$, et non $${gd}$.`,
correction: `Une part vaut $${T} \\div ${a + b} = ${part}$ €, et la plus petite somme est $${pt} \\times ${part} = ${pt * part}$ €.`,
demande: 'Quelle est la plus petite des deux sommes, en euros ?', reponse: pt * part, cible: 'x',
indice: 'Fais un schéma avec des barres de même taille.', indice2: 'Calcule aussi l\'autre somme, puis compare les deux et vérifie leur total.'
};
}
return {
type: 'relations', sujet: 'partager selon un ratio', intro: `Deux amis se partagent $${T}$ € dans le ratio $${a} : ${b}$. ${nom()} calcule la plus petite des deux sommes.`, fausse: 2, v: { x: Math.min(a, b) * part },
lignes: [{ t: `Le ratio $${a} : ${b}$ correspond à $${a} + ${b} = ${a + b}$ parts égales.`, c: `${a}+${b} = ${a + b}` }, { t: `Une part vaut $${T} \\div ${Math.max(a, b)}$ €.`, c: `${T}/${Math.max(a, b)} = ${part}` }, { t: `La plus petite somme est $${Math.min(a, b)} \\times ${G.formatFraction(T, Math.max(a, b))}$ €.`, c: `x = ${Math.min(a, b)}*${T}/${Math.max(a, b)}` }],
pourquoi: `On partage la somme entre toutes les parts : il y en a $${a + b}$.`,
correction: `Une part vaut $${T} \\div ${a + b} = ${part}$ €, et la plus petite somme est $${Math.min(a, b)} \\times ${part} = ${Math.min(a, b) * part}$ €.`,
demande: 'Quelle est la plus petite des deux sommes, en euros ?', reponse: Math.min(a, b) * part, cible: 'x',
indice: 'Fais un schéma avec des barres de même taille.', indice2: 'Vérifie que les deux sommes trouvées redonnent le total.'
};
}
const p = pick([10, 20, 30, 40]), P = pick([40, 60, 80, 120, 150, 200]), sorteP = rnd(1, 3), h = P * p / 100;
if (sorteP > 1) {
const m = sorteP === 2 ? h : P * p / 1000, f = sorteP === 2 ? P - m : P + m;
return {
type: 'relations', sujet: 'appliquer un pourcentage', intro: `Un article à $${P}$ € augmente de $${p}\\,\\%$. ${nom()} calcule son nouveau prix.`, fausse: sorteP === 2 ? 3 : 2, v: { N: P + h },
lignes: [{ t: `$1\\,\\%$ de $${P}$, c'est $${P} \\div 100 = ${dec(P / 100)}$ €.`, c: `${P}/100 = ${P / 100}` }, { t: sorteP === 2 ? `$${p}\\,\\%$ de $${P}$, c'est $${p} \\times ${dec(P / 100)} = ${dec(h)}$ €.` : `$${p}\\,\\%$ de $${P}$, c'est $${p / 10} \\times ${dec(P / 100)} = ${dec(m)}$ €.`, c: `${m} = ${P}*${p}/100` }, { t: `Le nouveau prix est $${P} ${sorteP === 2 ? '-' : '+'} ${dec(m)} = ${dec(f)}$ €.`, c: `N = ${f}` }],
pourquoi: sorteP === 2 ? 'Le prix **augmente** : on ajoute la hausse au prix de départ.' : `$${p}\\,\\%$, c'est $${p}$ fois $1\\,\\%$, et non $${p / 10}$ fois : $${p} \\times ${dec(P / 100)} = ${dec(h)}$ €.`,
correction: `$${P} + ${dec(h)} = ${dec(P + h)}$ €.`,
demande: 'Quel est le nouveau prix, en euros ?', reponse: txt(P + h), cible: 'N',
indice: 'Refais chaque calcul, puis demande-toi si le résultat est plausible.', indice2: 'Une hausse de $10\\,\\%$, c\'est un dixième du prix en plus.'
};
}
return {
type: 'relations', sujet: 'appliquer un pourcentage', intro: `Un article à $${P}$ € augmente de $${p}\\,\\%$. ${nom()} calcule son nouveau prix.`, fausse: 1, v: { N: P * (1 + p / 100) },
lignes: [{ t: `Une hausse de $${p}\\,\\%$, c'est $${p}$ € de plus.`, c: `${p} = ${P}*${p}/100` }, { t: `Le nouveau prix est $${P} + ${p} = ${P + p}$ €.`, c: `N = ${P + p}` }],
pourquoi: `$${p}\\,\\%$ se calcule **sur le prix** : $${P} \\times ${fr(p, 100)} = ${dec(P * p / 100)}$ €.`,
correction: `$${P} + ${dec(P * p / 100)} = ${dec(P * (1 + p / 100))}$ €.`,
demande: 'Quel est le nouveau prix, en euros ?', reponse: txt(P * (1 + p / 100)), cible: 'N',
indice: `Combien représentent $${p}$ € par rapport au prix de départ ?`, indice2: 'Un pourcentage est une proportion : il faut dire « de quoi ».'
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const comparer = (o) => ({
type: 'exact', title: 'Comparer deux méthodes', skill: 'Choisir une méthode adaptée',
statement: `${o.sujet} Léa et Tom trouvent le même résultat par deux méthodes justes.\n\n**Méthode de Léa.** ${o.lea}\n\n**Méthode de Tom.** ${o.tom}\n\n**Quel nombre se cache derrière $\\square$ ?**${o.format ? `\n\n*${o.format}*` : ''}`,
answer: o.answer, hint1: o.indice1, hint2: o.indice2,
solution: `${o.solution}\n\n**Quelle méthode choisir ?** ${o.choix}`
});
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
methode_4P1(tier) {
if (tier < 2 || tier > 3) return null;
const t = pick([10, 20, 25, 30, 40, 5, 15]), prix = pick([40, 60, 80, 120, 200, 160]), baisse = Math.random() < 0.5, pct = baisse ? 100 - t : 100 + t, d = prix * t / 100, fin = baisse ? prix - d : prix + d;
return comparer({
sujet: `**Pour aller plus loin** (notion étudiée en 3e).\nUn article à $${prix}$ € ${baisse ? 'baisse' : 'augmente'} de $${t}\\,\\%$.`,
lea: `Elle calcule $${t}\\,\\%$ de $${prix}$, soit $${dec(d)}$, puis $${prix} ${baisse ? '-' : '+'} ${dec(d)} = ${dec(fin)}$. Le nouveau prix est $${dec(fin)}$ €.`,
tom: `Il multiplie $${prix}$ par $\\square$ et trouve directement $${dec(fin)}$ €.`,
answer: G.formatDecimal(pct / 100, { text: true }), format: 'Donner un nombre décimal.',
indice1: `Après ${baisse ? 'la baisse' : 'la hausse'}, quel pourcentage de l'ancien prix paie-t-on ?`, indice2: `On paie $${pct}\\,\\%$ de l'ancien prix.`,
solution: `Le nouveau prix représente $100\\,\\% ${baisse ? '-' : '+'} ${t}\\,\\% = ${pct}\\,\\%$ de l'ancien. On multiplie donc par $${dec(pct / 100)}$ : $${prix} \\times ${dec(pct / 100)} = ${dec(fin)}$.`,
choix: 'Pour une seule évolution, les deux conviennent. Le coefficient multiplicateur devient plus rapide pour plusieurs évolutions de suite, ou pour retrouver l\'ancien prix.'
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
const frac = G.atelier.frac;
const pl = G.atelier.pl;
const rep = G.atelier.rep;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const T = G.atelierFigures.T;
const repere = G.atelierFigures.repere;
const pgcd = (a, b) => G.gcd(a, b);
const R = (x) => Math.round(x * 1e6) / 1e6;
const court = (x, n = 2) => Math.abs(x * 10 ** n - Math.round(x * 10 ** n)) < 1e-7;
const uniques = (l, juste) => { const cle = (x) => String(x).replace(',', '.'), vu = new Set([cle(juste)]); return l.map(({ a, m }) => ({ m, a: a instanceof RegExp ? a : [a].flat().filter((x) => { const neuf = !vu.has(cle(x)); vu.add(cle(x)); return neuf; }) })).filter((f) => f.a instanceof RegExp || f.a.length); };
const exo = (x) => G.atelier.exo({ ...x, fautes: uniques(x.fautes, x.answer) });
const PAL = '**Pour aller plus loin** (notion étudiée en 3e).\n';
function anciennes(q, o) {
const S = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]*>/g, '').replace(/^\*\*Pour aller plus loin.*\n/, ''), N = o.nombres(S), rep0 = Number(String(q.answer).replace(',', '.'));
const v = (x) => (court(x, 4) ? R(x) : [o.decimal(x, 2), o.decimal(x, 1)].filter((z) => /[1-9]/.test(z))), monte = /augment/i.test(S), s = monte ? 1 : -1;
const quatre = ([a, b, c], unite) => [
{ a: v(b + c - a), m: `Tu as ajouté le même nombre aux deux grandeurs. Dans une situation de proportionnalité, on **multiplie** par un même nombre.` },
{ a: v(b / a), m: unite },
{ a: v(b * c), m: `Tu as multiplié $${nb(b)}$ par $${nb(c)}$, mais $${nb(b)}$ correspond à $${nb(a)}$, pas à $1$. Il manque une division.` },
{ a: v(a * c / b), m: 'Le quotient est à l\'envers : cherche d\'abord ce qui correspond à $1$.' }
];
switch (q.title) {
case 'Quatrième proportionnelle': case 'Prix proportionnel à la quantité': case 'Proportionnalité dans une recette de cuisine': case 'Quatrième proportionnelle : choisir sa procédure': case 'Longueur d\'un arc : une relation de proportionnalité':
return quatre(N, 'C\'est la valeur qui correspond à $1$. Il reste à la multiplier par la quantité demandée.');
case 'Loi d\'Ohm : une formule de proportionnalité':
return [{ a: v(N[0] / N[1]), m: 'C\'est la résistance $R$, le coefficient de proportionnalité. Il reste à calculer la tension demandée.' }, { a: v(N[0] + N[2] - N[1]), m: 'Tu as ajouté le même nombre à la tension et à l\'intensité. Ici, on passe de $I$ à $U$ en multipliant toujours par $R$.' },
{ a: v(N[0] * N[2]), m: 'Tu as multiplié la tension mesurée par la nouvelle intensité. La formule $U = R \\times I$ demande d\'abord la résistance.' }];
case 'Loi d\'Ohm : calculer une résistance':
return [{ a: v(N[0] * N[1]), m: 'Tu as multiplié la tension par l\'intensité. Dans $U = R \\times I$, le facteur $R$ s\'obtient par une division.' }, { a: v(N[1] / N[0]), m: 'Le quotient est à l\'envers : on divise la tension par l\'intensité.' }];
case 'Partage selon un ratio': case 'Ratio à trois termes': {
const tot = N[0], parts = q.title === 'Partage selon un ratio' ? N.slice(1, 3) : N.slice(1, 4), somme = parts.reduce((x, y) => x + y, 0), u = tot / somme, moi = Math.round(rep0 / u), autres = parts.filter((p) => p !== moi);
return [
{ a: autres.map((p) => v(p * u)).flat(), m: parts.length === 2 ? 'C\'est la somme reçue par l\'autre personne. Le premier nombre du ratio correspond au premier prénom.' : 'C\'est la quantité d\'un autre ingrédient. Les nombres du ratio sont dans le même ordre que les ingrédients.' },
{ a: v(u), m: 'C\'est la valeur d\'une seule part. Combien de parts faut-il compter ici ?' },
{ a: v(tot / moi), m: `Tu as partagé le total en $${moi}$. Il faut le partager entre **toutes** les parts du ratio.` },
...(parts.length === 2 ? [{ a: v(tot * moi / autres[0]), m: `Tu as pris $${frac(moi, autres[0])}$ du total. Cette fraction compare les deux personnes entre elles, pas une personne au total.` }] : [{ a: v(tot / 3), m: 'Tu as partagé en trois quantités égales. Le ratio dit combien de parts reviennent à chaque ingrédient.' }])
];
}
case 'Comparer deux méthodes': {
const t = N[1];
return [{ a: v(t / 100), m: `En multipliant par ce nombre, on trouve seulement le montant de la ${monte ? 'hausse' : 'baisse'}, pas le nouveau prix.` },
{ a: v(1 - s * t / 100), m: `Compare ce nombre à $1$ : en multipliant, le prix ${monte ? 'diminuerait' : 'augmenterait'}.` },
{ a: v(100 + s * t), m: 'C\'est un pourcentage de l\'ancien prix. Pour multiplier, écris-le d\'abord sous la forme d\'une fraction sur $100$.' }];
}
case 'Reconnaître un tableau de proportionnalité':
return [{ a: /^Oui/, m: 'Calcule le quotient dans **chaque** colonne, sans t\'arrêter à la première : les trois sont-ils égaux ?' },
{ a: /^Non : on ajoute/, m: 'Calcule la différence entre les deux lignes, colonne par colonne : trouves-tu trois fois le même nombre ?' },
{ a: /^Non : les quotients/, m: 'L\'une des deux régularités est présente. Calcule les trois quotients, puis les trois différences.' }];
case 'Reconnaître graphiquement la proportionnalité':
return [{ a: /^Oui/, m: 'Il faut deux conditions : une ligne droite **et** le passage par l\'origine. Vérifie-les l\'une après l\'autre.' },
{ a: /ne passe pas par l'origine/, m: 'Regarde le point de départ de la ligne sur l\'axe vertical, puis vérifie avec une règle si elle est droite.' },
{ a: /ne sont pas alignés/, m: 'Pose une règle le long de la ligne tracée : tous les points sont bien sur la règle.' }];
case 'Exploiter un graphique de proportionnalité': {
const x = N[N.length - 1], k = rep0 / x;
return [{ a: v(k), m: 'C\'est le coefficient de proportionnalité, la valeur qui correspond à $1$. Il reste une multiplication.' }, { a: v(x), m: 'C\'est la valeur de l\'axe horizontal, déjà donnée. On cherche celle de l\'axe vertical.' }, { a: v(x / k), m: 'Tu as divisé par le coefficient. Pour passer de l\'axe horizontal à l\'axe vertical, on multiplie.' }];
}
case 'Pour aller plus loin : appliquer une évolution avec le coefficient multiplicateur': case 'Prix final après réduction': {
const [P, t] = N;
return [{ a: v(P * t / 100), m: `C'est le montant de la ${monte ? 'hausse' : 'baisse'}. On demande le nouveau prix.` }, { a: v(P + s * t), m: `Tu as compté $${t}$ €. Or $${t}\\,\\%$ se calcule sur le prix de départ.` },
{ a: v(P * (1 - s * t / 100)), m: `Ici, le prix ${monte ? 'augmente' : 'baisse'} : compare ta réponse au prix de départ.` }];
}
case 'Pour aller plus loin : coefficient multiplicateur d\'une évolution': {
const t = N[0];
return [{ a: v(t / 100), m: `En multipliant par ce nombre, on obtient seulement $${t}\\,\\%$ du prix, donc le montant de la variation.` }, { a: v(1 - s * t / 100), m: `Compare ce nombre à $1$ : fait-il augmenter ou diminuer le prix ?` },
{ a: [v(100 + s * t), v(t)].flat(), m: 'C\'est un pourcentage. Le nombre par lequel on multiplie s\'écrit en divisant par $100$.' },
...(t < 10 ? [{ a: v(1 + s * t / 10), m: `Attention à l'écriture décimale : $${t}\\,\\%$, ce sont $${t}$ centièmes, pas $${t}$ dixièmes.` }] : [])];
}
case 'Calculer un pourcentage': {
const [tot, n] = N;
return [{ a: v(n / tot), m: 'C\'est la proportion, en écriture décimale. Il reste à l\'exprimer sur $100$.' }, { a: v(n), m: 'C\'est un nombre d\'élèves. Combien y en aurait-il sur $100$, avec la même proportion ?' },
{ a: v(100 - rep0), m: 'C\'est le pourcentage des élèves qui ne sont **pas** demi-pensionnaires.' }, { a: v(tot / n), m: 'Le quotient est à l\'envers : on divise la partie par le total.' }];
}
case 'Calcul du montant d\'une réduction': case 'Montant d\'une augmentation en pourcentage': {
const [P, t] = N, h = /augmentation/.test(q.title);
return [{ a: v(h ? P + rep0 : P - rep0), m: `C'est le nouveau prix, après la ${h ? 'hausse' : 'remise'}. On demande seulement le montant de la ${h ? 'hausse' : 'remise'}.` }, { a: v(t), m: `$${t}\\,\\%$, ce n'est pas $${t}$ € : ce sont $${t}$ centièmes du prix.` },
{ a: v(P / t), m: `Tu as divisé par $${t}$. Prendre $${t}\\,\\%$, c'est multiplier par $${frac(t, 100)}$.` }];
}
case 'Trouver l\'erreur : appliquer un pourcentage': case 'Trouver l\'erreur : partager selon un ratio':
return [1, 2, 3, 4].filter((k) => k !== rep0).map((k) => ({ a: String(k), m: 'Ce n\'est pas la première ligne fausse. Pars de l\'énoncé et refais chaque ligne dans l\'ordre.' }));
case 'Corriger l\'erreur : appliquer un pourcentage': {
const [P, t] = N, faux = N[N.length - 1];
return [{ a: v(faux), m: 'C\'est le résultat du travail faux. Refais le calcul depuis le début.' }, { a: v(P * t / 100), m: 'C\'est le montant de la hausse, calculé sur le bon prix. On demande le nouveau prix.' }, { a: v(P * (1 - t / 100)), m: 'Ici, le prix augmente : compare ta réponse au prix de départ.' }];
}
case 'Corriger l\'erreur : partager selon un ratio': {
const [tot, a, b] = N, u = tot / (a + b), p = Math.min(a, b), g = Math.max(a, b);
return [{ a: v(g * u), m: 'C\'est la plus grande des deux sommes. Relis la question.' }, { a: v(u), m: 'C\'est la valeur d\'une seule part. Il reste à la multiplier.' }, { a: [v(tot / g * p), v(tot / p), v(tot / g), v(tot / 2 * p), v(tot / (a * b)), v(tot / (a * b) * p)].flat(), m: 'Le total se partage entre toutes les parts : compte celles des deux amis.' }];
}
case 'Pour aller plus loin : deux évolutions successives': {
const [P, a, b] = N;
return [{ a: v(P * (1 + (a - b) / 100)), m: 'Tu as combiné les deux pourcentages. La baisse se calcule sur le prix déjà augmenté, pas sur le prix de départ.' }, { a: v(P * (1 + a / 100)), m: 'C\'est le prix après la hausse. Il reste la baisse à appliquer.' },
{ a: v(P * (1 - b / 100)), m: 'Tu as appliqué seulement la baisse. Commence par la hausse.' }, { a: v(P * (1 + a / 100) * b / 100), m: 'C\'est le montant de la baisse. Il reste à le retirer du prix augmenté.' }];
}
case 'Pour aller plus loin : retrouver un pourcentage d\'évolution': {
const [P, F] = N, e = Math.abs(F - P);
return [{ a: v(F / P), m: 'C\'est le coefficient multiplicateur. Compare-le à $1$ pour trouver le pourcentage.' }, { a: v(100 * F / P), m: 'C\'est le nouveau prix en pourcentage de l\'ancien. Compare-le à $100\\,\\%$.' },
{ a: v(e), m: 'C\'est l\'écart en euros. Compare-le au prix de départ pour obtenir un pourcentage.' }, { a: v(100 * e / F), m: 'Tu as divisé l\'écart par le nouveau prix. Un pourcentage d\'évolution se calcule sur le prix **de départ**.' }];
}
case 'Grandeur quotient : débit': {
const [w, m, V] = N;
return [{ a: v(w / m), m: 'C\'est le débit, en litres par minute. Il reste à trouver la durée pour la cuve.' }, { a: v(V / w), m: `C'est le nombre de fois $${w}$ L dans la cuve. Chaque remplissage dure $${m}$ minutes.` },
{ a: v(V / m), m: `Tu as divisé le volume de la cuve par $${m}$ minutes, la durée d'un autre remplissage. Divise-le par le débit.` }, { a: v(V - w + m), m: 'Tu as ajouté le même nombre au volume et à la durée. Ces grandeurs sont proportionnelles : on multiplie.' }];
}
case 'Conversion composée : débit': {
const x = N[0];
return /en L\/min\./.test(S)
? [{ a: v(x * 1000), m: 'Le volume est bien converti, mais c\'est encore le nombre de litres par **heure**.' }, { a: v(x / 60), m: 'Tu as converti la durée. Il reste à convertir les mètres cubes en litres.' }, { a: v(x * 60000), m: 'En une minute, il s\'écoule moins d\'eau qu\'en une heure : la conversion de la durée est à l\'envers.' }]
: [{ a: v(x * 60), m: 'C\'est le nombre de **litres** par heure. Il reste à convertir en mètres cubes.' }, { a: v(x / 1000), m: 'C\'est le nombre de mètres cubes par **minute**. Combien s\'en écoule-t-il en une heure ?' }, { a: v(x / 60000), m: 'En une heure, il s\'écoule plus d\'eau qu\'en une minute : la conversion de la durée est à l\'envers.' }];
}
case 'Distance parcourue connaissant vitesse et durée':
return [{ a: v(N[0] * (N[1] + N[2] / 100)), m: 'Tu as remplacé les minutes par des centièmes d\'heure. Une heure a $60$ minutes : divise les minutes par $60$.' }, { a: v(N[0] * N[1]), m: `C'est la distance en $${N[1]}$ h. Il reste la distance parcourue pendant les $${N[2]}$ minutes.` },
{ a: v(N[0] * (N[1] * 60 + N[2])), m: 'Tu as multiplié des km/h par des minutes. La durée doit être en heures.' }, { a: v(N[0] / (N[1] + N[2] / 60)), m: 'Tu as divisé. La distance est le produit de la vitesse par la durée.' }];
case 'Durée d\'un trajet en minutes':
return [{ a: v(N[1] / N[0]), m: 'C\'est la durée en heures. On la demande en minutes.' }, { a: v(N[1] / N[0] * 100), m: 'Une heure a $60$ minutes, et non $100$ : revois la conversion.' }, { a: v(N[0] / N[1] * 60), m: 'Le quotient est à l\'envers : la durée est la distance divisée par la vitesse.' }, { a: v(N[0] / N[1]), m: 'Tu as divisé la vitesse par la distance. Pour une durée, on divise la distance par la vitesse.' }];
case 'Vitesse moyenne sur un trajet de 1h30': case 'Vitesse moyenne et durée décimale': {
const [d, h, m] = N;
return [{ a: v(d / (h + m / 100)), m: 'Tu as remplacé les minutes par des centièmes d\'heure. $30$ minutes, c\'est une demi-heure.' }, { a: v(d / (60 * h + m)), m: 'C\'est la distance parcourue en une **minute**. On demande la vitesse en km/h.' },
{ a: v(d * (h + m / 60)), m: 'Tu as multiplié. La vitesse est le quotient de la distance par la durée.' }, { a: v(d), m: 'C\'est la distance en $1$ h $30$ min. On cherche celle qu\'on parcourt en une heure.' }];
}
case 'Vitesse moyenne sur un trajet de 45 minutes':
return [{ a: v(N[0] / N[1]), m: 'C\'est la distance parcourue en une **minute**. On demande la vitesse en km/h.' }, { a: v(N[0] / 0.45), m: '$45$ minutes ne font pas $0{,}45$ h. C\'est trois quarts d\'heure : convertis cette fraction en nombre décimal.' },
{ a: v(N[0] * 0.75), m: 'Tu as multiplié. En une heure entière, le train parcourt plus de kilomètres qu\'en $45$ minutes.' }];
case 'Grandeur produit : énergie':
return [{ a: v(N[0] * N[1]), m: 'La puissance est en watts, mais l\'énergie est demandée en **kilo**wattheures. Convertis d\'abord la puissance.' }, { a: v(N[0] / 1000), m: 'C\'est la puissance en kilowatts. Il reste à la multiplier par la durée.' }, { a: [v(N[0] * N[1] / 100), v(N[0] * N[1] / 10)].flat(), m: 'Revois la conversion : un kilowatt, c\'est mille watts.' }];
case 'Grandeur produit : trafic':
return [{ a: v(N[0] + N[1]), m: 'Tu as additionné. Des passagers-kilomètres s\'obtiennent par une multiplication.' }];
case 'Concentration : masse à dissoudre':
return [{ a: v(N[0]), m: 'C\'est la masse de sel dans un seul litre. Relis le volume.' }, { a: v(N[0] / N[1]), m: 'Tu as divisé. Chaque litre contient la même masse de sel : on multiplie par le nombre de litres.' }];
case 'Concentration : volume de solution':
return [{ a: v(N[0] * N[1]), m: 'Tu as multiplié. Cherche plutôt combien de fois la masse contenue dans un litre entre dans la masse disponible.' }, { a: v(N[1] / N[0]), m: 'Le quotient est à l\'envers : on divise la masse disponible par la masse contenue dans un litre.' }];
case 'Grandeur quotient : concentration':
return [{ a: v(N[0] / N[1]), m: 'Le quotient est à l\'envers : des g/L sont des grammes **divisés** par des litres.' }, { a: v(N[0] * N[1]), m: 'Tu as multiplié. La concentration dit combien de grammes il y a dans **un** litre.' }];
case 'Grandeur quotient : masse volumique':
return [{ a: v(N[1] / N[0]), m: 'Le quotient est à l\'envers : des g/cm³ sont des grammes **divisés** par des cm³.' }, { a: v(N[0] * N[1]), m: 'Tu as multiplié. La masse volumique dit combien pèse **un** centimètre cube.' }];
case 'Grandeur quotient : calculer une masse':
return [{ a: v(N[1] / N[0]), m: 'Tu as divisé. Chaque centimètre cube a la même masse : on multiplie par le nombre de cm³.' }, { a: v(N[0]), m: 'C\'est la masse d\'un seul centimètre cube.' }];
case 'Défi : ratio et quantité totale': {
const [a, b, p] = N, u = p / b;
return [{ a: v(a * u), m: 'C\'est la part de l\'autre personne. On demande le montant total.' }, { a: v(u), m: 'C\'est la valeur d\'une seule part. Combien y a-t-il de parts en tout ?' }, { a: v(p * (a + b)), m: `Tu as compté $${p}$ € pour chaque part. Or cette somme correspond à $${b}$ parts.` }, { a: v(p / a * (a + b)), m: 'Tu as échangé les deux nombres du ratio. La somme donnée est celle de la deuxième personne.' }];
}
case 'Défi : Vitesse moyenne sur deux étapes (Le piège de la moyenne)': case 'Défi : Vitesse moyenne sur deux tronçons successifs': {
const w = [...S.matchAll(/\$([\d{},]+)\\text\{ km\/h\}\$/g)].map((m) => o.nombres(m[1])[0]), [D] = N, t = D / 2 / w[0] + D / 2 / w[1];
return [{ a: v((w[0] + w[1]) / 2), m: 'C\'est la moyenne des deux vitesses. Mais on roule plus longtemps à la petite vitesse : calcule la durée de chaque étape.' }, { a: v(t), m: 'C\'est la durée totale, en heures. Il reste à diviser la distance totale par cette durée.' },
{ a: v(D / 2 / t), m: 'Tu as divisé la longueur d\'une seule étape par la durée totale. Prends la distance totale.' }, { a: v(w[0] + w[1]), m: 'Tu as additionné les vitesses. On divise la distance totale par la durée totale.' }];
}
case 'Pour aller plus loin : retrouver le prix avant réduction': {
const [F, t] = N;
return [{ a: v(F * (1 + t / 100)), m: `Tu as ajouté $${t}\\,\\%$ du prix soldé. Mais la réduction était calculée sur le prix de départ, qui est plus grand.` }, { a: v(F * (1 - t / 100)), m: 'Tu as appliqué la réduction une deuxième fois. Le prix cherché est plus grand que le prix soldé.' },
{ a: v(F + t), m: `$${t}\\,\\%$ de réduction ne veut pas dire $${t}$ € de réduction.` }, { a: v(F * 100 / t), m: `Tu as fait comme si le prix payé était $${t}\\,\\%$ du prix de départ. Quel pourcentage reste-t-il à payer ?` }];
}
case 'Défi : longueur d\'un arc de cercle': {
const [P, , a] = N;
return [{ a: v(P / 360), m: 'C\'est la longueur d\'un arc de $1^\\circ$. Il reste à multiplier par l\'angle.' }, { a: v(P * a / 180), m: 'Un tour complet correspond à $360^\\circ$, pas à $180^\\circ$.' }, { a: v(P * a / 100), m: `$${a}^\\circ$ n'est pas $${a}\\,\\%$ : compare l'angle à un tour complet.` }, { a: v(360 / a), m: 'C\'est le nombre d\'arcs de cette taille dans un tour complet. Il reste à partager la longueur du cercle.' }];
}
case 'Défi : conversion composée d\'un débit': {
const x = N[0];
return [{ a: v(x * 1000), m: 'C\'est le nombre de litres par **seconde**. Combien s\'en écoule-t-il en une minute ?' }, { a: v(x * 60), m: 'Tu as converti la durée, mais le volume est encore en mètres cubes.' }, { a: v(x * 3600000), m: 'C\'est le nombre de litres par **heure**. Combien de secondes y a-t-il dans une minute ?' }, { a: v(x * 1000 / 60), m: 'En une minute, il s\'écoule plus d\'eau qu\'en une seconde : la conversion de la durée est à l\'envers.' }];
}
case 'Défi : convertir une vitesse': {
const x = N[0];
return [{ a: v(x * 1000), m: 'C\'est la distance en mètres parcourue en une **heure**. Il reste à trouver celle parcourue en une seconde.' }, { a: v(x * 1000 / 60), m: 'C\'est la distance en mètres parcourue en une **minute**. Une heure a $3\\,600$ secondes.' },
{ a: v(x * 3.6), m: 'La conversion est à l\'envers : en une seconde, on parcourt moins de mètres que de kilomètres en une heure.' }, { a: v(x / 60), m: 'C\'est la distance en **kilomètres** parcourue en une minute.' }];
}
case 'Défi : trafic sur deux trajets': {
const [a, b, c, d] = N;
return [{ a: v((a + c) * (b + d)), m: 'Tous les passagers n\'ont pas fait toute la distance : calcule le trafic de chaque trajet, puis additionne.' }, { a: [v(a * b), v(c * d)].flat(), m: 'C\'est le trafic d\'un seul trajet. On demande celui de la journée.' }];
}
case 'Défi : énergie consommée et coût': {
const [P, h, n, c] = N, E = P * h * n / 1000;
return [{ a: v(E), m: 'C\'est l\'énergie consommée, en kWh. Il reste à calculer son prix.' }, { a: v(E * c * 1000), m: 'La puissance est en watts, mais le prix est donné par **kilo**wattheure. Convertis d\'abord.' }, { a: v(E * c / n), m: 'C\'est le coût d\'une seule journée. Relis la durée totale.' }, { a: v(E / c), m: 'Tu as divisé par le prix d\'un kilowattheure. Chaque kWh coûte le même prix : on multiplie.' }];
}
default: return [];
}
}
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_4P1(q, o) { return q.fautes && /recette de cuisine|convertir une vitesse/.test(q.title) ? [] : uniques(anciennes(q, o), q.answer); },
familles_4P1() {
return {
1: [
() => {
const [n1, d1, n2, d2] = pick([['riz', 'du riz', 'lentilles', 'des lentilles'], ['jus', 'du jus', 'eau', 'de l\'eau'], ['sable', 'du sable', 'terreau', 'du terreau'], ['noix', 'des noix', 'raisins', 'des raisins'], ['bleu', 'du bleu', 'jaune', 'du jaune']]);
const [a, b] = cherche(() => [rnd(1, 7), rnd(1, 7)], ([x, y]) => x !== y && pgcd(x, y) === 1 && x + y <= 9), k = rnd(0, 1), s = a + b, u = Math.min(40, 300 / s), moi = k ? b : a, autre = k ? a : b, dm = k ? d2 : d1, da = k ? d1 : d2;
const art = dm.replace(/^du /, 'le ').replace(/^des /, 'les ').replace(/^de l'/, 'l\''), rep2 = `${/^des/.test(dm) ? 'représentent' : 'représente'} ${art}`, F = fig(`Bande partagée en ${s} parts égales : ${a} ${pl(a, 'part')} pour « ${n1} », puis ${b} ${pl(b, 'part')} pour « ${n2} ».`,
Array.from({ length: s }, (_, i) => rect(i * u, 0, u, 34, { fond: i < a ? C.bleu : C.orange, f: 0.3, w: 1.4 })).join('') + T(0, 54, n1, { a: 'start', c: C.bleu }) + T(s * u, 54, n2, { a: 'end', c: C.orange }));
return exo({
title: 'Du ratio à la fraction du total', skill: 'Relier un ratio et une fraction d\'un total',
statement: `On mélange ${d1} et ${d2} dans le ratio $${a} : ${b}$.${F}Quelle fraction **du mélange** ${rep2} ?`, answer: rep(moi, s),
hint1: 'Combien de parts égales y a-t-il dans tout le mélange ?', hint2: `Il y a $${a} + ${b} = ${s}$ parts en tout.`,
solution: `Le mélange compte $${a} + ${b} = ${s}$ parts égales, dont $${moi}$ ${pl(moi, 'part')} ${dm.replace(/^du /, 'de ').replace(/^des /, 'de ').replace(/^de la /, 'de ').replace(/^de l'/, 'd\'')}.\n\nDonc ${art} ${/^des/.test(dm) ? 'représentent' : 'représente'} $${frac(moi, s)}$ du mélange.`,
fautes: [{ a: rep(moi, autre), m: `Cette fraction compare ${art} à l'autre ingrédient. On demande une fraction du mélange **entier**.` }, { a: rep(autre, s), m: `C'est la fraction du mélange pour l'autre ingrédient. Relis l'ordre du ratio.` }]
.concat(moi > 1 ? [{ a: rep(1, s), m: 'C\'est la fraction qui correspond à une seule part. Compte toutes celles de cet ingrédient.' }] : [])
});
},
() => {
const [obj, un] = pick([['grillage', 'm'], ['corde', 'm'], ['fromage', 'kg'], ['peinture', 'L'], ['terreau', 'kg'], ['noix', 'kg']]), inverse = rnd(0, 1);
const [n, u, m] = cherche(() => [rnd(3, 8), pick(obj === 'fromage' ? [12, 14, 15, 18] : [2, 3, 4, 5, 6, 7, 8]), rnd(4, 15)], ([a, b, c]) => c !== a && c % a && a % c && a !== b && c !== b && a * b !== c), P = n * u, Y = m * u;
const de = /^[aeiou]/.test(obj) ? `d'${obj}` : `de ${obj}`, base = `$${n}$ ${un} ${de} coûtent $${P}$ €. Le prix est proportionnel à la quantité.\n\n`;
const L = inverse
? { q: `Quel calcul donne la quantité qu'on peut acheter avec $${Y}$ € ?`, bon: `$${Y} \\div ${P} \\times ${n}$`, h: `$1$ ${un} coûte $${P} \\div ${n} = ${u}$ €.`, sol: `$${Y} \\div ${P}$ dit combien de fois on dépense $${P}$ €, et pour $${P}$ € on a $${n}$ ${un}. La quantité est donc $${Y} \\div ${P} \\times ${n} = ${m}$ ${un}.\n\nOn vérifie : $${m} \\times ${u} = ${Y}$.`,
faux: [[`$${Y} \\times ${P} \\div ${n}$`, 'Ce calcul multiplie une somme en euros par un prix. On cherche une quantité : combien de fois un prix dans une somme.'], [`$${n} + (${Y} - ${P})$`, 'Un euro de plus ne donne pas une unité de plus. On multiplie, on n\'ajoute pas.'], [`$${Y} \\div ${n}$`, `Ce calcul partage la somme en $${n}$. Mais $${n}$ est une quantité, ce n'est pas un prix à l'unité.`], [`$${P} \\div ${Y} \\times ${n}$`, `Le premier quotient est à l'envers. Combien de fois $${P}$ € y a-t-il dans $${Y}$ € ?`]] }
: { q: `Quel calcul donne le prix de $${m}$ ${un} ${de} ?`, bon: `$${P} \\div ${n} \\times ${m}$`, h: `Le prix de $1$ ${un} s'obtient en partageant $${P}$ € en $${n}$.`, sol: `$${P} \\div ${n}$ est le prix de $1$ ${un}. On le multiplie par $${m}$ : $${P} \\div ${n} \\times ${m} = ${Y}$ €.`,
faux: [[`$${n} \\div ${P} \\times ${m}$`, `Le premier quotient donne la quantité achetée avec $1$ €, pas le prix de $1$ ${un}.`], [`$${P} + (${m} - ${n})$`, `Ce calcul ajoute $1$ € par ${un === 'm' ? 'mètre' : un === 'L' ? 'litre' : 'kilogramme'} de plus ou de moins. Est-ce vraiment le prix ?`], [`$${P} \\times ${m}$`, `$${P}$ € est le prix de $${n}$ ${un}, pas celui de $1$ ${un}.`], [`$${P} \\times ${n} \\div ${m}$`, `Teste avec une quantité deux fois plus grande que $${m}$ : ce calcul donnerait un prix plus petit.`]] };
return qcm({
title: 'Choisir le bon calcul pour un prix', skill: 'Choisir une procédure de proportionnalité', statement: base + L.q, bon: L.bon, faux: melange(L.faux),
hint1: `Combien coûte $1$ ${un} ?`, hint2: L.h, solution: L.sol
});
},
() => {
const [quoi, A, dA, B, dB, un, ratios, m, M] = pick([
['une vinaigrette', 'l\'huile', 'd\'huile', 'le vinaigre', 'de vinaigre', 'cL', [[3, 1], [5, 2], [4, 1], [3, 2], [7, 2]], 2, 6],
['un mortier', 'le ciment', 'de ciment', 'le sable', 'de sable', 'kg', [[1, 3], [1, 4], [2, 5], [2, 7]], 5, 20],
['un muesli', 'l\'avoine', 'd\'avoine', 'les fruits secs', 'de fruits secs', 'g', [[4, 1], [5, 2], [7, 3], [5, 3]], 20, 60],
['une limonade', 'le jus de citron', 'de jus de citron', 'l\'eau', 'd\'eau', 'cL', [[1, 5], [2, 7], [1, 6], [2, 9]], 3, 12]]);
const [a, b] = pick(ratios), k = rnd(0, 1), u = rnd(m, M), x = k ? b : a, y = k ? a : b, dx = k ? dB : dA, dy = k ? dA : dB;
return exo({
title: 'Une quantité connue, l\'autre à trouver', skill: 'Utiliser un ratio sans connaître le total',
statement: `Pour préparer ${quoi}, on mélange ${A} et ${B} dans le ratio $${a} : ${b}$. On utilise $${x * u}$ ${un} ${dx}. Combien faut-il ${dy}, en ${un} ?`, answer: String(y * u),
hint1: `À combien de parts correspondent les $${x * u}$ ${un} ${dx} ?`, hint2: x > 1 ? `$${x * u}$ ${un} représentent $${x}$ parts : une part vaut $${u}$ ${un}.` : `$${u}$ ${un}, c'est la valeur d'une part.`,
solution: `Les $${x * u}$ ${un} ${dx} représentent $${x}$ ${pl(x, 'part')}. ${x > 1 ? `Une part vaut $${x * u} \\div ${x} = ${u}$ ${un}.` : `Une part vaut donc $${u}$ ${un}.`}\n\nIl faut $${y}$ ${pl(y, 'part')} ${dy} : $${y} \\times ${u} = ${y * u}$ ${un}.`,
fautes: [{ a: String(x * u + y - x), m: `Tu as ${y > x ? 'ajouté' : 'retiré'} l'écart entre les deux nombres du ratio. Un ratio compare des parts : cherche la valeur d'une part.` },
{ a: String((x + y) * u), m: 'C\'est la quantité totale du mélange. On demande un seul ingrédient.' }, { a: String(u), m: 'C\'est la valeur d\'une part. Combien de parts faut-il ?' },
{ a: rep(R(x * u * y / (x + y))), m: 'Tu as partagé la quantité donnée comme si c\'était le total. C\'est celle d\'un seul ingrédient.' }, { a: String(x * u * y), m: x > 1 ? `Tu as compté $${x * u}$ ${un} pour chaque part. Or cette quantité correspond à $${x}$ parts.` : 'Combien de parts faut-il compter ?' }, { a: rep(R(x * u * x / y)), m: 'Tu as échangé les deux nombres du ratio. Ils sont dans le même ordre que les ingrédients.' }]
.filter((f) => f.a !== String(y * u) && court(+f.a.replace(',', '.'), 2))
});
},
() => {
const [d, un, m, M, d2] = pick([['du prix d\'un vélo', '€', 12, 60, 'de ce prix'], ['de la longueur d\'une étape à vélo', 'km', 3, 12, 'de cette longueur'], ['de la masse d\'un colis', 'kg', 2, 3, 'de cette masse'], ['des places d\'un théâtre', 'places', 20, 60, 'de ces places'], ['de la durée d\'un film', 'min', 9, 15, 'de cette durée']]);
const v = rnd(m, M, [10]), t = pick([5, 20, 30, 40, 50, 60, 70, 80, 100, 15].filter((x) => un !== 'places' || v % 2 === 0 || x % 10 === 0)), w = R(v * t / 10), pers = un;
return exo({
title: 'De 10 % à un autre pourcentage', skill: 'Calculer mentalement un pourcentage',
statement: `$10\\,\\%$ ${d}, c'est $${v}$ ${pers}.\n\n${t === 100 ? `Combien cela fait-il en tout, pour $100\\,\\%$${un === 'places' ? '' : `, en ${pers}`} ?` : `Combien font $${t}\\,\\%$ ${d2}${un === 'places' ? '' : `, en ${pers}`} ?`}`.replace(/en € \?/, 'en euros ?').replace(/en min \?/, 'en minutes ?'), answer: rep(w),
hint1: `Par quel nombre passe-t-on de $10\\,\\%$ à $${t}\\,\\%$ ?`, hint2: t === 5 ? '$5\\,\\%$, c\'est la moitié de $10\\,\\%$.' : t === 15 ? '$15\\,\\%$, c\'est $10\\,\\%$ et encore la moitié de $10\\,\\%$.' : `$${t}\\,\\%$, c'est $${t / 10}$ fois $10\\,\\%$.`,
solution: t === 5 ? `$5\\,\\%$, c'est la moitié de $10\\,\\%$. On calcule $${v} \\div 2 = ${nb(w)}$.` : t === 15 ? `$5\\,\\%$, c'est la moitié de $10\\,\\%$, soit $${nb(v / 2)}$. Donc $15\\,\\%$, c'est $${v} + ${nb(v / 2)} = ${nb(w)}$.` : `$${t}\\,\\%$, c'est $${t / 10}$ fois $10\\,\\%$. On calcule $${t / 10} \\times ${v} = ${nb(w)}$.`,
fautes: [{ a: String(v + t - 10), m: 'Tu as ajouté l\'écart entre les pourcentages. Un pourcentage de plus ne fait pas une unité de plus : cherche par combien on multiplie.' }, { a: String(t), m: 'C\'est le pourcentage. On demande la quantité qui lui correspond.' }]
.concat(t === 100 ? [] : [{ a: String(10 * v), m: 'C\'est la quantité entière, pour $100\\,\\%$.' }]).concat([{ a: rep(R(v * t / 100)), m: `Tu as pris $${t}\\,\\%$ de $${v}$. Mais $${v}$ ne représente que $10\\,\\%$ de la quantité.` }, { a: String(v * t), m: `$${v}$ correspond à $10\\,\\%$, pas à $1\\,\\%$.` }]).filter((f) => f.a !== rep(w))
});
}
],
2: [
() => {
const p = prenom(), cas = rnd(0, 3), [t, N] = cherche(() => [[pick([5, 10, 15, 20, 25]), rnd(15, 40) * 20], [pick([15, 20, 30, 35, 40, 45, 60, 65, 70]), rnd(6, 20) * 20], [pick([20, 25, 30, 40, 60, 70, 75, 80]), rnd(8, 30)], [pick([15, 30, 35, 45, 60, 65, 70, 80]), rnd(6, 45) * 10]][cas], ([x, y]) => court(x * y / 100, cas === 2 ? 1 : 0) && x * y / 100 !== x && x !== y), e = R(N * t / 100);
const [txtE, un] = [[`Dans un collège, $${t}\\,\\%$ des élèves viennent à vélo. Cela représente $${e}$ élèves. Combien d'élèves y a-t-il dans ce collège ?`, 'élèves'], [`${p.nom} a lu $${t}\\,\\%$ de son livre, soit $${e}$ pages. Combien de pages ce livre compte-t-il ?`, 'pages'],
[`${p.nom} a déjà parcouru $${t}\\,\\%$ de sa randonnée, soit $${nb(e)}$ km. Quelle est la longueur totale de la randonnée, en km ?`, 'km'], [`Pour acheter une console, ${p.nom} a économisé $${t}\\,\\%$ du prix, soit $${e}$ €. Quel est le prix de cette console, en euros ?`, '€']][cas];
return exo({
title: 'Retrouver le total à partir d\'un pourcentage', skill: 'Retrouver une quantité dont on connaît un pourcentage', statement: txtE, answer: String(N),
hint1: `$${nb(e)}$ est-il le total, ou seulement une partie ?`, hint2: `$${t}\\,\\%$ correspondent à $${nb(e)}$ : combien pour $1\\,\\%$, puis pour $100\\,\\%$ ?`,
solution: `On cherche le total, c'est-à-dire $100\\,\\%$.\n\n$1\\,\\%$, c'est $${nb(e)} \\div ${t} = ${nb(R(N / 100))}$. Donc $100\\,\\%$, c'est $${nb(R(N / 100))} \\times 100 = ${N}$ ${un}.\n\nOn vérifie : $${N} \\times ${frac(t, 100)} = ${nb(e)}$.`,
fautes: [{ a: rep(R(e * t / 100)), m: `Tu as calculé $${t}\\,\\%$ de $${nb(e)}$. Or $${nb(e)}$ est déjà le résultat du pourcentage : on cherche le total, qui est plus grand.` }, { a: rep(R(N / 100)), m: 'C\'est la valeur de $1\\,\\%$. Il reste à passer au total.' },
{ a: rep(R(N - e)), m: 'C\'est ce qui manque pour arriver au total. On demande le total.' }, { a: rep(R(e * (2 - t / 100))), m: `Tu as ajouté $${100 - t}\\,\\%$ de $${nb(e)}$. Ces pourcentages se calculent sur le total, pas sur $${nb(e)}$.` }, { a: rep(R(e * (1 + t / 100))), m: `Tu as ajouté $${t}\\,\\%$ de $${nb(e)}$. Ce pourcentage se calcule sur le total, que l'on ne connaît pas encore.` }, { a: rep(R(e + 100 - t)), m: 'Tu as ajouté des pourcentages à une quantité. Cherche ce que vaut $1\\,\\%$.' }].filter((f) => f.a !== String(N))
});
},
() => {
const vrai = [['le périmètre d\'un carré et la longueur de son côté', 'le périmètre est $4$ fois la longueur du côté'], ['la longueur d\'un cercle et son rayon', 'la longueur est le rayon multiplié par $2\\pi$'], ['la distance parcourue à vitesse constante et la durée', 'on multiplie la durée par la vitesse'],
['le prix de tomates vendues au kilogramme et leur masse', 'on multiplie la masse par le prix d\'un kilogramme'], ['le volume d\'eau versé par un robinet au débit constant et la durée', 'on multiplie la durée par le débit'], ['la masse d\'un bloc de fer et son volume', 'on multiplie le volume par la masse volumique du fer']];
const faux = [['l\'aire d\'un carré et la longueur de son côté', 'si le côté double, l\'aire est multipliée par $4$'], ['la taille d\'une personne et son âge', 'à $40$ ans, on ne mesure pas deux fois plus qu\'à $20$ ans'], ['le prix d\'une course en taxi, avec $3$ € à payer au départ, et la distance', 'pour une distance double, on ne paie pas deux fois les $3$ € du départ'],
['la durée d\'un trajet de $60$ km et la vitesse', 'si la vitesse double, la durée est divisée par $2$'], ['le prix payé dans une salle de sport, avec des frais d\'inscription, et le nombre de mois', 'les frais d\'inscription ne sont payés qu\'une fois'], ['l\'aire d\'un disque et son rayon', 'si le rayon double, l\'aire est multipliée par $4$']];
const n = rnd(1, 3), M = (s) => s[0].toUpperCase() + s.slice(1);
return multi({
titre: 'Des grandeurs proportionnelles ou non', competence: 'Reconnaître une situation de proportionnalité',
sujet: 'Chaque proposition cite deux grandeurs. Sont-elles proportionnelles ? Pour le savoir, essaie avec des nombres simples.', question: 'Quelles grandeurs sont proportionnelles ?',
propositions: melange([...tire(vrai, n).map((x) => [...x, true]), ...tire(faux, 4 - n).map((x) => [...x, false])]).map(([t, p, v]) => ({ t: `${M(t)}.`, v, p: `${M(p)}.` })),
indice: 'Double une grandeur : l\'autre double-t-elle toujours ?', indice2: 'Un prix fixe à payer au départ, ou une aire, empêchent souvent la proportionnalité.'
});
},
() => {
const [d, m, M] = pick([['Un film dure', 1, 2], ['Un trajet en train dure', 1, 4], ['Une randonnée dure', 2, 6], ['Un vol dure', 1, 5]]), h = rnd(m, M), min = 3 * rnd(1, 19), x = R(h + min / 60), dec = R(min / 60);
return rnd(0, 1) ? exo({
title: 'Heures et minutes, heures décimales', skill: 'Convertir une durée',
statement: `${d} $${h}$ h $${min}$ min. Écrire cette durée en heures, avec un nombre décimal.`, answer: rep(x),
hint1: 'Combien de minutes y a-t-il dans une heure ?', hint2: `Quelle partie d'une heure font $${min}$ minutes ? Calcule $${min} \\div 60$.`,
solution: `On convertit les minutes en heures : $${min} \\div 60 = ${nb(dec)}$.\n\nLa durée est donc $${h} + ${nb(dec)} = ${nb(x)}$ h.`,
fautes: [{ a: [rep(R(h + min / 100))].concat(min < 10 ? [`${h},${min}`] : []), m: 'Tu as écrit les minutes après la virgule. Une heure a $60$ minutes, pas $100$ : il faut diviser les minutes par $60$.' }, { a: String(60 * h + min), m: 'C\'est la durée en minutes. On la demande en heures.' }, { a: rep(dec), m: 'C\'est la conversion des minutes seules. Il reste à ajouter les heures entières.' }].filter((f) => f.a !== rep(x))
}) : exo({
title: 'Heures et minutes, heures décimales', skill: 'Convertir une durée',
statement: `${d} $${nb(x)}$ h, c'est-à-dire $${h}$ h et combien de minutes ?`, answer: String(min),
hint1: `Ne garde que la partie décimale : $${nb(dec)}$ h.`, hint2: `Une heure a $60$ minutes : calcule $${nb(dec)} \\times 60$.`,
solution: `La partie décimale est $${nb(dec)}$ h. On la convertit en minutes : $${nb(dec)} \\times 60 = ${min}$.\n\nLa durée est $${h}$ h $${min}$ min.`,
fautes: [{ a: [...new Set([String(R(dec * 100)), String(R(dec * 100)).replace(/0$/, '')])].filter((s) => s !== String(min)), m: 'Tu as lu la partie décimale comme des minutes. Ce sont des dixièmes ou des centièmes d\'heure, et une heure a $60$ minutes.' }, { a: String(60 * h + min), m: `C'est la durée totale en minutes. Les $${h}$ heures entières sont déjà comptées.` }]
});
},
() => {
const [quoi, gx, un, uy, ask] = pick([['du ruban', 'la longueur en mètres', 'm', '€', 'Quelle longueur de ruban peut-on acheter avec'], ['des pommes de terre', 'la masse en kilogrammes', 'kg', '€', 'Quelle masse de pommes de terre peut-on acheter avec'], ['de l\'huile', 'le volume en litres', 'L', '€', 'Quel volume d\'huile peut-on acheter avec']]);
const [x0, y0] = pick([[4, 6], [4, 10], [2, 3], [2, 5], [2, 7], [5, 8], [5, 6], [5, 7], [4, 9], [4, 7], [2, 6], [3, 6], [2, 8]]), k = y0 / x0, n = cherche(() => rnd(7, 24), (z) => court(z * k, 0) && z !== R(k * k * z)), Y = R(n * k);
return exo({
title: 'Retrouver une quantité à partir d\'un graphique', skill: 'Exploiter un graphique de proportionnalité',
statement: `Le graphique donne le prix ${quoi}, en euros, selon ${gx}. Le prix est proportionnel à la quantité.${repere({ x: [0, 6], y: [0, 10], courbes: [{ f: (x) => k * x, nom: '', c: C.bleu, de: 0, a: Math.min(6, 10 / k) }], points: [[x0, y0, 'M']], dit: `Repère, quantité en abscisse de 0 à 6, prix en ordonnée de 0 à 10. Une demi-droite part de l'origine et passe par le point M (${x0} ; ${y0}).` })}${ask} $${Y}$ € ? Répondre en ${un}.`, answer: String(n),
hint1: 'Que veut dire le point $M$ ? Lis ses deux coordonnées.', hint2: `Pour $${x0}$ ${un}, on paie $${y0}$ €. Le prix de $1$ ${un} est donc $${nb(k)}$ €.`,
solution: `Le point $M$ indique que $${x0}$ ${un} coûtent $${y0}$ €. Pour $1$ ${un}, on paie $${y0} \\div ${x0} = ${nb(k)}$ €.\n\nAvec $${Y}$ €, on peut donc acheter $${Y} \\div ${nb(k)} = ${n}$ ${un}.`,
fautes: [{ a: rep(R(Y * k)), m: `Tu as multiplié par le prix à l'unité. $${Y}$ est déjà un prix : on cherche la quantité.` }, { a: rep(R(k)), m: `C'est le prix de $1$ ${un}. Combien de fois ce prix y a-t-il dans la somme ?` }, { a: String(Y - y0 + x0), m: 'Tu as ajouté le même nombre au prix et à la quantité. Sur ce graphique, un de plus en abscisse ne fait pas forcément un de plus en ordonnée.' }].concat(court(Y / x0, 2) ? [{ a: rep(R(Y / x0)), m: `Tu as divisé par $${x0}$, qui est une quantité. Divise par le prix de $1$ ${un}.` }] : []).filter((f) => f.a !== String(n))
});
}
],
3: [
() => {
const cas = rnd(0, 2), [qui, m, M] = pick([['Un cycliste', 15, 28], ['Une voiture', 50, 110], ['Un train', 90, 200], ['Une coureuse', 9, 16]]), [v, t] = cherche(() => [rnd(m, M), pick([12, 15, 20, 24, 25, 30, 35, 36, 40, 42, 45, 48, 50, 54, 75, 80, 90])], ([a, b]) => a !== b && Number.isInteger(a * b / 60) && a * b / 60 !== b && a * b / 60 > 2), d = v * t / 60;
const V = [
{ q: `${qui} roule à $${v}$ km/h et parcourt $${d}$ km. Quel calcul donne la durée du trajet, **en minutes** ?`, bon: `$${d} \\div ${v} \\times 60$`, h: `$${d} \\div ${v}$ donne la durée en heures.`, s: `La durée en heures est $${d} \\div ${v}$. Une heure a $60$ minutes, donc la durée en minutes est $${d} \\div ${v} \\times 60 = ${t}$.`,
f: [[`$${v} \\div ${d} \\times 60$`, 'Le quotient est à l\'envers : pour une durée, on divise la distance par la vitesse.'], [`$${d} \\times ${v} \\div 60$`, 'On ne multiplie pas une distance par une vitesse : cherche combien de fois la distance d\'une heure est contenue dans le trajet.'], [`$${d} \\div ${v}$`, 'Ce calcul donne une durée en heures. Relis l\'unité demandée.'], [`$${d} \\div ${v} \\times 100$`, 'La division donne bien des heures, mais une heure n\'a pas $100$ minutes.']] },
{ q: `${qui} roule à $${v}$ km/h pendant $${t}$ minutes. Quel calcul donne la distance parcourue, en km ?`, bon: `$${v} \\div 60 \\times ${t}$`, h: `En $1$ minute, la distance est $60$ fois plus petite qu'en une heure.`, s: `En $60$ minutes, la distance est $${v}$ km. En $1$ minute, elle est $${v} \\div 60$, donc en $${t}$ minutes : $${v} \\div 60 \\times ${t} = ${d}$ km.`,
f: [[`$${v} \\times ${t}$`, 'Ce calcul multiplie des km/h par des minutes. Les unités de durée doivent être les mêmes.'], [`$${v} \\times ${t} \\div 100$`, 'Une heure n\'a pas $100$ minutes.'], [`$${v} \\div ${t}$`, 'Teste une durée deux fois plus longue : ce calcul donnerait une distance plus petite.'], [`$60 \\div ${v} \\times ${t}$`, `Le premier quotient est à l'envers : il donne le nombre de minutes pour faire $1$ km.`]] },
{ q: `${qui} parcourt $${d}$ km en $${t}$ minutes, à vitesse constante. Quel calcul donne sa vitesse, **en km/h** ?`, bon: `$${d} \\div ${t} \\times 60$`, h: `$${d} \\div ${t}$ donne la distance parcourue en $1$ minute.`, s: `En $1$ minute, la distance est $${d} \\div ${t}$ km. En une heure, elle est $60$ fois plus grande : $${d} \\div ${t} \\times 60 = ${v}$ km/h.`,
f: [[`$${d} \\div ${t}$`, 'Ce calcul donne la distance en une minute. Relis l\'unité demandée.'], [`$${t} \\div ${d} \\times 60$`, 'Le quotient est à l\'envers : une vitesse est une distance divisée par une durée.'], [`$${d} \\times ${t} \\div 60$`, 'Teste une durée deux fois plus longue pour la même distance : ce calcul donnerait une vitesse plus grande.'], [`$${d} \\div ${t} \\times 100$`, 'Une heure n\'a pas $100$ minutes.']] }][cas];
const E = (s) => (/^Une coureuse/.test(s) ? s.replace('roule', 'court') : s);
return qcm({ title: 'Choisir le bon calcul avec une vitesse', skill: 'Utiliser la relation entre distance, durée et vitesse', statement: E(V.q), bon: V.bon, faux: melange(V.f), hint1: 'Une vitesse en km/h dit quelle distance on parcourt en $60$ minutes.', hint2: V.h, solution: V.s });
},
() => {
const [obj, un, prix] = pick([['des bouteilles de jus', 'bouteille', [2, 2.5, 3]], ['des tee-shirts', 'tee-shirt', [8, 9, 10, 12, 15]], ['des cahiers', 'cahier', [2, 2.5, 3, 4]], ['des carnets de croquis', 'carnet', [7, 8, 9, 10]]]), e = /bouteille|place/.test(un) ? 'e' : '';
const tirage = () => { const p = pick(prix), n = pick([6, 12]), P = p * n, t = pick([20, 25, 30, 35, 40]), b = Math.round(P * pick([0.22, 0.28, 0.32, 0.38, 0.42]));
const O = tire([[`« $3$ pour le prix de $2$ »`, P * 2 / 3, `on paie $2$ ${un}s sur $3$, donc $${n * 2 / 3}$ ${un}s sur $${n}$ : $${n * 2 / 3} \\times ${nb(p)} = ${nb(R(P * 2 / 3))}$ €`], [`« $${t}\\,\\%$ de remise sur le total »`, P * (1 - t / 100), `la remise est $${nb(P)} \\times ${frac(t, 100)} = ${nb(R(P * t / 100))}$ €, donc on paie $${nb(P)} - ${nb(R(P * t / 100))} = ${nb(R(P * (1 - t / 100)))}$ €`],
[`« pour $2$ ${un}s, l${e ? 'a' : 'e'} deuxième à moitié prix »`, P * 3 / 4, `$2$ ${un}s coûtent $${nb(p)} + ${nb(p / 2)} = ${nb(1.5 * p)}$ €. Il y a $${n / 2}$ groupes de $2$ : $${n / 2} \\times ${nb(1.5 * p)} = ${nb(R(P * 0.75))}$ €`], [`« $${b}$ € de réduction dès $${Math.max(1, Math.floor(P * 0.08)) * 10}$ € d'achat »`, P - b, `on paie $${nb(P)} - ${b} = ${nb(R(P - b))}$ €`]], 3); return { p, n, P, O: O.map((x) => [x[0], R(x[1]), x[2]]) }; };
const { p, n, P, O } = cherche(tirage, (x) => { const c = x.O.map((y) => y[1]).sort((y, z) => y - z); return x.P >= 12 && c.every((y) => court(y, 2)) && c[1] - c[0] >= 0.4 && c[2] - c[1] >= 0.4; }), min = O.reduce((x, y) => (y[1] < x[1] ? y : x)), autres = O.filter((x) => x !== min);
return exo({
title: 'Trouver l\'offre la moins chère', skill: 'Comparer des réductions',
statement: `On veut acheter $${n}$ ${un}s à $${nb(p)}$ € l'unité. On les achète ${e ? 'toutes' : 'tous'} dans le même magasin, en une seule fois. Trois magasins font chacun une offre :\n\n${O.map((x, i) => `- magasin ${i + 1} : ${x[0]}`).join('\n')}\n\nQuel est le prix **le plus bas** que l'on peut payer, en euros ?`, answer: rep(min[1]),
hint1: 'Calcule d\'abord le prix sans aucune offre, puis le prix à payer dans chaque magasin.', hint2: `Sans offre, on paierait $${n} \\times ${nb(p)} = ${nb(P)}$ €. Au magasin ${O.indexOf(autres[0]) + 1} : ${autres[0][2]}.`,
solution: `Sans offre, on paierait $${n} \\times ${nb(p)} = ${nb(P)}$ €.\n\n${O.map((x, i) => `- Magasin ${i + 1} : ${x[2]}.`).join('\n')}\n\nLe prix le plus bas est $${nb(min[1])}$ €, au magasin ${O.indexOf(min) + 1}.`,
fautes: [{ a: autres.map((x) => rep(x[1])), m: 'C\'est bien le prix dans l\'un des magasins, mais un autre est moins cher.' }, { a: rep(P), m: 'C\'est le prix à payer sans aucune offre. Chaque magasin propose une réduction.' }, { a: O.map((x) => rep(R(P - x[1]))).filter((x) => x !== rep(min[1])), m: 'C\'est le montant d\'une réduction. On demande le prix à payer.' }]
});
},
() => {
const [a, b] = cherche(() => [rnd(1, 7), rnd(3, 11)], ([x, y]) => y - x >= 2 && pgcd(x, y) === 1), [p, q] = prenoms(2), sorte = rnd(0, 2), inv = rnd(0, 1), u = sorte === 0 ? rnd(4, 30) : sorte === 1 ? rnd(2, 9) : rnd(5, 25), E = (b - a) * u;
const [r1, r2] = inv ? [b, a] : [a, b], qu = pick(['total', 'petit', 'grand']), rep1 = { total: (a + b) * u, petit: a * u, grand: b * u }[qu];
const [st, un] = [
[`${p.nom} et ${q.nom} se partagent une somme dans le ratio $${r1} : ${r2}$. ${(inv ? p : q).nom} reçoit $${E}$ € de plus que ${(inv ? q : p).nom}. ${{ total: 'Quelle somme se sont-ils partagée, en euros ?', petit: `Combien ${(inv ? q : p).nom} reçoit-${(inv ? q : p).il}, en euros ?`, grand: `Combien ${(inv ? p : q).nom} reçoit-${(inv ? p : q).il}, en euros ?` }[qu]}`, '€'],
[`Dans un club, le nombre d'adultes et le nombre d'enfants sont dans le ratio $${r1} : ${r2}$. Il y a $${E}$ ${inv ? 'adultes' : 'enfants'} de plus que ${inv ? 'd\'enfants' : 'd\'adultes'}. ${{ total: 'Combien ce club a-t-il de membres ?', petit: `Combien y a-t-il ${inv ? 'd\'enfants' : 'd\'adultes'} ?`, grand: `Combien y a-t-il ${inv ? 'd\'adultes' : 'd\'enfants'} ?` }[qu]}`, ''],
[`Un mélange contient du sirop et de l'eau dans le ratio $${a} : ${b}$. Il y a $${E}$ mL d'eau de plus que de sirop. ${{ total: 'Quel est le volume du mélange, en mL ?', petit: 'Quel est le volume de sirop, en mL ?', grand: 'Quel est le volume d\'eau, en mL ?' }[qu]}`, 'mL']][sorte];
const uu = un ? ` ${un}` : '';
return exo({
title: 'Un ratio et un écart', skill: 'Utiliser un ratio dans un problème inverse', statement: st.replace(/sont-ils partagée/, p.il === 'elle' && q.il === 'elle' ? 'sont-elles partagée' : 'sont-ils partagée'), answer: String(rep1),
hint1: `Combien de parts d'écart y a-t-il entre $${a}$ ${pl(a, 'part')} et $${b}$ parts ?`, hint2: `$${b} - ${a} = ${b - a}$ parts correspondent à $${E}$${uu}.`,
solution: `L'écart est de $${b} - ${a} = ${b - a}$ parts, et il vaut $${E}$${uu}. Une part vaut donc $${E} \\div ${b - a} = ${u}$${uu}.\n\n${{ total: `En tout, il y a $${a} + ${b} = ${a + b}$ parts : $${a + b} \\times ${u} = ${(a + b) * u}$${uu}.`, petit: `La réponse correspond à $${a}$ ${pl(a, 'part')} : $${a} \\times ${u} = ${a * u}$${uu}.`, grand: `La réponse correspond à $${b}$ parts : $${b} \\times ${u} = ${b * u}$${uu}.` }[qu]}\n\nOn vérifie l'écart : $${b * u} - ${a * u} = ${E}$.`,
fautes: [{ a: [(a + b) * u, a * u, b * u].filter((x) => x !== rep1).map(String), m: 'La valeur d\'une part est bien trouvée, mais ce n\'est pas la quantité demandée. Relis la question.' }, { a: String(u), m: 'C\'est la valeur d\'une seule part. Il reste une multiplication.' },
{ a: [E * a / (a + b), E * b / (a + b), E / (a + b)].filter((x) => court(x, 2)).map((x) => rep(R(x))).filter((x) => x !== String(rep1)), m: `Tu as partagé $${E}$ comme si c'était le total. C'est seulement l'écart entre les deux quantités.` }, { a: [E * (a + b), E * a, E * b].map(String).filter((x) => x !== String(rep1)), m: `Tu as compté $${E}$ pour chaque part. Or cet écart correspond à plusieurs parts.` }]
});
}
],
4: [
() => {
const [quoi, A, B, D] = pick([['Un sac contient des billes', 'rouges', 'bleues', 'vertes'], ['Un bouquet géant contient des tulipes', 'rouges', 'blanches', 'jaunes'], ['Une boîte contient des perles', 'noires', 'dorées', 'grises']]);
const [a, b, c, d] = cherche(() => [rnd(1, 5), rnd(2, 6), rnd(2, 6), rnd(1, 7)], ([x, y, z, w]) => y !== z && pgcd(x, y) === 1 && pgcd(z, w) === 1 && x * z + y * z + y * w <= 60 && new Set([x * z, y * z, y * w]).size === 3 && pgcd(pgcd(x * z, y * z), y * w) === 1), P = [a * c, b * c, b * d], s = P[0] + P[1] + P[2], u = rnd(2, Math.max(2, Math.min(6, Math.floor(200 / s)))), i = rnd(0, 2), N = s * u;
const nom = [A, B, D], piege = [[a, b, d], [a, c, d], [a, b + c, d]].map((l) => N * l[i] / (l[0] + l[1] + l[2]));
return exo({
title: 'Deux ratios à enchaîner', skill: 'Combiner deux ratios',
statement: `${quoi} ${A}, ${B} et ${D}, $${N}$ en tout.\n\n- Les ${A} et les ${B} sont dans le ratio $${a} : ${b}$.\n- Les ${B} et les ${D} sont dans le ratio $${c} : ${d}$.\n\nCombien y a-t-il de ${nom[i]} ?`, answer: String(P[i] * u),
hint1: `Les ${B} sont dans les deux ratios : écris-les avec le même nombre de parts.`, hint2: `Un ratio ne change pas quand on multiplie ses deux nombres : $${a} : ${b}$ devient $${a * c} : ${b * c}$, et $${c} : ${d}$ devient $${b * c} : ${b * d}$.`,
solution: `On écrit les ${B} avec $${b * c}$ parts dans les deux ratios. En multipliant les nombres du premier par $${c}$, on obtient le ratio $${a * c} : ${b * c}$. En multipliant ceux du second par $${b}$, on obtient $${b * c} : ${b * d}$.\n\nLe ratio des trois couleurs est donc $${P.join(' : ')}$, soit $${P.join(' + ')} = ${s}$ parts. Une part vaut $${N} \\div ${s} = ${u}$.\n\nIl y a $${P[i]} \\times ${u} = ${P[i] * u}$ ${nom[i]}.`,
fautes: [{ a: P.map((x) => String(x * u)).filter((x) => x !== String(P[i] * u)), m: 'C\'est le nombre d\'objets d\'une autre couleur. Relis la question.' }].concat(piege.filter((x) => court(x, 0) && x !== P[i] * u).map((x) => ({ a: String(R(x)), m: `Tu as mis les trois couleurs dans un même ratio, mais les ${B} n'ont pas le même nombre de parts dans les deux ratios donnés.` })).slice(0, 1))
.concat(u > 1 && P[i] > 1 ? [{ a: String(P[i]), m: 'C\'est un nombre de parts. Il reste à le multiplier par la valeur d\'une part.' }, { a: String(u), m: 'C\'est la valeur d\'une seule part. Combien de parts faut-il compter ?' }] : [])
});
},
() => {
const [p1, p2] = cherche(() => [pick([10, 20, 30, 40, 50, -10, -20, -30, -40, -50]), pick([10, 20, 30, 40, 50, -10, -20, -30, -40, -50])], ([x, y]) => x + y !== -100 && x * y > 0 || (x > 0 && Math.abs(x + y + x * y / 100) >= 2 && (x + y) * (x + y + x * y / 100) >= 0)), g = R(p1 + p2 + p1 * p2 / 100), up = g > 0;
const dit = (x, de) => `${x > 0 ? 'augmente' : 'baisse'} ${de}de $${Math.abs(x)}\\,\\%$`, [obj, il] = pick([['Le prix d\'un objet de collection', 'il'], ['Le prix d\'une action', 'il'], ['Le nombre de visiteurs d\'un musée', 'il'], ['Le nombre d\'abonnés d\'une chaîne vidéo', 'il']]), S = 100 + p1, F = 100 + g, mont = R(S * Math.abs(p2) / 100);
return exo({
title: 'Deux évolutions de suite, un seul pourcentage', skill: 'Étudier deux évolutions successives',
statement: `${PAL}${obj} ${dit(p1, '')} la première année. L'année suivante, ${il} ${dit(p2, p1 * p2 > 0 ? 'encore ' : '')}.\n\nEn tout, sur les deux années, de quel pourcentage a-t-${il} **${up ? 'augmenté' : 'baissé'}** ?`, answer: String(Math.abs(g)),
hint1: 'Choisis une valeur de départ facile, par exemple $100$, et applique les deux évolutions l\'une après l\'autre.', hint2: `En partant de $100$, on arrive à $${S}$ après la première année. La deuxième évolution se calcule sur $${S}$.`,
solution: `On part de $100$. Après la première année, on a $${S}$.\n\nLa deuxième évolution vaut $${S} \\times ${frac(Math.abs(p2), 100)} = ${nb(mont)}$, donc on arrive à $${S} ${p2 > 0 ? '+' : '-'} ${nb(mont)} = ${nb(F)}$.\n\nEn partant de $100$, on a ${up ? 'gagné' : 'perdu'} $${nb(Math.abs(g))}$ : c'est une ${up ? 'hausse' : 'baisse'} de $${nb(Math.abs(g))}\\,\\%$. Avec les coefficients : $${nb(S / 100)} \\times ${nb(1 + p2 / 100)} = ${nb(R(F / 100))}$.`,
fautes: [{ a: String(Math.abs(p1 + p2)), m: 'Tu as combiné directement les deux pourcentages. Le deuxième ne se calcule pas sur la valeur de départ.' }, { a: String(F), m: 'C\'est la valeur finale en partant de $100$. De combien a-t-elle changé ?' }, { a: rep(R(F / 100)), m: 'C\'est le coefficient multiplicateur total. Compare-le à $1$ pour trouver le pourcentage.' }, { a: String(R(Math.abs(p1 * p2) / 100)), m: 'Tu as multiplié les deux pourcentages. Ce sont les coefficients que l\'on multiplie.' }].filter((f) => f.a !== String(Math.abs(g)))
});
},
() => {
const [p, q] = prenoms(2), [mo, a1, a2] = pick([['à vélo', 14, 26], ['en trottinette', 12, 22], ['en courant', 8, 14]]), [v, w, t] = cherche(() => [rnd(a1, a2), rnd(a1, a2), pick([10, 12, 15, 16, 18, 20, 24, 25, 30, 32, 35, 36, 40, 42, 45, 48, 50, 54])], ([x, y, z]) => x !== y && Number.isInteger((x + y) * z / 60) && court(x * z / 60, 1)), D = (v + w) * t / 60;
const m = (x) => (Number.isInteger(R(x)) ? [String(R(x))] : [rep(Math.round(x)), rep(Math.round(x * 10) / 10)]);
return exo({
title: 'Se croiser en route', skill: 'Résoudre un problème avec deux vitesses',
statement: `Une piste relie deux villages distants de $${D}$ km. ${p.nom} part du premier village ${mo}, à $${v}$ km/h. Au même moment, ${q.nom} part du second village, à la rencontre ${p.de}, à $${w}$ km/h.\n\nAu bout de combien de **minutes** se croisent-${p.il === 'elle' && q.il === 'elle' ? 'elles' : 'ils'} ?`, answer: String(t),
hint1: 'En une heure, de combien de kilomètres la distance entre les deux diminue-t-elle ?', hint2: `En une heure, les deux ensemble parcourent $${v} + ${w} = ${v + w}$ km.`,
solution: `En une heure, la distance qui les sépare diminue de $${v} + ${w} = ${v + w}$ km.\n\nPour $${D}$ km, il faut $${frac(D, v + w)}$ d'heure, soit $${D} \\div ${v + w} \\times 60 = ${t}$ minutes.\n\nOn vérifie : en $${t}$ minutes, les distances parcourues sont $${nb(R(v * t / 60))}$ km et $${nb(R(w * t / 60))}$ km, et $${nb(R(v * t / 60))} + ${nb(R(w * t / 60))} = ${D}$.`,
fautes: [{ a: [rep(Math.round(t / 6) / 10), rep(Math.round(t / 0.6) / 100)], m: 'C\'est la durée en heures. On la demande en minutes.' }, { a: [...m(60 * D / v), ...m(60 * D / w)], m: 'C\'est la durée pour qu\'une seule personne parcoure toute la distance. Ici, les deux avancent en même temps.' },
{ a: m(60 * D / Math.abs(v - w)), m: 'Tu as soustrait les vitesses. Les deux personnes avancent l\'une vers l\'autre : la distance diminue plus vite.' }, { a: String(2 * t), m: 'Tu as utilisé la moyenne des deux vitesses, comme si une seule personne faisait tout le trajet.' }].filter((f) => f.a.length)
});
},
() => {
const c = pick([['de l\'eau salée', 'sel', 'd\'eau salée'], ['de l\'eau sucrée', 'sucre', 'd\'eau sucrée']]), [V, k, x] = cherche(() => [rnd(2, 8), pick([12, 15, 18, 20, 24, 30, 32, 35, 36, 40, 42, 45, 48]), rnd(1, 10)], ([a, b, y]) => y !== a && Number.isInteger(a * b / (a + y)) && a * b / (a + y) >= 4), n = V * k / (V + x), m = V * k;
const sens = rnd(0, 1), deb = `On a $${V}$ L ${c[2]}, de concentration $${k}$ g/L en ${c[1]}. `;
return exo({
title: 'Ajouter de l\'eau à une solution', skill: 'Raisonner sur une concentration',
statement: deb + (sens ? `On ajoute $${x}$ L d'eau pure. Quelle est la nouvelle concentration, en g/L ?` : `Combien de litres d'eau pure faut-il ajouter pour que la concentration devienne $${n}$ g/L ?`), answer: String(sens ? n : x),
hint1: `Quand on ajoute de l'eau pure, la masse de ${c[1]} change-t-elle ?`, hint2: `La masse de ${c[1]} est $${V} \\times ${k} = ${m}$ g, avant et après.`,
solution: `La masse de ${c[1]} ne change pas : $${V} \\times ${k} = ${m}$ g.\n\n` + (sens ? `Le volume devient $${V} + ${x} = ${V + x}$ L. La nouvelle concentration est $${m} \\div ${V + x} = ${n}$ g/L.` : `Pour une concentration de $${n}$ g/L, il faut un volume total de $${m} \\div ${n} = ${V + x}$ L. On a déjà $${V}$ L, donc on ajoute $${V + x} - ${V} = ${x}$ L d'eau.`),
fautes: (sens ? [{ a: String(m), m: `C'est la masse de ${c[1]}, en grammes. Il reste à la diviser par un volume.` }, { a: rep(R(m / x)), m: 'Tu as divisé par le volume d\'eau ajouté. Il faut le volume **total** de la solution.' }, { a: String(k - x), m: 'Tu as retiré un nombre de litres à une concentration. Calcule plutôt la masse dissoute, puis le nouveau volume.' }, { a: String(k), m: `La masse de ${c[1]} ne change pas, mais le volume augmente : la concentration change donc.` }]
: [{ a: String(V + x), m: 'C\'est le volume total après le mélange. On demande seulement l\'eau ajoutée.' }, { a: String(m), m: `C'est la masse de ${c[1]}, en grammes. On demande un volume.` }, { a: String(k - n), m: 'C\'est la différence des concentrations, en g/L. On demande un volume : passe par la masse dissoute.' }, { a: rep(R(k / n)), m: 'Par ce nombre, on multiplie le volume de départ. Il reste à trouver combien de litres on ajoute.' }]).filter((f) => f.a !== String(sens ? n : x) && court(+f.a.replace(',', '.'), 3))
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["4P1"] = "1b84b3";
