// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/N1.js, js/familles/N2.js, js/familles/N2bis.js, js/familles/N3.js, js/familles/N4.js, js/familles/N5.js, js/familles/G0.js, js/familles/G1.js, js/familles/G2.js, js/familles/G2bis.js, js/familles/G3.js, js/familles/G4.js, js/familles/G5.js, js/familles/G6.js, js/familles/G7.js, js/familles/Org1.js, js/familles/Org2.js, js/familles/Org3.js, js/familles/Org4.js, js/familles/Algo.js, js/familles/3T1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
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
_h3b_rtFig(R, X, Y, lRX, lRY, lXY, unk) {
const st = v => (v === null || v === undefined ? null : String(v).replace(/ cm$/, ''));
lRX = st(lRX); lRY = st(lRY); lXY = st(lXY);
return this.buildRightTriangleSvg({
name: R + X + Y, right: R, hyp: X + Y, s1: R + X, s2: R + Y,
lenS1: lRX, lenS2: lRY, lenHyp: lXY, unknown: unk, orientation: this.randInt(0, 3)
});
},
_h3b_thRatio() {
const [p, q] = this.randChoice([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [3, 8], [5, 8], [3, 10], [7, 10]]);
return { p, q };
}
});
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
const fr = G.atelier.fr;
const frac = G.atelier.frac;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const ordre = G.atelier.ordre;
const C = G.atelierFigures.C;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const polygone = G.atelierFigures.polygone;
const cercle = G.atelierFigures.cercle;
const point = G.atelierFigures.point;
const vers = G.atelierFigures.vers;
const nom = G.atelierFigures.nom;
const cote = G.atelierFigures.cote;
const droit = G.atelierFigures.droit;
const angle = G.atelierFigures.angle;
const fig = G.atelierFigures.fig;
const triangle = G.atelierFigures.triangle;
const RD = Math.PI / 180, net = (x, e = 0.05) => Math.abs(x % 1 - 0.5) > e;
const OUTIL = { P: 'Le théorème de Pythagore', RP: 'La réciproque du théorème de Pythagore', T: 'Le théorème de Thalès', RT: 'La réciproque du théorème de Thalès', TR: 'La trigonométrie (cosinus, sinus ou tangente)' };
const CLES = Object.keys(OUTIL), cle = (t) => CLES.find((k) => OUTIL[k] === t), bas = (s) => s[0].toLowerCase() + s.slice(1), court = (k) => bas(OUTIL[k]).replace(/ \(.*/, '');
const NOMS = ['ABC', 'DEF', 'EFG', 'IJK', 'KLM', 'RST', 'UVW', 'PQR'];
const TRIPLETS = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20]];
const trait = (A, B, o) => L(A[0], A[1], B[0], B[1], o), entre = (A, B, t) => [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t];
const BLEU = { c: C.bleu, w: 3 }, ROUGE = { c: C.rouge, w: 3 }, INC = { c: C.rouge, t: 16 };
const rectangle = (n, b, h, c, o = {}) => { const x = pick([1, -1]), y = pick([1, -1]); return triangle({ [n[0]]: [0, 0], [n[1]]: [b * x, 0], [n[2]]: [0, h * y] }, Object.assign({ cotes: c, droit: n[0], l: 200, h: 130 }, o)); };
const papillon = (n, r, c, dit) => {
const g = 1 / Math.max(1, r), k = r * g, O = [82, 100 * g], P = { O, [n[0]]: [82 - 82 * g, 0], [n[1]]: [82 + 98 * g, 0], [n[2]]: [82 + 82 * k, 100 * (g + k)], [n[3]]: [82 - 98 * k, 100 * (g + k)] };
const autre = { [n[0]]: n[1], [n[1]]: n[0], [n[2]]: n[3], [n[3]]: n[2] };
let s = trait(P[n[0]], P[n[2]]) + trait(P[n[1]], P[n[3]]) + trait(P[n[0]], P[n[1]], BLEU) + trait(P[n[2]], P[n[3]], BLEU);
for (const [x, t] of Object.entries(c)) s += cote(P[x[0]], P[x[1]], t, x[0] === 'O' ? P[autre[x[1]]] : O, t === '?' ? INC : {});
n.forEach((x, i) => { s += T(P[x][0] + (i % 3 ? 12 : -12), P[x][1] + 5, x, { g: 700 }); });
return fig(`${dit} ${Object.entries(c).map(([x, t]) => `${x} : ${t}`).join(', ')}.`, s + T(O[0], O[1] + 22, 'O', { g: 700, h: 1 }));
};
const EMBOITES = [[78, 0], [14, 68], [142, 68], [46, 34], [110, 34]];
const CROQUIS = {
P(P) {
const A = P(28, 68), B = P(128, 68), D = P(28, 8), h = rnd(0, 1);
return [trait(A, B, BLEU) + trait(B, D, h ? ROUGE : BLEU) + trait(A, D, h ? BLEU : ROUGE) + droit(A, B, D, { c: C.bleu }) + (h ? cote(B, D, '?', A, INC) : cote(A, D, '?', B, INC)), 'triangle rectangle, deux côtés connus, on cherche le troisième'];
},
TR(P) {
const A = P(28, 68), B = P(128, 68), D = P(28, 8);
return rnd(0, 1) ? [trait(B, D) + trait(A, B, BLEU) + trait(A, D, ROUGE) + droit(A, B, D, { c: C.bleu }) + angle(B, A, D, '', { c: C.bleu, r: 30 }) + cote(A, D, '?', B, INC), 'triangle rectangle, un côté et un angle aigu connus, on cherche un autre côté']
: [trait(A, D) + trait(A, B, BLEU) + trait(B, D, BLEU) + droit(A, B, D, { c: C.bleu }) + angle(B, A, D, '?', { r: 30 }), 'triangle rectangle, deux côtés connus, on cherche un angle aigu'];
},
T(P) {
const e = rnd(0, 1), [S, U, V, M, N, q, p] = (e ? [...EMBOITES, [78, 29], [78, 57]] : [[78, 26], [28, 68], [128, 68], [104, 4], [52, 4], [78, 62], [42, 41]]).map((x) => P(...x));
return [trait(V, e ? S : N) + trait(U, e ? S : M, BLEU) + trait(U, V, e ? BLEU : ROUGE) + trait(M, N, e ? ROUGE : BLEU) + [S, U, M].map((x) => point(x, C.bleu)).join('') + T(...p, '//', { c: C.bleu, g: 700 }) + T(...q, '?', INC), 'deux droites parallèles données, trois longueurs connues, on cherche la quatrième'];
},
RP(P) { const A = P(58, 6), B = P(14, 68), D = P(142, 68); return [trait(B, D, BLEU) + trait(A, B, BLEU) + trait(A, D, BLEU) + droit(A, B, D) + T(A[0], A[1] + 36, '?', INC), 'triangle dont on connaît les trois côtés, on se demande si un angle est droit']; },
RT(P) {
const [S, U, V, M, N, p] = [...EMBOITES, [78, 57]].map((x) => P(...x));
return [trait(S, U, BLEU) + trait(S, V, BLEU) + trait(U, V, ROUGE) + trait(M, N, ROUGE) + [S, U, V, M, N].map((x) => point(x, C.bleu)).join('') + T(...p, '// ?', { c: C.rouge, g: 700 }), 'deux sécantes, quatre longueurs connues, on se demande si deux droites sont parallèles'];
}
};
const BESOIN = {
P: 'Ce théorème a besoin d\'un angle droit donné et de deux côtés connus.', RP: 'Cette réciproque sert à prouver un angle droit, avec trois côtés connus.',
T: 'Ce théorème a besoin de deux droites parallèles données et de trois longueurs connues.', RT: 'Cette réciproque sert à prouver que des droites sont parallèles.',
TR: 'La trigonométrie relie un angle aigu et deux côtés d\'un triangle rectangle.'
};
const outilFaux = (w, r, a) => ({
P: r === 'RP' ? 'Ce théorème part d\'un angle droit connu. Ici, on ne sait pas si le triangle est rectangle : c\'est la question.' : r !== 'TR' ? 'Ce théorème relie les trois côtés d\'un même triangle rectangle. Relis plutôt ce que l\'énoncé dit des droites.' : a ? 'Ce théorème ne relie que des longueurs : il ne donne jamais un angle.' : 'Ce théorème demande deux côtés connus. Ici, une seule longueur est donnée, avec un angle.',
RP: r[0] === 'P' || r === 'TR' ? 'Cette réciproque sert à prouver un angle droit. Ici, il est déjà donné : cherche-le dans l\'énoncé.' : 'Cette réciproque sert à prouver qu\'un triangle est rectangle. Ici, la question porte sur autre chose.',
T: r === 'RT' ? 'Ce théorème part de droites parallèles connues. Ici, on ne sait pas si elles le sont : c\'est la question.' : 'Ce théorème demande deux droites parallèles coupées par deux sécantes : ce n\'est pas la figure de cet énoncé.',
RT: r === 'T' ? 'Cette réciproque sert à prouver que des droites sont parallèles. Ici, c\'est déjà donné.' : 'Cette réciproque sert à prouver que des droites sont parallèles. Ici, la question porte sur autre chose.',
TR: r === 'P' ? 'Aucun angle aigu n\'est donné ni cherché : l\'énoncé ne parle que de longueurs.' : r === 'RP' ? 'Un cosinus ou un sinus demande un triangle déjà rectangle. Ici, on ne sait pas s\'il l\'est : c\'est la question.' : 'Aucun angle n\'est donné ni cherché. Relis plutôt ce que l\'énoncé dit des droites.'
}[w]);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_G2bis(q, o) {
if (q.fautes && /^Problème en deux étapes/.test(q.title)) return [];
const S = q.statement.replace(/<svg[\s\S]*?<\/svg>|<[^>]*>/g, ' '), n = o.nombres(S), juste = Number(String(q.answer).replace(',', '.')), bon = q.options && q.options[q.correctIndex];
const f = (x, m, d = 1) => (x > 0 && Number.isFinite(x) && Math.abs(x - juste) > 1.01 * Math.pow(10, -d) ? [{ a: o.decimal(x, d), m }] : []);
const RADIANS = 'Ta calculatrice compte peut-être en radians. Règle-la en degrés, puis refais le même calcul.';
switch (q.title) {
case 'Quel outil utiliser ?': case 'Quel outil pour ce problème ?':
return q.options.filter((t) => t !== bon).map((t) => ({ a: t, m: outilFaux(cle(t), cle(bon), /mesure de l'angle|connaître l'angle/.test(S)) }));
case 'Pythagore ou trigonométrie ?': {
if (/Pythagore/.test(bon)) return [{ a: /sinus|tangente/, m: 'Aucun angle aigu n\'est donné ni cherché : l\'énoncé ne parle que de longueurs.' }];
const [, R, A, X] = bon.match(/widehat\{(.)(.)(.)\}/), fin = 'La question porte-t-elle sur ces deux côtés ?';
return [
{ a: /Pythagore/, m: 'Un angle aigu intervient, donné ou cherché. Ce théorème ne relie que des longueurs.' },
{ a: /cosinus/, m: `Le cosinus relie le côté adjacent et l'hypoténuse, ici $[${R}${A}]$ et $[${A}${X}]$. ${fin}` },
{ a: /^Le sinus/, m: `Le sinus relie le côté opposé et l'hypoténuse, ici $[${R}${X}]$ et $[${A}${X}]$. ${fin}` },
{ a: /tangente/, m: `La tangente relie le côté opposé et le côté adjacent, ici $[${R}${X}]$ et $[${R}${A}]$. ${fin}` }
];
}
case 'Problème en deux étapes : dans quel ordre ?': {
const s = /Réciproque de P/.test(bon) ? 'angle' : /Réciproque de T/.test(bon) ? 'preuve' : /^Trigo/.test(bon) ? 'mat' : bon[0];
const m = (t) => {
if (s === 'preuve') return 'L\'énoncé demande d\'abord de prouver que des droites sont parallèles. Quel outil sert à cela ?';
if (s === 'angle') return /^Trigo/.test(t) ? 'Pour écrire un cosinus, il faut un triangle rectangle. L\'énoncé dit-il que celui-ci l\'est ?' : 'On cherche un angle. Avec ces deux théorèmes, on n\'obtient que des longueurs ou des parallèles.';
if (/^Réciproque de P/.test(t)) return 'L\'angle droit est déjà donné : on peut s\'en servir tout de suite, sans le prouver.';
if (s === 'mat') return 'Aucune droite parallèle n\'est donnée. Cherche deux triangles rectangles qui ont un côté en commun.';
if (/^Réciproque de T/.test(t)) return 'Les droites parallèles sont déjà données : on peut s\'en servir tout de suite, sans le prouver.';
if (/^Trigo/.test(t)) return 'Aucun angle aigu n\'est donné ni cherché : l\'énoncé ne parle que de longueurs.';
return s === 'P' ? 'Pour obtenir $MN$, il faut un quotient avec $BC$. Or $BC$ n\'est pas connu : comment le calculer d\'abord ?' : 'Dans $ABC$, seul $AB$ est connu : il manque un côté. Comment le calculer d\'abord ?';
};
return q.options.filter((t) => t !== bon).map((t) => ({ a: t, m: m(t) }));
}
case 'Ce triangle est-il rectangle ?': {
const grand = [...S.matchAll(/\$(\w\w) = ([\d{},]+)\\text/g)].sort((a, b) => o.nombres(b[2])[0] - o.nombres(a[2])[0])[0][1], calcul = `Calcule $${grand}^2$, puis la somme des carrés des deux autres côtés. Ces deux nombres sont-ils égaux ?`;
return [/^Non/.test(bon) ? { a: /^Oui/, m: calcul } : { a: /^Non/, m: calcul },
{ a: /^Oui/, m: `L'angle droit est en face du plus grand côté. Ici, c'est $[${grand}]$ : quel sommet est en face ?` }];
}
case 'Ces droites sont-elles parallèles ?': {
const L = Object.fromEntries([...S.matchAll(/\$([A-Z]{2}) = (\d+)/g)].map((m) => [m[1], +m[2]])), AB = L.AB || L.AM + L.MB, C = L.BC || L.AC || L.AN + L.NC, N = L.MN || L.AN;
const calcul = `Calcule les produits en croix, $${L.AM} \\times ${C}$ et $${N} \\times ${AB}$.`;
return [
{ a: /^On ne peut pas/, m: L.MN ? 'Imagine que les droites sont parallèles : que dirait alors le théorème de Thalès de ces quatre longueurs ?' : `${L.MB ? 'Avec ces longueurs, on retrouve $AB$ et $AC$. ' : ''}Quatre longueurs prises sur les deux sécantes permettent de comparer deux quotients.` },
{ a: /^Oui/, m: L.MN && /^On ne/.test(bon) ? 'Relis la réciproque du théorème de Thalès. Sur quelles droites faut-il connaître des longueurs pour s\'en servir ?' : `${calcul} Si ces droites étaient parallèles, que devrait-on trouver ?` },
{ a: /^Non/, m: `${calcul} Que faudrait-il trouver pour affirmer que ces droites ne sont pas parallèles ?` }
];
}
case 'Calculer une longueur': {
if (/échelle/.test(S)) return [...f(4 * Math.sin(72 * RD), 'C\'est la hauteur atteinte sur le mur. On demande la distance entre le mur et le pied de l\'échelle.', 2), ...f(4 * Math.tan(72 * RD), 'Tu as utilisé la tangente. Ici, le côté connu est l\'hypoténuse : quel rapport le relie au côté adjacent ?', 2), ...f(Math.abs(4 * Math.cos(72)), RADIANS, 2)];
if (/parall/.test(S)) {
const [a, b, c] = n, grand = /papillon|se coupent/.test(S);
return [
...f(grand ? c * a / b : c * b / a, `Tu as pris le quotient à l'envers. La longueur cherchée est dans le ${grand ? 'grand' : 'petit'} triangle : elle est plus ${grand ? 'grande' : 'petite'} que $${c}$ cm.`),
...f(grand ? c + b - a : c - b + a, `C'est ce qu'on obtient en ${grand ? 'ajoutant' : 'retirant'} l'écart entre $${b}$ et $${a}$. Avec des droites parallèles, les longueurs sont proportionnelles : on multiplie par le même nombre.`),
...(grand ? [] : f(c * a / (b - a), 'Tu as utilisé $MB$ à la place de $AB$. Les côtés du grand triangle partent du sommet $A$.'))
];
}
const u = S.match(/Calculer \$(\w\w)\$/)[1], w = S.match(/widehat\{(.)(.)(.)\} = (\d+)/);
if (w) {
const [, R, A, X, a] = w, k = n[1], cote2 = S.match(/et \$(\w\w) = /)[1], type = (s) => (!s.includes(R) ? 'h' : s.includes(A) ? 'a' : 'o');
const vrai = { ah: 'cos', ho: 'sin', ao: 'tan' }[[type(u), type(cote2)].sort().join('')], N = { cos: 'le cosinus', sin: 'le sinus', tan: 'la tangente' };
return ['cos', 'sin', 'tan'].flatMap((g) => { const v = Math[g](a * RD), m = g === vrai ? `C'est ce qu'on obtient avec le bon rapport, mais en isolant mal $${u}$. Est-il au numérateur ou au dénominateur du quotient ?` : `C'est ce qu'on obtient avec ${N[g]}. Pour l'angle $\\widehat{${R}${A}${X}}$, quel côté est opposé, lequel est adjacent ?`; return [...f(k * v, m), ...f(k / v, m)]; })
.concat(f(Math.abs(k * Math[vrai](a)), RADIANS), f(Math.abs(k / Math[vrai](a)), RADIANS));
}
const [x, y] = n, c = Math.max(x, y), l = Math.min(x, y);
return u.includes(S.match(/rectangle en \$(\w)\$/)[1])
? [...f(Math.hypot(c, l), `Tu as ajouté les carrés, mais $[${u}]$ n'est pas l'hypoténuse : ce côté est plus court que $${c}$ cm.`), ...f(c - l, 'Tu as soustrait les longueurs. Le théorème relie les carrés des longueurs.')]
: [...f(x + y, 'Tu as ajouté les longueurs. Le théorème relie les carrés des longueurs.'), ...f(Math.sqrt(c * c - l * l), `Tu as soustrait les carrés, mais $[${u}]$ est l'hypoténuse, le plus grand côté : les carrés s'ajoutent.`)];
}
case 'Calculer un angle': case 'Problème : calculer un angle': {
const deux = q.title[0] === 'P', [x, y] = deux ? [n[1], n[2]] : n, [, R, A, X] = deux ? [0, 'F', 'G', 'E'] : S.match(/widehat\{(.)(.)(.)\}/);
const hyp = deux || new RegExp(`\\$(?:${A}${X}|${X}${A}) = `).test(S);
return [
...f(90 - juste, `C'est l'autre angle aigu du triangle. Pour l'angle demandé, le côté adjacent est $[${R}${A}]$ et le côté opposé $[${R}${X}]$.`, 0),
...(hyp ? f(Math.atan(x / y) / RD, 'C\'est ce qu\'on obtient avec la tangente. Elle ne fait pas intervenir l\'hypoténuse, connue ici.', 0)
: [Math.acos, Math.asin].flatMap((g) => f(g(Math.min(x, y) / Math.max(x, y)) / RD, 'C\'est ce qu\'on obtient avec le cosinus ou le sinus. Ils demandent l\'hypoténuse, qui n\'est pas connue ici.', 0))),
{ a: [o.decimal(juste * RD, 2), o.decimal(juste * RD, 1)], m: RADIANS },
...(deux ? [{ a: '90', m: 'C\'est la mesure de l\'angle droit, en $F$. On demande un angle aigu, au sommet $G$.' }] : [])
];
}
case 'Problème : calculer une longueur': case 'Problème en deux étapes': {
const [a, b, c] = n;
if (/Calculer \$AC\$/.test(S)) {
const BC = b * c / a;
return [...f(BC, 'C\'est la longueur $BC$, l\'hypoténuse du grand triangle. Il reste une étape pour obtenir $AC$.'), ...f(Math.hypot(BC, b), 'Tu as ajouté les carrés à la dernière étape, mais $[AC]$ n\'est pas l\'hypoténuse.'), ...(c > a ? f(Math.sqrt(c * c - a * a), 'C\'est la longueur $AN$, dans le petit triangle. Il reste à passer au grand.') : [])];
}
return [...f(Math.hypot(a, b), 'C\'est la longueur $BC$. Il reste une étape : écris les quotients égaux.'), ...f(b * c / a, 'Tu as calculé $AN$, avec $AC$. Pour $MN$, le côté qui correspond est $[BC]$ : calcule-le d\'abord.'), ...f(Math.hypot(a, b) * a / c, 'Tu as pris le quotient à l\'envers : $[MN]$ est dans le petit triangle, il est plus court que $[BC]$.')];
}
case 'Problème : les câbles du poteau': {
const [d, a, c] = n, h = d * Math.tan(a * RD);
return [...f(h, 'C\'est la hauteur du poteau. Il reste une étape, dans le triangle $ABC$.'), ...f(d / Math.cos(a * RD), 'C\'est la longueur du premier câble, $[AD]$. On demande celle du second.'), ...f(h + c, 'Tu as ajouté les longueurs $AB$ et $BC$. Dans un triangle rectangle, ce sont les carrés qui s\'ajoutent.'), ...f(Math.sqrt(Math.abs(h * h - c * c)), 'C\'est ce qu\'on obtient en soustrayant les carrés. Or $[AC]$ est l\'hypoténuse de $ABC$ : les carrés s\'ajoutent.'), ...f(Math.hypot(d * Math.sin(a * RD), c), 'Dans $ABD$, tu as utilisé le sinus. Il demande l\'hypoténuse $[AD]$, qui n\'est pas connue.')];
}
default: return [];
}
},
familles_G2bis() {
return {
1: [
() => {
const k = pick(CLES), l = melange([k, ...tire(CLES.filter((x) => x !== k), 3)]);
const d = l.map((x, i) => { const m = rnd(0, 1); return CROQUIS[x]((a, b) => [168 * (i % 2) + (m ? 156 - a : a), 116 * (i > 1) + b]); }), rang = 'ABCD', bonne = rang[l.indexOf(k)];
return exo({
title: 'Quelle figure pour cet outil ?', skill: 'Associer un outil à une configuration', placeholder: 'Une lettre',
statement: `En **bleu**, ce qu'on connaît ; en **rouge**, ce qu'on cherche.${fig(`Quatre figures. ${d.map((x, i) => `${rang[i]} : ${x[1]}`).join(' ; ')}.`, d.map((x, i) => x[0] + T(168 * (i % 2) + 78, 116 * (i > 1) + 96, rang[i], { t: 16, g: 700 })).join(''))}Sur quelle figure utilise-t-on **${bas(OUTIL[k])}** ?\n\n*Écrire une seule lettre.*`,
answer: bonne, hint1: 'Que permet de trouver cet outil ? Cherche-le en rouge. De quelles données a-t-il besoin ? Cherche-les en bleu.', hint2: BESOIN[k],
solution: `${BESOIN[k]} C'est la figure **${bonne}**.\n\nPour les autres : ${l.map((x, i) => (x === k ? '' : `${rang[i]}, ${court(x)}`)).filter(Boolean).join(' ; ')}.`,
fautes: l.map((x, i) => ({ a: rang[i], m: `Figure ${rang[i]} : ${d[i][1]}. ${BESOIN[k]}` })).filter((x) => x.a !== bonne)
});
},
() => {
const a = 5 * rnd(5, 8), d = 5 * rnd(3, 9), h = 2 * rnd(4, 9), [texte, x, y] = pick([
[(u, v) => `Un toboggan droit, long de ${u}, fait un angle de ${v} avec le sol.`, ['I', `$${rnd(3, 7)}$ m`], ['B', `$${a}^\\circ$`]],
[(u, v) => `Un drone vole à ${u} au-dessus du sol. Nour est au sol, à ${v} du point situé juste sous le drone.`, ['V', `$${d + 5}$ m`], ['H', `$${d}$ m`]],
[(u, v) => `Une cabine de téléphérique monte en ligne droite. Son trajet est long de ${u} et elle s'élève de ${v}.`, ['I', `$${d * 20}$ m`], ['V', `$${d * 8}$ m`]],
[(u, v) => `Un câble tendu va du sommet d'un mât vertical jusqu'au sol, à ${u} du pied du mât. Il fait un angle de ${v} avec **le mât**.`, ['H', `$${h}$ m`], ['S', `$${a}^\\circ$`]],
[(u, v) => `Un bateau est à ${u} du pied d'une falaise verticale. Du bateau, on voit le haut de la falaise sous un angle de ${v} avec l'horizontale.`, ['H', `$${d * 10}$ m`], ['B', `$${rnd(12, 28)}^\\circ$`]]
]), [p, v] = pick([x, y]), autre = p === x[0] ? y : x;
const LIEU = { V: ['côté vertical', 'une hauteur'], H: ['côté horizontal', 'une distance au sol'], I: ['côté incliné, en face de l\'angle droit', 'une longueur en pente'], B: ['angle entre l\'horizontale et la pente', 'l\'angle avec l\'horizontale'], S: ['angle entre la verticale et la pente', 'l\'angle avec la verticale'] };
const m = rnd(0, 1), X = (P) => [m ? 200 - P[0] : P[0], P[1]], A = X([0, 126]), D = X([200, 126]), H = X([200, 0]), lieux = melange(Object.keys(LIEU)), lettre = (k) => 'ABCDE'[lieux.indexOf(k)];
const ou = { V: X([222, 63]), H: [100, 148], I: X([88, 45]), B: X([55, 111]), S: X([180, 37]) };
return exo({
title: 'Placer une donnée sur le schéma', skill: 'Passer d\'un texte à une figure codée', placeholder: 'Une lettre',
statement: `${texte(x[1], y[1])}${fig(`Schéma : un triangle rectangle. ${lieux.map((k) => `${lettre(k)} : ${LIEU[k][0]}`).join(' ; ')}.`, trait(X([-16, 126]), X([216, 126]), { c: C.gris }) + trait(A, D) + trait(D, H) + trait(A, H) + droit(D, A, H) + angle(A, D, H, '', { c: C.gris, r: 34 }) + angle(H, A, D, '', { c: C.gris, r: 18 }) + lieux.map((k) => cercle(ou[k][0], ou[k][1], 11, { fond: C.fond, f: 1, c: C.bleu, w: 1.6 }) + T(ou[k][0], ou[k][1] + 5, lettre(k), { c: C.bleu, g: 700 })).join(''))}À quel endroit du schéma faut-il écrire ${v} ?\n\n*Écrire une seule lettre.*`,
answer: lettre(p), hint1: 'Suis le texte avec un doigt sur le schéma : où est le sol ? où est la verticale ?', hint2: `Que mesure ${v} dans le texte : une hauteur, une distance au sol, une longueur en pente, ou un angle ?`,
solution: `Dans le texte, ${v} est ${LIEU[p][1]} : c'est la lettre **${lettre(p)}**, ${LIEU[p][0]}.\n\nL'autre donnée, ${autre[1]}, est ${LIEU[autre[0]][1]} : lettre ${lettre(autre[0])}.`,
fautes: lieux.filter((k) => k !== p).map((k) => ({ a: lettre(k), m: `Cette lettre marque ${LIEU[k][1]}. Relis le texte : est-ce bien ce que mesure ${v} ?` }))
});
},
() => {
const k = pick(CLES), [A, B, D] = pick(NOMS), [a, b, c] = pick(TRIPLETS), [p, s] = pick([[2, 5], [3, 5], [1, 4], [3, 4], [1, 2]]), u = rnd(2, 4), w = cherche(() => rnd(2, 6), (x) => x !== u), e = nb(p / s);
const calcul = {
P: () => pick([`$${B}${D}^2 = ${a}^2 + ${b}^2$`, `$${A}${B}^2 = ${c}^2 - ${b}^2$`]), RP: () => `D'une part, $${c}^2 = ${c * c}$. D'autre part, $${a}^2 + ${b}^2 = ${c * c}$.`,
T: () => `$\\dfrac{${p * u}}{${s * u}} = \\dfrac{MN}{${s * w}}$`, RT: () => `D'une part, $\\dfrac{${p * u}}{${s * u}} = ${e}$. D'autre part, $\\dfrac{${p * w}}{${s * w}} = ${e}$.`,
TR: () => pick([`$\\cos(${rnd(25, 65)}^\\circ) = \\dfrac{${A}${B}}{${c}}$`, `$\\tan(\\widehat{${A}${B}${D}}) = \\dfrac{${b}}{${a}}$`, `$\\sin(${rnd(25, 65)}^\\circ) = \\dfrac{${b}}{${B}${D}}$`])
}[k]();
const SIGNE = { P: 'une égalité entre des carrés, avec une inconnue', RP: 'deux calculs séparés avec des carrés, sans inconnue', T: 'deux quotients égaux, avec une inconnue', RT: 'deux quotients calculés séparément, sans inconnue', TR: 'un cosinus, un sinus ou une tangente' };
return qcm({
title: 'De quel outil vient ce calcul ?', skill: 'Reconnaître un outil à sa rédaction',
statement: `Voici le début d'une rédaction :\n\n${calcul}\n\nDe quel outil s'agit-il ?`,
bon: OUTIL[k], faux: ({ P: ['RP', 'T', 'TR'], RP: ['P', 'RT', 'TR'], T: ['RT', 'P', 'TR'], RT: ['T', 'RP', 'P'], TR: ['P', 'T', 'RP'] })[k].map((x) => [OUTIL[x], `Avec cet outil, on écrirait ${SIGNE[x]}. Compare avec le début donné.`]),
hint1: 'Regarde ce qui est écrit : des carrés, des quotients, un cosinus ? Et y a-t-il une inconnue ?', hint2: `On lit ici ${SIGNE[k]}.`,
solution: `On lit ${SIGNE[k]}. C'est **${court(k)}**.\n\n${{ P: 'On écrit l\'égalité tout de suite, car l\'angle droit est donné.', T: 'On écrit l\'égalité tout de suite, car les droites parallèles sont données.', TR: 'Il faut pour cela un triangle rectangle et un angle aigu.' }[k] || 'Les deux calculs sont séparés, car on ne sait pas encore s\'ils donneront le même résultat.'}`
});
},
() => {
const [quoi, B] = pick([['un **angle droit**', [
['Le triangle $ABC$ est rectangle en $A$.', 1, 'C\'est écrit : l\'angle en $A$ est droit.'], ['Un mât vertical est planté dans un sol horizontal.', 1, 'Une droite verticale et une droite horizontale sont perpendiculaires.'],
['$ABCD$ est un rectangle. On trace sa diagonale $[AC]$.', 1, 'Un rectangle a quatre angles droits.'], [`Un bateau avance de $${rnd(2, 6)}$ km vers le nord, puis de $${rnd(2, 6)}$ km vers l'est.`, 1, 'Les directions nord et est sont perpendiculaires.'], ['$[AH]$ est une hauteur du triangle $ABC$.', 1, 'Une hauteur est perpendiculaire au côté opposé.'],
['Un triangle a pour côtés $6$ cm, $8$ cm et $10$ cm. Est-il rectangle ?', 0, 'C\'est la question : l\'angle droit est à prouver.'], ['Un maçon veut vérifier que deux murs sont perpendiculaires.', 0, 'Il veut le vérifier : ce n\'est pas encore sûr.'],
['Sur une figure sans codage, l\'angle en $B$ a l\'air droit.', 0, 'Une figure ne prouve rien : il faut un codage ou une phrase.'], ['Démontrer que le triangle $EFG$ est rectangle.', 0, '« Démontrer » : l\'angle droit est à prouver.']]],
['deux **droites parallèles**', [
['$M \\in [AB]$, $N \\in [AC]$ et $(MN) \\parallel (BC)$.', 1, 'Le symbole $\\parallel$ veut dire « est parallèle à ».'], ['La parallèle à $(BC)$ passant par $M$ coupe $[AC]$ en $N$.', 1, 'On trace exprès une parallèle à $(BC)$.'],
['$ABCD$ est un parallélogramme.', 1, 'Ses côtés opposés sont parallèles.'], ['Deux poteaux verticaux sont plantés dans un sol horizontal.', 1, 'Deux droites verticales sont parallèles.'], ['Les droites $(AB)$ et $(CD)$ sont perpendiculaires à $(BC)$.', 1, 'Deux droites perpendiculaires à une même droite sont parallèles.'],
['On connaît $AM$, $AB$, $AN$ et $AC$. Les droites $(MN)$ et $(BC)$ sont-elles parallèles ?', 0, 'C\'est la question : les parallèles sont à prouver.'], ['Un menuisier veut vérifier que deux étagères sont parallèles.', 0, 'Il veut le vérifier : ce n\'est pas encore sûr.'],
['Sur une figure, $(MN)$ et $(BC)$ ont l\'air parallèles.', 0, 'Une figure ne prouve rien : il faut une phrase de l\'énoncé.'], ['Démontrer que les droites $(EF)$ et $(GH)$ sont parallèles.', 0, '« Démontrer » : les parallèles sont à prouver.']]]]);
return multi({
titre: 'Donné ou à prouver ?', competence: 'Distinguer une donnée d\'une question', sujet: `Pour chaque début d'énoncé, juger cette affirmation : « ${quoi} ${/deux/.test(quoi) ? 'sont données' : 'est donné'}, on peut s'en servir tout de suite. »`,
propositions: cherche(() => tire(B, 4), (l) => l.some((x) => x[1]) && l.some((x) => !x[1])).map(([t, v, p]) => ({ t, v: !!v, p })),
indice: 'Est-ce une information sûre, ou est-ce la question ?', indice2: '« Vérifier », « démontrer », « a l\'air » et les points d\'interrogation signalent une chose qui n\'est pas donnée.'
});
},
() => {
const n = pick(NOMS), [A, B, D] = n, k = pick(['P', 'P', 'T', 'TR']), t = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15]]), ask = (u) => `Calculer $${u}$, en cm, **sans calculatrice**.`;
const base = { title: 'Calculer de tête avec le bon outil', skill: 'Choisir un outil, puis calculer sur de petits nombres', hint1: 'Que montre la figure : un angle droit avec deux côtés connus, un angle aigu, des droites parallèles ?' };
if (k === 'P') {
const h = rnd(0, 1), [x, y] = melange(t.slice(0, 2)), c = t[2], u = h ? B + D : A + D;
return exo(Object.assign(base, {
statement: `Les données sont sur la figure. ${ask(u)}${rectangle(n, x, y, h ? { [A + B]: `${x} cm`, [A + D]: `${y} cm`, [B + D]: '?' } : { [A + B]: `${x} cm`, [B + D]: `${c} cm`, [A + D]: '?' })}`, answer: String(h ? c : y),
hint2: h ? `$[${u}]$ est l'hypoténuse : $${u}^2 = ${x}^2 + ${y}^2$.` : `$[${B}${D}]$ est l'hypoténuse : $${u}^2 = ${c}^2 - ${x}^2$.`,
solution: `L'angle en $${A}$ est droit et deux côtés sont connus : c'est le théorème de Pythagore.\n\n$${u}^2 = ${h ? `${x}^2 + ${y}^2` : `${c}^2 - ${x}^2`}$, soit $\{${h ? `${x * x} + ${y * y}` : `${c * c} - ${x * x}`} = ${h ? c * c : y * y}}$, donc $${u} = ${h ? c : y}$ cm.`,
fautes: h ? [{ a: String(x + y), m: 'Tu as ajouté les longueurs. Le théorème relie les carrés des longueurs.' }, { a: String(c * c), m: `C'est la valeur de $${u}^2$. Quel nombre positif a ce carré ?` }] : [{ a: String(c - x), m: 'Tu as soustrait les longueurs. Le théorème relie les carrés des longueurs.' }, { a: String(y * y), m: `C'est la valeur de $${u}^2$. Quel nombre positif a ce carré ?` }]
}));
}
if (k === 'T') {
const r = pick([2, 3]), a = rnd(2, 4), c = cherche(() => rnd(3, 6), (x) => x !== a), i = rnd(0, 1), [u, d] = i ? ['OD', { OA: `${a} cm`, OB: `${a * r} cm`, OC: `${c} cm`, OD: '?' }] : ['BD', { OA: `${a} cm`, OB: `${a * r} cm`, AC: `${c} cm`, BD: '?' }], v = i ? 'OC' : 'AC';
return exo(Object.assign(base, {
statement: `Sur la figure, $(AC) \\parallel (BD)$. ${ask(u)}${papillon(['A', 'C', 'B', 'D'], r, d, 'Les droites (AB) et (CD) se coupent en O, (AC) et (BD) sont parallèles.')}`, answer: String(c * r),
hint2: `Compare $OA$ et $OB$ : par combien faut-il multiplier pour passer du petit triangle au grand ?`,
solution: `$(AC)$ et $(BD)$ sont parallèles : c'est le théorème de Thalès. $OB = ${r} \\times OA$, donc toutes les longueurs du triangle $OBD$ sont $${r}$ fois celles du triangle $OAC$.\n\n$${u} = ${r} \\times ${v}$, soit $${r} \\times ${c} = ${c * r}$ cm.`,
fautes: [{ a: String(c + a * r - a), m: `Tu as ajouté l'écart entre $OA$ et $OB$. Avec des parallèles, on multiplie par le même nombre.` }, { a: [rep(c, r), rep(+(c / r).toFixed(1)), rep(+(c / r).toFixed(2))], m: `Tu as divisé : le côté cherché est dans le grand triangle, il est plus long que $${v}$.` }].filter((x) => x.a !== String(c * r))
}));
}
const [x, y, c] = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [1, 2, 0], [2, 3, 0]]), g = c ? pick(['cos', 'sin']) : 'tan', m = c > 5 ? 2 : rnd(2, 4), w = `\\widehat{${A}${B}${D}}`;
const [num, den, u, v] = g === 'cos' ? [x, c, A + B, B + D] : g === 'sin' ? [y, c, A + D, B + D] : [x, y, A + D, A + B], ex = num * m;
return exo(Object.assign(base, {
statement: `Sur la figure, $\\${g}(${w}) = \\dfrac{${num}}{${den}}$. ${ask(u)}${rectangle(n, c ? x : y, c ? y : x, { [v]: `${den * m} cm`, [u]: '?' }, { angles: { [B]: '' } })}`, answer: String(ex),
hint2: `Pour cet angle, $\\${g}(${w}) = \\dfrac{${u}}{${v}}$.`,
solution: `Un angle aigu et un côté d'un triangle rectangle : c'est la trigonométrie, avec $\\${g}(${w}) = \\dfrac{${u}}{${v}}$.\n\nOn remplace : $\\dfrac{${u}}{${den * m}} = \\dfrac{${num}}{${den}}$.\n\nDonc $${u} = \\dfrac{${num} \\times ${den * m}}{${den}} = ${ex}$ cm.`,
fautes: [{ a: String(num + den * m - den), m: `Tu as ajouté l'écart entre $${den}$ et $${den * m}$. Dans deux quotients égaux, on multiplie en haut et en bas par le même nombre.` }, { a: String(num), m: `$${num}$ est au numérateur de la fraction, mais $${v}$ ne mesure pas $${den}$ cm : garde la proportion.` }]
}));
},
() => {
const n = pick(NOMS), [A, B, D] = n, k = pick(['cote', 'hyp', 'rapport', 'thales']), v = (x) => `$${nb(+x.toFixed(1))}$ cm`, base = { title: 'Un seul résultat possible', skill: 'Contrôler un résultat sans le calculer' };
if (k === 'rapport') {
const [a, b] = pick([[3, 5], [5, 13], [8, 17], [2, 7], [7, 9], [4, 9]]), g = pick(['cosinus', 'sinus']);
return qcm(Object.assign(base, {
statement: `Un seul de ces nombres peut être le ${g} d'un angle aigu. Lequel ?`, bon: `$${frac(a, b)}$`,
faux: [[`$${frac(b, a)}$`, 'L\'hypoténuse est au dénominateur. C\'est le plus grand côté : le quotient ne peut pas dépasser $1$.'], [`$-${frac(a, b)}$`, 'C\'est un quotient de deux longueurs. Peut-il être négatif ?'], [`$${frac(a + b, b)}$`, 'Ce nombre est plus grand que $1$. Un côté de l\'angle droit peut-il dépasser l\'hypoténuse ?']],
hint1: `Le ${g} est un quotient de deux longueurs. Laquelle est au dénominateur ?`, hint2: 'L\'hypoténuse est au dénominateur, et c\'est le plus grand côté.',
solution: `Le ${g} est le quotient d'un côté de l'angle droit par l'hypoténuse, qui est plus longue : il est entre $0$ et $1$. Seul $${frac(a, b)}$ convient.`
}));
}
if (k === 'thales') {
const [p, r] = pick([[2, 3], [1, 2], [3, 4], [2, 5]]), a = rnd(2, 4), w = a + rnd(1, a), AM = p * a, AB = r * a, BC = r * w;
return qcm(Object.assign(base, {
statement: `Dans un triangle $ABC$, $M \\in [AB]$, $N \\in [AC]$ et $(MN) \\parallel (BC)$. On sait que $AM = ${AM}$ cm, $AB = ${AB}$ cm et $BC = ${BC}$ cm. **Sans calculer**, trouver la seule valeur possible pour $MN$.`, bon: v(p * w),
faux: [[v(BC * r / p), `Ce côté serait plus long que $[BC]$. Le petit triangle $AMN$ est à l'intérieur du grand.`], [v(BC + AB - AM), 'Ce côté serait plus long que $[BC]$. Fais un schéma à main levée.'], [v(BC), '$[MN]$ et $[BC]$ auraient la même longueur, alors que $M$ est entre $A$ et $B$.']],
hint1: 'Fais un schéma : lequel des deux triangles est à l\'intérieur de l\'autre ?', hint2: `$[MN]$ est un côté du petit triangle : il est plus court que $[BC]$.`,
solution: `Le triangle $AMN$ est une réduction du triangle $ABC$ : $MN$ est plus petit que $BC$. Seule la valeur ${v(p * w)} convient.\n\nOn peut vérifier avec Thalès : $\\dfrac{${AM}}{${AB}} \\times ${BC} = ${p * w}$.`
}));
}
const h = k === 'hyp', [a, b] = cherche(() => [rnd(3, 9), rnd(4, 12)], ([x, y]) => (h ? x !== y : y > x + 1)), u = h ? B + D : A + D, bon = Math.sqrt(h ? a * a + b * b : b * b - a * a), faux = Math.sqrt(h ? Math.abs(a * a - b * b) : a * a + b * b), long = h ? `$[${u}]$ est l'hypoténuse : elle est plus longue que $${Math.max(a, b)}$ cm.` : `Ce côté serait plus long que l'hypoténuse, qui mesure $${b}$ cm.`;
return qcm(Object.assign(base, {
statement: `$${n}$ est rectangle en $${A}$, avec $${A}${B} = ${a}$ cm et $${h ? A + D : B + D} = ${b}$ cm. **Sans calculer**, trouver la seule valeur possible pour $${u}$, arrondie au dixième.`, bon: v(bon),
faux: [[v(faux), long], [v(a + b), h ? 'Ce serait la longueur du détour. Le trajet direct est plus court.' : long], h ? [v(Math.max(a, b)), long] : [v(b - a), `Avec $${a}$ cm et $${b - a}$ cm bout à bout, on aurait juste $${b}$ cm : le triangle serait plat.`]],
hint1: 'Quel est toujours le plus grand côté d\'un triangle rectangle ?', hint2: h ? `$[${u}]$ est l'hypoténuse. Elle est plus longue que chaque côté, mais plus courte que les deux mis bout à bout.` : `L'hypoténuse mesure $${b}$ cm. Et un côté est toujours plus court que les deux autres mis bout à bout.`,
solution: h ? `${long} Et le trajet direct est plus court que le détour : moins de $${a + b}$ cm. Seule la valeur ${v(bon)} convient.` : `$[${B}${D}]$ est l'hypoténuse : $${u}$ est plus petit que $${b}$ cm. Et $${a} + ${u}$ dépasse $${b}$, donc $${u}$ est plus grand que $${b - a}$ cm. Seule la valeur ${v(bon)} convient.`
}));
},
() => {
const n = pick(NOMS), [A, B, D] = n, w = (s) => `L'angle $\\widehat{${s}}$`, l = (s) => `La longueur $${s}$`, MN = '$M \\in [AB]$ et $N \\in [AC]$';
const droitConnu = [w(B + A + D), `Cet angle est droit : on le sait déjà, puisque le triangle est rectangle en $${A}$.`], parallele = [`Une droite parallèle à $(${B}${D})$`, 'Cet outil n\'utilise que les côtés ou les angles du triangle : une droite parallèle ne lui sert pas.'];
const carres = 'On compare ici des carrés de longueurs : un angle n\'y sert pas.', secante = (s) => `On compare des longueurs prises sur les deux sécantes $(AB)$ et $(AC)$. $[${s}]$ n'est pas sur une sécante.`;
const [sujet, outil, bon, faux, hint2, solution] = pick([
[`$${n}$ est rectangle en $${A}$ et on connaît $${A}${B}$. On veut calculer $${B}${D}$`, 'le théorème de Pythagore', l(A + D), [[w(A + B + D), 'Ce théorème ne relie que des longueurs : un angle ne lui sert pas.'], droitConnu, parallele],
`Écris l'égalité du théorème dans ce triangle. À part $${B}${D}$, quelle longueur est inconnue ?`, `Ce théorème relie les trois côtés : pour en calculer un, il faut connaître les deux autres. Il manque la longueur $${A}${D}$.`],
[`$${n}$ est rectangle en $${A}$ et on connaît $${A}${B}$. On veut calculer $${B}${D}$, en un seul calcul,`, 'la trigonométrie', w(A + B + D), [[l(A + D), 'Avec deux côtés, on utiliserait un autre outil. Celui-ci relie des côtés et un angle aigu.'], droitConnu, parallele],
'Dans un cosinus, un sinus ou une tangente, qu\'y a-t-il en plus des côtés ?', `Pour calculer un côté avec cet outil, il faut un autre côté et un angle aigu. Il manque l'angle $\\widehat{${A}${B}${D}}$.`],
[`Dans le triangle $ABC$, ${MN}. On connaît $AM$, $AB$ et $BC$. On veut calculer $MN$`, 'le théorème de Thalès', '$(MN)$ et $(BC)$ sont parallèles', [[l('AC'), 'Cette longueur ne suffit pas : il manque une condition sur les droites pour écrire des quotients égaux.'], ['$ABC$ est rectangle en $A$', 'Ce théorème n\'a pas besoin d\'un angle droit. Que doit-on savoir des droites ?'], [w('ABC'), 'Ce théorème relie des longueurs : un angle ne lui sert pas.']],
'Avant d\'écrire des quotients égaux, il faut une condition sur les droites.', 'Les trois longueurs suffisent pour le calcul. Mais on ne peut écrire $\\dfrac{AM}{AB} = \\dfrac{MN}{BC}$ que si $(MN)$ et $(BC)$ sont parallèles : il faut le savoir.'],
[`On connaît $${A}${B}$ et $${A}${D}$. On veut savoir si le triangle $${n}$ est rectangle en $${A}$`, 'la réciproque du théorème de Pythagore', l(B + D), [[w(A + B + D), carres], [w(A + D + B), carres], [parallele[0], 'Des droites parallèles n\'aident pas à comparer des carrés de longueurs.']],
'On compare le carré d\'un côté et la somme des carrés des deux autres.', `Il faut les trois côtés, pour comparer $${B}${D}^2$ et $${A}${B}^2 + ${A}${D}^2$. Il manque la longueur $${B}${D}$.`],
[`Dans le triangle $ABC$, ${MN}. On connaît $AM$, $AB$ et $AN$. On veut savoir si $(MN)$ et $(BC)$ sont parallèles`, 'la réciproque du théorème de Thalès', l('AC'), [[l('BC'), secante('BC')], [l('MN'), secante('MN')], [w('BAC'), 'On compare des quotients de longueurs : un angle n\'y sert pas.']],
'On compare $\\dfrac{AM}{AB}$ à un deuxième quotient, pris sur l\'autre sécante.', 'Il faut comparer $\\dfrac{AM}{AB}$ et $\\dfrac{AN}{AC}$. Il manque la longueur $AC$.']
]);
return qcm({
title: 'La donnée qui manque', skill: 'Connaître les conditions d\'utilisation d\'un outil', statement: `${sujet} avec **${outil}**. Quelle information faut-il encore ?`, bon, faux,
hint1: 'De quoi cet outil a-t-il besoin ? Raye ce que tu as déjà.', hint2, solution
});
}
],
2: [
() => {
const p = prenom(), h = rnd(0, 1), s = pick([1, -1]), [qui, il, un, autre, deux, u, pose] = pick([
['Un carreleur contrôle le coin d\'une pièce.', 'il', 'un mur', 'l\'autre mur', 'deux murs', 'cm', 'pose en travers une baguette'],
[`${p.nom} trace un potager rectangulaire.`, p.il, 'un bord', 'l\'autre bord', 'deux bords', 'm', 'tend une corde'],
['Une équipe trace un terrain de sport.', 'elle', 'une ligne', 'l\'autre ligne', 'deux lignes', 'm', 'tend une corde']
]), [a, b, c] = pick(u === 'cm' ? [[30, 40, 50], [60, 80, 100], [45, 60, 75], [90, 120, 150], [50, 120, 130], [80, 150, 170]] : [[3, 4, 5], [6, 8, 10], [1.5, 2, 2.5], [5, 12, 13], [4.5, 6, 7.5], [2.4, 3.2, 4]]);
const [x, y] = melange([a, b]), k = Math.min(150 / x, 96 / y), O = [0, 0], X = [s * x * k, 0], Y = [0, -y * k], v = (t) => `$${nb(t)}$ ${u}`, w = (t) => `${txt(t)} ${u}`, Il = il[0].toUpperCase() + il.slice(1), un1 = (t) => +t.toFixed(1), MUR = { c: C.gris, w: 5 };
const f = fig(`Vu de dessus : ${deux} partent d'un même coin. Du coin à la première marque : ${w(x)} ; du coin à la seconde marque : ${h ? w(y) : '?'} ; entre les deux marques : ${h ? '?' : w(c)}.`,
trait(O, [s * 176, 0], MUR) + trait(O, [0, -118], MUR) + trait(X, Y, h ? ROUGE : BLEU) + point(X) + point(Y) + cote(O, X, w(x), Y) + cote(O, Y, h ? w(y) : '?', X, h ? {} : INC) + cote(X, Y, h ? '?' : w(c), O, h ? INC : {}));
return exo({
title: 'Un coin bien d\'équerre', skill: 'Utiliser Pythagore pour préparer un contrôle',
statement: h ? `${qui} ${Il} fait une marque à ${v(x)} du coin sur ${un}, et une autre à ${v(y)} du coin sur ${autre}.${f}Si le coin est bien d'équerre, quelle distance doit-${il} trouver entre les deux marques, en ${u} ?`
: `${qui} ${Il} ${pose} de ${v(c)} : un bout est à ${v(x)} du coin sur ${un}, l'autre bout est sur ${autre}.${f}Si le coin est bien d'équerre, à quelle distance du coin est ce second bout, en ${u} ?`,
answer: rep(h ? c : y), hint1: '« D\'équerre » veut dire « à angle droit ». Quel triangle vois-tu sur la figure, et où est son angle droit ?', hint2: h ? 'La distance entre les deux marques est l\'hypoténuse : elle est en face du coin.' : `L'hypoténuse mesure ${v(c)} : c'est le côté en face du coin.`,
solution: `Si le coin est d'équerre, le triangle est rectangle au coin. ${h ? 'La distance cherchée, $d$, est l\'hypoténuse' : `L'hypoténuse mesure ${v(c)} et on cherche l'autre côté, $d$`} : c'est le théorème de Pythagore.\n\n$d^2 = ${h ? `${nb(x)}^2 + ${nb(y)}^2` : `${nb(c)}^2 - ${nb(x)}^2`} = ${nb(un1((h ? c * c : y * y) * 10) / 10)}$, donc $d = ${nb(h ? c : y)}$ ${u}.\n\nSi la distance mesurée est celle-là, la réciproque prouve que le coin est d'équerre. Sinon, il ne l'est pas.`,
fautes: h ? [{ a: rep(a + b), m: 'Tu as ajouté les longueurs. Le théorème relie les carrés des longueurs.' }, { a: rep(un1(Math.sqrt(b * b - a * a))), m: 'Tu as soustrait les carrés. Ici, on cherche l\'hypoténuse, le plus grand côté : les carrés s\'ajoutent.' }]
: [{ a: rep(un1(c - x)), m: 'Tu as soustrait les longueurs. Le théorème relie les carrés des longueurs.' }, { a: rep(un1(Math.hypot(c, x))), m: `Tu as ajouté les carrés. Or l'hypoténuse est déjà connue : le côté cherché est plus court que ${v(c)}.` }]
});
},
() => {
const [quoi, nomme, sens, u, v] = pick([['Un panneau de montagne annonce une pente de', 'la route', 'monte', 6, 12], ['Une rue très raide a une pente de', 'la rue', 'monte', 18, 30], ['Une piste de ski a une pente de', 'la piste', 'descend', 35, 70], ['La voie d\'un funiculaire a une pente de', 'la voie', 'monte', 30, 60]]), p = cherche(() => rnd(u, v, [59]), (t) => net(Math.atan(t / 100) / RD)), s = fr(p, 100);
const x = Math.round(Math.atan(p / 100) / RD), sin = Math.round(Math.asin(p / 100) / RD);
return exo({
title: 'Quel angle pour cette pente ?', skill: 'Traduire une pente par un triangle rectangle',
statement: `${quoi} $${p}\\,\\%$ : on ${sens} de $${p}$ m quand on avance de $100$ m **à l'horizontale**.${triangle({ A: [0, 0], H: [100, 0], B: [100, 38] }, { cotes: { AH: '100 m', HB: `${p} m` }, droit: 'H', angles: { A: '?' }, l: 220, h: 90, plus: (P) => trait(P.A, P.B, { w: 4 }) })}Quel angle ${nomme} fait-elle avec l'horizontale ? Arrondir au degré.\n\n*Le schéma n'est pas à l'échelle.*`,
answer: String(x), hint1: 'Quels côtés du triangle rectangle connais-tu ? L\'hypoténuse en fait-elle partie ?', hint2: `Pour l'angle cherché, $${p}$ m est le côté opposé et $100$ m le côté adjacent.`,
solution: `Dans le triangle rectangle $AHB$, pour l'angle $\\widehat{A}$, $[HB]$ est le côté opposé et $[AH]$ le côté adjacent : c'est la tangente.\n\n$\\tan(\\widehat{A}) = \\dfrac{HB}{AH} = ${frac(p, 100)}${s === frac(p, 100) ? '' : ` = ${s}`}$, donc $\\widehat{A} \\approx ${x}^\\circ$.\n\nLe pourcentage n'est pas l'angle : une pente de $100\\,\\%$ fait un angle de $45^\\circ$, elle n'est pas verticale.`,
fautes: [{ a: String(p), m: `Tu as repris le pourcentage. $${p}\\,\\%$ est le quotient $\\dfrac{${p}}{100}$ : c'est la tangente de l'angle, pas l'angle.` }, { a: String(90 - x), m: 'C\'est l\'angle entre la pente et la verticale. On demande l\'angle avec l\'horizontale.' }]
.concat(sin > x + 1 ? [{ a: String(sin), m: 'C\'est ce qu\'on obtient avec le sinus. Les $100$ m sont à l\'horizontale : ce n\'est pas l\'hypoténuse.' }] : [])
});
},
() => {
const [objet, a0, a1, b0, b1] = pick([['Le plateau $[AB]$ d\'une table à repasser', 36, 48, 36, 60], ['L\'assise $[AB]$ d\'un tabouret pliant', 16, 24, 24, 36], ['Le dessus $[AB]$ d\'une table de camping', 30, 42, 40, 60]]);
const [OA, OD, AB, CD] = cherche(() => { const [p, q] = pick([[3, 2], [4, 3], [5, 4], [6, 5], [7, 5]]), k = rnd(3, 24), j = rnd(4, 30); return [q * k, p * k, q * j, p * j]; }, ([a, , b]) => a >= a0 && a <= a1 && b >= b0 && b <= b1 && a !== b && b < 1.8 * a);
const u = pick(['CD', 'CD', 'AB', 'OD']), V = { OA, OD, AB, CD }, haut = u === 'AB', [but, v, eq, cal, ecart, inverse] = {
CD: ['l\'écart entre les pieds au sol', 'AB', `\\dfrac{${OA}}{${OD}} = \\dfrac{${AB}}{CD}`, `\\dfrac{${AB} \\times ${OD}}{${OA}}`, AB + OD - OA, AB * OA / OD],
AB: ['l\'écart entre les pieds en haut', 'CD', `\\dfrac{${OA}}{${OD}} = \\dfrac{AB}{${CD}}`, `\\dfrac{${OA} \\times ${CD}}{${OD}}`, CD - OD + OA, CD * OD / OA],
OD: ['la partie basse du pied $[AD]$', 'OA', `\\dfrac{${OA}}{OD} = \\dfrac{${AB}}{${CD}}`, `\\dfrac{${OA} \\times ${CD}}{${AB}}`, OA + CD - AB, OA * AB / CD]
}[u];
return exo({
title: 'Des pieds croisés', skill: 'Reconnaître une configuration de Thalès dans un objet',
statement: `${objet} est parallèle au sol $(CD)$. Les pieds $[AD]$ et $[BC]$ se croisent en $O$.${papillon(['A', 'B', 'D', 'C'], OD / OA, Object.fromEntries(Object.entries(V).map(([k, x]) => [k, k === u ? '?' : `${x} cm`])), 'Les droites (AD) et (BC) se coupent en O, (AB) et (CD) sont parallèles.')}Calculer $${u}$, ${but}, en cm.`,
answer: String(V[u]), hint1: 'Que dit l\'énoncé des droites $(AB)$ et $(CD)$ ?', hint2: 'Les côtés des triangles $OAB$ et $ODC$ sont proportionnels : $\\dfrac{OA}{OD} = \\dfrac{AB}{CD}$.',
solution: `$(AB)$ et $(CD)$ sont parallèles, et les pieds se croisent en $O$ : c'est le théorème de Thalès.\n\n$\\dfrac{OA}{OD} = \\dfrac{OB}{OC} = \\dfrac{AB}{CD}$\n\nOn remplace : $${eq}$.\n\nDonc $${u} = ${cal} = ${V[u]}$ cm.`,
fautes: [{ a: rep(ecart), m: `Tu as ${haut ? 'retiré' : 'ajouté'} un écart. Avec des droites parallèles, les longueurs sont proportionnelles : on multiplie par le même nombre.` }, { a: rep(+inverse.toFixed(1)), m: `Tu as pris le quotient à l'envers. Le triangle du ${haut ? 'haut est le plus petit' : 'bas est le plus grand'} : compare ta réponse avec $${v}$.` }]
});
},
() => {
const RAISON = { perp: 'Elles sont perpendiculaires à une même droite', para: 'Ce sont les côtés opposés d\'un parallélogramme', ang: 'Des angles alternes-internes ou correspondants sont égaux', RT: 'D\'après la réciproque du théorème de Thalès', T: 'D\'après le théorème de Thalès', RP: 'D\'après la réciproque du théorème de Pythagore' };
const REFUS = { perp: 'Cherche des angles droits dans l\'énoncé : il n\'y en a pas.', para: 'Aucun parallélogramme n\'apparaît dans cet énoncé.', ang: 'Aucun angle n\'est mesuré ni comparé dans cet énoncé.', RT: 'Cette réciproque compare des quotients de longueurs. Ici, aucune longueur n\'est donnée.', T: 'Ce théorème part de droites parallèles : il ne peut pas servir à prouver qu\'elles le sont.', RP: 'Cette réciproque prouve qu\'un angle est droit. Elle ne dit rien de droites parallèles.' };
const k = pick(['perp', 'perp', 'para', 'RT', 'RT', 'ang']), [E, F, I, H] = pick(['ABCD', 'EFGH', 'IJKL', 'RSTU']), [p, s] = pick([[2, 5], [3, 5], [1, 4], [3, 4], [1, 3], [2, 3]]), i = rnd(2, 4), j = cherche(() => rnd(2, 5), (t) => t !== i);
const t = 5 * rnd(11, 15), alt = rnd(0, 1), J = [80, 84], Q = [80 + 84 / Math.tan(t * RD), 0], K = vers(Q, J, -34);
const [texte, d1, d2, hint2, solution] = pick({
perp: [
['$ABC$ est un triangle rectangle en $A$. $M$ est un point de $[AB]$, $N$ un point de $[BC]$, et le triangle $MBN$ est rectangle en $M$.', 'MN', 'AC', 'Avec quel côté du triangle $ABC$ ces deux droites forment-elles un angle droit ?', '$(MN)$ et $(AC)$ sont toutes les deux perpendiculaires à $(AB)$.'],
['Un piquet $[PQ]$ et un arbre $[AB]$ sont plantés à la verticale dans un sol horizontal.', 'PQ', 'AB', 'Quel angle chacun fait-il avec le sol ?', 'Le piquet et l\'arbre sont tous les deux perpendiculaires au sol.'],
['Dans le triangle $ABC$, $[AH]$ est une hauteur. $M$ est un point de $[AB]$, $K$ un point de $[BC]$, et l\'angle $\\widehat{MKB}$ est droit.', 'MK', 'AH', 'Qu\'est-ce qu\'une hauteur ? Quel angle fait-elle avec $(BC)$ ?', '$(MK)$ et la hauteur $(AH)$ sont toutes les deux perpendiculaires à $(BC)$.']
].map((x) => [...x.slice(0, 4), `${x[4]} Or deux droites perpendiculaires à une même droite sont parallèles.`]),
para: [[`$${E}${F}${I}${H}$ est un losange.`, 'Un losange est un parallélogramme'], [`Les quatre côtés du quadrilatère $${E}${F}${I}${H}$ ont la même longueur.`, 'Un quadrilatère qui a quatre côtés de même longueur est un losange, donc un parallélogramme']].flatMap(([x, y]) => [[E + F, H + I], [E + H, F + I]].map(([m, n]) => [x, m, n, 'De quelle famille ce quadrilatère fait-il partie ? Fais un schéma.', `${y} : ses côtés opposés sont parallèles. $[${m}]$ et $[${n}]$ sont deux côtés opposés.`])),
RT: [[`$M \\in [AB]$ et $N \\in [AC]$, avec $AM = ${p * i}$ cm, $AB = ${s * i}$ cm, $AN = ${p * j}$ cm et $AC = ${s * j}$ cm.`, `\\dfrac{AM}{AB} = ${frac(p * i, s * i)} = ${frac(p, s)}$\n\n$\\dfrac{AN}{AC} = ${frac(p * j, s * j)} = ${frac(p, s)}`], ['Dans le triangle $ABC$, $M$ est le milieu de $[AB]$ et $N$ est le milieu de $[AC]$.', '\\dfrac{AM}{AB} = \\dfrac{1}{2}$ et $\\dfrac{AN}{AC} = \\dfrac{1}{2}']]
.map(([x, y]) => [x, 'MN', 'BC', 'Que valent $\\dfrac{AM}{AB}$ et $\\dfrac{AN}{AC}$ ?', `$${y}$\n\nLes quotients sont égaux. Les points $A$, $M$, $B$ et $A$, $N$, $C$ sont alignés dans le même ordre, donc la réciproque du théorème de Thalès s'applique.`]),
ang: [[`Une sécante coupe les droites $(AB)$ et $(CD)$.${fig(`Une sécante coupe (AB), en haut, et (CD), en bas. Un angle de ${t}° est marqué ${alt ? 'sous (AB), à gauche' : 'au-dessus de (AB), à droite'} de la sécante. Un angle de ${t}° est marqué au-dessus de (CD), à droite de la sécante.`,
                L(0, 0, 220, 0) + L(0, 84, 220, 84) + trait(K, vers(J, Q, -30), { c: C.gris }) + (alt ? angle(Q, [0, 0], J, `${t}°`) : angle(Q, [220, 0], K, `${t}°`)) + angle(J, [220, 84], Q, `${t}°`) + T(-12, 5, 'A', { g: 700 }) + T(232, 5, 'B', { g: 700 }) + T(-12, 89, 'C', { g: 700 }) + T(232, 89, 'D', { g: 700 }))}`, 'AB', 'CD', 'Où sont placés les deux angles de même mesure ?', `Les deux angles de $${t}^\\circ$ sont ${alt ? 'alternes-internes' : 'correspondants'}. Comme ils sont égaux, les droites sont parallèles.`]]
}[k]), autres = { perp: ['RP', 'RT', 'para'], para: ['RT', 'ang', 'perp'], RT: ['RP', 'para', 'perp'], ang: ['RT', 'perp', 'RP'] }[k];
return qcm({
title: 'Pourquoi ces droites sont-elles parallèles ?', skill: 'Justifier que deux droites sont parallèles',
statement: `${texte} Pourquoi les droites $(${d1})$ et $(${d2})$ sont-elles parallèles ?`, bon: RAISON[k], faux: melange(['T', ...tire(autres, 2)]).map((x) => [RAISON[x], REFUS[x]]),
hint1: 'Que donne l\'énoncé : des angles droits, un quadrilatère particulier, des longueurs, des angles égaux ?', hint2, solution
});
}
],
3: [
() => {
const [rect, para, K] = pick([[1, 1, ['AM', 'AB', 'AC']], [1, 1, ['AM', 'AB', 'BC']], [1, 1, ['AM', 'AB', 'MN']], [1, 1, ['AN', 'AC', 'MN']], [0, 1, ['AM', 'AB', 'AC']], [0, 1, ['AM', 'AB', 'BC']], [1, 0, ['AM', 'AB', 'AC']], [1, 0, ['AN', 'AC', 'BC']]]), su = (x) => K.includes(x);
const COTES = { ABC: ['AB', 'AC', 'BC'], AMN: ['AM', 'AN', 'MN'] }, PAIRES = [['AM', 'AB'], ['AN', 'AC'], ['MN', 'BC']], t0 = COTES.ABC.filter(su).length > 1 ? 'ABC' : 'AMN', B = [];
for (const t of ['ABC', 'AMN']) for (const u of COTES[t].filter((x) => !su(x))) {
const n = COTES[t].filter(su).length;
B.push({ t: `Le théorème de Pythagore donne $${u}$.`, v: !!rect && n === 2, p: !rect ? 'Aucun angle droit n\'est donné.' : n === 2 ? `Dans $${t}$, rectangle en $A$, les deux autres côtés sont connus.` : `Dans $${t}$, il faudrait connaître les deux autres côtés.` });
const w = PAIRES.find((x) => x.includes(u)).find((x) => x !== u), v = !!para && su(w) && PAIRES.some((x) => !x.includes(u) && x.every(su));
B.push({ t: `Le théorème de Thalès donne $${u}$.`, v, p: !para ? 'Aucune droite parallèle n\'est donnée.' : v ? `Dans les quotients égaux, $${u}$ est la seule inconnue.` : `Il faudrait connaître $${w}$, l'autre longueur du même quotient.` });
}
B.push({ t: `La trigonométrie donne l'angle $\\widehat{${t0}}$.`, v: !!rect, p: rect ? `$${t0}$ est rectangle en $A$ et on connaît deux de ses côtés.` : 'Aucun angle droit n\'est donné : pas de cosinus, de sinus ni de tangente.' });
const N = para ? 0.45 : 0.62;
return multi({
titre: 'Ce que permettent les données', competence: 'Vérifier les conditions d\'un outil avant de l\'utiliser',
sujet: `${rect ? 'Le triangle $ABC$ est rectangle en $A$' : '$ABC$ est un triangle'}, $M \\in [AB]$${para ? ', $N \\in [AC]$ et $(MN) \\parallel (BC)$' : ' et $N \\in [AC]$'}. On connaît seulement $${K[0]}$, $${K[1]}$ et $${K[2]}$.${triangle({ A: [rect ? 0 : 30, 0], B: [0, 100], C: [170, 0] }, { droit: rect ? 'A' : '', l: 210, h: 120, dit: `Triangle ABC${rect ? ' rectangle en A' : ''}, M sur [AB], N sur [AC]${para ? ', (MN) parallèle à (BC)' : ''}.`, plus: (P) => { const m = entre(P.A, P.B, 0.45), n = entre(P.A, P.C, N); return trait(m, n) + nom(m, 'M', n) + nom(n, 'N', m); } })}On utilise **un seul outil, une seule fois**.`,
propositions: cherche(() => tire(B, 4), (l) => { const n = l.filter((x) => x.v).length; return n > 0 && n < 4; }),
indice: 'L\'angle droit est-il donné ? Les parallèles sont-elles données ? Commence par là.', indice2: 'Pythagore demande deux côtés d\'un même triangle rectangle. Thalès demande que la longueur cherchée soit la seule inconnue des quotients égaux.'
});
},
() => {
const [a, b, c] = pick(TRIPLETS), [p, s] = pick([[1, 3], [2, 5], [1, 4], [3, 5]]), w = rnd(2, 4), x = p * w, y = s * w, z = cherche(() => rnd(2, 6), (t) => t !== w), g = 5 * rnd(5, 8), PLAT = 'Dans un triangle $ABC$, $M \\in [AB]$, $N \\in [AC]$', RECT = '$ABC$ est rectangle en $A$', PY = 'D\'après le théorème de Pythagore, ', TH = 'D\'après le théorème de Thalès, ', MN = p * s * z / (s - p);
const TORT = {
droit: ['L\'énoncé ne dit pas que le triangle est rectangle', 'Relis l\'énoncé : l\'angle droit est donné.'], para: ['L\'énoncé ne dit pas que les droites sont parallèles', 'Relis l\'énoncé : les droites parallèles sont données.'],
moins: ['Il fallait soustraire les carrés', 'L\'élève cherche $BC$. Est-ce l\'hypoténuse ? Dans ce cas, les carrés s\'ajoutent.'], MB: ['Il fallait utiliser $MB$ au lieu de $AB$', 'Les côtés du grand triangle partent du sommet $A$ : c\'est bien $AB$ qu\'il faut.'],
recip: ['Il fallait citer la réciproque', 'Une réciproque sert à prouver. Ici, l\'élève calcule une longueur.'], rien: ['Rien : ce raisonnement est juste', 'Il y a bien une faute. Compare chaque ligne avec ce que l\'énoncé donne.']
};
const [enonce, copie, bon, faux, solution] = pick([
[`Dans un triangle $ABC$, $AB = ${a}$ cm et $AC = ${b}$ cm.`, `${PY}$BC^2 = ${a}^2 + ${b}^2 = ${c * c}$, donc $BC = ${c}$ cm.`, TORT.droit[0], ['moins', 'recip', 'rien'], 'Pour utiliser le théorème de Pythagore, il faut un angle droit. Ici, l\'angle en $A$ n\'est pas connu : on ne peut pas calculer $BC$.'],
[`${RECT}, $AB = ${a}$ cm et $AC = ${b}$ cm.`, `${PY}$BC^2 = ${a}^2 + ${b}^2 = ${c * c}$, donc $BC = ${c}$ cm.`, TORT.rien[0], ['droit', 'moins', 'recip'], `L'angle droit est donné et $[BC]$ est l'hypoténuse : le théorème de Pythagore s'applique, et $BC = ${c}$ cm.`],
[`${RECT}, $AB = ${a}$ cm et $BC = ${c}$ cm.`, `${PY}$AC^2 = ${a}^2 + ${c}^2 = ${a * a + c * c}$, donc $AC \\approx ${nb(+Math.hypot(a, c).toFixed(1))}$ cm.`, TORT.moins[0], ['droit', 'recip', 'rien'], `$[BC]$ est l'hypoténuse, donc $\{AC^2 = ${c}^2 - ${a}^2 = ${b * b}}$ et $AC = ${b}$ cm. L'élève trouve un côté plus long que l'hypoténuse : c'est impossible.`],
[`${RECT}, $BC = ${c}$ cm et $\\widehat{ABC} = ${g}^\\circ$.`, `$\\cos(${g}^\\circ) = \\dfrac{AC}{${c}}$, donc $AC = ${c} \\times \\cos(${g}^\\circ)$.`, 'Il fallait utiliser le sinus', ['droit', 'rien', ['Il fallait utiliser le théorème de Pythagore', 'Un seul côté est connu. Pour ce théorème, il en faut deux.']], `Pour l'angle $\\widehat{ABC}$, $[AC]$ est le côté opposé et $[BC]$ l'hypoténuse : $\\sin(${g}^\\circ) = \\dfrac{AC}{${c}}$, donc $AC = ${c} \\times \\sin(${g}^\\circ)$.`],
[`${PLAT}, $AM = ${x}$ cm, $AB = ${y}$ cm et $BC = ${s * z}$ cm.`, `${TH}$\\dfrac{${x}}{${y}} = \\dfrac{MN}{${s * z}}$, donc $MN = ${p * z}$ cm.`, TORT.para[0], ['MB', 'recip', 'rien'], 'Le théorème de Thalès demande deux droites parallèles. L\'énoncé ne dit rien de $(MN)$ et $(BC)$ : on ne peut pas calculer $MN$.'],
[`${PLAT}, $(MN) \\parallel (BC)$, $AM = ${x}$ cm, $AB = ${y}$ cm et $BC = ${s * z}$ cm.`, `${TH}$\\dfrac{${x}}{${y}} = \\dfrac{MN}{${s * z}}$, donc $MN = ${p * z}$ cm.`, TORT.rien[0], ['para', 'MB', 'recip'], `Les droites parallèles sont données : le théorème de Thalès s'applique, et $MN = ${p * z}$ cm.`],
[`${PLAT}, $(MN) \\parallel (BC)$, $AM = ${x}$ cm, $MB = ${y - x}$ cm et $BC = ${s * z}$ cm.`, `${TH}$\\dfrac{${x}}{${y - x}} = \\dfrac{MN}{${s * z}}$, donc $MN ${Number.isInteger(2 * MN) ? '=' : '\\approx'} ${nb(+MN.toFixed(1))}$ cm.`, 'Il fallait utiliser $AB$ au lieu de $MB$', ['para', 'recip', 'rien'], `Les côtés du grand triangle partent du sommet $A$ : $AB = ${x} + ${y - x} = ${y}$ cm. Alors $\\dfrac{${x}}{${y}} = \\dfrac{MN}{${s * z}}$ et $MN = ${p * z}$ cm.`],
[`${PLAT}, $AM = ${x}$ cm, $AB = ${y}$ cm, $AN = ${p * z}$ cm et $AC = ${s * z}$ cm.`, `$\\dfrac{${x}}{${y}} = \\dfrac{${p * z}}{${s * z}}$, donc, d'après le théorème de Thalès, $(MN) \\parallel (BC)$.`, TORT.recip[0], [['Les deux quotients ne sont pas égaux', `Calcule les produits en croix : $${x} \\times ${s * z}$ et $${y} \\times ${p * z}$. Que constates-tu ?`], 'MB', 'rien'], 'Le théorème part de droites parallèles pour calculer. Pour prouver qu\'elles sont parallèles, on cite la **réciproque** du théorème de Thalès.']
]);
return qcm({
title: 'Que reprocher à ce raisonnement ?', skill: 'Contrôler les conditions et le calcul', statement: `**Énoncé.** ${enonce}\n\n**Réponse d'un élève.** ${copie}\n\nQue peut-on lui reprocher ?`, bon, faux: faux.map((t) => TORT[t] || t),
hint1: 'Vérifie d\'abord ce que l\'énoncé donne : un angle droit ? des parallèles ? Vérifie ensuite le calcul.', hint2: 'Fais un schéma, puis place dessus les seules données de l\'énoncé.', solution
});
},
() => {
const [d, h, g] = pick([[6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [7.5, 10, 12.5]]), e = rnd(3, 8, [h, g - h]), sens = rnd(0, 1), k = 110 / h, A = [0, 110], B = [d * k, 110], D = [d * k, 0], v = (t) => `$${nb(t)}$ cm`;
return exo({
title: 'La paille dans le verre', skill: 'Trouver le triangle rectangle dans un objet',
statement: `Un verre cylindrique a un diamètre intérieur de ${v(d)} et une hauteur intérieure de ${v(h)}. Une paille droite ${sens ? `de ${v(g + e)} ` : ''}est posée dedans, le plus en biais possible.${fig(`Verre vu de côté : largeur ${txt(d)} cm, hauteur ${txt(h)} cm. La paille part d'un bord du fond, passe par le bord opposé en haut et dépasse.`, trait([0, 0], A, { c: C.gris, w: 4 }) + trait(A, B, { c: C.gris, w: 4 }) + trait(B, D, { c: C.gris, w: 4 }) + trait(A, vers(A, D, (g + e) * k), { c: C.orange, w: 4 }) + cote(A, B, `${txt(d)} cm`, D) + cote(A, [0, 0], `${txt(h)} cm`, B))}${sens ? 'Quelle longueur de paille dépasse du verre, en cm ?' : `Quelle doit être la longueur de la paille, en cm, pour qu'elle dépasse de ${v(e)} ?`}`,
answer: rep(sens ? e : g + e), hint1: 'Regarde seulement la partie de la paille qui est dans le verre. De quel triangle est-elle un côté ?', hint2: `Le fond et le bord du verre forment un angle droit : la partie dans le verre est l'hypoténuse.`,
solution: `Le fond et le bord du verre sont perpendiculaires. La partie de la paille dans le verre, $d$, est l'hypoténuse : c'est le théorème de Pythagore.\n\n$d^2 = ${nb(d)}^2 + ${nb(h)}^2 = ${nb(+(g * g).toFixed(2))}$, donc $d = ${nb(g)}$ cm.\n\n${sens ? `La partie qui dépasse mesure donc $${nb(g + e)} - ${nb(g)} = ${e}$ cm.` : `Il faut donc une paille de $${nb(g)} + ${e} = ${nb(g + e)}$ cm.`}`,
fautes: [{ a: rep(g), m: `C'est la partie de la paille qui est dans le verre. ${sens ? 'On demande celle qui dépasse.' : 'Il reste à ajouter ce qui dépasse.'}` }, { a: rep(sens ? g + e - h : h + e), m: 'Tu as placé la paille toute droite. En biais, la partie dans le verre est plus longue que la hauteur du verre.' }].concat(sens ? [] : [{ a: rep(d + h + e), m: 'Tu as ajouté le diamètre et la hauteur. La paille va tout droit : c\'est l\'hypoténuse d\'un triangle rectangle.' }])
});
},
() => {
const trig = rnd(0, 1), [l, g, e, h] = cherche(() => { const l = 10 * pick([15, 18, 20, 22, 24]), g = 2 * rnd(14, 24), e = 10 * rnd(8, 14); return [l, g, e, trig ? l * Math.cos(g / 2 * RD) : Math.sqrt(l * l - e * e / 4)]; }, (t) => net(t[3])), x = Math.round(h), demi = trig ? 100 * Math.tan(g / 2 * RD) : 100 * e / 2 / h;
const f = (t, m) => (Math.abs(Math.round(t) - x) > 1 ? [{ a: String(Math.round(t)), m }] : []);
return exo({
title: 'La hauteur d\'un escabeau', skill: 'Tracer la hauteur d\'un triangle isocèle pour obtenir un angle droit',
statement: `Les deux montants d'un escabeau mesurent chacun $${l}$ cm. Une fois ouvert, ${trig ? `ils font entre eux un angle de $${g}^\\circ$` : `ses pieds sont écartés de $${e}$ cm au sol`}.${triangle({ B: [-demi, 0], C: [demi, 0], A: [0, 100] }, Object.assign({ codes: { AB: 1, AC: 1 }, l: 200, h: 150 }, trig ? { cotes: { AB: `${l} cm` }, dit: `Triangle ABC, AB = AC = ${l} cm, angle A : ${g}°.`, plus: (P) => angle(P.A, P.B, P.C, `${g}°`, { r: 15 / Math.tan(g / 2 * RD) - 9 }) } : { cotes: { AB: `${l} cm`, BC: `${e} cm` } }))}À quelle hauteur est son sommet $A$, en cm ? Arrondir à l'unité.`,
answer: String(x), hint1: 'Il n\'y a pas encore d\'angle droit. Quelle droite faut-il tracer pour en avoir un ?', hint2: `La hauteur issue de $A$ coupe $[BC]$ en son milieu${trig ? ' et partage l\'angle en deux angles égaux' : ''}.`,
solution: `On trace la hauteur $[AH]$. Le triangle est isocèle en $A$ : $H$ est le milieu de $[BC]$${trig ? ` et l'angle $\\widehat{BAH}$ mesure $${g}^\\circ : 2 = ${g / 2}^\\circ$` : ''}. Le triangle $ABH$ est rectangle en $H$.\n\n${trig ? `On connaît un angle aigu et l'hypoténuse : c'est la trigonométrie. $\\cos(${g / 2}^\\circ) = \\dfrac{AH}{${l}}$, donc $\{AH = ${l} \\times \\cos(${g / 2}^\\circ)}$, soit environ $${x}$ cm.` : `On connaît deux côtés : c'est le théorème de Pythagore.\n\n$AH^2 = ${l}^2 - ${e / 2}^2 = ${nb(l * l - e * e / 4)}$, donc $AH \\approx ${x}$ cm.`}`,
fautes: trig ? [...f(l * Math.cos(g * RD), `Tu as utilisé l'angle entier. Dans le triangle rectangle, l'angle en $A$ est deux fois plus petit.`), ...f(l * Math.sin(g / 2 * RD), 'C\'est la moitié de l\'écart entre les pieds. La hauteur est le côté adjacent à l\'angle : quel rapport l\'utilise ?')]
: [...f(Math.sqrt(l * l - e * e), `Tu as utilisé tout l'écart. Dans le triangle rectangle, le côté au sol va seulement jusqu'au milieu de $[BC]$.`), ...f(Math.hypot(l, e / 2), `Tu as ajouté les carrés. Or le montant est l'hypoténuse : la hauteur est plus petite que $${l}$ cm.`)]
});
}
],
4: [
() => {
const [a, b, c] = pick(TRIPLETS), g = Math.round(Math.acos(a / c) / RD), [AB, AC, BC, AM, MN] = pick([[6, 8, 10, 3, 5], [9, 12, 15, 3, 5], [12, 9, 15, 4, 5], [8, 6, 10, 4, 5], [12, 16, 20, 9, 15], [16, 12, 20, 4, 5], [10, 24, 26, 5, 13]]), [p, s] = pick([[1, 3], [2, 5], [3, 5], [3, 4]]), i = rnd(2, 4), j = cherche(() => rnd(2, 5), (t) => t !== i), z = rnd(Math.max(i, j), i + j - 1);
const thales = '$\\dfrac{AM}{AB} = \\dfrac{MN}{BC}$', fin = (x, y, w, r) => [`On remplace : $\\dfrac{${x}}{${y}} = \\dfrac{MN}{${w}}$.`, `Donc $MN = \\dfrac{${x} \\times ${w}}{${y}} = ${r}$ cm.`];
const [donnees, but, etapes, retenir] = pick([
[`$ABC$ est rectangle en $A$, $M \\in [AB]$, $N \\in [AC]$ et $(MN) \\parallel (BC)$. On sait que $AB = ${AB}$ cm, $AC = ${AC}$ cm et $AM = ${AM}$ cm.`, '$MN$', [`$ABC$ est rectangle en $A$ : d'après le théorème de Pythagore, $BC^2 = ${AB}^2 + ${AC}^2$.`, `$BC^2 = ${BC * BC}$, donc $BC = ${BC}$ cm.`, `On connaît maintenant $BC$. Comme $(MN) \\parallel (BC)$, d'après le théorème de Thalès, ${thales}.`, ...fin(AM, AB, BC, MN)], 'On calcule d\'abord la longueur qui manque dans les quotients de Thalès.'],
[`Dans un triangle $EFG$, $EF = ${a}$ cm, $FG = ${b}$ cm et $EG = ${c}$ cm.`, 'l\'angle $\\widehat{FEG}$', [`Le plus grand côté est $[EG]$. D'une part, $EG^2 = ${c}^2 = ${c * c}$.`, `D'autre part, $\{EF^2 + FG^2} = \{${a}^2 + ${b}^2 = ${c * c}}$.`, 'Les deux résultats sont égaux : d\'après la réciproque du théorème de Pythagore, $EFG$ est rectangle en $F$.', `Dans ce triangle rectangle, $\{\\cos(\\widehat{FEG}) = \\dfrac{EF}{EG} = ${fr(a, c)}}$.`, `Avec la calculatrice, $\\widehat{FEG} \\approx ${g}^\\circ$.`], 'On prouve l\'angle droit avant d\'écrire un cosinus.'],
[`Dans un triangle $ABC$, $M \\in [AB]$, $N \\in [AC]$, $AM = ${p * i}$ cm, $AB = ${s * i}$ cm, $AN = ${p * j}$ cm, $AC = ${s * j}$ cm et $BC = ${s * z}$ cm.`, '$MN$', [`On calcule séparément : $\\dfrac{AM}{AB} = ${frac(p, s)}$ et $\\dfrac{AN}{AC} = ${frac(p, s)}$.`, 'Les quotients sont égaux et les points sont alignés dans le même ordre : d\'après la réciproque du théorème de Thalès, $(MN) \\parallel (BC)$.', `On sait maintenant que les droites sont parallèles : d'après le théorème de Thalès, ${thales}.`, ...fin(p, s, s * z, p * z)], 'On prouve que les droites sont parallèles avant de les utiliser pour calculer.']
]);
return ordre({ titre: 'Une rédaction à deux outils', competence: 'Enchaîner deux outils dans une rédaction', sujet: `${donnees}\n\nVoici, dans le désordre, le calcul de ${but}.`, etapes, retenir, redaction: true, indice: 'Quelle étape n\'utilise que les données de l\'énoncé ? Les mots « donc », « maintenant » et « ce triangle » renvoient à une étape déjà écrite.' });
},
() => {
const q = prenom(), [h, H, n, m] = pick([[1.5, 4.5, 1, 3], [1.6, 4.8, 1, 3], [1.8, 5.4, 1, 3], [1.5, 6, 1, 4], [1.2, 4.8, 1, 4], [1.6, 4, 2, 5], [1.8, 4.5, 2, 5]]), d = pick({ 3: [2, 3, 4, 5, 6, 7], 4: [3, 4.5, 6, 7.5, 9], 5: [3, 4.5, 6, 9] }[m]), x = n * d / (m - n), X = (t) => t * 230 / (d + x), Y = (t) => -t * 130 / H, v = (t) => `$${nb(t)}$ m`;
return exo({
title: 'L\'ombre sous un lampadaire', skill: 'Mettre en équation une situation de Thalès',
statement: `Un lampadaire de ${v(H)} éclaire une rue horizontale. ${q.nom} mesure ${v(h)} et se tient debout à ${v(d)} du pied du lampadaire.${fig(`Rue horizontale. Lampadaire vertical de ${txt(H)} m. À ${txt(d)} m de son pied, une personne verticale de ${txt(h)} m. Un rayon part du haut du lampadaire, passe par le haut de la tête et touche le sol au bout de l'ombre, cherchée.`,
                trait([-14, 0], [X(d + x) + 14, 0], { c: C.gris }) + trait([0, Y(H)], [X(d + x), 0], { c: C.orange, d: '6 5' }) + trait([0, 0], [0, Y(H)], { w: 4 }) + cercle(0, Y(H), 5, { fond: C.orange, f: 1, c: C.orange }) + trait([X(d), 0], [X(d), Y(h)], { c: C.bleu, w: 4 }) + trait([X(d), 0], [X(d + x), 0], { c: C.rouge, w: 4 }) + cote([0, 0], [0, Y(H)], `${txt(H)} m`, [90, 0]) + cote([X(d), 0], [X(d), Y(h)], `${txt(h)} m`, [X(d + x), 0], { c: C.bleu }) + cote([0, 0], [X(d), 0], `${txt(d)} m`, [0, -90]) + cote([X(d), 0], [X(d + x), 0], '?', [X(d), -90], INC))}Quelle est la longueur de son ombre au sol, en m ?`,
answer: rep(x), hint1: 'Le lampadaire et la personne sont verticaux : que peut-on dire de ces deux droites ?', hint2: `Appelle $x$ la longueur de l'ombre. Le côté du grand triangle va du lampadaire jusqu'au bout de l'ombre : $x + ${nb(d)}$.`,
solution: `Le lampadaire et la personne sont verticaux, donc parallèles : c'est le théorème de Thalès. On note $x$ la longueur de l'ombre. Dans le grand triangle, le côté au sol mesure $x + ${nb(d)}$.\n\n$\\dfrac{x}{x + ${nb(d)}} = ${frac(h, H)} = ${frac(n, m)}$, donc $${m}x = ${n > 1 ? `${n}(x + ${nb(d)})` : `x + ${nb(d)}`}$.\n\n$${m - n}x = ${nb(n * d)}$, donc $x = ${nb(x)}$ m.`,
fautes: [{ a: rep(+(d * n / m).toFixed(2)), m: `Tu as pris $${nb(d)}$ m pour le côté du grand triangle. Ce côté va du lampadaire jusqu'au bout de l'ombre.` }, { a: rep(d + x), m: 'C\'est la distance du lampadaire au bout de l\'ombre. On demande l\'ombre seule.' }]
});
},
() => {
const [objet, L, l, tailles] = pick([['L\'écran d\'un téléviseur', 16, 9, [80, 102, 109, 127, 140, 165]], ['L\'écran d\'un ordinateur portable', 16, 10, [34, 36, 39, 41, 44]], ['L\'écran d\'une tablette', 4, 3, [20, 23, 26, 28, 33]]]), u = rnd(0, 1), k = u ? l : L, r = Math.hypot(L, l), quoi = (t) => (t ? 'hauteur' : 'largeur'), exact = Number.isInteger(r);
const D = cherche(() => pick(tailles), (t) => net(t * k / r, 0.1) && Math.round(t * k / +r.toFixed(1)) === Math.round(t * k / r)), x = Math.round(D * k / r), autre = Math.round(D * (L + l - k) / r), racine = exact ? String(r) : `\\sqrt{${L * L + l * l}}`;
return exo({
title: 'Les dimensions d\'un écran', skill: 'Construire soi-même la figure utile',
statement: `${objet} a une diagonale de $${D}$ cm et un format ${L}:${l} : sa largeur et sa hauteur sont proportionnelles à $${L}$ et $${l}$.${fig(`Écran rectangulaire. Diagonale : ${D} cm. ${quoi(u)[0].toUpperCase() + quoi(u).slice(1)} : ?.`, polygone([[0, 0], [190, 0], [190, 190 * l / L], [0, 190 * l / L]], { fond: C.bleu, f: 0.1, w: 3 }) + trait([0, 190 * l / L], [190, 0], BLEU) + cote([0, 190 * l / L], [190, 0], `${D} cm`, [190, 190], { c: C.bleu }) + (u ? cote([190, 0], [190, 190 * l / L], '?', [0, 0], INC) : cote([0, 190 * l / L], [190, 190 * l / L], '?', [0, 0], INC)))}Quelle est sa ${quoi(u)}, en cm ? Arrondir à l'unité.`,
answer: String(x), hint1: `Imagine un petit rectangle de $${L}$ cm sur $${l}$ cm, posé dans un coin de l'écran. Quelle est sa diagonale ?`, hint2: `La diagonale du petit rectangle mesure $${racine}$ cm. Les deux rectangles ont le même format : quel théorème relie leurs longueurs ?`,
solution: `Un rectangle de $${L}$ cm sur $${l}$ cm a le même format. D'après le théorème de Pythagore, sa diagonale $d$ vérifie $d^2 = ${L}^2 + ${l}^2 = ${L * L + l * l}$, donc $d = ${racine}$ cm.\n\nPosé dans un coin de l'écran, il a ses côtés parallèles à ceux de l'écran, et sa diagonale est sur celle de l'écran. D'après le théorème de Thalès, le quotient des ${quoi(u)}s est égal au quotient des diagonales, $\\dfrac{${D}}{${racine}}$.\n\nLa ${quoi(u)} est ${`$${exact ? `\\dfrac{${k} \\times ${D}}{${racine}}` : `{${k} \\times \\dfrac{${D}}{${racine}}}`}`} ${exact && (k * D) % r === 0 ? '=' : '\\approx'} ${x}$ cm.\n\n**Autre méthode.** La tangente de l'angle entre la diagonale et la largeur vaut $\\dfrac{${l}}{${L}}$. On calcule cet angle, puis la ${quoi(u)} avec son ${u ? 'sinus' : 'cosinus'}.`,
fautes: [{ a: String(Math.round(D * k / (L + l))), m: `Tu as partagé la diagonale en $${L} + ${l}$ parts. Or elle est plus courte que la largeur et la hauteur mises bout à bout.` }, { a: String(autre), m: `C'est la ${quoi(!u)} de l'écran. On demande la ${quoi(u)}.` }].filter((f) => Math.abs(f.a - x) > 1)
});
},
() => {
const k = 5 * rnd(1, 6), [x, y] = melange([3 * k, 4 * k]), z = 5 * k, h = 12 * k / 5, quoi = pick(['une ferme', 'une maison', 'une serre', 'une fontaine']);
return exo({
title: 'Le tuyau le plus court', skill: 'Prouver un angle droit, puis s\'en servir',
statement: `Une conduite d'eau droite va de $B$ à $C$. On veut y raccorder ${quoi}, située en $A$, avec le tuyau **le plus court possible**.${triangle({ B: [0, 0], C: [z, 0], A: [x * x / z, h] }, { cotes: { AB: `${x} m`, AC: `${y} m`, BC: `${z} m` }, l: 230, h: 120 })}Quelle est la longueur du tuyau, en m ?`,
answer: String(h), hint1: 'Le plus court chemin d\'un point à une droite lui est perpendiculaire. Trace-le et code l\'angle droit.', hint2: 'Prouve d\'abord que $ABC$ est rectangle. L\'angle en $B$ est alors un angle aigu de deux triangles rectangles.',
solution: `Le plus court chemin de $A$ à la droite $(BC)$ est la hauteur $[AH]$ du triangle.\n\n**Un angle droit à prouver.** D'une part, $${z}^2 = ${nb(z * z)}$. D'autre part, $${x}^2 + ${y}^2 = ${nb(z * z)}$. D'après la réciproque du théorème de Pythagore, $ABC$ est rectangle en $A$.\n\n**Deux fois le même sinus.** Dans $ABC$, $[AC]$ est le côté opposé à $\\widehat{B}$ et $[BC]$ l'hypoténuse : $\\sin(\\widehat{B}) = ${frac(y, z)} = ${fr(y, z)}$.\n\nDans $ABH$, rectangle en $H$, $\\sin(\\widehat{B}) = \\dfrac{AH}{${x}}$.\n\nDonc $AH = ${x} \\times ${fr(y, z)} = ${h}$ m.\n\n**Contrôle.** L'aire de $ABC$ se calcule de deux façons : $${x} \\times ${y} : 2 = ${nb(x * y / 2)}$ et $${z} \\times ${h} : 2 = ${nb(x * y / 2)}$.`,
fautes: [{ a: [String(3 * k), String(4 * k)], m: 'On peut faire plus court : le chemin perpendiculaire à $(BC)$ est plus court que $[AB]$ et que $[AC]$.' }, { a: rep(z / 2), m: 'C\'est la moitié de $BC$. Le plus court chemin part de $A$ et arrive sur $(BC)$ à angle droit.' }, { a: rep(x * y / 2), m: 'C\'est l\'aire du triangle $ABC$. Elle peut servir : l\'aire vaut aussi $BC \\times AH : 2$.' }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["G2bis"] = "4f615e";
