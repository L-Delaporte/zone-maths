// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsCapes.js, js/complementsCapesB.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
gen_capes_11(t) {
if (this._cp_static()) return null;
const C = 'capes-11';
if (t === 1) {
const a = this.randNonZero(-6, 6); const b = this.randNonZero(-6, 6);
const c = this.randNonZero(-6, 6); const d = this.randNonZero(-6, 6);
if (this.randInt(0, 1)) {
return this.makeExact(C, 1, 'Produit scalaire en repère orthonormé',
'Calculer un produit scalaire à l\'aide des coordonnées',
`Dans un repère orthonormé du plan, on considère les vecteurs $\\vec{u}(${a} ; ${b})$ et $\\vec{v}(${c} ; ${d})$. Calculer $\\vec{u} \\cdot \\vec{v}$.`,
String(a * c + b * d),
'En repère orthonormé, le produit scalaire de $\\vec{u}(x ; y)$ et $\\vec{v}(x\' ; y\')$ vaut $xx\' + yy\'$.',
`Multiplie les abscisses entre elles, puis les ordonnées entre elles.`,
`$\\vec{u} \\cdot \\vec{v} = ${this.paren(a)} \\times ${this.paren(c)} + ${this.paren(b)} \\times ${this.paren(d)} = ${this.poly([[a * c, ''], [b * d, '']])} = ${a * c + b * d}$.${a * c + b * d === 0 ? ' Les vecteurs sont orthogonaux.' : ''}`);
}
return this.makeExact(C, 1, 'Condition de colinéarité',
'Utiliser le déterminant de deux vecteurs',
`Dans un repère du plan, on considère les vecteurs $\\vec{u}(${a} ; m)$ et $\\vec{v}(${c} ; ${d})$. Pour quelle valeur du réel $m$ ces vecteurs sont-ils colinéaires ?`,
this._cp_q(a * d, c),
'Deux vecteurs $\\vec{u}(x ; y)$ et $\\vec{v}(x\' ; y\')$ sont colinéaires si et seulement si $xy\' - yx\' = 0$.',
`Écris $\\det(\\vec{u}, \\vec{v})$ en fonction de $m$.`,
`$\\det(\\vec{u}, \\vec{v}) = ${this.paren(a)} \\times ${this.paren(d)} - m \\times ${this.paren(c)} = ${this.poly([[a * d, ''], [-c, 'm']])}$. Il est nul si et seulement si $m = ${this.frac(a * d, c)}$.`);
}
if (t === 2) {
if (this.randInt(0, 1)) {
const b = this.randInt(2, 9); const c = this.randInt(2, 9);
const ang = this.randChoice([60, 90, 120]);
const k = ang === 60 ? -1 : ang === 120 ? 1 : 0;
const r = b * b + c * c + k * b * c;
const cosTex = ang === 60 ? '\\frac{1}{2}' : ang === 120 ? '-\\frac{1}{2}' : '0';
return this.makeExact(C, 2, 'Formule d\'Al-Kashi',
'Calculer une longueur à l\'aide de la formule d\'Al-Kashi',
`Dans un triangle $ABC$, on a $AB = ${b}$, $AC = ${c}$ et $\\widehat{BAC} = ${ang}°$. Calculer $BC^2$.`,
String(r),
'Al-Kashi : $BC^2 = AB^2 + AC^2 - 2 \\times AB \\times AC \\times \\cos\\widehat{BAC}$.',
`$\\cos(${ang}°) = ${cosTex}$.`,
`$BC^2 = ${b * b} + ${c * c} - 2 \\times ${b} \\times ${c} \\times ${cosTex.startsWith('-') ? `\\left(${cosTex}\\right)` : cosTex} = ${r}$${ang === 90 ? ' : on retrouve le théorème de Pythagore' : ''}.`);
}
const nu = this.randInt(2, 9); const nv = this.randInt(2, 9); const ns = this.randInt(Math.abs(nu - nv) + 1, nu + nv - 1);
const ps = ns * ns - nu * nu - nv * nv;
return this.makeExact(C, 2, 'Produit scalaire et normes',
'Utiliser une identité de polarisation',
`On sait que $\\|\\vec{u}\\| = ${nu}$, $\\|\\vec{v}\\| = ${nv}$ et $\\|\\vec{u} + \\vec{v}\\| = ${ns}$. Calculer $\\vec{u} \\cdot \\vec{v}$.`,
this._cp_q(ps, 2),
'Développer $\\|\\vec{u} + \\vec{v}\\|^2 = (\\vec{u} + \\vec{v}) \\cdot (\\vec{u} + \\vec{v})$.',
`$\\|\\vec{u} + \\vec{v}\\|^2 = \\|\\vec{u}\\|^2 + 2\\,\\vec{u} \\cdot \\vec{v} + \\|\\vec{v}\\|^2$.`,
`$\\vec{u} \\cdot \\vec{v} = \\frac{1}{2}\\left(\\|\\vec{u} + \\vec{v}\\|^2 - \\|\\vec{u}\\|^2 - \\|\\vec{v}\\|^2\\right) = \\frac{1}{2}(${ns * ns} - ${nu * nu} - ${nv * nv}) = ${this.frac(ps, 2)}$.`);
}
if (t === 3) {
if (this.randInt(0, 1)) {
const x1 = this.randInt(-6, 6); const y1 = this.randInt(-6, 6);
let x2 = this.randInt(-6, 6); const y2 = this.randInt(-6, 6);
if (x1 === x2 && y1 === y2) x2 = x1 + 3;
const p = -(x1 + x2); const q = -(y1 + y2); const r = x1 * x2 + y1 * y2;
return this.makeExact(C, 3, 'Cercle de diamètre donné',
'Caractériser un cercle par la relation $\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0$',
`Dans un repère orthonormé, on considère $A(${x1} ; ${y1})$ et $B(${x2} ; ${y2})$. Le cercle de diamètre $[AB]$ a une équation de la forme $x^2 + y^2 + px + qy + r = 0$. Donner $(p ; q ; r)$.`,
`(${p};${q};${r})`,
'Un point $M$ appartient au cercle de diamètre $[AB]$ si et seulement si $\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0$.',
`Avec $M(x ; y)$, on a $\\overrightarrow{MA}(${this.poly([[x1, ''], [-1, 'x']])} ; ${this.poly([[y1, ''], [-1, 'y']])})$.`,
`$\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = ${[[x1, 'x'], [x2, 'x'], [y1, 'y'], [y2, 'y']].map(([v, w]) => `(${this.poly([[1, w], [-v, '']])})`).reduce((acc, f, i) => acc + (i === 2 ? ' + ' : '') + f, '')}$. En développant : $${this.poly([[1, 'x^2'], [1, 'y^2'], [p, 'x'], [q, 'y'], [r, '']])} = 0$, d'où $(p ; q ; r) = (${p} ; ${q} ; ${r})$.`,
{ instruction: 'Saisir le triplet (p ; q ; r), par exemple (-2;4;-3).' });
}
const a = this.randNonZero(-5, 5); const b = this.randNonZero(-5, 5); const c = this.randInt(-9, 9);
const x0 = this.randInt(-5, 5); const y0 = this.randInt(-5, 5);
let num = a * x0 + b * y0 + c;
if (num === 0) num = 1;
const cc = num - a * x0 - b * y0;
const den = a * a + b * b;
return this.makeExact(C, 3, 'Distance d\'un point à une droite',
'Calculer une distance à l\'aide d\'un vecteur normal',
`Dans un repère orthonormé, on considère la droite $d$ d'équation $${this.poly([[a, 'x'], [b, 'y'], [cc, '']])} = 0$ et le point $M(${x0} ; ${y0})$. On note $\\delta$ la distance de $M$ à $d$. Calculer $\\delta^2$.`,
this._cp_q(num * num, den),
'Le vecteur $\\vec{n}(a ; b)$ est normal à la droite d\'équation $ax + by + c = 0$ ; la distance cherchée est $\\frac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}$.',
`Calcule d'abord $${this.poly([[a, 'x_0'], [b, 'y_0'], [cc, '']])}$ pour $x_0 = ${x0}$ et $y_0 = ${y0}$.`,
`$ax_0 + by_0 + c = ${num}$ et $a^2 + b^2 = ${den}$, donc $\\delta = \\frac{${Math.abs(num)}}{\\sqrt{${den}}}$ et $\\delta^2 = ${this.frac(num * num, den)}$.`);
}
const n = [this.randNonZero(-3, 3), this.randNonZero(-3, 3), this.randNonZero(-3, 3)];
if (this.randInt(0, 1)) {
const P = [this.randInt(-4, 4), this.randInt(-4, 4), this.randInt(-4, 4)];
const d = this.randInt(-9, 9);
let num = n[0] * P[0] + n[1] * P[1] + n[2] * P[2] + d;
const dd = num === 0 ? d + 2 : d; num = num === 0 ? 2 : num;
const den = n[0] ** 2 + n[1] ** 2 + n[2] ** 2;
return this.makeExact(C, 4, 'Distance d\'un point à un plan',
'Utiliser le projeté orthogonal sur un plan',
`Dans un repère orthonormé de l'espace, on considère le plan $\\mathcal{P}$ d'équation $${this.poly([[n[0], 'x'], [n[1], 'y'], [n[2], 'z'], [dd, '']])} = 0$ et le point $M(${P[0]} ; ${P[1]} ; ${P[2]})$. On note $\\delta$ la distance de $M$ à $\\mathcal{P}$. Calculer $\\delta^2$.`,
this._cp_q(num * num, den),
'Si $H$ est le projeté orthogonal de $M$ sur le plan, $\\overrightarrow{MH}$ est colinéaire à un vecteur normal $\\vec{n}$ et $\\delta = MH$.',
`$\\delta = \\frac{|ax_0 + by_0 + cz_0 + d|}{\\|\\vec{n}\\|}$ avec $\\vec{n}(${n[0]} ; ${n[1]} ; ${n[2]})$.`,
`$ax_0 + by_0 + cz_0 + d = ${num}$ et $\\|\\vec{n}\\|^2 = ${den}$, donc $\\delta^2 = ${this.frac(num * num, den)}$.`);
}
const A = [this.randInt(-4, 4), this.randInt(-4, 4), this.randInt(-4, 4)];
let u = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
let nu = n[0] * u[0] + n[1] * u[1] + n[2] * u[2];
if (nu === 0) { u = [n[0], n[1], n[2] + (n[2] > 0 ? 1 : -1)]; nu = n[0] * u[0] + n[1] * u[1] + n[2] * u[2]; }
if (nu === 0) { u = n.slice(); nu = n[0] ** 2 + n[1] ** 2 + n[2] ** 2; }
const d = this.randInt(-9, 9);
const nA = n[0] * A[0] + n[1] * A[1] + n[2] * A[2] + d;
const coords = [0, 1, 2].map((i) => this._cp_q(A[i] * nu - nA * u[i], nu));
const par = (i, v) => this.poly([[A[i], ''], [u[i], 't']]) || '0';
return this.makeExact(C, 4, 'Intersection d\'une droite et d\'un plan',
'Utiliser une représentation paramétrique et une équation cartésienne',
`Dans un repère de l'espace, la droite $\\Delta$ a pour représentation paramétrique $x = ${par(0)}$, $y = ${par(1)}$, $z = ${par(2)}$ ($t \\in \\mathbb{R}$) et le plan $\\mathcal{P}$ a pour équation $${this.poly([[n[0], 'x'], [n[1], 'y'], [n[2], 'z'], [d, '']])} = 0$. Déterminer les coordonnées du point d'intersection $I$ de $\\Delta$ et $\\mathcal{P}$.`,
`(${coords.join(';')})`,
'Remplacer $x$, $y$ et $z$ par leurs expressions en fonction de $t$ dans l\'équation du plan.',
`On obtient une équation du premier degré en $t$, de coefficient $${nu}$.`,
`En substituant : $${this.poly([[nu, 't'], [nA, '']])} = 0$, donc $t = ${this.frac(-nA, nu)}$. En reportant dans la représentation paramétrique : $I\\left(${coords.map((s) => { const m = s.match(/^(-?\d+)\/(\d+)$/); return m ? this.frac(+m[1], +m[2]) : s; }).join(' ; ')}\\right)$.`,
{ instruction: 'Saisir le triplet de coordonnées (x ; y ; z), par exemple (1;-2;1/3).' });
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const r = String.raw;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const melange = (list) => G.shuffle(list.slice());
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const nb = (x) => { const [e, d] = String(Math.abs(+x.toFixed(9))).split('.'); return `${x < 0 ? '-' : ''}${e.length > 4 ? e.replace(/\B(?=(\d{3})+$)/g, '\\,') : e}${d ? `{,}${d}` : ''}`; };
const par = (n) => (n < 0 ? `(${nb(n)})` : nb(n));
const pm = (n) => (n < 0 ? `- ${nb(-n)}` : `+ ${nb(n)}`);
const red = (a, b) => { const g = pgcd(a, b) * (b < 0 ? -1 : 1); return [a / g + 0, b / g]; };
const fr = (a, b = 1) => { const [p, q] = red(a, b); return q === 1 ? nb(p) : r`${p < 0 ? '-' : ''}\frac{${nb(Math.abs(p))}}{${nb(q)}}`; };
const ft = (a, b = 1) => { const [p, q] = red(a, b); return q === 1 ? String(p) : `${p}/${q}`; };
const vir = (x) => String(+x.toFixed(6)).replace('.', ',');
const lin = (T) => {
let s = '';
for (const [c, v] of T) { if (!c) continue; const a = Math.abs(c), t = v ? (a === 1 ? v : nb(a) + v) : nb(a); s += s ? (c < 0 ? ' - ' : ' + ') + t : (c < 0 ? '-' : '') + t; }
return s || '0';
};
const cpl = (l) => `(${l.join(' ; ')})`;
const rep = (l) => `(${l.join(';')})`;
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const juger = (o, vrai, faux, n = 4) => {
const k = rnd(1, 3);
return G._multiQuestion({
titre: o.titre, competence: o.competence || 'Juger une affirmation et savoir la justifier', sujet: o.sujet, indice: o.indice, indice2: o.indice2,
propositions: melange(vrai).slice(0, k).map(([t, p]) => ({ t, v: true, p })).concat(melange(faux).slice(0, n - k).map(([t, p]) => ({ t, v: false, p })))
});
};
const preuve = (titre, sujet, etapes, retenir, indice) => G._orderQuestion({ titre: 'Ordonner une preuve : ' + titre, sujet, etapes, retenir, indice, competence: 'Organiser une démonstration' });
const manque = (banque, indice, indice2) => {
const b = pick(banque);
return qcm({
title: 'Hypothèse manquante', skill: 'Énoncer les hypothèses exactes d\'un théorème',
statement: `**On sait :** ${b.s}\n\n**On voudrait conclure :** ${b.c}\n\n**Quelle hypothèse suffit-il d'ajouter pour pouvoir conclure ?**`,
options: b.h, explanations: b.f && ['', ...b.f], hint1: indice, hint2: indice2, solution: `L'hypothèse à ajouter est : ${b.h[0]}\n\n${b.p}`
});
};
const refuter = (banque, indice, indice2) => {
const b = pick(banque);
return qcm({
title: 'Choisir un contre-exemple', skill: 'Réfuter une affirmation par un contre-exemple',
statement: `Un étudiant affirme : « ${b.a} »\n\nC'est faux. **Quel exemple le prouve ?**`,
options: b.o, explanations: b.f && ['', ...b.f], hint1: indice, hint2: indice2, solution: `Le contre-exemple est : ${b.o[0]}\n\n${b.p}`
});
};
const critique = (o) => exo(Object.assign({
title: `${o.juste ? 'Rectifier' : 'Critiquer'} une solution : ${o.titre}`, skill: o.juste ? 'Corriger une solution fausse' : 'Repérer la première étape fausse d\'une solution',
statement: `**Énoncé.** ${o.enonce}\n\n**Solution proposée par un étudiant.**\n\n${o.etapes.map((e, i) => `**Étape ${i + 1}.** ${e}`).join('\n\n')}\n\n${o.juste ? `Cette solution contient une erreur. ${o.juste.demande}` : 'Cette solution contient une erreur. **Quelle est la première étape fausse ?**\n\n*Écrire seulement son numéro.*'}`,
hint1: o.indice, hint2: o.indice2,
solution: `La première étape fausse est l'**étape ${o.fausse}**. ${o.pourquoi}\n\n**Solution correcte.** ${o.correction}`
}, o.juste ? { answer: o.juste.answer, placeholder: o.juste.placeholder } : { answer: String(o.fausse), acceptedAnswers: [`étape ${o.fausse}`], placeholder: 'Numéro de l\'étape' }));
const prevoir = (o) => exo({
title: `Prévoir une erreur d'élève : ${o.titre}`, skill: 'Comprendre une procédure d\'élève',
statement: `${o.contexte}\n\n${o.copies.map((c) => `• ${c}`).join('\n\n')}\n\nIl fait toujours la même erreur. **${o.demande}**${o.note ? `\n\n*${o.note}*` : ''}`,
answer: o.answer, placeholder: o.placeholder || 'Ce que l\'élève écrirait',
hint1: 'Refaire les calculs de l\'élève pour trouver la règle qu\'il applique, au lieu de chercher tout de suite le bon résultat.', hint2: o.indice,
solution: `**La règle de l'élève.** ${o.regle}\n\n**Ce qu'il répondrait.** ${o.calcul}\n\n**Le bon résultat.** ${o.juste}\n\n**Pour l'aider.** ${o.aide}`
});
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--fig-bleu, #2563eb)', RED = 'var(--fig-rouge, #dc2626)', GREEN = 'var(--fig-vert, #15803d)';
const R2 = (v) => Math.round(v * 100) / 100;
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R2(w)} ${R2(h)}" width="${R2(w)}" height="${R2(h)}" style="width:100%; max-width:${R2(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const dot = (x, y, c = INK) => `<circle cx="${R2(x)}" cy="${R2(y)}" r="4" fill="${c}"/>`;
const poly = (pts, c, w = 2.4) => `<polyline points="${pts.map(([x, y]) => `${R2(x)},${R2(y)}`).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const plan = (xmin, xmax, ymin, ymax, u, gx = 16, gy = 14) => {
const X = (x) => gx + (x - xmin) * u, Y = (y) => gy + (ymax - y) * u;
let body = '';
for (let x = xmin; x <= xmax; x++) body += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: x ? 0.4 : 1.5 });
for (let y = ymin; y <= ymax; y++) body += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: y ? 0.4 : 1.5 });
body += T(X(1), Y(0) + 13, '1', { s: 11, w: 500 }) + T(X(0) - 7, Y(1) + 4, '1', { s: 11, w: 500 });
return { X, Y, w: gx * 2 + (xmax - xmin) * u, h: gy * 2 + (ymax - ymin) * u, body };
};
const angles = (min = 25) => { let a, b; do { a = rnd(min, 110); b = rnd(min, 110); } while (180 - a - b < min || a === 90 || b === 90 || a + b === 90); return [a, b, 180 - a - b]; };
const rad = (d) => d * Math.PI / 180;
const geoInscrit = () => {
const c = 2 * rnd(18, 80), dir = Math.random() < 0.5, t0 = 270 - c / 2, R = 88, cx = 120, cy = 112, P = (t) => [cx + R * Math.cos(rad(t)), cy - R * Math.sin(rad(t))], A = P(t0), B = P(t0 + c), M = P(rnd(70, 110)), dA = Math.round(c / 2);
return exo({
title: dir ? 'Angle inscrit et angle au centre' : 'Angle au centre et angle inscrit', skill: 'Utiliser le théorème de l\'angle au centre',
statement: r`Les points $A$, $B$ et $M$ sont sur un cercle de centre $O$. $M$ est sur le grand arc $AB$.${svg(240, 224, `Cercle de centre O passant par A, B et M. M est sur le grand arc AB. ${dir ? `L'angle au centre AOB mesure ${c} degrés` : `L'angle inscrit AMB mesure ${dA} degrés`}.`, `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${INK}" stroke-width="1.6"/>` + L(cx, cy, ...A, { c: BLUE }) + L(cx, cy, ...B, { c: BLUE }) + L(...M, ...A, { c: RED }) + L(...M, ...B, { c: RED }) + dot(cx, cy) + dot(...A) + dot(...B) + dot(...M) + T(cx + 12, cy - 6, 'O') + T(A[0] - 8, A[1] + 15, 'A') + T(B[0] + 8, B[1] + 15, 'B') + T(M[0], M[1] - 9, 'M'))}On donne $${dir ? r`\widehat{AOB} = ${c}` : r`\widehat{AMB} = ${dA}`}^\circ$.

**Combien mesure l'angle $${dir ? r`\widehat{AMB}` : r`\widehat{AOB}`}$, en degrés ?**`,
answer: String(dir ? dA : c), placeholder: 'Un nombre de degrés', hint1: 'Les deux angles interceptent le même arc.', hint2: r`L'angle au centre est le double de l'angle inscrit qui intercepte le même arc.`,
solution: r`$\widehat{AMB}$ est un angle inscrit et $\widehat{AOB}$ l'angle au centre qui intercepte le même petit arc $AB$. Donc $\widehat{AOB} = 2\widehat{AMB}$.

On obtient $${dir ? r`\widehat{AMB} = \frac{${c}^\circ}{2} = ${dA}^\circ` : r`\widehat{AOB} = 2 \times ${dA}^\circ = ${c}^\circ`}$. Le résultat ne dépend pas de la position de $M$ sur le grand arc.`
});
};
const geoSinus = () => {
const [ang, k] = pick([[30, 1], [150, 1]]), a = rnd(3, 14), b = pick([30, 90].filter((x) => x + ang < 180 || x === ang)) || 30, dem = pick(['R', 'a']);
const nom = pick([['A', 'BC'], ['B', 'AC'], ['C', 'AB']]), R = a * k;
return exo({
title: 'Rayon du cercle circonscrit', skill: 'Appliquer la loi des sinus',
statement: dem === 'R' ? r`Dans un triangle $ABC$, $\widehat{${nom[0]}} = ${ang}^\circ$ et $${nom[1]} = ${a}$.

**Quel est le rayon du cercle circonscrit à $ABC$ ?**` : r`Un triangle $ABC$ est inscrit dans un cercle de rayon $${a}$, et $\widehat{${nom[0]}} = ${ang}^\circ$.

**Quelle est la longueur $${nom[1]}$ ?**`,
answer: String(R), placeholder: 'Un nombre', hint1: r`Le côté $${nom[1]}$ est opposé à l'angle $\widehat{${nom[0]}}$.`, hint2: r`Loi des sinus : le quotient d'un côté par le sinus de l'angle opposé vaut $2R$, où $R$ est le rayon du cercle circonscrit.`,
solution: r`Loi des sinus : $\frac{${nom[1]}}{\sin\widehat{${nom[0]}}} = 2R$, et $\sin ${ang}^\circ = \frac{1}{2}$.

${dem === 'R' ? r`Donc $2R = \frac{${a}}{1/2} = ${2 * a}$ et $R = ${a}$.` : r`Donc $${nom[1]} = 2 \times ${a} \times \frac{1}{2} = ${a}$.`}

On peut le voir autrement : l'angle au centre correspondant fait de $O$ et des deux extrémités du côté un triangle équilatéral.`
});
};
const geoCentres = () => {
const [A, B] = angles(), C = 180 - A - B, aigu = Math.max(A, B, C) < 90; if (!aigu) return geoCentres();
const [q, v, e1, e2] = pick([
['le centre $O$ du cercle circonscrit', 2 * A, r`O`, r`$\widehat{BOC}$ est l'angle au centre qui intercepte le même arc que l'angle inscrit $\widehat{BAC}$ : $\widehat{BOC} = 2 \times ${A}^\circ = ${2 * A}^\circ$.`],
['l\'orthocentre $H$', 180 - A, 'H', r`Soit $E$ et $F$ les pieds des hauteurs issues de $B$ et de $C$. Le quadrilatère $AEHF$ a deux angles droits, donc $\widehat{EHF} = 180^\circ - ${A}^\circ = ${180 - A}^\circ$. L'angle $\widehat{BHC}$ lui est opposé par le sommet : il mesure $${180 - A}^\circ$.`],
['le centre $I$ du cercle inscrit', 90 + A / 2, 'I', r`$I$ est sur les bissectrices : dans le triangle $BIC$, les angles en $B$ et en $C$ mesurent la moitié de $\widehat{B}$ et de $\widehat{C}$. Donc $\widehat{BIC} = 180^\circ - \frac{${B}^\circ + ${C}^\circ}{2} = ${nb(90 + A / 2)}^\circ$.`]
]);
return exo({
title: 'Angle vu depuis un centre du triangle', skill: 'Distinguer les centres d\'un triangle',
statement: r`Un triangle $ABC$ vérifie $\widehat{A} = ${A}^\circ$, $\widehat{B} = ${B}^\circ$ et $\widehat{C} = ${C}^\circ$. Soit ${q} de ce triangle.

**Combien mesure l'angle $\widehat{B${e1}C}$, en degrés ?**`,
answer: vir(v), placeholder: 'Un nombre de degrés', hint1: r`Le triangle a trois angles aigus : le point $${e1}$ est à l'intérieur du triangle.`, hint2: { O: 'Penser au théorème de l\'angle au centre.', H: 'Les hauteurs font apparaître des angles droits : chercher un quadrilatère dont on connaît trois angles.', I: 'Le centre du cercle inscrit est sur les bissectrices.' }[e1],
solution: r`${e2}`
});
};
const geoEuler = () => {
const k = rnd(1, 9), [d, v, t] = pick([['OG', 3 * k, 'OH'], ['OH', k, 'OG'], ['GH', 3 * k, 'OH'], ['OG', 2 * k, 'GH']]), val = { OG: k, OH: 3 * k, GH: 2 * k };
return exo({
title: 'Distances sur la droite d\'Euler', skill: 'Utiliser la relation entre les centres',
statement: r`Dans un triangle $ABC$, on note $G$ le centre de gravité, $O$ le centre du cercle circonscrit et $H$ l'orthocentre. On sait que $${d} = ${val[d]}$.

**Que vaut $${t}$ ?**`,
answer: String(v), placeholder: 'Un nombre', hint1: r`Ces trois points sont alignés, sur la droite d'Euler.`, hint2: r`$\overrightarrow{OH} = 3\overrightarrow{OG}$. Placer les trois points sur un segment.`,
solution: r`$\overrightarrow{OH} = 3\overrightarrow{OG}$ : $G$ est entre $O$ et $H$, avec $OH = 3OG$ et $GH = 2OG$.

Comme $${d} = ${val[d]}$, on obtient $${t} = ${v}$.`
});
};
const geoOrthocentre = () => {
const a = rnd(2, 8), b = -rnd(1, 8), c = rnd(1, 9), dx = rnd(-3, 4), dy = rnd(-3, 4), h = -b * c / a;
if (!Number.isInteger(h) || h === a || a === -b && a === c) return geoOrthocentre();
const X = [[dx, a + dy], [b + dx, dy], [c + dx, dy], [dx, h + dy]], S = X.slice(0, 3), P = plan(Math.min(0, ...X.map((p) => p[0])) - 1, Math.max(0, ...X.map((p) => p[0])) + 1, Math.min(0, ...X.map((p) => p[1])) - 1, Math.max(0, ...X.map((p) => p[1])) + 1, 22);
return exo({
title: 'Coordonnées de l\'orthocentre', skill: 'Traduire deux hauteurs par des produits scalaires',
statement: r`Dans un repère orthonormé, on donne $A${cpl(S[0])}$, $B${cpl(S[1])}$ et $C${cpl(S[2])}$.${svg(P.w, P.h, `Triangle ABC dans un repère orthonormé, avec A(${S[0].join(' ; ')}), B(${S[1].join(' ; ')}) et C(${S[2].join(' ; ')}).`, P.body + poly([...S, S[0]].map((p) => [P.X(p[0]), P.Y(p[1])]), BLUE) + S.map((p) => dot(P.X(p[0]), P.Y(p[1]), RED)).join('') + T(P.X(S[0][0]) + 10, P.Y(S[0][1]) - 6, 'A') + T(P.X(S[1][0]) - 8, P.Y(S[1][1]) + 15, 'B') + T(P.X(S[2][0]) + 8, P.Y(S[2][1]) + 15, 'C'))}**Donner les coordonnées de l'orthocentre $H$ du triangle $ABC$.**`,
answer: rep(X[3]), placeholder: '(x ; y)', hint1: r`Le côté $[BC]$ est horizontal : la hauteur issue de $A$ est donc verticale.`, hint2: r`Écrire ensuite $\overrightarrow{BH} \cdot \overrightarrow{AC} = 0$, avec $H(${dx} ; y)$.`,
solution: r`$(BC)$ est horizontale, donc la hauteur issue de $A$ est la droite d'équation $x = ${dx}$ : $H(${dx} ; y)$.

La hauteur issue de $B$ est orthogonale à $(AC)$ : $\overrightarrow{BH}\,(${-b} ; ${lin([[1, 'y'], [-dy, '']])})$ et $\overrightarrow{AC}\,(${c} ; ${-a})$ donnent $${-b} \times ${c} ${pm(-a)}(${lin([[1, 'y'], [-dy, '']])}) = 0$.

Donc $${lin([[1, 'y'], [-dy, '']])} = ${fr(-b * c, a)}$ et $y = ${h + dy}$ : $H${cpl(X[3])}$.${h > a ? ' $H$ est à l\'extérieur du triangle, car l\'angle en $A$ est obtus.' : ''}`
});
};
const geoEleve = () => {
const L = [[6, 8], [5, 12], [9, 12], [8, 15], [4, 3], [12, 16], [7, 24], [10, 24]], [p, q, s] = melange(L), Z = pick([60, 120]), J = s[0] ** 2 + s[1] ** 2 + (Z === 60 ? -1 : 1) * s[0] * s[1], R = Math.sqrt(J);
return prevoir({
titre: 'troisième côté d\'un triangle', contexte: r`Un élève doit calculer $BC$ dans des triangles $ABC$ où $\widehat{A} = ${Z}^\circ$. Voici deux de ses copies.`,
copies: [r`$AB = ${p[0]}$, $AC = ${p[1]}$ : $BC = ${Math.hypot(...p)}$`, r`$AB = ${q[0]}$, $AC = ${q[1]}$ : $BC = ${Math.hypot(...q)}$`], demande: r`Que trouverait-il pour $AB = ${s[0]}$ et $AC = ${s[1]}$ ?`, answer: String(Math.hypot(...s)), placeholder: 'Un nombre',
indice: r`Calculer $AB^2 + AC^2$ dans chaque copie.`, regle: r`Il applique le théorème de Pythagore, $BC^2 = AB^2 + AC^2$, sans vérifier que le triangle est rectangle en $A$.`,
calcul: r`$\sqrt{${s[0]}^2 + ${s[1]}^2} = \sqrt{${s[0] ** 2 + s[1] ** 2}} = ${Math.hypot(...s)}$.`, juste: r`Le théorème d'Al-Kashi donne $BC^2 = ${s[0] ** 2} + ${s[1] ** 2} - 2 \times ${s[0]} \times ${s[1]} \times \cos ${Z}^\circ = ${J}$, donc $BC = \sqrt{${J}}${Number.isInteger(R) ? ` = ${R}` : ''}$.`,
aide: r`Lui demander à quelle condition le théorème de Pythagore s'applique, puis lui faire construire le triangle et comparer. Un angle de $${Z}^\circ$ donne un côté ${Z === 60 ? 'plus court' : 'plus long'} que l'angle droit.`
});
};
const geoCritique = (juste) => {
const L = [[4, 6, 5], [6, 9, 7], [5, 8, 7], [4, 7, 6], [7, 9, 8], [6, 8, 7], [5, 9, 8], [8, 9, 7], [6, 7, 5], [7, 11, 10], [8, 12, 11]], [b, c, a] = pick(L), bad = juste === true ? 1 : rnd(1, 3), s = b * b + c * c - a * a, D = 2 * b * c, cs = red(s, D);
const e1 = bad === 1 ? r`Le théorème d'Al-Kashi donne $BC^2 = AB^2 + AC^2 - AB \times AC \times \cos\widehat{A}$.` : r`Le théorème d'Al-Kashi donne $BC^2 = AB^2 + AC^2 - 2AB \times AC \times \cos\widehat{A}$.`, D1 = bad === 1 ? b * c : D;
if (bad === 1 && Math.abs(s) >= b * c) return geoCritique(juste);
const f = bad === 2 ? r`\frac{${a * a}}{${D}}` : fr(s, D1);
if (bad === 2 && a * a >= D) return geoCritique(juste);
return critique({
titre: 'angle avec Al-Kashi', enonce: r`Dans un triangle $ABC$, $AB = ${c}$, $AC = ${b}$ et $BC = ${a}$. Calculer $\cos\widehat{A}$ et dire si l'angle $\widehat{A}$ est aigu ou obtus.`,
etapes: [e1, bad === 2 ? r`Donc $\cos\widehat{A} = \frac{BC^2}{2AB \times AC} = ${f}$.` : r`Donc $\cos\widehat{A} = \frac{${c * c} + ${b * b} - ${a * a}}{${D1}} = ${f}$.`, bad === 3 ? r`Ce cosinus est strictement positif, donc l'angle $\widehat{A}$ est obtus.` : r`Ce cosinus est strictement positif, donc l'angle $\widehat{A}$ est aigu.`],
fausse: bad, pourquoi: [r`Il manque le facteur $2$ : $BC^2 = AB^2 + AC^2 - \mathbf{2}AB \times AC \times \cos\widehat{A}$. On peut contrôler avec un triangle équilatéral de côté $1$ : $1 = 1 + 1 - 2 \times \frac{1}{2}$.`,
r`En isolant le cosinus, on obtient $\cos\widehat{A} = \frac{AB^2 + AC^2 - BC^2}{2AB \times AC}$ : les termes $AB^2 + AC^2$ ont été oubliés.`, r`Le cosinus d'un angle de triangle est strictement positif quand l'angle est **aigu**, et strictement négatif quand il est obtus.`][bad - 1],
correction: r`$\cos\widehat{A} = \frac{AB^2 + AC^2 - BC^2}{2AB \times AC} = \frac{${s}}{${D}} = ${fr(s, D)}$. Ce cosinus est strictement positif : l'angle $\widehat{A}$ est aigu.`,
indice: r`Redémontrer la formule : $\overrightarrow{BC} = \overrightarrow{AC} - \overrightarrow{AB}$, puis élever au carré.`, indice2: r`$\|\vec{u} - \vec{v}\|^2 = \|\vec{u}\|^2 + \|\vec{v}\|^2 - 2\vec{u} \cdot \vec{v}$.`,
juste: juste === true ? { demande: r`**Quelle est la valeur exacte de $\cos\widehat{A}$ ?**

*Fraction irréductible.*`, answer: ft(...cs), placeholder: 'Une fraction' } : null
});
};
const geoRectifier = () => geoCritique(true);
const geoMediane = () => {
let b, c, a, m; do { b = rnd(3, 14); c = rnd(3, 14); a = 2 * rnd(1, 12); m = Math.sqrt((2 * b * b + 2 * c * c - a * a) / 4); } while (!Number.isInteger(m) || a >= b + c || a <= Math.abs(b - c) || m < 2 || b === c);
return exo({
title: 'Longueur d\'une médiane', skill: 'Décomposer des vecteurs avec un milieu',
statement: r`Dans un triangle $ABC$, $AB = ${c}$, $AC = ${b}$ et $BC = ${a}$. Soit $I$ le milieu de $[BC]$.

**Quelle est la longueur $AI$ ?**`,
answer: String(m), placeholder: 'Un nombre', hint1: r`Écrire $\overrightarrow{AB} = \overrightarrow{AI} + \overrightarrow{IB}$ et $\overrightarrow{AC} = \overrightarrow{AI} + \overrightarrow{IC}$.`, hint2: r`Élever au carré et additionner : comme $\overrightarrow{IB} + \overrightarrow{IC} = \vec{0}$, les doubles produits s'éliminent.`,
solution: r`$AB^2 = AI^2 + 2\overrightarrow{AI} \cdot \overrightarrow{IB} + IB^2$ et $AC^2 = AI^2 + 2\overrightarrow{AI} \cdot \overrightarrow{IC} + IC^2$.

On additionne. Comme $\overrightarrow{IB} + \overrightarrow{IC} = \vec{0}$ et $IB = IC = \frac{BC}{2}$ : $AB^2 + AC^2 = 2AI^2 + \frac{BC^2}{2}$.

Donc $${c * c} + ${b * b} = 2AI^2 + ${a * a / 2}$, soit $AI^2 = ${m * m}$ et $AI = ${m}$.`
});
};
const geoTangentes = () => {
const [r0, l, d] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [4, 3, 5], [12, 5, 13], [15, 8, 17], [20, 21, 29], [21, 20, 29], [9, 40, 41]]), k = d < 20 ? rnd(1, 3) : 1, w = pick([1, 2]);
return exo({
title: 'Tangentes issues d\'un point', skill: 'Utiliser les angles droits aux points de contact',
statement: r`Un cercle a pour centre $O$ et pour rayon $${k * r0}$. Un point $M$ vérifie $OM = ${k * d}$. Les tangentes au cercle issues de $M$ le touchent en $S$ et $T$.

**${w === 1 ? r`Quelle est la longueur $MS$ ?` : r`Quelle est l'aire du quadrilatère $OSMT$ ?`}**`,
answer: String(w === 1 ? k * l : k * k * r0 * l), placeholder: 'Un nombre', hint1: r`Que peut-on dire de l'angle $\widehat{OSM}$ ?`, hint2: w === 1 ? 'Une tangente est perpendiculaire au rayon au point de contact : appliquer le théorème de Pythagore.' : r`Le quadrilatère est formé de deux triangles rectangles de mêmes dimensions.`,
solution: r`La tangente est perpendiculaire au rayon au point de contact : $OSM$ est rectangle en $S$.

Le théorème de Pythagore donne $MS^2 = OM^2 - OS^2 = ${(k * d) ** 2} - ${(k * r0) ** 2} = ${(k * l) ** 2}$, donc $MS = ${k * l}$.${w === 2 ? r`

De même, $OTM$ est rectangle en $T$ avec $MT = ${k * l}$. L'aire est $2 \times \frac{${k * r0} \times ${k * l}}{2} = ${k * k * r0 * l}$.` : ''}`
});
};
const geoOrtho = () => {
let u, v; do { u = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)]; v = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)]; } while (u[0] * v[1] === u[1] * v[0] || u.includes(0) && v.includes(0) && Math.random() < 0.7);
const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], a = red(n[0], n[2]), b = red(n[1], n[2]);
if (a[1] !== 1 || b[1] !== 1 || !a[0] || !b[0]) return geoOrtho();
const E = (w) => lin([[w[0], 'a'], [w[1], 'b'], [w[2], '']]);
return exo({
title: 'Vecteur normal à un plan dirigé', skill: 'Démontrer qu\'une droite est orthogonale à un plan',
statement: r`Dans l'espace muni d'un repère orthonormé, un plan $P$ est dirigé par $\vec{u}\,${cpl(u)}$ et $\vec{v}\,${cpl(v)}$. La droite $(d)$, de vecteur directeur $\vec{n}\,(a ; b ; 1)$, est orthogonale à $P$.

**Donner le couple $(a ; b)$.**`,
answer: rep([a[0], b[0]]), placeholder: '(a ; b)', hint1: r`Une droite est orthogonale à un plan si et seulement si elle est orthogonale à deux droites sécantes de ce plan.`, hint2: r`Écrire $\vec{n} \cdot \vec{u} = 0$ et $\vec{n} \cdot \vec{v} = 0$, puis résoudre le système.`,
solution: r`$\vec{u}$ et $\vec{v}$ ne sont pas colinéaires. $(d)$ est orthogonale à $P$ si et seulement si $\vec{n} \cdot \vec{u} = 0$ et $\vec{n} \cdot \vec{v} = 0$ :

$${E(u)} = 0$ et $${E(v)} = 0$.

Ce système a une seule solution, $(a ; b) = ${cpl([a[0], b[0]])}$. Un seul vecteur $\vec{u}$ ne suffirait pas : il resterait une infinité de possibilités.`
});
};
const geoManque = () => manque([
{ s: r`$ABC$ est un triangle, $I \in [AB]$, $J \in [AC]$ et $AI = IB$.`, c: r`$IJ = \frac{BC}{2}$.`, h: [r`$J$ est le milieu de $[AC]$.`, r`$ABC$ est isocèle en $A$.`, r`$J$ est distinct de $A$ et de $C$.`, r`$ABC$ est rectangle.`],
f: [
r`Dans un triangle isocèle, $J$ peut encore se déplacer sur $[AC]$, et la longueur $IJ$ varie. Où faut-il placer $J$ ?`,
r`Entre $A$ et $C$, il reste une infinité de positions pour $J$, et la longueur $IJ$ varie.`,
r`Dans un triangle rectangle, $J$ peut encore se déplacer sur $[AC]$, et la longueur $IJ$ varie.`
], p: r`C'est le théorème des milieux. Si $J$ est ailleurs sur $[AC]$, la longueur $IJ$ varie, même dans un triangle isocèle ou rectangle.` },
{ s: r`$A$, $B$ et $M$ sont trois points distincts d'un cercle.`, c: r`Le triangle $AMB$ est rectangle en $M$.`, h: [r`$[AB]$ est un diamètre du cercle.`, r`$MA = MB$.`, r`$[AM]$ est un diamètre du cercle.`, r`$AB$ est égal au rayon du cercle.`],
f: [
r`$MA = MB$ dit seulement que $AMB$ est isocèle : sur un cercle, l'angle en $M$ peut alors être aigu, droit ou obtus.`,
r`Avec ce diamètre, l'angle droit est en $B$, et non en $M$ : l'angle inscrit droit est celui qui n'a pas son sommet sur le diamètre.`,
r`L'angle au centre mesure alors $60^\circ$ : que vaut l'angle inscrit en $M$ ?`
], p: r`L'angle au centre est alors plat, donc l'angle inscrit est droit. Si $[AM]$ est un diamètre, l'angle droit est en $B$.` },
{ s: r`Une droite $(d)$ est orthogonale à une droite $(d_1)$ d'un plan $P$.`, c: r`$(d)$ est orthogonale au plan $P$.`, h: [r`$(d)$ est orthogonale à une autre droite de $P$, sécante à $(d_1)$.`, r`$(d)$ est orthogonale à une autre droite de $P$, parallèle à $(d_1)$.`, r`$(d)$ coupe le plan $P$.`, r`$(d)$ et $(d_1)$ sont sécantes.`],
f: [
r`Deux droites parallèles ne donnent qu'une direction : $(d)$ peut encore être oblique, ou même contenue dans $P$.`,
r`Une droite oblique coupe aussi le plan : cela ne donne aucune nouvelle direction orthogonale à $(d)$.`,
r`$(d)$ peut couper $(d_1)$ à angle droit et être contenue dans $P$, ou inclinée. Combien de directions du plan faut-il contrôler ?`
], p: r`Il faut deux directions différentes dans le plan. Deux droites parallèles ne donnent qu'une seule direction : $(d)$ peut alors être oblique, ou même contenue dans $P$.` },
{ s: r`$P$ est l'ensemble des points $M(x ; y ; z)$ de l'espace tels que $ax + by + cz + d = 0$.`, c: r`$P$ est un plan.`, h: [r`$(a ; b ; c) \neq (0 ; 0 ; 0)$`, r`$d \neq 0$`, r`$a + b + c = 0$`, r`$d = 0$`],
f: [
r`Si $a = b = c = 0$ et $d \neq 0$, l'équation devient $d = 0$ : aucun point ne la vérifie.`,
r`Cette condition laisse passer $a = b = c = 0$ : l'ensemble est alors vide, ou égal à tout l'espace.`,
r`Si $a = b = c = 0$ et $d = 0$, tous les points de l'espace vérifient l'équation.`
], p: r`Si $a = b = c = 0$, l'ensemble est vide (si $d \neq 0$) ou égal à tout l'espace (si $d = 0$). Dès qu'un coefficient est non nul, $\vec{n}\,(a ; b ; c)$ est un vecteur normal.` },
{ s: r`$D$ est un point du plan du triangle $ABC$ et $DA = DB$.`, c: r`$D$ est le centre du cercle circonscrit à $ABC$.`, h: [r`$DB = DC$`, r`$D$ est à l'intérieur du triangle.`, r`$ABC$ est isocèle en $C$.`, r`$D$ est sur la médiane issue de $C$.`],
f: [
r`$D$ peut se déplacer sur la médiatrice de $[AB]$ tout en restant à l'intérieur : sa position n'est pas fixée.`,
r`Dans ce triangle, la médiatrice de $[AB]$ passe par $C$, mais $D$ peut être n'importe où dessus.`,
r`Dans un triangle non isocèle en $C$, cette condition place $D$ au milieu de $[AB]$, dont la distance à $C$ est en général différente.`
], p: r`$DA = DB$ signifie seulement que $D$ est sur la médiatrice de $[AB]$. Il faut une seconde médiatrice.` }
], 'Faire une figure où tout est vérifié, sauf la conclusion.', 'Se demander combien de positions restent possibles avec les seules données de l\'énoncé.');
const geoRefuter = () => refuter([
{ a: 'Le centre du cercle circonscrit est toujours à l\'intérieur du triangle.', o: ['Un triangle dont les angles mesurent 120°, 30° et 30°', 'Un triangle équilatéral', 'Un triangle dont les angles mesurent 80°, 60° et 40°', 'Un triangle dont les angles mesurent 70°, 70° et 40°'],
f: [
r`Dans un triangle équilatéral, ce centre est aussi le centre de gravité : il est à l'intérieur.`,
r`Les trois angles sont aigus : le centre du cercle circonscrit est à l'intérieur du triangle.`,
r`Les trois angles sont aigus : le centre du cercle circonscrit est à l'intérieur. De quoi dépend la position de ce centre ?`
], p: r`Dans un triangle qui a un angle obtus, le centre du cercle circonscrit est à l'extérieur, de l'autre côté du plus grand côté. Les trois autres triangles ont tous leurs angles aigus.` },
{ a: 'Si deux côtés et un angle d\'un triangle sont égaux à deux côtés et un angle d\'un autre, les triangles sont égaux.', o: ['AB = 10, AC = 6 et un angle de 30° en B', 'AB = 10, AC = 6 et un angle de 30° en A', 'AB = 10, AC = 6 et un angle de 90° en A', 'AB = 10, AC = 6 et un angle de 60° en A'],
f: [
r`L'angle est compris entre les deux côtés connus : le triangle est déterminé, il n'y a pas de contre-exemple.`,
r`L'angle droit est compris entre les deux côtés connus : le triangle est déterminé.`,
r`L'angle de $60^\circ$ est compris entre les deux côtés connus : le triangle est déterminé. Où faut-il placer l'angle pour avoir deux triangles possibles ?`
], p: r`L'angle de $30^\circ$ en $B$ n'est pas compris entre les deux côtés. La distance de $A$ à la droite $(BC)$ vaut $10\sin 30^\circ = 5$, inférieure à $6$ : deux positions de $C$ sont possibles. Quand l'angle est en $A$, entre les deux côtés, le triangle est déterminé.` },
{ a: 'Dans l\'espace, deux droites qui ne se coupent pas sont parallèles.', o: [r`Dans un cube $ABCDEFGH$ (faces $ABCD$ et $EFGH$, arêtes $[AE]$, $[BF]$, $[CG]$, $[DH]$) : $(AB)$ et $(CG)$`, r`Dans un cube $ABCDEFGH$ (faces $ABCD$ et $EFGH$, arêtes $[AE]$, $[BF]$, $[CG]$, $[DH]$) : $(AB)$ et $(HG)$`, r`Dans un cube $ABCDEFGH$ (faces $ABCD$ et $EFGH$, arêtes $[AE]$, $[BF]$, $[CG]$, $[DH]$) : $(AB)$ et $(BC)$`, r`Dans un cube $ABCDEFGH$ (faces $ABCD$ et $EFGH$, arêtes $[AE]$, $[BF]$, $[CG]$, $[DH]$) : $(AE)$ et $(CG)$`],
f: [
r`Ces deux droites ne se coupent pas, mais elles sont parallèles : elles vérifient l'affirmation.`,
r`Ces deux droites se coupent en $B$ : l'hypothèse n'est pas vérifiée.`,
r`Ces deux arêtes ne se coupent pas, mais elles sont parallèles : elles vérifient l'affirmation.`
], p: r`$(AB)$ et $(CG)$ ne sont pas coplanaires : elles ne se coupent pas et ne sont pas parallèles. $(AB)$ et $(HG)$ sont parallèles, comme $(AE)$ et $(CG)$. $(AB)$ et $(BC)$ se coupent en $B$.` },
{ a: 'Si le produit scalaire de deux vecteurs est nul, l\'un des deux vecteurs est nul.', o: [r`$\vec{u}\,(2 ; 3)$ et $\vec{v}\,(-3 ; 2)$`, r`$\vec{u}\,(2 ; 3)$ et $\vec{v}\,(3 ; 2)$`, r`$\vec{u}\,(0 ; 0)$ et $\vec{v}\,(1 ; 4)$`, r`$\vec{u}\,(2 ; 3)$ et $\vec{v}\,(4 ; 6)$`],
f: [
r`Le produit scalaire vaut $2 \times 3 + 3 \times 2 = 12$ : l'hypothèse n'est pas vérifiée.`,
r`Le produit scalaire est nul, mais $\vec{u}$ est le vecteur nul : cet exemple vérifie l'affirmation.`,
r`Ces vecteurs sont colinéaires, et leur produit scalaire vaut $8 + 18 = 26$ : l'hypothèse n'est pas vérifiée.`
], p: r`$2 \times (-3) + 3 \times 2 = 0$ et les deux vecteurs sont non nuls : ils sont orthogonaux. Dans le troisième cas, un vecteur est nul : l'affirmation y est vérifiée.`.replace('Dans le troisième cas, un vecteur est nul', r`Avec $\vec{u}\,(0 ; 0)$, un vecteur est nul`) }
], 'Faire une figure à main levée pour chaque proposition.', 'L\'exemple doit vérifier l\'hypothèse et rendre la conclusion fausse.');
const geoJuger = (n) => juger({
titre: 'Triangle, cercle, espace : juger des affirmations', sujet: r`Les triangles considérés ne sont pas aplatis.`, indice: 'Tester sur un triangle équilatéral, sur un triangle rectangle et sur un triangle avec un angle obtus.', indice2: 'Un théorème et sa réciproque sont deux énoncés différents. Dans l\'espace, penser aux arêtes d\'un cube.'
}, [
[r`Dans un triangle rectangle, le centre du cercle circonscrit est le milieu de l'hypoténuse.`, r`L'hypoténuse est un diamètre du cercle circonscrit.`],
[r`Dans un triangle rectangle, l'orthocentre est le sommet de l'angle droit.`, r`Deux des hauteurs sont les côtés de l'angle droit.`],
[r`Si $BC^2 \neq AB^2 + AC^2$, le triangle $ABC$ n'est pas rectangle en $A$.`, r`C'est la contraposée du théorème de Pythagore.`],
[r`Deux droites orthogonales à un même plan sont parallèles.`, r`Leurs vecteurs directeurs sont tous deux normaux au plan, donc colinéaires.`],
[r`Dans un triangle, le plus grand côté est opposé au plus grand angle.`, r`C'est une conséquence de la loi des sinus, ou du théorème d'Al-Kashi.`],
[r`Si le centre de gravité et le centre du cercle circonscrit sont confondus, le triangle est équilatéral.`, r`Chaque médiane passe alors par $O$ : c'est aussi une médiatrice, donc les côtés sont égaux deux à deux.`]
], [
[r`Dans l'espace, deux droites orthogonales à une même droite sont parallèles.`, r`Vrai dans le plan, faux dans l'espace : trois arêtes d'un cube issues d'un même sommet sont orthogonales deux à deux.`],
[r`L'orthocentre est toujours à l'intérieur du triangle.`, r`Il est à l'extérieur quand un angle est obtus.`],
[r`Un quadrilatère dont les diagonales sont perpendiculaires est un losange.`, r`Un cerf-volant a aussi des diagonales perpendiculaires. Il faut en plus qu'elles se coupent en leur milieu.`],
[r`Si $\vec{u} \cdot \vec{v} = \vec{u} \cdot \vec{w}$ et $\vec{u} \neq \vec{0}$, alors $\vec{v} = \vec{w}$.`, r`On sait seulement que $\vec{u}$ est orthogonal à $\vec{v} - \vec{w}$.`],
[r`Une droite et un plan de l'espace ont toujours exactement un point commun.`, r`La droite peut aussi être parallèle au plan, sans point commun, ou contenue dans le plan.`],
[r`Deux triangles qui ont les mêmes angles ont les mêmes côtés.`, r`Ils sont seulement semblables : leurs côtés sont proportionnels.`]
], n);
const geoOrdre = () => pick([
() => preuve('les médiatrices sont concourantes', r`Soit $ABC$ un triangle. On veut démontrer que ses trois médiatrices sont concourantes.`, [
r`Les droites $(AB)$ et $(AC)$ ne sont pas parallèles, donc les médiatrices de $[AB]$ et de $[AC]$ se coupent. On note $O$ leur point commun.`, r`$O$ est sur la médiatrice de $[AB]$, donc $OA = OB$.`, r`$O$ est **aussi** sur la médiatrice de $[AC]$, donc $OA = OC$.`, r`De ces deux égalités, on déduit $OB = OC$.`, r`$O$ est donc équidistant de $B$ et de $C$ : il est sur la troisième médiatrice.`
], 'La médiatrice est caractérisée par une égalité de distances : la propriété directe sert deux fois, la réciproque une fois.'),
() => preuve('les hauteurs sont concourantes', r`Soit $ABC$ un triangle et $H$ le point d'intersection des hauteurs issues de $A$ et de $B$. On admet que, pour tout point $M$ : $\overrightarrow{MA} \cdot \overrightarrow{BC} + \overrightarrow{MB} \cdot \overrightarrow{CA} + \overrightarrow{MC} \cdot \overrightarrow{AB} = 0$. On veut démontrer que $H$ est sur la troisième hauteur.`, [
r`On traduit les données : $\overrightarrow{HA} \cdot \overrightarrow{BC} = 0$ et $\overrightarrow{HB} \cdot \overrightarrow{CA} = 0$.`, r`On écrit l'égalité admise pour $M = H$ et on y remplace ces deux produits scalaires par $0$.`, r`Il reste $\overrightarrow{HC} \cdot \overrightarrow{AB} = 0$.`, r`D'après cette dernière égalité, $H = C$, ou bien la droite $(CH)$ est perpendiculaire à $(AB)$.`, r`Dans les deux cas, $H$ appartient à la hauteur issue de $C$ : les trois hauteurs sont concourantes.`
], r`L'égalité admise se démontre en écrivant $\overrightarrow{BC} = \overrightarrow{MC} - \overrightarrow{MB}$, et de même pour les autres.`),
() => preuve('angle au centre, cas particulier', r`Soit $M$, $A$ et $B$ trois points d'un cercle de centre $O$, tels que $[MB]$ soit un **diamètre**. On veut démontrer que $\widehat{AOB} = 2\widehat{AMB}$.`, [
r`$OA = OM$, car ce sont deux rayons : le triangle $OAM$ est isocèle en $O$.`, r`Ses angles à la base sont donc égaux : $\widehat{OAM} = \widehat{OMA}$.`, r`La somme des angles de ce triangle donne alors $\widehat{AOM} = 180^\circ - 2\widehat{OMA}$.`, r`Comme $O$ est entre $M$ et $B$, on a aussi $\widehat{AOM} + \widehat{AOB} = 180^\circ$.`, r`En comparant ces deux expressions, on obtient $\widehat{AOB} = 2\widehat{OMA} = 2\widehat{AMB}$.`
], r`Le cas général s'en déduit en traçant le diamètre issu de $M$ et en additionnant, ou en soustrayant, deux angles.`),
() => preuve('cercle de diamètre [AB]', r`Soit $A$ et $B$ deux points distincts et $I$ le milieu de $[AB]$. On veut démontrer que $\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$ si et seulement si $M$ est sur le cercle de diamètre $[AB]$.`, [
r`On introduit le milieu : $\overrightarrow{MA} \cdot \overrightarrow{MB} = (\overrightarrow{MI} + \overrightarrow{IA}) \cdot (\overrightarrow{MI} + \overrightarrow{IB})$.`, r`On y remplace $\overrightarrow{IB}$ par $-\overrightarrow{IA}$, car $I$ est le milieu de $[AB]$.`, r`On reconnaît alors un produit $(\vec{u} + \vec{v}) \cdot (\vec{u} - \vec{v})$, qui vaut $MI^2 - IA^2$.`, r`Ce résultat est nul si et seulement si $MI^2 = IA^2$, c'est-à-dire $MI = IA$.`, r`Cette dernière égalité signifie que $M$ est sur le cercle de centre $I$ et de rayon $IA = \frac{AB}{2}$, qui est le cercle de diamètre $[AB]$.`
], 'Les équivalences donnent les deux sens à la fois : il n\'y a pas de réciproque à rédiger.')
])();
const cx = (a, b) => (b === 0 ? String(a) : `${a === 0 ? '' : a}${b < 0 ? (a === 0 ? '-' : ' - ') : a === 0 ? '' : ' + '}${Math.abs(b) === 1 ? '' : Math.abs(b)}i`);
const plus = (l) => l.map((x, i) => (i ? (x < 0 ? ` + (${nb(x)})` : ` + ${nb(x)}`) : nb(x))).join('');
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_capes-11'(tier) {
return tire(tier, {
1: [geoInscrit, geoSinus, geoEuler],
2: [geoCentres, geoOrthocentre, geoEleve, geoTangentes, geoCritique],
3: [geoMediane, geoCritique, geoManque, geoRefuter, () => geoJuger(4), geoOrdre],
4: [geoOrtho, geoMediane, geoRectifier, () => geoJuger(5), geoOrdre]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["capes-11"] = "4a2ea8";
