// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/N1.js, js/familles/N2.js, js/familles/N2bis.js, js/familles/N3.js, js/familles/N4.js, js/familles/N5.js, js/familles/G0.js, js/familles/G1.js, js/familles/G2.js, js/familles/G2bis.js, js/familles/G3.js, js/familles/G4.js, js/familles/G5.js, js/familles/G6.js, js/familles/G7.js, js/familles/Org1.js, js/familles/Org2.js, js/familles/Org3.js, js/familles/Org4.js, js/familles/Algo.js, js/familles/3T1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generateG6(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const f = (x, d = 6) => this._h3b_f(x, d);
const H2Rot = "Rappel : pour placer l'image $A'$ de $A$ par la rotation de centre $O$ et d'angle $\\alpha$, on trace au rapporteur l'angle $\\widehat{AOA'} = \\alpha$ dans le sens indiqué (anti-horaire = sens inverse des aiguilles d'une montre), puis on reporte au compas $OA' = OA$.";
const H2Cons = "Rappel : une rotation (comme une symétrie ou une translation) conserve les longueurs, les mesures d'angles, les aires, l'alignement et le parallélisme : la figure image est superposable à la figure de départ.";
const L = 'ABCDEFGH'.split('');
const sens = (a) => (a ? "dans le sens anti-horaire (sens inverse des aiguilles d'une montre)" : "dans le sens horaire (sens des aiguilles d'une montre)");
const polyRot = (hard) => () => {
const n = hard ? this.randChoice([5, 6, 8]) : 6; const step = 360 / n;
const m = hard ? this.randInt(2, n - 2) : this.randChoice([1, 2]); const anti = Math.random() < 0.6;
const i = this.randInt(0, n - 1); const j = ((i + (anti ? m : -m)) % n + n) % n;
const names = L.slice(0, n);
const wrongDir = names[((i + (anti ? -m : m)) % n + n) % n];
const pool = [names[j], ...(wrongDir !== names[j] ? [wrongDir] : []), ...this.shuffle(names.filter(x => x !== names[j] && x !== wrongDir))];
const opts = pool.slice(0, 4).map(x => `$${x}$`);
const nom = { 5: 'pentagone', 6: 'hexagone', 8: 'octogone' }[n];
return this._h3b_mk({
title: hard ? "Image par rotation dans un polygone régulier" : "Image d'un point par rotation (hexagone)", type: 'mcq',
statement: `${this._h3b_figPolyReg(n, names)}$${names.join('')}$ est un ${nom} régulier de centre $O$ (les sommets sont nommés dans le sens anti-horaire, voir la flèche).\n**Quelle est l'image du point $${names[i]}$ par la rotation de centre $O$ et d'angle $${step * m}^\\circ$ ${sens(anti)} ?**`,
options: opts,
hint1: `Les sommets partagent le tour complet en ${n} angles au centre égaux : calcule cet angle, puis compte de combien de sommets il faut tourner, dans le bon sens.`,
hint2: H2Rot,
solution: `L'angle au centre entre deux sommets consécutifs est $\\frac{360^\\circ}{${n}} = ${f(step)}^\\circ$. Une rotation de $${step * m}^\\circ$ fait donc avancer de $${m}$ sommet${m > 1 ? 's' : ''}, ${anti ? 'dans le sens anti-horaire' : 'dans le sens horaire'}.\nEn partant de $${names[i]}$, on arrive en $${names[j]}$ : l'image de $${names[i]}$ est $${names[j]}$.`,
_v: { k: 'G6.polyRot', n, i, m, anti }
});
};
const conserv = () => {
const what = this.randChoice(['aire', 'angle', 'long', 'perim']);
const tr = this.randChoice(['la rotation de centre $O$ et d\'angle $70^\\circ$', 'la rotation de centre $O$ et d\'angle $120^\\circ$ dans le sens horaire', 'une rotation d\'angle $45^\\circ$', 'la rotation de centre $A$ et d\'angle $90^\\circ$']);
const v = what === 'angle' ? this.randInt(20, 150, [45, 70, 90, 120]) : this.randInt(4, 60, [45]);
const st = { aire: `Un triangle $ABC$ a une aire de $${v}\\text{ cm}^2$. On construit son image $A'B'C'$ par ${tr}.\n**Quelle est l'aire du triangle $A'B'C'$, en $\\text{cm}^2$ ?**`, angle: `Dans le triangle $ABC$, $\\widehat{ABC} = ${v}^\\circ$. On construit son image $A'B'C'$ par ${tr}.\n**Quelle est la mesure de l'angle $\\widehat{A'B'C'}$, en degrés ?**`, long: `Le segment $[AB]$ mesure $${v}\\text{ cm}$. On construit son image $[A'B']$ par ${tr}.\n**Quelle est la longueur $A'B'$, en cm ?**`, perim: `Un quadrilatère $ABCD$ a un périmètre de $${v}\\text{ cm}$. On construit son image $A'B'C'D'$ par ${tr}.\n**Quel est le périmètre de $A'B'C'D'$, en cm ?**` }[what];
return this._h3b_mk({
title: "Propriétés de conservation d'une rotation",
statement: st, answer: String(v), _hintLeakOk: true,
hint1: "La rotation fait « tourner » la figure sans la déformer : l'angle de la rotation ne change pas les dimensions de la figure.",
hint2: H2Cons,
solution: `Une rotation conserve ${({ aire: 'les aires', angle: 'les mesures des angles', long: 'les longueurs', perim: 'les longueurs, donc les périmètres' })[what]}.\nLa réponse est donc la même que pour la figure de départ : $${v}$.`,
_v: { k: 'G6.conserv', v }
});
};
const rotCoord = (ang) => () => {
let a, b; do { a = this.randInt(-4, 4); b = this.randInt(-4, 4); } while (a === 0 || b === 0 || Math.abs(a) === Math.abs(b));
const anti = Math.random() < 0.5;
const [X, Y] = ang === 180 ? [-a, -b] : (anti ? [-b, a] : [b, -a]);
const fig = this._h3b_grid({ xmin: -5, xmax: 5, ymin: -5, ymax: 5, u: 20, pts: [{ x: a, y: b, l: 'A' }] }).replace('<svg ', `<svg role="img" aria-label="Quadrillage gradué de -5 à 5 sur les deux axes, d'origine O, avec le point A(${a} ; ${b})." `);
return this._h3b_mk({
title: ang === 180 ? 'Rotation de 180° dans un repère' : 'Rotation de 90° dans un repère',
statement: `${fig}Dans un repère orthonormé d'origine $O$, on considère le point $A(${a} ; ${b})$.\n**Quelles sont les coordonnées de l'image $A'$ de $A$ par la rotation de centre $O$ et d'angle $${ang}^\\circ$${ang === 90 ? ' ' + sens(anti) : ''} ?** (réponse sous la forme $(x ; y)$)`,
answer: `(${X};${Y})`,
hint1: ang === 180 ? "Une rotation de $180^\\circ$ est une transformation que tu connais déjà : $O$ est alors le milieu de $[AA']$." : "Sur le quadrillage, trace le segment $[OA]$ et fais-le tourner d'un quart de tour : les déplacements horizontal et vertical s'échangent.",
hint2: ang === 180 ? "Rappel : la rotation de centre $O$ et d'angle $180^\\circ$ est la symétrie centrale de centre $O$." : H2Rot,
solution: ang === 180
? `La rotation d'angle $180^\\circ$ est la symétrie de centre $O$ : $O$ est le milieu de $[AA']$, donc les coordonnées sont changées en leurs opposées.\n$A'(${X} ; ${Y})$.`
: `Pour aller de $O$ à $A$ : $${a}$ horizontalement et $${b}$ verticalement. Un quart de tour ${anti ? 'anti-horaire' : 'horaire'} transforme ce déplacement en $${X}$ horizontalement et $${Y}$ verticalement (on peut vérifier sur le quadrillage que $OA' = OA$ et que $(OA) \\perp (OA')$).\n$A'(${X} ; ${Y})$.`,
_v: { k: 'G6.rotCoord', a, b, ang, anti, cx: 0, cy: 0 }
});
};
const ident = (hard) => () => {
const shapes = [[[1, 1], [2, 1], [2, 2], [3, 2], [3, 4], [1, 4]], [[1, 1], [4, 1], [4, 2], [2, 2], [2, 3], [1, 3]], [[1, 1], [3, 1], [1, 4]], [[1, 1], [3, 1], [4, 3], [1, 2]], [[1, 1], [2, 1], [2, 2], [4, 2], [4, 3], [1, 3]], [[1, 2], [3, 1], [4, 1], [4, 2], [2, 4]]];
const s0 = this.randChoice(shapes); const mx = Math.max(...s0.map(p => p[0])), my = Math.max(...s0.map(p => p[1]));
const ox = this.randInt(0, 5 - mx), oy = this.randInt(0, 5 - my); const F = s0.map(p => [p[0] + ox, p[1] + oy]);
const vx = -this.randInt(Math.min(...F.map(p => p[0])) + 1, Math.min(...F.map(p => p[0])) + 5), vy = -this.randInt(2, Math.min(...F.map(p => p[1])) + 5);
const kinds = hard ? ['rotA', 'rotH', 'symC', 'symY', 'symX', 'trans'] : ['trans', 'symY', 'symC', 'rotA'];
const k = this.randChoice(kinds);
const TF = { trans: p => [p[0] + vx, p[1] + vy], symY: p => [-p[0], p[1]], symX: p => [p[0], -p[1]], symC: p => [-p[0], -p[1]], rotA: p => [-p[1], p[0]], rotH: p => [p[1], -p[0]] };
const tf = TF[k];
const img = F.map(tf);
if (img.some(p => Math.abs(p[0]) > 5 || Math.abs(p[1]) > 5) || -vx - vy < 4) return ident(hard)();
const norm = P => { const a = Math.min(...P.map(p => p[0])), b = Math.min(...P.map(p => p[1])); return P.map(p => `${p[0] - a},${p[1] - b}`).sort().join(' '); };
const G = [p => [-p[1], p[0]], p => [-p[0], -p[1]], p => [p[1], -p[0]], p => [-p[0], p[1]], p => [p[0], -p[1]], p => [p[1], p[0]], p => [-p[1], -p[0]]];
if (G.some(g => norm(F.map(g)) === norm(F))) return ident(hard)();
const fig = this._h3b_grid({ xmin: -5, xmax: 5, ymin: -5, ymax: 5, u: 20, polys: [{ pts: F }, { pts: img, c: '#e11d48', fill: 'rgba(225, 29, 72, 0.15)' }], pts: [{ x: 0, y: 0, l: 'O', c: 'var(--text-main, #0f172a)', dx: -14, dy: -16 }] })
.replace('<svg ', `<svg role="img" aria-label="Quadrillage gradué de -5 à 5 sur les deux axes, d'origine O. ${[['bleue', F], ['rouge', img]].map(([c, P]) => `Figure ${c}, sommets : ${P.map((p) => `(${p.join(' ; ')})`).join(', ')}`).join('. ')}." `);
const lab = hard
? { rotA: "La rotation de centre $O$ d'angle $90^\\circ$ dans le sens anti-horaire", rotH: "La rotation de centre $O$ d'angle $90^\\circ$ dans le sens horaire", symC: 'La symétrie de centre $O$', symY: "La symétrie d'axe l'axe des ordonnées", symX: "La symétrie d'axe l'axe des abscisses", trans: 'Une translation' }
: { trans: 'Une translation', symY: 'Une symétrie axiale', symC: 'Une symétrie centrale', rotA: "Une rotation d'angle $90^\\circ$" };
const good = lab[k]; const others = this.shuffle(Object.keys(lab).filter(x => x !== k)).slice(0, 3).map(x => lab[x]);
return this._h3b_mk({
title: hard ? 'Identifier précisément une transformation' : 'Reconnaître une transformation', type: 'mcq',
statement: `${fig}La figure rouge est l'image de la figure bleue par une transformation.\n**Laquelle ?**`,
options: [good, ...others],
hint1: "Regarde si la figure a été « retournée » (comme dans un miroir) ou seulement déplacée / tournée, puis repère où est passé un sommet particulier par rapport à $O$.",
hint2: "Rappels : une translation fait glisser la figure sans la tourner ; une symétrie axiale la retourne ; une symétrie centrale (rotation de $180^\\circ$) la fait tourner d'un demi-tour autour du centre ; une rotation de $90^\\circ$ la fait tourner d'un quart de tour.",
solution: { trans: `La figure a glissé sans tourner ni se retourner (chaque point s'est déplacé de ${-vx} carreaux vers la gauche et ${-vy} vers le bas) : c'est une **translation**.`, symY: "La figure est retournée, comme dans un miroir placé sur l'axe des ordonnées : c'est la **symétrie axiale** d'axe l'axe des ordonnées.", symX: "La figure est retournée, comme dans un miroir placé sur l'axe des abscisses : c'est la **symétrie axiale** d'axe l'axe des abscisses.", symC: "La figure a fait un demi-tour autour de $O$ ($O$ est le milieu de chaque segment joignant un point à son image) : c'est la **symétrie centrale** de centre $O$ (rotation de $180^\\circ$).", rotA: "La figure a tourné d'un quart de tour autour de $O$, dans le sens anti-horaire : c'est la **rotation de centre $O$ d'angle $90^\\circ$** (sens anti-horaire).", rotH: "La figure a tourné d'un quart de tour autour de $O$, dans le sens horaire : c'est la **rotation de centre $O$ d'angle $90^\\circ$ dans le sens horaire**." }[k],
_v: { k: 'G6.ident', kind: k, hard: !!hard }
});
};
const angleRot = () => {
const n = this.randChoice([5, 6, 8, 9, 10, 12]); const m = this.randInt(2, n - 2);
const names = n <= 8 ? L.slice(0, n) : null;
const i = this.randInt(0, n - 1); const j = (i + m) % n;
const a = 360 * m / n;
const nom = { 5: 'pentagone', 6: 'hexagone', 8: 'octogone', 9: 'ennéagone', 10: 'décagone', 12: 'dodécagone' }[n];
return this._h3b_mk({
title: "Trouver l'angle d'une rotation",
statement: names
? `${this._h3b_figPolyReg(n, names)}$${names.join('')}$ est un ${nom} régulier de centre $O$, sommets nommés dans le sens anti-horaire.\n**Quel est l'angle (en degrés) de la rotation de centre $O$, dans le sens anti-horaire, qui transforme $${names[i]}$ en $${names[j]}$ ?**`
: `Un ${nom} régulier (${n} côtés) a pour centre $O$ ; ses sommets sont numérotés de 1 à ${n} dans le sens anti-horaire.\n**Quel est l'angle (en degrés) de la plus petite rotation de centre $O$, dans le sens anti-horaire, qui envoie le sommet ${i + 1} sur le sommet ${j + 1} ?**`,
answer: this._h3b_num(a, 4),
hint1: "Calcule d'abord l'angle au centre entre deux sommets consécutifs, puis compte de combien de « crans » on avance.",
hint2: "Rappel : les sommets d'un polygone régulier à $n$ côtés partagent le tour complet ($360^\\circ$) en $n$ angles au centre égaux.",
solution: `Angle au centre entre deux sommets consécutifs : $\\frac{360^\\circ}{${n}} = ${f(360 / n)}^\\circ$. On avance de $${m}$ cran${m > 1 ? 's' : ''} : $${m} \\times ${f(360 / n)} = ${f(a)}$.\nL'angle de la rotation est $${f(a)}^\\circ$.`,
_v: { k: 'G6.angleRot', n, m }
});
};
const AAp = () => {
const ang = this.randChoice([60, 90, 180, 60]); const OA = this.randChoice([3, 4, 5, 6, 7, 8, 2.5]);
const d = ang === 60 ? OA : ang === 90 ? OA * Math.SQRT2 : 2 * OA;
if (this._h3b_edge(d, 1)) return AAp();
return this._h3b_mk({
title: "Distance entre un point et son image par rotation",
statement: `Le point $A$ est à $${f(OA)}\\text{ cm}$ du point $O$. On note $A'$ l'image de $A$ par la rotation de centre $O$ et d'angle $${ang}^\\circ$.\n**Calculer la distance $AA'$, en cm${ang === 90 ? ', arrondie au dixième' : ''}.**`,
answer: this._h3b_num(d, 1),
hint1: `Le triangle $OAA'$ a deux côtés de même longueur (pourquoi ?) et un angle connu en $O$ : quelle est sa nature ?`,
hint2: H2Rot,
solution: ang === 60 ? `On a $OA' = OA$ et $\\widehat{AOA'} = 60^\\circ$ : le triangle $OAA'$ est isocèle en $O$ avec un angle de $60^\\circ$, il est donc **équilatéral**. Donc $AA' = OA = ${f(OA)}\\text{ cm}$.`
: ang === 90 ? `On a $OA' = OA = ${f(OA)}$ et $\\widehat{AOA'} = 90^\\circ$ : le triangle $OAA'$ est rectangle isocèle en $O$. D'après le théorème de Pythagore :\n$$AA'^2 = ${f(OA)}^2 + ${f(OA)}^2 = ${f(2 * OA * OA)}$$ donc $AA' = \\sqrt{${f(2 * OA * OA)}} \\approx ${f(+d.toFixed(1))}\\text{ cm}$.`
: `La rotation d'angle $180^\\circ$ est la symétrie de centre $O$ : $O$ est le milieu de $[AA']$, donc $AA' = 2 \\times ${f(OA)} = ${f(d)}\\text{ cm}$.`,
_v: { k: 'G6.AAp', ang, OA }
});
};
const invTri = () => {
const what = this.randChoice(['hyp', 'aire']); const tr = this.randChoice([[3, 4, 5], [9, 12, 15], [8, 15, 17], [12, 16, 20], ...(what === 'hyp' ? [[6, 8, 10], [5, 12, 13]] : [])]);
const ang = this.randChoice([50, 75, 110, 130]);
const ans = what === 'hyp' ? tr[2] : tr[0] * tr[1] / 2;
return this._h3b_mk({
title: 'Rotation et triangle rectangle',
statement: `Le triangle $ABC$ est rectangle en $A$ avec $AB = ${tr[0]}\\text{ cm}$ et $AC = ${tr[1]}\\text{ cm}$. Le triangle $A'B'C'$ est son image par la rotation de centre $O$ et d'angle $${ang}^\\circ$.\n**Calculer ${what === 'hyp' ? "la longueur $B'C'$, en cm" : "l'aire du triangle $A'B'C'$, en $\\text{cm}^2$"}.**`,
answer: String(ans),
hint1: what === 'hyp' ? "Calcule la longueur correspondante dans le triangle $ABC$ (il est rectangle), puis utilise une propriété de la rotation." : "Calcule l'aire du triangle $ABC$, puis utilise une propriété de la rotation.",
hint2: H2Cons,
solution: what === 'hyp'
? `Étape 1 : $ABC$ est rectangle en $A$ ; d'après le théorème de Pythagore, $BC^2 = ${tr[0]}^2 + ${tr[1]}^2 = ${tr[0] ** 2} + ${tr[1] ** 2} = ${tr[2] ** 2}$, donc $BC = ${tr[2]}\\text{ cm}$.\nÉtape 2 : la rotation conserve les longueurs, donc $B'C' = BC = ${tr[2]}\\text{ cm}$.`
: `Étape 1 : aire de $ABC$ : $\\frac{${tr[0]} \\times ${tr[1]}}{2} = ${ans}\\text{ cm}^2$.\nÉtape 2 : la rotation conserve les aires, donc l'aire de $A'B'C'$ est $${ans}\\text{ cm}^2$.`,
_v: { k: 'G6.invTri', a: tr[0], b: tr[1], what }
});
};
const rotCentre = () => {
let cx, cy; do { cx = this.randInt(-2, 2); cy = this.randInt(-2, 2); } while (!cx && !cy); const anti = Math.random() < 0.5;
let a, b, X, Y;
do { a = this.randInt(-4, 4); b = this.randInt(-4, 4); const dx = a - cx, dy = b - cy; [X, Y] = anti ? [cx - dy, cy + dx] : [cx + dy, cy - dx]; }
while ((a === cx && b === cy) || Math.abs(X) > 5 || Math.abs(Y) > 5 || (a === cx || b === cy) && Math.random() < 0.7);
const fig = this._h3b_grid({ xmin: -5, xmax: 5, ymin: -5, ymax: 5, u: 20, pts: [{ x: a, y: b, l: 'A' }, { x: cx, y: cy, l: 'Ω', c: 'var(--text-main, #0f172a)' }] })
.replace('<svg ', `<svg role="img" aria-label="Quadrillage gradué de -5 à 5 sur les deux axes, avec le centre Ω(${cx} ; ${cy}) et le point A(${a} ; ${b})." `);
return this._h3b_mk({
title: 'Rotation de 90° de centre quelconque (repère)',
statement: `${fig}Dans un repère orthonormé, on considère les points $\\Omega(${cx} ; ${cy})$ et $A(${a} ; ${b})$.\n**Quelles sont les coordonnées de l'image $A'$ de $A$ par la rotation de centre $\\Omega$ et d'angle $90^\\circ$ ${sens(anti)} ?** (réponse sous la forme $(x ; y)$)`,
answer: `(${X};${Y})`,
hint1: "Lis le déplacement de $\\Omega$ vers $A$ sur le quadrillage, fais-le tourner d'un quart de tour (les déplacements horizontal et vertical s'échangent, avec un changement de signe), puis repars de $\\Omega$.",
hint2: H2Rot.replace(/\$O\$/g, '$\\Omega$').replace("$OA' = OA$", "$\\Omega A' = \\Omega A$").replace("$\\widehat{AOA'}", "$\\widehat{A\\Omega A'}"),
solution: `De $\\Omega$ à $A$ : $${a - cx}$ horizontalement et $${b - cy}$ verticalement. Après un quart de tour ${anti ? 'anti-horaire' : 'horaire'}, ce déplacement devient $${X - cx}$ horizontalement et $${Y - cy}$ verticalement.\nOn repart de $\\Omega$ : $x = ${cx} + (${X - cx}) = ${X}$ et $y = ${cy} + (${Y - cy}) = ${Y}$.\n$A'(${X} ; ${Y})$.`,
_v: { k: 'G6.rotCoord', a, b, ang: 90, anti, cx, cy }
});
};
const compose = () => {
const a1 = this.randChoice([30, 40, 50, 60, 70, 80, 100, 120]), a2 = this.randChoice([20, 45, 90, 110, 130, 150]);
const s1 = Math.random() < 0.5, s2 = Math.random() < 0.5;
let tot = (s1 ? a1 : -a1) + (s2 ? a2 : -a2); tot = ((tot % 360) + 360) % 360;
if (tot === 0) return compose();
return this._h3b_mk({
title: 'Enchaîner deux rotations de même centre',
statement: `On applique à une figure la rotation de centre $O$ d'angle $${a1}^\\circ$ ${s1 ? 'dans le sens anti-horaire' : 'dans le sens horaire'}, puis la rotation de centre $O$ d'angle $${a2}^\\circ$ ${s2 ? 'dans le sens anti-horaire' : 'dans le sens horaire'}.\nOn obtient le même résultat avec une seule rotation de centre $O$ dans le sens anti-horaire.\n**Quel est son angle, en degrés, entre 0 et 360 ?**`,
answer: String(tot),
hint1: "Compte positivement les rotations dans le sens anti-horaire et négativement celles dans le sens horaire, puis ajoute un tour complet si le résultat est négatif.",
hint2: "Rappel : deux rotations de même centre s'enchaînent en une rotation de même centre dont l'angle est la somme des angles (comptés avec leur sens) ; tourner de $360^\\circ$ ramène au point de départ.",
solution: `En comptant le sens anti-horaire positivement : $${s1 ? a1 : -a1} + (${s2 ? a2 : -a2}) = ${(s1 ? a1 : -a1) + (s2 ? a2 : -a2)}$.\n${(s1 ? a1 : -a1) + (s2 ? a2 : -a2) < 0 ? `Le résultat est négatif : on ajoute un tour, $${(s1 ? a1 : -a1) + (s2 ? a2 : -a2)} + 360 = ${tot}$.\n` : ''}La rotation équivalente a pour angle $${tot}^\\circ$ (sens anti-horaire).`,
_v: { k: 'G6.compose', a1, a2, s1, s2 }
});
};
const rosace = () => {
const n = this.randChoice([5, 6, 8, 9, 10, 12, 15, 18, 20, 24]); const back = Math.random() < 0.5;
const a = 360 / n;
return this._h3b_mk({
title: 'Problème type brevet : construire une rosace',
statement: back
? `Pour dessiner une rosace avec un logiciel, Tom trace un motif puis répète l'instruction « tourner le motif de $${f(a)}^\\circ$ autour du centre $O$ » jusqu'à revenir exactement au motif de départ.\n**Combien de motifs différents compte la rosace ?**`
: `Pour dessiner une rosace de ${n} motifs identiques régulièrement répartis autour d'un centre $O$, Tom trace un premier motif puis applique plusieurs fois la même rotation de centre $O$.\n**Quel doit être l'angle de cette rotation, en degrés ?**`,
answer: back ? String(n) : this._h3b_num(a, 4),
hint1: back ? "Combien de fois faut-il tourner de cet angle pour faire exactement un tour complet ?" : "Les motifs se répartissent régulièrement sur un tour complet.",
hint2: "Rappel : un tour complet mesure $360^\\circ$ ; $n$ rotations successives d'angle $\\alpha$ correspondent à une rotation d'angle $n \\times \\alpha$.",
solution: back ? `Il faut $n$ rotations de $${f(a)}^\\circ$ pour faire un tour : $n \\times ${f(a)} = 360$, donc $n = \\frac{360}{${f(a)}} = ${n}$.\nLa rosace compte ${n} motifs.` : `Les ${n} motifs partagent le tour en ${n} angles égaux : $\\frac{360^\\circ}{${n}} = ${f(a)}^\\circ$.\nL'angle de la rotation est $${f(a)}^\\circ$.`,
_v: { k: 'G6.rosace', n, back }
});
};
const corde = () => {
const OA = this.randChoice([3, 4, 5, 6, 8, 10]); const ang = this.randChoice([40, 50, 70, 80, 100, 110, 140]);
const d = 2 * OA * Math.sin(ang / 2 * Math.PI / 180); if (this._h3b_edge(d, 1)) return corde();
return this._h3b_mk({
title: 'Défi : rotation et trigonométrie',
statement: `Le point $A$ est à $${OA}\\text{ cm}$ de $O$ et $A'$ est son image par la rotation de centre $O$ et d'angle $${ang}^\\circ$. On note $I$ le milieu de $[AA']$.\n**Calculer $AA'$, en cm, arrondie au dixième.**`,
answer: this._h3b_num(d, 1),
hint1: "Le triangle $OAA'$ est isocèle en $O$ : la droite $(OI)$ est à la fois médiane, hauteur et bissectrice. Travaille dans le triangle $OIA$, rectangle en $I$.",
hint2: H2Rot + " Dans un triangle rectangle, $\\sin = \\frac{\\text{côté opposé}}{\\text{hypoténuse}}$.",
solution: `Étape 1 : $OA' = OA$, donc $OAA'$ est isocèle en $O$ ; la médiane $(OI)$ est aussi hauteur et bissectrice : $OIA$ est rectangle en $I$ et $\\widehat{AOI} = \\frac{${ang}^\\circ}{2} = ${ang / 2}^\\circ$.\nÉtape 2 : $\\sin(${ang / 2}^\\circ) = \\frac{AI}{OA}$, donc $AI = ${OA} \\times \\sin(${ang / 2}^\\circ) \\approx ${f(+(d / 2).toFixed(3), 3)}$.\nÉtape 3 : $AA' = 2 \\times AI \\approx ${f(+d.toFixed(1))}\\text{ cm}$.`,
_v: { k: 'G6.corde', OA, ang }
});
};
const roue = () => {
const n = this.randChoice([8, 10, 12, 16, 18, 20, 24]); const st = 360 / n; const s = this.randInt(2, n - 2); const a = st * s;
const k = this.randInt(1, n); const j = ((k - 1 - s) % n + n) % n + 1;
if (2 * s === n || j === s) return roue();
return this._h3b_mk({
title: 'Problème type brevet : la grande roue',
statement: `Une grande roue porte ${n} nacelles régulièrement réparties, numérotées de 1 à ${n} dans le sens anti-horaire. La roue tourne de $${f(a)}^\\circ$ dans le sens anti-horaire autour de son centre.\n**Quel est le numéro de la nacelle qui se trouve maintenant à l'emplacement qu'occupait la nacelle n° ${k} ?**`,
answer: String(j),
hint1: `Calcule l'angle entre deux nacelles voisines, puis de combien de « places » chaque nacelle a avancé. La nacelle cherchée était donc ce nombre de places « avant » la n° ${k}.`,
hint2: "Rappel : les nacelles partagent le tour complet ($360^\\circ$) en angles égaux ; une rotation conserve l'écart entre les nacelles.",
solution: `Étape 1 : angle entre deux nacelles voisines : $\\frac{360^\\circ}{${n}} = ${f(st)}^\\circ$.\nÉtape 2 : $\\frac{${f(a)}}{${f(st)}} = ${s}$ : chaque nacelle avance de ${s} places (numéros croissants).\nÉtape 3 : la nacelle arrivée à la place n° ${k} est partie ${s} places avant : ${k} − ${s}${k - s <= 0 ? ` + ${n}` : ''} = ${j}.\nC'est la nacelle n° ${j}.`,
_v: { k: 'G6.roue', n, s, kk: k }
});
};
const MOTIFS = [
[[0.2, 0.1], [0.4, 0.1], [0.4, 0.5], [0.8, 0.5], [0.8, 0.9], [0.2, 0.9]],
[[0.2, 0.1], [0.35, 0.1], [0.35, 0.55], [0.85, 0.7], [0.2, 0.9]],
[[0.1, 0.85], [0.9, 0.85], [0.9, 0.65], [0.4, 0.65], [0.4, 0.1], [0.2, 0.1], [0.2, 0.65], [0.1, 0.65]],
[[0.12, 0.2], [0.72, 0.62], [0.25, 0.9]]
];
const coulA = { c: 'var(--primary, #2563eb)', fill: 'rgba(37, 99, 235, 0.5)', w: 1.6 };
const coulB = { c: '#059669', fill: 'rgba(16, 185, 129, 0.55)', w: 1.6 };
const coulN = { c: 'var(--text-main, #334155)', fill: 'rgba(100, 116, 139, 0.25)', w: 1.2 };
const figFrise = (M, kind, n, hl) => {
const c = 44, x0 = 8, y0 = 26; let s = '';
for (let i = 0; i < n; i++) {
const odd = i % 2 === 1;
const pts = M.map(([u, v]) => ({ x: x0 + (i + (kind !== 'T' && odd ? 1 - u : u)) * c, y: y0 + (kind === 'R' && odd ? v : 1 - v) * c }));
s += this._h3b_pg(pts, hl[0] === i + 1 ? coulA : hl[1] === i + 1 ? coulB : coulN) + this._h3b_tx(x0 + (i + 0.5) * c, 17, String(i + 1), { fs: 13 });
}
for (const y of [y0 - 3, y0 + c + 3]) s += this._h3b_ln({ x: x0, y }, { x: x0 + n * c, y }, { w: 1, c: '#94a3b8' });
return this._h3b_svg(2 * x0 + n * c, y0 + c + 10, s).replace('<svg ', `<svg role="img" aria-label="Frise de ${n} motifs de même forme, numérotés de gauche à droite. ${kind === 'T' ? 'Chaque motif dépasse en haut à droite' : `Les motifs impairs dépassent en haut à droite, les motifs pairs en ${kind === 'S' ? 'haut' : 'bas'} à gauche`}. Le motif ${hl[0]} est en bleu, le motif ${hl[1]} en vert." `);
};
const figPavage = (M, b0, hl) => {
const c = 48, x0 = 10, y0 = 10; let s = '';
const BL = [[1, 3], [3, 3], [1, 1], [3, 1]];
const pt = (b, q, u, v) => { const [X, Y] = [[u, v], [-v, u], [-u, -v], [v, -u]][q]; return { x: x0 + (BL[b][0] + X) * c, y: y0 + (4 - BL[b][1] - Y) * c }; };
for (let b = 0; b < 4; b++) for (let q = 0; q < 4; q++) {
const num = 4 * b + q + 1;
s += this._h3b_pg([[0, 0], [1, 0], [1, 1], [0, 1]].map(([u, v]) => pt(b, q, u, v)), { c: '#94a3b8', fill: 'none', w: 1 });
s += this._h3b_pg(M.map(([u, v]) => pt(b, q, u, v)), hl[0] === num ? coulA : hl[1] === num ? coulB : coulN);
const p = pt(b, q, 0.82, 0.18);
s += `<circle cx="${Math.round(p.x * 10) / 10}" cy="${Math.round(p.y * 10) / 10}" r="8" fill="#ffffff" stroke="#64748b" stroke-width="1" />` + this._h3b_tx(p.x, p.y + 3.8, String(num), { fs: 10.5, c: '#0f172a' });
}
const O = { x: x0 + BL[b0][0] * c, y: y0 + (4 - BL[b0][1]) * c };
s += `<circle cx="${O.x}" cy="${O.y}" r="9" fill="#ffffff" stroke="#b91c1c" stroke-width="1.4" />` + this._h3b_tx(O.x, O.y + 4.3, 'O', { fs: 12, c: '#b91c1c' });
return this._h3b_svg(2 * x0 + 4 * c, 2 * y0 + 4 * c, s, 280).replace('<svg ', `<svg role="img" aria-label="Pavage de 16 carreaux, en quatre blocs de quatre. Autour du point O : le carreau ${4 * b0 + 1} en haut à droite, le ${4 * b0 + 2} en haut à gauche, le ${4 * b0 + 3} en bas à gauche, le ${4 * b0 + 4} en bas à droite. Les autres blocs sont pareils : 1 à 4 en haut à gauche, 5 à 8 en haut à droite, 9 à 12 en bas à gauche, 13 à 16 en bas à droite. Le carreau ${hl[0]} est en bleu${hl[1] ? `, le carreau ${hl[1]} en vert` : ''}." `);
};
const ROSM = [[0.25, 0.1], [1, 0.2], [0.75, 0.85], [0.45, 0.7]];
const figRosace = (n, hl) => {
const R = 76, cx = 112, cy = 112, step = 360 / n, dep = 90 - step * 0.4; let s = '';
const P = (r, ang) => ({ x: cx + R * r * Math.cos(ang * Math.PI / 180), y: cy - R * r * Math.sin(ang * Math.PI / 180) });
for (let i = 0; i < n; i++) {
const th = dep + i * step;
s += this._h3b_pg(ROSM.map(([r, f]) => P(r, th + f * step * 0.9)), i + 1 === hl ? coulA : coulN);
const q = P(1.22, th + 0.45 * step * 0.9);
s += this._h3b_tx(q.x, q.y + 4.5, String(i + 1), { fs: 13 });
}
s += `<circle cx="${cx}" cy="${cy}" r="9" fill="#ffffff" stroke="#b91c1c" stroke-width="1.4" />` + this._h3b_tx(cx, cy + 4.3, 'O', { fs: 12, c: '#b91c1c' });
return this._h3b_svg(224, 224, s, 260).replace('<svg ', `<svg role="img" aria-label="Rosace autour du point O : motifs de même forme, régulièrement répartis, numérotés de 1 à ${n} dans le sens anti-horaire. Le motif ${hl} est en bleu." `);
};
const friseIdent = (hard) => () => {
const M = this.randChoice(MOTIFS); const kind = this.randChoice(hard ? ['S', 'R', 'S', 'R', 'T'] : ['T', 'S', 'R']);
const n = this.randInt(5, 7);
let a, b;
if (hard) { const pair = Math.random() < 0.2; do { a = this.randInt(1, n); b = this.randInt(1, n); } while (Math.abs(a - b) < 2 || (kind !== 'T' && ((a - b) % 2 === 0) !== pair)); }
else { a = this.randInt(1, n - 1); b = a + 1; if (Math.random() < 0.3) [a, b] = [b, a]; }
const nat = kind === 'T' || Math.abs(a - b) % 2 === 0 ? 'T' : kind;
const OPT = { T: 'Une translation', S: 'Une symétrie axiale', R: 'Une rotation de $180^\\circ$ (demi-tour)' };
const sol = {
T: `Les motifs ${a} et ${b} ont la même taille et la même orientation : on passe de l'un à l'autre en glissant, sans tourner ni retourner.${kind !== 'T' ? ' Les motifs intercalés sont orientés autrement, mais seuls les motifs comparés comptent.' : ''}\nC'est une **translation**.`,
S: `Le motif ${b} est le motif ${a} retourné, comme dans un miroir. L'axe est la droite verticale située à égale distance des deux motifs.\nC'est une **symétrie axiale**.`,
R: `Le motif ${b} est le motif ${a} tête en bas, sans effet miroir : il a fait un demi-tour autour du point situé au milieu des deux motifs.\nC'est une **rotation de $180^\\circ$**, autrement dit une symétrie centrale.`
};
return this._h3b_mk({
title: hard ? 'Identifier une transformation dans une frise (motifs éloignés)' : 'Identifier une transformation dans une frise', type: 'mcq',
statement: `${figFrise(M, kind, n, [a, b])}Les motifs de cette frise sont numérotés de 1 à ${n} (motif ${a} en bleu, motif ${b} en vert).\n**Quelle transformation permet de passer du motif ${a} au motif ${b} ?**`,
options: [OPT[nat], ...Object.values(OPT).filter(x => x !== OPT[nat]), 'Une homothétie de rapport $2$'],
hint1: "Compare l'orientation des deux motifs : le second est-il simplement déplacé, retourné comme dans un miroir, ou tête en bas ?",
hint2: "Rappel : même orientation, on glisse le motif ; effet miroir, on le retourne autour d'un axe ; tête en bas, on lui fait faire un demi-tour autour d'un point.",
solution: sol[nat],
_v: { k: 'G6.friseId', kind, a, b }
});
};
const friseImage = () => {
const M = this.randChoice(MOTIFS); const kind = this.randChoice(['T', 'S']); const n = this.randInt(7, 8);
if (kind === 'T') {
const s = this.randInt(1, 3); const p = this.randInt(1, n - s); let a; do { a = this.randInt(1, n - s); } while (a === p);
return this._h3b_mk({
title: 'Image d\'un motif par une translation dans une frise',
statement: `${figFrise(M, kind, n, [p, p + s])}Les motifs de cette frise sont numérotés de 1 à ${n}. On considère la translation qui transforme le motif ${p} en le motif ${p + s}.\n**Quel est le numéro de l'image du motif ${a} par cette translation ?**`,
answer: String(a + s),
hint1: "Une translation déplace tous les motifs de la même façon : compte de combien de motifs on avance.",
hint2: `Compte les motifs entre le motif ${p} et son image, puis fais le même déplacement en partant du motif ${a}.`,
solution: `Du motif ${p} au motif ${p + s}, on avance de $${s}$ motif${s > 1 ? 's' : ''}. Tous les motifs avancent de la même façon, donc l'image du motif ${a} est le motif $${a} + ${s} = ${a + s}$.`,
_v: { k: 'G6.friseImg', kind, a, s }
});
}
let p, q, a;
do {
p = this.randInt(1, n - 1); q = p + this.randChoice([1, 3, 5]); a = this.randInt(1, n);
} while (q > n || a === p || a === q || p + q - a < 1 || p + q - a > n);
const m = (p + q - 1) / 2;
return this._h3b_mk({
title: 'Image d\'un motif par une symétrie axiale dans une frise',
statement: `${figFrise(M, kind, n, [p, q])}Les motifs de cette frise sont numérotés de 1 à ${n}. On considère la symétrie axiale qui transforme le motif ${p} en le motif ${q}.\n**Quel est le numéro de l'image du motif ${a} par cette symétrie ?**`,
answer: String(p + q - a),
hint1: "L'axe est la droite verticale à égale distance des deux motifs donnés : repère-le, puis cherche le motif situé à la même distance de l'axe, de l'autre côté.",
hint2: `L'axe passe entre les motifs ${m} et ${m + 1}. Compte de combien de motifs le motif ${a} est éloigné de cet axe.`,
solution: `L'axe de la symétrie est vertical : il passe entre les motifs ${m} et ${m + 1}${q - p > 1 ? `, à égale distance des motifs ${p} et ${q}` : ''}.\nDeux motifs symétriques sont à la même distance de l'axe, donc la somme de leurs numéros est toujours $${p} + ${q} = ${p + q}$.\nL'image du motif ${a} est le motif $${p + q} - ${a} = ${p + q - a}$.`,
_v: { k: 'G6.friseImg', kind, a, p, q }
});
};
const rosaceFig = (hard) => () => {
const n = this.randChoice(hard ? [5, 6, 8, 9, 10, 12] : [3, 4, 5, 6, 8, 9, 10, 12]); const step = 360 / n;
if (!hard) {
const a = this.randInt(1, n - 1), fig = figRosace(n, a);
return this._h3b_mk({
title: "Lire l'angle d'une rosace",
statement: `${fig}Cette rosace est formée de motifs identiques, régulièrement répartis autour du point $O$ et numérotés dans le sens anti-horaire.\n**Quel est l'angle, en degrés, de la rotation de centre $O$, dans le sens anti-horaire, qui transforme le motif ${a} en le motif ${a + 1} ?**`,
answer: this._h3b_num(step, 2), _hintLeakOk: true,
hint1: "Compte les motifs : ils partagent le tour complet en angles égaux.",
hint2: "Rappel : un tour complet mesure $360^\\circ$ ; on le partage en autant d'angles égaux qu'il y a de motifs.",
solution: `La rosace compte ${n} motifs, régulièrement répartis sur un tour complet : l'angle cherché est $\\frac{360^\\circ}{${n}} = ${f(step)}^\\circ$.`,
_v: { k: 'G6.rosFig', hard: false, n }
});
}
const a = this.randInt(1, n); const cr = this.randInt(2, n - 1 > 2 ? n - 2 : 2);
const demiTour = cr * step === 180; const anti = demiTour || Math.random() < 0.6;
const img = ((a - 1 + (anti ? cr : -cr)) % n + n) % n + 1;
if (img === cr) return rosaceFig(true)();
return this._h3b_mk({
title: "Image d'un motif dans une rosace",
statement: `${figRosace(n, a)}Cette rosace est formée de ${n} motifs identiques, régulièrement répartis autour du point $O$ et numérotés dans le sens anti-horaire.\n**Quel est le numéro de l'image du motif ${a} par la rotation de centre $O$ et d'angle $${f(cr * step)}^\\circ$${demiTour ? '' : ' ' + sens(anti)} ?**`,
answer: String(img), _hintLeakOk: true,
hint1: "Calcule l'angle entre deux motifs voisins, puis cherche de combien de motifs la rotation fait avancer.",
hint2: `Rappel : un tour complet mesure $360^\\circ$ et il y a ${n} motifs. Attention au sens : les numéros augmentent dans le sens anti-horaire.`,
solution: `L'angle entre deux motifs voisins est $\\frac{360^\\circ}{${n}} = ${f(step)}^\\circ$. La rotation de $${f(cr * step)}^\\circ$ fait donc avancer de $\\frac{${f(cr * step)}}{${f(step)}} = ${cr}$ motifs ${anti ? 'dans le sens anti-horaire (les numéros augmentent)' : 'dans le sens horaire (les numéros diminuent)'}.\nEn partant du motif ${a}, on arrive au motif ${img}${(anti ? a + cr > n : a - cr < 1) ? (anti ? ` (après le motif ${n}, on repart du motif 1)` : ` (après le motif 1, on repart du motif ${n})`) : ''}.`,
_v: { k: 'G6.rosFig', hard: true, n, a, cr, anti }
});
};
const pavImage = () => {
const M = this.randChoice(MOTIFS); const b = this.randInt(0, 3); const q = this.randInt(0, 3);
const rot = this.randChoice([
{ d: 1, ang: 90, txt: `d'angle $90^\\circ$ ${sens(true)}`, how: 'fait passer au carreau suivant dans le sens anti-horaire' },
{ d: 3, ang: 90, txt: `d'angle $90^\\circ$ ${sens(false)}`, how: 'fait passer au carreau suivant dans le sens horaire' },
{ d: 2, ang: 180, txt: "d'angle $180^\\circ$", how: 'fait passer au carreau opposé par rapport à $O$' }
]);
const from = 4 * b + q + 1; const to = 4 * b + (q + rot.d) % 4 + 1;
const list = [0, 1, 2, 3].map(i => 4 * b + i + 1).join(', ');
return this._h3b_mk({
title: "Image d'un carreau par une rotation dans un pavage",
statement: `${figPavage(M, b, [from, 0])}Ce pavage est formé de 16 carreaux numérotés. Les quatre carreaux qui se touchent au point $O$ sont obtenus en faisant tourner un même motif autour de $O$.\n**Quel est le numéro de l'image du carreau ${from} par la rotation de centre $O$ ${rot.txt} ?**`,
answer: String(to), _hintLeakOk: true,
hint1: "Repère les quatre carreaux qui touchent $O$, puis regarde dans quel ordre ils se suivent quand on tourne autour de $O$.",
hint2: "Rappel : un quart de tour mesure $90^\\circ$ et un demi-tour $180^\\circ$. Le sens anti-horaire est le sens inverse des aiguilles d'une montre.",
solution: `Autour de $O$, les carreaux se suivent dans le sens anti-horaire : ${list}.\nLa rotation de centre $O$ et d'angle $${rot.ang}^\\circ$ ${rot.how}.\nL'image du carreau ${from} est donc le carreau ${to}.`,
_v: { k: 'G6.pavImg', b, q, d: rot.d }
});
};
const pavIdent = () => {
const M = this.randChoice(MOTIFS); const b = this.randInt(0, 3); const q = this.randInt(0, 3);
const trans = Math.random() < 0.3;
let bB = b, qB = q;
if (trans) { do { bB = this.randInt(0, 3); } while (bB === b); } else qB = (q + this.randInt(1, 3)) % 4;
const from = 4 * b + q + 1; const to = 4 * bB + qB + 1; const d = (qB - q + 4) % 4;
const OPT = {
anti: "La rotation de centre $O$ et d'angle $90^\\circ$ dans le sens anti-horaire",
hor: "La rotation de centre $O$ et d'angle $90^\\circ$ dans le sens horaire",
sym: 'La symétrie de centre $O$', tr: 'Une translation', ax: 'Une symétrie axiale'
};
const key = trans ? 'tr' : d === 1 ? 'anti' : d === 3 ? 'hor' : 'sym';
const sol = {
tr: `Les carreaux ${from} et ${to} ont la même orientation : on passe de l'un à l'autre en glissant, sans tourner ni retourner.\nC'est une **translation**.`,
anti: `Le carreau ${to} est le carreau ${from} tourné d'un quart de tour autour de $O$, sans effet miroir, dans le sens inverse des aiguilles d'une montre.\nC'est la **rotation de centre $O$ et d'angle $90^\\circ$ dans le sens anti-horaire**.`,
hor: `Le carreau ${to} est le carreau ${from} tourné d'un quart de tour autour de $O$, sans effet miroir, dans le sens des aiguilles d'une montre.\nC'est la **rotation de centre $O$ et d'angle $90^\\circ$ dans le sens horaire**.`,
sym: `Le carreau ${to} est le carreau ${from} tête en bas, sans effet miroir, et $O$ est au milieu des deux carreaux : c'est un demi-tour autour de $O$.\nC'est la **symétrie de centre $O$**.`
};
return this._h3b_mk({
title: 'Identifier une transformation dans un pavage', type: 'mcq',
statement: `${figPavage(M, b, [from, to])}Dans ce pavage, le carreau ${from} est en bleu et le carreau ${to} en vert.\n**Quelle transformation envoie le carreau ${from} sur le carreau ${to} ?**`,
options: [OPT[key], ...this.shuffle(Object.keys(OPT).filter(x => x !== key)).slice(0, 3).map(x => OPT[x])],
hint1: "Compare l'orientation des deux carreaux : le motif est-il simplement déplacé, retourné comme dans un miroir, ou a-t-il tourné ?",
hint2: "Si le motif a tourné, cherche d'un quart de tour ou d'un demi-tour, puis dans quel sens, en imaginant une épingle plantée en $O$.",
solution: sol[key],
_v: { k: 'G6.pavId', bA: b, qA: q, bB, qB }
});
};
const fam = {
1: [polyRot(false), conserv, rotCoord(180), ident(false), friseIdent(false)],
2: [rotCoord(90), polyRot(true), angleRot, ident(true), friseIdent(true), rosaceFig(false), pavImage],
3: [AAp, invTri, rotCentre, compose, ident(true), pavIdent, rosaceFig(true), friseImage],
4: [rosace, corde, roue, rotCentre]
};
const q = this._h3b_pick(fam[t]);
q.chapterId = 'G6'; q.tier = t;
return q;
},
_h3b_grid(o) {
const u = o.u || 22, pad = 18;
const W = (o.xmax - o.xmin) * u + 2 * pad, H = (o.ymax - o.ymin) * u + 2 * pad;
const P = (x, y) => ({ x: pad + (x - o.xmin) * u, y: H - pad - (y - o.ymin) * u });
let s = '';
for (let x = o.xmin; x <= o.xmax; x++) s += this._h3b_ln(P(x, o.ymin), P(x, o.ymax), { c: '#cbd5e1', w: x === 0 ? 1.6 : 0.8 });
for (let y = o.ymin; y <= o.ymax; y++) s += this._h3b_ln(P(o.xmin, y), P(o.xmax, y), { c: '#cbd5e1', w: y === 0 ? 1.6 : 0.8 });
if (o.axes !== false && o.xmin <= 0 && o.xmax >= 0 && o.ymin <= 0 && o.ymax >= 0) {
s += this._h3b_ln(P(o.xmin, 0), P(o.xmax, 0), { c: '#64748b', w: 1.4 }) + this._h3b_ln(P(0, o.ymin), P(0, o.ymax), { c: '#64748b', w: 1.4 });
s += this._h3b_tx(P(1, 0).x, P(1, 0).y + 14, '1', { fs: 11, fw: 600, c: '#64748b' }) + this._h3b_tx(P(0, 1).x - 9, P(0, 1).y + 4, '1', { fs: 11, fw: 600, c: '#64748b' });
}
for (const pl of (o.polys || [])) s += this._h3b_pg(pl.pts.map(p => P(p[0], p[1])), { c: pl.c || 'var(--primary, #2563eb)', fill: pl.fill || 'rgba(37, 99, 235, 0.15)', w: 2, dash: pl.dash });
for (const sg of (o.segs || [])) s += this._h3b_ln(P(sg[0][0], sg[0][1]), P(sg[1][0], sg[1][1]), { c: sg[2] || '#94a3b8', w: 1.4, dash: '4,3' });
for (const p of (o.pts || [])) {
const q = P(p.x, p.y);
s += this._h3b_dot(q, { c: p.c || '#e11d48', r: 3.5 }) + this._h3b_tx(q.x + (p.dx || 9), q.y - (p.dy || 7), p.l, { a: 'start', c: p.c || '#e11d48', fs: 13 });
}
return this._h3b_svg(Math.round(W), Math.round(H), s, Math.min(320, Math.round(W)));
},
_h3b_figPolyReg(n, names) {
const c = { x: 150, y: 105 }, R = 78; const P = [];
for (let i = 0; i < n; i++) { const a = Math.PI / 2 + 2 * Math.PI * i / n; P.push({ x: c.x + R * Math.cos(a), y: c.y - R * Math.sin(a) }); }
let s = this._h3b_pg(P);
for (const p of P) s += this._h3b_ln(c, p, { c: '#cbd5e1', w: 1, dash: '3,3' });
P.forEach((p, i) => { s += this._h3b_dot(p, { r: 2.5 }) + this._h3b_lbl(p, c, names[i], { d: 13 }); });
s += this._h3b_dot(c, { c: 'var(--text-main, #0f172a)' }) + this._h3b_tx(c.x + 10, c.y + 16, 'O');
s += `<path d="M ${c.x + 26} ${c.y} A 26 26 0 0 0 ${(c.x + 26 * Math.cos(1)).toFixed(1)} ${(c.y - 26 * Math.sin(1)).toFixed(1)}" fill="none" stroke="#e11d48" stroke-width="1.4" marker-end="url(#h3bArr)" />`;
const defs = `<defs><marker id="h3bArr" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#e11d48" /></marker></defs>`;
return this._h3b_svg(300, 210, defs + s, 280).replace('<svg ', `<svg role="img" aria-label="Polygone régulier de centre O. Ses ${n} sommets, dans le sens anti-horaire à partir du haut : ${names.join(', ')}." `);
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
erreur_G6() {
const cas = rnd(1, 3), [n, nomPoly] = pick([[5, 'pentagone'], [6, 'hexagone'], [9, 'ennéagone'], [10, 'décagone']].concat(cas > 1 ? [[8, 'octogone']] : []));
const u = 360 / n, m = rnd(2, Math.min(5, n - 2)), i = rnd(0, n - 1 - m), S = 'ABCDEFGHIJ'.slice(0, n), A = S[i], B = S[i + m], oubli = Math.random() < 0.5;
const [tour, parts] = cas > 1 ? [360, n] : oubli ? [360, n - 1] : [180, n], w = tour / parts, r = cas === 2 ? m + 1 : m, faux = cas === 3 ? w + m : r * w;
return {
type: 'relations', sujet: 'rotation et polygone régulier', intro: `Un ${nomPoly} régulier $${S}$ a pour centre $O$. Ses sommets sont nommés dans le sens anti-horaire. ${nom()} cherche l'angle de la rotation de centre $O$ qui transforme $${A}$ en $${B}$, dans ce sens.`, fausse: cas,
lignes: [
{ t: `Autour de $O$, il y a $${parts}$ angles égaux. D'un sommet au suivant, on tourne de $${tour} \\div ${parts} = ${w}^\\circ$.`, c: `${w} = 360/${n}` },
{ t: `De $${A}$ à $${B}$, on avance de $${r}$ rangs.`, c: `${r} = ${i + m}-${i}` },
{ t: `L'angle de la rotation est $${cas === 3 ? `${w} + ${m}` : `${r} \\times ${w}`} = ${faux}^\\circ$.`, c: `${faux} = ${r}*${w}` }
],
pourquoi: [oubli ? `Un ${nomPoly} a $${n}$ sommets, donc il y a $${n}$ angles égaux autour de $O$ : il ne faut pas oublier celui qui ramène au premier sommet.` : 'Un tour complet mesure $360^\\circ$, et non $180^\\circ$.',
`On compte un rang à chaque passage d'un sommet au suivant : $${A}$, le point de départ, ne compte pas. On avance donc de $${m}$ rangs.`,
`On tourne de $${u}^\\circ$ **à chaque rang** : on répète $${m}$ fois le même angle. C'est une multiplication, pas une addition.`][cas - 1],
correction: `D'un sommet au suivant, on tourne de $360 \\div ${n} = ${u}^\\circ$. De $${A}$ à $${B}$, on avance de $${m}$ rangs : $${m} \\times ${u} = ${m * u}^\\circ$.`,
demande: 'Quel est l\'angle de cette rotation, en degrés ?', reponse: m * u, cible: `${m}*360/${n}`,
indice: 'Place les sommets sur un cercle, puis contrôle chaque ligne à part : les angles égaux, le nombre de rangs, le dernier calcul.',
indice2: `Pose un doigt sur $${A}$ et avance d'un sommet à la fois jusqu'à $${B}$. De combien tourne-t-on à chaque fois ?`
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
const prenoms = G.atelier.prenoms;
const nb = G.atelier.nb;
const liste = G.atelier.liste;
const pl = G.atelier.pl;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const ordre = G.atelier.ordre;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const polygone = G.atelierFigures.polygone;
const ligne = G.atelierFigures.ligne;
const cercle = G.atelierFigures.cercle;
const rect = G.atelierFigures.rect;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const point = G.atelierFigures.point;
const fleche = G.atelierFigures.fleche;
const nom = G.atelierFigures.nom;
const cote = G.atelierFigures.cote;
const angle = G.atelierFigures.angle;
const code = G.atelierFigures.code;
const milieu = G.atelierFigures.milieu;
const prevues = (juste, l) => {
const vues = [juste];
return l.flatMap(([v, m]) => (Number.isFinite(v) && Math.abs(v) > 0.05 && !vues.some((x) => Math.abs(x - v) < 1e-9) ? (vues.push(v), [{ a: [1, 2, 3].map((n) => rep(+v.toFixed(n))).filter((x, i, t) => t.indexOf(x) === i), m }]) : []));
};
const sauf = (juste, l) => l.filter(([a], i) => a !== juste && l.findIndex((x) => x[0] === a) === i).map(([a, m]) => ({ a, m }));
const TOUR = 'L\'angle de la rotation dit de combien la figure tourne. Il ne remplace aucune mesure de la figure, et ne s\'y ajoute pas.';
const TRANSFORMATIONS = [
{ a: /homothétie/, m: 'Une homothétie de rapport $2$ double toutes les longueurs. Compare la taille des deux motifs.' },
{ a: /translation/, m: 'Une translation fait glisser la figure, sans la tourner ni la retourner. Compare un même coin des deux figures : est-il resté du même côté ?' },
{ a: /axiale|d'axe/, m: 'Une symétrie axiale retourne la figure, comme dans un miroir. Imagine la figure bleue sur un calque : faut-il retourner le calque pour la poser sur l\'autre ?' },
{ a: /180|centrale|symétrie de centre/, m: 'Après un demi-tour, la figure a la tête en bas. Regarde ton écran à l\'envers : la figure bleue prend-elle la position de l\'autre ?' },
{ a: /90/, m: 'Après un quart de tour, ce qui était en haut passe sur un côté. Suis un même coin, de la figure bleue à l\'autre : est-ce le cas ?' }
];
const DEPART = { fond: C.bleu, c: C.bleu, w: 2.2 }, IMAGE = { fond: C.rouge, c: C.rouge, w: 2.2 }, AIDE = { c: C.gris, w: 1.4, d: '4 4' }, CADRE = { c: C.gris, w: 0.8 }, V = { c: C.vert, w: 2 };
const NOIR = { g: 700, h: 1 }, BLEU = { c: C.bleu, g: 700, h: 1 }, ROUGE = { c: C.rouge, g: 700, h: 1 }, VERT = { c: C.vert, g: 700, h: 1 };
const SENS = { 1: 'anti-horaire', '-1': 'horaire' }, COMME = { 1: 'à l\'inverse des aiguilles d\'une montre', '-1': 'comme les aiguilles d\'une montre' };
const suite = (n, f) => Array.from({ length: n }, (_, k) => f(k));
const trait = (P, Q, o) => L(P[0], P[1], Q[0], Q[1], o);
const place = (P, x, y, s, o) => T(P[0] + x, P[1] + y, s, o);
const polaire = (d, a, O = [0, 0]) => [O[0] + d * Math.cos(a * Math.PI / 180), O[1] - d * Math.sin(a * Math.PI / 180)];
const arcFleche = (O, d, a, b, o = V) => { const P = suite(25, (k) => polaire(d, a + (b - a) * k / 24, O)); return ligne(P, o) + fleche(P[23], P[24], o); };
const sommets = (n, d, dep, s = 1, O = [0, 0]) => suite(n, (k) => polaire(d, dep + s * k * 360 / n, O));
const direction = (P, O = [0, 0]) => Math.atan2(O[1] - P[1], P[0] - O[0]) * 180 / Math.PI;
const tourne = (P, a, O = [0, 0]) => polaire(Math.hypot(P[0] - O[0], P[1] - O[1]), direction(P, O) + a, O);
const pale = (a, O, o) => polygone([polaire(8, a - 30, O), polaire(46, a - 8, O), polaire(60, a, O), polaire(46, a + 8, O), polaire(8, a + 30, O)], o);
const heure = (a) => `${(((90 - a) / 30 + 11) % 12 + 12) % 12 + 1} h`;
const drapeau = ([f, h, t], O, o) => { const F = polaire(46, f, O), g = (d) => polaire(d, h, F); return trait(F, g(32), { c: o.c, w: 3 }) + polygone([g(32), polaire(18, h - 90 * t, g(23)), g(14)], o); };
const ditDrapeau = ([f, h, t]) => `pied vers ${heure(f)}, hampe vers ${heure(h)}, toile à ${t > 0 ? 'droite' : 'gauche'}`;
const VENTS = [['nord', 'N'], ['nord-est', 'NE'], ['est', 'E'], ['sud-est', 'SE'], ['sud', 'S'], ['sud-ouest', 'SO'], ['ouest', 'O'], ['nord-ouest', 'NO']];
const versLe = (k) => (k === 2 || k === 6 ? `l'${VENTS[k][0]}` : `le ${VENTS[k][0]}`);
const PIECES = [[[0, 0], [0, 1], [0, 2], [1, 0]], [[0, 0], [0, 1], [0, 2], [1, 1], [1, 2]], [[0, 0], [0, 1], [0, 2], [0, 3], [1, 2]], [[0, 0], [0, 1], [0, 2], [0, 3], [1, 0]]];
const cale = (P) => { const x = Math.min(...P.map((c) => c[0])), y = Math.min(...P.map((c) => c[1])); return P.map((c) => [c[0] - x, c[1] - y]); };
const pivote = (P, k) => (k ? pivote(cale(P.map(([x, y]) => [y, -x])), k - 1) : P);
const haut = (P) => Math.max(...P.map((c) => c[1])) + 1, large = (P) => Math.max(...P.map((c) => c[0])) + 1;
const cases = (P, x0, y0, u, o) => P.map(([x, y]) => rect(x0 + x * u, y0 - (y + 1) * u, u, u, o)).join('');
const ditPiece = (P) => suite(haut(P), (i) => { const l = P.filter((c) => c[1] === haut(P) - 1 - i).map((c) => c[0] + 1).sort(); return `ligne ${i + 1}, ${l.length > 1 ? 'colonnes' : 'colonne'} ${liste(l)}`; }).join(' ; ');
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_G6(q, o) {
const S = String(q.statement).replace(/<svg[\s\S]*?<\/svg>/g, ' '), J = Number(String(q.answer).replace(',', '.')), lu = (r) => (S.match(r) || []).slice(1).map(Number), z = /\$ dans le sens horaire/.test(S) ? -1 : 1, mod = (x, n) => ((x % n) + n) % n;
const AUTRE = `C'est l'image dans l'autre sens. Ici, on tourne ${COMME[z]}.`, bonne = q.options ? String(q.options[q.correctIndex]) : '';
switch (q.title) {
case 'Identifier une transformation dans une frise': case 'Identifier une transformation dans une frise (motifs éloignés)': case 'Reconnaître une transformation': case 'Identifier précisément une transformation': case 'Identifier une transformation dans un pavage':
return [...(/90/.test(bonne) ? [{ a: /90/, m: 'C\'est bien un quart de tour, mais dans l\'autre sens. Suis un même coin, de la figure bleue à l\'autre, en tournant autour de $O$.' }] : []), ...(/d'axe/.test(bonne) ? [{ a: /d'axe/, m: 'La figure est bien retournée, mais pas par rapport à cet axe. Quel axe passe juste entre la figure bleue et son image ?' }] : []), ...TRANSFORMATIONS];
case 'Image d\'un point par rotation (hexagone)': case 'Image par rotation dans un polygone régulier': {
const noms = S.match(/\$([A-H]{5,8})\$/)[1], n = noms.length, i = noms.indexOf(S.match(/point \$([A-H])\$/)[1]), [al] = lu(/angle \$(\d+)\^/);
return [...sauf(bonne.replace(/\$/g, ''), [[noms[mod(i - z * al * n / 360, n)], AUTRE], [noms[i], 'C\'est le point de départ. Un sommet ne retrouve sa place qu\'après un tour complet.']]), { a: /./, m: `De $${noms[i]}$ au sommet voisin, on tourne déjà de $360 \\div ${n}$ degrés. Combien de fois faut-il avancer ainsi, et de quel côté ?` }];
}
case 'Rotation de 180° dans un repère': case 'Rotation de 90° dans un repère': case 'Rotation de 90° de centre quelconque (repère)': {
const [a, b] = lu(/A\((-?\d+) ; (-?\d+)\)/), [c, d] = [...lu(/Omega\((-?\d+) ; (-?\d+)\)/), 0, 0], x = a - c, y = b - d, pt = (u, v) => `(${c + u};${d + v})`, demi = /180\^/.test(S), O = c || d ? '\\Omega' : 'O', angle = `l'angle $\\widehat{A${O} A'}$ est droit`, SIGNE = 'Tu n\'as changé qu\'un seul signe : c\'est l\'image par une symétrie axiale. Ici, $O$ doit être le milieu de $[AA\']$.';
return sauf(q.answer, demi ? [[pt(x, y), 'C\'est le point $A$ lui-même. Après un demi-tour, il passe de l\'autre côté de $O$.'], [pt(-x, y), SIGNE], [pt(x, -y), SIGNE], ...[[-y, x], [y, -x]].map((P) => [pt(...P), 'C\'est l\'image par un quart de tour. Après un demi-tour, $O$ est le milieu de $[AA\']$.']), ...[[y, x], [-y, -x]].map((P) => [pt(...P), 'Tu as échangé les deux coordonnées. Place ce point sur le quadrillage : $O$ est-il le milieu de $[AA\']$ ?'])]
: [[pt(z * y, -z * x), `Le quart de tour est juste, mais dans l'autre sens. Ici, on tourne ${COMME[z]}.`], [pt(x, y), 'C\'est le point $A$ lui-même. Seul le centre de la rotation garde sa place.'], [pt(-x, -y), `C'est l'image par un demi-tour. Après un quart de tour, ${angle}.`], [`(${-z * y};${z * x})`, 'C\'est le déplacement à partir de $\\Omega$. Il reste à repartir des coordonnées de $\\Omega$.'], [`(${-z * b};${z * a})`, 'Tu as tourné autour de l\'origine du repère. Ici, le centre est $\\Omega$ : pars de ce point.'],
...[[y, x], [-y, -x]].map((P) => [pt(...P), `Tu as bien échangé les deux déplacements, mais un signe est faux. Place ce point : après un quart de tour, ${angle}.`]), ...[[-x, y], [x, -y]].map((P) => [pt(...P), 'Après un quart de tour, un déplacement horizontal devient vertical, et un déplacement vertical devient horizontal.'])]);
}
case 'Image d\'un carreau par une rotation dans un pavage': case 'Quarts de tour autour d\'un point': {
const [i] = lu(/carreau (\d+) par/), [al] = lu(/angle \$(\d+)\^/), base = 4 * Math.floor((i - 1) / 4), num = (k) => base + mod(i - 1 - base + k, 4) + 1;
return [...prevues(J, [[num(-z * al / 90), AUTRE], [i, 'C\'est le carreau de départ. Il ne retrouve sa place qu\'après un tour complet.'], [num(2), 'C\'est l\'image par un demi-tour. Combien de quarts de tour y a-t-il dans l\'angle de l\'énoncé ?'], [num(1), 'C\'est l\'image par un seul quart de tour. Combien y en a-t-il dans un demi-tour ?'], [num(3), 'C\'est l\'image par un seul quart de tour. Combien y en a-t-il dans un demi-tour ?']]), { a: /./, m: 'Le carreau de départ touche le point $O$, qui ne bouge pas. Son image touche donc $O$, elle aussi.' }];
}
case 'Propriétés de conservation d\'une rotation': case 'Conservation par rotation (Brevet)': {
const [al] = lu(/(?:angle|rotation de) \$(\d+)\^/);
return [...prevues(J, [al, J + al, Math.abs(J - al)].map((v) => [v, TOUR])), { a: /./, m: 'Décalque la figure, puis fais tourner le calque : la figure change de place. Ses longueurs, ses angles et son aire changent-ils ?' }];
}
case 'Angle de rotation d\'un polygone régulier': case 'Lire l\'angle d\'une rosace': case 'Problème type brevet : construire une rosace': {
const [al] = lu(/tourner le motif de \$([\d{},.]+)\^/).map(() => 360 / J), mots = /sommet/.test(S) ? 'sommets' : 'motifs', n = 360 / J;
return al ? prevues(J, [[180 / al, 'Un tour complet mesure $360^\\circ$, pas $180^\\circ$.'], [al, 'C\'est l\'angle entre deux motifs voisins. On demande le nombre de motifs.'], [J - 1, 'Tu as oublié le tout premier motif, tracé avant de tourner.'], [J + 1, 'Le dernier motif retombe sur le premier : il ne faut pas le compter deux fois.'], [360 - al, 'Tu as retiré l\'angle une seule fois. Cherche plutôt combien de fois il est contenu dans un tour.']])
: prevues(J, [[n, `C'est le nombre de ${mots}. L'angle cherché est l'une des parts, quand on partage un tour complet.`], [180 / n, 'Un tour complet mesure $360^\\circ$, pas $180^\\circ$.'], [360 / (n - 1), `Il y a autant de parts que de ${mots} : n'oublie pas celle qui va du dernier au premier.`], [360 / (n + 1), `Il y a autant de parts que de ${mots}. Tu en as compté une de trop.`], [360 - J, 'C\'est ce qui reste du tour quand on enlève une part. On demande une seule part.'], [mots === 'sommets' ? 180 - J : NaN, 'C\'est l\'angle entre deux côtés voisins du polygone. On demande l\'angle au centre.']]);
}
case 'Trouver l\'angle d\'une rotation': {
const n = (S.match(/\$([A-H]{5,8})\$/) || [])[1], u = 360 / (n ? n.length : lu(/(\d+) côtés/)[0]);
return prevues(J, [[u, 'C\'est l\'angle d\'un sommet à son voisin. Combien de fois faut-il avancer ainsi ?'], [360 - J, 'C\'est l\'angle dans l\'autre sens. Relis l\'énoncé : les sommets sont nommés dans le sens anti-horaire.'], [J + u, 'Tu as compté le sommet de départ. On compte un pas à chaque passage d\'un sommet au suivant.'], [J - u, 'Il manque un pas. Suis les sommets un par un, jusqu\'au point d\'arrivée compris.'], [J / u, 'C\'est le nombre de pas. Il reste à le multiplier par l\'angle d\'un pas.']]);
}
case 'Image d\'un motif dans une rosace': {
const [n] = lu(/formée de \$?(\d+)/), [i] = lu(/motif (\d+) par/), [al] = lu(/angle \$(\d+)\^/), k = al * n / 360, num = (x) => mod(x - 1, n) + 1;
return prevues(J, [[num(i - z * k), `C'est l'image dans l'autre sens. Les numéros augmentent dans le sens anti-horaire. Ici, on tourne dans le sens ${SENS[z]}.`], [i + z * k, `Il n'y a que $${n}$ motifs. Suis-les un par un : quel numéro vient ${z > 0 ? 'après' : 'avant'} le $${z > 0 ? n : 1}$ ?`], [k, 'C\'est le nombre de motifs dont on avance. Il reste à partir du motif de départ.'], [i, 'C\'est le motif de départ. Il ne retrouve sa place qu\'après un tour complet.'], [num(J + 1), 'Recompte, un motif à la fois : on compte « un » en arrivant sur le voisin du motif de départ.'], [num(J - 1), 'Recompte, un motif à la fois : on compte « un » en arrivant sur le voisin du motif de départ.']]);
}
case 'Problème type brevet : la grande roue': {
const [n] = lu(/porte (\d+) nacelles/), [i] = lu(/nacelle n° (\d+) \?/), k = mod(i - J, n), num = (x) => mod(x - 1, n) + 1;
return prevues(J, [[num(i + k), `C'est la place où la nacelle n° ${i} est arrivée. On cherche celle qui a pris sa place : d'où vient-elle ?`], [i - k, `Il n'y a pas de numéro négatif, ni de n° 0 : en reculant, le n° ${n} vient avant le n° 1.`], [i, 'Cette nacelle est partie : la roue n\'a pas fait un nombre entier de tours.'], [k, 'C\'est le nombre de places parcourues. Il reste à trouver d\'où vient la nacelle cherchée.'], [num(J + 1), 'Recompte les places une par une. On compte « une » en arrivant à la place voisine.'], [num(J - 1), 'Recompte les places une par une. On compte « une » en arrivant à la place voisine.']]);
}
case 'Enchaîner deux rotations de même centre': {
const [a, b] = [...S.matchAll(/angle \$(\d+)\^/g)].map((m) => +m[1]), CONTRE = 'Les deux rotations se font en sens contraires : la seconde revient en arrière. Leurs angles ne s\'ajoutent pas.', AVEC = 'Les deux rotations se font du même côté : la seconde continue la première. Leurs angles ne se retranchent pas.', e = Math.abs(a - b);
return prevues(J, [[360 - J, 'C\'est l\'angle si l\'on tourne dans le sens horaire. On demande le sens **anti-horaire**.'], [a + b, CONTRE], [360 - a - b, CONTRE], [e, AVEC], [360 - e, AVEC]]);
}
case 'Image d\'un motif par une translation dans une frise': case 'Image d\'un motif par une symétrie axiale dans une frise': {
const [p, r] = lu(/motif (\d+) en le motif (\d+)/), [i] = lu(/image du motif (\d+)/), g = /translation/.test(q.title), d = r - p;
return prevues(J, [[r, `C'est l'image du motif ${p}. On demande celle du motif ${i}.`], [i - d, g ? `Regarde de quel côté on glisse, du motif bleu au motif vert. Puis fais le même glissement à partir du motif ${i}.` : 'Tu as fait glisser le motif. Une symétrie l\'envoie de l\'autre côté de l\'axe, à la même distance.'], ...(g ? [[d, 'C\'est le nombre de motifs dont on avance. Il reste à partir du bon motif.']] : [[i + d, 'Tu as fait glisser le motif. Une symétrie l\'envoie de l\'autre côté de l\'axe, à la même distance.']]),
[i, 'C\'est le motif de départ. Aucun motif ne reste à sa place ici.'], ...[J + 1, J - 1].map((v) => [v, g ? 'Recompte : on compte « un » en arrivant sur le motif voisin.' : 'L\'axe passe entre deux motifs. Compte les motifs à partir de l\'axe, de chaque côté.'])]);
}
case 'Rotation et triangle rectangle': {
const [a, b] = lu(/AB = (\d+)[^$]*\$ et \$AC = (\d+)/), [al] = lu(/angle \$(\d+)\^/), h = Math.hypot(a, b);
return prevues(J, [...(J === h ? [[h * h, 'C\'est $BC^2$. Il reste à prendre la racine carrée.'], [a + b, 'Tu as ajouté les deux côtés de l\'angle droit. En ligne droite, de $B$ à $C$, c\'est plus court.'], [a * b / 2, 'C\'est l\'aire du triangle. On demande une longueur.']]
: [[a * b, 'C\'est l\'aire d\'un rectangle. Le triangle rectangle n\'en est que la moitié.'], [a + b + h, 'C\'est le périmètre du triangle. On demande son aire.'], [h, 'C\'est la longueur de l\'hypoténuse. On demande une aire.']]), [al, TOUR]]);
}
case 'Distance entre un point et son image par rotation': case 'Défi : rotation et trigonométrie': {
const r = o.nombres(S.match(/à \$([^$]*)\$ d/)[1])[0], [al] = lu(/angle \$(\d+)\^/), rad = Math.PI / 180, trigo = /milieu/.test(S), MOITIE = 'Quand on coupe le triangle isocèle $OAA\'$ en deux triangles rectangles, son angle en $O$ est lui aussi partagé en deux.', COS = 'Dans le triangle $OIA$, le côté $[AI]$ est en face de l\'angle en $O$. Est-ce le cosinus qu\'il faut utiliser ?';
return prevues(J, [[2 * r, 'On a $AA\' = 2 \\times OA$ seulement si $O$ est au milieu de $[AA\']$, donc après un demi-tour.'], [r, 'On a $AA\' = OA$ seulement si le triangle $OAA\'$ est équilatéral. Combien mesure son angle en $O$ ?'], [trigo || al === 90 ? NaN : r * Math.SQRT2, 'C\'est la distance pour un quart de tour. Relis l\'angle de la rotation.'], [al === 90 ? 2 * r * r : NaN, 'C\'est le carré de la distance. Il reste à prendre la racine carrée.'], [J / 2, 'C\'est la moitié de la distance cherchée : $AA\' = 2 \\times AI$, où $I$ est le milieu de $[AA\']$.'],
[2 * r * Math.sin(al * rad), MOITIE], [r * Math.sin(al * rad), MOITIE], ...(trigo ? [2, 1].map((k) => [k * r * Math.cos(al * rad / 2), COS]) : []), [2 * Math.PI * r * al / 360, 'C\'est la longueur de l\'arc de cercle, le trajet du point. On demande la distance en ligne droite.'], [al === 110 ? NaN : Math.abs(2 * r * Math.sin(al / 2)), 'Ta calculatrice est sans doute réglée en radians. Choisis les degrés.'], [al, TOUR]]);
}
case 'Défi : Deux quarts de tour': return prevues(J, [[72, 'C\'est l\'aire d\'un rectangle de $12$ cm sur $6$ cm. Le triangle n\'en est que la moitié.'], [18, 'C\'est l\'aire du triangle $OAA\'$. Le triangle $AA\'A\'\'$ en contient deux comme lui.'], [12, 'C\'est la longueur $AA\'\'$, en cm. On demande une aire.'], [144, 'C\'est l\'aire d\'un carré de côté $12$ cm. Fais une figure et place les trois points.']]);
case 'Trouver l\'erreur : rotation et polygone régulier': return [{ a: /\d/, m: 'Vérifie cette ligne à part : est-elle fausse, ou reprend-elle seulement un résultat faux trouvé plus haut ?' }];
case 'Corriger l\'erreur : rotation et polygone régulier': {
const u = 360 / { pentagone: 5, hexagone: 6, octogone: 8, ennéagone: 9, décagone: 10 }[S.match(/Un (\S+) régulier/)[1]];
return prevues(J, [[o.nombres(S.split('Ce travail')[0]).pop(), 'C\'est le résultat de l\'énoncé, et il est faux. Cherche quelle ligne contient l\'erreur, puis refais les calculs.'], [u, 'C\'est l\'angle d\'un sommet à son voisin. Combien de fois faut-il avancer ainsi ?'], [360 - J, 'C\'est ce qui reste pour finir le tour. On demande l\'angle déjà parcouru.'], [J + u, 'C\'est un pas de trop. On compte un pas à chaque passage d\'un sommet au suivant.'], [J - u, 'Il manque un pas. On compte un pas à chaque passage d\'un sommet au suivant.']]);
}
case 'Tourner sur une boussole': return [{ a: /./, m: 'D\'une direction à la suivante, il y a un huitième de tour. Compte ces pas, dans le sens demandé.' }];
case 'Un tour complet en combien de temps ?': return [{ a: /./, m: 'Commence par l\'unité : de combien de degrés cela tourne-t-il en une seule minute, ou en une seule seconde ?' }];
case 'Un triangle et son image': return [{ a: /./, m: 'Une rotation conserve les longueurs et les angles : reporte les trois données sur un seul des deux triangles.' }];
case 'Retrouver le centre de la rotation': return [{ a: /./, m: 'Ce numéro n\'est pas sur la figure. Les points sont numérotés de $1$ à $5$.' }];
case 'L\'hélice qui semble tourner à l\'envers': return [{ a: /./, m: 'Écris les angles après lesquels l\'hélice a exactement le même aspect. Lequel est le plus proche de l\'angle dont elle a tourné ?' }];
case 'Deux carrés qui se recouvrent': return [{ a: /./, m: 'Pas besoin de mesurer la partie commune : fais-la tourner autour de $O$, et regarde ce que ses copies recouvrent.' }];
case 'Combien de pétales différents ?': return [{ a: /./, m: 'Multiplie ce nombre de pétales par l\'angle. Obtiens-tu un nombre entier de tours, et est-ce la première fois ?' }];
case 'Un pixel dans une photo qui pivote': return [{ a: /./, m: 'Fais l\'essai avec une photo de $3$ lignes et $4$ colonnes : suis un pixel, et note son numéro de ligne et de colonne avant et après.' }];
case 'La roue de loterie': return [{ a: /./, m: 'Retire d\'abord les tours complets. Puis fais tourner la roue secteur par secteur : le repère, lui, ne bouge pas.' }];
case 'Deux chevaux sur un manège': return [{ a: /./, m: 'Calcule chaque trajet, sans arrondir trop tôt : c\'est une partie du périmètre d\'un cercle. Puis fais la différence.' }];
case 'Un point, son image et le centre': return [{ a: /./, m: 'Les deux côtés qui partent du centre ont la même longueur. Que sais-tu alors des deux autres angles du triangle ?' }];
}
return [];
},
familles_G6() {
return {
1: [
() => {
const s = pick([1, -1]), al = pick([60, 90, 120]), dep = pick([0, 180]), t = pick([1, -1]), D = [dep, 90, t], bon = [dep + s * al, 90 + s * al, t];
const l = melange([[bon, '', ''], [[dep - s * al, 90 - s * al, t], `Ce drapeau a bien tourné de $${al}^\\circ$, mais du mauvais côté. Dans le sens ${SENS[s]}, on tourne ${COMME[s]}.`, 'le drapeau a tourné du mauvais côté'],
[[dep + s * al, 90, t], 'Ce drapeau a changé de place sans tourner : sa hampe a gardé la même direction. Dans une rotation, toute la figure tourne.', 'la hampe n\'a pas tourné'],
[[dep + s * al, 90 + s * al, -t], 'Ce drapeau est retourné : la toile a changé de côté. Une rotation ne retourne jamais une figure.', 'la toile est de l\'autre côté de la hampe, le drapeau est retourné']]);
const n = l.findIndex((x) => x[0] === bon) + 1, W = 158, H = s > 0 ? 162 : 154, y0 = s > 0 ? 88 : 80;
const vue = (E, O, plus = '') => trait(O, polaire(46, dep, O), AIDE) + trait(O, polaire(46, E[0], O), AIDE) + drapeau(D, O, DEPART) + drapeau(E, O, IMAGE) + plus + point(O) + place(polaire(16, (dep + E[0]) / 2 + 180, O), 0, 5, 'O', NOIR);
const dessin = l.map(([E], i) => { const x = (i % 2) * W, y = Math.floor(i / 2) * H; return rect(x, y, W, H, CADRE) + T(x + 13, y + 20, i + 1, { g: 700, t: 16, c: C.vert }) + vue(E, [x + W / 2, y + y0]); }).join('');
const elimines = l.map((x, i) => (x[2] ? `• Dessin $${i + 1}$ : ${x[2]}.` : '')).filter(Boolean).join('\n');
return exo({
title: 'Le drapeau qui tourne', skill: 'Reconnaître l\'image d\'une figure par une rotation', answer: String(n),
statement: `Sur chaque dessin, un drapeau bleu et un drapeau rouge sont plantés autour d'un point $O$.${fig(`Quatre dessins, avec les directions d'un cadran de montre. Sur chacun, le même drapeau bleu : à partir de O, ${ditDrapeau(D)} de la hampe, en partant du pied. Le drapeau rouge change. ${l.map(([E], i) => `Dessin ${i + 1} : ${ditDrapeau(E)}`).join('. ')}.`, dessin)}Sur quel dessin le drapeau rouge est-il l'image du bleu par la rotation de centre $O$ et d'angle $${al}^\\circ$, dans le sens **${SENS[s]}** ? Écris son numéro.`,
hint1: 'Contrôle trois choses : le côté où l\'on tourne, la direction de la hampe et le côté de la toile.', hint2: `Autour de $O$, on tourne ${COMME[s]}. Le dessin $${l.findIndex((x) => /mauvais/.test(x[2])) + 1}$ est donc à éliminer.`,
solution: `Le drapeau entier tourne autour de $O$, ${COMME[s]} : le pied et la hampe tournent tous les deux de $${al}^\\circ$.${fig(`Le bon dessin, avec une flèche verte qui va du drapeau bleu au drapeau rouge : ${al}° dans le sens ${SENS[s]}.`, vue(bon, [0, 0], arcFleche([0, 0], 26, dep + s * 6, dep + s * (al - 8))))}${elimines}\n\nC'est donc le dessin $${n}$.`,
fautes: l.map((x, i) => ({ a: String(i + 1), m: x[1] })).filter((x) => x.m)
});
},
() => {
const [i, k, s] = cherche(() => [rnd(0, 7), rnd(1, 7), pick([1, -1])], (x) => x[1] !== 4), j = ((i - s * k) % 8 + 8) % 8, al = 45 * k;
const [qui, il, e] = pick([['Un robot tondeuse', 'Il', ''], ['Une caméra de surveillance', 'Elle', 'e'], ['Un drone', 'Il', ''], ['Une girouette', 'Elle', 'e'], ['Un robot aspirateur', 'Il', '']]), dir = (n) => 90 - 45 * n, O = [0, 0];
const rose = suite(8, (n) => trait(O, polaire(70, dir(n)), { c: C.gris, w: 1 }) + place(polaire(87, dir(n)), 0, 5, VENTS[n][1], n === i ? BLEU : n === j ? ROUGE : NOIR)).join('');
const chemin = suite(k, (n) => VENTS[((i - s * (n + 1)) % 8 + 8) % 8][0]);
return exo({
title: 'Tourner sur une boussole', skill: 'Trouver l\'angle d\'une rotation, dans un sens donné', answer: String(al),
statement: `${qui} est tourné${e} vers ${versLe(i)}. ${il} pivote sur place, dans le sens **${SENS[s]}**, jusqu'à être tourné${e} vers ${versLe(j)}.${fig(`Boussole à huit directions, réparties régulièrement. Dans le sens horaire, à partir du haut : ${VENTS.map((v) => v[0]).join(', ')}. Une flèche bleue part du centre vers ${versLe(i)}, une flèche rouge en pointillés vers ${versLe(j)}.`, rose + fleche(O, polaire(68, dir(i)), { c: C.bleu, w: 4 }) + fleche(O, polaire(68, dir(j)), { c: C.rouge, w: 3, d: '6 5' }) + point(O))}De quel angle a-t-${il.toLowerCase()} tourné, en degrés ?`,
hint1: 'Les huit directions partagent un tour complet en huit angles égaux. Combien mesure chacun ?', hint2: `$360 \\div 8 = 45$. Maintenant, compte les pas de $45^\\circ$ en tournant ${COMME[s]}.`,
solution: `Les huit directions partagent le tour en huit angles égaux : $360 \\div 8 = 45$, donc $45^\\circ$ d'une direction à la suivante.\n\nÀ partir ${i === 2 || i === 6 ? 'de l\'' : 'du '}${VENTS[i][0]}, dans le sens ${SENS[s]}, on trouve : ${chemin.join(', ')}. Cela fait $${k}$ pas.\n\n${il} a tourné de $${k} \\times 45 = ${al}$ degrés.`,
fautes: prevues(al, [[360 - al, `C'est l'angle dans l'autre sens. Relis l'énoncé : ${il.toLowerCase()} tourne ${COMME[s]}.`], [k, 'C\'est le nombre de pas. Il reste à trouver l\'angle d\'un pas, puis à multiplier.'],
[al + 45, 'Tu as compté la direction de départ. On compte un pas à chaque passage d\'une direction à la suivante.'], [al - 45, 'Recompte les pas, jusqu\'à la direction d\'arrivée comprise.']])
});
},
() => {
const P = pick(PIECES), k = pick([1, 2, 3, 0]), base = pivote(cale(pick([P, P.map(([x, y]) => [-x, y])])), rnd(0, 3)), A = k ? pivote(base, k) : pivote(cale(base.map(([x, y]) => [-x, y])), rnd(0, 3)), u = 21;
const nom = (n) => `$${n}$ fois`, NON = 'C\'est impossible', dx = u * 4 + 60, bas = u * 4;
const faux = (n) => (k === 0 ? `Après $${n}$ ${pl(n, 'appui')}, la pièce n'a pas cette forme. Suis le contour des deux pièces, en partant de la même case : tourne-t-on du même côté ?`
: n === 2 ? 'Après deux appuis, la pièce a fait un demi-tour. Regarde ton écran à l\'envers : la pièce bleue prend-elle la place de la rouge ?'
: k === 2 ? `Après $${n}$ ${pl(n, 'appui')}, la grande barre aurait changé de direction : ${haut(base) > large(base) ? 'verticale, elle deviendrait horizontale' : 'horizontale, elle deviendrait verticale'}. Compare les deux pièces.`
: `C'est le bon nombre de quarts de tour dans le sens **anti-horaire**. Le bouton, lui, fait tourner la pièce ${COMME[-1]}.`);
const trois = [1, 2, 3].map((n) => { const Q = pivote(base, n), x = (n - 1) * 84; return cases(Q, x, 60, 15, n === k ? IMAGE : { fond: C.gris, c: C.gris, w: 1.4 }) + T(x + large(Q) * 7.5, 78, n, { t: 13 }); }).join('');
return qcm({
title: 'Faire tourner une pièce de jeu', skill: 'Reconnaître une rotation ou un retournement',
statement: `Dans un jeu vidéo, chaque appui sur un bouton fait tourner la pièce d'un quart de tour, dans le sens **horaire**.${fig(`Deux pièces formées de carrés, décrites ligne par ligne, de haut en bas. Pièce bleue, au départ : ${ditPiece(base)}. Pièce rouge, à l'arrivée : ${ditPiece(A)}.`, cases(base, 0, bas, u, DEPART) + cases(A, dx, bas, u, IMAGE) + fleche([u * 4 + 14, bas - u * 1.5], [dx - 14, bas - u * 1.5], { c: C.encre }) + T(large(base) * u / 2, bas + 20, 'départ', BLEU) + T(dx + large(A) * u / 2, bas + 20, 'arrivée', ROUGE))}Combien de fois faut-il appuyer, au minimum, pour passer de la pièce bleue à la rouge ?`,
bon: k ? nom(k) : NON, faux: melange([1, 2, 3, 0].filter((n) => n !== k).map((n) => (n ? [nom(n), faux(n)] : [NON, 'La pièce n\'est pas retournée. Décalque la pièce bleue : en tournant le calque, sans le retourner, on peut le poser sur la rouge.']))),
hint1: 'Imagine la pièce bleue sur un calque. Peut-on la poser sur la rouge en tournant le calque, sans le retourner ?', hint2: 'À chaque appui, ce qui est en haut passe à droite, et ce qui est à droite passe en bas. Dessine la pièce après un appui.',
solution: `On dessine la pièce après $1$, $2$ et $3$ appuis.${fig(`La pièce de départ après 1, 2 et 3 quarts de tour dans le sens horaire. ${[1, 2, 3].map((n) => `Après ${n} : ${ditPiece(pivote(base, n))}`).join('. ')}.`, trois)}${k ? `La pièce rouge apparaît après $${k}$ ${pl(k, 'appui')}, soit une rotation de $${90 * k}^\\circ$ dans le sens horaire. Il faut donc appuyer $${k}$ fois.` : 'Aucune de ces positions n\'est celle de la pièce rouge, et un quatrième appui ramène au départ. La pièce rouge est **retournée**, comme dans un miroir. C\'est donc impossible avec ce bouton.'}`
});
},
() => {
const O = pick(['K', 'I', 'O', 'R']), al = cherche(() => 5 * rnd(5, 34), (x) => x !== 90), s = pick([1, -1]), sens = pick([`dans le sens ${SENS[s]}`, COMME[s]]), cas = rnd(0, 3), demi = cas === 3 && rnd(0, 1), [de, dit] = demi ? pick([['d\'un demi-tour', 'un demi-tour, c\'est $180^\\circ$'], ['de $180^\\circ$', '$180^\\circ$']]) : pick([['d\'un quart de tour', 'un quart de tour, c\'est $90^\\circ$'], [`de $${al}^\\circ$`, `$${al}^\\circ$`]]);
const NOMS = ['Le centre', 'L\'angle', 'Le sens', 'Rien ne manque'], phrase = ['J\'ai tourné la figure', cas === 1 ? '' : ` ${de}`, cas ? ` autour du point $${O}$` : '', cas === 2 || demi ? '' : `, ${sens}`].join('');
const donne = [`Le centre est donné : c'est le point $${O}$.`, `L'angle est donné : ${dit}.`, `Le sens est donné : on tourne ${sens}.`];
const non = (i) => (i === 3 ? 'Essaie de placer l\'image avec cette phrase seule. Tu devras deviner quelque chose : quoi ?' : i === 2 && demi ? 'Essaie dans les deux sens : après un demi-tour, on arrive au même endroit. Le sens n\'est donc pas utile ici.' : donne[i]);
const [p, ami] = prenoms(2).map((x) => x.nom);
return qcm({
title: 'Il manque peut-être une information', skill: 'Décrire une rotation par son centre, son angle et son sens',
statement: `Au téléphone, ${p} décrit une rotation à ${ami} :\n\n« ${phrase}. »\n\nAvec la même figure sous les yeux, ${ami} veut placer l'image. Que manque-t-il dans ce message ?`,
bon: NOMS[cas], faux: melange([0, 1, 2, 3].filter((i) => i !== cas).map((i) => [NOMS[i], non(i)])),
hint1: 'Une rotation se décrit avec trois informations. Lesquelles ?', hint2: 'Cherche dans la phrase : autour de quel point ? de combien ? de quel côté ?',
solution: `On cherche les trois informations dans la phrase.\n\n${[0, 1, 2].map((i) => `• ${NOMS[i]} : ${i === cas ? '**absent**' : i === 2 && demi ? 'inutile, car un demi-tour mène au même endroit dans les deux sens' : [`le point $${O}$`, dit, sens][i]}.`).join('\n')}\n\n${cas === 3 ? `Rien ne manque : ${ami} peut placer l'image.` : `${NOMS[cas]} manque : ${ami} ne peut pas placer l'image.`}`
});
}
],
2: [
() => {
const [quoi, il, TT, u] = pick([['Le restaurant d\'une tour panoramique tourne sur lui-même', 'il', [60, 72, 90, 120], 'minute'], ['Un manège tourne', 'il', [20, 24, 30, 36, 40], 'seconde'], ['La lampe d\'un phare tourne', 'elle', [12, 15, 18, 20], 'seconde'], ['Le plateau d\'un four à micro-ondes tourne', 'il', [12, 15, 18], 'seconde'], ['Le bouton d\'un minuteur de cuisine revient à zéro en tournant', 'il', [60], 'minute']]);
const D = pick(TT), p = 360 / D, t = cherche(() => rnd(3, D - 2), (x) => 2 * x !== D && x !== p && p * x !== D), al = p * t, versAngle = rnd(0, 1), Il = il[0].toUpperCase() + il.slice(1), us = `${u}s`;
return exo({
title: 'Un tour complet en combien de temps ?', skill: 'Relier la durée et l\'angle d\'une rotation', answer: String(versAngle ? al : t),
statement: `${quoi}, toujours à la même vitesse. ${Il} fait un tour complet en $${D}$ ${us}. ${versAngle ? `De quel angle tourne-t-${il} en $${t}$ ${us}, en degrés ?` : `Combien de ${us} lui faut-il pour tourner de $${al}^\\circ$ ?`}`,
hint1: 'Un tour complet, c\'est combien de degrés ? C\'est la donnée qui n\'est pas écrite.', hint2: `Cherche l'angle parcouru en une seule ${u} : $360 \\div ${D}$.`,
solution: `Un tour complet, c'est $360^\\circ$, en $${D}$ ${us}. En une ${u}, ${il} tourne de $360 \\div ${D} = ${p}$ degrés.\n\n${versAngle ? `En $${t}$ ${us} : $${t} \\times ${p} = ${al}$. ${Il} tourne de $${al}^\\circ$.` : `Combien de fois $${p}^\\circ$ dans $${al}^\\circ$ ? $${al} \\div ${p} = ${t}$. Il lui faut donc $${t}$ ${us}.`}`,
fautes: versAngle ? prevues(al, [[360 - al, 'C\'est l\'angle qui reste à parcourir pour finir le tour.'], [p, `C'est l'angle parcouru en une seule ${u}. Il reste à trouver celui de $${t}$ ${us}.`], [360 / t, `Tu as partagé le tour en $${t}$. Mais le tour complet dure $${D}$ ${us}.`], [t, 'C\'est la durée. Une seconde, ou une minute, ne correspond pas à un degré : cherche d\'abord cet angle.'], [D - t, 'C\'est la durée qui reste pour finir le tour. On demande un angle.']])
: prevues(t, [[D - t, 'C\'est la durée qui reste pour finir le tour, après cet angle.'], [al / D, `Tu as divisé l'angle par la durée du tour. Cherche plutôt l'angle parcouru en une ${u}.`], [p, `C'est l'angle parcouru en une ${u}. Combien de fois est-il contenu dans $${al}^\\circ$ ?`], [360 / al, 'Tu as divisé le tour par cet angle. Le résultat dit combien de fois l\'angle tient dans un tour, pas une durée.']])
});
},
() => {
const N = [...pick(['ABC', 'EFG', 'RST', 'KLM', 'IJK'])], s = pick([1, -1]), al = pick([70, 80, 100, 110, 120]), long = rnd(0, 1), rad = Math.PI / 180, sin = (x) => Math.sin(x * rad);
const m = cherche(() => (long ? [rnd(5, 13), rnd(5, 13), rnd(5, 13)] : ((x, y) => [x, y, 180 - x - y])(rnd(36, 84), rnd(36, 84))), ([a, b, c]) => (long ? Math.max(a, b, c) * 2 < a + b + c - 3 : c > 35 && c < 90) && new Set([a, b, c]).size === 3 && ![a, b, c].includes(60) && ![a, b, c].includes(al) && a + b !== al);
const [a, b, c] = long ? m : [sin(m[2]), sin(m[0]), sin(m[1])], x2 = (a * a + c * c - b * b) / (2 * a), brut = [[0, 0], [a, 0], [x2, -Math.sqrt(c * c - x2 * x2)]], g = milieu(...brut), e = (long ? 96 : 104) / Math.max(a, b, c);
const place3 = (ph, d, dir) => brut.map((P) => { const Q = tourne([(P[0] - g[0]) * e, (P[1] - g[1]) * e], ph), O = polaire(d, dir); return [O[0] + Q[0], O[1] + Q[1]]; });
const dep = 90 - s * al / 2, ecart = (P) => ((direction(P) - dep) % 360 + 540) % 360 - 180;
const X = cherche(() => place3(5 * rnd(0, 71), rnd(80, 104), dep), (t) => t.every((P) => Math.abs(ecart(P)) < al / 2 - 8 && Math.hypot(...P) > 34 && t.every((Q) => { const R = tourne(Q, s * al); return Math.hypot(P[0] - R[0], P[1] - R[1]) > 44; }))), Y = X.map((P) => tourne(P, s * al)), gx = milieu(...X), gy = milieu(...Y);
const [i, j, k] = tire([0, 1, 2], 3), u = long ? ' cm' : '°', P = m[0] + m[1] + m[2], cotes = (t) => [N[t], N[(t + 1) % 3]], im = (l) => l.map((z) => `${z}'`).join(''), autour = (t) => [N[(t + 2) % 3], N[t], N[(t + 1) % 3]];
const mesure = (t, Z, G0, s0, o) => (long ? cote(Z[t], Z[(t + 1) % 3], s0, G0, { t: 13, ...o }) : angle(Z[t], Z[(t + 1) % 3], Z[(t + 2) % 3], s0, { r: m[t] < 50 ? 21 : 15, c: o.c }));
const quoi = (t, im1) => (long ? `le côté [${im1 ? im(cotes(t)) : cotes(t).join('')}]` : `l'angle en ${N[t]}${im1 ? '\'' : ''}`), T0 = N.join(''), T1 = im(N), bleu = rnd(0, 1), [su, si] = bleu ? [T0, T1] : [T1, T0];
const but = long ? `$[${bleu ? cotes(k).join('') : im(cotes(k))}]$` : `$\\widehat{${bleu ? autour(k).join('') : im(autour(k))}}$`;
const dessin = polygone(X, DEPART) + polygone(Y, IMAGE) + mesure(i, X, gx, m[i] + u, { c: C.bleu }) + mesure(j, Y, gy, m[j] + u, { c: C.rouge }) + (bleu ? mesure(k, X, gx, '?', { c: C.bleu }) : mesure(k, Y, gy, '?', { c: C.rouge }))
+ X.map((p, t) => nom(p, N[t], gx, BLEU)).join('') + Y.map((p, t) => nom(p, `${N[t]}'`, gy, ROUGE)).join('') + point([0, 0]) + T(0, 20, 'O', NOIR);
return exo({
title: 'Un triangle et son image', skill: 'Utiliser ce qu\'une rotation conserve', answer: String(m[k]),
statement: `Le triangle rouge $${T1}$ est l'image du triangle bleu $${T0}$ par la rotation de centre $O$ et d'angle $${al}^\\circ$, dans le sens ${SENS[s]}.${fig(`Un point O, un triangle bleu ${T0} et son image rouge ${T1}. Mesures écrites : ${m[i]}${u} sur ${quoi(i, 0)} et ${m[j]}${u} sur ${quoi(j, 1)}. Un point d'interrogation est placé sur ${quoi(k, !bleu)}.`, dessin)}${long ? `Le périmètre du triangle $${si}$ est $${P}$ cm. Combien mesure le côté ${but}, en cm ?` : `Combien mesure l'angle ${but}, en degrés ?`}`,
hint1: 'Une rotation conserve les longueurs et les angles. Reporte toutes les données sur un seul triangle.', hint2: long ? `Dans le triangle $${su}$, deux côtés mesurent $${m[i]}$ cm et $${m[j]}$ cm. Quel est son périmètre ?` : `Dans le triangle $${su}$, deux angles mesurent $${m[i]}^\\circ$ et $${m[j]}^\\circ$. Que vaut la somme des trois angles ?`,
solution: long ? `Une rotation conserve les longueurs. Les triangles $${T0}$ et $${T1}$ ont donc les mêmes côtés, et le même périmètre : $${P}$ cm.\n\nDans le triangle $${su}$, deux côtés mesurent $${m[i]}$ cm et $${m[j]}$ cm. Le troisième mesure $${P} - ${m[i]} - ${m[j]} = ${m[k]}$ cm.\n\nLe côté ${but} mesure $${m[k]}$ cm.`
: `Une rotation conserve les angles. Dans le triangle $${su}$, deux angles mesurent donc $${m[i]}^\\circ$ et $${m[j]}^\\circ$.\n\nLa somme des angles d'un triangle est $180^\\circ$ : $180 - ${m[i]} - ${m[j]} = ${m[k]}$.\n\nL'angle ${but} mesure $${m[k]}^\\circ$. L'angle de la rotation, $${al}^\\circ$, ne sert pas ici.`,
fautes: prevues(m[k], [[P - m[i], long ? 'Tu n\'as retiré qu\'un côté du périmètre. L\'autre mesure est écrite sur l\'autre triangle.' : 'Tu n\'as retiré qu\'un seul angle. L\'autre mesure est écrite sur l\'autre triangle.'], [P - m[j], long ? 'Tu n\'as retiré qu\'un côté du périmètre. L\'autre mesure est écrite sur l\'autre triangle.' : 'Tu n\'as retiré qu\'un seul angle. L\'autre mesure est écrite sur l\'autre triangle.'],
[m[i] + m[j], long ? 'C\'est la somme des deux côtés connus. Il reste à la comparer au périmètre.' : 'C\'est la somme des deux angles connus. Il reste à la comparer à la somme des trois angles.'], [al, 'C\'est l\'angle de la rotation : il dit de combien on tourne, pas combien mesure un angle ou un côté du triangle.'], [m[i], `C'est la mesure écrite sur ${quoi(i, 0).replace(/([[\]A-Z']+)$/, '$$$1$$')}. Ce n'est pas l'élément qui correspond au point d'interrogation.`], [m[j], `C'est la mesure écrite sur ${quoi(j, 1).replace(/([[\]A-Z']+)$/, '$$$1$$')}. Ce n'est pas l'élément qui correspond au point d'interrogation.`]])
});
},
() => {
const [O, A] = pick([['O', 'A'], ['I', 'M'], ['K', 'P'], ['O', 'B'], ['R', 'S']]), b = cherche(() => rnd(33, 75), (x) => x !== 60 && x !== 45), al = 180 - 2 * b, s = pick([1, -1]), base = rnd(0, 1), dep = pick([0, 90, 180, 270]) + rnd(-20, 20), Z = [0, 0], P = polaire(110, dep), Q = polaire(110, dep + s * al), g = milieu(Z, P, Q);
const ang = (l) => `$\\widehat{${l}}$`, B = ang(`${O}${A}${A}'`), R = ang(`${A}${O}${A}'`), dessin = polygone([Z, P, Q], { fond: C.gris, f: 0.1, w: 1.8 }) + angle(Z, P, Q, base ? `${al}°` : '?', { r: al < 50 ? 34 : al > 110 ? 16 : 22, c: C.vert }) + angle(P, Z, Q, base ? '?' : `${b}°`, { r: b < 40 ? 46 : 24, c: C.vert }) + code(Z, P, 1, V) + code(Z, Q, 1, V) + point(Z) + point(P, C.bleu) + point(Q, C.rouge) + nom(Z, O, g) + nom(P, A, g, BLEU) + nom(Q, `${A}'`, g, ROUGE);
return exo({
title: 'Un point, son image et le centre', skill: 'Reconnaître un triangle isocèle dans une rotation', answer: String(base ? b : al),
statement: `Le point $${A}'$ est l'image du point $${A}$ par une rotation de centre $${O}$${base ? ` et d'angle $${al}^\\circ$` : ''}, dans le sens ${SENS[s]}.${fig(`Triangle ${O}${A}${A}'. Les côtés [${O}${A}] et [${O}${A}'] portent le même codage. Angle en ${O} : ${base ? `${al}°` : 'point d\'interrogation'}. Angle en ${A} : ${base ? 'point d\'interrogation' : `${b}°`}.`, dessin)}${base ? `Combien mesure l'angle ${B}, en degrés ?` : `L'angle ${B} mesure $${b}^\\circ$. Quel est l'angle de la rotation, en degrés ?`}`,
hint1: `Que peut-on dire des longueurs $${O}${A}$ et $${O}${A}'$ ? Et donc du triangle $${O}${A}${A}'$ ?`, hint2: base ? `Le triangle est isocèle : ses deux autres angles ont la même mesure, et leur somme est $180 - ${al} = ${2 * b}$ degrés.` : `Le triangle est isocèle : l'angle en $${A}'$ mesure lui aussi $${b}^\\circ$. Il reste à trouver l'angle en $${O}$.`,
solution: `Une rotation de centre $${O}$ conserve la distance au centre : $${O}${A}' = ${O}${A}$. Le triangle $${O}${A}${A}'$ est donc isocèle en $${O}$, et ses angles en $${A}$ et en $${A}'$ ont la même mesure.\n\n${base ? `La somme des trois angles est $180^\\circ$. Il reste $180 - ${al} = ${2 * b}$ degrés pour ces deux angles, donc $${2 * b} \\div 2 = ${b}$ degrés pour chacun.\n\nL'angle ${B} mesure $${b}^\\circ$.` : `Ils mesurent tous les deux $${b}^\\circ$. La somme des trois angles est $180^\\circ$, donc ${R} mesure $180 - 2 \\times ${b} = ${al}$ degrés.\n\nL'angle de la rotation est $${al}^\\circ$.`}`,
fautes: base ? prevues(b, [[180 - al, 'C\'est la somme de deux angles égaux du triangle. Il reste à trouver un seul de ces angles.'], [al, `C'est l'angle de la rotation, en $${O}$. On demande un autre angle du triangle.`], [al / 2, 'Tu as coupé en deux l\'angle de la rotation. Pars plutôt de la somme des trois angles du triangle.'], [180 - al / 2, 'Relis l\'ordre des calculs : on retire d\'abord l\'angle de la rotation, puis on partage le reste en deux.']])
: prevues(al, [[180 - b, 'Tu as retiré un seul des deux angles égaux du triangle.'], [b, `C'est l'angle en $${A}$. L'angle de la rotation est en $${O}$.`], [2 * b, 'C\'est la somme des deux angles égaux. Compare-la à la somme des trois angles du triangle.'], [180 - b / 2, 'L\'angle connu n\'est pas à partager : il y en a deux comme lui dans ce triangle.']])
});
},
() => {
const n = pick([5, 6, 8]), nomme = pick([1, -1]), s = pick([1, -1]), k = cherche(() => rnd(1, n - 2), (x) => 2 * x !== n), al = k * 360 / n, NOMS = [...'KLMNPQRS'].slice(0, n), S = sommets(n, 86, 90, nomme), Z = [0, 0], av = s === nomme ? k : n - k, im = (i) => (i + av) % n, faux = (i) => (i + n - av) % n, un = (i) => (i + 1) % n;
const mot = { 5: 'pentagone', 6: 'hexagone', 8: 'octogone' }[n], [i, j, l] = tire(suite(n, (x) => x), 3), nm = (...t) => `$${t.map((x) => (x < 0 ? 'O' : NOMS[x])).join('')}$`, seg = (a, b) => `$[${a < 0 ? 'O' : NOMS[a]}${NOMS[b]}]$`, passe = (x) => `${nm(x)} va en ${nm(im(x))}`;
const V1 = [{ t: `Le segment ${seg(i, un(i))} a pour image ${seg(im(i), im(un(i)))}.`, p: `Le point ${passe(i)} et le point ${passe(un(i))}.` }, { t: `Le triangle ${nm(-1, j, un(j))} a pour image le triangle ${nm(-1, im(j), im(un(j)))}.`, p: `Le centre $O$ ne bouge pas, ${passe(j)} et ${passe(un(j))}.` }, { t: `${n === 5 ? 'Le ' : 'L\''}${mot} entier a pour image lui-même.`, p: 'Chaque sommet va sur un autre sommet : le polygone reprend sa place.' }, { t: `Le segment ${seg(-1, l)} et son image ont la même longueur.`, p: 'Une rotation conserve les longueurs.' }];
const F1 = [{ t: `Le segment ${seg(j, un(j))} a pour image ${seg(faux(j), faux(un(j)))}.`, p: `C'est l'image dans l'autre sens. Ici, ${passe(j)} et ${passe(un(j))}.` }, { t: `Le triangle ${nm(-1, i, un(i))} a pour image le triangle ${nm(im(i), im(un(i)), im(un(un(i))))}.`, p: 'Le centre $O$ ne bouge pas : l\'image du triangle a encore $O$ pour sommet.' }, { t: `Le centre $O$ a pour image le point ${nm(l)}.`, p: 'Le centre d\'une rotation est sa propre image.' }, { t: `L'angle ${`$\\widehat{${NOMS[i]}O${NOMS[un(i)]}}$`} augmente de $${al}^\\circ$ pendant la rotation.`, p: `Une rotation conserve les angles. $${al}^\\circ$, c'est de combien on tourne.` }];
const v = rnd(2, 3), dessin = S.map((P) => trait(Z, P, { c: C.gris, w: 1 })).join('') + polygone(S) + S.map((P, x) => point(P) + nom(P, NOMS[x], Z)).join('') + point(Z) + T(0, 22, 'O', NOIR);
return multi({
titre: 'Images dans un polygone régulier', competence: 'Trouver l\'image d\'un segment ou d\'un triangle', sujet: `$${NOMS.join('')}$ est un ${mot} régulier de centre $O$. On considère la rotation de centre $O$ et d'angle $${nb(al)}^\\circ$, dans le sens **${SENS[s]}**.${fig(`Un ${mot} régulier ${NOMS.join('')}, de centre O. Ses sommets sont nommés dans le sens ${SENS[nomme]}, à partir de ${NOMS[0]}, en haut. Chaque sommet est relié à O.`, dessin)}`,
propositions: [...tire(V1, v).map((x) => ({ ...x, v: true })), ...tire(F1, 5 - v).map((x) => ({ ...x, v: false }))],
indice: `D'un sommet au suivant, on tourne de $360 \\div ${n} = ${360 / n}$ degrés. De combien de sommets faut-il avancer ?`, indice2: `On avance de $${k}$ ${pl(k, 'sommet')}, ${COMME[s]} : par exemple, ${passe(0)}.`
});
}
],
3: [
() => {
const LX = 12, LY = 10, s = pick([1, -1]), plus = (P, Q, k = 1) => [P[0] + k * Q[0], P[1] + k * Q[1]], quart = (P, c, z = s) => [c[0] - z * (P[1] - c[1]), c[1] + z * (P[0] - c[0])], egal = (P, Q) => P[0] === Q[0] && P[1] === Q[1];
const dedans = (P) => P[0] >= 0 && P[0] <= LX && P[1] >= 0 && P[1] <= LY, boite = (F, m) => [0, 1].map((i) => [Math.min(...F.map((P) => P[i])) - m, Math.max(...F.map((P) => P[i])) + m]), hors = (P, F, m) => boite(F, m).some(([a, b], i) => P[i] <= a || P[i] >= b);
const [X, Y, c, faux] = cherche(() => {
const c = [rnd(2, 10), rnd(2, 8)], S = [rnd(1, 11), rnd(1, 9)], [a, b] = pick([[1, 3], [2, 3], [3, 1], [3, 2]]), X = [S, plus(S, [pick([a, -a]), 0]), plus(S, [0, pick([b, -b])])], Y = X.map((P) => quart(P, c));
const autres = X.map((P, i) => plus(plus(P, Y[i]), c, -1)), mil = X.map((P, i) => [(P[0] + Y[i][0]) / 2, (P[1] + Y[i][1]) / 2]).filter((P) => P.every(Number.isInteger));
const l = [...melange(autres.map((P) => [P, 'autre'])).slice(0, 2), ...mil.slice(0, 1).map((P) => [P, 'milieu']), ...melange([[1, 2], [-2, 1], [2, -1], [-1, -2]]).map((d) => [plus(c, d), 'loin'])];
return [X, Y, c, l.filter(([P], i) => dedans(P) && !egal(P, c) && l.findIndex((z) => egal(z[0], P)) === i && [c, ...l.slice(0, i).map((z) => z[0])].every((Q) => Math.abs(P[0] - Q[0]) + Math.abs(P[1] - Q[1]) > 1)).slice(0, 4)];
}, ([X, Y, c, f]) => [...X, ...Y].every(dedans) && f.length === 4 && f.some((x) => x[1] === 'autre') && [[c], ...f].every(([P]) => hors(P, X, 0.5) && hors(P, Y, 0.5)) && boite(X, 0.5).some(([a, b], i) => { const [d, e] = boite(Y, 0.5)[i]; return b <= d || e <= a; }) && !egal(X[0], plus(c, [0, X[0][1] - c[1]])) && X[0][1] !== c[1]);
const l = melange([[c, 'bon'], ...faux]), n = l.findIndex((x) => x[1] === 'bon') + 1, mot = (P) => `(${P[0]} ; ${P[1]})`, chemin = (P) => { const x = P[0] - c[0], y = P[1] - c[1]; return [[x, `vers la ${x > 0 ? 'droite' : 'gauche'}`], [y, `vers le ${y > 0 ? 'haut' : 'bas'}`]]; }, dit = (t) => t.map(([v, m], i) => `$${Math.abs(v)}$ ${i ? '' : `${pl(v, 'carreau', 'carreaux')} `}${m}`).join(', puis ');
const vue = (u, plusLoin) => {
const p = ([x, y]) => [x * u, (LY - y) * u];
return suite(LX + 1, (x) => trait(p([x, 0]), p([x, LY]), { c: C.gris, w: 0.5 })).join('') + suite(LY + 1, (y) => trait(p([0, y]), p([LX, y]), { c: C.gris, w: 0.5 })).join('') + polygone(X.map(p), DEPART) + polygone(Y.map(p), IMAGE) + (plusLoin ? ligne([c, [X[0][0], c[1]], X[0]].map(p), { c: C.bleu, w: 3 }) + ligne([c, [c[0], Y[0][1]], Y[0]].map(p), { c: C.rouge, w: 3 }) : '')
+ l.map(([P], i) => { const [x, y] = p(P); return cercle(x, y, 9.5, { fond: C.fond, f: 1, w: 1.6 }) + T(x, y + 4.7, i + 1, { t: 13, g: 700 }); }).join('');
};
return exo({
title: 'Retrouver le centre de la rotation', skill: 'Trouver le centre d\'un quart de tour', answer: String(n),
statement: `Le triangle rouge est l'image du triangle bleu par une rotation d'un quart de tour, dans le sens **${SENS[s]}**.${fig(`Quadrillage. Positions comptées en carreaux depuis le coin en bas à gauche, vers la droite puis vers le haut. Triangle bleu, angle droit en premier : ${X.map(mot).join(', ')}. Triangle rouge, angle droit en premier : ${Y.map(mot).join(', ')}. ${l.map(([P], i) => `Point ${i + 1} : ${mot(P)}`).join('. ')}.`, vue(26))}Quel point numéroté est le centre de cette rotation ? Écris son numéro.`,
hint1: 'Associe d\'abord les deux sommets des angles droits. Le centre est à la même distance de l\'un et de l\'autre.', hint2: `Depuis un point numéroté, décris le chemin jusqu'à l'angle droit bleu, en carreaux. Puis fais tourner ce chemin d'un quart de tour, ${COMME[s]}. Arrives-tu à l'angle droit rouge ?`,
solution: `On essaie les points un par un, avec les sommets des angles droits. Voici l'essai qui réussit.${fig(`Le même quadrillage. En bleu, le chemin du point ${n} à l'angle droit du triangle bleu. En rouge, ce chemin après un quart de tour : il mène à l'angle droit du triangle rouge.`, vue(20, 1))}• Du point $${n}$ à l'angle droit bleu : ${dit(chemin(X[0]))}.\n• Après un quart de tour dans le sens ${SENS[s]} : ${dit(chemin(Y[0]).reverse())}. On arrive à l'angle droit rouge.\n\nLes deux autres sommets arrivent aussi à leur place. Avec un autre point, cela ne marche pas. Le centre est donc le point $${n}$.`,
fautes: l.map(([, z], i) => ({ a: String(i + 1), m: { autre: 'Autour de ce point, un sommet bleu arrive bien sur un sommet rouge, mais en tournant dans l\'autre sens. Et les autres sommets ?', milieu: 'Ce point est au milieu d\'un sommet et de son image. Il conviendrait pour un demi-tour, pas pour un quart de tour.', loin: 'Fais tourner d\'un quart de tour le chemin qui va de ce point à l\'angle droit bleu : tu n\'arrives pas à l\'angle droit rouge.' }[z] })).filter((x) => x.m)
});
},
() => {
const DENTS = [8, 9, 10, 12, 15, 18, 20, 24, 30, 36], [a, b, k, s] = cherche(() => [pick(DENTS), pick(DENTS), rnd(2, 12), pick([1, -1])], ([a, b, k]) => a !== b && a + b < 50 && k < Math.min(a, b) - 1 && Math.max(a, b) <= 3 * Math.min(a, b) && 360 * k * b % (a * a) === 0 && k * b < a * a), pa = 360 / a, pb = 360 / b, al = k * pa, bon = k * pb, inverse = al * b / a;
const mot = (v, z) => `$${v}^\\circ$, sens ${SENS[z]}`, h = Math.min(4.4, 148 / (a + b)), ra = a * h, rb = b * h, d = ra + rb + 5, ANGLE = 'Le sens est bon. Au contact, il passe autant de dents rouges que de dents bleues : combien de degrés pour une dent rouge ?';
const roue = (O, n, ray, dep, o) => polygone(suite(4 * n, (i) => polaire(ray + (i % 4 < 2 ? 4 : -4), dep + (i - 0.5) * 90 / n, O)), o) + point(O), W = ray => Math.max(16, ray - 16);
const dessin = roue([0, 0], a, ra, 0, DEPART) + roue([d, 0], b, rb, 180 + 180 / b, IMAGE) + arcFleche([0, 0], W(ra), s > 0 ? 200 : 340, s > 0 ? 340 : 200) + T(0, -W(ra) / 2 + 2, `${a} dents`, { ...BLEU, t: 13 }) + T(d, -W(rb) / 2 + 2, `${b} dents`, { ...ROUGE, t: 13 }) + T(d, W(rb) / 2 + 10, '?', { ...ROUGE, t: 18 });
return qcm({
title: 'Deux roues dentées', skill: 'Comparer deux rotations : angle et sens',
statement: `Deux roues dentées s'engrènent : au point de contact, quand une dent bleue passe, une dent rouge passe aussi.${fig(`Deux roues dentées qui se touchent. À gauche, la roue bleue : ${a} dents. Une flèche verte montre qu'elle tourne dans le sens ${SENS[s]}. À droite, la roue rouge : ${b} dents, avec un point d'interrogation.`, dessin)}La roue bleue a $${a}$ dents et la rouge $${b}$. La bleue tourne de $${al}^\\circ$ dans le sens **${SENS[s]}**. De combien, et dans quel sens, tourne la roue rouge ?`,
bon: mot(bon, -s), faux: [[bon, s, 'L\'angle est bon. Regarde le point de contact : les deux dents s\'y déplacent ensemble, vers le haut ou vers le bas. Les deux roues tournent-elles alors du même côté ?'], ...melange([[inverse, -s, ANGLE], [al, -s, 'Le sens est bon. Mais les deux roues n\'ont pas le même nombre de dents : pour un même nombre de dents, elles ne tournent pas du même angle.'], [inverse, s, 'Deux points à revoir : combien de degrés pour une dent rouge ? Et de quel côté la roue rouge est-elle entraînée ?']])].map(([v, z, m]) => [mot(v, z), m]),
hint1: `Combien de dents bleues passent au point de contact ? Une dent bleue correspond à $360 \\div ${a} = ${nb(pa)}$ degrés.`, hint2: `Il passe $${al} \\div ${nb(pa)} = ${k}$ dents bleues, donc $${k}$ dents rouges. Une dent rouge correspond à $360 \\div ${b} = ${nb(pb)}$ degrés.`,
solution: `**L'angle.** Une dent bleue correspond à $360 \\div ${a} = ${nb(pa)}$ degrés. Il passe donc $${al} \\div ${nb(pa)} = ${k}$ dents bleues, et $${k}$ dents rouges.\n\nUne dent rouge correspond à $360 \\div ${b} = ${nb(pb)}$ degrés, et $${k} \\times ${nb(pb)} = ${nb(bon)}$.\n\n**Le sens.** Au point de contact, les deux dents vont ensemble vers le ${s > 0 ? 'haut' : 'bas'}. La roue bleue est à gauche de ce point, la rouge à droite : elles tournent en sens contraires.\n\nLa roue rouge tourne de $${nb(bon)}^\\circ$ dans le sens ${SENS[-s]}.`
});
},
() => {
const [P, M, N, R, S, Q, U] = pick([['P', 'M', 'N', 'R', 'S', 'Q', 'T'], ['K', 'L', 'M', 'R', 'S', 'N', 'T'], ['O', 'R', 'S', 'U', 'V', 'T', 'W']]), carre = rnd(0, 1), al = carre ? 90 : 60, s = pick([1, -1]), d1 = rnd(62, 80), d2 = rnd(48, 62), a1 = s > 0 ? rnd(15, 40) : rnd(140, 165), ecart = rnd(40, 62), a2 = a1 + s * (al + ecart), Z = [0, 0], g = (d, a) => polaire(d, a);
const m = g(d1, a1), n = g(d1, a1 + s * al), u = g(d2, a2), v = g(d2, a2 + s * al), q1 = [m[0] + n[0], m[1] + n[1]], q2 = [u[0] + v[0], u[1] + v[1]], F1 = carre ? `$${P}${M}${Q}${N}$` : `$${P}${M}${N}$`, F2 = carre ? `$${P}${R}${U}${S}$` : `$${P}${R}${S}$`, quoi = carre ? 'carré' : 'triangle équilatéral', GRIS = { fond: C.gris, f: 0.12, c: C.gris, w: 1.6 };
const dessin = polygone(carre ? [Z, m, q1, n] : [Z, m, n], GRIS) + polygone(carre ? [Z, u, q2, v] : [Z, u, v], GRIS) + trait(m, u, { c: C.bleu, w: 2.8 }) + trait(n, v, { c: C.rouge, w: 2.8 }) + [[Z, P], [m, M], [n, N], [u, R], [v, S], ...(carre ? [[q1, Q], [q2, U]] : [])].map(([A, x], i) => point(A) + (i ? nom(A, x, i === 1 || i === 2 || i === 5 ? milieu(Z, q1) : milieu(Z, q2), NOIR) : place(polaire(17, a1 + s * (al + ecart / 2 + 180)), 0, 5, x, NOIR))).join('');
return ordre({
titre: 'Une égalité de longueurs à démontrer', competence: 'Démontrer avec une rotation', redaction: true,
sujet: `Les deux ${carre ? 'quadrilatères' : 'triangles'} ${F1} et ${F2} sont ${carre ? 'des carrés' : 'équilatéraux'}. On veut démontrer que $${M}${R} = ${N}${S}$.${fig(`Deux ${carre ? 'carrés' : 'triangles équilatéraux'} gris, ${carre ? [P, M, Q, N].join('') : [P, M, N].join('')} et ${carre ? [P, R, U, S].join('') : [P, R, S].join('')}, avec un sommet commun ${P}. Leurs sommets sont nommés dans le sens ${SENS[s]}. Le segment [${M}${R}] est tracé en bleu, le segment [${N}${S}] en rouge.`, dessin)}`,
etapes: [`${F1} est un ${quoi}, donc $${P}${M} = ${P}${N}$ et $\\widehat{${M}${P}${N}} = ${al}^\\circ$.`, `Ainsi, $${N}$ est l'image de $${M}$ par la rotation de centre $${P}$ et d'angle $${al}^\\circ$, dans le sens ${SENS[s]}.`, `De même, ${F2} est un ${quoi}, donc cette rotation amène aussi $${R}$ en $${S}$.`, `Le segment $[${M}${R}]$ a donc pour image le segment $[${N}${S}]$.`, `Or, une rotation conserve les longueurs : $${M}${R} = ${N}${S}$.`],
retenir: 'Pour démontrer que deux longueurs sont égales, on peut chercher une rotation qui amène un segment sur l\'autre. On trouve d\'abord les images de ses deux extrémités.', indice: `Quelle rotation amène $${M}$ en $${N}$ ? Il faut d'abord la justifier, avec l'une des deux figures.`
});
},
() => {
const [r1, r2, al] = cherche(() => [rnd(4, 9) / 2, rnd(7, 16) / 2, 10 * rnd(7, 33)], ([x, y, a]) => y - x >= 1.5 && x > 0.4 * y && 2 * x !== y && y - x !== 2 && a % 90 && Math.round((y - x) * Math.PI * a / 18) % 10 && Math.abs((y - x) * Math.PI * a / 18 % 1 - 0.5) > 0.2), [p, q] = prenoms(2), arc = (r) => 2 * Math.PI * r * al / 360, L1 = arc(r1), L2 = arc(r2), v = Math.round(10 * arc(r2 - r1)) / 10, e = 104 / r2, dep = 270 - al / 2, O = [0, 0];
const chemin = (r, o) => ligne(suite(41, (i) => polaire(r * e, dep + al * i / 40)), o), dessin = cercle(0, 0, 118, { c: C.gris, w: 1.2 }) + trait(O, polaire(r2 * e, dep), AIDE) + trait(O, polaire(r2 * e, dep + al), AIDE) + chemin(r1, { c: C.bleu, w: 3 }) + chemin(r2, { c: C.rouge, w: 3 }) + [[r1, C.bleu], [r2, C.rouge]].map(([r, c]) => point(polaire(r * e, dep), c) + point(polaire(r * e, dep + al), c)).join('') + ligne(suite(25, (i) => polaire(13, dep + al * i / 24)), V) + point(O) + place(O, 0, 30, `${al}°`, { ...VERT, t: 13 });
return exo({
title: 'Deux chevaux sur un manège', skill: 'Calculer la longueur du trajet d\'un point qui tourne', answer: rep(v),
statement: `Sur un manège, ${p.nom} est assis${p.e} à $${nb(r1)}$ m du centre, et ${q.nom} à $${nb(r2)}$ m.${fig(`Manège rond vu de dessus. Trajet bleu : un arc de cercle à ${rep(r1)} m du centre. Trajet rouge : un arc de cercle à ${rep(r2)} m du centre. Les deux arcs correspondent au même angle, ${al}°.`, dessin)}Le manège tourne de $${al}^\\circ$. Combien de mètres ${q.nom} parcourt-${q.il} de plus ${p.que} ? Arrondis au dixième.`,
hint1: 'Les deux tournent du même angle, mais pas sur le même cercle. Calcule la longueur de chaque trajet.', hint2: `Le trajet ${p.de} est une partie d'un cercle de rayon $${nb(r1)}$ m : il faut prendre $\\dfrac{${al}}{360}$ de son périmètre.`,
solution: `Le trajet de chacun est une partie d'un cercle. Un angle de $${al}^\\circ$ correspond à $\\dfrac{${al}}{360}$ du périmètre. En mètres :\n\n• ${p.nom} : $\\dfrac{${al}}{360} \\times 2\\pi \\times ${nb(r1)} \\approx ${nb(+L1.toFixed(2))}$ ;\n• ${q.nom} : $\\dfrac{${al}}{360} \\times 2\\pi \\times ${nb(r2)} \\approx ${nb(+L2.toFixed(2))}$.\n\nOn soustrait : $${nb(+L2.toFixed(2))} - ${nb(+L1.toFixed(2))} = ${nb(+(+L2.toFixed(2) - +L1.toFixed(2)).toFixed(2))}$. ${q.nom} parcourt donc environ $${nb(v)}$ m de plus.`,
fautes: [{ a: '0', m: 'Les deux tournent du même angle, mais pas sur le même cercle : plus on est loin du centre, plus le trajet est long.' }, ...prevues(v, [[r2 - r1, 'C\'est l\'écart entre les deux distances au centre. On demande l\'écart entre les deux trajets, qui sont des arcs de cercle.'], [L2, `C'est tout le trajet ${q.de}. Il faut encore retirer celui de l'autre enfant.`], [L1, `C'est le trajet ${p.de}. On demande l'écart entre les deux trajets.`], [2 * Math.PI * (r2 - r1), 'C\'est l\'écart pour un tour complet. Le manège n\'a pas fait un tour entier.'], [L2 + L1, 'Tu as ajouté les deux trajets. « De plus » demande une différence.'], [arc(r2 - r1) / 2, 'Vérifie la formule : le périmètre d\'un cercle est $2 \\times \\pi \\times r$. Le $2$ a peut-être été oublié.'], [Math.PI * (r2 * r2 - r1 * r1) * al / 360, 'Tu as utilisé la formule de l\'aire d\'un disque. Un trajet est une longueur : c\'est une partie du périmètre.']])]
});
}
],
4: [
() => {
const n = pick([3, 4, 5, 6, 8]), p = 360 / n, s = pick([1, -1]), [t, e] = cherche(() => [rnd(1, Math.min(3, n - 1)), rnd(10, Math.floor(p / 2) - 4)], ([x, y]) => x * p - y !== 180), al = t * p - e, dep = rnd(5, 40), helice = (a, O, o) => suite(n, (k) => pale(a + k * p, O, o)).join('') + point(O);
const image = (x, a, o, i) => rect(x - 72, -72, 144, 144, CADRE) + helice(a, [x, 0], o) + T(x, 92, `image ${i}`, { ...o, g: 700 }), aspects = suite(t + 1, (k) => `$${(k + 1) * p}^\\circ$`).join(', ');
return exo({
title: 'L\'hélice qui semble tourner à l\'envers', skill: 'Utiliser les rotations qui laissent une figure inchangée', answer: String(e),
statement: `On filme l'hélice d'un hélicoptère. Elle a $${n}$ pales identiques, régulièrement réparties. D'une image du film à la suivante, elle tourne de $${al}^\\circ$ dans le sens **${SENS[s]}**.${fig(`Deux images du film, côte à côte. Image 1, en bleu, et image 2, en rouge : la même hélice à ${n} pales identiques. Sur l'image 2, les pales sont un peu décalées.`, image(0, dep, DEPART, 1) + image(158, dep + s * al, IMAGE, 2))}Pourtant, sur le film, on croit la voir tourner lentement dans le sens **${SENS[-s]}** : l'œil associe chaque pale à la plus proche sur l'image suivante.\n\nDe quel angle semble-t-elle tourner, d'une image à la suivante, en degrés ?`,
hint1: 'Les pales sont identiques. De quel angle faut-il tourner l\'hélice pour qu\'elle ait exactement le même aspect ?', hint2: `L'hélice a le même aspect tous les $360 \\div ${n} = ${p}$ degrés : après ${aspects}… Compare ces angles à $${al}^\\circ$.`,
solution: `L'hélice a $${n}$ pales identiques : elle a le même aspect tous les $360 \\div ${n} = ${p}$ degrés, donc après ${aspects}…\n\nElle tourne de $${al}^\\circ$. Pour avoir exactement le même aspect, il aurait fallu tourner encore un peu : $${t * p} - ${al} = ${e}$ degrés.${fig(`Les deux images superposées. Chaque pale rouge est à ${e}° d'une pale bleue, du côté du sens ${SENS[-s]}. Une flèche verte montre ce petit angle.`, helice(dep, [0, 0], DEPART) + helice(dep + s * al, [0, 0], IMAGE) + arcFleche([0, 0], 66, dep, dep - s * e) + place(polaire(84, dep - s * e / 2), 0, 5, `${e}°`, VERT))}Chaque pale rouge arrive donc $${e}^\\circ$ avant la place d'une pale bleue. L'œil croit que cette pale a reculé.\n\nL'hélice semble tourner de $${e}^\\circ$ dans le sens ${SENS[-s]}.`,
fautes: prevues(e, [[al, 'C\'est l\'angle réel. On demande l\'angle que l\'on croit voir sur le film.'], [p, 'C\'est l\'angle entre deux pales voisines. Compare ses multiples à l\'angle dont l\'hélice a tourné.'], [360 - al, 'C\'est ce qui manque pour un tour complet. Mais les pales sont identiques : l\'hélice reprend le même aspect bien avant.'], [p - e, 'Tu as comparé avec la position d\'une pale, mais ce n\'est pas la plus proche. Regarde aussi la suivante.']])
});
},
() => {
const a = 2 * rnd(4, 12), A = a * a, cas = rnd(0, 2), ph = cherche(() => rnd(14, 76), (x) => Math.abs(x - 45) > 8) + 90 * rnd(0, 3), h = 60, O = [0, 0], K = [[-h, -h], [h, -h], [h, h], [-h, h]], S = [O, polaire(2 * h, ph), polaire(2 * h * Math.SQRT2, ph + 45), polaire(2 * h, ph + 90)], bon = [A / 4, 3 * A / 4, 7 * A / 4][cas];
const bord = (d) => polaire(h / Math.max(Math.abs(Math.cos(d * Math.PI / 180)), Math.abs(Math.sin(d * Math.PI / 180))), d), part = [O, bord(ph), K.find((P) => ((direction(P) - ph) % 360 + 360) % 360 < 90), bord(ph + 90)];
const quoi = ['de la partie commune aux deux carrés', 'de la partie du carré bleu qui n\'est pas recouverte', 'de la figure entière, formée par les deux carrés'][cas];
return exo({
title: 'Deux carrés qui se recouvrent', skill: 'Partager une figure avec des rotations', answer: String(bon),
statement: `Un carré bleu et un carré rouge ont tous les deux des côtés de $${a}$ cm. Un sommet du carré rouge est au centre $O$ du carré bleu.${fig('Un carré bleu de centre O. Un carré rouge de même taille, penché, a un sommet en O et recouvre une partie du carré bleu.', polygone(K, DEPART) + polygone(S, IMAGE) + point(O) + place(polaire(15, ph + 225), 0, 5, 'O', NOIR))}Quelle est l'aire ${quoi}, en cm² ?`,
hint1: 'Fais tourner la partie commune autour de $O$, d\'un quart de tour, puis encore, et encore. Que recouvres-tu ?', hint2: 'En quatre positions, la partie commune recouvre tout le carré bleu, sans trou ni superposition. Quelle fraction du carré bleu représente-t-elle ?',
solution: `On prolonge les deux côtés du carré rouge qui passent par $O$. Ils sont perpendiculaires et partagent le carré bleu en quatre parts.${fig('Le carré bleu, partagé en quatre parts par deux droites perpendiculaires qui passent par O. Une des parts est coloriée en rouge.', polygone(K, DEPART) + polygone(part, IMAGE) + trait(bord(ph), bord(ph + 180), AIDE) + trait(bord(ph + 90), bord(ph + 270), AIDE) + point(O) + place(polaire(15, ph + 225), 0, 5, 'O', NOIR))}Un quart de tour autour de $O$ amène le carré bleu sur lui-même, et chaque part sur la suivante. Une rotation conserve les aires : les quatre parts ont la même aire, quelle que soit la position du carré rouge.\n\nL'aire d'un carré est $${a}^2 = ${A}$ cm². La partie commune en est le quart : $${A} \\div 4 = ${A / 4}$ cm².${cas ? `\n\n${cas === 1 ? `Il reste $${A} - ${A / 4} = ${bon}$ cm².` : `Dans $2 \\times ${A}$, la partie commune est comptée deux fois : $2 \\times ${A} - ${A / 4} = ${bon}$.`}` : ''}\n\nL'aire ${quoi} est donc $${bon}$ cm².`,
fautes: prevues(bon, [...(cas === 2 ? [[2 * A, 'Tu as ajouté les aires des deux carrés : la partie commune est comptée deux fois.'], [3 * A / 4, 'C\'est l\'aire de la partie bleue non recouverte. La figure entière contient aussi tout le carré rouge.']] : []), [A / 4, 'C\'est l\'aire de la partie commune. Relis la question : quelle aire demande-t-on ?'], [A, 'C\'est l\'aire d\'un seul carré, tout entier. Relis la question.'], [A / 2, 'La partie commune n\'est pas la moitié du carré : combien de fois faut-il la recopier, en tournant, pour recouvrir tout le carré bleu ?'], [3 * A / 4, 'C\'est l\'aire de la partie bleue non recouverte. Relis la question : quelle aire demande-t-on ?'], [4 * a, 'C\'est le périmètre d\'un carré. On demande une aire.']])
});
},
() => {
const al = pick([50, 75, 80, 100, 105, 108, 135, 140, 144, 150, 160, 162, 165, 168, 200, 210, 216, 225, 252, 280]), g = G.gcd(al, 360), n = 360 / g, tours = al / g, gris = { fond: C.gris, c: C.gris, w: 1.4 };
return exo({
title: 'Combien de pétales différents ?', skill: 'Prévoir la figure tracée par un programme', answer: String(n),
statement: `Avec Scratch, le bloc « tracer un pétale » dessine un pétale, puis ramène le lutin à son point et à sa direction de départ. On lance ce programme.${programme(['répéter 100 fois', '  tracer un pétale', `  tourner à droite de ${al} degrés`], 'text')}${fig(`Les trois premiers pétales, numérotés 1, 2 et 3, autour du même point. Le premier est dirigé vers le haut. On tourne de ${al}° dans le sens horaire de l'un au suivant.`, suite(3, (k) => pale(90 - k * al, [0, 0], k ? gris : DEPART) + place(polaire(72, 90 - k * al), 0, 5, k + 1, { t: 13 })).join('') + point([0, 0]))}Des pétales se retracent sur les premiers. À la fin, combien de pétales différents voit-on ?`,
hint1: 'Au bout de combien de pétales le lutin retrouve-t-il exactement sa direction de départ ?', hint2: `L'angle total doit être un nombre entier de tours. Écris les multiples de $${al}$, et cherche le premier qui est aussi un multiple de $360$.`,
solution: `Le lutin retrouve sa direction de départ quand il a fait un nombre entier de tours. On cherche donc le premier multiple de $${al}$ qui est aussi un multiple de $360$.\n\nOn a $${al} = ${tours} \\times ${g}$ et $360 = ${n} \\times ${g}$. Il faut $${n}$ pétales : $${n} \\times ${al} = ${nb(n * al)}$, et $${nb(n * al)} \\div 360 = ${tours}$ tours. Avant, l'angle total n'est jamais un nombre entier de tours.\n\nEnsuite, le lutin repasse sur les mêmes pétales. On voit donc $${n}$ pétales différents.`,
fautes: prevues(n, [[Math.floor(360 / al), `Après ce nombre de pétales, le lutin n'a pas encore fait un tour complet : il n'a pas retrouvé sa direction de départ.`], [Math.ceil(360 / al), 'Le lutin a fait plus d\'un tour, mais il ne repasse pas sur le premier pétale : il est décalé.'], [100, 'C\'est le nombre de répétitions. Beaucoup de pétales sont tracés plusieurs fois au même endroit.'], [tours, 'C\'est le nombre de tours complets du lutin, pas le nombre de pétales.'], [al, 'C\'est l\'angle entre deux pétales. On demande un nombre de pétales.'], [360, 'Il y a bien une répétition avant : cherche un multiple commun plus petit.']])
});
},
() => {
const [m, n] = pick([[600, 800], [900, 1200], [1080, 1920], [1200, 1600], [2400, 3200], [3000, 4000]]), l = 10 * rnd(4, m / 10 - 4) + rnd(1, 4), c = 10 * rnd(4, n / 10 - 4) + rnd(5, 9), s = pick([1, -1]), bon = s < 0 ? [c, m + 1 - l] : [n + 1 - c, l], cp = ([x, y]) => `(${x};${y})`, u = 19;
const grille = (x0, li, co, f) => suite(li * co, (k) => { const i = Math.floor(k / co), j = k % co; return rect(x0 + j * u, i * u, u, u, f(i, j) ? { ...DEPART, w: 1 } : { c: C.gris, w: 1 }); }).join('');
const petite = fig(`Une petite photo de 3 lignes et 4 colonnes, puis la même après un quart de tour dans le sens ${SENS[s]} : 4 lignes et 3 colonnes. ${s < 0 ? 'La première ligne, en bleu, devient la dernière colonne.' : 'La dernière colonne, en bleu, devient la première ligne.'}`, grille(0, 3, 4, (i, j) => (s < 0 ? i === 0 : j === 3)) + fleche([4 * u + 14, 30], [4 * u + 46, 30], V) + grille(4 * u + 60, 4, 3, (i, j) => (s < 0 ? j === 2 : i === 0)));
const [vieux, vieille, neuve, total, k] = s < 0 ? ['lignes', 'ligne', 'colonne', m, l] : ['colonnes', 'colonne', 'ligne', n, c];
return exo({
title: 'Un pixel dans une photo qui pivote', skill: 'Modéliser un quart de tour avec des coordonnées', answer: cp(bon), placeholder: '(ligne ; colonne)',
statement: `Une photo a $${nb(m)}$ lignes et $${nb(n)}$ colonnes de pixels. Les lignes sont numérotées à partir de $1$, de haut en bas. Les colonnes sont numérotées à partir de $1$, de gauche à droite.\n\nOn fait pivoter la photo d'un quart de tour, dans le sens **${SENS[s]}**, puis on numérote de nouveau ses lignes et ses colonnes. Où arrive le pixel de la ligne $${nb(l)}$ et de la colonne $${nb(c)}$ ?\n\n*Réponds sous la forme (ligne ; colonne).*`,
hint1: 'Dessine d\'abord une toute petite photo, de $3$ lignes et $4$ colonnes, et fais-la pivoter. Que devient sa première ligne ? et sa première colonne ?', hint2: s < 0 ? 'La première ligne devient la dernière colonne, et la deuxième ligne l\'avant-dernière. La première colonne, elle, devient la première ligne.' : 'La dernière colonne devient la première ligne, et l\'avant-dernière la deuxième. La première ligne, elle, devient la première colonne.',
solution: `On regarde d'abord une petite photo.${petite}${s < 0 ? `La colonne numéro $${nb(c)}$ devient la ligne numéro $${nb(c)}$.` : `La ligne numéro $${nb(l)}$ devient la colonne numéro $${nb(l)}$.`}\n\nLes ${vieux} s'inversent : la dernière ${vieille}, numéro $${nb(total)}$, devient la première ${neuve}. Après la ${vieille} $${nb(k)}$, il y a $${nb(total)} - ${nb(k)} = ${nb(total - k)}$ ${vieux}. Elles arrivent toutes avant la nôtre, qui devient donc la ${neuve} numéro $${nb(total - k)} + 1 = ${nb(total - k + 1)}$.\n\nLe pixel arrive à la ligne $${nb(bon[0])}$ et à la colonne $${nb(bon[1])}$.`,
fautes: [[s < 0 ? [c, m - l] : [n - c, l], 'Presque : essaie avec le tout premier pixel, numéro $1$. Le numérotage commence à $1$, pas à $0$.'], [[c, l], 'Échanger les deux numéros ne suffit pas : l\'un des deux se compte alors à partir de l\'autre bord.'], [s < 0 ? [n + 1 - c, l] : [c, m + 1 - l], `C'est la place du pixel après un quart de tour dans l'autre sens. Relis l'énoncé : on tourne ${COMME[s]}.`], [[m + 1 - l, n + 1 - c], 'C\'est la place du pixel après un demi-tour. Ici, la photo fait un quart de tour.'], [s < 0 ? [m + 1 - l, c] : [l, n + 1 - c], 'Les deux nombres sont bons, mais échangés : la ligne s\'écrit en premier.'], [[l, c], 'Le pixel a changé de place : les lignes sont devenues des colonnes.']].map(([a, x]) => ({ a: cp(a), m: x }))
});
},
() => {
const n = pick([8, 9, 10, 12]), p = 360 / n, z = pick([1, -1]), s = pick([1, -1]), k = cherche(() => rnd(1, n - 1), (x) => 2 * x !== n), tours = rnd(2, 5), al = 360 * tours + k * p, dep = rnd(1, n), num = (i) => ((dep - 1 + i) % n + n) % n + 1, bon = num(-s * z * k), O = [0, 0], cote2 = s < 0 ? 'gauche' : 'droite';
const roue = suite(n, (i) => { const a = 90 + z * i * p; return trait(O, polaire(92, a + p / 2), { c: C.gris, w: 1.2 }) + place(polaire(72, a), 0, 5, num(i), { g: 700, t: 16 }); }).join(''), dessin = cercle(0, 0, 92, { fond: C.bleu, f: 0.1, c: C.bleu, w: 2.4 }) + roue + point(O) + polygone([[0, -88], [-9, -108], [9, -108]], { fond: C.encre, f: 1, w: 1 }) + arcFleche(O, 36, s > 0 ? 20 : 160, s > 0 ? 160 : 20);
const liste2 = suite(k, (i) => num(-s * z * (i + 1))).join(', ');
return exo({
title: 'La roue de loterie', skill: 'Réduire un angle de plus d\'un tour, et suivre le mouvement', answer: String(bon),
statement: `Une roue de loterie est partagée en $${n}$ secteurs égaux. En haut, un repère fixe montre le numéro $${dep}$.${fig(`Roue partagée en ${n} secteurs égaux. À partir du repère, en haut, et dans le sens horaire, on lit : ${suite(n, (i) => num(-z * i)).join(', ')}. Une flèche verte montre que la roue tourne dans le sens ${SENS[s]}.`, dessin)}On lance la roue. Elle tourne de $${nb(al)}^\\circ$ dans le sens **${SENS[s]}**, puis s'arrête. Quel numéro montre alors le repère ?`,
hint1: 'Après un tour complet, la roue est revenue à sa place. Combien de tours complets y a-t-il dans cet angle ? Que reste-t-il ?', hint2: `$${tours} \\times 360 = ${nb(360 * tours)}$. Il reste $${nb(k * p)}^\\circ$, et un secteur mesure $360 \\div ${n} = ${p}$ degrés. De quel côté viennent les secteurs qui passent sous le repère ?`,
solution: `On retire les tours complets : $${nb(al)} = ${tours} \\times 360 + ${k * p}$. Seuls les $${k * p}$ derniers degrés comptent.\n\nUn secteur mesure $360 \\div ${n} = ${p}$ degrés, et $${k * p} \\div ${p} = ${k}$ : la roue avance de $${k}$ ${pl(k, 'secteur')}.\n\nLa roue tourne dans le sens ${SENS[s]}, et le repère ne bouge pas. Les secteurs qui passent sous le repère viennent donc de la **${cote2}**. ${k > 1 ? `Après le $${dep}$, on voit passer : ${liste2}.` : ''}\n\nLe repère montre alors le numéro $${bon}$.`,
fautes: prevues(bon, [[num(s * z * k), `Tu es parti du mauvais côté. C'est la roue qui tourne, pas le repère : les secteurs qui arrivent en haut viennent de la ${cote2}.`], [dep, 'Ce serait juste après un nombre entier de tours. Mais il reste un angle après les tours complets.'], [num(-s * z * (k + 1)), 'Recompte les secteurs qui passent sous le repère, un par un : tu en as compté un de trop.'], [num(-s * z * (k - 1)), 'Recompte les secteurs qui passent sous le repère, un par un. Le numéro de départ ne compte pas.']])
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["G6"] = "44c351";
