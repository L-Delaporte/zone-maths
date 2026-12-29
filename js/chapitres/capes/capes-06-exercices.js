// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsCapes.js, js/complementsCapesB.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
gen_capes_06(t) {
if (this._cp_static()) return null;
const C = 'capes-06';
if (t === 1) {
if (Math.random() < 0.3) {
const kg = this.randChoice(['inf', 'zero', 'shift']);
const c0 = this.randNonZero(-9, 9);
if (kg === 'zero') {
const q = this.randInt(2, 6);
return this.makeExact(C, 1, 'Intégrale généralisée en une borne finie',
'Calculer une intégrale généralisée par passage à la limite',
`Calculer $\\displaystyle \\int_0^1 \\frac{${c0}}{t^{1/${q}}}\\,dt$.`,
this._cp_q(c0 * q, q - 1),
'Calcule l\'intégrale sur $[x ; 1]$ avec $0 \\lt x \\lt 1$, puis fais tendre $x$ vers $0$.',
`Une primitive de $t^{-1/${q}}$ est $${this.frac(q, q - 1)}\\,t^{${this.frac(q - 1, q)}}$.`,
`Pour $0 \\lt x \\lt 1$, $\\int_{x}^{1} \\frac{${c0}}{t^{1/${q}}}\\,dt = ${c0 === 1 ? '' : `${this.paren(c0)} \\times `}${this.frac(q, q - 1)}\\left(1 - x^{${this.frac(q - 1, q)}}\\right)$, qui tend vers $${this.frac(c0 * q, q - 1)}$ quand $x \\to 0^+$. La limite est finie, donc l'intégrale converge.`);
}
const p0 = this.randInt(2, 7);
const shifted = kg === 'shift';
const base = shifted ? '(1 + t)' : 't';
const lo = shifted ? 0 : 1;
const upX = `${shifted ? '(1 + x)' : 'x'}^{${1 - p0}}`;
const limFac = p0 === 2 ? (c0 === 1 ? `1 - ${upX}` : `\\left(1 - ${upX}\\right)`) : `\\frac{1 - ${upX}}{${p0 - 1}}`;
return this.makeExact(C, 1, 'Intégrale généralisée sur un intervalle non borné',
'Calculer une intégrale généralisée par passage à la limite',
`Calculer $\\displaystyle \\int_${lo}^{+\\infty} \\frac{${c0}}{${base}^{${p0}}}\\,dt$.`,
this._cp_q(c0, p0 - 1),
`Calcule l'intégrale sur $[${lo} ; x]$, puis fais tendre $x$ vers $+\\infty$.`,
`Une primitive de $${base}^{-${p0}}$ est $${p0 === 2 ? `-${base}^{-1}` : `\\frac{${base}^{${1 - p0}}}{${1 - p0}}`}$.`,
`Pour $x > ${lo}$, $\\int_${lo}^{x} \\frac{${c0}}{${base}^{${p0}}}\\,dt = ${c0 === 1 ? '' : `${this.paren(c0)} \\times `}${limFac}$, qui tend vers $${this.frac(c0, p0 - 1)}$ quand $x \\to +\\infty$ : la limite est finie, donc l'intégrale converge.`);
}
const p = this.randInt(2, 6); const c = this.randNonZero(-5, 5);
const co = (k) => (k === 1 ? '' : k === -1 ? '-' : String(k));
const shift = this.randInt(0, 1) === 1;
if (shift) {
return this.makeExact(C, 1, 'Limite d\'une somme de Riemann',
'Reconnaître une somme de Riemann',
`Calculer $\\displaystyle \\lim_{n \\to +\\infty} \\frac{1}{n}\\sum_{k=1}^{n} ${c === 1 ? '' : c === -1 ? '-' : c}\\left(1 + \\frac{k}{n}\\right)^{${p}}$.`,
this._cp_q(c * (2 ** (p + 1) - 1), p + 1),
'$\\frac{1}{n}\\sum_{k=1}^n f\\left(\\frac{k}{n}\\right) \\to \\int_0^1 f$ pour $f$ continue sur $[0 ; 1]$.',
`Ici $f(x) = ${c === 1 ? '' : c === -1 ? '-' : c}(1 + x)^{${p}}$.`,
`C'est une somme de Riemann de $x \\mapsto ${c === 1 ? '' : c === -1 ? '-' : c}(1 + x)^{${p}}$, continue sur $[0 ; 1]$ : la limite vaut $${c === 1 ? '' : c === -1 ? '-' : c}\\int_0^1 (1 + x)^{${p}}\\,dx = ${this.paren(c)} \\times \\frac{2^{${p + 1}} - 1}{${p + 1}} = ${this.frac(c * (2 ** (p + 1) - 1), p + 1)}$.`);
}
return this.makeExact(C, 1, 'Limite d\'une somme de Riemann',
'Reconnaître une somme de Riemann',
`Calculer $\\displaystyle \\lim_{n \\to +\\infty} \\sum_{k=1}^{n} ${c < 0 ? '-' : ''}\\frac{${co(Math.abs(c))}k^{${p}}}{n^{${p + 1}}}$.`,
this._cp_q(c, p + 1),
'Factorise par $\\frac{1}{n}$ pour faire apparaître $\\left(\\frac{k}{n}\\right)^p$.',
`La somme vaut $\\frac{1}{n}\\sum_{k=1}^n ${co(c)}\\left(\\frac{k}{n}\\right)^{${p}}$.`,
`$\\sum_{k=1}^{n} ${c < 0 ? '-' : ''}\\frac{${co(Math.abs(c))}k^{${p}}}{n^{${p + 1}}} = \\frac{1}{n}\\sum_{k=1}^n f\\left(\\frac{k}{n}\\right)$ avec $f(x) = ${co(c)}x^{${p}}$ continue, d'où la limite $\\int_0^1 ${co(c)}x^{${p}}\\,dx = ${this.frac(c, p + 1)}$.`);
}
if (t === 2) {
if (Math.random() < 0.35) {
const k = this.randInt(1, 9);
if (this.randInt(0, 1) === 1) {
return this.makeExact(C, 2, 'Seuil de convergence d\'une intégrale généralisée',
'Déterminer la nature d\'une intégrale généralisée par équivalent',
`Déterminer le plus petit entier naturel $\\alpha$ pour lequel $\\displaystyle \\int_1^{+\\infty} \\frac{${this.pow('t', k)}}{1 + t^{\\alpha}}\\,dt$ converge.`,
String(k + 2),
'Pour $\\alpha > 0$, cherche un équivalent positif de l\'intégrande en $+\\infty$.',
`L'intégrande est équivalent à $t^{${k} - \\alpha}$ ; compare à $\\int_1^{+\\infty}\\frac{dt}{t^{\\beta}}$.`,
`Pour $\\alpha = 0$, l'intégrande vaut $\\frac{${this.pow('t', k)}}{2}$ et l'intégrale diverge. Pour $\\alpha > 0$, l'intégrande, positif, est équivalent à $t^{${k} - \\alpha}$ en $+\\infty$ : l'intégrale converge si et seulement si $\\alpha - ${k} > 1$, soit $\\alpha > ${k + 1}$. Le plus petit entier convenable est $${k + 2}$.`,
{ instruction: 'Saisir un nombre entier.' });
}
const sinT = k === 1 ? '\\sin t' : `\\sin^{${k}} t`;
return this.makeExact(C, 2, 'Seuil de convergence d\'une intégrale généralisée',
'Déterminer la nature d\'une intégrale généralisée par équivalent',
`Déterminer le plus grand entier naturel $\\alpha$ pour lequel $\\displaystyle \\int_0^1 \\frac{${sinT}}{t^{\\alpha}}\\,dt$ converge.`,
String(k),
'Cherche un équivalent positif de l\'intégrande en $0$.',
`L'intégrande est équivalent à $t^{${k} - \\alpha}$ ; compare à $\\int_0^1\\frac{dt}{t^{\\beta}}$.`,
`Sur $]0 ; 1]$ l'intégrande est positif, équivalent à $t^{${k} - \\alpha}$ en $0$ : l'intégrale converge si et seulement si $\\alpha - ${k} \\lt 1$, soit $\\alpha \\lt ${k + 1}$. Le plus grand entier convenable est $${k}$.`,
{ instruction: 'Saisir un nombre entier.' });
}
const m = this.randInt(1, 10); const n = this.randInt(1, 10);
const num = this._cp_fact(m) * this._cp_fact(n); const den = this._cp_fact(m + n + 1);
return this.makeExact(C, 2, 'Intégrale de type Bêta',
'Intégrer par parties de façon répétée',
`Calculer $\\displaystyle I = \\int_0^1 ${this.pow('t', m)}${this.pow('(1 - t)', n)}\\,dt$.`,
this._cp_q(num, den),
`Intègre par parties en dérivant $${this.pow('(1 - t)', 'n')}$ : $I_{m,n} = \\frac{n}{m + 1}I_{m+1, n-1}$.`,
'On aboutit à $I_{m,n} = \\frac{m!\\,n!}{(m + n + 1)!}$.',
`Par parties, $I_{m,n} = \\left[\\frac{t^{m+1}}{m+1}(1 - t)^n\\right]_0^1 + \\frac{n}{m+1}I_{m+1,n-1} = \\frac{n}{m+1}I_{m+1,n-1}$, et $I_{m+n,0} = \\frac{1}{m+n+1}$. Donc $I = \\frac{${m}!\\,${n}!}{${m + n + 1}!} = ${this.frac(num, den)}$.`);
}
if (t === 3 && this.randInt(0, 2) === 0) {
const p = this.randInt(1, 6);
const c = this.randInt(1, 5);
const isSin = this.randInt(0, 1) === 1;
const ex = 2 * p + 1;
let wn = 1; let wd = 1;
const facts = [];
for (let j = 1; j <= p; j++) { wn *= 2 * j; wd *= 2 * j + 1; facts.push(`\\frac{${2 * j}}{${2 * j + 1}}`); }
const fn = isSin ? '\\sin' : '\\cos';
return this.makeExact(C, 3, 'Intégrales de Wallis',
'Établir et exploiter une relation de récurrence par intégration par parties',
`Calculer $\\displaystyle \\int_0^{\\pi/2} ${c === 1 ? '' : c}${fn}^{${ex}} t\\,dt$.`,
this._cp_q(c * wn, wd),
'Note $W_n = \\int_0^{\\pi/2} \\sin^n t\\,dt$ et écris $\\sin^{n+2} t = \\sin^{n+1} t \\cdot \\sin t$ pour intégrer par parties : tu obtiens une relation entre $W_{n+2}$ et $W_n$.',
isSin ? 'La relation est $W_{n+2} = \\frac{n+1}{n+2}W_n$ ; pour un exposant impair, on part de $W_1 = 1$.' : 'Le changement de variable $u = \\frac{\\pi}{2} - t$ ramène à $W_n$ ; ensuite, $W_{n+2} = \\frac{n+1}{n+2}W_n$ et $W_1 = 1$.',
`${isSin ? '' : `Le changement de variable $u = \\frac{\\pi}{2} - t$ donne $\\int_0^{\\pi/2} \\cos^{${ex}} t\\,dt = W_{${ex}}$. `}Par parties, $W_{n+2} = \\left[-\\sin^{n+1} t\\cos t\\right]_0^{\\pi/2} + (n+1)\\int_0^{\\pi/2} \\sin^n t\\cos^2 t\\,dt = (n+1)(W_n - W_{n+2})$, d'où $W_{n+2} = \\frac{n+1}{n+2}W_n$. Avec $W_1 = 1$ : $W_{${ex}} = ${p > 1 ? `${facts.join(' \\times ')} = ` : ''}${this.frac(wn, wd)}$, et l'intégrale vaut $${this.frac(c * wn, wd)}$.`);
}
if (t === 3) {
if (Math.random() < 0.4) {
const n = this.randInt(1, 6); const a = this.randInt(1, 6);
const ea = a === 1 ? '' : a;
const num = this._cp_fact(n); const den = a ** (n + 1);
return this.makeExact(C, 3, 'Dérivation sous le signe intégrale',
'Dériver une intégrale à paramètre',
`Pour $x > 0$, $G(x) = \\int_0^{+\\infty} e^{-xt}\\,dt = \\frac{1}{x}$. En dérivant sous le signe intégrale, calculer $\\displaystyle \\int_0^{+\\infty} ${this.pow('t', n)}e^{-${ea}t}\\,dt$.`,
this._cp_q(num, den),
'$\\frac{\\partial^k}{\\partial x^k}e^{-xt} = (-t)^k e^{-xt}$.',
`L'intégrale cherchée vaut $${n === 1 ? `-G'(${a})` : `(-1)^{${n}}G^{(${n})}(${a})`}$, avec $G^{(k)}(x) = \\frac{(-1)^k k!}{x^{k+1}}$.`,
`La domination $t^k e^{-xt} \\le t^k e^{-ct}$ sur tout $[c ; +\\infty[$, $c > 0$, justifie la dérivation : $G^{(k)}(x) = (-1)^k\\int_0^{+\\infty} t^k e^{-xt}\\,dt = \\frac{(-1)^k k!}{x^{k+1}}$. Pour $k = ${n}$ et $x = ${a}$ : $\\int_0^{+\\infty} ${this.pow('t', n)}e^{-${ea}t}\\,dt = \\frac{${n}!}{${a}^{${n + 1}}} = ${this.frac(num, den)}$.`);
}
const m = this.randInt(1, 12); const k = this.randInt(1, 5);
const num = (k % 2 ? -1 : 1) * this._cp_fact(k); const den = (m + 1) ** (k + 1);
return this.makeExact(C, 3, 'Dérivation sous le signe intégrale',
'Dériver une intégrale à paramètre',
`Pour $x > -1$, $F(x) = \\int_0^1 t^x\\,dt = \\frac{1}{x + 1}$. En dérivant sous le signe intégrale, calculer $\\displaystyle \\int_0^1 ${this.pow('t', m)}${k === 1 ? '\\ln t' : `(\\ln t)^{${k}}`}\\,dt$.`,
this._cp_q(num, den),
'$\\frac{\\partial^k}{\\partial x^k}t^x = (\\ln t)^k t^x$.',
`L'intégrale cherchée vaut $F^{(${k})}(${m})$, avec $F^{(k)}(x) = \\frac{(-1)^k k!}{(x+1)^{k+1}}$.`,
`La domination sur $[a ; b] \\subset ]-1 ; +\\infty[$ justifie la dérivation : $F^{(k)}(x) = \\int_0^1 (\\ln t)^k t^x\\,dt = \\frac{(-1)^k k!}{(x+1)^{k+1}}$. Pour $k = ${k}$ et $x = ${m}$ : $\\frac{${k % 2 ? '-' : ''}${this._cp_fact(k)}}{${m + 1}^{${k + 1}}} = ${this.frac(num, den)}$.`);
}
if (this.randInt(0, 1)) {
let a2; let b2;
do { a2 = this.randInt(1, 6); b2 = this.randInt(1, 6); } while (a2 === b2);
const isCos = this.randInt(0, 1) === 1;
const S = a2 * a2 + b2 * b2;
const nm = isCos ? a2 * a2 - b2 * b2 : 2 * a2 * b2;
const fn = isCos ? '\\cos' : '\\sin';
const arg = b2 === 1 ? 't' : `${b2}t`;
const expo = a2 === 1 ? 't' : `${a2}t`;
const Fx = isCos ? `\\frac{x}{x^2 + ${b2 * b2}}` : `\\frac{${b2}}{x^2 + ${b2 * b2}}`;
const dF = isCos ? `\\frac{${b2 * b2} - x^2}{(x^2 + ${b2 * b2})^2}` : `-\\frac{${2 * b2}x}{(x^2 + ${b2 * b2})^2}`;
return this.makeExact(C, 4, 'Intégrale oscillante et dérivation par rapport au paramètre',
'Dériver une intégrale généralisée à paramètre sous une hypothèse de domination',
`On admet que, pour tout $x > 0$, $F(x) = \\int_0^{+\\infty} e^{-xt}${fn}(${arg})\\,dt = ${Fx}$. En dérivant sous le signe intégrale, calculer $\\displaystyle \\int_0^{+\\infty} t\\,e^{-${expo}}${fn}(${arg})\\,dt$.`,
this._cp_q(nm, S * S),
'$\\frac{\\partial}{\\partial x}e^{-xt} = -t\\,e^{-xt}$ : l\'intégrale cherchée s\'exprime à l\'aide d\'une valeur de $F\'$.',
`L'intégrale cherchée vaut $-F'(${a2})$ ; dérive $F$ comme un quotient.`,
`Pour $x \\ge c > 0$, $\\left|t\\,e^{-xt}${fn}(${arg})\\right| \\le t\\,e^{-ct}$, intégrable sur $[0 ; +\\infty[$ : le théorème de dérivation sous le signe intégrale s'applique sur tout $[c ; +\\infty[$, donc sur $]0 ; +\\infty[$, et $F'(x) = -\\int_0^{+\\infty} t\\,e^{-xt}${fn}(${arg})\\,dt$. Or $F'(x) = ${dF}$. En $x = ${a2}$, l'intégrale vaut $-F'(${a2}) = ${this.frac(nm, S * S)}$.`);
}
const n = this.randInt(1, 9); const a = this.randInt(2, 9);
const num = this._cp_fact(n); const den = a ** (n + 1);
return this.makeExact(C, 4, 'Intégrale généralisée et fonction Gamma',
'Calculer une intégrale généralisée à l\'aide de $\\Gamma(n+1) = n!$',
`Calculer $\\displaystyle \\int_0^{+\\infty} ${this.pow('t', n)}e^{-${a === 1 ? '' : a}t}\\,dt$.`,
this._cp_q(num, den),
`Pose $u = ${a === 1 ? '' : a}t$.`,
'$\\int_0^{+\\infty} u^n e^{-u}\\,du = \\Gamma(n+1) = n!$.',
`L'intégrale converge : par croissances comparées, $${this.pow('t', n)}e^{-${a === 1 ? '' : a}t} \\le e^{-${a % 2 === 0 ? (a === 2 ? '' : a / 2) + 't' : (a === 1 ? '' : a) + 't/2'}}$ pour $t$ assez grand, et on conclut par comparaison de fonctions positives. Avec $u = ${a === 1 ? '' : a}t$ : $\\int_0^{+\\infty} ${this.pow('t', n)}e^{-${a === 1 ? '' : a}t}\\,dt = \\frac{\\Gamma(${n + 1})}{${a}^{${n + 1}}} = \\frac{${n}!}{${a ** (n + 1)}} = ${this.frac(num, den)}$.`);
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
const intGraphe = () => {
let y; do { y = [rnd(-2, 4)]; for (let i = 0; i < 5; i++) y.push(y[i] + rnd(-2, 2)); } while (y.some((v) => v < -3 || v > 4) || new Set(y).size < 3 || !y.some((v) => v < 0) || !y.some((v) => v > 0));
const P = plan(0, 5, Math.min(...y, 0) - 1, Math.max(...y, 1) + 1, 36), s = y.reduce((a, v, i) => a + v * (i % 5 ? 2 : 1), 0), tr = [0, 1, 2, 3, 4].map((i) => fr(y[i] + y[i + 1], 2));
return exo({
title: 'Intégrale lue sur un graphique', skill: 'Interpréter une intégrale comme une aire algébrique',
statement: r`La fonction $f$ est affine entre deux points marqués successifs.${svg(P.w, P.h, `Quadrillage d'unité 1. La ligne brisée joint les points ${y.map((v, i) => `(${i} ; ${v})`).join(', ')}.`, P.body + poly(y.map((v, i) => [P.X(i), P.Y(v)]), BLUE) + y.map((v, i) => dot(P.X(i), P.Y(v), BLUE)).join(''))}**Calculer $\int_0^5 f(t)\,\mathrm{d}t$.**

*Entier ou fraction irréductible.*`,
answer: ft(s, 2), placeholder: 'Un nombre', hint1: r`Découper $[0 ; 5]$ en cinq intervalles de longueur $1$.`, hint2: r`Sur un intervalle où $f$ est affine, l'intégrale est la longueur multipliée par la moyenne des deux valeurs extrêmes. Elle peut être négative.`,
solution: r`Sur chaque intervalle de longueur $1$, l'intégrale est la moyenne des deux valeurs aux bornes (aire algébrique d'un trapèze).

On trouve successivement $${tr.join(' ; ')}$.

La somme de ces cinq nombres est $${fr(s, 2)}$ (relation de Chasles). Les parties sous l'axe comptent négativement.`
});
};
const intMoyenne = () => {
const c = rnd(2, 4), a = 3 * rnd(-2, 3, [0]), b = 2 * rnd(-3, 3), d = rnd(-5, 5), m = a / 3 * c * c + b / 2 * c + d;
return exo({
title: 'Valeur moyenne d\'une fonction', skill: 'Appliquer la définition de la valeur moyenne',
statement: r`Soit $f(t) = ${lin([[a, 't^2'], [b, 't'], [d, '']])}$.

**Calculer la valeur moyenne de $f$ sur $[0 ; ${c}]$.**`,
answer: String(m), placeholder: 'Un entier', hint1: r`La valeur moyenne est l'intégrale divisée par la longueur de l'intervalle.`, hint2: r`Une primitive de $f$ est $F(t) = ${lin([[a / 3, 't^3'], [b / 2, 't^2'], [d, 't']])}$.`,
solution: r`Une primitive de $f$ est $F(t) = ${lin([[a / 3, 't^3'], [b / 2, 't^2'], [d, 't']])}$, et $F(0) = 0$.

La valeur moyenne est $\frac{1}{${c} - 0}\int_0^{\,${c}} f(t)\,\mathrm{d}t = \frac{F(${c})}{${c}} = \frac{${m * c}}{${c}} = ${m}$.

Comme $f$ est continue, elle prend cette valeur en au moins un point de l'intervalle.`
});
};
const intSubst = () => {
const n = rnd(2, 4), b = rnd(1, 3), a = rnd(1, 2), u1 = a * a + b, k = pick([1, 2, 4, 6]), p = k * (u1 ** (n + 1) - b ** (n + 1)), q = 2 * (n + 1);
return exo({
title: 'Intégrale avec changement de variable', skill: 'Choisir un changement de variable',
statement: r`**Calculer** $\displaystyle \int_0^{\,${a}} ${k === 1 ? '' : k}t\,${b ? `(t^2 + ${b})^${n}` : r`\left(t^2\right)^${n}`}\,\mathrm{d}t$.

*Entier ou fraction irréductible.*`,
answer: ft(p, q), placeholder: 'Un nombre', hint1: r`Poser $u = ${b ? `t^2 + ${b}` : 't^2'}$, sans oublier de changer les bornes.`, hint2: r`$\mathrm{d}u = 2t\,\mathrm{d}t$, donc $${k === 1 ? '' : k}t\,\mathrm{d}t = ${fr(k, 2) === '1' ? '' : fr(k, 2)}\,\mathrm{d}u$.`,
solution: r`On pose $u = ${b ? `t^2 + ${b}` : 't^2'}$ : c'est une fonction dérivable, de dérivée continue. Quand $t$ va de $0$ à $${a}$, $u$ va de $${b}$ à $${u1}$, et $${k === 1 ? '' : k}t\,\mathrm{d}t = ${fr(k, 2) === '1' ? '' : fr(k, 2)}\,\mathrm{d}u$.

L'intégrale vaut $${fr(k, 2) === '1' ? '' : fr(k, 2)}\int_{${b}}^{\,${u1}} u^${n}\,\mathrm{d}u = ${fr(k, 2) === '1' ? '' : r`${fr(k, 2)} \times `}\frac{${b ? `${u1}^${n + 1} - ${b}^${n + 1}` : `${u1}^${n + 1}`}}{${n + 1}} = ${fr(p, q)}$.`
});
};
const intParties = () => {
const a = rnd(-5, 5, [0]), b = rnd(-6, 6), x = b, y = a - b;
return exo({
title: 'Intégration par parties avec une exponentielle', skill: 'Intégrer par parties',
statement: r`L'intégrale $\displaystyle \int_0^{\,1} ${b ? `(${lin([[a, 't'], [b, '']])})` : lin([[a, 't']])}e^{t}\,\mathrm{d}t$ s'écrit $xe + y$, avec $x$ et $y$ entiers.

**Donner le couple $(x ; y)$.**`,
answer: rep([x + 0, y + 0]), placeholder: '(x ; y)', hint1: 'Dériver le polynôme et intégrer l\'exponentielle.', hint2: r`$\int_0^{\,1} u(t)v'(t)\,\mathrm{d}t = \left[u(t)v(t)\right]_0^{\,1} - \int_0^{\,1} u'(t)v(t)\,\mathrm{d}t$, avec $u(t) = ${lin([[a, 't'], [b, '']])}$ et $v(t) = e^t$.`,
solution: r`On pose $u(t) = ${lin([[a, 't'], [b, '']])}$ et $v'(t) = e^t$. Alors $u'(t) = ${a}$ et $v(t) = e^t$.

$\left[u(t)v(t)\right]_0^{\,1} = ${lin([[a + b, 'e'], [-b, '']])}$ et $\int_0^{\,1} u'(t)v(t)\,\mathrm{d}t = ${a === 1 ? '' : a === -1 ? '-' : a}(e - 1) = ${lin([[a, 'e'], [-a, '']])}$.

Par différence, l'intégrale vaut $${lin([[x, 'e'], [y, '']])}$, donc $(x ; y) = ${cpl([x, y + 0])}$.`
});
};
const intBornes = () => {
const n = rnd(1, 2), a = rnd(2, 6 - n), x = rnd(1, 5 - n), D = (t) => 1 + t ** n, A = x * x, B = a * x, p = 2 * x * D(B) - a * D(A), q = D(A) * D(B), f = n === 1 ? r`\frac{1}{1 + t}` : r`\frac{1}{1 + t^2}`;
return exo({
title: 'Dériver une intégrale par rapport à ses bornes', skill: 'Appliquer le théorème fondamental et la dérivée d\'une composée',
statement: r`Pour $x > 0$, on pose $\displaystyle F(x) = \int_{${a}x}^{x^2} ${f}\,\mathrm{d}t$.

**Calculer $F'(${x})$.**

*Entier ou fraction irréductible.*`,
answer: ft(p, q), placeholder: 'Un nombre', hint1: r`Si $\Phi$ est une primitive de la fonction $f$ à intégrer, alors $F(x) = \Phi(x^2) - \Phi(${a}x)$. Il n'est pas nécessaire de calculer $\Phi$.`, hint2: r`On dérive chaque terme comme une composée : $F'(x) = 2x\,f(x^2) - ${a}f(${a}x)$.`,
solution: r`La fonction $f : t \mapsto ${f}$ est continue sur $[0 ; +\infty[$ : elle a une primitive $\Phi$, et $F(x) = \Phi(x^2) - \Phi(${a}x)$.

Donc $F'(x) = 2x\,f(x^2) - ${a}f(${a}x)$.

En $${x}$ : $F'(${x}) = ${2 * x} \times \frac{1}{${D(A)}} - ${a} \times \frac{1}{${D(B)}} = ${fr(p, q)}$.`
});
};
const intEleve = () => {
const f = () => [rnd(1, 4), rnd(1, 4)]; let A, B, C; do { A = f(); B = f(); C = f(); } while ([[A, B], [A, C], [B, C]].some(([u, v]) => u.slice().sort().join() === v.slice().sort().join()));
const t = (n) => (n === 1 ? 't' : `t^${n}`), I = ([a, b]) => r`\int_0^{\,1} ${t(a)} \times ${t(b)}\,\mathrm{d}t`, w = ([a, b]) => (a + 1) * (b + 1);
return prevoir({
titre: 'intégrale d\'un produit', contexte: 'Voici deux réponses d\'un étudiant.', copies: [r`$${I(A)} = \frac{1}{${w(A)}}$`, r`$${I(B)} = \frac{1}{${w(B)}}$`],
demande: r`Que répondrait-il pour $${I(C)}$ ?`, answer: `1/${w(C)}`, placeholder: 'Une fraction', indice: r`Calculer séparément $\int_0^{\,1} ${t(A[0])}\,\mathrm{d}t$ et $\int_0^{\,1} ${t(A[1])}\,\mathrm{d}t$.`,
regle: r`Il multiplie les intégrales des deux facteurs : $\frac{1}{${A[0] + 1}} \times \frac{1}{${A[1] + 1}} = \frac{1}{${w(A)}}$. Il croit que l'intégrale d'un produit est le produit des intégrales.`,
calcul: r`$\frac{1}{${C[0] + 1}} \times \frac{1}{${C[1] + 1}} = \frac{1}{${w(C)}}$.`, juste: r`$\int_0^{\,1} t^{${C[0] + C[1]}}\,\mathrm{d}t = \frac{1}{${C[0] + C[1] + 1}}$.`,
aide: r`Lui faire tester sa règle avec $\int_0^2 1 \times 1\,\mathrm{d}t$ : elle donnerait $4$ au lieu de $2$. L'intégrale est linéaire, pas multiplicative.`
});
};
const intSingulier = () => {
const a = rnd(1, 5), b = rnd(1, 6), k = rnd(1, 4), c = rnd(-3, 3), pre = Math.random() < 0.5, d = c ? `(${lin([[1, 't'], [-c, '']])})` : 't', f = r`\frac{${k}}{${d}^2}`, e = [
...(pre ? [r`La fonction $f : t \mapsto ${f}$ est strictement positive partout où elle est définie.`] : []), r`Une primitive de $f(t) = ${f}$ est $F(t) = \frac{-${k}}{${c ? lin([[1, 't'], [-c, '']]) : 't'}}$.`, r`Donc $I = F(${c + b}) - F(${c - a})$.`, r`On remplace : $I = -${fr(k, b)} - ${fr(k, a)} = ${fr(-k * (a + b), a * b)}$.`];
return critique({
titre: 'intégrale qui traverse une singularité', enonce: r`Étudier l'intégrale $\displaystyle I = \int_{${c - a}}^{\,${c + b}} ${f}\,\mathrm{d}t$.`, etapes: e, fausse: pre ? 3 : 2,
pourquoi: r`La formule $\int_a^b f = F(b) - F(a)$ demande que $f$ soit continue sur **tout** l'intervalle. Ici $f$ n'est pas définie en $${c}$, et n'est pas bornée autour de ce point. Le résultat négatif, pour une fonction positive, aurait dû alerter.`,
correction: r`On étudie séparément les deux côtés de $${c}$. Pour $x > ${c}$, l'intégrale de $f$ entre $x$ et $${c + b}$ vaut $\frac{${k}}{${c ? lin([[1, 'x'], [-c, '']]) : 'x'}} - ${fr(k, b)}$ : elle tend vers $+\infty$ quand $x \to ${c}$. L'intégrale $I$ diverge.`,
indice: 'Comparer le signe de la fonction et celui du résultat, puis chercher l\'étape responsable.', indice2: 'Quelles sont les hypothèses du théorème qui relie intégrale et primitive ?'
});
};
const intDivergent = (juste) => {
const p = rnd(1, 4), q = rnd(p + 1, 9), a = rnd(1, 5), bad = juste === true ? 2 : rnd(1, 3), A = a === 1 ? '' : a, d = a * (q - p), f = r`\frac{${a}}{t + ${p}} - \frac{${a}}{t + ${q}}`, prim = r`${A}\ln\left(\frac{t + ${p}}{t + ${q}}\right)`;
return critique({
titre: 'intégrale sur un intervalle non borné', enonce: r`Étudier et calculer $\displaystyle I = \int_0^{+\infty} \left(${f}\right)\mathrm{d}t$.`,
etapes: [bad === 1 ? r`La fonction à intégrer tend vers $0$ en $+\infty$, donc l'intégrale $I$ converge.` : r`On a $${f} = \frac{${d}}{(t + ${p})(t + ${q})}$, positif et équivalent à $\frac{${d}}{t^2}$ en $+\infty$ : l'intégrale $I$ converge.`,
bad === 2 ? r`Par linéarité, $I = \int_0^{+\infty} \frac{${a}}{t + ${p}}\,\mathrm{d}t - \int_0^{+\infty} \frac{${a}}{t + ${q}}\,\mathrm{d}t$.` : r`Une primitive sur $[0 ; +\infty[$ est $t \mapsto ${prim}$.`,
bad === 2 ? r`Ces deux intégrales valent $+\infty$, donc $I = 0$.` : bad === 3 ? r`Quand $t \to +\infty$, cette primitive tend vers $+\infty$, car $\ln t \to +\infty$.` : r`Quand $t \to +\infty$, le quotient $\frac{t + ${p}}{t + ${q}}$ tend vers $1$, donc cette primitive tend vers $0$.`,
bad === 2 ? r`On vérifie que la fonction à intégrer est continue sur $[0 ; +\infty[$, ce qui confirme que seule la borne $+\infty$ pose problème.` : bad === 3 ? r`Donc l'intégrale $I$ diverge.` : r`On soustrait la valeur en $0$ pour obtenir $I$.`],
fausse: bad,
pourquoi: [r`Une limite nulle ne suffit pas : $\frac{1}{t + 1}$ tend vers $0$ en $+\infty$ et son intégrale diverge. L'intégrale $I$ converge bien, mais pour une autre raison.`,
r`La linéarité ne s'applique qu'à deux intégrales **convergentes**. Ici, les deux divergent, et l'écriture « $\infty - \infty$ » n'a pas de sens.`,
r`Le quotient $\frac{t + ${p}}{t + ${q}}$ tend vers $1$, donc son logarithme tend vers $\ln 1 = 0$. Le résultat contredit d'ailleurs la première étape.`][bad - 1],
correction: r`La fonction est équivalente à $\frac{${d}}{t^2}$ en $+\infty$ : $I$ converge. Une primitive est $${prim}$, de limite $0$ en $+\infty$. Donc $I = 0 - ${A}\ln${fr(p, q) === String(p) ? p : r`\left(${fr(p, q)}\right)`} = ${A}\ln${q % p ? r`\left(${fr(q, p)}\right)` : `(${q / p})`}$.`,
indice: 'Séparer deux questions : l\'intégrale converge-t-elle, et combien vaut-elle ?', indice2: 'Une intégrale sur un intervalle non borné ne se coupe en deux que si les deux morceaux convergent.',
juste: juste === true ? { demande: r`En réalité, $I = ${A}\ln r$. **Donner la valeur exacte de $r$.**

*Entier ou fraction irréductible.*`, answer: ft(q, p), placeholder: 'r' } : null
});
};
const intRectifier = () => intDivergent(true);
const intLimite = () => {
const c = rnd(1, 5), d = rnd(1, 5), a = rnd(-5, 6), b = rnd(-5, 6, [-a]);
if (a * d === b * c) return intLimite();
return exo({
title: 'Limite d\'une suite d\'intégrales', skill: 'Repérer où se concentre une intégrale',
statement: r`Pour $n \in \mathbb{N}$, on pose $\displaystyle I_n = \int_0^{\,1} t^n\,\frac{${lin([[a, 't'], [b, '']])}}{${lin([[c, 't'], [d, '']])}}\,\mathrm{d}t$.

**Donner la limite de $nI_n$ quand $n \to +\infty$.**

*Entier ou fraction irréductible.*`,
answer: ft(a + b, c + d), placeholder: 'Un nombre', hint1: r`Intégrer par parties, en intégrant $t^n$ et en dérivant le quotient, noté $f$.`, hint2: r`On obtient $I_n = \frac{f(1)}{n + 1} - \frac{1}{n + 1}\int_0^{\,1} t^{n + 1}f'(t)\,\mathrm{d}t$. Majorer la dernière intégrale.`,
solution: r`Soit $f(t) = \frac{${lin([[a, 't'], [b, '']])}}{${lin([[c, 't'], [d, '']])}}$. Elle est dérivable à dérivée continue sur $[0 ; 1]$, car le dénominateur ne s'y annule pas.

Une intégration par parties donne $I_n = \frac{f(1)}{n + 1} - \frac{1}{n + 1}\int_0^{\,1} t^{n + 1}f'(t)\,\mathrm{d}t$.

$f'$ est continue sur $[0 ; 1]$, donc bornée par un réel $M$, et la dernière intégrale est majorée en valeur absolue par $\frac{M}{n + 2}$, qui tend vers $0$.

Donc $nI_n \to f(1) = ${fr(a + b, c + d)}$.`
});
};
const intIntervalle = () => {
const s = pick([1, 1, 2, 3]), b = rnd(1, 6), B = s * b, lo = s === 1 ? String(1 - b) : ft(1 - B, s), hi = ft(1, s), al = s === 1 ? r`\alpha` : r`${s}\alpha`;
return exo({
title: 'Convergence selon un paramètre', skill: 'Étudier les deux bornes d\'une intégrale',
statement: r`Soit $\alpha$ un réel. On considère $\displaystyle I(\alpha) = \int_0^{+\infty} \frac{\mathrm{d}t}{t^{${al}}(1 + t^{${B === 1 ? '1' : B}})}$.`.replace('t^{1}', 't') + r`

**Donner l'ensemble des réels $\alpha$ pour lesquels cette intégrale converge.**

*Écrire un intervalle.*`,
answer: `]${lo} ; ${hi}[`, answerType: 'intervalle', placeholder: ']a ; b[', hint1: r`Il y a deux problèmes à étudier séparément : en $0$ et en $+\infty$.`, hint2: r`En $0$, la fonction est équivalente à $\frac{1}{t^{${al}}}$. En $+\infty$, elle est équivalente à $\frac{1}{t^{${al} + ${B}}}$. Les conditions sont opposées.`,
solution: r`La fonction est continue et strictement positive sur $]0 ; +\infty[$ : on peut utiliser des équivalents.

• En $0$, elle est équivalente à $\frac{1}{t^{${al}}}$ : l'intégrale converge si et seulement si $${al} < 1$${s === 1 ? '' : r`, soit $\alpha < ${fr(1, s)}$`}.

• En $+\infty$, elle est équivalente à $\frac{1}{t^{${al} + ${B}}}$ : l'intégrale converge si et seulement si $${al} + ${B} > 1$, soit $\alpha > ${fr(1 - B, s)}$.

L'intégrale converge si et seulement si $\alpha \in \left]${fr(1 - B, s)} ; ${fr(1, s)}\right[$.`
});
};
const intReste = () => {
const p = pick([2, 3, 4]), m = rnd(1, 4), c = { 2: [10, 20, 50, 100, 200, 25, 40], 3: [8, 18, 32, 50, 72, 98, 128, 200, 162, 242], 4: [24, 81, 192, 375, 648, 1029, 1536, 2187, 3000] }[p], T = pick(c), M = m;
let N = 1; while (M * T > (p - 1) * N ** (p - 1)) N++;
return exo({
title: 'Majorer le reste d\'une série par une intégrale', skill: 'Comparer une série et une intégrale',
statement: r`On note $R_N = \sum_{n = N + 1}^{+\infty} \frac{${M}}{n^${p}}$. Une comparaison avec une intégrale donne $\displaystyle R_N \le \int_N^{+\infty} \frac{${M}}{t^${p}}\,\mathrm{d}t$.

**Quel est le plus petit entier $N$ pour lequel ce majorant est inférieur ou égal à $\frac{1}{${nb(T)}}$ ?**`,
answer: String(N), placeholder: 'Un entier', hint1: 'Calculer d\'abord l\'intégrale en fonction de $N$.', hint2: r`$\int_N^{+\infty} \frac{\mathrm{d}t}{t^${p}} = \frac{1}{${p === 2 ? 'N' : `${p - 1}N^{${p - 1}}`}}$.`,
solution: r`$\int_N^{+\infty} \frac{${M}}{t^${p}}\,\mathrm{d}t = \frac{${M}}{${p === 2 ? 'N' : `${p - 1}N^{${p - 1}}`}}$.

On veut $\frac{${M}}{${p === 2 ? 'N' : `${p - 1}N^{${p - 1}}`}} \le \frac{1}{${nb(T)}}$, soit $${p === 2 ? 'N' : `N^{${p - 1}}`} \ge ${fr(M * T, p - 1)}$.

${p === 2 ? '' : r`$${N - 1}^{${p - 1}} = ${nb((N - 1) ** (p - 1))}$ et $${N}^{${p - 1}} = ${nb(N ** (p - 1))}$. `}Le plus petit entier qui convient est $N = ${N}$.

La fonction $t \mapsto \frac{${M}}{t^${p}}$ est décroissante : c'est ce qui permet la comparaison.`
});
};
const intManque = () => manque([
{ s: r`$f$ est intégrable sur $[a ; b]$, avec $a < b$, positive, et $\int_a^b f(t)\,\mathrm{d}t = 0$.`, c: r`$f$ est nulle sur $[a ; b]$.`, h: [r`$f$ est continue.`, r`$f$ est bornée.`, r`$f$ est décroissante.`, r`$f$ est continue par morceaux.`],
f: [
r`La fonction nulle partout sauf en $a$, où elle vaut $1$, est bornée, positive et d'intégrale nulle, sans être nulle.`,
r`La fonction égale à $1$ en $a$ et nulle ailleurs est décroissante, positive et d'intégrale nulle, sans être nulle.`,
r`Une fonction continue par morceaux peut être non nulle en quelques points isolés sans que son intégrale change.`
],
p: r`Si une fonction continue et positive est strictement positive en un point, elle l'est sur un intervalle, et son intégrale est strictement positive. Sans continuité, la fonction nulle partout sauf en $a$, où elle vaut $1$, est positive, décroissante, continue par morceaux, et d'intégrale nulle.` },
{ s: r`$f$ et $g$ sont continues sur $[0 ; +\infty[$, avec $f \le g$, et $\int_0^{+\infty} g(t)\,\mathrm{d}t$ converge.`, c: r`$\int_0^{+\infty} f(t)\,\mathrm{d}t$ converge.`, h: [r`$f$ est positive.`, r`$f$ est majorée.`, r`$f$ tend vers $0$ en $+\infty$.`, r`$g$ est strictement positive.`],
f: [
r`Prenez $f(t) = \frac{-1}{1 + t}$ : elle est majorée par $0$, et son intégrale tend vers $-\infty$.`,
r`Tendre vers $0$ ne suffit pas : $f(t) = \frac{-1}{1 + t}$ tend vers $0$, et son intégrale tend vers $-\infty$.`,
r`Le signe de $g$ ne contrôle pas $f$ vers le bas : avec $g(t) = \frac{1}{(1 + t)^2}$, $f(t) = \frac{-1}{1 + t}$ vérifie $f \le g$, et son intégrale diverge.`
],
p: r`Pour une fonction positive, $x \mapsto \int_0^x f$ est croissante : majorée, elle converge. Avec $f(t) = \frac{-1}{1 + t}$ et $g(t) = \frac{1}{(1 + t)^2}$, on a $f \le g$, $f$ majorée, $f \to 0$ et $g > 0$, mais l'intégrale de $f$ diverge.` },
{ s: r`$f$ est définie sur $[a ; b]$ et intégrable. On pose $F(x) = \int_a^x f(t)\,\mathrm{d}t$.`, c: r`$F$ est dérivable sur $[a ; b]$ et $F' = f$.`, h: [r`$f$ est continue.`, r`$f$ est croissante.`, r`$f$ est positive.`, r`$f$ est bornée.`],
f: [
r`La fonction égale à $0$ avant $c$ et à $1$ après est croissante, mais $F$ a deux demi-tangentes différentes en $c$.`,
r`Le signe de $f$ donne le sens de variation de $F$, pas sa dérivabilité : pensez à une fonction positive qui a un saut.`,
r`Une fonction intégrable au sens de Riemann est déjà bornée. $F$ est alors continue, mais un saut de $f$ empêche $F$ d'être dérivable.`
],
p: r`C'est le théorème fondamental de l'analyse. La fonction égale à $0$ avant $c$ et à $1$ après est croissante, positive et bornée, mais $F$ n'est pas dérivable en $c$.` },
{ s: r`$f$ est positive et intégrable sur tout segment de $[1 ; +\infty[$.`, c: r`$\sum_{n \ge 1} f(n)$ et $\int_1^{+\infty} f(t)\,\mathrm{d}t$ sont de même nature.`, h: [r`$f$ est décroissante.`, r`$f$ est continue.`, r`$f$ est bornée.`, r`$f$ tend vers $0$ en $+\infty$.`],
f: [
r`Une fonction continue peut avoir des pics étroits autour des entiers : $\sum f(n)$ diverge et l'intégrale converge.`,
r`Une fonction bornée peut valoir $1$ en chaque entier et être presque toujours nulle ailleurs : la série diverge et l'intégrale converge.`,
r`Des pics de hauteur $\frac{1}{n}$, très étroits, autour des entiers donnent une fonction qui tend vers $0$ : comparez $\sum f(n)$ et l'intégrale.`
],
p: r`La décroissance donne $f(n + 1) \le \int_n^{n+1} f(t)\,\mathrm{d}t \le f(n)$. Une fonction continue peut avoir des pics étroits autour des entiers : la série diverge et l'intégrale converge.` }
], 'Chercher une fonction en escalier, ou à pics, pour laquelle la conclusion est fausse.', 'Se demander quelle étape de la démonstration deviendrait impossible sans l\'hypothèse.');
const intRefuter = () => refuter([
{ a: 'Si f tend vers 0 en +∞, alors l\'intégrale de f sur [0 ; +∞[ converge.', o: [r`$f(t) = \frac{1}{1 + t}$`, r`$f(t) = e^{-t}$`, r`$f(t) = \frac{1}{1 + t^2}$`, r`$f(t) = \frac{t}{1 + t}$`],
f: [
r`Cette fonction tend vers $0$ et son intégrale converge, vers $1$ : elle vérifie l'affirmation.`,
r`Cette fonction tend vers $0$ et son intégrale converge, vers $\frac{\pi}{2}$ : elle vérifie l'affirmation.`,
r`L'intégrale diverge, mais la fonction tend vers $1$, pas vers $0$ : l'hypothèse n'est pas vérifiée.`
],
p: r`$f(t) \to 0$, mais $\int_0^x \frac{\mathrm{d}t}{1 + t} = \ln(1 + x) \to +\infty$. Pour $\frac{t}{1 + t}$, l'intégrale diverge aussi, mais la fonction tend vers $1$ : l'hypothèse n'est pas vérifiée.` },
{ a: 'Si l\'intégrale de f sur [a ; b] est nulle, alors f est nulle sur [a ; b].', o: [r`$f(t) = t$ sur $[-1 ; 1]$`, r`$f(t) = t^2$ sur $[-1 ; 1]$`, r`$f(t) = 0$ sur $[0 ; 1]$`, r`$f(t) = t$ sur $[0 ; 1]$`],
f: [
r`L'intégrale de $t^2$ sur $[-1 ; 1]$ vaut $\frac{2}{3}$, pas $0$ : l'hypothèse n'est pas vérifiée.`,
r`Cette fonction est bien nulle : elle vérifie l'affirmation au lieu de la contredire.`,
r`L'intégrale de $t$ sur $[0 ; 1]$ vaut $\frac{1}{2}$ : l'hypothèse n'est pas vérifiée. Que faut-il pour que des aires se compensent ?`
],
p: r`$\int_{-1}^{\,1} t\,\mathrm{d}t = 0$ et $f$ n'est pas la fonction nulle. L'affirmation devient vraie si $f$ est continue **et positive**.` },
{ a: 'L\'intégrale d\'un produit est le produit des intégrales.', o: [r`$f(t) = g(t) = t$ sur $[0 ; 1]$`, r`$f(t) = g(t) = 1$ sur $[0 ; 1]$`, r`$f(t) = 0$ et $g(t) = t$ sur $[0 ; 1]$`, r`$f(t) = 1$ et $g(t) = t$ sur $[0 ; 1]$`],
f: [
r`Les trois intégrales valent $1$ : l'égalité est vraie dans ce cas particulier.`,
r`L'intégrale du produit et le produit des intégrales sont nuls tous les deux : l'égalité est vraie ici.`,
r`Multiplier par la constante $1$ ne change rien, sur un intervalle de longueur $1$ : les deux membres valent $\frac{1}{2}$.`
],
p: r`$\int_0^{\,1} t^2\,\mathrm{d}t = \frac{1}{3}$, alors que $\left(\int_0^{\,1} t\,\mathrm{d}t\right)^2 = \frac{1}{4}$. Dans les autres exemples, l'égalité est vraie par hasard.` },
{ a: 'Si |f| est intégrable sur [0 ; 1] au sens de Riemann, alors f l\'est aussi.', o: [r`$f(t) = 1$ si $t$ est rationnel, $f(t) = -1$ sinon`, r`$f(t) = 1$ si $t$ est rationnel, $f(t) = 0$ sinon`, r`$f(t) = 1$ si $t < \frac{1}{2}$, $f(t) = -1$ sinon`, r`$f(t) = 1 - 2t$`],
f: [
r`Cette fonction n'est pas intégrable, mais $|f| = f$ ne l'est pas non plus : l'hypothèse n'est pas vérifiée.`,
r`Cette fonction en escalier est intégrable : elle vérifie l'affirmation.`,
r`Cette fonction est continue, donc intégrable : elle vérifie l'affirmation.`
],
p: r`$|f|$ est constante égale à $1$, donc intégrable. Mais sur tout intervalle non réduit à un point, $f$ prend les valeurs $1$ et $-1$ : les sommes inférieures et supérieures restent à distance $2$. L'implication réciproque, elle, est vraie.` }
], 'Vérifier d\'abord quels exemples satisfont l\'hypothèse de l\'affirmation.', 'Parmi ceux qui restent, calculer ce que prévoit la conclusion.');
const intJuger = (n) => juger({
titre: 'Intégration : juger des affirmations', sujet: r`$f$ et $g$ sont des fonctions continues sur l'intervalle considéré, et $a < b$.`,
indice: r`Relire les hypothèses : signe, ordre des bornes, intervalle borné ou non.`, indice2: r`Pour réfuter, essayer $f(t) = t$ sur $[-1 ; 1]$, ou $f(t) = \frac{1}{1 + t}$ sur $[0 ; +\infty[$.`
}, [
[r`$\left|\int_a^b f(t)\,\mathrm{d}t\right| \le \int_a^b |f(t)|\,\mathrm{d}t$.`, r`On intègre l'encadrement $-|f| \le f \le |f|$.`],
[r`$f$ a une primitive sur $[a ; b]$, même si on ne sait pas l'écrire avec les fonctions usuelles.`, r`$x \mapsto \int_a^x f(t)\,\mathrm{d}t$ est une primitive de $f$, car $f$ est continue.`],
[r`$\int_0^{\,1} \frac{\mathrm{d}t}{\sqrt{t}}$ converge.`, r`C'est une intégrale de Riemann en $0$ avec l'exposant $\frac{1}{2} < 1$ : elle vaut $2$.`],
[r`Si $\int_0^{+\infty} |f(t)|\,\mathrm{d}t$ converge, alors $\int_0^{+\infty} f(t)\,\mathrm{d}t$ converge.`, r`La convergence absolue entraîne la convergence.`],
[r`Il existe $c \in [a ; b]$ tel que $f(c) = \frac{1}{b - a}\int_a^b f(t)\,\mathrm{d}t$.`, r`La valeur moyenne est comprise entre le minimum et le maximum de $f$ : on conclut par le théorème des valeurs intermédiaires.`],
[r`Si $f$ est impaire et continue sur $[-1 ; 1]$, alors $\int_{-1}^{\,1} f(t)\,\mathrm{d}t = 0$.`, r`Le changement de variable $u = -t$ montre que les deux moitiés sont opposées.`]
], [
[r`Si $\int_a^b f(t)\,\mathrm{d}t \ge 0$, alors $f \ge 0$ sur $[a ; b]$.`, r`C'est la réciproque de la positivité, et elle est fausse : $f(t) = t$ sur $[-1 ; 2]$.`],
[r`$\int_1^{+\infty} \frac{\mathrm{d}t}{t}$ converge, car $\frac{1}{t} \to 0$.`, r`$\int_1^x \frac{\mathrm{d}t}{t} = \ln x \to +\infty$. Une limite nulle ne suffit pas.`],
[r`Si $\int_0^{+\infty} f(t)\,\mathrm{d}t$ converge, alors $f(t) \to 0$ en $+\infty$.`, r`Contre-exemple classique : $f(t) = \sin(t^2)$. L'intégrale converge, mais $f$ n'a pas de limite.`],
[r`$\int_0^{\,1} \frac{\mathrm{d}t}{t^2}$ converge et vaut $-1$.`, r`$\int_x^1 \frac{\mathrm{d}t}{t^2} = \frac{1}{x} - 1 \to +\infty$ quand $x \to 0$.`],
[r`$\int_a^b f(t)g(t)\,\mathrm{d}t = \int_a^b f(t)\,\mathrm{d}t \times \int_a^b g(t)\,\mathrm{d}t$.`, r`Faux avec $f(t) = g(t) = t$ sur $[0 ; 1]$ : $\frac{1}{3} \neq \frac{1}{4}$.`],
[r`Une fonction croissante sur $[a ; b]$ est intégrable seulement si elle est continue.`, r`Toute fonction monotone sur un segment est intégrable, continue ou non.`]
], n);
const intOrdre = () => pick([
() => preuve('théorème fondamental de l\'analyse', r`Soit $f$ continue sur $[a ; b]$ et $F(x) = \int_a^x f(t)\,\mathrm{d}t$. Soit $x_0 \in [a ; b]$. On veut démontrer que $F$ est dérivable en $x_0$ et que $F'(x_0) = f(x_0)$.`, [
r`Soit $\varepsilon > 0$. Par continuité de $f$ en $x_0$, il existe $\eta > 0$ tel que $|t - x_0| \le \eta$ entraîne $|f(t) - f(x_0)| \le \varepsilon$.`, r`Soit $h \neq 0$ avec $|h| \le \eta$ et $x_0 + h \in [a ; b]$. Par la relation de Chasles, $\frac{F(x_0 + h) - F(x_0)}{h} = \frac{1}{h}\int_{x_0}^{x_0 + h} f(t)\,\mathrm{d}t$.`, r`On retranche $f(x_0) = \frac{1}{h}\int_{x_0}^{x_0 + h} f(x_0)\,\mathrm{d}t$ de ce quotient : la différence est $\frac{1}{h}\int_{x_0}^{x_0 + h} (f(t) - f(x_0))\,\mathrm{d}t$.`, r`Entre $x_0$ et $x_0 + h$, on a $|t - x_0| \le \eta$, donc cette différence est majorée en valeur absolue par $\frac{1}{|h|} \times |h|\varepsilon = \varepsilon$.`, r`Le taux d'accroissement est donc à distance au plus $\varepsilon$ de $f(x_0)$ dès que $|h| \le \eta$ : il tend vers $f(x_0)$.`
], r`La continuité de $f$ en $x_0$ est utilisée dès la première ligne. C'est elle qui rend la différence aussi petite que l'on veut.`),
() => preuve('fonction continue, positive, d\'intégrale nulle', r`Soit $f$ continue et positive sur $[a ; b]$, avec $a < b$ et $\int_a^b f(t)\,\mathrm{d}t = 0$. On veut démontrer que $f = 0$.`, [
r`On raisonne par l'absurde : supposons qu'il existe $c \in [a ; b]$ tel que $f(c) > 0$.`, r`Par continuité en ce point $c$, il existe un intervalle $[\alpha ; \beta]$ contenu dans $[a ; b]$, avec $\alpha < \beta$, sur lequel $f \ge \frac{f(c)}{2}$.`, r`On intègre cette minoration sur $[\alpha ; \beta]$ : $\int_\alpha^\beta f(t)\,\mathrm{d}t \ge (\beta - \alpha)\frac{f(c)}{2} > 0$.`, r`Comme $f$ est positive sur le reste de l'intervalle, on en déduit $\int_a^b f(t)\,\mathrm{d}t \ge \int_\alpha^\beta f(t)\,\mathrm{d}t > 0$.`, r`C'est contraire à l'hypothèse $\int_a^b f(t)\,\mathrm{d}t = 0$ : un tel $c$ n'existe pas, donc $f = 0$.`
], 'La continuité sert à passer d\'un point à un intervalle ; la positivité sert à ne rien perdre sur le reste.'),
() => preuve('comparaison entre une série et une intégrale', r`Soit $f$ une fonction positive et **décroissante** sur $[1 ; +\infty[$. On suppose que $\int_1^{+\infty} f(t)\,\mathrm{d}t$ converge. On veut démontrer que $\sum f(n)$ converge.`, [
r`Soit $n \ge 1$. Pour tout $t \in [n ; n + 1]$, la décroissance de $f$ donne $f(n + 1) \le f(t)$.`, r`On intègre cette inégalité sur $[n ; n + 1]$, intervalle de longueur $1$ : $f(n + 1) \le \int_n^{n + 1} f(t)\,\mathrm{d}t$.`, r`On ajoute ces inégalités pour $n$ allant de $1$ à $N$ : $\sum_{n = 1}^{N} f(n + 1) \le \int_1^{N + 1} f(t)\,\mathrm{d}t$.`, r`Comme $f$ est positive, ce dernier nombre est majoré par $\int_1^{+\infty} f(t)\,\mathrm{d}t$, qui ne dépend pas de $N$.`, r`Les sommes partielles sont donc majorées. Comme les termes sont positifs, la série converge.`
], 'Deux hypothèses, deux usages : la décroissance donne l\'encadrement, la positivité donne la convergence à partir de la majoration.')
])();
const divis = (n) => Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_capes-06'(tier) {
return tire(tier, {
1: [intGraphe, intMoyenne, intSubst],
2: [intParties, intBornes, intEleve, intSingulier],
3: [intLimite, intDivergent, intManque, intRefuter, () => intJuger(4), intOrdre],
4: [intIntervalle, intReste, intRectifier, () => intJuger(5), intOrdre]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["capes-06"] = "4a2ea8";
