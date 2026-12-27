// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/N1.js, js/familles/N2.js, js/familles/N2bis.js, js/familles/N3.js, js/familles/N4.js, js/familles/N5.js, js/familles/G0.js, js/familles/G1.js, js/familles/G2.js, js/familles/G2bis.js, js/familles/G3.js, js/familles/G4.js, js/familles/G5.js, js/familles/G6.js, js/familles/G7.js, js/familles/Org1.js, js/familles/Org2.js, js/familles/Org3.js, js/familles/Org4.js, js/familles/Algo.js, js/familles/3T1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generateG3(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const f = (x, d = 6) => this._h3b_f(x, d), ft = (x) => this._h3b_ft(x, 4);
const H2Dp = (P, O = 'O') => { const OP = O.startsWith('\\') ? O + ' ' + P : O + P; return `Rappel : pour placer l'image $${P}'$ de $${P}$ par l'homothétie de centre $${O}$ et de rapport $k$, on se place sur la droite $(${OP})$, à la distance $${OP}' = |k| \\times ${OP}$ de $${O}$ ; si $k > 0$, $${P}'$ est du même côté que $${P}$ par rapport à $${O}$, si $k < 0$, $${P}'$ est de l'autre côté.`; };
const H2D = H2Dp('A');
const H2E = "Rappel : dans une homothétie de rapport $k$ (ou un agrandissement / une réduction), les longueurs sont multipliées par $|k|$, les aires par $k^2$ et les volumes par $|k|^3$.";
const longImg = () => {
const k = this.randChoice([2, 3, 4, 5, 1.5, 2.5, 0.5, 0.25, 0.2, 0.75]); const AB = this.randChoice([2, 3, 4, 6, 8, 10, 12, 5].filter(x => Math.abs(k * x - k - x) > 1e-9));
const r = k * AB;
return this._h3b_mk({
title: "Longueur de l'image d'un segment",
statement: `${this._h3b_figHomo(k)}L'homothétie de centre $O$ et de rapport $k = ${f(k)}$ transforme le triangle $ABC$ en le triangle $A'B'C'$. On sait que $AB = ${AB}\\text{ cm}$.\n**Calculer $A'B'$, en cm.**`,
answer: this._h3b_num(r, 4),
hint1: `Le rapport est ${k > 1 ? 'supérieur à 1 : c\'est un agrandissement' : 'compris entre 0 et 1 : c\'est une réduction'}. Par quoi les longueurs sont-elles multipliées ?`,
hint2: H2E,
solution: `Une homothétie de rapport $k$ multiplie les longueurs par $|k|$ :\n$$A'B' = ${f(k)} \\times ${AB} = ${f(r)}$$\nConclusion : $A'B' = ${f(r)}\\text{ cm}$ (${k > 1 ? 'agrandissement' : 'réduction'}).`,
_v: { k: 'G3.longImg', kk: k, AB }
});
};
const natureK = () => {
const k = this.randInt(0, 7) === 0 ? -1 : this.randChoice([1, -1]) * this.randChoice([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.75, 0.8, 0.9, 1.2, 1.25, 1.5, 2, 2.5, 3, 3.5, 4, 5, 10]);
const good = k === -1 ? 'Une symétrie centrale de centre $O$' : Math.abs(k) > 1 ? 'Un agrandissement' : 'Une réduction';
const opts = ['Un agrandissement', 'Une réduction', 'Une symétrie centrale de centre $O$', 'Une figure identique (superposée à la figure de départ)'];
const fig = this.randChoice(['une figure', 'un triangle $ABC$', 'un carré $ABCD$', 'un cercle de centre $A$', 'un rectangle $EFGH$', 'un logo']);
return this._h3b_mk({
title: "Agrandissement, réduction ou symétrie ?", type: 'mcq',
statement: `On applique à ${fig} l'homothétie de centre $O$ et de rapport $k = ${f(k)}$.\n**Qu'obtient-on ?**`,
options: [good, ...opts.filter(o => o !== good)],
hint1: "Ce n'est pas le signe de $k$ qui décide de l'agrandissement : compare la valeur absolue $|k|$ à 1.",
hint2: "Rappel : si $|k| > 1$, l'homothétie est un agrandissement ; si $0 < |k| < 1$, c'est une réduction ; si $k = -1$, c'est la symétrie centrale de centre $O$ ; avec un rapport négatif, la figure fait un demi-tour et passe de l'autre côté de $O$.",
solution: `Ici $|k| = ${f(Math.abs(k))}$.\n` + (k === -1 ? `Le rapport $-1$ envoie chaque point $M$ sur le point $M'$ tel que $O$ soit le milieu de $[MM']$ : c'est la **symétrie centrale de centre $O$**.` : Math.abs(k) > 1 ? `$|k| > 1$ : les longueurs sont multipliées par $${f(Math.abs(k))}$, c'est un **agrandissement**${k < 0 ? " (la figure a aussi fait un demi-tour : elle est de l'autre côté de $O$, car $k < 0$)" : ''}.` : `$|k| < 1$ : les longueurs sont multipliées par $${f(Math.abs(k))}$, c'est une **réduction**${k < 0 ? ' (la figure est de plus de l\'autre côté de $O$, car $k < 0$)' : ''}.`),
_v: { k: 'G3.natureK', kk: k }
});
};
const lireK = (neg) => () => {
const m = this.randChoice(neg ? [-3, -2, -1.5, -0.5, 2, 3] : [2, 3, 1.5, 0.5, 2.5]); const OA = this.randChoice([2, 3, 4, 5].filter(x => x * (Math.abs(m) - 1) !== Math.abs(m)));
const OA2 = Math.abs(m) * OA;
const fig = this._h3b_figLine([{ x: 0, l: 'O', c: 'var(--text-main, #0f172a)' }, { x: OA, l: 'A' }, { x: m * OA, l: "A'", c: '#e11d48' }],
[{ a: 0, b: OA, t: OA + ' cm' }, { a: 0, b: m * OA, t: ft(OA2) + ' cm', lv: m > 0 ? 1 : 0 }]);
return this._h3b_mk({
title: neg ? 'Rapport d\'une homothétie (signe et valeur)' : 'Lire le rapport d\'une homothétie',
statement: `${fig}Sur la figure, le point $A'$ est l'image du point $A$ par une homothétie de centre $O$. On a $OA = ${OA}\\text{ cm}$ et $OA' = ${f(OA2)}\\text{ cm}$, et les points $A$ et $A'$ sont ${m > 0 ? 'du même côté' : 'de part et d\'autre'} du point $O$.\n**Quel est le rapport $k$ de cette homothétie ?**`,
answer: this._h3b_num(m, 4),
hint1: "La valeur absolue du rapport est le quotient $\\frac{OA'}{OA}$ ; le signe dépend de la position de $A'$ par rapport à $O$.",
hint2: H2D,
solution: `Étape 1 : $|k| = \\frac{OA'}{OA} = \\frac{${f(OA2)}}{${OA}} = ${f(Math.abs(m))}$.\nÉtape 2 : $A$ et $A'$ sont ${m > 0 ? 'du même côté de $O$, donc $k > 0$' : 'de part et d\'autre de $O$, donc $k < 0$'}.\nConclusion : $k = ${f(m)}$.`,
_v: { k: 'G3.lireK', OA, OA2, same: m > 0 }
});
};
const distNeg = () => {
const k = this.randChoice([-2, -3, -0.5, -1.5, -4, -2.5]); const OM = this.randChoice([4, 5, 6, 8, 10, 12]);
return this._h3b_mk({
title: 'Rapport négatif : distance au centre',
statement: `Une homothétie a pour centre $O$ et pour rapport $k = ${f(k)}$. Le point $M$ est à $${OM}\\text{ cm}$ de $O$ et $M'$ est son image.\n**À quelle distance de $O$ se trouve $M'$, en cm ?**`,
answer: this._h3b_num(Math.abs(k) * OM, 4),
hint1: "Une distance est toujours positive : le signe du rapport indique seulement de quel côté de $O$ se trouve l'image.",
hint2: H2Dp('M'),
solution: `$OM' = |k| \\times OM = ${f(Math.abs(k))} \\times ${OM} = ${f(Math.abs(k) * OM)}$.\nComme $k < 0$, $M'$ est situé de l'autre côté de $O$ par rapport à $M$ (sur la droite $(OM)$).\nConclusion : $OM' = ${f(Math.abs(k) * OM)}\\text{ cm}$.`,
_v: { k: 'G3.distNeg', kk: k, OM }
});
};
const abscisse = () => {
const o = this.randInt(-3, 3, [0]), a = this.randInt(-4, 6, [o]); const k = this.randChoice([-2, -1, -0.5, 2, 3, -3, 0.5]);
const r = o + k * (a - o);
return this._h3b_mk({
title: "Homothétie sur une droite graduée",
statement: `Sur une droite graduée, le point $O$ a pour abscisse $${o}$ et le point $A$ a pour abscisse $${a}$.\n**Quelle est l'abscisse du point $A'$, image de $A$ par l'homothétie de centre $O$ et de rapport $${f(k)}$ ?**`,
answer: this._h3b_num(r, 4),
hint1: "Calcule d'abord le « déplacement » de $O$ vers $A$ (abscisse de $A$ moins abscisse de $O$), multiplie-le par le rapport, puis repars de $O$.",
hint2: H2D,
solution: `Étape 1 : de $O$ à $A$, on se déplace de $${a} - (${o}) = ${a - o}$.\nÉtape 2 : l'homothétie multiplie ce déplacement par $${f(k)}$ : $${f(k)} \\times (${a - o}) = ${f(k * (a - o))}$.\nÉtape 3 : abscisse de $A'$ : $${o} + (${f(k * (a - o))}) = ${f(r)}$.\nConclusion : $A'$ a pour abscisse $${f(r)}$.`,
_v: { k: 'G3.abscisse', o, a, kk: k }
});
};
const aireK = (hard) => () => {
const k = hard ? this.randChoice([-4, -3, 1.5, -0.5, 2.5, 0.4, -1.5]) : this.randChoice([3, 4, 5, 0.5]);
const back = hard && Math.random() < 0.4;
const A0 = this.randChoice([2, 3, 4, 5, 8]);
const A = back ? +(A0 * k * k).toFixed(4) : (hard ? this.randChoice([4, 8, 12, 20, 6, 10]) : this.randChoice([3, 5, 6, 7, 10, 12]));
const r = back ? A0 : A * k * k;
const fig = hard ? '' : this._h3b_figHomo(k);
return this._h3b_mk({
title: back ? "Retrouver l'aire de départ" : 'Effet d\'une homothétie sur une aire',
statement: back
? `L'image d'une figure $\\mathcal{F}$ par l'homothétie de centre $O$ et de rapport $${f(k)}$ a une aire de $${A}\\text{ cm}^2$.\n**Quelle est l'aire de la figure $\\mathcal{F}$, en $\\text{cm}^2$ ?**`
: `${fig}Le triangle $ABC$ a une aire de $${A}\\text{ cm}^2$. On lui applique l'homothétie de centre $O$ et de rapport $${f(k)}$.\n**Quelle est l'aire du triangle image $A'B'C'$, en $\\text{cm}^2$ ?**`,
answer: this._h3b_num(r, 4),
hint1: back ? "L'aire de l'image s'obtient en multipliant l'aire de départ par un certain nombre : pour revenir en arrière, il faut diviser par ce nombre." : "Les aires ne sont pas multipliées par $k$ mais par un autre nombre, toujours positif.",
hint2: H2E,
solution: back
? `Les aires sont multipliées par $k^2 = (${f(k)})^2 = ${f(k * k)}$. Donc l'aire de départ vaut :\n$$\\frac{${A}}{${f(k * k)}} = ${f(r)}$$\nL'aire de $\\mathcal{F}$ est $${f(r)}\\text{ cm}^2$.`
: `Une homothétie de rapport $k$ multiplie les aires par $k^2$ :\n$$k^2 = (${f(k)})^2 = ${f(k * k)} \\quad \\text{et} \\quad ${A} \\times ${f(k * k)} = ${f(r)}$$\nL'aire du triangle $A'B'C'$ est $${f(r)}\\text{ cm}^2$.`,
_v: { k: 'G3.aire', kk: k, A, back }
});
};
const volK = () => {
const k = this.randChoice([2, 3, 0.5, -2, 1.5, 0.2]); const V = this.randChoice([8, 10, 16, 24, 40, 54]);
const solid = this.randChoice(['un cône', 'une pyramide', 'un pavé droit', 'un cylindre']);
const r = V * Math.abs(k) ** 3;
return this._h3b_mk({
title: 'Effet d\'une homothétie sur un volume',
statement: `On applique à ${solid} de volume $${V}\\text{ cm}^3$ une homothétie de rapport $${f(k)}$.\n**Quel est le volume du solide obtenu, en $\\text{cm}^3$ ?**`,
answer: this._h3b_num(r, 4),
hint1: "Un volume a trois dimensions : chacune est multipliée par $|k|$.",
hint2: H2E,
solution: `Les volumes sont multipliés par $|k|^3 = ${f(Math.abs(k))}^3 = ${f(Math.abs(k) ** 3)}$.\n$$${V} \\times ${f(Math.abs(k) ** 3)} = ${f(r)}$$\nLe volume obtenu est $${f(r)}\\text{ cm}^3$.`,
_v: { k: 'G3.vol', kk: k, V }
});
};
const kFromArea = () => {
const m = this.randChoice([1.5, 3, 4, 5, 0.5]); const neg = Math.random() < 0.5; const A = this.randChoice([2, 3, 4, 5, 6]);
const A2 = A * m * m; const k = neg ? -m : m;
return this._h3b_mk({
title: "Retrouver le rapport d'une homothétie",
statement: `Une figure d'aire $${A}\\text{ cm}^2$ a pour image, par une homothétie de centre $O$, une figure d'aire $${f(A2)}\\text{ cm}^2$. L'image est située ${neg ? 'de l\'autre côté du centre $O$ (la figure a fait un demi-tour)' : 'du même côté que la figure de départ par rapport à $O$'}.\n**Quel est le rapport $k$ de l'homothétie ?**`,
answer: this._h3b_num(k, 4),
hint1: "Calcule par combien l'aire a été multipliée : ce nombre est le carré du rapport. Le signe se lit avec la position de l'image.",
hint2: H2E + " Le signe de $k$ : si $k > 0$, l'image est du même côté du centre que la figure de départ ; si $k < 0$, elle est de l'autre côté.",
solution: `Étape 1 : l'aire est multipliée par $\\frac{${f(A2)}}{${A}} = ${f(m * m)}$, donc $k^2 = ${f(m * m)}$ et $|k| = ${f(m)}$.\nÉtape 2 : l'image est ${neg ? "de l'autre côté de $O$, donc $k < 0$" : 'du même côté, donc $k > 0$'}.\nConclusion : $k = ${f(k)}$.`,
_v: { k: 'G3.kFromArea', A, A2, neg }
});
};
const coord = (centre) => () => {
const xo = centre ? this.randInt(-2, 2) : 0, yo = centre ? this.randInt(-2, 2, xo ? [] : [0]) : 0;
const k = this.randChoice(centre ? [-2, -1, 2, -0.5, 3] : [2, -1, -2, 3, 0.5, -0.5]);
let xa, ya, X, Y;
for (let i = 0; i < 50; i++) {
xa = this.randInt(-3, 3); ya = this.randInt(-3, 3);
X = xo + k * (xa - xo); Y = yo + k * (ya - yo);
if ((xa !== xo || ya !== yo) && Number.isInteger(X) && Number.isInteger(Y) && Math.abs(X) <= 6 && Math.abs(Y) <= 6) break;
}
if (!(Number.isInteger(X) && Number.isInteger(Y) && Math.abs(X) <= 6 && Math.abs(Y) <= 6 && (xa !== xo || ya !== yo))) { xa = xo + 1; ya = yo + 1; X = xo + k; Y = yo + k; if (!Number.isInteger(X)) return coord(centre)(); }
const lim = (v) => Math.max(...v.map(Math.abs)) + 1;
const R = Math.min(7, Math.max(4, lim([xa, ya, X, Y, xo, yo])));
const fig = this._h3b_grid({ xmin: -R, xmax: R, ymin: -R, ymax: R, u: R > 5 ? 17 : 21, pts: [{ x: xa, y: ya, l: 'A' }, ...(centre ? [{ x: xo, y: yo, l: 'Ω', c: 'var(--text-main, #0f172a)' }] : [])] }).replace('<svg ', `<svg role="img" aria-label="Repère, avec un quadrillage d'une unité. Point A de coordonnées (${xa} ; ${ya})${centre ? `, centre Ω de coordonnées (${xo} ; ${yo})` : ''}." `);
const nm = centre ? '\\Omega' : 'O';
return this._h3b_mk({
title: centre ? 'Problème type brevet : image par une homothétie (repère)' : "Coordonnées de l'image par une homothétie de centre O",
statement: `${fig}Dans un repère orthonormé, on considère le point $A(${xa} ; ${ya})$${centre ? ` et le point $\\Omega(${xo} ; ${yo})$` : ''}.\n**Quelles sont les coordonnées du point $A'$, image de $A$ par l'homothétie de centre $${nm}$${centre ? '' : ' (origine du repère)'} et de rapport $${f(k)}$ ?** (réponse sous la forme $(x ; y)$)`,
answer: `(${X};${Y})`,
hint1: centre ? `Lis sur le quadrillage le déplacement pour aller de $\\Omega$ à $A$ (horizontal et vertical), multiplie chaque déplacement par le rapport, puis repars de $\\Omega$.` : "Avec le centre à l'origine, chaque coordonnée de $A$ est multipliée par le rapport.",
hint2: H2Dp('A', nm),
solution: centre
? `Étape 1 : de $\\Omega$ à $A$ : déplacement horizontal $${xa} - (${xo}) = ${xa - xo}$, vertical $${ya} - (${yo}) = ${ya - yo}$.\nÉtape 2 : on multiplie par $${f(k)}$ : $${f(k * (xa - xo))}$ et $${f(k * (ya - yo))}$.\nÉtape 3 : on repart de $\\Omega$ : $x = ${xo} + (${f(k * (xa - xo))}) = ${X}$ et $y = ${yo} + (${f(k * (ya - yo))}) = ${Y}$.\nConclusion : $A'(${X} ; ${Y})$.`
: `Le centre est l'origine : on multiplie chaque coordonnée par $${f(k)}$.\n$x' = ${f(k)} \\times (${xa}) = ${X}$ et $y' = ${f(k)} \\times (${ya}) = ${Y}$.\nConclusion : $A'(${X} ; ${Y})$.`,
_v: { k: 'G3.coord', xo, yo, xa, ya, kk: k }
});
};
const posK = () => {
const OA = this.randChoice([2, 3, 4, 5]); const beyond = Math.random() < 0.5;
const AA = beyond ? OA * this.randChoice([1, 2, 3, 0.5]) : OA * this.randChoice([2.5, 3, 4, 1.5]);
const k = beyond ? (OA + AA) / OA : -(AA - OA) / OA;
const fig = this._h3b_figLine([{ x: 0, l: 'O', c: 'var(--text-main, #0f172a)' }, { x: OA, l: 'A' }, { x: beyond ? OA + AA : OA - AA, l: "A'", c: '#e11d48' }],
[{ a: 0, b: OA, t: OA + ' cm' }, { a: OA, b: beyond ? OA + AA : OA - AA, t: ft(AA) + ' cm', lv: 1 }]);
return this._h3b_mk({
title: "Retrouver le rapport à partir d'une figure",
statement: `${fig}Les points $O$, $A$ et $A'$ sont alignés ; $A'$ est l'image de $A$ par une homothétie de centre $O$. On donne $OA = ${OA}\\text{ cm}$ et $AA' = ${f(AA)}\\text{ cm}$, ${beyond ? "$A$ étant situé entre $O$ et $A'$" : "$O$ étant situé entre $A$ et $A'$"}.\n**Quel est le rapport $k$ de l'homothétie ?**`,
answer: this._h3b_num(k, 4),
hint1: "Commence par calculer la distance $OA'$ à l'aide de la position des trois points, puis le quotient $\\frac{OA'}{OA}$ ; le signe vient de la position de $A'$.",
hint2: H2D,
solution: `Étape 1 : ${beyond ? `$A$ est entre $O$ et $A'$, donc $OA' = OA + AA' = ${OA} + ${f(AA)} = ${f(OA + AA)}$` : `$O$ est entre $A$ et $A'$, donc $OA' = AA' - OA = ${f(AA)} - ${OA} = ${f(AA - OA)}$`}.\nÉtape 2 : $|k| = \\frac{OA'}{OA} = ${f(Math.abs(k))}$.\nÉtape 3 : ${beyond ? "$A$ et $A'$ sont du même côté de $O$, donc $k > 0$" : "$A$ et $A'$ sont de part et d'autre de $O$, donc $k < 0$"}.\nConclusion : $k = ${f(k)}$.`,
_v: { k: 'G3.posK', OA, AA, beyond }
});
};
const tronc = () => {
const solid = this.randChoice([['pyramide', 'une pyramide'], ['cône', 'un cône']]);
const k = this.randChoice([0.5, 0.25, 0.4, 0.6, 0.75]); const V = ({ 0.5: 8, 0.25: 64, 0.75: 64, 0.4: 125, 0.6: 125 })[k] * this.randChoice([1, 2, 3, 4, 5]);
const v = V * k ** 3; const tr = V - v;
return this._h3b_mk({
title: `Problème type brevet : volume d'un tronc de ${solid[0]}`,
statement: `On coupe ${solid[1]} de volume $${V}\\text{ cm}^3$ par un plan parallèle à sa base. La petite ${solid[0] === 'cône' ? 'partie (un petit cône)' : 'pyramide'} obtenue au sommet est une réduction de rapport $${f(k)}$ du solide initial.\n**Calculer le volume du tronc restant, en $\\text{cm}^3$.**`,
answer: this._h3b_num(tr, 4),
hint1: "Calcule d'abord le volume du petit solide du sommet (effet d'une réduction sur un volume), puis retire-le du volume initial.",
hint2: H2E,
solution: `Étape 1 : les volumes sont multipliés par $k^3 = ${f(k)}^3 = ${f(k ** 3)}$ : le petit solide a pour volume $${V} \\times ${f(k ** 3)} = ${f(v)}\\text{ cm}^3$.\nÉtape 2 : volume du tronc : $${V} - ${f(v)} = ${f(tr)}$.\nLe tronc a un volume de $${f(tr)}\\text{ cm}^3$.`,
_v: { k: 'G3.tronc', kk: k, V }
});
};
const maquette = () => {
const mode = this.randChoice(['vol', 'aire']); const n = this.randChoice(mode === 'vol' ? [20, 25, 50] : [20, 25, 50, 200]);
if (mode === 'vol') {
const v = 30 * this.randInt(4, 15) * 1e6 / n ** 3;
const Vr = v * n ** 3 / 1e6;
return this._h3b_mk({
title: "Problème type brevet : maquette et volume réel",
statement: `La maquette d'un bâtiment est réalisée à l'échelle $\\frac{1}{${n}}$. Le volume intérieur de la maquette est $${this.formatThousands(v)}\\text{ cm}^3$.\n**Quel est le volume intérieur du bâtiment réel, en $\\text{m}^3$ ?** (rappel : $1\\text{ m}^3 = 1\\,000\\,000\\text{ cm}^3$)`,
answer: this._h3b_num(Vr, 4),
hint1: "Le bâtiment réel est un agrandissement de la maquette : quel est le coefficient ? Applique-le à un volume, puis convertis les $\\text{cm}^3$ en $\\text{m}^3$.",
hint2: H2E,
solution: `Étape 1 : le réel est un agrandissement de rapport $${n}$ de la maquette ; les volumes sont multipliés par $${n}^3 = ${this.formatThousands(n ** 3)}$.\nÉtape 2 : $${this.formatThousands(v)} \\times ${this.formatThousands(n ** 3)} = ${this.formatThousands(v * n ** 3)}\\text{ cm}^3$.\nÉtape 3 : on divise par $1\\,000\\,000$ : $${f(Vr)}\\text{ m}^3$.\nLe volume réel est $${f(Vr)}\\text{ m}^3$.`,
_v: { k: 'G3.maqVol', n, v }
});
}
const Ar = this.randChoice([50, 75, 100, 120, 150, 200]);
const am = Ar * 10000 / (n * n);
return this._h3b_mk({
title: "Problème type brevet : plan à l'échelle et aire",
statement: `Un appartement a une surface au sol de $${Ar}\\text{ m}^2$. On en dessine le plan à l'échelle $\\frac{1}{${n}}$.\n**Quelle est l'aire du plan, en $\\text{cm}^2$ ?** (rappel : $1\\text{ m}^2 = 10\\,000\\text{ cm}^2$)`,
answer: this._h3b_num(am, 4),
hint1: "Le plan est une réduction de l'appartement : par quel nombre une réduction multiplie-t-elle les aires ? Pense aussi à convertir les unités.",
hint2: H2E,
solution: `Étape 1 : conversion : $${Ar}\\text{ m}^2 = ${this.formatThousands(Ar * 10000)}\\text{ cm}^2$.\nÉtape 2 : réduction de rapport $\\frac{1}{${n}}$ : les aires sont multipliées par $\\left(\\frac{1}{${n}}\\right)^2 = \\frac{1}{${this.formatThousands(n * n)}}$.\nÉtape 3 : $\\frac{${this.formatThousands(Ar * 10000)}}{${this.formatThousands(n * n)}} = ${f(am)}$.\nL'aire du plan est $${f(am)}\\text{ cm}^2$.`,
_v: { k: 'G3.maqAire', n, Ar }
});
};
const chain = () => {
const k1 = this.randChoice([2, -2, 4, -0.5, 0.5]); const k2 = this.randChoice([1.5, -1.5, 3, -3, 2.5]);
const A = this.randChoice([2, 3, 4, 5]); const k = k1 * k2; const r = A * k * k;
return this._h3b_mk({
title: 'Défi : deux homothéties successives',
statement: `On applique à une figure d'aire $${A}\\text{ cm}^2$ l'homothétie de centre $O$ et de rapport $${f(k1)}$, puis, à la figure obtenue, l'homothétie de même centre $O$ et de rapport $${f(k2)}$.\n**Quelle est l'aire de la figure finale, en $\\text{cm}^2$ ?**`,
answer: this._h3b_num(r, 4),
hint1: "Chaque homothétie multiplie les aires par le carré de son rapport : enchaîne les deux multiplications (ou trouve d'abord le rapport global).",
hint2: H2E,
solution: `Méthode : deux homothéties de même centre s'enchaînent en une homothétie de rapport $${f(k1)} \\times (${f(k2)}) = ${f(k)}$.\nLes aires sont multipliées par $(${f(k)})^2 = ${f(k * k)}$ :\n$$${A} \\times ${f(k * k)} = ${f(r)}$$\nL'aire finale est $${f(r)}\\text{ cm}^2$.`,
_v: { k: 'G3.chain', k1, k2, A }
});
};
const thalesK = () => {
const k = this.randChoice([1.5, 2, 2.5, 3, 4]); const OA = this.randChoice([2, 3, 4, 5, 6].filter(x => x * (k - 1) !== k)); const AB = this.randChoice([1.5, 2, 2.5, 3, 3.5, 4].filter(x => x !== OA));
const same = Math.random() < 0.5; const OA2 = k * OA; const r = k * AB; const askLong = Math.random() < 0.5;
const conf = same ? "$A$ appartient au segment $[OA']$ et $B$ au segment $[OB']$" : "$O$ appartient aux segments $[AA']$ et $[BB']$";
const intro = `Les droites $(AA')$ et $(BB')$ sont sécantes en $O$ ; ${conf}. Les droites $(AB)$ et $(A'B')$ sont parallèles. On passe du triangle $OAB$ au triangle $OA'B'$ par une homothétie de centre $O$. On donne $OA = ${f(OA)}\\text{ cm}$ et $OA' = ${f(OA2)}\\text{ cm}$`;
const nomConf = same ? 'emboîtés' : 'en configuration papillon';
if (askLong) {
return this._h3b_mk({
title: "Homothétie et Thalès : longueur de l'image",
statement: `${intro}, ainsi que $AB = ${f(AB)}\\text{ cm}$.\n**Calculer $A'B'$, en cm.**`,
answer: this._h3b_num(r, 4),
hint1: "Cherche d'abord par quel nombre les longueurs sont multipliées, en comparant deux longueurs connues sur une même droite passant par $O$.",
hint2: "Rappel : dans cette configuration de Thalès, $\\frac{OA'}{OA} = \\frac{A'B'}{AB} = |k|$.",
solution: `Étape 1 : les triangles sont ${nomConf} ; d'après le théorème de Thalès, $|k| = \\frac{OA'}{OA} = \\frac{${f(OA2)}}{${f(OA)}} = ${f(k)}$.\nÉtape 2 : $A'B' = ${f(k)} \\times ${f(AB)} = ${f(r)}$.\nConclusion : $A'B' = ${f(r)}\\text{ cm}$.`,
_v: { k: 'G3.longImg', kk: k, AB }
});
}
const sg = same ? k : -k;
return this._h3b_mk({
title: "Homothétie et Thalès : rapport (signe et valeur)",
statement: `${intro}.\n**Quel est le rapport $k$ de cette homothétie ?**`,
answer: this._h3b_num(sg, 4),
hint1: "Le signe de $k$ se lit sur la configuration (emboîtés ou papillon) ; sa valeur absolue est un rapport de Thalès.",
hint2: "Rappel : dans cette configuration de Thalès, $\\frac{OA'}{OA} = |k|$ ; $k > 0$ si $A$ et $A'$ sont du même côté de $O$, $k < 0$ sinon.",
solution: `Étape 1 : d'après le théorème de Thalès, $|k| = \\frac{OA'}{OA} = \\frac{${f(OA2)}}{${f(OA)}} = ${f(k)}$.\nÉtape 2 : les triangles sont ${nomConf}, donc $k ${same ? '>' : '<'} 0$.\nConclusion : $k = ${f(sg)}$.`,
_v: { k: 'G3.lireK', OA, OA2, same }
});
};
const fam = {
1: [longImg, natureK, lireK(false), aireK(false)],
2: [distNeg, lireK(true), abscisse, aireK(false), coord(false)],
3: [aireK(true), volK, kFromArea, coord(false), posK, thalesK],
4: [tronc, maquette, coord(true), chain, kFromArea]
};
const q = this._h3b_pick(fam[t]);
q.chapterId = 'G3'; q.tier = t;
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
_h3b_figLine(pts, pills) {
const xs = pts.map(p => p.x); const x0 = Math.min(...xs), x1 = Math.max(...xs);
const W = 300, Hh = pills.some(p => p.lv) ? 118 : 90, pad = 30; const sc = (W - 2 * pad) / ((x1 - x0) || 1);
const X = x => pad + (x - x0) * sc; const y = 50;
let s = this._h3b_ln({ x: 8, y }, { x: W - 8, y }, { c: '#94a3b8', w: 1.4 });
for (const pl of pills) {
const a = X(pl.a), b = X(pl.b);
const dy = 16 + 28 * (pl.lv || 0);
s += this._h3b_ln({ x: a, y: y + dy }, { x: b, y: y + dy }, { c: 'var(--primary, #2563eb)', w: 1.2, dash: '2,2' }) + this.buildSvgPill(Math.round((a + b) / 2), y + dy + 12, pl.t, !!pl.unk);
}
for (const p of pts) s += this._h3b_dot({ x: X(p.x), y }, { c: p.c || 'var(--primary, #2563eb)', r: 3.5 }) + this._h3b_tx(X(p.x), y - 12, p.l, { c: p.c });
const nom = x => pts.find(p => p.x === x).l;
const dit = `Points alignés, de gauche à droite : ${[...pts].sort((p, q) => p.x - q.x).map(p => p.l).join(', ')}. Longueurs écrites : ${pills.map(q => `${nom(q.a)}${nom(q.b)} = ${q.t}`).join(' ; ')}.`;
return this._h3b_svg(W, Hh, s, 300).replace('<svg ', `<svg role="img" aria-label="${dit}" `);
},
_h3b_figHomo(k) {
const T = [{ x: 1, y: 0.4 }, { x: 2.6, y: 0.6 }, { x: 1.6, y: 1.8 }];
const I = T.map(p => ({ x: k * p.x, y: k * p.y }));
const all = [{ x: 0, y: 0 }, ...T, ...I];
const fit = this._h3b_fit(all, 300, 200, 26); const P = T.map(p => fit(p.x, p.y)), Q = I.map(p => fit(p.x, p.y)), O = fit(0, 0);
let s = '';
for (let i = 0; i < 3; i++) s += this._h3b_ln(Q[i], P[i], { c: '#cbd5e1', w: 1, dash: '3,3' }) + this._h3b_ln(O, P[i], { c: '#cbd5e1', w: 1, dash: '3,3' });
s += this._h3b_pg(P, { fill: 'rgba(37, 99, 235, 0.12)' }) + this._h3b_pg(Q, { c: '#e11d48', fill: 'rgba(225, 29, 72, 0.10)' });
const gP = { x: (P[0].x + P[1].x + P[2].x) / 3, y: (P[0].y + P[1].y + P[2].y) / 3 }, gQ = { x: (Q[0].x + Q[1].x + Q[2].x) / 3, y: (Q[0].y + Q[1].y + Q[2].y) / 3 };
const pres = (p, g) => Math.max(Math.abs(k), 1 / Math.abs(k)) > 3.5 ? { x: p.x, y: p.y - 10 } : g;
['A', 'B', 'C'].forEach((l, i) => { s += this._h3b_lbl(P[i], i || Math.abs(k) < 1 ? gP : pres(P[i], gP), l, { fs: 12 }) + this._h3b_lbl(Q[i], i || Math.abs(k) > 1 ? gQ : pres(Q[i], gQ), l + "'", { fs: 12, c: '#e11d48' }); });
s += this._h3b_dot(O, { c: 'var(--text-main, #0f172a)', r: 3.5 }) + this._h3b_tx(O.x - 10, O.y + 16, 'O');
return this._h3b_svg(300, 200, s, 300).replace('<svg ', `<svg role="img" aria-label="Triangle ABC et son image A'B'C', plus ${Math.abs(k) > 1 ? 'grande' : 'petite'} et ${k > 0 ? 'du même côté' : 'de l\'autre côté'} du point O. Le point O est aligné avec A et A', avec B et B', avec C et C'." `);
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
erreur_G3() {
const a = rnd(2, 5), b = rnd(a + 1, 7), k = rnd(3, 5), S = a * b, i = rnd(0, 2), depart = `L'aire du rectangle est $${a} \\times ${b} = ${S}$ cm².`;
return {
type: 'relations', sujet: 'homothétie et aire', intro: `Un rectangle a des côtés de $${a}$ cm et $${b}$ cm. On lui applique une homothétie de rapport $${k}$. ${nom()} cherche l'aire de l'image.`, fausse: i + 1,
lignes: [
[{ t: `Les côtés de l'image mesurent $${a} + ${k} = ${a + k}$ cm et $${b} + ${k} = ${b + k}$ cm.`, c: `${a} + ${k} = ${k}*${a}` }, { t: 'Les angles ne changent pas : l\'image est aussi un rectangle.', c: null }, `L'aire de l'image est $${a + k} \\times ${b + k} = ${(a + k) * (b + k)}$ cm².`],
[depart, { t: `Le rapport est $${k}$, donc l'aire est multipliée par $${k}$.`, c: `${k} = ${k}^2` }, `L'aire de l'image est $${k} \\times ${S} = ${k * S}$ cm².`],
[depart, { t: `L'aire est multipliée par le carré du rapport, $${k}^2$.`, c: null }, { t: `$${k}^2 = 2 \\times ${k} = ${2 * k}$, donc l'aire de l'image est $${2 * k} \\times ${S} = ${2 * k * S}$ cm².`, c: `${k}^2 = 2*${k}` }]
][i],
pourquoi: [`Une homothétie de rapport $${k}$ **multiplie** chaque longueur par $${k}$ : on n'ajoute pas $${k}$ cm.`, `La longueur **et** la largeur sont multipliées par $${k}$ : l'aire est multipliée par $${k}^2$, et non par $${k}$.`, `$${k}^2$ veut dire $${k} \\times ${k}$, et non $2 \\times ${k}$.`][i],
correction: i ? `$${k}^2 = ${k * k}$, donc l'aire de l'image est $${k * k} \\times ${S} = ${k * k * S}$ cm².` : `Les côtés de l'image mesurent $${k} \\times ${a} = ${k * a}$ cm et $${k} \\times ${b} = ${k * b}$ cm. Son aire est $${k * a} \\times ${k * b} = ${k * k * S}$ cm².`,
demande: 'Quelle est l\'aire de l\'image, en cm² ?', reponse: k * k * S, cible: `${k}^2*${S}`,
indice: 'Fais un croquis du rectangle et de son image. Que deviennent les côtés ? Et l\'aire ?', indice2: `Cherche toi-même les deux côtés de l'image, puis son aire. Le rectangle de départ mesure $${a}$ cm sur $${b}$ cm, et le rapport est $${k}$. Compare ensuite avec chaque ligne.`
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
const cherche = G.atelier.cherche;
const prenom = G.atelier.prenom;
const nb = G.atelier.nb;
const txt = G.atelier.txt;
const pl = G.atelier.pl;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const programme = G.atelier.programme;
const tableau = G.atelier.tableau;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const polygone = G.atelierFigures.polygone;
const rect = G.atelierFigures.rect;
const cercle = G.atelierFigures.cercle;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const point = G.atelierFigures.point;
const fleche = G.atelierFigures.fleche;
const ecrits = (v) => {
const f = (x, n) => String(+x.toFixed(n)).replace('.', ','), exact = [5, 8].find((n) => Math.abs(v * 10 ** n - Math.round(v * 10 ** n)) < 1e-6);
if (exact) return [f(v, exact)];
let d = 2;
while (d < 200 && Math.abs(v * d - Math.round(v * d)) > 1e-7) d++;
return [...(d < 200 ? [`${Math.round(v * d)}/${d}`] : []), ...[3, 2, 1].map((n) => f(v, n)).filter((x) => x !== '0')];
};
const prevues = (juste, l) => {
const vues = [juste];
return l.flatMap(([v, m]) => (Number.isFinite(v) && !vues.some((x) => Math.abs(x - v) < 1e-9) ? (vues.push(v), [{ a: ecrits(v), m }]) : []));
};
const couples = (juste, l) => {
const vus = [];
return l.flatMap(([P, m]) => { const a = `(${P.map((v) => ecrits(v)[0]).join(';')})`; return P.some((v, i) => !Number.isFinite(v) || Math.abs(v - juste[i]) < 1e-9) || vus.includes(a) ? [] : (vus.push(a), [{ a, m }]); });
};
const CARRE = '$k^2$ veut dire $k \\times k$, et non $2 \\times k$. Reprends le calcul du carré.', CUBE = '$k^3$ veut dire $k \\times k \\times k$, et non $3 \\times k$. Reprends le calcul du cube.';
const aire = (k, A) => prevues(k * k * A, [
[A, 'C\'est l\'aire de départ. La figure change de taille, donc son aire change aussi : par quel nombre est-elle multipliée ?'],
[Math.abs(k) * A, 'C\'est la règle des longueurs. Une aire se compte en carreaux, et chaque carreau est agrandi ou réduit dans ses **deux** dimensions.'],
[2 * Math.abs(k) * A, CARRE],
[-k * k * A, 'Une aire n\'est jamais négative, et le carré d\'un nombre négatif est positif.'],
[-Math.abs(k) * A, 'Une aire n\'est jamais négative. De plus, elle n\'est pas multipliée par $k$ : quelle puissance de $k$ faut-il ?'],
[Math.abs(k) ** 3 * A, 'C\'est la règle des volumes. Une aire n\'a que deux dimensions : quelle puissance de $k$ faut-il ?'],
[k * k, 'C\'est le nombre par lequel l\'aire est multipliée. Il reste à l\'appliquer à l\'aire de départ.'],
[A / k / k, 'Tu as divisé l\'aire de départ. Pour passer de la figure à son image, on multiplie.']
]);
const volume = (k, V) => prevues(Math.abs(k) ** 3 * V, [
[Math.abs(k) * V, 'C\'est la règle des longueurs. Un solide est agrandi ou réduit dans ses **trois** dimensions.'],
[k * k * V, 'C\'est la règle des aires. Un volume a trois dimensions : quelle puissance de $k$ faut-il ?'],
[3 * Math.abs(k) * V, CUBE],
[-(Math.abs(k) ** 3) * V, 'Un volume n\'est jamais négatif. On calcule avec $|k|$, le rapport sans son signe.'],
[V / Math.abs(k) ** 3, 'Tu as divisé le volume de départ. Pour passer du solide à son image, on multiplie.']
]);
const ENVERS = 'Le quotient est à l\'envers : on divise la longueur de l\'**image** par celle de départ.', ECART = 'Tu as calculé un écart entre deux longueurs. Un rapport s\'obtient par une division.';
const rapport = (d, i, s) => prevues(s * i / d, [
[-s * i / d, s > 0 ? 'Le nombre est bon, pas le signe : $A$ et $A\'$ sont du même côté de $O$.' : 'Le nombre est bon, pas le signe : $O$ est entre $A$ et $A\'$.'],
[s * d / i, ENVERS], [-s * d / i, `${ENVERS} Pense aussi au signe : de quel côté de $O$ est l'image ?`], [i - d, ECART], [d - i, ECART]
]);
const DEPART = { fond: C.bleu, c: C.bleu, w: 2.2 }, IMAGE = { fond: C.rouge, c: C.rouge, w: 2.2 }, AIDE = { c: C.gris, w: 1.4, d: '4 4' }, FIN = { c: C.gris, w: 0.5 }, GRAS = { g: 700, h: 1 };
const trait = (P, Q, o) => L(P[0], P[1], Q[0], Q[1], o);
const suite = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const quadrillage = (x0, x1, y0, y1, u) => [
suite(x1 - x0 + 1, (i) => L(i * u, 0, i * u, (y1 - y0) * u, FIN)) + suite(y1 - y0 + 1, (i) => L(0, i * u, (x1 - x0) * u, i * u, FIN)),
([x, y]) => [(x - x0) * u, (y1 - y) * u]
];
const fois = (S, k, I = [0, 0]) => S.map(([x, y]) => [I[0] + k * (x - I[0]), I[1] + k * (y - I[1])]);
const moyenne = (S) => [0, 1].map((i) => S.reduce((s, P) => s + P[i], 0) / S.length);
const sommets = (S) => S.map(([x, y]) => `(${txt(x)} ; ${txt(y)})`).join(', ');
const trajet = ([x, y]) => [x && `$${nb(Math.abs(x))}$ ${pl(Math.abs(x), 'carreau', 'carreaux')} vers la ${x > 0 ? 'droite' : 'gauche'}`, y && `$${nb(Math.abs(y))}$ ${x ? '' : `${pl(Math.abs(y), 'carreau', 'carreaux')} `}vers le ${y > 0 ? 'haut' : 'bas'}`].filter(Boolean).join(' et ');
const FORMES = [[[2, 1], [4, 1], [3, 2], [2, 2]], [[2, 1], [4, 1], [2, 2]], [[1, 1], [3, 1], [1, 2]], [[2, 1], [4, 1], [3, 2]], [[3, 1], [4, 1], [3, 2], [2, 2]]];
const TRANSFOS = ['Une homothétie de rapport positif', 'Une homothétie de rapport négatif', 'Une translation', 'Une symétrie axiale'];
const bornes = (F, i) => [Math.min(...F.map((P) => P[i])), Math.max(...F.map((P) => P[i]))];
const distance = (P, A, B) => { const [u, v] = [B[0] - A[0], B[1] - A[1]], t = Math.max(0, Math.min(1, ((P[0] - A[0]) * u + (P[1] - A[1]) * v) / (u * u + v * v || 1))); return Math.hypot(P[0] - A[0] - t * u, P[1] - A[1] - t * v); };
const cotes = (F) => F.map((P, i) => [P, F[(i + 1) % F.length]]);
const etiquettes = (l, traits) => {
const pris = l.map(([X]) => X);
return l.map(([X, s, c]) => {
const note = (Q) => Math.min(14, ...traits.map(([A, B]) => distance(Q, A, B)), ...pris.map((R) => (R === X ? 14 : Math.hypot(Q[0] - R[0], Q[1] - R[1]) - 5))), [Q] = Array.from({ length: 48 }, (_, i) => [14 + 5 * (i > 23), i * Math.PI / 12]).map(([d, t]) => [[X[0] + d * Math.cos(t), X[1] + d * Math.sin(t)], d]).map(([P, d]) => [P, note(P) - d / 3]).sort((A, B) => B[1] - A[1])[0];
pris.push(Q);
return T(Q[0], Q[1] + 5, s, { c, g: 700, h: 1 });
}).join('');
};
const transforme = (type, k) => cherche(() => {
const [s, t, e, m] = [pick([1, -1]), pick([1, -1]), pick([0, 1]), pick([0, 1])], p = pick([[[0, 0], [3, 0], [0, 2]], [[0, 0], [3, 0], [1, 2]], [[0, 0], [2, 0], [3, 2]]]).map(([x, y]) => (e ? [s * y, t * x] : [s * x, t * y])), [x0, x1] = bornes(p, 0), w = x1 - x0;
const pose = (x, y) => p.map((P) => [P[0] - x0 + x, P[1] + y]);
if (type < 2) {
const d = type ? (w > 2 ? 1 : rnd(1, 2)) : w + rnd(1, 2), c = [type ? rnd(2 * d + 2 * w, 14 - d - w) : rnd(0, 3), rnd(0, 8)], F = pose(c[0] + d, c[1] + rnd(-3, 3)), tout = [F, fois(F, type ? -2 : 2, c), [c]].map((X) => X.map(([x, y]) => [m ? 14 - x : x, y]));
return Math.abs(k) > 1 ? tout : [tout[1], tout[0], tout[2]];
}
const F = pose(rnd(0, 14 - w), rnd(0, 8)), z = m ? 4 : rnd(4, 10), v = [rnd(-10, 10), rnd(-4, 4)];
return type === 2 ? [F, F.map(([x, y]) => [x + v[0], y + v[1]]), v] : [F, F.map((P) => P.map((q, i) => (i === m ? 2 * z - q : q))), [m, z]];
}, ([F, H]) => [...F, ...H].every(([x, y]) => x >= 0 && x <= 14 && y >= 0 && y <= 8) && [0, 1].some((i) => Math.max(bornes(F, i)[0] - bornes(H, i)[1], bornes(H, i)[0] - bornes(F, i)[1]) >= 1));
const triangles = (S, I, u, dit, plus = () => '', traits = []) => {
const [fond, P] = quadrillage(0, 14, 0, 8, u), [a, b] = [S.map(P), I.map(P)];
return fig(dit, fond + polygone(a, DEPART) + polygone(b, IMAGE) + plus(P) + etiquettes([...a.map((X, i) => [X, 'MNP'[i], C.bleu]), ...b.map((X, i) => [X, 'MNP'[i] + '\'', C.rouge])], [...cotes(a), ...cotes(b), ...traits.map((t) => t.map(P))]));
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_G3(q, o) {
const [a, b, c, d, e] = o.nombres(String(q.statement).replace(/<svg[\s\S]*?<\/svg>|<[^>]*>|\\text\{[^}]*\}(\^\d)?/g, ' '));
switch (q.title) {
case 'Agrandissement, réduction ou symétrie ?': {
const t = Math.abs(a), par = `les longueurs sont multipliées par $${nb(t)}$${a < 0 ? ', le rapport sans son signe' : ''}`, meme = 'Avec ce rapport, chaque distance au centre est multipliée par $1$ : la figure garde sa taille.';
return [
{ a: 'Un agrandissement', m: t === 1 ? meme : `Ici, ${par}. Deviennent-elles plus grandes ?` },
{ a: 'Une réduction', m: t === 1 ? meme : `${a < 0 ? 'Un rapport négatif ne réduit pas forcément la figure. ' : ''}Ici, ${par}. Deviennent-elles plus petites ?` },
{ a: 'Une symétrie centrale de centre $O$', m: `Une symétrie centrale garde la taille de la figure. Ici, ${par}.` },
{ a: 'Une figure identique (superposée à la figure de départ)', m: `La figure ne reste en place que si le rapport vaut $1$. ${t === 1 ? 'Ici, chaque point passe de l\'autre côté de $O$.' : `Ici, ${par}.`}` }
].filter((x) => x.a !== q.options[q.correctIndex]);
}
case 'Longueur de l\'image d\'un segment': case 'Effet de l\'homothétie sur les longueurs':
return prevues(Math.abs(a) * b, [
[-Math.abs(a) * b, 'Une longueur n\'est jamais négative. Le signe du rapport dit seulement de quel côté du centre se trouve l\'image.'],
[b / Math.abs(a), 'Tu as divisé par le rapport. Pour passer du segment de départ à son image, on multiplie.'],
[a + b, 'Tu as ajouté le rapport. Une homothétie **multiplie** toutes les longueurs par un même nombre.'],
[Math.abs(a) + b, 'Tu as ajouté le rapport. Une homothétie **multiplie** toutes les longueurs par un même nombre.'],
[a * a * b, 'C\'est la règle des aires. Une longueur n\'est multipliée qu\'une seule fois.']
]);
case 'Effet d\'une homothétie sur une aire': case 'Effet de l\'homothétie sur les aires': return aire(b, a);
case 'Effet d\'une homothétie sur un volume': return volume(b, a);
case 'Effet sur les volumes (Brevet)': return [...volume(2, 15), { a: ecrits(15 / 8), m: 'C\'est la bouteille réelle qu\'on cherche : elle est plus grande que la miniature. On multiplie donc.' }, { a: ecrits(7.5), m: 'La bouteille réelle est plus grande que la miniature. De plus, une contenance ne suit pas la règle des longueurs.' }].filter((x, i, l) => l.findIndex((y) => y.a[0] === x.a[0]) === i);
case 'Lire le rapport d\'une homothétie': case 'Rapport d\'une homothétie (signe et valeur)': return rapport(a, b, /de part et d'autre/.test(q.statement) ? -1 : 1);
case 'Homothétie et Thalès : rapport (signe et valeur)': case 'Homothétie et configuration de Thalès': return rapport(a, b, /\$O\$ appartient aux segments/.test(q.statement) ? -1 : 1);
case 'Homothétie sur une droite graduée':
return prevues(a + c * (b - a), [
[c * b, 'Tu as multiplié l\'abscisse de $A$ par le rapport. Cela ne marche que si le centre est à l\'origine : ici, pars de $O$.'],
[c * (b - a), 'C\'est le déplacement de $O$ à $A\'$. Pour trouver l\'abscisse de $A\'$, repars de celle de $O$.'],
[a - c * (b - a), 'La distance au centre est bonne, mais pas le côté. Regarde le signe du rapport.'],
[b + c * (b - a), 'Tu es reparti de $A$. Le déplacement se compte à partir du centre $O$.'],
[a + c * b, 'On ne multiplie pas l\'abscisse de $A$, mais le déplacement de $O$ à $A$.']
]);
case 'Rapport négatif : distance au centre':
return prevues(-a * b, [
[a * b, 'Une distance n\'est jamais négative. Le signe du rapport dit seulement que $M\'$ est de l\'autre côté de $O$.'],
[b - a * b, 'C\'est la distance $MM\'$. On demande la distance de $O$ à $M\'$.'],
[-b / a, 'Tu as divisé par le rapport. Pour passer de $OM$ à $OM\'$, on multiplie.'],
[a * a * b, 'C\'est la règle des aires. Une distance n\'est multipliée qu\'une seule fois.'],
[b - a, 'Tu as ajouté le rapport sans son signe. Une homothétie **multiplie** les distances au centre.'], [b + a, 'Tu as ajouté le rapport. Une homothétie **multiplie** les distances au centre.']
]);
case 'Coordonnées de l\'image par une homothétie de centre O':
return couples([a * c, b * c], [
[[-a * c, -b * c], 'Sans leur signe, les deux nombres sont bons. Reprends la règle des signes dans les deux produits.'],
[[a + c, b + c], 'Tu as ajouté le rapport. Quand le centre est l\'origine, on **multiplie** chaque coordonnée par le rapport.'],
[[a / c, b / c], 'Tu as divisé les coordonnées. Pour passer du point à son image, on multiplie par le rapport.'],
[[a, b], 'Ce sont les coordonnées de $A$. Seul le centre ne bouge pas.']
]);
case 'Problème type brevet : image par une homothétie (repère)':
return couples([c + e * (a - c), d + e * (b - d)], [
[[a * e, b * e], 'Tu as multiplié les coordonnées de $A$. Cela ne marche que si le centre est l\'origine : ici, pars de $\\Omega$.'],
[[e * (a - c), e * (b - d)], 'C\'est le déplacement de $\\Omega$ à $A\'$. Il reste à l\'ajouter aux coordonnées de $\\Omega$.'],
[[a + e * (a - c), b + e * (b - d)], 'Tu es reparti de $A$. Le déplacement se compte à partir du centre $\\Omega$.'],
[[c - e * (a - c), d - e * (b - d)], 'La distance au centre est bonne, mais pas le côté. Regarde le signe du rapport.']
]);
case 'Retrouver le rapport d\'une homothétie': {
const s = /de l'autre côté/.test(q.statement) ? -1 : 1, r = b / a, k = s * Math.sqrt(r), carre = 'C\'est le quotient des deux aires, donc $k^2$. Cherche le nombre qui a ce carré.';
return prevues(Math.round(k * 1e6) / 1e6, [
[r, carre], [-r, carre],
[Math.round(-k * 1e6) / 1e6, s > 0 ? 'Le nombre est bon, pas le signe : l\'image est du même côté de $O$ que la figure.' : 'Le nombre est bon, pas le signe : l\'image est de l\'autre côté de $O$.'],
[r / 2, 'Tu as divisé par $2$. Il faut trouver le nombre dont le **carré** est égal au quotient des aires.'], [-r / 2, 'Tu as divisé par $2$. Il faut trouver le nombre dont le **carré** est égal au quotient des aires.'],
[Math.round(1e6 / k) / 1e6, 'Le quotient est à l\'envers : on divise l\'aire de l\'**image** par l\'aire de départ.'],
[b - a, 'Tu as calculé l\'écart entre les deux aires. Un rapport s\'obtient par une division.']
]);
}
case 'Retrouver le rapport à partir d\'une figure': {
const s = /\$O\$ étant situé entre/.test(q.statement) ? -1 : 1, i = s > 0 ? a + b : b - a, m = '$AA\'$ n\'est pas une distance au centre. Repère $OA\'$ sur la figure et calcule d\'abord cette longueur.', ordre = 'Regarde l\'ordre des trois points sur la figure : $OA\'$ est-elle la somme ou la différence de $OA$ et de $AA\'$ ?';
return prevues(s * i / a, [
[b / a, m], [-b / a, m], [-s * i / a, s > 0 ? 'Le nombre est bon, pas le signe : $A$ et $A\'$ sont du même côté de $O$.' : 'Le nombre est bon, pas le signe : $O$ est entre $A$ et $A\'$.'],
[s * a / i, ENVERS], [-s * a / i, ENVERS],
[(s > 0 ? b - a : a + b) / a, ordre], [-(s > 0 ? b - a : a + b) / a, ordre]
]);
}
case 'Retrouver l\'aire de départ':
return prevues(b / a / a, [
[b * a * a, 'Tu as appliqué l\'homothétie une fois de plus. L\'aire donnée est déjà celle de l\'image : on revient en arrière.'],
[b / Math.abs(a), 'Tu as divisé par $|k|$, comme pour une longueur. L\'aire a été multipliée par $k^2$.'],
[b * Math.abs(a), 'L\'aire donnée est celle de l\'image, et l\'aire de départ a été multipliée par $k^2$. Comment revenir en arrière ?'],
[b / 2 / Math.abs(a), CARRE], [-b / a / a, 'Une aire n\'est jamais négative, et le carré d\'un nombre négatif est positif.']
]);
case 'Homothétie et Thalès : longueur de l\'image':
return prevues(c * b / a, [
[c * a / b, 'Le quotient est à l\'envers : on multiplie $AB$ par $\\dfrac{OA\'}{OA}$, l\'image sur le départ.'],
[c + b - a, 'Tu as ajouté le même écart. Dans une homothétie, toutes les longueurs sont **multipliées** par un même nombre.'],
[-c * b / a, 'Une longueur n\'est jamais négative. Le signe du rapport dit seulement de quel côté est l\'image.'],
[b / a, 'C\'est le nombre par lequel les longueurs sont multipliées. Il reste à l\'appliquer à $AB$.'],
[c * b, 'Tu as multiplié $AB$ par $OA\'$. Il faut multiplier par le rapport, qui compare $OA\'$ à $OA$.']
]);
case 'Défi : deux homothéties successives': {
const p = Math.abs(b * c);
return prevues(a * p * p, [
[a * p, 'Tu as multiplié l\'aire par les rapports. Une aire est multipliée par le **carré** de chaque rapport.'],
[a * b * b, 'C\'est l\'aire après la première homothétie. Il reste à appliquer la seconde.'],
[a * (b + c) ** 2, 'Tu as additionné les rapports. Deux homothéties à la suite, cela fait deux **multiplications**.'],
[a * c * c, 'Tu as oublié la première homothétie : on l\'applique d\'abord, puis la seconde à la figure obtenue.'],
[-a * p, 'Une aire n\'est jamais négative. De plus, elle est multipliée par le carré de chaque rapport.'],
[-a * p * p, 'Une aire n\'est jamais négative, et le carré d\'un nombre négatif est positif.'], [2 * a * p, CARRE]
]);
}
case 'Problème type brevet : plan à l\'échelle et aire': {
const cm = 'Cette conversion marche pour une longueur, pas pour une aire. Dans un carré de $1$ m de côté, combien de carrés de $1$ cm de côté peut-on ranger ?';
return prevues(a * 1e4 / c / c, [
[a * 1e4 / c, 'Tu as divisé l\'aire une seule fois par le dénominateur de l\'échelle. Or les **deux** dimensions sont réduites.'],
[a / c / c, 'C\'est l\'aire du plan en m². Il reste à la convertir en cm².'], [a * 100 / c / c, cm], [a * 100 / c, cm],
[a * 1e4 * c * c, 'Le plan est plus petit que l\'appartement : on divise, on ne multiplie pas.'], [a / c, 'Les deux dimensions sont réduites, et la réponse est attendue en cm² : deux choses à reprendre.']
]);
}
case 'Problème type brevet : volume d\'un tronc de pyramide': case 'Problème type brevet : volume d\'un tronc de cône':
return prevues(a * (1 - b ** 3), [
[a * b ** 3, 'C\'est le volume de la petite partie, en haut. On demande ce qui reste quand on l\'enlève.'],
[a * (1 - b), 'Tu as réduit le volume comme une longueur. Les trois dimensions sont réduites : il faut utiliser $k^3$.'],
[a * (1 - b * b), 'Tu as utilisé $k^2$ : c\'est la règle des aires. Un volume suit une autre règle.'],
[a * b, 'Tu as réduit le volume comme une longueur. De plus, on demande la partie qui reste en bas.'], [a * b * b, 'Tu as utilisé $k^2$, la règle des aires. De plus, on demande la partie qui reste en bas.']
]);
case 'Problème type brevet : maquette et volume réel': {
const V = c * b ** 3, conv = 'Le volume réel en cm³ est bon, pas la conversion : $1$ m³ $= 100 \\times 100 \\times 100$ cm³.', dim = 'La réalité agrandit les **trois** dimensions de la maquette. Combien de fois faut-il multiplier par le dénominateur de l\'échelle ?';
return prevues(V / 1e6, [[V, 'C\'est le volume réel en cm³. Il reste à le convertir en m³.'], [c * b / 1e6, dim], [c * b * b / 1e6, dim], [c * b, dim], [c * b * b, dim], [V / 1e4, conv], [V / 1e3, conv], [V / 100, conv]]);
}
case 'Défi : Retrouver un rapport négatif':
return prevues(-2.5, [
[2.5, 'Le nombre est bon, mais l\'énoncé précise que le rapport est négatif.'],
[6.25, 'C\'est le quotient des deux aires, donc $k^2$. Cherche le nombre négatif qui a ce carré.'], [-6.25, 'C\'est le quotient des deux aires, donc $k^2$, avec un signe en trop. Cherche le nombre négatif qui a ce carré.'],
[-25, 'Tu as comparé une aire et un rayon. Trouve d\'abord le rayon de l\'image, ou l\'aire du disque de départ.'], [25, 'Tu as comparé une aire et un rayon. Trouve d\'abord le rayon de l\'image, ou l\'aire du disque de départ.'],
[-0.4, ENVERS], [10, 'C\'est le rayon du disque image. Il reste à le comparer au rayon de départ.'], [-10, 'Tu as trouvé le rayon du disque image. Il reste à le comparer au rayon de départ.']
]);
case 'Corriger l\'erreur : homothétie et aire': {
const k = +String(q.statement).match(/rapport \$(\d+)\$/)[1], J = Number(String(q.answer).replace(',', '.')), S = J / k / k;
return prevues(J, [
[o.nombres(String(q.statement).split('Ce travail')[0]).pop(), 'C\'est le résultat de l\'énoncé, et il est faux. Cherche d\'abord quelle ligne contient l\'erreur, puis refais les calculs.'],
[k * S, 'C\'est la règle des longueurs. Une aire est agrandie dans ses deux dimensions.'], [2 * k * S, CARRE], [k ** 3 * S, 'C\'est la règle des volumes. Une aire n\'a que deux dimensions.'], [S, 'C\'est l\'aire de départ. On demande celle de l\'image.']
]);
}
case 'Trouver l\'erreur : homothétie et aire':
return [{ a: /\d/, m: 'Vérifie cette ligne à part : son calcul est-il faux, ou reprend-elle seulement un résultat faux trouvé plus haut ?' }];
default: return [];
}
},
familles_G3() {
return {
1: [
() => {
const [sx, sy, grande] = [pick([1, -1]), pick([1, -1]), pick([0, 0, 1])], S = pick(FORMES).map(([x, y]) => [sx * x, sy * y]), base = grande ? 2 : 1, k = pick(grande ? [0.5, -0.5, -1] : [2, -2, -1]);
const bleue = fois(S, base), i = pick([0, 1]), v = bleue.map((P) => P[i]), glisse = -Math.min(...v) - Math.max(...v);
const rouges = melange([...[1, 2, -1, -2].filter((m) => m !== base).map((m) => [m / base, fois(S, m)]), [0, bleue.map(([x, y]) => (i ? [x, y + glisse] : [x + glisse, y]))]]), n = rouges.findIndex(([m]) => m === k) + 1;
const [fond, P] = quadrillage(-8, 8, -4, 4, 20), O = P([0, 0]), X = bleue[0], Y = [k * X[0], k * X[1]], t = Math.abs(k);
const large = (X, F) => Math.min(...cotes(F).map(([A, B]) => distance(X, A, B))), numero = (F, s) => { const c = P(F.flatMap((A) => F.map((B) => moyenne([...F, A, B]))).sort((X, Z) => large(Z, F) - large(X, F))[0]); return T(c[0], c[1] + 4.3, s, { c: C.rouge, g: 700, t: 12 }); };
const figure = fig(`Quadrillage, avec le point O au centre. Les positions sont comptées en carreaux à partir de O. Figure bleue, sommets : ${sommets(bleue)}. ${rouges.map(([, F], j) => `Figure rouge ${j + 1}, sommets : ${sommets(F)}`).join('. ')}.`,
fond + polygone(bleue.map(P), DEPART) + rouges.map(([, F]) => polygone(F.map(P), IMAGE)).join('') + rouges.map(([, F], j) => numero(F, j + 1)).join('') + point(O) + T(O[0] - 10, O[1] - 6, 'O', GRAS));
const cote = (m) => Math.sign(m) === Math.sign(k), taille = (m) => Math.abs(m) === t;
return exo({
title: 'Quelle figure est l\'image ?', skill: 'Reconnaître l\'image d\'une figure par une homothétie',
statement: `On applique à la figure bleue l'homothétie de centre $O$ et de rapport $${nb(k)}$. Quelle figure rouge est son image ?${figure}*Écrire seulement son numéro.*`, answer: String(n),
hint1: 'Regarde d\'abord le signe du rapport : l\'image est-elle du même côté de $O$ que la figure bleue ?',
hint2: `De $O$ à un sommet de la figure bleue, on compte ${trajet(X)}. Multiplie ce déplacement par $${nb(k)}$.`,
solution: `De $O$ à un sommet de la figure bleue, on compte ${trajet(X)}.\n\nOn multiplie ce déplacement par $${nb(k)}$ : ${trajet(Y)}. C'est un sommet de la figure $${n}$.\n\nOn vérifie : ${k > 0 ? 'le rapport est positif, l\'image est du même côté de $O$' : 'le rapport est négatif, l\'image est de l\'autre côté de $O$'}, et ses côtés sont ${t === 1 ? 'aussi longs' : t > 1 ? 'deux fois plus longs' : 'deux fois plus courts'}. L'image est la figure **${n}**.`,
fautes: [...rouges.map(([m], j) => ({ a: String(j + 1), m: !m ? 'On a seulement fait glisser la figure bleue. Trace la droite qui passe par $O$ et par un sommet bleu : l\'image de ce sommet est dessus.'
: taille(m) ? 'La taille est bonne, mais pas le côté. Que dit le signe du rapport ?' : cote(m) ? 'Cette figure est du bon côté de $O$, mais elle n\'a pas la bonne taille. Compare un côté bleu et le côté rouge correspondant.'
: 'Ni le côté ni la taille ne conviennent. Regarde d\'abord le signe du rapport, puis compare $|k|$ à $1$.' })).filter((x) => x.a !== String(n)), { a: /./, m: 'Les figures rouges sont numérotées de $1$ à $4$. Écris seulement l\'un de ces numéros.' }]
});
},
() => {
const j = rnd(0, 3), k = (j === 1 ? -1 : 1) * pick([2, 0.5]), [S, I, Z] = transforme(j, k);
const dit = `Quadrillage de 14 carreaux sur 8, positions comptées depuis le coin en bas à gauche. Triangle bleu : M${sommets([S[0]])}, N${sommets([S[1]])}, P${sommets([S[2]])}. Triangle rouge : M'${sommets([I[0]])}, N'${sommets([I[1]])}, P'${sommets([I[2]])}.`;
const droites = j < 3 ? S.map((X, i) => (j < 2 ? [k > 0 ? Z[0] : X, k === 0.5 ? X : I[i]] : [X, I[i]])) : [], aide = (P) => (j < 2 ? droites.map((d) => trait(...d.map(P), AIDE)).join('') + point(P(Z[0])) : j === 2 ? S.map((X, i) => fleche(P(X), P(I[i]), { c: C.gris, w: 1.6 })).join('')
: trait(P(Z[0] ? [0, Z[1]] : [Z[1], 0]), P(Z[0] ? [14, Z[1]] : [Z[1], 8]), { c: C.vert, w: 2.4 })), t = Math.abs(k) > 1 ? 'deux fois plus longs' : 'deux fois plus courts';
const M = [
[j === 1 ? 'Avec un rapport positif, la figure ne tourne pas. Ici, va-t-on de $M$ à $N$ dans le même sens que de $M\'$ à $N\'$ ?' : j === 2 ? 'Les deux triangles ont la même taille. Quel serait le rapport ? Avec ce rapport positif, la figure resterait à sa place.' : 'Avec un rapport positif, chaque côté garde son sens. Compare de $M$ à $N$ et de $M\'$ à $N\'$, puis de $M$ à $P$ et de $M\'$ à $P\'$.'],
[j === 0 ? 'Avec un rapport négatif, la figure fait un demi-tour. Ici, va-t-on de $M$ à $N$ dans le même sens que de $M\'$ à $N\'$ ?' : j === 2 ? 'Avec un rapport négatif, la figure fait un demi-tour. Ici, chaque côté a gardé son sens.' : 'Dans un demi-tour, tous les côtés changent de sens. Compare de $M$ à $N$ et de $M\'$ à $N\'$, puis de $M$ à $P$ et de $M\'$ à $P\'$.'],
[j < 2 ? 'Une translation garde la taille de la figure. Compte les carreaux : les côtés ont-ils la même longueur ?' : 'Une translation garde le sens de chaque côté. Compare de $M$ à $N$ et de $M\'$ à $N\'$, puis de $M$ à $P$ et de $M\'$ à $P\'$.'],
[j < 2 ? 'Une symétrie axiale garde la taille de la figure. Compte les carreaux : les côtés ont-ils la même longueur ?' : 'Une symétrie axiale retourne la figure, comme un miroir. Ici, chaque côté a gardé son sens.']
];
return qcm({
title: 'Homothétie, translation ou symétrie ?', skill: 'Reconnaître une transformation',
statement: `Le triangle rouge $M'N'P'$ est l'image du triangle bleu $MNP$ par une transformation.${triangles(S, I, 20, dit)}Laquelle ?`,
bon: TRANSFOS[j], faux: melange([0, 1, 2, 3].filter((i) => i !== j)).map((i) => [TRANSFOS[i], M[i][0]]),
hint1: 'Compare d\'abord les tailles : les côtés correspondants ont-ils la même longueur ?', hint2: 'Regarde ensuite le sens : la figure a-t-elle gardé son sens, fait un demi-tour, ou été retournée comme dans un miroir ?',
solution: `${j < 2 ? `Les côtés du triangle rouge sont ${t} : la taille a changé, donc c'est une homothétie.\n\nLes droites $(MM')$, $(NN')$ et $(PP')$ se coupent en un même point, le centre. ${j ? 'Il est entre chaque point et son image, et la figure a fait un demi-tour : le rapport est négatif' : 'Chaque point et son image sont du même côté du centre : le rapport est positif'} (ici, $${nb(k)}$).`
                : j === 2 ? 'Les deux triangles ont la même taille, et chaque côté a gardé son sens.\n\nTous les points font le même trajet : c\'est une translation.' : 'Les deux triangles ont la même taille, mais le triangle rouge est retourné, comme dans un miroir.\n\nC\'est une symétrie axiale. L\'axe est tracé en vert.'}${triangles(S, I, 18, `Même figure, avec ${j < 2 ? 'les droites qui joignent chaque point à son image et leur point commun, le centre' : j === 2 ? 'trois flèches parallèles et de même longueur, de chaque point à son image' : `un axe vert ${Z[0] ? 'horizontal' : 'vertical'}, à égale distance de chaque point et de son image`}.`, aide, droites)}`
});
},
() => {
const dim = pick([1, 1, 2, 2, 3, 3, 0]), t = pick(dim === 3 ? [2, 3, 5, 10, 0.1] : dim === 2 ? [3, 5, 6, 10, 0.5, 0.1, 1.5] : [2, 3, 4, 5, 10, 1.5, 0.5, 0.2]), k = pick([1, 1, -1]) * t;
const [objet, de, quoi] = pick([
[['à un quadrilatère', 'de ce quadrilatère', 'la mesure d\'un **angle**'], ['à un triangle', 'de ce triangle', 'la mesure d\'un **angle**'], ['à un cône', 'de ce cône', 'la mesure de l\'**angle** au sommet']],
[['à un triangle', 'de ce triangle', 'le **périmètre**'], ['à un disque', 'de ce disque', 'le **rayon**'], ['à un cône', 'de ce cône', 'la **hauteur**'], ['à un rectangle', 'de ce rectangle', 'la longueur d\'une **diagonale**'], ['à un cube', 'de ce cube', 'la longueur d\'une **arête**']],
[['à un triangle', 'de ce triangle', 'l\'**aire**'], ['à un disque', 'de ce disque', 'l\'**aire**'], ['à un cube', 'de ce cube', 'l\'**aire d\'une face**'], ['à un cylindre', 'de ce cylindre', 'l\'**aire de la base**']],
[['à une boule', 'de cette boule', 'le **volume**'], ['à une pyramide', 'de cette pyramide', 'le **volume**'], ['à une bouteille', 'de cette bouteille', 'la **contenance**'], ['à un cylindre', 'de ce cylindre', 'le **volume**']]
][dim]), f = t ** dim, dec = (x) => +x.toFixed(6), calcul = Array(dim).fill(nb(t)).join(' \\times ');
const E = [
[[t, 'Un angle n\'est pas une longueur. Une homothétie ne déforme pas la figure : que deviennent les angles ?'], [-t, 'Un angle n\'est pas une longueur. Une homothétie ne déforme pas la figure : que deviennent les angles ?'], [t * t, 'Une homothétie ne déforme pas la figure : que deviennent les angles ?']],
[[-t, 'Une longueur n\'est jamais négative : on la multiplie par $|k|$, le rapport sans son signe.'], [t * t, 'Ce nombre convient pour une aire. Ici, la grandeur est une longueur.'], [t ** 3, 'Ce nombre convient pour un volume. Ici, la grandeur est une longueur.']],
[[t, 'Ce nombre convient pour une longueur. Une aire a deux dimensions, multipliées toutes les deux.'], [2 * t, CARRE], [-t, 'Une aire n\'est jamais négative. De plus, elle ne suit pas la règle des longueurs.'], [-f, 'Le carré d\'un nombre négatif est positif, et une aire aussi.'], [t ** 3, 'Ce nombre convient pour un volume. Une aire n\'a que deux dimensions.']],
[[t, 'Ce nombre convient pour une longueur. Un volume a trois dimensions, multipliées toutes les trois.'], [t * t, 'Ce nombre convient pour une aire. Un volume a trois dimensions.'], [3 * t, CUBE], [-f, 'Un volume n\'est jamais négatif : on calcule avec $|k|$, le rapport sans son signe.'], [-t, 'Un volume n\'est jamais négatif. De plus, il ne suit pas la règle des longueurs.']]
][dim];
return exo({
title: 'Par quel nombre multiplier ?', skill: 'Prévoir l\'effet d\'une homothétie sur une grandeur',
statement: `On applique ${objet} une homothétie de rapport $${nb(k)}$. Par quel nombre ${quoi} ${de} est-${/^la/.test(quoi) || /^l'\*\*aire/.test(quoi) ? 'elle' : 'il'} multipli${/^la/.test(quoi) || /^l'\*\*aire/.test(quoi) ? 'ée' : 'é'} ?\n\n*Écrire $1$ si cette grandeur ne change pas.*`, answer: txt(dec(f)).replace('−', '-'),
hint1: 'De quelle sorte de grandeur s\'agit-il : une longueur, une aire, un volume ou un angle ?',
hint2: dim === 0 ? 'Une homothétie garde la forme de la figure : elle n\'ouvre pas et ne ferme pas les angles.' : dim === 1 ? `C'est une longueur : elle est multipliée par $|k|$, le rapport sans son signe. Ici, $k = ${nb(k)}$.` : `C'est ${dim === 2 ? 'une aire : on multiplie par $k^2$' : 'un volume : on multiplie par $|k|^3$'}. Calcule $${calcul}$.`,
solution: dim === 0 ? 'Une homothétie ne déforme pas les figures : les angles gardent leur mesure.\n\nLa mesure est donc multipliée par $1$ : elle ne change pas.'
: dim === 1 ? `C'est une longueur. Elle est multipliée par $|k|$, le rapport sans son signe.\n\n${k < 0 ? `Ici, $|${`{${nb(k)}}`}| = ${nb(t)}$ : elle` : 'Elle'} est multipliée par $${nb(t)}$.`
: `C'est ${dim === 2 ? 'une aire : elle est multipliée' : 'un volume : il est multiplié'} par $${dim === 2 ? 'k^2' : '|k|^3'}$.\n\n$${calcul} = ${nb(dec(f))}$ : on multiplie par $${nb(dec(f))}$.`,
fautes: prevues(f, [...(dim ? [[1, 'Écrire $1$, c\'est dire que cette grandeur ne change pas. Or la figure est agrandie ou réduite.']] : []), ...E])
});
},
() => {
const plus = pick([1, 1, 0]), k = pick(plus ? [2, 3, 1.5, 2.5] : [0.5, 0.2]), objet = pick(plus ? ['Une photo', 'Un dessin', 'Un logo', 'Une étiquette'] : ['Une affiche', 'Un tableau', 'Un panneau', 'Une carte murale']), l = plus ? 2 * rnd(2, 6) : 10 * rnd(4, 8), h = l + (plus ? 2 : 10) * rnd(1, 4);
const u = (x, y) => `$${nb(x)}$ cm sur $${nb(y)}$ cm`, [A, H] = [k * l, k * h], e = A - l, fem = /^Une/.test(objet), signe = e > 0 ? `ajouté $${nb(e)}$ cm à` : `retiré $${nb(-e)}$ cm à`;
return qcm({
title: 'Agrandir une photo sans la déformer', skill: 'Reconnaître un agrandissement ou une réduction',
statement: `${objet} mesure ${u(l, h)}. On veut ${fem ? 'la' : 'le'} **${plus ? 'agrandir' : 'réduire'}** sans ${fem ? 'la' : 'le'} déformer.\n\nQuel format convient ?`.replace('la** agrandir', 'l\'agrandir').replace(/On veut l[ae] \*\*agrandir/, 'On veut l\'**agrandir'),
bon: u(A, H), faux: melange([[u(A, h + e), `On a ${signe} chaque côté. Divise chaque nouveau côté par l'ancien : trouves-tu deux fois le même nombre ?`],
[pick([u(A, h), u(l, H)]), `Un seul des deux côtés a changé : tout serait ${plus ? 'étiré' : 'écrasé'} dans un seul sens.`],
[u(A, plus ? (k + 0.5) * h : k * h / 2), 'Les deux côtés ne sont pas multipliés par le même nombre. Calcule les deux quotients « nouveau ÷ ancien ».']]),
hint1: 'Agrandir ou réduire, c\'est multiplier toutes les longueurs par le même nombre.', hint2: `Pour chaque format, divise le premier nombre par $${l}$ et le second par $${h}$. Compare les deux quotients.`,
solution: `On compare les quotients « nouveau côté ÷ ancien côté ».\n\n$${nb(A)} \\div ${l} = ${nb(k)}$ et $${nb(H)} \\div ${h} = ${nb(k)}$ : les deux côtés sont multipliés par le même nombre.\n\nLe format ${u(A, H)} convient. Dans les autres formats, les deux quotients sont différents : l'image serait déformée.`
});
},
() => {
const n = rnd(3, 6), k = pick([3, 4, 5].filter((x) => x !== n)), cases = cherche(() => {
const l = [[0, 0]];
while (l.length < n) { const [x, y] = pick(l), [i, j] = pick([[1, 0], [-1, 0], [0, 1], [0, -1]]); if (!l.some(([p, q]) => p === x + i && q === y + j)) l.push([x + i, y + j]); }
const [x0, y0] = [0, 1].map((i) => Math.min(...l.map((P) => P[i]))); return l.map(([x, y]) => [x - x0, y - y0]);
}, (l) => { const [w, h] = [0, 1].map((i) => Math.max(...l.map((P) => P[i])) + 1); return w <= 4 && h <= 3 && w * h > n; });
const [w, h] = [0, 1].map((i) => Math.max(...cases.map((P) => P[i])) + 1), u = 24, v = Math.min(12, Math.floor(268 / w / k));
const depart = suite((w + 2) * (h + 2), (i) => rect((i % (w + 2)) * u, Math.floor(i / (w + 2)) * u, u, u, { c: C.gris, w: 0.6 })) + cases.map(([x, y]) => rect((x + 1) * u, (y + 1) * u, u, u, DEPART)).join('');
const image = cases.map(([x, y]) => suite(k * k, (i) => rect((x * k + i % k) * v, (y * k + Math.floor(i / k)) * v, v, v, { fond: C.rouge, f: 0.14, c: C.rouge, w: 0.6 })) + rect(x * k * v, y * k * v, k * v, k * v, { c: C.rouge, w: 2.2 })).join('');
return exo({
title: 'Des carreaux à compter', skill: 'Relier rapport d\'agrandissement et aire',
statement: `On agrandit la figure bleue avec un rapport $${k}$.${fig(`Quadrillage. Une figure bleue est formée de ${n} carreaux entiers.`, depart)}Combien de carreaux du quadrillage la figure agrandie recouvre-t-elle ?`, answer: String(n * k * k),
hint1: 'Imagine d\'abord l\'agrandissement d\'un seul carreau : quelles sont ses nouvelles dimensions ?', hint2: `Un carreau devient un carré de $${k}$ carreaux sur $${k}$. La figure bleue a $${n}$ carreaux.`,
solution: `La figure bleue a $${n}$ carreaux. Chaque carreau devient un carré de $${k}$ carreaux sur $${k}$, soit $${k * k}$ carreaux.${fig(`La figure agrandie : ${n} grands carrés de ${k} petits carreaux sur ${k}.`, image)}$${n} \\times ${k * k} = ${n * k * k}$ : la figure agrandie recouvre $${n * k * k}$ carreaux.\n\nL'aire est multipliée par $${k}^2 = ${k * k}$, et non par $${k}$.`,
fautes: prevues(n * k * k, [
[n * k, `Tu as multiplié par $${k}$, comme pour une longueur. Dessine l'agrandissement d'un seul carreau : combien de carreaux recouvre-t-il ?`],
[2 * n * k, `Dans un carré de $${k}$ sur $${k}$, on ne compte pas $2 \\times ${k}$ carreaux. Dessine-le.`],
[k * k, 'C\'est ce que devient un seul carreau. La figure bleue en a plusieurs.'], [n + k * k, 'Chaque carreau de la figure est agrandi. On ne les ajoute pas : combien de grands carrés y a-t-il ?'], [n * k * k + n, 'Tu as compté aussi la figure de départ. On demande seulement la figure agrandie.']
])
});
}
],
2: [
() => {
const [a, b] = pick([[40, 60], [30, 50], [50, 80], [20, 50], [40, 70], [60, 80]]), [t, k] = pick([[60, 2], [60, 3], [50, 2], [50, 3], [70, 3], [40, 2], [90, 2], [90, 4], [120, 2], [110, 3]]), bc = b * Math.cos(t * Math.PI / 180), bs = b * Math.sin(t * Math.PI / 180), w = a + Math.abs(bc);
const forme = (x, m, o) => polygone([[x, 0], [x + a * m, 0], [x + (a + bc) * m, -bs * m], [x + bc * m, -bs * m]], o);
const dessin = (h) => { const m = Math.min(250 / ((h + 1) * w + 20), 200 / Math.max(1, h) / bs), g = Math.max(0, -bc) * m; return fig(`Deux figures de même forme : en bleu celle du programme, en rouge son ${h > 1 ? 'agrandissement' : 'image réduite'}, de rapport ${txt(h)}.`, forme(g, m, DEPART) + forme((w + 20) * m + h * g, h * m, IMAGE)); };
const commun = { title: 'Agrandir un dessin avec Scratch', skill: 'Agrandir une figure tracée par un programme', hint1: 'Dans un agrandissement, qu\'est-ce qui change ? Qu\'est-ce qui reste pareil ?' }, depart = `Ce programme trace ${t === 90 ? 'un rectangle' : 'un parallélogramme'}.${programme(['stylo en position d\'écriture', 'répéter 2 fois', `    avancer de ${a} pas`, `    tourner à gauche de ${t} degrés`, `    avancer de ${b} pas`, `    tourner à gauche de ${180 - t} degrés`], 'scratch')}`;
if (pick([0, 1])) {
const i = rnd(0, 3), [A, B] = [[k * a, k * b], [a / 2, b / 2], [a, b], pick([[k * a, b], [a, k * b], [2 * a, a + b]])][i], choix = ['Le même dessin, agrandi', 'Le même dessin, réduit', 'Exactement le même dessin', 'Un dessin déformé'];
const quotient = (x, y) => { const v = x / y, e = Math.abs(v * 1000 - Math.round(v * 1000)) < 1e-6; return `$${x} \\div ${y} ${e ? '=' : '\\approx'} ${nb(e ? v : Math.round(v * 100) / 100)}$`; };
const m = ['Compare les pas avant et après : les côtés deviennent-ils plus longs ou plus courts ?', 'Les angles sont les mêmes. Divise chaque nouveau côté par l\'ancien : que remarques-tu ?', 'Les pas et les angles n\'ont pas changé. Suis le lutin : où est-il après deux répétitions, et que trace-t-il ensuite ?', 'Divise chaque nouveau côté par l\'ancien : trouves-tu deux fois le même nombre ?'];
return qcm({
...commun, statement: `${depart}${prenom().nom} remplace ${i === 2 ? `« répéter $2$ fois » par « répéter $${2 * k}$ fois »` : [[a, A], [b, B]].filter(([x, y]) => x !== y).map(([x, y]) => `$${x}$ pas par $${y}$ pas`).join(' et ')}, sans rien changer d'autre. Qu'obtient-on ?`,
hint1: 'Qu\'est-ce qui a changé dans le programme : les longueurs, les angles ou le nombre de répétitions ?',
bon: choix[i], faux: choix.map((c, j) => [c, m[i > 1 ? i : +(j > 2)]]).filter(([c]) => c !== choix[i]),
hint2: i === 2 ? 'Dessine le trajet du lutin pendant les deux premières répétitions. Où est-il ensuite ?' : `Les côtés mesuraient $${a}$ et $${b}$ pas. Ils mesurent maintenant $${A}$ et $${B}$ pas. Divise chaque nouveau côté par l'ancien.`,
solution: i === 2 ? 'Après deux répétitions, le lutin est revenu au point de départ, tourné comme au début.\n\nEnsuite, il repasse sur les mêmes traits : on obtient exactement le même dessin.'
: `${quotient(A, a)} et ${quotient(B, b)}.\n\n` + (i > 2 ? 'Les deux côtés ne sont pas multipliés par le même nombre : le dessin est déformé.' : `Les deux côtés sont multipliés par le même nombre, et les angles n'ont pas changé. On obtient le même dessin, ${i ? 'réduit' : 'agrandi'}.${dessin(A / a)}`)
});
}
return qcm({
...commun, statement: `${depart}On veut le même dessin, agrandi avec un rapport $${k}$. Que faut-il modifier ?`,
bon: `Multiplier par $${k}$ les deux longueurs, et rien d'autre`,
faux: melange([[`Multiplier par $${k}$ les longueurs et les angles`, 'Que deviennent les angles d\'une figure quand on l\'agrandit ? Pense à un carré : agrandi, il a encore quatre angles droits.'],
[`Répéter $${2 * k}$ fois au lieu de $2$`, 'Après deux répétitions, le lutin est revenu au départ. S\'il continue, il repasse sur les mêmes traits.'],
[`Ajouter $${(k - 1) * a}$ pas à chaque longueur`, `On ajoute autant à un côté de $${a}$ pas et à un côté de $${b}$ pas : calcule les deux nouveaux côtés. Sont-ils multipliés par le même nombre ?`],
[`Multiplier par $${k}$ la première longueur seulement`, 'Un seul des deux côtés grandirait : le dessin serait étiré dans un seul sens.']]),
hint2: `Les côtés mesurent $${a}$ et $${b}$ pas. Combien doivent-ils mesurer après l'agrandissement ?`,
solution: `Un agrandissement de rapport $${k}$ multiplie toutes les longueurs par $${k}$. Les angles, eux, ne changent pas.${dessin(k)}On écrit donc « avancer de $${k * a}$ pas » et « avancer de $${k * b}$ pas ». On garde les angles et le nombre de répétitions.`
});
},
() => {
const geant = pick([1, 1, 0]), n = geant ? pick([3, 4, 5, 6, 10]) : pick([5, 10]), k = geant ? n : 1 / n, qui = geant ? 'géant' : 'lutin';
const [dim, v, u, fait, demande, sorte] = pick([
[1, pick([80, 90, 95]), 'cm', (x) => `La ceinture d'un être humain mesure ${x}.`, `Combien mesure celle du ${qui}`, 'Une ceinture se mesure par sa **longueur**'],
[1, pick([60, 65, 70]), 'cm', (x) => `Un être humain fait des pas de ${x}.`, `Quelle est la longueur des pas du ${qui}`, 'Un pas est une **longueur**'],
...(geant ? [[2, pick([2, 3]), 'm²', (x) => `Il faut ${x} de tissu pour la cape d'un être humain.`, 'Combien en faut-il pour la cape du géant', 'Du tissu se mesure par son **aire**']] : []),
[2, pick([150, 200, 250]), 'cm²', (x) => `L'empreinte du pied d'un être humain a une aire de ${x}.`, `Quelle est l'aire de l'empreinte du ${qui}`, 'Une empreinte est une surface : on parle d\'une **aire**'],
geant ? [3, pick([0.4, 0.5]), 'L', (x) => `Le bol d'un être humain contient ${x} de soupe.`, 'Combien contient celui du géant', 'Une contenance est un **volume**'] : [3, pick([250, 500, 750]), 'mL', (x) => `Le bol d'un être humain contient ${x} de soupe.`, 'Combien contient celui du lutin', 'Une contenance est un **volume**'],
geant ? [3, pick([120, 150]), 'L', (x) => `Un être humain prend un bain avec ${x} d'eau.`, 'Combien d\'eau faut-il au géant', 'L\'eau du bain se mesure par son **volume**'] : [3, pick([60, 75]), 'kg', (x) => `Un être humain pèse ${x}.`, 'Combien pèse le lutin', 'La masse suit le **volume**, puisque le corps est fait de la même matière']
]), J = +(v * k ** dim).toFixed(6), P = (d) => v * k ** d, sens = `Le ${qui} est plus ${geant ? 'grand' : 'petit'} qu'un être humain. Ton résultat devrait donc être plus ${geant ? 'grand' : 'petit'} que $${nb(v)}$.`;
const regle = ['', 'C\'est la règle des longueurs.', 'C\'est la règle des aires.', 'C\'est la règle des volumes.'], ici = ['', 'Ici, on parle d\'une longueur : combien de fois faut-il multiplier ?', 'Ici, on parle d\'une aire : combien de dimensions changent ?', `Ici, ${u === 'kg' ? 'la masse suit le volume' : 'on parle d\'un volume'} : combien de dimensions changent ?`][dim], f = nb(+(n ** dim));
return exo({
title: 'Chez les géants et les lutins', skill: 'Choisir l\'effet d\'un agrandissement sur une grandeur',
statement: `Dans un conte, un ${qui} est ${geant ? 'l\'agrandissement' : 'la réduction'} d'un être humain, de rapport $${geant ? n : `\\dfrac{1}{${n}}`}$. Tous ses objets sont ${geant ? 'agrandis' : 'réduits'} avec le même rapport.\n\n${fait(`$${nb(v)}$ ${u}`)} ${demande}, en ${u} ?`, answer: txt(J),
hint1: 'De quelle grandeur parle-t-on : une longueur, une aire ou un volume ?', hint2: `${sorte}. Le rapport est $${geant ? n : `\\dfrac{1}{${n}}`}$ : combien de fois faut-il ${geant ? 'multiplier' : 'diviser'} par $${n}$ ?`,
solution: `${sorte}.\n\n${dim === 1 ? `Elle est ${geant ? 'multipliée' : 'divisée'} une seule fois par $${n}$.` : `Dans une homothétie, ${dim === 2 ? 'les aires sont' : 'les volumes sont'} multipli${dim === 2 ? 'ées' : 'és'} par le ${dim === 2 ? 'carré' : 'cube'} du rapport. On ${geant ? 'multiplie' : 'divise'} donc par $${n}^${dim} = ${f}$.`}\n\n$${nb(v)} ${geant ? '\\times' : '\\div'} ${f} = ${nb(J)}$ : la réponse est $${nb(J)}$ ${u}.`,
fautes: prevues(J, [...[1, 2, 3].filter((d) => d !== dim).map((d) => [P(d), `${regle[d]} ${ici}`]), ...(geant && dim > 1 ? [[dim * n * v, dim === 2 ? `$${n}^2$ veut dire $${n} \\times ${n}$, et non $2 \\times ${n}$.` : `$${n}^3$ veut dire $${n} \\times ${n} \\times ${n}$, et non $3 \\times ${n}$.`]] : []), ...[1, 2, 3].map((d) => [P(-d), sens]), [v + n, 'Agrandir ou réduire, c\'est multiplier ou diviser : on n\'ajoute pas le rapport.']])
});
},
() => {
const t = pick([2, 3, 0.5, 1.5]), k = pick([1, -1]) * t, [sx, sy] = [pick([1, -1]), pick([1, -1])];
const S0 = t === 3 ? pick([[[1, 1], [3, 1], [1, 2]], [[2, 1], [3, 1], [2, 2]], [[1, 1], [3, 1], [2, 2], [1, 2]]]) : t === 1.5 ? pick([[[4, 2], [6, 2], [4, 4]], [[4, 2], [4, 4], [2, 4]]]) : t === 0.5 ? fois(pick(FORMES), 2) : (([X, ...l]) => [...l, X])(pick(FORMES)), S = S0.map(([x, y]) => [sx * x, sy * y]), I = fois(S, k), A = S[0], B = I[0];
const [fond, P] = quadrillage(-9, 9, -6, 6, 17), O = P([0, 0]), a = S.map(P), b = I.map(P);
return exo({
title: 'Le rapport lu sur un quadrillage', skill: 'Trouver le rapport d\'une homothétie, signe compris',
statement: `La figure rouge est l'image de la figure bleue par une homothétie de centre $O$. Le point $A'$ est l'image de $A$.${fig(`Quadrillage. En comptant les carreaux à partir de O : la figure bleue a pour sommets ${sommets(S)} ; le premier est A. La figure rouge a pour sommets ${sommets(I)} ; le premier est A'.`, fond + polygone(a, DEPART) + polygone(b, IMAGE) + point(O) + point(a[0], C.bleu) + point(b[0], C.rouge) + etiquettes([[O, 'O', C.encre], [a[0], 'A', C.bleu], [b[0], 'A\'', C.rouge]], [...cotes(a), ...cotes(b)]))}Quel est le rapport de cette homothétie ?`, answer: txt(k).replace('−', '-'),
hint1: 'Deux questions à se poser : l\'image est-elle du même côté de $O$ ? Est-elle plus grande ou plus petite ?', hint2: `De $O$ à $A$, on compte ${trajet(A)}. Fais le même compte de $O$ à $A'$, puis compare.`,
solution: `De $O$ à $A$ : ${trajet(A)}.\n\nDe $O$ à $A'$ : ${trajet(B)}.\n\n${k > 0 ? '$A$ et $A\'$ sont du même côté de $O$ : le rapport est positif' : 'Les sens sont contraires, $A\'$ est de l\'autre côté de $O$ : le rapport est négatif'}. Pour les longueurs, $${nb(Math.abs(B[0]))} \\div ${nb(Math.abs(A[0]))} = ${nb(t)}$.\n\nLe rapport est $${nb(k)}$.`,
fautes: prevues(k, [
[1, 'Avec le rapport $1$, la figure resterait à sa place.'], [-k, k > 0 ? 'Le nombre est bon, pas le signe : les deux figures sont du même côté de $O$.' : 'Le nombre est bon, pas le signe : la figure rouge est de l\'autre côté de $O$.'],
[1 / k, 'Tu as comparé dans le mauvais sens. On part de la figure **bleue** : la rouge est-elle plus grande ou plus petite ?'], [-1 / k, 'Le signe et le sens de la comparaison sont à revoir. On part de la figure **bleue** pour arriver à la rouge.'],
[t * t, 'C\'est par ce nombre que l\'aire est multipliée. Le rapport compare des longueurs.'], [Math.abs(Math.abs(B[0]) - Math.abs(A[0])), 'Tu as calculé un écart en carreaux. Le rapport dit par quel nombre on a **multiplié**.']
])
});
}
],
3: [
() => {
const k = pick([2, -2, 0.5, -0.5]), [S, I, [c]] = cherche(() => transforme(k > 0 ? 0 : 1, k).map((F) => F.map(([x, y]) => [x - 7, y - 4])), (l) => l.flat(2).every(Boolean)), droites = S.map((X, i) => (k > 0 ? [c, k > 1 ? I[i] : X] : [X, I[i]]));
const noms = (F, ap) => F.map((X, i) => `${'ABC'[i]}${ap} ${sommets([X])}`).join(', '), milieu = (i) => [0, 1].map((j) => (S[i][j] + I[i][j]) / 2), ecart = (X) => [X[0] - c[0], X[1] - c[1]];
const dessin = (u, dit, D) => {
const [fond, P] = quadrillage(-7, 7, -4, 4, u), [a, b] = [S.map(P), I.map(P)], O = P([0, 0]), N = [-6, -4, -2, 2, 4, 6], traits = [...cotes(a), ...cotes(b), ...D.map((d) => d.map(P))], chiffres = [...N.map((x) => [P([x, 0])[0], O[1] + 11, x]), ...N.slice(1, 5).map((y) => [O[0] - 11, P([0, y])[1], y])].filter(([x, y]) => traits.every(([A, B]) => distance([x, y], A, B) > 9) && (!D.length || [...a, ...b].every((X) => Math.hypot(X[0] - x, X[1] - y) > 24)));
return fig(dit, fond + fleche(P([-7, 0]), P([7.6, 0]), { w: 1.6 }) + fleche(P([0, -4]), P([0, 4.6]), { w: 1.6 }) + chiffres.map(([x, y, n]) => T(x, y + 4.5, txt(n), { t: 12, h: 1, c: C.gris })).join('') + polygone(a, DEPART) + polygone(b, IMAGE) + D.map((d) => trait(...d.map(P), AIDE)).join('') + (D.length ? point(P(c)) : '')
+ etiquettes([...a.map((X, i) => [X, 'ABC'[i], C.bleu]), ...b.map((X, i) => [X, 'ABC'[i] + '\'', C.rouge])], [...traits, ...[[[-7, 0], [7, 0]], [[0, -4], [0, 4]]].map((d) => d.map(P)), ...chiffres.map(([x, y]) => [[x - 9, y], [x + 9, y]])]));
}, m = 'Le centre est le milieu de $[AA\']$ seulement si les deux figures ont la même taille. Ce n\'est pas le cas ici.';
return exo({
title: 'Retrouver le centre de l\'homothétie', skill: 'Construire le centre d\'une homothétie',
statement: `Le triangle rouge $A'B'C'$ est l'image du triangle bleu $ABC$ par une homothétie.${dessin(20, `Repère, avec un quadrillage d'une unité. Triangle bleu : ${noms(S, '')}. Triangle rouge : ${noms(I, '\'')}.`, [])}Quelles sont les coordonnées du centre de cette homothétie ?\n\n*Écrire la réponse sous la forme $(x ; y)$.*`, answer: `(${c.join(';')})`,
hint1: 'Un point, son image et le centre sont toujours alignés. Quelles droites peut-on tracer ?', hint2: `Trace à la règle la droite qui passe par $A${sommets([S[0]])}$ et $A'${sommets([I[0]])}$, puis la droite $(BB')$.`.replace(/−/g, '-'),
solution: `Un point, son image et le centre sont alignés : le centre est sur $(AA')$, sur $(BB')$ et sur $(CC')$.${dessin(17, 'Même figure, avec les droites (AA\'), (BB\') et (CC\') en pointillés et leur point commun.', droites)}Ces droites se coupent au point de coordonnées $(${c.join(' ; ')})$ : c'est le centre.\n\nOn vérifie avec $A$. Du centre à $A$ : ${trajet(ecart(S[0]))}. Du centre à $A'$ : ${trajet(ecart(I[0]))}. On a bien multiplié par $${nb(k)}$.`,
fautes: couples(c, [[milieu(0), m], [milieu(1), m.replace('AA', 'BB')], [milieu(2), m.replace('AA', 'CC')], [[0, 0], 'Rien ne dit que le centre est l\'origine du repère. Quelles droites doivent passer par le centre ?'], [S[0], 'C\'est le point $A$. Le centre est le seul point qui ne bouge pas, et $A$ a changé de place.'], [I[0], 'C\'est le point $A\'$. Le centre est aligné avec $A$ et $A\'$, mais aussi avec $B$ et $B\'$.']])
});
},
() => {
const [F, w, h, n] = pick([[[[0, 0], [3, 0], [4, 1], [4, 2], [1, 2], [0, 1]], 4, 2, 7], [[[0, 0], [4, 0], [4, 1], [3, 2], [1, 2], [0, 1]], 4, 2, 7], [[[1, 0], [3, 0], [3, 2], [2, 3], [0, 3], [0, 1]], 3, 3, 8], [[[0, 0], [2, 0], [3, 1], [3, 2], [1, 2], [0, 1]], 3, 2, 5], [[[0, 0], [3, 0], [4, 1], [4, 3], [1, 3], [0, 2]], 4, 3, 11], [[[1, 0], [4, 0], [5, 1], [5, 2], [0, 2], [0, 1]], 5, 2, 9]]), s = pick([300, 400, 500, 600]), c = s / 100, u = 30, m = pick([0, 1]);
const quoi = pick([['La forêt', 'de la forêt'], ['Le parc', 'du parc'], ['La réserve naturelle', 'de la réserve']]), foret = polygone(F.map(([x, y]) => [((m ? w - x : x) + 1) * u, (y + 1) * u]), { fond: C.vert, f: 0.4, c: C.vert, w: 2.2 });
return exo({
title: 'Une aire lue sur une carte', skill: 'Passer d\'une aire sur la carte à une aire réelle',
statement: `${quoi[0]} est en vert sur cette carte. Le côté d'un carreau représente $${s}$ m.${fig(`Carte quadrillée. La partie verte recouvre ${n - 1} carreaux entiers et 2 demi-carreaux.`, suite((w + 2) * (h + 2), (i) => rect((i % (w + 2)) * u, Math.floor(i / (w + 2)) * u, u, u, { c: C.gris, w: 0.6 })) + foret)}Quelle est l'aire réelle ${quoi[1]}, en hectares ?\n\n*Rappel : $1$ ha $= 10\\,000$ m².*`, answer: String(n * c * c),
hint1: 'Compte les carreaux verts, sans oublier les demi-carreaux. Puis cherche l\'aire réelle d\'un seul carreau.', hint2: `Un carreau représente un carré de $${s}$ m de côté. Calcule son aire en m², puis en hectares.`,
solution: `On compte $${n - 1}$ carreaux entiers et $2$ demi-carreaux, soit $${n}$ carreaux.\n\nUn carreau représente un carré de $${s}$ m de côté : $${s} \\times ${s} = ${nb(s * s)}$ m², soit $${c * c}$ ha.\n\n$${n} \\times ${c * c} = ${n * c * c}$ : l'aire réelle est $${n * c * c}$ ha.`,
fautes: prevues(n * c * c, [
[n * c, `Le côté d'un carreau représente $${s}$ m, mais son aire n'est pas de $${c}$ ha. Dessine ce carré et calcule son aire en m².`], [n * s, 'Tu as multiplié le nombre de carreaux par une longueur. Il faut l\'**aire** réelle d\'un carreau.'],
[n * s * s, 'C\'est l\'aire en m². Il reste à la convertir en hectares.'], [(n + 1) * c * c, 'Un demi-carreau ne compte que pour une moitié. Recompte les carreaux verts.'], [(n - 1) * c * c, 'Il manque les demi-carreaux : à deux, combien font-ils ?'],
[n * s * s / 1e3, 'L\'aire en m² est bonne, pas la conversion : on divise par $10\\,000$.'], [n * s * s / 100, 'L\'aire en m² est bonne, pas la conversion : on divise par $10\\,000$.'], [n, 'C\'est le nombre de carreaux verts. Quelle est l\'aire réelle d\'un carreau ?'], [c * c, 'C\'est l\'aire réelle d\'un seul carreau. Combien y en a-t-il en vert ?']
])
});
},
() => {
const p = prenom(), retour = pick([1, 0]), [a, b] = pick(retour ? [[80, 125], [50, 200], [40, 250], [125, 80], [160, 62.5], [64, 156.25], [25, 400]] : [[150, 70], [80, 75], [120, 50], [140, 50], [125, 120], [150, 80], [75, 60], [120, 75], [60, 50], [90, 80]]), J = retour ? b : a * b / 100, [x, y] = [a / 100, b / 100];
const ajoute = 'Les deux pourcentages ne portent pas sur la même longueur : on ne peut pas les ajouter ni les retirer. Essaie avec un côté de $10$ cm.';
return exo({
title: 'Régler un photocopieur', skill: 'Enchaîner deux agrandissements ou réductions',
statement: `Avec le réglage $${a}$ %, un photocopieur multiplie toutes les longueurs par $${nb(x)}$.\n\n${p.nom} photocopie un dessin avec ce réglage, puis photocopie la copie${retour ? '. Quel second réglage, en %, faut-il choisir pour retrouver la taille du dessin de départ' : ` avec le réglage $${b}$ %. Quel réglage unique, en %, donnerait directement le même résultat`} ?`, answer: txt(J),
hint1: 'Essaie avec un côté de $10$ cm : combien mesure-t-il après la première copie ?', hint2: `Un côté de $10$ cm mesure alors $${nb(x * 10)}$ cm. ${retour ? 'Par combien faut-il le multiplier pour retrouver $10$ cm ?' : `La seconde copie multiplie encore les longueurs, par $${nb(y)}$.`}`,
solution: retour ? `La première copie multiplie les longueurs par $${nb(x)}$. Pour retrouver la taille de départ, on **divise** par $${nb(x)}$.\n\n$1 \\div ${nb(x)} = ${nb(y)}$ : la seconde copie doit multiplier les longueurs par $${nb(y)}$. C'est le réglage $${nb(b)}$ %.\n\nOn vérifie avec un côté de $10$ cm : $10 \\times ${nb(x)} = ${nb(x * 10)}$, puis $${nb(x * 10)} \\times ${nb(y)} = 10$.`
: `La première copie multiplie les longueurs par $${nb(x)}$, la seconde par $${nb(y)}$.\n\nAu total, elles sont multipliées par $${nb(x)} \\times ${nb(y)} = ${nb(J / 100)}$. C'est le réglage $${nb(J)}$ %.\n\nOn vérifie avec un côté de $10$ cm : il mesure $${nb(x * 10)}$ cm, puis $${nb(J / 10)}$ cm.`,
fautes: prevues(J, retour ? [[200 - a, ajoute], [Math.abs(100 - a), ajoute], [y, 'C\'est le nombre par lequel on multiplie. Il reste à l\'écrire en pourcentage.'], [a, 'Avec le même réglage, la taille continue de changer dans le même sens.'], [100, 'Le réglage $100$ % garde la taille de la copie. Or la copie n\'a pas la taille de départ.']]
: [[a + b - 100, ajoute], [a + b, ajoute], [(a + b) / 2, ajoute], [J / 100, 'C\'est le nombre par lequel on multiplie au total. Il reste à l\'écrire en pourcentage.'], [b, 'C\'est l\'effet de la seconde copie seulement. La première a déjà changé la taille.'], [a, 'C\'est l\'effet de la première copie seulement. La seconde change encore la taille.']])
});
},
() => {
const n = pick([4, 5, 8, 10]), m = { 4: rnd(5, 12), 5: rnd(2, 7, [5]), 8: pick([0.5, 1.5, 2]), 10: rnd(3, 9) / 10 }[n], H = pick((n === 8 ? [1.6, 2, 2.4] : [1.6, 1.8, 2, 2.2, 2.4]).filter((x) => x !== m)), h = +(100 * H / n).toFixed(6), M = m * n ** 3;
return exo({
title: 'La copie réduite d\'une statue', skill: 'Trouver un rapport, puis l\'appliquer à une masse',
statement: `Une statue en bronze est haute de $${nb(H)}$ m et pèse $${M}$ kg. On en fabrique une copie réduite, de même forme et dans le même bronze, haute de $${nb(h)}$ cm.\n\nCombien pèse la copie, en kg ?`, answer: txt(m),
hint1: 'Compare d\'abord les deux hauteurs, avec la même unité. Puis demande-toi quelle grandeur la masse suit.', hint2: `La hauteur passe de $${nb(100 * H)}$ cm à $${nb(h)}$ cm : elle est divisée par $${n}$. La masse, elle, suit le volume.`,
solution: `Les hauteurs : $${nb(H)}$ m $= ${nb(100 * H)}$ cm et $${nb(100 * H)} \\div ${nb(h)} = ${n}$. La copie est une réduction de rapport $\\dfrac{1}{${n}}$.\n\nLe bronze est le même : la masse suit le volume. Elle est divisée par $${n}^3 = ${nb(n ** 3)}$.\n\n$${nb(M)} \\div ${nb(n ** 3)} = ${nb(m)}$ : la copie pèse $${nb(m)}$ kg.`,
fautes: prevues(m, [
[M / n, `La copie est $${n}$ fois moins haute, mais aussi $${n}$ fois moins large et $${n}$ fois moins épaisse. Que devient son volume ?`], [M / n / n, 'Tu as utilisé la règle des aires. La masse suit le volume : combien de dimensions sont réduites ?'],
[M / 3 / n, `$${n}^3$ veut dire $${n} \\times ${n} \\times ${n}$, et non $3 \\times ${n}$.`], [n, 'C\'est le nombre par lequel la hauteur est divisée. On demande la masse de la copie.'], [M * n ** 3, 'La copie est plus petite que la statue : elle doit peser moins lourd.'], [M - n, 'Réduire, c\'est diviser toutes les longueurs par un même nombre : on ne retire rien.']
])
});
}
],
4: [
() => {
const [k, u, m, n] = pick([[1.2, 25, 1, 6], [1.25, 16, 2, 8], [1.4, 25, 1, 5], [1.5, 4, 5, 25], [2, 1, 12, 60], [3, 1, 4, 15]]), S = u * rnd(m, n), f = (x) => +x.toFixed(6), A = f((k * k - 1) * S), q = f(k * k), r = 66 / k;
return exo({
title: 'L\'allée autour du bassin', skill: 'Mettre en équation un agrandissement d\'aire',
statement: `Un bassin en forme de disque est entouré d'une allée. Le grand disque, bassin **et** allée, est un agrandissement du bassin de rapport $${nb(k)}$.${fig(`Deux disques de même centre. Le petit, bleu, est le bassin. La partie orange entre les deux cercles est l'allée, d'aire ${txt(A)} m².`, cercle(66, 66, 66, { fond: C.orange, f: 0.35, c: C.orange, w: 2 }) + cercle(66, 66, r, { fond: C.fond, f: 1, c: C.bleu, w: 2 }) + cercle(66, 66, r, { fond: C.bleu, f: 0.2, c: C.bleu, w: 2 }) + T(66, 71, r < 30 ? '?' : 'bassin', { c: C.bleu, g: 700, t: 13 }) + trait([66 + (66 + r) * 0.41, 66 - (66 + r) * 0.29], [150, 24], { w: 1.4 }) + T(154, 28, 'allée', { a: 'start', c: C.orange, g: 700 }))}L'allée a une aire de $${nb(A)}$ m². Quelle est l'aire du bassin, en m² ?`, answer: String(S),
hint1: 'Note $S$ l\'aire du bassin. Comment s\'écrit l\'aire du grand disque avec $S$ ? Et celle de l\'allée ?', hint2: `L'aire du grand disque est $${nb(k)}^2 \\times S$, soit $${nb(q)}\\,S$. L'allée est ce qui reste quand on enlève le bassin.`,
solution: `On note $S$ l'aire du bassin, en m². L'aire du grand disque est $${nb(k)}^2 \\times S$, soit $${nb(q)}\\,S$.\n\nL'aire de l'allée est la différence : $${nb(q)}\\,S - S = ${nb(f(q - 1))}\\,S$.\n\nDonc $${nb(f(q - 1))}\\,S = ${nb(A)}$, puis $S = ${nb(A)} \\div ${nb(f(q - 1))} = ${S}$. Le bassin a une aire de $${S}$ m².\n\nOn vérifie : $${nb(q)} \\times ${S} = ${nb(f(q * S))}$ et $${nb(f(q * S))} - ${S} = ${nb(A)}$.`,
fautes: prevues(S, [
[A, 'C\'est l\'aire de l\'allée. Celle du bassin est différente : par quel nombre faut-il multiplier l\'aire du bassin pour obtenir celle du grand disque ?'],
[A / k / k, 'C\'est l\'aire du **grand disque** qui vaut $k^2$ fois celle du bassin, et non l\'aire de l\'allée.'], [A / (k - 1), 'Tu as agrandi l\'aire comme une longueur. Quelle est l\'aire du grand disque, si celle du bassin est $S$ ?'],
[A / k, 'Deux choses à revoir : une aire est multipliée par $k^2$, et l\'allée n\'est qu\'une partie du grand disque.'], [S * k * k, 'C\'est l\'aire du grand disque, bassin et allée. On demande celle du bassin seul.'], [A * (k * k - 1), 'Le bassin et l\'allée sont liés par une multiplication : pour revenir au bassin, on divise.'], [A * k * k, 'L\'allée n\'est pas la figure de départ. Commence par noter $S$ l\'aire du bassin.']
])
});
},
() => {
const n = rnd(3, 6), [k, S, B] = cherche(() => [pick([[1.25, 1.5, 2], [1.2, 1.25, 1.5], [1.2, 1.25, 1.5], [1.2, 1.25]][n - 3]), pick([5, 6, 8, 10, 12]), 10 * rnd(2, 45)], ([k, S, B]) => { const x = B / S / k ** (2 * n - 2); return x > 1.05 && x < 0.95 * k * k && Math.ceil(B / S / k / k) !== n && Math.ceil(B / S) !== n && S !== n; }), q = +(k * k).toFixed(4), aire = (i) => S * k ** (2 * i), v = (x) => (Math.abs(x * 100 - Math.round(x * 100)) < 1e-6 ? `$${nb(+x.toFixed(2))}$` : `$\\approx ${nb(+x.toFixed(1))}$`), faux = Math.floor(Math.log(B / S) / Math.log(k)) + 1;
return exo({
title: 'Combien de clics sur le zoom ?', skill: 'Répéter un agrandissement et suivre une aire',
statement: `À chaque clic sur « + », un logiciel multiplie par $${nb(k)}$ les **longueurs** d'une image. Au départ, l'image occupe $${S}$ cm² sur l'écran.\n\nCombien de clics faut-il, au minimum, pour qu'elle occupe plus de $${B}$ cm² ?`, answer: String(n),
hint1: 'Les longueurs sont multipliées à chaque clic. Et l\'aire, par combien est-elle multipliée ?', hint2: `À chaque clic, l'aire est multipliée par $${nb(k)}^2 = ${nb(q)}$. Après un clic, elle est de ${v(aire(1)).replace('$\\approx ', 'environ $')} cm².`,
solution: `À chaque clic, les longueurs sont multipliées par $${nb(k)}$, donc l'aire est multipliée par $${nb(k)}^2 = ${nb(q)}$.${tableau([['Clics', 'Aire en cm²'], ...Array.from({ length: n + 1 }, (_, i) => [`$${i}$`, v(aire(i))])])}L'aire dépasse $${B}$ cm² pour la première fois après $${n}$ clics.`,
fautes: prevues(n, [
[faux, `À chaque clic, ce sont les **longueurs** qui sont multipliées par $${nb(k)}$. Par combien l'aire est-elle multipliée ?`], [n - 1, `Calcule l'aire après ce nombre de clics : dépasse-t-elle déjà $${B}$ cm² ?`], [n + 1, 'L\'image est assez grande, mais est-ce le plus petit nombre de clics qui convient ?'],
[Math.ceil(B / S / q), 'Tu as divisé les aires, comme si un seul calcul suffisait. À chaque clic, l\'aire **obtenue** est encore multipliée.'], [Math.ceil(B / S), 'C\'est environ le nombre par lequel l\'aire doit être multipliée. Combien de clics faut-il pour y arriver ?']
])
});
},
() => {
const [a, b, i, j, l] = pick([[6, 9, 4, 9, [2, 4]], [8, 12, 4, 9, [2, 5, 6]], [10, 15, 4, 9, [4, 6, 7]], [4, 10, 4, 25, [1, 2]], [6, 15, 4, 25, [2, 3]], [4, 12, 1, 9, [3, 5, 6, 7, 8]], [5, 15, 1, 9, [4, 6, 8, 9]], [12, 15, 16, 25, [1, 2]], [15, 18, 25, 36, [1, 2]], [15, 21, 25, 49, [1, 2]], [15, 12, 25, 16, [1, 2]], [15, 9, 25, 9, [2, 3]], [10, 4, 25, 4, [2]], [10, 6, 25, 9, [2]]]), m = pick(l), [S, U] = [m * i, m * j], aire = pick([1, 1, 0]), k = b / a, k2 = +(k * k).toFixed(4);
const h = 2 * S / a, e = Math.min(230 / Math.max(a, b), 150 / (h * (1 + b / a))), O = [0, 0], A = [-0.42 * a * e, -h * e], B = [0.58 * a * e, -h * e], X = [A, B].map(([x, y]) => [-x * b / a, -y * b / a]);
const figure = fig('Trapèze ABCD, avec la base [AB] en haut et la base [CD] en bas. Les diagonales [AC] et [BD] se coupent en O. Le triangle OAB est bleu, le triangle OCD est rouge.', trait(A, X[1], { c: C.gris, w: 1.6 }) + trait(B, X[0], { c: C.gris, w: 1.6 }) + polygone([O, A, B], DEPART) + polygone([O, ...X], IMAGE) + point(O)
+ etiquettes([[A, 'A', C.bleu], [B, 'B', C.bleu], [X[0], 'C', C.rouge], [X[1], 'D', C.rouge], [O, 'O', C.encre]], [[A, B], [A, X[0]], [B, X[1]], [A, X[1]], [B, X[0]], X]));
return exo({
title: 'Deux triangles dans un trapèze', skill: 'Utiliser une homothétie de rapport négatif',
statement: `$ABCD$ est un trapèze : $(AB)$ et $(CD)$ sont parallèles. Ses diagonales se coupent en $O$.${figure}On donne $AB = ${a}$ cm${aire ? `, $CD = ${b}$ cm, et l'aire du triangle $OAB$ : $${S}$ cm². Quelle est l'aire du triangle $OCD$, en cm² ?` : `. Le triangle $OAB$ a une aire de $${S}$ cm², et le triangle $OCD$ une aire de $${U}$ cm². Quelle est la longueur $CD$, en cm ?`}`, answer: String(aire ? U : b),
hint1: '$(AB)$ et $(CD)$ sont parallèles : quelle transformation de centre $O$ fait passer du triangle $OAB$ au triangle $OCD$ ?',
hint2: aire ? `Sans son signe, le rapport est $\\dfrac{CD}{AB} = \\dfrac{${b}}{${a}}$. Quelle règle suit une aire ?` : `Le quotient des aires est $\\dfrac{${U}}{${S}}$. C'est le **carré** du rapport.`,
solution: `$(AB)$ et $(CD)$ sont parallèles, et les diagonales se coupent en $O$ : c'est un papillon. Une homothétie de centre $O$ et de rapport négatif transforme $OAB$ en $OCD$.\n\n${aire ? `Sans son signe, son rapport est $\\dfrac{CD}{AB} = \\dfrac{${b}}{${a}} = ${nb(k)}$.\n\nLes aires sont multipliées par $${nb(k)}^2 = ${nb(k2)}$, et $${S} \\times ${nb(k2)} = ${U}$. Le triangle $OCD$ a une aire de $${U}$ cm².`
                : `Les aires sont multipliées par le carré du rapport : $k^2 = \\dfrac{${U}}{${S}} = ${nb(k2)}$. Comme $${nb(k)}^2 = ${nb(k2)}$, le rapport sans son signe est $${nb(k)}$.\n\nLes longueurs sont multipliées par $${nb(k)}$ : $CD = ${a} \\times ${nb(k)} = ${b}$ cm.`}`,
fautes: aire ? prevues(U, [[S * b / a, 'C\'est la règle des longueurs. Une aire est multipliée par le **carré** du rapport.'], [2 * S * b / a, CARRE], [S * a * a / b / b, 'Le rapport est à l\'envers : on part du triangle $OAB$ pour arriver à $OCD$.'], [S * a / b, 'Le rapport est à l\'envers, et une aire ne suit pas la règle des longueurs.'], [S + b - a, 'Les longueurs ne sont pas augmentées du même nombre de centimètres : elles sont multipliées.'], [b * b, 'Ce serait l\'aire d\'un carré de côté $[CD]$. Compare plutôt les deux triangles.']])
: prevues(b, [[a * U / S, 'Tu as utilisé le quotient des aires comme un rapport de longueurs. Or c\'est le **carré** du rapport.'], [a * U / S / 2, 'Tu as divisé par $2$. Il faut trouver le nombre dont le **carré** est le quotient des aires.'], [a * a / b, 'Le rapport est à l\'envers : on part du triangle $OAB$ pour arriver à $OCD$.'], [b / a, 'C\'est le rapport sans son signe. Il reste à l\'appliquer à $AB$.'], [U / S, 'C\'est le quotient des aires, donc le carré du rapport. Il reste deux étapes.']])
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["G3"] = "44c351";
