// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/generators6e.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/6N1.js, js/familles/6N2.js, js/familles/6N3.js, js/familles/6N4.js, js/familles/6N5.js, js/familles/6N6.js, js/familles/6N7.js, js/familles/6N8.js, js/familles/6P1.js, js/familles/6M1.js, js/familles/6M2.js, js/familles/6M3.js, js/familles/6M4.js, js/familles/6G1.js, js/familles/6G2.js, js/familles/6G3.js, js/familles/6G4.js, js/familles/6G5.js, js/familles/6D1.js, js/familles/6D2.js, js/familles/6A1.js : ne pas modifier.
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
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
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_6P1() {
const [objs, obj, un, u1, u2] = pick([['cahiers', 'cahier', 'un', 2, 4], ['brioches', 'brioche', 'une', 2, 5], ['mètres de ruban', 'mètre de ruban', 'un', 2, 5], ['places de cinéma', 'place de cinéma', 'une', 6, 11]]);
const p = rnd(u1, u2), a = rnd(3, 5), k = rnd(2, 4, [p, a]), b = a + k, A = a * p, fausse = rnd(1, 3), Un = un[0].toUpperCase() + un.slice(1);
const v = A - a + 1;
const lignes = {
1: [{ t: `${Un} ${obj}, c'est $${a - 1}$ de moins : le prix est $${A} - ${a - 1} = ${v}$ €.`, c: `${v} = ${p}` }, { t: `Le prix de $${b}$ ${objs} est donc $${b} \\times ${v}$.`, c: `${b * v} = ${b * p}` }, { t: `$${b}$ ${objs} coûtent $${b * v}$ €.`, c: `${b * v} = ${b * p}` }],
2: [{ t: `$${b} = ${a} + ${k}$ : il y a $${k}$ ${objs} de plus.`, c: `${b} = ${a} + ${k}` }, { t: `Le prix augmente donc de $${k}$ €.`, c: `${k} = ${k * p}` }, { t: `$${b}$ ${objs} coûtent $${A} + ${k} = ${A + k}$ €.`, c: `${A + k} = ${b * p}` }],
3: [{ t: `$${A} \\div ${a} = ${p}$ : ${un} ${obj} coûte $${p}$ €.`, c: `${A} = ${a} * ${p}` }, { t: `$${b} = ${a} + ${k}$ : il y a $${k}$ ${objs} de plus.`, c: `${b} = ${a} + ${k}` }, { t: `$${b}$ ${objs} coûtent $${k} \\times ${p} = ${k * p}$ €.`, c: `${k * p} = ${b * p}` }]
}[fausse];
return {
type: 'relations', sujet: 'proportionnalité', intro: `$${a}$ ${objs} coûtent $${A}$ €, et le prix est proportionnel à la quantité. ${nom()} cherche le prix de $${b}$ ${objs}.`, fausse, lignes,
pourquoi: {
1: `Pour trouver le prix d'un seul objet, on **partage** : $${A} \\div ${a} = ${p}$ €. On n'enlève pas le même nombre aux deux grandeurs.`,
2: `Chaque objet en plus ajoute le **prix d'un objet**, ici $${A} \\div ${a} = ${p}$ €, et non $1$ €.`,
3: `$${k * p}$ € est seulement le prix des $${k}$ ${objs} **de plus**. Il faut aussi compter les $${a}$ premiers.`
}[fausse],
correction: `$${A} \\div ${a} = ${p}$, puis $${b} \\times ${p} = ${b * p}$ €.`,
demande: `Combien coûtent $${b}$ ${objs}, en euros ?`, reponse: b * p, cible: `${b}*${p}`,
indice: 'Combien coûte une seule unité ?', indice2: 'Refais le calcul par le retour à l\'unité, puis compare avec chaque ligne.'
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const euro = (x) => (Number.isInteger(x) ? String(x) : x.toFixed(2).replace('.', '{,}'));
const comparer = (o) => ({
type: 'exact', title: 'Comparer deux méthodes', skill: 'Choisir une méthode adaptée',
statement: `${o.sujet} Léa et Tom trouvent le même résultat par deux méthodes justes.\n\n**Méthode de Léa.** ${o.lea}\n\n**Méthode de Tom.** ${o.tom}\n\n**Quel nombre se cache derrière $\\square$ ?**${o.format ? `\n\n*${o.format}*` : ''}`,
answer: o.answer, hint1: o.indice1, hint2: o.indice2,
solution: `${o.solution}\n\n**Quelle méthode choisir ?** ${o.choix}`
});
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
methode_6P1(tier) {
if (tier > 3) return null;
const n = rnd(2, 6), k = rnd(2, 5), u = tier === 1 ? rnd(2, 4) : pick([1.5, 2.5, 3.5, 4.5]), P = n * u;
return comparer({
sujet: `$${n}$ cahiers identiques coûtent $${euro(P)}$ €. On cherche le prix de $${n * k}$ cahiers.`,
lea: `Elle calcule le prix d'un cahier : $${euro(P)} \\div ${n} = ${euro(u)}$, puis $${n * k} \\times ${euro(u)} = ${euro(P * k)}$. Le prix est $${euro(P * k)}$ €.`,
tom: `Il remarque que $${n * k} = ${n} \\times \\square$. Il multiplie donc $${euro(P)}$ par ce nombre et trouve $${euro(P * k)}$ €.`,
answer: String(k), indice1: `Combien de fois $${n}$ cahiers y a-t-il dans $${n * k}$ cahiers ?`, indice2: `Calcule $${n * k} \\div ${n}$.`,
solution: `$${n * k} \\div ${n} = ${k}$ : il y a $${k}$ fois plus de cahiers, donc le prix est $${k}$ fois plus grand. $${euro(P)} \\times ${k} = ${euro(P * k)}$.`,
choix: 'Si l\'on passe d\'une quantité à l\'autre par un nombre entier simple, on multiplie directement. Sinon, le retour à l\'unité marche toujours.'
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
const cherche = G.atelier.cherche;
const prenom = G.atelier.prenom;
const nb = G.atelier.nb;
const txt = G.atelier.txt;
const pl = G.atelier.pl;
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
const ligne = G.atelierFigures.ligne;
const point = G.atelierFigures.point;
const bande = G.atelierFigures.bande;
const polygone = G.atelierFigures.polygone;
const range = (n) => [...Array(n).keys()];
const r2 = (x) => Math.round(x * 1000) / 1000;
const eur = (x) => (Number.isInteger(r2(x)) ? nb(r2(x)) : r2(x).toFixed(2).replace('.', '{,}'));
const AJOUT = 'Tu as ajouté le même nombre aux deux grandeurs. En proportionnalité, on multiplie les deux par le même nombre.';
const ECART = 'Tu as ajouté ou enlevé le même nombre dans les deux lignes. En proportionnalité, on multiplie ou on divise.';
const RETRAIT = 'Tu as enlevé le même nombre aux deux grandeurs. En proportionnalité, on divise les deux par le même nombre.';
const differents = (...l) => new Set(l.map(r2)).size === l.length;
const lin = (o, n, P, m) => [
{ a: o.decimal(P + m - n), m: m > n ? AJOUT : RETRAIT },
{ a: o.decimal(P / n, 3), m: 'C\'est la valeur pour $1$. Il reste à multiplier par la quantité demandée.' },
{ a: o.decimal(P), m: `C'est la valeur pour $${nb(n)}$, déjà donnée dans l'énoncé.` },
{ a: o.decimal(P * m), m: `Tu as multiplié la valeur pour $${nb(n)}$ par la quantité demandée. Cherche d'abord la valeur pour $1$.` },
{ a: o.decimal(m > n ? m / n : n / m, 3), m: 'C\'est le nombre qui permet de passer d\'une quantité à l\'autre. Applique-le maintenant à la seconde grandeur.' }
];
const lignes = (s) => s.split('\\hline').filter((l) => l.includes('&')).map((l) => l.replace(/\\\\/g, '').split('&').slice(1).map((c) => (/square/.test(c) ? null : Number(c.replace(/\\,|\s|[{}]/g, '').replace(',', '.')))));
const sansFigure = (s) => s.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ');
const regle = (dit, titres, haut, bas) => {
const u = 264 / (haut.length - 1); let s = '';
[[0, haut, -12, titres[0], -34, C.bleu], [36, bas, 24, titres[1], 82, C.orange]].forEach(([y, l, dy, titre, ty, c]) => {
s += L(-6, y, 276, y, { w: 2, c }) + T(-6, ty, titre, { a: 'start', t: 13, c });
l.forEach((t, i) => { s += L(i * u, y - 6, i * u, y + 6, { w: 1.8, c }) + (t === null ? '' : T(i * u, y + dy, t === '?' ? t : txt(t), t === '?' ? { t: 17, g: 700, c: C.rouge } : { t: 14 })); });
});
haut.forEach((t, i) => { s += L(i * u, 8, i * u, 28, { c: C.gris, w: 1.2, d: '3 3' }); });
return fig(dit, s);
};
const quadrillage = (n, m, c) => range(n + 1).map((i) => L(i * c, 0, i * c, m * c, { c: C.gris, w: 0.7 })).join('') + range(m + 1).map((i) => L(0, i * c, n * c, i * c, { c: C.gris, w: 0.7 })).join('');
const barreEchelle = (e, c, y, t) => L(0, y, e * c, y, { w: 3 }) + L(0, y - 6, 0, y + 6, { w: 2 }) + L(e * c, y - 6, e * c, y + 6, { w: 2 }) + T(e * c + 12, y + 5, t, { a: 'start', t: 14 });
const SITUATIONS = [
['Le prix payé et le nombre d\'entrées, à $6$ € l\'entrée.', true, 'On multiplie toujours le nombre d\'entrées par $6$.'],
['Le prix payé et le nombre d\'heures de patinoire, à $3$ € l\'heure plus $4$ € pour les patins.', false, 'Les $4$ € ne sont payés qu\'une fois : pour deux fois plus d\'heures, on ne paie pas deux fois plus.'],
['Le périmètre d\'un carré et la longueur de son côté.', true, 'On multiplie toujours la longueur du côté par $4$.'],
['L\'aire d\'un carré et la longueur de son côté.', false, 'Un côté de $1$ cm donne $1$ cm², un côté de $2$ cm donne $4$ cm² : l\'aire ne double pas.'],
['La distance parcourue par un train et la durée, à vitesse constante.', true, 'En deux fois plus de temps, le train va deux fois plus loin.'],
['La distance parcourue par un coureur qui ralentit peu à peu, et la durée.', false, 'Le coureur ne parcourt pas la même distance à chaque minute.'],
['Le nombre d\'œufs et le nombre de boîtes, avec $6$ œufs dans chaque boîte.', true, 'On multiplie toujours le nombre de boîtes par $6$.'],
['L\'âge d\'une fille et l\'âge de son petit frère.', false, 'L\'écart entre les deux âges reste le même : on ajoute toujours le même nombre, on ne multiplie pas.'],
['La masse de farine et le nombre de crêpes, avec la même recette.', true, 'Pour deux fois plus de crêpes, il faut deux fois plus de farine.'],
['La durée de cuisson et le nombre de gâteaux placés ensemble dans le four.', false, 'Deux gâteaux cuits ensemble ne demandent pas deux fois plus de temps.'],
['Une longueur sur un plan et la longueur réelle.', true, 'C\'est ce que dit l\'échelle : chaque centimètre du plan représente la même longueur réelle.'],
['La hauteur d\'un arbre et son âge.', false, 'Un arbre ne grandit pas de la même hauteur chaque année.'],
['Le prix d\'un livre et son nombre de pages.', false, 'Deux livres de $200$ pages peuvent avoir des prix différents.'],
['Le nombre de pas et la distance, avec des pas tous de même longueur.', true, 'On multiplie toujours le nombre de pas par la longueur d\'un pas.'],
['Le prix payé et le nombre de colis, à $5$ € le colis, avec une remise dès le dixième colis.', false, 'Avec la remise, le prix d\'un colis change : on ne multiplie pas toujours par le même nombre.']
];
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_6P1(q, o) {
const N = o.nombres(sansFigure(q.statement)), d = (x) => o.decimal(x, 3);
switch (q.title.replace(/^Défi : /, '')) {
case 'Linéarité multiplicative': case 'Passage à l\'unité': case 'Retour à l\'unité': case 'Adapter une recette':
case 'Compléter une notation avec une flèche': case 'Compléter une notation avec des parenthèses':
return lin(o, N[0], N[1], N[2]);
case 'Calculer une valeur manquante':
return /kg de/.test(q.statement) ? lin(o, N[0], N[1], N[2]) : lin(o, N[1], N[0], N[2]);
case 'Corriger l\'erreur : proportionnalité':
return [...lin(o, N[0], N[1], N[2]).slice(0, 4), { a: d((N[2] - N[0]) * N[1] / N[0]), m: 'C\'est le prix des objets en plus. Il faut aussi compter ceux du début.' }];
case 'Trouver l\'erreur : proportionnalité':
return [{ a: ['1', '2', '3'], m: 'Refais le calcul de chaque ligne, dans l\'ordre. Demande-toi aussi ce que le résultat représente : un prix, une quantité ?' }];
case 'Compléter un tableau de proportionnalité': case 'Linéarité : combiner deux colonnes': {
const [X, Y] = lignes(q.statement), i = X.indexOf(null) + Y.indexOf(null) + 1, j = i ? 0 : 1, k = Y[j] / X[j];
const autre = [0, 1, 2].find((n) => n !== i && n !== j);
if (X[i] === null) return [
{ a: [d(X[j] + Y[i] - Y[j]), d(X[autre] + Y[i] - Y[autre])], m: ECART },
{ a: d(Y[i] * k), m: 'Tu as multiplié. Pour remonter de la deuxième ligne à la première, on divise par le coefficient.' },
{ a: d(k), m: 'C\'est le coefficient de proportionnalité. Utilise-le pour trouver le nombre de la case.' }
];
return [
{ a: [d(Y[j] + X[i] - X[j]), d(Y[autre] + X[i] - X[autre])], m: ECART },
{ a: d(Y[j] + Y[autre]), m: 'Tu as ajouté les deux nombres connus de la deuxième ligne. Obtient-on le nombre du haut avec la même addition ?' },
{ a: d(k), m: 'C\'est le coefficient de proportionnalité. Utilise-le pour trouver le nombre de la case.' },
{ a: d(X[i] / k), m: 'Tu as divisé par le coefficient. Pour descendre de la première ligne à la deuxième, on multiplie.' }
];
}
case 'Linéarité additive': {
const [a, A, b, B, c] = N;
return [
{ a: [d(A + b), d(B + a)], m: 'Tu as ajouté un nombre d\'articles à un prix. On ajoute les deux **prix**.' },
{ a: d(A / a), m: 'C\'est le prix d\'un seul article. Il reste à calculer le prix demandé.' },
{ a: d(c), m: 'C\'est le nombre d\'articles. On demande leur prix.' },
{ a: d((A + B) * c), m: 'La somme des deux prix donne déjà le prix demandé : il ne faut plus la multiplier.' }
];
}
case 'Comparer deux méthodes': {
const [n, P, m] = N;
return [
{ a: d(m - n), m: `C'est le nombre de cahiers en plus. On cherche par quel nombre **multiplier** $${n}$ pour obtenir $${m}$.` },
{ a: d(P / n), m: 'C\'est le prix d\'un cahier, utilisé dans l\'autre méthode. Ici, on compare les deux nombres de cahiers.' },
{ a: d(P * m / n), m: 'C\'est le prix final. On demande le nombre caché par le carré.' }
];
}
case 'Reconnaître un tableau de proportionnalité':
return [{ a: 'Oui', m: 'Fais la division du bas par le haut dans **chaque** colonne, sans en oublier : les trois résultats sont-ils égaux ?' },
{ a: 'Non', m: 'Divise le nombre du bas par celui du haut dans chaque colonne, puis compare les trois résultats.' }];
case 'Pourcentage simple': {
const [P, p] = N;
return [
{ a: d(P - P * p / 100), m: 'C\'est le nouveau prix, une fois la réduction faite. On demande le montant de la réduction.' },
{ a: d(p), m: `Tu as recopié le pourcentage. $${p}\\,\\%$, ce n'est pas $${p}$ € : c'est une part du prix.` },
{ a: d(P - p), m: `Tu as soustrait $${p}$ au prix. Un pourcentage n'est pas un nombre d'euros : c'est une part du prix.` },
{ a: d(P / p), m: `Tu as divisé le prix par $${p}$. Cherche plutôt quelle fraction du prix représentent $${p}\\,\\%$.` }
];
}
case 'Appliquer un pourcentage': {
const [p, n] = N;
return [
{ a: d(n - n * p / 100), m: 'C\'est ce qui reste quand on a retiré cette part. On demande la part elle-même.' },
{ a: d(n / 10), m: 'C\'est $10\\,\\%$ de la quantité. Le pourcentage demandé est-il plus grand ou plus petit ?' },
{ a: d(n / p), m: `Tu as divisé par $${p}$. Pour prendre $${p}\\,\\%$, on multiplie par $${p}$, puis on divise par $100$.` },
{ a: d(n * p), m: 'Tu as bien multiplié. Il reste à diviser par $100$, car un pourcentage est une part sur $100$.' },
{ a: d(n * p / 10), m: 'Tu as divisé par $10$ au lieu de $100$. Un pourcentage est une part sur $100$.' }
];
}
case 'Exprimer une proportion en pourcentage': {
const [n, m] = N;
return [
{ a: d(m), m: `C'est la partie, pour un total de $${nb(n)}$. Combien cela ferait-il pour un total de $100$ ?` },
{ a: d(100 - m * 100 / n), m: 'C\'est le pourcentage de l\'autre partie du groupe. Relis ce qu\'on demande.' },
{ a: d(n - m), m: 'Tu as calculé l\'effectif de l\'autre partie. On cherche une fraction égale de dénominateur $100$.' },
{ a: d(m / n), m: 'La proportion est bonne, en écriture décimale. Écris-la maintenant avec le dénominateur $100$.' }
];
}
case 'Coefficient de proportionnalité': {
const [X, Y] = lignes(q.statement);
return [
{ a: range(3).map((i) => d(Y[i])), m: 'C\'est une valeur du tableau. Le coefficient est la valeur qui correspond à $1$.' },
{ a: range(3).map((i) => d(Y[i] - X[i])), m: 'Tu as fait une soustraction. On cherche par quel nombre **multiplier** la première ligne : fais une division.' },
{ a: range(3).map((i) => d(X[i] / Y[i])), m: 'Tu as divisé dans l\'autre sens. On passe de la première ligne à la seconde.' }
];
}
case 'Utiliser une échelle': {
const [, R, c] = N;
return [
{ a: d(R + c), m: 'Tu as ajouté. Chaque centimètre représente la même longueur : on multiplie.' },
{ a: d(R), m: 'C\'est la longueur réelle pour $1$ cm seulement.' },
{ a: d(R / c), m: 'Tu as divisé. Pour plusieurs centimètres, la distance réelle est plus grande que pour $1$ cm.' },
{ a: d(R * c / 1000), m: 'Tu as converti en kilomètres. La réponse est demandée en mètres.' }
];
}
case 'Échelle : du réel au plan': {
const [, R, D] = N;
return [
{ a: d(D * R), m: 'Tu as multiplié. On cherche combien de fois la longueur représentée par $1$ cm est contenue dans la distance réelle.' },
{ a: d(D - R), m: 'Tu as soustrait. On cherche **combien de fois** la longueur représentée par $1$ cm est contenue dans la distance réelle.' },
{ a: d(D * 100), m: 'Tu as converti la distance réelle en centimètres. Mais sur le document, $1$ cm représente bien plus que $1$ cm.' }
];
}
case 'Recette : nombre de personnes': {
const [p, m, M] = N;
return [
{ a: d(m / p), m: 'C\'est la masse pour une personne, en grammes. Cherche combien de fois elle est contenue dans la masse utilisée.' },
{ a: d(M / m), m: 'C\'est le nombre de fois où l\'on fait la recette. Chaque recette nourrit plusieurs personnes.' },
{ a: d(p + M - m), m: M > m ? AJOUT : RETRAIT }
];
}
case 'Réduction en pourcentage': case 'Augmentation en pourcentage': {
const [P, p] = N, s = /^R/.test(q.title) ? -1 : 1, v = P * p / 100;
return [
{ a: d(v), m: `C'est le montant de la ${s < 0 ? 'baisse' : 'hausse'}. On demande le nouveau prix.` },
{ a: d(P + s * p), m: `Tu as ${s < 0 ? 'enlevé' : 'ajouté'} $${p}$ €. $${p}\\,\\%$ est une part du prix, pas un nombre d'euros.` },
{ a: d(P - s * v), m: `Le prix ${s < 0 ? 'baisse' : 'augmente'} : le nouveau prix doit être plus ${s < 0 ? 'petit' : 'grand'} que le prix de départ.` }
];
}
case 'comparer deux offres':
return [{ a: /valent/, m: 'Calcule le prix d\'un seul article dans chaque offre : trouves-tu vraiment le même nombre ?' },
{ a: /Offre/, m: 'Le prix total ne suffit pas pour choisir : calcule le prix d\'**un** article dans chaque offre.' }];
case 'Vitesse constante et durées': {
const [D] = N, D2 = [...q.statement.matchAll(/en (?:\$?(\d+)\$? h ?)?(?:\$?(\d+)\$? min)?/g)].filter((m) => m[1] || m[2]).map((m) => 60 * (m[1] || 0) + Number(m[2] || 0));
if (D2.length < 2) return [];
return [
{ a: d(D + D2[1] - D2[0]), m: D2[1] > D2[0] ? AJOUT : RETRAIT },
{ a: d(D), m: 'C\'est la distance pour la première durée. La seconde durée est différente.' },
{ a: [5, 10, 15, 20, 30, 60].filter((t) => t !== D2[1]).map((t) => d(D * t / D2[0])), m: 'C\'est la distance pour une étape plus courte ou une autre durée. Combien de fois cette étape tient-elle dans la durée demandée ?' }
];
}
case 'recette et ingrédient limitant': {
const [n, f, b, F, B] = N, x = F * n / f, y = B * n / b;
return [
{ a: d(Math.max(x, y)), m: 'Un seul ingrédient suffit pour ce nombre de personnes. Vérifie qu\'il y a assez de l\'autre.' },
{ a: d(x + y), m: 'Tu as ajouté les deux nombres de personnes. Mais chaque personne a besoin des deux ingrédients.' },
{ a: d(n), m: 'C\'est le nombre de personnes de la recette. Avec ce qui reste, peut-on en nourrir davantage ?' }
];
}
case 'Comparer deux proportions': {
const [a, n, b, m] = N;
return [
{ a: d(Math.min(a * 100 / n, b * 100 / m)), m: 'Ce pourcentage est bien celui d\'un des clubs. Calcule aussi celui de l\'autre club, puis compare.' },
{ a: [d(a), d(b)], m: 'C\'est un nombre d\'adhérents. Les clubs n\'ont pas la même taille : écris chaque proportion sur $100$.' },
{ a: d(Math.abs(a * 100 / n - b * 100 / m)), m: 'C\'est l\'écart entre les deux pourcentages. On demande le plus grand des deux.' }
];
}
case 'déterminer une échelle': {
const [D, c] = N;
return [
{ a: d(D * c), m: 'Tu as multiplié. Pour $1$ cm seulement, la longueur réelle est plus petite que pour plusieurs centimètres.' },
{ a: d(D - c), m: 'Tu as soustrait des centimètres à des mètres. Partage plutôt la longueur réelle en parts égales.' },
{ a: d(c / D), m: 'Tu as divisé dans l\'autre sens. On partage la longueur réelle, en mètres.' }
];
}
case 'reconnaître la proportionnalité':
return [/ne relève pas/.test(q.statement)
? { a: /./, m: 'Ici, on multiplie toujours par le même nombre : si l\'une des grandeurs double, l\'autre double aussi.' }
: { a: /./, m: 'Fais le test du double : si la seconde grandeur double, la première double-t-elle à coup sûr ?' }];
case 'Reconnaître la proportionnalité':
return [
{ a: /taxi/, m: 'La prise en charge n\'est payée qu\'une fois. Pour deux fois plus de kilomètres, on ne paie pas deux fois plus.' },
{ a: /taille|pointure/, m: 'Entre $6$ ans et $12$ ans, l\'âge double. La taille ou la pointure double-t-elle aussi ?' }
];
case 'Lire une carte':
return [
{ a: '1,5', m: 'C\'est la longueur du sentier, dans un seul sens. Le randonneur fait aussi le retour.' },
{ a: ['3000', '1500'], m: 'Cette distance est en mètres. La réponse est demandée en kilomètres.' },
{ a: '6', m: 'Relis l\'échelle : les $500$ m sont représentés par $2$ cm, et non par $1$ cm.' }
];
default: return [];
}
},
familles_6P1() {
return {
1: [
() => {
const [h, b, U] = pick([['Masse de cerises (kg)', 'Prix (€)', [5, 6, 7, 8, 9]], ['Nombre de tours de piste', 'Distance (m)', [200, 250, 300, 400]], ['Durée (min)', 'Volume d\'eau (L)', [6, 7, 8, 9, 11, 12]], ['Nombre de paquets', 'Nombre de gâteaux', [6, 8, 9, 12]]]);
const p = pick([1, 2, 3]), u = pick(U), [i, j] = pick([[1, 3], [1, 4], [1, 5], [2, 4], [2, 4], [4, 2], [3, 1], [4, 1], [2, 1]]);
const x = i * p, y = j * p, haut = range(6).map((k) => k * p), bas = haut.map((v, k) => (k === 0 ? 0 : k === i ? v * u : k === j ? '?' : null)), k = j > i ? j / i : i / j, fois = j > i;
return exo({
title: 'Lire une double règle graduée', skill: 'Utiliser la linéarité',
statement: `Les deux grandeurs sont proportionnelles. Les nombres qui se correspondent sont l'un sous l'autre.${regle(`Double règle. Règle du haut, ${h} : ${haut.join(', ')}. Règle du bas, ${b} : ${txt(x * u)} est placé sous ${x}. Le point d'interrogation est placé sous ${y}.`, [h, b], haut, bas)}Quel nombre faut-il écrire à la place du point d'interrogation ?`,
answer: rep(y * u),
hint1: `Sur la règle du haut, comment passe-t-on de $${x}$ à $${y}$ ?`, hint2: `$${y} = ${x} ${fois ? '\\times' : '\\div'} ${k}$. On fait le même calcul en bas.`,
solution: `En haut, on passe de $${x}$ à $${y}$ en ${fois ? 'multipliant' : 'divisant'} par $${k}$. En bas, on fait pareil :\n$$${nb(x * u)} ${fois ? '\\times' : '\\div'} ${k} = ${nb(y * u)}$$\n\nLe nombre cherché est $${nb(y * u)}$.`,
fautes: [{ a: rep(x * u + y - x), m: fois ? AJOUT : RETRAIT }, { a: rep(y), m: 'C\'est le nombre de la règle du haut. On cherche celui qui lui correspond en bas.' },
{ a: rep(x * u), m: `Ce nombre est placé sous $${x}$. Le point d'interrogation est ailleurs.` }]
});
},
() => {
const p = prenom(), oui = Math.random() < 0.5, INCONNU = 'On ne peut pas le savoir';
if (oui) {
const [a, k] = [rnd(2, 5), rnd(2, 4)];
const [u, texte, unite] = pick([
() => { const v = rnd(3, 6); return [v, `Des prunes sont vendues au poids. Un sac de $${a}$ kg coûte $${a * v}$ €. Combien coûte un sac de $${a * k}$ kg ?`, '€']; },
() => { const v = rnd(7, 12); return [v, `Un robinet coule toujours au même rythme. Il verse $${a * v}$ L en $${a}$ min. Combien de litres verse-t-il en $${a * k}$ min ?`, 'L']; },
() => { const v = rnd(12, 25); return [v, `Tous les sachets contiennent le même nombre de billes. Dans $${a}$ sachets, il y a $${a * v}$ billes. Combien y en a-t-il dans $${a * k}$ sachets ?`, 'billes']; },
() => { const v = rnd(15, 30); return [v, `Une imprimante travaille toujours au même rythme. Elle imprime $${a * v}$ pages en $${a}$ min. Combien de pages imprime-t-elle en $${a * k}$ min ?`, 'pages']; }
])();
const e = (x) => `$${nb(x)}$ ${unite}`, P = a * u;
return qcm({
title: 'Calculer, ou impossible à savoir ?', skill: 'Reconnaître une situation de proportionnalité', statement: texte, bon: e(P * k),
faux: [[e(P + a * k - a), AJOUT], [INCONNU, 'Relis la première phrase : elle dit si le prix, le rythme ou le contenu reste le même. Peut-on alors calculer ?'], [e(P * a * k), `Tu as multiplié $${P}$ par $${a * k}$. Mais $${P}$ est la valeur pour $${a}$, pas pour $1$.`]],
hint1: 'Si la première quantité double, la seconde double-t-elle à coup sûr ?', hint2: `Compare les quantités : combien de fois $${a}$ dans $${a * k}$ ?`,
solution: `La situation est proportionnelle : chaque unité donne toujours la même valeur.\n\n$${a * k} = ${k} \\times ${a}$, donc on multiplie aussi $${P}$ par $${k}$ : $${k} \\times ${P} = ${P * k}$. On trouve ${e(P * k)}.`
});
}
const [texte, v, x, y, unite, pourquoi] = pick([
() => { const a = rnd(5, 7), t = 72 + 7 * a + rnd(-4, 4); return [`À $${a}$ ans, ${p.nom} mesure $${t}$ cm. Combien de centimètres mesurera-t-${p.il} à $${2 * a}$ ans ?`, t, a, 2 * a, 'cm', 'On grandit plus ou moins vite selon l\'âge et selon les personnes. La taille n\'est pas proportionnelle à l\'âge.']; },
() => { const a = rnd(3, 5), t = rnd(4, 9, [a]); return [`Après $${a}$ matchs, une équipe a marqué $${t}$ buts. Combien de buts aura-t-elle marqués après $${2 * a}$ matchs ?`, t, a, 2 * a, 'buts', 'Une équipe ne marque pas le même nombre de buts à chaque match.']; },
() => { const a = rnd(6, 9), t = rnd(8, 15, [a]); return [`Ce matin, à $${a}$ h, il fait $${t}$ °C. Quelle température fera-t-il à $${2 * a}$ h ?`, t, a, 2 * a, '°C', 'La température monte et descend dans la journée. Elle n\'est pas proportionnelle à l\'heure.']; },
() => { const a = rnd(2, 4), t = rnd(3, 8, [a]); return [`À $${a}$ mois, un chiot pèse $${t}$ kg. Combien pèsera-t-il à $${3 * a}$ mois ?`, t, a, 3 * a, 'kg', 'Un chiot grossit vite au début, puis de moins en moins vite. Sa masse n\'est pas proportionnelle à son âge.']; }
])();
const e = (n) => `$${n}$ ${unite}`, k = y / x;
return qcm({
title: 'Calculer, ou impossible à savoir ?', skill: 'Reconnaître une situation de proportionnalité', statement: texte, bon: INCONNU,
faux: [[e(v * k), `Tu as multiplié par $${k}$. Est-on sûr que la seconde grandeur est multipliée par le même nombre que la première ?`], [e(v + y - x), 'Tu as ajouté le même nombre aux deux grandeurs. Rien dans l\'énoncé ne dit qu\'elles augmentent ainsi.'], [e(v), 'Rien ne dit que cette valeur reste la même. Que sait-on vraiment ?']],
hint1: 'Si la première quantité double, la seconde double-t-elle à coup sûr ?', hint2: 'Pense à ce qui se passe dans la vraie vie.',
solution: `${pourquoi}\n\nAucun calcul ne donne la réponse : **on ne peut pas le savoir**.`
});
},
() => {
const c = pick([
() => ({ u: rnd(12, 17) * 5, t: (u) => `Au repos, un cœur bat $${u}$ fois **par minute**.`, d: (n) => `Combien de fois bat-il en $${n}$ minutes ?`, i: (V) => `Combien de minutes faut-il pour $${V}$ battements ?`, un: 'minutes', v: 'battements' }),
() => ({ u: rnd(6, 12), t: (u) => `Des noix sont vendues $${u}$ € **le kilogramme**.`, d: (n) => `Combien coûtent $${n}$ kg de noix, en euros ?`, i: (V) => `Combien de kilogrammes peut-on acheter avec $${V}$ € ?`, un: 'kg', v: '€' }),
() => ({ u: rnd(6, 15), t: (u) => `Un tuyau d'arrosage débite $${u}$ L **par minute**.`, d: (n) => `Combien de litres d'eau donne-t-il en $${n}$ minutes ?`, i: (V) => `Combien de minutes faut-il pour remplir un bac de $${V}$ L ?`, un: 'minutes', v: 'L' }),
() => ({ u: pick([15, 20, 25, 30, 40]), t: (u) => `Une imprimante imprime $${u}$ pages **par minute**.`, d: (n) => `Combien de pages imprime-t-elle en $${n}$ minutes ?`, i: (V) => `Combien de minutes faut-il pour imprimer $${V}$ pages ?`, un: 'minutes', v: 'pages' }),
() => ({ u: rnd(6, 12), t: (u) => `Il y a $${u}$ biscuits **dans chaque** paquet.`, d: (n) => `Combien y a-t-il de biscuits dans $${n}$ paquets ?`, i: (V) => `Combien de paquets faut-il pour avoir $${V}$ biscuits ?`, un: 'paquets', v: 'biscuits' })
])();
const { u, n } = cherche(() => ({ u: c.u, n: rnd(2, 9) }), (x) => x.n !== c.u && x.n * c.u !== x.n + c.u), V = u * n, direct = Math.random() < 0.55;
return exo({
title: 'Utiliser « par minute » ou « le kilogramme »', skill: 'Utiliser la valeur pour 1',
statement: `${c.t(u)} ${direct ? c.d(n) : c.i(V)}`, answer: rep(direct ? V : n),
hint1: 'Que sait-on pour $1$ minute, pour $1$ kilogramme ou pour $1$ paquet ?', hint2: direct ? `On répète $${n}$ fois la valeur pour $1$ : faut-il additionner ou multiplier ?` : `Cherche combien de fois $${u}$ est contenu dans $${V}$.`,
solution: direct ? `La valeur pour $1$ est $${u}$. On multiplie : $${n} \\times ${u} = ${V}$.\n\nLa réponse est $${V}$ ${c.v}.` : `La valeur pour $1$ est $${u}$. On cherche combien de fois $${u}$ est contenu dans $${V}$ : $${V} \\div ${u} = ${n}$.\n\nLa réponse est $${n}$ ${c.un}.`,
fautes: direct ? [{ a: rep(u + n), m: `Tu as ajouté. La valeur $${u}$ revient à chaque fois : on multiplie.` }, { a: rep(u), m: 'C\'est la valeur pour $1$ seulement. Combien de fois faut-il la compter ?' }]
: [{ a: rep(V - u), m: 'Tu as soustrait. On cherche **combien de fois** la valeur pour $1$ est contenue dans le total.' }, { a: rep(V * u), m: 'Tu as multiplié. Le total est déjà donné : on cherche combien de fois il contient la valeur pour $1$.' }]
});
}
],
2: [
() => {
const choix = cherche(() => melange(SITUATIONS).slice(0, 4), (l) => { const n = l.filter((x) => x[1]).length; return n >= 1 && n <= 3; });
return multi({
titre: 'Repérer les situations de proportionnalité', competence: 'Reconnaître une situation de proportionnalité',
sujet: 'Dans chaque ligne, on compare deux grandeurs.', question: 'Dans quels cas sont-elles proportionnelles ?',
propositions: choix.map(([t, v, p]) => ({ t, v, p })),
indice: 'Pour chaque ligne, imagine que la seconde grandeur double. La première double-t-elle toujours ?', indice2: 'Cherche une somme payée une seule fois, une remise, ou quelque chose qui change en cours de route.'
});
},
() => {
const [obj, U] = pick([['cahiers', [1.5, 2, 2.5, 3]], ['brioches', [2, 2.5, 3, 3.5]], ['entrées à la piscine', [3, 3.5, 4, 5]], ['plants de tomates', [1.5, 2, 2.5]], ['verres', [2, 2.5, 3, 4]]]);
const t = cherche(() => {
const u = pick(U), f = pick(['fois', 'div', 'moitie', 'unite', 'unite']);
const [a, b] = f === 'fois' ? [rnd(2, 6), 0] : f === 'div' ? [0, rnd(2, 6)] : f === 'moitie' ? [2 * rnd(2, 5), 0] : [rnd(3, 9), rnd(3, 9)], k = rnd(3, 5);
const n = f === 'div' ? k * b : a, m = f === 'fois' ? k * a : f === 'moitie' ? a * 3 / 2 : b, P = n * u, p = eur(P), e = Math.abs(m - n);
const c = {
fois: [[`${p} \\times ${k}`, P * k], [`${p} + ${e}`, P + e], [`${p} \\times ${m}`, P * m], [`${p} \\times ${e}`, P * e], [`${p} \\div ${k}`, P / k]],
div: [[`${p} \\div ${k}`, P / k], [`${p} - ${e}`, P - e], [`${p} \\div ${m}`, P / m], [`${p} \\times ${k}`, P * k]],
moitie: [[`${p} + ${p} \\div 2`, P * 1.5], [`${p} + ${e}`, P + e], [`${p} \\times 2`, P * 2], [`${p} \\div 2`, P / 2], [`${p} \\times ${e}`, P * e]],
unite: [[`(${p} \\div ${n}) \\times ${m}`, P / n * m], [`${p} ${m > n ? '+' : '-'} ${e}`, P + m - n], [`${p} \\times ${m}`, P * m], [`(${p} \\div ${m}) \\times ${n}`, P / m * n]]
}[f];
return { f, n, m, k, e, P, p, c, u };
}, (x) => x.n !== x.m && x.P >= 5 && differents(...x.c.map((y) => y[1])) && x.c.every((y) => y[1] > 0) && (x.f !== 'unite' || (x.m % x.n && x.n % x.m && x.m * 2 !== x.n * 3 && x.n * 2 !== x.m * 3)));
const { f, n, m, k, e, p, c } = t, ajoute = m > n;
const M = {
fois: [AJOUT, `$${p}$ € est déjà le prix de $${n}$ objets. Compare d'abord les deux quantités.`, `$${e}$ est l'écart entre les quantités. On cherche par quel nombre multiplier $${n}$ pour obtenir $${m}$.`, 'Pour une quantité plus grande, le prix ne peut pas être plus petit.'],
div: ['Tu enlèves le même nombre au prix et à la quantité. En proportionnalité, on multiplie ou on divise les deux.', `Ce calcul partage le prix de $${n}$ objets en $${m}$. Compare d'abord les deux quantités.`, 'Pour une quantité plus petite, le prix ne peut pas être plus grand.'],
moitie: [`Il y a $${e}$ objets de plus, mais un objet ne coûte pas $1$ €.`, `Ce calcul donne le prix de $${2 * n}$ objets, soit le double.`, `Ce calcul donne le prix de $${n / 2}$ objets seulement.`, `$${p}$ € est le prix de $${n}$ objets, pas le prix d'un seul.`],
unite: [ajoute ? 'Tu ajoutes le même nombre au prix et à la quantité. Un objet de plus ne coûte pas forcément $1$ €.' : 'Tu enlèves le même nombre au prix et à la quantité. Un objet de moins ne vaut pas forcément $1$ €.', `$${p}$ € est le prix de $${n}$ objets, pas le prix d'un seul.`, `Pour le prix d'un objet, on partage $${p}$ € entre les objets qu'on a payés avec cette somme.`]
}[f];
return qcm({
title: 'Quel calcul donne le prix ?', skill: 'Choisir une méthode adaptée',
statement: `Le prix est proportionnel au nombre d'objets. $${n}$ ${obj} coûtent $${p}$ €.\n\nQuel calcul donne le prix de $${m}$ ${obj}, en euros ?`,
bon: `$${c[0][0]}$`, faux: melange(c.slice(1).map((x, i) => [`$${x[0]}$`, M[i]])),
hint1: `Comment passe-t-on de $${n}$ à $${m}$ ? Cherche un lien simple. S'il n'y en a pas, pense au prix d'un seul objet.`,
hint2: { fois: `$${m} = ${k} \\times ${n}$.`, div: `$${n} = ${k} \\times ${m}$ : il y a $${k}$ fois moins d'objets.`, moitie: `$${m} = ${n} + ${n / 2}$, et $${n / 2}$ est la moitié de $${n}$.`, unite: `Commence par le prix d'un seul objet : que faut-il faire de $${p}$ ?` }[f],
solution: {
fois: `$${m}$, c'est $${k}$ fois $${n}$. On multiplie donc le prix par $${k}$ : $${c[0][0]}$.`, div: `$${m}$, c'est $${k}$ fois moins que $${n}$. On divise donc le prix par $${k}$ : $${c[0][0]}$.`,
moitie: `$${m}$, c'est $${n}$ plus la moitié de $${n}$. On ajoute donc au prix sa moitié : $${c[0][0]}$.`, unite: `Aucun lien simple entre $${n}$ et $${m}$ : on revient à l'unité. On divise par $${n}$ pour avoir le prix d'un objet, puis on multiplie par $${m}$ : $${c[0][0]}$.`
}[f] + `\n\nOn trouve $${eur(c[0][1])}$ €.`
});
},
() => {
const [lieu, un, V] = pick([['un parc', 'Le parc', [10, 15, 20, 25, 30, 50]], ['une cour de collège', 'La cour', [5, 6, 8, 10]], ['un potager', 'Le potager', [1.5, 2, 2.5, 3]], ['un gymnase', 'Le gymnase', [4, 5, 6]]]);
const { e, v, a, b } = cherche(() => ({ e: pick([1, 2, 2, 4, 5]), v: pick(V), a: rnd(5, 9), b: rnd(3, 6) }), (x) => x.a > x.b && x.e !== x.a && x.e !== x.b && Number.isInteger(x.e * x.v) && differents(x.a * x.v, x.b * x.v, x.a, x.b) && (x.e === 1 || differents(x.a * x.v, x.a * x.v * x.e, x.b * x.v, x.b * x.v * x.e)));
const c = 26, long = Math.random() < 0.6, n = long ? a : b, R = e * v, quoi = long ? 'longueur' : 'largeur';
const dessin = quadrillage(10, 7, c) + rect(0, 0, a * c, b * c, { fond: C.vert, f: 0.2, w: 2.4 }) + barreEchelle(e, c, 7 * c + 24, `${txt(R)} m`);
return exo({
title: 'Lire un plan à l\'échelle', skill: 'Utiliser une échelle',
statement: `Voici le plan rectangulaire d'${lieu} sur un quadrillage. L'échelle graphique est tracée dessous.${fig(`Plan sur un quadrillage : un rectangle colorié de ${a} carreaux de long sur ${b} carreaux de large. Sous le plan, un segment de ${e} ${pl(e, 'carreau', 'carreaux')} représente ${txt(R)} m.`, dessin)}Quelle est la **${quoi}** réelle, en mètres ?`,
answer: rep(r2(n * v)),
hint1: 'Combien de carreaux mesure le segment de l\'échelle ? Et le côté cherché ?', hint2: e === 1 ? `Un carreau représente $${nb(R)}$ m.` : `$${e}$ carreaux représentent $${nb(R)}$ m. Cherche ce que représente un seul carreau.`,
solution: `${e === 1 ? `Un carreau représente $${nb(R)}$ m.` : `$${e}$ carreaux représentent $${nb(R)}$ m, donc un carreau représente $${nb(R)} \\div ${e} = ${nb(v)}$ m.`}\n\nLa ${quoi} mesure $${n}$ carreaux : $${n} \\times ${nb(v)} = ${nb(n * v)}$ m.\n\n${un} mesure en réalité $${nb(n * v)}$ m de ${long ? 'long' : 'large'}.`,
fautes: [...(e > 1 ? [{ a: rep(n * R), m: `Tu as compté $${nb(R)}$ m pour chaque carreau. Regarde la longueur du segment de l'échelle : combien de carreaux mesure-t-il ?` }] : []),
{ a: rep(r2((long ? b : a) * v)), m: `C'est l'autre dimension. On demande la ${quoi}.` }, { a: rep(n), m: 'C\'est le nombre de carreaux. Utilise l\'échelle pour trouver la longueur réelle.' }, { a: rep(R), m: 'C\'est la longueur réelle représentée par le segment de l\'échelle. Le côté cherché n\'a pas la même longueur.' }]
});
}
],
3: [
() => {
const [quoi, h, U] = pick([['Un marchand vend du tissu au mètre.', 'Longueur (m)', [6, 6.5, 7, 7.5, 8]], ['Un maraîcher vend des poires au kilogramme.', 'Masse (kg)', [2.5, 3, 3.5, 4]], ['Un magasin vend du câble au mètre.', 'Longueur (m)', [1.5, 2, 2.5, 3]], ['Une ferme vend des noisettes au kilogramme.', 'Masse (kg)', [8, 9, 10, 11]]]);
const { X, u, i, f } = cherche(() => ({ X: melange([2, 3, 4, 5, 6, 8, 10]).slice(0, 4).sort((x, y) => x - y), u: pick(U), i: rnd(0, 3), f: pick([-2, -1, -0.5, 0.5, 1, 2]) }), (x) => x.X[x.i] * x.u + x.f > 0 && x.f !== x.u && x.f !== -x.u && Math.abs(x.f) < x.u
&& x.X.some((q, n) => n !== x.i && Number.isInteger(q * x.u) === Number.isInteger(x.X[x.i] * x.u + x.f)));
const Y = X.map((x, j) => (j === i ? x * u + f : x * u)), bon = X[i] * u, j = i ? 0 : 1;
return exo({
title: 'Corriger l\'étiquette fausse', skill: 'Contrôler un tableau de proportionnalité',
statement: `${quoi} Le prix est proportionnel à la quantité, mais **un seul** prix de ce tableau est faux.\n\n${tableau([[h, ...X.map((x) => `$${x}$`)], ['Prix (€)', ...Y.map((y) => `$${eur(y)}$`)]])}\n\nQuel est le prix **juste** dans cette colonne, en euros ?`,
answer: rep(bon),
hint1: 'Pour chaque colonne, calcule le prix pour $1$. Un seul résultat est différent des autres.', hint2: `Trois colonnes sont d'accord : pour $1$, on paie $${eur(u)}$ €.`,
solution: `On divise le prix par la quantité. Trois colonnes donnent $${eur(u)}$ € pour $1$ : par exemple, $${eur(Y[j])} \\div ${X[j]} = ${eur(u)}$.\n\nLa colonne $${X[i]}$ n'est pas d'accord : $${X[i]} \\times ${eur(u)} = ${eur(bon)}$, et non $${eur(Y[i])}$.\n\nLe prix juste est $${eur(bon)}$ €.`,
fautes: [{ a: rep(Y[i]), m: 'Tu as trouvé l\'étiquette fausse. Calcule maintenant le prix qui devrait y figurer.' }, { a: rep(u), m: 'C\'est le prix pour $1$. Utilise-le pour trouver la colonne qui n\'est pas d\'accord.' },
{ a: Y.filter((y, n) => n !== i).map((y) => rep(y)), m: 'Ce prix est déjà juste dans le tableau. Compare-le aux autres : quelle colonne ne donne pas le même prix pour $1$ ?' }]
});
},
() => {
const p = prenom(), c = 26, t = cherche(() => ({ x: rnd(2, 4), y: rnd(2, 5), z: rnd(2, 4), e: pick([1, 2, 2, 4]), v: pick([100, 150, 200, 250, 300]) }), (s) => s.x !== s.z && s.y !== s.x && s.y !== s.e && s.x + s.y + s.z >= 7);
const { x, y, z, e, v } = t, n = x + y + z, R = e * v, D = n * v, Q = [[1, 6], [1 + x, 6], [1 + x, 6 - y], [1 + x + z, 6 - y]].map(([a, b]) => [a * c, b * c]);
const dessin = quadrillage(10, 7, c) + ligne(Q, { c: C.bleu, w: 3 }) + point(Q[0], C.rouge) + point(Q[3], C.rouge) + T(Q[0][0] - 12, Q[0][1] + 5, 'D', { g: 700, h: 1 }) + T(Q[3][0] + 13, Q[3][1] + 5, 'A', { g: 700, h: 1 }) + barreEchelle(e, c, 7 * c + 24, `${txt(R)} m`);
return exo({
title: 'Un parcours sur une carte', skill: 'Utiliser une échelle et convertir',
statement: `${p.nom} suit le chemin tracé sur la carte, du départ $D$ à l'arrivée $A$.${fig(`Carte sur un quadrillage. Le chemin part de D : ${x} carreaux vers la droite, ${y} carreaux vers le haut, puis ${z} carreaux vers la droite, jusqu'à A. Sous la carte, un segment de ${e} ${pl(e, 'carreau', 'carreaux')} représente ${txt(R)} m.`, dessin)}Quelle distance réelle parcourt-${p.il}, en **kilomètres** ?`,
answer: rep(D / 1000),
hint1: 'Mesure le chemin en carreaux, puis lis l\'échelle.', hint2: `Le chemin mesure $${x} + ${y} + ${z} = ${n}$ carreaux. ${e === 1 ? 'Un carreau représente' : `Attention, $${e}$ carreaux représentent`} $${nb(R)}$ m.`,
solution: `Le chemin mesure $${x} + ${y} + ${z} = ${n}$ carreaux.\n\n${e === 1 ? `Un carreau représente $${v}$ m.` : `$${e}$ carreaux représentent $${nb(R)}$ m, donc un carreau représente $${nb(R)} \\div ${e} = ${v}$ m.`}\n\n$${n} \\times ${v} = ${nb(D)}$ m, soit $${nb(D / 1000)}$ km. ${p.nom} parcourt $${nb(D / 1000)}$ km.`,
fautes: [{ a: rep(n), m: 'C\'est le nombre de carreaux. Utilise l\'échelle pour trouver la distance réelle.' }, { a: rep(D), m: 'Cette distance est en mètres. Convertis-la en kilomètres.' }, ...(e > 1 ? [{ a: [rep(n * R / 1000), rep(n * R)], m: `Tu as compté $${nb(R)}$ m pour chaque carreau. Regarde combien de carreaux mesure le segment de l'échelle.` }] : []),
{ a: [rep(D / 100), rep(D / 10)], m: 'Vérifie la conversion : il y a $1\\,000$ m dans $1$ km.' }]
});
},
() => {
const { t, a, m, k, g } = cherche(() => {
const s = pick([
{ a: [10, 20], u: [2.5, 3, 3.5, 4], g: 'vis', t: (n, x, X) => `$${n}$ vis identiques pèsent $${x}$ g. Les vis d'une boîte pèsent $${X}$ g en tout. Combien y a-t-il de vis dans la boîte ?`, max: 40 },
{ a: [10, 20], u: [7.5], g: 'pièces', t: (n, x, X) => `$${n}$ pièces de $1$ € pèsent $${x}$ g. Le contenu d'une tirelire remplie de pièces de $1$ € pèse $${X}$ g. Combien y a-t-il de pièces ?`, max: 16 },
{ a: [50, 100], u: [0.1], g: 'feuilles', t: (n, x, X) => `Une pile de $${n}$ feuilles mesure $${x}$ mm d'épaisseur. Une autre pile des mêmes feuilles mesure $${X}$ mm. Combien contient-elle de feuilles ?`, max: 12 },
{ a: [20, 40], u: [0.5, 0.25, 0.75], g: 'perles', t: (n, x, X) => `$${n}$ perles identiques pèsent $${x}$ g. Les perles d'un sachet pèsent $${X}$ g en tout. Combien y a-t-il de perles dans le sachet ?`, max: 20 }
]), n = pick(s.a);
return { ...s, a: n, m: n * pick(s.u), k: rnd(5, 2 * s.max) / 2 };
}, (x) => x.k > 3 && Number.isInteger(x.m) && Number.isInteger(x.m * x.k) && differents(x.a * x.k, x.a + x.m * x.k - x.m, x.k, x.m * x.k - x.m) && x.m !== x.a);
const M = m * k, n = a * k, ent = Math.floor(k), demi = k !== ent;
return exo({
title: 'Compter sans tout compter', skill: 'Choisir une méthode adaptée',
statement: t(a, nb(m), nb(M)), answer: rep(n),
hint1: `Combien de fois $${nb(m)}$ est-il contenu dans $${nb(M)}$ ?`, hint2: demi ? `$${nb(M)} = ${ent} \\times ${nb(m)} + ${nb(m / 2)}$, et $${nb(m / 2)}$ est la moitié de $${nb(m)}$.` : `$${nb(M)} \\div ${nb(m)} = ${k}$ : il y a $${k}$ fois plus de ${g}.`,
solution: demi ? `$${nb(M)}$, c'est $${ent}$ fois $${nb(m)}$, plus la moitié de $${nb(m)}$.\n\nOn compte donc $${ent}$ fois $${a}$ ${g}, plus la moitié de $${a}$ : $${ent} \\times ${a} + ${a / 2} = ${nb(n)}$.\n\nIl y a $${nb(n)}$ ${g}.` : `$${nb(M)} \\div ${nb(m)} = ${k}$ : c'est $${k}$ fois plus.\n\nIl y a donc aussi $${k}$ fois plus de ${g} : $${k} \\times ${a} = ${nb(n)}$.\n\nIl y a $${nb(n)}$ ${g}.`,
fautes: [{ a: rep(a + M - m), m: AJOUT }, { a: rep(k), m: `C'est le nombre de groupes de $${a}$ ${g}. Combien de ${g} cela fait-il en tout ?` }, ...(demi ? [{ a: rep(ent * a), m: `Tu as compté les groupes entiers de $${a}$ ${g}. Il en reste une partie à compter.` }] : []), { a: rep(M), m: `Ce nombre est une mesure donnée dans l'énoncé. On cherche un nombre de ${g}.` }]
});
}
],
4: [
() => {
const s = pick([
{ d: 'Louer un vélo', f: [3, 8], u: [2, 5], w: 'h', c: 'chaque heure', q: 'la location' }, { d: 'Une course en taxi', f: [3, 7], u: [2, 3], w: 'km', c: 'chaque kilomètre', q: 'la course' },
{ d: 'Faire livrer des sacs de terreau', f: [6, 12], u: [4, 8], w: 'sacs', c: 'chaque sac', q: 'la livraison' }, { d: 'Louer une salle de musique', f: [5, 12], u: [6, 11], w: 'h', c: 'chaque heure', q: 'la location' }
]);
const x = cherche(() => { const f = rnd(...s.f), u = rnd(...s.u), a = rnd(2, 3), b = a + rnd(2, 3), c = b + rnd(2, 5); return { f, u, a, b, c, A: f + a * u, B: f + b * u, R: f + c * u }; },
(t) => differents(t.R, t.A * t.c / t.a, t.B * t.c / t.b, t.B + t.c - t.b, t.A + t.B, t.c * t.u) && differents(t.f, t.u, t.B - t.A, t.a, t.b, t.A / t.a, t.B / t.b) && t.b % t.a), { f, u, a, b, c, A, B, R } = x;
const fixe = Math.random() < 0.35, e = b - a;
return exo({
title: 'Défi : une somme fixe à démasquer', skill: 'Raisonner quand ce n\'est pas proportionnel',
statement: `${s.d} coûte une **somme fixe**, plus le même prix pour ${s.c}. On paie $${A}$ € pour $${a}$ ${s.w} et $${B}$ € pour $${b}$ ${s.w}.\n\n${fixe ? 'Combien vaut la somme fixe, en euros ?' : `Combien paie-t-on pour $${c}$ ${s.w}, en euros ?`}`, answer: rep(fixe ? f : R),
hint1: `Compare les deux prix donnés : que paie-t-on en plus en passant de $${a}$ à $${b}$ ${s.w} ?`, hint2: `Pour $${e}$ ${s.w} de plus, on paie $${B - A}$ € de plus. Trouve le prix pour ${s.c}.`,
solution: `De $${a}$ à $${b}$ ${s.w}, on paie $${B} - ${A} = ${B - A}$ € de plus. Le prix pour ${s.c} est donc $${B - A} \\div ${e} = ${u}$ €.\n\n${fixe ? `Pour $${a}$ ${s.w}, sans la somme fixe, on paierait $${a} \\times ${u} = ${a * u}$ €. La somme fixe est $${A} - ${a * u} = ${f}$ €.` : `De $${b}$ à $${c}$ ${s.w}, il y a $${c - b}$ ${s.w} de plus : $${c - b} \\times ${u} = ${(c - b) * u}$ €.\n\nOn paie $${B} + ${(c - b) * u} = ${R}$ €.`}\n\nLe prix n'est pas proportionnel : la somme fixe n'est payée qu'une fois.`,
fautes: fixe ? [{ a: rep(u), m: `C'est le prix pour ${s.c}. Dans un des deux prix, enlève tout ce qui n'est pas la somme fixe.` }, { a: rep(B - A), m: 'C\'est la différence entre les deux prix. La somme fixe est comprise dans les deux : elle a disparu dans la soustraction.' }, { a: [rep(A / a), rep(B / b)], m: 'Tu as partagé tout le prix. Mais il contient aussi la somme fixe.' }]
: [{ a: [rep(A * c / a), rep(B * c / b)], m: 'Tu as calculé comme si le prix était proportionnel. Mais la somme fixe n\'est payée qu\'une fois.' }, { a: rep(B + c - b), m: `Tu as ajouté $1$ € pour ${s.c} de plus. Compare les deux prix donnés pour trouver le vrai prix.` },
{ a: rep(c * u), m: 'Tu as oublié la somme fixe : elle s\'ajoute au reste.' }, { a: rep(A + B), m: 'Si tu ajoutes les deux prix, la somme fixe est comptée deux fois.' }]
});
},
() => {
const { k, a, W, H, h } = cherche(() => ({ k: pick([1.5, 2.5, 1.25, 1.75]), a: pick([2, 4]), W: rnd(6, 10), H: rnd(5, 9), h: rnd(2, 4) }), (x) => Number.isInteger(x.a * x.k) && x.W > x.a + 1 && x.H > x.h + 1 && ![x.W, x.H, x.h].includes(x.a * x.k - x.a) && new Set([x.a, x.W, x.H, x.h, x.a * x.k]).size === 5);
const S = pick([['bas', W], ['gauche', H], ['droite', h]].filter(([, v]) => Number.isInteger(4 * v * k))), x = S[1], b = a * k, c = Math.min(22, 200 / W), q = (v) => v * c;
const forme = polygone([[0, 0], [q(a), 0], [q(a), q(H - h)], [q(W), q(H - h)], [q(W), q(H)], [0, q(H)]], { fond: C.violet, f: 0.2, w: 2.2 });
const nom = { bas: 'du bas', gauche: 'de gauche', droite: 'de droite' }[S[0]], t = (px, py, v, o = {}) => T(px, py, `${v} cm`, { t: 14, ...o });
const dessin = forme + t(q(a) / 2, -9, a, { c: C.rouge, g: 700 }) + t(q(W) / 2, q(H) + 20, W) + t(-8, q(H) / 2 + 5, H, { a: 'end' }) + t(q(W) + 8, q(H - h / 2) + 5, h, { a: 'start' });
return exo({
title: 'Défi : agrandir une pièce de puzzle', skill: 'Agrandir une figure',
statement: `On agrandit cette pièce de puzzle sans la déformer.${fig(`Pièce en forme de L. Côté du haut : ${a} cm. Côté de gauche : ${H} cm. Côté du bas : ${W} cm. Côté de droite : ${h} cm.`, dessin)}Le côté du haut, de $${a}$ cm, mesure $${nb(b)}$ cm sur la pièce agrandie. Combien mesure alors le côté **${nom}**, en cm ?`,
answer: rep(r2(x * k)),
hint1: 'Agrandir sans déformer : toutes les longueurs sont multipliées par le même nombre.', hint2: `Un morceau de $1$ cm devient $${nb(b)} \\div ${a} = ${nb(k)}$ cm.`,
solution: `Les longueurs des deux pièces sont proportionnelles. Le côté de $${a}$ cm devient $${nb(b)}$ cm, donc $1$ cm devient $${nb(b)} \\div ${a} = ${nb(k)}$ cm.\n\nLe côté ${nom} mesure $${x}$ cm : $${x} \\times ${nb(k)} = ${nb(x * k)}$.\n\nIl mesure $${nb(x * k)}$ cm sur la pièce agrandie.`,
fautes: [{ a: rep(x + b - a), m: `Tu as ajouté $${nb(b - a)}$ cm. Si on ajoute la même longueur partout, les morceaux ne s'emboîtent plus : il faut multiplier.` }, { a: rep(x), m: 'C\'est la longueur sur la petite pièce. Elle change quand on agrandit.' }, { a: rep(k), m: 'C\'est la longueur que devient $1$ cm. Le côté cherché mesure plusieurs centimètres.' }, { a: rep(2 * x), m: 'Tu as doublé la longueur. Le côté du haut a-t-il vraiment doublé ?' }]
});
},
() => {
const p = prenom(), { e, R, n, t } = cherche(() => ({ e: pick([2, 2, 4]), R: pick([500, 1000]), n: rnd(3, 18), t: pick([12, 14, 15, 16, 18, 20]) }), (x) => {
const D = x.n * x.R / x.e; return x.n % 2 === 0 && D % 500 === 0 && D >= 1500 && D <= 6000 && x.n !== x.e && differents(D / 1000 * x.t, x.n * x.t, x.n * x.R / 1000 * x.t, D / 1000);
}), D = n * R / e, km = D / 1000, r = km * t;
return exo({
title: 'Défi : prévoir la durée d\'une marche', skill: 'Enchaîner deux proportionnalités',
statement: `Sur une carte, $${e}$ cm représentent $${nb(R)}$ m. Un sentier mesure $${n}$ cm sur cette carte. ${p.nom} marche toujours à la même allure : $1$ km en $${t}$ min.\n\nCombien de **minutes** lui faut-il pour parcourir le sentier ?`, answer: rep(r),
hint1: 'Commence par la longueur réelle du sentier. Tu chercheras la durée ensuite.', hint2: `$1$ cm représente $${nb(R)} \\div ${e} = ${nb(R / e)}$ m.`,
solution: `**La longueur réelle.** $1$ cm représente $${nb(R)} \\div ${e} = ${nb(R / e)}$ m. Le sentier mesure donc $${n} \\times ${nb(R / e)} = ${nb(D)}$ m, soit $${nb(km)}$ km.\n\n**La durée.** $1$ km demande $${t}$ min, donc $${nb(km)}$ km ${km < 2 ? 'demande' : 'demandent'} $${nb(km)} \\times ${t} = ${nb(r)}$ min.\n\nIl lui faut $${nb(r)}$ min.`,
fautes: [{ a: rep(n * t), m: `Tu as compté $${t}$ min pour chaque centimètre. Mais $${t}$ min, c'est la durée pour $1$ km réel.` }, { a: rep(n * R / 1000 * t), m: `Relis l'échelle : les $${nb(R)}$ m sont représentés par $${e}$ cm, et non par $1$ cm.` }, { a: [rep(km), rep(D)], m: 'C\'est la longueur réelle du sentier. Il reste à trouver la durée.' }, { a: rep(t), m: 'C\'est la durée pour $1$ km. Quelle est la longueur réelle du sentier ?' }]
});
},
() => {
const part = (p) => { const b = p % 10 ? 25 : p % 20 ? 10 : 20; return [p / b, 100 / b]; };
const { p, d } = cherche(() => ({ p: pick([10, 20, 25, 30, 40, 60, 75]), d: rnd(2, 25) }), (x) => { const [m, q] = part(x.p); const n = q * x.d; return n >= 20 && n <= 120 && m !== x.d && ![m * x.d + x.p, m * x.d + 100 - x.p, x.p, 100, 100 / q].includes(n) && m * n !== m * x.d + x.p && m * x.d !== x.p; }), [m, q] = part(p), base = 100 / q;
const partie = m * d, total = q * d;
const [av, ap, un] = pick([['Dans un club de sport', 'des adhérents sont débutants', 'adhérents'], ['Sur une étagère', 'des livres sont des bandes dessinées', 'livres'], ['Dans un verger', 'des arbres sont des poiriers', 'arbres'], ['Dans un parking', 'des places sont libres', 'places']]);
const quoi = { adhérents: 'débutants', livres: 'bandes dessinées', arbres: 'poiriers', places: 'places libres' }[un];
const schema = bande(range(q).map((i) => ({ v: 1, t: `${base} %`, c: i < m ? C.bleu : undefined })), { dit: `Bande partagée en ${q} parts égales de ${base} %. ${m} ${pl(m, 'part est coloriée', 'parts sont coloriées')}.` });
return exo({
title: 'Défi : retrouver le total', skill: 'Utiliser un pourcentage à l\'envers',
statement: `${av}, $${p}\\,\\%$ ${ap}. Cela représente $${partie}$ ${quoi}.\n\nCombien y a-t-il ${un === 'adhérents' || un === 'arbres' ? 'd\'' : 'de '}${un} **en tout** ?`, answer: rep(total),
hint1: 'Le total, c\'est $100\\,\\%$. Fais un dessin : une bande partagée en parts égales.', hint2: m > 1 ? `$${p}\\,\\%$, c'est $${m}$ fois $${base}\\,\\%$. Cherche d'abord combien font $${base}\\,\\%$.` : `Combien de fois $${p}\\,\\%$ dans $100\\,\\%$ ?`,
solution: `${q <= 5 ? schema : ''}${m > 1 ? `$${p}\\,\\%$, c'est $${m}$ fois $${base}\\,\\%$. Donc $${base}\\,\\%$ font $${partie} \\div ${m} = ${d}$.` : `$${p}\\,\\%$ font $${partie}$.`}\n\n$100\\,\\%$, c'est $${q}$ fois $${base}\\,\\%$ : $${q} \\times ${d} = ${total}$.\n\nIl y a $${total}$ ${un} en tout.`,
fautes: [{ a: rep(r2(partie * p / 100)), m: `Tu as pris $${p}\\,\\%$ de $${partie}$. Mais $${partie}$ est déjà la partie : on cherche le groupe entier.` }, ...(m > 1 ? [{ a: rep(d), m: `C'est ce que représentent $${base}\\,\\%$ du groupe. Le groupe entier, c'est $100\\,\\%$.` }, { a: rep(partie * q), m: `Tu as multiplié la partie par $${q}$. Mais $${p}\\,\\%$, c'est plus que $${base}\\,\\%$ : cherche d'abord combien font $${base}\\,\\%$.` }] : []),
...(m > 1 && q - m === 1 ? [] : [{ a: rep(total - partie), m: 'C\'est le reste du groupe. On demande le total, avec cette partie comprise.' }]),
{ a: rep(partie + p), m: 'Tu as ajouté un pourcentage à un nombre. Cherche plutôt combien de fois cette part tient dans le tout.' }, { a: rep(partie + 100 - p), m: 'Tu as ajouté le pourcentage qui manque à un nombre. Un pourcentage est une part, pas une quantité.' }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["6P1"] = "19e2f1";
