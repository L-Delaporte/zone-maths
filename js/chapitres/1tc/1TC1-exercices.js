// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/premiereVoiesGenerators.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementsLycee.js, js/familles/1TC1.js, js/familles/1TC2.js, js/familles/1TC3.js, js/familles/1TC4.js, js/familles/1TC5.js, js/familles/1TC6.js : ne pas modifier.
window.MathsPremiereVoiesGenerators = Object.assign(window.MathsPremiereVoiesGenerators || {}, {
_PC: 'Saisir le pourcentage sans le symbole % (par exemple 12,5).',
_1TC1_CTX: [
{ s: 'Le prix d\'un vélo', u: ' €', v: [120, 150, 200, 250, 300, 400, 500, 600, 800] },
{ s: 'Le loyer d\'un appartement', u: ' €', v: [400, 500, 600, 750, 800] },
{ s: 'Le nombre d\'abonnés d\'une salle de sport', u: '', v: [200, 300, 400, 500, 800, 1000, 1200] },
{ s: 'La facture d\'électricité d\'une famille', u: ' €', v: [60, 80, 90, 120, 150, 200] },
{ s: 'Le nombre d\'entrées d\'un musée', u: '', v: [1000, 2000, 2500, 4000, 5000] },
{ s: 'Le prix d\'un billet de train', u: ' €', v: [20, 40, 50, 60, 80, 90] },
{ s: 'Le nombre d\'emprunts dans une médiathèque', u: '', v: [600, 800, 1200, 1500, 3000] },
{ s: 'La récolte de pommes d\'un verger', u: ' tonnes', v: [20, 40, 50, 60, 80] },
{ s: 'Le nombre d\'écoutes d\'un podcast', u: '', v: [400, 900, 1600, 2000, 6000] },
{ s: 'La consommation d\'eau d\'un camping', u: ' m³', v: [200, 300, 500, 800, 1000] },
{ s: 'Le cours d\'une tonne de blé', u: ' €', v: [160, 200, 220, 240, 250] },
{ s: 'Le nombre de voyageurs d\'une ligne de bus', u: '', v: [500, 700, 900, 1200, 2400] },
{ s: 'La production d\'une centrale solaire', u: ' MWh', v: [500, 800, 1200, 2000, 2500] }
],
_1TC1_PROP: [
['des élèves d\'un lycée', 'sont demi-pensionnaires', 'des demi-pensionnaires', 'pratiquent un sport en club', 'des élèves'],
['des salariés d\'une entreprise', 'travaillent à temps partiel', 'des salariés à temps partiel', 'ont plus de 50 ans', 'des salariés'],
['des clients d\'un magasin', 'possèdent une carte de fidélité', 'des détenteurs de la carte', 'achètent en ligne', 'des clients'],
['des habitants d\'une ville', 'utilisent les transports en commun', 'des usagers des transports', 'ont un abonnement annuel', 'des habitants'],
['des spectateurs d\'un festival', 'viennent d\'une autre région', 'des spectateurs venus d\'une autre région', 'dorment sur place', 'des spectateurs'],
['des visiteurs d\'un musée', 'viennent en groupe', 'des visiteurs en groupe', 'suivent une visite guidée', 'des visiteurs'],
['des livres d\'une médiathèque', 'sont des romans', 'des romans', 'ont plus de dix ans', 'des livres'],
['des logements d\'une commune', 'sont des appartements', 'des appartements', 'ont un balcon', 'des logements'],
['des clients d\'un hôtel', 'réservent en ligne', 'des clients qui réservent en ligne', 'prennent le petit-déjeuner', 'des clients'],
['des vélos d\'une société de location', 'sont électriques', 'des vélos électriques', 'ont un porte-bagages', 'des vélos'],
['des participants d\'une course', 'viennent pour la première fois', 'des nouveaux participants', 'ont moins de trente ans', 'des participants'],
['des plats d\'un restaurant', 'sont végétariens', 'des plats végétariens', 'contiennent du fromage', 'des plats']
],
gen_1TC1(tier) {
const T = '1TC1';
const P = (x, d) => this._pct(x, d);
const S = (x, d) => this._sg(x, d);
const I = (x) => this._int(x);
const D = (x) => this.dec(x, 4);
const fam = this.randInt(0, 2);
if (tier === 1) {
if (fam === 0) {
const [qui, fait, quoi, mini, maxi] = this.randChoice([
['élèves d\'un lycée', 'viennent à vélo', 'Combien d\'élèves viennent à vélo ?', 400, 30],
['places d\'un théâtre', 'sont réservées aux abonnés', 'Combien de places leur sont réservées ?', 150, 60],
['arbres d\'un verger', 'sont des pommiers', 'Combien y a-t-il de pommiers ?', 40, 75],
['pages d\'un livre', 'ont une illustration', 'Combien de pages ont une illustration ?', 80, 75],
['logements d\'une résidence', 'sont des studios', 'Combien y a-t-il de studios ?', 40, 40],
['billets d\'une tombola', 'sont gagnants', 'Combien y a-t-il de billets gagnants ?', 120, 25],
['emplacements d\'un camping', 'sont occupés', 'Combien d\'emplacements sont occupés ?', 40, 75],
['spectateurs d\'un concert', 'ont moins de vingt ans', 'Combien de spectateurs ont moins de vingt ans ?', 120, 60],
['kilomètres d\'une course cycliste', 'sont en montée', 'Combien de kilomètres sont en montée ?', 60, 40],
['photos d\'un album', 'sont en noir et blanc', 'Combien de photos sont en noir et blanc ?', 40, 75]
]);
const seul = Math.random() < 0.35;
let N; let t; let r;
do {
N = this.randChoice([40, 60, 80, 120, 150, 200, 240, 300, 400, 500, 600, 800]);
t = this.randChoice([5, 12, 15, 20, 25, 30, 35, 40, 60, 75]);
r = this._r(t * N / 100);
} while (!seul && (N < mini || t > maxi || !Number.isInteger(r) || (/course/.test(qui) && N > 240)));
return this.makeMcq(T, 1, 'Pourcentage d\'une quantité',
'Appliquer un pourcentage à une quantité',
seul ? `Calculer $${P(t)}$ de $${I(N)}$.` : `$${P(t)}$ des $${I(N)}$ ${qui} ${fait}. ${quoi}`,
`$${I(r)}$`,
[`$${I(this._r(t * N / 10))}$`, `$${I(N - r)}$`, `$${I(this._r(N / t))}$`, `$${I(N + r)}$`],
'Prendre $t\\,\\%$ d\'une quantité, c\'est en prendre $t$ centièmes : on la multiplie par l\'écriture décimale du pourcentage.',
`Calcule $${D(t / 100)} \\times ${I(N)}$.`,
`$${P(t)}$ de $${I(N)}$ : $${D(t / 100)} \\times ${I(N)} = ${I(r)}$.`
);
}
if (fam === 1) {
const c = this.randChoice(this._1TC1_CTX);
const up = Math.random() < 0.5;
const t = this.randInt(2, c.s.startsWith('Le loyer') ? 15 : up ? 80 : 60);
const s = up ? t : -t;
if (Math.random() < 0.35) {
return this._xa([String(s), this._TX], T, 1, 'Coefficient multiplicateur',
'Associer un taux d\'évolution à son coefficient multiplicateur',
`${c.s} est multipli${/^L[ae] (?:facture|récolte|consommation|production)/.test(c.s) ? 'ée' : 'é'} par $${D(1 + s / 100)}$. Quel est le taux d'évolution ?`,
`$${S(s)}$`,
[`$${S(-s)}$`, `$${S(100 + s)}$`, `$${S(this._r(s / 10))}$`],
'On compare le coefficient multiplicateur à $1$ : l\'écart donne le taux, en centièmes.',
`Calcule $${D(1 + s / 100)} - 1$, puis lis le résultat en centièmes.`,
`$${D(1 + s / 100)} - 1 = ${D(s / 100)}$, soit $${S(s)}$ : c'est une ${up ? 'hausse' : 'baisse'} de $${P(t)}$.`
);
}
return this.makeMcq(T, 1, 'Coefficient multiplicateur',
'Associer un taux d\'évolution à son coefficient multiplicateur',
`${c.s} ${up ? 'augmente' : 'baisse'} de $${P(t)}$. Par quel nombre cette grandeur est-elle multipliée ?`,
`$${D(1 + s / 100)}$`,
[`$${D(1 - s / 100)}$`, `$${D(t / 100)}$`, `$${D(s > -10 ? 1 + s / 10 : t / 10)}$`, `$${D(t)}$`],
up ? 'Une hausse de $t\\,\\%$ revient à multiplier par $1$ augmenté du taux écrit en décimal ($t$ centièmes).' : 'Une baisse de $t\\,\\%$ revient à multiplier par $1$ diminué du taux écrit en décimal ($t$ centièmes).',
`Écris $${P(t)}$ sous forme décimale, puis ${up ? 'ajoute-le à' : 'retranche-le de'} $1$.`,
`$CM = 1 ${up ? '+' : '-'} ${D(t / 100)} = ${D(1 + s / 100)}$.`
);
}
const [pop, a, sub, b, tous] = this.randChoice(this._1TC1_PROP);
const p1 = this.randChoice([20, 25, 40, 50, 60, 75, 80]);
const p2 = this.randChoice(p1 <= 25 ? [10, 30, 40, 50, 60, 70, 90] : [10, 20, 25, 30, 40, 50, 60, 70, 90]);
const r = this._r(p1 * p2 / 100);
return this._xa([this.decText(r), this._PC], T, 1, 'Proportion d\'une proportion',
'Calculer la proportion d\'une proportion',
`$${P(p1)}$ ${pop} ${a}, et $${P(p2)}$ ${sub} ${b}. Quelle proportion ${tous} ${a} et ${b} ?`,
`$${P(r)}$`,
[`$${P(p1 + p2 <= 100 ? p1 + p2 : Math.abs(p1 - p2))}$`, `$${P(p2)}$`, `$${P(this._r(r / 10))}$`, `$${P(100 - r)}$`],
'Lorsque $A \\subset B \\subset E$, on a $p_{A/E} = p_{A/B} \\times p_{B/E}$ : les proportions se multiplient.',
`Calcule $${D(p1 / 100)} \\times ${D(p2 / 100)}$.`,
`$${D(p1 / 100)} \\times ${D(p2 / 100)} = ${D(r / 100)}$, soit $${P(r)}$ ${tous}.`
);
}
if (tier === 2) {
const c = this.randChoice(this._1TC1_CTX);
const V0 = this.randChoice(c.v);
const t = this.randChoice(c.s.startsWith('Le loyer') ? [-10, -5, 5, 10, 15] : [-40, -30, -25, -20, -15, -10, -5, 5, 10, 15, 20, 25, 30, 40, 50]);
const V1 = this._r(V0 * (1 + t / 100));
if (fam === 0) {
return this._xa([this.decText(V1), this._VAL], T, 2, 'Valeur après évolution',
'Appliquer un taux d\'évolution',
`${c.s} est de $${I(V0)}$${c.u}, puis ${t > 0 ? 'augmente' : 'baisse'} de $${P(Math.abs(t))}$. Quelle est sa nouvelle valeur${c.u ? `, en${c.u}` : ''} ?`,
`$${I(V1)}$`,
[`$${I(this._r(V0 * (1 - t / 100)))}$`, `$${I(V0 + t)}$`, `$${I(this._r(V0 * Math.abs(t) / 100))}$`],
'La valeur finale s\'obtient en multipliant la valeur initiale par le coefficient multiplicateur.',
`Le coefficient multiplicateur vaut $${D(1 + t / 100)}$.`,
`$${I(V0)} \\times ${D(1 + t / 100)} = ${I(V1)}$.`
);
}
if (fam === 1) {
const wrong = this._r((V1 - V0) / V1 * 100);
return this._xa([String(t), this._TX], T, 2, 'Taux d\'évolution entre deux valeurs',
'Calculer un taux d\'évolution',
`${c.s} passe de $${I(V0)}$ à $${I(V1)}$${c.u}. Quel est le taux d'évolution ?`,
`$${S(t)}$`,
[`$${S(-t)}$`, `$${S(Math.round(wrong * 100) / 100)}$`, `$${S(100 + t)}$`],
'Le taux d\'évolution est $t = \\frac{V_1 - V_0}{V_0}$, calculé par rapport à la valeur de départ.',
`Ici $V_1 - V_0 = ${I(this._r(V1 - V0))}$ ; divise par $${I(V0)}$.`,
`$t = \\frac{${I(V1)} - ${I(V0)}}{${I(V0)}} = ${D(t / 100)}$, soit $${S(t)}$.`
);
}
return this._xa([this.decText(V0), this._VAL], T, 2, 'Retrouver la valeur initiale',
'Retrouver une valeur avant évolution',
`Après ${t > 0 ? 'une hausse' : 'une baisse'} de $${P(Math.abs(t))}$, ${c.s.charAt(0).toLowerCase() + c.s.slice(1)} est de $${I(V1)}$${c.u}. Quelle était sa valeur initiale${c.u ? `, en${c.u}` : ''} ?`,
`$${I(V0)}$`,
[`$${I(this._r(V1 * (1 - t / 100)))}$`, `$${I(this._r(V1 - t))}$`, `$${I(this._r(V1 * (1 + t / 100)))}$`],
'On divise la valeur finale par le coefficient multiplicateur.',
`Le coefficient multiplicateur vaut $${D(1 + t / 100)}$ : calcule $${I(V1)} \\div ${D(1 + t / 100)}$.`,
`$V_0 = \\frac{${I(V1)}}{${D(1 + t / 100)}} = ${I(V0)}$. Attention : appliquer l'évolution opposée ne redonne pas la valeur initiale.`
);
}
if (tier === 3) {
const c = this.randChoice(this._1TC1_CTX);
if (fam === 0) {
let t1; let t2; let g;
do {
t1 = this.randChoice([-50, -40, -30, -25, -20, -10, 10, 20, 25, 30, 40, 50, 60]);
t2 = this.randChoice([-50, -40, -30, -25, -20, -10, 10, 20, 25, 30, 40, 50]);
g = this._r(((1 + t1 / 100) * (1 + t2 / 100) - 1) * 100);
} while (g === 0 || g === t1 + t2);
return this._xa([this.decText(g), this._TX], T, 3, 'Évolutions successives',
'Enchaîner deux évolutions',
`${this.randChoice(['Le nombre d\'abonnés d\'une salle de sport', 'La fréquentation d\'un musée', 'Le nombre de visiteurs d\'un site internet', 'Le nombre de téléchargements d\'une application'])} ${t1 > 0 ? 'augmente' : 'baisse'} de $${P(Math.abs(t1))}$, puis ${t2 > 0 ? 'augmente' : 'baisse'} de $${P(Math.abs(t2))}$. Quel est le taux d'évolution global ?`,
`$${S(g)}$`,
[`$${S(t1 + t2 === 0 ? -g : t1 + t2)}$`, `$${S(-g)}$`, `$${S(this._r(t1 * t2 / 100) || 1)}$`],
'Des évolutions successives se traduisent par le produit de leurs coefficients multiplicateurs.',
`Calcule $${D(1 + t1 / 100)} \\times ${D(1 + t2 / 100)}$.`,
`$CM = ${D(1 + t1 / 100)} \\times ${D(1 + t2 / 100)} = ${D(1 + g / 100)}$, donc $t = ${D(1 + g / 100)} - 1 = ${D(g / 100)}$, soit $${S(g)}$ (et non $${S(t1 + t2 === 0 ? -g : t1 + t2)}$).`
);
}
if (fam === 1) {
const [t, r] = this.randChoice([[25, -20], [60, -37.5], [100, -50], [150, -60], [300, -75], [400, -80], [-20, 25], [-50, 100], [-60, 150], [-75, 300], [-80, 400], [-37.5, 60], [-87.5, 700], [-90, 900]]);
return this._xa([this.decText(r), this._TX], T, 3, 'Évolution réciproque',
'Déterminer une évolution réciproque',
`${Math.abs(t) > 25 ? this.randChoice(['Le nombre d\'abonnés d\'une salle de sport', 'La fréquentation d\'un musée', 'Le nombre de visiteurs d\'un site internet', 'Le nombre de téléchargements d\'une application']) : c.s} a ${t > 0 ? 'augmenté' : 'baissé'} de $${P(Math.abs(t))}$. Quelle évolution cette grandeur doit-elle subir pour revenir à sa valeur initiale ?`,
`$${S(r)}$`,
[`$${S(-t)}$`, `$${S(r > 100 ? 100 + r : -r)}$`, `$${S(t === 100 ? 100 : this._r(-t / 2))}$`],
'L\'évolution réciproque a pour coefficient multiplicateur l\'inverse $\\frac{1}{CM}$.',
`Ici $CM = ${D(1 + t / 100)}$ : calcule $\\frac{1}{${D(1 + t / 100)}}$.`,
`$\\frac{1}{${D(1 + t / 100)}} = ${D(1 + r / 100)}$, donc le taux réciproque est $${D(r / 100)}$, soit $${S(r)}$.`
);
}
const [t, n] = this.randChoice([[10, 2], [10, 3], [-10, 2], [-10, 3], [20, 2], [20, 3], [-20, 2], [-20, 3], [5, 2], [50, 2], [-50, 2], [-50, 3], [30, 2], [-30, 2], [100, 3]]);
const g = this._r(((1 + t / 100) ** n - 1) * 100);
return this._xa([this.decText(g), this._TX], T, 3, 'Évolution répétée',
'Enchaîner plusieurs évolutions identiques',
`${Math.abs(t) > 20 ? this.randChoice(['Le nombre d\'abonnés d\'une salle de sport', 'La fréquentation d\'un musée', 'Le nombre de visiteurs d\'un site internet', 'Le nombre de téléchargements d\'une application']) : c.s} ${t > 0 ? 'augmente' : 'baisse'} de $${P(Math.abs(t))}$ par an pendant $${n}$ ans. Quel est le taux d'évolution global sur ces $${n}$ ans ?`,
`$${S(g)}$`,
[`$${S(n * t)}$`, `$${S(g > 100 ? 100 + g : -g)}$`, `$${S(this._r(t ** n / 100 ** (n - 1)))}$`],
'Une même évolution répétée $n$ fois a pour coefficient global $CM^n$.',
`Calcule $${D(1 + t / 100)}^{${n}}$.`,
`$${D(1 + t / 100)}^{${n}} = ${D(1 + g / 100)}$, soit un taux global de $${S(g)}$ (et non $${S(n * t)}$).`
);
}
if (fam === 0) {
let t1; let t2; let t3; let g;
do {
t1 = this.randChoice([-20, -10, 10, 20, 25, 50]);
t2 = this.randChoice([-50, -20, -10, 10, 20, 50]);
t3 = this.randChoice([-20, -10, 10, 20, 25]);
g = this._r(((1 + t1 / 100) * (1 + t2 / 100) * (1 + t3 / 100) - 1) * 100);
} while (g === 0 || g === t1 + t2 + t3);
const c = this.randChoice(this._1TC1_CTX);
return this._xa([this.decText(g), this._TX], T, 4, 'Trois évolutions successives',
'Enchaîner plusieurs évolutions',
`${this.randChoice(['Le nombre d\'abonnés d\'une salle de sport', 'La fréquentation d\'un musée', 'Le nombre de visiteurs d\'un site internet', 'Le nombre de téléchargements d\'une application'])} évolue sur trois ans : $${S(t1)}$ la première année, $${S(t2)}$ la deuxième et $${S(t3)}$ la troisième. Quel est le taux d'évolution global ?`,
`$${S(g, 3)}$`,
[`$${S(t1 + t2 + t3 === 0 ? -g : t1 + t2 + t3)}$`, `$${S(-g, 3)}$`, `$${S(this._r(g / 3))}$`],
'Le coefficient global est le produit des trois coefficients multiplicateurs.',
`Multiplie $${D(1 + t1 / 100)}$, $${D(1 + t2 / 100)}$ et $${D(1 + t3 / 100)}$.`,
`$CM = ${D(1 + t1 / 100)} \\times ${D(1 + t2 / 100)} \\times ${D(1 + t3 / 100)} = ${this.dec(1 + g / 100, 6)}$, soit un taux global de $${S(g, 3)}$.`
);
}
if (fam === 1) {
const [t1, t2] = this.randChoice([[25, 20], [25, -12], [-20, 25], [-20, 50], [50, -20], [50, 10], [-50, 60], [60, -25], [20, 25], [-25, 60], [-40, 50], [40, -25], [100, -30], [-10, 20], [-60, 75]]);
const g = this._r(((1 + t1 / 100) * (1 + t2 / 100) - 1) * 100);
if (g === 0) return this.gen_1TC1(4);
const c = this.randChoice(this._1TC1_CTX);
return this._xa([this.decText(t2), this._TX], T, 4, 'Évolution à compléter',
'Déterminer une évolution manquante',
`${this.randChoice(['Le nombre d\'abonnés d\'une salle de sport', 'La fréquentation d\'un musée', 'Le nombre de visiteurs d\'un site internet', 'Le nombre de téléchargements d\'une application'])} ${t1 > 0 ? 'augmente' : 'baisse'} de $${P(Math.abs(t1))}$ une première année. Quelle évolution cette grandeur doit-elle subir la deuxième année pour que l'évolution globale sur deux ans soit de $${S(g)}$ ?`,
`$${S(t2)}$`,
[`$${S(this._r(g - t1) || 1)}$`, `$${S(-t2)}$`, `$${S(this._r(t2 / 2))}$`],
'Le coefficient global est le produit des coefficients : $CM_{\\text{global}} = CM_1 \\times CM_2$.',
`Calcule $CM_2 = \\frac{${D(1 + g / 100)}}{${D(1 + t1 / 100)}}$.`,
`$CM_2 = \\frac{${D(1 + g / 100)}}{${D(1 + t1 / 100)}} = ${D(1 + t2 / 100)}$, soit un taux de $${S(t2)}$ (et non $${S(this._r(g - t1) || 1)}$).`
);
}
const [pop, a, sub, b, tous] = this.randChoice(this._1TC1_PROP);
const pB = this.randChoice([20, 25, 40, 50, 80]);
const pAB = this.randChoice([10, 20, 30, 40, 60, 70, 90]);
const pA = this._r(pB * pAB / 100);
return this._xa([this.decText(pAB), this._PC], T, 4, 'Proportion dans une sous-population',
'Calculer une proportion dans une sous-population',
`$${P(pB)}$ ${pop} ${a}. Par ailleurs, $${P(pA)}$ ${tous} ${a} et ${b}. Quelle proportion ${sub} ${b} ?`,
`$${P(pAB)}$`,
[`$${P(this._r(pA * pB / 100))}$`, `$${P(pB - pA)}$`, `$${P(pA)}$`],
'On utilise $p_{A/E} = p_{A/B} \\times p_{B/E}$, où l\'inconnue est $p_{A/B}$.',
`Calcule $\\frac{${D(pA / 100)}}{${D(pB / 100)}}$.`,
`$p = \\frac{${D(pA / 100)}}{${D(pB / 100)}} = ${D(pAB / 100)}$, soit $${P(pAB)}$ ${sub}.`
);
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const txt = (x) => G.formatDecimal(x, { text: true });
const r4 = (x) => Math.round(x * 1e4) / 1e4;
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1TC1() {
const forme = rnd(1, 3), [P, h, b] = pick(forme === 1 ? [[75, 25, 20], [40, 60, 37.5], [90, 60, 37.5], [240, 60, 37.5], [50, 150, 60], [350, 150, 60]] : [[40, 25, 20], [80, 25, 20], [200, 25, 20], [40, 60, 37.5], [120, 60, 37.5], [40, 150, 60], [80, 150, 60], [120, 300, 75], [40, 300, 75]]);
const cm = 1 + h / 100, Q = r4(P * cm), X = forme === 1 ? P + h : Q, k = forme === 2 ? cm : r4(P / X), t = forme === 1 ? r4(100 - 100 * k) : forme === 2 ? h : r4(100 * k);
return {
type: 'relations', sujet: 'évolution réciproque', intro: `Un prix de $${P}$ € augmente de $${h}\\,\\%$. ${nom()} cherche la baisse qui ramène au prix de départ.`, fausse: forme, v: { t: b },
lignes: [
{ t: `Le nouveau prix est $${P} ${forme === 1 ? `+ ${h}` : `\\times ${dec(cm)}`} = ${dec(X)}$ €.`, c: `${Q} = ${X}` },
{ t: `Le coefficient du retour est $${forme === 2 ? fr(dec(Q), P) : fr(P, dec(X))} = ${dec(k)}$.`, c: `${r4(P / Q)} = ${k}` },
{ t: `Le prix doit donc subir une baisse de $${dec(t)}\\,\\%$.`, c: `t = ${t}` }],
pourquoi: [`Une hausse de $${h}\\,\\%$ n'est pas une hausse de $${h}$ € : on multiplie $${P}$ par $${dec(cm)}$.`, `Le retour part du nouveau prix, $${dec(Q)}$ €, pour arriver à $${P}$ €. Le quotient est à l'envers : c'est l'arrivée divisée par le départ.`, `Un coefficient de $${dec(k)}$ veut dire qu'on **garde** $${dec(t)}\\,\\%$ du prix. La baisse est la part retirée.`][forme - 1],
correction: `Le nouveau prix est $${P} \\times ${dec(cm)} = ${dec(Q)}$ €. Le coefficient réciproque est $${fr(1, dec(cm))} = ${dec(r4(1 / cm))}$ : c'est une baisse de $${dec(b)}\\,\\%$.`,
demande: 'De quel pourcentage le prix doit-il baisser ?', reponse: txt(b), cible: 't',
indice: 'Quel est le nouveau prix ? Le retour part de ce prix, et non du prix de départ.', indice2: 'Un coefficient est le quotient de l\'arrivée par le départ. Le taux est son écart avec $1$.'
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
const nb = (v) => { const x = G.roundNum(v, 8); return Number.isInteger(x) ? G.formatThousands(x) : G.formatDecimal(x); };
const ent = (x) => (x < 0 ? `(${nb(x)})` : nb(x));
const sg = (x) => (x < 0 ? `- ${nb(-x)}` : `+ ${nb(x)}`);
const ff = (n, d) => G.formatFraction(n, d);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const suite = (n, f = (i) => i) => [...Array(n).keys()].map(f);
const ligne = (list) => list.map((x) => `$${nb(x)}$`).join(' ; ');
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--fig-rouge, #dc2626)';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R(w)} ${R(h)}" width="${R(w)}" height="${R(h)}" style="width:100%; max-width:${R(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const rect = (x, y, w, h, fill, f) => `<rect x="${R(x)}" y="${R(y)}" width="${R(w)}" height="${R(h)}" fill="${fill}" fill-opacity="${f}" stroke="${INK}" stroke-width="1.4"/>`;
const dot = (x, y, r = 3.6, c = INK) => `<circle cx="${R(x)}" cy="${R(y)}" r="${r}" fill="${c}"/>`;
const repere = (xmin, xmax, ymin, ymax, u) => {
const X = (x) => 26 + (x - xmin) * u, Y = (y) => 14 + (ymax - y) * u;
let body = '';
for (let x = xmin; x <= xmax; x++) body += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: 0.5 });
for (let y = ymin; y <= ymax; y++) body += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: 0.5 });
body += L(X(xmin), Y(0), X(xmax), Y(0), { w: 1.6 }) + L(X(0), Y(ymin), X(0), Y(ymax), { w: 1.6 });
for (let x = xmin; x <= xmax; x++) if (x) body += T(X(x), Y(0) + 14, String(x), { s: 11, w: 500 });
for (let y = ymin; y <= ymax; y++) if (y) body += T(X(0) - 5, Y(y) + 4, String(y), { a: 'end', s: 11, w: 500 });
return { X, Y, body: body + T(X(0) - 6, Y(0) + 14, '0', { s: 11, w: 500 }), w: 44 + (xmax - xmin) * u, h: 32 + (ymax - ymin) * u };
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_1TC1(tier) {
const ordre = () => {
const proche = (A, i) => G.roundNum(A * 10 ** i + pick([-3, -2, -1, 1, 2, 3]) * 10 ** (i - 2), 6), A = rnd(2, 6), B = rnd(2, 5), i = rnd(0, 3), j = rnd(1, 3), fois = Math.random() < 0.6;
const [x, y, r] = fois ? [proche(A, i), proche(B, j), A * B * 10 ** (i + j)] : [proche(A * B, i + 1), proche(B, j - 1), A * 10 ** (i + 2 - j)];
const [x0, y0] = fois ? [A * 10 ** i, B * 10 ** j] : [A * B * 10 ** (i + 1), B * 10 ** (j - 1)], op = fois ? '\\times' : '\\div';
return qcm({
title: 'Ordre de grandeur d\'un résultat', skill: 'Estimer un ordre de grandeur', statement: `Sans poser l'opération, quel est un ordre de grandeur de $${nb(x)} ${op} ${nb(y)}$ ?`,
options: [r, r * 10, r / 10, r * 100].map((v) => `$${nb(v)}$`), hint1: 'Remplace chaque nombre par un nombre proche avec lequel on calcule de tête.', hint2: 'Garde un seul chiffre significatif dans chaque nombre, ou deux si le calcul reste simple, puis compte les zéros avec soin.',
solution: `$${nb(x)}$ est proche de $${nb(x0)}$ et $${nb(y)}$ est proche de $${nb(y0)}$.\n\n$${nb(x0)} ${op} ${nb(y0)} = ${nb(r)}$ : c'est un ordre de grandeur du résultat.`
});
};
const courbe = () => {
let y = [rnd(1, 7)]; while (y.length < 9) { const v = y[y.length - 1] + pick([-2, -1, 1, 2]); if (v >= 0 && v <= 7) y.push(v); }
const P = repere(0, 8, 0, 7, 26);
return { y, fig: svg(P.w, P.h, `Courbe d'une fonction f définie sur [0 ; 8], formée de segments, dans un repère gradué de 1 en 1. Elle passe par les points ${y.map((v, i) => `(${i} ; ${v})`).join(', ')}.`, P.body + suite(8, (i) => L(P.X(i), P.Y(y[i]), P.X(i + 1), P.Y(y[i + 1]), { c: BLUE, w: 2.8 })).join('')) };
};
const image = () => {
const { y, fig } = courbe(), a = rnd(1, 8);
return exo({
title: 'Lecture graphique d\'une image', skill: 'Lire une image sur une courbe', statement: `Voici la courbe d'une fonction $f$ définie sur $[0 ; 8]$ :${fig}Lire $f(${a})$.`, answer: String(y[a]),
hint1: `Le nombre $${a}$ se place sur l'axe des abscisses, l'axe horizontal.`, hint2: 'Rejoins la courbe verticalement, puis lis la valeur sur l\'axe des ordonnées.',
solution: `Le point de la courbe d'abscisse $${a}$ a pour ordonnée $${y[a]}$ : $f(${a}) = ${y[a]}$.`
});
};
const antecedents = () => {
let c, k, S;
do { c = courbe(); k = rnd(1, 6); S = c.y.map((v, i) => (v === k ? i : i < 8 && (v - k) * (c.y[i + 1] - k) < 0 ? i + (k - v) / (c.y[i + 1] - v) : null)).filter((x) => x !== null); } while (S.length < 2);
return exo({
title: 'Lecture graphique : nombre de solutions d\'une équation', skill: 'Résoudre graphiquement une équation', statement: `Voici la courbe d'une fonction $f$ définie sur $[0 ; 8]$ :${c.fig}Combien l'équation $f(x) = ${k}$ a-t-elle de solutions ?`, answer: String(S.length),
hint1: `On cherche les points de la courbe dont l'ordonnée est égale à $${k}$.`, hint2: `Imagine la droite horizontale d'équation $y = ${k}$ : combien de fois rencontre-t-elle la courbe ?`,
solution: `La droite d'équation $y = ${k}$ coupe la courbe aux points d'abscisses ${ligne(S)}.\n\nL'équation $f(x) = ${k}$ a donc $${S.length}$ solutions.`
});
};
const boite = () => {
const [quoi, pas, dep, unite] = pick([['les notes d\'une classe à un contrôle', 1, 2, 'points'], ['les durées, en minutes, des trajets des employés d\'une entreprise', 5, 5, 'minutes'], ['les masses, en kilogrammes, des colis d\'une livraison', 1, 1, 'kilogrammes'], ['les âges des adhérents d\'un club', 5, 10, 'ans']]);
const g = [0]; while (g.length < 5) g.push(g[g.length - 1] + rnd(1, 3)); const debut = rnd(0, 1), v = g.map((x) => dep + pas * (x + debut)), nom = ['minimum', 'premier quartile', 'médiane', 'troisième quartile', 'maximum'];
const fin = debut + g[4] + 1, u = Math.min(24, 250 / fin), X = (x) => 26 + (x - dep) / pas * u, axe = 92, y = 42;
let body = L(X(dep), axe, X(dep + pas * fin), axe, { w: 1.6 });
for (let k = 0; k <= fin; k++) { const g = dep + pas * k, ecrit = g % (2 * pas) === 0; body += L(X(g), axe - (ecrit ? 6 : 4), X(g), axe + (ecrit ? 6 : 4), { w: ecrit ? 1.6 : 1.2 }) + (ecrit ? T(X(g), axe + 21, String(g), { s: 14, w: 500 }) : '') + L(X(g), 14, X(g), axe - 4, { c: SOFT, w: 0.4 }); }
body += L(X(v[0]), y, X(v[1]), y) + L(X(v[3]), y, X(v[4]), y) + L(X(v[0]), y - 10, X(v[0]), y + 10) + L(X(v[4]), y - 10, X(v[4]), y + 10) + rect(X(v[1]), y - 18, X(v[3]) - X(v[1]), 36, BLUE, 0.25) + L(X(v[2]), y - 18, X(v[2]), y + 18, { c: RED, w: 3 });
const intro = `Le diagramme en boîte (ou boîte à moustaches) ci-dessous résume ${quoi} (axe gradué de ${pas} en ${pas}) :${svg(26 + fin * u + 24, 120, `Diagramme en boîte sur un axe gradué de ${pas} en ${pas}. ${nom.map((x, i) => `${x} : ${v[i]}`).join(' ; ')}.`, body)}`;
const commun = { title: 'Lire un diagramme en boîte', skill: 'Lire les indicateurs d\'une série sur un diagramme en boîte' };
const lu = `On lit : ${nom.map((x, i) => `${x} $${v[i]}$`).join(', ')}.`;
if (tier === 1) {
const [q, r, h, s] = pick([['la médiane', v[2], 'La médiane est représentée par le trait placé à l\'intérieur de la boîte.', `La médiane est $${v[2]}$.`], ['le premier quartile', v[1], 'Les quartiles sont les deux bords de la boîte.', `Le bord gauche de la boîte donne le premier quartile : $${v[1]}$.`], ['le troisième quartile', v[3], 'Les quartiles sont les deux bords de la boîte.', `Le bord droit de la boîte donne le troisième quartile : $${v[3]}$.`], ['l\'étendue', v[4] - v[0], 'L\'étendue est la différence entre la plus grande valeur et la plus petite.', `L'étendue est $${v[4]} - ${v[0]} = ${v[4] - v[0]}$.`]]);
return exo(Object.assign({}, commun, { statement: `${intro}Quel${/^l[a']/.test(q) ? 'le' : ''} est ${q} de cette série ?`, answer: String(r), hint1: h, hint2: 'Descends verticalement jusqu\'à l\'axe et regarde bien sa graduation.', solution: `${lu}\n\n${s}` }));
}
if (Math.random() < 0.5) return exo(Object.assign({}, commun, {
statement: `${intro}Quel est l'écart interquartile de cette série ?`, answer: String(v[3] - v[1]), hint1: 'L\'écart interquartile est la longueur de la boîte.', hint2: 'C\'est la différence entre le troisième et le premier quartile.',
solution: `${lu}\n\nL'écart interquartile est $${v[3]} - ${v[1]} = ${v[3] - v[1]}$.`
}));
const k = rnd(1, 3), sup = Math.random() < 0.5, pc = sup ? 100 - 25 * k : 25 * k;
return exo(Object.assign({}, commun, {
statement: `${intro}Environ quel pourcentage des valeurs de la série sont ${sup ? 'supérieures' : 'inférieures'} ou égales à $${v[k]}$ ${unite} ?`, answer: String(pc), acceptedAnswers: [`${pc} %`], hint1: `À quel indicateur correspond la valeur $${v[k]}$ sur le diagramme ?`, hint2: 'Les quartiles et la médiane partagent la série rangée en quatre parties qui contiennent chacune environ un quart des valeurs.',
solution: `La valeur $${v[k]}$ est ${['', 'le premier quartile', 'la médiane', 'le troisième quartile'][k]}.\n\nLes trois indicateurs partagent la série en quatre quarts : environ $${pc}\\,\\%$ des valeurs sont ${sup ? 'supérieures' : 'inférieures'} ou égales à $${v[k]}$.`
}));
};
const droite = () => {
const lue = tier === 2;
const [n, d] = pick(lue ? [[1, 1], [2, 1], [3, 1], [-1, 1], [-2, 1], [1, 2], [-1, 2]] : [[2, 1], [3, 1], [4, 1], [5, 1], [-2, 1], [-3, 1], [-4, 1], [1, 2], [3, 2], [-1, 2], [-3, 2]]);
const p = lue ? rnd(-2, n > 2 ? 2 : 3) : rnd(-8, 9), f = (x) => n * x / d + p, eq = `${d === 1 ? G.formatCoef(n) : `${n < 0 ? '-' : ''}\\dfrac{${Math.abs(n)}}{${d}}`}x${p ? ` ${sg(p)}` : ''}`, rep = `y=${d === 1 ? G.formatCoef(n) : `${n}/${d}`}x${p ? (p > 0 ? `+${p}` : p) : ''}`;
const xa = lue ? 0 : d * rnd(-3, 2, [0]), xb = xa + d * (lue ? 1 : rnd(1, 3)), A = [xa, f(xa)], B = [xb, f(xb)];
const pente = `$\\dfrac{y_B - y_A}{x_B - x_A} = \\dfrac{${B[1]} - ${ent(A[1])}}{${B[0]} - ${ent(A[0])}} = ${B[0] - A[0] === 1 ? n : fr(B[1] - A[1], B[0] - A[0])}${B[0] - A[0] > 1 && (d === 1 || G.gcd(B[1] - A[1], B[0] - A[0]) > 1) ? ` = ${ff(n, d)}` : ''}$`;
const CONS = '\n\n*Écrire l\'équation réduite sous la forme y = mx + p.*';
if (lue) {
const P = repere(-4, 4, -4, 5, 26), xs = suite(801, (i) => -4 + i / 100).filter((x) => f(x) >= -4 && f(x) <= 5), [a, b] = [xs[0], xs[xs.length - 1]];
const fig = svg(P.w, P.h, `Droite d tracée dans un repère gradué de 1 en 1. Elle passe par les points A(${A.join(' ; ')}) et B(${B.join(' ; ')}).`, P.body + L(P.X(a), P.Y(f(a)), P.X(b), P.Y(f(b)), { c: BLUE, w: 2.6 }) + dot(P.X(A[0]), P.Y(A[1])) + dot(P.X(B[0]), P.Y(B[1])) + T(P.X(A[0]) + 12, P.Y(A[1]) + (n > 0 ? 15 : -6), 'A') + T(P.X(B[0]) + 12, P.Y(B[1]) + (n > 0 ? 15 : -6), 'B'));
return exo({
title: 'Équation d\'une droite', skill: 'Lire l\'équation réduite d\'une droite', answerType: 'equationDroite', statement: `Déterminer l'équation réduite de la droite $d$ qui passe par les points $A$ et $B$ :${fig}${CONS.trim()}`, answer: rep,
hint1: 'L\'ordonnée à l\'origine se lit sur l\'axe vertical, là où la droite le coupe.', hint2: 'Le coefficient directeur est la variation de $y$ divisée par la variation de $x$ entre $A$ et $B$.',
solution: `On lit $A(${A.join(' ; ')})$ et $B(${B.join(' ; ')})$. L'ordonnée à l'origine est $${p}$.\n\nLe coefficient directeur est ${pente}.\n\nL'équation réduite est $y = ${eq}$.`
});
}
return exo({
title: 'Équation d\'une droite', skill: 'Déterminer l\'équation réduite d\'une droite passant par deux points', answerType: 'equationDroite', statement: `Dans un repère, une droite passe par les points $A(${A.join(' ; ')})$ et $B(${B.join(' ; ')})$. Déterminer son équation réduite.${CONS}`, answer: rep,
hint1: 'Commence par le coefficient directeur : variation des ordonnées divisée par variation des abscisses.', hint2: 'Remplace ensuite $x$ et $y$ par les coordonnées de $A$ pour trouver $p$.',
solution: `Le coefficient directeur est ${pente}.\n\nLe point $A$ est sur la droite : $${A[1]} = ${ff(n, d)} \\times ${ent(A[0])} + p$, donc $p = ${A[1]} - ${ent(n * A[0] / d)} = ${p}$.\n\nL'équation réduite est $y = ${eq}$.`
});
};
const isoler = () => {
const f = (u, v) => `\\dfrac{${u}}{${v}}`, m = (...t) => t.join(' \\times ');
const div = (l) => `On divise les deux membres par $${l}$.`, mul = (l, e) => `On multiplie les deux membres par $${l}$ : $${e}$.`;
const produit = (Z, X, Y) => () => { const [x, y] = pick([[X, Y], [Y, X]]); return [`${Z} = ${m(X, Y)}`, x, div(y), f(Z, y), f(y, Z), m(Z, y), `${Z} - ${y}`]; };
const quotient = (Z, X, Y) => () => (Math.random() < 0.5
? [`${Z} = ${f(X, Y)}`, X, `On multiplie les deux membres par $${Y}$.`, m(Z, Y), f(Z, Y), f(Y, Z), `${Z} + ${Y}`]
: [`${Z} = ${f(X, Y)}`, Y, `${mul(Y, `${m(Z, Y)} = ${X}`)} On divise ensuite par $${Z}$.`, f(X, Z), f(Z, X), m(Z, X), `${X} - ${Z}`]);
const triple = (Z, ...T) => () => { const x = pick(T), [y, z] = T.filter((l) => l !== x), p = m(y, z); return [`${Z} = ${m(...T)}`, x, `${div(z)} On divise ensuite par $${y}$.`, f(Z, p), f(p, Z), m(Z, y, z), `${Z} - ${p}`]; };
const reduit = (Z, X, Y, k) => () => { const [x, y] = pick([[X, Y], [Y, X]]); return [`${Z} = ${f(m(X, Y), k)}`, x, `${mul(k, `${m(k, Z)} = ${m(X, Y)}`)} On divise ensuite par $${y}$.`, f(m(k, Z), y), f(Z, m(k, y)), `${m(k, Z)} - ${y}`, f(m(Z, y), k)]; };
const ecart = (Z, X, Y) => () => (Math.random() < 0.5
? [`${Z} = ${X} - ${Y}`, X, `On ajoute $${Y}$ aux deux membres.`, `${Z} + ${Y}`, `${Z} - ${Y}`, `${Y} - ${Z}`, m(Z, Y)]
: [`${Z} = ${X} - ${Y}`, Y, `On ajoute $${Y}$ aux deux membres : $${Z} + ${Y} = ${X}$. On retire ensuite $${Z}$.`, `${X} - ${Z}`, `${Z} - ${X}`, `${Z} + ${X}`, f(X, Z)]);
const affine = (Z, a, X, b) => () => {
const chiffre = (u) => /^\d/.test(u), v = pick([X, X, ...[a].filter((u) => !chiffre(u))]), y = v === X ? a : X;
return !chiffre(b) && Math.random() < 0.25 ? [`${Z} = ${m(a, X)} + ${b}`, b, `On retire $${m(a, X)}$ aux deux membres.`, `${Z} - ${m(a, X)}`, `${Z} + ${m(a, X)}`, `${m(a, X)} - ${Z}`, f(Z, m(a, X))]
: [`${Z} = ${m(a, X)} + ${b}`, v, `On retire $${b}$ aux deux membres : $${Z} - ${b} = ${m(a, X)}$. On divise ensuite par $${y}$.`, f(`${Z} - ${b}`, y), `${f(Z, y)} - ${b}`, f(`${Z} + ${b}`, y), m(y, `(${Z} - ${b})`)];
};
const reste = (Z, H, a, X) => () => { const [x, y] = pick([[a, X], [X, a]]); return [`${Z} = ${H} - ${m(a, X)}`, x, `On ajoute $${m(a, X)}$ aux deux membres et on retire $${Z}$ : $${m(a, X)} = ${H} - ${Z}$. On divise ensuite par $${y}$.`, f(`${H} - ${Z}`, y), f(`${Z} - ${H}`, y), f(`${H} + ${Z}`, y), `${H} - ${f(Z, y)}`]; };
const pause = (Z, X, Y, b) => () => (Math.random() < 0.6
? [`${Z} = ${f(X, Y)} + ${b}`, X, `On retire $${b}$ aux deux membres : $${Z} - ${b} = ${f(X, Y)}$. On multiplie ensuite par $${Y}$.`, m(Y, `(${Z} - ${b})`), `${m(Y, Z)} - ${b}`, f(`${Z} - ${b}`, Y), m(Y, `(${Z} + ${b})`)]
: [`${Z} = ${f(X, Y)} + ${b}`, Y, `On retire $${b}$ : $${Z} - ${b} = ${f(X, Y)}$. On multiplie par $${Y}$, puis on divise par $${Z} - ${b}$.`, f(X, `${Z} - ${b}`), f(`${Z} - ${b}`, X), `${f(X, Z)} - ${b}`, m(X, `(${Z} - ${b})`)]);
const facteur = (Z, k, X, Y) => () => { const [x, y] = pick([[X, Y], [Y, X]]); return [`${Z} = ${k} \\times (${X} + ${Y})`, x, `On divise les deux membres par $${k}$ : $${f(Z, k)} = ${X} + ${Y}$. On retire ensuite $${y}$.`, `${f(Z, k)} - ${y}`, f(`${Z} - ${y}`, k), `${f(Z, k)} + ${y}`, `${Z} - ${k} \\times ${y}`]; };
const moyenne = (Z, X, Y) => () => { const [x, y] = pick([[X, Y], [Y, X]]); return [`${Z} = ${f(`${X} + ${Y}`, 2)}`, x, `On multiplie les deux membres par $2$ : $2 \\times ${Z} = ${X} + ${Y}$. On retire ensuite $${y}$.`, `2 \\times ${Z} - ${y}`, `2 \\times (${Z} - ${y})`, `${f(Z, 2)} - ${y}`, `2 \\times ${Z} + ${y}`]; };
const hausse = (Z, D, t) => () => (Math.random() < 0.5
? [`${Z} = ${D} \\times (1 + ${t})`, D, `On divise les deux membres par $1 + ${t}$.`, f(Z, `1 + ${t}`), `${Z} \\times (1 - ${t})`, `${Z} \\times (1 + ${t})`, `${Z} - ${t}`]
: [`${Z} = ${D} \\times (1 + ${t})`, t, `On divise les deux membres par $${D}$ : $${f(Z, D)} = 1 + ${t}$. On retire ensuite $1$.`, `${f(Z, D)} - 1`, `${f(D, Z)} - 1`, `${f(Z, D)} + 1`, f(`${Z} - 1`, D)]);
const nombre = (...l) => String(pick(l));
const [cadre, tirage] = pick(tier === 2 ? [
['La distance $d$ parcourue à la vitesse $v$ pendant la durée $t$', produit('d', 'v', 't')],
['La vitesse moyenne $v$ d\'un trajet de longueur $d$ et de durée $t$', quotient('v', 'd', 't')],
['La tension $U$ aux bornes d\'une résistance $R$ traversée par un courant d\'intensité $I$', produit('U', 'R', 'I')],
['L\'énergie $E$ consommée par un appareil de puissance $P$ pendant la durée $t$', produit('E', 'P', 't')],
['La masse volumique $r$ d\'un objet de masse $m$ et de volume $V$', quotient('r', 'm', 'V')],
['Le débit $D$ d\'un robinet qui verse un volume $V$ pendant la durée $t$', quotient('D', 'V', 't')],
['La densité de population $D$ d\'une région de $N$ habitants et de superficie $S$', quotient('D', 'N', 'S')],
['Le prix $P$ de $n$ articles vendus $u$ euros chacun', produit('P', 'n', 'u')],
['La proportion $p$ d\'un groupe de $n$ personnes dans une population de $N$ personnes', quotient('p', 'n', 'N')],
['La valeur finale $F$ d\'une grandeur de valeur initiale $D$ et de coefficient multiplicateur $c$', produit('F', 'c', 'D')],
['Le coefficient multiplicateur $c$ d\'une grandeur qui passe de la valeur $D$ à la valeur $F$', quotient('c', 'F', 'D')],
['Le bénéfice $B$ d\'une entreprise dont la recette est $R$ et les coûts sont $C$', ecart('B', 'R', 'C')],
['La marge $M$ d\'un commerçant qui achète un objet au prix $A$ et le revend au prix $V$', ecart('M', 'V', 'A')],
['L\'aire $A$ d\'un triangle de base $b$ et de hauteur $h$', reduit('A', 'b', 'h', 2)],
['Le volume $V$ d\'un pavé droit de longueur $L$, de largeur $a$ et de hauteur $h$', triple('V', 'L', 'a', 'h')],
['Les intérêts simples $I$ d\'un capital $C$ placé au taux annuel $t$ pendant $n$ années', triple('I', 'C', 't', 'n')]
] : [
['Le périmètre $P$ d\'un rectangle de longueur $L$ et de largeur $a$', facteur('P', 2, 'L', 'a')],
['La vitesse $v$ d\'un mobile de vitesse initiale $u$ et d\'accélération $a$, après une durée $t$,', affine('v', 'a', 't', 'u')],
['Le coût $C$, en euros, de fabrication de $n$ objets', affine('C', nombre(2, 3, 4, 5, 6, 8), 'n', nombre(120, 150, 250, 400))],
['Le prix $P$, en euros, d\'une course en taxi de $d$ kilomètres', affine('P', nombre('1{,}5', '1{,}8', '2{,}2'), 'd', nombre(4, 5, 6))],
['La facture $F$ d\'électricité pour $n$ kilowattheures au prix unitaire $p$, avec un abonnement $b$,', affine('F', 'p', 'n', 'b')],
['La température $F$ en degrés Fahrenheit qui correspond à $C$ degrés Celsius', affine('F', '1{,}8', 'C', '32')],
['Le volume $V$ d\'une pyramide de hauteur $h$ dont la base a pour aire $B$', reduit('V', 'B', 'h', 3)],
['Le volume $V$ de carburant, en litres, consommé sur $d$ kilomètres par une voiture qui utilise $c$ litres aux $100$ km', reduit('V', 'c', 'd', 100)],
['Le volume $V$ d\'eau dans une citerne, qui contenait $C$ litres et qui se vide avec un débit $d$, après une durée $t$,', reste('V', 'C', 'd', 't')],
['La hauteur $h$ d\'une bougie de hauteur initiale $H$, qui diminue de $v$ centimètres par heure, après $t$ heures,', reste('h', 'H', 'v', 't')],
['La durée totale $T$ d\'un trajet de longueur $d$ fait à la vitesse $v$, avec une pause de durée $p$,', pause('T', 'd', 'v', 'p')],
['La moyenne $M$ de deux notes $a$ et $b$', moyenne('M', 'a', 'b')],
['La valeur finale $F$ d\'une grandeur de valeur initiale $D$ qui augmente au taux $t$, écrit en décimal,', hausse('F', 'D', 't')],
['Le prix $T$ d\'un article, taxe comprise, quand son prix sans taxe est $H$ et le taux de la taxe est $t$, écrit en décimal,', hausse('T', 'H', 't')]
]), [formule, x, etapes, ...reponses] = tirage();
const lettres = [...new Set(formule.replace(/\\[a-z]+/g, ' ').match(/[A-Za-z]/g))].filter((l) => l !== x);
return qcm({
title: 'Isoler une variable dans une formule', skill: 'Exprimer une variable en fonction des autres', statement: `${cadre} ${/^Les /.test(cadre) ? 'sont donnés' : /^Le /.test(cadre) ? 'est donné' : 'est donnée'} par la formule $${formule}$.\n\nExprimer $${x}$ en fonction ${lettres.length > 1 ? 'des autres variables' : `de $${lettres[0]}$`}.`, options: reponses.map((r) => `$${x} = ${r}$`),
hint1: `On traite la formule comme une équation d'inconnue $${x}$ : on fait la même opération sur les deux membres.`, hint2: 'Contrôle ensuite avec des valeurs simples que la formule de départ reste vraie.', solution: `${etapes}\n\nOn obtient $${x} = ${reponses[0]}$.`
});
};
return tire(tier, { 1: [ordre, image, boite], 2: [antecedents, boite, droite, isoler], 3: [droite, isoler] });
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
const rep = G.atelier.rep;
const IRR = G.atelier.IRR;
const exo = G.atelier.exo;
const multi = G.atelier.multi;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const R = (x, k = 6) => +x.toFixed(k);
const pc = (x) => `${nb(R(x))}\\,\\%`;
const sg = (x) => `${x > 0 ? '+' : '-'}${pc(Math.abs(x))}`;
const cm = (t) => R(1 + t / 100);
const evol = (t) => `${t > 0 ? 'une hausse' : 'une baisse'} de $${pc(Math.abs(t))}$`;
const TAUX = '\n\n*Saisir le taux en pourcentage, sans le symbole %, précédé du signe « - » pour une baisse (par exemple -12,5).*';
const PART = '\n\n*Saisir le pourcentage sans le symbole %.*';
const decimales = (x, k) => Math.abs(x * 10 ** k - Math.round(x * 10 ** k)) < 1e-7;
const lu = (t) => { const m = String(t).replace(/\$|\\,|\\%|%|€|\s/g, '').replace(/\{,\}|,/g, '.'); return /^[+-]?\d+(\.\d+)?$/.test(m) ? Number(m) : null; };
const range = (q, o, E) => E.filter(([v]) => v !== null && Number.isFinite(v)).flatMap(([v, m]) => (q.options
? q.options.filter((t) => lu(t) !== null && Math.abs(lu(t) - v) < 0.006).map((t) => ({ a: t, m }))
: [{ a: R(v) === 0 ? '0' : o.decimal(R(v), 6), m }]));
const uniques = (E) => E.filter(([v], i) => !E.slice(0, i).some(([w]) => w !== null && v !== null && Math.abs(w - v) < 1e-6));
const description = (q) => ((q.statement.match(/aria-label="([^"]*)"/) || [])[1] || '').replace(/−/g, '-');
const sansFigure = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ');
const tauxLus = (s) => [...s.matchAll(/(augment[a-zé]*|hausse|baiss[a-zé]*) de \$([\d{},]+)\\,\\%\$|\$([+-])([\d{},]+)\\,\\%\$/g)]
.map((m) => (/^bais/.test(m[1] || '') || m[3] === '-' ? -1 : 1) * Number((m[2] || m[4]).replace('{,}', '.')));
const M = {
somme: 'Tu as additionné les taux. Le second pourcentage porte sur une valeur qui a déjà changé : on multiplie les coefficients multiplicateurs.',
cm100: 'C\'est la valeur finale en pourcentage de la valeur de départ. Le taux d\'évolution compare cette valeur à $100\\,\\%$.',
produit: 'Refais le produit des coefficients : une hausse part de $1$ et ajoute, une baisse part de $1$ et retire.',
oppose: 'Tu as pris le taux opposé. Il porterait sur une valeur différente de celle du départ : essaie avec un prix de $100$ €.'
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_1TC1(q, o) {
const s = sansFigure(q), N = o.nombres(s), T0 = tauxLus(s), F = (E) => range(q, o, E);
switch (q.title) {
case 'Pourcentage d\'une quantité': {
const [t, n] = N;
return F([[n * t / 10, 'La virgule est mal placée : un pourcentage compte des centièmes, pas des dixièmes.'], [n - n * t / 100, 'C\'est ce qu\'on obtient en retirant ce pourcentage de la quantité. On demande seulement la valeur du pourcentage.'],
[n + n * t / 100, 'C\'est ce qu\'on obtient en ajoutant ce pourcentage à la quantité. On demande seulement la valeur du pourcentage.'], [n / t, `Tu as divisé par $${t}$. Un pourcentage n'est pas un diviseur : il compte des centièmes de la quantité.`], [n * t, 'Tu as multiplié sans diviser par $100$ : le résultat ne peut pas dépasser la quantité de départ.']]);
}
case 'Coefficient multiplicateur': case 'Coefficient d\'une baisse': {
const k = Number(((s.match(/multipliée? par \$([\d{},]+)\$\. Quel est le taux/) || [])[1] || '').replace('{,}', '.'));
if (k) return F([[(1 - k) * 100, 'Compare le coefficient à $1$ : au-dessus de $1$, c\'est une hausse ; en dessous, une baisse.'], [100 * k, M.cm100], [k, 'C\'est le coefficient donné par l\'énoncé. On demande le taux, en pourcentage.'], [k - 1, 'C\'est le taux en écriture décimale. On le demande en pourcentage.'], [10 * (k - 1), 'La virgule est mal placée : pour cent veut dire « sur cent », on compte en centièmes.'], [10 * k, 'La virgule est mal placée, et il faut comparer le coefficient à $1$.']]);
const t = T0[0], u = Math.abs(t);
return F([[1 - t / 100, `Ce coefficient correspond à ${evol(-t)}. Relis le sens de l'évolution dans l'énoncé.`],
[u / 100, t > 0 ? 'C\'est la part qu\'on ajoute. Il manque la valeur de départ, qui compte pour $1$.' : 'C\'est la part qu\'on enlève. Le coefficient donne la part qui reste.'],
[1 + t / 10, 'Tu as compté le pourcentage en dixièmes. Pour cent veut dire « sur cent » : on compte en centièmes.'], [u, 'Pour cent veut dire « sur cent » : écris d\'abord le taux en centièmes, puis tiens compte de la valeur de départ.'],
[u / 10, 'Pour cent veut dire « sur cent » : écris d\'abord le taux en centièmes, puis tiens compte de la valeur de départ.']]);
}
case 'Proportion d\'une proportion': {
const [a, b] = N, p = a * b / 100;
return F([[b, 'C\'est la proportion dans le petit groupe seulement. On demande une proportion de la population entière.'], [a, 'C\'est la proportion du premier groupe. On n\'en garde qu\'une partie.'],
[a + b, 'Tu as additionné. On prend un pourcentage **d\'un** pourcentage : les proportions se multiplient.'], [Math.abs(a - b), 'Tu as soustrait. On prend un pourcentage **d\'un** pourcentage : les proportions se multiplient.'],
[p / 10, 'La virgule est mal placée : multiplie les deux proportions en écriture décimale, puis passe en pourcentage.'], [a * b, 'Un pourcentage de plus de $100\\,\\%$ est impossible ici. Écris d\'abord les deux proportions en décimal.'], [100 - p, 'C\'est la proportion de tous les autres. Relis la question.'], [b / a * 100, 'Tu as divisé une proportion par l\'autre. On prend une partie **d\'une** partie : les proportions se multiplient.']]);
}
case 'Retrouver la valeur initiale': case 'Prix avant augmentation': {
const t = T0[0], v = N.filter((x) => x !== Math.abs(t)).concat(N)[0];
return F([[v * cm(-t), `Tu as appliqué ${evol(-t)} à la valeur finale. Le pourcentage de l'énoncé portait sur la valeur de départ, pas sur celle-ci.`],
[v * cm(t), 'Tu as appliqué l\'évolution une deuxième fois. La valeur donnée est déjà celle d\'après l\'évolution : on revient en arrière.'], [v - t, 'Un pourcentage n\'est pas un nombre d\'unités : on ne peut ni l\'ajouter ni le retirer tel quel.'],
[v / Math.abs(t / 100), `La valeur finale ne représente pas $${pc(Math.abs(t))}$ du départ. Quel pourcentage du départ représente-t-elle ?`], [56 === v && t === 12 ? 44 : null, 'Un pourcentage n\'est pas un nombre d\'euros : on ne peut pas le retirer tel quel.']]);
}
case 'Valeur après évolution': {
const t = T0[0], v = N.find((x) => x !== Math.abs(t)) || N[0];
return F([[v * cm(-t), `C'est le résultat pour ${evol(-t)}. Relis le sens de l'évolution.`], [v * Math.abs(t) / 100, 'C\'est seulement la variation. Il reste à l\'ajouter à la valeur de départ, ou à la retirer.'],
[v + t, 'Un pourcentage n\'est pas un nombre d\'unités : calcule d\'abord ce pourcentage de la valeur de départ.']]);
}
case 'Taux d\'évolution entre deux valeurs': case 'Taux d\'évolution d\'un prix': {
const [a, b] = N;
return F([[b - a, 'C\'est la variation, pas un pourcentage. Compare-la à la valeur de départ.'], [R((b - a) / b * 100, 2), 'Tu as divisé par la valeur d\'arrivée. Un taux d\'évolution se calcule sur la valeur de départ.'], [Math.round((b - a) / b * 100), 'Tu as divisé par la valeur d\'arrivée. Un taux d\'évolution se calcule sur la valeur de départ.'],
[b / a * 100, M.cm100], [a / b * 100, 'Tu as comparé le départ à l\'arrivée. On compare la variation à la valeur de départ.'], [(b - a) / a, 'C\'est le taux en écriture décimale. L\'énoncé le demande en pourcentage.'], [-(b - a) / a * 100, 'Le signe indique le sens : positif quand la valeur augmente, négatif quand elle baisse.']]);
}
case 'Évolutions successives': case 'Hausse puis baisse': {
const [a, b] = T0, g = cm(a) * cm(b);
const E = F([[a + b, M.somme], [Math.abs(a) + Math.abs(b), M.somme], [g * 100, M.cm100], [g, 'C\'est le coefficient multiplicateur global. On demande le taux, en pourcentage.'], [a * b / 100, 'Tu as multiplié les taux. Ce sont les coefficients multiplicateurs qu\'on multiplie.'],
[(1 - g) * 100, 'Compare le coefficient global à $1$ : au-dessus de $1$, c\'est une hausse ; en dessous, une baisse.'], [/^Hausse/.test(q.title) ? -6 : null, M.produit]]);
return E.concat((q.options || []).filter((x, i) => i !== q.correctIndex && !E.some((y) => y.a === x)).map((x) => ({ a: x, m: M.produit })));
}
case 'Évolution réciproque': case 'Revenir au prix de départ': {
const t = T0[0], c = 1 / cm(t);
return F([[-t, M.oppose], [c * 100, M.cm100], [c, 'C\'est le coefficient multiplicateur. On demande le taux, en pourcentage.'], [(1 - c) * 100, 'Pour revenir au départ, faut-il une hausse ou une baisse ? Vérifie le signe.'], [100 + t, 'C\'est la valeur après l\'évolution, en pourcentage du départ. On cherche l\'évolution du retour.'], [t, 'Cette évolution va dans le même sens que celle de l\'énoncé : on s\'éloignerait encore plus du départ.'], [-t / 2, 'Essaie ta réponse sur un prix de départ de $100$ € : on ne retombe pas sur $100$ €.']]);
}
case 'Évolution répétée': case 'Baisse répétée': {
const t = T0[0], n = +(s.match(/pendant \$(\d)\$/) || [])[1], g = cm(t) ** n;
return F(uniques([[n * t, 'Tu as multiplié le taux par le nombre d\'années. Chaque année, le pourcentage porte sur une valeur qui a changé : on multiplie les coefficients.'], [g * 100, M.cm100], [-g * 100, 'C\'est la part qui reste à la fin, pas la part perdue. Compare-la à $100\\,\\%$.'], [g, 'C\'est le coefficient global. On demande le taux, en pourcentage.'], [t, 'C\'est le taux d\'une seule année. Il se répète, sur une valeur qui change chaque année.'],
[n > 2 ? (cm(t) ** 2 - 1) * 100 : null, 'C\'est le taux global sur deux ans. Relis la durée.'], [R(t / n, 1), 'Tu as divisé le taux par le nombre d\'années. L\'évolution se répète chaque année : elle ne se partage pas.'], [(1 - g) * 100, 'Compare le coefficient global à $1$ : au-dessus de $1$, c\'est une hausse ; en dessous, une baisse.'], [100 * (t / 100) ** n, 'Tu as multiplié les taux entre eux. Ce sont les coefficients multiplicateurs qu\'on multiplie.']]));
}
case 'Trois évolutions successives': {
const [a, b, c] = T0, g = cm(a) * cm(b) * cm(c);
return F([[a + b + c, M.somme], [g * 100, M.cm100], [g, 'C\'est le coefficient global. On demande le taux, en pourcentage.'], [(cm(a) * cm(b) - 1) * 100, 'C\'est le taux global des deux premières années. Il reste la troisième.'], [(g - 1) * 100 / 3, 'On demande l\'évolution sur les trois ans, pas une moyenne par an.'],
[(1 - g) * 100, 'Compare le coefficient global à $1$ : au-dessus de $1$, c\'est une hausse ; en dessous, une baisse.']]);
}
case 'Évolution à compléter': case 'Objectif sur deux ans': {
const a = T0[0], g = /librairie/.test(s) ? 50 : T0[T0.length - 1], c = cm(g) / cm(a);
return F(uniques([[g - a, 'Tu as calculé une différence de taux. Or les taux ne s\'additionnent pas : ce sont les coefficients qui se multiplient.'], [g + a, 'Tu as additionné les deux taux de l\'énoncé. L\'objectif compte déjà la première année.'], [c * 100, 'C\'est le coefficient de la deuxième année, écrit en pourcentage. Compare-le à $100\\,\\%$ pour trouver le taux.'], [c, 'C\'est le coefficient de la deuxième année. On demande le taux, en pourcentage.'],
[(1 - c) * 100, 'Vérifie le sens : applique ta réponse à la valeur obtenue après la première année.'], [(cm(a) * cm(g) - 1) * 100, 'Tu as multiplié les deux coefficients de l\'énoncé. Celui de l\'objectif est déjà le produit des deux années.'], [(c - 1) * 50, 'Essaie ta réponse sur une valeur de départ de $100$ : l\'objectif n\'est pas atteint au bout des deux ans.'], [12.5, 'Essaie ta réponse sur une valeur de départ de $100$ : l\'objectif n\'est pas atteint au bout des deux ans.']]));
}
case 'Proportion dans une sous-population': {
const [b, n] = N;
return F([[n, 'C\'est une proportion de la population entière. On demande la proportion dans le petit groupe seulement.'], [b, 'C\'est la part du petit groupe dans la population. On demande la composition de ce groupe.'], [n * b / 100, 'Tu as multiplié. Le pourcentage des deux critères réunis est déjà un produit : on cherche l\'un de ses facteurs.'],
[b - n, 'Tu as soustrait. On compare une partie à son groupe : il faut une division.'], [R(b / n * 100, 2), 'Le quotient est à l\'envers : la partie se place au numérateur, le groupe au dénominateur.']]);
}
case 'Corriger l\'erreur : évolution réciproque': {
const p = N[0], h = T0[0], c = 1 / cm(h), dit = s.match(/baisse de \$([\d{},]+)\\,\\%\$\.\s*\n+Ce travail/), t = dit ? Number(dit[1].replace('{,}', '.')) : h;
return [{ a: o.decimal(h, 3), m: 'Cette baisse porterait sur le prix augmenté, pas sur le prix de départ : on ne retomberait pas sur le bon prix.' }, { a: o.decimal(R(c * 100), 3), m: 'C\'est la part du prix augmenté qu\'il faut garder. On demande la part à retirer.' }, { a: Math.abs(p * cm(h) - 100) < 1e-6 ? null : o.decimal(R(p * h / 100), 3), m: 'C\'est la baisse en euros. On la demande en pourcentage du prix augmenté.' }]
.concat(Math.abs(t - h) > 0.01 && Math.abs(t - 100 * c) > 0.01 ? [{ a: o.decimal(t, 3), m: 'C\'est la conclusion du travail, qui contient une erreur. Refais chaque ligne avec les données de l\'énoncé.' }] : []).filter((x) => x.a);
}
case 'Trouver l\'erreur : évolution réciproque':
return [{ a: ['1', '2', '3'], m: 'Refais le travail dans l\'ordre, avec les données de l\'énoncé, et compare ligne par ligne. Sur quel prix porte chaque pourcentage ?' }];
case 'Lecture graphique d\'une image': {
const a = +(s.match(/f\((\d)\)\$/) || [])[1], Y = [...description(q).matchAll(/\((\d) ; (\d)\)/g)].map((m) => +m[2]), x = Y.map((y, i) => (y === a ? String(i) : null)).filter((v) => v !== null && v !== String(a));
return [{ a: String(a), m: `$${a}$ est l'abscisse de départ. On cherche la hauteur de la courbe à cet endroit.` }].concat(x.length ? [{ a: x, m: `Tu as cherché $${a}$ sur l'axe vertical. Entre parenthèses, c'est l'abscisse : elle se place sur l'axe horizontal.` }] : []);
}
case 'Lecture graphique : nombre de solutions d\'une équation': {
const k = (s.match(/= (\d)\$/) || [])[1];
return [{ a: [k, o.decimal(0.5 + Number(k), 1)], m: 'On demande combien il y a de solutions : compte les points de la courbe situés à cette hauteur.' }, { a: ['0', '1', '2', '3', '4', '5', '6', '7', '8'], m: 'Suis la droite horizontale avec un doigt, d\'un bord à l\'autre du graphique. Une courbe peut la couper entre deux graduations.' }];
}
case 'Ordre de grandeur d\'un résultat':
return q.options.map((t) => ({ a: t, m: `Compte les zéros un par un. ${/times/.test(s) ? 'Dans un produit, on réunit les zéros des deux nombres arrondis.' : 'Dans un quotient, contrôle en multipliant ta réponse par le diviseur arrondi.'}` }));
case 'Lire un diagramme en boîte': {
const v = ['minimum', 'premier quartile', 'médiane', 'troisième quartile', 'maximum'].map((n) => +(description(q).match(new RegExp(`${n} : (\\d+)`)) || [])[1]);
if (/pourcentage/.test(s)) return [{ a: ['25', '50', '75'], m: 'Compte les morceaux situés du côté demandé, moustaches comprises : chacun contient environ un quart des valeurs.' }, { a: v.map(String).filter((x) => !['25', '50', '75'].includes(x)), m: 'C\'est une valeur lue sur l\'axe. On demande une part de la série, en pourcentage.' }];
const nom = ['le minimum', 'le premier quartile', 'la médiane', 'le troisième quartile', 'le maximum'], ou = ['le bout de la moustache de gauche', 'le bord gauche de la boîte', 'le trait à l\'intérieur de la boîte', 'le bord droit de la boîte', 'le bout de la moustache de droite'];
const l = v.map((x, i) => ({ a: String(x), m: `$${x}$ est ${nom[i]} de la série : c'est ${ou[i]}. Relis ce qui est demandé.` }));
return /interquartile/.test(s) ? [{ a: String(v[4] - v[0]), m: 'C\'est l\'étendue, d\'une moustache à l\'autre. L\'écart interquartile est la longueur de la boîte seule.' }, ...l.filter((x) => x.a !== String(v[4] - v[0]))] : [...l, ...(v.includes(v[3] - v[1]) ? [] : [{ a: String(v[3] - v[1]), m: 'C\'est la longueur de la boîte, l\'écart interquartile. Relis ce qui est demandé.' }])];
}
case 'Équation d\'une droite': {
const P = [...`${description(q)} ${s}`.replace(/\$/g, '').matchAll(/[AB]\((-?\d+) ; (-?\d+)\)/g)].map((m) => [+m[1], +m[2]]), [[a, b], [c, d]] = P, dy = d - b, dx = c - a;
const eq = (n, m, p, e = 1) => { const k = o.fraction(n, m), u = o.fraction(Math.abs(p), e); return `y=${k === '1' ? '' : k === '-1' ? '-' : k}x${p ? (p / e > 0 ? '+' : '-') + u : ''}`; };
const p = R(b - dy / dx * a);
return [
{ a: eq(-dy, dx, p), m: 'Le signe du coefficient directeur est à revoir : quand $x$ augmente, est-ce que $y$ augmente ou diminue ?' },
...(Math.abs(dy) === Math.abs(dx) ? [] : [{ a: eq(dx, dy, p), m: 'Le coefficient directeur est à l\'envers : la variation de $y$ se place au numérateur, celle de $x$ au dénominateur.' }]),
...(b === p ? [] : [{ a: eq(dy, dx, b), m: 'Tu as pris l\'ordonnée de $A$ comme ordonnée à l\'origine. Ce n\'est vrai que si l\'abscisse de $A$ est $0$.' }]),
...(p ? [{ a: eq(dy, dx, -p), m: 'Vérifie avec le point $A$ : ses coordonnées ne vérifient pas ton équation. Reprends le calcul de $p$.' }] : [])
];
}
case 'Isoler une variable dans une formule': {
const formule = (s.match(/formule \$(.*?)\$\./) || [])[1] || '';
return q.options.map((t) => ({ a: t, m: /[+]| - /.test(formule)
? 'Remplace les lettres de la formule de départ par des nombres simples, puis teste ta réponse : elle ne redonne pas le bon nombre. Défais les opérations une par une, en partant de la dernière.'
: / [+-] /.test(t) ? 'Une addition se défait par une soustraction, et inversement. Dans cette formule, il n\'y a que des multiplications et des divisions à défaire.'
: 'Remplace les lettres de la formule de départ par des nombres simples, puis teste ta réponse : elle ne redonne pas le bon nombre. Chaque opération se défait par l\'opération contraire, faite sur les deux membres.' }));
}
default: return [];
}
},
familles_1TC1() {
return {
1: [
() => {
const v = rnd(0, 3), base = { title: 'Passer d\'une écriture à une autre', skill: 'Passer d\'une fraction ou d\'un décimal à un pourcentage, et inversement' };
if (v === 0) {
const [n, d] = pick([[7, 20], [9, 20], [3, 20], [11, 25], [4, 25], [18, 25], [13, 50], [31, 50], [3, 5], [2, 5], [3, 8], [5, 8], [3, 4], [7, 50], [13, 20]]), p = R(100 * n / d);
return exo({ ...base, statement: `Écrire $${frac(n, d)}$ en pourcentage.${PART}`, answer: rep(p),
hint1: 'Un pourcentage est une fraction de dénominateur $100$.', hint2: d === 8 ? `Calcule $${n} \\div 8$, puis multiplie par $100$.` : `Par combien faut-il multiplier $${d}$ pour obtenir $100$ ?`,
solution: d === 8 ? `Une fraction est un quotient : $${n} \\div 8 = ${nb(n / 8)}$.\n\nOn compte ce nombre en centièmes : il vaut $${pc(p)}$.` : `On cherche une fraction égale de dénominateur $100$. On multiplie en haut et en bas par $${100 / d}$ : $${frac(n, d)} = ${frac(p, 100)}$.\n\nCela fait $${nb(p)}$ centièmes, donc $${pc(p)}$.`,
fautes: [{ a: String(n), m: `$${n}$ sur $${d}$, ce n'est pas $${n}$ sur $100$. Cherche une fraction égale de dénominateur $100$.` }, { a: rep(p / 10), m: 'La virgule est mal placée : un pourcentage se compte en centièmes, pas en dixièmes.' }, { a: rep(R(n / d)), m: 'C\'est l\'écriture décimale de cette fraction. Il reste à la lire en centièmes.' }, { a: `${n},${d}`, m: 'La barre de fraction indique une division : elle ne se remplace pas par une virgule.' }] });
}
if (v === 1) {
const x = pick([0.07, 0.035, 0.6, 1.2, 0.125, 0.9, 0.045, 0.08, 0.3, 1.5, 0.02, 0.7, 0.015, 2.4]), p = R(100 * x);
return exo({ ...base, statement: `Écrire $${nb(x)}$ en pourcentage.${PART}`, answer: rep(p), hint1: 'Combien de centièmes y a-t-il dans ce nombre ?', hint2: 'Multiplie par $100$ : la virgule se décale de deux rangs vers la droite.',
solution: `Un pourcentage compte les centièmes : on multiplie par $100$.\n\n$${nb(x)} \\times 100 = ${nb(p)}$, donc $${nb(x)} = ${pc(p)}$.`,
fautes: [{ a: rep(R(10 * x)), m: 'Tu as multiplié par $10$. Un pourcentage se compte en centièmes : on multiplie par $100$.' }, { a: rep(R(1000 * x)), m: 'Tu as multiplié par $1\\,000$. Un pourcentage se compte en centièmes : on multiplie par $100$.' }, { a: rep(x), m: 'C\'est le nombre de l\'énoncé. Avec le symbole %, il faut le compter en centièmes.' }] });
}
if (v === 2) {
const p = pick([6, 2.5, 140, 70, 4, 9, 0.5, 12.5, 250, 1, 80, 3, 105]), x = R(p / 100);
return exo({ ...base, statement: `Écrire $${pc(p)}$ sous forme décimale.`, answer: rep(x), hint1: 'Le symbole % signifie « divisé par $100$ ».', hint2: 'La virgule se décale de deux rangs vers la gauche.',
solution: `Le symbole % signifie « divisé par $100$ ».\n\n$${nb(p)} \\div 100 = ${nb(x)}$, donc $${pc(p)} = ${nb(x)}$.`,
fautes: [{ a: rep(R(p / 10)), m: 'Tu as divisé par $10$. Le symbole % signifie « divisé par $100$ ».' }, { a: rep(R(p / 1000)), m: 'Tu as divisé par $1\\,000$. Le symbole % signifie « divisé par $100$ ».' }, { a: rep(p), m: 'Enlever le symbole % change la valeur du nombre. Que signifie ce symbole ?' }] });
}
const p = pick([35, 45, 15, 24, 36, 60, 80, 55, 65, 48, 85, 12]), g = G.gcd(p, 100);
return exo({ ...base, statement: `Écrire $${pc(p)}$ sous la forme d'une fraction irréductible.${IRR}`, answer: rep(p, 100), hint1: 'Écris d\'abord ce pourcentage avec le dénominateur $100$.', hint2: `Simplifie $${frac(p, 100)}$ : le numérateur et le dénominateur ont des diviseurs communs.`,
solution: `Pour cent veut dire « sur cent » : $${pc(p)} = ${frac(p, 100)}$.\n\nOn simplifie en divisant en haut et en bas par $${g}$ : $${frac(p, 100)} = ${frac(p / g, 100 / g)}$.`,
fautes: [{ a: [`${p}/10`, rep(p, 10)], m: 'Pour cent veut dire « sur cent » : le dénominateur de départ est $100$, pas $10$.' }, { a: `1/${p}`, m: 'Pour cent veut dire « sur cent » : le nombre donné est au numérateur.' }] });
},
() => {
const [n, m] = pick([[5, 6], [5, 4], [4, 5], [4, 3], [4, 6], [5, 7], [5, 3], [10, 11], [10, 9], [10, 13], [10, 7], [8, 10], [8, 6], [4, 7], [5, 8], [8, 9], [8, 7], [10, 12]]), t = R(100 * (m - n) / n), d = m - n;
const quoi = pick(['le nombre de visites d\'un site internet', 'le nombre d\'abonnés d\'un podcast', 'le prix d\'une tonne de cacao', 'le nombre d\'emprunts dans une médiathèque']);
const u = Math.min(34, 300 / Math.max(n, m)), ligne = (k, y, c, nom) => T(0, y - 8, nom, { a: 'start', t: 15 }) + Array.from({ length: k }, (x, i) => rect(i * u, y, u, 28, { fond: c, f: 0.3, w: 1.4 })).join('');
return exo({
title: 'Lire une évolution sur deux bandes', skill: 'Calculer un taux d\'évolution sur un schéma',
statement: `Ces deux bandes représentent ${quoi}. Toutes les cases ont la même valeur.${fig(`Deux bandes de cases égales, alignées à gauche. L'an dernier : ${n} cases. Cette année : ${m} cases.`, ligne(n, 20, C.bleu, 'L\'an dernier') + ligne(m, 84, C.orange, 'Cette année'))}Quel est le taux d'évolution ?${TAUX}`,
answer: rep(t), hint1: 'Combien de cases en plus ou en moins ? Compare ce nombre à celui des cases de l\'an dernier.', hint2: `La bande de l'an dernier vaut $100\\,\\%$ : une case vaut $${pc(100 / n)}$.`,
solution: `On passe de $${n}$ à $${m}$ cases : ${d > 0 ? 'on gagne' : 'on perd'} $${Math.abs(d)}$ case${Math.abs(d) > 1 ? 's' : ''}.\n\nPar rapport au départ : $\\dfrac{${m} - ${n}}{${n}} = ${nb(t / 100)}$. Le taux d'évolution est $${sg(t)}$.`,
fautes: [{ a: [String(d), String(Math.abs(d))], m: 'C\'est un nombre de cases. Compare-le au nombre de cases de l\'an dernier pour obtenir un pourcentage.' }, { a: rep(R(100 * m / n)), m: M.cm100 }, { a: rep(R(100 * d / m, 2)), m: 'Tu as comparé la variation au nombre de cases de cette année. Le départ, c\'est l\'an dernier.' },
{ a: rep(Math.round(100 * d / m)), m: 'Tu as comparé la variation au nombre de cases de cette année. Le départ, c\'est l\'an dernier.' }, ...(n === 10 || m === 10 ? [] : [{ a: String(10 * d), m: `Une case vaudrait $10\\,\\%$ si la bande de départ en avait $10$. Elle en a $${n}$.` }]), { a: rep(R(m / n)), m: 'C\'est le coefficient multiplicateur. On demande le taux d\'évolution, en pourcentage.' }]
});
}
],
2: [
() => {
const [quoi, couples] = pick([
['le taux d\'abstention aux élections d\'une commune', [[40, 50], [50, 44], [25, 30], [50, 40], [40, 46], [60, 54]]],
['la part des trajets faits à vélo dans une ville', [[4, 5], [5, 6], [5, 8], [10, 12], [8, 12], [4, 7]]],
['la part d\'électricité renouvelable d\'un pays', [[20, 26], [20, 27], [25, 32], [40, 52], [25, 34]]],
['la part de fumeurs dans une population', [[30, 24], [25, 23], [32, 24], [30, 27], [25, 21]]],
['le taux de chômage d\'une région', [[8, 7], [10, 9], [8, 6], [10, 12], [5, 7]]]]);
const [a, b] = pick(couples), d = b - a, t = R(100 * d / a), points = Math.random() < 0.4;
const phrase = `En dix ans, ${quoi} passe de $${pc(a)}$ à $${pc(b)}$.`;
const base = { title: 'Points ou pourcentage', skill: 'Distinguer une variation en points et un taux d\'évolution' };
if (points) return exo({ ...base, statement: `${phrase} De combien de **points** a-t-${/^le /.test(quoi) ? 'il' : 'elle'} ${d > 0 ? 'augmenté' : 'baissé'} ?`, answer: String(Math.abs(d)),
hint1: 'Entre deux pourcentages, les points se comptent sans division.', hint2: 'Quelle est la différence entre les deux nombres de l\'énoncé ?',
solution: `La différence est $${Math.max(a, b)} - ${Math.min(a, b)} = ${Math.abs(d)}$ : c'est une ${d > 0 ? 'hausse' : 'baisse'} de $${Math.abs(d)}$ point${Math.abs(d) > 1 ? 's' : ''}.\n\nEn pourcentage, l'évolution est $\\dfrac{${b} - ${a}}{${a}} = ${nb(t / 100)}$, soit $${sg(t)}$.`,
fautes: [{ a: [rep(t), rep(Math.abs(t))], m: 'C\'est le taux d\'évolution, en pourcentage. Une différence en points ne demande aucune division.' }, { a: String(a + b), m: 'Tu as additionné. Les points mesurent un écart entre deux pourcentages.' }] });
return exo({ ...base, statement: `${phrase} Quel est son **taux d'évolution** ?${TAUX}`, answer: rep(t),
hint1: 'Un taux d\'évolution compare la variation à la valeur de départ, même si cette valeur est déjà un pourcentage.', hint2: `La variation est de $${Math.abs(d)}$ point${Math.abs(d) > 1 ? 's' : ''}. Compare-la à $${a}$.`,
solution: `La variation est de $${Math.abs(d)}$ point${Math.abs(d) > 1 ? 's' : ''}, à partir de $${a}$ : $\\dfrac{${b} - ${a}}{${a}} = ${nb(t / 100)}$.\n\nLe taux d'évolution est $${sg(t)}$. On dirait aussi : « une ${d > 0 ? 'hausse' : 'baisse'} de $${Math.abs(d)}$ point${Math.abs(d) > 1 ? 's' : ''} ».`,
fautes: [{ a: [String(d), String(Math.abs(d))], m: 'C\'est la différence en points. Le taux d\'évolution la compare à la valeur de départ.' }, { a: rep(R(100 * d / b, 2)), m: 'Tu as divisé par la valeur d\'arrivée. On divise par la valeur de départ.' }, { a: rep(R(100 * b / a)), m: M.cm100 }, { a: rep(R(d / a)), m: 'C\'est le taux en écriture décimale. L\'énoncé le demande en pourcentage.' }] });
},
() => {
const eur = (x) => String(nb(x)).replace(/(,\}?\d)$/, '$10');
const affiche = (vrai, faux) => { const ok = Math.random() < 0.5; return [ok ? vrai : pick(faux), ok]; };
const pourcent = ([p, p0]) => { const n0 = pick([200, 400, 600, 800, 2000]), n = n0 + pick([-3, -2, 2, 4, 5]), vrai = R(n * p / 100), [x, v] = affiche(vrai, [R(vrai * 10), R(vrai / 10, 2)]);
return { t: `$${pc(p)}$ de $${nb(n)}$ € font $${eur(x)}$ €.`, v, p: `On attend environ $${pc(p0)}$ de $${nb(n0)}$ €, soit $${nb(n0 * p0 / 100)}$ €.` }; };
const produit = () => { const a0 = 10 * rnd(2, 6), b0 = 10 * rnd(3, 9), a = R(a0 + pick([-0.3, -0.2, 0.1, 0.4])), b = b0 + pick([-1, 1, 2]), vrai = R(a * b), [x, v] = affiche(vrai, [R(vrai * 10), R(vrai / 10, 2)]);
return { t: `$${b}$ repas à $${eur(a)}$ € coûtent $${eur(x)}$ € en tout.`, v, p: `On attend environ $${b0} \\times ${a0} = ${nb(b0 * a0)}$ €.` }; };
const hausse = () => { const s = pick([1, -1]), n0 = pick([50, 300, 600, 900]), n = n0 + pick([-2, 1, 3]), p = pick([9, 11, 19, 21]), p0 = p < 15 ? 10 : 20, vrai = R(n * (1 + s * p / 100)), [x, v] = affiche(vrai, [R(n * (1 - s * p / 100)), R(n * p / 100)]);
return { t: `Après ${s > 0 ? 'une hausse' : 'une baisse'} de $${pc(p)}$, un loyer de $${n}$ € passe à $${eur(x)}$ €.`.replace('un loyer', n < 100 ? 'un abonnement' : 'un loyer'), v, p: `$${pc(p0)}$ de $${n0}$ €, c'est $${n0 * p0 / 100}$ €, donc on attend environ $${n0 + s * n0 * p0 / 100}$ €.` }; };
const l = cherche(() => { const [a, b] = tire([[19, 20], [21, 20], [9, 10], [11, 10], [49, 50], [51, 50], [31, 30], [26, 25]], 2); return melange([pourcent(a), pourcent(b), produit(), hausse()]); }, (x) => x.some((y) => y.v) && x.some((y) => !y.v));
return multi({
titre: 'Résultat possible ou impossible ?', competence: 'Contrôler un résultat par un ordre de grandeur',
sujet: 'Voici quatre résultats lus sur des tickets et des écrans. Certains sont **impossibles**. On les contrôle par un ordre de grandeur, sans calculatrice.', question: 'Quels résultats sont possibles ?', propositions: l,
indice: 'Remplace chaque nombre par un nombre proche et simple, puis calcule de tête.', indice2: 'Par exemple, $19\\,\\%$ est proche de $20\\,\\%$, et $20\\,\\%$ d\'une somme, c\'est deux fois $10\\,\\%$.'
});
},
() => {
const base = { title: 'Calculer avec une formule', skill: 'Effectuer l\'application numérique d\'une formule' }, v = rnd(0, 3);
if (v === 0) {
const x = pick([30, 40, 50, 60, 70, 90, 100, 110, 130]), d = R(x * x / 200);
return exo({ ...base, statement: `Sur route sèche, la distance de freinage d'une voiture est proche de $d = \\dfrac{v^2}{200}$, avec $v$ en km/h et $d$ en mètres. Calculer $d$ pour $v = ${x}$.`, answer: rep(d),
hint1: 'Remplace $v$ par sa valeur. Quelle opération fait-on en premier ?', hint2: `$${x}^2 = ${x} \\times ${x} = ${nb(x * x)}$.`, solution: `On remplace $v$ par $${x}$ : $${x}^2 = ${nb(x * x)}$, puis $${nb(x * x)} \\div 200 = ${nb(d)}$.\n\nLa voiture freine sur environ $${nb(d)}$ mètres.`,
fautes: [{ a: rep(2 * x / 200), m: `$v^2$ signifie $v \\times v$, et non $2 \\times v$.` }, { a: rep(x / 200), m: 'Tu as oublié le carré : $v^2$ signifie $v \\times v$.' }, { a: String(x * x), m: 'C\'est la valeur de $v^2$. Il reste à diviser.' }, { a: rep(R((x / 200) ** 2, 6)), m: 'Le carré porte seulement sur $v$, pas sur $200$. On calcule $v^2$ avant de diviser.' }] });
}
if (v === 1) {
const a = pick([20, 30, 40, 50, 60, 70, 25, 45, 35]), f = R(208 - 0.7 * a);
return exo({ ...base, statement: `Une formule utilisée dans le sport estime la fréquence cardiaque maximale : $F = 208 - 0{,}7 \\times a$, où $a$ est l'âge en années et $F$ un nombre de battements par minute. Calculer $F$ à $${a}$ ans.`, answer: rep(f),
hint1: 'Quelle opération est prioritaire dans cette formule ?', hint2: `$0{,}7 \\times ${a} = ${nb(R(0.7 * a))}$.`, solution: `La multiplication est prioritaire : $0{,}7 \\times ${a} = ${nb(R(0.7 * a))}$.\n\nPuis $208 - ${nb(R(0.7 * a))} = ${nb(f)}$. On estime cette fréquence à $${nb(f)}$ battements par minute.`,
fautes: [{ a: rep(R(207.3 * a)), m: 'Tu as fait la soustraction en premier. La multiplication est prioritaire.' }, { a: rep(R(0.7 * a)), m: 'C\'est seulement le produit. Il reste une soustraction à faire.' }, { a: rep(R(208 + 0.7 * a)), m: 'Tu as additionné. Relis le signe placé avant le produit.' }, { a: String(208 - a), m: 'Tu as retiré l\'âge entier. La formule en retire une partie seulement.' }] });
}
if (v === 2) {
const c = pick([10, 20, 25, 30, 35, 40, 15, 5]), f = R(1.8 * c + 32);
return exo({ ...base, statement: `La météo de New York donne les températures en degrés Fahrenheit. On les calcule par $F = 1{,}8 \\times C + 32$, où $C$ est la température en degrés Celsius. Calculer $F$ pour $C = ${c}$.`, answer: rep(f),
hint1: 'Quelle opération est prioritaire dans cette formule ?', hint2: `$1{,}8 \\times ${c} = ${nb(R(1.8 * c))}$.`, solution: `La multiplication est prioritaire : $1{,}8 \\times ${c} = ${nb(R(1.8 * c))}$.\n\nPuis $${nb(R(1.8 * c))} + 32 = ${nb(f)}$. Il fait $${nb(f)}$ degrés Fahrenheit.`,
fautes: [{ a: rep(R(1.8 * (c + 32))), m: 'Tu as fait l\'addition en premier. La multiplication est prioritaire.' }, { a: rep(R(1.8 * c)), m: 'C\'est seulement le produit. Il reste une addition à faire.' }, { a: rep(R(1.8 + c + 32)), m: 'Tu as tout additionné. Relis le signe placé entre $1{,}8$ et $C$.' }] });
}
const [D, V] = pick([[36, 80], [24, 40], [18, 45], [66, 110], [27, 90], [60, 80], [35, 50], [12, 30], [77, 110], [48, 90]]), t = R(60 * D / V);
return exo({ ...base, statement: `Une application calcule la durée d'un trajet, en minutes : $t = \\dfrac{60 \\times d}{v}$, avec $d$ en km et $v$ en km/h. Calculer $t$ pour $d = ${D}$ et $v = ${V}$.`, answer: rep(t),
hint1: 'Remplace chaque lettre par sa valeur. Calcule d\'abord le numérateur.', hint2: `$60 \\times ${D} = ${nb(60 * D)}$.`, solution: `On remplace $d$ par $${D}$ et $v$ par $${V}$ : $60 \\times ${D} = ${nb(60 * D)}$, puis $${nb(60 * D)} \\div ${V} = ${nb(t)}$.\n\nLe trajet dure $${nb(t)}$ minutes.`,
fautes: [{ a: rep(R(60 * V / D, 2)), m: 'Tu as échangé la distance et la vitesse. Relis ce que désigne chaque lettre.' }, { a: rep(R(D / V, 3)), m: 'C\'est la durée en heures. La formule contient aussi un facteur $60$.' }, { a: String(60 * D), m: 'C\'est le numérateur. Il reste à diviser par la vitesse.' }] });
}
],
3: [
() => {
const tirage = () => {
const h = pick([5, 8, 10, 20, 30, 40]), b = pick([5, 10, 20, 25, 30, 40]), t = Math.random() < 0.5 ? [h, -b] : [-b, h], faux = rnd(1, 4), c = t.map(cm);
const rate = (u) => (u > 0 ? (u < 10 ? pick([R(1 + u / 10), R(u / 100)]) : pick([R(u / 100), R(1 - u / 100)])) : pick([R(-u / 100), R(1 - u / 100)]));
const k = c.map((x, i) => (faux === i + 1 ? rate(t[i]) : x)), g = faux === 3 ? R(k[0] + k[1] - 1) : R(k[0] * k[1]);
return { t, faux, c, k, g, vrai: R(c[0] * c[1]) };
};
const { t, faux, c, k, g, vrai } = cherche(tirage, (x) => x.t[0] + x.t[1] !== 0 && x.g !== 1 && x.vrai !== 1 && Math.abs(x.g - x.vrai) > 1e-9 === (x.faux !== 4) && x.g < 2), p = prenom();
const [quoi] = [pick(['Le prix d\'un billet d\'avion', 'La facture de chauffage d\'une école', 'Le prix d\'un kilo de tomates', 'Le nombre de spectateurs d\'un théâtre'])];
const mot = (u) => (u > 0 ? 'augmente' : 'baisse'), conclusion = (x) => `le taux global est $${sg(R(100 * (x - 1)))}$`;
const fin = faux === 4 ? `le taux global est $${g > 1 ? '+' : '-'}${pc(100 * g)}$` : conclusion(g);
const lignes = [`Coefficient de la première évolution : $${nb(k[0])}$.`, `Coefficient de la seconde évolution : $${nb(k[1])}$.`, faux === 3 ? `On additionne les deux taux : le coefficient global est $${nb(g)}$.` : `On multiplie : le coefficient global est $${nb(g)}$.`, `Donc ${fin}.`];
const pourquoi = [0, 1].includes(faux - 1) ? `${t[faux - 1] > 0 ? 'Une hausse' : 'Une baisse'} de $${pc(Math.abs(t[faux - 1]))}$ a pour coefficient $1 ${t[faux - 1] > 0 ? '+' : '-'} ${nb(Math.abs(t[faux - 1]) / 100)} = ${nb(c[faux - 1])}$, et non $${nb(k[faux - 1])}$.`
: faux === 3 ? `Les taux ne s'additionnent pas, on multiplie les coefficients : $${nb(c[0])} \\times ${nb(c[1])} = ${nb(vrai)}$.` : `Un coefficient de $${nb(g)}$ veut dire que la valeur finale représente $${pc(100 * g)}$ du départ. L'évolution est l'écart avec $100\\,\\%$.`;
const neutre = 'Refais cette ligne : elle découle bien de ce qui précède. Contrôle de même chaque coefficient, puis l\'opération choisie, puis la conclusion.';
return exo({
title: 'Trouver l\'erreur : un taux global', skill: 'Contrôler un calcul d\'évolutions successives',
statement: `${quoi} ${mot(t[0])} de $${pc(Math.abs(t[0]))}$, puis ${mot(t[1])} de $${pc(Math.abs(t[1]))}$. ${p.nom} cherche le taux d'évolution global.\n\n${lignes.map((x, i) => `**Ligne ${i + 1}** — ${x}`).join('\n\n')}\n\nQuelle est la **première ligne fausse** ?\n\n*Écrire seulement son numéro.*`.replace(/ — /g, '\u202f: '),
answer: String(faux), hint1: 'Refais chaque ligne toi-même, dans l\'ordre, avec les données de l\'énoncé.', hint2: 'Un coefficient part de $1$. Deux évolutions se suivent : leurs coefficients se multiplient. Le taux global est l\'écart avec $1$.',
solution: `La première ligne fausse est la **ligne ${faux}**. ${pourquoi}\n\n**Travail corrigé.** $${nb(c[0])} \\times ${nb(c[1])} = ${nb(vrai)}$ : ${conclusion(vrai)}.`,
fautes: [1, 2, 3, 4].filter((x) => x !== faux).map((x) => ({ a: String(x), m: neutre }))
});
},
() => {
const [quoi, bornes, un] = pick([['Voyageurs par jour sur une ligne de bus', [400, 500, 800], 'le nombre de voyageurs'], ['Loyer moyen d\'un studio, en euros', [400, 500], 'le loyer moyen'], ['Inscrits dans un club de sport', [200, 250, 400], 'le nombre d\'inscrits'], ['Abonnés d\'un journal local', [500, 800, 1000], 'le nombre d\'abonnés']]);
const z = cherche(() => {
const a = pick(bornes), t = pick([2, 4, 5, 6, 8, 10, -2, -4, -5, -6, -8, -10]), b = R(a * (1 + t / 100)), d = Math.abs(b - a), pas = pick([2, 4, 5, 10, 20]), j = rnd(1, 2), bas = Math.min(a, b) - j * pas;
return { a, b, t, d, pas, bas, k: d / pas, haut: Math.max(a, b) + pas };
}, (x) => Number.isInteger(x.b) && Number.isInteger(x.k) && x.k >= 1 && x.k <= 4 && x.bas % x.pas === 0 && x.d !== Math.abs(x.t) && !(x.a === 500 && x.b === 520));
const { a, b, t, d, pas, bas, haut } = z, H = 170, Y = (v) => H - H * (v - bas) / (haut - bas); let f = '';
for (let v = bas; v <= haut; v += pas) f += L(44, Y(v), 270, Y(v), { c: C.gris, w: 0.8 }) + T(38, Y(v) + 5, txt(v), { a: 'end', t: 14 });
const barre = (x, v, an) => rect(x, Y(v), 52, H - Y(v), { fond: C.bleu, f: 0.4, c: C.bleu, w: 1.8 }) + T(x + 26, H + 20, an, { t: 15 });
const vue = R(100 * ((b - bas) / (a - bas) - 1), 2);
return exo({
title: 'Un graphique qui exagère', skill: 'Lire un diagramme dont l\'axe ne commence pas à zéro',
statement: `Un journal publie ce diagramme sous le titre « ${t > 0 ? 'Une hausse spectaculaire' : 'Une chute spectaculaire'} ». ${quoi}\u202f:${fig(`Diagramme en barres. L'axe vertical est gradué de ${pas} en ${pas} et commence à ${txt(bas)}, pas à zéro. Barre 2020 : ${txt(a)}. Barre 2025 : ${txt(b)}.`, f + barre(80, a, '2020') + barre(180, b, '2025'))}Quel est le **vrai** taux d'évolution entre 2020 et 2025 ?${TAUX}`,
answer: rep(t), hint1: 'La hauteur des barres trompe : par quel nombre commence l\'axe vertical ?', hint2: `En 2020, on lit $${nb(a)}$. Lis la valeur de 2025, puis compare la variation à $${nb(a)}$.`,
solution: `On lit les nombres sur l'axe : $${nb(a)}$ en 2020 et $${nb(b)}$ en 2025.\n\n$\\dfrac{${nb(b)} - ${nb(a)}}{${nb(a)}} = ${nb(R(t / 100))}$ : ${un} a ${t > 0 ? 'augmenté' : 'baissé'} de $${pc(Math.abs(t))}$ seulement. L'axe commence à $${nb(bas)}$, ce qui grossit l'écart entre les barres.`,
fautes: [{ a: [rep(vue), rep(Math.round(vue))], m: 'C\'est l\'évolution de la **hauteur** des barres. L\'axe ne commence pas à zéro : lis les valeurs sur l\'axe.' }, { a: [String(b - a), String(d)], m: 'C\'est la variation entre les deux années. Compare-la à la valeur de 2020 pour obtenir un pourcentage.' }, { a: rep(R(100 * (b - a) / b, 2)), m: 'Tu as divisé par la valeur de 2025. On divise par la valeur de départ, celle de 2020.' }, { a: rep(R(100 * b / a)), m: M.cm100 }]
});
},
() => {
const ctx = pick([
{ d: (x, y) => `Au début des soldes, le prix d'un manteau baisse de $${pc(-x)}$. Quinze jours plus tard, il baisse encore de $${pc(-y)}$. Il coûte alors`, T: [[-20, -10], [-30, -20], [-40, -10], [-20, -25], [-30, -10], [-50, -20]], v: [60, 80, 100, 120, 150, 200], q: 'Quel était son prix avant les soldes, en euros ?', u: ' €' },
{ d: (x, y) => `Le loyer d'un appartement augmente de $${pc(x)}$, puis de $${pc(y)}$ deux ans plus tard. Il est alors de`, T: [[5, 4], [2, 5], [10, 5], [5, 2], [4, 10], [8, 5]], v: [500, 600, 750, 800, 1000], q: 'Quel était le loyer au départ, en euros ?', u: ' €' },
{ d: (x, y) => `Le nombre de clients d'une librairie en ligne augmente de $${pc(x)}$ en un an, puis baisse de $${pc(-y)}$ l'année suivante. Elle compte alors`, T: [[50, -20], [40, -10], [60, -25], [20, -30], [25, -40], [30, -10]], v: [400, 500, 600, 1000, 1200, 2000], q: 'Combien avait-elle de clients au départ ?', u: ' clients' }]);
const [x, y] = pick(ctx.T), v = pick(ctx.v), c = R(cm(x) * cm(y)), f = R(v * c), e = (w) => rep(R(w, 2));
return exo({
title: 'Remonter deux évolutions', skill: 'Retrouver une valeur initiale avant deux évolutions',
statement: `${ctx.d(x, y)} $${nb(f)}$${ctx.u}. ${ctx.q}`, answer: rep(v), hint1: 'Quel est le coefficient global des deux évolutions ? La valeur donnée est celle de la fin.', hint2: `Le coefficient global est $${nb(cm(x))} \\times ${nb(cm(y))} = ${nb(c)}$.`,
solution: `Le coefficient global est $${nb(cm(x))} \\times ${nb(cm(y))} = ${nb(c)}$.\n\nLa valeur de départ, multipliée par $${nb(c)}$, donne $${nb(f)}$. On divise : $${nb(f)} \\div ${nb(c)} = ${nb(v)}$.\n\nLa réponse est $${nb(v)}$${ctx.u}. On vérifie : $${nb(v)} \\times ${nb(cm(x))} = ${nb(R(v * cm(x)))}$, puis $${nb(R(v * cm(x)))} \\times ${nb(cm(y))} = ${nb(f)}$.`,
fautes: [{ a: e(f * cm(-x) * cm(-y)), m: 'Tu as appliqué les évolutions opposées à la valeur finale. Pour revenir en arrière, on divise par les coefficients.' }, { a: e(f * c), m: 'Tu as appliqué de nouveau les deux évolutions. La valeur donnée est déjà celle de la fin.' }, { a: e(f / cm(y)), m: 'C\'est la valeur entre les deux évolutions. Il reste la première à remonter.' },
{ a: e(f / cm(x)), m: 'Tu n\'as remonté qu\'une seule des deux évolutions.' }, { a: e(f / cm(x + y)), m: 'Tu as additionné les deux taux avant de diviser. Pour deux évolutions qui se suivent, on multiplie les coefficients.' }, { a: e(f * cm(-x - y)), m: 'Tu as additionné les deux taux, puis pris l\'évolution opposée. On passe par le produit des coefficients.' }]
});
}
],
4: [
() => {
const K = pick([
{ d: 'Dans le budget d\'un foyer, le logement représente', un: 'les dépenses de logement', reste: 'les autres dépenses', tout: 'le budget', x: [25, 30, 35, 40], a: [2, 4, 5, 6, 8, 10], b: [-10, -5, -4, -2, 0, 2, 4, 5] },
{ d: 'Dans les dépenses d\'une cantine, les légumes représentent', un: 'le coût des légumes', reste: 'les autres coûts', tout: 'le total des dépenses', x: [15, 20, 25, 30], a: [10, 20, 30, 40], b: [-10, -5, 0, 5, 10] },
{ d: 'Dans les émissions de CO₂ d\'une ville, les transports représentent', un: 'la part des transports', reste: 'les autres émissions', tout: 'le total des émissions', x: [30, 35, 40, 45], a: [-40, -30, -20, -10, 10], b: [-10, -5, 0, 5] }]);
const { x, a, b, g } = cherche(() => { const x = pick(K.x), a = pick(K.a), b = pick(K.b); return { x, a, b, g: R((x * a + (100 - x) * b) / 100) }; }, (z) => z.g !== 0 && z.a !== z.b && z.a !== -z.b && ![z.a + z.b, (z.a + z.b) / 2, z.a - z.b].some((w) => Math.abs(w - z.g) < 0.06));
const dit = (t) => (t > 0 ? `augmente de $${pc(t)}$` : `baisse de $${pc(-t)}$`), dits = (t) => (t === 0 ? 'ne changent pas' : t > 0 ? `augmentent de $${pc(t)}$` : `baissent de $${pc(-t)}$`);
const sujet = K.un === 'la part des transports' ? 'les émissions des transports' : K.un, premier = /^les/.test(sujet) ? dits(a) : dit(a);
const [p, r] = [R(x * cm(a)), R((100 - x) * cm(b))];
return exo({
title: 'Un total fait de deux parts', skill: 'Calculer l\'évolution d\'un total dont les parts évoluent différemment',
statement: `${K.d} $${pc(x)}$ du total. En un an, ${sujet} ${premier} et ${K.reste} ${dits(b)}. Quel est le taux d'évolution global de ce total ?${TAUX}`, answer: rep(g),
hint1: 'Imagine un total de départ égal à $100$. Combien vaut chaque part ?', hint2: `Sur $100$, la première part vaut $${x}$. Elle devient $${x} \\times ${nb(cm(a))} = ${nb(p)}$.`,
solution: `On imagine un total de $100$ au départ : une part de $${x}$ et une part de $${100 - x}$.\n\nLa première devient $${x} \\times ${nb(cm(a))} = ${nb(p)}$. La seconde ${b === 0 ? `reste égale à $${100 - x}$` : `devient $${100 - x} \\times ${nb(cm(b))} = ${nb(r)}$`}.\n\nLe nouveau total est $${nb(p)} + ${nb(r)} = ${nb(R(p + r))}$. Le taux d'évolution global est $${sg(g)}$.`,
fautes: [...(b === 0 ? [{ a: String(a), m: 'C\'est l\'évolution d\'une seule part. Elle ne représente qu\'une partie du total.' }] : [{ a: rep(a + b), m: 'Tu as additionné les deux taux. Ils ne portent pas sur la même part du total.' }, { a: rep(R((a + b) / 2)), m: 'Tu as pris la moyenne des deux taux. Elle ne convient que si les deux parts sont égales.' }, { a: rep(R(x * a / 100)), m: 'Tu as compté l\'effet de la première part seulement. La seconde part a changé aussi.' }]),
{ a: rep(R(p + r)), m: M.cm100 }, ...(b === 0 ? [] : [{ a: rep(R((cm(a) * cm(b) - 1) * 100)), m: 'Tu as multiplié les coefficients. On le fait pour des évolutions qui se suivent ; ici, chacune porte sur une part différente.' }])]
});
},
() => {
const monte = Math.random() < 0.55, but = monte ? 2 : 0.5;
const [quoi, taux] = pick(monte ? [['Le nombre de voitures électriques d\'une ville', [10, 12, 15, 20, 30]], ['Le nombre de déchets électroniques d\'un pays', [6, 8, 9]], ['Le nombre d\'utilisateurs d\'une application', [8, 9, 10, 12, 15, 20, 30]]]
: [['Le nombre d\'hirondelles d\'une région', [5, 7, 8]], ['Le nombre de lettres envoyées par la poste', [5, 7, 8, 10, 12]], ['La surface d\'un glacier', [5, 7, 8]], ['Le nombre de DVD vendus dans un pays', [10, 12, 15, 20]]]), t = (monte ? 1 : -1) * pick(taux), c = cm(t);
let n = 0; while (monte ? c ** n < but : c ** n > but) n++;
const ajout = (monte ? 100 : 50) / Math.abs(t), naif = Math.ceil(ajout - 1e-9), pu = (k) => `${nb(c)}^{${k}} ${decimales(c ** k, 3) ? '=' : '\\approx'} ${nb(R(c ** k, 3))}`;
return exo({
title: 'Combien d\'années pour doubler ou perdre la moitié ?', skill: 'Trouver un seuil avec une évolution répétée',
statement: `${quoi} ${monte ? 'augmente' : 'baisse'} de $${pc(Math.abs(t))}$ par an. Si cela continue, au bout de combien d'années aura-t-${/^La/.test(quoi) ? 'elle' : 'il'} ${monte ? 'au moins **doublé**' : 'perdu au moins **la moitié** de sa valeur'} ? Donner le plus petit nombre entier d'années.\n\n*La calculatrice est permise.*`, answer: String(n),
hint1: 'Par quel nombre la quantité est-elle multipliée chaque année ? Et au bout de deux ans ?', hint2: `Calcule $${nb(c)}^2$, $${nb(c)}^3$, et ainsi de suite, jusqu'à ${monte ? 'dépasser $2$' : 'passer sous $0{,}5$'}.`,
solution: `Chaque année, la quantité est multipliée par $${nb(c)}$. On cherche la première puissance ${monte ? 'supérieure à $2$' : 'inférieure à $0{,}5$'}.\n\n$${pu(n - 1)}$ et $${pu(n)}$.\n\nIl faut donc $${n}$ ans. Les taux ne s'additionnent pas : ${monte ? 'chaque hausse porte sur une quantité plus grande' : 'chaque baisse porte sur une quantité plus petite'}.`,
fautes: [{ a: [...new Set([naif, Math.floor(ajout + 1e-9)])].map(String).filter((x) => x !== String(n)), m: `C'est ce qu'on trouve en additionnant $${pc(Math.abs(t))}$ chaque année. Or chaque pourcentage porte sur la quantité de l'année précédente.` }, ...(monte ? [] : [{ a: String(Math.ceil(100 / -t)), m: 'C\'est ce qu\'on trouve en retirant chaque année la même quantité jusqu\'à zéro. On cherche quand il ne reste que la moitié.' }])]
});
},
() => {
const K = pick([
{ tous: 'habitants d\'une ville', de: 'des habitants', A: 'vont au travail à vélo', a: 'des cyclistes', B: 'sont des femmes', b: 'des femmes', n: 'femmes', g: 'cyclistes', pA: [5, 6, 10, 12, 15, 20], q: [30, 40, 45, 60], pB: [50, 52, 48] },
{ tous: 'abonnés d\'une plateforme', de: 'des abonnés', A: 'regardent des documentaires', a: 'de ces amateurs de documentaires', B: 'ont moins de $30$ ans', b: 'des moins de $30$ ans', n: 'personnes de moins de $30$ ans', g: 'amateurs de documentaires', pA: [10, 15, 20, 25, 30, 40], q: [15, 20, 25, 30, 40], pB: [20, 25, 30, 40, 50] },
{ tous: 'patients d\'un cabinet médical', de: 'des patients', A: 'sont vaccinés contre la grippe', a: 'des vaccinés', B: 'ont plus de $65$ ans', b: 'des plus de $65$ ans', n: 'personnes de plus de $65$ ans', g: 'personnes vaccinées', pA: [20, 25, 30, 40], q: [50, 60, 70, 75, 80], pB: [20, 25, 30, 32, 35, 40] }]);
const { a, q, b, r, e } = cherche(() => { const a = pick(K.pA), q = pick(K.q), b = pick(K.pB); return { a, q, b, r: R(a * q / b), e: R(a * q / 10) }; },
(z) => decimales(z.r, 0) && z.r !== 30 && decimales(z.e, 0) && z.r <= 90 && ![z.a, z.q, z.b, z.e / 10, z.b * z.q / 100, z.a * z.b / 100].includes(z.r) && z.a !== z.q && z.b * z.q !== 100 * z.a && z.q !== z.b && z.a * (100 - z.q) <= 100 * (100 - z.b) && z.a !== z.b);
return exo({
title: 'Changer de population de référence', skill: 'Passer d\'une proportion dans un groupe à une proportion dans un autre',
statement: `Parmi les ${K.tous}, $${pc(a)}$ ${K.A} et $${pc(b)}$ ${K.B}. De plus, $${pc(q)}$ ${K.a} ${K.B}. Quelle proportion **${K.b}** ${K.A} ?${PART}`, answer: rep(r),
hint1: 'Imagine une population de $1\\,000$ personnes et compte-les dans chaque groupe.', hint2: `Sur $1\\,000$ personnes, il y a $${10 * b}$ ${K.n}. Combien d'entre elles sont aussi parmi les ${K.g} ?`,
solution: `On imagine $1\\,000$ personnes : $${10 * a}$ ${K.g} et $${10 * b}$ ${K.n}.\n\nPersonnes présentes dans les deux groupes : $${nb(q / 100)} \\times ${10 * a} = ${nb(e)}$.\n\nOn les compare au groupe de la question : $\\dfrac{${nb(e)}}{${10 * b}} = ${nb(r / 100)}$, soit $${pc(r)}$ ${K.b}.`,
fautes: [{ a: String(q), m: 'C\'est la proportion lue dans l\'autre sens : elle compte une partie du premier groupe. Ici, le groupe de référence est celui de la question.' }, { a: rep(R(a * q / 100)), m: `C'est une proportion de toute la population. On la demande seulement parmi le groupe ${K.b}.`.replace('parmi le groupe des', 'parmi les') },
{ a: rep(R(b * q / 100)), m: 'Tu as appliqué ce pourcentage au groupe de la question. Dans l\'énoncé, il porte sur l\'autre groupe.' }, { a: rep(R(a * b / 100)), m: 'Tu as multiplié les deux premières proportions. L\'énoncé donne une information plus précise sur le premier groupe : sers-t\'en.' }, { a: String(a), m: 'C\'est la proportion dans toute la population. Rien ne dit qu\'elle est la même dans chaque groupe.' }]
});
},
() => {
const t = pick([10, 20, 30, 40]), u = pick([10, 20, 30].filter((x) => x !== t)), k = rnd(3, 6), [a, b] = pick([[20, 30], [10, 15], [40, 60], [20, 25]]), w = R(100 * (b - a) / a), h = pick([25, 50, 100]), ret = R(100 - 10000 / (100 + h), 1);
const g2 = R((cm(t) ** 2 - 1) * 100), d2 = R((1 - cm(-t) ** 2) * 100);
const groupes = melange([
[{ t: `Une hausse de $${pc(t)}$ suivie d'une baisse de $${pc(t)}$ donne une valeur plus petite que celle du départ.`, v: true, p: `$${nb(cm(t))} \\times ${nb(cm(-t))} = ${nb(R(cm(t) * cm(-t)))}$, plus petit que $1$.` }, { t: `Une baisse de $${pc(t)}$ suivie d'une hausse de $${pc(t)}$ ramène à la valeur de départ.`, v: false, p: `$${nb(cm(-t))} \\times ${nb(cm(t))} = ${nb(R(cm(t) * cm(-t)))}$, et non $1$.` }],
[{ t: `Une remise de $${pc(t)}$ puis une remise de $${pc(u)}$ donnent le même prix que dans l'ordre inverse.`, v: true, p: `L'ordre des facteurs ne change pas le produit $${nb(cm(-t))} \\times ${nb(cm(-u))}$.` }, { t: `Pour une remise de $${pc(t)}$ et une remise de $${pc(u)}$, on paie moins cher si la plus forte est appliquée en premier.`, v: false, p: `L'ordre des facteurs ne change pas le produit $${nb(cm(-t))} \\times ${nb(cm(-u))}$ : le prix est le même.` }],
[{ t: `Deux hausses successives de $${pc(t)}$ font une hausse totale de plus de $${pc(2 * t)}$.`, v: true, p: `$${nb(cm(t))}^2 = ${nb(R(cm(t) ** 2))}$ : la hausse totale est de $${pc(g2)}$.` }, { t: `Deux baisses successives de $${pc(t)}$ font une baisse totale de plus de $${pc(2 * t)}$.`, v: false, p: `$${nb(cm(-t))}^2 = ${nb(R(cm(-t) ** 2))}$ : la baisse totale est de $${pc(d2)}$ seulement.` }],
[{ t: `Un prix multiplié par $${k}$ a augmenté de $${pc(100 * (k - 1))}$.`, v: true, p: `$${k} - 1 = ${k - 1}$, soit $+${pc(100 * (k - 1))}$.` }, { t: `Un prix multiplié par $${k}$ a augmenté de $${pc(100 * k)}$.`, v: false, p: `$${k} - 1 = ${k - 1}$, soit $+${pc(100 * (k - 1))}$ : la valeur de départ ne fait pas partie de la hausse.` }],
[{ t: `Un taux qui passe de $${pc(a)}$ à $${pc(b)}$ a pour taux d'évolution $+${pc(w)}$.`, v: true, p: `$\\dfrac{${b} - ${a}}{${a}} = ${nb(w / 100)}$. En points, la hausse est de $${b - a}$.` }, { t: `Un taux qui passe de $${pc(a)}$ à $${pc(b)}$ a pour taux d'évolution $+${pc(b - a)}$.`, v: false, p: `Il augmente de $${b - a}$ points, mais son taux d'évolution est $\\dfrac{${b} - ${a}}{${a}} = ${nb(w / 100)}$, soit $+${pc(w)}$.` }],
[{ t: `Pour annuler une hausse de $${pc(h)}$, il faut une baisse de moins de $${pc(h)}$.`, v: true, p: `Le coefficient du retour est $1 \\div ${nb(cm(h))}$ : la baisse est ${h === 50 ? 'd\'environ' : 'de'} $${pc(ret)}$.` }, { t: `Pour annuler une baisse de $${pc(t)}$, il faut une hausse de moins de $${pc(t)}$.`, v: false, p: `La hausse porte sur une valeur plus petite que celle du départ : elle doit dépasser $${pc(t)}$.` }]
]).slice(0, 4);
const l = cherche(() => groupes.map((x) => pick(x)), (x) => { const n = x.filter((y) => y.v).length; return n >= 1 && n <= 3; });
return multi({
titre: 'Juger des phrases sur les pourcentages', competence: 'Raisonner sur des évolutions',
sujet: 'Voici quatre phrases sur des pourcentages, comme on en lit dans la presse. Certaines sont vraies, les autres sont fausses.', question: 'Quelles phrases sont vraies ?', propositions: l,
indice: 'Teste chaque phrase sur un exemple simple, avec une valeur de départ de $100$ €.', indice2: 'Traduis chaque évolution par son coefficient multiplicateur, puis compare le résultat à $1$.'
});
},
() => {
const [x, y, t] = pick([[-12, 10, -20], [8, 20, -10], [14, 20, -5], [26, 20, 5], [10, 25, -12], [35, 25, 8], [21, 10, 10], [32, 20, 10], [5, 25, -16], [-10, 20, -25], [-4, 20, -20], [-1, 10, -10], [-16, 5, -20], [44, 20, 20], [-10, -20, 12.5], [-4, -20, 20], [-10, -25, 20]]);
const [quoi, par] = pick([['le nombre de médecins', 'le nombre de médecins par habitant'], ['le nombre de lits d\'hôpital', 'le nombre de lits par habitant'], ['la surface de parcs', 'la surface de parcs par habitant'], ['le nombre de logements', 'le nombre de logements par habitant']]);
const a = quoi.startsWith('la'), dit = (v, f) => `a ${v > 0 ? 'augmenté' : f ? 'diminué' : 'baissé'} de $${pc(Math.abs(v))}$`, c = R(cm(x) / cm(y));
return exo({
title: 'Une quantité par habitant', skill: 'Calculer l\'évolution d\'un quotient',
statement: `En vingt ans, dans une région, ${quoi} ${dit(x)}. Dans le même temps, la population ${dit(y)}. Quel est le taux d'évolution ${par.replace(/^le /, 'du ').replace(/^la /, 'de la ')} ?${TAUX}`, answer: rep(t),
hint1: `${a ? 'La surface' : 'Le nombre'} par habitant est un quotient. Que devient-il si l'on part de $100$ pour $100$ habitants ?`, hint2: `Avec $100$ au départ pour $100$ habitants, on arrive à $${100 + x}$ pour $${100 + y}$ habitants.`,
solution: `On part de $100$ pour $100$ habitants, soit $1$ par habitant.\n\nVingt ans après, on a $${100 + x}$ pour $${100 + y}$ habitants : $\\dfrac{${100 + x}}{${100 + y}} = ${nb(c)}$ par habitant.\n\nLe coefficient est $${nb(c)}$ : le taux d'évolution est $${sg(t)}$. Ce n'est pas la différence des deux taux.`,
fautes: [{ a: rep(x - y), m: 'Tu as calculé la différence des deux taux. Pour un quotient, ce sont les coefficients multiplicateurs qu\'on divise.' }, { a: rep(x + y), m: 'Tu as additionné les deux taux. Pour une quantité « par habitant », on divise par la population.' }, { a: rep(R((cm(x) * cm(y) - 1) * 100)), m: 'Tu as multiplié les coefficients. Pour une quantité « par habitant », on divise par la population.' },
{ a: rep(R((1 / c - 1) * 100, 2)), m: 'Le quotient est à l\'envers : c\'est le nombre d\'habitants qui est au dénominateur.' }, { a: rep(R(c * 100)), m: M.cm100 }, { a: rep(x), m: 'Tu n\'as pas tenu compte de la population : elle a changé elle aussi.' }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["1TC1"] = "cb0cf9";
