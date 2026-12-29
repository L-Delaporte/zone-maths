// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsCapes.js, js/complementsCapesB.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
gen_capes_14(t) {
if (this._cp_static()) return null;
const C = 'capes-14';
const list = (a) => a.join(' ; ');
if (t === 1) {
const br14 = this.randInt(0, 2);
if (br14 === 2) {
const n = this.randInt(4, 6), M = this.randInt(8, 15);
let xs, x;
do { xs = Array.from({ length: n - 1 }, () => this.randInt(4, 20)); x = n * M - xs.reduce((s, v) => s + v, 0); } while (x < 0 || x > 20);
const S = xs.reduce((s, v) => s + v, 0);
return this.makeExact(C, 1, 'Valeur manquante pour une moyenne donnée',
'Utiliser la définition de la moyenne pour retrouver une valeur',
`Un élève a obtenu les notes $${list(xs)}$ et il lui reste un devoir. Quelle note doit-il obtenir à ce dernier devoir pour que la moyenne (non pondérée) de ses $${n}$ notes soit exactement $${M}$ ?`,
String(x),
'Traduis la moyenne en somme : une moyenne de $n$ notes égale à $M$ signifie que leur somme vaut $n \\times M$.',
`La somme des $${n}$ notes doit valoir $${n} \\times ${M} = ${n * M}$ ; calcule la somme des notes déjà obtenues.`,
`La somme des $${n}$ notes doit valoir $${n} \\times ${M} = ${n * M}$. Les notes déjà obtenues totalisent $${xs.join(' + ')} = ${S}$, donc la note manquante vaut $${n * M} - ${S} = ${x}$.`,
{ instruction: 'Saisir un nombre entier.' });
}
if (br14 === 1) {
const k = this.randInt(3, 4);
const xs = []; while (xs.length < k) { const v = this.randInt(1, 20); if (!xs.includes(v)) xs.push(v); }
xs.sort((a, b) => a - b);
const ns = xs.map(() => this.randInt(1, 9));
const N = ns.reduce((s, v) => s + v, 0); const S = xs.reduce((s, v, i) => s + v * ns[i], 0);
return this.makeExact(C, 1, 'Moyenne pondérée',
'Calculer une moyenne à partir d\'un tableau d\'effectifs',
`Dans une série statistique, les valeurs $${list(xs)}$ ont respectivement les effectifs $${list(ns)}$. Calculer la moyenne $\\bar{x}$ de la série.`,
this._cp_q(S, N),
'Multiplier chaque valeur par son effectif, additionner, puis diviser par l\'effectif total.',
`L'effectif total vaut $${N}$.`,
`$\\bar{x} = \\frac{${xs.map((x, i) => `${ns[i]} \\times ${x}`).join(' + ')}}{${N}} = \\frac{${S}}{${N}}${this.frac(S, N) === `\\frac{${S}}{${N}}` ? '' : ` = ${this.frac(S, N)}`}$.`);
}
const n = this.randChoice([6, 7, 8, 9]);
const xs = Array.from({ length: n }, () => this.randInt(1, 30));
const so = xs.slice().sort((a, b) => a - b);
const med2 = n % 2 ? 2 * so[(n - 1) / 2] : so[n / 2 - 1] + so[n / 2];
return this.makeExact(C, 1, 'Médiane d\'une série',
'Ordonner une série et déterminer sa médiane',
`Déterminer la médiane de la série : $${list(xs)}$.`,
this._cp_q(med2, 2),
'Commencer par ranger les valeurs dans l\'ordre croissant.',
`L'effectif vaut $${n}$, qui est ${n % 2 ? 'impair' : 'pair'}.`,
`Série ordonnée : $${list(so)}$. ${n % 2 ? `La médiane est la valeur de rang $${(n + 1) / 2}$, soit $${so[(n - 1) / 2]}$.` : `La médiane est la demi-somme des valeurs de rangs $${n / 2}$ et $${n / 2 + 1}$ : $\\frac{${so[n / 2 - 1]} + ${so[n / 2]}}{2} = ${this.frac(med2, 2).replace(/^(\d+)$/, '$1')}$.`}`);
}
if (t === 2) {
if (this.randInt(0, 1)) {
const n = this.randChoice([4, 5, 6]);
const xs = Array.from({ length: n }, () => this.randInt(0, 15));
const S = xs.reduce((s, v) => s + v, 0); const S2 = xs.reduce((s, v) => s + v * v, 0);
return this.makeExact(C, 2, 'Variance d\'une série',
'Calculer une variance par la formule de König-Huygens',
`Calculer la variance $V$ de la série : $${list(xs)}$.`,
this._cp_q(n * S2 - S * S, n * n),
'$V$ est la moyenne des carrés des écarts à la moyenne, ou encore la moyenne des carrés moins le carré de la moyenne.',
`La moyenne vaut $${this.frac(S, n)}$.`,
`$\\bar{x} = ${this.frac(S, n)}$ et la moyenne des carrés vaut $${this.frac(S2, n)}$, donc $V = ${this.frac(S2, n)} - \\left(${this.frac(S, n)}\\right)^2 = ${this.frac(n * S2 - S * S, n * n)}$.`);
}
const m = this.randInt(5, 20); const s = this.randInt(1, 6);
const a = this.randChoice([-3, -2, 2, 3, 4, 5]); const b = this.randNonZero(-10, 10);
return this.makeExact(C, 2, 'Transformation affine des données',
'Étudier l\'effet d\'une transformation affine sur la moyenne et l\'écart type',
`Une série a pour moyenne $${m}$ et pour écart type $${s}$. On transforme chaque valeur $x$ en $y = ${a}x ${b >= 0 ? '+' : '-'} ${Math.abs(b)}$. Donner $(\\bar{y} ; \\sigma_y)$.`,
`(${a * m + b};${Math.abs(a) * s})`,
'La moyenne est linéaire ; l\'écart type n\'est pas modifié par l\'ajout d\'une constante.',
`$\\sigma_y = |a|\\sigma_x$.`,
`$\\bar{y} = ${a} \\times ${m} ${b >= 0 ? '+' : '-'} ${Math.abs(b)} = ${a * m + b}$ et $\\sigma_y = |${a}| \\times ${s} = ${Math.abs(a) * s}$.`,
{ instruction: 'Saisir le couple (moyenne ; écart type), par exemple (12;6).' });
}
if (t === 3) {
if (this.randInt(0, 1)) {
const n1 = this.randInt(8, 25); const n2 = this.randInt(8, 25);
const m1 = this.randInt(8, 16); let m2 = this.randInt(8, 16);
if (m1 === m2) m2 = m1 + 1;
return this.makeExact(C, 3, 'Moyenne de la réunion de deux groupes',
'Pondérer des moyennes par les effectifs',
`Un groupe de $${n1}$ élèves a obtenu une moyenne de $${m1}$, un autre groupe de $${n2}$ élèves une moyenne de $${m2}$. Calculer la moyenne de l'ensemble des élèves.`,
this._cp_q(n1 * m1 + n2 * m2, n1 + n2),
'La moyenne des moyennes ne convient pas : il faut pondérer par les effectifs.',
`La somme des notes du premier groupe vaut $${n1} \\times ${m1}$.`,
`$\\bar{x} = \\frac{${n1} \\times ${m1} + ${n2} \\times ${m2}}{${n1 + n2}} = \\frac{${n1 * m1 + n2 * m2}}{${n1 + n2}}${this.frac(n1 * m1 + n2 * m2, n1 + n2) === `\\frac{${n1 * m1 + n2 * m2}}{${n1 + n2}}` ? '' : ` = ${this.frac(n1 * m1 + n2 * m2, n1 + n2)}`}$.`);
}
const xb = this.randInt(2, 10); const yb = this.randInt(5, 30);
const vx = this.randChoice([2, 4, 5, 8, 10]); const cov = this.randNonZero(-12, 12);
const aN = cov; const aD = vx;
return this.makeExact(C, 3, 'Coefficients de la droite des moindres carrés',
'Utiliser covariance et variance',
`Pour une série à deux variables, on a $\\bar{x} = ${xb}$, $\\bar{y} = ${yb}$, $V_x = ${vx}$ et $\\mathrm{cov}(x, y) = ${cov}$. La droite d'ajustement de $y$ en $x$ par les moindres carrés a pour équation $y = ax + b$. Donner $(a ; b)$.`,
`(${this._cp_q(aN, aD)};${this._cp_q(yb * aD - aN * xb, aD)})`,
'Le coefficient directeur est $\\frac{\\mathrm{cov}(x, y)}{V_x}$ et la droite passe par le point moyen.',
`$b = \\bar{y} - a\\bar{x}$.`,
`$a = ${cov < 0 ? '-' : ''}\\frac{${Math.abs(cov)}}{${vx}}${this.frac(aN, aD) === `${cov < 0 ? '-' : ''}\\frac{${Math.abs(cov)}}{${vx}}` ? '' : ` = ${this.frac(aN, aD)}`}$ et $b = ${yb} - ${this.frac(aN, aD).startsWith('-') ? `\\left(${this.frac(aN, aD)}\\right)` : this.frac(aN, aD)} \\times ${xb} = ${this.frac(yb * aD - aN * xb, aD)}$.`,
{ instruction: 'Saisir le couple (a ; b), par exemple (3/2;-1).' });
}
if (this.randInt(0, 1)) {
const n4 = this.randChoice([4, 5]);
const xs4 = Array.from({ length: n4 }, (_, i) => i + 1);
const a4 = this.randNonZero(-3, 3); const b4 = this.randInt(-3, 6);
let ys4;
let Dy; let Nxy; let Dx;
do {
ys4 = xs4.map((x) => a4 * x + b4 + this.randInt(-2, 2));
const sx = xs4.reduce((s, v) => s + v, 0); const sy = ys4.reduce((s, v) => s + v, 0);
const sxy = xs4.reduce((s, v, i) => s + v * ys4[i], 0);
const sxx = xs4.reduce((s, v) => s + v * v, 0);
const syy = ys4.reduce((s, v) => s + v * v, 0);
Nxy = n4 * sxy - sx * sy; Dx = n4 * sxx - sx * sx; Dy = n4 * syy - sy * sy;
} while (Dy === 0 || Nxy === 0);
const nd = n4 * n4;
return this.makeExact(C, 4, 'Coefficient de détermination',
'Calculer le carré du coefficient de corrélation linéaire',
`On considère la série à deux variables : $x$ prend les valeurs $${list(xs4)}$ et $y$ les valeurs correspondantes $${list(ys4)}$. On note $r = \\frac{\\mathrm{cov}(x, y)}{\\sigma_x \\sigma_y}$ le coefficient de corrélation linéaire. Donner la valeur exacte de $r^2$.`,
this._cp_q(Nxy * Nxy, Dx * Dy),
'$r^2 = \\frac{\\mathrm{cov}(x, y)^2}{V_x V_y}$ : calcule les variances et la covariance à partir des moyennes.',
`Pour la covariance, utilise $\\mathrm{cov}(x, y) = \\overline{xy} - \\bar{x}\\,\\bar{y}$ ; on trouve $V_x = ${this.frac(Dx, nd)}$.`,
`$V_x = ${this.frac(Dx, nd)}$, $V_y = ${this.frac(Dy, nd)}$ et $\\mathrm{cov}(x, y) = ${this.frac(Nxy, nd)}$. Donc $r^2 = \\frac{\\mathrm{cov}(x, y)^2}{V_x V_y} = ${this.frac(Nxy * Nxy, Dx * Dy)}$.`,
{ instruction: 'Saisir une fraction irréductible, par exemple 25/28.' });
}
const n = this.randChoice([4, 5]);
const xs = Array.from({ length: n }, (_, i) => i + 1);
const a0 = this.randInt(1, 4); const b0 = this.randInt(-3, 6);
const ys = xs.map((x) => a0 * x + b0 + this.randInt(-2, 2));
const Sx = xs.reduce((s, v) => s + v, 0); const Sy = ys.reduce((s, v) => s + v, 0);
const Sxy = xs.reduce((s, v, i) => s + v * ys[i], 0); const Sxx = xs.reduce((s, v) => s + v * v, 0);
const aN = n * Sxy - Sx * Sy; const aD = n * Sxx - Sx * Sx;
const bN = Sy * aD - aN * Sx; const bD = n * aD;
return this.makeExact(C, 4, 'Ajustement affine par les moindres carrés',
'Déterminer la droite des moindres carrés à partir des données',
`On considère la série à deux variables : $x$ prend les valeurs $${list(xs)}$ et $y$ les valeurs correspondantes $${list(ys)}$. La droite d'ajustement de $y$ en $x$ par les moindres carrés a pour équation $y = ax + b$. Donner $(a ; b)$.`,
`(${this._cp_q(aN, aD)};${this._cp_q(bN, bD)})`,
'Calculer le point moyen, la variance de $x$ et la covariance, puis $a = \\frac{\\mathrm{cov}(x, y)}{V_x}$.',
`$\\bar{x} = ${this.frac(Sx, n)}$ et $\\bar{y} = ${this.frac(Sy, n)}$.`,
`$\\bar{x} = ${this.frac(Sx, n)}$, $\\bar{y} = ${this.frac(Sy, n)}$, $V_x = ${this.frac(aD, n * n)}$ et $\\mathrm{cov}(x, y) = ${this.frac(aN, n * n)}$. Donc $a = ${this.frac(aN, aD)}$ et $b = \\bar{y} - a\\bar{x} = ${this.frac(bN, bD)}$.`,
{ instruction: 'Saisir le couple (a ; b), par exemple (7/5;1/2).' });
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const r = String.raw;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const melange = (list) => G.shuffle(list.slice());
const nb = (x) => { const [e, d] = String(Math.abs(+x.toFixed(9))).split('.'); return `${x < 0 ? '-' : ''}${e.length > 4 ? e.replace(/\B(?=(\d{3})+$)/g, '\\,') : e}${d ? `{,}${d}` : ''}`; };
const par = (n) => (n < 0 ? `(${nb(n)})` : nb(n));
const pm = (n) => (n < 0 ? `- ${nb(-n)}` : `+ ${nb(n)}`);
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
const poly = (pts, c, w = 2.4) => `<polyline points="${pts.map(([x, y]) => `${R2(x)},${R2(y)}`).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const plan = (xmin, xmax, ymin, ymax, u, gx = 16, gy = 14) => {
const X = (x) => gx + (x - xmin) * u, Y = (y) => gy + (ymax - y) * u;
let body = '';
for (let x = xmin; x <= xmax; x++) body += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: x ? 0.4 : 1.5 });
for (let y = ymin; y <= ymax; y++) body += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: y ? 0.4 : 1.5 });
body += T(X(1), Y(0) + 13, '1', { s: 11, w: 500 }) + T(X(0) - 7, Y(1) + 4, '1', { s: 11, w: 500 });
return { X, Y, w: gx * 2 + (xmax - xmin) * u, h: gy * 2 + (ymax - ymin) * u, body };
};
const divis = (n) => Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0);
const som = (l) => l.reduce((a, b) => a + b, 0), moy = (l) => som(l) / l.length, varc = (l) => som(l.map((x) => x * x)) / l.length - moy(l) ** 2;
const plus = (l) => l.map((x, i) => (i ? (x < 0 ? ` + (${nb(x)})` : ` + ${nb(x)}`) : nb(x))).join('');
const stBoite = () => {
const a = rnd(0, 5), v = [a]; for (let i = 0; i < 4; i++) v.push(v[i] + rnd(1, 5)); const X = (x) => 20 + (x - a + 1) * 260 / (v[4] - a + 2), g = [];
for (let x = a; x <= v[4]; x++) g.push(L(X(x), 74, X(x), 80, { c: INK }) + (v[4] - a > 11 && (x - a) % 2 ? '' : T(X(x), 95, String(x))));
const [q, val, s] = pick([['l\'écart interquartile', v[3] - v[1], r`L'écart interquartile est $Q_3 - Q_1 = ${v[3]} - ${v[1]} = ${v[3] - v[1]}$ : c'est la longueur de la boîte.`], ['l\'étendue', v[4] - v[0], r`L'étendue est la différence entre la plus grande et la plus petite valeur : $${v[4]} - ${v[0]} = ${v[4] - v[0]}$.`], ['la médiane', v[2], r`La médiane est repérée par le trait à l'intérieur de la boîte : $${v[2]}$.`]]);
return exo({
title: 'Lecture d\'un diagramme en boîte', skill: 'Lire des indicateurs de position et de dispersion',
statement: r`Voici le diagramme en boîte d'une série statistique.${svg(300, 104, `Diagramme en boîte. Minimum ${v[0]}, premier quartile ${v[1]}, médiane ${v[2]}, troisième quartile ${v[3]}, maximum ${v[4]}.`, L(14, 74, 290, 74, { c: INK }) + g.join('') + L(X(v[0]), 40, X(v[1]), 40, { c: BLUE }) + L(X(v[3]), 40, X(v[4]), 40, { c: BLUE }) + poly([[X(v[1]), 24], [X(v[3]), 24], [X(v[3]), 56], [X(v[1]), 56], [X(v[1]), 24]], BLUE) + L(X(v[2]), 24, X(v[2]), 56, { c: RED }) + L(X(v[0]), 32, X(v[0]), 48, { c: BLUE }) + L(X(v[4]), 32, X(v[4]), 48, { c: BLUE }))}**Donner ${q} de cette série.**`,
answer: String(val), placeholder: 'Un entier', hint1: r`La boîte va du premier au troisième quartile.`, hint2: r`Les extrémités des segments sont le minimum et le maximum ; le trait intérieur est la médiane.`,
solution: r`On lit : minimum $${v[0]}$, $Q_1 = ${v[1]}$, médiane $${v[2]}$, $Q_3 = ${v[3]}$, maximum $${v[4]}$.

${s}`
});
};
const stBatons = () => {
const x0 = rnd(0, 4), n = Array.from({ length: 5 }, () => rnd(1, 7)), N = som(n), S = som(n.map((k, i) => k * (x0 + i))), m = S / N;
if (!Number.isInteger(m * 20) || new Set(n).size < 3) return stBatons();
const P = plan(0, 6, 0, 8, 26);
return exo({
title: 'Moyenne lue sur un diagramme en bâtons', skill: 'Pondérer les valeurs par leurs effectifs',
statement: r`Le diagramme donne l'effectif de chaque valeur d'une série.${svg(210, 262, `Diagramme en bâtons. ${n.map((k, i) => `Valeur ${x0 + i} : effectif ${k}`).join(', ')}.`, Array.from({ length: 8 }, (_, k) => L(34, 230 - 28 * k, 200, 230 - 28 * k, { c: k ? '#cbd5e1' : INK, w: 1 }) + T(20, 235 - 28 * k, String(k))).join('') + n.map((k, i) => L(56 + 32 * i, 230, 56 + 32 * i, 230 - 28 * k, { c: BLUE, w: 6 }) + T(56 + 32 * i, 249, String(x0 + i))).join(''))}**Calculer la moyenne de cette série.**`,
answer: vir(m), placeholder: 'Un nombre', hint1: r`L'effectif total est la somme des hauteurs des bâtons.`, hint2: r`$\bar x = \frac{1}{N}\sum n_ix_i$, où $n_i$ est l'effectif de la valeur $x_i$.`,
solution: r`Effectif total : $${n.join(' + ')} = ${N}$.

Somme des valeurs : $${n.map((k, i) => `${k} \\times ${x0 + i}`).join(' + ')} = ${S}$.

$\bar x = \frac{${S}}{${N}} = ${nb(m)}$. La moyenne des cinq valeurs sans les effectifs, $${x0 + 2}$, serait fausse${m === x0 + 2 ? ' en général, même si elle donne ici le même nombre' : ''}.`
});
};
const stResidu = () => {
const a = pick([-2, -1.5, -0.5, 0.5, 1.5, 2, 2.5]), b = rnd(1, 20), x = 2 * rnd(1, 8), e = rnd(-4, 4, [0]), p = a * x + b, y = p + e;
if (y < 0) return stResidu();
return exo({
title: 'Résidu d\'un ajustement', skill: 'Comparer une valeur observée et une valeur prévue',
statement: r`Une série double est ajustée par la droite d'équation $y = ${lin([[1, `${a < 0 ? '-' : ''}${nb(Math.abs(a))}x`.replace(/^(-?)1x/, '$1x')], [b, '']])}$. Un point du nuage est $M(${x} ; ${nb(y)})$.

**Calculer le résidu en ce point : valeur observée moins valeur prévue.**`,
answer: vir(e), placeholder: 'Un nombre', hint1: r`Calculer d'abord l'ordonnée du point de la droite d'abscisse $${x}$.`, hint2: r`Résidu : $e = y - (ax + b)$. Il est positif si le point est au-dessus de la droite.`,
solution: r`Valeur prévue : $${nb(a)} \times ${x} + ${b} = ${nb(p)}$.

Résidu : $${nb(y)} - ${par(p)} = ${nb(e)}$. Le point est ${e > 0 ? 'au-dessus' : 'au-dessous'} de la droite.

La méthode des moindres carrés choisit la droite pour laquelle la somme des **carrés** des résidus est minimale.`
});
};
const stKonig = () => {
const n = pick([5, 10, 20, 25, 50]), m = rnd(-6, 14, [0]), s = rnd(1, 7), S = n * (s * s + m * m);
return exo({
title: 'Somme des carrés retrouvée', skill: 'Utiliser la formule de König-Huygens',
statement: r`Une série de $${n}$ valeurs a pour moyenne $${m}$ et pour écart type $${s}$.

**Calculer la somme des carrés de ses valeurs.**`,
answer: String(S), placeholder: 'Un entier', hint1: r`L'écart type est la racine carrée de la variance.`, hint2: r`$V = \frac{1}{n}\sum x_i^2 - \bar x^2$.`,
solution: r`La variance est $V = ${s}^2 = ${s * s}$.

$V = \frac{1}{n}\sum x_i^2 - \bar x^2$, donc $\sum x_i^2 = n(V + \bar x^2) = ${n} \times (${s * s} + ${m * m}) = ${nb(S)}$.

La somme des carrés n'est pas le carré de la somme, qui vaut $(${n} \times ${par(m)})^2 = ${nb((n * m) ** 2)}$.`
});
};
const stCorrection = () => {
const n = pick([8, 10, 16, 20, 25]), m = rnd(8, 15), d = n * pick([-1, 1, -0.5, 0.5]), x = rnd(3, 18), y = x + d;
if (!Number.isInteger(d) || y < 1) return stCorrection();
return exo({
title: 'Moyenne après une correction', skill: 'Raisonner sur la somme des valeurs',
statement: r`La moyenne de $${n}$ mesures est $${m}$. On s'aperçoit qu'une mesure a été notée $${x}$ au lieu de $${y}$.

**Quelle est la moyenne corrigée ?**`,
answer: vir(m + d / n), placeholder: 'Un nombre', hint1: r`De combien la somme des mesures change-t-elle ?`, hint2: r`La somme des valeurs est $n\bar x$. Une variation de la somme est divisée par $n$ dans la moyenne.`,
solution: r`La somme des mesures était $${n} \times ${m} = ${n * m}$. La somme corrigée est $${n * m} - ${x} + ${y} = ${n * m + d}$.

La moyenne corrigée est $\frac{${n * m + d}}{${n}} = ${nb(m + d / n)}$.

La médiane, elle, ne changerait pas si les deux valeurs $${x}$ et $${y}$ étaient du même côté.`
});
};
const stEleve = () => {
const f = () => { let n, p, a, b; do { [n, p] = [rnd(2, 6) * 5, rnd(2, 6) * 5]; [a, b] = [rnd(6, 16), rnd(6, 16)]; } while (n === p || a === b || !Number.isInteger((n * a + p * b) / (n + p) * 10)); return [n, a, p, b]; }, [A, B, C] = [f(), f(), f()], e = ([, a, , b]) => (a + b) / 2, v = ([n, a, p, b]) => (n * a + p * b) / (n + p);
const t = ([n, a, p, b]) => r`une classe de $${n}$ élèves a $${a}$ de moyenne, une autre de $${p}$ élèves a $${b}$`;
return prevoir({
titre: 'moyenne de deux groupes', contexte: 'Un élève calcule la moyenne de l\'ensemble des élèves de deux classes. Voici deux de ses réponses.', copies: [A, B].map((x) => r`${t(x)} : il répond $${nb(e(x))}$`),
demande: r`Que répondrait-il si ${t(C)} ?`, answer: vir(e(C)), placeholder: 'Un nombre', indice: 'Vérifier s\'il tient compte des effectifs.',
regle: 'Il calcule la moyenne des deux moyennes, sans tenir compte des effectifs.', calcul: r`$\frac{${C[1]} + ${C[3]}}{2} = ${nb(e(C))}$.`, juste: r`$\frac{${C[0]} \times ${C[1]} + ${C[2]} \times ${C[3]}}{${C[0] + C[2]}} = ${nb(v(C))}$.`,
aide: 'Lui faire calculer la somme de toutes les notes, puis diviser par le nombre d\'élèves. Un cas extrême aide : une classe de 1 élève et une classe de 30.'
});
};
const stCritique = (juste) => {
let l; do l = Array.from({ length: 4 }, () => rnd(1, 12)); while (!Number.isInteger(moy(l)) || new Set(l).size < 3 || !Number.isInteger(varc(l) * 2) || moy(l) < 2);
const m = moy(l), S2 = som(l.map((x) => x * x)), V = varc(l), bad = juste === true ? pick([2, 3]) : rnd(1, 4);
if (bad === 1 && (som(l) % 3 || som(l) / 3 === m)) return stCritique(juste);
if (V === 1 || S2 / 4 === m * m || bad === 4 && Number.isInteger(Math.sqrt(V))) return stCritique(juste);
const m1 = bad === 1 ? som(l) / 3 : m, q = bad === 2 ? som(l) ** 2 : S2, V1 = q / 4 - (bad === 3 ? m : m1 * m1);
return critique({
titre: 'variance d\'une série', enonce: r`Calculer la moyenne, la variance et l'écart type de la série $${l.join(' ; ')}$.`,
etapes: [r`Moyenne : $\bar x = \frac{${plus(l)}}{${bad === 1 ? 3 : 4}} = ${nb(m1)}$.`, bad === 2 ? r`Moyenne des carrés : $\frac{(${plus(l)})^2}{4} = \frac{${q}}{4} = ${nb(q / 4)}$.` : r`Moyenne des carrés : $\frac{${l.map((x) => x + '^2').join(' + ')}}{4} = \frac{${q}}{4} = ${nb(q / 4)}$.`,
bad === 3 ? r`Variance : $V = ${nb(q / 4)} - ${m} = ${nb(V1)}$.` : r`Variance : $V = ${nb(q / 4)} - ${nb(m1)}^2 = ${nb(V1)}$.`, bad === 4 ? r`Écart type : $\sigma = \frac{V}{2} = ${nb(V1 / 2)}$.` : V1 < 0 ? r`Écart type : $\sigma = \sqrt{V}$, impossible à calculer ici.` : r`Écart type : $\sigma = \sqrt{V} = \sqrt{${nb(V1)}}$.`],
fausse: bad, pourquoi: [r`La série a $4$ valeurs${new Set(l).size < 4 ? ', en comptant les valeurs répétées' : ''} : il faut diviser par $4$.`, r`Il faut la somme des **carrés**, $${l.map((x) => x + '^2').join(' + ')} = ${S2}$, et non le carré de la somme.`, r`On soustrait le **carré** de la moyenne, $${m}^2 = ${m * m}$, et non la moyenne.`, r`L'écart type est la **racine carrée** de la variance.`][bad - 1],
correction: r`$\bar x = ${m}$, la moyenne des carrés est $\frac{${S2}}{4} = ${nb(S2 / 4)}$, donc $V = ${nb(S2 / 4)} - ${m * m} = ${nb(V)}$ et $\sigma = \sqrt{${nb(V)}}$.`,
indice: 'Contrôler la variance avec sa définition : la moyenne des carrés des écarts à la moyenne.', indice2: r`$V = \frac{1}{n}\sum x_i^2 - \bar x^2$ et $\sigma = \sqrt{V}$.`,
juste: juste === true ? { demande: '**Quelle est la variance de cette série ?**', answer: vir(V), placeholder: 'Un nombre' } : null
});
};
const stRectifier = () => stCritique(true);
const stReunionVar = () => {
const [n, p] = pick([[10, 10], [20, 20], [10, 30], [30, 10], [20, 30], [15, 15], [10, 40]]), a = rnd(2, 14), d = pick([2, 4, 6, 10]), b = a + d, v = rnd(1, 9), w = rnd(1, 9), N = n + p, M = (n * a + p * b) / N, V = (n * v + p * w) / N + n * p * d * d / (N * N);
if (!Number.isInteger(M) || !Number.isInteger(V * 100)) return stReunionVar();
return exo({
title: 'Variance de deux groupes réunis', skill: 'Combiner variances et moyennes',
statement: r`Un premier groupe de $${n}$ valeurs a pour moyenne $${a}$ et pour variance $${v}$. Un second groupe de $${p}$ valeurs a pour moyenne $${b}$ et pour variance $${w}$.

**Calculer la variance de l'ensemble des $${N}$ valeurs.**`,
answer: vir(V), placeholder: 'Un nombre', hint1: r`Calculer d'abord la somme des carrés dans chaque groupe.`, hint2: r`$\sum x_i^2 = n(V + \bar x^2)$ dans chaque groupe. Appliquer ensuite la formule de König-Huygens à l'ensemble.`,
solution: r`Moyenne de l'ensemble : $\frac{${n} \times ${a} + ${p} \times ${b}}{${N}} = ${M}$.

Sommes des carrés : $${n} \times (${v} + ${a}^2) = ${n * (v + a * a)}$ et $${p} \times (${w} + ${b}^2) = ${p * (w + b * b)}$.

Variance : $\frac{${n * (v + a * a) + p * (w + b * b)}}{${N}} - ${M}^2 = ${nb(+(V + M * M).toFixed(4))} - ${M * M} = ${nb(+V.toFixed(4))}$.

Elle dépasse la moyenne pondérée des deux variances, $${nb(+((n * v + p * w) / N).toFixed(4))}$ : l'écart entre les deux moyennes ajoute de la dispersion.`
});
};
const stPointMoyen = () => {
const a = rnd(-3, 4, [0]), mx = rnd(2, 8), b = rnd(-6, 12), n = 5, my = a * mx + b, known = Array.from({ length: 4 }, () => my + rnd(-4, 4)), y5 = 5 * my - som(known);
if (known.includes(y5)) return stPointMoyen();
return exo({
title: 'Valeur manquante et droite d\'ajustement', skill: 'Utiliser le point moyen',
statement: r`Pour une série double de $5$ points, la droite des moindres carrés de $y$ en $x$ a pour équation $y = ${lin([[a, 'x'], [b, '']])}$. La moyenne des $x_i$ est $${mx}$. Quatre des ordonnées sont $${known.join(' ; ')}$ ; la cinquième a été effacée.

**Quelle est l'ordonnée effacée ?**`,
answer: String(y5), placeholder: 'Un entier', hint1: r`Par quel point la droite des moindres carrés passe-t-elle toujours ?`, hint2: r`Elle passe par le point moyen $G(\bar x ; \bar y)$, ce qui donne $\bar y$.`,
solution: r`La droite des moindres carrés passe par le point moyen : $\bar y = ${a} \times ${mx}${b ? ` ${pm(b)}` : ''} = ${my}$.

La somme des cinq ordonnées est $5 \times ${par(my)} = ${5 * my}$. Les quatre ordonnées connues ont pour somme $${som(known)}$.

L'ordonnée effacée est $${5 * my} - ${par(som(known))} = ${y5}$.`
});
};
const stMinimise = () => {
let l; do l = Array.from({ length: 4 }, () => rnd(-4, 12)); while (!Number.isInteger(moy(l)) || new Set(l).size < 3);
const m = moy(l), S = som(l.map((x) => (x - m) ** 2));
return exo({
title: 'Minimum d\'une somme de carrés', skill: 'Caractériser la moyenne par un minimum',
statement: r`Pour un réel $t$, on pose $f(t) = ${l.map((x) => (x ? `(${lin([[1, 't'], [-x, '']])})^2` : 't^2')).join(' + ')}$.

**Quelle est la valeur minimale de $f$ sur $\mathbb{R}$ ?**`,
answer: String(S), placeholder: 'Un entier', hint1: r`$f(t)$ est la somme des carrés des écarts entre $t$ et quatre valeurs. Lesquelles ?`, hint2: r`$\sum (x_i - t)^2 = \sum (x_i - \bar x)^2 + n(\bar x - t)^2$ : le minimum est atteint en $t = \bar x$.`,
solution: r`$f(t) = \sum (x_i - t)^2$ avec la série $${l.join(' ; ')}$, de moyenne $\bar x = ${m}$.

$f(t) = \sum (x_i - \bar x)^2 + 4(\bar x - t)^2$ : le minimum est atteint pour $t = ${m}$ seulement.

Il vaut $${l.filter((x) => x !== m).map((x) => (x < 0 || x - m < 0 ? `(${x - m})^2` : `${x - m}^2`)).join(' + ')} = ${S}$, soit $4$ fois la variance de la série.`
});
};
const stDeuxValeurs = () => {
const k = [rnd(1, 12), rnd(1, 12)], x = rnd(0, 12), y = x + rnd(1, 8), l = [...k, x, y], m = moy(l), V = varc(l);
if (!Number.isInteger(m) || !Number.isInteger(V * 2)) return stDeuxValeurs();
const S = x + y, Q = x * x + y * y;
return exo({
title: 'Deux valeurs retrouvées avec la variance', skill: 'Résoudre un système somme et produit',
statement: r`Une série de quatre valeurs a pour moyenne $${m}$ et pour variance $${nb(V)}$. Deux des valeurs sont $${k[0]}$ et $${k[1]}$. On note $x$ et $y$ les deux autres, avec $x < y$.

**Donner le couple $(x ; y)$.**`,
answer: rep([x, y]), placeholder: '(x ; y)', hint1: r`Traduire la moyenne et la variance par deux équations.`, hint2: r`On obtient $x + y$ et $x^2 + y^2$, puis $xy = \frac{(x + y)^2 - (x^2 + y^2)}{2}$.`,
solution: r`Moyenne : $${k[0]} + ${k[1]} + x + y = 4 \times ${m} = ${4 * m}$, donc $x + y = ${S}$.

Variance : $\sum x_i^2 = 4 \times (${nb(V)} + ${m}^2) = ${4 * (V + m * m)}$, donc $x^2 + y^2 = ${4 * (V + m * m)} - ${k[0] ** 2} - ${k[1] ** 2} = ${Q}$.

$xy = \frac{${S}^2 - ${Q}}{2} = ${x * y}$ : $x$ et $y$ sont les solutions de $${lin([[1, 't^2'], [-S, 't'], [x * y, '']])} = 0$.

Comme $x < y$, le couple est $${cpl([x, y])}$.`
});
};
const stManque = () => manque([
{ s: r`On réunit deux séries, de moyennes $\bar x$ et $\bar y$.`, c: r`La moyenne de la série réunie est $\frac{\bar x + \bar y}{2}$.`, h: ['Les deux séries ont le même effectif.', 'Les deux séries ont la même étendue.', 'Les deux séries ont la même variance.', 'Les deux séries n\'ont aucune valeur commune.'],
f: [
r`L'étendue ne dit pas combien il y a de valeurs : la série la plus nombreuse pèse davantage dans la moyenne réunie.`,
r`La variance mesure la dispersion, pas le poids de chaque série. Testez avec $0 ; 2$ et $10 ; 12 ; 10 ; 12$, de même variance.`,
r`Des valeurs toutes différentes n'équilibrent pas les séries : testez $1$ et $4 ; 5 ; 6$, dont la moyenne réunie est $4$.`
], p: r`La moyenne réunie est $\frac{n\bar x + p\bar y}{n + p}$. Elle est égale à la demi-somme si $n = p$, ou si les deux moyennes sont égales.` },
{ s: r`$(x_i ; y_i)$ est une série double de $n$ points, avec $n \ge 2$.`, c: r`La droite des moindres carrés de $y$ en $x$ existe et a pour pente $a = \frac{\mathrm{cov}(x, y)}{V(x)}$.`, h: [r`Les $x_i$ ne sont pas tous égaux.`, r`Les $y_i$ ne sont pas tous égaux.`, r`Les $x_i$ sont tous positifs.`, r`Les points sont presque alignés.`],
f: [
r`Si les $y_i$ sont tous égaux, la droite existe quand même : elle est horizontale. Par quel nombre divise-t-on dans la formule ?`,
r`Des $x_i$ positifs peuvent être tous égaux : les points sont alors sur une droite verticale.`,
r`L'alignement rend l'ajustement bon, mais la formule a un sens sans cela. Et des points alignés verticalement posent problème.`
], p: r`Il faut $V(x) \neq 0$ pour diviser. Si les $y_i$ sont tous égaux, la droite existe et elle est horizontale. Le calcul est possible même si les points ne sont pas alignés, mais l'ajustement est alors mauvais.` },
{ s: r`On remplace la plus grande valeur d'une série de $n$ valeurs distinctes par une valeur encore plus grande.`, c: r`La médiane ne change pas.`, h: [r`$n \ge 3$`, r`La moyenne est positive.`, r`$n \le 2$`, r`La nouvelle valeur est entière.`],
f: [
r`Le signe de la moyenne n'intervient pas dans la médiane, qui ne dépend que du rang des valeurs.`,
r`Pour $n = 1$ ou $n = 2$, la plus grande valeur sert à calculer la médiane, qui augmente donc.`,
r`Que la valeur soit entière ou non, seul compte son rang : la plus grande valeur intervient-elle dans la médiane ?`
], p: r`Pour $n \ge 3$, la plus grande valeur n'intervient pas dans la médiane. Pour $n = 1$ ou $n = 2$, elle intervient, et la médiane augmente.` },
{ s: r`$z_i = ax_i + b$ pour tout $i$.`, c: r`Les séries $(x_i)$ et $(z_i)$ ont le même écart type, non nul.`, h: [r`$|a| = 1$ et les $x_i$ ne sont pas tous égaux.`, r`$b = 0$ et les $x_i$ ne sont pas tous égaux.`, r`$a = 1$ et $b = 0$`, r`$a > 0$ et $b > 0$`],
f: [
r`$b$ n'a aucun effet sur l'écart type : avec $b = 0$ et $a = 2$, il est doublé.`,
r`Les deux séries sont alors identiques, mais leur écart type peut être nul. La condition est aussi plus forte que nécessaire.`,
r`Avec $a = 2$ et $b = 1$, l'écart type est doublé. Quel effet ont séparément $a$ et $b$ ?`
], p: r`$\sigma(z) = |a|\sigma(x)$ : la constante $b$ ne change pas la dispersion. Avec seulement $a = 1$ et $b = 0$, l'écart type peut encore être nul.` }
], 'Écrire la formule générale, puis chercher à quelle condition elle donne la conclusion.', 'Tester avec deux ou trois valeurs simples.');
const stRefuter = () => {
const F = [
{ a: 'Deux séries qui ont la même moyenne et la même étendue ont le même écart type.', o: [r`$0 ; 5 ; 5 ; 10$ et $0 ; 0 ; 10 ; 10$`, r`$0 ; 5 ; 5 ; 10$ et $10 ; 5 ; 0 ; 5$`, r`$0 ; 2 ; 4$ et $0 ; 5 ; 10$`, r`$0 ; 2 ; 8 ; 10$ et $0 ; 0 ; 10 ; 10$`.replace('0 ; 2 ; 8 ; 10$ et $0 ; 0 ; 10 ; 10', '1 ; 3 ; 5$ et $3 ; 5 ; 7')],
f: [
r`La seconde série contient les mêmes valeurs dans un autre ordre : l'écart type est le même.`,
r`Les moyennes sont $2$ et $5$, les étendues $4$ et $10$ : l'hypothèse n'est pas vérifiée.`,
r`Les moyennes sont $3$ et $5$ : l'hypothèse n'est pas vérifiée.`
], p: r`Les deux séries ont pour moyenne $5$ et pour étendue $10$. Leurs variances sont $12{,}5$ et $25$. Dans les autres propositions, les séries sont les mêmes à l'ordre près, ou bien la moyenne diffère.` },
{ a: 'La moyenne d\'une série est toujours supérieure ou égale à sa médiane.', o: [r`$0 ; 9 ; 10$`, r`$1 ; 2 ; 3$`, r`$1 ; 2 ; 12$`, r`$4 ; 4 ; 4$`],
f: [
r`La moyenne et la médiane valent $2$ toutes les deux : l'affirmation est vérifiée.`,
r`La moyenne vaut $5$ et la médiane $2$ : l'affirmation est vérifiée. Dans quel sens faut-il placer la valeur extrême ?`,
r`La moyenne et la médiane valent $4$ toutes les deux : l'affirmation est vérifiée.`
], p: r`La médiane est $9$ et la moyenne $\frac{19}{3} \approx 6{,}3$. Une valeur très petite fait baisser la moyenne, pas la médiane.` },
{ a: 'Dans toute série, au moins la moitié des valeurs sont supérieures ou égales à la moyenne.', o: [r`$1 ; 1 ; 1 ; 9$`, r`$1 ; 2 ; 3 ; 4$`, r`$0 ; 8 ; 8 ; 8$`, r`$5 ; 5 ; 5 ; 5$`],
f: [
r`La moyenne est $2{,}5$, et deux valeurs sur quatre la dépassent : l'affirmation est vérifiée.`,
r`La moyenne est $6$, et trois valeurs sur quatre la dépassent : l'affirmation est vérifiée.`,
r`Toutes les valeurs sont égales à la moyenne : l'affirmation est vérifiée.`
], p: r`La moyenne est $3$ et une seule valeur sur quatre l'atteint. La propriété est vraie pour la **médiane**.` },
{ a: 'Si la covariance de x et y est nulle, il n\'y a aucun lien entre x et y.', o: [r`Les points $(-1 ; 1)$, $(0 ; 0)$ et $(1 ; 1)$`, r`Les points $(-1 ; -1)$, $(0 ; 0)$ et $(1 ; 1)$`, r`Les points $(-1 ; 2)$, $(0 ; 0)$ et $(1 ; -2)$`, r`Les points $(0 ; 0)$, $(1 ; 1)$ et $(2 ; 4)$`],
f: [
r`Ces points sont alignés et la covariance vaut $\frac{2}{3}$ : l'hypothèse n'est pas vérifiée.`,
r`Ces points sont alignés sur une droite descendante, et la covariance est négative : l'hypothèse n'est pas vérifiée.`,
r`Ces points sont sur la parabole $y = x^2$, mais la covariance vaut $\frac{4}{3}$ : l'hypothèse n'est pas vérifiée.`
], p: r`Ces points vérifient $y = x^2$, et pourtant $\mathrm{cov}(x, y) = 0$. La covariance ne mesure qu'un lien **affine**. Pour les trois autres séries, elle n'est pas nulle.` }
];
return refuter(F, 'Calculer les indicateurs de chaque proposition : les séries sont courtes.', 'L\'exemple doit vérifier l\'hypothèse, puis contredire la conclusion.');
};
const stJuger = (n) => juger({
titre: 'Statistiques : juger des affirmations', sujet: r`$(x_i)$ et $(y_i)$ sont deux séries de même effectif $n \ge 2$, d'écarts types non nuls.`, indice: 'Tester avec deux ou trois valeurs.', indice2: r`$V(ax + b) = a^2V(x)$ ; $r = \frac{\mathrm{cov}(x, y)}{\sigma_x\sigma_y}$ est compris entre $-1$ et $1$.`
}, [
[r`La somme des écarts à la moyenne, $\sum (x_i - \bar x)$, est nulle.`, r`$\sum x_i - n\bar x = 0$.`],
[r`Ajouter $5$ à toutes les valeurs ne change pas l'écart type.`, r`Les écarts à la moyenne sont inchangés.`],
[r`Si $r = 1$, tous les points du nuage sont sur une même droite de pente positive.`, r`C'est le cas d'égalité de l'inégalité de Cauchy-Schwarz.`],
[r`La droite des moindres carrés passe par le point moyen.`, r`$b = \bar y - a\bar x$.`],
[r`Si l'on multiplie toutes les valeurs par $3$, la variance est multipliée par $9$.`, r`$V(ax) = a^2V(x)$.`],
[r`Le coefficient de corrélation ne change pas si $x$ est exprimé en centimètres au lieu de mètres.`, r`La covariance et $\sigma_x$ sont multipliés par le même nombre positif.`]
], [
[r`Si $r = 0{,}95$, alors les variations de $x$ sont la cause de celles de $y$.`, r`Une corrélation ne prouve pas une causalité : un troisième facteur peut agir sur les deux.`],
[r`Si $r = 0{,}1$, il n'existe aucun lien entre $x$ et $y$.`, r`Il n'y a pas de lien **affine** marqué. Un autre lien est possible, par exemple $y = x^2$ sur des valeurs symétriques.`],
[r`La variance d'une série est toujours inférieure à son étendue.`, r`Faux pour $0 ; 10$ : la variance est $25$ et l'étendue $10$.`],
[r`La moyenne d'une série est toujours une des valeurs de la série.`, r`Faux pour $0 ; 1$ : la moyenne est $0{,}5$.`],
[r`La droite de régression de $y$ en $x$ est la même que celle de $x$ en $y$.`, r`Elles minimisent des écarts différents, verticaux ou horizontaux. Elles sont confondues seulement si $|r| = 1$.`],
[r`Multiplier toutes les valeurs par $-2$ multiplie l'écart type par $-2$.`, r`$\sigma(ax) = |a|\sigma(x)$ : un écart type n'est jamais négatif.`]
], n);
const stOrdre = () => pick([
() => preuve('formule de König-Huygens', r`On veut démontrer que $\frac{1}{n}\sum (x_i - \bar x)^2 = \frac{1}{n}\sum x_i^2 - \bar x^2$.`, [
r`On développe chaque carré : $(x_i - \bar x)^2 = x_i^2 - 2\bar xx_i + \bar x^2$.`, r`On additionne ces égalités pour $i$ de $1$ à $n$ : $\sum (x_i - \bar x)^2 = \sum x_i^2 - 2\bar x\sum x_i + n\bar x^2$.`, r`On remplace $\sum x_i$ par $n\bar x$ dans cette somme : $\sum (x_i - \bar x)^2 = \sum x_i^2 - 2n\bar x^2 + n\bar x^2$.`, r`On réduit : $\sum (x_i - \bar x)^2 = \sum x_i^2 - n\bar x^2$.`, r`On divise par $n$ pour obtenir la formule.`
], r`$\bar x$ ne dépend pas de $i$ : on peut le sortir de la somme.`),
() => preuve('la moyenne minimise la somme des carrés', r`On veut démontrer que $t \mapsto \sum (x_i - t)^2$ est minimale en $t = \bar x$, et seulement là.`, [
r`On fait apparaître la moyenne : $x_i - t = (x_i - \bar x) + (\bar x - t)$.`, r`On élève au carré et on additionne : $\sum (x_i - t)^2 = \sum (x_i - \bar x)^2 + 2(\bar x - t)\sum (x_i - \bar x) + n(\bar x - t)^2$.`, r`Dans cette expression, le terme du milieu est nul, car $\sum (x_i - \bar x) = n\bar x - n\bar x = 0$.`, r`Il reste $\sum (x_i - t)^2 = \sum (x_i - \bar x)^2 + n(\bar x - t)^2$.`, r`Seul le dernier terme dépend de $t$. Il est positif, et nul si et seulement si $t = \bar x$ : le minimum est atteint en $\bar x$ uniquement.`
], 'On aurait aussi pu étudier le trinôme en $t$. Cette preuve donne en plus la valeur du minimum.'),
() => preuve('covariance bornée par les écarts types', r`On suppose $V(x) \neq 0$. On veut démontrer que $\mathrm{cov}(x, y)^2 \le V(x)V(y)$.`, [
r`Pour tout réel $t$, on considère la variance de la série $tx + y$ : $V(tx + y) = t^2V(x) + 2t\,\mathrm{cov}(x, y) + V(y)$.`, r`Une variance est positive : ce trinôme en $t$ est donc positif ou nul pour tout réel $t$.`, r`Son coefficient dominant $V(x)$ est non nul, et il ne change pas de signe : son discriminant est négatif ou nul.`, r`On écrit cette condition : $4\,\mathrm{cov}(x, y)^2 - 4V(x)V(y) \le 0$.`, r`On divise par $4$ et on obtient $\mathrm{cov}(x, y)^2 \le V(x)V(y)$.`
], r`C'est l'inégalité de Cauchy-Schwarz. Elle prouve que le coefficient de corrélation est compris entre $-1$ et $1$.`)
])();
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_capes-14'(tier) {
return tire(tier, {
1: [stBoite, stBatons, stResidu],
2: [stKonig, stCorrection, stEleve, stCritique, stRefuter],
3: [stReunionVar, stPointMoyen, stCritique, stManque, stRefuter, () => stJuger(4), stOrdre],
4: [stMinimise, stDeuxValeurs, stRectifier, () => stJuger(5), stOrdre]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["capes-14"] = "4a2ea8";
