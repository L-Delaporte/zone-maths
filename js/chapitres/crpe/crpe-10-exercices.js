// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/generators6e.js, js/crpeGenerators.js, js/complementsCrpe.js, js/complementsCrpeB.js : ne pas modifier.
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
generateG4(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const f = (x, d = 6) => this._h3b_f(x, d);
const H2F = "Rappel : aire d'une sphère de rayon $R$ : $\\mathcal{A} = 4\\pi R^2$ ; volume d'une boule de rayon $R$ : $\\mathcal{V} = \\frac{4}{3}\\pi R^3$.";
const H2S = "Rappel : quand un plan coupe une sphère de centre $O$ et de rayon $R$, à la distance $OH$ du centre, la section est un cercle de centre $H$ ; pour tout point $M$ de ce cercle, le triangle $OHM$ est rectangle en $H$.";
const H2G = "Rappel : la latitude se mesure de 0° à 90° vers le Nord ou le Sud à partir de l'équateur ; la longitude de 0° à 180° vers l'Est ou l'Ouest à partir du méridien de Greenwich. On écrit (latitude ; longitude).";
const geo = (la, lo) => `(${Math.abs(la)}° ${la >= 0 ? 'N' : 'S'} ; ${Math.abs(lo)}° ${lo >= 0 ? 'E' : 'O'})`;
const aireSph = () => {
const D = Math.random() < 0.4; const R = this.randInt(3, 15); const n = 4 * R * R;
return this._h3b_mk({
title: "Aire d'une sphère (valeur exacte)",
statement: `Une sphère a ${D ? `un diamètre de $${2 * R}\\text{ cm}$` : `un rayon de $${R}\\text{ cm}$`}. On rappelle que l'aire d'une sphère de rayon $R$ est $4\\pi R^2$.\n**Son aire s'écrit $n\\pi\\text{ cm}^2$. Donner le nombre $n$.**`,
answer: String(n),
hint1: D ? "La formule utilise le rayon : commence par le déduire du diamètre." : "Remplace $R$ par sa valeur dans la formule ; ne remplace pas $\\pi$ par une valeur approchée.",
hint2: `Ici $R = ${R}$ : calcule $R^2$, puis multiplie par $4$ ; garde $\\pi$ sans le remplacer.`,
solution: `${D ? `Le rayon est la moitié du diamètre : $R = ${R}\\text{ cm}$.\n` : ''}$$\\mathcal{A} = 4\\pi R^2 = 4 \\times \\pi \\times ${R}^2 = ${n}\\pi$$\nL'aire vaut $${n}\\pi\\text{ cm}^2$, donc $n = ${n}$.`,
_v: { k: 'G4.aireSph', R }
});
};
const volBoule = (hard) => () => {
const R = hard ? this.randChoice([2, 4, 5, 7, 8, 10, 11, 13, 14, 16, 17, 19, 20, 22]) : this.randChoice([6, 9, 12, 15, 18, 21, 24, 30]);
const D = Math.random() < (hard ? 0.6 : 0.4);
const num = 4 * R ** 3; const ans = this.fracAnswer(num, 3);
return this._h3b_mk({
title: hard ? "Volume d'une boule (valeur exacte fractionnaire)" : "Volume d'une boule (valeur exacte)",
statement: `Une boule a ${D ? `un diamètre de $${2 * R}\\text{ cm}$` : `un rayon de $${R}\\text{ cm}$`}.\n**Son volume s'écrit $n\\pi\\text{ cm}^3$. Donner le nombre $n$${hard ? ' (sous forme de fraction irréductible si nécessaire)' : ''}.**`,
answer: ans,
hint1: `${D ? 'Calcule d\'abord le rayon. ' : ''}Calcule le cube du rayon, puis multiplie par $\\frac{4}{3}$ ; garde $\\pi$ tel quel.`,
hint2: H2F.split(' ; ')[1].replace(/^v/, 'Rappel : v'),
solution: `${D ? `Le rayon vaut $R = ${R}\\text{ cm}$.\n` : ''}$$\\mathcal{V} = \\frac{4}{3}\\pi R^3 = \\frac{4}{3} \\times \\pi \\times ${R}^3 = \\frac{4 \\times ${R ** 3}}{3}\\pi = ${num % 3 === 0 ? num / 3 : `\\frac{${num}}{3}`}\\pi$$\nDonc $n = ${num % 3 === 0 ? num / 3 : `\\frac{${num}}{3}`}$.`,
_v: { k: 'G4.volBoule', R }
});
};
const vocab = () => {
const d = f(this.randChoice([2, 3, 4, 5, 6, 7, 8, 10, 12, 1.5, 2.5])); const O = this.randChoice(['O', 'A', 'I', 'K']);
const items = {
sphObj: [`${this.randChoice(["L'enveloppe d'une balle de ping-pong", "La surface d'un ballon de baudruche gonflé", "La paroi d'une bulle de savon", 'La surface de la Terre (modélisée)'])} (on ne s'intéresse qu'à la surface) correspond à`, 'une sphère'],
bouleObj: [`${this.randChoice(['Une bille en acier, pleine,', 'Un boulet de canon, plein,', 'Un grêlon bien rond', 'Une orange (avec sa pulpe)'])} correspond à`, 'une boule'],
secS: ["La section d'une sphère par un plan qui la coupe (sans lui être tangent) est", 'un cercle'],
secB: ["La section d'une boule par un plan qui la coupe (sans lui être tangent) est", 'un disque'],
espEx: [`L'ensemble des points de l'espace situés à exactement $${d}\\text{ cm}$ d'un point $${O}$ est`, 'une sphère'],
espLe: [`L'ensemble des points de l'espace situés à $${d}\\text{ cm}$ ou moins d'un point $${O}$ est`, 'une boule'],
planEx: [`Dans un plan, l'ensemble des points situés à exactement $${d}\\text{ cm}$ d'un point $${O}$ est`, 'un cercle'],
planLe: [`Dans un plan, l'ensemble des points situés à $${d}\\text{ cm}$ ou moins d'un point $${O}$ est`, 'un disque']
};
const i = this.randChoice(Object.keys(items)); const [st, good] = items[i];
return this._h3b_mk({
title: 'Sphère ou boule ? Cercle ou disque ?', type: 'mcq',
statement: `**Compléter :** ${st} …`,
options: [good, ...['une sphère', 'une boule', 'un cercle', 'un disque'].filter(o => o !== good)],
hint1: "Demande-toi s'il s'agit d'un objet de l'espace ou d'une figure plane, puis s'il est « creux » (une surface ou une ligne) ou « plein ».",
hint2: "Rappel : la sphère (surface) et la boule (solide plein) sont dans l'espace ; le cercle (ligne) et le disque (surface pleine) sont dans un plan. Un plan coupe une sphère selon un cercle et une boule selon un disque.",
solution: `${st} **${good}**.\nSphère = surface « creuse » de l'espace ; boule = solide plein ; cercle = ligne d'un plan ; disque = surface plane pleine délimitée par un cercle.`,
_v: { k: 'G4.vocab', i }
});
};
const lireGeo = () => {
let la, lo; do { la = this.randChoice([-60, -30, 30, 60]); lo = this.randChoice([-150, -120, -90, -60, -30, 30, 60, 90, 120, 150]); } while (Math.abs(la) === Math.abs(lo));
const good = geo(la, lo);
const opts = [good, geo(-la, lo), geo(la, -lo), `(${Math.abs(lo)}° ${la >= 0 ? 'N' : 'S'} ; ${Math.abs(la)}° ${lo >= 0 ? 'E' : 'O'})`];
return this._h3b_mk({
title: 'Lire la latitude et la longitude', type: 'mcq',
statement: `${this._h3b_figPlani(la, lo)}Sur ce planisphère, les parallèles et les méridiens sont tracés tous les 30°.\n**Quelles sont les coordonnées géographiques du point $M$ ?**`,
options: opts,
hint1: "Repère d'abord la position de $M$ par rapport à l'équateur (Nord ou Sud ?), puis par rapport au méridien de Greenwich (Est ou Ouest ?).",
hint2: H2G,
solution: `$M$ est ${la > 0 ? 'au-dessus' : 'au-dessous'} de l'équateur, sur le parallèle ${Math.abs(la)}° ${la > 0 ? 'Nord' : 'Sud'} : sa latitude est ${Math.abs(la)}° ${la > 0 ? 'N' : 'S'}.\n$M$ est ${lo > 0 ? 'à droite (Est)' : 'à gauche (Ouest)'} du méridien de Greenwich, sur le méridien ${Math.abs(lo)}° : sa longitude est ${Math.abs(lo)}° ${lo > 0 ? 'E' : 'O'}.\nCoordonnées : ${good}.`,
_v: { k: 'G4.lireGeo', la, lo }
});
};
const arrondi = () => {
const mode = this.randChoice(['aire', 'vol']), A = mode === 'aire';
const [nom, lo, hi] = Math.random() < 0.5 ? [A ? 'Une sphère' : 'Une boule', 3, 24] : this.randChoice(A ? [['Un ballon', 18, 25], ['Un globe terrestre', 20, 40], ['Une bulle de savon', 3, 10]] : [['Une orange bien ronde', 6, 10], ['Une boule de pétanque', 7, 8], ['Une balle de tennis', 6.5, 6.8], ['Une pastèque bien ronde', 18, 26]]);
const D = lo % 1 || hi - lo < 2 ? this.randInt(lo * 10, hi * 10) / 10 : this.randInt(lo, hi), R = D / 2, donneD = !/^Une (?:sphère|boule)$/.test(nom) || Math.random() < 0.4;
const v = A ? 4 * Math.PI * R * R : 4 / 3 * Math.PI * R ** 3;
if (this._h3b_edge(v, 0) || R === 2 || R === 3) return arrondi();
return this._h3b_mk({
title: A ? "Aire d'une sphère (valeur arrondie)" : "Volume d'une boule (valeur arrondie)",
statement: `${nom} a un ${donneD ? `diamètre de $${f(D)}` : `rayon de $${f(R)}`}\\text{ cm}$.${A ? " On rappelle que l'aire d'une sphère de rayon $R$ est $4\\pi R^2$." : ''}\n**Calculer ${A ? 'son aire, en $\\text{cm}^2$' : 'son volume, en $\\text{cm}^3$'}, arrondi${A ? 'e' : ''} à l'unité.**`,
answer: String(Math.round(v)),
hint1: `${donneD ? 'La formule utilise le rayon : commence par le trouver. ' : ''}${A ? "Applique la formule de l'aire avec le carré du rayon" : 'Applique la formule du volume avec le cube du rayon'}, puis utilise la touche $\\pi$ de la calculatrice.`,
hint2: A ? `Ici $\\mathcal{A} = 4 \\times \\pi \\times ${f(R)}^2$ : tape ce calcul à la calculatrice, puis arrondis.` : H2F.split(' ; ')[1].replace(/^v/, 'Rappel : v'),
solution: `${donneD ? `Le rayon est la moitié du diamètre : $R = ${f(R)}\\text{ cm}$.\n` : ''}${A ? `$$\\mathcal{A} = 4\\pi R^2 = 4 \\times \\pi \\times ${f(R)}^2 = ${f(4 * R * R)}\\pi \\approx ${Math.round(v)}$$\nL'aire est d'environ $${Math.round(v)}\\text{ cm}^2$.` : `$$\\mathcal{V} = \\frac{4}{3}\\pi R^3 = \\frac{4}{3} \\times \\pi \\times ${f(R)}^3 \\approx ${Math.round(v)}$$\nLe volume est d'environ $${Math.round(v)}\\text{ cm}^3$.`}`,
_v: { k: 'G4.arrondi', mode, R }
});
};
const sectionR = () => {
const [x, y, R] = this.randChoice(this._h3b_triples(41, false)), [d, r] = Math.random() < 0.5 ? [x, y] : [y, x], eau = R >= 10 && R <= 26 && Math.random() < 0.5;
return this._h3b_mk({
title: "Section d'une sphère : rayon du cercle",
statement: `${this._h3b_figSphere({ OM: `R = ${R} cm`, OH: `${d} cm`, HM: '? cm' })}${eau ? `Un aquarium a la forme d'une sphère de centre $O$ et de rayon $${R}\\text{ cm}$. La surface de l'eau est à $${d}\\text{ cm}$ au-dessus du centre : $OH = ${d}\\text{ cm}$. Le bord de l'eau est un cercle de centre $H$ ; $M$ est un point de ce cercle.\n**Calculer le rayon $HM$ de ce cercle, en cm.**` : `Une sphère de centre $O$ et de rayon $${R}\\text{ cm}$ est coupée par un plan situé à $${d}\\text{ cm}$ du centre : $OH = ${d}\\text{ cm}$. La section est un cercle de centre $H$ ; $M$ est un point de ce cercle.\n**Calculer le rayon $HM$ du cercle de section, en cm.**`}`,
answer: String(r),
hint1: "Le triangle $OHM$ est rectangle en $H$ ; son hypoténuse est un rayon de la sphère.",
hint2: H2S,
solution: `Le triangle $OHM$ est rectangle en $H$ et $OM = ${R}\\text{ cm}$ (rayon de la sphère). D'après le théorème de Pythagore :\n$$HM^2 = OM^2 - OH^2 = ${R}^2 - ${d}^2 = ${R * R} - ${d * d} = ${r * r}$$\n$$HM = \\sqrt{${r * r}} = ${r}$$\n${eau ? 'Le bord de l\'eau est un cercle de rayon' : 'Le cercle de section a un rayon de'} $${r}\\text{ cm}$.`,
_v: { k: 'G4.sectionR', R, d }
});
};
const latDiff = () => {
const l1 = this.randInt(5, 70); const south = Math.random() < 0.6; const l2 = south ? -this.randInt(5, 54) : this.randInt(5, 70, [l1]);
const lo = this.randInt(1, 170) * (Math.random() < 0.5 ? 1 : -1);
const dlt = Math.abs(l1 - l2);
if ([90, 100, 180].includes(dlt)) return latDiff();
const lof = `${Math.abs(lo)}° ${lo > 0 ? 'E' : 'O'}`;
return this._h3b_mk({
title: 'Repérage terrestre : écart de latitude',
statement: `Deux villes sont situées sur le même méridien : $A$ a pour coordonnées (${l1}° N ; ${lof}) et $B$ a pour coordonnées (${Math.abs(l2)}° ${l2 > 0 ? 'N' : 'S'} ; ${lof}).\n**Quel est l'écart de latitude entre ces deux villes, en degrés ?**`,
answer: String(dlt),
hint1: south ? "Les deux villes sont de part et d'autre de l'équateur : les deux angles s'ajoutent." : "Les deux villes sont dans le même hémisphère : on calcule la différence des latitudes.",
hint2: H2G,
solution: south ? `$A$ est à ${l1}° au nord de l'équateur et $B$ à ${-l2}° au sud : l'écart est $${l1} + ${-l2} = ${dlt}$ degrés.` : `$A$ et $B$ sont toutes deux dans l'hémisphère Nord : l'écart est $${Math.max(l1, l2)} - ${Math.min(l1, l2)} = ${dlt}$ degrés.`,
_v: { k: 'G4.latDiff', l1, l2 }
});
};
const sectionAire = () => {
const tr = this.randChoice(this._h3b_triples(41, false)), sw = Math.random() < 0.5;
const d = sw ? tr[0] : tr[1], r = sw ? tr[1] : tr[0], R = tr[2];
return this._h3b_mk({
title: "Section d'une boule : aire du disque",
statement: `${this._h3b_figSphere({ OM: `${R} cm`, OH: `${d} cm` })}Une boule de centre $O$ et de rayon $${R}\\text{ cm}$ est coupée par un plan situé à $${d}\\text{ cm}$ du centre. La section est un disque de centre $H$ ($OH = ${d}\\text{ cm}$).\n**L'aire de cette section s'écrit $n\\pi\\text{ cm}^2$ : donner $n$.**`,
answer: String(r * r),
hint1: "Il faut le rayon $HM$ du disque (triangle $OHM$ rectangle en $H$) ; l'aire d'un disque s'exprime avec le carré de son rayon.",
hint2: H2S + " Aire d'un disque de rayon $r$ : $\\pi r^2$.",
solution: `Étape 1 : $OHM$ est rectangle en $H$ ; d'après le théorème de Pythagore, $HM^2 = OM^2 - OH^2 = ${R}^2 - ${d}^2 = ${R * R} - ${d * d} = ${r * r}$.\nÉtape 2 : aire du disque $= \\pi \\times HM^2 = ${r * r}\\pi$.\nDonc $n = ${r * r}$.`,
_v: { k: 'G4.sectionAire', R, d }
});
};
const sectionDist = () => {
const tr = this.randChoice(this._h3b_triples(41, false)), sw = Math.random() < 0.5;
const d = sw ? tr[0] : tr[1], r = sw ? tr[1] : tr[0], R = tr[2];
return this._h3b_mk({
title: "Section d'une sphère : distance du plan au centre",
statement: `${this._h3b_figSphere({ OM: `${R} cm`, HM: `${r} cm`, OH: '? cm' })}Une sphère de centre $O$ et de rayon $${R}\\text{ cm}$ est coupée par un plan selon un cercle de centre $H$ et de rayon $${r}\\text{ cm}$ ($M$ est un point de ce cercle).\n**À quelle distance $OH$ du centre se trouve le plan, en cm ?**`,
answer: String(d),
hint1: "Dans le triangle $OHM$ rectangle en $H$, tu connais l'hypoténuse et un côté de l'angle droit.",
hint2: H2S,
solution: `Le triangle $OHM$ est rectangle en $H$ avec $OM = ${R}$ et $HM = ${r}$. D'après le théorème de Pythagore :\n$$OH^2 = OM^2 - HM^2 = ${R}^2 - ${r}^2 = ${R * R} - ${r * r} = ${d * d}$$\nDonc $OH = ${d}\\text{ cm}$.`,
_v: { k: 'G4.sectionDist', R, r }
});
};
const litres = () => {
const D = this.randChoice([20, 24, 30, 36, 40, 50, 60]); const R = D / 2;
const Vc = 4 / 3 * Math.PI * R ** 3; const L = Vc / 1000;
if (this._h3b_edge(L, 1)) return litres();
const obj = this.randChoice(['un aquarium sphérique', 'une boule à neige géante', 'un ballon de baudruche gonflé']);
return this._h3b_mk({
title: 'Volume d\'une boule en litres',
statement: `On modélise ${obj} par une boule de diamètre $${D}\\text{ cm}$.\n**Quel est son volume, en litres, arrondi au dixième ?** (rappel : $1\\text{ L} = 1\\text{ dm}^3 = 1\\,000\\text{ cm}^3$)`,
answer: this._h3b_num(L, 1),
hint1: "Commence par le rayon, calcule le volume en $\\text{cm}^3$, puis convertis en litres.",
hint2: H2F.split(' ; ')[1].replace(/^v/, 'Rappel : v'),
solution: `Étape 1 : rayon $R = ${R}\\text{ cm}$.\nÉtape 2 : $\\mathcal{V} = \\frac{4}{3} \\times \\pi \\times ${R}^3 \\approx ${f(+Vc.toFixed(1))}\\text{ cm}^3$.\nÉtape 3 : on divise par $1\\,000$ : $\\mathcal{V} \\approx ${f(+L.toFixed(1))}\\text{ L}$.`,
_v: { k: 'G4.litres', D }
});
};
const ratioR = () => {
const [R1, R2] = this.randChoice([[2, 6], [3, 9], [4, 6], [6, 9], [5, 10], [10, 5], [8, 4], [6, 3], [4, 10], [10, 4], [8, 12], [4, 2], [2, 8], [5, 15], [10, 25]]);
const k = R2 / R1; const what = this.randChoice(['aire', 'vol']);
const m = what === 'aire' ? k * k : k ** 3;
const entier = Number.isInteger(+m.toFixed(6));
return this._h3b_mk({
title: 'Effet du rayon sur l\'aire ou le volume',
statement: `Le rayon d'une ${what === 'aire' ? 'sphère' : 'boule'} passe de $${R1}\\text{ cm}$ à $${R2}\\text{ cm}$.${what === 'aire' ? " On rappelle que l'aire d'une sphère de rayon $R$ est $4\\pi R^2$." : ''}\n**Par quel nombre ${what === 'aire' ? 'son aire est-elle multipliée' : 'son volume est-il multiplié'} ?**${entier ? '' : ' (réponse sous forme décimale)'}`,
answer: this._h3b_num(m, 6),
hint1: `Cherche d'abord le nombre $k$ par lequel le rayon est multiplié (nouveau rayon divisé par ancien rayon). Dans la formule ${what === 'aire' ? "de l'aire, le rayon apparaît au carré" : 'du volume, le rayon apparaît au cube'}.`,
hint2: "Rappel : quand les longueurs sont multipliées par $k$, les aires sont multipliées par $k^2$ et les volumes par $k^3$.",
solution: `Le rayon est multiplié par $k = \\frac{${R2}}{${R1}} = ${f(k)}$ ; ${what === 'aire' ? `l'aire $4\\pi R^2$ est multipliée par $${f(k)}^2 = ${f(m)}$` : `le volume $\\frac{4}{3}\\pi R^3$ est multiplié par $${f(k)}^3 = ${f(m)}$`}.`,
_v: { k: 'G4.ratioR', kk: k, what }
});
};
const antipode = () => {
const la = this.randChoice([10, 20, 30, 40, 45, 50, 60]) * (Math.random() < 0.5 ? 1 : -1);
const lo = this.randChoice([10, 20, 30, 40, 50, 60, 70, 100, 120, 135, 150]) * (Math.random() < 0.5 ? 1 : -1);
const alo = (180 - Math.abs(lo)) * (lo > 0 ? -1 : 1);
const good = geo(-la, alo);
const opts = [good, geo(-la, lo), geo(la, alo), geo(-la, -lo)];
return this._h3b_mk({
title: 'Défi : le point diamétralement opposé', type: 'mcq',
statement: `Le point $P$ de la surface terrestre a pour coordonnées ${geo(la, lo)}. On perce la Terre en ligne droite en passant par son centre $O$ : on ressort au point $Q$ diamétralement opposé à $P$.\n**Quelles sont les coordonnées de $Q$ ?**`,
options: opts,
hint1: "Le centre $O$ est le milieu de $[PQ]$ : $Q$ est dans l'autre hémisphère (latitude) et sur le demi-méridien « en face » (les deux longitudes totalisent un demi-tour).",
hint2: H2G,
solution: `Par la symétrie de centre $O$ : la latitude garde la même mesure mais change d'hémisphère : ${Math.abs(la)}° ${la > 0 ? 'S' : 'N'}.\nLe méridien de $Q$ est le prolongement de celui de $P$ de l'autre côté de l'axe des pôles : $180 - ${Math.abs(lo)} = ${180 - Math.abs(lo)}$, côté ${lo > 0 ? 'Ouest' : 'Est'}.\nDonc $Q$ ${good}.`,
_v: { k: 'G4.antipode', la, lo }
});
};
const composite = () => {
const R = this.randChoice([6, 9, 12]); const h = this.randChoice([5, 8, 10, 12, 15, 20]);
const n = R * R * h + 2 * R ** 3 / 3;
return this._h3b_mk({
title: 'Problème type brevet : volume d\'un solide composé',
statement: `Un silo à grain est formé d'un cylindre de rayon $${R}\\text{ m}$ et de hauteur $${h}\\text{ m}$, surmonté d'une demi-boule de même rayon.\n**Son volume total s'écrit $n\\pi\\text{ m}^3$ : donner $n$.**`,
answer: String(n),
hint1: "Additionne le volume du cylindre et le volume de la demi-boule (la moitié du volume de la boule entière), en gardant $\\pi$ en facteur.",
hint2: "Rappels : volume d'un cylindre $\\pi R^2 h$ ; " + H2F.split(' ; ')[1],
solution: `Étape 1 : cylindre : $\\pi \\times ${R}^2 \\times ${h} = ${R * R * h}\\pi$.\nÉtape 2 : demi-boule : $\\frac{1}{2} \\times \\frac{4}{3} \\times \\pi \\times ${R}^3 = ${2 * R ** 3 / 3}\\pi$.\nÉtape 3 : total : $${R * R * h}\\pi + ${2 * R ** 3 / 3}\\pi = ${n}\\pi$.\nDonc $n = ${n}$.`,
_v: { k: 'G4.composite', R, h }
});
};
const meridien = () => {
const back = Math.random() < 0.4, lat = Math.random() < 0.5, mil = (x) => this.formatThousands(x);
const d9 = lat ? 9 * this.randInt(1, back ? 7 : 12, [5]) : 4.5 * this.randInt(2, 28, [10]), dist = 1000 * d9 / 9, TERRE = "On modélise la Terre par une boule ; un méridien complet (grand cercle passant par les pôles) mesure $40\\,000\\text{ km}$.";
if (back) {
const F = this._h3b_fautes(d9, [[d9 / 2, 'As-tu compté $180$ degrés pour un tour complet ? Relis à quel angle correspondent les $40\\,000$ km.'], [40000 / dist, 'C\'est le nombre de fois que la distance tient dans un tour. Il reste à trouver l\'angle.'], [dist / 40000, 'C\'est la fraction du tour. Il reste à trouver l\'angle qui lui correspond.'], [d9 < 90 ? 90 - d9 : -1, 'As-tu compté l\'angle à partir du pôle ? Il se mesure ici entre les deux villes, au centre de la Terre.'], [+(dist / 111).toFixed(2), 'As-tu pris une valeur arrondie pour un degré ? Calcule avec la fraction de tour, sans arrondir.']]);
return this._h3b_mk({
title: "Problème type brevet : écart de latitude d'après une distance",
statement: lat ? `${TERRE} Une ville $A$ est sur l'équateur. Une ville $B$ est sur le même méridien, $${mil(dist)}\\text{ km}$ plus au ${this.randChoice(['nord', 'sud'])}.\n**Quelle est la latitude de $B$, en degrés ?** *(Donner seulement le nombre.)*`
: `${TERRE} Deux villes du même méridien sont distantes de $${mil(dist)}\\text{ km}$ le long de ce méridien.\n**Quel est leur écart de latitude, en degrés ?**`,
answer: String(d9), fautes: F,
hint1: `${lat ? 'La latitude se compte à partir de l\'équateur. ' : ''}La longueur d'un arc de cercle est proportionnelle à l'angle au centre : un tour complet correspond à $360^\\circ$.`,
hint2: `Quelle fraction des $40\\,000\\text{ km}$ la distance de $${mil(dist)}\\text{ km}$ représente-t-elle ? Prends la même fraction de $360^\\circ$.`,
solution: `Proportionnalité : $40\\,000\\text{ km} \\leftrightarrow 360^\\circ$. L'arc de $${mil(dist)}$ km correspond à $\\frac{${mil(dist)} \\times 360}{40\\,000} = ${f(d9)}$ degrés.${lat ? `\nL'équateur a pour latitude $0^\\circ$ : la latitude de $B$ est donc de $${f(d9)}$ degrés.` : ''}`,
_v: { k: 'G4.meridien', d9, back }
});
}
let l1 = 0, l2 = 0;
if (lat) do { l1 = this.randInt(5, 68); l2 = Math.random() < 0.5 ? l1 - d9 : d9 - l1; } while (l2 < 5 || l2 > 68 || l2 === l1);
const meme = l1 - l2 === d9, [n1, n2] = Math.random() < 0.5 ? [l1, l2] : [l2, l1], h1 = this.randChoice(['N', 'S']), h2 = meme ? h1 : h1 === 'N' ? 'S' : 'N';
return this._h3b_mk({
title: 'Problème type brevet : distance le long d\'un méridien',
statement: `${TERRE} Deux villes sont situées sur le même méridien, ${lat ? `aux latitudes ${n1}° ${h1} et ${n2}° ${h2}` : `avec un écart de latitude de $${f(d9)}^\\circ$`}.\n**Quelle distance, en km, les sépare le long de ce méridien ?**`,
answer: String(dist),
fautes: this._h3b_fautes(dist, [...(lat ? [[Math.round(1000 * (meme ? l1 + l2 : Math.abs(l1 - l2)) / 9), 'Vérifie l\'écart de latitude : les deux villes sont-elles du même côté de l\'équateur ?'], [+(1000 * (meme ? l1 + l2 : Math.abs(l1 - l2)) / 9).toFixed(1), 'Vérifie l\'écart de latitude : les deux villes sont-elles du même côté de l\'équateur ?'], [d9, 'C\'est un angle, en degrés. Quelle distance représente-t-il sur le méridien ?']] : []), [2 * dist, 'As-tu compté $180$ degrés pour un tour complet ? Relis à quel angle correspondent les $40\\,000$ km.'], [111 * d9, 'As-tu pris une valeur arrondie pour un degré ? Calcule avec la fraction de tour, sans arrondir.'], [40000 * d9, 'Le résultat dépasse le tour de la Terre. Quelle fraction du tour l\'angle représente-t-il ?'], [Math.round(40000 / d9), 'As-tu divisé par l\'angle ? Plus l\'angle est grand, plus la distance est grande.']]),
hint1: `${lat ? 'Cherche d\'abord l\'écart de latitude, en degrés. ' : ''}La longueur d'un arc de cercle est proportionnelle à l'angle au centre : un tour complet correspond à $360^\\circ$.`,
hint2: lat ? `La latitude se compte à partir de l'équateur. Fais un schéma : faut-il ajouter ou soustraire les deux angles ? Prends ensuite la même fraction de $40\\,000\\text{ km}$ que de $360^\\circ$.` : `Quelle fraction d'un tour complet un angle de $${f(d9)}^\\circ$ représente-t-il ? Prends la même fraction de $40\\,000\\text{ km}$.`,
solution: `${lat ? `Les deux villes sont ${meme ? `du même côté de l'équateur : l'écart est $${l1} - ${l2} = ${d9}$` : `de part et d'autre de l'équateur : l'écart est $${n1} + ${n2} = ${d9}$`} degrés.\n` : ''}Proportionnalité : $360^\\circ \\leftrightarrow 40\\,000\\text{ km}$. Distance $= \\frac{${f(d9)}}{360} \\times 40\\,000 = ${mil(dist)}$ km.`,
_v: { k: 'G4.meridien', d9, back }
});
};
const tube = () => {
const [sorte, DD, NN] = this.randChoice([['balles de tennis', [6.5, 6.6, 6.7], [3, 4]], ['balles de ping-pong', [4], [3, 5, 6]], ['balles de golf', [4.3], [2, 3, 4]], ['balles de squash', [4], [2, 4]], ['balles de jonglage', [6, 6.5, 7, 7.5], [3, 4, 5]], ['balles en mousse', [5, 7, 8, 9], [2, 3, 4]], ['balles rebondissantes', [2.5, 3, 3.5, 4.5], [4, 5, 6]]]);
const n = this.randChoice(NN), D = this.randChoice(DD), R = D / 2;
const Vcyl = Math.PI * R * R * n * D, Vb = n * 4 / 3 * Math.PI * R ** 3; const air = Vcyl - Vb;
if (this._h3b_edge(air, 0)) return tube();
return this._h3b_mk({
title: 'Problème type brevet : balles dans un tube',
statement: `Un tube cylindrique contient exactement ${n} ${sorte} de diamètre $${f(D)}\\text{ cm}$ empilées : le diamètre intérieur du tube est égal à celui des balles et sa hauteur vaut ${n} diamètres.\n**Quel est le volume d'air restant dans le tube, en $\\text{cm}^3$, arrondi à l'unité ?**`,
answer: String(Math.round(air)),
hint1: "Calcule le volume intérieur du tube (rayon et hauteur à déduire du diamètre des balles), puis soustrais le volume total des balles.",
hint2: "Rappels : volume d'un cylindre $\\pi R^2 h$ ; " + H2F.split(' ; ')[1],
solution: `Étape 1 : rayon $R = ${f(R)}\\text{ cm}$, hauteur du tube $h = ${n} \\times ${f(D)} = ${f(n * D)}\\text{ cm}$ ; $\\mathcal{V}_{\\text{tube}} = \\pi \\times ${f(R)}^2 \\times ${f(n * D)} \\approx ${f(+Vcyl.toFixed(2))}\\text{ cm}^3$.\nÉtape 2 : $\\mathcal{V}_{\\text{balles}} = ${n} \\times \\frac{4}{3} \\times \\pi \\times ${f(R)}^3 \\approx ${f(+Vb.toFixed(2))}\\text{ cm}^3$.\nÉtape 3 : air $\\approx ${f(+Vcyl.toFixed(2))} - ${f(+Vb.toFixed(2))} \\approx ${Math.round(air)}\\text{ cm}^3$.`,
_v: { k: 'G4.tube', n, D }
});
};
const dome = () => {
const R = this.randChoice([3, 4, 5, 6, 8]); const c = this.randChoice([10, 12, 15, 20, 25]);
const S = 2 * Math.PI * R * R; const pots = Math.ceil(S / c);
if (Math.abs(S / c - Math.round(S / c)) < 0.02) return dome();
return this._h3b_mk({
title: "Problème type brevet : peindre un dôme",
statement: `Le toit d'un observatoire est une demi-sphère de rayon $${R}\\text{ m}$. On veut peindre sa surface extérieure. Un pot de peinture permet de couvrir $${c}\\text{ m}^2$. On rappelle que l'aire d'une sphère de rayon $R$ est $4\\pi R^2$.\n**Combien de pots faut-il acheter au minimum ?**`,
answer: String(pots),
hint1: "La surface à peindre est la moitié de l'aire d'une sphère ; divise-la par la surface couverte par un pot, puis réfléchis à l'arrondi (on ne peut acheter que des pots entiers).",
hint2: `La surface à peindre vaut $\\frac{1}{2} \\times 4\\pi \\times ${R}^2$, soit $2\\pi \\times ${R}^2$.`,
solution: `Étape 1 : surface $= \\frac{1}{2} \\times 4\\pi R^2 = 2 \\times \\pi \\times ${R}^2 \\approx ${f(+S.toFixed(2))}\\text{ m}^2$.\nÉtape 2 : $\\frac{${f(+S.toFixed(2))}}{${c}} \\approx ${f(+(S / c).toFixed(2))}$.\nÉtape 3 : il faut un nombre entier de pots, arrondi à l'unité **supérieure** : ${pots} pots.`,
_v: { k: 'G4.dome', R, c }
});
};
const parallele = () => {
const la = this.randChoice([15, 20, 25, 30, 35, 40, 50, 55, 60, 65, 70, 75]), ns = this.randChoice(['N', 'S']); const R = 6400;
const L = 2 * Math.PI * R * Math.cos(la * Math.PI / 180);
if (this._h3b_edge(L / 100, 0)) return parallele();
const Lr = Math.round(L / 100) * 100;
return this._h3b_mk({
title: 'Défi : longueur d\'un parallèle terrestre',
statement: `On modélise la Terre par une sphère de centre $O$ et de rayon $6\\,400\\text{ km}$. Le parallèle de latitude ${la}° ${ns} est un cercle dont le centre est sur l'axe des pôles ; son rayon $r$ vérifie $r = 6\\,400 \\times \\cos(${la}^\\circ)$ (triangle rectangle formé par le centre de la Terre, le centre du parallèle et un point du parallèle).\n**Calculer la longueur de ce parallèle, en km, arrondie à la centaine.**`,
answer: String(Lr),
hint1: "Calcule d'abord le rayon $r$ du parallèle à la calculatrice (mode degrés), puis le périmètre de ce cercle.",
hint2: "Rappel : la longueur d'un cercle de rayon $r$ est $2\\pi r$. Garde toutes les décimales de $r$ à la calculatrice : on arrondit seulement à la fin.",
solution: `Étape 1 : $r = 6\\,400 \\times \\cos(${la}^\\circ) \\approx ${f(+(R * Math.cos(la * Math.PI / 180)).toFixed(1))}\\text{ km}$.\nÉtape 2 : longueur $= 2\\pi r \\approx ${this.formatThousands(Math.round(L))}\\text{ km}$.\nArrondi à la centaine : $${this.formatThousands(Lr)}\\text{ km}$.`,
_v: { k: 'G4.parallele', la }
});
};
const fam = {
1: [aireSph, volBoule(false), vocab, lireGeo],
2: [volBoule(true), arrondi, sectionR, latDiff, lireGeo],
3: [sectionAire, sectionDist, litres, ratioR, antipode],
4: [composite, meridien, tube, dome, parallele]
};
const q = this._h3b_pick(fam[t]);
q.chapterId = 'G4'; q.tier = t;
return q;
},
generateG5(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const f = (x, d = 6) => this._h3b_f(x, d);
const H2V = "Rappels : volume d'un prisme droit ou d'un cylindre = aire de la base × hauteur ; volume d'une pyramide ou d'un cône = $\\frac{1}{3}$ × aire de la base × hauteur.";
const H2S = "Rappel : la section d'une pyramide ou d'un cône par un plan parallèle à la base est une réduction de la base, de rapport $k = \\frac{\\text{distance du sommet au plan}}{\\text{hauteur}}$ ; les longueurs sont multipliées par $k$, les aires par $k^2$, les volumes par $k^3$.";
const H2R = "Rappel : dans le repère $(A ; x, y, z)$ d'un pavé droit, chaque sommet est repéré par trois nombres $(x ; y ; z)$ : abscisse le long de $[AB]$, ordonnée le long de $[AD]$, altitude le long de $[AE]$.";
const natSection = () => {
const items = [
['un pavé droit', 'parallèle à une face', 'Un rectangle', ['Un triangle', 'Un disque', 'Un trapèze']],
['un cube', 'parallèle à une face', 'Un carré', ['Un rectangle non carré', 'Un triangle', 'Un disque']],
['un cylindre de révolution', "perpendiculaire à son axe (parallèle aux bases)", 'Un disque de même rayon que la base', ['Un rectangle', 'Une ellipse', 'Un disque plus petit que la base']],
['un cylindre de révolution', 'parallèle à son axe', 'Un rectangle', ['Un disque', 'Un triangle', 'Un carré dans tous les cas']],
['un cône de révolution', 'parallèle à sa base', 'Un disque, réduction de la base', ['Un triangle', 'Un disque de même rayon que la base', 'Un rectangle']],
['une pyramide à base carrée', 'parallèle à sa base', 'Un carré, réduction de la base', ['Un triangle', 'Un rectangle non carré', 'Un carré de même côté que la base']],
['une sphère', 'qui la traverse', 'Un cercle', ['Un disque', 'Une sphère plus petite', 'Un carré']],
['un pavé droit', 'parallèle à une arête', 'Un rectangle', ['Un triangle', 'Un cercle', 'Un pentagone']],
['un prisme droit à base triangulaire', 'parallèle à ses bases', 'Un triangle superposable à la base', ['Un rectangle', 'Un triangle plus petit que la base', 'Un disque']],
['une pyramide à base triangulaire', 'parallèle à sa base', 'Un triangle, réduction de la base', ['Un triangle superposable à la base', 'Un carré', 'Un rectangle']],
['une boule', 'qui la traverse', 'Un disque', ['Un cercle', 'Une boule plus petite', 'Un carré']],
['un prisme droit à base triangulaire', 'parallèle à une arête latérale', 'Un rectangle', ['Un triangle', 'Un disque', 'Un trapèze']]
];
if (this.randInt(0, 1)) {
const kind = this.randChoice(['pave', 'cylB', 'cylA']);
if (kind === 'pave') {
const [L, l, h] = this.shuffle([2, 3, 4, 5, 6, 7, 8, 9, 10, 12]).slice(0, 3).sort((x, y) => y - x);
const face = this.randChoice(['ABCD', 'ABFE', 'ADHE']); const d = { ABCD: [L, l], ABFE: [L, h], ADHE: [l, h] }[face];
const others = [[L, l], [L, h], [l, h]].filter(p => p[0] !== d[0] || p[1] !== d[1]);
return this._h3b_mk({
title: "Nature et dimensions d'une section plane", type: 'mcq',
statement: `${this._h3b_figPave(L, l, h, { dims: [`${L} cm`, `${l} cm`, `${h} cm`] })}Le pavé droit $ABCDEFGH$ a pour dimensions $AB = ${L}\\text{ cm}$, $AD = ${l}\\text{ cm}$ et $AE = ${h}\\text{ cm}$. On le coupe par un plan parallèle à la face $${face}$.\n**Quelle est la section obtenue ?**`,
options: [`Un rectangle de ${d[0]} cm sur ${d[1]} cm`, ...others.map(p => `Un rectangle de ${p[0]} cm sur ${p[1]} cm`), `Un triangle rectangle de côtés ${d[0]} cm et ${d[1]} cm`],
hint1: `La section d'un pavé droit par un plan parallèle à une face est un rectangle superposable à cette face.`,
hint2: `Repère les deux arêtes qui forment la face $${face}$.`,
solution: `La section est un rectangle superposable à la face $${face}$, donc de dimensions $${d[0]}\\text{ cm}$ et $${d[1]}\\text{ cm}$ : **un rectangle de ${d[0]} cm sur ${d[1]} cm**.`,
_v: { k: 'G5.natNum', kind, L, l, h, face }
});
}
const r = this.randInt(2, 9); let h = this.randInt(4, 15); if (h === 2 * r || h === r) h += 1;
const axe = kind === 'cylA';
const good = axe ? `Un rectangle de ${2 * r} cm sur ${h} cm` : `Un disque de rayon ${r} cm`;
const bad = axe ? [`Un rectangle de ${r} cm sur ${h} cm`, `Un disque de rayon ${r} cm`, `Un triangle de base ${2 * r} cm et de hauteur ${h} cm`]
: [`Un disque de rayon ${2 * r} cm`, `Un rectangle de ${2 * r} cm sur ${h} cm`, `Un cercle de rayon ${r} cm`];
return this._h3b_mk({
title: "Nature et dimensions d'une section plane", type: 'mcq',
statement: `Un cylindre de révolution a pour rayon de base $${r}\\text{ cm}$ et pour hauteur $${h}\\text{ cm}$. On le coupe par un plan ${axe ? 'qui contient son axe' : 'parallèle à ses bases'}.\n**Quelle est la section obtenue ?**`,
options: [good, ...bad],
hint1: axe ? "Un plan qui contient l'axe coupe chaque base selon un diamètre." : 'Une section parallèle aux bases est superposable à une base.',
hint2: 'Attention à ne pas confondre rayon et diamètre, ni disque (surface) et cercle (ligne).',
solution: axe ? `Le plan contient l'axe : il coupe chaque base selon un diamètre de longueur $2 \\times ${r} = ${2 * r}\\text{ cm}$ et les côtés de la section sont des génératrices de longueur $${h}\\text{ cm}$. La section est **un rectangle de ${2 * r} cm sur ${h} cm**.`
: `Le plan est parallèle aux bases : la section est un disque superposable à une base, donc **un disque de rayon ${r} cm** (la section est pleine : c'est un disque et non un cercle).`,
_v: { k: 'G5.natNum', kind, r, h }
});
}
const RECT = 'Ce solide n\'est pas un pavé : un plan parallèle à la base donne la **forme** de la base.', TAILLE = 'Une pyramide rétrécit quand on monte : la section ne peut pas être aussi grande que la base.', FACES = 'Les triangles sont les faces de côté. Un plan parallèle à la base donne la forme de la base.', AXE = 'Le plan contient l\'axe : il traverse les deux bases et suit la hauteur. La largeur est la même en haut et en bas.', CREUX = 'Une sphère est creuse, comme un ballon : la section n\'est qu\'une ligne.', PLEIN = 'Une boule est pleine, comme une bille : la section a un intérieur.', CENTRE = 'La section est plus grande quand le plan se rapproche du centre. Où passe-t-il ici ?', ROND = 'Ce solide est rond : le plan ne coupe aucune arête droite.';
items.push(
['un cylindre de révolution', 'qui contient son axe', 'Un rectangle', [['Un disque', 'Un disque s\'obtient quand le plan est perpendiculaire à l\'axe.'], ['Un triangle', AXE], ['Un trapèze', AXE]]],
['une pyramide à base rectangulaire', 'parallèle à sa base', 'Un rectangle, réduction de la base', [['Un triangle', FACES], ['Un rectangle superposable à la base', TAILLE], ['Un trapèze', 'Les trapèzes sont les morceaux des faces de côté. Un plan parallèle à la base donne la forme de la base.']]],
['un prisme droit à base hexagonale', 'parallèle à ses bases', 'Un hexagone superposable à la base', [['Un rectangle', RECT], ['Un hexagone plus petit que la base', 'Un prisme garde la même largeur du bas jusqu\'en haut.'], ['Un disque', 'Ce solide n\'a que des faces planes : la section n\'a que des bords droits.']]],
['une pyramide à base hexagonale', 'parallèle à sa base', 'Un hexagone, réduction de la base', [['Un triangle', FACES], ['Un hexagone superposable à la base', TAILLE], ['Un rectangle', RECT]]],
['une sphère', 'qui passe par son centre', 'Un cercle de même rayon que la sphère', [['Un disque de même rayon que la sphère', CREUX], ['Un cercle de rayon plus petit que celui de la sphère', CENTRE], ['Un carré', ROND]]],
['une boule', 'qui passe par son centre', 'Un disque de même rayon que la boule', [['Un cercle de même rayon que la boule', PLEIN], ['Un disque de rayon plus petit que celui de la boule', CENTRE], ['Un carré', ROND]]]);
const OBJET = { 'un cylindre de révolution': ['une bûche en forme de cylindre de révolution', 'un fromage en forme de cylindre de révolution'], 'un cône de révolution': ['une bougie en forme de cône de révolution', 'un tas de sable en forme de cône de révolution'], 'un pavé droit': ['une brique en forme de pavé droit', 'une plaque de beurre en forme de pavé droit'], 'un cube': ['un morceau de fromage en forme de cube'], 'une pyramide à base carrée': ['une bougie en forme de pyramide à base carrée'], 'une boule': ['une orange, assimilée à une boule,'], 'une sphère': ['un ballon, assimilé à une sphère,'], 'un prisme droit à base triangulaire': ['un chocolat en forme de prisme droit à base triangulaire'] };
const forme = this.randChoice(['Un rectangle', 'Un carré', 'Un disque', 'Un cercle', 'Un triangle', 'Un hexagone']), i = this.randChoice(items.map((x, k) => k).filter((k) => items[k][2].startsWith(forme)));
const [solide, plan, good, faux] = items[i], bad = faux.map((x) => (Array.isArray(x) ? x[0] : x)), sol = OBJET[solide] && Math.random() < 0.5 ? this.randChoice(OBJET[solide]) : solide, pl = /^un ballon/.test(sol) ? plan.replace('qui la', 'qui le') : plan;
return this._h3b_mk({
title: "Nature d'une section plane", type: 'mcq',
statement: `On coupe ${sol} par un plan ${pl}.\n**Quelle est la nature de la section obtenue ?**`,
options: [good, ...bad], fautes: faux.filter(Array.isArray).map(([a, m]) => ({ a, m })),
hint1: "Imagine le solide coupé « en tranche » dans la direction indiquée : quelle forme a la tranche ?",
hint2: /cylindre/.test(sol) ? "Pense à une bûche : le plan en fait-il des rondelles, ou la fend-il dans la longueur ?" : /cône|pyramide/.test(sol) ? "La section a la forme de la base. Et sa taille ? Que devient la largeur du solide quand on s'approche du sommet ?" : /sphère|boule/.test(sol) ? "Une sphère est creuse, comme un ballon ; une boule est pleine, comme une bille. La section est-elle creuse ou pleine ?" : "Quelles faces le plan coupe-t-il ? Chaque face coupée donne un côté de la section.",
solution: `En coupant ${sol} par un plan ${pl}, on obtient : **${good.toLowerCase()}**.`,
_v: { k: 'G5.natSection', i }
});
};
const volSolide = () => {
const kind = this.randChoice(['pave', 'prisme', 'cyl', 'pyr', 'cone']);
let st, ans, sol, hint1, vp;
if (kind === 'pave') {
const a = this.randInt(2, 12), b = this.randInt(2, 10), c = this.randInt(2, 9); ans = a * b * c; vp = [a, b, c];
st = `Un pavé droit a pour dimensions $${a}\\text{ cm}$, $${b}\\text{ cm}$ et $${c}\\text{ cm}$.\n**Calculer son volume, en $\\text{cm}^3$.**`;
hint1 = "Le volume d'un pavé droit est le produit de ses trois dimensions.";
sol = `$$\\mathcal{V} = ${a} \\times ${b} \\times ${c} = ${ans}$$\nLe volume est $${ans}\\text{ cm}^3$.`;
} else if (kind === 'prisme') {
const a = this.randInt(3, 10), b = this.randInt(2, 8) * 2, h = this.randInt(4, 15); ans = a * b / 2 * h; vp = [a, b, h];
st = `Un prisme droit a pour base un triangle rectangle dont les côtés de l'angle droit mesurent $${a}\\text{ cm}$ et $${b}\\text{ cm}$ ; sa hauteur est $${h}\\text{ cm}$.\n**Calculer son volume, en $\\text{cm}^3$.**`;
hint1 = "Calcule d'abord l'aire de la base (un triangle rectangle), puis multiplie par la hauteur du prisme.";
sol = `Aire de la base : $\\frac{${a} \\times ${b}}{2} = ${a * b / 2}\\text{ cm}^2$.\n$$\\mathcal{V} = ${a * b / 2} \\times ${h} = ${ans}$$\nLe volume est $${ans}\\text{ cm}^3$.`;
} else if (kind === 'cyl') {
const r = this.randInt(2, 9), h = this.randInt(3, 15); ans = r * r * h; vp = [r, h, 0];
st = `Un cylindre de révolution a un rayon de $${r}\\text{ cm}$ et une hauteur de $${h}\\text{ cm}$.\n**Son volume s'écrit $n\\pi\\text{ cm}^3$ : donner $n$.**`;
hint1 = "La base est un disque : calcule son aire en gardant $\\pi$, puis multiplie par la hauteur.";
sol = `$$\\mathcal{V} = \\pi \\times ${r}^2 \\times ${h} = ${ans}\\pi$$\nDonc $n = ${ans}$.`;
} else if (kind === 'pyr') {
const a = this.randInt(2, 10), b = this.randInt(2, 10), h = this.randInt(1, 6) * 3; ans = a * b * h / 3; vp = [a, b, h];
st = `Une pyramide a pour base un rectangle de $${a}\\text{ cm}$ sur $${b}\\text{ cm}$ et pour hauteur $${h}\\text{ cm}$.\n**Calculer son volume, en $\\text{cm}^3$.**`;
hint1 = "Calcule l'aire du rectangle de base, multiplie par la hauteur, et n'oublie pas le facteur propre aux pyramides.";
sol = `$$\\mathcal{V} = \\frac{1}{3} \\times ${a} \\times ${b} \\times ${h} = ${ans}$$\nLe volume est $${ans}\\text{ cm}^3$.`;
} else {
const r = this.randInt(2, 9), h = this.randInt(1, 6) * 3; ans = r * r * h / 3; vp = [r, h, 0];
st = `Un cône de révolution a un rayon de base de $${r}\\text{ cm}$ et une hauteur de $${h}\\text{ cm}$.\n**Son volume s'écrit $n\\pi\\text{ cm}^3$ : donner $n$.**`;
hint1 = "Calcule l'aire du disque de base (en gardant $\\pi$), multiplie par la hauteur, puis applique le facteur propre aux cônes.";
sol = `$$\\mathcal{V} = \\frac{1}{3} \\times \\pi \\times ${r}^2 \\times ${h} = ${ans}\\pi$$\nDonc $n = ${ans}$.`;
}
return this._h3b_mk({
title: { pave: "Volume d'un pavé droit", prisme: "Volume d'un prisme droit", cyl: "Volume d'un cylindre", pyr: "Volume d'une pyramide", cone: "Volume d'un cône" }[kind],
statement: st, answer: String(ans), hint1, hint2: H2V, solution: sol,
_v: { k: 'G5.vol', kind, a: vp[0], b: vp[1], c: vp[2] }
});
};
const repere = () => {
const L = this.randInt(2, 8), l = this.randInt(2, 6), h = this.randInt(2, 6);
const c = { B: [L, 0, 0], C: [L, l, 0], D: [0, l, 0], E: [0, 0, h], F: [L, 0, h], G: [L, l, h], H: [0, l, h] };
const n = this.randChoice(Object.keys(c)); const v = c[n];
return this._h3b_mk({
title: "Se repérer dans un pavé droit",
statement: `${this._h3b_figPave(L, l, h, { dims: [`${L}`, `${l}`, `${h}`], axes: true })}Le pavé droit $ABCDEFGH$ a pour dimensions $AB = ${L}$, $AD = ${l}$ et $AE = ${h}$ (en unités). On se place dans le repère d'origine $A$, l'axe des abscisses suivant $[AB]$, celui des ordonnées suivant $[AD]$ et celui des altitudes suivant $[AE]$.\n**Quelles sont les coordonnées du sommet $${n}$ ?** (réponse sous la forme $(x ; y ; z)$)`,
answer: `(${v[0]};${v[1]};${v[2]})`,
hint1: `Pour aller de $A$ à $${n}$ en suivant les arêtes, de combien avance-t-on dans la direction de $[AB]$, puis de $[AD]$, puis de $[AE]$ ?`,
hint2: H2R,
solution: `Depuis $A$ : on avance de $${v[0]}$ selon $[AB]$, de $${v[1]}$ selon $[AD]$ et de $${v[2]}$ selon $[AE]$.\nDonc $${n}(${v[0]} ; ${v[1]} ; ${v[2]})$.`,
_v: { k: 'G5.repere', n, L, l, h }
});
};
const fas = () => {
const n = this.randChoice([3, 4, 5, 6, 8]); const kind = this.randChoice(['prisme', 'pyr']); const what = this.randChoice(['faces', 'arêtes', 'sommets']);
const nomBase = { 3: 'triangulaire', 4: 'quadrilatère', 5: 'pentagonale', 6: 'hexagonale', 8: 'octogonale' }[n];
const nb = kind === 'prisme' ? { faces: n + 2, 'arêtes': 3 * n, sommets: 2 * n }[what] : { faces: n + 1, 'arêtes': 2 * n, sommets: n + 1 }[what];
const sol = kind === 'prisme'
? { faces: `deux bases et ${n} faces latérales (rectangles) : $2 + ${n} = ${nb}$ faces`, 'arêtes': `${n} arêtes par base et ${n} arêtes latérales : $${n} + ${n} + ${n} = ${nb}$ arêtes`, sommets: `${n} sommets par base : $2 \\times ${n} = ${nb}$ sommets` }[what]
: { faces: `une base et ${n} faces latérales (triangles) : $1 + ${n} = ${nb}$ faces`, 'arêtes': `${n} arêtes pour la base et ${n} arêtes reliant la base au sommet : $${n} + ${n} = ${nb}$ arêtes`, sommets: `${n} sommets de la base et le sommet principal : $${n} + 1 = ${nb}$ sommets` }[what];
return this._h3b_mk({
title: 'Patrons et solides : compter faces, arêtes, sommets',
statement: `On considère ${kind === 'prisme' ? 'un prisme droit' : 'une pyramide'} à base ${nomBase === 'quadrilatère' ? 'quadrilatère' : nomBase} (la base a ${n} côtés).\n**Combien ce solide a-t-il ${what === 'arêtes' ? "d'arêtes" : 'de ' + what} ?**`,
answer: String(nb),
hint1: kind === 'prisme' ? "Dessine (ou imagine) le patron : deux bases superposables reliées par des rectangles." : "Imagine le patron : une base et des triangles qui se rejoignent au sommet.",
hint2: "Rappel : un prisme droit a deux bases parallèles et superposables et des faces latérales rectangulaires ; une pyramide a une seule base et des faces latérales triangulaires qui ont un sommet commun.",
solution: `Ce solide a ${sol}.`,
_v: { k: 'G5.fas', n, kind, what }
});
};
const secPave = () => {
const L = this.randInt(3, 12), l = this.randInt(2, 9), h = this.randInt(2, 8);
const face = this.randChoice(['ABFE', 'BCGF', 'ABCD']);
const dims = { ABFE: [L, h, 'parallèle à la face $ABFE$'], BCGF: [l, h, 'parallèle à la face $BCGF$'], ABCD: [L, l, 'parallèle à la base $ABCD$'] }[face];
const A = dims[0] * dims[1];
return this._h3b_mk({
title: "Aire de la section d'un pavé droit",
statement: `${this._h3b_figPave(L, l, h, { dims: [`${L} cm`, `${l} cm`, `${h} cm`] })}Le pavé droit $ABCDEFGH$ a pour dimensions $AB = ${L}\\text{ cm}$, $BC = ${l}\\text{ cm}$ et $AE = ${h}\\text{ cm}$. On le coupe par un plan ${dims[2]}.\n**Quelle est l'aire de la section, en $\\text{cm}^2$ ?**`,
answer: String(A),
hint1: "Une section parallèle à une face a exactement la même forme et les mêmes dimensions que cette face.",
hint2: "Rappel : la section d'un pavé droit par un plan parallèle à une face est un rectangle superposable à cette face.",
solution: `La section est un rectangle de mêmes dimensions que la face $${face}$ : $${dims[0]}\\text{ cm}$ sur $${dims[1]}\\text{ cm}$.\nAire : $${dims[0]} \\times ${dims[1]} = ${A}$, soit $${A}\\text{ cm}^2$.`,
_v: { k: 'G5.secPave', face, L, l, h }
});
};
const secCyl = () => {
const r = this.randInt(2, 9), h = this.randInt(4, 15); const axe = Math.random() < 0.5;
return this._h3b_mk({
title: axe ? "Section d'un cylindre par un plan contenant l'axe" : "Section d'un cylindre perpendiculaire à l'axe",
statement: axe
? `Un cylindre de révolution a un rayon de $${r}\\text{ cm}$ et une hauteur de $${h}\\text{ cm}$. On le coupe par un plan qui contient son axe.\n**Quelle est l'aire de la section, en $\\text{cm}^2$ ?**`
: `Un cylindre de révolution a un rayon de $${r}\\text{ cm}$ et une hauteur de $${h}\\text{ cm}$. On le coupe par un plan perpendiculaire à son axe.\n**L'aire de la section s'écrit $n\\pi\\text{ cm}^2$ : donner $n$.**`,
answer: String(axe ? 2 * r * h : r * r),
hint1: axe ? "La section est un rectangle : sa largeur traverse tout le cylindre en passant par l'axe, sa longueur est la hauteur." : "La section est un disque : quel est son rayon ?",
hint2: "Rappel : un plan parallèle à l'axe coupe un cylindre selon un rectangle ; un plan perpendiculaire à l'axe le coupe selon un disque de même rayon que les bases.",
solution: axe ? `La section est un rectangle de largeur le diamètre $2 \\times ${r} = ${2 * r}\\text{ cm}$ et de longueur la hauteur $${h}\\text{ cm}$.\nAire : $${2 * r} \\times ${h} = ${2 * r * h}\\text{ cm}^2$.` : `La section est un disque de rayon $${r}\\text{ cm}$ : aire $= \\pi \\times ${r}^2 = ${r * r}\\pi\\text{ cm}^2$.\nDonc $n = ${r * r}$.`,
_v: { k: 'G5.secCyl', r, h, axe }
});
};
const quelSommet = () => {
const L = this.randInt(2, 8), l = this.randInt(2, 6, [L]), h = this.randInt(2, 7, [L, l]);
const c = { B: [L, 0, 0], C: [L, l, 0], D: [0, l, 0], E: [0, 0, h], F: [L, 0, h], G: [L, l, h], H: [0, l, h] };
const n = this.randChoice(Object.keys(c)); const v = c[n];
const others = this.shuffle(Object.keys(c).filter(x => x !== n)).slice(0, 3);
return this._h3b_mk({
title: 'Retrouver un sommet à partir de ses coordonnées', type: 'mcq',
statement: `${this._h3b_figPave(L, l, h, { dims: [`${L}`, `${l}`, `${h}`], axes: true })}Dans le repère d'origine $A$ du pavé droit $ABCDEFGH$ (abscisses suivant $[AB]$, ordonnées suivant $[AD]$, altitudes suivant $[AE]$), on a $AB = ${L}$, $AD = ${l}$ et $AE = ${h}$.\n**Quel sommet a pour coordonnées $(${v[0]} ; ${v[1]} ; ${v[2]})$ ?**`,
options: [`Le point $${n}$`, ...others.map(x => `Le point $${x}$`)],
hint1: "Pars de $A$ : avance de la première coordonnée suivant $[AB]$, puis de la deuxième suivant $[AD]$, puis monte de la troisième suivant $[AE]$.",
hint2: H2R,
solution: `En partant de $A$ : $${v[0]}$ suivant $[AB]$, $${v[1]}$ suivant $[AD]$, $${v[2]}$ suivant $[AE]$ : on arrive au sommet $${n}$.`,
_v: { k: 'G5.quelSommet', L, l, h, x: v[0], y: v[1], z: v[2] }
});
};
const patronCyl = () => {
const r = this.randChoice([2, 2.5, 3, 4, 5, 6, 7]); const h = this.randInt(5, 15);
const Lr = 2 * Math.PI * r; if (this._h3b_edge(Lr, 1)) return patronCyl();
return this._h3b_mk({
title: "Patron d'un cylindre",
statement: `On construit le patron d'un cylindre de révolution de rayon $${f(r)}\\text{ cm}$ et de hauteur $${h}\\text{ cm}$. La surface latérale se déroule en un rectangle dont une dimension est la hauteur.\n**Quelle est la longueur de l'autre côté de ce rectangle, en cm, arrondie au dixième ?**`,
answer: this._h3b_num(Lr, 1),
hint1: "En s'enroulant, ce côté du rectangle fait exactement le tour d'une base du cylindre.",
hint2: "Rappel : le périmètre d'un cercle de rayon $r$ est $2\\pi r$.",
solution: `Le côté cherché s'enroule autour du disque de base : sa longueur est le périmètre de la base.\n$$2 \\times \\pi \\times ${f(r)} = ${f(2 * r)}\\pi \\approx ${f(+Lr.toFixed(1))}$$\nLe rectangle mesure environ $${f(+Lr.toFixed(1))}\\text{ cm}$ sur $${h}\\text{ cm}$.`,
_v: { k: 'G5.patronCyl', r }
});
};
const maison = () => {
const c = this.randInt(2, 8) * (Math.random() < 0.3 ? 1 : 1), h = this.randInt(1, 4) * 3;
const V = c ** 3 + c * c * h / 3;
return this._h3b_mk({
title: 'Volume d\'un solide composé (cube et pyramide)',
statement: `Le haut d'un clocher est modélisé par un cube d'arête $${c}\\text{ m}$ surmonté d'une pyramide dont la base est la face supérieure du cube et dont la hauteur est $${h}\\text{ m}$.\n**Calculer le volume de ce solide, en $\\text{m}^3$.**`,
answer: String(V),
hint1: "Calcule séparément le volume du cube et celui de la pyramide (même base carrée), puis additionne.",
hint2: H2V,
solution: `Étape 1 : cube : $${c}^3 = ${c ** 3}\\text{ m}^3$.\nÉtape 2 : pyramide : $\\frac{1}{3} \\times ${c}^2 \\times ${h} = ${c * c * h / 3}\\text{ m}^3$.\nÉtape 3 : total : $${c ** 3} + ${c * c * h / 3} = ${V}$.\nLe volume du solide est $${V}\\text{ m}^3$.`,
_v: { k: 'G5.maison', c, h }
});
};
const secRed = (kind) => () => {
const H = this.randChoice([8, 10, 12, 15, 20]); const kk = this.randChoice([0.25, 0.4, 0.5, 0.6, 0.75, 0.8]);
const hp = +(H * kk).toFixed(4); const base = this.randChoice([4, 5, 6, 8, 10]);
const r = base * kk;
const isCone = kind === 'cone';
return this._h3b_mk({
title: isCone ? "Section d'un cône parallèle à la base" : "Section d'une pyramide parallèle à la base",
statement: `${this._h3b_figCone(isCone ? 'cone' : 'pyr', kk, { R: `${base} cm`, r: '? cm' })}${isCone ? `Un cône de révolution de sommet $S$ a une hauteur $SO = ${H}\\text{ cm}$ et un rayon de base $${base}\\text{ cm}$. On le coupe par un plan parallèle à la base, à $${f(hp)}\\text{ cm}$ du sommet $S$ : la section est un disque de centre $O'$.\n**Quel est le rayon de ce disque, en cm ?**` : `Une pyramide $SABCD$ à base carrée de côté $${base}\\text{ cm}$ a une hauteur de $${H}\\text{ cm}$. On la coupe par un plan parallèle à la base, à $${f(hp)}\\text{ cm}$ du sommet $S$.\n**Quelle est la longueur du côté de la section (un carré), en cm ?**`}`,
answer: this._h3b_num(r, 4),
hint1: "Le petit solide au-dessus de la section est une réduction du grand : calcule le rapport de réduction à partir des hauteurs.",
hint2: H2S,
solution: `Étape 1 : rapport de réduction $k = \\frac{${f(hp)}}{${H}} = ${f(kk)}$.\nÉtape 2 : la section est une réduction de la base de rapport $k$ : $${base} \\times ${f(kk)} = ${f(r)}$.\nConclusion : ${isCone ? 'le rayon du disque' : 'le côté du carré'} mesure $${f(r)}\\text{ cm}$.`,
_v: { k: 'G5.secRed', H, hp, base }
});
};
const secDiag = () => {
const tr = this.randChoice([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]]);
const L = tr[0], l = tr[1], d = tr[2], h = this.randInt(3, 12); const A = d * h;
return this._h3b_mk({
title: "Section d'un pavé par un plan contenant deux arêtes opposées",
statement: `${this._h3b_figPave(L, l, h, { dims: [`${L} cm`, `${l} cm`, `${h} cm`], poly: ['A', 'C', 'G', 'E'] })}Le pavé droit $ABCDEFGH$ a pour dimensions $AB = ${L}\\text{ cm}$, $BC = ${l}\\text{ cm}$ et $AE = ${h}\\text{ cm}$. On le coupe par le plan qui contient les arêtes $[AE]$ et $[CG]$ : la section est le rectangle $ACGE$.\n**Calculer l'aire de cette section, en $\\text{cm}^2$.**`,
answer: String(A),
hint1: "Une dimension du rectangle $ACGE$ est connue ($AE$) ; l'autre, $AC$, est la diagonale de la base : utilise le triangle $ABC$ rectangle en $B$.",
hint2: "Rappels : un plan parallèle à une arête coupe le pavé selon un rectangle ; théorème de Pythagore pour la diagonale de la face $ABCD$.",
solution: `Étape 1 : $ABC$ est rectangle en $B$ ; d'après le théorème de Pythagore, $AC^2 = ${L}^2 + ${l}^2 = ${L * L} + ${l * l} = ${d * d}$, donc $AC = ${d}\\text{ cm}$.\nÉtape 2 : aire de $ACGE$ : $AC \\times AE = ${d} \\times ${h} = ${A}$.\nL'aire de la section est $${A}\\text{ cm}^2$.`,
_v: { k: 'G5.secDiag', L, l, h }
});
};
const coneCl = () => {
const n = this.randInt(0, 3), r = this.randChoice([[3, 3.5, 4, 4.5, 5], [2.5, 3, 3.5], [3, 3.5, 4, 4.5, 5, 5.5, 6], [2.2, 2.4, 2.5, 2.7]][n]); const h = this.randInt(...[[6, 10], [9, 12], [5, 12], [10, 15]][n]);
const u = this.randChoice(['cL', 'mL']); const dia = this.randInt(0, 1) === 1;
const ctx = [
['Un verre à pied a un récipient', "d'ouverture", 'profondeur', 'Le verre'],
['Un cornet de glace', "d'ouverture", 'hauteur', 'Le cornet'],
['Un entonnoir, dont on a bouché le bec, a une partie supérieure', "d'ouverture", 'profondeur', "L'entonnoir"],
['Une flûte à champagne a un récipient', "d'ouverture", 'profondeur', 'La flûte']
][n];
const V = Math.PI * r * r * h / 3; const c = u === 'cL' ? V / 10 : V; const d = u === 'cL' ? 1 : 0;
if (this._h3b_edge(c, d)) return coneCl();
const dimTxt = dia ? `diamètre ${ctx[1]} $${f(2 * r)}\\text{ cm}$` : `rayon ${ctx[1]} $${f(r)}\\text{ cm}$`;
return this._h3b_mk({
title: 'Contenance d\'un récipient conique',
statement: `${ctx[0]} en forme de cône de révolution : ${dimTxt} et ${ctx[2]} $${h}\\text{ cm}$.\n**Quelle est sa contenance, en ${u === 'cL' ? 'centilitres, arrondie au dixième' : "millilitres, arrondie à l'unité"} ?** (rappel : ${u === 'cL' ? '$1\\text{ cL} = 10\\text{ cm}^3$' : '$1\\text{ mL} = 1\\text{ cm}^3$'})`,
answer: this._h3b_num(c, d),
hint1: `Calcule le volume du cône en $\\text{cm}^3$${dia ? ' (attention : on donne le diamètre, il faut le rayon)' : ''}, puis convertis${u === 'cL' ? ' : il y a 10 $\\text{cm}^3$ dans un centilitre' : ''}.`,
hint2: H2V,
solution: `${dia ? `Étape 0 : le rayon vaut $${f(2 * r)} \\div 2 = ${f(r)}\\text{ cm}$.\n` : ''}Étape 1 : $\\mathcal{V} = \\frac{1}{3} \\times \\pi \\times ${f(r)}^2 \\times ${h} \\approx ${f(+V.toFixed(2))}\\text{ cm}^3$.\n${u === 'cL' ? `Étape 2 : $${f(+V.toFixed(2))} \\div 10 \\approx ${f(+c.toFixed(1))}$.` : `Étape 2 : $1\\text{ cm}^3 = 1\\text{ mL}$, donc on arrondit à l'unité : $${Math.round(V)}$.`}\n${ctx[3]} contient environ $${f(+c.toFixed(d))}\\text{ ${u}}$.`,
_v: { k: 'G5.coneCl', r, h, u }
});
};
const verre = () => {
if (this.randInt(0, 1)) {
const H = this.randChoice([8, 9, 10, 12, 15]); const hp = this.randInt(Math.ceil(0.3 * H), Math.floor(0.9 * H));
const V = this.randChoice([12, 15, 18, 20, 24, 25, 30]); const kk = hp / H; const w = V * kk ** 3;
if (this._h3b_edge(w, 1)) return verre();
return this._h3b_mk({
title: 'Problème type brevet : verre conique rempli en partie',
statement: `${this._h3b_figCone('cone', kk, { bas: true })}Un verre a la forme d'un cône de révolution, pointe en bas, de hauteur $${H}\\text{ cm}$ ; plein, il contient $${V}\\text{ cL}$. On y verse de l'eau jusqu'à une hauteur de $${hp}\\text{ cm}$ (mesurée depuis la pointe).\n**Quel volume d'eau contient-il, en centilitres, arrondi au dixième ?**`,
answer: this._h3b_num(w, 1),
hint1: "Le cône d'eau est une réduction du cône du verre : quel est le rapport de réduction ? Quel est l'effet d'une réduction sur un volume ?",
hint2: H2S,
solution: `Étape 1 : le cône d'eau est une réduction du verre de rapport $k = \\frac{${hp}}{${H}}$ (rapport des hauteurs).\nÉtape 2 : les volumes sont multipliés par $k^3$ : $${V} \\times \\left(\\frac{${hp}}{${H}}\\right)^3 \\approx ${f(+w.toFixed(1))}$.\nLe verre contient environ $${f(+w.toFixed(1))}\\text{ cL}$ d'eau (et non $${V} \\times \\frac{${hp}}{${H}}$ : le volume n'est pas proportionnel à la hauteur).`,
_v: { k: 'G5.verre', kk, V }
});
}
const pc = this.randInt(6, 19) * 5; const kk = pc / 100; const p = kk ** 3 * 100;
if (this._h3b_edge(p, 1)) return verre();
return this._h3b_mk({
title: 'Problème type brevet : verre conique rempli en partie',
statement: `${this._h3b_figCone('cone', kk, { bas: true })}Un verre a la forme d'un cône de révolution, pointe en bas. On le remplit d'eau jusqu'à ${pc} % de sa hauteur.\n**Quel pourcentage du volume du verre l'eau occupe-t-elle ? Arrondir au dixième.**`,
answer: this._h3b_num(p, 1),
hint1: "Le cône d'eau est une réduction du cône du verre : quel est le rapport de réduction ? Quel est l'effet d'une réduction sur un volume ?",
hint2: H2S,
solution: `Étape 1 : le cône d'eau est une réduction du verre de rapport $k = ${f(kk)}$ (rapport des hauteurs).\nÉtape 2 : les volumes sont multipliés par $k^3 = ${f(kk)}^3 = ${f(kk ** 3)}$.\nÉtape 3 : $${f(kk ** 3)} \\approx ${f(+p.toFixed(1))}\\,\\%$.\nL'eau occupe environ ${this.formatDecimal(+p.toFixed(1), { text: true })} % du volume du verre (et non ${pc} % !).`,
_v: { k: 'G5.verre', kk }
});
};
const aquarium = () => {
const L = this.randChoice([40, 50, 60, 80]), l = this.randChoice([25, 30, 40]); const r = this.randChoice([6, 7, 7.5, 8, 9]);
const Vb = 4 / 3 * Math.PI * r ** 3; const dh = Vb / (L * l);
if (this._h3b_edge(dh, 2)) return aquarium();
return this._h3b_mk({
title: "Problème type brevet : montée de l'eau dans un aquarium",
statement: `Un aquarium a la forme d'un pavé droit dont le fond mesure $${L}\\text{ cm}$ sur $${l}\\text{ cm}$ ; il est partiellement rempli d'eau. On y plonge entièrement une boule pleine de rayon $${f(r)}\\text{ cm}$ (l'eau ne déborde pas).\n**De combien de centimètres le niveau de l'eau monte-t-il ? Arrondir au centième.**`,
answer: this._h3b_num(dh, 2),
hint1: "Le volume d'eau « déplacé » est égal au volume de la boule ; ce volume forme une couche de hauteur inconnue au-dessus de l'ancien niveau, sur toute la surface du fond.",
hint2: "Rappels : volume d'une boule $\\frac{4}{3}\\pi r^3$ ; volume d'un pavé droit = aire de la base × hauteur.",
solution: `Étape 1 : volume de la boule : $\\frac{4}{3} \\times \\pi \\times ${f(r)}^3 \\approx ${f(+Vb.toFixed(2))}\\text{ cm}^3$.\nÉtape 2 : ce volume est une couche d'eau de base $${L} \\times ${l} = ${L * l}\\text{ cm}^2$ et de hauteur $h$ : $${L * l} \\times h \\approx ${f(+Vb.toFixed(2))}$.\nÉtape 3 : $h \\approx \\frac{${f(+Vb.toFixed(2))}}{${L * l}} \\approx ${f(+dh.toFixed(2))}$.\nLe niveau monte d'environ $${f(+dh.toFixed(2))}\\text{ cm}$.`,
_v: { k: 'G5.aquarium', L, l, r }
});
};
const petitePyr = () => {
const c = this.randChoice([6, 8, 9, 10, 12]); const H = this.randChoice([9, 12, 15, 18]); const kk = this.randChoice([1 / 3, 0.5, 2 / 3]);
const hp = H * kk; const V = c * c * H / 3; const v = V * kk ** 3;
return this._h3b_mk({
title: 'Problème type brevet : volume de la petite pyramide',
statement: `${this._h3b_figCone('pyr', kk, { R: `${c} cm` })}Une pyramide $SABCD$ a pour base un carré de côté $${c}\\text{ cm}$ et pour hauteur $${H}\\text{ cm}$. On la coupe par un plan parallèle à la base, à $${f(hp)}\\text{ cm}$ du sommet $S$.\n**Calculer le volume de la petite pyramide obtenue au sommet, en $\\text{cm}^3$ (valeur exacte ou arrondie au dixième).**`,
answer: this._h3b_num(v, 1),
hint1: "Calcule le volume de la grande pyramide, puis le rapport de réduction $k$ (rapport des hauteurs) ; les volumes sont multipliés par un nombre lié à $k$.",
hint2: H2S,
solution: `Étape 1 : $\\mathcal{V} = \\frac{1}{3} \\times ${c}^2 \\times ${H} = ${f(V)}\\text{ cm}^3$.\nÉtape 2 : $k = \\frac{${f(hp)}}{${H}} = ${kk === 0.5 ? '0{,}5' : kk < 0.5 ? '\\frac{1}{3}' : '\\frac{2}{3}'}$.\nÉtape 3 : $\\mathcal{V}' = k^3 \\times \\mathcal{V} = ${kk === 0.5 ? '0{,}125' : kk < 0.5 ? '\\frac{1}{27}' : '\\frac{8}{27}'} \\times ${f(V)} ${Math.abs(v - +v.toFixed(1)) < 1e-9 ? '=' : '\\approx'} ${f(+v.toFixed(1))}$.\nLa petite pyramide a un volume ${Math.abs(v - +v.toFixed(1)) < 1e-9 ? 'de' : "d'environ"} $${f(+v.toFixed(1))}\\text{ cm}^3$.`,
_v: { k: 'G5.petitePyr', c, H, kk }
});
};
const vide = () => {
if (this.randInt(0, 1)) {
const L = this.randInt(4, 15), l = this.randInt(3, 12), h = this.randInt(3, 12); const unit = this.randChoice(['cm', 'dm']);
if (L === l || (L * l * h) % 3) return vide();
const Vc = L * l * h, Vp = Vc / 3, Vv = Vc - Vp;
return this._h3b_mk({
title: 'Problème type brevet : pyramide dans un pavé',
statement: `${this._h3b_figPave(L, l, h, { dims: [`${L} ${unit}`, `${l} ${unit}`, `${h} ${unit}`] })}Une pyramide est posée à l'intérieur d'une boîte en forme de pavé droit de dimensions $${L}\\text{ ${unit}}$, $${l}\\text{ ${unit}}$ et $${h}\\text{ ${unit}}$ (hauteur) : sa base est le fond de la boîte et son sommet est un point du couvercle.\n**Quel volume reste libre dans la boîte autour de la pyramide, en $\\text{${unit}}^3$ ?**`,
answer: String(Vv),
hint1: "La pyramide a la même base que la boîte et une hauteur égale à celle de la boîte (le sommet est sur le couvercle) : compare les deux volumes, puis fais la différence.",
hint2: H2V,
solution: `Étape 1 : volume de la boîte : $${L} \\times ${l} \\times ${h} = ${Vc}$.\nÉtape 2 : volume de la pyramide : $\\frac{1}{3} \\times (${L} \\times ${l}) \\times ${h} = ${Vp}$ (sa hauteur est la distance du sommet au fond, soit $${h}\\text{ ${unit}}$, où que soit le sommet sur le couvercle).\nÉtape 3 : volume libre : $${Vc} - ${Vp} = ${Vv}$.\nIl reste $${Vv}\\text{ ${unit}}^3$ de libre (les deux tiers de la boîte).`,
_v: { k: 'G5.vide', L, l, h }
});
}
const c = 3 * this.randInt(1, 10); const unit = c >= 21 ? 'cm' : this.randChoice(['cm', 'dm']);
const Vc = c ** 3, Vp = c ** 3 / 3, Vv = Vc - Vp;
return this._h3b_mk({
title: 'Problème type brevet : pyramide dans un cube',
statement: `Une pyramide est posée à l'intérieur d'une boîte cubique d'arête $${c}\\text{ ${unit}}$ : sa base est le fond de la boîte et son sommet est le centre du couvercle.\n**Quel volume reste libre dans la boîte autour de la pyramide, en $\\text{${unit}}^3$ ?**`,
answer: String(Vv),
hint1: "La pyramide a la même base que le cube et une hauteur égale à l'arête : compare son volume à celui du cube, puis fais la différence.",
hint2: H2V,
solution: `Étape 1 : volume du cube : $${c}^3 = ${this.formatDecimal(Vc)}$.\nÉtape 2 : volume de la pyramide : $\\frac{1}{3} \\times ${c}^2 \\times ${c} = ${this.formatDecimal(Vp)}$.\nÉtape 3 : volume libre : $${this.formatDecimal(Vc)} - ${this.formatDecimal(Vp)} = ${this.formatDecimal(Vv)}$.\nIl reste $${this.formatDecimal(Vv)}\\text{ ${unit}}^3$ de libre (les deux tiers de la boîte).`,
_v: { k: 'G5.vide', c }
});
};
const vueNature = () => {
const solides = {
cyl: 'un cylindre de révolution posé sur une de ses bases',
cone: 'un cône de révolution posé sur sa base',
pyr: 'une pyramide régulière à base carrée posée sur sa base',
cube: 'un cube posé sur une de ses faces',
pave: 'un pavé droit, posé sur une de ses faces, dont les trois dimensions sont différentes',
prisme: 'un prisme droit à base triangulaire posé sur une de ses bases triangulaires',
boule: 'une boule'
};
const items = [
['cyl', 'face', 'Un rectangle', ['Un disque', 'Un triangle isocèle', 'Un trapèze'], 'on voit la hauteur du cylindre et le diamètre de sa base'],
['cyl', 'dessus', 'Un disque', ['Un rectangle', 'Un triangle isocèle', 'Un carré'], 'on voit la base du cylindre'],
['cone', 'face', 'Un triangle isocèle', ['Un disque', 'Un rectangle', 'Un trapèze'], 'on voit la hauteur du cône, le diamètre de sa base et deux génératrices de même longueur'],
['cone', 'dessus', 'Un disque', ['Un triangle isocèle', 'Un rectangle', 'Un carré'], 'on voit la base du cône, et son centre marque le sommet'],
['pyr', 'face', 'Un triangle isocèle', ['Un carré', 'Un disque', 'Un rectangle'], 'on voit un côté de la base et la hauteur de la pyramide, le sommet étant au-dessus du milieu de ce côté'],
['pyr', 'dessus', 'Un carré et ses deux diagonales', ['Un triangle isocèle', 'Un disque', 'Un carré sans aucun segment intérieur'], 'on voit la base carrée, et les arêtes qui montent au sommet se projettent sur ses diagonales'],
['cube', 'face', 'Un carré', ['Un triangle isocèle', 'Un disque', 'Un trapèze'], 'on voit une face du cube'],
['cube', 'dessus', 'Un carré', ['Un triangle isocèle', 'Un disque', 'Un trapèze'], 'on voit la face supérieure du cube'],
['pave', 'face', 'Un rectangle', ['Un triangle isocèle', 'Un disque', 'Un trapèze'], 'on voit une face du pavé'],
['pave', 'dessus', 'Un rectangle', ['Un triangle isocèle', 'Un disque', 'Un trapèze'], 'on voit la face supérieure du pavé'],
['prisme', 'face', 'Un rectangle', ['Un triangle', 'Un disque', 'Un trapèze'], 'on voit une face latérale du prisme, qui est un rectangle'],
['prisme', 'dessus', 'Un triangle', ['Un rectangle', 'Un disque', 'Un carré'], 'on voit la base triangulaire du prisme'],
['boule', 'face', 'Un disque', ['Un rectangle', 'Un triangle isocèle', 'Un carré'], 'une boule a le même contour dans toutes les directions']
];
if (Math.random() < 0.35) {
const S = { 'Un cylindre de révolution': ['un rectangle', 'un disque'], 'Un cône de révolution': ['un triangle isocèle', 'un disque'], 'Une pyramide régulière à base carrée': ['un triangle isocèle', 'un carré et ses deux diagonales'], 'Un cube': ['un carré', 'un carré'], 'Un prisme droit à base triangulaire': ['un rectangle', 'un triangle'], 'Une boule': ['un disque', 'un disque'], 'Un prisme droit à base hexagonale régulière': ['un rectangle', 'un hexagone régulier'] };
const noms = Object.keys(S), bon = this.randChoice(noms), [F, D] = S[bon], autres = this.shuffle(noms.filter((n) => n !== bon)).slice(0, 3);
const vues = (n) => (S[n][0] !== F ? `De face, ce solide montre ${S[n][0]}. Compare avec la vue de face de l'énoncé.` : `De dessus, ce solide montre ${S[n][1]}. Compare avec la vue de dessus de l'énoncé.`);
return this._h3b_mk({
title: "Vue d'un solide", type: 'mcq',
statement: `Un solide est posé sur une table, sur une de ses bases s'il en a. De face, on voit **${F}**. De dessus, on voit **${D}**.\n**Quel est ce solide ?**`,
options: [bon, ...autres], fautes: autres.map((n) => ({ a: n, m: vues(n) })),
hint1: 'La vue de dessus montre la forme de la base. La vue de face montre si le solide garde la même largeur ou s\'il finit en pointe.',
hint2: 'Dessine à main levée chacun des solides proposés, vu de face puis de dessus. Un seul convient pour les deux vues.',
solution: `Vu de dessus, le solide montre ${D} ; vu de face, il montre ${F}. C'est **${bon.charAt(0).toLowerCase() + bon.slice(1)}**.`,
_v: { k: 'G5.vueNat', inverse: [F, D] }
});
}
Object.assign(solides, { couche: 'un cylindre de révolution couché sur la table', hexa: 'un prisme droit à base hexagonale régulière posé sur une de ses bases' });
const COUCHE = 'Ce cylindre est couché. Regarde de quel côté se trouvent ses deux bases rondes.', POINTE = 'Ce solide ne finit pas en pointe : sa largeur est la même d\'un bout à l\'autre.';
items.push(['couche', 'face', 'Un disque', [['Un rectangle', COUCHE], ['Un triangle isocèle', POINTE], ['Un carré', COUCHE]], 'on voit une base du cylindre, puisqu\'on regarde dans la direction de son axe'],
['couche', 'dessus', 'Un rectangle', [['Un disque', COUCHE], ['Un triangle isocèle', POINTE], ['Un trapèze', POINTE]], 'on voit la longueur du cylindre et son diamètre'],
['hexa', 'dessus', 'Un hexagone régulier', [['Un rectangle', 'Les rectangles sont les faces de côté. De dessus, on voit une base.'], ['Un disque', 'Ce solide n\'a que des faces planes : sa vue n\'a que des bords droits.'], ['Un triangle', 'La base de ce prisme est un hexagone : compte ses côtés.']], 'on voit la base hexagonale du prisme']);
const vueForme = this.randChoice(['Un rectangle', 'Un disque', 'Un triangle', 'Un carré', 'Un hexagone régulier', 'Un disque', 'Un triangle', 'Un carré', 'Un rectangle']);
const it = this.randChoice(items.filter((x) => x[2].startsWith(vueForme))); const [s, vu, good, faux, expl] = it, wrong = faux.map((x) => (Array.isArray(x) ? x[0] : x));
const OBJET = { cyl: ['une boîte de conserve (un cylindre de révolution) posée debout', 'un tambour (un cylindre de révolution) posé sur une de ses bases'], cone: ['un chapeau pointu (un cône de révolution) posé sur sa base'], pyr: ['une tente en forme de pyramide régulière à base carrée posée sur sa base'], cube: ['un dé en forme de cube posé sur une de ses faces'], pave: ['une boîte à chaussures (un pavé droit dont les trois dimensions sont différentes) posée sur une de ses faces'], boule: ['un ballon (une boule)'], couche: ['un tronc d\'arbre (un cylindre de révolution) couché sur le sol'] };
if (OBJET[s] && Math.random() < 0.5) solides[s] = this.randChoice(OBJET[s]);
const vuTxt = vu === 'dessus' ? 'de dessus ' : s === 'boule' ? '' : 'de face ';
const precis = vu === 'dessus' ? '' : s === 'pyr' ? " (on se place en face d'un côté de sa base)" : s === 'couche' ? " (on se place en face d'une de ses bases)" : s === 'prisme' ? " (on se place en face d'une de ses faces rectangulaires)" : s === 'boule' ? ' dans une direction quelconque' : '';
return this._h3b_mk({
title: "Vue d'un solide", type: 'mcq', fautes: faux.filter(Array.isArray).map(([a, m]) => ({ a, m })),
statement: `On regarde ${vuTxt}${solides[s]}${precis}.\n**Quelle figure voit-on ?**`,
options: [good, ...wrong],
hint1: 'Imagine que tu dessines le contour du solide sur une vitre placée bien en face de lui.',
hint2: s === 'boule' ? 'Rappel : le contour d\'une boule ne dépend pas de la direction du regard.' : vu === 'dessus' ? 'Rappel : de dessus, on voit la base du solide posé sur la table ou sa face supérieure, et éventuellement les arêtes qui montent vers un sommet.' : 'Rappel : de face, on voit la largeur de la base et la hauteur du solide.',
solution: `Dans cette position, ${expl}. La figure vue est : **${good.charAt(0).toLowerCase() + good.slice(1)}**.`,
_v: { k: 'G5.vueNat', s, vu }
});
};
const vueAire = (hard) => () => {
if (hard) {
const r = this.randChoice([2, 3, 4, 5, 6, 1.5, 2.5]); const H = this.randInt(4, 12); const h = this.randChoice([2, 3, 4, 6, 1.5, 2.5, 3.5]);
const A = 2 * r * H + r * h;
return this._h3b_mk({
title: "Vue de face d'un solide composé",
statement: `Un silo, posé sur le sol, est formé d'un cylindre de rayon $${f(r)}\\text{ m}$ et de hauteur $${H}\\text{ m}$, surmonté d'un cône de même base et de hauteur $${f(h)}\\text{ m}$.\n**Quelle est l'aire de sa vue de face, en $\\text{m}^2$ ?**`,
answer: this._h3b_num(A, 4),
hint1: 'La vue de face est formée d\'un rectangle (le cylindre) surmonté d\'un triangle isocèle (le cône) : additionne leurs aires.',
hint2: `Le rectangle a pour dimensions $${f(2 * r)}\\text{ m}$ (le diamètre) et $${H}\\text{ m}$ ; le triangle a pour base $${f(2 * r)}\\text{ m}$ et pour hauteur $${f(h)}\\text{ m}$.`,
solution: `La vue de face est un rectangle de largeur $2 \\times ${f(r)} = ${f(2 * r)}\\text{ m}$ et de hauteur $${H}\\text{ m}$, surmonté d'un triangle isocèle de base $${f(2 * r)}\\text{ m}$ et de hauteur $${f(h)}\\text{ m}$.\n$$\\mathcal{A} = ${f(2 * r)} \\times ${H} + \\frac{${f(2 * r)} \\times ${f(h)}}{2} = ${f(2 * r * H)} + ${f(r * h)} = ${f(A)}$$\nL'aire de la vue de face est $${f(A)}\\text{ m}^2$.`,
_v: { k: 'G5.vueAire', kind: 'comp', r, H, h }
});
}
const kind = this.randChoice(['cyl', 'cone', 'pyr']);
if (kind === 'pyr') {
const c = this.randInt(3, 12); const h = this.randChoice([4, 5, 6, 7, 8, 9, 10, 12]); const A = c * h / 2;
return this._h3b_mk({
title: "Aire de la vue de face d'une pyramide",
statement: `Une pyramide régulière à base carrée de côté $${c}\\text{ cm}$ et de hauteur $${h}\\text{ cm}$ est posée sur sa base. On la regarde de face, en se plaçant en face d'un côté de sa base.\n**Quelle est l'aire de cette vue de face, en $\\text{cm}^2$ ?**`,
answer: this._h3b_num(A, 2),
hint1: 'La vue de face est un triangle isocèle : sa base est un côté du carré, sa hauteur est celle de la pyramide.',
hint2: 'Rappel : l\'aire d\'un triangle s\'obtient en multipliant une base par la hauteur associée, puis en divisant par $2$.',
solution: `La vue de face est un triangle isocèle de base $${c}\\text{ cm}$ et de hauteur $${h}\\text{ cm}$.\n$$\\mathcal{A} = \\frac{${c} \\times ${h}}{2} = ${f(A)}$$\nL'aire de la vue de face est $${f(A)}\\text{ cm}^2$.`,
_v: { k: 'G5.vueAire', kind, c, h }
});
}
const r = this.randChoice([2, 3, 4, 5, 6, 7, 8, 2.5, 3.5, 4.5]); const h = this.randInt(4, 15);
const A = kind === 'cyl' ? 2 * r * h : r * h;
return this._h3b_mk({
title: kind === 'cyl' ? "Aire de la vue de face d'un cylindre" : "Aire de la vue de face d'un cône",
statement: `${kind === 'cyl' ? 'Un cylindre de révolution' : 'Un cône de révolution'} de rayon de base $${f(r)}\\text{ cm}$ et de hauteur $${h}\\text{ cm}$ est posé sur sa base.\n**Quelle est l'aire de sa vue de face, en $\\text{cm}^2$ ?**`,
answer: this._h3b_num(A, 2),
hint1: kind === 'cyl' ? 'La vue de face d\'un cylindre posé sur sa base est un rectangle : quelle est sa largeur ?' : 'La vue de face d\'un cône posé sur sa base est un triangle isocèle : quelle est sa base ?',
hint2: kind === 'cyl' ? `La largeur du rectangle est le diamètre de la base, soit $${f(2 * r)}\\text{ cm}$.` : `La base du triangle est le diamètre de la base du cône, soit $${f(2 * r)}\\text{ cm}$ ; n'oublie pas de diviser par $2$.`,
solution: kind === 'cyl'
? `La vue de face est un rectangle de largeur $2 \\times ${f(r)} = ${f(2 * r)}\\text{ cm}$ et de hauteur $${h}\\text{ cm}$.\n$$\\mathcal{A} = ${f(2 * r)} \\times ${h} = ${f(A)}$$\nL'aire de la vue de face est $${f(A)}\\text{ cm}^2$.`
: `La vue de face est un triangle isocèle de base $2 \\times ${f(r)} = ${f(2 * r)}\\text{ cm}$ et de hauteur $${h}\\text{ cm}$.\n$$\\mathcal{A} = \\frac{${f(2 * r)} \\times ${h}}{2} = ${f(A)}$$\nL'aire de la vue de face est $${f(A)}\\text{ cm}^2$.`,
_v: { k: 'G5.vueAire', kind, r, h }
});
};
const patronConeArc = () => {
const r = this.randChoice([2, 2.5, 3, 3.5, 4, 5, 6, 7, 8, 9]); const g = Math.ceil(r) + this.randInt(1, 8);
const La = 2 * Math.PI * r; if (this._h3b_edge(La, 1)) return patronConeArc();
return this._h3b_mk({
title: "Patron d'un cône : longueur de l'arc",
statement: `On construit le patron d'un cône de révolution de rayon de base $${f(r)}\\text{ cm}$ et de génératrice $${g}\\text{ cm}$. La surface latérale se déroule en un secteur de disque.\n**Quelle est la longueur de l'arc de ce secteur, en cm, arrondie au dixième ?**`,
answer: this._h3b_num(La, 1),
hint1: "En s'enroulant, l'arc du secteur fait exactement le tour de la base du cône.",
hint2: "Rappel : le périmètre d'un cercle de rayon $r$ est $2\\pi r$. Attention : le rayon du secteur (la génératrice) ne sert pas ici.",
solution: `L'arc s'enroule autour du cercle de base : sa longueur est le périmètre de la base.\n$$2 \\times \\pi \\times ${f(r)} = ${f(2 * r)}\\pi \\approx ${La.toFixed(1).replace('.', '{,}')}$$\nL'arc mesure environ $${La.toFixed(1).replace('.', '{,}')}\\text{ cm}$.`,
_v: { k: 'G5.patronConeArc', r }
});
};
const patronConeAngle = () => {
if (Math.random() < 0.5) {
const pairs = []; for (let gg = 5; gg <= 20; gg++) for (let rr = 2; rr < gg; rr++) if ((360 * rr) % gg === 0) pairs.push([rr, gg]);
const [r, g] = this.randChoice(pairs); const a = 360 * r / g;
return this._h3b_mk({
title: "Patron d'un cône : angle du secteur",
statement: `Un cône de révolution a pour rayon de base $${r}\\text{ cm}$ et pour génératrice $${g}\\text{ cm}$. Dans son patron, la surface latérale est un secteur de disque de rayon $${g}\\text{ cm}$.\n**Quelle est la mesure de l'angle de ce secteur, en degrés ?**`,
answer: this._h3b_num(a, 2),
hint1: "L'arc du secteur a pour longueur le périmètre de la base : il représente une fraction du cercle dont le rayon est la génératrice.",
hint2: `Ici, la fraction de cercle est $\\dfrac{${r}}{${g}}$ : multiplie-la par $360^\\circ$.`,
solution: `L'arc mesure le périmètre de la base : $2\\pi \\times ${r} = ${2 * r}\\pi$. Le cercle de rayon $${g}$ a pour périmètre $${2 * g}\\pi$. L'arc en représente donc $\\dfrac{${2 * r}\\pi}{${2 * g}\\pi} = \\dfrac{${r}}{${g}}$.\n$$\\dfrac{${r}}{${g}} \\times 360^\\circ = ${f(a)}^\\circ$$\nL'angle du secteur mesure $${f(a)}^\\circ$.`,
_v: { k: 'G5.patronConeAng', r, g }
});
}
const [x, y, z] = this.randChoice([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [12, 35, 37], [9, 40, 41]]), tailles = [0.5, 1, 1.5, 2, 3, 4, 5].filter((c) => c * z >= 5 && c * z <= 41), c = this.randChoice(tailles);
const [r, h] = (Math.random() < 0.5 ? [x, y] : [y, x]).map((u) => u * c), g = z * c;
const a = 360 * r / g; const entier = Number.isInteger(a); const aR = Math.round(a);
const quoi = r >= 3 && r <= 12 && h > r ? this.randChoice(['Un cône de révolution', 'Un chapeau en carton, en forme de cône de révolution,', 'Un cornet en papier, en forme de cône de révolution,']) : 'Un cône de révolution';
return this._h3b_mk({
title: "Patron d'un cône : génératrice et angle du secteur",
statement: `${quoi} a pour rayon de base $${f(r)}\\text{ cm}$ et pour hauteur $${f(h)}\\text{ cm}$. On construit son patron.\n**Quelle est la mesure de l'angle du secteur de disque${entier ? ', en degrés' : ', arrondie au degré'} ?**`,
answer: String(aR),
hint1: "Calcule d'abord la génératrice avec le théorème de Pythagore, puis compare le rayon de la base à la génératrice.",
hint2: `La génératrice $g$ vérifie $g^2 = ${f(r)}^2 + ${f(h)}^2$. L'angle du secteur vaut ensuite $\\dfrac{r}{g} \\times 360^\\circ$, où $r$ est le rayon de la base.`,
solution: `Dans le triangle rectangle formé par la hauteur, le rayon et la génératrice, d'après le théorème de Pythagore : $g^2 = ${f(r)}^2 + ${f(h)}^2 = ${f(r * r + h * h)}$, donc $g = ${f(g)}\\text{ cm}$.\nL'arc du secteur a pour longueur le périmètre de la base : il représente la fraction $\\dfrac{2\\pi \\times ${f(r)}}{2\\pi \\times ${f(g)}} = \\dfrac{${f(r)}}{${f(g)}}$ du cercle de rayon $${f(g)}$.\n$$\\dfrac{${f(r)}}{${f(g)}} \\times 360^\\circ ${entier ? '=' : '\\approx'} ${aR}^\\circ$$\nL'angle du secteur mesure ${entier ? '' : 'environ '}$${aR}^\\circ$.`,
_v: { k: 'G5.patronConeAng', r, h }
});
};
const fam = {
1: [natSection, volSolide, repere, fas, vueNature],
2: [secPave, secCyl, quelSommet, patronCyl, maison, vueAire(false), patronConeArc],
3: [secRed('pyr'), secRed('cone'), secDiag, coneCl, vueAire(true), patronConeAngle],
4: [verre, aquarium, petitePyr, vide]
};
const q = this._h3b_pick(fam[t]);
q.chapterId = 'G5'; q.tier = t;
return q;
},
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
generate5G2(tier = 1, mastery = 0) {
return this._h5_run('5G2', tier, mastery);
},
generate5G5(tier = 1, mastery = 0) {
return this._h5_run('5G5', tier, mastery);
},
generate4G3(tier = 1, mastery = 0) {
return this._h4_run('4G3', tier, mastery);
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
_h3b_dot(p, o = {}) {
const r = v => Math.round(v * 10) / 10;
return `<circle cx="${r(p.x)}" cy="${r(p.y)}" r="${o.r || 3}" fill="${o.c || 'var(--primary, #2563eb)'}" />`;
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
_h3b_fit(pts, w, h, pad = 30) {
const xs = pts.map(p => p.x), ys = pts.map(p => p.y);
const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
const sc = Math.min((w - 2 * pad) / ((x1 - x0) || 1), (h - 2 * pad) / ((y1 - y0) || 1));
const ox = (w - sc * (x1 - x0)) / 2, oy = (h - sc * (y1 - y0)) / 2;
return (x, y) => ({ x: ox + sc * (x - x0), y: h - (oy + sc * (y - y0)) });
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
_h3b_triples(maxC = 60, half = true) {
const prim = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41], [12, 35, 37]];
const out = [];
for (const p of prim) for (const k of (half ? [0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10] : [1, 2, 3, 4, 5, 6, 8, 10])) {
if (p[2] * k <= maxC) out.push(p.map(v => +(v * k).toFixed(2)));
}
return out;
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
},
_h3b_figPlani(lat, lon, label = 'M') {
const W = 320, H = 196, x0 = 44, y0 = 14, w = 260, h = 150;
const X = lo => x0 + (lo + 180) / 360 * w, Y = la => y0 + (90 - la) / 180 * h;
let s = `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="rgba(59, 130, 246, 0.06)" stroke="#94a3b8" stroke-width="1" />`;
for (let lo = -150; lo <= 150; lo += 30) s += this._h3b_ln({ x: X(lo), y: Y(90) }, { x: X(lo), y: Y(-90) }, { c: lo === 0 ? '#e11d48' : '#cbd5e1', w: lo === 0 ? 1.8 : 0.8 });
for (let la = -60; la <= 60; la += 30) s += this._h3b_ln({ x: X(-180), y: Y(la) }, { x: X(180), y: Y(la) }, { c: la === 0 ? 'var(--primary, #2563eb)' : '#cbd5e1', w: la === 0 ? 1.8 : 0.8 });
for (const la of [60, 30, 0, -30, -60]) s += this._h3b_tx(x0 - 4, Y(la) + 4, la === 0 ? '0°' : `${Math.abs(la)}° ${la > 0 ? 'N' : 'S'}`, { a: 'end', fs: 12, fw: 600, c: 'var(--text-muted, #5b6b7f)' });
for (const lo of [-120, -60, 0, 60, 120]) s += this._h3b_tx(X(lo), y0 + h + 14, lo === 0 ? '0°' : `${Math.abs(lo)}° ${lo > 0 ? 'E' : 'O'}`, { fs: 12, fw: 600, c: 'var(--text-muted, #5b6b7f)' });
s += this._h3b_tx(X(0), y0 - 4, 'Greenwich', { fs: 12, c: 'var(--fig-rouge, #dc2626)' }) + this._h3b_tx(X(-180) + 4, Y(0) - 4, 'Équateur', { a: 'start', fs: 12, c: 'var(--primary, #2563eb)' });
if (lat !== null) { const p = { x: X(lon), y: Y(lat) }; s += this._h3b_dot(p, { c: '#0f172a', r: 4 }) + this._h3b_tx(p.x + 7, p.y - 6, label, { a: 'start', fs: 13 }); }
const nb = x => `${Math.abs(x) / 30} carreau${Math.abs(x) > 30 ? 'x' : ''}`;
return this._h3b_svg(W, H, s, 320).replace('<svg ', `<svg role="img" aria-label="Planisphère quadrillé tous les 30 degrés, avec l'équateur et le méridien de Greenwich.${lat === null ? '' : ` Le point ${label} est ${nb(lat)} ${lat > 0 ? 'au-dessus' : 'au-dessous'} de l'équateur et ${nb(lon)} à ${lon > 0 ? 'droite' : 'gauche'} du méridien de Greenwich.`}" `);
},
_h3b_figSphere(lab) {
const c = { x: 150, y: 112 }, R = 82, d = 48, r = Math.sqrt(R * R - d * d);
const Hp = { x: c.x, y: c.y - d }, M = { x: c.x + r, y: c.y - d };
let s = `<circle cx="${c.x}" cy="${c.y}" r="${R}" fill="rgba(59, 130, 246, 0.06)" stroke="var(--text-main, #334155)" stroke-width="2" />`;
s += `<ellipse cx="${c.x}" cy="${c.y}" rx="${R}" ry="16" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4,3" />`;
s += `<ellipse cx="${Hp.x}" cy="${Hp.y}" rx="${Math.round(r)}" ry="12" fill="rgba(225, 29, 72, 0.08)" stroke="#e11d48" stroke-width="1.8" />`;
s += this._h3b_ln(c, Hp, { dash: '4,3', c: 'var(--primary, #2563eb)', w: 1.6 }) + this._h3b_ln(Hp, M, { c: '#e11d48', w: 1.8 }) + this._h3b_ln(c, M, { c: 'var(--primary, #2563eb)', w: 1.6 });
s += this._h3b_ra(Hp, M, c, 9);
s += this._h3b_dot(c, { c: '#0f172a' }) + this._h3b_dot(Hp, { c: '#0f172a' }) + this._h3b_dot(M, { c: '#0f172a' });
s += this._h3b_tx(c.x - 12, c.y + 6, 'O') + this._h3b_tx(Hp.x - 12, Hp.y - 15, 'H') + this._h3b_tx(M.x + 10, M.y - 4, 'M');
if (lab.OH) s += this.buildSvgPill(c.x - 30, (c.y + Hp.y) / 2, lab.OH, lab.OH.startsWith('?'));
if (lab.HM) s += this.buildSvgPill((Hp.x + M.x) / 2, Hp.y - 22, lab.HM, lab.HM.startsWith('?'));
if (lab.OM) s += this.buildSvgPill((c.x + M.x) / 2 + 34, (c.y + M.y) / 2 + 24, lab.OM, lab.OM.startsWith('?'));
const dit = ['OM', 'OH', 'HM'].filter(k => lab[k]).map(k => (lab[k].startsWith('?') ? `${k} est à trouver` : `${k} = ${lab[k].replace('R = ', '')}`)).join(', ');
return this._h3b_svg(300, 210, s, 280).replace('<svg ', `<svg role="img" aria-label="Sphère de centre O coupée par un plan. La section a pour centre H et passe par le point M. Le triangle OHM est rectangle en H : ${dit}." `);
},
_h3b_figPave(L, l, h, o = {}) {
[L, l, h] = [L, l, h].map(v => v ** 0.4);
const c = { A: [0, 0, 0], B: [L, 0, 0], C: [L, l, 0], D: [0, l, 0], E: [0, 0, h], F: [L, 0, h], G: [L, l, h], H: [0, l, h] };
const k = 0.55, ang = Math.PI / 6;
const pr = p => ({ x: p[0] + k * p[1] * Math.cos(ang), y: p[2] + k * p[1] * Math.sin(ang) });
const pts = Object.values(c).map(pr);
const fit = this._h3b_fit(pts, 300, 200, 34); const P = {}; for (const n in c) { const q = pr(c[n]); P[n] = fit(q.x, q.y); }
const vis = [['A', 'B'], ['B', 'C'], ['B', 'F'], ['C', 'G'], ['E', 'F'], ['F', 'G'], ['G', 'H'], ['H', 'E'], ['A', 'E']];
const hid = [['A', 'D'], ['D', 'C'], ['D', 'H']];
let s = '';
if (o.poly) s += this._h3b_pg(o.poly.map(n => P[n]), { c: '#e11d48', fill: 'rgba(225, 29, 72, 0.18)', w: 1.6 });
for (const [a, b] of hid) s += this._h3b_ln(P[a], P[b], { c: '#94a3b8', w: 1.3, dash: '4,3' });
for (const [a, b] of vis) s += this._h3b_ln(P[a], P[b], { w: 1.8 });
const G = { x: (P.A.x + P.G.x) / 2, y: (P.A.y + P.G.y) / 2 };
for (const n in P) s += n === 'F' ? this._h3b_tx(P.F.x - 9, P.F.y + 15, n, { fs: 12 }) : n === 'D' ? this._h3b_tx(P.D.x + 10, P.D.y - 6, n, { fs: 12 }) : this._h3b_lbl(P[n], G, n, { d: 11, fs: 12 });
if (o.dims) s += this._h3b_side(P.A, P.B, G, o.dims[0]) + this._h3b_side(P.B, P.C, G, o.dims[1]) + this._h3b_side(P.C, P.G, G, o.dims[2]);
if (o.axes) s += this._h3b_tx((P.A.x + P.B.x) / 2, P.A.y + 30, 'x →', { fs: 11, c: '#64748b' }) + this._h3b_tx(P.A.x - 18, (P.A.y + P.E.y) / 2, 'z', { fs: 11, c: '#64748b' }) + this._h3b_tx((P.A.x + P.D.x) / 2 - 10, (P.A.y + P.D.y) / 2 - 2, 'y', { fs: 11, c: '#64748b' });
return this._h3b_svg(320, 200, s, 320).replace('<svg ', `<svg role="img" aria-label="Pavé droit ABCDEFGH en perspective, de base ABCD, E au-dessus de A.${o.dims ? ` AB = ${o.dims[0]}, BC = ${o.dims[1]}, AE = ${o.dims[2]}.` : ''}${o.axes ? ' Repère d\'origine A : x suivant AB, y suivant AD, z suivant AE.' : ''}${o.poly ? ` Section ${o.poly.join('')} en rouge.` : ''}" `);
},
_h3b_figCone(kind, frac, lab = {}) {
const S = { x: 150, y: lab.bas ? 168 : 22 }, by = 190 - S.y; let s = '';
if (kind === 'cone') {
const R = 82; const yy = S.y + frac * (by - S.y), rr = R * frac;
s += `<ellipse cx="150" cy="${by}" rx="${R}" ry="18" fill="rgba(59, 130, 246, 0.06)" stroke="var(--text-main, #334155)" stroke-width="1.8" />`;
s += this._h3b_ln(S, { x: 150 - R, y: by }, { w: 1.8 }) + this._h3b_ln(S, { x: 150 + R, y: by }, { w: 1.8 });
s += `<ellipse cx="150" cy="${yy.toFixed(1)}" rx="${rr.toFixed(1)}" ry="${(18 * frac).toFixed(1)}" fill="rgba(225, 29, 72, 0.15)" stroke="#e11d48" stroke-width="1.8" />`;
s += this._h3b_ln(S, { x: 150, y: by }, { dash: '4,3', c: 'var(--primary, #2563eb)', w: 1.4 }) + this._h3b_ln({ x: 150, y: by }, { x: 150 + R, y: by }, { dash: '4,3', c: '#64748b', w: 1.2 });
s += this._h3b_ln({ x: 150, y: yy }, { x: 150 + rr, y: yy }, { dash: '3,3', c: '#e11d48', w: 1.2 });
s += this._h3b_tx(150, S.y + (lab.bas ? 17 : -6), 'S') + this._h3b_tx(140, by + 4, 'O', { fs: 12 }) + this._h3b_tx(141, yy + 4, "O'", { fs: 12, c: '#e11d48' });
if (lab.R) s += this.buildSvgPill(150 + R / 2, by + 26, lab.R);
if (lab.r) s += this.buildSvgPill(150 + rr / 2 + 26, yy - 12, lab.r, lab.r.startsWith('?'));
} else {
const B = [{ x: 62, y: 168 }, { x: 196, y: 168 }, { x: 246, y: 128 }, { x: 112, y: 128 }];
const top = { x: 154, y: 22 }; const sec = B.map(p => ({ x: top.x + frac * (p.x - top.x), y: top.y + frac * (p.y - top.y) }));
s += this._h3b_pg(sec, { c: '#e11d48', fill: 'rgba(225, 29, 72, 0.15)', w: 1.6 });
s += this._h3b_ln(B[0], B[1], { w: 1.8 }) + this._h3b_ln(B[1], B[2], { w: 1.8 }) + this._h3b_ln(B[2], B[3], { c: '#94a3b8', w: 1.2, dash: '4,3' }) + this._h3b_ln(B[3], B[0], { c: '#94a3b8', w: 1.2, dash: '4,3' });
s += this._h3b_ln(top, B[0], { w: 1.8 }) + this._h3b_ln(top, B[1], { w: 1.8 }) + this._h3b_ln(top, B[2], { w: 1.8 }) + this._h3b_ln(top, B[3], { c: '#94a3b8', w: 1.2, dash: '4,3' });
s += this._h3b_tx(top.x, top.y - 6, 'S');
['A', 'B', 'C', 'D'].forEach((n, i) => { s += this._h3b_lbl(B[i], { x: 154, y: 148 }, n, { fs: 12 }); });
if (lab.R) s += this.buildSvgPill(129, 186, lab.R);
if (lab.r) s += this.buildSvgPill((sec[0].x + sec[1].x) / 2 - 40, (sec[0].y + sec[1].y) / 2 + 2, lab.r, lab.r.startsWith('?'));
}
return this._h3b_svg(300, kind === 'cone' && lab.R ? 214 : 200, s, 280).replace('<svg ', `<svg role="img" aria-label="${kind === 'cone' ? `Cône de sommet S${lab.bas ? ', pointe en bas' : ''}, de base un disque de centre O` : 'Pyramide de sommet S à base carrée ABCD'}, avec une section parallèle à la base, en rouge.${lab.R ? ` ${kind === 'cone' ? 'Rayon' : 'Côté'} de la base : ${lab.R}.` : ''}${lab.r ? ` Section : ${lab.r}.` : ''}" `);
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
},
_h4_svgGrid(pts, polys = [], xmin = -6, xmax = 6, ymin = -5, ymax = 5) {
const u = 22, W = (xmax - xmin) * u, H = (ymax - ymin) * u;
const X = x => (x - xmin) * u, Y = y => (ymax - y) * u;
let s = `<svg viewBox="-20 -20 ${W + 40} ${H + 40}" width="${Math.min(360, W + 40)}" style="max-width:100%;display:block;margin:0.5rem auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Repère quadrillé">`;
for (let x = xmin; x <= xmax; x++) s += `<line x1="${X(x)}" y1="0" x2="${X(x)}" y2="${H}" stroke="#cbd5e1" stroke-width="${x === 0 ? 1.6 : 0.6}"/>`;
for (let y = ymin; y <= ymax; y++) s += `<line x1="0" y1="${Y(y)}" x2="${W}" y2="${Y(y)}" stroke="#cbd5e1" stroke-width="${y === 0 ? 1.6 : 0.6}"/>`;
if (xmin <= 0 && xmax >= 0 && ymin <= 0 && ymax >= 0) {
s += `<text x="${X(0) - 10}" y="${Y(0) + 13}" font-size="11" fill="#64748b">0</text><text x="${X(1) - 3}" y="${Y(0) + 13}" font-size="11" fill="#64748b">1</text><text x="${X(0) - 10}" y="${Y(1) + 4}" font-size="11" fill="#64748b">1</text>`;
}
for (const pl of polys) {
const d = pl.p.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ');
s += `<${pl.closed ? 'polygon' : 'polyline'} points="${d}" fill="${pl.fill || 'none'}" stroke="${pl.c || '#2563eb'}" stroke-width="2"${pl.dash ? ' stroke-dasharray="5 4"' : ''}/>`;
}
for (const p of pts) {
s += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="3.5" fill="${p.c || '#0f172a'}"/><text x="${X(p.x) + 5}" y="${Y(p.y) - 6}" font-size="14" font-weight="bold" fill="${p.c || '#0f172a'}">${p.n}</text>`;
}
return s + '</svg>';
},
_h4_cfg4G3() {
const CONS = '**Propriété** : une translation conserve les longueurs, les angles, les aires, le parallélisme et les milieux : l\'image d\'une figure est une figure superposable.';
const DEF = 'Une translation fait glisser tous les points dans la même direction, dans le même sens et de la même longueur. Dans un repère, elle ajoute à chaque point le même décalage en abscisse et le même décalage en ordonnée.';
return {
bw: [1, 2, 1, 0.6],
h2: CONS,
patch: [
[/Conservation de la distance/, { h1: 'Une lettre et la même lettre avec un prime désignent un point et son image : repère le côté de départ qui correspond au côté demandé.', h2: CONS }],
[/Conservation des angles/, { h1: 'Une lettre et la même lettre avec un prime désignent un point et son image : repère l\'angle de départ qui correspond à l\'angle demandé.', h2: CONS }],
[/Conservation de l'aire/, { h1: 'L\'image d\'une figure par translation est superposable à la figure de départ : calcule l\'aire du rectangle de départ.', h2: CONS }],
[/Image d'un point par une translation \(repère\)/, { h1: 'Calcule le décalage en abscisse et en ordonnée pour passer du premier point au deuxième, puis applique ce même décalage au troisième point.', h2: DEF }],
[/Nature du quadrilatère/, { h1: 'Les segments joignant chaque point à son image sont parallèles, de même longueur et de même sens.', h2: '**Propriété** : si une translation transforme un premier point en un deuxième, et un troisième point en un quatrième, alors ces quatre points (pris dans l\'ordre point, image, image, point) forment un parallélogramme.' }],
[/Image d'une droite/, { h1: 'Une translation fait glisser tous les points dans la même direction : la direction de la droite change-t-elle ?', h2: CONS }],
[/Glissement d'une translation/, { h1: 'Une translation fait glisser une figure sans la tourner ni la déformer : compare le déplacement de chaque point.', h2: 'Tous les points d\'une figure subissent exactement le même déplacement que celui qui mène un point à son image.' }],
[/Image d'un cercle et parallélogramme/, { h1: 'Les points $O$ et $M$ ont glissé de la même façon : quelle est la nature du quadrilatère $OO\'M\'M$ ?', h2: 'C\'est un parallélogramme : un de ses côtés a la longueur du glissement et un autre est un rayon du cercle.' }],
[/Image du milieu/, { h1: 'Les points $A$ et $I$ ont glissé de la même façon : quelle est la nature du quadrilatère $AII\'A\'$ ?', h2: 'C\'est un parallélogramme : un de ses côtés est la moitié du segment $[AB]$ et un autre a la longueur du glissement.' }],
[/Périmètre d'un parallélogramme formé/, { h1: 'Deux sommets du triangle ont glissé de la même façon : quelle est la nature du quadrilatère dont on cherche le périmètre ?', h2: 'C\'est un parallélogramme : un de ses côtés est un côté du triangle et un autre a la longueur du glissement.' }],
[/Coordonnées et translation/, { h1: 'Ajoute le décalage horizontal à l\'abscisse et le décalage vertical à l\'ordonnée.', h2: DEF }],
[/coordonnées négatives/, { h1: 'Un décalage vers la gauche diminue l\'abscisse ; un décalage vers le haut augmente l\'ordonnée.', h2: DEF }],
[/Translation de points relatifs/, { h1: 'Ajoute à chaque coordonnée le décalage correspondant, en respectant les règles d\'addition des nombres relatifs.', h2: DEF }],
[/Retrouver les coordonnées de départ/, { h1: 'Pour revenir au point de départ, on fait le déplacement inverse : on retranche chaque décalage.', h2: `${DEF} La translation inverse annule ce décalage.` }]
]
};
},
_h4_base4G3(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const vtype = this.randChoice(['length_conserv', 'angle_conserv', 'area_conserv']);
const [X, Y, Z, W] = this.shuffle('ABCDEFGHIJKLMNPRSTUV'.split('')).slice(0, 4);
if (vtype === 'length_conserv') {
let a, b, c;
do { a = this.randInt(3, 12); b = this.randInt(3, 12, [a]); c = this.randInt(3, 12, [a, b]); } while (a + b <= c || a + c <= b || b + c <= a);
const [nom, L] = this.randChoice([[`${X}${Y}`, a], [`${Y}${Z}`, b], [`${X}${Z}`, c]]);
const nomI = `${nom[0]}'${nom[1]}'`;
return {
chapterId: '4G3',
tier: 1,
title: "Conservation de la distance par translation (4ème)",
statement: `Le triangle $${X}'${Y}'${Z}'$ est l'image du triangle $${X}${Y}${Z}$ par une translation. On sait que $${X}${Y} = ${a}\\text{ cm}$, $${Y}${Z} = ${b}\\text{ cm}$ et $${X}${Z} = ${c}\\text{ cm}$.\n**Quelle est la longueur $${nomI}$ en cm ?**`,
type: "exact",
answer: String(L),
solution: `La translation transforme le côté $[${nom}]$ en le côté $[${nomI}]$ et elle conserve les longueurs, donc $${nomI} = ${nom} = ${L}\\text{ cm}$.`
};
} else if (vtype === 'angle_conserv') {
let a, b;
do { a = this.randInt(25, 110); b = this.randInt(25, 110, [a]); } while (a + b >= 165);
const [nom, nomI, val] = this.randChoice([[`${X}${Y}${Z}`, `${X}'${Y}'${Z}'`, a], [`${Y}${Z}${X}`, `${Y}'${Z}'${X}'`, b]]);
return {
chapterId: '4G3',
tier: 1,
title: "Conservation des angles par translation (4ème)",
statement: `Le triangle $${X}'${Y}'${Z}'$ est l'image du triangle $${X}${Y}${Z}$ par une translation. On sait que $\\widehat{${X}${Y}${Z}} = ${a}^\\circ$ et $\\widehat{${Y}${Z}${X}} = ${b}^\\circ$.\n**Quelle est la mesure de l'angle $\\widehat{${nomI}}$ en degrés ?**`,
type: "exact",
answer: String(val),
solution: `La translation transforme l'angle $\\widehat{${nom}}$ en l'angle $\\widehat{${nomI}}$ et elle conserve les mesures d'angles, donc $\\widehat{${nomI}} = ${val}^\\circ$.`
};
} else {
const L = this.randInt(4, 12), l = this.randInt(2, L - 1);
return {
chapterId: '4G3',
tier: 1,
title: "Conservation de l'aire par translation (4ème)",
statement: `Le rectangle $${X}'${Y}'${Z}'${W}'$ est l'image du rectangle $${X}${Y}${Z}${W}$ par une translation. On sait que $${X}${Y} = ${L}\\text{ cm}$ et $${Y}${Z} = ${l}\\text{ cm}$.\n**Quelle est l'aire du rectangle $${X}'${Y}'${Z}'${W}'$ en $\\text{cm}^2$ ?**`,
type: "exact",
answer: String(L * l),
solution: `L'aire du rectangle $${X}${Y}${Z}${W}$ est $${L} \\times ${l} = ${L * l}\\text{ cm}^2$. La translation conserve les aires, donc l'aire du rectangle image est aussi $${L * l}\\text{ cm}^2$.`
};
}
} else if (t === 2) {
const vtype = this.randChoice(['coords', 'quad_parall', 'parallel_lines', 'vector_chars']);
if (vtype === 'coords') {
const [P1, P2, P3, P4] = this.randChoice([['A', 'B', 'C', 'D'], ['E', 'F', 'G', 'H'], ['M', 'N', 'P', 'Q'], ['R', 'S', 'T', 'U']]);
const xa = this.randInt(-6, 6), ya = this.randInt(-6, 6);
let dx, dy;
do { dx = this.randInt(-7, 7); dy = this.randInt(-7, 7); } while (dx === 0 && dy === 0);
const xc = this.randInt(-6, 6), yc = this.randInt(-6, 6);
const xd = xc + dx, yd = yc + dy;
const pt = (x, y) => `(${x}~;~${y})`;
const rel = (v) => (v < 0 ? `(${v})` : `${v}`);
return {
chapterId: '4G3',
tier: 2,
title: "Image d'un point par une translation (repère)",
statement: `Dans un repère, on donne $${P1}${pt(xa, ya)}$, $${P2}${pt(xa + dx, ya + dy)}$ et $${P3}${pt(xc, yc)}$.\nLe point $${P4}$ est l'image de $${P3}$ par la translation qui transforme $${P1}$ en $${P2}$.\n**Quelles sont les coordonnées de $${P4}$ ?** (format : x;y)`,
type: "exact",
answer: `(${xd};${yd})`,
hint1: `Pour aller de $${P1}$ à $${P2}$, on se déplace de $${dx}$ en abscisse et de $${dy}$ en ordonnée. Applique le même déplacement à $${P3}$.`,
solution: `Déplacement de $${P1}$ vers $${P2}$ : $${xa + dx} - ${rel(xa)} = ${dx}$ en abscisse et $${ya + dy} - ${rel(ya)} = ${dy}$ en ordonnée.\nOn applique ce déplacement à $${P3}$ :\n$$x_{${P4}} = ${xc} + ${rel(dx)} = ${xd} \\quad \\text{et} \\quad y_{${P4}} = ${yc} + ${rel(dy)} = ${yd}$$\nDonc $${P4}${pt(xd, yd)}$.`
};
} else if (vtype === 'quad_parall') {
const [qa, qb, qc, qd] = this.shuffle('ABCDEFGHIJKLMNPRSTUV'.split('')).slice(0, 4);
const quad = { a: qa, b: qb, c: qc, d: qd, name: `${qa}${qb}${qd}${qc}` };
const askName = this.randInt(0, 3) === 0;
const nature = this.randInt(0, 2);
const natures = ["Un parallélogramme, sans autre précision", "Un losange", "Un rectangle", "Un trapèze qui n'est pas un parallélogramme"];
const ansQ = askName ? quad.name : natures[nature];
const opts = this.shuffle(askName
? [quad.name, `${qa}${qb}${qc}${qd}`, `${qa}${qc}${qb}${qd}`, `${qa}${qd}${qb}${qc}`]
: natures.slice());
return {
chapterId: '4G3',
tier: 2,
title: "Nature du quadrilatère formé par translation (4ème)",
statement: askName
? `Le point $${quad.d}$ est l'image du point $${quad.c}$ par la translation qui transforme $${quad.a}$ en $${quad.b}$ (les quatre points ne sont pas alignés).\n**Quel quadrilatère est un parallélogramme ?**`
: `Les points $${quad.a}$, $${quad.b}$ et $${quad.c}$ ne sont pas alignés${['', `, et $${quad.a}${quad.b} = ${quad.a}${quad.c}$`, `, et l'angle $\\widehat{${quad.b}${quad.a}${quad.c}}$ est droit`][nature]}. Si le point $${quad.d}$ est l'image du point $${quad.c}$ par la translation qui transforme $${quad.a}$ en $${quad.b}$, que peut-on dire de plus précis sur le quadrilatère $${quad.name}$ ?`,
type: "mcq",
options: opts,
answer: ansQ,
correctIndex: opts.indexOf(ansQ),
hint1: `Les segments [${quad.a}${quad.b}] et [${quad.c}${quad.d}] sont parallèles, de même sens et de même longueur.`,
solution: `La translation qui transforme $${quad.a}$ en $${quad.b}$ transforme $${quad.c}$ en $${quad.d}$ : les segments $[${quad.a}${quad.b}]$ et $[${quad.c}${quad.d}]$ sont parallèles, de même longueur, et « vont dans le même sens ». Le quadrilatère $${quad.name}$ est donc un **parallélogramme**.${askName ? '' : ['\nOn ne sait rien de plus sur ses côtés ni sur ses angles.', `\nDeux côtés qui se suivent, $[${quad.a}${quad.b}]$ et $[${quad.a}${quad.c}]$, ont la même longueur : c\'est un **losange**.`, `\nIl a un angle droit : c\'est un **rectangle**.`][nature]}${askName ? `\nAttention à l'ordre des sommets : dans $${quad.name}$, $[${quad.a}${quad.b}]$ et $[${quad.d}${quad.c}]$ sont des côtés opposés ; $${qa}${qb}${qc}${qd}$ serait un quadrilatère croisé.` : ''}`
};
} else if (vtype === 'parallel_lines') {
const [pa, pb, pe] = this.shuffle('ABCDEFGHIJKLMNPRSTUV'.split('')).slice(0, 3);
const md = this.randChoice(['gen', 'contient', 'para', 'perp', 'sec']);
if (md !== 'gen') {
const conf = md === 'contient' || md === 'para';
const pos = { contient: `passe par les points $${pa}$ et $${pb}$`, para: `est parallèle à la droite $(${pa}${pb})$ et ne passe pas par $${pa}$`, perp: `est perpendiculaire à la droite $(${pa}${pb})$`, sec: `coupe la droite $(${pa}${pb})$ en un point $${pe}$ sans lui être perpendiculaire` }[md];
const ansD = conf ? "Confondues" : "Parallèles et distinctes";
const opts = this.shuffle(["Confondues", "Parallèles et distinctes", "Perpendiculaires", "Sécantes en un point"]);
return {
chapterId: '4G3',
tier: 2,
title: "Image d'une droite par translation (4ème)",
statement: `La droite $(d)$ ${pos}. On construit son image $(d')$ par la translation qui transforme $${pa}$ en $${pb}$.\n**Quelle est la position des droites $(d)$ et $(d')$ ?**`,
type: "mcq",
options: opts,
answer: ansD,
correctIndex: opts.indexOf(ansD),
hint1: `La translation fait glisser chaque point dans la direction de $(${pa}${pb})$. Un point de $(d)$ reste-t-il sur $(d)$ ?`,
solution: conf
? `La translation fait glisser les points parallèlement à $(${pa}${pb})$. Comme $(d)$ a la même direction que $(${pa}${pb})$, chaque point de $(d)$ glisse **le long de** $(d)$ : l'image $(d')$ est la droite $(d)$ elle-même.\n**Conclusion** : les droites sont **confondues**.`
: `L'image d'une droite par une translation est une droite parallèle. Ici, $(d)$ n'a pas la direction de $(${pa}${pb})$ : chaque point de $(d)$ quitte la droite $(d)$, donc $(d')$ est distincte de $(d)$.\n**Conclusion** : les droites sont **parallèles et distinctes**.`
};
}
const opts = this.shuffle([
"Parallèle à la droite de départ",
"Perpendiculaire à la droite de départ",
"Sécante avec un angle de 45°",
"Identique obligatoirement"
]);
return {
chapterId: '4G3',
tier: 2,
title: "Image d'une droite par translation (4ème)",
statement: `Par une translation, quelle est la position relative d'une droite et de son image ?`,
type: "mcq",
options: opts,
answer: "Parallèle à la droite de départ",
correctIndex: opts.indexOf("Parallèle à la droite de départ"),
hint1: "La translation conserve la direction.",
solution: "L'image d'une droite par une translation est une droite qui lui est parallèle (éventuellement confondue avec elle, si la translation se fait dans la direction de la droite)."
};
} else {
const [ta, tb, tm] = this.shuffle('ABCDEFGHIJKLMNPRSTUV'.split('')).slice(0, 3);
const md = this.randInt(0, 2);
if (md > 0) {
const L = this.randInt(2, 15) + (this.randInt(0, 1) ? 0.5 : 0), Ls = this._h5_n(L);
const ansC = md === 1 ? `De $${ta}$ vers $${tb}$` : `$${Ls}$ cm`;
const dis = md === 1
? [`De $${tb}$ vers $${ta}$`, `De $${tm}$ vers $${ta}$`, `Cela dépend de la position de $${tm}$`]
: [`$${this._h5_n(2 * L)}$ cm`, `$${this._h5_n(L / 2)}$ cm`, `Cela dépend de la position de $${tm}$`];
const opts = this.shuffle([ansC, ...dis]);
return {
chapterId: '4G3',
tier: 2,
title: "Glissement d'une translation (4ème)",
statement: md === 1
? `On considère la translation qui transforme $${ta}$ en $${tb}$. Le point $${tm}$ est déplacé parallèlement à $(${ta}${tb})$.\n**Dans quel sens ?**`
: `On considère la translation qui transforme $${ta}$ en $${tb}$, avec $${ta}${tb} = ${Ls}$ cm.\n**De quelle longueur le point $${tm}$ est-il déplacé ?**`,
type: "mcq",
options: opts,
answer: ansC,
correctIndex: opts.indexOf(ansC),
hint1: "Tous les points glissent de la même façon : même direction, même sens et même longueur que de $" + ta + "$ à $" + tb + "$.",
solution: md === 1
? `La translation qui transforme $${ta}$ en $${tb}$ fait glisser **tous** les points dans la direction de $(${ta}${tb})$, **dans le sens de $${ta}$ vers $${tb}$**.`
: `La translation fait glisser **tous** les points de la même longueur, égale à $${ta}${tb} = ${Ls}$ cm : le point $${tm}$ est donc déplacé de **$${Ls}$ cm**, quelle que soit sa position.`
};
}
const good = "Dans la même direction, dans le même sens et de la même longueur";
const opts = this.shuffle([
good,
"En tournant tous autour d'un même point",
"En passant de l'autre côté d'une même droite",
"En s'éloignant d'un même point selon un même rapport"
]);
return {
chapterId: '4G3',
tier: 2,
title: "Glissement d'une translation (4ème)",
statement: `Lors d'une translation, comment se déplacent tous les points d'une figure ?`,
type: "mcq",
options: opts,
answer: good,
correctIndex: opts.indexOf(good),
solution: "Une translation fait glisser une figure sans la tourner ni la déformer : tous ses points se déplacent **dans la même direction, dans le même sens et de la même longueur**."
};
}
} else if (t === 3) {
const vtype = this.randChoice(['circle_trans', 'midpoint_trans', 'perim_trans']);
if (vtype === 'circle_trans') {
const r = this.randInt(3, 12), d = this.randInt(5, 15, [r]);
const [U, V] = this.shuffle('ABCDEFGHIJKLNPRSTUV'.split('')).slice(0, 2);
const p = 2 * (r + d);
return {
chapterId: '4G3',
tier: 3,
title: "Image d'un cercle et parallélogramme (4ème)",
statement: `Un cercle de centre $O$ et de rayon $${r}\\text{ cm}$ a pour image, par la translation qui transforme $${U}$ en $${V}$, un cercle de centre $O'$. On sait que $${U}${V} = ${d}\\text{ cm}$. Soit $M$ un point du cercle qui n'est pas sur la droite $(OO')$, et $M'$ son image.\n**Quel est le périmètre du quadrilatère $OO'M'M$ en cm ?**`,
type: "exact",
answer: String(p),
solution: `$O'$ et $M'$ sont les images de $O$ et de $M$ par la même translation, donc $OO'M'M$ est un parallélogramme (non aplati, car $M$ n'est pas sur $(OO')$).\nLe côté $[OO']$ a la longueur du glissement : $OO' = ${U}${V} = ${d}\\text{ cm}$. Le côté $[OM]$ est un rayon : $OM = ${r}\\text{ cm}$.\n$$\\text{Périmètre} = 2 \\times (${d} + ${r}) = ${p}\\text{ cm}$$`
};
} else if (vtype === 'midpoint_trans') {
const l = this.randInt(4, 12) * 2, d = this.randInt(3, 15, [l / 2]);
const p = l + 2 * d;
return {
chapterId: '4G3',
tier: 3,
title: "Image du milieu d'un segment (4ème)",
statement: `Soit un segment $[AB]$ de longueur $${l}\\text{ cm}$ et $I$ son milieu. Une translation transforme $A$ en $A'$, $B$ en $B'$ et $I$ en $I'$. On sait que $AA' = ${d}\\text{ cm}$ et que $A'$ n'est pas sur la droite $(AB)$.\n**Quel est le périmètre du quadrilatère $AII'A'$ en cm ?**`,
type: "exact",
answer: String(p),
solution: `$A'$ et $I'$ sont les images de $A$ et de $I$ par la même translation, donc $AII'A'$ est un parallélogramme (non aplati, car $A'$ n'est pas sur $(AB)$).\nComme $I$ est le milieu de $[AB]$ : $AI = \\frac{${l}}{2} = ${l / 2}\\text{ cm}$. Le côté $[AA']$ mesure $${d}\\text{ cm}$.\n$$\\text{Périmètre} = 2 \\times (${l / 2} + ${d}) = ${p}\\text{ cm}$$`
};
} else {
let a, b, c;
do { a = this.randInt(4, 12); b = this.randInt(4, 12, [a]); c = this.randInt(4, 12, [a, b]); } while (a + b <= c || a + c <= b || b + c <= a);
const d = this.randInt(3, 15, [a, b, c]);
const [P, R, L] = this.randChoice([['A', 'B', a], ['B', 'C', b], ['A', 'C', c]]);
const per = 2 * (L + d);
return {
chapterId: '4G3',
tier: 3,
title: "Périmètre d'un parallélogramme formé par une translation (4ème)",
statement: `Le triangle $A'B'C'$ est l'image du triangle $ABC$ par une translation. On sait que $AB = ${a}\\text{ cm}$, $BC = ${b}\\text{ cm}$, $AC = ${c}\\text{ cm}$ et $AA' = ${d}\\text{ cm}$. La droite $(AA')$ n'est parallèle à aucun côté du triangle.\n**Quel est le périmètre du quadrilatère $${P}${R}${R}'${P}'$ en cm ?**`,
type: "exact",
answer: String(per),
solution: `$${P}'$ et $${R}'$ sont les images de $${P}$ et de $${R}$ par la même translation, donc $${P}${R}${R}'${P}'$ est un parallélogramme (non aplati, car $(AA')$ n'est pas parallèle à $(${P}${R})$).\nLe côté $[${P}${P}']$ a la longueur du glissement : $${P}${P}' = ${d}\\text{ cm}$. De plus, $${P}${R} = ${L}\\text{ cm}$.\n$$\\text{Périmètre} = 2 \\times (${L} + ${d}) = ${per}\\text{ cm}$$`
};
}
} else {
const vtype = this.randChoice(['coord_pos', 'coord_neg', 'coord_relatifs', 'coord_preimage']);
if (vtype === 'coord_pos') {
const dx = this.randInt(2, 6);
const dy = this.randInt(2, 6);
const x = this.randInt(1, 6);
const y = this.randInt(1, 6);
const xImg = x + dx;
const yImg = y + dy;
return {
chapterId: '4G3',
tier: 4,
title: "Défi : Coordonnées et translation (4ème)",
statement: `Dans un repère, une translation décale les points de $+${dx}$ en abscisse et $+${dy}$ en ordonnée.\n\n**Quelles sont les coordonnées du point image $M'$ de $M(${x} ; ${y})$ ?** *(Format attendu : $(x ; y)$)*`,
type: "exact",
answer: `(${xImg};${yImg})`,
hint1: "On applique chaque décalage à l'abscisse et à l'ordonnée : $x' = x + dx$ et $y' = y + dy$.",
hint2: `Pour l'abscisse : $${x} + ${dx} = ${xImg}$. Pour l'ordonnée : $${y} + ${dy} = ${yImg}$. Note ta réponse sous la forme $(${xImg} ; ${yImg})$.`,
solution: `On applique les décalages de la translation aux coordonnées de $M(${x} ; ${y})$ :\n- Abscisse : $$x' = ${x} + ${dx} = ${xImg}$$\n- Ordonnée : $$y' = ${y} + ${dy} = ${yImg}$$\nLes coordonnées du point image sont donc **$M'(${xImg} ; ${yImg})$**.`
};
} else if (vtype === 'coord_neg') {
const dx = this.randInt(2, 5);
const dy = this.randInt(2, 5);
const x = this.randInt(4, 9);
const y = this.randInt(3, 8);
const xImg = x - dx;
const yImg = y + dy;
return {
chapterId: '4G3',
tier: 4,
title: "Défi : Translation avec coordonnées négatives (4ème)",
statement: `Dans un repère, une translation décale les points de $-${dx}$ en abscisse et $+${dy}$ en ordonnée.\n\n**Quelles sont les coordonnées du point image $A'$ de $A(${x} ; ${y})$ ?** *(Format attendu : $(x ; y)$)*`,
type: "exact",
answer: `(${xImg};${yImg})`,
hint1: "On retranche le décalage à l'abscisse et on ajoute le décalage à l'ordonnée.",
hint2: `Pour l'abscisse : $${x} - ${dx} = ${xImg}$. Pour l'ordonnée : $${y} + ${dy} = ${yImg}$. Écris ta réponse sous la forme $(${xImg} ; ${yImg})$.`,
solution: `On applique les décalages de la translation aux coordonnées de $A(${x} ; ${y})$ :\n- Abscisse : $$x' = ${x} - ${dx} = ${xImg}$$\n- Ordonnée : $$y' = ${y} + ${dy} = ${yImg}$$\nLes coordonnées du point image sont donc **$A'(${xImg} ; ${yImg})$**.`
};
} else if (vtype === 'coord_relatifs') {
const dx = this.randChoice([-5, -4, -3, -2, 2, 3, 4, 5]);
const dy = this.randChoice([-5, -4, -3, -2, 2, 3, 4, 5]);
const x = this.randInt(-5, 6);
const y = this.randInt(-4, 7);
const xImg = x + dx;
const yImg = y + dy;
const dxStr = dx >= 0 ? `+${dx}` : `${dx}`;
const dyStr = dy >= 0 ? `+${dy}` : `${dy}`;
return {
chapterId: '4G3',
tier: 4,
title: "Défi : Translation de points relatifs (4ème)",
statement: `Dans un repère, une translation décale les points de $${dxStr}$ en abscisse et $${dyStr}$ en ordonnée.\n\n**Quelles sont les coordonnées du point image $B'$ de $B(${x} ; ${y})$ ?** *(Format attendu : $(x ; y)$)*`,
type: "exact",
answer: `(${xImg};${yImg})`,
hint1: "Ajoute algébriquement chaque décalage (attention aux signes des relatifs).",
hint2: `Pour l'abscisse : $${x} + (${dx}) = ${xImg}$. Pour l'ordonnée : $${y} + (${dy}) = ${yImg}$. Réponds sous la forme $(${xImg} ; ${yImg})$.`,
solution: `On applique les règles d'addition des nombres relatifs aux coordonnées de $B(${x} ; ${y})$ :\n- Abscisse : $$x' = ${x} + (${dx}) = ${xImg}$$\n- Ordonnée : $$y' = ${y} + (${dy}) = ${yImg}$$\nLe point image est donc **$B'(${xImg} ; ${yImg})$**.`
};
} else {
const dx = this.randInt(2, 6);
const dy = this.randInt(2, 6);
const xFinal = this.randInt(5, 12);
const yFinal = this.randInt(4, 11);
const xStart = xFinal - dx;
const yStart = yFinal - dy;
return {
chapterId: '4G3',
tier: 4,
title: "Défi : Retrouver les coordonnées de départ (4ème)",
statement: `Une translation décale les points de $+${dx}$ en abscisse et $+${dy}$ en ordonnée. L'image d'un point $P$ par cette translation est le point $P'(${xFinal} ; ${yFinal})$.\n\n**Quelles étaient les coordonnées initiales du point $P$ ?** *(Format attendu : $(x ; y)$)*`,
type: "exact",
answer: `(${xStart};${yStart})`,
hint1: "Pour retrouver le point de départ, effectue la transformation inverse en soustrayant chaque décalage.",
hint2: `Abscisse de départ : $${xFinal} - ${dx} = ${xStart}$. Ordonnée de départ : $${yFinal} - ${dy} = ${yStart}$.`,
solution: `Pour retrouver le point initial $P$, on applique la transformation inverse (en retranchant les décalages de la translation) :\n- Abscisse : $$x = ${xFinal} - ${dx} = ${xStart}$$\n- Ordonnée : $$y = ${yFinal} - ${dy} = ${yStart}$$\nLes coordonnées initiales du point étaient donc **$P(${xStart} ; ${yStart})$**.`
};
}
}
},
_h4_fams4G3(t) {
const Q = o => this._h4_Q('4G3', t, o);
const co = (x, y) => `(${x};${y})`;
const cl = (x, y) => `(${x}~;~${y})`;
const DEFn = (A, B) => `La translation qui transforme $${A}$ en $${B}$ fait glisser chaque point dans la même direction que $(${A}${B})$, dans le même sens (de $${A}$ vers $${B}$) et de la même longueur $${A}${B}$. Dans un repère, elle ajoute à chaque point le même décalage en abscisse et en ordonnée que pour passer de $${A}$ à $${B}$.`;
const DEF = DEFn('A', 'B');
const DEF0 = 'Une translation fait glisser tous les points de la même façon : dans un repère, elle ajoute à chaque point le même décalage en abscisse et le même décalage en ordonnée.';
const PARAn = (A, B, C, D) => `**Propriété** : si la translation qui transforme $${A}$ en $${B}$ transforme $${C}$ en $${D}$, alors le quadrilatère $${A}${B}${D}${C}$ est un parallélogramme (éventuellement aplati).`;
const PARA = PARAn('A', 'B', 'C', 'D');
const CONS = '**Propriété** : une translation conserve les longueurs, les angles, les aires, le parallélisme et les milieux.';
const pt = (lo, hi) => [this.randInt(lo, hi), this.randInt(lo, hi)];
const LET = 'ABCDEFGHIJKLMNPRSTUV'.split('');
const mcqOrd = (o, good, bad) => {
const q = this._h4_mcq('4G3', t, o, good, bad);
q.options.sort((a, b) => a.localeCompare(b, 'fr'));
q.correctIndex = q.options.indexOf(good);
return q;
};
const MOTIFS = [[[0, 1], [1, 0], [1, 1], [1, 2], [2, 2]], [[0, 0], [0, 1], [0, 2], [0, 3], [1, 0]], [[0, 0], [0, 1], [1, 1], [1, 2], [1, 3]], [[0, 0], [0, 1], [1, 1], [0, 2], [1, 2]], [[0, 0], [0, 1], [0, 2], [0, 3], [1, 2]]];
const norm = c => { const mx = Math.min(...c.map(p => p[0])), my = Math.min(...c.map(p => p[1])); return c.map(([x, y]) => [x - mx, y - my]).sort((a, b) => a[0] - b[0] || a[1] - b[1]); };
const rot = c => norm(c.map(([x, y]) => [y, -x]));
const turn = (c, k) => { let r = c; for (let i = 0; i < k; i++) r = rot(r); return r; };
const mirX = c => norm(c.map(([x, y]) => [-x, y]));
const mirY = c => norm(c.map(([x, y]) => [x, -y]));
const motif = () => { const c = turn(norm(this.randChoice(MOTIFS)), this.randInt(0, 3)); return this.randInt(0, 1) ? mirX(c) : c; };
const dim = c => [Math.max(...c.map(p => p[0])) + 1, Math.max(...c.map(p => p[1])) + 1];
const fausses = c => this.shuffle([{ f: rot(c), q: 'tourné' }, { f: turn(c, 2), q: 'tourné' }, { f: turn(c, 3), q: 'tourné' }, { f: mirX(c), q: 'retourné' }, { f: mirY(c), q: 'retourné' }]);
const svgM = (cols, rows, figs, txt = []) => {
const u = Math.min(14, Math.floor(340 / cols)), W = cols * u, H = rows * u;
let s = `<svg viewBox="-2 -2 ${W + 4} ${H + 4}" width="${W + 4}" style="max-width:100%;display:block;margin:0.5rem auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Motifs tracés sur un quadrillage">`;
for (let i = 0; i <= cols; i++) s += `<line x1="${i * u}" y1="0" x2="${i * u}" y2="${H}" stroke="#cbd5e1" stroke-width="0.6"/>`;
for (let j = 0; j <= rows; j++) s += `<line x1="0" y1="${j * u}" x2="${W}" y2="${j * u}" stroke="#cbd5e1" stroke-width="0.6"/>`;
for (const f of figs) for (const [x, y] of f.c) s += `<rect x="${(f.x + x) * u}" y="${(f.y + y) * u}" width="${u}" height="${u}" fill="#2563eb" fill-opacity="0.75" stroke="#2563eb" stroke-width="0.5"/>`;
for (const e of txt) s += `<text x="${e.x * u}" y="${e.y * u}" text-anchor="middle" font-size="${e.s || 11}" font-weight="700" fill="var(--text-main, #0f172a)">${e.t}</text>`;
return s + '</svg>';
};
const COIN = [[0, 0], [1, 0], [1, 1], [0, 1]];
const SIMPLES = [[0, 1], [3, 2], [1, 0], [2, 3], [0, 3], [1, 2], [3, 0], [2, 1]];
const DIAGOS = [[0, 2], [2, 0], [1, 3], [3, 1]];
const svgPav = (cols, rows, names) => {
const B = cols > 4 ? 48 : 54, S = 22, H = 38, ox = 6, oy = rows * H + 6;
const W = ox * 2 + cols * B + rows * S, Ht = rows * H + 12;
let s = `<svg viewBox="0 0 ${W} ${Ht}" width="${W}" style="max-width:100%;display:block;margin:0.5rem auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pavage de parallélogrammes numérotés">`;
for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) {
const x = ox + k * B + r * S, y = oy - r * H, n = r * cols + k + 1;
s += `<polygon points="${x},${y} ${x + B},${y} ${x + B + S},${y - H} ${x + S},${y - H}" fill="${n === 1 ? 'rgba(37,99,235,0.25)' : 'none'}" stroke="var(--primary, #2563eb)" stroke-width="1.2" stroke-linejoin="round"/>`;
s += `<text x="${x + (B + S) / 2}" y="${y - H / 2 + 4}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-main, #0f172a)">${n}</text>`;
}
const cx = ox + (B + S) / 2, cy = oy - H / 2;
[[ox, oy], [ox + B, oy], [ox + B + S, oy - H], [ox + S, oy - H]].forEach(([x, y], i) => {
s += `<text x="${x + 0.32 * (cx - x)}" y="${y + 0.32 * (cy - y) + 4}" text-anchor="middle" font-size="11" font-style="italic" font-weight="700" fill="var(--text-main, #0f172a)">${names[i]}</text>`;
});
return s + '</svg>';
};
const depl = (dc, dr) => {
const h = dc === 0 ? '' : `${Math.abs(dc) === 1 ? 'un carreau' : `${Math.abs(dc)} carreaux`} vers la ${dc > 0 ? 'droite' : 'gauche'}`;
const v = dr === 0 ? '' : `${Math.abs(dr) === 1 ? 'une rangée' : `${Math.abs(dr)} rangées`} vers le ${dr > 0 ? 'haut' : 'bas'}`;
return h && v ? `${h} et ${v}` : h || v;
};
const de = s => (/^u/.test(s) ? `d'${s}` : `de ${s}`);
const pavage = (cols, rows, paires, times) => {
const names = this.shuffle(LET).slice(0, 4);
const [i, j] = this.randChoice(paires);
const dc = (COIN[j][0] - COIN[i][0]) * times, dr = (COIN[j][1] - COIN[i][1]) * times;
const cand = [];
for (let n = 1; n <= cols * rows; n++) {
const col = (n - 1) % cols + dc, row = Math.floor((n - 1) / cols) + dr;
if (col >= 0 && col < cols && row >= 0 && row < rows) cand.push(n);
}
const n = this.randChoice(cand);
return { names, from: names[i], to: names[j], n, m: n + dr * cols + dc, dc, dr, svg: svgPav(cols, rows, names), _v: { k: '4G3.pavageImage', cols, rows, n, from: names[i], to: names[j], names, times } };
};
const T = {
1: [
() => {
const [P, R, S, U] = this.shuffle(LET).slice(0, 4);
const good = `${P}${R}${U}${S}`;
return this._h4_mcq('4G3', t, {
title: 'Translation et parallélogramme : nommer le quadrilatère',
statement: `La translation qui transforme $${P}$ en $${R}$ transforme $${S}$ en $${U}$ (les quatre points ne sont pas alignés).\n**Quel quadrilatère est alors un parallélogramme ?**`,
hint1: `Dessine la situation : le segment $[${P}${R}]$ et le segment $[${S}${U}]$ sont parallèles, de même longueur et de même sens. Ils sont donc deux côtés opposés du parallélogramme ; nomme les sommets dans l'ordre du tour.`,
hint2: '**Propriété** : si une translation transforme un premier point en un deuxième et un troisième point en un quatrième, ces quatre points, pris dans le bon ordre, forment un parallélogramme : les deux segments « point → image » en sont deux côtés opposés.',
solution: `Les segments $[${P}${R}]$ et $[${S}${U}]$ sont parallèles, de même longueur et de même sens : ce sont deux côtés opposés.\nEn faisant le tour de la figure : $${P} \\to ${R} \\to ${U} \\to ${S}$.\n**Conclusion :** $${good}$ est un parallélogramme (attention, $${P}${R}${S}${U}$ est un quadrilatère croisé).`,
_v: { k: '4G3.nom', s: good }
}, good, [`${P}${R}${S}${U}`, `${P}${S}${R}${U}`, `${P}${U}${R}${S}`]);
},
() => {
const c = motif();
const liste = fausses(c).slice(0, 3);
const idx = this.randInt(0, 3);
liste.splice(idx, 0, { f: c, q: null });
const figs = [{ c, x: Math.floor((5 - dim(c)[0]) / 2), y: this.randInt(0, 4 - dim(c)[1]) }];
const txt = [{ x: 2.5, y: 5.65, t: 'Motif' }];
liste.forEach((e, i) => {
const [w, h] = dim(e.f);
figs.push({ c: e.f, x: 5 * (i + 1) + Math.floor((5 - w) / 2), y: this.randInt(0, 4 - h) });
txt.push({ x: 5 * (i + 1) + 2.5, y: 5.65, t: `Figure ${i + 1}` });
});
const autre = this.randChoice([0, 1, 2, 3].filter(i => i !== idx));
const noms = [1, 2, 3, 4].map(i => `Figure ${i}`);
return mcqOrd({
title: 'Reconnaître l\'image d\'un motif par translation',
statement: `${svgM(25, 6, figs, txt)}Une seule des quatre figures est l'image du motif par une translation.\n**Laquelle ?**`,
hint1: 'Une translation fait seulement glisser une figure : elle ne la tourne pas et ne la retourne pas. Compare l\'orientation de chaque figure à celle du motif.',
hint2: `La figure $${autre + 1}$ ne convient pas : elle est ${liste[autre].q}e par rapport au motif. Fais la même vérification pour les autres figures.`,
solution: `Par une translation, la figure garde sa forme et son orientation.\n${liste.map((e, i) => (e.q ? `La figure $${i + 1}$ est ${e.q}e par rapport au motif.` : '')).filter(Boolean).join(' ')}\n**Conclusion :** seule la figure $${idx + 1}$ est l'image du motif par une translation.`,
_v: { k: '4G3.motifImage', ref: c, figs: liste.map(e => e.f) }
}, noms[idx], noms.filter((_, i) => i !== idx));
},
() => {
const c = motif(), [w, h] = dim(c), n = this.randInt(4, 5), p = this.randInt(w + 1, 7), k = this.randInt(3, n);
const figs = [], txt = [];
for (let i = 0; i < n; i++) { figs.push({ c, x: 1 + i * p, y: 1 }); txt.push({ x: 1 + i * p + w / 2, y: h + 2.3, t: i + 1 }); }
return Q({
title: 'Frise : compter les glissements',
statement: `${svgM(2 + (n - 1) * p + w, h + 3, figs, txt)}Cette frise est obtenue en répétant le motif $1$ par une même translation.\n**De combien de carreaux le motif $${k}$ est-il décalé vers la droite par rapport au motif $1$ ?**`,
answer: String((k - 1) * p),
hint1: 'Entre deux motifs qui se suivent, il y a un seul glissement : mesure-le sur le quadrillage en comptant les carreaux entre un point d\'un motif et le même point du motif suivant.',
hint2: `Entre le motif $1$ et le motif $${k}$, il y a $${k - 1}$ glissements : on compte les intervalles et non les motifs.`,
solution: `**Étape 1 (lecture).** Deux motifs qui se suivent sont décalés de $${p}$ carreaux.\n**Étape 2.** Du motif $1$ au motif $${k}$, il y a $${k} - 1 = ${k - 1}$ glissements :\n$$${k - 1} \\times ${p} = ${(k - 1) * p}$$\n**Conclusion :** le motif $${k}$ est décalé de $${(k - 1) * p}$ carreaux vers la droite.`,
_v: { k: '4G3.friseDecal', rang: k, p }
});
},
() => {
const dans = ([x, y]) => x >= 1 && x <= 11 && y >= 1 && y <= 8;
let A, B, Cc, dx, dy, cand;
do {
A = [this.randInt(1, 11), this.randInt(1, 8)];
dx = this.randInt(-4, 4, [0]); dy = this.randInt(-3, 3, [0]);
B = [A[0] + dx, A[1] + dy];
Cc = [this.randInt(1, 11), this.randInt(1, 8)];
cand = [[Cc[0] + dx, Cc[1] + dy], [Cc[0] - dx, Cc[1] - dy], [Cc[0] + dx, Cc[1] - dy], [Cc[0] - dx, Cc[1] + dy]];
} while (![A, B, Cc, ...cand].every(dans) || new Set([A, B, Cc, ...cand].map(String)).size !== 7);
const [la, lb, lc, l1, l2, l3, l4] = this.shuffle(LET).slice(0, 7);
const noire = 'var(--text-main, #0f172a)';
const pts = [{ n: la, x: A[0], y: A[1], c: '#2563eb' }, { n: lb, x: B[0], y: B[1], c: '#2563eb' }, { n: lc, x: Cc[0], y: Cc[1], c: '#dc2626' }, ...cand.map(([x, y], i) => ({ n: [l1, l2, l3, l4][i], x, y, c: noire }))];
const carr = (a, s) => `${Math.abs(a)} carreau${Math.abs(a) > 1 ? 'x' : ''} vers ${s}`;
const dep = `${carr(dx, dx > 0 ? 'la droite' : 'la gauche')} et de ${carr(dy, dy > 0 ? 'le haut' : 'le bas')}`;
return this._h4_mcq('4G3', t, {
title: 'Image d\'un point lue sur un quadrillage',
statement: `${this._h4_svgGrid(pts, [{ p: [A, B], c: '#2563eb', dash: true }], 1, 11, 1, 8)}On considère la translation qui transforme $${la}$ en $${lb}$.\n**Quel point est l'image de $${lc}$ par cette translation ?**`,
hint1: `Compte sur le quadrillage le déplacement pour aller de $${la}$ à $${lb}$ : combien de carreaux horizontalement, combien verticalement, et dans quel sens ? Applique ensuite ce déplacement à $${lc}$.`,
hint2: `Pour aller de $${la}$ à $${lb}$, on se déplace de ${dep}.`,
solution: `**Étape 1 (lecture).** Pour aller de $${la}$ à $${lb}$, on se déplace de ${dep}.\n**Étape 2.** On applique le même déplacement à $${lc}$ : on arrive sur le point $${l1}$.\n**Conclusion :** l'image de $${lc}$ est le point $${l1}$.`,
_v: { k: '4G3.pointNomme', A, B, C: Cc, pts: pts.map(({ n, x, y }) => ({ n, x, y })) }
}, `$${l1}$`, [`$${l2}$`, `$${l3}$`, `$${l4}$`]);
}
],
2: [
() => {
let A, B, Cc, D; do { A = pt(-5, 5); B = pt(-5, 5); Cc = pt(-5, 5); D = [Cc[0] + B[0] - A[0], Cc[1] + B[1] - A[1]]; } while ((A[0] === B[0] && A[1] === B[1]) || Math.abs(D[0]) > 5 || Math.abs(D[1]) > 4 || Math.abs(Cc[1]) > 4 || Math.abs(A[1]) > 4 || Math.abs(B[1]) > 4 || (B[0] - A[0]) * (Cc[1] - A[1]) === (B[1] - A[1]) * (Cc[0] - A[0]));
const svg = this._h4_svgGrid([{ n: 'A', x: A[0], y: A[1] }, { n: 'B', x: B[0], y: B[1] }, { n: 'C', x: Cc[0], y: Cc[1], c: '#dc2626' }], [{ p: [A, B], c: '#2563eb' }]);
const dx = B[0] - A[0], dy = B[1] - A[1];
return Q({
title: 'Image d\'un point par translation sur un quadrillage',
statement: `${svg}On considère la translation qui transforme $A$ en $B$.\n**Lire sur la figure puis donner les coordonnées du point $D$, image de $C$ par cette translation** (réponse sous la forme $(x;y)$).`,
answer: co(D[0], D[1]),
hint1: 'Compte sur le quadrillage le déplacement pour aller de $A$ à $B$ : combien de carreaux horizontalement, combien verticalement (et dans quel sens) ? Applique ensuite ce déplacement à $C$.',
hint2: DEF,
solution: `**Étape 1 (lecture).** $A${cl(A[0], A[1])}$, $B${cl(B[0], B[1])}$ et $C${cl(Cc[0], Cc[1])}$. Pour aller de $A$ à $B$, on se déplace de $${dx}$ en abscisse et de $${dy}$ en ordonnée.\n**Étape 2 (image).** $x_D = ${Cc[0]} ${dx < 0 ? '-' : '+'} ${Math.abs(dx)} = ${D[0]}$ et $y_D = ${Cc[1]} ${dy < 0 ? '-' : '+'} ${Math.abs(dy)} = ${D[1]}$.\n**Conclusion :** $D${cl(D[0], D[1])}$ ; le quadrilatère $ABDC$ est un parallélogramme.`,
_v: { k: '4G3.image', A, B, C: Cc }
});
},
() => {
const ab = this.randInt(3, 15), ac = this.randInt(3, 15, [ab]);
const ask = this.randChoice(['CD', 'BD']);
return Q({
title: 'Longueurs dans le parallélogramme d\'une translation',
statement: `La translation qui transforme $A$ en $B$ transforme $C$ en $D$ (points non alignés). On sait que $AB = ${ab}$ cm et $AC = ${ac}$ cm.\n**Quelle est la longueur $${ask}$ (en cm) ?**`,
answer: String(ask === 'CD' ? ab : ac),
hint1: `Trace le quadrilatère $ABDC$ : de quelle nature est-il ? Repère ensuite le côté opposé à $[${ask}]$.`,
hint2: `${PARA} Dans un parallélogramme, les côtés opposés ont la même longueur.`,
solution: `**Étape 1.** D'après la propriété de la translation, $ABDC$ est un parallélogramme.\n**Étape 2.** Ses côtés opposés ont la même longueur : $CD = AB$ et $BD = AC$.\n**Conclusion :** $${ask} = ${ask === 'CD' ? ab : ac}$ cm.`,
_v: { k: '4G3.para', ab, ac, ask }
});
},
() => {
const c = motif(), p = this.randInt(5, 7), k = this.randInt(2, 5);
const ff = this.randChoice(fausses(c));
const liste = [], figs = [], txt = [];
for (let i = 1; i <= 5; i++) {
const f = i === k ? ff.f : c;
liste.push(f);
figs.push({ c: f, x: 1 + (i - 1) * p, y: 0 });
txt.push({ x: 1 + (i - 1) * p + dim(f)[0] / 2, y: 5.65, t: i });
}
const ok = this.randChoice([2, 3, 4, 5].filter(i => i !== k));
const noms = [2, 3, 4, 5].map(i => `Le motif ${i}`);
return mcqOrd({
title: 'Frise : repérer le motif qui ne convient pas',
statement: `${svgM(2 + 4 * p + dim(liste[4])[0], 6, figs, txt)}On a voulu construire une frise en répétant le motif $1$ par une même translation. Un des motifs ne convient pas.\n**Lequel ?**`,
hint1: 'Une translation fait seulement glisser une figure : elle ne la tourne pas et ne la retourne pas. Compare chaque motif au motif $1$.',
hint2: `Repère un détail du motif $1$, par exemple un carreau qui dépasse, et vérifie qu'il est au même endroit sur chaque motif. Le motif $${ok}$ convient.`,
solution: `Par une translation, tous les motifs gardent la même orientation. Le motif $${k}$ est ${ff.q} par rapport au motif $1$ : il ne peut pas être son image par une translation.\n**Conclusion :** c'est le motif $${k}$ qui ne convient pas.`,
_v: { k: '4G3.friseIntrus', figs: liste }
}, `Le motif ${k}`, noms.filter(x => x !== `Le motif ${k}`));
},
() => {
const P = pavage(4, 3, SIMPLES, 1), sens = de(depl(P.dc, P.dr));
return Q({
title: 'Pavage : image d\'un carreau',
statement: `${P.svg}Ce pavage est obtenu en répétant le carreau $1$ par des translations.\n**Quel est le numéro de l'image du carreau $${P.n}$ par la translation qui transforme $${P.from}$ en $${P.to}$ ?**`,
answer: String(P.m),
hint1: `Regarde sur le carreau $1$ comment on passe de $${P.from}$ à $${P.to}$ : le carreau $${P.n}$ subit exactement le même glissement.`,
hint2: `Cette translation déplace chaque carreau ${sens}${P.dr ? ` : son image touche son côté du ${P.dr > 0 ? 'haut' : 'bas'}` : ''}.`,
solution: `**Étape 1.** Sur le carreau $1$, on passe de $${P.from}$ à $${P.to}$ par un glissement ${sens}.\n**Étape 2.** La translation déplace tous les carreaux de la même façon : le carreau $${P.n}$ se déplace ${sens}.\n**Conclusion :** son image est le carreau $${P.m}$.`,
_v: P._v
});
}
],
3: [
() => {
const a = this.randInt(30, 100), b = this.randInt(20, 150 - a);
return Q({
title: 'Angle de l\'image d\'un triangle',
statement: `Le triangle $A'B'C'$ est l'image du triangle $ABC$ par une translation. On sait que $\\widehat{BAC} = ${a}^\\circ$ et $\\widehat{ABC} = ${b}^\\circ$.\n**Quelle est la mesure (en degrés) de l'angle $\\widehat{A'C'B'}$ ?**`,
answer: String(180 - a - b),
hint1: 'L\'angle $\\widehat{A\'C\'B\'}$ est l\'image d\'un angle du triangle $ABC$ : lequel ? Calcule ce dernier avec les deux angles connus.',
hint2: `${CONS} La somme des mesures des angles d'un triangle est égale à $180^\\circ$.`,
solution: `**Étape 1 (somme des angles).** Dans le triangle $ABC$ : $\\widehat{ACB} = 180^\\circ - ${a}^\\circ - ${b}^\\circ = ${180 - a - b}^\\circ$.\n**Étape 2 (conservation).** La translation conserve les angles, donc $\\widehat{A'C'B'} = \\widehat{ACB}$.\n**Conclusion :** $\\widehat{A'C'B'} = ${180 - a - b}^\\circ$.`,
_v: { k: '4G3.angle', a, b }
});
},
() => {
let A, B, Cc; do { A = pt(-4, 4); B = pt(-4, 4); Cc = pt(-4, 4); } while ((A[0] === B[0] && A[1] === B[1]) || (A[0] - Cc[0]) * (B[1] - Cc[1]) === (A[1] - Cc[1]) * (B[0] - Cc[0]));
const D = [Cc[0] + B[0] - A[0], Cc[1] + B[1] - A[1]];
return Q({
title: 'Quatrième sommet d\'un parallélogramme',
statement: `Dans un repère, on donne $A${cl(A[0], A[1])}$, $B${cl(B[0], B[1])}$ et $C${cl(Cc[0], Cc[1])}$.\n**Donner les coordonnées du point $D$ tel que $ABDC$ soit un parallélogramme** (réponse sous la forme $(x;y)$).`,
answer: co(D[0], D[1]),
hint1: 'Interprète $ABDC$ parallélogramme avec une translation : $D$ est l\'image de $C$ par la translation qui transforme $A$ en $B$. Calcule le déplacement de $A$ à $B$.',
hint2: `${PARA} ${DEF}`,
solution: `**Étape 1.** $ABDC$ est un parallélogramme lorsque $D$ est l'image de $C$ par la translation qui transforme $A$ en $B$.\n**Étape 2 (déplacement).** De $A$ à $B$ : $${B[0]} - ${A[0] < 0 ? `(${A[0]})` : A[0]} = ${B[0] - A[0]}$ en abscisse et $${B[1]} - ${A[1] < 0 ? `(${A[1]})` : A[1]} = ${B[1] - A[1]}$ en ordonnée.\n**Étape 3 (image).** $x_D = ${Cc[0]} + ${B[0] - A[0] < 0 ? `(${B[0] - A[0]})` : B[0] - A[0]} = ${D[0]}$ et $y_D = ${Cc[1]} + ${B[1] - A[1] < 0 ? `(${B[1] - A[1]})` : B[1] - A[1]} = ${D[1]}$.\n**Conclusion :** $D${cl(D[0], D[1])}$.`,
_v: { k: '4G3.image', A, B, C: Cc }
});
},
() => {
const som = this.shuffle(LET).slice(0, 4);
const at = k => som[((k % 4) + 4) % 4];
const i = this.randInt(0, 3), dir = this.randChoice([1, -1]);
const X = at(i), Y = at(i + dir), Wx = at(i - dir), Wy = at(i + 2 * dir);
const dansFig = this.randInt(0, 2) > 0;
const src = dansFig ? Wx : Wy;
const good = dansFig ? `$${Wy}$` : 'Aucun sommet';
const bad = dansFig ? [`$${X}$`, `$${Y}$`, 'Aucun sommet'] : [`$${X}$`, `$${Y}$`, `$${Wx}$`];
return this._h4_mcq('4G3', t, {
title: 'Image d\'un sommet dans un parallélogramme',
statement: `$${som.join('')}$ est un parallélogramme (sommets cités dans l'ordre du tour). On considère la translation qui transforme $${X}$ en $${Y}$.\n**Quel sommet du parallélogramme est l'image du point $${src}$ par cette translation ?**`,
hint1: `Cherche un côté du parallélogramme qui part de $${src}$, qui est parallèle au côté joignant $${X}$ et $${Y}$, et qu'on parcourt dans le même sens que de $${X}$ vers $${Y}$.`,
hint2: `Le côté opposé à celui qui joint $${X}$ et $${Y}$ a pour extrémité $${src}$ : regarde dans quel sens il faut le parcourir.`,
solution: dansFig
? `La translation fait glisser tous les points comme de $${X}$ à $${Y}$. Dans le parallélogramme, le côté $[${Wx}${Wy}]$ est opposé au côté $[${X}${Y}]$ : il lui est parallèle, de même longueur, et on va de $${Wx}$ à $${Wy}$ dans le même sens que de $${X}$ à $${Y}$.\n**Conclusion :** l'image de $${src}$ est le sommet $${Wy}$.`
: `La translation fait glisser tous les points comme de $${X}$ à $${Y}$. Le côté $[${Wx}${Wy}]$ est opposé au côté $[${X}${Y}]$ et on va de $${Wx}$ à $${Wy}$ dans le même sens que de $${X}$ à $${Y}$. En partant de $${Wy}$, le même glissement mène donc plus loin que $${Wy}$, en dehors du parallélogramme.\n**Conclusion :** l'image de $${src}$ n'est aucun sommet du parallélogramme.`,
_v: { k: '4G3.sommet', sommets: som, from: X, to: Y, src }
}, good, bad);
},
() => {
const times = this.randChoice([1, 2]);
const P = pavage(5, 3, times === 1 ? DIAGOS : SIMPLES, times), sens = depl(P.dc, P.dr);
return Q({
title: times === 1 ? 'Pavage : translation en diagonale' : 'Pavage : deux fois la même translation',
statement: times === 1
? `${P.svg}Ce pavage est obtenu en répétant le carreau $1$ par des translations.\n**Quel est le numéro de l'image du carreau $${P.n}$ par la translation qui transforme $${P.from}$ en $${P.to}$ ?**`
: `${P.svg}Ce pavage est obtenu en répétant le carreau $1$ par des translations. On applique deux fois de suite au carreau $${P.n}$ la translation qui transforme $${P.from}$ en $${P.to}$.\n**Quel est le numéro du carreau obtenu ?**`,
answer: String(P.m),
hint1: `Regarde sur le carreau $1$ comment on passe de $${P.from}$ à $${P.to}$ : combien de carreaux vers la droite ou la gauche, combien de rangées vers le haut ou le bas ?`,
hint2: times === 1
? `Cette translation déplace chaque carreau ${de(sens)} : déplace d'abord le carreau $${P.n}$ sur sa rangée, puis change de rangée.`
: `Une seule translation déplace chaque carreau ${de(depl(P.dc / 2, P.dr / 2))}. Il faut appliquer ce déplacement deux fois.`,
solution: times === 1
? `**Étape 1.** Sur le carreau $1$, on passe de $${P.from}$ à $${P.to}$ par un glissement ${de(sens)}.\n**Étape 2.** Le carreau $${P.n}$ se déplace de la même façon.\n**Conclusion :** son image est le carreau $${P.m}$.`
: `**Étape 1.** Sur le carreau $1$, on passe de $${P.from}$ à $${P.to}$ par un glissement ${de(depl(P.dc / 2, P.dr / 2))}.\n**Étape 2.** Appliquée deux fois, cette translation déplace le carreau $${P.n}$ ${de(sens)}.\n**Conclusion :** on arrive au carreau $${P.m}$.`,
_v: P._v
});
},
() => {
const n = this.randInt(4, 12), l = this.randInt(2, 6), p = this.randInt(l + 1, l + 5);
const tot = (n - 1) * p + l;
return Q({
title: 'Longueur d\'une frise',
statement: `Une frise est formée de $${n}$ motifs identiques de $${l}$ cm de large. Chaque motif est l'image du précédent par la translation de $${p}$ cm vers la droite.\n**Quelle est la longueur de la frise (en cm), du bord gauche du premier motif au bord droit du dernier ?**`,
answer: String(tot),
hint1: 'Compte les glissements : il y en a un de moins que de motifs. N\'oublie pas d\'ajouter ensuite la largeur du dernier motif.',
hint2: `Du bord gauche du premier motif au bord gauche du dernier, il y a $${n - 1}$ glissements de $${p}$ cm.`,
solution: `**Étape 1.** Du bord gauche du premier motif au bord gauche du dernier, il y a $${n} - 1 = ${n - 1}$ glissements de $${p}$ cm, soit $${n - 1} \\times ${p} = ${(n - 1) * p}$ cm.\n**Étape 2.** Il reste la largeur du dernier motif :\n$$${(n - 1) * p} + ${l} = ${tot}$$\n**Conclusion :** la frise mesure $${tot}$ cm.`,
_v: { k: '4G3.friseLong', n, p, l }
});
}
],
4: [
() => {
const u = [this.randInt(-5, 5, [0]), this.randInt(-5, 5)], v = [this.randInt(-5, 5), this.randInt(-5, 5, [0])];
const M = pt(-6, 6);
const M1 = [M[0] + u[0], M[1] + u[1]], M2 = [M1[0] + v[0], M1[1] + v[1]];
const dir = (d, h, vt) => `${d[0] === 0 ? '' : `${Math.abs(d[0])} unité${Math.abs(d[0]) > 1 ? 's' : ''} vers la ${d[0] > 0 ? 'droite' : 'gauche'}`}${d[0] !== 0 && d[1] !== 0 ? ' et ' : ''}${d[1] === 0 ? '' : `${Math.abs(d[1])} unité${Math.abs(d[1]) > 1 ? 's' : ''} vers le ${d[1] > 0 ? 'haut' : 'bas'}`}`;
return Q({
title: 'Défi : enchaîner deux translations',
statement: `Dans un repère, on part du point $M${cl(M[0], M[1])}$.\n- La translation $t_1$ déplace les points de ${dir(u)} ;\n- la translation $t_2$ déplace les points de ${dir(v)}.\nOn applique $t_1$ à $M$, puis $t_2$ au point obtenu.\n**Quelles sont les coordonnées du point final ?** (réponse sous la forme $(x;y)$)`,
answer: co(M2[0], M2[1]),
hint1: 'Traduis chaque déplacement par un décalage d\'abscisse et un décalage d\'ordonnée (positif vers la droite ou le haut, négatif vers la gauche ou le bas), puis applique-les l\'un après l\'autre.',
hint2: `${DEF0} Enchaîner deux translations revient à faire une seule translation : les décalages s'additionnent.`,
solution: `**Étape 1 ($t_1$).** Décalages $${u[0]}$ et $${u[1]}$ : $M_1${cl(M1[0], M1[1])}$.\n**Étape 2 ($t_2$).** Décalages $${v[0]}$ et $${v[1]}$ : $M_2${cl(M2[0], M2[1])}$.\n**Remarque :** c'est l'image de $M$ par une seule translation de décalages $${u[0] + v[0]}$ et $${u[1] + v[1]}$.\n**Conclusion :** le point final a pour coordonnées $${cl(M2[0], M2[1])}$.`,
_v: { k: '4G3.compo', M, u, v }
});
},
() => {
const b = this.randInt(2, 7), h = this.randInt(2, 6), x0 = this.randInt(-5, 0), y0 = this.randInt(-4, 0);
const A = [x0, y0], B = [x0 + b, y0], Cc = [x0, y0 + h];
const dx = this.randInt(-3, 3, [0]), dy = this.randInt(-3, 3);
const svg = this._h4_svgGrid([{ n: 'A', x: A[0], y: A[1] }, { n: 'B', x: B[0], y: B[1] }, { n: 'C', x: Cc[0], y: Cc[1] }], [{ p: [A, B, Cc], closed: true, fill: 'rgba(37,99,235,0.12)' }], -6, 8, -5, 7);
const area = b * h / 2;
return Q({
title: 'Défi : aire de l\'image d\'un triangle',
statement: `${svg}Le triangle $ABC$ est tracé dans un repère (unité : 1 cm). On le déplace par la translation de ${Math.abs(dx)} unité${Math.abs(dx) > 1 ? 's' : ''} vers la ${dx > 0 ? 'droite' : 'gauche'}${dy ? ` et ${Math.abs(dy)} unité${Math.abs(dy) > 1 ? 's' : ''} vers le ${dy > 0 ? 'haut' : 'bas'}` : ''} ; on obtient le triangle $A'B'C'$.\n**Quelle est l'aire (en cm²) du triangle $A'B'C'$ ?**`,
answer: String(area),
hint1: 'Inutile de construire l\'image : calcule l\'aire de $ABC$ (triangle rectangle en $A$, lis les longueurs des côtés de l\'angle droit sur le quadrillage).',
hint2: `${CONS} Aire d'un triangle rectangle : $\\frac{\\text{produit des côtés de l'angle droit}}{2}$.`,
solution: `**Étape 1 (lecture).** $ABC$ est rectangle en $A$ avec $AB = ${b}$ cm et $AC = ${h}$ cm.\n**Étape 2 (aire).** $\\mathcal{A}_{ABC} = \\frac{${b} \\times ${h}}{2} = ${this.formatDecimal(area)}$ cm².\n**Étape 3 (conservation).** La translation conserve les aires.\n**Conclusion :** l'aire de $A'B'C'$ est $${this.formatDecimal(area)}$ cm².`,
_v: { k: '4G3.aire', b, h }
});
},
() => {
const [P, R, U, S, E] = this.shuffle(LET).slice(0, 5);
const a = this.randInt(3, 14), b = this.randInt(3, 14, [a]);
const which = this.randChoice(['R', 'S']);
const ask = this.randChoice(['longueur', 'longueur', 'milieu']);
const [vers, dep, lg] = which === 'R' ? [R, S, a] : [S, R, b];
const base = `$${P}${R}${U}${S}$ est un parallélogramme (sommets cités dans l'ordre du tour), avec $${P}${R} = ${a}$ cm et $${P}${S} = ${b}$ cm. Le point $${E}$ est l'image de $${U}$ par la translation qui transforme $${P}$ en $${vers}$.`;
const h1 = `Compare le déplacement de $${dep}$ à $${U}$ et celui de $${U}$ à $${E}$.`;
const h2 = `Dans un parallélogramme, deux côtés opposés se parcourent dans le même sens : la translation qui transforme $${P}$ en $${vers}$ transforme aussi $${dep}$ en $${U}$.`;
const sol = `**Étape 1.** $${P}${R}${U}${S}$ est un parallélogramme, donc la translation qui transforme $${P}$ en $${vers}$ transforme aussi $${dep}$ en $${U}$.\n**Étape 2.** Cette translation transforme aussi $${U}$ en $${E}$ : les déplacements de $${dep}$ à $${U}$ et de $${U}$ à $${E}$ sont les mêmes. Les points $${dep}$, $${U}$ et $${E}$ sont donc alignés dans cet ordre, avec $${dep}${U} = ${U}${E} = ${P}${vers} = ${lg}$ cm.`;
const v = { k: '4G3.deuxTrans', ask, a, b, which, noms: { P, R, U, S, E } };
if (ask === 'longueur') {
return Q({
title: 'Défi : deux translations dans un parallélogramme',
statement: `${base}\n**Quelle est la longueur $${dep}${E}$ (en cm) ?**`,
answer: String(2 * lg),
hint1: h1,
hint2: h2,
solution: `${sol}\n**Conclusion :** $${dep}${E} = 2 \\times ${lg} = ${2 * lg}$ cm.`,
_v: v
});
}
const good = `$${U}$ est le milieu de $[${dep}${E}]$`;
return this._h4_mcq('4G3', t, {
title: 'Défi : deux translations dans un parallélogramme',
statement: `${base}\n**Quelle affirmation est vraie ?**`,
hint1: h1,
hint2: h2,
solution: `${sol}\n**Conclusion :** ${good}.`,
_v: v
}, good, [`$${dep}$ est le milieu de $[${U}${E}]$`, `$${E}$ est le milieu de $[${dep}${U}]$`, `$${U}$ est le milieu de $[${P}${E}]$`]);
},
() => {
const l = this.randInt(3, 8), p = this.randInt(l + 1, l + 5), n = this.randInt(6, 14), r = this.randInt(0, p - 1);
const L = l + (n - 1) * p + r, X = L - l, g = n - 1;
return Q({
title: 'Défi : frise sur un bandeau',
statement: `Un bandeau mesure $${L}$ cm de long. On le décore avec une frise : un motif de $${l}$ cm de large est répété par la translation de $${p}$ cm vers la droite. Le premier motif touche le bord gauche du bandeau et aucun motif ne doit dépasser.\n**Combien de motifs peut-on placer au maximum ?**`,
answer: String(n),
hint1: 'Place d\'abord le premier motif : il reste une certaine longueur pour les glissements. Cherche combien de glissements complets y tiennent, sans oublier le premier motif à la fin.',
hint2: `Après la largeur du premier motif, il reste $${X}$ cm. Chaque glissement occupe $${p}$ cm.`,
solution: `**Étape 1.** Le premier motif occupe $${l}$ cm : il reste $${L} - ${l} = ${X}$ cm pour les glissements.\n**Étape 2.** Chaque glissement occupe $${p}$ cm. Or $${g} \\times ${p} = ${g * p}$ et $${g + 1} \\times ${p} = ${(g + 1) * p}$, avec $${g * p} \\leqslant ${X} < ${(g + 1) * p}$ : on peut faire au plus $${g}$ glissements.\n**Conclusion :** avec le premier motif, on place au maximum $${g} + 1 = ${n}$ motifs.`,
_v: { k: '4G3.friseNb', L, l, p }
});
},
() => {
const TAI = [10, 15, 20, 25, 30, 40, 50];
let a, b, m, k;
do { a = this.randChoice(TAI); b = this.randChoice(TAI); m = this.randInt(6, 20); k = this.randInt(4, 15); } while (a === b || a * m > 600 || b * k > 300 || b * k < 120);
const L = a * m, H = b * k;
return Q({
title: 'Défi : carreler un mur',
statement: `On veut recouvrir un mur rectangulaire de $${this._h5_n(L / 100)}$ m de long et de $${this._h5_n(H / 100)}$ m de haut, sans trou ni chevauchement, avec des carreaux rectangulaires de $${a}$ cm de large et de $${b}$ cm de haut. Tous les carreaux sont obtenus à partir d'un premier carreau par des translations.\n**Combien faut-il de carreaux ?**`,
answer: String(m * k),
hint1: 'Une translation ne tourne pas les carreaux. Convertis les dimensions du mur en cm, puis cherche combien de carreaux tiennent sur une rangée et combien de rangées il y a.',
hint2: `En cm, le mur mesure $${L}$ de long et $${H}$ de haut. Sur une rangée, il tient $${L} \\div ${a}$ carreaux.`,
solution: `**Étape 1 (conversion).** Le mur mesure $${L}$ cm de long et $${H}$ cm de haut.\n**Étape 2.** Sur une rangée, il tient $${L} \\div ${a} = ${m}$ carreaux, et il y a $${H} \\div ${b} = ${k}$ rangées.\n**Conclusion :** il faut $${m} \\times ${k} = ${m * k}$ carreaux.`,
_v: { k: '4G3.pavageNb', L, H, a, b }
});
}
]
};
return T[t];
},
_h5_spec5G2({ m }) {
return [
[/Définition de la symétrie centrale/, () => `Un demi-tour autour du centre amène le point sur son image : le point, le centre et l'image sont alignés. Où se trouve alors le centre, sachant qu'il est à la même distance des deux autres ?`],
[/Angle du demi-tour/, () => `Un tour complet mesure $360^\\circ$ : quelle fraction de ce tour représente un demi-tour ?`],
[/Position relative d'une droite/, () => `Imagine la droite tournée d'un demi-tour autour du centre : sa direction change-t-elle ? Regarde ensuite si, d'après l'énoncé, elle passe par le centre.`],
[/Conservation des angles/, () => `Découpe mentalement l'angle et fais-lui faire un demi-tour : son ouverture change-t-elle ?`],
[/Conservation de l'aire/, () => `Fais faire un demi-tour à la figure autour du centre : change-t-elle de forme ou de dimensions ?`],
[/Longueur du segment image|Conservation de la longueur d'un segment/, () => "Un demi-tour déplace le segment sans l'étirer : compare $[A'B']$ avec le segment de départ et cherche sa longueur dans l'énoncé."]
];
},
_h5_spec5G5({ m }) {
return [
[/Caractérisation des quadrilatères/, () => `Relève la seule information donnée en plus de « parallélogramme », associe-la à la famille qu'elle caractérise et ne conclus pas au-delà de ce qui est donné.`],
[/Diagonales d'un losange/, () => `Regarde le triangle $AOB$ : les diagonales du losange portent deux de ses côtés. Que sait-on de l'angle en $O$ ?`],
[/Côtés opposés d'un parallélogramme/, () => { const a = m(/on donne \$([A-Z]+) =/)[1], b = m(/côté opposé \$([A-Z]+)\$/)[1]; return a && b ? `Ici, $[${a}]$ et $[${b}]$ se font face dans le parallélogramme : repère la longueur donnée et applique la propriété.` : null; }],
[/Angles opposés d'un parallélogramme/, () => "Ici, les sommets $A$ et $C$ se font face dans le parallélogramme $ABCD$ : repère la mesure donnée et applique la propriété."],
[/Nature d'un parallélogramme/, () => { const d = m(/tel que : ([^\n]+?)\.(?:\n|$)/)[1]; return d ? `Ici, tu sais que : ${d}. Décide d'abord si cela donne un angle droit ou des diagonales de même longueur, puis si cela donne deux côtés consécutifs égaux ou des diagonales perpendiculaires.` : null; }]
];
},
_h5_p(x) {
return x < 0 ? `(${this._h5_n(x)})` : this._h5_n(x);
},
_h5_grid(m, pts) {
const u = Math.floor(260 / (2 * m)), c = 32 + m * u, W = 64 + 2 * m * u;
let s = '';
for (let k = -m; k <= m; k++) {
s += this._h5_ln(c + k * u, c - m * u, c + k * u, c + m * u, { stroke: 'var(--border-color, #cbd5e1)', w: 0.7 });
s += this._h5_ln(c - m * u, c + k * u, c + m * u, c + k * u, { stroke: 'var(--border-color, #cbd5e1)', w: 0.7 });
}
s += this._h5_ln(c - m * u - 8, c, c + m * u + 10, c, { w: 1.8 }) + this._h5_ln(c, c + m * u + 8, c, c - m * u - 10, { w: 1.8 });
s += this._h5_tx(c - 8, c + 15, '0', { size: 13 }) + this._h5_tx(c + u, c + 15, '1', { size: 13 }) + this._h5_tx(c - 9, c - u + 5, '1', { size: 13 });
s += this._h5_tx(c + m * u + 17, c + 4, 'x', { size: 13 }) + this._h5_tx(c + 11, c - m * u - 12, 'y', { size: 13 });
for (const p of pts) {
const X = c + p.x * u, Y = c - p.y * u;
s += `<circle cx="${X}" cy="${Y}" r="3.5" fill="#dc2626"/>` + this._h5_tx(X + 9, Y - 7, p.name, { fill: '#dc2626', size: 13 });
}
const pas = (n, plus, moins) => (n ? `${String(Math.abs(n)).replace('.', ',')} vers ${n > 0 ? plus : moins}` : ''), lieu = (p) => [pas(p.x, 'la droite', 'la gauche'), pas(p.y, 'le haut', 'le bas')].filter(Boolean).join(' et ') || 'à l\'origine';
return this._h5_svg(W, W, s, 300).replace('<svg ', `<svg role="img" aria-label="Repère gradué de 1 en 1. Graduations comptées à partir de l'origine : ${pts.map((p) => `point ${p.name}, ${lieu(p)}`).join(' ; ')}." `);
},
_h5_old5G2(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const subType = this.randChoice(['milieu_def', 'demi_tour', 'segment_image']);
if (subType === 'milieu_def') {
const [o, c] = this.shuffle('ABCDEFGHIJKLMNPRSTUVZ'.split('')).slice(0, 2);
const tri = { orig: o, img: `${o}'`, ctr: c };
const seg = `[${tri.orig}${tri.img}]`;
const correct = `Le milieu du segment ${seg}`;
const opts = this.shuffle([
correct,
`Un point de la médiatrice du segment ${seg}`,
`Une extrémité du segment ${seg}`,
`Un point du segment ${seg} plus proche de ${tri.orig} que de ${tri.img}`
]);
if (this.randInt(0, 1)) {
const [r, s, m] = this.shuffle('EFGHIJKLMNPRSTUVZ'.split('')).slice(0, 3), dit = (x, y, z) => `Le point ${x} est le symétrique du point ${y} par rapport à ${z}`;
const juste = dit(s, r, m), choix = this.shuffle([juste, dit(m, r, s), dit(s, m, r), dit(r, m, s)]);
return {
chapterId: '5G2',
tier: 1,
title: "Définition de la symétrie centrale (5ème)",
statement: `Le point $${m}$ est le milieu du segment $[${r}${s}]$. **Quelle phrase est juste ?**`,
type: "mcq",
options: choix,
answer: juste,
correctIndex: choix.indexOf(juste),
hint1: "Un point et son image sont de part et d'autre du centre de la symétrie, à la même distance de lui.",
hint2: "Dans chaque phrase, le centre de la symétrie est le dernier point cité. Est-il au milieu des deux autres ?",
solution: `$${m}$ est le milieu de $[${r}${s}]$ : un demi-tour autour de $${m}$ amène $${r}$ sur $${s}$. Le point $${s}$ est donc le symétrique du point $${r}$ par rapport à $${m}$.\nDans les autres phrases, le centre serait $${r}$ ou $${s}$ : c'est une extrémité du segment, pas son milieu.`
};
}
const v = this.randInt(0, 2);
return {
chapterId: '5G2',
tier: 1,
title: "Définition de la symétrie centrale (5ème)",
statement: [
`Si le point $${tri.img}$ est le symétrique du point $${tri.orig}$ par rapport à $${tri.ctr}$, que représente le point $${tri.ctr}$ pour le segment $${seg}$ ?`,
`Les points $${tri.orig}$ et $${tri.img}$ sont symétriques par rapport au point $${tri.ctr}$. **Que peut-on dire du point $${tri.ctr}$ ?**`,
`Le point $${tri.img}$ est l'image du point $${tri.orig}$ par la symétrie de centre $${tri.ctr}$. **Quelle est la position de $${tri.ctr}$ ?**`
][v],
type: "mcq",
options: opts,
answer: correct,
correctIndex: opts.indexOf(correct),
hint1: `La symétrie centrale de centre ${tri.ctr} est un demi-tour autour de ${tri.ctr}.`,
solution: `Par définition, le centre de symétrie $${tri.ctr}$ est le milieu du segment $${seg}$ qui relie le point à son image : $${tri.ctr}$ est sur $${seg}$ et $${tri.ctr}${tri.orig} = ${tri.ctr}${tri.img}$.\nAttention : un point de la médiatrice de $${seg}$ est à égale distance de $${tri.orig}$ et de $${tri.img}$, mais n'est pas forcément sur le segment ; c'est la symétrie **axiale** qui fait intervenir la médiatrice.`
};
} else if (subType === 'demi_tour') {
const [c, f, g, h] = this.shuffle('ABCDEFGHIJKLMNPRSTUVZ'.split('')).slice(0, 4);
const [fig, obtenu] = this.randChoice([[`du triangle $${f}${g}${h}$`, 'le triangle obtenu'], [`du segment $[${f}${g}]$`, 'le segment obtenu'], ['du drapeau dessiné sur la feuille', 'le drapeau obtenu']]);
const cas = this.randChoice(['une', 'une', 'reste', 'reste', 'reste', 'deux']), x = this.randChoice([20, 30, 40, 45, 50, 60, 70, 80, 100, 110, 120, 130, 135, 140, 150, 160]);
const q = {
une: {
statement: `On construit l'image ${fig} par la symétrie de centre $${c}$.\n**De quel angle la figure tourne-t-elle autour de $${c}$ ?**`,
options: ["180°", "90°", "360°", this.randChoice(["45°", "270°"])],
hint1: "Une symétrie centrale est un demi-tour : quelle fraction d'un tour complet est-ce ?",
hint2: "Un tour complet mesure $360^\\circ$ : combien de degrés mesure la moitié d'un tour ?",
solution: `La symétrie de centre $${c}$ est un **demi-tour** autour de $${c}$. Un tour complet mesure $360^\\circ$ : la figure tourne donc de $360^\\circ \\div 2 = 180^\\circ$.\n\nUn quart de tour mesure $90^\\circ$, et un tour complet ramène la figure à sa place de départ.`
},
reste: {
statement: `Avec un calque, on construit l'image ${fig} par la symétrie de centre $${c}$. On a déjà tourné le calque de $${x}^\\circ$ autour de $${c}$.\n**De quel angle faut-il encore le tourner, dans le même sens ?**`,
options: [`${180 - x}°`, `${360 - x}°`, `${x}°`, "180°"],
hint1: "Une symétrie centrale est un demi-tour : de combien de degrés faut-il tourner le calque en tout ?",
hint2: `Un demi-tour mesure $180^\\circ$, et on a déjà tourné le calque de $${x}^\\circ$ : que reste-t-il ?`,
solution: `La symétrie de centre $${c}$ est un **demi-tour** : il faut tourner le calque de $180^\\circ$ en tout.\n\nOn l'a déjà tourné de $${x}^\\circ$. Il reste $180^\\circ - ${x}^\\circ = ${180 - x}^\\circ$.`
},
deux: {
statement: `On construit l'image ${fig} par la symétrie de centre $${c}$. On recommence avec ${obtenu}, autour du même centre et dans le même sens.\n**De quel angle la figure a-t-elle tourné en tout ?**`,
options: ["360°", "180°", "90°", "270°"],
hint1: "Chaque symétrie centrale est un demi-tour. Combien de demi-tours a-t-on faits ?",
hint2: "Un demi-tour mesure $180^\\circ$. Ajoute les angles des deux demi-tours.",
solution: `Chaque symétrie est un **demi-tour**, de $180^\\circ$. En tout, la figure a tourné de $2 \\times 180^\\circ = 360^\\circ$.\n\nC'est un tour complet : elle est revenue exactement à sa place de départ.`
}
}[cas];
const answer = q.options[0], options = this.shuffle(q.options.slice());
return Object.assign(q, { chapterId: '5G2', tier: 1, title: "Angle du demi-tour en symétrie centrale", type: "mcq", options, answer, correctIndex: options.indexOf(answer) });
} else {
const N = (x) => this._h5_n(x), fin = (title, v, statement, hint1, hint2, solution, F) => ({ chapterId: '5G2', tier: t, title, type: 'exact', statement, answer: this._h5_a(v), hint1, hint2, solution, fautes: F.filter(([x], i) => Number.isInteger(Math.round(x * 1e6) / 1e2) && Math.abs(x - v) > 1e-9 && F.findIndex(([y]) => Math.abs(y - x) < 1e-9) === i).map(([x, m]) => ({ a: this._h5_a(x), m })), _v: { k: '5G2.lu', f: 1 } });
const R = (a, b, ex) => this.randInt(a, b, ex), T = 'Longueur du segment image', f = R(0, 2), h1 = 'Un demi-tour déplace une figure sans la déformer.';
if (f < 2) {
const L = R(4, 30) / 2, d = R(3, 24, [2 * L, 4 * L, L]) / 2, inv = f === 1, [x, y] = inv ? ["A'B'", 'AB'] : ['AB', "A'B'"], l = [`$${x} = ${N(L)}$ cm`, `$OA = ${N(d)}$ cm`];
if (R(0, 1)) l.reverse();
return fin(T, L, `Le segment $[A'B']$ est le symétrique du segment $[AB]$ par rapport à un point $O$. On sait que ${l.join(' et que ')}.\n**Quelle est la longueur de $[${y}]$ (en cm) ?**`,
h1, `Deux longueurs sont données. Laquelle est celle du segment $[${x}]$, qui se superpose à $[${y}]$ ?`,
`Une symétrie centrale conserve les longueurs : $${y} = ${x} = ${N(L)}$ cm.\nLa longueur $OA$ est la distance de $A$ au centre : elle ne sert pas ici.`,
[[d, 'C\'est la distance de $A$ au centre. On demande la longueur d\'un segment qui ne passe pas forcément par $O$.'], [2 * d, 'C\'est la distance $AA\'$, entre un point et son image. Relis le nom du segment demandé.'], [2 * L, 'Tu as doublé la longueur du segment. Après un demi-tour, il se superpose à son image.'], [L / 2, 'Tu as divisé par $2$. « Demi-tour » ne veut pas dire « moitié » : la figure tourne, elle ne rétrécit pas.'], [L + d, 'Tu as additionné les deux longueurs. Une seule est utile ici.']]);
}
let c; do { c = [R(4, 12), R(4, 12), R(4, 12)]; } while (new Set(c).size < 3 || 2 * Math.max(...c) >= c[0] + c[1] + c[2]);
const S = ['AB', 'BC', 'AC'], i = R(0, 2), im = (s) => s.split('').map((z) => `${z}'`).join('');
return fin(T, c[i], `Le triangle $A'B'C'$ est le symétrique du triangle $ABC$ par rapport à un point $O$. On sait que $AB = ${c[0]}$ cm, $BC = ${c[1]}$ cm et $AC = ${c[2]}$ cm.\n**Quelle est la longueur de $[${im(S[i])}]$ (en cm) ?**`,
h1, `Le point $${im(S[i][0])}$ est l'image de $${S[i][0]}$ et le point $${im(S[i][1])}$ est l'image de $${S[i][1]}$. De quel côté $[${im(S[i])}]$ est-il l'image ?`,
`$[${im(S[i])}]$ est l'image de $[${S[i]}]$. Une symétrie centrale conserve les longueurs : $${im(S[i])} = ${S[i]} = ${c[i]}$ cm.`,
[...[0, 1, 2].filter((j) => j !== i).map((j) => [c[j], 'C\'est la longueur d\'un autre côté du triangle. Relis les lettres du segment demandé.']), [c[0] + c[1] + c[2], 'C\'est le périmètre du triangle. On demande un seul côté.'], [2 * c[i], 'Tu as doublé la longueur. Après un demi-tour, un segment se superpose à son image.']]);
}
} else if (t === 2) {
const subType = this.randChoice(['segment_len', 'triangle_perim', 'center_dist']);
if (subType === 'segment_len') {
const N = (x) => this._h5_n(x), fin = (title, v, statement, hint1, hint2, solution, F) => ({ chapterId: '5G2', tier: t, title, type: 'exact', statement, answer: this._h5_a(v), hint1, hint2, solution, fautes: F.filter(([x], i) => Number.isInteger(Math.round(x * 1e6) / 1e2) && Math.abs(x - v) > 1e-9 && F.findIndex(([y]) => Math.abs(y - x) < 1e-9) === i).map(([x, m]) => ({ a: this._h5_a(x), m })), _v: { k: '5G2.lu', f: 1 } });
const R = (a, b, ex) => this.randInt(a, b, ex), T = "Conservation de la longueur d'un segment (5ème)", f = R(0, 3), L = R(8, 30) / 2, a = R(2, 2 * L - 2, [L]) / 2, b = L - a, dit = `Un segment $[AB]$ a pour image $[A'B']$ par une symétrie centrale`;
const [s, v, h2, sol, F] = [
[`${dit}, et $AB = ${N(L)}$ cm. Le point $I$ est le milieu de $[AB]$, et $I'$ est son image.\n**Quelle est la longueur $A'I'$ (en cm) ?**`, L / 2, 'De quel segment $[A\'I\']$ est-il l\'image ? Calcule d\'abord la longueur de ce segment.', `$I$ est le milieu de $[AB]$ : $AI = ${N(L)} \\div 2 = ${N(L / 2)}$ cm.\nLa symétrie centrale conserve les longueurs : $A'I' = AI = ${N(L / 2)}$ cm.`, [[L, 'C\'est la longueur de tout le segment image. Où se trouve $I\'$ sur ce segment ?'], [2 * L, 'Tu as multiplié par $2$. Le segment $[A\'I\']$ n\'est qu\'une partie de $[A\'B\']$.'], [L / 4, 'Un milieu partage un segment en deux parties, pas en quatre.']]],
[`${dit}. On a $AB = ${N(L)}$ cm et le centre n'est pas sur la droite $(AB)$. On trace seulement ces deux segments.\n**Quelle longueur de trait trace-t-on en tout (en cm) ?**`, 2 * L, 'Combien mesure le segment image ? Compte ensuite les deux segments.', `La symétrie centrale conserve les longueurs : $A'B' = AB = ${N(L)}$ cm.\nEn tout, on trace $${N(L)} + ${N(L)} = ${N(2 * L)}$ cm.`, [[L, 'C\'est la longueur d\'un seul des deux segments. On demande la longueur totale.'], [4 * L, 'L\'image n\'est pas plus longue que le segment de départ. Compte seulement les deux segments.'], [1.5 * L, 'L\'image n\'est pas plus courte que le segment de départ : un demi-tour ne change pas les longueurs.']]],
[`${dit}. Un point $M$ est sur le segment $[AB]$, avec $AM = ${N(a)}$ cm et $MB = ${N(b)}$ cm.\n**Quelle est la longueur $A'B'$ (en cm) ?**`, L, 'Commence par calculer la longueur $AB$, avec les deux morceaux donnés.', `$M$ est sur $[AB]$ : $AB = ${N(a)} + ${N(b)} = ${N(L)}$ cm.\nLa symétrie centrale conserve les longueurs : $A'B' = AB = ${N(L)}$ cm.`, [[a, 'C\'est la longueur d\'un seul morceau. Le segment entier en a deux.'], [b, 'C\'est la longueur d\'un seul morceau. Le segment entier en a deux.'], [Math.abs(a - b), 'Tu as soustrait les deux longueurs. Le point $M$ est entre $A$ et $B$ : fais un dessin.'], [2 * L, 'Tu as doublé la longueur. Après un demi-tour, un segment se superpose à son image.']]],
[`${dit}, et $AB = ${N(L)}$ cm. Un point $M$ est sur le segment $[AB]$, avec $AM = ${N(a)}$ cm. Son image est $M'$.\n**Quelle est la longueur $M'B'$ (en cm) ?**`, b, 'De quel segment $[M\'B\']$ est-il l\'image ? Calcule d\'abord la longueur de ce segment.', `$M$ est sur $[AB]$ : $MB = ${N(L)} - ${N(a)} = ${N(b)}$ cm.\nLa symétrie centrale conserve les longueurs : $M'B' = MB = ${N(b)}$ cm.`, [[a, 'C\'est la longueur $AM$, égale à $A\'M\'$. Relis les lettres du segment demandé.'], [L, 'C\'est la longueur de tout le segment image. Où se trouve $M\'$ sur ce segment ?'], [L + a, 'Tu as additionné. Le point $M$ est entre $A$ et $B$ : fais un dessin.']]]
][f];
return fin(T, v, s, 'Un demi-tour déplace une figure sans la déformer : chaque segment se superpose à son image.', h2, sol, F);
} else if (subType === 'triangle_perim') {
let a, b, c;
do { a = this.randInt(3, 7); b = this.randInt(4, 8); c = this.randInt(5, 9); } while (a + b <= c || a + c <= b);
const perim = a + b + c;
return {
chapterId: '5G2',
tier: 2,
title: "Conservation du périmètre par symétrie centrale",
statement: `Un triangle $ABC$ a pour côtés $AB = ${a}\\text{ cm}$, $BC = ${b}\\text{ cm}$ et $AC = ${c}\\text{ cm}$.\n**Quel est le périmètre en cm de son triangle symétrique $A'B'C'$ ?**`,
type: "exact",
answer: String(perim),
hint1: `Calcule le périmètre du triangle $ABC$ : $${a} + ${b} + ${c}$. La symétrie centrale conserve les périmètres.`,
solution: `$$\\mathcal{P} = ${a} + ${b} + ${c} = ${perim}\\text{ cm}$$\nLa symétrie centrale conservant les distances, le périmètre reste de **${perim} cm**.`
};
} else {
const forme = this.randInt(0, 6), cas = forme < 2 ? 0 : forme === 2 ? 1 : forme < 5 ? 2 : 3, N = (x) => this._h5_n(x), dec = (x) => this._h5_a(x);
const d = cas === 0 ? this.randInt(6, 24) / 2 : cas === 1 ? this.randInt(8, 60) : this.randInt(4, 14), b = this.randInt(1, d - 1, [d / 2]);
const v = cas < 2 ? 2 * d : cas === 2 ? d + b : 2 * d - b;
const debut = `Le point $A'$ est le symétrique de $A$ par rapport à $O$, et $OA = ${N(d)}\\text{ cm}$.`;
const l = cas < 2 ? [[d, cas ? 'C\'est la distance d\'une nacelle au centre. Pour aller à l\'autre nacelle, il faut passer par le centre, puis continuer.' : 'C\'est la distance de $A$ au centre. Pour arriver en $A\'$, on continue de l\'autre côté de $O$, sur la même longueur.'], [d / 2, 'Tu as divisé par $2$. Or le centre est entre les deux points : la distance cherchée est plus grande que celle de l\'énoncé.']]
: [[2 * d, 'C\'est la distance $AA\'$. On demande la distance entre $B$ et $A\'$ : place $B$ sur ton dessin.'], [d, 'C\'est la distance $OA$, égale à $OA\'$. Le point $B$ n\'est pas en $O$ : place-le sur ton dessin.'], [Math.abs(d - b), cas === 2 ? 'C\'est la distance $AB$. Regarde de quel côté de $O$ se trouve $A\'$.' : 'C\'est la distance $OB$. Il faut continuer jusqu\'en $A\'$, de l\'autre côté de $O$.'], [cas === 2 ? 2 * d - b : d + b, cas === 2 ? 'La longueur donnée part de $O$, et non de $A$. Refais ton dessin.' : 'La longueur donnée part de $A$, et non de $O$. Refais ton dessin.'], [2 * d + b, 'Tu as ajouté la longueur donnée à $AA\'$. Or $B$ est entre $A$ et $A\'$.'], [b, `C'est la longueur $${cas === 2 ? 'OB' : 'AB'}$, donnée dans l'énoncé.`]];
return {
chapterId: '5G2',
tier: 2,
title: "Distance entre le point et son image",
statement: [`${debut}\n**Quelle est la longueur totale du segment $[AA']$ en cm ?**`, `Deux nacelles d'une grande roue sont symétriques par rapport au centre de la roue. Chacune est à $${d}$ m du centre.\n**Quelle distance sépare ces deux nacelles (en m) ?**`, `${debut} Le point $B$ est sur le segment $[OA]$ et $OB = ${b}\\text{ cm}$.\n**Quelle est la distance entre $B$ et $A'$ (en cm) ?**`, `${debut} Le point $B$ est sur le segment $[OA]$ et $AB = ${b}\\text{ cm}$.\n**Quelle est la distance entre $B$ et $A'$ (en cm) ?**`][cas],
type: "exact",
answer: dec(v),
hint1: cas === 1 ? 'Le centre de la roue est le milieu du segment qui joint les deux nacelles.' : "Le centre est le milieu du segment qui joint le point à son image.",
hint2: cas === 0 ? 'Ici, le segment $[AA\']$ est formé de $[AO]$ et de $[OA\']$, qui ont la même longueur.' : cas === 1 ? 'Ici, on va d\'une nacelle au centre, puis du centre à l\'autre nacelle : compare ces deux trajets.' : `Fais un dessin avec $A$, $B$, $O$ et $A'$ dans cet ordre. Pour aller de $B$ à $A'$, on passe par $O$${cas === 3 ? ' : quelle est la longueur $OB$ ?' : '.'}`,
solution: cas === 0 ? `$$AA' = 2 \\times OA = 2 \\times ${N(d)} = ${N(v)}\\text{ cm}$$` : cas === 1 ? `Le centre est le milieu du segment qui joint les deux nacelles. La distance cherchée est donc $2 \\times ${d} = ${v}$ m.` : `$O$ est le milieu de $[AA']$, donc $OA' = OA = ${d}$ cm.\n${cas === 3 ? `Le point $B$ est sur $[OA]$, donc $OB = ${d} - ${b} = ${d - b}$ cm.\n` : ''}Le point $O$ est entre $B$ et $A'$, donc $BA' = OB + OA' = ${cas === 3 ? d - b : b} + ${d} = ${v}$ cm.`,
fautes: l.filter(([x], i) => x !== v && l.findIndex(([y]) => y === x) === i).map(([x, m]) => ({ a: dec(x), m })),
_v: { k: '5G2.dist' }
};
}
} else if (t === 3) {
const subType = this.randChoice(['angle_conserv', 'parallel_property']);
if (subType === 'angle_conserv') {
const deg = this.randInt(25, 75);
return {
chapterId: '5G2',
tier: 3,
title: "Conservation des angles (5ème)",
statement: `Un angle $\\widehat{ABC}$ mesure $${deg}^\\circ$. Par une symétrie centrale, quelle est la mesure de son angle image en degrés ?`,
type: "exact",
answer: String(deg),
hint1: "La symétrie centrale conserve les mesures d'angles.",
solution: `La symétrie centrale conserve les angles, donc l'angle image mesure également $${deg}^\\circ$.`
};
} else {
const [p, q, c] = this.shuffle('ABCDEFGHIJKLMNPRSTUVZ'.split('')).slice(0, 3), cas = this.randChoice([0, 0, 0, 1, 1, 2, 3, 3, 4, 5, 6]), k = this.randInt(2, 9), d = `$(${p}${q})$`, im = `$(${p}'${q}')$`, O = `$${c}$`;
const O4 = ['Parallèles et distinctes', 'Confondues', 'Perpendiculaires', 'Les informations ne suffisent pas pour choisir'], ans = [O4[1], O4[0], O4[3], O4[2], O4[3], O4[0], O4[3]][cas], surD = cas > 2 && cas < 6;
const donne = this.randChoice([
[`La droite ${d} passe par le point ${O}.`, `Le point ${O} est le milieu du segment $[${p}${q}]$, et $${c}${p} = ${k}$ cm.`, `Les points $${p}$, $${q}$ et ${O} sont alignés.`],
[`La droite ${d} ne passe pas par le point ${O}.`, `Les points $${p}$, $${q}$ et ${O} sont les sommets d'un triangle, et $${c}${p} = ${k}$ cm.`, `Tous les points de la droite ${d} sont à au moins $${k}$ cm du point ${O}.`],
[`Le point ${O} est à $${k}$ cm du point $${p}$.`, `Le point ${O} est à la même distance, $${k}$ cm, des points $${p}$ et $${q}$.`, `Le segment $[${p}${q}]$ mesure $${k}$ cm.`],
[`La droite $(d)$ est perpendiculaire à la droite ${d}.`, `La droite $(d)$ passe par ${O} et elle est perpendiculaire à la droite ${d}.`, `La droite $(d)$ coupe la droite ${d} en formant un angle de $90^\\circ$.`],
[`La droite $(d)$ est parallèle à la droite ${d}.`],
[`La droite $(d)$ est parallèle à la droite ${d} et distincte de celle-ci. Elle passe par ${O}.`],
[`La droite $(d)$ passe par ${O} et elle est perpendiculaire à la droite ${d}.`, `La droite $(d)$ passe par $${p}$ et elle est perpendiculaire à la droite ${d}.`]
][cas]);
const PAR = 'L\'image d\'une droite par une symétrie centrale est une droite qui lui est parallèle.', opts = this.shuffle(O4.slice());
const M = surD ? { [O4[0]]: 'Compare l\'image à la droite $(d)$, et non à la droite de départ. Essaie plusieurs dessins.', [O4[1]]: 'Fais un dessin, puis déplace le centre en respectant l\'énoncé. L\'image tombe-t-elle à chaque fois sur $(d)$ ?', [O4[2]]: 'Quelle est la direction de $(d)$ ? L\'image a-t-elle une autre direction que la droite de départ ?', [O4[3]]: 'Que sait-on de la direction de l\'image ? Et de la position du centre ? Compare-la ensuite à $(d)$.' }
: { [O4[0]]: ans === O4[3] ? 'Essaie de placer les points autrement, en respectant l\'énoncé. L\'image est-elle toujours à côté de la droite ?' : 'Où est le centre par rapport à la droite ? Fais un dessin avec cette information.', [O4[1]]: ans === O4[3] ? 'Essaie de placer les points autrement, en respectant l\'énoncé. L\'image tombe-t-elle toujours sur la droite ?' : 'Où est le centre par rapport à la droite ? Fais un dessin avec cette information.', [O4[2]]: 'Un demi-tour ne change pas la direction d\'une droite. Fais un dessin pour le vérifier.', [O4[3]]: 'Traduis l\'énoncé : le centre est-il sur la droite, oui ou non ?' };
return {
title: "Position relative d'une droite et de son image",
statement: `${donne}\nOn construit l'image ${im} de la droite ${d} par la symétrie de centre ${O}.\n**Que peut-on affirmer sur les droites ${surD ? '$(d)$' : d} et ${im} ?**`,
type: "mcq",
options: opts,
answer: ans,
correctIndex: opts.indexOf(ans),
hint1: 'Un demi-tour ne change pas la direction d\'une droite.',
hint2: surD ? `Compare la direction de ${im} à celle de ${d}, puis à celle de $(d)$.` : 'Fais un dessin. La position du centre par rapport à la droite est-elle connue ?',
solution: `${PAR}\n` + [
`Ici, la droite ${d} passe par le centre ${O}, qui est sa propre image. La droite ${im} est parallèle à ${d} et passe aussi par ${O} : les deux droites sont **confondues**.`,
`Ici, le centre ${O} n'est pas sur la droite ${d}. Un demi-tour amène la droite de l'autre côté de ${O} : les deux droites sont **parallèles et distinctes**.`,
`Ici, on ne sait pas si le centre ${O} est sur la droite ${d}. S'il est dessus, les droites sont confondues ; sinon, elles sont parallèles et distinctes. **Les informations ne suffisent pas.**`,
`Ici, $(d)$ est perpendiculaire à ${d}. Si deux droites sont parallèles, toute droite perpendiculaire à l'une est perpendiculaire à l'autre : $(d)$ et ${im} sont **perpendiculaires**.`,
`Ici, $(d)$ et ${im} sont toutes les deux parallèles à ${d}, donc parallèles entre elles. Mais on ne connaît pas la position du centre ${O} : elles peuvent être confondues ou distinctes. **Les informations ne suffisent pas.**`,
`Ici, $(d)$ passe par le centre ${O} et la droite ${d} n'y passe pas. Un demi-tour amène ${d} de l'autre côté de $(d)$, sans changer sa direction : $(d)$ et ${im} sont **parallèles et distinctes**.`,
`Ici, la droite $(d)$ ne dit pas si le centre ${O} est sur la droite ${d}. S'il est dessus, les droites ${d} et ${im} sont confondues ; sinon, elles sont parallèles et distinctes. **Les informations ne suffisent pas.**`][cas],
fautes: O4.filter((x) => x !== ans).map((a) => ({ a, m: M[a] })),
_v: { k: '5G2.pos', f: 1 }
};
}
} else {
const S = this.randInt(24, 60), inverse = this.randInt(0, 1), m = this.randChoice([1, -1]);
let c; do { c = this.randInt(Math.ceil(S / 4), Math.floor(2 * S / 5)); } while (3 * c === S);
const tout = 2 * S - c, k = Math.sqrt(c / S / 2), [B, C] = this.randChoice([[[-178, 52], [-118, -84]], [[-184, -34], [-132, 88]], [[-150, 92], [-180, -26]]]).map(([x, y]) => [m * x, y]);
const bleu = [[0, 0], B, C], D = [k * (B[0] + C[0]), k * (B[1] + C[1])], rouge = bleu.map(([x, y]) => [D[0] - x, D[1] - y]), violet = [[0, 0], [k * B[0], k * B[1]], D, [k * C[0], k * C[1]]];
const pts = bleu.concat(rouge), bord = (i, f) => f(...pts.map((P) => P[i])), x0 = bord(0, Math.min) - 6, y0 = bord(1, Math.min) - 6, w = Math.ceil(bord(0, Math.max) - x0 + 6), h = Math.ceil(bord(1, Math.max) - y0 + 6);
const forme = (L, nom, clair, f) => `<polygon points="${L.map(([x, y]) => `${(x - x0).toFixed(1)},${(y - y0).toFixed(1)}`).join(' ')}" fill="var(--fig-${nom}, ${clair})" fill-opacity="${f}" stroke="var(--fig-${nom}, ${clair})" stroke-width="2" stroke-linejoin="round"/>`;
const ox = D[0] / 2 - x0, oy = D[1] / 2 - y0;
const fig = this._h5_svg(w, h, forme(bleu, 'bleu', '#2563eb', 0.2) + forme(rouge, 'rouge', '#dc2626', 0.2) + forme(violet, 'violet', '#7c3aed', 0.45) + `<circle cx="${ox.toFixed(1)}" cy="${oy.toFixed(1)}" r="3.6" fill="var(--text-main, #0f172a)"/>` + this._h5_tx(ox, oy - 8, 'O', { size: 14, weight: 700 }), w)
.replace('<svg ', '<svg role="img" aria-label="Un triangle bleu et un triangle rouge, symétriques par rapport au point O. Ils se recouvrent en partie : la partie commune, au milieu, est coloriée en violet." ');
const debut = `Le triangle rouge est le symétrique du triangle bleu par rapport au point $O$. Leur partie commune est en violet.\n${fig}`;
return {
chapterId: '5G2',
tier: 4,
title: "Défi : Conservation de l'aire (5ème)",
statement: inverse
? `${debut}Toute la surface coloriée a une aire de $${tout}$ cm². La partie violette a une aire de $${c}$ cm².\n\n**Quelle est l'aire du triangle bleu, partie violette comprise, en cm² ?**`
: `${debut}Le triangle bleu, partie violette comprise, a une aire de $${S}$ cm². La partie violette a une aire de $${c}$ cm².\n\n**Quelle est l'aire de toute la surface coloriée, en cm² ?**`,
type: "exact",
answer: String(inverse ? S : tout),
hint1: "La figure image est superposable à la figure de départ : que peut-on dire de leurs aires ?",
hint2: inverse
? `Imagine que tu additionnes les aires des deux triangles : la partie violette est comptée deux fois. Tu trouves donc $${tout} + ${c}$.`
: `Les deux triangles ont la même aire. Mais si tu calcules $${S} + ${S}$, combien de fois comptes-tu la partie violette ?`,
solution: inverse
? `Si on additionne les aires des deux triangles, on compte la partie violette deux fois : on trouve $${tout} + ${c} = ${2 * S}$ cm².\n\nUne symétrie centrale conserve les aires : les deux triangles ont la même aire. L'aire du triangle bleu est donc $${2 * S} \\div 2 = ${S}$ cm².`
: `Une symétrie centrale conserve les aires : le triangle rouge a aussi une aire de $${S}$ cm².\n\nOn additionne : $${S} + ${S} = ${2 * S}$ cm². La partie violette est dans les deux triangles : on l'a comptée deux fois, on la retire une fois.\n\nLa surface coloriée a une aire de $${2 * S} - ${c} = ${tout}$ cm².`
};
}
},
_h5_old5G5(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const subType = this.randChoice(['opp_side', 'perimeter', 'opp_angle', 'consec_angle']);
if (subType === 'opp_side') {
const L = this.randInt(4, 28);
const quadSet = this.randChoice([
{ name: 'ABCD', side1: 'AB', side2: 'CD' },
{ name: 'ABCD', side1: 'BC', side2: 'AD' },
{ name: 'EFGH', side1: 'EF', side2: 'GH' },
{ name: 'KLMN', side1: 'KL', side2: 'MN' },
{ name: 'PQRS', side1: 'PQ', side2: 'RS' }
]);
return {
chapterId: '5G5',
tier: 1,
title: "Côtés opposés d'un parallélogramme",
statement: `Dans un parallélogramme $${quadSet.name}$, on donne $${quadSet.side1} = ${L}\\text{ cm}$.\n**Quelle est la longueur du côté opposé $${quadSet.side2}$ en cm ?**`,
type: "exact",
answer: String(L),
hint1: "Dans un parallélogramme, les côtés opposés ont la même longueur.",
solution: `Les côtés opposés d'un parallélogramme sont de même longueur : $${quadSet.side2} = ${quadSet.side1} = ${L}\\text{ cm}$.`
};
} else if (subType === 'perimeter') {
const a = this.randInt(4, 25);
let b = this.randInt(3, 20);
if (b === a) b = a + 3;
const perim = 2 * (a + b);
return {
chapterId: '5G5',
tier: 1,
title: "Périmètre d'un parallélogramme",
statement: `Dans un parallélogramme $EFGH$, les côtés consécutifs mesurent $EF = ${a}\\text{ cm}$ et $FG = ${b}\\text{ cm}$.\n**Quel est le périmètre du parallélogramme en cm ?**`,
type: "exact",
answer: String(perim),
hint1: "Les côtés opposés ont la même longueur : $\\mathcal{P} = 2 \\times (\\text{somme de deux côtés consécutifs})$.",
solution: `$$\\mathcal{P} = 2 \\times (${a} + ${b}) = 2 \\times ${a + b} = ${perim}\\text{ cm}$$`
};
} else if (subType === 'opp_angle') {
let angleA = this.randInt(25, 155);
if (angleA === 90) angleA = 85;
return {
chapterId: '5G5',
tier: 1,
title: "Angles opposés d'un parallélogramme",
statement: `Dans un parallélogramme $ABCD$, l'angle $\\widehat{A}$ mesure $${angleA}^\\circ$.\n**Quelle est la mesure de l'angle opposé $\\widehat{C}$ en degrés ?**`,
type: "exact",
answer: String(angleA),
hint1: "Dans un parallélogramme, les angles opposés ont la même mesure.",
solution: `Les angles opposés sont égaux : $\\widehat{C} = \\widehat{A} = ${angleA}^\\circ$.`
};
} else {
let angleA = this.randInt(25, 155);
if (angleA === 90) angleA = 75;
const angleB = 180 - angleA;
return {
chapterId: '5G5',
tier: 1,
title: "Angles consécutifs d'un parallélogramme",
statement: `Dans un parallélogramme $ABCD$, l'angle $\\widehat{A}$ mesure $${angleA}^\\circ$.\n**Quelle est la mesure de l'angle consécutif $\\widehat{B}$ en degrés ?**`,
type: "exact",
answer: String(angleB),
hint1: "Dans un parallélogramme, deux angles consécutifs sont supplémentaires ($180^\\circ$).",
solution: `$$\\widehat{B} = 180^\\circ - ${angleA}^\\circ = ${angleB}^\\circ$$`
};
}
} else if (t === 2) {
const subType = this.randChoice(['area_direct', 'height_from_area', 'base_from_area']);
const b = this.randInt(4, 25);
const h = this.randInt(3, 16);
const aire = b * h;
if (subType === 'area_direct') {
return {
chapterId: '5G5',
tier: 2,
title: "Aire d'un parallélogramme",
statement: `Un parallélogramme a pour base $b = ${b}\\text{ cm}$ et pour hauteur correspondante $h = ${h}\\text{ cm}$.\n**Calculer son aire en $\\text{cm}^2$ :**`,
type: "exact",
answer: String(aire),
hint1: "Formule : $\\text{Aire} = \\text{base} \\times \\text{hauteur}$.",
solution: `$$\\text{Aire} = b \\times h = ${b} \\times ${h} = ${aire}\\text{ cm}^2$$`
};
} else if (subType === 'height_from_area') {
return {
chapterId: '5G5',
tier: 2,
title: "Hauteur d'un parallélogramme connaissant son aire",
statement: `Un parallélogramme a une aire de $${aire}\\text{ cm}^2$ et une base $b = ${b}\\text{ cm}$.\n**Quelle est sa hauteur relative $h$ en cm ?**`,
type: "exact",
answer: String(h),
hint1: "Formule inverse : $h = \\frac{\\text{Aire}}{\\text{base}}$.",
solution: `$$h = \\frac{${aire}}{${b}} = ${h}\\text{ cm}$$`
};
} else {
return {
chapterId: '5G5',
tier: 2,
title: "Base d'un parallélogramme connaissant son aire",
statement: `Un parallélogramme a une aire de $${aire}\\text{ cm}^2$ et une hauteur $h = ${h}\\text{ cm}$.\n**Quelle est la longueur de sa base $b$ en cm ?**`,
type: "exact",
answer: String(b),
hint1: "Formule inverse : $b = \\frac{\\text{Aire}}{\\text{hauteur}}$.",
solution: `$$b = \\frac{${aire}}{${h}} = ${b}\\text{ cm}$$`
};
}
} else if (t === 3) {
const L = this.shuffle('ABCDEFGHIJKLMNPRSTUVZ'.split('')).slice(0, 4), [P1, P2, P3, P4] = L, Q = L.join('');
const dec = () => (this.randInt(30, 120) / 10).toString().replace('.', '{,}');
const x = dec(), y = dec();
const ang = this.randChoice([`\\widehat{${P1}${P2}${P3}}`, `\\widehat{${P2}${P3}${P4}}`, `\\widehat{${P3}${P4}${P1}}`, `\\widehat{${P4}${P1}${P2}}`]);
const NC = "On ne peut pas conclure";
const cases = [
{ st: `$${Q}$ est un parallélogramme dont les diagonales $[${P1}${P3}]$ et $[${P2}${P4}]$ mesurent toutes les deux $${x}$ cm.`, a: "Un rectangle", s: `Les diagonales du parallélogramme $${Q}$ ont la même longueur : c'est un **rectangle** (rien n'indique qu'elles soient perpendiculaires, donc on ne peut pas affirmer que c'est un carré).` },
{ st: `$${Q}$ est un parallélogramme dont les diagonales $(${P1}${P3})$ et $(${P2}${P4})$ sont perpendiculaires.`, a: "Un losange", s: `Les diagonales du parallélogramme $${Q}$ sont perpendiculaires : c'est un **losange** (rien n'indique qu'elles aient la même longueur).` },
{ st: `$${Q}$ est un parallélogramme tel que $${P1}${P2} = ${P2}${P3} = ${x}$ cm.`, a: "Un losange", s: `$[${P1}${P2}]$ et $[${P2}${P3}]$ sont deux côtés **consécutifs** de même longueur ; dans un parallélogramme, les côtés opposés sont aussi égaux, donc les quatre côtés mesurent $${x}$ cm : c'est un **losange**.` },
{ st: `$${Q}$ est un parallélogramme tel que $${ang} = 90°$.`, a: "Un rectangle", s: `Un parallélogramme qui possède un angle droit a ses quatre angles droits (deux angles consécutifs sont supplémentaires) : $${Q}$ est un **rectangle**.` },
{ st: `$${Q}$ est un parallélogramme dont les diagonales sont perpendiculaires et mesurent toutes les deux $${x}$ cm.`, a: "Un carré", s: `Diagonales perpendiculaires : c'est un losange ; diagonales de même longueur : c'est un rectangle. À la fois losange et rectangle, $${Q}$ est un **carré**.` },
{ st: `$${Q}$ est un rectangle tel que $${P1}${P2} = ${P2}${P3} = ${x}$ cm.`, a: "Un carré", s: `Un rectangle qui a deux côtés consécutifs de même longueur a ses quatre côtés égaux : c'est aussi un losange, donc $${Q}$ est un **carré**.` },
{ st: `$${Q}$ est un losange tel que $${ang} = 90°$.`, a: "Un carré", s: `Un losange est un parallélogramme : avec un angle droit, il a ses quatre angles droits. C'est donc aussi un rectangle : $${Q}$ est un **carré**.` },
{ st: `$${Q}$ est un losange dont les diagonales $[${P1}${P3}]$ et $[${P2}${P4}]$ mesurent toutes les deux $${x}$ cm.`, a: "Un carré", s: `Un losange est un parallélogramme ; ses diagonales ont la même longueur, c'est donc aussi un rectangle : $${Q}$ est un **carré**.` },
{ st: `$${Q}$ est un rectangle dont les diagonales $(${P1}${P3})$ et $(${P2}${P4})$ sont perpendiculaires.`, a: "Un carré", s: `Un rectangle est un parallélogramme ; ses diagonales sont perpendiculaires, c'est donc aussi un losange : $${Q}$ est un **carré**.` },
{ st: `$${Q}$ est un parallélogramme tel que $${P1}${P2} = ${P3}${P4} = ${x}$ cm et $${P2}${P3} = ${P4}${P1} = ${y}$ cm.`, a: NC, s: `$[${P1}${P2}]$ et $[${P3}${P4}]$ sont des côtés **opposés**, de même que $[${P2}${P3}]$ et $[${P4}${P1}]$ : dans tout parallélogramme, les côtés opposés ont la même longueur. Ces données n'apportent rien : **on ne peut pas conclure** que $${Q}$ est un rectangle, un losange ou un carré.` },
{ st: `$${Q}$ est un parallélogramme de centre $O$ tel que $O${P1} = O${P3} = ${x}$ cm.`, a: NC, s: `Dans tout parallélogramme, les diagonales se coupent en leur milieu, donc $O${P1} = O${P3}$ est toujours vrai. Rien n'est dit sur l'autre diagonale : **on ne peut pas conclure**.` },
{ st: `$${Q}$ est un parallélogramme tel que $(${P1}${P2})$ est parallèle à $(${P3}${P4})$.`, a: NC, s: `Dans tout parallélogramme, les côtés opposés sont parallèles : cette donnée n'apporte rien, **on ne peut pas conclure**.` }
];
const c = this.randChoice(cases);
const opts = this.shuffle(["Un losange", "Un rectangle", "Un carré", NC]);
return {
chapterId: '5G5',
tier: 3,
title: "Caractérisation des quadrilatères particuliers (5ème)",
statement: `${c.st}\n**Quelle est la conclusion la plus précise que l'on peut en tirer ?**`,
type: "mcq",
options: opts,
answer: c.a,
correctIndex: opts.indexOf(c.a),
hint1: "Repère si la donnée porte sur les côtés, les angles ou les diagonales, et si elle est déjà vraie pour tout parallélogramme.",
solution: c.s
};
} else {
const challengeType = this.randChoice(['rect_half_diag', 'rect_full_diag', 'rhombus_diag_angle', 'rhombus_same_perim']);
if (challengeType === 'rect_half_diag') {
const d = this.randInt(5, 25) * 2;
return {
chapterId: '5G5',
tier: 4,
title: "Défi : Diagonales d'un rectangle (5ème)",
statement: `Dans un rectangle $ABCD$ de centre $O$, la diagonale $[AC]$ mesure $${d}\\text{ cm}$.\n**Quelle est la longueur du segment $[OB]$ en cm ?**`,
type: "exact",
answer: String(d / 2),
hint1: "Les diagonales d'un rectangle ont la même longueur et se coupent en leur milieu.",
solution: `Dans un rectangle, les diagonales sont égales ($BD = AC = ${d}\\text{ cm}$) et se coupent en leur milieu $O$ :\n$$OB = \\frac{BD}{2} = \\frac{${d}}{2} = ${d / 2}\\text{ cm}$$`
};
} else if (challengeType === 'rect_full_diag') {
const half = this.randInt(4, 20);
const full = 2 * half;
return {
chapterId: '5G5',
tier: 4,
title: "Défi : Diagonales d'un rectangle (5ème)",
statement: `Dans un rectangle $EFGH$ de centre $O$, on a $OE = ${half}\\text{ cm}$.\n**Quelle est la longueur de la diagonale $[HF]$ en cm ?**`,
type: "exact",
answer: String(full),
hint1: "Les diagonales ont la même longueur et se coupent en leur milieu, donc $HF = EG = 2 \\times OE$.",
solution: `$$HF = EG = 2 \\times OE = 2 \\times ${half} = ${full}\\text{ cm}$$`
};
} else if (challengeType === 'rhombus_diag_angle') {
const x = this.randInt(18, 72, [30, 45, 60]);
return {
chapterId: '5G5',
tier: 4,
title: "Défi : Diagonales d'un losange (5ème)",
statement: `$ABCD$ est un losange de centre $O$, et $\\widehat{OAB} = ${x}^\\circ$.\n**Quelle est la mesure de l'angle $\\widehat{OBA}$ en degrés ?**`,
type: "exact",
answer: String(90 - x),
hint1: "Regarde le triangle $AOB$ : ses côtés $[OA]$ et $[OB]$ sont portés par les diagonales du losange.",
hint2: "Quelle est la position relative des diagonales d'un losange ? Pense ensuite à la somme des angles d'un triangle.",
solution: `**Étape 1** : les diagonales d'un losange sont perpendiculaires, donc $\\widehat{AOB} = 90^\\circ$.\n**Étape 2** : la somme des angles du triangle $AOB$ vaut $180^\\circ$, donc $\\widehat{OBA} = 180 - 90 - ${x} = ${90 - x}^\\circ$.\n**Conclusion** : l'angle $\\widehat{OBA}$ mesure $${90 - x}^\\circ$.`
};
} else {
const c = this.randInt(6, 20);
const e = this.randInt(1, c - 3);
const a = c + e, b = c - e, perim = 4 * c;
return {
chapterId: '5G5',
tier: 4,
title: "Défi : Losange et parallélogramme de même périmètre (5ème)",
statement: `Le parallélogramme $EFGH$ a pour côtés consécutifs $EF = ${a}\\text{ cm}$ et $FG = ${b}\\text{ cm}$. Le losange $KLMN$ a le même périmètre que $EFGH$.\n**Quelle est la longueur d'un côté du losange en cm ?**`,
type: "exact",
answer: String(c),
hint1: "Calcule d'abord le périmètre du parallélogramme, puis utilise le fait qu'un losange a quatre côtés de même longueur.",
hint2: `Le périmètre de $EFGH$ s'écrit $2 \\times (${a} + ${b})$ : il reste à le partager entre les quatre côtés du losange.`,
solution: `**Étape 1** : $\\mathcal{P}_{EFGH} = 2 \\times (${a} + ${b}) = 2 \\times ${a + b} = ${perim}$ cm.\n**Étape 2** : les quatre côtés du losange ont la même longueur et leur somme vaut $${perim}$ cm, donc un côté mesure $${perim} \\div 4 = ${c}$ cm.\n**Conclusion** : le côté du losange $KLMN$ mesure $${c}$ cm.`
};
}
}
},
_h5_cfg5G2() {
const DEF = "**Symétrie centrale** : l'image d'un point par la symétrie de centre $O$ est le point tel que $O$ soit le **milieu** du segment qui les joint. C'est un demi-tour autour de $O$.";
const CONS = "**Propriétés** : la symétrie centrale conserve les longueurs, les angles, les aires, le parallélisme et l'alignement ; l'image d'une droite est une droite parallèle.";
return {
old: [2, 2, 1, 1],
force1: /Conservation|image|Longueur du segment/,
h1: [
[/Longueur du segment image/, "Demande-toi si un demi-tour peut modifier la longueur d'un segment."],
[/Angle du demi-tour/, "Une symétrie centrale est un demi-tour : quelle fraction d'un tour complet est-ce ?"],
[/Définition de la symétrie/, "Repense à la construction : on trace la demi-droite $[AO)$ et on reporte la longueur $AO$ de l'autre côté."],
[/Conservation de la longueur/, "Le segment image est superposable au segment de départ : compare leurs longueurs."],
[/Conservation du périmètre/, "Calcule le périmètre du triangle de départ ; le triangle image lui est superposable."],
[/Distance entre le point et son image/, "Le centre est le milieu du segment qui joint le point à son image."],
[/Position relative/, "Pense à ce que devient la direction d'une droite après un demi-tour."],
[/Conservation des angles/, "L'angle image est superposable à l'angle de départ."],
[/aire/, "La figure image est superposable à la figure de départ : que peut-on dire de leurs aires ?"]
],
h2: [
[/Définition|demi-tour|Distance entre/, DEF]
],
h2def: [CONS, CONS, CONS, CONS],
f: {
1: ['centre_lettre', 'milieu_def'],
2: ['image_origine', 'figures_centre', 'centre_lettre'],
3: ['image_centre', 'retrouver_centre', 'angle_image'],
4: ['antecedent', 'chaine_droite', 'para_diag']
}
};
},
_h5_gen5G2(t, fam) {
const R = (a, b, ex) => this.randInt(a, b, ex), N = x => this._h5_n(x), P = x => this._h5_p(x);
const DEF = "**Symétrie centrale** : deux points sont symétriques par rapport à un centre lorsque ce centre est le **milieu** du segment qui les joint.";
const CENTRE = "Une figure admet un **centre de symétrie** $O$ lorsqu'elle se superpose à elle-même par le demi-tour de centre $O$.";
if (fam === 'centre_lettre') {
const yes = ['H', 'I', 'N', 'O', 'S', 'X', 'Z'], no = ['A', 'B', 'C', 'D', 'E', 'K', 'M', 'T', 'U', 'V', 'W', 'Y'];
const inv = this.randInt(0, 19) < 7;
const g = this.randChoice(inv ? no : yes), bad = this.shuffle(inv ? yes : no).slice(0, 3), all = [g, ...bad].sort();
return this._h5_mcq({
title: 'Centre de symétrie : lettres',
statement: `On considère les lettres majuscules ${all.slice(0, 3).join(', ')} et ${all[3]}, écrites en caractères « bâton ».\n**${inv ? 'Laquelle ne possède pas de centre de symétrie ?' : 'Laquelle possède un centre de symétrie ?'}**`,
hint1: inv ? 'Imagine chaque lettre tournée d\'un demi-tour (tête en bas) : laquelle change d\'aspect ?' : 'Imagine chaque lettre tournée d\'un demi-tour (tête en bas) : laquelle reste identique ?',
hint2: CENTRE,
solution: inv
? `Après un demi-tour autour de leur centre, les lettres ${bad.join(', ')} se superposent à elles-mêmes : elles admettent un centre de symétrie.\nLa lettre **${g}** change d'aspect après un demi-tour : elle n'a pas de centre de symétrie (un axe de symétrie éventuel ne suffit pas).`
: `Après un demi-tour autour de son centre, la lettre **${g}** se superpose à elle-même : elle admet un centre de symétrie.\nLes lettres ${bad.join(', ')} changent d'aspect après un demi-tour (certaines ont seulement un axe de symétrie, ce qui est différent).`,
_v: { k: '5G2.lettre', g, inv }
}, g, bad);
}
if (fam === 'milieu_def') {
const d = R(2, 15) + this.randChoice([0, 0.5]), v = R(0, 1);
return this._h5_q({
title: v ? 'Symétrique et milieu (longueur totale)' : 'Symétrique et milieu (demi-longueur)',
statement: v ? `$A'$ est le symétrique de $A$ par rapport au point $O$, et $OA = ${N(d)}$ cm.\n**Quelle est la longueur $AA'$ (en cm) ?**` : `$A'$ est le symétrique de $A$ par rapport au point $O$, et $AA' = ${N(2 * d)}$ cm.\n**Quelle est la longueur $OA'$ (en cm) ?**`,
answer: this._h5_a(v ? 2 * d : d),
hint1: 'Fais un schéma : où se trouve le point $O$ sur le segment $[AA\']$ ?',
hint2: DEF,
solution: v ? `$O$ est le milieu de $[AA']$, donc $OA' = OA = ${N(d)}$ cm et $AA' = 2 \\times ${N(d)} = ${N(2 * d)}$ cm.` : `$O$ est le milieu de $[AA']$, donc $OA' = \\frac{AA'}{2} = ${N(2 * d)} \\div 2 = ${N(d)}$ cm.`,
_v: { k: '5G2.mil', d, v }
});
}
if (fam === 'figures_centre') {
const yes = ['un carré', 'un rectangle', 'un losange', 'un parallélogramme', 'un cercle', 'un segment', 'un hexagone régulier'];
const no = ['un triangle équilatéral', 'un triangle isocèle', 'un trapèze isocèle', 'un pentagone régulier', 'un cerf-volant', 'un demi-disque'];
const ny = R(1, 4), L = this.shuffle(this.shuffle(yes).slice(0, ny).concat(this.shuffle(no).slice(0, 5 - ny)));
return this._h5_q({
title: 'Figures ayant un centre de symétrie',
statement: `On considère : ${L.join(' ; ')}.\n**Combien de ces figures possèdent un centre de symétrie ?**`,
answer: String(ny),
hint1: 'Pour chaque figure, demande-toi si un demi-tour autour d\'un point bien choisi la superpose à elle-même.',
hint2: CENTRE + ' Le parallélogramme (donc aussi rectangle, losange, carré) a pour centre de symétrie le point d\'intersection de ses diagonales.',
solution: `Figures ayant un centre de symétrie : ${L.filter(x => yes.includes(x)).join(', ')}.\nLes autres (${L.filter(x => no.includes(x)).join(', ')}) n'en ont pas.\n**Conclusion** : $${ny}$ figure${ny > 1 ? 's' : ''}.`,
_v: { k: '5G2.fig', L }
});
}
const nz = (m) => { let v; do { v = R(-m, m); } while (v === 0); return v; };
if (fam === 'image_origine') {
const x = nz(5), y = nz(5);
return this._h5_q({
title: "Symétrique par rapport à l'origine",
statement: `Dans le repère ci-dessous, $A'$ est le symétrique du point $A$ par rapport à l'origine $O$.\n**Quelles sont les coordonnées de $A'$ ?** (sous la forme $(x;y)$)\n${this._h5_grid(5, [{ name: 'A', x, y }])}`,
answer: `(${-x};${-y})`,
hint1: "Lis d'abord les coordonnées de $A$, puis effectue le demi-tour autour de l'origine.",
hint2: DEF + " Dans un repère, le symétrique de $(x ; y)$ par rapport à l'origine est $(-x ; -y)$.",
solution: `**Étape 1** : lecture : $A(${x} ; ${y})$.\n**Étape 2** : $O$ est le milieu de $[AA']$ : on prend les opposés des coordonnées.\n**Conclusion** : $A'(${-x} ; ${-y})$.`,
_v: { k: '5G2.orig', x, y }
});
}
if (fam === 'image_centre' || fam === 'antecedent') {
let a, b, x, y, x2, y2;
do { a = R(-2, 2); b = R(-2, 2); x = R(-5, 5); y = R(-5, 5); x2 = 2 * a - x; y2 = 2 * b - y; } while ((x === a && y === b) || Math.abs(x2) > 5 || Math.abs(y2) > 5);
const ante = fam === 'antecedent';
const pts = ante ? [{ name: 'Ω', x: a, y: b }, { name: "B'", x: x2, y: y2 }] : [{ name: 'Ω', x: a, y: b }, { name: 'B', x, y }];
return this._h5_q({
title: ante ? 'Défi : retrouver un point à partir de son image' : 'Symétrique d\'un point par rapport à un centre',
statement: ante ? `Dans le repère ci-dessous, $B'$ est le symétrique d'un point $B$ par rapport au point $Ω$.\n**Quelles sont les coordonnées de $B$ ?** (sous la forme $(x;y)$)\n${this._h5_grid(5, pts)}` : `Dans le repère ci-dessous, on construit $B'$, symétrique de $B$ par rapport au point $Ω$.\n**Quelles sont les coordonnées de $B'$ ?** (sous la forme $(x;y)$)\n${this._h5_grid(5, pts)}`,
answer: ante ? `(${x};${y})` : `(${x2};${y2})`,
hint1: ante ? "Le symétrique est réciproque : $B$ est aussi le symétrique de $B'$ par rapport à $Ω$. Compte les carreaux de $B'$ à $Ω$, puis reporte-les au-delà de $Ω$." : "Compte le déplacement (horizontal puis vertical) pour aller de $B$ à $Ω$, puis refais le même déplacement à partir de $Ω$.",
hint2: "**Symétrie centrale** : $Ω$ est le milieu de $[BB']$ ; aller de $B$ à $Ω$ ou de $Ω$ à $B'$, c'est le même déplacement.",
solution: ante ? `**Étape 1** : $B'(${x2} ; ${y2})$ et $Ω(${a} ; ${b})$ : de $B'$ à $Ω$, on se déplace de $${a - x2}$ horizontalement et $${b - y2}$ verticalement.\n**Étape 2** : on refait ce déplacement à partir de $Ω$.\n**Conclusion** : $B(${x} ; ${y})$.` : `**Étape 1** : $B(${x} ; ${y})$ et $Ω(${a} ; ${b})$ : de $B$ à $Ω$, on se déplace de $${a - x}$ horizontalement et $${b - y}$ verticalement.\n**Étape 2** : on refait ce déplacement à partir de $Ω$.\n**Conclusion** : $B'(${x2} ; ${y2})$.`,
_v: { k: '5G2.ctr', a, b, x: ante ? x2 : x, y: ante ? y2 : y }
});
}
if (fam === 'retrouver_centre') {
let a, b, x, y; do { a = R(-4, 4); b = R(-4, 4); x = R(-6, 6); y = R(-6, 6); } while ((x === a && y === b) || Math.abs(2 * a - x) > 6 || Math.abs(2 * b - y) > 6);
const x2 = 2 * a - x, y2 = 2 * b - y;
const moitie = (mot, u, m) => (u === m ? `${mot} est la même pour $M$ et pour $M'$ : $${u}$. C'est aussi celle de $I$.` : `de $M$ à $M'$, ${mot} ${m > u ? 'augmente' : 'diminue'} de $${2 * Math.abs(m - u)}$. À mi-chemin, elle ${m > u ? 'augmente' : 'diminue'} de $${Math.abs(m - u)}$ : $${u} ${m > u ? '+' : '-'} ${Math.abs(m - u)} = ${m}$.`);
return this._h5_q({
title: 'Retrouver le centre de symétrie',
statement: `Dans un repère, $M'(${x2} ; ${y2})$ est le symétrique de $M(${x} ; ${y})$ par rapport à un point $I$.\n**Quelles sont les coordonnées de $I$ ?** (sous la forme $(x;y)$)`,
answer: `(${a};${b})`,
hint1: "Le centre de symétrie est le milieu du segment $[MM']$ : cherche le point situé « à mi-chemin » horizontalement et verticalement.",
hint2: x === a ? `De $M$ à $M'$, l'ordonnée passe de $${y}$ à $${y2}$. Quel nombre est à mi-chemin ?` : `De $M$ à $M'$, l'abscisse passe de $${x}$ à $${x2}$. Quel nombre est à mi-chemin ? Fais de même pour les ordonnées.`,
solution: `Le centre $I$ est le milieu de $[MM']$ : il est à mi-chemin entre $M$ et $M'$.\n**Étape 1** : ${moitie('l\'abscisse', x, a)}\n**Étape 2** : ${moitie('l\'ordonnée', y, b)}\n**Conclusion** : $I(${a} ; ${b})$.`,
_v: { k: '5G2.mid', x, y, x2, y2 }
});
}
if (fam === 'angle_image') {
const A = R(30, 90), B = R(25, 150 - A), C = 180 - A - B;
return this._h5_q({
title: 'Angle dans un triangle image',
statement: `Le triangle $A'B'C'$ est le symétrique du triangle $ABC$ par rapport à un point $O$. On sait que $\\widehat{BAC} = ${A}°$ et $\\widehat{ABC} = ${B}°$.\n**Quelle est la mesure de l'angle $\\widehat{A'C'B'}$ (en degrés) ?**`,
answer: String(C),
hint1: "Calcule d'abord le troisième angle du triangle $ABC$, puis utilise une propriété de la symétrie centrale.",
hint2: "**La symétrie centrale conserve les angles** ; dans un triangle, la somme des mesures des angles est égale à $180°$.",
solution: `**Étape 1** : dans $ABC$ : $\\widehat{ACB} = 180° - ${A}° - ${B}° = ${C}°$.\n**Étape 2** : la symétrie centrale conserve les angles, donc $\\widehat{A'C'B'} = \\widehat{ACB}$.\n**Conclusion** : $\\widehat{A'C'B'} = ${C}°$.`,
_v: { k: '5G2.ang', A, B }
});
}
if (fam === 'chaine_droite') {
const a = R(-8, 8), o = R(-6, 6, [a]), p = R(-6, 6, [o]), a1 = 2 * o - a, a2 = 2 * p - a1;
return this._h5_q({
title: 'Défi : deux symétries successives',
statement: `Sur une droite graduée, on place $A$ d'abscisse $${a}$, $O$ d'abscisse $${o}$ et $P$ d'abscisse $${p}$.\n$A_1$ est le symétrique de $A$ par rapport à $O$, puis $A_2$ est le symétrique de $A_1$ par rapport à $P$.\n**Quelle est l'abscisse de $A_2$ ?**`,
answer: String(a2),
hint1: "Traite les deux symétries l'une après l'autre : la distance de $A$ à $O$ se reporte de l'autre côté de $O$.",
hint2: DEF + ' Sur une droite graduée, si $O$ est le milieu de $[AA_1]$, alors $A_1$ est à la même distance de $O$ que $A$, de l\'autre côté.',
solution: `**Étape 1** : de $A$ à $O$ : $${o} - ${P(a)} = ${o - a}$, donc $A_1$ a pour abscisse $${o} + ${P(o - a)} = ${a1}$.\n**Étape 2** : de $A_1$ à $P$ : $${p} - ${P(a1)} = ${p - a1}$, donc $A_2$ a pour abscisse $${p} + ${P(p - a1)} = ${a2}$.\n**Conclusion** : l'abscisse de $A_2$ est $${a2}$.`,
_v: { k: '5G2.chain', a, o, p }
});
}
let AC, BD, AB;
do { AC = R(6, 20); BD = R(4, 18); AB = R(4, 12); } while (AB >= (AC + BD) / 2 || AB <= Math.abs(AC - BD) / 2);
const v = R(0, 1);
return this._h5_q({
title: 'Défi : parallélogramme et centre de symétrie',
statement: `$ABCD$ est un parallélogramme de centre $O$, avec $AC = ${AC}$ cm, $BD = ${BD}$ cm et $AB = ${AB}$ cm.\n${v ? '**Quel est le périmètre du triangle $COD$ (en cm) ?**' : '**Quel est le périmètre du triangle $AOB$ (en cm) ?**'}`,
answer: this._h5_a(AC / 2 + BD / 2 + AB),
hint1: v ? "Le triangle $COD$ est le symétrique d'un autre triangle par rapport à $O$ : lequel ? Utilise aussi le fait que $O$ est le milieu des diagonales." : "Utilise le fait que $O$ est le milieu de chacune des diagonales pour trouver $OA$ et $OB$.",
hint2: "**Parallélogramme** : son centre $O$ est le milieu des diagonales, et c'est un centre de symétrie (le symétrique de $A$ est $C$, celui de $B$ est $D$). La symétrie centrale conserve les longueurs.",
solution: `**Étape 1** : $O$ milieu des diagonales : $${v ? 'OC' : 'OA'} = ${AC} \\div 2 = ${N(AC / 2)}$ cm et $${v ? 'OD' : 'OB'} = ${BD} \\div 2 = ${N(BD / 2)}$ cm.\n**Étape 2** : ${v ? `$[CD]$ est le symétrique de $[AB]$ par rapport à $O$, donc $CD = AB = ${AB}$ cm` : `$AB = ${AB}$ cm`}.\n**Étape 3** : périmètre $= ${N(AC / 2)} + ${N(BD / 2)} + ${AB} = ${N(AC / 2 + BD / 2 + AB)}$ cm.`,
_v: { k: '5G2.para', AC, BD, AB }
});
},
_h5_cfg5G5() {
const PARA = "**Parallélogramme** : ses côtés opposés sont parallèles et de même longueur, ses angles opposés ont la même mesure, deux angles consécutifs sont supplémentaires, et ses diagonales se coupent en leur milieu.";
const AIRE = "**Aire du parallélogramme** : $\\mathcal{A} = \\text{base} \\times \\text{hauteur}$, avec la hauteur relative à cette base.";
const QP = "**Quadrilatères particuliers** : un parallélogramme qui a un angle droit ou des diagonales de même longueur est un **rectangle** ; deux côtés consécutifs de même longueur ou des diagonales perpendiculaires, c'est un **losange** ; à la fois rectangle et losange, c'est un **carré**.";
return {
old: [3, 2, 1, 2],
force1: /Caractérisation/,
h1: [
[/Angles consécutifs/, "Deux angles consécutifs d'un parallélogramme forment ensemble un angle plat."],
[/Côtés opposés/, "Les côtés opposés d'un parallélogramme sont superposables."],
[/Périmètre d'un parallélogramme/, "Le périmètre est la somme des quatre côtés ; les côtés opposés sont égaux deux à deux."],
[/Angles opposés/, "Un parallélogramme a un centre de symétrie : les angles opposés sont symétriques l'un de l'autre."],
[/Aire d'un parallélogramme/, "Multiplie la base par la hauteur qui lui est relative."],
[/Base d'un parallélogramme/, "L'aire est le produit de la base par la hauteur : divise l'aire par la hauteur."],
[/Hauteur d'un parallélogramme/, "L'aire est le produit de la base par la hauteur : divise l'aire par la base."],
[/Caractérisation/, "Rappelle-toi quelle propriété des diagonales ou des côtés caractérise chacun des quadrilatères particuliers."],
[/Diagonales d'un losange/, "Quelle est la position relative des diagonales d'un losange ? Pense ensuite à la somme des angles d'un triangle."],
[/même périmètre/, "Calcule d'abord le périmètre du parallélogramme, puis utilise le fait qu'un losange a quatre côtés de même longueur."],
[/Diagonales d'un rectangle/, "Les diagonales d'un rectangle ont la même longueur et se coupent en leur milieu."]
],
h2: [
[/même périmètre/, "**Périmètres** : un parallélogramme a pour périmètre le double de la somme de deux côtés consécutifs ; un losange a quatre côtés de même longueur, son périmètre vaut quatre fois son côté."],
[/Aire|Base|Hauteur/, AIRE],
[/Caractérisation|losange|rectangle/, QP]
],
h2def: [PARA, AIRE, QP, QP],
f: {
1: ['diag_milieu', 'conv_aire'],
2: ['diag_double', 'angles_para', 'aire_para_fig', 'conv_aire'],
3: ['nature_quad', 'aire_para_fig', 'angle_losange', 'aire_unite'],
4: ['perimetre_aire', 'angle_diag_losange', 'nature_quad', 'dalles']
}
};
},
_h5_paraFig(dx, lab) {
const A = [40, 160], B = [220, 160], C = [220 + dx, 50], D = [40 + dx, 50], H = [D[0], 160];
let s = `<polygon points="${A.join(',')} ${B.join(',')} ${C.join(',')} ${D.join(',')}" fill="rgba(16,185,129,0.1)" stroke="#047857" stroke-width="1.8"/>`;
s += this._h5_ln(D[0], D[1], H[0], H[1], { dash: '5 3', stroke: '#dc2626', w: 1.6 }) + `<path d="M ${H[0] + 9} 160 L ${H[0] + 9} 151 L ${H[0]} 151" fill="none" stroke="#334155" stroke-width="1"/>`;
s += this._h5_tx(A[0] - 10, A[1] + 6, 'A') + this._h5_tx(B[0] + 10, B[1] + 6, 'B') + this._h5_tx(C[0] + 10, C[1] - 2, 'C') + this._h5_tx(D[0] - 10, D[1] - 2, 'D') + this._h5_tx(H[0], 176, 'H', { size: 11 });
s += this._h5_tx(130, 178, lab.base, { fill: '#047857' }) + this._h5_tx(H[0] + 26, 110, lab.h, { fill: '#dc2626' }) + this._h5_tx((B[0] + C[0]) / 2 + 30, 108, lab.side);
return this._h5_svg(340, 190, s).replace('<svg ', `<svg role="img" aria-label="Parallélogramme ABCD, côté [AB] en bas, côtés [AD] et [BC] obliques. En pointillés, la hauteur [DH], avec H sur [AB] et un angle droit en H. Étiquettes : ${lab.base} sur [AB], ${lab.h} sur [DH], ${lab.side} sur [BC]." `);
},
_h5_gen5G5(t, fam) {
const R = (a, b, ex) => this.randInt(a, b, ex), N = x => this._h5_n(x);
const PARA = "**Parallélogramme** : ses diagonales se coupent en leur **milieu** ; ses côtés opposés sont de même longueur ; ses angles opposés sont égaux et deux angles consécutifs sont supplémentaires.";
const AIRE = "**Aire du parallélogramme** : $\\mathcal{A} = \\text{base} \\times \\text{hauteur}$ (la hauteur est perpendiculaire à la base).";
const QP = "**Quadrilatères particuliers** : un parallélogramme qui a un angle droit ou des diagonales de même longueur est un **rectangle** ; deux côtés consécutifs de même longueur ou des diagonales perpendiculaires, c'est un **losange** ; à la fois rectangle et losange, c'est un **carré**.";
if (fam === 'conv_aire') {
const two = t >= 2 && Math.random() < 0.5, f = two ? 10000 : 100;
const [gr, pe] = this.randChoice(two ? [['m', 'cm'], ['dm', 'mm']] : [['m', 'dm'], ['dm', 'cm'], ['cm', 'mm']]);
const n = R(2, 95), desc = Math.random() < 0.5;
const big = n / 10, small = n * (f / 10), res = desc ? small : big;
const de = desc ? `${N(big)}\\text{ ${gr}}^2` : `${N(small)}\\text{ ${pe}}^2`;
const vers = desc ? pe : gr;
return this._h5_q({
title: 'Convertir une aire',
statement: `Compléter l'égalité (donner le nombre seul) :\n$$${de} = \\ldots\\text{ ${vers}}^2$$`,
answer: this._h5_a(res),
hint1: "Chaque unité d'aire vaut 100 fois l'unité immédiatement inférieure (et non 10 fois). Compte les rangs entre les deux unités.",
hint2: two ? `Entre $\\text{${gr}}^2$ et $\\text{${pe}}^2$, il y a deux rangs : le facteur est $100 \\times 100 = 10\\,000$. Ici, on ${desc ? 'multiplie' : 'divise'} par ce facteur.` : `Entre $\\text{${gr}}^2$ et $\\text{${pe}}^2$, il y a un rang : on ${desc ? 'multiplie' : 'divise'} par $100$.`,
solution: `**Étape 1** : de $\\text{${desc ? gr : pe}}^2$ à $\\text{${vers}}^2$, il y a ${two ? 'deux rangs' : 'un rang'} : on ${desc ? 'multiplie' : 'divise'} par $${N(f)}$.\n**Étape 2** : $${de} = ${N(res)}\\text{ ${vers}}^2$.\n**Conclusion** : le nombre manquant est $${N(res)}$.`,
_v: { k: '5G5.conv', n, f, desc }
});
}
if (fam === 'aire_unite') {
const [u1, u2, f] = this.randChoice([['m', 'dm', 10], ['cm', 'mm', 10], ['m', 'cm', 100]]);
const b = R(2, 12), h = f === 100 ? 5 * R(4, 30) : R(3, 15);
const conv = b * f, res = conv * h;
return this._h5_q({
title: "Aire d'un parallélogramme : changer d'unité",
statement: `Un parallélogramme a une base de $${b}$ ${u1} et une hauteur relative à cette base de $${h}$ ${u2}.\n**Quelle est son aire, en $\\text{${u2}}^2$ ?**`,
answer: String(res),
hint1: "La base et la hauteur ne sont pas dans la même unité : convertis d'abord la base dans l'unité de la hauteur.",
hint2: `$${b}$ ${u1} $= ${N(conv)}$ ${u2}.`,
solution: `**Étape 1** : $${b}\\text{ ${u1}} = ${N(conv)}\\text{ ${u2}}$.\n**Étape 2** : $\\mathcal{A} = ${N(conv)} \\times ${h} = ${N(res)}\\text{ ${u2}}^2$.\n**Conclusion** : l'aire est $${N(res)}\\text{ ${u2}}^2$.`,
_v: { k: '5G5.unit', b, h, f }
});
}
if (fam === 'dalles') {
const b = R(2, 9), h = R(2, 6), c = this.randChoice([10, 20, 25, 50]);
const aCm = b * h * 10000, aDalle = c * c, nb = aCm / aDalle;
return this._h5_q({
title: 'Défi : carreler un parallélogramme',
statement: `Une terrasse a la forme d'un parallélogramme de base $${b}$ m et de hauteur relative à cette base $${h}$ m. On la recouvre de dalles carrées de $${c}$ cm de côté, et on considère que les morceaux découpés sont réutilisés.\n**Combien de dalles faut-il ?**`,
answer: String(nb),
hint1: "Calcule l'aire de la terrasse et l'aire d'une dalle dans la même unité, puis divise.",
hint2: `L'aire d'une dalle est $${c} \\times ${c} = ${N(aDalle)}\\text{ cm}^2$.`,
solution: `**Étape 1** : aire de la terrasse : $${b} \\times ${h} = ${b * h}\\text{ m}^2$, soit $${N(aCm)}\\text{ cm}^2$ car $1\\text{ m}^2 = 10\\,000\\text{ cm}^2$.\n**Étape 2** : aire d'une dalle : $${c} \\times ${c} = ${N(aDalle)}\\text{ cm}^2$.\n**Étape 3** : $${N(aCm)} \\div ${N(aDalle)} = ${N(nb)}$.\n**Conclusion** : il faut $${N(nb)}$ dalles.`,
_v: { k: '5G5.dal', b, h, c }
});
}
if (fam === 'diag_milieu' || fam === 'diag_double') {
const d = R(3, 12) + this.randChoice([0, 0.5]), dbl = fam === 'diag_double';
return this._h5_q({
title: dbl ? 'Diagonales du parallélogramme (longueur totale)' : 'Diagonales du parallélogramme (moitié)',
statement: dbl ? `$EFGH$ est un parallélogramme de centre $O$, et $OF = ${N(d)}$ cm.\n**Quelle est la longueur de la diagonale $[FH]$ (en cm) ?**` : `$EFGH$ est un parallélogramme de centre $O$, et la diagonale $[EG]$ mesure $${N(2 * d)}$ cm.\n**Quelle est la longueur $OE$ (en cm) ?**`,
answer: this._h5_a(dbl ? 2 * d : d),
hint1: 'Où se trouve le centre $O$ sur chacune des diagonales ?',
hint2: PARA,
solution: dbl ? `Les diagonales se coupent en leur milieu, donc $O$ est le milieu de $[FH]$ : $FH = 2 \\times ${N(d)} = ${N(2 * d)}$ cm.` : `Les diagonales se coupent en leur milieu, donc $O$ est le milieu de $[EG]$ : $OE = ${N(2 * d)} \\div 2 = ${N(d)}$ cm.`,
_v: { k: '5G5.diag', d, dbl }
});
}
if (fam === 'angles_para') {
const a = R(35, 145, [90]);
return this._h5_q({
title: 'Angles d\'un parallélogramme',
statement: `$ABCD$ est un parallélogramme tel que $\\widehat{DAB} = ${a}°$.\n**Quelle est la mesure de l'angle $\\widehat{ADC}$ (en degrés) ?**`,
answer: String(180 - a),
hint1: 'Les angles $\\widehat{DAB}$ et $\\widehat{ADC}$ sont-ils opposés ou consécutifs ?',
hint2: PARA,
solution: `$\\widehat{DAB}$ et $\\widehat{ADC}$ sont deux angles consécutifs (ils ont en commun le côté $[AD]$), donc ils sont supplémentaires :\n$\\widehat{ADC} = 180° - ${a}° = ${180 - a}°$.`,
_v: { k: '5G5.sup', a }
});
}
if (fam === 'aire_para_fig') {
const h = R(3, 8), side = h + R(1, 3), dx = R(30, 70), b = R(Math.floor(Math.sqrt(side * side - h * h)) + 1, 12);
return this._h5_q({
title: 'Aire d\'un parallélogramme sur une figure',
statement: `Sur la figure (qui n'est pas en vraie grandeur), $ABCD$ est un parallélogramme avec $AB = ${b}$ cm, $BC = ${side}$ cm et $DH = ${h}$ cm.\n**Quelle est l'aire de $ABCD$ (en cm²) ?**\n${this._h5_paraFig(dx, { base: `${b} cm`, h: `${h} cm`, side: `${side} cm` })}`,
answer: String(b * h),
hint1: 'Repère la hauteur tracée et la base à laquelle elle est perpendiculaire ; le côté oblique ne sert pas.',
hint2: AIRE,
solution: `**Étape 1** : $[DH]$ est la hauteur relative à la base $[AB]$.\n**Étape 2** : $\\mathcal{A} = AB \\times DH = ${b} \\times ${h} = ${b * h}$.\n**Conclusion** : l'aire est $${b * h}$ cm² (et non $${b} \\times ${side}$ : $BC$ n'est pas une hauteur).`,
_v: { k: '5G5.aire', b, h }
});
}
if (fam === 'nature_quad') {
const ty = this.randChoice(['quelconque', 'rectangle', 'losange', 'carré']), c1 = R(3, 9), c2 = c1 + R(1, 4), d1 = R(5, 12), d2 = d1 + R(1, 4);
let data;
if (ty === 'quelconque') data = `$\\widehat{ABC} = ${this.randChoice([R(50, 80), R(100, 130)])}°$ et $AB = ${c1}$ cm, $BC = ${c2}$ cm`;
if (ty === 'rectangle') data = this.randChoice([`$AC = BD = ${c2 + R(1, 3)}$ cm et $AB = ${c1}$ cm (avec $AB \\neq BC$)`, `$\\widehat{ABC} = 90°$ et $AB = ${c1}$ cm, $BC = ${c2}$ cm`]);
if (ty === 'losange') data = this.randChoice([`$AB = BC = ${c1}$ cm et $\\widehat{ABC} = ${this.randChoice([R(50, 80), R(100, 130)])}°$`, `ses diagonales sont perpendiculaires et $AC = ${d1}$ cm, $BD = ${d2}$ cm`]);
if (ty === 'carré') data = this.randChoice([`$AB = BC = ${c1}$ cm et $AC = BD$`, `ses diagonales sont perpendiculaires et de même longueur`, `$\\widehat{ABC} = 90°$ et $AB = BC = ${c1}$ cm`]);
const NM = { quelconque: 'Un parallélogramme (ni rectangle, ni losange)', rectangle: 'Un rectangle (non carré)', losange: 'Un losange (non carré)', 'carré': 'Un carré' };
return this._h5_mcq({
title: 'Nature d\'un parallélogramme',
statement: `$ABCD$ est un **parallélogramme** tel que : ${data}.\n**Quelle est la nature la plus précise de $ABCD$ ?**`,
hint1: 'Examine les données une par une : concernent-elles un angle, les côtés consécutifs ou les diagonales ? Chacune peut faire de $ABCD$ un quadrilatère particulier.',
hint2: QP,
solution: ty === 'quelconque' ? `Les côtés consécutifs n'ont pas la même longueur (pas un losange) et il n'y a ni angle droit ni diagonales de même longueur (pas un rectangle).\n**Conclusion** : ${NM[ty].toLowerCase()}.` : ty === 'rectangle' ? `Un parallélogramme ayant un angle droit ou des diagonales de même longueur est un rectangle ; ses côtés consécutifs sont différents, ce n'est donc pas un carré.\n**Conclusion** : ${NM[ty].toLowerCase()}.` : ty === 'losange' ? `Un parallélogramme ayant deux côtés consécutifs égaux ou des diagonales perpendiculaires est un losange ; ses diagonales n'ont pas la même longueur, ce n'est donc pas un carré.\n**Conclusion** : ${NM[ty].toLowerCase()}.` : `Les données font de $ABCD$ à la fois un rectangle et un losange.\n**Conclusion** : c'est un carré.`,
_v: { k: '5G5.nat', ty }
}, NM[ty], Object.keys(NM).filter(k => k !== ty).map(k => NM[k]));
}
if (fam === 'angle_losange') {
const a = R(40, 140, [90]);
return this._h5_q({
title: 'Angles d\'un losange',
statement: `$KLMN$ est un losange tel que $\\widehat{NKL} = ${a}°$.\n**Quelle est la mesure de l'angle $\\widehat{KLM}$ (en degrés) ?**`,
answer: String(180 - a),
hint1: 'Un losange est un parallélogramme particulier : les angles $\\widehat{NKL}$ et $\\widehat{KLM}$ sont-ils opposés ou consécutifs ?',
hint2: 'Un losange est un parallélogramme : deux angles consécutifs sont **supplémentaires** et deux angles opposés sont **égaux**.',
solution: `Le losange est un parallélogramme ; $\\widehat{NKL}$ et $\\widehat{KLM}$ sont consécutifs (côté commun $[KL]$), donc supplémentaires :\n$\\widehat{KLM} = 180° - ${a}° = ${180 - a}°$.`,
_v: { k: '5G5.sup', a }
});
}
if (fam === 'perimetre_aire') {
const a = R(4, 12), b = R(4, 12, [a, a / 2]), h = R(2, a - 1), P = 2 * (a + b);
return this._h5_q({
title: 'Défi : du périmètre à l\'aire',
statement: `$ABCD$ est un parallélogramme de périmètre $${P}$ cm, avec $AB = ${a}$ cm. La hauteur relative au côté $[BC]$ mesure $${h}$ cm.\n**Quelle est l'aire de $ABCD$ (en cm²) ?**`,
answer: String(b * h),
hint1: 'Commence par trouver la longueur $BC$ grâce au périmètre, puis utilise la hauteur relative à $[BC]$.',
hint2: "**Parallélogramme** : les côtés opposés sont de même longueur, donc $\\mathcal{P} = 2 \\times (AB + BC)$. **Aire** : base × hauteur relative à cette base.",
solution: `**Étape 1** : $AB + BC = ${P} \\div 2 = ${P / 2}$, donc $BC = ${P / 2} - ${a} = ${b}$ cm.\n**Étape 2** : $\\mathcal{A} = BC \\times h = ${b} \\times ${h} = ${b * h}$.\n**Conclusion** : l'aire est $${b * h}$ cm².`,
_v: { k: '5G5.pa', P, a, h }
});
}
const a = 2 * R(20, 70, [30, 45, 60]);
return this._h5_q({
title: 'Défi : angle et diagonale d\'un losange',
statement: `$ABCD$ est un losange tel que $\\widehat{DAB} = ${a}°$.\n**Quelle est la mesure de l'angle $\\widehat{ABD}$ (en degrés) ?**`,
answer: String((180 - a) / 2),
hint1: 'Regarde le triangle $ABD$ : que peut-on dire des côtés $[AB]$ et $[AD]$ d\'un losange ?',
hint2: "Un losange a ses quatre côtés de même longueur. Dans un triangle isocèle, les angles à la base sont égaux ; la somme des angles d'un triangle vaut $180°$.",
solution: `**Étape 1** : $AB = AD$ (côtés du losange), donc le triangle $ABD$ est isocèle en $A$.\n**Étape 2** : ses angles à la base sont égaux : $\\widehat{ABD} = \\widehat{ADB} = \\dfrac{180° - ${a}°}{2} = ${(180 - a) / 2}°$.\n**Conclusion** : $\\widehat{ABD} = ${(180 - a) / 2}°$.`,
_v: { k: '5G5.los', a }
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
_6E_grid({ vertical, axis, px, py, label }) {
const c = 22, nx = 10, ny = 7, ox = 12, oy = 12;
let inner = '';
for (let i = 0; i <= nx; i++) inner += `<line x1="${ox + i * c}" y1="${oy}" x2="${ox + i * c}" y2="${oy + ny * c}" stroke="var(--border-color, #cbd5e1)" stroke-width="1"/>`;
for (let j = 0; j <= ny; j++) inner += `<line x1="${ox}" y1="${oy + j * c}" x2="${ox + nx * c}" y2="${oy + j * c}" stroke="var(--border-color, #cbd5e1)" stroke-width="1"/>`;
if (vertical) {
inner += `<line x1="${ox + axis * c}" y1="${oy - 6}" x2="${ox + axis * c}" y2="${oy + ny * c + 6}" stroke="#2563eb" stroke-width="3"/>`;
inner += this._6svgText(ox + axis * c + 14, oy + ny * c + 2, '(d)', { size: 12, fill: '#2563eb', weight: '800' });
} else {
inner += `<line x1="${ox - 6}" y1="${oy + axis * c}" x2="${ox + nx * c + 6}" y2="${oy + axis * c}" stroke="#2563eb" stroke-width="3"/>`;
inner += this._6svgText(ox + nx * c - 10, oy + axis * c - 6, '(d)', { size: 12, fill: '#2563eb', weight: '800' });
}
inner += `<circle cx="${ox + px * c}" cy="${oy + py * c}" r="4" fill="#dc2626"/>`;
inner += this._6svgText(ox + px * c + 9, oy + py * c - 7, label, { size: 13, fill: '#dc2626', weight: '800' });
return this._6svg(nx * c + 2 * ox, ny * c + 2 * oy, inner, 260);
},
_6E_iso(h, showFace = false) {
const nx = h.length, ny = h[0].length;
let hmax = 1;
h.forEach(r => r.forEach(v => { if (v > hmax) hmax = v; }));
const s = 26, a = 22.5, b = 13;
const ox = 22 + ny * a, oy = 22 + hmax * s;
const W = Math.round(44 + (nx + ny) * a), H = Math.round(44 + hmax * s + (nx + ny) * b + (showFace ? 18 : 0));
const P = (i, j, k) => `${Math.round((ox + (i - j) * a) * 10) / 10},${Math.round((oy + (i + j) * b - k * s) * 10) / 10}`;
const cubes = [];
for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) for (let k = 0; k < h[i][j]; k++) cubes.push([i, j, k]);
cubes.sort((u, v) => (u[0] + u[1] + u[2]) - (v[0] + v[1] + v[2]));
const st = 'stroke="#1e3a8a" stroke-width="1.2" stroke-linejoin="round"';
let inner = '';
for (const [i, j, k] of cubes) {
inner += `<polygon points="${P(i, j, k + 1)} ${P(i + 1, j, k + 1)} ${P(i + 1, j + 1, k + 1)} ${P(i, j + 1, k + 1)}" fill="#bfdbfe" ${st}/>`;
inner += `<polygon points="${P(i + 1, j, k)} ${P(i + 1, j + 1, k)} ${P(i + 1, j + 1, k + 1)} ${P(i + 1, j, k + 1)}" fill="#3b82f6" ${st}/>`;
inner += `<polygon points="${P(i, j + 1, k)} ${P(i + 1, j + 1, k)} ${P(i + 1, j + 1, k + 1)} ${P(i, j + 1, k + 1)}" fill="#93c5fd" ${st}/>`;
}
if (showFace) {
const x = Math.round(ox + (nx / 2 - ny) * a - 18);
const y = Math.round(oy + (nx / 2 + ny) * b + 24);
inner += this._6svgText(x, y, 'FACE', { size: 12, fill: '#dc2626', weight: '800' });
}
const dit = `Assemblage de cubes. Hauteurs des piles, de l'arrière vers l'avant droit : ${h.map(l => l.join(', ')).join(' ; ')}.`;
return this._6svg(W, H, inner, 240).replace('<svg ', `<svg role="img" aria-label="${dit}" `);
},
_6E_heap(nx, ny, hmax) {
let h;
do { h = this._6E_heapOnce(nx, ny, hmax); } while (h.flat().reduce((s, v) => s + v, 0) < nx * ny || h.flat().filter(v => v > 0).length < 3);
return h;
},
_6E_heapOnce(nx, ny, hmax) {
const h = [];
for (let i = 0; i < nx; i++) {
h.push([]);
for (let j = 0; j < ny; j++) {
let m = hmax;
if (i > 0) m = Math.min(m, h[i - 1][j]);
if (j > 0) m = Math.min(m, h[i][j - 1]);
const lo = (i === 0 && j === 0) ? 1 : 0;
h[i].push(m < lo ? m : this.randInt(lo, m));
}
}
if (h[0][0] < 2 && hmax >= 2) h[0][0] = 2;
return h;
},
generate6G2(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const ch = '6G2';
const W = x => this._6tex(x), A = x => this._6ans(x);
const len = (lo, hi) => (Math.random() < 0.6 ? this.randInt(lo, hi) : this.randInt(lo * 10, hi * 10) / 10);
if (t === 1) {
const sub = this.randChoice(['def', 'dist', 'conserv', 'axes']);
if (sub === 'def') {
const form = this.randChoice(['def', 'nom', 'contre', 'equi', 'figure']);
if (form === 'figure') {
const [P, Q, I] = this._6E_pts(3);
const th = this.randChoice([-25, -15, -8, 0, 8, 15, 25]) * Math.PI / 180;
const sg = this.randChoice([-1, 1]);
const phi = this.randInt(115, 125);
const cx = 170, cy = 128;
const u = [Math.cos(th), -Math.sin(th)], n = [-Math.sin(th), -Math.cos(th)];
const at = (a, b) => [Math.round((cx + a * u[0] + b * n[0]) * 10) / 10, Math.round((cy + a * u[1] + b * n[1]) * 10) / 10];
const noms = this.shuffle(['1', '2', '3', '4']);
const lignes = [
{ nom: noms[0], off: 0, ang: 90, role: 'med' },
{ nom: noms[1], off: 50 * sg, ang: 90, role: 'perp' },
{ nom: noms[2], off: -80 * sg, ang: 90, role: 'bout' },
{ nom: noms[3], off: 0, ang: sg > 0 ? phi : 180 - phi, role: 'obli' }
];
const trait = 'stroke="var(--text-main, #334155)" stroke-width="1.6"';
let s = '';
for (const l of lignes) {
const a = l.ang * Math.PI / 180, va = Math.cos(a), vb = Math.sin(a);
const [x1, y1] = at(l.off - 85 * va, -85 * vb), [x2, y2] = at(l.off + 85 * va, 85 * vb);
s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#2563eb" stroke-width="1.8"/>`;
const [tx, ty] = at(l.off + 99 * va, 99 * vb);
s += this._6svgText(tx, ty + 4, `(d${'₀₁₂₃₄'[+l.nom]})`, { size: 13, fill: '#2563eb', weight: '700' });
if (l.ang === 90) {
const d = l.off > 0 ? -9 : 9;
const [ax, ay] = at(l.off + d, 0), [bx, by] = at(l.off + d, 9), [ex, ey] = at(l.off, 9);
s += `<polyline points="${ax},${ay} ${bx},${by} ${ex},${ey}" fill="none" ${trait}/>`;
}
}
const [px, py] = at(-80, 0), [qx, qy] = at(80, 0);
s += `<line x1="${px}" y1="${py}" x2="${qx}" y2="${qy}" stroke="var(--text-main, #0f172a)" stroke-width="2.4"/>`;
for (const e of [-80, 80]) {
const [a1, b1] = at(e, -5), [a2, b2] = at(e, 5);
s += `<line x1="${a1}" y1="${b1}" x2="${a2}" y2="${b2}" stroke="var(--text-main, #0f172a)" stroke-width="2"/>`;
}
for (const e of [-30, 30]) {
const [a1, b1] = at(e - 2, -6), [a2, b2] = at(e + 2, 6);
s += `<line x1="${a1}" y1="${b1}" x2="${a2}" y2="${b2}" stroke="#dc2626" stroke-width="2"/>`;
}
const [ix, iy] = at(0, 0);
s += `<circle cx="${ix}" cy="${iy}" r="2.6" fill="var(--text-main, #0f172a)"/>`;
const [lpx, lpy] = at(-95, -14), [lqx, lqy] = at(95, -14), [lix, liy] = at(-14 * sg, -17);
s += this._6svgText(lpx, lpy + 4, P, { size: 14, weight: '700' }) + this._6svgText(lqx, lqy + 4, Q, { size: 14, weight: '700' }) + this._6svgText(lix, liy + 4, I, { size: 13, weight: '700' });
const fig = this._6svg(340, 256, s, 340);
const dn = role => `$(d_${lignes.find(l => l.role === role).nom})$`;
const correct = `la droite ${dn('med')}`;
return this._6E_mcq(ch, t, {
title: 'Reconnaître la médiatrice sur une figure',
statement: `Sur la figure codée ci-dessous, le point $${I}$ est le milieu du segment $[${P}${Q}]$.\n${fig}\n**Laquelle de ces droites est la médiatrice du segment $[${P}${Q}]$ ?**`,
hint1: 'La médiatrice d\'un segment doit remplir deux conditions à la fois : être perpendiculaire au segment (codage de l\'angle droit) et passer par son milieu (codage des longueurs égales).',
hint2: `Ici, la droite ${dn('obli')} passe bien par $${I}$, mais elle n'est pas perpendiculaire à $[${P}${Q}]$ : ce n'est pas elle. Regarde maintenant les droites qui portent un angle droit.`,
solution: `**Étape 1 :** les droites ${dn('med')}, ${dn('perp')} et ${dn('bout')} sont perpendiculaires à $[${P}${Q}]$ (angle droit codé) ; ${dn('obli')} ne l'est pas.\n**Étape 2 :** parmi ces trois droites, seule ${dn('med')} passe par le milieu $${I}$ de $[${P}${Q}]$ : ${dn('perp')} coupe le segment ailleurs et ${dn('bout')} passe par une extrémité.\n**Conclusion :** la médiatrice de $[${P}${Q}]$ est ${correct}.`,
skill: 'Chercher',
_v: { k: '6G2.fig', lignes: lignes.map(l => ({ nom: l.nom, off: l.off, ang: l.ang })) }
}, correct, lignes.filter(l => l.role !== 'med').map(l => `la droite $(d_${l.nom})$`));
}
if (form === 'nom') {
const [P, Q] = this._6E_pts(2);
const correct = `la médiatrice du segment $[${P}${Q}]$`;
return this._6E_mcq(ch, t, {
title: 'Nommer la médiatrice',
statement: `La droite $(d)$ est perpendiculaire au segment $[${P}${Q}]$ et passe par son milieu. **Comment appelle-t-on la droite $(d)$ ?**`,
hint1: 'Relis la définition des droites particulières liées à un segment : laquelle est caractérisée par un angle droit et par le milieu ?',
hint2: `Le milieu de $[${P}${Q}]$ est un point, pas une droite ; et $(d)$ coupe $(${P}${Q})$ en formant un angle droit.`,
solution: `Une droite perpendiculaire à un segment en son milieu est, par définition, la **médiatrice** de ce segment.\n**Conclusion :** $(d)$ est ${correct}.`,
skill: 'Communiquer',
_v: { k: '6G2.nom', P, Q }
}, correct, [
`le milieu du segment $[${P}${Q}]$`,
`une parallèle à la droite $(${P}${Q})$`,
`la droite $(${P}${Q})$`
]);
}
if (form === 'contre') {
const [P, Q, I] = this._6E_pts(3);
const manque = this.randChoice(['perp', 'milieu']);
let donnees, _v;
if (manque === 'perp') {
const a = this.randChoice([this.randInt(30, 80), this.randInt(100, 150)]);
donnees = `La droite $(d)$ coupe le segment $[${P}${Q}]$ en son milieu $${I}$, et l'un des angles formés par $(d)$ et $[${P}${Q}]$ mesure $${a}^\\circ$.`;
_v = { k: '6G2.contre', manque, a, P, Q };
} else {
const u = this.randInt(2, 9), v = u + this.randChoice([1, 2, 3, 4, 5]);
const [x, y] = this.randInt(0, 1) ? [u, v] : [v, u];
donnees = `La droite $(d)$ est perpendiculaire au segment $[${P}${Q}]$ et le coupe au point $${I}$, avec $${P}${I} = ${x}$ cm et $${I}${Q} = ${y}$ cm.`;
_v = { k: '6G2.contre', manque, x, y, P, Q };
}
const correct = manque === 'perp'
? `Non, car $(d)$ n'est pas perpendiculaire à $[${P}${Q}]$.`
: `Non, car $(d)$ ne passe pas par le milieu de $[${P}${Q}]$.`;
return this._6E_mcq(ch, t, {
title: 'Reconnaître une médiatrice',
statement: `${donnees}\n**La droite $(d)$ est-elle la médiatrice du segment $[${P}${Q}]$ ?**`,
hint1: 'La médiatrice doit remplir deux conditions à la fois : être perpendiculaire au segment et passer par son milieu. Vérifie-les une par une.',
hint2: manque === 'perp'
? `$(d)$ passe bien par le milieu de $[${P}${Q}]$. Regarde maintenant l'angle qu'elle forme avec le segment.`
: `$(d)$ est bien perpendiculaire à $[${P}${Q}]$. Regarde maintenant si $${I}$ est le milieu du segment.`,
solution: manque === 'perp'
? `**Étape 1 :** $(d)$ passe par le milieu $${I}$ de $[${P}${Q}]$ : cette condition est remplie.\n**Étape 2 :** un angle de $${_v.a}^\\circ$ n'est pas un angle droit : $(d)$ n'est pas perpendiculaire à $[${P}${Q}]$.\n**Conclusion :** ${correct}`
: `**Étape 1 :** $(d)$ est perpendiculaire à $[${P}${Q}]$ : cette condition est remplie.\n**Étape 2 :** $${P}${I} = ${_v.x}$ cm et $${I}${Q} = ${_v.y}$ cm ne sont pas égales : $${I}$ n'est pas le milieu de $[${P}${Q}]$.\n**Conclusion :** ${correct}`,
skill: 'Raisonner',
_v
}, correct, [
`Oui, car $(d)$ coupe le segment $[${P}${Q}]$.`,
manque === 'perp' ? `Oui, car $(d)$ passe par le milieu de $[${P}${Q}]$.` : `Oui, car $(d)$ est perpendiculaire à $[${P}${Q}]$.`,
manque === 'perp' ? `Non, car $(d)$ ne passe pas par le milieu de $[${P}${Q}]$.` : `Non, car $(d)$ n'est pas perpendiculaire à $[${P}${Q}]$.`
]);
}
if (form === 'equi') {
const [P, Q, M] = this._6E_pts(3);
const x = this.randInt(3, 12), pq = this.randInt(2, 2 * x - 1);
const correct = `$${M}$ appartient à la médiatrice du segment $[${P}${Q}]$.`;
return this._6E_mcq(ch, t, {
title: 'Point à égale distance de deux points',
statement: `On a $${P}${Q} = ${pq}$ cm. Le point $${M}$ vérifie $${M}${P} = ${x}$ cm et $${M}${Q} = ${x}$ cm. **Que peut-on affirmer ?**`,
hint1: `Compare les distances $${M}${P}$ et $${M}${Q}$, puis rappelle-toi la propriété caractéristique de la médiatrice.`,
hint2: `$${M}$ est à la même distance de $${P}$ et de $${Q}$. Pour le milieu, compare $${M}${P} + ${M}${Q}$ avec $${P}${Q}$.`,
solution: `**Étape 1 :** $${M}${P} = ${M}${Q} = ${x}$ cm : $${M}$ est équidistant de $${P}$ et de $${Q}$.\n**Étape 2 :** tout point équidistant des extrémités d'un segment appartient à sa médiatrice.\n**Étape 3 :** $${M}$ n'est pas le milieu de $[${P}${Q}]$ : sinon on aurait $${M}${P} + ${M}${Q} = ${P}${Q}$, or $${x} + ${x} = ${2 * x}$ et $${P}${Q} = ${pq}$.\n**Conclusion :** ${correct}`,
skill: 'Raisonner',
_v: { k: '6G2.equi', x, pq, P, Q, M }
}, correct, [
`$${M}$ est le milieu du segment $[${P}${Q}]$.`,
`$${M}$ appartient à la droite $(${P}${Q})$.`,
`$${M}$ appartient à la perpendiculaire à $(${P}${Q})$ passant par $${P}$.`
]);
}
const [P, Q] = this._6E_pts(2);
const correct = `la droite perpendiculaire à $[${P}${Q}]$ en son milieu`;
return this._6E_mcq(ch, t, {
title: 'Définition de la médiatrice',
statement: `**Qu'est-ce que la médiatrice du segment $[${P}${Q}]$ ?**`,
hint1: 'La médiatrice est une droite liée à deux conditions : un angle droit et un point particulier du segment.',
hint2: 'Elle coupe le segment en son milieu.',
solution: `La médiatrice de $[${P}${Q}]$ est ${correct}.`,
skill: 'Communiquer',
_v: { k: '6G2.def', P, Q }
}, correct, [
`la droite perpendiculaire à $[${P}${Q}]$ passant par $${P}$`,
`la droite parallèle à $[${P}${Q}]$ passant par son milieu`,
`la droite $(${P}${Q})$`
]);
}
if (sub === 'dist') {
const [P, Q, M] = this._6E_pts(3);
const x = len(2, 15);
return this._6E_q(ch, t, {
title: 'Propriété de la médiatrice',
statement: `Le point $${M}$ appartient à la médiatrice du segment $[${P}${Q}]$ et $${M}${P} = ${W(x)}$ cm. **Quelle est la longueur $${M}${Q}$, en cm ?**`,
type: 'exact', answer: A(x),
hint1: `Repère sur quelle droite se trouve le point $${M}$ et ce que cela impose à ses distances aux points $${P}$ et $${Q}$.`,
hint2: 'Propriété : tout point de la médiatrice d’un segment est équidistant (à la même distance) des deux extrémités de ce segment.',
solution: `**Étape 1 :** $${M}$ appartient à la médiatrice du segment $[${P}${Q}]$.\n**Étape 2 :** or tout point de la médiatrice d'un segment est équidistant de ses extrémités, donc $${M}${Q} = ${M}${P}$.\n**Conclusion :** $${M}${Q} = ${W(x)}$ cm.`,
_v: { k: '6G2.same', x }
});
}
if (sub === 'conserv') {
const [P, Q, R] = this._6E_pts(3);
const kind = this.randInt(0, 2);
const x = kind === 1 ? this.randInt(15, 165) : len(2, 30);
const txt = [
{ s: `le segment $[${P}${Q}]$ mesure $${W(x)}$ cm. **Combien mesure son symétrique $[${P}'${Q}']$, en cm ?**`, w: 'Les longueurs' },
{ s: `l'angle $\\widehat{${P}${Q}${R}}$ mesure $${x}^\\circ$. **Combien mesure son symétrique $\\widehat{${P}'${Q}'${R}'}$, en degrés ?**`, w: 'Les angles' },
{ s: `la figure $\\mathcal{F}$ a une aire de $${W(x)}$ cm². **Quelle est l'aire de sa symétrique $\\mathcal{F}'$, en cm² ?**`, w: 'Les aires' }
][kind];
return this._6E_q(ch, t, {
title: 'La symétrie axiale conserve les mesures',
statement: `On utilise la symétrie d'axe $(d)$ : ${txt.s}`,
type: 'exact', answer: A(x),
hint1: 'Imagine le pliage le long de l’axe : la figure et son symétrique se superposent-ils exactement ?',
hint2: 'Propriété : la symétrie axiale conserve les longueurs, les mesures d’angles et les aires.',
solution: `**Étape 1 :** la figure et sa symétrique se superposent par pliage le long de $(d)$.\n**Étape 2 :** ${txt.w.toLowerCase()} sont donc ${kind === 1 ? 'conservés' : 'conservées'} par la symétrie axiale.\n**Conclusion :** la mesure cherchée est $${W(x)}$ ${kind === 1 ? 'degrés' : kind === 0 ? 'cm' : 'cm²'}.`,
_v: { k: '6G2.same', x }
});
}
const figs = [
['un carré', '4'], ['un rectangle qui n’est pas un carré', '2'], ['un losange qui n’est pas un carré', '2'],
['un triangle équilatéral', '3'], ['un triangle isocèle qui n’est pas équilatéral', '1'], ['un cercle', 'une infinité'],
['un segment', '2'], ['un parallélogramme quelconque', 'aucun'], ['un hexagone régulier', '6'], ['un triangle quelconque', 'aucun']
];
const idx = this.randInt(0, figs.length - 1);
const correct = figs[idx][1];
const typical = { 0: ['2', '8'], 1: ['4', 'aucun'], 2: ['4', 'aucun'], 3: ['1', '6'], 4: ['3', 'aucun'], 5: ['2', '4'], 6: ['1', 'une infinité'], 7: ['2', '4'], 8: ['3', '12'], 9: ['1', '3'] }[idx];
const pool = typical.concat(this.shuffle(['aucun', '1', '2', '3', '4', '6', 'une infinité'])).filter(o => o !== correct);
const pts = this._6E_pts(6);
const nm = {
0: `le carré $${pts.slice(0, 4).join('')}$`, 1: `le rectangle $${pts.slice(0, 4).join('')}$ (qui n’est pas un carré)`,
2: `le losange $${pts.slice(0, 4).join('')}$ (qui n’est pas un carré)`, 3: `le triangle équilatéral $${pts.slice(0, 3).join('')}$`,
4: `le triangle $${pts.slice(0, 3).join('')}$, isocèle en $${pts[0]}$ mais pas équilatéral`, 5: `un cercle de centre $${pts[0]}$`,
6: `le segment $[${pts[0]}${pts[1]}]$`, 7: `le parallélogramme $${pts.slice(0, 4).join('')}$ (ni rectangle, ni losange)`,
8: `l’hexagone régulier $${pts.join('')}$`, 9: `le triangle $${pts.slice(0, 3).join('')}$, dont les trois côtés ont des longueurs différentes`
}[idx];
const stmt = this.randChoice([
`**Combien d'axes de symétrie possède ${figs[idx][0]} ?**`,
`On considère ${nm}. **Combien possède-t-il d'axes de symétrie ?**`,
`${this.randChoice(['Léa', 'Hugo', 'Inès', 'Noah', 'Jade', 'Adam'])} a tracé ${nm} sur une feuille de papier calque. **Selon combien de droites différentes peut-on plier la figure pour que les deux parties se superposent exactement ?**`,
`**Combien de droites sont des axes de symétrie ${nm.startsWith("le ") ? "du " + nm.slice(3) : nm.startsWith("un ") ? "d’" + nm : "de " + nm} ?**`
]);
return this._6E_mcq(ch, t, {
title: 'Axes de symétrie des figures usuelles',
statement: stmt,
hint1: 'Dessine la figure à main levée et cherche toutes les droites de pliage possibles, sans en oublier ni en compter deux fois.',
hint2: 'Un axe de symétrie est une droite de pliage pour laquelle les deux parties se superposent exactement. Pour un polygone, on teste les diagonales et les médiatrices des côtés ; pour un cercle, les droites passant par son centre.',
solution: `On cherche les droites de pliage qui superposent exactement les deux moitiés de la figure.\n**Conclusion :** ${figs[idx][0]} possède **${correct === 'aucun' ? 'aucun axe' : correct === 'une infinité' ? "une infinité d'axes" : correct === '1' ? 'un seul axe' : correct + ' axes'}** de symétrie${correct === 'une infinité' ? ' (toutes les droites passant par son centre)' : ''}.`,
skill: 'Chercher',
_v: { k: '6G2.axes', idx }
}, correct, this.shuffle(pool));
}
if (t === 2) {
const sub = this.randChoice(['grid', 'prop', 'perim']);
if (sub === 'grid') {
const vertical = Math.random() < 0.5;
const [L] = this._6E_pts(1);
let axis, px, py, n;
if (vertical) {
axis = this.randInt(3, 7); n = this.randInt(1, Math.min(axis, 10 - axis));
px = axis + this.randChoice([-1, 1]) * n; py = this.randInt(1, 6);
if (px < 0 || px > 10) px = axis + n;
} else {
axis = this.randInt(2, 5); n = this.randInt(1, Math.min(axis, 7 - axis));
py = axis + this.randChoice([-1, 1]) * n; px = this.randInt(1, 9);
}
const fig = this._6E_grid({ vertical, axis, px, py, label: L });
return this._6E_q(ch, t, {
title: 'Symétrique d’un point sur quadrillage',
statement: `Sur ce quadrillage, on construit le point $${L}'$, symétrique du point $${L}$ par rapport à la droite $(d)$.\n${fig}\n**Combien de carreaux y a-t-il entre $${L}$ et $${L}'$ ?**`,
type: 'exact', answer: A(2 * n),
hint1: `Compte le nombre de carreaux entre $${L}$ et l'axe $(d)$, perpendiculairement à l'axe.`,
hint2: `$${L}'$ est de l'autre côté de $(d)$, à la même distance : l'axe est la médiatrice de $[${L}${L}']$.`,
solution: `$${L}$ est à $${n}$ carreau${n > 1 ? 'x' : ''} de $(d)$, donc $${L}'$ aussi, de l'autre côté. Ils sont séparés de $2 \\times ${n} = ${2 * n}$ carreaux.`,
skill: 'Représenter',
_v: { k: '6G2.grid', vertical, axis, px, py }
});
}
if (sub === 'prop') {
const [P, Q, M] = this._6E_pts(3);
const x = this.randInt(3, 12);
let y; do { y = this.randInt(2, 2 * x - 1); } while (y === x);
const correct = `Il appartient à la médiatrice de $[${P}${Q}]$.`;
return this._6E_mcq(ch, t, {
title: 'Point équidistant de deux points',
statement: `On sait que $${P}${Q} = ${y}$ cm et que $${M}${P} = ${M}${Q} = ${x}$ cm. **Que peut-on affirmer sur le point $${M}$ ?**`,
hint1: `Le point $${M}$ est à la même distance de $${P}$ et de $${Q}$.`,
hint2: 'Propriété caractéristique : les points équidistants des extrémités d’un segment sont sur sa médiatrice.',
solution: `$${M}${P} = ${M}${Q}$ : $${M}$ est équidistant de $${P}$ et $${Q}$, donc il appartient à la médiatrice de $[${P}${Q}]$. (Ce n'est pas le milieu, car $${x} \\neq ${W(y / 2)}$.)`,
_v: { k: '6G2.prop', P, Q }
}, correct, [`Il est le milieu de $[${P}${Q}]$.`, `Il appartient à la droite $(${P}${Q})$.`, `Il est sur le cercle de centre $${P}$ passant par $${Q}$.`]);
}
const [P, Q, R] = this._6E_pts(3);
let a, b, c;
do { a = len(2, 12); b = len(2, 12); c = len(2, 12); } while (!(a < b + c && b < a + c && c < a + b));
return this._6E_q(ch, t, {
title: 'Périmètre du symétrique d’un triangle',
statement: `Le triangle $${P}${Q}${R}$ a pour côtés $${P}${Q} = ${W(a)}$ cm, $${Q}${R} = ${W(b)}$ cm et $${P}${R} = ${W(c)}$ cm. On construit son symétrique $${P}'${Q}'${R}'$ par rapport à une droite $(d)$. **Quel est le périmètre du triangle $${P}'${Q}'${R}'$, en cm ?**`,
type: 'exact', answer: A(a + b + c),
hint1: 'La symétrie axiale conserve les longueurs.',
hint2: 'Le symétrique a donc le même périmètre que le triangle de départ.',
solution: `Les longueurs sont conservées : périmètre $= ${W(a)} + ${W(b)} + ${W(c)} = ${W(this._6r(a + b + c))}$ cm.`,
_v: { k: '6G2.sum', list: [a, b, c] }
});
}
if (t === 3) {
const sub = this.randChoice(['triangle', 'rect', 'axe']);
if (sub === 'triangle') {
const [P, Q, M] = this._6E_pts(3);
const x = len(3, 12);
let y; do { y = this.randInt(2, Math.max(2, Math.floor(2 * x) - 1)); } while (y === x);
return this._6E_q(ch, t, {
title: 'Médiatrice et périmètre',
statement: `Le point $${M}$ est sur la médiatrice de $[${P}${Q}]$, avec $${M}${P} = ${W(x)}$ cm et $${P}${Q} = ${y}$ cm. **Calcule le périmètre du triangle $${M}${P}${Q}$, en cm.**`,
type: 'exact', answer: A(2 * x + y),
hint1: `$${M}$ est sur la médiatrice de $[${P}${Q}]$ : $${M}${Q} = ${M}${P}$.`,
hint2: `Périmètre $= ${M}${P} + ${M}${Q} + ${P}${Q}$.`,
solution: `$${M}${Q} = ${M}${P} = ${W(x)}$ cm.\nPérimètre $= ${W(x)} + ${W(x)} + ${y} = ${W(this._6r(2 * x + y))}$ cm.`,
_v: { k: '6G2.sum', list: [x, x, y] }
});
}
if (sub === 'rect') {
const L = this.randInt(3, 15), l = this.randInt(2, L - 1);
const ask = this.randInt(0, 1);
return this._6E_q(ch, t, {
title: 'Symétrique d’un rectangle',
statement: `Un rectangle de longueur $${L}$ cm et de largeur $${l}$ cm a pour symétrique, par rapport à une droite $(d)$, le rectangle $\\mathcal{R}'$. **${ask === 0 ? "Quelle est l'aire de $\\mathcal{R}'$, en cm²" : "Quel est le périmètre de $\\mathcal{R}'$, en cm"} ?**`,
type: 'exact', answer: A(ask === 0 ? L * l : 2 * (L + l)),
hint1: 'La symétrie axiale conserve les longueurs et les aires.',
hint2: ask === 0 ? `Aire d'un rectangle : $L \\times \\ell$.` : `Périmètre d'un rectangle : $2 \\times (L + \\ell)$.`,
solution: ask === 0 ? `Même aire que le rectangle de départ : $${L} \\times ${l} = ${L * l}$ cm².` : `Même périmètre que le rectangle de départ : $2 \\times (${L} + ${l}) = ${2 * (L + l)}$ cm.`,
_v: { k: '6G2.rect', L, l, ask }
});
}
const [P, U, V] = this._6E_pts(3);
const kind = this.randInt(0, 1);
const ax = this.randChoice(['(d)', '(\\Delta)', `(${U}${V})`]);
const axTxt = `la droite $${ax}$`;
if (kind === 0) {
const correct = `le point $${P}$ lui-même`;
const stmt = this.randChoice([
`Le point $${P}$ appartient à l'axe de symétrie $${ax}$. **Quel est le symétrique de $${P}$ par rapport à $${ax}$ ?**`,
`On construit le symétrique de la figure par rapport à ${axTxt}. Le point $${P}$ est situé sur $${ax}$. **Quel est son symétrique ?**`,
`Le point $${P}$ est sur ${axTxt}. ${this.randChoice(['Léa', 'Hugo', 'Inès', 'Noah', 'Jade', 'Adam'])} plie la feuille le long de $${ax}$. **Avec quel point le point $${P}$ se superpose-t-il ?**`,
`Une figure est symétrique par rapport à ${axTxt}. Le point $${P}$ de cette figure est situé sur $${ax}$. **Quel est le symétrique de $${P}$ par rapport à $${ax}$ ?**`
]);
return this._6E_mcq(ch, t, {
title: 'Point situé sur l’axe',
statement: stmt,
hint1: 'Quand on plie le long de l’axe, que devient un point situé sur la ligne de pliage ?',
hint2: 'Un point de l’axe ne bouge pas.',
solution: `Un point de l'axe est son propre symétrique : c'est **${correct}**.`,
_v: { k: '6G2.axe', kind, P }
}, correct, ['il n’a pas de symétrique', `un point de $${ax}$ différent de $${P}$`, `un point situé à $1$ cm de $${P}$`]);
}
const correct = `la médiatrice du segment $[${P}${P}']$`;
const stmt = this.randChoice([
`Le point $${P}'$ est le symétrique du point $${P}$ par rapport à ${axTxt}, et $${P}$ n'est pas sur $${ax}$. **Que représente la droite $${ax}$ pour le segment $[${P}${P}']$ ?**`,
`On a construit le point $${P}'$, symétrique de $${P}$ par rapport à $${ax}$ (le point $${P}$ n'étant pas sur $${ax}$), puis on a tracé le segment $[${P}${P}']$. **Que peut-on dire de $${ax}$ pour ce segment ?**`,
`En pliant la feuille le long de $${ax}$, le point $${P}$ vient se superposer au point $${P}'$, distinct de $${P}$. **Que représente $${ax}$ pour le segment $[${P}${P}']$ ?**`
]);
return this._6E_mcq(ch, t, {
title: 'Axe de symétrie et médiatrice',
statement: stmt,
hint1: `$${ax}$ coupe $[${P}${P}']$ perpendiculairement…`,
hint2: '… et en son milieu.',
solution: `Par définition du symétrique, $${ax}$ est **${correct}**.`,
_v: { k: '6G2.axe', kind, P }
}, correct, [`une droite perpendiculaire à $[${P}${P}']$, sans passer forcément par son milieu`, `une droite passant par le milieu de $[${P}${P}']$, sans lui être forcément perpendiculaire`, `une droite parallèle à $(${P}${P}')$`, `la droite $(${P}${P}')$ elle-même`]);
}
const sub = this.randChoice(['two_med', 'kite', 'cerf']);
if (sub === 'two_med') {
const [P, Q, R, M] = this._6E_pts(4);
const x = len(2, 15);
const ask = this.randInt(0, 1);
return this._6E_q(ch, t, {
title: 'Point commun à deux médiatrices',
statement: `Le point $${M}$ appartient à la fois à la médiatrice de $[${P}${Q}]$ et à la médiatrice de $[${Q}${R}]$. On sait que $${M}${P} = ${W(x)}$ cm. **Calcule ${ask === 0 ? `$${M}${R}$` : `$${M}${P} + ${M}${Q} + ${M}${R}$`}, en cm.**`,
type: 'exact', answer: A(ask === 0 ? x : 3 * x),
hint1: `$${M}$ sur la médiatrice de $[${P}${Q}]$ : $${M}${P} = ${M}${Q}$.`,
hint2: `$${M}$ sur la médiatrice de $[${Q}${R}]$ : $${M}${Q} = ${M}${R}$.`,
solution: `$${M}${P} = ${M}${Q} = ${M}${R} = ${W(x)}$ cm.` + (ask === 0 ? '' : `\nSomme : $3 \\times ${W(x)} = ${W(3 * x)}$ cm.`),
_v: { k: '6G2.twomed', x, ask }
});
}
if (sub === 'kite') {
const [P, Q, C, D] = this._6E_pts(4);
const correct = `la médiatrice de $[${P}${Q}]$`;
return this._6E_mcq(ch, t, {
title: 'Construire une médiatrice avec deux points',
statement: `Les points distincts $${C}$ et $${D}$ vérifient $${C}${P} = ${C}${Q}$ et $${D}${P} = ${D}${Q}$. **Que représente la droite $(${C}${D})$ ?**`,
hint1: `$${C}$ et $${D}$ sont chacun équidistants de $${P}$ et $${Q}$.`,
hint2: 'Deux points distincts suffisent à définir une droite.',
solution: `$${C}$ et $${D}$ appartiennent tous deux à la médiatrice de $[${P}${Q}]$ ; comme ils sont distincts, $(${C}${D})$ est **${correct}**. C'est la méthode de construction au compas.`,
_v: { k: '6G2.kite', P, Q }
}, correct, [`une droite parallèle à $(${P}${Q})$`, `la droite $(${P}${Q})$`, `la perpendiculaire à $(${P}${Q})$ passant par $${P}$`]);
}
const [P, Q, R, S] = this._6E_pts(4);
const a = len(3, 12), b = len(3, 12);
return this._6E_q(ch, t, {
title: 'Quadrilatère obtenu par symétrie',
statement: `Dans le triangle $${P}${Q}${R}$, on a $${P}${R} = ${W(a)}$ cm et $${Q}${R} = ${W(b)}$ cm. Le point $${S}$ est le symétrique de $${R}$ par rapport à la droite $(${P}${Q})$. **Calcule le périmètre du quadrilatère $${P}${R}${Q}${S}$, en cm.**`,
type: 'exact', answer: A(2 * (a + b)),
hint1: `La symétrie d'axe $(${P}${Q})$ laisse $${P}$ et $${Q}$ fixes et envoie $${R}$ sur $${S}$.`,
hint2: `Donc $${P}${S} = ${P}${R}$ et $${Q}${S} = ${Q}${R}$.`,
solution: `$${P}${S} = ${P}${R} = ${W(a)}$ cm et $${Q}${S} = ${Q}${R} = ${W(b)}$ cm.\nPérimètre $= 2 \\times (${W(a)} + ${W(b)}) = ${W(this._6r(2 * (a + b)))}$ cm.`,
_v: { k: '6G2.sum', list: [a, a, b, b] }
});
},
generate6G5(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const ch = '6G5';
const A = x => this._6ans(x), W = x => this._6tex(x);
const rule = 'Il n’y a aucun trou : sous chaque cube visible, la colonne est remplie jusqu’au sol.';
if (t === 1) {
const sub = this.randChoice(['pave', 'heap', 'elem']);
if (sub === 'pave') {
const a = this.randInt(2, 4), b = this.randInt(2, 3), c = this.randInt(1, 3);
const h = [];
for (let i = 0; i < a; i++) h.push(Array(b).fill(c));
return this._6E_q(ch, t, {
title: 'Compter les cubes d’un pavé',
statement: `Ce pavé droit est formé de cubes identiques.\n${this._6E_iso(h)}\n**Combien de cubes le composent ?** (${rule})`,
type: 'exact', answer: A(a * b * c),
hint1: 'Compte les cubes d’une couche (longueur × largeur), puis le nombre de couches.',
hint2: 'Un pavé droit plein formé de cubes contient : (nombre de cubes d’une couche) × (nombre de couches).',
solution: `Une couche : $${a} \\times ${b} = ${a * b}$ cubes ; il y a $${c}$ couche${c > 1 ? 's' : ''}. Total : $${a * b} \\times ${c} = ${a * b * c}$ cubes.`,
skill: 'Représenter',
_v: { k: '6G5.count', h }
});
}
if (sub === 'heap') {
const h = this._6E_heap(this.randInt(2, 3), this.randInt(2, 3), 2);
return this._6E_q(ch, t, {
title: 'Compter les cubes d’un assemblage',
statement: `Voici un assemblage de cubes identiques.\n${this._6E_iso(h)}\n**Combien de cubes le composent ?** (${rule})`,
type: 'exact', answer: A(h.flat().reduce((s, v) => s + v, 0)),
hint1: 'Compte colonne par colonne : regarde la hauteur de chaque pile.',
hint2: 'Additionne les hauteurs de toutes les piles.',
solution: `Hauteurs des piles : $${h.flat().filter(v => v > 0).join(' + ')} = ${h.flat().reduce((s, v) => s + v, 0)}$ cubes.`,
skill: 'Représenter',
_v: { k: '6G5.count', h }
});
}
const objs = [['un dé à jouer', 'cube'], ['un morceau de sucre en forme de cube', 'cube'], ['un Rubik’s cube', 'cube'],
['une boîte à chaussures', 'pavé droit'], ['une brique', 'pavé droit'], ['un carton de déménagement', 'pavé droit'], ['une boîte de mouchoirs', 'pavé droit']];
const o = this.randChoice(objs);
const prop = this.randInt(0, 2);
const pn = ['faces', 'arêtes', 'sommets'][prop];
const val = [6, 12, 8][prop];
return this._6E_q(ch, t, {
title: 'Faces, arêtes et sommets',
statement: `On assimile ${o[0]} à un ${o[1]}. **Combien ${this._6D1de(pn)} possède ce solide ?**`,
type: 'exact', answer: A(val), placeholder: 'Ex : 4',
hint1: `Dessine le solide en perspective et compte méthodiquement ${['les faces : celle du dessus, celle du dessous, puis celles des côtés', 'les arêtes : celles du dessus, celles du dessous, puis celles qui relient le dessus au dessous', 'les sommets : ceux du dessus, puis ceux du dessous'][prop]}.`,
hint2: 'Une face est une surface plane qui limite le solide ; une arête est le segment commun à deux faces ; un sommet est un point où se rejoignent plusieurs arêtes.',
solution: `**Méthode :** on compte ${prop === 0 ? 'le dessus, le dessous et les 4 faces latérales' : prop === 1 ? 'les 4 arêtes du dessus, les 4 du dessous et les 4 arêtes verticales' : 'les 4 sommets du dessus et les 4 du dessous'}.\nUn ${o[1]} possède 6 faces, 12 arêtes et 8 sommets.\n**Conclusion :** la réponse est **${val}**.`,
skill: 'Communiquer',
_v: { k: '6G5.elem', prop }
});
}
if (t === 2) {
const sub = this.randChoice(['heap', 'dessus', 'grand']);
if (sub === 'heap') {
const h = this._6E_heap(this.randInt(2, 3), this.randInt(2, 3), 3);
const n = h.flat().reduce((s, v) => s + v, 0);
return this._6E_q(ch, t, {
title: 'Compter les cubes d’un assemblage',
statement: `Voici un assemblage de cubes identiques.\n${this._6E_iso(h)}\n**Combien de cubes le composent ?** (${rule})`,
type: 'exact', answer: A(n),
hint1: 'Compte la hauteur de chaque pile, de l’arrière vers l’avant.',
hint2: 'Additionne les hauteurs.',
solution: `Somme des hauteurs des piles : $${h.flat().filter(v => v > 0).join(' + ')} = ${n}$ cubes.`,
skill: 'Représenter',
_v: { k: '6G5.count', h }
});
}
if (sub === 'dessus') {
const h = this._6E_heap(this.randInt(2, 3), this.randInt(2, 3), 3);
const n = h.flat().filter(v => v > 0).length;
return this._6E_q(ch, t, {
title: 'Vue de dessus d’un assemblage',
statement: `Voici un assemblage de cubes identiques.\n${this._6E_iso(h)}\n**Combien de carrés voit-on sur la vue de dessus de cet assemblage ?** (${rule})`,
type: 'exact', answer: A(n), placeholder: 'Ex : 5',
hint1: 'Vu de dessus, chaque pile apparaît comme un seul carré, quelle que soit sa hauteur.',
hint2: 'Compte le nombre de piles.',
solution: `Il y a $${n}$ piles, donc $${n}$ carrés sur la vue de dessus.`,
skill: 'Représenter',
_v: { k: '6G5.dessus', h }
});
}
const n = this.randChoice([2, 3, 4, 5, 7, 8, 9, 10]);
const ask = this.randInt(0, 1);
return this._6E_q(ch, t, {
title: 'Grand cube formé de petits cubes',
statement: `On construit un grand cube plein avec des petits cubes de $1$ cm d'arête. Le grand cube a une arête de $${n}$ cm. **${ask === 0 ? 'Combien de petits cubes faut-il ?' : 'Combien de petits cubes voit-on sur une seule face du grand cube ?'}**`,
type: 'exact', answer: A(ask === 0 ? n * n * n : n * n),
hint1: `Combien de petits cubes sont alignés le long d'une arête du grand cube ? ${ask === 0 ? 'Compte ensuite une couche, puis le nombre de couches.' : 'Une face est formée de rangées de petits cubes.'}`,
hint2: ask === 0 ? 'Un cube plein formé de petits cubes en contient (cubes d’une couche) × (nombre de couches) ; ses trois dimensions sont égales.' : 'Une face d’un cube est un carré : autant de rangées que de petits cubes par rangée.',
solution: ask === 0 ? `**Étape 1 :** une arête de $${n}$ cm contient $${n}$ petits cubes.\n**Étape 2 :** une couche contient $${n} \\times ${n} = ${n * n}$ cubes et il y a $${n}$ couches.\n**Conclusion :** $${n * n} \\times ${n} = ${n * n * n}$ petits cubes.` : `**Étape 1 :** une arête de $${n}$ cm contient $${n}$ petits cubes.\n**Étape 2 :** une face est un carré de $${n}$ rangées de $${n}$ cubes.\n**Conclusion :** $${n} \\times ${n} = ${n * n}$ petits cubes sur une face.`,
_v: { k: '6G5.grand', n, ask }
});
}
if (t === 3) {
const sub = this.randChoice(['completer', 'face', 'aretes']);
if (sub === 'completer') {
let h;
do { h = this._6E_heap(this.randInt(2, 3), this.randInt(2, 3), 3); } while (h.flat().every(v => v === h[0][0]));
const nx = h.length, ny = h[0].length;
const H = Math.max(...h.flat());
const n = h.flat().reduce((s, v) => s + v, 0);
return this._6E_q(ch, t, {
title: 'Compléter un assemblage en pavé',
statement: `Voici un assemblage de cubes identiques. ${rule}\n${this._6E_iso(h)}\n**Combien de cubes faut-il ajouter pour obtenir un pavé droit plein de $${nx}$ cubes sur $${ny}$ cubes et de $${H}$ cubes de haut ?**`,
type: 'exact', answer: A(nx * ny * H - n),
hint1: `Le pavé complet contient $${nx} \\times ${ny} \\times ${H}$ cubes.`,
hint2: 'Soustrais le nombre de cubes déjà présents.',
solution: `Pavé complet : $${nx} \\times ${ny} \\times ${H} = ${nx * ny * H}$ cubes. Cubes présents : $${n}$. À ajouter : $${nx * ny * H} - ${n} = ${nx * ny * H - n}$.`,
skill: 'Chercher',
_v: { k: '6G5.completer', h }
});
}
if (sub === 'face') {
const h = this._6E_heap(this.randInt(2, 3), this.randInt(2, 3), 3);
let n = 0;
for (let i = 0; i < h.length; i++) n += Math.max(...h[i]);
return this._6E_q(ch, t, {
title: 'Vue de face d’un assemblage',
statement: `Voici un assemblage de cubes identiques. ${rule}\n${this._6E_iso(h, true)}\n**On regarde l'assemblage du côté marqué FACE (en bas à gauche). Combien de carrés voit-on sur cette vue de face ?**`,
type: 'exact', answer: A(n), placeholder: 'Ex : 5',
hint1: 'Sur une vue de face, on ne voit pas la profondeur : chaque rangée verticale se réduit à sa pile la plus haute.',
hint2: 'Pour chaque position de gauche à droite, garde la plus grande hauteur.',
solution: `De gauche à droite, les plus grandes hauteurs sont $${h.map(r => Math.max(...r)).join('$, $')}$ : on voit $${n}$ carrés.`,
skill: 'Représenter',
_v: { k: '6G5.face', h }
});
}
const L = this.randInt(4, 15), l = this.randInt(2, Math.min(12, L - 1)), hh = this.randInt(2, 10);
return this._6E_q(ch, t, {
title: 'Longueur totale des arêtes d’un pavé',
statement: `On veut fabriquer le squelette d'un pavé droit en fil de fer. Le pavé mesure $${L}$ cm de long, $${l}$ cm de large et $${hh}$ cm de haut. **Quelle longueur totale de fil faut-il, en cm ?**`,
type: 'exact', answer: A(4 * (L + l + hh)),
hint1: 'Classe les arêtes du pavé selon leur longueur (longueurs, largeurs, hauteurs), compte combien il y en a de chaque sorte, puis additionne.',
hint2: 'Un pavé droit a 12 arêtes : 4 arêtes pour la longueur, 4 pour la largeur et 4 pour la hauteur.',
solution: `**Étape 1 :** $4$ arêtes de $${L}$ cm, $4$ de $${l}$ cm et $4$ de $${hh}$ cm.\n**Étape 2 :** $4 \\times ${L} + 4 \\times ${l} + 4 \\times ${hh} = 4 \\times (${L} + ${l} + ${hh}) = 4 \\times ${L + l + hh} = ${4 * (L + l + hh)}$.\n**Conclusion :** il faut $${4 * (L + l + hh)}$ cm de fil.`,
skill: 'Modéliser',
_v: { k: '6G5.aretes', L, l, h: hh }
});
}
const a = this.randInt(3, 6), b = this.randInt(3, 6), c = this.randInt(3, 6);
const kind = this.randInt(0, 2);
const val = kind === 0 ? (a - 2) * (b - 2) * (c - 2)
: kind === 1 ? 2 * ((a - 2) * (b - 2) + (b - 2) * (c - 2) + (a - 2) * (c - 2))
: 4 * ((a - 2) + (b - 2) + (c - 2));
const what = ['n’ont aucune face peinte', 'ont exactement une face peinte', 'ont exactement deux faces peintes'][kind];
return this._6E_q(ch, t, {
title: 'Le pavé peint',
statement: `On assemble des petits cubes identiques pour former un pavé droit plein de $${a}$ cubes de long, $${b}$ cubes de large et $${c}$ cubes de haut. On peint entièrement l'extérieur du pavé, puis on le démonte. **Combien de petits cubes ${what} ?**`,
type: 'exact', answer: A(val), placeholder: 'Ex : 8',
hint1: kind === 0 ? 'Retire une couche de cubes de chaque côté du pavé, dans chacune des trois directions, et compte les cubes du pavé qui reste.' : kind === 1 ? 'Sur chaque face du pavé, enlève la bordure : compte les cubes du rectangle intérieur, puis additionne pour toutes les faces.' : 'Sur chaque arête du pavé, enlève les cubes des coins : compte ceux qui restent, puis additionne pour toutes les arêtes.',
hint2: kind === 0 ? 'Un cube sans peinture ne touche aucune face extérieure du pavé : il est entièrement à l’intérieur.' : kind === 1 ? 'Un cube n’a qu’une face peinte s’il est sur une face du pavé sans être sur une arête ; un pavé droit a des faces opposées identiques.' : 'Un cube a exactement deux faces peintes s’il est sur une arête du pavé sans être un coin (les coins ont trois faces peintes) ; un pavé droit a douze arêtes, quatre de chaque longueur.',
solution: kind === 0 ? `**Étape 1 :** on retire une couche de chaque côté : le pavé intérieur mesure $${a} - 2 = ${a - 2}$ sur $${b} - 2 = ${b - 2}$ sur $${c} - 2 = ${c - 2}$ cubes.\n**Étape 2 :** $${a - 2} \\times ${b - 2} \\times ${c - 2} = ${val}$.\n**Conclusion :** **${val}** cubes n'ont aucune face peinte.`
: kind === 1 ? `**Étape 1 :** sur chaque face, on retire la bordure : rectangles intérieurs de $${a - 2} \\times ${b - 2}$, $${b - 2} \\times ${c - 2}$ et $${a - 2} \\times ${c - 2}$ cubes, chacun présent sur deux faces opposées.\n**Étape 2 :** $2 \\times (${(a - 2) * (b - 2)} + ${(b - 2) * (c - 2)} + ${(a - 2) * (c - 2)}) = ${val}$.\n**Conclusion :** **${val}** cubes ont exactement une face peinte.`
: `**Étape 1 :** sur chaque arête, on retire les deux coins : il reste $${a - 2}$, $${b - 2}$ ou $${c - 2}$ cubes selon la direction.\n**Étape 2 :** il y a $4$ arêtes de chaque sorte : $4 \\times (${a - 2} + ${b - 2} + ${c - 2}) = ${val}$.\n**Conclusion :** **${val}** cubes ont exactement deux faces peintes.`,
skill: 'Chercher',
_v: { k: '6G5.peint', a, b, c, kind }
});
}
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6G2', '6G5'];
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
const GRID = 'var(--border-color, #cbd5e1)';
const ang = (P, O, Q) => `\\widehat{${P}${O}${Q}}`;
const sum = a => a.reduce((s, v) => s + v, 0);
const gridBase = (nx, ny, c, ox, oy) => {
let inner = '';
for (let i = 0; i <= nx; i++) inner += `<line x1="${ox + i * c}" y1="${oy}" x2="${ox + i * c}" y2="${oy + ny * c}" stroke="${GRID}" stroke-width="1"/>`;
for (let j = 0; j <= ny; j++) inner += `<line x1="${ox}" y1="${oy + j * c}" x2="${ox + nx * c}" y2="${oy + j * c}" stroke="${GRID}" stroke-width="1"/>`;
return { inner, X: i => ox + i * c, Y: j => oy + j * c };
};
const NETS_OK = [
[[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]], [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 2]],
[[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [0, 2]], [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [2, 2]],
[[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]], [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]],
[[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [4, 1]], [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [1, 2]],
[[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [2, 2]]
];
const NETS_KO = [
[[0, 0], [3, 0], [0, 1], [1, 1], [2, 1], [3, 1]], [[0, 0], [1, 0], [0, 1], [1, 1], [2, 1], [3, 1]],
[[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [2, 1]], [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]],
[[1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [3, 1]], [[0, 0], [0, 1], [0, 2], [1, 2], [2, 2], [3, 2]],
[[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [4, 1]], [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 0]]
];
const transformNet = (cells, rot, flip) => {
let c = cells.map(([x, y]) => (flip ? [-x, y] : [x, y]));
for (let k = 0; k < rot; k++) c = c.map(([x, y]) => [-y, x]);
const mx = Math.min(...c.map(p => p[0])), my = Math.min(...c.map(p => p[1]));
return c.map(([x, y]) => [x - mx, y - my]);
};
const netsSvg = (nets, texts) => {
const s = 17, bw = 112, bh = 112;
let inner = '';
nets.forEach((cells, n) => {
const ox = (n % 2) * (bw + 16) + 8, oy = Math.floor(n / 2) * (bh + 10) + 6;
const w = Math.max(...cells.map(p => p[0])) + 1, h = Math.max(...cells.map(p => p[1])) + 1;
const dx = ox + (bw - w * s) / 2, dy = oy + 18 + (bh - 18 - h * s) / 2;
inner += G._6svgText(ox + bw / 2, oy + 11, `Figure ${n + 1}`, { size: 11, weight: '800' });
cells.forEach(([x, y], i) => {
inner += `<rect x="${dx + x * s}" y="${dy + y * s}" width="${s}" height="${s}" fill="#bfdbfe" stroke="#1e3a8a" stroke-width="1.2"/>`;
if (texts && texts[n] && texts[n][i] !== undefined) inner += G._6svgText(dx + x * s + s / 2, dy + y * s + s / 2 + 4, texts[n][i], { size: 11, weight: '800', fill: texts[n][i] === '?' ? '#dc2626' : '#1e3a8a' });
});
});
const rows = Math.ceil(nets.length / 2);
const dit = texts ? `Patron de cube, un nombre par carré : ${nets[0].map(([x, y], i) => `colonne ${x + 1}, ligne ${y + 1} (${texts[0][i]})`).join(' ; ')}.` : `Figures formées de six carrés, chacun donné par sa colonne et sa ligne. ${nets.map((c, n) => `Figure ${n + 1} : ${c.map(([x, y]) => `${x + 1},${y + 1}`).join(' ; ')}.`).join(' ')}`;
return G._6svg(2 * bw + 32, rows * (bh + 10) + 6, inner, 270).replace('<svg ', `<svg role="img" aria-label="${dit}" `);
};
const viewSvg = (heights, title, s = 18, commonMax = 0) => {
const hmax = commonMax || Math.max(...heights), w = heights.length;
let inner = G._6svgText(8 + w * s / 2, 12, title, { size: 11, weight: '800' });
heights.forEach((hgt, i) => {
for (let k = 0; k < hgt; k++) inner += `<rect x="${8 + i * s}" y="${20 + (hmax - 1 - k) * s}" width="${s}" height="${s}" fill="#93c5fd" stroke="#1e3a8a" stroke-width="1.2"/>`;
});
inner += `<line x1="2" y1="${20 + hmax * s}" x2="${14 + w * s}" y2="${20 + hmax * s}" stroke="${INK}" stroke-width="1.6"/>`;
return { inner, w: 16 + w * s, h: 26 + hmax * s };
};
const LETTERS_AXE = 'ABCDEHIKMOTUVWXY';
const LETTERS_NO = 'FGJLNPQRSZ';
G._6X_origWeight('6G2', 1, 4);
G._6X_add('6G2', 1, function () {
const nYes = this.randInt(1, 4), nNo = 5 - nYes;
const yes = this.shuffle(LETTERS_AXE.split('')).slice(0, nYes);
const no = this.shuffle(LETTERS_NO.split('')).slice(0, nNo);
const list = this.shuffle(yes.concat(no));
return this._6E_q('6G2', 1, {
title: 'Lettres et axes de symétrie',
statement: `On considère les lettres majuscules d'imprimerie (sans empattements) :\n$$${list.map(l => `\\mathsf{${l}}`).join(' \\quad ')}$$\n**Combien de ces lettres possèdent au moins un axe de symétrie ?**`,
type: 'exact', answer: String(nYes), placeholder: 'Ex : 3',
hint1: 'Pour chaque lettre, imagine un pliage vertical, puis un pliage horizontal : les deux moitiés se superposent-elles ?',
hint2: 'Une figure possède un axe de symétrie si, en la pliant le long de cette droite, les deux parties se superposent exactement.',
solution: `**Étape 1 :** on teste chaque lettre.\n• Lettres avec au moins un axe : ${yes.map(l => `$\\mathsf{${l}}$`).join(', ')}.\n• Lettres sans axe : ${no.map(l => `$\\mathsf{${l}}$`).join(', ')}.\n**Conclusion :** **${nYes}** lettre${nYes > 1 ? 's possèdent' : ' possède'} au moins un axe de symétrie.`,
skill: 'Chercher',
_v: { k: '6G2.lettres', list }
});
});
G._6X_origWeight('6G2', 2, 3);
G._6X_add('6G2', 2, function () {
const [P] = this._6E_pts(1);
const x = this.randChoice([this.randInt(2, 20), this.randInt(11, 99) / 10 * 2]);
const xr = Math.round(x * 10) / 10;
return this._6E_q('6G2', 2, {
title: 'Distance d’un point à l’axe de symétrie',
statement: `Le point $${P}'$ est le symétrique du point $${P}$ par rapport à la droite $(d)$, et $${P}${P}' = ${this._6tex(xr)}$ cm. **À quelle distance de la droite $(d)$ se trouve le point $${P}$, en cm ?**`,
type: 'exact', answer: this._6ans(xr / 2), placeholder: 'Ex : 3,5',
hint1: `Fais un schéma : où la droite $(d)$ coupe-t-elle le segment $[${P}${P}']$ ?`,
hint2: `Définition : $${P}'$ est le symétrique de $${P}$ par rapport à $(d)$ lorsque $(d)$ est la médiatrice de $[${P}${P}']$ (perpendiculaire à $[${P}${P}']$ en son milieu).`,
solution: `**Étape 1 :** $(d)$ est la médiatrice de $[${P}${P}']$ : elle coupe ce segment perpendiculairement en son milieu $I$.\n**Étape 2 :** la distance de $${P}$ à $(d)$ est donc $${P}I = ${this._6tex(xr)} \\div 2 = ${this._6tex(xr / 2)}$ cm.\n**Conclusion :** le point $${P}$ est à **$${this._6tex(xr / 2)}$ cm** de $(d)$.`,
skill: 'Raisonner',
_v: { k: '6G2.distaxe', x: xr }
});
});
G._6X_add('6G2', 2, function () {
const nx = 10, ny = 6, axis = 5;
const n = this.randInt(3, 7);
const cells = new Set();
let c = [this.randInt(1, 4), this.randInt(1, 4)];
cells.add(c.join(','));
let guard = 0;
while (cells.size < n && guard++ < 200) {
const [dx, dy] = this.randChoice([[1, 0], [-1, 0], [0, 1], [0, -1]]);
const nc = [c[0] + dx, c[1] + dy];
if (nc[0] < 0 || nc[0] > axis - 1 || nc[1] < 0 || nc[1] > ny - 1) continue;
c = nc; cells.add(c.join(','));
}
const list = [...cells].map(s => s.split(',').map(Number));
const g = gridBase(nx, ny, 22, 12, 12);
let inner = g.inner;
for (const [i, j] of list) inner += `<rect x="${g.X(i)}" y="${g.Y(j)}" width="22" height="22" fill="#f59e0b" fill-opacity="0.75" stroke="#b45309"/>`;
inner += `<line x1="${g.X(axis)}" y1="6" x2="${g.X(axis)}" y2="${g.Y(ny) + 6}" stroke="#2563eb" stroke-width="3"/>` + G._6svgText(g.X(axis) + 14, g.Y(ny) + 2, '(d)', { size: 12, fill: '#2563eb', weight: '800' });
const fig = this._6svg(nx * 22 + 24, ny * 22 + 24, inner, 260);
const m = list.length;
return this._6E_q('6G2', 2, {
title: 'Compléter une figure par symétrie',
statement: `On complète la figure coloriée par son symétrique par rapport à la droite $(d)$.\n${fig}\n**Combien de carreaux la figure complète (figure de départ et son symétrique) couvre-t-elle ?**`,
type: 'exact', answer: String(2 * m), placeholder: 'Ex : 10',
hint1: 'Compte les carreaux de la figure de départ, puis demande-toi combien de carreaux possède son symétrique.',
hint2: 'La symétrie axiale conserve les longueurs et les aires : le symétrique d’une figure lui est superposable.',
solution: `**Étape 1 :** la figure de départ compte $${m}$ carreaux, tous situés à gauche de $(d)$.\n**Étape 2 :** son symétrique a la même aire, donc $${m}$ carreaux, situés à droite de $(d)$ (ils ne se chevauchent pas).\n**Conclusion :** $${m} + ${m} = ${2 * m}$ carreaux.`,
skill: 'Représenter',
_v: { k: '6G2.carreaux', cells: list }
});
});
G._6X_origWeight('6G2', 3, 3);
G._6X_add('6G2', 3, function () {
const nx = 12, ny = 5;
const a = this.randInt(3, 9);
const dmax = Math.min(a, nx - a);
const d = this.randInt(1, dmax) * this.randChoice([-1, 1]);
const x = a + d, y = this.randInt(1, ny - 1);
const g = gridBase(nx, ny, 22, 14, 10);
let inner = g.inner;
for (let i = 0; i <= nx; i++) inner += G._6svgText(g.X(i), g.Y(ny) + 16, String(i), { size: 10, weight: '600' });
inner += `<line x1="${g.X(a)}" y1="4" x2="${g.X(a)}" y2="${g.Y(ny) + 4}" stroke="#2563eb" stroke-width="3"/>` + G._6svgText(g.X(a) + 14, 16, '(d)', { size: 12, fill: '#2563eb', weight: '800' });
inner += `<circle cx="${g.X(x)}" cy="${g.Y(y)}" r="4" fill="#dc2626"/>` + G._6svgText(g.X(x) + 9, g.Y(y) - 7, 'M', { size: 13, fill: '#dc2626', weight: '800' });
const fig = this._6svg(nx * 22 + 28, ny * 22 + 32, inner, 300);
const ans = 2 * a - x;
return this._6E_q('6G2', 3, {
title: 'Symétrique sur un quadrillage repéré',
statement: `Les lignes verticales du quadrillage sont numérotées de $0$ à $${nx}$. L'axe $(d)$ est la ligne numéro $${a}$.\n${fig}\n**Sur quelle ligne verticale (donner son numéro) se trouve le point $M'$, symétrique de $M$ par rapport à $(d)$ ?**`,
type: 'exact', answer: String(ans), placeholder: 'Ex : 7',
hint1: `Compte de combien de carreaux $M$ est éloigné de l'axe, et de quel côté.`,
hint2: 'Un point et son symétrique sont de part et d’autre de l’axe, à la même distance de l’axe, sur une même perpendiculaire à l’axe.',
solution: `**Étape 1 :** $M$ est sur la ligne $${x}$, donc à $${Math.abs(d)}$ carreau${Math.abs(d) > 1 ? 'x' : ''} ${d > 0 ? 'à droite' : 'à gauche'} de l'axe (ligne $${a}$).\n**Étape 2 :** $M'$ est à la même distance, de l'autre côté : ${d > 0 ? `$${a} - ${Math.abs(d)} = ${ans}$` : `$${a} + ${Math.abs(d)} = ${ans}$`}.\n**Conclusion :** $M'$ est sur la ligne verticale numéro **${ans}** (même ligne horizontale que $M$).`,
skill: 'Représenter',
_v: { k: '6G2.repere', a, x }
});
});
G._6X_add('6G2', 3, function () {
const [P, Q, R] = this._6E_pts(3);
let a, b;
do { a = this.randInt(25, 110); b = this.randInt(25, 110); } while (a + b > 160);
return this._6E_q('6G2', 3, {
title: 'Symétrie axiale et angles d’un triangle',
statement: `Le triangle $${P}'${Q}'${R}'$ est le symétrique du triangle $${P}${Q}${R}$ par rapport à une droite $(d)$. On sait que $${ang(Q, P, R)} = ${a}^\\circ$ et $${ang(P, Q, R)} = ${b}^\\circ$. **Combien mesure l'angle $${ang(P + "'", R + "'", Q + "'")}$, en degrés ?**`,
type: 'exact', answer: String(180 - a - b), placeholder: 'Ex : 50',
hint1: `Cherche d'abord l'angle $${ang(P, R, Q)}$ dans le triangle de départ, puis utilise la symétrie.`,
hint2: 'La symétrie axiale conserve les mesures d’angles ; dans un triangle, la somme des mesures des trois angles vaut $180^\\circ$.',
solution: `**Étape 1 :** dans le triangle $${P}${Q}${R}$ : $${ang(P, R, Q)} = 180^\\circ - ${a}^\\circ - ${b}^\\circ = ${180 - a - b}^\\circ$.\n**Étape 2 :** la symétrie axiale conserve les angles, donc $${ang(P + "'", R + "'", Q + "'")} = ${ang(P, R, Q)}$.\n**Conclusion :** $${ang(P + "'", R + "'", Q + "'")} = ${180 - a - b}^\\circ$.`,
skill: 'Raisonner',
_v: { k: '6G2.angtri', a, b }
});
});
G._6X_origWeight('6G2', 4, 3);
G._6X_add('6G2', 4, function () {
const e = this.randInt(2, 9), x = this.randInt(1, Math.min(6, e - 1));
const [A] = this._6E_pts(1);
return this._6E_q('6G2', 4, {
title: 'Deux symétries successives',
statement: `Les droites $(d_1)$ et $(d_2)$ sont parallèles et distantes de $${e}$ cm. Le point $${A}$ est à $${x}$ cm de $(d_1)$, du côté opposé à $(d_2)$. On construit $${A}'$, symétrique de $${A}$ par rapport à $(d_1)$, puis $${A}''$, symétrique de $${A}'$ par rapport à $(d_2)$. **Calcule la distance $${A}${A}''$, en cm.**`,
type: 'exact', answer: String(2 * e), placeholder: 'Ex : 12',
hint1: `Trace une perpendiculaire commune aux deux droites passant par $${A}$ et place dessus $${A}$, puis $${A}'$. À quelle distance de $(d_2)$ se trouve $${A}'$ ?`,
hint2: 'Le symétrique d’un point est sur la perpendiculaire à l’axe passant par ce point, de l’autre côté, à la même distance de l’axe.',
solution: `Les trois points sont sur une même perpendiculaire aux deux droites.\n**Étape 1 :** $${A}$ est à $${x}$ cm de $(d_1)$, donc $${A}'$ aussi, de l'autre côté : $${A}${A}' = 2 \\times ${x} = ${2 * x}$ cm.\n**Étape 2 :** $${A}'$ est à $${e} - ${x} = ${e - x}$ cm de $(d_2)$, donc $${A}''$ aussi, de l'autre côté : $${A}'${A}'' = 2 \\times ${e - x} = ${2 * (e - x)}$ cm.\n**Étape 3 :** $${A}${A}'' = ${2 * x} + ${2 * (e - x)} = ${2 * e}$ cm.\n**Conclusion :** $${A}${A}'' = ${2 * e}$ cm, le double de la distance entre les deux droites.`,
skill: 'Chercher',
_v: { k: '6G2.deuxsym', e, x }
});
});
G._6X_add('6G2', 4, function () {
const n = this.randInt(5, 12);
const names = { 5: 'pentagone', 6: 'hexagone', 7: 'heptagone', 8: 'octogone', 9: 'ennéagone', 10: 'décagone', 11: 'hendécagone', 12: 'dodécagone' };
const c = this.randInt(2, 15, [n]), ask = this.randChoice(['axes', 'axes', 'depuisP', 'perimetre', 'cote', 'cote'].concat(n % 2 ? [] : ['sommets'])), un = `un ${names[n]} régulier ($${n}$ côtés)`;
const DEF = '*Dans un polygone régulier, tous les côtés ont la même longueur et tous les angles ont la même mesure.*\n', AXES = `un polygone régulier a autant d'axes de symétrie que de côtés`;
const [question, rep, etape, erreurs] = {
axes: [`**Combien d'axes de symétrie possède ${un} ?**`, n, '', [[2 * n, 'As-tu compté deux fois certains axes ? Suis chaque droite de part en part : elle traverse tout le polygone.'], [n / 2, 'Il manque des axes. Certains passent par les sommets, d\'autres par les milieux des côtés.'], [2, 'Il y a d\'autres axes que l\'axe vertical et l\'axe horizontal. Tourne la figure.'], [1, 'Il y a d\'autres axes que l\'axe vertical. Tourne la figure.']]],
depuisP: [`Un polygone régulier a un périmètre de $${n * c}$ cm. Chacun de ses côtés mesure $${c}$ cm. **Combien d'axes de symétrie possède-t-il ?**`, n, `il a $${n * c} \\div ${c} = ${n}$ côtés.`, [[n * c, 'C\'est le périmètre, en centimètres. Combien le polygone a-t-il de côtés ?'], [c, 'C\'est la longueur d\'un côté. Combien le polygone a-t-il de côtés ?'], [n * c - c, 'Tu as soustrait. Combien de fois la longueur d\'un côté tient-elle dans le périmètre ?'], [2 * n, 'As-tu compté deux fois certains axes ? Suis chaque droite de part en part : elle traverse tout le polygone.']]],
perimetre: [`Un polygone régulier possède $${n}$ axes de symétrie. Chacun de ses côtés mesure $${c}$ cm. **Quel est son périmètre, en cm ?**`, n * c, `il a donc $${n}$ côtés, tous de $${c}$ cm : son périmètre est $${n} \\times ${c} = ${n * c}$ cm.`, [[n + c, 'Tu as additionné. Le périmètre est la longueur du tour : combien de côtés faut-il compter ?'], [n, 'C\'est le nombre d\'axes. Que dit-il du nombre de côtés ?'], [4 * c, 'Tu as compté quatre côtés. Ce polygone n\'est pas un carré : combien a-t-il de côtés ?'], [2 * n * c, 'As-tu compté deux côtés pour chaque axe ? Vérifie avec un carré : combien a-t-il d\'axes ?']]],
cote: [`Un polygone régulier possède $${n}$ axes de symétrie. Son périmètre est de $${n * c}$ cm. **Quelle est la longueur d'un de ses côtés, en cm ?**`, c, `il a donc $${n}$ côtés de même longueur : chacun mesure $${n * c} \\div ${n} = ${c}$ cm.`, [[n, 'C\'est le nombre d\'axes. Que dit-il du nombre de côtés ?'], [n * c - n, 'Tu as soustrait. Le périmètre est partagé en côtés de même longueur.'], [n * c / 4, 'Tu as compté quatre côtés. Ce polygone n\'est pas un carré : combien a-t-il de côtés ?'], [n * c / 2, 'As-tu divisé le périmètre par $2$ ? Combien de côtés faut-il compter ?'], [2 * c, 'As-tu compté un côté pour deux axes ? Vérifie avec un carré : combien a-t-il d\'axes ?']]],
sommets: [`On considère ${un}. **Combien de ses axes de symétrie passent par deux sommets ?**`, n / 2, `un axe qui passe par un sommet passe aussi par le sommet opposé : il y a $${n} \\div 2 = ${n / 2}$ axes de cette sorte. Les $${n / 2}$ autres passent par les milieux de deux côtés opposés.`, [[n, 'C\'est le nombre total d\'axes, ou le nombre de sommets. Chaque axe cherché passe par combien de sommets ?'], [2, 'Il y en a d\'autres. Trace une droite par chaque sommet et par le centre.'], [1, 'Il y en a d\'autres. Trace une droite par chaque sommet et par le centre.'], [2 * n, 'Chaque axe cherché passe par deux sommets : ne le compte pas deux fois.']]]
}[ask], vus = [rep];
return this._6E_q('6G2', 4, {
title: 'Axes de symétrie d’un polygone régulier',
statement: `${DEF}${question}`,
type: 'exact', answer: String(rep), placeholder: 'Ex : 4',
fautes: erreurs.filter(([x]) => Number.isInteger(x) && !vus.includes(x) && vus.push(x)).map(([x, m]) => ({ a: String(x), m })),
hint1: 'Commence par des cas connus : combien d’axes pour le triangle équilatéral ? pour le carré ? Cherche une régularité.',
hint2: ask === 'sommets' ? 'Trace la droite qui passe par un sommet et par le centre. Où ressort-elle ?' : ask === 'axes' ? 'Dans un polygone régulier, la médiatrice de chaque côté et la droite joignant chaque sommet au centre sont des axes de symétrie.' : 'Le nombre d\'axes de symétrie et le nombre de côtés d\'un polygone régulier sont liés. Le périmètre est la somme de tous les côtés.',
solution: `**Étape 1 :** cas connus : triangle équilatéral, $3$ axes ; carré, $4$ axes ; hexagone régulier, $6$ axes. En général, ${AXES}.\n**Étape 2 :** ${etape || `ici, le polygone a $${n}$ côtés. ${n % 2 === 0 ? `$${n / 2}$ axes passent par deux sommets opposés et $${n / 2}$ axes sont des médiatrices de deux côtés opposés.` : 'Chaque axe passe par un sommet et par le milieu du côté opposé.'}`}\n**Conclusion :** ${ask === 'perimetre' || ask === 'cote' ? `la longueur cherchée est **$${rep}$ cm**.` : `il y a **${rep}** axes${ask === 'sommets' ? ' de cette sorte' : ' de symétrie'}.`}`,
skill: 'Raisonner',
_v: { k: '6G2.polyreg', n, c, ask }
});
});
const SOLIDES = [
['six faces, toutes des carrés de même taille', 'un cube'],
['six faces rectangulaires, qui ne sont pas toutes des carrés', 'un pavé droit'],
['deux bases en forme de disque reliées par une surface courbe', 'un cylindre'],
['une base polygonale et des faces triangulaires qui se rejoignent en un même sommet', 'une pyramide'],
['une base en forme de disque et un sommet, reliés par une surface courbe', 'un cône'],
['une seule surface courbe, dont tous les points sont à la même distance du centre', 'une boule'],
['deux bases polygonales identiques et parallèles reliées par des faces rectangulaires', 'un prisme droit']
];
G._6X_origWeight('6G5', 1, 3);
const SOLIDES_BIS = [
['12 arêtes de même longueur et 6 faces carrées', '8 sommets et 6 faces qui sont toutes des carrés superposables'],
['6 faces, 12 arêtes et 8 sommets, avec des faces rectangulaires qui ne sont pas toutes des carrés', 'la forme d\'une boîte à chaussures'],
['deux faces planes en forme de disque, superposables, et une face courbe', 'la forme d\'une boîte de conserve'],
['un seul sommet principal, d\'où partent des faces triangulaires, et une base qui est un polygone', 'une base carrée et quatre faces triangulaires qui se rejoignent en un même point'],
['une seule face plane, en forme de disque, et une face courbe qui se termine en pointe', 'la forme d\'un cornet de glace (sans la glace)'],
['une seule surface, courbe, sans arête ni sommet', 'la forme d\'une bille'],
['deux bases triangulaires superposables et parallèles, reliées par trois faces rectangulaires', 'deux bases hexagonales superposables et parallèles, reliées par six faces rectangulaires']
];
const SOLIDES_PIEGE = [[3, 2], [0, 3], [6, 4], [4, 6], [3, 2], [2, 4], [2, 3]];
const SOLIDES_EXCLUS = [[1, 6], [6], [], [], [], [], []];
G._6X_add('6G5', 1, function () {
const i = this.randInt(0, SOLIDES.length - 1);
const correct = SOLIDES[i][1];
const others = SOLIDES_PIEGE[i].map(j => SOLIDES[j][1]).concat(this.shuffle(SOLIDES.filter((_, j) => j !== i && !SOLIDES_EXCLUS[i].includes(j)).map(s => s[1])));
const desc = this.randChoice([SOLIDES[i][0], ...SOLIDES_BIS[i]]);
const avoir = /^la forme/.test(desc) ? 'a' : 'possède';
const stmt = this.randChoice([
`Un solide ${avoir} ${desc}. **De quel solide s'agit-il ?**`,
`Je suis un solide et j'ai ${desc}. **Qui suis-je ?**`,
`${this.randChoice(['Léa', 'Hugo', 'Inès', 'Noah', 'Jade', 'Adam'])} décrit un solide : « il ${avoir} ${desc} ». **De quel solide s'agit-il ?**`
]);
return this._6E_mcq('6G5', 1, {
title: 'Reconnaître un solide d’après sa description',
statement: stmt,
hint1: 'Demande-toi si le solide a des faces planes, une surface courbe, un sommet où tout se rejoint…',
hint2: 'Cube : 6 faces carrées. Pavé droit : 6 faces rectangulaires. Prisme droit : 2 bases polygonales et des faces rectangulaires. Pyramide : une base et des faces triangulaires. Cylindre, cône, boule : surfaces courbes.',
solution: `**Indice décisif :** ${desc}.${desc === SOLIDES[i][0] ? '' : `\nAutrement dit, le solide possède ${SOLIDES[i][0]}.`}\n**Conclusion :** c'est **${correct}**.`,
skill: 'Communiquer',
_v: { k: '6G5.solide', i }
}, correct, others);
});
G._6X_add('6G5', 1, function () {
const a = Math.random() < 0.6 ? this.randInt(2, 15) : this.randInt(11, 59) / 10;
return this._6E_q('6G5', 1, {
title: 'Longueur totale des arêtes d’un cube',
statement: `On fabrique le squelette d'un cube d'arête $${this._6tex(a)}$ cm avec des baguettes. **Quelle longueur totale de baguettes faut-il, en cm ?**`,
type: 'exact', answer: this._6ans(12 * a), placeholder: 'Ex : 36',
hint1: 'Compte les arêtes du cube (dessus, dessous, et verticales) : elles ont toutes la même longueur.',
hint2: 'Un cube a 6 faces carrées, 12 arêtes de même longueur et 8 sommets.',
solution: `**Étape 1 :** un cube possède $12$ arêtes, toutes de longueur $${this._6tex(a)}$ cm.\n**Étape 2 :** $12 \\times ${this._6tex(a)} = ${this._6tex(12 * a)}$.\n**Conclusion :** il faut $${this._6tex(12 * a)}$ cm de baguettes.`,
skill: 'Calculer',
_v: { k: '6G5.aretescube', a }
});
});
G._6X_origWeight('6G5', 2, 3);
G._6X_add('6G5', 2, function () {
const ok = transformNet(this.randChoice(NETS_OK), this.randInt(0, 3), Math.random() < 0.5);
const kos = this.shuffle(NETS_KO.slice()).slice(0, 3).map(n => transformNet(n, this.randInt(0, 3), Math.random() < 0.5));
const pos = this.randInt(0, 3);
const nets = kos.slice(); nets.splice(pos, 0, ok);
const fig = netsSvg(nets);
const correct = `la figure ${pos + 1}`;
return this._6E_mcq('6G5', 2, {
title: 'Reconnaître un patron de cube',
statement: `Chacune des figures ci-dessous est formée de six carrés identiques.\n${fig}\n**Laquelle est un patron de cube ?**`,
hint1: 'Imagine le pliage : choisis un carré comme base et rabats les autres autour. Deux carrés ne doivent jamais arriver sur la même face.',
hint2: 'Un patron de cube est formé de 6 carrés qui, après pliage, recouvrent chacun une face différente. Une figure contenant 2 × 2 carrés en bloc ou 5 carrés alignés n’est jamais un patron de cube.',
solution: `**Étape 1 :** on élimine les figures où deux carrés se superposent au pliage (bloc de $2 \\times 2$ carrés, $5$ carrés alignés, deux carrés repliés du même côté d'une bande de $4$…).\n**Étape 2 :** dans ${correct}, en pliant autour d'un carré de base, les six carrés couvrent les six faces du cube.\n**Conclusion :** le patron de cube est **${correct}**.`,
skill: 'Représenter',
_v: { k: '6G5.patron', nets }
}, correct, [0, 1, 2, 3].filter(i => i !== pos).map(i => `la figure ${i + 1}`));
});
G._6X_add('6G5', 2, function () {
let a, b, c;
do { a = this.randInt(1, 4); b = this.randInt(1, 4); c = this.randInt(1, 4); } while (a === b && b === c);
const h = [];
for (let i = 0; i < a; i++) h.push(Array(b).fill(c));
const m = Math.max(a, b, c);
return this._6E_q('6G5', 2, {
title: 'Transformer un pavé en cube',
statement: `Ce pavé droit plein est formé de cubes identiques.\n${this._6E_iso(h)}\n**Combien de cubes faut-il ajouter, au minimum, pour obtenir un cube plein ?**`,
type: 'exact', answer: String(m * m * m - a * b * c), placeholder: 'Ex : 19',
hint1: 'Compte les cubes du pavé (longueur, largeur, hauteur), puis cherche le plus petit grand cube qui peut le contenir.',
hint2: 'Pour le pavé : (cubes d\'une couche) × (nombre de couches). Un cube a ses trois dimensions égales.',
solution: `**Étape 1 :** le pavé mesure $${a}$ sur $${b}$ sur $${c}$ cubes : il contient $${a} \\times ${b} \\times ${c} = ${a * b * c}$ cubes.\n**Étape 2 :** le plus petit cube qui le contient a pour arête la plus grande dimension, $${m}$ cubes : il contient $${m} \\times ${m} \\times ${m} = ${m * m * m}$ cubes.\n**Étape 3 :** $${m * m * m} - ${a * b * c} = ${m * m * m - a * b * c}$.\n**Conclusion :** il faut ajouter $${m * m * m - a * b * c}$ cubes.`,
skill: 'Chercher',
_v: { k: '6G5.verscube', a, b, c }
});
});
const CAV_EDGES = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
const CAV_NAMES = ['ABCDEFGH', 'MNPQRSTU', 'EFGHIJKL'];
const cavSvg = (names, dir, drawn, L, Ht) => {
const fx = 38, fy = 28, m = 30;
const x0 = m + (dir > 0 ? 0 : fx), y0 = m + fy;
const front = [[x0, y0 + Ht], [x0 + L, y0 + Ht], [x0 + L, y0], [x0, y0]];
const pts = front.concat(front.map(([x, y]) => [x + dir * fx, y - fy]));
const cache = dir > 0 ? 4 : 5, coin = dir > 0 ? 2 : 3;
const cx = x0 + L / 2 + dir * fx / 2, cy = y0 + Ht / 2 - fy / 2;
let inner = '';
CAV_EDGES.forEach((e, i) => {
if (!drawn.includes(i)) return;
const [[x1, y1], [x2, y2]] = e.map(v => pts[v]);
inner += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#2563eb" stroke-width="2"${e.includes(cache) ? ' stroke-dasharray="5 4"' : ''}/>`;
});
pts.forEach(([x, y], v) => {
const dedans = v === cache || v === coin;
const lx = dedans ? x + dir * 12 : x + (x < cx ? -11 : 11);
const ly = dedans ? y + 15 : (y < cy ? y - 7 : y + 16);
inner += G._6svgText(lx, ly, names[v], { size: 13, weight: '800', fill: INK });
});
const dit = `Pavé droit en perspective cavalière. Face de devant : ${names.slice(0, 4)}. Derrière ces sommets, dans le même ordre : ${names.slice(4)}. Sommet caché : ${names[cache]}. Arêtes tracées : ${drawn.map(i => CAV_EDGES[i].map(v => names[v]).join('')).join(', ')}.`;
return G._6svg(2 * m + L + fx, 2 * m + fy + Ht, inner, 280).replace('<svg ', `<svg role="img" aria-label="${dit}" `);
};
G._6X_add('6G5', 2, function () {
const names = this.randChoice(CAV_NAMES), dir = this.randChoice([1, -1]);
const L = this.randChoice([100, 120, 140]), Ht = this.randChoice([60, 70, 80]);
const qui = this.randChoice(['Sacha', 'Lina', 'Noé', 'Inès']);
const cache = dir > 0 ? 4 : 5, S = names[cache];
const seg = i => `$[${names[CAV_EDGES[i][0]]}${names[CAV_EDGES[i][1]]}]$`;
const liste = a => a.length > 1 ? `${a.slice(0, -1).map(seg).join(', ')} et ${seg(a[a.length - 1])}` : seg(a[0]);
const tous = [...CAV_EDGES.keys()];
const estCachee = i => CAV_EDGES[i].includes(cache);
const cachees = tous.filter(estCachee), visibles = tous.filter(i => !estCachee(i));
const ask = this.randChoice(['manque', 'manque', 'reste', 'pointilles']);
if (ask === 'manque') {
const m = this.randChoice(Math.random() < 0.5 ? cachees : visibles);
const drawn = tous.filter(i => i !== m);
const style = estCachee(m) ? 'pointillés' : 'trait plein', autre = estCachee(m) ? 'trait plein' : 'pointillés';
const para = this.randChoice([[0, 2, 4, 6], [1, 3, 5, 7], [8, 9, 10, 11]].find(g => g.includes(m)).filter(i => i !== m));
const [da, db] = this.randChoice([[0, 2], [1, 3], [4, 6], [5, 7], [0, 5], [1, 4], [2, 7], [3, 6], [0, 7], [3, 4], [1, 6], [2, 5]]);
const correct = `${seg(m)} en ${style}`;
return this._6E_mcq('6G5', 2, {
title: 'Perspective cavalière : terminer un dessin',
statement: `${qui} dessine à main levée un pavé droit en perspective cavalière. Il ne reste plus qu'une seule arête à tracer pour terminer le dessin.\n${cavSvg(names, dir, drawn, L, Ht)}\n**Quelle arête faut-il encore tracer, et comment ?**`,
placeholder: '',
hint1: 'Un pavé droit a 4 arêtes sur la face de devant, 4 sur la face de derrière et 4 arêtes obliques qui relient ces deux faces : cherche celle qui n\'apparaît pas.',
hint2: `Le sommet que l'on ne voit pas est ${S} : seules les arêtes qui partent de ce sommet sont en pointillés.`,
solution: `**Étape 1 :** un pavé droit a $12$ arêtes et le dessin n'en montre que $11$ : il manque ${seg(m)}.\n**Étape 2 :** le sommet caché est $${S}$ ; seules les arêtes qui en partent sont en pointillés. L'arête ${seg(m)} ${estCachee(m) ? 'part' : 'ne part pas'} de ce sommet.\n**Conclusion :** il faut tracer ${correct}.`,
skill: 'Représenter',
_v: { k: '6G5.cavaliere', ask, dir, names, drawn }
}, correct, [`${seg(m)} en ${autre}`, `${seg(para)} en ${estCachee(para) ? 'pointillés' : 'trait plein'}`, `$[${names[da]}${names[db]}]$ en trait plein`]);
}
let drawn, restantes;
do {
const autres = this.shuffle(tous.slice(4)).slice(0, this.randInt(1, 4));
drawn = [0, 1, 2, 3].concat(autres).sort((a, b) => a - b);
restantes = tous.filter(i => !drawn.includes(i));
} while (ask === 'pointilles' && !restantes.some(estCachee));
const fig = cavSvg(names, dir, drawn, L, Ht);
const intro = `${qui} a commencé à dessiner à main levée un pavé droit en perspective cavalière.\n${fig}`;
if (ask === 'reste') {
const r = restantes.length;
return this._6E_q('6G5', 2, {
title: 'Perspective cavalière : arêtes à tracer',
statement: `${intro}\n**Combien d'arêtes reste-t-il à tracer pour terminer le dessin ?**`,
type: 'exact', answer: String(r), placeholder: 'Ex : 5',
hint1: 'Sur le dessin terminé, toutes les arêtes du pavé droit apparaissent, en traits pleins ou en pointillés : combien un pavé droit a-t-il d\'arêtes ?',
hint2: 'Compte les traits déjà tracés, y compris ceux en pointillés, puis soustrais.',
solution: `**Étape 1 :** un pavé droit a $12$ arêtes, et toutes apparaissent sur le dessin terminé.\n**Étape 2 :** on compte $${drawn.length}$ arêtes déjà tracées.\n**Étape 3 :** $12 - ${drawn.length} = ${r}$.\n**Conclusion :** il reste $${r}$ arêtes à tracer : ${liste(restantes)}.`,
skill: 'Représenter',
_v: { k: '6G5.cavaliere', ask, dir, names, drawn }
});
}
const aFaire = restantes.filter(estCachee), faites = cachees.filter(i => drawn.includes(i));
return this._6E_q('6G5', 2, {
title: 'Perspective cavalière : arêtes cachées',
statement: `${intro}\n**Parmi les arêtes qui restent à tracer, combien devront être dessinées en pointillés ?**`,
type: 'exact', answer: String(aFaire.length), placeholder: 'Ex : 2',
hint1: 'Les arêtes en pointillés sont celles que l\'on ne voit pas : elles partent toutes du sommet caché du pavé droit.',
hint2: `Le sommet caché est ${S}. Cherche, parmi les arêtes qui en partent, celles qui ne sont pas encore tracées.`,
solution: `**Étape 1 :** les arêtes cachées sont celles qui partent du sommet caché $${S}$ : ${liste(cachees)}.\n**Étape 2 :** ${faites.length ? `${faites.length > 1 ? 'sont déjà tracées' : 'est déjà tracée'} : ${liste(faites)} ; ` : 'aucune n\'est encore tracée ; '}${aFaire.length > 1 ? 'restent à tracer' : 'reste à tracer'} : ${liste(aFaire)}.\n**Conclusion :** $${aFaire.length}$ ${aFaire.length > 1 ? 'arêtes devront être dessinées' : 'arête devra être dessinée'} en pointillés.`,
skill: 'Représenter',
_v: { k: '6G5.cavaliere', ask, dir, names, drawn }
});
});
G._6X_origWeight('6G5', 3, 3);
G._6X_add('6G5', 3, function () {
const flapsTop = this.randInt(0, 3), flapsBot = this.randInt(0, 3);
const cells = [[0, 1], [1, 1], [2, 1], [3, 1], [flapsTop, 0], [flapsBot, 2]];
const pairs = [[0, 2], [1, 3], [4, 5]];
const vals = this.shuffle([[1, 6], [2, 5], [3, 4]]);
const num = Array(6);
pairs.forEach(([u, v], i) => { const sw = Math.random() < 0.5; num[u] = vals[i][sw ? 1 : 0]; num[v] = vals[i][sw ? 0 : 1]; });
const hole = this.randInt(0, 5);
const texts = num.map((v, i) => (i === hole ? '?' : String(v)));
const fig = netsSvg([cells], [texts]).replace('Figure 1', 'Patron');
const opp = pairs.find(p => p.includes(hole)).find(i => i !== hole);
return this._6E_q('6G5', 3, {
title: 'Patron d’un dé : face opposée',
statement: `Sur un dé à six faces, la somme des nombres de deux faces opposées est toujours égale à $7$. Voici un patron de ce dé, où une face n'est pas encore numérotée.\n${fig}\n**Quel nombre faut-il écrire à la place du point d'interrogation ?**`,
type: 'exact', answer: String(7 - num[opp]), placeholder: 'Ex : 3',
hint1: 'Plie le patron dans ta tête : dans une bande de quatre carrés, deux carrés séparés par un autre carré deviennent des faces opposées. Les deux carrés hors de la bande sont opposés entre eux.',
hint2: 'Sur un cube, chaque face a une seule face opposée (parallèle) : les deux ne se touchent pas.',
solution: `**Étape 1 :** on repère la face opposée à la face « ? » : ${hole >= 4 ? 'les deux carrés situés hors de la bande se replient l\'un en face de l\'autre' : 'dans la bande de quatre carrés, les faces séparées par un carré sont opposées'} ; la face opposée porte le nombre $${num[opp]}$.\n**Étape 2 :** deux faces opposées ont pour somme $7$ : $7 - ${num[opp]} = ${7 - num[opp]}$.\n**Conclusion :** il faut écrire **${7 - num[opp]}**.`,
skill: 'Représenter',
_v: { k: '6G5.de', cells, texts }
});
});
G._6X_add('6G5', 3, function () {
const nr = this.randInt(2, 3), nc = this.randInt(2, 4);
const h = [];
const plus = l => sum(l.map(r => Math.max(...r)));
do {
h.length = 0;
for (let r = 0; r < nr; r++) { h.push([]); for (let c = 0; c < nc; c++) h[r].push(this.randInt(1, 4)); }
} while (plus(h) === plus(h[0].map((_, c) => h.map(r => r[c]))) || sum(h[nr - 1]) === plus(h[0].map((_, c) => h.map(r => r[c]))));
const ask = this.randChoice(['total', 'face']);
const s = 30, ox = 30, oy = 22;
const g = gridBase(nc, nr, s, ox, oy);
let inner = '';
for (let r = 0; r < nr; r++) for (let c = 0; c < nc; c++) {
inner += `<rect x="${g.X(c)}" y="${g.Y(r)}" width="${s}" height="${s}" fill="#dbeafe" stroke="#1e3a8a" stroke-width="1.2"/>`;
inner += G._6svgText(g.X(c) + s / 2, g.Y(r) + s / 2 + 5, String(h[r][c]), { size: 14, weight: '800', fill: '#1e3a8a' });
}
inner += G._6svgText(ox + nc * s / 2, oy + nr * s + 22, 'FACE ↑ (on regarde depuis ce côté)', { size: 10, fill: '#dc2626', weight: '800' });
const fig = this._6svg(nc * s + 2 * ox + 40, nr * s + oy + 34, inner, 260).replace('<svg ', `<svg role="img" aria-label="Vue de dessus codée, FACE en bas : hauteurs des piles, rangée du fond d'abord : ${h.map(r => r.join(', ')).join(' ; ')}." `);
const tot = sum(h.flat());
const face = [...Array(nc).keys()].map(c => Math.max(...h.map(r => r[c])));
return this._6E_q('6G5', 3, {
title: ask === 'total' ? 'Vue de dessus codée : compter les cubes' : 'Vue de dessus codée : vue de face',
statement: `Voici la vue de dessus d'un assemblage de cubes identiques posé sur une table. Le nombre écrit dans chaque case indique combien de cubes sont empilés à cet endroit.\n${fig}\n**${ask === 'total' ? 'Combien de cubes compte cet assemblage ?' : 'Combien de carrés voit-on sur la vue de face (côté marqué FACE) ?'}**`,
type: 'exact', answer: String(ask === 'total' ? tot : sum(face)), placeholder: 'Ex : 12',
hint1: ask === 'total' ? 'Chaque nombre est la hauteur d’une pile : il faut tenir compte de toutes les piles.' : 'Sur la vue de face, chaque colonne de la grille (de gauche à droite) devient une colonne de carrés : seule la pile la plus haute de cette colonne compte.',
hint2: ask === 'total' ? 'Le nombre de cubes d’un assemblage est la somme des hauteurs de toutes ses piles.' : 'Une vue de face ne montre pas la profondeur : les piles situées les unes derrière les autres se cachent.',
solution: ask === 'total'
? `**Étape 1 :** on additionne les hauteurs ligne par ligne : ${h.map(r => `$${r.join(' + ')} = ${sum(r)}$`).join(' ; ')}.\n**Étape 2 :** $${h.map(r => sum(r)).join(' + ')} = ${tot}$.\n**Conclusion :** l'assemblage compte $${tot}$ cubes.`
: `**Étape 1 :** pour chaque colonne (de gauche à droite), on garde la plus grande hauteur : $${face.join('$, $')}$.\n**Étape 2 :** $${face.join(' + ')} = ${sum(face)}$.\n**Conclusion :** on voit $${sum(face)}$ carrés sur la vue de face.`,
skill: 'Représenter',
_v: { k: '6G5.cotee', h, ask }
});
});
G._6X_add('6G5', 3, function () {
const mode = this.randChoice(['code', 'code', 'iso']), side = this.randChoice(['gauche', 'droite']);
let h, rows, cols;
if (mode === 'code') {
const nr = this.randInt(2, 3), nc = this.randInt(2, 3);
do {
h = Array.from({ length: nr }, () => Array.from({ length: nc }, () => this.randInt(1, 4)));
rows = h.map(r => Math.max(...r));
} while (rows.join() === rows.slice().reverse().join());
cols = h[0].map((_, c) => Math.max(...h.map(r => r[c])));
} else {
do {
h = this._6E_heap(this.randInt(2, 3), this.randInt(2, 3), 3);
rows = h[0].map((_, j) => Math.max(...h.map(col => col[j])));
cols = h.map(col => Math.max(...col));
} while (Math.min(...rows, ...cols) < 1 || rows.join() === rows.slice().reverse().join());
}
let fig;
if (mode === 'code') {
const s = 30, ox = 30, oy = 22, nr = h.length, nc = h[0].length;
const g = gridBase(nc, nr, s, ox, oy);
let inner = '';
for (let r = 0; r < nr; r++) for (let c = 0; c < nc; c++) {
inner += `<rect x="${g.X(c)}" y="${g.Y(r)}" width="${s}" height="${s}" fill="#dbeafe" stroke="#1e3a8a" stroke-width="1.2"/>`;
inner += G._6svgText(g.X(c) + s / 2, g.Y(r) + s / 2 + 5, String(h[r][c]), { size: 14, weight: '800', fill: '#1e3a8a' });
}
inner += G._6svgText(ox + nc * s / 2, oy + nr * s + 22, 'FACE ↑', { size: 11, fill: '#dc2626', weight: '800' });
fig = this._6svg(nc * s + 2 * ox, nr * s + oy + 34, inner, 200).replace('<svg ', `<svg role="img" aria-label="Vue de dessus codée, FACE en bas : hauteurs des piles, rangée du fond d'abord : ${h.map(r => r.join(', ')).join(' ; ')}." `);
} else {
fig = this._6E_iso(h, true);
}
const gauche = rows.slice(), droite = rows.slice().reverse();
const cible = side === 'gauche' ? gauche : droite, miroir = side === 'gauche' ? droite : gauche;
const cands = [cible, miroir];
const tryAdd = a => { if (cands.length < 4 && !cands.some(c => c.join() === a.join())) cands.push(a); };
tryAdd(cols);
while (cands.length < 4) {
const v = this.randChoice([cible, miroir]).slice(), i = this.randInt(0, v.length - 1);
v[i] += v[i] >= 4 ? -1 : (v[i] <= 1 ? 1 : this.randChoice([-1, 1]));
tryAdd(v);
}
const order = this.shuffle(cands), common = Math.max(...order.flat());
const LET = 'ABCD';
let inner = '', x = 0;
order.forEach((c, i) => {
const v = viewSvg(c, `Vue ${LET[i]}`, 16, common);
inner += `<g transform="translate(${x},0)">${v.inner}</g>`;
x += v.w + 14;
});
const views = this._6svg(x - 14, 30 + common * 16, inner, 340).replace('<svg ', `<svg role="img" aria-label="Quatre vues, hauteurs des colonnes de gauche à droite. ${order.map((c, i) => `Vue ${LET[i]} : ${c.join(', ')}.`).join(' ')}" `);
const correct = `Vue ${LET[order.indexOf(cible)]}`;
return this._6E_mcq('6G5', 3, {
title: `Reconnaître la vue de ${side}`,
statement: `${mode === 'code' ? 'Voici la vue de dessus d\'un assemblage de cubes identiques posé sur une table. Le nombre écrit dans chaque case indique combien de cubes sont empilés à cet endroit.' : 'Voici un assemblage de cubes identiques posé sur une table.'} La gauche et la droite sont celles d'une personne placée du côté marqué FACE.\n${fig}\nVoici quatre dessins.\n${views}\n**Lequel est la vue de ${side} de cet assemblage ?**`,
placeholder: '',
hint1: 'La vue de gauche et la vue de droite montrent les rangées, du fond jusqu\'au devant : dans chaque rangée, seule la pile la plus haute compte.',
hint2: `Place-toi à ${side} de l'assemblage : la rangée de devant se trouve alors ${side === 'gauche' ? 'à ta droite' : 'à ta gauche'}.`,
solution: `**Étape 1 :** dans chaque rangée, du fond vers le devant, on garde la pile la plus haute : $${rows.join('$, $')}$.\n**Étape 2 :** placé à ${side}, on a la rangée de devant ${side === 'gauche' ? 'à sa droite et le fond à sa gauche' : 'à sa gauche et le fond à sa droite'}. De gauche à droite, les colonnes de la vue de ${side} ont donc pour hauteurs $${cible.join('$, $')}$.\n**Conclusion :** la vue de ${side} est la ${correct.replace('Vue', 'vue')}.`,
skill: 'Représenter',
_v: { k: '6G5.vuelat', mode, h, side, cands: order }
}, correct, LET.split('').map(l => `Vue ${l}`).filter(o => o !== correct));
});
G._6X_origWeight('6G5', 4, 1);
G._6X_add('6G5', 4, function () {
let f, s;
do {
f = Array.from({ length: this.randInt(2, 4) }, () => this.randInt(1, 4));
s = Array.from({ length: this.randInt(2, 3) }, () => this.randInt(1, 4));
} while (Math.max(...f) !== Math.max(...s) || Math.max(...f) < 2);
const vf = viewSvg(f, 'Vue de face'), vs = viewSvg(s, 'Vue de droite');
const inner = vf.inner + `<g transform="translate(${vf.w + 24},0)">${vs.inner}</g>`;
const W = vf.w + 24 + vs.w, H = Math.max(vf.h, vs.h);
const fig = this._6svg(W, H + 6, inner, 300).replace('<svg ', `<svg role="img" aria-label="Hauteurs des colonnes, de gauche à droite. Vue de face : ${f.join(', ')}. Vue de droite : ${s.join(', ')}." `);
let max = 0;
for (const a of f) for (const b of s) max += Math.min(a, b);
return this._6E_q('6G5', 4, {
title: 'Nombre maximal de cubes d’après deux vues',
statement: `Un assemblage de cubes identiques est posé sur une table. Sa vue de dessus est un rectangle plein de $${f.length}$ carrés de large et $${s.length}$ carrés de profondeur (chaque emplacement porte au moins un cube). Voici sa vue de face et sa vue de droite.\n${fig}\n**Quel est le nombre maximal de cubes que peut contenir cet assemblage ?**`,
type: 'exact', answer: String(max), placeholder: 'Ex : 15',
hint1: 'Chaque emplacement de la vue de dessus est à la croisée d’une colonne de la vue de face et d’une colonne de la vue de droite : sa pile ne peut dépasser aucune des deux hauteurs.',
hint2: 'Une vue de face (ou de droite) montre, pour chaque colonne, la hauteur de la pile la plus haute de cette rangée.',
solution: `**Étape 1 :** chaque pile est dans une colonne de la vue de face et dans une rangée de la vue de droite. Sa hauteur est au plus le plus petit des deux nombres.\n**Étape 2 :** on additionne ces maximums :\n${s.map(b => `• rangée de hauteur $${b}$ : $${f.map(a => Math.min(a, b)).join(' + ')} = ${sum(f.map(a => Math.min(a, b)))}$`).join('\n')}\n**Étape 3 :** total $= ${s.map(b => sum(f.map(a => Math.min(a, b)))).join(' + ')} = ${max}$ (et cet assemblage a bien les deux vues demandées).\n**Conclusion :** au maximum $${max}$ cubes.`,
skill: 'Chercher',
_v: { k: '6G5.maxvues', f, s }
});
});
G._6X_add('6G5', 4, function () {
const L = this.randInt(4, 15), l = this.randInt(2, Math.min(12, L - 1)), hh = this.randInt(2, 10);
const A = 2 * (L * l + l * hh + L * hh);
return this._6E_q('6G5', 4, {
title: 'Aire du patron d’un pavé droit',
statement: `On découpe dans du carton le patron d'un pavé droit de $${L}$ cm de long, $${l}$ cm de large et $${hh}$ cm de haut (sans languettes de collage). **Quelle est l'aire du patron, en cm² ?**`,
type: 'exact', answer: String(A), placeholder: 'Ex : 148',
hint1: 'Le patron est formé des 6 faces du pavé : repère les faces identiques deux à deux et calcule l’aire de chaque sorte de face.',
hint2: 'Un pavé droit a 6 faces rectangulaires, opposées deux à deux et superposables ; l’aire d’un rectangle est longueur × largeur.',
solution: `**Étape 1 :** deux faces de $${L}$ cm sur $${l}$ cm : $2 \\times ${L * l} = ${2 * L * l}$ cm².\n**Étape 2 :** deux faces de $${l}$ cm sur $${hh}$ cm : $2 \\times ${l * hh} = ${2 * l * hh}$ cm².\n**Étape 3 :** deux faces de $${L}$ cm sur $${hh}$ cm : $2 \\times ${L * hh} = ${2 * L * hh}$ cm².\n**Conclusion :** aire du patron $= ${2 * L * l} + ${2 * l * hh} + ${2 * L * hh} = ${A}$ cm².`,
skill: 'Modéliser',
_v: { k: '6G5.airepatron', L, l, h: hh }
});
});
G._6X_add('6G5', 4, function () {
const n = this.randInt(4, 15), pile = Math.random() < 0.5, kind = pile ? 'pile' : 'rangee', ask = this.randChoice(pile ? ['vues', 'vues', 'cachees', 'cubes', 'cubes'] : ['vues', 'mur', 'mur', 'cachees', 'cubes']);
const mur = ask === 'mur', k = pile ? 4 : mur ? 2 : 3, bout = pile ? 1 : 2, vues = k * n + bout, ans = ask === 'cubes' ? n : ask === 'cachees' ? 6 * n - vues : vues;
const combien = ask === 'cubes' ? 'des' : `$${n}$`, REGLE = '(Les faces collées entre deux cubes et les faces posées sur la table ne sont pas visibles.)';
const pose = pile ? `On empile ${combien} cubes identiques les uns sur les autres pour former une tour posée sur une table. On peut tourner autour de la tour.`
: `On aligne ${combien} cubes identiques, côte à côte, sur une table pour former une rangée. ${mur ? 'Toute la face arrière de la rangée est collée à un mur.' : 'On peut tourner autour de la rangée.'}`;
const question = ask === 'cubes' ? `On compte $${vues}$ faces de petits cubes visibles. **Combien de cubes a-t-on utilisés ?** ${REGLE}` : ask === 'cachees' ? `**Combien de faces de petits cubes ne sont pas visibles ?** ${REGLE}` : `**Combien de faces de petits cubes sont visibles ?** ${mur ? '(Les faces collées entre deux cubes, posées sur la table ou collées au mur ne sont pas visibles.)' : REGLE}`;
const COTES = pile ? `chaque cube montre ses $4$ faces latérales (devant, derrière, gauche, droite)` : mur ? 'chaque cube montre sa face du dessus et sa face avant' : 'chaque cube montre sa face du dessus, sa face avant et sa face arrière', BOUT = pile ? 'on voit en plus la face du dessus du cube le plus haut : $1$ face' : 'on voit aussi les deux faces des extrémités de la rangée : $2$ faces';
const erreurs = ask === 'cubes' ? [[vues, 'C\'est le nombre de faces visibles. Combien de faces chaque cube montre-t-il ?'], [vues - bout, pile ? 'Tu as retiré la face du dessus. Il reste les faces du tour : combien y en a-t-il par cube ?' : 'Tu as retiré les faces des extrémités. Il reste à partager les autres entre les cubes.'], [vues / 6, 'Chaque cube a six faces, mais elles ne se voient pas toutes.'], [n + 1, 'Vérifie avec ce nombre de cubes : combien de faces verrait-on ?'], [n - 1, 'Vérifie avec ce nombre de cubes : combien de faces verrait-on ?']]
: ask === 'cachees' ? [[vues, 'Ce sont les faces visibles. On demande les autres.'], [6 * n, 'Ce sont toutes les faces des cubes. Certaines sont visibles : retire-les.'], [2 * (n - 1), pile ? 'As-tu pensé à la face posée sur la table ?' : 'As-tu pensé aux faces posées sur la table ?'], [n - 1, 'À chaque contact entre deux cubes, combien de faces sont cachées ?'], ...(pile ? [] : [[n, 'Tu as compté les faces posées sur la table. Pense aussi aux faces collées entre les cubes.']])]
: [[6 * n, 'Tu as compté toutes les faces des cubes. Certaines sont collées ou posées sur la table.'], [k * n, pile ? 'Tu as compté les faces du tour. En vois-tu d\'autres, en regardant d\'en haut ?' : 'En vois-tu d\'autres, aux extrémités de la rangée ?'], ...(mur ? [[3 * n + 2, 'As-tu compté les faces de derrière ? Elles sont collées au mur.'], [3 * n, 'As-tu compté les faces de derrière ? Elles sont collées au mur.']] : []), ...(pile ? [[4 * n + 2, 'La face posée sur la table ne se voit pas : l\'as-tu comptée ?']] : []), [5 * n, 'Tu as retiré une seule face à chaque cube. Compte plutôt direction par direction.']], vus = [ans];
const h = Array.from({ length: Math.min(n, 6) }, () => [1]);
return this._6E_q('6G5', 4, {
title: pile ? 'Faces visibles d’une tour de cubes' : 'Faces visibles d’une rangée de cubes',
statement: `${pose} ${question}${!pile && n <= 6 && ask !== 'cubes' && !mur ? `\n${this._6E_iso(h)}` : ''}`,
type: 'exact', answer: String(ans), placeholder: 'Ex : 13',
fautes: erreurs.filter(([x]) => Number.isInteger(x) && x > 0 && !vus.includes(x) && vus.push(x)).map(([x, m]) => ({ a: String(x), m })),
hint1: ask === 'cubes' ? 'Fais des essais avec 1 cube, 2 cubes, 3 cubes : combien de faces visibles ajoute-t-on à chaque nouveau cube ?' : 'Commence par de petits cas (1 cube, 2 cubes, 3 cubes) et cherche la régularité, ou compte direction par direction (dessus, devant, derrière, côtés).',
hint2: ask === 'cubes' ? `Mets à part ${pile ? 'la face du dessus de la tour' : 'les deux faces des extrémités'}. Les autres faces visibles sont réparties également entre les cubes.` : 'Un cube a 6 faces. Quand deux cubes sont collés, deux faces (une de chaque cube) deviennent invisibles.',
solution: ask === 'cubes'
? `**Étape 1 :** ${BOUT}. Il reste $${vues} - ${bout} = ${k * n}$ faces.\n**Étape 2 :** ${COTES}, soit $${k}$ faces par cube : $${k * n} \\div ${k} = ${n}$.\n**Conclusion :** on a utilisé $${n}$ cubes.`
: `**Étape 1 :** ${COTES} : $${k} \\times ${n} = ${k * n}$ faces.\n**Étape 2 :** ${BOUT}. Cela fait $${k * n} + ${bout} = ${vues}$ faces visibles.\n${ask === 'cachees' ? `**Étape 3 :** les cubes ont en tout $6 \\times ${n} = ${6 * n}$ faces : $${6 * n} - ${vues} = ${ans}$.\n**Conclusion :** $${ans}$ faces ne sont pas visibles.` : `**Conclusion :** $${ans}$ faces visibles.`}`,
skill: 'Chercher',
_v: { k: '6G5.visibles', n, kind, ask }
});
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const SOURCES = {
'crpe-10': ['6G2', '5G2', '5G5', '6G5', '4G3', 'G3', 'G6', 'G4', 'G5']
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
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const net = (x) => +Number(x).toFixed(8);
const nb = (x) => { const [e, d] = String(net(Math.abs(x))).split('.'); return (x < 0 ? '-' : '') + G.formatThousands(+e) + (d ? `{,}${d}` : ''); };
const rep = (x) => String(net(x)).replace('.', ',');
const fig = (x) => rep(x).replace('-', '−');
const par = (n) => (n < 0 ? `(${nb(n)})` : nb(n));
const frac = (a, b) => r`\dfrac{${a}}{${b}}`;
const fracRep = (a, b) => { const g = pgcd(a, b); return b / g === 1 ? `${a / g}` : `${a / g}/${b / g}`; };
const fracTex = (a, b) => { const g = pgcd(a, b); return b / g === 1 ? `${a / g}` : frac(a / g, b / g); };
const exo = (o) => Object.assign({ type: 'exact' }, o);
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
const ELEVE_10 = [
{
consigne: 'On agrandit une figure et on demande sa nouvelle aire, en cm².', texte: true, tirer: () => [rnd(3, 20), rnd(3, 6)], montre: ([a, k]) => r`aire de $${a}$ cm², longueurs multipliées par $${k}$`,
juste: { f: ([a, k]) => a * k * k, t: r`Dans un agrandissement de rapport $k$, les aires sont multipliées par $k^2$.` },
regles: [
{ t: 'Il multiplie l\'aire par le rapport.', f: ([a, k]) => a * k, o: 'Il applique aux aires ce qui est vrai pour les longueurs. On peut dessiner un carreau et son agrandissement, puis compter.' },
{ t: 'Il multiplie l\'aire par le double du rapport.', f: ([a, k]) => 2 * a * k, o: 'Il sait que les deux dimensions changent, mais il ajoute les effets au lieu de les multiplier.' },
{ t: 'Il multiplie l\'aire par le cube du rapport.', f: ([a, k]) => a * k ** 3, o: 'Il confond aire et volume. On lui fait compter le nombre de longueurs multipliées dans la formule.' },
{ t: 'Il ajoute le rapport à l\'aire.', f: ([a, k]) => a + k, o: 'C\'est le modèle additif. On lui rappelle qu\'un agrandissement multiplie les longueurs.' }
], piste: 'Divisez chaque réponse par l\'aire de départ, puis comparez au rapport.'
},
{
consigne: 'On demande le nombre d\'arêtes d\'un prisme droit.', texte: true, tirer: () => rnd(4, 12), montre: (n) => r`base à $${n}$ côtés`,
juste: { f: (n) => 3 * n, t: 'Il y a les côtés des deux bases, et une arête latérale pour chaque sommet de la base.' },
regles: [
{ t: 'Il compte seulement les arêtes des deux bases.', f: (n) => 2 * n, o: 'Il oublie les arêtes qui relient les deux bases, souvent cachées sur le dessin. Un squelette en pailles les fait apparaître.' },
{ t: 'Il compte les faces.', f: (n) => n + 2, o: 'Il confond les mots « face » et « arête ». On les fait toucher du doigt sur un solide.' },
{ t: 'Il additionne les côtés de toutes les faces, sans voir que chaque arête est comptée deux fois.', f: (n) => 6 * n, o: 'Il raisonne sur le patron à plat. On lui fait colorier une arête sur le solide : elle borde deux faces.' },
{ t: 'Il compte seulement les arêtes d\'une base.', f: (n) => n, o: 'Il ne considère que la face visible. On lui fait retourner le solide.' }
], piste: 'Pour un pavé droit, la base a 4 côtés : il y a 6 faces, 8 sommets et 12 arêtes.'
}
];
const AFFIRM_10 = {
titre: 'Figures et solides : juger des affirmations', sujet: 'Les quadrilatères considérés ne sont pas croisés.', indice2: 'Dessinez un cerf-volant, un losange aplati, un rectangle allongé et un trapèze.',
vrais: [
[r`Tout carré est un losange.`, r`Un carré a quatre côtés égaux : c'est la définition du losange.`],
[r`Un parallélogramme qui a un angle droit est toujours un rectangle.`, r`Ses angles opposés sont égaux et ses angles consécutifs ont pour somme $180°$ : tous valent $90°$.`],
[r`Un quadrilatère dont les diagonales se coupent en leur milieu est toujours un parallélogramme.`, r`Ce milieu est un centre de symétrie : les côtés opposés sont parallèles.`],
[r`Une symétrie axiale conserve les longueurs et les angles.`, r`On obtient une figure superposable, après retournement.`],
[r`La section d'une pyramide par un plan parallèle à sa base est une réduction de cette base.`, r`Ses côtés sont parallèles à ceux de la base, et les longueurs sont proportionnelles.`],
[r`Un cube a $12$ arêtes.`, r`$4$ sur chaque base et $4$ arêtes verticales.`]
],
faux: [
[r`Un quadrilatère dont les diagonales sont perpendiculaires est toujours un losange.`, r`Contre-exemple : un cerf-volant. Il faut aussi que les diagonales aient le même milieu.`],
[r`Un quadrilatère dont les diagonales ont la même longueur est toujours un rectangle.`, r`Contre-exemple : un trapèze isocèle.`],
[r`Tout rectangle est un carré.`, r`Contre-exemple : un rectangle de $3$ cm sur $5$ cm. C'est l'inverse qui est vrai.`],
[r`Une homothétie de rapport $2$ conserve les longueurs.`, r`Elle les double. Ce sont les angles qui sont conservés.`],
[r`Un quadrilatère qui a deux côtés parallèles est toujours un parallélogramme.`, r`Contre-exemple : un trapèze. Il faut deux paires de côtés parallèles.`],
[r`Un parallélogramme a toujours un axe de symétrie.`, r`En général, il n'en a pas : une diagonale ne convient que pour un losange. Il a toujours un centre de symétrie.`]
]
};
const PREUVES_10 = [
{
titre: 'Ordonner une preuve : diagonales et parallélogramme', sujet: r`Les diagonales $[AC]$ et $[BD]$ d'un quadrilatère $ABCD$ ont le même milieu $O$. On veut démontrer que $ABCD$ est un parallélogramme.`,
etapes: [
r`Comme $O$ est le milieu de $[AC]$ et de $[BD]$, la symétrie de centre $O$ transforme $A$ en $C$ et $B$ en $D$.`,
r`Cette symétrie transforme donc la droite $(AB)$ en la droite $(CD)$.`,
r`Or une symétrie centrale transforme une droite en une droite parallèle : $(AB)$ et $(CD)$ sont parallèles.`,
r`On fait le même raisonnement avec l'autre paire de côtés : $(BC)$ et $(DA)$ sont parallèles aussi.`,
r`Les côtés opposés sont parallèles deux à deux : $ABCD$ est un parallélogramme.`
],
retenir: r`Cette propriété permet de construire un parallélogramme avec une règle graduée, sans équerre.`
},
{
titre: 'Ordonner une preuve : diagonales d\'un rectangle', sujet: r`$ABCD$ est un rectangle. On veut démontrer que ses diagonales ont la même longueur.`,
etapes: [
r`Le triangle $ABC$ est rectangle en $B$, donc $AC^2 = AB^2 + BC^2$.`,
r`De la même façon, le triangle $BCD$ est rectangle en $C$, donc $BD^2 = BC^2 + CD^2$.`,
r`Dans cette dernière égalité, on remplace $CD$ par $AB$, car les côtés opposés d'un rectangle sont égaux : $BD^2 = BC^2 + AB^2$.`,
r`On compare avec l'égalité obtenue pour l'autre diagonale : $AC^2 = BD^2$.`,
r`Des longueurs sont positives, donc l'égalité de leurs carrés donne $AC = BD$.`
],
retenir: r`Attention à la réciproque : des diagonales égales ne suffisent pas. Il faut un parallélogramme au départ.`
},
{
titre: 'Ordonner une preuve : somme des angles d\'un pentagone', sujet: r`$ABCDE$ est un pentagone convexe. On veut démontrer que la somme de ses angles vaut $540°$.`,
etapes: [
r`On trace les diagonales issues de $A$ : ce sont $[AC]$ et $[AD]$.`,
r`Elles partagent le pentagone en trois triangles : $ABC$, $ACD$ et $ADE$.`,
r`Les angles de ces trois triangles, mis ensemble, forment exactement les angles du pentagone.`,
r`Or la somme des angles d'un triangle vaut $180°$ : on a donc $3 \times 180°$.`,
r`On conclut : la somme des angles du pentagone est $540°$.`
],
retenir: r`Avec $n$ côtés, on obtient $n - 2$ triangles : la somme des angles vaut $(n - 2) \times 180°$.`
}
];
const chasles = (tier) => {
const L = G.shuffle(['A', 'B', 'C', 'D', 'E', 'M', 'N', 'K']), v = (a, b) => r`\overrightarrow{${a}${b}}`, [a, b, c, d] = L;
const [e, s, ex] = tier === 1 ? pick([
[`${v(a, b)} + ${v(b, c)}`, a + c, r`Le premier vecteur se termine en $${b}$, là où le second commence : $${v(a, b)} + ${v(b, c)} = ${v(a, c)}$.`],
[`${v(b, c)} + ${v(a, b)}`, a + c, r`L'ordre de la somme ne compte pas : $${v(a, b)} + ${v(b, c)} = ${v(a, c)}$.`],
[`${v(a, b)} + ${v(b, c)} + ${v(c, d)}`, a + d, r`On enchaîne deux fois la relation de Chasles : $${v(a, b)} + ${v(b, c)} = ${v(a, c)}$, puis $${v(a, c)} + ${v(c, d)} = ${v(a, d)}$.`]
]) : pick([
[`${v(a, b)} - ${v(c, b)}`, a + c, r`$-${v(c, b)} = ${v(b, c)}$, donc la somme est $${v(a, b)} + ${v(b, c)} = ${v(a, c)}$.`],
[`${v(a, b)} - ${v(a, c)}`, c + b, r`$-${v(a, c)} = ${v(c, a)}$, donc la somme est $${v(c, a)} + ${v(a, b)} = ${v(c, b)}$.`],
[`${v(c, d)} + ${v(a, b)} - ${v(c, b)}`, a + d, r`$-${v(c, b)} = ${v(b, c)}$. On range : $${v(a, b)} + ${v(b, c)} + ${v(c, d)} = ${v(a, d)}$.`]
]);
return exo({
title: tier === 1 ? 'Relation de Chasles : écrire un seul vecteur' : 'Relation de Chasles avec une soustraction', skill: 'Simplifier une somme de vecteurs', statement: r`**Écrire avec un seul vecteur :** $${e}$.

*Donner seulement les deux lettres, dans l'ordre. Par exemple, écrire ST pour $\overrightarrow{ST}$.*`, answer: s, placeholder: 'Deux lettres, ex. : ST',
hint1: tier === 1 ? 'Cherchez la lettre où un vecteur se termine et où l\'autre commence.' : 'Remplacez la soustraction par l\'addition du vecteur opposé.', hint2: tier === 1 ? r`Relation de Chasles : $\overrightarrow{RS} + \overrightarrow{ST} = \overrightarrow{RT}$.` : r`$-\overrightarrow{RS} = \overrightarrow{SR}$ : on échange les deux lettres.`, solution: ex + r` La réponse est $${v(s[0], s[1])}$.`
});
};
const separes = (a, b, c, d, p) => {
const L = (P, Q) => Array.from({ length: 13 }, (_, i) => [P[0] + (Q[0] - P[0]) * i / 12, P[1] + (Q[1] - P[1]) * i / 12]), A = L(a, b), B = L(c, d), loin = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]) > 0.85;
return A.every((P) => loin(P, p) && B.every((Q) => loin(P, Q))) && B.every((P) => loin(P, p));
};
const translations = (tier) => {
let a, b, c, d, m, u, w, e; do { u = [rnd(-3, 4), rnd(-3, 3)]; w = [rnd(-3, 4), rnd(-3, 3)]; a = [rnd(0, 9), rnd(0, 6)]; b = [a[0] + u[0], a[1] + u[1]]; c = [rnd(0, 9), rnd(0, 6)]; d = [c[0] + w[0], c[1] + w[1]]; m = [rnd(0, 9), rnd(0, 6)]; e = [m[0] + u[0] + w[0], m[1] + u[1] + w[1]]; } while ([b, d, m, e].some(([x, y]) => x < 0 || x > 9 || y < 0 || y > 6) || !(u[0] || u[1]) || !(w[0] || w[1]) || new Set([a, b, c, d, m].map(String)).size < 5 || (u[0] + w[0] === 0 && u[1] + w[1] === 0) || !separes(a, b, c, d, tier > 1 ? e : m));
const X = (x) => 28 + x * 31, Y = (y) => 196 - y * 28, fl = (P, Q, k) => { const p = [X(P[0]), Y(P[1])], q = [X(Q[0]), Y(Q[1])], t = Math.atan2(q[1] - p[1], q[0] - p[0]), g = (s) => [q[0] - 10 * Math.cos(t + s), q[1] - 10 * Math.sin(t + s)]; return ln(p[0], p[1], q[0], q[1], k, 2.4) + po([q, g(0.42), g(-0.42)], k, k, 1, 1); }, pt = (P, n, k = C.t) => `<circle cx="${X(P[0])}" cy="${Y(P[1])}" r="3.2" fill="${k}"/>` + tx(X(P[0]) + 9, Y(P[1]) - 6, n, k, 'middle', 13);
const inv = tier > 1, vu = inv ? e : m, s = (P) => `(${P[0]} ; ${P[1]})`, g = svg(330, 222, `Quadrillage repéré, abscisses de 0 à 9, ordonnées de 0 à 6. Points : A${s(a)}, B${s(b)}, C${s(c)}, D${s(d)} et ${inv ? 'N' : 'M'}${s(vu)}. Une flèche va de A à B, une autre de C à D.`,
Array.from({ length: 10 }, (_, i) => ln(X(i), Y(0), X(i), Y(6), C.m, i ? 0.4 : 1.4) + tx(X(i), 213, i, C.m, 'middle', 11)).join('') + Array.from({ length: 7 }, (_, i) => ln(X(0), Y(i), X(9), Y(i), C.m, i ? 0.4 : 1.4) + tx(17, Y(i) + 4, i, C.m, 'middle', 11)).join('') + fl(a, b, C.b) + fl(c, d, C.o) + pt(a, 'A', C.b) + pt(b, 'B', C.b) + pt(c, 'C', C.o) + pt(d, 'D', C.o) + pt(vu, inv ? 'N' : 'M', C.r)), sg = (n) => (!n ? 'aucun déplacement horizontal' : n < 0 ? `${-n} vers la gauche` : `${n} vers la droite`), sv = (n) => (!n ? 'aucun déplacement vertical' : n < 0 ? `${-n} vers le bas` : `${n} vers le haut`), S = [u[0] + w[0], u[1] + w[1]];
return exo({
title: inv ? 'Deux translations à la suite : retrouver le point de départ' : 'Deux translations à la suite', skill: 'Composer deux translations', statement: `On applique la translation qui transforme $A$ en $B$, puis la translation qui transforme $C$ en $D$.${g}${inv ? r`Le point $M$ a pour image finale le point $N$. **Quelles sont les coordonnées de $M$ ?**` : r`**Quelles sont les coordonnées de l'image finale du point $M$ ?**`}`, answer: `(${(inv ? m : e).join(' ; ')})`, placeholder: 'Ex. : (3 ; 5)',
hint1: 'Traduisez chaque flèche par un déplacement horizontal et un déplacement vertical.', hint2: inv ? 'Ajoutez les deux déplacements, puis faites-les en sens inverse à partir de N.' : 'Ajoutez les deux déplacements, puis appliquez le total au point M.',
solution: r`De $A$ à $B$ : ${sg(u[0])}, ${sv(u[1])}. De $C$ à $D$ : ${sg(w[0])}, ${sv(w[1])}. Au total : ${sg(S[0])}, ${sv(S[1])}.

${inv ? r`On part de $N(${e[0]} ; ${e[1]})$ et on fait le trajet inverse : $M(${m[0]} ; ${m[1]})$.` : r`On part de $M(${m[0]} ; ${m[1]})$ : l'image finale a pour coordonnées $(${e[0]} ; ${e[1]})$.`}

**À retenir.** Deux translations à la suite donnent une translation : leurs vecteurs s'ajoutent.`
});
};
const quatriemeAngle = () => {
let a, b, c, d; do { a = rnd(55, 130); b = rnd(55, 130); c = rnd(55, 130); d = 360 - a - b - c; } while (d < 45 || d > 140 || new Set([a, b, c, d]).size < 4);
return exo({
title: 'Quatrième angle d\'un quadrilatère', skill: 'Utiliser la somme des angles d\'un quadrilatère', statement: r`$ABCD$ est un quadrilatère convexe. On donne $\widehat{A} = ${a}°$, $\widehat{B} = ${b}°$ et $\widehat{C} = ${c}°$.

**Quelle est la mesure de l'angle $\widehat{D}$, en degrés ?**`, answer: String(d), placeholder: 'En degrés', hint1: 'Une diagonale partage le quadrilatère en deux triangles.', hint2: r`La somme des angles d'un quadrilatère convexe est $2 \times 180° = 360°$.`,
solution: r`Une diagonale partage $ABCD$ en deux triangles : la somme des quatre angles est $2 \times 180 = 360$ degrés.

$\widehat{D} = 360 - ${a} - ${b} - ${c} = ${d}°$.`
});
};
const polygoneRegulier = () => {
const [n, nom] = pick([[5, 'pentagone'], [6, 'hexagone'], [8, 'octogone'], [9, 'polygone à 9 côtés'], [10, 'décagone'], [12, 'dodécagone'], [15, 'polygone à 15 côtés'], [18, 'polygone à 18 côtés'], [20, 'polygone à 20 côtés']]), S = (n - 2) * 180, m = rnd(0, 2), a = S / n;
const [q, v, ex] = [[`**Quelle est la somme des angles d'un ${nom} convexe, en degrés ?**`, S, r`Les diagonales issues d'un sommet partagent ce polygone en $${n} - 2 = ${n - 2}$ triangles. La somme des angles est $${n - 2} \times 180 = ${nb(S)}$ degrés.`], [`**Combien mesure un angle entre deux côtés consécutifs d'un ${nom} régulier, en degrés ?**`, a, r`Le polygone se partage en $${n - 2}$ triangles : la somme des angles est $${n - 2} \times 180 = ${nb(S)}$ degrés. Les $${n}$ angles sont égaux : $${nb(S)} \div ${n} = ${a}$ degrés.`], [r`Chaque angle entre deux côtés consécutifs d'un polygone régulier mesure $${a}°$. **Combien ce polygone a-t-il de côtés ?**`, n, r`À chaque sommet, l'angle extérieur est $180 - ${a} = ${180 - a}$ degrés. En faisant le tour, on tourne de $360$ degrés : il y a $360 \div ${180 - a} = ${n}$ côtés.

**Contrôle.** $(${n} - 2) \times 180 \div ${n} = ${a}$.`]][m];
return exo({ title: 'Angles d\'un polygone', skill: 'Décomposer un polygone en triangles', statement: q, answer: String(v), placeholder: m < 2 ? 'En degrés' : 'Nombre de côtés', hint1: m < 2 ? 'Tracez toutes les diagonales issues d\'un même sommet. Combien de triangles obtient-on ?' : 'De combien tourne-t-on à chaque sommet quand on fait le tour du polygone ?', hint2: m < 2 ? r`Avec $n$ côtés, on obtient $n - 2$ triangles, dont la somme des angles est $180°$ chacun.` : r`L'angle extérieur vaut $180 - ${a}$ degrés. Sur un tour complet, ces angles ont pour somme $360°$.`, solution: ex });
};
const cylindreCoupe = () => {
const [d, l, R] = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15], [8, 15, 17], [15, 8, 17]]), h = rnd(6, 24), aire = rnd(0, 1), k = 62 / R, O = [90, 82], M = [90 - l * k, 82 + d * k], N = [90 + l * k, 82 + d * k];
return exo({
title: 'Section d\'un cylindre parallèle à son axe', skill: 'Se ramener à une figure plane', statement: `On coupe un cylindre de rayon $${R}$ cm et de hauteur $${h}$ cm par un plan parallèle à son axe, à $${d}$ cm de l'axe. La section est un rectangle. La figure montre le cylindre **vu de dessus** : $[MN]$ est un côté de la section.${svg(180, 164, `Cercle de centre O et de rayon ${R} cm. La corde MN est à ${d} cm du centre O. H est le milieu de MN, et OH est perpendiculaire à MN.`, `<circle cx="90" cy="82" r="62" fill="${C.b}" fill-opacity="0.1" stroke="${C.t}" stroke-width="2"/>` + ln(...M, ...N, C.r, 2.6) + ln(...O, 90, 82 + d * k, C.t, 1.6, '4 3') + ln(...O, ...N, C.b, 1.6) + droit([90, 82 + d * k], O, N, 7) + `<circle cx="90" cy="82" r="3" fill="${C.t}"/>` + tx(82, 78, 'O') + tx(M[0] - 9, M[1] + 9, 'M') + tx(N[0] + 9, N[1] + 9, 'N') + tx(90, 82 + d * k + 16, 'H'))}**${aire ? 'Quelle est l\'aire de la section, en cm² ?' : 'Quelle est la longueur $MN$, en centimètres ?'}**`,
answer: String(aire ? 2 * l * h : 2 * l), placeholder: aire ? 'En cm²' : 'En cm', hint1: r`Dans le triangle $OHN$, que représentent $OH$ et $ON$ ?`, hint2: r`Le triangle $OHN$ est rectangle en $H$ : calculez $HN$, puis doublez.`,
solution: r`$OH = ${d}$ cm est la distance de l'axe au plan, et $ON = ${R}$ cm est un rayon. Le triangle $OHN$ est rectangle en $H$ : $HN^2 = ${R}^2 - ${d}^2 = ${l * l}$, donc $HN = ${l}$ cm.

$H$ est le milieu de $[MN]$ : $MN = 2 \times ${l} = ${2 * l}$ cm.${aire ? r`

L'autre dimension du rectangle est la hauteur du cylindre : l'aire est $${2 * l} \times ${h} = ${2 * l * h}$ cm².` : ''}`
});
};
const diagonales = () => {
const n = rnd(6, 16), D = n * (n - 3) / 2, inv = rnd(0, 1);
return exo({
title: 'Compter les diagonales d\'un polygone', skill: 'Dénombrer sans compter deux fois', statement: inv ? r`Un polygone convexe a exactement $${D}$ diagonales.

**Combien a-t-il de côtés ?**` : r`**Combien de diagonales possède un polygone convexe à $${n}$ côtés ?**`, answer: String(inv ? n : D), placeholder: 'Un entier', hint1: r`Combien de diagonales partent d'un même sommet, dans un polygone à ${inv ? '$n$' : `$${n}$`} côtés ?`, hint2: 'D\'un sommet, on ne trace de diagonale ni vers lui-même ni vers ses deux voisins. Chaque diagonale a deux extrémités : elle est comptée deux fois.',
solution: inv ? r`Avec $n$ côtés, il part $n - 3$ diagonales de chaque sommet, et chacune est comptée deux fois : il y en a $\dfrac{n(n - 3)}{2}$.

On cherche $n(n - 3) = ${2 * D}$. Deux nombres entiers dont l'écart est $3$ et le produit $${2 * D}$ : $${n} \times ${n - 3} = ${2 * D}$. Le polygone a $${n}$ côtés.` : r`De chaque sommet partent $${n} - 3 = ${n - 3}$ diagonales. Pour les $${n}$ sommets, cela fait $${n} \times ${n - 3} = ${n * (n - 3)}$ extrémités.

Chaque diagonale a deux extrémités : il y en a $${n * (n - 3)} \div 2 = ${D}$.`
});
};
const solideTronque = () => {
const [nom, S, A, F, d] = pick([['un cube', 8, 12, 6, 3], ['un tétraèdre', 4, 6, 4, 3], ['un prisme droit à base triangulaire', 6, 9, 5, 3], ['un prisme droit à base hexagonale', 12, 18, 8, 3], ['un prisme droit à base pentagonale', 10, 15, 7, 3]]), k = rnd(1, S), m = rnd(0, 2), v = [S + 2 * k, A + 3 * k, F + k][m];
return exo({
title: 'Couper les coins d\'un solide', skill: 'Dénombrer les éléments d\'un solide', statement: r`On part d'${nom}. On coupe $${k}$ de ses sommets : chaque coupe est petite et enlève un seul coin. Les coupes ne se touchent pas.

**Combien ${['de sommets', 'd\'arêtes', 'de faces'][m]} le nouveau solide possède-t-il ?**`, answer: String(v), placeholder: 'Un entier', hint1: `Que se passe-t-il quand on coupe un seul coin, où se rejoignent ${d} arêtes ?`, hint2: 'Une coupe crée une petite face triangulaire : trois sommets et trois arêtes apparaissent, un sommet disparaît.',
solution: r`Au départ : $${S}$ sommets, $${A}$ arêtes et $${F}$ faces.

${[r`Chaque coupe enlève $1$ sommet et en crée $3$ : $${S} + ${k} \times 2 = ${v}$ sommets.`, r`Chaque coupe crée $3$ arêtes, et les anciennes arêtes sont seulement raccourcies : $${A} + ${k} \times 3 = ${v}$ arêtes.`, r`Chaque coupe crée une face triangulaire : $${F} + ${k} = ${v}$ faces.`][m]}

**Contrôle.** Pour le nouveau solide, sommets $-$ arêtes $+$ faces $= ${S + 2 * k} - ${A + 3 * k} + ${F + k} = 2$ : la relation d'Euler est vérifiée.`
});
};
const sectionPyramide = () => {
let p, q, u, c; do { p = rnd(1, 4); q = rnd(2, 6); u = rnd(2, 6); c = q * rnd(1, 5); } while (p >= q || pgcd(p, q) > 1); const H = q * u, x = p * u, s = c * p / q, v = rnd(0, 1);
return exo({
title: v ? 'À quelle hauteur a-t-on coupé la pyramide ?' : 'Volume enlevé à une pyramide', skill: 'Utiliser une réduction dans une section', statement: r`Une pyramide régulière a pour base un carré de $${c}$ cm de côté. Sa hauteur est $${H}$ cm. On la coupe par un plan parallèle à la base : la section est un carré ${v ? r`d'aire $${nb(s * s)}$ cm²` : r`de $${nb(s)}$ cm de côté`}.

**${v ? 'À quelle distance du sommet le plan passe-t-il, en centimètres ?' : 'Quel est le volume de la petite pyramide enlevée, en cm³ ?'}**${v ? '' : ' *(fraction ou valeur exacte)*'}`, answer: v ? String(x) : fracRep(s * s * x, 3), placeholder: v ? 'En cm' : 'En cm³',
hint1: 'La petite pyramide est une réduction de la grande. Quel est le rapport de réduction ?', hint2: v ? r`Le côté de la section est $\sqrt{${nb(s * s)}}$ cm. Comparez-le à $${c}$ cm.` : r`Le rapport des côtés est aussi celui des hauteurs. Puis $V = \dfrac{\text{aire de la base} \times \text{hauteur}}{3}$.`,
solution: r`${v ? r`La section a pour côté $\sqrt{${nb(s * s)}} = ${nb(s)}$ cm. ` : ''}Le rapport de réduction est $${s === p ? fracTex(p, q) : frac(nb(s), c) + ' = ' + fracTex(p, q)}$. La petite pyramide a donc pour hauteur $${fracTex(p, q)} \times ${H} = ${x}$ cm.

${v ? r`Le plan passe à $${x}$ cm du sommet.

**Attention.** Le rapport des aires est $${fracTex(p * p, q * q)}$ : c'est le carré du rapport des longueurs.` : r`Son volume est $${frac(r`${nb(s * s)} \times ${x}`, 3)} = ${s * s * x % 3 ? frac(s * s * x, 3) : nb(s * s * x / 3)}$ cm³.`}`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_crpe-10'(tier) {
return tire(tier, {
1: [chasles, translations, quatriemeAngle], 2: [chasles, translations, polygoneRegulier, () => prevoir(ELEVE_10)],
3: [cylindreCoupe, () => analyser(ELEVE_10), () => juger(AFFIRM_10, 3), () => ordonner(pick(PREUVES_10))], 4: [diagonales, solideTronque, sectionPyramide, () => juger(AFFIRM_10, 4), () => ordonner(pick(PREUVES_10))]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["crpe-10"] = "322ec9";
