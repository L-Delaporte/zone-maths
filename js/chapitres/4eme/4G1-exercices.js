// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/4N2.js, js/familles/4N1.js, js/familles/4N3.js, js/familles/4N4.js, js/familles/4N5.js, js/familles/4G1.js, js/familles/4G2.js, js/familles/4G3.js, js/familles/4G4.js, js/familles/4D1.js, js/familles/4D2.js, js/familles/4P1.js, js/familles/4P2.js, js/familles/4A1.js : ne pas modifier.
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
buildSvgPill(x, y, text, isUnknown = false) {
if (text === null || text === undefined || text === '') return '';
const str = String(text);
const charWidth = 7.5;
const width = Math.max(30, str.length * charWidth + 14);
const height = 22;
const rx = Math.round(x - width / 2);
const ry = Math.round(y - height / 2);
const bg = isUnknown ? '#fee2e2' : 'var(--bg-surface, #ffffff)';
const border = isUnknown ? '#ef4444' : 'var(--border-color, #94a3b8)';
const textColor = isUnknown ? '#dc2626' : 'var(--text-main, #0f172a)';
const fontWeight = isUnknown ? '700' : '600';
const strokeW = isUnknown ? '1.8' : '1';
return `<g class="geo-pill">
      <rect x="${rx}" y="${ry}" width="${width}" height="${height}" rx="5" fill="${bg}" stroke="${border}" stroke-width="${strokeW}" />
      <text x="${x}" y="${y + 4.5}" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="${fontWeight}" fill="${textColor}">${str}</text>
    </g>`;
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
generate4G1(tier = 1, mastery = 0) {
return this._h4_run('4G1', tier, mastery);
},
_h4_svgTri(V, extra = [], segs = [], marks = []) {
const u = 26, X = x => 14 + x * u, Y = y => 14 + (7 - y) * u;
let s = `<svg viewBox="0 0 ${28 + 10 * u} ${28 + 7 * u}" width="300" style="max-width:100%;display:block;margin:0.5rem auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Figure">`;
s += `<polygon points="${V.map(p => `${X(p.x)},${Y(p.y)}`).join(' ')}" fill="rgba(37,99,235,0.06)" stroke="#2563eb" stroke-width="2"/>`;
for (const [a, b, dash] of segs) s += `<line x1="${X(a.x)}" y1="${Y(a.y)}" x2="${X(b.x)}" y2="${Y(b.y)}" stroke="#dc2626" stroke-width="2"${dash ? ' stroke-dasharray="5 4"' : ''}/>`;
for (const m of marks) s += `<text x="${X(m.x)}" y="${Y(m.y)}" font-size="13" fill="#475569" text-anchor="middle">${m.t}</text>`;
const cx = V.reduce((a, p) => a + p.x, 0) / V.length, cy = V.reduce((a, p) => a + p.y, 0) / V.length;
for (const p of [...V, ...extra]) {
const dx = p.x - cx, dy = p.y - cy, L = Math.hypot(dx, dy) || 1;
s += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="3" fill="#0f172a"/><text x="${X(p.x) + 13 * dx / L}" y="${Y(p.y) - 13 * dy / L + 5}" font-size="14" font-weight="bold" text-anchor="middle" fill="#0f172a">${p.n}</text>`;
}
return s + '</svg>';
},
_h4_cfg4G1() {
const TH = '**Théorème de Pythagore** : si un triangle est rectangle, alors le carré de la longueur de l\'hypoténuse est égal à la somme des carrés des longueurs des deux autres côtés.';
const REC = '**Réciproque** : si le carré du plus grand côté est égal à la somme des carrés des deux autres côtés, alors le triangle est rectangle (l\'angle droit est opposé au plus grand côté).';
const CONTRAP = `${REC} **Pour aller plus loin** (contraposée) : s'il n'y a pas égalité, le triangle n'est pas rectangle.`;
const HYP = 'Dans un triangle rectangle, l\'hypoténuse est le côté opposé à l\'angle droit ; c\'est le plus long des trois côtés.';
return {
bw: [2, 1, 2, 2],
h2: TH,
patch: [
[/Égalité de Pythagore/, { h1: 'Commence par repérer l\'angle droit sur la figure : le côté qui lui fait face joue un rôle particulier dans l\'égalité.', h2: `${HYP} ${TH}` }],
[/Identifier l'hypoténuse/, { h1: 'Place ton doigt sur le sommet de l\'angle droit : l\'hypoténuse est le seul côté qui ne passe pas par ce sommet.', h2: HYP }],
[/Sommet de l'angle droit/, { h1: 'Dans l\'égalité, un côté est seul dans un membre : c\'est l\'hypoténuse. Cherche ensuite le sommet commun aux deux autres côtés.', h2: `${TH} L'angle droit est le sommet opposé à l'hypoténuse.` }],
[/Calcul de l'hypoténuse/, { h1: 'Écris l\'égalité de Pythagore en commençant par l\'hypoténuse, remplace les longueurs connues, puis termine par une racine carrée.', h2: TH }],
[/Calcul d'un côté de l'angle droit/, { h1: 'L\'inconnue est un côté de l\'angle droit : après avoir écrit l\'égalité de Pythagore, isole son carré par une soustraction.', h2: `${TH} Si $a^2 = c^2 - b^2$ avec $a > 0$, alors $a = \\sqrt{c^2 - b^2}$.` }],
[/Réciproque du théorème/, { h1: 'Repère le plus long côté, calcule séparément son carré et la somme des carrés des deux autres côtés, puis compare.', h2: REC }],
[/contraposée du théorème/i, { h1: 'Calcule d\'une part le carré du plus long côté, d\'autre part la somme des carrés des deux autres côtés : les deux résultats sont-ils égaux ?', h2: CONTRAP }],
[/Hauteur atteinte par une échelle/, { h1: 'Le mur et le sol sont perpendiculaires : l\'échelle est l\'hypoténuse du triangle rectangle et la hauteur cherchée est un côté de l\'angle droit.', h2: `${TH} Pour un côté de l'angle droit, on soustrait : $h^2 = L^2 - d^2$.` }],
[/Longueur de l'échelle/, { h1: 'Le mur et le sol sont perpendiculaires : l\'échelle est l\'hypoténuse du triangle rectangle formé avec le mur et le sol.', h2: `${TH} Ici $L^2 = d^2 + h^2$.` }]
]
};
},
_h4_base4G1(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const subType = this.randChoice(['relation_pyth', 'identify_hyp', 'identify_vertex']);
if (subType === 'relation_pyth') {
const triangles = [
{ name: "MNP", right: "M", hyp: "NP", c1: "MN", c2: "MP" },
{ name: "ABC", right: "B", hyp: "AC", c1: "AB", c2: "BC" },
{ name: "EFG", right: "F", hyp: "EG", c1: "EF", c2: "FG" },
{ name: "RST", right: "T", hyp: "RS", c1: "RT", c2: "ST" },
{ name: "IJK", right: "I", hyp: "JK", c1: "IJ", c2: "IK" }
];
const tri = this.randChoice(triangles);
const correct = `${tri.hyp}² = ${tri.c1}² + ${tri.c2}²`;
const wrong1 = `${tri.c1}² = ${tri.hyp}² + ${tri.c2}²`;
const wrong2 = `${tri.c2}² = ${tri.c1}² + ${tri.hyp}²`;
const wrong3 = `${tri.hyp} = ${tri.c1} + ${tri.c2}`;
const opts = this.shuffle([correct, wrong1, wrong2, wrong3]);
const figSvg = this.buildRightTriangleSvg({
name: tri.name,
right: tri.right,
hyp: tri.hyp,
s1: tri.c1,
s2: tri.c2,
showRightAngle: true,
orientation: this.randInt(0, 3)
});
return {
chapterId: '4G1',
tier: 1,
title: "Égalité de Pythagore (Triangle rectangle)",
statement: `${figSvg}Soit un triangle $${tri.name}$ rectangle en $${tri.right}$.\nQuelle est la relation de Pythagore correcte ?`,
type: "mcq",
answer: correct,
options: opts,
correctIndex: opts.indexOf(correct),
hint1: `L'hypoténuse est le côté opposé à l'angle droit $${tri.right}$. C'est le côté $[${tri.hyp}]$.`,
solution: `Dans le triangle $${tri.name}$ rectangle en $${tri.right}$, l'hypoténuse est $[${tri.hyp}]$. Le carré de l'hypoténuse est égal à la somme des carrés des deux autres côtés : $${tri.hyp}^2 = ${tri.c1}^2 + ${tri.c2}^2$.`
};
} else if (subType === 'identify_hyp') {
const triangles = [
{ name: "ABC", right: "A", hyp: "[BC]", other1: "[AB]", other2: "[AC]" },
{ name: "DEF", right: "E", hyp: "[DF]", other1: "[DE]", other2: "[EF]" },
{ name: "KLM", right: "M", hyp: "[KL]", other1: "[KM]", other2: "[LM]" },
{ name: "RST", right: "R", hyp: "[ST]", other1: "[RS]", other2: "[RT]" }
];
const tri = this.randChoice(triangles);
const fakeOpt = 'On ne peut pas le savoir sans les longueurs';
const opts = this.shuffle([tri.hyp, tri.other1, tri.other2, fakeOpt]);
const figSvg = this.buildRightTriangleSvg({
name: tri.name,
right: tri.right,
hyp: tri.hyp.replace(/[\[\]]/g, ''),
s1: tri.other1.replace(/[\[\]]/g, ''),
s2: tri.other2.replace(/[\[\]]/g, ''),
showRightAngle: true,
orientation: this.randInt(0, 3)
});
return {
chapterId: '4G1',
tier: 1,
title: "Identifier l'hypoténuse d'un triangle rectangle",
statement: `${figSvg}Soit un triangle $${tri.name}$ rectangle en $${tri.right}$.\n**Quel est le nom de son hypoténuse ?**`,
type: "mcq",
options: opts,
answer: tri.hyp,
correctIndex: opts.indexOf(tri.hyp),
hint1: `L'hypoténuse est le plus grand côté d'un triangle rectangle, situé en face de l'angle droit $${tri.right}$.`,
solution: `Le côté opposé à l'angle droit $${tri.right}$ est l'hypoténuse : **${tri.hyp}**.`
};
} else {
const tri = this.randChoice(['EFG', 'RST', 'KLM', 'MNP', 'PQR', 'UVW', 'IJK', 'HKL', 'FGH', 'STU']), S = this.randChoice([...tri]), [P, Q2] = this.shuffle([...tri].filter((x) => x !== S));
const cote = (x, y) => [x, y].sort().join(''), H = cote(P, Q2), c1 = cote(S, P), c2 = cote(S, Q2), forme = this.randInt(0, 2), opts = this.shuffle([...tri]);
return {
chapterId: '4G1',
tier: 1,
title: "Sommet de l'angle droit à partir de l'égalité",
statement: `Dans un triangle $${tri}$, on a l'égalité : $$${forme === 0 ? `${H}^2 = ${c1}^2 + ${c2}^2` : forme === 1 ? `${c1}^2 + ${c2}^2 = ${H}^2` : `${c1}^2 = ${H}^2 - ${c2}^2`}$$\n**En quel sommet ce triangle est-il rectangle ?**`,
type: 'mcq',
options: opts,
answer: S,
correctIndex: opts.indexOf(S),
hint1: 'Cherche d\'abord l\'hypoténuse : son carré est égal à la somme des carrés des deux autres côtés.',
hint2: 'L\'angle droit est en face de l\'hypoténuse : son sommet est le point commun aux deux autres côtés.',
solution: `${forme === 2 ? `L'égalité s'écrit aussi $${H}^2 = ${c1}^2 + ${c2}^2$.\n` : ''}D'après la réciproque du théorème de Pythagore, le triangle est rectangle et son hypoténuse est $[${H}]$.\nL'angle droit est en face de $[${H}]$ : le triangle est rectangle en **${S}**.`,
fautes: [P, Q2].map((x) => ({ a: x, m: 'Ce point est une extrémité de l\'hypoténuse, le côté dont le carré est la somme des deux autres. L\'angle droit est en face.' })),
_v: { k: '4G1.sommet' }
};
}
} else if (t === 2) {
const trip = this.getPythagoreanTriple(true);
const swap = Math.random() < 0.5;
const leg1 = swap ? trip.b : trip.a;
const leg2 = swap ? trip.a : trip.b;
const names = [
{ tri: "ABC", r: "A", s1: "AB", s2: "AC", hyp: "BC" },
{ tri: "DEF", r: "D", s1: "DE", s2: "DF", hyp: "EF" },
{ tri: "RST", r: "R", s1: "RS", s2: "RT", hyp: "ST" },
{ tri: "IJK", r: "I", s1: "IJ", s2: "IK", hyp: "JK" }
];
const n = this.randChoice(names);
const figSvg = this.buildRightTriangleSvg({
name: n.tri,
right: n.r,
hyp: n.hyp,
s1: n.s1,
s2: n.s2,
lenS1: leg1,
lenS2: leg2,
lenHyp: '?',
unknown: 'hyp',
orientation: this.randInt(0, 3)
});
const leg1Sq = +(leg1 * leg1).toFixed(2);
const leg2Sq = +(leg2 * leg2).toFixed(2);
const hypSq = +(trip.c * trip.c).toFixed(2);
return {
chapterId: '4G1',
tier: 2,
title: "Calcul de l'hypoténuse",
statement: `${figSvg}Dans un triangle $${n.tri}$ rectangle en $${n.r}$, on a $${n.s1} = ${leg1}\\text{ cm}$ et $${n.s2} = ${leg2}\\text{ cm}$.\n**Calculer la longueur de l'hypoténuse $${n.hyp}$.**`,
type: "exact",
answer: String(trip.c),
hint1: `Dans le triangle $${n.tri}$ rectangle en $${n.r}$, d'après Pythagore : $${n.hyp}^2 = ${n.s1}^2 + ${n.s2}^2 = ${leg1Sq} + ${leg2Sq}$.`,
solution: `Dans le triangle $${n.tri}$ rectangle en $${n.r}$, d'après le théorème de Pythagore :\n$$${n.hyp}^2 = ${n.s1}^2 + ${n.s2}^2 = ${leg1}^2 + ${leg2}^2 = ${leg1Sq} + ${leg2Sq} = ${hypSq}$$\nComme $${n.hyp} > 0$ : $$${n.hyp} = \\sqrt{${hypSq}} = ${trip.c}\\text{ cm}$$`
};
} else if (t === 3) {
const subType = this.randChoice(['calc_leg', 'reciproque', 'contraposee']);
if (subType === 'calc_leg') {
const trip = this.getPythagoreanTriple(true);
const names = [
{ tri: "RST", r: "S", hyp: "RT", s1: "RS", s2: "ST" },
{ tri: "ABC", r: "B", hyp: "AC", s1: "AB", s2: "BC" },
{ tri: "EFG", r: "F", hyp: "EG", s1: "EF", s2: "FG" },
{ tri: "MNP", r: "M", hyp: "NP", s1: "MN", s2: "MP" }
];
const n = this.randChoice(names);
const figSvg = this.buildRightTriangleSvg({
name: n.tri,
right: n.r,
hyp: n.hyp,
s1: n.s1,
s2: n.s2,
lenHyp: trip.c,
lenS1: trip.a,
lenS2: '?',
unknown: 's2',
orientation: this.randInt(0, 3)
});
const hypSq = +(trip.c * trip.c).toFixed(2);
const s1Sq = +(trip.a * trip.a).toFixed(2);
const s2Sq = +(trip.b * trip.b).toFixed(2);
return {
chapterId: '4G1',
tier: 3,
title: "Calcul d'un côté de l'angle droit",
statement: `${figSvg}Dans un triangle $${n.tri}$ rectangle en $${n.r}$, l'hypoténuse mesure $${n.hyp} = ${trip.c}\\text{ cm}$ et le côté $${n.s1} = ${trip.a}\\text{ cm}$.\n**Calculer la longueur du côté $${n.s2}$.**`,
type: "exact",
answer: String(trip.b),
hint1: `Dans le triangle $${n.tri}$ rectangle en $${n.r}$, isole $${n.s2}^2 = ${n.hyp}^2 - ${n.s1}^2 = ${hypSq} - ${s1Sq}$.`,
solution: `Dans le triangle $${n.tri}$ rectangle en $${n.r}$, d'après le théorème de Pythagore :\n$$${n.hyp}^2 = ${n.s1}^2 + ${n.s2}^2 \\implies ${n.s2}^2 = ${n.hyp}^2 - ${n.s1}^2$$\n$$${n.s2}^2 = ${trip.c}^2 - ${trip.a}^2 = ${hypSq} - ${s1Sq} = ${s2Sq}$$\nComme $${n.s2} > 0$ : $$${n.s2} = \\sqrt{${s2Sq}} = ${trip.b}\\text{ cm}$$`
};
} else if (subType === 'reciproque') {
const trip = this.getPythagoreanTriple(true);
const names = [
{ tri: "ABC", r: "A", s1: "AB", s2: "AC", hyp: "BC" },
{ tri: "DEF", r: "D", s1: "DE", s2: "DF", hyp: "EF" },
{ tri: "MNP", r: "M", hyp: "NP", s1: "MN", s2: "MP" },
{ tri: "RST", r: "S", hyp: "RT", s1: "RS", s2: "ST" }
];
const n = this.randChoice(names);
const figSvg = this.buildRightTriangleSvg({
name: n.tri,
right: n.r,
hyp: n.hyp,
s1: n.s1,
s2: n.s2,
lenHyp: trip.c,
lenS1: trip.a,
lenS2: trip.b,
unknown: null,
showRightAngle: false,
orientation: this.randInt(0, 3)
});
const hypSq = +(trip.c * trip.c).toFixed(2);
const s1Sq = +(trip.a * trip.a).toFixed(2);
const s2Sq = +(trip.b * trip.b).toFixed(2);
const egalite = `$${n.hyp}^2 = ${n.s1}^2 + ${n.s2}^2$`;
const correctOpt = `Oui, il est rectangle en $${n.r}$, car ${egalite}`;
const opts = this.shuffle([correctOpt, `Oui, il est rectangle en $${n.hyp[0]}$, car ${egalite}`, `Non, car $${n.hyp} \\neq ${n.s1} + ${n.s2}$`, 'On ne peut pas conclure sans mesurer les angles']);
return {
chapterId: '4G1',
tier: 3,
title: "Réciproque du théorème de Pythagore",
statement: `${figSvg}Soit un triangle $${n.tri}$ dont les côtés mesurent $${n.s1} = ${trip.a}\\text{ cm}$, $${n.s2} = ${trip.b}\\text{ cm}$ et $${n.hyp} = ${trip.c}\\text{ cm}$.\n**Ce triangle est-il rectangle ? Choisis la conclusion correctement justifiée.**`,
type: "mcq",
options: opts,
answer: correctOpt,
correctIndex: opts.indexOf(correctOpt),
hint1: `Le plus long côté est $[${n.hyp}] = ${trip.c}\\text{ cm}$. Calcule $${n.hyp}^2$ d'une part, et $${n.s1}^2 + ${n.s2}^2$ d'autre part.`,
solution: `Dans le triangle $${n.tri}$, le plus long côté est $[${n.hyp}]$ :\n1. D'une part : $$${n.hyp}^2 = ${trip.c}^2 = ${hypSq}$$\n2. D'autre part : $$${n.s1}^2 + ${n.s2}^2 = ${trip.a}^2 + ${trip.b}^2 = ${s1Sq} + ${s2Sq} = ${hypSq}$$\n3. On constate que $${n.hyp}^2 = ${n.s1}^2 + ${n.s2}^2$.\nD'après la **réciproque du théorème de Pythagore**, le triangle $${n.tri}$ est **rectangle en $${n.r}$**.`
};
} else {
const nonTriplets = [
{ a: 5, b: 6, c: 8 },
{ a: 6, b: 7, c: 9 },
{ a: 4, b: 7, c: 8 },
{ a: 6, b: 8, c: 11 },
{ a: 5, b: 7, c: 9 },
{ a: 7, b: 9, c: 12 },
{ a: 8, b: 10, c: 13 },
{ a: 3, b: 5, c: 6 }
];
const trip = this.randChoice(nonTriplets);
const names = [
{ tri: "ABC", r: "A", s1: "AB", s2: "AC", hyp: "BC" },
{ tri: "DEF", r: "D", s1: "DE", s2: "DF", hyp: "EF" },
{ tri: "MNP", r: "M", hyp: "NP", s1: "MN", s2: "MP" },
{ tri: "RST", r: "S", hyp: "RT", s1: "RS", s2: "ST" }
];
const n = this.randChoice(names);
const figSvg = this.buildRightTriangleSvg({
name: n.tri,
right: n.r,
hyp: n.hyp,
s1: n.s1,
s2: n.s2,
lenHyp: trip.c,
lenS1: trip.a,
lenS2: trip.b,
unknown: null,
showRightAngle: false,
orientation: this.randInt(0, 3)
});
const hypSq = +(trip.c * trip.c).toFixed(2);
const s1Sq = +(trip.a * trip.a).toFixed(2);
const s2Sq = +(trip.b * trip.b).toFixed(2);
const sumSq = +(s1Sq + s2Sq).toFixed(2);
const correctOpt = `Non, il n'est pas rectangle, car $${n.hyp}^2 \\neq ${n.s1}^2 + ${n.s2}^2$`;
const opts = this.shuffle([correctOpt, `Oui, il est rectangle en $${n.r}$, car $[${n.hyp}]$ est le plus grand côté`, `Oui, il est rectangle en $${n.r}$, car $${n.hyp}^2$ est proche de $${n.s1}^2 + ${n.s2}^2$`, 'On ne peut pas conclure sans mesurer les angles']);
return {
chapterId: '4G1',
tier: 3,
title: "Pour aller plus loin : contraposée du théorème de Pythagore",
statement: `**Pour aller plus loin** (contraposée, non exigible en 4e).\n${figSvg}Soit un triangle $${n.tri}$ dont les côtés mesurent $${n.s1} = ${trip.a}\\text{ cm}$, $${n.s2} = ${trip.b}\\text{ cm}$ et $${n.hyp} = ${trip.c}\\text{ cm}$.\n**Ce triangle est-il rectangle ? Choisis la conclusion correctement justifiée.**`,
type: "mcq",
options: opts,
answer: correctOpt,
correctIndex: opts.indexOf(correctOpt),
hint1: `Le plus long côté est $[${n.hyp}] = ${trip.c}\\text{ cm}$. Compare $${n.hyp}^2$ et $${n.s1}^2 + ${n.s2}^2$.`,
solution: `Dans le triangle $${n.tri}$, le plus long côté est $[${n.hyp}]$ :\n1. D'une part : $$${n.hyp}^2 = ${trip.c}^2 = ${hypSq}$$\n2. D'autre part : $$${n.s1}^2 + ${n.s2}^2 = ${trip.a}^2 + ${trip.b}^2 = ${s1Sq} + ${s2Sq} = ${sumSq}$$\n3. On constate que $${n.hyp}^2 \\neq ${n.s1}^2 + ${n.s2}^2$ ($${hypSq} \\neq ${sumSq}$).\nPar conséquent, d'après la **contraposée du théorème de Pythagore**, le triangle $${n.tri}$ **n'est pas rectangle**.`
};
}
} else {
const [dSol, hMur, lEchelle] = this.randChoice([[0.7, 2.4, 2.5], [1.4, 4.8, 5], [2.1, 7.2, 7.5], [2.8, 9.6, 10], [1.5, 3.6, 3.9], [2, 4.8, 5.2], [2.5, 6, 6.5], [1, 2.4, 2.6], [1.6, 3, 3.4], [2.4, 4.5, 5.1], [0.9, 4, 4.1], [1.8, 8, 8.2], [1.2, 3.5, 3.7], [2.4, 7, 7.4], [1.1, 6, 6.1], [7, 24, 25], [5, 12, 13], [6, 17.5, 18.5], [3.5, 12, 12.5], [8, 15, 17]]);
const f = (x) => this.formatDecimal(x), ft = (x) => this.formatDecimal(x, { text: true }), net = (x) => this.roundNum(x, 6), car = (x) => f(net(x * x)), pompiers = lEchelle > 10, plus = Math.random() < 0.45;
const DROIT = 'Le mur et le sol sont perpendiculaires : l\'échelle est l\'hypoténuse du triangle rectangle formé.';
if (Math.random() < 0.5) {
const e = this.randChoice([0.3, 0.4, 0.5, 0.6, 0.8, 1.2].filter((x) => net(hMur + x) !== lEchelle)), H = net(hMur + e), ans = plus ? e : hMur, naif = net(lEchelle - dSol), racine = Math.sqrt(lEchelle * lEchelle + dSol * dSol);
return {
chapterId: '4G1',
tier: 4,
title: "Défi : Hauteur atteinte par une échelle (Pythagore)",
statement: `${this.buildLadderSvg({ L: ft(lEchelle), d: ft(dSol), h: '?', unknown: 'h' })}${pompiers ? 'Une grande échelle de pompiers' : 'Une échelle'} de longueur $L = ${f(lEchelle)}\\text{ m}$ est posée contre un mur vertical. Le pied de l'échelle est à une distance $d = ${f(dSol)}\\text{ m}$ de la base du mur. La figure n'est pas en vraie grandeur.\n\n${plus ? `On note $h$ la hauteur à laquelle l'échelle touche le mur. Le bord d'une fenêtre se trouve à $${f(H)}\\text{ m}$ du sol, au-dessus de l'échelle.\n**Quelle distance, en mètres, sépare le haut de l'échelle du bord de la fenêtre ?**` : '**À quelle hauteur $h$, en mètres, le haut de l\'échelle touche-t-il le mur ?**'}`,
type: 'exact',
answer: String(ans),
hint1: plus ? `${DROIT} Cherche d'abord la hauteur atteinte.` : `${DROIT} Quel côté cherches-tu ?`,
hint2: `D'après le théorème de Pythagore, $L^2 = d^2 + h^2$, donc $h^2 = ${f(lEchelle)}^2 - ${f(dSol)}^2$.`,
solution: `Dans le triangle rectangle formé par le mur, le sol et l'échelle (hypoténuse) :\n$$L^2 = d^2 + h^2$$\nDonc :\n$$h^2 = ${f(lEchelle)}^2 - ${f(dSol)}^2 = ${car(lEchelle)} - ${car(dSol)} = ${car(hMur)}$$\nUne hauteur est positive : $h = \\sqrt{${car(hMur)}} = ${f(hMur)}\\text{ m}$.${plus ? `\n**Distance jusqu'à la fenêtre.** $${f(H)} - ${f(hMur)} = ${f(e)}$, soit $${f(e)}$ m.` : ''}`,
fautes: [...(plus ? [{ a: hMur, m: 'C\'est la hauteur atteinte par l\'échelle. Il reste à la comparer à la hauteur de la fenêtre.' }, { a: net(Math.abs(H - lEchelle)), m: 'Tu as comparé la fenêtre à la longueur de l\'échelle. L\'échelle est penchée : calcule d\'abord la hauteur qu\'elle atteint.' }] : [{ a: naif, m: 'Tu as soustrait les longueurs. Dans le théorème de Pythagore, ce sont les carrés des longueurs qu\'on soustrait.' }]),
{ a: net(hMur * hMur), m: 'C\'est le carré de la hauteur. Il reste à prendre la racine carrée.' }, { a: [String(this.roundNum(racine, 1)), String(this.roundNum(racine, 2))], m: 'Tu as ajouté les carrés. L\'échelle est déjà le plus long côté du triangle rectangle : son carré est la somme des deux autres.' }].filter((x) => x.a !== ans && ![].concat(x.a).includes(String(ans))),
_v: { k: '4G1.echelle', f: plus ? 'reste' : 'h' }
};
} else {
const sup = plus && !pompiers && hMur >= 2.4, ans = sup ? net(lEchelle + 1) : lEchelle, somme = net(dSol + hMur);
return {
chapterId: '4G1',
tier: 4,
title: "Défi : Longueur de l'échelle nécessaire (Calcul de l'hypoténuse)",
statement: `${this.buildLadderSvg({ L: '?', d: ft(dSol), h: ft(hMur), unknown: 'L' })}${sup ? `Pour monter sur un toit plat, on appuie une échelle sur le bord du toit, à une hauteur $h = ${f(hMur)}\\text{ m}$. Le pied de l'échelle est à $d = ${f(dSol)}\\text{ m}$ du mur. Par sécurité, l'échelle doit dépasser le bord du toit de $1$ m, mesuré le long de l'échelle. Sur la figure, qui n'est pas en vraie grandeur, $L$ est la longueur entre le sol et le bord du toit.\n**Quelle doit être la longueur totale de l'échelle, en mètres ?**` : `Pour atteindre une hauteur $h = ${f(hMur)}\\text{ m}$ sur un mur vertical, ${pompiers ? 'des pompiers placent le pied de leur échelle' : 'on place le pied d\'une échelle'} à une distance $d = ${f(dSol)}\\text{ m}$ de la base du mur. La figure n'est pas en vraie grandeur.\n\n**Quelle doit être la longueur $L$ de l'échelle, en mètres ?**`}`,
type: 'exact',
answer: String(ans),
hint1: sup ? `${DROIT} Calcule d'abord la longueur $L$ entre le sol et le bord du toit.` : `${DROIT} Quelle égalité peux-tu écrire ?`,
hint2: `D'après le théorème de Pythagore : $L^2 = d^2 + h^2 = ${f(dSol)}^2 + ${f(hMur)}^2$.`,
solution: `Dans le triangle rectangle formé par le mur, le sol et l'échelle (hypoténuse) :\n$$L^2 = d^2 + h^2$$\n$$L^2 = ${f(dSol)}^2 + ${f(hMur)}^2 = ${car(dSol)} + ${car(hMur)} = ${car(lEchelle)}$$\nUne longueur est positive : $L = \\sqrt{${car(lEchelle)}} = ${f(lEchelle)}\\text{ m}$.${sup ? `\n**Longueur totale.** $${f(lEchelle)} + 1 = ${f(ans)}$, soit $${f(ans)}$ m.` : ''}`,
fautes: [...(sup ? [{ a: lEchelle, m: 'C\'est la longueur entre le sol et le bord du toit. Relis ce que demande la règle de sécurité.' }, { a: net(somme + 1), m: 'Tu as additionné les longueurs. Dans le théorème de Pythagore, ce sont les carrés des longueurs qu\'on additionne.' }] : []),
{ a: somme, m: 'Tu as additionné les longueurs. Dans le théorème de Pythagore, ce sont les carrés des longueurs qu\'on additionne.' }, { a: net(lEchelle * lEchelle), m: 'C\'est le carré de la longueur. Il reste à prendre la racine carrée.' }].filter((x, i, l) => x.a !== ans && l.findIndex((y) => y.a === x.a) === i),
_v: { k: '4G1.echelle', f: sup ? 'total' : 'L' }
};
}
}
},
_h4_fams4G1(t) {
const Q = o => this._h4_Q('4G1', t, o);
const fd = v => this.formatDecimal(v);
const ft = v => this.formatDecimal(v, { text: true });
const NAMES = [
{ tri: 'ABC', r: 'A', s1: 'AB', s2: 'AC', hyp: 'BC' }, { tri: 'DEF', r: 'D', s1: 'DE', s2: 'DF', hyp: 'EF' },
{ tri: 'RST', r: 'S', s1: 'RS', s2: 'ST', hyp: 'RT' }, { tri: 'MNP', r: 'P', s1: 'MP', s2: 'NP', hyp: 'MN' },
{ tri: 'IJK', r: 'K', s1: 'IK', s2: 'JK', hyp: 'IJ' }, { tri: 'EFG', r: 'F', s1: 'EF', s2: 'FG', hyp: 'EG' }
];
const fig = (n, l1, l2, lh, unknown) => this.buildRightTriangleSvg({ name: n.tri, right: n.r, hyp: n.hyp, s1: n.s1, s2: n.s2, lenS1: l1 === null ? null : ft(l1), lenS2: l2 === null ? null : ft(l2), lenHyp: lh === null ? null : ft(lh), unknown, orientation: this.randInt(0, 3) });
const TH = n => `**Théorème de Pythagore** : si un triangle est rectangle, alors le carré de la longueur de l'hypoténuse est égal à la somme des carrés des longueurs des deux autres côtés.${n ? ` Ici : $${n.hyp}^2 = ${n.s1}^2 + ${n.s2}^2$.` : ''}`;
const TRIPLES = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [15, 20, 25], [10, 24, 26], [20, 21, 29], [18, 24, 30]];
const T = {
1: [
() => {
const n = this.randChoice(NAMES); const a = this.randInt(2, 12), b = this.randInt(2, 12);
return Q({
title: 'Carré de l\'hypoténuse',
statement: `${fig(n, a, b, null, 'hyp')}Le triangle $${n.tri}$ est rectangle en $${n.r}$, avec $${n.s1} = ${a}$ cm et $${n.s2} = ${b}$ cm.\n**Calculer $${n.hyp}^2$.**`,
answer: String(a * a + b * b),
hint1: `Repère l'hypoténuse (le côté opposé à l'angle droit en $${n.r}$) et écris l'égalité de Pythagore avant de remplacer les longueurs.`,
hint2: TH(n),
solution: `Le triangle $${n.tri}$ est rectangle en $${n.r}$, donc d'après le théorème de Pythagore :\n$$${n.hyp}^2 = ${n.s1}^2 + ${n.s2}^2 = ${a}^2 + ${b}^2 = ${a * a} + ${b * b} = ${a * a + b * b}$$\n**Conclusion :** $${n.hyp}^2 = ${a * a + b * b}$.`,
_v: { k: '4G1.carreHyp', a, b }
});
},
() => {
const n = this.randChoice(NAMES); const [, , c] = this.randChoice(TRIPLES);
return Q({
title: 'Dernière étape : de la longueur au carré à la longueur',
statement: `Dans le triangle $${n.tri}$ rectangle en $${n.r}$, l'égalité de Pythagore a donné : $${n.hyp}^2 = ${c * c}$.\n**Quelle est la longueur $${n.hyp}$ (en cm) ?**`,
answer: String(c),
hint1: `$${n.hyp}$ est une longueur, donc un nombre positif : cherche le nombre positif dont le carré vaut $${c * c}$.`,
hint2: 'Si $x^2 = a$ avec $x > 0$, alors $x = \\sqrt{a}$ (racine carrée de $a$).',
solution: `$${n.hyp}$ est positif et $${n.hyp}^2 = ${c * c}$, donc $${n.hyp} = \\sqrt{${c * c}} = ${c}$ (car $${c}^2 = ${c * c}$).\n**Conclusion :** $${n.hyp} = ${c}$ cm.`,
_v: { k: '4G1.racine', s: c * c }
});
}
],
2: [
() => {
const n = this.randChoice(NAMES); const [a, b, c] = this.randChoice(TRIPLES); const k = this.randChoice([1, 1, 2]);
const [A, B, C] = [a * k, b * k, c * k];
return Q({
title: 'Côté de l\'angle droit connaissant l\'hypoténuse',
statement: `${fig(n, A, null, C, 's2')}Le triangle $${n.tri}$ est rectangle en $${n.r}$, avec $${n.hyp} = ${C}$ cm et $${n.s1} = ${A}$ cm.\n**Calculer la longueur $${n.s2}$ (en cm).**`,
answer: String(B),
hint1: `L'inconnue n'est pas l'hypoténuse : écris l'égalité de Pythagore puis isole $${n.s2}^2$ (c'est une soustraction).`,
hint2: `${TH(n)} Donc $${n.s2}^2 = ${n.hyp}^2 - ${n.s1}^2$.`,
solution: `Le triangle $${n.tri}$ est rectangle en $${n.r}$, donc d'après le théorème de Pythagore : $${n.hyp}^2 = ${n.s1}^2 + ${n.s2}^2$.\n**Étape 1.** $${n.s2}^2 = ${n.hyp}^2 - ${n.s1}^2 = ${C}^2 - ${A}^2 = ${C * C} - ${A * A} = ${B * B}$.\n**Étape 2.** $${n.s2} > 0$, donc $${n.s2} = \\sqrt{${B * B}} = ${B}$.\n**Conclusion :** $${n.s2} = ${B}$ cm.`,
_v: { k: '4G1.cote', h: C, a: A }
});
},
() => {
const n = this.randChoice(NAMES); let a, b; do { a = this.randInt(2, 15); b = this.randInt(2, 15); } while (Number.isInteger(Math.round(Math.sqrt(a * a + b * b) * 10) / 10));
const s = a * a + b * b, v = Math.round(Math.sqrt(s) * 10) / 10;
return Q({
title: 'Hypoténuse : valeur arrondie au dixième',
statement: `${fig(n, a, b, null, 'hyp')}Le triangle $${n.tri}$ est rectangle en $${n.r}$, avec $${n.s1} = ${a}$ cm et $${n.s2} = ${b}$ cm.\n**Calculer $${n.hyp}$, arrondie au dixième de centimètre.**`,
answer: String(v),
hint1: `Calcule $${n.hyp}^2$ avec l'égalité de Pythagore, puis utilise la touche racine carrée de la calculatrice et arrondis au dixième.`,
hint2: `${TH(n)} Arrondir au dixième : on garde un chiffre après la virgule, en regardant le chiffre des centièmes.`,
solution: `Le triangle $${n.tri}$ est rectangle en $${n.r}$, donc d'après le théorème de Pythagore :\n$$${n.hyp}^2 = ${a}^2 + ${b}^2 = ${a * a} + ${b * b} = ${s}$$\n$${n.hyp} = \\sqrt{${s}} \\approx ${fd(v)}$.\n**Conclusion :** $${n.hyp} \\approx ${fd(v)}$ cm (au dixième).`,
_v: { k: '4G1.hypApprox', a, b }
});
},
() => {
const [a, b, c] = this.randChoice(TRIPLES); const k = this.randChoice([1, 2, 5]);
const [L, l, D] = [b * k, a * k, c * k];
const nm = this.randChoice(['ABCD', 'EFGH', 'MNOP', 'RSTU']);
return Q({
title: 'Diagonale d\'un rectangle',
statement: `Le rectangle $${nm}$ a pour longueur $${nm[0]}${nm[1]} = ${L}$ cm et pour largeur $${nm[1]}${nm[2]} = ${l}$ cm.\n**Calculer la longueur de la diagonale $[${nm[0]}${nm[2]}]$ (en cm).**`,
answer: String(D),
hint1: `La diagonale $[${nm[0]}${nm[2]}]$ partage le rectangle en deux triangles rectangles : dans le triangle $${nm[0]}${nm[1]}${nm[2]}$, où est l'angle droit ?`,
hint2: `Un rectangle a quatre angles droits. ${TH(null)}`,
solution: `**Étape 1.** Le triangle $${nm[0]}${nm[1]}${nm[2]}$ est rectangle en $${nm[1]}$ (angle d'un rectangle), d'hypoténuse $[${nm[0]}${nm[2]}]$.\n**Étape 2.** D'après le théorème de Pythagore : $${nm[0]}${nm[2]}^2 = ${nm[0]}${nm[1]}^2 + ${nm[1]}${nm[2]}^2 = ${L}^2 + ${l}^2 = ${L * L} + ${l * l} = ${D * D}$.\n**Étape 3.** $${nm[0]}${nm[2]} = \\sqrt{${D * D}} = ${D}$.\n**Conclusion :** la diagonale mesure $${D}$ cm.`,
_v: { k: '4G1.diag', L, l }
});
}
],
3: [
() => {
const n = this.randChoice(NAMES); const [a, b, c] = this.randChoice(TRIPLES);
return Q({
title: 'Réciproque : quelle longueur pour un angle droit ?',
statement: `Dans un triangle $${n.tri}$, on sait que $${n.s1} = ${a}$ cm et $${n.s2} = ${b}$ cm.\n**Quelle doit être la longueur $${n.hyp}$ (en cm) pour que le triangle $${n.tri}$ soit rectangle en $${n.r}$ ?**`,
answer: String(c),
hint1: `Si le triangle est rectangle en $${n.r}$, le plus grand côté est celui qui est opposé à $${n.r}$ : quelle égalité doit-il vérifier ?`,
hint2: '**Réciproque du théorème de Pythagore** : si, dans un triangle, le carré du plus grand côté est égal à la somme des carrés des deux autres côtés, alors ce triangle est rectangle (l\'angle droit est opposé au plus grand côté).',
solution: `**Étape 1.** Pour que $${n.tri}$ soit rectangle en $${n.r}$, il faut (et il suffit d'après la réciproque) que $${n.hyp}^2 = ${n.s1}^2 + ${n.s2}^2$.\n**Étape 2.** $${n.s1}^2 + ${n.s2}^2 = ${a * a} + ${b * b} = ${c * c}$.\n**Étape 3.** $${n.hyp} = \\sqrt{${c * c}} = ${c}$.\n**Conclusion :** il faut $${n.hyp} = ${c}$ cm.`,
_v: { k: '4G1.reciLong', a, b }
});
},
() => {
const n = this.randChoice(NAMES); let a, h; do { a = this.randInt(3, 15); h = this.randInt(a + 1, 20); } while (Number.isInteger(Math.round(Math.sqrt(h * h - a * a) * 10) / 10));
const s = h * h - a * a, v = Math.round(Math.sqrt(s) * 10) / 10;
return Q({
title: 'Côté de l\'angle droit : valeur arrondie',
statement: `${fig(n, a, null, h, 's2')}Le triangle $${n.tri}$ est rectangle en $${n.r}$, avec $${n.hyp} = ${h}$ cm et $${n.s1} = ${a}$ cm.\n**Calculer $${n.s2}$, arrondie au dixième de centimètre.**`,
answer: String(v),
hint1: `L'hypoténuse est connue : $${n.s2}^2$ s'obtient par une différence de deux carrés. Termine avec la racine carrée et l'arrondi.`,
hint2: `${TH(n)} Donc $${n.s2}^2 = ${n.hyp}^2 - ${n.s1}^2$.`,
solution: `Le triangle $${n.tri}$ est rectangle en $${n.r}$, donc d'après le théorème de Pythagore : $${n.hyp}^2 = ${n.s1}^2 + ${n.s2}^2$.\n**Étape 1.** $${n.s2}^2 = ${h}^2 - ${a}^2 = ${h * h} - ${a * a} = ${s}$.\n**Étape 2.** $${n.s2} = \\sqrt{${s}} \\approx ${fd(v)}$.\n**Conclusion :** $${n.s2} \\approx ${fd(v)}$ cm.`,
_v: { k: '4G1.coteApprox', h, a }
});
},
() => {
const n = this.randChoice(NAMES); const [a, b, c] = this.randChoice(TRIPLES.filter(([x, y, z]) => x * y !== 2 * (x + y + z)));
return Q({
title: 'Périmètre d\'un triangle rectangle',
statement: `${fig(n, a, null, c, 's2')}Le triangle $${n.tri}$ est rectangle en $${n.r}$, avec $${n.hyp} = ${c}$ cm et $${n.s1} = ${a}$ cm.\n**Calculer le périmètre du triangle $${n.tri}$ (en cm).**`,
answer: String(a + b + c),
hint1: `Il manque une longueur pour calculer le périmètre : commence par calculer $${n.s2}$.`,
hint2: `${TH(n)} Le périmètre est la somme des longueurs des trois côtés.`,
solution: `**Étape 1 (Pythagore).** Le triangle est rectangle en $${n.r}$ : $${n.s2}^2 = ${n.hyp}^2 - ${n.s1}^2 = ${c * c} - ${a * a} = ${b * b}$, donc $${n.s2} = ${b}$ cm.\n**Étape 2 (périmètre).** $${a} + ${b} + ${c} = ${a + b + c}$.\n**Conclusion :** le périmètre est $${a + b + c}$ cm.`,
_v: { k: '4G1.perim', h: c, a }
});
}
],
4: [
() => {
const [a, b, c] = this.randChoice([[60, 80, 100], [30, 40, 50], [90, 120, 150], [45, 60, 75], [36, 48, 60]]);
const d = c + this.randChoice([-3, -2, -1, 1, 2, 3]);
return Q({
title: 'Défi, pour aller plus loin : contrôler un angle droit (contraposée)',
statement: `**Pour aller plus loin** (contraposée, non exigible en 4e).\nUn menuisier veut vérifier qu'un cadre a bien un angle droit en $A$. Il mesure $AB = ${a}$ cm, $AC = ${b}$ cm et la diagonale $BC = ${d}$ cm.\n**Quelle aurait dû être la longueur $BC$ (en cm) pour que l'angle en $A$ soit droit ?**`,
answer: String(c),
hint1: 'Compare $BC^2$ avec $AB^2 + AC^2$ : la valeur « idéale » de $BC$ est celle pour laquelle ces deux nombres sont égaux.',
hint2: '**Contraposée du théorème de Pythagore** : si le carré du plus grand côté n\'est pas égal à la somme des carrés des deux autres, alors le triangle n\'est pas rectangle. **Réciproque** : s\'il y a égalité, le triangle est rectangle.',
solution: `**Étape 1.** $AB^2 + AC^2 = ${a * a} + ${b * b} = ${c * c}$.\n**Étape 2.** Pour un angle droit en $A$, il faudrait $BC^2 = ${c * c}$, soit $BC = \\sqrt{${c * c}} = ${c}$ cm (réciproque du théorème de Pythagore).\n**Étape 3.** Or $BC^2 = ${d}^2 = ${d * d}$ et $${d * d} \\neq ${c * c}$ : d'après la contraposée du théorème de Pythagore, le triangle $ABC$ n'est pas rectangle en $A$.\n**Conclusion :** il aurait fallu $BC = ${c}$ cm ; le cadre n'a pas d'angle droit en $A$.`,
_v: { k: '4G1.equerre', a, b }
});
},
() => {
const SUITE = { 5: [[12, 13]], 10: [[24, 26]], 15: [[20, 25], [8, 17], [36, 39]], 20: [[15, 25], [21, 29], [48, 52]], 25: [[60, 65]], 30: [[16, 34], [40, 50]], 39: [[52, 65], [80, 89]], 40: [[9, 41], [30, 50], [42, 58]] };
const [u, v, c] = this.randChoice([[3, 4, 5], [6, 8, 10], [9, 12, 15], [9, 12, 15], [12, 16, 20], [12, 16, 20], [15, 20, 25], [7, 24, 25], [18, 24, 30], [18, 24, 30], [15, 36, 39], [24, 32, 40], [24, 32, 40]]), [a, b] = this.shuffle([u, v]), [e, f] = this.randChoice(SUITE[c]);
const tour = Math.random() < 0.4, ans = tour ? a + b + e + f : f;
const B = { n: 'B', x: 1, y: 0.6 }, A = { n: 'A', x: 1, y: 4.2 }, Cc = { n: 'C', x: 5.2, y: 0.6 }, D = { n: 'D', x: 9.2, y: 4.6 };
const svg = this._h4_svgTri([A, B, Cc], [D], [[A, D], [Cc, D]]);
return Q({
title: 'Défi : deux triangles rectangles accolés',
statement: `${svg}Le triangle $ABC$ est rectangle en $B$ avec $AB = ${a}$ cm et $BC = ${b}$ cm.\nLe triangle $ACD$ est rectangle en $C$ avec $CD = ${e}$ cm. La figure n'est pas en vraie grandeur.\n**Calculer ${tour ? 'le périmètre du quadrilatère $ABCD$' : 'la longueur $AD$'} (en cm).**`,
answer: String(ans),
hint1: tour ? 'Quel côté du quadrilatère manque ? Il est dans un triangle rectangle dont on ne connaît qu\'un seul côté : commence par l\'autre triangle.' : 'Le segment $[AC]$ est commun aux deux triangles : calcule d\'abord $AC$ dans le premier triangle, puis utilise-le dans le second.',
hint2: `${TH(null)} Dans $ACD$ rectangle en $C$, l'hypoténuse est $[AD]$.`,
solution: `**Étape 1 (triangle $ABC$ rectangle en $B$).** $AC^2 = AB^2 + BC^2 = ${a * a} + ${b * b} = ${c * c}$, donc $AC = ${c}$ cm.\n**Étape 2 (triangle $ACD$ rectangle en $C$).** $AD^2 = AC^2 + CD^2 = ${c * c} + ${e * e} = ${f * f}$, donc $AD = \\sqrt{${f * f}} = ${f}$ cm.\n${tour ? `**Étape 3 (périmètre).** $AB + BC + CD + DA = ${a} + ${b} + ${e} + ${f} = ${ans}$.\n**Conclusion :** le périmètre de $ABCD$ est $${ans}$ cm.` : `**Conclusion :** $AD = ${f}$ cm.`}`,
fautes: [{ a: c, m: 'C\'est la longueur $AC$. Elle sert maintenant dans le triangle $ACD$.' }, ...(tour ? [{ a: f, m: 'C\'est la longueur $AD$. Il reste à calculer le périmètre du quadrilatère.' }, { a: ans + c, m: 'Tu as compté aussi $[AC]$. C\'est une diagonale : elle est à l\'intérieur du quadrilatère, pas sur son contour.' }, { a: a + b + e, m: 'Tu as ajouté les trois longueurs données. Un quadrilatère a quatre côtés : lequel manque ?' }]
: [{ a: c + e, m: 'Tu as ajouté $AC$ et $CD$. Dans le triangle $ACD$, rectangle en $C$, ce sont les carrés qui s\'ajoutent.' }, { a: f * f, m: 'C\'est le carré de $AD$. Il reste à prendre la racine carrée.' }, { a: a + b + e, m: 'Tu as ajouté les longueurs des trois côtés donnés. Calcule d\'abord $AC$ avec le théorème de Pythagore.' }])].filter((x, i, l) => x.a !== ans && l.findIndex((y) => y.a === x.a) === i),
_v: { k: '4G1.deuxTri' }
});
},
() => {
const [a, b, c] = this.randChoice([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [20, 21, 29], [15, 20, 25], [10, 24, 26], [18, 24, 30], [4, 3, 5], [12, 5, 13], [15, 8, 17], [12, 35, 37], [16, 30, 34]]);
return Q({
title: 'Défi : côté d\'un losange à partir de ses diagonales',
statement: `Les diagonales d'un losange $ABCD$ mesurent $AC = ${2 * a}$ cm et $BD = ${2 * b}$ cm ; elles se coupent en $O$.\n**Calculer le périmètre du losange (en cm).**`,
answer: String(4 * c),
hint1: 'Trace les diagonales : elles se coupent en leur milieu $O$ et forment quatre triangles rectangles identiques. Calcule un côté dans le triangle $AOB$.',
hint2: `Les diagonales d'un losange sont perpendiculaires et ont le même milieu. ${TH(null)}`,
solution: `**Étape 1.** Les diagonales se coupent en leur milieu $O$ : $AO = ${2 * a} \\div 2 = ${a}$ cm et $BO = ${2 * b} \\div 2 = ${b}$ cm.\n**Étape 2.** Elles sont perpendiculaires, donc $AOB$ est rectangle en $O$ : $AB^2 = ${a}^2 + ${b}^2 = ${a * a} + ${b * b} = ${c * c}$, d'où $AB = ${c}$ cm.\n**Étape 3.** Les quatre côtés d'un losange ont la même longueur : $4 \\times ${c} = ${4 * c}$.\n**Conclusion :** le périmètre est $${4 * c}$ cm.`,
_v: { k: '4G1.losange', a, b }
});
},
() => {
let quoi, L, H, s, x;
const inv = Math.random() < 0.4;
do {
const [o, lo, hi, p, r] = this.randChoice([['un téléviseur', 70, 165, 16, 9], ['un ordinateur portable', 29, 38, 16, 10], ['un ordinateur de bureau', 47, 70, 16, 9], ['une tablette', 20, 28, 4, 3], ['une salle de réunion', 180, 260, 16, 9]]);
quoi = o; L = this.randInt(lo, hi); H = Math.round(L * r / p); if (inv) H = Math.round(Math.hypot(L, H)); s = inv ? H * H - L * L : L * L + H * H; x = Math.sqrt(s);
} while (Number.isInteger(x) || Math.abs(x - Math.floor(x) - 0.5) < 0.1);
const v = Math.round(x), petit = Math.round(Math.sqrt(H * H + L * L));
return Q({
title: 'Défi : diagonale d\'un écran',
statement: inv ? `L'écran rectangulaire d'${quoi} mesure $${L}$ cm de large. Sa diagonale mesure $${H}$ cm.\n**Quelle est la hauteur de cet écran, arrondie au centimètre ?**`
: `La taille d'un écran se mesure par la longueur de sa diagonale. L'écran rectangulaire d'${quoi} mesure $${L}$ cm de large et $${H}$ cm de haut.\n**Quelle est la longueur de sa diagonale, arrondie au centimètre ?**`,
answer: String(v),
hint1: 'Fais un schéma : la largeur, la hauteur et la diagonale forment un triangle rectangle. Quelle est son hypoténuse ?',
hint2: `${TH(null)} Arrondir à l'unité : on regarde le chiffre des dixièmes.`,
solution: `**Étape 1.** La largeur et la hauteur sont perpendiculaires : la diagonale est l'hypoténuse d'un triangle rectangle.\n${inv ? `**Étape 2.** On note $h$ la hauteur : $${H}^2 = ${L}^2 + h^2$, donc $h^2 = ${H * H} - ${L * L} = ${s}$.\n**Étape 3.** $h = \\sqrt{${s}} \\approx ${v}$.\n**Conclusion :** l'écran a une hauteur d'environ $${v}$ cm.` : `**Étape 2.** $d^2 = ${L}^2 + ${H}^2 = ${L * L} + ${H * H} = ${s}$.\n**Étape 3.** $d = \\sqrt{${s}} \\approx ${v}$.\n**Conclusion :** la diagonale mesure environ $${v}$ cm.`}`,
fautes: [{ a: inv ? H - L : L + H, m: `Tu as ${inv ? 'soustrait' : 'additionné'} les longueurs. Dans le théorème de Pythagore, on utilise les carrés des longueurs.` }, { a: s, m: 'C\'est un carré. Il reste à prendre la racine carrée, puis à arrondir.' }, ...(inv ? [{ a: petit, m: 'Tu as ajouté les carrés. La diagonale est déjà le plus long côté du triangle rectangle : la hauteur est plus courte.' }] : []), { a: x > v ? v + 1 : v - 1, m: 'Regarde le chiffre des dixièmes affiché par la calculatrice : de quel entier le résultat est-il le plus proche ?' }].filter((y) => y.a !== v),
_v: { k: '4G1.ecran' }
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
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_4G1() {
const [a, b, c] = pick([[6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25]]);
const v = { BC: c, AB: a, AC: b };
if (Math.random() < 0.34) {
return {
type: 'relations', sujet: 'théorème de Pythagore', intro: `Le triangle $ABC$ est rectangle en $A$, avec $BC = ${c}$ cm et $AB = ${a}$ cm. ${nom()} calcule $AC$.`, fausse: 1, v,
lignes: ['$AC^2 = AB^2 + BC^2$', `$AC^2 = ${a * a} + ${c * c} = ${a * a + c * c}$`, `$AC \\approx ${dec(Math.round(Math.sqrt(c * c + a * a) * 10) / 10)}$`],
pourquoi: 'L\'angle droit est en $A$, donc l\'hypoténuse est $[BC]$ : c\'est $BC^2$ qui est égal à la somme des deux autres carrés.',
correction: `$BC^2 = AB^2 + AC^2$, donc $AC^2 = ${c * c} - ${a * a} = ${b * b}$ et $AC = ${b}$ cm.`,
demande: 'Combien mesure $AC$, en centimètres ?', reponse: b, cible: 'AC',
indice: 'Quel côté est en face de l\'angle droit ?', indice2: 'Compare le résultat final avec l\'hypoténuse.'
};
}
if (Math.random() < 0.5) {
return {
type: 'relations', sujet: 'théorème de Pythagore', intro: `Le triangle $ABC$ est rectangle en $A$, avec $BC = ${c}$ cm et $AB = ${a}$ cm. ${nom()} calcule $AC$.`, fausse: 2, v,
lignes: ['$BC^2 = AB^2 + AC^2$', `$AC^2 = ${c}^2 + ${a}^2$`, `$AC^2 = ${c * c + a * a}$`, `$AC \\approx ${dec(Math.round(Math.sqrt(c * c + a * a) * 10) / 10)}$`],
pourquoi: '$BC$ est l\'hypoténuse : pour trouver un côté de l\'angle droit, on **soustrait** les carrés.',
correction: `$AC^2 = ${c * c} - ${a * a} = ${b * b}$, donc $AC = ${b}$ cm.`,
demande: 'Combien mesure $AC$, en centimètres ?', reponse: b, cible: 'AC',
indice: 'Le résultat peut-il dépasser l\'hypoténuse ?', indice2: 'Remplace d\'abord les longueurs dans l\'égalité, sans rien déplacer.'
};
}
return {
type: 'relations', sujet: 'théorème de Pythagore', intro: `Le triangle $ABC$ est rectangle en $A$, avec $AB = ${a}$ cm et $AC = ${b}$ cm. ${nom()} calcule $BC$.`, fausse: 3, v,
lignes: ['$BC^2 = AB^2 + AC^2$', `$BC^2 = ${a * a} + ${b * b} = ${c * c}$`, `$BC = ${c * c} \\div 2 = ${dec(c * c / 2)}$`],
pourquoi: 'Le contraire d\'un carré n\'est pas la moitié : c\'est la **racine carrée**.',
correction: `$BC = \\sqrt{${c * c}} = ${c}$ cm.`,
demande: 'Combien mesure $BC$, en centimètres ?', reponse: c, cible: 'BC',
indice: 'Compare le résultat final avec les deux autres côtés.', indice2: 'Quel nombre positif, multiplié par lui-même, donne ce carré ?'
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const ordre = (o) => {
const n = o.etapes.length, place = [...Array(n).keys()];
do { for (let i = n - 1; i > 0; i--) { const j = rnd(0, i); [place[i], place[j]] = [place[j], place[i]]; } } while (place.every((x, i) => x === i) || place.every((x, i) => x === n - 1 - i));
const L = 'ABCDEF', rep = o.etapes.map((e, i) => L[place.indexOf(i)]);
const bloc = (e) => (o.code ? `\`${e.replace(/^ +/, (s) => '····'.repeat(s.length / 4))}\`` : e);
return {
type: 'exact', title: o.code ? 'Remettre un programme dans l\'ordre' : `Remettre ${o.redaction ? 'une rédaction' : 'une démonstration'} dans l'ordre`,
skill: o.code ? 'Reconstituer un algorithme' : 'Organiser un raisonnement',
statement: `${o.sujet}\n\n${place.map((e, i) => `**${L[i]}.** ${bloc(o.etapes[e])}`).join('\n\n')}\n\n${o.code ? 'Les points au début d\'une ligne marquent son décalage vers la droite. ' : ''}**Dans quel ordre faut-il placer ces ${n} ${o.code ? 'lignes' : 'étapes'} ?**\n\n*Écrire les ${n} lettres à la suite, par exemple ${L.slice(0, n).split('').reverse().join('')}.*`,
answer: rep.join(''), acceptedAnswers: [' ', ', ', ',', '-', ' - ', ';', ' ; '].map((s) => rep.join(s)), placeholder: `${n} lettres`,
hint1: o.indice || 'Cherche d\'abord l\'étape qui ne s\'appuie sur aucune autre : c\'est le point de départ.',
hint2: `L'étape **${rep[0]}** vient en premier et l'étape **${rep[n - 1]}** en dernier.`,
solution: `L'ordre est **${rep.join('')}**.\n\n${o.etapes.map((e, i) => `**${rep[i]}.** ${bloc(e)}`).join('\n\n')}\n\n**À retenir.** ${o.retenir}`
};
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
methode_4G1(tier) {
if (tier < 2 || tier > 3) return null;
const [x, y, z] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20]]);
if (tier === 2) {
return ordre({
redaction: true, sujet: `$ABC$ est rectangle en $A$, avec $AB = ${x}$ cm et $AC = ${y}$ cm. On veut calculer $BC$. Les étapes sont mélangées.`,
etapes: ['Le triangle $ABC$ est rectangle en $A$, donc son hypoténuse est $[BC]$.', 'D\'après le théorème de Pythagore, le carré de cette hypoténuse vérifie $BC^2 = AB^2 + AC^2$.', `On remplace les longueurs connues : $BC^2 = ${x}^2 + ${y}^2$.`, `On calcule les carrés et leur somme : $BC^2 = ${z * z}$.`, `Une longueur est positive, donc $BC = \\sqrt{${z * z}} = ${z}$ cm.`],
retenir: 'Avant d\'écrire l\'égalité de Pythagore, on dit que le triangle est rectangle et on repère l\'hypoténuse.'
});
}
const rect = Math.random() < 0.5, h = rect ? z : z + 1, s = x * x + y * y;
return ordre({
sujet: `On donne $AB = ${x}$ cm, $AC = ${y}$ cm et $BC = ${h}$ cm. Le triangle $ABC$ est-il rectangle ? Les étapes sont mélangées.`,
etapes: ['On repère le plus grand côté : c\'est $[BC]$.', `On calcule d'abord le carré de ce plus grand côté : $BC^2 = ${h}^2 = ${h * h}$.`, `On calcule ensuite, séparément, la somme des carrés des deux autres côtés : $AB^2 + AC^2 = ${x * x} + ${y * y} = ${s}$.`, `On compare les deux résultats : $BC^2 ${rect ? '=' : '\\neq'} AB^2 + AC^2$.`, rect ? 'D\'après la réciproque du théorème de Pythagore, le triangle $ABC$ est rectangle en $A$.' : 'D\'après la contraposée du théorème de Pythagore, le triangle $ABC$ n\'est pas rectangle.'],
retenir: 'Les deux membres se calculent séparément : écrire l\'égalité avant de l\'avoir vérifiée serait supposer ce que l\'on veut démontrer.'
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
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const polygone = G.atelierFigures.polygone;
const rect = G.atelierFigures.rect;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const nom = G.atelierFigures.nom;
const cote = G.atelierFigures.cote;
const droit = G.atelierFigures.droit;
const code = G.atelierFigures.code;
const point = G.atelierFigures.point;
const plan = G.atelierFigures.plan;
const trait = (P, Q, c, w = 3, d) => L(P[0], P[1], Q[0], Q[1], { c, w, d });
const r1 = (x) => Math.round(x * 10) / 10;
const entier = (x) => Math.abs(x - Math.round(x)) < 1e-9;
const TRI = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [15, 20, 25], [10, 24, 26], [20, 21, 29], [18, 24, 30], [16, 30, 34], [12, 35, 37], [9, 40, 41], [21, 28, 35], [15, 36, 39]];
const noms = () => pick(['EFGH', 'KLMN', 'RSTU', 'MNPQ']).split('');
const HYP = (o, a, b) => [
{ a: a + b, m: 'Tu as ajouté les deux longueurs. Ce sont leurs carrés qui s\'ajoutent : calcule d\'abord chaque carré.' },
{ a: a * a + b * b, m: 'C\'est le carré de la longueur cherchée. Il reste une étape : la racine carrée.' },
{ a: (a * a + b * b) / 2, m: 'Tu as divisé par $2$. Le contraire d\'un carré n\'est pas la moitié : c\'est la racine carrée.' },
{ a: 2 * a + 2 * b, m: 'As-tu multiplié les longueurs par $2$ ? Le carré d\'un nombre est ce nombre multiplié par lui-même.' },
...(a === b ? [] : [{ a: o.decimal(Math.sqrt(Math.abs(a * a - b * b)), 1), m: 'Tu as soustrait les carrés. Ici, on cherche l\'hypoténuse, le plus long côté : les carrés s\'ajoutent.' }])
];
const COTE = (o, c, a) => [
{ a: c - a, m: 'Tu as soustrait les longueurs. L\'égalité de Pythagore porte sur les carrés : calcule-les d\'abord.' },
{ a: c * c - a * a, m: 'C\'est le carré de la longueur cherchée. Il reste une étape : la racine carrée.' },
{ a: c + a, m: 'Ta réponse dépasse l\'hypoténuse, le plus long côté : c\'est impossible. As-tu ajouté les longueurs ? Écris l\'égalité avec les carrés.' },
{ a: o.decimal(Math.sqrt(c * c + a * a), 1), m: 'Tu as ajouté les carrés : ta réponse dépasse l\'hypoténuse, qui est pourtant le plus long côté. Ici, il faut soustraire.' },
{ a: (c * c - a * a) / 2, m: 'Tu as divisé par $2$. Le contraire d\'un carré n\'est pas la moitié : c\'est la racine carrée.' }
];
const figure = (dit, pts, o) => {
const P = plan(pts, o.l || 220, o.h || 130), cles = Object.keys(pts);
const g = [0, 1].map((k) => cles.reduce((s, n) => s + P[n][k], 0) / cles.length);
return fig(dit, o.seg.map(([a, b, d]) => trait(P[a], P[b], C.encre, d ? 1.6 : 2.2, d)).join('') + o.droits.map((t) => droit(P[t[1]], P[t[0]], P[t[2]])).join('')
+ (o.codes || []).map(([a, b, n]) => code(P[a], P[b], n)).join('') + cles.map((n) => (o.nom && o.nom[n] ? T(P[n][0] + o.nom[n][0], P[n][1] + o.nom[n][1], n, { g: 700 }) : nom(P[n], n, g))).join(''));
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_4G1(q, o) {
if (q.fautes && /^Sommet de l'angle droit|échelle|rectangles accolés|diagonale d'un écran/.test(q.title)) return [];
const s = q.statement.replace(/<svg[\s\S]*?<\/svg>|<[^>]*>/g, ' ').replace(/\b4e\b/g, ''), n = o.nombres(s), [a, b, c] = n;
switch (q.title) {
case 'Carré de l\'hypoténuse':
return [
{ a: (a + b) ** 2, m: 'Tu as ajouté les longueurs avant de mettre au carré. On calcule chaque carré, puis on les ajoute.' },
{ a: a + b, m: 'C\'est ce qu\'on obtient en ajoutant les longueurs. Dans l\'égalité de Pythagore, ce sont les carrés qui s\'ajoutent.' },
{ a: 2 * a + 2 * b, m: 'As-tu multiplié les longueurs par $2$ ? Le carré d\'un nombre est ce nombre multiplié par lui-même.' },
{ a: Math.abs(a * a - b * b), m: 'Tu as soustrait les carrés. Ici, on cherche le carré de l\'hypoténuse : les deux autres carrés s\'ajoutent.' },
{ a: o.decimal(Math.sqrt(a * a + b * b), 1), m: 'Tu as pris la racine carrée. Relis la question : c\'est le carré de la longueur qui est demandé.' },
{ a: a * b, m: 'Tu as multiplié les deux longueurs. Écris l\'égalité de Pythagore : elle contient une somme de carrés.' }
];
case 'Dernière étape : de la longueur au carré à la longueur': {
const v = n[n.length - 1];
return [
{ a: v, m: 'C\'est le carré de la longueur. Quel nombre positif, multiplié par lui-même, donne ce résultat ?' },
{ a: v / 2, m: 'Tu as divisé par $2$. Le contraire d\'un carré n\'est pas la moitié : c\'est la racine carrée.' },
{ a: v * v, m: 'Tu as calculé un carré de plus. Ici, il faut faire le contraire : une racine carrée.' }
];
}
case 'Égalité de Pythagore (Triangle rectangle)':
return [
{ a: /^[^²^]*$/, m: 'Il manque les carrés : la somme des deux petits côtés est toujours plus grande que l\'hypoténuse.' },
{ a: /./, m: 'Le côté écrit seul doit être l\'hypoténuse, en face de l\'angle droit. Quel côté ne passe pas par le sommet de l\'angle droit ?' }
];
case 'Identifier l\'hypoténuse d\'un triangle rectangle':
return [
{ a: /savoir/, m: 'Les longueurs ne sont pas nécessaires : l\'hypoténuse est le côté en face de l\'angle droit.' },
{ a: /\[/, m: 'Ce côté passe par le sommet de l\'angle droit. L\'hypoténuse est en face de l\'angle droit : elle n\'y touche pas.' }
];
case 'Sommet de l\'angle droit à partir de l\'égalité':
return [{ a: /./, m: 'Ce point est une extrémité de l\'hypoténuse, le côté écrit seul dans l\'égalité. L\'angle droit est en face.' }];
case 'Hypoténuse : valeur arrondie au dixième': case 'Diagonale d\'un rectangle': case 'Calcul de l\'hypoténuse': case 'Réciproque : quelle longueur pour un angle droit ?':
case 'Défi : diagonale d\'un écran': case 'Défi : Longueur de l\'échelle nécessaire (Calcul de l\'hypoténuse)': case 'Défi : Longueur d\'une échelle nécessaire (Calcul de l\'hypoténuse)':
return HYP(o, a, b);
case 'Côté de l\'angle droit connaissant l\'hypoténuse': case 'Côté de l\'angle droit : valeur arrondie': case 'Calcul d\'un côté de l\'angle droit':
case 'Défi : Hauteur atteinte par une échelle (Pythagore)': case 'Défi : Modélisation géométrique (Échelle et mur)':
return COTE(o, Math.max(a, b), Math.min(a, b));
case 'Corriger l\'erreur : théorème de Pythagore': {
const x = s.match(/calcule \$([A-Z]{2})\$/), AC = x && x[1] === 'AC', faux = Math.sqrt(a * a + b * b);
const m = 'C\'est le résultat du travail faux. Cherche la ligne fausse, puis refais la suite du calcul.';
return !x ? [] : [{ a: AC ? [o.decimal(faux, 1), o.decimal(faux, 2)] : faux * faux / 2, m }].concat((AC ? COTE : HYP)(o, a, b).filter((_, i) => i !== (AC ? 3 : 2)));
}
case 'Trouver l\'erreur : théorème de Pythagore':
return [
...(String(q.answer) === '1' ? [] : [{ a: '1', m: 'La ligne 1 est l\'égalité de Pythagore, bien écrite : $[BC]$ est en face de l\'angle droit. Regarde la suite.' }]),
{ a: ['2', '3', '4'].filter((x) => x !== String(q.answer)), m: 'Refais chaque ligne à partir de la précédente. Une ligne fausse peut rendre faux les résultats suivants : on demande la première.' }
];
case 'Périmètre d\'un triangle rectangle': {
const t = Math.round(Math.sqrt(a * a - b * b));
return [
{ a: t, m: 'C\'est la longueur du troisième côté. Il reste à calculer le périmètre.' },
{ a: a + b, m: 'Tu as ajouté les deux longueurs connues. Le périmètre compte trois côtés : calcule d\'abord celui qui manque.' },
{ a: o.decimal(a + b + Math.sqrt(a * a + b * b), 1), m: 'As-tu ajouté les carrés pour trouver le troisième côté ? Le plus long côté est déjà donné : il faut soustraire.' },
{ a: b * t / 2, m: 'Tu as calculé l\'aire. Le périmètre est la somme des trois côtés.' },
{ a: 2 * a, m: 'As-tu soustrait les longueurs pour trouver le troisième côté ? On soustrait leurs carrés.' }
];
}
case 'Réciproque du théorème de Pythagore': case 'Pour aller plus loin : contraposée du théorème de Pythagore':
return [
{ a: /mesurer/, m: 'Les trois longueurs suffisent : compare le carré du plus grand côté avec la somme des deux autres carrés.' },
{ a: /^Non/, m: 'Dans tout triangle, la somme de deux côtés est plus grande que le troisième : cela ne prouve rien. Compare les carrés.' },
{ a: /proche/, m: 'Presque égal ne suffit pas : l\'angle n\'est droit que si les deux nombres sont exactement égaux.' },
{ a: /plus grand côté/, m: 'Tout triangle a un plus grand côté, sauf égalité : cela ne prouve pas qu\'il est rectangle. Compare les carrés.' },
{ a: /./, m: 'L\'égalité est bonne, mais pas le sommet : l\'angle droit est en face du plus grand côté.' }
];
case 'Défi, pour aller plus loin : contrôler un angle droit (contraposée)':
return [{ a: c, m: 'C\'est la longueur mesurée. Vérifie si elle donne un angle droit : compare son carré avec la somme des deux autres.' }].concat(HYP(o, a, b));
case 'Défi : côté d\'un losange à partir de ses diagonales': {
const k = Math.sqrt(a * a + b * b) / 2;
return [
{ a: k, m: 'C\'est la longueur d\'un côté. Il reste à calculer le périmètre du losange.' },
{ a: 8 * k, m: 'As-tu utilisé les diagonales entières ? Elles se coupent en leur milieu : dans le triangle rectangle, on prend leurs moitiés.' },
{ a: 2 * k, m: 'As-tu utilisé les diagonales entières ? Dans le triangle rectangle, on prend leurs moitiés. Pense ensuite au périmètre.' },
{ a: 2 * (a + b), m: 'Tu as ajouté des longueurs sans passer par leurs carrés. Calcule d\'abord un côté dans un triangle rectangle.' },
{ a: a * b / 2, m: 'C\'est l\'aire du losange. On demande son périmètre, donc la longueur d\'un côté.' },
{ a: a + b, m: 'Tu as ajouté les diagonales. Le périmètre est la somme des quatre côtés.' }
];
}
case 'Défi : deux triangles rectangles accolés': {
const d = Math.sqrt(a * a + b * b);
return [
{ a: d, m: 'C\'est la longueur $AC$. Elle sert maintenant dans le triangle $ACD$.' },
{ a: d + c, m: 'Tu as ajouté $AC$ et $CD$. Dans le triangle $ACD$, rectangle en $C$, ce sont les carrés qui s\'ajoutent.' },
{ a: d * d + c * c, m: 'C\'est le carré de $AD$. Il reste à prendre la racine carrée.' },
{ a: a + b + c, m: 'Tu as ajouté les longueurs des trois côtés donnés. Calcule d\'abord $AC$ avec le théorème de Pythagore.' }
];
}
default: return [];
}
},
familles_4G1() {
return {
1: [
() => {
const [A, B] = cherche(() => [rnd(9, 60), rnd(9, 60)], ([x, y]) => Math.max(x, y) < 4 * Math.min(x, y) && Math.abs(x - y) > 3 && x !== 2 * y && y !== 2 * x), H = A + B, k = rnd(0, 2);
const [a, b] = [Math.sqrt(A), Math.sqrt(B)], u = 235 / (Math.max(a + b + b, a + b + a)), sx = pick([1, -1]), sy = pick([1, -1]);
const p = (x, y) => [x * u * sx, y * u * sy], O = p(0, 0), P = p(a, 0), Q = p(0, -b);
const carre = (l, c) => polygone(l, { fond: c, f: 0.18, c, w: 2 }), X = [A, B, H].map((x, i) => (i === k ? '?' : `${x} cm²`)), t = (i, x, y, c) => T(...((z) => [z[0], z[1] + 5])(p(x, y)), X[i], { c, g: 700, t: i === k ? 20 : 14 });
const cote2 = k < 2, connu = k === 0 ? B : A;
return exo({
title: 'L\'aire du troisième carré', skill: 'Lire l\'égalité de Pythagore sur une figure',
statement: `On a construit un carré sur chaque côté d'un triangle rectangle. Deux aires sont connues.${fig(`Triangle rectangle avec un carré construit sur chaque côté. Carrés construits sur les côtés de l'angle droit : ${k === 0 ? 'aire inconnue' : `${A} cm²`} et ${k === 1 ? 'aire inconnue' : `${B} cm²`}. Carré construit sur l'hypoténuse : ${k === 2 ? 'aire inconnue' : `${H} cm²`}.`,
                carre([O, P, p(a, a), p(0, a)], C.bleu) + carre([O, Q, p(-b, -b), p(-b, 0)], C.orange) + carre([P, Q, p(b, -b - a), p(a + b, -a)], C.rouge) + polygone([O, P, Q], { c: C.encre, w: 2.4 }) + droit(O, P, Q)
                + t(0, a / 2, a / 2, C.bleu) + t(1, -b / 2, -b / 2, C.orange) + t(2, (a + b) / 2, -(a + b) / 2, C.rouge))}Quelle est l'aire du carré marqué « ? », en cm² ?`,
answer: String([A, B, H][k]),
hint1: 'Repère le carré construit sur l\'hypoténuse : c\'est le plus grand. Est-ce celui que l\'on cherche ?', hint2: 'L\'aire du plus grand carré est la somme des aires des deux autres.',
solution: `L'aire d'un carré est le carré de son côté. D'après le théorème de Pythagore, l'aire du carré construit sur l'hypoténuse est la somme des deux autres aires.\n\n` + (cote2 ? `Ici, on connaît le plus grand carré : $${H} - ${connu} = ${H - connu}$.` : `$${A} + ${B} = ${H}$.`) + `\n\nL'aire cherchée est $${[A, B, H][k]}$ cm².`,
fautes: cote2 ? [{ a: H + connu, m: 'Tu as ajouté les deux aires. Le plus grand carré est déjà connu : l\'aire cherchée est plus petite que la sienne.' }, { a: rep(H / 2), m: 'Les deux petits carrés n\'ont pas la même aire : on ne partage pas le grand en deux moitiés.' }]
: [{ a: Math.abs(A - B), m: 'Tu as soustrait les deux aires. Le carré cherché est construit sur l\'hypoténuse : c\'est le plus grand des trois.' }, { a: 2 * H, m: 'Tu as compté deux fois la somme des aires. L\'aire du grand carré est égale à cette somme.' }]
});
},
() => {
const [e, f, g, h] = noms(), S = (...l) => l.map((x) => x.split('')), k = rnd(0, 5), m = pick([1, -1]), F = (o) => Object.fromEntries(Object.entries(o).map(([n, [x, y]]) => [n, [m * x, y]]));
let dit, dessin, tri, bon, autre;
const angles = (l) => ` Angles droits : ${l.join(', ')}.`;
if (k === 0) {
[dit, tri, bon, autre] = [`$${e + f + g + h}$ est un rectangle.`, pick([[e, f, g], [e, h, g]]), e + g, f + h];
dessin = figure(`Rectangle ${e + f + g + h} et sa diagonale [${e + g}].${angles([e + f + g, e + h + g])}`, F({ [e]: [0, 0], [f]: [5, 0], [g]: [5, 2.8], [h]: [0, 2.8] }), { seg: S(e + f, f + g, g + h, h + e, e + g), droits: [[e, f, g], [e, h, g]] });
} else if (k === 1) {
const d = pick([f, g]);
[dit, tri, bon, autre] = [`$${e + f + g}$ est un triangle isocèle en $${e}$, et $[${e + h}]$ est une hauteur.`, [e, h, d], e + d, f + g];
dessin = figure(`Triangle ${e + f + g} isocèle en ${e}, avec la hauteur [${e + h}].${angles([e + h + f, e + h + g])}`, F({ [e]: [2.4, 3.2], [f]: [0, 0], [g]: [4.8, 0], [h]: [2.4, 0] }), { seg: S(e + f, f + g, g + e, e + h), droits: [[e, h, d]], codes: [[e, f, 2], [e, g, 2]] });
} else if (k === 2) {
[dit, tri, bon, autre] = [`$${e + f + g + h}$ est un losange. Ses diagonales se coupent en $O$.`, [e, 'O', f], e + f, e + g];
dessin = figure(`Losange ${e + f + g + h}, dont les diagonales se coupent en O.${angles([`${e}O${f}`])}`, F({ [e]: [0, 1.7], [f]: [2.8, 3.4], [g]: [5.6, 1.7], [h]: [2.8, 0], O: [2.8, 1.7] }), { seg: S(e + f, f + g, g + h, h + e, e + g, f + h), droits: [[e, 'O', f]], nom: { O: [m * 12, 17] } });
} else {
[tri, bon, autre] = [[[f, e, g], f + g, e + h], [[e, h, f], e + f, f + g], [[e, h, g], e + g, f + g]][k - 3];
dit = `$${e + f + g}$ est un triangle rectangle en $${e}$, et $[${e + h}]$ est une hauteur.`;
dessin = figure(`Triangle ${e + f + g} rectangle en ${e}, avec la hauteur [${e + h}].${angles([f + e + g, e + h + f, e + h + g])}`, F({ [e]: [1.8, 2.4], [f]: [0, 0], [g]: [5, 0], [h]: [1.8, 0] }), { seg: S(e + f, f + g, g + e, e + h), droits: [[f, e, g], [e, h, g]] });
}
const [x, y, z] = tri, t = melange(tri).join(''), touche = `Ce côté touche l'angle droit du triangle $${t}$. L'hypoténuse est en face de cet angle.`;
return qcm({
title: 'Trouver l\'hypoténuse dans une figure', skill: 'Repérer l\'hypoténuse d\'un triangle rectangle',
statement: `${dit}${dessin}Quelle est l'hypoténuse du triangle $${t}$ ?`, bon: `$[${bon}]$`,
faux: [[`$[${y + x}]$`, touche], [`$[${y + z}]$`, touche], [`$[${autre}]$`, `Ce segment n'est pas un côté du triangle $${t}$ : ses extrémités doivent être deux sommets de ce triangle.`]],
hint1: `Repasse au crayon les trois côtés du triangle $${t}$, puis cherche son angle droit.`, hint2: `Le triangle $${t}$ est rectangle en $${y}$.`,
solution: `${['Un rectangle a quatre angles droits', 'Une hauteur est perpendiculaire au côté opposé', 'Les diagonales d\'un losange sont perpendiculaires', 'L\'énoncé donne l\'angle droit', 'Une hauteur est perpendiculaire au côté opposé', 'Une hauteur est perpendiculaire au côté opposé'][k]} : le triangle $${t}$ est rectangle en $${y}$.\n\nSon hypoténuse est le côté en face de $${y}$ : c'est $[${bon}]$.`
});
},
() => {
const [e, f, g, h] = noms(), t = `$${e + f + g}$`, a = rnd(22, 68, [45]), b = rnd(22, 68, [90 - a, 45, a]);
const V = [[`$[${e + f}]$ et $[${f + g}]$ sont perpendiculaires.`, `Deux côtés perpendiculaires forment un angle droit, en $${f}$.`],
[`${t} a un angle de $${a}^\\circ$ et un angle de $${90 - a}^\\circ$.`, `Le troisième angle mesure $180^\\circ - ${a}^\\circ - ${90 - a}^\\circ = 90^\\circ$.`],
[`$${e}$, $${f}$ et $${g}$ sont trois sommets d'un ${pick(['rectangle', 'carré'])}.`, 'Cette figure a quatre angles droits : trois de ses sommets forment un triangle rectangle.']];
const N = [[`${t} est isocèle en $${e}$.`, 'Il a deux côtés égaux, mais ses angles ne sont pas connus.'],
[`${t} est équilatéral.`, 'Ses trois angles mesurent $60^\\circ$.'],
[`${t} a un angle de $${a}^\\circ$ et un angle de $${b}^\\circ$.`, `Le troisième angle mesure $180^\\circ - ${a}^\\circ - ${b}^\\circ = ${180 - a - b}^\\circ$.`],
[`On connaît les longueurs $${e + f}$ et $${f + g}$.`, 'Deux longueurs ne disent rien de l\'angle entre ces deux côtés.'],
[`${t} a l'air rectangle sur un dessin à main levée.`, 'Un dessin ne prouve rien : il faut un codage ou une information.']];
const v = rnd(1, 3), l = melange([...melange(V).slice(0, v), ...melange(N).slice(0, 4 - v)]);
return multi({
titre: 'Peut-on utiliser le théorème de Pythagore ?', competence: 'Vérifier les conditions du théorème de Pythagore',
sujet: `On veut utiliser le théorème de Pythagore dans le triangle ${t}. Il faut être sûr qu'il est rectangle.`, question: 'Quelles informations suffisent, à elles seules, pour en être sûr ?',
propositions: l.map(([x, y]) => ({ t: x, v: V.some((w) => w[0] === x), p: y })),
indice: 'Pour chaque information, demande-toi si elle donne un angle de $90^\\circ$.', indice2: 'La somme des trois angles d\'un triangle est $180^\\circ$.'
});
}
],
2: [
() => {
const [dx, dy] = cherche(() => [rnd(2, 8), rnd(1, 5)], ([x, y]) => !entier(r1(Math.hypot(x, y))) && x !== y), u = 28, up = pick([1, -1]), X0 = rnd(0, 9 - dx), Y0 = rnd(0, 6 - dy), v = r1(Math.hypot(dx, dy)), [m, n] = pick([['M', 'N'], ['R', 'S'], ['E', 'F'], ['P', 'Q']]);
const M = [X0 * u, (up > 0 ? Y0 + dy : Y0) * u], N = [(X0 + dx) * u, (up > 0 ? Y0 : Y0 + dy) * u], K = [N[0], M[1]];
const fond = [...Array(10)].map((_, i) => L(i * u, 0, i * u, 6 * u, { c: C.gris, w: 0.8 })).join('') + [...Array(7)].map((_, i) => L(0, i * u, 9 * u, i * u, { c: C.gris, w: 0.8 })).join('');
const dessin = (plus) => fond + plus + trait(M, N, C.rouge, 3) + point(M) + point(N) + T(M[0] - 11, M[1] + (up > 0 ? 17 : -8), m, { g: 700, h: 1 }) + T(N[0] + 11, N[1] + (up > 0 ? -8 : 17), n, { g: 700, h: 1 });
return exo({
title: 'Longueur d\'un segment sur un quadrillage', skill: 'Faire apparaître un triangle rectangle pour calculer une longueur',
statement: `Chaque carreau du quadrillage mesure $1$ cm de côté.${fig(`Quadrillage de 9 carreaux sur 6. Le segment [${m + n}] est l'hypoténuse d'un triangle rectangle qui suit les lignes : ${dx} carreaux en largeur et ${dy} en hauteur.`, dessin(''))}Calculer la longueur $${m + n}$, arrondie au dixième de centimètre.`, answer: rep(v),
hint1: `Trace un triangle rectangle dont $[${m + n}]$ est l'hypoténuse, en suivant les lignes du quadrillage.`, hint2: `Compte les carreaux : les côtés de l'angle droit mesurent $${dx}$ cm et $${dy}$ cm.`,
solution: `On suit les lignes du quadrillage pour former un triangle rectangle d'hypoténuse $[${m + n}]$.${fig(`Le même quadrillage avec le triangle rectangle, en pointillés : ${dx} carreaux en largeur, ${dy} en hauteur.`, dessin(trait(M, K, C.bleu, 2.6, '6 4') + trait(K, N, C.orange, 2.6, '6 4') + droit(K, M, N)))}Les côtés de l'angle droit mesurent $${dx}$ cm et $${dy}$ cm. D'après le théorème de Pythagore :\n$$${m + n}^2 = ${dx}^2 + ${dy}^2 = ${dx * dx + dy * dy}$$\nDonc $${m + n} = \\sqrt{${dx * dx + dy * dy}} \\approx ${nb(v)}$ cm.`,
fautes: [{ a: dx, m: 'Tu as compté les carreaux en largeur seulement. Le segment est penché : il est plus long que cela.' }, { a: dy, m: 'Tu as compté les carreaux en hauteur seulement. Le segment est penché : il est plus long que cela.' }, { a: dx + dy, m: 'C\'est la longueur du chemin qui suit les lignes. En ligne droite, c\'est plus court.' }, { a: dx * dx + dy * dy, m: 'C\'est le carré de la longueur. Il reste à prendre la racine carrée.' },
{ a: rep(r1(Math.sqrt(Math.abs(dx * dx - dy * dy)))), m: 'Tu as soustrait les carrés. Le segment est l\'hypoténuse : les carrés s\'ajoutent.' }]
});
},
() => {
const p = prenom(), plus = pick([true, false]);
const [x, y, texte] = plus ? pick([
() => { const h = rnd(8, 18), d = rnd(4, 7); return [h, d, `Un mât vertical mesure $${h}$ m. Un câble tendu relie son sommet à un piquet planté dans le sol horizontal, à $${d}$ m de son pied. Quelle est la longueur du câble, en mètres ?`]; },
() => { const h = rnd(30, 60), d = rnd(12, 28); return [h, d, `Un drone monte à la verticale jusqu'à $${h}$ m de haut. ${p.nom} a fait $${d}$ m sur le sol horizontal depuis le point de décollage. Quelle distance sépare le drone des pieds ${p.de}, en mètres ?`]; },
() => { const h = rnd(9, 20), d = rnd(3, 8); return [h, d, `Un voilier avance de $${h}$ km vers le nord, puis de $${d}$ km vers l'est. À quelle distance de son point de départ se trouve-t-il, en kilomètres ?`]; }
])() : pick([
() => { const h = rnd(30, 60), d = rnd(10, 25); return [h, d, `${p.nom} tient un cerf-volant au bout d'un fil tendu de $${h}$ m. Le cerf-volant est à la verticale d'un point du sol situé à $${d}$ m ${p.de}. À quelle hauteur est-il au-dessus de la main ${p.de}, en mètres ?`]; },
() => { const h = rnd(30, 60) * 10, d = rnd(3, 9) * 10; return [h, d, `Une planche de $${h}$ cm relie le sol horizontal à un quai haut de $${d}$ cm. Quelle distance sépare le bas de la planche du pied du quai, en centimètres ?`]; },
() => { const h = rnd(24, 60), d = rnd(9, Math.floor(0.6 * h)); return [h, d, `Un cadre rectangulaire a une diagonale de $${h}$ cm et une largeur de $${d}$ cm. Quelle est sa longueur, en centimètres ?`]; }
])();
const add = `$\\sqrt{${x}^2 + ${y}^2}$`, sub = `$\\sqrt{${x}^2 - ${y}^2}$`;
return qcm({
title: 'Quel calcul donne la longueur cherchée ?', skill: 'Choisir entre la somme et la différence des carrés',
statement: `${texte}\n\nQuel calcul donne cette longueur ?`, bon: plus ? add : sub,
faux: [plus ? [sub, `Avec cette différence, tu fais de $${x}$ l'hypoténuse. Fais un schéma : la longueur cherchée est-elle en face de l'angle droit ?`] : [add, 'Avec cette somme, la longueur cherchée serait l\'hypoténuse. Fais un schéma : quel côté est en face de l\'angle droit ?'],
plus ? [`$${x}^2 + ${y}^2$`, 'Cette somme donne le carré de la longueur, et non la longueur elle-même.'] : [`$${x}^2 - ${y}^2$`, 'Cette différence donne le carré de la longueur, et non la longueur elle-même.'],
plus ? [`$${x} + ${y}$`, 'C\'est la longueur du trajet qui suit les deux côtés de l\'angle droit, pas celle du troisième côté.'] : [`$${x} - ${y}$`, 'L\'égalité de Pythagore porte sur les carrés des longueurs. On ne soustrait pas les longueurs elles-mêmes.']],
hint1: 'Fais un schéma, code l\'angle droit et marque la longueur cherchée d\'un point d\'interrogation.', hint2: 'La longueur cherchée est-elle en face de l\'angle droit, ou est-ce un côté de l\'angle droit ?',
solution: (plus ? 'Les deux longueurs données sont celles des côtés de l\'angle droit. On cherche l\'hypoténuse : on **ajoute** les carrés, puis on prend la racine carrée.' : `L'hypoténuse est connue : elle mesure $${x}$. On cherche un côté de l'angle droit : on **soustrait** les carrés, puis on prend la racine carrée.`) + `\n\nLe calcul est ${plus ? add : sub}.`
});
},
() => {
const [e, f, g] = noms(), hyp = pick([true, false]);
const [a, b] = hyp ? cherche(() => [rnd(4, 15), rnd(4, 15)], ([x, y]) => x < y && y < 2.2 * x && !entier(Math.hypot(x, y))) : cherche(() => [rnd(4, 14), rnd(8, 20)], ([x, y]) => x + 3 <= y && x * 1.35 > y - x && !entier(Math.sqrt(y * y - x * x)) && y - x !== r1(Math.sqrt(y * y - x * x)));
const w = (x) => `$${nb(x)}$ cm`, d = pick([1.2, 1.7, 2.3]), v = r1(hyp ? Math.hypot(a, b) : Math.sqrt(b * b - a * a));
return qcm({
title: 'Une longueur possible, sans calculer', skill: 'Contrôler un résultat par un ordre de grandeur',
statement: `Le triangle $${e + f + g}$ est rectangle en $${f}$. On donne ` + (hyp ? `$${e + f} = ${a}$ cm et $${f + g} = ${b}$ cm. Une seule de ces longueurs peut être celle de $[${e + g}]$, arrondie au dixième. Laquelle ?` : `$${e + g} = ${b}$ cm et $${e + f} = ${a}$ cm. Une seule de ces longueurs peut être celle de $[${f + g}]$, arrondie au dixième. Laquelle ?`),
bon: w(v),
faux: hyp ? [[w(r1(b - d)), `$[${e + g}]$ est l'hypoténuse : c'est le plus long côté du triangle. Compare avec les longueurs données.`], [w(a + b), 'C\'est la somme des deux autres côtés : le triangle serait plat. En ligne droite, c\'est plus court.'], [w(r1(a + b + d)), 'C\'est plus long que le trajet par les deux autres côtés : le triangle ne pourrait pas se fermer.']]
: [[w(r1(b + d)), `L'hypoténuse est $[${e + g}]$ : aucun autre côté ne peut être plus long qu'elle.`], [w(b - a), 'Avec cette longueur, le triangle serait plat : la somme des deux petits côtés serait égale au plus grand.'], [w(r1(Math.hypot(a, b))), 'Cette longueur dépasse celle de l\'hypoténuse. C\'est ce qu\'on trouve en ajoutant les carrés au lieu de les soustraire.']],
hint1: `Quel côté est l'hypoténuse ? $[${e + g}]$ ou $[${f + g}]$ ?`, hint2: hyp ? 'L\'hypoténuse est plus longue que chaque autre côté, mais plus courte que leur somme.' : 'Un côté de l\'angle droit est plus court que l\'hypoténuse. Mais, avec l\'autre côté, il doit la dépasser.',
solution: (hyp ? `$[${e + g}]$ est l'hypoténuse. Sa longueur est plus grande que $${b}$ cm, et plus petite que $${a} + ${b} = ${a + b}$ cm. Seule ${w(v)} convient.\n\nOn vérifie par le calcul : $${a}^2 + ${b}^2 = ${a * a + b * b}$ et $\\sqrt{${a * a + b * b}} \\approx ${nb(v)}$.`
: `$[${e + g}]$ est l'hypoténuse, donc $${f + g}$ est plus petit que $${b}$ cm. Et $${e + f} + ${f + g}$ doit dépasser $${b}$ cm, donc $${f + g}$ est plus grand que $${b} - ${a} = ${b - a}$ cm. Seule ${w(v)} convient.\n\nOn vérifie par le calcul : $${b}^2 - ${a}^2 = ${b * b - a * a}$ et $\\sqrt{${b * b - a * a}} \\approx ${nb(v)}$.`)
});
}
],
3: [
() => {
const [m, h, c] = cherche(() => { const [x, y, z] = pick(TRI.slice(0, 12)); return pick([[x, y, z], [y, x, z]]); }, ([x, y, z]) => x < 3 * y && y < 3 * x && x * y !== 4 * (x + z) && x * y !== 2 * (x + z) && 2 * y !== 2 * (x + z)), [e, f, g] = noms(), P = plan({ [e]: [m, h], [f]: [0, 0], [g]: [2 * m, 0] }, 210, 140);
const cotes = cote(P[e], P[f], `${c} cm`, P[g]) + cote(P[f], P[g], `${2 * m} cm`, P[e]), base = polygone([P[e], P[f], P[g]], { fond: C.bleu, f: 0.12, c: C.encre, w: 2.2 }) + code(P[e], P[f], 2) + code(P[e], P[g], 2) + cotes + T(P[e][0], P[e][1] - 8, e, { g: 700 }) + T(P[f][0] - 13, P[f][1] + 6, f, { g: 700 }) + T(P[g][0] + 13, P[g][1] + 6, g, { g: 700 });
return exo({
title: 'Aire d\'un triangle isocèle', skill: 'Tracer une hauteur pour utiliser le théorème de Pythagore',
statement: `Le triangle $${e + f + g}$ est isocèle en $${e}$.${fig(`Triangle ${e + f + g} isocèle en ${e}. ${e + f} = ${e + g} = ${c} cm et ${f + g} = ${2 * m} cm.`, base)}Calculer l'aire de ce triangle, en cm².`, answer: String(m * h),
hint1: `Il manque une hauteur. Trace celle qui part de $${e}$ : où coupe-t-elle $[${f + g}]$ ?`, hint2: `Dans un triangle isocèle, cette hauteur passe par le milieu $H$ de $[${f + g}]$. Donc $${f}H = ${m}$ cm.`,
solution: `On trace la hauteur $[${e}H]$. Le triangle est isocèle en $${e}$, donc $H$ est le milieu de $[${f + g}]$ et $${f}H = ${2 * m} \\div 2 = ${m}$ cm.\n\nLe triangle $${e}H${f}$ est rectangle en $H$. D'après le théorème de Pythagore :\n$$\\begin{aligned} ${e + f}^2 &= ${e}H^2 + ${f}H^2 \\\\ ${e}H^2 &= ${c}^2 - ${m}^2 \\\\ &= ${c * c - m * m} \\end{aligned}$$\nDonc $${e}H = ${h}$ cm. L'aire est $\\dfrac{${2 * m} \\times ${h}}{2} = ${m * h}$ cm².`,
fautes: [{ a: h, m: `C'est la hauteur issue de $${e}$. Il reste à calculer l'aire du triangle.` }, { a: 2 * m * h, m: 'Tu as multiplié la base par la hauteur : c\'est l\'aire d\'un rectangle. Celle du triangle est la moitié.' }, { a: m * c, m: `As-tu pris $${c}$ cm pour la hauteur ? Ce côté est penché : la hauteur est perpendiculaire à la base.` }, { a: 2 * m * c, m: 'Tu as multiplié les longueurs de deux côtés. Pour l\'aire, il faut une base et la hauteur qui lui est perpendiculaire.' }, { a: 2 * (m + c), m: 'C\'est le périmètre. On demande l\'aire : il faut une base et une hauteur.' }, { a: rep(m * h / 2), m: 'As-tu calculé l\'aire d\'une moitié du triangle ? La hauteur le partage en deux triangles superposables.' }]
});
},
() => {
const [e, f, g, h] = noms(), t = `$${e + f + g}$`, [a, b, c] = pick(TRI), k = rnd(0, 3), u = rnd(20, 70, [45]);
const O = ['Le théorème de Pythagore', 'La réciproque du théorème de Pythagore', 'La somme des angles d\'un triangle', 'Aucun : il manque une information'];
const [d1, d2] = cherche(() => [rnd(5, 14), rnd(5, 14)], ([x, y]) => x !== y);
const texte = [
() => pick([`${t} est rectangle en $${e}$, avec $${e + f} = ${d1}$ cm et $${e + g} = ${d2}$ cm. On veut calculer $${f + g}$.`, `$${e + f + g + h}$ est un rectangle, avec $${e + f} = ${d1}$ cm et $${f + g} = ${d2}$ cm. On veut calculer $${e + g}$.`, `${t} est rectangle en $${f}$, avec $${e + g} = ${c}$ cm et $${e + f} = ${a}$ cm. On veut calculer $${f + g}$.`]),
() => { const l = melange([a, b, c]); return `Dans le triangle ${t}, $${e + f} = ${l[0]}$ cm, $${f + g} = ${l[1]}$ cm et $${e + g} = ${l[2]}$ cm. On veut prouver que ce triangle est rectangle.`; },
() => pick([`Dans le triangle ${t}, l'angle en $${e}$ mesure $${u}^\\circ$ et l'angle en $${f}$ mesure $${90 - u}^\\circ$. On veut prouver que ce triangle est rectangle.`, `Le triangle ${t} est rectangle en $${g}$ et son angle en $${e}$ mesure $${u}^\\circ$. On veut calculer l'angle en $${f}$.`]),
() => pick([`Dans le triangle ${t}, $${e + f} = ${d1}$ cm et $${f + g} = ${d2}$ cm. On veut calculer $${e + g}$.`, `Le triangle ${t} est tel que $${e + g} = ${d1}$ cm et $${e + f} = ${d2}$ cm. On veut prouver qu'il est rectangle.`])
][k]();
const M = [
[null, 'La réciproque sert à prouver qu\'un triangle est rectangle. Ici, l\'angle droit est déjà connu : que cherche-t-on ?', 'La somme des angles donne une mesure d\'angle. Ici, on cherche une longueur.', 'L\'énoncé donne bien un angle droit et deux longueurs. Fais un schéma pour les repérer.'],
['Le théorème s\'utilise dans un triangle que l\'on sait déjà rectangle. Ici, c\'est ce qu\'il faut prouver.', null, 'L\'énoncé ne donne aucun angle, seulement des longueurs.', 'On connaît les trois longueurs : c\'est assez pour comparer des carrés.'],
['L\'égalité de Pythagore porte sur des longueurs. Ici, l\'énoncé ne donne que des angles.', 'La réciproque compare les carrés de trois longueurs. Ici, l\'énoncé ne donne que des angles.', null, 'Relis l\'énoncé et complète un schéma : les mesures données permettent déjà de conclure.'],
['Le théorème s\'utilise dans un triangle que l\'on sait déjà rectangle. Relis l\'énoncé : parle-t-il d\'un angle droit ?', 'La réciproque demande les trois longueurs du triangle. Combien en connaît-on ici ?', 'L\'énoncé ne donne aucune mesure d\'angle.', null]
][k];
return qcm({
title: 'Théorème ou réciproque ?', skill: 'Choisir la propriété qui répond à la question',
statement: `${texte}\n\nQue faut-il utiliser ?`, bon: O[k], faux: melange([0, 1, 2, 3].filter((i) => i !== k)).map((i) => [O[i], M[i]]),
hint1: 'Que sait-on : un angle droit, des longueurs, des angles ? Et que cherche-t-on ?', hint2: 'Théorème : on sait que le triangle est rectangle, on cherche une longueur. Réciproque : on connaît trois longueurs, on cherche si le triangle est rectangle.',
solution: ['On sait que le triangle est rectangle et on connaît deux longueurs. On cherche la troisième : c\'est le **théorème** de Pythagore.', 'On connaît les trois longueurs et on veut prouver que l\'angle est droit : c\'est la **réciproque** du théorème de Pythagore.', 'L\'énoncé parle d\'angles, et non de longueurs. La **somme des angles** d\'un triangle vaut $180^\\circ$ : elle suffit.', 'On connaît deux longueurs, mais rien ne dit que le triangle est rectangle. On ne peut utiliser ni le théorème, ni la réciproque : il **manque une information**.'][k]
});
},
() => {
const [A, B, D] = melange(TRI.slice(0, 11)), e = ([x, y, z]) => `$x = ${x}$, $y = ${y}$, $z = ${z}$`, mix = pick([[0, 1], [1, 0]]), F = (t) => [t[mix[0]], t[mix[1]], t[2]];
const presque = (() => { const t = [B[0], B[1], B[2] + pick([1, -1])]; return t[2] > t[1] ? t : [B[0], B[1], B[2] + 1]; })();
const juste = F(A), ordre = pick([[D[2], D[0], D[1]], [D[0], D[2], D[1]]]), somme = pick([[4, 5, 9], [6, 7, 13], [3, 8, 11], [5, 9, 14]]), autre = cherche(() => pick(TRI.slice(0, 11)), (t) => ![A, B, D].includes(t));
const calc = ([x, y, z]) => `$${x}^2 + ${y}^2 = ${x * x + y * y}$ et $${z}^2 = ${z * z}$`;
const l = [{ t: e(juste), v: true, p: `${calc(juste)} : les deux nombres sont égaux.` }, { t: e(ordre), v: false, p: `${calc(ordre)} : ils sont différents. Ce triangle est pourtant rectangle : il fallait entrer le plus grand côté en dernier.` }]
.concat(melange([{ t: e(presque), v: false, p: `${calc(presque)} : ils sont différents.` }, { t: e(F(autre)), v: true, p: `${calc(F(autre))} : les deux nombres sont égaux.` }, { t: e(somme), v: false, p: `${calc(somme)} : ils sont différents. L'égalité $${somme[0]} + ${somme[1]} = ${somme[2]}$ porte sur les longueurs, et non sur leurs carrés.` }]).slice(0, 2));
return multi({
titre: 'Un programme qui teste un triangle', competence: 'Relier un algorithme à la réciproque du théorème de Pythagore',
sujet: `Ce programme demande trois longueurs.\n\n${programme(['demander x, y et z', 'mettre s à x × x + y × y', 'si s = z × z alors', '    dire « rectangle »', 'sinon', '    dire « non rectangle »'])}`,
question: 'Quelles valeurs lui font dire « rectangle » ?', propositions: melange(l),
indice: 'Exécute le programme ligne par ligne, avec les valeurs dans l\'ordre donné.', indice2: 'Calcule d\'abord $s$, puis compare-le avec le carré de $z$, la troisième valeur.'
});
}
],
4: [
() => {
const [s, h, d] = cherche(() => { const [x, y, z] = pick(TRI.slice(1, 13)); return pick([[x, y, z], [y, x, z]]); }, ([x, y]) => x >= 8 && y >= 5 && y < 2 * x && x < 3.2 * y), p = cherche(() => rnd(3, s - 3), (x) => x !== s - x && Math.max(x, s - x) < 3 * Math.min(x, s - x)), q = s - p;
const u = Math.min(210 / (p + 0.62 * q), 160 / (h + 0.36 * q)), P = (x, y, z) => [(x + 0.62 * y) * u, (h - z - 0.36 * y) * u], M = P(0, 0, 0), N = P(p, q, h), v = Math.min(230 / s, 150 / h);
const boite = fig(`Boîte en forme de pavé droit, de hauteur ${h} cm. La face avant, bleue, a une largeur de ${p} cm ; la face de droite, orange, a une largeur de ${q} cm. Le point M est en bas à gauche de la face avant, le point N en haut à droite de la face de droite, au bout le plus éloigné.`,
polygone([P(0, 0, 0), P(p, 0, 0), P(p, 0, h), P(0, 0, h)], { fond: C.bleu, f: 0.2, c: C.encre, w: 2 }) + polygone([P(p, 0, 0), P(p, q, 0), P(p, q, h), P(p, 0, h)], { fond: C.orange, f: 0.25, c: C.encre, w: 2 }) + polygone([P(0, 0, h), P(p, 0, h), P(p, q, h), P(0, q, h)], { c: C.encre, w: 2 })
+ cote(P(0, 0, 0), P(p, 0, 0), `${p} cm`, P(p, 0, h)) + cote(P(p, 0, 0), P(p, q, 0), `${q} cm`, P(0, 0, h)) + cote(P(0, 0, 0), P(0, 0, h), `${h} cm`, P(p, 0, 0)) + point(M, C.rouge) + point(N, C.rouge) + T(M[0] - 13, M[1] + 12, 'M', { g: 700 }) + T(N[0] + 14, N[1] - 4, 'N', { g: 700 }));
const patron = fig(`Les deux faces posées à plat, côte à côte : un rectangle de ${s} cm sur ${h} cm. Le chemin le plus court est sa diagonale [MN].`,
rect(0, 0, p * v, h * v, { fond: C.bleu, f: 0.2, c: C.encre, w: 2 }) + rect(p * v, 0, q * v, h * v, { fond: C.orange, f: 0.25, c: C.encre, w: 2 }) + trait([0, h * v], [s * v, 0], C.rouge, 3) + T(-12, h * v + 5, 'M', { g: 700 }) + T(s * v + 12, 5, 'N', { g: 700 }) + T(p * v / 2, h * v + 18, `${p} cm`) + T((p + q / 2) * v, h * v + 18, `${q} cm`));
return exo({
title: 'Le plus court chemin d\'une fourmi', skill: 'Déplier un solide pour se ramener à un triangle rectangle',
statement: `Une fourmi va de $M$ à $N$ en marchant seulement sur les deux faces colorées de cette boîte.${boite}Quelle est la longueur du chemin le plus court, en centimètres ?`, answer: String(d),
hint1: 'Imagine qu\'on déplie la boîte pour poser les deux faces colorées à plat. Quel est alors le chemin le plus court ?', hint2: `À plat, les deux faces forment un rectangle de $${s}$ cm sur $${h}$ cm.`,
solution: `On pose les deux faces à plat, côte à côte. Elles forment un seul rectangle, et le chemin le plus court est le segment $[MN]$.${patron}Ce rectangle a pour longueurs $${p} + ${q} = ${s}$ cm et $${h}$ cm. $[MN]$ est l'hypoténuse d'un triangle rectangle :\n$$\\begin{aligned} MN^2 &= ${s}^2 + ${h}^2 \\\\ &= ${s * s + h * h} \\end{aligned}$$\nDonc $MN = ${d}$ cm : c'est la longueur du chemin le plus court.`,
fautes: [{ a: p + q + h, m: 'C\'est la longueur du chemin qui suit les arêtes. La fourmi peut couper en travers des faces : c\'est plus court.' },
{ a: rep(r1(Math.hypot(p, q, h))), m: 'C\'est la distance en ligne droite à travers la boîte. La fourmi doit rester sur les deux faces.' },
{ a: [rep(r1(Math.hypot(p, h) + q)), rep(r1(Math.hypot(q, h) + p)), rep(r1(Math.hypot(p, h) + Math.hypot(q, h)))], m: 'As-tu calculé un chemin pour chaque face, puis ajouté ? Le chemin le plus court est droit quand les deux faces sont à plat.' },
{ a: s * s + h * h, m: 'C\'est le carré de la longueur cherchée. Il reste à prendre la racine carrée.' }]
});
},
() => {
const E = { 25: [[7, 24], [15, 20]], 50: [[14, 48], [30, 40]], 65: [[16, 63], [25, 60], [33, 56], [39, 52]], 75: [[21, 72], [45, 60]], 85: [[13, 84], [36, 77], [40, 75], [51, 68]] };
const l = +pick(['25', '50', '65', '65', '75', '85', '85']), [[x1, y1], [x2, y2]] = cherche(() => [pick(E[l]), pick(E[l])], ([a, b]) => a !== b && Math.abs(a[0] - b[0]) !== Math.abs(a[1] - b[1])), bas = x2 > x1, dx = Math.abs(x1 - x2), dy = Math.abs(y1 - y2), k = 170 / l, m = (v) => nb(v / 10), sol = l * k, Z = Math.max(x1, x2) * k;
const dessin = fig(`Un mur vertical et un sol horizontal. Une échelle est dessinée dans sa première position, en pointillés, puis dans sa seconde position, en trait plein, avec le pied plus ${bas ? 'loin' : 'près'} du mur.`,
L(0, -8, 0, sol, { c: C.gris, w: 2.4 }) + L(0, sol, Z + 40, sol, { c: C.gris, w: 2.4 }) + [...Array(12)].map((_, i) => L(0, i * sol / 12, -8, i * sol / 12 + 8, { c: C.gris, w: 1.2 })).join('')
+ trait([0, sol - y1 * k], [x1 * k, sol], C.bleu, 3, '7 5') + trait([0, sol - y2 * k], [x2 * k, sol], C.rouge, 3.5) + droit([0, sol], [0, 0], [Z, sol]) + T(x1 * k, sol + 18, 'avant', { c: C.bleu, a: bas ? 'end' : 'start' }) + T(x2 * k, sol + 18, 'après', { c: C.rouge, a: bas ? 'start' : 'end' }));
return exo({
title: 'L\'échelle qui glisse', skill: 'Utiliser deux fois le théorème de Pythagore',
statement: `Une échelle de $${m(l)}$ m est appuyée contre un mur vertical. Son pied est à $${m(x1)}$ m du mur, sur un sol horizontal. ${bas ? `Le pied glisse et s'éloigne encore de $${m(dx)}$ m.` : `On avance le pied de $${m(dx)}$ m vers le mur.`}${dessin}De combien de mètres le haut de l'échelle ${bas ? 'descend-il' : 'monte-t-il'} ?`, answer: rep(dy / 10),
hint1: 'La longueur de l\'échelle ne change pas. Calcule la hauteur atteinte avant, puis après.', hint2: `Après le déplacement, le pied est à $${m(x2)}$ m du mur.`,
solution: `Le mur et le sol sont perpendiculaires. L'échelle est l'hypoténuse d'un triangle rectangle, avant et après.\n\n**Avant.** Le carré de la hauteur est $${m(l)}^2 - ${m(x1)}^2 = ${nb((l * l - x1 * x1) / 100)}$. La hauteur est $${m(y1)}$ m.\n\n**Après.** Le pied est à $${m(x1)} ${bas ? '+' : '-'} ${m(dx)} = ${m(x2)}$ m du mur. Le carré de la hauteur est $${m(l)}^2 - ${m(x2)}^2 = ${nb((l * l - x2 * x2) / 100)}$. La hauteur est $${m(y2)}$ m.\n\n$${m(Math.max(y1, y2))} - ${m(Math.min(y1, y2))} = ${m(dy)}$ : le haut de l'échelle ${bas ? 'descend' : 'monte'} de $${m(dy)}$ m.`,
fautes: [{ a: rep(dx / 10), m: 'Le haut et le pied ne se déplacent pas de la même longueur. Calcule la hauteur avant et après.' }, { a: rep(y2 / 10), m: 'C\'est la hauteur atteinte après le déplacement. On demande de combien elle a changé.' }, { a: rep(y1 / 10), m: 'C\'est la hauteur atteinte au départ. Calcule aussi celle d\'après, puis compare.' }, { a: rep(r1(Math.abs(Math.sqrt(l * l - dx * dx) - y1)) / 10), m: `As-tu pris $${m(dx)}$ m pour la nouvelle distance au mur ? C'est seulement le déplacement du pied.` }]
});
},
() => {
const [a, b] = cherche(() => [rnd(4, 15), rnd(6, 18)], ([x, y]) => x + 1 < y && y < 2.6 * x && !entier(r1(Math.hypot(x, y))) && !entier(r1(Math.sqrt(y * y - x * x)))), p = r1(Math.sqrt(b * b - a * a)), g = r1(Math.hypot(a, b)), [x, y] = melange([a, b]);
return exo({
title: 'Un triangle rectangle, deux possibilités', skill: 'Distinguer deux cas selon la place de l\'angle droit',
statement: `Un triangle rectangle a un côté de $${x}$ cm et un côté de $${y}$ cm. On ne sait pas où est l'angle droit. Quelles sont les **deux** longueurs possibles du troisième côté ?\n\n*Arrondir au dixième de centimètre. Écrire la plus petite, un point-virgule, puis la plus grande.*`, answer: `${rep(p)};${rep(g)}`, acceptedAnswers: [`${rep(g)};${rep(p)}`],
hint1: `Le côté de $${b}$ cm est-il forcément l'hypoténuse ? Dessine les deux cas.`, hint2: `Premier cas : l'hypoténuse mesure $${b}$ cm. Second cas : l'hypoténuse est le côté inconnu.`,
solution: `**Premier cas : le côté de $${b}$ cm est l'hypoténuse.** Le carré du troisième côté est $${b}^2 - ${a}^2 = ${b * b - a * a}$. Sa longueur est $\\sqrt{${b * b - a * a}} \\approx ${nb(p)}$ cm.\n\n**Second cas : le troisième côté est l'hypoténuse.** Son carré est $${a}^2 + ${b}^2 = ${a * a + b * b}$. Sa longueur est $\\sqrt{${a * a + b * b}} \\approx ${nb(g)}$ cm.\n\nLe côté de $${a}$ cm ne peut pas être l'hypoténuse : il est plus court que celui de $${b}$ cm.\n\nLes deux longueurs possibles sont $${nb(p)}$ cm et $${nb(g)}$ cm.`,
fautes: [{ a: [`${b * b - a * a};${a * a + b * b}`, `${a * a + b * b};${b * b - a * a}`], m: 'Ce sont les carrés des longueurs cherchées. Il reste à prendre les racines carrées.' }, { a: [`${b - a};${a + b}`, `${a + b};${b - a}`], m: 'Tu as ajouté et soustrait les longueurs. L\'égalité de Pythagore porte sur leurs carrés.' }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["4G1"] = "1b84b3";
