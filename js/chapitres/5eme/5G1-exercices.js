// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/5N1.js, js/familles/5N2.js, js/familles/5N3.js, js/familles/5N4.js, js/familles/5N5.js, js/familles/5G1.js, js/familles/5G2.js, js/familles/5G3.js, js/familles/5G4.js, js/familles/5G5.js, js/familles/5G7.js, js/familles/5G6.js, js/familles/5D1.js, js/familles/5D2.js, js/familles/5P1.js, js/familles/5P2.js, js/familles/5A1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate5G1(tier = 1, mastery = 0) {
return this._h5_run('5G1', tier, mastery);
},
_h5_spec5G1({ m }) {
return [
[/Distance à zéro sur un axe/, () => `Le signe de l'abscisse indique seulement de quel côté de l'origine se trouve le point. Compte les graduations qui le séparent de l'origine.`],
[/Lecture d'(ordonnée|abscisse)/, () => { const c = m(/\((-?\d+) ; (-?\d+)\)/); return c[0] ? `Dans $(${c[1]} ; ${c[2]})$, le premier nombre est l'abscisse et le second l'ordonnée.` : null; }],
[/Position d'un point sur les axes/, () => { const c = m(/\((-?\d+) ; (-?\d+)\)/); return c[0] ? `Pars de l'origine avec les coordonnées $(${c[1]} ; ${c[2]})$ : déplace-toi horizontalement de l'abscisse, puis verticalement de l'ordonnée. Sur quelle droite restes-tu ?` : null; }],
[/Symétrie par rapport à l'axe des abscisses/, () => { const c = m(/\((-?\d+) ; (-?\d+)\)/); return c[0] ? `Le point $(${c[1]} ; ${c[2]})$ et son symétrique sont sur une même droite verticale, de part et d'autre de l'axe horizontal $(Ox)$.` : null; }],
[/Symétrie par rapport à l'axe des ordonnées/, () => { const c = m(/\((-?\d+) ; (-?\d+)\)/); return c[0] ? `Le point $(${c[1]} ; ${c[2]})$ et son symétrique sont sur une même droite horizontale, de part et d'autre de l'axe vertical $(Oy)$.` : null; }],
[/Symétrie centrale par rapport à l'origine/, () => { const c = m(/\((-?\d+) ; (-?\d+)\)/); return c[0] ? `Le symétrique de $(${c[1]} ; ${c[2]})$ est de l'autre côté de l'origine, à la même distance : chaque coordonnée est remplacée par son opposée.` : null; }],
[/Placer un point de coordonnées/, () => {
const c = m(/\$([A-Z])\((-?[\d{},]+) ; (-?[\d{},]+)\)\$/);
if (!c[3]) return null;
const sens = (v, pos, neg) => (/^-/.test(v) ? neg : (/^0(\{,\}0*)?$/.test(v) ? null : pos));
const a = sens(c[2], 'vers la droite', 'vers la gauche'), b = sens(c[3], 'vers le haut', 'vers le bas');
return `Ici, pour $${c[1]}(${c[2]} ; ${c[3]})$ : ${a ? `l'abscisse $${c[2]}$ te fait partir ${a}` : "l'abscisse nulle te laisse sur l'axe vertical"}, puis ${b ? `l'ordonnée $${c[3]}$ te fait aller ${b}` : "l'ordonnée nulle te laisse sur l'axe horizontal"}.`;
}]
];
},
_h5_old5G1(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const subType = this.randChoice(['dist_zero_neg', 'dist_zero_pos', 'opp_point', 'segment_length']);
if (subType === 'dist_zero_neg') {
const abs = this.randInt(-9, -2);
return {
chapterId: '5G1',
tier: 1,
title: "Distance à zéro sur un axe gradué",
statement: `Sur un axe gradué d'origine $O$, le point $A$ a pour abscisse $x_A = ${abs}$.\n**Quelle est la distance $OA$ ?**`,
type: "exact",
answer: String(Math.abs(abs)),
hint1: "La distance à zéro est toujours un nombre positif.",
solution: `Le point $A$ d'abscisse $${abs}$ est situé à $${Math.abs(abs)}$ unités de l'origine : $OA = ${Math.abs(abs)}$.`
};
} else if (subType === 'dist_zero_pos') {
const abs = this.randInt(3, 9);
return {
chapterId: '5G1',
tier: 1,
title: "Distance à zéro sur un axe gradué",
statement: `Sur un axe gradué d'origine $O$, le point $B$ a pour abscisse $x_B = +${abs}$.\n**Quelle est la distance $OB$ ?**`,
type: "exact",
answer: String(abs),
hint1: "La distance à zéro d'un nombre positif est égale à ce nombre lui-même.",
solution: `La distance du point $B(+${abs})$ à l'origine est $OB = ${abs}$.`
};
} else if (subType === 'opp_point') {
const N = (x) => this._h5_n(x), fin = (title, v, statement, hint1, hint2, solution, F) => ({ chapterId: '5G1', tier: t, title, type: 'exact', statement, answer: this._h5_a(v), hint1, hint2, solution, fautes: F.filter(([x], i) => Number.isInteger(Math.round(x * 1e6) / 1e2) && Math.abs(x - v) > 1e-9 && F.findIndex(([y]) => Math.abs(y - x) < 1e-9) === i).map(([x, m]) => ({ a: this._h5_a(x), m })), _v: { k: '5G1.lu', f: 1 } });
const f = this.randInt(0, 6), d = (f < 4 ? this.randInt(3, 24) : this.randInt(3, 15)) / 2, a = Math.random() < 0.5 ? d : -d, T = "Points symétriques par rapport à l'origine", D = 'Sur un axe gradué d\'origine $O$';
if (f < 4) return fin(T, -a, `${D}, le point $A$ a pour abscisse $${N(a)}$.\nLe point $A'$ est le symétrique de $A$ par rapport à l'origine $O$.\n**Quelle est l'abscisse du point $A'$ ?**`,
'Place $A$ sur un axe. Son symétrique est de l\'autre côté de $O$, à la même distance.', 'Les deux points ont la même distance à zéro. De quel côté de l\'origine se trouve $A\'$ ?',
`$A$ et $A'$ sont à la même distance de $O$, de part et d'autre. Leurs abscisses sont opposées.\nL'abscisse de $A'$ est $${N(-a)}$.`,
[[a, 'C\'est l\'abscisse de $A$. Son symétrique est de l\'autre côté de l\'origine.'], [0, 'C\'est l\'abscisse de l\'origine $O$, le milieu de $[AA\']$.'], [2 * a, 'La distance de $A$ à $A\'$ est le double de $OA$. On cherche une abscisse : à quelle distance de $O$ est $A\'$ ?'], [-2 * a, 'La distance de $A$ à $A\'$ est le double de $OA$. On cherche une abscisse : à quelle distance de $O$ est $A\'$ ?']]);
if (f < 6) return fin(T, 2 * d, `${D}, le point $A$ a pour abscisse $${N(a)}$.\nLe point $A'$ est le symétrique de $A$ par rapport à l'origine $O$.\n**Quelle est la distance entre $A$ et $A'$ ?**`,
'Fais un dessin : pour aller de $A$ à $A\'$, on passe par $O$.', 'Trouve d\'abord l\'abscisse de $A\'$. Compte ensuite les unités de $A$ jusqu\'à $O$, puis de $O$ jusqu\'à $A\'$.',
`$OA = ${N(d)}$ et $OA' = ${N(d)}$. Le point $O$ est entre $A$ et $A'$.\nDonc $AA' = ${N(d)} + ${N(d)} = ${N(2 * d)}$.`,
[[d, 'C\'est la distance de $A$ à l\'origine. Il faut continuer jusqu\'à $A\'$, de l\'autre côté.'], [0, 'Tu as trouvé $0$ : les deux points seraient au même endroit. Place-les sur un axe.'], [-2 * d, 'Une distance n\'est jamais négative : elle mesure un écart entre deux points.'], [-d, 'Une distance n\'est jamais négative. Fais aussi un dessin avec $A$, $O$ et $A\'$.']]);
const g = a < 0;
return fin(T, a, `${D}, les points $A$ et $A'$ sont symétriques par rapport à $O$. La distance entre $A$ et $A'$ est $${N(2 * d)}$.\nLe point $A$ est à ${g ? 'gauche' : 'droite'} de $O$, du côté des nombres ${g ? 'négatifs' : 'positifs'}.\n**Quelle est l'abscisse du point $A$ ?**`,
'L\'origine $O$ est le milieu du segment $[AA\']$.', 'Cherche la distance $OA$. Regarde ensuite de quel côté de $O$ se trouve $A$.',
`$O$ est le milieu de $[AA']$, donc $OA = ${N(2 * d)} \\div 2 = ${N(d)}$.\nLe point $A$ est à ${g ? 'gauche' : 'droite'} de $O$ : son abscisse est $${N(a)}$.`,
[[-a, 'Relis de quel côté de l\'origine se trouve $A$.'], [2 * d, 'C\'est la distance entre $A$ et $A\'$. Où se trouve $O$ sur ce segment ?'], [-2 * d, 'Tu as pris toute la distance entre $A$ et $A\'$. Où se trouve $O$ sur ce segment ?']]);
} else {
const xA = this.randInt(-5, -1);
const dist = this.randInt(3, 8);
const xB = xA + dist;
return {
chapterId: '5G1',
tier: 1,
title: "Distance entre deux points sur une droite graduée",
statement: `Sur un axe gradué, le point $A$ a pour abscisse $x_A = ${xA}$ et le point $B$ a pour abscisse $x_B = ${xB}$.\n**Quelle est la distance $AB$ ?**`,
type: "exact",
answer: String(dist),
hint1: "Place les deux points sur une droite graduée. De quel côté de zéro se trouve chacun ?",
solution: `$$AB = x_B - x_A = ${xB} - (${xA}) = ${xB} + ${Math.abs(xA)} = ${dist}$$`
};
}
} else if (t === 2) {
const subType = this.randChoice(['read_ord', 'read_abs', 'axis_position']);
if (subType === 'read_ord') {
const x = this.randInt(-7, 7, [0]);
const y = this.randInt(-7, 7, [0, x, -x]);
return {
chapterId: '5G1',
tier: 2,
title: "Lecture d'ordonnée dans un repère",
statement: `Dans un repère orthogonal, le point $M$ a pour coordonnées $(${x} ; ${y})$.\n**Quelle est l'ordonnée de ce point ?**`,
type: "exact",
answer: String(y),
hint1: "Dans les coordonnées $(x ; y)$, $x$ est l'abscisse (axe horizontal) et $y$ est l'ordonnée (axe vertical).",
solution: `Le point $M(${x} ; ${y})$ a pour ordonnée $y = ${y}$.`
};
} else if (subType === 'read_abs') {
const x = this.randInt(-7, 7, [0]);
const y = this.randInt(-7, 7, [0, x, -x]);
return {
chapterId: '5G1',
tier: 2,
title: "Lecture d'abscisse dans un repère",
statement: `Dans un repère orthogonal, le point $P$ a pour coordonnées $(${x} ; ${y})$.\n**Quelle est l'abscisse de ce point ?**`,
type: "exact",
answer: String(x),
hint1: "Dans les coordonnées $(x ; y)$, $x$ est l'abscisse et $y$ est l'ordonnée.",
solution: `Le point $P(${x} ; ${y})$ a pour abscisse $x = ${x}$.`
};
} else {
const isAbscisse = Math.random() > 0.5;
const val = this.randInt(2, 8) * (Math.random() > 0.5 ? 1 : -1);
const cas = Math.random(), hors = cas < 0.3, origine = !hors && cas < 0.4;
const pt = hors ? `(${val} ; ${this.randInt(-7, 7, [0, val])})` : origine ? '(0 ; 0)' : isAbscisse ? `(${val} ; 0)` : `(0 ; ${val})`;
const correctAxis = isAbscisse ? "abscisses" : "ordonnées";
const otherAxis = isAbscisse ? "ordonnées" : "abscisses";
const opts = this.shuffle([`Axe des ${correctAxis}`, `Axe des ${otherAxis}`, "Sur aucun axe", "Sur les deux axes"]);
const bon = hors ? "Sur aucun axe" : origine ? "Sur les deux axes" : `Axe des ${correctAxis}`;
return {
chapterId: '5G1',
tier: 2,
title: "Position d'un point sur les axes",
statement: `Dans un repère, le point $K$ a pour coordonnées $${pt}$.\n**Sur quel axe ce point se situe-t-il ?**`,
type: "mcq",
options: opts,
answer: bon,
correctIndex: opts.indexOf(bon),
hint1: "Un point est sur l'axe horizontal si son ordonnée est nulle, et sur l'axe vertical si son abscisse est nulle.",
solution: hors ? `Aucune des deux coordonnées de $K${pt}$ n'est nulle : ce point n'est **sur aucun axe**.` : origine ? `Les deux coordonnées de $K(0 ; 0)$ sont nulles : c'est l'origine du repère, qui est **sur les deux axes**.` : `Le point $K${pt}$ a son ${isAbscisse ? 'ordonnée' : 'abscisse'} égale à zéro : il est situé sur l'**axe des ${correctAxis}**.`
};
}
} else if (t === 3) {
const subType = this.randChoice(['sym_oy', 'sym_ox', 'sym_orig']);
const x = this.randInt(-7, 7, [-1, 0, 1]);
let y;
do {
y = this.randInt(-7, 7, [-1, 0, 1]);
} while (Math.abs(y) === Math.abs(x));
if (subType === 'sym_oy') {
return {
chapterId: '5G1',
tier: 3,
title: "Symétrie par rapport à l'axe des ordonnées",
statement: `Dans un repère, le point $A$ a pour coordonnées $(${x} ; ${y})$.\n**Quelles sont les coordonnées de son symétrique par rapport à l'axe des ordonnées (Oy) ?**`,
type: "mcq",
options: [
`(${-x} ; ${y})`,
`(${x} ; ${-y})`,
`(${-x} ; ${-y})`,
`(${y} ; ${x})`
],
correctIndex: 0,
hint1: "L'ordonnée reste identique, l'abscisse change de signe : $(-x ; y)$.",
solution: `La symétrie axiale par rapport à $(Oy)$ transforme $(x ; y)$ en $(-x ; y)$, soit $(${-x} ; ${y})$.`
};
} else if (subType === 'sym_ox') {
return {
chapterId: '5G1',
tier: 3,
title: "Symétrie par rapport à l'axe des abscisses",
statement: `Dans un repère, le point $A$ a pour coordonnées $(${x} ; ${y})$.\n**Quelles sont les coordonnées de son symétrique par rapport à l'axe des abscisses (Ox) ?**`,
type: "mcq",
options: [
`(${x} ; ${-y})`,
`(${-x} ; ${y})`,
`(${-x} ; ${-y})`,
`(${-y} ; ${-x})`
],
correctIndex: 0,
hint1: "L'abscisse reste identique, l'ordonnée change de signe : $(x ; -y)$.",
solution: `La symétrie axiale par rapport à $(Ox)$ transforme $(x ; y)$ en $(x ; -y)$, soit $(${x} ; ${-y})$.`
};
} else {
return {
chapterId: '5G1',
tier: 3,
title: "Symétrie centrale par rapport à l'origine",
statement: `Dans un repère, le point $A$ a pour coordonnées $(${x} ; ${y})$.\n**Quelles sont les coordonnées de son symétrique par rapport à l'origine $O(0;0)$ ?**`,
type: "mcq",
options: [
`(${-x} ; ${-y})`,
`(${-x} ; ${y})`,
`(${x} ; ${-y})`,
`(${y} ; ${x})`
],
correctIndex: 0,
hint1: "La symétrie centrale par rapport à l'origine transforme $(x ; y)$ en $(-x ; -y)$.",
solution: `La symétrie par rapport à l'origine transforme $(x ; y)$ en $(-x ; -y)$, soit $(${-x} ; ${-y})$.`
};
}
} else {
const xA = this.randInt(-5, 4, [0]) * 2;
const xB = this.randInt(5, 9) * 2;
const xM = (xA + xB) / 2;
return {
chapterId: '5G1',
tier: 4,
title: "Défi : Abscisse du milieu d'un segment",
statement: `Sur une droite graduée, $A$ a pour abscisse $x_A = ${xA}$ et $B$ a pour abscisse $x_B = ${xB}$.\n**Quelle est l'abscisse du milieu $M$ du segment $[AB]$ ?**`,
type: "exact",
answer: String(xM),
hint1: "Formule du milieu : $x_M = \\frac{x_A + x_B}{2}$.",
solution: `$$x_M = \\frac{${xA} + ${xB}}{2} = \\frac{${xA + xB}}{2} = ${xM}$$`
};
}
},
_h5_cfg5G1() {
const AX = "**Droite graduée** : chaque point est repéré par son **abscisse** ; la distance entre deux points d'abscisses $a$ et $b$ est égale à la plus grande abscisse moins la plus petite.";
const CO = "**Repère du plan** : un point $M$ est repéré par ses coordonnées $(x ; y)$ : d'abord l'**abscisse** (lue sur l'axe horizontal), puis l'**ordonnée** (lue sur l'axe vertical).";
return {
old: [2, 2, 1, 1],
h1: [
[/Distance entre deux points/, "Calcule la différence entre la plus grande abscisse et la plus petite."],
[/Distance à zéro/, "La distance entre l'origine et le point se lit sans tenir compte du signe de l'abscisse."],
[/symétriques par rapport à l'origine/, "Deux points symétriques par rapport à l'origine sont à la même distance de l'origine, de part et d'autre."],
[/ordonnée/, "Dans le couple $(x ; y)$, l'ordonnée est le second nombre."],
[/abscisse dans un repère/, "Dans le couple $(x ; y)$, l'abscisse est le premier nombre."],
[/Position d'un point/, "Regarde lequel des deux nombres du couple est nul."],
[/axe des ordonnées/, "Par la symétrie d'axe vertical, le point reste à la même hauteur et change de côté."],
[/Symétrie centrale par rapport à l'origine/, "Par la symétrie de centre l'origine, le point passe « de l'autre côté » de l'origine, horizontalement et verticalement."],
[/axe des abscisses/, "Par la symétrie d'axe horizontal, le point reste à la même distance horizontale et passe de l'autre côté de l'axe."],
[/milieu/, "Le milieu est à égale distance des deux points : calcule la moitié de la longueur du segment, ou utilise la moyenne des abscisses."]
],
h2: [
[/droite|axe gradué|Distance|milieu/, AX],
[/Symétrie|axe des/, "**Symétries dans un repère** : par rapport à l'axe des abscisses, $(x ; y)$ devient $(x ; -y)$ ; par rapport à l'axe des ordonnées, $(-x ; y)$ ; par rapport à l'origine, $(-x ; -y)$."]
],
h2def: [AX, CO, CO, AX],
f: {
1: ['axis_read', 'coord_read1'],
2: ['coord_read', 'point_from_coord', 'axis_dec'],
3: ['deplacement', 'rectangle_sommet', 'distance_horizontale'],
4: ['rectangle_aire', 'para_sommet', 'axe_graduation']
}
};
},
_h5_gen5G1(t, fam) {
const R = (a, b, ex) => this.randInt(a, b, ex), N = x => this._h5_n(x);
const CO = "**Repère du plan** : un point $M$ est repéré par ses coordonnées $(x ; y)$ : d'abord l'**abscisse** (axe horizontal), puis l'**ordonnée** (axe vertical).";
const AX = "**Droite graduée** : l'abscisse d'un point est le nombre relatif qui lui correspond ; à droite de l'origine les positifs, à gauche les négatifs.";
const nz = (m) => { let v; do { v = R(-m, m); } while (v === 0); return v; };
if (fam === 'axis_read' || fam === 'axis_dec') {
const dec = fam === 'axis_dec', step = dec ? this.randChoice([0.1, 0.2, 0.5]) : this.randChoice([1, 2]);
const start = dec ? +(R(-14, 5) * step).toFixed(1) : -R(3, 6) * step, n = 10;
let i; do { i = R(1, n - 1); } while (i === 2 || i === 0);
const val = +(start + i * step).toFixed(2);
return this._h5_q({
title: dec ? 'Lire une abscisse décimale' : 'Lire une abscisse sur une droite graduée',
statement: `**Quelle est l'abscisse du point $M$ ?**\n${this._h5_axis(start, step, n, [0, 2], [{ name: 'M', i }])}`,
answer: this._h5_a(val),
hint1: 'Calcule d\'abord la valeur d\'une graduation grâce aux deux nombres écrits, puis avance graduation par graduation jusqu\'au point M.',
hint2: AX + ' Le pas de graduation est l\'écart entre deux graduations consécutives.',
solution: `**Étape 1** : de $${N(start)}$ à $${N(+(start + 2 * step).toFixed(2))}$, on avance de deux graduations : une graduation vaut $${N(step)}$.\n**Étape 2** : $M$ est à $${i}$ graduation${i > 1 ? 's' : ''} de $${N(start)}$ : $${N(start)} + ${i} \\times ${N(step)} = ${N(val)}$.\n**Conclusion** : l'abscisse de $M$ est $${N(val)}$.`,
_v: { k: '5G1.axis', start, step, i }
});
}
if (fam === 'coord_read1' || fam === 'coord_read') {
let x, y;
if (fam === 'coord_read1') { const onAxis = Math.random() < 0.3; x = onAxis && Math.random() < 0.5 ? 0 : R(1, 5); y = onAxis && x !== 0 ? 0 : R(1, 5, [x]); }
else { x = nz(5); y = R(-5, 5, [0, x, -x]); if (x > 0 && y > 0) x = -x; }
return this._h5_q({
title: fam === 'coord_read1' ? 'Lire des coordonnées (positives)' : 'Lire des coordonnées (relatifs)',
statement: `**Quelles sont les coordonnées du point $P$ ?** (sous la forme $(x;y)$)\n${this._h5_grid(5, [{ name: 'P', x, y }])}`,
answer: `(${x};${y})`,
hint1: fam === 'coord_read1' ? 'Pars de l\'origine : compte les carreaux vers la droite (abscisse), puis vers le haut (ordonnée).' : 'Projette le point sur chacun des axes ; à gauche de l\'origine ou en dessous, le nombre lu est négatif.',
hint2: CO,
solution: `**Étape 1** : abscisse : $${x}$.\n**Étape 2** : ordonnée : $${y}$.\n**Conclusion** : $P(${x} ; ${y})$.`,
_v: { k: '5G1.coord', x, y }
});
}
if (fam === 'point_from_coord') {
let x, y; do { x = nz(5); y = nz(5); } while (Math.abs(x) === Math.abs(y));
const cand = [[x, y], [y, x], [-x, y], [x, -y]], names = this.shuffle(['M', 'N', 'R', 'S']);
return this._h5_mcq({
title: 'Placer un point de coordonnées données',
statement: `On veut placer le point $K(${x} ; ${y})$. **Lequel des points de la figure est placé correctement ?**\n${this._h5_grid(5, cand.map((c, i) => ({ name: names[i], x: c[0], y: c[1] })))}`,
hint1: "Pour placer un point, on part de l'origine : on se déplace horizontalement de l'abscisse, puis verticalement de l'ordonnée.",
hint2: CO + ' Une abscisse négative : vers la gauche ; une ordonnée négative : vers le bas.',
solution: `On part de l'origine, on va ${x > 0 ? 'à droite' : 'à gauche'} de $${Math.abs(x)}$ puis ${y > 0 ? 'en haut' : 'en bas'} de $${Math.abs(y)}$ : on arrive en $${names[0]}$.\n**Conclusion** : le point bien placé est $${names[0]}$ (les autres correspondent aux erreurs classiques : coordonnées inversées, signe oublié).`,
_v: { k: '5G1.pt', x, y, pts: cand.map((c, i) => ({ n: names[i], x: c[0], y: c[1] })) }
}, names[0], names.slice(1));
}
if (fam === 'deplacement') {
const x = R(-6, 6), y = R(-6, 6), dx = nz(6), dy = R(-6, 6, [0, dx, -dx]);
return this._h5_q({
title: 'Déplacement dans un repère',
statement: `Le point $A$ a pour coordonnées $(${x} ; ${y})$. On le déplace de $${Math.abs(dx)}$ unité${Math.abs(dx) > 1 ? 's' : ''} vers la ${dx > 0 ? 'droite' : 'gauche'}, puis de $${Math.abs(dy)}$ unité${Math.abs(dy) > 1 ? 's' : ''} vers le ${dy > 0 ? 'haut' : 'bas'} : on obtient le point $B$.\n**Quelles sont les coordonnées de $B$ ?** (sous la forme $(x;y)$)`,
answer: `(${x + dx};${y + dy})`,
hint1: "Un déplacement horizontal ne change que l'abscisse ; un déplacement vertical ne change que l'ordonnée.",
hint2: "Aller vers la droite (ou le haut) revient à **ajouter** ; vers la gauche (ou le bas), à **soustraire**.",
solution: `**Étape 1** : abscisse : $${this._h5_p(x)} ${dx > 0 ? '+' : '-'} ${Math.abs(dx)} = ${x + dx}$.\n**Étape 2** : ordonnée : $${this._h5_p(y)} ${dy > 0 ? '+' : '-'} ${Math.abs(dy)} = ${y + dy}$.\n**Conclusion** : $B(${x + dx} ; ${y + dy})$.`,
_v: { k: '5G1.dep', x, y, dx, dy }
});
}
if (fam === 'rectangle_sommet') {
const x1 = R(-5, 0), x2 = x1 + R(2, 6), y1 = R(-5, 0), y2 = y1 + R(2, 5);
return this._h5_q({
title: "Quatrième sommet d'un rectangle",
statement: `Dans un repère, $ABCD$ est un rectangle dont les côtés sont parallèles aux axes, avec $A(${x1} ; ${y1})$, $B(${x2} ; ${y1})$ et $C(${x2} ; ${y2})$.\n**Quelles sont les coordonnées de $D$ ?** (sous la forme $(x;y)$)`,
answer: `(${x1};${y2})`,
hint1: 'Fais un schéma : $D$ est sur la même verticale que $A$ et sur la même horizontale que $C$.',
hint2: "Deux points situés sur une même droite verticale ont la même **abscisse** ; sur une même droite horizontale, la même **ordonnée**.",
solution: `**Étape 1** : $[AD]$ est vertical, donc $D$ a la même abscisse que $A$ : $${x1}$.\n**Étape 2** : $[DC]$ est horizontal, donc $D$ a la même ordonnée que $C$ : $${y2}$.\n**Conclusion** : $D(${x1} ; ${y2})$.`,
_v: { k: '5G1.rect', x1, y2 }
});
}
if (fam === 'distance_horizontale') {
const y = R(-5, 5), x1 = R(-9, -1), x2 = R(1, 9), vert = Math.random() < 0.5;
const A = vert ? `(${y} ; ${x1})` : `(${x1} ; ${y})`, B = vert ? `(${y} ; ${x2})` : `(${x2} ; ${y})`;
return this._h5_q({
title: 'Longueur d\'un segment parallèle à un axe',
statement: `Dans un repère orthonormé (unité : 1 cm), on donne $A${A}$ et $B${B}$.\n**Quelle est la longueur $AB$ (en cm) ?**`,
answer: String(x2 - x1),
hint1: `Les points ont la même ${vert ? 'abscisse' : 'ordonnée'} : le segment est ${vert ? 'vertical' : 'horizontal'}. Compare les ${vert ? 'ordonnées' : 'abscisses'}.`,
hint2: "La distance entre deux nombres relatifs $a$ et $b$ (avec $a < b$) se calcule par $b - a$ ; soustraire un négatif revient à ajouter son opposé.",
solution: `**Étape 1** : le segment $[AB]$ est ${vert ? 'vertical' : 'horizontal'}.\n**Étape 2** : $AB = ${x2} - ${this._h5_p(x1)} = ${x2} + ${-x1} = ${x2 - x1}$.\n**Conclusion** : $AB = ${x2 - x1}$ cm.`,
_v: { k: '5G1.dist', x1, x2 }
});
}
if (fam === 'rectangle_aire') {
const x1 = R(-6, -1), x2 = R(1, 6), y1 = R(-5, -1), y2 = R(1, 5);
return this._h5_q({
title: "Défi : aire d'un rectangle dans un repère",
statement: `Dans un repère orthonormé (unité : 1 cm), on considère le rectangle de sommets $E(${x1} ; ${y1})$, $F(${x2} ; ${y1})$, $G(${x2} ; ${y2})$ et $H(${x1} ; ${y2})$.\n**Quelle est son aire (en cm²) ?**`,
answer: String((x2 - x1) * (y2 - y1)),
hint1: 'Calcule la longueur du côté horizontal $[EF]$ (avec les abscisses) et celle du côté vertical $[FG]$ (avec les ordonnées).',
hint2: "**Aire du rectangle** : $\\mathcal{A} = L \\times \\ell$. La distance entre deux nombres relatifs est la différence entre le plus grand et le plus petit.",
solution: `**Étape 1** : $EF = ${x2} - ${this._h5_p(x1)} = ${x2 - x1}$ cm.\n**Étape 2** : $FG = ${y2} - ${this._h5_p(y1)} = ${y2 - y1}$ cm.\n**Étape 3** : $\\mathcal{A} = ${x2 - x1} \\times ${y2 - y1} = ${(x2 - x1) * (y2 - y1)}$.\n**Conclusion** : l'aire est $${(x2 - x1) * (y2 - y1)}$ cm².`,
_v: { k: '5G1.aire', x1, x2, y1, y2 }
});
}
if (fam === 'para_sommet') {
const A = [R(-5, 0), R(-5, 0)], u = [R(2, 5), R(-1, 1)], v = [R(-1, 2), R(2, 5)];
const B = [A[0] + u[0], A[1] + u[1]], D = [A[0] + v[0], A[1] + v[1]], C = [B[0] + v[0], B[1] + v[1]];
return this._h5_q({
title: "Défi : quatrième sommet d'un parallélogramme",
statement: `Dans un repère, on donne $A(${A[0]} ; ${A[1]})$, $B(${B[0]} ; ${B[1]})$ et $C(${C[0]} ; ${C[1]})$.\n**Quelles sont les coordonnées du point $D$ tel que $ABCD$ soit un parallélogramme ?** (sous la forme $(x;y)$)`,
answer: `(${D[0]};${D[1]})`,
hint1: 'Regarde de combien on se déplace (horizontalement et verticalement) pour aller de $B$ à $A$ ; le même déplacement mène de $C$ à $D$.',
hint2: "Dans un parallélogramme $ABCD$, les côtés $[BC]$ et $[AD]$ sont parallèles et de même longueur : le déplacement qui mène de $B$ à $C$ mène aussi de $A$ à $D$.",
solution: `**Étape 1** : de $B$ à $C$ : ${v[0] === 0 ? 'aucun déplacement horizontal' : `$${v[0] > 0 ? '+' : ''}${v[0]}$ horizontalement`}, $${v[1] > 0 ? '+' : ''}${v[1]}$ verticalement.\n**Étape 2** : même déplacement depuis $A$ : $(${A[0]} + ${this._h5_p(v[0])} ; ${A[1]} + ${this._h5_p(v[1])})$.\n**Conclusion** : $D(${D[0]} ; ${D[1]})$.`,
_v: { k: '5G1.para', A, B, C }
});
}
const a = R(-20, 0), k = R(4, 8), st = this.randChoice([0.5, 2, 3, 5]), b = a + k * st, j = R(1, k - 1);
return this._h5_q({
title: 'Défi : retrouver le pas d\'une graduation',
statement: `Sur une droite graduée régulièrement, le point $A$ a pour abscisse $${N(a)}$ et le point $B$ a pour abscisse $${N(b)}$. Entre $A$ et $B$, il y a $${k}$ intervalles égaux.\nLe point $C$ est situé à $${j}$ graduation${j > 1 ? 's' : ''} à droite de $A$. **Quelle est l'abscisse de $C$ ?**`,
answer: this._h5_a(a + j * st),
hint1: 'Calcule la distance $AB$, puis divise-la par le nombre d\'intervalles pour obtenir le pas.',
hint2: AX + " Pas $= \\dfrac{AB}{\\text{nombre d'intervalles}}$.",
solution: `**Étape 1** : $AB = ${N(b)} - ${this._h5_p(a)} = ${N(b - a)}$.\n**Étape 2** : pas $= ${N(b - a)} \\div ${k} = ${N(st)}$.\n**Étape 3** : $x_C = ${N(a)} + ${j} \\times ${N(st)} = ${N(a + j * st)}$.\n**Conclusion** : l'abscisse de $C$ est $${N(a + j * st)}$.`,
_v: { k: '5G1.grad', a, b, n: k, j }
});
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_5G1() {
const k = rnd(1, 3), a = rnd(2, 9), b = k === 1 ? a + rnd(1, 6) : rnd(2, 9, [a]), g = Math.max(a, b), p = Math.min(a, b);
const zero = [{ t: `La distance de $A$ à zéro est $${k === 1 ? -a : a}$.`, c: `OA = ${k === 1 ? -a : a}` }, { t: `La distance de $B$ à zéro est $${b}$.`, c: `OB = ${b}` }];
return {
type: 'relations', sujet: 'distance sur une droite graduée', intro: `Sur une droite graduée, $A$ a pour abscisse $-${a}$ et $B$ a pour abscisse $${b}$. ${nom()} calcule la distance $AB$.`, fausse: k, v: { AB: a + b, OA: a, OB: b },
lignes: k === 2 ? [`$AB = ${b} - (-${a})$`, `$AB = ${g} - ${p}$`, `$AB = ${g - p}$`] : zero.concat({ t: k === 1 ? `Donc $AB = -${a} + ${b} = ${b - a}$.` : `Donc $AB = ${g} - ${p} = ${g - p}$.`, c: `AB = ${k === 1 ? b - a : g - p}` }),
pourquoi: ['Une distance n\'est jamais négative : elle dit de combien d\'unités $A$ est éloigné de zéro.', `Soustraire $-${a}$ revient à ajouter $${a}$. Et zéro est entre $A$ et $B$ : les deux distances à zéro s'ajoutent.`, 'Zéro est entre $A$ et $B$ : les deux distances à zéro s\'ajoutent.'][k - 1],
correction: `$AB = ${b} + ${a} = ${a + b}$.`,
demande: 'Quelle est la distance $AB$ ?', reponse: a + b, cible: 'AB',
indice: 'Trace la droite graduée et compte les unités de $A$ à $B$.', indice2: 'De quel côté de zéro se trouve chaque point ?'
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
const par = G.atelier.par;
const plus = G.atelier.plus;
const pl = G.atelier.pl;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const point = G.atelierFigures.point;
const fleche = G.atelierFigures.fleche;
const cercle = G.atelierFigures.cercle;
const droite = G.atelierFigures.droite;
const repere = G.atelierFigures.repere;
const va = Math.abs, net = (x) => Math.round(x * 1000) / 1000;
const cpl = (x, y) => `(${rep(x)};${rep(y)})`, co = (x, y) => `(${nb(x)} ; ${nb(y)})`;
const COUPLE = '\n\n*Écrire la réponse sous la forme (x;y).*';
const chemin = (x, y, mot) => [[x, 'la droite', 'la gauche'], [y, 'le haut', 'le bas']].filter(([v]) => v).map(([v, p, m]) => `${va(v)}${mot ? ` ${pl(va(v), mot, 'carreaux')}` : ''} vers ${v > 0 ? p : m}`).join(' et ') || 'sur place';
const vers = (v, p, m) => `$${va(v)}$ ${pl(va(v), 'unité')} vers ${v > 0 ? p : m}`;
const LG = ['la droite', 'la gauche'], HB = ['le haut', 'le bas'];
const quadrille = ({ x: [x0, x1], y: [y0, y1], ux, uy, P, nom }) => {
const u = Math.min(29, 280 / (x1 - x0)), X = (i) => (i - x0) * u, Y = (j) => (y1 - j) * u; let s = '';
for (let i = x0; i <= x1; i++) s += L(X(i), 0, X(i), Y(y0), { c: C.gris, w: 0.5 });
for (let j = y0; j <= y1; j++) s += L(0, Y(j), X(x1), Y(j), { c: C.gris, w: 0.5 });
s += fleche([-4, Y(0)], [X(x1) + 13, Y(0)], { w: 1.6 }) + fleche([X(0), Y(y0) + 4], [X(0), -13], { w: 1.6 }) + T(X(0) - 8, Y(0) + 16, '0', { t: 12, c: C.gris, h: 1 });
for (let i = x0; i <= x1; i++) if (i && i % 2 === 0) s += T(X(i), Y(0) + 16, txt(net(i * ux)), { t: 12, c: C.gris, h: 1 });
for (let j = y0; j <= y1; j++) if (j && j % 2 === 0) s += T(X(0) - 7, Y(j) + 4, txt(net(j * uy)), { t: 12, a: 'end', c: C.gris, h: 1 });
s += point([X(P[0]), Y(P[1])], C.rouge) + T(X(P[0]) + (P[0] > 0 ? 11 : -11), Y(P[1]) + (P[1] > 0 ? -8 : 17), nom, { c: C.rouge, g: 700, h: 1 });
return fig(`Repère sur quadrillage. Un nombre est écrit tous les deux carreaux : à droite de 0, on lit ${txt(net(2 * ux))} au deuxième carreau ; au-dessus de 0, on lit ${txt(net(2 * uy))} au deuxième carreau. Point ${nom}, à partir de l'origine : ${chemin(P[0], P[1], 'carreau')}.`, s);
};
const couples = (s) => [...String(s).matchAll(/\(\s*(-?[\d{},]+)\s*;\s*(-?[\d{},]+)\s*\)/g)].map((m) => [m[1], m[2]].map((v) => Number(v.replace(/[{}]/g, '').replace(',', '.'))));
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_5G1(q, o) {
if (q.fautes && q._v && q._v.f) return [];
const s = String(q.statement), P = couples(s), lu = (re) => { const m = s.match(re); return m ? Number(m[1].replace(/[{}]/g, '').replace(',', '.')) : NaN; };
const SENS = 'Tu as les bonnes distances aux axes, mais pas les bons signes. À gauche de l\'origine, l\'abscisse est négative ; en dessous, c\'est l\'ordonnée.';
switch (q.title) {
case 'Lire une abscisse sur une droite graduée': case 'Lire une abscisse décimale': {
const [a, b] = [...s.matchAll(/>([-−]?\d+(?:[.,]\d+)?)<\/text>/g)].map((m) => Number(m[1].replace('−', '-').replace(',', '.'))), v = Number(String(q.answer).replace(',', '.')), pas = (b - a) / 2, i = Math.round((v - a) / pas);
if (!Number.isFinite(i)) return [];
return [
{ a: [a, b].filter((n) => net(n - v)).map((n) => rep(n)), m: 'C\'est un nombre déjà écrit sur la droite, et $M$ n\'est pas dessus. Combien vaut une graduation entre les deux nombres écrits ?' },
...(net(pas) === 1 ? [] : [{ a: rep(net(a + i)), m: 'Tu as avancé de $1$ à chaque graduation. Calcule d\'abord ce que vaut une graduation, avec les deux nombres écrits.' }]),
...(net(2 * pas) === 1 ? [] : [{ a: rep(net(a + 2 * i * pas)), m: 'Tu as pris l\'écart entre les deux nombres écrits comme valeur d\'une graduation. Compte les intervalles qui les séparent.' }]),
{ a: String(i), m: 'C\'est un nombre de graduations. Il reste à le convertir, en partant du nombre écrit.' }
];
}
case 'Lire des coordonnées (positives)': case 'Lire des coordonnées (relatifs)': {
const [[x, y] = []] = couples(String(q.answer));
if (x === undefined) return [];
return [{ a: cpl(y, x), m: 'Tu as échangé les deux nombres. L\'abscisse, lue sur l\'axe horizontal, s\'écrit en premier.' },
...(x && y ? [{ a: [cpl(-x, y), cpl(x, -y), cpl(-x, -y)], m: SENS }] : [])];
}
case 'Distance à zéro sur un axe gradué': case 'Abscisse sur une droite graduée':
return [{ a: String(-q.answer), m: 'Tu as donné un nombre négatif. Une distance se compte en unités : elle n\'est jamais négative.' }];
case 'Distance entre deux points sur une droite graduée': {
const a = lu(/x_A = (-?\d+)/), b = lu(/x_B = (-?\d+)/);
return [{ a: String(a - b), m: 'Tu as soustrait dans l\'autre sens. C\'est la plus grande abscisse moins la plus petite : une distance n\'est jamais négative.' },
a < 0 && b > 0 ? { a: String(va(va(b) - va(a))), m: 'Tu as soustrait les deux distances à zéro. Place les points : de quel côté de zéro se trouve chacun ?' }
: { a: String(va(a) + va(b)), m: 'Tu as ajouté les deux distances à zéro. Place les points : sont-ils de part et d\'autre de zéro ?' }].filter((f) => f.a !== '0' || a + b === 0);
}
case 'Points symétriques par rapport à l\'origine': {
const a = lu(/x_A = (-?\d+)/);
return [{ a: String(a), m: 'C\'est l\'abscisse de $A$. Son symétrique est de l\'autre côté de l\'origine, à la même distance.' }, { a: '0', m: 'C\'est l\'abscisse de l\'origine $O$, le milieu de $[AA\']$.' },
{ a: [String(2 * a), String(-2 * a)], m: 'La distance de $A$ à $A\'$ est le double de $OA$. On cherche l\'abscisse de $A\'$ : à quelle distance de $O$ est-il ?' }];
}
case 'Placer un point de coordonnées données': {
const [[x, y] = []] = P, pts = {};
for (const [, k, t] of s.replace(/ ;/g, ';').matchAll(/point ([^\s,]+), ([^;."]*)/g)) { const n = (re) => { const m = t.match(re); return m ? Number(m[1]) : 0; }; pts[k] = [n(/(\d+) vers la droite/) - n(/(\d+) vers la gauche/), n(/(\d+) vers le haut/) - n(/(\d+) vers le bas/)]; }
return q.options.filter((t, i) => i !== q.correctIndex).map((t) => {
const p = pts[t.replace(/[$\s]/g, '')]; if (!p) return null;
if (p[0] === y && p[1] === x) return { a: t, m: `Tu as échangé les coordonnées. Le premier nombre, $${x}$, se lit sur l'axe horizontal.` };
return { a: t, m: p[0] === x ? `L'abscisse est bonne. L'ordonnée est $${y}$ : faut-il monter ou descendre ?` : p[1] === y ? `L'ordonnée est bonne. L'abscisse est $${x}$ : faut-il aller à droite ou à gauche ?` : `Pars de l'origine : l'abscisse est $${x}$, l'ordonnée est $${y}$.` };
}).filter(Boolean);
}
case 'Lecture d\'ordonnée dans un repère': case 'Lecture d\'abscisse dans un repère': case 'Lecture de coordonnées dans le plan': {
const [[x, y] = []] = P, ab = /d'abscisse/.test(q.title);
return [{ a: String(ab ? y : x), m: ab ? 'C\'est l\'ordonnée. L\'abscisse est le premier nombre du couple, lu sur l\'axe horizontal.' : 'C\'est l\'abscisse. L\'ordonnée est le deuxième nombre du couple, lu sur l\'axe vertical.' },
{ a: String(ab ? -x : -y), m: 'C\'est le bon nombre du couple, mais pas le bon signe : recopie-le tel qu\'il est écrit.' }];
}
case 'Position d\'un point sur les axes':
return [
{ a: /des abscisses/, m: 'Un point de l\'axe des abscisses n\'est ni au-dessus ni en dessous : son ordonnée est nulle. Est-ce le cas ici ?' },
{ a: /des ordonnées/, m: 'Un point de l\'axe des ordonnées n\'est ni à droite ni à gauche : son abscisse est nulle. Est-ce le cas ici ?' },
{ a: /aucun/, m: 'Un point est sur un axe dès que l\'une de ses coordonnées est nulle. Relis le couple.' },
{ a: /origine|deux/, m: 'Seule l\'origine est sur les deux axes : ses deux coordonnées sont nulles.' }];
case 'Trouver l\'erreur : distance sur une droite graduée':
return [{ a: ['1', '2', '3', '4'].filter((k) => k !== String(q.answer)), m: 'Refais le calcul ligne par ligne, puis compare. Une ligne qui suit bien la précédente n\'est pas la première ligne fausse.' }];
case 'Corriger l\'erreur : distance sur une droite graduée': {
const n = [...s.matchAll(/= (-?\d+)\$/g)].map((m) => m[1]).pop();
return n ? [{ a: n, m: 'C\'est le résultat du travail proposé, qui contient une erreur. Compte les unités de $A$ à $B$ sur une droite graduée.' }] : [];
}
case 'Déplacement dans un repère': {
const [[x, y] = []] = P, [[u, v] = []] = couples(String(q.answer)), h = u - x, w = v - y;
return [{ a: cpl(x - h, y - w), m: 'Tu as fait les deux déplacements dans l\'autre sens. Vers la droite ou vers le haut, on ajoute.' },
{ a: cpl(x + w, y + h), m: 'Tu as échangé les deux déplacements. Un déplacement horizontal change l\'abscisse, un déplacement vertical change l\'ordonnée.' },
{ a: [cpl(x - h, v), cpl(u, y - w)], m: 'L\'une des deux coordonnées a changé dans le mauvais sens. Vers la droite ou vers le haut, on ajoute ; vers la gauche ou vers le bas, on soustrait.' },
{ a: cpl(h, w), m: 'Ce couple décrit le déplacement. Il faut l\'ajouter aux coordonnées de $A$.' }];
}
case 'Longueur d\'un segment parallèle à un axe': {
const [[a, b] = [], [c, d] = []] = P, [m, n] = a === c ? [b, d] : [a, c];
return [{ a: String(m - n), m: 'Tu as soustrait dans l\'autre sens : une longueur n\'est jamais négative.' },
...(m * n < 0 ? [{ a: String(va(va(m) - va(n))), m: 'Tu as soustrait les deux distances à zéro. Les deux points sont-ils du même côté de zéro ?' }] : [])];
}
case 'Quatrième sommet d\'un rectangle': {
const [A, B, D] = P;
return [{ a: [cpl(...A), cpl(...B), cpl(...D)], m: 'Ce point est déjà un sommet donné. Fais un schéma, puis cherche le quatrième.' },
{ a: cpl(D[1], A[0]), m: 'Tu as échangé l\'abscisse et l\'ordonnée. Vérifie ton point sur un schéma.' }];
}
case 'Symétrie par rapport à l\'axe des ordonnées': case 'Symétrie par rapport à l\'axe des abscisses': case 'Symétrie centrale par rapport à l\'origine': case 'Symétrie par rapport aux axes': {
const [[x, y] = []] = P, but = /centrale/.test(q.title) ? 'O' : /l'axe des ordonnées/.test(s) ? 'V' : 'H';
const M = { H: 'C\'est le symétrique par rapport à l\'axe des abscisses : le point est passé de l\'autre côté de l\'axe horizontal. Relis l\'axe demandé.', V: 'C\'est le symétrique par rapport à l\'axe des ordonnées : le point est passé de l\'autre côté de l\'axe vertical. Relis la symétrie demandée.', O: 'C\'est le symétrique par rapport à l\'origine : les deux signes ont changé. Relis la symétrie demandée.' };
return q.options.filter((t, i) => i !== q.correctIndex).map((t) => {
const [[u, v] = []] = couples(t.replace(/\$/g, '')); if (u === undefined) return null;
const k = u === x && v === -y ? 'H' : u === -x && v === y ? 'V' : u === -x && v === -y ? 'O' : '';
return { a: t, m: k && k !== but ? M[k] : 'Tu as échangé l\'abscisse et l\'ordonnée. Dans ces symétries, chaque nombre garde sa place ; seuls des signes changent.' };
}).filter(Boolean);
}
case 'Défi : aire d\'un rectangle dans un repère': {
const [E, F, K] = P, w = F[0] - E[0], h = K[1] - F[1], w2 = va(va(F[0]) - va(E[0])), h2 = va(va(K[1]) - va(F[1]));
return [{ a: String(2 * (w + h)), m: 'C\'est le périmètre du rectangle. L\'aire est le produit de la longueur par la largeur.' },
{ a: String(w + h), m: 'Tu as additionné les deux côtés. L\'aire est leur produit.' },
...(w2 * h2 ? [{ a: String(w2 * h2), m: 'Tes longueurs sont trop petites. Quand deux nombres sont de part et d\'autre de zéro, leurs distances à zéro s\'ajoutent.' }] : [])];
}
case 'Défi : retrouver le pas d\'une graduation': {
const a = lu(/point \$A\$ a pour abscisse \$(-?[\d{},]+)\$/), b = lu(/point \$B\$ a pour abscisse \$(-?[\d{},]+)\$/), n = lu(/il y a \$(\d+)\$ intervalles/), c = Number(String(q.answer).replace(',', '.')), p = (b - a) / n, j = Math.round((c - a) / p);
if (!Number.isFinite(j)) return [];
return [{ a: rep(net(a + j)), m: 'Tu as avancé de $1$ à chaque graduation. Calcule d\'abord la valeur d\'une graduation.' },
{ a: rep(net(b - a)), m: 'C\'est la distance $AB$. Il reste à trouver la valeur d\'une graduation, puis à avancer à partir de $A$.' },
{ a: rep(net(p)), m: 'C\'est la valeur d\'une graduation. Il reste à avancer à partir de $A$.' },
...(j === 1 ? [] : [{ a: rep(net(j * p)), m: 'C\'est la distance de $A$ à $C$. Il reste à partir de l\'abscisse de $A$.' }])];
}
case 'Défi : quatrième sommet d\'un parallélogramme': {
const [A, B, D] = P;
return [{ a: [cpl(B[0] + D[0] - A[0], B[1] + D[1] - A[1]), cpl(A[0] + B[0] - D[0], A[1] + B[1] - D[1])], m: 'Avec ce point, on obtient un parallélogramme, mais ses sommets ne se suivent pas dans l\'ordre $A$, $B$, $C$, $D$. Fais un schéma.' }];
}
case 'Défi : Abscisse du milieu d\'un segment': {
const a = lu(/x_A = (-?\d+)/), b = lu(/x_B = (-?\d+)/);
return [{ a: String((b - a) / 2), m: 'C\'est la moitié de la distance $AB$. Il reste à avancer de cette longueur à partir de $A$.' }, { a: String(a + b), m: 'Tu as additionné les deux abscisses. Pour une moyenne, il reste à diviser par $2$.' }, { a: String(b - a), m: 'C\'est la distance $AB$. Le milieu est à la moitié de cette distance de $A$.' }];
}
case 'Défi : Milieu d\'un segment': {
const [A, B] = P;
return [{ a: String((A[1] + B[1]) / 2), m: 'C\'est l\'ordonnée du milieu. On demande son abscisse.' }, { a: String((B[0] - A[0]) / 2), m: 'C\'est la moitié de l\'écart entre les abscisses. Il reste à avancer de cette longueur à partir de $A$.' }, { a: String(A[0] + B[0]), m: 'Tu as additionné les deux abscisses. Pour une moyenne, il reste à diviser par $2$.' }];
}
default: return [];
}
},
familles_5G1() {
return {
1: [
() => {
const p = pick([0.5, 2, 5, 10, 20, 25, 50]), k = cherche(() => rnd(2, 8), (v) => ![p - 1, p, p + 1].includes(v) && v * p !== 1), m = pick([-2, -1, 0]), e = net(k * p), N = [m, m + 1, m + 2].map((i) => net(i * e));
return exo({
title: 'Trouver la valeur d\'une graduation', skill: 'Calculer le pas d\'une droite graduée',
statement: `Sur cette droite, trois nombres sont écrits.${droite({ min: N[0], max: N[2], pas: e, sous: k, dit: `Droite graduée. Les nombres écrits sont ${N.map(txt).join(' ; ')}. Entre deux nombres écrits qui se suivent, il y a ${k} intervalles égaux.` })}De combien avance-t-on quand on passe d'un trait au trait suivant ?`, answer: rep(p),
hint1: 'Choisis deux nombres écrits qui se suivent. Combien d\'intervalles y a-t-il entre eux ?', hint2: `De $${nb(N[1])}$ à $${nb(N[2])}$, l'écart est $${nb(e)}$. Divise-le par le nombre d'intervalles.`,
solution: `De $${nb(N[1])}$ à $${nb(N[2])}$, l'écart est $${nb(e)}$. Il est partagé en $${k}$ intervalles égaux.\n\n$${nb(e)} \\div ${k} = ${nb(p)}$ : on avance de $${nb(p)}$ à chaque trait.`,
fautes: [{ a: rep(e), m: 'C\'est l\'écart entre deux nombres écrits. Il y a plusieurs intervalles entre eux : partage cet écart.' }, { a: '1', m: 'Une graduation ne vaut pas toujours $1$. Compte de trait en trait : retombes-tu sur le nombre écrit ?' },
...(k > 2 ? [{ a: rep(e, k - 1), m: 'Tu as compté les petits traits. Compte les intervalles, c\'est-à-dire les espaces entre les traits.' }] : []),
{ a: rep(e, k + 1), m: 'Tu as compté un trait de trop. Compte les espaces entre deux nombres écrits, et non les traits.' }, { a: String(k), m: 'C\'est le nombre d\'intervalles entre deux nombres écrits. Combien vaut chacun ?' }]
});
},
() => {
const [p, e, bas, haut] = pick([[2, 10, -20, 30], [2, 10, -20, 30], [5, 20, -40, 40]]), t = p * cherche(() => rnd(bas / p + 1, haut / p - 1), (i) => i * p % e !== 0), u = 5.4 * 50 / (haut - bas), Y = (v) => (haut - v) * u, base = Math.floor(t / e) * e, j = (t - base) / p, i = e / p - j;
const lieu = t < -10 ? pick(['dans un congélateur', 'au sommet d\'une montagne, en hiver']) : t < 0 ? pick(['dans un village de montagne, un matin d\'hiver', 'dans la vallée, une nuit de gel']) : t < 12 ? pick(['dans une cave', 'dans un réfrigérateur mal réglé']) : t < 30 ? pick(['dans une salle de classe', 'dans une serre']) : 'dans une voiture au soleil';
let s = rect(-8, -10, 16, Y(bas) + 12, { w: 1.6 }) + cercle(0, Y(bas) + 12, 14, { fond: C.rouge, f: 1, w: 1.6 }) + rect(-4, Y(t), 8, Y(bas) + 4 - Y(t), { fond: C.rouge, f: 1, w: 0 });
for (let v = bas; v <= haut; v += p) { const g = v % e === 0; s += L(12, Y(v), g ? 27 : 20, Y(v), { w: g ? 2 : 1.3 }); if (g) s += T(34, Y(v) + 5, txt(v), { a: 'start', t: 13 }); }
s += T(52, -14, '°C', { t: 13, c: C.gris });
return exo({
title: 'Lire un thermomètre', skill: 'Lire une abscisse sur un axe vertical',
statement: `Ce thermomètre est placé ${lieu}.${fig(`Thermomètre vertical gradué en degrés Celsius. Un nombre est écrit tous les ${e} degrés, de ${txt(bas)} à ${txt(haut)}. Entre deux nombres écrits, il y a ${e / p} intervalles égaux. Le liquide rouge s'arrête ${j} ${pl(j, 'graduation')} au-dessus de ${txt(base)}.`, s)}Quelle température indique-t-il, en °C ?`, answer: String(t),
hint1: 'De combien de degrés avance-t-on d\'un trait au suivant ?', hint2: `Une graduation vaut $${p}$ °C. Pars du nombre écrit juste en dessous du niveau, puis monte.`,
solution: `Entre deux nombres écrits, l'écart est $${e}$ °C, partagé en $${e / p}$ intervalles : une graduation vaut $${p}$ °C.\n\nLe niveau est $${j}$ ${pl(j, 'graduation')} au-dessus de $${base}$ : $${base} + ${j} \\times ${p} = ${t}$.\n\nIl fait $${t}$ °C.`,
fautes: [{ a: String(-t), m: 'Le nombre est bon, mais pas son signe. Regarde de quel côté de $0$ s\'arrête le liquide.' }, { a: String(base + j), m: `Tu as compté $1$ degré par graduation. Combien y a-t-il d'intervalles entre deux nombres écrits ?` },
...(t < 0 ? [{ a: String(base - j * p), m: `Tu es parti de $${base}$, mais dans le mauvais sens. Vers le haut, la température augmente.` }, { a: String(base + e - i), m: `Tu as compté $1$ degré par graduation, à partir de $${base + e}$. Combien vaut une graduation ?` }] : []),
{ a: [String(base), String(base + e)], m: 'C\'est un nombre écrit près du niveau. Compte aussi les petites graduations.' }]
});
},
() => {
const N = tire([['la gare', 'gare'], ['le puits', 'puits'], ['le pont', 'pont'], ['la tour', 'tour'], ['le moulin', 'moulin'], ['la grotte', 'grotte'], ['le phare', 'phare'], ['le musée', 'musée'], ['le parc', 'parc'], ['l\'école', 'école'], ['le port', 'port']], 5);
const [x, y] = cherche(() => [rnd(1, 6), rnd(1, 6)], ([a, b]) => va(a - b) > 1), libre = (l) => l.every((A, i) => l.slice(i + 1).every((B) => va(A[0] - B[0]) + va(A[1] - B[1]) > 2 && (A[1] !== B[1] || va(A[0] - B[0]) > 2) && (va(A[1] - B[1]) > 1 || va(A[0] - B[0]) > 2)));
const Q = cherche(() => [[x, y], [y, x], [x, rnd(0, 6)], [rnd(0, 7), y], [rnd(0, 7), rnd(0, 6)]], libre);
const ou = Q.map(([a, b], i) => `Ce lieu a pour coordonnées $${co(a, b)}$. ${['', 'Tu as échangé les deux nombres : le premier se lit sur l\'axe horizontal.', 'Son abscisse est bonne, vérifie son ordonnée sur l\'axe vertical.', 'Son ordonnée est bonne, vérifie son abscisse sur l\'axe horizontal.', ''][i]}`);
return qcm({
title: 'Trouver un lieu sur un plan', skill: 'Repérer un point grâce à ses coordonnées',
statement: `Voici le plan d'un village.${repere({ x: [0, 8], y: [0, 7], norme: true, pasX: 1, pasY: 1, points: Q.map(([a, b], i) => [a, b, N[i][1], [C.bleu, C.rouge, C.vert, C.violet, C.orange][i]]).sort((a, b) => a[2].localeCompare(b[2])).map((p, i) => [p[0], p[1], p[2], [C.bleu, C.rouge, C.vert, C.violet, C.orange][i]]), dit: `Plan muni d'un repère gradué de 1 en 1. À partir de l'origine : ${melange(Q.map(([a, b], i) => `${N[i][1]}, ${chemin(a, b)}`)).join(' ; ')}.` })}Quel lieu a pour coordonnées $${co(x, y)}$ ?`,
bon: N[0][0], faux: [1, 2, 3].map((i) => [N[i][0], ou[i]]),
hint1: 'Le premier nombre est l\'abscisse. Sur quel axe se lit-elle ?', hint2: `Pars de l'origine et avance de $${x}$ vers la droite. Combien faut-il monter ensuite ?`,
solution: `On part de l'origine. On avance de $${x}$ vers la droite, puis on monte de $${y}$ : on trouve **${N[0][0]}**.\n\nÀ l'emplacement $${co(y, x)}$, il y a **${N[1][0]}** : l'ordre des coordonnées compte.`
});
}
],
2: [
() => {
const h = pick([true, false]), a = rnd(-6, 3), k = rnd(0, 3), c = cherche(() => rnd(-5, 5), (v) => v !== a + k && v !== 0), R = (t) => (h ? [t, c] : [c, t]), bout = k === 0 || k === 3, raté = k === 0 ? a + 4 : a - 1;
const vu = melange([0, 1, 2, 3].filter((i) => i !== k).map((i) => R(a + i))), but = R(a + k), D = h ? 'horizontale' : 'verticale', sortie = bout ? R(raté) : null, autres = bout ? [] : [R(a - 1), R(a + 4)], bas = R(a - 1), haut = R(a + 4);
return exo({
title: 'Bataille navale : le point manquant', skill: 'Utiliser des points de même abscisse ou de même ordonnée',
statement: `Dans ce jeu, un bateau occupe **quatre points voisins**, alignés sur une ligne horizontale ou verticale du quadrillage. Leurs coordonnées sont des nombres entiers.\n\nTrois points sont déjà touchés :\n$$${vu.map((p) => co(...p)).join(' \\quad ')}$$\n${bout ? `Le tir $${co(...sortie)}$ est tombé dans l'eau.\n\n` : ''}Quelles sont les coordonnées du quatrième point ?${COUPLE}`, answer: cpl(...but),
hint1: 'Compare les trois points touchés : quelle coordonnée ne change pas ?', hint2: `Les points ont la même ${h ? 'ordonnée' : 'abscisse'} : le bateau est sur une ligne ${D}. Range les autres coordonnées dans l'ordre croissant.`,
solution: `Les trois points ont la même ${h ? 'ordonnée' : 'abscisse'}, $${c}$ : le bateau est sur une ligne ${D}.\n\n${bout ? `Les ${h ? 'abscisses' : 'ordonnées'} touchées sont $${[0, 1, 2, 3].filter((i) => i !== k).map((i) => a + i).join('$, $')}$. Le bateau continue d'un côté ou de l'autre : avec $${raté}$, c'est l'eau, donc c'est $${a + k}$.` : `Les ${h ? 'abscisses' : 'ordonnées'} touchées sont $${[0, 1, 2, 3].filter((i) => i !== k).map((i) => a + i).join('$, $')}$ : il manque $${a + k}$ entre elles.`}${repere({ x: [Math.min(0, bas[0]) - 1, Math.max(0, haut[0]) + 1], y: [Math.min(0, bas[1]) - 1, Math.max(0, haut[1]) + 1], norme: true, l: h ? 230 : 25 * (va(c) + 2), pasX: 1, pasY: 1, points: vu.map((p) => [...p, '', C.bleu]).concat([[...but, '', C.rouge]]), dit: `Les trois points touchés, en bleu, et le quatrième point, en rouge, forment une ligne ${D}.` })}Le quatrième point est $${co(...but)}$.`,
fautes: [{ a: cpl(but[1], but[0]), m: 'Tu as échangé les deux coordonnées. Compare avec les points touchés : quelle place occupe le nombre qui ne change pas ?' },
...(bout ? [{ a: cpl(...sortie), m: 'Ce tir est tombé dans l\'eau : le bateau n\'occupe pas ce point.' }] : [{ a: autres.map((p) => cpl(...p)), m: 'Avec ce point, il reste un trou : les quatre points du bateau doivent être voisins.' }]),
{ a: vu.map((p) => cpl(...p)), m: 'Ce point est déjà touché. Cherche le quatrième.' }]
});
},
() => {
const [ux, uy] = cherche(() => [pick([0.5, 1, 2, 5, 10, 20]), pick([0.5, 2, 5, 10, 25])], ([a, b]) => a !== b), [i, j] = cherche(() => [rnd(-4, 4, [0]), rnd(-3, 3, [0])], ([a, b]) => (a % 2 || ux !== 1) && b % 2 && a * ux !== b * uy), x = net(i * ux), y = net(j * uy), nom = pick(['A', 'M', 'P', 'R', 'S']);
return exo({
title: 'Lire dans un repère quand un carreau ne vaut pas 1', skill: 'Lire des coordonnées en tenant compte des graduations',
statement: `Lire les nombres écrits sur chaque axe, puis donner les coordonnées du point $${nom}$.${quadrille({ x: [-5, 5], y: [-4, 4], ux, uy, P: [i, j], nom })}${COUPLE.trim()}`, answer: cpl(x, y),
hint1: 'Combien vaut un carreau sur l\'axe horizontal ? Et sur l\'axe vertical ?', hint2: `Sur l'axe horizontal, deux carreaux valent $${nb(net(2 * ux))}$. Sur l'axe vertical, deux carreaux valent $${nb(net(2 * uy))}$.`,
solution: `Axe horizontal : $${nb(net(2 * ux))} \\div 2 = ${nb(ux)}$, donc un carreau vaut $${nb(ux)}$. Le point est à $${va(i)}$ ${pl(va(i), 'carreau', 'carreaux')} vers la ${i > 0 ? 'droite' : 'gauche'} : son abscisse est $${nb(x)}$.\n\nAxe vertical : $${nb(net(2 * uy))} \\div 2 = ${nb(uy)}$, donc un carreau vaut $${nb(uy)}$. Le point est à $${va(j)}$ ${pl(va(j), 'carreau', 'carreaux')} vers le ${j > 0 ? 'haut' : 'bas'} : son ordonnée est $${nb(y)}$.\n\nOn écrit $${nom}${co(x, y)}$.`,
fautes: [{ a: cpl(i, j), m: 'Tu as compté les carreaux. Lis les nombres écrits sur chaque axe : combien vaut un carreau ?' }, { a: cpl(y, x), m: 'Tu as échangé les deux nombres. L\'abscisse, lue sur l\'axe horizontal, s\'écrit en premier.' },
{ a: (ux === 1 ? [] : [cpl(net(i * ux), net(j * ux))]).concat(cpl(net(i * uy), net(j * uy))), m: 'Tu as utilisé la même graduation sur les deux axes. Ici, un carreau n\'a pas la même valeur en largeur et en hauteur.' },
{ a: [cpl(-x, y), cpl(x, -y), cpl(-x, -y)], m: 'Les graduations sont bien lues, mais il y a une erreur de signe. À gauche ou en dessous de l\'origine, les nombres sont négatifs.' }]
});
},
() => {
const z = () => rnd(1, 7) * pick([-1, 1]), vrai = () => pick([true, false]), REG = (x, y) => `en ${y > 0 ? 'haut' : 'bas'} à ${x > 0 ? 'droite' : 'gauche'}`;
const F = [
() => { const [x, y] = cherche(() => [z(), z()], ([a, b]) => a * b < 0 && a !== -b), v = vrai(); return { t: `Le point $${co(x, y)}$ est ${v ? REG(x, y) : REG(-x, -y)} de l'origine.`, v, p: `l'abscisse est ${x > 0 ? 'positive' : 'négative'} et l'ordonnée est ${y > 0 ? 'positive' : 'négative'} : le point est ${REG(x, y)}` }; },
() => { const x = z(), ab = pick([true, false]), v = vrai(), w = v ? ab : !ab; return { t: `Le point $${ab ? co(x, 0) : co(0, x)}$ est sur l'axe des ${w ? 'abscisses' : 'ordonnées'}.`, v, p: `son ${ab ? 'ordonnée' : 'abscisse'} est nulle : il est sur l'axe des ${ab ? 'abscisses' : 'ordonnées'}` }; },
() => { const [x, y, y2] = cherche(() => [z(), z(), z()], ([a, b, c]) => new Set([a, b, c]).size === 3), h = pick([true, false]), v = vrai(), w = v ? h : !h; return { t: `Les points $${h ? co(y, x) : co(x, y)}$ et $${h ? co(y2, x) : co(x, y2)}$ sont sur une même droite ${w ? 'horizontale' : 'verticale'}.`, v, p: `ils ont la même ${h ? 'ordonnée' : 'abscisse'} : la droite est ${h ? 'horizontale' : 'verticale'}` }; },
() => { const [a, b, c, d] = cherche(() => [z(), z(), z(), z()], ([x, y, u, w]) => x < u && y > w && y !== x), v = vrai(), [A, B] = v ? [[a, b], [c, d]] : [[c, d], [a, b]]; return { t: `Le point $${co(...A)}$ est plus à gauche que le point $${co(...B)}$.`, v, p: `on compare les abscisses : $${a} < ${c}$` }; },
() => { const [a, b, c, d] = cherche(() => [z(), z(), z(), z()], ([x, y, u, w]) => y > w && x < u && w < 0), v = vrai(), [A, B] = v ? [[a, b], [c, d]] : [[c, d], [a, b]]; return { t: `Le point $${co(...A)}$ est plus haut que le point $${co(...B)}$.`, v, p: `on compare les ordonnées : $${b} > ${d}$` }; }
];
const choix = cherche(() => tire(F, 4).map((f) => f()), (l) => l.some((x) => x.v) && l.some((x) => !x.v));
return multi({
titre: 'Vrai ou faux sur la position des points', competence: 'Interpréter les coordonnées d\'un point',
sujet: 'On travaille dans un repère orthogonal, sans figure.', propositions: choix.map((x) => ({ ...x, p: `${x.p[0].toUpperCase()}${x.p.slice(1)}.` })),
indice: 'Fais un croquis rapide des deux axes et place chaque point.', indice2: 'L\'abscisse dit « à gauche ou à droite ». L\'ordonnée dit « en haut ou en bas ».'
});
}
],
3: [
() => {
const d10 = (m) => 10 * rnd(1, m) * pick([-1, 1]), AX = { x: 0, y: 1 };
const joue = (ops, dep, o = {}) => { const p = dep.slice(); for (const [t, k, v, n] of ops) { if (t === '+') p[AX[k]] += v; else if (t === '=') p[AX[k]] = o.mettre ? p[AX[k]] + v : v; else p[AX[k]] += v * (o.une ? 1 : n); } return p; };
const { dep, ops, fin, m1, m2 } = cherche(() => {
const k = pick(['x', 'y']), k2 = k === 'x' ? 'y' : 'x', D = [d10(9), d10(7)], suite = [['+', k, d10(6)], ['=', pick([k2, k2, k]), d10(8)]], l = (Math.random() < 0.5 ? suite : suite.reverse()).concat([['r', pick([k, k2]), 10 * rnd(1, 3) * pick([-1, 1]), rnd(3, 5)]]);
return { dep: D, ops: l, fin: joue(l, D), m3: joue(l, D, { mettre: 1, une: 1 }), m1: joue(l, D, { mettre: 1 }), m2: joue(l, D, { une: 1 }) };
}, ({ fin: f, m1: a, m2: b, m3: e }) => String(f) !== String(e) && f[0] !== f[1] && f.every((v) => va(v) <= 170) && String(f) !== String(a) && String(f) !== String(b) && String(a) !== String(b));
const dit = ([t, k, v]) => (t === '=' ? `mettre ${k} à ${v}` : `ajouter ${v} à ${k}`);
const etat = (() => { let p = dep.slice(); return ops.map((q) => { const [t, k, v, n] = q; p = joue([q], p); return `- ${t === 'r' ? `${n} fois « ${dit(q)} » : $${k}$ ${v > 0 ? 'augmente' : 'diminue'} de $${n} \\times ${va(v)} = ${n * va(v)}$, donc on est en` : `« ${dit(q)} » : on est en`} $${co(...p)}$.`; }).join('\n'); })();
return exo({
title: 'Suivre un programme de déplacement', skill: 'Exécuter un programme qui déplace un lutin',
statement: `Voici un programme, comme dans Scratch. $x$ est l'abscisse du lutin et $y$ son ordonnée.\n\n${programme([`aller à x: ${dep[0]} y: ${dep[1]}`, ...ops.flatMap((q) => (q[0] === 'r' ? [`répéter ${q[3]} fois`, `    ${dit(q)}`] : [dit(q)]))])}\n\nQuelles sont les coordonnées du lutin à la fin ?${COUPLE}`, answer: cpl(...fin),
hint1: 'Note les coordonnées du lutin après chaque instruction. « Ajouter » et « mettre » n\'ont pas le même effet.', hint2: `Après l'instruction « ${dit(ops[0])} », le lutin est en $${co(...joue(ops.slice(0, 1), dep))}$.`,
solution: `On suit le lutin, instruction par instruction. Il commence en $${co(...dep)}$.\n\n${etat}\n\nÀ la fin, le lutin est en $${co(...fin)}$.`,
fautes: [{ a: cpl(...m1), m: '« Mettre $x$ à $30$ » n\'ajoute rien : l\'ancienne valeur est remplacée par la nouvelle.'.replace('$x$ à $30$', `$${ops.find((q) => q[0] === '=')[1]}$ à $${ops.find((q) => q[0] === '=')[2]}$`) }, { a: cpl(...m2), m: 'Tu n\'as fait la boucle qu\'une fois. L\'instruction en retrait est répétée.' },
{ a: cpl(fin[1], fin[0]), m: 'Tu as échangé les deux coordonnées : $x$ s\'écrit en premier.' }, { a: cpl(...joue(ops, dep, { mettre: 1, une: 1 })), m: '« Mettre » remplace la valeur, et la boucle se répète plusieurs fois. Reprends pas à pas.' }]
});
},
() => {
const [x, y, a, b] = cherche(() => [rnd(-7, 7), rnd(-7, 7), rnd(-8, 8, [0]), rnd(-8, 8, [0])], ([u, v, h, w]) => u !== v && h !== w && h !== -w && va(u + h) < 12 && va(v + w) < 12 && u - v !== w - h && u && v), p = prenom(), [X, Y] = [x + a, y + b];
const S = pick([`Dans un jeu vidéo, ${p.nom} déplace son personnage de ${vers(a, ...LG)}, puis de ${vers(b, ...HB)}. Le personnage arrive au point $${co(X, Y)}$.`, `Vu de dessus, un terrain est muni d'un repère. ${p.nom} fait avancer un robot de ${vers(a, ...LG)}, puis de ${vers(b, ...HB)}. Le robot s'arrête au point $${co(X, Y)}$.`]);
return exo({
title: 'Retrouver le point de départ', skill: 'Inverser un déplacement dans un repère',
statement: `${S}\n\nQuelles étaient les coordonnées du point de départ ?${COUPLE}`, answer: cpl(x, y),
hint1: 'Imagine le film à l\'envers : quels déplacements faut-il faire pour revenir au départ ?', hint2: `À partir de l'arrivée, on va de ${vers(-a, ...LG)}, puis de ${vers(-b, ...HB)}.`,
solution: `On part de l'arrivée, $${co(X, Y)}$, et on fait les déplacements contraires.\n\nAbscisse : $${X} ${plus(-a)} = ${x}$. Ordonnée : $${Y} ${plus(-b)} = ${y}$.\n\nLe point de départ est $${co(x, y)}$. On vérifie : $${x} ${plus(a)} = ${X}$ et $${y} ${plus(b)} = ${Y}$.`,
fautes: [{ a: cpl(X + a, Y + b), m: 'Tu as continué le déplacement à partir de l\'arrivée. Pour revenir au départ, fais les déplacements contraires.' }, { a: cpl(y, x), m: 'Tu as échangé les deux coordonnées. Un déplacement horizontal change l\'abscisse, le premier nombre.' },
{ a: cpl(X - b, Y - a), m: 'Tu as échangé les deux déplacements. « Droite » et « gauche » concernent l\'abscisse, « haut » et « bas » concernent l\'ordonnée.' }, { a: [cpl(X + a, y), cpl(x, Y + b)], m: 'L\'un des deux déplacements n\'a pas été inversé. Refais le trajet à partir de ton point : où arrives-tu ?' }, { a: cpl(X, Y), m: 'C\'est le point d\'arrivée. On cherche le point de départ.' }]
});
},
() => {
const pgcd = (a, b) => (b ? pgcd(b, a % b) : va(a)), g = pick([4, 5, 6, 10, 15, 20, 25, 50]), M = cherche(() => [rnd(-9, -1), rnd(1, 9), rnd(-9, 12, [0])], (l) => new Set(l.map(va)).size === 3 && !l.map(va).includes(1) && l.reduce(pgcd) === 1), N = melange(M.map((m) => m * g));
const petits = g === 5 ? [1] : [2, 3, 4, 5, 10, 12, 20, 25].filter((d) => d < g && g % d === 0), grands = [2, 3, 4].map((k) => k * g), rate = (d) => N.find((n) => n % d);
const F = cherche(() => { const n = pick([1, 2]); return tire(petits, Math.min(n, petits.length)).concat(tire(grands, 3)); }, (l) => l.length >= 3).slice(0, 3);
return qcm({
title: 'Choisir la valeur d\'une graduation', skill: 'Graduer une droite adaptée à des nombres',
statement: `On veut placer sur une droite graduée les points d'abscisses $${nb(N[0])}$, $${nb(N[1])}$ et $${nb(N[2])}$. Le nombre $0$ est sur une graduation, et chaque point doit tomber **exactement** sur une graduation.\n\nPour tracer le moins de graduations possible, combien doit valoir une graduation ?`,
bon: `$${g}$`, faux: F.map((d) => [`$${d}$`, d < g ? `Avec $${d}$, chaque point tombe bien sur une graduation. Mais on peut prendre une valeur plus grande, et tracer moins de traits.` : `Compte de $${d}$ en $${d}$ à partir de $0$ : on ne tombe pas sur $${nb(rate(d))}$.`]),
hint1: 'Pour chaque valeur proposée, compte de graduation en graduation à partir de $0$. Tombes-tu sur les trois nombres ?', hint2: 'Garde les valeurs qui conviennent aux trois nombres, puis choisis la plus grande.',
solution: `Avec une graduation de $${g}$ :\n${N.map((n) => `- $${nb(n)}$ est à $${va(n)} \\div ${g} = ${va(n) / g}$ graduations de $0$`).join(' ;\n')}.\n\nLes trois points tombent sur une graduation. ${F.some((d) => d < g) ? 'Les valeurs plus petites qui conviennent demandent plus de traits.' : 'Avec les autres valeurs, un point au moins tombe entre deux graduations.'}\n\nUne graduation doit valoir $${g}$.`
});
}
],
4: [
() => {
const { L: l, I, T: but } = cherche(() => {
const [a, b] = tire([1, 2, 3, 4, 5, 6], 2), S = [[a, b], [-a, b], [a, -b], [-a, -b], [b, a], [-b, a], [b, -a], [-b, -a], [a, 0], [-a, 0], [0, b], [0, -b]], K = melange(tire(S.slice(0, 8), 4).concat(tire(S.slice(8), 2))), lim = rnd(-3, 3), lim2 = rnd(-3, 3), R = pick(['sous', 'sur']);
const D = [
[`Il est à $${b}$ ${pl(b, 'unité')} de l'axe des abscisses.`, (p) => va(p[1]) === b], [`Il est à $${a}$ ${pl(a, 'unité')} de l'axe des ordonnées.`, (p) => va(p[0]) === a], ['Il n\'est sur aucun axe.', (p) => p[0] && p[1]],
['Il est à gauche de l\'axe des ordonnées.', (p) => p[0] < 0], ['Il est au-dessus de l\'axe des abscisses.', (p) => p[1] > 0], ['Il est en dessous de l\'axe des abscisses.', (p) => p[1] < 0], ['Il est à droite de l\'axe des ordonnées.', (p) => p[0] > 0],
['Ses deux coordonnées ont le même signe et ne sont pas nulles.', (p) => p[0] * p[1] > 0], ['Ses deux coordonnées sont de signes contraires.', (p) => p[0] * p[1] < 0],
[`Il est plus haut que le point $${co(lim2, lim)}$.`, (p) => p[1] > lim], [`Il est plus à droite que le point $${co(lim, lim2)}$.`, (p) => p[0] > lim]
];
const but = pick(K), I0 = tire(D.filter(([, f]) => f(but)), 3), V = K.filter((p) => I0.every(([, f]) => f(p)));
return { L: K, I: I0, T: V.length === 1 ? V[0] : null };
}, ({ L: k, I: i, T: t }) => t && i.length === 3 && i.every((x, n) => k.filter((p) => i.every(([, f], m) => m === n || f(p))).length > 1));
const rang = (p) => I.findIndex(([, f]) => !f(p)), et = (k) => (k.length === 1 ? `le point $${co(...k[0])}$` : `les points ${k.map((p) => `$${co(...p)}$`).join(', ').replace(/, (?=[^,]*$)/, ' et ')}`);
let reste = l; const pas = I.map(([, f], i) => { reste = reste.filter(f); return `- Avec l'indice ${i + 1}, il reste ${et(reste)}.`; }).join('\n');
return exo({
title: 'Le trésor et les trois indices', skill: 'Raisonner sur les coordonnées de plusieurs points',
statement: `Dans un repère, le trésor est caché sous l'un de ces six points :\n\n$$${l.slice(0, 3).map((p) => co(...p)).join(' \\quad ')}$$\n$$${l.slice(3).map((p) => co(...p)).join(' \\quad ')}$$\n\n${I.map(([t], i) => `- Indice ${i + 1} : ${t}`).join('\n')}\n\nQuelles sont les coordonnées du trésor ?${COUPLE}`, answer: cpl(...but),
hint1: 'Prends un indice à la fois et élimine les points qui ne conviennent pas. Un croquis aide beaucoup.', hint2: `Avec l'indice 1, il reste ${et(l.filter(I[0][1]))}.`,
solution: `On élimine des points, un indice après l'autre.\n\n${pas}\n\nLe trésor est au point $${co(...but)}$.`,
fautes: l.filter((p) => p !== but).map((p) => ({ a: cpl(...p), m: `Place ce point sur un croquis et relis l'indice ${rang(p) + 1} : il ne convient pas.` }))
});
},
() => {
const [a, b] = cherche(() => [rnd(1, 3), rnd(-2, 2, [0])], ([u, v]) => u !== v && u !== -v), [x, y] = cherche(() => [rnd(-3, 2), rnd(-2, 2)], ([u, v]) => u !== v && u * b !== v * a), n = pick([10, 15, 20, 21, 25, 30, 31, 40, 41, 50]), Q = [0, 1, 2, 3].map((k) => [x + k * a, y + k * b]), F = [x + (n - 1) * a, y + (n - 1) * b];
return exo({
title: 'Une suite de points qui avance', skill: 'Généraliser un déplacement répété',
statement: `On place des points en répétant toujours le même déplacement. Voici les quatre premiers.${repere({ x: [Math.min(0, x) - 1, Math.max(0, Q[3][0]) + 1], y: [Math.min(0, ...Q.map((p) => p[1])) - 1, Math.max(0, ...Q.map((p) => p[1])) + 1], norme: true, pasX: 1, pasY: 1, points: Q.map((p, i) => [...p, `P${'₁₂₃₄'[i]}`, C.rouge]), dit: `Repère gradué de 1 en 1. Le point P1, à partir de l'origine : ${chemin(x, y)}. Pour passer d'un point au suivant : ${chemin(a, b)}.` })}Quelles sont les coordonnées du point $P_{${n}}$ ?${COUPLE}`, answer: cpl(...F),
hint1: 'Quel déplacement fait passer d\'un point au suivant ? Et combien de fois faut-il le répéter à partir de $P_1$ ?', hint2: `D'un point au suivant, on va de ${vers(a, ...LG)} et de ${vers(b, ...HB)}. De $P_1$ à $P_4$, on le fait $3$ fois.`,
solution: `On lit $P_1${co(x, y)}$. D'un point au suivant, l'abscisse augmente de $${a}$ et l'ordonnée ${b > 0 ? 'augmente' : 'diminue'} de $${va(b)}$.\n\nDe $P_1$ à $P_{${n}}$, il y a $${n} - 1 = ${n - 1}$ déplacements.\n\nAbscisse : $${x} + ${n - 1} \\times ${a} = ${F[0]}$.\n\nOrdonnée : $${y} ${b > 0 ? '+' : '-'} ${n - 1} \\times ${va(b)} = ${F[1]}$.\n\nOn obtient $P_{${n}}${co(...F)}$.`,
fautes: [{ a: cpl(x + n * a, y + n * b), m: `Tu as compté un déplacement de trop. De $P_1$ à $P_4$, combien de déplacements y a-t-il ?` }, { a: [cpl(n * a, n * b), cpl((n - 1) * a, (n - 1) * b)], m: 'Tu as oublié le point de départ : on ne part pas de l\'origine, mais de $P_1$.' }, ...(n * x === F[0] ? [] : [{ a: cpl(n * x, n * y), m: `Tu as multiplié les coordonnées de $P_1$. Cherche plutôt ce qu'on ajoute d'un point au suivant.` }]),
{ a: cpl(F[1], F[0]), m: 'Tu as échangé les deux coordonnées. Vérifie avec $P_1$ : quelle est son abscisse ?' }, { a: cpl(F[0], y - (n - 1) * b), m: 'L\'ordonnée varie dans l\'autre sens. Regarde la figure : les points montent-ils ou descendent-ils ?' }]
});
},
() => {
const [x, y, w, h] = cherche(() => [rnd(-7, -1), rnd(-7, -1), rnd(3, 11), rnd(3, 9)], ([a, b, u, v]) => u !== v && a + u > 0 && b + v > 0), bord = Math.random() < 0.6, n = bord ? (w + 1) * (h + 1) : (w - 1) * (h - 1), X = x + w, Y = y + h, coin = Math.random() < 0.5 ? [[x, y], [X, Y]] : [[x, Y], [X, y]];
const [d, D] = bord ? [1, 'compris'] : [-1, 'non compris'];
return exo({
title: 'Compter les points d\'un rectangle', skill: 'Distinguer le nombre de points et le nombre d\'intervalles',
statement: `Dans un jeu, une zone est un rectangle dont les côtés sont parallèles aux axes d'un repère. Deux sommets opposés sont $${co(...coin[0])}$ et $${co(...coin[1])}$.\n\nIl y a une pièce d'or en chaque point de la zone dont les deux coordonnées sont des **nombres entiers**, bords **${D}**. Combien y a-t-il de pièces d'or ?`, answer: String(n),
hint1: 'Fais d\'abord un essai avec un petit rectangle, sur un quadrillage : combien de points sur une ligne ?', hint2: `Compte les abscisses entières possibles, de $${bord ? x : x + 1}$ à $${bord ? X : X - 1}$. N'oublie ni les extrémités, ni $0$.`,
solution: `Les abscisses possibles vont de $${bord ? x : x + 1}$ à $${bord ? X : X - 1}$ : il y en a $${w + d}$, car ${bord ? `la distance est $${w}$ et il y a un nombre de plus que d'intervalles` : `de $${x}$ à $${X}$ il y en a $${w + 1}$, un de plus que d'intervalles, et on enlève les deux bords`}.\n\nDe même, les ordonnées possibles vont de $${bord ? y : y + 1}$ à $${bord ? Y : Y - 1}$ : il y en a $${h + d}$.\n\nIl y a donc $${w + d}$ colonnes de $${h + d}$ points : $${w + d} \\times ${h + d} = ${n}$ pièces d'or.`,
fautes: [{ a: String(w * h), m: 'Tu as calculé l\'aire : elle compte des carreaux. Ici, on compte des points. Essaie avec un rectangle de $3$ carreaux sur $2$.' }, { a: String(bord ? (w - 1) * (h - 1) : (w + 1) * (h + 1)), m: 'Relis l\'énoncé : les pièces placées sur les bords comptent-elles ?' }, { a: [String((w + d) * h), String(w * (h + d))], m: 'Dans une direction, tu as compté les intervalles au lieu des points. Vérifie sur un petit exemple.' },
{ a: String(w + d + h + d), m: 'Tu as additionné. Chaque abscisse va avec toutes les ordonnées possibles : combien de colonnes, et combien de points par colonne ?' }]
});
},
() => {
const k = pick([2, 3, 4, 5, 10, 20, 0.5]), u = 26;
const { A, B, D, o } = cherche(() => ({ A: [rnd(0, 9), rnd(0, 6)], B: [rnd(0, 9), rnd(0, 6)], D: [rnd(0, 9), rnd(0, 6)], o: [rnd(1, 8), rnd(1, 5)] }), ({ A: a, B: b, D: d, o: z }) => { const e = (p, q) => va(p[0] - q[0]) + va(p[1] - q[1]); return a[0] !== b[0] && a[1] !== b[1] && d[0] !== a[0] && d[1] !== a[1] && d[0] !== b[0] && d[1] !== b[1] && e(a, b) > 3 && e(a, d) > 3 && e(b, d) > 3 && d[0] - z[0] !== d[1] - z[1] && [a, b].every((p) => p[0] !== z[0] || p[1] !== z[1]); });
const c = (p) => [net((p[0] - o[0]) * k), net((p[1] - o[1]) * k)], [a, b, d] = [A, B, D].map(c), S = [0, 1].map((i) => D[i] - A[i]), E = [0, 1].map((i) => B[i] - A[i]), sg = (t) => (t >= 0 ? '+' : '-');
let s = ''; for (let i = 0; i <= 10; i++) s += L(i * u, 0, i * u, 7 * u, { c: C.gris, w: 0.6 }); for (let j = 0; j <= 7; j++) s += L(0, j * u, 10 * u, j * u, { c: C.gris, w: 0.6 });
for (const [p, t, q] of [[A, 'A', C.bleu], [B, 'B', C.bleu], [D, 'C', C.rouge]]) s += point([p[0] * u, (7 - p[1]) * u], q) + T(p[0] * u + 11, (7 - p[1]) * u - 8, t, { c: q, g: 700, h: 1 });
return exo({
title: 'Le repère aux axes effacés', skill: 'Retrouver la valeur d\'un carreau, puis des coordonnées',
statement: `Les axes de ce repère sont effacés. L'un était horizontal, l'autre vertical, et un carreau valait le même nombre sur les deux. On sait que $A${co(...a)}$ et $B${co(...b)}$.${fig(`Quadrillage sans axes ni nombres, avec trois points. De A à B : ${chemin(E[0], E[1], 'carreau')}. De A à C : ${chemin(S[0], S[1], 'carreau')}.`, s)}Quelles sont les coordonnées du point $C$ ?${COUPLE}`, answer: cpl(...d),
hint1: 'Compte les carreaux de $A$ à $B$, puis compare avec leurs coordonnées. Combien vaut un carreau ?', hint2: `De $A$ à $B$, on compte $${va(E[0])}$ ${pl(va(E[0]), 'carreau', 'carreaux')} en largeur, et les abscisses ont un écart de $${nb(net(va(E[0]) * k))}$.`,
solution: `**Valeur d'un carreau.** De $A$ à $B$, il y a $${va(E[0])}$ ${pl(va(E[0]), 'carreau', 'carreaux')} en largeur. L'écart entre les abscisses est $${nb(net(va(E[0]) * k))}$, et $${nb(net(va(E[0]) * k))} \\div ${va(E[0])} = ${nb(k)}$ : un carreau vaut $${nb(k)}$.\n\n**De $A$ à $C$.** On va de ${chemin(S[0], S[1], 'carreau').replace(/(\d+) (carreaux?)/g, '$$$1$$ $2')}.\n\nAbscisse : $${nb(a[0])} ${sg(S[0])} ${va(S[0])} \\times ${nb(k)} = ${nb(d[0])}$.\n\nOrdonnée : $${nb(a[1])} ${sg(S[1])} ${va(S[1])} \\times ${nb(k)} = ${nb(d[1])}$.\n\nOn obtient $C${co(...d)}$.`,
fautes: [{ a: [cpl(net(a[0] + S[0]), net(a[1] + S[1])), cpl(net(b[0] + D[0] - B[0]), net(b[1] + D[1] - B[1]))], m: 'Tu as compté $1$ par carreau. Compare les coordonnées de $A$ et de $B$ avec le nombre de carreaux qui les séparent.' }, { a: cpl(d[1], d[0]), m: 'Tu as échangé les deux coordonnées. L\'abscisse, liée aux déplacements horizontaux, s\'écrit en premier.' },
{ a: cpl(net(S[0] * k), net(S[1] * k)), m: 'Tu as trouvé le déplacement de $A$ à $C$. Il reste à l\'ajouter aux coordonnées de $A$.' }, { a: [cpl(net(a[0] - S[0] * k), d[1]), cpl(d[0], net(a[1] - S[1] * k)), cpl(net(a[0] - S[0] * k), net(a[1] - S[1] * k))], m: 'La valeur d\'un carreau est bonne, mais un déplacement au moins est dans le mauvais sens. Vers la droite ou vers le haut, on ajoute.' }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["5G1"] = "0fbc98";
