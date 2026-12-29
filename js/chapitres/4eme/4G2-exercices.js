// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/4N2.js, js/familles/4N1.js, js/familles/4N3.js, js/familles/4N4.js, js/familles/4N5.js, js/familles/4G1.js, js/familles/4G2.js, js/familles/4G3.js, js/familles/4G4.js, js/familles/4D1.js, js/familles/4D2.js, js/familles/4P1.js, js/familles/4P2.js, js/familles/4A1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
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
generate4G2(tier = 1, mastery = 0) {
return this._h4_run('4G2', tier, mastery);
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
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_4G2() {
const m = rnd(3, 9), h = 2 * m, autre = Math.random() < 0.5;
if (Math.random() < 0.5) {
return {
type: 'relations', sujet: 'droite des milieux', intro: `**Pour aller plus loin** (non exigible en 4e).\n\nDans un triangle $ABC$, $M$ est le milieu de $[AB]$, $N$ celui de $[AC]$, et $MN = ${m}$ cm. ${nom()} cherche $BC$.`, fausse: autre ? 3 : 2, v: { MN: m, BC: h },
lignes: [{ t: '$M$ et $N$ sont les milieux de deux côtés, donc $(MN)$ est parallèle à $(BC)$.', c: null }, autre ? { t: '$[MN]$ mesure la moitié de $[BC]$ : $BC = 2 \\times MN$.', c: 'BC = 2*MN' } : { t: 'La droite des milieux donne $BC = MN \\div 2$.', c: 'BC = MN/2' }, `$BC = ${autre ? m + 2 : dec(m / 2)}$`],
pourquoi: autre ? `La formule est juste, mais $2 \\times ${m}$ est une multiplication, et non une addition.` : 'C\'est $MN$ qui vaut la moitié de $BC$ : le petit segment est le segment des milieux.',
correction: `$BC = 2 \\times ${m} = ${h}$ cm.`,
demande: 'Combien mesure $BC$, en centimètres ?', reponse: h, cible: 'BC',
indice: 'Sur une figure, lequel des deux segments est le plus long ?', indice2: 'Le segment qui joint deux milieux mesure la moitié du troisième côté.'
};
}
return {
type: 'relations', sujet: 'cercle circonscrit', intro: `**Pour aller plus loin** (non exigible en 4e).\n\nLe triangle $ABC$ est rectangle en $A$ et $BC = ${h}$ cm. $O$ est le centre de son cercle circonscrit. ${nom()} cherche $OA$.`, fausse: autre ? 1 : 2, v: { BC: h, OA: m, OB: m },
lignes: (autre ? [{ t: '$[OB]$ est un diamètre du cercle : $OB = BC$.', c: 'OB = BC' }, { t: '$A$ et $B$ sont sur le cercle de centre $O$ : $OA = OB$.', c: 'OA = OB' }] : [{ t: '$O$ est le milieu de l\'hypoténuse $[BC]$ : $OB = BC \\div 2$.', c: 'OB = BC/2' }, { t: '$[OA]$ est un diamètre du cercle : $OA = BC$.', c: 'OA = BC' }]).concat(`$OA = ${h}$`),
pourquoi: `$O$ est le centre et $${autre ? 'B' : 'A'}$ est un point du cercle : $[O${autre ? 'B' : 'A'}]$ est un **rayon**.`,
correction: `$OA = OB = ${h} \\div 2 = ${m}$ cm.`,
demande: 'Combien mesure $OA$, en centimètres ?', reponse: m, cible: 'OA',
indice: 'Trace le cercle : quel segment est un diamètre ?', indice2: 'Un rayon relie le centre à un point du cercle.'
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
const frac = G.atelier.frac;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const ordre = G.atelier.ordre;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const polygone = G.atelierFigures.polygone;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const droit = G.atelierFigures.droit;
const angle = G.atelierFigures.angle;
const code = G.atelierFigures.code;
const cercle = G.atelierFigures.cercle;
const point = G.atelierFigures.point;
const nom = G.atelierFigures.nom;
const rect = G.atelierFigures.rect;
const seules = (liste, juste) => {
const v = (x) => Number(String(x).replace(',', '.')), tous = liste.flatMap((f) => [...new Set([].concat(f.a).map(String))]);
return liste.map((f) => ({ m: f.m, a: [].concat(f.a).filter((x) => x instanceof RegExp || isNaN(v(x)) || (v(x) !== juste && tous.filter((y) => v(y) === v(x)).length === 1)) })).filter((f) => f.a.length);
};
const PLUS = '**Pour aller plus loin** (non exigible en 4e).\n\n';
const RAD = Math.PI / 180, dix = (x) => Math.round(x * 10) / 10;
const net = (x, p = 10) => { const f = (x * p) % 1; return Math.abs(f - 0.5) > 0.06; };
const sur = (P, Q, t) => [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t];
const trait = (P, Q, c, w = 2.6, d) => L(P[0], P[1], Q[0], Q[1], { c, w, d });
const gras = (P, s) => T(P[0], P[1], s, { g: 700, h: 1 });
const cos = (a) => Math.cos(a * RAD);
const LETTRES = [['R', 'S', 'T', 'U', 'V'], ['E', 'F', 'G', 'K', 'L'], ['O', 'P', 'Q', 'I', 'J'], ['H', 'K', 'L', 'M', 'N']];
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_4G2(q, o) {
if (q.fautes && /droite des milieux et parallélisme|distance du centre|troisième côté via|périmètre et droite|après Pythagore|: théorème de la droite/i.test(q.title)) return [];
const enonce = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ').replace(/non exigible en 4e/g, '');
const N = o.nombres(enonce), [a, b, c] = N, d = (x, n = 4) => o.decimal(x, n), t = q.title.replace(/^(Défi, p|P)our aller plus loin : /, '').replace(/^Défi : /, '');
const juste = Number(String(q.answer).replace(',', '.'));
const angleDe = (q.statement.match(/widehat\{(\w)(\w)(\w)\}/) || []).slice(1);
const RAYON = 'C\'est la longueur d\'un diamètre du cercle. Un rayon va du centre à un point du cercle.';
const QUOT = 'Calcule séparément les deux quotients, sous forme décimale ou simplifiée, puis compare-les de nouveau.';
const CAS = [
{ a: /trois côtés/, m: 'Compte les côtés cités : pour ce cas, il faut trois égalités de longueurs, et aucune égalité d\'angles.' },
{ a: /angle compris/, m: 'Ce cas demande deux côtés et un angle. Le sommet de cet angle doit être commun aux deux côtés cités.' },
{ a: /côté compris/, m: 'Ce cas demande deux angles et un côté. Les extrémités de ce côté doivent être les sommets des deux angles cités.' },
{ a: /Aucun|^Non/, m: 'Compte les côtés et les angles cités, puis regarde leur place : retrouves-tu l\'un des trois cas du cours ?' }
];
const liste = () => { switch (t) {
case 'Réciproque de Thalès : les droites sont-elles parallèles ?': case 'Réciproque de Thalès : comparer deux quotients': case 'Réciproque de Thalès : démontrer un parallélisme':
return [
{ a: /mesurer des angles/, m: 'Pas besoin d\'angles : les longueurs données sur deux côtés du triangle permettent de comparer deux quotients.' },
{ a: /sans connaître/, m: 'Le troisième quotient n\'est pas utile : les longueurs données sur deux côtés du triangle permettent déjà de répondre.' },
{ a: /d'après le théorème de Thalès/, m: 'Le théorème part de droites qu\'on sait déjà parallèles. Ici, le parallélisme est justement ce qu\'on cherche.' },
{ a: /^Oui|^Non/, m: t === 'Réciproque de Thalès : comparer deux quotients' ? 'Refais les deux divisions. Chaque quotient va du sommet commun jusqu\'au point, puis on divise par le côté entier.' : QUOT }
];
case 'Théorème de Thalès : longueur du segment parallèle':
return [
{ a: d(c - (b - a)), m: 'Tu as enlevé la même longueur à chaque côté. Dans une réduction, on multiplie toutes les longueurs par le même nombre.' },
{ a: [d(b * c / a), d(a * b / c)], m: 'Un des quotients est à l\'envers. Écris les longueurs du petit triangle en haut, partout, puis contrôle : le petit triangle a les côtés les plus courts.' }
];
case 'Théorème de Thalès : produit en croix': case 'Théorème de Thalès : calculer une longueur': case 'Réciproque de Thalès : où placer le point ?':
return [{ a: [a * b / c, a * c / b, b * c / a].filter((x) => Math.abs(x - juste) > 1e-9).map((x) => d(x)), m: 'Le produit en croix ne correspond pas aux bons quotients. Écris le petit triangle en haut et le grand en bas, partout, avant de remplacer.' }];
case 'Cas d\'égalité : reconnaître le bon cas': case 'Cas d\'égalité : les données suffisent-elles ?':
return CAS;
case 'Écrire un cosinus': {
const S = angleDe[1], D = (q.statement.match(/rectangle en \$(\w)/) || [])[1], hyp = angleDe.filter((x) => x !== D).sort().join(''), cl = (x) => x.split('').sort().join('');
return q.options.filter((x, i) => i !== q.correctIndex).map((x) => {
const [h, k] = (x.match(/dfrac\{(\w+)\}\{(\w+)\}/) || []).slice(1).map(cl);
return { a: x, m: h === hyp ? 'L\'hypoténuse est en haut. Dans un cosinus, elle est toujours en bas, car c\'est le plus grand côté.' : k === hyp ? `L'hypoténuse est bien en bas. Mais le côté du haut ne touche pas $${S}$ : c'est le côté opposé à l'angle.` : 'L\'hypoténuse n\'apparaît pas dans ce quotient. Repère-la d\'abord : elle est en face de l\'angle droit.' };
});
}
case 'Repérer le côté adjacent': {
const D = (q.statement.match(/rectangle en \$(\w)/) || [])[1];
return q.options.filter((x, i) => i !== q.correctIndex).map((x) => ({ a: x, m: x.includes(D) ? `Ce côté ne touche pas le sommet $${angleDe[1]}$ de l'angle : c'est le côté opposé.` : 'Ce côté est en face de l\'angle droit : c\'est l\'hypoténuse. Le côté adjacent est l\'autre côté de l\'angle.' }));
}
case 'Triangles égaux : côté homologue': case 'Triangles égaux : démontrer, puis en déduire un côté':
return [{ a: N.filter((x) => x !== juste).map((x) => d(x)), m: 'Cette longueur est celle d\'un autre côté. Associe les sommets un par un, puis cherche le côté qui joint les deux sommets homologues.' }];
case 'Rayon du cercle circonscrit': case 'Rayon du cercle circonscrit à un triangle rectangle': case 'rayon du cercle circonscrit': case 'rayon du cercle circonscrit à un triangle rectangle':
return [{ a: d(a), m: RAYON }, { a: d(2 * a), m: 'Tu as doublé l\'hypoténuse. L\'hypoténuse est un diamètre : le rayon est plus court.' }];
case 'longueur de l\'hypoténuse via le cercle circonscrit':
return [{ a: d(a), m: 'C\'est le rayon du cercle. L\'hypoténuse est un diamètre du cercle : elle traverse tout le cercle.' }, { a: d(a / 2), m: 'Tu as divisé le rayon par deux. L\'hypoténuse est un diamètre : elle est plus longue que le rayon.' }];
case 'Valeur exacte d\'un cosinus':
return [{ a: o.fraction(b, c), m: 'Tu as pris le côté opposé à l\'angle. Le côté adjacent est celui qui touche le sommet de l\'angle.' }, { a: o.fraction(a, b), m: 'Il manque l\'hypoténuse : dans un cosinus, elle est toujours en bas.' }];
case 'segment joignant les milieux de deux côtés': case 'théorème de la droite des milieux':
return [{ a: d(2 * a), m: 'Tu as doublé. Sur la figure, le segment des milieux est-il plus long ou plus court que le troisième côté ?' }, { a: d(a), m: 'C\'est la longueur du troisième côté. Le segment des milieux lui est parallèle, mais il est plus court.' }];
case 'calcul du troisième côté via les milieux': case 'Corriger l\'erreur : droite des milieux':
return [{ a: d(a + 2), m: 'Tu as ajouté deux centimètres. « Deux fois plus long » se calcule avec une multiplication.' }, { a: d(a / 2), m: 'Tu as divisé par deux. Le troisième côté est plus long que le segment qui joint les milieux.' }, { a: d(a), m: 'C\'est la longueur du segment des milieux. Le troisième côté lui est parallèle, mais il est plus long.' }];
case 'position du centre du cercle circonscrit':
return [
{ a: /^Le point|sommet de l'angle droit/, m: 'Ce sommet est sur le cercle : il ne peut pas en être le centre. Le centre est à la même distance des trois sommets.' },
{ a: /intérieur/, m: 'C\'est le cas d\'un triangle dont tous les angles sont aigus. Ici, un des côtés est un diamètre du cercle.' },
{ a: /segment|côtés de l'angle droit/, m: 'Ce milieu est celui d\'un côté de l\'angle droit. Quel côté d\'un triangle rectangle est un diamètre du cercle ?' }
];
case 'Calculer un angle avec le cosinus':
return [{ a: d(90 - juste), m: 'C\'est la mesure de l\'autre angle aigu. As-tu bien pris le côté adjacent, et la touche $\\cos^{-1}$ ?' }, { a: [d(a / b, 1), d(a / b, 2), d(a / b, 3)], m: 'C\'est une valeur du cosinus, pas celle de l\'angle. Il reste à utiliser la touche $\\cos^{-1}$.' }];
case 'L\'angle d\'une échelle avec le sol':
return [{ a: d(90 - juste), m: 'C\'est l\'angle entre l\'échelle et le mur. On demande l\'angle avec le sol.' }];
case 'Choisir le bon calcul':
return [
{ a: /dfrac\{\\cos/, m: 'Remplace dans l\'égalité du cosinus : le côté cherché est divisé par l\'hypoténuse. Pour l\'isoler, faut-il multiplier ou diviser ?' },
{ a: /dfrac\{\d+\}\{\\cos/, m: 'Ce calcul donne un résultat plus long que l\'hypoténuse : c\'est impossible pour un côté de l\'angle droit.' },
{ a: /times/, m: 'Le cosinus se calcule pour un angle, en degrés, et non pour une longueur : les deux nombres ont été échangés.' }
];
case 'Calculer un côté adjacent':
return [
{ a: [d(dix(a / cos(b)), 1)], m: 'Tu as divisé par le cosinus. Le résultat est plus long que l\'hypoténuse : c\'est impossible.' },
{ a: [d(dix(a * Math.sin(b * RAD)), 1)], m: 'C\'est la longueur du côté opposé à cet angle. Le cosinus donne le côté qui touche le sommet de l\'angle.' }
];
case 'Calculer une hypoténuse':
return [{ a: [d(dix(a * cos(b)), 1)], m: 'Tu as multiplié par le cosinus. Le résultat est plus court que le côté donné, alors que l\'hypoténuse est le plus long côté.' }];
case 'médiane issue de l\'angle droit': case 'longueur de la médiane issue de l\'angle droit': case 'distance du centre du cercle aux sommets': case 'Corriger l\'erreur : cercle circonscrit':
return [{ a: d(a), m: 'C\'est la longueur de l\'hypoténuse, donc d\'un diamètre. Le segment cherché part du centre : c\'est un rayon.' }, { a: d(2 * a), m: 'Tu as doublé l\'hypoténuse. Le segment cherché est un rayon du cercle, plus court que le diamètre.' }];
case 'parallèle passant par un milieu':
return [{ a: d(a), m: 'C\'est la longueur de tout le côté. Le point où la parallèle coupe ce côté est entre ses extrémités.' }, { a: d(2 * a), m: 'Tu as doublé. Le segment cherché est une partie du côté donné : il est plus court.' }];
case 'réciproque de la médiane':
return [
{ a: /quilatéral/, m: 'Rien ne dit que les trois côtés ont la même longueur. Compare plutôt la médiane avec la moitié du côté qu\'elle coupe.' },
{ a: /isocèle/, m: 'La médiane n\'est pas un côté du triangle. Compare sa longueur avec la moitié du côté qu\'elle coupe.' },
{ a: /savoir|pas rectangle/, m: 'Calcule la moitié du côté coupé par la médiane, puis compare avec la médiane. Que dit le cours ?' },
{ a: /rectangle/, m: 'Compare la médiane avec la moitié du côté qu\'elle coupe, puis repère le sommet d\'où part cette médiane.' }
];
case 'droite des milieux et parallélisme':
return [
{ a: /perpendiculaires/, m: 'Rien ne parle ici d\'angle droit. Quelle propriété du cours utilise deux milieux ?' },
{ a: /sécantes|se coupent/, m: 'La droite passe par deux points donnés, qui ne sont pas sur le troisième côté. Relis ce qu\'on sait de chacun de ces points.' },
{ a: /rien affirmer/, m: 'Relis l\'énoncé : que sait-on de chacun des deux points ? Aucune mesure n\'est nécessaire.' },
{ a: /parallèles/, m: 'Le théorème de la droite des milieux demande deux milieux. Relis ce que l\'énoncé dit de chaque point.' }
];
case 'périmètre du triangle formé avec deux milieux':
return [{ a: d(a + b + c), m: 'C\'est le périmètre du grand triangle. On demande celui du petit.' }, { a: d(a / 2 + b / 2 + c), m: 'Tu as gardé le troisième côté en entier. Le segment qui joint les deux milieux est plus court que lui.' }];
case 'droite des milieux et angles correspondants':
return [{ a: d(180 - a), m: 'Ces deux angles ne sont pas supplémentaires. Repère leur position par rapport aux deux parallèles et à la sécante.' }, { a: d(a / 2), m: 'Les longueurs sont divisées par deux, mais pas les angles : une réduction ne change pas les angles.' }];
case 'Réciproque de Thalès : quelle longueur reste-t-il ?':
return [{ a: d(c * a / (a + b)), m: 'C\'est la distance du sommet commun au point. On demande l\'autre morceau du côté.' }];
case 'Cosinus et triangles emboîtés':
return [{ a: d(c * a / b), m: 'Un des quotients est à l\'envers. Dans chaque triangle, le côté adjacent est en haut et l\'hypoténuse en bas.' }, { a: d(b - (a - c)), m: 'Tu as enlevé la même longueur aux deux côtés. Écris plutôt l\'égalité des deux cosinus.' }];
case 'Triangles égaux dans un triangle isocèle':
return [{ a: d(180 - 2 * a), m: 'C\'est l\'angle entier au sommet du triangle isocèle. On en demande seulement une partie.' }, { a: d(a), m: 'C\'est l\'angle à la base. Utilise la somme des angles dans l\'un des deux petits triangles.' }];
case 'Théorème de Thalès : terminer par une soustraction':
return [{ a: d(a * c / b), m: 'Le théorème de Thalès est bien utilisé. Il reste à trouver l\'autre morceau du côté.' }];
case 'Théorème de Thalès : calculer d\'abord un côté':
return [{ a: d(c * b / a), m: 'C\'est le morceau qui reste, et non le côté entier. On écrit le quotient avec le côté entier, depuis le sommet commun.' }];
case 'Théorème de Thalès : côté en deux morceaux':
return [{ a: d(a * c / b), m: 'Tu as divisé par un morceau du côté. Il faut le côté entier, depuis le sommet commun.' }];
case 'périmètre et droite des milieux':
return [{ a: d(2 * a), m: 'Tu as doublé. Le petit triangle est à l\'intérieur du grand : son périmètre est plus petit.' }, { a: d(a / 4), m: 'C\'est l\'aire qui est divisée par quatre. Chaque côté du petit triangle mesure la moitié d\'un côté du grand.' }, { a: d(a), m: 'C\'est le périmètre du grand triangle. Compare un côté du petit triangle avec le côté du grand qui lui est parallèle.' }];
case 'rayon du cercle circonscrit après Pythagore':
return [{ a: d(2 * juste), m: 'C\'est l\'hypoténuse, donc un diamètre du cercle. On demande le rayon.' }, { a: d((a + b) / 2), m: 'Tu as additionné les côtés de l\'angle droit. L\'hypoténuse se calcule avec les carrés, grâce au théorème de Pythagore.' }];
case 'Triangles égaux : périmètre du second triangle': case 'Triangles égaux : se ramener au cas d\'égalité':
return [{ a: [d(a + b), d(b + c), d(a + c)], m: 'Tu as additionné deux longueurs seulement. Le périmètre est la somme des trois côtés.' }, { a: d(2 * (a + b + c)), m: 'C\'est le périmètre des deux triangles ensemble. On en demande un seul.' }];
case 'Trouver l\'erreur : droite des milieux': case 'Trouver l\'erreur : cercle circonscrit':
return ['1', '2', '3'].filter((x) => x !== q.answer).map((x) => ({ a: x, m: x < q.answer ? 'Cette ligne est juste. Compare-la avec la propriété du cours, puis relis les lignes suivantes.' : 'On cherche la première ligne fausse. Vérifie aussi les lignes placées avant celle-ci.' }));
case 'triangles égaux dans un parallélogramme':
return [{ a: d(a), m: 'Cet angle est égal à l\'angle opposé du parallélogramme, pas à l\'angle voisin.' }, { a: d((180 - a) / 2), m: 'La diagonale ne partage pas l\'angle en deux parties égales. Additionne les deux angles, sans les séparer.' }];
case 'quadrilatère des milieux':
return [{ a: d((a + b) / 2), m: 'C\'est la moitié du périmètre : tu as compté un seul côté de chaque longueur. Un quadrilatère a quatre côtés.' }, { a: d(2 * (a + b)), m: 'Chaque côté joint deux milieux : il mesure la moitié d\'une diagonale, et non une diagonale entière.' }];
case 'angle dans un rectangle':
return [{ a: d(90 - juste), m: 'C\'est l\'autre angle aigu du triangle. Vérifie quel côté est adjacent à l\'angle demandé.' }];
case 'angles d\'un triangle inscrit':
return [{ a: d(180 - a), m: 'Il reste un troisième angle dans ce triangle. Combien mesure l\'angle dont le sommet n\'est pas sur le diamètre ?' }, { a: d((180 - a) / 2), m: 'Rien ne dit que les deux autres angles sont égaux. L\'un des côtés est un diamètre : quel angle connais-tu alors ?' }, { a: d(a), m: 'C\'est la mesure de l\'angle donné. Les deux angles aigus d\'un triangle rectangle ont pour somme $90^\\circ$.' }];
case 'angle au centre dans un triangle rectangle':
return [{ a: d(2 * a), m: 'C\'est l\'angle d\'à côté, dans l\'autre triangle isocèle. Vérifie les lettres de l\'angle demandé.' }, { a: d(180 - a), m: 'Tu as enlevé un seul angle à la base. Dans un triangle isocèle, il y en a deux, de même mesure.' }, { a: d(90 - a), m: 'C\'est l\'autre angle aigu du grand triangle. L\'angle demandé a pour sommet le milieu de l\'hypoténuse.' }, { a: d(a), m: 'C\'est la mesure de l\'angle donné. L\'angle demandé a pour sommet le milieu de l\'hypoténuse.' }];
case 'la hauteur atteinte par une échelle':
return [{ a: d(dix(a * cos(b)), 1), m: 'C\'est la distance entre le pied de l\'échelle et le mur. Il reste à calculer la hauteur, avec le théorème de Pythagore.' }];
case 'cosinus puis théorème de Pythagore':
return [{ a: d(dix(a / cos(b)), 1), m: 'C\'est la longueur de l\'hypoténuse. Il reste à utiliser le théorème de Pythagore.' }];
case 'triangles égaux dans un cerf-volant':
return [{ a: d(360 - a - b), m: 'Il manque un angle : il y en a quatre dans le quadrilatère. Les deux triangles égaux donnent le troisième.' }, { a: d(180 - a / 2 - b), m: 'C\'est l\'angle dans un seul des deux triangles. L\'angle demandé est formé de deux parties égales.' }];
case 'triangle inscrit dans un demi-cercle': case 'démontrer qu\'un triangle est rectangle':
return [
{ a: /quilatéral/, m: 'Rien ne dit que les trois côtés ont la même longueur. Que sait-on d\'un triangle dont un côté est un diamètre ?' },
{ a: /isocèle/, m: 'Rien ne dit que deux côtés ont la même longueur. Que sait-on d\'un triangle dont un côté est un diamètre ?' },
{ a: /centre/, m: 'Ce point est un sommet du triangle inscrit : il est sur le cercle, il n\'en est pas le centre.' },
{ a: /rectangle/, m: 'Ce sommet est une extrémité du diamètre. Or le diamètre est l\'hypoténuse : l\'angle droit est en face.' }
];
case 'Pythagore puis Thalès':
return [{ a: d(Math.hypot(a, b)), m: 'C\'est la longueur du côté entier. Il reste à utiliser le théorème de Thalès.' }];
default: return [];
} };
return seules(liste(), juste);
},
familles_4G2() {
const emboite = (l, k, forme, dit) => {
const [S, P, Q] = forme ? [[14, 96], [216, 14], [250, 140]] : [[100, 14], [14, 136], [246, 136]], [M, N] = [sur(S, P, k), sur(S, Q, k)], g = [(S[0] + P[0] + Q[0]) / 3, (S[1] + P[1] + Q[1]) / 3];
return fig(dit, polygone([S, P, Q], { fond: C.gris, f: 0.08, c: C.gris, w: 1 }) + trait(S, P, C.bleu) + trait(S, Q, C.orange) + trait(P, Q, C.rouge) + trait(M, N, C.rouge)
+ nom(S, l[0], g) + nom(P, l[1], g) + nom(Q, l[2], g) + (forme ? gras([M[0] - 6, M[1] - 9], l[3]) + gras([N[0], N[1] + 21], l[4]) : gras([M[0] - 13, M[1] - 2], l[3]) + gras([N[0] + 13, N[1] - 2], l[4])));
};
return {
1: [
() => {
const l = pick(LETTRES), [S, P, Q, M, N] = l, k = pick([0.36, 0.42, 0.6, 0.66]), forme = rnd(0, 1);
const q1 = [`${S}${M}`, `${S}${P}`], q2 = [`${S}${N}`, `${S}${Q}`], q3 = [`${M}${N}`, `${P}${Q}`], e = (x, y) => `$\\dfrac{${x[0]}}{${x[1]}} = \\dfrac{${y[0]}}{${y[1]}}$`, inv = (x) => [x[1], x[0]];
const [x, y] = pick([[q1, q2], [q1, q3], [q2, q3]]), z = x === q1 ? [`${S}${M}`, `${M}${P}`] : [`${S}${N}`, `${N}${Q}`], w = y === q3 ? [`${P}${Q}`, `${M}${N}`] : inv(y);
return qcm({
title: 'Des quotients égaux sur une figure', skill: 'Écrire l\'égalité du théorème de Thalès',
statement: `Sur cette figure, les droites $(${M}${N})$ et $(${P}${Q})$ sont parallèles.${emboite(l, k, forme, `Triangle ${S}${P}${Q}. ${M} est sur [${S}${P}], ${N} est sur [${S}${Q}], et (${M}${N}) est parallèle à (${P}${Q}).`)}Quelle égalité le théorème de Thalès donne-t-il ?`,
bon: e(x, y),
faux: melange([
[e(z, y === q3 ? y : q3), `$[${z[1]}]$ n'est qu'un morceau de côté. Les quotients partent du sommet commun $${S}$ et vont jusqu'au bout du côté.`],
[e(x, w), 'Le petit triangle est en haut d\'un côté de l\'égalité et en bas de l\'autre. Il faut le même ordre des deux côtés.'],
[e([x[0], y[1]], [y[0], x[1]]), 'Dans chaque quotient, les deux longueurs doivent être celles de côtés qui se correspondent.'],
[e(x, [y === q3 ? `${N}${Q}` : `${N}${Q}`, `${S}${Q}`]), `$[${N}${Q}]$ n'est pas un côté du petit triangle : c'est ce qui reste quand on l'enlève.`]
]),
hint1: `Quels sont les trois côtés du petit triangle $${S}${M}${N}$ ? Et ceux du grand triangle $${S}${P}${Q}$ ?`, hint2: `Le côté $[${S}${M}]$ correspond à $[${S}${P}]$. Continue avec les deux autres côtés, toujours le petit en haut.`,
solution: `Le petit triangle est $${S}${M}${N}$, le grand est $${S}${P}${Q}$. D'après le théorème de Thalès :\n$$\\frac{${q1[0]}}{${q1[1]}} = \\frac{${q2[0]}}{${q2[1]}} = \\frac{${q3[0]}}{${q3[1]}}$$\n\nParmi les choix, la seule égalité tirée de cette ligne est ${e(x, y)}.`
});
},
() => {
const n = rnd(4, 6), k = cherche(() => rnd(1, n - 1), (x) => 2 * x !== n), u = rnd(11, 32), B = n * u, S = [110, 10], P = [10, 160], Q = [250, 160], p = prenom();
let s = polygone([S, P, Q], { fond: C.gris, f: 0.1, c: C.encre, w: 2.4 });
for (let i = 1; i < n; i++) s += trait(sur(S, P, i / n), sur(S, Q, i / n), i === k ? C.rouge : C.gris, i === k ? 5 : 3);
const X = sur(S, P, k / n), Y = sur(S, Q, k / n);
s += T((X[0] + Y[0]) / 2, X[1] - 7, '?', { c: C.rouge, g: 700, t: 18, h: 1 }) + T(130, 180, `${B} cm`, { g: 700 });
const rang = k === 1 ? 'première' : ['', '', 'deuxième', 'troisième', 'quatrième', 'cinquième'][k];
return exo({
title: 'Les étagères d\'un meuble triangulaire', skill: 'Calculer une longueur dans une réduction',
statement: `${p.nom} fabrique un meuble vu de face comme un triangle. Des étagères parallèles à la base partagent les deux montants en $${n}$ parts égales.${fig(`Triangle de base ${B} cm. ${n - 1} étagères parallèles à la base partagent les deux autres côtés en ${n} parts égales. La longueur cherchée est celle de l'étagère numéro ${k} en partant du haut.`, s)}Combien mesure l'étagère marquée « ? », la ${rang} en partant du haut (en cm) ?`, answer: String(k * u),
hint1: 'Quelle fraction du montant va du sommet jusqu\'à cette étagère ?', hint2: `L'étagère est à $${frac(k, n)}$ du montant en partant du sommet : elle mesure $${frac(k, n)}$ de la base.`,
solution: `En partant du sommet, l'étagère est au bout de $${k}$ ${k > 1 ? 'parts' : 'part'} sur $${n}$. Elle est parallèle à la base : d'après le théorème de Thalès, elle mesure $${frac(k, n)}$ de la base.\n\n$$${frac(k, n)} \\times ${B} = ${k * u}$$\n\nL'étagère mesure $${k * u}$ cm.`,
fautes: [{ a: String((n - k) * u), m: 'Tu as compté les parts en partant du bas. Le quotient part du sommet commun des deux triangles, en haut.' }, { a: String(B), m: 'C\'est la longueur de la base. L\'étagère est plus courte : c\'est une réduction de la base.' }]
.concat(k === n - 1 ? [] : k > 1 ? [{ a: String(u), m: 'C\'est la longueur de la plus petite étagère. Compte les parts entre le sommet et l\'étagère marquée.' }] : [{ a: String(2 * u), m: 'C\'est la longueur de l\'étagère du dessous. Compte les parts en partant du sommet.' }])
});
},
() => {
const R = pick([4, 5, 8, 10]), k = cherche(() => rnd(1, R - 1), (x) => x / R > 0.15 && x / R < 0.93), [O, H, M] = pick([['O', 'H', 'M'], ['S', 'K', 'T'], ['P', 'I', 'N'], ['R', 'G', 'L']]), u = 210 / R;
const x = k * u, y = -Math.sqrt(210 * 210 - x * x), arc = []; for (let i = 0; i <= 30; i++) arc.push([210 * Math.cos(i * 3 * RAD), -210 * Math.sin(i * 3 * RAD)]);
let s = arc.slice(1).map((p, i) => trait(arc[i], p, C.gris, 1.8)).join('') + trait([0, 0], [0, -210], C.gris, 1.8) + trait([0, 0], [210, 0], C.gris, 1.8);
for (let i = 0; i <= R; i++) s += L(i * u, -4, i * u, 5, { w: 1.6 }) + T(i * u, 21, i, { t: 13 });
s += polygone([[0, 0], [x, 0], [x, y]], { fond: C.bleu, f: 0.1, c: C.gris, w: 1 }) + trait([0, 0], [x, 0], C.bleu, 4) + trait([x, 0], [x, y], C.orange) + trait([0, 0], [x, y], C.rouge, 3) + droit([x, 0], [0, 0], [x, y], { c: C.encre }) + angle([0, 0], [x, 0], [x, y], '', { c: C.encre, r: 22 })
+ gras([-12, -4], O) + gras([x + 12, -8], H) + gras([x + 9, y - 6], M);
return exo({
title: 'Lire un cosinus sur un quart de cercle', skill: 'Lire le côté adjacent et l\'hypoténuse sur une figure',
statement: `Ce quart de cercle a pour centre $${O}$. L'axe est gradué en centimètres. Le triangle $${O}${H}${M}$ est rectangle en $${H}$.${fig(`Quart de cercle de centre ${O} et de rayon ${R} cm, avec un axe gradué de 0 à ${R}. Le point ${M} est sur l'arc. Le point ${H} est sur l'axe, à la graduation ${k}. Le triangle ${O}${H}${M} est rectangle en ${H}.`, s)}Calculer $\\cos(\\widehat{${H}${O}${M}})$, en fraction ou en nombre décimal, sans arrondir.`, answer: rep(k / R),
hint1: `Quel côté est l'hypoténuse ? Combien mesure-t-il, sachant que $${M}$ est sur le cercle ?`, hint2: `$[${O}${M}]$ est un rayon : il mesure $${R}$ cm. Le côté adjacent se lit sur l'axe.`,
solution: `$[${O}${M}]$ est l'hypoténuse. C'est aussi un rayon : $${O}${M} = ${R}$ cm.\n\nLe côté adjacent est $[${O}${H}]$ : on lit $${O}${H} = ${k}$ cm sur l'axe.\n\n$$\\cos(\\widehat{${H}${O}${M}}) = \\frac{${O}${H}}{${O}${M}} = \\frac{${k}}{${R}}${` = ${nb(k / R)}`}$$`,
fautes: [{ a: String(k), m: 'C\'est la longueur du côté adjacent, en cm. Pour le cosinus, divise-la par l\'hypoténuse.' }].concat(2 * k === R ? [] : [{ a: rep(R - k, R), m: `Tu as pris le morceau de l'axe situé après $${H}$. Le côté adjacent part du sommet $${O}$.` }])
});
}
],
2: [
() => {
const [S, P, Q] = melange(['F', 'G', 'H']), [I, J] = pick([['M', 'N'], ['R', 'S'], ['K', 'L']]), cas = rnd(1, 3), pts = [[106, 14], [14, 140], [250, 140]], [s0, p0, q0] = pts, m = sur(s0, p0, 0.5), n = sur(s0, q0, 0.5);
const des = `Triangle ${S}${P}${Q}. ${I} est sur [${S}${P}], avec le codage ${S}${I} = ${I}${P}. ${J} est sur [${S}${Q}]${cas === 1 ? `, avec le codage ${S}${J} = ${J}${Q}` : ', sans codage'}. Le segment [${I}${J}] est tracé.`;
const f = fig(des, polygone(pts, { fond: C.bleu, f: 0.1, c: C.bleu, w: 2.2 }) + trait(m, n, C.orange) + code(s0, m, 1) + code(m, p0, 1) + (cas === 1 ? code(s0, n, 2) + code(n, q0, 2) : '') + point(m) + point(n) + gras([106, 6], S) + gras([4, 154], P) + gras([260, 154], Q) + gras([m[0] - 14, m[1] - 2], I) + gras([n[0] + 14, n[1] - 2], J));
const par = `$(${I}${J})$ est parallèle à $(${P}${Q})$`, mil = `$${J}$ est le milieu de $[${S}${Q}]$`, rien = `Rien de plus sur le point $${J}$ ni sur la droite $(${I}${J})$`, iso = `$${S}${P}${Q}$ est isocèle en $${S}$`, dbl = `$${I}${J}$ est la moitié de $${S}${Q}$`, perp = `$(${I}${J})$ est perpendiculaire à $(${S}${Q})$`;
const M = {
iso: `Les petits traits codent deux morceaux d'un même côté. Ils ne comparent pas $${S}${P}$ et $${S}${Q}$.`, dbl: `$[${I}${J}]$ ne se compare pas à ce côté : $${J}$ est justement un point de $[${S}${Q}]$.`, perp: 'Aucun angle droit n\'est codé ni donné dans l\'énoncé.'
};
return qcm({
title: 'Que peut-on déduire d\'un milieu ?', skill: 'Vérifier les conditions de la droite des milieux',
statement: `${PLUS}Voici un triangle $${S}${P}${Q}$ codé. $${I}$ est sur le côté $[${S}${P}]$ et $${J}$ est sur le côté $[${S}${Q}]$.${cas === 2 ? ` On sait aussi que $(${I}${J})$ est parallèle à $(${P}${Q})$.` : ''}${f}Sans mesurer, que peut-on en déduire ?`,
bon: [par, mil, rien][cas - 1],
faux: cas === 1 ? [[rien, 'Observe tout le codage, sur les deux côtés. Quelle propriété du cours utilise ces informations ?'], ...melange([[iso, M.iso], [dbl, M.dbl], [perp, M.perp]])]
: cas === 2 ? [[rien, 'L\'énoncé donne un milieu et une droite parallèle. Une propriété du cours utilise ces deux informations ensemble.'], ...melange([[iso, M.iso], [dbl, M.dbl], [perp, M.perp]])]
: [[par, `C'est vrai si $${I}$ et $${J}$ sont deux milieux. Est-ce codé ou écrit pour les deux points ?`], [mil, `$${J}$ a peut-être l'air au milieu, mais on ne se fie pas à l'œil. Cherche un codage sur $[${S}${Q}]$.`], pick([[iso, M.iso], [perp, M.perp]])],
hint1: 'Fais la liste de ce qui est codé et de ce qui est écrit. Ne te fie pas à l\'allure de la figure.', hint2: 'Avec deux milieux, on prouve un parallélisme. Avec un milieu et une parallèle, on prouve un deuxième milieu.',
solution: cas === 1 ? `D'après le codage, $${I}$ est le milieu de $[${S}${P}]$ et $${J}$ est le milieu de $[${S}${Q}]$. D'après le théorème de la droite des milieux, $(${I}${J})$ est parallèle au troisième côté, $(${P}${Q})$.`
: cas === 2 ? `La droite $(${I}${J})$ passe par le milieu $${I}$ de $[${S}${P}]$ et elle est parallèle à $(${P}${Q})$. Elle coupe donc le troisième côté $[${S}${Q}]$ en son milieu : $${J}$ est le milieu de $[${S}${Q}]$.`
: `On sait seulement que $${I}$ est le milieu de $[${S}${P}]$. Le point $${J}$ peut être n'importe où sur $[${S}${Q}]$ : la droite $(${I}${J})$ peut donc avoir beaucoup de directions. On ne peut rien déduire de plus.`
});
},
() => {
const l = melange(['R', 'S', 'T', 'U', 'V']), [E, F, H, K, W] = l, deux = rnd(0, 2) > 0, ecart = (z) => z.map((v, i) => Math.min(...z.filter((_, j) => j !== i).map((y) => { const e = Math.abs(v - y) % 360; return Math.min(e, 360 - e); })));
const A = cherche(() => { const x = rnd(0, 179), y = rnd(0, 359); return deux ? [x, x + 180, y, y + 180, rnd(0, 359)] : [x, x + 180, y, rnd(0, 359), rnd(0, 359)]; }, (z) => ecart(z).every((e) => e >= 32) && (deux || [[2, 3], [2, 4], [3, 4]].every(([i, j]) => { const e = Math.abs(z[i] - z[j]) % 360; return Math.abs(e - 180) > 18; })));
const R = 92, pos = A.map((x) => [R * Math.cos(x * RAD), -R * Math.sin(x * RAD)]), diam = [[0, 1]].concat(deux ? [[2, 3]] : []);
const tous = []; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) for (let k = j + 1; k < 5; k++) tous.push([i, j, k]);
const dd = (z) => diam.find(([i, j]) => z.includes(i) && z.includes(j)), oui = tous.filter(dd), non = tous.filter((z) => !dd(z)), v = rnd(1, 3), choix = tire(oui, v).concat(tire(non, 4 - v));
const s = cercle(0, 0, R, { c: C.gris, w: 2 }) + diam.map(([i, j]) => trait(pos[i], pos[j], C.bleu)).join('') + pos.map((p) => point(p)).join('') + point([0, 0]) + pos.map((p, i) => nom(p, l[i], [0, 0])).join('');
const loin = (x) => Math.min(...A.slice(0, deux ? 4 : 2).map((y) => { const e = Math.abs(x - y) % 360; return Math.min(e, 360 - e); })), vide = Array.from({ length: 72 }, (_, i) => 5 * i).reduce((x, y) => (loin(y) > loin(x) ? y : x));
return multi({
titre: 'Des triangles dans un cercle', competence: 'Reconnaître un triangle rectangle inscrit dans un cercle',
sujet: `${PLUS}Les points $R$, $S$, $T$, $U$ et $V$ sont sur un cercle de centre $O$. ${deux ? `Les segments $[${E}${F}]$ et $[${H}${K}]$ passent` : `Seul le segment $[${E}${F}]$, parmi ceux qui joignent deux de ces points, passe`} par $O$.${fig(`Cercle de centre O avec cinq points R, S, T, U et V. ${deux ? `[${E}${F}] et [${H}${K}] sont des diamètres.` : `[${E}${F}] est un diamètre.`}`, s + T(20 * Math.cos(vide * RAD), -20 * Math.sin(vide * RAD) + 5, 'O', { g: 700, h: 1 }))}`,
question: 'Quels triangles sont rectangles ?',
propositions: choix.map((z) => { const x = dd(z), N3 = melange(z).map((i) => l[i]).join(''); return x ? { t: `Le triangle $${N3}$`, v: true, p: `$[${l[x[0]]}${l[x[1]]}]$ est un diamètre et $${l[z.find((i) => !x.includes(i))]}$ est un autre point du cercle : l'angle droit est en $${l[z.find((i) => !x.includes(i))]}$.` } : { t: `Le triangle $${N3}$`, v: false, p: 'Aucun de ses côtés n\'est un diamètre. S\'il était rectangle, son hypoténuse serait un diamètre.' }; }),
indice: 'Tout triangle dont les sommets sont sur le cercle est-il rectangle ? Quelle condition faut-il en plus ?', indice2: `Cherche les triangles dont un côté est ${deux ? `$[${E}${F}]$ ou $[${H}${K}]$` : `$[${E}${F}]$`}.`
});
},
() => {
const p = prenom(), O = {
thales: ['Le théorème de Thalès', 'Le théorème de Thalès demande deux droites parallèles qui coupent les côtés d\'un triangle. Y en a-t-il ici ?'],
recip: ['La réciproque du théorème de Thalès', 'La réciproque de Thalès sert à prouver que deux droites sont parallèles. Est-ce ce qu\'on cherche ?'],
pyth: ['Le théorème de Pythagore', 'Le théorème de Pythagore relie les trois côtés d\'un triangle rectangle, sans utiliser d\'angle aigu. Relis ce qui est donné et ce qui est demandé.'],
cos: ['Le cosinus d\'un angle aigu', 'Le cosinus relie un angle aigu et deux côtés d\'un triangle rectangle. Relis ce qui est donné et ce qui est demandé.'],
egal: ['Un cas d\'égalité des triangles', 'Un cas d\'égalité sert à prouver que deux triangles sont superposables. Est-ce utile ici ?']
};
const x = rnd(3, 9), y = rnd(20, 60), z = rnd(14, 30), S = pick([
['thales', () => `Une cloison verticale de $${x * 10 + 60}$ cm est installée sous un toit en pente. Elle est parallèle au mur. On connaît les distances au sol, depuis le bas de la pente. ${p.nom} cherche la hauteur du mur.`, 'La cloison et le mur sont parallèles, et on cherche une longueur.'],
['thales', () => `Dans un triangle $ABC$, $M$ est placé sur $[AB]$ aux $${frac(2, 5)}$ de ce côté en partant de $A$. La parallèle à $(BC)$ passant par $M$ coupe $[AC]$ en $N$, et $MN = ${x}$ cm. ${p.nom} cherche la longueur $BC$.`, 'On connaît deux droites parallèles dans un triangle, et on cherche une longueur.'],
['recip', () => `Une tablette est fixée sur les deux montants d'un chevalet, qui se rejoignent en haut. Ses fixations sont à $${3 * z}$ cm du haut sur un montant de $${5 * z}$ cm, et à $${3 * z + 6}$ cm du haut sur un montant de $${5 * z + 10}$ cm. Le sol est horizontal. ${p.nom} veut prouver que la tablette est parallèle au sol.`, 'On connaît des longueurs sur deux côtés d\'un triangle, et on veut savoir si deux droites sont parallèles.'],
['pyth', () => `Un écran rectangulaire mesure $${y + 20}$ cm sur $${y}$ cm. ${p.nom} cherche la longueur de sa diagonale.`, 'La diagonale est l\'hypoténuse d\'un triangle rectangle dont on connaît les deux autres côtés.'],
['pyth', () => `Un cerf-volant est au bout d'un fil tendu de $${y + 5}$ m. Il vole au-dessus d'un point du sol situé à $${y - 10}$ m de ${p.nom}, qui tient le fil au ras du sol. On cherche l'altitude du cerf-volant.`, 'On connaît deux côtés d\'un triangle rectangle, et on cherche le troisième.'],
['cos', () => `Un câble tendu part du haut d'un mât et arrive au sol, à $${x}$ m du pied du mât. Il forme un angle de $${y}^\\circ$ avec le sol. ${p.nom} cherche la longueur du câble.`, 'Dans un triangle rectangle, on connaît un angle aigu et son côté adjacent, et on cherche l\'hypoténuse.'],
['cos', () => `Une échelle de $${x}$ m est posée contre un mur vertical. Son pied est à $${nb(x / 4)}$ m du mur. ${p.nom} cherche l'angle que l'échelle forme avec le sol horizontal.`, 'Dans un triangle rectangle, on connaît le côté adjacent et l\'hypoténuse, et on cherche un angle.'],
['egal', () => `Deux tiges de longueurs différentes sont fixées l'une à l'autre en leur milieu. ${p.nom} joint les bouts des tiges et veut prouver que deux des segments obtenus, face à face, ont la même longueur.`, 'On connaît deux côtés égaux et l\'angle compris entre eux : on prouve que deux triangles sont superposables.'],
['egal', () => `Deux pièces triangulaires ont chacune un côté de $${x}$ cm, avec un angle de $${y}^\\circ$ à une extrémité et un angle de $${y + 15}^\\circ$ à l'autre. ${p.nom} veut prouver qu'elles sont superposables.`, 'On connaît un côté compris entre deux angles, et on veut prouver que les triangles sont superposables.']
]);
return qcm({
title: 'Quel outil choisir ?', skill: 'Reconnaître la propriété adaptée à une situation',
statement: `${S[1]()}\n\nQuel outil permet de répondre directement ?`, bon: O[S[0]][0], faux: melange(Object.keys(O).filter((k) => k !== S[0]).map((k) => O[k])),
hint1: 'Fais un schéma. Que connaît-on : des droites parallèles, un angle droit, un angle aigu, des longueurs ?', hint2: 'Que cherche-t-on : une longueur, un angle, un parallélisme, ou des triangles superposables ?',
solution: `${S[2]}\n\nL'outil adapté est donc **${O[S[0]][0][0].toLowerCase() + O[S[0]][0].slice(1)}**.`
});
}
],
3: [
() => {
const l = pick(LETTRES), [S, P, Q, M, N] = l, faux = rnd(1, 4), p = prenom();
const [a, b, c] = cherche(() => [rnd(2, 9), rnd(3, 14), rnd(6, 30)], ([x, y, z]) => y > x + 1 && [z * x / (x + y), [z * x / y, z * x / (y - x), z * (x + y) / x][Math.min(faux, 3) - 1]].every((v) => Math.abs(v * 100 - Math.round(v * 100)) < 1e-6) && z !== x + y);
const g = a + b, F = (u, v) => `\\dfrac{${u}}{${v}}`, SB = faux === 1 ? b : faux === 2 ? b - a : g;
const lignes = [
`$(${M}${N}) \\parallel (${P}${Q})$. D'après le théorème de Thalès, ${faux === 1 ? `$${F(S + M, M + P)} = ${F(M + N, P + Q)}$` : `$${F(S + M, S + P)} = ${F(M + N, P + Q)}$`}.`,
faux === 1 ? `On connaît $${M}${P} = ${b}$ cm.` : `$${S}${P} = ${faux === 2 ? `${b} - ${a} = ${b - a}` : `${a} + ${b} = ${g}`}$ cm.`,
faux === 3 ? `Donc $${F(a, g)} = ${F(c, M + N)}$.` : `Donc $${F(a, SB)} = ${F(M + N, c)}$.`,
faux === 3 ? `$${M}${N} = ${F(`${g} \\times ${c}`, a)} = ${nb(g * c / a)}$ cm.` : faux === 4 ? `$${M}${N} = ${F(`${g} \\times ${c}`, a)} = ${nb(g * c / a)}$ cm.` : `$${M}${N} = ${F(`${a} \\times ${c}`, SB)} = ${nb(a * c / SB)}$ cm.`
];
const juste = ['', `Elle ne contient pas d'erreur : les quotients partent bien du sommet commun $${S}$.`, faux === 1 ? 'Elle recopie une donnée juste de l\'énoncé.' : `Elle ne contient pas d'erreur : $${M}$ est entre $${S}$ et $${P}$, donc on additionne les deux morceaux.`, 'Elle remplace correctement les lettres par les nombres de la ligne d\'avant.'];
const pourquoi = ['', `$[${M}${P}]$ est un morceau du côté, pas le côté entier. Il faut $${F(S + M, S + P)}$.`, `$${M}$ est entre $${S}$ et $${P}$ : le côté entier est la somme des deux morceaux, pas leur différence.`, `À droite, le quotient est à l'envers : $[${M}${N}]$ est dans le petit triangle, donc en haut.`, `Le produit en croix est faux : pour isoler $${M}${N}$, on multiplie $${a}$ par $${c}$, puis on divise par $${g}$.`][faux];
return exo({
title: 'Une copie à corriger', skill: 'Relire une démonstration avec le théorème de Thalès',
statement: `Dans le triangle $${S}${P}${Q}$, $${M}$ est sur $[${S}${P}]$ et $${N}$ est sur $[${S}${Q}]$. Les droites $(${M}${N})$ et $(${P}${Q})$ sont parallèles. On donne $${S}${M} = ${a}$ cm, $${M}${P} = ${b}$ cm et $${P}${Q} = ${c}$ cm.\n\n${p.nom} calcule $${M}${N}$ :\n\n${lignes.map((x, i) => `**Ligne ${i + 1}.** ${x}`).join('\n\n')}\n\nQuel est le numéro de la **première** ligne fausse ?`, answer: String(faux),
hint1: `Fais un schéma, puis refais le travail ligne par ligne. Le petit triangle est $${S}${M}${N}$, le grand est $${S}${P}${Q}$.`, hint2: 'Vérifie dans l\'ordre : les quotients, le côté entier, le remplacement par les nombres, le produit en croix.',
solution: `La première ligne fausse est la ligne **${faux}**. ${pourquoi}\n\n**Travail juste.** $${F(S + M, S + P)} = ${F(M + N, P + Q)}$ avec $${S}${P} = ${a} + ${b} = ${g}$ cm, donc $${F(a, g)} = ${F(M + N, c)}$ et $${M}${N} = ${F(`${a} \\times ${c}`, g)} = ${nb(a * c / g)}$ cm.`,
fautes: [1, 2, 3, 4].filter((i) => i !== faux).map((i) => ({ a: String(i), m: i < faux ? `Relis cette ligne. ${juste[i]}` : 'On demande la première ligne fausse. Vérifie aussi les lignes placées avant celle-ci.' }))
});
},
() => {
const [w, a] = cherche(() => [rnd(12, 26) / 2, rnd(25, 48)], ([x, y]) => { const r = x / 2 / cos(y); return net(r) && !Number.isInteger(dix(r)) && dix(r) !== dix(x * cos(y)) && dix(r) !== dix(x / 2 * cos(y)); }), r = dix(w / 2 / cos(a)), [S, P, Q, H] = pick([['S', 'P', 'Q', 'H'], ['F', 'G', 'K', 'H'], ['T', 'R', 'U', 'M']]);
const h = 125 * Math.tan(a * RAD), s0 = [125, 0], p0 = [0, h], q0 = [250, h], h0 = [125, h];
return exo({
title: 'Le pan d\'un toit', skill: 'Faire apparaître un triangle rectangle pour utiliser le cosinus',
statement: `Une maison a une façade de $${nb(w)}$ m de large. Les deux pans du toit ont la même longueur et forment un angle de $${a}^\\circ$ avec l'horizontale.${fig(`Triangle ${S}${P}${Q} isocèle en ${S}, de base ${P}${Q} = ${txt(w)} m. Les angles en ${P} et en ${Q} mesurent ${a}°. Le codage indique ${S}${P} = ${S}${Q}.`, polygone([s0, p0, q0], { fond: C.orange, f: 0.12, c: C.orange, w: 2.8 }) + rect(0, h, 250, 46, { c: C.gris, w: 1.8 }) + code(s0, p0, 1) + code(s0, q0, 1) + angle(p0, q0, s0, `${a}°`, { c: C.encre }) + angle(q0, p0, s0, `${a}°`, { c: C.encre }) + L(0, h + 58, 250, h + 58, { c: C.gris, w: 1.4 }) + T(125, h + 76, `${txt(w)} m`, { g: 700 }) + gras([125, -8], S) + gras([-13, h + 5], P) + gras([264, h + 5], Q))}Quelle est la longueur $${S}${P}$ d'un pan ? Arrondir au dixième de mètre.`, answer: rep(r),
hint1: `Le triangle $${S}${P}${Q}$ n'est pas rectangle. Quelle droite trace-t-on pour obtenir deux triangles rectangles ?`, hint2: `Trace la hauteur $[${S}${H}]$. Le triangle est isocèle en $${S}$ : $${H}$ est le milieu de $[${P}${Q}]$, donc $${P}${H} = ${nb(w / 2)}$ m.`,
solution: `On trace la hauteur $[${S}${H}]$. Le triangle $${S}${P}${Q}$ est isocèle en $${S}$, donc $${H}$ est le milieu de $[${P}${Q}]$ : $${P}${H} = ${nb(w / 2)}$ m.\n\nDans le triangle $${S}${P}${H}$ rectangle en $${H}$, $\\cos(${a}^\\circ) = \\dfrac{${P}${H}}{${S}${P}}$, donc :\n$$${S}${P} = \\frac{${nb(w / 2)}}{\\cos(${a}^\\circ)} \\approx ${nb(r)}$$\n\nChaque pan mesure environ $${nb(r)}$ m.`,
fautes: [{ a: rep(dix(w / cos(a))), m: 'Tu as pris toute la largeur de la façade. Le triangle rectangle obtenu avec la hauteur n\'en contient que la moitié.' }, { a: rep(dix(w / 2 * cos(a))), m: 'Tu as multiplié par le cosinus. Le pan est l\'hypoténuse : il doit être plus long que la moitié de la façade.' }, { a: rep(dix(w * cos(a))), m: 'Le grand triangle n\'est pas rectangle : son côté de base n\'est pas une hypoténuse. Trace d\'abord la hauteur.' }]
});
},
() => {
const [ob, le] = pick([['un petit pois', 'le petit pois'], ['une perle', 'la perle'], ['une gommette ronde', 'la gommette'], ['un jeton', 'le jeton'], ['un bouton', 'le bouton']]), bornes = { 'un petit pois': [6, 9], 'une perle': [5, 12], 'une gommette ronde': [8, 20], 'un jeton': [15, 24], 'un bouton': [10, 22] }[ob], p = prenom();
const t = cherche(() => rnd(...bornes) / 10, (x) => net(x * 384000 / 3500, 1) && !Number.isInteger(x)), r = Math.round(t * 384000 / 3500);
const o = [0, 60], a1 = [80, 46], a2 = [80, 74], b1 = [270, 12.75], b2 = [270, 107.25];
return exo({
title: 'Cacher la Lune', skill: 'Utiliser le théorème de Thalès avec de très grandes longueurs',
statement: `Un soir de pleine lune, ${p.nom} ferme un œil et place ${ob} de $${nb(t)}$ cm de diamètre devant l'autre, sur un support, de façon à cacher **exactement** la Lune. La Lune a un diamètre de $3\\,500$ km, et elle est à $384\\,000$ km de la Terre.${fig(`Schéma de profil, pas à l'échelle. L'œil est au point O. L'objet, de diamètre ${txt(t)} cm, et la Lune, de diamètre 3 500 km, sont parallèles. Les deux rayons qui partent de l'œil touchent les bords de l'objet et ceux de la Lune.`, trait(o, b1, C.bleu, 1.8) + trait(o, b2, C.bleu, 1.8) + trait(a1, a2, C.orange, 5) + cercle(270, 60, 47, { fond: C.gris, f: 0.15, c: C.gris, w: 1.8 }) + trait(b1, b2, C.orange, 5) + point(o) + gras([-2, 48], 'O') + T(80, 34, `${txt(t)} cm`, { c: C.orange, g: 700, h: 1 }) + T(270, 128, '3 500 km', { c: C.orange, g: 700 }) + L(0, 88, 78, 88, { c: C.encre, w: 1.4 }) + T(39, 106, '?', { g: 700, t: 17 }))}À quelle distance de l'œil doit se trouver ${le} ? Répondre en centimètres, en arrondissant à l'unité.`, answer: String(r),
hint1: `L'œil est le sommet commun de deux triangles emboîtés. Le diamètre de l'objet et celui de la Lune sont parallèles.`, hint2: `Si $d$ est la distance cherchée, en cm : $\\dfrac{d}{384\\,000} = \\dfrac{${nb(t)}}{3\\,500}$. Les kilomètres se simplifient dans les quotients.`,
solution: `Les deux diamètres sont parallèles. On compare la distance et le diamètre de l'objet à ceux de la Lune, avec le théorème de Thalès. Si $d$ est la distance cherchée, en cm :\n$$\\frac{d}{384\\,000} = \\frac{${nb(t)}}{3\\,500}$$\n\nOn fait le produit en croix :\n$$d = \\frac{384\\,000 \\times ${nb(t)}}{3\\,500} \\approx ${r}$$\n\nIl faut placer l'objet à environ $${r}$ cm de l'œil. La Lune est très grande, mais très loin : un petit objet suffit à la cacher.`,
fautes: [{ a: '110', m: 'C\'est la distance pour un objet de $1$ cm de diamètre. Multiplie par le diamètre de celui-ci.' }, { a: rep(Math.round(384000 / 3500 / t)), m: 'Tu as divisé par le diamètre de l\'objet. Un objet plus grand se place plus loin de l\'œil : il faut multiplier.' }, { a: rep(Math.round(t * 38400 / 3500)), m: 'Vérifie le nombre de zéros de la distance entre la Terre et la Lune : il en manque un dans ton calcul.' }]
});
},
() => {
const v = rnd(1, 3), sauf = 'Quelle étape ne fait que relire l\'énoncé ? C\'est le départ. Les mots « donc », « de plus », « comme » aident à trouver la suite.';
if (v === 1) {
const [E, F, H, K, O] = pick([['R', 'S', 'T', 'U', 'O'], ['P', 'Q', 'M', 'N', 'I'], ['K', 'L', 'G', 'H', 'J']]);
return ordre({
titre: 'Une démonstration à reconstituer', competence: 'Organiser une démonstration', redaction: true,
sujet: `Les segments $[${E}${F}]$ et $[${H}${K}]$ se coupent en $${O}$, qui est le milieu de chacun d'eux. On veut démontrer que $${E}${H} = ${F}${K}$.`,
etapes: [`$${O}$ est le milieu des deux segments : $${O}${E} = ${O}${F}$ et $${O}${H} = ${O}${K}$.`, `De plus, les angles $\\widehat{${E}${O}${H}}$ et $\\widehat{${F}${O}${K}}$ sont opposés par le sommet : ils ont donc aussi la même mesure.`, `On a ainsi un angle égal, compris entre deux côtés égaux : les triangles $${E}${O}${H}$ et $${F}${O}${K}$ sont égaux.`, `Dans ces triangles égaux, les côtés $[${E}${H}]$ et $[${F}${K}]$ sont homologues.`, `Ces côtés homologues ont la même longueur : $${E}${H} = ${F}${K}$.`],
retenir: 'On rassemble trois égalités, on cite le cas d\'égalité, puis on compare des éléments homologues.', indice: sauf
});
}
const l = pick(LETTRES), [S, P, Q, M, N] = l;
if (v === 2) {
const k = pick([0.2, 0.3, 0.4, 0.6, 0.7, 0.8]), [x, y, z] = cherche(() => [rnd(1, 4) * 5, rnd(1, 5) * 5, rnd(2, 6) * 5], ([a, b, c]) => a !== b && c !== a && c !== b && c < a + b && a < b + c && b < a + c);
const dg = (t) => nb(Math.round(t * 100) / 100);
return ordre({
titre: 'Une démonstration à reconstituer', competence: 'Organiser une démonstration', redaction: true,
sujet: `Dans le triangle $${S}${P}${Q}$, $${M} \\in [${S}${P}]$ et $${N} \\in [${S}${Q}]$. On donne $${S}${M} = ${dg(k * x)}$ cm, $${S}${P} = ${x}$ cm, $${S}${N} = ${dg(k * y)}$ cm, $${S}${Q} = ${y}$ cm et $${P}${Q} = ${z}$ cm. On veut calculer $${M}${N}$.`,
etapes: [`On commence par le côté $[${S}${P}]$ : $\\dfrac{${S}${M}}{${S}${P}} = ${nb(k)}$.`, `De même, sur l'autre côté, $\\dfrac{${S}${N}}{${S}${Q}} = ${nb(k)}$ : les deux quotients sont égaux.`, `D'après la réciproque du théorème de Thalès, $(${M}${N})$ et $(${P}${Q})$ sont donc parallèles.`, `Comme ces droites sont parallèles, le théorème de Thalès donne $\\dfrac{${M}${N}}{${P}${Q}} = ${nb(k)}$.`, `Il reste à calculer : $${M}${N} = ${nb(k)} \\times ${z} = ${dg(k * z)}$ cm.`],
retenir: 'La réciproque prouve le parallélisme. C\'est seulement après qu\'on peut utiliser le théorème pour calculer une longueur.', indice: sauf
});
}
const [a, b, c] = pick([[9, 12, 15], [12, 9, 15], [8, 15, 17], [15, 8, 17], [20, 21, 29], [5, 12, 13], [12, 5, 13], [10, 24, 26], [24, 7, 25]]), an = Math.round(Math.acos(a / c) / RAD);
return ordre({
titre: 'Une démonstration à reconstituer', competence: 'Organiser une démonstration', redaction: true,
sujet: `$${S}${P}${Q}$ est un triangle rectangle en $${P}$, avec $${S}${P} = ${a}$ cm et $${P}${Q} = ${b}$ cm. On veut calculer l'angle $\\widehat{${P}${S}${Q}}$, arrondi au degré.`,
etapes: [`Le triangle est rectangle en $${P}$. D'après le théorème de Pythagore, $${S}${Q}^2 = ${a}^2 + ${b}^2$, soit $${S}${Q}^2 = ${c * c}$.`, `Donc l'hypoténuse mesure $${S}${Q} = ${c}$ cm.`, `On connaît maintenant l'hypoténuse et le côté adjacent : $\\cos(\\widehat{${P}${S}${Q}}) = \\dfrac{${a}}{${c}}$.`, `Avec la touche $\\cos^{-1}$ de la calculatrice, on trouve un angle d'environ $${an}^\\circ$.`],
retenir: 'Il manquait l\'hypoténuse pour écrire le cosinus : on la calcule d\'abord.', indice: sauf
});
}
],
4: [
() => {
const [a, b, d, x] = cherche(() => { const i = rnd(6, 24), j = rnd(8, 32), k = rnd(4, 18); return [i, j, k, k * i / (j - i)]; }, ([i, j, k, y]) => j > i && Number.isInteger(y) && y >= 12 && y <= 60 && y !== i && y !== j && k !== i && k !== j && y !== k * i / j && y + k !== k * j / i), p = prenom();
const A = [120, 0], P = [120, 92], Q = [196, 92], R = [120, 138], S = [234, 138];
return exo({
title: 'La largeur d\'une rivière', skill: 'Écrire une équation avec le théorème de Thalès',
statement: `${p.nom} veut mesurer la largeur $TP$ d'une rivière sans la traverser. Un arbre $T$ est sur l'autre rive. ${p.il === 'il' ? 'Il' : 'Elle'} plante quatre piquets $P$, $Q$, $R$ et $S$ : $T$, $P$, $R$ sont alignés, $T$, $Q$, $S$ aussi, et $(PQ)$ est parallèle à $(RS)$.${fig(`Vue de dessus, pas à l'échelle. L'arbre T est sur une rive, P et Q sont sur l'autre rive. T, P et R sont alignés, ainsi que T, Q et S. (PQ) est parallèle à (RS). PQ = ${a} m, RS = ${b} m et PR = ${d} m. La largeur TP est cherchée.`, rect(20, 0, 260, 92, { fond: C.bleu, f: 0.16, c: C.bleu, w: 1 }) + trait(A, R, C.encre, 2.2) + trait(A, S, C.encre, 2.2) + trait(P, Q, C.rouge) + trait(R, S, C.rouge) + [A, P, Q, R, S].map((z) => point(z)).join('') + gras([120, -9], 'T') + gras([107, 88], 'P') + gras([210, 88], 'Q') + gras([107, 150], 'R') + gras([248, 150], 'S') + T(108, 50, '?', { g: 700, t: 18, c: C.orange, h: 1 }) + T(154, 110, `${a} m`, { c: C.rouge, g: 700, h: 1 }) + T(176, 158, `${b} m`, { c: C.rouge, g: 700 }) + T(94, 120, `${d} m`, { g: 700, h: 1 }))}On mesure $PQ = ${a}$ m, $RS = ${b}$ m et $PR = ${d}$ m. Quelle est la largeur $TP$ de la rivière, en mètres ?`, answer: String(x),
hint1: 'Appelle $x$ la largeur cherchée. Comment s\'écrit alors la longueur $TR$ ?', hint2: `$TR = x + ${d}$. Le théorème de Thalès donne $\\dfrac{x}{x + ${d}} = \\dfrac{${a}}{${b}}$. Écris l'égalité des produits en croix.`,
solution: `On note $x$ la largeur $TP$, en mètres. $P$ est entre $T$ et $R$, donc $TR = x + ${d}$.\n\n$(PQ) \\parallel (RS)$ : d'après le théorème de Thalès dans le triangle $TRS$, $\\dfrac{x}{x + ${d}} = \\dfrac{${a}}{${b}}$.\n\nLes produits en croix sont égaux :\n$$\\begin{aligned} ${b} \\times x &= ${a} \\times (x + ${d}) \\\\ ${b}x &= ${a}x + ${a * d} \\\\ ${b - a === 1 ? '' : `${b - a}x &= ${a * d} \\\\ `}x &= ${x} \\end{aligned}$$\n\nLa rivière a une largeur de $${x}$ m. On contrôle : $\\dfrac{${x}}{${x + d}}$ et $\\dfrac{${a}}{${b}}$ sont égaux.`,
fautes: [{ a: String(x + d), m: 'C\'est la longueur $TR$. Il reste à enlever la partie qui est sur la berge.' }, { a: rep(Math.round(d * a / b * 100) / 100), m: 'Tu as pris $PR$ comme côté du grand triangle. Le côté entier part de $T$ : c\'est $TR$.' }, { a: rep(Math.round(d * b / a * 100) / 100), m: '$[PR]$ n\'est un côté ni du petit triangle, ni du grand. Écris les quotients à partir du sommet $T$.' }]
});
},
() => {
const [a, b] = pick([[3, 6], [4, 12], [6, 12], [5, 20], [10, 15], [8, 24], [9, 18], [12, 24], [14, 35], [20, 30], [12, 36], [15, 30], [10, 40], [18, 36], [21, 28], [24, 40]]), x = a * b / (a + b), [R, S, T1, U, V, W] = pick([['R', 'S', 'T', 'U', 'V', 'W'], ['F', 'G', 'H', 'K', 'L', 'M'], ['P', 'Q', 'R', 'I', 'J', 'K']]);
const u = 235 / b, h = Math.max(a * u, 70), s0 = [0, h], r0 = [0, 0], t0 = [235, h], c0 = h * 235 / (h + 235), v0 = [c0, h - c0];
return exo({
title: 'Un carré dans un triangle rectangle', skill: 'Combiner le théorème de Thalès et une équation',
statement: `Le triangle $${R}${S}${T1}$ est rectangle en $${S}$, avec $${R}${S} = ${a}$ cm et $${S}${T1} = ${b}$ cm. On y découpe le carré $${S}${U}${V}${W}$ : $${U}$ est sur $[${R}${S}]$, $${V}$ sur $[${R}${T1}]$ et $${W}$ sur $[${S}${T1}]$.${fig(`Triangle ${R}${S}${T1} rectangle en ${S}, ${R}${S} = ${a} cm et ${S}${T1} = ${b} cm. ${S}${U}${V}${W} est un carré placé dans le coin de l'angle droit : ${U} est sur [${R}${S}], ${V} sur [${R}${T1}] et ${W} sur [${S}${T1}].`, polygone([r0, s0, t0], { fond: C.gris, f: 0.1, c: C.encre, w: 2.2 }) + polygone([[0, h - c0], v0, [c0, h], s0], { fond: C.orange, f: 0.25, c: C.orange, w: 2.4 }) + droit(s0, r0, t0, { c: C.encre }) + gras([-4, -9], R) + gras([-12, h + 14], S) + gras([248, h + 8], T1) + gras([-13, h - c0 + 5], U) + gras([c0 + 11, h - c0 - 5], V) + gras([c0, h + 19], W))}Combien mesure le côté du carré, en cm ?`, answer: String(x),
hint1: `Appelle $x$ le côté du carré. Que vaut $${R}${U}$ en fonction de $x$ ? Quelles droites sont parallèles ?`, hint2: `$(${U}${V}) \\parallel (${S}${T1})$, donc $\\dfrac{${R}${U}}{${R}${S}} = \\dfrac{${U}${V}}{${S}${T1}}$, soit $\\dfrac{${a} - x}{${a}} = \\dfrac{x}{${b}}$.`,
solution: `On note $x$ le côté du carré, en cm. Alors $${R}${U} = ${a} - x$ et $${U}${V} = x$.\n\nLe quadrilatère est un carré, donc $(${U}${V}) \\parallel (${S}${T1})$. D'après le théorème de Thalès dans le triangle $${R}${S}${T1}$, $\\dfrac{${a} - x}{${a}} = \\dfrac{x}{${b}}$.\n\nLes produits en croix sont égaux :\n$$\\begin{aligned} ${b} \\times (${a} - x) &= ${a} \\times x \\\\ ${a * b} - ${b}x &= ${a}x \\\\ ${a * b} &= ${a + b}x \\\\ x &= ${x} \\end{aligned}$$\n\nLe côté du carré mesure $${x}$ cm.`,
fautes: [{ a: rep(a / 2), m: `Le carré n'arrive pas au milieu de $[${R}${S}]$ : ce serait le cas seulement avec deux côtés de l'angle droit de même longueur.` }, { a: rep(a - x), m: `C'est la longueur $${R}${U}$, le morceau au-dessus du carré. On demande le côté du carré.` }, { a: rep(b - x), m: `C'est la longueur $${W}${T1}$, le morceau à côté du carré. On demande le côté du carré.` }]
});
},
() => {
const [l, e1, e2] = cherche(() => [rnd(26, 60) / 10, rnd(5, 14) / 10, rnd(10, 26) / 10], ([x, y, z]) => z > y + 0.3 && z < x * 0.6 && !Number.isInteger(x) && [x / 2, dix(Math.sqrt(x * x - z * z) / 2), Math.round(Math.sqrt(x * x - z * z) * 50) / 100].every((w) => Math.abs(w - z) > 0.01)), p = prenom(), h = Math.round(Math.sqrt(l * l - e2 * e2) / 2 * 100) / 100;
const S = [30, 150], H = [30, 24], P = [112, 150], H2 = [30, 52], P2 = [146, 150], M = sur(H2, P2, 0.5);
return exo({
title: 'Le chat sur l\'échelle', skill: 'Utiliser la médiane issue de l\'angle droit',
statement: `${PLUS}Une échelle de $${nb(l)}$ m est appuyée contre un mur vertical, sur un sol horizontal. Un chat dort exactement au milieu de l'échelle. Au départ, le pied de l'échelle est à $${nb(e1)}$ m du mur. L'échelle glisse, et son pied s'arrête à $${nb(e2)}$ m du mur. Le chat n'a pas bougé de son barreau.${fig(`Un mur vertical et un sol horizontal se coupent au point S, le bas du mur. L'échelle est dessinée deux fois : au départ, en pointillés, puis après la glissade, en trait plein. Le chat, au point M, est au milieu de l'échelle, d'après le codage. Le segment [SM] est tracé.`, trait([30, 4], S, C.gris, 3) + trait(S, [210, 150], C.gris, 3) + trait(H, P, C.gris, 2.2, '6 5') + trait(H2, P2, C.orange, 4) + trait(S, M, C.rouge, 2.6) + code(H2, M, 1, { c: C.encre }) + code(M, P2, 1, { c: C.encre }) + droit(S, H, P, { c: C.encre }) + point(M) + gras([19, 164], 'S') + gras([M[0] + 14, M[1] - 7], 'M') + T(M[0] - 32, M[1] + 14, '?', { c: C.rouge, g: 700, t: 17, h: 1 }))}À quelle distance $SM$ du bas du mur se trouve-t-il maintenant, en mètres ? Ne pas arrondir.`, answer: rep(l / 2),
hint1: 'Le mur, le sol et l\'échelle forment un triangle rectangle. Que représente $[SM]$ dans ce triangle ?', hint2: '$M$ est le milieu de l\'hypoténuse : c\'est le centre du cercle circonscrit au triangle rectangle.',
solution: `Le mur et le sol sont perpendiculaires : l'échelle est l'hypoténuse d'un triangle rectangle en $S$.\n\nLe chat est au milieu $M$ de cette hypoténuse, donc $[SM]$ est la médiane issue de l'angle droit. Elle mesure la moitié de l'hypoténuse :\n$$SM = ${nb(l)} \\div 2 = ${nb(l / 2)}$$\n\nLe chat est à $${nb(l / 2)}$ m du point $S$. C'était déjà vrai avant la glissade : pendant que l'échelle glisse, il se déplace sur un cercle de centre $S$.`,
fautes: [{ a: rep(l), m: 'C\'est la longueur de toute l\'échelle. Le chat est au milieu.' }, { a: rep(e2 / 2), m: 'C\'est la distance du chat au mur, mesurée à l\'horizontale. On demande sa distance au point $S$.' }, { a: [rep(h), rep(dix(h))], m: 'C\'est la hauteur du chat au-dessus du sol. On demande sa distance au point $S$, en ligne droite.' }, { a: rep(e2), m: 'C\'est la distance entre le pied de l\'échelle et le mur. Repère le point $M$ et le segment $[SM]$.' }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["4G2"] = "1b84b3";
