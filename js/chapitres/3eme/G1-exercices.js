// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/N1.js, js/familles/N2.js, js/familles/N2bis.js, js/familles/N3.js, js/familles/N4.js, js/familles/N5.js, js/familles/G0.js, js/familles/G1.js, js/familles/G2.js, js/familles/G2bis.js, js/familles/G3.js, js/familles/G4.js, js/familles/G5.js, js/familles/G6.js, js/familles/G7.js, js/familles/Org1.js, js/familles/Org2.js, js/familles/Org3.js, js/familles/Org4.js, js/familles/Algo.js, js/familles/3T1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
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
_h3b_thRatio() {
const [p, q] = this.randChoice([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [3, 8], [5, 8], [3, 10], [7, 10]]);
return { p, q };
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_G1() {
const AM = rnd(2, 5), MB = rnd(2, 6, [AM]), k = rnd(2, 3), AB = AM + MB, BC = AB * k, MN = AM * k, fausse = rnd(1, 3), D = fausse === 3 ? AB : MB;
return {
type: 'relations', sujet: 'théorème de Thalès', intro: `$M$ est sur $[AB]$, $N$ est sur $[AC]$ et $(MN)$ est parallèle à $(BC)$. On sait que $AM = ${AM}$ cm, $MB = ${MB}$ cm et $BC = ${BC}$ cm. ${nom()} calcule $MN$.`, fausse, v: { AM, MB, AB, BC, MN },
lignes: [`$${fr('AM', fausse === 1 ? 'MB' : 'AB')} = ${fr('MN', 'BC')}$`, `$${fr(AM, D)} = ${fr('MN', BC)}$`, `$MN = ${fausse === 3 ? G.formatFraction(AB * BC, AM) : G.formatFraction(AM * BC, MB)}$`],
pourquoi: ['', `$[MB]$ n'est pas un côté du triangle $ABC$. Le côté qui correspond à $[AM]$ est $[AB]$, et $AB = ${AM} + ${MB} = ${AB}$ cm.`, `Le rapport utilise le côté entier : $AB = ${AM} + ${MB} = ${AB}$ cm, et non $MB$.`, `Le produit en croix donne $MN \\times ${AB} = ${AM} \\times ${BC}$. Il faut donc diviser par $${AB}$, et non par $${AM}$.`][fausse],
correction: `$${fr(AM, AB)} = ${fr('MN', BC)}$, donc $MN = ${fr(`${AM} \\times ${BC}`, AB)} = ${MN}$ cm.`,
demande: 'Combien mesure $MN$, en centimètres ?', reponse: MN, cible: 'MN',
indice: 'Contrôle les côtés choisis, puis les longueurs, puis le calcul.', indice2: fausse === 3 ? 'Le triangle $AMN$ est à l\'intérieur du triangle $ABC$ : $MN$ est plus petit que $BC$.' : 'Les longueurs du triangle $ABC$ partent du sommet commun $A$.'
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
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
methode_G1(tier) {
if (tier < 2 || tier > 3) return null;
const k = rnd(2, 4), am = rnd(2, 6), an = rnd(3, 7, [am]), ab = am * k, ac = an * k;
return ordre({
redaction: true, sujet: `Le point $M$ est sur le segment $[AB]$, le point $N$ est sur le segment $[AC]$, et $(MN) \\parallel (BC)$. On donne $AM = ${am}$, $AB = ${ab}$ et $AN = ${an}$ (en cm). On veut calculer $AC$. Les étapes sont mélangées.`,
etapes: ['Les droites $(MB)$ et $(NC)$ se coupent en $A$ et les droites $(MN)$ et $(BC)$ sont parallèles.', 'Ces deux conditions permettent d\'appliquer le théorème de Thalès : $\\dfrac{AM}{AB} = \\dfrac{AN}{AC} = \\dfrac{MN}{BC}$.', `On garde les deux premiers rapports et on remplace les longueurs connues : $\\dfrac{${am}}{${ab}} = \\dfrac{${an}}{AC}$.`, `On utilise l'égalité des produits en croix : $AC = \\dfrac{${an} \\times ${ab}}{${am}}$.`, `La longueur $AC$ est donc égale à $${ac}$ cm.`],
retenir: 'On vérifie les conditions du théorème avant d\'écrire les rapports, et on n\'utilise ensuite que ceux qui contiennent des longueurs connues.'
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
const nb = G.atelier.nb;
const frac = G.atelier.frac;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const C = G.atelierFigures.C;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const rect = G.atelierFigures.rect;
const polygone = G.atelierFigures.polygone;
const cercle = G.atelierFigures.cercle;
const ellipse = G.atelierFigures.ellipse;
const point = G.atelierFigures.point;
const fig = G.atelierFigures.fig;
const PROPORTION = 'Les longueurs sont proportionnelles : on multiplie par un même nombre.';
const quotients = (t) => [...String(t).matchAll(/\\frac\{(\w\w)\}\{(\w\w)\}/g)].map((m) => [m[1], m[2]]);
const mauvaisQuotient = (choix, bon) => {
const V = quotients(bon), F = quotients(choix), k = F.findIndex((x, i) => x.join() !== V[i].join()), [haut, bas] = F[k], S = [...V[k][0]].find((x) => V[k][1].includes(x));
if (haut === V[k][1] && bas === V[k][0]) return F.length > 1 ? 'Les trois quotients ne sont pas dans le même sens. Le même triangle doit être en haut partout.' : 'Ce quotient est retourné. Dans celui de l\'énoncé, c\'est le côté du petit triangle qui est en haut.';
if (S && !bas.includes(S) && [...bas].every((x) => V[k].join('').includes(x))) return `$[${bas}]$ n'est le côté d'aucun des deux triangles. Sur les sécantes, les longueurs partent du point commun $${S}$.`;
return `$[${haut}]$ et $[${bas}]$ ne se correspondent pas. Deux côtés correspondants sont sur la même droite, ou sont parallèles.`;
};
const uniques = (l) => l.filter((e, i) => !l.slice(0, i).some((d) => Array.isArray(d.a) && Array.isArray(e.a) && d.a.some((v) => e.a.includes(v))));
const valeurs = (x, juste) => (x > 0 && Number.isFinite(x) && Math.abs(x - juste) > 1e-9 ? [x, +x.toFixed(2), +x.toFixed(1)] : []).filter((v, i, t) => t.indexOf(v) === i && Math.abs(v - x) <= x / 20 && Math.abs(v - juste) > 1e-9).map((v) => String(+v.toFixed(6)).replace('.', ','));
const prevues = (juste, l) => uniques(l.map(([v, m]) => ({ a: [...new Set([].concat(v).flatMap((x) => valeurs(x, juste)))], m })).filter((e) => e.a.length));
const NOMS = [['S', 'M', 'N', 'P', 'Q'], ['O', 'E', 'F', 'G', 'H'], ['I', 'J', 'K', 'L', 'M'], ['R', 'S', 'T', 'U', 'V'], ['A', 'M', 'N', 'B', 'C'], ['K', 'P', 'R', 'S', 'T']], SANS = NOMS.filter((n) => !/[A-F]/.test(n.join('')));
const petit = (...P) => polygone(P, { fond: C.bleu, f: 0.2, c: C.bleu, w: 2.4 }), grand = (...P) => polygone(P, { fond: C.orange, f: 0.1, c: C.orange, w: 5 });
const trait = (A, B, o) => L(A[0], A[1], B[0], B[1], o), gras = { g: 700, h: 1 };
const secantes = ([S, M, N, P, Q], m, n, plein) => {
const a = pick([0, 90, 180, 270]) * Math.PI / 180, s = pick([1, -1]), tourne = (x, y) => [s * x * Math.cos(a) - y * Math.sin(a), s * x * Math.sin(a) + y * Math.cos(a)], fois = (v, k) => [v[0] * k, v[1] * k], unite = (v) => fois(v, 1 / Math.hypot(...v));
const p = tourne(-62, 100), q = tourne(78, 100), O = [0, 0], [u, v] = [unite(p), unite(q)], e = p[0] * q[1] - p[1] * q[0] > 0 ? 1 : -1;
const cote = plein ? 1 : -0.55, milieu = (t) => (plein ? (t > 0 ? 0 : 1) : m * n > 0 ? -0.55 : 0), nomme = (X, t, w, f, c, h) => { const r = Math.sign(t) * (h === 1 ? 11.5 : 14); return T(X[0] * t + (w[1] * f + w[0] * h) * r, X[1] * t + (w[1] * h - w[0] * f) * r + 5, c, gras); }, d = m > 0 && n > 0 ? [-u[0] - v[0], -u[1] - v[1]] : m < 0 && n > 0 ? [u[0] - v[0], u[1] - v[1]] : [v[0] - u[0], v[1] - u[1]], l = unite(d);
const [A, B] = [fois(p, m), fois(q, n)], long = (X, Y, c) => { const w = unite([Y[0] - X[0], Y[1] - X[1]]); return L(X[0] - 14 * w[0], X[1] - 14 * w[1], Y[0] + 14 * w[0], Y[1] + 14 * w[1], { c, w: 2.4 }); };
return (plein ? grand(O, p, q) + petit(O, A, B) : [[p, m], [q, n]].map(([X, t]) => trait(fois(X, Math.min(0, t) - 0.12), fois(X, 1.12))).join('') + long(A, B, C.bleu) + long(p, q, C.orange) + [O, A, B, p, q].map((X) => point(X)).join(''))
+ nomme(p, m, u, e, M, milieu(m)) + nomme(p, 1, u, e, P, cote) + nomme(q, n, v, -e, N, milieu(n)) + nomme(q, 1, v, -e, Q, cote) + T(l[0] * (plein || m < 0 || n < 0 ? 16 : 23), l[1] * (plein || m < 0 || n < 0 ? 16 : 23) + 5, S, gras);
};
const CROQUIS = {
emboites: { b: [[-0.62, 0.9, 0.7, 0.9], [-1.3, 2, 1.45, 2]], n: [[0, 0, -1.17, 2.1], [0, 0, 1.33, 2.1]], d: 'deux droites se coupent en un point, et deux droites bleues les coupent toutes les deux, du même côté de ce point', m: '' },
papillon: { b: [[-0.62, -0.8, 0.56, -0.8], [-0.8, 1.2, 0.98, 1.2]], n: [[0.52, -0.96, -0.73, 1.35], [-0.58, -0.92, 0.85, 1.35]], d: 'deux droites se coupent en un point, et deux droites bleues les coupent toutes les deux, de part et d\'autre de ce point', m: '' },
penchees: { b: [], n: [[0, 0, -1.17, 2.1], [0, 0, 1.33, 2.1], [-0.72, 0.8, 0.98, 1.24], [-1.3, 2.02, 1.35, 1.7]], d: 'deux droites se coupent en un point, deux autres droites les coupent, aucune droite n\'est bleue', m: 'aucune droite n\'est bleue. Rien ne dit que deux droites sont parallèles.' },
paralleles: { b: [[-1, 0.4, 1.35, 0.4], [-1.3, 1.6, 1.05, 1.6]], n: [[-0.45, 0, -0.95, 2], [1, 0, 0.5, 2]], d: 'deux droites bleues sont coupées par deux autres droites, qui ne se coupent pas entre elles', m: 'les deux droites qui coupent les bleues ne se coupent pas entre elles. Sans point commun, il n\'y a pas deux triangles.' },
brisee: { b: [[-0.62, 0.9, 0.3, 0.9], [-1.3, 2, 1.75, 2]], n: [[0, 0, -1.17, 2.1], [0, 0, 0.12, 0.9], [0.12, 0.9, 1.7, 2.1]], d: 'deux droites bleues coupent deux traits partis du même point, mais l\'un de ces traits change de direction', m: 'un des traits change de direction. Les points ne sont pas alignés de ce côté.' },
sommet: { b: [[-0.95, 0, 0.95, 0], [-1.3, 1.7, 1.45, 1.7]], n: [[0, 0, -1.17, 1.9], [0, 0, 1.33, 1.9]], d: 'deux droites se coupent en un point, une droite bleue passe par ce point et une autre droite bleue les coupe', m: 'une droite bleue passe par le point commun. Il n\'y a qu\'un seul triangle.' }
};
const croquis = (k, x, y) => {
const a = pick([0, 0, 90, 180, 270, 25, -30, 155]) * Math.PI / 180, s = pick([1, -1]), tourne = ([u, v]) => [s * u * Math.cos(a) - v * Math.sin(a), s * u * Math.sin(a) + v * Math.cos(a)];
const seg = [...CROQUIS[k].b.map((t) => [t, C.bleu]), ...CROQUIS[k].n.map((t) => [t, C.encre])].map(([t, c]) => [tourne(t.slice(0, 2)), tourne(t.slice(2)), c]);
const X = seg.flatMap((t) => [t[0][0], t[1][0]]), Y = seg.flatMap((t) => [t[0][1], t[1][1]]), [x0, x1, y0, y1] = [Math.min(...X), Math.max(...X), Math.min(...Y), Math.max(...Y)], u = Math.min(130 / (x1 - x0), 84 / (y1 - y0));
const place = ([p, q]) => [x + 65 + (p - (x0 + x1) / 2) * u, y + 42 + (q - (y0 + y1) / 2) * u];
return seg.reverse().map(([p, q, c]) => trait(place(p), place(q), { c, w: c === C.bleu ? 3.4 : 2 })).join('');
};
const erreurs = (q, o) => {
const S = q.statement.replace(/<svg[\s\S]*?<\/svg>|<[^>]*>/g, ' '), n = o.nombres(S), juste = Number(String(q.answer).replace(',', '.')), bon = q.options && q.options[q.correctIndex];
const V = Object.fromEntries([...S.matchAll(/\b([A-Z]{2}) = (\d+(?:\{,\}\d+)?)/g)].map((m) => [m[1], Number(m[2].replace('{,}', '.'))]));
const f = (x, m) => prevues(juste, [[x, m]]);
const longueur = (x, k, p, q, r, s) => {
const [K, P, Q] = [V[k], V[p], V[q]], mot = P > Q ? 'grand' : 'petit', reste = s === 'O' ? P + Q : Math.abs(P - Q), long = s === 'O' ? 'OB' : 'AB';
const faux = s === 'O' ? K * reste / Q : P > Q ? K * reste / Q : K * P / reste;
return [
...f(K * Q / P, `Tu as retourné un quotient. Comme $${p}$ est plus ${mot} que $${q}$, $${x}$ est plus ${mot} que $${k}$.`),
...f(faux, x === 'AC' ? 'C\'est la longueur $NC$. On demande $AC$, mesurée depuis le point commun $A$.' : `C'est ce qu'on obtient avec $${r}$ à la place de $${long}$. $[${r}]$ n'est pas un côté de triangle : on part du point commun $${s}$.`),
...f(K + P - Q, `C'est ce qu'on obtient en gardant le même écart qu'entre $${p}$ et $${q}$. ${PROPORTION}`),
...f(K, `C'est la longueur $${k}$, déjà connue. $${x}$ est dans l'autre triangle : écris un quotient qui contient $${x}$ et $${k}$.`)
];
};
const AN = () => longueur('AN', 'AC', 'AM', 'AB', 'MB', 'A'), AC = () => longueur('AC', 'AN', 'AB', 'AM', 'MB', 'A'), MN = () => longueur('MN', 'BC', 'AM', 'AB', 'MB', 'A'), BC = () => longueur('BC', 'MN', 'AB', 'AM', 'MB', 'A');
const OD = () => longueur('OD', 'OC', 'OB', 'OA', 'AB', 'O');
switch (q.title) {
case 'Écrire l\'égalité de Thalès (triangles emboîtés)': case 'Écrire l\'égalité de Thalès (configuration papillon)':
return q.options.filter((t) => t !== bon).map((t) => ({ a: t, m: mauvaisQuotient(t, bon) }));
case 'Coefficient de réduction dans une configuration de Thalès':
return [...f(V.AB / V.AM, 'C\'est le coefficient d\'agrandissement, de $AMN$ vers $ABC$. Celui d\'une réduction est plus petit que $1$.'), ...f(V.AM / (V.AB - V.AM), 'Tu as divisé par $MB$. Le coefficient compare deux côtés correspondants : ils partent tous les deux de $A$.'),
...f((V.AB - V.AM) / V.AB, 'Tu as comparé $MB$ et $AB$. Or $[MB]$ n\'est pas un côté du petit triangle.'), ...f(V.AB - V.AM, 'C\'est une différence. Un coefficient est un quotient : par quel nombre multiplie-t-on les longueurs de $ABC$ ?')];
case 'Thalès direct : calcul de AN (Configuration emboîtée)': case 'Configuration emboîtée classique': case 'Réciproque de Thalès : trouver la bonne position': return AN();
case 'Thalès direct : calcul de AC (Configuration emboîtée)': return AC();
case 'Thalès direct : calcul de la base BC': return BC();
case 'Thalès direct : calcul de MN': return MN();
case 'Thalès avec calcul de longueur totale': V.AB = V.AM + V.MB; return BC();
case 'Thalès puis soustraction : calcul de NC':
return [...f(V.AC * V.AM / V.AB, 'C\'est la longueur $AN$. On demande $NC$, le reste du côté $[AC]$.'), ...f(V.AB - V.AM, 'C\'est la longueur $MB$. Les deux restes, $MB$ et $NC$, ne sont pas égaux : les longueurs sont proportionnelles.'),
...f(V.AC * V.AM / (V.AB - V.AM), 'C\'est ce qu\'on obtient avec $MB$ à la place de $AB$. Calcule d\'abord $AN$, avec des côtés qui partent de $A$.')];
case 'Problème : mesurer une hauteur grâce à l\'ombre': {
const [b, s, g] = n, mot = b > s ? 'plus haut' : 'moins haut';
return [...f(g * s / b, `Tu as retourné un quotient. Le bâton est ${mot} que la longueur de son ombre : c'est pareil pour l'autre objet.`), ...f(g + b - s, `C'est ce qu'on obtient en gardant le même écart entre la hauteur et l'ombre. ${PROPORTION}`)];
}
case 'Thalès et périmètres': {
const [a, b, p] = n, g = /périmètre du triangle \$ABC\$, en/.test(S), k = g ? b / a : a / b;
return [...f(p / k, `Tu as utilisé le coefficient à l'envers. $${g ? 'ABC' : 'AMN'}$ est le ${g ? 'grand' : 'petit'} triangle : son périmètre est le plus ${g ? 'grand' : 'petit'} des deux.`),
...f(p * k * k, 'Tu as multiplié par le carré du coefficient. C\'est la règle des aires. Un périmètre est une somme de longueurs.'), ...f(p + (g ? b - a : a - b), `C'est ce qu'on obtient en gardant l'écart entre les deux côtés donnés. ${PROPORTION}`)];
}
case 'Trouver l\'erreur : théorème de Thalès':
return ['1', '2', '3'].filter((k) => k !== q.answer).map((a) => ({ a, m: a > q.answer ? 'Cette ligne découle d\'une ligne fausse, placée plus haut. On demande la première ligne fausse.' : a === '1' ? 'Cette ligne est juste : ce sont des côtés correspondants, avec le petit triangle en haut. Contrôle la suite.' : 'Cette ligne est juste : chaque longueur est à sa place. Contrôle le calcul qui suit.' }));
case 'Corriger l\'erreur : théorème de Thalès': {
const copie = (S.match(/Ligne 3\*\* : \$MN = ([^$]+)\$/) || ['', ''])[1], [h, d] = [...copie.matchAll(/\d+/g)].map(Number);
V.AB = V.AM + V.MB;
return [...f(h / (d || 1), 'C\'est encore le résultat de la copie. Cherche la première ligne fausse, puis refais le calcul à partir d\'elle.'), ...MN()];
}
case 'Les droites sont-elles parallèles ?': case 'Les droites sont-elles parallèles ? (configuration papillon)': {
const produits = `Compare les produits en croix, $${nb(n[0])} \\times ${nb(n[3])}$ et $${nb(n[1])} \\times ${nb(n[2])}$.`;
return [{ a: /^On ne peut pas/, m: 'Aucun angle n\'est nécessaire. Avec quatre longueurs, prises depuis le point commun, on compare deux quotients.' },
{ a: /\(théorème/, m: 'Ce théorème s\'utilise quand on sait déjà que les droites sont parallèles. Ici, c\'est justement la question.' },
{ a: /^Oui/, m: `${produits} La réciproque demande deux quotients égaux.` }, { a: /^Non/, m: `${produits} La contraposée demande deux quotients différents.` }];
}
case 'Les droites sont-elles parallèles ? (calcul préalable)':
return [{ a: /^Oui|^Non/, m: 'Calcule d\'abord les longueurs qui partent de $A$. Compare ensuite $\\dfrac{AM}{AB}$ et $\\dfrac{AN}{AC}$ avec les produits en croix.' }];
case 'Thalès en configuration papillon (Droites sécantes)': return OD();
case 'Thalès papillon avec calcul préalable': V.OB = V.AB - V.OA; return OD();
case 'Configuration Papillon': return longueur('OC', 'OD', 'OB', 'OA', 'AB', 'O');
case 'Problème type brevet : largeur d\'une rivière': return longueur('BD', 'AC', 'OB', 'OA', 'AB', 'O');
case 'Problème type brevet : réciproque puis calcul': V.AB = V.AM + V.MB; return V.MN ? BC() : MN();
case 'Défi : Thalès algébrique avec inconnue $x$': case 'Défi Seconde : Thalès et équation avec $x$': {
const b = V.MB, a = V.AN, c = /Seconde/.test(q.title) ? V.AC - a : V.NC;
return [...f(juste + b, 'C\'est la longueur $AB$, c\'est-à-dire $x$ plus $MB$. On demande $x$, la longueur $AM$.'), ...f(b * a / (a + c), 'C\'est ce qu\'on obtient en mettant $MB$ en face de $AC$. Dans $\\dfrac{x}{AB} = \\dfrac{AN}{AC}$, le côté $[AB]$ part de $A$.'),
...f(b * c / a, `Tu as retourné un quotient. Comme $AN$ est plus ${a > c ? 'grand' : 'petit'} que $NC$, $AM$ est plus ${a > c ? 'grand' : 'petit'} que $MB$.`), ...f(b + a - c, `C'est ce qu'on obtient en gardant l'écart entre $AN$ et $NC$. ${PROPORTION}`)];
}
case 'Problème type brevet : Thalès et aires': {
const [a, b, s] = n, k = a / b;
return [...f(s * k, 'Tu as multiplié l\'aire par le coefficient des longueurs. Une aire se multiplie par le carré de ce coefficient.'), ...f(s - s * k * k, 'C\'est l\'aire qui reste, celle du quadrilatère $MBCN$. On demande celle du triangle $AMN$.'), ...f(s / k / k, 'C\'est ce qu\'on obtient en agrandissant. $AMN$ est le petit triangle : son aire est plus petite que celle de $ABC$.')];
}
case 'Problème type brevet : Pythagore puis Thalès':
V.BC = Math.hypot(V.AB, V.AC);
return [...f(V.BC, 'C\'est la longueur $BC$, l\'hypoténuse du grand triangle. Il reste une étape, avec le théorème de Thalès.'), ...f(V.AC * V.AM / V.AB, 'C\'est la longueur $AN$. Pour $MN$, le côté correspondant est $[BC]$ : calcule-le d\'abord.'), ...MN()];
case 'Produit en croix dans Thalès':
return [...f(4.5, 'Tu as retourné un quotient. Dans $\\dfrac{4}{3}$, le nombre du haut est le plus grand : c\'est pareil dans l\'autre quotient.'), ...f(7, `C'est ce qu'on obtient en gardant l'écart entre $4$ et $3$. Dans deux quotients égaux, on multiplie en haut et en bas par un même nombre.`)];
case 'Thalès et homothétie':
return [...f(0.25, 'C\'est le rapport dans l\'autre sens, de $ABC$ vers $AMN$. Ici, on agrandit.'), { a: '-4', m: 'Un rapport négatif correspond à un papillon. Ici, $M$ et $B$ sont du même côté de $A$.' }, ...f(9, 'C\'est la longueur $MB$. Le rapport est un quotient de deux longueurs qui partent de $A$.')];
default: return [];
}
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_G1(q, o) { return uniques(erreurs(q, o)); },
familles_G1() {
return {
1: [
() => {
const [S, M, N, P, Q] = pick(NOMS), pap = rnd(0, 1), sens = pick([1, -1]), c = pick([0.6, 0.7, 0.8, 1.2, 1.3, 1.4, 1.5, 1.6, 1.8, 2.5]), bas = rnd(0, 1);
const [w, x, i, j] = cherche(() => [rnd(1, 3), rnd(-2, 1), rnd(1, 4), rnd(2, 6)], ([w, x, i, j]) => i < j && w * i > 1 && (pap ? i + j < 9 : w * (j - i) > 1) && w * j < 13 && (Math.max(0, (x + w) * j, pap ? -x * i : 0) - Math.min(0, x * j, pap ? -(x + w) * i : 0)) < 13
&& ![i, j, w * i, w * j].includes(+(c * i).toFixed(2)) && ![i, j, w * i, w * j].includes(+(c * j).toFixed(2)));
const e = pap ? -i : i, pts = { [S]: [0, 0], [M]: [x * e, sens * e], [N]: [(x + w) * e, sens * e], [P]: [x * j, sens * j], [Q]: [(x + w) * j, sens * j] }, X = Object.values(pts).map((p) => p[0]), Y = Object.values(pts).map((p) => p[1]);
const x0 = Math.min(...X) - 1, x1 = Math.max(...X) + 1, y0 = Math.min(...Y) - 1, y1 = Math.max(...Y) + 1, u = 21, D = Object.fromEntries(Object.entries(pts).map(([k, p]) => [k, [u * p[0], u * p[1]]]));
let g = ''; for (let k = x0; k <= x1; k++) g += L(k * u, y0 * u, k * u, y1 * u, { c: C.gris, w: 0.6 }); for (let k = y0; k <= y1; k++) g += L(x0 * u, k * u, x1 * u, k * u, { c: C.gris, w: 0.6 });
const oblique = x && (rnd(0, 1) || !(x + w)) ? [M, P] : [N, Q], [k, d] = bas ? [oblique[0], oblique[1]] : [oblique[1], oblique[0]], [ck, cd] = bas ? [i, j] : [j, i], v = +(c * cd).toFixed(2), r = +(c * ck).toFixed(2);
const ecrire = (k, dx, dy) => T(D[k][0] + dx, D[k][1] + dy, k, gras), bout = (s) => (s > 0 ? 17 : -7), ecrit = g + grand(D[S], D[P], D[Q]) + petit(D[S], D[M], D[N]) + ecrire(P, -5, bout(sens)) + ecrire(Q, 5, bout(sens))
+ (pap ? ecrire(M, 5, bout(-sens)) + ecrire(N, -5, bout(-sens)) + (x < 0 && x + w > 0 ? ecrire(S, -15, 5) : ecrire(S, (x < 0 ? -11 : 11) * sens, -6)) : ecrire(M, -13, 5 - 4 * sens) + ecrire(N, 13, 5 - 4 * sens) + ecrire(S, 0, bout(-sens)));
const faux = prevues(r, [[v * v / r, `Tu as retourné le quotient. Sur la figure, $[${S}${k}]$ est plus ${ck > cd ? 'long' : 'court'} que $[${S}${d}]$.`], ...(pap ? [] : bas ? [[v - r, `C'est la longueur $${k}${d}$. On demande $${S}${k}$, à partir du point commun $${S}$.`]] : [[r - v, `C'est la longueur $${d}${k}$. On demande $${S}${k}$, à partir du point commun $${S}$.`]]),
[w * ck, 'C\'est un nombre de carreaux. On demande une longueur en centimètres : sers-toi d\'un quotient.'], [v + w * (ck - cd), `Tu as ajouté ou retiré les carreaux d'écart. ${PROPORTION}`]]);
return exo({
title: 'Thalès sur un quadrillage', skill: 'Lire un coefficient sur une figure',
statement: `Les droites $(${M}${P})$ et $(${N}${Q})$ se coupent en $${S}$.${fig(`Quadrillage. Chaque point est repéré par sa colonne et sa ligne : ${[S, M, N, P, Q].map((k) => `${k} (${pts[k][0] - x0} ; ${pts[k][1] - y0})`).join(', ')}. Les segments [${M}${N}] et [${P}${Q}] suivent les lignes du quadrillage.`, ecrit)}On donne $${S}${d} = ${nb(v)}$ cm. Quelle est la longueur $${S}${k}$, en cm ?\n\n*Un carreau ne mesure pas $1$ cm.*`,
answer: rep(r), hint1: `$[${S}${d}]$ et $[${S}${k}]$ sont penchés : on ne peut pas y compter les carreaux. Quels côtés des deux triangles suivent les lignes ?`,
hint2: `$[${M}${N}]$ mesure $${w * i}$ carreaux et $[${P}${Q}]$ en mesure $${w * j}$. Le quotient $\\dfrac{${S}${k}}{${S}${d}}$ est égal à $${frac(w * ck, w * cd)}$.`,
solution: `$[${M}${N}]$ et $[${P}${Q}]$ suivent les lignes du quadrillage : ils sont parallèles. Ils mesurent $${w * i}$ et $${w * j}$ carreaux.\n\nD'après le théorème de Thalès, $\\dfrac{${S}${k}}{${S}${d}} = ${frac(w * ck, w * cd)}$.\n\nDonc $${S}${k} = ${nb(v)} \\times ${frac(w * ck, w * cd)} = ${nb(r)}$ cm.`,
fautes: faux
});
},
() => {
const b = pick(['emboites', 'papillon']), l = melange([b, ...tire(['penchees', 'paralleles', 'brisee', 'sommet'], 3)]), k = l.indexOf(b) + 1, autres = l.map((x, i) => [i + 1, CROQUIS[x].m]).filter((x) => x[1]);
return exo({
title: 'Reconnaître une configuration de Thalès', skill: 'Vérifier les conditions du théorème', placeholder: 'Un numéro',
statement: `Sur ces figures, les droites **bleues** sont parallèles.${fig(l.map((x, i) => `Figure ${i + 1} : ${CROQUIS[x].d}.`).join(' '), l.map((x, i) => croquis(x, 168 * (i % 2), 122 * (i > 1)) + T(168 * (i % 2) + 65, 122 * (i > 1) + 106, `Figure ${i + 1}`, { t: 13, g: 700 })).join(''))}Sur quelle figure peut-on utiliser le théorème de Thalès ?\n\n*Écrire seulement son numéro.*`,
answer: String(k), acceptedAnswers: [`figure ${k}`, `la figure ${k}`], hint1: 'Il faut deux droites qui se coupent en un point, et deux droites parallèles qui les coupent toutes les deux, sans passer par ce point.',
hint2: `Figure ${autres[0][0]} : ${autres[0][1]}`,
solution: `C'est la **figure ${k}** : deux droites se coupent en un point, et deux parallèles les coupent. ${b === 'papillon' ? 'Les triangles sont en papillon.' : 'Les triangles sont emboîtés.'}\n\n${autres.map(([i, m]) => `• Figure ${i} : ${m}`).join('\n')}`,
fautes: autres.map(([i, m]) => ({ a: String(i), m: `Figure ${i} : ${m}` }))
});
}
],
2: [
() => {
const n = pick(SANS), [S, M, N, P, Q] = n, pap = rnd(0, 1), mode = pick([0, 0, 1, 2]), i = rnd(0, 3), sens = rnd(0, 1), grandCherche = i % 2, [x, X] = i < 2 ? [S + N, S + Q] : [M + N, P + Q];
const [a, b, c] = cherche(() => [rnd(3, 12), rnd(5, 18), rnd(4, 20)], ([a, b, c]) => a < b && 4 * a >= b && 5 * a <= 4 * b && (grandCherche ? c < 13 : c > 6) && new Set([a, b, c, pap ? a + b : b - a, pap ? 1 : a + b]).size === 5), r = pap ? a + b : b - a;
const [SM, SP, MP] = [S + M, S + P, M + P], q = (u, v) => `\\dfrac{${sens ? v : u}}{${sens ? u : v}}`, [h, d] = grandCherche ? [c, X] : [x, c], donne = [[SM, a], [MP, r], [SP, b]].filter((t, k) => k !== [2, 0, 1][mode]);
const calcul = [`$${SP} = ${pap ? `${MP} - ${SM} = ${r} - ${a}` : `${SM} + ${MP} = ${a} + ${r}`} = ${b}$ cm`, `$${SM} = ${pap ? `${MP} - ${SP}` : `${SP} - ${MP}`} = ${pap ? r : b} - ${pap ? b : r} = ${a}$ cm`][mode];
return qcm({
title: 'Quelle égalité faut-il écrire ?', skill: 'Traduire une figure par une égalité de quotients',
statement: `Sur la figure, $(${M}${N}) \\parallel (${P}${Q})$. On donne ${donne.map(([t, v]) => `$${t} = ${v}$ cm`).join(', ')} et $${grandCherche ? x : X} = ${c}$ cm.${fig(`Deux droites se coupent en ${S}. ${pap ? `${S} est entre ${M} et ${P}, et entre ${N} et ${Q}` : `${M} est entre ${S} et ${P}, et ${N} est entre ${S} et ${Q}`}. Les droites (${M}${N}) et (${P}${Q}) sont parallèles.`, secantes(n, (pap ? -1 : 1) * a / b, (pap ? -1 : 1) * a / b, 1))}On cherche $${grandCherche ? X : x}$. Quelle égalité est juste ?`,
bon: `$${q(a, b)} = ${q(h, d)}$`,
faux: [[`$${mode === 1 ? q(r, b) : q(a, r)} = ${q(h, d)}$`, `$${r}$ cm, c'est la longueur $${MP}$. Or $[${MP}]$ n'est un côté d'aucun des deux triangles : pars du point commun $${S}$.`],
[`$${q(a, b)} = ${q(d, h)}$`, 'Les deux quotients ne sont pas dans le même sens. Le même triangle doit être en haut à gauche et à droite du signe égal.'],
[`$${q(a, d)} = ${q(h, b)}$`, `Dans le premier quotient, $[${SM}]$ et $[${X}]$ ne se correspondent pas. Deux côtés correspondants sont sur la même droite, ou sont parallèles.`]],
hint1: 'Quels sont les deux triangles, et quel est leur point commun ? Cherche ensuite dans quel triangle se trouve chaque longueur.', hint2: calcul ? `Il faut d'abord une longueur qui part de $${S}$ : ${calcul}.` : `$[${SM}]$ et $[${SP}]$ se correspondent : ils sont sur la même droite. Fais de même pour $[${x}]$.`,
solution: `Le petit triangle est $${S}${M}${N}$, le grand est $${S}${P}${Q}$.\n\n${calcul ? `On calcule d'abord ${calcul}.\n\n` : ''}D'après le théorème de Thalès, $${q(SM, SP)} = ${q(x, X)}$.\n\nOn remplace par les longueurs connues : $${q(a, b)} = ${q(h, d)}$.`
});
},
() => {
const n = pick(SANS), [S, M, N, P, Q] = n, cas = rnd(0, 2), [s, t] = cas === 1 ? pick([[1, -1], [-1, 1]]) : pick([[1, 1], [-1, -1]]);
const [a, b, c, d] = cherche(() => { const [p, q] = pick([[1, 2], [2, 3], [3, 4], [2, 5], [3, 5], [4, 5]]), [u, v] = [rnd(10, 30), rnd(10, 30)], e = cas === 2 ? pick([-5, 5, 10, -10]) : 0; return [p * u, q * u, p * v, q * v + e]; }, ([a, b, c, d]) => [a, b, c, d].every((x) => x % 5 === 0 && x >= 20 && x <= 120) && new Set([a, b, c, d]).size === 4 && c < d && (a * d === b * c) === (cas !== 2)).map((x) => x / 10);
const ordre = (X, Y, e) => (e > 0 ? `${S}, ${X}, ${Y}` : `${X}, ${S}, ${Y}`), croix = `$${nb(a)} \\times ${nb(d)}$ et $${nb(b)} \\times ${nb(c)}$`, [Oui, Suffit, Quot, Ordre] = ['Oui : les quotients sont égaux et les points sont dans le même ordre.', 'Oui : les quotients sont égaux, et cela suffit.', 'Non : les quotients ne sont pas égaux.', 'Non : les points ne sont pas dans le même ordre.'];
const lire = `Lis les points le long de chaque droite : $${S}$ est-il entre $${M}$ et $${P}$ ? Est-il entre $${N}$ et $${Q}$ ?`, produits = `Compare les produits en croix : ${croix}. Sont-ils égaux ?`;
const message = { [Oui]: cas === 1 ? lire : produits, [Suffit]: cas === 2 ? produits : `L'égalité ne suffit pas : il faut aussi regarder de quel côté de $${S}$ sont les points. ${lire}`, [Quot]: produits, [Ordre]: lire }, bon = [Oui, Ordre, Quot][cas];
return qcm({
title: 'La réciproque s\'applique-t-elle ?', skill: 'Vérifier les deux conditions de la réciproque',
statement: `Les droites $(${M}${P})$ et $(${N}${Q})$ se coupent en $${S}$. La figure n'est pas à l'échelle.${fig(`Deux droites se coupent en ${S}. Sur la première, on lit dans l'ordre ${ordre(M, P, s)}. Sur la deuxième, on lit dans l'ordre ${ordre(N, Q, t)}. Les droites (${M}${N}) et (${P}${Q}) sont tracées.`, secantes(n, 0.55 * s, 0.55 * t))}On donne $${S}${M} = ${nb(a)}$ cm, $${S}${P} = ${nb(b)}$ cm, $${S}${N} = ${nb(c)}$ cm et $${S}${Q} = ${nb(d)}$ cm.\n\nPeut-on affirmer que $(${M}${N})$ et $(${P}${Q})$ sont parallèles, avec la réciproque du théorème de Thalès ?`,
bon, faux: [Oui, Suffit, Quot, Ordre].filter((x) => x !== bon).map((x) => [x, message[x]]),
hint1: 'La réciproque demande deux choses : une égalité à calculer, et un ordre à lire sur la figure.', hint2: `Pour l'égalité, compare ${croix}. Pour l'ordre, regarde si $${S}$ est entre les deux points de chaque droite.`,
solution: `**Les quotients.** On compare $\\dfrac{${S}${M}}{${S}${P}}$ et $\\dfrac{${S}${N}}{${S}${Q}}$ avec les produits en croix.\n\n$${nb(a)} \\times ${nb(d)} = ${nb(a * d)}$ et $${nb(b)} \\times ${nb(c)} = ${nb(b * c)}$ : les quotients ${cas === 2 ? 'ne sont pas égaux' : 'sont égaux'}.\n\n**L'ordre.** On lit ${ordre(M, P, s)} sur une droite et ${ordre(N, Q, t)} sur l'autre : ${cas === 1 ? 'ce n\'est pas le même ordre' : 'c\'est le même ordre'}.\n\n${['Les deux conditions sont remplies : les droites sont parallèles.', 'La réciproque ne s\'applique pas. Ici, les droites ne sont pas parallèles.', 'La réciproque ne s\'applique pas. Si les droites étaient parallèles, les quotients seraient égaux : elles ne sont donc pas parallèles.'][cas]}`
});
}
],
3: [
() => {
const { nom } = prenom(), cas = rnd(0, 2), [d, r, h] = cherche(() => [pick([20, 24, 25, 30, 36, 40]), pick([20, 25, 30, 40, 50]), rnd(5, 18)], ([d, r, h]) => d * r % 10 === 0 && h * r % 10 === 0 && d * r >= 400 && h * r >= 150 && h * r <= 900 && h < d && ![h, d].includes(h * r / 100) && ![h, d].includes(d * r / 100));
const [OB, AB] = [d * r / 100, h * r / 100], [un, de, le] = AB < 3 ? ['d\'une statue', 'de la statue', 'la statue'] : AB > 6 ? ['d\'une maison', 'de la maison', 'la maison'] : ['d\'un arbre', 'de l\'arbre', 'l\'arbre'], juste = [h, AB, OB][cas], unite = cas ? 'mètres' : 'centimètres';
const B = [0, 0], A = [0, -84], O = [176, 0], D = [238, 0], K = [238, 29.6], dessin = (AB > 6 ? polygone([[-24, 0], [-24, -56], [0, -84], [24, -56], [24, 0]], { fond: C.gris, c: C.gris, w: 1 }) : AB < 3 ? polygone([[-10, 0], [-5, -56], [0, -84], [5, -56], [10, 0]], { fond: C.gris, c: C.gris, w: 1 }) : rect(-7, -34, 14, 34, { fond: C.gris, f: 0.5, c: C.gris, w: 1 }) + ellipse(0, -56, 26, 28, { fond: C.vert, f: 0.4, c: C.vert, w: 1 }))
+ grand(O, A, B) + petit(O, D, K) + L(176, -44, 176, -5, { w: 3 }) + L(176, 5, 176, 48, { w: 3 }) + L(176, -44, 238, -44, { w: 3 }) + L(238, -44, 238, 48, { w: 3 }) + L(176, 48, 238, 48, { w: 3 }) + T(0, -91, 'A', gras) + T(0, 18, 'B', gras) + T(166, -9, 'O', gras) + T(250, 5, 'D', gras) + T(250, 36, 'C', gras) + T(207, 66, 'boîte', { t: 13 });
return exo({
title: 'La boîte qui renverse les images', skill: 'Utiliser le papillon avec deux unités',
statement: `${nom} perce un petit trou $O$ dans une boîte fermée. La lumière passe par ce trou et dessine sur le fond l'image renversée ${un}.${fig('Vue de côté. À gauche, un objet vertical [AB], A en haut. À droite, une boîte percée d\'un trou O. Au fond de la boîte, l\'image [CD], C en bas. A, O, C sont alignés, et B, O, D sont alignés sur une horizontale.', dessin)}Sur ce schéma, $(AB)$ et $(CD)$ sont parallèles. ${[`On donne $AB = ${nb(AB)}$ m, $OB = ${nb(OB)}$ m et $OD = ${d}$ cm. Quelle est la hauteur $CD$ de l'image, en **cm** ?`, `On donne $OB = ${nb(OB)}$ m, $OD = ${d}$ cm et $CD = ${h}$ cm. Quelle est la hauteur $AB$ ${de}, en **m** ?`, `On donne $AB = ${nb(AB)}$ m et $OD = ${d}$ cm. ${nom} veut une image de $${h}$ cm de haut. Quelle doit être la distance $OB$ entre le trou et ${le}, en **m** ?`][cas]}`,
answer: rep(juste), hint1: 'Quels sont les deux triangles, et quel est leur point commun ? Regarde aussi les unités.', hint2: `Mets tout en centimètres : $${cas === 1 ? 'OB' : 'AB'} = ${nb(cas === 1 ? 100 * OB : 100 * AB)}$ cm${cas ? '' : ` et $OB = ${nb(100 * OB)}$ cm`}. Écris ensuite $\\dfrac{OD}{OB} = \\dfrac{CD}{AB}$.`,
solution: `$(AC)$ et $(BD)$ se coupent en $O$, et $(AB) \\parallel (CD)$. D'après le théorème de Thalès, $\\dfrac{OD}{OB} = \\dfrac{CD}{AB}$.\n\nOn met tout en centimètres : ${[`$\\dfrac{${d}}{${nb(100 * OB)}} = \\dfrac{CD}{${nb(100 * AB)}}$.\n\nDonc $CD = \\dfrac{${d} \\times ${nb(100 * AB)}}{${nb(100 * OB)}} = ${h}$ cm.\n\nL'image mesure $${h}$ cm de haut.`, `$\\dfrac{${d}}{${nb(100 * OB)}} = \\dfrac{${h}}{AB}$.\n\nDonc $AB = \\dfrac{${nb(100 * OB)} \\times ${h}}{${d}} = ${nb(100 * AB)}$ cm.\n\nLa hauteur ${de} est de $${nb(AB)}$ m.`, `$\\dfrac{${d}}{OB} = \\dfrac{${h}}{${nb(100 * AB)}}$.\n\nDonc $OB = \\dfrac{${d} \\times ${nb(100 * AB)}}{${h}} = ${nb(100 * OB)}$ cm.\n\nLa distance $OB$ doit être de $${nb(OB)}$ m.`][cas]}`,
fautes: prevues(juste, [[cas ? 100 * juste : juste / 100, `C'est la bonne longueur, mais en ${cas ? 'centimètres' : 'mètres'}. Relis l'unité demandée.`],
[cas === 0 ? [AB * OB / d, 100 * AB * OB / d, 1e4 * AB * OB / d] : cas === 1 ? [h * d / OB, h * d / OB / 100, h * d / OB / 1e4] : [AB * h / d, 100 * AB * h / d, h * d / AB, h * d / AB / 100, h * d / AB / 1e4], 'C\'est ce qu\'on obtient en retournant un quotient. $OD$ et $CD$ sont dans le petit triangle, $OB$ et $AB$ dans le grand.'],
[cas ? juste / 100 : 100 * juste, 'Toutes les longueurs ne sont pas dans la même unité. Convertis avant d\'écrire les quotients.']])
});
},
() => {
const { nom, il } = prenom(), debout = rnd(0, 1), [n, m, u, v] = cherche(() => [pick([4, 5, 6, 8, 10, 12]), rnd(2, 11), 5 * rnd(3, 16), 5 * rnd(5, 28)], ([n, m, u, v]) => { const [H, S, h, p] = [n * u, n * v, m * u, (n - m) * v]; return m < n && u !== v && H % 10 === 0 && S % 10 === 0 && H >= 200 && H <= 360 && S >= 320 && S <= 640 && H < 0.72 * S && (debout ? h >= 125 && h <= 185 && p >= 60 && p !== m * v : p >= 40 && p <= 80 && h >= 140) && new Set([H, S, h, p, H - h]).size === 5; });
const [H, S, h, p, x] = [n * u, n * v, m * u, (n - m) * v, m * v], k = 250 / S, f = (z) => nb(z / 100), O = [0, 0], M = [x * k, 0], N = [x * k, -h * k], P = [S * k, 0], Q = [S * k, -H * k], juste = (debout ? p : h) / 100;
return exo({
title: 'Sous un toit en pente', skill: 'Trouver la longueur qui part du point commun',
statement: `Dans un grenier, le toit rejoint le sol en $S$. Le mur $[PQ]$, vertical, mesure $${f(H)}$ m. Le sol $[SP]$ mesure $${f(S)}$ m.${fig(`Schéma : triangle SPQ, avec [SP] horizontal, [PQ] vertical et le toit [SQ]. M est sur [SP], N est sur [SQ] et [MN] est vertical. ${debout ? `[MN] représente ${nom}` : 'Une armoire occupe l\'espace entre [MN] et le mur'}.`, grand(O, P, Q) + petit(O, M, N) + (debout ? '' : rect(M[0], N[1], P[0] - M[0], -N[1], { fond: C.violet, f: 0.22, c: C.violet, w: 2.4 })) + L(M[0], M[1], N[0], N[1], { c: C.violet, w: 4 }) + T(-10, 16, 'S', gras) + T(M[0], 18, 'M', gras) + T(P[0] + 4, 18, 'P', gras) + T(Q[0] + 4, Q[1] - 8, 'Q', gras) + T(N[0] - 8, N[1] - 9, 'N', gras))}${debout ? `${nom} mesure $${f(h)}$ m. ${il === 'il' ? 'Il' : 'Elle'} part du mur et marche vers $S$, le dos droit. Quelle distance $PM$, en m, peut-${il} parcourir avant de toucher le toit ?` : `Une armoire, profonde de $${p}$ cm, est poussée contre le mur. Quelle hauteur $MN$, en m, peut-elle avoir au maximum ?`}`,
answer: rep(juste), hint1: 'Des longueurs verticales sont parallèles. Quel est le point commun des deux triangles ? Quelles longueurs partent de ce point ?',
hint2: debout ? `Calcule d'abord $SM$ : $\\dfrac{SM}{${f(S)}} = \\dfrac{${f(h)}}{${f(H)}}$. La question porte ensuite sur $PM$.` : `$[SM]$ part du point commun : $SM = SP - MP = ${f(S)} - ${f(p)} = ${f(x)}$ m.`,
solution: `$(MN)$ et $(PQ)$ sont verticales, donc parallèles. Les triangles $SMN$ et $SPQ$ sont emboîtés.\n\nD'après le théorème de Thalès, $\\dfrac{SM}{SP} = \\dfrac{MN}{PQ}$.\n\n${debout ? `Donc $SM = ${f(S)} \\times \\dfrac{${f(h)}}{${f(H)}} = ${f(x)}$ m.\n\nOn part du mur : $PM = ${f(S)} - ${f(x)} = ${f(p)}$ m. ${nom} peut avancer de $${f(p)}$ m avant de toucher le toit.` : `$MP = ${p}$ cm, soit $${f(p)}$ m. Donc $SM = ${f(S)} - ${f(p)} = ${f(x)}$ m.\n\n$MN = ${f(H)} \\times \\dfrac{${f(x)}}{${f(S)}} = ${f(h)}$ m. L'armoire peut mesurer $${f(h)}$ m de haut au maximum.`}`,
fautes: prevues(juste, debout ? [[x / 100, 'C\'est la distance $SM$, mesurée depuis le bas du toit. On demande $PM$, mesurée depuis le mur.'], [(H - h) / 100, `C'est l'écart entre $PQ$ et $MN$. Le toit ne descend pas d'autant de mètres qu'on avance : écris des quotients.`], [Math.abs(S * H / h - S) / 100, 'C\'est ce qu\'on obtient en retournant un quotient. $[SM]$ est dans le petit triangle : $SM$ est plus court que $SP$.']]
: [[H * p / S / 100, 'C\'est ce qu\'on obtient en mesurant depuis $S$. L\'armoire est contre le mur : quelle distance y a-t-il entre $S$ et $M$ ?'], [H * S / x / 100, 'Ce serait plus haut que le mur. Un quotient est retourné : le même triangle doit être en haut des deux côtés du signe égal.'], [(H - p) / 100, `Tu as retiré la profondeur à la hauteur du mur. Le toit ne descend pas d'autant de mètres qu'on avance : écris des quotients.`]])
});
}
],
4: [
() => {
const [a, b] = cherche(() => [rnd(4, 32) / 2, rnd(4, 32) / 2], ([a, b]) => a !== b && 10 * a * b % (a + b) === 0 && a < 5 * b && b < 5 * a && ![a, b, Math.abs(a - b)].includes(a * b / (a + b))), h = a * b / (a + b), ils = pick(['poteau', 'mât']), s = ils === 'mât' ? 's' : 'x';
const k = 120 / Math.max(a, b), l = 250, A = [0, -a * k], B = [0, 0], Cc = [l, -b * k], D = [l, 0], K = [l * a / (a + b), -h * k], H = [K[0], 0], pgcd = G.gcd(2 * a, 2 * b), [p, q] = [2 * a / pgcd, 2 * b / pgcd], quotient = p > 1 ? frac(q, p) : String(q);
return exo({
title: 'Deux câbles croisés', skill: 'Enchaîner deux configurations de Thalès',
statement: `Deux ${ils}${s} verticaux, $[AB]$ et $[CD]$, mesurent $${nb(a)}$ m et $${nb(b)}$ m. Deux câbles tendus relient le haut de chaque ${ils} au pied de l'autre. Ils se croisent en $K$.${fig('Deux segments verticaux [AB] et [CD], B et D sur le sol. Les segments [AD] et [CB] se croisent en K. H est le point du sol situé sous K.', L(-22, 0, l + 22, 0, { c: C.gris }) + trait(A, D, { c: C.bleu, w: 2.4 }) + trait(Cc, B, { c: C.orange, w: 2.4 }) + trait(A, B, { w: 5 }) + trait(Cc, D, { w: 5 }) + trait(K, H, { c: C.rouge, w: 2.4, d: '5 4' }) + point(K) + T(0, A[1] - 9, 'A', gras) + T(0, 19, 'B', gras) + T(l, Cc[1] - 9, 'C', gras) + T(l, 19, 'D', gras) + T(K[0], K[1] - 13, 'K', gras) + T(H[0], 19, 'H', gras))}À quelle hauteur $KH$ du sol se croisent-ils, en m ?\n\n*L'écart entre les ${ils}${s} n'est pas donné : on peut s'en passer.*`,
answer: rep(h), hint1: 'Cherche deux configurations de Thalès. Un papillon de sommet $K$ d\'abord, puis deux triangles emboîtés de sommet $D$.', hint2: `Dans le papillon, $\\dfrac{KD}{KA} = \\dfrac{CD}{AB} = ${quotient}$. Donc $[DA]$ est formé de $${p + q}$ parts égales, dont $${q}$ pour $[DK]$.`,
solution: `**Le papillon de sommet $K$.** $(AB)$ et $(CD)$ sont verticales, donc parallèles : $\\dfrac{KD}{KA} = \\dfrac{CD}{AB} = \\dfrac{${nb(b)}}{${nb(a)}}${p === a ? '' : ` = ${quotient}`}$.\n\nSi $KD$ mesure $${q}$ part${q > 1 ? 's' : ''}, $KA$ en mesure $${p}$ et $DA$ en mesure $${p + q}$. Donc $\\dfrac{DK}{DA} = ${frac(q, p + q)}$.\n\n**Le triangle $DAB$.** $(KH)$ et $(AB)$ sont parallèles : $\\dfrac{KH}{AB} = \\dfrac{DK}{DA} = ${frac(q, p + q)}$.\n\nDonc $KH = ${nb(a)} \\times ${frac(q, p + q)} = ${nb(h)}$ m.`,
fautes: prevues(h, [[(a + b) / 2, `C'est la moyenne des deux hauteurs. Regarde la figure : le croisement est plus bas que le haut du plus petit ${ils}.`], [[a * a / (a + b), b * b / (a + b)], 'C\'est ce qu\'on obtient en échangeant les parts de $[KA]$ et de $[KD]$. Dans le triangle $DAB$, on part du sommet $D$.'], [Math.min(a, b) / 2, `C'est la moitié du plus petit ${ils}. Le croisement serait à mi-hauteur si les deux ${ils}${s} étaient égaux.`], [[a * a / b, b * b / a], `Attention, $\\dfrac{CD}{AB}$ compare $KD$ et $KA$. Pour calculer $KH$, il faut $\\dfrac{DK}{DA}$, avec la longueur totale $DA$.`]])
});
},
() => {
const cas = rnd(0, 3), [x, y, z] = cherche(() => { const [p, q] = pick([[2, 3], [3, 4], [3, 5], [4, 5], [5, 6], [5, 7], [4, 7], [5, 8], [6, 7], [7, 10], [5, 9]]), u = pick([1, 2, 4, 5, 10, 15, 20, 30]); return [p * p * u, p * q * u, q * q * u]; }, ([x, y, z]) => x >= 15 && z <= 300 && new Set([x, y, z, z - y, y - x]).size === 5).map((v) => v / 10), t = y / z;
const A = [80, 0], B = [0, 150], D = [255, 150], sur = (P, k) => [A[0] + (P[0] - A[0]) * k, A[1] + (P[1] - A[1]) * k], M = sur(B, t), N = sur(D, t), P = sur(D, t * t), u = ['AC', 'NC', 'AP', 'AN'][cas], juste = [z, z - y, x, y][cas], [d1, d2] = [[['AP', x], ['AN', y]], [['AP', x], ['AN', y]], [['AN', y], ['AC', z]], [['AP', x], ['AC', z]]][cas];
return exo({
title: 'Deux paires de parallèles', skill: 'Utiliser un quotient intermédiaire',
statement: `$M$ est sur $[AB]$, $P$ et $N$ sont sur $[AC]$. En bleu, $(MN) \\parallel (BC)$. En violet, $(MP) \\parallel (BN)$.${fig('Trois points A, B et C reliés par des segments. M est sur [AB]. P et N sont sur [AC], dans l\'ordre A, P, N, C. En bleu : (MN), parallèle à (BC). En violet : (MP), parallèle à (BN).', polygone([A, B, D]) + trait(M, N, { c: C.bleu, w: 2.8 }) + trait(B, D, { c: C.bleu, w: 2.8 }) + trait(M, P, { c: C.violet, w: 2.8 }) + trait(B, N, { c: C.violet, w: 2.8 }) + T(A[0], -8, 'A', gras) + T(-10, 162, 'B', gras) + T(265, 162, 'C', gras) + T(M[0] - 13, M[1] + 1, 'M', gras) + T(N[0] + 13, N[1], 'N', gras) + T(P[0] + 13, P[1], 'P', gras))}On donne $${d1[0]} = ${nb(d1[1])}$ cm et $${d2[0]} = ${nb(d2[1])}$ cm. Calculer $${u}$, en cm.`,
answer: rep(juste), hint1: 'Écris les quotients égaux donnés par les droites bleues, puis ceux donnés par les droites violettes. Lequel se retrouve deux fois ?', hint2: 'Les droites bleues donnent $\\dfrac{AM}{AB} = \\dfrac{AN}{AC}$. Les violettes donnent $\\dfrac{AM}{AB} = \\dfrac{AP}{AN}$.',
solution: `Dans les triangles $AMN$ et $ABC$, $(MN) \\parallel (BC)$ : $\\dfrac{AM}{AB} = \\dfrac{AN}{AC}$.\n\nDans les triangles $AMP$ et $ABN$, $(MP) \\parallel (BN)$ : $\\dfrac{AM}{AB} = \\dfrac{AP}{AN}$.\n\nLes deux quotients sont égaux à $\\dfrac{AM}{AB}$. Donc $\\dfrac{AP}{AN} = \\dfrac{AN}{AC}$.\n\n${cas < 2 ? `$\\dfrac{${nb(x)}}{${nb(y)}} = \\dfrac{${nb(y)}}{AC}$, donc $AC = \\dfrac{${nb(y)} \\times ${nb(y)}}{${nb(x)}} = ${nb(z)}$ cm.${cas ? `\n\nEnfin, $NC = AC - AN = ${nb(z)} - ${nb(y)} = ${nb(z - y)}$ cm.` : ''}` : cas === 2 ? `$\\dfrac{AP}{${nb(y)}} = \\dfrac{${nb(y)}}{${nb(z)}}$, donc $AP = \\dfrac{${nb(y)} \\times ${nb(y)}}{${nb(z)}} = ${nb(x)}$ cm.` : `$\\dfrac{${nb(x)}}{AN} = \\dfrac{AN}{${nb(z)}}$, donc $AN^2 = ${nb(x)} \\times ${nb(z)} = ${nb(x * z)}$.\n\n$AN$ est une longueur : c'est le nombre positif dont le carré est $${nb(x * z)}$. $AN = ${nb(y)}$ cm.`}`,
fautes: prevues(juste, [
[[[2 * y - x, x + y], [y - x], [2 * y - z, z - y], [(x + z) / 2]][cas], cas === 3 ? 'C\'est la moyenne de $AP$ et de $AC$. Or les longueurs ne sont pas régulièrement espacées : ce sont les quotients qui sont égaux.' : 'C\'est ce qu\'on obtient en ajoutant ou en retirant des longueurs. Or les écarts ne sont pas égaux : ce sont les quotients qui sont égaux.'],
...(cas === 1 ? [[z, 'C\'est la longueur $AC$. On demande $NC$, le reste du côté $[AC]$ après $N$.']] : cas === 3 ? [[x * z, 'C\'est la valeur de $AN^2$. Quel nombre positif a ce carré ?'], [x * z / 2, 'Tu as pris la moitié de $AN^2$. On cherche le nombre positif qui, multiplié par lui-même, donne $AN^2$.']] : []),
...(cas === 0 ? [[[x, x * x / y], 'Cette longueur est trop petite. Sur $[AC]$, on lit $A$, $P$, $N$, $C$ dans cet ordre : $AC$ est plus grand que $AN$. Vérifie le sens de tes quotients.']] : cas === 2 ? [[[z, z * z / y], 'Cette longueur est trop grande. Sur $[AC]$, on lit $A$, $P$, $N$, $C$ dans cet ordre : $AP$ est plus petit que $AN$. Vérifie le sens de tes quotients.']] : [])])
});
},
() => {
const { nom } = prenom(), [D, h, r, x] = cherche(() => [pick([200, 240, 250, 300, 360, 400]), pick([15, 20, 24, 25, 30, 36, 40]), pick([2, 2.5, 3, 4, 5, 6]), 10 * rnd(3, 25)], ([D, h, r, x]) => D / r % 5 === 0 && D / r >= 40 && h * r % 1 === 0 && h * r >= 50 && h * r <= 160 && x < D - 30 && Math.abs(x - D / r) >= 10 && h * D / x % 1 === 0 && h * D / x <= 200 && new Set([D, h, h * r, x, D / r, Math.abs(x - D / r)]).size === 6), S = h * r, y = D / r, juste = Math.abs(x - y), s1 = h * D / x, m = (z) => nb(z / 100);
const X = Math.max(60, Math.min(200, 270 * x / D)), lampe = [0, 0], M = [X, 0], N = [X, -52 * X / 135], P = [270, 0], Q = [270, -104];
return exo({
title: 'L\'ombre d\'une marionnette', skill: 'Trouver la position qui donne une taille voulue',
statement: `Une lampe $L$ éclaire un mur, à $LP = ${m(D)}$ m. ${nom} tient une marionnette $[MN]$, haute de $${h}$ cm, à $${m(x)}$ m de la lampe. Son ombre sur le mur est $[PQ]$.${fig('Schéma vu de côté : la lampe L, la marionnette [MN] et le mur [PQ]. L, M, P sont alignés sur une horizontale, L, N, Q sont alignés, et [MN] et [PQ] sont verticaux.', grand(lampe, P, Q) + petit(lampe, M, N) + trait(M, N, { c: C.violet, w: 5 }) + L(270, 12, 270, -124, { w: 3 }) + L(273, -104, 273, 0, { c: C.gris, w: 6 }) + cercle(0, 0, 6, { fond: C.orange, f: 1, c: C.orange }) + T(0, 22, 'L', gras) + T(M[0], 19, 'M', gras) + T(N[0] - 6, N[1] - 9, 'N', gras) + T(284, 6, 'P', gras) + T(286, -100, 'Q', gras) + T(270, -131, 'mur', { t: 13 }))}${nom} veut une ombre de $${S}$ cm de haut. De combien de centimètres faut-il déplacer la marionnette ?\n\n*Elle reste verticale, et $M$ reste sur $[LP]$.*`,
answer: rep(juste), hint1: 'Cherche d\'abord à quelle distance de la lampe la marionnette doit être. Mets toutes les longueurs dans la même unité.', hint2: `Dans la nouvelle position, $\\dfrac{LM}{LP} = \\dfrac{MN}{PQ}$, soit $\\dfrac{LM}{${D}} = \\dfrac{${h}}{${S}}$.`,
solution: `**La nouvelle position.** $(MN)$ et $(PQ)$ sont verticales, donc parallèles. D'après le théorème de Thalès, $\\dfrac{LM}{LP} = \\dfrac{MN}{PQ}$.\n\nEn centimètres : $\\dfrac{LM}{${D}} = \\dfrac{${h}}{${S}}$, donc $LM = ${D} \\times \\dfrac{${h}}{${S}} = ${nb(y)}$ cm.\n\n**Le déplacement.** La marionnette était à $${x}$ cm de la lampe. Il faut ${y < x ? `la rapprocher de $${x} - ${nb(y)} = ${nb(juste)}$ cm` : `l'éloigner de $${nb(y)} - ${x} = ${nb(juste)}$ cm`}.\n\nPlus la marionnette est ${y < x ? 'près' : 'loin'} de la lampe, plus l'ombre est ${y < x ? 'grande' : 'petite'}.`,
fautes: prevues(juste, [[y, 'C\'est la nouvelle distance entre la lampe et la marionnette. On demande de combien il faut la déplacer.'], [D - y, 'C\'est la distance entre la nouvelle position et le mur. Dans les triangles, les longueurs partent de la lampe $L$.'], [Math.abs(x * S / s1 - x), 'C\'est ce qu\'on obtient en pensant « distance plus grande, ombre plus grande ». C\'est l\'inverse : en approchant la marionnette de la lampe, on agrandit l\'ombre.'], [juste / 100, 'C\'est la bonne longueur, mais en mètres. Relis l\'unité demandée.'], [Math.abs(S - s1), 'C\'est la différence entre les deux ombres. On demande le déplacement de la marionnette.']])
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["G1"] = "bcb9d3";
