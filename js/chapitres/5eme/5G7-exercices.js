// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/5N1.js, js/familles/5N2.js, js/familles/5N3.js, js/familles/5N4.js, js/familles/5N5.js, js/familles/5G1.js, js/familles/5G2.js, js/familles/5G3.js, js/familles/5G4.js, js/familles/5G5.js, js/familles/5G7.js, js/familles/5G6.js, js/familles/5D1.js, js/familles/5D2.js, js/familles/5P1.js, js/familles/5P2.js, js/familles/5A1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate5G7(tier = 1, mastery = 0) {
return this._h5_run('5G7', tier, mastery);
},
_h5_triH(xA, o = {}) {
const B = [60, 170], C = [260, 170], A = [xA, 40], H = [xA, 170];
let s = '';
const gauche = xA < B[0], droite = xA > C[0];
if (gauche) s += this._h5_ln(xA - 10, 170, B[0], 170, { dash: '4 3', w: 1.2 });
if (droite) s += this._h5_ln(C[0], 170, xA + 10, 170, { dash: '4 3', w: 1.2 });
s += `<polygon points="${A.join(',')} ${B.join(',')} ${C.join(',')}" fill="rgba(37,99,235,0.08)" stroke="#1d4ed8" stroke-width="1.8"/>`;
s += this._h5_tx(A[0], A[1] - 8, 'A') + (gauche ? this._h5_tx(B[0] + 2, B[1] + 16, 'B') : this._h5_tx(B[0] - 10, B[1] + 6, 'B')) + (droite ? this._h5_tx(C[0] - 2, C[1] + 16, 'C') : this._h5_tx(C[0] + 10, C[1] + 6, 'C'));
const sq = (x, y, dir) => `<path d="M ${x + 9 * dir} ${y} L ${x + 9 * dir} ${y - 9} L ${x} ${y - 9}" fill="none" stroke="#334155" stroke-width="1"/>`;
if (o.line === 'hauteur' || o.lab) { s += this._h5_ln(A[0], A[1], H[0], H[1], { dash: '5 3', stroke: '#dc2626', w: 1.6 }) + sq(H[0], H[1], xA > 160 ? -1 : 1) + this._h5_tx(H[0], H[1] + 16, 'H', { size: 11 }); }
if (o.line === 'mediane') { const I = [(B[0] + C[0]) / 2, 170]; s += this._h5_ln(A[0], A[1], I[0], I[1], { stroke: '#dc2626', w: 1.6 }) + this._h5_tx(I[0], I[1] + 16, 'I', { size: 11 }); s += this._h5_ln((B[0] + I[0]) / 2, 165, (B[0] + I[0]) / 2, 175) + this._h5_ln((C[0] + I[0]) / 2, 165, (C[0] + I[0]) / 2, 175); }
if (o.line === 'mediatrice') { const I = [(B[0] + C[0]) / 2, 170]; s += this._h5_ln(I[0], 190, I[0], 20, { stroke: '#dc2626', w: 1.6 }) + sq(I[0], 170, 1) + this._h5_tx(I[0] - 9, I[1] + 16, 'I', { size: 11 }); s += this._h5_ln((B[0] + I[0]) / 2, 165, (B[0] + I[0]) / 2, 175) + this._h5_ln((C[0] + I[0]) / 2, 165, (C[0] + I[0]) / 2, 175); }
if (o.lab) {
const hx = droite ? xA + 6 : gauche ? xA - 6 : xA + (xA > 160 ? -24 : 24);
const bx = Math.abs(xA - 160) < 26 ? (xA < 160 ? xA + 60 : xA - 60) : 160;
s += this._h5_tx(bx, 194, o.lab.base, { size: 12, fill: '#1d4ed8' }) + this._h5_tx(hx, 120, o.lab.h, { size: 12, fill: '#dc2626', anchor: droite ? 'start' : gauche ? 'end' : 'middle' });
if (o.lab.side) {
const G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3], M = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2];
const dx = M[0] - G[0], dy = M[1] - G[1], n = Math.hypot(dx, dy) || 1;
const off = droite ? -30 : 24;
s += this._h5_tx(M[0] + off * dx / n, M[1] + off * dy / n + 4, o.lab.side, { size: 12 });
}
}
return this._h5_svg(340, 205, s);
},
_h5_paraFig(dx, lab) {
const A = [40, 160], B = [220, 160], C = [220 + dx, 50], D = [40 + dx, 50], H = [D[0], 160];
let s = `<polygon points="${A.join(',')} ${B.join(',')} ${C.join(',')} ${D.join(',')}" fill="rgba(16,185,129,0.1)" stroke="#047857" stroke-width="1.8"/>`;
s += this._h5_ln(D[0], D[1], H[0], H[1], { dash: '5 3', stroke: '#dc2626', w: 1.6 }) + `<path d="M ${H[0] + 9} 160 L ${H[0] + 9} 151 L ${H[0]} 151" fill="none" stroke="#334155" stroke-width="1"/>`;
s += this._h5_tx(A[0] - 10, A[1] + 6, 'A') + this._h5_tx(B[0] + 10, B[1] + 6, 'B') + this._h5_tx(C[0] + 10, C[1] - 2, 'C') + this._h5_tx(D[0] - 10, D[1] - 2, 'D') + this._h5_tx(H[0], 176, 'H', { size: 11 });
s += this._h5_tx(130, 178, lab.base, { fill: '#047857' }) + this._h5_tx(H[0] + 26, 110, lab.h, { fill: '#dc2626' }) + this._h5_tx((B[0] + C[0]) / 2 + 30, 108, lab.side);
return this._h5_svg(340, 190, s).replace('<svg ', `<svg role="img" aria-label="Parallélogramme ABCD, côté [AB] en bas, côtés [AD] et [BC] obliques. En pointillés, la hauteur [DH], avec H sur [AB] et un angle droit en H. Étiquettes : ${lab.base} sur [AB], ${lab.h} sur [DH], ${lab.side} sur [BC]." `);
},
_h5_cfg5G7() {
const CONV = "**Unités d'aire** : chaque unité vaut $100$ fois l'unité immédiatement inférieure ($1\\text{ m}^2 = 100\\text{ dm}^2$). L'are vaut $1\\text{ dam}^2$ et l'hectare $1\\text{ hm}^2$.";
const AIRES = "**Aires** : rectangle $L \\times \\ell$ ; triangle $\\dfrac{b \\times h}{2}$ ; parallélogramme $b \\times h$ ; disque $\\pi \\times R^2$.";
return {
old: [0, 0, 0, 0],
h1: [],
h2: [],
h2def: [CONV, CONV, AIRES, AIRES],
f: {
1: ['aire_rect', 'aire_rect', 'aire_tri', 'disque_arr'],
2: ['comp_maison', 'comp_trou', 'demi_disque', 'carre_disque', 'tri_retire'],
3: ['conv1', 'conv2', 'unite_adaptee', 'aire_para', 'aire_mixte', 'comp_maison'],
4: ['conv_ha', 'comparer', 'terrain', 'peinture', 'engrais', 'carre_disque']
}
};
},
_h5_u5G7(i, ha) {
if (ha && i === 4) return '\\text{ a}';
if (ha && i === 5) return '\\text{ ha}';
return `\\text{ ${['mm', 'cm', 'dm', 'm', 'dam', 'hm', 'km'][i]}}^2`;
},
_h5_un5G7(i, ha) {
if (ha && i === 4) return 'l\'are';
if (ha && i === 5) return 'l\'hectare';
return `le $\\text{${['mm', 'cm', 'dm', 'm', 'dam', 'hm', 'km'][i]}}^2$`;
},
_h5_gen5G7(t, fam) {
const R = (a, b, ex) => this.randInt(a, b, ex), N = x => this._h5_n(x), A = x => this._h5_a(x);
const r6 = x => +(+x).toFixed(6);
const CONV = "**Unités d'aire** : chaque unité vaut $100$ fois l'unité immédiatement inférieure. Pour passer à une unité plus petite, on multiplie par $100$ à chaque rang ; vers une unité plus grande, on divise.";
const AIRES = "**Aires** : rectangle $L \\times \\ell$ ; triangle $\\dfrac{\\text{base} \\times \\text{hauteur}}{2}$ ; parallélogramme $\\text{base} \\times \\text{hauteur}$ ; disque $\\pi \\times R^2$.";
const conv = (title, i, j, x, ha, defi) => {
const d = i - j, res = r6(x * Math.pow(100, d)), ranks = Math.abs(d);
const de = `${N(x)}${this._h5_u5G7(i, ha)}`, vers = this._h5_u5G7(j, ha);
const op = d > 0 ? 'multiplie' : 'divise';
const fact = ranks === 1 ? '$100$' : ranks === 2 ? '$100 \\times 100$' : '$100 \\times 100 \\times 100$';
return this._h5_q({
title,
statement: `${defi || 'Compléter l\'égalité (donner le nombre seul) :'}\n$$${de} = \\ldots${vers}$$`,
answer: A(res),
hint1: d > 0 ? "On passe à une unité plus petite : le nombre obtenu sera plus grand. Compte les rangs qui séparent les deux unités dans le tableau de conversion." : "On passe à une unité plus grande : le nombre obtenu sera plus petit. Compte les rangs qui séparent les deux unités dans le tableau de conversion.",
hint2: `Entre ${this._h5_un5G7(i, ha)} et ${this._h5_un5G7(j, ha)}, il y a ${ranks === 1 ? 'un rang' : ranks === 2 ? 'deux rangs' : 'trois rangs'} : on ${op} par ${fact}.`,
solution: `**Étape 1** : entre ${this._h5_un5G7(i, ha)} et ${this._h5_un5G7(j, ha)}, il y a ${ranks === 1 ? 'un rang' : ranks === 2 ? 'deux rangs' : 'trois rangs'} ; chaque rang compte pour $100$ : on ${op} par $${N(Math.pow(100, ranks))}$.\n**Étape 2** : $${de} = ${N(res)}${vers}$.\n**Conclusion** : le nombre manquant est $${N(res)}$.`,
_v: { k: '5G7.conv', x, i, j }
});
};
if (fam === 'conv1') {
const i = R(0, 5), desc = Math.random() < 0.5;
const [from, to] = desc ? [i + 1, i] : [i, i + 1];
const x = desc ? this.randChoice([R(2, 60), R(11, 95) / 10, R(101, 999) / 100]) : this.randChoice([R(3, 99) * 100, R(15, 950), R(2, 9) * 10]);
return conv('Convertir une aire (unités voisines)', from, to, x, false);
}
if (fam === 'conv2') {
const ranks = this.randChoice([2, 2, 3]), i = R(0, 6 - ranks), desc = Math.random() < 0.5;
const [from, to] = desc ? [i + ranks, i] : [i, i + ranks];
const x = desc ? this.randChoice([R(2, 40), R(12, 95) / 10, R(101, 999) / 1000]) : this.randChoice([R(2, 95) * 1000, R(150, 9500), R(25, 999)]);
return conv('Convertir une aire (plusieurs rangs)', from, to, x, false);
}
if (fam === 'conv_ha') {
const [from, to] = this.randChoice([[5, 3], [4, 3], [3, 5], [3, 4], [5, 4], [4, 5]]);
const x = from === 3 ? this.randChoice([R(2, 95) * 100, R(15, 99) * 1000, R(120, 990) * 10]) : from > to ? this.randChoice([R(2, 25), R(12, 95) / 10, R(101, 399) / 100]) : this.randChoice([R(3, 95) * 10, R(15, 450), R(2, 9)]);
return conv('Ares et hectares', from, to, x, true);
}
if (fam === 'unite_adaptee') {
const ITEMS = [
['la surface d\'un timbre-poste', 1], ['la surface de l\'écran d\'un téléphone', 1], ['la surface d\'une tête d\'épingle', 0],
['la surface d\'un grain de riz', 0], ['la surface au sol d\'une chambre', 3], ['la surface d\'un terrain de basket', 3],
['la surface d\'un pays comme la France', 6], ['la surface d\'une grande île comme la Corse', 6], ['la surface d\'un champ de blé', 5],
['la surface d\'une forêt de taille moyenne', 5], ['la surface d\'une salle de classe', 3],
['la surface d\'une carte postale', 1], ['la surface d\'un confetti', 0], ['la surface d\'une cour de collège', 3], ['la surface d\'un grand vignoble', 5], ['la surface d\'un département', 6]
];
const k = R(0, ITEMS.length - 1), [obj, u] = ITEMS[k];
const NM = { 0: 'le millimètre carré (mm²)', 1: 'le centimètre carré (cm²)', 3: 'le mètre carré (m²)', 5: 'l\'hectare (ha)', 6: 'le kilomètre carré (km²)' };
return this._h5_mcq({
title: 'Choisir une unité d\'aire adaptée',
statement: `Quelle unité est la mieux adaptée pour exprimer **${obj}** ?`,
hint1: 'Imagine un carré de 1 de côté dans chaque unité : lequel a une taille du même ordre que la surface proposée ?',
hint2: 'Ordres de grandeur : $1\\text{ mm}^2$ est un tout petit point, $1\\text{ cm}^2$ la taille d\'un ongle, $1\\text{ m}^2$ un grand carreau, $1$ hectare un carré de $100$ m de côté (un terrain de football et demi), $1\\text{ km}^2$ un carré de $1\\,000$ m de côté.',
solution: `On choisit l'unité qui donne un nombre ni trop grand ni trop petit.\n**Conclusion** : pour ${obj}, on utilise ${NM[u]}.`,
_v: { k: '5G7.unite', k2: k }
}, NM[u], this.shuffle(Object.keys(NM).filter(x => +x !== u).map(x => NM[x])));
}
if (fam === 'aire_rect') {
const carre = Math.random() < 0.35, u = this.randChoice(['cm', 'm']);
const L = carre ? this.randChoice([R(3, 15, [4]), R(15, 95, [40]) / 10]) : R(4, 18), l = carre ? L : this.randChoice([R(2, L - 1), R(15, 10 * L - 5) / 10]);
const res = r6(L * l);
return this._h5_q({
title: carre ? 'Aire d\'un carré' : 'Aire d\'un rectangle',
statement: carre ? `Un carré a des côtés de $${N(L)}$ ${u}.\n**Quelle est son aire, en ${u}² ?**` : `Un rectangle mesure $${N(L)}$ ${u} de longueur et $${N(l)}$ ${u} de largeur.\n**Quelle est son aire, en ${u}² ?**`,
answer: A(res),
hint1: carre ? 'L\'aire d\'un carré est le produit du côté par lui-même.' : 'L\'aire d\'un rectangle est le produit de sa longueur par sa largeur.',
hint2: carre ? `Calcule $${N(L)} \\times ${N(L)}$.` : `Calcule $${N(L)} \\times ${N(l)}$.`,
solution: `$\\mathcal{A} = ${N(L)} \\times ${N(l)} = ${N(res)}$.\n**Conclusion** : l'aire est $${N(res)}$ ${u}².`,
_v: { k: '5G7.prod', a: L, b: l }
});
}
if (fam === 'aire_tri') {
const b = R(4, 14), h = this.randChoice([R(3, 12), R(25, 95) / 10]), side = Math.round(h) + R(1, 3);
const res = r6(b * h / 2), xA = this.randChoice([R(90, 140), R(180, 230), R(275, 300)]);
return this._h5_q({
title: 'Aire d\'un triangle',
statement: `Sur la figure (qui n'est pas en vraie grandeur), $BC = ${b}$ cm, $AH = ${N(h)}$ cm et $AC = ${side}$ cm ; $[AH]$ est la hauteur issue de $A$.\n**Quelle est l'aire du triangle $ABC$, en cm² ?**\n${this._h5_triH(xA, { lab: { base: `${b} cm`, h: `${A(h)} cm`, side: `${side} cm` } }).replace('<svg ', `<svg role="img" aria-label="Triangle ABC, côté [BC] en bas : ${b} cm. En pointillés, la hauteur [AH], perpendiculaire à la droite (BC) : ${A(h)} cm. Côté [AC] : ${side} cm." `)}`,
answer: A(res),
hint1: 'Repère la base et la hauteur qui lui est perpendiculaire ; le côté oblique ne sert pas.',
hint2: `La base est $[BC]$ et la hauteur relative à cette base est $[AH]$ : calcule $${b} \\times ${N(h)}$, puis divise par $2$.`,
solution: `**Étape 1** : la hauteur $[AH]$ est relative à la base $[BC]$.\n**Étape 2** : $\\mathcal{A} = \\dfrac{BC \\times AH}{2} = \\dfrac{${b} \\times ${N(h)}}{2} = \\dfrac{${N(b * h)}}{2} = ${N(res)}$.\n**Conclusion** : l'aire du triangle est $${N(res)}$ cm² (la longueur $AC$ ne sert pas).`,
_v: { k: '5G7.tri', b, h }
});
}
if (fam === 'aire_para') {
const b = this.randChoice([R(4, 12), R(45, 125) / 10]), h = R(3, 8), side = h + R(1, 3, [b - h]), dx = R(30, 70);
const res = r6(b * h);
return this._h5_q({
title: 'Aire d\'un parallélogramme',
statement: `Sur la figure (qui n'est pas en vraie grandeur), $ABCD$ est un parallélogramme avec $AB = ${N(b)}$ m, $BC = ${side}$ m et $DH = ${h}$ m.\n**Quelle est l'aire de $ABCD$, en m² ?**\n${this._h5_paraFig(dx, { base: `${A(b)} m`, h: `${h} m`, side: `${side} m` }).replace('<svg ', `<svg role="img" aria-label="Parallélogramme ABCD, côté [AB] en bas : ${A(b)} m. En pointillés, la hauteur [DH], perpendiculaire à [AB], avec H sur [AB] : ${h} m. Côté [BC] : ${side} m." `)}`,
answer: A(res),
hint1: 'L\'aire d\'un parallélogramme est le produit d\'une base par la hauteur qui lui est relative (perpendiculaire).',
hint2: `$[DH]$ est la hauteur relative à la base $[AB]$ : calcule $${N(b)} \\times ${h}$.`,
solution: `$\\mathcal{A} = AB \\times DH = ${N(b)} \\times ${h} = ${N(res)}$.\n**Conclusion** : l'aire est $${N(res)}$ m² (et non $${N(b)} \\times ${side}$ : $BC$ n'est pas une hauteur).`,
_v: { k: '5G7.prod', a: b, b: h }
});
}
if (fam === 'aire_mixte') {
const shape = this.randChoice(['rect', 'tri', 'para']), bM = this.randChoice([R(12, 48) / 10, R(2, 5)]), hCm = 5 * R(8, 30);
const enM = Math.random() < 0.5, bCm = r6(bM * 100), aCm = r6(bCm * hCm / (shape === 'tri' ? 2 : 1)), res = enM ? r6(aCm / 10000) : aCm;
const nom = { rect: 'Un rectangle', tri: 'Un triangle', para: 'Un parallélogramme' }[shape];
const dims = shape === 'rect' ? `mesure $${N(bM)}$ m de longueur et $${hCm}$ cm de largeur` : `a une base de $${N(bM)}$ m et une hauteur relative à cette base de $${hCm}$ cm`;
const calc = shape === 'tri' ? `\\dfrac{${N(bCm)} \\times ${hCm}}{2}` : `${N(bCm)} \\times ${hCm}`;
return this._h5_q({
title: 'Aire avec des unités différentes',
statement: `${nom} ${dims}.\n**Quelle est son aire, en ${enM ? 'm²' : 'cm²'} ?**`,
answer: A(res),
hint1: 'Les deux longueurs ne sont pas dans la même unité : convertis-les d\'abord dans la même unité de longueur.',
hint2: `$${N(bM)}$ m $= ${N(bCm)}$ cm : calcule l'aire en cm²${enM ? ', puis convertis en m² (deux rangs dans le tableau)' : ''}.`,
solution: `**Étape 1** : $${N(bM)}\\text{ m} = ${N(bCm)}\\text{ cm}$.\n**Étape 2** : $\\mathcal{A} = ${calc} = ${N(aCm)}\\text{ cm}^2$.${enM ? `\n**Étape 3** : $1\\text{ m}^2 = 10\\,000\\text{ cm}^2$, donc $${N(aCm)}\\text{ cm}^2 = ${N(res)}\\text{ m}^2$.` : ''}\n**Conclusion** : l'aire est $${N(res)}$ ${enM ? 'm²' : 'cm²'}.`,
_v: { k: '5G7.mixte', shape, bM, hCm, enM }
});
}
if (fam === 'composee' || fam === 'comp_maison' || fam === 'comp_trou') {
const ty = fam === 'comp_maison' ? 'maison' : fam === 'comp_trou' ? 'trou' : this.randChoice(['maison', 'trou']), L = R(6, 14), l = R(4, ty === 'maison' ? Math.min(7, L - 1) : L - 1);
if (ty === 'maison') {
const h = R(2, 6), res = r6(L * l + L * h / 2);
const W = 200, H = 120 * l / L, T = 120 * h / L, x0 = 70, y0 = 30 + T;
let s = `<polygon points="${x0},${y0} ${x0 + W},${y0} ${x0 + W},${y0 + H} ${x0},${y0 + H}" fill="rgba(14,116,144,0.1)" stroke="#0e7490" stroke-width="1.8"/>`;
s += `<polygon points="${x0},${y0} ${x0 + W / 2},${y0 - T} ${x0 + W},${y0}" fill="rgba(234,88,12,0.12)" stroke="#c2410c" stroke-width="1.8"/>`;
s += this._h5_ln(x0 + W / 2, y0 - T, x0 + W / 2, y0, { dash: '5 3', stroke: '#dc2626', w: 1.4 });
s += this._h5_tx(x0 + W / 2, y0 + H + 16, `${L} m`, { fill: '#0e7490' }) + this._h5_tx(x0 + W + 8, y0 + H / 2 + 4, `${l} m`, { anchor: 'start', fill: '#0e7490' }) + this._h5_tx(x0 + W / 2 + 6, y0 - T / 2 + 4, `${h} m`, { anchor: 'start', fill: '#dc2626' });
return this._h5_q({
title: 'Aire d\'une figure composée (pignon de maison)',
statement: `La façade d'une maison est formée d'un rectangle de $${L}$ m sur $${l}$ m, surmonté d'un triangle de même base et de hauteur $${h}$ m (figure qui n'est pas en vraie grandeur).\n**Quelle est l'aire de cette façade, en m² ?**\n${this._h5_svg(340, Math.round(y0 + H + 26), s).replace('<svg ', `<svg role="img" aria-label="Rectangle de ${L} m sur ${l} m, surmonté d'un triangle de même base. La hauteur du triangle, en pointillés, mesure ${h} m." `)}`,
answer: A(res),
hint1: 'Découpe la façade en deux figures simples dont tu connais l\'aire, puis additionne.',
hint2: `Le rectangle a pour aire $${L} \\times ${l}$ ; le triangle a pour base $${L}$ m et pour hauteur $${h}$ m.`,
solution: `**Étape 1** : rectangle : $${L} \\times ${l} = ${L * l}\\text{ m}^2$.\n**Étape 2** : triangle : $\\dfrac{${L} \\times ${h}}{2} = ${N(L * h / 2)}\\text{ m}^2$.\n**Étape 3** : $${L * l} + ${N(L * h / 2)} = ${N(res)}$.\n**Conclusion** : la façade a une aire de $${N(res)}$ m².`,
_v: { k: '5G7.comp', ty, L, l, h }
});
}
const c = R(1, l - 2, [4]), res = L * l - c * c;
const W = 200, H = 200 * l / L, cs = 200 * c / L, x0 = 70, y0 = 20;
let s = `<rect x="${x0}" y="${y0}" width="${W}" height="${H.toFixed(1)}" fill="rgba(14,116,144,0.1)" stroke="#0e7490" stroke-width="1.8"/>`;
s += `<rect x="${(x0 + W / 2 - cs / 2).toFixed(1)}" y="${(y0 + H / 2 - cs / 2).toFixed(1)}" width="${cs.toFixed(1)}" height="${cs.toFixed(1)}" fill="var(--bg-surface, #ffffff)" stroke="#c2410c" stroke-width="1.6"/>`;
s += this._h5_tx(x0 + W / 2, y0 + H + 16, `${L} m`, { fill: '#0e7490' }) + this._h5_tx(x0 + W + 8, y0 + H / 2 + 4, `${l} m`, { anchor: 'start', fill: '#0e7490' }) + this._h5_tx(x0 + W / 2, y0 + H / 2 - cs / 2 - 6, `${c} m`, { fill: '#c2410c' });
return this._h5_q({
title: 'Aire d\'une figure composée (partie retirée)',
statement: `Une pelouse rectangulaire de $${L}$ m sur $${l}$ m entoure un bassin carré de $${c}$ m de côté (figure qui n'est pas en vraie grandeur).\n**Quelle est l'aire de la pelouse, en m² ?**\n${this._h5_svg(340, Math.round(y0 + H + 26), s).replace('<svg ', `<svg role="img" aria-label="Rectangle de ${L} m sur ${l} m. Au centre, un carré vide de ${c} m de côté." `)}`,
answer: String(res),
hint1: 'Calcule l\'aire du grand rectangle, puis enlève celle du bassin.',
hint2: `Le grand rectangle a pour aire $${L} \\times ${l}$ et le bassin $${c} \\times ${c}$.`,
solution: `**Étape 1** : grand rectangle : $${L} \\times ${l} = ${L * l}\\text{ m}^2$.\n**Étape 2** : bassin : $${c} \\times ${c} = ${c * c}\\text{ m}^2$.\n**Étape 3** : $${L * l} - ${c * c} = ${res}$.\n**Conclusion** : la pelouse a une aire de $${res}$ m².`,
_v: { k: '5G7.comp', ty, L, l, c }
});
}
if (fam === 'disque_arr') {
const rayon = Math.random() < 0.5, r = R(3, 15), d = 2 * r, res = Math.round(Math.PI * r * r * 10) / 10;
return this._h5_q({
title: 'Aire d\'un disque (valeur arrondie)',
statement: rayon ? `Calculer l'aire d'un disque de rayon $${r}$ cm.\n**Donner le résultat en cm², arrondi au dixième.**` : `Calculer l'aire d'un disque de diamètre $${d}$ cm.\n**Donner le résultat en cm², arrondi au dixième.**`,
answer: A(res),
hint1: rayon ? 'L\'aire d\'un disque se calcule avec le carré du rayon et le nombre $\\pi$ (touche de la calculatrice).' : 'Attention : la formule de l\'aire utilise le rayon, pas le diamètre.',
hint2: rayon ? `Calcule $\\pi \\times ${r} \\times ${r}$ à la calculatrice, puis arrondis au dixième.` : `Le rayon est la moitié du diamètre : $R = ${d} \\div 2$. Calcule ensuite $\\pi \\times R \\times R$.`,
solution: `${rayon ? '' : `**Étape 1** : $R = ${d} \\div 2 = ${r}$ cm.\n`}**Étape ${rayon ? 1 : 2}** : $\\mathcal{A} = \\pi \\times ${r}^2 = ${r * r}\\pi \\approx ${N(r6(Math.PI * r * r).toFixed(3))}$.\n**Conclusion** : l'aire est d'environ $${N(res)}$ cm².`,
_v: { k: '5G7.disque', r }
});
}
if (fam === 'comparer') {
const base = this.shuffle([R(20, 45) * 100, R(46, 70) * 100, R(71, 95) * 100, R(3, 19) * 100]);
const forms = this.shuffle([[3, false], [4, true], [5, true], [2, false]]);
const parts = base.map((m2, i) => {
const [u, ha] = forms[i], x = r6(m2 / Math.pow(100, u - 3));
return { x, u, ha, txt: `$${N(x)}${this._h5_u5G7(u, ha)}$` };
});
const L = ['Nord', 'Sud', 'Est', 'Ouest'], best = base.indexOf(Math.max(...base));
return this._h5_mcq({
title: 'Comparer des aires exprimées dans des unités différentes',
statement: `Quatre terrains ont pour aires :\n${parts.map((p, i) => `• terrain ${L[i]} : ${p.txt}`).join('\n')}\n**Quel terrain a la plus grande aire ?**`,
hint1: 'On ne peut comparer des aires que dans la même unité : convertis-les toutes, par exemple en m².',
hint2: 'Rappels : $1\\text{ dm}^2 = 0{,}01\\text{ m}^2$, $1$ are $= 100\\text{ m}^2$ et $1$ hectare $= 100$ ares.',
solution: `On convertit tout en m² :\n${parts.map((p, i) => `• terrain ${L[i]} : ${p.txt} $= ${N(base[i])}\\text{ m}^2$`).join('\n')}\n**Conclusion** : le terrain ${L[best]} a la plus grande aire.`,
_v: { k: '5G7.cmp', parts: parts.map(p => [p.x, p.u]) }
}, `Le terrain ${L[best]}`, L.filter((x, i) => i !== best).map(x => `Le terrain ${x}`));
}
if (fam === 'terrain') {
const L = 10 * R(12, 48), l = 10 * R(5, Math.min(25, L / 10 - 1)), m2 = L * l, ha = r6(m2 / 10000);
return this._h5_q({
title: 'Défi : la surface d\'un champ en hectares',
statement: `Un agriculteur cultive un champ rectangulaire de $${L}$ m de long et $${l}$ m de large.\n**Quelle est l'aire de ce champ, en hectares ?**`,
answer: A(ha),
hint1: 'Calcule d\'abord l\'aire en m², puis convertis : un hectare est un carré de $100$ m de côté.',
hint2: `L'aire en m² est $${L} \\times ${l}$ ; un hectare vaut $100 \\times 100$ m².`,
solution: `**Étape 1** : $\\mathcal{A} = ${L} \\times ${l} = ${N(m2)}\\text{ m}^2$.\n**Étape 2** : $1\\text{ ha} = 10\\,000\\text{ m}^2$, donc $${N(m2)}\\text{ m}^2 = ${N(ha)}\\text{ ha}$.\n**Conclusion** : le champ mesure $${N(ha)}$ hectare${ha >= 2 ? 's' : ''}.`,
_v: { k: '5G7.ha', L, l }
});
}
if (fam === 'peinture') {
const L = R(6, 14), H = this.randChoice([2.5, 3]), fa = this.randChoice([1, 1.2, 1.5]), fb = this.randChoice([1, 1.2]), pot = this.randChoice([5, 6, 8, 10]);
const mur = r6(L * H), fen = r6(fa * fb), surf = r6(mur - fen);
if (surf <= pot || Number.isInteger(r6(surf / pot))) return this._h5_gen5G7(t, fam);
const nb = Math.ceil(surf / pot);
return this._h5_q({
title: 'Défi : peindre un mur',
statement: `Un mur mesure $${L}$ m de long et $${N(H)}$ m de haut. Il est percé d'une fenêtre de $${N(fa)}$ m sur $${N(fb)}$ m, qui ne sera pas peinte. Un pot de peinture permet de couvrir $${pot}$ m².\n**Combien de pots faut-il acheter au minimum pour une couche ?**`,
answer: String(nb),
hint1: 'Calcule l\'aire à peindre (le mur moins la fenêtre), puis cherche combien de pots couvrent au moins cette aire.',
hint2: `Aire du mur : $${L} \\times ${N(H)}$ ; aire de la fenêtre : $${N(fa)} \\times ${N(fb)}$. On ne peut acheter qu'un nombre entier de pots.`,
solution: `**Étape 1** : mur : $${L} \\times ${N(H)} = ${N(mur)}\\text{ m}^2$ ; fenêtre : $${N(fa)} \\times ${N(fb)} = ${N(fen)}\\text{ m}^2$.\n**Étape 2** : aire à peindre : $${N(mur)} - ${N(fen)} = ${N(surf)}\\text{ m}^2$.\n**Étape 3** : $${N(surf)} \\div ${pot} ${r6(surf / pot) === r6((surf / pot).toFixed(2)) ? '=' : '\\approx'} ${N(r6((surf / pot).toFixed(2)))}$ ; ${nb - 1} pot${nb - 1 > 1 ? 's' : ''} ne suffi${nb - 1 > 1 ? 'sent' : 't'} pas, il faut arrondir à l'entier supérieur.\n**Conclusion** : il faut acheter $${nb}$ pots.`,
_v: { k: '5G7.peint', L, H, fa, fb, pot }
});
}
if (fam === 'carre_disque') {
const c = R(6, 16), d = 2 * R(1, Math.floor((c - 2) / 2), [2]), r = d / 2, res = Math.round((c * c - Math.PI * r * r) * 10) / 10;
const W = 150, x0 = 95, y0 = 15, rr = W * r / c;
let s = `<rect x="${x0}" y="${y0}" width="${W}" height="${W}" fill="rgba(14,116,144,0.1)" stroke="#0e7490" stroke-width="1.8"/>`;
s += `<circle cx="${x0 + W / 2}" cy="${y0 + W / 2}" r="${rr.toFixed(1)}" fill="var(--bg-surface, #ffffff)" stroke="#c2410c" stroke-width="1.6"/>`;
s += this._h5_ln(x0 + W / 2 - rr, y0 + W / 2, x0 + W / 2 + rr, y0 + W / 2, { stroke: '#c2410c', w: 1.2 });
s += this._h5_tx(x0 + W / 2, y0 + W / 2 - (rr < 24 ? rr : 0) - 6, `${d} cm`, { fill: '#c2410c', size: 11 }) + this._h5_tx(x0 + W / 2, y0 + W + 16, `${c} cm`, { fill: '#0e7490' });
return this._h5_q({
title: 'Aire d\'une figure composée (carré percé)',
statement: `Une plaque carrée de $${c}$ cm de côté est percée en son centre d'un trou rond de $${d}$ cm de diamètre (figure qui n'est pas en vraie grandeur).\n**Quelle est l'aire de la plaque, en cm², arrondie au dixième ?**\n${this._h5_svg(340, y0 + W + 26, s).replace('<svg ', `<svg role="img" aria-label="Carré de ${c} cm de côté, avec un trou rond au centre. Le diamètre du trou mesure ${d} cm." `)}`,
answer: A(res),
hint1: 'Calcule l\'aire du carré, puis enlève celle du disque. N\'arrondis qu\'à la fin.',
hint2: `Le carré a pour aire $${c} \\times ${c}$ ; le trou a pour rayon $${d} \\div 2$ cm.`,
solution: `**Étape 1** : carré : $${c} \\times ${c} = ${c * c}\\text{ cm}^2$.\n**Étape 2** : rayon du trou : $${d} \\div 2 = ${r}$ cm ; disque : $\\pi \\times ${r}^2 = ${r > 1 ? r * r : ''}\\pi \\approx ${N(r6((Math.PI * r * r).toFixed(3)))}\\text{ cm}^2$.\n**Étape 3** : $${c * c} - ${N(r6((Math.PI * r * r).toFixed(3)))} \\approx ${N(res)}$.\n**Conclusion** : la plaque a une aire d'environ $${N(res)}$ cm².`,
_v: { k: '5G7.cd', c, d }
});
}
if (fam === 'tri_retire') {
const L = R(6, 14), l = R(4, L - 1), a = R(2, L - 2), b = R(2, l - 1), res = r6(L * l - a * b / 2);
const W = 200, H = 200 * l / L, x0 = 70, y0 = 15, ax = W * a / L, by = H * b / l;
let s = `<polygon points="${x0},${y0} ${(x0 + W - ax).toFixed(1)},${y0} ${x0 + W},${(y0 + by).toFixed(1)} ${x0 + W},${(y0 + H).toFixed(1)} ${x0},${(y0 + H).toFixed(1)}" fill="rgba(14,116,144,0.1)" stroke="#0e7490" stroke-width="1.8"/>`;
s += `<polygon points="${(x0 + W - ax).toFixed(1)},${y0} ${x0 + W},${y0} ${x0 + W},${(y0 + by).toFixed(1)}" fill="none" stroke="#c2410c" stroke-width="1.2" stroke-dasharray="4 3"/>`;
s += this._h5_tx(x0 + W / 2, y0 + H + 16, `${L} m`, { fill: '#0e7490' }) + this._h5_tx(x0 - 6, y0 + H / 2 + 4, `${l} m`, { anchor: 'end', fill: '#0e7490' });
s += this._h5_tx(x0 + W - ax / 2, y0 - 4, `${a} m`, { fill: '#c2410c', size: 11 }) + this._h5_tx(x0 + W + 6, y0 + by / 2 + 4, `${b} m`, { anchor: 'start', fill: '#c2410c', size: 11 });
return this._h5_q({
title: 'Aire d\'une figure composée (coin retiré)',
statement: `Un jardin a la forme d'un rectangle de $${L}$ m sur $${l}$ m dont on a retiré un coin : un triangle rectangle dont les côtés de l'angle droit mesurent $${a}$ m et $${b}$ m (en pointillés sur la figure, qui n'est pas en vraie grandeur).\n**Quelle est l'aire du jardin, en m² ?**\n${this._h5_svg(340, Math.round(y0 + H + 26), s).replace('<svg ', `<svg role="img" aria-label="Rectangle de ${L} m sur ${l} m. Le coin en haut à droite est retiré : c'est un triangle rectangle, en pointillés, dont les côtés de l'angle droit mesurent ${a} m et ${b} m." `)}`,
answer: A(res),
hint1: 'Calcule l\'aire du rectangle entier, puis enlève celle du triangle retiré.',
hint2: `Le rectangle a pour aire $${L} \\times ${l}$ ; dans le triangle rectangle, les côtés de l'angle droit servent de base et de hauteur.`,
solution: `**Étape 1** : rectangle : $${L} \\times ${l} = ${L * l}\\text{ m}^2$.\n**Étape 2** : triangle : $\\dfrac{${a} \\times ${b}}{2} = ${N(a * b / 2)}\\text{ m}^2$.\n**Étape 3** : $${L * l} - ${N(a * b / 2)} = ${N(res)}$.\n**Conclusion** : le jardin a une aire de $${N(res)}$ m².`,
_v: { k: '5G7.tr', L, l, a, b }
});
}
if (fam === 'demi_disque') {
const l = 2 * R(3, 6), L = R(l + 2, 20), r = l / 2, res = Math.round((L * l + Math.PI * r * r / 2) * 10) / 10;
const W = 180, H = 180 * l / L, x0 = 40, y0 = 20, rr = H / 2;
let s = `<path d="M ${x0 + W} ${y0} A ${rr.toFixed(1)} ${rr.toFixed(1)} 0 0 1 ${x0 + W} ${(y0 + H).toFixed(1)}" fill="rgba(234,88,12,0.12)" stroke="#c2410c" stroke-width="1.8"/>`;
s += `<rect x="${x0}" y="${y0}" width="${W}" height="${H.toFixed(1)}" fill="rgba(14,116,144,0.1)" stroke="#0e7490" stroke-width="1.8"/>`;
s += this._h5_tx(x0 + W / 2, y0 + H + 16, `${L} m`, { fill: '#0e7490' }) + this._h5_tx(x0 - 6, y0 + H / 2 + 4, `${l} m`, { anchor: 'end', fill: '#0e7490' });
return this._h5_q({
title: 'Aire d\'une figure composée (bassin arrondi)',
statement: `Un bassin est formé d'un rectangle de $${L}$ m sur $${l}$ m, prolongé par un demi-disque de diamètre $${l}$ m (figure qui n'est pas en vraie grandeur).\n**Quelle est l'aire du bassin, en m², arrondie au dixième ?**\n${this._h5_svg(300, Math.round(y0 + H + 26), s).replace('<svg ', `<svg role="img" aria-label="Rectangle de ${L} m sur ${l} m. À droite, un demi-disque est accolé au côté de ${l} m." `)}`,
answer: A(res),
hint1: 'Additionne l\'aire du rectangle et celle du demi-disque, qui est la moitié de l\'aire d\'un disque. N\'arrondis qu\'à la fin.',
hint2: `Le rayon du demi-disque est $${l} \\div 2$ m ; son aire vaut $\\dfrac{\\pi \\times R^2}{2}$.`,
solution: `**Étape 1** : rectangle : $${L} \\times ${l} = ${L * l}\\text{ m}^2$.\n**Étape 2** : rayon $R = ${l} \\div 2 = ${r}$ m ; demi-disque : $\\dfrac{\\pi \\times ${r}^2}{2} = ${N(r * r / 2)}\\pi \\approx ${N(r6((Math.PI * r * r / 2).toFixed(3)))}\\text{ m}^2$.\n**Étape 3** : $${L * l} + ${N(r6((Math.PI * r * r / 2).toFixed(3)))} \\approx ${N(res)}$.\n**Conclusion** : le bassin a une aire d'environ $${N(res)}$ m².`,
_v: { k: '5G7.demi', L, l }
});
}
const L = 5 * R(4, 16), l = 5 * R(2, Math.min(10, L / 5 - 1)), dose = this.randChoice([2, 3, 4, 5]), ares = r6(L * l / 100), kg = r6(ares * dose);
return this._h5_q({
title: 'Défi : de l\'engrais à l\'are',
statement: `Pour entretenir une pelouse, on répand $${dose}$ kg d'engrais par are. La pelouse est un rectangle de $${L}$ m sur $${l}$ m.\n**Quelle masse d'engrais faut-il, en kg ?**`,
answer: A(kg),
hint1: 'Calcule l\'aire de la pelouse en m², convertis-la en ares, puis utilise la dose par are.',
hint2: `L'aire est $${L} \\times ${l}$ m², et un are vaut $100$ m².`,
solution: `**Étape 1** : $\\mathcal{A} = ${L} \\times ${l} = ${N(L * l)}\\text{ m}^2$.\n**Étape 2** : $1\\text{ a} = 100\\text{ m}^2$, donc $${N(L * l)}\\text{ m}^2 = ${N(ares)}\\text{ a}$.\n**Étape 3** : $${N(ares)} \\times ${dose} = ${N(kg)}$.\n**Conclusion** : il faut $${N(kg)}$ kg d'engrais.`,
_v: { k: '5G7.engrais', L, l, dose }
});
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const txt = (x) => G.formatDecimal(x, { text: true });
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_5G7() {
const b = rnd(5, 12), h = rnd(2, 6), c = h + rnd(1, 3, [b - h]), S = b * h, k = rnd(1, 3);
if (Math.random() < 0.5) {
const H = k === 1 ? c : h, X = k === 1 ? b * c : k === 2 ? S / 2 : S + b;
return {
type: 'relations', sujet: 'aire d\'un parallélogramme', intro: `Un parallélogramme a un côté de $${b}$ cm, un autre de $${c}$ cm, et la hauteur relative au côté de $${b}$ cm mesure $${h}$ cm. ${nom()} calcule son aire.`, fausse: k,
lignes: [{ t: `Je choisis la base : $${b}$ cm. La hauteur correspondante mesure $${H}$ cm.`, c: `${H} = ${h}` },
{ t: k === 2 ? `L'aire se calcule ainsi : $\\mathcal{A} = \\dfrac{${b} \\times ${H}}{2}$.` : `L'aire se calcule ainsi : $\\mathcal{A} = ${b} \\times ${H}$.`, c: k === 2 ? `${b}*${H}/2 = ${S}` : `${b}*${H} = ${S}` },
{ t: `$\\mathcal{A} = ${dec(X)}$ cm²`, c: `${X} = ${S}` }],
pourquoi: ['Le côté oblique n\'est pas une hauteur : la hauteur est **perpendiculaire** à la base.', 'La division par $2$ est pour un triangle. Un parallélogramme se transforme en **rectangle** : on multiplie la base par la hauteur.', `Le calcul est bien choisi, mais mal effectué : $${b} \\times ${h} = ${S}$.`][k - 1],
correction: `$\\mathcal{A} = ${b} \\times ${h} = ${S}$ cm².`,
demande: 'Quelle est l\'aire, en cm² ?', reponse: S, cible: `${b}*${h}`,
indice: 'Vérifie chaque ligne séparément : le choix de la hauteur, la formule, puis le calcul.', indice2: 'La hauteur est perpendiculaire à la base. Découpe et recolle un triangle : quel rectangle obtiens-tu ?'
};
}
const X = k === 1 ? 2 * (b + h) : S, Y = k === 2 ? X / 10 : k === 3 ? X * 100 : X / 100;
if (X === S && k === 1) return this.erreur_5G7();
return {
type: 'relations', sujet: 'convertir une aire', intro: `Un rectangle mesure $${b}$ cm sur $${h}$ cm. ${nom()} donne son aire en dm².`, fausse: k,
lignes: [k === 1 ? { t: `$2 \\times (${b} + ${h}) = ${X}$ : l'aire est $${X}$ cm².`, c: `${X} = ${S}` } : { t: `$${b} \\times ${h} = ${S}$ : l'aire est $${S}$ cm².`, c: `${b}*${h} = ${S}` },
{ t: `$1$ dm $= 10$ cm, donc $1$ dm² $= ${k === 2 ? 10 : 100}$ cm².`, c: `${k === 2 ? 10 : 100} = 100` },
{ t: `Donc $${X}$ cm² $= ${Y < 1000 ? dec(Y) : String(Y).replace(/(\d{3})$/, '\\,$1')}$ dm².`, c: `${Y} = ${S / 100}` }],
pourquoi: ['C\'est le **périmètre** du rectangle. Son aire est le produit de ses deux dimensions.', 'Un carré de $1$ dm de côté contient $10 \\times 10 = 100$ carrés de $1$ cm de côté : $1$ dm² $= 100$ cm².', 'Le dm² est plus grand que le cm² : il en faut moins. On **divise** par $100$.'][k - 1],
correction: `$${b} \\times ${h} = ${S}$, et $${S}$ cm² $= ${dec(S / 100)}$ dm².`,
demande: 'Quelle est l\'aire, en dm² ?', reponse: txt(S / 100), cible: `${S}/100`,
indice: 'Vérifie chaque ligne séparément : le calcul de l\'aire, le lien entre les unités, puis la conversion.', indice2: 'Dessine un carré de $1$ dm de côté et quadrille-le en centimètres. Faut-il plus de dm² ou moins de dm² que de cm² ?'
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
const pl = G.atelier.pl;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const tableau = G.atelier.tableau;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const polygone = G.atelierFigures.polygone;
const cercle = G.atelierFigures.cercle;
const ligne = G.atelierFigures.ligne;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const cote = G.atelierFigures.cote;
const droit = G.atelierFigures.droit;
const point = G.atelierFigures.point;
const BLEU = { fond: C.bleu, f: 0.22, w: 2 }, ROUGE = { c: C.rouge, w: 2.2 };
const trait = (A, B, o) => L(A[0], A[1], B[0], B[1], o), suite = (n) => [...Array(n).keys()];
const arr = (x, n = 1) => Math.round((x + 1e-9) * 10 ** n) / 10 ** n, net = (x) => +x.toFixed(8);
const differents = (...l) => new Set(l.map((x) => net(x))).size === l.length;
const lignes = (l, h, u) => suite(l + 1).map((k) => L(k * u, 0, k * u, h * u, { c: C.gris, w: 1 })).join('') + suite(h + 1).map((k) => L(0, k * u, l * u, k * u, { c: C.gris, w: 1 })).join('');
const RANG = { mm: 0, cm: 1, dm: 2, m: 3, dam: 4, a: 4, hm: 5, ha: 5, km: 6 };
const conv = (x, u, v) => net(x * 100 ** (RANG[u] - RANG[v]));
const U = (u) => (u === 'a' || u === 'ha' ? u : `${u}²`);
const oblique = (forme, b, h, d, t, miroir) => {
const u = Math.min(210 / (b + (forme === 'para' ? d : Math.max(0, d - b))), 120 / h), m = (P) => (miroir ? P.map(([x, y]) => [-x, y]) : P);
const [A, B, E, H, D] = m([[0, h * u], [b * u, h * u], [d * u, 0], [d * u, h * u], [(b + d) * u, 0]]), P = forme === 'para' ? [A, B, D, E] : [A, B, E], dedans = [(A[0] + B[0] + E[0]) / 3, h * u / 2], gauche = miroir !== (forme !== 'para' && d < b && 2 * d > b);
return polygone(P, BLEU) + (d > b ? trait(B, H, { c: C.gris, w: 1.4, d: '5 4' }) : '') + trait(E, H, ROUGE) + droit(H, d > b ? A : B, E, { c: C.rouge }) + (t.h ? T(H[0] + (gauche ? -8 : 8), h * u * (forme === 'para' ? 0.32 : d < b ? 0.68 : 0.5) + 5, t.h, { a: gauche ? 'end' : 'start', c: C.rouge, h: 1 }) : '') + (t.b ? cote(A, B, t.b, dedans) : '') + (t.s ? cote(A, E, t.s, B) : '');
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_5G7(q, o) {
const st = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' '), N = o.nombres(st), [a, b, c, d] = N, k = (x, n = 6) => o.decimal(x, n), dix = (x) => k(arr(x));
const f = (x, m) => ({ a: x, m }), PI = Math.PI;
const TOUR = 'C\'est la longueur du tour : un périmètre. Pour l\'aire, on compte des carrés : on multiplie.', OBLIQUE = 'Tu as utilisé le côté oblique. Il n\'est pas perpendiculaire à la base : cherche la hauteur.';
const conversion = (x, u, v) => {
const r = RANG[u] - RANG[v], n = Math.abs(r), s = Math.sign(r);
return [
f(k(x * 10 ** r, 12), n === 1 ? 'Tu as utilisé $10$, comme pour des longueurs. Un carré de $10$ sur $10$ contient $100$ petits carrés : le facteur est $100$.' : n === 2 ? 'As-tu utilisé $10$ par rang, ou oublié un rang ? Pour des aires, chaque rang compte pour $100$.' : 'As-tu utilisé $10$ par rang ? Pour des aires, chaque rang compte pour $100$.'),
f(k(x * 100 ** -r, 12), 'Tu as inversé multiplier et diviser. Avec une unité plus petite, il faut davantage de carrés pour couvrir la même surface.'),
...(n > 2 ? [f(k(x * 100 ** (s * (n - 1)), 12), 'Il manque un rang. Écris toutes les unités, dans l\'ordre, entre celle de départ et celle d\'arrivée.')] : []),
f(k(x * 100 ** (s * (n + 1)), 12), 'Tu as compté un rang de trop. Écris toutes les unités, dans l\'ordre, entre celle de départ et celle d\'arrivée.'),
f(k(x, 12), 'Le nombre n\'a pas changé, mais l\'unité change. Combien de petits carrés faut-il pour remplir le grand ?')
];
};
const val = (v) => parseFloat(String(v).replace(/\s/g, '').replace(',', '.')), juste = val(q.answer), vus = [], liste = () => { switch (q.title) {
case 'Aire d\'un rectangle':
return [f(k(2 * (a + b)), TOUR), f(k(a + b), 'Tu as additionné les deux dimensions. Pour compter les carrés, on multiplie la longueur par la largeur.'), f(k(a * b / 2), 'Tu as divisé par $2$ : c\'est pour un triangle. Un rectangle garde tous ses carrés.')];
case 'Aire d\'un carré':
return [f(k(4 * a), TOUR), f(k(2 * a), 'Tu as doublé le côté. L\'aire est le côté multiplié par lui-même.')];
case 'Aire d\'un triangle':
return [f(k(a * b), 'C\'est l\'aire du parallélogramme de même base et de même hauteur. Le triangle n\'en occupe que la moitié.'),
...(/AH/.test(st) && c !== b ? [f([k(a * c / 2), k(a * c)], OBLIQUE)] : []), f([k(a + b), k((a + b) / 2)], 'Tu as additionné la base et la hauteur. Pour une aire, on les multiplie.'), ...(/AH/.test(st) ? [f(k(a + b + c), 'Tu as additionné toutes les longueurs. Une aire se calcule avec une base et sa hauteur.')] : [])];
case 'Aire d\'un disque (valeur arrondie)': {
const r = /diam/.test(st) ? a / 2 : a;
return [...(r === a ? [f(dix(PI * a * a / 4), 'As-tu divisé le nombre donné par $2$ ? Relis l\'énoncé : est-ce le rayon ou le diamètre ?')] : [f(dix(PI * a * a), 'Tu as utilisé le diamètre dans la formule. Commence par le diviser par $2$ pour obtenir le rayon.')]),
f(dix(2 * PI * r), 'C\'est la longueur du cercle. Pour l\'aire, le rayon est multiplié par lui-même : $R^2 = R \\times R$.'), f(k(r * r), 'Tu as calculé $R \\times R$ : c\'est l\'aire d\'un carré. Il manque la multiplication par $\\pi$.'), f(dix(PI * r), 'Tu as multiplié $\\pi$ par le rayon une seule fois. Dans la formule, le rayon est au carré.'), f([dix(3 * r * r), dix(3.1 * r * r)], 'Ta valeur de $\\pi$ n\'est pas assez précise. Utilise la touche $\\pi$ de la calculatrice.')];
}
case 'Aire d\'un parallélogramme':
return [f(k(a * b), OBLIQUE), f(k(a * c / 2), 'Tu as divisé par $2$ : c\'est pour un triangle. Un parallélogramme se découpe et se recolle en un rectangle.'), f(k(2 * (a + b)), TOUR), ...(a === c ? [] : [f(k(b * c), 'Tu as associé la hauteur au mauvais côté. À quel côté le segment $[DH]$ est-il perpendiculaire ?')])];
case 'Aire d\'une figure composée (pignon de maison)': case 'Aire d\'une figure composée':
return [f(k(a * b + a * c), 'Tu as oublié de diviser par $2$ l\'aire du triangle.'), f(k(a * b), 'C\'est l\'aire du rectangle seul. Il reste une partie à ajouter.'), f(k(a * c / 2), 'C\'est l\'aire du triangle seul. Il reste une partie à ajouter.'), f(k(a * b - a * c / 2), b === 2 * c ? 'As-tu soustrait le triangle, ou divisé toute l\'aire par $2$ ? Le triangle est ajouté, et lui seul se calcule avec une division par $2$.' : 'Tu as soustrait le triangle. Est-il retiré ou ajouté au rectangle ?'), ...(b === 2 * c ? [] : [f(k(a * (b + c) / 2), 'Tu as tout divisé par $2$. Seul le triangle est concerné par cette division.')])];
case 'Aire d\'une figure composée (partie retirée)':
return [f(k(a * b), 'C\'est l\'aire du grand rectangle. Le bassin n\'est pas recouvert de pelouse : que faut-il faire ?'), f(k(a * b + c * c), 'Tu as ajouté le bassin. Il est à l\'intérieur du rectangle, et ce n\'est pas de la pelouse.'), ...(c === 2 ? [] : [f(k(a * b - 4 * c), 'Pour le bassin, tu as enlevé son périmètre. On enlève son aire.')]), ...(c === 1 ? [] : [f(k(a * b - c), 'Tu as enlevé une longueur à une aire. Calcule d\'abord l\'aire du bassin.')])];
case 'Aire d\'une figure composée (bassin arrondi)': {
const r = b / 2, S = a * b;
return [f(dix(S + PI * r * r), 'Tu as ajouté un disque entier. Regarde la figure : quelle part du disque voit-on ?'), f(dix(S + PI * b * b / 2), 'Tu as pris le diamètre à la place du rayon. Divise-le d\'abord par $2$.'), f(dix(S + PI * b * b), 'Tu as pris le diamètre à la place du rayon, et un disque entier. Regarde bien la partie arrondie.'), f(dix(S - PI * r * r / 2), 'Tu as soustrait la partie arrondie. Est-elle retirée ou ajoutée au rectangle ?'), f(k(S), 'C\'est l\'aire du rectangle seul. Il reste la partie arrondie.'), f(dix(S + PI * r), 'Pour la partie arrondie, tu as calculé une longueur. On demande une aire : le rayon est au carré.')];
}
case 'Aire d\'une figure composée (carré percé)': {
const r = b / 2, S = a * a;
return [f(dix(S - PI * b * b), 'Tu as pris le diamètre du trou à la place du rayon. Divise-le d\'abord par $2$.'), f(dix(S + PI * r * r), 'Tu as ajouté le trou. Il n\'y a plus de matière à cet endroit.'), f(k(S), 'C\'est l\'aire du carré sans le trou. Il reste à tenir compte du disque.'), f(dix(PI * r * r), 'C\'est l\'aire du trou. On demande ce qui reste de la plaque.'), f(dix(S - PI * b), 'Pour le trou, tu as calculé la longueur du cercle. On enlève une aire.')];
}
case 'Aire d\'une figure composée (coin retiré)':
return [f(k(a * b - c * d), 'Tu as enlevé un rectangle entier. Le coin retiré est un triangle : la moitié de ce rectangle.'), f(k(a * b), 'C\'est l\'aire du rectangle entier. Il reste à tenir compte du coin.'), f(k(a * b + c * d / 2), 'Tu as ajouté le coin. Il a été retiré du jardin.'), f(k(c * d / 2), 'C\'est l\'aire du coin retiré. On demande celle du jardin.')];
case 'Trouver l\'erreur : aire d\'un parallélogramme': case 'Trouver l\'erreur : convertir une aire':
return [f(['1', '2', '3'], 'Refais cette ligne toi-même, à partir des données et de la ligne qui la précède. Cherche la première ligne que tu n\'aurais pas écrite.')];
case 'Corriger l\'erreur : aire d\'un parallélogramme':
return [f(k(a * b), 'Tu as multiplié deux côtés. L\'un des deux n\'est pas perpendiculaire à l\'autre : cherche la hauteur.'), f(k(a * d / 2), 'Tu as divisé par $2$ : c\'est pour un triangle. Un parallélogramme devient un rectangle.'), f(k(a + d), 'Tu as additionné la base et la hauteur. Pour une aire, on multiplie.'), f(k(2 * (a + b)), TOUR), f((st.match(/mathcal\{A\} = (\d+(?:\{,\}\d+)?)\$ cm²/g) || []).slice(-1).map((x) => k(o.nombres(x)[0])), 'C\'est le résultat du travail proposé, qui contient une erreur. Refais chaque ligne, depuis la première.')].filter((x) => x.a.length);
case 'Corriger l\'erreur : convertir une aire':
return [f(k(a * b / 10), 'Tu as divisé par $10$, comme pour une longueur. Combien de carrés de $1$ cm de côté dans un carré de $1$ dm de côté ?'), f(k(a * b), 'C\'est l\'aire en cm². Il reste à la donner en dm².'), f(k(a * b * 100), 'Tu as multiplié par $100$. Le dm² est plus grand que le cm² : il en faut moins.'), f([k((a + b) / 100), k((a + b) / 50)], 'Tu as additionné les dimensions. L\'aire est leur produit.')];
case 'Convertir une aire (unités voisines)': case 'Convertir une aire (plusieurs rangs)': case 'Ares et hectares': case 'Convertir des m² en cm²': {
const m = st.match(/text\{ ([a-z]+)\}(?:\^2)? = \\ldots\s*\\text\{ ([a-z]+)\}/);
return m ? conversion(a, m[1], m[2]) : [];
}
case 'Aire avec des unités différentes': {
const t = /triangle/.test(st) ? 2 : 1, m2 = /en m²/.test(st), S = a * b / t, v = m2 ? S / 100 : S * 100;
return [f(k(S), m2 ? 'Vérifie tes conversions. Une longueur est en mètres, l\'autre en centimètres. Et du cm² au m², il y a deux rangs.' : 'Tu as calculé sans convertir : une longueur est en mètres, l\'autre en centimètres. Mets-les d\'abord dans la même unité.'), ...(t === 2 ? [f(k(2 * v), 'Tu as oublié de diviser par $2$ : c\'est un triangle.')] : [f(k(v / 2), 'Tu as divisé par $2$ : c\'est seulement pour un triangle.')]),
f(k(m2 ? S * 100 : S / 100), m2 ? 'C\'est l\'aire en cm². Il reste à la convertir en m².' : 'C\'est l\'aire en m². L\'énoncé la demande en cm².')];
}
case 'Choisir une unité d\'aire adaptée':
return [['mm²', 'Un carré de $1$ mm de côté a la taille d\'une pointe de crayon'], ['cm²', 'Un carré de $1$ cm de côté a la taille d\'un ongle'], ['\\(m²', 'Un carré de $1$ m de côté a la taille d\'une petite table'], ['ha', 'Un hectare est un peu plus grand qu\'un terrain de football'], ['km²', 'Un carré de $1$ km de côté couvre tout un quartier de ville']]
.map(([u, m]) => f(new RegExp(u + '\\)?'), `${m}. Combien en faudrait-il pour couvrir cette surface ?`));
case 'Comparer des aires exprimées dans des unités différentes':
return [...st.matchAll(/terrain (\S+) : \$([^$]*)\\text\{ ([a-z]+)\}/g)].map(([, n, x, u]) => { const v = o.nombres(x)[0]; return f(`Le terrain ${n}`, u === 'm' ? `Ce terrain mesure $${nb(v)}$ m². Convertis aussi les trois autres aires en m² avant de comparer.` : `Convertis cette aire en m² : tu trouves $${nb(conv(v, u, 'm'))}$ m². Un autre terrain fait mieux.`); });
case 'Défi : peindre un mur': {
const S = a * b - c * d, p = N[4], n = Math.ceil(S / p);
return [f(String(n - 1), 'Calcule l\'aire que ces pots permettent de couvrir. Suffit-elle pour tout le mur, sans la fenêtre ?'), f([k(S / p, 1), k(S / p, 2), k(S / p)], 'Le calcul est bon, mais on achète des pots entiers. Quel nombre de pots suffit ?'), f(k(S), 'C\'est l\'aire à peindre, en m². On demande un nombre de pots.'), ...(Math.ceil(a * b / p) === n ? [] : [f(String(Math.ceil(a * b / p)), 'As-tu enlevé la fenêtre ? Elle ne sera pas peinte.')])];
}
case 'Défi : la surface d\'un champ en hectares':
return [f(k(a * b), 'C\'est l\'aire en m². Il reste à la convertir en hectares.'), f(k(a * b / 100), 'C\'est l\'aire en ares. Un hectare est un carré de $100$ m de côté : combien de m² contient-il ?'), f(k(a * b / 1000), 'Tu as divisé par $1\\,000$. Un hectare est un carré de $100$ m de côté : calcule son aire en m².'), f([k(2 * (a + b)), k(2 * (a + b) / 10000)], TOUR)];
case 'Défi : de l\'engrais à l\'are': {
const S = b * c;
return [f(k(S * a), 'Tu as utilisé la dose pour chaque m². Elle est donnée pour un are : convertis d\'abord l\'aire.'), f(k(S / 100), 'C\'est l\'aire en ares. Il reste à utiliser la dose.'), f([k(S), k(S / 10)], 'As-tu converti l\'aire en ares, puis utilisé la dose ? Relis combien de m² contient un are.'), f(k(S * a / 10), 'As-tu divisé par dix pour convertir ? Un are est un carré de dix mètres de côté : compte ses m².'), f(k(S / 100 / a), 'Tu as divisé par la dose. Il faut cette masse pour chaque are : on multiplie.')];
}
case 'Défi : une table ronde':
return [f('1,13', 'C\'est l\'aire du plateau. La nappe dépasse : son rayon est plus grand.'), f('1,33', 'Tu as ajouté le dépassement au diamètre une seule fois. La nappe dépasse des deux côtés.'), f(['6,16', '5,31'], 'Tu as pris le diamètre à la place du rayon.'), f('4,4', 'C\'est la longueur du tour de la nappe. On demande son aire.')];
case 'L\'hectare':
return [f(/^\$?20\\/, 'Tu as divisé par $1\\,000$. Un hectare contient $100 \\times 100$ m².'), f(/^\$?0/, 'Tu as divisé par $100\\,000$. Un hectare contient $100 \\times 100$ m².'), f(/^\$?200/, 'C\'est le nombre d\'ares. Un hectare contient $100$ ares.')];
default: return [];
} };
return liste().map((x) => (x.a instanceof RegExp ? x : { ...x, a: [].concat(x.a).filter((v) => val(v) !== juste && !vus.includes(v) && vus.push(v)) })).filter((x) => x.a instanceof RegExp || x.a.length);
},
familles_5G7() {
return {
1: [
() => {
const [l, h] = cherche(() => [rnd(2, 5), rnd(1, 4)], ([x, y]) => x > y && x * y !== 10), [g, p] = pick([['dm', 'cm'], ['m', 'dm'], ['cm', 'mm']]), u = 52, i = rnd(0, l - 1), j = rnd(0, h - 1);
const fin = suite(9).map((k) => L((i + (k + 1) / 10) * u, j * u, (i + (k + 1) / 10) * u, (j + 1) * u, { c: C.orange, w: 0.8 }) + L(i * u, (j + (k + 1) / 10) * u, (i + 1) * u, (j + (k + 1) / 10) * u, { c: C.orange, w: 0.8 })).join('');
return exo({
title: 'Remplir un rectangle de petits carrés', skill: 'Comprendre le facteur 100 entre deux unités d\'aire',
statement: `Ce rectangle de $${l}$ ${g} sur $${h}$ ${g} est partagé en carrés de $1$ ${g} de côté. L'un d'eux, en orange, est rempli de carrés de $1$ ${p} de côté.` + fig(`Rectangle de ${l} ${g} sur ${h} ${g}, partagé en carrés de 1 ${g} de côté. L'un d'eux est partagé en petits carrés de 1 ${p} de côté.`, rect(0, 0, l * u, h * u, { fond: C.bleu, f: 0.15, w: 0 }) + rect(i * u, j * u, u, u, { fond: C.orange, f: 0.25, c: C.orange, w: 1.6 }) + fin + lignes(l, h, u) + rect(0, 0, l * u, h * u, { w: 2 }) + cote([0, h * u], [l * u, h * u], `${l} ${g}`, [0, 0]) + T(l * u + 8, h * u / 2 + 5, `${h} ${g}`, { a: 'start' })) + `Combien de carrés de $1$ ${p} de côté faut-il pour remplir **tout** le rectangle ?`,
answer: String(100 * l * h), hint1: `Combien de petits carrés y a-t-il dans le carré orange ? Compte ceux d'une ligne, puis les lignes.`, hint2: `Le carré orange contient $10 \\times 10$ petits carrés. Combien y a-t-il de carrés de $1$ ${g} de côté en tout ?`,
solution: `$1$ ${g} $= 10$ ${p} : un carré de $1$ ${g} de côté contient $10 \\times 10 = 100$ petits carrés.\n\nLe rectangle contient $${l} \\times ${h} = ${l * h}$ carrés de $1$ ${g} de côté.\n\n$${l * h} \\times 100 = ${nb(100 * l * h)}$ : il faut $${nb(100 * l * h)}$ petits carrés. Autrement dit, $${l * h}$ ${g}² $= ${nb(100 * l * h)}$ ${p}².`,
fautes: [{ a: l * h, m: `C'est le nombre de carrés de $1$ ${g} de côté. On demande les petits carrés, de $1$ ${p} de côté.` }, { a: 10 * l * h, m: 'As-tu compté $10$ petits carrés dans le carré orange ? Il y en a $10$ par ligne : combien de lignes ?' }, { a: 100, m: 'C\'est le nombre de petits carrés dans le carré orange. On veut remplir tout le rectangle.' }]
});
},
() => {
const v = pick(['tri', 'para', 'trirect', 'rayon', 'diam', 'tri', 'para']), [x, h, s] = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13]]), M = 'Cette longueur n\'est pas une hauteur : elle n\'est pas perpendiculaire à la base.';
let dit, dessin, bon, faux, nom, sol;
if (v === 'tri' || v === 'para') {
const b = cherche(() => rnd(6, 14), (y) => differents(y, h, s) && y !== x && differents(y * h, y * h / 2, y * s, y * s / 2, y + h + s)), m = Math.random() < 0.5; nom = v === 'tri' ? 'ce triangle' : 'ce parallélogramme';
dit = `${v === 'tri' ? 'Triangle' : 'Parallélogramme'} de base ${b} cm. Un côté oblique mesure ${s} cm. La hauteur perpendiculaire à la base mesure ${h} cm.`; dessin = oblique(v, b, h, x, { b: `${b} cm`, h: `${h} cm`, s: `${s} cm` }, m);
const P = `$${b} \\times ${h}$`, D = `$\\dfrac{${b} \\times ${h}}{2}$`, tour = [`$${b} + ${s} + ${h}$`, 'Additionner des longueurs donne une longueur, pas une aire.'];
[bon, faux] = v === 'tri' ? [D, [[P, 'C\'est l\'aire d\'un parallélogramme. Le triangle en occupe la moitié.'], [`$\\dfrac{${b} \\times ${s}}{2}$`, M], tour]] : [P, [[D, 'La division par $2$ est pour un triangle. Un parallélogramme se transforme en rectangle.'], [`$${b} \\times ${s}$`, M], tour]];
sol = `La base mesure $${b}$ cm. La hauteur, perpendiculaire à cette base, mesure $${h}$ cm. Le côté de $${s}$ cm ne sert pas.` + (v === 'tri' ? '\n\nUn triangle est la moitié d\'un parallélogramme : on divise par $2$.' : '');
} else if (v === 'trirect') {
const u = 130 / Math.max(x, h), A = [0, h * u], B = [x * u, h * u], E = [0, 0]; nom = 'ce triangle';
dit = `Triangle rectangle. Les côtés de l'angle droit mesurent ${x} cm et ${h} cm. Le troisième côté mesure ${s} cm.`; dessin = polygone([A, B, E], BLEU) + droit(A, B, E, { c: C.rouge }) + cote(A, B, `${x} cm`, E) + cote(A, E, `${h} cm`, B) + cote(E, B, `${s} cm`, A);
bon = `$\\dfrac{${x} \\times ${h}}{2}$`; faux = [[`$${x} \\times ${h}$`, 'C\'est l\'aire d\'un rectangle entier. Le triangle en occupe la moitié.'], [`$\\dfrac{${Math.max(x, h)} \\times ${s}}{2}$`, 'Ces deux côtés ne sont pas perpendiculaires. Cherche l\'angle droit.'], [`$\\dfrac{${Math.min(x, h)} \\times ${s}}{2}$`, 'Ces deux côtés ne sont pas perpendiculaires. Cherche l\'angle droit.']];
sol = `Les côtés de l'angle droit sont perpendiculaires : l'un sert de base, l'autre de hauteur. Le côté de $${s}$ cm ne sert pas.`;
} else {
const r = rnd(3, 12), R = 58, dm = v === 'diam', n = dm ? 2 * r : r; nom = 'ce disque';
dit = `Disque. ${dm ? `Un diamètre mesure ${n} cm.` : `Un rayon mesure ${n} cm.`}`; dessin = cercle(R, R, R, BLEU) + L(dm ? 0 : R, R, 2 * R, R, ROUGE) + point([R, R]) + T(dm ? R : 1.5 * R, R - 8, `${n} cm`, { c: C.rouge });
bon = `$\\pi \\times ${r}^2$`; faux = [[`$2 \\times \\pi \\times ${r}$`, 'C\'est la longueur du cercle, pas l\'aire du disque.'], dm ? [`$\\pi \\times ${n}^2$`, 'Dans la formule, on utilise le rayon. Quelle longueur est donnée sur la figure ?'] : [`$\\pi \\times ${2 * r}^2$`, 'La longueur donnée est déjà le rayon : regarde d\'où part le trait rouge.'], [`$${n} \\times ${n}$`, 'C\'est l\'aire d\'un carré. Il manque le nombre $\\pi$.']];
sol = (dm ? `Le trait rouge est un diamètre : le rayon mesure $${n} \\div 2 = ${r}$ cm.` : `Le trait rouge est un rayon : il mesure $${r}$ cm.`) + ' L\'aire d\'un disque est $\\pi \\times R^2$.';
}
return qcm({ title: 'Choisir le bon calcul d\'une aire', skill: 'Choisir une formule d\'aire', statement: fig(dit, dessin) + `Quel calcul donne l'aire de ${nom}, en cm² ?`, bon, faux, hint1: 'Nomme la figure, puis récite sa formule avant de regarder les nombres.', hint2: /disque/.test(nom) ? 'Le trait rouge va-t-il jusqu\'au centre, ou traverse-t-il tout le disque ?' : 'Cherche le petit carré de l\'angle droit : quelles longueurs relie-t-il ?', solution: `${sol}\n\nLe calcul est ${bon}.` });
},
() => {
const A = [['acheter la peinture d\'un mur', 'la peinture recouvre tout le mur'], ['prévoir les graines pour semer une pelouse', 'les graines sont réparties sur toute la pelouse'], ['compter les carreaux qui couvrent un sol', 'les carreaux recouvrent tout le sol'], ['choisir une bâche qui recouvre une piscine', 'la bâche recouvre toute la surface de l\'eau'], ['prévoir le papier peint d\'une chambre', 'le papier recouvre les murs'], ['savoir combien de tentes tiennent dans un pré', 'chaque tente occupe une partie de la surface du pré']];
const P = [['acheter la clôture d\'un pré', 'la clôture fait le tour du pré'], ['coudre un ruban au bord d\'une nappe', 'le ruban fait le tour de la nappe'], ['connaître la distance parcourue en faisant le tour d\'un lac', 'on suit le bord du lac'], ['acheter les baguettes d\'un cadre', 'les baguettes font le tour de l\'image'], ['poser une guirlande sur le bord d\'une fenêtre', 'la guirlande suit le bord de la fenêtre'], ['tracer à la craie les lignes qui limitent un terrain', 'les lignes font le tour du terrain']];
const aire = Math.random() < 0.5, n = pick([1, 2, 2, 3]), maj = (s) => s.charAt(0).toUpperCase() + s.slice(1);
return multi({
titre: 'Aire ou périmètre ?', competence: 'Reconnaître une situation d\'aire ou de périmètre', sujet: 'Selon la situation, on calcule une **aire** (toute la surface) ou un **périmètre** (le tour).', question: `Quelles situations demandent de calculer ${aire ? 'une aire' : 'un périmètre'} ?`,
propositions: melange([...tire(A, n).map(([t, p]) => ({ t: `${maj(t)}.`, v: aire, p: `C'est une aire : ${p}.` })), ...tire(P, 4 - n).map(([t, p]) => ({ t: `${maj(t)}.`, v: !aire, p: `C'est un périmètre : ${p}.` }))]),
indice: 'Pour chaque situation, imagine : recouvre-t-on une surface, ou suit-on un bord ?', indice2: 'Une aire se mesure en m², un périmètre en m. Que lirait-on sur le ticket de caisse ou sur le mètre ?'
});
},
() => {
const n = rnd(4, 7), H = cherche(() => { const l = [rnd(0, 2)]; while (l.length <= n) l.push(Math.max(0, l[l.length - 1] + rnd(-1, 1))); return l; }, (l) => Math.max(...l) <= 4 && l.slice(1, -1).every((x) => x > 0) && (l[0] || l[1]) && l.slice(1).filter((x, i) => x !== l[i]).length >= 2 && l.slice(1).some((x, i) => x === l[i]) && n * Math.max(...l) !== l.slice(1).reduce((s, x, i) => s + Math.max(x, l[i]), 0));
const plein = H.slice(1).reduce((s, x, i) => s + Math.min(x, H[i]), 0), demi = H.slice(1).filter((x, i) => x !== H[i]).length, S = plein + demi / 2, top = Math.max(...H) + 1, u = 34;
const bord = [...H.map((y, x) => [x, y]).filter((p, i, l) => !(i > 0 && i < l.length - 1 && 2 * p[1] === l[i - 1][1] + l[i + 1][1])), ...(H[n] ? [[n, 0]] : []), ...(H[0] ? [[0, 0]] : [])], px = bord.map(([x, y]) => [x * u, (top - y) * u]);
return exo({
title: 'Compter les carreaux et les demi-carreaux', skill: 'Mesurer une aire sur un quadrillage',
statement: fig(`Figure coloriée sur un quadrillage de ${n} carreaux de large. Ses sommets, en carreaux à partir du coin en bas à gauche : ${bord.map(([x, y]) => `(${x} ; ${y})`).join(', ')}.`, polygone(px, { fond: C.bleu, f: 0.3, w: 0 }) + lignes(n, top, u) + polygone(px, { c: C.bleu, w: 2.6 })) + 'Chaque carreau a une aire de $1$ cm². Quelle est l\'aire de la figure bleue, en cm² ?',
answer: rep(S), hint1: 'Compte d\'abord les carreaux entiers. Que forment deux demi-carreaux réunis ?', hint2: `Il y a $${plein}$ ${pl(plein, 'carreau entier', 'carreaux entiers')}. Compte maintenant les demi-carreaux, le long des traits obliques.`,
solution: `Il y a $${plein}$ ${pl(plein, 'carreau entier', 'carreaux entiers')} et $${demi}$ demi-carreaux.\n\n$${demi}$ demi-carreaux ont ensemble une aire de $${nb(demi / 2)}$ cm².\n\n$${plein} + ${nb(demi / 2)} = ${nb(S)}$ : l'aire de la figure est $${nb(S)}$ cm².`,
fautes: [{ a: plein + demi, m: 'Tu as compté les demi-carreaux comme des carreaux entiers. Il en faut deux pour faire un carreau.' }, { a: plein, m: 'Tu as compté seulement les carreaux entiers. Il reste les demi-carreaux, le long des traits obliques.' }, { a: n * (top - 1), m: 'C\'est l\'aire du rectangle qui entoure la figure. Certains de ses carreaux ne sont pas coloriés.' }]
});
},
() => {
const [quoi, x, u] = pick([['un timbre-poste', pick([500, 600, 750]), 'mm'], ['une touche de clavier d\'ordinateur', pick([200, 225, 250]), 'mm'], ['une feuille A4', 624, 'cm'], ['une carte à jouer', pick([50, 56, 60]), 'cm'], ['l\'écran d\'un téléphone', pick([90, 100, 110]), 'cm'], ['la couverture d\'un cahier', pick([374, 700]), 'cm'], ['la porte d\'une chambre', pick([150, 160, 170]), 'dm'], ['une table de ping-pong', 4, 'm'], ['un terrain de basket', 420, 'm'], ['une chambre', pick([9, 11, 14]), 'm'], ['une grande salle de classe', pick([55, 60, 65]), 'm'], ['un champ de blé', pick([3, 6, 9]), 'ha'], ['la Corse', nb(8700), 'km'], ['la ville de Paris', 105, 'km'], ['un département', nb(pick([5000, 6000, 7000])), 'km']]);
const T1 = { mm: 'a la taille d\'une pointe de crayon', cm: 'a la taille d\'un ongle', dm: 'a la taille d\'une main', m: 'a la taille d\'une petite table', ha: 'est un peu plus grand qu\'un terrain de football', km: 'couvre tout un quartier' }, nom = (v) => (v === 'ha' ? 'Un hectare' : `Un carré de $1$ ${v} de côté`);
const autres = Object.keys(T1).filter((v) => v !== u).sort((v, w) => Math.abs(RANG[v] - RANG[u]) - Math.abs(RANG[w] - RANG[u])).slice(0, 3);
return qcm({
title: 'Une aire plausible', skill: 'Connaître des ordres de grandeur d\'aires', statement: `Quelle peut être l'aire de cette surface : **${quoi}** ?`,
bon: `$${x}$ ${U(u)}`, faux: autres.map((v) => [`$${x}$ ${U(v)}`, `${nom(v)} ${T1[v]}. Cette surface serait beaucoup trop ${RANG[v] > RANG[u] ? 'grande' : 'petite'}.`]),
hint1: 'Le nombre est toujours le même : c\'est l\'unité qui décide. Imagine un seul carré de chaque unité.', hint2: 'Un ongle : $1$ cm². Une main : $1$ dm². Une petite table : $1$ m². Un peu plus qu\'un terrain de football : $1$ ha.',
solution: `${nom(u)} ${T1[u]}. Il en faut environ $${x}$ pour couvrir cette surface : c'est plausible.\n\nL'aire est $${x}$ ${U(u)}.`
});
}
],
2: [
() => {
const v = pick(['tri', 'tri', 'para', 'rect']), [b, h, d] = cherche(() => [rnd(4, 14), rnd(5, 24) / 2, rnd(1, 4)], ([x, y, z]) => { const S = x * y / (v === 'tri' ? 2 : 1); return z < x && y >= x / 4 && differents(x, y, 2 * y, y / 2, S, S - x, S * x) && Number.isInteger(S * 10); }), S = net(b * h / (v === 'tri' ? 2 : 1)), nom = { tri: 'triangle', para: 'parallélogramme', rect: 'rectangle' }[v];
const u = Math.min(200 / b, 120 / h), des = v === 'rect' ? rect(0, 0, b * u, h * u, BLEU) + cote([0, h * u], [b * u, h * u], `${b} cm`, [0, 0]) + T(b * u + 8, h * u / 2 + 5, '?', { a: 'start', c: C.rouge, g: 700 }) : oblique(v, b, h, d, { b: `${b} cm`, h: '?' }, Math.random() < 0.5);
return exo({
title: 'Retrouver une longueur à partir d\'une aire', skill: 'Utiliser une formule d\'aire à l\'envers',
statement: `L'aire de ce ${nom} est $${nb(S)}$ cm².` + fig(`${nom.charAt(0).toUpperCase() + nom.slice(1)}. ${v === 'rect' ? `Un côté mesure ${b} cm, l'autre est marqué d'un point d'interrogation.` : `La base mesure ${b} cm. La hauteur, perpendiculaire à la base, est marquée d'un point d'interrogation.`}`, des) + 'Combien mesure la longueur marquée « ? », en cm ?',
answer: rep(h), hint1: `Écris la formule de l'aire d'un ${nom}, puis remplace ce que tu connais.`, hint2: v === 'tri' ? `Le parallélogramme de même base et de même hauteur a une aire deux fois plus grande : $2 \\times ${nb(S)} = ${nb(2 * S)}$ cm².` : `Il faut compléter : $${b} \\times \\ldots = ${nb(S)}$.`,
solution: (v === 'tri' ? `Le triangle est la moitié d'un parallélogramme : $\\text{base} \\times \\text{hauteur} = 2 \\times ${nb(S)} = ${nb(2 * S)}$.\n\n` : `Pour un ${nom}, on multiplie les deux longueurs perpendiculaires : $${b} \\times \\ldots = ${nb(S)}$.\n\n`) + `$${nb(v === 'tri' ? 2 * S : S)} \\div ${b} = ${nb(h)}$ : la longueur cherchée est $${nb(h)}$ cm.`,
fautes: [v === 'tri' ? { a: h / 2, m: 'Tu as divisé l\'aire du triangle par la base. Dans la formule du triangle, il y a aussi une division par $2$ : il faut d\'abord la défaire.' } : { a: 2 * h, m: `Tu as doublé l'aire, comme pour un triangle. Ici, c'est un ${nom}.` }, { a: net(S - b), m: 'Tu as soustrait. L\'aire est un produit : on le défait avec une division.' }, { a: net(S * b), m: 'Tu as multiplié l\'aire par la base. L\'aire est déjà un produit : cherche le facteur qui manque.' }, ...(v === 'tri' ? [{ a: 2 * S, m: 'C\'est l\'aire du parallélogramme. Il reste une division par la base.' }] : [])]
});
},
() => {
const une = (vrai) => {
const [u, v] = pick([['m', 'dm'], ['m', 'cm'], ['dm', 'cm'], ['cm', 'mm'], ['ha', 'm'], ['a', 'm'], ['ha', 'a']]), n = RANG[u] - RANG[v], x = pick([1, 2, 3, 4, 5, 6, 7, 8, 9, 2.5, 3.5, 1.2, 0.5]), y = conv(x, u, v), faux = n === 1 ? pick([y / 10, y / 10, y * 10]) : pick([y / 100, y / 100, y / 10]);
const un = `$1$ ${U(u)} $= ${nb(conv(1, u, v))}$ ${U(v)}`, z = vrai ? y : net(faux), sens = Math.random() < 0.6;
return { cle: u + v, t: sens ? `$${nb(x)}$ ${U(u)} $= ${nb(z)}$ ${U(v)}` : `$${nb(z)}$ ${U(v)} $= ${nb(x)}$ ${U(u)}`, v: vrai, p: x === 1 ? (vrai ? 'C\'est l\'égalité du cours.' : `En fait, ${un}.`) : `On sait que ${un}. ${vrai ? 'Donc' : 'En fait,'} $${nb(x)}$ ${U(u)} $= ${nb(y)}$ ${U(v)}.` };
};
const n = pick([1, 2, 2, 3]), l = cherche(() => melange(suite(4).map((i) => une(i < n))), (t) => new Set(t.map((e) => e.cle)).size === 4);
return multi({
titre: 'Égalités entre des aires', competence: 'Contrôler une conversion d\'aires', sujet: 'Voici quatre égalités entre des aires.', question: 'Quelles égalités sont justes ?', propositions: l.map(({ t, v, p }) => ({ t, v, p })),
indice: 'Commence chaque fois par $1$ carré de la plus grande unité. Combien contient-il de petits carrés ?', indice2: 'Entre deux unités voisines, le facteur est $100$. Attention : du m² au cm², il y a deux rangs. De l\'hectare au m² aussi.'
});
},
() => {
const [part, nom, q1] = pick([[1, 'disque', 4], [0.5, 'demi-disque', 2], [0.25, 'quart de disque', 1], [0.75, 'trois quarts de disque', 3], [0.5, 'demi-disque', 2]]), dm = part !== 0.25 && part !== 0.75 && Math.random() < 0.5;
const r = cherche(() => rnd(3, 14), (x) => Number.isInteger(x * x * part) && differents(x * x * part, 2 * x, ...(dm ? [4 * x * x * part] : []), ...(part === 1 ? [] : [x * x, 2 * x * part]))), k = r * r * part, R = 62, a0 = part === 0.5 ? Math.PI : part === 0.25 ? 1.5 * Math.PI : 0;
const bord = suite(61).map((i) => a0 + 2 * Math.PI * part * i / 60).map((t) => [R + R * Math.cos(t), R + R * Math.sin(t)]), des = (part === 1 ? cercle(R, R, R, BLEU) : cercle(R, R, R, { c: C.gris, w: 1.2, d: '4 4' }) + polygone([...bord, [R, R]], BLEU)) + L(dm ? 0 : R, R, 2 * R, R, ROUGE) + point([R, R]) + T(dm ? R : 1.5 * R, R + 19, `${dm ? 2 * r : r} cm`, { c: C.rouge, h: 1 });
const de = q1 === 3 ? 'des trois quarts d\'un disque' : `d'un ${nom}`;
return exo({
title: 'Aire d\'une part de disque, avec π', skill: 'Donner la valeur exacte de l\'aire d\'un disque ou d\'une partie de disque',
statement: fig(`${q1 === 3 ? 'Trois quarts d\'un disque, coloriés' : `${nom.charAt(0).toUpperCase() + nom.slice(1)}, colorié`} en bleu. ${dm ? `Un diamètre mesure ${2 * r} cm.` : `Un rayon mesure ${r} cm.`}`, des) + 'Quelle est l\'aire de la partie bleue, en cm² ?\n\n*Ne pas arrondir : écrire la réponse avec π, par exemple 5π.*',
answer: `${k}π`, hint1: 'Quel est le rayon ? Et quelle part du disque est coloriée ?', hint2: `Le rayon mesure $${r}$ cm. Le disque entier a pour aire $\\pi \\times ${r}^2 = ${r * r}\\pi$ cm².`,
solution: `Le rayon mesure ${dm ? `$${2 * r} \\div 2 = ${r}$` : `$${r}$`} cm. Le disque entier a pour aire $\\pi \\times ${r}^2 = ${r * r}\\pi$ cm².` + (part === 1 ? '' : `\n\nLa partie bleue est formée ${de} : ${q1 === 3 ? `$${r * r} \\div 4 \\times 3 = ${k}$` : `$${r * r} \\div ${1 / part} = ${k}$`}.`) + `\n\nL'aire de la partie bleue est $${k}\\pi$ cm².`,
fautes: [...(part === 1 ? [] : [{ a: `${r * r}π`, m: 'C\'est l\'aire du disque entier. Quelle part est coloriée ?' }]), ...(dm ? [{ a: `${4 * r * r * part}π`, m: 'Tu as utilisé le diamètre à la place du rayon. Divise-le d\'abord par $2$.' }] : []), { a: `${2 * r}π`, m: 'C\'est la longueur du cercle. Pour une aire, le rayon est multiplié par lui-même.' }, { a: `${net(2 * r * part)}π`, m: 'As-tu calculé une longueur d\'arc, ou remplacé le carré par un double ? $R^2$ veut dire $R \\times R$.' }, { a: String(k), m: 'Le nombre $\\pi$ a disparu. Il fait partie de la réponse.' }].filter((x, i, l) => l.findIndex((y) => y.a === x.a) === i)
});
}
],
3: [
() => {
const [piece, cs, mn, mx, large] = pick([['une salle de bains', [20, 25], 1.5, 3, 3], ['une cuisine', [30, 40], 2.4, 4.8, 4.8], ['une terrasse', [40, 50], 3, 7, 7], ['un couloir', [25, 30], 1, 6, 1.8]]), c = pick(cs), boite = Math.random() < 0.5;
const [a, b, n] = cherche(() => [rnd(Math.ceil(mn * 100 / c), Math.floor(mx * 100 / c)), rnd(Math.ceil(mn * 100 / c), Math.floor(mx * 100 / c)), pick([8, 10, 12, 15])], ([x, y, z]) => x > y && y * c <= large * 100 && (large > 2 || x >= 2 * y) && (x * c) % 10 === 0 && (y * c) % 10 === 0 && x * y % z && x * y > 2 * z && differents(x + y, 2 * (x + y), x * y * c / 100, x * y / 100, x * y * c * c / 1e4) && Math.ceil(x * y / z) - 1 !== net(x * y * c * c / 1e4)), Lg = a * c / 100, l = b * c / 100, tot = a * b, N = Math.ceil(tot / n);
return exo({
title: 'Carreler un sol', skill: 'Résoudre un problème de carrelage',
statement: `On carrelle ${piece} rectangulaire de $${nb(Lg)}$ m sur $${nb(l)}$ m. Les carreaux sont des carrés de $${c}$ cm de côté, posés bord à bord.${boite ? ` Ils sont vendus par boîtes de $${n}$.\n\nCombien de **boîtes** faut-il acheter au minimum ?` : '\n\nCombien de carreaux faut-il ?'}`,
answer: String(boite ? N : tot), hint1: 'Convertis les dimensions du sol en centimètres. Combien de carreaux peut-on aligner sur la longueur ?', hint2: `Sur la longueur : $${a * c} \\div ${c} = ${a}$ carreaux. Fais de même pour la largeur.`,
solution: `En centimètres, le sol mesure $${a * c}$ cm sur $${b * c}$ cm.\n\nSur la longueur : $${a * c} \\div ${c} = ${a}$ carreaux. Sur la largeur : $${b * c} \\div ${c} = ${b}$ carreaux.\n\n$${a} \\times ${b} = ${tot}$ : il faut $${tot}$ carreaux.` + (boite ? `\n\n$${N - 1}$ ${pl(N - 1, 'boîte')} ${pl(N - 1, 'contient', 'contiennent')} $${(N - 1) * n}$ carreaux, ce n'est pas assez. $${N}$ boîtes en contiennent $${N * n}$ : il faut $${N}$ boîtes.` : `\n\nOn vérifie avec les aires : $${nb(a * c * b * c)} \\div ${c * c} = ${tot}$.`),
fautes: [...(boite ? [{ a: tot, m: 'C\'est le nombre de carreaux. On demande un nombre de boîtes.' }, { a: N - 1, m: 'Compte les carreaux contenus dans ces boîtes : y en a-t-il assez pour tout le sol ?' }, { a: [rep(arr(tot / n)), rep(arr(tot / n, 2))], m: 'Le calcul est bon, mais on achète des boîtes entières. Quel nombre de boîtes suffit ?' }] : [{ a: a + b, m: 'Tu as additionné les carreaux d\'une longueur et d\'une largeur. Combien y a-t-il de lignes entières ?' }, { a: 2 * (a + b), m: 'Tu as compté les carreaux du tour. Il faut couvrir tout le sol.' }, { a: [rep(net(Lg * l * 100 / c)), rep(arr(Lg * l * 100 / c, 2))], m: 'Tu as divisé l\'aire du sol par le côté d\'un carreau. On divise par l\'aire d\'un carreau.' }, { a: [rep(tot / 100)], m: 'Tu as converti les m² en cm² avec $100$. Dans $1$ m², il y a $100 \\times 100$ cm².' }]), { a: rep(net(Lg * l)), m: 'C\'est l\'aire du sol, en m². Combien de carreaux faut-il pour la couvrir ?' }]
});
},
() => {
const [W, H, w, h] = cherche(() => [rnd(6, 13), rnd(5, 11), rnd(2, 8), rnd(2, 7)], ([x, y, z, t]) => x - z >= 2 && y - t >= 2 && differents(x, y, z, t) && differents(x * t + z * (y - t), x * t + z * y, x * y, 2 * (x + y), (x - z) * (y - t), x + y + z + t)), S = W * h + w * (H - h), u = Math.min(230 / W, 150 / H), fx = Math.random() < 0.5, fy = Math.random() < 0.5;
const m = ([x, y]) => [(fx ? W - x : x) * u, (fy ? H - y : y) * u], P = [[0, H], [W, H], [W, H - h], [w, H - h], [w, 0], [0, 0]].map(m), X = [w / 2, H - h / 2], dedans = m(X), piece = pick(['une cantine', 'une bibliothèque', 'une salle de sport', 'un atelier', 'une cour']);
const dessin = (plus) => polygone(P, BLEU) + plus + cote(P[0], P[1], `${W} m`, dedans) + cote(P[1], P[2], `${h} m`, dedans) + cote(P[4], P[5], `${w} m`, dedans) + cote(P[5], P[0], `${H} m`, dedans);
return exo({
title: 'Aire d\'une pièce en L', skill: 'Découper une figure et retrouver les longueurs qui manquent',
statement: `Voici le plan ${piece.replace(/^une /, 'd\'une ').replace(/^un /, 'd\'un ')}. Tous les angles sont droits.` + fig(`Figure en forme de L, dont tous les angles sont droits. Le plus grand côté horizontal mesure ${W} m, le côté horizontal opposé ${w} m. Le plus grand côté vertical mesure ${H} m, le côté vertical opposé ${h} m.`, dessin('')) + 'Quelle est l\'aire de cette surface, en m² ?',
answer: String(S), hint1: 'Trace un trait qui partage la figure en deux rectangles. Quelle longueur faut-il retrouver ?', hint2: `Un rectangle mesure $${W}$ m sur $${h}$ m. L'autre a un côté de $${w}$ m et un côté de $${H} - ${h} = ${H - h}$ m.`,
solution: 'On partage la figure en deux rectangles.' + fig('La même figure en L, partagée en deux rectangles par un trait en pointillés.', dessin(trait(m([0, H - h]), m([w, H - h]), { c: C.orange, w: 2.2, d: '6 4' }))) + `Premier rectangle : $${W} \\times ${h} = ${W * h}$ m².\n\nSecond rectangle : ses côtés mesurent $${w}$ m et $${H} - ${h} = ${H - h}$ m. Son aire est $${w} \\times ${H - h} = ${w * (H - h)}$ m².\n\nEn tout : $${W * h} + ${w * (H - h)} = ${S}$ m².`,
fautes: [{ a: W * h + w * H, m: 'Tes deux rectangles se recouvrent : un coin est compté deux fois. Trace le partage et retrouve la longueur qui manque.' }, { a: W * H, m: 'C\'est l\'aire du rectangle qui entoure la figure. Un coin est vide.' }, { a: (W - w) * (H - h), m: 'C\'est l\'aire du coin vide. On demande celle de la surface bleue.' }, { a: 2 * (W + H), m: 'C\'est le périmètre de la figure. On demande son aire.' }, { a: W + H + w + h, m: 'Tu as additionné les longueurs. Une aire se calcule avec des produits.' }]
});
},
() => {
const [Lg, l, r, B, K] = cherche(() => [rnd(8, 16), rnd(5, 10), rnd(1, 3), rnd(1, 3), rnd(1, 3)], ([x, y, z, p, c]) => y < x && x >= 4 * z + 3 && y >= 2 * z + 3 && p + c <= 4 && (p !== c || Math.random() < 0.5)), S = Lg * l, e = (B - K) * Math.PI * r * r / 2, A = arr(S + e), u = Math.min(17, 270 / Lg), W = Lg * u, H = l * u, D = r * u;
const places = melange([[0, 1], [1, 1], [0, -1], [1, -1]]).slice(0, B + K).map(([c, y], i) => ({ x: W * (c ? 0.74 : 0.26), haut: y > 0, s: i < B ? 1 : -1 }));
const cote1 = (haut) => { const l0 = places.filter((p) => p.haut === haut).sort((p, q) => p.x - q.x), y0 = haut ? 0 : H, sg = haut ? -1 : 1; return l0.flatMap((p) => suite(25).map((i) => { const t = Math.PI * i / 24; return [p.x - D * Math.cos(t), y0 + sg * p.s * D * Math.sin(t)]; })); };
const P = [[0, 0], ...cote1(true), [W, 0], [W, H], ...cote1(false).reverse(), [0, H]], droits = L(0, 0, W, 0, { c: C.gris, w: 1.2, d: '4 4' }) + L(0, H, W, H, { c: C.gris, w: 1.2, d: '4 4' });
const nB = `$${B}$ ${pl(B, 'bosse')}`, nK = `$${K}$ ${pl(K, 'creux', 'creux')}`, d = B - K, fr = (x) => `$${nb(S)} ${x > 0 ? '+' : '-'} `;
const f = [[S, 'C\'est l\'aire du rectangle. Compte les bosses et les creux : se compensent-ils tous ?'], [arr(S - e), 'Tu as inversé les bosses et les creux. Une bosse ajoute de la surface, un creux en retire.'], [arr(S + 2 * e), 'Tu as compté des disques entiers. Chaque bosse et chaque creux est un demi-disque.'], [arr(S + (B + K) * Math.PI * r * r / 2), 'Tu as ajouté tous les demi-disques. Un creux retire de la surface.'], [arr(S + B * Math.PI * r * r / 2), 'Tu as tenu compte des bosses, mais pas des creux.'], [arr(S - K * Math.PI * r * r / 2), 'Tu as tenu compte des creux, mais pas des bosses.']];
return exo({
title: 'Bosses et creux', skill: 'Déplacer des morceaux pour calculer une aire',
statement: `Une pièce de puzzle est un rectangle de $${Lg}$ cm sur $${l}$ cm, auquel on a ajouté ou retiré des demi-disques de rayon $${r}$ cm.` + fig(`Rectangle de ${Lg} cm sur ${l} cm modifié par des demi-disques de même rayon. ${[true, false].map((h) => { const p = places.filter((x) => x.haut === h).sort((x, y) => x.x - y.x).map((x) => (x.s > 0 ? 'une bosse' : 'un creux')); return `Sur le côté du ${h ? 'haut' : 'bas'} : ${p.length ? p.join(' puis ') : 'rien'}.`; }).join(' ')}`, polygone(P, BLEU) + droits) + 'Quelle est l\'aire de cette pièce, en cm² ? Arrondir au dixième si besoin.',
answer: rep(A), hint1: 'Imagine que tu découpes une bosse : peut-elle remplir un creux ?', hint2: `Il y a ${nB} et ${nK}. Une bosse et un creux se compensent. Que reste-t-il ?`,
solution: `Le rectangle a une aire de $${Lg} \\times ${l} = ${S}$ cm². Il y a ${nB} et ${nK}. Chaque bosse peut remplir un creux de même taille.\n\n` + (d === 0 ? `Tout se compense : l'aire de la pièce est celle du rectangle, $${S}$ cm².` : `Il reste $${Math.abs(d)}$ ${pl(d, 'demi-disque')} ${d > 0 ? 'à ajouter' : 'à retirer'}. Un demi-disque a pour aire $\\dfrac{\\pi \\times ${r}^2}{2}$ cm², soit environ $${nb(arr(Math.PI * r * r / 2, 3))}$ cm².\n\n${fr(d)}${Math.abs(d) === 1 ? '' : `${Math.abs(d)} \\times `}\\dfrac{\\pi \\times ${r}^2}{2} \\approx ${nb(A)}$ : l'aire de la pièce est environ $${nb(A)}$ cm².`),
fautes: f.filter(([x], i) => x !== A && f.findIndex(([y]) => y === x) === i).map(([x, m]) => ({ a: rep(x), m }))
});
}
],
4: [
() => {
const mur = Math.random() < 0.6, N = mur ? rnd(9, 20) * 2 : rnd(9, 20) * 2, y = (x) => (mur ? N - 2 * x : N / 2 - x), X = suite(N / 2 - 1).map((i) => i + 1).filter((x) => y(x) > 0), M = Math.max(...X.map((x) => x * y(x))), x0 = X.find((x) => x * y(x) === M), y0 = y(x0), p = prenom(), quoi = pick(['ses poules', 'ses lapins', 'ses chèvres', 'son potager']);
const vus = [...new Set([1, Math.max(1, x0 - 2), Math.max(1, x0 - 1), x0, x0 + 1, x0 + 2])].filter((x) => X.includes(x)), c3 = net((N / 3) ** 2), w = 150, h = 70;
const des = rect(0, 0, w, h, { fond: C.vert, f: 0.15, w: 0 }) + L(0, h, w, h, ROUGE) + L(0, 0, 0, h, ROUGE) + L(w, 0, w, h, ROUGE) + (mur ? rect(-20, -9, w + 40, 9, { fond: C.gris, f: 0.6, c: C.encre, w: 1.2 }) + T(w / 2, -16, 'mur') : L(0, 0, w, 0, ROUGE)) + T(w / 2, h + 19, 'clôture', { c: C.rouge });
return exo({
title: 'L\'enclos le plus grand possible', skill: 'Chercher la plus grande aire avec un périmètre fixé',
statement: `Avec $${N}$ m de clôture, ${p.nom} veut fabriquer un enclos rectangulaire pour ${quoi}. ${mur ? `Un des côtés est un grand mur : on ne met de clôture que sur les **trois** autres côtés.` : 'La clôture fait tout le tour.'} Toute la clôture est utilisée, et les côtés mesurent un nombre entier de mètres.` + fig(mur ? 'Enclos rectangulaire vu de dessus. Le côté du haut est un mur. Les trois autres côtés sont des clôtures.' : 'Enclos rectangulaire vu de dessus. Les quatre côtés sont des clôtures.', des) + 'Quelle est la plus grande aire possible, en m² ?',
answer: String(M), hint1: 'Essaie plusieurs largeurs. Pour chacune, calcule la longueur, puis l\'aire. Range tes essais dans un tableau.', hint2: mur ? `Si les deux côtés qui touchent le mur mesurent $1$ m, il reste $${N} - 2 = ${N - 2}$ m pour le troisième. L'aire est $${N - 2}$ m². Continue avec $2$ m, $3$ m…` : `Une largeur et une longueur font ensemble $${N} \\div 2 = ${N / 2}$ m. Avec une largeur de $1$ m, l'aire est $${N / 2 - 1}$ m². Continue avec $2$ m, $3$ m…`,
solution: (mur ? `Les deux côtés qui touchent le mur ont la même longueur. Le troisième côté utilise ce qui reste des $${N}$ m.` : `Une largeur et une longueur font ensemble $${N} \\div 2 = ${N / 2}$ m.`) + ' On essaie toutes les valeurs, dans l\'ordre. En voici quelques-unes :\n\n' + tableau([mur ? ['côté qui touche le mur' , 'troisième côté', 'aire'] : ['un côté', 'l\'autre côté', 'aire'], ...vus.map((x) => [`$${x}$ m`, `$${y(x)}$ m`, `$${x * y(x)}$ m²`])]) + `\n\nL'aire augmente, puis elle diminue. La plus grande est $${x0} \\times ${y0} = ${M}$ m².${mur ? ' Ce n\'est pas un carré : le mur remplace un côté.' : x0 === y0 ? ' L\'enclos est alors un carré.' : ' C\'est le rectangle le plus proche d\'un carré.'}`,
fautes: [...(mur ? [{ a: Math.max(...suite(N / 2 - 1).map((i) => (i + 1) * (N / 2 - i - 1))), m: 'Tu as mis de la clôture sur les quatre côtés. Le mur en remplace un : on peut faire plus grand.' }, { a: [rep(c3), String(Math.floor(N / 3) ** 2)], m: 'As-tu choisi un carré ? Essaie d\'allonger le côté qui est en face du mur.' }] : [{ a: N * N / 4, m: 'As-tu pris la moitié de la clôture pour chaque côté ? Cette moitié, c\'est une longueur et une largeur réunies.' }]), { a: mur ? N - 2 : N / 2 - 1, m: 'C\'est l\'aire d\'un enclos très étroit. Essaie une largeur un peu plus grande.' }, { a: N, m: 'C\'est la longueur de la clôture. On demande une aire.' }].filter((z) => z.a !== M)
});
},
() => {
const [d, D, p] = pick([[20, 30, [4, 5, 6, 7]], [24, 36, [6, 7, 8, 9, 10]], [20, 40, [4, 5, 6, 7]], [32, 40, [8, 12]], [20, 25, [4, 8]], [16, 24, [3, 4, 6]], [30, 45, [8, 10, 14]]].flatMap(([x, y, l]) => l.map((z) => [x, y, z]))), [une, la] = pick([['une pizza', 'la grande pizza'], ['une tarte aux pommes', 'la grande tarte'], ['une galette', 'la grande galette']]), r = d / 2, R = D / 2, k = (R * R) / (r * r), A = net(p * k), e = 90 / D;
return exo({
title: 'Le juste prix du grand modèle', skill: 'Comparer les aires de deux disques',
statement: `Une boutique vend ${une} de $${d}$ cm de diamètre à $${p}$ €. Elle prépare le même modèle, de même épaisseur, avec un diamètre de $${D}$ cm.` + fig(`Deux disques. Le petit a un diamètre de ${d} cm, le grand un diamètre de ${D} cm.`, cercle(r * e, R * e, r * e, { fond: C.orange, f: 0.3, w: 2 }) + cercle(d * e + 40 + R * e, R * e, R * e, { fond: C.orange, f: 0.3, w: 2 }) + L(0, R * e, d * e, R * e, ROUGE) + L(d * e + 40, R * e, d * e + 40 + D * e, R * e, ROUGE) + T(r * e, D * e + 19, `${d} cm`, { c: C.rouge }) + T(d * e + 40 + R * e, D * e + 19, `${D} cm`, { c: C.rouge })) + `Quel doit être le prix de ${la}, en euros, pour que le prix de $1$ cm² reste le même ?`,
answer: rep(A), hint1: 'Le prix suit l\'aire, pas le diamètre. Combien de fois la grande aire contient-elle la petite ?', hint2: `Les aires sont $${r * r}\\pi$ cm² et $${R * R}\\pi$ cm². Divise la grande par la petite.`,
solution: `Les rayons mesurent $${r}$ cm et $${nb(R)}$ cm. Les aires sont $\\pi \\times ${r}^2 = ${r * r}\\pi$ cm² et $\\pi \\times ${nb(R)}^2 = ${nb(R * R)}\\pi$ cm².\n\n$${nb(R * R)} \\div ${r * r} = ${nb(k)}$ : la grande aire est $${nb(k)}$ fois la petite. Le prix est donc multiplié par $${nb(k)}$ aussi.\n\n$${p} \\times ${nb(k)} = ${nb(A)}$ : le prix doit être $${Number.isInteger(A) ? A : A.toFixed(2).replace('.', '{,}')}$ €.\n\nLe diamètre est seulement multiplié par $${nb(D / d)}$, mais l'aire est multipliée par $${nb(D / d)} \\times ${nb(D / d)}$.`,
fautes: [{ a: rep(net(p * D / d)), m: 'Tu as multiplié le prix comme le diamètre. Mais l\'aire grandit plus vite : compare les aires des deux disques.' }, { a: rep(k), m: 'C\'est le nombre par lequel l\'aire est multipliée. Il reste à calculer le prix.' }, { a: p + D - d, m: 'Tu as ajouté la différence des diamètres au prix. Compare plutôt les deux aires.' }].filter((x) => x.a !== rep(A) && x.a !== A)
});
},
() => {
const cadre = Math.random() < 0.5, [Lg, l, e] = cherche(() => (cadre ? [rnd(14, 30), rnd(10, 24), rnd(1, 3)] : [rnd(6, 20), rnd(4, 15), rnd(1, 3)]), ([x, y, z]) => x > y && x <= 2 * y && differents(x * y, 2 * z * (x + y) + (cadre ? -4 : 4) * z * z, cadre ? (x - 2 * z) * (y - 2 * z) : (x + 2 * z) * (y + 2 * z))), v = cadre ? 'cm' : 'm', W = cadre ? Lg : Lg + 2 * e, H = cadre ? l : l + 2 * e, w = W - 2 * e, h = H - 2 * e, S = W * H - w * h, u = Math.min(220 / W, 150 / H), une = cadre ? (Lg - e) * (l - e) : (Lg + e) * (l + e), nom = cadre ? 'le cadre' : 'l\'allée';
const des = rect(0, 0, W * u, H * u, { fond: C.orange, f: 0.35, w: 2 }) + rect(e * u, e * u, w * u, h * u, { fond: C.fond, f: 1, w: 0 }) + rect(e * u, e * u, w * u, h * u, { fond: C.bleu, f: 0.2, w: 2 }) + (cadre ? cote([0, 0], [W * u, 0], `${Lg} ${v}`, [0, H * u]) + T(W * u + 8, H * u / 2 + 5, `${l} ${v}`, { a: 'start' }) : T(W * u / 2, e * u + 19, `${Lg} ${v}`) + T(e * u + 8, H * u / 2 + 10, `${l} ${v}`, { a: 'start' })) + L(W * u * 0.3, (H - e) * u, W * u * 0.3, H * u, ROUGE) + T(W * u * 0.3, H * u + 18, `${e} ${v}`, { c: C.rouge });
return exo({
title: 'La bordure autour d\'un rectangle', skill: 'Calculer une aire par différence',
statement: (cadre ? `Un cadre en bois de $${e}$ cm de large entoure une photo. **Avec le cadre**, l'ensemble mesure $${Lg}$ cm sur $${l}$ cm.` : `Un jardin rectangulaire mesure $${Lg}$ m sur $${l}$ m. On construit **autour** une allée de $${e}$ m de large.`) + fig(cadre ? `Rectangle de ${Lg} cm sur ${l} cm. Tout autour, à l'intérieur, une bordure de ${e} cm de large, coloriée en orange.` : `Rectangle de ${Lg} m sur ${l} m. Tout autour, à l'extérieur, une bordure de ${e} m de large, coloriée en orange.`, des) + `Quelle est l'aire de la partie orange, en ${v}² ?`,
answer: String(S), hint1: 'La partie orange est un grand rectangle dont on a retiré un petit. Quelles sont les dimensions de chacun ?', hint2: cadre ? `La photo mesure $${Lg} - 2 \\times ${e} = ${w}$ cm de long : la bordure est présente des deux côtés.` : `Le grand rectangle mesure $${Lg} + 2 \\times ${e} = ${W}$ m de long : la bordure est présente des deux côtés.`,
solution: `La bordure est présente des deux côtés : on ${cadre ? 'enlève' : 'ajoute'} deux fois $${e}$ ${v} à chaque dimension.\n\n${cadre ? 'La photo' : 'Le grand rectangle'} mesure $${cadre ? w : W}$ ${v} sur $${cadre ? h : H}$ ${v}.\n\n$${W} \\times ${H} = ${W * H}$ et $${w} \\times ${h} = ${w * h}$.\n\n$${W * H} - ${w * h} = ${S}$ : l'aire de la partie orange est $${S}$ ${v}².`,
fautes: [{ a: Math.abs(une - Lg * l), m: `Tu as compté la bordure d'un seul côté. ${cadre ? 'Le cadre' : 'L\'allée'} est présent${cadre ? '' : 'e'} à gauche et à droite, en haut et en bas.` }, { a: 2 * e * (Lg + l), m: cadre ? 'Les quatre coins sont comptés deux fois. Regarde le grand rectangle, puis la photo.' : 'Il manque les quatre coins de l\'allée. Regarde le grand rectangle en entier.' }, { a: cadre ? w * h : W * H, m: cadre ? 'C\'est l\'aire de la photo. On demande celle du cadre.' : 'C\'est l\'aire du jardin et de l\'allée réunis. On demande l\'allée seule.' }, { a: Lg * l, m: cadre ? 'C\'est l\'aire de l\'ensemble, photo comprise. On demande le cadre seul.' : 'C\'est l\'aire du jardin. On demande celle de l\'allée.' }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["5G7"] = "5e7d5b";
