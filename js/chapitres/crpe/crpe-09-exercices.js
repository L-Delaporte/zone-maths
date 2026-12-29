// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/generators6e.js, js/crpeGenerators.js, js/complementsCrpe.js, js/complementsCrpeB.js : ne pas modifier.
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
renderTrigFigure(opts = {}) {
const gf = (typeof window !== 'undefined' && window.GeometryFigures) || (typeof GeometryFigures !== 'undefined' ? GeometryFigures : null);
if (gf && typeof gf.drawTrigTriangle === 'function') {
return gf.drawTrigTriangle(opts);
}
return '';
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
buildThalesEmboiteSvg({
A = "A", B = "B", C = "C", M = "M", N = "N",
lengths = {},
unit = "cm"
}) {
const w = 290;
const h = 195;
const uSuffix = unit ? ` ${unit}` : '';
const pA = { x: 140, y: 26 };
const pB = { x: 38, y: 165 };
const pC = { x: 252, y: 165 };
const t = 0.44;
const pM = { x: Math.round(pA.x + t * (pB.x - pA.x)), y: Math.round(pA.y + t * (pB.y - pA.y)) };
const pN = { x: Math.round(pA.x + t * (pC.x - pA.x)), y: Math.round(pA.y + t * (pC.y - pA.y)) };
const fmt = (v) => {
if (v === null || v === undefined) return null;
if (v === '?' || v === '? cm' || v === 'x') return String(v);
return `${v}${uSuffix}`;
};
const isUnk = (v) => v === '?' || v === '? cm' || v === 'x';
const pills = [];
if (lengths.AM !== undefined && lengths.AM !== null) {
pills.push(this.buildSvgPill(102, 52, fmt(lengths.AM), isUnk(lengths.AM)));
}
if (lengths.MB !== undefined && lengths.MB !== null) {
pills.push(this.buildSvgPill(54, 126, fmt(lengths.MB), isUnk(lengths.MB)));
}
if (lengths.AB !== undefined && lengths.AB !== null) {
pills.push(`
        <g>
          <line x1="22" y1="${pA.y + 4}" x2="22" y2="${pB.y}" stroke="var(--primary, #2563eb)" stroke-width="1.2" stroke-dasharray="2,2" />
          <line x1="17" y1="${pA.y + 4}" x2="27" y2="${pA.y + 4}" stroke="var(--primary, #2563eb)" stroke-width="1.2" />
          <line x1="17" y1="${pB.y}" x2="27" y2="${pB.y}" stroke="var(--primary, #2563eb)" stroke-width="1.2" />
          ${this.buildSvgPill(22, 95, fmt(lengths.AB), isUnk(lengths.AB))}
        </g>
      `);
}
if (lengths.AN !== undefined && lengths.AN !== null) {
pills.push(this.buildSvgPill(176, 52, fmt(lengths.AN), isUnk(lengths.AN)));
}
if (lengths.NC !== undefined && lengths.NC !== null) {
pills.push(this.buildSvgPill(228, 126, fmt(lengths.NC), isUnk(lengths.NC)));
}
if (lengths.AC !== undefined && lengths.AC !== null) {
pills.push(`
        <g>
          <line x1="268" y1="${pA.y + 4}" x2="268" y2="${pC.y}" stroke="var(--primary, #2563eb)" stroke-width="1.2" stroke-dasharray="2,2" />
          <line x1="263" y1="${pA.y + 4}" x2="273" y2="${pA.y + 4}" stroke="var(--primary, #2563eb)" stroke-width="1.2" />
          <line x1="263" y1="${pC.y}" x2="273" y2="${pC.y}" stroke="var(--primary, #2563eb)" stroke-width="1.2" />
          ${this.buildSvgPill(268, 95, fmt(lengths.AC), isUnk(lengths.AC))}
        </g>
      `);
}
if (lengths.MN !== undefined && lengths.MN !== null) {
pills.push(this.buildSvgPill(140, pM.y - 14, fmt(lengths.MN), isUnk(lengths.MN)));
}
if (lengths.BC !== undefined && lengths.BC !== null) {
pills.push(this.buildSvgPill(145, pB.y + 17, fmt(lengths.BC), isUnk(lengths.BC)));
}
const nom = k => [...k].map(l => ({ A, B, C, M, N })[l]).join('');
const dit = Object.keys(lengths).filter(k => lengths[k] !== undefined && lengths[k] !== null).map(k => `${nom(k)} ${String(lengths[k]).startsWith('?') ? 'à trouver' : `= ${fmt(lengths[k]).replace('.', ',')}`}`).join(' ; ');
const desc = `Triangle ${A}${B}${C}. ${M} est sur [${A}${B}], ${N} est sur [${A}${C}] et le segment [${M}${N}] est tracé.${dit ? ` Longueurs écrites : ${dit}.` : ''}`;
return `<div class="geo-figure-wrapper" style="text-align:center; margin:12px 0;">\n` +
`<svg class="geo-svg-figure" role="img" aria-label="${desc}" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="max-width:280px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg">\n` +
`  <polygon points="${pA.x},${pA.y} ${pB.x},${pB.y} ${pC.x},${pC.y}" fill="rgba(59, 130, 246, 0.04)" stroke="var(--text-main, #334155)" stroke-width="2" stroke-linejoin="round" />\n` +
`  <line x1="${pM.x}" y1="${pM.y}" x2="${pN.x}" y2="${pN.y}" stroke="var(--primary, #2563eb)" stroke-width="2.2" stroke-linecap="round" />\n` +
`  <circle cx="${pA.x}" cy="${pA.y}" r="3" fill="var(--primary, #2563eb)" />\n` +
`  <circle cx="${pB.x}" cy="${pB.y}" r="3" fill="var(--primary, #2563eb)" />\n` +
`  <circle cx="${pC.x}" cy="${pC.y}" r="3" fill="var(--primary, #2563eb)" />\n` +
`  <circle cx="${pM.x}" cy="${pM.y}" r="3" fill="var(--primary, #2563eb)" />\n` +
`  <circle cx="${pN.x}" cy="${pN.y}" r="3" fill="var(--primary, #2563eb)" />\n` +
`  <text x="${pA.x}" y="${pA.y - 10}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)">${A}</text>\n` +
`  <text x="${pB.x - 12}" y="${pB.y + 4}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)">${B}</text>\n` +
`  <text x="${pC.x + 12}" y="${pC.y + 4}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)">${C}</text>\n` +
`  <text x="${pM.x - 14}" y="${pM.y + 4}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)">${M}</text>\n` +
`  <text x="${pN.x + 14}" y="${pN.y + 4}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)">${N}</text>\n` +
`  ${pills.join('\n  ')}\n` +
`</svg>\n</div>\n\n`;
},
buildThalesPapillonSvg({
O = "O", A = "A", B = "B", C = "C", D = "D",
sec1 = "AB",
sec2 = "CD",
par1 = "AC",
par2 = "BD",
lengths = {},
unit = "cm"
}) {
const w = 290;
const h = 185;
const uSuffix = unit ? ` ${unit}` : '';
const pO = { x: 145, y: 95 };
let pTopLeft, pTopRight, pBottomLeft, pBottomRight;
let labelTopLeft, labelTopRight, labelBottomLeft, labelBottomRight;
if (par1 === 'AC' && par2 === 'BD') {
pTopLeft = { x: 65, y: 32 };
pTopRight = { x: 225, y: 32 };
pBottomLeft = { x: 65, y: 158 };
pBottomRight = { x: 225, y: 158 };
labelTopLeft = A;
labelTopRight = C;
labelBottomLeft = D;
labelBottomRight = B;
} else {
pTopLeft = { x: 65, y: 32 };
pTopRight = { x: 225, y: 32 };
pBottomLeft = { x: 65, y: 158 };
pBottomRight = { x: 225, y: 158 };
labelTopLeft = A;
labelTopRight = D;
labelBottomLeft = C;
labelBottomRight = B;
}
const fmt = (v) => {
if (v === null || v === undefined) return null;
if (v === '?' || v === '? cm' || v === 'x') return String(v);
return `${v}${uSuffix}`;
};
const isUnk = (v) => v === '?' || v === '? cm' || v === 'x';
const pills = [];
if (lengths.OA !== undefined && lengths.OA !== null) {
pills.push(this.buildSvgPill(90, 56, fmt(lengths.OA), isUnk(lengths.OA)));
}
if (lengths.OB !== undefined && lengths.OB !== null) {
pills.push(this.buildSvgPill(195, 134, fmt(lengths.OB), isUnk(lengths.OB)));
}
if (lengths.OC !== undefined && lengths.OC !== null) {
const isTopC = (labelTopRight === C);
pills.push(this.buildSvgPill(isTopC ? 195 : 90, isTopC ? 56 : 134, fmt(lengths.OC), isUnk(lengths.OC)));
}
if (lengths.OD !== undefined && lengths.OD !== null) {
const isBottomD = (labelBottomLeft === D);
pills.push(this.buildSvgPill(isBottomD ? 90 : 195, isBottomD ? 134 : 56, fmt(lengths.OD), isUnk(lengths.OD)));
}
if (lengths[par1] !== undefined && lengths[par1] !== null) {
pills.push(this.buildSvgPill(145, 18, fmt(lengths[par1]), isUnk(lengths[par1])));
}
if (lengths[par2] !== undefined && lengths[par2] !== null) {
pills.push(this.buildSvgPill(145, 172, fmt(lengths[par2]), isUnk(lengths[par2])));
}
const nom = k => [...k].map(l => ({ O, A, B, C, D })[l]).join('');
const dit = Object.keys(lengths).filter(k => lengths[k] !== undefined && lengths[k] !== null).map(k => `${nom(k)} ${String(lengths[k]).startsWith('?') ? 'à trouver' : `= ${fmt(lengths[k]).replace('.', ',')}`}`).join(' ; ');
const desc = `Les segments [${A}${B}] et [${C}${D}] se coupent en ${O}. Les segments [${labelTopLeft}${labelTopRight}] et [${labelBottomRight}${labelBottomLeft}] sont tracés.${dit ? ` Longueurs écrites : ${dit}.` : ''}`;
return `<div class="geo-figure-wrapper" style="text-align:center; margin:12px 0;">\n` +
`<svg class="geo-svg-figure" role="img" aria-label="${desc}" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="max-width:280px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg">\n` +
`  <line x1="${pTopLeft.x}" y1="${pTopLeft.y}" x2="${pBottomRight.x}" y2="${pBottomRight.y}" stroke="var(--text-main, #334155)" stroke-width="1.8" />\n` +
`  <line x1="${pTopRight.x}" y1="${pTopRight.y}" x2="${pBottomLeft.x}" y2="${pBottomLeft.y}" stroke="var(--text-main, #334155)" stroke-width="1.8" />\n` +
`  <line x1="${pTopLeft.x}" y1="${pTopLeft.y}" x2="${pTopRight.x}" y2="${pTopRight.y}" stroke="var(--primary, #2563eb)" stroke-width="2.2" stroke-linecap="round" />\n` +
`  <line x1="${pBottomLeft.x}" y1="${pBottomLeft.y}" x2="${pBottomRight.x}" y2="${pBottomRight.y}" stroke="var(--primary, #2563eb)" stroke-width="2.2" stroke-linecap="round" />\n` +
`  <circle cx="${pO.x}" cy="${pO.y}" r="3" fill="var(--primary, #2563eb)" />\n` +
`  <circle cx="${pTopLeft.x}" cy="${pTopLeft.y}" r="3" fill="var(--primary, #2563eb)" />\n` +
`  <circle cx="${pTopRight.x}" cy="${pTopRight.y}" r="3" fill="var(--primary, #2563eb)" />\n` +
`  <circle cx="${pBottomLeft.x}" cy="${pBottomLeft.y}" r="3" fill="var(--primary, #2563eb)" />\n` +
`  <circle cx="${pBottomRight.x}" cy="${pBottomRight.y}" r="3" fill="var(--primary, #2563eb)" />\n` +
`  <text x="${pO.x}" y="${pO.y + 18}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)">${O}</text>\n` +
`  <text x="${pTopLeft.x - 12}" y="${pTopLeft.y - 4}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)">${labelTopLeft}</text>\n` +
`  <text x="${pTopRight.x + 12}" y="${pTopRight.y - 4}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)">${labelTopRight}</text>\n` +
`  <text x="${pBottomLeft.x - 12}" y="${pBottomLeft.y + 12}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)">${labelBottomLeft}</text>\n` +
`  <text x="${pBottomRight.x + 12}" y="${pBottomRight.y + 12}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)">${labelBottomRight}</text>\n` +
`  ${pills.join('\n  ')}\n` +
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
generateG1(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const f = (x) => this._h3b_f(x), ft = (x) => this._h3b_ft(x);
const H2T = "Rappel (théorème de Thalès) : si $M \\in (AB)$, $N \\in (AC)$ et $(MN) \\parallel (BC)$, alors $\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC}$ (les côtés du petit triangle sont proportionnels à ceux du grand).";
const H2Tg = "Rappel (théorème de Thalès) : lorsque deux droites sécantes sont coupées par deux droites parallèles, les deux triangles obtenus ont des côtés proportionnels : chaque côté du petit triangle divisé par le côté correspondant du grand donne le même quotient.";
const H2R = "Rappel : si $\\frac{AM}{AB} = \\frac{AN}{AC}$ et si les points $A, M, B$ et $A, N, C$ sont alignés dans le même ordre, alors $(MN) \\parallel (BC)$ (réciproque du théorème de Thalès). Si les quotients sont différents, les droites ne sont pas parallèles.";
const H2Pap = "Rappel (Thalès, configuration « papillon ») : si les droites $(AB)$ et $(CD)$ se coupent en $O$ et si $(AC) \\parallel (BD)$, alors $\\frac{OA}{OB} = \\frac{OC}{OD} = \\frac{AC}{BD}$.";
const legacyH1 = [
[/calcul de AC/, "Écris l'égalité des rapports de Thalès en partant du sommet commun $A$, puis utilise le produit en croix pour isoler $AC$."],
[/calcul de AN/, "Écris l'égalité des rapports de Thalès en partant du sommet commun $A$, puis utilise le produit en croix pour isoler $AN$."],
[/base BC/, "Choisis l'égalité de rapports qui contient la longueur cherchée $BC$ et deux longueurs connues, puis fais un produit en croix."],
[/préalable de longueur/, "Commence par calculer la longueur totale $AB$ à partir de $AM$ et $MB$, puis compare les quotients $\\frac{AM}{AB}$ et $\\frac{AN}{AC}$."],
[/(Réciproque|Contraposée).*papillon/, "Calcule séparément les quotients $\\frac{OA}{OB}$ et $\\frac{OC}{OD}$ (en écriture décimale ou en fractions simplifiées), puis compare-les."],
[/(Réciproque|Contraposée)/, "Calcule séparément les quotients $\\frac{AM}{AB}$ et $\\frac{AN}{AC}$ (en écriture décimale ou en fractions simplifiées), puis compare-les."],
[/longueur totale/, "Commence par calculer la longueur totale $AB$ à partir de $AM$ et $MB$, puis écris l'égalité des rapports de Thalès."]
];
const legacy = () => {
let q;
for (let i = 0; i < 12; i++) { q = this._h3b_legacyG1(t); if (t !== 3 || q.type !== 'mcq') break; }
this._h3b_fixLegacy(q, /papillon/.test(q.title) ? H2Pap : (/Réciproque|Contraposée/.test(q.title) ? H2R : H2T), legacyH1);
if (/soustraction préalable/.test(q.title)) q.title = 'Thalès direct : calcul de MN';
if (/inconnue/.test(q.title)) q.hint2 = "Rappel : produit en croix, si $\\frac{a}{b} = \\frac{c}{d}$ alors $a \\times d = b \\times c$ ; on développe puis on regroupe les termes en $x$ dans un même membre.";
if (/(Réciproque|Contraposée) du théorème/.test(q.title)) return paral();
if (/Réciproque|Contraposée/.test(q.title)) q.title ='Les droites sont-elles parallèles ?' + (/papillon/.test(q.title) ? ' (configuration papillon)' : (/préalable/.test(q.title) ? ' (calcul préalable)' : ''));
return q;
};
const L3 = () => this.randChoice([['A', 'B', 'C', 'M', 'N'], ['S', 'T', 'U', 'E', 'F'], ['O', 'P', 'R', 'K', 'L'], ['A', 'D', 'E', 'G', 'H']]);
const lettres = n => this.shuffle('ABCDEFGHKLMNPRSTUV'.split('')).slice(0, n);
const rapports = () => {
const [A, B, C, M, N] = lettres(5);
const fr = (a, b) => `\\frac{${a}}{${b}}`;
if (this.randInt(0, 1)) {
const P = [[A + M, A + B], [A + N, A + C], [M + N, B + C]];
const g = this.randInt(0, 2), a = this.randChoice([0, 1, 2].filter(i => i !== g)), o = 3 - g - a;
const [nu, de] = P[a]; const tf = (x, y) => `$${fr(x, y)}$`;
const third = a === 2 ? tf(nu, P[o][1]) : tf(nu, a === 0 ? M + B : N + C);
return this._h3b_mk({
title: "Écrire l'égalité de Thalès (triangles emboîtés)", type: 'mcq',
statement: `${this.buildThalesEmboiteSvg({ A, B, C, M, N, lengths: {} })}Les points $${M}$ et $${N}$ appartiennent respectivement aux segments $[${A}${B}]$ et $[${A}${C}]$, et $(${M}${N}) \\parallel (${B}${C})$.\n**D'après le théorème de Thalès, quel quotient est égal à $${fr(...P[g])}$ ?**`,
options: [tf(nu, de), tf(de, nu), tf(nu, P[g][1]), third],
hint1: `Les numérateurs sont les côtés du petit triangle $${A}${M}${N}$ ; les dénominateurs sont les côtés correspondants du grand triangle $${A}${B}${C}$.`,
hint2: H2Tg,
solution: `Les triangles $${A}${M}${N}$ et $${A}${B}${C}$ ont des côtés proportionnels :\n$$${fr(A + M, A + B)} = ${fr(A + N, A + C)} = ${fr(M + N, B + C)}$$\nDonc $${fr(...P[g])} = ${fr(nu, de)}$ (on garde le même ordre : petit triangle au numérateur, grand triangle au dénominateur).`,
_v: { k: 'G1.rapEmb1', A, B, C, M, N, a }
});
}
const good = `$${fr(A + M, A + B)} = ${fr(A + N, A + C)} = ${fr(M + N, B + C)}$`;
return this._h3b_mk({
title: "Écrire l'égalité de Thalès (triangles emboîtés)", type: 'mcq',
statement: `${this.buildThalesEmboiteSvg({ A, B, C, M, N, lengths: {} })}Les points $${M}$ et $${N}$ appartiennent respectivement aux segments $[${A}${B}]$ et $[${A}${C}]$, et $(${M}${N}) \\parallel (${B}${C})$.\n**Quelle égalité découle du théorème de Thalès ?**`,
options: [good, `$${fr(A + M, M + B)} = ${fr(A + N, N + C)} = ${fr(M + N, B + C)}$`, `$${fr(A + M, A + B)} = ${fr(A + C, A + N)} = ${fr(M + N, B + C)}$`, `$${fr(A + B, A + M)} = ${fr(A + N, A + C)} = ${fr(B + C, M + N)}$`],
hint1: `Les numérateurs sont les côtés du petit triangle $${A}${M}${N}$ ; les dénominateurs sont les côtés correspondants du grand triangle $${A}${B}${C}$, dans le même ordre.`,
hint2: H2Tg,
solution: `Le petit triangle $${A}${M}${N}$ et le grand triangle $${A}${B}${C}$ ont des côtés proportionnels. On écrit chaque côté du petit triangle sur le côté qui lui correspond dans le grand :\n$$${fr(A + M, A + B)} = ${fr(A + N, A + C)} = ${fr(M + N, B + C)}$$\nAttention : $${fr(A + M, M + B)}$ compare deux morceaux du même côté, ce n'est pas un rapport de Thalès.`,
_v: { k: 'G1.rapEmb', A, B, C, M, N }
});
};
const rapPap = () => {
const fr = (a, b) => `\\frac{${a}}{${b}}`;
const [O, A, B, C, D] = this.randInt(0, 2) ? lettres(5) : ['O', 'A', 'B', 'C', 'D'];
const good = `$${fr(O + A, O + B)} = ${fr(O + C, O + D)} = ${fr(A + C, B + D)}$`;
return this._h3b_mk({
title: "Écrire l'égalité de Thalès (configuration papillon)", type: 'mcq',
statement: `${this.buildThalesPapillonSvg({ O, A, B, C, D, lengths: {} })}Les droites $(${A}${B})$ et $(${C}${D})$ sont sécantes en $${O}$, et $(${A}${C}) \\parallel (${B}${D})$.\n**Quelle égalité découle du théorème de Thalès ?**`,
options: [good, `$${fr(O + A, O + D)} = ${fr(O + C, O + B)} = ${fr(A + C, B + D)}$`, `$${fr(O + A, A + B)} = ${fr(O + C, C + D)} = ${fr(A + C, B + D)}$`, `$${fr(O + A, O + B)} = ${fr(O + D, O + C)} = ${fr(A + C, B + D)}$`],
hint1: `Le triangle $${O}${A}${C}$ est associé au triangle $${O}${B}${D}$ : $${A}$ correspond à $${B}$ (même droite), $${C}$ correspond à $${D}$.`,
hint2: "Rappel : en configuration « papillon », les deux triangles opposés par le sommet commun ont des côtés proportionnels ; on associe deux points situés sur une même droite passant par le sommet commun.",
solution: `Les triangles $${O}${A}${C}$ et $${O}${B}${D}$ ont leurs côtés proportionnels. On associe $${A}$ et $${B}$ (sur la droite $(${A}${B})$), $${C}$ et $${D}$ (sur la droite $(${C}${D})$) :\n$$${fr(O + A, O + B)} = ${fr(O + C, O + D)} = ${fr(A + C, B + D)}$$`,
_v: { k: 'G1.rapPap', O, A, B, C, D }
});
};
const paral = () => {
const pap = this.randInt(0, 1) === 1, yes = this.randInt(0, 1) === 1;
const [p, q] = this.randChoice([[1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [3, 7], [5, 8]]);
const [u1, u2] = this.shuffle([0.5, 1, 1.2, 1.5, 2, 2.5, 3]).slice(0, 2);
const a1 = +(p * u1).toFixed(2), b1 = +(q * u1).toFixed(2), b2 = +(q * u2).toFixed(2);
let a2 = +(p * u2).toFixed(2);
if (!yes) { a2 = +(a2 + this.randChoice([-0.5, 0.5, 1])).toFixed(2); if (a2 <= 0 || (!pap && a2 >= b2) || Math.abs(a1 * b2 - a2 * b1) < 1e-9) return paral(); }
const [S, X, Y, Z, W] = lettres(5);
const [nX, nY, nZ, nW] = [S + X, S + Y, S + Z, S + W];
const fig = pap ? this.buildThalesPapillonSvg({ O: S, A: X, B: Y, C: Z, D: W, lengths: { OA: ft(a1), OB: ft(b1), OC: ft(a2), OD: ft(b2) } })
: this.buildThalesEmboiteSvg({ A: S, M: X, B: Y, N: Z, C: W, lengths: { AM: ft(a1), AB: ft(b1), AN: ft(a2), AC: ft(b2) } });
const d1 = `(${X}${Z})`, d2 = `(${Y}${W})`;
const ordre = pap ? `$${X}, ${S}, ${Y}$ d'une part et $${Z}, ${S}, ${W}$ d'autre part` : `$${S}, ${X}, ${Y}$ d'une part et $${S}, ${Z}, ${W}$ d'autre part`;
const OUI = `Oui : ${d1} et ${d2} sont parallèles (réciproque du théorème de Thalès)`, NON = `Non : ${d1} et ${d2} ne sont pas parallèles (contraposée du théorème de Thalès)`;
const c1 = a1 * b2, c2 = b1 * a2;
return this._h3b_mk({
title: `Les droites sont-elles parallèles ?${pap ? ' (configuration papillon)' : ''}`, type: 'mcq',
statement: `${fig}Les points ${ordre} sont alignés dans cet ordre. On donne $${nX} = ${f(a1)}\\text{ cm}$, $${nY} = ${f(b1)}\\text{ cm}$, $${nZ} = ${f(a2)}\\text{ cm}$ et $${nW} = ${f(b2)}\\text{ cm}$.\n**Les droites $${d1}$ et $${d2}$ sont-elles parallèles ?**`,
options: yes ? [OUI, `Oui : ${d1} et ${d2} sont parallèles (théorème de Thalès)`, NON, 'On ne peut pas conclure sans mesurer des angles']
: [NON, OUI, `Oui : ${d1} et ${d2} sont parallèles (théorème de Thalès)`, 'On ne peut pas conclure sans mesurer des angles'],
hint1: `Calcule séparément $\\frac{${nX}}{${nY}}$ et $\\frac{${nZ}}{${nW}}$ (ou compare les produits en croix), puis compare.`,
hint2: `Rappel : si $\\frac{${nX}}{${nY}} = \\frac{${nZ}}{${nW}}$ et si les points ${ordre} sont alignés dans le même ordre, alors ${d1} et ${d2} sont parallèles (réciproque du théorème de Thalès). Si les quotients sont différents, les droites ne sont pas parallèles.`,
solution: `Produits en croix : $${f(a1)} \\times ${f(b2)} = ${f(c1, 4)}$ et $${f(b1)} \\times ${f(a2)} = ${f(c2, 4)}$.\n${yes ? `Les produits en croix sont égaux, donc $\\frac{${nX}}{${nY}} = \\frac{${nZ}}{${nW}}$ (les deux valent $${f(p / q, 4)}${Math.abs(p / q - +(p / q).toFixed(4)) > 1e-9 ? '\\ldots' : ''}$). De plus, les points ${ordre} sont alignés dans le même ordre. D'après la **réciproque du théorème de Thalès**, les droites $${d1}$ et $${d2}$ sont **parallèles**.` : `Les produits en croix sont différents, donc $\\frac{${nX}}{${nY}} \\neq \\frac{${nZ}}{${nW}}$. Si les droites étaient parallèles, ces quotients seraient égaux d'après le théorème de Thalès : d'après sa **contraposée**, les droites $${d1}$ et $${d2}$ **ne sont pas parallèles**.`}\nLe théorème de Thalès (sens direct) ne permet pas de démontrer un parallélisme : il suppose les droites parallèles.`,
_v: { k: 'G1.paral', X, Y, Z, W, a1, b1, a2, b2 }
});
};
const coefK = () => {
const { p, q } = this.randChoice([[1, 2], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [3, 10], [7, 10]].map(x => ({ p: x[0], q: x[1] })));
const u = this.randChoice([1, 2, 3, 1.5]); const AM = +(p * u).toFixed(2), AB = +(q * u).toFixed(2);
const k = p / q;
return this._h3b_mk({
title: 'Coefficient de réduction dans une configuration de Thalès',
statement: `${this.buildThalesEmboiteSvg({ lengths: { AM: ft(AM), AB: ft(AB) } })}Dans le triangle $ABC$, $M \\in [AB]$, $N \\in [AC]$ et $(MN) \\parallel (BC)$. On donne $AM = ${f(AM)}\\text{ cm}$ et $AB = ${f(AB)}\\text{ cm}$.\nLe triangle $AMN$ est une réduction du triangle $ABC$.\n**Quel est le coefficient de réduction (écriture décimale) ?**`,
answer: this._h3b_num(k, 4),
hint1: "Le coefficient de réduction est le quotient d'une longueur du petit triangle par la longueur correspondante du grand triangle.",
hint2: H2T,
solution: `D'après le théorème de Thalès, les longueurs du triangle $AMN$ sont proportionnelles à celles du triangle $ABC$. Le coefficient de réduction est :\n$$k = \\frac{AM}{AB} = \\frac{${f(AM)}}{${f(AB)}} = ${f(k)}$$\nLes longueurs du triangle $AMN$ s'obtiennent en multipliant celles de $ABC$ par $${f(k)}$.`,
_v: { k: 'G1.coefK', AM, AB }
});
};
const NC = () => {
const { p, q } = this._h3b_thRatio(); const u = this.randInt(1, 3), w = this.randInt(2, 6);
const AM = p * u, AB = q * u, AC = q * w, AN = p * w, nc = AC - AN;
return this._h3b_mk({
title: 'Thalès puis soustraction : calcul de NC',
statement: `${this.buildThalesEmboiteSvg({ lengths: { AM, AB, AC, NC: '?' } })}Dans le triangle $ABC$, $M \\in [AB]$, $N \\in [AC]$ et $(MN) \\parallel (BC)$. On donne $AM = ${AM}\\text{ cm}$, $AB = ${AB}\\text{ cm}$ et $AC = ${AC}\\text{ cm}$.\n**Calculer la longueur $NC$ en cm.**`,
answer: String(nc),
hint1: "Le théorème de Thalès donne d'abord $AN$ ; comme $N$ est sur le segment $[AC]$, tu obtiens ensuite $NC$ par une soustraction.",
hint2: H2T,
solution: `Étape 1 : les droites $(MN)$ et $(BC)$ sont parallèles, donc d'après le théorème de Thalès : $\\frac{AM}{AB} = \\frac{AN}{AC}$, soit $\\frac{${AM}}{${AB}} = \\frac{AN}{${AC}}$.\n$$AN = \\frac{${AM} \\times ${AC}}{${AB}} = ${AN}$$\nÉtape 2 : $N \\in [AC]$, donc $NC = AC - AN = ${AC} - ${AN} = ${nc}$.\nConclusion : $NC = ${nc}\\text{ cm}$.`,
_v: { k: 'G1.NC', AM, AB, AC }
});
};
const ombre = () => {
const b = this.randChoice([1, 1.2, 1.5, 2]); const s = this.randChoice([0.8, 1.2, 1.5, 2, 2.5, 3]);
const k = this.randChoice([4, 5, 6, 8, 10, 12]); const S = +(s * k).toFixed(2); const h = +(b * k).toFixed(2);
const [obj, de] = this.randChoice(h > 10 ? [['un arbre', "de l'arbre"], ['un immeuble', "de l'immeuble"], ['un clocher', 'du clocher']] : [['un arbre', "de l'arbre"], ['un lampadaire', 'du lampadaire'], ['un mât', 'du mât']]);
return this._h3b_mk({
title: "Problème : mesurer une hauteur grâce à l'ombre",
statement: `Au même instant, un bâton vertical de $${f(b)}\\text{ m}$ a une ombre de $${f(s)}\\text{ m}$, et ${obj} vertical a une ombre de $${f(S)}\\text{ m}$. Le sol est horizontal et les rayons du soleil sont parallèles : on admet que la hauteur d'un objet vertical est proportionnelle à la longueur de son ombre (configuration de Thalès).\n**Quelle est la hauteur ${de}, en m ?**`,
answer: this._h3b_num(h, 2),
hint1: "Les deux triangles (objet, ombre, rayon) forment une configuration de Thalès : la hauteur est proportionnelle à la longueur de l'ombre.",
hint2: H2Tg,
solution: `Les rayons sont parallèles et les objets sont verticaux : d'après le théorème de Thalès, les longueurs sont proportionnelles :\n$$\\frac{h}{${f(b)}} = \\frac{${f(S)}}{${f(s)}}$$\n$$h = \\frac{${f(b)} \\times ${f(S)}}{${f(s)}} = ${f(h)}$$\nLa hauteur ${de} est $${f(h)}\\text{ m}$.`,
_v: { k: 'G1.ombre', b, s, S }
});
};
const ANpar = () => {
const { p, q } = this._h3b_thRatio(); const u = this.randChoice([1, 1.5, 2, 3]), w = this.randChoice([2, 3, 4, 5, 2.5]);
const AM = +(p * u).toFixed(2), AB = +(q * u).toFixed(2), AC = +(q * w).toFixed(2), AN = +(p * w).toFixed(2);
return this._h3b_mk({
title: 'Réciproque de Thalès : trouver la bonne position',
statement: `${this.buildThalesEmboiteSvg({ lengths: { AM: ft(AM), AB: ft(AB), AC: ft(AC), AN: '?' } })}Les points $A, M, B$ d'une part et $A, N, C$ d'autre part sont alignés dans cet ordre. On donne $AM = ${f(AM)}\\text{ cm}$, $AB = ${f(AB)}\\text{ cm}$ et $AC = ${f(AC)}\\text{ cm}$.\n**Quelle doit être la longueur $AN$, en cm, pour que les droites $(MN)$ et $(BC)$ soient parallèles ?**`,
answer: this._h3b_num(AN, 2),
hint1: "Les droites seront parallèles si le quotient $\\frac{AN}{AC}$ est égal au quotient $\\frac{AM}{AB}$ : écris cette égalité et fais un produit en croix.",
hint2: H2R,
solution: `D'après la réciproque du théorème de Thalès (points alignés dans le même ordre), $(MN) \\parallel (BC)$ dès que $\\frac{AN}{AC} = \\frac{AM}{AB}$.\n$$\\frac{AN}{${f(AC)}} = \\frac{${f(AM)}}{${f(AB)}} \\quad \\text{donc} \\quad AN = \\frac{${f(AM)} \\times ${f(AC)}}{${f(AB)}} = ${f(AN)}$$\nIl faut $AN = ${f(AN)}\\text{ cm}$.`,
_v: { k: 'G1.ANpar', AM, AB, AC }
});
};
const papSub = () => {
const { p, q } = this._h3b_thRatio(); const u = this.randInt(1, 4), w = this.randInt(1, 4);
const OA = p * u, OB = q * u, OC = p * w, OD = q * w, AB = OA + OB;
return this._h3b_mk({
title: 'Thalès papillon avec calcul préalable',
statement: `${this.buildThalesPapillonSvg({ lengths: { OA, OC, OD: '?' } })}Les droites $(AB)$ et $(CD)$ sont sécantes en $O$, et $(AC) \\parallel (BD)$. On donne $AB = ${AB}\\text{ cm}$, $OA = ${OA}\\text{ cm}$ et $OC = ${OC}\\text{ cm}$.\n**Calculer la longueur $OD$ en cm.**`,
answer: String(OD),
hint1: "Le point $O$ est entre $A$ et $B$ : calcule d'abord $OB$ à partir de $AB$ et $OA$, puis écris l'égalité des rapports.",
hint2: H2Pap,
solution: `Étape 1 : $O \\in [AB]$, donc $OB = AB - OA = ${AB} - ${OA} = ${OB}\\text{ cm}$.\nÉtape 2 : $(AC) \\parallel (BD)$, donc d'après le théorème de Thalès : $\\frac{OA}{OB} = \\frac{OC}{OD}$, soit $\\frac{${OA}}{${OB}} = \\frac{${OC}}{OD}$.\n$$OD = \\frac{${OB} \\times ${OC}}{${OA}} = ${OD}$$\nConclusion : $OD = ${OD}\\text{ cm}$.`,
_v: { k: 'G1.papSub', AB, OA, OC }
});
};
const perimK = () => {
const { p, q } = this._h3b_thRatio(); const u = this.randInt(1, 6);
const big = q * u, small = p * u; const PABC = q * this.randInt(2 * u + 1, 2 * u + 9);
const PAMN = p * PABC / q;
const onAC = this.randInt(0, 1) === 1, inv = this.randInt(0, 1) === 1;
const S = onAC ? 'AN' : 'AM', L = onAC ? 'AC' : 'AB';
const lengths = onAC ? { AN: small, AC: big } : { AM: small, AB: big };
const known = inv ? `le périmètre du triangle $AMN$ vaut $${f(PAMN)}\\text{ cm}$` : `le périmètre du triangle $ABC$ vaut $${PABC}\\text{ cm}$`;
const ask = inv ? 'ABC' : 'AMN';
const res = inv ? PABC : PAMN;
const calc = inv
? `$$\\mathcal{P}_{ABC} = ${f(PAMN)} \\div \\frac{${small}}{${big}} = ${f(PAMN)} \\times \\frac{${big}}{${small}} = ${f(PABC)}$$`
: `$$\\mathcal{P}_{AMN} = \\frac{${small}}{${big}} \\times ${PABC} = ${f(PAMN)}$$`;
return this._h3b_mk({
title: 'Thalès et périmètres',
statement: `${this.buildThalesEmboiteSvg({ lengths })}Dans le triangle $ABC$, $M \\in [AB]$, $N \\in [AC]$ et $(MN) \\parallel (BC)$. On donne $${S} = ${small}\\text{ cm}$, $${L} = ${big}\\text{ cm}$, et ${known}.\n**Calculer le périmètre du triangle $${ask}$, en cm.**`,
answer: this._h3b_num(res, 4),
hint1: inv
? "Les côtés de $AMN$ sont ceux de $ABC$ multipliés par un même coefficient : par quoi faut-il diviser le périmètre de $AMN$ pour retrouver celui de $ABC$ ?"
: "Chaque côté du triangle $AMN$ s'obtient en multipliant le côté correspondant de $ABC$ par le même coefficient : que devient alors la somme des côtés ?",
hint2: H2T,
solution: `D'après le théorème de Thalès, $\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC} = \\frac{${small}}{${big}}$.\nLes trois côtés de $AMN$ sont ceux de $ABC$ multipliés par $\\frac{${small}}{${big}}$, donc le périmètre aussi :\n${calc}\nLe périmètre du triangle $${ask}$ est $${f(res)}\\text{ cm}$.`,
_v: inv ? { k: 'G1.perimInv', AM: small, AB: big, P: PAMN } : { k: 'G1.perimK', AM: small, AB: big, P: PABC }
});
};
const riviere = () => {
const OA = this.randChoice([3, 4, 5, 6, 8]); const OB = this.randChoice([12, 15, 18, 20, 24, 30]); const AC = this.randChoice([2, 2.5, 3, 4, 5]);
const BD = AC * OB / OA;
if (this._h3b_edge(BD, 1)) return riviere();
return this._h3b_mk({
title: "Problème type brevet : largeur d'une rivière",
statement: `${this.buildThalesPapillonSvg({ lengths: { OA, OB, AC: ft(AC), BD: '?' }, unit: 'm' })}Nora veut mesurer la largeur $BD$ d'une rivière sans la traverser. Le point $B$ est sur sa rive et $D$, juste en face, est sur l'autre rive. Elle plante des piquets $A$, $C$ et $O$ sur sa rive, de sorte que les points $A, O, B$ soient alignés, ainsi que $C, O, D$, et que $(AC) \\parallel (BD)$. Elle mesure $OA = ${OA}\\text{ m}$, $OB = ${OB}\\text{ m}$ et $AC = ${f(AC)}\\text{ m}$.\n**Calculer la largeur $BD$ de la rivière, en m, arrondie au dixième si nécessaire.**`,
answer: this._h3b_num(BD, 1),
hint1: "Repère la configuration papillon de centre $O$ : quels triangles sont associés ? Écris l'égalité des rapports qui contient $BD$.",
hint2: H2Pap,
solution: `Les droites $(AB)$ et $(CD)$ sont sécantes en $O$ et $(AC) \\parallel (BD)$. D'après le théorème de Thalès :\n$$\\frac{OA}{OB} = \\frac{AC}{BD} \\quad \\text{soit} \\quad \\frac{${OA}}{${OB}} = \\frac{${f(AC)}}{BD}$$\n$$BD = \\frac{${OB} \\times ${f(AC)}}{${OA}} ${Math.abs(BD - +BD.toFixed(1)) < 1e-9 ? '=' : '\\approx'} ${f(+BD.toFixed(1))}$$\nLa rivière mesure ${Math.abs(BD - +BD.toFixed(1)) < 1e-9 ? '' : 'environ '}$${f(+BD.toFixed(1))}\\text{ m}$ de large.`,
_v: { k: 'G1.riviere', OA, OB, AC }
});
};
const pythThales = () => {
const tr = this.randChoice([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20]]);
const AB = tr[0], AC = tr[1], BC = tr[2]; const am = this.randInt(1, AB - 1);
const MN = am * BC / AB;
if (this._h3b_edge(MN, 1)) return pythThales();
return this._h3b_mk({
title: 'Problème type brevet : Pythagore puis Thalès',
statement: `${this.buildThalesEmboiteSvg({ lengths: { AB, AC, AM: am, MN: '?' } })}Le triangle $ABC$ est rectangle en $A$ avec $AB = ${AB}\\text{ cm}$ et $AC = ${AC}\\text{ cm}$. Le point $M \\in [AB]$ vérifie $AM = ${am}\\text{ cm}$ ; la parallèle à $(BC)$ passant par $M$ coupe $[AC]$ en $N$.\n**Calculer $MN$, en cm, arrondi au dixième si nécessaire.**`,
answer: this._h3b_num(MN, 1),
hint1: "Il faut d'abord la longueur $BC$ (triangle rectangle en $A$), puis le théorème de Thalès avec le rapport $\\frac{AM}{AB}$.",
hint2: "Rappels : théorème de Pythagore pour $BC$, puis " + H2T.replace('Rappel (théorème de Thalès) : ', ''),
solution: `Étape 1 : $ABC$ est rectangle en $A$ ; d'après le théorème de Pythagore, $BC^2 = ${AB}^2 + ${AC}^2 = ${AB * AB} + ${AC * AC} = ${BC * BC}$, donc $BC = ${BC}\\text{ cm}$.\nÉtape 2 : $(MN) \\parallel (BC)$, donc d'après le théorème de Thalès $\\frac{AM}{AB} = \\frac{MN}{BC}$ :\n$$MN = \\frac{${am} \\times ${BC}}{${AB}} ${Math.abs(MN - +MN.toFixed(1)) < 1e-9 ? '=' : '\\approx'} ${f(+MN.toFixed(1))}$$\nConclusion : $MN ${Math.abs(MN - +MN.toFixed(1)) < 1e-9 ? '=' : '\\approx'} ${f(+MN.toFixed(1))}\\text{ cm}$.`,
_v: { k: 'G1.pythThales', AB, AC, AM: am }
});
};
const recipCalc = () => {
const { p, q } = this._h3b_thRatio();
let u, w, c;
do { u = this.randInt(1, 6); w = this.randInt(1, 6); c = this.randInt(2, 9); } while (u === w && this.randInt(0, 2) > 0 || c >= u + w || c <= Math.abs(u - w));
const AM = p * u, MB = (q - p) * u, AN = p * w, NC = (q - p) * w, BC = q * c;
const MN = p * BC / q;
const inv = this.randInt(0, 1) === 1;
const lengths = inv ? { AM, MB, AN, NC, BC: '?', MN } : { AM, MB, AN, NC, BC, MN: '?' };
const step2 = inv
? `2. D'après le théorème de Thalès : $\\frac{MN}{BC} = \\frac{${p}}{${q}}$, donc $BC = \\frac{${q} \\times ${f(MN)}}{${p}} = ${f(BC)}$.\nConclusion : $BC = ${f(BC)}\\text{ cm}$.`
: `2. D'après le théorème de Thalès : $\\frac{MN}{BC} = \\frac{${p}}{${q}}$, donc $MN = \\frac{${p} \\times ${BC}}{${q}} = ${f(MN)}$.\nConclusion : $MN = ${f(MN)}\\text{ cm}$.`;
return this._h3b_mk({
title: 'Problème type brevet : réciproque puis calcul',
statement: `${this.buildThalesEmboiteSvg({ lengths })}Les points $A, M, B$ d'une part et $A, N, C$ d'autre part sont alignés dans cet ordre. On donne $AM = ${AM}\\text{ cm}$, $MB = ${MB}\\text{ cm}$, $AN = ${AN}\\text{ cm}$, $NC = ${NC}\\text{ cm}$ et ${inv ? `$MN = ${f(MN)}\\text{ cm}$` : `$BC = ${BC}\\text{ cm}$`}.\n**Calculer $${inv ? 'BC' : 'MN'}$, en cm.**`,
answer: this._h3b_num(inv ? BC : MN, 4),
hint1: `Calcule $AB$ et $AC$, compare $\\frac{AM}{AB}$ et $\\frac{AN}{AC}$ (réciproque), puis utilise le théorème de Thalès pour $${inv ? 'BC' : 'MN'}$.`,
hint2: H2R,
solution: `1. $AB = ${AM} + ${MB} = ${AM + MB}$ et $AC = ${AN} + ${NC} = ${AN + NC}$.\n$\\frac{AM}{AB} = \\frac{${AM}}{${AM + MB}} = \\frac{${p}}{${q}}$ et $\\frac{AN}{AC} = \\frac{${AN}}{${AN + NC}} = \\frac{${p}}{${q}}$ : les quotients sont égaux et les points sont alignés dans le même ordre, donc d'après la réciproque du théorème de Thalès, $(MN) \\parallel (BC)$.\n${step2}`,
_v: inv ? { k: 'G1.recipCalcInv', AM, MB, MN } : { k: 'G1.recipCalc', AM, MB, BC }
});
};
const aireK = () => {
const { p, q } = this.randChoice([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5]].map(x => ({ p: x[0], q: x[1] })));
const u = this.randInt(1, 3); const AM = p * u, AB = q * u; const S = q * q * this.randInt(1, 6);
const s = p * p * S / (q * q);
return this._h3b_mk({
title: 'Problème type brevet : Thalès et aires',
statement: `${this.buildThalesEmboiteSvg({ lengths: { AM, AB } })}Dans le triangle $ABC$, $M \\in [AB]$, $N \\in [AC]$ et $(MN) \\parallel (BC)$. On donne $AM = ${AM}\\text{ cm}$ et $AB = ${AB}\\text{ cm}$. L'aire du triangle $ABC$ est $${S}\\text{ cm}^2$.\n**Calculer l'aire du triangle $AMN$, en $\\text{cm}^2$.**`,
answer: this._h3b_num(s, 4),
hint1: "Le triangle $AMN$ est une réduction de $ABC$ : trouve le coefficient $k$, puis souviens-toi de l'effet d'une réduction sur les aires.",
hint2: "Rappel : dans une réduction (ou un agrandissement) de rapport $k$, les longueurs sont multipliées par $k$ et les aires par $k^2$.",
solution: `Étape 1 : d'après le théorème de Thalès, $AMN$ est une réduction de $ABC$ de coefficient $k = \\frac{AM}{AB} = \\frac{${AM}}{${AB}} = \\frac{${p}}{${q}}$.\nÉtape 2 : les aires sont multipliées par $k^2 = \\frac{${p * p}}{${q * q}}$ :\n$$\\mathcal{A}_{AMN} = \\frac{${p * p}}{${q * q}} \\times ${S} = ${f(s)}$$\nL'aire du triangle $AMN$ est $${f(s)}\\text{ cm}^2$.`,
_v: { k: 'G1.aireK', AM, AB, S }
});
};
const fam = {
1: [[legacy, 1.5], rapports, coefK, rapPap],
2: [[legacy, 1.5], NC, ombre, perimK],
3: [legacy, ANpar, papSub, ombre, perimK],
4: [legacy, riviere, pythThales, recipCalc, aireK]
};
const q = this._h3b_pick(fam[t]);
q.chapterId = 'G1'; q.tier = t;
return q;
},
generateG2(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const f = (x, d = 2) => this._h3b_f(x, d), ft = (x) => this._h3b_ft(x);
const H2F = "Rappel : dans un triangle rectangle, pour un angle aigu : $\\cos = \\frac{\\text{côté adjacent}}{\\text{hypoténuse}}$, $\\sin = \\frac{\\text{côté opposé}}{\\text{hypoténuse}}$, $\\tan = \\frac{\\text{côté opposé}}{\\text{côté adjacent}}$.";
const legacy = () => {
const q = this._h3b_fixLegacy(this._h3b_legacyG2(t), t === 1
? "Rappel : l'hypoténuse est le côté opposé à l'angle droit ; pour un angle aigu, le côté adjacent est l'autre côté qui forme cet angle, le côté opposé est celui qui ne le touche pas."
: t === 3 ? "Rappel : connaissant le côté opposé et le côté adjacent à un angle, on utilise la tangente ; la touche $\\arctan$ (ou $\\tan^{-1}$) de la calculatrice donne l'angle." : H2F);
if (t === 4) q.hint2 = "Rappel : pour tout angle aigu $\\alpha$, $\\cos^2(\\alpha) + \\sin^2(\\alpha) = 1$, et le cosinus et le sinus d'un angle aigu sont positifs.";
return q;
};
const tri = () => { const V = this._h3b_names3(); return { R: V[0], A: V[1], T: V[2], V }; };
const rd = (x, d) => +x.toFixed(d);
const sinD = a => Math.sin(a * Math.PI / 180), cosD = a => Math.cos(a * Math.PI / 180), tanD = a => Math.tan(a * Math.PI / 180);
const idCote = () => {
const { R, A, T, V } = tri();
const role = this.randChoice(['opp', 'adj', 'hyp']);
const sides = { opp: `$[${R}${T}]$`, adj: `$[${R}${A}]$`, hyp: `$[${A}${T}]$` };
const nom = { opp: 'le côté opposé à', adj: 'le côté adjacent à', hyp: "l'hypoténuse du triangle, pour" }[role];
const fig = this._h3b_trigFig(V, A, {}, '', '', this.randInt(0, 3));
return this._h3b_mk({
title: 'Identifier côté opposé, côté adjacent, hypoténuse', type: 'mcq',
statement: `${fig}Le triangle $${R}${A}${T}$ est rectangle en $${R}$. On s'intéresse à l'angle $\\widehat{${R}${A}${T}}$ (marqué sur la figure).\n**Quel segment est ${role === 'hyp' ? "l'hypoténuse du triangle" : `${nom} l'angle $\\widehat{${R}${A}${T}}$`} ?**`,
options: [sides[role], ...['opp', 'adj', 'hyp'].filter(x => x !== role).map(x => sides[x]), `$[${R}${A}]$ ou $[${R}${T}]$, au choix`].slice(0, 4),
hint1: `Repère d'abord l'angle droit (en $${R}$), puis les deux côtés qui « forment » l'angle marqué en $${A}$.`,
hint2: "Rappel : l'hypoténuse est opposée à l'angle droit ; le côté adjacent à un angle aigu est le côté de l'angle droit qui touche cet angle ; le côté opposé est celui qui ne le touche pas.",
solution: `L'hypoténuse est le côté opposé à l'angle droit : $[${A}${T}]$.\nL'angle marqué est en $${A}$ : le côté de l'angle droit qui passe par $${A}$ est le côté adjacent, $[${R}${A}]$ ; l'autre, $[${R}${T}]$, est le côté opposé.\nLa réponse est donc ${sides[role]}.`,
_v: { k: 'G2.idCote', R, A, T, role }
});
};
const rapportVal = () => {
const { R, A, T, V } = tri();
const tr = this.randChoice([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [20, 21, 29], [12, 35, 37], [7, 24, 25]]);
const sw = Math.random() < 0.5; const adj = sw ? tr[0] : tr[1], opp = sw ? tr[1] : tr[0], hyp = tr[2];
const fn = this.randChoice(['cos', 'sin', 'tan']);
const num = fn === 'cos' ? adj : opp, den = fn === 'tan' ? adj : hyp;
const g = this.gcd(num, den);
const L = {}; L[R + A] = adj + ' cm'; L[R + T] = opp + ' cm'; L[A + T] = hyp + ' cm';
return this._h3b_mk({
title: `Calculer la valeur d'un ${fn === 'cos' ? 'cosinus' : fn === 'sin' ? 'sinus' : 'tangente'}`.replace("d'un tangente", "d'une tangente"),
statement: `${this._h3b_trigFig(V, A, L, '', '', this.randInt(0, 3))}Le triangle $${R}${A}${T}$ est rectangle en $${R}$ avec $${R}${A} = ${adj}\\text{ cm}$, $${R}${T} = ${opp}\\text{ cm}$ et $${A}${T} = ${hyp}\\text{ cm}$.\n**Donner la valeur exacte de $\\${fn}(\\widehat{${R}${A}${T}})$ sous forme de fraction.**`,
answer: `${num / g}/${den / g}`,
hint1: `Pour l'angle en $${A}$, repère le côté opposé, le côté adjacent et l'hypoténuse, puis écris le quotient qui définit le ${fn === 'cos' ? 'cosinus' : fn === 'sin' ? 'sinus' : 'la tangente'}.`.replace('le la', 'la'),
hint2: H2F,
solution: `Pour l'angle $\\widehat{${R}${A}${T}}$ : côté adjacent $[${R}${A}]$, côté opposé $[${R}${T}]$, hypoténuse $[${A}${T}]$.\n$$\\${fn}(\\widehat{${R}${A}${T}}) = \\frac{${fn === 'cos' ? R + A : R + T}}{${fn === 'tan' ? R + A : A + T}} = \\frac{${num}}{${den}}${g > 1 ? ` = \\frac{${num / g}}{${den / g}}` : ''}$$\nOn garde la valeur exacte (une fraction) : on n'arrondit pas un cosinus, un sinus ou une tangente.`,
_v: { k: 'G2.rapportVal', fn, adj, opp, hyp }
});
};
const angleVal = () => {
const fn = this.randChoice(['cos', 'sin', 'tan']);
const v = fn === 'tan' ? this.randChoice([0.4, 0.5, 0.8, 1.2, 1.5, 2, 2.5, 3]) : this.randChoice([0.2, 0.25, 0.3, 0.4, 0.6, 0.65, 0.7, 0.75, 0.8, 0.85, 0.9]);
const inv = { cos: Math.acos, sin: Math.asin, tan: Math.atan }[fn];
const a = inv(v) * 180 / Math.PI;
if (Math.abs(a % 1 - 0.5) < 0.05) return angleVal();
return this._h3b_mk({
title: 'Déterminer un angle à la calculatrice',
statement: `$x$ est la mesure d'un angle aigu, en degrés, telle que $\\${fn}(x) = ${f(v)}$.\n**Donner la valeur de $x$ arrondie au degré.**`,
answer: String(Math.round(a)),
hint1: `Utilise la touche « inverse » de la calculatrice associée au ${fn === 'tan' ? 'tangente' : fn === 'cos' ? 'cosinus' : 'sinus'} (souvent notée $\\${fn}^{-1}$ ou $\\text{arc${fn}}$), en mode degrés.`.replace('au tangente', 'à la tangente'),
hint2: "Rappel : connaissant le cosinus, le sinus ou la tangente d'un angle aigu, la calculatrice (en mode degrés) donne l'angle avec la fonction réciproque : Arccos, Arcsin ou Arctan.",
solution: `On utilise la fonction réciproque, calculatrice en mode degrés :\n$$x = \\operatorname{Arc${fn}}(${f(v)}) \\approx ${f(rd(a, 2))}$$\nArrondi au degré : $x \\approx ${Math.round(a)}^\\circ$.`,
_v: { k: 'G2.angleVal', fn, v }
});
};
const longueur = (hard) => () => {
const { R, A, T, V } = tri();
const a = this.randInt(20, 70);
const cases = hard ? ['hypFromAdj', 'hypFromOpp', 'adjFromOpp'] : ['adjFromHyp', 'oppFromHyp', 'oppFromAdj'];
const c = this.randChoice(cases);
const k = this.randChoice([4, 5, 6, 7, 8, 9, 10, 12, 15]) * (Math.random() < 0.3 ? 0.5 : 1) + (Math.random() < 0.3 ? 0 : 0);
const nm = { adj: R + A, opp: R + T, hyp: A + T };
const [unk, kn, fn] = { adjFromHyp: ['adj', 'hyp', 'cos'], oppFromHyp: ['opp', 'hyp', 'sin'], oppFromAdj: ['opp', 'adj', 'tan'], hypFromAdj: ['hyp', 'adj', 'cos'], hypFromOpp: ['hyp', 'opp', 'sin'], adjFromOpp: ['adj', 'opp', 'tan'] }[c];
const trig = { cos: cosD, sin: sinD, tan: tanD }[fn](a);
const res = (unk === 'hyp' || (fn === 'tan' && unk === 'adj')) ? k / trig : k * trig;
if (this._h3b_edge(res, 1)) return longueur(hard)();
const L = {}; L[nm[kn]] = ft(k) + ' cm'; L[nm[unk]] = '?';
const nomF = { cos: 'cosinus', sin: 'sinus', tan: 'tangente' }[fn];
const num = fn === 'cos' ? nm.adj : nm.opp, den = fn === 'tan' ? nm.adj : nm.hyp;
const divide = res === k / trig;
return this._h3b_mk({
title: hard ? 'Calcul d\'une longueur par division (trigonométrie)' : 'Calcul d\'une longueur avec cos, sin ou tan',
statement: `${this._h3b_trigFig(V, A, L, nm[unk], a + '°', this.randInt(0, 3))}Le triangle $${R}${A}${T}$ est rectangle en $${R}$, avec $\\widehat{${R}${A}${T}} = ${a}^\\circ$ et $${nm[kn]} = ${f(k)}\\text{ cm}$.\n**Calculer $${nm[unk]}$, en cm, arrondie au dixième.**`,
answer: this._h3b_num(res, 1),
hint1: `Pour l'angle en $${A}$, nomme le côté connu et le côté cherché (opposé, adjacent ou hypoténuse) : cela indique s'il faut le cosinus, le sinus ou la tangente.${divide ? ' Attention, la longueur cherchée sera au dénominateur.' : ''}`,
hint2: H2F,
solution: `Étape 1 : pour l'angle $\\widehat{${R}${A}${T}}$, $[${nm[kn]}]$ est ${kn === 'hyp' ? "l'hypoténuse" : kn === 'adj' ? 'le côté adjacent' : 'le côté opposé'} et $[${nm[unk]}]$ est ${unk === 'hyp' ? "l'hypoténuse" : unk === 'adj' ? 'le côté adjacent' : 'le côté opposé'} : on utilise ${fn === 'tan' ? 'la' : 'le'} ${nomF}.\nÉtape 2 : $$\\${fn}(\\widehat{${R}${A}${T}}) = \\frac{${num}}{${den}} \\quad \\text{donc} \\quad \\${fn}(${a}^\\circ) = \\frac{${num === nm[kn] ? f(k) : num}}{${den === nm[kn] ? f(k) : den}}$$\nÉtape 3 : ${divide ? `$${nm[unk]} = \\frac{${f(k)}}{\\${fn}(${a}^\\circ)} \\approx ${f(rd(res, 1))}$` : `$${nm[unk]} = ${f(k)} \\times \\${fn}(${a}^\\circ) \\approx ${f(rd(res, 1))}$`}.\nConclusion : $${nm[unk]} \\approx ${f(rd(res, 1))}\\text{ cm}$.`,
_v: { k: 'G2.longueur', c, a, len: k }
});
};
const choix = () => {
const { R, A, T, V } = tri();
const pairs = [['hyp', 'adj', 'cos'], ['hyp', 'opp', 'sin'], ['adj', 'opp', 'tan'], ['adj', 'hyp', 'cos'], ['opp', 'hyp', 'sin'], ['opp', 'adj', 'tan']];
const [kn, unk, fn] = this.randChoice(pairs);
const nm = { adj: R + A, opp: R + T, hyp: A + T };
const a = this.randInt(25, 65);
const L = {}; L[nm[kn]] = this.randInt(4, 12) + ' cm'; L[nm[unk]] = '?';
const nomF = { cos: 'Le cosinus', sin: 'Le sinus', tan: 'La tangente' };
return this._h3b_mk({
title: 'Choisir le bon rapport trigonométrique', type: 'mcq',
statement: `${this._h3b_trigFig(V, A, L, nm[unk], a + '°', this.randInt(0, 3))}Le triangle $${R}${A}${T}$ est rectangle en $${R}$ et $\\widehat{${R}${A}${T}} = ${a}^\\circ$. On connaît la longueur $${nm[kn]}$ et on cherche $${nm[unk]}$.\n**Quel outil faut-il utiliser ?**`,
options: [`${nomF[fn]} de l'angle $\\widehat{${R}${A}${T}}$`, ...['cos', 'sin', 'tan'].filter(x => x !== fn).map(x => `${nomF[x]} de l'angle $\\widehat{${R}${A}${T}}$`), 'Le théorème de Pythagore'],
hint1: `Pour l'angle en $${A}$, précise la nature de $[${nm[kn]}]$ et de $[${nm[unk]}]$ : opposé, adjacent ou hypoténuse ?`,
hint2: H2F + " Le théorème de Pythagore nécessite de connaître deux côtés.",
solution: `Pour l'angle $\\widehat{${R}${A}${T}}$ : $[${nm.adj}]$ est le côté adjacent, $[${nm.opp}]$ le côté opposé et $[${nm.hyp}]$ l'hypoténuse.\nLe rapport qui relie $${nm[kn]}$ et $${nm[unk]}$ est ${nomF[fn].toLowerCase()} : $\\${fn}(\\widehat{${R}${A}${T}}) = \\frac{${fn === 'cos' ? nm.adj : nm.opp}}{${fn === 'tan' ? nm.adj : nm.hyp}}$.\nLe théorème de Pythagore ne convient pas : on ne connaît qu'un seul côté.`,
_v: { k: 'G2.choix', fn, R, A, T }
});
};
const angle2 = () => {
const { R, A, T, V } = tri();
const fn = this.randChoice(['cos', 'sin', 'tan']);
let x, y; do { x = this.randInt(3, 15); y = this.randInt(3, 15); } while (x === y || (fn !== 'tan' && x >= y));
const nm = { adj: R + A, opp: R + T, hyp: A + T };
const k1 = fn === 'cos' ? 'adj' : 'opp', k2 = fn === 'tan' ? 'adj' : 'hyp';
const a = { cos: Math.acos, sin: Math.asin, tan: Math.atan }[fn](x / y) * 180 / Math.PI;
if (Math.abs(a % 1 - 0.5) < 0.05) return angle2();
const L = {}; L[nm[k1]] = x + ' cm'; L[nm[k2]] = y + ' cm';
return this._h3b_mk({
title: "Calcul d'un angle avec Arccos, Arcsin ou Arctan",
statement: `${this._h3b_trigFig(V, A, L, '', '?', this.randInt(0, 3))}Le triangle $${R}${A}${T}$ est rectangle en $${R}$, avec $${nm[k1]} = ${x}\\text{ cm}$ et $${nm[k2]} = ${y}\\text{ cm}$.\n**Calculer la mesure de l'angle $\\widehat{${R}${A}${T}}$, arrondie au degré.**`,
answer: String(Math.round(a)),
hint1: `Pour l'angle en $${A}$, quelle est la nature des deux côtés connus ? Choisis le rapport qui les relie, puis utilise la fonction réciproque de la calculatrice.`,
hint2: H2F,
solution: `Pour l'angle $\\widehat{${R}${A}${T}}$, $[${nm[k1]}]$ est ${k1 === 'adj' ? 'le côté adjacent' : 'le côté opposé'} et $[${nm[k2]}]$ ${k2 === 'hyp' ? "l'hypoténuse" : 'le côté adjacent'} : on utilise ${fn === 'tan' ? 'la tangente' : fn === 'cos' ? 'le cosinus' : 'le sinus'}.\n$$\\${fn}(\\widehat{${R}${A}${T}}) = \\frac{${nm[k1]}}{${nm[k2]}} = \\frac{${x}}{${y}}$$\n$$\\widehat{${R}${A}${T}} = \\operatorname{Arc${fn}}\\left(\\frac{${x}}{${y}}\\right) \\approx ${f(rd(a, 2))}$$\nArrondi au degré : $\\widehat{${R}${A}${T}} \\approx ${Math.round(a)}^\\circ$.`,
_v: { k: 'G2.angle2', fn, x, y }
});
};
const elevation = (eye) => () => {
const e = eye ? this.randChoice([1.5, 1.6, 1.7]) : 0;
const d = this.randChoice([15, 20, 25, 30, 40, 50, 60]); const a = this.randInt(25, 65);
const h = d * tanD(a) + e;
if (this._h3b_edge(h, 1)) return elevation(eye)();
const o = this.randChoice([["d'un immeuble", "l'immeuble", 'vertical'], ["d'une tour", 'la tour', 'verticale'], ["d'un phare", 'le phare', 'vertical'], ["d'une falaise", 'la falaise', 'verticale']]);
return this._h3b_mk({
title: eye ? "Problème type brevet : hauteur d'un bâtiment (visée depuis les yeux)" : "Problème : hauteur d'un bâtiment (angle d'élévation)",
statement: `Pour mesurer la hauteur ${o[0]}, Élise se place à $${d}\\text{ m}$ du pied (le sol est horizontal et ${o[1]} est ${o[2]}). Elle vise le sommet : ${eye ? `ses yeux sont à $${f(e)}\\text{ m}$ du sol et la droite de visée fait un angle de $${a}^\\circ$ avec l'horizontale.` : `la droite de visée fait un angle de $${a}^\\circ$ avec le sol.`}\n**Calculer la hauteur, en m, arrondie au dixième${eye ? '' : " (on néglige la taille d'Élise)"}.**`,
answer: this._h3b_num(h, 1),
hint1: "Fais un schéma : le sol, la paroi verticale et la ligne de visée forment un triangle rectangle. Par rapport à l'angle donné, la hauteur est-elle le côté opposé ou adjacent ?",
hint2: H2F,
solution: eye ? `Étape 1 : la droite horizontale passant par les yeux d'Élise, la paroi et la ligne de visée forment un triangle rectangle. Pour l'angle de $${a}^\\circ$, la distance horizontale ($${d}\\text{ m}$) est le côté adjacent et la hauteur $h'$ au-dessus des yeux le côté opposé :\n$$h' = ${d} \\times \\tan(${a}^\\circ) \\approx ${f(rd(h - e, 2))}$$\nÉtape 2 : on ajoute la hauteur des yeux : $${f(rd(h - e, 2))} + ${f(e)} \\approx ${f(rd(h, 1))}$.\nLa hauteur est d'environ $${f(rd(h, 1))}\\text{ m}$.` : `Le triangle formé par Élise, le pied et le sommet est rectangle au pied (paroi verticale, sol horizontal).\nPour l'angle de $${a}^\\circ$ : la distance au sol ($${d}\\text{ m}$) est le côté adjacent, la hauteur $h$ est le côté opposé. On utilise la tangente :\n$$\\tan(${a}^\\circ) = \\frac{h}{${d}} \\quad \\text{donc} \\quad h = ${d} \\times \\tan(${a}^\\circ) \\approx ${f(rd(h, 1))}$$\nLa hauteur est d'environ $${f(rd(h, 1))}\\text{ m}$.`,
_v: { k: 'G2.elevation', d, a, e }
});
};
const echelleAngle = () => {
const L = this.randChoice([3, 3.5, 4, 5, 6, 7]); const a = this.randInt(60, 78);
const h = L * sinD(a);
if (this._h3b_edge(h, 2)) return echelleAngle();
return this._h3b_mk({
title: "Problème : l'échelle inclinée",
statement: `Une échelle de $${f(L)}\\text{ m}$ est posée contre un mur vertical. Elle forme avec le sol horizontal un angle de $${a}^\\circ$.\n**À quelle hauteur, en m, arrive le haut de l'échelle ? Arrondir au centième.**`,
answer: this._h3b_num(h, 2),
hint1: "L'échelle est l'hypoténuse du triangle rectangle formé avec le mur et le sol ; la hauteur est le côté opposé à l'angle au sol.",
hint2: H2F,
solution: `Le triangle est rectangle au pied du mur. Pour l'angle au sol de $${a}^\\circ$ : l'échelle ($${f(L)}\\text{ m}$) est l'hypoténuse et la hauteur $h$ le côté opposé. On utilise le sinus :\n$$\\sin(${a}^\\circ) = \\frac{h}{${f(L)}} \\quad \\text{donc} \\quad h = ${f(L)} \\times \\sin(${a}^\\circ) \\approx ${f(rd(h, 2))}$$\nLe haut de l'échelle est à environ $${f(rd(h, 2))}\\text{ m}$ du sol.`,
_v: { k: 'G2.echelle', L, a }
});
};
const rampe = () => {
const L = this.randChoice([4, 5, 6, 8, 10, 12]); const h = this.randChoice([0.3, 0.4, 0.5, 0.6, 0.75, 0.8]);
const a = Math.asin(h / L) * 180 / Math.PI; const lim = this.randChoice([4, 5, 6]);
if (Math.abs((a * 10) % 1 - 0.5) < 0.05) return rampe();
return this._h3b_mk({
title: "Problème type brevet : la rampe d'accès",
statement: `Une rampe d'accès rectiligne de $${L}\\text{ m}$ de long permet de monter une marche de $${f(h)}\\text{ m}$ de haut. Le règlement de la commune impose que la rampe fasse avec le sol horizontal un angle d'au plus $${lim}^\\circ$.\n**Calculer l'angle formé par la rampe et le sol, en degrés, arrondi au dixième.**`,
answer: this._h3b_num(a, 1),
hint1: "La rampe est l'hypoténuse d'un triangle rectangle ; la hauteur de la marche est le côté opposé à l'angle cherché.",
hint2: H2F + " L'angle s'obtient avec Arcsin à la calculatrice.",
solution: `Le triangle formé par la rampe, le sol et la marche est rectangle. Pour l'angle $\\alpha$ au sol, la hauteur est le côté opposé et la rampe l'hypoténuse :\n$$\\sin(\\alpha) = \\frac{${f(h)}}{${L}} \\quad \\text{donc} \\quad \\alpha = \\operatorname{Arcsin}\\left(\\frac{${f(h)}}{${L}}\\right) \\approx ${f(rd(a, 1))}^\\circ$$\nConclusion : ${a <= lim ? `$${f(rd(a, 1))}^\\circ \\leq ${lim}^\\circ$, donc la rampe est conforme au règlement.` : `$${f(rd(a, 1))}^\\circ > ${lim}^\\circ$, donc la rampe n'est pas conforme au règlement.`}`,
_v: { k: 'G2.rampe', L, h }
});
};
const hauteurTri = () => {
const AB = this.randChoice([6, 8, 10, 12]); const b = this.randInt(35, 65); const c = this.randInt(30, 70);
const AH = AB * sinD(b), BH = AB * cosD(b), HC = AH / tanD(c); const BC = BH + HC;
if (Math.abs((BC * 10) % 1 - 0.5) < 0.05) return hauteurTri();
const pts = [{ x: 0, y: 0 }, { x: BH, y: AH }, { x: BC, y: 0 }, { x: BH, y: 0 }];
const fit = this._h3b_fit(pts, 300, 180, 30); const P = pts.map(p => fit(p.x, p.y));
const G = { x: (P[0].x + P[1].x + P[2].x) / 3, y: (P[0].y + P[1].y + P[2].y) / 3 };
let s = this._h3b_pg([P[0], P[1], P[2]]) + this._h3b_ln(P[1], P[3], { dash: '5,3', c: 'var(--primary, #2563eb)' }) + this._h3b_ra(P[3], P[2], P[1]);
s += this._h3b_lbl(P[0], G, 'B') + this._h3b_lbl(P[1], G, 'A') + this._h3b_lbl(P[2], G, 'C') + this._h3b_tx(P[3].x, P[3].y + 18, 'H');
s += this._h3b_arc(P[0], P[2], P[1], { label: b + '°' }) + this._h3b_arc(P[2], P[1], P[0], { label: c + '°', c: '#7c3aed' }) + this._h3b_side(P[0], P[1], G, AB + ' cm');
return this._h3b_mk({
title: 'Problème type brevet : trigonométrie dans un triangle quelconque',
statement: `${this._h3b_svg(300, 180, s)}Dans le triangle $ABC$, $H$ est le pied de la hauteur issue de $A$ ($H \\in [BC]$). On donne $AB = ${AB}\\text{ cm}$, $\\widehat{ABC} = ${b}^\\circ$ et $\\widehat{ACB} = ${c}^\\circ$.\n**Calculer $BC$, en cm, arrondie au dixième.**`,
answer: this._h3b_num(BC, 1),
hint1: "Travaille dans le triangle $ABH$ rectangle en $H$ pour obtenir $AH$ et $BH$, puis dans le triangle $ACH$ pour obtenir $HC$ ; enfin $BC = BH + HC$. Garde les valeurs non arrondies.",
hint2: H2F,
solution: `Étape 1 (triangle $ABH$ rectangle en $H$) : $AH = AB \\times \\sin(\\widehat{ABC}) = ${AB} \\times \\sin(${b}^\\circ) \\approx ${f(rd(AH, 3), 3)}$ et $BH = ${AB} \\times \\cos(${b}^\\circ) \\approx ${f(rd(BH, 3), 3)}$.\nÉtape 2 (triangle $ACH$ rectangle en $H$) : $\\tan(\\widehat{ACB}) = \\frac{AH}{HC}$, donc $HC = \\frac{AH}{\\tan(${c}^\\circ)} \\approx ${f(rd(HC, 3), 3)}$.\nÉtape 3 : $BC = BH + HC \\approx ${f(rd(BH, 3), 3)} + ${f(rd(HC, 3), 3)} \\approx ${f(rd(BC, 1))}$.\nConclusion : $BC \\approx ${f(rd(BC, 1))}\\text{ cm}$.`,
_v: { k: 'G2.hauteurTri', AB, b, c }
});
};
const cerf = () => {
const L = this.randChoice([20, 25, 30, 40, 50, 60]); const a = this.randInt(30, 65); const h0 = this.randChoice([1, 1.2, 1.5]);
const z = h0 + L * sinD(a);
if (this._h3b_edge(z, 1)) return cerf();
return this._h3b_mk({
title: 'Problème type brevet : le cerf-volant',
statement: `Lina tient la ficelle tendue de son cerf-volant à $${f(h0)}\\text{ m}$ du sol. La ficelle mesure $${L}\\text{ m}$ et fait un angle de $${a}^\\circ$ avec l'horizontale.\n**À quelle altitude (hauteur au-dessus du sol), en m, se trouve le cerf-volant ? Arrondir au dixième.**`,
answer: this._h3b_num(z, 1),
hint1: "La ficelle est l'hypoténuse d'un triangle rectangle dont un côté est horizontal (à hauteur de la main) : calcule d'abord la hauteur au-dessus de la main, puis ajoute la hauteur de la main.",
hint2: H2F,
solution: `Étape 1 : dans le triangle rectangle formé par la ficelle (hypoténuse), l'horizontale passant par la main et la verticale du cerf-volant, la hauteur $d$ au-dessus de la main est le côté opposé à l'angle :\n$$d = ${L} \\times \\sin(${a}^\\circ) \\approx ${f(rd(L * sinD(a), 2))}$$\nÉtape 2 : altitude $\\approx ${f(rd(L * sinD(a), 2))} + ${f(h0)} \\approx ${f(rd(z, 1))}$.\nLe cerf-volant est à environ $${f(rd(z, 1))}\\text{ m}$ du sol.`,
_v: { k: 'G2.cerf', L, a, h0 }
});
};
const fam = {
1: [[legacy, 1.5], idCote, rapportVal, angleVal],
2: [legacy, longueur(false), [longueur(false), 0.5], choix, angle2],
3: [legacy, longueur(true), angle2, elevation(false), echelleAngle],
4: [legacy, rampe, hauteurTri, cerf, elevation(true)]
};
const q = this._h3b_pick(fam[t]);
q.chapterId = 'G2'; q.tier = t;
return q;
},
generateG2bis(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const f = (x, d = 2) => this._h3b_f(x, d), ft = (x) => this._h3b_ft(x);
const rd = (x, d) => +x.toFixed(d);
const sq = x => +(x * x).toFixed(4);
const sinD = a => Math.sin(a * Math.PI / 180), cosD = a => Math.cos(a * Math.PI / 180), tanD = a => Math.tan(a * Math.PI / 180);
const COTE = { adj: 'le côté adjacent', opp: 'le côté opposé', hyp: "l'hypoténuse" };
const outilH2 = (key, v) => ({
P: "L'énoncé dit que le triangle est rectangle et on connaît deux de ses côtés ; aucun angle aigu n'intervient. Quel théorème relie les trois côtés d'un triangle rectangle ?",
TR: v.want === 'angle'
? "Le triangle est rectangle et la question porte sur un angle aigu. Quel outil relie un angle aigu à un quotient de deux côtés ?"
: "Le triangle est rectangle, un angle aigu est donné et un seul côté est connu : on ne peut pas écrire d'égalité entre les carrés des côtés. Quel outil relie un angle aigu à des longueurs ?",
T: "Le parallélisme est une donnée de l'énoncé et on cherche une longueur. Quel théorème utilise deux droites parallèles coupées par deux sécantes pour obtenir des longueurs proportionnelles ?",
RP: "On connaît les trois côtés et la question est de savoir si le triangle est rectangle : on compare le carré du plus grand côté à la somme des carrés des deux autres. Quel énoncé permet alors de conclure ?",
RT: "Le parallélisme n'est pas une donnée : c'est ce qu'il faut établir, à partir de longueurs mesurées sur deux sécantes. Quel énoncé permet de conclure en comparant deux quotients ?"
}[key]);
const H2F = "Rappel : $\\cos = \\frac{\\text{adjacent}}{\\text{hypoténuse}}$, $\\sin = \\frac{\\text{opposé}}{\\text{hypoténuse}}$, $\\tan = \\frac{\\text{opposé}}{\\text{adjacent}}$.";
const OUT = {
P: 'Le théorème de Pythagore', RP: 'La réciproque du théorème de Pythagore',
T: 'Le théorème de Thalès', RT: 'La réciproque du théorème de Thalès',
TR: 'La trigonométrie (cosinus, sinus ou tangente)'
};
const SIB = { P: 'RP', RP: 'P', T: 'RT', RT: 'T', TR: 'P' };
const outilOpts = (key) => {
const rest = this.shuffle(Object.keys(OUT).filter(k => k !== key && k !== SIB[key])).slice(0, 2);
return [OUT[key], OUT[SIB[key]], ...rest.map(k => OUT[k])];
};
const POURQUOI = {
P: "le triangle est rectangle et on connaît deux de ses côtés : le théorème de Pythagore donne le troisième. Aucun angle aigu n'intervient.",
TR: "le triangle est rectangle et un angle aigu intervient (il est donné ou c'est lui qu'on cherche) : c'est le domaine du cosinus, du sinus et de la tangente.",
T: "on sait que deux droites sont parallèles et qu'elles sont coupées par deux sécantes : c'est une configuration de Thalès, qui donne des longueurs proportionnelles.",
RP: "on connaît les trois côtés et on veut savoir si le triangle est rectangle : on compare le carré du plus grand côté à la somme des carrés des deux autres (réciproque ou contraposée de Pythagore).",
RT: "on veut savoir si deux droites sont parallèles, avec des points alignés sur deux sécantes : on compare deux quotients (réciproque ou contraposée de Thalès)."
};
const outilQ = (key, title, statement, v, hint1) => this._h3b_mk({
title, type: 'mcq', statement: statement + '\n**Quel outil permet de répondre ?**',
options: outilOpts(key),
hint1: hint1 || "Repère d'abord les informations clés : y a-t-il un angle droit ? des droites parallèles ? un angle aigu ? Et que cherche-t-on : une longueur, un angle, ou une preuve ?",
hint2: outilH2(key, v),
solution: `Indice décisif : ${POURQUOI[key]}\nL'outil adapté est donc : **${OUT[key].charAt(0).toLowerCase() + OUT[key].slice(1)}**.`,
_v: Object.assign({ k: 'G2bis.outil' }, v)
});
const triSides = (V, big, s1, s2) => {
const x = (s1 * s1 - s2 * s2 + big * big) / (2 * big), y = Math.sqrt(Math.max(s1 * s1 - x * x, 0.01));
const pts = [{ x, y }, { x: 0, y: 0 }, { x: big, y: 0 }];
const fit = this._h3b_fit(pts, 280, 175, 34); const P = pts.map(p => fit(p.x, p.y));
return this._h3b_svg(280, 175, this._h3b_triFig(P, V, { sides: { '12': ft(big) + ' cm', '01': ft(s1) + ' cm', '02': ft(s2) + ' cm' } }), 280);
};
const o1Pyth = () => {
const V = this._h3b_names3(); const [R, X, Y] = V;
const unk = this.randChoice(['hyp', 's1', 's2']);
const a = this.randInt(3, 12), b = this.randInt(4, 15), c = this.randInt(Math.max(a, b) + 1, Math.max(a, b) + 8);
const fig = unk === 'hyp' ? this._h3b_rtFig(R, X, Y, a, b, '?', 'hyp') : unk === 's1' ? this._h3b_rtFig(R, X, Y, '?', a, c, 's1') : this._h3b_rtFig(R, X, Y, a, '?', c, 's2');
const cherche = unk === 'hyp' ? X + Y : unk === 's1' ? R + X : R + Y;
return outilQ('P', 'Quel outil utiliser ?', `${fig}Le triangle $${R}${X}${Y}$ est rectangle en $${R}$. On connaît deux de ses côtés et on veut calculer la longueur $${cherche}$.`,
{ rt: true, par: false, data: 'cotes2', want: 'longueur' });
};
const o1TrigLong = () => {
const V = this._h3b_names3(); const [R, A, T] = V;
const kn = this.randChoice([[R + A, A + T], [A + T, R + T], [R + A, R + T], [R + T, R + A]]);
const L = {}; L[kn[0]] = this.randInt(4, 12) + ' cm'; L[kn[1]] = '?';
const a = this.randInt(25, 65);
return outilQ('TR', 'Quel outil utiliser ?', `${this._h3b_trigFig(V, A, L, kn[1], a + '°', this.randInt(0, 3))}Le triangle $${R}${A}${T}$ est rectangle en $${R}$ et $\\widehat{${R}${A}${T}} = ${a}^\\circ$. On connaît $${kn[0]}$ et on veut calculer $${kn[1]}$.`,
{ rt: true, par: false, data: 'coteAngle', want: 'longueur' });
};
const o1TrigAngle = () => {
const V = this._h3b_names3(); const [R, A, T] = V;
const kn = this.randChoice([[R + A, A + T], [R + T, A + T], [R + A, R + T]]);
const L = {}; L[kn[0]] = this.randInt(3, 9) + ' cm'; L[kn[1]] = this.randInt(10, 15) + ' cm';
return outilQ('TR', 'Quel outil utiliser ?', `${this._h3b_trigFig(V, A, L, '', '?', this.randInt(0, 3))}Le triangle $${R}${A}${T}$ est rectangle en $${R}$. On connaît $${kn[0]}$ et $${kn[1]}$ et on veut calculer la mesure de l'angle $\\widehat{${R}${A}${T}}$.`,
{ rt: true, par: false, data: 'cotes2', want: 'angle' },
"Que cherche-t-on : une longueur ou un angle ? Le théorème de Pythagore ne fait intervenir que des longueurs.");
};
const o1Thales = () => {
if (Math.random() < 0.5) {
const want = this.randChoice(['AN', 'MN', 'AC']);
const lg = { AM: this.randInt(2, 5), AB: this.randInt(6, 10) };
if (want === 'AN') lg.AC = this.randInt(7, 12); else if (want === 'MN') lg.BC = this.randInt(7, 12); else lg.AN = this.randInt(2, 5);
lg[want] = '?';
return outilQ('T', 'Quel outil utiliser ?', `${this.buildThalesEmboiteSvg({ lengths: lg })}Dans le triangle $ABC$, $M \\in [AB]$, $N \\in [AC]$ et les droites $(MN)$ et $(BC)$ sont parallèles. On veut calculer $${want}$.`,
{ rt: false, par: true, data: 'longueurs', want: 'longueur' });
}
return outilQ('T', 'Quel outil utiliser ?', `${this.buildThalesPapillonSvg({ lengths: { OA: this.randInt(2, 5), OB: this.randInt(6, 10), OC: this.randInt(2, 6), OD: '?' } })}Les droites $(AB)$ et $(CD)$ se coupent en $O$, et les droites $(AC)$ et $(BD)$ sont parallèles. On veut calculer $OD$.`,
{ rt: false, par: true, data: 'longueurs', want: 'longueur' });
};
const o1RecipP = () => {
const V = this._h3b_names3();
const tr = this.randChoice(this._h3b_triples(30, false)).slice(); if (Math.random() < 0.5) tr[2] += 1;
return outilQ('RP', 'Quel outil utiliser ?', `${triSides(V, tr[2], tr[0], tr[1])}On connaît les trois côtés du triangle $${V.join('')}$ : $${V[1]}${V[2]} = ${tr[2]}\\text{ cm}$, $${V[0]}${V[1]} = ${tr[0]}\\text{ cm}$ et $${V[0]}${V[2]} = ${tr[1]}\\text{ cm}$. On veut savoir si ce triangle est rectangle.`,
{ rt: false, par: false, data: 'cotes3', want: 'rect' },
"Ici, on ne sait pas encore si le triangle est rectangle : c'est justement ce qu'il faut prouver.");
};
const o1RecipT = () => {
const lg = { AM: this.randInt(2, 5), AB: this.randInt(6, 10), AN: this.randInt(2, 5), AC: this.randInt(6, 10) };
return outilQ('RT', 'Quel outil utiliser ?', `${this.buildThalesEmboiteSvg({ lengths: lg })}Les points $A$, $M$, $B$ d'une part et $A$, $N$, $C$ d'autre part sont alignés dans cet ordre. On connaît $AM$, $AB$, $AN$ et $AC$ et on veut savoir si les droites $(MN)$ et $(BC)$ sont parallèles.`,
{ rt: false, par: false, data: 'longueurs', want: 'para' },
"Le parallélisme est-il donné, ou est-ce ce qu'il faut démontrer ?");
};
const m = (x) => `$${this.formatDecimal(x)}\\text{ m}$`, cm = (x) => `$${this.formatDecimal(x)}\\text{ cm}$`, km = (x) => `$${this.formatDecimal(x)}\\text{ km}$`;
const deg = (a, b) => `$${this.randInt(a, b)}^\\circ$`, R = (a, b, n = 1) => this.randInt(a * n, b * n) / n;
const V2 = { P: { rt: true, par: false, data: 'cotes2', want: 'longueur' }, T: { rt: false, par: true, data: 'longueurs', want: 'longueur' }, RP: { rt: false, par: false, data: 'cotes3', want: 'rect' }, RT: { rt: false, par: false, data: 'longueurs', want: 'para' }, TR: { rt: true, par: false, data: 'coteAngle', want: 'longueur' } };
const ANGLE = { rt: true, par: false, data: 'cotes2', want: 'angle' };
const CTX = {
P: [
() => `Une échelle de ${m(R(4, 6))} est appuyée contre un mur vertical ; son pied est posé sur le sol horizontal à ${m(R(1, 1.8, 10))} du mur. On veut savoir à quelle hauteur elle touche le mur.`,
() => { const [a, b] = this.randChoice([[52, 30], [60, 34], [71, 40], [89, 50], [111, 62]]); return `Un écran rectangulaire mesure ${cm(a)} de long et ${cm(b)} de large. On veut connaître la longueur de sa diagonale.`; },
() => `Un bateau parcourt ${km(R(2, 9))} vers l'est puis ${km(R(2, 9))} vers le nord. On veut connaître la distance qui le sépare de son point de départ.`,
() => `Un câble tendu relie le sommet d'un mât vertical de ${m(R(6, 15))} à un piquet planté dans le sol horizontal, à ${m(R(2, 5))} du pied du mât. On veut connaître la longueur du câble.`,
() => `Pour éviter de longer deux côtés d'un terrain rectangulaire de ${m(R(80, 120))} sur ${m(R(45, 70))}, Noé le traverse en diagonale. On veut connaître la longueur de son trajet.`
],
TR: [
() => `Une échelle de ${m(R(4, 6))} est appuyée contre un mur vertical et fait un angle de ${deg(65, 75)} avec le sol horizontal. On veut savoir à quelle hauteur elle touche le mur.`,
[() => `Une rampe rectiligne de ${m(R(5, 9))} de long permet de monter une marche verticale de ${m(R(0.3, 0.6, 10))}. On veut connaître l'angle que fait la rampe avec le sol horizontal.`, ANGLE],
() => `Un avion décolle en ligne droite selon un angle de ${deg(10, 18)} avec le sol horizontal. On veut connaître son altitude après ${km(R(2, 6))} parcourus.`,
() => `Depuis un point du sol situé à ${m(R(25, 60))} du pied d'une tour verticale, on voit son sommet sous un angle de ${deg(35, 60)} avec le sol horizontal. On veut la hauteur de la tour.`,
[() => `Un funiculaire suit une voie rectiligne de ${m(10 * R(40, 90))} de long. Il s'élève de ${m(10 * R(12, 25))}. On veut connaître l'angle que fait la voie avec l'horizontale.`, ANGLE]
],
T: [
() => `Au même instant, un bâton vertical de ${m(1)} a une ombre de ${m(R(1.2, 1.9, 10))} et un arbre vertical a une ombre de ${m(R(9, 20))}. Les rayons du soleil sont parallèles. On veut la hauteur de l'arbre.`,
() => `Sur la charpente d'un toit en forme de triangle, une poutre horizontale est parallèle à la base. La base mesure ${m(R(8, 12))} et l'un des pans mesure ${m(R(6, 7.5, 2))}. La poutre rejoint ce pan à ${m(R(2, 4))} du sommet. On veut la longueur de la poutre.`,
() => `Deux chemins rectilignes partent d'un même carrefour $O$. Deux allées parallèles les relient : la première à ${m(R(40, 70))} de $O$ sur un chemin et à ${m(R(50, 80))} sur l'autre, la seconde à ${m(R(90, 150))} de $O$ sur le premier chemin. On veut sa distance à $O$ sur le second chemin.`,
() => `Zoé tient une règle verticale de ${cm(30)} à ${cm(R(50, 65))} de son œil. Elle cache exactement un immeuble vertical situé à ${m(R(60, 120))}. On veut la hauteur de cet immeuble.`,
() => `Un escabeau ouvert forme un triangle avec le sol. Une barre parallèle au sol relie ses deux montants, à ${cm(R(60, 90))} du sommet. Chaque montant mesure ${cm(R(150, 200))} et leurs pieds sont écartés de ${cm(R(80, 110))}. On veut la longueur de la barre.`
],
RP: [
() => { const k = this.randChoice([10, 12, 15, 18, 20, 25]); return `Un maçon veut vérifier que son mur est bien perpendiculaire au sol. Il mesure ${cm(3 * k)} sur le sol, ${cm(4 * k)} sur le mur, puis ${cm(5 * k)} entre les deux marques.`; },
() => { const [a, b, c] = this.randChoice([[9, 12, 15], [12, 16, 20], [15, 20, 25], [18, 24, 30], [21, 28, 35], [10, 24, 26], [16, 30, 34]]); return `Un menuisier a découpé une équerre en bois dont les côtés mesurent ${cm(a)}, ${cm(b)} et ${cm(c)}. Il se demande si son équerre a vraiment un angle droit.`; },
() => { const [a, b, c] = this.randChoice([[60, 80, 100], [50, 120, 130], [80, 150, 170], [90, 120, 150]]); return `Léa a fabriqué un cadre de ${cm(a)} sur ${cm(b)}. Une de ses diagonales mesure ${cm(c)}. Elle veut savoir si le cadre a bien un angle droit entre ces deux côtés.`; },
() => { const k = this.randInt(1, 4); return `Sur une carte, trois villages forment un triangle. Les distances qui les séparent sont ${km(5 * k)}, ${km(12 * k)} et ${km(13 * k)}. On se demande si ce triangle est rectangle.`; }
],
RT: [
() => { const [p, q] = this.randChoice([[2, 3], [3, 4], [3, 5], [2, 5]]), [u, v] = this.randChoice([[2, 2.5], [2.5, 2], [2, 3], [3, 2], [1.5, 2], [2, 1.5]]); return `Sur le plan d'un parc, les allées $(AB)$ et $(CD)$ se coupent en $O$. On mesure $OA = ${this.formatDecimal(p * u)}\\text{ cm}$, $OB = ${this.formatDecimal(q * u)}\\text{ cm}$, $OC = ${this.formatDecimal(p * v)}\\text{ cm}$ et $OD = ${this.formatDecimal(q * v)}\\text{ cm}$. On se demande si les allées $(AC)$ et $(BD)$ sont parallèles.`; },
() => { const k = this.randChoice([0.4, 0.5]), a = 10 * R(15, 17), b = 10 * R(18, 20); return `Un escabeau ouvert a deux montants, de ${cm(a)} et de ${cm(b)}. Une barre les relie, à ${cm(k * a)} du sommet sur le premier et à ${cm(k * b)} sur le second. On veut savoir si la barre est parallèle au sol, qui passe par les pieds des montants.`; },
() => { const a = 20 * R(10, 16), b = a + 20 * R(1, 5), k = this.randChoice([2, 2.5, 3].filter((x) => x * b < 1000)); return `Deux rues rectilignes partent d'une même place. Une piste cyclable va de l'une à l'autre : elle les rejoint à ${m(a)} et à ${m(b)} de la place. Une avenue rejoint les mêmes rues, dans le même ordre, à ${m(k * a)} et à ${m(k * b)} de la place. On se demande si la piste et l'avenue sont parallèles.`; },
() => { const a = 15 * R(16, 17), b = 15 * R(18, 20), [p, q] = this.randChoice([[1, 3], [2, 5]]); return `Les deux pans d'un toit forment un triangle avec le sol d'un grenier. Ils mesurent ${cm(a)} et ${cm(b)}. Une étagère touche le premier pan à ${cm(p * a / q)} du sommet et le second à ${cm(p * b / q)} du sommet. On veut savoir si l'étagère est parallèle au sol.`; }
]
};
const o2Ctx = () => {
const key = this.randChoice(Object.keys(CTX)), it = this.randChoice(CTX[key]), [txt, v] = Array.isArray(it) ? [it[0](), it[1]] : [it(), V2[key]];
return outilQ(key, 'Quel outil pour ce problème ?', txt, v,
"Fais un schéma à main levée : y a-t-il un triangle rectangle (mur et sol, directions est et nord…) ? des droites parallèles ? un angle donné ou cherché ?");
};
const o2Ratio = () => {
const V = this._h3b_names3(); const [R, A, T] = V;
const nm = { adj: R + A, opp: R + T, hyp: A + T };
const kind = this.randChoice(['angleSide', 'twoSidesAngle', 'twoSidesSide']);
const sides = ['adj', 'opp', 'hyp'];
const k1 = this.randChoice(sides); const k2 = this.randChoice(sides.filter(s => s !== k1));
const L = {}; let st, known, want;
const val = (s0, lo, hi) => (s0 === 'hyp' ? this.randInt(15, 19) : this.randInt(lo, hi));
const a = this.randInt(25, 65);
if (kind === 'angleSide') {
L[nm[k1]] = this.randInt(4, 12) + ' cm'; L[nm[k2]] = '?';
st = `${this._h3b_trigFig(V, A, L, nm[k2], a + '°', this.randInt(0, 3))}Le triangle $${R}${A}${T}$ est rectangle en $${R}$ et $\\widehat{${R}${A}${T}} = ${a}^\\circ$. On connaît $${nm[k1]}$ et on cherche $${nm[k2]}$.`;
known = [k1]; want = k2;
} else if (kind === 'twoSidesAngle') {
L[nm[k1]] = val(k1, 3, 8) + ' cm'; L[nm[k2]] = val(k2, 9, 14) + ' cm';
st = `${this._h3b_trigFig(V, A, L, '', '?', this.randInt(0, 3))}Le triangle $${R}${A}${T}$ est rectangle en $${R}$. On connaît $${nm[k1]}$ et $${nm[k2]}$ et on cherche la mesure de l'angle $\\widehat{${R}${A}${T}}$.`;
known = [k1, k2]; want = 'angle';
} else {
const k3 = sides.find(s => s !== k1 && s !== k2);
L[nm[k1]] = val(k1, 3, 8) + ' cm'; L[nm[k2]] = val(k2, 9, 14) + ' cm'; L[nm[k3]] = '?';
st = `${this._h3b_trigFig(V, A, L, nm[k3], '', this.randInt(0, 3))}Le triangle $${R}${A}${T}$ est rectangle en $${R}$. On connaît $${nm[k1]}$ et $${nm[k2]}$ et on cherche $${nm[k3]}$.`;
known = [k1, k2]; want = k3;
}
const pair = known.length === 2 && want === 'angle' ? known : known.length === 1 ? [known[0], want] : null;
const fnOf = p => (p.includes('hyp') ? (p.includes('adj') ? 'cos' : 'sin') : 'tan');
const nomF = { cos: 'Le cosinus', sin: 'Le sinus', tan: 'La tangente' };
const ang = `de l'angle $\\widehat{${R}${A}${T}}$`;
const good = pair ? `${nomF[fnOf(pair)]} ${ang}` : OUT.P;
const all = [OUT.P, ...['cos', 'sin', 'tan'].map(x => `${nomF[x]} ${ang}`)];
return this._h3b_mk({
title: 'Pythagore ou trigonométrie ?', type: 'mcq',
statement: st + '\n**Quel outil permet de répondre ?**',
options: [good, ...all.filter(o => o !== good)],
hint1: `Un angle aigu intervient-il (donné ou cherché) ? Si oui, nomme les côtés utiles par rapport à l'angle en $${A}$ : opposé, adjacent, hypoténuse.`,
hint2: pair
? `Pour l'angle $\\widehat{${R}${A}${T}}$ : $[${nm.adj}]$ est le côté adjacent, $[${nm.opp}]$ le côté opposé et $[${nm.hyp}]$ l'hypoténuse. Ici, $${nm[pair[0]]}$ et $${nm[pair[1]]}$ interviennent : choisis le rapport qui relie ces deux côtés. ${H2F}`
: "Ici, aucun angle aigu n'est donné ni cherché : seules des longueurs interviennent, et il s'agit de trouver le troisième côté d'un triangle rectangle.",
solution: pair
? `Un angle aigu intervient : on utilise la trigonométrie. Pour l'angle $\\widehat{${R}${A}${T}}$, $[${nm.adj}]$ est le côté adjacent, $[${nm.opp}]$ le côté opposé et $[${nm.hyp}]$ l'hypoténuse.\nLe rapport qui relie $${nm[pair[0]]}$ et $${nm[pair[1]]}$ est ${nomF[fnOf(pair)].toLowerCase()} : $\\${fnOf(pair)}(\\widehat{${R}${A}${T}}) = \\frac{${fnOf(pair) === 'cos' ? nm.adj : nm.opp}}{${fnOf(pair) === 'tan' ? nm.adj : nm.hyp}}$.`
: `Aucun angle aigu n'est donné ni cherché, et on connaît deux côtés du triangle rectangle : le théorème de Pythagore donne directement le troisième ($${nm.hyp}^2 = ${nm.adj}^2 + ${nm.opp}^2$).`,
_v: { k: 'G2bis.ratio', R, A, T, known, want }
});
};
const OUTILS = {
pyTh: 'Pythagore, puis Thalès', thPy: 'Thalès, puis Pythagore', trPy: 'Trigonométrie, puis Pythagore', pyTr: 'Pythagore, puis trigonométrie', trTh: 'Trigonométrie, puis Thalès', thTr: 'Thalès, puis trigonométrie',
rpTr: 'Réciproque de Pythagore, puis trigonométrie', rpPy: 'Réciproque de Pythagore, puis Pythagore', rtTh: 'Réciproque de Thalès, puis Thalès'
};
const RETOUR = { pyTh: 'thPy', thPy: 'pyTh', trPy: 'pyTr', pyTr: 'trPy', trTh: 'thTr', thTr: 'trTh', rpTr: 'rpPy', rpPy: 'pyTh', rtTh: 'thPy' };
const DETOUR = { pyTh: ['trTh'], thPy: ['thTr'], rpPy: ['rpTr'] };
const o2Ordre = () => {
const [A, B, C, D, M, N] = this.randChoice(['ABCDMN', 'EFGHRS', 'KLMPUV', 'RSTUIJ', 'PQRSMN']).split('');
const s = this.randChoice(Object.keys(OUTILS)), v = this.randInt(0, 1);
const deux = `Le triangle $${A}${B}${C}$ est rectangle en $${A}$. De l'autre côté de $[${B}${C}]$, on place un point $${D}$. Le point $${M}$ est sur $[${D}${B}]$, le point $${N}$ est sur $[${D}${C}]$, et $(${M}${N}) \\parallel (${B}${C})$.`;
const thales = `$${B}${C}$`, mn = `$${M}${N}$`;
const [texte, aide, corrige] = {
pyTh: () => [`${deux} On connaît $${A}${B}$, $${A}${C}$, $${D}${M}$ et $${D}${B}$. On veut calculer ${mn}.`,
`Pour obtenir ${mn} avec des quotients égaux, il faudrait connaître ${thales}. Dans quel autre triangle ce côté se trouve-t-il ?`,
`Pour calculer ${mn} dans le triangle $${D}${B}${C}$, il faut connaître ${thales}. On le calcule d'abord avec le théorème de Pythagore dans le triangle $${A}${B}${C}$, rectangle en $${A}$. Ensuite, le théorème de Thalès donne $\\frac{${M}${N}}{${B}${C}} = \\frac{${D}${M}}{${D}${B}}$, donc ${mn}.`],
thPy: () => [`${deux} On connaît $${D}${M}$, $${D}${B}$, ${mn} et $${A}${B}$. On veut calculer $${A}${C}$.`,
`$${A}${C}$ est un côté du triangle rectangle $${A}${B}${C}$ : il faudrait connaître aussi son hypoténuse ${thales}. Que permettent les droites parallèles ?`,
`Le théorème de Thalès, dans le triangle $${D}${B}${C}$, donne d'abord ${thales} : $\\frac{${M}${N}}{${B}${C}} = \\frac{${D}${M}}{${D}${B}}$. Ensuite, dans le triangle $${A}${B}${C}$ rectangle en $${A}$, on connaît l'hypoténuse et le côté $[${A}${B}]$ : le théorème de Pythagore donne $${A}${C}$.`],
trTh: () => [`${deux} On connaît $${A}${B}$, l'angle $\\widehat{${A}${B}${C}}$, $${D}${M}$ et $${D}${B}$. On veut calculer ${mn}.`,
`Pour obtenir ${mn} avec des quotients égaux, il faudrait connaître ${thales}. Dans quel triangle, avec quelles données, peut-on l'obtenir ?`,
`Dans le triangle $${A}${B}${C}$ rectangle en $${A}$, on connaît un angle aigu et son côté adjacent : le cosinus donne l'hypoténuse ${thales}. Ensuite, dans le triangle $${D}${B}${C}$, le théorème de Thalès donne $\\frac{${M}${N}}{${B}${C}} = \\frac{${D}${M}}{${D}${B}}$, donc ${mn}.`],
thTr: () => [`${deux} On connaît $${D}${M}$, $${D}${B}$, ${mn} et $${A}${B}$. On veut calculer la mesure de l'angle $\\widehat{${A}${B}${C}}$.`,
`Dans le triangle rectangle $${A}${B}${C}$, on ne connaît que $${A}${B}$. Quel autre côté les droites parallèles permettent-elles de calculer ?`,
`Le théorème de Thalès, dans le triangle $${D}${B}${C}$, donne d'abord ${thales}. Ensuite, dans le triangle $${A}${B}${C}$ rectangle en $${A}$, on connaît le côté adjacent à l'angle et l'hypoténuse : $\\cos(\\widehat{${A}${B}${C}}) = \\frac{${A}${B}}{${B}${C}}$ donne l'angle.`],
trPy: () => [v ? `Une falaise verticale $[${A}${B}]$ domine la mer, supposée horizontale. D'un bateau situé en $${D}$, on voit le sommet $${A}$ sous un angle $\\widehat{${A}${D}${B}}$ connu, et on connaît $${B}${D}$. Un second bateau est en $${C}$, avec $${B}${C}$ connu. On veut calculer la distance $${A}${C}$ du second bateau au sommet.`
: `Un poteau vertical $[${A}${B}]$ est planté en $${B}$ sur un sol horizontal. Un câble $[${A}${D}]$ fait avec le sol un angle $\\widehat{${A}${D}${B}}$ connu, et on connaît $${B}${D}$. Un second câble $[${A}${C}]$ est fixé au sol en $${C}$, avec $${B}${C}$ connu. On veut calculer la longueur $${A}${C}$.`,
`Pour calculer $${A}${C}$ dans le triangle $${A}${B}${C}$ rectangle en $${B}$, il faudrait connaître $${A}${B}$. Dans quel autre triangle rectangle peux-tu l'obtenir ?`,
`Dans le triangle $${A}${B}${D}$ rectangle en $${B}$, on connaît l'angle en $${D}$ et $${B}${D}$ : la tangente donne la hauteur $${A}${B}$. Ensuite, dans le triangle $${A}${B}${C}$ rectangle en $${B}$, on connaît $${A}${B}$ et $${B}${C}$ : le théorème de Pythagore donne $${A}${C}$.`],
pyTr: () => [v ? `Un drone part d'un point $${A}$ du sol, horizontal. Il va en ligne droite jusqu'en $${B}$, tourne à angle droit et va jusqu'en $${C}$, au ras du sol. Il monte ensuite à la verticale jusqu'en $${D}$. On connaît $${A}${B}$, $${B}${C}$ et $${C}${D}$. On veut calculer la mesure de l'angle $\\widehat{${C}${A}${D}}$ sous lequel on voit le drone depuis $${A}$.`
: `Le triangle $${A}${B}${C}$ est rectangle en $${B}$. Le triangle $${A}${C}${D}$ est rectangle en $${C}$. On connaît $${A}${B}$, $${B}${C}$ et $${C}${D}$. On veut calculer la mesure de l'angle $\\widehat{${C}${A}${D}}$.`,
`Dans le triangle $${A}${C}${D}$ rectangle en $${C}$, on ne connaît que $${C}${D}$. Quel autre côté peut-on calculer grâce au triangle $${A}${B}${C}$ ?`,
`Dans le triangle $${A}${B}${C}$ rectangle en $${B}$, le théorème de Pythagore donne d'abord $${A}${C}$. Ensuite, dans le triangle $${A}${C}${D}$ rectangle en $${C}$, on connaît le côté opposé et le côté adjacent à l'angle : $\\tan(\\widehat{${C}${A}${D}}) = \\frac{${C}${D}}{${A}${C}}$ donne l'angle.`],
rpTr: () => [`${v ? `Une voile a la forme d'un triangle $${A}${B}${C}$, dont on connaît les trois côtés et qui semble rectangle en $${A}$` : `On connaît les trois côtés d'un triangle $${A}${B}${C}$, qui semble rectangle en $${A}$`}. On veut calculer la mesure de l'angle $\\widehat{${A}${C}${B}}$ ${v ? 'pour découper le tissu' : 'avec un cosinus, un sinus ou une tangente'}.`,
`On cherche un angle, mais « semble rectangle » n'est pas une preuve. Que faut-il établir avant d'utiliser un rapport trigonométrique ?`,
`Pour utiliser un cosinus, un sinus ou une tangente, il faut un triangle rectangle. La réciproque du théorème de Pythagore, avec les trois côtés, prouve d'abord que $${A}${B}${C}$ est rectangle en $${A}$. Ensuite, un rapport trigonométrique donne l'angle.`],
rpPy: () => [v ? `Un mur $[${A}${B}]$ est posé en $${B}$ sur un sol plat ; $${C}$ est un point du sol. On connaît les trois côtés du triangle $${A}${B}${C}$. Un câble doit relier $${A}$ à un point $${D}$ du sol, sur la droite $(${B}${C})$, avec $${B}${D}$ connu. On veut calculer sa longueur $${A}${D}$, sans supposer que le mur est bien droit.`
: `On connaît les trois côtés d'un triangle $${A}${B}${C}$, qui semble rectangle en $${B}$. Le point $${D}$ est sur la droite $(${B}${C})$, et on connaît $${B}${D}$. On veut calculer la longueur $${A}${D}$.`,
`Dans le triangle $${A}${B}${D}$, on connaît $${A}${B}$ et $${B}${D}$. Que faudrait-il savoir de l'angle en $${B}$ pour calculer $${A}${D}$ ? Comment l'établir ?`,
`On prouve d'abord que le triangle $${A}${B}${C}$ est rectangle en $${B}$, avec la réciproque du théorème de Pythagore : ses trois côtés sont connus. Alors $(${A}${B})$ est perpendiculaire à $(${B}${C})$, et le triangle $${A}${B}${D}$ est rectangle en $${B}$ : le théorème de Pythagore donne $${A}${D}$.`],
rtTh: () => (v ? [`Les segments $[${A}${B}]$ et $[${C}${D}]$ se coupent en $${M}$. On connaît $${M}${A}$, $${M}${B}$, $${M}${C}$, $${M}${D}$ et $${A}${C}$. On veut d'abord prouver que $(${A}${C}) \\parallel (${B}${D})$, puis calculer $${B}${D}$.`,
'L\'énoncé demande d\'abord de prouver un parallélisme : ce n\'est donc pas encore une donnée. Quand il est prouvé, que permet-il de calculer ?',
`On compare $\\frac{${M}${A}}{${M}${B}}$ et $\\frac{${M}${C}}{${M}${D}}$ : s'ils sont égaux, la réciproque du théorème de Thalès prouve que les droites sont parallèles. Ensuite, le théorème de Thalès donne $${B}${D}$.`]
: [`Les points $${A}$, $${M}$, $${B}$ sont alignés dans cet ordre, ainsi que les points $${A}$, $${N}$, $${C}$. On connaît $${A}${M}$, $${A}${B}$, $${A}${N}$, $${A}${C}$ et $${B}${C}$. On veut d'abord prouver que $(${M}${N}) \\parallel (${B}${C})$, puis calculer ${mn}.`,
'L\'énoncé demande d\'abord de prouver un parallélisme : ce n\'est donc pas encore une donnée. Quand il est prouvé, que permet-il de calculer ?',
`On compare $\\frac{${A}${M}}{${A}${B}}$ et $\\frac{${A}${N}}{${A}${C}}$ : s'ils sont égaux, la réciproque du théorème de Thalès prouve que les droites sont parallèles. Ensuite, le théorème de Thalès donne ${mn}.`])
}[s]();
const autres = this.shuffle(Object.keys(OUTILS).filter((x) => x !== s && x !== RETOUR[s] && !(DETOUR[s] || []).includes(x)));
const choix = [...(DETOUR[s] || []).includes(RETOUR[s]) ? [] : [RETOUR[s]], ...autres].slice(0, 3);
const par = ['pyTh', 'thPy', 'trTh', 'thTr'].includes(s), angle = /tr/i.test(s);
const dit = (w) => {
const o = OUTILS[w];
if (s === 'rtTh') return 'L\'énoncé demande d\'abord de prouver que des droites sont parallèles. Quel outil sert à cela ?';
if (s[1] === 'p') return w[1] === 'p' ? 'Relis la question : cherche-t-on une longueur ou un angle ?' : `L'angle droit du triangle $${A}${B}${C}$ est-il donné, ou faut-il l'établir avant de s'en servir ?`;
if (w[1] === 'p') return 'L\'angle droit est déjà donné : on peut s\'en servir tout de suite, sans le prouver.';
if (w === 'rtTh') return par ? 'Les droites parallèles sont déjà données : on peut s\'en servir tout de suite, sans le prouver.' : 'Aucune droite parallèle n\'intervient ici. Cherche plutôt les triangles rectangles.';
if (!par && /Thalès/.test(o)) return 'Aucune droite parallèle n\'est donnée. Cherche deux triangles rectangles qui ont un côté en commun.';
if (!angle && /rigono/.test(o)) return 'Aucun angle aigu n\'est donné ni cherché : l\'énoncé ne parle que de longueurs.';
if (angle && !/rigono/.test(o)) return 'Un angle aigu intervient, donné ou cherché. Ces deux outils ne relient que des longueurs.';
if (o.split(',')[0] === OUTILS[s].split(',')[0]) return 'Fais la liste des données de l\'énoncé : avec ces deux outils, lesquelles ne serviraient jamais ?';
return 'Essaie de commencer par le premier outil de ce choix : connaît-on déjà toutes les longueurs dont il a besoin ?';
};
return this._h3b_mk({
title: 'Problème en deux étapes : dans quel ordre ?', type: 'mcq',
statement: `${texte}\n**Quels outils faut-il utiliser, et dans quel ordre ?**`,
options: [OUTILS[s], ...choix.map((x) => OUTILS[x])],
hint1: "Pars de la longueur (ou de l'angle) cherchée : de quelle donnée manquante as-tu besoin pour l'obtenir ? Calcule d'abord celle-là.",
hint2: aide,
solution: corrige,
fautes: choix.map((x) => ({ a: OUTILS[x], m: dit(x) })),
_v: { k: 'G2bis.ordre' }
});
};
const e3Pyth = () => {
const V = this._h3b_names3(); const [R, X, Y] = V;
if (Math.random() < 0.5) {
const a = this.randInt(3, 15), b = this.randInt(3, 15); const h = Math.sqrt(a * a + b * b);
if (this._h3b_edge(h, 1)) return e3Pyth();
const ex = Number.isInteger(h);
return this._h3b_mk({
title: 'Calculer une longueur',
statement: `${this._h3b_rtFig(R, X, Y, a, b, '?', 'hyp')}Le triangle $${R}${X}${Y}$ est rectangle en $${R}$, avec $${R}${X} = ${a}\\text{ cm}$ et $${R}${Y} = ${b}\\text{ cm}$.\n**Calculer $${X}${Y}$, en cm${ex ? '' : ', arrondie au dixième'}.**`,
answer: this._h3b_num(h, 1), hint1: "Repère l'angle droit, puis regarde les données : combien de côtés connais-tu ? Un angle aigu intervient-il ?", hint2: `Aucun angle aigu n'intervient et deux côtés sont connus. L'hypoténuse est $[${X}${Y}]$ : écris $${X}${Y}^2 = ${a}^2 + ${b}^2$.`,
solution: `Outil : le triangle est rectangle et on connaît deux côtés, sans angle aigu : **théorème de Pythagore**.\n$[${X}${Y}]$ est l'hypoténuse : $$${X}${Y}^2 = ${R}${X}^2 + ${R}${Y}^2 = ${a * a} + ${b * b} = ${a * a + b * b}$$\n$$${X}${Y} = \\sqrt{${a * a + b * b}} ${ex ? '=' : '\\approx'} ${f(rd(h, 1))}\\text{ cm}$$`,
_v: { k: 'G0.hyp', a, b, d: 1 }
});
}
const c = this.randInt(8, 20), l = this.randInt(3, c - 2); const s = Math.sqrt(c * c - l * l);
if (this._h3b_edge(s, 1)) return e3Pyth();
const ex = Number.isInteger(s);
return this._h3b_mk({
title: 'Calculer une longueur',
statement: `${this._h3b_rtFig(R, X, Y, l, '?', c, 's2')}Le triangle $${R}${X}${Y}$ est rectangle en $${R}$, avec $${X}${Y} = ${c}\\text{ cm}$ et $${R}${X} = ${l}\\text{ cm}$.\n**Calculer $${R}${Y}$, en cm${ex ? '' : ', arrondie au dixième'}.**`,
answer: this._h3b_num(s, 1), hint1: "Repère l'angle droit et l'hypoténuse : combien de côtés connais-tu ? Un angle aigu intervient-il ?", hint2: `Aucun angle aigu n'intervient et deux côtés sont connus. L'hypoténuse est $[${X}${Y}]$ : $${X}${Y}^2 = ${R}${X}^2 + ${R}${Y}^2$, donc $${R}${Y}^2 = ${c}^2 - ${l}^2$.`,
solution: `Outil : le triangle est rectangle et on connaît deux côtés, sans angle aigu : **théorème de Pythagore**.\n$[${X}${Y}]$ est l'hypoténuse : $${X}${Y}^2 = ${R}${X}^2 + ${R}${Y}^2$, donc $$${R}${Y}^2 = ${c * c} - ${l * l} = ${c * c - l * l}$$\n$$${R}${Y} = \\sqrt{${c * c - l * l}} ${ex ? '=' : '\\approx'} ${f(rd(s, 1))}\\text{ cm}$$`,
_v: { k: 'G0.cote', c, l, d: 1 }
});
};
const e3TrigLong = () => {
const V = this._h3b_names3(); const [R, A, T] = V;
const a = this.randInt(20, 70);
const c = this.randChoice(['adjFromHyp', 'oppFromHyp', 'oppFromAdj', 'hypFromAdj', 'hypFromOpp', 'adjFromOpp']);
const k = this.randInt(4, 15);
const nm = { adj: R + A, opp: R + T, hyp: A + T };
const [unk, kn, fn] = { adjFromHyp: ['adj', 'hyp', 'cos'], oppFromHyp: ['opp', 'hyp', 'sin'], oppFromAdj: ['opp', 'adj', 'tan'], hypFromAdj: ['hyp', 'adj', 'cos'], hypFromOpp: ['hyp', 'opp', 'sin'], adjFromOpp: ['adj', 'opp', 'tan'] }[c];
const tr = { cos: cosD, sin: sinD, tan: tanD }[fn](a);
const divide = unk === 'hyp' || (fn === 'tan' && unk === 'adj');
const res = divide ? k / tr : k * tr;
if (this._h3b_edge(res, 1)) return e3TrigLong();
const L = {}; L[nm[kn]] = k + ' cm'; L[nm[unk]] = '?';
const nomF = { cos: 'cosinus', sin: 'sinus', tan: 'tangente' }[fn];
const num = fn === 'cos' ? nm.adj : nm.opp, den = fn === 'tan' ? nm.adj : nm.hyp;
return this._h3b_mk({
title: 'Calculer une longueur',
statement: `${this._h3b_trigFig(V, A, L, nm[unk], a + '°', this.randInt(0, 3))}Le triangle $${R}${A}${T}$ est rectangle en $${R}$, avec $\\widehat{${R}${A}${T}} = ${a}^\\circ$ et $${nm[kn]} = ${k}\\text{ cm}$.\n**Calculer $${nm[unk]}$, en cm, arrondie au dixième.**`,
answer: this._h3b_num(res, 1), hint1: "Un seul côté est connu, mais l'énoncé donne aussi un angle aigu : quel outil relie un angle et des longueurs ?", hint2: `Pour l'angle $\\widehat{${R}${A}${T}}$, $${nm[kn]}$ est ${COTE[kn]} et $${nm[unk]}$ est ${COTE[unk]} : quel rapport relie ces deux côtés ? ${H2F}`,
solution: `Outil : le triangle est rectangle et un angle aigu est donné, avec un seul côté connu : **trigonométrie** (Pythagore exigerait deux côtés).\nPour l'angle $\\widehat{${R}${A}${T}}$, on relie $${nm[kn]}$ et $${nm[unk]}$ avec ${fn === 'tan' ? 'la' : 'le'} ${nomF} : $$\\${fn}(${a}^\\circ) = \\frac{${num === nm[kn] ? k : num}}{${den === nm[kn] ? k : den}}$$\n${divide ? `$${nm[unk]} = \\frac{${k}}{\\${fn}(${a}^\\circ)}` : `$${nm[unk]} = ${k} \\times \\${fn}(${a}^\\circ)`} \\approx ${f(rd(res, 1))}\\text{ cm}$.`,
_v: { k: 'G2.longueur', c, a, len: k }
});
};
const e3TrigAngle = () => {
const V = this._h3b_names3(); const [R, A, T] = V;
const fn = this.randChoice(['cos', 'sin', 'tan']);
let x, y; do { x = this.randInt(3, 15); y = this.randInt(3, 15); } while (x === y || (fn !== 'tan' && x >= y));
const nm = { adj: R + A, opp: R + T, hyp: A + T };
const k1 = fn === 'cos' ? 'adj' : 'opp', k2 = fn === 'tan' ? 'adj' : 'hyp';
const a = { cos: Math.acos, sin: Math.asin, tan: Math.atan }[fn](x / y) * 180 / Math.PI;
if (Math.abs(a % 1 - 0.5) < 0.05) return e3TrigAngle();
const L = {}; L[nm[k1]] = x + ' cm'; L[nm[k2]] = y + ' cm';
return this._h3b_mk({
title: 'Calculer un angle',
statement: `${this._h3b_trigFig(V, A, L, '', '?', this.randInt(0, 3))}Le triangle $${R}${A}${T}$ est rectangle en $${R}$, avec $${nm[k1]} = ${x}\\text{ cm}$ et $${nm[k2]} = ${y}\\text{ cm}$.\n**Calculer la mesure de l'angle $\\widehat{${R}${A}${T}}$, arrondie au degré.**`,
answer: String(Math.round(a)), hint1: "On cherche un angle, pas une longueur : quel outil relie les côtés d'un triangle rectangle à ses angles ?", hint2: `Pour l'angle $\\widehat{${R}${A}${T}}$, $${nm[k1]}$ est ${COTE[k1]} et $${nm[k2]}$ est ${COTE[k2]} : quel rapport relie ces deux côtés ? ${H2F}`,
solution: `Outil : on cherche un angle dans un triangle rectangle : **trigonométrie**.\nPour l'angle $\\widehat{${R}${A}${T}}$, $[${nm[k1]}]$ est ${k1 === 'adj' ? 'le côté adjacent' : 'le côté opposé'} et $[${nm[k2]}]$ ${k2 === 'hyp' ? "l'hypoténuse" : 'le côté adjacent'} : $$\\${fn}(\\widehat{${R}${A}${T}}) = \\frac{${x}}{${y}}$$\n$$\\widehat{${R}${A}${T}} = \\operatorname{Arc${fn}}\\left(\\frac{${x}}{${y}}\\right) \\approx ${Math.round(a)}^\\circ$$`,
_v: { k: 'G2.angle2', fn, x, y }
});
};
const e3Thales = () => {
const { p, q } = this._h3b_thRatio(); const u = this.randInt(1, 3), w = this.randInt(2, 6);
if (Math.random() < 0.35) {
const OA = p * u, OB = q * u, OC = p * w, OD = q * w;
return this._h3b_mk({
title: 'Calculer une longueur',
statement: `${this.buildThalesPapillonSvg({ lengths: { OA, OB, OC, OD: '?' } })}Les droites $(AB)$ et $(CD)$ se coupent en $O$ et les droites $(AC)$ et $(BD)$ sont parallèles. On donne $OA = ${OA}\\text{ cm}$, $OB = ${OB}\\text{ cm}$ et $OC = ${OC}\\text{ cm}$.\n**Calculer $OD$, en cm.**`,
answer: String(OD), hint1: "Repère les droites parallèles et les deux sécantes : quelles longueurs sont proportionnelles ?", hint2: `Le parallélisme est donné : théorème de Thalès dans les triangles $OAC$ et $OBD$. Écris $\\frac{OA}{OB} = \\frac{OC}{OD}$, puis remplace par $\\frac{${OA}}{${OB}} = \\frac{${OC}}{OD}$.`,
solution: `Outil : deux droites parallèles coupées par deux sécantes : **théorème de Thalès**.\n$$\\frac{OA}{OB} = \\frac{OC}{OD} = \\frac{AC}{BD} \\quad \\text{donc} \\quad \\frac{${OA}}{${OB}} = \\frac{${OC}}{OD}$$\n$$OD = \\frac{${OB} \\times ${OC}}{${OA}} = ${OD}\\text{ cm}$$`,
_v: { k: 'G2bis.prop', a: OB, b: OA, c: OC }
});
}
const AM = p * u, AB = q * u, wantMN = Math.random() < 0.5;
const BC = q * w, MN = p * w, AC = q * w, AN = p * w;
const lg = wantMN ? { AM, AB, BC, MN: '?' } : { AM, AB, AC, AN: '?' };
return this._h3b_mk({
title: 'Calculer une longueur',
statement: `${this.buildThalesEmboiteSvg({ lengths: lg })}Dans le triangle $ABC$, $M \\in [AB]$, $N \\in [AC]$ et $(MN) \\parallel (BC)$. On donne $AM = ${AM}\\text{ cm}$, $AB = ${AB}\\text{ cm}$ et ${wantMN ? `$BC = ${BC}` : `$AC = ${AC}`}\\text{ cm}$.\n**Calculer $${wantMN ? 'MN' : 'AN'}$, en cm.**`,
answer: String(wantMN ? MN : AN), hint1: "Repère les droites parallèles et les deux sécantes : quelles longueurs sont proportionnelles ?", hint2: `Le parallélisme est donné : théorème de Thalès dans les triangles $AMN$ et $ABC$. Ici, $\\frac{AM}{AB} = \\frac{${wantMN ? 'MN' : 'AN'}}{${wantMN ? 'BC' : 'AC'}}$ : remplace par les longueurs connues.`,
solution: `Outil : deux droites parallèles coupées par deux sécantes : **théorème de Thalès**.\n$$\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC} \\quad \\text{donc} \\quad \\frac{${AM}}{${AB}} = \\frac{${wantMN ? 'MN' : 'AN'}}{${wantMN ? BC : AC}}$$\n$$${wantMN ? 'MN' : 'AN'} = \\frac{${AM} \\times ${wantMN ? BC : AC}}{${AB}} = ${wantMN ? MN : AN}\\text{ cm}$$`,
_v: { k: 'G2bis.prop', a: wantMN ? BC : AC, b: AB, c: AM }
});
};
const e3RecipP = () => {
const V = this._h3b_names3();
const tr = this.randChoice(this._h3b_triples(30, true)).slice();
const isR = Math.random() < 0.55;
if (!isR) tr[2] = +(tr[2] + this.randChoice([-0.5, 0.5, 1].filter((d) => tr[2] + d > tr[1] && tr[2] + d < tr[0] + tr[1]))).toFixed(2);
const sides = {}; sides[V[1] + V[2]] = tr[2]; sides[V[0] + V[1]] = tr[0]; sides[V[0] + V[2]] = tr[1];
const order = this.shuffle(Object.keys(sides));
const big = V[1] + V[2], s1 = V[0] + V[1], s2 = V[0] + V[2];
const c2 = sq(tr[2]), sum = +(sq(tr[0]) + sq(tr[1])).toFixed(4);
const opts = [`Oui, il est rectangle en $${V[0]}$`, `Oui, il est rectangle en $${V[1]}$`, `Oui, il est rectangle en $${V[2]}$`, `Non, il n'est pas rectangle`];
const good = isR ? opts[0] : opts[3];
return this._h3b_mk({
title: 'Ce triangle est-il rectangle ?', type: 'mcq',
statement: `${triSides(V, tr[2], tr[0], tr[1])}Le triangle $${V.join('')}$ est tel que ${order.map(k => `$${k} = ${f(sides[k])}\\text{ cm}$`).join(', ')}.\n**Ce triangle est-il rectangle ? Si oui, en quel sommet ?**`,
options: [good, ...opts.filter(o => o !== good)],
hint1: "On ne sait pas si le triangle est rectangle : compare le carré du plus grand côté à la somme des carrés des deux autres.", hint2: `Le plus grand côté est $[${big}]$, donc $${big}^2 = ${f(c2)}$. Calcule maintenant $${s1}^2 + ${s2}^2$ et compare : en cas d'égalité, l'angle droit est en face du plus grand côté.`,
solution: `Outil : on connaît les trois côtés et on veut savoir si le triangle est rectangle : **réciproque (ou contraposée) de Pythagore**.\nLe plus grand côté est $[${big}]$ : $${big}^2 = ${f(c2)}$ et $${s1}^2 + ${s2}^2 = ${f(sq(tr[0]))} + ${f(sq(tr[1]))} = ${f(sum)}$.\n` +
(isR ? `Les deux résultats sont égaux : d'après la réciproque du théorème de Pythagore, le triangle est rectangle en $${V[0]}$.` : `$${f(c2)} \\neq ${f(sum)}$ : d'après la contraposée du théorème de Pythagore, le triangle n'est pas rectangle.`),
_v: { k: 'G0.recip', V, s: sides }
});
};
const e3RecipT = () => {
const { p, q } = this._h3b_thRatio(), donnees = this.randChoice(['entier', 'entier', 'morceaux', 'morceaux', 'bases', 'bases', 'bases', 'bases']), bases = donnees === 'bases';
let u = this.randInt(1, 3), w = this.randInt(2, 5, [u]);
if (bases) [u, w] = [Math.max(u, w), Math.min(u, w)];
const egal = Math.random() < (bases ? 0.68 : 0.62), AM = p * u, AB = q * u, C = q * w; let N = p * w;
if (!egal) N += N > 1 ? this.randChoice([-1, 1]) : 1;
if (N >= C) return e3RecipT();
const L = donnees === 'morceaux' ? { AM, MB: AB - AM, AN: N, NC: C - N } : bases ? { AM, AB, MN: N, BC: C } : { AM, AB, AN: N, AC: C }, [n, g] = bases ? ['MN', 'BC'] : ['AN', 'AC'];
const rep = ['Oui, $(MN)$ et $(BC)$ sont parallèles', 'Non, $(MN)$ et $(BC)$ ne sont pas parallèles', 'On ne peut pas conclure avec ces longueurs'], bon = egal ? (bases ? 2 : 0) : 1;
const croix = `$${AM} \\times ${C}$ et $${N} \\times ${AB}$`, quotients = `$\\frac{AM}{AB} = \\frac{${AM}}{${AB}}$ et $\\frac{${n}}{${g}} = \\frac{${N}}{${C}}$`;
return this._h3b_mk({
title: 'Ces droites sont-elles parallèles ?', type: 'mcq',
statement: `${this.buildThalesEmboiteSvg({ lengths: L })}*La figure n'est pas à l'échelle.* Les points $A$, $M$, $B$ d'une part et $A$, $N$, $C$ d'autre part sont alignés dans cet ordre. On donne ${Object.keys(L).map((k, i) => `${i === 3 ? 'et ' : ''}$${k} = ${L[k]}\\text{ cm}$`).join(', ').replace(', et', ' et')}.\n**Les droites $(MN)$ et $(BC)$ sont-elles parallèles ?**`,
options: [rep[bon], ...rep.filter((x, i) => i !== bon)],
hint1: 'Le parallélisme n\'est pas donné, c\'est la question. Repère d\'abord sur quelles droites sont prises les quatre longueurs.',
hint2: `${donnees === 'morceaux' ? `Calcule d'abord $AB = ${AB}\\text{ cm}$ et $AC = ${C}\\text{ cm}$. ` : ''}Compare ${quotients} par les produits en croix : calcule ${croix}. Relis ensuite le théorème de Thalès et sa réciproque : que permettent-ils de dire avec ces longueurs ?`,
solution: (donnees === 'morceaux' ? `On calcule d'abord les côtés : $AB = ${AM} + ${AB - AM} = ${AB}\\text{ cm}$ et $AC = ${N} + ${C - N} = ${C}\\text{ cm}$.\n` : '') +
`On compare ${quotients} par les produits en croix : $${AM} \\times ${C} = ${AM * C}$ et $${N} \\times ${AB} = ${N * AB}$.\n` +
(!egal ? `Les quotients sont différents. Si les droites étaient parallèles, le théorème de Thalès donnerait des quotients égaux : $(MN)$ et $(BC)$ ne sont pas parallèles (**contraposée de Thalès**).`
: !bases ? 'Les quotients sont égaux, avec des points alignés dans le même ordre : d\'après la **réciproque du théorème de Thalès**, $(MN) \\parallel (BC)$.'
: `Les quotients sont égaux. Mais la réciproque de Thalès demande $\\frac{AM}{AB}$ et $\\frac{AN}{AC}$, avec des longueurs prises sur les deux sécantes. Ici, on ne connaît ni $AN$ ni $AC$.\nLe compas le montre : le cercle de centre $M$ et de rayon $${N}\\text{ cm}$ peut couper $[AC]$ en deux points. Un seul donne une parallèle à $(BC)$. **On ne peut pas conclure.**`),
_v: { k: 'G2bis.recipT' }
});
};
const p4PyTh = () => {
const tr = this.randChoice([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20]]);
const sw = Math.random() < 0.5; const AB = sw ? tr[1] : tr[0], AC = sw ? tr[0] : tr[1], BC = tr[2];
const AM = this.randChoice([1, 2, 3, 4, 5, 6].filter(x => x < AB)); const MN = BC * AM / AB;
if (this._h3b_edge(MN, 1)) return p4PyTh();
return this._h3b_mk({
title: 'Problème : calculer une longueur',
statement: `${this.buildThalesEmboiteSvg({ lengths: { AB, AC, AM, MN: '?' } })}Le triangle $ABC$ est rectangle en $A$ (la figure n'est pas à l'échelle). $M \\in [AB]$, $N \\in [AC]$ et $(MN) \\parallel (BC)$. On donne $AB = ${AB}\\text{ cm}$, $AC = ${AC}\\text{ cm}$ et $AM = ${AM}\\text{ cm}$.\n**Calculer $MN$, en cm, arrondie au dixième si nécessaire.**`,
answer: this._h3b_num(MN, 1),
hint1: "Pour obtenir $MN$ avec les rapports égaux, il te manque une longueur du grand triangle : calcule-la d'abord.",
hint2: `Dans le triangle $ABC$ rectangle en $A$ : $BC^2 = ${AB}^2 + ${AC}^2$. Ensuite, comme $(MN) \\parallel (BC)$ : $\\frac{AM}{AB} = \\frac{MN}{BC}$.`,
solution: `Étape 1 (Pythagore, triangle $ABC$ rectangle en $A$) : $BC^2 = AB^2 + AC^2 = ${AB * AB} + ${AC * AC} = ${BC * BC}$, donc $BC = ${BC}\\text{ cm}$.\nÉtape 2 (Thalès, $(MN) \\parallel (BC)$) : $\\frac{AM}{AB} = \\frac{MN}{BC}$, donc $$MN = \\frac{${AM} \\times ${BC}}{${AB}} ${Number.isInteger(MN * 10) ? '=' : '\\approx'} ${f(rd(MN, 1))}\\text{ cm}$$`,
_v: { k: 'G2bis.pyTh', AB, AC, AM }
});
};
const p4ThPy = () => {
const { p, q } = this._h3b_thRatio(); const u = this.randInt(1, 3);
const AM = p * u, AB = q * u; const MN = this.randInt(Math.ceil(AM * 0.6) + 1, AM + 6);
const BC = MN * AB / AM; if (BC <= AB + 0.5) return p4ThPy();
const AC = Math.sqrt(BC * BC - AB * AB); if (this._h3b_edge(AC, 1)) return p4ThPy();
return this._h3b_mk({
title: 'Problème : calculer une longueur',
statement: `${this.buildThalesEmboiteSvg({ lengths: { AM, AB, MN, AC: '?' } })}Le triangle $ABC$ est rectangle en $A$ (la figure n'est pas à l'échelle). $M \\in [AB]$, $N \\in [AC]$ et $(MN) \\parallel (BC)$. On donne $AM = ${AM}\\text{ cm}$, $AB = ${AB}\\text{ cm}$ et $MN = ${MN}\\text{ cm}$.\n**Calculer $AC$, en cm, arrondie au dixième.**`,
answer: this._h3b_num(AC, 1),
hint1: "Commence par la longueur du grand triangle que les rapports égaux permettent d'obtenir, puis travaille dans le triangle rectangle $ABC$. Garde les valeurs exactes jusqu'au bout.",
hint2: `Comme $(MN) \\parallel (BC)$ : $\\frac{AM}{AB} = \\frac{MN}{BC}$ donne $BC$. Ensuite, le triangle $ABC$ est rectangle en $A$ et $[BC]$ est son hypoténuse : $AC^2 = BC^2 - AB^2$.`,
solution: `Étape 1 (Thalès, $(MN) \\parallel (BC)$) : $\\frac{AM}{AB} = \\frac{MN}{BC}$, donc $BC = \\frac{${AB} \\times ${MN}}{${AM}} ${Number.isInteger(rd(BC * 1e4, 6)) ? '=' : '\\approx'} ${f(rd(BC, 4), 4)}\\text{ cm}$.\nÉtape 2 (Pythagore, triangle $ABC$ rectangle en $A$, hypoténuse $[BC]$) : $AC^2 = BC^2 - AB^2 = ${f(sq(BC), 4)} - ${AB * AB} = ${f(rd(BC * BC - AB * AB, 4), 4)}$.\n$$AC = \\sqrt{${f(rd(BC * BC - AB * AB, 4), 4)}} \\approx ${f(rd(AC, 1))}\\text{ cm}$$`,
_v: { k: 'G2bis.thPy', AM, AB, MN }
});
};
const p4TrPy = () => {
const d = this.randChoice([3, 4, 5, 6, 8]), a = this.randInt(35, 65), c = this.randChoice([2, 3, 4, 5, 6, 7]);
const AB = d * tanD(a), AC = Math.sqrt(AB * AB + c * c);
if (this._h3b_edge(AC, 1)) return p4TrPy();
return this._h3b_mk({
title: 'Problème : les câbles du poteau',
statement: `Un poteau vertical $[AB]$ est planté en $B$ sur un sol horizontal. Un premier câble $[AD]$ est fixé au sol en $D$, à $${d}\\text{ m}$ du pied du poteau, et fait un angle $\\widehat{ADB} = ${a}^\\circ$ avec le sol. Un second câble $[AC]$ est fixé au sol en $C$, à $${c}\\text{ m}$ du pied du poteau.\n**Calculer la longueur du second câble $AC$, en m, arrondie au dixième.**`,
answer: this._h3b_num(AC, 1),
hint1: "Fais un schéma : il y a deux triangles rectangles en $B$. Dans lequel peux-tu calculer la hauteur $AB$ ? Garde sa valeur exacte (ou en mémoire) pour la suite.",
hint2: `Dans le triangle $ABD$ rectangle en $B$ : $\\tan(\\widehat{ADB}) = \\frac{AB}{BD}$ permet d'obtenir $AB$. Ensuite, dans le triangle $ABC$ rectangle en $B$ : $AC^2 = AB^2 + BC^2$.`,
solution: `Étape 1 (trigonométrie, triangle $ABD$ rectangle en $B$) : pour l'angle en $D$, $[BD]$ est le côté adjacent et $[AB]$ le côté opposé : $$AB = ${d} \\times \\tan(${a}^\\circ) \\approx ${f(rd(AB, 3), 3)}\\text{ m}$$\nÉtape 2 (Pythagore, triangle $ABC$ rectangle en $B$) : $$AC^2 = AB^2 + BC^2 \\approx ${f(rd(AB * AB, 3), 3)} + ${c * c} \\quad \\text{donc} \\quad AC \\approx ${f(rd(AC, 1))}\\text{ m}$$`,
_v: { k: 'G2bis.trPy', d, a, c }
});
};
const p4RpTr = () => {
const tr = this.randChoice([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 12, 15], [12, 16, 20]]);
const sw = Math.random() < 0.5; const EF = sw ? tr[1] : tr[0], FG = sw ? tr[0] : tr[1], EG = tr[2];
const ang = Math.acos(FG / EG) * 180 / Math.PI; if (Math.abs(ang % 1 - 0.5) < 0.05) return p4RpTr();
return this._h3b_mk({
title: 'Problème : calculer un angle',
statement: `${triSides(['F', 'E', 'G'], EG, EF, FG)}Le triangle $EFG$ est tel que $EF = ${EF}\\text{ cm}$, $FG = ${FG}\\text{ cm}$ et $EG = ${EG}\\text{ cm}$.\n**Calculer la mesure de l'angle $\\widehat{EGF}$, arrondie au degré.**`,
answer: String(Math.round(ang)),
hint1: "Les formules de trigonométrie ne s'appliquent que dans un triangle rectangle : commence par le démontrer.",
hint2: `Compare $EG^2$ (carré du plus grand côté) à $EF^2 + FG^2$. Une fois l'angle droit en $F$ établi, pour l'angle en $G$, $[FG]$ est le côté adjacent et $[EG]$ l'hypoténuse : quel rapport les relie ? ${H2F}`,
solution: `Étape 1 (réciproque de Pythagore) : le plus grand côté est $[EG]$ : $EG^2 = ${EG * EG}$ et $EF^2 + FG^2 = ${EF * EF} + ${FG * FG} = ${EF * EF + FG * FG}$. Ils sont égaux, donc le triangle $EFG$ est rectangle en $F$.\nÉtape 2 (trigonométrie) : pour l'angle en $G$, $[FG]$ est le côté adjacent et $[EG]$ l'hypoténuse : $$\\cos(\\widehat{EGF}) = \\frac{${FG}}{${EG}} \\quad \\text{donc} \\quad \\widehat{EGF} = \\operatorname{Arccos}\\left(\\frac{${FG}}{${EG}}\\right) \\approx ${Math.round(ang)}^\\circ$$`,
_v: { k: 'G2bis.rpTr', adj: FG, hyp: EG }
});
};
const fam = {
1: [o1Pyth, [o1TrigLong, 0.6], [o1TrigAngle, 0.6], o1Thales, [o1RecipP, 0.8], [o1RecipT, 0.8]],
2: [[o2Ctx, 1.6], [o2Ratio, 1.2], [o2Ordre, 0.8], [o1TrigAngle, 0.4], [o1RecipP, 0.3], [o1RecipT, 0.3]],
3: [e3Pyth, e3TrigLong, [e3TrigAngle, 0.8], e3Thales, [e3RecipP, 0.6], [e3RecipT, 0.6]],
4: [p4PyTh, p4ThPy, p4TrPy, p4RpTr, [e3TrigLong, 0.4], [e3Thales, 0.3], [e3Pyth, 0.3]]
};
const q = this._h3b_pick(fam[t]);
q.chapterId = 'G2bis'; q.tier = t;
return q;
},
generateG7(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const f = (x, d = 6) => this._h3b_f(x, d);
const H2D = "Rappel : deux triangles sont semblables lorsque leurs angles sont deux à deux de même mesure ; comme la somme des angles d'un triangle vaut $180^\\circ$, il suffit de vérifier deux paires d'angles.";
const H2P = "Rappel : si deux triangles sont semblables, les longueurs de leurs côtés homologues (opposés à des angles de même mesure) sont proportionnelles : on passe de l'un à l'autre en multipliant par le même coefficient $k$.";
const pairs = () => { const g = this.randChoice([['ABC', 'DEF'], ['ABC', 'MNP'], ['RST', 'UVW'], ['EFG', 'IJK'], ['KLM', 'PQR']]); return [g[0].split(''), g[1].split('')]; };
const third = () => {
const [T1, T2] = pairs(); const a = this.randInt(30, 80), b = this.randInt(30, 150 - a); const c = 180 - a - b;
return this._h3b_mk({
title: 'Angles de deux triangles semblables',
statement: `Les triangles $${T1.join('')}$ et $${T2.join('')}$ sont semblables, avec $\\widehat{${T1[0]}} = \\widehat{${T2[0]}}$, $\\widehat{${T1[1]}} = \\widehat{${T2[1]}}$ et $\\widehat{${T1[2]}} = \\widehat{${T2[2]}}$. Dans le triangle $${T1.join('')}$ : $\\widehat{${T1[0]}} = ${a}^\\circ$ et $\\widehat{${T1[1]}} = ${b}^\\circ$.\n**Quelle est la mesure de l'angle $\\widehat{${T2[2]}}$, en degrés ?**`,
answer: String(c),
hint1: `L'angle $\\widehat{${T2[2]}}$ a la même mesure que $\\widehat{${T1[2]}}$ : calcule cet angle dans le triangle $${T1.join('')}$.`,
hint2: "Rappel : la somme des mesures des angles d'un triangle vaut $180^\\circ$ ; deux triangles semblables ont leurs angles deux à deux de même mesure.",
solution: `Dans le triangle $${T1.join('')}$ : $\\widehat{${T1[2]}} = 180 - ${a} - ${b} = ${c}$ degrés.\nLes triangles étant semblables, $\\widehat{${T2[2]}} = \\widehat{${T1[2]}} = ${c}^\\circ$.`,
_v: { k: 'G7.third', a, b }
});
};
const semAngles = (hard) => () => {
const [T1, T2] = pairs(); const a = this.randInt(30, 80), b = this.randInt(30, 140 - a); const c = 180 - a - b;
const yes = Math.random() < 0.55;
let g1, g2;
if (yes) { [g1, g2] = hard ? this.shuffle([a, c]) : this.shuffle([a, b]); } else { g1 = a; g2 = b + this.randChoice([-6, -4, 4, 6, 10]); if (g2 === c || g1 + g2 >= 175) g2 = b + 5; }
const good = yes ? 'Oui : leurs angles sont deux à deux de même mesure' : 'Non : leurs angles ne sont pas deux à deux de même mesure';
const opts = [good, yes ? 'Non : leurs angles ne sont pas deux à deux de même mesure' : 'Oui : leurs angles sont deux à deux de même mesure', "Oui : il suffit d'un angle commun", 'On ne peut pas conclure sans les longueurs des côtés'];
const c2 = 180 - g1 - g2;
return this._h3b_mk({
title: hard ? 'Démontrer que deux triangles sont semblables (calcul d\'angle)' : 'Deux triangles sont-ils semblables ?', type: 'mcq',
statement: `Dans le triangle $${T1.join('')}$ : $\\widehat{${T1[0]}} = ${a}^\\circ$ et $\\widehat{${T1[1]}} = ${b}^\\circ$.\nDans le triangle $${T2.join('')}$ : $\\widehat{${T2[0]}} = ${g1}^\\circ$ et $\\widehat{${T2[1]}} = ${g2}^\\circ$.\n**Ces deux triangles sont-ils semblables ?**`,
options: opts,
hint1: "Calcule le troisième angle de chaque triangle, puis compare les deux listes de trois angles (dans n'importe quel ordre).",
hint2: H2D,
solution: `Troisième angle de $${T1.join('')}$ : $180 - ${a} - ${b} = ${c}$ ; ses angles sont ${a}°, ${b}° et ${c}°.\nTroisième angle de $${T2.join('')}$ : $180 - ${g1} - ${g2} = ${c2}$ ; ses angles sont ${g1}°, ${g2}° et ${c2}°.\n${yes ? 'Les angles sont les mêmes deux à deux : les triangles sont **semblables**.' : 'Les angles ne sont pas les mêmes : les triangles **ne sont pas semblables**.'}`,
_v: { k: 'G7.semAngles', a, b, g1, g2 }
});
};
const homol = () => {
const [T1, T2] = pairs(); const perm = this.shuffle([0, 1, 2]);
const n2 = [0, 1, 2].map(i => T2[perm[i]]);
const i = this.randInt(0, 2), j = (i + 1 + this.randInt(0, 1)) % 3;
const side = [T1[i], T1[j]].sort().join('');
const good = [n2[i], n2[j]].sort().join('');
const allS = [[T2[0], T2[1]], [T2[1], T2[2]], [T2[0], T2[2]]].map(p => p.join(''));
const opts = [`$[${good}]$`, ...allS.filter(x => x.split('').sort().join('') !== good).map(x => `$[${x}]$`), 'On ne peut pas savoir sans les longueurs'];
const k = this.randChoice([0.8, 1.2, 1.4]);
return this._h3b_mk({
title: 'Associer côtés homologues', type: 'mcq',
statement: `${this._h3b_figSim(T1, n2, k, {}, {}, Math.random() < 0.5)}Sur la figure, les angles codés de la même façon ont la même mesure : les triangles $${T1.join('')}$ et $${T2.join('')}$ sont semblables.\n**Quel est le côté homologue du côté $[${side}]$ ?**`,
options: opts,
hint1: `Repère les sommets homologues de $${T1[i]}$ et de $${T1[j]}$ (même codage d'angle) : le côté homologue joint ces deux sommets.`,
hint2: "Rappel : dans deux triangles semblables, les sommets homologues sont ceux des angles de même mesure ; un côté homologue joint deux sommets homologues (c'est aussi le côté opposé à l'angle homologue).",
solution: `L'angle en $${T1[i]}$ est codé comme l'angle en $${n2[i]}$, et l'angle en $${T1[j]}$ comme l'angle en $${n2[j]}$.\nLe côté $[${side}]$ a donc pour homologue $[${good}]$.`,
_v: { k: 'G7.homol', T2, perm, i, j }
});
};
const coefK = () => {
const [T1, T2] = pairs(); const k = this.randChoice([1.5, 2, 2.5, 3, 0.5, 0.75, 1.25, 4]); const a = this.randChoice([2, 4, 6, 8, 10, 12]);
const b = a * k;
return this._h3b_mk({
title: "Coefficient d'agrandissement ou de réduction",
statement: `Les triangles $${T1.join('')}$ et $${T2.join('')}$ sont semblables ; les côtés $[${T1[0]}${T1[1]}]$ et $[${T2[0]}${T2[1]}]$ sont homologues, avec $${T1[0]}${T1[1]} = ${a}\\text{ cm}$ et $${T2[0]}${T2[1]} = ${f(b)}\\text{ cm}$.\n**Par quel nombre $k$ faut-il multiplier les longueurs du triangle $${T1.join('')}$ pour obtenir celles du triangle $${T2.join('')}$ ?**`,
answer: this._h3b_num(k, 4),
hint1: "Le coefficient s'obtient en divisant une longueur du triangle d'arrivée par la longueur homologue du triangle de départ.",
hint2: H2P,
solution: `$$k = \\frac{${T2[0]}${T2[1]}}{${T1[0]}${T1[1]}} = \\frac{${f(b)}}{${a}} = ${f(k)}$$\n${k > 1 ? "C'est un agrandissement" : "C'est une réduction"} de coefficient $${f(k)}$.`,
_v: { k: 'G7.coefK', a, b }
});
};
const calcSide = () => {
const [T1, T2] = pairs(); const k = this.randChoice([1.5, 2, 2.5, 3, 0.5, 1.2, 0.8]); const a = this.randChoice([4, 5, 6, 8, 10]); const c = this.randChoice([3, 7, 9, 12, 14, 15]);
const b = a * k, d = c * k;
return this._h3b_mk({
title: "Calculer une longueur dans des triangles semblables",
statement: `${this._h3b_figSim(T1, T2, k, { '01': `${a} cm`, '12': `${c} cm` }, { '01': `${this._h3b_ft(b)} cm`, '12': '?' })}Les triangles $${T1.join('')}$ et $${T2.join('')}$ sont semblables (angles codés de la même façon ; la figure n'est pas à l'échelle). On donne $${T1[0]}${T1[1]} = ${a}\\text{ cm}$, $${T1[1]}${T1[2]} = ${c}\\text{ cm}$ et $${T2[0]}${T2[1]} = ${f(b)}\\text{ cm}$.\n**Calculer $${T2[1]}${T2[2]}$, en cm.**`,
answer: this._h3b_num(d, 4),
hint1: `Calcule le coefficient qui fait passer de $${T1[0]}${T1[1]}$ à son homologue $${T2[0]}${T2[1]}$, puis applique-le au côté homologue de $[${T2[1]}${T2[2]}]$.`,
hint2: H2P,
solution: `Étape 1 : coefficient $k = \\frac{${T2[0]}${T2[1]}}{${T1[0]}${T1[1]}} = \\frac{${f(b)}}{${a}} = ${f(k)}$.\nÉtape 2 : $[${T2[1]}${T2[2]}]$ est homologue de $[${T1[1]}${T1[2]}]$ : $${T2[1]}${T2[2]} = ${f(k)} \\times ${c} = ${f(d)}$.\nConclusion : $${T2[1]}${T2[2]} = ${f(d)}\\text{ cm}$.`,
_v: { k: 'G7.calcSide', a, b, c }
});
};
const propSides = () => {
const [T1, T2] = pairs(); const base = this.randChoice([[3, 4, 5], [4, 5, 6], [2, 3, 4], [5, 6, 8], [4, 6, 7]]); const k = this.randChoice([1.5, 2, 2.5, 3]);
const yes = Math.random() < 0.55;
const s2 = base.map(x => +(x * k).toFixed(2)); if (!yes) s2[this.randInt(0, 2)] += this.randChoice([1, -1, 0.5]);
const o1 = this.shuffle(base), o2 = this.shuffle(s2);
const good = yes ? 'Oui : leurs côtés sont proportionnels' : 'Non : leurs côtés ne sont pas proportionnels';
return this._h3b_mk({
title: 'Reconnaître des triangles semblables par les côtés', type: 'mcq',
statement: `Les côtés du triangle $${T1.join('')}$ mesurent ${o1.map(x => `$${f(x)}$`).join(', ')} (en cm) et ceux du triangle $${T2.join('')}$ mesurent ${o2.map(x => `$${f(x)}$`).join(', ')} (en cm).\n**Ces triangles sont-ils semblables ?**`,
options: [good, yes ? 'Non : leurs côtés ne sont pas proportionnels' : 'Oui : leurs côtés sont proportionnels', "Oui : il suffit qu'un côté soit le double d'un autre", 'On ne peut pas conclure sans les angles'],
hint1: "Range les côtés de chaque triangle dans l'ordre croissant, puis calcule les trois quotients « grand triangle / petit triangle ».",
hint2: "Rappel : deux triangles sont semblables si et seulement si les longueurs de leurs côtés, rangées dans le même ordre, sont proportionnelles.",
solution: `On range les côtés : $${base.map(x => f(x)).join(' < ')}$ et $${[...s2].sort((x, y) => x - y).map(x => f(x)).join(' \\leq ')}$.\nQuotients : ${[...s2].sort((x, y) => x - y).map((x, i) => `$\\frac{${f(x)}}{${f(base[i])}} ${Math.abs(1000 * x / base[i] - Math.round(1000 * x / base[i])) < 1e-6 ? '=' : '\\approx'} ${f(+(x / base[i]).toFixed(3))}$`).join(' ; ')}.\n${yes ? 'Les trois quotients sont égaux : les côtés sont proportionnels, les triangles sont **semblables**.' : 'Les quotients ne sont pas tous égaux : les triangles **ne sont pas semblables**.'}`,
_v: { k: 'G7.propSides', s1: base, s2 }
});
};
const perim = () => {
const [T1, T2] = pairs(); const a = this.randChoice([4, 5, 6, 8]); const k = this.randChoice([1.5, 2, 3, 0.5, 2.5]); const P = this.randChoice([18, 20, 21, 24, 30]);
return this._h3b_mk({
title: 'Périmètres de triangles semblables',
statement: `Les triangles $${T1.join('')}$ et $${T2.join('')}$ sont semblables ; $[${T1[0]}${T1[1]}]$ et $[${T2[0]}${T2[1]}]$ sont homologues avec $${T1[0]}${T1[1]} = ${a}\\text{ cm}$ et $${T2[0]}${T2[1]} = ${f(a * k)}\\text{ cm}$. Le périmètre du triangle $${T1.join('')}$ est $${P}\\text{ cm}$.\n**Quel est le périmètre du triangle $${T2.join('')}$, en cm ?**`,
answer: this._h3b_num(P * k, 4),
hint1: "Trouve le coefficient avec les deux côtés homologues : chaque côté est multiplié par ce coefficient… et donc leur somme aussi.",
hint2: H2P,
solution: `Coefficient : $k = \\frac{${f(a * k)}}{${a}} = ${f(k)}$. Les trois côtés sont multipliés par $${f(k)}$, donc le périmètre aussi :\n$$${f(k)} \\times ${P} = ${f(P * k)}$$\nLe périmètre de $${T2.join('')}$ est $${f(P * k)}\\text{ cm}$.`,
_v: { k: 'G7.perim', a, b: a * k, P }
});
};
const anti = () => {
const AB = this.randChoice([6, 8, 9, 10, 12]), AC = this.randChoice([8, 10, 12, 15, 16]); const AD = this.randChoice([3, 4, 5, 6]);
const AE = AD * AC / AB;
if (AB >= AC || AE >= AB || AD >= AC || this._h3b_edge(AE, 2)) return anti();
const pts = [{ x: 0, y: 3.2 }, { x: -2.2, y: 0 }, { x: 4.2, y: 0 }];
const fit = this._h3b_fit(pts, 300, 190, 30); const A = fit(0, 3.2), B = fit(-2.2, 0), C = fit(4.2, 0);
const D = { x: A.x + (C.x - A.x) * 0.36, y: A.y + (C.y - A.y) * 0.36 }, E = { x: A.x + (B.x - A.x) * 0.666, y: A.y + (B.y - A.y) * 0.666 };
const G = { x: (A.x + B.x + C.x) / 3, y: (A.y + B.y + C.y) / 3 };
let s = this._h3b_pg([A, B, C]) + this._h3b_ln(D, E, { c: 'var(--primary, #2563eb)', w: 2 });
s += this._h3b_arc(D, A, E, { c: '#e11d48', r: 12 }) + this._h3b_arc(B, C, A, { c: '#e11d48', r: 14 });
s += this._h3b_lbl(A, G, 'A') + this._h3b_lbl(B, G, 'B') + this._h3b_lbl(C, G, 'C') + this._h3b_lbl(D, G, 'D') + this._h3b_lbl(E, G, 'E');
return this._h3b_mk({
title: 'Triangles semblables : configuration non parallèle',
statement: `${this._h3b_svg(300, 190, s).replace('<svg ', '<svg role="img" aria-label="Triangle ABC, avec D sur [AC] et E sur [AB]. Le même arc marque les angles ADE et ABC. (DE) n\'est pas parallèle à (BC)." ')}Dans le triangle $ABC$, $D$ est un point de $[AC]$ et $E$ un point de $[AB]$, tels que $\\widehat{ADE} = \\widehat{ABC}$ (angles codés). On donne $AB = ${AB}\\text{ cm}$, $AC = ${AC}\\text{ cm}$ et $AD = ${AD}\\text{ cm}$.\n**Calculer $AE$, en cm, arrondie au centième si nécessaire.** (Attention : $(DE)$ n'est pas parallèle à $(BC)$.)`,
answer: this._h3b_num(AE, 2),
hint1: "Les triangles $ADE$ et $ABC$ ont l'angle en $A$ en commun et une autre paire d'angles égaux : ils sont semblables. Associe les sommets homologues ($D$ avec $B$) avant d'écrire les rapports.",
hint2: H2D + " " + H2P.replace('Rappel : si', 'De plus, si'),
solution: `Étape 1 : $\\widehat{DAE} = \\widehat{BAC}$ (angle commun) et $\\widehat{ADE} = \\widehat{ABC}$ : les triangles $ADE$ et $ABC$ sont semblables, avec $A \\leftrightarrow A$, $D \\leftrightarrow B$, $E \\leftrightarrow C$.\nÉtape 2 : côtés homologues : $\\frac{AD}{AB} = \\frac{AE}{AC}$, soit $\\frac{${AD}}{${AB}} = \\frac{AE}{${AC}}$.\nÉtape 3 : $AE = \\frac{${AD} \\times ${AC}}{${AB}} ${Math.abs(AE * 100 - Math.round(AE * 100)) < 1e-9 ? '=' : '\\approx'} ${f(+(AD * AC / AB).toFixed(2))}$.`,
_v: { k: 'G7.anti', AB, AC, AD }
});
};
const hauteurRect = () => {
const tr = this.randChoice([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15], [8, 15, 17], [15, 8, 17], [12, 16, 20], [16, 12, 20], [15, 20, 25], [20, 15, 25], [7, 24, 25], [24, 7, 25], [20, 21, 29], [21, 20, 29], [10, 24, 26], [24, 10, 26]]);
const AB = tr[0], AC = tr[1], BC = tr[2]; const BH = AB * AB / BC;
if (this._h3b_edge(BH, 2)) return hauteurRect();
return this._h3b_mk({
title: 'Triangles semblables dans un triangle rectangle',
statement: `Le triangle $ABC$ est rectangle en $A$, avec $AB = ${AB}\\text{ cm}$ et $BC = ${BC}\\text{ cm}$. $H$ est le pied de la hauteur issue de $A$.\nLes triangles $HBA$ et $ABC$ sont semblables (ils ont l'angle en $B$ en commun et un angle droit, en $H$ pour l'un et en $A$ pour l'autre).\n**Calculer $BH$, en cm, arrondie au centième si nécessaire.**`,
answer: this._h3b_num(BH, 2),
hint1: "Associe les sommets homologues : $B \\leftrightarrow B$, $H \\leftrightarrow A$ (angles droits), $A \\leftrightarrow C$. Écris ensuite l'égalité de deux rapports contenant $BH$, $AB$ et $BC$.",
hint2: H2P,
solution: `Sommets homologues : $H \\leftrightarrow A$, $B \\leftrightarrow B$, $A \\leftrightarrow C$. Donc $\\frac{BH}{BA} = \\frac{BA}{BC}$.\n$$BH = \\frac{AB^2}{BC} = \\frac{${AB * AB}}{${BC}} ${Math.abs(BH * 100 - Math.round(BH * 100)) < 1e-9 ? '=' : '\\approx'} ${f(+BH.toFixed(2))}$$\nConclusion : $BH ${Math.abs(BH * 100 - Math.round(BH * 100)) < 1e-9 ? '=' : '\\approx'} ${f(+BH.toFixed(2))}\\text{ cm}$.`,
_v: { k: 'G7.hauteurRect', AB, BC }
});
};
const aire = (back) => () => {
const [T1, T2] = pairs(); const k = this.randChoice([3, 1.5, 0.5, 2.5, 4]); const A = this.randChoice([4, 6, 8, 10, 12]); const a = this.randChoice([2, 4, 6]);
if (back) {
const A2 = A * k * k;
return this._h3b_mk({
title: "Retrouver une longueur à partir des aires",
statement: `Les triangles $${T1.join('')}$ et $${T2.join('')}$ sont semblables. L'aire de $${T1.join('')}$ est $${A}\\text{ cm}^2$, celle de $${T2.join('')}$ est $${f(A2)}\\text{ cm}^2$, et $${T1[0]}${T1[1]} = ${a}\\text{ cm}$.\n**Calculer la longueur du côté homologue $${T2[0]}${T2[1]}$, en cm.**`,
answer: this._h3b_num(a * k, 4),
hint1: "Le rapport des aires est le carré du coefficient $k$ : calcule-le, prends sa racine carrée, puis applique $k$ à la longueur.",
hint2: "Rappel : si les longueurs sont multipliées par $k$, les aires sont multipliées par $k^2$.",
solution: `Étape 1 : $k^2 = \\frac{${f(A2)}}{${A}} = ${f(k * k)}$, donc $k = \\sqrt{${f(k * k)}} = ${f(k)}$.\nÉtape 2 : $${T2[0]}${T2[1]} = ${f(k)} \\times ${a} = ${f(a * k)}$.\nConclusion : $${T2[0]}${T2[1]} = ${f(a * k)}\\text{ cm}$.`,
_v: { k: 'G7.aireBack', A, A2, a }
});
}
return this._h3b_mk({
title: 'Aires de triangles semblables',
statement: `Les triangles $${T1.join('')}$ et $${T2.join('')}$ sont semblables, avec $${T1[0]}${T1[1]} = ${a}\\text{ cm}$ et $${T2[0]}${T2[1]} = ${f(a * k)}\\text{ cm}$ (côtés homologues). L'aire du triangle $${T1.join('')}$ est $${A}\\text{ cm}^2$.\n**Calculer l'aire du triangle $${T2.join('')}$, en $\\text{cm}^2$.**`,
answer: this._h3b_num(A * k * k, 4),
hint1: "Calcule le coefficient $k$ à partir des côtés homologues ; les aires ne sont pas multipliées par $k$.",
hint2: "Rappel : si les longueurs sont multipliées par $k$, les aires sont multipliées par $k^2$.",
solution: `Étape 1 : $k = \\frac{${f(a * k)}}{${a}} = ${f(k)}$.\nÉtape 2 : les aires sont multipliées par $k^2 = ${f(k * k)}$ : $${A} \\times ${f(k * k)} = ${f(A * k * k)}$.\nL'aire de $${T2.join('')}$ est $${f(A * k * k)}\\text{ cm}^2$.`,
_v: { k: 'G7.aire', A, a, b: a * k }
});
};
const miroir = () => {
const he = this.randChoice([1.5, 1.6, 1.7, 1.8]); const d1 = this.randChoice([1.2, 1.5, 2, 2.4, 3]); const d2 = this.randChoice([6, 8, 9, 10, 12, 15]);
const Hh = he * d2 / d1; if (this._h3b_edge(Hh, 2)) return miroir();
return this._h3b_mk({
title: "Problème type brevet : la hauteur d'un arbre avec un miroir",
statement: `Pour mesurer la hauteur d'un arbre, Yanis pose un miroir au sol, à $${f(d2)}\\text{ m}$ du pied de l'arbre. Il recule jusqu'à voir le sommet de l'arbre dans le miroir : il est alors à $${f(d1)}\\text{ m}$ du miroir et ses yeux sont à $${f(he)}\\text{ m}$ du sol.\nLes rayons lumineux font des angles égaux avec le sol de part et d'autre du miroir ; Yanis et l'arbre sont verticaux.\n**Quelle est la hauteur de l'arbre, en m, arrondie au centième ?**`,
answer: this._h3b_num(Hh, 2),
hint1: "Les deux triangles rectangles (Yanis–miroir et arbre–miroir) ont un angle droit et un angle égal au miroir : ils sont semblables. Repère les côtés homologues (les hauteurs ensemble, les distances au sol ensemble).",
hint2: H2D + " " + H2P.replace('Rappel : si', 'De plus, si'),
solution: `Étape 1 : les deux triangles ont un angle droit (au sol) et des angles égaux au niveau du miroir : ils sont semblables.\nÉtape 2 : côtés homologues : $\\frac{\\text{hauteur de l'arbre}}{${f(he)}} = \\frac{${f(d2)}}{${f(d1)}}$.\nÉtape 3 : hauteur $= \\frac{${f(he)} \\times ${f(d2)}}{${f(d1)}} ${Math.abs(Hh * 100 - Math.round(Hh * 100)) < 1e-9 ? '=' : '\\approx'} ${f(+Hh.toFixed(2))}$.\nL'arbre mesure ${Math.abs(Hh * 100 - Math.round(Hh * 100)) < 1e-9 ? '' : 'environ '}$${f(+Hh.toFixed(2))}\\text{ m}$.`,
_v: { k: 'G7.miroir', he, d1, d2 }
});
};
const rectSim = () => {
const [T1, T2] = pairs(); const tr = this.randChoice([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]);
const u = this.randChoice([1, 2]), k = this.randChoice([1.5, 2, 2.5, 3]);
const s1 = tr.map(x => x * u), s2 = tr.map(x => +(x * u * k).toFixed(2));
const A2 = s2[0] * s2[1] / 2;
return this._h3b_mk({
title: 'Problème type brevet : triangles semblables puis aire',
statement: `Les côtés du triangle $${T1.join('')}$ mesurent ${this.shuffle(s1).map(x => `$${x}$`).join(', ')} (en cm) ; ceux du triangle $${T2.join('')}$ mesurent ${this.shuffle(s2).map(x => `$${f(x)}$`).join(', ')} (en cm).\n**Calculer l'aire du triangle $${T2.join('')}$, en $\\text{cm}^2$.**`,
answer: this._h3b_num(A2, 4),
hint1: "Range les côtés dans l'ordre croissant pour comparer les quotients ; utilise la réciproque du théorème de Pythagore sur le petit triangle ; le grand triangle a les mêmes angles, donc il est rectangle aussi.",
hint2: H2P + " L'aire d'un triangle rectangle est le demi-produit des côtés de l'angle droit.",
solution: `1. Côtés rangés : $${s1.join(' < ')}$ et $${s2.map(x => f(x)).join(' < ')}$ ; les quotients valent tous $${f(k)}$ : les côtés sont proportionnels, les triangles sont semblables.\n2. $${s1[2]}^2 = ${s1[2] ** 2}$ et $${s1[0]}^2 + ${s1[1]}^2 = ${s1[0] ** 2} + ${s1[1] ** 2} = ${s1[0] ** 2 + s1[1] ** 2}$ : d'après la réciproque du théorème de Pythagore, $${T1.join('')}$ est rectangle.\n3. Les triangles semblables ont les mêmes angles : $${T2.join('')}$ est aussi rectangle, ses côtés de l'angle droit mesurent $${f(s2[0])}$ et $${f(s2[1])}$.\nAire : $\\frac{${f(s2[0])} \\times ${f(s2[1])}}{2} = ${f(A2)}\\text{ cm}^2$.`,
_v: { k: 'G7.rectSim', a: s2[0], b: s2[1] }
});
};
const xEq = () => {
const [T1, T2] = pairs(); const k = this.randChoice([1.5, 2.5, 3, 4, 5]); const x = this.randChoice([2, 3, 4, 5, 6, 8]);
const c = +(x * (k - 1)).toFixed(2);
return this._h3b_mk({
title: 'Défi : triangles semblables et équation',
statement: `Les triangles $${T1.join('')}$ et $${T2.join('')}$ sont semblables, le second étant un agrandissement du premier de coefficient $${f(k)}$. Les côtés homologues $[${T1[0]}${T1[1]}]$ et $[${T2[0]}${T2[1]}]$ vérifient : $${T2[0]}${T2[1]}$ mesure $${f(c)}\\text{ cm}$ de plus que $${T1[0]}${T1[1]}$.\n**Calculer $${T1[0]}${T1[1]}$, en cm.**`,
answer: this._h3b_num(x, 4),
hint1: `Note $x$ la longueur $${T1[0]}${T1[1]}$ : exprime $${T2[0]}${T2[1]}$ de deux façons (avec le coefficient, et avec la différence donnée), puis résous l'équation.`,
hint2: H2P,
solution: `Soit $x = ${T1[0]}${T1[1]}$. Alors $${T2[0]}${T2[1]} = ${f(k)}x$ et $${T2[0]}${T2[1]} = x + ${f(c)}$.\n$$${f(k)}x = x + ${f(c)} \\iff ${f(k - 1)}x = ${f(c)}${k === 2 ? '' : ` \\iff x = \\frac{${f(c)}}{${f(k - 1)}} = ${x}`}$$\nConclusion : $${T1[0]}${T1[1]} = ${x}\\text{ cm}$.`,
_v: { k: 'G7.xEq', kk: k, c }
});
};
const vol = () => {
const k = this.randChoice([2, 3, 1.5, 0.5]); const V = this.randChoice([8, 12, 16, 24, 40]);
return this._h3b_mk({
title: 'Défi : volumes de solides semblables',
statement: `Deux maquettes de fusée ont exactement la même forme : les longueurs de la seconde s'obtiennent en multipliant celles de la première par $${f(k)}$. La première a un volume de $${V}\\text{ cm}^3$.\n**Quel est le volume de la seconde, en $\\text{cm}^3$ ?**`,
answer: this._h3b_num(V * k ** 3, 4),
hint1: "Un volume dépend de trois dimensions, chacune multipliée par le coefficient.",
hint2: "Rappel : si les longueurs sont multipliées par $k$, les volumes sont multipliés par $k^3$.",
solution: `Coefficient $k = ${f(k)}$ ; les volumes sont multipliés par $k^3 = ${f(k ** 3)}$ :\n$$${V} \\times ${f(k ** 3)} = ${f(V * k ** 3)}$$\nLe volume de la seconde maquette est $${f(V * k ** 3)}\\text{ cm}^3$.`,
_v: { k: 'G7.vol', kk: k, V }
});
};
const fam = {
1: [third, semAngles(false), homol, coefK],
2: [calcSide, propSides, perim, homol, semAngles(true)],
3: [anti, hauteurRect, aire(false), aire(true)],
4: [miroir, rectSim, xEq, vol]
};
const q = this._h3b_pick(fam[t]);
q.chapterId = 'G7'; q.tier = t;
return q;
},
generate4G1(tier = 1, mastery = 0) {
return this._h4_run('4G1', tier, mastery);
},
generate5G3(tier = 1, mastery = 0) {
return this._h5_run('5G3', tier, mastery);
},
generate4G2(tier = 1, mastery = 0) {
return this._h4_run('4G2', tier, mastery);
},
_h3b_mk(o) {
const q = Object.assign({ type: 'exact' }, o);
if (q.type === 'mcq') {
const good = q.options[0];
q.options = this.shuffle(q.options);
q.correctIndex = q.options.indexOf(good);
q.answer = good;
} else {
q.answer = String(q.answer);
}
return q;
},
_h3b_pick(fams) {
const list = fams.map(f => (Array.isArray(f) ? f : [f, 1]));
const tot = list.reduce((s, f) => s + f[1], 0);
let r = Math.random() * tot;
for (const [fn, wt] of list) { r -= wt; if (r < 0) return fn(); }
return list[list.length - 1][0]();
},
_h3b_num(x, d = 2) {
return String(+(+x).toFixed(d));
},
_h3b_edge(x, d) {
const y = Math.abs(x) * Math.pow(10, d); return Math.abs(y - Math.floor(y) - 0.5) < 0.03;
},
_h3b_f(x, d = 2) {
return this.formatDecimal(+(+x).toFixed(d));
},
_h3b_ft(x, d = 2) {
return this.formatDecimal(+(+x).toFixed(d), { text: true });
},
_h3b_fixLegacy(q, hint2, h1map) {
if (!q) return q;
if (h1map) { for (const [re, h] of h1map) if (re.test(q.title || '')) { q.hint1 = h; break; } }
if (!q.hint2 || !String(q.hint2).trim() || q.hint2 === q.hint1) q.hint2 = hint2;
if (typeof q.title === 'string') q.title = q.title.replace(/^Défi Seconde\s*:\s*/, 'Défi : ');
return q;
},
_h3b_svg(w, h, inner, maxw) {
return `<div class="geo-figure-wrapper" style="text-align:center; margin:12px 0;">\n` +
`<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="max-width:${maxw || w}px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg">\n` +
`${inner}\n</svg>\n</div>\n\n`;
},
_h3b_ln(a, b, o = {}) {
const r = v => Math.round(v * 10) / 10;
return `<line x1="${r(a.x)}" y1="${r(a.y)}" x2="${r(b.x)}" y2="${r(b.y)}" stroke="${o.c || 'var(--text-main, #334155)'}" stroke-width="${o.w || 2}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''} stroke-linecap="round" />`;
},
_h3b_tx(x, y, s, o = {}) {
const r = v => Math.round(v * 10) / 10;
return `<text x="${r(x)}" y="${r(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.fs || 14}" font-weight="${o.fw || 700}" fill="${o.c || 'var(--text-main, #0f172a)'}"${o.it ? ' font-style="italic"' : ''}>${s}</text>`;
},
_h3b_pg(pts, o = {}) {
const r = v => Math.round(v * 10) / 10;
return `<polygon points="${pts.map(p => `${r(p.x)},${r(p.y)}`).join(' ')}" fill="${o.fill || 'rgba(59, 130, 246, 0.06)'}" stroke="${o.c || 'var(--text-main, #334155)'}" stroke-width="${o.w || 2}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''} stroke-linejoin="round" />`;
},
_h3b_lbl(p, from, s, o = {}) {
let dx = p.x - from.x, dy = p.y - from.y; const n = Math.hypot(dx, dy) || 1;
const d = o.d || 13; dx /= n; dy /= n;
return this._h3b_tx(p.x + d * dx, p.y + d * dy + 5, s, o);
},
_h3b_arc(V, A, B, o = {}) {
const a1 = Math.atan2(A.y - V.y, A.x - V.x); const a2 = Math.atan2(B.y - V.y, B.x - V.x);
let d = a2 - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
const r0 = o.r || 16; const n = o.n || 1; const c = o.c || '#e11d48'; const rd = v => Math.round(v * 10) / 10;
let s = '';
for (let i = 0; i < n; i++) {
const r = r0 + 4 * i;
const p1 = { x: V.x + r * Math.cos(a1), y: V.y + r * Math.sin(a1) };
const p2 = { x: V.x + r * Math.cos(a1 + d), y: V.y + r * Math.sin(a1 + d) };
s += `<path d="M ${rd(p1.x)} ${rd(p1.y)} A ${r} ${r} 0 0 ${d > 0 ? 1 : 0} ${rd(p2.x)} ${rd(p2.y)}" fill="none" stroke="${c}" stroke-width="1.8" />`;
}
if (o.label) {
const m = a1 + d / 2; const rr = r0 + 4 * n + 12;
s += this._h3b_tx(V.x + rr * Math.cos(m), V.y + rr * Math.sin(m) + 4, o.label, { fs: 11, c });
}
return s;
},
_h3b_ra(V, A, B, s = 11) {
const u = (P) => { const dx = P.x - V.x, dy = P.y - V.y, n = Math.hypot(dx, dy) || 1; return { x: dx / n, y: dy / n }; };
const ua = u(A), ub = u(B); const rd = v => Math.round(v * 10) / 10;
const p1 = { x: V.x + s * ua.x, y: V.y + s * ua.y }, p3 = { x: V.x + s * ub.x, y: V.y + s * ub.y };
const p2 = { x: p1.x + s * ub.x, y: p1.y + s * ub.y };
return `<path d="M ${rd(p1.x)} ${rd(p1.y)} L ${rd(p2.x)} ${rd(p2.y)} L ${rd(p3.x)} ${rd(p3.y)}" fill="rgba(37, 99, 235, 0.15)" stroke="var(--primary, #2563eb)" stroke-width="1.6" />`;
},
_h3b_side(P, Q, G, text, unk) {
const m = { x: (P.x + Q.x) / 2, y: (P.y + Q.y) / 2 };
let dx = m.x - G.x, dy = m.y - G.y; const n = Math.hypot(dx, dy) || 1;
return this.buildSvgPill(Math.round(m.x + 15 * dx / n), Math.round(m.y + 13 * dy / n), text, !!unk);
},
_h3b_triFig(P, labels, o = {}) {
const G = { x: (P[0].x + P[1].x + P[2].x) / 3, y: (P[0].y + P[1].y + P[2].y) / 3 };
let s = this._h3b_pg(P, { fill: o.fill });
if (o.right !== undefined) { const i = o.right; s += this._h3b_ra(P[i], P[(i + 1) % 3], P[(i + 2) % 3]); }
for (const a of (o.arcs || [])) s += this._h3b_arc(P[a.i], P[(a.i + 1) % 3], P[(a.i + 2) % 3], a);
for (let i = 0; i < 3; i++) s += this._h3b_lbl(P[i], G, labels[i], { d: 12 });
for (const k of Object.keys(o.sides || {})) {
const i = +k[0], j = +k[1];
s += this._h3b_side(P[i], P[j], G, o.sides[k], o.unk === k);
}
return s;
},
_h3b_fit(pts, w, h, pad = 30) {
const xs = pts.map(p => p.x), ys = pts.map(p => p.y);
const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
const sc = Math.min((w - 2 * pad) / ((x1 - x0) || 1), (h - 2 * pad) / ((y1 - y0) || 1));
const ox = (w - sc * (x1 - x0)) / 2, oy = (h - sc * (y1 - y0)) / 2;
return (x, y) => ({ x: ox + sc * (x - x0), y: h - (oy + sc * (y - y0)) });
},
_h3b_trigFig(V, angleV, lengths, unk, angleVal, ori) {
const base = [{ x: 0, y: 0 }, { x: 4, y: 0 }, { x: 0, y: 2.4 }];
const flipX = ori & 1, flipY = ori & 2;
const pts = base.map(p => ({ x: flipX ? -p.x : p.x, y: flipY ? -p.y : p.y }));
const f = this._h3b_fit(pts, 280, 175, 34);
const P = pts.map(p => f(p.x, p.y));
const idx = l => V.indexOf(l);
const sides = {};
let unkKey;
for (const k of Object.keys(lengths)) {
const i = idx(k[0]), j = idx(k[1]); const key = `${Math.min(i, j)}${Math.max(i, j)}`;
sides[key] = lengths[k]; if (k === unk || k === unk.split('').reverse().join('')) unkKey = key;
}
const ai = idx(angleV);
const arcs = [{ i: ai, n: 1, c: '#e11d48', label: angleVal || '' }];
return this._h3b_svg(280, 175, this._h3b_triFig(P, V, { sides, unk: unkKey, right: 0, arcs }), 280);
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
_h3b_legacyG1(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const vtype = this.randChoice(['find_ac', 'find_an', 'find_bc']);
const am = this.randChoice([2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6, 7, 8]);
const k = this.randChoice([1.5, 2, 2.5, 3, 3.5, 4]);
const an = this.randChoice([2, 2.5, 3, 3.5, 4, 4.5, 5, 6, 7]);
const mn = this.randChoice([2, 2.5, 3, 3.5, 4, 4.5, 5]);
const ab = +(am * k).toFixed(2);
const ac = +(an * k).toFixed(2);
const bc = +(mn * k).toFixed(2);
if (vtype === 'find_ac') {
const figSvg = this.buildThalesEmboiteSvg({
A: "A", B: "B", C: "C", M: "M", N: "N",
lengths: { AM: am, AB: ab, AN: an, AC: '?' }
});
return {
chapterId: 'G1',
tier: 1,
title: "Thalès direct : calcul de AC (Configuration emboîtée)",
statement: `${figSvg}Soit un triangle $ABC$ avec $M \\in [AB]$, $N \\in [AC]$ et $(MN) \\parallel (BC)$.\nOn donne $AM = ${am}\\text{ cm}$, $AB = ${ab}\\text{ cm}$ et $AN = ${an}\\text{ cm}$.\n**Calculer la longueur $AC$ en cm.**`,
type: 'exact',
answer: String(ac),
hint1: `D'après le théorème de Thalès : $\\frac{AM}{AB} = \\frac{AN}{AC}$. Utilise le produit en croix.`,
solution: `Les points $A, M, B$ et $A, N, C$ sont alignés dans cet ordre, et $(MN) \\parallel (BC)$.\nD'après le théorème de Thalès :\n$$\\frac{AM}{AB} = \\frac{AN}{AC} \\implies \\frac{${am}}{${ab}} = \\frac{${an}}{AC}$$\n$$AC = \\frac{${ab} \\times ${an}}{${am}} = ${ac}\\text{ cm}$$`
};
} else if (vtype === 'find_an') {
const figSvg = this.buildThalesEmboiteSvg({
A: "A", B: "B", C: "C", M: "M", N: "N",
lengths: { AM: am, AB: ab, AC: ac, AN: '?' }
});
return {
chapterId: 'G1',
tier: 1,
title: "Thalès direct : calcul de AN (Configuration emboîtée)",
statement: `${figSvg}Dans un triangle $ABC$, $M \\in [AB]$, $N \\in [AC]$ et $(MN) \\parallel (BC)$.\nOn sait que $AM = ${am}\\text{ cm}$, $AB = ${ab}\\text{ cm}$ et $AC = ${ac}\\text{ cm}$.\n**Calculer la longueur $AN$ en cm.**`,
type: 'exact',
answer: String(an),
hint1: `$\\frac{AM}{AB} = \\frac{AN}{AC} \\implies AN = \\frac{AM \\times AC}{AB}$.`,
solution: `D'après le théorème de Thalès :\n$$\\frac{AN}{AC} = \\frac{AM}{AB} \\implies AN = \\frac{${am} \\times ${ac}}{${ab}} = ${an}\\text{ cm}$$`
};
} else {
const figSvg = this.buildThalesEmboiteSvg({
A: "A", B: "B", C: "C", M: "M", N: "N",
lengths: { AM: am, AB: ab, MN: mn, BC: '?' }
});
return {
chapterId: 'G1',
tier: 1,
title: "Thalès direct : calcul de la base BC",
statement: `${figSvg}Dans le triangle $ABC$, $M \\in [AB]$, $N \\in [AC]$ et $(MN) \\parallel (BC)$.\nOn donne $AM = ${am}\\text{ cm}$, $AB = ${ab}\\text{ cm}$ et $MN = ${mn}\\text{ cm}$.\n**Calculer la longueur $BC$ en cm.**`,
type: 'exact',
answer: String(bc),
hint1: `$\\frac{AM}{AB} = \\frac{MN}{BC} \\implies BC = \\frac{AB \\times MN}{AM}$.`,
solution: `D'après le théorème de Thalès :\n$$\\frac{AM}{AB} = \\frac{MN}{BC} \\implies BC = \\frac{${ab} \\times ${mn}}{${am}} = ${bc}\\text{ cm}$$`
};
}
} else if (t === 2) {
const subType = this.randChoice(['reciproque_emboite', 'contraposee_emboite', 'sum_segment', 'diff_segment']);
if (subType === 'reciproque_emboite') {
const recipEmboitePairs = [
{ am: 3, ab: 7.5, an: 4, ac: 10, rStr: "0{,}4" },
{ am: 2.5, ab: 5, an: 3.5, ac: 7, rStr: "0{,}5" },
{ am: 4, ab: 10, an: 6, ac: 15, rStr: "0{,}4" },
{ am: 3, ab: 12, an: 2.5, ac: 10, rStr: "0{,}25" },
{ am: 4.5, ab: 9, an: 3, ac: 6, rStr: "0{,}5" },
{ am: 3.5, ab: 14, an: 2, ac: 8, rStr: "0{,}25" },
{ am: 5, ab: 8, an: 7.5, ac: 12, rStr: "0{,}625" },
{ am: 4.8, ab: 12, an: 3.2, ac: 8, rStr: "0{,}4" },
{ am: 6, ab: 15, an: 4, ac: 10, rStr: "0{,}4" }
];
const item = this.randChoice(recipEmboitePairs);
const figSvg = this.buildThalesEmboiteSvg({
A: "A", B: "B", C: "C", M: "M", N: "N",
lengths: { AM: item.am, AB: item.ab, AN: item.an, AC: item.ac }
});
const correctOpt = "Oui, les droites (MN) et (BC) sont parallèles";
const wrongOpt = "Non, les droites (MN) et (BC) ne sont pas parallèles";
const opts = this.shuffle([correctOpt, wrongOpt]);
return {
chapterId: 'G1',
tier: 2,
title: "Réciproque du théorème de Thalès (Configuration emboîtée)",
statement: `${figSvg}Soit un triangle $ABC$. Les points $A, M, B$ d'une part et $A, N, C$ d'autre part sont alignés dans cet ordre.\nOn donne $AM = ${item.am}\\text{ cm}$, $AB = ${item.ab}\\text{ cm}$, $AN = ${item.an}\\text{ cm}$ et $AC = ${item.ac}\\text{ cm}$.\n**Les droites $(MN)$ et $(BC)$ sont-elles parallèles ?**`,
type: "mcq",
options: opts,
answer: correctOpt,
correctIndex: opts.indexOf(correctOpt),
hint1: `Calcule séparément $\\frac{AM}{AB} = \\frac{${item.am}}{${item.ab}}$ et $\\frac{AN}{AC} = \\frac{${item.an}}{${item.ac}}$. Compare les deux quotients.`,
solution: `Les points $A, M, B$ d'une part et $A, N, C$ d'autre part sont alignés dans cet ordre.\n1. D'une part : $$\\frac{AM}{AB} = \\frac{${item.am}}{${item.ab}} = ${item.rStr}$$\n2. D'autre part : $$\\frac{AN}{AC} = \\frac{${item.an}}{${item.ac}} = ${item.rStr}$$\n3. Comme $\\frac{AM}{AB} = \\frac{AN}{AC}$ et que les points sont alignés dans le même ordre, d'après la **réciproque du théorème de Thalès**, les droites $(MN)$ et $(BC)$ sont **parallèles**.`
};
} else if (subType === 'contraposee_emboite') {
const contraEmboitePairs = [
{ am: 3, ab: 8, an: 4, ac: 10, r1: "0{,}375", r2: "0{,}4", cp1: "3 \\times 10 = 30", cp2: "8 \\times 4 = 32" },
{ am: 2.5, ab: 6, an: 3, ac: 7, r1: "\\approx 0{,}417", r2: "\\approx 0{,}429", cp1: "2{,}5 \\times 7 = 17{,}5", cp2: "6 \\times 3 = 18" },
{ am: 4, ab: 9, an: 5, ac: 10, r1: "\\approx 0{,}444", r2: "0{,}5", cp1: "4 \\times 10 = 40", cp2: "9 \\times 5 = 45" },
{ am: 5, ab: 12, an: 4, ac: 10, r1: "\\approx 0{,}417", r2: "0{,}4", cp1: "5 \\times 10 = 50", cp2: "12 \\times 4 = 48" },
{ am: 3.5, ab: 8, an: 4, ac: 10, r1: "0{,}4375", r2: "0{,}4", cp1: "3{,}5 \\times 10 = 35", cp2: "8 \\times 4 = 32" },
{ am: 6, ab: 15, an: 5, ac: 12, r1: "0{,}4", r2: "\\approx 0{,}417", cp1: "6 \\times 12 = 72", cp2: "15 \\times 5 = 75" },
{ am: 4, ab: 10, an: 5, ac: 11, r1: "0{,}4", r2: "\\approx 0{,}455", cp1: "4 \\times 11 = 44", cp2: "10 \\times 5 = 50" }
];
const item = this.randChoice(contraEmboitePairs);
const figSvg = this.buildThalesEmboiteSvg({
A: "A", B: "B", C: "C", M: "M", N: "N",
lengths: { AM: item.am, AB: item.ab, AN: item.an, AC: item.ac }
});
const correctOpt = "Non, les droites (MN) et (BC) ne sont pas parallèles";
const wrongOpt = "Oui, les droites (MN) et (BC) sont parallèles";
const opts = this.shuffle([correctOpt, wrongOpt]);
return {
chapterId: 'G1',
tier: 2,
title: "Contraposée du théorème de Thalès (Configuration emboîtée)",
statement: `${figSvg}Soit un triangle $ABC$. Les points $A, M, B$ d'une part et $A, N, C$ d'autre part sont alignés dans cet ordre.\nOn donne $AM = ${item.am}\\text{ cm}$, $AB = ${item.ab}\\text{ cm}$, $AN = ${item.an}\\text{ cm}$ et $AC = ${item.ac}\\text{ cm}$.\n**Les droites $(MN)$ et $(BC)$ sont-elles parallèles ?**`,
type: "mcq",
options: opts,
answer: correctOpt,
correctIndex: opts.indexOf(correctOpt),
hint1: `Calcule séparément $\\frac{AM}{AB} = \\frac{${item.am}}{${item.ab}}$ et $\\frac{AN}{AC} = \\frac{${item.an}}{${item.ac}}$. Les quotients sont-ils égaux ?`,
solution: `Les points $A, M, B$ d'une part et $A, N, C$ d'autre part sont alignés dans cet ordre.\n1. D'une part : $$\\frac{AM}{AB} = \\frac{${item.am}}{${item.ab}} = ${item.r1}$$\n2. D'autre part : $$\\frac{AN}{AC} = \\frac{${item.an}}{${item.ac}} = ${item.r2}$$\n*(Vérification par produit en croix : $${item.cp1}$ et $${item.cp2}$ ; les produits en croix sont distincts)*.\n3. Comme $\\frac{AM}{AB} \\neq \\frac{AN}{AC}$, d'après la **contraposée du théorème de Thalès**, les droites $(MN)$ et $(BC)$ **ne sont pas parallèles**.`
};
} else if (subType === 'sum_segment') {
const trueAm = this.randChoice([2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6]);
const mult = this.randChoice([1.5, 2, 2.5, 3, 3.5, 4]);
const mn = this.randChoice([2, 2.5, 3, 3.5, 4, 4.5, 5]);
const trueAb = +(trueAm * mult).toFixed(2);
const trueMb = +(trueAb - trueAm).toFixed(2);
const trueBc = +(mn * mult).toFixed(2);
const figSvg = this.buildThalesEmboiteSvg({
A: "A", B: "B", C: "C", M: "M", N: "N",
lengths: { AM: trueAm, MB: trueMb, MN: mn, BC: '?' }
});
return {
chapterId: 'G1',
tier: 2,
title: "Thalès avec calcul de longueur totale",
statement: `${figSvg}Dans le triangle $ABC$, $M \\in [AB]$, $N \\in [AC]$ et $(MN) \\parallel (BC)$.\nOn donne $AM = ${trueAm}\\text{ cm}$, $MB = ${trueMb}\\text{ cm}$ et $MN = ${mn}\\text{ cm}$.\n**Calculer la longueur de la base $BC$ en cm.**`,
type: 'exact',
answer: String(trueBc),
hint1: `Calcule d'abord la longueur totale $AB = AM + MB = ${trueAm} + ${trueMb} = ${trueAb}\\text{ cm}$. Puis applique Thalès.`,
solution: `1. Calcul de $AB$ : $AB = AM + MB = ${trueAm} + ${trueMb} = ${trueAb}\\text{ cm}$.\n2. D'après le théorème de Thalès :\n$$\\frac{AM}{AB} = \\frac{MN}{BC} \\implies \\frac{${trueAm}}{${trueAb}} = \\frac{${mn}}{BC}$$\n$$BC = \\frac{${trueAb} \\times ${mn}}{${trueAm}} = ${trueBc}\\text{ cm}$$`
};
} else {
const trueAm = this.randChoice([2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6]);
const mult = this.randChoice([1.5, 2, 2.5, 3, 3.5, 4]);
const mn = this.randChoice([2, 2.5, 3, 3.5, 4, 4.5, 5]);
const trueAb = +(trueAm * mult).toFixed(2);
const trueBc = +(mn * mult).toFixed(2);
const figSvg = this.buildThalesEmboiteSvg({
A: "A", B: "B", C: "C", M: "M", N: "N",
lengths: { AB: trueAb, AM: trueAm, BC: trueBc, MN: '?' }
});
return {
chapterId: 'G1',
tier: 2,
title: "Thalès avec soustraction préalable",
statement: `${figSvg}Dans le triangle $ABC$, $M \\in [AB]$, $N \\in [AC]$ et $(MN) \\parallel (BC)$.\nOn donne $AB = ${trueAb}\\text{ cm}$, $AM = ${trueAm}\\text{ cm}$ et $BC = ${trueBc}\\text{ cm}$.\n**Calculer la longueur $MN$ en cm.**`,
type: 'exact',
answer: String(mn),
hint1: `Applique Thalès : $\\frac{AM}{AB} = \\frac{MN}{BC}$.`,
solution: `D'après le théorème de Thalès :\n$$\\frac{AM}{AB} = \\frac{MN}{BC} \\implies MN = \\frac{${trueAm} \\times ${trueBc}}{${trueAb}} = ${mn}\\text{ cm}$$`
};
}
} else if (t === 3) {
const subType = this.randChoice([
'papillon_calc',
'reciproque_papillon',
'contraposee_papillon',
'reciproque_emboite_brevet',
'contraposee_emboite_brevet'
]);
if (subType === 'papillon_calc') {
const oa = this.randChoice([2, 2.5, 3, 3.5, 4, 4.5, 5, 6, 7, 8]);
const k = this.randChoice([1.5, 2, 2.5, 3, 3.5, 4]);
const om = this.randChoice([2, 2.5, 3, 3.5, 4, 5, 6]);
const ob = +(oa * k).toFixed(2);
const on = +(om * k).toFixed(2);
const figSvg = this.buildThalesPapillonSvg({
O: "O", A: "A", B: "B", C: "C", D: "D",
par1: "AC", par2: "BD",
lengths: { OA: oa, OB: ob, OC: om, OD: '?' }
});
return {
chapterId: 'G1',
tier: 3,
title: "Thalès en configuration papillon (Droites sécantes)",
statement: `${figSvg}Les droites $(AB)$ et $(CD)$ sont sécantes en $O$, et $(AC) \\parallel (BD)$.\nOn donne $OA = ${oa}\\text{ cm}$, $OB = ${ob}\\text{ cm}$ et $OC = ${om}\\text{ cm}$.\n**Calculer la longueur $OD$ en cm.**`,
type: 'exact',
answer: String(on),
hint1: `Dans la configuration papillon de sommet $O$ : $\\frac{OA}{OB} = \\frac{OC}{OD}$.`,
solution: `Les droites $(AB)$ et $(CD)$ sont sécantes en $O$, et $(AC) \\parallel (BD)$.\nD'après le théorème de Thalès :\n$$\\frac{OA}{OB} = \\frac{OC}{OD} \\implies \\frac{${oa}}{${ob}} = \\frac{${om}}{OD}$$\n$$OD = \\frac{${ob} \\times ${om}}{${oa}} = ${on}\\text{ cm}$$`
};
} else if (subType === 'reciproque_papillon') {
const recipPapPairs = [
{ oa: 4, ob: 6, oc: 6, od: 9, rStr: "\\frac{2}{3}" },
{ oa: 3, ob: 7.5, oc: 4, od: 10, rStr: "0{,}4" },
{ oa: 5, ob: 10, oc: 3.5, od: 7, rStr: "0{,}5" },
{ oa: 4, ob: 10, oc: 6, od: 15, rStr: "0{,}4" },
{ oa: 6, ob: 8, oc: 9, od: 12, rStr: "0{,}75" },
{ oa: 2.5, ob: 5, oc: 4, od: 8, rStr: "0{,}5" },
{ oa: 4.5, ob: 9, oc: 3, od: 6, rStr: "0{,}5" }
];
const item = this.randChoice(recipPapPairs);
const figSvg = this.buildThalesPapillonSvg({
O: "O", A: "A", B: "B", C: "C", D: "D",
par1: "AC", par2: "BD",
lengths: { OA: item.oa, OB: item.ob, OC: item.oc, OD: item.od }
});
const correctOpt = "Oui, les droites (AC) et (BD) sont parallèles";
const wrongOpt = "Non, les droites (AC) et (BD) ne sont pas parallèles";
const opts = this.shuffle([correctOpt, wrongOpt]);
return {
chapterId: 'G1',
tier: 3,
title: "Réciproque du théorème de Thalès (Configuration papillon)",
statement: `${figSvg}Les droites $(AB)$ et $(CD)$ sont sécantes en $O$. Les points $A, O, B$ d'une part et $C, O, D$ d'autre part sont alignés dans cet ordre.\nOn donne $OA = ${item.oa}\\text{ cm}$, $OB = ${item.ob}\\text{ cm}$, $OC = ${item.oc}\\text{ cm}$ et $OD = ${item.od}\\text{ cm}$.\n**Les droites $(AC)$ et $(BD)$ sont-elles parallèles ?**`,
type: "mcq",
options: opts,
answer: correctOpt,
correctIndex: opts.indexOf(correctOpt),
hint1: `Calcule séparément $\\frac{OA}{OB} = \\frac{${item.oa}}{${item.ob}}$ et $\\frac{OC}{OD} = \\frac{${item.oc}}{${item.od}}$.`,
solution: `Les droites $(AB)$ et $(CD)$ sont sécantes en $O$. Les points $A, O, B$ d'une part et $C, O, D$ d'autre part sont alignés dans cet ordre.\n1. D'une part : $$\\frac{OA}{OB} = \\frac{${item.oa}}{${item.ob}} = ${item.rStr}$$\n2. D'autre part : $$\\frac{OC}{OD} = \\frac{${item.oc}}{${item.od}} = ${item.rStr}$$\n3. Comme $\\frac{OA}{OB} = \\frac{OC}{OD}$ et que les points sont alignés dans le même ordre, d'après la **réciproque du théorème de Thalès**, les droites $(AC)$ et $(BD)$ sont **parallèles**.`
};
} else if (subType === 'contraposee_papillon') {
const contraPapPairs = [
{ oa: 4, ob: 9, oc: 5, od: 10, r1: "\\approx 0{,}444", r2: "0{,}5", cp1: "4 \\times 10 = 40", cp2: "9 \\times 5 = 45" },
{ oa: 3, ob: 8, oc: 4, od: 10, r1: "0{,}375", r2: "0{,}4", cp1: "3 \\times 10 = 30", cp2: "8 \\times 4 = 32" },
{ oa: 6, ob: 15, oc: 5, od: 12, r1: "0{,}4", r2: "\\approx 0{,}417", cp1: "6 \\times 12 = 72", cp2: "15 \\times 5 = 75" },
{ oa: 3.5, ob: 8, oc: 4, od: 10, r1: "0{,}4375", r2: "0{,}4", cp1: "3{,}5 \\times 10 = 35", cp2: "8 \\times 4 = 32" },
{ oa: 5, ob: 8, oc: 7, od: 11, r1: "0{,}625", r2: "\\approx 0{,}636", cp1: "5 \\times 11 = 55", cp2: "8 \\times 7 = 56" }
];
const item = this.randChoice(contraPapPairs);
const figSvg = this.buildThalesPapillonSvg({
O: "O", A: "A", B: "B", C: "C", D: "D",
par1: "AC", par2: "BD",
lengths: { OA: item.oa, OB: item.ob, OC: item.oc, OD: item.od }
});
const correctOpt = "Non, les droites (AC) et (BD) ne sont pas parallèles";
const wrongOpt = "Oui, les droites (AC) et (BD) sont parallèles";
const opts = this.shuffle([correctOpt, wrongOpt]);
return {
chapterId: 'G1',
tier: 3,
title: "Contraposée du théorème de Thalès (Configuration papillon)",
statement: `${figSvg}Les droites $(AB)$ et $(CD)$ sont sécantes en $O$. Les points $A, O, B$ d'une part et $C, O, D$ d'autre part sont alignés dans cet ordre.\nOn donne $OA = ${item.oa}\\text{ cm}$, $OB = ${item.ob}\\text{ cm}$, $OC = ${item.oc}\\text{ cm}$ et $OD = ${item.od}\\text{ cm}$.\n**Les droites $(AC)$ et $(BD)$ sont-elles parallèles ?**`,
type: "mcq",
options: opts,
answer: correctOpt,
correctIndex: opts.indexOf(correctOpt),
hint1: `Calcule séparément $\\frac{OA}{OB} = \\frac{${item.oa}}{${item.ob}}$ et $\\frac{OC}{OD} = \\frac{${item.oc}}{${item.od}}$.`,
solution: `Les droites $(AB)$ et $(CD)$ sont sécantes en $O$. Les points $A, O, B$ d'une part et $C, O, D$ d'autre part sont alignés dans cet ordre.\n1. D'une part : $$\\frac{OA}{OB} = \\frac{${item.oa}}{${item.ob}} = ${item.r1}$$\n2. D'autre part : $$\\frac{OC}{OD} = \\frac{${item.oc}}{${item.od}} = ${item.r2}$$\n*(Vérification par produit en croix : $${item.cp1}$ et $${item.cp2}$ ; les produits en croix sont différents)*.\n3. Comme $\\frac{OA}{OB} \\neq \\frac{OC}{OD}$, d'après la **contraposée du théorème de Thalès**, les droites $(AC)$ et $(BD)$ **ne sont pas parallèles**.`
};
} else if (subType === 'reciproque_emboite_brevet') {
const brevetRecipPairs = [
{ am: 3, mb: 4.5, an: 4, nc: 6, ab: 7.5, ac: 10, rStr: "0{,}4" },
{ am: 2.5, mb: 2.5, an: 3.5, nc: 3.5, ab: 5, ac: 7, rStr: "0{,}5" },
{ am: 4, mb: 6, an: 6, nc: 9, ab: 10, ac: 15, rStr: "0{,}4" },
{ am: 3, mb: 9, an: 2.5, nc: 7.5, ab: 12, ac: 10, rStr: "0{,}25" },
{ am: 4.5, mb: 4.5, an: 3, nc: 3, ab: 9, ac: 6, rStr: "0{,}5" },
{ am: 5, mb: 3, an: 7.5, nc: 4.5, ab: 8, ac: 12, rStr: "0{,}625" }
];
const item = this.randChoice(brevetRecipPairs);
const figSvg = this.buildThalesEmboiteSvg({
A: "A", B: "B", C: "C", M: "M", N: "N",
lengths: { AM: item.am, MB: item.mb, AN: item.an, AC: item.ac }
});
const correctOpt = "Oui, les droites (MN) et (BC) sont parallèles";
const wrongOpt = "Non, les droites (MN) et (BC) ne sont pas parallèles";
const opts = this.shuffle([correctOpt, wrongOpt]);
return {
chapterId: 'G1',
tier: 3,
title: "Réciproque de Thalès avec calcul préalable de longueur (Brevet)",
statement: `${figSvg}Soit un triangle $ABC$ avec $M \\in [AB]$ et $N \\in [AC]$. Les points $A, M, B$ d'une part et $A, N, C$ d'autre part sont alignés dans cet ordre.\nOn donne $AM = ${item.am}\\text{ cm}$, $MB = ${item.mb}\\text{ cm}$, $AN = ${item.an}\\text{ cm}$ et $AC = ${item.ac}\\text{ cm}$.\n**Les droites $(MN)$ et $(BC)$ sont-elles parallèles ?**`,
type: "mcq",
options: opts,
answer: correctOpt,
correctIndex: opts.indexOf(correctOpt),
hint1: `Calcule d'abord la longueur totale $AB = AM + MB = ${item.am} + ${item.mb} = ${item.ab}\\text{ cm}$. Puis compare $\\frac{AM}{AB}$ et $\\frac{AN}{AC}$.`,
solution: `1. Calcul de la longueur $AB$ : $AB = AM + MB = ${item.am} + ${item.mb} = ${item.ab}\\text{ cm}$.\n2. Les points $A, M, B$ et $A, N, C$ sont alignés dans cet ordre.\n• D'une part : $\\frac{AM}{AB} = \\frac{${item.am}}{${item.ab}} = ${item.rStr}$\n• D'autre part : $\\frac{AN}{AC} = \\frac{${item.an}}{${item.ac}} = ${item.rStr}$\n3. Comme $\\frac{AM}{AB} = \\frac{AN}{AC}$ et que les points sont alignés dans le même ordre, d'après la **réciproque du théorème de Thalès**, les droites $(MN)$ et $(BC)$ sont **parallèles**.`
};
} else {
const brevetContraPairs = [
{ am: 3, mb: 5, an: 4, nc: 6, ab: 8, ac: 10, r1: "0{,}375", r2: "0{,}4", cp1: "3 \\times 10 = 30", cp2: "8 \\times 4 = 32" },
{ am: 4, mb: 5, an: 5, nc: 5, ab: 9, ac: 10, r1: "\\approx 0{,}444", r2: "0{,}5", cp1: "4 \\times 10 = 40", cp2: "9 \\times 5 = 45" },
{ am: 5, mb: 7, an: 4, nc: 6, ab: 12, ac: 10, r1: "\\approx 0{,}417", r2: "0{,}4", cp1: "5 \\times 10 = 50", cp2: "12 \\times 4 = 48" },
{ am: 3.5, mb: 4.5, an: 4, nc: 6, ab: 8, ac: 10, r1: "0{,}4375", r2: "0{,}4", cp1: "3{,}5 \\times 10 = 35", cp2: "8 \\times 4 = 32" }
];
const item = this.randChoice(brevetContraPairs);
const figSvg = this.buildThalesEmboiteSvg({
A: "A", B: "B", C: "C", M: "M", N: "N",
lengths: { AM: item.am, MB: item.mb, AN: item.an, AC: item.ac }
});
const correctOpt = "Non, les droites (MN) et (BC) ne sont pas parallèles";
const wrongOpt = "Oui, les droites (MN) et (BC) sont parallèles";
const opts = this.shuffle([correctOpt, wrongOpt]);
return {
chapterId: 'G1',
tier: 3,
title: "Contraposée de Thalès avec calcul préalable de longueur (Brevet)",
statement: `${figSvg}Soit un triangle $ABC$ avec $M \\in [AB]$ et $N \\in [AC]$. Les points $A, M, B$ d'une part et $A, N, C$ d'autre part sont alignés dans cet ordre.\nOn donne $AM = ${item.am}\\text{ cm}$, $MB = ${item.mb}\\text{ cm}$, $AN = ${item.an}\\text{ cm}$ et $AC = ${item.ac}\\text{ cm}$.\n**Les droites $(MN)$ et $(BC)$ sont-elles parallèles ?**`,
type: "mcq",
options: opts,
answer: correctOpt,
correctIndex: opts.indexOf(correctOpt),
hint1: `Calcule d'abord $AB = AM + MB = ${item.am} + ${item.mb} = ${item.ab}\\text{ cm}$. Puis compare $\\frac{AM}{AB}$ et $\\frac{AN}{AC}$.`,
solution: `1. Calcul de la longueur $AB$ : $AB = AM + MB = ${item.am} + ${item.mb} = ${item.ab}\\text{ cm}$.\n2. Les points $A, M, B$ et $A, N, C$ sont alignés dans cet ordre.\n• D'une part : $\\frac{AM}{AB} = \\frac{${item.am}}{${item.ab}} = ${item.r1}$\n• D'autre part : $\\frac{AN}{AC} = \\frac{${item.an}}{${item.ac}} = ${item.r2}$\n*(Produit en croix : $${item.cp1}$ et $${item.cp2}$ ; les produits en croix sont différents)*.\n3. Comme $\\frac{AM}{AB} \\neq \\frac{AN}{AC}$, d'après la **contraposée du théorème de Thalès**, les droites $(MN)$ et $(BC)$ **ne sont pas parallèles**.`
};
}
} else {
const b = this.randChoice([2, 3, 4]);
const k = this.randInt(2, 5);
const c = b * k;
const a = this.randInt(3, 6);
const x = a * k;
const abVal = x + c;
const acVal = a + b;
const figSvg = this.buildThalesEmboiteSvg({
A: "A", B: "B", C: "C", M: "M", N: "N",
lengths: { AM: 'x', MB: c, AN: a, NC: b }
});
return {
chapterId: 'G1',
tier: 4,
title: "Défi Seconde : Thalès algébrique avec inconnue $x$",
statement: `${figSvg}Dans un triangle $ABC$, $M \\in [AB]$, $N \\in [AC]$ et $(MN) \\parallel (BC)$.\nOn note $AM = x$. On sait que $MB = ${c}\\text{ cm}$, $AN = ${a}\\text{ cm}$ et $NC = ${b}\\text{ cm}$.\n*(On a donc $AB = x + ${c}$ et $AC = ${a} + ${b} = ${acVal}$)*\n\n**Résoudre l'égalité de Thalès pour trouver la valeur exacte de $x$.**`,
type: 'exact',
answer: String(x),
hint1: `Écris l'égalité de Thalès : $\\frac{AM}{AB} = \\frac{AN}{AC}$, c'est-à-dire $\\frac{x}{x + ${c}} = \\frac{${a}}{${acVal}}$. Fais le produit en croix pour former une équation en $x$.`,
hint2: `Produit en croix : $${acVal} \\times x = ${a} \\times (x + ${c}) \\implies ${acVal}x = ${a}x + ${a*c}$. Soustrais $${a}x$.`,
solution: `D'après le théorème de Thalès :\n$$\\frac{AM}{AB} = \\frac{AN}{AC} \\implies \\frac{x}{x + ${c}} = \\frac{${a}}{${acVal}}$$\nProduit en croix :\n$$${acVal} \\times x = ${a}(x + ${c})$$\n$$${acVal}x = ${a}x + ${a*c}$$\n$$${acVal}x - ${a}x = ${a*c}$$\n$$${b}x = ${a*c} \\implies x = \\frac{${a*c}}{${b}} = ${x}\\text{ cm}$$`
};
}
},
_h3b_legacyG2(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const fns = [
{ fn: "cosinus", art: "le", cmd: "\\cos", memo: "CAH : Cosinus = Adjacent / Hypoténuse", num: 'adj', den: 'hyp' },
{ fn: "sinus", art: "le", cmd: "\\sin", memo: "SOH : Sinus = Opposé / Hypoténuse", num: 'opp', den: 'hyp' },
{ fn: "tangente", art: "la", cmd: "\\tan", memo: "TOA : Tangente = Opposé / Adjacent", num: 'opp', den: 'adj' }
];
const it = this.randChoice(fns);
if (Math.random() < 0.25) {
const label = { adj: 'Côté adjacent', opp: 'Côté opposé', hyp: 'Hypoténuse' };
let good = `${label[it.num]} / ${label[it.den]}`.replace('/ Côté', '/ côté');
let allOpts = ["Côté adjacent / Hypoténuse", "Côté opposé / Hypoténuse", "Côté opposé / côté adjacent", "Hypoténuse / Côté opposé"];
const [X, Y, Z] = this.shuffle(this.randChoice([['A', 'B', 'C'], ['D', 'E', 'F'], ['M', 'N', 'P'], ['R', 'S', 'T'], ['I', 'J', 'K'], ['E', 'F', 'G'], ['L', 'M', 'N'], ['U', 'V', 'W']]));
const named = this.randInt(0, 2) > 0;
const angM = named ? `\\widehat{${X}${Z}${Y}}` : this.randChoice(['\\alpha', '\\beta', '\\theta', 'x']);
const ctxT = named ? `Dans le triangle $${X}${Y}${Z}$ rectangle en $${Y}$` : 'Dans un triangle rectangle';
const inverse = this.randInt(0, 1) === 1;
if (inverse) { good = `${it.art === 'la' ? 'La' : 'Le'} ${it.fn}`; allOpts = ['Le cosinus', 'Le sinus', 'La tangente', "L'inverse de la tangente"]; }
const opts = this.shuffle(allOpts);
return {
chapterId: 'G2',
tier: 1,
title: "Formules trigonométriques (SOH CAH TOA)",
statement: inverse ? `${ctxT}, les côtés étant repérés par rapport à l'angle aigu $${angM}$, le quotient $\\frac{\\text{${label[it.num].toLowerCase()}}}{\\text{${label[it.den].toLowerCase()}}}$ définit :` : `${ctxT}, quelle est la formule correcte définissant ${it.art} **${it.fn}** de l'angle aigu $${angM}$ ?`,
type: 'mcq',
options: opts,
answer: good,
correctIndex: opts.indexOf(good),
hint1: `Pense au moyen mnémotechnique : ${it.memo}.`,
solution: `${ctxT} :\n$$${it.cmd}(${angM}) = \\frac{\\text{${label[it.num].toLowerCase()}}}{\\text{${label[it.den].toLowerCase()}}}$$${named ? `\nIci, l'hypoténuse est $[${X}${Z}]$, le côté opposé à $${angM}$ est $[${X}${Y}]$ et le côté adjacent est $[${Z}${Y}]$ : $${it.cmd}(${angM}) = \\frac{${{ adj: Z + Y, opp: X + Y, hyp: X + Z }[it.num]}}{${{ adj: Z + Y, opp: X + Y, hyp: X + Z }[it.den]}}$.` : ''}${inverse ? `\nC'est donc ${good.toLowerCase()} (moyen mnémotechnique : ${it.memo}).` : ''}`
};
}
const names = this.randChoice([['A', 'B', 'C'], ['D', 'E', 'F'], ['M', 'N', 'P'], ['R', 'S', 'T'], ['I', 'J', 'K'], ['E', 'F', 'G'], ['L', 'M', 'N'], ['U', 'V', 'W']]);
const [R, P, Q] = this.shuffle(names);
const tri = names.join('');
const seg = (x, y) => [x, y].sort().join('');
const side = { adj: seg(R, P), opp: seg(R, Q), hyp: seg(P, Q) };
const frac = (n, d) => `$\\frac{${n}}{${d}}$`;
const good = frac(side[it.num], side[it.den]);
const pool = [
frac(side.adj, side.hyp), frac(side.opp, side.hyp), frac(side.opp, side.adj),
frac(side.hyp, side.adj), frac(side.adj, side.opp), frac(side.hyp, side.opp)
].filter(o => o !== good);
const opts = this.shuffle([good, ...this.shuffle(pool).slice(0, 3)]);
const angle = `\\widehat{${Q}${P}${R}}`;
return {
chapterId: 'G2',
tier: 1,
title: "Écrire un rapport trigonométrique",
statement: `Le triangle $${tri}$ est rectangle en $${R}$.\n**Quel quotient est égal ${it.art === 'la' ? 'à la' : 'au'} ${it.fn} de l'angle $${angle}$ ?**\n$$${it.cmd}(${angle}) = \\, ?$$`,
type: 'mcq',
options: opts,
answer: good,
correctIndex: opts.indexOf(good),
hint1: `L'hypoténuse est le côté opposé à l'angle droit : $[${side.hyp}]$. Pour l'angle $${angle}$, le côté adjacent est $[${side.adj}]$ et le côté opposé est $[${side.opp}]$. ${it.memo}.`,
solution: `Dans le triangle $${tri}$ rectangle en $${R}$ : hypoténuse $[${side.hyp}]$, côté adjacent à $${angle}$ : $[${side.adj}]$, côté opposé : $[${side.opp}]$.\n$$${it.cmd}(${angle}) = \\frac{${side[it.num]}}{${side[it.den]}}$$`
};
} else if (t === 2) {
const vtype = this.randChoice(['cos60', 'sin30', 'tan45', 'cos60_hyp']);
if (vtype === 'cos60') {
const hyp = this.randInt(4, 32) * 2;
const adj = hyp / 2;
const figSvg = this.renderTrigFigure({
vertices: ['A', 'B', 'C'],
rightVertex: 'A',
angleVertex: 'B',
angleVal: '60°',
lengths: { 'BC': `${hyp} cm`, 'AB': '?' },
highlightUnknown: 'AB'
});
return {
chapterId: 'G2',
tier: 2,
title: "Calcul du côté adjacent avec le cosinus",
statement: `${figSvg}Soit $ABC$ un triangle rectangle en $A$ tel que $\\widehat{B} = 60^\\circ$ et l'hypoténuse $BC = ${hyp}\\text{ cm}$.\n*(On rappelle que $\\cos(60^\\circ) = 0{,}5$)*\n\n**Calculer la longueur du côté adjacent $AB$ en cm.**`,
type: 'exact',
answer: String(adj),
hint1: `$\\cos(\\widehat{B}) = \\frac{AB}{BC} \\implies AB = BC \\times \\cos(60^\\circ)$.`,
solution: `Dans le triangle $ABC$ rectangle en $A$ :\n$$\\cos(\\widehat{B}) = \\frac{AB}{BC} \\implies AB = BC \\times \\cos(60^\\circ) = ${hyp} \\times 0{,}5 = ${adj}\\text{ cm}$$`
};
} else if (vtype === 'sin30') {
const f = (x) => this.formatDecimal(x), base = { chapterId: 'G2', tier: 2, title: "Calcul du côté opposé avec le sinus", type: 'exact' };
const RAPPEL = '\n*(On rappelle que $\\sin(30^\\circ) = 0{,}5$)*\n\n';
if (Math.random() < 0.45) {
const [A, B, C] = this.randChoice([['A', 'B', 'C'], ['R', 'S', 'T'], ['K', 'L', 'M'], ['E', 'F', 'G']]), hyp = this.randInt(5, 40), opp = hyp / 2;
const figSvg = this.renderTrigFigure({ vertices: [A, B, C], rightVertex: A, angleVertex: B, angleVal: '30°', lengths: { [B + C]: `${hyp} cm`, [A + C]: '?' }, highlightUnknown: A + C });
return Object.assign(base, {
statement: `${figSvg}Soit $${A}${B}${C}$ un triangle rectangle en $${A}$ tel que $\\widehat{${B}} = 30^\\circ$ et l'hypoténuse $${B}${C} = ${hyp}\\text{ cm}$.${RAPPEL}**Calculer la longueur du côté opposé $${A}${C}$ en cm.**`,
answer: String(opp),
hint1: `Le sinus est le quotient « opposé sur hypoténuse » : $\\sin(\\widehat{${B}}) = \\frac{${A}${C}}{${B}${C}}$. Remplace ce que tu connais.`,
solution: `Dans le triangle $${A}${B}${C}$ rectangle en $${A}$ :\n$$\\sin(\\widehat{${B}}) = \\frac{${A}${C}}{${B}${C}}$$\nDonc $${A}${C} = ${B}${C} \\times \\sin(30^\\circ) = ${hyp} \\times 0{,}5 = ${f(opp)}$. Le côté $[${A}${C}]$ mesure $${f(opp)}\\text{ cm}$.`,
fautes: this._h3b_fautes(opp, [[2 * hyp, 'Tu as divisé par $0{,}5$. Or l\'hypoténuse est le plus long côté : aucun autre côté ne peut la dépasser.'], [hyp, 'C\'est la longueur de l\'hypoténuse. On cherche un autre côté, plus court.']])
});
}
const [texte, question, lo, hi, pas, bas] = this.randChoice([
[(l) => `Un tapis roulant de carrière, rectiligne, mesure $${l}\\text{ m}$ de long. Il part du sol et fait un angle de $30^\\circ$ avec le sol horizontal.`, 'À quelle hauteur, en m, arrivent les graviers en haut du tapis ?', 9, 31, 1, 0],
[(l) => `La planche d'un tremplin mesure $${l}\\text{ m}$ de long. Elle part du sol et fait un angle de $30^\\circ$ avec le sol horizontal.`, 'À quelle hauteur, en m, se trouve le haut de la planche ?', 2, 9, 1, 0],
[(l) => `Un skieur descend tout droit une pente de $${l}\\text{ m}$ de long, inclinée de $30^\\circ$ par rapport à l'horizontale.`, 'De quelle hauteur, en m, est-il descendu ?', 60, 300, 10, 0],
[(l) => `La flèche d'une grue mesure $${l}\\text{ m}$ de long. Elle est fixée à $2\\text{ m}$ du sol et fait un angle de $30^\\circ$ avec l'horizontale.`, 'À quelle hauteur au-dessus du sol, en m, se trouve le bout de la flèche ?', 15, 40, 1, 2],
[(l) => `Une échelle de pompiers, longue de $${l}\\text{ m}$, est fixée sur le toit d'un camion, à $3\\text{ m}$ du sol. Elle fait un angle de $30^\\circ$ avec l'horizontale.`, 'À quelle hauteur au-dessus du sol, en m, se trouve le haut de l\'échelle ?', 12, 30, 1, 3]
]);
const L = pas * this.randInt(lo / pas, hi / pas), h = L / 2, r = h + bas;
return Object.assign(base, {
statement: `${texte(L)}${RAPPEL}**${question}**`, answer: String(r),
hint1: 'Fais un schéma avec un triangle rectangle. La longueur en pente est l\'hypoténuse, la différence de hauteur est le côté opposé à l\'angle de $30^\\circ$.',
solution: `La longueur en pente est l'hypoténuse d'un triangle rectangle. La différence de hauteur $h$ est le côté opposé à l'angle de $30^\\circ$ :\n$$\\sin(30^\\circ) = \\frac{h}{${L}}$$\nDonc $h = ${L} \\times 0{,}5 = ${f(h)}$ : la différence de hauteur est de $${f(h)}\\text{ m}$.${bas ? `\nLe départ est déjà à $${bas}\\text{ m}$ du sol : $${f(h)} + ${bas} = ${f(r)}$. La hauteur cherchée est $${f(r)}\\text{ m}$.` : ''}`,
fautes: this._h3b_fautes(r, [[h, 'C\'est seulement la différence de hauteur le long de la pente. À quelle hauteur le départ se trouve-t-il ?'], [L, 'C\'est la longueur en pente, l\'hypoténuse. La hauteur est un autre côté du triangle.'], [2 * L + bas, 'As-tu divisé par $0{,}5$ ? La différence de hauteur ne peut pas dépasser la longueur en pente, qui est l\'hypoténuse.'], [2 * L, 'As-tu divisé par $0{,}5$ ? La différence de hauteur ne peut pas dépasser la longueur en pente, qui est l\'hypoténuse.'], [(L + bas) / 2, 'As-tu ajouté la hauteur du départ trop tôt ? Seule la longueur en pente est l\'hypoténuse du triangle.']])
});
} else if (vtype === 'tan45') {
const f = (x) => this.formatDecimal(x), base = { chapterId: 'G2', tier: 2, title: "Calcul avec la tangente d'un angle de 45°", type: 'exact' };
const RAPPEL = '\n*(On rappelle que $\\tan(45^\\circ) = 1$)*\n\n', cas = this.randChoice(['cote', 'aire', 'yeux', 'yeux', 'ombre', 'ombre']);
if (cas === 'cote' || cas === 'aire') {
const [A, B, C] = this.randChoice([['A', 'B', 'C'], ['R', 'S', 'T'], ['K', 'L', 'M'], ['E', 'F', 'G']]), side = cas === 'aire' ? this.randInt(3, 14, [4]) : this.randInt(7, 40) / 2;
const figSvg = this.renderTrigFigure({ vertices: [A, B, C], rightVertex: A, angleVertex: B, angleVal: '45°', lengths: { [A + B]: `${this.formatDecimal(side, { text: true })} cm`, [A + C]: cas === 'aire' ? '' : '?' } });
const debut = `${figSvg}Dans un triangle $${A}${B}${C}$ rectangle en $${A}$, $\\widehat{${B}} = 45^\\circ$ et le côté adjacent $${A}${B} = ${f(side)}\\text{ cm}$.${RAPPEL}`;
const calcul = `$$\\tan(45^\\circ) = \\frac{${A}${C}}{${A}${B}} = 1$$\nDonc $${A}${C} = ${A}${B} = ${f(side)}\\text{ cm}$ : le triangle est isocèle.`, TAN = 'Cette tangente ne vaut ni $0{,}5$, ni $2$. Relis le rappel de l\'énoncé, puis écris « opposé sur adjacent ».';
if (cas === 'cote') return Object.assign(base, {
statement: `${debut}**Calculer la longueur du côté opposé $${A}${C}$ en cm.**`, answer: String(side), hint1: `La tangente est le quotient « opposé sur adjacent » : $\\tan(\\widehat{${B}}) = \\frac{${A}${C}}{${A}${B}}$. Remplace la tangente par sa valeur.`, solution: calcul,
fautes: this._h3b_fautes(side, [[side / 2, TAN], [side * 2, TAN]])
});
return Object.assign(base, {
statement: `${debut}**Calculer l'aire du triangle $${A}${B}${C}$, en $\\text{cm}^2$.**`, answer: String(side * side / 2),
hint1: `Il manque la longueur $${A}${C}$ : écris $\\tan(\\widehat{${B}}) = \\frac{${A}${C}}{${A}${B}}$ pour la trouver.`,
solution: `${calcul}\nLes côtés $[${A}${B}]$ et $[${A}${C}]$ sont perpendiculaires. L'aire vaut $${side} \\times ${side} \\div 2 = ${f(side * side / 2)}$, en $\\text{cm}^2$.`,
fautes: this._h3b_fautes(side * side / 2, [[side * side, 'C\'est l\'aire d\'un carré. Le triangle n\'en occupe qu\'une partie.'], [side, `C'est la longueur de $[${A}${B}]$. On demande une aire.`], [2 * side, 'As-tu additionné les deux côtés de l\'angle droit ? On demande une aire.'], [side / 2, 'Une aire se calcule avec deux longueurs : la base et la hauteur.']])
});
}
if (cas === 'yeux') {
const qui = this.randChoice(['Lina', 'Hugo', 'Inès', 'Malo', 'Awa']), e = this.randChoice([1.4, 1.5, 1.6, 1.7]), [objet, un, lo, hi] = this.randChoice([['cet arbre', 'un arbre vertical', 6, 25], ['cette tour', 'une tour verticale', 15, 60], ['ce lampadaire', 'un lampadaire vertical', 4, 10], ['ce phare', 'un phare vertical', 15, 45]]), d = this.randInt(lo, hi), h = +(d + e).toFixed(1);
return Object.assign(base, {
statement: `${qui} se tient à $${d}\\text{ m}$ du pied d'${un}. Ses yeux sont à $${f(e)}\\text{ m}$ du sol. Le sommet se voit sous un angle de $45^\\circ$ au-dessus de l'horizontale.${RAPPEL}**Quelle est la hauteur de ${objet}, en m ?**`, answer: String(h),
hint1: 'Fais un schéma. Le triangle rectangle part des yeux, pas du sol : son côté horizontal est la distance donnée.',
solution: `Dans le triangle rectangle qui part des yeux, le côté adjacent à l'angle mesure $${d}\\text{ m}$. Le côté opposé $x$ vérifie :\n$$\\tan(45^\\circ) = \\frac{x}{${d}} = 1$$\nDonc $x = ${d}$. Il reste à ajouter la hauteur des yeux : $${d} + ${f(e)} = ${f(h)}$. La hauteur est $${f(h)}\\text{ m}$.`,
fautes: this._h3b_fautes(h, [[d, 'C\'est la hauteur au-dessus des yeux. Le triangle ne part pas du sol.'], [+(d - e).toFixed(1), 'As-tu retiré la hauteur des yeux ? Place les yeux, le sol et le sommet sur un schéma.'], [+(d / 2 + e).toFixed(2), 'La tangente ne vaut pas $0{,}5$. Relis le rappel de l\'énoncé.'], [+(2 * d + e).toFixed(1), 'La tangente ne vaut pas $2$. Relis le rappel de l\'énoncé.']])
});
}
const h = this.randInt(6, 20), s = this.randInt(Math.ceil(0.45 * h), h - 1, h % 2 ? [] : [h / 2]),
[objet, du] = this.randChoice([['un poteau vertical', 'du poteau'], ['un mât vertical', 'du mât'], ['un arbre vertical', 'de l\'arbre']]);
return Object.assign(base, {
statement: `Sur un sol horizontal, l'ombre d'${objet} de $${h}\\text{ m}$ de haut mesure $${s}\\text{ m}$ à midi. Plus tard, les rayons du Soleil font un angle de $45^\\circ$ avec le sol.${RAPPEL}**De combien de mètres l'ombre ${du} s'est-elle allongée ?**`, answer: String(h - s),
hint1: 'Fais un schéma au moment où l\'angle mesure $45^\\circ$ : la hauteur est le côté opposé, l\'ombre est le côté adjacent.',
solution: `La hauteur est le côté opposé à l'angle, l'ombre $x$ est le côté adjacent :\n$$\\tan(45^\\circ) = \\frac{${h}}{x} = 1$$\nDonc la nouvelle ombre mesure $${h}\\text{ m}$. Et $${h} - ${s} = ${h - s}$ : l'ombre s'est allongée de $${h - s}\\text{ m}$.`,
fautes: this._h3b_fautes(h - s, [[h, 'C\'est la nouvelle longueur de l\'ombre. On demande de combien elle s\'est allongée.'], [s, 'C\'est la longueur de l\'ombre à midi. Compare-la à la nouvelle longueur.'], [h + s, 'As-tu additionné les deux longueurs ? On demande ce que l\'ombre a gagné.']])
});
} else {
const adj = this.randInt(3, 32);
const hyp = adj * 2;
const figSvg = this.renderTrigFigure({
vertices: ['A', 'B', 'C'],
rightVertex: 'A',
angleVertex: 'B',
angleVal: '60°',
lengths: { 'AB': `${adj} cm`, 'BC': '?' },
highlightUnknown: 'BC'
});
return {
chapterId: 'G2',
tier: 2,
title: "Calcul de l'hypoténuse avec le cosinus",
statement: `${figSvg}Soit $ABC$ un triangle rectangle en $A$ tel que $\\widehat{B} = 60^\\circ$ et le côté adjacent $AB = ${adj}\\text{ cm}$.\n*(On rappelle que $\\cos(60^\\circ) = 0{,}5$)*\n\n**Calculer la longueur de l'hypoténuse $BC$ en cm.**`,
type: 'exact',
answer: String(hyp),
hint1: `$\\cos(\\widehat{B}) = \\frac{AB}{BC} \\implies BC = \\frac{AB}{\\cos(60^\\circ)}$.`,
solution: `$$BC = \\frac{AB}{\\cos(60^\\circ)} = \\frac{${adj}}{0{,}5} = ${hyp}\\text{ cm}$$`
};
}
} else if (t === 3) {
const a = this.randInt(3, 22);
const b = this.randInt(3, 22, [a]);
const angle = Math.round(Math.atan(b / a) * 180 / Math.PI);
const figSvg = this.renderTrigFigure({
vertices: ['A', 'B', 'C'],
rightVertex: 'A',
angleVertex: 'B',
angleVal: '?',
lengths: { 'AB': `${a} cm`, 'AC': `${b} cm` },
highlightUnknown: 'B'
});
return {
chapterId: 'G2',
tier: 3,
title: "Calcul d'un angle au degré près (Brevet)",
statement: `${figSvg}Dans un triangle $ABC$ rectangle en $A$, on donne $AB = ${a}\\text{ cm}$ (côté adjacent) et $AC = ${b}\\text{ cm}$ (côté opposé).\n**Calculer la mesure de l'angle $\\widehat{ABC}$ arrondie au degré près.**`,
type: 'exact',
answer: String(angle),
hint1: `Utilise la tangente : $\\tan(\\widehat{B}) = \\frac{AC}{AB} = \\frac{${b}}{${a}}$. Puis applique $\\arctan$.`,
solution: `Dans le triangle $ABC$ rectangle en $A$ :\n$$\\tan(\\widehat{ABC}) = \\frac{\\text{opposé}}{\\text{adjacent}} = \\frac{AC}{AB} = \\frac{${b}}{${a}} \\approx ${(b / a).toFixed(3)}$$\n$$\\widehat{ABC} = \\arctan\\left(\\frac{${b}}{${a}}\\right) \\approx ${angle}^\\circ$$`
};
} else {
const prims = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [12, 35, 37], [9, 40, 41], [28, 45, 53],
[11, 60, 61], [33, 56, 65], [16, 63, 65], [48, 55, 73], [13, 84, 85], [36, 77, 85], [39, 80, 89], [65, 72, 97]];
const [p1, p2, den] = this.randChoice(prims);
const swap = Math.random() < 0.5;
const given = swap ? p1 : p2;
const sought = swap ? p2 : p1;
const givenIsCos = Math.random() < 0.5;
const gFn = givenIsCos ? '\\cos' : '\\sin';
const sFn = givenIsCos ? '\\sin' : '\\cos';
return {
chapterId: 'G2',
tier: 4,
title: "Défi Seconde : Relation trigonométrique fondamentale",
statement: `Soit $\\alpha$ la mesure d'un angle aigu tel que $${gFn}(\\alpha) = \\frac{${given}}{${den}}$.\n\n**Calculer la valeur exacte de $${sFn}(\\alpha)$ sous forme de fraction irréductible.**\n*(On rappelle que $\\cos^2(\\alpha) + \\sin^2(\\alpha) = 1$.)*`,
type: 'exact',
answer: `${sought}/${den}`,
hint1: `Pour tout angle aigu, $\\cos^2(\\alpha) + \\sin^2(\\alpha) = 1$ (relation démontrée dans le cours, rubrique « Pour aller plus loin »). Donc $${sFn}^2(\\alpha) = 1 - ${gFn}^2(\\alpha)$.`,
hint2: `$${sFn}^2(\\alpha) = 1 - \\left(\\frac{${given}}{${den}}\\right)^2 = 1 - \\frac{${given * given}}{${den * den}} = \\frac{${den * den - given * given}}{${den * den}}$.`,
solution: `D'après la relation fondamentale de la trigonométrie :\n$$\\cos^2(\\alpha) + \\sin^2(\\alpha) = 1$$\n$$${sFn}^2(\\alpha) = 1 - ${gFn}^2(\\alpha) = 1 - \\left(\\frac{${given}}{${den}}\\right)^2 = 1 - \\frac{${given * given}}{${den * den}} = \\frac{${sought * sought}}{${den * den}}$$\nComme $\\alpha$ est aigu, $${sFn}(\\alpha) > 0$ et $\\sqrt{${sought * sought}} = ${sought}$, $\\sqrt{${den * den}} = ${den}$ :\n$$${sFn}(\\alpha) = \\frac{${sought}}{${den}}$$`
};
}
},
_h3b_names3() {
const groups = ['ABC', 'DEF', 'EFG', 'IJK', 'KLM', 'MNP', 'RST', 'UVW', 'PQR', 'HIJ'];
return this.shuffle(this.randChoice(groups).split(''));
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
},
_h3b_thRatio() {
const [p, q] = this.randChoice([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [3, 8], [5, 8], [3, 10], [7, 10]]);
return { p, q };
},
_h3b_figSim(n1, n2, k, s1 = {}, s2 = {}, flip = false) {
const base = [{ x: 0, y: 0 }, { x: 4, y: 0 }, { x: 1.3, y: 2.4 }];
const kk = Math.min(Math.max(k, 0.7), 1.6);
const T2 = base.map(p => ({ x: 6 + (flip ? (4 - p.x) : p.x) * kk, y: p.y * kk }));
const all = [...base, ...T2];
const fit = this._h3b_fit(all, 330, 190, 30); const P = base.map(p => fit(p.x, p.y)), Q = T2.map(p => fit(p.x, p.y));
const cols = ['#e11d48', '#2563eb', '#16a34a'];
const arcs = [0, 1, 2].map(i => ({ i, n: i + 1, c: cols[i], r: 13 }));
let s = this._h3b_triFig(P, n1, { sides: s1, arcs }) + this._h3b_triFig(Q, n2, { sides: s2, arcs, fill: 'rgba(225, 29, 72, 0.05)' });
const dit = (n) => n.map((x, i) => `${['un arc', 'deux arcs', 'trois arcs'][i]} en ${x}`).join(', '), long = (n, o) => Object.keys(o).map((c) => `${n[c[0]]}${n[c[1]]} : ${o[c]}`), l = [...long(n1, s1), ...long(n2, s2)];
return this._h3b_svg(330, 190, s, 330).replace('<svg ', `<svg role="img" aria-label="Deux triangles semblables. À gauche : ${dit(n1)}. À droite : ${dit(n2)}.${l.length ? ` Longueurs écrites : ${l.join(' ; ')}.` : ''}" `);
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
_h4_cfg4G2() {
const CERC = '**Propriété** : si un triangle est rectangle, alors le centre de son cercle circonscrit est le milieu de l\'hypoténuse ; l\'hypoténuse est un diamètre et le rayon en est la moitié.';
const MED = '**Propriété** : dans un triangle rectangle, la médiane issue du sommet de l\'angle droit mesure la moitié de l\'hypoténuse. **Réciproque** : si, dans un triangle, la médiane issue d\'un sommet mesure la moitié du côté opposé, alors le triangle est rectangle en ce sommet.';
const MIL = '**Théorème de la droite des milieux** : dans un triangle, le segment qui joint les milieux de deux côtés est parallèle au troisième côté et mesure la moitié de sa longueur.';
const INSC = '**Propriété** : si un triangle est inscrit dans un cercle et a pour côté un diamètre de ce cercle, alors il est rectangle et le diamètre est son hypoténuse.';
return {
bw: [3, 3, 2, 2],
h2: CERC,
patch: [
[/Rayon du cercle circonscrit/, { h1: 'Quel segment du triangle rectangle est un diamètre du cercle circonscrit ? Le rayon s\'en déduit.', h2: CERC }],
[/hypoténuse via le cercle/, { h1: 'L\'hypoténuse est un diamètre du cercle circonscrit : compare un diamètre et un rayon.', h2: CERC }],
[/Position du centre/, { h1: 'Le centre d\'un cercle est le milieu de chacun de ses diamètres. Quel côté du triangle rectangle est un diamètre ?', h2: 'Propriété : l\'hypoténuse d\'un triangle rectangle est un diamètre de son cercle circonscrit.' }],
[/Médiane issue de l'angle droit/, { h1: 'La médiane cherchée relie le sommet de l\'angle droit au milieu de l\'hypoténuse : ce milieu est aussi le centre du cercle circonscrit.', h2: MED }],
[/Réciproque de la médiane/, { h1: 'Compare la longueur de la médiane avec celle du côté opposé au sommet d\'où elle part.', h2: MED }],
[/Distance du centre/, { h1: 'Le point $O$ est le centre du cercle circonscrit : il est à la même distance des trois sommets.', h2: CERC }],
[/Théorème de la droite des milieux/, { h1: '$[IJ]$ relie les milieux de deux côtés : il est associé au troisième côté du triangle.', h2: MIL }],
[/troisième côté via les milieux/, { h1: 'On connaît le segment qui joint deux milieux ; le troisième côté est dans le rapport inverse.', h2: MIL }],
[/Périmètre et droite des milieux/, { h1: 'Applique le théorème de la droite des milieux à chacun des trois côtés du petit triangle, puis additionne.', h2: MIL }],
[/demi-cercle/, { h1: 'Repère le côté qui est un diamètre du cercle : l\'angle droit est au sommet qui n\'appartient pas à ce côté.', h2: INSC }],
[/Angles d'un triangle inscrit/, { h1: 'Commence par démontrer que le triangle est rectangle, puis utilise la somme des angles d\'un triangle.', h2: `${INSC} Dans un triangle rectangle, les deux angles aigus sont complémentaires (leur somme vaut $90^\\circ$).` }]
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
},
_h4_base4G2(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const vtype = this.randChoice(['hyp_to_radius', 'radius_to_hyp', 'circumcenter_hyp']);
if (vtype === 'hyp_to_radius') {
const hyp = this.randInt(9, 60);
return {
chapterId: '4G2',
tier: 1,
title: "Rayon du cercle circonscrit (4ème)",
statement: `Un triangle rectangle a une hypoténuse de longueur $${hyp}\\text{ cm}$.\n**Quel est le rayon de son cercle circonscrit en cm ?**`,
type: "exact",
answer: String(hyp / 2),
hint1: "Dans un triangle rectangle, l'hypoténuse est un diamètre du cercle circonscrit. Le rayon vaut la moitié de l'hypoténuse.",
solution: `$$R = \\frac{\\text{Hypoténuse}}{2} = \\frac{${hyp}}{2} = ${hyp / 2}\\text{ cm}$$`
};
} else if (vtype === 'radius_to_hyp') {
const r = this.randInt(3, 25);
const hyp = r * 2;
return {
chapterId: '4G2',
tier: 1,
title: "Longueur de l'hypoténuse via le cercle circonscrit (4ème)",
statement: `Le cercle circonscrit à un triangle rectangle a un rayon $R = ${r}\\text{ cm}$.\n**Quelle est la longueur de l'hypoténuse de ce triangle en cm ?**`,
type: "exact",
answer: String(hyp),
hint1: "L'hypoténuse est le diamètre du cercle circonscrit ($D = 2 \\times R$).",
solution: `$$\\text{Hypoténuse} = 2 \\times R = 2 \\times ${r} = ${hyp}\\text{ cm}$$`
};
} else {
const [X, Y, Z] = this.shuffle('ABCDEFGHIJKLMNPRSTUV'.split('')).slice(0, 3);
const generic = this.randInt(0, 2) === 0;
const ansT = generic ? "Au milieu de l'hypoténuse" : `Le milieu du segment $[${Y}${Z}]$`;
const opts = this.shuffle(generic ? [
ansT,
"À l'intérieur du triangle sans être sur un côté",
"Sur le sommet de l'angle droit",
"Au milieu d'un des côtés de l'angle droit"
] : [ansT, `Le milieu du segment $[${X}${Y}]$`, `Le point $${X}$`, `Le milieu du segment $[${X}${Z}]$`]);
return {
chapterId: '4G2',
tier: 1,
title: "Position du centre du cercle circonscrit (4ème)",
statement: generic ? `Dans un triangle rectangle, où est situé le centre de son cercle circonscrit ?`
: `Le triangle $${X}${Y}${Z}$ est rectangle en $${X}$. **Quel est le centre de son cercle circonscrit ?**`,
type: "mcq",
options: opts,
answer: ansT,
correctIndex: opts.indexOf(ansT),
hint1: "L'hypoténuse est un diamètre du cercle circonscrit.",
solution: generic ? "Dans tout triangle rectangle, le centre du cercle circonscrit est exactement situé au milieu de son hypoténuse."
: `Le triangle est rectangle en $${X}$, donc son hypoténuse est $[${Y}${Z}]$ (le côté opposé à l'angle droit).\nDans un triangle rectangle, le centre du cercle circonscrit est le milieu de l'hypoténuse : c'est le **milieu de $[${Y}${Z}]$**.`
};
}
} else if (t === 2) {
const vtype = this.randChoice(['median_len', 'reciprocal_median', 'distance_vertices']);
if (vtype === 'median_len') {
const hyp = this.randInt(5, 14) * 2;
const triName = this.randChoice([
{ t: "ABC", right: "A", hyp: "BC" },
{ t: "EFG", right: "E", hyp: "FG" },
{ t: "MNP", right: "M", hyp: "NP" }
]);
return {
chapterId: '4G2',
tier: 2,
title: "Médiane issue de l'angle droit (4ème)",
statement: `Dans un triangle $${triName.t}$ rectangle en $${triName.right}$, l'hypoténuse $[${triName.hyp}]$ mesure $${hyp}\\text{ cm}$.\n**Quelle est la longueur de la médiane issue de $${triName.right}$ en cm ?**`,
type: "exact",
answer: String(hyp / 2),
hint1: "Dans un triangle rectangle, la médiane relative à l'hypoténuse mesure la moitié de l'hypoténuse.",
solution: `$$m = \\frac{${triName.hyp}}{2} = \\frac{${hyp}}{2} = ${hyp / 2}\\text{ cm}$$`
};
} else if (vtype === 'reciprocal_median') {
const m = this.randInt(4, 10);
const bc = m * 2, D = this.randChoice(['A', 'B', 'C']), E = 'ABC'.replace(D, ''), oui = this.randChoice([true, false]);
const am = oui ? m : m + this.randChoice([-1, 1]), juste = oui ? `Il est rectangle en ${D}` : `Il n'est pas rectangle en ${D}`;
const opts = this.shuffle([
`Il est rectangle en ${D}`,
"Il est équilatéral",
`Il est isocèle en ${D}`,
`Il n'est pas rectangle en ${D}`
]);
return {
chapterId: '4G2',
tier: 2,
title: "Réciproque de la médiane (4ème)",
statement: `Dans un triangle $ABC$, $M$ est le milieu de $[${E}]$. On donne $${E} = ${bc}$ cm et $${D}M = ${am}$ cm.\n**Que peut-on affirmer sur la nature du triangle $ABC$ ?**`,
type: "mcq",
options: opts,
answer: juste,
correctIndex: opts.indexOf(juste),
hint1: "Si dans un triangle, la médiane relative à un côté mesure la moitié de ce côté, alors ce triangle est rectangle.",
solution: `La moitié de $${E}$ est $${bc} \\div 2 = ${m}$ cm.\n` + (oui
? `La médiane $[${D}M]$ mesure aussi $${m}$ cm. Donc $MA = MB = MC$ : le point $${D}$ est sur le cercle de diamètre $[${E}]$, et le triangle $ABC$ est rectangle en $${D}$.`
: `La médiane $[${D}M]$ mesure $${am}$ cm. Si le triangle était rectangle en $${D}$, elle mesurerait la moitié de l'hypoténuse $[${E}]$, soit $${m}$ cm. Le triangle $ABC$ n'est donc pas rectangle en $${D}$.`)
};
} else {
const tri = this.randChoice(['ABC', 'DEF', 'KLM', 'RST', 'EFG', 'MNP']), S = this.randChoice([...tri]), [P, R] = [...tri].filter((x) => x !== S), forme = this.randInt(0, 2), fd = (x) => this.formatDecimal(x);
const hyp = this.randInt(7, 30), cote = this.randInt(Math.ceil(hyp / 3), hyp - 2, [hyp / 2]), r = hyp / 2, ans = forme === 0 ? r : forme === 1 ? hyp : hyp + cote;
return this._h4_Q('4G2', 2, {
title: "Distance du centre du cercle aux sommets (4ème)",
statement: `Le triangle $${tri}$ est rectangle en $${S}$ et $O$ est le milieu de $[${P}${R}]$. ${forme === 0 ? `L'hypoténuse mesure $${hyp}$ cm.\n**Quelle est la longueur $O${S}$, en cm ?**` : forme === 1 ? `La longueur $O${S}$ est égale à $${fd(r)}$ cm.\n**Quelle est la longueur $${P}${R}$, en cm ?**` : `On donne $O${S} = ${fd(r)}$ cm et $${P}${S} = ${cote}$ cm.\n**Quel est le périmètre du triangle $O${P}${S}$, en cm ?**`}`,
answer: String(ans),
hint1: 'Où se trouve le centre du cercle qui passe par les trois sommets d\'un triangle rectangle ?',
hint2: `$O$ est le centre de ce cercle : $O${S}$, $O${P}$ et $O${R}$ sont trois rayons.`,
solution: `Le triangle $${tri}$ est rectangle en $${S}$ : le milieu $O$ de l'hypoténuse $[${P}${R}]$ est le centre du cercle circonscrit, donc $O${S} = O${P} = O${R}$.\n${forme === 0 ? `$$O${S} = \\frac{${P}${R}}{2} = \\frac{${hyp}}{2} = ${fd(r)}$$\n**Conclusion :** $O${S} = ${fd(r)}$ cm.` : forme === 1 ? `L'hypoténuse est un diamètre : $${P}${R} = 2 \\times ${fd(r)} = ${hyp}$ cm.` : `En particulier, $O${P} = O${S} = ${fd(r)}$ cm.\n**Périmètre.** $${fd(r)} + ${fd(r)} + ${cote} = ${ans}$ cm.`}`,
fautes: (forme === 0 ? [{ a: hyp, m: 'C\'est la longueur de l\'hypoténuse, donc d\'un diamètre. Le segment cherché part du centre du cercle.' }, { a: 2 * hyp, m: 'Tu as doublé l\'hypoténuse. Le segment cherché est un rayon du cercle, plus court que le diamètre.' }]
: forme === 1 ? [{ a: r, m: 'C\'est la longueur d\'un rayon. L\'hypoténuse traverse tout le cercle, en passant par son centre.' }, { a: r / 2, m: 'Tu as divisé par deux. L\'hypoténuse est plus longue que le rayon : elle traverse tout le cercle.' }]
: [{ a: r + cote, m: `As-tu compté un seul rayon ? Dans le triangle $O${P}${S}$, deux côtés sont des rayons du cercle.` }, { a: 2 * hyp + cote, m: `Relis les côtés du triangle $O${P}${S}$ : deux d'entre eux partent du centre du cercle.` }, { a: r, m: 'C\'est la longueur d\'un seul côté. On demande le périmètre du triangle.' }]),
_v: { k: '4G2.centre' }
});
}
} else if (t === 3) {
const vtype = this.randChoice(['midsegment_direct', 'midsegment_reciprocal', 'midsegment_perim']);
if (vtype === 'midsegment_direct') {
const [A, B, C] = this.shuffle([...this.randChoice(['ABC', 'DEF', 'KLM', 'RST', 'EFG', 'MNP'])]), forme = this.randInt(0, 2), fd = (x) => this.formatDecimal(x); let ab, ac, bc;
do { ab = this.randInt(5, 18); ac = this.randInt(5, 18, [ab]); bc = this.randInt(5, 24, [ab, ac]); } while (bc >= ab + ac || ab >= bc + ac || ac >= ab + bc);
const ans = bc / 2, m = forme === 2 ? this.randInt(120, 230) : 0, rep = forme === 2 ? m / 2 : ans;
return this._h4_Q('4G2', 3, {
title: "Théorème de la droite des milieux (4ème)",
statement: forme === 2 ? `Vu de côté, le portique d'une balançoire a deux montants de même longueur, qui se rejoignent en haut. Au sol, leurs pieds sont écartés de $${m}$ cm. Une barre horizontale relie les milieux des deux montants.\n**Quelle est la longueur de cette barre, en cm ?**`
: `Dans un triangle $${[A, B, C].sort().join('')}$, $I$ est le milieu de $[${A}${B}]$ et $J$ est le milieu de $[${A}${C}]$. ${forme === 1 ? `On donne $${A}${B} = ${ab}$ cm, $${A}${C} = ${ac}$ cm et $${B}${C} = ${bc}$ cm.` : `On sait que $${B}${C} = ${bc}$ cm.`}\n**Calculer la longueur $IJ$, en cm.**`,
answer: String(rep),
hint1: forme === 2 ? 'Les deux montants et le sol forment un triangle. Que joint la barre ?' : 'Le segment $[IJ]$ joint les milieux de deux côtés. Lequel des trois côtés du triangle ne contient ni $I$ ni $J$ ?',
hint2: 'D\'après le théorème de la droite des milieux, le segment qui joint les milieux de deux côtés mesure la moitié du troisième côté.',
solution: forme === 2 ? `Les montants et le sol forment un triangle. La barre joint les milieux de deux côtés : elle mesure la moitié du troisième côté.\n$$${m} \\div 2 = ${fd(rep)}$$\n**Conclusion :** la barre mesure $${fd(rep)}$ cm.` : `$I$ est le milieu de $[${A}${B}]$ et $J$ celui de $[${A}${C}]$. D'après le théorème de la droite des milieux, $IJ$ est la moitié du troisième côté, $[${B}${C}]$ :\n$$IJ = \\frac{${B}${C}}{2} = \\frac{${bc}}{2} = ${fd(ans)}$$\n**Conclusion :** $IJ = ${fd(ans)}$ cm.`,
fautes: (forme === 2 ? [{ a: 2 * m, m: 'Tu as doublé l\'écartement. La barre est à mi-hauteur : est-elle plus longue ou plus courte que l\'écartement au sol ?' }, { a: m, m: 'C\'est l\'écartement au sol. À mi-hauteur, les montants sont plus rapprochés.' }]
: [...(forme ? [{ a: ab / 2, m: `Tu as pris la moitié de $${A}${B}$. Le segment $[IJ]$ est parallèle à un autre côté : lequel ?` }, { a: ac / 2, m: `Tu as pris la moitié de $${A}${C}$. Le segment $[IJ]$ est parallèle à un autre côté : lequel ?` }] : []), { a: 2 * bc, m: 'Tu as doublé. Le segment des milieux est-il plus long ou plus court que le côté qui lui est parallèle ?' }, { a: bc, m: 'C\'est la longueur du côté parallèle à $[IJ]$. Le segment des milieux est plus court.' }]).filter((x, i, l) => x.a !== rep && l.findIndex((y) => y.a === x.a) === i),
_v: { k: '4G2.milieux', f: 'demi' }
});
} else if (vtype === 'midsegment_reciprocal') {
const [A, B, C] = this.shuffle([...this.randChoice(['ABC', 'DEF', 'KLM', 'RST', 'EFG', 'MNP'])]), forme = this.randInt(0, 2), fd = (x) => this.formatDecimal(x), lieu = this.randChoice(['un étang', 'une mare', 'un bosquet']);
const ij = forme === 0 ? this.randInt(7, 31) / 2 : forme === 1 ? this.randInt(12, 45) : this.randInt(28, 55), v = 2 * ij, u = forme === 1 ? 'm' : 'cm';
return this._h4_Q('4G2', 3, {
title: "Calcul du troisième côté via les milieux (4ème)",
statement: forme === 0 ? `Dans un triangle $${[A, B, C].sort().join('')}$, $I$ est le milieu de $[${A}${B}]$ et $J$ est le milieu de $[${A}${C}]$. On sait que $IJ = ${fd(ij)}$ cm.\n**Quelle est la longueur $${B}${C}$, en cm ?**`
: forme === 1 ? `Les points $${B}$ et $${C}$ sont de part et d'autre d${lieu.replace(/^u/, '\'u')} : on ne peut pas mesurer $${B}${C}$. On choisit un point $${A}$ sur la terre ferme et on place les milieux $I$ de $[${A}${B}]$ et $J$ de $[${A}${C}]$. On mesure $IJ = ${ij}$ m.\n**Quelle est la distance $${B}${C}$, en mètres ?**`
: `Vu de côté, un escabeau ouvert forme un triangle avec le sol. Une barre horizontale relie les milieux des deux montants ; elle mesure $${ij}$ cm.\n**Quel est l'écartement des pieds de l'escabeau, en cm ?**`,
answer: String(v),
hint1: 'On connaît le segment qui joint deux milieux. Fais un schéma : est-il plus court ou plus long que le troisième côté ?',
hint2: 'D\'après le théorème de la droite des milieux, le segment qui joint les milieux de deux côtés mesure la moitié du troisième côté.',
solution: `Le segment connu joint les milieux de deux côtés du triangle. D'après le théorème de la droite des milieux, il mesure la moitié du troisième côté, qui est donc deux fois plus long :\n$$2 \\times ${fd(ij)} = ${v}$$\n**Conclusion :** ${forme === 2 ? 'les pieds sont écartés de' : `$${B}${C}$ est égal à`} $${v}$ ${u}.`,
fautes: [{ a: ij + 2, m: `Tu as ajouté $2$. « Deux fois plus long » se calcule avec une multiplication.` }, { a: ij / 2, m: 'Tu as divisé par deux. Le troisième côté est plus long que le segment qui joint les milieux.' }, { a: ij, m: 'C\'est la longueur du segment des milieux. Le troisième côté lui est parallèle, mais il est plus long.' }],
_v: { k: '4G2.milieux', f: 'double' }
});
} else {
const nom = this.randChoice(['ABC', 'DEF', 'KLM', 'RST', 'EFG', 'MNP']), forme = this.randInt(0, 2), fd = (x) => this.formatDecimal(x); let a, b, c;
do { a = this.randInt(6, 20); b = this.randInt(6, 20); c = this.randInt(6, 20); } while (a >= b + c || b >= a + c || c >= a + b);
const P = a + b + c, ans = forme === 1 ? P : P / 2, [x, y, z] = nom;
return this._h4_Q('4G2', 3, {
title: "Périmètre et droite des milieux (4ème)",
statement: `${forme === 0 ? `Un triangle $${nom}$ a un périmètre de $${P}$ cm.` : forme === 1 ? `On considère un triangle $${nom}$.` : `Un triangle $${nom}$ a pour côtés $${x}${y} = ${a}$ cm, $${y}${z} = ${b}$ cm et $${x}${z} = ${c}$ cm.`} On joint les milieux de ses trois côtés : on obtient un petit triangle${forme === 1 ? `, dont le périmètre est $${fd(P / 2)}$ cm.\n**Quel est le périmètre du triangle $${nom}$, en cm ?**` : '.\n**Quel est le périmètre de ce petit triangle, en cm ?**'}`,
answer: String(ans),
hint1: 'Compare chaque côté du petit triangle avec le côté du grand triangle qui lui est parallèle.',
hint2: 'D\'après le théorème de la droite des milieux, chaque côté du petit triangle mesure la moitié d\'un côté du grand.',
solution: `Chaque côté du petit triangle joint deux milieux : il mesure la moitié d'un côté de $${nom}$. Le périmètre du petit triangle est donc la moitié de celui du grand.\n${forme === 1 ? `Le grand périmètre est deux fois plus long : $2 \\times ${fd(P / 2)} = ${P}$ cm.` : `${forme === 2 ? `**Grand triangle.** $${a} + ${b} + ${c} = ${P}$ cm.\n` : ''}**Petit triangle.** $${P} \\div 2 = ${fd(P / 2)}$ cm.`}`,
fautes: forme === 1 ? [{ a: P / 4, m: 'Tu as divisé par deux. Le grand triangle contient le petit : son périmètre est plus grand.' }, { a: P / 2, m: 'C\'est le périmètre du petit triangle. Compare un côté du petit triangle avec le côté du grand qui lui est parallèle.' }, { a: 2 * P, m: 'Tu as multiplié par quatre : c\'est la règle des aires. Un périmètre est une longueur.' }]
: [{ a: P, m: 'C\'est le périmètre du grand triangle. Compare un côté du petit triangle avec le côté du grand qui lui est parallèle.' }, { a: 2 * P, m: 'Tu as doublé. Le petit triangle est à l\'intérieur du grand : son périmètre est plus petit.' }, { a: P / 4, m: 'C\'est l\'aire qui est divisée par quatre. Chaque côté du petit triangle mesure la moitié d\'un côté du grand.' }],
_v: { k: '4G2.milieux', f: 'perim' }
});
}
} else {
const vtype = this.randChoice(['semicircle_right', 'complementary_angles']);
if (vtype === 'semicircle_right') {
const tri = this.randChoice([
...['MNP', 'DEF', 'KLM', 'IJK', 'PQR', 'UVW'].flatMap((n) => [0, 1, 2].map((i) => ({ name: n, d1: n[(i + 1) % 3], d2: n[(i + 2) % 3], opp: n[i] }))),
{ name: "ABC", d1: "A", d2: "B", opp: "C" },
{ name: "EFG", d1: "E", d2: "G", opp: "F" },
{ name: "RST", d1: "S", d2: "T", opp: "R" }
]);
const correct = `Il est rectangle en ${tri.opp}`;
const wrong1 = `Il est rectangle en ${tri.d1}`;
const wrong2 = "Il est équilatéral";
const wrong3 = `Il est isocèle en ${tri.d2}`;
const opts = this.shuffle([correct, wrong1, wrong2, wrong3]);
return {
chapterId: '4G2',
tier: 4,
title: "Défi : Triangle inscrit dans un demi-cercle (4ème)",
statement: `Un triangle $${tri.name}$ est inscrit dans un cercle ayant pour diamètre le côté $[${tri.d1}${tri.d2}]$.\n**Que peut-on affirmer sur la nature du triangle $${tri.name}$ ?**`,
type: "mcq",
options: opts,
answer: correct,
correctIndex: opts.indexOf(correct),
hint1: `Le côté $[${tri.d1}${tri.d2}]$ est un diamètre du cercle circonscrit. Le sommet opposé est $${tri.opp}$.`,
solution: `Si un triangle est inscrit dans un cercle ayant pour diamètre l'un de ses côtés, alors il est rectangle au sommet opposé (en $${tri.opp}$).`
};
} else {
const angleAigu = this.randInt(20, 70);
const secondAngle = 90 - angleAigu;
return {
chapterId: '4G2',
tier: 4,
title: "Défi : Angles d'un triangle inscrit (4ème)",
statement: `Un triangle $ABC$ est inscrit dans un cercle dont un diamètre est $[BC]$. L'angle $\\widehat{ABC}$ mesure $${angleAigu}^\\circ$.\n**Quelle est la mesure de l'angle $\\widehat{ACB}$ en degrés ?**`,
type: "exact",
answer: String(secondAngle),
hint1: "Le triangle $ABC$ est rectangle en $A$ (car $[BC]$ est un diamètre). La somme des deux angles aigus vaut $90^\\circ$.",
solution: `1. $[BC]$ étant un diamètre, le triangle $ABC$ est rectangle en $A$ (donc $\\widehat{BAC} = 90^\\circ$).\n2. Dans un triangle rectangle, les deux angles aigus sont complémentaires :\n$$\\widehat{ACB} = 90^\\circ - ${angleAigu}^\\circ = ${secondAngle}^\\circ$$`
};
}
}
},
_h4_fams4G2(t) {
const Q = o => this._h4_Q('4G2', t, o);
const fd = v => this.formatDecimal(v);
const MIL = '**Théorème de la droite des milieux** : dans un triangle, si une droite passe par les milieux de deux côtés, alors elle est parallèle au troisième côté, et le segment qui joint ces deux milieux mesure la moitié du troisième côté.';
const MIL3 = '**Propriété** : dans un triangle, si une droite passe par le milieu d\'un côté et est parallèle à un deuxième côté, alors elle coupe le troisième côté en son milieu.';
const CERC = '**Cercle circonscrit à un triangle rectangle** : son centre est le milieu de l\'hypoténuse et son rayon est la moitié de l\'hypoténuse (l\'hypoténuse est un diamètre).';
const A = { n: 'A', x: 3.2, y: 6.4 }, B = { n: 'B', x: 0.4, y: 0.6 }, C = { n: 'C', x: 9.4, y: 0.6 };
const mid = (p, q, n) => ({ n, x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 });
const figIJ = () => { const I = mid(A, B, 'I'), J = mid(A, C, 'J'); return this._h4_svgTri([A, B, C], [I, J], [[I, J]]); };
const ft = v => this.formatDecimal(v, { text: true });
const r4 = v => Math.round(v * 1e4) / 1e4;
const thL = () => {
const [S, B, C, M, N] = this.randChoice([['A', 'B', 'C', 'M', 'N'], ['A', 'B', 'C', 'D', 'E'], ['R', 'S', 'T', 'U', 'V'], ['E', 'F', 'G', 'K', 'L'], ['O', 'P', 'Q', 'I', 'J']]);
return { S, B, C, M, N, SM: S + M, SB: S + B, SN: S + N, SC: S + C, MN: M + N, BC: B + C, MB: M + B, NC: N + C, tri: S + B + C };
};
const thFig = (L, lengths) => this.buildThalesEmboiteSvg({ A: L.S, B: L.B, C: L.C, M: L.M, N: L.N, lengths });
const thHyp = L => `Dans le triangle $${L.tri}$, le point $${L.M}$ appartient au côté $[${L.SB}]$ et le point $${L.N}$ au côté $[${L.SC}]$`;
const thSit = L => `Dans le triangle $${L.tri}$, $${L.M} \\in [${L.SB}]$, $${L.N} \\in [${L.SC}]$`;
const thDr = L => `$(${L.MN})$ et $(${L.BC})$`;
const thPar = L => `$(${L.MN}) \\parallel (${L.BC})$`;
const thQ1 = L => `\\frac{${L.SM}}{${L.SB}}`, thQ2 = L => `\\frac{${L.SN}}{${L.SC}}`, thQ3 = L => `\\frac{${L.MN}}{${L.BC}}`;
const thRap = L => `$$${thQ1(L)} = ${thQ2(L)} = ${thQ3(L)}$$`;
const THD = L => `**Théorème de Thalès** : dans le triangle $${L.tri}$, si $${L.M} \\in [${L.SB}]$, $${L.N} \\in [${L.SC}]$ et $(${L.MN}) \\parallel (${L.BC})$, alors $${thQ1(L)} = ${thQ2(L)} = ${thQ3(L)}$.`;
const THR = L => `**Réciproque du théorème de Thalès** : dans le triangle $${L.tri}$, si $${L.M} \\in [${L.SB}]$, $${L.N} \\in [${L.SC}]$ et $${thQ1(L)} = ${thQ2(L)}$, alors $(${L.MN}) \\parallel (${L.BC})$. Si ces deux quotients sont différents, les droites ne sont pas parallèles.`;
const thNon = L => `Les deux quotients sont différents. Or, si les droites ${thDr(L)} étaient parallèles, le théorème de Thalès donnerait l'égalité de ces quotients. Donc elles **ne sont pas parallèles**.`;
const thOui = L => `Les deux quotients sont égaux, avec $${L.M} \\in [${L.SB}]$ et $${L.N} \\in [${L.SC}]$. D'après la réciproque du théorème de Thalès, ${thPar(L)} : les droites sont **parallèles**.`;
const qf = (n, d) => `\\frac{${fd(n)}}{${fd(d)}}`;
const qSimp = (n, d) => { const s = this._h4_fr(n, d), raw = qf(n, d); return s === raw ? raw : `${raw} = ${s}`; };
const pFin = (a, b, d, res) => `\\frac{${fd(a)} \\times ${fd(b)}}{${fd(d)}} = \\frac{${fd(r4(a * b))}}{${fd(d)}} = ${fd(res)}`;
const THAL_R = [[1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5]];
const THAL_U = [1.5, 2, 2.5, 3, 4, 5, 6];
const NSP_MN = L => `On ne peut pas conclure sans connaître $${L.MN}$ et $${L.BC}$`;
const egL = () => {
const [p, q] = this.randChoice([['ABC', 'DEF'], ['MNP', 'RST'], ['EFG', 'IJK'], ['KLM', 'UVW']]);
return { a: p.split(''), b: this.shuffle(q.split('')) };
};
const egS = (T1, i, j) => `${T1[i]}${T1[j]}`;
const egA = (T1, i) => `\\widehat{${T1[(i + 1) % 3]}${T1[i]}${T1[(i + 2) % 3]}}`;
const egSeg = (L, i, j) => `$${egS(L.a, i, j)} = ${egS(L.b, i, j)}$`;
const egAng = (L, i) => `$${egA(L.a, i)} = ${egA(L.b, i)}$`;
const egTris = L => `$${L.a.join('')}$ et $${L.b.join('')}$`;
const egTri = () => { let s; do { s = [this.randInt(4, 15), this.randInt(4, 15), this.randInt(4, 15)]; } while (new Set(s).size < 3 || 2 * Math.max(...s) >= s[0] + s[1] + s[2]); return s; };
const EGCAS = '**Cas d\'égalité** : deux triangles sont égaux s\'ils ont trois côtés respectivement égaux, ou un angle égal compris entre deux côtés respectivement égaux, ou un côté égal compris entre deux angles respectivement égaux.';
const EGT = { ccc: 'Le cas des trois côtés', cac: 'Le cas de l\'angle compris entre deux côtés', aca: 'Le cas du côté compris entre deux angles' };
const EGO = { ccc: 'Oui, d\'après le cas des trois côtés', cac: 'Oui, d\'après le cas de l\'angle compris entre deux côtés', aca: 'Oui, d\'après le cas du côté compris entre deux angles', non: 'Non, ces données ne permettent pas de l\'affirmer' };
const egData = (L, kind) => {
const i = this.randInt(0, 2), j = (i + 1) % 3, k = (i + 2) % 3;
const list = kind === 'ccc' ? [egSeg(L, i, j), egSeg(L, j, k), egSeg(L, i, k)]
: kind === 'cac' ? [egSeg(L, i, j), egSeg(L, i, k), egAng(L, i)]
: kind === 'aca' ? [egSeg(L, j, k), egAng(L, j), egAng(L, k)]
: kind === 'ssa' ? [egSeg(L, i, j), egSeg(L, j, k), egAng(L, i)]
: [egAng(L, i), egAng(L, j), egAng(L, k)];
return { i, j, k, txt: this.shuffle(list).join(' ; ') };
};
const egPourquoi = (L, kind, d) => {
const { i, j, k } = d;
if (kind === 'ccc') return 'Les données portent sur les trois côtés : ils sont respectivement de même longueur.\n**Conclusion :** les triangles sont égaux d\'après le cas des trois côtés.';
if (kind === 'cac') return `Les côtés égaux $[${egS(L.a, i, j)}]$ et $[${egS(L.a, i, k)}]$ ont pour extrémité commune $${L.a[i]}$ : l'angle de sommet $${L.a[i]}$ est bien compris entre eux.\n**Conclusion :** les triangles sont égaux d'après le cas de l'angle compris entre deux côtés.`;
if (kind === 'aca') return `Les angles égaux ont pour sommets $${L.a[j]}$ et $${L.a[k]}$, les extrémités du côté $[${egS(L.a, j, k)}]$ : ce côté est bien compris entre eux.\n**Conclusion :** les triangles sont égaux d'après le cas du côté compris entre deux angles.`;
if (kind === 'ssa') return `L'angle donné a pour sommet $${L.a[i]}$, alors que les côtés donnés $[${egS(L.a, i, j)}]$ et $[${egS(L.a, j, k)}]$ ont pour extrémité commune $${L.a[j]}$ : l'angle **n'est pas compris** entre ces côtés. Aucun cas d'égalité ne s'applique.\n**Conclusion :** ces données ne permettent pas d'affirmer que les triangles sont égaux.`;
return 'Trois angles de même mesure ne suffisent pas : un triangle et son agrandissement ont les mêmes angles sans être superposables.\n**Conclusion :** ces données ne permettent pas d\'affirmer que les triangles sont égaux.';
};
const T = {
1: [
() => {
const L = egL(), kind = this.randChoice(['ccc', 'cac', 'aca']), d = egData(L, kind);
return this._h4_mcq('4G2', t, {
title: 'Cas d\'égalité : reconnaître le bon cas',
statement: `Les triangles ${egTris(L)} vérifient : ${d.txt}.\n**Quel cas d'égalité permet d'affirmer que ces deux triangles sont égaux ?**`,
hint1: 'Compte d\'abord les côtés et les angles cités, puis regarde si l\'angle (ou le côté) est encadré par les deux autres éléments.',
hint2: EGCAS,
solution: egPourquoi(L, kind, d),
_v: { k: '4G2.egCas', kind }
}, EGT[kind], [...Object.keys(EGT).filter(x => x !== kind).map(x => EGT[x]), 'Aucun cas d\'égalité ne s\'applique']);
},
() => {
const L = egL(), s = egTri(), r = this.randInt(0, 2), pairs = [[0, 1], [1, 2], [0, 2]], [x, y] = pairs[r];
return Q({
title: 'Triangles égaux : côté homologue',
statement: `Les triangles ${egTris(L)} sont égaux, écrits dans l'ordre des sommets homologues. On donne $${egS(L.a, 0, 1)} = ${s[0]}$ cm, $${egS(L.a, 1, 2)} = ${s[1]}$ cm et $${egS(L.a, 0, 2)} = ${s[2]}$ cm.\n**Combien mesure le côté $[${egS(L.b, x, y)}]$ (en cm) ?**`,
answer: String(s[r]),
hint1: 'Deux triangles égaux ont leurs côtés homologues de même longueur : associe d\'abord les sommets dans l\'ordre où les triangles sont écrits.',
hint2: `$${L.b[x]}$ est l'homologue de $${L.a[x]}$ et $${L.b[y]}$ est l'homologue de $${L.a[y]}$. Cherche le côté du premier triangle qui joint ces deux sommets.`,
solution: `Les triangles sont écrits dans l'ordre des sommets homologues : $${L.a[x]}$ correspond à $${L.b[x]}$ et $${L.a[y]}$ à $${L.b[y]}$.\nLe côté $[${egS(L.b, x, y)}]$ est donc l'homologue de $[${egS(L.a, x, y)}]$ : ils ont la même longueur.\n**Conclusion :** $${egS(L.b, x, y)} = ${s[r]}$ cm.`,
_v: { k: '4G2.egCote', val: s[r] }
});
},
() => {
const bc = this.randInt(3, 30) * 2 + this.randChoice([0, 1]);
const ij = bc / 2;
return Q({
title: 'Segment joignant les milieux de deux côtés',
statement: `${figIJ()}Dans le triangle $ABC$, $I$ est le milieu de $[AB]$ et $J$ est le milieu de $[AC]$. On sait que $BC = ${bc}$ cm.\n**Calculer la longueur $IJ$ (en cm).**`,
answer: String(ij),
hint1: 'Le segment $[IJ]$ relie les milieux de deux côtés du triangle : à quel côté est-il associé, et dans quel rapport ?',
hint2: MIL,
solution: `Dans le triangle $ABC$, $I$ est le milieu de $[AB]$ et $J$ celui de $[AC]$. D'après le théorème de la droite des milieux :\n$$IJ = \\frac{BC}{2} = \\frac{${bc}}{2} = ${fd(ij)}$$\n**Conclusion :** $IJ = ${fd(ij)}$ cm.`,
_v: { k: '4G2.ij', bc }
});
},
() => {
const L = thL(), [p, q] = this.randChoice(THAL_R), k = this.randInt(1, 6), z = this.randInt(2, 9);
const sm = p * k, sb = q * k, bc = q * z, mn = p * z;
return Q({
title: 'Théorème de Thalès : longueur du segment parallèle',
statement: `${thFig(L, { AM: ft(sm), AB: ft(sb), BC: ft(bc), MN: '?' })}${thHyp(L)}. Les droites ${thDr(L)} sont parallèles. On donne $${L.SM} = ${sm}$ cm, $${L.SB} = ${sb}$ cm et $${L.BC} = ${bc}$ cm.\n**Calculer la longueur $${L.MN}$ (en cm).**`,
answer: String(mn),
hint1: `Les droites ${thDr(L)} sont parallèles : écris les trois quotients égaux du théorème de Thalès, puis garde les deux qui contiennent $${L.MN}$ et des longueurs connues.`,
hint2: `${THD(L)} Ici, $${qf(sm, sb)} = \\frac{${L.MN}}{${bc}}$ : termine avec un produit en croix.`,
solution: `${thSit(L)} et ${thPar(L)}. D'après le théorème de Thalès :\n${thRap(L)}\nOn garde les deux quotients utiles : $${qf(sm, sb)} = \\frac{${L.MN}}{${bc}}$.\nPar produit en croix : $${L.MN} = ${pFin(sm, bc, sb, mn)}$.\n**Conclusion :** $${L.MN} = ${mn}$ cm.`,
_v: { k: '4G2.thMN', sm, sb, bc }
});
},
() => {
const L = thL(), yes = this.randInt(0, 1) === 1, [p, q] = this.randChoice(THAL_R);
const [k, j] = this.shuffle([2, 3, 4, 5, 6]).slice(0, 2);
const sm = p * k, sb = q * k, sc = q * j;
let sn = p * j;
if (!yes) {
const ecart = sc - (sb - sm);
sn = (this.randInt(0, 1) === 1 && ecart > 0) ? ecart : sn + this.randChoice([-1, 1]);
}
const OUI = `Oui, car $${thQ1(L)} = ${thQ2(L)}$`, NON = `Non, car $${thQ1(L)} \\neq ${thQ2(L)}$`;
return this._h4_mcq('4G2', t, {
title: 'Réciproque de Thalès : les droites sont-elles parallèles ?',
statement: `${thFig(L, { AM: ft(sm), AB: ft(sb), AN: ft(sn), AC: ft(sc) })}${thHyp(L)}. On donne $${L.SM} = ${sm}$ cm, $${L.SB} = ${sb}$ cm, $${L.SN} = ${sn}$ cm et $${L.SC} = ${sc}$ cm. La figure n'est pas à l'échelle.\n**Les droites ${thDr(L)} sont-elles parallèles ?**`,
hint1: `Calcule séparément $${thQ1(L)}$ et $${thQ2(L)}$, par exemple sous forme de fractions simplifiées, puis compare-les.`,
hint2: `${THR(L)} Ici, compare $${qf(sm, sb)}$ et $${qf(sn, sc)}$.`,
solution: `On calcule séparément les deux quotients :\n$$${thQ1(L)} = ${qSimp(sm, sb)} \\quad \\text{et} \\quad ${thQ2(L)} = ${qSimp(sn, sc)}$$\n${yes ? thOui(L) : thNon(L)}`,
_v: { k: '4G2.recQ', sm, sb, sn, sc, oui: OUI, non: NON }
}, yes ? OUI : NON, [yes ? NON : OUI, NSP_MN(L), 'On ne peut pas conclure sans mesurer des angles']);
}
],
2: [
() => {
const L = egL(), kind = this.randChoice(['ccc', 'cac', 'aca', 'ssa', 'aaa']), d = egData(L, kind);
const key = (kind === 'ssa' || kind === 'aaa') ? 'non' : kind;
return this._h4_mcq('4G2', t, {
title: 'Cas d\'égalité : les données suffisent-elles ?',
statement: `Les triangles ${egTris(L)} vérifient : ${d.txt}.\n**Peut-on affirmer que ces deux triangles sont égaux ?**`,
hint1: 'Repère combien de côtés et d\'angles sont cités, puis, s\'il y a un angle et deux côtés, vérifie que le sommet de l\'angle est l\'extrémité commune de ces côtés.',
hint2: EGCAS,
solution: egPourquoi(L, kind, d),
_v: { k: '4G2.egSuff', kind }
}, EGO[key], Object.keys(EGO).filter(x => x !== key).map(x => EGO[x]));
},
() => {
const L = egL(), s = egTri(), i = this.randInt(0, 2), j = (i + 1) % 3, k = (i + 2) % 3, askJ = this.randChoice([true, false]);
const ask = askJ ? [j, k] : [i, k], val = askJ ? s[1] : s[2];
return Q({
title: 'Triangles égaux : démontrer, puis en déduire un côté',
statement: `Les triangles ${egTris(L)} vérifient : ${egSeg(L, i, j)}, ${egAng(L, i)} et ${egAng(L, j)}. De plus, $${egS(L.a, i, j)} = ${s[0]}$ cm, $${egS(L.a, j, k)} = ${s[1]}$ cm et $${egS(L.a, i, k)} = ${s[2]}$ cm.\n**Combien mesure le côté $[${egS(L.b, ask[0], ask[1])}]$ (en cm) ?**`,
answer: String(val),
hint1: 'Commence par démontrer que les deux triangles sont égaux à l\'aide d\'un cas d\'égalité. Quel côté est encadré par les deux angles cités ?',
hint2: `Le côté $[${egS(L.a, i, j)}]$ est compris entre les angles de sommets $${L.a[i]}$ et $${L.a[j]}$. Une fois l'égalité établie, le côté cherché est l'homologue de $[${egS(L.a, ask[0], ask[1])}]$.`,
solution: `**Étape 1.** On a ${egSeg(L, i, j)}, et ce côté est compris entre deux angles respectivement de même mesure. D'après le cas du côté compris entre deux angles, les triangles sont égaux.\n**Étape 2.** Les côtés homologues ont la même longueur : $${egS(L.b, ask[0], ask[1])} = ${egS(L.a, ask[0], ask[1])}$.\n**Conclusion :** $${egS(L.b, ask[0], ask[1])} = ${val}$ cm.`,
_v: { k: '4G2.egCote', val }
});
},
() => {
if (Math.random() < 0.8) {
const noms = this.randChoice(['ABCIJ', 'EFGMN', 'RSTUV', 'KLMPQ', 'DEFIJ', 'ABCMN']).split(''), [i, j, k] = this.shuffle([0, 1, 2]);
const V = [A, B, C].map((p, z) => ({ ...p, n: noms[z] })), S = V[i], U = V[j], W = V[k], sg = (p, q) => [p.n, q.n].sort().join('');
const cas = this.randChoice([0, 1, 2]), demi = this.randInt(4, 9), y = this.randInt(4, 9, [demi]), long = cas === 1 ? 2 * y + this.randChoice([-2, -1, 1, 2]) : 2 * y;
const flou = Math.random() < 0.5, dit = cas === 0 && Math.random() < 0.4, ditI = !dit && Math.random() < 0.4;
const I = mid(S, U, noms[3]), p = cas === 1 ? y / long : cas === 0 ? 0.5 : this.randChoice([0.35, 0.4, 0.62]), J = { n: noms[4], x: S.x + (W.x - S.x) * p, y: S.y + (W.y - S.y) * p };
const nI = noms[3], nJ = noms[4], d = sg(I, J), t3 = sg(U, W), sI = `${S.n}${nI}`, sJ = `${S.n}${nJ}`, su = sg(S, U), sw = sg(S, W);
const texI = ditI ? `$${nI}$ est le point de $[${su}]$ tel que $${sI} = ${demi}$ cm, et $${su} = ${2 * demi}$ cm` : `$${nI}$ est le milieu de $[${su}]$`;
const texJ = dit ? `$${nJ}$ est le milieu de $[${sw}]$` : cas < 2 ? `$${nJ}$ est le point de $[${sw}]$ tel que $${sJ} = ${y}$ cm, et $${sw} = ${long}$ cm` : flou ? `$${nJ}$ est un point de $[${sw}]$` : `$${nJ}$ est le point de $[${sw}]$ tel que $${sJ} = ${y}$ cm`;
const PAR = 'Elles sont parallèles', SEC = 'Elles sont sécantes', RIEN = 'On ne peut rien affirmer', PERP = 'Elles sont perpendiculaires', bon = [PAR, SEC, RIEN][cas];
const mI = ditI ? `$${sI} = ${demi}$ cm est la moitié de $${su} = ${2 * demi}$ cm : $${nI}$ est le milieu de $[${su}]$.` : `$${nI}$ est le milieu de $[${su}]$.`;
const M = {
[PAR]: cas === 1 ? `Compare $${sJ}$ avec la moitié de $${sw}$ : que peux-tu dire de la place de $${nJ}$ ?` : `Le théorème de la droite des milieux demande deux milieux. Que sait-on vraiment de $${nJ}$ ?`,
[SEC]: cas === 0 ? 'Cherche où est chaque point sur son côté, puis relis le théorème de la droite des milieux.' : `La figure n'est pas à l'échelle. Avec les seules données de l'énoncé, connaît-on la place de $${nJ}$ ?`,
[RIEN]: `L'énoncé permet de placer $${nI}$ et $${nJ}$ sur leurs côtés. Compare leur place avec celle des milieux.`,
[PERP]: 'Rien ne parle ici d\'angle droit : ni l\'énoncé, ni la propriété sur les milieux.'
};
return this._h4_mcq('4G2', t, {
title: 'Droite des milieux et parallélisme',
statement: `${this._h4_svgTri(V, [I, J], [[I, J]])}Dans le triangle $${noms.slice(0, 3).join('')}$, ${texI} ; ${texJ}. La figure n'est pas à l'échelle.\n**Que peut-on affirmer des droites $(${d})$ et $(${t3})$ ?**`,
hint1: `Que sait-on exactement du point $${nI}$ ? Et du point $${nJ}$ ? Relis l'énoncé, sans te fier à la figure.`,
hint2: `**Théorème de la droite des milieux** : dans un triangle, la droite qui passe par les milieux de deux côtés est parallèle au troisième. Et si une parallèle à un côté passe par le milieu d'un deuxième côté, elle coupe le troisième en son milieu.`,
solution: cas === 0 ? `${mI}\n${dit ? `$${nJ}$ est le milieu de $[${sw}]$.` : `$${sJ} = ${y}$ cm est la moitié de $${sw} = ${long}$ cm : $${nJ}$ est le milieu de $[${sw}]$.`}\nLa droite $(${d})$ passe par les milieux de deux côtés du triangle.\n**Conclusion :** d'après le théorème de la droite des milieux, $(${d}) \\parallel (${t3})$.`
: cas === 1 ? `${mI}\nLa moitié de $${sw}$ est $${fd(long / 2)}$ cm, et $${sJ} = ${y}$ cm : $${nJ}$ n'est pas le milieu de $[${sw}]$.\nSi $(${d})$ était parallèle à $(${t3})$, elle passerait par le milieu de $[${su}]$, donc elle couperait $[${sw}]$ en son milieu. Ce n'est pas le cas.\n**Conclusion :** les droites $(${d})$ et $(${t3})$ ne sont pas parallèles : elles sont sécantes.`
: `${mI}\n${flou ? `$${nJ}$ peut être n'importe où sur $[${sw}]$.` : `On connaît $${sJ}$, mais pas $${sw}$ : on ne sait pas si $${nJ}$ est le milieu de $[${sw}]$.`}\nSi $${nJ}$ est le milieu, les droites sont parallèles ; sinon, elles sont sécantes.\n**Conclusion :** on ne peut rien affirmer.`,
fautes: Object.keys(M).filter((a) => a !== bon).map((a) => ({ a, m: M[a] })),
_v: { k: '4G2.parLu' }
}, bon, [PAR, SEC, RIEN, PERP].filter((a) => a !== bon));
}
const PAR = 'Elles sont parallèles', RIEN = 'On ne peut rien affirmer', cas = this.randChoice([0, 1, 2, 2]), k = this.randChoice([0.35, 0.4, 0.62]);
const I = mid(A, B, 'I'), J = cas === 0 ? mid(A, C, 'J') : cas === 1 ? mid(B, C, 'J') : { n: 'J', x: A.x + (C.x - A.x) * k, y: A.y + (C.y - A.y) * k };
const cote = cas === 1 ? 'BC' : 'AC', autre = cas === 1 ? 'AC' : 'BC';
return this._h4_mcq('4G2', t, {
title: 'Droite des milieux et parallélisme',
statement: `${this._h4_svgTri([A, B, C], [I, J], [[I, J]])}Dans le triangle $ABC$, $I$ est le milieu de $[AB]$ et $J$ est ${cas < 2 ? 'le milieu' : 'un point'} de $[${cote}]$. La figure n'est pas à l'échelle.\n**Que peut-on affirmer des droites $(IJ)$ et $(${autre})$ ?**`,
hint1: 'Que sait-on exactement du point $I$ ? Et du point $J$ ? Relis l\'énoncé, sans te fier à la figure.',
hint2: '**Théorème de la droite des milieux** (première partie) : dans un triangle, la droite qui passe par les milieux de deux côtés a une position particulière par rapport au troisième côté.',
solution: cas < 2 ? `La droite $(IJ)$ passe par les milieux $I$ de $[AB]$ et $J$ de $[${cote}]$.\nD'après le théorème de la droite des milieux, elle est **parallèle** au troisième côté : $(IJ) \\parallel (${autre})$.`
: `On sait que $I$ est un milieu, mais $J$ peut être n'importe où sur $[${cote}]$. Le théorème de la droite des milieux demande **deux** milieux : il ne s'applique pas.\nSelon la place de $J$, les droites $(IJ)$ et $(${autre})$ sont parallèles ou sécantes : on ne peut rien affirmer.`,
_v: { k: '4G2.par', milieux: cas < 2 }
}, cas < 2 ? PAR : RIEN, [cas < 2 ? RIEN : PAR, 'Elles sont perpendiculaires', `Elles se coupent en un point situé entre $${autre[0]}$ et $${autre[1]}$`]);
},
() => {
const ac = this.randInt(3, 30) * 2 + this.randChoice([0, 1]);
const I = mid(A, B, 'I'), J = mid(A, C, 'J');
const svg = this._h4_svgTri([A, B, C], [I, J], [[I, J]]);
return Q({
title: 'Parallèle passant par un milieu',
statement: `${svg}Dans le triangle $ABC$, $I$ est le milieu de $[AB]$. La parallèle à $(BC)$ passant par $I$ coupe $[AC]$ en $J$. On sait que $AC = ${ac}$ cm.\n**Calculer $AJ$ (en cm).**`,
answer: String(ac / 2),
hint1: 'On ne sait pas encore que $J$ est un milieu : c\'est justement ce que permet de démontrer une propriété du cours (milieu + parallèle).',
hint2: MIL3,
solution: `**Étape 1.** Dans le triangle $ABC$, la droite $(IJ)$ passe par le milieu $I$ de $[AB]$ et est parallèle à $(BC)$.\n**Étape 2.** D'après la propriété, elle coupe $[AC]$ en son milieu : $J$ est le milieu de $[AC]$.\n**Étape 3.** $AJ = \\frac{AC}{2} = \\frac{${ac}}{2} = ${fd(ac / 2)}$.\n**Conclusion :** $AJ = ${fd(ac / 2)}$ cm.`,
_v: { k: '4G2.aj', ac }
});
},
() => {
const L = thL(), [p, q] = this.randChoice([[1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [3, 8], [5, 8]]);
const [u, w] = this.shuffle(THAL_U).slice(0, 2);
const Pa = [{ s: L.SM, b: L.SB, ks: 'AM', kb: 'AB' }, { s: L.SN, b: L.SC, ks: 'AN', kb: 'AC' }, { s: L.MN, b: L.BC, ks: 'MN', kb: 'BC' }];
const [i, j] = this.shuffle([0, 1, 2]).slice(0, 2), petit = this.randInt(0, 1) === 1;
const a = Pa[i], x = Pa[j], ps = r4(p * u), pb = r4(q * u), xs = r4(p * w), xb = r4(q * w);
const nom = petit ? x.s : x.b, connu = petit ? x.b : x.s, vc = petit ? xb : xs, res = petit ? xs : xb;
const eg = petit ? `${qf(ps, pb)} = \\frac{${nom}}{${fd(xb)}}` : `${qf(ps, pb)} = \\frac{${fd(xs)}}{${nom}}`;
const calc = petit ? pFin(ps, xb, pb, res) : pFin(pb, xs, ps, res);
const lg = { [a.ks]: ft(ps), [a.kb]: ft(pb), [petit ? x.kb : x.ks]: ft(vc), [petit ? x.ks : x.kb]: '?' };
return Q({
title: 'Théorème de Thalès : produit en croix',
statement: `${thFig(L, lg)}${thHyp(L)}. Les droites ${thDr(L)} sont parallèles. On donne $${a.s} = ${fd(ps)}$ cm, $${a.b} = ${fd(pb)}$ cm et $${connu} = ${fd(vc)}$ cm.\n**Calculer $${nom}$ (en cm).**`,
answer: ft(res),
hint1: `Écris les trois quotients égaux en partant du sommet commun $${L.S}$, puis choisis ceux qui font intervenir $${nom}$ et trois longueurs connues.`,
hint2: `Ici, $${eg}$ : le produit en croix permet d'isoler $${nom}$.`,
solution: `${thSit(L)} et ${thPar(L)}. D'après le théorème de Thalès :\n${thRap(L)}\nOn garde les deux quotients utiles : $${eg}$.\nPar produit en croix : $${nom} = ${calc}$.\n**Conclusion :** $${nom} = ${fd(res)}$ cm.`,
_v: { k: '4G2.thInc', petit, ps, pb, c: vc }
});
},
() => {
const L = thL(), yes = this.randInt(0, 1) === 1;
const RT = [[1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [3, 10], [7, 10]];
const [p1, q1] = this.randChoice(RT);
let [p2, q2] = [p1, q1];
if (!yes) do { [p2, q2] = this.randChoice(RT); } while (p2 * q1 === p1 * q2);
const [u1, u2] = this.shuffle([1.5, 2, 2.5, 3, 4, 5]).slice(0, 2);
const sm = r4(p1 * u1), sb = r4(q1 * u1), sn = r4(p2 * u2), sc = r4(q2 * u2), r1 = r4(p1 / q1), r2 = r4(p2 / q2);
const OUI = v => `Oui : les deux quotients valent $${fd(v)}$`, NON = (a, b) => `Non : les quotients valent $${fd(a)}$ et $${fd(b)}$`;
const good = yes ? OUI(r1) : NON(r1, r2);
const bad = yes ? [NON(r1, r4(1 - r1)), OUI(r4(1 - r1)), NSP_MN(L)] : [OUI(r1), OUI(r2), NSP_MN(L)];
return this._h4_mcq('4G2', t, {
title: 'Réciproque de Thalès : comparer deux quotients',
statement: `${thFig(L, { AM: ft(sm), AB: ft(sb), AN: ft(sn), AC: ft(sc) })}${thHyp(L)}. On donne $${L.SM} = ${fd(sm)}$ cm, $${L.SB} = ${fd(sb)}$ cm, $${L.SN} = ${fd(sn)}$ cm et $${L.SC} = ${fd(sc)}$ cm. La figure n'est pas à l'échelle.\n**Les droites ${thDr(L)} sont-elles parallèles ?**`,
hint1: `Effectue les deux divisions $${L.SM} \\div ${L.SB}$ et $${L.SN} \\div ${L.SC}$, l'une après l'autre, puis confronte les résultats à la réciproque du théorème de Thalès.`,
hint2: `${THR(L)} Ici, calcule $${qf(sm, sb)}$ puis $${qf(sn, sc)}$.`,
solution: `On calcule séparément les deux quotients :\n$$${thQ1(L)} = ${qf(sm, sb)} = ${fd(r1)} \\quad \\text{et} \\quad ${thQ2(L)} = ${qf(sn, sc)} = ${fd(r2)}$$\n${yes ? thOui(L) : thNon(L)}`,
_v: { k: '4G2.recDec', sm, sb, sn, sc }
}, good, bad);
}
],
3: [
() => {
const [S, U, V, H] = this.randChoice([['A', 'B', 'C', 'M'], ['R', 'S', 'T', 'H'], ['E', 'F', 'G', 'I'], ['K', 'L', 'N', 'P']]);
const P1 = { n: S, x: 4.6, y: 6.5 }, P2 = { n: U, x: 1, y: 0.8 }, P3 = { n: V, x: 8.2, y: 0.8 }, P4 = { n: H, x: 4.6, y: 0.8 };
const svg = this._h4_svgTri([P1, P2, P3], [P4], [[P1, P4]]);
const sommet = this.randChoice([true, false]);
const x = sommet ? 2 * this.randInt(15, 65) : this.randInt(25, 80);
const val = sommet ? x / 2 : 90 - x;
const base = `Le triangle $${S}${U}${V}$ est isocèle en $${S}$ et $${H}$ est le milieu de $[${U}${V}]$ (la figure n'est pas à l'échelle).`;
const etape = `**Étape 1.** Dans les triangles $${S}${U}${H}$ et $${S}${V}${H}$ : $${S}${U} = ${S}${V}$ (triangle isocèle), $${U}${H} = ${V}${H}$ ($${H}$ milieu de $[${U}${V}]$) et le côté $[${S}${H}]$ est commun. D'après le cas des trois côtés, ces triangles sont égaux.`;
return Q({
title: 'Triangles égaux dans un triangle isocèle',
statement: `${svg}${base} On sait que $\\widehat{${sommet ? U + S + V : S + U + V}} = ${x}^\\circ$.\n**Quelle est la mesure (en degrés) de l'angle $\\widehat{${U}${S}${H}}$ ?**`,
answer: String(val),
hint1: `Démontre que les triangles $${S}${U}${H}$ et $${S}${V}${H}$ sont égaux, puis compare leurs angles homologues.`,
hint2: sommet ? `Les angles $\\widehat{${U}${S}${H}}$ et $\\widehat{${V}${S}${H}}$ sont homologues et, à eux deux, ils forment l'angle $\\widehat{${U}${S}${V}}$.`
: `Les angles $\\widehat{${S}${H}${U}}$ et $\\widehat{${S}${H}${V}}$ sont homologues et supplémentaires : ils sont donc droits. Utilise ensuite la somme des angles du triangle $${S}${U}${H}$.`,
solution: sommet
? `${etape}\n**Étape 2.** Les angles homologues $\\widehat{${U}${S}${H}}$ et $\\widehat{${V}${S}${H}}$ ont la même mesure, et leur somme vaut $${x}^\\circ$.\n**Conclusion :** $\\widehat{${U}${S}${H}} = \\frac{${x}}{2} = ${val}^\\circ$.`
: `${etape}\n**Étape 2.** Les angles homologues $\\widehat{${S}${H}${U}}$ et $\\widehat{${S}${H}${V}}$ ont la même mesure et sont supplémentaires : chacun mesure $90^\\circ$.\n**Étape 3.** Dans le triangle $${S}${U}${H}$, la somme des angles vaut $180^\\circ$ : $\\widehat{${U}${S}${H}} = 180^\\circ - 90^\\circ - ${x}^\\circ = ${val}^\\circ$.\n**Conclusion :** $\\widehat{${U}${S}${H}} = ${val}^\\circ$.`,
_v: { k: '4G2.egIso', sommet, x }
});
},
() => {
const L = egL(), s = egTri(), i = this.randInt(0, 2), j = (i + 1) % 3, k = (i + 2) % 3, direct = this.randChoice([true, false]);
const per = s[0] + s[1] + s[2];
const nom2 = L.b.join('');
return Q({
title: direct ? 'Triangles égaux : périmètre du second triangle' : 'Triangles égaux : se ramener au cas d\'égalité',
statement: `Les triangles ${egTris(L)} vérifient : ${egSeg(L, i, j)}, ${egAng(L, i)} et ${direct ? egAng(L, j) : egAng(L, k)}. De plus, $${egS(L.a, i, j)} = ${s[0]}$ cm, $${egS(L.a, j, k)} = ${s[1]}$ cm et $${egS(L.a, i, k)} = ${s[2]}$ cm.\n**Calculer le périmètre du triangle $${nom2}$ (en cm).**`,
answer: String(per),
hint1: direct ? 'Démontre d\'abord que les deux triangles sont égaux : le côté cité est-il compris entre les deux angles cités ?'
: 'Le côté cité n\'est pas compris entre les deux angles cités. Que peut-on dire du troisième angle de chaque triangle ?',
hint2: direct ? 'Deux triangles égaux ont leurs côtés homologues de même longueur : ils ont donc aussi le même périmètre.'
: `Dans chaque triangle, la somme des angles vaut $180^\\circ$ : les angles de sommets $${L.a[j]}$ et $${L.b[j]}$ ont donc la même mesure. Le côté cité est alors compris entre deux angles égaux.`,
solution: `${direct ? '' : `**Étape préliminaire.** La somme des angles d'un triangle vaut $180^\\circ$. Les triangles ont deux angles respectivement de même mesure, donc leurs troisièmes angles sont aussi de même mesure : ${egAng(L, j)}.\n`}**Étape 1.** ${egSeg(L, i, j)} et ce côté est compris entre deux angles respectivement de même mesure. D'après le cas du côté compris entre deux angles, les triangles sont égaux.\n**Étape 2.** Leurs côtés homologues ont la même longueur, donc ils ont le même périmètre : $${s[0]} + ${s[1]} + ${s[2]} = ${per}$.\n**Conclusion :** le périmètre du triangle $${nom2}$ est de $${per}$ cm.`,
_v: { k: '4G2.egPerim', p: s[0], q: s[1], r: s[2] }
});
},
() => {
const ab = this.randInt(4, 20), ac = this.randInt(4, 20); let bc; do { bc = this.randInt(4, 20); } while (bc >= ab + ac || ab >= bc + ac || ac >= ab + bc);
const p = (ab + ac + bc) / 2;
return Q({
title: 'Périmètre du triangle formé avec deux milieux',
statement: `${figIJ()}Le triangle $ABC$ a pour côtés $AB = ${ab}$ cm, $AC = ${ac}$ cm et $BC = ${bc}$ cm. $I$ et $J$ sont les milieux respectifs de $[AB]$ et $[AC]$.\n**Calculer le périmètre du triangle $AIJ$ (en cm).**`,
answer: String(p),
hint1: 'Il faut les trois côtés du triangle $AIJ$ : deux sont des moitiés de côtés de $ABC$ (définition du milieu), le troisième s\'obtient avec un théorème.',
hint2: `${MIL} Et si $I$ est le milieu de $[AB]$, alors $AI = \\frac{AB}{2}$.`,
solution: `**Étape 1 (milieux).** $AI = \\frac{${ab}}{2} = ${fd(ab / 2)}$ cm et $AJ = \\frac{${ac}}{2} = ${fd(ac / 2)}$ cm.\n**Étape 2 (théorème de la droite des milieux).** $IJ = \\frac{BC}{2} = \\frac{${bc}}{2} = ${fd(bc / 2)}$ cm.\n**Étape 3 (périmètre).** $${fd(ab / 2)} + ${fd(ac / 2)} + ${fd(bc / 2)} = ${fd(p)}$.\n**Conclusion :** le périmètre de $AIJ$ est $${fd(p)}$ cm.`,
_v: { k: '4G2.perimAIJ', ab, ac, bc }
});
},
() => {
const [u, v, c] = this.randChoice([[6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [3, 4, 5], [20, 21, 29], [15, 20, 25], [10, 24, 26], [18, 24, 30], [16, 30, 34], [9, 40, 41], [21, 28, 35], [12, 35, 37]]), [a, b] = this.shuffle([u, v]);
const tri = this.randChoice(['EFG', 'ABC', 'KLM', 'RST', 'MNP']), S = this.randChoice([...tri]), [P, R] = [...tri].filter((x) => x !== S), forme = this.randInt(0, 2), h = `${P}${R}`, sa = `${S}${P}`, sb = `${S}${R}`, ans = forme === 2 ? b : c / 2;
return Q({
title: 'Rayon du cercle circonscrit après Pythagore',
statement: forme === 2 ? `Le triangle $${tri}$ est rectangle en $${S}$, avec $${sa} = ${a}$ cm. Son cercle circonscrit a un rayon de $${fd(c / 2)}$ cm.\n**Calculer la longueur $${sb}$ (en cm).**` : `Le triangle $${tri}$ est rectangle en $${S}$, avec $${sa} = ${a}$ cm et $${sb} = ${b}$ cm.\n**Calculer ${forme ? `la distance (en cm) du point $${S}$ au milieu de $[${h}]$` : `le rayon (en cm) du cercle circonscrit au triangle $${tri}$`}.**`,
answer: String(ans),
hint1: forme === 2 ? 'Le rayon donne la longueur d\'un côté du triangle rectangle : lequel ?' : forme ? 'Que représente le milieu de l\'hypoténuse pour le cercle circonscrit ? Calcule ensuite l\'hypoténuse.' : 'Le rayon dépend de l\'hypoténuse, qui n\'est pas donnée : calcule-la d\'abord.',
hint2: `${CERC} Théorème de Pythagore : $${h}^2 = ${sa}^2 + ${sb}^2$.`,
solution: forme === 2 ? `**Étape 1 (cercle circonscrit).** L'hypoténuse $[${h}]$ est un diamètre : $${h} = 2 \\times ${fd(c / 2)} = ${c}$ cm.\n**Étape 2 (Pythagore).** $${sb}^2 = ${c}^2 - ${a}^2 = ${c * c} - ${a * a} = ${b * b}$.\n**Conclusion :** $${sb} = \\sqrt{${b * b}} = ${b}$ cm.`
: `**Étape 1 (Pythagore).** $${tri}$ est rectangle en $${S}$ : $${h}^2 = ${a}^2 + ${b}^2 = ${a * a} + ${b * b} = ${c * c}$, donc $${h} = ${c}$ cm.\n**Étape 2 (cercle circonscrit).** L'hypoténuse $[${h}]$ est un diamètre du cercle circonscrit : son milieu est le centre du cercle, et le rayon est $${c} \\div 2 = ${fd(c / 2)}$ cm.\n**Conclusion :** ${forme ? `$${S}$ est sur le cercle, donc la distance cherchée est un rayon : $${fd(c / 2)}$ cm.` : `le rayon est $${fd(c / 2)}$ cm.`}`,
fautes: (forme === 2 ? [{ a: c, m: 'C\'est la longueur de l\'hypoténuse. Elle sert maintenant à calculer le côté demandé.' }, { a: c - a, m: 'Tu as soustrait les longueurs. Dans le théorème de Pythagore, ce sont les carrés des longueurs qu\'on soustrait.' }, { a: c / 2, m: 'C\'est le rayon donné dans l\'énoncé. Quel côté du triangle est un diamètre du cercle ?' }]
: [{ a: c, m: 'C\'est la longueur de l\'hypoténuse, donc d\'un diamètre du cercle. On demande une longueur qui part du centre.' }, { a: (a + b) / 2, m: 'Tu as additionné les côtés de l\'angle droit. L\'hypoténuse se calcule avec les carrés, grâce au théorème de Pythagore.' }, { a: c * c / 2, m: 'Tu as pris la moitié du carré de l\'hypoténuse. Il manque une racine carrée, avant de prendre la moitié.' }]).filter((x, i, l) => x.a !== ans && l.findIndex((y) => y.a === x.a) === i),
_v: { k: '4G2.rayonPyth' }
});
},
() => {
const ang = this.randInt(25, 85);
return Q({
title: 'Droite des milieux et angles correspondants',
statement: `${figIJ()}Dans le triangle $ABC$, $I$ est le milieu de $[AB]$ et $J$ est le milieu de $[AC]$. On sait que $\\widehat{ABC} = ${ang}^\\circ$.\n**Quelle est la mesure (en degrés) de l'angle $\\widehat{AIJ}$ ?**`,
answer: String(ang),
hint1: 'Démontre d\'abord que $(IJ)$ et $(BC)$ sont parallèles, puis repère la position des angles $\\widehat{AIJ}$ et $\\widehat{ABC}$ par rapport à la sécante $(AB)$.',
hint2: `${MIL} Si deux droites parallèles sont coupées par une sécante, les angles correspondants ont la même mesure.`,
solution: `**Étape 1.** D'après le théorème de la droite des milieux, $(IJ) \\parallel (BC)$.\n**Étape 2.** Les angles $\\widehat{AIJ}$ et $\\widehat{ABC}$ sont correspondants (sécante $(AB)$), et les droites sont parallèles : ils ont la même mesure.\n**Conclusion :** $\\widehat{AIJ} = ${ang}^\\circ$.`,
_v: { k: '4G2.angle', ang }
});
},
() => {
const L = thL(), [p, q] = this.randChoice(THAL_R), [u, w] = this.shuffle(THAL_U).slice(0, 2), v = this.randInt(0, 2);
const sm = r4(p * u), mb = r4((q - p) * u), sb = r4(q * u), pet = r4(p * w), gr = r4(q * w), reste = r4((q - p) * w);
if (v === 0) {
return Q({
title: 'Théorème de Thalès : calculer d\'abord un côté',
statement: `${thFig(L, { AM: ft(sm), MB: ft(mb), AN: ft(pet), AC: '?' })}${thHyp(L)}. Les droites ${thDr(L)} sont parallèles. On donne $${L.SM} = ${fd(sm)}$ cm, $${L.MB} = ${fd(mb)}$ cm et $${L.SN} = ${fd(pet)}$ cm.\n**Calculer $${L.SC}$ (en cm).**`,
answer: ft(gr),
hint1: `La longueur $${L.SB}$ n'est pas donnée : calcule-la à partir de $${L.SM}$ et $${L.MB}$, puis écris l'égalité de Thalès qui contient $${L.SC}$.`,
hint2: `$${L.M}$ appartient à $[${L.SB}]$, donc $${L.SB} = ${fd(sm)} + ${fd(mb)}$. Ensuite, $${thQ1(L)} = ${thQ2(L)}$ : remplace les longueurs connues et fais un produit en croix.`,
solution: `**Étape 1.** $${L.M} \\in [${L.SB}]$, donc $${L.SB} = ${fd(sm)} + ${fd(mb)} = ${fd(sb)}$ cm.\n**Étape 2.** ${thSit(L)} et ${thPar(L)}. D'après le théorème de Thalès, $${thQ1(L)} = ${thQ2(L)}$, soit $${qf(sm, sb)} = \\frac{${fd(pet)}}{${L.SC}}$.\n**Étape 3.** Par produit en croix, $${L.SC} = ${pFin(sb, pet, sm, gr)}$.\n**Conclusion :** $${L.SC} = ${fd(gr)}$ cm.`,
_v: { k: '4G2.thCote', sm, mb, sn: pet }
});
}
if (v === 1) {
return Q({
title: 'Théorème de Thalès : terminer par une soustraction',
statement: `${thFig(L, { AM: ft(sm), AB: ft(sb), AC: ft(gr), NC: '?' })}${thHyp(L)}. Les droites ${thDr(L)} sont parallèles. On donne $${L.SM} = ${fd(sm)}$ cm, $${L.SB} = ${fd(sb)}$ cm et $${L.SC} = ${fd(gr)}$ cm.\n**Calculer $${L.NC}$ (en cm).**`,
answer: ft(reste),
hint1: `Calcule d'abord $${L.SN}$ avec le théorème de Thalès ; comme $${L.N}$ appartient à $[${L.SC}]$, $${L.NC}$ s'obtient ensuite par une soustraction.`,
hint2: `Ici, $${qf(sm, sb)} = \\frac{${L.SN}}{${fd(gr)}}$ ; une fois $${L.SN}$ trouvée, utilise $${L.NC} = ${L.SC} - ${L.SN}$.`,
solution: `**Étape 1.** ${thSit(L)} et ${thPar(L)}. D'après le théorème de Thalès, $${thQ1(L)} = ${thQ2(L)}$, soit $${qf(sm, sb)} = \\frac{${L.SN}}{${fd(gr)}}$.\n**Étape 2.** Par produit en croix, $${L.SN} = ${pFin(sm, gr, sb, pet)}$ cm.\n**Étape 3.** $${L.N} \\in [${L.SC}]$, donc $${L.NC} = ${fd(gr)} - ${fd(pet)} = ${fd(reste)}$.\n**Conclusion :** $${L.NC} = ${fd(reste)}$ cm.`,
_v: { k: '4G2.thReste', sm, sb, sc: gr }
});
}
return Q({
title: 'Théorème de Thalès : côté en deux morceaux',
statement: `${thFig(L, { AM: ft(sm), MB: ft(mb), BC: ft(gr), MN: '?' })}${thHyp(L)}. Les droites ${thDr(L)} sont parallèles. On donne $${L.SM} = ${fd(sm)}$ cm, $${L.MB} = ${fd(mb)}$ cm et $${L.BC} = ${fd(gr)}$ cm.\n**Calculer $${L.MN}$ (en cm).**`,
answer: ft(pet),
hint1: `Il te manque $${L.SB}$ pour écrire le quotient $${thQ1(L)}$ : additionne d'abord les deux morceaux du côté $[${L.SB}]$.`,
hint2: `$${L.SB} = ${fd(sm)} + ${fd(mb)}$. Ensuite, le théorème de Thalès donne $${thQ1(L)} = ${thQ3(L)}$, avec $${L.BC} = ${fd(gr)}$.`,
solution: `**Étape 1.** $${L.M} \\in [${L.SB}]$, donc $${L.SB} = ${fd(sm)} + ${fd(mb)} = ${fd(sb)}$ cm.\n**Étape 2.** ${thSit(L)} et ${thPar(L)}. D'après le théorème de Thalès, $${thQ1(L)} = ${thQ3(L)}$, soit $${qf(sm, sb)} = \\frac{${L.MN}}{${fd(gr)}}$.\n**Étape 3.** Par produit en croix, $${L.MN} = ${pFin(sm, gr, sb, pet)}$.\n**Conclusion :** $${L.MN} = ${fd(pet)}$ cm.`,
_v: { k: '4G2.thBase', sm, mb, bc: gr }
});
},
() => {
const L = thL(), [p, q] = this.randChoice(THAL_R), [u, w] = this.shuffle(THAL_U).slice(0, 2), v = this.randInt(0, 1);
const sm = r4(p * u), mb = r4((q - p) * u), sb = r4(q * u), sn = r4(p * w), sc = r4(q * w), nc = r4((q - p) * w);
const reci = `$${thQ1(L)} = ${thQ2(L)}$`;
if (v === 0) {
return Q({
title: 'Réciproque de Thalès : où placer le point ?',
statement: `${thFig(L, { AM: ft(sm), AB: ft(sb), AC: ft(sc), AN: '?' })}${thHyp(L)}. On donne $${L.SM} = ${fd(sm)}$ cm, $${L.SB} = ${fd(sb)}$ cm et $${L.SC} = ${fd(sc)}$ cm.\n**Quelle doit être la longueur $${L.SN}$ (en cm) pour que les droites ${thDr(L)} soient parallèles ?**`,
answer: ft(sn),
hint1: `Cherche la valeur de $${L.SN}$ qui rend égaux les quotients $${thQ1(L)}$ et $${thQ2(L)}$ : c'est exactement la condition de la réciproque du théorème de Thalès.`,
hint2: `Il faut que $${qf(sm, sb)} = \\frac{${L.SN}}{${fd(sc)}}$ : utilise le produit en croix.`,
solution: `**Étape 1 (condition).** Si ${thPar(L)}, alors, d'après le théorème de Thalès, ${reci}, soit $${qf(sm, sb)} = \\frac{${L.SN}}{${fd(sc)}}$.\n**Étape 2 (calcul).** Par produit en croix, $${L.SN} = ${pFin(sm, sc, sb, sn)}$.\n**Étape 3 (réciproque).** Pour $${L.SN} = ${fd(sn)}$ cm, on a bien ${reci}, donc ${thPar(L)} d'après la réciproque du théorème de Thalès.\n**Conclusion :** il faut $${L.SN} = ${fd(sn)}$ cm.`,
_v: { k: '4G2.recCible', sm, sb, sc }
});
}
return Q({
title: 'Réciproque de Thalès : quelle longueur reste-t-il ?',
statement: `${thFig(L, { AM: ft(sm), MB: ft(mb), AC: ft(sc), NC: '?' })}${thHyp(L)}. On donne $${L.SM} = ${fd(sm)}$ cm, $${L.MB} = ${fd(mb)}$ cm et $${L.SC} = ${fd(sc)}$ cm.\n**Quelle doit être la longueur $${L.NC}$ (en cm) pour que les droites ${thDr(L)} soient parallèles ?**`,
answer: ft(nc),
hint1: `Calcule d'abord $${L.SB}$, puis cherche $${L.SN}$ pour que ${reci} (réciproque du théorème de Thalès). La longueur $${L.NC}$ vient en dernier.`,
hint2: `$${L.SB} = ${fd(sm)} + ${fd(mb)}$ ; il faut ensuite $\\frac{${fd(sm)}}{${L.SB}} = \\frac{${L.SN}}{${fd(sc)}}$, puis $${L.NC} = ${L.SC} - ${L.SN}$.`,
solution: `**Étape 1.** $${L.M} \\in [${L.SB}]$, donc $${L.SB} = ${fd(sm)} + ${fd(mb)} = ${fd(sb)}$ cm.\n**Étape 2 (condition).** Si ${thPar(L)}, alors, d'après le théorème de Thalès, ${reci}, soit $${qf(sm, sb)} = \\frac{${L.SN}}{${fd(sc)}}$.\n**Étape 3 (calcul).** Par produit en croix, $${L.SN} = ${pFin(sm, sc, sb, sn)}$ cm, donc $${L.NC} = ${fd(sc)} - ${fd(sn)} = ${fd(nc)}$ cm.\n**Étape 4 (réciproque).** Avec ces longueurs, ${reci}, donc ${thPar(L)} d'après la réciproque du théorème de Thalès.\n**Conclusion :** il faut $${L.NC} = ${fd(nc)}$ cm.`,
_v: { k: '4G2.recReste', sm, mb, sc }
});
}
],
4: [
() => {
const a = this.randChoice([60, 70, 80, 90, 100, 110, 120]), b = this.randChoice([70, 80, 90, 100, 110]), c = 360 - a - 2 * b;
const P1 = { n: 'A', x: 1, y: 3.4 }, P2 = { n: 'B', x: 4.2, y: 6.2 }, P3 = { n: 'C', x: 9.2, y: 3.4 }, P4 = { n: 'D', x: 4.2, y: 0.6 };
const svg = this._h4_svgTri([P1, P2, P3, P4], [], [[P1, P3, true]]);
return Q({
title: 'Défi : triangles égaux dans un cerf-volant',
statement: `${svg}$ABCD$ est un quadrilatère convexe tel que $AB = AD$ et $CB = CD$ (la figure n'est pas à l'échelle). On sait que $\\widehat{BAD} = ${a}^\\circ$ et $\\widehat{ABC} = ${b}^\\circ$.\n**Quelle est la mesure (en degrés) de l'angle $\\widehat{BCD}$ ?**`,
answer: String(c),
hint1: 'La diagonale $[AC]$ partage le quadrilatère en deux triangles : compare-les, puis utilise la somme des angles d\'un quadrilatère.',
hint2: 'Les triangles $ABC$ et $ADC$ ont leurs trois côtés respectivement égaux, car $[AC]$ est commun. Quel angle est homologue de $\\widehat{ABC}$ ?',
solution: `**Étape 1.** Dans les triangles $ABC$ et $ADC$ : $AB = AD$, $CB = CD$ et le côté $[AC]$ est commun. D'après le cas des trois côtés, ces triangles sont égaux.\n**Étape 2.** Les angles homologues $\\widehat{ADC}$ et $\\widehat{ABC}$ ont la même mesure : $\\widehat{ADC} = ${b}^\\circ$.\n**Étape 3.** La diagonale $[AC]$ découpe le quadrilatère en deux triangles, donc la somme de ses angles vaut $360^\\circ$ : $\\widehat{BCD} = 360^\\circ - ${a}^\\circ - ${b}^\\circ - ${b}^\\circ = ${c}^\\circ$.\n**Conclusion :** $\\widehat{BCD} = ${c}^\\circ$.`,
_v: { k: '4G2.egKite', a, b }
});
},
() => {
let b; do { b = this.randInt(50, 130); } while (b === 90);
const P1 = { n: 'A', x: 2.6, y: 6 }, P2 = { n: 'B', x: 0.6, y: 1 }, P3 = { n: 'C', x: 7.2, y: 1 }, P4 = { n: 'D', x: 9.2, y: 6 };
const svg = this._h4_svgTri([P1, P2, P3, P4], [], [[P1, P3, true]]);
return Q({
title: 'Défi : triangles égaux dans un parallélogramme',
statement: `${svg}$ABCD$ est un parallélogramme (la figure n'est pas à l'échelle). On sait que $\\widehat{ABC} = ${b}^\\circ$.\n**En utilisant les triangles $ABC$ et $CDA$, déterminer la mesure (en degrés) de l'angle $\\widehat{BAD}$.**`,
answer: String(180 - b),
hint1: 'Les côtés opposés d\'un parallélogramme ont la même longueur : démontre que les triangles $ABC$ et $CDA$ sont égaux, puis découpe l\'angle $\\widehat{BAD}$ le long de la diagonale.',
hint2: 'Dans les triangles égaux $ABC$ et $CDA$, l\'angle $\\widehat{CAD}$ est l\'homologue de $\\widehat{ACB}$. Écris ensuite la somme des angles du triangle $ABC$.',
solution: `**Étape 1.** Dans les triangles $ABC$ et $CDA$ : $AB = CD$ et $BC = DA$ (côtés opposés d'un parallélogramme), et le côté $[AC]$ est commun. D'après le cas des trois côtés, ces triangles sont égaux.\n**Étape 2.** Dans l'ordre des sommets homologues, $A$ correspond à $C$, $B$ à $D$ et $C$ à $A$ ; donc $\\widehat{CAD} = \\widehat{ACB}$.\n**Étape 3.** $\\widehat{BAD} = \\widehat{BAC} + \\widehat{CAD} = \\widehat{BAC} + \\widehat{ACB}$. Dans le triangle $ABC$, la somme des angles vaut $180^\\circ$, donc $\\widehat{BAC} + \\widehat{ACB} = 180^\\circ - ${b}^\\circ = ${180 - b}^\\circ$.\n**Conclusion :** $\\widehat{BAD} = ${180 - b}^\\circ$.`,
_v: { k: '4G2.egPara', b }
});
},
() => {
const d1 = this.randInt(5, 24), d2 = this.randInt(5, 24);
const nm = 'ABCD';
const P = [{ n: 'A', x: 1, y: 3.6 }, { n: 'B', x: 4.4, y: 6.6 }, { n: 'C', x: 9.4, y: 3 }, { n: 'D', x: 3.6, y: 0.4 }];
const M = [mid(P[0], P[1], 'I'), mid(P[1], P[2], 'J'), mid(P[2], P[3], 'K'), mid(P[3], P[0], 'L')];
const svg = this._h4_svgTri(P, M, [[M[0], M[1]], [M[1], M[2]], [M[2], M[3]], [M[3], M[0]], [P[0], P[2], true], [P[1], P[3], true]]);
return Q({
title: 'Défi : quadrilatère des milieux',
statement: `${svg}$${nm}$ est un quadrilatère dont les diagonales mesurent $AC = ${d1}$ cm et $BD = ${d2}$ cm. $I$, $J$, $K$ et $L$ sont les milieux respectifs de $[AB]$, $[BC]$, $[CD]$ et $[DA]$.\n**Calculer le périmètre du quadrilatère $IJKL$ (en cm).**`,
answer: String(d1 + d2),
hint1: 'Chaque côté de $IJKL$ joint les milieux de deux côtés d\'un triangle formé par une diagonale : par exemple $[IJ]$ dans le triangle $ABC$.',
hint2: MIL,
solution: `**Étape 1.** Dans le triangle $ABC$ : $IJ = \\frac{AC}{2}$ ; dans le triangle $ACD$ : $KL = \\frac{AC}{2}$.\n**Étape 2.** Dans le triangle $ABD$ : $IL = \\frac{BD}{2}$ ; dans le triangle $BCD$ : $JK = \\frac{BD}{2}$.\n**Étape 3.** Périmètre $= 2 \\times \\frac{AC}{2} + 2 \\times \\frac{BD}{2} = AC + BD = ${d1} + ${d2} = ${d1 + d2}$.\n**Conclusion :** le périmètre de $IJKL$ est $${d1 + d2}$ cm.`,
_v: { k: '4G2.varignon', d1, d2 }
});
},
() => {
const x = this.randInt(20, 70);
return Q({
title: 'Défi : angle au centre dans un triangle rectangle',
statement: `Le triangle $ABC$ est rectangle en $A$ et $O$ est le milieu de son hypoténuse $[BC]$. On sait que $\\widehat{ABC} = ${x}^\\circ$.\n**Quelle est la mesure (en degrés) de l'angle $\\widehat{AOB}$ ?**`,
answer: String(180 - 2 * x),
hint1: 'Compare les longueurs $OA$ et $OB$ : quelle est alors la nature du triangle $AOB$ ? Utilise ensuite la somme des angles de ce triangle.',
hint2: `${CERC} Dans un triangle isocèle, les angles à la base ont la même mesure ; la somme des angles d'un triangle vaut $180^\\circ$.`,
solution: `**Étape 1.** $O$ est le centre du cercle circonscrit au triangle rectangle $ABC$, donc $OA = OB$ : le triangle $AOB$ est isocèle en $O$.\n**Étape 2.** Ses angles à la base sont égaux : $\\widehat{OAB} = \\widehat{OBA} = ${x}^\\circ$.\n**Étape 3.** $\\widehat{AOB} = 180^\\circ - 2 \\times ${x}^\\circ = ${180 - 2 * x}^\\circ$.\n**Conclusion :** $\\widehat{AOB} = ${180 - 2 * x}^\\circ$.`,
_v: { k: '4G2.angleO', x }
});
},
() => {
const L = thL(), [p, q] = this.randChoice(THAL_R);
if (this.randInt(0, 1) === 1) {
const tr = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15]];
let a, b, c, m;
do { [a, b, c] = this.randChoice(tr); m = this.randInt(1, 2); } while (c * q * m > 75);
const sb = a * q * m, bc = b * q * m, sc = c * q * m, sm = a * p * m, sn = c * p * m;
const S0 = { n: L.S, x: 1.5, y: 6.4 }, B0 = { n: L.B, x: 1.5, y: 0.6 }, C0 = { n: L.C, x: 8.6, y: 0.6 };
const M0 = { n: L.M, x: 1.5, y: 3.9 }, N0 = { n: L.N, x: 4.56, y: 3.9 };
const svg = this._h4_svgTri([S0, B0, C0], [M0, N0], [[M0, N0], [{ x: 1.5, y: 1 }, { x: 1.9, y: 1 }], [{ x: 1.9, y: 1 }, { x: 1.9, y: 0.6 }]]);
return Q({
title: 'Défi : Pythagore puis Thalès',
statement: `${svg}Le triangle $${L.tri}$ est rectangle en $${L.B}$, avec $${L.SB} = ${sb}$ cm et $${L.BC} = ${bc}$ cm. Le point $${L.M}$ appartient au côté $[${L.SB}]$ et le point $${L.N}$ au côté $[${L.SC}]$. Les droites ${thDr(L)} sont parallèles et $${L.SM} = ${sm}$ cm. La figure n'est pas à l'échelle.\n**Calculer $${L.SN}$ (en cm).**`,
answer: String(sn),
hint1: `Le théorème de Thalès demande $${L.SC}$, qui n'est pas donnée : le triangle étant rectangle, calcule-la d'abord avec le théorème de Pythagore.`,
hint2: `$${L.SC}^2 = ${sb}^2 + ${bc}^2$. Ensuite, $${thQ1(L)} = ${thQ2(L)}$ avec $${L.SM} = ${sm}$ et $${L.SB} = ${sb}$.`,
solution: `**Étape 1 (Pythagore).** Le triangle $${L.tri}$ est rectangle en $${L.B}$ : $${L.SC}^2 = ${sb}^2 + ${bc}^2 = ${sb * sb} + ${bc * bc} = ${sc * sc}$, donc $${L.SC} = \\sqrt{${sc * sc}} = ${sc}$ cm.\n**Étape 2 (Thalès).** ${thSit(L)} et ${thPar(L)}, donc $${thQ1(L)} = ${thQ2(L)}$, soit $${qf(sm, sb)} = \\frac{${L.SN}}{${sc}}$.\n**Étape 3.** Par produit en croix, $${L.SN} = ${pFin(sm, sc, sb, sn)}$.\n**Conclusion :** $${L.SN} = ${sn}$ cm.`,
_v: { k: '4G2.thPyth', sb, bc, sm }
});
}
const u = this.randInt(3, 7), w = this.randChoice([3, 4, 5, 6, 7].filter(x => x !== u));
const z = this.randInt(Math.abs(u - w) + 1, Math.min(u + w - 1, 9));
const sm = p * u, sb = q * u, sn = p * w, sc = q * w, bc = q * z, mn = p * z, mb = sb - sm, nc = sc - sn, per = mb + bc + nc + mn;
return Q({
title: 'Défi : périmètre d\'un trapèze',
statement: `${thFig(L, { AM: ft(sm), AB: ft(sb), AC: ft(sc), BC: ft(bc) })}${thHyp(L)}. Les droites ${thDr(L)} sont parallèles. On donne $${L.SM} = ${sm}$ cm, $${L.SB} = ${sb}$ cm, $${L.SC} = ${sc}$ cm et $${L.BC} = ${bc}$ cm.\n**Calculer le périmètre du trapèze $${L.M}${L.B}${L.C}${L.N}$ (en cm).**`,
answer: String(per),
hint1: `Le contour du trapèze comporte quatre segments : $[${L.MB}]$, $[${L.BC}]$, $[${L.NC}]$ et $[${L.MN}]$. Le théorème de Thalès donne les longueurs qui te manquent.`,
hint2: `Ici, $${qf(sm, sb)} = \\frac{${L.SN}}{${sc}} = \\frac{${L.MN}}{${bc}}$ ; ensuite, $${L.MB} = ${sb} - ${sm}$ et $${L.NC} = ${L.SC} - ${L.SN}$.`,
solution: `**Étape 1 (Thalès).** ${thSit(L)} et ${thPar(L)}, donc :\n${thRap(L)}\nsoit $${qf(sm, sb)} = \\frac{${L.SN}}{${sc}} = \\frac{${L.MN}}{${bc}}$.\n**Étape 2.** Par produits en croix, $${L.SN} = ${pFin(sm, sc, sb, sn)}$ cm et $${L.MN} = ${pFin(sm, bc, sb, mn)}$ cm.\n**Étape 3.** $${L.MB} = ${sb} - ${sm} = ${mb}$ cm et $${L.NC} = ${sc} - ${sn} = ${nc}$ cm.\n**Étape 4.** Le périmètre vaut $${mb} + ${bc} + ${nc} + ${mn} = ${per}$.\n**Conclusion :** le périmètre du trapèze est de $${per}$ cm.`,
_v: { k: '4G2.thTrap', sm, sb, sc, bc }
});
},
() => {
const L = thL(), [p, q] = this.randChoice(THAL_R), v = this.randInt(0, 1);
const u = this.randInt(3, 7), w = this.randChoice([3, 4, 5, 6, 7].filter(x => x !== u));
const z = this.randInt(Math.abs(u - w) + 1, Math.min(u + w - 1, 9));
const sm = p * u, sb = q * u, sn = p * w, sc = q * w, bc = q * z, mn = p * z, mb = sb - sm, nc = sc - sn;
const donnees = v === 0
? `$${L.SM} = ${sm}$ cm, $${L.SB} = ${sb}$ cm, $${L.SN} = ${sn}$ cm, $${L.SC} = ${sc}$ cm et $${L.BC} = ${bc}$ cm`
: `$${L.SM} = ${sm}$ cm, $${L.MB} = ${mb}$ cm, $${L.SN} = ${sn}$ cm, $${L.NC} = ${nc}$ cm et $${L.BC} = ${bc}$ cm`;
const fig = v === 0
? thFig(L, { AM: ft(sm), AB: ft(sb), AN: ft(sn), AC: ft(sc), BC: ft(bc), MN: '?' })
: thFig(L, { AM: ft(sm), MB: ft(mb), AN: ft(sn), NC: ft(nc), BC: ft(bc), MN: '?' });
const prep = v === 0 ? '' : `**Étape préliminaire.** $${L.M} \\in [${L.SB}]$ et $${L.N} \\in [${L.SC}]$, donc $${L.SB} = ${sm} + ${mb} = ${sb}$ cm et $${L.SC} = ${sn} + ${nc} = ${sc}$ cm.\n`;
return Q({
title: 'Défi : prouver le parallélisme, puis calculer une longueur',
statement: `${fig}${thHyp(L)}. On donne ${donnees}. La figure n'est pas à l'échelle.\n**Justifier que les droites ${thDr(L)} sont parallèles, puis calculer $${L.MN}$ (en cm).**`,
answer: String(mn),
hint1: `Rien ne dit que les droites sont parallèles : commence par le prouver en comparant $${thQ1(L)}$ et $${thQ2(L)}$. Ce n'est qu'ensuite que le quotient $${thQ3(L)}$ peut être utilisé.`,
hint2: v === 0
? `Compare $${qf(sm, sb)}$ et $${qf(sn, sc)}$. Une fois le parallélisme établi, $${thQ1(L)} = ${thQ3(L)}$, avec $${L.BC} = ${bc}$.`
: `$${L.SB} = ${sm} + ${mb}$ et $${L.SC} = ${sn} + ${nc}$. Compare les deux quotients ; une fois le parallélisme établi, $${thQ1(L)} = ${thQ3(L)}$, avec $${L.BC} = ${bc}$.`,
solution: `${prep}**Étape 1 (parallélisme).** $${thQ1(L)} = ${qSimp(sm, sb)}$ et $${thQ2(L)} = ${qSimp(sn, sc)}$ : ces deux quotients sont égaux, avec $${L.M} \\in [${L.SB}]$ et $${L.N} \\in [${L.SC}]$. D'après la réciproque du théorème de Thalès, ${thPar(L)}.\n**Étape 2 (longueur).** Les droites étant parallèles, le théorème de Thalès donne $${thQ1(L)} = ${thQ3(L)}$, soit $${qf(sm, sb)} = \\frac{${L.MN}}{${bc}}$.\n**Étape 3.** Par produit en croix, $${L.MN} = ${pFin(sm, bc, sb, mn)}$.\n**Conclusion :** $${L.MN} = ${mn}$ cm.`,
_v: v === 0 ? { k: '4G2.recMN', sm, sb, sn, sc, bc } : { k: '4G2.recMN', sm, mb, sn, nc, bc }
});
}
]
};
return T[t].concat(this._h4_fams4G2b(t));
},
_h4_fams4G2b(t) {
const Q = o => this._h4_Q('4G2', t, o);
const fd = v => this.formatDecimal(v);
const ft = v => this.formatDecimal(v, { text: true });
const TR = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25], [20, 21, 29], [21, 20, 29]];
const noms = () => this.shuffle('ABCDEFGHIJKLMNPRSTUV'.split('')).slice(0, 3);
const ang = (R, S, U) => `\\widehat{${R}${S}${U}}`;
const cs = (R, S, U) => `\\cos(${ang(R, S, U)})`;
const fig = (R, S, U, angleVal, lengths, hi) => this.renderTrigFigure({ vertices: [R, S, U], rightVertex: R, angleVertex: S, angleVal, lengths, highlightUnknown: hi });
const rad = d => d * Math.PI / 180;
const r1 = v => Math.round(v * 10) / 10;
const deg = v => Math.round(Math.acos(v) * 180 / Math.PI);
const H_FORM = 'Dans un triangle rectangle, le cosinus d\'un angle aigu est le quotient du côté adjacent à cet angle par l\'hypoténuse.';
const H_MODE = 'Vérifie que ta calculatrice est en mode degré, et n\'arrondis qu\'à la fin.';
const T = {
1: [
() => {
const [R, S, U] = noms();
return this._h4_mcq('4G2', t, {
title: 'Repérer le côté adjacent',
statement: `${fig(R, S, U, '', {}, '')}Le triangle $${R}${S}${U}$ est rectangle en $${R}$.\n**Quel est le côté adjacent à l'angle $${ang(R, S, U)}$ ?**`,
hint1: 'Le côté adjacent à un angle aigu est l\'un des deux côtés qui forment cet angle, mais ce n\'est pas l\'hypoténuse.',
hint2: 'Repère d\'abord l\'hypoténuse, en face de l\'angle droit. Parmi les deux autres côtés, cherche celui qui touche le sommet de l\'angle marqué.',
solution: `L'hypoténuse est $[${S}${U}]$, en face de l'angle droit. Le côté $[${R}${U}]$ est opposé à l'angle $${ang(R, S, U)}$.\n**Conclusion :** le côté adjacent à $${ang(R, S, U)}$ est $[${R}${S}]$.`,
_v: { k: '4G2.cosAdj', R, S }
}, `$[${R}${S}]$`, [`$[${S}${U}]$`, `$[${R}${U}]$`]);
},
() => {
const [R, S, U] = noms();
return this._h4_mcq('4G2', t, {
title: 'Écrire un cosinus',
statement: `${fig(R, S, U, '', {}, '')}Le triangle $${R}${S}${U}$ est rectangle en $${R}$.\n**Quelle égalité est correcte ?**`,
hint1: H_FORM,
hint2: 'Identifie l\'hypoténuse (en face de l\'angle droit), puis le côté qui touche le sommet de l\'angle et n\'est pas l\'hypoténuse.',
solution: `L'hypoténuse est $[${S}${U}]$ et le côté adjacent à l'angle $${ang(R, S, U)}$ est $[${R}${S}]$.\n**Conclusion :** $${cs(R, S, U)} = \\dfrac{${R}${S}}{${S}${U}}$.`,
_v: { k: '4G2.cosForm', R, S, U }
}, `$${cs(R, S, U)} = \\dfrac{${R}${S}}{${S}${U}}$`, [`$${cs(R, S, U)} = \\dfrac{${R}${U}}{${S}${U}}$`, `$${cs(R, S, U)} = \\dfrac{${S}${U}}{${R}${S}}$`, `$${cs(R, S, U)} = \\dfrac{${R}${S}}{${R}${U}}$`]);
},
() => {
const [R, S, U] = noms();
const [a, b, c] = this.randChoice(TR.slice(0, 6));
const k = this.randInt(1, 3);
const adj = a * k, opp = b * k, hyp = c * k;
return Q({
title: 'Valeur exacte d\'un cosinus',
statement: `${fig(R, S, U, '', { [R + S]: `${adj} cm`, [R + U]: `${opp} cm`, [S + U]: `${hyp} cm` }, '')}Le triangle $${R}${S}${U}$ est rectangle en $${R}$, avec $${R}${S} = ${adj}$ cm, $${R}${U} = ${opp}$ cm et $${S}${U} = ${hyp}$ cm.\n**Donner la valeur exacte de $${cs(R, S, U)}$ sous forme de fraction.**`,
answer: this.fracAnswer(adj, hyp),
acceptUnreduced: true,
hint1: H_FORM,
hint2: 'L\'hypoténuse est le plus grand côté, en face de l\'angle droit. Attention à ne pas prendre le côté opposé à l\'angle au numérateur.',
solution: `L'hypoténuse est $[${S}${U}]$ et le côté adjacent à l'angle $${ang(R, S, U)}$ est $[${R}${S}]$.\n$$${cs(R, S, U)} = \\frac{${R}${S}}{${S}${U}} = \\frac{${adj}}{${hyp}}${this.gcd(adj, hyp) > 1 ? ` = ${this.formatFraction(adj, hyp)}` : ''}$$\n**Conclusion :** $${cs(R, S, U)} = ${this.formatFraction(adj, hyp)}$.`,
_v: { k: '4G2.cosVal', adj, hyp }
});
}
],
2: [
() => {
const [R, S, U] = noms();
const H = this.randInt(5, 20), a = this.randInt(20, 70);
if (a === 60) return null;
const x = r1(H * Math.cos(rad(a)));
return Q({
title: 'Calculer un côté adjacent',
statement: `${fig(R, S, U, `${a}°`, { [S + U]: `${H} cm`, [R + S]: '?' }, R + S)}Le triangle $${R}${S}${U}$ est rectangle en $${R}$, avec $${S}${U} = ${H}$ cm et $${ang(R, S, U)} = ${a}^\\circ$.\n**Calculer $${R}${S}$, en cm, arrondi au dixième.**`,
answer: String(x),
hint1: `${H_FORM} Écris cette égalité avec les noms des côtés.`,
hint2: `Le côté cherché est au numérateur : multiplie l'hypoténuse par le cosinus de l'angle. ${H_MODE}`,
solution: `Dans le triangle $${R}${S}${U}$ rectangle en $${R}$ :\n$$${cs(R, S, U)} = \\frac{${R}${S}}{${S}${U}} \\quad\\text{donc}\\quad ${R}${S} = ${H} \\times \\cos(${a}^\\circ) \\approx ${fd(x)}$$\n**Conclusion :** $${R}${S} \\approx ${fd(x)}$ cm.`,
_v: { k: '4G2.cosAdjL', H, a }
});
},
() => {
const [R, S, U] = noms();
let adj, hyp, tries = 0;
do { hyp = this.randInt(5, 16); adj = this.randInt(2, hyp - 1); } while (++tries < 50 && Math.abs(adj / hyp - 0.5) < 0.05);
if (Math.abs(adj / hyp - 0.5) < 0.05) return null;
const x = deg(adj / hyp);
return Q({
title: 'Calculer un angle avec le cosinus',
statement: `${fig(R, S, U, '?', { [R + S]: `${adj} cm`, [S + U]: `${hyp} cm` }, '')}Le triangle $${R}${S}${U}$ est rectangle en $${R}$, avec $${R}${S} = ${adj}$ cm et $${S}${U} = ${hyp}$ cm.\n**Calculer la mesure de l'angle $${ang(R, S, U)}$, arrondie au degré.**`,
answer: String(x),
hint1: `${H_FORM} Écris sa valeur exacte sous forme de fraction.`,
hint2: `Utilise ensuite la touche $\\cos^{-1}$ (ou Arccos) de la calculatrice avec cette fraction. ${H_MODE}`,
solution: `Dans le triangle $${R}${S}${U}$ rectangle en $${R}$ :\n$$${cs(R, S, U)} = \\frac{${R}${S}}{${S}${U}} = \\frac{${adj}}{${hyp}}$$\nÀ la calculatrice (touche $\\cos^{-1}$), on obtient $${ang(R, S, U)} \\approx ${x}^\\circ$.\n**Conclusion :** l'angle mesure environ $${x}^\\circ$.`,
_v: { k: '4G2.cosAngle', adj, hyp }
});
},
() => {
const [R, S, U] = noms();
const H = this.randInt(4, 15), a = this.randChoice([25, 30, 35, 40, 50, 55, 65, 70]);
const X = `${R}${S}`;
return this._h4_mcq('4G2', t, {
title: 'Choisir le bon calcul',
statement: `${fig(R, S, U, `${a}°`, { [S + U]: `${H} cm`, [R + S]: '?' }, R + S)}Le triangle $${R}${S}${U}$ est rectangle en $${R}$, avec $${S}${U} = ${H}$ cm et $${ang(R, S, U)} = ${a}^\\circ$.\n**Quel calcul donne $${X}$ ?**`,
hint1: `${H_FORM} Écris cette égalité avec les noms des côtés.`,
hint2: 'Dans cette égalité, le côté cherché est au numérateur : pense au produit en croix pour l\'isoler.',
solution: `$${cs(R, S, U)} = \\dfrac{${X}}{${S}${U}}$ et l'hypoténuse $[${S}${U}]$ est au dénominateur. On multiplie donc par sa longueur.\n**Conclusion :** $${X} = ${H} \\times \\cos(${a}^\\circ)$.`,
_v: { k: '4G2.cosCalc', X, H, a }
}, `$${X} = ${H} \\times \\cos(${a}^\\circ)$`, [`$${X} = \\dfrac{${H}}{\\cos(${a}^\\circ)}$`, `$${X} = \\dfrac{\\cos(${a}^\\circ)}{${H}}$`, `$${X} = ${a} \\times \\cos(${H}^\\circ)$`]);
}
],
3: [
() => {
const [R, S, U] = noms();
const adj = this.randInt(3, 12), a = this.randInt(25, 75);
if (a === 60) return null;
const x = r1(adj / Math.cos(rad(a)));
return Q({
title: 'Calculer une hypoténuse',
statement: `${fig(R, S, U, `${a}°`, { [R + S]: `${adj} cm`, [S + U]: '?' }, S + U)}Le triangle $${R}${S}${U}$ est rectangle en $${R}$, avec $${R}${S} = ${adj}$ cm et $${ang(R, S, U)} = ${a}^\\circ$.\n**Calculer $${S}${U}$, en cm, arrondi au dixième.**`,
answer: String(x),
hint1: `${H_FORM} Ici, c'est le dénominateur qui est inconnu.`,
hint2: `Avec un produit en croix : la longueur cherchée multipliée par le cosinus est égale au côté adjacent. Divise donc le côté adjacent par le cosinus. ${H_MODE}`,
solution: `Dans le triangle $${R}${S}${U}$ rectangle en $${R}$ :\n$$${cs(R, S, U)} = \\frac{${R}${S}}{${S}${U}} \\quad\\text{donc}\\quad ${S}${U} = \\frac{${adj}}{\\cos(${a}^\\circ)} \\approx ${fd(x)}$$\n**Conclusion :** $${S}${U} \\approx ${fd(x)}$ cm.`,
_v: { k: '4G2.cosHyp', adj, a }
});
},
() => {
const [a, , c] = this.randChoice(TR.slice(0, 6));
const [k1, k2] = this.randChoice([[2, 1], [3, 1], [3, 2], [4, 1], [4, 3], [5, 2], [5, 3], [5, 4]]);
const AB = a * k1, AC = c * k1, AD = a * k2, AE = c * k2;
const cosEmbSvg = (lAB, lAC, lAD) => {
const T = (x, y, t, o = '') => `<text x="${x}" y="${y}" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="var(--text-main, #0f172a)"${o}>${t}</text>`;
const L = (x, y, t, o = '') => `<text x="${x}" y="${y}" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="var(--text-muted, #475569)"${o}>${t}</text>`;
return `<div class="geo-figure-wrapper" style="text-align:center; margin:12px 0;">\n<svg class="geo-svg-figure" viewBox="0 0 300 195" width="300" height="195" style="max-width:290px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Triangle ABC rectangle en B, avec D sur [AB] et E sur [AC]">`
+ '<polygon points="70,20 70,170 270,170" fill="rgba(59, 130, 246, 0.04)" stroke="var(--text-main, #334155)" stroke-width="2" stroke-linejoin="round"/>'
+ '<line x1="70" y1="110" x2="190" y2="110" stroke="var(--primary, #2563eb)" stroke-width="2.2"/>'
+ '<path d="M 70 158 L 82 158 L 82 170" fill="none" stroke="var(--primary, #2563eb)" stroke-width="1.6"/>'
+ '<line x1="40" y1="20" x2="40" y2="170" stroke="var(--primary, #2563eb)" stroke-width="1.2" stroke-dasharray="2,2"/><line x1="35" y1="20" x2="45" y2="20" stroke="var(--primary, #2563eb)" stroke-width="1.2"/><line x1="35" y1="170" x2="45" y2="170" stroke="var(--primary, #2563eb)" stroke-width="1.2"/>'
+ T(70, 13, 'A', ' text-anchor="middle"') + T(62, 186, 'B', ' text-anchor="middle"') + T(280, 186, 'C', ' text-anchor="middle"') + T(62, 115, 'D', ' text-anchor="end"') + T(196, 104, 'E')
+ L(30, 95, `${lAB} cm`, ' text-anchor="middle" transform="rotate(-90 30 95)"') + L(78, 72, `${lAD} cm`) + L(236, 126, `${lAC} cm`)
+ '</svg>\n</div>\n\n';
};
return Q({
title: 'Cosinus et triangles emboîtés',
statement: `${cosEmbSvg(ft(AB), ft(AC), ft(AD))}Le triangle $ABC$ est rectangle en $B$. Le point $D$ appartient à $[AB]$, le point $E$ à $[AC]$, et $(DE) \\parallel (BC)$. On donne $AB = ${AB}$ cm, $AC = ${AC}$ cm et $AD = ${AD}$ cm. La figure n'est pas à l'échelle.\n**En écrivant de deux façons le cosinus de l'angle $\\widehat{BAC}$, calculer $AE$ (en cm).**`,
answer: String(AE),
hint1: 'Comme $(DE) \\parallel (BC)$ et $(BC) \\perp (AB)$, le triangle $ADE$ est aussi rectangle, en $D$. L\'angle $\\widehat{BAC}$ appartient aux deux triangles.',
hint2: 'Écris le cosinus de cet angle dans chaque triangle, puis égale les deux quotients et termine par un produit en croix.',
solution: `$(DE) \\parallel (BC)$ et $(BC) \\perp (AB)$, donc $(DE) \\perp (AB)$ : le triangle $ADE$ est rectangle en $D$.\nL'angle $\\widehat{BAC}$ est commun aux deux triangles rectangles, donc :\n$$\\cos(\\widehat{BAC}) = \\frac{AB}{AC} = \\frac{AD}{AE}, \\quad\\text{soit}\\quad \\frac{${AB}}{${AC}} = \\frac{${AD}}{AE}$$\nPar produit en croix, $AE = \\dfrac{${AD} \\times ${AC}}{${AB}} = ${AE}$.\n**Conclusion :** $AE = ${AE}$ cm.`,
_v: { k: '4G2.cosEmb', AB, AC, AD }
});
}
],
4: [
() => {
const L = this.randChoice([3, 3.5, 4, 4.5, 5, 5.5, 6, 7, 8]), a = this.randInt(60, 80);
const d = L * Math.cos(rad(a));
const h = r1(Math.sqrt(L * L - d * d));
return Q({
title: 'Défi : la hauteur atteinte par une échelle',
statement: `${fig('P', 'S', 'H', `${a}°`, { SH: `${ft(L)} m`, PH: '? m' }, 'PH')}Une échelle $[SH]$ de $${fd(L)}$ m est appuyée contre un mur vertical. Elle forme un angle de $${a}^\\circ$ avec le sol horizontal. Le point $P$ est le pied du mur.\n**À quelle hauteur $PH$ arrive-t-elle ? Donner le résultat en mètres, arrondi au dixième.**`,
answer: String(h),
hint1: 'Le cosinus donne d\'abord la distance $PS$ entre le pied de l\'échelle et le mur. Le théorème de Pythagore donne ensuite la hauteur.',
hint2: 'Garde la valeur complète de $PS$ à la calculatrice : n\'arrondis qu\'à la toute fin, sinon le résultat peut changer.',
solution: `**Étape 1 (cosinus).** Dans le triangle $PSH$ rectangle en $P$, $PS = ${fd(L)} \\times \\cos(${a}^\\circ)$, soit $PS \\approx ${fd(r1(d))}$ m (on garde la valeur complète en mémoire).\n**Étape 2 (Pythagore).** $PH^2 = SH^2 - PS^2 = ${fd(L)}^2 - PS^2$.\n**Étape 3.** À la calculatrice, $PH \\approx ${fd(h)}$.\n**Conclusion :** l'échelle arrive à environ $${fd(h)}$ m de hauteur.`,
_v: { k: '4G2.cosEchelle', L, a }
});
},
() => {
const [a, b, c] = this.randChoice(TR);
const k = this.randInt(1, 3);
const AB = a * k, BC = b * k, AC = c * k;
const x = deg(a / c);
const P = [{ n: 'A', x: 0.6, y: 0.6 }, { n: 'B', x: 9.4, y: 0.6 }, { n: 'C', x: 9.4, y: 5.6 }, { n: 'D', x: 0.6, y: 5.6 }];
return Q({
title: 'Défi : angle dans un rectangle',
statement: `${this._h4_svgTri(P, [], [[P[0], P[2], true]])}$ABCD$ est un rectangle tel que $AB = ${AB}$ cm et $BC = ${BC}$ cm. La figure n'est pas à l'échelle.\n**Calculer la mesure de l'angle $\\widehat{BAC}$, arrondie au degré.**`,
answer: String(x),
hint1: 'Le triangle $ABC$ est rectangle en $B$. Il te manque son hypoténuse : calcule-la d\'abord.',
hint2: 'Le théorème de Pythagore donne la diagonale. Écris ensuite le cosinus de l\'angle sous forme de fraction, puis utilise la touche $\\cos^{-1}$ de la calculatrice.',
solution: `**Étape 1 (Pythagore).** $ABCD$ est un rectangle, donc le triangle $ABC$ est rectangle en $B$ : $AC^2 = ${AB}^2 + ${BC}^2 = ${AB * AB} + ${BC * BC} = ${AC * AC}$, donc $AC = ${AC}$ cm.\n**Étape 2 (cosinus).** $\\cos(\\widehat{BAC}) = \\dfrac{AB}{AC} = \\dfrac{${AB}}{${AC}}$.\n**Étape 3.** À la calculatrice, $\\widehat{BAC} \\approx ${x}^\\circ$.\n**Conclusion :** l'angle mesure environ $${x}^\\circ$.`,
_v: { k: '4G2.cosDiag', AB, BC }
});
}
]
};
return T[t];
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
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6E_pts(n) {
return this.shuffle('ABCDEFGHKLMNPRSTUVZ'.split('')).slice(0, n);
},
_6E_q(ch, t, o) {
const q = Object.assign({ chapterId: ch, tier: t, skill: 'Raisonner' }, o);
if (t === 4 && !/^Défi/.test(q.title)) q.title = 'Défi : ' + q.title;
if (q.type === 'exact' && !q.placeholder) q.placeholder = 'Ex : 12';
return q;
},
_6E_mcq(ch, t, o, correct, distractors) {
const q = this._6E_q(ch, t, o);
return this._6mcq(q, correct, distractors);
},
_6E_rays(vertex, rays, arcs = [], lines = []) {
const W = 300, H = 190, cx = 150, cy = 120, R = 105;
const pt = (deg, r) => {
const a = deg * Math.PI / 180;
return [Math.round((cx + r * Math.cos(a)) * 10) / 10, Math.round((cy - r * Math.sin(a)) * 10) / 10];
};
let inner = '';
for (const ln of lines) {
const [x1, y1] = pt(ln, R);
const [x2, y2] = pt(ln + 180, R);
inner += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--text-main, #334155)" stroke-width="2"/>`;
}
for (const r of rays) {
if (!r.noLine) {
const [x, y] = pt(r.deg, R);
inner += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="var(--text-main, #334155)" stroke-width="2"/>`;
}
const [lx, ly] = pt(r.deg, R + 14);
inner += this._6svgText(lx, ly + 4, r.label, { size: 13, weight: '800' });
}
arcs.forEach((ac, idx) => {
const rr = 26 + idx * 9;
const [x1, y1] = pt(ac.from, rr);
const [x2, y2] = pt(ac.to, rr);
const large = (ac.to - ac.from) > 180 ? 1 : 0;
inner += `<path d="M ${x1} ${y1} A ${rr} ${rr} 0 ${large} 0 ${x2} ${y2}" fill="none" stroke="${ac.color || '#2563eb'}" stroke-width="2"/>`;
const [tx, ty] = pt((ac.from + ac.to) / 2, rr + 24);
inner += this._6svgText(tx, ty + 4, ac.text, { size: 12, fill: ac.color || '#2563eb', weight: '700' });
});
inner += `<circle cx="${cx}" cy="${cy}" r="3" fill="var(--text-main, #334155)"/>`;
inner += this._6svgText(cx - 12, cy + 18, vertex, { size: 13, weight: '800' });
return this._6svg(W, H, inner, 300);
},
generate6G3(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const ch = '6G3';
const A = x => this._6ans(x), W = x => this._6tex(x);
const ang = (P, O, Q) => `\\widehat{${P}${O}${Q}}`;
if (t === 1) {
const sub = this.randChoice(['nature', 'nature', 'sommet', 'cotes']);
if (sub === 'nature') {
const cat = this.randInt(0, 3);
const x = [this.randInt(5, 85), 90, this.randInt(95, 175), 180][cat];
const opts = ['un angle aigu', 'un angle droit', 'un angle obtus', 'un angle plat'];
const correct = opts[cat];
const [P, O, Q] = this._6E_pts(3);
return this._6E_mcq(ch, t, {
title: 'Nature d’un angle',
statement: `L'angle $${ang(P, O, Q)}$ mesure $${x}^\\circ$. **De quelle nature est cet angle ?**`,
hint1: `Situe la mesure $${x}^\\circ$ par rapport aux deux mesures de référence de l'équerre et de la règle (90° et 180°).`,
hint2: 'Angle aigu : mesure strictement comprise entre 0° et 90°. Angle droit : 90°. Angle obtus : strictement comprise entre 90° et 180°. Angle plat : 180°.',
solution: `**Étape 1 :** on compare $${x}^\\circ$ à $90^\\circ$ (angle droit) et à $180^\\circ$ (angle plat).\n**Conclusion :** un angle de $${x}^\\circ$ est **${correct}**.`,
skill: 'Communiquer',
_v: { k: '6G3.nature', x }
}, correct, opts.filter(o => o !== correct));
}
const [P, O, Q, Z] = this._6E_pts(4);
if (sub === 'sommet') {
return this._6E_mcq(ch, t, {
title: 'Sommet d’un angle',
statement: `**Quel est le sommet de l'angle $${ang(P, O, Q)}$ ?**`,
hint1: 'Dans la notation à trois lettres, une seule lettre a une place particulière : cherche laquelle.',
hint2: 'Un angle est formé de deux demi-droites de même origine, appelée sommet ; dans la notation avec un chapeau, le sommet est toujours écrit au milieu.',
solution: `Le sommet est la lettre du milieu : **le point $${O}$**. Les côtés sont $[${O}${P})$ et $[${O}${Q})$.`,
skill: 'Représenter',
_v: { k: '6G3.sommet', O }
}, `le point $${O}$`, [`le point $${P}$`, `le point $${Q}$`, `le point $${Z}$`]);
}
return this._6E_mcq(ch, t, {
title: 'Côtés d’un angle',
statement: `**Quels sont les côtés de l'angle $${ang(P, O, Q)}$ ?**`,
hint1: 'Trouve d’abord le sommet de l’angle, puis écris les deux demi-droites qui partent de ce point.',
hint2: 'Les côtés d’un angle sont deux demi-droites de même origine, le sommet. Une demi-droite se note en commençant par son origine, avec un crochet de ce côté.',
solution: `Les côtés sont les demi-droites **$[${O}${P})$ et $[${O}${Q})$**.`,
skill: 'Représenter',
_v: { k: '6G3.cotes', P, O, Q }
}, `$[${O}${P})$ et $[${O}${Q})$`, [`$[${P}${O})$ et $[${Q}${O})$`, `$[${O}${P}]$ et $[${P}${Q}]$`, `$(${O}${P})$ et $(${P}${Q})$`]);
}
if (t === 2) {
const sub = this.randChoice(['supp', 'plat', 'adj', 'opp']);
const [P, O, Q, R, S] = this._6E_pts(5);
if (sub === 'supp') {
const x = this.randInt(12, 168);
return this._6E_q(ch, t, {
title: 'Angles supplémentaires',
statement: `Deux angles sont supplémentaires. L'un mesure $${x}^\\circ$. **Combien mesure l'autre, en degrés ?**`,
type: 'exact', answer: A(180 - x),
hint1: 'Cherche ce qu’il faut ajouter à la mesure donnée pour obtenir la somme de deux angles supplémentaires.',
hint2: 'Deux angles sont supplémentaires lorsque la somme de leurs mesures est égale à 180°.',
solution: `**Étape 1 :** les deux angles sont supplémentaires, donc la somme de leurs mesures vaut $180^\\circ$.\n**Étape 2 :** $180^\\circ - ${x}^\\circ = ${180 - x}^\\circ$.\n**Conclusion :** l'autre angle mesure $${180 - x}^\\circ$.`,
_v: { k: '6G3.sub', tot: 180, parts: [x] }
});
}
if (sub === 'plat') {
const x = this.randInt(20, 160);
const fig = this._6E_rays(O, [{ deg: 0, label: Q }, { deg: 180, label: P }, { deg: 180 - x, label: R }], [{ from: 180 - x, to: 180, text: `${x}°` }, { from: 0, to: 180 - x, text: '?', color: '#dc2626' }]);
return this._6E_q(ch, t, {
title: 'Angle plat partagé en deux',
statement: `Les points $${P}$, $${O}$ et $${Q}$ sont alignés, et $${ang(P, O, R)} = ${x}^\\circ$.\n${fig}\n**Calcule la mesure de l'angle $${ang(R, O, Q)}$, en degrés.**`,
type: 'exact', answer: A(180 - x),
hint1: `Les angles $${ang(P, O, R)}$ et $${ang(R, O, Q)}$ sont adjacents : ensemble, ils forment l'angle $${ang(P, O, Q)}$. Quelle est sa nature ?`,
hint2: 'Trois points alignés forment un angle plat, qui mesure 180° ; deux angles adjacents qui forment un angle plat sont supplémentaires.',
solution: `**Étape 1 :** $${P}$, $${O}$, $${Q}$ sont alignés, donc $${ang(P, O, Q)}$ est un angle plat : $180^\\circ$.\n**Étape 2 :** $${ang(P, O, R)}$ et $${ang(R, O, Q)}$ sont adjacents et forment cet angle plat : $${ang(R, O, Q)} = 180^\\circ - ${x}^\\circ = ${180 - x}^\\circ$.\n**Conclusion :** $${ang(R, O, Q)} = ${180 - x}^\\circ$.`,
_v: { k: '6G3.sub', tot: 180, parts: [x] }
});
}
if (sub === 'adj') {
const a = this.randInt(15, 80), b = this.randInt(15, 85);
const fig = this._6E_rays(O, [{ deg: 0, label: P }, { deg: a, label: Q }, { deg: a + b, label: R }], [{ from: 0, to: a, text: `${a}°` }, { from: a, to: a + b, text: `${b}°`, color: '#059669' }]);
return this._6E_q(ch, t, {
title: 'Angles adjacents',
statement: `Les angles $${ang(P, O, Q)}$ et $${ang(Q, O, R)}$ sont adjacents, avec $${ang(P, O, Q)} = ${a}^\\circ$ et $${ang(Q, O, R)} = ${b}^\\circ$.\n${fig}\n**Calcule la mesure de l'angle $${ang(P, O, R)}$, en degrés.**`,
type: 'exact', answer: A(a + b),
hint1: `Repère le côté commun $[${O}${Q})$ : l'angle $${ang(P, O, R)}$ est composé des deux angles donnés.`,
hint2: 'Deux angles adjacents ont le même sommet, un côté commun et sont de part et d’autre de ce côté ; la mesure de l’angle qu’ils forment ensemble est la somme de leurs mesures.',
solution: `**Étape 1 :** $${ang(P, O, Q)}$ et $${ang(Q, O, R)}$ sont adjacents (côté commun $[${O}${Q})$).\n**Étape 2 :** $${ang(P, O, R)} = ${a}^\\circ + ${b}^\\circ = ${a + b}^\\circ$.\n**Conclusion :** $${ang(P, O, R)} = ${a + b}^\\circ$.`,
_v: { k: '6G3.add', parts: [a, b] }
});
}
const x = this.randInt(20, 160);
const fig = this._6E_rays(O, [{ deg: 0, label: Q, noLine: true }, { deg: 180, label: P, noLine: true }, { deg: x, label: S, noLine: true }, { deg: 180 + x, label: R, noLine: true }], [{ from: 180, to: 180 + x, text: `${x}°` }], [0, x]);
return this._6E_q(ch, t, {
title: 'Angles opposés par le sommet',
statement: `Les droites $(${P}${Q})$ et $(${R}${S})$ se coupent en $${O}$, et $${ang(P, O, R)} = ${x}^\\circ$.\n${fig}\n**Combien mesure l'angle $${ang(Q, O, S)}$, en degrés ?**`,
type: 'exact', answer: A(x),
hint1: `$${ang(P, O, R)}$ et $${ang(Q, O, S)}$ sont opposés par le sommet.`,
hint2: 'Deux angles opposés par le sommet ont la même mesure.',
solution: `**Étape 1 :** les angles $${ang(P, O, R)}$ et $${ang(Q, O, S)}$ ont le même sommet $${O}$ et leurs côtés sont dans le prolongement l'un de l'autre : ils sont opposés par le sommet.\n**Étape 2 :** deux angles opposés par le sommet ont la même mesure.\n**Conclusion :** $${ang(Q, O, S)} = ${x}^\\circ$.`,
_v: { k: '6G3.same', x }
});
}
if (t === 3) {
const sub = this.randChoice(['biss', 'biss_inv', 'tour']);
const [P, O, Q, M, R] = this._6E_pts(5);
if (sub === 'biss') {
const x = this.randInt(20, 170);
return this._6E_q(ch, t, {
title: 'Bissectrice d’un angle',
statement: `La demi-droite $[${O}${M})$ est la bissectrice de l'angle $${ang(P, O, Q)}$, qui mesure $${x}^\\circ$. **Combien mesure l'angle $${ang(P, O, M)}$, en degrés ?**`,
type: 'exact', answer: A(x / 2), placeholder: 'Ex : 35',
hint1: `Fais un schéma à main levée : la bissectrice $[${O}${M})$ coupe l'angle $${ang(P, O, Q)}$ en deux morceaux. Que peux-tu dire de ces deux morceaux ?`,
hint2: 'La bissectrice d’un angle partage cet angle en deux angles adjacents de même mesure.',
solution: `**Étape 1 :** $[${O}${M})$ est la bissectrice de $${ang(P, O, Q)}$, donc $${ang(P, O, M)} = ${ang(M, O, Q)}$.\n**Étape 2 :** ces deux angles se partagent $${x}^\\circ$ : $${ang(P, O, M)} = ${x}^\\circ \\div 2 = ${W(x / 2)}^\\circ$.\n**Conclusion :** $${ang(P, O, M)} = ${W(x / 2)}^\\circ$.`,
_v: { k: '6G3.half', x }
});
}
if (sub === 'biss_inv') {
const y = this.randInt(10, 89);
return this._6E_q(ch, t, {
title: 'Retrouver un angle à partir de sa bissectrice',
statement: `La demi-droite $[${O}${M})$ est la bissectrice de l'angle $${ang(P, O, Q)}$ et $${ang(M, O, Q)} = ${y}^\\circ$. **Combien mesure l'angle $${ang(P, O, Q)}$, en degrés ?**`,
type: 'exact', answer: A(2 * y),
hint1: `L'angle $${ang(P, O, Q)}$ est formé de deux angles adjacents, $${ang(P, O, M)}$ et $${ang(M, O, Q)}$ : que sais-tu de leurs mesures ?`,
hint2: 'La bissectrice d’un angle le partage en deux angles adjacents de même mesure : chacun vaut la moitié de l’angle.',
solution: `**Étape 1 :** $[${O}${M})$ est la bissectrice, donc $${ang(P, O, M)} = ${ang(M, O, Q)} = ${y}^\\circ$.\n**Étape 2 :** $${ang(P, O, Q)} = ${y}^\\circ + ${y}^\\circ = 2 \\times ${y}^\\circ = ${2 * y}^\\circ$.\n**Conclusion :** $${ang(P, O, Q)} = ${2 * y}^\\circ$.`,
_v: { k: '6G3.add', parts: [y, y] }
});
}
let a, b;
do { a = this.randInt(40, 170); b = this.randInt(40, 170); } while (360 - a - b < 30 || a + b <= 180);
const fig = this._6E_rays(O, [{ deg: 0, label: P }, { deg: a, label: Q }, { deg: a + b, label: R }], [{ from: 0, to: a, text: `${a}°` }, { from: a, to: a + b, text: `${b}°`, color: '#059669' }, { from: a + b, to: 360, text: '?', color: '#dc2626' }]);
return this._6E_q(ch, t, {
title: 'Angles autour d’un point',
statement: `Trois angles adjacents $${ang(P, O, Q)}$, $${ang(Q, O, R)}$ et $${ang(R, O, P)}$ font le tour complet du point $${O}$. On a $${ang(P, O, Q)} = ${a}^\\circ$ et $${ang(Q, O, R)} = ${b}^\\circ$.\n${fig}\n**Combien mesure l'angle $${ang(R, O, P)}$, en degrés ?**`,
type: 'exact', answer: A(360 - a - b),
hint1: `Les trois angles remplissent tout le tour du point $${O}$ : additionne les deux angles connus, puis cherche ce qui manque.`,
hint2: 'Un tour complet autour d’un point (angle plein) mesure 360°.',
solution: `**Étape 1 :** les trois angles font le tour complet du point $${O}$ : leur somme vaut $360^\\circ$.\n**Étape 2 :** $${a}^\\circ + ${b}^\\circ = ${a + b}^\\circ$.\n**Étape 3 :** $${ang(R, O, P)} = 360^\\circ - ${a + b}^\\circ = ${360 - a - b}^\\circ$.\n**Conclusion :** $${ang(R, O, P)} = ${360 - a - b}^\\circ$.`,
_v: { k: '6G3.sub', tot: 360, parts: [a, b] }
});
}
const sub = this.randChoice(['secantes', 'biss_plat', 'horloge']);
const [P, O, Q, R, S, D] = this._6E_pts(6);
if (sub === 'secantes') {
const x = 2 * this.randInt(13, 77);
const halfQ = (180 - x) / 2;
return this._6E_q(ch, t, {
title: 'Droites sécantes et bissectrice',
statement: `Les droites $(${P}${Q})$ et $(${R}${S})$ se coupent en $${O}$ (les points $${P}$, $${O}$, $${Q}$ sont alignés, ainsi que $${R}$, $${O}$, $${S}$). On sait que $${ang(P, O, R)} = ${x}^\\circ$. La demi-droite $[${O}${D})$ partage l'angle $${ang(R, O, Q)}$ en deux angles de même mesure. **Combien mesure l'angle $${ang(D, O, S)}$, en degrés ?**`,
type: 'exact', answer: A(x + halfQ),
hint1: `Cherche d'abord $${ang(R, O, Q)}$, qui forme un angle plat avec $${ang(P, O, R)}$, puis $${ang(Q, O, S)}$, qui est opposé par le sommet à $${ang(P, O, R)}$.`,
hint2: `$${ang(R, O, Q)} = 180^\\circ - ${x}^\\circ$ ; prends-en la moitié pour obtenir $${ang(D, O, Q)}$, puis décompose $${ang(D, O, S)}$ en deux angles adjacents.`,
solution: `**Étape 1 :** $${ang(R, O, Q)} = 180^\\circ - ${x}^\\circ = ${180 - x}^\\circ$, car $${ang(P, O, R)}$ et $${ang(R, O, Q)}$ sont adjacents et forment un angle plat.\n**Étape 2 :** $[${O}${D})$ partage cet angle en deux angles égaux, donc $${ang(D, O, Q)} = ${180 - x}^\\circ \\div 2 = ${halfQ}^\\circ$.\n**Étape 3 :** $${ang(Q, O, S)}$ et $${ang(P, O, R)}$ sont opposés par le sommet : $${ang(Q, O, S)} = ${x}^\\circ$.\n**Étape 4 :** $${ang(D, O, S)} = ${ang(D, O, Q)} + ${ang(Q, O, S)} = ${halfQ}^\\circ + ${x}^\\circ = ${x + halfQ}^\\circ$.`,
_v: { k: '6G3.bissplat', x }
});
}
if (sub === 'biss_plat') {
const x = 2 * this.randInt(10, 80);
const half = (180 - x) / 2;
return this._6E_q(ch, t, {
title: 'Angle plat et bissectrice',
statement: `Les points $${P}$, $${O}$ et $${Q}$ sont alignés dans cet ordre. Le point $${R}$ est tel que $${ang(P, O, R)} = ${x}^\\circ$, et $[${O}${D})$ est la bissectrice de l'angle $${ang(R, O, Q)}$. **Calcule la mesure de l'angle $${ang(P, O, D)}$, en degrés.**`,
type: 'exact', answer: A(x + half),
hint1: `Calcule d'abord $${ang(R, O, Q)} = 180^\\circ - ${x}^\\circ$.`,
hint2: `Puis $${ang(R, O, D)} = ${ang(R, O, Q)} \\div 2$, et $${ang(P, O, D)} = ${ang(P, O, R)} + ${ang(R, O, D)}$.`,
solution: `$${ang(R, O, Q)} = 180^\\circ - ${x}^\\circ = ${180 - x}^\\circ$, donc $${ang(R, O, D)} = ${half}^\\circ$.\n$${ang(P, O, D)} = ${x}^\\circ + ${half}^\\circ = ${x + half}^\\circ$.`,
_v: { k: '6G3.bissplat', x }
});
}
const h = this.randInt(1, 11);
const half = Math.random() < 0.4;
const hourDeg = half ? 30 * h + 15 : 30 * h;
const minDeg = half ? 180 : 0;
let diff = Math.abs(hourDeg - minDeg);
if (diff > 180) diff = 360 - diff;
const hh = half ? `${h} h 30` : `${h} h`;
return this._6E_q(ch, t, {
title: 'Angle entre les aiguilles d’une horloge',
statement: `Il est exactement ${hh}. **Quelle est la mesure, en degrés, du plus petit angle formé par les deux aiguilles de l'horloge ?**`,
type: 'exact', answer: A(diff),
hint1: 'Le cadran est partagé en 12 intervalles égaux : calcule l’angle d’un intervalle, puis repère la position de chaque aiguille à partir du 12.',
hint2: half ? "Un tour complet mesure 360°. À la demie, la grande aiguille pointe sur le 6 et la petite aiguille est à mi-chemin entre deux nombres consécutifs." : "Un tour complet mesure 360°. À une heure « pile », la grande aiguille pointe sur le 12 et la petite exactement sur le nombre de l'heure.",
solution: `La petite aiguille est à $${hourDeg}^\\circ$ du 12 et la grande à $${minDeg}^\\circ$. L'écart est de $${Math.abs(hourDeg - minDeg)}^\\circ$` + (Math.abs(hourDeg - minDeg) > 180 ? `, et le plus petit angle vaut $360^\\circ - ${Math.abs(hourDeg - minDeg)}^\\circ = ${diff}^\\circ$.` : ` : c'est le plus petit angle.`),
skill: 'Modéliser',
_v: { k: '6G3.horloge', h, half }
});
},
generate6G4(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const ch = '6G4';
const A = x => this._6ans(x), W = x => this._6tex(x);
const hat = v => `\\widehat{${v}}`;
if (t === 1) {
const sub = this.randChoice(['somme', 'somme', 'nature', 'equi']);
const [P, Q, R] = this._6E_pts(3);
if (sub === 'somme') {
let a, b;
do { a = this.randInt(15, 120); b = this.randInt(15, 120); } while (a + b > 165);
return this._6E_q(ch, t, {
title: 'Somme des angles d’un triangle',
statement: `Dans le triangle $${P}${Q}${R}$, on a $${hat(P)} = ${a}^\\circ$ et $${hat(Q)} = ${b}^\\circ$. **Calcule la mesure de l'angle $${hat(R)}$, en degrés.**`,
type: 'exact', answer: A(180 - a - b),
hint1: 'Additionne les deux angles connus, puis cherche ce qu’il manque pour atteindre la somme des angles d’un triangle.',
hint2: 'Propriété : dans un triangle, la somme des mesures des trois angles est égale à 180°.',
solution: `**Étape 1 :** dans un triangle, la somme des angles vaut $180^\\circ$.\n**Étape 2 :** $${hat(P)} + ${hat(Q)} = ${a}^\\circ + ${b}^\\circ = ${a + b}^\\circ$.\n**Étape 3 :** $${hat(R)} = 180^\\circ - ${a + b}^\\circ = ${180 - a - b}^\\circ$.\n**Conclusion :** $${hat(R)} = ${180 - a - b}^\\circ$.`,
_v: { k: '6G4.sub', tot: 180, parts: [a, b] }
});
}
if (sub === 'nature') {
const kind = this.randInt(0, 2);
let s;
if (kind === 0) { const c = this.randInt(3, 12); s = [c, c, c]; }
else if (kind === 1) { let c, d; do { c = this.randInt(3, 12); d = this.randInt(2, 2 * c - 1); } while (d === c); s = this.shuffle([c, c, d]); }
else { let x, y, z; do { x = this.randInt(3, 12); y = this.randInt(3, 12); z = this.randInt(3, 12); } while (x === y || y === z || x === z || Math.max(x, y, z) >= x + y + z - Math.max(x, y, z)); s = [x, y, z]; }
const opts = ['équilatéral', 'isocèle (non équilatéral)', 'quelconque (aucun côté égal)'];
return this._6E_mcq(ch, t, {
title: 'Nature d’un triangle d’après ses côtés',
statement: `Le triangle $${P}${Q}${R}$ vérifie $${P}${Q} = ${s[0]}$ cm, $${Q}${R} = ${s[1]}$ cm et $${P}${R} = ${s[2]}$ cm. **Ce triangle est :**`,
hint1: 'Isocèle : au moins deux côtés de même longueur. Équilatéral : trois côtés de même longueur.',
hint2: 'Compare les trois longueurs deux à deux.',
solution: `Les longueurs sont $${s[0]}$, $${s[1]}$ et $${s[2]}$ : le triangle est **${opts[kind]}**.`,
_v: { k: '6G4.nature', s }
}, opts[kind], opts.filter((_, i) => i !== kind));
}
const c = Math.random() < 0.6 ? this.randInt(2, 20) : this.randInt(21, 99) / 10;
return this._6E_q(ch, t, {
title: 'Périmètre d’un triangle équilatéral',
statement: `Le triangle $${P}${Q}${R}$ est équilatéral et $${P}${Q} = ${W(c)}$ cm. **Calcule son périmètre, en cm.**`,
type: 'exact', answer: A(3 * c),
hint1: 'Trouve d’abord la longueur de chacun des trois côtés, puis additionne-les.',
hint2: 'Un triangle équilatéral a ses trois côtés de même longueur ; le périmètre d’un polygone est la somme des longueurs de ses côtés.',
solution: `**Étape 1 :** le triangle est équilatéral : ses trois côtés mesurent $${W(c)}$ cm.\n**Étape 2 :** périmètre $= ${W(c)} + ${W(c)} + ${W(c)} = 3 \\times ${W(c)} = ${W(this._6r(3 * c))}$.\n**Conclusion :** le périmètre est $${W(this._6r(3 * c))}$ cm.`,
_v: { k: '6G4.mul', a: 3, b: c }
});
}
if (t === 2) {
const sub = this.randChoice(['rect', 'iso_base', 'iso_sommet']);
const [P, Q, R] = this._6E_pts(3);
if (sub === 'rect') {
const x = this.randInt(10, 80);
return this._6E_q(ch, t, {
title: 'Angles d’un triangle rectangle',
statement: `Le triangle $${P}${Q}${R}$ est rectangle en $${P}$ et $${hat(Q)} = ${x}^\\circ$. **Calcule $${hat(R)}$, en degrés.**`,
type: 'exact', answer: A(90 - x),
hint1: `Le triangle est rectangle en $${P}$ : tu connais donc deux angles sur trois.`,
hint2: 'Dans un triangle, la somme des angles vaut 180° ; un angle droit mesure 90°.',
solution: `**Étape 1 :** rectangle en $${P}$ : $${hat(P)} = 90^\\circ$.\n**Étape 2 :** somme des angles : $${hat(R)} = 180^\\circ - 90^\\circ - ${x}^\\circ = ${90 - x}^\\circ$.\n**Conclusion :** $${hat(R)} = ${90 - x}^\\circ$ (les deux angles aigus d'un triangle rectangle ont pour somme $90^\\circ$).`,
_v: { k: '6G4.sub', tot: 180, parts: [90, x] }
});
}
if (sub === 'iso_base') {
const x = 2 * this.randInt(10, 80);
return this._6E_q(ch, t, {
title: 'Triangle isocèle : angles à la base',
statement: `Le triangle $${P}${Q}${R}$ est isocèle en $${P}$ et $${hat(P)} = ${x}^\\circ$. **Calcule la mesure de l'angle $${hat(Q)}$, en degrés.**`,
type: 'exact', answer: A((180 - x) / 2),
hint1: 'Calcule d’abord ce que valent ensemble les deux angles à la base, puis partage équitablement.',
hint2: 'Dans un triangle isocèle, les deux angles à la base ont la même mesure ; dans tout triangle, la somme des angles vaut 180°.',
solution: `$${hat(Q)} + ${hat(R)} = 180^\\circ - ${x}^\\circ = ${180 - x}^\\circ$ et ces deux angles sont égaux : $${hat(Q)} = ${180 - x}^\\circ \\div 2 = ${(180 - x) / 2}^\\circ$.`,
_v: { k: '6G4.isobase', x }
});
}
const x = this.randInt(20, 85);
return this._6E_q(ch, t, {
title: 'Triangle isocèle : angle au sommet principal',
statement: `Le triangle $${P}${Q}${R}$ est isocèle en $${P}$ et $${hat(Q)} = ${x}^\\circ$. **Calcule la mesure de l'angle $${hat(P)}$, en degrés.**`,
type: 'exact', answer: A(180 - 2 * x),
hint1: `Commence par trouver la mesure de l'angle $${hat(R)}$, puis utilise les trois angles du triangle.`,
hint2: 'Dans un triangle isocèle, les deux angles à la base ont la même mesure ; dans tout triangle, la somme des angles vaut 180°.',
solution: `**Étape 1 :** isocèle en $${P}$ : les angles à la base sont égaux, $${hat(R)} = ${hat(Q)} = ${x}^\\circ$.\n**Étape 2 :** $${hat(Q)} + ${hat(R)} = 2 \\times ${x}^\\circ = ${2 * x}^\\circ$.\n**Étape 3 :** $${hat(P)} = 180^\\circ - ${2 * x}^\\circ = ${180 - 2 * x}^\\circ$.\n**Conclusion :** $${hat(P)} = ${180 - 2 * x}^\\circ$.`,
_v: { k: '6G4.sub', tot: 180, parts: [x, x] }
});
}
if (t === 3) {
const sub = this.randChoice(['construct', 'iso_perim', 'angles_possible']);
const [P, Q, R] = this._6E_pts(3);
if (sub === 'construct') {
const ok = Math.random() < 0.5;
let s;
do {
s = [this.randInt(2, 15), this.randInt(2, 15), this.randInt(2, 15)];
const m = Math.max(...s), rest = s[0] + s[1] + s[2] - m;
if (ok ? m < rest : m > rest) break;
} while (true);
const yes = 'Oui, ce triangle est constructible.', no = "Non, ce triangle n'est pas constructible.";
const m = Math.max(...s), rest = s[0] + s[1] + s[2] - m;
return this._6E_mcq(ch, t, {
title: 'Peut-on construire ce triangle ?',
statement: `**Peut-on construire un triangle $${P}${Q}${R}$ tel que $${P}${Q} = ${s[0]}$ cm, $${Q}${R} = ${s[1]}$ cm et $${P}${R} = ${s[2]}$ cm ?**`,
hint1: 'Compare la plus grande longueur à la somme des deux autres.',
hint2: 'Le triangle est constructible si la plus grande longueur est strictement inférieure à la somme des deux autres.',
solution: `Plus grande longueur : $${m}$ cm ; somme des deux autres : $${rest}$ cm.\n` + (ok ? `$${m} < ${rest}$ : le triangle est constructible.` : `$${m} > ${rest}$ : les deux arcs de cercle ne se coupent pas, le triangle n'est pas constructible.`),
skill: 'Raisonner',
_v: { k: '6G4.construct', s }
}, ok ? yes : no, [ok ? no : yes]);
}
if (sub === 'iso_perim') {
const x = this.randInt(3, 15);
const b = this.randInt(2, 2 * x - 1);
const per = 2 * x + b;
return this._6E_q(ch, t, {
title: 'Triangle isocèle et périmètre',
statement: `Le triangle $${P}${Q}${R}$ est isocèle en $${P}$, avec $${P}${Q} = ${x}$ cm. Son périmètre est $${per}$ cm. **Calcule la longueur $${Q}${R}$, en cm.**`,
type: 'exact', answer: A(b),
hint1: `Trouve d'abord la longueur de $[${P}${R}]$, puis retire du périmètre les deux côtés connus.`,
hint2: `Un triangle isocèle en $${P}$ a deux côtés de même longueur, ceux qui partent de $${P}$ ; le périmètre est la somme des longueurs des trois côtés.`,
solution: `**Étape 1 :** isocèle en $${P}$ : $${P}${R} = ${P}${Q} = ${x}$ cm.\n**Étape 2 :** $${P}${Q} + ${P}${R} = ${2 * x}$ cm.\n**Étape 3 :** $${Q}${R} = ${per} - ${2 * x} = ${b}$ cm.\n**Conclusion :** $${Q}${R} = ${b}$ cm.`,
_v: { k: '6G4.sub', tot: per, parts: [x, x] }
});
}
const ok = Math.random() < 0.5;
let a, b, c;
do {
a = this.randInt(20, 110); b = this.randInt(20, 110);
c = 180 - a - b + (ok ? 0 : this.randChoice([-10, -5, 5, 10, 20]));
} while (c < 10);
const yes = 'Oui, car la somme des angles vaut 180°.', no = 'Non, car la somme des angles ne vaut pas 180°.';
return this._6E_mcq(ch, t, {
title: 'Ces angles peuvent-ils être ceux d’un triangle ?',
statement: `**Existe-t-il un triangle dont les angles mesurent $${a}^\\circ$, $${b}^\\circ$ et $${c}^\\circ$ ?**`,
hint1: 'Additionne les trois mesures.',
hint2: 'La somme des angles d’un triangle est toujours 180°.',
solution: `$${a} + ${b} + ${c} = ${a + b + c}$. ` + (a + b + c === 180 ? 'La somme vaut 180° : un tel triangle existe.' : 'La somme ne vaut pas 180° : un tel triangle n’existe pas.'),
_v: { k: '6G4.possible', list: [a, b, c] }
}, ok ? yes : no, [ok ? no : yes]);
}
const sub = this.randChoice(['cercle', 'ext', 'deux']);
const [P, Q, R, D, O] = this._6E_pts(5);
if (sub === 'cercle') {
const r = Math.random() < 0.6 ? this.randInt(3, 15) : this.randInt(31, 99) / 10;
const c = this.randInt(2, Math.floor(2 * r) - 1);
const d = this.randInt(2, Math.floor(2 * r) - 1);
const p = this._6r(2 * r + c);
const ask = this.randInt(0, 2);
const q = [`la somme $${O}${P} + ${O}${Q} + ${O}${R}$`, `le périmètre du triangle $${O}${Q}${R}$`, `le diamètre du cercle circonscrit au triangle $${P}${Q}${R}$`][ask];
const val = this._6r([3 * r, 2 * r + d, 2 * r][ask]);
return this._6E_q(ch, t, {
title: 'Médiatrices et cercle circonscrit',
statement: `Les médiatrices des côtés du triangle $${P}${Q}${R}$ se coupent en $${O}$. Le triangle $${O}${P}${Q}$ a pour périmètre $${W(p)}$ cm et $${P}${Q} = ${c}$ cm.${ask === 1 ? ` De plus, $${Q}${R} = ${d}$ cm.` : ''} **Calcule ${q}, en cm.**`,
type: 'exact', answer: A(val),
hint1: `$${O}$ est sur chaque médiatrice : il est à la même distance des trois sommets. Sers-toi ensuite du périmètre de $${O}${P}${Q}$.`,
hint2: `$${O}${P} = ${O}${Q}$, donc $${O}${P} + ${O}${Q} = ${W(p)} - ${c}$ : déduis-en la longueur $${O}${P}$, qui est le rayon du cercle circonscrit.`,
solution: `**Étape 1 :** $${O}$ est sur les médiatrices des côtés, donc $${O}${P} = ${O}${Q} = ${O}${R}$.\n**Étape 2 :** dans le triangle $${O}${P}${Q}$, $${O}${P} + ${O}${Q} = ${W(p)} - ${c} = ${W(this._6r(2 * r))}$ cm, donc $${O}${P} = ${W(this._6r(2 * r))} \\div 2 = ${W(r)}$ cm.\n**Étape 3 :** ${ask === 0 ? `$${O}${P} + ${O}${Q} + ${O}${R} = 3 \\times ${W(r)}$` : ask === 1 ? `le périmètre de $${O}${Q}${R}$ vaut $${W(r)} + ${W(r)} + ${d}$` : `le diamètre vaut $2 \\times ${W(r)}$`}, soit **$${W(val)}$ cm**.`,
_v: { k: '6G4.circ', p, c, d, ask }
});
}
if (sub === 'ext') {
const apex = 2 * this.randInt(10, 75);
const base = (180 - apex) / 2;
return this._6E_q(ch, t, {
title: 'Triangle isocèle et angle extérieur',
statement: `Le triangle $${P}${Q}${R}$ est isocèle en $${P}$ avec $${hat(P)} = ${apex}^\\circ$. Le point $${D}$ est placé sur la demi-droite $[${Q}${R})$, au-delà de $${R}$. **Calcule la mesure de l'angle $\\widehat{${P}${R}${D}}$, en degrés.**`,
type: 'exact', answer: A(180 - base),
hint1: 'Fais un dessin à main levée. Quels sont les deux angles égaux du triangle ? Calcule-les d\'abord.',
hint2: `$\\widehat{${P}${R}${Q}}$ et $\\widehat{${P}${R}${D}}$ forment un angle plat.`,
solution: `$${hat(Q)} = \\widehat{${P}${R}${Q}} = (180^\\circ - ${apex}^\\circ) \\div 2 = ${base}^\\circ$.\n$${Q}$, $${R}$, $${D}$ alignés : $\\widehat{${P}${R}${D}} = 180^\\circ - ${base}^\\circ = ${180 - base}^\\circ$.`,
_v: { k: '6G4.ext', apex }
});
}
let b, c;
do { b = this.randInt(25, 100); c = this.randInt(15, 80); } while (b + c > 165);
const askAdb = Math.random() < 0.5;
const val = askAdb ? 180 - b - c : b + c;
return this._6E_q(ch, t, {
title: 'Deux triangles imbriqués',
statement: `Dans le triangle $${P}${Q}${R}$, le point $${D}$ appartient au segment $[${Q}${R}]$. On sait que $\\widehat{${P}${Q}${R}} = ${b}^\\circ$ et $\\widehat{${Q}${P}${D}} = ${c}^\\circ$. **Calcule la mesure de l'angle $\\widehat{${P}${D}${askAdb ? Q : R}}$, en degrés.**`,
type: 'exact', answer: A(val),
hint1: `Fais un dessin à main levée. Dans le petit triangle $${P}${Q}${D}$, quels sont les angles connus ?`,
hint2: askAdb ? 'La somme des trois angles du petit triangle vaut $180^\\circ$.' : `Calcule d'abord $\\widehat{${P}${D}${Q}}$. Avec l'angle demandé, il forme un angle plat.`,
solution: `Dans $${P}${Q}${D}$ : $\\widehat{${P}${D}${Q}} = 180^\\circ - ${b}^\\circ - ${c}^\\circ = ${180 - b - c}^\\circ$.` +
(askAdb ? '' : `\nComme $${Q}$, $${D}$, $${R}$ sont alignés : $\\widehat{${P}${D}${R}} = 180^\\circ - ${180 - b - c}^\\circ = ${b + c}^\\circ$.`),
_v: { k: '6G4.deux', b, c, adb: askAdb }
});
}
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6G3', '6G4'];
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
const INK = 'var(--text-main, #334155)';
const ang = (P, O, Q) => `\\widehat{${P}${O}${Q}}`;
const sum = a => a.reduce((s, v) => s + v, 0);
const protractor = (rays, double, labels) => {
const cx = 160, cy = 160, R = 130;
const pt = (deg, r) => [Math.round((cx + r * Math.cos(deg * Math.PI / 180)) * 10) / 10, Math.round((cy - r * Math.sin(deg * Math.PI / 180)) * 10) / 10];
let inner = `<path d="M ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${cx + R} ${cy} Z" fill="#fef9c3" stroke="#a16207" stroke-width="1.5"/>`;
for (let d = 0; d <= 180; d += 5) {
const big = d % 10 === 0;
const [x1, y1] = pt(d, R), [x2, y2] = pt(d, R - (big ? 10 : 5));
inner += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#a16207" stroke-width="${big ? 1.3 : 0.8}"/>`;
if (d % 20 === 0) {
const [tx, ty] = pt(d, R - 20);
inner += G._6svgText(tx, ty + (d % 180 ? 4 : -3), String(d), { size: 10, fill: '#713f12', weight: '700' });
if (double) {
const [ux, uy] = pt(d, R - 42);
inner += G._6svgText(ux, uy + (d % 180 ? 4 : -3), String(180 - d), { size: 9.5, fill: '#1e40af', weight: '600' });
}
}
}
rays.forEach((d, i) => {
const [x, y] = pt(d, R + 22);
inner += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#dc2626" stroke-width="2.4"/>`;
const [lx, ly] = pt(d, R + 34);
inner += G._6svgText(lx, ly + 4, labels[i + 1], { size: 13, weight: '800', fill: '#dc2626' });
});
inner += `<circle cx="${cx}" cy="${cy}" r="3" fill="${INK}"/>` + G._6svgText(cx, cy + 18, labels[0], { size: 13, weight: '800' });
return G._6svg(320, 190, inner, 320);
};
G._6X_origWeight('6G3', 1, 3);
G._6X_add('6G3', 1, function () {
const x = 5 * this.randInt(2, 34);
const [O, P, Q] = this._6E_pts(3);
const fig = protractor([0, x], false, [O, P, Q]);
return this._6E_q('6G3', 1, {
title: 'Lire la mesure d’un angle au rapporteur',
statement: `Le centre du rapporteur est placé sur le sommet $${O}$ et le côté $[${O}${P})$ passe par le $0$.\n${fig}\n**Quelle est la mesure de l'angle $${ang(P, O, Q)}$, en degrés ?**`,
type: 'exact', answer: String(x), placeholder: 'Ex : 40',
hint1: `Pars du $0$ situé sur le côté $[${O}${P})$ et suis la graduation jusqu'au côté $[${O}${Q})$ ; les petits traits valent $5^\\circ$.`,
hint2: 'Pour mesurer un angle : centre du rapporteur sur le sommet, un côté sur le zéro, puis lecture sur la graduation qui part de ce zéro.',
solution: `**Étape 1 :** le côté $[${O}${P})$ passe par la graduation $0$.\n**Étape 2 :** le côté $[${O}${Q})$ passe par la graduation $${x}$ (${x % 10 === 0 ? 'grand trait' : 'petit trait entre deux grands traits'}).\n**Conclusion :** $${ang(P, O, Q)} = ${x}^\\circ$ ; c'est un angle ${x < 90 ? 'aigu' : x === 90 ? 'droit' : 'obtus'}.`,
skill: 'Représenter',
_v: { k: '6G3.rapp', x, inner: false }
});
});
G._6X_add('6G3', 1, function () {
const kind = this.randChoice(['aigus', 'obtus']);
const n = 6;
let list;
do {
list = [];
for (let i = 0; i < n; i++) list.push(this.randChoice([this.randInt(5, 89), this.randInt(91, 179), 90, 180, this.randInt(80, 100)]));
} while (new Set(list).size < 5 || !list.some(x => (kind === 'aigus' ? x < 90 : x > 90 && x < 180)));
const cnt = list.filter(x => (kind === 'aigus' ? x < 90 : x > 90 && x < 180)).length;
return this._6E_q('6G3', 1, {
title: `Compter les angles ${kind}`,
statement: `Voici les mesures de six angles :\n$$${list.map(x => `${x}^\\circ`).join(' \\; ; \\; ')}$$\n**Combien de ces angles sont ${kind} ?**`,
type: 'exact', answer: String(cnt), placeholder: 'Ex : 2',
hint1: 'Compare chaque mesure à $90^\\circ$ (et à $180^\\circ$), une par une, en cochant celles qui conviennent.',
hint2: 'Angle aigu : mesure strictement comprise entre $0^\\circ$ et $90^\\circ$. Angle droit : $90^\\circ$. Angle obtus : mesure strictement comprise entre $90^\\circ$ et $180^\\circ$. Angle plat : $180^\\circ$.',
solution: `On classe chaque angle :\n${list.map(x => `• $${x}^\\circ$ : ${x < 90 ? 'aigu' : x === 90 ? 'droit' : x < 180 ? 'obtus' : 'plat'}`).join('\n')}\n**Conclusion :** il y a **${cnt}** angle${cnt > 1 ? 's' : ''} ${cnt > 1 ? kind : kind === 'aigus' ? 'aigu' : 'obtus'}.`,
skill: 'Chercher',
_v: { k: '6G3.compte', list, kind }
});
});
G._6X_origWeight('6G3', 2, 4);
G._6X_add('6G3', 2, function () {
const phi = 5 * this.randInt(2, 34);
const [O, P, Q] = this._6E_pts(3);
const fig = protractor([180, phi], true, [O, P, Q]);
const x = 180 - phi;
return this._6E_q('6G3', 2, {
title: 'Lire un angle sur la double graduation',
statement: `Le centre du rapporteur est sur le sommet $${O}$ ; le côté $[${O}${P})$ est à **gauche**, sur le zéro de la graduation intérieure (en bleu).\n${fig}\n**Quelle est la mesure de l'angle $${ang(P, O, Q)}$, en degrés ?**`,
type: 'exact', answer: String(x), placeholder: 'Ex : 40',
hint1: `Repère la graduation dont le $0$ est sur le côté $[${O}${P})$ : c'est celle qu'il faut lire, pas l'autre !`,
hint2: 'Un rapporteur porte deux graduations en sens contraires ; on lit toujours celle qui part de $0$ sur le premier côté de l’angle. Vérifie ensuite : l’angle est-il aigu ou obtus ?',
solution: `**Étape 1 :** le côté $[${O}${P})$ passe par le $0$ de la graduation intérieure.\n**Étape 2 :** sur cette graduation, le côté $[${O}${Q})$ indique $${x}$ (la graduation extérieure indique $${phi}$, c'est le piège).\n**Étape 3 (contrôle) :** l'angle est visiblement ${x < 90 ? 'aigu' : x === 90 ? 'droit' : 'obtus'}, ce qui est cohérent.\n**Conclusion :** $${ang(P, O, Q)} = ${x}^\\circ$.`,
skill: 'Représenter',
_v: { k: '6G3.rapp', x, inner: true }
});
});
G._6X_add('6G3', 2, function () {
const x = this.randInt(12, 78);
const [O, P, Q, R] = this._6E_pts(4);
const fig = this._6E_rays(O, [{ deg: 0, label: P }, { deg: 90, label: Q }, { deg: x, label: R }], [{ from: 0, to: x, text: `${x}°` }, { from: x, to: 90, text: '?', color: '#dc2626' }]);
return this._6E_q('6G3', 2, {
title: 'Angle droit partagé en deux',
statement: `L'angle $${ang(P, O, Q)}$ est droit et la demi-droite $[${O}${R})$ est à l'intérieur de cet angle, avec $${ang(P, O, R)} = ${x}^\\circ$.\n${fig}\n**Calcule la mesure de l'angle $${ang(R, O, Q)}$, en degrés.**`,
type: 'exact', answer: String(90 - x), placeholder: 'Ex : 35',
hint1: `Les angles $${ang(P, O, R)}$ et $${ang(R, O, Q)}$ sont adjacents : ensemble, ils forment l'angle $${ang(P, O, Q)}$.`,
hint2: 'Un angle droit mesure $90^\\circ$ ; la mesure d’un angle formé de deux angles adjacents est la somme de leurs mesures.',
solution: `**Étape 1 :** $${ang(P, O, R)} + ${ang(R, O, Q)} = ${ang(P, O, Q)} = 90^\\circ$ (angles adjacents).\n**Étape 2 :** $${ang(R, O, Q)} = 90^\\circ - ${x}^\\circ = ${90 - x}^\\circ$.\n**Conclusion :** $${ang(R, O, Q)} = ${90 - x}^\\circ$.`,
skill: 'Calculer',
_v: { k: '6G3.droit', x }
});
});
G._6X_origWeight('6G3', 3, 3);
G._6X_add('6G3', 3, function () {
let a, b;
do { a = this.randInt(20, 100); b = 2 * this.randInt(15, 60); } while (a + b > 170);
const [O, P, Q, R, M] = this._6E_pts(5);
const fig = this._6E_rays(O, [{ deg: 0, label: P }, { deg: a, label: Q }, { deg: a + b, label: R }, { deg: a + b / 2, label: M }], [{ from: 0, to: a, text: `${a}°` }, { from: a, to: a + b, text: `${b}°`, color: '#059669' }]);
return this._6E_q('6G3', 3, {
title: 'Bissectrice et angles adjacents',
statement: `Les angles $${ang(P, O, Q)}$ et $${ang(Q, O, R)}$ sont adjacents, avec $${ang(P, O, Q)} = ${a}^\\circ$ et $${ang(Q, O, R)} = ${b}^\\circ$. La demi-droite $[${O}${M})$ est la bissectrice de l'angle $${ang(Q, O, R)}$.\n${fig}\n**Calcule la mesure de l'angle $${ang(P, O, M)}$, en degrés.**`,
type: 'exact', answer: String(a + b / 2), placeholder: 'Ex : 75',
hint1: `Décompose : $${ang(P, O, M)}$ est formé de $${ang(P, O, Q)}$ et de $${ang(Q, O, M)}$. Calcule d'abord $${ang(Q, O, M)}$.`,
hint2: 'La bissectrice d’un angle le partage en deux angles adjacents de même mesure (chacun vaut la moitié de l’angle).',
solution: `**Étape 1 :** $[${O}${M})$ est la bissectrice de $${ang(Q, O, R)}$, donc $${ang(Q, O, M)} = ${b}^\\circ \\div 2 = ${b / 2}^\\circ$.\n**Étape 2 :** $${ang(P, O, Q)}$ et $${ang(Q, O, M)}$ sont adjacents : $${ang(P, O, M)} = ${a}^\\circ + ${b / 2}^\\circ = ${a + b / 2}^\\circ$.\n**Conclusion :** $${ang(P, O, M)} = ${a + b / 2}^\\circ$.`,
skill: 'Raisonner',
_v: { k: '6G3.bissadj', a, b }
});
});
G._6X_add('6G3', 3, function () {
let a, b;
do { a = this.randInt(25, 100); b = this.randInt(20, 100); } while (a + b > 160);
const [O, P, Q, R, S] = this._6E_pts(5);
const fig = this._6E_rays(O, [{ deg: 0, label: Q }, { deg: 180, label: P }, { deg: 180 - a, label: R }, { deg: 180 - a - b, label: S }], [{ from: 180 - a, to: 180, text: `${a}°` }, { from: 180 - a - b, to: 180 - a, text: `${b}°`, color: '#059669' }, { from: 0, to: 180 - a - b, text: '?', color: '#dc2626' }]);
return this._6E_q('6G3', 3, {
title: 'Angle plat partagé en trois',
statement: `Les points $${P}$, $${O}$ et $${Q}$ sont alignés. On a $${ang(P, O, R)} = ${a}^\\circ$ et $${ang(R, O, S)} = ${b}^\\circ$.\n${fig}\n**Calcule la mesure de l'angle $${ang(S, O, Q)}$, en degrés.**`,
type: 'exact', answer: String(180 - a - b), placeholder: 'Ex : 50',
hint1: `Les trois angles $${ang(P, O, R)}$, $${ang(R, O, S)}$ et $${ang(S, O, Q)}$ sont adjacents et remplissent l'angle $${ang(P, O, Q)}$.`,
hint2: 'Trois points alignés forment un angle plat, qui mesure $180^\\circ$.',
solution: `**Étape 1 :** $${P}$, $${O}$, $${Q}$ alignés, donc $${ang(P, O, Q)} = 180^\\circ$.\n**Étape 2 :** $${ang(P, O, R)} + ${ang(R, O, S)} = ${a}^\\circ + ${b}^\\circ = ${a + b}^\\circ$.\n**Étape 3 :** $${ang(S, O, Q)} = 180^\\circ - ${a + b}^\\circ = ${180 - a - b}^\\circ$.\n**Conclusion :** $${ang(S, O, Q)} = ${180 - a - b}^\\circ$.`,
skill: 'Calculer',
_v: { k: '6G3.plat3', a, b }
});
});
G._6X_add('6G3', 3, function () {
const x = 2 * this.randInt(12, 85);
const [O, P, Q, M] = this._6E_pts(4);
const from = this.randInt(0, 1) === 0 ? P : Q;
return this._6E_q('6G3', 3, {
title: 'Construire une bissectrice au rapporteur',
statement: `On veut construire au rapporteur la bissectrice $[${O}${M})$ de l'angle $${ang(P, O, Q)}$, qui mesure $${x}^\\circ$. On place le centre du rapporteur sur le sommet $${O}$ et le zéro d'une graduation sur le côté $[${O}${from})$.\n**Sur cette graduation, à quelle mesure, en degrés, faut-il marquer le point $${M}$ ?**`,
type: 'exact', answer: String(x / 2), placeholder: 'Ex : 35',
hint1: `La bissectrice partage l'angle en deux angles adjacents de même mesure. Fais un schéma à main levée.`,
hint2: `Le zéro est sur le côté $[${O}${from})$ : la graduation à marquer est la mesure de l'angle entre ce côté et $[${O}${M})$, qui est la moitié de l'angle $${ang(P, O, Q)}$.`,
solution: `**Étape 1 :** la bissectrice partage l'angle en deux angles adjacents de même mesure : chacun mesure $${x}^\\circ \\div 2 = ${x / 2}^\\circ$.\n**Étape 2 :** le zéro de la graduation étant sur $[${O}${from})$, on marque $${M}$ en face de la mesure $${x / 2}^\\circ$ de cette graduation, à l'intérieur de l'angle, puis on trace $[${O}${M})$.\n**Conclusion :** il faut marquer $${M}$ à $${x / 2}^\\circ$.`,
skill: 'Représenter',
_v: { k: '6G3.half', x }
});
});
G._6X_add('6G3', 3, function () {
const [O, P, Q, M] = this._6E_pts(4);
const kind = this.randInt(0, 1);
if (kind === 0) {
const correct = `en faisant passer le pli par $${O}$ et en superposant les côtés $[${O}${P})$ et $[${O}${Q})$`;
return this._6E_mcq('6G3', 3, {
title: 'Obtenir une bissectrice par pliage',
statement: `L'angle $${ang(P, O, Q)}$ est tracé sur une feuille de papier.\n**Comment obtenir sa bissectrice par pliage ?**`,
hint1: `La bissectrice part du sommet $${O}$ et partage l'angle en deux angles de même mesure.`,
hint2: `Après le pliage, les deux moitiés de l'angle situées de part et d'autre du pli doivent coïncider exactement.`,
solution: `La droite qui porte la bissectrice est l'axe de symétrie de l'angle : elle passe par le sommet $${O}$.\nEn pliant la feuille de façon que le pli passe par $${O}$ et que les côtés $[${O}${P})$ et $[${O}${Q})$ se superposent, les deux angles obtenus coïncident, donc ils ont la même mesure : le pli porte la bissectrice.`,
skill: 'Représenter',
_v: { k: '6G3.pliage', kind, O, P, Q }
}, correct, [
`en faisant passer le pli par les points $${P}$ et $${Q}$`,
`en pliant le long du côté $[${O}${P})$`,
`en faisant passer le pli par $${O}$, perpendiculairement au côté $[${O}${P})$`
]);
}
return this._6E_mcq('6G3', 3, {
title: 'Bissectrice et axe de symétrie',
statement: `La demi-droite $[${O}${M})$ est la bissectrice de l'angle $${ang(P, O, Q)}$.\n**Quel est le symétrique de la demi-droite $[${O}${P})$ par rapport à la droite $(${O}${M})$ ?**`,
hint1: `La droite qui porte la bissectrice est l'axe de symétrie de l'angle.`,
hint2: `Imagine que tu plies la feuille le long de la droite $(${O}${M})$ : sur quoi vient se poser le côté $[${O}${P})$ ?`,
solution: `La droite $(${O}${M})$ porte la bissectrice de l'angle $${ang(P, O, Q)}$ : c'est l'axe de symétrie de cet angle.\nEn pliant la feuille le long de cette droite, le côté $[${O}${P})$ se superpose au côté $[${O}${Q})$. Le symétrique de $[${O}${P})$ est donc la demi-droite **$[${O}${Q})$**.`,
skill: 'Raisonner',
_v: { k: '6G3.pliage', kind, O, P, Q }
}, `$[${O}${Q})$`, [`$[${O}${P})$`, `$[${O}${M})$`, `$[${Q}${O})$`]);
});
G._6X_origWeight('6G3', 4, 3);
G._6X_add('6G3', 4, function () {
let a, b;
do { a = 2 * this.randInt(10, 60); b = 2 * this.randInt(10, 60); } while (a + b > 180 || a === b);
const [O, P, Q, R, M, N] = this._6E_pts(6);
return this._6E_q('6G3', 4, {
title: 'Angle formé par deux bissectrices',
statement: `Les angles $${ang(P, O, Q)} = ${a}^\\circ$ et $${ang(Q, O, R)} = ${b}^\\circ$ sont adjacents. On trace $[${O}${M})$, bissectrice de $${ang(P, O, Q)}$, et $[${O}${N})$, bissectrice de $${ang(Q, O, R)}$. **Calcule la mesure de l'angle $${ang(M, O, N)}$, en degrés.**`,
type: 'exact', answer: String((a + b) / 2), placeholder: 'Ex : 65',
hint1: `Fais une figure à main levée. L'angle $${ang(M, O, N)}$ est formé de deux morceaux de part et d'autre de $[${O}${Q})$.`,
hint2: 'La bissectrice d’un angle le partage en deux angles adjacents de même mesure.',
solution: `**Étape 1 :** $${ang(M, O, Q)} = ${a}^\\circ \\div 2 = ${a / 2}^\\circ$ (bissectrice de $${ang(P, O, Q)}$).\n**Étape 2 :** $${ang(Q, O, N)} = ${b}^\\circ \\div 2 = ${b / 2}^\\circ$ (bissectrice de $${ang(Q, O, R)}$).\n**Étape 3 :** ces deux angles sont adjacents : $${ang(M, O, N)} = ${a / 2}^\\circ + ${b / 2}^\\circ = ${(a + b) / 2}^\\circ$.\n**Conclusion :** $${ang(M, O, N)} = ${(a + b) / 2}^\\circ$, la moitié de $${ang(P, O, R)} = ${a + b}^\\circ$.`,
skill: 'Raisonner',
_v: { k: '6G3.deuxbiss', a, b }
});
});
G._6X_add('6G3', 4, function () {
const n = this.randChoice([5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 36]);
const k = this.randInt(2, Math.floor(n / 2));
const ctx = this.randChoice(['Une roue de vélo possède', 'Un parapluie ouvert possède', 'Une grande roue de fête foraine possède']);
return this._6E_q('6G3', 4, {
title: 'Partager un tour en angles égaux',
statement: `${ctx} $${n}$ rayons régulièrement espacés autour du centre $O$ (deux rayons voisins forment toujours le même angle). **Quelle est la mesure, en degrés, de l'angle formé par deux rayons séparés par $${k}$ intervalles ?**`,
type: 'exact', answer: this._6ans(360 * k / n), placeholder: 'Ex : 72',
hint1: 'Calcule d’abord l’angle entre deux rayons voisins, puis multiplie par le nombre d’intervalles.',
hint2: 'Un tour complet autour d’un point mesure $360^\\circ$.',
solution: `**Étape 1 :** les $${n}$ rayons partagent le tour complet en $${n}$ angles égaux : $360^\\circ \\div ${n} = ${this._6tex(360 / n)}^\\circ$.\n**Étape 2 :** pour $${k}$ intervalles : $${k} \\times ${this._6tex(360 / n)}^\\circ = ${this._6tex(360 * k / n)}^\\circ$.\n**Conclusion :** l'angle mesure $${this._6tex(360 * k / n)}^\\circ$.`,
skill: 'Modéliser',
_v: { k: '6G3.tour', n, m: k }
});
});
G._6X_origWeight('6G4', 1, 4);
G._6X_add('6G4', 1, function () {
const [P, Q, R] = this._6E_pts(3);
const x = this.randInt(3, 15);
let b; do { b = this.randInt(2, 2 * x - 1); } while (b === x);
return this._6E_q('6G4', 1, {
title: 'Périmètre d’un triangle isocèle',
statement: `Le triangle $${P}${Q}${R}$ est isocèle en $${P}$, avec $${P}${Q} = ${x}$ cm et $${Q}${R} = ${b}$ cm. **Calcule son périmètre, en cm.**`,
type: 'exact', answer: String(2 * x + b), placeholder: 'Ex : 17',
hint1: `Cherche d'abord la longueur du troisième côté $[${P}${R}]$.`,
hint2: `Un triangle isocèle en $${P}$ a deux côtés de même longueur : ceux qui partent du sommet principal $${P}$. Le périmètre est la somme des longueurs des côtés.`,
solution: `**Étape 1 :** isocèle en $${P}$ : $${P}${R} = ${P}${Q} = ${x}$ cm.\n**Étape 2 :** périmètre $= ${x} + ${x} + ${b} = ${2 * x + b}$ cm.\n**Conclusion :** le périmètre de $${P}${Q}${R}$ est $${2 * x + b}$ cm.`,
skill: 'Calculer',
_v: { k: '6G4.isoper', x, b }
});
});
G._6X_origWeight('6G4', 2, 3);
G._6X_add('6G4', 2, function () {
const [P, Q, R] = this._6E_pts(3);
const c = Math.random() < 0.6 ? this.randInt(2, 30) : this.randInt(11, 99) / 10;
const per = Math.round(3 * c * 10) / 10;
return this._6E_q('6G4', 2, {
title: 'Triangle équilatéral : côté à partir du périmètre',
statement: `Le triangle $${P}${Q}${R}$ est équilatéral et son périmètre mesure $${this._6tex(per)}$ cm. **Quelle est la longueur d'un côté, en cm ?**`,
type: 'exact', answer: this._6ans(c), placeholder: 'Ex : 4,5',
hint1: 'Le périmètre est partagé en parts égales : combien de côtés a le triangle ?',
hint2: 'Un triangle équilatéral a ses trois côtés de même longueur.',
solution: `**Étape 1 :** les trois côtés ont la même longueur $c$, donc $3 \\times c = ${this._6tex(per)}$.\n**Étape 2 :** $c = ${this._6tex(per)} \\div 3 = ${this._6tex(c)}$.\n**Conclusion :** chaque côté mesure $${this._6tex(c)}$ cm.`,
skill: 'Calculer',
_v: { k: '6G4.equicote', per }
});
});
G._6X_add('6G4', 2, function () {
const [P, Q, R] = this._6E_pts(3);
let s;
do { s = [this.randInt(3, 9), this.randInt(3, 9), this.randInt(3, 9)]; } while (new Set(s).size < 3 || Math.max(...s) >= sum(s) - Math.max(...s));
const [ab, ac, bc] = s;
const arc = (c, r) => `un arc de cercle de centre $${c}$ et de rayon $${r}$ cm`;
const correct = arc(P, ac);
return this._6E_mcq('6G4', 2, {
title: 'Construire un triangle connaissant ses trois côtés',
statement: `On veut construire le triangle $${P}${Q}${R}$ tel que $${P}${Q} = ${ab}$ cm, $${P}${R} = ${ac}$ cm et $${Q}${R} = ${bc}$ cm. On a déjà tracé le segment $[${P}${Q}]$. Pour placer le point $${R}$, on trace deux arcs de cercle au compas. **Lequel des arcs suivants faut-il tracer ?**`,
hint1: `Le point $${R}$ doit être à $${ac}$ cm de $${P}$ et à $${bc}$ cm de $${Q}$.`,
hint2: 'Les points situés à une distance $r$ d’un point $O$ sont sur le cercle de centre $O$ et de rayon $r$.',
solution: `**Étape 1 :** $${P}${R} = ${ac}$ cm : $${R}$ est sur le cercle de centre $${P}$ et de rayon $${ac}$ cm.\n**Étape 2 :** $${Q}${R} = ${bc}$ cm : $${R}$ est aussi sur le cercle de centre $${Q}$ et de rayon $${bc}$ cm.\n**Conclusion :** parmi les propositions, il faut tracer **${correct}** ; $${R}$ est un point d'intersection des deux arcs.`,
skill: 'Représenter',
_v: { k: '6G4.compas', P, Q, ab, ac, bc }
}, correct, [arc(P, bc), arc(Q, ac), arc(P, ab)]);
});
G._6X_origWeight('6G4', 3, 3);
G._6X_add('6G4', 3, function () {
const [P, Q, R] = this._6E_pts(3);
const k = this.randChoice([2, 3, 4]);
let x; do { x = this.randInt(10, 40); } while ((k + 1) * x >= 170);
const c = 180 - (k + 1) * x;
return this._6E_q('6G4', 3, {
title: 'Angles liés par une relation',
statement: `Dans le triangle $${P}${Q}${R}$, $\\widehat{${P}} = ${x}^\\circ$ et l'angle $\\widehat{${Q}}$ mesure ${['', '', 'le double', 'le triple', 'le quadruple'][k]} de l'angle $\\widehat{${P}}$. **Calcule la mesure de l'angle $\\widehat{${R}}$, en degrés.**`,
type: 'exact', answer: String(c), placeholder: 'Ex : 70',
hint1: `Calcule d'abord $\\widehat{${Q}}$, puis utilise les trois angles du triangle.`,
hint2: 'Dans un triangle, la somme des mesures des trois angles est égale à $180^\\circ$.',
solution: `**Étape 1 :** $\\widehat{${Q}} = ${k} \\times ${x}^\\circ = ${k * x}^\\circ$.\n**Étape 2 :** $\\widehat{${P}} + \\widehat{${Q}} = ${x}^\\circ + ${k * x}^\\circ = ${(k + 1) * x}^\\circ$.\n**Étape 3 :** $\\widehat{${R}} = 180^\\circ - ${(k + 1) * x}^\\circ = ${c}^\\circ$.\n**Conclusion :** $\\widehat{${R}} = ${c}^\\circ$.`,
skill: 'Calculer',
_v: { k: '6G4.relation', x, m: k }
});
});
G._6X_add('6G4', 3, function () {
const [P, Q, R] = this._6E_pts(3);
let a, b;
do { a = this.randInt(3, 12); b = this.randInt(2, 12); } while (a === b || Math.abs(a - b) < 2);
const lo = Math.abs(a - b), hi = a + b;
const good = this.randInt(lo + 1, hi - 1);
const bads = this.shuffle([hi, hi + this.randInt(1, 4), lo, Math.max(1, lo - 1)].filter((v, i, arr) => arr.indexOf(v) === i && (v <= lo || v >= hi)));
const f = v => `$${v}$ cm`;
return this._6E_mcq('6G4', 3, {
title: 'Inégalité triangulaire : longueur possible',
statement: `On veut construire un triangle $${P}${Q}${R}$ (non aplati) avec $${P}${Q} = ${a}$ cm et $${Q}${R} = ${b}$ cm. **Parmi ces longueurs, laquelle peut être celle de $[${P}${R}]$ ?**`,
hint1: 'Pour chaque proposition, compare la plus grande des trois longueurs à la somme des deux autres.',
hint2: 'Un triangle (non aplati) est constructible lorsque la plus grande longueur est strictement inférieure à la somme des deux autres.',
solution: `On teste chaque proposition :\n${[good].concat(bads.slice(0, 3)).sort((u, v) => u - v).map(v => { const m = Math.max(a, b, v), r = a + b + v - m; return `• $${v}$ cm : plus grande longueur $${m}$, somme des deux autres $${r}$ : ${m < r ? `$${m} < ${r}$, **constructible**` : m === r ? `$${m} = ${r}$, triangle aplati` : `$${m} > ${r}$, impossible`}.`; }).join('\n')}\n**Conclusion :** $${P}${R}$ peut mesurer $${good}$ cm.`,
skill: 'Raisonner',
_v: { k: '6G4.ineg', a, b, good }
}, f(good), bads.map(f));
});
G._6X_add('6G4', 3, function () {
const [P, Q, R] = this._6E_pts(3);
const OPT = {
equi: 'équilatéral',
iso: 'isocèle, mais ni équilatéral ni rectangle',
rect: 'rectangle, mais pas isocèle',
rectiso: 'rectangle et isocèle',
quel: 'quelconque (ni isocèle ni rectangle)'
};
const kind = this.randChoice(['equi', 'iso', 'iso', 'rect', 'rectiso', 'quel']);
let a = 60, b = 60;
if (kind === 'rectiso') [a, b] = this.randChoice([[90, 45], [45, 90], [45, 45]]);
else if (kind === 'iso') {
let x; do { x = this.randInt(20, 85); } while (x === 45 || x === 60);
[a, b] = this.randChoice([[x, x], [x, 180 - 2 * x], [180 - 2 * x, x]]);
} else if (kind === 'rect') {
let x; do { x = this.randInt(10, 80); } while (x === 45);
[a, b] = this.randChoice([[90, x], [x, 90], [x, 90 - x]]);
} else if (kind === 'quel') {
let c;
do { a = this.randInt(20, 110); b = this.randInt(20, 110); c = 180 - a - b; }
while (c < 15 || a === b || a === c || b === c || a === 90 || b === 90 || c === 90);
}
const c = 180 - a - b;
const reason = {
equi: 'les trois angles ont la même mesure, donc, d\'après la réciproque, les trois côtés ont la même longueur',
iso: 'deux angles, et deux seulement, ont la même mesure, et aucun ne mesure $90^\\circ$',
rect: 'un angle mesure $90^\\circ$ et les trois mesures sont différentes',
rectiso: 'un angle mesure $90^\\circ$ et les deux autres ont la même mesure',
quel: 'les trois mesures sont différentes et aucune ne vaut $90^\\circ$'
}[kind];
const others = Object.keys(OPT).filter(k => k !== kind).map(k => OPT[k]);
return this._6E_mcq('6G4', 3, {
title: 'Nature d’un triangle d’après ses angles',
statement: `Dans le triangle $${P}${Q}${R}$, on a $\\widehat{${P}} = ${a}^\\circ$ et $\\widehat{${Q}} = ${b}^\\circ$.\n**Quelle est la nature de ce triangle ?**`,
hint1: `Calcule d'abord la mesure du troisième angle, puis compare les trois mesures.`,
hint2: `Ici, $\\widehat{${R}} = 180^\\circ - ${a}^\\circ - ${b}^\\circ$. Regarde ensuite si des mesures sont égales (des angles égaux correspondent à des côtés égaux) et si l'une d'elles vaut $90^\\circ$.`,
solution: `**Étape 1 :** la somme des angles vaut $180^\\circ$, donc $\\widehat{${R}} = 180^\\circ - ${a}^\\circ - ${b}^\\circ = ${c}^\\circ$.\n**Étape 2 :** les angles mesurent $${a}^\\circ$, $${b}^\\circ$ et $${c}^\\circ$ : ${reason}.\n**Conclusion :** ce triangle est **${OPT[kind]}**.`,
skill: 'Raisonner',
_v: { k: '6G4.natangles', a, b }
}, OPT[kind], this.shuffle(others));
});
G._6X_origWeight('6G4', 4, 3);
G._6X_add('6G4', 4, function () {
const [P, Q, R] = this._6E_pts(3);
const k = this.randChoice([1, 2, 3, 4, 7, 8, 10, 13]);
const base = 180 / (k + 2);
return this._6E_q('6G4', 4, {
title: 'Triangle isocèle : angle au sommet et angles à la base',
statement: `Le triangle $${P}${Q}${R}$ est isocèle en $${P}$. L'angle au sommet principal $\\widehat{${P}}$ mesure ${k === 1 ? "autant qu'un" : `$${k}$ fois un`} angle à la base. **Calcule la mesure de l'angle $\\widehat{${Q}}$, en degrés.**`,
type: 'exact', answer: String(base), placeholder: 'Ex : 36',
hint1: 'Dis-toi qu\'un angle à la base est une « part ». Combien de parts font les trois angles réunis ?',
hint2: 'Dans un triangle isocèle, les deux angles à la base ont la même mesure ; la somme des trois angles d’un triangle vaut $180^\\circ$.',
solution: `**Étape 1 :** isocèle en $${P}$ : $\\widehat{${Q}}$ et $\\widehat{${R}}$ ont la même mesure, une part chacun. $\\widehat{${P}}$ vaut $${k}$ ${k === 1 ? 'part' : 'parts'}.\n**Étape 2 :** en tout, il y a $1 + 1 + ${k} = ${k + 2}$ parts, et la somme des angles vaut $180^\\circ$.\n**Étape 3 :** une part vaut $180^\\circ \\div ${k + 2} = ${base}^\\circ$.\n**Conclusion :** $\\widehat{${Q}} = ${base}^\\circ$ (et $\\widehat{${P}} = ${k * base}^\\circ$ ; vérification : $${base} + ${base} + ${k * base} = 180$).`,
skill: 'Chercher',
_v: { k: '6G4.isorel', m: k }
});
});
G._6X_add('6G4', 4, function () {
const [P, Q, R] = this._6E_pts(3);
let a, b; do { a = this.randInt(3, 15); b = this.randInt(2, 12); } while (a === b);
const ask = this.randChoice(['max', 'min', 'count']);
const lo = Math.abs(a - b) + 1, hi = a + b - 1;
const ans = ask === 'max' ? hi : ask === 'min' ? lo : hi - lo + 1;
const qtxt = ask === 'max' ? 'Quelle est la plus grande valeur possible de $' + P + R + '$, en cm ?' : ask === 'min' ? 'Quelle est la plus petite valeur possible de $' + P + R + '$, en cm ?' : 'Combien de valeurs entières sont possibles pour $' + P + R + '$ ?';
return this._6E_q('6G4', 4, {
title: 'Longueurs entières possibles d’un côté',
statement: `On veut construire un triangle $${P}${Q}${R}$ non aplati tel que $${P}${Q} = ${a}$ cm, $${Q}${R} = ${b}$ cm et dont le côté $[${P}${R}]$ mesure un **nombre entier** de centimètres. **${qtxt}**`,
type: 'exact', answer: String(ans), placeholder: 'Ex : 9',
hint1: `Teste des valeurs de $${P}${R}$ : il faut qu'aucune longueur ne soit trop grande par rapport aux deux autres.`,
hint2: 'Un triangle non aplati existe lorsque chaque longueur est strictement inférieure à la somme des deux autres.',
solution: `**Étape 1 :** $${P}${R}$ doit être plus petit que $${a} + ${b} = ${a + b}$. Au plus : $${hi}$ cm.\n**Étape 2 :** le plus grand des deux côtés connus doit être plus petit que la somme des deux autres : $${Math.max(a, b)} < ${Math.min(a, b)} + ${P}${R}$. $${P}${R}$ est donc plus grand que $${Math.abs(a - b)}$. Au moins : $${lo}$ cm.\n**Étape 3 :** les valeurs possibles vont de $${lo}$ à $${hi}$${ask === 'count' ? ` : il y en a $${hi} - ${lo} + 1 = ${hi - lo + 1}$` : ''}.\n**Conclusion :** ${ask === 'max' ? `la plus grande valeur est **${hi}** cm` : ask === 'min' ? `la plus petite valeur est **${lo}** cm` : `il y a **${hi - lo + 1}** valeurs possibles`}.`,
skill: 'Raisonner',
_v: { k: '6G4.entiers', a, b, ask }
});
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const SOURCES = {
'crpe-09': ['6G3', '6G4', '5G3', '4G2', 'G0', 'G1', 'G2', 'G2bis', 'G7', '4G1']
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
const net = (x) => +Number(x).toFixed(8);
const nb = (x) => { const [e, d] = String(net(Math.abs(x))).split('.'); return (x < 0 ? '-' : '') + G.formatThousands(+e) + (d ? `{,}${d}` : ''); };
const rep = (x) => String(net(x)).replace('.', ',');
const fig = (x) => rep(x).replace('-', '−');
const par = (n) => (n < 0 ? `(${nb(n)})` : nb(n));
const frac = (a, b) => r`\dfrac{${a}}{${b}}`;
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])(tier) : null);
const C = { t: 'var(--text-main, #0f172a)', m: 'var(--text-muted, #64748b)', b: 'var(--fig-bleu, #2563eb)', r: 'var(--fig-rouge, #dc2626)', v: 'var(--fig-vert, #047857)', o: 'var(--fig-orange, #b45309)' };
const f1 = (x) => +x.toFixed(1);
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round">${body}</g></svg>\n\n`;
const ln = (x1, y1, x2, y2, c = C.t, w = 1.8, dash = '') => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const tx = (x, y, s, c = C.t, a = 'middle', z = 14) => `<text x="${f1(x)}" y="${f1(y)}" fill="${c}" text-anchor="${a}" font-size="${z}" font-weight="700">${s}</text>`;
const po = (pts, c = C.t, fill = 'none', op = 0.15, w = 1.8) => `<polygon points="${pts.map((p) => p.map(f1).join(',')).join(' ')}" fill="${fill}" fill-opacity="${op}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
const arc = (S, A, B, R, c, lab, k = 1.75) => {
const u = Math.atan2(A[1] - S[1], A[0] - S[0]); let d = Math.atan2(B[1] - S[1], B[0] - S[0]) - u; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
const p = (t, q) => [S[0] + q * Math.cos(t), S[1] + q * Math.sin(t)], a = p(u, R), b = p(u + d, R), m = p(u + d / 2, R * k);
return `<path d="M ${f1(a[0])} ${f1(a[1])} A ${R} ${R} 0 0 ${d > 0 ? 1 : 0} ${f1(b[0])} ${f1(b[1])}" fill="none" stroke="${c}" stroke-width="1.8"/>` + tx(m[0], m[1] + 5, lab, c, 'middle', 13);
};
const droit = (S, A, B, k = 10) => { const u = (P) => { const n = Math.hypot(P[0] - S[0], P[1] - S[1]); return [(P[0] - S[0]) / n * k, (P[1] - S[1]) / n * k]; }, a = u(A), b = u(B); return `<polyline points="${[[S[0] + a[0], S[1] + a[1]], [S[0] + a[0] + b[0], S[1] + a[1] + b[1]], [S[0] + b[0], S[1] + b[1]]].map((p) => p.map(f1).join(',')).join(' ')}" fill="none" stroke="${C.r}" stroke-width="1.5"/>`; };
const analyser = (sujets) => G._crpeAnalyser(sujets);
const prevoir = (sujets) => G._crpePrevoir(sujets);
const juger = (banque, tier) => G._crpeJuger(banque, tier);
const ordonner = (o) => G._crpeOrdonner(o);
const TRI = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [15, 20, 25], [10, 24, 26], [20, 21, 29], [18, 24, 30], [16, 30, 34]];
const ELEVE_09 = [
{
consigne: 'On donne les deux côtés de l\'angle droit d\'un triangle rectangle, en centimètres. On demande la longueur de l\'hypoténuse.', texte: true, tirer: () => pick(TRI), montre: ([a, b]) => r`côtés de $${a}$ cm et $${b}$ cm`,
juste: { f: ([, , c]) => c, t: 'On additionne les carrés des deux côtés, puis on prend la racine carrée du résultat.' },
regles: [
{ t: 'Il additionne les deux côtés.', f: ([a, b]) => a + b, o: r`Il pense que $\sqrt{a^2 + b^2} = a + b$. L'inégalité triangulaire montre que c'est impossible : l'hypoténuse est plus courte que ce trajet.` },
{ t: 'Il additionne les carrés et oublie la racine carrée.', f: ([a, b]) => a * a + b * b, o: 'Il donne l\'aire du carré construit sur l\'hypoténuse. Un dessin à l\'échelle montre que la longueur est bien trop grande.' },
{ t: 'Il double chaque côté au lieu de l\'élever au carré, puis additionne.', f: ([a, b]) => 2 * a + 2 * b, o: 'Il lit l\'exposant 2 comme une multiplication par 2. On revient à l\'aire d\'un carré.' },
{ t: 'Il multiplie les deux côtés.', f: ([a, b]) => a * b, o: 'Il calcule l\'aire d\'un rectangle. On lui demande ce que représente chaque nombre : une longueur ou une aire ?' }
], piste: r`Calculez $a + b$, $a \times b$ et $a^2 + b^2$ pour chaque triangle.`
},
{
consigne: r`Dans un triangle $ABC$, $M$ est un point de $[AB]$, $N$ un point de $[AC]$, et les droites $(MN)$ et $(BC)$ sont parallèles. On demande la longueur $BC$, en centimètres.`, texte: true, tirer: () => [rnd(2, 9), rnd(2, 14), rnd(2, 12)], valide: ([a, b]) => a !== b, montre: ([a, b, m]) => r`$AM = ${a}$, $MB = ${b}$, $MN = ${m}$`,
juste: { f: ([a, b, m]) => m * (a + b) / a, t: r`$AB = AM + MB$, puis $\frac{AM}{AB} = \frac{MN}{BC}$.` },
regles: [
{ t: r`Il utilise $MB$ à la place de $AB$ dans les quotients.`, f: ([a, b, m]) => m * b / a, o: r`Il prend les longueurs lues sur la figure. On lui fait repasser en deux couleurs les triangles $AMN$ et $ABC$ : leurs côtés partent tous deux de $A$.` },
{ t: r`Il ajoute $MB$ à $MN$.`, f: ([, b, m]) => m + b, o: 'C\'est le modèle additif : « j\'ajoute la même longueur partout ». Un agrandissement multiplie les longueurs, il n\'ajoute pas.' },
{ t: r`Il multiplie $MN$ par $AB$ et oublie de diviser par $AM$.`, f: ([a, b, m]) => m * (a + b), o: 'Il n\'écrit pas l\'égalité des quotients. On lui fait calculer le coefficient d\'agrandissement avant toute chose.' },
{ t: r`Il pense que $MN$ est la moitié de $BC$.`, f: ([, , m]) => 2 * m, o: 'Il applique le théorème des milieux sans vérifier son hypothèse : ici, M n\'est pas le milieu.' }
], piste: r`Faites un croquis et écrivez la longueur $AB$.`
}
];
const AFFIRM_09 = {
titre: 'Triangles : juger des affirmations', sujet: 'On ne considère que des triangles non aplatis.', indice2: 'Dessinez un triangle très pointu, un triangle rectangle et un triangle équilatéral.',
vrais: [
[r`Un triangle ne peut pas avoir deux angles obtus.`, r`Leur somme dépasserait déjà $180°$.`],
[r`Un triangle isocèle qui a un angle de $60°$ est toujours équilatéral.`, r`Si c'est l'angle au sommet, les deux autres valent $(180 - 60) \div 2 = 60$. Si c'est un angle à la base, l'autre aussi, et le troisième vaut $60°$.`],
[r`Dans un triangle rectangle, les deux angles aigus ont pour somme $90°$.`, r`$180 - 90 = 90$.`],
[r`Dans un triangle rectangle, l'hypoténuse est le côté le plus long.`, r`Son carré est la somme des carrés des deux autres côtés : il est plus grand que chacun d'eux.`],
[r`Dans un triangle rectangle, le milieu de l'hypoténuse est à égale distance des trois sommets.`, r`C'est le centre du cercle circonscrit.`],
[r`La droite qui passe par les milieux de deux côtés d'un triangle est parallèle au troisième côté.`, r`C'est le théorème des milieux, un cas particulier de la réciproque de Thalès.`]
],
faux: [
[r`Il existe un triangle dont les côtés mesurent $3$ cm, $4$ cm et $8$ cm.`, r`$3 + 4 = 7 < 8$ : l'inégalité triangulaire n'est pas vérifiée.`],
[r`Deux triangles qui ont les mêmes angles sont toujours superposables.`, r`Contre-exemple : deux triangles équilatéraux de côtés $2$ cm et $5$ cm. Ils sont seulement semblables.`],
[r`Un triangle ne peut pas être à la fois rectangle et isocèle.`, r`Contre-exemple : la moitié d'un carré coupé selon une diagonale.`],
[r`Pour prouver qu'un triangle est rectangle, il suffit de le vérifier avec une équerre.`, r`Une mesure n'est jamais exacte. On utilise la réciproque du théorème de Pythagore, ou les angles.`],
[r`Le triangle de côtés $6$, $7$ et $9$ est rectangle.`, r`$9^2 = 81$, mais $6^2 + 7^2 = 85$. D'après la contraposée du théorème de Pythagore, il n'est pas rectangle.`],
[r`Si l'on double tous les côtés d'un triangle, ses angles doublent.`, r`Les angles ne changent pas dans un agrandissement.`]
]
};
const PREUVES_09 = [
() => ({
titre: 'Ordonner une preuve : somme des angles d\'un triangle', sujet: r`$ABC$ est un triangle. On veut démontrer que la somme de ses trois angles vaut $180°$.`,
etapes: [
r`On trace la droite $(d)$ parallèle à $(BC)$ qui passe par $A$.`,
r`Cette parallèle forme avec les droites $(AB)$ et $(AC)$ deux couples d'angles alternes-internes.`,
r`Les droites étant parallèles, les angles de chaque couple sont égaux : on retrouve en $A$ les angles $\widehat{ABC}$ et $\widehat{ACB}$.`,
r`Ces deux angles et l'angle $\widehat{BAC}$ sont côte à côte le long de $(d)$ : ils forment un angle plat.`,
r`Un angle plat mesure $180°$, donc $\widehat{ABC} + \widehat{BAC} + \widehat{ACB} = 180°$.`
],
retenir: r`Découper les trois coins et les accoler montre le résultat aux élèves. Seule cette démonstration le prouve pour tous les triangles.`
}),
() => {
const [am, ab, an, ac] = pick([[4, 10, 5, 12], [3, 8, 4, 11], [6, 9, 8, 13], [2, 5, 3, 8], [5, 7, 6, 9]]); return {
titre: 'Ordonner une rédaction : droites non parallèles', redaction: true, sujet: r`Dans le triangle $ABC$, $M$ est un point de $[AB]$ et $N$ un point de $[AC]$. On donne $AM = ${am}$, $AB = ${ab}$, $AN = ${an}$ et $AC = ${ac}$. On veut montrer que $(MN)$ et $(BC)$ ne sont pas parallèles.`,
etapes: [
r`On calcule séparément les deux quotients : $\frac{AM}{AB} = \frac{${am}}{${ab}}$ et $\frac{AN}{AC} = \frac{${an}}{${ac}}$.`,
r`Pour les comparer, on calcule les produits en croix : $${am} \times ${ac} = ${am * ac}$ et $${ab} \times ${an} = ${ab * an}$.`,
r`Ces deux produits sont différents, donc $\frac{AM}{AB} \neq \frac{AN}{AC}$.`,
r`Or, si les droites étaient parallèles, ces quotients seraient égaux, d'après le théorème de Thalès.`,
r`On conclut, par contraposée : $(MN)$ et $(BC)$ ne sont pas parallèles.`
],
retenir: r`Quotients différents : contraposée du théorème de Thalès. Quotients égaux : réciproque.` };
},
() => ({
titre: 'Ordonner une preuve : le théorème de Pythagore par les aires', sujet: r`On place, dans un carré de côté $a + b$, quatre triangles rectangles identiques de côtés $a$, $b$ et d'hypoténuse $c$, un dans chaque coin. On admet que la partie centrale est un carré de côté $c$. On veut démontrer que $a^2 + b^2 = c^2$.`,
etapes: [
r`Le grand carré a pour aire $(a + b)^2$.`,
r`On développe cette première expression : l'aire est $a^2 + 2ab + b^2$.`,
r`On calcule maintenant la même aire par découpage : quatre triangles et le carré central, soit $4 \times \frac{ab}{2} + c^2 = 2ab + c^2$.`,
r`Les deux calculs donnent la même aire : $a^2 + 2ab + b^2 = 2ab + c^2$.`,
r`On soustrait $2ab$ aux deux membres de cette égalité : $a^2 + b^2 = c^2$.`
],
retenir: r`Calculer la même aire de deux façons est une idée très féconde : elle sert aussi pour les identités remarquables.`
})
];
const tri = (b, c, w = 150, x0 = 70, y1 = 150) => { const T = (d) => Math.tan(d * Math.PI / 180), k = 1 / T(b) + 1 / T(c), h = w / k, z = h > 125 ? 125 / h : 1; return { B: [x0, y1], C: [x0 + w * z, y1], A: [x0 + h * z / T(b), y1 - h * z] }; };
const exterieur = (tier) => {
let a, b; if (tier === 1) { do { a = rnd(35, 95); b = rnd(35, 85); } while (a + b > 145 || a + b < 75); } else { b = rnd(36, 72); a = 180 - 2 * b; }
const c = 180 - a - b, { A, B, C: K } = tri(b, c), D = [K[0] + 75, K[1]], ext = a + b, som = tier === 1 ? 0 : rnd(0, 1);
const lab = tier === 1 ? [`${a}°`, `${b}°`, '?'] : som ? ['?', '', `${ext}°`] : [`${a}°`, '', '?'], res = tier === 1 ? ext : som ? a : ext;
const desc = tier === 1 ? `L’angle en A mesure ${a} degrés et l’angle en B ${b} degrés. On cherche l’angle ACD` : som ? `Les côtés AB et AC sont codés égaux. L’angle ACD mesure ${ext} degrés. On cherche l’angle en A` : `Les côtés AB et AC sont codés égaux. L’angle en A mesure ${a} degrés. On cherche l’angle ACD`;
const code = (P, Q) => { const m = [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2], n = Math.hypot(P[0] - Q[0], P[1] - Q[1]), u = [-(Q[1] - P[1]) / n * 6, (Q[0] - P[0]) / n * 6]; return ln(m[0] - u[0], m[1] - u[1], m[0] + u[0], m[1] + u[1], C.r, 2); };
const g = svg(330, 180, `Triangle ABC. Le point D est sur la demi-droite issue de B passant par C, au-delà de C. ${desc}.`, po([A, B, K], C.t, C.b, 0.1, 2) + ln(K[0], K[1], D[0], D[1], C.t, 2) + tx(A[0], A[1] - 8, 'A') + tx(B[0] - 9, B[1] + 15, 'B') + tx(K[0], K[1] + 19, 'C') + tx(D[0], D[1] + 19, 'D') + (lab[0] ? arc(A, B, K, 16, lab[0] === '?' ? C.r : C.b, lab[0], 2) : '') + (lab[1] ? arc(B, K, A, 20, C.b, lab[1], 1.85) : '') + arc(K, D, A, 17, lab[2] === '?' ? C.r : C.b, lab[2], 1.9) + (tier === 1 ? '' : code(A, B) + code(A, K)));
return exo({
title: tier === 1 ? 'Angle extérieur d\'un triangle' : 'Angle extérieur d\'un triangle isocèle', skill: 'Calculer un angle en plusieurs étapes', statement: `Les points $B$, $C$ et $D$ sont alignés.${tier === 1 ? '' : ' Le triangle $ABC$ est isocèle en $A$.'}${g}**Quelle est la mesure de l'angle ${som ? r`$\widehat{BAC}$` : r`$\widehat{ACD}$`}, en degrés ?**`, answer: String(res), placeholder: 'En degrés',
hint1: som ? r`Commencez par l'angle $\widehat{ACB}$ : il forme un angle plat avec $\widehat{ACD}$.` : r`Commencez par l'angle $\widehat{ACB}$ du triangle.`, hint2: tier === 1 ? r`La somme des angles d'un triangle vaut $180°$, et un angle plat mesure $180°$.` : 'Dans un triangle isocèle, les deux angles à la base sont égaux.',
solution: tier === 1 ? r`Dans le triangle : $\widehat{ACB} = 180 - ${a} - ${b} = ${c}°$. Les points $B$, $C$, $D$ sont alignés : $\widehat{ACD} = 180 - ${c} = ${ext}°$.

**À retenir.** L'angle extérieur est égal à la somme des deux angles opposés : $${a} + ${b} = ${ext}$.` : som ? r`Angle plat en $C$ : $\widehat{ACB} = 180 - ${ext} = ${c}°$. Le triangle est isocèle en $A$, donc $\widehat{ABC} = ${c}°$.

Somme des angles : $\widehat{BAC} = 180 - 2 \times ${c} = ${a}°$.` : r`Le triangle est isocèle en $A$ : $\widehat{ACB} = (180 - ${a}) \div 2 = ${c}°$.

Angle plat en $C$ : $\widehat{ACD} = 180 - ${c} = ${ext}°$.`
});
};
const carresCotes = () => {
let p, q; do { p = rnd(5, 60); q = rnd(5, 60); } while (p === q); const g = rnd(0, 1), S = p + q, v = g ? S : q, a = 34 + p * 0.25, b = 34 + q * 0.25, n = Math.hypot(a, b), k = 66 / n, x = 95, y = 112, A = [x, y - a * k * 1], B = [x + b * k, y], K = [x, y];
const dx = B[0] - A[0], dy = B[1] - A[1], c1 = [A, K, [K[0] - (K[1] - A[1]), K[1]], [A[0] - (K[1] - A[1]), A[1]]], c2 = [K, B, [B[0], B[1] + (B[0] - K[0])], [K[0], K[1] + (B[0] - K[0])]], c3 = [A, B, [B[0] + dy, B[1] - dx], [A[0] + dy, A[1] - dx]], mil = (P) => [P.reduce((s, t) => s + t[0], 0) / 4, P.reduce((s, t) => s + t[1], 0) / 4];
const lab = [`${p}`, g ? `${q}` : '?', g ? '?' : `${S}`], M = [c1, c2, c3].map(mil), pts = c1.concat(c2, c3), y0 = Math.min(...pts.map((t) => t[1])) - 6, D = (P) => P.map((t) => [t[0], t[1] - y0]);
return exo({
title: 'Les carrés construits sur les côtés', skill: 'Interpréter le théorème de Pythagore avec des aires', statement: `Sur les trois côtés d'un triangle rectangle, on a construit des carrés. Les nombres donnent leurs aires, en cm². La figure n'est pas à l'échelle.${svg(230, f1(Math.max(...pts.map((t) => t[1])) - y0 + 8), `Triangle rectangle et trois carrés construits sur ses côtés. Carrés des côtés de l’angle droit : aires ${lab[0]} et ${lab[1]}. Carré de l’hypoténuse : aire ${lab[2]}.`, po(D([A, B, K]), C.t, C.m, 0.2, 2) + po(D(c1), C.b, C.b, 0.14) + po(D(c2), C.v, C.v, 0.14) + po(D(c3), C.o, C.o, 0.14) + droit(...D([K, A, B]), 8) + M.map((m, i) => tx(m[0], m[1] - y0 + 5, lab[i], lab[i] === '?' ? C.r : [C.b, C.v, C.o][i], 'middle', 15)).join(''))}**Quelle est l'aire du carré marqué d'un point d'interrogation, en cm² ?**`,
answer: String(v), placeholder: 'En cm²', hint1: 'Repérez le carré construit sur l\'hypoténuse, en face de l\'angle droit.', hint2: 'L\'aire de ce carré est la somme des aires des deux autres.',
solution: g ? r`Le carré cherché est construit sur l'hypoténuse. D'après le théorème de Pythagore, son aire est la somme des deux autres : $${p} + ${q} = ${S}$ cm².

Il est inutile de calculer les côtés.` : r`Le carré de l'hypoténuse a pour aire $${S}$ cm². D'après le théorème de Pythagore, l'aire cherchée est $${S} - ${p} = ${q}$ cm².

Il est inutile de calculer les côtés.`
});
};
const aiguilles = (tier) => {
const h = tier === 1 ? rnd(1, 11, [6]) : rnd(1, 11), m = tier === 1 ? 0 : 10 * rnd(1, 5), d = Math.abs(30 * h - 5.5 * m), v = Math.min(d, 360 - d); if (v === 0) return aiguilles(tier);
return exo({
title: tier === 1 ? 'Angle des aiguilles à l\'heure pile' : 'Angle des aiguilles à une heure quelconque', skill: 'Raisonner sur une rotation régulière', statement: r`**Quel angle, en degrés, forment les deux aiguilles d'une horloge à $${h}$ h${m ? r` $${m}$` : ''} ?** *(le plus petit des deux angles)*`, answer: rep(v), placeholder: 'En degrés',
hint1: tier === 1 ? 'En combien de parties égales les heures partagent-elles le tour du cadran ?' : 'De combien de degrés chaque aiguille tourne-t-elle en une minute ?', hint2: tier === 1 ? r`Entre deux heures voisines, il y a $360 \div 12 = 30$ degrés.` : r`La grande aiguille tourne de $6°$ par minute, la petite de $0{,}5°$ par minute : elle n'est plus en face de l'heure.`,
solution: tier === 1 ? r`Les $12$ heures partagent le tour en angles de $360 \div 12 = 30$ degrés. À $${h}$ h, la grande aiguille est sur le $12$ et la petite sur le $${h}$.

${h <= 6 ? r`L'angle est $${h} \times 30 = ${v}$ degrés.` : r`Par le plus court chemin, il y a $12 - ${h} = ${12 - h}$ intervalle${h < 11 ? 's' : ''} : $${12 - h} \times 30 = ${v}$ degrés.`}` : r`On mesure les angles à partir du $12$, dans le sens des aiguilles.

Grande aiguille : $${m} \times 6 = ${6 * m}$ degrés. Petite aiguille : $${h} \times 30 + ${m} \times 0{,}5 = ${30 * h + m / 2}$ degrés.

L'écart est $${d}$ degrés${d > 180 ? r`. Le plus petit angle est $360 - ${d} = ${v}$ degrés` : ''}.

**Attention.** À $${h}$ h $${m}$, la petite aiguille a déjà dépassé le $${h}$ de $${m / 2}$ degrés.`
});
};
const troisiemeCote = () => {
let a, b; do { a = rnd(3, 14); b = rnd(3, 20); } while (a === b);
return exo({
title: 'Combien de triangles possibles ?', skill: 'Utiliser l\'inégalité triangulaire', statement: r`Deux côtés d'un triangle mesurent $${a}$ cm et $${b}$ cm. Le troisième côté est un nombre entier de centimètres. Le triangle n'est pas aplati.

**Combien y a-t-il de valeurs possibles pour ce troisième côté ?**`, answer: String(2 * Math.min(a, b) - 1), placeholder: 'Un entier',
hint1: 'Quelle est la plus grande valeur possible ? Et la plus petite ?', hint2: r`Le troisième côté est strictement compris entre $${Math.max(a, b)} - ${Math.min(a, b)}$ et $${a} + ${b}$.`,
solution: r`Notons $x$ le troisième côté. Il faut $x < ${a} + ${b} = ${a + b}$. Il faut aussi que le plus grand des deux autres soit plus petit que la somme du troisième et de l'autre : $${Math.max(a, b)} < x + ${Math.min(a, b)}$, donc $x > ${Math.abs(a - b)}$.

$x$ va de $${Math.abs(a - b) + 1}$ à $${a + b - 1}$ : il y a $${a + b - 1} - ${Math.abs(a - b) + 1} + 1 = ${2 * Math.min(a, b) - 1}$ valeurs.`
});
};
const parallelesOuNon = () => {
const eg = rnd(0, 1); let am, ab, an, ac;
if (eg) { const [p, q] = pick([[2, 3], [2, 5], [3, 4], [3, 5], [4, 7], [1, 3]]), u = pick([1.5, 2, 3, 4]), v = pick([1, 2.5, 5, 3.5].filter((x) => x !== u)); [am, ab, an, ac] = [p * u, q * u, p * v, q * v]; } else do { am = rnd(2, 8); const d = rnd(2, 6); ab = am + d; an = rnd(2, 9, [am]); ac = an + pick([d, d + 1, d - 1]); } while (am * ac === an * ab || ac <= an);
const z = Math.min(130 / ab, 135 / ac), A = [165, 20], u = [-0.62, 0.785], w = [0.62, 0.785], pt = (d, v) => [A[0] + d * z * v[0], A[1] + d * z * v[1]], M = pt(am, u), B = pt(ab, u), N = pt(an, w), K = pt(ac, w);
const g = svg(330, f1(Math.max(B[1], K[1]) + 26), `Triangle ABC, avec M sur le segment AB et N sur le segment AC. AM = ${fig(am)}, AB = ${fig(ab)}, AN = ${fig(an)}, AC = ${fig(ac)}.`, po([A, B, K], C.t, C.b, 0.1, 2) + ln(M[0], M[1], N[0], N[1], C.r, 2.2) + tx(A[0], 14, 'A') + tx(B[0] - 9, B[1] + 14, 'B') + tx(K[0] + 9, K[1] + 14, 'C') + tx(M[0] - 12, M[1] + 5, 'M') + tx(N[0] + 12, N[1] + 5, 'N'));
const Q = r`$\dfrac{AM}{AB}$ et $\dfrac{AN}{AC}$`, op = [
`Les quotients ${Q} sont ${eg ? 'égaux' : 'différents'}, donc $(MN)$ et $(BC)$ ${eg ? 'sont parallèles, d\'après la réciproque' : 'ne sont pas parallèles, d\'après la contraposée'} du théorème de Thalès.`,
`Les quotients ${Q} sont ${eg ? 'différents' : 'égaux'}, donc $(MN)$ et $(BC)$ ${eg ? 'ne sont pas parallèles, d\'après la contraposée' : 'sont parallèles, d\'après la réciproque'} du théorème de Thalès.`,
eg ? `Les quotients ${Q} sont égaux, donc $(MN)$ et $(BC)$ sont parallèles, d'après la contraposée du théorème de Thalès.` : `Les quotients ${Q} sont différents, donc $(MN)$ et $(BC)$ ne sont pas parallèles, d'après la réciproque du théorème de Thalès.`,
r`On ne peut pas conclure, car les longueurs $MN$ et $BC$ ne sont pas données.`
];
return qcm({
title: 'Parallèles ou non : choisir la justification', skill: 'Distinguer réciproque et contraposée de Thalès', statement: r`$M$ est un point de $[AB]$ et $N$ un point de $[AC]$. On donne $AM = ${nb(am)}$, $AB = ${nb(ab)}$, $AN = ${nb(an)}$ et $AC = ${nb(ac)}$, en centimètres. La figure n'est pas à l'échelle.${g}**Quelle justification est juste ?**`, options: op,
explanations: ['', r`Vérifiez la comparaison des quotients avec les produits en croix : $${nb(am)} \times ${nb(ac)}$ et $${nb(ab)} \times ${nb(an)}$.`,
eg ? r`La contraposée part de quotients différents et sert à prouver que des droites ne sont pas parallèles. Est-ce le cas ici ?` : r`La réciproque part de quotients égaux et sert à prouver que des droites sont parallèles. Est-ce le cas ici ?`,
r`Quelles longueurs interviennent dans $\dfrac{AM}{AB}$ et $\dfrac{AN}{AC}$ ? Elles sont toutes données dans l'énoncé.`],
hint1: 'Calculez séparément les deux quotients, sans supposer que les droites sont parallèles.', hint2: r`Comparez les produits en croix : $${nb(am)} \times ${nb(ac)}$ et $${nb(ab)} \times ${nb(an)}$.`,
solution: r`Produits en croix : $${nb(am)} \times ${nb(ac)} = ${nb(am * ac)}$ et $${nb(ab)} \times ${nb(an)} = ${nb(ab * an)}$. ${eg ? r`Ils sont égaux, donc $\dfrac{AM}{AB} = \dfrac{AN}{AC}$. Les points $A$, $M$, $B$ et $A$, $N$, $C$ sont alignés dans le même ordre : les droites sont parallèles, d'après la réciproque du théorème de Thalès.` : r`Ils sont différents, donc $\dfrac{AM}{AB} \neq \dfrac{AN}{AC}$. Si les droites étaient parallèles, ces quotients seraient égaux : elles ne le sont donc pas. C'est la contraposée du théorème de Thalès.`}

Les longueurs $MN$ et $BC$ ne sont pas nécessaires pour conclure.`
});
};
const riviere = () => {
let a, b, c, L; do { a = 5 * rnd(3, 16); b = rnd(3, 20); c = rnd(2, 24); L = a * c / b; } while (!Number.isInteger(L) || L < 12 || L > 160 || a <= b || c === b);
const P = { T: [70, 20], A: [70, 96], K: [200, 96], D: [282, 96], E: [282, 144] };
const g = svg(330, 166, `La rive est une droite horizontale. L’arbre T est sur l’autre rive, juste en face du point A : l’angle en A est droit. Sur la rive, on trouve dans l’ordre A, C et D. AC mesure ${a} m et CD ${b} m. Le point E est de l’autre côté de la rive, l’angle en D est droit, et DE mesure ${c} m. Les points T, C et E sont alignés.`,
`<rect x="10" y="26" width="310" height="64" fill="${C.b}" fill-opacity="0.12"/>` + ln(10, 96, 320, 96, C.t, 2) + ln(...P.T, ...P.A, C.r, 2, '5 4') + ln(...P.T, ...P.E, C.o, 1.6) + ln(...P.D, ...P.E, C.t, 2) + droit(P.A, P.T, P.K, 9) + droit(P.D, P.E, [330, 96], 7) + tx(58, 24, 'T') + tx(66, 114, 'A') + tx(202, 90, 'C', C.t, 'start') + tx(284, 90, 'D') + tx(294, 156, 'E') + tx(135, 114, `${a} m`, C.t, 'middle', 13) + tx(246, 90, `${b} m`, C.t, 'middle', 12) + tx(288, 126, `${c} m`, C.t, 'start', 12) + tx(60, 62, '?', C.r, 'end', 16));
return exo({
title: 'Mesurer la largeur d\'une rivière', skill: 'Modéliser par une configuration de Thalès', statement: `Pour mesurer la largeur d'une rivière sans la traverser, une classe vise un arbre $T$ situé en face, au bord de l'eau. Les élèves plantent des piquets comme sur la figure, qui n'est pas à l'échelle.${g}**Quelle est la largeur $AT$ de la rivière, en mètres ?**`, answer: String(L), placeholder: 'En mètres',
hint1: r`Que peut-on dire des droites $(AT)$ et $(DE)$ ? Pourquoi ?`, hint2: r`Dans la configuration en papillon de sommet $C$ : $\dfrac{CA}{CD} = \dfrac{CT}{CE} = \dfrac{AT}{DE}$.`,
solution: r`Les droites $(AT)$ et $(DE)$ sont perpendiculaires à la même droite $(AD)$ : elles sont parallèles. Les droites $(AD)$ et $(TE)$ se coupent en $C$.

D'après le théorème de Thalès, $\dfrac{AT}{DE} = \dfrac{CA}{CD}$, donc $AT = ${c} \times ${frac(a, b)} = ${L}$ m.`
});
};
const quadriPythagore = () => {
const [a, b, d, c, e] = pick([[3, 4, 5, 12, 13], [6, 8, 10, 24, 26], [9, 12, 15, 8, 17], [9, 12, 15, 20, 25], [9, 12, 15, 36, 39], [12, 16, 20, 21, 29], [12, 16, 20, 15, 25], [7, 24, 25, 60, 65], [15, 20, 25, 60, 65], [5, 12, 13, 84, 85], [16, 12, 20, 48, 52], [8, 6, 10, 24, 26]]);
const K = { B: [0, 0], A: [0, -a], C: [b, 0] }, u = [a / d, b / d], D0 = [K.C[0] + u[0] * c, K.C[1] - u[1] * c], pts = [K.A, K.B, K.C, D0], x0 = Math.min(...pts.map((p) => p[0])), y0 = Math.min(...pts.map((p) => p[1])), W = Math.max(...pts.map((p) => p[0])) - x0, H = Math.max(...pts.map((p) => p[1])) - y0, k = Math.min(230 / W, 170 / H), T = ([x, y]) => [48 + (x - x0) * k, 24 + (y - y0) * k], [A, B, E, D] = pts.map(T);
const m = (P, Q, t, dx, dy) => tx((P[0] + Q[0]) / 2 + dx, (P[1] + Q[1]) / 2 + dy, t, C.t, 'middle', 13), g = svg(320, f1(Math.max(B[1], E[1]) + 34), `Quadrilatère ABCD partagé par la diagonale AC. Le triangle ABC est rectangle en B, le triangle ACD est rectangle en C. AB = ${a}, BC = ${b}, CD = ${c}.`, po([A, B, E, D], C.t, C.v, 0.1, 2) + ln(...A, ...E, C.m, 1.6, '5 4') + droit(B, A, E, 9) + droit(E, A, D, 9) + tx(A[0] - 11, A[1] + 2, 'A') + tx(B[0] - 9, B[1] + 14, 'B') + tx(E[0] + 6, E[1] + 16, 'C') + tx(D[0] + 10, D[1] - 6, 'D') + m(A, B, a, -13, 5) + m(B, E, b, 0, 17) + m(E, D, c, 14, 10));
const aire = rnd(0, 1), v = aire ? a * b / 2 + d * c / 2 : a + b + c + e;
return exo({
title: aire ? 'Aire d\'un quadrilatère partagé en deux triangles' : 'Périmètre d\'un quadrilatère partagé en deux triangles', skill: 'Enchaîner deux raisonnements avec Pythagore', statement: r`Les longueurs sont en mètres. La figure n'est pas forcément à l'échelle.${g}**${aire ? 'Quelle est l\'aire du quadrilatère $ABCD$, en m² ?' : 'Quel est le périmètre du quadrilatère $ABCD$, en mètres ?'}**`, answer: rep(v), placeholder: aire ? 'En m²' : 'En mètres',
hint1: r`Calculez d'abord la diagonale $AC$.`, hint2: aire ? r`Dans le triangle $ACD$, rectangle en $C$, les côtés de l'angle droit sont $[AC]$ et $[CD]$.` : r`Il manque la longueur $AD$ : c'est l'hypoténuse du triangle $ACD$.`,
solution: r`Triangle $ABC$ rectangle en $B$ : $AC^2 = ${a}^2 + ${b}^2 = ${d * d}$, donc $AC = ${d}$ m.

${aire ? r`Aire de $ABC$ : $${frac(r`${a} \times ${b}`, 2)} = ${nb(a * b / 2)}$ m². Aire de $ACD$ : $${frac(r`${d} \times ${c}`, 2)} = ${nb(d * c / 2)}$ m².

Aire totale : $${nb(a * b / 2)} + ${nb(d * c / 2)} = ${nb(v)}$ m².` : r`Triangle $ACD$ rectangle en $C$ : $AD^2 = ${d}^2 + ${c}^2 = ${nb(e * e)}$, donc $AD = ${e}$ m.

Périmètre : $${a} + ${b} + ${c} + ${e} = ${v}$ m. La diagonale n'en fait pas partie.`}`
});
};
const tour = () => {
let al, d, h; do { al = rnd(20, 38); d = 5 * rnd(3, 16); h = d * Math.tan(al * Math.PI / 180) / (1 - Math.tan(al * Math.PI / 180)); } while (Math.abs(h % 1 - 0.5) < 0.06 || h > 120 || h < 8);
const t = Math.tan(al * Math.PI / 180), H = 110, X = 296, B = [X - H, 130], A = [X - H / t < 18 ? 18 : X - H / t, 130], S = [X, 20], P = [X, 130], v = Math.round(h);
return exo({
title: 'Hauteur d\'une tour vue sous deux angles', skill: 'Mettre en équation un problème de trigonométrie', statement: `Depuis le point $A$, on voit le sommet $S$ d'une tour sous un angle de $${al}°$. On avance de $${d}$ m vers la tour, jusqu'au point $B$ : on le voit alors sous un angle de $45°$. La figure n'est pas à l'échelle.${svg(330, 158, `Tour verticale PS, avec P à son pied. Les points A, B et P sont alignés sur le sol. L’angle PAS mesure ${al} degrés, l’angle PBS mesure 45 degrés, et AB mesure ${d} m.`, ln(8, 130, 320, 130, C.m) + ln(...P, ...S, C.r, 3) + ln(...A, ...S, C.b) + ln(...B, ...S, C.b) + droit(P, S, A, 9) + arc(A, P, S, 26, C.b, `${al}°`, 1.7) + arc(B, P, S, 20, C.b, '45°', 1.8) + tx(A[0], 148, 'A') + tx(B[0], 148, 'B') + tx(P[0], 148, 'P') + tx(S[0] + 11, 22, 'S') + tx((A[0] + B[0]) / 2, 148, `${d} m`, C.t, 'middle', 13))}**Quelle est la hauteur de la tour, arrondie au mètre ?**`,
answer: String(v), placeholder: 'En mètres, arrondie à l\'unité', hint1: r`Que peut-on dire du triangle $PBS$ ? Comparez $PB$ et $PS$.`, hint2: r`Notez $h$ la hauteur. Alors $PA = ${d} + h$, et $\tan(${al}°) = \dfrac{h}{${d} + h}$.`,
solution: r`Le triangle $PBS$ est rectangle en $P$ avec un angle de $45°$ : il est isocèle, donc $PB = PS = h$.

Dans le triangle $PAS$, rectangle en $P$ : $\tan(${al}°) = \dfrac{h}{${d} + h}$, donc $h = (${d} + h)\tan(${al}°)$.

On isole $h$ : $h(1 - \tan(${al}°)) = ${d}\tan(${al}°)$, donc $h = \dfrac{${d}\tan(${al}°)}{1 - \tan(${al}°)} \approx ${v}$ m.`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_crpe-09'(tier) {
return tire(tier, {
1: [exterieur, carresCotes, aiguilles], 2: [exterieur, troisiemeCote, () => prevoir(ELEVE_09)],
3: [parallelesOuNon, aiguilles, () => analyser(ELEVE_09), () => juger(AFFIRM_09, 3), () => ordonner(pick(PREUVES_09)())], 4: [riviere, quadriPythagore, tour, () => juger(AFFIRM_09, 4), () => ordonner(pick(PREUVES_09)())]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["crpe-09"] = "af9d8d";
