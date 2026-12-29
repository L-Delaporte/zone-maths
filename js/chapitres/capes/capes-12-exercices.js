// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsCapes.js, js/complementsCapesB.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
_cp_cx(a, b) {
if (b === 0) return String(a);
const bs = Math.abs(b) === 1 ? 'i' : `${Math.abs(b)}i`;
if (a === 0) return (b < 0 ? '-' : '') + bs;
return `${a} ${b < 0 ? '-' : '+'} ${bs}`;
},
_cp_cxq(re, im, den) {
const imPart = (v) => { const f = this.frac(Math.abs(v), den); return f === '1' ? 'i' : `${f}i`; };
if (im === 0) return this.frac(re, den);
if (re === 0) return (im < 0 ? '-' : '') + imPart(im);
return `${this.frac(re, den)} ${im < 0 ? '-' : '+'} ${imPart(im)}`;
},
gen_capes_12(t) {
if (this._cp_static()) return null;
const C = 'capes-12';
const cx = (a, b) => this._cp_cx(a, b);
if (t === 1) {
if (this.randInt(0, 1)) {
const a = this.randNonZero(-6, 6); const b = this.randNonZero(-6, 6);
const c = this.randNonZero(-6, 6); const d = this.randNonZero(-6, 6);
const re = a * c - b * d; const im = a * d + b * c;
return this.makeExact(C, 1, 'Produit de deux nombres complexes',
'Calculer sous forme algébrique',
`On pose $z = ${cx(a, b)}$ et $w = ${cx(c, d)}$. Écrire $zw$ sous forme algébrique $x + iy$ et donner $(x ; y)$.`,
`(${re};${im})`,
'Développer le produit en utilisant $i^2 = -1$.',
`$(a + ib)(c + id) = (ac - bd) + i(ad + bc)$.`,
`$zw = (${cx(a, b)})(${cx(c, d)}) = ${this.poly([[a * c, ''], [a * d, 'i'], [b * c, 'i'], [-b * d, '']])} = ${cx(re, im)}$, car $i^2 = -1$.`,
{ instruction: 'Saisir le couple (x ; y), par exemple (3;-2).' });
}
const [p, q, r] = this.randChoice([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15], [12, 16, 20], [7, 24, 25], [20, 21, 29]]);
const sw = this.randInt(0, 1);
const a = (sw ? p : q) * this.randChoice([1, -1]); const b = (sw ? q : p) * this.randChoice([1, -1]);
return this.makeExact(C, 1, 'Module d\'un nombre complexe',
'Calculer un module',
`Calculer le module du nombre complexe $z = ${cx(a, b)}$.`,
String(r),
'Le module de $x + iy$ vaut $\\sqrt{x^2 + y^2}$.',
`Calcule $${a * a} + ${b * b}$.`,
`$|z| = \\sqrt{(${a})^2 + (${b})^2} = \\sqrt{${a * a + b * b}} = ${r}$.`);
}
if (t === 2) {
if (this.randInt(0, 1)) {
const a = this.randInt(-6, 6); const b = this.randNonZero(-6, 6);
const c = this.randNonZero(-4, 4); const d = this.randNonZero(-4, 4);
const den = c * c + d * d; const re = a * c + b * d; const im = b * c - a * d;
return this.makeExact(C, 2, 'Quotient de deux nombres complexes',
'Utiliser le conjugué du dénominateur',
`Écrire $\\frac{${cx(a, b)}}{${cx(c, d)}}$ sous forme algébrique $x + iy$ et donner $(x ; y)$.`,
`(${this._cp_q(re, den)};${this._cp_q(im, den)})`,
'Multiplier le numérateur et le dénominateur par le conjugué du dénominateur.',
`$(${cx(c, d)})(${cx(c, -d)}) = ${den}$.`,
`$\\frac{${cx(a, b)}}{${cx(c, d)}} = \\frac{(${cx(a, b)})(${cx(c, -d)})}{${den}} = ${this._cp_cxq(re, im, den)}$, donc $(x ; y) = \\left(${this.frac(re, den)} ; ${this.frac(im, den)}\\right)$.`,
{ instruction: 'Saisir le couple (x ; y), par exemple (1/5;-2/5).' });
}
const k = this.randChoice([2, 3, -2, -3, 4]);
const x = this.randInt(-5, 5); const y = this.randNonZero(-5, 5);
const R1 = (1 + k) * x; const I1 = (1 - k) * y;
return this.makeExact(C, 2, 'Équation avec conjugué',
'Identifier parties réelle et imaginaire',
`Déterminer le nombre complexe $z = x + iy$ ($x$, $y$ réels) tel que $z ${k > 0 ? '+' : '-'} ${Math.abs(k)}\\bar{z} = ${cx(R1, I1)}$. Donner $(x ; y)$.`,
`(${x};${y})`,
'Écrire $z = x + iy$ et $\\bar{z} = x - iy$, puis identifier les parties réelles et imaginaires.',
`Le membre de gauche vaut $${this.poly([[1 + k, 'x'], [1 - k, 'iy']])}$.`,
`$z ${k > 0 ? '+' : '-'} ${Math.abs(k)}\\bar{z} = ${this.poly([[1 + k, 'x'], [1 - k, 'iy']])}$. Par unicité de la forme algébrique, $${this.poly([[1 + k, 'x']])} = ${R1}$ et $${this.poly([[1 - k, 'y']])} = ${I1}$, donc $z = ${cx(x, y)}$.`,
{ instruction: 'Saisir le couple (x ; y), par exemple (2;-1).' });
}
if (t === 3) {
if (this.randInt(0, 1)) {
const al = this.randInt(-5, 5); const be = this.randInt(1, 6);
const p = -2 * al; const q = al * al + be * be;
return this.makeExact(C, 3, 'Équation du second degré à discriminant négatif',
'Résoudre dans $\\mathbb{C}$ une équation à coefficients réels',
`L'équation $${this.polyX([1, p, q], 'z')} = 0$ admet deux solutions complexes conjuguées $\\alpha + i\\beta$ et $\\alpha - i\\beta$, avec $\\beta \\gt 0$. Donner $(\\alpha ; \\beta)$.`,
`(${al};${be})`,
'Calculer le discriminant ; s\'il est négatif, les solutions sont $\\frac{-b \\pm i\\sqrt{-\\Delta}}{2a}$.',
`$\\Delta = ${p * p} - ${4 * q} = ${p * p - 4 * q}$.`,
`$\\Delta = ${p * p - 4 * q} = (${2 * be}i)^2$, donc les solutions sont $\\frac{${-p} \\pm ${2 * be}i}{2} = ${cx(al, be)}$ et $${cx(al, -be)}$.`,
{ instruction: 'Saisir le couple (alpha ; beta), par exemple (1;2).' });
}
const s = this.randChoice([1, -1]); const n = this.randInt(2, 12);
let re = 1; let im = 0;
for (let k = 0; k < n; k++) { const r2 = re - s * im; const i2 = im + s * re; re = r2; im = i2; }
const base = s === 1 ? '1 + i' : '1 - i';
return this.makeExact(C, 3, 'Puissance d\'un nombre complexe',
'Utiliser la forme exponentielle et la formule de Moivre',
`Écrire $(${base})^{${n}}$ sous forme algébrique $x + iy$ et donner $(x ; y)$.`,
`(${re};${im})`,
`Écrire $${base}$ sous forme exponentielle.`,
`$${base} = \\sqrt{2}\\,e^{${s === 1 ? '' : '-'}\\frac{i\\pi}{4}}$.`,
`$(${base})^{${n}} = (\\sqrt{2})^{${n}}e^{${s === 1 ? '' : '-'}\\frac{${n}i\\pi}{4}} = ${cx(re, im)}$, car $(\\sqrt{2})^{${n}} = 2^{${this.frac(n, 2)}}$ et $\\frac{${n}\\pi}{4}$ est un multiple de $\\frac{\\pi}{4}$ dont on connaît le cosinus et le sinus.`,
{ instruction: 'Saisir le couple (x ; y), par exemple (-4;0).' });
}
if (this.randInt(0, 1)) {
const w = [this.randInt(-4, 4), this.randInt(-4, 4)];
const z = [this.randInt(-5, 5), this.randInt(-5, 5)];
if (z[0] === w[0] && z[1] === w[1]) z[0] += 2;
const ang = this.randChoice(['\\frac{\\pi}{2}', '-\\frac{\\pi}{2}', '\\pi']);
const rot = ang === '\\pi' ? [-1, 0] : ang === '\\frac{\\pi}{2}' ? [0, 1] : [0, -1];
const dx = z[0] - w[0]; const dy = z[1] - w[1];
const ix = w[0] + rot[0] * dx - rot[1] * dy; const iy = w[1] + rot[0] * dy + rot[1] * dx;
return this.makeExact(C, 4, 'Image par une rotation',
'Utiliser l\'écriture complexe $z\' = \\omega + e^{i\\theta}(z - \\omega)$',
`Dans le plan complexe, on note $r$ la rotation de centre $\\Omega$ d'affixe $\\omega = ${cx(w[0], w[1])}$ et d'angle $${ang}$. Le point $M$ a pour affixe $${cx(z[0], z[1])}$. L'image $M'$ de $M$ par $r$ a pour affixe $x + iy$ : donner $(x ; y)$.`,
`(${ix};${iy})`,
'L\'écriture complexe de la rotation de centre $\\Omega(\\omega)$ et d\'angle $\\theta$ est $z\' = \\omega + e^{i\\theta}(z - \\omega)$.',
`$e^{i${ang}} = ${cx(rot[0], rot[1])}$ et $z - \\omega = ${cx(dx, dy)}$.`,
`$z' = ${cx(w[0], w[1])} + (${cx(rot[0], rot[1])})(${cx(dx, dy)}) = ${cx(w[0], w[1])} + (${cx(rot[0] * dx - rot[1] * dy, rot[0] * dy + rot[1] * dx)}) = ${cx(ix, iy)}$.`,
{ instruction: 'Saisir le couple (x ; y), par exemple (3;-1).' });
}
const a = [this.randInt(-3, 3), this.randInt(-3, 3)];
let b = [this.randInt(-3, 4), this.randInt(-3, 4)];
if (b[0] === a[0] && b[1] === a[1]) b = [a[0] + 2, a[1] + 1];
let c = [this.randInt(-4, 4), this.randInt(-4, 4)];
while ((c[0] === a[0] && c[1] === a[1]) || (c[0] === b[0] && c[1] === b[1])) c = [this.randInt(-4, 4), this.randInt(-4, 4)];
const u = [b[0] - a[0], b[1] - a[1]]; const v = [c[0] - a[0], c[1] - a[1]];
const den = u[0] ** 2 + u[1] ** 2;
const re = v[0] * u[0] + v[1] * u[1]; const im = v[1] * u[0] - v[0] * u[1];
return this.makeExact(C, 4, 'Quotient et configuration',
'Calculer $\\frac{c - a}{b - a}$ pour étudier un triangle',
`Les points $A$, $B$, $C$ ont pour affixes $a = ${cx(a[0], a[1])}$, $b = ${cx(b[0], b[1])}$ et $c = ${cx(c[0], c[1])}$. Écrire $\\frac{c - a}{b - a}$ sous forme algébrique $x + iy$ et donner $(x ; y)$.`,
`(${this._cp_q(re, den)};${this._cp_q(im, den)})`,
'Calculer $c - a$ et $b - a$, puis multiplier par le conjugué du dénominateur.',
`$c - a = ${cx(v[0], v[1])}$ et $b - a = ${cx(u[0], u[1])}$.`,
`${u[1] === 0 ? `$b - a = ${u[0]}$ est réel, donc $\\frac{c - a}{b - a} = ${this.frac(1, u[0])} \\times (${cx(v[0], v[1])}) = ${this._cp_cxq(re, im, den)}$.` : `$\\frac{c - a}{b - a} = \\frac{${cx(v[0], v[1])}}{${cx(u[0], u[1])}} = \\frac{(${cx(v[0], v[1])})(${cx(u[0], -u[1])})}{${den}} = ${this._cp_cxq(re, im, den)}$.`} ${im === 0 ? 'Le quotient est réel : $A$, $B$, $C$ sont alignés.' : re === 0 ? 'Le quotient est imaginaire pur : le triangle est rectangle en $A$.' : 'Son module donne $\\frac{AC}{AB}$ et son argument l\'angle $(\\overrightarrow{AB}, \\overrightarrow{AC})$.'}`,
{ instruction: 'Saisir le couple (x ; y), par exemple (1/2;-3/2).' });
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
const plan = (xmin, xmax, ymin, ymax, u, gx = 16, gy = 14) => {
const X = (x) => gx + (x - xmin) * u, Y = (y) => gy + (ymax - y) * u;
let body = '';
for (let x = xmin; x <= xmax; x++) body += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: x ? 0.4 : 1.5 });
for (let y = ymin; y <= ymax; y++) body += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: y ? 0.4 : 1.5 });
body += T(X(1), Y(0) + 13, '1', { s: 11, w: 500 }) + T(X(0) - 7, Y(1) + 4, '1', { s: 11, w: 500 });
return { X, Y, w: gx * 2 + (xmax - xmin) * u, h: gy * 2 + (ymax - ymin) * u, body };
};
const angles = (min = 25) => { let a, b; do { a = rnd(min, 110); b = rnd(min, 110); } while (180 - a - b < min || a === 90 || b === 90 || a + b === 90); return [a, b, 180 - a - b]; };
const cx = (a, b) => (b === 0 ? String(a) : `${a === 0 ? '' : a}${b < 0 ? (a === 0 ? '-' : ' - ') : a === 0 ? '' : ' + '}${Math.abs(b) === 1 ? '' : Math.abs(b)}i`);
const cxm = (u, v) => [u[0] * v[0] - u[1] * v[1], u[0] * v[1] + u[1] * v[0]];
const cxArgument = () => {
const [x, y, k, c, s] = pick([['1', r`i\sqrt{3}`, 4], [r`\sqrt{3}`, 'i', 2], ['1', 'i', 3]]).concat([0, 0]), q = rnd(1, 4), m = rnd(1, 5);
const X = x === '1' ? (m === 1 ? '1' : String(m)) : (m === 1 ? x : `${m}${x}`), Y = `${m === 1 ? '' : m}${y}`, sx = q === 1 || q === 4 ? '' : '-', sy = q < 3 ? '+' : '-', a = [k, 12 - k, k - 12, -k][q - 1];
return exo({
title: 'Argument selon le quadrant', skill: 'Choisir le bon argument',
statement: r`Soit $z = ${sx}${X} ${sy} ${Y}$. Son argument principal, dans $]-\pi ; \pi]$, s'écrit $\frac{k\pi}{12}$ avec $k$ entier.

**Que vaut $k$ ?**`,
answer: String(a), placeholder: 'Un entier', hint1: r`Placer le point d'affixe $z$ dans le plan : dans quel quart de plan se trouve-t-il ?`, hint2: r`Calculer $|z|$, puis $\cos\theta = \frac{\mathrm{Re}(z)}{|z|}$ **et** $\sin\theta = \frac{\mathrm{Im}(z)}{|z|}$.`,
solution: r`$|z| = ${k === 3 ? `${m === 1 ? '' : m}\\sqrt{2}` : 2 * m}$, donc $\cos\theta = ${sx}${k === 4 ? r`\frac{1}{2}` : k === 2 ? r`\frac{\sqrt{3}}{2}` : r`\frac{\sqrt{2}}{2}`}$ et $\sin\theta = ${sy === '-' ? '-' : ''}${k === 4 ? r`\frac{\sqrt{3}}{2}` : k === 2 ? r`\frac{1}{2}` : r`\frac{\sqrt{2}}{2}`}$.

L'angle de $]-\pi ; \pi]$ qui a ce cosinus et ce sinus est $\theta = ${fr(a, 12) === '1' ? r`\pi` : fr(a, 12).replace(/\\frac\{(\d+)\}/, (_, n) => r`\frac{${n === '1' ? '' : n}\pi}`)}$, donc $k = ${a}$.

Le quotient $\frac{\mathrm{Im}(z)}{\mathrm{Re}(z)}$ ne suffit pas : il est le même pour $z$ et pour $-z$.`
});
};
const cxFigure = () => {
let A, B, C, D; do { [A, B, C] = [0, 0, 0].map(() => [rnd(-4, 4), rnd(-3, 3)]); D = [A[0] + C[0] - B[0], A[1] + C[1] - B[1]]; } while (Math.abs((B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0])) < 4 || Math.abs(D[0]) > 9 || C.includes(0));
const P = plan(-5, 5, -4, 4, 24), N = [['A', A], ['B', B], ['C', C]];
return exo({
title: 'Quatrième sommet d\'un parallélogramme', skill: 'Traduire une égalité de vecteurs par des affixes',
statement: r`Les points $A$, $B$ et $C$ sont placés dans le plan complexe.${svg(P.w, P.h, `Plan complexe, quadrillage d'unité 1. ${N.map(([n, p]) => `${n}(${p.join(' ; ')})`).join(', ')}.`, P.body + N.map(([n, p]) => dot(P.X(p[0]), P.Y(p[1]), RED) + T(P.X(p[0]) + 9, P.Y(p[1]) - 7, n)).join(''))}**Donner l'affixe $x + iy$ du point $D$ tel que $ABCD$ soit un parallélogramme, sous la forme du couple $(x ; y)$.**`,
answer: rep(D), placeholder: '(x ; y)', hint1: 'Lire d\'abord les affixes des trois points.', hint2: r`$ABCD$ est un parallélogramme si et seulement si $\overrightarrow{AD} = \overrightarrow{BC}$, soit $d - a = c - b$. Attention à l'ordre des lettres.`,
solution: r`$a = ${cx(...A)}$, $b = ${cx(...B)}$ et $c = ${cx(...C)}$.

$\overrightarrow{AD} = \overrightarrow{BC}$ équivaut à $d - a = c - b$, donc $d = a + c - b$.

Partie réelle : $${A[0]} + ${par(C[0])} - ${par(B[0])} = ${D[0]}$. Partie imaginaire : $${A[1]} + ${par(C[1])} - ${par(B[1])} = ${D[1]}$. Le couple est $${cpl(D)}$.`
});
};
const cxPuissancesI = () => {
const n = rnd(20, 300), k = (n + 1) % 4, S = [[0, 0], [1, 0], [1, 1], [0, 1]][k];
return exo({
title: 'Somme de puissances de i', skill: 'Utiliser une période',
statement: r`On pose $S = 1 + i + i^2 + \ldots + i^{${n}} = x + iy$.

**Donner le couple $(x ; y)$.**`,
answer: rep(S), placeholder: '(x ; y)', hint1: r`Calculer la somme de quatre puissances consécutives de $i$.`, hint2: r`$1 + i + i^2 + i^3 = 0$. Combien y a-t-il de termes dans $S$ ?`,
solution: r`$1 + i + i^2 + i^3 = 1 + i - 1 - i = 0$ : quatre termes consécutifs ont une somme nulle.

$S$ a $${n + 1}$ termes, et $${n + 1} = 4 \times ${(n + 1 - k) / 4}${k ? ` + ${k}` : ''}$. ${k ? r`Il reste ${k === 1 ? 'un terme' : `${k === 2 ? 'deux' : 'trois'} termes`}, égaux à ceux du début : $S = ${['', '1', '1 + i', '1 + i - 1 = i'][k]}$.` : r`Il ne reste aucun terme : $S = 0$.`}

Le couple est $${cpl(S)}$. La formule $\frac{1 - i^{${n + 1}}}{1 - i}$ donne le même résultat.`
});
};
const cxRacine = () => {
const x = rnd(1, 6), y = rnd(-6, 6, [0]); if (x === Math.abs(y)) return cxRacine();
const [a, b] = [x * x - y * y, 2 * x * y];
return exo({
title: 'Racine carrée d\'un nombre complexe', skill: 'Résoudre z² = a + ib',
statement: r`L'équation $z^2 = ${cx(a, b)}$ a deux solutions opposées. On cherche celle dont la partie réelle est strictement positive, notée $x + iy$.

**Donner le couple $(x ; y)$.**`,
answer: rep([x, y]), placeholder: '(x ; y)', hint1: r`Écrire $(x + iy)^2 = x^2 - y^2 + 2ixy$ et utiliser aussi les modules.`, hint2: r`$x^2 + y^2 = |z^2|$ : avec $x^2 - y^2$, on obtient $x^2$ et $y^2$. Le signe de $xy$ donne le reste.`,
solution: r`On identifie : $x^2 - y^2 = ${a}$ et $2xy = ${b}$. Les modules donnent $x^2 + y^2 = \sqrt{${par(a)}^2 + ${par(b)}^2} = ${x * x + y * y}$.

Par somme et différence : $x^2 = ${x * x}$ et $y^2 = ${y * y}$. Comme $x > 0$, $x = ${x}$.

$xy$ a le signe de $${b}$, donc $y = ${y}$. Le couple est $${cpl([x, y])}$. Contrôle : $(${cx(x, y)})^2 = ${cx(a, b)}$.`
});
};
const cxDisque = () => {
const [p, q, d] = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17]]), a = p * pick([1, -1]), b = q * pick([1, -1]), R = rnd(1, d - 1), max = Math.random() < 0.5, M = max ? d + R : d - R;
return exo({
title: 'Module extrême sur un cercle', skill: 'Interpréter un module comme une distance',
statement: r`Le nombre complexe $z$ vérifie $|z ${cx(-a, -b).startsWith('-') ? cx(-a, -b).replace('-', '- ') : `+ ${cx(-a, -b)}`}| = ${R}$.

**Quelle est la ${max ? 'plus grande' : 'plus petite'} valeur possible de $|z|$ ?**`,
answer: String(M), placeholder: 'Un nombre', hint1: r`Écrire la condition sous la forme $|z - a| = ${R}$ et la traduire par une distance.`, hint2: r`$|z|$ est la distance à l'origine. Le point du cercle le plus ${max ? 'loin' : 'près'} de l'origine est sur la droite qui joint l'origine au centre.`,
solution: r`La condition s'écrit $|z - (${cx(a, b)})| = ${R}$ : le point $M$ d'affixe $z$ est sur le cercle de centre $A$ d'affixe $${cx(a, b)}$ et de rayon $${R}$.

$OA = \sqrt{${par(a)}^2 + ${par(b)}^2} = ${d}$. L'inégalité triangulaire donne $${d} - ${R} \le OM \le ${d} + ${R}$, et les deux valeurs sont atteintes sur la droite $(OA)$.

La ${max ? 'plus grande' : 'plus petite'} valeur est $${M}$.`
});
};
const cxEleve = () => {
const L = melange([[3, 4], [4, 3], [5, 12], [8, 6], [6, 8], [12, 5], [8, 15], [9, 12], [15, 8], [7, 24]]).slice(0, 3), [regle, e] = pick([[r`Il additionne la partie réelle et la partie imaginaire, comme si $\sqrt{a^2 + b^2} = a + b$.`, ([a, b]) => a + b], [r`Il calcule $a^2 + b^2$ et oublie la racine carrée : il donne le carré du module.`, ([a, b]) => a * a + b * b]]);
const z = L[2];
return prevoir({
titre: 'module', contexte: 'Voici deux calculs d\'un élève.', copies: L.slice(0, 2).map((l) => r`$|${cx(...l)}| = ${e(l)}$`), demande: r`Que trouverait-il pour $|${cx(...z)}|$ ?`, answer: String(e(z)), placeholder: 'Un entier', indice: r`Placer le point d'affixe $${cx(...L[0])}$ et mesurer sa distance à l'origine.`,
regle, calcul: r`$${e(z)}$.`, juste: r`$|${cx(...z)}| = \sqrt{${z[0]}^2 + ${z[1]}^2} = \sqrt{${z[0] ** 2 + z[1] ** 2}} = ${Math.hypot(...z)}$.`, aide: 'Lui faire tracer le triangle rectangle : le module est la longueur de l\'hypoténuse, donc il est compris entre le plus grand des deux côtés et leur somme.'
});
};
const cxCritique = (juste) => {
const a = rnd(-3, 3), b = rnd(1, 4), c = a * a + b * b, bad = juste === true ? pick([1, 2]) : rnd(1, 3), D = 4 * a * a - 4 * c;
if (!a) return cxCritique(juste);
const D1 = bad === 1 ? 4 * a * a + 4 * c : D, P = lin([[1, 'z^2'], [-2 * a, 'z'], [c, '']]);
if (bad === 1 && !Number.isInteger(Math.sqrt(D1))) return cxCritique(juste);
const den = bad === 2 ? [2 * a, b] : [a, b];
return critique({
titre: 'équation du second degré', enonce: r`Résoudre dans $\mathbb{C}$ l'équation $${P} = 0$.`,
etapes: bad === 1 ? [r`Le discriminant est $\Delta = ${par(-2 * a)}^2 + 4 \times ${c} = ${D1}$.`, r`Il est positif, donc l'équation a deux solutions réelles.`, r`Ces solutions sont $\frac{${2 * a} - ${Math.sqrt(D1)}}{2}$ et $\frac{${2 * a} + ${Math.sqrt(D1)}}{2}$.`]
: bad === 2 ? [r`Le discriminant est $\Delta = ${par(-2 * a)}^2 - 4 \times ${c} = ${D} = (${2 * b}i)^2$.`, r`Les solutions sont $${2 * a} \pm \frac{${2 * b}i}{2}$.`, r`L'équation a donc deux solutions conjuguées : $${cx(...den)}$ et $${cx(den[0], -den[1])}$.`]
: [r`Le discriminant est $\Delta = ${par(-2 * a)}^2 - 4 \times ${c} = ${D} = (${2 * b}i)^2$.`, r`Les solutions sont $\frac{${2 * a} \pm ${2 * b}i}{2}$, c'est-à-dire $${cx(a, b)}$ et $${cx(a, -b)}$.`, r`La somme de ces solutions vaut $${2 * a}$ et leur produit vaut $${a}^2 - ${b}^2 = ${a * a - b * b}$.`.replace(`$${a}^2`, `$${par(a)}^2`)],
fausse: bad,
pourquoi: [r`Le discriminant est $b^2 - 4ac$, et non $b^2 + 4ac$ : ici $\Delta = ${D}$.`, r`Il faut diviser **tout** le numérateur par $2a$ : $\frac{${2 * a} \pm ${2 * b}i}{2} = ${a} \pm ${b === 1 ? '' : b}i$.`, r`$(${cx(a, b)})(${cx(a, -b)}) = ${par(a)}^2 - ${b === 1 ? 'i^2' : `(${b}i)^2`} = ${a * a} + ${b * b} = ${c}$, qui est bien le terme constant.`][bad - 1],
correction: r`$\Delta = ${D} = (${2 * b}i)^2$. Les solutions sont $${cx(a, b)}$ et $${cx(a, -b)}$. Contrôle : leur somme vaut $${2 * a}$ et leur produit $${c}$.`,
indice: r`Contrôler avec la somme et le produit des racines.`, indice2: r`Pour $z^2 + pz + q$, la somme des racines est $-p$ et leur produit est $q$. De plus, $(x + iy)(x - iy) = x^2 + y^2$.`,
juste: juste === true ? { demande: r`**Quelle est la solution $x + iy$ de partie imaginaire strictement positive ? Donner le couple $(x ; y)$.**`, answer: rep([a, b]), placeholder: '(x ; y)' } : null
});
};
const cxRectifier = () => cxCritique(true);
const cxCentre = () => {
const u = pick([[0, 1], [0, -1], [2, 0], [1, 1], [1, -1], [3, 0], [-1, 0], [0, 2], [2, 1], [-2, 0]]), w = [rnd(-5, 5), rnd(-5, 5, [0])], uw = cxm(u, w), b = [w[0] - uw[0], w[1] - uw[1]];
if (!b[0] || !b[1]) return cxCentre();
const U = u[1] === 0 ? String(u[0]) : u[0] === 0 ? cx(...u) : `(${cx(...u)})`, r2 = u[0] ** 2 + u[1] ** 2, e = [1 - u[0], -u[1]];
return exo({
title: 'Point invariant d\'une transformation', skill: 'Reconnaître une transformation du plan',
statement: r`Une transformation associe au point d'affixe $z$ le point d'affixe $z' = ${U === '-1' ? '-' : U}z ${b[0] < 0 ? '-' : '+'} ${cx(b[0], b[1]).replace(/^-/, '')}$.

**Donner l'affixe $x + iy$ de son unique point invariant, sous la forme du couple $(x ; y)$.**`,
answer: rep(w), placeholder: '(x ; y)', hint1: r`Un point est invariant si et seulement si $z' = z$.`, hint2: r`Résoudre $(${cx(...e)})z = ${cx(...b)}$ ; diviser en multipliant par le conjugué si nécessaire.`,
solution: r`$z' = z$ équivaut à $${cx(...e) === '1' ? '' : cx(...e) === '-1' ? '-' : e[1] === 0 || e[0] === 0 ? cx(...e) : `(${cx(...e)})`}z = ${cx(...b)}$, donc $z = \frac{${cx(...b)}}{${cx(...e)}} = ${cx(...w)}$.

Le couple est $${cpl(w)}$. En notant $\omega$ cette affixe, $z' - \omega = ${U === '-1' ? '-' : U}(z - \omega)$ : la transformation est ${u[1] === 0 ? (u[0] === -1 ? 'la symétrie centrale de centre' : r`l'homothétie de rapport $${u[0]}$ et de centre`) : r2 === 1 ? r`la rotation d'angle $${u[1] > 0 ? '' : '-'}\frac{\pi}{2}$ et de centre` : 'une similitude directe de centre'} le point d'affixe $\omega$.`
});
};
const cxPolynome = () => {
const a = rnd(-3, 3, [0]), b = rnd(1, 4), t = rnd(-5, 5, [0]), s = -2 * a, p = a * a + b * b, c = [s - t, p - t * s, -t * p];
if (c.includes(0)) return cxPolynome();
return exo({
title: 'Racine réelle d\'un polynôme réel', skill: 'Utiliser une racine non réelle et son conjugué',
statement: r`Soit $P(z) = ${lin([[1, 'z^3'], [c[0], 'z^2'], [c[1], 'z'], [c[2], '']])}$. On sait que $${cx(a, b)}$ est une racine de $P$.

**Quelle est la racine réelle de $P$ ?**`,
answer: String(t), placeholder: 'Un entier', hint1: r`Les coefficients de $P$ sont réels : on connaît donc une deuxième racine.`, hint2: r`Le conjugué est aussi racine. La somme des trois racines est l'opposé du coefficient de $z^2$.`,
solution: r`Les coefficients de $P$ sont **réels**, donc $${cx(a, -b)}$ est aussi une racine de $P$.

Les deux facteurs correspondants donnent $(z - (${cx(a, b)}))(z - (${cx(a, -b)})) = ${lin([[1, 'z^2'], [s, 'z'], [p, '']])}$.

La somme des trois racines vaut $${-c[0]}$, et celle des deux racines conjuguées $${2 * a}$. La troisième racine est $${-c[0]} - ${par(2 * a)} = ${t}$.

Contrôle : le terme constant vaut $-${par(t)} \times ${p} = ${c[2]}$.`
});
};
const cxCommunes = () => {
const d = rnd(2, 6), x = rnd(2, 7), y = rnd(2, 7, [x]); if (pgcd(x, y) !== 1) return cxCommunes();
const n = d * x, m = d * y;
return exo({
title: 'Racines de l\'unité communes', skill: 'Relier racines de l\'unité et arithmétique',
statement: r`**Combien de nombres complexes $z$ vérifient à la fois $z^{${n}} = 1$ et $z^{${m}} = 1$ ?**`,
answer: String(d), placeholder: 'Un entier', hint1: r`Si $z^{${n}} = 1$ et $z^{${m}} = 1$, que vaut $z^{${n}u + ${m}v}$ pour $u, v$ entiers ?`, hint2: r`Le théorème de Bézout donne $u$ et $v$ tels que $${n}u + ${m}v = ${n} \wedge ${m}$.`,
solution: r`Soit $d = ${n} \wedge ${m} = ${d}$. Le théorème de Bézout donne $u, v \in \mathbb{Z}$ tels que $${n}u + ${m}v = ${d}$.

Si $z^{${n}} = z^{${m}} = 1$, alors $z^{${d}} = (z^{${n}})^u(z^{${m}})^v = 1$.

Réciproquement, si $z^{${d}} = 1$, alors $z^{${n}} = z^{${m}} = 1$, car $${d}$ divise $${n}$ et $${m}$.

Les solutions communes sont donc les solutions de $z^{${d}} = 1$, et cette équation a $${d}$ solutions.`
});
};
const cxConjPuissance = () => {
const n = rnd(2, 12), z = Math.random() < 0.5;
return exo({
title: 'Équation avec un conjugué', skill: 'Séparer module et argument',
statement: r`**Combien l'équation $z^{${n}} = \bar z$ a-t-elle de solutions dans $\mathbb{C}${z ? '$ ?**' : r`^*$ ?**`}`,
answer: String(n + 1 + (z ? 1 : 0)), placeholder: 'Un entier', hint1: 'Prendre d\'abord le module des deux membres.', hint2: r`$|z|^{${n}} = |z|$ donne $|z| = 0$ ou $|z| = 1$. Si $|z| = 1$, alors $\bar z = \frac{1}{z}$.`,
solution: r`En prenant les modules, $|z|^{${n}} = |z|$, donc $|z| = 0$ ou $|z| = 1$.

• Si $|z| = 1$, alors $\bar z = \frac{1}{z}$, et l'équation équivaut à $z^{${n + 1}} = 1$ : ce sont les $${n + 1}$ racines $${n + 1}$-ièmes de l'unité, toutes de module $1$.

• $z = 0$ est ${z ? 'aussi solution' : r`exclu, car on cherche les solutions dans $\mathbb{C}^*$`}.

L'équation a donc $${n + 1 + (z ? 1 : 0)}$ solutions. Le degré seul ne permet pas de conclure : l'équation n'est pas polynomiale.`
});
};
const cxManque = () => manque([
{ s: r`$P$ est un polynôme de degré supérieur ou égal à $1$, et $\alpha \in \mathbb{C}$ est une racine de $P$.`, c: r`$\bar\alpha$ est aussi une racine de $P$.`, h: [r`Les coefficients de $P$ sont réels.`, r`$P$ est de degré $2$.`, r`$\alpha$ n'est pas réel.`, r`$|\alpha| = 1$`],
f: [
r`$z^2 - iz$ est de degré $2$ et a pour racine $i$, mais pas $-i$.`,
r`$z^2 - iz$ a pour racine $i$, qui n'est pas réel, mais $-i$ n'est pas racine : cette condition ne suffit pas.`,
r`$z^2 - iz$ a pour racine $i$, de module $1$, mais $-i$ n'est pas racine.`
], p: r`On conjugue $P(\alpha) = 0$ : les coefficients doivent être égaux à leurs conjugués. $z^2 - iz$ est de degré $2$ et a pour racine $i$, de module $1$, mais pas $-i$.` },
{ s: r`$z$ et $z'$ sont deux nombres complexes non nuls.`, c: r`$|z + z'| = |z| + |z'|$.`, h: [r`$\frac{z}{z'}$ est un réel strictement positif.`, r`$\frac{z}{z'}$ est un réel.`, r`$|z| = |z'|$`, r`$z$ et $z'$ sont conjugués.`],
f: [
r`Avec $z' = -z$, le quotient est réel, mais $|z + z'| = 0$ : les deux vecteurs sont de sens contraires.`,
r`Avec $z' = -z$, les modules sont égaux, mais $|z + z'| = 0$. Quelle position des deux vecteurs donne l'égalité ?`,
r`$i$ et $-i$ sont conjugués, et leur somme est nulle, alors que $|i| + |-i| = 2$.`
], p: r`C'est le cas d'égalité de l'inégalité triangulaire : les deux vecteurs doivent être colinéaires **et de même sens**. $z' = -z$ exclut l'hypothèse « réel » et l'hypothèse sur les modules ; $i$ et $-i$ excluent la conjugaison.` },
{ s: r`$z$ est un nombre complexe non nul.`, c: r`$\bar z = \frac{1}{z}$.`, h: [r`$|z| = 1$`, r`$z$ est réel.`, r`$z$ est imaginaire pur.`, r`$\mathrm{Re}(z) = 1$`],
f: [
r`$2$ est réel, mais son conjugué est $2$ et son inverse est $\frac{1}{2}$.`,
r`$2i$ est imaginaire pur, mais son conjugué est $-2i$ et son inverse est $-\frac{i}{2}$.`,
r`Pour $z = 1 + i$, le conjugué est $1 - i$ et l'inverse est $\frac{1 - i}{2}$.`
], p: r`$z\bar z = |z|^2$, donc l'égalité équivaut à $|z| = 1$. Le réel $2$, l'imaginaire $2i$ et $1 + i$ réfutent les trois autres propositions.` },
{ s: r`$A$, $B$ et $C$ sont trois points distincts d'affixes $a$, $b$ et $c$, et $AB = AC$.`, c: r`$\frac{c - a}{b - a} = i$ ou $\frac{c - a}{b - a} = -i$.`, h: [r`$ABC$ est rectangle en $A$.`, r`$ABC$ est rectangle.`.replace('rectangle.', 'équilatéral.'), r`$a = 0$`, r`$A$ est le milieu de $[BC]$.`],
f: [
r`Dans un triangle équilatéral, le quotient a bien pour module $1$, mais son argument est $\pm\frac{\pi}{3}$.`,
r`Placer $A$ à l'origine ne change pas l'angle en $A$ : le quotient peut avoir n'importe quel argument.`,
r`Dans ce cas, $c - a = -(b - a)$ : que vaut alors le quotient ?`
], p: r`$AB = AC$ donne un quotient de module $1$. Son argument est l'angle $(\overrightarrow{AB}, \overrightarrow{AC})$, qui doit valoir $\pm\frac{\pi}{2}$.` }
], 'Traduire géométriquement : modules et distances, arguments et angles.', r`Tester les propositions avec $i$, $-i$, $1 + i$ et $2$.`);
const cxRefuter = () => refuter([
{ a: 'Deux nombres complexes de même module sont égaux ou opposés.', o: [r`$3 + 4i$ et $5i$`, r`$3 + 4i$ et $-3 - 4i$`, r`$3 + 4i$ et $3 + 5i$`, r`$2i$ et $-2i$`],
f: [
r`Ces deux nombres sont opposés : cet exemple vérifie l'affirmation.`,
r`Les modules sont $5$ et $\sqrt{34}$ : l'hypothèse n'est pas vérifiée.`,
r`$2i$ et $-2i$ sont conjugués, mais aussi opposés : cet exemple vérifie l'affirmation.`
], p: r`$|3 + 4i| = 5 = |5i|$, et ces nombres ne sont ni égaux ni opposés. Pour $3 + 5i$, le module est $\sqrt{34}$ : l'hypothèse n'est pas vérifiée.` },
{ a: 'Pour tout nombre complexe z, |z|² = z².', o: [r`$z = i$`, r`$z = 3$`, r`$z = -2$`, r`$z = 0$`],
f: [
r`Pour $z = 3$, les deux nombres valent $9$ : l'égalité est vraie pour les réels.`,
r`Pour $z = -2$, les deux nombres valent $4$ : l'égalité est vraie pour les réels, même négatifs.`,
r`Pour $z = 0$, les deux nombres sont nuls : l'égalité est vraie.`
], p: r`$|i|^2 = 1$ et $i^2 = -1$. L'égalité $|z|^2 = z^2$ est vraie pour les réels. La formule juste est $|z|^2 = z\bar z$.` },
{ a: 'La somme de deux nombres complexes non réels est un nombre non réel.', o: [r`$2 + i$ et $5 - i$`, r`$2 + i$ et $5 + i$`, r`$i$ et $3i$`, r`$4$ et $-1$`],
f: [
r`La somme est $7 + 2i$, qui n'est pas réelle : cet exemple vérifie l'affirmation.`,
r`La somme est $4i$, qui n'est pas réelle : cet exemple vérifie l'affirmation.`,
r`La somme est réelle, mais $4$ et $-1$ sont eux-mêmes réels : l'hypothèse n'est pas vérifiée.`
], p: r`$(2 + i) + (5 - i) = 7$ est réel. $4$ et $-1$ ont une somme réelle, mais ils sont réels : l'hypothèse n'est pas vérifiée.` },
{ a: 'Si z³ = 1, alors z = 1.', o: [r`$z = -\frac{1}{2} + i\frac{\sqrt{3}}{2}$`, r`$z = 1$`, r`$z = -1$`, r`$z = i$`],
f: [
r`Ce nombre vérifie l'hypothèse et la conclusion : il ne contredit rien.`,
r`$(-1)^3 = -1$, pas $1$ : l'hypothèse n'est pas vérifiée.`,
r`$i^3 = -i$, pas $1$ : l'hypothèse n'est pas vérifiée.`
], p: r`Ce nombre est $e^{2i\pi/3}$, et son cube vaut $1$. $(-1)^3 = -1$ et $i^3 = -i$ : l'hypothèse n'est pas vérifiée. L'affirmation est vraie dans $\mathbb{R}$.` }
], 'Vérifier d\'abord l\'hypothèse, puis la conclusion.', r`Rappel : $|a + ib| = \sqrt{a^2 + b^2}$.`);
const cxJuger = (n) => juger({
titre: 'Nombres complexes : juger des affirmations', sujet: r`$z$ et $z'$ sont deux nombres complexes non nuls.`, indice: r`Tester avec $z = i$ et $z' = 1$, puis chercher une démonstration.`, indice2: r`Règles utiles : $|zz'| = |z||z'|$, $\arg(zz') = \arg z + \arg z'$ modulo $2\pi$, $z\bar z = |z|^2$.`
}, [
[r`$z + \bar z$ est un réel.`, r`$z + \bar z = 2\mathrm{Re}(z)$.`],
[r`$|z - z'|$ est la distance entre les points d'affixes $z$ et $z'$.`, r`$z - z'$ est l'affixe du vecteur qui joint ces deux points.`],
[r`$z\bar z' + \bar zz'$ est un réel.`, r`Les deux termes sont conjugués l'un de l'autre.`],
[r`$z$ est imaginaire pur si et seulement si $\bar z = -z$.`, r`$\bar z = -z$ équivaut à $z + \bar z = 0$, soit $\mathrm{Re}(z) = 0$.`],
[r`Si $|z| = 1$, alors $\left|z^5\right| = 1$.`, r`Le module d'un produit est le produit des modules.`],
[r`La somme des racines cinquièmes de l'unité est nulle.`, r`C'est une somme géométrique : $\frac{1 - \omega^5}{1 - \omega} = 0$ avec $\omega = e^{2i\pi/5}$.`]
], [
[r`$|z + z'| = |z| + |z'|$.`, r`Faux avec $z = 1$ et $z' = i$ : $\sqrt{2} \neq 2$. On a seulement $|z + z'| \le |z| + |z'|$.`],
[r`$\mathrm{Re}(zz') = \mathrm{Re}(z)\,\mathrm{Re}(z')$.`, r`Faux avec $z = z' = i$ : $\mathrm{Re}(-1) = -1$ et le produit des parties réelles est nul.`],
[r`Si $z^2$ est un réel, alors $z$ est un réel.`, r`Faux avec $z = i$.`],
[r`$z^2 + z'^2 = 0$ est impossible, car un carré est positif.`, r`Un carré de nombre complexe n'a pas de signe : $1^2 + i^2 = 0$.`.replace('$1^2 + i^2 = 0$', '$z = 1$ et $z\' = i$ donnent $0$')],
[r`Si $\arg z = \frac{\pi}{3}$ modulo $2\pi$, alors $\arg(z^2) = \frac{\pi^2}{9}$ modulo $2\pi$.`, r`L'argument de $z^2$ est le **double** de celui de $z$ : $\frac{2\pi}{3}$ modulo $2\pi$.`],
[r`Si $|z| = |z'|$, alors $z^2 = z'^2$.`, r`Faux avec $z = 1$ et $z' = i$ : les carrés sont $1$ et $-1$.`]
], n);
const cxOrdre = () => pick([
() => preuve('conjugué d\'une racine', r`Soit $P = \sum_{k=0}^{n} a_kX^k$ un polynôme à coefficients réels et $\alpha \in \mathbb{C}$ une racine de $P$. On veut démontrer que $\bar\alpha$ est aussi racine de $P$.`, [
r`Par hypothèse, $\sum_{k=0}^{n} a_k\alpha^k = 0$.`, r`On conjugue cette égalité. Le conjugué d'une somme est la somme des conjugués : $\sum_{k=0}^{n} \overline{a_k\alpha^k} = 0$.`, r`Dans chaque terme de cette nouvelle somme, le conjugué d'un produit est le produit des conjugués : $\overline{a_k\alpha^k} = \overline{a_k}\,\bar\alpha^k$.`, r`Comme les coefficients sont réels, on a de plus $\overline{a_k} = a_k$, et la somme devient $\sum_{k=0}^{n} a_k\bar\alpha^k = 0$.`, r`On reconnaît $P(\bar\alpha) = 0$ : $\bar\alpha$ est racine de $P$.`
], 'L\'hypothèse « coefficients réels » sert une seule fois, à l\'avant-dernière étape. Sans elle, le résultat est faux.'),
() => preuve('racines n-ièmes de l\'unité', r`Soit $n \ge 1$. On veut démontrer que l'équation $z^n = 1$ a exactement $n$ solutions, les nombres $e^{2ik\pi/n}$ pour $0 \le k \le n - 1$.`, [
r`Soit $z$ une solution. Alors $|z|^n = 1$, donc $|z| = 1$.`, r`On peut donc écrire $z = e^{i\theta}$ avec $\theta \in [0 ; 2\pi[$.`, r`Avec cette écriture, $z^n = 1$ équivaut à $e^{in\theta} = 1$, c'est-à-dire à $n\theta = 2k\pi$ avec $k \in \mathbb{Z}$.`, r`On obtient $\theta = \frac{2k\pi}{n}$. La condition $0 \le \theta < 2\pi$ impose alors $0 \le k \le n - 1$.`, r`Ces $n$ valeurs de $\theta$ sont distinctes dans $[0 ; 2\pi[$ : elles donnent $n$ nombres $z$ distincts.`
], r`Le module est traité d'abord, l'argument ensuite. Le choix de l'intervalle $[0 ; 2\pi[$ assure que l'on compte chaque solution une seule fois.`),
() => preuve('inégalité triangulaire', r`Soit $z$ et $z'$ deux nombres complexes. On veut démontrer que $|z + z'| \le |z| + |z'|$.`, [
r`On part du carré du module : $|z + z'|^2 = (z + z')(\bar z + \bar z')$.`, r`On développe : $|z + z'|^2 = |z|^2 + |z'|^2 + z\bar z' + \bar zz'$.`, r`Les deux derniers termes sont conjugués : leur somme vaut $2\mathrm{Re}(z\bar z')$.`, r`Or cette partie réelle est majorée par le module : $\mathrm{Re}(z\bar z') \le |z\bar z'| = |z||z'|$.`, r`On obtient $|z + z'|^2 \le |z|^2 + |z'|^2 + 2|z||z'| = (|z| + |z'|)^2$.`, r`Ces deux nombres sont des carrés de réels positifs : on conclut $|z + z'| \le |z| + |z'|$.`
], 'On travaille avec les carrés, car le carré du module s\'écrit avec le conjugué.'),
() => preuve('somme des racines n-ièmes', r`Soit $n \ge 2$ et $\omega = e^{2i\pi/n}$. On veut démontrer que la somme $S = 1 + \omega + \ldots + \omega^{n-1}$ est nulle.`, [
r`On multiplie par $\omega$ : $\omega S = \omega + \omega^2 + \ldots + \omega^{n-1} + \omega^n$.`, r`Dans cette dernière somme, $\omega^n = e^{2i\pi} = 1$ : on retrouve les mêmes termes que dans $S$, donc $\omega S = S$.`, r`On en déduit $(\omega - 1)S = 0$.`, r`Or $\omega \neq 1$, car $n \ge 2$ et $0 < \frac{2\pi}{n} < 2\pi$.`, r`Un produit de nombres complexes est nul si et seulement si un facteur est nul : le premier facteur ne l'est pas, donc $S = 0$.`
], r`Pour $n = 1$, on a $\omega = 1$ et la somme vaut $1$ : l'hypothèse $n \ge 2$ est nécessaire.`)
])();
const plus = (l) => l.map((x, i) => (i ? (x < 0 ? ` + (${nb(x)})` : ` + ${nb(x)}`) : nb(x))).join('');
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_capes-12'(tier) {
return tire(tier, {
1: [cxArgument, cxFigure, cxPuissancesI],
2: [cxRacine, cxDisque, cxEleve, cxCritique, cxRefuter],
3: [cxCentre, cxPolynome, cxCritique, cxManque, cxRefuter, () => cxJuger(4), cxOrdre],
4: [cxCommunes, cxConjPuissance, cxRectifier, () => cxJuger(5), cxOrdre]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["capes-12"] = "4a2ea8";
