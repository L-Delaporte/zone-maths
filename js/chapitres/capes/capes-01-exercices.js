// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsCapes.js, js/complementsCapesB.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
_cp_separable(t) {
const C = 'capes-01';
if (t < 2 || this.randInt(0, 2)) return null;
if (t === 2 || (t === 3 && this.randInt(0, 1))) {
if (t === 3) {
const k = this.randInt(1, 4);
const n = this.randInt(1, 6);
const m = k * n * n;
return this.makeExact(C, 3, 'Variables séparables : intervalle maximal',
'Déterminer l\'intervalle maximal d\'une solution d\'une équation à variables séparables',
`Soit $y$ la solution maximale de $y' = ${2 * k}\\,t\\,y^2$ telle que $y(0) = ${this.frac(1, m)}$. Elle est définie sur un intervalle $]-T ; T[$ avec $T > 0$. Que vaut $T$ ?`,
String(n),
'Comme $y(0) \\neq 0$, la solution ne s\'annule pas : divise par $y^2$ puis intègre entre $0$ et $t$.',
`Tu dois obtenir $\\frac{1}{y(t)} = ${m}${k === 1 ? ' - t^2' : ` - ${k}t^2`}$.`,
`La fonction nulle est solution ; par unicité, $y$ ne s'annule pas puisque $y(0) \\neq 0$. Sur son intervalle, $\\frac{y'}{y^2} = ${2 * k}t$, donc $-\\frac{1}{y(t)} + \\frac{1}{y(0)} = ${k === 1 ? '' : k}t^2$, soit $\\frac{1}{y(t)} = ${m}${k === 1 ? ' - t^2' : ` - ${k}t^2`}$. Cette quantité s'annule pour $t = \\pm ${n}$ : l'intervalle contenant $0$ est $]-${n} ; ${n}[$, et $y$ tend vers $+\\infty$ aux bornes, ce qui en assure la maximalité. Donc $T = ${n}$.`);
}
for (;;) {
const k = this.randNonZero(-3, 3);
const m = this.randNonZero(-30, 30);
const t1 = this.randInt(1, 4);
const D = m - k * t1 * t1;
if (D === 0 || D * m < 0) continue;
const coeff = 2 * k;
const fin = `${m} ${k > 0 ? '-' : '+'} ${Math.abs(k) === 1 ? '' : Math.abs(k)}t^2`;
return this.makeExact(C, 2, 'Équation à variables séparables : valeur exacte',
'Résoudre $y\' = f(t)g(y)$ par séparation des variables',
`Soit $y$ la solution maximale de $y' = ${coeff}\\,t\\,y^2$ telle que $y(0) = ${this.frac(1, m)}$. Calculer $y(${t1})$.`,
this._cp_q(1, D),
'La fonction nulle est solution, donc $y$ ne s\'annule pas (unicité). Divise par $y^2$ puis intègre entre $0$ et $t$.',
`Tu dois obtenir une expression de $\\frac{1}{y(t)}$ valant $${m}$ en $t = 0$.`,
`La fonction nulle est solution ; par unicité, $y$ ne s'annule pas puisque $y(0) \\neq 0$. Sur son intervalle, $\\frac{y'}{y^2} = ${coeff}t$, donc $-\\frac{1}{y(t)} + \\frac{1}{y(0)} = ${k === 1 ? '' : k === -1 ? '-' : k}t^2$, soit $\\frac{1}{y(t)} = ${fin}$. Cette quantité garde le signe de $${m}$ sur $[0 ; ${t1}]$, donc $${t1}$ appartient bien à l'intervalle maximal, et $y(${t1}) = ${this.frac(1, D)}$.`);
}
}
if (t === 3) {
for (;;) {
const k = this.randNonZero(-3, 5);
const m = this.randInt(2, 30);
const t1 = this.randInt(1, 4);
const v = k * t1 * t1 + m;
if (v <= 0) continue;
const fin = `${m} ${k > 0 ? '+' : '-'} ${Math.abs(k) === 1 ? '' : Math.abs(k)}t^2`;
return this.makeExact(C, 3, 'Variables séparables : équation avec exponentielle',
'Séparer les variables dans $y\' = f(t)e^{-y}$',
`Soit $y$ la solution maximale de $y' = ${2 * k}\\,t\\,e^{-y}$ telle que $y(0) = \\ln ${m}$. Calculer $e^{y(${t1})}$.`,
String(v),
'Multiplie les deux membres par $e^{y}$ : le membre de gauche est la dérivée d\'une fonction simple.',
`Tu dois obtenir $\\left(e^{y}\\right)' = ${2 * k}t$.`,
`On a $y'e^{y} = ${2 * k}t$, c'est-à-dire $\\left(e^{y}\\right)' = ${2 * k}t$. En intégrant entre $0$ et $t$ : $e^{y(t)} - ${m} = ${k === 1 ? '' : k === -1 ? '-' : k}t^2$, soit $e^{y(t)} = ${fin}$, strictement positif sur $[0 ; ${t1}]$. Donc $e^{y(${t1})} = ${v}$.`);
}
}
const q = this.randInt(2, 9);
const s = this.randInt(1, 12);
const K = (1 + q) * s;
const r = this.randChoice([1, 2, 3, 4, 5]);
return this.makeExact(C, 4, 'Équation logistique : temps de demi-saturation',
'Résoudre une équation logistique et exploiter son expression',
`Une population vérifie $y' = ${r === 1 ? '' : r}y\\left(1 - \\frac{y}{${K}}\\right)$ avec $y(0) = ${s}$. On note $t_*$ l'instant où $y(t_*) = ${this.frac(K, 2)}$. On peut écrire $t_* = ${r === 1 ? '\\ln q' : `\\frac{\\ln q}{${r}}`}$ avec $q$ entier. Que vaut $q$ ?`,
String(q),
'Sépare les variables en décomposant $\\frac{1}{y(K - y)}$ en éléments simples, ou utilise directement la forme $y = \\frac{K}{1 + Ae^{-rt}}$.',
`Ici $K = ${K}$, et la constante $A$ se lit sur la condition initiale : $A = \\frac{K}{y(0)} - 1$.`,
`Les solutions constantes étant $0$ et $${K}$, on a $0 < y < ${K}$ et l'on obtient, après séparation et décomposition en éléments simples, $y(t) = \\frac{${K}}{1 + Ae^{-${r === 1 ? '' : r}t}}$ avec $A = \\frac{K}{y(0)} - 1$, où $K = ${K}$ et $y(0) = ${s}$, soit $A = ${1 + q} - 1 = ${q}$. La condition $y(t_*) = ${this.frac(K, 2)}$ s'écrit $Ae^{-${r === 1 ? '' : r}t_*} = 1$, d'où $t_* = ${r === 1 ? `\\ln ${q}` : `\\frac{\\ln ${q}}{${r}}`}$ et $q = ${q}$.`);
},
gen_capes_01(t) {
if (this._cp_static()) return null;
const C = 'capes-01';
const separable = this._cp_separable(t);
if (separable) return separable;
if (t === 1) {
if (this.randInt(0, 1)) {
const a = this.randNonZero(-6, 6);
const b = this.randNonZero(-12, 12);
const eq = `y' ${a > 0 ? '+' : '-'} ${Math.abs(a) === 1 ? '' : Math.abs(a)}y = ${b}`;
return this.makeExact(C, 1, 'Solution constante de $y\' + ay = b$',
'Résoudre une équation linéaire du premier ordre à coefficients constants',
`On considère l'équation différentielle $${eq}$ sur $\\mathbb{R}$. Elle admet une unique solution constante $y_0$. Que vaut $y_0$ ?`,
this._cp_q(b, a),
'Une fonction constante a une dérivée nulle.',
`Remplace $y$ par une constante $c$ : il reste $${a === 1 ? '' : a === -1 ? '-' : a}c = ${b}$.`,
`Si $y = c$ est constante, $y' = 0$ et l'équation devient $${a === 1 ? '' : a === -1 ? '-' : a}c = ${b}$, d'où $y_0 = ${this.frac(b, a)}$. Les solutions sont alors $y(t) = ${this.frac(b, a)} + K e^{${this.poly([[-a, 't']])}}$, $K \\in \\mathbb{R}$ : solution particulière + solutions de l'équation homogène.`);
}
let r1 = this.randInt(-6, 5);
let r2 = this.randInt(-6, 6);
if (r2 === r1) r2 = r1 + this.randInt(1, 3);
const [lo, hi] = [Math.min(r1, r2), Math.max(r1, r2)];
const p = -(r1 + r2);
const q = r1 * r2;
return this.makeExact(C, 1, 'Équation caractéristique d\'une EDO d\'ordre 2',
'Associer à $y\'\' + py\' + qy = 0$ son équation caractéristique',
`On considère l'équation $y'' ${this.poly([[p, "y'"], [q, 'y']]).replace(/^(?=[^-])/, '+ ').replace(/^-/, '- ')} = 0$. Ses solutions sont les $y(t) = Ae^{r_1 t} + Be^{r_2 t}$, où $r_1 < r_2$ sont les racines de l'équation caractéristique. Donner $(r_1 ; r_2)$.`,
`(${lo};${hi})`,
'L\'équation caractéristique de $y\'\' + py\' + qy = 0$ est $r^2 + pr + q = 0$.',
`Cherche deux nombres de somme $${-p}$ et de produit $${q}$.`,
`L'équation caractéristique est $${this.polyX([1, p, q], 'r')} = 0$. Ses racines ont pour somme $${-p}$ et pour produit $${q}$ : ce sont $r_1 = ${lo}$ et $r_2 = ${hi}$ (discriminant $${p * p - 4 * q} > 0$). D'où $y(t) = Ae^{${this.poly([[lo, 't']])}} + Be^{${this.poly([[hi, 't']])}}$.`,
{ instruction: 'Saisir le couple (r1 ; r2) avec r1 < r2, par exemple (-3;2).' });
}
if (t === 2) {
if (this.randInt(0, 1)) {
const al = this.randNonZero(-4, 4);
const be = this.randInt(1, 5);
const p = -2 * al;
const q = al * al + be * be;
return this.makeExact(C, 2, 'Racines caractéristiques complexes',
'Résoudre une équation homogène d\'ordre 2 à discriminant négatif',
`On considère l'équation $y'' ${this.poly([[p, "y'"], [q, 'y']]).replace(/^(?=[^-])/, '+ ').replace(/^-/, '- ')} = 0$. Ses solutions réelles s'écrivent $y(t) = e^{\\alpha t}(A\\cos(\\beta t) + B\\sin(\\beta t))$ avec $\\beta > 0$. Donner $(\\alpha ; \\beta)$.`,
`(${al};${be})`,
'Les racines de l\'équation caractéristique sont $\\alpha \\pm i\\beta$.',
`Le discriminant de $r^2 ${p >= 0 ? '+' : '-'} ${Math.abs(p)}r + ${q}$ vaut $${p * p - 4 * q}$.`,
`L'équation caractéristique $${this.polyX([1, p, q], 'r')} = 0$ a pour discriminant $\\Delta = ${p * p - 4 * q} = (${2 * be}i)^2$, d'où $r = ${al} \\pm ${be === 1 ? '' : be}i$. Ainsi $\\alpha = ${al}$ et $\\beta = ${be}$ : $y(t) = e^{${this.poly([[al, 't']])}}(A\\cos(${this.poly([[be, 't']])}) + B\\sin(${this.poly([[be, 't']])}))$.`,
{ instruction: 'Saisir le couple (alpha ; beta), par exemple (-1;3).' });
}
let r1 = this.randNonZero(-5, 5);
let r2 = this.randNonZero(-5, 5);
if (r1 === r2) r2 = -r1;
const p = -(r1 + r2);
const q = r1 * r2;
const c = q * this.randNonZero(-4, 4) * this.randChoice([1, 1, 2]);
return this.makeExact(C, 2, 'Solution particulière constante (ordre 2)',
'Trouver une solution particulière pour un second membre constant',
`Déterminer la solution particulière constante $y_p$ de l'équation $y'' ${this.poly([[p, "y'"], [q, 'y']]).replace(/^(?=[^-])/, '+ ').replace(/^-/, '- ')} = ${c}$.`,
this._cp_q(c, q),
'Pour une fonction constante, $y\' = y\'\' = 0$.',
`Il reste $${this.coefStr(q, 'y_p')} = ${c}$.`,
`Si $y_p$ est constante, l'équation se réduit à $${this.coefStr(q, 'y_p')} = ${c}$ (possible car $${q} \\neq 0$, c'est-à-dire $0$ n'est pas racine caractéristique), donc $y_p = ${this.frac(c, q)}$.`);
}
if (t === 3) {
const r1 = this.randNonZero(-4, 3);
let r2 = this.randNonZero(-4, 4);
if (r1 === r2) r2 = r1 === 4 ? -1 : r1 + 1 || 2;
const A = this.randInt(-4, 4);
const B = this.randInt(-6, 6);
const p = -(r1 + r2);
const q = r1 * r2;
const c1n = B - r2 * A; const den = r1 - r2;
const c2n = r1 * A - B;
const lhs = `y'' ${this.poly([[p, "y'"], [q, 'y']]).replace(/^(?=[^-])/, '+ ').replace(/^-/, '- ')}`.replace(/\s+$/, '');
return this.makeExact(C, 3, 'Problème de Cauchy d\'ordre 2',
'Déterminer les constantes à l\'aide des conditions initiales',
`Soit $y$ la solution de $${q === 0 && p === 0 ? "y''" : lhs} = 0$ telle que $y(0) = ${A}$ et $y'(0) = ${B}$. On écrit $y(t) = C_1 e^{${this.poly([[r1, 't']])}} + C_2 e^{${this.poly([[r2, 't']])}}$. Donner $(C_1 ; C_2)$.`,
`(${this._cp_q(c1n, den)};${this._cp_q(c2n, den)})`,
'Écris $y(0)$ et $y\'(0)$ en fonction de $C_1$ et $C_2$.',
`Résous le système $C_1 + C_2 = ${A}$ et $${this.poly([[r1, 'C_1'], [r2, 'C_2']])} = ${B}$.`,
`$y(0) = C_1 + C_2 = ${A}$ et $y'(0) = ${this.poly([[r1, 'C_1'], [r2, 'C_2']])} = ${B}$. ${r2 === 1 ? 'En retranchant la première équation à la seconde' : r2 === -1 ? 'En ajoutant la première équation à la seconde' : `En retranchant à la seconde équation la première multipliée par $${r2}$`} : $${this.poly([[den, 'C_1']])} = ${c1n}$${den === 1 ? '' : `, d'où $C_1 = ${this.frac(c1n, den)}$`}, puis $C_2 = ${A === 0 ? '-C_1' : `${A} - C_1`} = ${this.frac(c2n, den)}$.`,
{ instruction: 'Saisir le couple (C1 ; C2), par exemple (2;-1/3).' });
}
const w = this.randInt(1, 5);
const c = this.randNonZero(-12, 12);
if (this.randInt(0, 1)) {
return this.makeExact(C, 4, 'Résonance d\'un oscillateur non amorti',
'Chercher une solution particulière lorsque le second membre est solution de l\'équation homogène',
`On considère $y'' + ${this.poly([[w * w, 'y']])} = ${c}\\cos(${this.poly([[w, 't']])})$. Une solution particulière s'écrit $y_p(t) = k\\,t\\sin(${this.poly([[w, 't']])})$. Que vaut $k$ ?`,
this._cp_q(c, 2 * w),
`$\\cos(${this.poly([[w, 't']])})$ est solution de l'équation homogène : il y a résonance, d'où le facteur $t$.`,
`Dérive deux fois $t\\sin(${this.poly([[w, 't']])})$ : $(t\\sin(\\omega t))'' = 2\\omega\\cos(\\omega t) - \\omega^2 t\\sin(\\omega t)$.`,
`Avec $\\omega = ${w}$ : $y_p'' + ${this.poly([[w * w, 'y_p']])} = k\\left(2\\omega\\cos(\\omega t) - \\omega^2 t\\sin(\\omega t)\\right) + \\omega^2 k\\,t\\sin(\\omega t) = ${2 * w}k\\cos(${this.poly([[w, 't']])})$. On identifie $${2 * w}k = ${c}$, donc $k = ${this.frac(c, 2 * w)}$. L'amplitude croît linéairement : c'est la résonance.`);
}
let W = this.randInt(1, 6);
if (W === w) W = w + 1;
return this.makeExact(C, 4, 'Oscillateur forcé hors résonance',
'Chercher une solution particulière de la forme du second membre',
`On considère $y'' + ${this.poly([[w * w, 'y']])} = ${c}\\cos(${this.poly([[W, 't']])})$. Une solution particulière s'écrit $y_p(t) = A\\cos(${this.poly([[W, 't']])})$. Que vaut $A$ ?`,
this._cp_q(c, w * w - W * W),
`La pulsation forcée $${W}$ diffère de la pulsation propre $${w}$ : pas de résonance.`,
`$(\\cos(\\Omega t))'' = -\\Omega^2\\cos(\\Omega t)$.`,
`$y_p'' + ${this.poly([[w * w, 'y_p']])} = (${w * w} - ${W * W})A\\cos(${this.poly([[W, 't']])}) = ${w * w - W * W}A\\cos(${this.poly([[W, 't']])})$. On identifie $${w * w - W * W}A = ${c}$, donc $A = ${this.frac(c, w * w - W * W)}$.`);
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
const critique = (o) => exo(Object.assign({
title: `${o.juste ? 'Rectifier' : 'Critiquer'} une solution : ${o.titre}`, skill: o.juste ? 'Corriger une solution fausse' : 'Repérer la première étape fausse d\'une solution',
statement: `**Énoncé.** ${o.enonce}\n\n**Solution proposée par un étudiant.**\n\n${o.etapes.map((e, i) => `**Étape ${i + 1}.** ${e}`).join('\n\n')}\n\n${o.juste ? `Cette solution contient une erreur. ${o.juste.demande}` : 'Cette solution contient une erreur. **Quelle est la première étape fausse ?**\n\n*Écrire seulement son numéro.*'}`,
hint1: o.indice, hint2: o.indice2,
solution: `La première étape fausse est l'**étape ${o.fausse}**. ${o.pourquoi}\n\n**Solution correcte.** ${o.correction}`
}, o.juste ? { answer: o.juste.answer, placeholder: o.juste.placeholder } : { answer: String(o.fausse), acceptedAnswers: [`étape ${o.fausse}`], placeholder: 'Numéro de l\'étape' }));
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
const expo = (k) => (k ? `e^{${lin([[k, 't']])}}` : '1');
const edoCoef = () => {
const n = rnd(2, 4), k = rnd(-5, 5, [0]), m = -k * n, tn = n === 2 ? 't' : `t^{${n - 1}}`;
return exo({
title: 'Coefficient retrouvé à partir d\'une solution', skill: 'Vérifier qu\'une fonction est solution',
statement: r`Soit $m$ un réel. La fonction $y : t \mapsto e^{${lin([[k, `t^${n}`]])}}$ est solution sur $\mathbb{R}$ de l'équation $y' + m\,${tn}\,y = 0$.

**Que vaut $m$ ?**`,
answer: String(m), placeholder: 'Un entier',
hint1: 'Dériver $y$, puis reporter dans l\'équation.', hint2: r`Si $y = e^{u}$, alors $y' = u'e^{u}$ : on peut ensuite factoriser par $y$, qui ne s'annule jamais.`,
solution: r`$y'(t) = ${lin([[k * n, tn]])}\,e^{${lin([[k, `t^${n}`]])}} = ${lin([[k * n, tn]])}\,y(t)$.

L'équation devient $(${lin([[k * n, ''], [1, 'm']])})\,${tn}\,y(t) = 0$ pour tout réel $t$. Comme $y(t) \neq 0$, il faut $m = ${m}$.`
});
};
const edoCafe = () => {
const T0 = pick([18, 20, 22]), e = 8 * rnd(5, 9), tau = pick([4, 5, 6, 8, 10]), m = rnd(2, 3), f = T0 + e / 2 ** m;
return exo({
title: 'Refroidissement d\'un café', skill: 'Exploiter une solution exponentielle sans calculer la constante',
statement: r`La température $\theta$ (en °C) d'un café vérifie $\theta' = -k(\theta - ${T0})$, où $k > 0$ et $t$ est en minutes. Au départ, elle est de $${T0 + e}$ °C ; après $${tau}$ minutes, de $${T0 + e / 2}$ °C.

**Quelle est la température après $${m * tau}$ minutes ?**`,
answer: String(f), placeholder: 'En °C',
hint1: r`Étudier l'écart $\theta - ${T0}$ avec la température de la pièce.`, hint2: r`Cet écart est de la forme $Ce^{-kt}$ : il est multiplié par le même nombre toutes les $${tau}$ minutes.`,
solution: r`Les solutions sont $\theta(t) = ${T0} + Ce^{-kt}$. L'écart avec la pièce vaut $${e}$ au départ, puis $${e / 2}$ après $${tau}$ minutes : $e^{-${tau}k} = \frac{1}{2}$.

$${m * tau} = ${m} \times ${tau}$, donc l'écart après $${m * tau}$ minutes est $${e} \times \left(\frac{1}{2}\right)^${m} = ${e / 2 ** m}$.

La température est $${T0} + ${e / 2 ** m} = ${f}$ °C.`
});
};
const edoInverse = () => {
const a = rnd(-4, 4, [0]), b = Math.random() < 0.35 ? a : rnd(-4, 4, [0, a]), p = -(a + b), q = a * b;
return exo({
title: 'Équation retrouvée à partir de ses solutions', skill: 'Passer des racines à l\'équation caractéristique',
statement: r`Les solutions de l'équation $y'' + py' + qy = 0$ sont les fonctions $t \mapsto ${a === b ? r`(A + Bt)${expo(a)}` : r`A${expo(a)} + B${expo(b)}`}$, avec $A, B \in \mathbb{R}$.

**Donner le couple $(p ; q)$.**`,
answer: rep([p, q]), placeholder: '(p ; q)',
hint1: 'Lire sur les solutions les racines de l\'équation caractéristique $r^2 + pr + q = 0$.', hint2: r`La somme des racines vaut $-p$ et leur produit $q$ ; une racine double compte deux fois.`,
solution: r`${a === b ? r`La forme $(A + Bt)e^{rt}$ correspond à une racine double : $r = ${a}$.` : r`Les racines caractéristiques sont $${a}$ et $${b}$.`}

L'équation caractéristique est donc $${a === b ? `(${lin([[1, 'r'], [-a, '']])})^2` : `(${lin([[1, 'r'], [-a, '']])})(${lin([[1, 'r'], [-b, '']])})`} = 0$, soit $${lin([[1, 'r^2'], [p, 'r'], [q, '']])} = 0$.

$(p ; q) = ${cpl([p, q])}$.`
});
};
const edoVariation = () => {
const a = rnd(-4, 4, [0]), al = rnd(-5, 5, [0]), q = rnd(-6, 6), p = 2 * al;
return exo({
title: 'Variation de la constante', skill: 'Chercher une solution particulière',
statement: r`L'équation $y' ${a < 0 ? '-' : '+'} ${lin([[Math.abs(a), 'y']])} = ${q ? '(' : ''}${lin([[p, 't'], [q, '']])}${q ? ')' : ''}${expo(-a)}$ a une solution particulière de la forme $y_p(t) = (\alpha t^2 + \beta t)${expo(-a)}$.

**Donner le couple $(\alpha ; \beta)$.**`,
answer: rep([al, q]), placeholder: '(α ; β)',
hint1: r`Poser $y_p(t) = C(t)${expo(-a)}$ et reporter dans l'équation.`, hint2: r`Les termes en $C(t)$ se simplifient : il reste $C'(t)$ égal à un polynôme, dont on cherche une primitive.`,
solution: r`$t \mapsto ${expo(-a)}$ est solution de l'équation homogène. Avec $y_p(t) = C(t)${expo(-a)}$, il reste $C'(t)${expo(-a)} = ${q ? '(' : ''}${lin([[p, 't'], [q, '']])}${q ? ')' : ''}${expo(-a)}$, donc $C'(t) = ${lin([[p, 't'], [q, '']])}$.

La primitive nulle en $0$ est $C(t) = ${lin([[al, 't^2'], [q, 't']])}$.

$(\alpha ; \beta) = ${cpl([al, q])}$.`
});
};
const edoPolynome = () => {
const a = rnd(-4, 5, [0]), u = rnd(-4, 5, [0]), v = rnd(-5, 5), p = a * u, q = u + a * v;
return exo({
title: 'Solution particulière affine', skill: 'Chercher une solution de la même forme que le second membre',
statement: r`L'équation $y' ${a < 0 ? '-' : '+'} ${lin([[Math.abs(a), 'y']])} = ${lin([[p, 't'], [q, '']])}$ a une seule solution de la forme $y_p(t) = ut + v$.

**Donner le couple $(u ; v)$.**`,
answer: rep([u, v]), placeholder: '(u ; v)',
hint1: r`Reporter $y_p(t) = ut + v$ et $y_p'(t) = u$ dans l'équation.`, hint2: 'Deux fonctions affines sont égales si et seulement si leurs coefficients sont égaux deux à deux.',
solution: r`On reporte : $u ${a < 0 ? '-' : '+'} ${Math.abs(a) === 1 ? '' : Math.abs(a)}(ut + v) = ${lin([[p, 't'], [q, '']])}$ pour tout $t$.

• Coefficient de $t$ : $${lin([[a, 'u']])} = ${p}$, donc $u = ${u}$.

• Terme constant : $u ${a < 0 ? '-' : '+'} ${lin([[Math.abs(a), 'v']])} = ${q}$, donc $${lin([[a, 'v']])} = ${q - u}$ et $v = ${v}$.

$(u ; v) = ${cpl([u, v])}$.`
});
};
const edoFigure = () => {
let a, y0, l, m;
do { a = pick([[1, 2], [1, 1], [2, 1]]); y0 = rnd(-2, 4); l = rnd(-1, 4, [0]); m = a[0] * (l - y0) / a[1]; } while (y0 === l || m % 1 || Math.abs(m) > 4 || y0 + m > 6 || y0 + m < -3);
const y1 = y0 + m, k = a[0] / a[1], lo = Math.min(y0, y1, l, 0) - 1, hi = Math.max(y0, y1, l, 1) + 1, P = plan(-1, 6, lo, hi, 34), pts = [];
for (let i = 0; i <= 120; i++) { const x = i / 20; pts.push([P.X(x), P.Y(l + (y0 - l) * Math.exp(-k * x))]); }
const fig = svg(P.w, P.h, `Quadrillage d'unité 1. La courbe bleue d'une solution part du point A(0 ; ${y0}). Sa tangente en A, en rouge, passe par le point B(1 ; ${y1}). La droite horizontale d'équation y = ${l}, en vert, est l'asymptote de la courbe quand t tend vers plus l'infini.`,
P.body + L(P.X(-1), P.Y(l), P.X(6), P.Y(l), { c: GREEN, d: '6 4', w: 1.8 }) + L(P.X(0), P.Y(y0), P.X(1), P.Y(y1), { c: RED }) + poly(pts, BLUE) + dot(P.X(0), P.Y(y0), RED) + dot(P.X(1), P.Y(y1), RED) + T(P.X(0) - 11, P.Y(y0) + (m > 0 ? 15 : -6), 'A', { c: RED }) + T(P.X(1) + 12, P.Y(y1) + (m > 0 ? -6 : 15), 'B', { c: RED }));
return exo({
title: 'Équation lue sur la courbe d\'une solution', skill: 'Relier une courbe à une équation du premier ordre',
statement: r`Voici la courbe d'une solution de l'équation $y' + ay = b$, avec sa tangente $(AB)$ en $A$ et son asymptote en vert.${fig}**Donner le couple $(a ; b)$.**

*Entiers ou fractions irréductibles.*`,
answer: rep([ft(a[0], a[1]), ft(a[0] * l, a[1])]), placeholder: '(a ; b)',
hint1: r`Lire l'ordonnée de $A$, la pente de la tangente $(AB)$ et la limite de $y$.`, hint2: r`L'asymptote donne la solution constante $\ell = \frac{b}{a}$. En $0$, l'équation s'écrit $y'(0) = a(\ell - y(0))$.`,
solution: r`On lit $y(0) = ${y0}$, $y'(0) = ${y1} - ${par(y0)} = ${m}$ et $\ell = ${l}$.

La solution constante vaut $\ell = \frac{b}{a}$, donc $b = a\ell$ et l'équation s'écrit $y' = a(\ell - y)$.

En $t = 0$ : $${m} = a \times (${l} - ${par(y0)}) = ${lin([[l - y0, 'a']])}$, donc $a = ${fr(a[0], a[1])}$. Puis $b = ${fr(a[0], a[1])} \times ${par(l)} = ${fr(a[0] * l, a[1])}$.`
});
};
const edoRaccord = () => {
const d = rnd(0, 2), s = pick([0, 0, 0, 1, -1, 2, -2, 3]), u = s ? `(t ${pm(-s)})` : 't', v = s ? `|t ${pm(-s)}|` : '|t|';
const quot = r`\frac{y(t)}{${s ? `t ${pm(-s)}` : 't'}}`, cotes = r`Sur $]${s} ; +\infty[$, `, gauche = r` ; sur $]-\infty ; ${s}[$, `;
const puissance = (al, neg) => (d === 2 ? r`Comme $${al} > 1$, le quotient $${quot}$ tend vers $0$ des deux côtés : la fonction est dérivable en $${s}$ pour **tous** les réels $C$ et $D$. La dimension est $2$.`
: d === 1 ? r`Le quotient $${quot}$ tend vers $C$ à droite et vers $-D$ à gauche : il faut $D = -C$. Une seule constante reste libre, et la dimension est $1$.`
: neg ? r`Comme $${al} < 0$, $${v}^{${al}}$ tend vers $+\infty$ en $${s}$ : la continuité impose $C = D = 0$. Il ne reste que la fonction nulle, et la dimension est $0$.`
: r`Comme $0 < ${al} < 1$, le quotient $${quot}$ n'a pas de limite finie dès que la constante n'est pas nulle : la fonction ne serait pas dérivable en $${s}$. Donc $C = D = 0$ et la dimension est $0$.`);
const cas = {
puissance: () => {
const [k, n] = pick([[[1, -1], [1, -2], [1, -3], [2, 1], [3, 1], [3, 2], [4, 1], [4, 3], [5, 2], [2, -1]], [[1, 1]], [[1, 2], [1, 3], [1, 4], [2, 3], [3, 4], [3, 5], [2, 5], [3, 7]]][d]), al = fr(n, k), pu = (x) => (n === k ? x : `${x}^{${al}}`);
return [`${lin([[k, u]])}y' = ${lin([[n, 'y']])}`, r`${cotes}$y = C\,${pu(u)}$${gauche}$y = D\,${pu(v)}$. En $t = ${s}$, l'équation donne $y(${s}) = 0$.

${puissance(al, n < 0)}`];
},
facteur: () => {
const n = [rnd(-3, -1), 1, rnd(2, 4)][d], b = rnd(-3, 3, [0]), pu = (x) => (n === 1 ? x : `${x}^{${n}}`);
return [`ty' = (${lin([[b, 't'], [n, '']])})y`, r`On écrit $\frac{y'}{y} = ${b} ${n < 0 ? '-' : '+'} \frac{${Math.abs(n)}}{t}$. Sur $]0 ; +\infty[$, $y = C\,${pu('t')}${expo(b)}$ ; sur $]-\infty ; 0[$, $y = D\,${pu('|t|')}${expo(b)}$. En $t = 0$, l'équation donne $y(0) = 0$.

Le facteur $${expo(b)}$ tend vers $1$ en $0$ : seule la puissance compte. ${puissance(n, n < 0)}`];
},
carre: () => {
const c = rnd(-5, 5, [0]), cote = c > 0;
return [`${s ? u : 't'}^2y' = ${lin([[c, 'y']])}`, r`De chaque côté de $${s}$, $y$ est le produit d'une constante par $e^{${c > 0 ? '-' : ''}\frac{${Math.abs(c)}}{${s ? `t ${pm(-s)}` : 't'}}}$. En $t = ${s}$, l'équation donne $y(${s}) = 0$.

À ${cote ? 'droite' : 'gauche'} de $${s}$, l'exposant tend vers $-\infty$ : $y(t)$ et le quotient $${quot}$ tendent vers $0$ pour toute valeur de la constante.

À ${cote ? 'gauche' : 'droite'} de $${s}$, l'exposant tend vers $+\infty$ : la continuité impose que la constante soit nulle.

Une seule des deux constantes est libre : la dimension est $1$.`];
},
cube: () => {
const m = rnd(1, 5) * (d ? 1 : -1);
return [`${s ? u : 't'}^3y' = ${lin([[2 * m, 'y']])}`, r`De chaque côté de $${s}$, $y$ est le produit d'une constante par $e^{${m > 0 ? '-' : ''}\frac{${Math.abs(m)}}{${s ? u : 't'}^2}}$. En $t = ${s}$, l'équation donne $y(${s}) = 0$.

${d ? r`L'exposant tend vers $-\infty$ des **deux** côtés : $y(t)$ et le quotient $${quot}$ tendent vers $0$, quelles que soient les deux constantes. La fonction est dérivable en $${s}$, de dérivée nulle, et la dimension est $2$.` : r`L'exposant tend vers $+\infty$ des **deux** côtés : la continuité impose que les deux constantes soient nulles. Il ne reste que la fonction nulle, et la dimension est $0$.`}`];
},
reguliere: () => {
const m = rnd(1, 9), n = rnd(-5, 5, [0]), p = Math.random() < 0.5;
return [`(t^2 + ${m})y' = ${lin([[n, p ? 'ty' : 'y']])}`, r`Le coefficient $t^2 + ${m}$ ne s'annule jamais. L'équation équivaut à $y' = \frac{${lin([[n, p ? 't' : '']])}}{t^2 + ${m}}\,y$, linéaire, à coefficient continu sur $\mathbb{R}$ : il n'y a aucun raccordement à faire, et la dimension est $1$.`];
}
};
const [eq, sol] = cas[pick([['puissance', 'puissance', 'facteur', 'cube'], ['puissance', 'facteur', 'carre', 'carre', 'reguliere'], ['puissance', 'puissance', 'facteur', 'cube']][d])]();
return exo({
title: 'Dimension de l\'espace des solutions après raccordement', skill: 'Étudier un raccordement en un point singulier',
statement: r`On cherche les fonctions $y$ dérivables sur $\mathbb{R}$ **tout entier** et vérifiant $${eq}$ pour tout réel $t$.

**Quelle est la dimension de cet espace vectoriel de solutions ?**`,
answer: String(d), placeholder: '0, 1, 2…',
hint1: r`Le coefficient de $y'$ s'annule-t-il ? Si oui, résoudre d'abord de part et d'autre de ce point, avec deux constantes différentes $C$ et $D$.`, hint2: r`Pour quelles constantes la fonction obtenue est-elle continue, puis dérivable, au point singulier ? Étudier chaque côté séparément.`,
solution: r`${sol}

Sans calcul, la dimension $1$ n'est garantie que pour une équation $y' + a(t)y = 0$ avec $a$ continue sur tout l'intervalle.`
});
};
const edoCritique = (juste) => {
const a = rnd(-4, 4, [0, 1]), l = rnd(-5, 5, [0]), b = a * l, y0 = rnd(-6, 6, [l, 0, b]), bad = rnd(1, 3), C = y0 - l;
const l2 = bad === 2 ? b : l, C2 = bad === 3 ? y0 : y0 - l2, ex = expo(bad === 1 ? a : -a), eq = r`y' ${a < 0 ? '-' : '+'} ${lin([[Math.abs(a), 'y']])}`;
return critique({
titre: 'équation du premier ordre', enonce: r`Résoudre $${eq} = ${b}$ avec $y(0) = ${y0}$.`,
etapes: [r`Les solutions de l'équation homogène $${eq} = 0$ sont les fonctions $t \mapsto C${ex}$, avec $C \in \mathbb{R}$.`,
r`La fonction constante égale à $${l2}$ est une solution particulière de l'équation complète.`,
bad === 3 ? r`On détermine $C$ avec la solution de l'équation homogène : $y(0) = ${y0}$ donne $C = ${y0}$.` : r`Les solutions sont donc $t \mapsto ${l2} + C${ex}$, et $y(0) = ${y0}$ donne $C = ${C2}$.`,
r`La solution cherchée est $t \mapsto ${l2} ${C2 < 0 ? '-' : '+'} ${Math.abs(C2) === 1 ? '' : Math.abs(C2)}${ex}$.`],
fausse: bad,
pourquoi: [r`La dérivée de $t \mapsto ${expo(a)}$ est $${lin([[a, expo(a)]])}$ : cette fonction vérifie $y' = ${lin([[a, 'y']])}$ et non $y' = ${lin([[-a, 'y']])}$.`,
r`Pour une fonction constante, $y' = 0$ : il reste $${lin([[a, 'y']])} = ${b}$, donc $y = ${l}$ et non $${b}$.`,
r`La condition initiale porte sur la solution de l'équation **complète**, pas sur celle de l'équation homogène. Il fallait d'abord ajouter la solution particulière.`][bad - 1],
correction: r`Les solutions sont $t \mapsto ${l} + C${expo(-a)}$. La condition $y(0) = ${y0}$ donne $C = ${y0} - ${par(l)} = ${C}$. La solution est $t \mapsto ${l} ${C < 0 ? '-' : '+'} ${Math.abs(C) === 1 ? '' : Math.abs(C)}${expo(-a)}$.`,
indice: 'Contrôler chaque étape en reportant la fonction proposée dans l\'équation.', indice2: 'L\'ordre compte : équation homogène, solution particulière, solution générale, et seulement alors la condition initiale.',
juste: juste === true ? { demande: r`La bonne solution s'écrit $y(t) = \ell + Ce^{${lin([[-a, 't']])}}$. **Donner le couple $(\ell ; C)$.**`, answer: rep([l, C]), placeholder: '(ℓ ; C)' } : null
});
};
const edoRectifier = () => edoCritique(true);
const edoPerdue = () => {
const A = rnd(-5, 5, [0]), [k, g, G1, rhs, en0] = pick([[1, '', 't', 'y^2', 0], [2, 't', 't^2', 'ty^2', 0], [3, 't^2', 't^3', 't^2y^2', 0], [1, r`\cos t`, r`\sin t`, r`y^2\cos t`, 0], [-1, r`\sin t`, r`\cos t`, r`y^2\sin t`, 1], [1, 'e^{t}', 'e^{t}', 'e^{t}y^2', 1]]);
const a = k * A, P = lin([[A, G1]]), D = lin([[a, g]]), bad = rnd(1, 4), v = rnd(0, 1), fin = 'chacune sur un intervalle maximal où elle est définie';
const juste3 = r`On isole $y$ : $y = \frac{-1}{${P} + K}$, là où ce dénominateur ne s'annule pas.`;
const e2 = bad !== 2 ? r`-\frac{1}{y} = ${P} + K` : v ? r`\frac{1}{y} = ${P} + K` : r`\ln(y^2) = ${P} + K`;
return critique({
titre: 'équation à variables séparables', enonce: r`Déterminer toutes les solutions maximales de $y' = ${lin([[a, rhs]])}$.`,
etapes: [bad === 1 ? r`Soit $y$ une solution. On divise par $y^2$ : $\frac{y'}{y^2} = ${D}$.` : r`La fonction nulle est solution. Par le théorème de Cauchy-Lipschitz, une autre solution ne s'annule jamais. On peut donc la diviser par $y^2$ : $\frac{y'}{y^2} = ${D}$.`,
r`On intègre l'égalité précédente : il existe un réel $K$ tel que $${e2}$.`,
bad === 2 ? (v ? r`On isole $y$ : $y = \frac{1}{${P} + K}$, là où ce dénominateur ne s'annule pas.` : r`On isole $y$ : $y = e^{(${P} + K)/2}$ ou $y = -e^{(${P} + K)/2}$.`)
: bad === 3 ? (v ? r`On isole $y$ : $y = \frac{-1}{${P}} + K$, là où ce dénominateur ne s'annule pas.` : r`On isole $y$ : $y = \frac{1}{${P} + K}$, là où ce dénominateur ne s'annule pas.`) : juste3,
bad === 1 ? `Les solutions maximales sont exactement les fonctions de cette forme, avec $K \\in \\mathbb{R}$, ${fin}.` : bad === 4 ? r`Les solutions maximales sont donc la fonction nulle et les fonctions de cette forme, avec $K \in \mathbb{R}$, toutes définies sur $\mathbb{R}$.` : `Les solutions maximales sont donc la fonction nulle et les fonctions de cette forme, avec $K \\in \\mathbb{R}$, ${fin}.`],
fausse: bad,
pourquoi: [r`On ne peut diviser par $y^2$ que si $y$ ne s'annule pas. Or la fonction nulle est solution : on vient de la perdre.`,
v ? r`La dérivée de $\frac{1}{y}$ est $-\frac{y'}{y^2}$ : une primitive de $\frac{y'}{y^2}$ est donc $-\frac{1}{y}$.` : r`La dérivée de $\ln(y^2)$ est $\frac{2y'}{y}$, et non $\frac{y'}{y^2}$ : une primitive de $\frac{y'}{y^2}$ est $-\frac{1}{y}$.`,
v ? r`L'inverse d'une somme n'est pas la somme des inverses : la constante $K$ reste au dénominateur.` : r`Le signe a été perdu : si $-\frac{1}{y} = ${P} + K$, alors $\frac{1}{y} = -(${P} + K)$.`,
r`Certaines de ces fonctions ne sont pas définies partout : pour $K = ${en0 ? -A : 0}$, le dénominateur $${P} + K$ s'annule en $t = 0$. Une solution maximale n'est pas toujours définie sur $\mathbb{R}$.`][bad - 1],
correction: r`La fonction nulle est solution. Comme $y \mapsto y^2$ est dérivable à dérivée continue, une autre solution ne prend jamais la valeur $0$ (Cauchy-Lipschitz). On peut alors diviser : $-\frac{1}{y} = ${P} + K$. Les solutions maximales sont la fonction nulle **et** les fonctions $t \mapsto \frac{-1}{${P} + K}$, chacune sur un intervalle maximal où son dénominateur ne s'annule pas.`,
indice: 'À chaque étape : a-t-on le droit de faire cette opération, et le calcul est-il juste ?', indice2: 'Un diviseur ne doit pas s\'annuler. Une primitive se contrôle en dérivant. Un ensemble de définition se contrôle avec une valeur particulière de $K$.'
});
};
const edoManque = () => manque([
{ s: r`$y$ est dérivable sur une partie $D$ de $\mathbb{R}$ et $y'(t) = 0$ pour tout $t \in D$.`, c: r`$y$ est constante sur $D$.`, h: [r`$D$ est un intervalle.`, r`$D$ est une partie ouverte.`, r`$D$ est une partie bornée.`, r`$y$ est bornée sur $D$.`],
f: [
r`Un ouvert peut être en plusieurs morceaux : sur $\mathbb{R}^*$, une fonction peut valoir $1$ d'un côté et $-1$ de l'autre, avec une dérivée nulle.`,
r`Une partie bornée peut être en deux morceaux, comme $]-1 ; 0[ \cup ]0 ; 1[$ : la fonction peut y prendre deux valeurs différentes.`,
r`La fonction égale à $1$ pour $t > 0$ et à $-1$ pour $t < 0$ est bornée, de dérivée nulle, et elle n'est pas constante sur $\mathbb{R}^*$.`
],
p: r`Sur un intervalle, on applique les accroissements finis entre deux points. Sur $\mathbb{R}^*$, la fonction égale à $1$ pour $t > 0$ et à $-1$ pour $t < 0$ a une dérivée nulle, est bornée, et n'est pas constante.` },
{ s: r`$g$ est définie sur $\mathbb{R}$. Deux solutions de $y' = g(y)$ sur $\mathbb{R}$ sont égales en $t_0$.`, c: 'Ces deux solutions sont égales partout.', h: [r`$g$ est dérivable et sa dérivée est continue.`, r`$g$ est continue.`, r`$g$ est positive.`, r`$g$ est continue et bornée.`],
f: [
r`La continuité donne l'existence des solutions, pas l'unicité : $y' = 2\sqrt{|y|}$ avec $y(0) = 0$ a plusieurs solutions.`,
r`Le signe de $g$ ne suffit pas : $2\sqrt{|y|}$ est positif, et $y' = 2\sqrt{|y|}$ avec $y(0) = 0$ a plusieurs solutions.`,
r`Borner $g$ n'assure pas l'unicité. Prenez pour $g(y)$ le plus petit des nombres $2\sqrt{|y|}$ et $1$ : deux solutions nulles en $0$ sont encore différentes ensuite.`
],
p: r`C'est l'hypothèse du théorème de Cauchy-Lipschitz. La continuité ne suffit pas : $y' = 2\sqrt{|y|}$ avec $y(0) = 0$ a pour solutions la fonction nulle, et la fonction égale à $t^2$ pour $t \ge 0$ et à $0$ pour $t \le 0$. Remplacer le second membre par le plus petit des nombres $2\sqrt{|y|}$ et $1$, positif, continu et borné, n'y change rien : la nouvelle équation a encore deux solutions, nulles avant $0$ et différentes après.` },
{ s: r`$m$ est une racine réelle de l'équation caractéristique $ar^2 + br + c = 0$.`, c: r`L'équation $ay'' + by' + cy = e^{mt}$ a une solution de la forme $\lambda te^{mt}$.`, h: [r`$m$ est une racine simple.`, r`$m$ est une racine double.`, r`$m$ n'est pas nul.`, r`$a$, $b$ et $c$ sont positifs.`],
f: [
r`Dans ce cas, $te^{mt}$ est déjà solution de l'équation homogène : le premier membre s'annule et ne peut pas donner $e^{mt}$.`,
r`$m$ peut être non nul et racine double : pour $y'' + 2y' + y = e^{-t}$, la fonction $\lambda te^{-t}$ ne convient pas.`,
r`Les signes ne décident pas de la multiplicité : pour $y'' + 2y' + y = e^{-t}$, tous les coefficients sont positifs, et $\lambda te^{-t}$ ne convient pas.`
],
p: r`On cherche $\lambda t^ke^{mt}$, où $k$ est la multiplicité de $m$. Pour une racine double, $te^{mt}$ est déjà solution de l'équation homogène : il faut prendre $\lambda t^2e^{mt}$.` },
{ s: r`$\lambda$ et $\omega_0$ sont réels, avec $\omega_0 > 0$. La fonction $x$ est une solution quelconque de $x'' + 2\lambda x' + \omega_0^2x = 0$.`, c: r`$x(t) \to 0$ quand $t \to +\infty$.`, h: [r`$\lambda > 0$`, r`$\lambda \neq 0$`, r`$\lambda < \omega_0$`, r`$\lambda^2 = \omega_0^2$`],
f: [
r`Cette condition laisse passer les valeurs négatives : les solutions peuvent alors devenir de plus en plus grandes.`,
r`Cette condition laisse passer $\lambda = 0$ : $\cos(\omega_0t)$ est alors solution et ne tend pas vers $0$.`,
r`Cette égalité laisse passer $\lambda = -\omega_0$ : $e^{\omega_0t}$ est alors solution et tend vers $+\infty$.`
],
p: r`Si $\lambda > 0$, les deux racines caractéristiques ont une partie réelle strictement négative : leur somme est $-2\lambda$ et leur produit $\omega_0^2$. Pour $\lambda = 0$, $\cos(\omega_0t)$ ne tend pas vers $0$. Pour $\lambda < 0$, il y a des solutions non bornées.` }
], 'Chercher un exemple où la conclusion est fausse, puis regarder quelle hypothèse il ne vérifie pas.', 'Une hypothèse trop faible laisse passer un contre-exemple : tester chaque proposition sur les exemples du cours.');
const edoJuger = (n) => juger({
titre: 'Équations différentielles : juger des affirmations', sujet: r`$a$ et $b$ désignent des fonctions continues sur un intervalle $I$, et $(E)$ l'équation $y' + a(t)y = b(t)$.`,
indice: 'Pour chaque affirmation, chercher le théorème du cours, ou un exemple simple qui la contredit.', indice2: 'L\'ensemble des solutions d\'une équation homogène est un espace vectoriel ; avec un second membre, ce n\'est plus le cas.'
}, [
[r`La différence de deux solutions de $(E)$ est solution de l'équation homogène.`, r`On soustrait les deux égalités : les seconds membres $b(t)$ se simplifient.`],
[r`Si $y_1$ et $y_2$ sont solutions de $(E)$, alors $\frac{y_1 + y_2}{2}$ aussi.`, r`Le second membre obtenu est $\frac{b + b}{2} = b$ : les solutions forment un espace affine.`],
[r`Pour $t_0 \in I$ et $y_0 \in \mathbb{R}$, une seule solution de $(E)$ vérifie $y(t_0) = y_0$.`, r`C'est le théorème de structure : $a$ et $b$ sont continues sur l'intervalle $I$.`],
[r`Toutes les solutions de $y'' + 4y = 0$ sont bornées sur $\mathbb{R}$.`, r`Ce sont les fonctions $A\cos(2t) + B\sin(2t)$, majorées en valeur absolue par $|A| + |B|$.`],
[r`Une solution non nulle de $y' + a(t)y = 0$ ne s'annule jamais.`, r`Elle s'écrit $Ce^{-A(t)}$ avec $C \neq 0$, et une exponentielle n'est jamais nulle.`]
], [
[r`Si $b$ n'est pas la fonction nulle, la somme de deux solutions de $(E)$ est encore solution de $(E)$.`, r`Le second membre obtenu est $2b(t)$, différent de $b(t)$ dès que $b(t) \neq 0$.`],
[r`Toute solution maximale de $y' = y^2$ est définie sur $\mathbb{R}$.`, r`La solution égale à $1$ en $0$ est $t \mapsto \frac{1}{1 - t}$, définie seulement sur $]-\infty ; 1[$.`],
[r`Les solutions sur $\mathbb{R}$ de $ty' = 2y$ forment une droite vectorielle.`, r`On peut choisir $Ct^2$ à droite de $0$ et $Dt^2$ à gauche : la dimension est $2$.`],
[r`La fonction nulle est la seule solution de $y'' + y = 0$ telle que $y(0) = y(\pi) = 0$.`, r`Toutes les fonctions $\lambda\sin t$ conviennent : ces deux conditions ne sont pas des conditions initiales.`],
[r`Toutes les solutions de $y'' + y = \cos t$ sont bornées sur $\mathbb{R}$.`, r`$t \mapsto \frac{t}{2}\sin t$ est une solution non bornée : c'est une résonance.`],
[r`Pour toutes matrices carrées $A$ et $B$ de même taille, $e^{A + B} = e^Ae^B$.`, r`Il suffit que $A$ et $B$ commutent, mais l'égalité est fausse en général.`]
], n);
const edoOrdre = () => pick([
() => preuve('solutions de l\'équation homogène', r`Soit $I$ un intervalle, $a$ continue sur $I$, $A$ une primitive de $a$ et $y$ une solution de $y' + a(t)y = 0$ sur $I$. On veut démontrer que $y = Ce^{-A}$, avec $C$ constante.`, [
r`On pose $z = ye^{A}$. Cette fonction est dérivable sur $I$, comme produit de fonctions dérivables.`,
r`On calcule la dérivée de $z$ : $z' = y'e^{A} + ay\,e^{A} = (y' + ay)e^{A}$.`,
r`Dans cette dérivée, la parenthèse est nulle car $y$ est solution. Donc $z' = 0$.`,
r`Une fonction de dérivée nulle sur un **intervalle** est constante : il existe $C$ tel que $z = C$.`,
r`On remplace $z$ par son expression : $ye^{A} = C$, donc $y = Ce^{-A}$.`
], r`On multiplie par $e^{A}$ pour faire apparaître la dérivée d'un produit. L'hypothèse « intervalle » sert à un seul endroit : dérivée nulle, donc fonction constante.`),
() => preuve('structure de l\'ensemble des solutions', r`Soit $y_p$ une solution de $(E) : y' + a(t)y = b(t)$. On veut démontrer que les solutions de $(E)$ sont exactement les fonctions $y_p + h$, où $h$ est solution de l'équation homogène.`, [
r`Soit $y$ une solution quelconque de $(E)$. On a donc deux égalités : $y' + ay = b$ et $y_p' + ay_p = b$.`,
r`On soustrait ces deux égalités : $(y - y_p)' + a(y - y_p) = 0$.`,
r`Donc $h = y - y_p$ est solution de l'équation homogène, et $y = y_p + h$. Un premier sens est démontré.`,
r`Pour l'autre sens, on part d'une solution $h$ de l'équation homogène et on calcule $(y_p + h)' + a(y_p + h)$.`,
r`Par linéarité, cette expression est égale à $(y_p' + ay_p) + (h' + ah) = b$ : $y_p + h$ est bien solution de $(E)$.`
], 'Les deux sens sont nécessaires. Le premier dit qu\'il n\'y a pas d\'autre solution, le second que toutes ces fonctions conviennent.'),
() => preuve('solutions d\'un système linéaire', r`Soit $A \in \mathcal{M}_n(\mathbb{R})$ et $Y$ une solution de $Y' = AY$ sur $\mathbb{R}$. On veut démontrer que $Y(t) = e^{tA}Y(0)$.`, [
r`On pose $Z(t) = e^{-tA}Y(t)$.`,
r`On dérive ce produit : $Z'(t) = -Ae^{-tA}Y(t) + e^{-tA}Y'(t)$.`,
r`On remplace $Y'(t)$ par $AY(t)$. Comme $A$ et $e^{-tA}$ commutent, les deux termes s'annulent : $Z'(t) = 0$.`,
r`Donc $Z$ est constante, égale à $Z(0) = Y(0)$ : $e^{-tA}Y(t) = Y(0)$.`,
r`On multiplie cette dernière égalité à gauche par $e^{tA}$, inverse de $e^{-tA}$ : $Y(t) = e^{tA}Y(0)$.`
], r`C'est la même idée que pour $y' + ay = 0$ : on multiplie par l'inverse de la solution attendue, et on montre que le résultat est constant.`)
])();
const edoCritiqueRegime = () => {
const [m, k] = pick([[1, 4], [1, 9], [1, 16], [1, 25], [2, 8], [2, 18], [3, 12], [4, 9], [2, 32], [5, 20], [4, 25], [3, 27], [1, 36], [2, 50], [9, 16]]), c = 2 * Math.sqrt(m * k);
return exo({
title: 'Amortissement critique', skill: 'Discuter une équation du second ordre selon un paramètre',
statement: r`Un ressort avec frottement vérifie $${lin([[m, "x''"]])} + cx' + ${k}x = 0$, avec $c > 0$. Quand $c$ est petit, il oscille ; quand $c$ est grand, il revient à l'équilibre sans osciller.

**Quelle est la plus petite valeur de $c$ pour laquelle il n'oscille plus ?**`,
answer: String(c), placeholder: 'Un entier',
hint1: 'Écrire l\'équation caractéristique et son discriminant en fonction de $c$.', hint2: 'Il y a des oscillations si et seulement si les racines ne sont pas réelles, donc si le discriminant est strictement négatif.',
solution: r`L'équation caractéristique est $${lin([[m, 'r^2']])} + cr + ${k} = 0$, de discriminant $\Delta = c^2 - 4 \times ${m} \times ${k} = c^2 - ${4 * m * k}$.

Il y a des oscillations si et seulement si $\Delta < 0$. Comme $c > 0$, cela équivaut à $c < \sqrt{${4 * m * k}} = ${c}$.

Pour $c = ${c}$, la racine est double : c'est le régime critique, sans oscillation.`
});
};
const edoSysteme = () => {
let a, b, p, q, c1, c2, A, X0;
do {
a = rnd(-3, 4, [0]); b = rnd(-3, 4, [0, a]); p = rnd(-2, 2); q = rnd(-2, 2, [0]); c1 = rnd(-3, 3, [0]); c2 = rnd(-3, 3, [0]); const w = p * q + 1;
A = [[a * w - b * p * q, q * (b - a)], [p * w * (a - b), b * w - a * p * q]]; X0 = [c1 + c2 * q, c1 * p + c2 * w];
} while (A.flat().some((x) => !x || Math.abs(x) > 15));
const eq = (l) => lin([[l[0], 'x'], [l[1], 'y']]);
return exo({
title: 'Système différentiel avec conditions initiales', skill: 'Diagonaliser pour résoudre un système',
statement: r`Les fonctions $x$ et $y$ vérifient
$$\begin{cases} x' = ${eq(A[0])} \\ y' = ${eq(A[1])} \end{cases} \qquad \text{avec } x(0) = ${X0[0]} \text{ et } y(0) = ${X0[1]}.$$

On admet que $x(t) = \alpha ${expo(a)} + \beta ${expo(b)}$. **Donner le couple $(\alpha ; \beta)$.**`,
answer: rep([c1, c2 * q]), placeholder: '(α ; β)',
hint1: r`On peut diagonaliser la matrice du système, ou écrire deux conditions sur $\alpha$ et $\beta$ en $t = 0$.`, hint2: r`La première équation du système donne $x'(0)$. Or $x'(0) = ${lin([[a, r`\alpha`], [b, r`\beta`]])}$ et $x(0) = \alpha + \beta$.`,
solution: r`La matrice du système a pour valeurs propres $${a}$ et $${b}$ (trace $${a + b}$, déterminant $${a * b}$), ce qui explique la forme donnée.

En $t = 0$ : $\alpha + \beta = ${X0[0]}$. La première équation donne $x'(0) = ${par(A[0][0])} \times ${par(X0[0])} + ${par(A[0][1])} \times ${par(X0[1])} = ${a * c1 + b * c2 * q}$, donc $${lin([[a, r`\alpha`], [b, r`\beta`]])} = ${a * c1 + b * c2 * q}$.

On résout ces deux équations : $\alpha = ${c1}$ et $\beta = ${c2 * q}$.`
});
};
const edoSecondMembre = () => {
const m = rnd(-3, 3, [0]), dbl = Math.random() < 0.4, s = dbl ? m : rnd(-4, 4, [m, 0]), la = rnd(-4, 4, [0]), b = -(m + s), c = m * s, k = dbl ? 2 * la : la * (m - s), e = dbl ? 2 : 1;
return exo({
title: 'Second membre exponentiel et racine caractéristique', skill: 'Adapter la forme de la solution particulière à la multiplicité',
statement: r`L'équation $${lin([[1, "y''"], [b, "y'"], [c, 'y']])} = ${lin([[k, expo(m)]])}$ a une solution particulière de la forme $y_p(t) = \lambda t^n${expo(m)}$, avec $\lambda \in \mathbb{R}$ et $n \in \{0 ; 1 ; 2\}$.

**Donner le couple $(\lambda ; n)$.**`,
answer: rep([la, e]), placeholder: '(λ ; n)',
hint1: r`Chercher les racines de l'équation caractéristique et regarder si $${m}$ en est une.`, hint2: r`L'exposant $n$ est la multiplicité de $${m}$ comme racine caractéristique. Il reste ensuite à reporter $y_p$ dans l'équation.`,
solution: r`L'équation caractéristique $${lin([[1, 'r^2'], [b, 'r'], [c, '']])} = 0$ ${dbl ? r`a une racine double : $${m}$. Donc $n = 2$.` : r`a pour racines $${m}$ et $${s}$. Le nombre $${m}$ est racine **simple**, donc $n = 1$.`}

${dbl ? r`Avec $y_p = \lambda t^2${expo(m)}$, les termes en $t^2$ et en $t$ disparaissent. Il reste $2\lambda ${expo(m)}$, donc $2\lambda = ${k}$.` : r`Avec $y_p = \lambda t${expo(m)}$, les termes en $t$ disparaissent. Il reste $\lambda(2 \times ${par(m)}${b ? ` ${pm(b)}` : ''})${expo(m)}$, donc $${lin([[m - s, r`\lambda`]])} = ${k}$.`}

$(\lambda ; n) = ${cpl([la, e])}$.`
});
};
const fois = (A, B) => A.map((l) => B[0].map((_, j) => l.reduce((s, x, k) => s + x * B[k][j], 0)));
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_capes-01'(tier) {
return tire(tier, {
1: [edoCoef, edoCafe, edoInverse],
2: [edoVariation, edoPolynome, edoFigure, edoCritique],
3: [edoRaccord, edoCritique, edoPerdue, edoManque, () => edoJuger(4), edoOrdre],
4: [edoCritiqueRegime, edoSysteme, edoSecondMembre, edoRectifier, () => edoJuger(5), edoOrdre]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["capes-01"] = "4a2ea8";
