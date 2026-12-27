// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/N1.js, js/familles/N2.js, js/familles/N2bis.js, js/familles/N3.js, js/familles/N4.js, js/familles/N5.js, js/familles/G0.js, js/familles/G1.js, js/familles/G2.js, js/familles/G2bis.js, js/familles/G3.js, js/familles/G4.js, js/familles/G5.js, js/familles/G6.js, js/familles/G7.js, js/familles/Org1.js, js/familles/Org2.js, js/familles/Org3.js, js/familles/Org4.js, js/familles/Algo.js, js/familles/3T1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
getPythagoreanTriple(allowDecimals = true) {
const primitiveTriples = [
[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41], [12, 35, 37]
];
const scales = allowDecimals
? [0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]
: [1, 2, 3, 4, 5, 6, 8, 10];
const pool = [];
for (const base of primitiveTriples) {
for (const k of scales) {
const c = base[2] * k;
if (c > 60) continue;
if (!Number.isInteger(k) && c > 30) continue;
pool.push([base, k]);
}
}
const [base, k] = this.randChoice(pool);
const a = +(base[0] * k).toFixed(2);
const b = +(base[1] * k).toFixed(2);
const c = +(base[2] * k).toFixed(2);
return { a, b, c };
},
buildRightTriangleSvg({
name = "ABC",
right = "A",
hyp = "BC",
s1 = "AB",
s2 = "AC",
lenHyp = null,
lenS1 = null,
lenS2 = null,
unknown = null,
showRightAngle = true,
unit = "cm",
orientation = 0
}) {
let o1 = hyp.replace(right, '')[0] || 'B';
let o2 = hyp.replace(right, '').replace(o1, '')[0] || 'C';
if (s1 && s1.includes(o2)) {
const tmp = o1;
o1 = o2;
o2 = tmp;
}
const lu = (x) => (x === null || x === undefined ? NaN : parseFloat(String(x).replace(',', '.')));
const [n1, n2, nh] = [lu(lenS1), lu(lenS2), lu(lenHyp)], v1 = isNaN(n1) ? Math.sqrt(nh * nh - n2 * n2) : n1, v2 = isNaN(n2) ? Math.sqrt(nh * nh - n1 * n1) : n2;
if (v1 < v2) {
[o1, o2] = [o2, o1]; [s1, s2] = [s2, s1]; [lenS1, lenS2] = [lenS2, lenS1];
if (unknown === 's1' || unknown === 's2') unknown = unknown === 's1' ? 's2' : 's1';
}
const w = 270;
const h = 175;
const ori = (orientation !== undefined && orientation !== null) ? orientation : this.randInt(0, 3);
let rPt, o1Pt, o2Pt;
let rLabel, o1Label, o2Label;
let s1LabelPt, s2LabelPt, hypLabelPt;
let raSquare;
if (ori === 0) {
rPt = { x: 50, y: 135 };
o1Pt = { x: 220, y: 135 };
o2Pt = { x: 50, y: 35 };
rLabel = { x: 34, y: 152 };
o1Label = { x: 236, y: 140 };
o2Label = { x: 50, y: 22 };
s1LabelPt = { x: 135, y: 154 };
s2LabelPt = { x: 28, y: 85 };
hypLabelPt = { x: 148, y: 75 };
raSquare = "M 50,123 L 62,123 L 62,135";
} else if (ori === 1) {
rPt = { x: 220, y: 135 };
o1Pt = { x: 50, y: 135 };
o2Pt = { x: 220, y: 35 };
rLabel = { x: 236, y: 152 };
o1Label = { x: 34, y: 140 };
o2Label = { x: 220, y: 22 };
s1LabelPt = { x: 135, y: 154 };
s2LabelPt = { x: 242, y: 85 };
hypLabelPt = { x: 122, y: 75 };
raSquare = "M 220,123 L 208,123 L 208,135";
} else if (ori === 2) {
rPt = { x: 50, y: 40 };
o1Pt = { x: 220, y: 40 };
o2Pt = { x: 50, y: 140 };
rLabel = { x: 34, y: 28 };
o1Label = { x: 236, y: 44 };
o2Label = { x: 48, y: 158 };
s1LabelPt = { x: 135, y: 24 };
s2LabelPt = { x: 28, y: 90 };
hypLabelPt = { x: 148, y: 104 };
raSquare = "M 50,52 L 62,52 L 62,40";
} else {
rPt = { x: 220, y: 40 };
o1Pt = { x: 50, y: 40 };
o2Pt = { x: 220, y: 140 };
rLabel = { x: 236, y: 28 };
o1Label = { x: 34, y: 44 };
o2Label = { x: 220, y: 158 };
s1LabelPt = { x: 135, y: 24 };
s2LabelPt = { x: 242, y: 90 };
hypLabelPt = { x: 122, y: 104 };
raSquare = "M 220,52 L 208,52 L 208,40";
}
const uSuffix = unit ? ` ${unit}` : '';
const textHyp = (unknown === 'hyp' || lenHyp === '?') ? `?${uSuffix}` : (lenHyp !== null ? `${lenHyp}${uSuffix}` : '');
const textS1 = (unknown === 's1' || lenS1 === '?') ? `?${uSuffix}` : (lenS1 !== null ? `${lenS1}${uSuffix}` : '');
const textS2 = (unknown === 's2' || lenS2 === '?') ? `?${uSuffix}` : (lenS2 !== null ? `${lenS2}${uSuffix}` : '');
let highlightPath = '';
if (unknown === 'hyp' || lenHyp === '?') {
highlightPath = `<line x1="${o1Pt.x}" y1="${o1Pt.y}" x2="${o2Pt.x}" y2="${o2Pt.y}" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round" />`;
} else if (unknown === 's1' || lenS1 === '?') {
highlightPath = `<line x1="${rPt.x}" y1="${rPt.y}" x2="${o1Pt.x}" y2="${o1Pt.y}" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round" />`;
} else if (unknown === 's2' || lenS2 === '?') {
highlightPath = `<line x1="${rPt.x}" y1="${rPt.y}" x2="${o2Pt.x}" y2="${o2Pt.y}" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round" />`;
}
const ecrit = [[s1, textS1], [s2, textS2], [hyp, textHyp]].filter((x) => x[1]).map(([n, t]) => `${n} ${t.startsWith('?') ? 'à trouver' : `= ${t.replace('.', ',')}`}`).join(' ; ');
const desc = `Triangle ${name}${showRightAngle ? `, angle droit en ${right}` : ''}.${ecrit ? ` Longueurs écrites : ${ecrit}.` : ''}`;
return `<div class="geo-figure-wrapper" style="text-align:center; margin:12px 0;">\n` +
`<svg class="geo-svg-figure" role="img" aria-label="${desc}" viewBox="-8 0 ${w + 16} ${h}" width="${w + 16}" height="${h}" style="max-width:286px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg">\n` +
`  <polygon points="${rPt.x},${rPt.y} ${o1Pt.x},${o1Pt.y} ${o2Pt.x},${o2Pt.y}" fill="rgba(59, 130, 246, 0.05)" stroke="var(--text-main, #334155)" stroke-width="2" stroke-linejoin="round" />\n` +
(highlightPath ? `  ${highlightPath}\n` : '') +
(showRightAngle ? `  <path d="${raSquare}" fill="rgba(37, 99, 235, 0.15)" stroke="var(--primary, #2563eb)" stroke-width="1.8" />\n` : '') +
`  <text x="${rLabel.x}" y="${rLabel.y}" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)">${right}</text>\n` +
`  <text x="${o1Label.x}" y="${o1Label.y}" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)">${o1}</text>\n` +
`  <text x="${o2Label.x}" y="${o2Label.y}" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)">${o2}</text>\n` +
(textS1 ? `  ${this.buildSvgPill(s1LabelPt.x, s1LabelPt.y, textS1, unknown === 's1' || lenS1 === '?')}\n` : '') +
(textS2 ? `  ${this.buildSvgPill(s2LabelPt.x, s2LabelPt.y, textS2, unknown === 's2' || lenS2 === '?')}\n` : '') +
(textHyp ? `  ${this.buildSvgPill(hypLabelPt.x, hypLabelPt.y, textHyp, unknown === 'hyp' || lenHyp === '?')}\n` : '') +
`</svg>\n</div>\n\n`;
},
buildLadderSvg({ L = 10, d = 6, h = '?', unknown = null }) {
const w = 280;
const height = 180;
const pFoot = { x: 75, y: 145 };
const pTop = { x: 210, y: 35 };
const isUnkL = (unknown === 'L' || L === '?' || L === '? m');
const isUnkH = (unknown === 'h' || h === '?' || h === '? m');
const isUnkD = (unknown === 'd' || d === '?' || d === '? m');
const strL = isUnkL ? 'L = ? m' : `L = ${L} m`;
const strD = isUnkD ? 'd = ? m' : `d = ${d} m`;
const strH = isUnkH ? 'h = ? m' : `h = ${h} m`;
const ladderColor = isUnkL ? '#ef4444' : '#b45309';
const rungColor = isUnkL ? '#dc2626' : '#d97706';
const rungs = [];
for (let i = 1; i <= 6; i++) {
const t = i / 7;
const rx = pFoot.x + t * (pTop.x - pFoot.x);
const ry = pFoot.y + t * (pTop.y - pFoot.y);
const dx = pTop.x - pFoot.x;
const dy = pTop.y - pFoot.y;
const len = Math.hypot(dx, dy);
const nx = -dy / len * 6;
const ny = dx / len * 6;
rungs.push(`<line x1="${Math.round(rx - nx)}" y1="${Math.round(ry - ny)}" x2="${Math.round(rx + nx)}" y2="${Math.round(ry + ny)}" stroke="${rungColor}" stroke-width="1.8" />`);
}
const desc = `Échelle posée contre un mur vertical, le pied sur le sol horizontal. L, longueur de l'échelle ; d, distance du pied au mur ; h, hauteur atteinte. Longueurs écrites : ${[strL, strD, strH].map((t) => t.replace('.', ',').replace('= ? m', 'à trouver')).join(' ; ')}.`;
return `<div class="geo-figure-wrapper" style="text-align:center; margin:12px 0;">\n` +
`<svg class="geo-svg-figure" role="img" aria-label="${desc}" viewBox="0 0 ${w} ${height}" width="${w}" height="${height}" style="max-width:270px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg">\n` +
`  <line x1="20" y1="145" x2="265" y2="145" stroke="var(--text-main, #334155)" stroke-width="2.5" />\n` +
`  <path d="M 30,145 L 20,155 M 70,145 L 60,155 M 110,145 L 100,155 M 150,145 L 140,155 M 190,145 L 180,155 M 230,145 L 220,155" stroke="#94a3b8" stroke-width="1.2" />\n` +
`  <line x1="210" y1="20" x2="210" y2="145" stroke="#64748b" stroke-width="4" stroke-linecap="round" />\n` +
`  <path d="M 210,133 L 198,133 L 198,145" fill="rgba(37, 99, 235, 0.15)" stroke="var(--primary, #2563eb)" stroke-width="1.6" />\n` +
`  <line x1="${pFoot.x}" y1="${pFoot.y}" x2="${pTop.x}" y2="${pTop.y}" stroke="${ladderColor}" stroke-width="2.6" stroke-linecap="round" />\n` +
`  ${rungs.join('\n  ')}\n` +
`  ${this.buildSvgPill(130, 80, strL, isUnkL)}\n` +
`  ${this.buildSvgPill(142, 163, strD, isUnkD)}\n` +
`  ${this.buildSvgPill(238, 90, strH, isUnkH)}\n` +
`</svg>\n</div>\n\n`;
},
buildBoxSvg({ L = 12, l = 4, h = 3, D = '?' }) {
const w = 310;
const height = 180;
const A = { x: 50, y: 140 };
const B = { x: 170, y: 140 };
const F = { x: 170, y: 70 };
const E = { x: 50, y: 70 };
const D_pt = { x: 100, y: 110 };
const C = { x: 220, y: 110 };
const G = { x: 220, y: 40 };
const H = { x: 100, y: 40 };
return `<div class="geo-figure-wrapper" style="text-align:center; margin:12px 0;">\n` +
`<svg class="geo-svg-figure" role="img" aria-label="Pavé droit de base ABCD, avec G au-dessus de C. La diagonale [AG] est en pointillés. Longueurs écrites : L = ${L} cm sur [AB] ; l = ${l} cm sur [BC] ; h = ${h} cm sur [CG] ; AG à trouver." viewBox="0 0 ${w} ${height}" width="${w}" height="${height}" style="max-width:300px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg">\n` +
`  <line x1="${A.x}" y1="${A.y}" x2="${D_pt.x}" y2="${D_pt.y}" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,3" />\n` +
`  <line x1="${D_pt.x}" y1="${D_pt.y}" x2="${C.x}" y2="${C.y}" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,3" />\n` +
`  <line x1="${D_pt.x}" y1="${D_pt.y}" x2="${H.x}" y2="${H.y}" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,3" />\n` +
`  <line x1="${A.x}" y1="${A.y}" x2="${G.x}" y2="${G.y}" stroke="#ef4444" stroke-width="2" stroke-dasharray="4,3" />\n` +
`  <polygon points="${A.x},${A.y} ${B.x},${B.y} ${F.x},${F.y} ${E.x},${E.y}" fill="rgba(59, 130, 246, 0.05)" stroke="var(--text-main, #334155)" stroke-width="1.8" />\n` +
`  <polygon points="${E.x},${E.y} ${F.x},${F.y} ${G.x},${G.y} ${H.x},${H.y}" fill="rgba(59, 130, 246, 0.08)" stroke="var(--text-main, #334155)" stroke-width="1.8" />\n` +
`  <polygon points="${B.x},${B.y} ${C.x},${C.y} ${G.x},${G.y} ${F.x},${F.y}" fill="rgba(59, 130, 246, 0.03)" stroke="var(--text-main, #334155)" stroke-width="1.8" />\n` +
`  <text x="${A.x - 12}" y="${A.y + 6}" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="var(--text-main, #0f172a)">A</text>\n` +
`  <text x="${B.x + 8}" y="${B.y + 6}" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="var(--text-main, #0f172a)">B</text>\n` +
`  <text x="${C.x + 8}" y="${C.y + 4}" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="var(--text-main, #0f172a)">C</text>\n` +
`  <text x="${G.x + 8}" y="${G.y}" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="var(--text-main, #0f172a)">G</text>\n` +
`  ${this.buildSvgPill(110, 155, `L = ${L} cm`, false)}\n` +
`  ${this.buildSvgPill(241, 137, `l = ${l} cm`, false)}\n` +
`  ${this.buildSvgPill(265, 76, `h = ${h} cm`, false)}\n` +
`  ${this.buildSvgPill(124, 95, `AG = ?`, true)}\n` +
`</svg>\n</div>\n\n`;
},
generateG0(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const H2P = "Rappel (théorème de Pythagore) : dans un triangle rectangle, le carré de la longueur de l'hypoténuse est égal à la somme des carrés des longueurs des deux autres côtés.";
const H2R = "Rappel : dans un triangle, si le carré du plus grand côté est égal à la somme des carrés des deux autres côtés, alors le triangle est rectangle (réciproque du théorème de Pythagore) ; s'il n'est pas égal, le triangle n'est pas rectangle (conséquence du théorème de Pythagore).";
const f = (x) => this._h3b_f(x), ft = (x) => this._h3b_ft(x), sq = (x) => +(x * x).toFixed(4);
const legacy = () => this._h3b_fixLegacy(this._h3b_legacyG0(t), t === 2
? "Rappel : si le triangle est rectangle, on isole le carré cherché : (côté de l'angle droit)² = (hypoténuse)² − (autre côté)²."
: t === 4 ? "Rappel : une arête verticale d'un pavé droit est perpendiculaire à toutes les droites de la base qui passent par son pied : on obtient ainsi un triangle rectangle dans l'espace." : H2P, [
[/hypoténuse/, "Le triangle est rectangle en $A$ : l'hypoténuse est $[BC]$. Écris l'égalité de Pythagore, calcule $BC^2$, puis prends la racine carrée."],
[/côté de l'angle droit/, "L'hypoténuse est $[FG]$ : écris l'égalité de Pythagore puis isole $EG^2$ (c'est une différence de deux carrés)."],
[/pavé/, "Procède en deux temps : calcule d'abord la diagonale $[AC]$ de la face du bas (triangle $ABC$ rectangle en $B$), puis utilise le triangle $ACG$, rectangle en $C$."]
]);
const idHyp = () => {
const [R, X, Y] = this._h3b_names3();
return this._h3b_mk({
title: "Identifier l'hypoténuse", type: 'mcq',
statement: `Le triangle $${X}${R}${Y}$ est rectangle en $${R}$.\n**Quel côté est l'hypoténuse de ce triangle ?**`,
options: [`$[${X}${Y}]$`, `$[${R}${X}]$`, `$[${R}${Y}]$`, `On ne peut pas le savoir sans les longueurs`],
hint1: "Repère l'angle droit : l'hypoténuse est le côté qui ne passe pas par le sommet de l'angle droit.",
hint2: "Rappel : dans un triangle rectangle, l'hypoténuse est le côté opposé à l'angle droit ; c'est aussi le plus long côté.",
solution: `L'angle droit est en $${R}$. L'hypoténuse est le côté opposé à l'angle droit, c'est-à-dire le côté qui ne contient pas le point $${R}$ : c'est $[${X}${Y}]$.`,
_v: { k: 'G0.idHyp', R, X, Y }
});
};
const egal = () => {
const [R, X, Y] = this._h3b_names3();
const fig = this._h3b_rtFig(R, X, Y, null, null, null, null);
return this._h3b_mk({
title: "Écrire l'égalité de Pythagore", type: 'mcq',
statement: `${fig}Le triangle $${R}${X}${Y}$ est rectangle en $${R}$.\n**Quelle égalité est vraie d'après le théorème de Pythagore ?**`,
options: [`$${X}${Y}^2 = ${R}${X}^2 + ${R}${Y}^2$`, `$${R}${X}^2 = ${X}${Y}^2 + ${R}${Y}^2$`, `$${X}${Y} = ${R}${X} + ${R}${Y}$`, `$${R}${Y}^2 = ${R}${X}^2 + ${X}${Y}^2$`],
hint1: `Commence par repérer l'hypoténuse : le côté opposé à l'angle droit en $${R}$.`,
hint2: H2P,
solution: `L'hypoténuse est $[${X}${Y}]$ (côté opposé à l'angle droit). D'après le théorème de Pythagore, son carré est égal à la somme des carrés des deux autres côtés :\n$$${X}${Y}^2 = ${R}${X}^2 + ${R}${Y}^2$$\nAttention : on additionne les **carrés** des longueurs, pas les longueurs elles-mêmes.`,
_v: { k: 'G0.egal', R, X, Y }
});
};
const arrondi = (mode) => () => {
const [R, X, Y] = this._h3b_names3();
let a, b; do { a = this.randInt(3, 15); b = this.randInt(3, 15); } while (Number.isInteger(Math.sqrt(a * a + b * b)) || a === b);
if (mode === 'hyp') {
const c2 = a * a + b * b; const c = Math.sqrt(c2);
return this._h3b_mk({
title: "Calculer l'hypoténuse (valeur arrondie)",
statement: `${this._h3b_rtFig(R, X, Y, a + ' cm', b + ' cm', '?', 'hyp')}Le triangle $${R}${X}${Y}$ est rectangle en $${R}$ avec $${R}${X} = ${a}\\text{ cm}$ et $${R}${Y} = ${b}\\text{ cm}$.\n**Calculer $${X}${Y}$, en cm. Arrondir au dixième.**`,
answer: this._h3b_num(c, 1),
hint1: `$[${X}${Y}]$ est l'hypoténuse : calcule $${X}${Y}^2$ comme une somme de deux carrés, puis prends la racine carrée à la calculatrice.`,
hint2: H2P,
solution: `Étape 1 : le triangle $${R}${X}${Y}$ est rectangle en $${R}$, donc d'après le théorème de Pythagore :\n$$${X}${Y}^2 = ${R}${X}^2 + ${R}${Y}^2 = ${a}^2 + ${b}^2 = ${a * a} + ${b * b} = ${c2}$$\nÉtape 2 : $${X}${Y} = \\sqrt{${c2}} \\approx ${f(+c.toFixed(1))}$.\nConclusion : $${X}${Y} \\approx ${f(+c.toFixed(1))}\\text{ cm}$ (au dixième).`,
_v: { k: 'G0.hyp', a, b, d: 1 }
});
}
const c = Math.max(a, b) + this.randInt(1, 6); const l = Math.min(a, b);
const x2 = c * c - l * l; const x = Math.sqrt(x2);
if (Number.isInteger(x)) return arrondi('hyp')();
return this._h3b_mk({
title: "Calculer un côté de l'angle droit (valeur arrondie)",
statement: `${this._h3b_rtFig(R, X, Y, l + ' cm', '?', c + ' cm', 's2')}Le triangle $${R}${X}${Y}$ est rectangle en $${R}$ avec $${X}${Y} = ${c}\\text{ cm}$ et $${R}${X} = ${l}\\text{ cm}$.\n**Calculer $${R}${Y}$, en cm. Arrondir au dixième.**`,
answer: this._h3b_num(x, 1),
hint1: `Écris l'égalité de Pythagore avec l'hypoténuse $[${X}${Y}]$, puis isole $${R}${Y}^2$ : c'est une **différence** de deux carrés.`,
hint2: H2P,
solution: `Étape 1 : le triangle est rectangle en $${R}$, d'hypoténuse $[${X}${Y}]$. D'après le théorème de Pythagore :\n$$${X}${Y}^2 = ${R}${X}^2 + ${R}${Y}^2$$\nÉtape 2 : on isole $${R}${Y}^2$ :\n$$${R}${Y}^2 = ${X}${Y}^2 - ${R}${X}^2 = ${c}^2 - ${l}^2 = ${c * c} - ${l * l} = ${x2}$$\nÉtape 3 : $${R}${Y} = \\sqrt{${x2}} \\approx ${f(+x.toFixed(1))}$.\nConclusion : $${R}${Y} \\approx ${f(+x.toFixed(1))}\\text{ cm}$.`,
_v: { k: 'G0.cote', c, l, d: 1 }
});
};
const recip = (dec) => () => {
const V = this._h3b_names3();
const tr = this.randChoice(this._h3b_triples(dec ? 30 : 60, dec)).slice();
const isR = Math.random() < 0.55;
if (!isR) tr[2] = +(tr[2] + this.randChoice((dec ? [-0.5, 0.5, 1] : [-1, 1, 2]).filter((d) => tr[2] + d > tr[1] && tr[2] + d < tr[0] + tr[1]))).toFixed(2);
const sides = {}; sides[V[1] + V[2]] = tr[2]; sides[V[0] + V[1]] = tr[0]; sides[V[0] + V[2]] = tr[1];
const order = this.shuffle(Object.keys(sides));
const big = V[1] + V[2], s1 = V[0] + V[1], s2 = V[0] + V[2];
const c2 = sq(tr[2]), a2 = sq(tr[0]), b2 = sq(tr[1]), sum = +(a2 + b2).toFixed(4);
const opts = [`Oui, il est rectangle en $${V[0]}$`, `Oui, il est rectangle en $${V[1]}$`, `Oui, il est rectangle en $${V[2]}$`, `Non, il n'est pas rectangle`];
const good = isR ? opts[0] : opts[3];
const ctx = dec ? this.randChoice(['Un menuisier découpe un panneau triangulaire', "Une architecte dessine le plan d'un toit", 'Un élève trace un triangle']) : 'On considère un triangle';
return this._h3b_mk({
title: dec ? "Démontrer qu'un triangle est rectangle ou non (décimaux)" : "Le triangle est-il rectangle ? En quel sommet ?",
type: 'mcq',
statement: `${ctx} $${V.join('')}$ tel que ${order.map(k => `$${k} = ${f(sides[k])}\\text{ cm}$`).join(', ')}.\n**Ce triangle est-il rectangle ? Si oui, en quel sommet ?**`,
options: [good, ...opts.filter(o => o !== good)],
hint1: `Repère le plus grand côté, puis compare son carré à la somme des carrés des deux autres côtés.`,
hint2: H2R,
solution: `Étape 1 : le plus grand côté est $[${big}]$ : $${big}^2 = ${f(tr[2])}^2 = ${f(c2)}$.\nÉtape 2 : $${s1}^2 + ${s2}^2 = ${f(tr[0])}^2 + ${f(tr[1])}^2 = ${f(a2)} + ${f(b2)} = ${f(sum)}$.\n` +
(isR ? `Étape 3 : on constate que $${big}^2 = ${s1}^2 + ${s2}^2$. D'après la **réciproque du théorème de Pythagore**, le triangle $${V.join('')}$ est rectangle en $${V[0]}$ (sommet opposé au plus grand côté).`
: `Étape 3 : $${f(c2)} \\neq ${f(sum)}$, donc $${big}^2 \\neq ${s1}^2 + ${s2}^2$. D'après la **conséquence (contraposée) du théorème de Pythagore**, le triangle $${V.join('')}$ n'est pas rectangle.`),
_v: { k: 'G0.recip', V, s: sides }
});
};
const ladder = () => {
const tr = this.randChoice([[0.7, 2.4, 2.5], [1.6, 6.3, 6.5], [1, 2.4, 2.6], [1.8, 2.4, 3], [1.6, 3, 3.4], [1.2, 3.5, 3.7], [1.5, 3.6, 3.9], [2.4, 3.2, 4], [0.9, 4, 4.1], [1.4, 4.8, 5], [3, 4, 5], [2.4, 4.5, 5.1], [2, 4.8, 5.2], [3.6, 4.8, 6], [2.5, 6, 6.5], [2.4, 7, 7.4], [2.1, 7.2, 7.5], [3, 7.2, 7.8], [1.8, 8, 8.2], [2.8, 9.6, 10]]);
const L = tr[2], d = tr[0], h = tr[1];
return this._h3b_mk({
title: "Problème : l'échelle contre le mur",
statement: `${this.buildLadderSvg({ L: ft(L), d: ft(d), h: '?', unknown: 'h' })}Une échelle de $${f(L)}\\text{ m}$ est appuyée contre un mur vertical. Son pied est posé sur le sol horizontal à $${f(d)}\\text{ m}$ du mur.\n**À quelle hauteur $h$ (en m) le haut de l'échelle touche-t-il le mur ?**`,
answer: this._h3b_num(h, 2),
hint1: "Le mur, le sol et l'échelle forment un triangle rectangle : quelle longueur joue le rôle de l'hypoténuse ?",
hint2: H2P,
solution: `Le mur est perpendiculaire au sol : le triangle formé est rectangle, d'hypoténuse l'échelle ($${f(L)}\\text{ m}$).\nD'après le théorème de Pythagore : $L^2 = d^2 + h^2$, donc\n$$h^2 = ${f(L)}^2 - ${f(d)}^2 = ${f(sq(L))} - ${f(sq(d))} = ${f(sq(h))}$$\n$$h = \\sqrt{${f(sq(h))}} = ${f(h)}$$\nLe haut de l'échelle est à $${f(h)}\\text{ m}$ du sol.`,
_v: { k: 'G0.cote', c: L, l: d, d: 2 }
});
};
const diagRect = () => {
const ctx = this.randChoice([['un écran rectangulaire', 'cm'], ['une photo rectangulaire', 'cm'], ['un terrain de sport rectangulaire', 'm'], ['une plaque de verre rectangulaire', 'cm']]);
const L = this.randInt(8, 40), l = this.randInt(5, L - 1);
const d2 = L * L + l * l, d = Math.sqrt(d2), dr = +d.toFixed(1);
const exact = Number.isInteger(d);
return this._h3b_mk({
title: "Diagonale d'un rectangle",
statement: `On considère ${ctx[0]} de longueur $${L}\\text{ ${ctx[1]}}$ et de largeur $${l}\\text{ ${ctx[1]}}$.\n**Calculer la longueur de sa diagonale, en ${ctx[1]}${exact ? '' : ', arrondie au dixième'}.**`,
answer: this._h3b_num(d, 1),
hint1: "Une diagonale partage le rectangle en deux triangles rectangles : la diagonale en est l'hypoténuse.",
hint2: H2P,
solution: `Les angles d'un rectangle sont droits : la diagonale est l'hypoténuse d'un triangle rectangle dont les côtés de l'angle droit mesurent $${L}$ et $${l}$.\nD'après le théorème de Pythagore :\n$$d^2 = ${L}^2 + ${l}^2 = ${L * L} + ${l * l} = ${d2}$$\n$$d = \\sqrt{${d2}} ${exact ? '=' : '\\approx'} ${f(dr)}$$\nLa diagonale mesure ${exact ? '' : 'environ '}$${f(dr)}\\text{ ${ctx[1]}}$.`,
_v: { k: 'G0.hyp', a: L, b: l, d: 1 }
});
};
const hauteur = () => {
let A, B, C; do { [A, B, C] = this._h3b_names3(); } while ([A, B, C].includes('H')); const H = 'H';
let AH, BH, AB, HC, sc;
do {
const tr = this.randChoice(this._h3b_triples(40, false)), sw = Math.random() < 0.5;
AH = sw ? tr[0] : tr[1]; BH = sw ? tr[1] : tr[0]; AB = tr[2]; HC = this.randInt(2, 28); sc = Math.min(222 / (BH + HC), 112 / AH);
} while (HC === BH || AH * sc < 60 || HC * sc < 54 || Math.max(BH, HC) * sc < 92);
const pts = [{ x: -BH, y: 0 }, { x: 0, y: AH }, { x: HC, y: 0 }, { x: 0, y: 0 }];
const fit = this._h3b_fit(pts, 290, 180, 34); const P = pts.map(p => fit(p.x, p.y));
const G = { x: (P[0].x + P[1].x + P[2].x) / 3, y: (P[0].y + P[1].y + P[2].y) / 3 };
let s = this._h3b_pg([P[0], P[1], P[2]]) + this._h3b_ln(P[1], P[3], { dash: '5,3', c: 'var(--primary, #2563eb)' }) + this._h3b_ra(P[3], P[2], P[1]);
s += this._h3b_lbl(P[0], G, B) + this._h3b_lbl(P[1], G, A) + this._h3b_lbl(P[2], G, C) + this._h3b_tx(P[3].x, P[3].y + 18, H);
s += this._h3b_side(P[0], P[1], G, AB + ' cm') + this.buildSvgPill(Math.round((P[3].x + P[2].x) / 2) + 8, Math.round(P[3].y) + 14, HC + ' cm') + this.buildSvgPill(Math.round(P[3].x) + (BH > HC ? -28 : 28), Math.round(P[3].y - (BH > HC ? 0.25 : 0.4) * (P[3].y - P[1].y)), AH + ' cm');
const BC = BH + HC;
return this._h3b_mk({
title: 'Pythagore dans un triangle quelconque (hauteur)',
statement: `${this._h3b_svg(290, 180, s).replace('<svg ', `<svg role="img" aria-label="Triangle ${A}${B}${C} et sa hauteur [${A}${H}], avec ${H} sur [${B}${C}]. Longueurs écrites : ${A}${B} = ${AB} cm ; ${A}${H} = ${AH} cm ; ${H}${C} = ${HC} cm." `)}Dans le triangle $${A}${B}${C}$, le point $${H}$ est le pied de la hauteur issue de $${A}$ : $${H} \\in [${B}${C}]$ et $(${A}${H}) \\perp (${B}${C})$.\nOn donne $${A}${B} = ${AB}\\text{ cm}$, $${A}${H} = ${AH}\\text{ cm}$ et $${H}${C} = ${HC}\\text{ cm}$.\n**Calculer la longueur $${B}${C}$ en cm.**`,
answer: String(BC),
hint1: `$${B}${C} = ${B}${H} + ${H}${C}$ : il manque $${B}${H}$, que l'on calcule dans le triangle $${A}${B}${H}$, rectangle en $${H}$.`,
hint2: H2P,
solution: `Étape 1 : le triangle $${A}${B}${H}$ est rectangle en $${H}$, d'hypoténuse $[${A}${B}]$. D'après le théorème de Pythagore :\n$$${B}${H}^2 = ${A}${B}^2 - ${A}${H}^2 = ${AB}^2 - ${AH}^2 = ${AB * AB} - ${AH * AH} = ${BH * BH}$$\ndonc $${B}${H} = \\sqrt{${BH * BH}} = ${BH}\\text{ cm}$.\nÉtape 2 : $${H}$ appartient au segment $[${B}${C}]$, donc $${B}${C} = ${B}${H} + ${H}${C} = ${BH} + ${HC} = ${BC}$.\nConclusion : $${B}${C} = ${BC}\\text{ cm}$.`,
_v: { k: 'G0.hauteur', AB, AH, HC }
});
};
const perim = () => {
const [R, X, Y] = this._h3b_names3();
const tr = this.randChoice(this._h3b_triples(40, true)); const sw = Math.random() < 0.5;
const leg = sw ? tr[0] : tr[1], other = sw ? tr[1] : tr[0], hyp = tr[2];
const P = +(leg + other + hyp).toFixed(2);
return this._h3b_mk({
title: "Périmètre d'un triangle rectangle",
statement: `${this._h3b_rtFig(R, X, Y, ft(leg) + ' cm', null, ft(hyp) + ' cm', null)}Le triangle $${R}${X}${Y}$ est rectangle en $${R}$, avec $${X}${Y} = ${f(hyp)}\\text{ cm}$ et $${R}${X} = ${f(leg)}\\text{ cm}$.\n**Calculer le périmètre du triangle $${R}${X}${Y}$, en cm.**`,
answer: this._h3b_num(P, 2),
hint1: `Pour le périmètre, il faut les trois côtés : calcule d'abord $${R}${Y}$ avec le théorème de Pythagore.`,
hint2: H2P,
solution: `Étape 1 : d'après le théorème de Pythagore dans le triangle $${R}${X}${Y}$ rectangle en $${R}$ :\n$$${R}${Y}^2 = ${X}${Y}^2 - ${R}${X}^2 = ${f(hyp)}^2 - ${f(leg)}^2 = ${f(sq(hyp))} - ${f(sq(leg))} = ${f(sq(other))}$$\ndonc $${R}${Y} = ${f(other)}\\text{ cm}$.\nÉtape 2 : périmètre $= ${f(leg)} + ${f(other)} + ${f(hyp)} = ${f(P)}$.\nConclusion : le périmètre vaut $${f(P)}\\text{ cm}$.`,
_v: { k: 'G0.perim', hyp, leg }
});
};
const raccourci = () => {
const tr = this.randChoice(this._h3b_triples(60, false).filter(x => x[2] >= 10)); const sw = Math.random() < 0.5;
const L = sw ? tr[1] : tr[0], l = sw ? tr[0] : tr[1], d = tr[2];
const gain = L + l - d;
const [who, pr] = this.randChoice([['Léa', 'elle'], ['Malik', 'il'], ['Inès', 'elle'], ['Hugo', 'il'], ['Sacha', 'il']]);
return this._h3b_mk({
title: 'Problème : le raccourci par la diagonale',
statement: `Un champ rectangulaire mesure $${L}\\text{ m}$ sur $${l}\\text{ m}$. Pour aller d'un coin au coin opposé, ${who} peut longer deux côtés du champ ou le traverser en ligne droite (en diagonale).\n**Combien de mètres ${who} économise-t-${pr} en passant par la diagonale ?**`,
answer: String(gain),
hint1: "Calcule les deux trajets : le trajet le long des bords est une somme ; la diagonale est l'hypoténuse d'un triangle rectangle.",
hint2: H2P,
solution: `Étape 1 : trajet le long des bords : $${L} + ${l} = ${L + l}\\text{ m}$.\nÉtape 2 : la diagonale est l'hypoténuse d'un triangle rectangle de côtés $${L}$ et $${l}$ :\n$$d^2 = ${L}^2 + ${l}^2 = ${L * L} + ${l * l} = ${d * d}$$ donc $d = \\sqrt{${d * d}} = ${d}\\text{ m}$.\nÉtape 3 : économie : $${L + l} - ${d} = ${gain}$.\n${who} économise $${gain}\\text{ m}$.`,
_v: { k: 'G0.raccourci', L, l }
});
};
const aireRect = () => {
const tr = this.randChoice(this._h3b_triples(40, true));
const L = tr[1], l = tr[0], d = tr[2], A = +(L * l).toFixed(4);
return this._h3b_mk({
title: "Aire d'un rectangle connaissant sa diagonale",
statement: `Un rectangle $ABCD$ a une diagonale $AC = ${f(d)}\\text{ cm}$ et une longueur $AB = ${f(L)}\\text{ cm}$.\n**Calculer l'aire de ce rectangle, en $\\text{cm}^2$.**`,
answer: this._h3b_num(A, 4),
hint1: "Il manque la largeur $BC$ : le triangle $ABC$ est rectangle en $B$.",
hint2: H2P,
solution: `Étape 1 : $ABCD$ est un rectangle donc le triangle $ABC$ est rectangle en $B$. D'après le théorème de Pythagore :\n$$BC^2 = AC^2 - AB^2 = ${f(d)}^2 - ${f(L)}^2 = ${f(sq(d))} - ${f(sq(L))} = ${f(sq(l))}$$\ndonc $BC = ${f(l)}\\text{ cm}$.\nÉtape 2 : aire $= AB \\times BC = ${f(L)} \\times ${f(l)} = ${f(A)}$.\nL'aire du rectangle est $${f(A)}\\text{ cm}^2$.`,
_v: { k: 'G0.aireRect', d, L }
});
};
const slide = () => {
const L = this.randChoice([3, 4, 5, 6]); const d1 = this.randChoice([0.8, 1, 1.2, 1.4]); const d2 = +(d1 + this.randChoice([0.3, 0.4, 0.5, 0.6])).toFixed(1);
const h1 = Math.sqrt(L * L - d1 * d1), h2 = Math.sqrt(L * L - d2 * d2);
const g = h1 - h2;
const rac = (v, h) => `\\sqrt{${f(v)}}${Math.abs(h - +h.toFixed(2)) < 1e-9 ? ` = ${f(+h.toFixed(2))}` : ''}`;
if (Math.abs((g * 100) % 1 - 0.5) < 0.03) return slide();
return this._h3b_mk({
title: "Problème type brevet : l'échelle qui glisse",
statement: `${this.buildLadderSvg({ L, d: ft(d1), h: '?', unknown: 'h' })}Une échelle de $${L}\\text{ m}$ est appuyée contre un mur vertical, son pied étant à $${f(d1)}\\text{ m}$ du mur. Le pied de l'échelle glisse et s'éloigne du mur : il se retrouve à $${f(d2)}\\text{ m}$ du mur.\n**De combien de mètres le haut de l'échelle est-il descendu ? Arrondir au centimètre (au centième de mètre).**`,
answer: this._h3b_num(g, 2),
hint1: "Calcule la hauteur atteinte dans chacune des deux positions (deux triangles rectangles d'hypoténuse l'échelle), puis fais la différence. Ne pas arrondir trop tôt.",
hint2: H2P,
solution: `Étape 1 (première position) : d'après le théorème de Pythagore, $h_1^2 = ${L}^2 - ${f(d1)}^2 = ${f(sq(L))} - ${f(sq(d1))} = ${f(sq(L) - sq(d1))}$, donc $h_1 = ${rac(sq(L) - sq(d1), h1)}\\text{ m}$.\nÉtape 2 (seconde position) : $h_2^2 = ${L}^2 - ${f(d2)}^2 = ${f(sq(L))} - ${f(sq(d2))} = ${f(sq(L) - sq(d2))}$, donc $h_2 = ${rac(sq(L) - sq(d2), h2)}\\text{ m}$.\nÉtape 3 : on calcule la différence à la calculatrice, sans arrondir $h_1$ et $h_2$ avant la fin : $h_1 - h_2 = \\sqrt{${f(sq(L) - sq(d1))}} - \\sqrt{${f(sq(L) - sq(d2))}} \\approx ${f(+g.toFixed(2))}$.\nLe haut de l'échelle est descendu d'environ $${f(+g.toFixed(2))}\\text{ m}$.`,
_v: { k: 'G0.slide', L, d1, d2 }
});
};
const recipAire = () => {
const V = this._h3b_names3();
const tr = this.randChoice(this._h3b_triples(40, true).filter(x => x[0] >= 5));
const sides = {}; sides[V[1] + V[2]] = tr[2]; sides[V[0] + V[1]] = tr[0]; sides[V[0] + V[2]] = tr[1];
const order = this.shuffle(Object.keys(sides));
const A = +(tr[0] * tr[1] / 2).toFixed(4);
return this._h3b_mk({
title: 'Problème type brevet : démontrer puis calculer une aire',
statement: `Un jardin triangulaire $${V.join('')}$ a pour côtés ${order.map(k => `$${k} = ${f(sides[k])}\\text{ m}$`).join(', ')}.\n**Calculer l'aire du jardin, en $\\text{m}^2$.**`,
answer: this._h3b_num(A, 4),
hint1: "Utilise la réciproque du théorème de Pythagore avec le plus grand côté ; une fois l'angle droit trouvé, les deux autres côtés sont la base et la hauteur.",
hint2: "Rappel : aire d'un triangle rectangle = (produit des côtés de l'angle droit) ÷ 2. " + H2R,
solution: `1. Le plus grand côté est $[${V[1]}${V[2]}]$ : $${V[1]}${V[2]}^2 = ${f(tr[2])}^2 = ${f(sq(tr[2]))}$ et $${V[0]}${V[1]}^2 + ${V[0]}${V[2]}^2 = ${f(sq(tr[0]))} + ${f(sq(tr[1]))} = ${f(sq(tr[0]) + sq(tr[1]))}$.\nL'égalité est vérifiée, donc d'après la réciproque du théorème de Pythagore, le triangle est rectangle en $${V[0]}$.\n2. Les côtés de l'angle droit sont $[${V[0]}${V[1]}]$ et $[${V[0]}${V[2]}]$ :\n$$\\mathcal{A} = \\frac{${f(tr[0])} \\times ${f(tr[1])}}{2} = ${f(A)}$$\nL'aire du jardin est $${f(A)}\\text{ m}^2$.`,
_v: { k: 'G0.recipAire', a: tr[0], b: tr[1] }
});
};
const chaine = () => {
const T = this._h3b_triples(60, false);
const pairs = [];
for (const t1 of T) for (const t2 of T) if (t2[0] === t1[2] || t2[1] === t1[2]) for (const u of [t1, [t1[1], t1[0], t1[2]]]) {
const cd = t2[0] === u[2] ? t2[1] : t2[0], sc = Math.min(240 / (u[1] + cd * u[0] / u[2]), 140 / Math.max(u[0], cd * u[1] / u[2]));
if (u[0] * sc >= 56 && u[1] * sc >= 66 && cd * sc >= 46) pairs.push([u, t2]);
}
const [t1, t2] = this.randChoice(pairs);
const AB = t1[0], BC = t1[1], AC = t1[2]; const CD = t2[0] === AC ? t2[1] : t2[0];
const isR = Math.random() < 0.5; let AD = isR ? t2[2] : t2[2] + this.randChoice([-1, 1]); if (AD <= Math.max(AC, CD)) AD = t2[2] + 1;
const pts = [{ x: 0, y: AB }, { x: 0, y: 0 }, { x: BC, y: 0 }];
const ux = (BC - 0) / AC, uy = (0 - AB) / AC;
const D = { x: BC + CD * (-uy) * 1, y: 0 + CD * ux };
pts.push(D);
const fit = this._h3b_fit(pts, 300, 200, 30); const P = pts.map(p => fit(p.x, p.y));
const Gc = { x: (P[0].x + P[1].x + P[2].x + P[3].x) / 4, y: (P[0].y + P[1].y + P[2].y + P[3].y) / 4 };
let s = this._h3b_pg(P) + this._h3b_ln(P[0], P[2], { dash: '5,3', c: 'var(--primary, #2563eb)' }) + this._h3b_ra(P[1], P[0], P[2]);
['A', 'B', 'C', 'D'].forEach((l, i) => { s += this._h3b_lbl(P[i], Gc, l); });
s += this._h3b_side(P[0], P[1], Gc, AB + ' cm') + this._h3b_side(P[1], P[2], Gc, BC + ' cm') + this._h3b_side(P[2], P[3], Gc, CD + ' cm') + this._h3b_side(P[3], P[0], Gc, AD + ' cm');
const opts = ['Oui, rectangle en $C$', 'Oui, rectangle en $A$', 'Oui, rectangle en $D$', "Non, il n'est pas rectangle"];
const good = isR ? opts[0] : opts[3];
const AD2 = AD * AD, S = AC * AC + CD * CD;
return this._h3b_mk({
title: 'Problème type brevet : Pythagore puis sa réciproque', type: 'mcq',
statement: `${this._h3b_svg(300, 200, s).replace('<svg ', `<svg role="img" aria-label="Quadrilatère ABCD, avec un angle droit en B et la diagonale [AC] en pointillés. Longueurs écrites : AB = ${AB} cm ; BC = ${BC} cm ; CD = ${CD} cm ; DA = ${AD} cm." `)}Sur la figure (qui n'est pas en vraie grandeur), le triangle $ABC$ est rectangle en $B$, avec $AB = ${AB}\\text{ cm}$ et $BC = ${BC}\\text{ cm}$. De plus $CD = ${CD}\\text{ cm}$ et $AD = ${AD}\\text{ cm}$.\n**Le triangle $ACD$ est-il rectangle ? Si oui, en quel sommet ?**`,
options: [good, ...opts.filter(o => o !== good)],
hint1: "Calcule d'abord $AC$ dans le triangle $ABC$ (théorème de Pythagore), puis étudie le triangle $ACD$ avec son plus grand côté.",
hint2: H2P + ' ' + H2R,
solution: `Étape 1 : dans le triangle $ABC$ rectangle en $B$, d'après le théorème de Pythagore : $AC^2 = ${AB}^2 + ${BC}^2 = ${AB * AB} + ${BC * BC} = ${AC * AC}$, donc $AC = ${AC}\\text{ cm}$.\nÉtape 2 : dans le triangle $ACD$, le plus grand côté est $[AD]$ : $AD^2 = ${AD}^2 = ${AD2}$ et $AC^2 + CD^2 = ${AC * AC} + ${CD * CD} = ${S}$.\n` +
(isR ? `Étape 3 : $AD^2 = AC^2 + CD^2$, donc d'après la réciproque du théorème de Pythagore, le triangle $ACD$ est rectangle en $C$.` : `Étape 3 : $${AD2} \\neq ${S}$, donc d'après la conséquence du théorème de Pythagore, le triangle $ACD$ n'est pas rectangle.`),
_v: { k: 'G0.chaine', AB, BC, CD, AD }
});
};
const coneH = () => {
const tr = this.randChoice(this._h3b_triples(30, false)); const sw = Math.random() < 0.5;
const r = sw ? tr[0] : tr[1], h = sw ? tr[1] : tr[0], g = tr[2];
const V = Math.PI * r * r * h / 3;
return this._h3b_mk({
title: "Problème type brevet : hauteur et volume d'un cône",
statement: `Un cône de révolution de sommet $S$ a une base de centre $O$ et de rayon $OA = ${r}\\text{ cm}$. Sa génératrice $[SA]$ mesure $${g}\\text{ cm}$.\n**Calculer le volume du cône, en $\\text{cm}^3$, arrondi à l'unité.**`,
answer: String(Math.round(V)),
hint1: "La hauteur $[SO]$ est perpendiculaire à la base : le triangle $SOA$ est rectangle en $O$, d'hypoténuse la génératrice.",
hint2: "Rappels : théorème de Pythagore ; volume d'un cône $\\mathcal{V} = \\frac{1}{3} \\times \\pi r^2 \\times h$.",
solution: `1. Le triangle $SOA$ est rectangle en $O$. D'après le théorème de Pythagore : $SO^2 = SA^2 - OA^2 = ${g}^2 - ${r}^2 = ${g * g} - ${r * r} = ${h * h}$, donc $SO = ${h}\\text{ cm}$.\n2. $$\\mathcal{V} = \\frac{1}{3} \\times \\pi \\times ${r}^2 \\times ${h} = ${Number.isInteger(r * r * h / 3) ? (r * r * h / 3) + '\\pi' : '\\frac{' + (r * r * h) + '\\pi}{3}'} \\approx ${Math.round(V)}$$\nLe volume du cône est d'environ $${Math.round(V)}\\text{ cm}^3$.`,
_v: { k: 'G0.coneH', r, g }
});
};
const fam = {
1: [[legacy, 1.2], idHyp, egal, arrondi('hyp')],
2: [legacy, arrondi('cote'), ladder, diagRect, recip(false)],
3: [recip(true), hauteur, perim, raccourci, aireRect],
4: [legacy, slide, recipAire, chaine, coneH]
};
const q = this._h3b_pick(fam[t]);
q.chapterId = 'G0'; q.tier = t;
return q;
},
_h3b_legacyG0(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const trip = this.getPythagoreanTriple(true);
const swap = Math.random() < 0.5;
const a = swap ? trip.b : trip.a;
const b = swap ? trip.a : trip.b;
const c = trip.c;
const aSq = +(a * a).toFixed(2);
const bSq = +(b * b).toFixed(2);
const cSq = +(c * c).toFixed(2);
const figSvg = this.buildRightTriangleSvg({
name: "ABC",
right: "A",
hyp: "BC",
s1: "AB",
s2: "AC",
lenS1: a,
lenS2: b,
lenHyp: '?',
unknown: 'hyp',
orientation: this.randInt(0, 3)
});
return {
chapterId: 'G0',
tier: 1,
title: "Calcul de l'hypoténuse (Pythagore direct)",
statement: `${figSvg}Soit un triangle $ABC$ rectangle en $A$ tel que $AB = ${a}\\text{ cm}$ et $AC = ${b}\\text{ cm}$.\n**Calculer la longueur de l'hypoténuse $[BC]$.**`,
type: 'exact',
answer: String(c),
hint1: `Dans le triangle $ABC$ rectangle en $A$, d'après le théorème de Pythagore : $BC^2 = AB^2 + AC^2 = ${aSq} + ${bSq}$.`,
solution: `Dans le triangle $ABC$ rectangle en $A$, d'après le théorème de Pythagore :\n$$BC^2 = AB^2 + AC^2$$\n$$BC^2 = ${a}^2 + ${b}^2 = ${aSq} + ${bSq} = ${cSq}$$\nComme $BC > 0$ :\n$$BC = \\sqrt{${cSq}} = ${c}\\text{ cm}$$`
};
} else if (t === 2) {
const trip = this.getPythagoreanTriple(true);
const a = trip.a;
const b = trip.b;
const c = trip.c;
const aSq = +(a * a).toFixed(2);
const bSq = +(b * b).toFixed(2);
const cSq = +(c * c).toFixed(2);
const figSvg = this.buildRightTriangleSvg({
name: "EFG",
right: "E",
hyp: "FG",
s1: "EF",
s2: "EG",
lenHyp: c,
lenS1: a,
lenS2: '?',
unknown: 's2',
orientation: this.randInt(0, 3)
});
return {
chapterId: 'G0',
tier: 2,
title: "Calcul d'un côté de l'angle droit (Pythagore)",
statement: `${figSvg}Soit un triangle $EFG$ rectangle en $E$ tel que l'hypoténuse $FG = ${c}\\text{ cm}$ et $EF = ${a}\\text{ cm}$.\n**Calculer la longueur du côté $[EG]$.**`,
type: 'exact',
answer: String(b),
hint1: `Isoler $EG^2$ dans la formule de Pythagore : $EG^2 = FG^2 - EF^2 = ${cSq} - ${aSq}$.`,
solution: `Dans le triangle $EFG$ rectangle en $E$, d'après le théorème de Pythagore :\n$$FG^2 = EF^2 + EG^2 \\implies EG^2 = FG^2 - EF^2$$\n$$EG^2 = ${c}^2 - ${a}^2 = ${cSq} - ${aSq} = ${bSq}$$\nComme $EG > 0$ :\n$$EG = \\sqrt{${bSq}} = ${b}\\text{ cm}$$`
};
} else if (t === 3) {
const isRect = Math.random() < 0.5;
let a, b, c;
if (isRect) {
const trip = this.getPythagoreanTriple(true);
a = trip.a;
b = trip.b;
c = trip.c;
} else {
const nonTriplets = [
[5, 6, 8], [6, 7, 9], [4, 7, 8], [6, 8, 11],
[5, 7, 9], [7, 9, 12], [8, 10, 13], [3, 5, 6],
[5, 9, 11], [6, 10, 12], [7, 11, 14], [8, 12, 15],
[2.5, 4, 5], [3.5, 5, 6.5], [4.5, 7, 8.5]
];
[a, b, c] = this.randChoice(nonTriplets);
}
const aSq = +(a * a).toFixed(2);
const bSq = +(b * b).toFixed(2);
const sumSq = +(aSq + bSq).toFixed(2);
const cSq = +(c * c).toFixed(2);
const actualIsRect = (sumSq === cSq);
const correctOpt = actualIsRect ? "Oui, le triangle ABC est rectangle" : "Non, le triangle ABC n'est pas rectangle";
const wrongOpt = actualIsRect ? "Non, le triangle ABC n'est pas rectangle" : "Oui, le triangle ABC est rectangle";
const opts = this.shuffle([correctOpt, wrongOpt]);
const figSvg = this.buildRightTriangleSvg({
name: "ABC",
right: "A",
hyp: "BC",
s1: "AB",
s2: "AC",
lenS1: a,
lenS2: b,
lenHyp: c,
unknown: null,
showRightAngle: false,
orientation: this.randInt(0, 3)
});
return {
chapterId: 'G0',
tier: 3,
title: actualIsRect ? "Réciproque du théorème de Pythagore" : "Contraposée du théorème de Pythagore",
statement: `${figSvg}Un menuisier monte une étagère triangulaire dont les côtés mesurent $AB = ${a}\\text{ cm}$, $AC = ${b}\\text{ cm}$ et $BC = ${c}\\text{ cm}$.\n**Le triangle $ABC$ est-il rectangle ?**`,
type: 'mcq',
options: opts,
answer: correctOpt,
correctIndex: opts.indexOf(correctOpt),
hint1: `Identifie le plus long côté ($BC = ${c}\\text{ cm}$). Calcule $BC^2$ d'une part, et $AB^2 + AC^2$ d'autre part.`,
solution: `D'une part, le plus long côté est $[BC]$ :\n$$BC^2 = ${c}^2 = ${cSq}$$\nD'autre part :\n$$AB^2 + AC^2 = ${a}^2 + ${b}^2 = ${aSq} + ${bSq} = ${sumSq}$$\n${actualIsRect ? `Comme $BC^2 = AB^2 + AC^2$ ($${cSq} = ${sumSq}$), d'après la **réciproque du théorème de Pythagore**, le triangle $ABC$ **est rectangle en $A$**.` : `Comme $BC^2 \\neq AB^2 + AC^2$ ($${cSq} \\neq ${sumSq}$), d'après la **contraposée du théorème de Pythagore**, le triangle $ABC$ **n'est pas rectangle**.`}`
};
} else {
const boxes = [
{ L: 12, l: 4, h: 3, D: 13 },
{ L: 8, l: 4, h: 1, D: 9 },
{ L: 10, l: 10, h: 5, D: 15 },
{ L: 6, l: 6, h: 7, D: 11 },
{ L: 12, l: 16, h: 15, D: 25 },
{ L: 2, l: 3, h: 6, D: 7 },
{ L: 1, l: 4, h: 8, D: 9 },
{ L: 2, l: 6, h: 9, D: 11 },
{ L: 4, l: 12, h: 3, D: 13 },
{ L: 2, l: 10, h: 11, D: 15 },
{ L: 1, l: 12, h: 12, D: 17 },
{ L: 8, l: 9, h: 12, D: 17 },
{ L: 6, l: 10, h: 15, D: 19 },
{ L: 3, l: 4, h: 12, D: 13 },
{ L: 4, l: 7, h: 4, D: 9 },
{ L: 4, l: 8, h: 8, D: 12 },
{ L: 3, l: 6, h: 6, D: 9 },
{ L: 6, l: 12, h: 12, D: 18 }
];
const box = Object.assign({}, this.randChoice(boxes));
if (box.l > box.L) [box.L, box.l] = [box.l, box.L];
const dBaseSq = box.L * box.L + box.l * box.l;
const figSvg = this.buildBoxSvg({
L: box.L,
l: box.l,
h: box.h,
D: '?'
});
return {
chapterId: 'G0',
tier: 4,
title: "Défi Seconde : Grande diagonale d'un pavé droit dans l'espace",
statement: `${figSvg}Une boîte rectangulaire (pavé droit) $ABCDEFGH$ a pour dimensions :\n- Longueur $L = ${box.L}\\text{ cm}$\n- Largeur $l = ${box.l}\\text{ cm}$\n- Hauteur $h = ${box.h}\\text{ cm}$\n\n**Calculer la longueur exacte de la grande diagonale $[AG]$ qui traverse l'espace intérieur de la boîte.**`,
type: 'exact',
answer: String(box.D),
hint1: `Étape 1 : Calcule la diagonale de la base $AC$ avec Pythagore dans le triangle $ABC$ : $AC^2 = L^2 + l^2$.\nÉtape 2 : Calcule $AG$ avec Pythagore dans le triangle rectangle $ACG$ : $AG^2 = AC^2 + CG^2$.`,
solution: `1. Dans le triangle $ABC$ rectangle en $B$ (base) :\n$$AC^2 = AB^2 + BC^2 = ${box.L}^2 + ${box.l}^2 = ${box.L*box.L} + ${box.l*box.l} = ${dBaseSq}$$\n2. L'arête $[CG]$ est perpendiculaire à la base, donc le triangle $ACG$ est rectangle en $C$ :\n$$AG^2 = AC^2 + CG^2 = ${dBaseSq} + ${box.h}^2 = ${dBaseSq} + ${box.h*box.h} = ${box.D*box.D}$$\n$$AG = \\sqrt{${box.D*box.D}} = ${box.D}\\text{ cm}$$\n*(Formule directe : $AG = \\sqrt{L^2 + l^2 + h^2} = \\sqrt{${box.D*box.D}} = ${box.D}\\text{ cm}$)*`
};
}
},
_h3b_rtFig(R, X, Y, lRX, lRY, lXY, unk) {
const st = v => (v === null || v === undefined ? null : String(v).replace(/ cm$/, ''));
lRX = st(lRX); lRY = st(lRY); lXY = st(lXY);
return this.buildRightTriangleSvg({
name: R + X + Y, right: R, hyp: X + Y, s1: R + X, s2: R + Y,
lenS1: lRX, lenS2: lRY, lenHyp: lXY, unknown: unk, orientation: this.randInt(0, 3)
});
},
_h3b_triples(maxC = 60, half = true) {
const prim = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41], [12, 35, 37]];
const out = [];
for (const p of prim) for (const k of (half ? [0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10] : [1, 2, 3, 4, 5, 6, 8, 10])) {
if (p[2] * k <= maxC) out.push(p.map(v => +(v * k).toFixed(2)));
}
return out;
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
erreur_G0() {
const [a, b, c] = pick([[6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15], [8, 15, 17], [15, 8, 17], [7, 24, 25]]), fausse = rnd(2, 4), k = fausse - 2;
const carre = [c * c + a * a, `${c - a}^2`, b * b][k], fin = [Math.round(Math.sqrt(c * c + a * a) * 10) / 10, c - a, b * b / 2][k];
return {
type: 'relations', sujet: 'différence de carrés', intro: `Le triangle $ABC$ est rectangle en $A$, avec $BC = ${c}$ cm et $AB = ${a}$ cm. ${nom()} calcule $AC$.`, fausse, v: { BC: c, AB: a, AC: b },
lignes: ['$BC^2 = AB^2 + AC^2$', `$AC^2 = ${c}^2 ${k ? '-' : '+'} ${a}^2$`, `$AC^2 = ${carre}$`, `$AC ${k ? '=' : '\\approx'} ${String(fin).replace('.', '{,}')}$`],
pourquoi: [`L'hypoténuse est $[BC]$ : le carré de $AC$ s'obtient par une soustraction, $AC^2 = BC^2 - AB^2$. Un côté de l'angle droit est d'ailleurs toujours plus court que l'hypoténuse.`, `On calcule chaque carré avant de soustraire : $${c}^2 - ${a}^2$ n'est pas $(${c} - ${a})^2$.`, `$AC$ est le nombre positif dont le carré est $${b * b}$, et non la moitié de $${b * b}$.`][k],
correction: `$AC^2 = ${c * c} - ${a * a} = ${b * b}$, donc $AC = ${b}$ cm.`,
demande: 'Combien mesure $AC$, en centimètres ?', reponse: b, cible: 'AC',
indice: 'Refais le calcul à partir de la ligne 1, en remplaçant chaque carré par sa valeur.', indice2: ['Compare le résultat de la copie avec $BC$ : quel côté doit être le plus long ?', 'Les puissances sont prioritaires sur la soustraction.', 'Contrôle la fin : quel nombre, multiplié par lui-même, donne $AC^2$ ?'][k]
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
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const C = G.atelierFigures.C;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const rect = G.atelierFigures.rect;
const polygone = G.atelierFigures.polygone;
const ligne = G.atelierFigures.ligne;
const cercle = G.atelierFigures.cercle;
const ellipse = G.atelierFigures.ellipse;
const point = G.atelierFigures.point;
const fig = G.atelierFigures.fig;
const cote = G.atelierFigures.cote;
const droit = G.atelierFigures.droit;
const nom = G.atelierFigures.nom;
const milieu = G.atelierFigures.milieu;
const triangle = G.atelierFigures.triangle;
const AJOUT = 'Tu as ajouté les longueurs. Ce sont leurs carrés qui s\'ajoutent : calcule d\'abord chaque carré.', RETRAIT = 'Tu as soustrait les longueurs. Ce sont leurs carrés qu\'il faut soustraire : calcule d\'abord chaque carré.';
const CARRE = 'C\'est le carré de la longueur cherchée. Quel nombre positif, multiplié par lui-même, donne ce résultat ?', MOITIE = 'Tu as pris la moitié du carré. On cherche le nombre positif qui, multiplié par lui-même, donne ce carré.';
const DOUBLE = 'C\'est ce qu\'on obtient en doublant au lieu de mettre au carré. $5^2$, c\'est $5 \\times 5$, et non $2 \\times 5$.';
const COMPARE = 'Calcule séparément le carré du plus grand côté, puis la somme des carrés des deux autres. Compare ensuite les deux résultats.';
const SOMMET = 'L\'angle droit est en face du plus grand côté. Quel sommet n\'est pas une extrémité de ce côté ?';
const arrondi = (x, d) => Math.round(x * 10 ** d + 1e-6) / 10 ** d;
const valeurs = (x, juste) => (x > 0 && Number.isFinite(x) && Math.abs(x - juste) > 1e-9 ? [x, arrondi(x, 2), arrondi(x, 1), ...(x > 20 ? [arrondi(x, 0)] : [])] : []).filter((v, i, t) => t.indexOf(v) === i && Math.abs(v - x) <= x / 20 && Math.abs(v - juste) > 1e-9).map((v) => String(+v.toFixed(6)).replace('.', ','));
const prevues = (juste, l) => {
const pris = new Set(), t = l.map(([v, m]) => ({ m, a: [], x: [].concat(v).map((z) => valeurs(z, juste)) }));
for (const k of [0, 1]) for (const e of t) for (const z of e.x) for (const v of k ? z.slice(1) : z.slice(0, 1)) if (!pris.has(v)) { pris.add(v); e.a.push(v); }
return t.filter((e) => e.a.length).map(({ a, m }) => ({ a, m }));
};
const proche = (x, y, e = 1e-9) => Math.abs(x - y) < e;
const surHyp = (a, b) => [[a + b, AJOUT], [a * a + b * b, CARRE], ...(proche(Math.abs(a - b), 2) ? [[Math.sqrt(2 * (a + b)), 'C\'est trop court : l\'hypoténuse est le plus grand côté. Vérifie chaque carré ($5^2$, c\'est $5 \\times 5$), puis l\'opération entre les deux.']] : [[Math.sqrt(Math.abs(a * a - b * b)), 'Tu as soustrait les carrés. Or on cherche l\'hypoténuse, le plus grand côté : on ajoute les carrés des deux autres.'], [Math.sqrt(2 * (a + b)), DOUBLE]]), [(a * a + b * b) / 2, MOITIE]];
const surCote = (c, a, hyp = 'La plus grande longueur donnée est l\'hypoténuse') => [...(proche(c - a, 2) ? [[2, 'Ce sont les carrés des longueurs qu\'il faut soustraire : calcule d\'abord chaque carré. $5^2$, c\'est $5 \\times 5$, et non $2 \\times 5$.']] : [[c - a, RETRAIT], [Math.sqrt(2 * (c - a)), DOUBLE]]), [Math.hypot(a, c), `Tu as ajouté les carrés. ${hyp} : la longueur cherchée est plus petite, on soustrait.`], [c * c - a * a, CARRE], [(c * c - a * a) / 2, MOITIE]];
const NOMS = [['R', 'S', 'T'], ['M', 'N', 'P'], ['E', 'F', 'G'], ['I', 'J', 'K'], ['U', 'V', 'W'], ['K', 'L', 'M'], ['P', 'Q', 'R']];
const cm = (x) => `${String(x).replace('.', ',')} cm`, gras = { g: 700, h: 1 };
const tourne = (angles) => { const a = pick(angles) * Math.PI / 180, s = pick([1, -1]); return ([u, v]) => [s * u * Math.cos(a) - v * Math.sin(a), s * u * Math.sin(a) + v * Math.cos(a)]; };
const rectangleEn = (n, x, y, cotes) => { const f = tourne([0, 90, 180, 270, 20, -25, 160, 205]), [R, X, Y] = n; return triangle({ [R]: [0, 0], [X]: f([x, 0]), [Y]: f([0, y]) }, { droit: R, cotes, l: 230, h: 150 }); };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_G0(q, o) {
const S = q.statement.replace(/<svg[\s\S]*?<\/svg>|<[^>]*>/g, ' '), n = o.nombres(S), bon = q.options && q.options[q.correctIndex], juste = q.options ? NaN : Number(String(q.answer).replace(',', '.'));
const V = Object.fromEntries([...S.matchAll(/\b([A-Z]{2}) = (\d+(?:\{,\}\d+)?)/g)].map((m) => [m[1], Number(m[2].replace('{,}', '.'))])), [v, w] = Object.values(V).sort((a, b) => a - b);
const f = (...l) => prevues(juste, l), autres = (test, m) => q.options.filter((t) => t !== bon && test(t)).map((a) => ({ a, m }));
switch (q.title) {
case 'Identifier l\'hypoténuse':
return [{ a: /^On ne peut pas/, m: 'Aucune longueur n\'est nécessaire. L\'énoncé donne le sommet de l\'angle droit, et l\'hypoténuse est en face.' }, ...autres((t) => /^\$\[/.test(t), 'Ce côté est un côté de l\'angle droit. L\'hypoténuse est en face : elle ne passe pas par le sommet de l\'angle droit.')];
case 'Écrire l\'égalité de Pythagore':
return [...autres((t) => /\^2/.test(t), 'Le carré placé seul doit être celui de l\'hypoténuse. Quel côté est en face de l\'angle droit ?'), ...autres((t) => !/\^2/.test(t), 'Cette égalité ajoute des longueurs. Dans le théorème de Pythagore, on ajoute les carrés des longueurs.')];
case 'Calcul de l\'hypoténuse (Pythagore direct)': case 'Calculer l\'hypoténuse (valeur arrondie)': case 'Calcul de l\'hypoténuse (Triplet 3-4-5)': return f(...surHyp(v, w));
case 'Calcul d\'un côté de l\'angle droit (Pythagore)': case 'Calculer un côté de l\'angle droit (valeur arrondie)': case 'Calcul d\'un côté de l\'angle droit': return f(...surCote(w, v));
case 'Problème : l\'échelle contre le mur': return f(...surCote(n[0], n[1], 'Or l\'échelle est l\'hypoténuse'));
case 'Diagonale d\'un rectangle': case 'Écran au format 4/3 et diagonale (Brevet)': return f(...surHyp(n[0], n[1]), [2 * (n[0] + n[1]), 'C\'est le périmètre du rectangle. On demande la diagonale, qui le partage en deux triangles rectangles.'], [n[0] * n[1], 'C\'est l\'aire du rectangle. On demande une longueur, celle de la diagonale.']);
case 'Trouver l\'erreur : différence de carrés':
return ['1', '2', '3', '4'].filter((k) => k !== q.answer).map((a) => ({ a, m: a > q.answer ? 'Cette ligne découle d\'une ligne fausse, placée plus haut. On demande la première ligne fausse.' : a === '1' ? 'Cette ligne est juste : $[BC]$ est en face de l\'angle droit, son carré est seul. Contrôle la suite.' : 'Cette ligne est juste. Refais les calculs des lignes suivantes, une par une.' }));
case 'Corriger l\'erreur : différence de carrés': {
const copie = Number(((S.match(/Ligne 4\*\* : \$AC (?:=|\\approx) ([\d{},]+)\$/) || [])[1] || '0').replace('{,}', '.'));
return f([copie, 'C\'est encore le résultat de la copie. Cherche la première ligne fausse, puis refais le calcul à partir d\'elle.'], ...surCote(V.BC, V.AB, 'Or $[BC]$ est l\'hypoténuse'));
}
case 'Le triangle est-il rectangle ? En quel sommet ?': case 'Démontrer qu\'un triangle est rectangle ou non (décimaux)': case 'Contraposée du théorème de Pythagore':
return autres(() => true, COMPARE).map((e) => (/^On ne/.test(e.a) ? { a: e.a, m: 'Les trois longueurs suffisent. Compare le carré du plus grand côté et la somme des carrés des deux autres.' } : /^Oui/.test(e.a) && /^Oui/.test(bon) ? { a: e.a, m: SOMMET } : e));
case 'Problème type brevet : Pythagore puis sa réciproque':
return autres(() => true, 'Commence par $AC^2$, dans le triangle $ABC$. Compare ensuite le carré du plus grand côté de $ACD$ et la somme des deux autres carrés.').map((e) => (/^Oui/.test(e.a) && /^Oui/.test(bon) ? { a: e.a, m: SOMMET } : e));
case 'Pythagore dans un triangle quelconque (hauteur)': {
const [c, h, r] = n, [B, D] = (S.match(/longueur \$(\w)(\w)\$/) || []).slice(1), d = Math.sqrt(c * c - h * h);
return f([d, proche(d, c - h + r) ? `Il y a deux étapes. Calcule $${B}H$ avec les carrés des longueurs, puis ajoute $H${D}$.` : `C'est la longueur $${B}H$. Il reste à ajouter $H${D}$ pour obtenir $${B}${D}$.`], [Math.hypot(c, h) + r, `Tu as ajouté les carrés pour trouver $${B}H$. Or $[${B}H]$ est un côté de l'angle droit : on soustrait.`], [c - h + r, RETRAIT], [d * d + r, `Tu as oublié la racine carrée : tu as ajouté $${B}H^2$ et $H${D}$.`], [c + r, `Tu as ajouté deux longueurs qui ne sont pas sur la même droite. Calcule d'abord $${B}H$.`]);
}
case 'Problème : le raccourci par la diagonale': {
const [a, b] = n, d = Math.hypot(a, b);
return f([d, 'C\'est la longueur de la diagonale. Compare-la maintenant au trajet qui longe deux côtés.'], [a + b, 'C\'est la longueur du trajet qui longe deux côtés. Combien de mètres sont économisés ?'], [2 * (a + b) - d, 'Tu as compté tout le tour. Pour aller au coin opposé, on longe seulement deux côtés.'], [a * a + b * b - a - b, 'Tu as oublié la racine carrée dans le calcul de la diagonale.']);
}
case 'Périmètre d\'un triangle rectangle': {
const b = Math.sqrt(w * w - v * v);
return f([b, 'C\'est le troisième côté. Le périmètre est la somme des trois longueurs.'], [v + w, 'Tu as ajouté seulement les deux longueurs données. Il manque le troisième côté.'], [v + w + Math.hypot(v, w), 'Tu as ajouté les carrés pour trouver le troisième côté. Or l\'hypoténuse est donnée : on soustrait.'], [2 * w, 'Tu as soustrait les longueurs pour trouver le troisième côté. Ce sont leurs carrés qu\'il faut soustraire.'], [v * b / 2, 'C\'est l\'aire du triangle. On demande son périmètre, la somme des trois longueurs.']);
}
case 'Aire d\'un rectangle connaissant sa diagonale': {
const b = Math.sqrt(w * w - v * v);
return f([b, 'C\'est la largeur du rectangle. Il reste à calculer son aire.'], [2 * (v + b), 'C\'est le périmètre du rectangle. L\'aire est le produit de la longueur par la largeur.'], [v * b / 2, 'C\'est l\'aire d\'un des deux triangles. Le rectangle est formé de deux triangles.'], [v * w, 'Tu as multiplié la diagonale par la longueur. L\'aire d\'un rectangle utilise deux côtés, pas la diagonale.'], [v * (w - v), RETRAIT], [v * Math.hypot(v, w), 'Tu as ajouté les carrés pour trouver la largeur. Or la diagonale est l\'hypoténuse : on soustrait.']);
}
case 'Problème type brevet : démontrer puis calculer une aire': {
const [a, b, c] = Object.values(V).sort((x, y) => x - y);
return f([a * b, 'C\'est l\'aire d\'un rectangle. Le triangle rectangle en est la moitié.'], [[a * c / 2, b * c / 2], 'Tu as pris le plus grand côté comme base ou comme hauteur. Ici, ce sont les deux côtés de l\'angle droit.'], [a + b + c, 'C\'est le périmètre du triangle. On demande son aire.'], [a * b * c, 'Une aire est le produit de deux longueurs, pas de trois. Quels côtés sont perpendiculaires ?']);
}
case 'Problème type brevet : l\'échelle qui glisse': {
const [l, d, e] = n, h = Math.sqrt(l * l - d * d), k = Math.sqrt(l * l - e * e);
return f([e - d, 'C\'est la distance parcourue par le pied de l\'échelle. Le haut ne descend pas de la même longueur.'], [[h, k], 'C\'est une seule des deux hauteurs. De combien le haut de l\'échelle est-il descendu, entre le départ et l\'arrivée ?'], [Math.sqrt(e * e - d * d), 'Tu as fait un seul calcul avec les deux distances. Il y a deux triangles rectangles, avant et après la glissade.']);
}
case 'Problème type brevet : hauteur et volume d\'un cône': {
const [r, g] = n, h = Math.sqrt(g * g - r * r), t = Math.PI / 3;
return f([t * r * r * g, 'Tu as pris la génératrice pour la hauteur. La hauteur est un côté de l\'angle droit du triangle $SOA$ : calcule-la d\'abord.'], [3 * t * r * r * h, 'C\'est le volume d\'un cylindre. Celui du cône est trois fois plus petit.'], [t * r * r * Math.hypot(g, r), 'Tu as ajouté les carrés pour trouver la hauteur. Or la génératrice est l\'hypoténuse : on soustrait.'], [t * 2 * r * h, 'Tu as doublé le rayon au lieu de le mettre au carré dans l\'aire de la base.'], [r * r * h / 3, 'Il manque $\\pi$ : la base du cône est un disque.'], [h, 'C\'est la hauteur du cône. Il reste à calculer son volume.']);
}
case 'Défi : Grande diagonale d\'un pavé droit dans l\'espace': {
const [a, b, c] = n.slice(-3);
return f([a + b + c, 'Tu as ajouté les trois dimensions. La diagonale va en ligne droite : utilise deux triangles rectangles.'], [a * a + b * b + c * c, CARRE], [Math.hypot(a, b), 'C\'est la diagonale de la base. Utilise-la dans un second triangle rectangle, avec la hauteur.'], [[Math.hypot(a, c), Math.hypot(b, c)], 'C\'est la diagonale d\'une seule face. La grande diagonale traverse l\'intérieur de la boîte.']);
}
case 'Défi Seconde : Diagonale d\'un cube':
return [{ a: '4√2', m: 'C\'est la diagonale d\'une face. Utilise-la dans un second triangle rectangle, avec une arête.' }, { a: '48', m: CARRE }, { a: '12', m: 'Tu as ajouté trois arêtes. La diagonale va en ligne droite : utilise deux triangles rectangles.' }, { a: '8', m: 'Tu as peut-être ajouté deux arêtes. Commence par la diagonale d\'une face, avec le théorème de Pythagore.' }];
default: return [];
}
},
familles_G0() {
return {
1: [
() => {
const [s, t] = cherche(() => [rnd(11, 58), rnd(11, 58)], ([x, y]) => x < y && y < 3.5 * x && ![x, y, x + y, y - x].some((z) => Number.isInteger(Math.sqrt(z)))), k = pick([0, 1, 2, 2]), aires = [s, t, s + t], [a, b] = [Math.sqrt(s), Math.sqrt(t)], f = tourne([0, 90, 180, 270, 20, 110, -25]), sauf = [0, 1, 2].filter((i) => i !== k), hyp = k === 2;
const pts = [[0, 0], [a, 0], [0, b]], carres = [[pts[0], pts[1], [a, -a], [0, -a]], [pts[0], pts[2], [-b, b], [-b, 0]], [pts[1], pts[2], [b, a + b], [a + b, a]]].map((l) => l.map(f)), u = 250 / (a + 2 * b), P = (p) => [p[0] * u, -p[1] * u], tri = pts.map((p) => P(f(p)));
const ou = ['un côté de l\'angle droit', 'l\'autre côté de l\'angle droit', 'le côté en face de l\'angle droit'], mot = (i) => (i === k ? '?' : `${aires[i]} cm²`);
const dessin = carres.map((l, i) => polygone(l.map(P), { fond: i === k ? C.rouge : C.bleu, f: 0.16, c: i === k ? C.rouge : C.bleu, w: 2.4 })).join('') + polygone(tri, { w: 2.4 }) + droit(...tri, { c: C.encre }) + carres.map((l, i) => { const M = P(milieu(...l)); return T(M[0], M[1] + 6, mot(i), { c: i === k ? C.rouge : C.bleu, t: i === k ? 20 : 15, g: 700, h: 1 }); }).join('');
return exo({
title: 'L\'aire du troisième carré', skill: 'Lire le théorème de Pythagore avec des aires',
statement: `Un carré est construit sur chaque côté d'un triangle rectangle.${fig(`Triangle rectangle, avec un carré sur chaque côté. ${ou.map((x, i) => `Sur ${x} : ${mot(i)}`).join('. ')}.`, dessin)}Quelle est l'aire du carré rouge, en cm² ?`,
answer: String(aires[k]), hint1: 'Cherche l\'angle droit. Quel carré est construit sur l\'hypoténuse ?', hint2: hyp ? 'Le carré rouge est construit sur l\'hypoténuse : son aire est la somme des deux autres.' : `Le carré de $${s + t}$ cm² est construit sur l'hypoténuse : il est la somme des deux autres.`,
solution: `L'aire d'un carré est le carré de son côté. D'après le théorème de Pythagore, l'aire du carré construit sur l'hypoténuse est la somme des deux autres.\n\n${hyp ? `Le carré rouge est construit sur l'hypoténuse : $${s} + ${t} = ${s + t}$.` : `Le carré rouge est construit sur un côté de l'angle droit : $${s + t} - ${aires[1 - k]} = ${aires[k]}$.`}\n\nSon aire est de $${aires[k]}$ cm².`,
fautes: prevues(aires[k], [[hyp ? t - s : s + t + aires[1 - k], hyp ? 'Tu as soustrait. Le carré rouge est construit sur l\'hypoténuse : c\'est le plus grand des trois.' : 'Tu as ajouté. Le carré rouge est construit sur un côté de l\'angle droit : il est plus petit que celui de l\'hypoténuse.'], [Math.sqrt(aires[k]), 'C\'est la longueur du côté du carré rouge. On demande son aire.'], [aires[sauf[0]] ** 2 + aires[sauf[1]] ** 2, 'Les nombres de la figure sont déjà des aires : il ne faut pas les remettre au carré.']])
});
},
() => {
const [A, B, D, H] = pick([['M', 'N', 'P', 'H'], ['R', 'S', 'T', 'K'], ['E', 'F', 'G', 'H'], ['U', 'V', 'W', 'K'], ['I', 'J', 'L', 'H']]), haut = rnd(0, 1), f = tourne(haut ? [0, 0, 180, 25, -20] : [0, 90, 180, 20, -25]);
const h = pick([1.7, 2, 2.3]), pts = haut ? { [A]: [0, h], [B]: [-h * h / 3, 0], [D]: [3, 0], [H]: [0, 0] } : { [A]: [0, 2.4], [B]: [0, 0], [D]: [pick([2.2, 2.8]), 0], [H]: [0, 0] };
if (!haut) { const x = pts[D][0], k = pick([0.45, 0.6]); pts[H] = [x + 2.4 * k, x * k]; }
const X = Object.fromEntries(Object.entries(pts).map(([k, p]) => [k, f(p)])), xs = Object.values(X).map((p) => p[0]), ys = Object.values(X).map((p) => p[1]), u = Math.min(230 / (Math.max(...xs) - Math.min(...xs)), 160 / (Math.max(...ys) - Math.min(...ys))), P = Object.fromEntries(Object.entries(X).map(([k, p]) => [k, [p[0] * u, -p[1] * u]])), c = milieu(...Object.values(P)), t = (p, q) => L(...P[p], ...P[q], { w: 2.4 });
const TRI = haut ? [[A, B, D], [H, A, B], [H, A, D]] : [[B, A, D], [D, A, H]], [R, p, q] = pick(haut ? [...TRI, TRI[1], TRI[2]] : TRI), ordre = (a, b) => `$[${a}${b}]$`, autre = haut ? (R === A ? ordre(A, H) : ordre(B, D)) : R === B ? ordre(A, H) : ordre(A, B);
const dessin = (haut ? t(A, B) + t(A, D) + t(B, D) + t(A, H) + droit(P[A], P[B], P[D]) + droit(P[H], P[A], P[D]) : t(A, B) + t(B, D) + t(A, D) + t(D, H) + t(A, H) + droit(P[B], P[A], P[D]) + droit(P[D], P[A], P[H])) + Object.entries(P).map(([k, x]) => (haut && k === H ? nom(x, k, P[A], gras) : nom(x, k, c, gras))).join('');
return qcm({
title: 'L\'hypoténuse dans une figure', skill: 'Repérer l\'hypoténuse d\'un triangle précis',
statement: `Les angles droits sont codés sur la figure.${fig(haut ? `Triangle ${A}${B}${D} rectangle en ${A}. ${H} est sur [${B}${D}] et [${A}${H}] est perpendiculaire à [${B}${D}].` : `Triangle ${A}${B}${D} rectangle en ${B}. Triangle ${A}${D}${H} rectangle en ${D}, de l'autre côté de [${A}${D}].`, dessin)}Quelle est l'hypoténuse du triangle $${melange([R, p, q]).join('')}$ ?`,
bon: ordre(p, q), faux: [[ordre(R, p), `Dans ce triangle, $[${R}${p}]$ est un côté de l'angle droit. L'hypoténuse est en face de l'angle droit.`], [ordre(R, q), `Dans ce triangle, $[${R}${q}]$ est un côté de l'angle droit. L'hypoténuse est en face de l'angle droit.`], [autre, 'Ce segment n\'est pas un côté du triangle demandé. Suis du doigt les trois côtés de ce triangle.']],
hint1: 'Suis d\'abord du doigt les trois côtés du triangle demandé, et lui seul.', hint2: 'Quel sommet de ce triangle porte l\'angle droit ? L\'hypoténuse est le côté en face.',
solution: `Le triangle demandé est rectangle en $${R}$. Son hypoténuse est le côté en face de $${R}$ : c'est $[${p}${q}]$.${R === (haut ? H : B) ? `\n\nDans un autre triangle de la figure, ce même segment est un côté de l'angle droit.` : ''}`
});
},
() => {
const n = melange(pick(NOMS)), [R, X, Y] = n, hyp = rnd(0, 1), [a, b] = cherche(() => [rnd(3, 14), rnd(3, 14)], ([x, y]) => x < y && y < 3 * x && y - x > 1 && ![45, 65, 61, 41].includes(x * x + y * y)), c = +Math.hypot(a, b).toFixed(1), grand = Math.round(c) === b ? b + 1 : Math.round(c), [u, v] = hyp ? [a, b] : [grand, b > a && rnd(0, 1) ? b : a];
const k = Math.sqrt(grand * grand - v * v), cotes = hyp ? { [R + X]: cm(a), [R + Y]: cm(b), [X + Y]: '?' } : { [X + Y]: cm(grand), [R + X]: cm(v), [R + Y]: '?' }, deux = hyp ? [a, b] : [u, v], ecrit = (s, carre, racine) => { const t = `${deux[0]}${carre ? '^2' : ''} ${s} ${deux[1]}${carre ? '^2' : ''}`; return `$${racine ? `\\sqrt{${t}}` : t}$`; }, [oui, non] = hyp ? ['+', '-'] : ['-', '+'];
const inverse = hyp ? `$\\sqrt{${b}^2 - ${a}^2}$` : ecrit('+', 1, 1);
return qcm({
title: 'Ajouter ou soustraire ?', skill: 'Choisir le bon calcul sans l\'effectuer',
statement: `On cherche la longueur marquée « ? ».${rectangleEn(n, hyp ? a : v, hyp ? b : k, cotes)}Quel calcul donne cette longueur, en cm ?`,
bon: ecrit(oui, 1, 1), faux: [[inverse, hyp ? 'Ce calcul soustrait les carrés. Or la longueur cherchée est l\'hypoténuse : c\'est le plus grand côté.' : `Ce calcul ajoute les carrés. Or $${grand}$ cm est déjà la longueur de l'hypoténuse, le plus grand côté.`],
...tire([[ecrit(oui, 1, 0), 'Ce calcul donne le carré de la longueur. Il manque une étape pour obtenir la longueur.'], [ecrit(oui, 0, 0), `Ce calcul ${hyp ? 'ajoute' : 'soustrait'} les longueurs. Le théorème de Pythagore porte sur leurs carrés.`], [ecrit(oui, 0, 1), 'Les longueurs n\'ont pas été mises au carré. Le théorème de Pythagore porte sur les carrés des longueurs.']], 2)],
hint1: 'Où est l\'angle droit ? La longueur cherchée est-elle celle de l\'hypoténuse ?', hint2: hyp ? `$[${X}${Y}]$ est en face de l'angle droit : $${X}${Y}^2 = ${R}${X}^2 + ${R}${Y}^2$.` : `$[${X}${Y}]$ est l'hypoténuse : $${grand}^2 = ${v}^2 + ${R}${Y}^2$.`,
solution: hyp ? `La longueur cherchée est celle de l'hypoténuse : on ajoute les carrés. $${X}${Y}^2 = ${a}^2 + ${b}^2$.\n\nDonc $${X}${Y} = \\sqrt{${a}^2 + ${b}^2}$.` : `L'hypoténuse mesure $${grand}$ cm. On cherche un côté de l'angle droit : on soustrait les carrés. $${R}${Y}^2 = ${grand}^2 - ${v}^2$.\n\nDonc $${R}${Y} = \\sqrt{${grand}^2 - ${v}^2}$.`
});
},
() => {
const [A, B, D] = pick(NOMS), l = cherche(() => [rnd(6, 28), rnd(6, 28), rnd(6, 28)].map((x) => (x % 2 ? x / 2 : x)), (t) => new Set(t).size === 3 && 2 * Math.max(...t) < t[0] + t[1] + t[2] - 1), n = [A + B, B + D, A + D], [p, m, g] = [0, 1, 2].sort((i, j) => l[i] - l[j]), car = (i) => `${n[i]}^2`, [x, y] = p < m ? [p, m] : [m, p];
return qcm({
title: 'Que faut-il comparer ?', skill: 'Préparer la réciproque du théorème de Pythagore',
statement: `Dans le triangle $${A}${B}${D}$, $${n[0]} = ${nb(l[0])}$ cm, $${n[1]} = ${nb(l[1])}$ cm et $${n[2]} = ${nb(l[2])}$ cm.\n\nOn veut savoir s'il est rectangle. Quels résultats faut-il comparer ?`,
bon: `$${car(g)}$ et $${car(x)} + ${car(y)}$`,
faux: [[pick([`$${car(p)}$ et $${car(Math.min(m, g))} + ${car(Math.max(m, g))}$`, `$${car(m)}$ et $${car(Math.min(p, g))} + ${car(Math.max(p, g))}$`]), 'Le côté placé seul doit être le plus grand : lui seul peut être l\'hypoténuse. Range d\'abord les trois longueurs.'],
[`$${n[g]}$ et $${n[x]} + ${n[y]}$`, 'Ici, on compare des longueurs. L\'égalité de Pythagore porte sur les carrés des longueurs.'], [`$${car(g)}$ et $(${n[x]} + ${n[y]})^2$`, 'On ajoute les deux carrés. Le carré de la somme donne un autre résultat, plus grand.']],
hint1: 'Si le triangle est rectangle, quel côté est l\'hypoténuse ?', hint2: `La plus grande longueur est $${nb(l[g])}$ cm. Son carré se calcule seul, d'un côté.`,
solution: `Le plus grand côté est $[${n[g]}]$ : lui seul peut être l'hypoténuse.\n\nOn calcule séparément $${car(g)}$ et $${car(x)} + ${car(y)}$, puis on compare. Si les deux résultats sont égaux, le triangle est rectangle. Sinon, il ne l'est pas.`
});
},
() => {
const [A, B] = pick(NOMS), x = cherche(() => rnd(12, 142), (t) => !Number.isInteger(Math.sqrt(t)) && ![45, 65, 77, 97, 75, 33, 61].includes(t)), e = Math.floor(Math.sqrt(x));
return exo({
title: 'Entre deux entiers', skill: 'Encadrer une longueur sans calculatrice',
statement: `Dans un triangle rectangle, on a trouvé $${A}${B}^2 = ${x}$, avec $${A}${B}$ en centimètres.\n\nLa longueur $${A}${B}$ est comprise entre deux nombres entiers qui se suivent. Quel est le plus petit des deux ?`,
answer: String(e), hint1: 'Cherche deux carrés parfaits qui se suivent, l\'un plus petit que le nombre de l\'énoncé, l\'autre plus grand.', hint2: `Continue cette liste de carrés jusqu'à dépasser $${x}$ : $${e - 2}^2 = ${(e - 2) ** 2}$, $${e - 1}^2 = ${(e - 1) ** 2}$, etc.`,
solution: `$${e}^2 = ${e * e}$ et $${e + 1}^2 = ${(e + 1) ** 2}$. Donc $${e}^2 < ${A}${B}^2 < ${e + 1}^2$.\n\nUne longueur est positive, donc $${e} < ${A}${B} < ${e + 1}$. Le plus petit des deux entiers est $${e}$.`,
fautes: prevues(e, [[e + 1, 'C\'est le plus grand des deux entiers : son carré dépasse déjà le nombre de l\'énoncé. On demande l\'autre.'], [[e * e, (e + 1) ** 2], 'C\'est le carré d\'un des deux entiers. On demande l\'entier lui-même, le plus petit des deux.'], [[x / 2, Math.floor(x / 2)], 'Tu as pris la moitié. On cherche une longueur dont le carré est donné : quel nombre, multiplié par lui-même, en est proche ?'], [Math.sqrt(x), 'C\'est la longueur, arrondie. On demande un nombre entier : celui qui est juste en dessous.'], [x - 1, `Tu as encadré $${A}${B}^2$. On demande un encadrement de $${A}${B}$.`]])
});
}
],
2: [
() => {
const n = melange(pick(NOMS)), [R, X, Y] = n, hyp = rnd(0, 1), sansCarre = (z) => [4, 9, 25, 49, 169].every((k) => z % k);
const [a, b, x] = cherche(() => { const [p, r] = [rnd(2, 12), rnd(3, 13)]; return [p, r, hyp ? p * p + r * r : r * r - p * p]; }, ([p, r, z]) => p < r && z > 2 && sansCarre(z) && ![13, 29, 33, 61, 65, 77, 97].includes(z) && r < 3 * p && !proche(Math.sqrt(z), Math.round(Math.sqrt(z)), 0.05) && (hyp ? r > p + 1 : z < 9 * p * p && 9 * z > p * p)), u = hyp ? X + Y : R + Y, r = Math.sqrt(x), l = [a, b, hyp ? b : r];
return exo({
title: 'Donner la valeur exacte', skill: 'Écrire une longueur avec une racine carrée',
statement: `Donner la **valeur exacte** de $${u}$, en cm.${rectangleEn(n, a, l[2], hyp ? { [R + X]: cm(a), [R + Y]: cm(b), [X + Y]: '?' } : { [R + X]: cm(a), [X + Y]: cm(b), [R + Y]: '?' })}*On ne demande pas d'arrondi.*`,
answer: `√${x}`, hint1: `La longueur cherchée est-elle celle de l'hypoténuse ? Calcule d'abord $${u}^2$.`, hint2: `$${u}^2 = ${hyp ? `${a}^2 + ${b}` : `${b}^2 - ${a}`}^2$. Ce résultat n'est pas un carré parfait : quel symbole permet d'écrire la longueur exacte ?`,
solution: `Le triangle est rectangle en $${R}$. D'après le théorème de Pythagore, $${X}${Y}^2 = ${R}${X}^2 + ${R}${Y}^2$.\n\n${hyp ? `$${u}^2 = ${a}^2 + ${b}^2$` : `$${b}^2 = ${a}^2 + ${u}^2$`}, donc $${u}^2 = ${hyp ? `${a * a} + ${b * b}` : `${b * b} - ${a * a}`} = ${x}$.\n\nUne longueur est positive, donc $${u} = \\sqrt{${x}}$ cm. C'est la valeur exacte. Au dixième près, la calculatrice donne $${u} \\approx ${nb(+r.toFixed(1))}$ cm.`,
fautes: [{ a: String(x), m: 'C\'est le carré de la longueur cherchée. Ce n\'est pas un carré parfait : quel symbole permet d\'écrire la longueur elle-même ?' }, { a: hyp ? `√${b * b - a * a}` : `√${a * a + b * b}`, m: hyp ? 'Tu as soustrait les carrés. Or on cherche l\'hypoténuse, le plus grand côté : on ajoute les carrés des deux autres.' : `Tu as ajouté les carrés. Or $[${X}${Y}]$ est l'hypoténuse : la longueur cherchée est plus petite, on soustrait.` },
{ a: String(hyp ? a + b : b - a), m: `Tu as ${hyp ? 'ajouté' : 'soustrait'} les longueurs. La racine carrée d'une ${hyp ? 'somme' : 'différence'} n'est pas la ${hyp ? 'somme' : 'différence'} des racines carrées.` }, { a: hyp ? `√${a + b}` : `√${b - a}`, m: 'Tu as oublié de mettre les longueurs au carré avant de prendre la racine carrée.' }].filter((e) => e.a !== `√${x}` && e.a !== '√1')
});
},
() => {
const [S, X, Y] = melange(pick(NOMS)), nomme = melange([S, X, Y]).join(''), egal = rnd(0, 1), [p, q, r] = pick([[10, 24, 26], [16, 30, 34], [1.5, 2, 2.5], [4.5, 6, 7.5], [12, 16, 20], [3.6, 4.8, 6], [1.4, 4.8, 5], [2.4, 3.2, 4], [7, 24, 25], [9, 40, 41], [2, 4.8, 5.2], [8, 15, 17], [1.6, 3, 3.4]]), g = egal ? r : +(r + (Number.isInteger(p) ? 1 : 0.1) * (r - q > (Number.isInteger(p) ? 1 : 0.1) ? pick([-1, 1]) : 1)).toFixed(1), k = (t) => nb(+(t * t).toFixed(2)), [u, v] = rnd(0, 1) ? [[S + X, p], [S + Y, q]] : [[S + Y, q], [S + X, p]];
const REC = 'D\'après la réciproque du théorème de Pythagore', THE = 'D\'après le théorème de Pythagore', oui = (c, z) => `${c}, $${nomme}$ est rectangle en $${z}$.`, non = (c) => `${c}, $${nomme}$ n'est pas rectangle.`, CON = 'D\'après la contraposée du théorème de Pythagore';
const compare = 'Compare les deux résultats. Sont-ils égaux ou différents ? L\'énoncé à citer en dépend.', mauvais = [[oui(REC, X), egal ? SOMMET : compare], [oui(THE, S), 'Ce théorème s\'utilise quand on sait déjà que le triangle est rectangle. Ici, on ne le sait pas encore.'], [non(REC), 'La réciproque part d\'une égalité, et elle prouve qu\'un triangle est rectangle. Elle ne prouve jamais le contraire.']];
return qcm({
title: 'Quelle conclusion écrire ?', skill: 'Rédiger avec la réciproque ou la contraposée',
statement: `Dans le triangle $${nomme}$, le plus grand côté est $[${X}${Y}]$. On a calculé séparément :\n\n• $${X}${Y}^2 = ${nb(g)}^2 = ${k(g)}$ ;\n\n• $${u[0]}^2 + ${v[0]}^2 = ${nb(u[1])}^2 + ${nb(v[1])}^2 = ${nb(+(p * p + q * q).toFixed(2))}$.\n\nQuelle conclusion faut-il écrire ?`,
bon: egal ? oui(REC, S) : non(CON), faux: [egal ? [non(CON), compare] : [oui(REC, S), compare], ...tire(mauvais, 2)],
hint1: 'Les deux résultats sont-ils égaux ?', hint2: 'La réciproque part d\'une égalité. La contraposée part de deux résultats différents.',
solution: egal ? `Les deux résultats sont égaux : $${X}${Y}^2 = ${u[0]}^2 + ${v[0]}^2$.\n\nD'après la **réciproque** du théorème de Pythagore, le triangle $${nomme}$ est rectangle. L'angle droit est en face du plus grand côté $[${X}${Y}]$ : il est en $${S}$.` : `Les deux résultats sont différents : $${X}${Y}^2 \\neq ${u[0]}^2 + ${v[0]}^2$.\n\nSi le triangle était rectangle, le théorème donnerait une égalité. D'après la **contraposée** du théorème de Pythagore, le triangle $${nomme}$ n'est pas rectangle.`
});
},
() => {
const { nom: qui } = prenom(), e = pick([50, 100, 200, 250]), [x, y] = cherche(() => [rnd(2, 8), rnd(2, 6)], ([a, b]) => a !== b && !['3 6', '6 3', '7 4', '6 5', '5 6', '2 3', '3 2'].includes(`${a} ${b}`)), d = e * Math.hypot(x, y), r = Math.round(d), u = 30, [l, h] = [Math.max(x + 1, 8), Math.max(y + 1, 6)], i = rnd(0, l - x), j = rnd(0, h - y), sens = rnd(0, 1);
const [[A, dA], [B, dB]] = tire([['G', 'la gare'], ['M', 'le musée'], ['P', 'la piscine'], ['S', 'le stade'], ['L', 'le lycée'], ['T', 'le théâtre']], 2), a = [i, sens ? j : j + y], b = [i + x, sens ? j + y : j], P = ([c, m]) => [c * u, m * u];
let g = ''; for (let c = 0; c <= l; c++) g += L(c * u, 0, c * u, h * u, { c: C.gris, w: 1 }); for (let m = 0; m <= h; m++) g += L(0, m * u, l * u, m * u, { c: C.gris, w: 1 });
const k = sens ? 1 : -1, lettre = (p, s, v) => point(P(p), C.bleu) + T(P(p)[0] + 14 * v, P(p)[1] + 6 + 14 * k * v, s, { c: C.bleu, t: 17, g: 700 });
return exo({
title: 'À vol d\'oiseau', skill: 'Trouver un triangle rectangle sur un quadrillage',
statement: `Sur ce plan, un carreau représente un carré de $${e}$ m de côté.${fig(`Plan quadrillé. ${A} : colonne ${a[0]}, ligne ${a[1]}. ${B} : colonne ${b[0]}, ligne ${b[1]}. Un segment en pointillés relie ${A} à ${B}.`, g + L(...P(a), ...P(b), { c: C.rouge, w: 2.4, d: '6 5' }) + lettre(a, A, -1) + lettre(b, B, 1))}${qui} va de ${dA} $${A}$ à ${dB} $${B}$. Quelle est la distance à vol d'oiseau, en m ? Arrondir à l'unité si besoin.`.replace(/ à le /g, ' au ').replace(/ de le /g, ' du '),
answer: String(r), hint1: 'À vol d\'oiseau, on va en ligne droite. De quel triangle rectangle ce segment est-il l\'hypoténuse ?', hint2: `En suivant les lignes, on compte $${x}$ carreaux dans un sens et $${y}$ dans l'autre. Combien de mètres dans chaque sens ?`,
solution: `Les lignes du quadrillage sont perpendiculaires. Le segment $[${A}${B}]$ est l'hypoténuse d'un triangle rectangle. Ses autres côtés mesurent $${x}$ et $${y}$ carreaux, soit $${nb(e * x)}$ m et $${nb(e * y)}$ m.\n\nD'après le théorème de Pythagore, $${A}${B}^2 = ${nb(e * x)}^2 + ${nb(e * y)}^2$.\n\nDonc $${A}${B}^2 = ${nb((e * x) ** 2 + (e * y) ** 2)}$ et $${A}${B} ${Number.isInteger(d) ? '=' : '\\approx'} ${nb(r)}$ m.`,
fautes: prevues(r, [[e * (x + y), 'C\'est la longueur en suivant les lignes du plan. À vol d\'oiseau, on va en ligne droite.'], [Math.hypot(x, y), 'C\'est un nombre de carreaux. On demande une distance en mètres : regarde l\'échelle du plan.'], [e * +Math.hypot(x, y).toFixed(1), 'Tu as arrondi le nombre de carreaux avant de multiplier. On arrondit une seule fois, à la fin.'], [e * Math.sqrt(Math.abs(x * x - y * y)), 'Tu as soustrait les carrés. Or la distance cherchée est l\'hypoténuse : on ajoute.'], [e * (x * x + y * y), 'Tu as oublié la racine carrée dans le calcul de l\'hypoténuse.'], [e * e * (x * x + y * y), CARRE]])
});
}
],
3: [
() => {
const [p, k] = cherche(() => [pick([22, 24, 27, 32, 40, 42, 43, 48, 50, 55, 58, 60, 65, 70, 75, 77, 83, 85, 98]), rnd(0, 1)], ([t, i]) => { const D = 2.54 * t, c = +(D * (i ? 16 : 9) / Math.sqrt(337)).toFixed(1); return Math.round(Math.sqrt(D * D - c * c)) === Math.round(Math.sqrt((+D.toFixed(1)) ** 2 - c * c)); }), D = +(2.54 * p).toFixed(2), c = +(D * (k ? 16 : 9) / Math.sqrt(337)).toFixed(1), x = Math.sqrt(D * D - c * c), r = Math.round(x), [quoi, autre] = k ? ['hauteur', 'large'] : ['largeur', 'haut'];
const [A, B, D2, E] = [[0, 130], [231, 130], [231, 0], [0, 0]];
return exo({
title: 'Un écran vendu en pouces', skill: 'Convertir, puis calculer un côté de l\'angle droit',
statement: `La taille d'un écran est la longueur de sa diagonale, exprimée en pouces. Un pouce mesure $2{,}54$ cm.${fig(`Écran rectangulaire. Diagonale : ${p} pouces. ${k ? `Largeur : ${cm(c)}. Hauteur` : `Hauteur : ${cm(c)}. Largeur`} : ?.`, polygone([A, B, D2, E], { fond: C.bleu, f: 0.1, w: 4 }) + L(...A, ...D2, { c: C.orange, w: 2.4 }) + cote(A, D2, `${p} pouces`, B, { c: C.orange }) + cote(A, B, k ? cm(c) : '?', E, { t: k ? 14 : 17 }) + cote(B, D2, k ? '?' : cm(c), A, { t: k ? 17 : 14 }))}Un écran de $${p}$ pouces est ${autre} de $${nb(c)}$ cm. Quelle est sa ${quoi}, en cm ? Arrondir à l'unité.`,
answer: String(r), hint1: 'Les deux longueurs données ne sont pas dans la même unité. Par quoi faut-il commencer ?', hint2: `La diagonale mesure $${p} \\times 2{,}54 = ${nb(D)}$ cm. Dans un rectangle, c'est l'hypoténuse d'un triangle rectangle.`,
solution: `On convertit la diagonale : $${p} \\times 2{,}54 = ${nb(D)}$ cm.\n\nUn rectangle a quatre angles droits. La diagonale est donc l'hypoténuse d'un triangle rectangle. On note $x$ la ${quoi}.\n\nD'après le théorème de Pythagore, $${nb(D)}^2 = ${nb(c)}^2 + x^2$.\n\nDonc $x^2 = ${nb(D)}^2 - ${nb(c)}^2$, soit $x^2 = ${nb(+(D * D - c * c).toFixed(4))}$ et $x \\approx ${r}$.\n\nLa ${quoi} de l'écran est d'environ $${r}$ cm.`,
fautes: prevues(r, [[[Math.sqrt(Math.abs(c * c - p * p)), Math.hypot(c, p)], 'La diagonale est en pouces, l\'autre longueur en centimètres. Convertis avant d\'écrire l\'égalité.'], [Math.hypot(D, c), 'Tu as ajouté les carrés. Or la diagonale est l\'hypoténuse : la longueur cherchée est plus petite, on soustrait.'], [D, 'C\'est la diagonale, convertie en centimètres. Utilise-la maintenant dans un triangle rectangle.'], [x / 2.54, 'C\'est la bonne longueur, mais en pouces. On la demande en centimètres.'], [D - c, RETRAIT], [D * D - c * c, CARRE]])
});
},
() => {
const [a, h, c] = pick([[4, 3, 5], [6, 2.5, 6.5], [3.6, 1.5, 3.9], [4.8, 2, 5.2], [4.8, 3.6, 6], [3.6, 2.7, 4.5], [3, 1.6, 3.4], [4.5, 2.4, 5.1], [6, 3.2, 6.8], [3.5, 1.2, 3.7], [5.2, 3.9, 6.5], [4.4, 3.3, 5.5]]), l = rnd(Math.ceil(2 * a) + 1, 15), [un, le] = pick([['d\'une maison', 'La maison'], ['d\'une grange', 'La grange'], ['d\'un chalet', 'Le chalet'], ['d\'un hangar', 'Le hangar']]), x = +(2 * c * l).toFixed(2), m = (t) => `${String(t).replace('.', ',')} m`;
const y = 65 * h / a, S = [65, -46 - y], [dx, dy] = [112, -32], recule = ([u, v]) => [u + dx, v + dy], [A, B, M, N] = [[0, 0], [130, 0], [130, -46], [0, -46]];
const dessin = polygone([B, recule(B), recule(M), M], { fond: C.gris, f: 0.12, w: 2 }) + polygone([A, B, M, S, N], { fond: C.gris, f: 0.06, w: 2 }) + polygone([M, recule(M), recule(S), S], { fond: C.orange, f: 0.35, c: C.orange, w: 2.4 }) + L(...S, ...N, { c: C.orange, w: 2.4 }) + L(...N, ...M, { w: 1.6, d: '5 4' }) + L(65, -46, ...S, { c: C.bleu, w: 2, d: '5 4' }) + droit([65, -46], M, S)
+ L(-10, -46, -10, S[1], { c: C.bleu, w: 1.6 }) + L(-14, -46, -6, -46, { c: C.bleu, w: 1.6 }) + L(-14, S[1], -6, S[1], { c: C.bleu, w: 1.6 }) + T(-19, -41 - y / 2, m(h), { a: 'end', c: C.bleu }) + cote(A, B, m(2 * a), S, { c: C.bleu }) + cote(B, recule(B), m(l), S, { c: C.bleu });
return exo({
title: 'Un toit à deux pans', skill: 'Trouver le triangle rectangle utile, puis calculer une aire',
statement: `Le toit ${un} est formé de deux rectangles identiques.${fig(`Maison à toit pointu, en perspective. Largeur : ${m(2 * a)}. Longueur : ${m(l)}. Hauteur du toit, du haut des murs au sommet : ${m(h)}. Le sommet est au-dessus du milieu de la largeur.`, dessin)}${le} mesure $${nb(2 * a)}$ m de large et $${l}$ m de long. Le sommet du toit est à $${nb(h)}$ m au-dessus du haut des murs.\n\nQuelle est l'aire totale du toit, en m² ?`,
answer: rep(x), hint1: 'Il faut d\'abord la longueur de la pente, du haut du mur jusqu\'au sommet. Quel triangle rectangle la contient ?', hint2: `Le sommet est au-dessus du milieu : les côtés de l'angle droit mesurent $${nb(h)}$ m et $${nb(2 * a)} : 2 = ${nb(a)}$ m.`,
solution: `**La pente.** Le sommet est au-dessus du milieu de la largeur : $${nb(2 * a)} : 2 = ${nb(a)}$ m. D'après le théorème de Pythagore, la longueur $p$ de la pente vérifie :\n\n$p^2 = ${nb(a)}^2 + ${nb(h)}^2 = ${nb(+(c * c).toFixed(2))}$, donc $p = ${nb(c)}$ m.\n\n**L'aire.** Chaque pan est un rectangle de $${nb(c)}$ m sur $${l}$ m : son aire est de $${nb(+(c * l).toFixed(2))}$ m².\n\nIl y a deux pans : le toit a une aire de $2 \\times ${nb(+(c * l).toFixed(2))} = ${nb(x)}$ m².`,
fautes: prevues(x, [[2 * l * Math.hypot(2 * a, h), 'Tu as pris toute la largeur. Le sommet est au milieu : un pan ne couvre que la moitié de la largeur.'], [c * l, 'C\'est l\'aire d\'un seul pan. Le toit en a deux.'], [2 * a * l, 'C\'est l\'aire du sol. Les pans du toit sont en pente : leur aire totale est plus grande.'], [2 * l * (a + h), 'Tu as ajouté les longueurs pour trouver la pente. Ce sont leurs carrés qui s\'ajoutent.'], [2 * l * Math.sqrt(Math.abs(a * a - h * h)), 'Tu as soustrait les carrés. Or la pente est l\'hypoténuse : on ajoute.'], [[c, 2 * c], 'C\'est une longueur, mesurée le long de la pente. Il reste à calculer une aire.']])
});
},
() => {
const [h, l] = pick([[1.2, [[1.6, 2], [3.5, 3.7]]], [1.2, [[0.9, 1.5], [1.6, 2]]], [1.2, [[0.9, 1.5], [3.5, 3.7]]], [1.5, [[2, 2.5], [3.6, 3.9]]], [1.5, [[0.8, 1.7], [2, 2.5]]], [0.9, [[1.2, 1.5], [4, 4.1]]], [0.8, [[0.6, 1], [1.5, 1.7]]], [1.6, [[1.2, 2], [3, 3.4]]]]), [[a, s], [b, t]] = melange(l), p = cherche(() => pick([1, 1.2, 1.4, 1.8, 2, 2.2, 2.5]), (z) => ![a, b, s, t, s + t - a - b, a + b - s - t + 2 * h].some((y) => proche(y, z))), k = rnd(0, 1), sol = +(a + p + b).toFixed(2), piste = +(s + p + t).toFixed(2), x = k ? sol : piste, m = (z) => `${String(z).replace('.', ',')} m`, v = (z) => nb(z);
const u = 300 / sol, A = [0, 0], H = [a * u, 0], B = [a * u, -h * u], D = [(a + p) * u, -h * u], K = [(a + p) * u, 0], E = [sol * u, 0], c = [(sol / 2) * u, -h * u / 2], bas = [c[0], -400];
const dessin = polygone([A, B, D, E], { fond: C.bleu, f: 0.1, w: 2.6 }) + L(...B, ...H, { d: '5 4', w: 1.6 }) + L(...D, ...K, { d: '5 4', w: 1.6 }) + droit(H, A, B) + droit(K, E, D) + cote(B, D, m(p), c) + T(H[0] + 6, -h * u / 2 + 5, m(h), { a: 'start', h: 1 })
+ (k ? cote(A, B, m(s), c) + cote(D, E, m(t), c) : cote(A, H, m(a), bas) + cote(K, E, m(b), bas)) + T(-2, 18, 'A', gras) + nom(B, 'B', K, gras) + nom(D, 'C', H, gras) + T(E[0] + 2, 18, 'D', gras);
return exo({
title: 'Un module de skatepark', skill: 'Calculer dans deux triangles rectangles',
statement: `Un module de skatepark est formé d'une montée $[AB]$, d'un plateau horizontal $[BC]$ et d'une descente $[CD]$. Il est posé sur un sol horizontal.${fig(`Module vu de côté, de hauteur ${m(h)}. Plateau : ${m(p)}. ${k ? `Montée : ${m(s)}. Descente : ${m(t)}.` : `Au sol, sous la montée : ${m(a)}. Au sol, sous la descente : ${m(b)}.`}`, dessin)}${k ? 'Quelle longueur de sol occupe-t-il, de $A$ à $D$, en m ?' : 'Quelle distance parcourt-on en roulant de $A$ à $D$, en m ?'}`,
answer: rep(x), hint1: `La montée et la descente sont deux hypoténuses. ${k ? 'Que faut-il calculer sous chacune d\'elles ?' : 'Quels sont les deux triangles rectangles ?'}`, hint2: k ? `Sous la montée, la longueur au sol $x$ vérifie $${v(s)}^2 = x^2 + ${v(h)}^2$. Fais de même sous la descente.` : `Pour la montée, $AB^2 = ${v(a)}^2 + ${v(h)}^2$. Fais de même pour la descente.`,
solution: k ? `Sous la montée, on note $x$ la longueur au sol. La montée est l'hypoténuse :\n\n$x^2 = ${v(s)}^2 - ${v(h)}^2 = ${v(+(a * a).toFixed(2))}$, donc $x = ${v(a)}$ m.\n\nOn fait de même sous la descente :\n\n$y^2 = ${v(t)}^2 - ${v(h)}^2 = ${v(+(b * b).toFixed(2))}$, donc $y = ${v(b)}$ m.\n\nSous le plateau, la longueur au sol est celle du plateau : $${v(p)}$ m.\n\n$${v(a)} + ${v(p)} + ${v(b)} = ${v(sol)}$ : le module occupe $${v(sol)}$ m au sol.` : `La montée et la descente sont les hypoténuses de deux triangles rectangles.\n\n$AB^2 = ${v(a)}^2 + ${v(h)}^2 = ${v(+(s * s).toFixed(2))}$, donc $AB = ${v(s)}$ m.\n\n$CD^2 = ${v(b)}^2 + ${v(h)}^2 = ${v(+(t * t).toFixed(2))}$, donc $CD = ${v(t)}$ m.\n\nOn ajoute le plateau :\n\n$${v(s)} + ${v(p)} + ${v(t)} = ${v(piste)}$. On parcourt $${v(piste)}$ m.`,
fautes: prevues(x, k ? [[piste, 'C\'est la distance parcourue en roulant. Au sol, chaque pente occupe moins que sa propre longueur.'], [[a + b], 'Il manque la longueur au sol sous le plateau.'], [[a + p, b + p], 'Tu as compté une seule des deux pentes. Le module a une montée et une descente.'], [s + t + p - 2 * h, 'Tu as soustrait les longueurs dans les triangles. Ce sont leurs carrés qu\'il faut soustraire.'], [Math.hypot(s, h) + Math.hypot(t, h) + p, 'Tu as ajouté les carrés. Or chaque pente est une hypoténuse : la longueur au sol est plus petite, on soustrait.']]
: [[sol, 'C\'est la longueur au sol. En roulant, on suit les pentes, qui sont plus longues que le sol en dessous.'], [s + t, 'Il manque la longueur du plateau : on roule aussi dessus, entre la montée et la descente.'], [[s + p, t + p], 'Tu as compté une seule des deux pentes. On roule sur la montée, puis sur la descente.'], [a + b + p + 2 * h, 'Tu as ajouté les longueurs dans les triangles. Ce sont leurs carrés qui s\'ajoutent.']])
});
},
() => {
const N = pick([['R', 'S', 'T', 'U'], ['M', 'N', 'P', 'Q'], ['E', 'F', 'G', 'H'], ['I', 'J', 'K', 'L']]), [[a, b], [c, x]] = cherche(() => melange(pick([[[3, 11], [7, 9]], [[4, 13], [8, 11]], [[5, 14], [10, 11]], [[5, 15], [9, 13]], [[8, 19], [13, 16]], [[4, 17], [7, 16]], [[6, 17], [10, 15]], [[4, 18], [12, 14]], [[7, 19], [11, 17]]])).map((t) => melange(t)), ([[p, q], [r]]) => [0, r].every((y) => !proche(p + q - r, Math.hypot(p, q, y), 0.6))), z = a * a + b * b, d = Math.sqrt(z), [R, S, M, U] = N, f = tourne([0, 90, 20, -30, 200, 65]);
const pts = [[0, 0], [a * a / d, a * b / d], [d, 0], [x * x / d, -x * c / d]].map(f), X = pts.map((p) => p[0]), Y = pts.map((p) => p[1]), u = Math.min(230 / (Math.max(...X) - Math.min(...X)), 170 / (Math.max(...Y) - Math.min(...Y))), P = pts.map(([p, q]) => [p * u, -q * u]), m = milieu(...P), bord = [cm(a), cm(b), cm(c), '?'];
return exo({
title: 'Deux angles droits opposés', skill: 'Enchaîner deux triangles en gardant un carré',
statement: `Le quadrilatère $${N.join('')}$ a deux angles droits, en $${S}$ et en $${U}$.${fig(`Quadrilatère ${N.join('')}, angles droits en ${S} et en ${U}. ${R}${S} : ${cm(a)}, ${S}${M} : ${cm(b)}, ${M}${U} : ${cm(c)}, ${U}${R} : ?.`, polygone(P, { fond: C.bleu, f: 0.1, c: C.bleu, w: 2.4 }) + droit(P[1], P[0], P[2]) + droit(P[3], P[0], P[2]) + P.map((p, i) => cote(p, P[(i + 1) % 4], bord[i], m, { t: i === 3 ? 17 : 14 })).join('') + P.map((p, i) => nom(p, N[i], m, gras)).join(''))}Calculer $${U}${R}$, en cm.`,
answer: String(x), hint1: 'Quel segment faut-il tracer pour obtenir deux triangles rectangles ?', hint2: `La diagonale $[${R}${M}]$ est l'hypoténuse des deux triangles. Calcule $${R}${M}^2$, sans prendre sa racine carrée.`,
solution: `On trace la diagonale $[${R}${M}]$. Elle est l'hypoténuse de deux triangles rectangles.\n\nDans $${R}${S}${M}$, rectangle en $${S}$ :\n\n$${R}${M}^2 = ${a}^2 + ${b}^2 = ${z}$.\n\nDans $${R}${U}${M}$, rectangle en $${U}$ :\n\n$${R}${M}^2 = ${U}${R}^2 + ${M}${U}^2$, donc $ {${U}${R}^2 = ${z} - ${c}^2 = ${x * x}}$.\n\nUne longueur est positive, donc $${U}${R} = ${x}$ cm. On n'a pas calculé $${R}${M}$ : son carré suffit.`,
fautes: prevues(x, [[d, `C'est la diagonale $${R}${M}$. Utilise-la, ou plutôt son carré, dans l'autre triangle rectangle.`], [[+Math.sqrt((+d.toFixed(1)) ** 2 - c * c).toFixed(2), +Math.sqrt(Math.round(d) ** 2 - c * c).toFixed(2), +Math.sqrt(Math.round(d) ** 2 - c * c).toFixed(1)], 'Tu as sans doute arrondi la diagonale en chemin. Garde son carré, sans prendre la racine carrée.'], [a + b - c, 'Les sommes des longueurs ne sont pas égales. Ce sont les sommes des carrés qui le sont.'], [Math.sqrt(z + c * c), `Tu as ajouté les carrés dans le second triangle. Or $[${R}${M}]$ y est l'hypoténuse : on soustrait.`], [x * x, CARRE]])
});
}
],
4: [
() => {
const [e, d, x] = cherche(() => { const [s, t] = [pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.45, 0.5, 0.6]), rnd(8, 40) / 20]; return [s, t, +((t * t - s * s) / (2 * s)).toFixed(6)]; }, ([s, t, z]) => Math.abs(z * 100 - Math.round(z * 100)) < 1e-6 && z >= 0.7 && z <= 3 && t >= 0.4 * z && t <= 1.3 * z && t > 2 * s && !proche(t * t / (2 * s), Math.hypot(s, t), 0.02) && !proche(t * t - s * s, 1, 0.1)), m = (t) => `${String(t).replace('.', ',')} m`, v = (t) => nb(+t.toFixed(4)), k = 2 * e === 1 ? 'x' : `${v(2 * e)}x`;
const u = Math.min(170 / d, 150 / (x + e)), g = 60, F = [g, x * u], A = [g, 0], B = [g + d * u, 0], S = [g, -e * u], l = g + d * u + 45;
return exo({
title: 'Le roseau dans l\'étang', skill: 'Mettre une situation en équation avec Pythagore',
statement: `Un roseau droit est planté au fond d'un étang. Vertical, il dépasse la surface de $${nb(e)}$ m. Le vent l'incline autour de son pied, sans le plier. Sa pointe touche alors la surface, à $${nb(d)}$ m de l'endroit où il sortait de l'eau.${fig(`Coupe de l'étang. Le roseau vertical dépasse la surface de l'eau de ${m(e)}. Le roseau incliné a le même pied, et sa pointe est à la surface, à ${m(d)} de la tige verticale. La profondeur, du pied à la surface, est notée x.`, rect(0, 0, l, x * u, { fond: C.bleu, f: 0.14, c: 'none', w: 0 }) + L(0, 0, l, 0, { c: C.bleu, w: 2 }) + L(0, x * u, l, x * u, { c: C.gris, w: 4 }) + L(...F, ...S, { c: C.vert, w: 4, d: '9 6' }) + L(...F, ...B, { c: C.vert, w: 4 }) + droit(A, F, B, { c: C.encre }) + L(g - 14, 0, ...[g - 14, -e * u], { w: 1.6 }) + T(g - 20, -e * u / 2 + 5, m(e), { a: 'end', h: 1 }) + T((A[0] + B[0]) / 2 + 6, -9, m(d), { h: 1 }) + T(g - 12, x * u / 2 + 6, 'x', { c: C.rouge, t: 18, a: 'end', h: 1 }))}Quelle est la profondeur $x$ de l'étang, en m ?`,
answer: rep(x), hint1: 'Le roseau garde la même longueur. Exprime cette longueur en fonction de $x$.', hint2: `Le roseau incliné est l'hypoténuse d'un triangle rectangle : $ {(x + ${nb(e)})^2 = x^2 + ${nb(d)}^2}$.`,
solution: `Le roseau mesure $x + ${nb(e)}$ (en m), vertical ou incliné. La tige verticale est perpendiculaire à la surface. Le roseau incliné est donc l'hypoténuse d'un triangle rectangle.\n\nD'après le théorème de Pythagore :\n\n$(x + ${nb(e)})^2 = x^2 + ${nb(d)}^2$.\n\nOn développe $(x + ${nb(e)})(x + ${nb(e)})$. On obtient $x^2$, deux fois $${nb(e)}x$, et $${nb(e)}^2$. L'égalité devient :\n\n$x^2 + ${k} + ${v(e * e)} = x^2 + ${v(d * d)}$.\n\nOn soustrait $x^2$ des deux côtés :\n\n$${k} + ${v(e * e)} = ${v(d * d)}$, donc $${k} = ${v(d * d - e * e)}$${k === 'x' ? '' : ` et $ {x = ${v(d * d - e * e)} : ${v(2 * e)} = ${v(x)}}$`}.\n\nL'étang est profond de $${v(x)}$ m.`,
fautes: prevues(x, [[x + e, 'C\'est la longueur du roseau. On demande la profondeur : la partie sous l\'eau.'], [2 * x, `Développe $(x + ${nb(e)})(x + ${nb(e)})$ : la double distributivité donne quatre produits, dont deux égaux à $${nb(e)}x$.`], [d * d / (2 * e), `En développant $(x + ${nb(e)})^2$, on obtient aussi le carré de $${nb(e)}$. Il faut le soustraire.`], [[Math.sqrt(d * d - e * e), Math.hypot(d, e)], `$${nb(e)}$ m n'est pas un côté du triangle rectangle. C'est ce qui dépasse quand le roseau est vertical.`], [d * d - e * e, `Il reste une division. Dans ton équation, ce nombre est égal à $${k}$, et non à $x$.`]])
});
},
() => {
const { nom: qui } = prenom(), [ou, h] = pick([['Du haut d\'un phare', 5 * rnd(8, 15)], ['Du haut d\'une falaise', 10 * rnd(8, 15)], ['Du haut d\'une tour', 10 * rnd(18, 32)], ['Depuis une montgolfière', 50 * pick([8, 9, 11, 12, 13, 14, 15, 16, 17, 18])], ['Depuis un avion', 500 * rnd(18, 24)]]), R = 6370, H = h / 1000, x = Math.sqrt((R + H) ** 2 - R * R), r = Math.round(x), a = Math.acos(82 / 118), O = [0, 0], K = [82 * Math.sin(a), -82 * Math.cos(a)], Y = [0, -118];
return exo({
title: 'Jusqu\'à l\'horizon', skill: 'Modéliser, convertir, puis calculer un côté de l\'angle droit',
statement: `${ou}, ${qui} regarde la mer jusqu'à l'horizon. Ses yeux $Y$ sont à $${nb(h)}$ m au-dessus de l'eau.${fig(`Schéma, pas à l'échelle. La Terre est un disque de centre O. Le segment [OH] est un rayon : 6 370 km. Le point Y est au-dessus de la mer, à ${String(h).replace(/(\d)(\d{3})$/, '$1 $2')} m. Le segment [YH] touche la Terre en H. L'angle OHY est droit.`, cercle(0, 0, 82, { fond: C.bleu, f: 0.14, c: C.bleu, w: 2.4 }) + L(...O, ...Y, { w: 2 }) + L(...O, ...K, { w: 2 }) + L(...Y, ...K, { c: C.rouge, w: 3 }) + droit(K, O, Y, { c: C.encre }) + point(O) + point(Y) + point(K) + T(-10, 16, 'O', gras) + T(-14, -118, 'Y', gras) + T(K[0] + 14, K[1] + 8, 'H', gras) + cote(Y, K, '?', O, { c: C.rouge, t: 18 }) + T(-9, -95, `${String(h).replace(/(\d)(\d{3})$/, '$1 $2')} m`, { a: 'end', h: 1 }) + T(14, 7, '6 370 km', { a: 'start' }))}La Terre est une boule de centre $O$ et de rayon $6\\,370$ km. Le regard touche la mer en $H$, et l'angle $\\widehat{OHY}$ est droit.\n\nQuelle est la distance $YH$, en km ? Arrondir à l'unité.`,
answer: String(r), hint1: 'Quel côté du triangle $OHY$ est l\'hypoténuse ? Regarde aussi les unités.', hint2: `La hauteur est de $${nb(H)}$ km. Donc $OY = 6\\,370 + ${nb(H)}$, soit $${nb(R + H)}$ km.`,
solution: `On met tout en kilomètres. La hauteur est de $${nb(H)}$ km, donc $OY = 6\\,370 + ${nb(H)}$, soit $${nb(R + H)}$ km.\n\nLe triangle $OHY$ est rectangle en $H$. D'après le théorème de Pythagore, $OY^2 = OH^2 + YH^2$.\n\nDonc $YH^2 = ${nb(R + H)}^2 - 6\\,370^2$. La calculatrice donne $YH^2 ${Math.abs(x * x - Math.round(x * x)) < 1e-5 ? '=' : '\\approx'} ${nb(Math.round(x * x))}$, puis $YH \\approx ${r}$.\n\nL'horizon est à environ $${r}$ km.`,
fautes: prevues(r, [[Math.sqrt((R + h) ** 2 - R * R), 'Tu as ajouté des mètres à des kilomètres. Convertis d\'abord la hauteur en kilomètres.'], [[Math.hypot(R + H, R), Math.hypot(R, H)], 'Tu as ajouté les carrés. Or l\'hypoténuse est $[OY]$, le rayon plus la hauteur : on soustrait.'], [[1000 * x, 1000 * r], 'C\'est la bonne distance, mais en mètres. On la demande en kilomètres.'], [[H, h], 'C\'est la hauteur. Tu as peut-être soustrait les longueurs au lieu de leurs carrés.'], [x * x, CARRE]])
});
},
() => {
const { nom: qui, il } = prenom(), [n, t, h] = cherche(() => [rnd(2, 5), 5 * rnd(6, 24), 10 * rnd(12, 36)], ([a, b, c]) => { const l = a * b, g = Math.hypot(l, c); return g % 5 === 0 && l >= 0.45 * c && l <= 2.2 * c && ![c, l].some((y) => proche(y, Math.hypot(b, c), 10)); }), l = n * t, g = Math.hypot(l, h), H = 170, W = 34, tour = [];
for (let k = 0; k < 2 * n; k++) tour.push(ligne(Array.from({ length: 11 }, (_, i) => { const a = Math.PI * (k + i / 10); return [W * Math.cos(a), -H * a / (2 * Math.PI * n) + 7 * Math.sin(a)]; }), k % 2 ? { c: C.orange, w: 1.8, d: '4 4' } : { c: C.orange, w: 4 }));
const u = Math.min(230 / l, 130 / h), plat = fig(`La surface déroulée ${n} fois : un rectangle de ${l} cm sur ${h} cm. La guirlande est sa diagonale.`, polygone([[0, 0], [l * u, 0], [l * u, -h * u], [0, -h * u]], { fond: C.bleu, f: 0.1, w: 2 }) + Array.from({ length: n - 1 }, (_, i) => L((i + 1) * t * u, 0, (i + 1) * t * u, -h * u, { c: C.gris, w: 1.4, d: '5 4' })).join('') + L(0, 0, l * u, -h * u, { c: C.orange, w: 3.4 }) + cote([0, 0], [l * u, 0], `${n} × ${t} cm`, [0, -400]) + cote([l * u, 0], [l * u, -h * u], cm(h), [0, 0]));
return exo({
title: 'Une guirlande autour d\'une colonne', skill: 'Dérouler une surface pour trouver un triangle rectangle',
statement: `${qui} enroule une guirlande autour d'une colonne, du bas jusqu'en haut, avec une pente régulière. ${il === 'il' ? 'Il' : 'Elle'} fait exactement $${n}$ tours.${fig(`Colonne cylindrique de ${nb(h / 100).replace('{,}', ',')} m de haut et de ${t} cm de tour. La guirlande part du bas et arrive en haut au bout de ${n} tours.`, ellipse(0, -H, W, 7, { c: C.gris, w: 2 }) + ellipse(0, 0, W, 7, { c: C.gris, w: 2 }) + L(-W, 0, -W, -H, { c: C.gris }) + L(W, 0, W, -H, { c: C.gris }) + tour.join('') + L(-W - 14, 0, -W - 14, -H, { w: 1.6 }) + T(-W - 21, -H / 2 + 5, `${nb(h / 100).replace('{,}', ',')} m`, { a: 'end' }))}La colonne est un cylindre de $${nb(h / 100)}$ m de haut et de $${t}$ cm de tour. Quelle est la longueur de la guirlande, en m ?`,
answer: rep(g / 100), hint1: 'Imagine que la surface de la colonne se déroule à plat. Quelle ligne la guirlande devient-elle ?', hint2: `À plat, la guirlande est un segment. Elle avance de $${n} \\times ${t} = ${l}$ cm et monte de $${h}$ cm.`,
solution: `On déroule la surface de la colonne, tour après tour. La pente est régulière : la guirlande devient un segment.${plat}En $${n}$ tours, elle avance de $${n} \\times ${t} = ${l}$ cm. Elle monte de $${h}$ cm. C'est l'hypoténuse d'un triangle rectangle.\n\nD'après le théorème de Pythagore, sa longueur $g$, en cm, vérifie :\n\n$g^2 = ${l}^2 + ${h}^2 = ${nb(g * g)}$, donc $g = ${g}$.\n\nLa guirlande mesure $${g}$ cm, soit $${nb(g / 100)}$ m.`,
fautes: prevues(g / 100, [[Math.hypot(t, h) / 100, `Tu as compté un seul tour. La guirlande en fait $${n}$.`], [n * Math.hypot(t, h) / 100, 'Tu as compté toute la hauteur à chaque tour. La guirlande monte une seule fois du bas jusqu\'en haut.'], [(l + h) / 100, AJOUT], [l / 100, `C'est la longueur de $${n}$ tours à plat. La guirlande monte aussi.`], [Math.sqrt(Math.abs(l * l - h * h)) / 100, 'Tu as soustrait les carrés. Or la guirlande est l\'hypoténuse : on ajoute.'], [g, 'C\'est la bonne longueur, mais en centimètres. Relis l\'unité demandée.']])
});
},
() => multi({
titre: 'Vrai pour tous les triangles rectangles ?', competence: 'Démontrer ou trouver un contre-exemple',
sujet: 'On part d\'un triangle rectangle quelconque.', question: 'Quelles affirmations sont vraies pour tous les triangles rectangles ?',
propositions: cherche(() => tire([
['Si on double les trois côtés, le triangle obtenu est encore rectangle.', 1, 'On note $c$ l\'hypoténuse : $c^2 = a^2 + b^2$. Alors $ {(2a)^2 + (2b)^2 = 4(a^2 + b^2)}$, c\'est-à-dire $4c^2$, ou encore $(2c)^2$.'],
['Si on ajoute $1$ cm à chaque côté, le triangle obtenu est encore rectangle.', 0, 'Avec $3$, $4$ et $5$, on obtient $4$, $5$ et $6$. Or $4^2 + 5^2 = 41$ et $6^2 = 36$.'],
['L\'hypoténuse est plus courte que la somme des deux autres côtés.', 1, 'Entre deux points, la ligne droite est le chemin le plus court.'],
['Si on double un seul côté de l\'angle droit, l\'hypoténuse double aussi.', 0, 'Avec $3$ et $4$, l\'hypoténuse mesure $5$. Avec $6$ et $4$, elle mesure $\\sqrt{52}$, et non $10$.'],
['Si le triangle est isocèle, le carré de l\'hypoténuse est le double du carré d\'un autre côté.', 1, 'Les côtés de l\'angle droit sont égaux : $c^2 = a^2 + a^2 = 2a^2$.'],
['L\'hypoténuse est le double du plus petit côté.', 0, 'Avec $3$, $4$ et $5$, le double de $3$ est $6$, et non $5$.'],
['Un autre triangle rectangle avec la même hypoténuse a forcément les mêmes côtés.', 0, 'Une hypoténuse de $25$ cm va avec $7$ et $24$ cm, mais aussi avec $15$ et $20$ cm.'],
['Un autre triangle rectangle avec les mêmes côtés de l\'angle droit a la même hypoténuse.', 1, 'Les deux carrés à ajouter sont les mêmes : leur somme aussi.'],
['Quatre fois l\'aire du triangle ne dépasse jamais l\'aire du carré construit sur l\'hypoténuse.', 1, 'L\'aire du carré est $a^2 + b^2$, celle de quatre triangles est $2ab$. Leur différence est $(a - b)^2$, comme on le voit en développant : elle n\'est jamais négative.']
], 5), (l) => [2, 3].includes(l.filter((x) => x[1]).length)).map(([t, v, p]) => ({ t, v: !!v, p })),
indice: 'Essaie chaque affirmation avec un triangle connu, par exemple $3$, $4$ et $5$.', indice2: 'Un seul exemple qui ne marche pas suffit pour dire « faux ». Pour dire « vrai », il faut un calcul avec des lettres ou une raison générale.'
})
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["G0"] = "980ecd";
