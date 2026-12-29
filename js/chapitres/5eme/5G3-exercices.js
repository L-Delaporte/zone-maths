// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/5N1.js, js/familles/5N2.js, js/familles/5N3.js, js/familles/5N4.js, js/familles/5N5.js, js/familles/5G1.js, js/familles/5G2.js, js/familles/5G3.js, js/familles/5G4.js, js/familles/5G5.js, js/familles/5G7.js, js/familles/5G6.js, js/familles/5D1.js, js/familles/5D2.js, js/familles/5P1.js, js/familles/5P2.js, js/familles/5A1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate5G3(tier = 1, mastery = 0) {
return this._h5_run('5G3', tier, mastery);
},
_h5_spec5G3({ sol, m, degs }) {
return [
[/Angles d'un triangle équilatéral/, () => `Note $a$ la mesure commune des trois angles : on a $a + a + a = 180^\\circ$.`],
[/Somme des angles d'un triangle/, () => degs.length >= 2 ? `Additionne d'abord les angles connus : $${degs[0]}^\\circ + ${degs[1]}^\\circ$.` : null],
[/isocèle \(Angle à la base connu\)/, () => degs[0] ? `Les deux angles à la base mesurent chacun $${degs[0]}^\\circ$ : additionne-les, puis pense à la somme des angles du triangle.` : null],
[/figure combinée/, () => degs[0] ? `Première étape, dans le triangle rectangle : les deux angles aigus ont pour somme $90^\\circ$, et l'un d'eux mesure $${degs[0]}^\\circ$.` : null],
[/Reconnaître une paire d'angles/, () => {
const a = sol.match(/même sommet \$([A-Z])\$/), b = sol.match(/sommets différents \(\$([A-Z])\$ et \$([A-Z])\$\)/);
if (a) return `Ici, les angles $x$ et $y$ ont le même sommet $${a[1]}$ : ont-ils un côté commun, ou leurs côtés sont-ils dans le prolongement l'un de l'autre ?`;
if (b) return `Ici, les angles $x$ et $y$ ont deux sommets différents, $${b[1]}$ et $${b[2]}$ : sont-ils du même côté de la sécante ou de part et d'autre ? Sont-ils entre les deux droites ?`;
return null;
}],
[/Démontrer que deux droites/, () => { const k = sol.match(/marqués sont (alternes-internes|correspondants)/); return k ? `Ici, les deux angles marqués sont ${k[1]} : si les droites étaient parallèles, que saurais-tu de leurs mesures ? Compare ensuite avec ce que tu lis sur la figure.` : null; }],
[/les droites sont-elles parallèles/, () => { const k = sol.match(/angle de \$(\d+)°\$ mesure/); return k ? `Ici, commence par l'angle de $${k[1]}°$ : calcule l'angle qui lui est adjacent, puis compare-le à l'autre angle marqué.` : null; }],
[/Quelle mesure pour que les droites/, () => "Ici, repère le nom de la paire formée par l'angle $x$ et l'angle dont la mesure est écrite. Pour que $(d)$ et $(d')$ soient parallèles, que doit-on avoir entre ces deux mesures ?"]
];
},
_h5_secant(theta, marks, tilt = 0) {
const r = Math.PI / 180, A = [150, 60], dy = 100, B = [A[0] - dy / Math.tan(theta * r), A[1] + dy];
const tl = Math.tan(tilt * r);
let s = this._h5_ln(20, A[1], 320, A[1], { w: 2 }) + this._h5_ln(20, B[1] - (20 - B[0]) * tl, 320, B[1] - (320 - B[0]) * tl, { w: 2 });
s += this._h5_tx(326, A[1] + 4, '(d)', { anchor: 'start', size: 11 }) + this._h5_tx(326, B[1] - (320 - B[0]) * tl + 4, "(d')", { anchor: 'start', size: 11 });
const ext = 45;
s += this._h5_ln(A[0] + ext * Math.cos(theta * r), A[1] - ext * Math.sin(theta * r), B[0] - ext * Math.cos(theta * r), B[1] + ext * Math.sin(theta * r), { w: 1.8, stroke: '#7c3aed' });
const secteurs = (at) => { const base = at === 'A' ? 0 : tilt; return [base, theta, 180 + base, 180 + theta, 360 + base]; };
for (const [n, P, libre] of [['A', A, [2, 1, 3, 4]], ['B', B, [4, 3, 1, 2]]]) {
const d = secteurs(n), large = (q) => d[q] - d[q - 1], q = libre.filter((k) => !marks.some((m) => m.at === n && m.q === k)).sort((a, b) => large(b) - large(a))[0];
const mid = (d[q - 1] + d[q]) / 2, loin = 10.5 / Math.sin(large(q) * r / 2);
s += this._h5_tx(P[0] + loin * Math.cos(mid * r), P[1] - loin * Math.sin(mid * r) + 4, n, { size: 12 });
}
for (const m of marks) {
const P = m.at === 'A' ? A : B, dirs = secteurs(m.at);
const a0 = dirs[m.q - 1], a1 = dirs[m.q], mid = (a0 + a1) / 2, rr = 16;
const p0 = [P[0] + rr * Math.cos(a0 * r), P[1] - rr * Math.sin(a0 * r)], p1 = [P[0] + rr * Math.cos(a1 * r), P[1] - rr * Math.sin(a1 * r)];
s += `<path d="M ${p0[0].toFixed(1)} ${p0[1].toFixed(1)} A ${rr} ${rr} 0 0 0 ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}" fill="none" stroke="#dc2626" stroke-width="1.6"/>`;
s += this._h5_tx(P[0] + 30 * Math.cos(mid * r), P[1] - 30 * Math.sin(mid * r) + 4, m.lab, { fill: '#dc2626', size: 12 });
}
const lieu = ['', 'au-dessus, à droite de la sécante', 'au-dessus, à gauche de la sécante', 'au-dessous, à gauche de la sécante', 'au-dessous, à droite de la sécante'];
return this._h5_svg(350, 210, s).replace('<svg ', `<svg role="img" aria-label="Droites (d) et (d') coupées par une sécante, en A sur (d) et en B sur (d'). Angles marqués : ${marks.map((m) => `en ${m.at}, ${lieu[m.q]} : ${m.lab}`).join(' ; ')}." `);
},
_h5_arc(cx, cy, a0, a1, lab, o = {}) {
const r = Math.PI / 180, rr = o.r || 18, col = o.col || '#dc2626', mid = (a0 + a1) / 2, lr = o.lr || rr + 14;
const p0 = [cx + rr * Math.cos(a0 * r), cy - rr * Math.sin(a0 * r)], p1 = [cx + rr * Math.cos(a1 * r), cy - rr * Math.sin(a1 * r)];
return `<path d="M ${p0[0].toFixed(1)} ${p0[1].toFixed(1)} A ${rr} ${rr} 0 0 0 ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}" fill="none" stroke="${col}" stroke-width="1.6"/>` +
(lab ? this._h5_tx(cx + lr * Math.cos(mid * r), cy - lr * Math.sin(mid * r) + 4, lab, { fill: col, size: 12 }) : '');
},
_h5_old5G3(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const subType = this.randChoice(['triangle_any', 'triangle_right', 'triangle_equi', 'triangle_right_iso']);
const [enonceRi, valeurRi, suiteRi] = this.randChoice([
["Dans un triangle $RST$ rectangle et isocèle en $R$, **quelle est la mesure en degrés de chacun des deux angles aigus ?**", 45, ''],
["Le triangle $RST$ est rectangle et isocèle en $R$. Le point $U$ est sur la demi-droite $[ST)$, au-delà de $T$. **Quelle est la mesure de l'angle $\\widehat{RTU}$ en degrés ?**", 135, "\nLes angles $\\widehat{RTS}$ et $\\widehat{RTU}$ forment un angle plat : $180^\\circ - 45^\\circ = 135^\\circ$."],
["Le triangle $RST$ est rectangle et isocèle en $R$. Le triangle équilatéral $STU$ est construit à l'extérieur du triangle $RST$. **Quelle est la mesure de l'angle $\\widehat{RSU}$ en degrés ?**", 105, "\nL'angle $\\widehat{RSU}$ réunit un angle de chaque triangle : $45^\\circ + 60^\\circ = 105^\\circ$."]
]);
if ((subType === 'triangle_equi' || subType === 'triangle_right_iso') && this.randInt(0, 3)) {
const equi = subType === 'triangle_equi', un = equi ? 60 : 45, forme = this.randInt(0, equi ? 6 : 5);
const [a, b, c, d] = this.randChoice([['A', 'B', 'C', 'D'], ['R', 'S', 'T', 'U'], ['E', 'F', 'G', 'H'], ['L', 'M', 'N', 'P']]);
const base = equi ? `$${a}${b}${c}$ est un triangle équilatéral.` : `Le triangle $${a}${b}${c}$ est rectangle et isocèle en $${a}$.`, angle = (x, y, z) => `$\\widehat{${x}${y}${z}}$`;
const debut = equi ? `Les trois angles d'un triangle équilatéral sont égaux : $180^\\circ \\div 3 = 60^\\circ$.` : `Les deux angles aigus sont égaux et se partagent $90^\\circ$ : $90^\\circ \\div 2 = 45^\\circ$.`;
let q;
if (forme === 6) {
const n = this.randChoice([2, 3, 4]), libre = n === 4, v = libre ? 360 - 60 * n : 60 * n, mot = { 2: 'Deux', 3: 'Trois', 4: 'Quatre' }[n];
q = {
statement: `${mot} triangles équilatéraux identiques ont le même sommet $${a}$. Ils sont posés côte à côte autour de $${a}$, sans vide ni superposition.\n**Quelle est la mesure en degrés de l'angle ${libre ? `laissé libre autour de $${a}$` : `formé en $${a}$ par l'ensemble de ces triangles`} ?**`, answer: v,
hint2: `Chaque triangle occupe un seul de ses angles au point $${a}$. Combien d'angles égaux sont côte à côte ?${libre ? ' Un tour complet mesure $360^\\circ$.' : ''}`,
solution: `${debut}\nEn $${a}$, il y a $${n}$ angles côte à côte : $${n} \\times 60^\\circ = ${60 * n}^\\circ$.${libre ? `\nUn tour complet mesure $360^\\circ$ : il reste $360^\\circ - ${60 * n}^\\circ = ${v}^\\circ$.` : ''}`,
fautes: [[60, 'C\'est l\'angle d\'un seul triangle. Combien de triangles ont ce sommet ?'], [libre ? 60 * n : 360 - 60 * n, 'Relis la question : cherche-t-on l\'angle occupé par les triangles, ou l\'angle laissé libre ?'], [180 * n, 'Tu as pris les trois angles de chaque triangle. Un seul de ces angles se trouve au point commun.']]
};
} else if (forme % 2) {
const x = equi ? this.randInt(8, 52, [15, 30, 45]) : this.randInt(6, 39), v = un - x;
q = {
statement: `${base} Le point $${d}$ est sur le côté $[${a}${c}]$ et ${angle(a, b, d)} mesure $${x}^\\circ$.\n**Quelle est la mesure de l'angle ${angle(d, b, c)} en degrés ?**`, answer: v,
hint2: `La demi-droite $[${b}${d})$ partage l'angle ${angle(a, b, c)} en deux parties. L'une d'elles mesure $${x}^\\circ$.`,
solution: `${debut} Donc ${angle(a, b, c)} mesure $${un}^\\circ$.\nLe point $${d}$ est sur $[${a}${c}]$, donc les angles ${angle(a, b, d)} et ${angle(d, b, c)} forment ensemble l'angle ${angle(a, b, c)} : $${un}^\\circ - ${x}^\\circ = ${v}^\\circ$.`,
fautes: [[un, `C'est l'angle ${angle(a, b, c)} en entier. Le point $${d}$ le partage en deux parties.`], [un + x, `Tu as ajouté les deux mesures. L'angle cherché est à l'intérieur de l'angle ${angle(a, b, c)}.`], [90 - x, `Tu as fait comme si l'angle en $${b}$ était droit. Calcule d'abord cet angle.`], [180 - x, 'Tu as retiré l\'angle donné d\'un angle plat. Cherche plutôt l\'angle du triangle qui est partagé.'], [x, `C'est l'angle donné. Rien ne dit que la demi-droite $[${b}${d})$ partage l'angle en deux parties égales.`]]
};
} else {
const x = this.randInt(15, 110, [30, 45, 60, 90]), v = un + x;
q = {
statement: `${base} Les points $${a}$ et $${d}$ sont de part et d'autre de la droite $(${b}${c})$, et ${angle(c, b, d)} mesure $${x}^\\circ$.\n**Quelle est la mesure de l'angle ${angle(a, b, d)} en degrés ?**`, answer: v,
hint2: `Fais un dessin : l'angle ${angle(a, b, d)} réunit l'angle ${angle(a, b, c)} du triangle et l'angle de $${x}^\\circ$.`,
solution: `${debut} Donc ${angle(a, b, c)} mesure $${un}^\\circ$.\nLes points $${a}$ et $${d}$ sont de part et d'autre de $(${b}${c})$ : les angles ${angle(a, b, c)} et ${angle(c, b, d)} sont côte à côte. On les ajoute : $${un}^\\circ + ${x}^\\circ = ${v}^\\circ$.`,
fautes: [[un, 'C\'est l\'angle du triangle seul. L\'angle demandé réunit deux angles côte à côte.'], [Math.abs(un - x), `Tu as soustrait. Fais un dessin : les points $${a}$ et $${d}$ ne sont pas du même côté de $(${b}${c})$.`], [90 + x, `Tu as fait comme si l'angle ${angle(a, b, c)} était droit. Relis où se trouvent les angles égaux du triangle.`], [180 - x, 'Tu as retiré l\'angle donné d\'un angle plat. Aucun angle plat n\'est annoncé ici.'], [x, 'C\'est l\'angle donné. Il faut aussi compter l\'angle du triangle.']]
};
}
return Object.assign(q, {
chapterId: '5G3', tier: 1, title: equi ? "Angles d'un triangle équilatéral" : "Angles d'un triangle rectangle isocèle", type: 'exact', answer: String(q.answer),
hint1: equi ? 'Les trois angles sont égaux : partage la somme des angles du triangle en trois.' : 'Retire l\'angle droit de la somme des angles, puis partage le reste entre les deux angles égaux.',
fautes: q.fautes.filter(([y], i, l) => y !== q.answer && l.findIndex(([z]) => z === y) === i).map(([y, m]) => ({ a: String(y), m })), _v: { k: '5G3.voisin' }
});
}
if (subType === 'triangle_any') {
const a = this.randInt(35, 75);
const b = this.randInt(35, 75);
const c = 180 - (a + b);
return {
chapterId: '5G3',
tier: 1,
title: "Somme des angles d'un triangle",
statement: `Dans un triangle $ABC$, $\\widehat{A} = ${a}^\\circ$ et $\\widehat{B} = ${b}^\\circ$.\n**Quelle est la mesure de l'angle $\\widehat{C}$ en degrés ?**`,
type: "exact",
answer: String(c),
hint1: "La somme des trois angles dans n'importe quel triangle est toujours égale à $180^\\circ$.",
solution: `$$\\widehat{C} = 180^\\circ - (${a}^\\circ + ${b}^\\circ) = 180^\\circ - ${a + b}^\\circ = ${c}^\\circ$$`
};
} else if (subType === 'triangle_right') {
const a = this.randInt(20, 70);
const b = 90 - a;
return {
chapterId: '5G3',
tier: 1,
title: "Angles d'un triangle rectangle",
statement: `Soit un triangle $MNP$ rectangle en $M$. L'angle aigu $\\widehat{N}$ mesure $${a}^\\circ$.\n**Quelle est la mesure de l'autre angle aigu $\\widehat{P}$ en degrés ?**`,
type: "exact",
answer: String(b),
hint1: "Dans un triangle rectangle, les deux angles aigus sont complémentaires (leur somme vaut $90^\\circ$).",
solution: `$$\\widehat{P} = 90^\\circ - \\widehat{N} = 90^\\circ - ${a}^\\circ = ${b}^\\circ$$`
};
} else if (subType === 'triangle_equi') {
const [enonce, valeur, suite] = this.randChoice([
["Dans un triangle équilatéral $ABC$, **quelle est la mesure en degrés de chacun de ses trois angles ?**", 60, ''],
["$ABC$ est un triangle équilatéral. La bissectrice de l'angle $\\widehat{A}$ coupe le côté $[BC]$ en $D$. **Quelle est la mesure de l'angle $\\widehat{BAD}$ en degrés ?**", 30, "\nLa bissectrice partage l'angle $\\widehat{A}$ en deux angles égaux : $60^\\circ \\div 2 = 30^\\circ$."],
["$ABC$ est un triangle équilatéral. Le point $D$ est sur la demi-droite $[BC)$, au-delà de $C$. **Quelle est la mesure de l'angle $\\widehat{ACD}$ en degrés ?**", 120, "\nLes angles $\\widehat{ACB}$ et $\\widehat{ACD}$ forment un angle plat : $180^\\circ - 60^\\circ = 120^\\circ$."],
["$ABC$ est un triangle équilatéral. $BCDE$ est un carré, construit à l'extérieur du triangle. **Quelle est la mesure de l'angle $\\widehat{ABE}$ en degrés ?**", 150, "\nL'angle $\\widehat{ABE}$ réunit un angle du triangle et un angle droit du carré : $60^\\circ + 90^\\circ = 150^\\circ$."]
]);
return {
chapterId: '5G3',
tier: 1,
title: "Angles d'un triangle équilatéral",
statement: enonce,
type: "exact",
answer: String(valeur),
placeholder: "Ex: 75",
hint1: "Un triangle équilatéral possède 3 angles égaux dont la somme vaut $180^\\circ$. Calcule $180 \\div 3$.",
solution: `Les trois angles d'un triangle équilatéral sont égaux :\n$$\\frac{180^\\circ}{3} = 60^\\circ$$${suite}`
};
} else {
return {
chapterId: '5G3',
tier: 1,
title: "Angles d'un triangle rectangle isocèle",
statement: enonceRi,
type: "exact",
answer: String(valeurRi),
placeholder: "Ex: 75",
hint1: "L'angle droit mesure $90^\\circ$. Les deux autres angles sont égaux et leur somme vaut $90^\\circ$ ($90 \\div 2$).",
solution: `Les deux angles aigus sont égaux et se partagent $90^\\circ$ :\n$$\\frac{180^\\circ - 90^\\circ}{2} = \\frac{90^\\circ}{2} = 45^\\circ$$${suiteRi}`
};
}
} else if (t === 2) {
const subType = this.randChoice(['sommet_donne', 'base_donnee', 'adjacent_angle']);
if (subType === 'sommet_donne') {
const sommet = 2 * this.randInt(12, 65, [30]);
const base = (180 - sommet) / 2;
return {
chapterId: '5G3',
tier: 2,
title: "Angles d'un triangle isocèle (Sommet principal connu)",
statement: `Soit un triangle $EFG$ isocèle en $E$. L'angle au sommet principal mesure $\\widehat{E} = ${sommet}^\\circ$.\n**Quelle est la mesure de l'angle à la base $\\widehat{EFG}$ en degrés ?**`,
type: "exact",
answer: String(base),
hint1: `Dans un triangle isocèle, les deux angles à la base sont égaux : $\\frac{180^\\circ - ${sommet}^\\circ}{2}$.`,
solution: `$$\\widehat{EFG} = \\frac{180^\\circ - ${sommet}^\\circ}{2} = \\frac{${180 - sommet}^\\circ}{2} = ${base}^\\circ$$`
};
} else if (subType === 'base_donnee') {
const base = this.randInt(35, 75);
const sommet = 180 - 2 * base;
return {
chapterId: '5G3',
tier: 2,
title: "Angles d'un triangle isocèle (Angle à la base connu)",
statement: `Soit un triangle $EFG$ isocèle en $E$. L'un des angles à la base mesure $\\widehat{EFG} = ${base}^\\circ$.\n**Quelle est la mesure de l'angle au sommet principal $\\widehat{E}$ en degrés ?**`,
type: "exact",
answer: String(sommet),
hint1: `Les deux angles à la base sont égaux à $${base}^\\circ$. Soustrais deux fois cet angle à $180^\\circ$ : $180 - 2 \\times ${base}$.`,
solution: `$$\\widehat{E} = 180^\\circ - 2 \\times ${base}^\\circ = 180^\\circ - ${2 * base}^\\circ = ${sommet}^\\circ$$`
};
} else {
const alpha = this.randInt(40, 80);
const adj = 180 - alpha;
return {
chapterId: '5G3',
tier: 2,
title: "Angles adjacents supplémentaires",
statement: `Sur une droite, deux angles adjacents forment un angle plat ($180^\\circ$). L'un des angles mesure $${alpha}^\\circ$.\n**Quelle est la mesure de l'autre angle en degrés ?**`,
type: "exact",
answer: String(adj),
hint1: "Deux angles supplémentaires ont une somme égale à $180^\\circ$.",
solution: `$$\\text{Mesure} = 180^\\circ - ${alpha}^\\circ = ${adj}^\\circ$$`
};
}
} else if (t === 3) {
const a = this.randInt(4, 9);
const b = this.randInt(4, 9);
const canBuild = Math.random() > 0.5;
const c = canBuild ? this.randInt(Math.abs(a - b) + 1, a + b - 1) : a + b + this.randInt(1, 3);
const maxSide = Math.max(a, b, c);
const sumOthers = a + b + c - maxSide;
const actualCanBuild = maxSide < sumOthers;
const correctOpt = actualCanBuild ? "Oui, le triangle est constructible" : "Non, le triangle n'est pas constructible";
const opts = ["Oui, le triangle est constructible", "Non, le triangle n'est pas constructible"];
return {
chapterId: '5G3',
tier: 3,
title: "Inégalité triangulaire (Constructibilité)",
statement: `On souhaite construire un triangle de côtés $AB = ${a}\\text{ cm}$, $BC = ${b}\\text{ cm}$ et $AC = ${c}\\text{ cm}$.\n**Ce triangle est-il constructible ?**`,
type: "mcq",
options: opts,
answer: correctOpt,
correctIndex: opts.indexOf(correctOpt),
hint1: `Vérifie l'inégalité triangulaire : le plus grand côté ($${maxSide}\\text{ cm}$) doit être strictement inférieur à la somme des deux autres ($${sumOthers}\\text{ cm}$).`,
solution: `Le plus long côté mesure $${maxSide}\\text{ cm}$.\nLa somme des deux autres côtés est $${sumOthers}\\text{ cm}$.\nComme $${maxSide} ${actualCanBuild ? '<' : '\\ge'} ${sumOthers}$, le triangle **${actualCanBuild ? 'est' : "n'est pas"} constructible**.`
};
} else {
let beta, gamma, delta, angleACB, angleDCE, angleFinal;
do {
beta = this.randInt(4, 14) * 5;
gamma = this.randInt(6, 18) * 5;
delta = this.randInt(5, 20) * 5;
angleACB = 90 - beta;
angleDCE = 180 - angleACB - gamma;
angleFinal = 180 - angleDCE - delta;
} while (angleDCE < 20 || angleFinal < 15 || [beta, gamma, delta].includes(angleFinal));
return {
chapterId: '5G3',
tier: 4,
title: "Défi : Déduction d'angle sur figure combinée en plusieurs étapes",
statement: `Les points $B$, $C$ et $E$ sont alignés dans cet ordre. Les points $A$ et $D$ sont situés du même côté de la droite $(BE)$, et l'angle $\\widehat{ACD}$ est compris entre $\\widehat{BCA}$ et $\\widehat{DCE}$.\n- Le triangle $ABC$ est rectangle en $A$ et $\\widehat{ABC} = ${beta}^\\circ$.\n- $\\widehat{ACD} = ${gamma}^\\circ$.\n- Dans le triangle $CDE$, $\\widehat{CDE} = ${delta}^\\circ$.\n\n**Calculer la mesure de l'angle $\\widehat{CED}$ en degrés.**`,
type: "exact",
answer: String(angleFinal),
hint1: `1. Dans le triangle $ABC$ rectangle en $A$, calcule $\\widehat{BCA}$.\n2. Les angles $\\widehat{BCA}$, $\\widehat{ACD}$ et $\\widehat{DCE}$ forment un angle plat ($180^\\circ$) : déduis $\\widehat{DCE}$.`,
hint2: `3. Dans le triangle $CDE$, la somme des 3 angles vaut $180^\\circ$.`,
solution: `1. Dans le triangle $ABC$ rectangle en $A$ :\n$$\\widehat{BCA} = 90^\\circ - ${beta}^\\circ = ${angleACB}^\\circ$$\n2. $B$, $C$, $E$ sont alignés, donc $\\widehat{BCA} + \\widehat{ACD} + \\widehat{DCE} = 180^\\circ$ :\n$$\\widehat{DCE} = 180^\\circ - ${angleACB}^\\circ - ${gamma}^\\circ = ${angleDCE}^\\circ$$\n3. Dans le triangle $CDE$ :\n$$\\widehat{CED} = 180^\\circ - (${angleDCE}^\\circ + ${delta}^\\circ) = ${angleFinal}^\\circ$$`
};
}
},
_h5_cfg5G3() {
const TRI = "**Somme des angles d'un triangle** : dans tout triangle, la somme des mesures des trois angles est égale à $180°$.";
return {
old: [3, 2, 0, 1],
ban: /Inégalité triangulaire/,
force1: /équilatéral|isocèle|Somme des angles|triangle rectangle$/,
h1: [
[/équilatéral/, "Les trois angles d'un triangle équilatéral ont la même mesure : partage la somme des angles en trois."],
[/rectangle isocèle/, "Retire l'angle droit de la somme des angles, puis partage le reste entre les deux angles égaux."],
[/Somme des angles/, "Additionne les deux angles connus, puis retire ce total de la somme des angles du triangle."],
[/Angles d'un triangle rectangle/, "Les deux angles aigus d'un triangle rectangle se partagent ce qui reste une fois l'angle droit retiré."],
[/Sommet principal connu/, "Retire l'angle au sommet principal de la somme des angles, puis partage le reste entre les deux angles à la base."],
[/supplémentaires/, "Les deux angles forment ensemble un angle plat : retire l'angle connu de l'angle plat."],
[/Angle à la base connu/, "Les deux angles à la base ont la même mesure : retire-les tous les deux de la somme des angles."],
[/Déduction d'angle/, "Procède par étapes : d'abord le triangle rectangle, puis l'angle plat, enfin le second triangle."]
],
h2: [
[/équilatéral/, TRI + " Un triangle équilatéral a ses trois angles de même mesure."],
[/isocèle/, TRI + " Dans un triangle isocèle, les deux angles à la base ont la même mesure."],
[/rectangle/, "Dans un triangle rectangle, les deux angles aigus sont **complémentaires** (leur somme vaut $90°$)."],
[/supplémentaires/, "Deux angles **supplémentaires** ont une somme de $180°$ ; deux angles adjacents dont les côtés extérieurs sont dans le prolongement l'un de l'autre forment un angle plat."]
],
h2def: [TRI, TRI, TRI, TRI],
f: {
1: ['vocab_paire', 'oppose_sommet'],
2: ['parallel_angle', 'supplementaire', 'vocab_paire'],
3: ['prouver_parallel', 'angle_2etapes', 'mesure_pour_parallel', 'parallel_angle'],
4: ['zigzag', 'isocele_parallel', 'prouver_parallel']
}
};
},
_h5_gen5G3(t, fam) {
const R = (a, b, ex) => this.randInt(a, b, ex);
const PAR = "**Angles et parallèles** : si deux droites parallèles sont coupées par une sécante, alors les angles **alternes-internes** sont de même mesure et les angles **correspondants** sont de même mesure.";
const REC = "**Réciproque** : si deux droites coupées par une sécante forment deux angles alternes-internes (ou correspondants) de même mesure, alors ces deux droites sont **parallèles**.";
const VOC = "**Vocabulaire** : deux angles **alternes-internes** sont situés entre les deux droites, de part et d'autre de la sécante ; deux angles **correspondants** sont du même côté de la sécante, l'un entre les droites et l'autre à l'extérieur, « à la même place » ; deux angles **opposés par le sommet** ont le même sommet et des côtés dans le prolongement l'un de l'autre ; deux angles **adjacents supplémentaires** ont le même sommet, un côté commun, et forment ensemble un angle plat.";
const theta = this.randChoice([R(50, 75), R(105, 130)]);
const meas = q => (q % 2 ? theta : 180 - theta);
const pairs = {
alt: () => this.randChoice([[['A', 3], ['B', 1]], [['A', 4], ['B', 2]]]),
corr: () => { const k = R(1, 4); return [['A', k], ['B', k]]; },
opp: () => { const P = this.randChoice(['A', 'B']); return this.randChoice([[[P, 1], [P, 3]], [[P, 2], [P, 4]]]); },
adj: () => { const P = this.randChoice(['A', 'B']), k = R(1, 4); return [[P, k], [P, k % 4 + 1]]; }
};
const NAMES = { alt: 'alternes-internes', corr: 'correspondants', opp: 'opposés par le sommet', adj: 'adjacents supplémentaires' };
const fig = (pr, l1, l2, tilt = 0) => this._h5_secant(theta, [{ at: pr[0][0], q: pr[0][1], lab: l1 }, { at: pr[1][0], q: pr[1][1], lab: l2 }], tilt);
if (fam === 'vocab_paire') {
const ty = this.randChoice(['alt', 'corr', 'opp', 'adj']), pr = pairs[ty]();
return this._h5_mcq({
title: 'Reconnaître une paire d\'angles',
statement: `Les droites $(d)$ et $(d')$ sont coupées par une sécante. **Comment appelle-t-on les deux angles marqués $x$ et $y$ ?**\n${fig(pr, 'x', 'y')}`,
hint1: 'Regarde si les deux angles ont le même sommet ; sinon, regarde s\'ils sont entre les deux droites et de quel côté de la sécante ils se trouvent.',
hint2: VOC,
solution: ty === 'opp' || ty === 'adj' ? `Les deux angles ont le même sommet $${pr[0][0]}$${ty === 'opp' ? ' et leurs côtés sont dans le prolongement l\'un de l\'autre' : ', un côté commun, et ils forment ensemble un angle plat'}.\n**Conclusion** : ce sont des angles **${NAMES[ty]}**.` : `Les deux angles ont des sommets différents ($A$ et $B$). ${ty === 'alt' ? 'Ils sont tous les deux entre les droites $(d)$ et $(d\')$, et de part et d\'autre de la sécante.' : 'Ils sont du même côté de la sécante et occupent la même position par rapport à chaque droite.'}\n**Conclusion** : ce sont des angles **${NAMES[ty]}**.`,
_v: { k: '5G3.voc', pr }
}, NAMES[ty], Object.keys(NAMES).filter(k => k !== ty).map(k => NAMES[k]));
}
if (fam === 'oppose_sommet') {
const pr = pairs.opp(), m = meas(pr[0][1]);
return this._h5_q({
title: 'Angles opposés par le sommet',
statement: `Sur la figure, **quelle est la mesure de l'angle marqué $x$ (en degrés) ?**\n${fig(pr, `${m}°`, 'x')}`,
answer: String(m),
hint1: 'Les deux angles marqués ont le même sommet et leurs côtés sont dans le prolongement l\'un de l\'autre : comment s\'appellent-ils ?',
hint2: "**Angles opposés par le sommet** : deux angles opposés par le sommet ont la même mesure.",
solution: `Les deux angles marqués sont **opposés par le sommet** (même sommet, côtés dans le prolongement l'un de l'autre).\nOr deux angles opposés par le sommet ont la même mesure.\n**Conclusion** : $x = ${m}°$.`,
_v: { k: '5G3.eq', m, rel: 'eq' }
});
}
if (fam === 'parallel_angle') {
const ty = this.randChoice(['alt', 'corr']), pr = pairs[ty](), m = meas(pr[0][1]);
return this._h5_q({
title: 'Angles et droites parallèles',
statement: `Sur la figure, les droites $(d)$ et $(d')$ sont **parallèles**.\n**Quelle est la mesure de l'angle marqué $x$ (en degrés) ?**\n${fig(pr, `${m}°`, 'x')}`,
answer: String(m),
hint1: 'Identifie d\'abord la position des deux angles marqués par rapport aux deux droites et à la sécante.',
hint2: PAR,
solution: `**Étape 1** : les deux angles marqués sont **${NAMES[ty]}**.\n**Étape 2** : les droites $(d)$ et $(d')$ sont parallèles, donc ces angles ont la même mesure.\n**Conclusion** : $x = ${m}°$.`,
_v: { k: '5G3.eq', m, rel: 'eq' }
});
}
if (fam === 'supplementaire') {
const k = R(1, 4), k2 = k % 4 + 1, pr = [['A', k], ['B', k2]], m = meas(k);
return this._h5_q({
title: 'Parallèles et angle supplémentaire',
statement: `Sur la figure, les droites $(d)$ et $(d')$ sont **parallèles**.\n**Quelle est la mesure de l'angle marqué $x$ (en degrés) ?**\n${fig(pr, `${m}°`, 'x')}`,
answer: String(180 - m),
hint1: `Cherche, au point $B$, l'angle qui correspond à l'angle connu en $A$ ; l'angle $x$ lui est adjacent.`,
hint2: PAR + ' Deux angles adjacents qui forment un angle plat sont supplémentaires (somme $180°$).',
solution: `**Étape 1** : en $B$, l'angle correspondant à l'angle de $${m}°$ mesure aussi $${m}°$ (droites parallèles).\n**Étape 2** : cet angle et l'angle $x$ forment un angle plat : $x = 180° - ${m}° = ${180 - m}°$.\n**Conclusion** : $x = ${180 - m}°$.`,
_v: { k: '5G3.eq', m, rel: 'sup' }
});
}
if (fam === 'mesure_pour_parallel') {
const sup = Math.random() < 0.4, pr = sup ? [['A', 4], ['B', 1]] : pairs[this.randChoice(['alt', 'corr'])](), m = meas(pr[0][1]);
return this._h5_q({
title: 'Quelle mesure pour que les droites soient parallèles ?',
statement: `Sur la figure (qui n'est pas en vraie grandeur), **quelle doit être la mesure de l'angle $x$ (en degrés) pour que les droites $(d)$ et $(d')$ soient parallèles ?**\n${fig(pr, `${m}°`, 'x')}`,
answer: String(sup ? 180 - m : m),
hint1: sup ? 'Les deux angles marqués ne forment pas une paire « classique » : passe par l\'angle adjacent à l\'angle connu.' : 'Identifie la paire d\'angles formée par les deux angles marqués.',
hint2: REC,
solution: sup ? `**Étape 1** : l'angle adjacent à l'angle de $${m}°$ en $A$, situé entre les droites, mesure $180° - ${m}° = ${180 - m}°$.\n**Étape 2** : cet angle et $x$ sont alternes-internes ; ils doivent être égaux pour que les droites soient parallèles.\n**Conclusion** : $x = ${180 - m}°$.` : `Les deux angles sont des angles particuliers (alternes-internes ou correspondants). D'après la réciproque, les droites sont parallèles s'ils ont la même mesure.\n**Conclusion** : $x = ${m}°$.`,
_v: { k: '5G3.eq', m, rel: sup ? 'sup' : 'eq' }
});
}
if (fam === 'prouver_parallel') {
const ty = this.randChoice(['alt', 'corr']), par = Math.random() < 0.5, hard = t === 4;
let pr = pairs[ty](); const m1 = meas(pr[0][1]); const m2 = par ? m1 : m1 + this.randChoice([-4, -3, -2, 2, 3, 4]);
let lab1 = `${m1}°`, given = m1, txtPair = NAMES[ty], extra = '';
if (hard) { const q = pr[0][1], q2 = q % 2 ? q + 1 : q - 1; pr = [[pr[0][0], q2], pr[1]]; lab1 = `${180 - m1}°`; given = 180 - m1; extra = `l'angle adjacent à l'angle de $${given}°$ mesure $180° - ${given}° = ${m1}°$ ; `; }
const good = par ? `Oui : les angles ${txtPair} sont de même mesure` : `Non : les angles ${txtPair} n'ont pas la même mesure`;
return this._h5_mcq({
title: hard ? 'Défi : les droites sont-elles parallèles ?' : 'Démontrer que deux droites sont parallèles',
statement: `Sur la figure (qui n'est pas en vraie grandeur), on lit les mesures des angles marqués.\n**Les droites $(d)$ et $(d')$ sont-elles parallèles ?**\n${this._h5_secant(theta, [{ at: pr[0][0], q: pr[0][1], lab: lab1 }, { at: pr[1][0], q: pr[1][1], lab: `${m2}°` }], 0)}`,
hint1: hard ? 'Les deux angles marqués ne forment pas une paire particulière : calcule d\'abord un angle adjacent à l\'un d\'eux.' : 'Repère la nature de la paire d\'angles marqués, puis compare leurs mesures.',
hint2: REC + " Et si ces angles n'ont pas la même mesure, les droites ne sont pas parallèles (sinon, ils seraient égaux).",
solution: `${hard ? `**Étape 1** : ${extra}cet angle et l'angle de $${m2}°$ sont ${txtPair}.\n**Étape 2** : ` : `Les deux angles marqués sont ${txtPair}. `}${par ? `Ils ont la même mesure ($${m1}°$), donc d'après la réciproque, **les droites sont parallèles**.` : `$${m1}° \\neq ${m2}°$ : si les droites étaient parallèles, ces angles seraient égaux. **Les droites ne sont donc pas parallèles.**`}`,
_v: { k: '5G3.par', m1, m2, ty }
}, good, [par ? `Non : les angles ${txtPair} n'ont pas la même mesure` : `Oui : les angles ${txtPair} sont de même mesure`, 'Oui : la somme des deux angles marqués est égale à 180°', 'On ne peut pas savoir sans mesurer l\'écart entre les deux droites'].filter(o => !(o.startsWith('Oui : la somme') && m1 + m2 === 180)));
}
const triFig = (al, ga, labA1, labC, labA2) => {
const h = 130, r = Math.PI / 180, dB = h / Math.tan(al * r), dC = h / Math.tan(ga * r), xA = 30 + dB + (300 - dB - dC) / 2;
const A = [xA, 40], B = [xA - dB, 170], C = [xA + dC, 170];
let s = this._h5_ln(10, 40, 340, 40, { w: 2 }) + this._h5_ln(10, 170, 340, 170, { w: 2 }) + this._h5_tx(345, 33, '(d)', { anchor: 'end', size: 11 }) + this._h5_tx(345, 163, "(d')", { anchor: 'end', size: 11 });
s += `<polygon points="${A.join(',')} ${B.join(',')} ${C.join(',')}" fill="rgba(124,58,237,0.08)" stroke="#7c3aed" stroke-width="1.8"/>`;
s += this._h5_tx(A[0], A[1] - 8, 'A') + this._h5_tx(B[0] - 4, B[1] + 18, 'B') + this._h5_tx(C[0] + 4, C[1] + 18, 'C');
const dirAB = 180 + al, dirAC = 360 - ga;
s += this._h5_arc(A[0], A[1], 180, dirAB, labA1, { r: 22 });
s += this._h5_arc(C[0], C[1], 180 - ga, 180, labC, { r: 20 });
s += this._h5_arc(A[0], A[1], dirAB, dirAC, labA2, { r: 16, col: '#2563eb', lr: 34 });
return this._h5_svg(350, 200, s);
};
if (fam === 'angle_2etapes') {
const al = R(40, 75), ga = R(40, 75), x = 180 - al - ga;
return this._h5_q({
title: 'Parallèles et somme des angles d\'un triangle',
statement: `Les droites $(d)$ et $(d')$ sont parallèles ; $A$ est sur $(d)$, $B$ et $C$ sur $(d')$.\nL'angle formé par $(d)$ et $[AB]$ mesure $${al}°$ et $\\widehat{ACB} = ${ga}°$.\n**Quelle est la mesure de l'angle $\\widehat{BAC}$ (en degrés) ?**\n${triFig(al, ga, `${al}°`, `${ga}°`, '?')}`,
answer: String(x),
hint1: 'Trouve d\'abord la mesure de l\'angle $\\widehat{ABC}$ grâce aux parallèles, puis utilise le triangle $ABC$.',
hint2: PAR + ' Dans un triangle, la somme des angles vaut $180°$.',
solution: `**Étape 1** : l'angle de $${al}°$ et $\\widehat{ABC}$ sont alternes-internes (sécante $(AB)$) ; comme $(d) \\parallel (d')$, $\\widehat{ABC} = ${al}°$.\n**Étape 2** : dans le triangle $ABC$ : $\\widehat{BAC} = 180° - ${al}° - ${ga}° = ${x}°$.\n**Conclusion** : $\\widehat{BAC} = ${x}°$.`,
_v: { k: '5G3.tri', al, ga }
});
}
if (fam === 'isocele_parallel') {
const al = R(40, 75);
return this._h5_q({
title: 'Défi : triangle isocèle entre deux parallèles',
statement: `Les droites $(d)$ et $(d')$ sont parallèles ; $A$ est sur $(d)$, $B$ et $C$ sur $(d')$, et le triangle $ABC$ est **isocèle en $A$**.\nL'angle formé par $(d)$ et $[AB]$ mesure $${al}°$.\n**Quelle est la mesure de l'angle $\\widehat{BAC}$ (en degrés) ?**\n${triFig(al, al, `${al}°`, '', '?')}`,
answer: String(180 - 2 * al),
hint1: 'Utilise les parallèles pour trouver $\\widehat{ABC}$, puis la propriété du triangle isocèle pour $\\widehat{ACB}$.',
hint2: PAR + ' Dans un triangle isocèle, les angles à la base ont la même mesure ; la somme des angles d\'un triangle vaut $180°$.',
solution: `**Étape 1** : angles alternes-internes et $(d) \\parallel (d')$ : $\\widehat{ABC} = ${al}°$.\n**Étape 2** : $ABC$ est isocèle en $A$, donc $\\widehat{ACB} = \\widehat{ABC} = ${al}°$.\n**Étape 3** : $\\widehat{BAC} = 180° - 2 \\times ${al}° = ${180 - 2 * al}°$.\n**Conclusion** : $\\widehat{BAC} = ${180 - 2 * al}°$.`,
_v: { k: '5G3.iso', al }
});
}
const a = R(25, 60), b = R(25, 60), r = Math.PI / 180, D = 130 / (Math.tan(a * r) + Math.tan(b * r)), xM = 250, ym = 40 + D * Math.tan(a * r);
const A = [xM - D, 40], Bp = [xM - (170 - ym) / Math.tan(b * r), 170];
let s = this._h5_ln(10, 40, 340, 40, { w: 2 }) + this._h5_ln(10, 170, 340, 170, { w: 2 }) + this._h5_tx(345, 34, '(d)', { anchor: 'end', size: 11 }) + this._h5_tx(345, 188, "(d')", { anchor: 'end', size: 11 });
s += this._h5_ln(A[0], A[1], xM, ym, { w: 1.8, stroke: '#7c3aed' }) + this._h5_ln(Bp[0], Bp[1], xM, ym, { w: 1.8, stroke: '#7c3aed' });
s += this._h5_tx(A[0] - 6, A[1] - 8, 'A') + this._h5_tx(Bp[0] - 6, Bp[1] + 18, 'B') + this._h5_tx(xM + 12, ym + 4, 'M');
s += this._h5_arc(A[0], A[1], -a, 0, `${a}°`, { r: 26, lr: 44 }) + this._h5_arc(Bp[0], Bp[1], 0, b, `${b}°`, { r: 26, lr: 44 });
s += this._h5_arc(xM, ym, 180 - a, 180 + b, '?', { r: 16, col: '#2563eb', lr: 30 });
return this._h5_q({
title: 'Défi : angle entre deux parallèles',
statement: `Les droites $(d)$ et $(d')$ sont parallèles. Le point $M$ est situé entre elles, $A$ est sur $(d)$ et $B$ sur $(d')$ (voir figure).\n**Quelle est la mesure de l'angle $\\widehat{AMB}$ (en degrés) ?**\n${this._h5_svg(350, 200, s)}`,
answer: String(a + b),
hint1: 'Trace (au brouillon) la droite passant par $M$ et parallèle à $(d)$ : elle partage l\'angle $\\widehat{AMB}$ en deux angles.',
hint2: PAR + " Une droite parallèle à l'une de deux droites parallèles est parallèle à l'autre.",
solution: `**Étape 1** : on trace la droite $(\\Delta)$ passant par $M$, parallèle à $(d)$ (donc aussi à $(d')$).\n**Étape 2** : avec la sécante $(AM)$, l'angle entre $(\\Delta)$ et $[MA]$ est alterne-interne avec l'angle de $${a}°$ : il mesure $${a}°$.\n**Étape 3** : de même avec la sécante $(BM)$ : l'angle entre $(\\Delta)$ et $[MB]$ mesure $${b}°$.\n**Conclusion** : $\\widehat{AMB} = ${a}° + ${b}° = ${a + b}°$.`,
_v: { k: '5G3.zig', a, b }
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
erreur_5G3() {
const a = rnd(35, 80), autre = pick(['alternes-internes', 'correspondants']), cas = pick([1, 2, 3]);
const autres = (lignes, fausse, pourquoi) => ({
type: 'relations', sujet: 'angles et parallèles', intro: `Deux droites parallèles sont coupées par une sécante. $x$ et un angle de $${a}^\\circ$ sont ${autre} ; $x$ et $y$ sont côte à côte et forment un angle plat. ${nom()} cherche $y$.`, fausse, v: { x: a, y: 180 - a },
lignes, pourquoi, correction: `$x = ${a}^\\circ$, puis $y = 180 - ${a} = ${180 - a}^\\circ$.`, demande: 'Combien mesure $y$, en degrés ?', reponse: 180 - a, cible: 'y',
indice: 'Vérifie chaque ligne séparément : la propriété citée, puis le calcul.', indice2: 'Que sait-on de ces deux angles entre des parallèles ? Combien mesure un angle plat ?'
});
const egal = (m) => ({ t: `Les droites sont parallèles et les angles sont ${autre}, donc $x = ${m}^\\circ$.`, c: `x = ${m}` }), plat = { t: '$x$ et $y$ forment un angle plat, donc $x + y = 180^\\circ$.', c: 'x + y = 180' };
if (cas === 1) return autres([egal(180 - a), plat, `$y = ${a}^\\circ$`], 1, `Entre des droites parallèles, deux angles ${autre} ont la **même** mesure : $x = ${a}^\\circ$.`);
if (cas === 3) return autres([egal(a), plat, `$y = ${180 - a + pick([-10, 10])}^\\circ$`], 3, `La soustraction est fausse : $180 - ${a} = ${180 - a}$.`);
return {
type: 'relations', sujet: 'angles et parallèles', intro: `Deux droites parallèles sont coupées par une sécante. $x$ et un angle de $${a}^\\circ$ sont ${autre} ; $x$ et $y$ sont côte à côte et forment un angle plat. ${nom()} cherche $y$.`, fausse: 2, v: { x: a, y: 180 - a },
lignes: [{ t: `Les droites sont parallèles et les angles sont ${autre}, donc $x = ${a}^\\circ$.`, c: `x = ${a}` }, { t: '$x$ et $y$ forment un angle plat, donc $x + y = 90^\\circ$.', c: 'x + y = 90' }, `$y = ${90 - a}^\\circ$`],
pourquoi: 'Un angle plat mesure $180^\\circ$ : $x + y = 180^\\circ$.',
correction: `$y = 180 - ${a} = ${180 - a}^\\circ$.`,
demande: 'Combien mesure $y$, en degrés ?', reponse: 180 - a, cible: 'y',
indice: 'Vérifie chaque ligne séparément : la propriété citée, puis le calcul.', indice2: 'Que sait-on de ces deux angles entre des parallèles ? Combien mesure un angle plat ?'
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
const liste = G.atelier.liste;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const ordre = G.atelier.ordre;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const polygone = G.atelierFigures.polygone;
const point = G.atelierFigures.point;
const code = G.atelierFigures.code;
const droit = G.atelierFigures.droit;
const fig = G.atelierFigures.fig;
const PI = Math.PI / 180, trait = (A, B, o) => L(A[0], A[1], B[0], B[1], o), d = (x) => `${x}^\\circ`, D = (x) => `$${x}^\\circ$`, ang = (s) => `$\\widehat{${s}}$`;
const tri = (bonne, l) => {
const vus = new Set([Number(bonne)]);
return l.map(({ a, m }) => ({ a: [].concat(a).filter((x) => x > 0 && !vus.has(Number(x)) && vus.add(Number(x))).map((x) => String(x).replace('.', ',')), m })).filter((f) => f.a.length);
};
const dir = (P, a, r) => [P[0] + r * Math.cos(a * PI), P[1] - r * Math.sin(a * PI)];
const coin = (S, a, b, c, t = '', R = 22) => {
const n = Math.max(12, Math.round(Math.abs(b - a) / 12)), arc = Array.from({ length: n + 1 }, (_, k) => dir(S, a + (b - a) * k / n, R)), m = (a + b) / 2, P = dir(S, m, R + 9 + Math.abs(Math.cos(m * PI)) * String(t).length * 3.6);
return polygone([S, ...arc], { fond: c, f: 0.3, c, w: 1.6 }) + (t ? T(P[0], P[1] + 5, t, { c, g: 700, h: 1 }) : '');
};
const vise = (S, P) => (Math.atan2(S[1] - P[1], P[0] - S[0]) / PI + 360) % 360;
const coinDe = (P, S, Q, c, t, R) => { const a = vise(S, P); let b = vise(S, Q); if (b - a > 180) b -= 360; if (a - b > 180) b += 360; return coin(S, Math.min(a, b), Math.max(a, b), c, t, R); };
const lettre = (P, t, dx, dy, o = {}) => T(P[0] + dx, P[1] + dy, t, Object.assign({ g: 700, h: 1 }, o));
const secteur = (s, q) => [[0, s], [s, 180], [180, 180 + s], [180 + s, 360]][q - 1];
const PLACE = { 1: 'au-dessus, à droite de la sécante', 2: 'au-dessus, à gauche de la sécante', 3: 'au-dessous, à gauche de la sécante', 4: 'au-dessous, à droite de la sécante' };
const PARA = (t) => `Si deux droites parallèles sont coupées par une sécante, alors les angles ${t} ont la même mesure.`;
const RECI = (t) => `Si deux droites coupées par une sécante forment des angles ${t} de même mesure, alors elles sont parallèles.`;
const ISO = 'Si un triangle est isocèle, alors ses angles à la base ont la même mesure.', ISO2 = 'Si un triangle a deux angles de même mesure, alors il est isocèle.';
const OPP = 'Deux angles opposés par le sommet ont la même mesure.', SOMME = 'La somme des angles d\'un triangle est $180^\\circ$.';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_5G3(q, o) {
const texte = String(q.statement).replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]*>/g, ''), N = o.nombres(texte.replace(/180\^\\circ/g, '')), v = Number(q.answer), F = (l) => tri(v, l);
const vus = [...String(q.statement).matchAll(/>(\d+)°</g)].map((m) => +m[1]);
const oui = 'Compare d\'abord les deux mesures écrites. Des angles de mesures différentes ne prouvent pas un parallélisme.';
switch (q.title) {
case 'Reconnaître une paire d\'angles':
return [
{ a: 'alternes-internes', m: 'Des angles alternes-internes sont tous les deux **entre** les droites, un de chaque côté de la sécante. Vérifie ces deux conditions sur la figure.' },
{ a: 'correspondants', m: 'Des angles correspondants ont deux sommets différents et sont du **même côté** de la sécante. Vérifie ces conditions sur la figure.' },
{ a: 'opposés par le sommet', m: 'Des angles opposés par le sommet ont le même sommet et sont **face à face**. Regarde où sont les sommets de $x$ et de $y$, puis s\'ils se touchent.' },
{ a: 'adjacents supplémentaires', m: 'Des angles adjacents ont le même sommet et sont **côte à côte** : ils se partagent un côté. Est-ce le cas de $x$ et de $y$ ?' }
];
case 'Angles opposés par le sommet':
return F([{ a: 180 - v, m: 'C\'est la mesure d\'un angle voisin, qui forme un angle plat avec l\'angle connu. Ici, les deux angles marqués sont face à face.' },
{ a: [90 - v, v - 90], m: 'Tu as cherché ce qui manque pour faire un angle droit. Ici, les deux angles marqués sont face à face : que sait-on de leurs mesures ?' }]);
case 'Angles et droites parallèles':
return F([{ a: 180 - v, m: 'Tu as calculé l\'angle qui forme un angle plat avec l\'angle connu. Regarde la place des deux angles marqués : sont-ils alternes-internes ou correspondants ?' },
{ a: [90 - v, v - 90], m: 'Tu as cherché ce qui manque pour faire un angle droit. Aucun angle droit n\'est codé sur la figure : pense plutôt aux droites parallèles.' }]);
case 'Parallèles et angle supplémentaire':
return F([{ a: 180 - v, m: 'C\'est la mesure déjà écrite sur la figure. Les deux angles marqués ne sont ni alternes-internes, ni correspondants : il reste une étape.' },
{ a: [90 - vus[0], vus[0] - 90], m: 'Un angle plat mesure $180^\\circ$. Tu as compté à partir de $90^\\circ$, la mesure d\'un angle droit.' }]);
case 'Quelle mesure pour que les droites soient parallèles ?':
return F([vus[0] === v ? { a: 180 - v, m: 'Tu as calculé l\'angle qui forme un angle plat avec l\'angle connu. Or les deux angles marqués sont alternes-internes ou correspondants : quelle condition donne le parallélisme ?' }
: { a: 180 - v, m: 'Tu as recopié la mesure connue. Mais ces deux angles sont du même côté de la sécante, entre les droites : passe par un angle voisin.' }]);
case 'Démontrer que deux droites sont parallèles': case 'Défi : les droites sont-elles parallèles ?': case 'Angles alternes-internes et parallélisme': {
const defi = /^Défi/.test(q.title);
return [
{ a: /somme des deux angles/, m: defi ? 'Deux angles dont la somme est $180^\\circ$ peuvent servir, mais fais l\'addition : que trouves-tu ?' : 'La phrase du cours parle de deux angles **égaux**, pas d\'une somme de $180^\\circ$. Compare les deux mesures.' },
{ a: /On ne peut/, m: 'L\'écart entre les droites n\'est pas nécessaire : une seule paire d\'angles bien choisie permet de répondre.' },
{ a: /presque/, m: '« Presque égaux » ne suffit pas : avec un petit écart entre les angles, les droites finissent par se couper, plus loin.' },
{ a: /toujours/, m: 'Deux angles alternes-internes ne sont pas toujours égaux : cela dépend justement des droites.' },
{ a: /^Oui : les angles/, m: defi ? 'Calcule d\'abord l\'angle voisin d\'un des deux angles marqués. Compare-le ensuite, au degré près, à l\'autre angle.' : oui },
{ a: /^Non/, m: defi ? 'Les deux angles marqués ne forment pas une paire connue. Calcule l\'angle voisin de l\'un d\'eux avant de comparer.' : 'Relis les deux mesures écrites sur la figure, puis compare-les : sont-elles vraiment différentes ?' }
].map((f) => (q.title[0] === 'A' && String(f.a) === '/On ne peut/' ? { a: f.a, m: 'Une seule paire d\'angles alternes-internes permet déjà de répondre. Les angles correspondants ne sont pas nécessaires.' } : f));
}
case 'Somme des angles d\'un triangle': {
const [a, b] = N;
return F([{ a: a + b, m: 'C\'est la somme des deux angles connus. Il reste à trouver ce qui manque pour faire $180^\\circ$.' },
{ a: [180 - a, 180 - b], m: 'Tu as retiré un seul des deux angles connus. Le troisième angle est ce qui reste quand on retire les **deux**.' },
{ a: 360 - a - b, m: 'Tu es parti de $360^\\circ$, la mesure d\'un tour complet. La somme des angles d\'un triangle est $180^\\circ$.' },
{ a: [a, b], m: 'C\'est un des angles donnés. Relis le nom de l\'angle demandé.' }]);
}
case 'Angles d\'un triangle rectangle': {
const [a] = N;
return F([{ a, m: 'C\'est l\'angle donné. Les deux angles aigus d\'un triangle rectangle ne sont pas toujours égaux : cherche ce qui manque.' },
{ a: 180 - a, m: 'Tu as oublié l\'angle droit : il compte lui aussi dans la somme des trois angles.' },
{ a: 90 + a, m: 'Tu as additionné l\'angle droit et l\'angle connu. Il reste à calculer ce qui manque pour faire $180^\\circ$.' }]);
}
case 'Angles d\'un triangle équilatéral': case 'Angles d\'un triangle rectangle isocèle': {
if (q.fautes) return [];
const equi = /équilatéral/.test(q.title), un = equi && !/carré/.test(q.statement) ? 60 : equi ? 0 : 45;
return F([{ a: un, m: 'C\'est bien la mesure d\'un angle du triangle, mais la question porte sur un autre angle. Relis-la, ou fais un dessin.' },
{ a: 180, m: equi ? '$180^\\circ$, c\'est la somme des trois angles du triangle. Combien d\'angles égaux se la partagent ?' : '$180^\\circ$, c\'est la somme des trois angles du triangle $RST$. L\'angle droit en prend déjà une partie : commence par le retirer.' },
{ a: 90, m: /carré/.test(q.statement) ? 'C\'est l\'angle du carré seul. L\'angle demandé réunit deux angles côte à côte.' : equi ? '$90^\\circ$, c\'est la mesure d\'un angle droit. Un triangle équilatéral n\'en a pas : ses trois angles sont égaux.' : '$90^\\circ$, c\'est la mesure de l\'angle droit, en $R$. Relis quel angle est demandé.' },
/carré|équilatéral \$STU/.test(q.statement) ? { a: 60, m: 'C\'est l\'angle du triangle équilatéral seul. L\'angle demandé réunit deux angles côte à côte.' } : { a: equi ? 45 : 60, m: equi ? '$45^\\circ$, c\'est un angle aigu du triangle rectangle isocèle. Ici, les **trois** angles sont égaux.' : '$60^\\circ$, c\'est l\'angle d\'un triangle équilatéral. Ici, un des angles est droit.' }]);
}
case 'Angles d\'un triangle isocèle (Sommet principal connu)': case 'Angles dans un triangle isocèle': {
const [s] = N;
return F([{ a: 180 - s, m: 'C\'est la somme des deux angles à la base. Il reste à la partager entre ces deux angles égaux.' },
{ a: s, m: 'C\'est l\'angle au sommet principal. Les deux angles égaux sont ceux de la base : calcule d\'abord leur somme.' },
{ a: 180 - 2 * s, m: 'Tu as compté deux fois l\'angle au sommet principal. Il n\'y en a qu\'un : ce sont les angles à la base qui vont par deux.' },
{ a: 90 - s, m: 'Tu es parti de $90^\\circ$. Le triangle n\'est pas rectangle : pars de la somme des trois angles, $180^\\circ$.' }]);
}
case 'Angles d\'un triangle isocèle (Angle à la base connu)': {
const [b] = N;
return F([{ a: 180 - b, m: 'Tu as retiré un seul angle à la base. Le triangle en a deux, et ils ont la même mesure.' },
{ a: 2 * b, m: 'C\'est la somme des deux angles à la base. Il reste à trouver ce qui manque pour faire $180^\\circ$.' },
{ a: (180 - b) / 2, m: 'Tu as pris l\'angle donné pour l\'angle au sommet principal. Relis : c\'est un angle **à la base**.' },
{ a: b, m: 'C\'est la mesure de l\'autre angle à la base. On demande l\'angle au sommet principal, $\\widehat{E}$.' }]);
}
case 'Angles adjacents supplémentaires': {
const [a] = N;
return F([{ a, m: 'C\'est l\'angle connu. Les deux angles sont côte à côte, pas face à face : rien ne dit qu\'ils sont égaux.' },
{ a: 90 - a, m: 'Tu as calculé le **complémentaire**, à partir de $90^\\circ$. Un angle plat est deux fois plus grand.' },
{ a: 360 - a, m: 'Tu es parti de $360^\\circ$, un tour complet. Un angle plat est un demi-tour.' }]);
}
case 'Parallèles et somme des angles d\'un triangle': {
const [a, c] = N;
return F([{ a: a + c, m: 'C\'est la somme de deux angles du triangle. Il reste à trouver ce qui manque pour faire $180^\\circ$.' },
{ a: [180 - a, 180 - c], m: 'Tu as retiré un seul angle. Dans le triangle $ABC$, on connaît $\\widehat{ACB}$, et les parallèles donnent aussi $\\widehat{ABC}$.' },
{ a: 180 - 2 * c, m: 'Tu as fait comme si le triangle était isocèle. Rien ne le dit : utilise les parallèles pour trouver $\\widehat{ABC}$.' },
{ a: [a, c], m: 'C\'est une des mesures données. On demande l\'angle de sommet $A$ dans le triangle $ABC$.' }]);
}
case 'Défi : angle entre deux parallèles': {
const [a, b] = vus;
if (!b) return [];
return F([{ a: 180 - a - b, m: 'Tu as fait comme si $A$, $M$ et $B$ formaient un triangle avec les deux angles marqués. Trace plutôt par $M$ une parallèle à $(d)$.' },
{ a: 360 - a - b, m: 'Tu as retiré les deux angles d\'un tour complet : c\'est l\'autre angle en $M$, à l\'extérieur. On demande celui qui est marqué.' },
{ a: [a, b], m: 'C\'est une des mesures de la figure. La parallèle à $(d)$ passant par $M$ partage $\\widehat{AMB}$ en **deux** angles.' },
{ a: Math.abs(a - b), m: 'Tu as soustrait les deux mesures. Trace la parallèle passant par $M$ : les deux angles obtenus sont-ils l\'un dans l\'autre ou côte à côte ?' }]);
}
case 'Défi : triangle isocèle entre deux parallèles': {
const [a] = N;
return F([{ a: 180 - a, m: 'Tu as retiré un seul angle à la base. Le triangle est isocèle en $A$ : il en a deux, de même mesure.' },
{ a: (180 - a) / 2, m: 'Tu as pris l\'angle donné pour l\'angle au sommet principal. Les parallèles donnent en fait un angle **à la base**, $\\widehat{ABC}$.' },
{ a, m: 'C\'est la mesure de $\\widehat{ABC}$, grâce aux parallèles. On demande l\'angle au sommet principal, $\\widehat{BAC}$.' },
{ a: 2 * a, m: 'C\'est la somme des deux angles à la base. Il reste à trouver ce qui manque pour faire $180^\\circ$.' }]);
}
case 'Défi : Déduction d\'angle sur figure combinée en plusieurs étapes': case 'Défi : Déduction d\'angle sur figure combinée': {
const [b, c, e] = N, x = 90 - b, y = 180 - x - c;
return F([{ a: x, m: 'C\'est la mesure de $\\widehat{BCA}$, la première étape. Continue : utilise maintenant l\'angle plat de sommet $C$.' },
{ a: y, m: 'C\'est la mesure de $\\widehat{DCE}$, la deuxième étape. Il reste à utiliser le triangle $CDE$.' },
{ a: y + e, m: 'C\'est la somme de deux angles du triangle $CDE$. Il reste à trouver ce qui manque pour faire $180^\\circ$.' },
{ a: [b, c, e], m: 'C\'est une des mesures données. Il faut trois étapes : le triangle $ABC$, l\'angle plat en $C$, puis le triangle $CDE$.' }]);
}
case 'Trouver l\'erreur : angles et parallèles':
return [1, 2, 3].filter((i) => i !== v).map((i) => ({ a: String(i), m: 'Ce n\'est pas la première ligne fausse. Refais le calcul toi-même, étape par étape, puis compare chaque ligne à la tienne.' }));
case 'Corriger l\'erreur : angles et parallèles': {
const a = 180 - v, faux = Number((String(q.statement).match(/Ligne 3\*\* : \$y = (\d+)/) || [])[1]);
return F([{ a: faux, m: 'C\'est le résultat du travail de l\'élève, et il contient une erreur. Cherche d\'abord la première ligne fausse.' },
{ a, m: 'C\'est la mesure de $x$. On demande $y$, l\'angle qui forme un angle plat avec $x$.' },
{ a: 90 - a, m: 'Un angle plat mesure $180^\\circ$. Tu as compté à partir de $90^\\circ$, la mesure d\'un angle droit.' }]);
}
default: return [];
}
},
familles_5G3() {
return {
1: [
() => {
const s = pick([58, 64, 70, 110, 116, 122]), h = 96, k = h / 2 / Math.tan(s * PI), P = { d: [150 + k, 0], e: [150 - k, h] };
const num = melange([1, 2, 3, 4, 5, 6, 7, 8]), Q = [...[1, 2, 3, 4].map((i) => ['d', i]), ...[1, 2, 3, 4].map((i) => ['e', i])].map(([p, i], j) => ({ p, i, n: num[j] }));
const dedans = (x) => (x.p === 'd' ? x.i > 2 : x.i < 3), cote = (x) => (x.i === 1 || x.i === 4 ? 'droite' : 'gauche'), oppose = (i) => (i + 1) % 4 + 1;
const [mot, regle, choisir] = pick([
['alterne-interne avec', 'Des angles alternes-internes sont tous les deux entre les droites, un de chaque côté de la sécante.', (x) => Q.find((y) => y.p !== x.p && dedans(y) && cote(y) !== cote(x))],
['correspondant à', 'Des angles correspondants sont du même côté de la sécante, à la même place sur chaque droite.', (x) => Q.find((y) => y.p !== x.p && y.i === x.i)],
['opposé par le sommet à', 'Des angles opposés par le sommet ont le même sommet et sont face à face.', (x) => Q.find((y) => y.p === x.p && y.i === oppose(x.i))]]);
const x = pick(mot[0] === 'a' ? Q.filter(dedans) : Q), y = choisir(x);
const dire = (z) => {
if (z === x) return 'C\'est l\'angle de départ. On cherche l\'autre angle de la paire.';
if (z.p === x.p) return z.i === oppose(x.i) ? 'Ces deux angles sont face à face, au même sommet : ils sont opposés par le sommet.' : 'Ces deux angles sont côte à côte, au même sommet : ils forment un angle plat.';
if (z.i === x.i) return 'Ces deux angles sont du même côté de la sécante, à la même place sur chaque droite : ils sont correspondants.';
if (dedans(z) && dedans(x)) return cote(z) === cote(x) ? 'Ces deux angles sont bien entre les droites, mais du **même côté** de la sécante.' : 'Ces deux angles sont entre les droites, un de chaque côté de la sécante : ils sont alternes-internes.';
return 'Regarde deux choses : cet angle est-il entre les deux droites ? De quel côté de la sécante est-il ?';
};
const bouts = (p) => L(20, P[p][1], 280, P[p][1]);
const vu = fig(`Deux droites (d) et (d') coupées par une sécante ; huit angles numérotés. ${['d', 'e'].map((p) => `Sur (d${p === 'e' ? '\'' : ''}) : ${Q.filter((z) => z.p === p).map((z) => `angle ${z.n} ${PLACE[z.i]}`).join(' ; ')}.`).join(' ')} L'angle ${x.n} est colorié.`,
coin(P[x.p], ...secteur(s, x.i), C.bleu, '', 30) + bouts('d') + bouts('e') + trait(dir(P.d, s, 46), dir(P.e, 180 + s, 46))
+ Q.map((z) => { const [a, b] = secteur(s, z.i), M = dir(P[z.p], (a + b) / 2, 20); return T(M[0], M[1] + 5, z.n, { g: 700, c: z === x ? C.bleu : C.encre }); }).join('') + T(290, 5, '(d)', { a: 'start' }) + T(290, h + 5, '(d\')', { a: 'start' }));
return exo({
title: 'Huit angles numérotés', skill: 'Reconnaître des angles alternes-internes, correspondants ou opposés',
statement: `Quel angle est **${mot}** l'angle $${x.n}$ ?${vu}*Écrire son numéro.*`, answer: String(y.n),
hint1: regle, hint2: `L'angle $${x.n}$ est sur $(${x.p === 'd' ? 'd' : 'd\''})$, ${PLACE[x.i]}. Où doit se trouver l'autre ?`,
solution: `${regle}\n\nL'angle $${x.n}$ est sur $(${x.p === 'd' ? 'd' : 'd\''})$, ${PLACE[x.i]}. L'angle $${y.n}$ est sur $(${y.p === 'd' ? 'd' : 'd\''})$, ${PLACE[y.i]}.\n\nC'est donc l'angle $${y.n}$.`,
fautes: Q.filter((z) => z !== y).map((z) => ({ a: String(z.n), m: dire(z) }))
});
},
() => {
const a = rnd(25, 110, [60, 90]), duo = (S) => cherche(() => { const b = rnd(18, 140); return [b, S - b]; }, ([b, c]) => c >= 18 && b < 142 && c < 142 && ![b, c].includes(a) && b !== c), ecrit = (t) => liste(t.map(D)), bon = duo(180 - a);
return qcm({
title: 'Trois angles pour un triangle', skill: 'Utiliser la somme des angles d\'un triangle',
statement: `Un triangle a un angle de ${D(a)}. Quelles mesures sont possibles pour ses deux autres angles ?`,
bon: ecrit(bon),
faux: melange([[duo(180), 'À eux deux, ces angles font déjà $180^\\circ$. Il ne reste rien pour l\'angle donné dans l\'énoncé.'],
...melange([190, 170, 200, 160]).slice(0, 2).map((S) => [duo(S - a), `Ajoute l'angle donné à ces deux mesures : on trouve $${S}^\\circ$. Est-ce la somme des angles d'un triangle ?`])]).map(([t, m]) => [ecrit(t), m]),
hint1: 'Que sait-on de la somme des trois angles d\'un triangle ?', hint2: `Les deux autres angles se partagent ce qui reste : $180^\\circ - ${d(a)}$.`,
solution: `La somme des trois angles est $180^\\circ$. Les deux autres angles ont donc pour somme $180^\\circ - ${d(a)} = ${d(180 - a)}$.\n\nOn additionne : $${d(bon[0])} + ${d(bon[1])} = ${d(180 - a)}$. C'est la seule proposition qui convient.`
});
},
() => {
const [mot, S, n] = pick([['droit', 90, 1], ['droit', 90, 2], ['plat', 180, 2], ['plat', 180, 2], ['plein', 360, 2], ['plein', 360, 3]]);
const p = cherche(() => { const l = Array.from({ length: n }, () => rnd(n === 2 && S === 90 ? 23 : 25, S === 90 ? 65 : S === 180 ? 95 : 150)); return [...l, S - l.reduce((a, b) => a + b, 0)]; },
(l) => l[n] >= (S === 90 ? 23 : 28) && l[n] < 172 && new Set(l).size === l.length && !l.includes(90) && !l.includes(180) && Math.min(...l) >= 23);
const x = p[n], reste = S - x, ordreP = melange(p.map((m, i) => ({ m, q: i === n }))), O = [0, 0], R = 84; let a = S === 360 ? pick([15, 70, 200]) : 0, s = '';
const debut = a;
for (const z of ordreP) { s += coin(O, a, a + z.m, z.q ? C.vert : C.bleu, z.q ? '?' : `${z.m}°`, Math.min(...p) < 36 ? 50 : S === 90 ? 40 : 30); a += z.m; }
a = debut; for (const z of ordreP) { s += trait(O, dir(O, a, R)); a += z.m; }
if (S !== 360) s += trait(O, dir(O, S, R));
const connus = p.slice(0, n);
return exo({
title: 'Compléter un angle droit, plat ou plein', skill: 'Connaître la mesure d\'un angle droit, plat ou plein',
statement: `Les angles coloriés forment ensemble un angle **${mot}**. Combien de degrés mesure l'angle marqué « ? » ?${fig(`Des angles côte à côte, de même sommet, forment un angle ${mot}. Dans l'ordre : ${ordreP.map((z) => (z.q ? 'un angle marqué d\'un point d\'interrogation' : `un angle de ${z.m} degrés`)).join(', ')}.`, s)}`,
answer: String(x),
hint1: `Combien mesure un angle ${mot} ? Pense ${S === 90 ? 'au coin d\'une feuille' : S === 180 ? 'à deux demi-droites dans le prolongement l\'une de l\'autre' : 'à un tour complet'}.`,
hint2: n === 1 ? `Un angle ${mot} mesure ${D(S)}. Que manque-t-il à ${D(connus[0])} ?` : `Un angle ${mot} mesure ${D(S)}. Additionne d'abord les angles connus : $${connus.map(d).join(' + ')}$.`,
solution: `Un angle ${mot} mesure ${D(S)}.\n\n${n === 1 ? '' : `Les angles connus mesurent ensemble $${connus.map(d).join(' + ')} = ${d(reste)}$.\n\n`}L'angle marqué « ? » mesure $${d(S)} - ${d(reste)} = ${d(x)}$.`,
fautes: tri(x, [
n > 1 && { a: reste, m: 'C\'est la somme des angles connus. Il reste à trouver ce qui manque pour compléter l\'angle.' },
{ a: connus, m: 'C\'est la mesure d\'un angle connu. On cherche l\'angle marqué « ? ».' },
{ a: [90, 180, 360].filter((t) => t !== S).map((t) => t - reste), m: 'Vérifie le total de départ : droit, plat et plein sont trois angles différents. Lequel est un quart de tour ? Un demi-tour ? Un tour ?' },
n > 1 && { a: connus.map((c) => S - c), m: 'Tu n\'as retiré qu\'un seul des angles connus.' }
].filter(Boolean))
});
}
],
2: [
() => {
const cote = Math.random() < 0.7, [A, B] = cherche(() => [pick([30, 60, 90]), pick([45, 45, 90])], ([a, b]) => (cote ? a + b < 180 : a !== b)), x = cote ? A + B : Math.abs(A - B), O = [0, 0], H = 128;
const cA = { 30: [H, H * Math.cos(30 * PI)], 60: [H, H / 2], 90: [H * Math.cos(30 * PI), H / 2] }[A], cB = { 45: [H, H / Math.SQRT2], 90: [H / Math.SQRT2, H / Math.SQRT2] }[B];
const base = 10 * rnd(0, 35), sA = pick([1, -1]), sB = cote ? -sA : sA, eq = (m, [u, v], sens, c) => {
const P = dir(O, base, u), Q = dir(O, base + sens * m, v), S = m === 90 ? O : Math.abs(u * Math.cos(m * PI) - v) < 0.5 ? Q : P, reste = [O, P, Q].filter((X) => X !== S);
return polygone([O, P, Q], { fond: c, f: 0.16, c, w: 2.4 }) + droit(S, ...reste, { c });
};
const [lo, hi] = [base + sA * A, base + sB * B].sort((u, v) => u - v), loin = dir(O, cote ? base : base + sA * Math.max(A, B) / 2, -15);
const petit = { 30: 'son plus petit angle', 60: 'le plus grand de ses deux angles aigus', 90: 'son angle droit' }[A], autre = { 45: 'un angle aigu', 90: 'son angle droit' }[B];
const vu = fig(`Une équerre bleue et une équerre rouge ont le même sommet O et un côté commun. ${cote ? 'Elles sont côte à côte.' : 'Elles sont posées l\'une sur l\'autre.'} En O, l'équerre bleue a ${petit} et l'équerre rouge a ${autre}. Un arc vert marque l'angle ${cote ? 'formé par les deux équerres réunies' : 'entre les deux côtés qui ne sont pas communs'}.`,
eq(A, cA, sA, C.bleu) + eq(B, cB, sB, C.rouge) + coin(O, lo, hi, C.vert, '?', cote ? 26 : x < 20 ? 92 : x < 40 ? 50 : 32) + point(O) + T(loin[0], loin[1] + 5, 'O', { g: 700 }));
const calcul = cote ? `${d(A)} + ${d(B)}` : `${d(Math.max(A, B))} - ${d(Math.min(A, B))}`, mauvais = { 30: 60, 60: 30, 90: 0 }[A], f = (a, b) => (cote ? a + b : Math.abs(a - b));
return exo({
title: 'Deux équerres', skill: 'Connaître les angles des équerres',
statement: `L'équerre bleue a des angles de $30^\\circ$, $60^\\circ$ et $90^\\circ$. L'équerre rouge a des angles de $45^\\circ$, $45^\\circ$ et $90^\\circ$. On les pose ${cote ? 'côte à côte' : 'l\'une sur l\'autre'}.${vu}Combien de degrés mesure l'angle marqué « ? » ?`,
answer: String(x),
hint1: `Regarde le point $O$ : quel angle de chaque équerre y est placé ? Ensuite, ces deux angles ${cote ? 's\'ajoutent-ils ou se retirent-ils' : 'se retirent-ils ou s\'ajoutent-ils'} ?`,
hint2: `En $O$, l'équerre bleue a ${petit}, et l'équerre rouge a ${autre}.`,
solution: `En $O$, l'équerre bleue a ${petit} : ${D(A)}. L'équerre rouge a ${autre} : ${D(B)}.\n\nLes équerres sont ${cote ? 'côte à côte : on additionne' : 'l\'une sur l\'autre : on soustrait'}. L'angle marqué mesure $${calcul} = ${d(x)}$.`,
fautes: tri(x, [
{ a: [A, B], m: 'C\'est l\'angle d\'une seule équerre. L\'angle marqué dépend des deux.' },
mauvais && { a: f(mauvais, B), m: `En $O$, tu as pris l'autre angle aigu de l'équerre bleue. Compare-les : lequel est le plus ouvert ?` },
{ a: cote ? Math.abs(A - B) : A + B, m: cote ? 'Tu as soustrait les deux angles. Les équerres ne se recouvrent pas : elles sont côte à côte.' : 'Tu as additionné les deux angles. Or les équerres se recouvrent : l\'angle marqué est plus petit que le plus grand des deux.' },
].filter(Boolean))
});
},
() => {
const T5 = { equi: 'équilatéral', ri: 'rectangle et isocèle', r: 'rectangle, mais pas isocèle', i: 'isocèle, mais ni rectangle ni équilatéral', q: 'ni isocèle, ni rectangle' };
const type = pick(['equi', 'ri', 'r', 'r', 'r', 'i', 'i', 'i', 'q', 'q', 'q']);
const [a, b] = type === 'equi' ? [60, 60] : type === 'ri' ? pick([[45, 90], [90, 45], [45, 45]]) : cherche(() => {
if (type === 'r') { const u = rnd(18, 72, [45]); return [u, 90 - u]; }
if (type === 'i') { const u = rnd(25, 80, [45, 60]); return melange([u, 180 - 2 * u]); }
const u = rnd(28, 78), w = pick([rnd(87, 93, [90]) - u, 180 - 2 * u + pick([-2, 2, 4]), rnd(30, 80)]); return melange([u, w]);
}, ([u, w]) => { const t = 180 - u - w, l = [u, w, t]; return u > 10 && w > 10 && t > 10 && (type !== 'q' || (!l.includes(90) && new Set(l).size === 3)); });
const c = 180 - a - b, l = [a, b, c], nomT = pick(['ABC', 'EFG', 'RST', 'KLM', 'MNP']), dit = {
equi: 'Dans un triangle équilatéral, les trois angles sont égaux. Calcule le troisième angle, puis compare les trois.',
ri: 'Il faudrait un angle droit **et** deux angles égaux. Calcule le troisième angle, puis vérifie les deux conditions.',
r: 'Calcule le troisième angle. Il faudrait un angle droit exactement, et trois angles différents.',
i: 'Calcule le troisième angle. Il faudrait deux angles exactement égaux, pas d\'angle droit, et pas trois angles égaux.',
q: 'Les deux angles donnés ne suffisent pas pour juger. Calcule le troisième angle, puis compare les trois.' };
const raison = { equi: 'Ils sont tous les trois égaux', ri: 'Il y a un angle droit et deux angles égaux', r: 'Il y a un angle droit, et les trois angles sont différents', i: 'Deux angles sont égaux, et aucun angle n\'est droit', q: 'Ils sont tous différents, et aucun n\'est droit' }[type];
return qcm({
title: 'Nature d\'un triangle d\'après deux angles', skill: 'Reconnaître un triangle particulier par ses angles',
statement: `Dans le triangle $${nomT}$, $\\widehat{${nomT[0]}} = ${d(a)}$ et $\\widehat{${nomT[1]}} = ${d(b)}$. Quelle est la nature de ce triangle ?`,
bon: T5[type], faux: melange(Object.keys(T5).filter((k) => k !== type)).sort((u, w) => (w === 'q') - (u === 'q')).map((k) => [T5[k], dit[k]]),
hint1: `Il manque un angle. Calcule $\\widehat{${nomT[2]}}$ avant de conclure.`, hint2: `$\\widehat{${nomT[2]}} = 180^\\circ - ${d(a)} - ${d(b)}$. Y a-t-il un angle droit ? Des angles égaux ?`,
solution: `On calcule le troisième angle :\n\n$\\widehat{${nomT[2]}} = 180^\\circ - ${d(a + b)} = ${d(c)}$.\n\nLes angles mesurent ${liste(l.map(D))}. ${raison}.\n\nLe triangle est donc ${T5[type]}.`
});
},
() => {
const p = prenom(), m = rnd(38, 128, [90]), t = pick(['alternes-internes', 'correspondants']), u = t === 'correspondants' ? 'alternes-internes' : 'correspondants', nT = pick(['EFG', 'RST', 'KLM']), b = rnd(35, 75, [60, 45]);
const sens = 'Lis cette phrase dans l\'ordre. Ce qui suit « si » doit être ce que l\'on sait, et ce qui suit « alors » ce que l\'on veut démontrer.';
const place = 'Cette phrase parle d\'une autre paire d\'angles que celle du texte. Relis leur nom.', autres = [[OPP, 'Ces angles n\'ont pas le même sommet : ils ne sont pas opposés par le sommet.'], [SOMME, 'Le texte ne parle pas des trois angles d\'un triangle.']];
const [dit, bon, faux] = pick([
[`Les droites $(d)$ et $(d')$ sont parallèles. Les angles $x$ et $y$ sont ${t} et $x = ${d(m)}$, donc $y = ${d(m)}$.`, PARA(t), [[RECI(t), sens], [PARA(u), place], autres[0]]],
[`Les angles $x$ et $y$ sont ${t}. De plus, $x = ${d(m)}$ et $y = ${d(m)}$, donc les droites $(d)$ et $(d')$ sont parallèles.`, RECI(t), [[PARA(t), sens], [RECI(u), place], autres[0]]],
[`Le triangle $${nT}$ est isocèle en $${nT[0]}$ et $\\widehat{${nT[1]}} = ${d(b)}$, donc $\\widehat{${nT[2]}} = ${d(b)}$.`, ISO, [[ISO2, sens], [PARA(t), 'Aucune droite parallèle n\'est citée dans ce texte.'], [SOMME, 'Le texte n\'utilise pas la somme des trois angles : il compare deux angles.']]],
[`Dans le triangle $${nT}$, $\\widehat{${nT[1]}} = ${d(b)}$ et $\\widehat{${nT[2]}} = ${d(b)}$, donc $${nT[0]}${nT[1]} = ${nT[0]}${nT[2]}$.`, ISO2, [[ISO, sens], [SOMME, 'La somme des angles donnerait le troisième angle. Ici, on conclut sur des **longueurs**.'], [RECI(t), 'La conclusion du texte porte sur deux longueurs, pas sur des droites parallèles.']]],
[`Les segments $[AB]$ et $[CD]$ se coupent en $O$ et $\\widehat{AOC} = ${d(m)}$, donc $\\widehat{BOD} = ${d(m)}$.`, OPP, [[PARA(t), 'Les deux segments se coupent en $O$ : aucune droite parallèle n\'est citée dans ce texte.'], [RECI(t), 'La conclusion du texte est une mesure d\'angle, pas un parallélisme.'], [SOMME, 'Le texte ne parle pas des trois angles d\'un triangle.']]]
]);
return qcm({
title: 'Quelle phrase du cours justifie ?', skill: 'Choisir entre une propriété et sa réciproque',
statement: `${p.nom} écrit :\n\n« ${dit} »\n\nQuelle phrase du cours justifie ce « donc » ?`, bon, faux,
hint1: 'Sépare ce que l\'on sait (avant « donc ») de ce que l\'on démontre (après « donc »).', hint2: 'Dans une phrase « si…, alors… », ce que l\'on sait vient après « si », et la conclusion vient après « alors ».',
solution: `On regarde ce qui est écrit avant « donc », puis après.\n\nLa phrase qui va de ce que l'on sait à ce que l'on veut démontrer est : « ${bon} »`
});
}
],
3: [
() => {
const NOMS = ['e', 'f', 'g', 'h'], u = rnd(76, 86), s = 81, e = pick([-4, -3, 3, 4]), g = pick([0, 1, 2]);
const pair = () => pick([2, 4]), impair = () => pick([1, 3]);
const [P, Q] = g ? [{ q: impair(), v: u }, { q: pair(), v: 180 - u }] : [{ q: 1, v: u }, { q: 3, v: u }];
const R = g ? { q: pair(), v: u } : { q: pair(), v: u }, S = pick([{ q: impair(), v: u + e }, { q: pair(), v: 180 - u + e }]);
const l = melange([{ ...P, ok: 1 }, { ...Q, ok: 1 }, { ...R, leurre: 1 }, S]), H = 72, W = 270, X = (i) => 135 + (1.5 - i) * H / Math.tan(s * PI), nomP = (i, j) => `$(${NOMS[i]})$ et $(${NOMS[j]})$`;
const un = l.map((x) => (x.q % 2 ? x.v : 180 - x.v)), couples = []; for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) couples.push([i, j]);
const bon = couples.find(([i, j]) => un[i] === un[j]), vu = fig(`Quatre droites (e), (f), (g) et (h), de haut en bas, coupées par une sécante. Un angle est marqué sur chacune. ${l.map((x, i) => `Sur (${NOMS[i]}) : ${x.v} degrés, ${PLACE[x.q]}.`).join(' ')}`,
l.map((x, i) => coin([X(i), i * H], ...secteur(s, x.q), C.bleu, `${x.v}°`, 18) + L(0, i * H, W, i * H) + T(W + 8, i * H + 5, `(${NOMS[i]})`, { a: 'start' })).join('') + trait(dir([X(0), 0], s, 34), dir([X(3), 3 * H], 180 + s, 34)));
const memes = couples.filter(([i, j]) => l[i].v === l[j].v && un[i] !== un[j]), autres = melange(couples.filter((c) => c !== bon && !memes.includes(c)));
const voir = (i) => (l[i].q % 2 ? `Sur $(${NOMS[i]})$, l'angle marqué donne directement ${D(un[i])}.` : `Sur $(${NOMS[i]})$, on calcule l'angle voisin : $180^\\circ - ${d(l[i].v)} = ${d(un[i])}$.`);
return qcm({
title: 'Quelles droites sont parallèles ?', skill: 'Démontrer un parallélisme en passant par un angle voisin',
statement: `Sur cette figure, qui n'est pas en vraie grandeur, deux droites seulement sont parallèles. Lesquelles ?${vu}`,
bon: nomP(...bon), faux: [...memes.map((c) => [nomP(...c), 'Les deux mesures écrites sont égales, mais regarde la **place** des angles : ils ne sont ni alternes-internes, ni correspondants.']),
...autres.map((c) => [nomP(...c), 'Compare des angles placés au même endroit. Pour cela, calcule l\'angle voisin quand il le faut : ici, on ne trouve pas la même mesure.'])],
hint1: 'Pour comparer, choisis une place : par exemple « au-dessus de la droite, à droite de la sécante ». Cherche cet angle sur chacune des quatre droites.',
hint2: 'Deux angles opposés par le sommet sont égaux. Deux angles côte à côte ont pour somme $180^\\circ$.',
solution: `Sur chaque droite, on cherche l'angle placé au-dessus, à droite de la sécante. Il est égal à l'angle marqué, à son opposé par le sommet, ou il forme avec lui un angle plat.\n\n${[0, 1, 2, 3].map(voir).join('\n\n')}\n\nDeux de ces angles correspondants sont égaux : ils mesurent ${D(un[bon[0]])}. Donc ${nomP(...bon)} sont parallèles.`
});
},
() => {
const [a, b] = cherche(() => [rnd(32, 56), rnd(32, 56)], ([x, y]) => Math.abs(x - y) > 3 && Math.abs(x - y) < 16 && x + y !== 90), dessous = Math.random() < 0.5, x = dessous ? 180 - a - b : a + b, h = 132;
const W = 0.52 * h * (1 / Math.tan(a * PI) + 1 / Math.tan(b * PI)), A = [0, 0], B = [W, 0], K = [W - h / Math.tan(b * PI), h], E2 = [h / Math.tan(a * PI), h], t = W / (1 / Math.tan(a * PI) + 1 / Math.tan(b * PI)), O = [t / Math.tan(a * PI), t];
const x0 = Math.min(A[0], K[0]) - 26, x1 = Math.max(B[0], E2[0]) + 26, demande = dessous ? 'AOB' : 'BOD';
const vu = fig(`Table vue de côté. En haut, le plateau (AB). En bas, le sol (CD), parallèle au plateau. Les pieds [AD] et [BC] se croisent en O. L'angle BAD, entre le plateau et le pied [AD], mesure ${a} degrés. L'angle BCD, entre le sol et le pied [BC], mesure ${b} degrés. L'angle ${demande} est marqué d'un point d'interrogation.`,
coinDe(B, A, E2, C.bleu, `${a}°`, 26) + coinDe(B, K, E2, C.rouge, `${b}°`, 26) + (dessous ? coinDe(A, O, B, C.vert, '?', 16) : coinDe(B, O, E2, C.vert, '?', 16))
+ L(x0, 0, x1, 0, { w: 5 }) + L(x0, h, x1, h, { c: C.gris, w: 2 }) + trait(A, E2, { w: 3 }) + trait(B, K, { w: 3 }) + point(O)
+ lettre(A, 'A', 0, -9) + lettre(B, 'B', 0, -9) + lettre(K, 'C', 0, 20) + lettre(E2, 'D', 0, 20) + lettre(O, 'O', dessous ? 0 : -15, dessous ? 21 : 5));
const fin = dessous ? '' : `\n\nLes points $A$, $O$ et $D$ sont alignés : $\\widehat{BOD} = 180^\\circ - ${d(180 - a - b)} = ${d(x)}$.`;
return exo({
title: 'La table à repasser', skill: 'Enchaîner angles alternes-internes et somme des angles',
statement: `Une table à repasser est vue de côté. Le plateau $(AB)$ est parallèle au sol $(CD)$. Les pieds $[AD]$ et $[BC]$ se croisent en $O$.${vu}Calculer ${ang(demande)}, en degrés.`,
answer: String(x),
hint1: 'Regarde le triangle $OAB$. Un seul de ses angles est connu : les parallèles en donnent un deuxième.', hint2: `${ang('ABC')} et ${ang('BCD')} sont alternes-internes : que sait-on de leurs mesures ? ${dessous ? 'Utilise ensuite la somme des angles.' : `Calcule ensuite ${ang('AOB')}, puis l'angle voisin.`}`,
solution: `Les angles ${ang('ABC')} et ${ang('BCD')} sont alternes-internes et $(AB) \\parallel (CD)$. Donc $\\widehat{ABC} = ${d(b)}$.\n\nDans le triangle $OAB$, la somme des angles est $180^\\circ$ :\n\n$\\widehat{AOB} = 180^\\circ - ${d(a)} - ${d(b)} = ${d(180 - a - b)}$.${fin}\n\nL'angle ${ang(demande)} mesure ${D(x)}.`,
fautes: tri(x, [
{ a: dessous ? a + b : 180 - a - b, m: dessous ? 'C\'est la somme des deux angles à la base du triangle $OAB$. Il reste à trouver ce qui manque pour faire $180^\\circ$.' : 'C\'est la mesure de $\\widehat{AOB}$, dans le triangle. On demande l\'angle voisin, $\\widehat{BOD}$.' },
{ a: dessous ? [180 - 2 * a, 180 - 2 * b] : [2 * a, 2 * b], m: 'Tu as fait comme si le triangle $OAB$ était isocèle. Ses angles en $A$ et en $B$ ne sont pas égaux.' },
{ a: [a, b], m: 'C\'est une des mesures données. L\'angle demandé a pour sommet $O$.' },
{ a: [180 - a, 180 - b], m: 'Tu n\'as utilisé qu\'un seul des deux angles donnés. Les parallèles permettent d\'utiliser les deux dans le même triangle.' },
{ a: Math.abs(90 - a - b), m: 'Tu as compté à partir de $90^\\circ$. Rien ne dit que les pieds sont perpendiculaires.' }
])
});
},
() => {
const a = rnd(32, 58, [45]), b = cherche(() => rnd(52, 88), (y) => y !== a && 180 - a - y !== a && 180 - a - y !== y), c = 180 - a - b;
const trapeze = (coins, dit) => { const ca = 1 / Math.tan(a * PI), cb = 1 / Math.tan(b * PI), H = Math.min(118, 240 / (ca + cb)), A = [0, 0], B = [H * ca + 14, 0], K = [14, H], E = [B[0] + H * cb, H]; return fig(`Les droites (AB), en haut, et (CD), en bas, sont coupées par la sécante (BC). Le triangle BCD est tracé. ${dit}`, coins(A, B, K, E) + L(-14, 0, Math.max(B[0], E[0]) + 14, 0) + L(-14, H, Math.max(B[0], E[0]) + 14, H) + trait(B, K) + trait(B, E) + point(A) + lettre(A, 'A', 0, -9) + lettre(B, 'B', 0, -9) + lettre(K, 'C', 0, 20) + lettre(E, 'D', 0, 20)); };
const k = pick([0, 1, 2]);
return ordre([
() => ({
sujet: 'On veut démontrer que la somme des angles d\'un triangle $ABC$ est $180^\\circ$.',
etapes: ['On trace la droite parallèle à $(BC)$ qui passe par $A$. On y place $M$ et $N$, de part et d\'autre de $A$, avec $M$ du côté de $B$.',
'Sur cette droite, les angles $\\widehat{MAB}$, $\\widehat{BAC}$ et $\\widehat{NAC}$ forment un angle plat : leur somme est $180^\\circ$.',
'Dans cette somme, on remplace d\'abord $\\widehat{MAB}$ par $\\widehat{ABC}$ : ils sont alternes-internes et les droites sont parallèles.',
'On remplace ensuite $\\widehat{NAC}$ par $\\widehat{ACB}$, pour la même raison.',
'On obtient $\\widehat{ABC} + \\widehat{BAC} + \\widehat{ACB} = 180^\\circ$.'],
retenir: 'La parallèle rassemble les trois angles du triangle autour du point $A$, où ils forment un angle plat.',
indice: 'Il faut d\'abord construire quelque chose. La dernière étape est l\'égalité que l\'on voulait démontrer.'
}),
() => ({
sujet: `Les droites $(AB)$ et $(CD)$ sont parallèles, $\\widehat{ABC} = ${d(a)}$ et $\\widehat{CDB} = ${d(b)}$. On cherche $\\widehat{CBD}$.${trapeze((A, B, K, E) => coinDe(A, B, K, C.bleu, `${a}°`, 26) + coinDe(B, E, K, C.rouge, `${b}°`, 20), `L'angle ABC mesure ${a} degrés et l'angle CDB mesure ${b} degrés.`)}`,
etapes: ['Les angles $\\widehat{ABC}$ et $\\widehat{BCD}$ sont alternes-internes, et les droites $(AB)$ et $(CD)$ sont parallèles.', `Ces deux angles ont donc la même mesure : $\\widehat{BCD} = ${d(a)}$.`,
`On connaît maintenant deux angles du triangle $BCD$. Leur somme est $${d(a)} + ${d(b)} = ${d(a + b)}$.`, `On retire cette somme de $180^\\circ$ : $\\widehat{CBD} = ${d(c)}$.`],
retenir: 'Les parallèles donnent un deuxième angle du triangle. La somme des angles donne alors le troisième.',
indice: 'On commence par la position de deux angles. On finit par l\'angle cherché.'
}),
() => ({
sujet: `Le triangle $BCD$ est isocèle en $D$, $\\widehat{CDB} = ${d(180 - 2 * a)}$ et $\\widehat{ABC} = ${d(a)}$. Les points $A$ et $D$ sont de part et d'autre de la droite $(BC)$. On veut démontrer que $(AB)$ et $(CD)$ sont parallèles.`,
etapes: [`Dans le triangle $BCD$, les angles en $B$ et en $C$ ont pour somme $180^\\circ - ${d(180 - 2 * a)} = ${d(2 * a)}$.`, `Or ce triangle est isocèle en $D$ : chacun de ces deux angles en mesure la moitié. Donc $\\widehat{BCD} = ${d(a)}$.`,
`On compare cette mesure à celle de $\\widehat{ABC}$, qui est aussi ${D(a)} : les angles $\\widehat{ABC}$ et $\\widehat{BCD}$ sont égaux.`, 'Ces deux angles égaux sont alternes-internes pour les droites $(AB)$ et $(CD)$ et la sécante $(BC)$.', 'Les droites $(AB)$ et $(CD)$ sont donc parallèles.'],
retenir: 'Pour démontrer un parallélisme, on part de deux angles alternes-internes égaux.',
indice: 'Pour démontrer que des droites sont parallèles, il faut d\'abord deux angles égaux. Où trouver le deuxième ?'
})
].map((f) => Object.assign({ titre: 'Justification à remettre dans l\'ordre', competence: 'Enchaîner plusieurs étapes en justifiant', redaction: true }, f()))[k]);
}
],
4: [
() => {
const t = rnd(46, 70, [60]), inverse = Math.random() < 0.45, x = inverse ? t : 180 - 2 * t, w = 74, A = [0, 0], B = [w / Math.tan(t * PI), -w], u = (P, r) => dir(P, 2 * t, r), l = w / Math.sin(2 * t * PI), K = u(A, l);
const g = -122, dr = Math.max(l + 28, B[0] + 66), F1 = u(A, dr), F2 = u(B, dr - B[0]), gris = { c: C.gris, d: '5 4', w: 1.5 };
const vu = fig(`Bande de papier à bords parallèles, pliée le long de [AB]. A est sur le bord du bas, B sur le bord du haut. En pointillés, la partie droite de la bande avant le pliage, avec le point D sur le bord du bas. En bleu, la bande ; en orange, la partie repliée vers la gauche. Le bord replié part de A et coupe le bord du haut en C, à gauche de B. ${inverse ? `L'angle ACB mesure ${180 - 2 * t} degrés, l'angle CBA est marqué d'un point d'interrogation.` : `L'angle CBA mesure ${t} degrés, l'angle ACB est marqué d'un point d'interrogation.`}`,
trait(A, [dr, 0], gris) + trait(B, [dr, -w], gris) + trait([dr, 0], [dr, -w], gris) + polygone([[g, 0], A, B, [g, -w]], { fond: C.bleu, f: 0.12, c: C.bleu }) + polygone([A, B, F2, F1], { fond: C.orange, f: 0.2, c: C.orange })
+ coinDe(K, B, A, inverse ? C.vert : C.encre, inverse ? '?' : `${t}°`, 20) + coinDe(A, K, B, inverse ? C.encre : C.vert, inverse ? `${180 - 2 * t}°` : '?', 17) + trait(A, B, { w: 2.6 }) + point(A) + point(B) + point(K) + point([dr - 28, 0], C.gris)
+ lettre(A, 'A', 0, 20) + lettre(B, 'B', 14, -8) + lettre(K, 'C', -12, -8) + lettre([dr - 28, 0], 'D', 0, 20));
const donne = inverse ? 180 - 2 * t : t, [cible, connu] = inverse ? ['CBA', 'ACB'] : ['ACB', 'CBA'];
return exo({
title: 'La bande de papier pliée', skill: 'Utiliser un pliage, des parallèles et un triangle isocèle',
statement: `Une bande de papier calque a deux bords parallèles. On la plie le long de $[AB]$ : la partie droite, en pointillés, se rabat vers la gauche. Son bord $[AD)$ vient sur $[AC)$.${vu}On sait que $\\widehat{${connu}} = ${d(donne)}$. Calculer ${ang(cible)}, en degrés.`,
answer: String(x),
hint1: 'Le pliage superpose deux angles de sommet $A$ : lesquels ? L\'un d\'eux est aussi alterne-interne avec un angle de sommet $B$.',
hint2: `Le pliage donne $\\widehat{BAC} = \\widehat{BAD}$. Les parallèles donnent $\\widehat{BAD} = \\widehat{CBA}$. Que peut-on dire du triangle $ABC$ ?`,
solution: `Les angles ${ang('CBA')} et ${ang('BAD')} sont alternes-internes, et les bords de la bande sont parallèles : ils sont égaux.\n\nLe pliage superpose ${ang('BAD')} et ${ang('BAC')} : ils sont égaux aussi.\n\nDans le triangle $ABC$, on a donc $\\widehat{BAC} = \\widehat{CBA}$. ${inverse
                ? `À eux deux, ces angles mesurent $180^\\circ - ${d(donne)} = ${d(2 * t)}$.\n\nChacun en mesure la moitié : $\\widehat{CBA} = ${d(t)}$.`
                : `Ils mesurent ${D(t)} chacun.\n\n$\\widehat{ACB} = 180^\\circ - 2 \\times ${d(t)} = ${d(x)}$.`}`,
fautes: tri(x, inverse ? [
{ a: 180 - donne, m: 'C\'est la somme de deux angles du triangle $ABC$. Il reste à voir qu\'ils sont égaux, puis à partager.' },
{ a: donne, m: 'C\'est l\'angle donné. Cherche plutôt ce que le pliage et les parallèles disent des angles en $A$ et en $B$.' },
{ a: [90 - donne, donne / 2, 180 - 2 * donne], m: 'Refais un dessin et marque les angles égaux : les deux angles égaux du triangle $ABC$ sont en $A$ et en $B$.' }
] : [
{ a: 180 - t, m: 'Tu as retiré un seul angle de $180^\\circ$. Dans le triangle $ABC$, l\'angle en $A$ est connu lui aussi, grâce au pliage.' },
{ a: t, m: 'C\'est l\'angle donné. Deux angles du triangle $ABC$ ont cette mesure, mais pas celui de sommet $C$.' },
{ a: 2 * t, m: 'C\'est la somme de deux angles du triangle $ABC$. Il reste à calculer le troisième.' },
{ a: [(180 - t) / 2, 90 - t], m: 'Refais un dessin et marque les angles égaux : les deux angles égaux du triangle $ABC$ sont en $A$ et en $B$.' }
])
});
},
() => {
const [a, b, c] = cherche(() => { const x = rnd(35, 95), y = rnd(35, 95); return [x, y, 180 - x - y]; }, (l) => l[2] >= 35 && l[2] <= 95 && new Set(l).size === 3 && !l.includes(90) && !l.includes(60));
const inverse = Math.random() < 0.4, x = inverse ? a : 180 - c, AB = 118, long = AB * Math.sin(a * PI) / Math.sin(c * PI), k = Math.min(1, 128 / (long * Math.sin(b * PI))), A = [0, 0], B = [AB * k, 0], K = dir(B, 180 - b, long * k);
const p = programme(['avancer jusqu\'à B', `tourner à gauche de ${180 - b} degrés`, 'avancer jusqu\'à C', `tourner à gauche de ${inverse ? 180 - c : '?'} degrés`, 'avancer jusqu\'à A']);
const vu = fig(`Triangle ABC tracé par un robot qui part de A vers B. En B, une ligne en pointillés prolonge [AB]. L'angle entre cette ligne et la direction de C mesure ${180 - b} degrés : c'est l'angle dont tourne le robot.${inverse ? ' L\'angle A du triangle est marqué d\'un point d\'interrogation.' : ` L'angle A du triangle mesure ${a} degrés.`}`,
coin(B, 0, 180 - b, C.orange, `${180 - b}°`, 24) + coinDe(B, A, K, inverse ? C.vert : C.bleu, inverse ? '?' : `${a}°`, 22) + trait(B, [B[0] + 62, 0], { d: '5 4', c: C.gris }) + polygone([A, B, K], { fond: C.bleu, f: 0.06 }) + point(A) + point(B) + point(K) + lettre(A, 'A', -8, 18) + lettre(B, 'B', 0, 20) + lettre(K, 'C', 0, -10));
const ext = `$\\widehat{ABC} = 180^\\circ - ${d(180 - b)} = ${d(b)}$`;
return exo({
title: 'Le robot qui trace un triangle', skill: 'Relier l\'angle dont on tourne et l\'angle d\'un triangle',
statement: `Un robot part de $A$, tourné vers $B$, et suit ce programme pour tracer le triangle $ABC$.${p}En $B$, au lieu de continuer tout droit, il tourne de ${D(180 - b)}.${vu}${inverse ? `Combien de degrés mesure l'angle ${ang('BAC')} du triangle ?` : `On sait que $\\widehat{BAC} = ${d(a)}$. Par quel nombre faut-il remplacer « ? » dans le programme ?`}`,
answer: String(x),
hint1: 'L\'angle dont tourne le robot n\'est pas l\'angle du triangle. Mais ils sont côte à côte : que forment-ils ensemble ?', hint2: `En $B$, l'angle du triangle est ce qui manque à ${D(180 - b)} pour faire un angle plat. ${inverse ? 'Fais de même en $C$.' : 'Calcule ensuite l\'angle du triangle en $C$.'}`,
solution: `En $B$, l'angle dont tourne le robot et l'angle du triangle forment un angle plat : ${ext}.\n\n${inverse ? `De même, en $C$ :\n\n$\\widehat{BCA} = 180^\\circ - ${d(180 - c)} = ${d(c)}$.\n\nLa somme des angles du triangle est $180^\\circ$ :\n\n$\\widehat{BAC} = 180^\\circ - ${d(b)} - ${d(c)} = ${d(a)}$.`
                : `La somme des angles du triangle est $180^\\circ$ :\n\n$\\widehat{BCA} = 180^\\circ - ${d(a)} - ${d(b)} = ${d(c)}$.\n\nEn $C$, le robot tourne donc de $180^\\circ - ${d(c)} = ${d(180 - c)}$.`}`,
fautes: tri(x, inverse ? [
{ a: b + c, m: 'C\'est la somme de deux angles du triangle. Il reste à calculer le troisième.' },
{ a: [b, c], m: 'C\'est un angle du triangle, mais pas celui de sommet $A$. Il reste une étape.' },
{ a: [180 - b, 180 - c], m: 'C\'est un angle dont tourne le robot. On demande un angle **du triangle**.' },
{ a: 180 - a, m: 'C\'est l\'angle dont le robot devrait tourner en $A$ pour se retrouver dans sa position de départ. On demande l\'angle du triangle.' }
] : [
{ a: c, m: 'C\'est l\'angle du triangle en $C$. Le robot, lui, tourne à partir de la direction où il allait tout droit, comme en $B$.' },
{ a: b, m: 'C\'est l\'angle du triangle en $B$. Le « ? » se trouve en $C$ : il reste des étapes.' },
{ a: [a, 180 - b], m: 'C\'est une mesure déjà donnée. L\'angle dont le robot tourne en $C$ dépend des trois angles du triangle.' },
{ a: 180 - a, m: 'C\'est l\'angle dont le robot devrait tourner en $A$. On demande celui dont il tourne en $C$.' },
{ a: a + 180 - b, m: `Tu as utilisé ${D(180 - b)} comme un angle du triangle. C'est l'angle dont tourne le robot, à l'extérieur.` }
])
});
},
() => {
const k = pick([0, 0, 1, 1, 2]), n = k === 2 ? pick([6, 8, 9, 10, 12, 15]) : pick([7, 8, 9, 10, 11, 12, 13, 14, 15]), S = 180 * (n - 2), nS = `$${S >= 1000 ? `${Math.floor(S / 1000)}\\,${String(S % 1000).padStart(3, '0')}` : S}^\\circ$`;
const poly = (m, x) => { const P = Array.from({ length: m }, (_, i) => { const t = 90 - 180 / m * (m % 2 ? 0 : 1) + 360 * i / m; return dir([x, 0], t, 46); }); return polygone(P, { fond: C.bleu, f: 0.12, c: C.bleu, w: 2.2 }) + P.slice(2, m - 1).map((Q) => trait(P[0], Q, { c: C.orange, w: 1.8, d: '5 3' })).join('') + point(P[0]) + T(x, 68, `${m} côtés`, { t: 13 }); };
const vu = fig('Trois polygones. D\'un même sommet partent toutes les diagonales, en pointillés. Le polygone à 4 côtés est coupé en deux triangles par une diagonale. Celui à 5 côtés est coupé par deux diagonales. Celui à 6 côtés est coupé par trois diagonales.', poly(4, 0) + poly(5, 108) + poly(6, 216));
const x = [S, n, S / n][k], q = [`Quelle est la somme des angles d'un polygone à $${n}$ côtés, en degrés ?`, `La somme des angles d'un polygone est ${nS}. Combien ce polygone a-t-il de côtés ?`, `Un polygone régulier a $${n}$ côtés. Tous ses angles sont égaux. Combien de degrés mesure chacun d'eux ?`][k];
const decoupe = `Avec $4$ côtés, on obtient $2$ triangles ; avec $5$ côtés, $3$ triangles ; avec $6$ côtés, $4$ triangles. Il y a toujours deux triangles de moins que de côtés.`;
return exo({
title: 'Découper un polygone en triangles', skill: 'Généraliser la somme des angles d\'un triangle',
statement: `On découpe un polygone en triangles : on trace toutes les diagonales qui partent d'un même sommet.${vu}${q}`, answer: String(x),
hint1: 'Compte les triangles dans chaque dessin. Quel lien vois-tu entre le nombre de côtés et le nombre de triangles ?',
hint2: [`Combien de triangles obtient-on avec $${n}$ côtés ? La somme des angles de chacun est $180^\\circ$.`, 'Chaque triangle apporte $180^\\circ$. Cherche d\'abord le nombre de triangles.', `Calcule d'abord la somme de tous les angles, avec le nombre de triangles. Partage-la ensuite en $${n}$.`][k],
solution: `${decoupe}\n\n${[`Avec $${n}$ côtés, on obtient $${n - 2}$ triangles. La somme des angles est $${n - 2} \\times 180^\\circ = ${nS.slice(1)}.`,
                `Chaque triangle apporte $180^\\circ$, et $${nS.slice(1, -7)} \\div 180 = ${n - 2}$ : il y a $${n - 2}$ triangles.\n\nLe polygone a deux côtés de plus : il a $${n}$ côtés.`,
                `Avec $${n}$ côtés, on obtient $${n - 2}$ triangles. La somme des angles est $${n - 2} \\times 180^\\circ = ${nS.slice(1)}.\n\nLes $${n}$ angles sont égaux : chacun mesure $${nS.slice(1, -7)} \\div ${n} = ${S / n}$ degrés.`][k]}`,
fautes: tri(x, [[
{ a: 180 * n, m: 'Tu as compté autant de triangles que de côtés. Vérifie sur les dessins : est-ce vrai avec $4$ côtés ?' },
{ a: 180 * (n - 1), m: 'Tu as compté un triangle de trop. Vérifie ta règle sur le polygone à $4$ côtés.' },
{ a: 180 * (n - 3), m: 'C\'est le nombre de **diagonales** multiplié par $180$. Compte les triangles, pas les traits.' },
{ a: n - 2, m: 'C\'est le nombre de triangles. Quelle est la somme des angles de chacun d\'eux ?' },
{ a: 360, m: '$360^\\circ$, c\'est la somme des angles d\'un quadrilatère. Ici, il y a plus de triangles.' }
], [
{ a: n - 2, m: 'C\'est le nombre de triangles. On demande le nombre de côtés : regarde sur les dessins le lien entre les deux.' },
{ a: [n - 1, n - 3, n - 4], m: 'Vérifie ta règle sur le polygone à $4$ côtés, qui donne $2$ triangles : elle ne convient pas.' }
], [
{ a: 180, m: 'Tu as compté autant de triangles que de côtés. Vérifie sur les dessins : est-ce vrai avec $4$ côtés ?' },
{ a: S, m: 'C\'est la somme de tous les angles. On demande la mesure d\'un seul.' },
{ a: 360 / n, m: 'Tu as partagé un tour complet, $360^\\circ$. C\'est la somme des angles qu\'il faut partager : calcule-la avec les triangles.' },
{ a: 60, m: '$60^\\circ$, c\'est l\'angle d\'un triangle équilatéral. Plus un polygone régulier a de côtés, plus ses angles sont grands.' }
]][k])
});
},
() => {
const a = rnd(22, 39, [30, 36]), k = pick([0, 1, 2]), l = 96, B = [0, 0], E = [l, 0], A = dir(B, a, 2 * l * Math.cos(a * PI)), K = [2 * A[0] - l, 0], V = { c: C.vert };
const [cible, x] = [['BAC', 180 - 3 * a], ['ACB', 2 * a], ['CAD', 180 - 4 * a]][k], inverse = k === 0 && Math.random() < 0.5;
const donne = inverse ? 2 * a : a, connu = inverse ? 'ACB' : 'ABC', z = Math.min(1.6, 225 / K[0]), W = (P) => [P[0] * z, P[1] * z], [b1, e1, a1, c1] = [B, E, A, K].map(W);
const partie = a > 180 - 4 * a ? [b1, e1] : [e1, c1], sens = (vise(a1, partie[0]) + vise(a1, partie[1])) / 2, Z = dir(a1, sens, 36), dessus = T(Z[0], Z[1] + 5, '?', { c: C.orange, g: 700, h: 1 });
const vu = fig(`Triangle ABC. Le point D est sur le segment [BC]. Codage : BD = DA = AC. ${inverse ? `L'angle ACB mesure ${2 * a} degrés.` : `L'angle ABC mesure ${a} degrés.`} L'angle ${cible} est marqué d'un point d'interrogation.`,
(inverse ? coinDe(a1, c1, b1, C.bleu, `${2 * a}°`, 22) : coinDe(a1, b1, e1, C.bleu, `${a}°`, 34)) + (k === 1 ? coinDe(a1, c1, b1, C.orange, '?', 20) : k === 0 ? coinDe(b1, a1, c1, C.orange, '', 24) + dessus : coinDe(e1, a1, c1, C.orange, '?', x < 34 ? 46 : 26))
+ polygone([b1, a1, c1], { fond: C.bleu, f: 0.04 }) + trait(a1, e1) + code(b1, e1, 1, V) + code(e1, a1, 1, V) + code(a1, c1, 1, V) + lettre(b1, 'B', -10, 14) + lettre(e1, 'D', 0, 20) + lettre(c1, 'C', 10, 14) + lettre(a1, 'A', 0, -9));
const e1t = inverse ? [`Le triangle $ACD$ est isocèle en $A$ : $\\widehat{ADC} = \\widehat{ACD} = ${d(2 * a)}$.`, `Les points $B$, $D$ et $C$ sont alignés : $\\widehat{ADB} = 180^\\circ - ${d(2 * a)} = ${d(180 - 2 * a)}$.`, `Le triangle $ABD$ est isocèle en $D$. Ses deux angles à la base ont pour somme ${D(2 * a)} : $\\widehat{ABD} = ${d(a)}$.`]
: [`Le triangle $ABD$ est isocèle en $D$ : $\\widehat{BAD} = \\widehat{ABD} = ${d(a)}$. Donc $\\widehat{ADB} = 180^\\circ - 2 \\times ${d(a)} = ${d(180 - 2 * a)}$.`, `Les points $B$, $D$ et $C$ sont alignés : $\\widehat{ADC} = 180^\\circ - ${d(180 - 2 * a)} = ${d(2 * a)}$.`, `Le triangle $ACD$ est isocèle en $A$ : $\\widehat{ACD} = \\widehat{ADC} = ${d(2 * a)}$.`];
const fin = [`Dans le triangle $ABC$ :\n\n$\\widehat{BAC} = 180^\\circ - ${d(a)} - ${d(2 * a)} = ${d(180 - 3 * a)}$.`, `L'angle $\\widehat{ACB}$ est le même que $\\widehat{ACD}$ : il mesure ${D(2 * a)}.`, `Dans le triangle $ACD$ :\n\n$\\widehat{CAD} = 180^\\circ - 2 \\times ${d(2 * a)} = ${d(180 - 4 * a)}$.`][k];
return exo({
title: 'Deux triangles isocèles côte à côte', skill: 'Enchaîner les angles de deux triangles isocèles',
statement: `Le point $D$ est sur le côté $[BC]$ du triangle $ABC$. Les trois longueurs codées sont égales : $BD = DA = AC$.${vu}On sait que $\\widehat{${connu}} = ${d(donne)}$. Calculer ${ang(cible)}, en degrés.`,
answer: String(x),
hint1: 'Il y a deux triangles isocèles : $ABD$ et $ACD$. Pour chacun, repère le sommet principal, puis les deux angles égaux.', hint2: inverse ? 'Commence par le triangle $ACD$, isocèle en $A$. Trouve $\\widehat{ADC}$, puis l\'angle voisin $\\widehat{ADB}$.' : 'Commence par le triangle $ABD$, isocèle en $D$. Trouve $\\widehat{ADB}$, puis l\'angle voisin $\\widehat{ADC}$.',
solution: [...e1t, fin].join('\n\n'),
fautes: tri(x, [
{ a: donne, m: 'C\'est l\'angle donné. Relis le nom de l\'angle demandé : la lettre du milieu donne son sommet.' },
{ a: 180 - 2 * a, m: 'C\'est la mesure de $\\widehat{ADB}$ : une étape utile, mais ce n\'est pas l\'angle demandé.' },
{ a: k === 1 ? 180 - 3 * a : 2 * a, m: k === 1 ? 'C\'est la mesure de $\\widehat{BAC}$. On demande un angle de sommet $C$.' : 'C\'est la mesure de $\\widehat{ADC}$ : une étape utile, mais on demande un angle de sommet $A$.' },
{ a: k === 0 ? 180 - 4 * a : k === 2 ? 180 - 3 * a : a, m: k === 0 ? 'C\'est la mesure de $\\widehat{CAD}$. L\'angle demandé, $\\widehat{BAC}$, contient aussi $\\widehat{BAD}$.' : 'C\'est la mesure de $\\widehat{BAC}$. On demande seulement la partie située dans le triangle $ACD$.' },
{ a: a, m: 'C\'est la mesure de $\\widehat{ABC}$, et aussi celle de $\\widehat{BAD}$. On demande un autre angle.' }
])
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["5G3"] = "0fbc98";
