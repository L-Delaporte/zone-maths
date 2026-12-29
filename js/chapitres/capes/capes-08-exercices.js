// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsCapes.js, js/complementsCapesB.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
_cp_vec(v) {
return `(${v.join(' ; ')})`;
},
gen_capes_08(t) {
if (this._cp_static()) return null;
const C = 'capes-08';
if (t === 1 && this.randInt(0, 1)) {
const a1 = this.randNonZero(-5, 5);
const b1 = this.randInt(-4, 4);
const ex = `e^{${a1 === 1 ? '' : a1 === -1 ? '-' : a1}x}`;
const fac = b1 === 0 ? 'x' : `(${this.poly([[1, 'x'], [b1, '']])})`;
const d1 = this.poly([[a1, 'x'], [a1 * b1 + 1, '']]);
const d2 = this.poly([[a1 * a1, 'x'], [a1 * a1 * b1 + 2 * a1, '']]);
return this.makeExact(C, 1, 'Point d\'inflexion d\'un produit par une exponentielle',
'Étudier la convexité à l\'aide de la dérivée seconde',
`Soit $f(x) = ${fac}${ex}$ sur $\\mathbb{R}$. La fonction $f$ est concave sur $]-\\infty ; x_0]$ et convexe sur $[x_0 ; +\\infty[$. Que vaut $x_0$ ?`,
this._cp_q(-(a1 * b1 + 2), a1),
'$f$ est convexe là où $f\'\' \\ge 0$ ; dérive deux fois le produit.',
`$f'(x) = (${d1})${ex}$.`,
`$f'(x) = (${d1})${ex}$ et $f''(x) = (${d2})${ex}$. Comme $${ex} > 0$, $f''(x)$ a le signe de $${d2}$, qui s'annule en changeant de signe en $x_0 = ${this.frac(-(a1 * b1 + 2), a1)}$ (négatif avant, positif après) : c'est l'abscisse du point d'inflexion.`);
}
if (t === 1) {
const a = this.randNonZero(-9, 9); const b = this.randInt(-6, 6); const c = this.randInt(-5, 5);
return this.makeExact(C, 1, 'Point d\'inflexion d\'une cubique',
'Étudier la convexité à l\'aide de la dérivée seconde',
`Soit $f(x) = ${this.polyX([1, a, b, c])}$. La fonction $f$ est concave sur $]-\\infty ; x_0]$ et convexe sur $[x_0 ; +\\infty[$. Que vaut $x_0$ ?`,
this._cp_q(-a, 3),
'$f$ est convexe là où $f\'\' \\ge 0$.',
`$f''(x) = ${this.polyX([6, 2 * a])}$.`,
`$f'(x) = ${this.polyX([3, 2 * a, b])}$ et $f''(x) = ${this.polyX([6, 2 * a])}$, qui s'annule en changeant de signe en $x_0 = ${this.frac(-a, 3)}$ (négative avant, positive après) : c'est l'abscisse du point d'inflexion.`);
}
if (t === 2 && this.randInt(0, 1)) {
const al = this.randInt(1, 4);
const b2 = this.randInt(-6, 6);
const c2 = this.randInt(-5, 5);
const x0 = this.randInt(-4, 4);
const m = 2 * al * x0 + b2;
const p = c2 - al * x0 * x0;
const sq = x0 === 0 ? 'x^2' : `(x ${x0 > 0 ? '-' : '+'} ${Math.abs(x0)})^2`;
return this.makeExact(C, 2, 'Tangente minorante d\'une fonction convexe',
'Utiliser la position d\'une courbe convexe par rapport à ses tangentes',
`Soit $f(x) = ${this.polyX([al, b2, c2])}$. Cette fonction est convexe sur $\\mathbb{R}$, donc sa courbe est au-dessus de chacune de ses tangentes. Déterminer les réels $m$ et $p$ tels que $y = mx + p$ soit l'équation de la tangente au point d'abscisse $${x0}$.`,
`(${m};${p})`,
'La tangente au point d\'abscisse $a$ a pour équation $y = f\'(a)(x - a) + f(a)$.',
`Ici $f'(x) = ${this.polyX([2 * al, b2])}$.`,
`$f'(${x0}) = ${m}$ et $f(${x0}) = ${al * x0 * x0 + b2 * x0 + c2}$, d'où la tangente $y = ${m === 0 && p === 0 ? '0' : this.polyX([m, p])}$, soit $m = ${m}$ et $p = ${p}$. On contrôle la position : $f(x) - (mx + p) = ${al === 1 ? '' : al}${sq} \\ge 0$.`,
{ instruction: 'Saisir le couple (m ; p), par exemple (3;-2).' });
}
if (t === 2) {
const a = this.randNonZero(-12, 12); const c = 1; const d = this.randInt(-6, 6);
const ct = c === 1 ? '' : c;
const f = `${ct}x^4 ${a > 0 ? '+' : '-'} ${Math.abs(a) === 1 ? '' : Math.abs(a)}x^3 + bx^2${d === 0 ? '' : ` ${d > 0 ? '+' : '-'} ${Math.abs(d) === 1 ? '' : Math.abs(d)}x`}`;
return this.makeExact(C, 2, 'Convexité d\'un polynôme de degré 4',
'Traduire la convexité par le signe de $f\'\'$',
`Soit $f(x) = ${f}$ avec $b$ réel. Quelle est la plus petite valeur de $b$ pour laquelle $f$ est convexe sur $\\mathbb{R}$ ?`,
this._cp_q(3 * a * a, 8 * c),
'$f$ est convexe sur $\\mathbb{R}$ si et seulement si $f\'\' \\ge 0$ sur $\\mathbb{R}$.',
`$f''(x) = ${this.polyX([12 * c, 6 * a, 0])} + 2b$ : un trinôme positif a un discriminant négatif ou nul.`,
`$f''(x) = ${12 * c}x^2 ${6 * a > 0 ? '+' : '-'} ${Math.abs(6 * a)}x + 2b \\ge 0$ pour tout $x$ si et seulement si $\\Delta = ${36 * a * a} - ${96 * c}b \\le 0$, soit $b \\ge ${this.frac(3 * a * a, 8 * c)}$. La plus petite valeur est $${this.frac(3 * a * a, 8 * c)}$.`);
}
if (t === 3 && this.randInt(0, 1)) {
const n2 = this.randInt(2, 5);
const q2 = this.randInt(1, 6);
const S2 = n2 * q2 * q2;
const names = ['x_1', 'x_2', 'x_3', 'x_4', 'x_5'].slice(0, n2);
return this.makeExact(C, 3, 'Inégalité de Jensen pour la racine carrée',
'Appliquer l\'inégalité de Jensen à une fonction concave',
`Quel est le maximum de $${names.map((v) => `\\sqrt{${v}}`).join(' + ')}$ lorsque $${names.join(', ')}$ sont des réels strictement positifs de somme $${S2}$ ?`,
String(n2 * q2),
'La fonction racine carrée est concave sur $]0 ; +\\infty[$ : applique l\'inégalité de Jensen avec les coefficients égaux $\\frac{1}{n}$.',
'Il y a égalité lorsque tous les $x_i$ sont égaux.',
`Par concavité de la racine carrée, $\\frac{1}{${n2}}\\sum \\sqrt{x_i} \\le \\sqrt{\\frac{1}{${n2}}\\sum x_i} = \\sqrt{${q2 * q2}} = ${q2}$. La somme est donc au plus $${n2} \\times ${q2} = ${n2 * q2}$, valeur atteinte pour $x_i = ${q2 * q2}$ pour tout $i$.`,
{ instruction: 'Saisir un nombre entier.' });
}
if (t === 3) {
const n = this.randInt(2, 4); const S = this.randInt(2, 20);
return this.makeExact(C, 3, 'Inégalité arithmético-géométrique',
'Appliquer l\'inégalité de Jensen à $-\\ln$',
`Quel est le maximum du produit $${['x_1', 'x_2', 'x_3', 'x_4'].slice(0, n).join(' ')}$ lorsque $${['x_1', 'x_2', 'x_3', 'x_4'].slice(0, n).join(', ')}$ sont des réels strictement positifs de somme $${S}$ ?`,
this._cp_q(S ** n, n ** n),
'Inégalité arithmético-géométrique : $\\sqrt[n]{x_1\\cdots x_n} \\le \\frac{x_1 + \\dots + x_n}{n}$.',
'Il y a égalité lorsque tous les $x_i$ sont égaux.',
`Par concavité de $\\ln$ (Jensen), $\\frac{1}{${n}}\\sum \\ln x_i \\le \\ln\\left(${this.frac(S, n)}\\right)$, donc le produit est au plus $\\left(${this.frac(S, n)}\\right)^{${n}} = ${this.frac(S ** n, n ** n)}$, valeur atteinte pour $x_i = ${this.frac(S, n)}$.`);
}
if (this.randInt(0, 1)) {
const n4 = this.randInt(2, 3);
const co4 = Array.from({ length: n4 }, () => this.randInt(1, 6));
const S4 = this.randInt(1, 12);
const vars = ['x', 'y', 'z'].slice(0, n4);
const sum4 = co4.reduce((s, v) => s + v, 0);
return this.makeExact(C, 4, 'Minimum d\'une somme de quotients',
'Utiliser l\'inégalité de Cauchy-Schwarz et son cas d\'égalité',
`Déterminer le minimum de $${vars.map((v, i) => `\\frac{${co4[i] * co4[i]}}{${v}}`).join(' + ')}$ lorsque $${vars.join(', ')}$ sont des réels strictement positifs vérifiant $${vars.join(' + ')} = ${S4}$.`,
this._cp_q(sum4 * sum4, S4),
'Applique l\'inégalité de Cauchy-Schwarz aux vecteurs de coordonnées $\\frac{a_i}{\\sqrt{x_i}}$ et $\\sqrt{x_i}$.',
`On obtient une minoration faisant intervenir $\\left(\\sum a_i\\right)^2$ avec ici $\\sum a_i = ${sum4}$ ; le cas d'égalité donne des $x_i$ proportionnels aux $a_i$.`,
`Avec $a = ${this._cp_vec(co4)}$ : $${sum4 * sum4} = \\left(\\sum \\frac{a_i}{\\sqrt{x_i}}\\sqrt{x_i}\\right)^2 \\le \\left(\\sum \\frac{a_i^2}{x_i}\\right)\\left(\\sum x_i\\right) = ${S4}\\sum \\frac{a_i^2}{x_i}$. Donc la somme est au moins $${this.frac(sum4 * sum4, S4)}$, avec égalité pour $x_i = ${this.frac(S4, sum4) === '1' ? '' : `${this.frac(S4, sum4)}\\,`}a_i$, ces réels étant bien strictement positifs et de somme $${S4}$.`);
}
const a = this.randNonZero(-3, 3); const b = this.randNonZero(-3, 3); const c = this.randInt(-3, 3); const d = this.randNonZero(-6, 6);
const N = a * a + b * b + c * c;
return this.makeExact(C, 4, 'Minimum sous contrainte par Cauchy-Schwarz',
'Utiliser l\'inégalité de Cauchy-Schwarz et son cas d\'égalité',
`Déterminer le minimum de $x^2 + y^2 + z^2$ lorsque $(x, y, z) \\in \\mathbb{R}^3$ vérifie $${this.poly([[a, 'x'], [b, 'y'], [c, 'z']])} = ${d}$.`,
this._cp_q(d * d, N),
'Cauchy-Schwarz : $(ax + by + cz)^2 \\le (a^2 + b^2 + c^2)(x^2 + y^2 + z^2)$.',
`Ici $a^2 + b^2 + c^2 = ${N}$ ; le cas d'égalité est atteint pour $(x, y, z)$ colinéaire à $(a, b, c)$.`,
`$${d * d} = (${this.poly([[a, 'x'], [b, 'y'], [c, 'z']])})^2 \\le ${N}(x^2 + y^2 + z^2)$, donc $x^2 + y^2 + z^2 \\ge ${this.frac(d * d, N)}$, avec égalité pour $(x, y, z) = ${this.frac(d, N)}(${a}, ${b}, ${c})$ : c'est le carré de la distance de l'origine au plan.`);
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
const cvxCorde = () => {
const a = rnd(-4, 3), h = pick([2, 4, 5, 10]), k = rnd(1, h - 1), b = a + h, fa = rnd(-6, 8), d = rnd(-3, 3, [0]), fb = fa + h * d, v = fa + k * d;
return exo({
title: 'Majorer avec une corde', skill: 'Utiliser l\'inégalité de convexité',
statement: r`Une fonction $f$ est convexe sur $\mathbb{R}$, avec $f(${a}) = ${fa}$ et $f(${b}) = ${fb}$. On ne sait rien d'autre sur $f$.

**Quel est le plus petit nombre $M$ tel que l'on soit sûr que $f(${a + k}) \le M$ ?**`,
answer: String(v), placeholder: 'Un entier', hint1: r`Entre $${a}$ et $${b}$, la courbe d'une fonction convexe est au-dessous de la corde.`, hint2: r`Écrire $${a + k} = (1 - t) \times ${par(a)} + t \times ${par(b)}$ avec $t \in [0 ; 1]$.`,
solution: r`$${a + k} = (1 - t) \times ${par(a)} + t \times ${par(b)}$ avec $t = \frac{${k}}{${h}}$.

Par convexité, $f(${a + k}) \le (1 - t)f(${a}) + tf(${b}) = ${fa} + \frac{${k}}{${h}} \times (${fb} - ${par(fa)}) = ${v}$.

On ne peut pas faire mieux : la fonction affine qui passe par les deux points est convexe et vaut exactement $${v}$ en $${a + k}$.`
});
};
const cvxTangente = () => {
const a = rnd(-4, 5), fa = rnd(-6, 9), m = rnd(-5, 5, [0]), b = a + rnd(-5, 5, [0]), v = fa + m * (b - a);
return exo({
title: 'Minorer avec une tangente', skill: 'Utiliser la position de la courbe et de ses tangentes',
statement: r`Une fonction $f$ est convexe et dérivable sur $\mathbb{R}$, avec $f(${a}) = ${fa}$ et $f'(${a}) = ${m}$. On ne sait rien d'autre sur $f$.

**Quel est le plus grand nombre $m$ tel que l'on soit sûr que $f(${b}) \ge m$ ?**`,
answer: String(v), placeholder: 'Un entier', hint1: 'La courbe d\'une fonction convexe dérivable est au-dessus de toutes ses tangentes.', hint2: r`La tangente au point d'abscisse $${a}$ a pour équation $y = f(${a}) + f'(${a})(x - ${par(a)})$.`,
solution: r`La courbe est au-dessus de sa tangente au point d'abscisse $${a}$, d'équation $y = ${fa} ${pm(m)}(x - ${par(a)})$.

En $x = ${b}$ : $f(${b}) \ge ${fa} + ${par(m)} \times (${b} - ${par(a)}) = ${v}$.

On ne peut pas faire mieux : la fonction affine dont la courbe est cette tangente est convexe et vérifie les deux conditions.`
});
};
const cvxFigure = () => {
let y, seg; do { y = [rnd(-2, 3)]; const s = pick([1, -1]), c1 = rnd(1, 3), c2 = c1 + rnd(1, 3); for (let i = 0; i < 6; i++) y.push(y[i] + (i < c1 || i >= c2 ? s : -s) * rnd(1, 2)); seg = s < 0 ? [c1, c2] : null; } while (!seg || seg[1] > 5 || y.some((v) => v < -3 || v > 4));
const P = plan(0, 6, Math.min(...y, 0) - 1, Math.max(...y, 1) + 1, 34);
return exo({
title: 'Convexité lue sur la courbe de la dérivée', skill: 'Relier convexité et variations de la dérivée',
statement: r`Une fonction $f$ est dérivable sur $[0 ; 6]$. Voici la courbe de sa **dérivée** $f'$.${svg(P.w, P.h, `Courbe de la dérivée de f. Quadrillage d'unité 1. La ligne brisée joint les points ${y.map((v, i) => `(${i} ; ${v})`).join(', ')}.`, P.body + poly(y.map((v, i) => [P.X(i), P.Y(v)]), RED) + y.map((v, i) => dot(P.X(i), P.Y(v), RED)).join(''))}**Donner le plus grand intervalle sur lequel $f$ est convexe.**

*Écrire un intervalle fermé $[a ; b]$.*`,
answer: `[${seg.join(' ; ')}]`, answerType: 'intervalle', placeholder: '[a ; b]', hint1: 'Regarder les variations de la courbe donnée, et non son signe.', hint2: r`$f$ est convexe sur un intervalle si et seulement si $f'$ y est croissante.`,
solution: r`$f$ est convexe sur un intervalle si et seulement si sa dérivée y est **croissante**.

Sur le graphique, $f'$ est croissante entre $${seg[0]}$ et $${seg[1]}$, et décroissante ailleurs.

L'intervalle cherché est $[${seg.join(' ; ')}]$. Le signe de $f'$ donnerait les variations de $f$, ce qui est une autre question.`
});
};
const cvxIntervalle = () => {
const p = rnd(-6, 4), q = p + rnd(1, 6), s = -(p + q), t = p * q, a = s - 4, b = t - 2 - 2 * a, P = lin([[1, 'x^2'], [a, 'x'], [b, '']]);
return exo({
title: 'Intervalle où une fonction est concave', skill: 'Étudier le signe de la dérivée seconde',
statement: r`Soit $f(x) = (${P})e^{x}$ sur $\mathbb{R}$.

**Donner le plus grand intervalle sur lequel $f$ est concave.**

*Écrire un intervalle fermé $[a ; b]$.*`,
answer: `[${p} ; ${q}]`, answerType: 'intervalle', placeholder: '[a ; b]', hint1: r`Calculer $f''$ et la mettre sous la forme d'un polynôme multiplié par $e^x$.`, hint2: r`Si $f = Pe^x$, alors $f' = (P + P')e^x$ et $f'' = (P + 2P' + P'')e^x$. Une exponentielle est strictement positive.`,
solution: r`Avec $P(x) = ${P}$ : $f''(x) = (P(x) + 2P'(x) + P''(x))e^x = (${lin([[1, 'x^2'], [s, 'x'], [t, '']])})e^x$.

Comme $e^x > 0$, $f''(x)$ a le signe de $${lin([[1, 'x^2'], [s, 'x'], [t, '']])}$, trinôme de racines $${p}$ et $${q}$.

Il est négatif entre ses racines : $f$ est concave sur $[${p} ; ${q}]$, et convexe sur $]-\infty ; ${p}]$ et sur $[${q} ; +\infty[$.`
});
};
const cvxEleve = () => {
const f = () => { const a = rnd(0, 8), d = 2 * rnd(1, 4); return [a, a + d]; }; let A, B, C; do { A = f(); B = f(); C = f(); } while (new Set([A, B, C].map(String)).size < 3);
const m = ([a, b]) => (a * a + b * b) / 2;
return prevoir({
titre: 'image d\'une moyenne', contexte: r`Un élève travaille avec la fonction carré, $f(x) = x^2$. Voici deux de ses réponses.`,
copies: [r`$${A[0]}^2 = ${A[0] ** 2}$ et $${A[1]}^2 = ${A[1] ** 2}$, donc $${(A[0] + A[1]) / 2}^2 = ${nb(m(A))}$`, r`$${B[0]}^2 = ${B[0] ** 2}$ et $${B[1]}^2 = ${B[1] ** 2}$, donc $${(B[0] + B[1]) / 2}^2 = ${nb(m(B))}$`],
demande: r`Que trouverait-il pour $${(C[0] + C[1]) / 2}^2$, à partir de $${C[0]}^2 = ${C[0] ** 2}$ et $${C[1]}^2 = ${C[1] ** 2}$ ?`, answer: vir(m(C)), placeholder: 'Un nombre',
indice: r`Comparer $${nb(m(A))}$ aux nombres $${A[0] ** 2}$ et $${A[1] ** 2}$.`,
regle: r`Il calcule la moyenne des deux images : $\frac{${A[0] ** 2} + ${A[1] ** 2}}{2} = ${nb(m(A))}$. Il croit que l'image de la moyenne est la moyenne des images.`,
calcul: r`$\frac{${C[0] ** 2} + ${C[1] ** 2}}{2} = ${nb(m(C))}$.`, juste: r`$${(C[0] + C[1]) / 2}^2 = ${((C[0] + C[1]) / 2) ** 2}$, plus petit que $${nb(m(C))}$ : la fonction carré est convexe.`,
aide: r`Lui faire placer les trois points de la courbe et la corde : le milieu de la corde est au-dessus de la courbe. La règle n'est vraie que pour les fonctions affines.`
});
};
const cvxCritique = () => {
const a = rnd(-5, 5), b = rnd(-5, 5, [a]), k = rnd(1, 4), F = (t, e = '') => (t ? `(${lin([[1, 'x'], [-t, '']])})${e}` : `x${e}`), bad = rnd(1, 3), S = (x) => `(${lin([[1, 'x'], [-x, '']])})`, lo = Math.min(a, b), hi = Math.max(a, b);
const neg = bad === 1 ? [-a, -b] : [a, b];
if (bad === 1 && (!a || !b || a === -b)) return cvxCritique();
return critique({
titre: 'points d\'inflexion', enonce: r`$f$ est deux fois dérivable sur $\mathbb{R}$ et $f''(x) = ${k === 1 ? '' : k}${F(a, '^2')}${F(b)}$. Donner les abscisses des points d'inflexion de la courbe de $f$.`,
etapes: [r`La dérivée seconde s'annule en $${neg[0]}$ et en $${neg[1]}$.`,
bad === 2 ? r`Elle change donc de signe en $${a}$ et en $${b}$.` : r`Le facteur au carré est positif : $f''(x)$ a le signe ${bad === 1 ? 'du dernier facteur, qui change de signe une seule fois' : r`de $${lin([[1, 'x'], [-b, '']])}$`}.`,
bad === 2 ? r`Donc $f$ est convexe sur $]-\infty ; ${lo}]$, concave sur $[${lo} ; ${hi}]$ et convexe sur $[${hi} ; +\infty[$, ou l'inverse.` : bad === 3 ? r`Donc $f$ est convexe là où $f''$ est négative, c'est-à-dire sur $]-\infty ; ${b}]$, et concave sur $[${b} ; +\infty[$.` : r`Donc $f$ est concave sur $]-\infty ; ${neg[1]}]$ et convexe sur $[${neg[1]} ; +\infty[$.`,
bad === 2 ? r`Il y a deux points d'inflexion, d'abscisses $${a}$ et $${b}$.` : r`Il y a un seul point d'inflexion, d'abscisse $${neg[1]}$.`],
fausse: bad,
pourquoi: [r`$${F(a) === 'x' ? 'x' : lin([[1, 'x'], [-a, '']])} = 0$ donne $x = ${a}$, et $${lin([[1, 'x'], [-b, '']])} = 0$ donne $x = ${b}$ : les signes sont inversés.`,
r`S'annuler ne suffit pas pour changer de signe. $${F(a, '^2')}$ est positif des deux côtés de $${a}$ : $f''$ ne change de signe qu'en $${b}$.`,
r`C'est l'inverse : $f$ est convexe là où $f'' \ge 0$. Le point d'inflexion trouvé est juste, mais pas la convexité.`][bad - 1],
correction: r`$f''$ s'annule en $${a}$ et en $${b}$, mais elle a le signe de $${lin([[1, 'x'], [-b, '']])}$ : elle ne change de signe qu'en $${b}$. $f$ est concave sur $]-\infty ; ${b}]$, convexe sur $[${b} ; +\infty[$, et le seul point d'inflexion a pour abscisse $${b}$.`,
indice: 'Distinguer « la dérivée seconde s\'annule » et « la dérivée seconde change de signe ».', indice2: 'Un point d\'inflexion est un point où la convexité change : dresser le tableau de signes de la dérivée seconde.'
});
};
const cvxParam = () => {
const b = rnd(1, 40), M = Math.floor(Math.sqrt(8 * b / 3) + 1e-9), c = rnd(-9, 9, [0]), eg = 3 * M * M === 8 * b;
return exo({
title: 'Convexité sur l\'ensemble des réels selon un paramètre', skill: 'Traduire la convexité par une condition sur un trinôme',
statement: r`Pour un réel $a$, on pose $f(x) = x^4 + ax^3 + ${b === 1 ? '' : b}x^2 ${pm(c)}x$.

**Quel est le plus grand entier $a$ pour lequel $f$ est convexe sur $\mathbb{R}$ ?**`,
answer: String(M), placeholder: 'Un entier', hint1: r`Calculer $f''(x)$ : c'est un trinôme du second degré.`, hint2: r`Un trinôme dont le coefficient dominant est positif reste positif sur $\mathbb{R}$ si et seulement si son discriminant est négatif ou nul.`,
solution: r`$f''(x) = 12x^2 + 6ax + ${2 * b}$. $f$ est convexe sur $\mathbb{R}$ si et seulement si $f'' \ge 0$ sur $\mathbb{R}$.

Le discriminant est $\Delta = 36a^2 - 4 \times 12 \times ${2 * b} = 36a^2 - ${96 * b}$. La condition $\Delta \le 0$ donne $a^2 \le ${fr(8 * b, 3)}$.

$${M}^2 = ${M * M}$ et $${M + 1}^2 = ${(M + 1) ** 2}$ : le plus grand entier est $${M}$.${eg ? r` Dans ce cas, $f''$ s'annule une fois sans changer de signe : $f$ est bien convexe.` : ''} Le terme en $x$ ne joue aucun rôle.`
});
};
const cvxProduit = () => {
const p = rnd(1, 4), q = rnd(1, 4), k = rnd(1, 5), s = k * (p + q);
if (p === q) return cvxProduit();
const D = (v, e) => (e === 1 ? v : r`\frac{${v}}{${e}}`), X = (v, e) => (e === 1 ? v : `${v}^${e}`);
return exo({
title: 'Produit maximal à somme fixée', skill: 'Appliquer l\'inégalité de Jensen avec des poids',
statement: r`Les réels $x$ et $y$ sont strictement positifs et $x + y = ${s}$.

**Pour quel couple $(x ; y)$ le produit $${X('x', p)}${X('y', q)}$ est-il maximal ?**`,
answer: rep([k * p, k * q]), placeholder: '(x ; y)', hint1: r`Prendre le logarithme du produit : $\ln$ est concave.`, hint2: r`$${p === 1 ? '' : p}\ln x + ${q === 1 ? '' : q}\ln y = ${p === 1 ? '' : p}\ln ${D('x', p)} + ${q === 1 ? '' : q}\ln ${D('y', q)} + \text{constante}$. Appliquer l'inégalité de Jensen avec les poids $\frac{${p}}{${p + q}}$ et $\frac{${q}}{${p + q}}$.`,
solution: r`On cherche le maximum de $${p === 1 ? '' : p}\ln x + ${q === 1 ? '' : q}\ln y$. Comme $\ln$ est concave, avec les poids $\frac{${p}}{${p + q}}$ et $\frac{${q}}{${p + q}}$ :

$\frac{${p}}{${p + q}}\ln ${D('x', p)} + \frac{${q}}{${p + q}}\ln ${D('y', q)} \le \ln\left(\frac{x + y}{${p + q}}\right) = \ln ${k === 1 ? '1' : k}$.

Le membre de droite ne dépend pas de $x$ et $y$. Comme $\ln$ est strictement concave, il y a égalité si et seulement si $${D('x', p)} = ${D('y', q)} = ${k}$.

Le maximum est atteint pour $(x ; y) = ${cpl([k * p, k * q])}$. On le retrouve en étudiant la fonction $x \mapsto ${X('x', p)}(${s} - x)${q === 1 ? '' : `^${q}`}$.`
});
};
const cvxMinimum = () => {
const a = rnd(-3, 4), m = rnd(-4, 5), k = rnd(1, 4), b = a + rnd(2, 6), v = m + k * (b - a) + rnd(0, 0);
return exo({
title: 'Encadrer une valeur avec la convexité', skill: 'Combiner tangente et corde',
statement: r`Une fonction $f$ est convexe et dérivable sur $\mathbb{R}$. On sait que $f(${a}) = ${m}$, $f'(${a}) = ${k}$ et $f(${b + 1}) = ${m + (k + 2) * (b + 1 - a)}$.

**Donner le meilleur encadrement possible de $f(${b})$, sous la forme d'un couple (minorant ; majorant).**`,
answer: rep([v, m + (k + 2) * (b - a)]), placeholder: '(minorant ; majorant)', hint1: 'Utiliser la tangente pour minorer et une corde pour majorer.', hint2: r`Tangente en $${a}$ : $f(x) \ge ${m} ${pm(k)}(x - ${par(a)})$. Corde entre les points d'abscisses $${a}$ et $${b + 1}$ : pente $${k + 2}$.`,
solution: r`• La courbe est au-dessus de sa tangente en $${a}$ : $f(${b}) \ge ${m} + ${k} \times ${b - a} = ${v}$.

• La corde entre les points d'abscisses $${a}$ et $${b + 1}$ a pour pente $\frac{${m + (k + 2) * (b + 1 - a)} - ${par(m)}}{${b + 1 - a}} = ${k + 2}$. La courbe est au-dessous de cette corde : $f(${b}) \le ${m} + ${k + 2} \times ${b - a} = ${m + (k + 2) * (b - a)}$.

Donc $${v} \le f(${b}) \le ${m + (k + 2) * (b - a)}$. On ne peut pas faire mieux : le minorant est atteint par une fonction égale à sa tangente jusqu'en $${b}$, et l'on s'approche du majorant autant que l'on veut avec des fonctions très proches de la corde.`
});
};
const cvxManque = () => manque([
{ s: r`$f$ est dérivable sur un intervalle ouvert $I$ et $f'(c) = 0$, avec $c \in I$.`, c: r`$f$ a un minimum en $c$ sur $I$.`, h: [r`$f$ est convexe sur $I$.`, r`$f$ est concave sur $I$.`, r`$f$ est bornée sur $I$.`, r`$f$ est deux fois dérivable sur $I$.`],
f: [
r`Une fonction concave est au-dessous de ses tangentes : en $c$, elle aurait un maximum.`,
r`$f(x) = x^3$ sur $]-1 ; 1[$ est bornée et $f'(0) = 0$, mais $0$ n'est pas un minimum.`,
r`$f(x) = x^3$ est deux fois dérivable et $f'(0) = 0$, mais $0$ n'est pas un minimum : la régularité ne suffit pas.`
],
p: r`Une fonction convexe est au-dessus de sa tangente en $c$, qui est horizontale. Sans convexité, $f(x) = x^3$ sur $]-1 ; 1[$ est bornée, deux fois dérivable, et $f'(0) = 0$ sans minimum.` },
{ s: r`$f$ et $g$ sont convexes sur $\mathbb{R}$.`, c: r`$g \circ f$ est convexe sur $\mathbb{R}$.`, h: [r`$g$ est croissante.`, r`$f$ est croissante.`, r`$f$ et $g$ sont positives.`, r`$f$ et $g$ sont dérivables.`],
f: [
r`Avec $f(x) = e^x$, croissante, et $g(x) = -x$, $g \circ f(x) = -e^x$ n'est pas convexe. Laquelle des deux fonctions conserve l'inégalité ?`,
r`Avec $f(x) = x^2$ et $g(x) = (x - 1)^2$, positives, la composée $(x^2 - 1)^2$ a deux minimums et une bosse en $0$.`,
r`Avec $f(x) = x^2$ et $g(x) = (x - 1)^2$, dérivables, la composée $(x^2 - 1)^2$ n'est pas convexe : regardez-la près de $0$.`
],
p: r`$g(f((1 - t)x + ty)) \le g((1 - t)f(x) + tf(y))$ demande que $g$ soit croissante. Avec $f(x) = x^2$ et $g(x) = (x - 1)^2$, positives et dérivables, $g \circ f(x) = (x^2 - 1)^2$ n'est pas convexe. Avec $f(x) = e^x$, croissante, et $g(x) = -x$, $g \circ f(x) = -e^x$ n'est pas convexe non plus.` },
{ s: r`$f$ est convexe sur l'intervalle $I$.`, c: r`$f$ est continue sur $I$.`, h: [r`$I$ est ouvert.`, r`$I$ est borné.`, r`$f$ est positive.`, r`$f$ est croissante.`],
f: [
r`Sur $[0 ; 1]$, intervalle borné, la fonction égale à $0$ sur $[0 ; 1[$ et à $1$ en $1$ est convexe, avec un saut.`,
r`La fonction égale à $0$ sur $[0 ; 1[$ et à $1$ en $1$ est convexe et positive, et elle a un saut en $1$.`,
r`La fonction égale à $0$ sur $[0 ; 1[$ et à $1$ en $1$ est convexe et croissante, et elle a un saut en $1$.`
],
p: r`Une fonction convexe peut avoir un saut au bord : la fonction égale à $0$ sur $[0 ; 1[$ et à $1$ en $1$ est convexe, positive et croissante sur $[0 ; 1]$, et elle n'est pas continue en $1$.` },
{ s: r`$f$ est deux fois dérivable sur un intervalle ouvert contenant $c$, et $f''(c) = 0$.`, c: r`Le point d'abscisse $c$ est un point d'inflexion.`, h: [r`$f''$ change de signe en $c$.`, r`$f'(c) = 0$.`, r`$f''$ est continue.`, r`$f$ est croissante.`],
f: [
r`Avec $f(x) = x^4$, $f'(0) = f''(0) = 0$, mais la courbe reste au-dessus de sa tangente.`,
r`Avec $f(x) = x^4$, $f''$ est continue et $f''(0) = 0$, mais la courbe ne traverse pas sa tangente.`,
r`Une fonction croissante peut être convexe des deux côtés de $c$ : pensez à $x^4 + x$ près de $0$.`
],
p: r`Pour $f(x) = x^4$, on a $f''(0) = f'(0) = 0$ et $f''$ est continue, mais $f$ est convexe : pas de point d'inflexion. De même pour $x \mapsto x^4 + x$ sur l'intervalle $\left]-\frac{1}{2} ; \frac{1}{2}\right[$, où cette fonction est croissante.` }
], 'Tester la conclusion sur $x^2$, $x^3$ et $x^4$.', 'Faire une figure : où la courbe est-elle par rapport à ses tangentes ?');
const cvxRefuter = () => refuter([
{ a: 'Le produit de deux fonctions convexes est convexe.', o: [r`$f(x) = x^2$ et $g(x) = x$ sur $\mathbb{R}$`, r`$f(x) = x^2$ et $g(x) = x^2$ sur $\mathbb{R}$`, r`$f(x) = x$ et $g(x) = x$ sur $\mathbb{R}$`, r`$f(x) = e^x$ et $g(x) = e^x$ sur $\mathbb{R}$`],
f: [
r`Le produit est $x^4$, qui est convexe : cet exemple vérifie l'affirmation.`,
r`Le produit est $x^2$, qui est convexe : cet exemple vérifie l'affirmation.`,
r`Le produit est $e^{2x}$, qui est convexe : cet exemple vérifie l'affirmation.`
],
p: r`$f$ et $g$ sont convexes ($g$ est affine), et leur produit $x^3$ est concave sur $]-\infty ; 0]$. Les autres produits, $x^4$, $x^2$ et $e^{2x}$, sont convexes.` },
{ a: 'Une fonction convexe sur ℝ a un minimum.', o: [r`$f(x) = e^x$`, r`$f(x) = x^2 - 3x$`, r`$f(x) = |x|$`, r`$f(x) = x^3$`],
f: [
r`Cette fonction du second degré est convexe et a un minimum, en $\frac{3}{2}$ : elle vérifie l'affirmation.`,
r`Cette fonction est convexe et a un minimum en $0$ : elle vérifie l'affirmation.`,
r`Cette fonction n'a pas de minimum, mais elle n'est pas convexe sur $\mathbb{R}$ : l'hypothèse n'est pas vérifiée.`
],
p: r`$e^x$ est convexe, de limite $0$ en $-\infty$, et ne prend jamais la valeur $0$ : pas de minimum. $x^3$ n'a pas de minimum non plus, mais elle n'est pas convexe sur $\mathbb{R}$.` },
{ a: 'Une fonction convexe est dérivable.', o: [r`$f(x) = |x|$`, r`$f(x) = x^2$`, r`$f(x) = \sqrt{|x|}$`, r`$f(x) = e^{x}$`],
f: [
r`Cette fonction est convexe et dérivable partout : elle vérifie l'affirmation.`,
r`Cette fonction n'est pas dérivable en $0$, mais elle n'est pas convexe non plus : l'hypothèse n'est pas vérifiée.`,
r`L'exponentielle est convexe et dérivable partout : elle vérifie l'affirmation.`
],
p: r`$|x|$ est convexe (inégalité triangulaire) et n'est pas dérivable en $0$. $\sqrt{|x|}$ ne l'est pas non plus, mais elle n'est pas convexe.` },
{ a: 'Si f est convexe, alors son carré f² est convexe.', o: [r`$f(x) = x^2 - 1$`, r`$f(x) = x^2 + 1$`, r`$f(x) = e^x$`, r`$f(x) = x$`],
f: [
r`Ici $f$ est positive : son carré $x^4 + 2x^2 + 1$ est convexe. Que faut-il changer pour créer une bosse ?`,
r`Le carré est $e^{2x}$, qui est convexe : cet exemple vérifie l'affirmation.`,
r`Le carré est $x^2$, qui est convexe : cet exemple vérifie l'affirmation.`
],
p: r`$f(x)^2 = (x^2 - 1)^2$ a pour dérivée seconde $12x^2 - 4$, négative en $0$. L'affirmation est vraie si $f$ est convexe **et positive**.` }
], 'Vérifier d\'abord que l\'exemple satisfait l\'hypothèse.', 'Calculer la dérivée seconde quand elle existe, ou esquisser la courbe.');
const cvxJuger = (n) => juger({
titre: 'Convexité : juger des affirmations', sujet: r`$f$ et $g$ sont deux fonctions convexes sur $\mathbb{R}$.`,
indice: r`Tester avec $x^2$, $e^x$, $|x|$ et les fonctions affines.`, indice2: r`Une fonction affine est à la fois convexe et concave.`
}, [
[r`$f + g$ est convexe.`, r`On ajoute les deux inégalités de convexité.`],
[r`La fonction $x \mapsto \max(f(x), g(x))$ est convexe.`, r`$f$ et $g$ sont toutes deux majorées par la corde du maximum.`],
[r`Si $f$ est dérivable, sa courbe est au-dessus de toutes ses tangentes.`, r`C'est une caractérisation des fonctions convexes dérivables.`],
[r`$f\left(\frac{x + y}{2}\right) \le \frac{f(x) + f(y)}{2}$ pour tous réels $x$ et $y$.`, r`C'est l'inégalité de convexité avec $t = \frac{1}{2}$.`],
[r`Si $f$ a un minimum local, c'est un minimum sur $\mathbb{R}$ tout entier.`, r`Sinon, la corde vers un point plus bas passerait au-dessous de la courbe près du minimum local.`],
[r`Si $f$ est majorée sur $\mathbb{R}$, alors $f$ est constante.`, r`Une corde de pente non nulle, prolongée, obligerait $f$ à tendre vers $+\infty$ d'un côté.`]
], [
[r`$fg$ est convexe.`, r`Faux avec $f(x) = x^2$ et $g(x) = x$ : $x^3$ n'est pas convexe sur $\mathbb{R}$.`],
[r`$f - g$ est convexe.`, r`Faux avec $f = 0$ et $g(x) = x^2$.`],
[r`$f$ est croissante sur $\mathbb{R}$.`, r`Faux avec $f(x) = x^2$. C'est $f'$, quand elle existe, qui est croissante.`],
[r`Si $f$ est dérivable, alors $f' \ge 0$.`, r`C'est la dérivée **seconde**, quand elle existe, qui est positive. Exemple : $f(x) = -x$.`],
[r`$f$ a un minimum sur $\mathbb{R}$.`, r`Faux avec $f(x) = e^x$, qui tend vers $0$ sans l'atteindre.`],
[r`$f$ est positive.`, r`Faux avec $f(x) = x^2 - 1$ : la convexité ne dit rien du signe.`]
], n);
const cvxOrdre = () => pick([
() => preuve('dérivée croissante et convexité', r`Soit $f$ dérivable sur un intervalle $I$, avec $f'$ croissante. Soit $a < x < b$ dans $I$. On veut démontrer que $\frac{f(x) - f(a)}{x - a} \le \frac{f(b) - f(x)}{b - x}$, ce qui équivaut à la convexité.`, [
r`On applique le théorème des accroissements finis sur $[a ; x]$ : il existe $c_1 \in \,]a ; x[$ tel que $\frac{f(x) - f(a)}{x - a} = f'(c_1)$.`, r`On l'applique aussi sur $[x ; b]$ : il existe $c_2 \in \,]x ; b[$ tel que $\frac{f(b) - f(x)}{b - x} = f'(c_2)$.`, r`On compare les deux points obtenus : $c_1 < x < c_2$.`, r`Comme $f'$ est croissante, cette comparaison donne $f'(c_1) \le f'(c_2)$.`, r`On remplace $f'(c_1)$ et $f'(c_2)$ par les taux d'accroissement : c'est l'inégalité annoncée.`
], 'On passe de la dérivée aux pentes des cordes grâce au théorème des accroissements finis, utilisé deux fois.'),
() => preuve('un minimum local est global', r`Soit $f$ convexe sur $\mathbb{R}$, avec un minimum local en $c$. Soit $x \neq c$. On veut démontrer que $f(x) \ge f(c)$.`, [
r`Pour $t \in \,]0 ; 1]$, on pose $x_t = (1 - t)c + tx$. Ce point tend vers $c$ quand $t$ tend vers $0$.`, r`Comme $c$ est un minimum local, on a donc $f(x_t) \ge f(c)$ pour un $t > 0$ assez petit, que l'on fixe.`, r`Pour ce $t$, la convexité donne $f(x_t) \le (1 - t)f(c) + tf(x)$.`, r`On combine ces deux inégalités : $f(c) \le (1 - t)f(c) + tf(x)$, soit $tf(c) \le tf(x)$.`, r`On divise par $t > 0$ : $f(c) \le f(x)$.`
], 'On part d\'un point quelconque $x$ et on se rapproche de $c$ le long du segment : c\'est là que l\'information locale est disponible.'),
() => preuve('position par rapport aux tangentes', r`Soit $f$ dérivable et convexe sur un intervalle $I$, et $a, x \in I$ avec $x \neq a$. On veut démontrer que $f(x) \ge f(a) + f'(a)(x - a)$.`, [
r`Soit $t \in \,]0 ; 1]$. La convexité donne $f(a + t(x - a)) \le f(a) + t(f(x) - f(a))$.`, r`On soustrait $f(a)$ et on divise par $t > 0$ : $\frac{f(a + t(x - a)) - f(a)}{t} \le f(x) - f(a)$.`, r`On fait tendre $t$ vers $0$ dans cette inégalité. Le membre de gauche tend vers $f'(a)(x - a)$, dérivée en $0$ de $t \mapsto f(a + t(x - a))$.`, r`Une inégalité large passe à la limite, donc $f'(a)(x - a) \le f(x) - f(a)$.`, r`On ajoute $f(a)$ aux deux membres : la courbe est au-dessus de la tangente au point d'abscisse $a$.`
], 'Le membre de droite ne dépend pas de $t$ : c\'est ce qui permet de passer à la limite.'),
() => preuve('inégalité entre moyennes', r`Soit $x_1, \ldots, x_n$ des réels strictement positifs. On veut démontrer que $\sqrt[n]{x_{1}x_2 \cdots x_n} \le \frac{x_1 + \ldots + x_n}{n}$.`, [
r`La fonction $\ln$ a pour dérivée seconde $x \mapsto -\frac{1}{x^2}$, strictement négative sur $]0 ; +\infty[$.`, r`Elle est donc concave, et l'inégalité de Jensen avec les poids $\frac{1}{n}$ donne $\frac{1}{n}\sum \ln x_i \le \ln\left(\frac{1}{n}\sum x_i\right)$.`, r`Dans cette inégalité, le membre de gauche est $\frac{1}{n}\ln(x_{1}x_2 \cdots x_n) = \ln\sqrt[n]{x_{1}x_2 \cdots x_n}$.`, r`On obtient $\ln\sqrt[n]{x_{1}x_2 \cdots x_n} \le \ln\left(\frac{x_1 + \ldots + x_n}{n}\right)$.`, r`La fonction exponentielle est croissante : on l'applique aux deux membres et on obtient l'inégalité annoncée.`
], r`Le logarithme transforme un produit en somme : c'est ce qui permet d'appliquer l'inégalité de Jensen.`)
])();
const cx = (a, b) => (b === 0 ? String(a) : `${a === 0 ? '' : a}${b < 0 ? (a === 0 ? '-' : ' - ') : a === 0 ? '' : ' + '}${Math.abs(b) === 1 ? '' : Math.abs(b)}i`);
const plus = (l) => l.map((x, i) => (i ? (x < 0 ? ` + (${nb(x)})` : ` + ${nb(x)}`) : nb(x))).join('');
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_capes-08'(tier) {
return tire(tier, {
1: [cvxCorde, cvxTangente, cvxFigure],
2: [cvxIntervalle, cvxEleve, cvxCritique, cvxRefuter],
3: [cvxParam, cvxCritique, cvxManque, cvxRefuter, () => cvxJuger(4), cvxOrdre],
4: [cvxProduit, cvxMinimum, () => cvxJuger(5), cvxOrdre]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["capes-08"] = "4a2ea8";
