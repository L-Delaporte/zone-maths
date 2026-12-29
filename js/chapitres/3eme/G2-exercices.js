// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/N1.js, js/familles/N2.js, js/familles/N2bis.js, js/familles/N3.js, js/familles/N4.js, js/familles/N5.js, js/familles/G0.js, js/familles/G1.js, js/familles/G2.js, js/familles/G2bis.js, js/familles/G3.js, js/familles/G4.js, js/familles/G5.js, js/familles/G6.js, js/familles/G7.js, js/familles/Org1.js, js/familles/Org2.js, js/familles/Org3.js, js/familles/Org4.js, js/familles/Algo.js, js/familles/3T1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
renderTrigFigure(opts = {}) {
const gf = (typeof window !== 'undefined' && window.GeometryFigures) || (typeof GeometryFigures !== 'undefined' ? GeometryFigures : null);
if (gf && typeof gf.drawTrigTriangle === 'function') {
return gf.drawTrigTriangle(opts);
}
return '';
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
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const txt = (x) => G.formatDecimal(x, { text: true });
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_G2() {
const B = rnd(25, 65, [45]), C = 90 - B, BC = rnd(6, 15), fausse = rnd(1, 3), opp = Math.random() < 0.5, r1 = (x) => Math.round(x * 10) / 10;
const AB = BC * Math.cos(B * Math.PI / 180), AC = BC * Math.sin(B * Math.PI / 180);
const X = opp ? 'AC' : 'AB', [juste, copie] = opp ? [AC, AB] : [AB, AC], [bon, faux] = opp ? ['sin', 'cos'] : ['cos', 'sin'], cote = opp ? 'opposé' : 'adjacent';
const quotient = `$\\${faux}(\\widehat{ABC}) = \\dfrac{${X}}{BC}$`, calcul = `$${X} = ${BC} \\times \\${faux}(${B}^\\circ) \\approx ${dec(r1(copie))}$`;
return {
type: 'relations', sujet: 'choisir cosinus ou sinus', intro: `Le triangle $ABC$ est rectangle en $A$, avec $BC = ${BC}$ cm et $\\widehat{ABC} = ${B}^\\circ$. ${nom()} calcule $${X}$, arrondi au dixième.`, fausse, v: { AB, AC, BC, ABC: B, ACB: C },
lignes: fausse === 1 ? [quotient, `$\\${faux}(${B}^\\circ) = ${fr(X, BC)}$`, calcul]
: fausse === 2 ? [{ t: 'Le côté $[BC]$ est en face de l\'angle droit : c\'est l\'hypoténuse.', c: null }, quotient, calcul]
: [`$\\widehat{ACB} = 90 - ${B} = ${C}^\\circ$`, `$\\${faux}(\\widehat{ACB}) = \\dfrac{${X}}{BC}$`, calcul],
pourquoi: fausse === 3 ? `La ligne 2 utilise l'angle $\\widehat{ACB}$, qui mesure $${C}^\\circ$. La ligne 3 prend $${B}^\\circ$, la mesure de l'autre angle aigu.`
: `$[${X}]$ est le côté **${cote}** à l'angle $\\widehat{ABC}$ : le rapport « ${cote} sur hypoténuse » est le ${opp ? 'sinus' : 'cosinus'}.`,
correction: fausse === 3 ? `$${X} = ${BC} \\times \\${faux}(${C}^\\circ) \\approx ${dec(r1(juste))}$ cm.` : `$\\${bon}(${B}^\\circ) = ${fr(X, BC)}$, donc $${X} = ${BC} \\times \\${bon}(${B}^\\circ) \\approx ${dec(r1(juste))}$ cm.`,
demande: `Combien mesure $${X}$, en centimètres ?\n\n*Arrondir au dixième.*`, reponse: txt(r1(juste)), cible: X, arrondi: 0.05,
indice: fausse === 3 ? 'Fais une figure et écris la mesure des deux angles aigus. Quel angle chaque ligne utilise-t-elle ?' : 'Sur une figure, repère l\'hypoténuse, le côté adjacent et le côté opposé à l\'angle donné.', indice2: 'Le cosinus utilise le côté adjacent, le sinus utilise le côté opposé.'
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
const nb = G.atelier.nb;
const frac = G.atelier.frac;
const fr = G.atelier.fr;
const rep = G.atelier.rep;
const IRR = G.atelier.IRR;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const tableau = G.atelier.tableau;
const programme = G.atelier.programme;
const prenom = G.atelier.prenom;
const txt = G.atelier.txt;
const C = G.atelierFigures.C;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const polygone = G.atelierFigures.polygone;
const ligne = G.atelierFigures.ligne;
const cercle = G.atelierFigures.cercle;
const point = G.atelierFigures.point;
const droit = G.atelierFigures.droit;
const angle = G.atelierFigures.angle;
const cote = G.atelierFigures.cote;
const code = G.atelierFigures.code;
const nom = G.atelierFigures.nom;
const milieu = G.atelierFigures.milieu;
const fig = G.atelierFigures.fig;
const triangle = G.atelierFigures.triangle;
const RD = Math.PI / 180;
const ARC = { cos: Math.acos, sin: Math.asin, tan: Math.atan };
const NOM = { cos: 'le cosinus', sin: 'le sinus', tan: 'la tangente' }, DU = { cos: 'du cosinus', sin: 'du sinus', tan: 'de la tangente' };
const PAIRE = { cos: 'ah', sin: 'oh', tan: 'oa' }, COTE = { o: 'côté opposé', a: 'côté adjacent', h: 'hypoténuse' }, LE = { o: 'le côté opposé', a: 'le côté adjacent', h: 'l\'hypoténuse' };
const REPERE = { cos: 'CAH : cosinus, adjacent, hypoténuse', sin: 'SOH : sinus, opposé, hypoténuse', tan: 'TOA : tangente, opposé, adjacent' };
const relie = (g) => `${LE[PAIRE[g][0]]} et ${LE[PAIRE[g][1]]}`;
const quotient = (x, y) => Object.keys(PAIRE).find((g) => PAIRE[g].includes(x) && PAIRE[g].includes(y));
const NOMS = [['E', 'F', 'G'], ['I', 'J', 'K'], ['K', 'L', 'M'], ['M', 'N', 'P'], ['P', 'Q', 'R'], ['R', 'S', 'T'], ['U', 'V', 'W']];
const chapeau = (x, S, y) => `\\widehat{${x}${S}${y}}`;
const VIOLET = { c: C.violet };
const CAS = [['h', 'a'], ['h', 'o'], ['a', 'h'], ['a', 'o'], ['o', 'h'], ['o', 'a']];
const divise = ([u, v]) => PAIRE[quotient(u, v)][1] === v;
const formule = (c, K, a) => { const f = `\\${quotient(...c)}(${a}^\\circ)`; return divise(c) ? `\\dfrac{${K}}{${f}}` : `${K} \\times ${f}`; };
const dessin = ([R, V, W], a, ecrit, h = 120) => triangle({ [R]: [0, 0], [V]: [Math.cos(a * RD), 0], [W]: [0, Math.sin(a * RD)] }, {
cotes: ecrit, droit: R, h, plus: (P) => angle(P[V], P[R], P[W], `${a}°`, VIOLET), dit: `Triangle ${[R, V, W].sort().join('')} rectangle en ${R}, angle ${V} : ${a}°, ${Object.entries(ecrit).map((x) => x.join(' : ')).join(', ')}.`
});
const net = (x, d = 1, e = 0.08) => Math.abs(x * 10 ** d % 1 - 0.5) > e && (!d || Math.round(x * 10) % 10 !== 0);
const TRIPLETS = [[8, 15, 17], [20, 21, 29], [28, 45, 53], [33, 56, 65], [48, 55, 73], [36, 77, 85], [39, 80, 89], [65, 72, 97], [5, 12, 13], [12, 35, 37]];
const RADIANS = 'C\'est ce qu\'on trouve avec une calculatrice en radians. Vérifie le mode : $\\sin(90)$ doit donner $1$.';
const GRADES = 'C\'est ce qu\'on trouve avec une calculatrice en grades. Vérifie le mode : $\\sin(90)$ doit donner $1$.';
const dec = (x, d = 10) => String(+Number(x).toFixed(d)).replace('.', ',');
const unite = (x) => ({ a: dec(x, 0), m: 'Tu es tout près. As-tu arrondi à l\'unité, ou avant la fin du calcul ? On demande un arrondi au dixième, à la dernière opération.' });
const valeur = (a) => { const [u, v = 1] = String(a).replace(',', '.').split('/'); return u / v; };
const trier = (juste, l) => { const vu = [juste]; return l.map((x) => ({ a: [].concat(x.a).filter((a) => Number.isFinite(valeur(a)) && !vu.some((b) => valeur(b) === valeur(a)) && vu.push(a)), m: x.m })).filter((x) => x.m && x.a.length); };
const longueurs = (K, a, g, div, d = 1, e = 0) => {
const v = (f, op, x = a * RD) => dec(e + (op ? K / Math[f](x) : K * Math[f](x)), d);
return [
{ a: v(g, div, a), m: RADIANS }, { a: v(g, div, a * Math.PI / 200), m: GRADES },
{ a: v(g, !div), m: div ? 'Tu as multiplié. Écris l\'égalité avec les longueurs : l\'inconnue y est au dénominateur.' : 'Tu as divisé. Écris l\'égalité avec les longueurs : l\'inconnue y est au numérateur.' },
...Object.keys(PAIRE).filter((f) => f !== g).map((f) => ({ a: v(f, div), m: `C'est ce que donne ${NOM[f]}, qui relie ${relie(f)}. Pour cet angle, quels sont les deux côtés en jeu ?` }))
];
};
const angles = (u, v, g, d = 0, seul = false) => {
const x = ARC[g](u / v), q = u / v;
return [
{ a: seul ? 'NaN' : dec(90 - x / RD, d), m: 'C\'est la mesure de l\'autre angle aigu. As-tu échangé le côté opposé et le côté adjacent ?' },
...(q < 1 ? Object.keys(PAIRE) : ['tan']).filter((f) => f !== g).map((f) => ({ a: dec(ARC[f](q) / RD, d), m: `C'est ce que donne la touche $\\${f}^{-1}$. ${seul ? `L'énoncé donne la valeur ${DU[g]}, pas celle ${DU[f]}.` : `Or ${NOM[f]} relie ${relie(f)} : quels côtés connais-tu ici ?`}` })),
{ a: dec(x / RD / 0.9, d), m: GRADES },
{ a: ['0', '1', '2', dec(x, 1), dec(x, 2), dec(Math[g](q * RD), 2), dec(Math[g](q * RD), 3)], m: `Cet angle est bien trop petit. As-tu utilisé la touche $\\${g}^{-1}$, et ta calculatrice est-elle en mode degré ?` },
{ a: [rep(u, v), dec(q, 1), dec(q, 2), dec(q, 3)], m: `C'est la valeur ${DU[g]}, pas celle de l'angle. Il reste à utiliser la touche $\\${g}^{-1}$.` }
];
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_G2(q, o) {
if (q.fautes && /^Calcul (?:du côté opposé avec le sinus|avec la tangente)/.test(q.title)) return [];
const S = q.statement.replace(/<svg[\s\S]*?<\/svg>|<[^>]*>/g, ' '), n = o.nombres(S.replace(/\^\\circ/g, ' ')), juste = String(q.answer).replace('.', ',');
const R = (S.match(/rectangle en \$(\w)\$/) || [])[1], V = (S.match(/widehat\{\w?(\w)\w?\}/) || [])[1];
const nature = (s) => (!s.includes(R) ? 'h' : s.includes(V) ? 'a' : 'o');
const donnees = [...S.matchAll(/\$([A-Z]{2}) = ([\d{},]+)/g)].map((m) => [m[1], Number(m[2].replace('{,}', '.'))]);
const lecture = (x, y, g) => (x === y ? null : x === PAIRE[g][1] && y === PAIRE[g][0] ? `Ton quotient est à l'envers. Retiens ${REPERE[g]}, dans cet ordre.` : `Tu as pris « ${COTE[x]} sur ${COTE[y]} ». Pour ${NOM[g]}, retiens ${REPERE[g]}.`);
const autres = (l) => trier(juste, l);
switch (q.title) {
case 'Identifier côté opposé, côté adjacent, hypoténuse': {
const but = /opposé/.test(S) ? 'o' : /adjacent/.test(S) ? 'a' : 'h';
return q.options.map((t) => {
if (/au choix/.test(t)) return { a: /au choix/, m: 'Pour un angle donné, chaque nom désigne un seul côté. Cherche ce qui les distingue : lequel touche l\'angle ?' };
const x = nature(t.replace(/\W/g, ''));
return x === but ? null : { a: t, m: x === 'h' ? 'C\'est l\'hypoténuse : elle est en face de l\'angle droit. Elle touche l\'angle, mais elle a déjà son nom.' : but === 'h' ? 'Ce côté touche l\'angle droit. L\'hypoténuse est en face de l\'angle droit.' : x === 'o' ? 'Ce côté est en face de l\'angle choisi. « Adjacent » veut dire « qui touche ».' : 'Ce côté touche l\'angle choisi. « Opposé » veut dire « en face ».' };
}).filter(Boolean);
}
case 'Écrire un rapport trigonométrique': {
const g = S.match(/\\(cos|sin|tan)\(/)[1];
return q.options.map((t) => { const [, x, y] = t.match(/\{(\w\w)\}\{(\w\w)\}/); return { a: t, m: lecture(nature(x), nature(y), g) }; }).filter((x) => x.a !== q.answer);
}
case 'Formules trigonométriques (SOH CAH TOA)': {
const lettre = (s) => (/^hyp/i.test(s) ? 'h' : /adj/i.test(s) ? 'a' : 'o');
if (/définit/.test(S)) {
const [, x, y] = S.match(/text\{([^}]*)\}\}\{\\text\{([^}]*)\}/), g = quotient(lettre(x), lettre(y));
return q.options.filter((t) => t !== q.answer).map((t) => { const f = /inverse/i.test(t) ? '' : t.match(/cos|sin|tan/i)[0]; return { a: t, m: f ? `${t}, c'est ${REPERE[f]}. Compare avec les deux côtés de ce quotient.` : g === 'tan' ? 'Ce serait le quotient « adjacent sur opposé ». Regarde l\'ordre des deux côtés.' : `L'hypoténuse est au dénominateur : ce n'est ni la tangente, ni son inverse.` }; });
}
const g = S.match(/\*\*(cos|sin|tan)/)[1];
return q.options.filter((t) => t !== q.answer).map((t) => ({ a: t, m: lecture(...t.split(' / ').map(lettre), g) }));
}
case 'Choisir le bon rapport trigonométrique':
return [
{ a: /Pythagore/, m: 'Ce théorème demande deux longueurs connues. Ici, on connaît une seule longueur et un angle.' },
...Object.keys(PAIRE).map((f) => ({ a: new RegExp(`^L[ea] ${f}`), m: `${NOM[f][0].toUpperCase()}${NOM[f].slice(1)} relie ${relie(f)}. Pour cet angle, quels sont les deux côtés en jeu ?` }))
];
case 'Calculer la valeur d\'un cosinus': case 'Calculer la valeur d\'un sinus': case 'Calculer la valeur d\'une tangente': {
const g = S.match(/\\(cos|sin|tan)\(/)[1], l = Object.fromEntries(donnees.map(([s, x]) => [nature(s), x]));
return autres(['oh', 'ah', 'oa', 'ho', 'ha', 'ao'].filter((p) => p !== PAIRE[g]).map((p) => ({ a: o.fraction(l[p[0]], l[p[1]]), m: lecture(p[0], p[1], g) })));
}
case 'Déterminer un angle à la calculatrice': {
const [, g, x] = S.match(/\\(cos|sin|tan)\(x\) = ([\d{},]+)/);
return autres(angles(Number(x.replace('{,}', '.')), 1, g, 0, true));
}
case 'Calcul d\'une longueur avec cos, sin ou tan': case 'Calcul d\'une longueur par division (trigonométrie)': {
const [[s, K]] = donnees, but = S.match(/Calculer \$(\w\w)\$/)[1], g = quotient(nature(s), nature(but)), a = Number(S.match(/= (\d+)\^/)[1]);
return autres(longueurs(K, a, g, PAIRE[g][1] === nature(but)));
}
case 'Calcul d\'un angle avec Arccos, Arcsin ou Arctan': case 'Calcul d\'un angle au degré près (Brevet)': {
const l = Object.fromEntries(donnees.map(([s, x]) => [nature(s), x])), g = quotient(...Object.keys(l));
return autres(angles(l[PAIRE[g][0]], l[PAIRE[g][1]], g));
}
case 'Calcul de l\'hypoténuse avec le cosinus':
return [{ a: o.decimal(donnees[0][1] / 2), m: 'Tu as multiplié par $0{,}5$. Or l\'hypoténuse est le plus long côté : elle ne peut pas être plus courte que $[AB]$.' }];
case 'Calcul du côté adjacent avec le cosinus': case 'Calcul du côté opposé avec le sinus': case 'Calcul d\'un côté avec le sinus':
return [{ a: o.decimal(donnees[0][1] * 2), m: 'Tu as divisé par $0{,}5$. Or l\'hypoténuse est le plus long côté : aucun autre côté ne peut la dépasser.' }];
case 'Calcul avec la tangente d\'un angle de 45°':
return [{ a: [o.decimal(donnees[0][1] / 2), o.decimal(donnees[0][1] * 2)], m: 'Cette tangente ne vaut ni $0{,}5$, ni $2$. Relis le rappel de l\'énoncé, puis écris « opposé sur adjacent ».' }];
case 'Trouver l\'erreur : choisir cosinus ou sinus':
return ['1', '2', '3'].filter((k) => k !== q.answer).map((a) => ({ a, m: a > q.answer ? 'Cette ligne découle bien de la précédente. On cherche la **première** ligne fausse : vérifie d\'abord la nature des côtés.' : 'Cette ligne est juste. Contrôle la suite : quel côté, vu de quel angle ?' }));
case 'Corriger l\'erreur : choisir cosinus ou sinus': {
const X = (S.match(/mesure \$(A[BC])\$/) || ['', 'AC'])[1], [g, h] = X === 'AC' ? ['sin', 'cos'] : ['cos', 'sin'];
return autres([{ a: o.decimal(n[0] * Math[h](n[1] * RD), 1), m: `C'est le résultat du travail faux. $[${X}]$ touche-t-il l'angle $\\widehat{ABC}$, ou est-il en face ?` }, ...longueurs(n[0], n[1], g, false)]);
}
case 'Problème : hauteur d\'un bâtiment (angle d\'élévation)': case 'Hauteur d\'un arbre / Tâche Brevet':
return autres(longueurs(n[0], n[1], 'tan', false));
case 'Problème : l\'échelle inclinée':
return autres(longueurs(n[0], n[1], 'sin', false, 2));
case 'Problème type brevet : hauteur d\'un bâtiment (visée depuis les yeux)':
return autres([{ a: o.decimal(n[0] * Math.tan(n[2] * RD), 1), m: 'C\'est la hauteur au-dessus des yeux, pas au-dessus du sol. Que faut-il ajouter ?' }, ...longueurs(n[0], n[2], 'tan', false, 1, n[1])]);
case 'Problème type brevet : le cerf-volant':
return autres([{ a: o.decimal(n[1] * Math.sin(n[2] * RD), 1), m: 'C\'est la hauteur au-dessus de la main, pas au-dessus du sol. Que faut-il ajouter ?' }, ...longueurs(n[1], n[2], 'sin', false, 1, n[0])]);
case 'Problème type brevet : la rampe d\'accès':
return autres([{ a: o.decimal(n[2]), m: 'C\'est l\'angle maximal autorisé. On demande celui que fait la rampe.' }, ...angles(n[1], n[0], 'sin', 1)]);
case 'Problème type brevet : trigonométrie dans un triangle quelconque': {
const K = n[0], b = n[1] * RD, c = n[2] * RD, BH = K * Math.cos(b), HC = K * Math.sin(b) / Math.tan(c);
return autres([
{ a: o.decimal(BH, 1), m: 'C\'est la longueur $BH$. Il reste à calculer $HC$, dans l\'autre triangle rectangle.' }, { a: o.decimal(HC, 1), m: 'C\'est la longueur $HC$. Il reste à ajouter $BH$.' },
{ a: o.decimal(BH + K * Math.sin(b) * Math.tan(c), 1), m: 'Dans le triangle $ACH$, $HC$ est au dénominateur de la tangente : pour l\'isoler, on divise.' },
{ a: [o.decimal(K / Math.cos(b), 1), o.decimal(K / Math.sin(c), 1), o.decimal(K / Math.cos(c), 1), o.decimal(K / Math.tan(c), 1)], m: 'Tu as utilisé la trigonométrie dans $ABC$, qui n\'est pas rectangle. Passe par les triangles $ABH$ et $ACH$.' }
]);
}
}
if (/^Défi/.test(q.title)) {
const [[u, v]] = o.fractions(S);
return autres([
{ a: o.fraction(v - u, v), m: 'Tu as calculé $1$ moins la fraction. Ce sont les **carrés** du cosinus et du sinus dont la somme vaut $1$.' },
{ a: o.fraction(v * v - u * u, v * v), m: 'C\'est le carré du nombre cherché. Il reste à prendre la racine carrée.' },
{ a: o.fraction(u, v), m: 'C\'est la valeur donnée dans l\'énoncé. Le cosinus et le sinus d\'un angle aigu ne sont égaux que pour $45^\\circ$.' }
]);
}
return null;
},
familles_G2() {
return {
1: [
() => {
const n = pick(NOMS), [R] = n, [V, W] = melange(n.slice(1)), [x, y, h] = pick(TRIPLETS), [a, b] = melange([x, y]), g = pick(['cos', 'sin', 'tan']);
const l = { a, o: b, h }, [u, v] = [l[PAIRE[g][0]], l[PAIRE[g][1]]], S = chapeau(R, V, W), Z = chapeau(R, W, V);
const dire = (f, s) => `${NOM[f][0].toUpperCase()}${NOM[f].slice(1)} de l'angle $${s}$`, ici = g === 'cos' ? 'le côté adjacent' : 'le côté opposé', la = g === 'cos' ? 'le côté opposé' : 'le côté adjacent';
const tour = pick([0, 0, 25, -20, 155, 200]) * RD, sens = pick([1, -1]), P = (s, t) => [s * sens * Math.cos(tour) - t * Math.sin(tour), s * sens * Math.sin(tour) + t * Math.cos(tour)];
const autre = g === 'cos' ? 'sin' : 'cos';
return qcm({
title: 'Retrouver l\'angle d\'un quotient', skill: 'Nommer les côtés à partir de chacun des deux angles',
statement: `Les longueurs sont en centimètres.${triangle({ [R]: P(0, 0), [V]: P(a, 0), [W]: P(0, b) }, { cotes: { [R + V]: a, [R + W]: b, [V + W]: h }, droit: R, l: 210, h: 130 })}Que représente le quotient $${frac(u, v)}$ ?`,
bon: dire(g, S),
faux: g === 'tan' ? [
[dire('tan', Z), 'Vu de cet angle, le côté opposé et le côté adjacent s\'échangent : le quotient serait à l\'envers.'],
[dire('sin', S), `Un sinus a toujours l'hypoténuse au dénominateur. Ici, $${v}$ est un côté de l'angle droit.`], [dire('cos', S), `Un cosinus a toujours l'hypoténuse au dénominateur. Ici, $${v}$ est un côté de l'angle droit.`]
] : [
[dire(autre, S), `Vu de cet angle, le côté de longueur $${u}$ est ${ici}, pas ${la}.`], [dire(g, Z), `Vu de cet angle, le côté de longueur $${u}$ est ${la}, pas ${ici}.`],
[dire('tan', pick([S, Z])), `La tangente relie les deux côtés de l'angle droit. Or $${v}$ est la longueur de l'hypoténuse.`]
],
hint1: 'Repère d\'abord l\'hypoténuse. Est-elle dans ce quotient ?',
hint2: g === 'tan' ? `L'hypoténuse n'y est pas : c'est une tangente. De quel angle le côté de longueur $${u}$ est-il le côté opposé ?` : `$${v}$ est l'hypoténuse. Le côté de longueur $${u}$ touche un des angles aigus, et il est en face de l'autre.`,
solution: g === 'tan' ? `Le quotient ne contient pas l'hypoténuse ($${h}$) : c'est une tangente, « opposé sur adjacent ».\n\nLe côté de longueur $${u}$ est en face de l'angle $${S}$, et celui de longueur $${v}$ le touche. C'est donc **la tangente de l'angle $${S}$**.`
: `$${v}$ est la longueur de l'hypoténuse : c'est un cosinus ou un sinus.\n\nVu de l'angle $${S}$, le côté de longueur $${u}$ est ${ici} : c'est **${NOM[g]} de l'angle $${S}$**.\n\nVu de l'autre angle, ce côté est ${la} : $${frac(u, v)}$ est aussi ${NOM[autre]} de l'angle $${Z}$.`
});
},
() => {
const n = pick(NOMS), [R, S, Z] = n, d = 26;
const [p, k, c] = cherche(() => [rnd(2, 8), rnd(2, 6), rnd(0, 1)], ([x, y, t]) => { const [u, v] = t ? [y, x] : [x, y]; return u % v > 0 && u * 4 !== v * 3; }), [V, W] = c ? [S, Z] : [Z, S];
const [op, ad] = c ? [k, p] : [p, k], [X, Y] = [pick([1, -1]), pick([1, -1])];
const A = [0, 0], B = [X * p * d, 0], D = [0, Y * k * d], x0 = Math.min(0, B[0]) - d, x1 = Math.max(0, B[0]) + d, y0 = Math.min(0, D[1]) - d, y1 = Math.max(0, D[1]) + d, centre = milieu(A, B, D);
let g = ''; for (let x = x0; x <= x1; x += d) g += L(x, y0, x, y1, { c: 'var(--fig-grille, #94a3b8)', w: 1 }); for (let y = y0; y <= y1; y += d) g += L(x0, y, x1, y, { c: 'var(--fig-grille, #94a3b8)', w: 1 });
const N = c ? [B, D] : [D, B];
return exo({
title: 'Lire une tangente sur un quadrillage', skill: 'Lire une figure et écrire un quotient', placeholder: 'Ex. : 3/4',
statement: `Les côtés $[${R}${S}]$ et $[${R}${Z}]$ suivent les lignes du quadrillage.${fig(`Quadrillage. Triangle ${n.join('')} rectangle en ${R}. Le côté [${R}${S}], horizontal, mesure ${p} carreaux. Le côté [${R}${Z}], vertical, mesure ${k} carreaux. L'angle marqué est en ${V}.`,
                g + polygone([A, B, D], { fond: C.bleu, f: 0.14, w: 2.6 }) + droit(A, B, D) + angle(N[0], A, N[1], '', { c: C.violet, r: op < ad / 2 ? 42 : 24 }) + nom(A, R, centre) + nom(B, S, centre) + nom(D, Z, centre))}Calculer $\\tan(${chapeau(R, V, W)})$, la tangente de l'angle marqué.${IRR}`,
answer: rep(op, ad), hint1: 'La tangente est un quotient de deux côtés. Lesquels ? Compte leurs carreaux.', hint2: `Vu de l'angle marqué, le côté opposé est $[${R}${W}]$ et le côté adjacent est $[${R}${V}]$.`,
solution: `Vu de l'angle marqué, $[${R}${W}]$ est le côté opposé : $${op}$ carreaux. $[${R}${V}]$ est le côté adjacent : $${ad}$ carreaux.\n\nDonc $\\tan(${chapeau(R, V, W)}) = ${frac(op, ad)}${G.gcd(op, ad) > 1 ? ` = ${fr(op, ad)}` : ''}$.`,
fautes: [{ a: rep(ad, op), m: 'Tu as divisé dans l\'autre sens. La tangente, c\'est TOA : opposé, puis adjacent.' }, { a: rep(op + 1, ad + 1), m: 'As-tu compté les points de la grille ? Une longueur se compte en carreaux, d\'un trait au suivant.' }]
});
},
() => {
const n = pick(NOMS), [R, S, Z] = n, g = pick(['cos', 'sin', 'tan']), f = pick(Object.keys(PAIRE).filter((x) => x !== g)), base = { title: 'Que taper sur la calculatrice ?', skill: 'Choisir entre une touche et sa touche inverse' };
if (rnd(0, 2)) {
const [u, v] = cherche(() => [rnd(2, 11), rnd(3, 12)], ([x, y]) => G.gcd(x, y) === 1 && (g === 'tan' ? x !== y : x < y)), x = ARC[g](u / v) / RD, W = chapeau(R, S, Z);
return qcm(Object.assign(base, {
statement: `La calculatrice est en mode degré. Dans un triangle rectangle, on sait que $\\${g}(${W}) = ${frac(u, v)}$.\n\nQue taper pour obtenir la mesure de l'angle $${W}$ ?`,
bon: `\`${g}⁻¹(${u} ÷ ${v})\``,
faux: [[`\`${g}(${u} ÷ ${v})\``, `La touche $\\${g}$ attend un angle. Or $${frac(u, v)}$ n'est pas un angle : c'est un quotient de deux longueurs.`], ...melange([
[`\`${u} ÷ ${v}\``, `Ce calcul redonne la valeur ${DU[g]}. On cherche une mesure en degrés.`],
[`\`${g}⁻¹(${v} ÷ ${u})\``, g === 'tan' ? 'Tu as retourné le quotient. Il est déjà calculé dans le bon ordre : recopie-le.' : `Tu as retourné le quotient. ${v} ÷ ${u} dépasse $1$ : aucun angle n'a ce ${g === 'cos' ? 'cosinus' : 'sinus'}, la calculatrice affiche une erreur.`],
[`\`${f}⁻¹(${u} ÷ ${v})\``, `L'énoncé donne la valeur ${DU[g]}, pas celle ${DU[f]}.`]])],
hint1: 'Que connaît-on : un angle, ou un quotient ? Et que cherche-t-on ?', hint2: `On connaît le quotient et on cherche l'angle : c'est le chemin inverse de la touche $\\${g}$.`,
solution: `On connaît la valeur ${DU[g]} et on cherche l'angle : c'est la touche inverse, $\\${g}^{-1}$. On tape **\`${g}⁻¹(${u} ÷ ${v})\`**.\n\nLa calculatrice affiche environ $${nb(+x.toFixed(2))}$ : l'angle $${W}$ mesure environ $${Math.round(x)}^\\circ$.`
}));
}
const a = rnd(21, 69, [30, 45, 60]), K = rnd(4, 15);
return qcm(Object.assign(base, {
statement: `La calculatrice est en mode degré. On sait que $\\${g}(${a}^\\circ) = \\dfrac{x}{${K}}$, où $x$ est une longueur.\n\nQue taper pour obtenir $x$ ?`,
bon: `\`${K} × ${g}(${a})\``,
faux: [[`\`${K} × ${g}⁻¹(${a})\``, `La touche $\\${g}^{-1}$ sert à trouver un angle. Ici, l'angle est déjà connu : c'est la longueur qui manque.`], ...melange([
[`\`${K} ÷ ${g}(${a})\``, `Tu as divisé $${K}$ par ${NOM[g]}. Or $x$ est au numérateur : comment faire disparaître le dénominateur $${K}$ ?`],
[`\`${g}(${a}) ÷ ${K}\``, `Tu as divisé encore une fois par $${K}$. Il faut au contraire faire disparaître ce dénominateur.`],
[`\`${g}(${K} × ${a})\``, `C'est ${NOM[g]} d'un angle de $${a}^\\circ$, pas d'un angle $${K}$ fois plus grand. L'angle reste seul dans la parenthèse.`]])],
hint1: 'Que connaît-on : un angle, ou un quotient ? Et que cherche-t-on ?', hint2: `L'angle est connu : la touche $\\${g}$ suffit. Pour isoler $x$, on multiplie les deux membres par $${K}$.`,
solution: `L'angle est connu : c'est la touche $\\${g}$, sans l'inverse. On isole $x$ en multipliant les deux membres par $${K}$ : $x = ${K} \\times \\${g}(${a}^\\circ)$.\n\nOn tape **\`${K} × ${g}(${a})\`**, qui affiche environ $${nb(+(K * Math[g](a * RD)).toFixed(2))}$.`
}));
}
],
2: [
() => {
const a = pick([35, 40, 50, 55]), K = rnd(4, 9), bon = pick(CAS), g = quotient(...bon), l = melange([bon, bon.slice().reverse(), ...tire(CAS.filter((c) => quotient(...c) !== g), 2)]), rang = ['A', 'B', 'C', 'D'], lettre = rang[l.indexOf(bon)];
const OU = { h: 'sur le côté en face de l\'angle droit', o: `sur le côté en face de l'angle de ${a}°`, a: `sur le côté entre l'angle droit et l'angle de ${a}°` };
let bord = 0;
const mini = ([u, v], i) => {
const c = rnd(0, 1), [w, h] = c ? [Math.cos(a * RD), Math.sin(a * RD)] : [Math.sin(a * RD), Math.cos(a * RD)], k = Math.min(88 / w, 92 / h), debout = u === (c ? 'o' : 'a'), X = (i % 2 && debout && bord) || pick([1, -1]), Y = pick([1, 1, -1]), O = [155 * (i % 2), 164 * (i > 1)];
bord = debout ? X : 0;
const R = [O[0] - X * w * k / 2, O[1] + (Y > 0 ? 46 : 46 - h * k)], H = [R[0] + X * w * k, R[1]], B = [R[0], R[1] - Y * h * k], [V, W] = c ? [H, B] : [B, H], M = milieu(R, V, W), S = { h: [V, W], a: [R, V], o: [R, W] };
return polygone([R, V, W], { fond: C.bleu, f: 0.08 }) + droit(R, V, W) + angle(V, R, W, `${a}°`, { c: C.violet, r: a > 45 ? 20 : c ? 26 : 34 }) + cote(...S[u], `${K} cm`, M, { c: C.bleu }) + cote(...S[v], 'x', M, { c: C.orange, t: 16 }) + T(O[0], O[1] + 82, rang[i], { t: 16, g: 700 });
};
const egalite = `\\${g}(${a}^\\circ) = ${divise(bon) ? `\\dfrac{${K}}{x}` : `\\dfrac{x}{${K}}`}`;
return exo({
title: 'Du calcul à la figure', skill: 'Retrouver la situation derrière une formule', placeholder: 'Une lettre',
statement: `Voici un calcul : $$x = ${formule(bon, K, a)}$$${fig(`Quatre triangles rectangles, chacun avec un angle de ${a}°. ${l.map(([u, v], i) => `${rang[i]} : ${K} cm ${OU[u]}, x ${OU[v]}`).join(' ; ')}.`, l.map(mini).join(''))}De quelle figure vient ce calcul ?\n\n*Écrire une seule lettre.*`,
answer: lettre, hint1: 'Remonte le calcul : de quelle égalité, avec un quotient de deux côtés, vient-il ?', hint2: `On part de $${egalite}$. Quel côté mesure $${K}$ cm ? Quel côté mesure $x$ ?`,
solution: `Ce calcul vient de l'égalité $${egalite}$. Dans ${NOM[g]}, on divise ${LE[PAIRE[g][0]]} par ${LE[PAIRE[g][1]]} : $${K}$ cm est ${LE[bon[0]]} et $x$ est ${LE[bon[1]]}. C'est la figure **${lettre}**.\n\nDans les autres figures, il faudrait calculer ${l.map((c, i) => (c === bon ? '' : `$${formule(c, K, a)}$ (${rang[i]})`)).filter(Boolean).join(', ')}.`,
fautes: l.map((c, i) => ({ a: rang[i], m: `Dans cette figure, $${K}$ cm est ${LE[c[0]]} et $x$ est ${LE[c[1]]} : on ${divise(c) ? 'diviserait' : 'multiplierait'} $${K}$ par ${NOM[quotient(...c)]}.` })).filter((x) => x.a !== lettre)
});
},
() => {
return multi({
titre: 'Comparer sans calculer', competence: 'Prévoir la taille d\'un résultat', sujet: 'La calculatrice est restée au fond du sac : il faut raisonner.',
propositions: cherche(() => {
const d = (x) => `${x}^\\circ`, [f, h] = [pick(['cos', 'sin']), pick(['cos', 'sin'])], K = rnd(5, 20), a = rnd(20, 70), fois = rnd(0, 1), grand = rnd(0, 1), L1 = rnd(5, 20), t = pick([rnd(20, 38), rnd(52, 70)]), [x, y] = cherche(() => [rnd(12, 40), rnd(50, 78)], ([u, v]) => u + v !== 90), haut = rnd(0, 1), [u, v] = haut ? [y, x] : [x, y];
const c = rnd(12, 40), e = pick([90 - c, 90 - c, 100 - c]), s = rnd(32, 43), plus = (b) => (b ? 'plus grand' : 'plus petit');
return [
{ t: `$${K} ${fois ? '\\times' : '\\div'} \\${f}(${d(a)})$ est ${plus(grand)} que $${K}$.`, v: fois !== grand, p: `Un ${f === 'cos' ? 'cosinus' : 'sinus'} d'angle aigu est compris entre $0$ et $1$. ${fois ? 'Multiplier par un tel nombre donne un résultat plus petit.' : 'Diviser par un tel nombre donne un résultat plus grand.'}` },
{ t: `$${L1} \\times \\tan(${d(t)})$ est plus grand que $${L1}$.`, v: t > 45, p: t > 45 ? 'Au-delà de $45^\\circ$, le côté opposé est plus long que le côté adjacent : la tangente dépasse $1$.' : 'En dessous de $45^\\circ$, le côté opposé est plus court que le côté adjacent : la tangente est plus petite que $1$.' },
{ t: `$\\${h}(${d(u)})$ est plus grand que $\\${h}(${d(v)})$.`, v: (h === 'sin') === (u > v), p: h === 'sin' ? 'Pour une même hypoténuse, plus l\'angle est grand, plus le côté opposé est long : le sinus augmente.' : 'Pour une même hypoténuse, plus l\'angle est grand, plus le côté adjacent est court : le cosinus diminue.' },
rnd(0, 1) ? { t: `$\\sin(${d(2 * s)})$ est le double de $\\sin(${d(s)})$.`, v: false, p: `$\\sin(30^\\circ) = 0{,}5$, donc $\\sin(${d(s)})$ dépasse $0{,}5$ : son double dépasserait $1$, ce qui est impossible pour un sinus.` }
: { t: `$\\cos(${d(c)})$ est égal à $\\sin(${d(e)})$.`, v: c + e === 90, p: `$${c} + ${e} = ${c + e}$ : ${c + e === 90 ? 'ce sont les deux angles aigus d\'un même triangle rectangle. Le côté adjacent à l\'un est opposé à l\'autre.' : 'ce ne sont pas les deux angles aigus d\'un triangle rectangle. Il faudrait une somme de $90^\\circ$.'}` }
];
}, (l) => l.some((x) => x.v) && l.some((x) => !x.v)),
indice: 'Un cosinus, un sinus, une tangente : lesquels restent plus petits que $1$ ? Que deviennent-ils quand l\'angle grandit ?',
indice2: 'Imagine une échelle de longueur fixe, que l\'on redresse. La hauteur atteinte grandit, la distance au mur diminue.'
});
},
() => {
const n = pick(NOMS), [R] = n, [V, W] = melange(n.slice(1)), a = cherche(() => 2 * rnd(24, 34), (x) => x !== 60), c = 90 - a, but = pick(['a', 'o']), f = but === 'a' ? 'sin' : 'cos', g = f === 'sin' ? 'cos' : 'sin';
const table = (k, x) => +Math[k](x * RD).toFixed(3), lu = (k, x) => Math[k](x * RD).toFixed(3).replace('.', '{,}'), H = cherche(() => rnd(12, 40), (x) => net(x * table(f, c)) && Math.round(10 * x * table(f, c)) === Math.round(10 * x * Math[f](c * RD)));
const l = cherche(() => [c, a / 2, ...tire([12, 15, 18, 21, 29, 35, 39, 43, 45].filter((x) => x !== c && x !== a / 2), 2)].sort((x, y) => x - y), (t) => t[3] !== a / 2), X = R + (but === 'a' ? V : W), v = H * table(f, c), d = (x) => rep(+x.toFixed(1)), ici = f === 'sin' ? 'le côté opposé' : 'le côté adjacent';
return exo({
title: 'La table s\'arrête à 45°', skill: 'Utiliser l\'autre angle aigu', placeholder: 'Ex. : 3,4',
statement: `Avant les calculatrices, on lisait les sinus et les cosinus dans une table. En voici un extrait : elle s'arrêtait à $45^\\circ$.${tableau([['Angle', ...l.map((x) => `$${x}^\\circ$`)], ['Sinus', ...l.map((x) => `$${lu('sin', x)}$`)], ['Cosinus', ...l.map((x) => `$${lu('cos', x)}$`)]])}${dessin([R, V, W], a, { [V + W]: `${H} cm`, [X]: '?' }, 110)}Avec cette table, calculer la longueur $${X}$, en centimètres. Arrondir au dixième.`,
answer: d(v), hint1: `L'angle de $${a}^\\circ$ n'est pas dans la table. Quel autre angle du triangle peut-on utiliser ?`, hint2: `L'autre angle aigu mesure $90 - ${a} = ${c}^\\circ$. Vu de cet angle, $[${X}]$ est-il le côté opposé ou le côté adjacent ?`,
solution: `Les deux angles aigus ont pour somme $90^\\circ$ : l'angle de sommet $${W}$ mesure $90 - ${a} = ${c}^\\circ$.\n\nVu de cet angle, $[${X}]$ est ${ici}, et $[${V + W}]$ est l'hypoténuse : $\\${f}(${c}^\\circ) = \\dfrac{${X}}{${H}}$.\n\nOn lit $${lu(f, c)}$ dans la table, donc :\n\n$${X} \\approx ${H} \\times ${lu(f, c)} ${Math.abs(v * 10 - Math.round(v * 10)) < 1e-6 ? '=' : '\\approx'} ${nb(+v.toFixed(1))}$.\n\n$[${X}]$ mesure environ $${nb(+v.toFixed(1))}$ cm.`,
fautes: trier(d(v), [unite(v),
{ a: d(H * table(g, c)), m: `Tu as pris la ligne du ${g === 'cos' ? 'cosinus' : 'sinus'}. Vu de l'angle que tu as lu, $[${X}]$ est-il en face de l'angle, ou le touche-t-il ?` },
{ a: [d(H * table('sin', a / 2)), d(H * table('cos', a / 2))], m: `Tu as pris la moitié de l'angle. Dans un triangle rectangle, c'est la somme des deux angles aigus qui est connue.` },
{ a: [d(H / table(f, c)), d(H / table(g, c))], m: 'Tu as divisé. Tu trouves un côté plus long que l\'hypoténuse : c\'est impossible.' },
{ a: d(H * table(g, Math.max(...l))), m: 'As-tu pris l\'angle le plus proche dans la table ? Un autre angle du triangle y figure, avec sa valeur précise.' }
])
});
}
],
3: [
() => {
const n = pick(NOMS), [R] = n, [V, W] = melange(n.slice(1)), e = prenom(), Il = e.il[0].toUpperCase() + e.il.slice(1), S = { h: V + W, a: R + V, o: R + W };
const { c, g, a, K, div, vrai, l, bon } = cherche(() => {
const c = pick(CAS), g = quotient(...c), a = rnd(24, 66), K = rnd(6, 20), div = divise(c), x = `${K}`, d = `${a}^\\circ`;
const f = (k, op, y) => [op ? K / Math[k](y) : K * Math[k](y), op ? `\\dfrac{${x}}{\\${k}(${y === a ? a : d})}` : `${x} \\times \\${k}(${y === a ? a : d})`], l = [
[div ? `${Il} a multiplié au lieu de diviser` : `${Il} a divisé au lieu de multiplier`, ...f(g, !div, a * RD)],
...Object.keys(PAIRE).filter((k) => k !== g).map((k) => [`${Il} a utilisé ${NOM[k]} à la place ${DU[g]}`, ...f(k, div, a * RD)]), ['Sa calculatrice est en radians', ...f(g, div, a)]];
return { c, g, a, K, div, vrai: f(g, div, a * RD), l, bon: pick(l) };
}, (o) => { const v = [o.vrai, ...o.l.map((x) => x.slice(1))].map((x) => x[0]); return o.a % 15 && o.bon[1] > 1 && o.bon[1] < 60 && v.every((x, i) => Math.abs(x) < 300 && net(Math.abs(x), 1, 0.03) && v.every((y, k) => k === i || Math.abs(x - y) > 0.4)); });
const X = S[c[1]], A = (v) => nb(+v.toFixed(1)), radian = bon === l[3];
return qcm({
title: 'D\'où vient ce résultat faux ?', skill: 'Contrôler un résultat et retrouver une erreur',
statement: `Dans ce triangle rectangle, ${e.nom} veut calculer $${X}$.${dessin([R, V, W], a, { [S[c[0]]]: `${K} cm`, [X]: '?' })}${Il} trouve environ $${A(bon[1])}$ cm, mais ce résultat est faux. Une seule erreur l'explique : laquelle ?`,
bon: bon[0], faux: l.filter((x) => x !== bon).map((x) => [x[0], `Essaie cette erreur : ${x === l[3] ? 'en radians, ' : ''}$ {${x[2]} \\approx ${A(x[1])}}$. Ce n'est pas le résultat annoncé.`]),
hint1: 'Fais d\'abord le calcul juste. Puis refais-le en commettant, une par une, les erreurs proposées.', hint2: `Le calcul juste est $${X} = ${vrai[1]}$. Quelle erreur le change en $${A(bon[1])}$ ?`,
solution: `Vu de l'angle de $${a}^\\circ$, $[${S[c[0]]}]$ est ${LE[c[0]]} et $[${X}]$ est ${LE[c[1]]} : on utilise ${NOM[g]}. Le calcul juste donne $ {${X} = ${vrai[1]} \\approx ${A(vrai[0])}}$ cm.\n\nOn essaie les erreurs. ${radian ? 'En radians, ' : 'Une seule donne le résultat annoncé : '}$ {${bon[2]} \\approx ${A(bon[1])}}$${radian ? ', le résultat annoncé' : ''}. **${bon[0]}**.${radian ? '\n\nLe bon réflexe : avant de commencer, $\\sin(30)$ doit afficher $0{,}5$.' : ''}`
});
},
() => {
const sens = rnd(0, 1), [K, a, r] = sens ? cherche(() => { const k = rnd(8, 16), t = 2 * rnd(21, 40); return [k, t, 2 * k * Math.sin(t / 2 * RD)]; }, ([, t, x]) => t !== 60 && net(x)) : cherche(() => { const k = rnd(8, 16), x = rnd(4, 20); return [k, 2 * Math.asin(x / 2 / k) / RD, x]; }, ([k, t, x]) => x !== k && t > 28 && t < 84 && net(t, 0));
const m = a / 2, d = (x) => dec(x, sens ? 1 : 0), h = m * RD, O = [0, 0], P = [-130 * Math.sin(h), 130 * Math.cos(h)], M = [-P[0], P[1]], H = [0, P[1]], la = nb(+m.toFixed(1)), re = nb(+r.toFixed(1));
const compas = fig(`Compas ouvert, vu de face. De la charnière à la pointe et de la charnière à la mine, chaque branche mesure ${K} cm. Angle entre les deux branches : ${sens ? `${a}°` : '?'}. Distance entre la pointe et la mine : ${sens ? '?' : `${r} cm`}.`,
L(P[0] - 26, P[1], M[0] + 26, P[1], { c: C.gris, w: 1.5 }) + L(0, 0, 0, -20, { w: 6 }) + ligne([P, O, M], { w: 5 }) + L(M[0] - 9 * Math.sin(h), M[1] - 9 * Math.cos(h), M[0], M[1], { c: C.orange, w: 7 }) + cercle(0, 0, 7, { fond: C.fond, f: 1 }) + angle(O, P, M, sens ? `${a}°` : '?', { c: C.violet, r: 36 }) + cote(O, P, `${K} cm`, M) + cote(O, M, `${K} cm`, P) + T(0, P[1] + 20, sens ? '?' : `${r} cm`, { c: C.bleu }));
const moitie = fig(`Triangle isocèle partagé par sa hauteur en deux triangles rectangles. Dans chacun : hypoténuse ${K} cm.`, polygone([P, O, M], { fond: C.bleu, f: 0.1 }) + L(0, 0, 0, P[1], { c: C.vert, d: '5 4' }) + droit(H, O, M) + angle(O, H, M, '', { c: C.violet, r: 40 }) + angle(O, H, P, '', { c: C.violet, r: 40 }) + code(P, H, 2) + code(H, M, 2) + cote(O, M, `${K} cm`, P));
const debut = `Les deux branches et le rayon forment un triangle **isocèle**, pas un triangle rectangle. Sa hauteur le partage en deux triangles rectangles identiques.${moitie}`;
return exo({
title: 'L\'ouverture du compas', skill: 'Faire apparaître un triangle rectangle', placeholder: sens ? 'Ex. : 3,4' : 'Ex. : 12',
statement: `Les branches de ce compas mesurent $${K}$ cm.${compas}${sens ? `On les écarte de $${a}^\\circ$. Calculer le rayon du cercle tracé, en centimètres. Arrondir au dixième.` : `On veut tracer un cercle de rayon $${r}$ cm. Calculer l'angle entre les deux branches, en degrés. Arrondir au degré.`}`,
answer: d(sens ? r : a), hint1: 'Le triangle formé par les branches et le rayon est-il rectangle ? Quelle droite peut-on tracer ?',
hint2: sens ? `La hauteur du triangle isocèle partage l'angle en deux angles de $${m}^\\circ$. Dans chaque triangle rectangle, l'hypoténuse mesure $${K}$ cm.` : `La hauteur du triangle isocèle partage le rayon en deux segments de $${nb(r / 2)}$ cm. Dans chaque triangle rectangle, l'hypoténuse mesure $${K}$ cm.`,
solution: sens ? `${debut}Dans l'un d'eux, l'angle en haut mesure $${a} \\div 2 = ${m}^\\circ$ et l'hypoténuse $${K}$ cm. Le côté opposé à cet angle, la moitié du rayon, mesure $${K} \\times \\sin(${m}^\\circ)$.\n\nLe rayon mesure donc $ {2 \\times ${K} \\times \\sin(${m}^\\circ) \\approx ${re}}$ cm.`
: `${debut}Dans l'un d'eux, le côté opposé à l'angle du haut mesure $${r} \\div 2 = ${nb(r / 2)}$ cm et l'hypoténuse $${K}$ cm. Le sinus de cet angle vaut $\\dfrac{${nb(r / 2)}}{${K}}$ : avec la touche $\\sin^{-1}$, on trouve environ $${la}^\\circ$.\n\nL'angle entre les branches est le double : environ $${Math.round(a)}^\\circ$.`,
fautes: trier(d(sens ? r : a), sens ? [unite(r),
{ a: [d(r / 2), String(Math.round(r / 2))], m: 'C\'est seulement la moitié du rayon : le côté d\'un des deux triangles rectangles. Que reste-t-il à faire ?' },
{ a: [d(K * Math.sin(a * RD)), d(K * Math.tan(a * RD)), d(K * Math.cos(a * RD))], m: 'Tu as fait comme si le triangle du compas était rectangle. Il est seulement isocèle : trace sa hauteur.' },
{ a: d(2 * +(r / 2).toFixed(1)), m: 'Tu as arrondi avant de doubler. Garde la valeur de la calculatrice jusqu\'à la dernière opération.' },
{ a: [d(2 * K * Math.cos(h)), d(K * Math.cos(h))], m: 'Le cosinus donne la hauteur du triangle isocèle. La moitié du rayon est en face de l\'angle : c\'est le côté opposé.' },
{ a: d(2 * K * Math.tan(h)), m: 'La tangente ne contient pas l\'hypoténuse. Or la longueur connue, celle d\'une branche, est l\'hypoténuse.' }
] : [
{ a: d(m), m: 'C\'est seulement la moitié de l\'ouverture : l\'angle d\'un des deux triangles rectangles. Que reste-t-il à faire ?' },
{ a: [r < K ? d(Math.asin(r / K) / RD) : '', d(Math.atan(r / K) / RD), r < K ? d(Math.acos(r / K) / RD) : ''].filter(Boolean), m: 'Tu as fait comme si le triangle du compas était rectangle. Il est seulement isocèle : trace sa hauteur.' },
{ a: String(2 * Math.round(m)), m: 'Tu as arrondi avant de doubler. Garde la valeur de la calculatrice jusqu\'à la dernière opération.' },
{ a: [d(90 - m), d(180 - a)], m: 'C\'est l\'angle du bas, entre une branche et la feuille, ou son double. On cherche celui du haut, entre les deux branches.' },
{ a: r < K ? d(2 * Math.asin(r / K) / RD) : 'NaN', m: 'As-tu pris le rayon entier comme côté opposé ? Dans un des deux triangles rectangles, il n\'y en a que la moitié.' }
])
});
},
() => {
const e = prenom(), [k, pas, cm] = cherche(() => [rnd(2, 4), pick([25, 40, 50]), rnd(5, 22) / 10], ([n, x, y]) => { const t = Math.atan(n * x / 250 / y) / RD; return t > 18 && t < 42 && net(t, 0, 0.12) && Math.round(t) !== 30; });
const bas = 100 * rnd(11, 22) + pick([0, pas]), D = k * pas, dist = 250 * cm, x = Math.atan(D / dist) / RD, r = Math.round(x), alt = (i) => bas + i * pas, Y = (i, u) => 30 + 38 * (k - i) + 8 * Math.sin(u / 30 + i * 0.8);
const g = rnd(50, 90), h = g + rnd(20, 50), P = [g, Y(0, g)], Q = [h, Y(k, h)], j = k >> 1, X = g + (h - g) * (j + 0.5) / k + 12; let s = '';
for (let i = 0; i <= k; i++) { const l = []; for (let u = 0; u <= 210; u += 7) l.push([u, Y(i, u)]); s += ligne(l, { c: C.orange, w: 1.6 }) + T(216, Y(i, 210) + 5, `${txt(alt(i))} m`, { a: 'start', t: 13, c: C.orange }); }
return exo({
title: 'Une pente lue sur une carte', skill: 'Extraire les longueurs utiles d\'un document', placeholder: 'Ex. : 12',
statement: `En hiver, une pente de plus de $30^\\circ$ peut partir en avalanche. ${e.nom} étudie une carte au $1/25\\,000$. Chaque courbe relie des points de même altitude.${fig(`Carte. ${k + 1} courbes de niveau, d'altitudes ${Array.from({ length: k + 1 }, (_, i) => `${txt(alt(i))} m`).join(', ')}. G est sur la courbe ${txt(alt(0))} m, H est sur la courbe ${txt(alt(k))} m. Sur la carte, la distance entre G et H est ${txt(cm)} cm.`,
                s + L(...P, ...Q, { c: C.bleu, w: 2.4 }) + point(P) + point(Q) + T(P[0], P[1] + 20, 'G', { g: 700 }) + T(Q[0], Q[1] - 10, 'H', { g: 700 }) + T(X, (Y(j, X + 23) + Y(j + 1, X + 23)) / 2 + 5, `${txt(cm)} cm`, { a: 'start', c: C.bleu, h: 1 }))}Calculer l'angle que fait la pente avec l'horizontale entre $G$ et $H$. Arrondir au degré.`,
answer: String(r), hint1: 'Imagine la pente vue de profil : un triangle rectangle. Quels côtés la carte permet-elle de calculer ?',
hint2: `$1$ cm sur la carte représente $25\\,000$ cm, soit $250$ m. Cherche la distance horizontale, puis la différence d'altitude.`,
solution: `Sur la carte, $1$ cm représente $25\\,000$ cm, soit $250$ m. La distance horizontale est $${nb(cm)} \\times 250 = ${nb(dist)}$ m.\n\nDe $G$ à $H$, on monte de $${nb(alt(k))} - ${nb(alt(0))} = ${D}$ m.\n\nVu de profil, ces deux longueurs sont les côtés de l'angle droit. La tangente de l'angle vaut $\\dfrac{${D}}{${nb(dist)}}$ : la touche $\\tan^{-1}$ donne environ $${r}^\\circ$. Cette pente ${r > 30 ? 'dépasse' : 'reste en dessous de'} $30^\\circ$.`,
fautes: trier(String(r), [
{ a: [dec(Math.atan(alt(k) / dist) / RD, 0), dec(Math.atan(alt(0) / dist) / RD, 0)], m: 'As-tu pris une altitude comme hauteur ? Entre $G$ et $H$, on ne monte que de la différence des deux altitudes.' },
{ a: [dec(Math.atan(D / cm) / RD, 0), dec(Math.atan(D / dist * 10) / RD, 0), dec(Math.atan(D / dist * 100) / RD, 0), dec(Math.atan(D / dist / 10) / RD, 0)], m: 'Vérifie l\'échelle : $1$ cm sur la carte représente $25\\,000$ cm sur le terrain. Combien de mètres cela fait-il ?' },
{ a: [dec(D / dist * 100, 0), dec(D / dist * 100, 1)], m: 'C\'est la pente en pourcentage. On demande l\'angle : quelle touche passe d\'un quotient à un angle ?' }, ...angles(D, dist, 'tan')])
});
}
],
4: [
() => {
const [u, v, h, k] = pick([[3, 4, 5, 5 * rnd(4, 8)], [5, 12, 13, rnd(6, 16)], [8, 15, 17, rnd(5, 12)], [20, 21, 29, rnd(3, 8)], [28, 45, 53, rnd(2, 4)], [12, 35, 37, rnd(3, 6)]]), [a, b] = melange([u * k, v * k]), c = h * k, sens = pick(['gauche', 'droite']), t = Math.atan(a / b) / RD, r = Math.round(180 - t), d = (x) => dec(x, 0);
const s = sens === 'gauche' ? -1 : 1, P = [[0, 0], [a, 0], [a, s * b]], z = 170 / Math.max(a, b * 1.25), Q = P.map((x) => [x[0] * z, x[1] * z]), F = [Q[2][0], Q[2][1] + s * 42], M = milieu(...Q);
return exo({
title: 'Fermer le triangle', skill: 'Calculer un angle pour un programme', placeholder: 'Ex. : 60',
statement: `Avec ce programme, le lutin doit tracer un triangle et revenir à son point de départ.${programme(['stylo en position d\'écriture', `avancer de ${a} pas`, `tourner à ${sens} de 90 degrés`, `avancer de ${b} pas`, `tourner à ${sens} de (?) degrés`, `avancer de ${c} pas`], 'scratch')}Par quel nombre faut-il remplacer le point d'interrogation ? Arrondir à l'unité.`,
answer: String(r), hint1: 'Dessine le trajet à main levée. Quel angle du triangle les longueurs permettent-elles de calculer ?',
hint2: `Au dernier sommet, la tangente de l'angle du triangle vaut $\\dfrac{${a}}{${b}}$. Mais le lutin arrive en regardant vers l'extérieur du triangle.`,
solution: `Les deux premiers côtés forment un angle droit. L'angle du triangle au dernier sommet, en vert, a pour côté opposé $${a}$ pas et pour côté adjacent $${b}$ pas. Sa tangente vaut $\\dfrac{${a}}{${b}}$ : il mesure environ $${nb(+t.toFixed(1))}^\\circ$.${fig(`Trajet du lutin : ${a} pas, un quart de tour, ${b} pas. Sa direction est prolongée en pointillés. En vert, l'angle du triangle ; en violet, l'angle dont il tourne.`,
                polygone(Q, { fond: C.bleu, f: 0.1 }) + droit(Q[1], Q[0], Q[2]) + L(...Q[2], ...F, { d: '5 4', c: C.gris }) + angle(Q[2], Q[0], Q[1], '', { c: C.vert, r: 30 }) + angle(Q[2], F, Q[0], '', { c: C.violet, r: 20 }) + cote(Q[0], Q[1], String(a), M) + cote(Q[1], Q[2], String(b), M) + cote(Q[0], Q[2], String(c), M))}Le lutin regarde droit devant lui, dans le prolongement du deuxième côté. Il doit donc tourner du reste de l'angle plat, en violet : $180 - ${nb(+t.toFixed(1))} = ${nb(+(180 - t.toFixed(1)).toFixed(1))}$. On écrit **${r}**.`,
fautes: trier(String(r), [
{ a: d(t), m: 'C\'est l\'angle du triangle. Le lutin, lui, regarde droit devant, dans le prolongement du côté qu\'il vient de tracer : de combien pivote-t-il ?' },
{ a: [d(90 + t), d(90 - t)], m: 'As-tu calculé l\'angle au point de départ ? Le lutin tourne à l\'autre bout du deuxième côté : là, quel côté est en face ?' },
{ a: '120', m: 'Tourner de $120^\\circ$ convient pour un triangle équilatéral. Celui-ci a un angle droit et trois longueurs différentes.' },
{ a: '90', m: 'Avec un autre quart de tour, le lutin tracerait trois côtés d\'un rectangle. Il ne reviendrait pas à son départ.' },
{ a: ['135', '45'], m: 'Cette valeur correspond à un triangle rectangle isocèle. Ici, les deux premiers côtés n\'ont pas la même longueur.' }
])
});
},
() => {
const n = pick([5, 8, 10, 12]), nomP = { 5: 'pentagone', 8: 'octogone', 10: 'décagone', 12: 'dodécagone' }[n], R = cherche(() => rnd(4, 25), (x) => x !== n && net(2 * n * x * Math.sin(Math.PI / n))), dm = 180 / n, h = dm * RD, tour = 2 * n * R * Math.sin(h), d = (x) => dec(x, 1), A = nb(+tour.toFixed(1)), O = [0, 0];
const S = Array.from({ length: n }, (_, i) => [84 * Math.sin(h + 2 * i * h), 84 * Math.cos(h + 2 * i * h)]), M = S[0], N = S[n - 1], H = [0, M[1]], z = 128 / M[1], g = Math.min(z, 80 / M[0]), [m2, n2, h2] = [M, N, H].map((x) => [x[0] * g, x[1] * g]);
return exo({
title: 'Le grillage de l\'enclos', skill: 'Découper une figure en triangles rectangles', placeholder: 'Ex. : 12,5',
statement: `Un enclos a la forme d'un ${nomP} régulier : ses $${n}$ côtés ont la même longueur. Aux sommets, il y a des piquets, tous plantés à $${R}$ m du centre.${fig(`Polygone régulier à ${n} côtés, de centre O. La distance du centre à chaque sommet est ${R} m.`, polygone(S, { fond: C.vert, f: 0.1, c: C.vert }) + L(0, 0, ...M, { d: '5 4', w: 1.6 }) + L(0, 0, ...N, { d: '5 4', w: 1.6 }) + S.map((x) => point(x)).join('') + point(O) + T(0, -9, 'O', { g: 700 }) + cote(O, M, `${R} m`, N))}Quelle longueur de grillage faut-il pour en faire le tour ? Répondre en mètres. Arrondir au dixième.`,
answer: d(tour), hint1: `Relie le centre à tous les piquets. Quel angle au centre obtient-on dans chacun des $${n}$ triangles ? Ces triangles sont-ils rectangles ?`,
hint2: `Chaque triangle a un angle de $360 \\div ${n} = ${360 / n}^\\circ$ au centre. Sa hauteur le partage en deux triangles rectangles, d'hypoténuse $${R}$ m.`,
solution: `En reliant le centre aux piquets, on obtient $${n}$ triangles isocèles identiques. Leur angle au centre mesure $360 \\div ${n} = ${360 / n}^\\circ$.\n\nLa hauteur de l'un d'eux le partage en deux triangles rectangles, avec un angle de $${nb(dm)}^\\circ$ et une hypoténuse de $${R}$ m.${fig(`Un des triangles, partagé par sa hauteur. Hypoténuse : ${R} m. Angle au centre de chaque moitié : ${txt(dm)}°.`, polygone([O, m2, n2], { fond: C.vert, f: 0.1 }) + L(0, 0, ...h2, { c: C.vert, d: '5 4' }) + droit(h2, O, m2) + angle(O, h2, m2, '', { c: C.violet, r: 44 }) + T(46 * Math.tan(h) + 8, 46, `${txt(dm)}°`, { c: C.violet, t: 13, a: 'start' }) + code(n2, h2, n > 8 ? 1 : 2) + code(h2, m2, n > 8 ? 1 : 2) + cote(O, n2, `${R} m`, m2))}La moitié d'un côté mesure $${R} \\times \\sin(${nb(dm)}^\\circ)$ mètres. Le tour contient $${2 * n}$ de ces moitiés :\n\n$ {${2 * n} \\times ${R} \\times \\sin(${nb(dm)}^\\circ) \\approx ${A}}$.\n\nIl faut environ $${A}$ m de grillage. Contrôle : c'est un peu moins que le cercle de rayon $${R}$ m, long d'environ $${nb(+(2 * Math.PI * R).toFixed(1))}$ m.`,
fautes: trier(d(tour), [unite(tour),
{ a: [d(tour / 2)], m: 'C\'est la moitié du tour. As-tu compté une seule moitié de chaque côté ?' },
{ a: [d(tour / n), d(tour / 2 / n)], m: 'C\'est la longueur d\'un seul côté, ou de sa moitié. On demande le tour complet de l\'enclos.' },
{ a: [d(2 * Math.PI * R)], m: 'C\'est la longueur du cercle qui passe par les piquets. Le grillage, lui, va tout droit d\'un piquet à l\'autre.' },
{ a: d(n * R), m: 'C\'est comme si chaque côté était aussi long que la distance au centre : ce n\'est vrai que pour l\'hexagone régulier. As-tu bien pris la **moitié** de l\'angle au centre ?' },
{ a: [d(n * R * Math.sin(2 * h)), d(2 * n * R * Math.sin(2 * h)), d(n * R * Math.tan(2 * h))], m: 'Tu as utilisé l\'angle au centre entier. Dans un triangle rectangle, il n\'y en a que la moitié.' },
{ a: [d(n * +(tour / n).toFixed(1)), d(2 * n * +(tour / 2 / n).toFixed(1)), String(n * Math.round(tour / n))], m: 'Tu as arrondi un côté avant de multiplier. Garde la valeur de la calculatrice jusqu\'à la dernière opération.' },
{ a: [d(2 * n * R * Math.tan(h)), d(2 * n * R * Math.cos(h)), d(n * R * Math.cos(h))], m: 'Dans le petit triangle rectangle, la distance au centre est l\'hypoténuse, et la moitié du côté est en face de l\'angle : quel quotient les relie ?' }
])
});
},
() => {
const e = prenom(), face = rnd(0, 1), d = (x) => dec(x, 1), h = (D, x) => D * Math.tan(x * RD);
const [D, a, b] = cherche(() => (face ? [rnd(12, 30), rnd(14, 34), rnd(20, 45)] : [rnd(9, 22), rnd(15, 28), rnd(32, 48)]), ([D, a, b]) => net(h(D, b) + (face ? 1 : -1) * h(D, a), 1, 0.11) && Math.abs(a - b) > 3 && b !== 45 && (face ? h(1, a) + h(1, b) < 1.25 : h(D, b) - h(D, a) > 3 && h(D, b) - h(D, a) < 12)), [x, y] = [h(D, a), h(D, b)], r = face ? x + y : y - x;
const [quoi, le, socle] = face ? ['de l\'immeuble d\'en face', 'l\'immeuble', ''] : pick([['de la statue', 'la statue', 'socle'], ['de l\'antenne', 'l\'antenne', 'bâtiment']]), k = 158 / D, W = 158;
const vue = face ? (() => {
const F = [0, y * k], T1 = [W, 0], B = [W, (x + y) * k];
return fig(`Vue de profil. La fenêtre F et l'immeuble d'en face sont distants de ${D} m. L'angle entre l'horizontale et le toit T, vers le haut, mesure ${b}°. L'angle entre l'horizontale et le pied P, vers le bas, mesure ${a}°.`,
L(-34, B[1], W + 26, B[1], { c: C.gris, w: 1.5 }) + polygone([[-26, F[1] - 26], [0, F[1] - 26], [0, B[1]], [-26, B[1]]], { fond: C.gris, f: 0.15, c: C.gris, w: 1.5 }) + polygone([[W, 0], [W + 22, 0], [W + 22, B[1]], [W, B[1]]], { fond: C.bleu, f: 0.15, c: C.bleu, w: 1.5 }) + L(...F, W, F[1], { d: '5 4', c: C.gris }) + L(...F, ...T1) + L(...F, ...B) + droit([W, F[1]], F, T1) + angle(F, [W, F[1]], T1, `${b}°`, { c: C.violet, r: b < 27 ? 48 : 34 }) + angle(F, [W, F[1]], B, `${a}°`, { c: C.violet, r: a < 22 ? 62 : 40 }) + T(W * 0.72, F[1] - 5, `${D} m`, { h: 1, t: 13 }) + T(-13, F[1] + 5, 'F', { g: 700 }) + T(W + 11, 15, 'T', { g: 700 }) + T(W + 11, B[1] - 5, 'P', { g: 700 }));
})() : (() => {
const O = [0, y * k], S = [W, (y - x) * k], T1 = [W, 0], B = [W, y * k];
return fig(`Vue de profil. Le point O est au sol, à ${D} m du pied P. En O, l'angle entre le sol et le haut du ${socle}, S, mesure ${a}°. L'angle entre le sol et le haut de ${le}, T, mesure ${b}°.`,
L(-14, B[1], W + 30, B[1], { c: C.gris, w: 1.5 }) + polygone([S, [W + 22, S[1]], [W + 22, B[1]], B], { fond: C.gris, f: 0.2, c: C.gris, w: 1.5 }) + L(...S, ...T1, { c: C.bleu, w: 5 }) + L(...O, ...S) + L(...O, ...T1) + droit(B, O, S) + angle(O, B, S, `${a}°`, { c: C.violet, r: 62 }) + angle(O, B, T1, '', { c: C.orange, r: 34 }) + T(18, B[1] - 36 - (b - 32), `${b}°`, { c: C.orange, t: 13, h: 1, a: 'end' }) + T(W / 2, B[1] + 18, `${D} m`) + T(-10, B[1] + 16, 'O', { g: 700 }) + T(W + 11, S[1] + 15, 'S', { g: 700 }) + T(W + 14, 5, 'T', { g: 700 }) + T(W + 11, B[1] - 5, 'P', { g: 700 }));
})();
return exo({
title: 'Deux angles de visée', skill: 'Combiner deux triangles rectangles', placeholder: 'Ex. : 2,5',
statement: `${face ? `De sa fenêtre $F$, ${e.nom} regarde l'immeuble d'en face, à $${D}$ m. ${e.il[0].toUpperCase() + e.il.slice(1)} voit le toit à $${b}^\\circ$ au-dessus de l'horizontale, et le pied à $${a}^\\circ$ en dessous.` : `${e.nom} place un appareil de visée au sol, à $${D}$ m du pied d'un ${socle} vertical${socle === 'socle' ? ' qui porte une statue' : ' qui porte une antenne'}. L'appareil indique $${a}^\\circ$ pour le haut du ${socle} et $${b}^\\circ$ pour le haut de ${le}.`}${vue}Calculer la hauteur ${quoi}, en mètres. Arrondir au dixième.`,
answer: d(r), hint1: `Quels triangles rectangles vois-tu ? Quelle longueur ont-ils en commun ?`, hint2: `La distance de $${D}$ m est le côté adjacent dans les deux triangles. La tangente de chaque angle donne une hauteur : faut-il les ajouter ou les soustraire ?`,
solution: face ? `L'horizontale de la fenêtre partage l'immeuble en deux parties. Dans chaque triangle rectangle, le côté adjacent à l'angle mesure $${D}$ m : on utilise la tangente.\n\nLa partie du haut mesure $ {${D} \\times \\tan(${b}^\\circ) \\approx ${nb(+y.toFixed(2))}}$ m.\n\nCelle du bas mesure $ {${D} \\times \\tan(${a}^\\circ) \\approx ${nb(+x.toFixed(2))}}$ m.\n\nOn ajoute : l'immeuble mesure environ $${nb(+r.toFixed(1))}$ m de haut.`
: `Les triangles $OPS$ et $OPT$ sont rectangles en $P$, et $OP = ${D}$ m est le côté adjacent dans les deux : on utilise la tangente.\n\nLe haut de ${le} est à $ {${D} \\times \\tan(${b}^\\circ) \\approx ${nb(+y.toFixed(2))}}$ m du sol.\n\nLe haut du ${socle} est à $ {${D} \\times \\tan(${a}^\\circ) \\approx ${nb(+x.toFixed(2))}}$ m du sol.\n\nOn soustrait : ${le} mesure environ $${nb(+r.toFixed(1))}$ m de haut.`,
fautes: trier(d(r), [unite(r),
{ a: d(h(D, face ? a + b : b - a)), m: `Tu as ${face ? 'ajouté' : 'soustrait'} les angles avant de calculer. Une tangente n'est pas proportionnelle à l'angle : calcule chaque hauteur séparément.` },
{ a: [d(x), d(y)], m: face ? 'C\'est seulement une des deux parties de l\'immeuble. L\'horizontale de la fenêtre le coupe en deux.' : `Cette hauteur part du sol. Celle de ${le} part du haut du ${socle}.` },
{ a: [d(face ? Math.abs(y - x) : x + y)], m: face ? 'Tu as soustrait les deux hauteurs. Regarde la figure : l\'une est au-dessus de l\'horizontale, l\'autre en dessous.' : 'Tu as ajouté les deux hauteurs. Regarde la figure : elles partent toutes les deux du sol.' },
{ a: d(+y.toFixed(1) + (face ? 1 : -1) * +x.toFixed(1)), m: `C'est tout près. As-tu arrondi chaque hauteur avant de les ${face ? 'ajouter' : 'soustraire'} ? Garde toutes les décimales jusqu'à la dernière opération.` },
{ a: ['sin', 'cos'].map((g) => d(D * (Math[g](b * RD) + (face ? 1 : -1) * Math[g](a * RD)))), m: 'Le sinus et le cosinus utilisent l\'hypoténuse. Ici, la distance connue est le côté adjacent, et les hauteurs sont les côtés opposés.' },
{ a: d(face ? D / Math.tan(a * RD) + D / Math.tan(b * RD) : D / Math.tan(a * RD) - D / Math.tan(b * RD)), m: 'Tu as divisé par les tangentes. Écris chaque égalité avec les longueurs : la hauteur cherchée y est au numérateur.' }
])
});
},
() => {
const [R, S, Z] = pick(NOMS), [x, y] = melange([S, Z]), A = `\\widehat{${x}}`, B = `\\widehat{${y}}`, h = x + y, ad = R + x, op = R + y;
const vrais = [
[`$\\cos(${A}) = \\sin(${B})$`, `$[${ad}]$ touche l'angle $${A}$, et il est en face de l'angle $${B}$. Les deux nombres sont égaux au même quotient, $\\dfrac{${ad}}{${h}}$.`],
[`$\\tan(${A}) \\times \\tan(${B}) = 1$`, `$\\tan(${A}) = \\dfrac{${op}}{${ad}}$ et $\\tan(${B}) = \\dfrac{${ad}}{${op}}$ : ces deux quotients sont inverses l'un de l'autre.`],
[`$\\sin(${A})$ est plus petit que $\\tan(${A})$.`, `Les deux quotients ont le même numérateur, $${op}$. Celui du sinus est divisé par l'hypoténuse, le plus long côté : il est plus petit.`],
[`Si $\\tan(${A}) = 1$, alors le triangle est isocèle.`, `$\\tan(${A}) = \\dfrac{${op}}{${ad}} = 1$ signifie que $${op} = ${ad}$.`],
[`Si on double les trois longueurs, $\\cos(${A})$ ne change pas.`, 'Le numérateur et le dénominateur sont multipliés par $2$ : le quotient reste le même.']
], faux = [
[`$\\cos(${A}) + \\cos(${B}) = 1$`, 'Contre-exemple : avec deux angles de $45^\\circ$, on trouve $ {2 \\times \\cos(45^\\circ) \\approx 1{,}41}$.'],
[`Si on double l'angle $${A}$, alors $\\sin(${A})$ double aussi.`, 'Contre-exemple : $\\sin(30^\\circ) = 0{,}5$ mais $\\sin(60^\\circ) \\approx 0{,}87$, et non $1$.'],
[`Si on double les trois longueurs, $\\sin(${A})$ double aussi.`, 'Le numérateur et le dénominateur sont multipliés par $2$ : le quotient reste le même.'],
[`$${op} = ${ad} \\times \\sin(${A})$`, `Le sinus relie le côté opposé et l'hypoténuse : $\\sin(${A}) = \\dfrac{${op}}{${h}}$. C'est donc $${h}$ que l'on multiplie par le sinus. Avec $${ad}$, il faut la tangente.`],
[`$\\tan(${A})$ est plus petit que $1$.`, `C'est faux dès que $[${op}]$ est plus long que $[${ad}]$, donc dès que l'angle dépasse $45^\\circ$. Contre-exemple : $\\tan(60^\\circ) \\approx 1{,}73$.`]
], v = rnd(2, 3);
return multi({
titre: 'Vrai dans tout triangle rectangle ?', competence: 'Démontrer, ou trouver un contre-exemple',
sujet: `$${R + S + Z}$ est un triangle rectangle en $${R}$, sans autre information. On note $${A}$ et $${B}$ ses deux angles aigus.`, question: 'Quelles affirmations sont vraies pour tous ces triangles ?',
propositions: [...tire(vrais, v).map(([t, p]) => ({ t, v: true, p })), ...tire(faux, 5 - v).map(([t, p]) => ({ t, v: false, p }))],
indice: 'Fais une figure et écris les quotients avec les noms des côtés. Pour réfuter une affirmation, un seul contre-exemple suffit.',
indice2: `Écris $\\cos$, $\\sin$ et $\\tan$ des deux angles avec $${ad}$, $${op}$ et $${h}$. Essaie aussi des angles simples : $30^\\circ$, $45^\\circ$, $60^\\circ$.`
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["G2"] = "4f615e";
